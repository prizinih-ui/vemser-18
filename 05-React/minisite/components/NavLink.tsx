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
        className="flex items-center gap-1 rounded-full px-3 py-1 text-neve transition-colors hover:bg-neve hover:text-noel"
    >
        <span aria-hidden="true">{icone}</span> {/* emoji decorativo: aria-hidden faz o leitor de tela pular */}
        {texto}
    </Link> /* <a> daria refresh na página, <Link> não */
    );
}

