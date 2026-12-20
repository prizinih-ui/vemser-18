import Image from "next/image";
import Link from "next/link";

interface CardProps {
    href: string; //rota do card
    titulo: string;
    descricao: string;
    imagem: string; //caminho da imagem
    alt: string; //descrição acessível
}

//card de tema da landing page
export default function Card({ href, titulo, descricao, imagem, alt }: CardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center gap-3 rounded-2xl border-2 border-dourado bg-neve p-6 text-center transition-transform hover:-translate-y-1 hover:border-ouro"
    >
      <Image src={imagem} alt={alt} width={2048} height={2048} className="w-44 mask-radial-from-60%" /> {/* ilustração com bordas esfumadas */}
      <h2 className="font-natal text-3xl font-bold text-pinheiro">{titulo}</h2> {/* título vindo da prop */}
      <p>{descricao}</p> {/* descrição vinda da prop */}
      <span className="font-bold text-noel group-hover:underline">Entrar na sala →</span> {/* chamada para clicar */}
    </Link> /* o Link envolve tudo: clicar em qualquer parte do card navega */
  );
}
