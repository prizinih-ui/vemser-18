//contrato das props do bloco de código
interface CodigoProps {
  arquivo: string; //nome do arquivo que aparece na "aba" do bloco
  children: string; //o código em si, escrito entre <Codigo> e </Codigo>
}

//bloco de código com cara de editor: aba com o nome do arquivo e fundo chocolate
export default function Codigo({ arquivo, children }: CodigoProps) {
  return (
    <figure className="overflow-hidden rounded-xl border-2 border-chocolate">
      <figcaption className="bg-chocolate px-4 py-1 text-sm font-bold text-ouro">{arquivo}</figcaption> {/* aba com o nome do arquivo */}
      <pre className="overflow-x-auto bg-chocolate/95 p-4 text-sm leading-relaxed text-neve"> {/* pre mantém espaços e quebras de linha */}
        <code>{children}</code>
      </pre>
    </figure>
  );
}
