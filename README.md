<div align="center">

<img src=".github/images/banner.png" width="100%" alt="Banner do CMD500 Deck Builder" />

# CMD500 Deck Builder — LigaMagic Deck Enhancer

[![Licença: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blueviolet.svg)](LICENSE)
![Manifest V3](https://img.shields.io/badge/manifest-v3-orange.svg)
![Idioma: PT-BR](https://img.shields.io/badge/idioma-PT--BR-brightgreen.svg)
![Formatos: todos do LigaMagic](https://img.shields.io/badge/formatos-todos%20do%20LigaMagic-blue.svg)

</div>

Uma extensão de navegador que transforma a página de um deck já montado no
[LigaMagic](https://www.ligamagic.com.br/) em um montador completo, para
qualquer formato que o LigaMagic oferece — verificação de legalidade do
formato do deck, orçamento em tempo real nos formatos com teto (como o
**Commander 500**), organização por zonas com
arrastar e soltar e gráficos de composição, tudo rodando no seu
navegador, sem servidor próprio.

> [!IMPORTANT]
> Requer um deck já criado no editor do LigaMagic — esta extensão não cria
> decks do zero, ela melhora a página de um deck que você já montou lá.

## 🃏 O que é isto

O LigaMagic é o principal site brasileiro de compra/venda de cartas e
montagem de decks de Magic, mas seu editor não confere as regras do formato
do deck: cartas banidas, tamanho do deck nos formatos com comandante e o teto
de orçamento dos formatos brasileiros como o Commander 500. O CMD500 Deck
Builder lê a página do seu deck, já aberta no LigaMagic, e adiciona a ela
exatamente o que falta, seguindo o formato com que o deck está salvo.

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
4. Você organiza, verifica orçamento/legalidade e salva de volta no
   LigaMagic pelo próprio editor dele, aberto em segundo plano: a aba não
   sai da página do deck, e se o LigaMagic recusar o deck a mensagem dele
   aparece no deckbuilder, com as cartas que ele não reconheceu marcadas. O menu ☰ do deck traz todas as
   opções do LigaMagic (comprar, copiar, compartilhar, simular mão,
   exportar, imprimir…).

```mermaid
flowchart LR
    A["🌐 Página de deck<br/>no LigaMagic"] -->|lê o DOM| B["📄 Content Script"]
    B -->|captura em memória| E["🗂️ Deckbuilder<br/>na própria página"]
    E -->|consulta cartas| C["⚙️ Service Worker"]
    C -->|consulta cartas| D["🔮 API pública<br/>do Scryfall"]
    E -.->|salva pelo editor| A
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
- 🗂️ **Cinco zonas organizáveis** — Comandante, Comandante Parceiro, Deck
  Principal, Sideboard, Maybeboard — com arrastar e soltar, ordem customizável e
  zonas recolhíveis.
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
  menu para mover a carta de zona ou excluí-la; o Comandante principal não
  tem "Excluir" (ele sai sendo movido para outra zona).
- ⚠️ **Aviso ao vivo** quando o deck ultrapassa o tamanho do formato, nos
  formatos com comandante (99 + comandante no Commander, 59 + 1 no Brawl e
  no Oathbreaker, 49 + 1 no Tiny Leaders). Nos outros formatos o rodapé
  mostra só o total de cartas, sem limite.
- 🔢 **Cópias conforme o formato**: nos formatos singleton cada carta tem uma
  cópia; nos outros (Modern, Pauper…) cada carta tem sua quantidade.
- 📊 **Gráficos** de curva de mana, cor e tipo do Deck Principal,
  recalculados a cada edição, abaixo da pré-visualização da carta.
- 🧾 **Barra do deck sempre visível** com o nome e o formato do deck, a
  busca de cartas e "Salvar"; logo abaixo, o filtro e os controles de
  visualização. Orçamento e contagem (quando o formato tem) e legalidade
  ficam num rodapé fixo, junto com "Ver página original".
- ➕ **Busca que mostra o que o deck já tem**: cada resultado traz o custo
  de mana da carta e diz quantas cópias já estão em cada zona do deck.
- ✏️ **Edição inline** de quantidade e preço, direto na lista.
- 🌐 **Toggle de idioma da carta** (EN ⇄ PT-BR): alterna o nome exibido
  entre o nome canônico em inglês e o nome em português do próprio
  LigaMagic.
- 🎨 **Visual do próprio LigaMagic**: mesmas cores, fonte e componentes do
  site, com a barra superior e o menu do deck originais, para o deckbuilder
  parecer parte da página em que você já está.
- 🖱️ **Menu de clique direito** em cada carta para movê-la para outra zona
  ou removê-la.

## 📖 Como usar — casos de uso

**💰 Montar um Commander 500 dentro do orçamento**
Monte seu deck normalmente no LigaMagic. Abra-o no CMD500 Deck Builder e
deixe a barra de orçamento aberta enquanto troca cartas — cada
adição/remoção recalcula o total contra o teto de R$500 na hora, sem
precisar somar preços manualmente numa planilha à parte.

**🛡️ Conferir legalidade antes de um evento**
Antes de levar o deck para uma mesa, abra-o na extensão e veja o resumo de
legalidade: o formato é o que está salvo no deck do LigaMagic, e qualquer
carta ilegal nele aparece sinalizada, com a fonte (Scryfall para os formatos
que ele cobre, a lista curada do Duel Commander para Duel Commander 500).

**📈 Encontrar buracos na curva de mana**
Troque para a visão Visual, agrupe por Custo de Mana e olhe o gráfico de
curva ao lado — picos e vazios ficam óbvios sem precisar contar cartas na
mão.

**🔀 Reorganizar e salvar no LigaMagic**
Arraste cartas entre Deck Principal, Maybeboard e Comandante Parceiro à
vontade (ou use o clique direito), recolha zonas que não está editando no
momento, e quando terminar use "Salvar", sem sair da página. Se o
LigaMagic recusar o deck, a mensagem dele aparece logo abaixo da barra do
deck e as cartas que ele não reconheceu ganham um "!" vermelho; suas
alterações continuam lá. Para exportar, use
"Exportar" no menu ☰ do deck, que é o do próprio LigaMagic.

## 📦 Instalação

Este repositório tem um único pacote, `extension/`. O passo a passo completo de instalação e desenvolvimento — build, carregar como extensão descompactada no Chrome, rodar os testes, e os scripts de verificação manual contra o site real — está em **[`extension/README.md`](extension/README.md)**.

## 📣 Material promocional

Artes usadas em divulgação (ex.: uma futura listagem na Chrome Web Store), geradas a partir da identidade visual real da extensão.

<div align="center">
<img src=".github/images/promo-tile-marquee.png" width="70%" alt="Banner promocional largo do CMD500 Deck Builder" />
<br /><br />
<img src=".github/images/promo-tile-pequeno.png" width="35%" alt="Banner promocional pequeno do CMD500 Deck Builder" />
</div>

## 🛠️ Seção técnica

### 🏗️ Arquitetura, em poucas palavras

Extensão Chrome (Manifest V3), sem backend próprio, em três partes:

1. **Content script** (`content.js`, pequeno) — só ativo em páginas do LigaMagic; nas páginas de deck (`?view=dks/deck`, não a lista `?view=dks/decks`) lê o HTML da página e captura cartas/zonas/preços/arte, mantendo a captura atualizada enquanto a página muda. Também cuida da alternância entre o deckbuilder e a página original.
2. **Deckbuilder** (`ui.js`, carregado sob demanda só nas páginas de deck) — onde a UI de fato vive: organizador, orçamento, legalidade e gráficos, renderizados num shadow root no lugar do conteúdo da página do LigaMagic, abaixo da barra do próprio LigaMagic; o conteúdo original continua carregado, só escondido.
3. **Service worker de background** — faz as chamadas à API pública do Scryfall para enriquecer as cartas (tipo, cor, CMC, legalidade) e resolve a lista de banidos do Duel Commander.

Nenhum servidor é mantido por este projeto. Os únicos serviços externos chamados são o próprio LigaMagic (via leitura de DOM, não API) e a API pública do Scryfall (para atributos de carta e legalidade — nunca para preço, que vem sempre do LigaMagic).

### 📁 Estrutura do repositório

```text
extension/           a extensão em si — código-fonte, testes, scripts de build e verificação
  src/lib/            lógica pura, sem UI (captura, orçamento, legalidade, organização)
  src/ui/             componentes React
  src/deckbuilder/    o deckbuilder exibido sobre a página e seus hooks de dados
  src/background/     service worker
  src/content/        content script, host em shadow root e alternância de visão
  test/fixtures/      HTML real capturado do LigaMagic, usado nos testes
  scripts/            build e scripts de verificação manual via Playwright
openspec/            especificações e histórico de decisões
  specs/               o comportamento atual do sistema, por capacidade
  changes/             mudanças em andamento (proposta, specs delta, design, tarefas)
  changes/archive/     mudanças já concluídas e mescladas às specs principais
```

### 🧪 Testes e verificação

`npm test`/`npm run typecheck` (unitário/componente, sem rede) e os scripts de verificação manual via Playwright contra o site real estão documentados em [`extension/README.md`](extension/README.md#rodando-os-testes).

### 🤝 Contribuindo

Issues e pull requests são bem-vindos. Este projeto usa [OpenSpec](openspec/) para mudanças não-triviais — decisões de arquitetura relevantes ficam registradas em `openspec/changes/` (mudanças em andamento) ou `openspec/changes/archive/` (já concluídas), cada uma com seu próprio `design.md` explicando o racional e as alternativas consideradas. Para uma contribuição pequena (correção de bug, ajuste de UI), um PR direto com testes já basta; para algo que muda comportamento ou arquitetura, um bom começo é abrir uma issue descrevendo o problema antes do código.

### 📄 Licença

Este projeto é licenciado sob a [GPL-3.0](LICENSE) — qualquer fork ou redistribuição precisa permanecer com código aberto sob a mesma licença.
