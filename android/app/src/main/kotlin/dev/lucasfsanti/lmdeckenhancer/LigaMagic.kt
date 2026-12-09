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
}
