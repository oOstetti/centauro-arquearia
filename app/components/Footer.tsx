const whatsapp = "554498306782";

export default function Footer() {
  return (
    <footer className="bg-[#1f1f1d] px-5 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:py-20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#c09a4b]">
              Centauro Arquearia
            </p>

            <h2 className="mt-5 max-w-lg text-3xl font-black uppercase leading-tight tracking-[-0.03em] md:text-4xl">
              Foco. Técnica.
              <span className="block text-zinc-500">Precisão.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400">
              Um espaço dedicado ao aprendizado, à prática e à evolução no tiro
              com arco.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[9px] font-black uppercase tracking-[0.28em] text-zinc-500">
              Navegação
            </p>

            <div className="flex flex-col items-start gap-3">
              <a href="#sobre" className="text-sm text-zinc-300 transition hover:text-[#c09a4b]">
                Sobre
              </a>
              <a href="#treinos" className="text-sm text-zinc-300 transition hover:text-[#c09a4b]">
                Treinos
              </a>
              <a href="#galeria" className="text-sm text-zinc-300 transition hover:text-[#c09a4b]">
                Galeria
              </a>
              <a href="#contato" className="text-sm text-zinc-300 transition hover:text-[#c09a4b]">
                Contato
              </a>
              <a href="/cadastro" className="text-sm text-zinc-300 transition hover:text-[#c09a4b]">
                Cadastro do aluno
              </a>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[9px] font-black uppercase tracking-[0.28em] text-zinc-500">
              Fale conosco
            </p>

            <div className="flex flex-col items-start gap-3">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-zinc-300 transition hover:text-[#c09a4b]"
              >
                +55 44 9830-6782
              </a>

              <a
                href="https://www.instagram.com/arcoflecha_centauro/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-zinc-300 transition hover:text-[#c09a4b]"
              >
                @arcoflecha_centauro
              </a>

              <a
                href="https://maps.app.goo.gl/zu5r8e5iLBxi1yUe6"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-zinc-300 transition hover:text-[#c09a4b]"
              >
                Abrir no Google Maps ↗
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 text-[9px] uppercase tracking-[0.22em] text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Centauro Arquearia</p>
          <a href="#inicio" className="transition hover:text-[#c09a4b]">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
      <div className="mt-4 pb-4 text-center">
        <p className="text-xs text-neutral-500">
          Desenvolvido por{" "}
          <a
            href="https://www.felipeostettiferri.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors duration-300"
          >
            Felipe Ostetti Ferri ↗
          </a>
        </p>
      </div>
    </footer>
  );
}
