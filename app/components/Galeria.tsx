import Image from "next/image";

const imagens = [
  {
    src: "/images/galeria/treino-01.jpg",
    alt: "Treino de tiro com arco na Centauro Arquearia",
  },
  {
    src: "/images/galeria/treino-02.jpg",
    alt: "Arqueiros durante treinamento",
  },
  {
    src: "/images/galeria/treino-03.jpg",
    alt: "Prática de tiro com arco",
  },
  {
    src: "/images/galeria/treino-04.jpg",
    alt: "Treino na Centauro Arquearia",
  },
  {
    src: "/images/galeria/treino-05.jpg",
    alt: "Tiro com arco na Centauro Arquearia",
  },
];

export default function Galeria() {
  return (
    <section
      id="galeria"
      className="relative overflow-hidden bg-[#24231f] px-5 py-24 text-white md:px-8 md:py-32"
    >
      {/* brilho sutil de fundo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(164,125,53,0.06),transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* identificação da seção */}
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#c09a4b]">
            03
          </span>

          <span className="h-px w-12 bg-[#c09a4b]/70" />

          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-400 md:text-xs">
            Galeria
          </p>
        </div>

        {/* título */}
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
            Dentro da

            <span className="block text-[#777269]">
              linha de tiro.
            </span>
          </h2>

          <p className="max-w-xl text-sm leading-7 text-zinc-400 md:text-base lg:justify-self-end">
            Um pouco da rotina, dos treinos e dos momentos vividos na Centauro
            Arquearia.
          </p>
        </div>

        {/* galeria */}
        <div className="mt-16 grid auto-rows-[240px] gap-3 md:grid-cols-2 md:auto-rows-[300px] lg:grid-cols-3">
          {imagens.map((imagem, index) => (
            <div
              key={imagem.src}
              className={`group relative overflow-hidden bg-[#1b1b19] ${
                index === 0
                  ? "md:row-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              <Image
                src={imagem.src}
                alt={imagem.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.035] group-hover:grayscale-0"
              />

              {/* escurecimento */}
              <div className="absolute inset-0 bg-black/10 transition-all duration-500 group-hover:bg-black/0" />

              {/* detalhe dourado */}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#c09a4b] transition-all duration-500 group-hover:w-full" />

              {/* número */}
              <span className="absolute right-5 top-5 text-[9px] font-black tracking-[0.2em] text-white/60">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>

        {/* instagram */}
        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            Acompanhe mais momentos da Centauro
          </p>

          <a
            href="https://www.instagram.com/arcoflecha_centauro/"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-black uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:text-[#c09a4b]"
          >
            @arcoflecha_centauro ↗
          </a>
        </div>
      </div>

      {/* linha inferior */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c09a4b]/20 to-transparent" />
    </section>
  );
}