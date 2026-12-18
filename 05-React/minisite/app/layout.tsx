import type {Metadata} from "next"; //importa o tipo Metadata, que define o formato do título e da descrição do site
import {Mountains_of_Christmas, Nunito} from "next/font/google"; //importa as fontes do Google pela biblioteca do Next (espaços do nome viram _)
import "./globals.css"; //importa o CSS global
import Header from "@/components/Header"; //cabeçalho que aparece em todas as páginas
import Footer from "@/components/Footer"; //rodapé que aparece em todas as páginas

const natal = Mountains_of_Christmas({ //configura a fonte
  variable: "--fonte-natal", //nome variável CSS
  subsets: ["latin"], //só alfabeto latino
  weight: ["400", "700"], //peso disponíveis da fonte
});

const nunito = Nunito({
  variable: "--fonte-nunito",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = { //as info que vão para o head do HTML
  title: "Oficina do Noel | TS, REACT e NEXT.JS", //título aba do navegador
  description: "Mini site da Task 01 - Individual (Módulo 02 - Typescript, React & Next.js)", //descrição para buscar e compartilhar link
};

//componente de layout: a moldura de todas as páginas do site
//children = a página da rota atual, que entra no "buraco" da moldura
//lang="pt-BR" avisa navegador e leitores de tela que o site está em português
//className recebe as variáveis das duas fontes para o CSS conseguir usá-las
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${natal.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><Header />{children}<Footer /></body> {/* moldura: Header, página da rota e Footer */}
    </html>
  );
}
