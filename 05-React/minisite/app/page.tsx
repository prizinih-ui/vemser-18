export default function Home() { //função que retorna o conteúdo da página inicial do site (componente)
  return ( //devolve JSX que representa a estrutura da página inicial do site
    <main className="flex-1 p-8"> {/* elemento principal da página, com classes de layout e espaçamento */}
      <h1 className="text-3xl font-bold text-noel">Oficina do Noel</h1> {/* título, com tamanho e espessura da fonte */}
      <p>Em construção... 🎄</p> {/* texto indicativo */}
    </main> /* fechamento do elemento principal */
  );
}
