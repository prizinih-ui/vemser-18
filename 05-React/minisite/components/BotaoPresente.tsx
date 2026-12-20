"use client"; //avisa o Next: este componente roda no navegador (Client Component)

import { useState } from "react"; //hook de estado: guarda um valor que pode mudar com a interação

//botão que abre e fecha um presente: exemplo vivo de Client Component
export default function BotaoPresente() {
  const [aberto, setAberto] = useState(false); //estado: o presente começa fechado (false)

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-ouro bg-white/60 p-6 text-center">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        className="rounded-full bg-noel px-6 py-3 text-lg font-bold text-neve transition-transform hover:scale-105"
      >
        {aberto ? "Fechar o presente 🎀" : "Abrir o presente 🎁"} {/* o texto muda conforme o estado */}
      </button>
      <p aria-live="polite" className="min-h-12"> {/* aria-live: o leitor de tela anuncia quando o texto mudar */}
        {aberto
          ? "🎄 Surpresa! Este botão é um Client Component: o clique e o useState acontecem aqui, no seu navegador."
          : "Clique no botão para descobrir o que tem dentro."}
      </p>
    </div>
  );
}
