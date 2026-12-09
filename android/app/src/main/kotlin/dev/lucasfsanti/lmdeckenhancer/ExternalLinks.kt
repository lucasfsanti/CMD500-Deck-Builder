package dev.lucasfsanti.lmdeckenhancer

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import java.net.URISyntaxException

/** Hands a link the WebView shouldn't open to the app that should: the browser, the phone, e-mail… */
object ExternalLinks {

    fun open(context: Context, url: String) {
        val intent = if (url.startsWith("intent:")) {
            parseIntentUrl(url) ?: return fallback(context, url)
        } else {
            Intent(Intent.ACTION_VIEW, Uri.parse(url)).addCategory(Intent.CATEGORY_BROWSABLE)
        }
        try {
            context.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        } catch (error: ActivityNotFoundException) {
            fallback(context, url)
        }
    }

    /** An `intent:` link, limited to what a browser allows: no explicit component, browsable only. */
    private fun parseIntentUrl(url: String): Intent? = try {
        Intent.parseUri(url, Intent.URI_INTENT_SCHEME).apply {
            component = null
            selector = null
            addCategory(Intent.CATEGORY_BROWSABLE)
        }
    } catch (error: URISyntaxException) {
        null
    }

    private fun fallback(context: Context, url: String) {
        val fallbackUrl = if (url.startsWith("intent:")) {
            parseFallbackUrl(url)
        } else {
            null
        }
        if (fallbackUrl != null) {
            open(context, fallbackUrl)
        } else {
            Toast.makeText(context, R.string.no_app_for_link, Toast.LENGTH_SHORT).show()
        }
    }

    private fun parseFallbackUrl(url: String): String? = try {
        Intent.parseUri(url, Intent.URI_INTENT_SCHEME)
            .getStringExtra("browser_fallback_url")
            ?.takeIf { it.startsWith("https://") || it.startsWith("http://") }
    } catch (error: URISyntaxException) {
        null
    }
}
