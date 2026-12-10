# App Android

Um app Android que abre o LigaMagic num navegador embutido (WebView) com o
LigaMagic Deckbuilder Enhancer funcionando dentro dele, como a extensão
funciona no computador: ao abrir a página de um deck, o deckbuilder aparece
no lugar do conteúdo, com a barra do LigaMagic em cima; "Salvar" grava o deck
pelo editor do próprio LigaMagic. Não é um app oficial do LigaMagic.

O app não tem uma cópia própria do deckbuilder: ele leva o mesmo código da
extensão (`extension/src`), empacotado num único script, `lmde.js`.

## Como funciona

```mermaid
flowchart LR
    A["📱 WebView<br/>com o LigaMagic"] -->|injeta no início<br/>de cada página| B["📄 lmde.js<br/>(content script + deckbuilder)"]
    B -->|chrome.storage,<br/>Scryfall| C["🔌 Ponte lmdeNative<br/>(só nas origens do LigaMagic)"]
    C --> D["🗄️ SQLite no aparelho"]
    C --> E["🔮 API do Scryfall"]
```

- **`lmde.js`** (`npm run build:android` em `extension/`) junta o content
  script, o handler do service worker e a UI do deckbuilder num só script
  clássico. As APIs de extensão que o código usa (`chrome.storage`,
  `chrome.runtime.sendMessage`) e o `fetch` vêm de
  `extension/src/android/chrome-shim.ts`, colocado no lugar desses globais
  pelo `inject` do esbuild: o código da extensão roda sem mudanças, e o
  `window.chrome` e o `window.fetch` da página do LigaMagic ficam intocados.
- **`ExtensionBridge.kt`** injeta o `lmde.js` em cada documento do LigaMagic
  no início do carregamento (`WebViewCompat.addDocumentStartJavaScript`). O
  script só roda no frame de cima, como o content script da extensão, e
  responde às mensagens da ponte `lmdeNative`
  (`WebViewCompat.addWebMessageListener`), que só existe nas origens
  `https://www.ligamagic.com.br` e `https://ligamagic.com.br`:
  - `chrome.storage.local` fica num SQLite do app, fora do armazenamento do
    próprio LigaMagic; `chrome.storage.session` fica na memória enquanto o
    app está aberto.
  - As chamadas à API do Scryfall saem do app (`ScryfallProxy.kt`), só para
    `https://api.scryfall.com`, e assim a política de segurança (CSP) da
    página do LigaMagic não as bloqueia.
- **`MainActivity.kt`** cuida do resto do navegador: voltar, carregamento,
  cookies (o login fica salvo), downloads (pelo `DownloadManager`, com a
  sessão do LigaMagic), envio de arquivos e links. Páginas web abertas na mesma
  aba continuam no app, para logins e pagamentos guardarem os cookies. Links
  que abrem uma nova janela abrem as páginas do LigaMagic numa tela própria do
  app, por cima do deck (`PageActivity.kt`: o "Ver na LigaMagic" do menu de
  cada carta, e o "Abrir verificação" quando o LigaMagic pede uma verificação
  na busca ou no preço, que assim fica resolvida com os cookies do app), que o "✕" ou o voltar fecham, deixando o deck como estava; os
  de outros sites (como "Ver no Scryfall") vão para o navegador do celular.
  Links de outros apps (e-mail, WhatsApp) vão para esses apps. Girar a tela ou abrir o teclado não recarrega a página, e
  as alterações não salvas do deck continuam lá.

Em WebViews antigos, sem as duas APIs acima, o script é injetado ao fim do
carregamento da página e guarda os dados no `localStorage` do LigaMagic
(sob o prefixo `lmde:`).

## Instalando no celular

