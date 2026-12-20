"use client"; //Client Component: precisa saber em qual página o navegador está

import Link from "next/link"; //importa o Link do Next e navega sem recarregar toda a página (Facebook)
import { usePathname } from "next/navigation"; //hook que informa o endereço atual (ex.: "/typescript")

//interface = diz quais dados o componante precisa receber e o tipo
interface NavLinkProps {
    href: string, //endereço da rota
    texto: string; //menu escrito
    icone: string; //emoji antes do texto
}

//componente que recebe a props
export default function NavLink({href,texto,icone}: NavLinkProps) {
    const pathname = usePathname(); //endereço da página aberta agora
    const ativo = pathname === href; //true se este link é o da página atual

    return(
        <Link
        href={href}
        aria-current={ativo ? "page" : undefined}
        className={`flex items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-base font-bold transition-colors hover:border-ouro ${
            ativo ? "border-ouro bg-ouro text-chocolate" : "border-neve bg-neve text-noel"
        }`}
    >
        <span aria-hidden="true">{icone}</span> {/* emoji decorativo: aria-hidden faz o leitor de tela pular */}
        {texto}
    </Link> /* <a> daria refresh na página, <Link> não */
    );
}

