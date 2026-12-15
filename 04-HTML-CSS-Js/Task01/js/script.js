"use strict";

// =============================================
// PITANGA SAÚDE - script compartilhado pelas 3 páginas
// =============================================

// 1. PREFERÊNCIAS SALVAS (valem para as 3 páginas)
function lerPreferencia(chave, padrao) {
  try {
    return localStorage.getItem(chave) ?? padrao;
  } catch {
    return padrao;
  }
}

function salvarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // Se o navegador bloquear o armazenamento, o site continua funcionando.
  }
}

// 2. AVISOS PARA LEITORES DE TELA
// Região invisível que anuncia as mudanças feitas pela barra de acessibilidade.
const avisoAcessibilidade = document.createElement("p");
avisoAcessibilidade.className = "sr-only";
avisoAcessibilidade.setAttribute("aria-live", "polite");
document.body.append(avisoAcessibilidade);

function anunciar(mensagem) {
  avisoAcessibilidade.textContent = mensagem;
}

// 3. TAMANHO DO TEXTO (A+ e A-)
const TAMANHO_MINIMO = 90;
const TAMANHO_MAXIMO = 150;
const PASSO = 10;

let tamanhoTexto = Number(lerPreferencia("pitanga-tamanho", 100));

if (Number.isNaN(tamanhoTexto)) {
  tamanhoTexto = 100;
}

tamanhoTexto = Math.min(Math.max(tamanhoTexto, TAMANHO_MINIMO), TAMANHO_MAXIMO);

function aplicarTamanhoTexto() {
  document.documentElement.style.fontSize = `${tamanhoTexto}%`;
  salvarPreferencia("pitanga-tamanho", tamanhoTexto);
}

document.getElementById("btn-aumentar-fonte")?.addEventListener("click", () => {
  tamanhoTexto = Math.min(tamanhoTexto + PASSO, TAMANHO_MAXIMO);
  aplicarTamanhoTexto();
  anunciar(`Tamanho do texto: ${tamanhoTexto}%`);
});

document.getElementById("btn-diminuir-fonte")?.addEventListener("click", () => {
  tamanhoTexto = Math.max(tamanhoTexto - PASSO, TAMANHO_MINIMO);
  aplicarTamanhoTexto();
  anunciar(`Tamanho do texto: ${tamanhoTexto}%`);
});

aplicarTamanhoTexto();

// 4. ALTO CONTRASTE
const btnContraste = document.getElementById("btn-alto-contraste");

function aplicarContraste(ativo) {
  document.body.classList.toggle("alto-contraste", ativo);
  btnContraste?.setAttribute("aria-pressed", String(ativo));
  salvarPreferencia("pitanga-contraste", ativo ? "sim" : "nao");
}

btnContraste?.addEventListener("click", () => {
  const ativo = btnContraste.getAttribute("aria-pressed") !== "true";
  aplicarContraste(ativo);
  anunciar(ativo ? "Alto contraste ativado" : "Alto contraste desativado");
});

aplicarContraste(lerPreferencia("pitanga-contraste", "nao") === "sim");

// 5. FILTRO DA IMAGEM DO BANNER (só existe na página inicial)
const btnFiltro = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");

btnFiltro?.addEventListener("click", () => {
  const ativo = btnFiltro.getAttribute("aria-pressed") !== "true";
  btnFiltro.setAttribute("aria-pressed", String(ativo));

  if (imagemBanner) {
    imagemBanner.style.filter = ativo ? "grayscale(100%)" : "none";
  }
});

// 6. ANO DO RODAPÉ
const anoAtual = document.getElementById("ano-atual");

if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

// 7. FORMULÁRIO DE CONTATO (só existe na página de contato)
const formContato = document.getElementById("form-contato");
const retornoFormulario = document.getElementById("retorno-formulario");

const regras = [
  {
    seletor: "#nome",
    erroId: "erro-nome",
    mensagem: "Informe o seu nome completo.",
  },
  {
    seletor: "#email",
    erroId: "erro-email",
    mensagem: "Informe um e-mail válido, como nome@email.com.",
  },
  {
    seletor: "#telefone",
    erroId: "erro-telefone",
    mensagem: "Informe o telefone com DDD, só números (10 ou 11 dígitos).",
  },
  {
    seletor: "#nascimento",
    erroId: "erro-nascimento",
    mensagem: "Informe o ano de nascimento com 4 números, como 1990.",
  },
  {
    seletor: 'input[name="motivo"]',
    erroId: "erro-motivo",
    mensagem: "Escolha o motivo do contato.",
  },
  {
    seletor: "#consentimento",
    erroId: "erro-consentimento",
    mensagem: "Precisamos da sua autorização para responder.",
  },
];

function validarFormulario() {
  let primeiroInvalido = null;

  regras.forEach((regra) => {
    const campo = document.querySelector(regra.seletor);
    const erro = document.getElementById(regra.erroId);

    if (!campo || !erro) {
      return;
    }

    if (campo.checkValidity()) {
      campo.removeAttribute("aria-invalid");
      erro.textContent = "";
    } else {
      campo.setAttribute("aria-invalid", "true");
      erro.textContent = regra.mensagem;
      primeiroInvalido ??= campo;
    }
  });

  primeiroInvalido?.focus();
  return primeiroInvalido === null;
}

formContato?.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (retornoFormulario) {
    retornoFormulario.hidden = true;
  }

  if (!validarFormulario()) {
    return;
  }

  const dados = new FormData(formContato);
  const primeiroNome = String(dados.get("nome")).trim().split(" ")[0];

  if (retornoFormulario) {
    retornoFormulario.textContent = `Tudo certo, ${primeiroNome}! Recebemos a sua mensagem e vamos responder em até 2 dias úteis.`;
    retornoFormulario.hidden = false;
    retornoFormulario.focus();
  }

  formContato.reset();
});
