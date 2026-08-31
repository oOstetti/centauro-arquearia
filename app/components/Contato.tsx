const whatsapp = "554498306782";

const instagram =
  "https://www.instagram.com/arcoflecha_centauro/";

const maps =
  "https://maps.app.goo.gl/zu5r8e5iLBxi1yUe6";

export default function Contato() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden border-b border-black/10 bg-[#f3f1ec] px-5 py-24 text-[#181818] md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-4">
          <span className="text-xs font-black tracking-[0.25em] text-[#a47d35]">
            04
          </span>

          <span className="h-px w-12 bg-[#a47d35]/70" />

          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-600 md:text-xs">
            Contato
          </p>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Venha conhecer

              <span className="block text-[#aaa69d]">
                a Centauro.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-sm leading-7 text-zinc-600 md:text-base">
              Entre em contato para conhecer melhor a Centauro Arquearia,
              conversar sobre os treinos e obter mais informações.
            </p>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex bg-[#24231f] px-7 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#a47d35]"
            >
              Falar pelo WhatsApp
            </a>
          </div>

          <div className="border-y border-black/10">
            {/* WHATSAPP */}
            <ContatoItem
              numero="01"
              titulo="WhatsApp"
              texto="+55 44 9830-6782"
              href={`https://wa.me/${whatsapp}`}
            />

            {/* INSTAGRAM */}
            <ContatoItem
              numero="02"
              titulo="Instagram"
              texto="@arcoflecha_centauro"
              href={instagram}
            />

            {/* LOCALIZAÇÃO */}
            <ContatoItem
              numero="03"
              titulo="Localização"
              texto="E.M. Professor Midufo Vada"
              href={maps}
              linkTexto="Abrir no Google Maps ↗"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContatoItem({
  numero,
  titulo,
  texto,
  href,
  linkTexto,
}: {
  numero: string;
  titulo: string;
  texto: string;
  href: string;
  linkTexto?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group grid gap-4 border-b border-black/10 py-7 last:border-b-0 sm:grid-cols-[45px_1fr_auto] sm:items-center"
    >
      <span className="text-[9px] font-black text-[#a47d35]">
        {numero}
      </span>

      <div>
        <p className="text-[9px] font-black uppercase tracking-[0.22em] text-zinc-500">
          {titulo}
        </p>

        <p className="mt-2 text-sm font-semibold text-[#181818]">
          {texto}
        </p>
      </div>

      <span className="text-[9px] font-black uppercase tracking-[0.15em] text-zinc-500 transition-all duration-300 group-hover:text-[#a47d35]">
        {linkTexto ?? "Abrir ↗"}
      </span>
    </a>
  );
}