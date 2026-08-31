"use client";

import Image from "next/image";
import { useState } from "react";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Treinos", href: "#treinos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-[#f3f1ec]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full bg-[#1f1f1d]">
            <Image
              src="/logo/logo-centauro-transparente.png"
              alt="Símbolo da Centauro Arquearia"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>

          <div className="leading-none">
            <span className="block text-sm font-black tracking-[0.28em] text-[#181818]">
              CENTAURO
            </span>
            <span className="mt-1 block text-[9px] tracking-[0.45em] text-zinc-500">
              ARQUEARIA
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-600 transition hover:text-[#a47d35]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/cadastro"
          className="hidden border border-black/25 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] transition hover:border-[#a47d35] hover:bg-[#a47d35] hover:text-white md:block"
        >
          Cadastro do aluno
        </a>

        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-black/20 lg:hidden"
        >
          <span className="h-px w-5 bg-black" />
          <span className="h-px w-5 bg-black" />
          <span className="h-px w-5 bg-black" />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-black/10 bg-[#f3f1ec] px-5 py-6 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/cadastro"
              className="mt-2 border border-[#a47d35]/70 px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.18em] text-[#8a682d]"
            >
              Cadastro do aluno
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
