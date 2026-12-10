package dev.lucasfsanti.lmdeckenhancer

import android.net.Uri

/** Where the app starts, and which pages the extension runs on. */
object LigaMagic {
    /** The user's deck list: the shortest way to a deck the deckbuilder opens. */
    const val HOME_URL = "https://www.ligamagic.com.br/?view=dks/decks"

    /** The extension's pages, as in its manifest's content_scripts matches. */
    val ORIGINS: Set<String> = setOf(
        "https://www.ligamagic.com.br",
        "https://ligamagic.com.br",
    )

    private val HOSTS: Set<String> = ORIGINS.map { Uri.parse(it).host!! }.toSet()

    fun isLigaMagic(uri: Uri?): Boolean =
        uri != null && uri.scheme == "https" && uri.host in HOSTS

    /**
     * LigaMagic's card search service, which the deckbuilder's search calls.
     * A verification it asks for opens in the app, with the app's cookies,
     * not in the phone's browser.
     */
    private val SEARCH_HOSTS: Set<String> = setOf("www.clubedaliga.com.br", "clubedaliga.com.br")

    /** Pages a new window opens on a screen of the app (PageActivity) rather than in the phone's browser. */
    fun opensInApp(uri: Uri?): Boolean =
        isLigaMagic(uri) || (uri != null && uri.scheme == "https" && uri.host in SEARCH_HOSTS)
}
