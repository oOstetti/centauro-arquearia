const whatsapp = "554498306782";
const instagram = "https://www.instagram.com/arcoflecha_centauro/";
const maps = "https://maps.app.goo.gl/zu5r8e5iLBxi1yUe6";

export default function Contato() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden border-b border-black/10 bg-[#f3f1ec] px-5 py-24 md:px-8 md:py-32"
    >
      <div className="absolute -right-52 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-black/[0.05]" />
      <div className="absolute -right-28 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-[#a47d35]/10" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#a47d35]">
            04
          </span>
          <span className="h-px w-12 bg-[#a47d35]/70" />
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-600 md:text-xs">
            Contato
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Sua próxima
              <span className="block text-transparent [-webkit-text-stroke:1px_rgba(24,24,24,0.5)]">
                flecha começa aqui.
              </span>
            </h2>

            <p className="mt-9 max-w-xl text-sm leading-7 text-zinc-600 md:text-base">
              Quer conhecer a Centauro, tirar dúvidas ou saber mais sobre os
              treinos? Entre em contato diretamente pelo WhatsApp.
            </p>

            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                "Olá! Conheci a Centauro Arquearia pelo site e gostaria de saber mais sobre os treinos."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex bg-white px-7 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-black transition hover:bg-[#a47d35]"
            >
              Falar pelo WhatsApp →
            </a>
          </div>

          <div className="self-end border-t border-black/10">
            <div className="grid grid-cols-[110px_1fr] border-b border-black/10 py-7">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-600">
                WhatsApp
              </span>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold tracking-wide text-zinc-800 transition hover:text-[#a47d35] md:text-base"
              >
                +55 44 9830-6782
              </a>
            </div>

            <div className="grid grid-cols-[110px_1fr] border-b border-black/10 py-7">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-600">
                Instagram
              </span>
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold text-zinc-800 transition hover:text-[#a47d35] md:text-base"
              >
                @arcoflecha_centauro
              </a>
            </div>

            <div className="grid grid-cols-[110px_1fr] border-b border-black/10 py-7">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-600">
                Localização
              </span>
              <div>
                <p className="text-sm font-bold text-zinc-800">
                  E.M. Professor Midufo Vada
                </p>
                <a
                  href={maps}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-[10px] font-black uppercase tracking-[0.18em] text-[#a47d35] transition hover:text-[#181818]"
                >
                  Abrir no Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
