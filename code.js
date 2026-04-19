/* ═══════════════════════════════════════════════════════════
   DADOS — Base de livros e destaques
═══════════════════════════════════════════════════════════ */

/** @type {Array<{id:number, title:string, author:string, genre:string, price:string, stars:number, badge:string, bg:string}>} */
const BOOKS = [
  { id: 1, title: "Duna",                  author: "Frank Herbert",    genre: "ficcao",   price: "R$ 54,90", stars: 5, badge: "Clássico",  bg: "linear-gradient(135deg,#5a1a1a 0%,#2a0a0a 100%)" },
  { id: 2, title: "Neuromancer",           author: "William Gibson",   genre: "ficcao",   price: "R$ 44,90", stars: 5, badge: "Cult",       bg: "linear-gradient(135deg,#0a1a3a 0%,#050d1a 100%)" },
  { id: 3, title: "O Nome do Vento",       author: "Patrick Rothfuss", genre: "fantasia", price: "R$ 62,90", stars: 5, badge: "Saga",       bg: "linear-gradient(135deg,#1a3a1a 0%,#0a1a0a 100%)" },
  { id: 4, title: "It — A Coisa",          author: "Stephen King",     genre: "terror",   price: "R$ 79,90", stars: 4, badge: "Bestseller", bg: "linear-gradient(135deg,#3a1a0a 0%,#1a0a05 100%)" },
  { id: 5, title: "Orgulho e Preconceito", author: "Jane Austen",      genre: "romance",  price: "R$ 34,90", stars: 5, badge: "Clássico",  bg: "linear-gradient(135deg,#3a2a1a 0%,#1a1008 100%)" },
  { id: 6, title: "O Código Da Vinci",     author: "Dan Brown",        genre: "policial", price: "R$ 49,90", stars: 4, badge: "Thriller",  bg: "linear-gradient(135deg,#1a1a3a 0%,#0a0a1a 100%)" },
  { id: 7, title: "Admirável Mundo Novo",  author: "Aldous Huxley",    genre: "ficcao",   price: "R$ 38,90", stars: 4, badge: "Distopia",  bg: "linear-gradient(135deg,#2a3a1a 0%,#121a0a 100%)" },
  { id: 8, title: "A Cor da Magia",        author: "Terry Pratchett",  genre: "fantasia", price: "R$ 45,90", stars: 5, badge: "Humor",     bg: "linear-gradient(135deg,#3a1a3a 0%,#1a0a1a 100%)" },
];

/** @type {Array<{title:string, author:string, tag:string, stars:string, bg:string}>} */
const FEATURED = [
  { title: "Duna",     author: "Frank Herbert",   tag: "Ficção Científica", stars: "★★★★★", bg: "linear-gradient(135deg,#8a2020 0%,#3a0a0a 100%)" },
  { title: "O Hobbit", author: "J.R.R. Tolkien",  tag: "Fantasia",          stars: "★★★★★", bg: "linear-gradient(135deg,#1a4a2a 0%,#0a1a10 100%)" },
  { title: "1984",     author: "George Orwell",   tag: "Distopia",          stars: "★★★★½", bg: "linear-gradient(135deg,#1a1a4a 0%,#080820 100%)" },
];

/* ═══════════════════════════════════════════════════════════
   UTILITÁRIOS
═══════════════════════════════════════════════════════════ */

/**
 * Gera a string de ícones de estrela para uma avaliação numérica.
 * Combina estrelas preenchidas (★) com vazias (☆) até totalizar 5.
 *
 * @param {number} n - Número de estrelas preenchidas (0–5).
 * @returns {string} String com os caracteres de estrela, ex: "★★★★☆".
 */
function stars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: IMAGE CAROUSEL
   Responsável pelo carrossel de livros em destaque.
