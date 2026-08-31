import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen overflow-hidden border-b border-white/10 bg-[#24231f] pt-20"
    >
      {/* ===================================================== */}
      {/* BACKGROUND */}
      {/* ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Gradiente geral */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(192,154,75,0.09),transparent_38%)]" />

        {/* Sombra inferior */}
        <div className="absolute bottom-0 left-0 h-[45%] w-full bg-[linear-gradient(to_top,rgba(0,0,0,0.12),transparent)]" />

        {/* ================================================= */}
        {/* ALVO GRANDE - DIREITA */}
        {/* ================================================= */}

        <div className="absolute -right-[240px] top-[52%] h-[760px] w-[760px] -translate-y-1/2 rounded-full border border-white/[0.07] md:-right-[190px] lg:-right-[100px]">
          <div className="absolute inset-[85px] rounded-full border border-white/[0.06]" />

          <div className="absolute inset-[170px] rounded-full border border-white/[0.055]" />

          <div className="absolute inset-[255px] rounded-full border border-[#c09a4b]/[0.11]" />

          <div className="absolute inset-[330px] rounded-full border border-[#c09a4b]/[0.14]" />

          <div className="absolute inset-[365px] rounded-full bg-[#c09a4b]/[0.09]" />
        </div>

        {/* ================================================= */}
        {/* ALVO INFERIOR ESQUERDO */}
        {/* ================================================= */}

        <div className="absolute -bottom-[260px] -left-[250px] hidden h-[600px] w-[600px] rounded-full border border-white/[0.055] lg:block">
          <div className="absolute inset-[70px] rounded-full border border-white/[0.05]" />

          <div className="absolute inset-[140px] rounded-full border border-white/[0.045]" />

          <div className="absolute inset-[210px] rounded-full border border-[#c09a4b]/[0.09]" />

          <div className="absolute inset-[270px] rounded-full bg-[#c09a4b]/[0.055]" />
        </div>

        {/* ================================================= */}
        {/* ALVO SUPERIOR */}
        {/* ================================================= */}

        <div className="absolute -top-[170px] left-[36%] hidden h-[380px] w-[380px] rounded-full border border-white/[0.045] lg:block">
          <div className="absolute inset-[50px] rounded-full border border-white/[0.04]" />

          <div className="absolute inset-[100px] rounded-full border border-[#c09a4b]/[0.07]" />

          <div className="absolute inset-[155px] rounded-full bg-[#c09a4b]/[0.045]" />
        </div>

        {/* ================================================= */}
        {/* ALVO PEQUENO */}
        {/* ================================================= */}

        <div className="absolute bottom-[13%] right-[43%] hidden h-[170px] w-[170px] rounded-full border border-white/[0.04] xl:block">
          <div className="absolute inset-[28px] rounded-full border border-white/[0.04]" />

          <div className="absolute inset-[55px] rounded-full border border-[#c09a4b]/[0.08]" />

          <div className="absolute inset-[78px] rounded-full bg-[#c09a4b]/[0.07]" />
        </div>

        {/* ================================================= */}
        {/* FLECHA 01 - SUPERIOR */}
        {/* ================================================= */}

        <div className="hero-arrow hero-arrow-2 absolute left-0 top-[27%] hidden md:block">
          <div className="relative h-[22px] w-[350px] opacity-25 md:w-[420px]">
            {/* rastro */}
            <div className="absolute right-[50px] top-1/2 h-px w-[500px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#c09a4b]/10 to-[#c09a4b]/45" />

            {/* haste */}
            <div className="absolute left-[28px] right-[18px] top-1/2 h-px -translate-y-1/2 bg-[#c09a4b]" />

            {/* pena superior */}
            <div className="absolute left-[6px] top-[4px] h-[7px] w-[36px] -skew-x-[35deg] border-t border-[#c09a4b]" />

            {/* pena inferior */}
            <div className="absolute bottom-[4px] left-[6px] h-[7px] w-[36px] skew-x-[35deg] border-b border-[#c09a4b]" />

            {/* ponta */}
            <div className="absolute right-0 top-1/2 h-[10px] w-[10px] -translate-y-1/2 rotate-45 border-r border-t border-[#c09a4b]" />
          </div>
        </div>

        {/* ================================================= */}
        {/* FLECHA 02 - CENTRO SUPERIOR */}
        {/* ================================================= */}

        <div className="hero-arrow hero-arrow-3 absolute left-0 top-[45%] hidden lg:block">
          <div className="relative h-[24px] w-[390px] opacity-35 md:w-[460px]">
            {/* rastro */}
            <div className="absolute right-[55px] top-1/2 h-px w-[560px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#c09a4b]/15 to-[#c09a4b]/55" />

            {/* haste */}
            <div className="absolute left-[30px] right-[20px] top-1/2 h-px -translate-y-1/2 bg-[#c09a4b]" />

            {/* pena superior */}
            <div className="absolute left-[7px] top-[4px] h-[7px] w-[39px] -skew-x-[35deg] border-t border-[#c09a4b]" />

            {/* pena inferior */}
            <div className="absolute bottom-[4px] left-[7px] h-[7px] w-[39px] skew-x-[35deg] border-b border-[#c09a4b]" />

            {/* ponta */}
            <div className="absolute right-0 top-1/2 h-[11px] w-[11px] -translate-y-1/2 rotate-45 border-r border-t border-[#c09a4b]" />
          </div>
        </div>

        {/* ================================================= */}
        {/* FLECHA 03 - PRINCIPAL */}
        {/* ================================================= */}

        <div className="hero-arrow hero-arrow-gold absolute left-0 top-[64%]">
          <div className="relative h-[28px] w-[420px] opacity-50 md:w-[520px]">
            {/* rastro */}
            <div className="absolute right-[60px] top-1/2 h-px w-[650px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#c09a4b]/20 to-[#c09a4b]/70" />

            {/* haste */}
            <div className="absolute left-[32px] right-[22px] top-1/2 h-px -translate-y-1/2 bg-[#c09a4b]" />

            {/* pena superior */}
            <div className="absolute left-[8px] top-[5px] h-[8px] w-[42px] -skew-x-[35deg] border-t border-[#c09a4b]" />

            {/* pena inferior */}
            <div className="absolute bottom-[5px] left-[8px] h-[8px] w-[42px] skew-x-[35deg] border-b border-[#c09a4b]" />

            {/* ponta */}
            <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r-2 border-t-2 border-[#c09a4b]" />
          </div>
        </div>

        {/* ================================================= */}
        {/* FLECHA 04 - INFERIOR */}
        {/* ================================================= */}

        <div className="hero-arrow hero-arrow-4 absolute left-0 top-[79%] hidden md:block">
          <div className="relative h-[20px] w-[320px] opacity-20 md:w-[380px]">
            {/* rastro */}
            <div className="absolute right-[45px] top-1/2 h-px w-[480px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#c09a4b]/10 to-[#c09a4b]/40" />

            {/* haste */}
            <div className="absolute left-[26px] right-[17px] top-1/2 h-px -translate-y-1/2 bg-[#c09a4b]" />

            {/* pena superior */}
            <div className="absolute left-[5px] top-[4px] h-[6px] w-[34px] -skew-x-[35deg] border-t border-[#c09a4b]" />

            {/* pena inferior */}
            <div className="absolute bottom-[4px] left-[5px] h-[6px] w-[34px] skew-x-[35deg] border-b border-[#c09a4b]" />

            {/* ponta */}
            <div className="absolute right-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 border-r border-t border-[#c09a4b]" />
          </div>
        </div>

        {/* ================================================= */}
        {/* FLECHA 05 - MAIS DISTANTE */}
        {/* ================================================= */}

        <div className="hero-arrow hero-arrow-5 absolute left-0 top-[88%] hidden xl:block">
          <div className="relative h-[18px] w-[280px] opacity-15">
            {/* rastro */}
            <div className="absolute right-[40px] top-1/2 h-px w-[420px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#c09a4b]/10 to-[#c09a4b]/35" />

            {/* haste */}
            <div className="absolute left-[24px] right-[16px] top-1/2 h-px -translate-y-1/2 bg-[#c09a4b]" />

            {/* pena superior */}
            <div className="absolute left-[5px] top-[3px] h-[5px] w-[30px] -skew-x-[35deg] border-t border-[#c09a4b]" />

            {/* pena inferior */}
            <div className="absolute bottom-[3px] left-[5px] h-[5px] w-[30px] skew-x-[35deg] border-b border-[#c09a4b]" />

            {/* ponta */}
            <div className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-[#c09a4b]" />
          </div>
        </div>

        {/* ================================================= */}
        {/* DETALHES */}
        {/* ================================================= */}

        <div className="absolute bottom-[6%] left-[4%] hidden items-center gap-4 lg:flex">
          <span className="h-px w-8 bg-[#c09a4b]/30" />

          <span className="text-[8px] font-bold uppercase tracking-[0.45em] text-white/20">
            01 / Centauro Arquearia
          </span>
        </div>

        {/* linha vertical direita */}
        <div className="absolute right-[3%] top-[18%] hidden h-[64%] w-px bg-gradient-to-b from-transparent via-white/[0.07] to-transparent xl:block" />
      </div>

      {/* ===================================================== */}
      {/* CONTEÚDO */}
      {/* ===================================================== */}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ================================================= */}
        {/* LADO ESQUERDO */}
        {/* ================================================= */}

        <div>
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c09a4b]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-[#c09a4b] md:text-xs">
              Centro de treinamento de tiro com arco
            </p>
          </div>

          {/* TÍTULO */}
          <h1 className="text-[clamp(3.7rem,8vw,8rem)] font-black uppercase leading-[0.78] tracking-[-0.07em] text-white">
            Centauro

            <span className="mt-5 block text-[#777269]">
              Arquearia
            </span>
          </h1>

          {/* DESCRIÇÃO */}
          <div className="mt-10 max-w-xl border-l border-[#c09a4b]/70 pl-5 md:mt-12 md:pl-7">
            <p className="text-lg font-semibold uppercase tracking-[0.1em] text-white md:text-xl">
              Foco. Técnica. Precisão.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-300 md:text-base">
              Um espaço dedicado ao aprendizado, à prática e à evolução no tiro
              com arco.
            </p>
          </div>

          {/* ================================================= */}
          {/* BOTÕES */}
          {/* ================================================= */}

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#sobre"
              className="bg-[#161616] px-7 py-4 text-center text-[11px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#c09a4b]"
            >
              Conheça a Centauro
            </a>

            <a
              href="#contato"
              className="border border-white/15 px-7 py-4 text-center text-[11px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#c09a4b] hover:text-[#c09a4b]"
            >
              Quero treinar
            </a>
          </div>
        </div>

        {/* ================================================= */}
        {/* LADO DIREITO - LOGO */}
        {/* ================================================= */}

        <div className="flex items-center justify-center">
          <div className="group flex w-full max-w-[520px] flex-col items-center justify-center bg-transparent text-center">
            {/* LOGO */}
            <div className="relative aspect-square w-[82%] max-w-[430px] bg-transparent transition-transform duration-700 ease-out group-hover:scale-[1.035]">
              <Image
                src="/logo/logo-centauro-transparente.png"
                alt="Centauro Arquearia"
                fill
                priority
                sizes="(max-width: 1024px) 75vw, 430px"
                className="object-contain object-center"
              />
            </div>

            {/* NOME */}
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

      {/* ===================================================== */}
      {/* LINHA INFERIOR */}
      {/* ===================================================== */}

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c09a4b]/30 to-transparent" />
    </section>
  );
}