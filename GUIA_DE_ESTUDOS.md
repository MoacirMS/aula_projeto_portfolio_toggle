# Guia de estudos: HTML, CSS e JavaScript

Este guia reúne os conceitos explicados nos comentários de `index.html`,
`style.css` e `script.js`. A ideia é servir como material de consulta neste
projeto e como uma referência para aplicar os mesmos conceitos em outros
projetos de estudo.

## 1. Como as partes de uma página trabalham juntas

Pense em uma página como uma apresentação:

- **HTML** organiza o conteúdo: títulos, imagens, links, listas e botões.
- **CSS** cuida da aparência: cores, tamanhos, espaços, posições e animações.
- **JavaScript** dá instruções e permite que a página reaja às ações da pessoa.

Neste projeto, o HTML cria o perfil, os links e o seletor de tema. O CSS deixa
esses elementos organizados e desenha os temas. O JavaScript troca o tema e a
imagem do perfil quando o seletor é acionado.

## 2. HTML: a estrutura do conteúdo

### Estrutura básica

- `<!doctype html>` avisa ao navegador que o documento usa o HTML moderno.
- `<html>` é o elemento que envolve a página inteira.
- `lang="pt-br"` informa que o idioma principal é português do Brasil. Isso
  ajuda tecnologias assistivas e ferramentas que interpretam a página.
- `<head>` guarda informações e recursos da página, como título, fonte e CSS.
- `<body>` contém o conteúdo que aparece na página.
- `<meta charset="UTF-8">` informa como interpretar letras e símbolos.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
  ajuda a página a usar a largura correta em celulares e outros dispositivos.
- `<title>` define o texto mostrado na aba do navegador.

### Elementos de conteúdo usados aqui

- `<div>` é uma caixa genérica para agrupar elementos. O `id` dá um nome único
  a uma caixa, como `id="container"` ou `id="profile"`.
- `<p>` representa um parágrafo.
- `<img>` mostra uma imagem. `src` informa onde está o arquivo e `alt` fornece
  uma descrição textual, útil para leitores de tela ou quando a imagem não
  carrega.
- `<ul>` cria uma lista sem numeração e `<li>` representa cada item da lista.
- `<a>` cria um link. `href` indica seu destino. `target="_blank"` pede que o
  navegador abra o destino em outra aba.
- `<footer>` identifica a área de rodapé da página.
- `<script>` conecta um arquivo JavaScript ou carrega um script externo.
- `<link rel="stylesheet">` conecta o arquivo CSS à página.

### Recursos externos e comentários

O projeto carrega a fonte Inter pelo Google Fonts e os ícones pelo Ionicons.
Esses recursos são fornecidos por endereços externos, então precisam de acesso
à internet para serem baixados.

As duas conexões `rel="preconnect"` avisam ao navegador para iniciar antes a
conexão com os servidores da fonte. Isso pode ajudar a fonte a carregar mais
rapidamente.

Os scripts Ionicons têm duas versões: `type="module"` para navegadores modernos
e `nomodule` como alternativa para navegadores que não entendem módulos. Os
elementos `<ion-icon>` são componentes da biblioteca que exibem os ícones.

Comentários HTML são escritos entre `<!--` e `-->`. Eles ajudam quem lê o
código e não aparecem como texto normal na página.

## 3. CSS: a aparência da página

Uma regra CSS geralmente tem duas partes:

```css
seletor {
   propriedade: valor;
}
```

O **seletor** escolhe quais elementos serão afetados. A **propriedade** diz o
que será alterado, e o **valor** diz como ficará.

Por exemplo, `p { color: blue; }` escolhe os parágrafos e pinta seus textos de
azul.

### Seletores que aparecem no projeto

- `*` seleciona todos os elementos.
- `body` seleciona a tag `<body>`.
- `body *` seleciona todos os elementos que estão dentro do `<body>`.
- `#profile` seleciona o elemento cujo `id` é `profile`. O símbolo `#` indica
  um `id`.
- `.light` seleciona elementos que possuem a classe `light`. O ponto indica
  uma classe.
- `#profile img` seleciona imagens que estão dentro do elemento `#profile`.
- `ul li a` seleciona links `<a>` dentro de itens `<li>` de uma lista `<ul>`.
- `:hover` é um estado especial: a regra vale enquanto o ponteiro está sobre
  o elemento.
- `.light #switch button` seleciona o botão dentro de `#switch` quando algum
  elemento ancestral tem a classe `light`. Neste projeto, essa classe fica na
  tag `<html>`.

