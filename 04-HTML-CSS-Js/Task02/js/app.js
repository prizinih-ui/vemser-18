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
    preencherSelectBruxos();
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
  article.dataset.casa = bruxo.house;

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
const tituloVitrineEl = document.getElementById("vitrine-titulo");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((outro) =>
      outro.setAttribute("aria-pressed", "false"),
    );
    botao.setAttribute("aria-pressed", "true");

    filtroAtual = botao.dataset.filtro;
    document.body.dataset.casa = filtroAtual;
    tituloVitrineEl.textContent =
      filtroAtual === "todos"
        ? "Escolha sua casa"
        : `Bruxos da ${nomesDasCasas[filtroAtual]}`;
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
  btnMenu.setAttribute(
    "aria-label",
    aberto ? "Fechar menu" : "Abrir menu de navegação",
  );
});

// 6. RODAPÉ
const anoAtualEl = document.getElementById("ano-atual");

if (anoAtualEl) {
  anoAtualEl.textContent = new Date().getFullYear();
}

// 7. FORMULÁRIO "ENVIE UMA CORUJA"
const formCoruja = document.getElementById("form-coruja");
const selectBruxo = document.getElementById("bruxo-favorito");
const feedbackEl = document.getElementById("feedback-formulario");

function preencherSelectBruxos() {
  personagens.forEach((bruxo) => {
    const opcao = document.createElement("option");
    opcao.value = bruxo.name;
    opcao.textContent = `${bruxo.name} (${nomesDasCasas[bruxo.house]})`;
    selectBruxo.appendChild(opcao);
  });
}

const regras = [
  {
    seletor: "#nome",
    erroId: "erro-nome",
    mensagem: "Informe seu nome completo, com pelo menos 3 letras.",
  },
  {
    seletor: "#email",
    erroId: "erro-email",
    mensagem: "Informe um e-mail válido, como hermione@hogwarts.com.",
  },
  {
    seletor: "#telefone",
    erroId: "erro-telefone",
    mensagem: "Informe só números, com DDD (10 ou 11 dígitos).",
  },
  {
    seletor: 'input[name="casa"]',
    erroId: "erro-casa",
    mensagem: "Escolha a sua casa.",
  },
  {
    seletor: "#bruxo-favorito",
    erroId: "erro-bruxo",
    mensagem: "Escolha o seu bruxo favorito.",
  },
  {
    seletor: "#mensagem",
    erroId: "erro-mensagem",
    mensagem: "Escreva uma mensagem com pelo menos 15 caracteres.",
  },
  {
    seletor: "#termo",
    erroId: "erro-termo",
    mensagem: "Você precisa jurar solenemente para enviar a coruja.",
  },
];

function validarFormulario() {
  let primeiroInvalido = null;

  regras.forEach((regra) => {
    const campo = document.querySelector(regra.seletor);
    const erro = document.getElementById(regra.erroId);

    if (campo.checkValidity()) {
      campo.removeAttribute("aria-invalid");
      erro.textContent = "";
    } else {
      campo.setAttribute("aria-invalid", "true");
      erro.textContent = regra.mensagem;

      if (!primeiroInvalido) {
        primeiroInvalido = campo;
      }
    }
  });

  if (primeiroInvalido) {
    primeiroInvalido.focus();
    return false;
  }

  return true;
}

formCoruja.addEventListener("submit", (evento) => {
  evento.preventDefault();
  feedbackEl.hidden = true;

  if (!validarFormulario()) {
    return;
  }

  const dados = new FormData(formCoruja);
  feedbackEl.textContent = `Coruja enviada, ${dados.get("nome")}! Em breve você receberá uma resposta pelo WhatsApp.`;
  feedbackEl.hidden = false;
  feedbackEl.focus();

  formCoruja.reset();
});

// INICIALIZAÇÃO
buscarPersonagens();
