import Link from "next/link"; //Link do next para o nome do site levar à pag. inicial
import NavLink from "./NavLink";
import FaixaBengala from "./FaixaBengala"; //faixa listrada reaproveitada no Header e no Footer //importa o componente NavLink, que é um link do menu com ícone e texto

//lista de link dos menus
const navItems = [
    { href: "/", texto: "Início", icone: "🎅" },
    { href: "/typescript", texto: "Typescript", icone: "🎁" },
    { href: "/react-vite", texto: "React + Vite", icone: "🦌" },
    { href: "/nextjs", texto: "Next.js", icone: "🛷" },
];

//cabeçalho de todas as páginas
export default function Header() {
    return (
        <header className="bg-noel">
            <div className= "mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                <Link href="/" className="font-natal text-5xl font-bold text-neve">
                    Oficina do DevNoel
                    </Link> {/*clica e vai para o início*/}
                    <nav aria-label="Navegação principal">
                        <ul className="flex flex-wrap gap-2">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <NavLink href={item.href} texto={item.texto} icone={item.icone} /> {/* passagem de props! */}
                                </li>
                        ))}
                     </ul>
                    </nav>
                </div>
                <FaixaBengala /> {/* faixa decorativa de bengala, embaixo do Header */}
             </header>
         );
}