`id` deve identificar um elemento específico; classes podem ser reutilizadas
em vários elementos. O seletor e as regras de CSS não criam elementos: eles
apenas escolhem e estilizam elementos que o HTML já criou.

### Preparação geral e modelo das caixas

O primeiro bloco do CSS aplica regras a todos os elementos:

```css
* {
   margin: 0;
   padding: 0;
   box-sizing: border-box;
}
```

- `margin` é o espaço **fora** da caixa.
- `padding` é o espaço **dentro** da caixa, entre o conteúdo e a borda.
- `box-sizing: border-box` faz a largura e a altura definidas incluírem o
  conteúdo, o padding e a borda. Isso facilita prever o tamanho final.
- Zerar `margin` e `padding` remove alguns espaços que os navegadores colocam
  automaticamente em certos elementos.

### Variáveis e temas

Em `:root`, o projeto declara variáveis CSS que podem ser reutilizadas:

```css
:root {
   --text-color: white;
   --bg-url: url(./assets/bg-mobile.jpg);
}
```

O nome de uma variável CSS começa com `--`. Para usar seu valor, escrevemos
`var(--nome-da-variavel)`, por exemplo `color: var(--text-color)`.

O bloco `.light` define outros valores para essas mesmas variáveis. Como ele
vem depois de `:root`, quando a classe `light` está ativa os valores claros
substituem os valores escuros. Assim, uma única regra, como
`color: var(--text-color)`, pode funcionar nos dois temas.

As variáveis deste projeto controlam:

- `--text-color`: cor dos textos;
- `--bg-url`: imagem de fundo;
- `--stroke-color`: cor das bordas;
- `--surface-color`: cor suave das caixas;
- `--surface-color-hover`: cor das caixas quando o ponteiro está sobre elas;
- `--highlight-color`: cor de destaque;
- `--switch-bg-url`: imagem do Sol ou da Lua no seletor.

`rgba(r, g, b, a)` define uma cor vermelha, verde e azul e também sua
transparência. O último número, `a`, vai de `0` (transparente) a `1`
(totalmente opaco).

### Fundo e unidades

No `body`, a propriedade abreviada `background` reúne várias configurações:

- `var(--bg-url)` escolhe a imagem indicada pela variável;
- `no-repeat` impede a repetição da imagem;
- `top center` posiciona a imagem no topo e no centro;
- `cover` aumenta ou diminui a imagem para cobrir a área, sem esticá-la de
  maneira desigual. Uma parte da imagem pode ficar fora da área visível.

`height: 100vh` define a altura como 100 unidades da altura visível da tela.
`px` representa pixels. `%` normalmente representa uma proporção do espaço
disponível ou do tamanho de outro elemento, conforme a propriedade.

### Fonte, texto e caixas

- `font-family` escolhe a fonte. `"Inter", sans-serif` pede Inter e usa uma
  fonte sem serifa como alternativa se Inter não estiver disponível.
- `color` escolhe a cor do texto.
- `font-size` muda o tamanho das letras.
- `font-weight` muda a espessura. Um número maior geralmente deixa o texto mais
  forte.
- `line-height` controla a altura de cada linha de texto.
- `text-align: center` centraliza o texto dentro de sua área.
- `text-decoration: none` remove decorações como o sublinhado padrão dos links.
- `width` define largura; `height` define altura; `max-width` limita a largura
  máxima.
- `border` desenha uma borda. `border: 0` remove uma borda.
- `border-radius` arredonda os cantos. Um valor de `50%` transforma uma caixa
  quadrada em círculo; um valor grande deixa as pontas de uma barra bem
  arredondadas.
- `outline` desenha um contorno fora da borda e pode destacar um elemento.

Em `margin: 56px auto 0px auto`, os valores representam, nessa ordem,
**topo, direita, baixo e esquerda**. `auto` distribui o espaço lateral
disponível, centralizando a caixa quando ela tem uma largura menor que a
disponível.

Em `padding: 24px 0`, dois valores significam **topo/baixo** e
**direita/esquerda**. Em `padding: 16px 24px`, o primeiro valor é
**topo/baixo** e o segundo é **direita/esquerda**.

### Flexbox e espaçamento

`display: flex` ativa o Flexbox, uma maneira de organizar elementos filhos.

- `flex-direction: column` empilha os filhos de cima para baixo. Sem essa
  configuração, a direção padrão é em linha.
- `justify-content` distribui ou alinha os filhos na direção principal.
- `align-items` alinha os filhos na direção perpendicular à principal.
- `gap` cria espaço entre os filhos sem precisar colocar margens em cada um.
- `display: block` faz o elemento se comportar como uma caixa que ocupa uma
  linha, respeitando largura e altura.

