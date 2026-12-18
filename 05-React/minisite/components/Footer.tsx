//fazendo rodapé
export default function Footer() {
  return (
    <footer className="bg-pinheiro text-neve">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm">
        <p className="font-natal text-4xl tracking-wide [word-spacing:0.4em}">Feliz Natal e Bons Códigos! 🎄</p> {/* frase de fechamento na fonte de Natal */}
        <p>Mini site do Módulo 02 - Typescript, React & Next.js · Vem Ser DBC</p> {/* identificação da Task */}
        <p>Feito por Priscila Zini · Ano 2026</p> {/* autoria e ano */}
      </div>
    </footer>
  );
}