═══════════════════════════════════════════════════════════ */
const Carousel = (() => {
  /** @type {number} Índice do slide atualmente visível. */
  let current = 0;

  /** @type {ReturnType<typeof setInterval>|null} Referência ao timer de auto-play. */
  let autoTimer = null;

  /** @type {number} Intervalo em ms entre trocas automáticas de slide. */
  const INTERVAL = 4500;

  /**
   * Renderiza os slides do carrossel a partir do array FEATURED.
   * Limpa o conteúdo anterior do track e dos dots, depois cria
   * um elemento <div class="carousel__slide"> e um <button class="carousel__dot">
   * para cada item, injetando-os nos respectivos contêineres do DOM.
   */
  function render() {
    const track    = document.getElementById("carouselTrack");
    const dotsWrap = document.getElementById("carouselDots");
    track.innerHTML    = "";
    dotsWrap.innerHTML = "";

    FEATURED.forEach((book, i) => {
      /* — Slide — */
      const slide = document.createElement("div");
      slide.className = "carousel__slide";
      slide.innerHTML = `
        <div class="carousel__slide-bg" style="background:${book.bg}"></div>
        <div class="carousel__slide-overlay">
          <span class="carousel__slide-tag">${book.tag}</span>
          <div class="carousel__slide-title">${book.title}</div>
          <div class="carousel__slide-author">${book.author}</div>
          <div class="carousel__slide-stars">${book.stars}</div>
        </div>`;
      track.appendChild(slide);

      /* — Dot indicador — */
      const dot = document.createElement("button");
      dot.className = "carousel__dot" + (i === 0 ? " active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Slide ${i + 1}: ${book.title}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  /**
   * Navega para o slide no índice especificado.
   * Calcula o índice com módulo para garantir loop circular,
   * aplica a translação CSS ao track e sincroniza o dot ativo.
   *
   * @param {number} idx - Índice desejado (pode ser negativo ou > length).
   */
  function goTo(idx) {
    current = (idx + FEATURED.length) % FEATURED.length;
    document.getElementById("carouselTrack").style.transform =
      `translateX(-${current * 100}%)`;
    document.querySelectorAll(".carousel__dot").forEach((d, i) =>
      d.classList.toggle("active", i === current));
  }

  /**
   * Avança para o próximo slide no sentido crescente do índice.
   * Após navegar manualmente, reinicia o timer para evitar
   * troca dupla imediata.
   */
  function next() {
    goTo(current + 1);
    resetAuto();
  }

  /**
   * Retrocede para o slide anterior no sentido decrescente do índice.
   * Após navegar manualmente, reinicia o timer para evitar
   * troca dupla imediata.
   */
  function prev() {
    goTo(current - 1);
    resetAuto();
  }

  /**
   * Inicia o ciclo automático de troca de slides.
   * Usa setInterval para chamar goTo(current + 1) a cada INTERVAL ms.
   */
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), INTERVAL);
  }

  /**
   * Para o timer automático vigente e imediatamente inicia um novo.
   * Deve ser chamado após qualquer interação manual do usuário
   * (clique nos botões ou nos dots) para reiniciar a contagem.
   */
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  /**
   * Inicializa o carrossel:
   * 1. Renderiza os slides e dots no DOM.
   * 2. Associa os eventos de clique aos botões de navegação.
   * 3. Inicia o ciclo automático de slides.
   */
  function init() {
    render();
    document.getElementById("carouselPrev").addEventListener("click", prev);
    document.getElementById("carouselNext").addEventListener("click", next);
    startAuto();
  }

  return { init };
})();

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: CARD GRID
   Responsável pelo grid de cards do catálogo de livros.
═══════════════════════════════════════════════════════════ */
const CardGrid = (() => {
  /** @type {string} Gênero atualmente selecionado nos radio buttons. */
  let activeGenre = "todos";

  /**
   * Cria o elemento DOM de um card de livro a partir de um objeto de dados.
   * Inclui capa com gradiente, badge, título, autor, preço e avaliação.
   * O clique no card ativa o item correspondente na ListBox.
   *
   * @param {{ id:number, title:string, author:string, genre:string,
   *            price:string, stars:number, badge:string, bg:string }} book
   *   Objeto com as propriedades do livro.
   * @returns {HTMLElement} Elemento <div class="card"> pronto para inserção no DOM.
   */
  function createCard(book) {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("role", "article");
    card.innerHTML = `
      <div class="card__cover">
        <div class="card__cover-gradient" style="background:${book.bg}"></div>
        <div class="card__cover-spine"></div>
        <span class="card__badge">${book.badge}</span>
      </div>
      <div class="card__body">
        <div class="card__title">${book.title}</div>
        <div class="card__author">${book.author}</div>
      </div>
      <div class="card__footer">
        <span class="card__price">${book.price}</span>
        <span class="card__stars" data-tooltip="Avaliação: ${book.stars} de 5 estrelas">
          ${stars(book.stars)}
        </span>
      </div>`;
    card.addEventListener("click", () => ListBox.activate(book.id));
    return card;
  }

  /**
   * Renderiza os cards no grid DOM de acordo com o gênero fornecido.
   * Filtra o array BOOKS, limpa o grid, insere os novos cards e
   * atualiza o subtítulo da seção com o rótulo e a contagem de títulos.
   *
   * @param {string} genre - Valor do gênero (ex: "ficcao", "fantasia", "todos").
   */
  function render(genre) {
    activeGenre = genre;
    const grid = document.getElementById("cardsGrid");
    const sub  = document.getElementById("catalogSubtitle");
    grid.innerHTML = "";

    const filtered = genre === "todos"
      ? BOOKS
      : BOOKS.filter(b => b.genre === genre);

    const label = genre === "todos"
      ? "Todos os gêneros"
      : document.querySelector(`input[value="${genre}"]`)
          ?.closest(".radio-label")
          ?.querySelector(".radio-text")?.textContent || genre;

    sub.textContent = `${label} · ${filtered.length} título${filtered.length !== 1 ? "s" : ""}`;
    filtered.forEach(b => grid.appendChild(createCard(b)));
  }

  /**
   * Filtra o catálogo pelo gênero recebido e re-renderiza todos os cards.
   * Chamado pelos Radio Buttons quando o usuário seleciona um gênero.
   *
   * @param {string} genre - Gênero selecionado (ex: "terror", "romance").
   */
  function filterByGenre(genre) {
    render(genre);
  }

  /**
   * Filtra os cards pelo termo de busca digitado na Search Bar.
   * A comparação é case-insensitive e verifica título, autor e gênero.
   * Se a query estiver vazia, restaura o filtro de gênero ativo.
   *
   * @param {string} query - Texto digitado pelo usuário na barra de busca.
   */
  function filterBySearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) { render(activeGenre); return; }

    const grid = document.getElementById("cardsGrid");
    grid.innerHTML = "";

    const results = BOOKS.filter(b =>
      b.title.toLowerCase().includes(q)  ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q)
    );

    results.forEach(b => grid.appendChild(createCard(b)));
    document.getElementById("catalogSubtitle").textContent =
      `${results.length} resultado${results.length !== 1 ? "s" : ""} para "${query}"`;
  }

  /**
   * Inicializa o grid renderizando todos os livros (gênero "todos").
   * Deve ser chamado uma única vez no bootstrap da aplicação.
   */
  function init() {
    render("todos");
  }

  return { init, filterByGenre, filterBySearch };
})();

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: LIST BOX
   Gerencia a lista de livros favoritos na sidebar.
