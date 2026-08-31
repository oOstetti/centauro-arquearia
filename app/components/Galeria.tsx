import Image from "next/image";

const fotos = [
  { src: "/images/galeria/treino-01.jpg", alt: "Treino de tiro com arco na Centauro", destaque: true },
  { src: "/images/galeria/treino-02.jpg", alt: "Arqueiros durante treinamento na Centauro" },
  { src: "/images/galeria/treino-03.jpg", alt: "Alvos utilizados nos treinos da Centauro" },
  { src: "/images/galeria/treino-04.jpg", alt: "Estrutura de treinamento da Centauro" },
  { src: "/images/galeria/treino-05.jpg", alt: "Equipe e alunos da Centauro Arquearia" },
];

export default function Galeria() {
  return (
    <section
      id="galeria"
      className="border-b border-white/10 bg-[#0b0b0b] px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#c9a35a]">03</span>
          <span className="h-px w-12 bg-[#c9a35a]/70" />
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500 md:text-xs">
            Galeria
          </p>
        </div>

        <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
            Dentro da
            <span className="block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)]">
              linha de tiro.
            </span>
          </h2>

          <p className="max-w-xl text-sm leading-7 text-zinc-500 lg:justify-self-end">
            Um espaço reservado para registrar treinos, encontros e momentos da
            Centauro. As imagens podem ser trocadas diretamente na pasta pública
            do projeto.
          </p>
        </div>

        <div className="grid auto-rows-[240px] gap-3 md:grid-cols-2 lg:grid-cols-4">
          {fotos.map((foto, index) => (
            <div
              key={foto.src}
              className={`group relative overflow-hidden border border-white/10 bg-[#111] ${
                foto.destaque ? "md:row-span-2 lg:col-span-2" : ""
              } ${index === 4 ? "lg:col-span-2" : ""}`}
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <span className="h-px w-7 bg-[#c9a35a]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/70">
                  Centauro • {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href="https://www.instagram.com/arcoflecha_centauro/"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 transition hover:text-[#c9a35a]"
          >
            Ver mais no Instagram →
          </a>
        </div>
      </div>
    </section>
  );
}