O app não está na Play Store (veja [Limitações](#limitações)). Para
instalar:

1. Baixe o APK:
   - **Versões publicadas:** o `ligamagic-deckbuilder-enhancer-vX.Y.Z.apk`
     em [Releases](https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/latest),
     quando a release tiver um. Ele é assinado sempre com a mesma chave e
     atualiza a versão instalada; instalado assim, o app se atualiza sozinho
     (veja [Atualizações](#atualizações)).
   - **Último código:** na aba Actions, workflow **Android**, abra a última
     execução e baixe o artefato `deckbuilder-enhancer-debug-apk`. O app de
     debug se chama **Deckbuilder Enhancer (debug)** e é instalado ao lado do
     app das releases, com os próprios dados (e o próprio login no
     LigaMagic). Com a chave de debug cadastrada nos secrets (veja
     [Chave de debug](#chave-de-debug)), todo APK de debug do Actions sai
     com a mesma assinatura, e um novo instala por cima do anterior. Só um
     APK mais antigo que o instalado (de `versionCode` menor) não instala
     por cima: desinstale o de debug antes.
2. Abra o APK no celular e permita, quando o Android pedir, a instalação de
   apps dessa origem (o navegador ou o gerenciador de arquivos).
3. Abra o **Deckbuilder Enhancer**, entre na sua conta do LigaMagic e abra um
   deck.

Requer Android 8.0 ou mais novo, com o Android System WebView atualizado
pela Play Store.

## Atualizações

O app instalado pelo APK das releases se atualiza sozinho
(`AppUpdater.kt`). Cada vez que ele volta para a tela, no máximo a cada 12
horas, pergunta ao GitHub pela última release
(`api.github.com/repos/…/releases/latest`). Se ela for mais nova que a
instalada e tiver um APK, o app:

1. baixa o APK em segundo plano (algumas centenas de KB);
2. confere que é este app, numa versão mais nova, assinado com a mesma chave
   do instalado;
3. pergunta se pode instalar: **Instalar**, **Agora não** (pergunta de novo em
   12 horas) ou **Novidades** (abre a página da release). A instalação fecha
   o app, por isso ele sempre pergunta: o deck pode ter alterações não salvas.

Na primeira atualização, o Android pede para permitir que o Deckbuilder
Enhancer instale apps ("Permitir desta fonte"). Do Android 12 em diante, o
app pede para se atualizar sem outra confirmação; quando o Android ainda
quer uma (e nas versões anteriores), ele mostra a sua tela de "Atualizar este
app?". Depois, é só abrir o app de novo.

O Android só aceita uma atualização assinada com a mesma chave do app
instalado. Por isso:

- só os APKs das releases, assinados pela chave dos secrets (veja
  [APK assinado nas releases](#apk-assinado-nas-releases)), se atualizam;
- um APK de debug (do Actions ou compilado na sua máquina) não procura
  atualizações. Ele é outro app (`dev.lucasfsanti.lmdeckenhancer.debug`),
  assinado com uma chave de debug: para recebê-las, instale também o APK de
  uma release;
- se a chave dos secrets mudar, os apps instalados com a anterior não
  conseguem se atualizar: o app avisa e aponta a página da versão, para
  desinstalar e instalar de novo.

## Compilando

Requisitos: Node.js 22, JDK 17 ou mais novo e o Android SDK (o do Android
Studio serve; aponte `ANDROID_HOME` para ele ou crie
`android/local.properties` com `sdk.dir=...`).

```bash
cd extension
npm ci
npm run build:android          # gera extension/dist-android/lmde.js

cd ../android
./gradlew assembleDebug        # app/build/outputs/apk/debug/app-debug.apk
./gradlew installDebug         # instala no celular conectado por USB (depuração USB ativa)
```

O Gradle copia o `lmde.js` para os assets do app a cada build. Se o arquivo
não existir, o build para e diz o comando que falta. Depois de mudar algo em
`extension/src`, rode `npm run build:android` de novo antes do Gradle. A
versão do app é a de `extension/package.json`.

Nos builds de debug, a página pode ser inspecionada pelo Chrome do
computador, em `chrome://inspect`, com o celular conectado por USB.

### Verificação sem celular

`extension/scripts/verify-android.mjs` roda o `lmde.js` no Chromium como o
WebView do app roda: injetado no início de cada documento, com uma ponte
`lmdeNative` simulada. Ele confere que o deckbuilder monta, que o
armazenamento e o Scryfall passam pela ponte, que nada roda dentro de frames
e que a escolha "Ver página original" é lembrada entre páginas.

```bash
cd extension
npm install --no-save playwright
npm run build:android
node scripts/verify-android.mjs
```

### Diagnóstico no celular

Os builds de debug têm um botão **Diagnóstico** na borda esquerda da tela.
Ele gera um arquivo `lmde-diagnostico-….json` e abre o menu de
compartilhar do Android. O arquivo traz:

- as versões do app, do Android e do WebView, e se o WebView tem a ponte
  e a injeção no início da página;
- duas consultas ao Scryfall feitas pelo app naquele momento, com o status ou
  o erro completo;
- as últimas respostas do Scryfall vistas pela ponte e os erros do console da
  página;
- o texto que o deckbuilder mostra (grupos, contagens, rodapé);
- o HTML da página aberta, sem o deckbuilder, que inclui o nome da conta do
  LigaMagic.

Com o HTML, uma página real do LigaMagic que o deckbuilder lê errado pode virar
uma fixture em `extension/test/fixtures/` e ser reproduzida sem o celular.

## APK assinado nas releases

O workflow **Android** (`.github/workflows/android.yml`) gera o APK de debug a
cada push que mexe em `android/` ou `extension/`. Quando uma release é
publicada (pelo workflow **Release**, que o chama em seguida, ou pela
interface do GitHub), ele gera o APK de release, assina e anexa à release como
`ligamagic-deckbuilder-enhancer-vX.Y.Z.apk`, o arquivo que os apps instalados
baixam para se atualizar. Para isso, estes secrets precisam estar cadastrados
em Settings → Secrets and variables → Actions:

| Secret | Conteúdo |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | o keystore, em base64 |
| `ANDROID_KEYSTORE_PASSWORD` | a senha do keystore |
| `ANDROID_KEY_ALIAS` | o alias da chave |
| `ANDROID_KEY_PASSWORD` | a senha da chave |

Para criar a chave (uma vez só, e guarde o arquivo e as senhas: sem eles, as
próximas versões não atualizam o app já instalado):

```bash
keytool -genkeypair -v -keystore release.jks -alias deckbuilder-enhancer \
  -keyalg RSA -keysize 4096 -validity 10000
base64 -w0 release.jks          # o valor de ANDROID_KEYSTORE_BASE64
```

Para anexar o APK a uma release que saiu sem ele (os secrets foram
cadastrados depois, por exemplo), rode o workflow **Android** à mão, em
Actions → Android → Run workflow, com a tag da release (`v0.2.0`).

Para gerar o APK assinado localmente, exporte `ANDROID_KEYSTORE_FILE` (o
caminho do `.jks`) e as três variáveis de senha e alias acima, e rode
`./gradlew assembleRelease`. Sem elas, o `assembleRelease` gera um APK não
assinado.

### Chave de debug

Os APKs de debug do Actions são assinados com a chave destes secrets, para
que um novo instale por cima do anterior sem desinstalar:

| Secret | Conteúdo |
| --- | --- |
| `ANDROID_DEBUG_KEYSTORE_BASE64` | o keystore de debug, em base64 |
| `ANDROID_DEBUG_KEYSTORE_PASSWORD` | a senha do keystore (e da chave) |

Sem eles, cada execução assina com uma chave nova. Para criar a chave (o
alias precisa ser `androiddebugkey`; o keytool pede a senha):

```bash
keytool -genkeypair -v -keystore debug.keystore -storetype PKCS12 \
  -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Android Debug,O=Android,C=US"
base64 -w0 debug.keystore       # o valor de ANDROID_DEBUG_KEYSTORE_BASE64
```

Use uma chave diferente da de release. Se a chave de debug mudar, o app de
debug instalado com a anterior precisa ser desinstalado uma vez.

Para compilar localmente com a mesma chave (e instalar por cima do APK do
Actions), exporte `ANDROID_DEBUG_KEYSTORE_FILE` (o caminho do keystore) e
`ANDROID_DEBUG_KEYSTORE_PASSWORD` antes do `./gradlew assembleDebug`. Sem
elas, o build usa a chave de debug da sua máquina
(`~/.android/debug.keystore`).

## Limitações

- **Login com Google ou Facebook:** o Google recusa login dentro de WebView
  ("disallowed_useragent"). Se a sua conta do LigaMagic entra pelo Google,
  defina uma senha no LigaMagic e entre com e-mail e senha no app.
- **Play Store:** apps que embrulham o site de outra empresa costumam ser
  recusados pela Play Store (políticas de spam de WebView e de propriedade
  intelectual). Publicar lá provavelmente exigiria autorização do LigaMagic.
  O APK é distribuído pelo GitHub.
- **Testado sem celular:** o script é verificado no Chromium e o app é
  compilado no CI. O comportamento num aparelho real (teclado, voltar,
  downloads, login) ainda precisa ser conferido à mão.
- **Firefox para Android:** quem prefere não instalar um app pode usar a
  extensão no Firefox para Android, com o mesmo deckbuilder.
