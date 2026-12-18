import Image from 'next/image' //next já otimiza

//página inicial (rota "/")
export default function Home(){
  return(
    <main className="flex-1">{/* ocupa o espaço dps do header e empurra o footer*/}
    <section className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-10 text-center">
    <Image
      src="/img/banner-noel.jpeg"
      alt="Papai Noel acenando na porta da oficina de madeira, enfeitada com guirlanda"
      width={2688}
      height={1512}
      loading="eager"
      className="w-full max-w-3xl rounded-2xl"
    />
    <h1 className="font-natal text-5xl font-bold text-noel"> Bem-vindo à Oficina do Noel</h1>
    <p className="max-w-2xl text-lg">
      Aqui o código vira presente! Descubra como o TypeScript embrulha o código, como o React monta os brinquedos e como o Next.js entrega tudo de trenó.
    </p>
  </section>
</main>
);
}
