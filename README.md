<div align="center">

<img src="extension/store/marquee-1400x560.png" alt="LigaMagic Deckbuilder Enhancer: uma interface mais prática para editar decks na LigaMagic, com validação em tempo real" width="100%">

# LigaMagic Deckbuilder Enhancer

[![Site](https://img.shields.io/badge/site-lm--deckenhancer.lucasfsanti.dev-ff5a00.svg)](https://lm-deckenhancer.lucasfsanti.dev/)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/apoofalmhceohobmgfmkiiliopfdfdkh?label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/ligamagic-deckbuilder-enh/apoofalmhceohobmgfmkiiliopfdfdkh)
[![Licença: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blueviolet.svg)](LICENSE)
![Manifest V3](https://img.shields.io/badge/manifest-v3-orange.svg)
![Idioma: PT-BR](https://img.shields.io/badge/idioma-PT--BR-brightgreen.svg)
![Formatos: todos do LigaMagic](https://img.shields.io/badge/formatos-todos%20do%20LigaMagic-blue.svg)

</div>

Uma extensão de navegador que transforma a página de um deck já montado no
[LigaMagic](https://www.ligamagic.com.br/) em um montador completo, para
qualquer formato que o LigaMagic oferece: legalidade no formato do deck,
orçamento em tempo real nos formatos com teto (como o **Commander 500**),
organização por zonas com arrastar e soltar, busca de cartas, gráficos de
composição e "Salvar" de volta no LigaMagic sem sair da página. Tudo roda
no seu navegador, sem servidor próprio.

> [!IMPORTANT]
> Requer um deck já criado no editor do LigaMagic — esta extensão não cria
> decks do zero, ela melhora a página de um deck que você já montou lá.
> Busca de cartas e "Salvar" só aparecem nos seus próprios decks; nos decks
> de outras pessoas o deckbuilder serve para ver, organizar e conferir.

## 🃏 O que é isto

O LigaMagic é o principal site brasileiro de compra/venda de cartas e
montagem de decks de Magic, mas seu editor não confere as regras do formato
do deck: cartas banidas, tamanho do deck nos formatos com comandante e o teto
de orçamento dos formatos brasileiros como o Commander 500. O LigaMagic
Deckbuilder Enhancer lê a página do seu deck, já aberta no LigaMagic, e adiciona a ela
exatamente o que falta, seguindo o formato com que o deck está salvo:
Commander e suas versões de orçamento, Duel Commander, Brawl, Oathbreaker,
Standard, Pioneer, Modern, Legacy, Pauper, Premodern e os demais formatos da
lista do LigaMagic. Cada formato recebe só as verificações que fazem sentido
para ele.

Não é afiliado ao LigaMagic, à Wizards of the Coast ou ao Commander Rules
Committee. É uma ferramenta pessoal de montagem — não um serviço hospedado,
não um sistema de torneio.

## ⚙️ Como funciona

1. Você monta ou edita seu deck normalmente no LigaMagic.
2. Ao abrir a página do deck, o deckbuilder aparece no lugar do conteúdo
   do deck, logo abaixo da barra superior do LigaMagic, que continua lá e
   funcionando (busca, conta, notificações, mensagens, carrinho e menu). O
   deck já vem carregado — comandante(s), deck principal, sideboard e maybeboard,
   preços, arte e o formato com que o deck está salvo no LigaMagic. Não é preciso clicar em nada na
   barra de ferramentas.
3. O botão "Ver página original" esconde o deckbuilder e mostra a página do
   LigaMagic; o botão flutuante "Deckbuilder Enhancer" volta para ele, sem perder
   suas edições. A escolha fica lembrada para as próximas páginas de deck.
4. Você organiza, adiciona cartas pela busca e confere orçamento,
   tamanho e legalidade enquanto edita.
5. "Salvar" grava o deck no LigaMagic pelo próprio editor dele, aberto em
   segundo plano: a validação do LigaMagic roda como sempre, mas a aba não
   sai da página do deck. Se o LigaMagic aceitar, a página recarrega com o
   deck salvo; se recusar, a mensagem dele aparece no deckbuilder, com as
   cartas que ele não reconheceu marcadas, e suas alterações continuam lá.
6. O menu ☰ do deck traz todas as opções do LigaMagic (comprar, copiar,
   compartilhar, simular mão, exportar, imprimir…).

```mermaid
flowchart LR
    A["🌐 Página de deck<br/>no LigaMagic"] -->|lê o DOM| B["📄 Content Script"]
    B -->|captura em memória| E["🗂️ Deckbuilder<br/>na própria página"]
    E -->|consulta cartas| C["⚙️ Service Worker"]
    C -->|consulta cartas| D["🔮 API pública<br/>do Scryfall"]
    E -.->|salva pelo editor do LigaMagic,<br/>em segundo plano| A
```

## ✨ O que ele adiciona ao seu deck do LigaMagic

- 💰 **Orçamento ao vivo nos formatos com teto** (Commander 10, 250, 300 e
  500, Duel Commander 500): soma o menor preço do Deck Principal, do
  Comandante Parceiro e do Sideboard (excluindo o comandante principal, o
  Maybeboard e terrenos básicos) contra o teto do formato. Nos outros
  formatos o rodapé mostra só o valor total do deck, sem teto.
- ✅ **Verificação de legalidade no formato do deck**: Standard, Pioneer,
  Modern, Legacy, Vintage, Pauper, Commander, Brawl, Oathbreaker e os demais
  formatos que o Scryfall cobre usam a legalidade do Scryfall (sempre
  atualizada); Duel Commander 500 usa a lista do Duel Commander, mantida com
  curadoria própria. Formatos sem dados de legalidade (Livre, Sacola 50…)
  dizem que a legalidade não é verificada.
- 🩺 **Validação do deck ao lado de "Salvar"**: um botão diz se o deck é
  válido, quantos problemas tem ou se não pôde ser verificado. Ao clicar,
  os problemas aparecem por tipo: cartas banidas ou ilegais, cópias acima do
  limite e deck fora do tamanho, valor acima do teto, falta de comandante,
  carta que não pode ser comandante e cartas fora da identidade de cor. Cada
  carta citada leva até ela no deck. No celular, os detalhes sobem da parte
  de baixo da tela.
- 🗂️ **Cinco zonas organizáveis**, como no LigaMagic: Comandante,
  Comandante Parceiro, Deck Principal, Sideboard e Maybeboard, com arrastar
  e soltar, ordem customizável e zonas recolhíveis.
- 👁️ **Duas visões**: Lista (compacta) e Visual (miniaturas com arte),
  agrupáveis por Tipo, Cor ou Custo de Mana. No estilo do Moxfield, a coluna
  lateral mostra a carta sob o mouse em tamanho grande, com os gráficos
  logo abaixo num só card; Comandante e Companheiro são os primeiros grupos
  do Main Deck (só aparecem quando têm carta), e os grupos se distribuem em
  colunas que ocupam toda a largura.
- 🔀 **Ordenação independente do agrupamento**: além de agrupar por Tipo,
  Cor ou Custo de Mana, cada zona pode ser ordenada por Valor de Mana,
  Nome, Cor ou Preço.
- 🔤 **Ícones de custo de mana na Lista**: cada carta mostra seu custo com
  os símbolos oficiais do LigaMagic, inclusive por face em cartas de dois
  lados ou custo dividido.
- 🔎 **Um filtro por nome para o deck todo**, abaixo da barra do deck, sem
  afetar orçamento, contagem de cartas, legalidade ou gráficos.
- ⋮ **Menu em cada carta**: o botão "⋮" (ou o clique direito) abre o
  menu para aumentar ou diminuir a quantidade, mover a carta de zona,
  copiar o nome, abrir a carta no LigaMagic ou no Scryfall, ou excluí-la
  (o Comandante também).
- 📱 **Janela da carta no celular**: em telas pequenas, onde a
  pré-visualização ao lado não aparece, um toque na carta abre uma janela
  com a imagem dela, a quantidade e as mesmas opções do menu.
- ⚠️ **Aviso ao vivo** quando o deck ultrapassa o tamanho do formato, nos
  formatos com comandante (99 + comandante no Commander, 59 + 1 no Brawl e
  no Oathbreaker, 49 + 1 no Tiny Leaders). Nos outros formatos o rodapé
  mostra só o total de cartas, sem limite.
- 🔢 **Cópias conforme o formato**: nos formatos singleton cada carta tem uma
  cópia; nos outros (Modern, Pauper…) cada carta tem sua quantidade.
- 📊 **Gráficos interativos** do Deck Principal, abaixo da pré-visualização
  da carta, recalculados a cada edição: a curva de mana empilhada por cor
  (ou por permanentes e mágicas) com o custo médio com e sem terrenos; os
  símbolos de mana nos custos de cada cor ao lado das fontes de mana dessa
  cor; e os tipos divididos por cor. Passar o mouse, tocar ou navegar pelo
  teclado mostra a contagem, a porcentagem e as cartas de cada barra; um
  clique filtra o deck por elas, e a legenda oculta ou mostra cada cor.
- 🧾 **Barra do deck sempre visível** com o nome e o formato do deck, o
  valor do deck, a validação e "Salvar"; logo abaixo, o filtro, os
  controles de visualização e a busca de cartas.
- ➕ **Busca de cartas do LigaMagic** dentro do deckbuilder: cada resultado
  traz o custo de mana da carta e quantas cópias já estão em cada zona, e
  é adicionado à zona que você escolher, com o preço buscado no LigaMagic.
- 💾 **Salvar sem sair da página**: o deck vai para o LigaMagic pelo editor
  dele, em segundo plano, com a validação dele. Um indicador mostra quando
  há alterações não salvas, e o navegador pede confirmação antes de você
  sair da página com elas. Se o LigaMagic recusar o deck, a mensagem dele
  aparece logo abaixo da barra do deck e as cartas que ele não reconheceu
  ganham um "!" vermelho. Se o editor não puder ser usado em segundo plano
  (uma verificação ou um novo login, por exemplo), "Abrir no editor do
  LigaMagic" salva pelo editor visível, como antes.
- ✏️ **Edição inline** de quantidade e preço, direto na lista: a
  quantidade fica à esquerda do nome, em todos os formatos.
- 🌐 **Nomes no idioma do LigaMagic**: os nomes das cartas seguem a opção
  "Alterar idioma" do menu do deck no LigaMagic.
- 🎨 **Visual do próprio LigaMagic**: mesmas cores, fonte e componentes do
  site, com a barra superior e o menu do deck originais, para o deckbuilder
  parecer parte da página em que você já está.

## 📖 Como usar — casos de uso

**💰 Montar um Commander 500 dentro do orçamento**
Abra a página do seu deck Commander 500 no LigaMagic e troque cartas pela
busca do deckbuilder: o medidor de orçamento no rodapé recalcula o total
contra o teto de R$500 a cada adição ou remoção, e as cartas que estouram o
teto ficam marcadas, sem somar preços numa planilha à parte. O mesmo vale
para Commander 10, 250 e 300 e Duel Commander 500, cada um com seu teto.

**🧪 Ajustar um deck de Modern ou Pauper**
Nos formatos que não são singleton, cada carta tem sua quantidade, editável
na própria lista; o rodapé mostra o valor total e o total de cartas do
deck, e a legalidade é conferida no formato do deck.

**🛡️ Conferir legalidade antes de um evento**
Antes de levar o deck para uma mesa, abra-o na extensão e veja a validação
ao lado de "Salvar": o formato é o que está salvo no deck do LigaMagic, e
cada problema aparece listado, com a carta a um clique no deck. A
legalidade vem do Scryfall para os formatos que ele cobre e da lista curada
do Duel Commander para Duel Commander 500.

**📈 Encontrar buracos na curva de mana**
Olhe o gráfico de curva ao lado do deck — picos e vazios ficam óbvios sem
precisar contar cartas na mão. Clique numa coluna (ou num pedaço dela) para
ver só aquelas cartas no deck, e na aba Cores confira se as fontes de mana
acompanham as cores que os custos pedem.

**🔀 Reorganizar e salvar no LigaMagic**
Arraste cartas entre Deck Principal, Sideboard, Maybeboard e Comandante
Parceiro à vontade (ou use o menu "⋮" da carta), recolha zonas que não está
editando no momento, e quando terminar use "Salvar", sem sair da página. Se o
LigaMagic recusar o deck, a mensagem dele aparece logo abaixo da barra do
deck e as cartas que ele não reconheceu ganham um "!" vermelho; suas
alterações continuam lá. Para exportar, use
"Exportar" no menu ☰ do deck, que é o do próprio LigaMagic.

## 📦 Instalação

**Pela loja (recomendado, atualiza sozinha):** instale pela [Chrome Web Store](https://chromewebstore.google.com/detail/ligamagic-deckbuilder-enh/apoofalmhceohobmgfmkiiliopfdfdkh), que serve o Chrome, o Edge, o Opera, o Opera GX e o Brave. No Edge, se a loja pedir, clique em "Permitir extensões de outras lojas"; no Opera, instale antes o complemento "Install Chrome Extensions", da própria Opera. A versão do Firefox está em revisão no Firefox Add-ons.

**Pelo GitHub, sem a loja:** cada versão é publicada em [Releases](https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/latest). Se já tiver a versão da loja, desinstale-a antes.

- **Chrome, Edge, Opera, Opera GX e Brave:** baixe o `…-chromium.zip` e extraia para uma pasta que vai ficar no computador. Abra `chrome://extensions` (`edge://extensions`, `opera://extensions`, `brave://extensions`), ative o **Modo do desenvolvedor**, clique em **Carregar sem compactação** e escolha a pasta. Instalada assim, a extensão não se atualiza sozinha: quando sai uma versão nova, o rodapé do deckbuilder mostra **Nova versão**, com o link para ela.
- **Firefox (142+):** baixe o `…-firefox.xpi`, assinado pela Mozilla, arraste-o para uma janela do Firefox (ou use **Instalar extensão de um arquivo…**, na engrenagem de `about:addons`) e clique em **Adicionar**. A extensão fica instalada e se atualiza sozinha a cada versão nova, pelas releases do GitHub.

**Android:** há duas opções. A extensão funciona no Firefox para Android (142+). Também há um app, o **Deckbuilder Enhancer**, que abre o LigaMagic com o deckbuilder já dentro, sem depender de um navegador com extensões; o APK é distribuído pelo GitHub, fora da Play Store, e o app se atualiza sozinho a cada nova versão. Como instalar, compilar e as limitações (o login com Google não funciona dentro do app) estão em **[`android/README.md`](android/README.md)**.

O passo a passo completo está em **[Como instalar e usar](https://lm-deckenhancer.lucasfsanti.dev/instalar.html)**.

**Como usar:** com a extensão instalada, basta abrir um deck na LigaMagic. O deckbuilder aparece no lugar do conteúdo da página; "Salvar" grava o deck pela própria LigaMagic.

Quer ver antes de instalar? A [página da extensão](https://lm-deckenhancer.lucasfsanti.dev/) mostra os recursos e traz uma [demonstração interativa](https://lm-deckenhancer.lucasfsanti.dev/demo/) com um deck fictício.

### Desenvolvimento

O código do deckbuilder fica todo em `extension/`; `android/` é o app Android, que leva esse mesmo código num único script (veja [`android/README.md`](android/README.md)). O passo a passo completo de instalação e desenvolvimento — build, carregar como extensão descompactada no Chrome, no Edge ou no Firefox, empacotar para as lojas, rodar os testes, e os scripts de verificação manual contra o site real — está em **[`extension/README.md`](extension/README.md)**.

## 🛠️ Seção técnica

### 🏗️ Arquitetura, em poucas palavras

Extensão Manifest V3 para Chrome, Edge e Firefox, sem backend próprio, em três partes:

1. **Content script** (`content.js`, pequeno) — só ativo em páginas do LigaMagic; nas páginas de deck (`?view=dks/deck`, não a lista `?view=dks/decks`) lê o HTML da página e captura cartas/zonas/preços/arte e o formato do deck, mantendo a captura atualizada enquanto a página muda. Também cuida da alternância entre o deckbuilder e a página original e, no salvamento pelo editor visível, preenche o formulário do editor do LigaMagic.
2. **Deckbuilder** (`ui.js`, carregado sob demanda só nas páginas de deck) — onde a UI de fato vive: organizador, busca de cartas, orçamento, legalidade, gráficos e salvamento, renderizados num shadow root no lugar do conteúdo da página do LigaMagic, abaixo da barra do próprio LigaMagic; o conteúdo original continua carregado, só escondido. Para salvar, carrega o editor do LigaMagic num frame invisível da própria página do deck, preenche as listas e envia pelo botão do LigaMagic.
3. **Service worker de background** — faz as chamadas à API pública do Scryfall para enriquecer as cartas (tipo, cor, CMC, legalidade) e resolve a lista de banidos do Duel Commander.

Nenhum servidor é mantido por este projeto. Os únicos serviços externos chamados são o próprio LigaMagic (a página do deck, a busca de cartas, a página de cada carta adicionada para o preço e o editor do deck para salvar) e a API pública do Scryfall (para atributos de carta, custo de mana e legalidade — nunca para preço, que vem sempre do LigaMagic).

O que a extensão não confere: limite de 4 cópias, tamanho mínimo de 60 cartas e o limite de 15 cartas no sideboard dos formatos construídos. O próprio LigaMagic valida o tamanho do deck ao salvar, e a mensagem dele aparece no deckbuilder.

### 📁 Estrutura do repositório

```text
extension/           a extensão em si — código-fonte, testes, scripts de build e verificação
  src/lib/            lógica pura, sem UI (captura, regras dos formatos, orçamento, legalidade, organização, busca e salvamento no LigaMagic)
  src/ui/             componentes React
  src/deckbuilder/    o deckbuilder exibido sobre a página e seus hooks de dados
  src/background/     service worker
  src/content/        content script, host em shadow root e alternância de visão
  test/fixtures/      HTML real capturado do LigaMagic, usado nos testes
  scripts/            build, imagens das lojas e do site, e scripts de verificação manual via Playwright
  store/              imagens e textos das listagens nas lojas
  demo/               página da demonstração offline
  src/android/        o que o app Android põe no lugar das APIs de extensão (chrome.storage, mensagens, fetch do Scryfall)
android/             o app Android: WebView com o LigaMagic e o script da extensão injetado em cada página
docs/                o site publicado pelo GitHub Pages: página da extensão, demonstração e política de privacidade
```

### 🧪 Testes e verificação

`npm test`/`npm run typecheck` (unitário/componente, sem rede) e os scripts de verificação manual via Playwright contra o site real estão documentados em [`extension/README.md`](extension/README.md#rodando-os-testes).

### 🤝 Contribuindo

Issues e pull requests são bem-vindos. Para uma contribuição pequena (correção de bug, ajuste de UI), um PR direto com testes já basta; para algo que muda comportamento ou arquitetura, um bom começo é abrir uma issue descrevendo o problema antes do código.

### 📄 Licença

Este projeto é licenciado sob a [GPL-3.0](LICENSE) — qualquer fork ou redistribuição precisa permanecer com código aberto sob a mesma licença.
