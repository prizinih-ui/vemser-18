import type { Metadata } from "next"; //tipo das informações da aba do navegador
import Link from "next/link"; //link interno para a página do Next.js
import Cena from "@/components/Cena"; //personagem + quadro de explicação
import Codigo from "@/components/Codigo"; //bloco de código com cara de editor

//título próprio desta página na aba do navegador
export const metadata: Metadata = {
  title: "React + Vite | Oficina do DevNoel",
};

//página da rota "/react-vite": a pasta react-vite dentro de app vira o endereço
export default function ReactVitePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-12"> {/* conteúdo centralizado, cenas empilhadas */}
      <header className="text-center"> {/* abertura da página */}
        <h1 className="font-natal text-6xl font-bold text-noel">Fábrica de brinquedos</h1>
        <p className="mt-4 text-lg">React puro com Vite: como a fábrica monta e entrega os brinquedos.</p>
      </header>

      <Cena imagem="/img/vite-maquina.jpeg" alt="Rena apertando o botão vermelho de uma máquina de brinquedos" titulo="Vite: a fábrica rápida">
        <p>
          O <strong>React</strong> é uma biblioteca da Meta (Facebook) para criar interfaces com
          componentes. Sozinho, ele não tem servidor nem ferramenta de build. Para montar um projeto
          de React puro, usamos o <strong>Vite</strong>.
        </p>
        <p>
          O Vite (criado por Evan You, o mesmo criador do Vue) liga o servidor de desenvolvimento
          quase na hora e transforma TSX em JavaScript para o navegador. Ele substituiu o antigo
          Create React App.
        </p>
        <Codigo arquivo="terminal">{`npm create vite@latest meu-projeto -- --template react-ts
cd meu-projeto
npm install
npm run dev`}</Codigo>
        <p>A estrutura que ele cria:</p>
        <Codigo arquivo="meu-projeto/">{`├── index.html      ← a única página HTML, com <div id="root">
├── public/         ← arquivos estáticos
├── src/
│   ├── main.tsx    ← ponto de entrada: liga o React ao HTML
│   └── App.tsx     ← o componente principal
├── package.json
├── tsconfig.json
└── vite.config.ts  ← configuração do Vite`}</Codigo>
      </Cena>

      <Cena imagem="/img/react-dom-vitrine.jpeg" alt="Elfo colocando um trenzinho de brinquedo numa estante de madeira" titulo="React DOM: o elfo da vitrine" invertida>
        <p>
          O pacote <strong>react-dom</strong> é a ponte entre o React e o navegador. O React descreve
          o que deve aparecer; o React DOM coloca isso de verdade na página (o DOM), como o elfo que
          arruma os brinquedos na vitrine.
        </p>
        <p>
          A vitrine é o <code>div id=&quot;root&quot;</code> do index.html. Do React 18 em diante, ela
          é aberta com o <code>createRoot</code>:
        </p>
        <Codigo arquivo="src/main.tsx">{`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)`}</Codigo>
        <p>
          Como tudo acontece dentro dessa única página, o projeto é uma <strong>SPA</strong> (Single
          Page Application): o conteúdo muda sem recarregar o site.
        </p>
      </Cena>

      <Cena imagem="/img/virtual-dom-lista.jpeg" alt="Papai Noel com uma lupa conferindo duas listas sobre a mesa" titulo="Virtual DOM: o Noel confere a lista">
        <p>
          Mexer no DOM de verdade é trabalhoso. Por isso o React guarda na memória uma cópia leve da
          tela: o <strong>Virtual DOM</strong>.
        </p>
        <p>
          Quando algo muda, ele monta uma lista nova e <strong>compara com a antiga</strong> (o
          diffing), como o Papai Noel conferindo a lista duas vezes. Depois, o React DOM entrega ao
          navegador <strong>só o que mudou</strong>.
        </p>
        <div className="grid gap-3 sm:grid-cols-2"> {/* as duas listas lado a lado */}
          <Codigo arquivo="lista antiga">{`🧸 Ursinho
🚗 Carrinho
🪆 Boneca`}</Codigo>
          <Codigo arquivo="lista nova">{`🧸 Ursinho
🚗 Carrinho
🪆 Boneca
🚂 Trenzinho  ← só este é entregue`}</Codigo>
        </div>
        <p>
          Quem faz essa comparação é o <strong>React Fiber</strong>, o motor do React: ele divide o
          trabalho em pedaços e prioriza o que é mais urgente, para a tela não travar.
        </p>
      </Cena>

      <Cena imagem="/img/router-mapa.jpeg" alt="Rena de cachecol listrado apontando um mapa dos corredores da fábrica" titulo="React Router: o mapa dos corredores" invertida>
        <p>
          Uma SPA tem uma página só, mas precisa de vários endereços (/, /sobre, /contato). No React
          puro, quem faz esse papel é o <strong>React Router</strong>: ele troca o componente exibido
          conforme a URL, sem recarregar a página.
        </p>
        <div className="overflow-x-auto"> {/* a tabela rola para o lado em telas pequenas */}
          <table className="tabela">
            <tbody>
              <tr>
                <th>Versão</th>
                <td>v8, lançada em junho de 2026 (exige React 19+ e Node 22+)</td>
              </tr>
              <tr>
                <th>Aplicação</th>
                <td>Rotas em aplicações React: navegar entre telas sem recarregar, rotas aninhadas e parâmetros na URL</td>
              </tr>
              <tr>
                <th>Fabricante</th>
                <td>Criado por Ryan Florence e Michael Jackson (equipe do Remix); hoje mantido pela Shopify e pela comunidade, em código aberto</td>
              </tr>
              <tr>
                <th>Instalação</th>
                <td><code>npm install react-router</code> (o antigo react-router-dom foi incorporado a ele)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Codigo arquivo="src/App.tsx">{`import { BrowserRouter, Routes, Route, Link } from 'react-router'

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  )
}`}</Codigo>
        <p>
          No Next.js não precisamos dele: as rotas vêm das pastas. Veja na{" "}
          <Link href="/nextjs" className="font-bold text-noel underline">rota do trenó</Link>.
        </p>
      </Cena>
    </main>
  );
}
