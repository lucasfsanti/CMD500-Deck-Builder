package dev.lucasfsanti.lmdeckenhancer

import org.json.JSONException
import org.json.JSONObject

/** A version of the app published on GitHub Releases, with the APK to update to. */
data class AppRelease(
    val version: String,
    val versionCode: Int,
    val apkName: String,
    val apkUrl: String,
    val apkSize: Long,
    val pageUrl: String,
)

/** Reading GitHub's "latest release" answer: no Android in here, so the JVM tests cover it. */
object AppUpdates {
    const val LATEST_RELEASE_URL =
        "https://api.github.com/repos/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/latest"

    /** The release's assets that look like the app's APK, as the Android workflow names it. */
    private val APK_NAME = Regex("""^[\w.-]+\.apk$""")

    /**
     * The version code a version carries, as android/app/build.gradle.kts
     * computes it: 1.2.3 (or v1.2.3, 1.2.3-beta) -> 10203. Null for anything
     * that isn't major.minor.patch.
     */
    fun versionCode(version: String): Int? {
        val parts = version.removePrefix("v").substringBefore('-').split('.')
        if (parts.size != 3 || parts.any { it.isEmpty() || !it.all(Char::isDigit) }) return null
        val (major, minor, patch) = parts.map { it.toIntOrNull() ?: return null }
        if (major > 9999 || minor > 99 || patch > 99) return null
        return major * 10000 + minor * 100 + patch
    }

    /**
     * The release in GitHub's answer, if it's a published one that carries an
     * APK. Drafts and pre-releases never count: the "latest" endpoint skips
     * them already, and this keeps a test build from reaching users.
     */
    fun parseRelease(json: String): AppRelease? = try {
        val release = JSONObject(json)
        val tag = release.getString("tag_name")
        val code = versionCode(tag)
        val assets = release.optJSONArray("assets")
        val apk = assets?.let { list ->
            (0 until list.length())
                .map(list::getJSONObject)
                .firstOrNull { asset ->
                    APK_NAME.matches(asset.optString("name")) &&
                        asset.optString("state", "uploaded") == "uploaded" &&
                        asset.optString("browser_download_url").startsWith("https://")
                }
        }
        if (code == null || apk == null || release.optBoolean("draft") || release.optBoolean("prerelease")) {
            null
        } else {
            AppRelease(
                version = tag.removePrefix("v"),
                versionCode = code,
                apkName = apk.getString("name"),
                apkUrl = apk.getString("browser_download_url"),
                apkSize = apk.optLong("size", -1),
                pageUrl = release.optString("html_url").takeIf { it.startsWith("https://") }
                    ?: "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/latest",
            )
        }
    } catch (error: JSONException) {
        null
    }

    /** The release, if it's newer than the version installed. */
    fun newerThan(release: AppRelease?, installedVersionCode: Int): AppRelease? =
        release?.takeIf { it.versionCode > installedVersionCode }
}