No projeto, a lista usa `flex-direction: column` para empilhar os links. Já os
ícones sociais usam Flexbox em linha e `justify-content: center` para ficarem
centralizados lado a lado.

### Seletor de tema e posicionamento

O seletor é formado por um fundo comprido (`span`) e um botão redondo
(`button`):

- O bloco `#switch` usa `position: relative`. Ele vira a referência de posição
  para o botão que está dentro dele.
- O botão usa `position: absolute`, então pode ser colocado em um ponto exato
  dentro dessa referência, sem ocupar o espaço normal de um elemento na página.
- `left: 0` coloca o botão junto à esquerda; `top: 50%` coloca o topo do botão
  na metade da altura do fundo.
- `transform: translateY(-50%)` sobe o botão pela metade da própria altura,
  centralizando-o verticalmente.
- `z-index: 1` coloca o botão numa camada à frente do fundo.
- `background` também pode combinar uma cor e uma imagem. `center` posiciona
  o ícone no centro do botão.

### Efeitos de vidro e compatibilidade

`backdrop-filter: blur(4px)` desfoca o que está **atrás** de uma área
transparente. O efeito fica visível porque o fundo da caixa não é totalmente
opaco.

`-webkit-backdrop-filter` repete o efeito com um prefixo usado por alguns
navegadores. Prefixos podem ser necessários para compatibilidade; quando
usados, não substituem a propriedade sem prefixo.

### Estados, transições e animações

`:hover` aplica estilos enquanto o ponteiro está sobre o elemento. Por exemplo,
os links mudam a cor de fundo e a borda recebe destaque.

`transition: background 0.5s` faz uma mudança de fundo acontecer aos poucos,
durante meio segundo, em vez de trocar de uma vez. A transição não cria uma
mudança sozinha: ela suaviza uma mudança causada por outra regra, como `:hover`.

`@keyframes` descreve os passos de uma animação:

- `from` informa como o elemento começa;
- `to` informa como o elemento termina;
- `animation: slide-in 0.4s` escolhe a animação e sua duração;
- `forwards` mantém o elemento no estado final quando a animação acaba.

`slide-in` muda a posição `left` de `0` para `50%`, levando o botão para a
direita. `slide-back` faz o caminho inverso. A classe `.light` decide qual
animação usar.

### Layout para telas diferentes

`@media (min-width: 700px)` é uma condição: as regras internas só são usadas
quando a tela tem pelo menos 700 pixels de largura. Neste projeto, ela troca o
fundo feito para celular pelo fundo feito para telas maiores.

Essa técnica é chamada de **media query** e ajuda a adaptar a página a celulares,
tablets e computadores sem precisar criar uma página separada para cada tela.

## 4. JavaScript: instruções e interação

### Funções, constantes e eventos

Uma função é um conjunto de instruções com um nome. Ela só executa essas
instruções quando é chamada. `function toggleMode() { ... }` cria a função
`toggleMode`.

No HTML, `onclick="toggleMode()"` chama essa função quando a área do seletor é
clicada. `onclick` é um atributo de evento: ele conecta uma ação da pessoa a
uma instrução JavaScript.

`const` cria um nome para guardar um valor. Por exemplo,
`const html = document.documentElement` guarda uma referência ao elemento
principal da página. `const` impede que o nome receba outra atribuição, mas não
significa que o elemento guardado não possa ser alterado.

### `document` e `documentElement`

O navegador transforma o HTML em uma estrutura de elementos que o JavaScript
pode consultar e modificar. Essa estrutura é chamada de DOM (Document Object
Model).

- `document` é a representação da página carregada.
- `document.documentElement` é o elemento raiz do documento: a tag `<html>`.
- `document.body` seria a tag `<body>`.

Como a classe do tema está na tag `<html>`, o código guarda
`document.documentElement` na constante `html` e altera as classes desse
elemento.

### `classList`, `toggle` e `contains`

Uma classe HTML é uma etiqueta que pode ser usada pelo CSS para escolher um
elemento. A tag inicial do projeto tem `class="light"`.

`classList` é a lista de classes de um elemento. Ela oferece operações para
consultar e modificar essa lista:

- `html.classList.toggle("light")` alterna a classe: adiciona se ela não
  existir e remove se já existir;
- `html.classList.contains("light")` responde `true` se a classe estiver na
  lista, e `false` se não estiver.

