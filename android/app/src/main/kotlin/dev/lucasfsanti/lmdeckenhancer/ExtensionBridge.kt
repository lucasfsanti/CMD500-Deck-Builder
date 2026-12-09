package dev.lucasfsanti.lmdeckenhancer

import android.content.Context
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.webkit.WebView
import androidx.webkit.JavaScriptReplyProxy
import androidx.webkit.ScriptHandler
import androidx.webkit.WebMessageCompat
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import org.json.JSONArray
import org.json.JSONObject

/**
 * Runs the extension in the app's WebView. The extension's script
 * (assets/lmde.js, built by `npm run build:android` in extension/) goes into
 * every LigaMagic document at document start, as a content script would; a
 * web message listener named `lmdeNative`, reachable only from LigaMagic's
 * origins, answers the script's storage and Scryfall requests. See
 * extension/src/android/ for the page side.
 */
class ExtensionBridge(context: Context, versionName: String) {
    private val storage = ExtensionStorage(context)
    private val scryfall = ScryfallProxy("LigaMagicDeckbuilderEnhancer-Android/$versionName")
    private val script: String = context.assets.open(SCRIPT_ASSET).bufferedReader().use { it.readText() } +
        "\n//# sourceURL=$SCRIPT_ASSET\n"

    // One thread for storage, so a set and the get after it keep their order;
    // a few for the network, so a slow request doesn't hold the others.
    private val storageExecutor: ExecutorService = Executors.newSingleThreadExecutor()
    private val networkExecutor: ExecutorService = Executors.newFixedThreadPool(4)
    private val mainHandler = Handler(Looper.getMainLooper())

    private var documentStartScript: ScriptHandler? = null

    /** Whether the script is injected at document start; otherwise [injectIfNeeded] does it after loading. */
    var injectsAtDocumentStart = false
        private set

    fun install(webView: WebView) {
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(webView, BRIDGE_NAME, LigaMagic.ORIGINS, ::onMessage)
        } else {
            // The script then keeps its data in LigaMagic's own storage and
            // asks Scryfall from the page (see chrome-shim.ts).
            Log.w(TAG, "WebView has no web message listener; the extension runs without the app's bridge")
        }
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            documentStartScript = WebViewCompat.addDocumentStartJavaScript(webView, script, LigaMagic.ORIGINS)
            injectsAtDocumentStart = true
        }
    }

    /** For WebViews without document-start scripts: injects once a LigaMagic page has loaded. */
    fun injectIfNeeded(webView: WebView, url: String?) {
        if (injectsAtDocumentStart || !LigaMagic.isLigaMagic(url?.let(Uri::parse))) return
        webView.evaluateJavascript(script, null)
    }

    fun close() {
        documentStartScript?.remove()
        documentStartScript = null
        storageExecutor.shutdown()
        networkExecutor.shutdownNow()
    }

    private fun onMessage(
        view: WebView,
        message: WebMessageCompat,
        sourceOrigin: Uri,
        isMainFrame: Boolean,
        replyProxy: JavaScriptReplyProxy,
    ) {
        // The extension runs in the top frame only; nothing else may use the bridge.
        if (!isMainFrame || !LigaMagic.isLigaMagic(sourceOrigin)) return
        val request = try {
            JSONObject(message.data ?: return)
        } catch (error: Exception) {
            return
        }
        val id = request.optInt("id", -1)
        if (id < 0) return

        val op = request.optString("op")
        val executor = if (op == "fetch") networkExecutor else storageExecutor
        try {
            executor.execute {
                val started = System.currentTimeMillis()
                val reply = try {
                    val result = handle(request)
                    logRequest(request, result, started)
                    JSONObject().put("id", id).put("ok", true).put("result", result ?: JSONObject.NULL)
                } catch (error: Exception) {
                    Log.w(TAG, "Request $op failed", error)
                    DiagnosticsLog.add("$op ${describe(request)} -> ERRO ${error.javaClass.simpleName}: ${error.message}")
                    JSONObject().put("id", id).put("ok", false).put("error", error.message ?: error.javaClass.simpleName)
                }
                mainHandler.post {
                    try {
                        replyProxy.postMessage(reply.toString())
                    } catch (error: Exception) {
                        // The page went away before the answer: nothing to deliver.
                    }
                }
            }
        } catch (error: java.util.concurrent.RejectedExecutionException) {
            // The activity is closing.
        }
    }

    private fun handle(request: JSONObject): Any? {
        val area = request.optString("area", "local")
        return when (val op = request.optString("op")) {
            "storage.get" -> {
                val found = storage.get(area, request.getJSONArray("keys").strings())
                JSONObject().apply { found.forEach { (key, value) -> put(key, value ?: JSONObject.NULL) } }
            }
            "storage.set" -> {
                val items = request.getJSONObject("items")
                storage.set(area, items.keys().asSequence().associateWith { items.getString(it) })
                null
            }
            "storage.remove" -> {
                storage.remove(area, request.getJSONArray("keys").strings())
                null
            }
            "fetch" -> scryfall.fetch(request)
            else -> throw IllegalArgumentException("Unknown request: $op")
        }
    }

    /** What a request was about, for the diagnostics log: the URL, or how many keys. */
    private fun describe(request: JSONObject): String = when (request.optString("op")) {
        "fetch" -> "${request.optString("method", "GET")} ${request.optString("url")}"
        "storage.set" -> "${request.optString("area")} ${request.optJSONObject("items")?.length() ?: 0} chave(s)"
        else -> "${request.optString("area")} ${request.optJSONArray("keys")?.length() ?: 0} chave(s)"
    }

    /** Logs Scryfall answers; storage requests are many (one per card) and only logged when they fail. */
    private fun logRequest(request: JSONObject, result: Any?, started: Long) {
        if (request.optString("op") != "fetch" || result !is JSONObject) return
        val elapsed = System.currentTimeMillis() - started
        DiagnosticsLog.add(
            "fetch ${describe(request)} -> ${result.optInt("status")} " +
                "(${result.optString("body").length} caracteres) em $elapsed ms",
        )
    }

    private fun JSONArray.strings(): List<String> = (0 until length()).map { getString(it) }

    companion object {
        /** The page-side name; see NATIVE_BRIDGE_NAME in native-bridge.ts. */
        const val BRIDGE_NAME = "lmdeNative"
        const val SCRIPT_ASSET = "lmde.js"
        private const val TAG = "ExtensionBridge"
    }
}
