// =========================================================
// Poções e Soluções — js/app.js
// Carregamento dinâmico do catálogo via AJAX (fetch API)
// =========================================================

const API_URL = "http://localhost:3000/potions";

const grid = document.getElementById("potionsGrid");

/**
 * Formata um número como preço em "moedas", seguindo o
 * vocabulário usado no enunciado da atividade.
 */
function formatPrice(value) {
  return `${Number(value).toLocaleString("pt-BR")} moedas`;
}

/**
 * Mostra a mensagem de carregamento dentro da grade de poções.
 */
function showLoading() {
  grid.innerHTML = `
    <div class="state-message">
      <div class="spinner"></div>
      <p>Abrindo o grimório de poções...</p>
    </div>
  `;
}

/**
 * Mostra uma mensagem de erro com botão de tentar novamente,
 * usada quando a requisição ao Web Service falha.
 */
function showError() {
  grid.innerHTML = `
    <div class="state-message is-error">
      <p>Não foi possível carregar as poções.<br>
      Verifique se o Web Service está rodando em <strong>localhost:3000</strong>.</p>
      <button class="retry-btn" id="retryBtn">Tentar novamente</button>
    </div>
  `;
  document.getElementById("retryBtn").addEventListener("click", loadPotions);
}

/**
 * Cria o card de uma poção a partir dos dados recebidos do Web Service.
 */
function createPotionCard(potion) {
  const card = document.createElement("article");
  card.className = "potion-card";

  card.innerHTML = `
    <img src="${potion.imagem}" alt="${potion.nome}" loading="lazy">
    <div class="potion-card-body">
      <h3>${potion.nome}</h3>
      <p>${potion.descricao}</p>
      <span class="potion-price">${formatPrice(potion.preco)}</span>
      <button class="btn btn-buy" type="button" data-nome="${potion.nome}">Comprar</button>
    </div>
  `;

  return card;
}

/**
 * Busca as poções no Web Service e renderiza os cards no DOM.
 */
async function loadPotions() {
  showLoading();

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const potions = await response.json();

    if (!potions.length) {
      grid.innerHTML = `<div class="state-message"><p>Nenhuma poção cadastrada no momento.</p></div>`;
      return;
    }

    grid.innerHTML = "";
    potions.forEach((potion) => grid.appendChild(createPotionCard(potion)));
  } catch (error) {
    console.error("Erro ao buscar poções:", error);
    showError();
  }
}

/**
 * Exibe um pequeno toast (a funcionalidade de compra em si
 * não é exigida nesta entrega).
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-buy");
  if (!button) return;
  showToast(`"${button.dataset.nome}" adicionada ao caldeirão de compras (em breve)!`);
});

// =========================================================
// Menu mobile
// =========================================================
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// =========================================================
// Animação sutil de entrada das seções ao rolar a página
// =========================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// =========================================================
// Inicialização
// =========================================================
loadPotions();