O CSS usa a presença da classe `light` para escolher cores e imagens claras.
Quando ela é removida, voltam a valer os valores do tema escuro definidos em
`:root`.

### Encontrar e atualizar elementos

`document.querySelector("#profile img")` procura o primeiro elemento que
corresponde ao seletor CSS informado. Neste caso, procura uma imagem dentro do
elemento com `id="profile"`.

`setAttribute(nome, valor)` define ou atualiza um atributo HTML:

- `img.setAttribute("src", "...")` troca o arquivo mostrado pela imagem;
- `img.setAttribute("alt", "...")` troca sua descrição textual.

O atributo `src` aponta para a imagem. O atributo `alt` ajuda pessoas que usam
leitores de tela e também é uma descrição alternativa caso a imagem não carregue.

### Decisões com `if` e `else`

`if` verifica uma condição:

```js
if (condicao) {
   // instruções se a condição for verdadeira
} else {
   // instruções se a condição for falsa
}
```

Na função do projeto, a classe é alternada primeiro. Depois,
`html.classList.contains("light")` verifica o resultado:

1. Se a classe `light` estiver presente, o código escolhe o avatar claro.
2. Se a classe não estiver presente, o `else` escolhe o avatar escuro.

## 5. O que acontece ao trocar o tema

Ao clicar no seletor:

1. O HTML chama `toggleMode()`.
2. A função encontra a tag `<html>` com `document.documentElement`.
3. `classList.toggle("light")` adiciona ou remove a classe do tema claro.
4. O CSS percebe a classe e troca as variáveis de cor e fundo.
5. O CSS também escolhe a animação adequada para o botão.
6. JavaScript verifica o tema atual com `classList.contains("light")`.
7. O JavaScript troca o `src` e o `alt` do avatar para combinar com o tema.

Esse fluxo mostra uma divisão útil: JavaScript escolhe o estado (claro ou
escuro), e CSS descreve a aparência de cada estado.

## 6. Comentários no código

Comentários são lembretes para pessoas que leem ou estudam o código. Eles não
são instruções executadas pelo navegador.

- HTML: `<!-- comentário -->`
- CSS: `/* comentário */`
- JavaScript: `// comentário de uma linha` ou `/* comentário de várias linhas */`

Comentários são especialmente úteis para explicar **por que** uma regra ou
trecho existe, um conceito novo ou uma relação entre arquivos. Evite repetir em
palavras o que uma linha simples já mostra claramente; mantenha as explicações
atualizadas se o código mudar.

## 7. Como reaproveitar estes conceitos

Ao começar outro projeto, use esta lista como roteiro:

1. Organize o conteúdo em HTML e dê nomes claros (`id` ou `class`) aos blocos
   que precisar estilizar.
2. Conecte o CSS com `<link rel="stylesheet" href="...">`.
3. Use seletores para escolher os elementos e propriedades para definir a
   aparência.
4. Use variáveis CSS para valores que se repetem, como cores e imagens de tema.
5. Use Flexbox quando precisar alinhar ou distribuir elementos.
6. Use `:hover` para respostas visuais ao ponteiro e `transition` para suavizar
   essas mudanças.
7. Use media queries para adaptar o layout a diferentes larguras de tela.
8. Conecte eventos do HTML a funções JavaScript para responder a cliques.
9. Use o DOM (`document`, `querySelector`, `classList` e `setAttribute`) para
   encontrar e atualizar elementos.
10. Confira se o conteúdo continua acessível, incluindo descrições `alt` nas
    imagens.

## 8. Resumo rápido

| Conceito | Para lembrar |
| --- | --- |
| HTML | Estrutura e conteúdo da página |
| CSS | Aparência e organização visual |
| JavaScript | Instruções e interações |
| Seletor CSS | Escolhe quais elementos recebem uma regra |
| `margin` | Espaço fora da caixa |
| `padding` | Espaço dentro da caixa |
| Flexbox | Organiza e alinha elementos |
| Variável CSS | Valor reutilizável, criado com `--nome` e lido com `var(...)` |
| `:hover` | Estado enquanto o ponteiro está sobre um elemento |
| `@media` | Aplica regras quando uma condição da tela é atendida |
| `@keyframes` | Descreve os passos de uma animação |
| `documentElement` | Elemento raiz do documento: `<html>` |
| `classList` | Lista de classes de um elemento |
| `toggle` | Adiciona uma classe se faltar ou remove se já existir |
| `querySelector` | Procura o primeiro elemento que combina com um seletor CSS |
| `setAttribute` | Define ou atualiza um atributo HTML |
| `if / else` | Escolhe instruções conforme uma condição |
