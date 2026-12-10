package dev.lucasfsanti.lmdeckenhancer

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class AppUpdatesTest {
    private fun asset(name: String, url: String = "https://github.com/x/y/releases/download/v0.2.0/$name") =
        JSONObject()
            .put("name", name)
            .put("state", "uploaded")
            .put("size", 1234)
            .put("browser_download_url", url)

    private fun release(
        tag: String = "v0.2.0",
        assets: List<JSONObject> = listOf(asset("ligamagic-deckbuilder-enhancer-v0.2.0.apk")),
        draft: Boolean = false,
        prerelease: Boolean = false,
    ) = JSONObject()
        .put("tag_name", tag)
        .put("html_url", "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/tag/$tag")
        .put("draft", draft)
        .put("prerelease", prerelease)
        .put("assets", JSONArray(assets))
        .toString()

    @Test
    fun versionCodeMatchesTheGradleBuild() {
        assertEquals(100, AppUpdates.versionCode("0.1.0"))
        assertEquals(10203, AppUpdates.versionCode("v1.2.3"))
        assertEquals(20000, AppUpdates.versionCode("2.0.0-beta.1"))
        assertEquals(1999, AppUpdates.versionCode("0.19.99"))
    }

    @Test
    fun versionCodeRefusesWhatIsNotMajorMinorPatch() {
        for (version in listOf("", "v", "1.2", "1.2.3.4", "1.x.3", "1.100.0", "1.2.100", "-1.2.3", "1..3")) {
            assertNull(version, AppUpdates.versionCode(version))
        }
    }

    @Test
    fun readsTheReleaseAndItsApk() {
        val parsed = AppUpdates.parseRelease(
            release(assets = listOf(asset("ligamagic-deckbuilder-enhancer-0.2.0-firefox.zip"), asset("ligamagic-deckbuilder-enhancer-v0.2.0.apk"))),
        )!!
        assertEquals("0.2.0", parsed.version)
        assertEquals(200, parsed.versionCode)
        assertEquals("ligamagic-deckbuilder-enhancer-v0.2.0.apk", parsed.apkName)
        assertEquals("https://github.com/x/y/releases/download/v0.2.0/ligamagic-deckbuilder-enhancer-v0.2.0.apk", parsed.apkUrl)
        assertEquals(1234L, parsed.apkSize)
        assertEquals("https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/tag/v0.2.0", parsed.pageUrl)
    }

    @Test
    fun aReleaseWithoutApkIsNoUpdate() {
        assertNull(AppUpdates.parseRelease(release(assets = listOf(asset("ligamagic-deckbuilder-enhancer-0.2.0-chromium.zip")))))
        assertNull(AppUpdates.parseRelease(release(assets = emptyList())))
        assertNull(AppUpdates.parseRelease(release(assets = listOf(asset("app.apk", url = "http://example.com/app.apk")))))
        assertNull(AppUpdates.parseRelease(release(assets = listOf(asset("app.apk").put("state", "starter")))))
    }

    @Test
    fun draftsPreReleasesAndOddTagsAreNoUpdate() {
        assertNull(AppUpdates.parseRelease(release(draft = true)))
        assertNull(AppUpdates.parseRelease(release(prerelease = true)))
        assertNull(AppUpdates.parseRelease(release(tag = "nightly")))
        assertNull(AppUpdates.parseRelease("""{"message":"Not Found"}"""))
        assertNull(AppUpdates.parseRelease("not json"))
    }

    @Test
    fun onlyANewerVersionIsAnUpdate() {
        val parsed = AppUpdates.parseRelease(release())
        assertEquals(parsed, AppUpdates.newerThan(parsed, 100))
        assertNull(AppUpdates.newerThan(parsed, 200))
        assertNull(AppUpdates.newerThan(parsed, 300))
        assertNull(AppUpdates.newerThan(null, 100))
    }
}
