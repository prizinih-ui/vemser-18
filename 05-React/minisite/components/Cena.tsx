import Image from "next/image";
import type {ReactNode} from "react";

//contrato das props da cena
interface CenaProps {
    imagem: string;
    alt: string;
    titulo: string;
    children: ReactNode;
    invertida?: boolean;
}

export default function Cena({ imagem, alt, titulo, children, invertida = false }: CenaProps) {
  return (
    <article
      className={`flex flex-col items-center gap-6 md:gap-10 ${invertida ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <Image src={imagem} alt={alt} width={2048} height={2048} className="w-56 shrink-0 mask-radial-from-60% md:w-64" />
      <div className="w-full min-w-0 flex-1 rounded-2xl border-2 border-dourado bg-white/60 p-6">
        <h2 className="mb-3 font-natal text-4xl font-bold text-pinheiro">{titulo}</h2>
        <div className="space-y-3">{children}</div>
      </div>
    </article>
  );
}
