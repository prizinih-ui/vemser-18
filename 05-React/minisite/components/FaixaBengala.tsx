//faixa decorativa de bengala: listras diagonais vermelhas e brancas
//fica num componente próprio para ser reaproveitada no Header e no Footer (DRY: não repetir código)
export default function FaixaBengala() {
  return (
    <div
      aria-hidden="true"
      className="h-3 bg-[repeating-linear-gradient(135deg,var(--color-noel)_0_12px,white_12px_24px)]"
    /> /* aria-hidden: é só enfeite, o leitor de tela pula */
  );
}
