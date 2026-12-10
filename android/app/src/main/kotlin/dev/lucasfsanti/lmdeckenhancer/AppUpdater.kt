package dev.lucasfsanti.lmdeckenhancer

import android.app.AlertDialog
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageInstaller
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Settings
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.edit
import androidx.core.content.pm.PackageInfoCompat
import androidx.core.net.toUri
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Updates the app from GitHub Releases, for those who installed the APK from
 * there (the app isn't on the Play Store). Each time the app comes to the
 * front, at most every [CHECK_INTERVAL_MS], it asks GitHub for the latest
 * release; when that one is newer and carries an APK, the APK is downloaded
 * in the background and the user is asked to install it. Installing closes the
 * app, so it's never done without asking: the deck may have unsaved edits.
 *
 * Android only takes an update signed with the installed app's key, so this
 * works between the signed APKs the releases carry. Debug builds, a separate
 * app (applicationIdSuffix ".debug") signed with the repository's debug key,
 * never check.
 */
class AppUpdater(private val activity: ComponentActivity) {
    private val prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
    private val executor = Executors.newSingleThreadExecutor()
    private val folder = File(activity.cacheDir, "updates")
    private var busy = false
    private var waitingForPermission: File? = null

    /** Back from the "install unknown apps" setting: install if it was allowed. */
    private val unknownAppsSetting = activity.registerForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        val apk = waitingForPermission ?: return@registerForActivityResult
        waitingForPermission = null
        if (activity.packageManager.canRequestPackageInstalls()) {
            install(apk)
        } else {
            toast(R.string.update_permission_denied)
        }
    }

    /** Checks for a new version if the last check is old enough. */
    fun checkIfDue() {
        if (BuildConfig.DEBUG || busy) return
        val elapsed = System.currentTimeMillis() - prefs.getLong(KEY_LAST_CHECK, 0)
        if (elapsed in 0 until CHECK_INTERVAL_MS) return
        busy = true
        executor.execute {
            val outcome = try {
                val release = AppUpdates.newerThan(fetchLatest(), BuildConfig.VERSION_CODE)
                val found = if (release == null) {
                    clearDownloads()
                    null
                } else {
                    release to verify(download(release), release)
                }
                // Only a check that went all the way waits for the next interval:
                // a dropped connection tries again the next time the app comes back.
                prefs.edit { putLong(KEY_LAST_CHECK, System.currentTimeMillis()) }
                found
            } catch (error: Exception) {
                // Offline, GitHub down, an odd APK: never worth crashing the app over.
                DiagnosticsLog.add("update check: $error")
                null
            }
            activity.runOnUiThread {
                busy = false
                if (outcome != null && !activity.isFinishing && !activity.isDestroyed) {
                    val (release, check) = outcome
                    when (check) {
                        is ApkCheck.Ready -> offer(release, check.apk)
                        ApkCheck.OtherKey -> explainOtherKey(release)
                        ApkCheck.Invalid -> Unit
                    }
                }
            }
        }
    }

    fun close() {
        executor.shutdownNow()
    }

    private fun offer(release: AppRelease, apk: File) {
        AlertDialog.Builder(activity)
            .setTitle(R.string.update_title)
            .setMessage(activity.getString(R.string.update_message, release.version, BuildConfig.VERSION_NAME))
            .setPositiveButton(R.string.update_install) { _, _ -> install(apk) }
            .setNegativeButton(R.string.update_later, null)
            .setNeutralButton(R.string.update_notes) { _, _ -> ExternalLinks.open(activity, release.pageUrl) }
            .show()
    }

    private fun explainOtherKey(release: AppRelease) {
        AlertDialog.Builder(activity)
            .setTitle(R.string.update_title)
            .setMessage(activity.getString(R.string.update_other_key, release.version))
            .setPositiveButton(R.string.update_open_page) { _, _ -> ExternalLinks.open(activity, release.pageUrl) }
            .setNegativeButton(R.string.update_later, null)
            .show()
    }

    /** Hands the APK to Android's package installer, which closes and replaces the app. */
    private fun install(apk: File) {
        if (!activity.packageManager.canRequestPackageInstalls()) {
            waitingForPermission = apk
            toast(R.string.update_allow_source)
            unknownAppsSetting.launch(
                Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, "package:${activity.packageName}".toUri()),
            )
            return
        }
        toast(R.string.update_installing)
        val context = activity.applicationContext
        executor.execute {
            try {
                commit(context, apk)
            } catch (error: Exception) {
                DiagnosticsLog.add("update install: ${error.message}")
                activity.runOnUiThread {
                    Toast.makeText(context, context.getString(R.string.update_failed, error.message ?: ""), Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    private fun commit(context: Context, apk: File) {
        val installer = context.packageManager.packageInstaller
        val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL).apply {
            setAppPackageName(context.packageName)
            setSize(apk.length())
            // The app updating itself: Android 12+ may skip its confirmation
            // screen. When it still wants one, UpdateResultReceiver shows it.
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED)
            }
        }
        val sessionId = installer.createSession(params)
        try {
            installer.openSession(sessionId).use { session ->
                apk.inputStream().use { input ->
                    session.openWrite("app.apk", 0, apk.length()).use { output ->
                        input.copyTo(output)
                        session.fsync(output)
                    }
                }
                // Mutable: the installer adds the outcome to it.
                val flags = PendingIntent.FLAG_UPDATE_CURRENT or
                    (if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) PendingIntent.FLAG_MUTABLE else 0)
                val result = PendingIntent.getBroadcast(
                    context,
                    sessionId,
                    Intent(context, UpdateResultReceiver::class.java),
                    flags,
                )
                session.commit(result.intentSender)
            }
        } catch (error: Exception) {
            installer.abandonSession(sessionId)
            throw error
        }
    }

    private fun fetchLatest(): AppRelease? {
        val connection = open(AppUpdates.LATEST_RELEASE_URL)
        connection.setRequestProperty("Accept", "application/vnd.github+json")
        try {
            return when (val status = connection.responseCode) {
                HttpURLConnection.HTTP_OK -> AppUpdates.parseRelease(connection.inputStream.bufferedReader().use { it.readText() })
                // No release published yet.
                HttpURLConnection.HTTP_NOT_FOUND -> null
                else -> throw IOException("GitHub answered $status")
            }
        } finally {
            connection.disconnect()
        }
    }

    /** The release's APK, from an earlier download when it's already here. */
    private fun download(release: AppRelease): File {
        folder.mkdirs()
        val apk = File(folder, release.apkName)
        folder.listFiles()?.filter { it != apk }?.forEach(File::delete)
        if (apk.isFile && (release.apkSize < 0 || apk.length() == release.apkSize)) return apk
        val partial = File(folder, "${release.apkName}.part")
        val connection = open(release.apkUrl)
        try {
            if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                throw IOException("download answered ${connection.responseCode}")
            }
            connection.inputStream.use { input -> partial.outputStream().use { input.copyTo(it) } }
        } finally {
            connection.disconnect()
        }
        if (release.apkSize >= 0 && partial.length() != release.apkSize) {
            partial.delete()
            throw IOException("download incomplete: ${partial.length()} of ${release.apkSize} bytes")
        }
        if (!partial.renameTo(apk)) throw IOException("could not keep the download")
        return apk
    }

    private fun clearDownloads() {
        folder.listFiles()?.forEach(File::delete)
    }

    private fun open(url: String): HttpURLConnection =
        (URL(url).openConnection() as HttpURLConnection).apply {
            connectTimeout = 15_000
            readTimeout = 30_000
            instanceFollowRedirects = true
            setRequestProperty("User-Agent", "LigaMagicDeckbuilderEnhancer-Android/${BuildConfig.VERSION_NAME}")
        }

    private sealed interface ApkCheck {
        data class Ready(val apk: File) : ApkCheck
        /** Signed with a key other than the installed app's: Android would refuse it. */
        data object OtherKey : ApkCheck
        data object Invalid : ApkCheck
    }

    /** Whether the downloaded file is this app, newer, and signed with the installed app's key. */
    private fun verify(apk: File, release: AppRelease): ApkCheck {
        val packageManager = activity.packageManager
        val info = archiveInfo(packageManager, apk)
        if (info == null || info.packageName != activity.packageName ||
            PackageInfoCompat.getLongVersionCode(info) <= BuildConfig.VERSION_CODE
        ) {
            DiagnosticsLog.add("update ${release.version}: the APK isn't a newer version of this app")
            apk.delete()
            return ApkCheck.Invalid
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            val signers = info.signingInfo?.apkContentsSigners
            if (signers != null && signers.none { packageManager.hasSigningCertificate(activity.packageName, it.toByteArray(), PackageManager.CERT_INPUT_RAW_X509) }) {
                return ApkCheck.OtherKey
            }
        }
        return ApkCheck.Ready(apk)
    }

    private fun archiveInfo(packageManager: PackageManager, apk: File): PackageInfo? =
        when {
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU ->
                packageManager.getPackageArchiveInfo(
                    apk.path,
                    PackageManager.PackageInfoFlags.of(PackageManager.GET_SIGNING_CERTIFICATES.toLong()),
                )
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ->
                packageManager.getPackageArchiveInfo(apk.path, PackageManager.GET_SIGNING_CERTIFICATES)
            else -> packageManager.getPackageArchiveInfo(apk.path, 0)
        }

    private fun toast(message: Int) {
        Toast.makeText(activity, message, Toast.LENGTH_LONG).show()
    }

    companion object {
        private const val PREFS = "updates"
        private const val KEY_LAST_CHECK = "lastCheck"
        const val CHECK_INTERVAL_MS = 12L * 60 * 60 * 1000
    }
}
