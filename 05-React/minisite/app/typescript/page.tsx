import type { Metadata } from "next"; //tipo das informações da aba do navegador
import Cena from "@/components/Cena"; //personagem + quadro de explicação
import Codigo from "@/components/Codigo"; //bloco de código com cara de editor

//título próprio desta página na aba do navegador
export const metadata: Metadata = {
  title: "TypeScript | Oficina do DevNoel",
};

//página da rota "/typescript": a pasta typescript dentro de app vira o endereço
export default function TypeScriptPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-12"> {/* conteúdo centralizado, cenas empilhadas */}
      <header className="text-center"> {/* abertura da página */}
        <h1 className="font-natal text-6xl font-bold text-noel">Embrulhando presentes</h1>
        <p className="mt-4 text-lg">Do TypeScript ao JavaScript: a esteira da oficina.</p>
      </header>

      <Cena imagem="/img/ts-etiqueta.jpeg" alt="Elfo amarrando uma etiqueta num presente vermelho" titulo="O presente com etiqueta">
        <p>
          O <strong>TypeScript</strong> é uma linguagem criada pela Microsoft que se baseia no
          JavaScript e acrescenta a <strong>tipagem estática</strong>: podemos dizer de que tipo
          é cada variável, parâmetro de função ou objeto.
        </p>
        <p>
          É como uma <strong>etiqueta no presente</strong>: ela avisa o que tem dentro da caixa
          antes de alguém abrir. Se a etiqueta diz &quot;número&quot;, não pode ter texto lá dentro.
        </p>
      </Cena>

      <Cena imagem="/img/ts-inspetor.jpeg" alt="Elfo conferindo com lupa a etiqueta de um presente" titulo="O elfo inspetor (tsc)" invertida>
        <p>
          O navegador <strong>não entende TypeScript</strong>, só JavaScript. Por isso o código
          passa pelo <strong>tsc</strong> (TypeScript Compiler), que faz a <strong>transpilação</strong>:
          traduz o TypeScript para um JavaScript equivalente.
        </p>
        <p>Na esteira da oficina, cada presente passa por estas estações:</p>
        <ol className="list-decimal space-y-1 pl-6"> {/* lista numerada das etapas */}
          <li><strong>Análise léxica e sintática:</strong> lê o código e monta a árvore de sintaxe (AST).</li>
          <li><strong>Verificação de tipos:</strong> confere se cada etiqueta bate com o conteúdo.</li>
          <li><strong>Código intermediário:</strong> prepara a tradução a partir da árvore.</li>
          <li><strong>Transpilação:</strong> gera o JavaScript, removendo os tipos.</li>
          <li><strong>Saída:</strong> grava os arquivos .js.</li>
          <li><strong>Erros e avisos:</strong> mostra no console o que estiver errado.</li>
          <li><strong>Configuração:</strong> tudo isso segue as regras do tsconfig.json.</li>
        </ol>
      </Cena>
      <Cena imagem="/img/ts-barrando.jpeg" alt="Elfo com a mão levantada barrando um presente com a etiqueta errada" titulo="Etiqueta errada não passa">
        <p>
          A grande vantagem do TypeScript: o erro aparece <strong>antes</strong> de o código rodar,
          ainda no editor. Se a etiqueta diz <code>number</code> e chega um texto, o elfo barra na hora.
        </p>
        <Codigo arquivo="presente.ts">{`let idade: number = 10;
idade = "dez";
// Erro: Type 'string' is not assignable to type 'number'.`}</Codigo>
        <p>
          Cuidado com o <code>any</code>: ele <strong>desliga o inspetor</strong> e aceita qualquer
          coisa. Para dados que vêm de fora (como a resposta de uma API), prefira o <code>unknown</code>:
          ele também aceita qualquer valor, mas obriga a conferir o tipo antes de usar.
        </p>
      </Cena>

      <Cena imagem="/img/ts-caixa-pronta.jpeg" alt="Elfo colocando um presente numa chaminé de tijolos" titulo="O presente pronto: TS × JS" invertida>
        <p>
          Depois da transpilação, as etiquetas são retiradas e sobra só o JavaScript, que o
          navegador (a chaminé) sabe abrir.
        </p>
        <div className="grid gap-3 sm:grid-cols-2"> {/* os dois códigos lado a lado */}
          <Codigo arquivo="presente.ts">{`interface Presente {
  nome: string;
  preco: number;
}

function embrulhar(p: Presente): string {
  return "🎁 " + p.nome;
}`}</Codigo>
          <Codigo arquivo="presente.js">{`function embrulhar(p) {
  return "🎁 " + p.nome;
}`}</Codigo>
        </div>
        <p>
          Repare: a <code>interface</code> e os tipos <strong>somem</strong>. Eles servem só para o
          inspetor; o navegador nunca os vê.
        </p>
        <p>
          As regras da esteira ficam no <strong>tsconfig.json</strong>, o manual de embrulho:{" "}
          <code>target</code> (para qual versão de JavaScript traduzir), <code>strict</code> (o quão
          rigoroso é o inspetor) e <code>outDir</code> (onde guardar os .js). Neste site, quem embrulha
          de verdade é o Next.js; o <code>tsc</code> fica só como inspetor, por isso o tsconfig do
          projeto tem <code>noEmit: true</code> (não gerar arquivos).
        </p>
      </Cena>
    </main>
  );
}
