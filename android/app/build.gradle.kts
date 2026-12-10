import groovy.json.JsonSlurper

plugins {
    id("com.android.application")
}

// The app carries the extension's version: extension/package.json.
val extensionDir: File = rootProject.file("../extension")
val extensionVersion: String = run {
    @Suppress("UNCHECKED_CAST")
    val packageJson = JsonSlurper().parse(File(extensionDir, "package.json")) as Map<String, Any>
    packageJson["version"] as String
}
// 1.2.3 -> 10203: grows with every version the extension publishes.
val extensionVersionCode: Int = extensionVersion
    .substringBefore('-')
    .split('.')
    .map { it.toInt() }
    .let { (major, minor, patch) -> major * 10000 + minor * 100 + patch }

// Release signing comes from the environment, so no key ever lands in the
// repository (see android/README.md). Without it, the release build is unsigned.
val releaseKeystore: String? = System.getenv("ANDROID_KEYSTORE_FILE")
// The same for the debug key, which CI keeps in a secret too, so every debug
// APK it builds installs over the last one. Without it, debug builds sign with
// the machine's own ~/.android/debug.keystore.
val debugKeystore: String? = System.getenv("ANDROID_DEBUG_KEYSTORE_FILE")

android {
    namespace = "dev.lucasfsanti.lmdeckenhancer"
    compileSdk {
        version = release(37) { minorApiLevel = 2 }
    }

    defaultConfig {
        applicationId = "dev.lucasfsanti.lmdeckenhancer"
        minSdk = 26
        targetSdk = 36
        versionCode = extensionVersionCode
        versionName = extensionVersion
    }

    signingConfigs {
        if (debugKeystore != null) {
            getByName("debug") {
                storeFile = file(debugKeystore)
                storePassword = System.getenv("ANDROID_DEBUG_KEYSTORE_PASSWORD")
                keyAlias = "androiddebugkey"
                keyPassword = System.getenv("ANDROID_DEBUG_KEYSTORE_PASSWORD")
            }
        }
        if (releaseKeystore != null) {
            create("release") {
                storeFile = file(releaseKeystore)
                storePassword = System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("ANDROID_KEY_ALIAS")
                keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        // dev.lucasfsanti.lmdeckenhancer.debug: installs beside the release
        // app, with its own data (and its own LigaMagic login).
        debug {
            applicationIdSuffix = ".debug"
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            if (releaseKeystore != null) signingConfig = signingConfigs.getByName("release")
        }
    }

    buildFeatures {
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.activity:activity:1.13.0")
    implementation("androidx.core:core:1.19.1")
    implementation("androidx.webkit:webkit:1.18.0")

    testImplementation("junit:junit:4.13.2")
    // The real org.json, in place of android.jar's stubs, for the JVM tests.
    testImplementation("org.json:json:20250517")
}

/**
 * Copies the extension's Android bundle (extension/dist-android/lmde.js, from
 * `npm run build:android`) into the app's assets.
 */
abstract class ExtensionBundleTask : DefaultTask() {
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.NONE)
    abstract val bundle: ConfigurableFileCollection

    @get:OutputDirectory
    abstract val outputDir: DirectoryProperty

    @TaskAction
    fun copy() {
        val source = bundle.singleFile
        if (!source.isFile) {
            throw GradleException(
                "Falta ${source.path}. Gere o script da extensão antes: " +
                    "cd extension && npm ci && npm run build:android",
            )
        }
        val out = outputDir.get().asFile
        out.deleteRecursively()
        out.mkdirs()
        source.copyTo(File(out, "lmde.js"))
    }
}

val extensionBundle = tasks.register<ExtensionBundleTask>("extensionBundle") {
    bundle.from(File(extensionDir, "dist-android/lmde.js"))
}

androidComponents {
    onVariants { variant ->
        variant.sources.assets?.addGeneratedSourceDirectory(extensionBundle, ExtensionBundleTask::outputDir)
    }
}
