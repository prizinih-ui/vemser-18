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
  } catch (erro) {
    console.error("Erro ao buscar os bruxos:", erro);
  }
}

buscarPersonagens();
