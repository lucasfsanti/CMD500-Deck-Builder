package dev.lucasfsanti.lmdeckenhancer

import android.annotation.SuppressLint
import android.app.AlertDialog
import android.app.DownloadManager
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.Message
import android.view.View
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.CookieManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.URLUtil
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

/**
 * LigaMagic in a WebView, with the extension running in it: the deckbuilder
 * shows on deck pages as it does in the browser. LigaMagic's pages and any
 * other web page the user follows stay in the app (logins and checkouts keep
 * their cookies). A link that opens a new window opens a LigaMagic page on a
 * screen of its own over this one (PageActivity: the card menu's "Ver na
 * LigaMagic"), so the deck and its unsaved edits stay as they are; any other
 * site ("Ver no Scryfall") and other apps' links (e-mail, WhatsApp…) go out to
 * the phone's browser or app.
 */
class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView
    private lateinit var progress: ProgressBar
    private lateinit var bridge: ExtensionBridge
    private lateinit var updater: AppUpdater

    private var pendingFileChooser: ValueCallback<Array<Uri>>? = null
    private val fileChooser = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        pendingFileChooser?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result.resultCode, result.data))
        pendingFileChooser = null
    }

    private val backToPreviousPage = object : OnBackPressedCallback(false) {
        override fun handleOnBackPressed() {
            if (webView.canGoBack()) webView.goBack()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        // LigaMagic's pages are light: dark status and navigation bar icons on white.
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.light(Color.WHITE, Color.BLACK),
            navigationBarStyle = SystemBarStyle.light(Color.WHITE, Color.BLACK),
        )
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val root = findViewById<View>(R.id.root)
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime(),
            )
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }

        webView = findViewById(R.id.web_view)
        progress = findViewById(R.id.progress)
        onBackPressedDispatcher.addCallback(this, backToPreviousPage)

        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)
        bridge = ExtensionBridge(this, BuildConfig.VERSION_NAME)
        configure(webView)
        bridge.install(webView)
        if (BuildConfig.DEBUG) setUpDiagnostics()
        updater = AppUpdater(this)

        if (savedInstanceState == null || webView.restoreState(savedInstanceState) == null) {
            webView.loadUrl(ligaMagicUrl(intent) ?: LigaMagic.HOME_URL)
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        ligaMagicUrl(intent)?.let(webView::loadUrl)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        updater.checkIfDue()
    }

    override fun onPause() {
        webView.onPause()
        CookieManager.getInstance().flush()
        super.onPause()
    }

    override fun onDestroy() {
        bridge.close()
        updater.close()
        (webView.parent as? ViewGroup)?.removeView(webView)
        webView.destroy()
        super.onDestroy()
    }

    /** Debug builds: the "Diagnóstico" button, which shares a report of this phone and page. */
    private fun setUpDiagnostics() {
        val button = findViewById<TextView>(R.id.diagnostics)
        button.visibility = View.VISIBLE
        button.setOnClickListener {
            AlertDialog.Builder(this)
                .setTitle(R.string.diagnostics_title)
                .setMessage(R.string.diagnostics_message)
                .setNegativeButton(R.string.diagnostics_cancel, null)
                .setPositiveButton(R.string.diagnostics_confirm) { _, _ ->
                    button.isEnabled = false
                    Toast.makeText(this, R.string.diagnostics_working, Toast.LENGTH_SHORT).show()
                    Diagnostics(this, webView, bridge).collectAndShare { button.isEnabled = true }
                }
                .show()
        }
    }

    /** The LigaMagic page a "Abrir com" link asks for, if that's what the intent carries. */
    private fun ligaMagicUrl(intent: Intent?): String? =
        intent?.takeIf { it.action == Intent.ACTION_VIEW }?.data
            ?.takeIf(LigaMagic::isLigaMagic)
            ?.toString()

    @SuppressLint("SetJavaScriptEnabled")
    private fun configure(view: WebView) {
        with(view.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            setSupportMultipleWindows(true)
            builtInZoomControls = true
            displayZoomControls = false
            allowFileAccess = false
            allowContentAccess = false
        }
        CookieManager.getInstance().apply {
            setAcceptCookie(true)
            // Captchas and payment pages embedded in LigaMagic's checkout.
            setAcceptThirdPartyCookies(view, true)
        }
        view.webViewClient = PageClient()
        view.webChromeClient = ChromeClient()
        view.setDownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            download(url, userAgent, contentDisposition, mimeType)
        }
    }

    private inner class PageClient : WebViewClient() {
        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
            if (!request.isForMainFrame) return false
            val scheme = request.url.scheme
            if (scheme == "https" || scheme == "http") return false
            ExternalLinks.open(this@MainActivity, request.url.toString())
            return true
        }

        override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
            progress.visibility = View.VISIBLE
        }

        override fun onPageFinished(view: WebView, url: String?) {
            progress.visibility = View.GONE
            bridge.injectIfNeeded(view, url)
        }

        override fun doUpdateVisitedHistory(view: WebView, url: String?, isReload: Boolean) {
            backToPreviousPage.isEnabled = view.canGoBack()
        }

        override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
            if (request.isForMainFrame) {
                Toast.makeText(this@MainActivity, R.string.load_error, Toast.LENGTH_LONG).show()
            }
        }

        override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
            // The page's renderer died (out of memory, usually): start over
            // with a fresh WebView instead of closing the app.
            recreate()
            return true
        }
    }

    private inner class ChromeClient : WebChromeClient() {
        override fun onProgressChanged(view: WebView, newProgress: Int) {
            progress.progress = newProgress
        }

        override fun onConsoleMessage(message: ConsoleMessage): Boolean {
            val level = message.messageLevel()
            if (level == ConsoleMessage.MessageLevel.ERROR || level == ConsoleMessage.MessageLevel.WARNING) {
                DiagnosticsLog.add("console ${level.name.lowercase()}: ${message.message()} (${message.sourceId()}:${message.lineNumber()})")
            }
            return false
        }

        /**
         * A new window (target=_blank, window.open): a LigaMagic page, or a
         * verification its card search asks for, opens on its own screen in
         * the app (PageActivity), anything else in the phone's browser.
         */
        override fun onCreateWindow(view: WebView, isDialog: Boolean, isUserGesture: Boolean, resultMsg: Message): Boolean {
            if (!isUserGesture) return false
            val popup = WebView(this@MainActivity)
            popup.webViewClient = object : WebViewClient() {
                private var handled = false

                private fun hand(url: String) {
                    if (handled || url == "about:blank") return
                    handled = true
                    val uri = Uri.parse(url)
                    if (LigaMagic.opensInApp(uri)) {
                        PageActivity.open(this@MainActivity, uri)
                    } else {
                        ExternalLinks.open(this@MainActivity, url)
                    }
                    popup.post { popup.destroy() }
                }

                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    hand(request.url.toString())
                    return true
                }

                override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
                    if (url != null && url != "about:blank") {
                        view.stopLoading()
                        hand(url)
                    }
                }
            }
            (resultMsg.obj as WebView.WebViewTransport).webView = popup
            resultMsg.sendToTarget()
            return true
        }

        override fun onShowFileChooser(
            view: WebView,
            callback: ValueCallback<Array<Uri>>,
            params: FileChooserParams,
        ): Boolean {
            pendingFileChooser?.onReceiveValue(null)
            pendingFileChooser = callback
            return try {
                fileChooser.launch(params.createIntent())
                true
            } catch (error: android.content.ActivityNotFoundException) {
                pendingFileChooser = null
                false
            }
        }
    }

    /** A download LigaMagic starts (an exported deck): through DownloadManager, with the user's LigaMagic session. */
    private fun download(url: String, userAgent: String, contentDisposition: String?, mimeType: String?) {
        val uri = Uri.parse(url)
        if (uri.scheme != "https" && uri.scheme != "http") {
            Toast.makeText(this, R.string.download_unsupported, Toast.LENGTH_SHORT).show()
            return
        }
        val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
        val request = DownloadManager.Request(uri).apply {
            CookieManager.getInstance().getCookie(url)?.let { addRequestHeader("Cookie", it) }
            addRequestHeader("User-Agent", userAgent)
            mimeType?.let(::setMimeType)
            setTitle(fileName)
            setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
            // From Android 10 on, the Downloads folder needs no permission;
            // before that, DownloadManager keeps the file in its own folder,
            // still listed in the Downloads app.
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName)
            }
        }
        getSystemService(DownloadManager::class.java).enqueue(request)
        Toast.makeText(this, getString(R.string.download_started, fileName), Toast.LENGTH_SHORT).show()
    }
}
