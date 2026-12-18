import Image from 'next/image' //next já otimiza

//página inicial (rota "/")
export default function Home(){
  return(
    <main className="flex-1">{/* ocupa o espaço dps do header e empurra o footer*/}
      <section className="relative h-[520px] w-full md:h-[680px]"> {/* moldura do banner: largura total e altura fixa */}
        <Image
          src="/img/banner-oficina.jpeg"
          alt="Oficina do Papai Noel coberta de neve, com Noel acenando na porta, dois elfos carregando presentes e uma rena"
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover object-[70%_80%] mask-b-from-65% mask-x-from-94%"
        />
      </section>

      <section className="relative mx-auto -mt-16 flex max-w-5xl flex-col items-center gap-8 px-6 pb-12 text-center md:-mt-24"> {/* título pousado sobre a neve esfumada */}
        <h1 className="font-natal text-6xl font-bold text-noel">Bem-vindo à Oficina do Noel</h1>
        <p className="max-w-2xl text-lg">
          Aqui o código vira presente! Descubra como o TypeScript embrulha o código,
          como o React monta os brinquedos e como o Next.js entrega tudo de trenó.
        </p>
      </section>
</main>
);
}
