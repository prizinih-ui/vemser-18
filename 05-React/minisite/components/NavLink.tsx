import Link from "next/link"; //importa o Link do Next e navega sem recarregar toda a página (Facebook)

//interface = diz quais dados o componante precisa receber e o tipo
interface NavLinkProps {
    href: string, //endereço da rota
    texto: string; //menu escrito
    icone: string; //emoji antes do texto
}

//componente que recebe a props
export default function NavLink({href,texto,icone}: NavLinkProps) {
    return(
        <Link
        href={href}
        className="flex items-center gap-1.5 rounded-full border-2 border-neve bg-neve px-4 py-1.5 text-base font-bold text-noel transition-colors hover:border-ouro"
    >
        <span aria-hidden="true">{icone}</span> {/* emoji decorativo: aria-hidden faz o leitor de tela pular */}
        {texto}
    </Link> /* <a> daria refresh na página, <Link> não */
    );
}

