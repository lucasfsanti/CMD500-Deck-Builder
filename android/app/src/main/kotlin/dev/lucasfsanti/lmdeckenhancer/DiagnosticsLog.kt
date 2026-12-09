package dev.lucasfsanti.lmdeckenhancer

import java.text.SimpleDateFormat
import java.util.ArrayDeque
import java.util.Date
import java.util.Locale

/**
 * The last things the app saw happen, for the diagnostics report: the
 * extension's requests to the app (Scryfall answers and failures) and the
 * page's console errors. Kept in memory only, and only the latest
 * [CAPACITY] entries.
 */
object DiagnosticsLog {
    private const val CAPACITY = 200
    private val entries = ArrayDeque<String>(CAPACITY)
    private val time = SimpleDateFormat("HH:mm:ss.SSS", Locale.ROOT)

    @Synchronized
    fun add(entry: String) {
        if (entries.size == CAPACITY) entries.removeFirst()
        entries.addLast("${time.format(Date())}  $entry")
    }

    @Synchronized
    fun snapshot(): List<String> = entries.toList()
}
