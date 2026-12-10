<div align="center">

# LigaMagic Deckbuilder Enhancer

![Node](https://img.shields.io/badge/node-%3E%3D18-339933.svg)
![Manifest V3](https://img.shields.io/badge/manifest-v3-orange.svg)
![Testes: Vitest](https://img.shields.io/badge/testes-vitest-6E9F18.svg)

</div>

Uma extensão de navegador que adiciona controle de orçamento e verificação de legalidade de formato às páginas de deck do LigaMagic, para qualquer formato que o LigaMagic oferece: legalidade no formato do deck, orçamento nos formatos com teto (Commander 10, 250, 300 e 500, Duel Commander 500) e tamanho do deck nos formatos com comandante.

> Documentação voltada a instalação e desenvolvimento. Para a visão geral do produto e casos de uso, veja o [README principal](../README.md).

## ✨ O que ela faz

- 🔍 Lê a página de deck do LigaMagic aberta no momento diretamente do HTML dela (sem precisar de conta ou acesso à API do LigaMagic) — comandante(s), deck principal, sideboard e maybeboard, o preço mais baixo listado de cada carta, e a arte de cada carta (o próprio LigaMagic já embute isso na página para seu recurso de pré-visualização ao passar o mouse).
- 🗂️ Mostra o montador de decks no lugar do conteúdo da página de deck do LigaMagic (`?view=dks/deck`; a lista de decks `?view=dks/decks` e as coleções ficam intocadas), logo abaixo da barra superior do próprio LigaMagic (que continua funcionando), sem nenhum clique na barra de ferramentas. O menu ☰ do deck traz as opções originais do LigaMagic. "Ver página original" volta à página do LigaMagic e o botão flutuante "Deckbuilder Enhancer" retorna ao montador sem perder edições; a escolha fica lembrada.
- 🔮 Enriquece as cartas capturadas com dados de tipo/cor/CMC e a legalidade em cada formato chamando diretamente a [API pública do Scryfall](https://scryfall.com/docs/api) pelo navegador (em lote, não uma requisição por carta) — nenhum backend nosso envolvido. A arte das cartas vem da própria página do LigaMagic, então a visão Visual continua mostrando arte de verdade mesmo se o Scryfall estiver inacessível.
- 👁️ Oferece tanto uma visão em Lista (linhas compactas) quanto uma visão Visual (miniaturas com a arte das cartas) para cada zona, com um eixo de agrupamento selecionável (Tipo, Cor ou Custo de Mana).
- 📊 Mostra gráficos interativos do Deck Principal, recalculados ao vivo: a curva de mana empilhada por cor (ou por permanentes e mágicas) com o custo médio com e sem terrenos, os símbolos nos custos × as fontes de mana de cada cor, e os tipos por cor. Cada barra mostra contagem, porcentagem e cartas (mouse, toque ou teclado), e um clique filtra o deck por ela.
- 💰 Nos formatos com teto (Commander 10, 250, 300 e 500, Duel Commander 500), calcula o orçamento do deck (menor preço somando o Deck Principal, o comandante parceiro e o Sideboard, excluindo o comandante principal, o Maybeboard e terrenos básicos) contra o teto do formato, com feedback visual ao vivo. Nos outros formatos, o rodapé mostra o valor total do deck (comandantes, Deck Principal e Sideboard, sem o Maybeboard) sem validá-lo.
- ⚠️ Nos formatos com comandante, mostra, ao vivo, um aviso visual quando o deck ultrapassa o tamanho do formato (99 no Commander, 59 no Brawl e no Oathbreaker, 49 no Tiny Leaders, sem contar o comandante principal), contado no Deck Principal e no Comandante Parceiro. Nos outros formatos, o rodapé mostra o total de cartas do deck (comandantes e Deck Principal) sem validá-lo. Nos formatos singleton cada carta não básica tem uma cópia; nos outros, a quantidade do LigaMagic é mantida e editável. As regras de cada formato ficam em `src/lib/format/formats.ts`.
- ✅ Verifica cada carta contra a lista de banidos do formato com que o deck está salvo no LigaMagic: os formatos que o Scryfall cobre (Standard, Pioneer, Modern, Legacy, Vintage, Pauper, Commander e suas versões de orçamento, Duel Commander, Brawl, Oathbreaker…) leem a legalidade do Scryfall ao vivo; Duel Commander 500 lê um conjunto de dados empacotado com a extensão (com curadoria a partir do [duelcommander.org](https://www.duelcommander.org/banlist/), já que esse formato não tem API pública).
- 🖱️ Permite arrastar cartas entre zonas — com uma cópia semitransparente da carta acompanhando o cursor durante o arraste —, reordenar cartas dentro da própria zona, editar quantidades e preços, mover ou excluir uma carta pelo menu que abre no botão "⋮" de cada carta ou no clique direito (o Comandante principal não tem "Excluir": ele sai sendo movido para outra zona). No estilo do Moxfield, a coluna lateral mostra em 251×350 a carta sob o mouse (o Comandante até você passar o mouse em outra), com os gráficos abaixo; Comandante e Companheiro são os primeiros grupos do Main Deck (só aparecem quando têm carta; uma zona vazia é preenchida pelo "Mover para…" do clique direito), e o Sideboard e o Maybeboard vêm logo abaixo, como zonas separadas (como no LigaMagic); os grupos se distribuem em colunas que ocupam toda a largura. Nome do deck, busca e "Salvar" ficam numa barra fixa no topo; filtro e controles de visualização logo abaixo dela; valor do deck e validação ao lado de "Salvar"; "Ver página original" no canto de baixo. Para exportar, use "Exportar" no menu ☰ do deck, que é o do próprio LigaMagic.
- 🔀 Ordena cada zona por Valor de Mana, Nome, Cor ou Preço, independentemente do eixo de agrupamento (Tipo/Cor/Custo de Mana).
- 🔤 Mostra o custo de mana de cada carta com os ícones oficiais do LigaMagic na visão em Lista, inclusive por face em cartas de dois lados ou custo dividido.
- 🔎 Oferece um só filtro de nome para todas as zonas, sem afetar orçamento, contagem de cartas, legalidade ou gráficos.
- ➕ A busca de cartas mostra, em cada resultado, o custo de mana da carta (do Scryfall, numa só consulta por busca) e quantas cópias o deck já tem em cada zona.
- 💾 "Salvar" grava o deck no LigaMagic pelo editor do próprio LigaMagic, carregado num frame invisível da página do deck: a validação e o envio são os do LigaMagic, e a aba não sai do deck. Se ele recusar o deck, a mensagem dele e as linhas que ele marcou como inválidas aparecem no deckbuilder, com as cartas correspondentes marcadas; se o editor não puder ser usado em segundo plano, "Abrir no editor do LigaMagic" salva pelo editor visível. Busca e "Salvar" só aparecem nos decks do próprio usuário.
- 🌐 Alterna o nome exibido de cada carta entre inglês e português (LigaMagic) via um toggle na barra do deck.
- 🎨 Usa a identidade visual do LigaMagic (cores, fonte Open Sans e componentes), para não destoar do site.

## 📋 Requisitos

- Node.js 18+ e npm.
- Google Chrome, Microsoft Edge (ou outro navegador baseado em Chromium) ou Firefox 142+ para carregar a extensão descompactada.

## ⚙️ Configuração

```bash
npm install
npm run build
```

Isso gera `dist/`, contendo a extensão descompactada para Chrome e Edge (`manifest.json`, `background.js`, `content.js`, `ui.js`, ícones). `npm run build:firefox` gera a versão do Firefox em `dist-firefox/`, e `npm run build:android` gera `dist-android/lmde.js`, o script que o app Android injeta nas páginas do LigaMagic (veja [`../android/README.md`](../android/README.md)).

O código é o mesmo nos dois builds; muda o manifesto. O do Chromium é `public/manifest.json` como está. O do Firefox é derivado dele por `scripts/build.mjs`:

- o background roda como event page (`background.scripts`), já que o Firefox não usa service workers em extensões;
- `browser_specific_settings.gecko` traz o id fixo da extensão (`ligamagic-deckbuilder-enhancer@lucasfsanti`), a versão mínima (Firefox 142) e a declaração de coleta de dados (`websiteContent`, obrigatória: os nomes das cartas lidos da página do deck vão para a API do Scryfall; nenhum dado pessoal ou de navegação sai do navegador), e `browser_specific_settings.gecko_android` a torna instalável também no Firefox para Android, a partir da mesma versão;
- sai `use_dynamic_url`, que só existe no Chromium, e entra o ícone de 96 px.

## 🧩 Carregando a extensão no Chrome

1. Rode `npm run build` (ou `node scripts/build.mjs --watch` enquanto estiver desenvolvendo).
2. Abra `chrome://extensions`.
3. Ative o "Modo de desenvolvedor" (canto superior direito).
4. Clique em "Carregar sem compactação" e selecione o diretório `dist/` deste projeto.
5. Abra uma página de deck do LigaMagic (`https://www.ligamagic.com.br/?view=dks/deck&id=<n>`) — o montador de decks aparece no lugar do conteúdo da página, abaixo da barra do LigaMagic. Use "Ver página original" para ver a página do LigaMagic e o botão flutuante "Deckbuilder Enhancer" para voltar. Cada aba mostra apenas o deck da sua própria página.

Rode `npm run build` novamente após qualquer mudança no código-fonte e clique no ícone de recarregar no card da extensão em `chrome://extensions` para aplicá-la. No Edge, o caminho é o mesmo em `edge://extensions`.

## 🦊 Carregando a extensão no Firefox

1. Rode `npm run build:firefox`.
2. Rode `npm run start:firefox`: o [web-ext](https://github.com/mozilla/web-ext) abre o Firefox num perfil temporário com a extensão instalada.
3. Outra opção: em `about:debugging#/runtime/this-firefox`, use "Carregar extensão temporária…" e escolha `dist-firefox/manifest.json`. A extensão fica instalada até o Firefox fechar.

`npm run lint:firefox` roda o validador do addons.mozilla.org (o mesmo que a loja usa no envio). Os dois avisos de `innerHTML` que ele dá em `ui.js` vêm do React DOM, não do código da extensão.

## 🎨 Ícones

O ícone (uma carta em itálico com um brilho, sobre o laranja do LigaMagic) vem de `assets/icon.svg`. Nos tamanhos de 16 e 32 px usamos `assets/icon-small.svg`, sem as faíscas pequenas. Os PNGs ficam versionados em `public/icons/`, junto com o logo de 300 px das lojas em `store/`, para o build não precisar de rasterizador. Depois de mudar um SVG, gere os PNGs de novo:

```bash
npm install --no-save playwright
node scripts/render-icons.mjs
```

## 🖼️ Imagens e textos das lojas

`store/` guarda o que as listagens pedem: as capturas de 1280×800 (`screenshot-1.png` a `screenshot-4.png`), os tiles promocionais (`promo-440x280.png` e `marquee-1400x560.png`), o logo de 300 px e, em `store/listing.md`, os textos para copiar em cada painel (resumo, descrição, justificativas de permissão, notas para o revisor). A política de privacidade é `docs/privacidade.html`, publicada pelo GitHub Pages.

### Site público

O GitHub Pages publica a pasta `docs/` da `main` em https://lm-deckenhancer.lucasfsanti.dev/ (o domínio está em `docs/CNAME`; o endereço antigo, `lucasfsanti.github.io/LigaMagic-Deckbuilder-Enhancer/`, redireciona para ele):

- `docs/index.html` — a página da extensão, escrita à mão, com as meta tags de SEO, Open Graph e os dados estruturados (`SoftwareApplication` e `FAQPage`). Ao mudar uma funcionalidade, atualize o texto, o JSON-LD e a `lastmod` de `docs/sitemap.xml`.
- `docs/assets/` — capturas, imagem de compartilhamento e ícones, gerados de `store/raw/` por `node scripts/site-assets.mjs` (Playwright, como `store-assets.mjs`).
- `docs/demo/` — a demonstração offline, gerada por `npm run build:demo`, que só reescreve essa pasta.
- `docs/privacidade.html` — a política de privacidade.

As capturas são montadas por `scripts/store-assets.mjs` a partir de `store/raw/`: telas tiradas à mão num navegador de verdade, num deck público do LigaMagic ao vivo (o Cloudflare do LigaMagic bloqueia navegadores automatizados), com o nome da conta escondido do cabeçalho. Cada uma ganha uma moldura laranja com legenda; as legendas ficam no script. Depois de trocar uma captura ou uma legenda:

```bash
npm install --no-save playwright
node scripts/store-assets.mjs
```

## 📦 Publicando nas lojas

```bash
npm run package
```

Esse comando faz os dois builds e grava em `release/`:

| Arquivo | Para |
|---|---|
| `…-chromium.zip` | Chrome Web Store e Microsoft Edge Add-ons (Partner Center) |
| `…-firefox.zip` | addons.mozilla.org |
| `…-source.zip` | o código-fonte que o AMO pede, porque os scripts enviados são empacotados e minificados |

O zip de código-fonte é um `git archive` da pasta `extension/` no último commit, então faça o commit antes de empacotar (o script avisa se houver mudanças pendentes). No envio ao AMO, as instruções de build são: Node.js 18+ e npm, `npm ci` e `npm run build:firefox`, que reproduzem `dist-firefox/`. Os source maps ficam fora dos zips das lojas.

Antes de cada envio, suba a versão em `package.json` e em `public/manifest.json`. As duas precisam ser iguais, e `npm run package` falha se não forem.

## 🏷️ Publicando no GitHub Releases

1. Suba a versão em `package.json` (e no `package-lock.json`, com `npm version <x.y.z> --no-git-tag-version`) e em `public/manifest.json`, num PR, e faça o merge na `main`. A `main` só aceita mudanças por PR, então o workflow não sobe a versão sozinho.
2. Em **Actions → Release → Run workflow**, rode na branch `main`. Marque "rascunho" para revisar a release antes de publicar.

O workflow [`release.yml`](../.github/workflows/release.yml) confere que as duas versões batem e que ela ainda não foi publicada, roda o typecheck e os testes, executa `npm run package`, cria a tag `vX.Y.Z` e a release com os três zips. O texto da release vem de [`.github/release-notes.md`](../.github/release-notes.md), com `{{VERSION}}` trocado pela versão, seguido da lista de PRs desde a release anterior. Em seguida, o workflow [`stores.yml`](../.github/workflows/stores.yml) envia a versão às lojas (veja abaixo), o [`android.yml`](../.github/workflows/android.yml) anexa o APK do app Android e o [`firefox-xpi.yml`](../.github/workflows/firefox-xpi.yml) anexa o XPI do Firefox. Se a release foi criada como rascunho, isso tudo acontece quando você a publica.

## 🔄 Atualizações de quem instala pelo GitHub

- **Firefox:** o `…-firefox.xpi` das releases é um complemento à parte no Firefox Add-ons, não listado (id `ligamagic-deckbuilder-enhancer-github@lucasfsanti`), gerado por `node scripts/build.mjs --target=firefox-github`. A Mozilla o assina na hora, sem revisão. O manifest dele tem um `update_url` que aponta para o `firefox-updates.json` da última release (`releases/latest/download/firefox-updates.json`), com a versão, o link e o hash do XPI (`scripts/firefox-update-manifest.mjs`); o Firefox consulta esse arquivo e se atualiza sozinho. É outro id porque o AMO não aceita o mesmo número de versão numa versão listada e numa não listada do mesmo complemento. O workflow [`firefox-xpi.yml`](../.github/workflows/firefox-xpi.yml) usa os secrets `AMO_API_KEY` e `AMO_API_SECRET` (veja [Firefox Add-ons](#firefox-add-ons)); sem eles, a release sai sem o XPI.
- **Chrome, Edge, Opera e Brave:** fora da loja, esses navegadores não atualizam extensões. Carregada sem compactação, a extensão (`management.getSelf()` diz `installType: "development"`) pergunta à API do GitHub pela última release, no máximo uma vez por dia, e o rodapé do deckbuilder mostra **Nova versão X.Y.Z**, com o link para a release, até ela ser instalada ou o aviso ser dispensado no ✕ (`src/lib/updates/`). As instalações pela loja e o app Android não fazem essa consulta. `node scripts/verify-update-notice.mjs` confere isso no navegador.

## 🚀 Envio automático às lojas

O workflow **Lojas** ([`stores.yml`](../.github/workflows/stores.yml)) pega os zips da release e manda a versão para revisão na Chrome Web Store, no Edge Add-ons e no Firefox Add-ons. Cada loja publica a versão quando a revisão dela passa. Ele roda sozinho depois do workflow Release e pode ser rodado à mão em **Actions → Lojas → Run workflow** (com a tag e a loja), para reenviar uma versão que falhou.

Cada loja é um job separado: uma falha não impede as outras, e a loja sem credenciais é pulada com um aviso. As credenciais ficam em **Settings → Secrets and variables → Actions → New repository secret**. Os jobs usam o ambiente `lojas`: para aprovar cada envio antes de ele sair, adicione-se como revisor obrigatório em **Settings → Environments → lojas**.

A primeira versão de cada loja tem de ser enviada à mão, pelo painel; a API só envia versões novas de um item que já existe. E cada envio precisa de uma versão maior que a anterior.

### Chrome Web Store

Usa uma conta de serviço do Google Cloud, sem login interativo.

1. A conta Google do painel da Chrome Web Store precisa ter a verificação em duas etapas ativada.
2. No [Google Cloud Console](https://console.cloud.google.com/), crie um projeto (ou use um existente), procure **Chrome Web Store API** e ative a API.
3. Em [IAM → Contas de serviço](https://console.cloud.google.com/iam-admin/serviceaccounts), crie uma conta de serviço. Ela não precisa de papéis. Abra a conta, vá em **Chaves → Adicionar chave → Criar nova chave → JSON** e baixe o arquivo.
4. No [painel da Chrome Web Store](https://chrome.google.com/webstore/devconsole/), em **Conta**, adicione o e-mail da conta de serviço (o `client_email` do JSON). Só cabe uma conta de serviço por editor.
5. No mesmo painel, copie o **ID do editor** (publisher ID), em **Publisher → Settings**.
6. Cadastre os secrets:
   - `CWS_SERVICE_ACCOUNT_JSON`: o conteúdo inteiro do arquivo JSON
   - `CWS_PUBLISHER_ID`: o ID do editor

Depois de cadastrar, apague o JSON do computador: ele dá acesso de envio à loja.

### Microsoft Edge Add-ons

1. No [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview), abra **Microsoft Edge → Publish API** e clique em **Create API credentials**.
2. Copie o **Client ID** e a **API key**. A chave expira: a página mostra a validade, e é preciso gerar outra e atualizar o secret antes disso.
3. Na página da extensão no Partner Center, copie o **Product ID** (não é o ID da loja).
4. Cadastre os secrets `EDGE_CLIENT_ID`, `EDGE_API_KEY` e `EDGE_PRODUCT_ID`.

O Edge recusa um envio enquanto outro ainda está em revisão.

### Firefox Add-ons

1. Em [addons.mozilla.org → Gerenciar chaves de API](https://addons.mozilla.org/pt-BR/developers/addon/api/key/), gere as credenciais.
2. Cadastre os secrets:
   - `AMO_API_KEY`: o **emissor JWT** (JWT issuer, começa com `user:`)
   - `AMO_API_SECRET`: o **segredo JWT**

O envio usa `web-ext sign --channel listed`, com o zip de código-fonte e as instruções de build para o revisor. As mesmas credenciais assinam o XPI das releases do GitHub (veja [Atualizações de quem instala pelo GitHub](#-atualizações-de-quem-instala-pelo-github)).

## 🧪 Rodando os testes

```bash
npm test          # roda uma vez
npm run test:watch
npm run typecheck
```

Os testes são de nível unitário/componente (Vitest + jsdom) e rodam contra fixtures em `test/fixtures/`, não contra a rede ao vivo — nenhum acesso ao Scryfall ou ao LigaMagic é necessário para rodar a suíte.

## 🕵️ Verificação manual no navegador

`scripts/verify-*.mjs` são scripts Playwright independentes usados durante o desenvolvimento para checar a extensão num navegador de verdade: carregamento, o deckbuilder exibido sobre a página, arrastar e soltar, recolher zonas, filtro, orçamento/legalidade, exportação, busca de cartas e salvamento no LigaMagic. Eles servem páginas do LigaMagic a partir das fixtures (`test/fixtures/` e o deck de exemplo gerado em `scripts/lib/fixture-harness.mjs`), sem acessar o site ao vivo, e conduzem o deckbuilder dentro do shadow root `commander-500-deckbuilder-root`. Cada script imprime `PASS`/`FAIL` por verificação e sai com código 1 se algo falhar. Eles não fazem parte do `npm test`, mas são úteis ao mudar qualquer coisa que toque em leitura de DOM, chamadas ao Scryfall, ou a UI.

Para usá-los, o Playwright precisa estar presente (deliberadamente não é uma dependência permanente). Os scripts rodam no Microsoft Edge instalado, num perfil temporário: o Google Chrome de marca ignora `--load-extension`. Use `LMDE_CHANNEL` para outro navegador (por exemplo `chromium`, depois de `npx playwright install chromium`) e `LMDE_HEADLESS=1` para rodar sem janela.

```bash
npm install --no-save playwright
npm run build                     # os scripts carregam dist/
node scripts/verify-load.mjs      # carregamento, barra e menu do LigaMagic por cima, menu ☰ do deck, layout no estilo Moxfield, ativação só em `dks/deck` (nada em `dks/decks`, coleção ou outras páginas)
node scripts/verify-in-page-lifecycle.mjs  # duas abas com decks diferentes, "Ver página original" e volta, escolha lembrada
node scripts/verify-drag.mjs      # um arraste real com o ponteiro entre zonas
node scripts/verify-drag-scroll.mjs   # arrastar e rolar a página no meio: o destaque e a soltura seguem o ponteiro
node scripts/verify-zone-collapse.mjs      # recolher/expandir zonas, soltar numa zona recolhida
node scripts/verify-header-and-gap-preview.mjs  # cabeçalho das zonas e prévia de espaço ao arrastar
node scripts/verify-reapply-sort.mjs  # ordem manual por arraste: "Ordenar por" mostra "Ordem manual", e escolher de novo a ordenação ativa (mouse, teclado, menu "Exibição" do celular) reordena
node scripts/verify-mana-cost-and-filter.mjs    # ícones de custo de mana e filtro universal
node scripts/verify-legality.mjs  # formato lido do deck + legalidade nesse formato
node scripts/verify-charts.mjs  # gráficos: abas, curva por cor, dica com as cartas, clique que filtra o deck, legenda, teclado, custos × fontes, tipos e celular
node scripts/verify-validation.mjs  # validação ao lado de "Salvar": problemas por tipo, carta mostrada no deck, teclado, atualização ao vivo e a folha de baixo no celular
node scripts/verify-bugfixes.mjs  # escopo do orçamento, volume de enriquecimento em lote, legalidade, arte, eixos de agrupamento
node scripts/verify-card-search.mjs  # busca e adição de carta com respostas simuladas do LigaMagic: preço, orçamento, verificação que bloqueia novas requisições, "Abrir verificação" e "Já resolvi, tentar de novo"
node scripts/verify-save.mjs     # "Salvar": editor da fixture num frame escondido, POST interceptado, a aba fica no deck; um salvamento recusado com a mensagem e a linha marcada no deckbuilder; e o "Abrir no editor do LigaMagic" com "Voltar ao LigaMagic Deckbuilder Enhancer"
```

`scripts/verify-android.mjs` é a verificação do script do app Android (`dist-android/lmde.js`): roda no Chromium do Playwright, sem extensão, injetando o script no início de cada documento como o WebView do app faz, com uma ponte `lmdeNative` simulada que guarda o armazenamento e chama o Scryfall a partir do Node. Detalhes em [`../android/README.md`](../android/README.md#verificação-sem-celular).

```bash
npm run build:android
node scripts/verify-android.mjs
```

`scripts/verify-firefox.mjs` é a verificação equivalente para o Firefox. Ela usa o Puppeteer (WebDriver BiDi) para abrir o Firefox instalado num perfil temporário, instala `dist-firefox/` como extensão temporária e abre uma página de deck pública no LigaMagic ao vivo. Então confere que o deckbuilder monta, que as cartas são enriquecidas pelo Scryfall e que não há erros da extensão no console. Use `LMDE_FIREFOX` para outro executável do Firefox e `LMDE_HEADLESS=0` para ver a janela.

```bash
npm install --no-save puppeteer-core
npm run build:firefox
node scripts/verify-firefox.mjs [URL de um deck público]
```

Esses scripts ainda acessam a API real do Scryfall para enriquecer as cartas do deck de exemplo. O enriquecimento é feito em lote (`ScryfallClient.lookupCards`, em `src/lib/scryfall/client.ts`) contra o endpoint `/cards/collection` do Scryfall — um deck de ~90 cartas resolve em um punhado de requisições, não uma por carta, bem dentro do limite de uso justo do Scryfall (menos de 10 requisições/segundo). Uma busca fuzzy por carta individual (`/cards/named?fuzzy=`) só roda como alternativa para o que a chamada em lote não conseguiu resolver diretamente, então raramente é exercitada na prática.

> [!NOTE]
> Se você encontrar um 429 transitório iterando rápido demais, ele se resolve sozinho (veja a [documentação deles](https://scryfall.com/docs/api)) — não é sinal de um bug.

## 🚫 Atualizando a lista de banidos empacotada do Commander 500 Duel

O Commander 500 Duel não tem API pública para sua lista de banidos, então ela é distribuída como um retrato com curadoria dos mantenedores: `src/lib/banlist/commander-500-duel-data.json`. Para atualizá-la depois de uma mudança real na lista de banidos:

1. Confira a lista atual em <https://www.duelcommander.org/banlist/>.
2. Atualize os quatro arrays em `commander-500-duel-data.json` (`bannedAsCompanion`, `bannedAsCommander`, `bannedInDeck`, `bannedForOffensiveContent`) e sua data `asOf`.
3. As entradas de `bannedForOffensiveContent` são dobradas em "banida no deck" no momento da consulta (`commander-500-duel.ts`), já que não podem ser usadas em nenhum lugar do deck; mantê-las em seu próprio array serve apenas para documentar *por que* uma carta é banida.
4. Rode `npm test` — `commander-500-duel.test.ts` exercita a consulta contra algumas cartas conhecidas, então uma edição malformada (categoria errada, nome digitado errado) costuma falhar ruidosamente.
5. Publique uma nova versão da extensão. Essa é uma troca real de ainda não ter um backend: uma atualização da lista de banidos só chega aos usuários na próxima versão, não ao vivo.

O Commander 500 (não-Duel) não precisa desse tipo de atualização — ele lê os dados de legalidade do próprio Commander do Scryfall ao vivo, que já acompanha a lista de banidos oficial do Commander Rules Committee.

## ⚠️ Lacunas conhecidas / suposições declaradas

> [!WARNING]
> - **Um backend e banco de dados hospedados pelo projeto propositalmente ainda não foram construídos** (veja "Decisions and Open Questions" em `design.md`) — isso troca cache centralizado e atualizações de lista de banidos independentes de versão por uma v1 mais simples, sem infraestrutura para rodar.
