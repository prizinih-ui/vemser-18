"use strict";

// =============================================
// GRIMÓRIO DE HOGWARTS - script principal
// =============================================

// 1. BUSCAR OS BRUXOS NA API
const URL_API = "https://hp-api.onrender.com/api/characters";
const BRUXOS_POR_VEZ = 6;

let personagens = [];
let filtroAtual = "todos";
let quantidadeExibida = BRUXOS_POR_VEZ;

const nomesDasCasas = {
  Gryffindor: "Grifinória",
  Slytherin: "Sonserina",
  Ravenclaw: "Corvinal",
  Hufflepuff: "Lufa-Lufa",
};

async function buscarPersonagens() {
  try {
    const resposta = await fetch(URL_API);

    if (!resposta.ok) {
      throw new Error("A HP-API não respondeu.");
    }

    const dados = await resposta.json();
    personagens = dados.filter((bruxo) => bruxo.image && bruxo.house);

    console.log("Bruxos com foto e casa:", personagens.length);
    renderizarVitrine();
  } catch (erro) {
    console.error("Erro ao buscar os bruxos:", erro);
  }
}

// 2. DESENHAR OS CARDS NA VITRINE
const listaPersonagensEl = document.getElementById("lista-personagens");
const statusVitrineEl = document.getElementById("status-vitrine");
const btnConvocar = document.getElementById("btn-carregar-api");

function criarCard(bruxo) {
  const article = document.createElement("article");
  article.className = "card-bruxo";

  article.innerHTML = `
    <img src="${bruxo.image}" alt="Foto de ${bruxo.name}" width="300" height="420" loading="lazy">
    <div class="card-corpo">
      <span class="badge-casa">${nomesDasCasas[bruxo.house]}</span>
      <h3>${bruxo.name}</h3>
      <p>Interpretado por ${bruxo.actor}</p>
    </div>
  `;

  return article;
}

function renderizarVitrine() {
  const filtrados =
    filtroAtual === "todos"
      ? personagens
      : personagens.filter((bruxo) => bruxo.house === filtroAtual);

  const visiveis = filtrados.slice(0, quantidadeExibida);

  listaPersonagensEl.innerHTML = "";

  visiveis.forEach((bruxo) => {
    listaPersonagensEl.appendChild(criarCard(bruxo));
  });

  statusVitrineEl.textContent = `Exibindo ${visiveis.length} de ${filtrados.length} bruxos.`;
  btnConvocar.hidden = visiveis.length >= filtrados.length;
}

// 3. FILTRAR POR CASA
const botoesFiltro = document.querySelectorAll(".btn-filtro");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((outro) => outro.setAttribute("aria-pressed", "false"));
    botao.setAttribute("aria-pressed", "true");

    filtroAtual = botao.dataset.filtro;
    document.body.dataset.casa = filtroAtual;
    quantidadeExibida = BRUXOS_POR_VEZ;
    renderizarVitrine();
  });
});

// 4. CONVOCAR MAIS BRUXOS
btnConvocar.addEventListener("click", () => {
  quantidadeExibida += BRUXOS_POR_VEZ;
  renderizarVitrine();
});
// 5. ALTO CONTRASTE E MENU DE CELULAR
const btnContraste = document.getElementById("btn-contraste");
const btnMenu = document.getElementById("btn-menu");
const menuLista = document.getElementById("menu-lista");

btnContraste.addEventListener("click", () => {
  const ativo = document.body.classList.toggle("alto-contraste");
  btnContraste.setAttribute("aria-pressed", String(ativo));
});

btnMenu.addEventListener("click", () => {
  const aberto = menuLista.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", String(aberto));
  btnMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu de navegação");
});
// 6. RODAPÉ
const anoAtualEl = document.getElementById("ano-atual");

if (anoAtualEl) {
  anoAtualEl.textContent = new Date().getFullYear();
}
// INICIALIZAÇÃO
buscarPersonagens();
