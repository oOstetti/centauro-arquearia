export default function Sobre() {
  const pilares = [
    { numero: "01", titulo: "Técnica", texto: "Fundamentos bem construídos para evoluir a cada treino." },
    { numero: "02", titulo: "Concentração", texto: "Controle, consistência e atenção em cada disparo." },
    { numero: "03", titulo: "Evolução", texto: "Aprendizado contínuo dentro e fora da linha de tiro." },
  ];

  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-b border-black/10 bg-white px-5 py-24 md:px-8 md:py-32"
    >
      <div className="absolute -left-44 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-black/[0.05]" />
      <div className="absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full border border-[#a47d35]/10" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#a47d35]">
            01
          </span>
          <span className="h-px w-12 bg-[#a47d35]/70" />
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-600 md:text-xs">
            Sobre a Centauro
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <div>
            <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Mais que
              <span className="block text-transparent [-webkit-text-stroke:1px_rgba(24,24,24,0.5)]">
                acertar o alvo.
              </span>
            </h2>

            <div className="mt-10 max-w-2xl border-l border-[#a47d35]/60 pl-6">
              <p className="text-base leading-8 text-zinc-600 md:text-lg">
                A Centauro Arquearia é um espaço dedicado à prática do tiro com
                arco, reunindo aprendizado, treinamento e convivência entre
                arqueiros.
              </p>

              <p className="mt-5 text-sm leading-7 text-zinc-600 md:text-base">
                Do primeiro contato com o esporte ao aperfeiçoamento da técnica,
                a proposta é criar um ambiente onde cada arqueiro possa
                desenvolver consistência e evoluir no próprio ritmo.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            {pilares.map((pilar) => (
              <div
                key={pilar.numero}
                className="group grid grid-cols-[52px_1fr] border-t border-black/10 py-7 last:border-b"
              >
                <span className="pt-1 text-xs font-bold text-[#a47d35]">
                  {pilar.numero}
                </span>

                <div>
                  <h3 className="text-xl font-black uppercase tracking-[0.08em] transition group-hover:translate-x-1 md:text-2xl">
                    {pilar.titulo}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600">
                    {pilar.texto}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex items-center gap-5">
          <div className="relative h-12 w-12 rounded-full border border-black/15">
            <div className="absolute inset-[10px] rounded-full border border-[#a47d35]/50" />
            <div className="absolute inset-[21px] rounded-full bg-[#a47d35]" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-600">
            Técnica • Consistência • Comunidade
          </span>
        </div>
      </div>
    </section>
  );
}
