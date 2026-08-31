export default function Sobre() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-b border-black/10 bg-[#f3f1ec] px-5 py-24 text-[#181818] md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#a47d35]">
            01
          </span>

          <span className="h-px w-12 bg-[#a47d35]/70" />

          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-600 md:text-xs">
            Sobre a Centauro
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Mais que
              <span className="block text-[#aaa69d]">
                acertar o alvo.
              </span>
            </h2>

            <div className="mt-10 h-px max-w-md bg-gradient-to-r from-[#a47d35] to-transparent" />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-zinc-700 md:text-lg">
              A Centauro Arquearia é um espaço dedicado à prática e ao
              desenvolvimento do tiro com arco.
            </p>

            <p className="mt-6 text-sm leading-7 text-zinc-600 md:text-base">
              Cada treino é uma oportunidade para desenvolver técnica,
              concentração, controle e consistência, respeitando o ritmo de
              evolução de cada arqueiro.
            </p>

            <div className="mt-10 grid grid-cols-3 border-y border-black/10">
              <Item titulo="Foco" numero="01" />
              <Item titulo="Técnica" numero="02" />
              <Item titulo="Precisão" numero="03" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Item({
  titulo,
  numero,
}: {
  titulo: string;
  numero: string;
}) {
  return (
    <div className="border-r border-black/10 py-6 last:border-r-0">
      <span className="text-[8px] font-black text-[#a47d35]">
        {numero}
      </span>

      <p className="mt-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#181818] md:text-xs">
        {titulo}
      </p>
    </div>
  );
}