# 📚 Documentação — Miqueias Book

Este documento explica todos os componentes HTML e as funções JavaScript do projeto.

---

# 🧭 Visão Geral

O projeto é composto por:

- `index.html` → Estrutura da página
- `style.css` → Estilos e layout
- `code.js` → Lógica e interatividade

Arquitetura baseada em **Componentes UI + Módulos JS**.

---

# 🧱 Componentes HTML

# 1. Navigation Bar

Arquivo: `index.html`

Responsável por:

- Logo
- Barra de busca
- Menu dropdown
- Botão coleção

```html
<nav class="navbar">
```

Componentes internos:

## 1.1 Logo

```html
<div class="navbar__logo">Miqueias<span>Books</span></div>
```

Exibe o nome da aplicação.

---

# 🔍 2. Search Bar

```html
<div class="search-bar" id="searchBar">
```

Componentes:

- Input de busca
- Botão limpar
- Ícone de lupa

Função:

Permite pesquisar:

- Título
- Autor
- Gênero

---

# 📂 3. Menu Dropdown

```html
<div class="nav-menu" id="navMenuWrap">
```

Responsável por:

- Explorar categorias
- Abrir menu dropdown

Itens:

- Todos os livros
- Mais bem avaliados
- Lançamentos
- Promoções

---

# 📑 Layout Principal

```html
<div class="layout">
```

Divide a página em:

- Sidebar
- Conteúdo principal

---

# 📌 Sidebar

```html
<aside class="sidebar">
```

Contém:

- Filtro de gênero
- Favoritos
- Progresso de leitura

---

# 🎛️ Radio Button — Filtro de Gênero

```html
<input type="radio" name="genre">
```

Função:

Filtrar livros por:

- Ficção
- Fantasia
- Terror
- Romance
- Policial

---

# ⭐ ListBox — Favoritos

```html
<ul class="listbox">
```

Função:

- Mostrar livros favoritos
- Selecionar livro ativo

---

# 📊 Progress Indicator

```html
<div class="progress-list">
```

Função:

Mostrar progresso de leitura:

- Duna
- Neuromancer
- It

---

# 🎠 Carousel — Destaques

```html
<div class="carousel">
```

Função:

Carrossel com livros em destaque.

Possui:

- Botão anterior
- Botão próximo
- Dots indicadores

---

# 🃏 Cards — Catálogo

```html
<div class="cards-grid">
```

Função:

Exibir livros em formato de cards.

Cada card possui:

- Capa
- Título
- Autor
- Preço
- Avaliação

---

# ⚙️ Componentes JavaScript

Arquivo: `code.js`

Arquitetura baseada em módulos:

- Carousel
- CardGrid
- ListBox
- RadioFilter
- SearchBar
- NavMenu
- ProgressIndicator

---

# 🎠 Carousel

Responsável pelo carrossel de destaque.

Funções:

## init()

Inicializa o componente.

## render()

Cria slides dinamicamente.

## goTo()

Vai para slide específico.

## next()

Próximo slide.

## prev()

Slide anterior.

## startAuto()

Inicia autoplay.

## resetAuto()

Reinicia autoplay.

---

# 🃏 CardGrid

Responsável pelos cards.

Funções:

## init()

Renderiza todos os livros.

## render()

Renderiza cards filtrados.

## createCard()

Cria card dinamicamente.

## filterByGenre()

Filtra por gênero.

## filterBySearch()

Filtra pela busca.

---

# ⭐ ListBox

Gerencia favoritos.

Funções:

## init()

Inicializa lista.

## activate()

Ativa item selecionado.

---

# 🎛️ RadioFilter

Conecta radio buttons ao CardGrid.

Funções:

## init()

Escuta mudança de gênero.

---

# 🔍 SearchBar

Gerencia busca.

Funções:

## init()

Inicializa eventos.

Eventos:

- input → filtra livros
- click → limpar busca

---

# 📂 NavMenu

Controla dropdown.

Funções:

## init()

Inicializa menu.

## toggle()

Abre/fecha menu.

## closeOnOutside()

Fecha ao clicar fora.

---

# 📊 ProgressIndicator

Controla progresso.

Funções:

## init()

Inicializa progresso.

## update()

Atualiza porcentagem.

---

# 🚀 Bootstrap

```js
DOMContentLoaded
```

Inicializa todos os componentes:

- Carousel
- CardGrid
- ListBox
- RadioFilter
- SearchBar
- NavMenu
- ProgressIndicator

---

# 🧠 Arquitetura Utilizada

Padrões aplicados:

- Modular Pattern
- Component Based UI
- Separation of Concerns

---

# 🎯 Fluxo da Aplicação

1. Página carrega
2. DOMContentLoaded dispara
3. Componentes são inicializados
4. Eventos são registrados
5. UI fica interativa

---

# 📌 Conclusão

O projeto foi construído com:

- HTML semântico
- CSS modular
- JavaScript baseado em componentes

Arquitetura fácil de:

- Manter
- Escalar
- Testar

---

# 👨‍💻 Autor

Miquéias Ferreira Dos Santos 

---

# 📁 Estrutura Final

```
project
│
├── index.html
├── style.css
└── code.js
```

---


