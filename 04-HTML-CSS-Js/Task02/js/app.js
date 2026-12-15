"use strict";

// =============================================
// GRIMÓRIO DE HOGWARTS - script principal
// =============================================

// 1. BUSCAR OS BRUXOS NA API
const URL_API = "https://hp-api.onrender.com/api/characters";

let personagens = [];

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

function criarCard(bruxo) {
  const article = document.createElement("article");
  article.className = "card-bruxo";

  article.innerHTML = `
    <img src="${bruxo.image}" alt="Foto de ${bruxo.name}" width="300" height="420" loading="lazy">
    <div class="card-corpo">
      <span class="badge-casa">${bruxo.house}</span>
      <h3>${bruxo.name}</h3>
      <p>Interpretado por ${bruxo.actor}</p>
    </div>
  `;

  return article;
}

function renderizarVitrine() {
  listaPersonagensEl.innerHTML = "";

  personagens.forEach((bruxo) => {
    listaPersonagensEl.appendChild(criarCard(bruxo));
  });
}

// INICIALIZAÇÃO
buscarPersonagens();