═══════════════════════════════════════════════════════════ */
const ListBox = (() => {
  /**
   * Ativa visualmente um item da lista de favoritos pelo ID do livro.
   * Remove a classe "active" de todos os itens da list box e a aplica
   * exclusivamente ao item cujo atributo data-id corresponda ao bookId.
   *
   * @param {number} bookId - ID numérico do livro a destacar na lista.
   */
  function activate(bookId) {
    document.querySelectorAll(".listbox__item").forEach(el => {
      el.classList.toggle("active", parseInt(el.dataset.id) === bookId);
    });
  }

  /**
   * Inicializa a list box associando o evento de clique a cada item.
   * Ao clicar, o item é marcado como ativo via activate().
   */
  function init() {
    document.querySelectorAll(".listbox__item").forEach(el => {
      el.addEventListener("click", () => activate(parseInt(el.dataset.id)));
    });
  }

  return { init, activate };
})();

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: RADIO BUTTON (filtro de gênero)
   Conecta os radio buttons da sidebar ao filtro do CardGrid.
═══════════════════════════════════════════════════════════ */
const RadioFilter = (() => {
  /**
   * Inicializa os radio buttons de gênero.
   * Escuta o evento "change" em cada input[name="genre"].
   * Quando o usuário seleciona um gênero, dispara CardGrid.filterByGenre()
   * com o valor do radio selecionado.
   */
  function init() {
    document.querySelectorAll('input[name="genre"]').forEach(radio => {
      radio.addEventListener("change", e => {
        CardGrid.filterByGenre(e.target.value);
      });
    });
  }

  return { init };
})();

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: SEARCH BAR
   Controla o campo de busca na barra de navegação.
