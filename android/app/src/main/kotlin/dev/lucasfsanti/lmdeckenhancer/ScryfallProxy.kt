package dev.lucasfsanti.lmdeckenhancer

import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import org.json.JSONObject

/**
 * Makes the extension's requests to Scryfall's API from the app, so
 * LigaMagic's page rules (Content-Security-Policy) don't decide whether card
 * data loads. Only https://api.scryfall.com is reachable this way; the page
 * gets back the status, the content type and the body as text.
 */
class ScryfallProxy(private val userAgent: String) {

    fun fetch(request: JSONObject): JSONObject {
        val url = URL(request.getString("url"))
        if (url.protocol != "https" || url.host !in ALLOWED_HOSTS) {
            throw IOException("Host not allowed: ${url.host}")
        }
        val method = request.optString("method", "GET").uppercase()
        if (method !in ALLOWED_METHODS) throw IOException("Method not allowed: $method")

        val connection = url.openConnection() as HttpURLConnection
        try {
            connection.requestMethod = method
            connection.connectTimeout = TIMEOUT_MS
            connection.readTimeout = TIMEOUT_MS
            connection.instanceFollowRedirects = true
            // Scryfall asks every client to name itself and to accept JSON.
            connection.setRequestProperty("User-Agent", userAgent)
            connection.setRequestProperty("Accept", "application/json;q=0.9,*/*;q=0.8")
            request.optJSONObject("headers")?.let { headers ->
                for (name in headers.keys()) {
                    if (name.lowercase() in DROPPED_HEADERS) continue
                    connection.setRequestProperty(name, headers.getString(name))
                }
            }
            if (request.has("body") && method != "GET") {
                val body = request.getString("body").toByteArray(Charsets.UTF_8)
                connection.doOutput = true
                connection.setFixedLengthStreamingMode(body.size)
                connection.outputStream.use { it.write(body) }
            }

            val status = connection.responseCode
            val stream = if (status >= 400) connection.errorStream else connection.inputStream
            val body = stream?.use { it.readBytes().toString(Charsets.UTF_8) } ?: ""
            return JSONObject()
                .put("status", status)
                .put("statusText", connection.responseMessage ?: "")
                .put("contentType", connection.contentType ?: "")
                .put("body", body)
        } finally {
            connection.disconnect()
        }
    }

    companion object {
        private val ALLOWED_HOSTS = setOf("api.scryfall.com")
        private val ALLOWED_METHODS = setOf("GET", "POST")
        private val DROPPED_HEADERS = setOf("user-agent", "accept", "host", "cookie", "content-length", "connection")
        private const val TIMEOUT_MS = 20_000
    }
}
