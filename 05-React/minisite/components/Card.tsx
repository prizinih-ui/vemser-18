import Image from "next/image";
import Link from "next/link";

interface CardProps {
    href: string; //rota do card
    titulo: string;
    subtitulo: string; //nome natalino da sala, abaixo do título
    imagem: string; //caminho da imagem
    alt: string; //descrição acessível
}

//card de tema da landing page
export default function Card({ href, titulo, subtitulo, imagem, alt }: CardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center gap-3 rounded-2xl border-2 border-dourado bg-neve p-6 text-center transition-transform hover:-translate-y-1 hover:border-ouro"
    >
      <Image src={imagem} alt={alt} width={2048} height={2048} className="w-44 mask-radial-from-60%" />
      <h2 className="font-natal text-4xl font-bold text-pinheiro">{titulo}</h2> {/* nome da tecnologia em destaque */}
      <p className="-mt-2 text-lg italic">{subtitulo}</p> {/* nome natalino da sala */}
      <span className="font-bold text-noel group-hover:underline">Entrar na sala →</span>
    </Link>
  );
}