═══════════════════════════════════════════════════════════ */
const SearchBar = (() => {
  /**
   * Inicializa a Search Bar conectando dois comportamentos:
   *
   * 1. Evento "input" no campo de texto:
   *    - Adiciona/remove a classe "has-value" no wrapper (exibe o botão de limpar).
   *    - Chama CardGrid.filterBySearch() para filtrar em tempo real.
   *
   * 2. Evento "click" no botão de limpar (✕):
   *    - Esvazia o campo.
   *    - Remove a classe "has-value".
   *    - Restaura o catálogo completo via CardGrid.filterByGenre("todos").
   *    - Sincroniza o radio button "Todos" para o estado marcado.
   */
  function init() {
    const input = document.getElementById("searchInput");
    const bar   = document.getElementById("searchBar");
    const clear = document.getElementById("searchClear");

    /**
     * Handler do evento "input":
     * Atualiza a classe do wrapper e dispara o filtro em tempo real.
     */
    input.addEventListener("input", () => {
      bar.classList.toggle("has-value", input.value.length > 0);
      CardGrid.filterBySearch(input.value);
    });

    /**
     * Handler do evento "click" no botão de limpar:
     * Reseta o campo, oculta o botão e restaura o catálogo completo.
     */
    clear.addEventListener("click", () => {
      input.value = "";
      bar.classList.remove("has-value");
      CardGrid.filterByGenre("todos");
      const allRadio = document.querySelector('input[value="todos"]');
      if (allRadio) allRadio.checked = true;
    });
  }

  return { init };
})();

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: MENU (dropdown da Navigation Bar)
   Controla o menu "Explorar" com abertura/fechamento animado.
═══════════════════════════════════════════════════════════ */
const NavMenu = (() => {
  /** @type {boolean} Estado atual de abertura do dropdown. */
  let isOpen = false;

  /**
   * Alterna o estado aberto/fechado do dropdown.
   * Atualiza as classes CSS que controlam a animação de entrada/saída
   * e o atributo aria-expanded para acessibilidade.
   */
  function toggle() {
    isOpen = !isOpen;
    const btn  = document.getElementById("navMenuBtn");
    const drop = document.getElementById("navMenuDropdown");
    btn.classList.toggle("open", isOpen);
    drop.classList.toggle("open", isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
  }

  /**
   * Fecha o dropdown se o clique ocorreu fora do componente inteiro.
   * Compara o alvo do evento com o contêiner do menu usando contains().
   * Chamado no listener global de clique do documento.
   *
   * @param {MouseEvent} e - O evento de clique capturado no document.
   */
  function closeOnOutside(e) {
    if (!document.getElementById("navMenuWrap").contains(e.target)) {
      isOpen = false;
      document.getElementById("navMenuBtn").classList.remove("open");
      document.getElementById("navMenuDropdown").classList.remove("open");
    }
  }

  /**
   * Inicializa o menu:
   * 1. Associa toggle() ao clique no botão "Explorar".
   * 2. Associa closeOnOutside() ao clique global no document.
   */
  function init() {
    document.getElementById("navMenuBtn").addEventListener("click", toggle);
    document.addEventListener("click", closeOnOutside);
  }

  return { init };
})();

/* ═══════════════════════════════════════════════════════════
   COMPONENTE: PROGRESS INDICATOR
   Gerencia as barras de progresso de leitura na sidebar.
═══════════════════════════════════════════════════════════ */
const ProgressIndicator = (() => {
  /**
   * Atualiza visualmente a barra de progresso e o rótulo de percentual
   * de um livro específico no DOM.
   *
   * @param {string} id  - Sufixo do ID dos elementos (ex: "duna" → #fill-duna, #pct-duna).
   * @param {number} pct - Percentual de progresso a aplicar (0 a 100).
   */
  function update(id, pct) {
    const fill  = document.getElementById(`fill-${id}`);
    const label = document.getElementById(`pct-${id}`);
    if (fill)  fill.style.width  = pct + "%";
    if (label) label.textContent = pct + "%";
  }

  /**
   * Inicializa as barras de progresso com valores simulados.
   * Os setTimeouts criam um efeito de carregamento escalonado,
   * como se os dados fossem chegando de uma API.
   * Em produção, substitua pelos valores reais buscados no backend.
   */
  function init() {
    setTimeout(() => update("duna",  72), 300);
    setTimeout(() => update("neuro", 38), 500);
    setTimeout(() => update("it",    91), 700);
  }

  return { init, update };
})();

/* ═══════════════════════════════════════════════════════════
   BOOTSTRAP
   Inicializa todos os componentes após o DOM estar pronto.
   Os Tooltips não precisam de inicialização — são 100% CSS.
═══════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  Carousel.init();           // Image Carousel
  CardGrid.init();           // Card (grid do catálogo)
  ListBox.init();            // List Box (favoritos)
  RadioFilter.init();        // Radio Button (filtro de gênero)
  SearchBar.init();          // Search Bar
  NavMenu.init();            // Navigation Bar + Menu (dropdown)
  ProgressIndicator.init();  // Progress Indicator
});