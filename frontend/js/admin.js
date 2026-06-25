// =========================================================
// Poções e Soluções — js/admin.js
// CRUD administrativo via AJAX (fetch API)
// =========================================================

const API_URL = "http://localhost:3000/potions";

const form = document.getElementById("potionForm");
const submitBtn = document.getElementById("submitBtn");
const feedback = document.getElementById("formFeedback");
const list = document.getElementById("potionsList");

/**
 * Mostra uma mensagem de feedback abaixo do formulário.
 */
function setFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `form-feedback ${type || ""}`;
}

/**
 * Busca todas as poções cadastradas e renderiza a lista administrativa.
 */
async function loadPotions() {
  list.innerHTML = `<li class="list-state">Carregando poções cadastradas...</li>`;

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const potions = await response.json();

    if (!potions.length) {
      list.innerHTML = `<li class="list-state">Nenhuma poção cadastrada ainda.</li>`;
      return;
    }

    list.innerHTML = "";
    potions.forEach((potion) => list.appendChild(createPotionRow(potion)));
  } catch (error) {
    console.error("Erro ao buscar poções:", error);
    list.innerHTML = `<li class="list-state is-error">
      Não foi possível carregar a lista. Verifique se o Web Service está
      rodando em localhost:3000.
    </li>`;
  }
}

/**
 * Cria o elemento <li> de uma poção na lista administrativa,
 * já com o botão de exclusão funcional.
 */
function createPotionRow(potion) {
  const item = document.createElement("li");
  item.className = "potion-row";

  item.innerHTML = `
    <img src="${potion.imagem}" alt="${potion.nome}">
    <div class="potion-row-info">
      <strong>${potion.nome}</strong>
      <span>${Number(potion.preco).toLocaleString("pt-BR")} moedas</span>
    </div>
    <button type="button" class="btn-delete" data-id="${potion.id}">Excluir</button>
  `;

  item.querySelector(".btn-delete").addEventListener("click", (event) => {
    deletePotion(potion.id, event.target);
  });

  return item;
}

/**
 * Envia o formulário de cadastro via POST.
 */
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const imagem = document.getElementById("imagem").value.trim();
  const preco = document.getElementById("preco").value;

  if (!nome || !descricao || !imagem || preco === "") {
    setFeedback("Preencha todos os campos antes de cadastrar.", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Cadastrando...";
  setFeedback("", "");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome,
        descricao,
        imagem,
        preco: Number(preco),
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Erro HTTP: ${response.status}`);
    }

    form.reset();
    setFeedback("Poção cadastrada com sucesso!", "success");
    await loadPotions();
  } catch (error) {
    console.error("Erro ao cadastrar poção:", error);
    setFeedback(
      error.message || "Não foi possível cadastrar a poção. Tente novamente.",
      "error"
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Cadastrar Poção";
  }
});

/**
 * Remove uma poção via DELETE e atualiza a lista sem recarregar a página.
 */
async function deletePotion(id, button) {
  const confirmed = confirm("Tem certeza que deseja excluir esta poção?");
  if (!confirmed) return;

  button.disabled = true;
  button.textContent = "Excluindo...";

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    await loadPotions();
  } catch (error) {
    console.error("Erro ao excluir poção:", error);
    alert("Não foi possível excluir a poção. Tente novamente.");
    button.disabled = false;
    button.textContent = "Excluir";
  }
}

// =========================================================
// Inicialização
// =========================================================
loadPotions();
