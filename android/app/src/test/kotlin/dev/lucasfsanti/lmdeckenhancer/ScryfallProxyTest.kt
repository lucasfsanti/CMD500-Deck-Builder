package dev.lucasfsanti.lmdeckenhancer

import java.io.IOException
import org.json.JSONObject
import org.junit.Assert.assertThrows
import org.junit.Test

class ScryfallProxyTest {
    private val proxy = ScryfallProxy("LigaMagicDeckbuilderEnhancer-Android/test")

    @Test
    fun refusesHostsOtherThanScryfallsApi() {
        for (url in listOf("https://www.ligamagic.com.br/", "https://scryfall.com/", "http://api.scryfall.com/cards/named")) {
            assertThrows(IOException::class.java) {
                proxy.fetch(JSONObject().put("url", url).put("method", "GET"))
            }
        }
    }

    @Test
    fun refusesMethodsTheExtensionDoesNotUse() {
        assertThrows(IOException::class.java) {
            proxy.fetch(JSONObject().put("url", "https://api.scryfall.com/cards/1").put("method", "DELETE"))
        }
    }
}
