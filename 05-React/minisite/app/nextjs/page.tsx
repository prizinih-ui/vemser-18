import type { Metadata } from "next"; //tipo das informações da aba do navegador
import Cena from "@/components/Cena"; //personagem + quadro de explicação
import Codigo from "@/components/Codigo"; //bloco de código com cara de editor
import BotaoPresente from "@/components/BotaoPresente"; //Client Component: botão interativo

//título próprio desta página na aba do navegador
export const metadata: Metadata = {
  title: "Next.js | Oficina do DevNoel",
};

//página da rota "/nextjs": a pasta nextjs dentro de app vira o endereço
export default function NextjsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-12"> {/* conteúdo centralizado, cenas empilhadas */}
      <header className="text-center"> {/* abertura da página */}
        <h1 className="font-natal text-6xl font-bold text-noel">A rota do trenó</h1>
        <p className="mt-4 text-lg">Next.js: o framework que prepara tudo no Polo Norte e entrega de trenó.</p>
      </header>

      <Cena imagem="/img/next-mapas.jpeg" alt="Elfo comparando um mapa novo com um pergaminho antigo" titulo="App Router × Pages Router">
        <p>
          O <strong>Next.js</strong> é um framework construído em cima do React, criado pela{" "}
          <strong>Vercel</strong>. Ele já traz rotas, renderização no servidor e otimização de imagens
          e fontes. Este site usa a versão 16.
        </p>
        <p>O Next tem dois mapas de rotas: o novo e o antigo.</p>
        <div className="overflow-x-auto"> {/* a tabela rola para o lado em telas pequenas */}
          <table className="tabela">
            <thead>
              <tr>
                <th></th>
                <th>App Router (mapa novo)</th>
                <th>Pages Router (mapa antigo)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Pasta</th>
                <td><code>app/</code></td>
                <td><code>pages/</code></td>
              </tr>
              <tr>
                <th>Como cria uma rota</th>
                <td>Uma pasta com um <code>page.tsx</code> dentro</td>
                <td>Cada arquivo vira uma rota</td>
              </tr>
              <tr>
                <th>Moldura</th>
                <td><code>layout.tsx</code>, que pode ser aninhado</td>
                <td><code>_app.tsx</code> e <code>_document.tsx</code></td>
              </tr>
              <tr>
                <th>Componentes</th>
                <td>Server Components por padrão</td>
                <td>Tudo vai para o navegador</td>
              </tr>
              <tr>
                <th>Buscar dados</th>
                <td><code>async/await</code> direto no componente</td>
                <td><code>getStaticProps</code> e <code>getServerSideProps</code></td>
              </tr>
              <tr>
                <th>Situação</th>
                <td>Recomendado desde o Next 13</td>
                <td>Ainda funciona, comum em projetos antigos</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2"> {/* os dois mapas lado a lado */}
          <Codigo arquivo="App Router (este site)">{`app/
├── layout.tsx    → moldura
├── page.tsx      → /
├── typescript/
│   └── page.tsx  → /typescript
├── react-vite/
│   └── page.tsx  → /react-vite
└── nextjs/
    └── page.tsx  → /nextjs`}</Codigo>
          <Codigo arquivo="Pages Router">{`pages/
├── _app.tsx        → moldura
├── index.tsx       → /
├── typescript.tsx  → /typescript
├── react-vite.tsx  → /react-vite
└── nextjs.tsx      → /nextjs`}</Codigo>
        </div>
      </Cena>

      <Cena imagem="/img/next-servidor.jpeg" alt="Elfo embrulhando presentes numa bancada de madeira" titulo="Server Components: os elfos do Polo Norte" invertida>
        <p>
          No App Router, todo componente é <strong>Server Component</strong> por padrão. Ele é montado
          no servidor, como os elfos que embrulham tudo no Polo Norte, e chega ao navegador já pronto,
          em HTML.
        </p>
        <ul className="list-disc space-y-1 pl-6"> {/* lista com bolinhas */}
          <li>Não manda o JavaScript do componente para o navegador: o site fica mais leve.</li>
          <li>Pode buscar dados direto (banco de dados, APIs) com <code>async/await</code>.</li>
          <li>Não tem interatividade: nada de <code>useState</code>, <code>useEffect</code> ou <code>onClick</code>.</li>
        </ul>
        <p>
          Neste site, são Server Components o Header, o Footer, o Card, a Cena e todas as páginas.
          Já o NavLink (as pílulas do menu) e o botão do presente, mais abaixo, são Client Components.
        </p>
      </Cena>

      <Cena imagem="/img/next-cliente.jpeg" alt="Criança de pijama listrado abrindo um presente sobre o tapete" titulo="Client Components: a criança abre o presente">
        <p>
          Quando a peça precisa de interação (clique, estado, digitação), ela vira um{" "}
          <strong>Client Component</strong>. Basta escrever <code>&quot;use client&quot;</code> na
          primeira linha do arquivo.
        </p>
        <ul className="list-disc space-y-1 pl-6"> {/* lista com bolinhas */}
          <li>Roda no navegador (e também é pré-montado no servidor para a primeira exibição).</li>
          <li>Pode usar hooks como <code>useState</code>, <code>useEffect</code> e <code>usePathname</code>.</li>
          <li>Use só onde precisa: cada Client Component manda JavaScript para o navegador.</li>
        </ul>
        <Codigo arquivo="components/Contador.tsx">{`"use client";
import { useState } from "react";

export default function Contador() {
  const [presentes, setPresentes] = useState(0);
  return (
    <button onClick={() => setPresentes(presentes + 1)}>
      Presentes abertos: {presentes}
    </button>
  );
}`}</Codigo>
        <p><strong>Experimente:</strong> este botão é um Client Component de verdade.</p>
        <BotaoPresente /> {/* ilha interativa dentro de uma página que é Server Component */}
      </Cena>
    </main>
  );
}
