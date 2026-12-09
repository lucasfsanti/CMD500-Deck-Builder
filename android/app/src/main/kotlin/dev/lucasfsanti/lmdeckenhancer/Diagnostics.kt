package dev.lucasfsanti.lmdeckenhancer

import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.webkit.WebView
import androidx.core.content.FileProvider
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors
import org.json.JSONArray
import org.json.JSONObject

/**
 * The diagnostics report (debug builds): what the app and the page look like
 * on this phone, in one JSON file shared through Android's share sheet. It
 * holds the WebView's version and features, a Scryfall request made by the
 * app right now, the app's recent Scryfall answers and the page's console
 * errors (DiagnosticsLog), what the deckbuilder shows, and the open page's
 * HTML, so a problem with a real LigaMagic page can be reproduced elsewhere.
 */
class Diagnostics(private val context: Context, private val webView: WebView, private val bridge: ExtensionBridge) {
    private val mainHandler = Handler(Looper.getMainLooper())

    fun collectAndShare(onDone: () -> Unit) {
        webView.evaluateJavascript(PAGE_PROBE) { pageJson ->
            val page = try {
                JSONObject(pageJson ?: "null")
            } catch (error: Exception) {
                JSONObject().put("error", "page probe: ${error.message}").put("raw", pageJson?.take(2000))
            }
            val environment = environment()
            val executor = Executors.newSingleThreadExecutor()
            executor.execute {
                val report = JSONObject()
                    .put("generatedAt", SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ssZ", Locale.ROOT).format(Date()))
                    .put("app", environment)
                    .put("scryfallProbe", scryfallProbe())
                    .put("log", JSONArray(DiagnosticsLog.snapshot()))
                    .put("page", page)
                val file = write(report)
                mainHandler.post {
                    share(file)
                    onDone()
                }
            }
            executor.shutdown()
        }
    }

    private fun environment(): JSONObject {
        val webViewPackage = WebViewCompat.getCurrentWebViewPackage(context)
        return JSONObject()
            .put("appVersion", BuildConfig.VERSION_NAME)
            .put("android", "${Build.VERSION.RELEASE} (API ${Build.VERSION.SDK_INT})")
            .put("webViewPackage", webViewPackage?.packageName ?: JSONObject.NULL)
            .put("webViewVersion", webViewPackage?.versionName ?: JSONObject.NULL)
            .put("userAgent", webView.settings.userAgentString)
            .put("webMessageListener", WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER))
            .put("documentStartScript", WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT))
            .put("injectsAtDocumentStart", bridge.injectsAtDocumentStart)
    }

    /** The two requests the deckbuilder makes, made by the app now, with the outcome or the full error. */
    private fun scryfallProbe(): JSONArray {
        val requests = listOf(
            JSONObject()
                .put("url", "https://api.scryfall.com/cards/collection")
                .put("method", "POST")
                .put("headers", JSONObject().put("content-type", "application/json"))
                .put("body", """{"identifiers":[{"name":"Sol Ring"},{"name":"Llanowar Elves"}]}"""),
            JSONObject()
                .put("url", "https://api.scryfall.com/cards/named?fuzzy=Sol%20Ring")
                .put("method", "GET")
                .put("headers", JSONObject()),
        )
        val proxy = ScryfallProxy("LigaMagicDeckbuilderEnhancer-Android/${BuildConfig.VERSION_NAME}")
        return JSONArray(
            requests.map { request ->
                val outcome = JSONObject().put("request", "${request.getString("method")} ${request.getString("url")}")
                try {
                    val result = proxy.fetch(request)
                    outcome
                        .put("status", result.getInt("status"))
                        .put("contentType", result.getString("contentType"))
                        .put("bodyStart", result.getString("body").take(300))
                } catch (error: Throwable) {
                    outcome.put("error", generateSequence(error) { it.cause }.joinToString(" <- ") { "${it.javaClass.name}: ${it.message}" })
                }
            },
        )
    }

    private fun write(report: JSONObject): File {
        val dir = File(context.cacheDir, DIR).apply { mkdirs() }
        dir.listFiles()?.forEach { it.delete() }
        val stamp = SimpleDateFormat("yyyyMMdd-HHmmss", Locale.ROOT).format(Date())
        return File(dir, "lmde-diagnostico-$stamp.json").apply { writeText(report.toString(2)) }
    }

    private fun share(file: File) {
        val uri = FileProvider.getUriForFile(context, "${context.packageName}.diagnostics", file)
        val send = Intent(Intent.ACTION_SEND)
            .setType("application/json")
            .putExtra(Intent.EXTRA_STREAM, uri)
            .putExtra(Intent.EXTRA_SUBJECT, file.name)
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        context.startActivity(Intent.createChooser(send, context.getString(R.string.diagnostics_share_title)))
    }

    companion object {
        /** Under cacheDir; must match res/xml/diagnostics_paths.xml. */
        private const val DIR = "diagnostics"

        /**
         * Runs in the page: where it is, whether the app's bridge and script
         * are there, what the deckbuilder shows, and the page's HTML without
         * the deckbuilder's own elements.
         */
        private val PAGE_PROBE = """
            (() => {
              const hostId = "commander-500-deckbuilder-root";
              const host = document.getElementById(hostId);
              const root = host && host.shadowRoot;
              let deckbuilderText = null;
              if (root) {
                deckbuilderText = Array.from(root.children)
                  .filter((el) => el.tagName !== "STYLE")
                  .map((el) => el.innerText || "")
                  .join("\n")
                  .slice(0, 20000);
              }
              const copy = document.documentElement.cloneNode(true);
              copy.querySelectorAll("#" + hostId + ", #commander-500-open-button").forEach((el) => el.remove());
              return {
                url: location.href,
                title: document.title,
                readyState: document.readyState,
                viewport: window.innerWidth + "x" + window.innerHeight + " @" + window.devicePixelRatio,
                bridgePresent: typeof window.lmdeNative === "object" && window.lmdeNative !== null,
                scriptStarted: Boolean(window.__ligamagicDeckbuilderEnhancer),
                deckbuilderPresent: Boolean(host),
                deckbuilderShown: Boolean(host) && host.style.display !== "none",
                deckbuilderText,
                html: "<!doctype html>\n" + copy.outerHTML,
              };
            })()
        """.trimIndent()
    }
}
