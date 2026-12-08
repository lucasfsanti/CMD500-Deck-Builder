# Textos das lojas

Para copiar nos painéis da Chrome Web Store, do Microsoft Edge Add-ons e do addons.mozilla.org. Idioma das listagens: Português (Brasil).

## Nome

LigaMagic Deckbuilder Enhancer

Se algum revisor pedir um nome que não comece pela marca, use: **Deckbuilder Enhancer para LigaMagic**.

## Resumo

Até 132 caracteres no Chrome (vem da `description` do manifesto) e até 250 no Firefox:

> Interface mais prática para editar decks na LigaMagic, com validação em tempo real. Não oficial.

## Descrição

> Uma interface mais prática e organizada para editar seus decks na LigaMagic, direto na página do deck e sem cadastro extra, com o deck validado em tempo real enquanto você edita.
>
> Interface e edição
> • Visão em lista compacta ou com a arte das cartas, com uma prévia grande da carta sob o mouse.
> • Agrupe por tipo, cor ou custo de mana; ordene por custo, nome, cor ou preço; filtre pelo nome.
> • Arraste cartas entre zonas e reordene; mude quantidades direto na linha da carta.
> • Mova, copie, consulte ou exclua cartas pelo menu da carta (botão direito ou "⋮").
> • Gráficos de curva de mana, cores e tipos, atualizados conforme você edita.
> • Salve na sua conta pelo próprio editor da LigaMagic, sem sair da página.
>
> Validação em tempo real
> • Legalidade: cada carta é verificada contra a lista de banidas do formato com que o deck está salvo (Commander, Duel Commander, Pauper, Modern, Pioneer, Standard e outros, inclusive Commander 500 e Duel Commander 500).
> • Orçamento: nos formatos com teto (Commander 10, 250, 300 e 500, Duel Commander 500), mostra quanto do orçamento o deck usa, pelo menor preço de cada carta na LigaMagic.
> • Contagem: avisa quando o deck passa do tamanho do formato.
>
> "Ver página original" volta à página do LigaMagic a qualquer momento.
>
> Os dados das cartas (tipo, cor, custo e legalidade) vêm da API pública do Scryfall. A extensão não coleta dados pessoais e não tem servidor próprio.
>
> Extensão não oficial, sem afiliação com a LigaMagic. Código aberto (GPL-3.0): https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer

## Categoria

- Chrome: Ferramentas (ou Entretenimento)
- Edge: Produtividade (ou Entretenimento)
- Firefox: Jogos e entretenimento

## Termos de busca (Edge)

LigaMagic, Magic, MTG, Commander, deck, deckbuilder, Commander 500

## Links

- Site: https://lucasfsanti.github.io/LigaMagic-Deckbuilder-Enhancer/
- Suporte e código: https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer
- Problemas: https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/issues
- Política de privacidade: https://lucasfsanti.github.io/LigaMagic-Deckbuilder-Enhancer/privacidade.html (ativa depois do merge na `main`)

## Imagens

| Arquivo | Uso |
|---|---|
| `store/screenshot-1.png` … `screenshot-4.png` | Capturas 1280×800 (Chrome até 5, Edge até 6, Firefox) |
| `store/promo-440x280.png` | Tile promocional pequeno (Chrome, obrigatório; Edge, opcional) |
| `store/marquee-1400x560.png` | Tile marquee (Chrome, opcional) |
| `store/logo-300.png` | Logo da extensão (Edge) |
| `public/icons/icon-128.png` | Ícone da loja (Chrome) |

## Chrome: práticas de privacidade

**Finalidade única**

> Montar e validar decks na página de deck do LigaMagic: legalidade, orçamento, contagem e organização das cartas.

**Justificativa da permissão `storage`**

> Guarda as preferências de exibição (visualização, agrupamento, ordenação) e um cache dos dados de cartas do Scryfall, para não repetir consultas.

**Justificativa das permissões de host**

> ligamagic.com.br: a extensão lê a página do deck aberta para montar o deckbuilder e salva o deck pelo editor do próprio LigaMagic. api.scryfall.com: busca tipo, cor, custo de mana e legalidade das cartas do deck.

**Código remoto:** Não. Todo o código está no pacote; `ui.js` é carregado de dentro da extensão.

**Uso de dados:** marque só **Conteúdo do site**. Os nomes das cartas lidos da página do deck vão para a API do Scryfall. Nenhuma outra categoria se aplica: não há dados pessoais, de autenticação, financeiros, de saúde, de localização, de comunicação, de atividade nem histórico de navegação.

Confirme as três certificações:

- não vendo nem transfiro dados de usuários a terceiros, fora dos casos de uso aprovados;
- não uso nem transfiro dados de usuários para fins não relacionados à finalidade única do item;
- não uso nem transfiro dados de usuários para determinar crédito ou para empréstimos.

URL da política de privacidade: https://lucasfsanti.github.io/LigaMagic-Deckbuilder-Enhancer/privacidade.html

## Edge: propriedades

Na pergunta se a extensão acessa, coleta ou transmite informações pessoais, responda **Não**: nomes de cartas não são informação pessoal. Mesmo assim, informe a URL da política de privacidade, que descreve o envio dos nomes das cartas ao Scryfall.

## Firefox: coleta de dados

O manifesto do Firefox declara `websiteContent` como coleta obrigatória (`data_collection_permissions`). O Firefox mostra isso na instalação, e o AMO lê a declaração direto do pacote.

## Notas para o revisor (Firefox e Edge)

> Para testar, abra uma página de deck pública, por exemplo https://www.ligamagic.com.br/?view=dks/deck&id=10328456. O deckbuilder aparece no lugar do conteúdo da página. Ver o deck não exige login; salvar exige uma conta no LigaMagic e só aparece nos decks do próprio usuário.

Só no Firefox, junto com o zip de código-fonte:

> Build: Node.js 18+ e npm. Na raiz do zip: `npm ci` e `npm run build:firefox`. O resultado em `dist-firefox/` é idêntico ao pacote enviado, exceto pelos source maps (`.map`), que ficam fora do pacote.
