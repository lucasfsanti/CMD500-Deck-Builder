package dev.lucasfsanti.lmdeckenhancer

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import java.util.concurrent.ConcurrentHashMap

/**
 * The extension's chrome.storage areas. "local" is a small key-value table on
 * the phone (the deckbuilder's view choice, the Scryfall card cache);
 * "session" lives as long as the app's process, as chrome.storage.session
 * lives as long as the browser. Values are the JSON strings the page sends.
 */
class ExtensionStorage(context: Context) {
    private val local = LocalDatabase(context.applicationContext)
    private val session = ConcurrentHashMap<String, String>()

    fun get(area: String, keys: List<String>): Map<String, String?> = when (area) {
        AREA_SESSION -> keys.associateWith { session[it] }
        else -> local.get(keys)
    }

    fun set(area: String, items: Map<String, String>) {
        when (area) {
            AREA_SESSION -> session.putAll(items)
            else -> local.set(items)
        }
    }

    fun remove(area: String, keys: List<String>) {
        when (area) {
            AREA_SESSION -> keys.forEach { session.remove(it) }
            else -> local.remove(keys)
        }
    }

    private class LocalDatabase(context: Context) :
        SQLiteOpenHelper(context, "extension-storage.db", null, 1) {

        override fun onCreate(db: SQLiteDatabase) {
            db.execSQL("CREATE TABLE entries (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL)")
        }

        override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) = Unit

        fun get(keys: List<String>): Map<String, String?> {
            val found = HashMap<String, String?>()
            keys.forEach { found[it] = null }
            if (keys.isEmpty()) return found
            keys.chunked(MAX_SQL_ARGS).forEach { chunk ->
                val placeholders = chunk.joinToString(",") { "?" }
                readableDatabase.rawQuery(
                    "SELECT key, value FROM entries WHERE key IN ($placeholders)",
                    chunk.toTypedArray(),
                ).use { cursor ->
                    while (cursor.moveToNext()) found[cursor.getString(0)] = cursor.getString(1)
                }
            }
            return found
        }

        fun set(items: Map<String, String>) {
            val db = writableDatabase
            db.beginTransaction()
            try {
                for ((key, value) in items) {
                    val row = ContentValues().apply {
                        put("key", key)
                        put("value", value)
                    }
                    db.insertWithOnConflict("entries", null, row, SQLiteDatabase.CONFLICT_REPLACE)
                }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
        }

        fun remove(keys: List<String>) {
            val db = writableDatabase
            db.beginTransaction()
            try {
                keys.forEach { db.delete("entries", "key = ?", arrayOf(it)) }
                db.setTransactionSuccessful()
            } finally {
                db.endTransaction()
            }
        }
    }

    companion object {
        const val AREA_SESSION = "session"
        private const val MAX_SQL_ARGS = 500
    }
}
