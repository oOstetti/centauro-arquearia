const itens = [
  {
    numero: "01",
    titulo: "Primeiros passos",
    texto:
      "Um espaço para conhecer o tiro com arco, entender os fundamentos e começar a desenvolver a técnica.",
  },
  {
    numero: "02",
    titulo: "Treinamento",
    texto:
      "Prática voltada à repetição, consistência e evolução de cada arqueiro ao longo dos treinos.",
  },
  {
    numero: "03",
    titulo: "Aperfeiçoamento",
    texto:
      "Atenção aos detalhes do disparo para continuar evoluindo técnica, controle e precisão.",
  },
];

export default function Treinos() {
  return (
    <section
      id="treinos"
      className="relative overflow-hidden border-b border-black/10 bg-[#f3f1ec] px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#a47d35]">
            02
          </span>

          <span className="h-px w-12 bg-[#a47d35]/70" />

          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-600 md:text-xs">
            Treinos
          </p>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
            Evolução

            <span className="block text-transparent [-webkit-text-stroke:1px_rgba(24,24,24,0.5)]">
              flecha a flecha.
            </span>
          </h2>

          <p className="max-w-xl text-sm leading-7 text-zinc-600 md:text-base lg:justify-self-end">
            O treino é construído com prática, repetição e atenção aos
            fundamentos. Cada etapa contribui para desenvolver mais segurança,
            consistência e controle.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-16 grid overflow-hidden border-y border-black/10 bg-[#34322d] md:grid-cols-3">
          {itens.map((item, index) => (
            <article
              key={item.numero}
              className={`group relative min-h-72 bg-[#34322d] p-7
                text-white
                transition-all duration-500 ease-out
                hover:-translate-y-1
                hover:bg-[#403d36]
                hover:shadow-[0_18px_40px_rgba(0,0,0,0.20)]
                md:p-9 ${
                  index !== itens.length - 1
                    ? "border-b border-white/10 md:border-b-0 md:border-r"
                    : ""
                }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#c09a4b]">
                  {item.numero}
                </span>

                <div
                  className="relative h-8 w-8 rounded-full border border-white/15
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:border-[#c09a4b]/80"
                >
                  <div className="absolute inset-[10px] rounded-full border border-white/20" />

                  <div className="absolute inset-[14px] rounded-full bg-[#c09a4b]" />
                </div>
              </div>

              <div className="mt-20 transition-transform duration-500 group-hover:-translate-y-1">
                <h3 className="text-xl font-black uppercase tracking-[0.06em] text-white md:text-2xl">
                  {item.titulo}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-300">
                  {item.texto}
                </p>
              </div>

              {/* Linha dourada animada */}
              <span
                className="absolute bottom-0 left-0 h-[2px] w-0
                  bg-[#c09a4b]
                  transition-all duration-500 ease-out
                  group-hover:w-full"
              />
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-l border-[#a47d35]/60 pl-6 md:flex-row md:items-center">
          <p className="max-w-2xl text-sm leading-7 text-zinc-600">
            Nunca praticou tiro com arco? A área de contato poderá ser usada
            para orientar novos interessados sobre como conhecer a Centauro.
          </p>

          <a
            href="#contato"
            className="shrink-0 border border-black/25 px-6 py-3
              text-[10px] font-black uppercase tracking-[0.2em]
              transition-all duration-300
              hover:border-[#a47d35]
              hover:bg-[#a47d35]
              hover:text-white"
          >
            Quero conhecer
          </a>
        </div>
      </div>
    </section>
  );
}