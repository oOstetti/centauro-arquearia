import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen overflow-hidden border-b border-black/10 bg-[#24231f] pt-20"
    >
      {/* Efeito de iluminação no fundo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(164,125,53,0.08),transparent_32%)]" />

      <div
        className="
          relative z-10 mx-auto grid w-full max-w-7xl
          items-center gap-12 px-5 py-20
          md:px-8
          lg:grid-cols-[1.1fr_0.9fr]
        "
      >
        {/* =========================
            LADO ESQUERDO
        ========================== */}
        <div>
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c09a4b]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-[#c09a4b] md:text-xs">
              Centro de treinamento de tiro com arco
            </p>
          </div>

          <h1
            className="
              text-[clamp(3.7rem,8vw,8rem)]
              font-black uppercase
              leading-[0.78]
              tracking-[-0.07em]
              text-white
            "
          >
            Centauro

            <span
              className="
                mt-5 block text-transparent
                [-webkit-text-stroke:1px_rgba(255,255,255,0.45)]
              "
            >
              Arquearia
            </span>
          </h1>

          <div className="mt-10 max-w-xl border-l border-[#c09a4b]/70 pl-5 md:mt-12 md:pl-7">
            <p className="text-lg font-semibold uppercase tracking-[0.1em] text-white md:text-xl">
              Foco. Técnica. Precisão.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-300 md:text-base">
              Um espaço dedicado ao aprendizado, à prática e à evolução no tiro
              com arco.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#sobre"
              className="
                bg-[#161616] px-7 py-4
                text-center text-[11px]
                font-black uppercase tracking-[0.2em]
                text-white
                transition-all duration-300
                hover:bg-[#c09a4b]
              "
            >
              Conheça a Centauro
            </a>

            <a
              href="#contato"
              className="
                border border-white/15 px-7 py-4
                text-center text-[11px]
                font-black uppercase tracking-[0.2em]
                text-white
                transition-all duration-300
                hover:border-[#c09a4b]
                hover:text-[#c09a4b]
              "
            >
              Quero treinar
            </a>
          </div>
        </div>

        {/* =========================
            LADO DIREITO / LOGO
        ========================== */}
        <div className="flex items-center justify-center">
          <div
            className="
              group flex w-full max-w-[520px]
              flex-col items-center justify-center
              bg-transparent text-center
            "
          >
            {/* LOGO */}
            <div
              className="
                relative
                aspect-square
                w-[82%]
                max-w-[430px]
                bg-transparent
                transition-transform
                duration-700
                ease-out
                group-hover:scale-[1.035]
              "
            >
              <Image
                src="/logo/logo-centauro-transparente.png"
                alt="Centauro Arquearia"
                fill
                priority
                sizes="(max-width: 1024px) 75vw, 430px"
                className="
                  object-contain
                  object-center
                "
              />
            </div>

            {/* NOME ABAIXO DA LOGO */}
            <div className="mt-3">
              <p className="text-xl font-black uppercase tracking-[0.30em] text-white md:text-2xl">
                Centauro
              </p>

              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.55em] text-[#c09a4b]">
                Arquearia
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Linha decorativa */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c09a4b]/20 to-transparent" />
    </section>
  );
}