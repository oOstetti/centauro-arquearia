
"use client";

import { useEffect, useRef } from "react";

const AVISO = {
  ativo: true,
  id: "centauro-experimental-2026",
  expiraEm: "2027-01-01T00:00:00-03:00",
};

export default function AvisoModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !AVISO.ativo) return;

    const expirado =
      Date.now() >= new Date(AVISO.expiraEm).getTime();

    if (expirado) return;

    function registrarFechamento() {
    if (dialogRef.current?.open) return;

    document.body.style.overflow = "";
    }

    if (!dialog.open) dialog.showModal();

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowAnterior;

      if (dialog.open) dialog.close();
    };
  }, []);

  function fechar() {
    dialogRef.current?.close();
  }

  function registrarFechamento() {
    sessionStorage.setItem(AVISO.id, "true");
    document.body.style.overflow = "";
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="titulo-aviso"
      onClose={registrarFechamento}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          fechar();
        }
      }}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-2rem)] max-w-lg
        max-h-[90dvh] overflow-y-auto
        border border-[#c09a4b]/40
        bg-[#24231f] p-0 text-white
        shadow-2xl
        backdrop:bg-black/75
        backdrop:backdrop-blur-sm
      "
    >
      <div className="relative p-7 text-center md:p-10">

        {/* Botão de fechar */}
        <button
          type="button"
          onClick={fechar}
          aria-label="Fechar comunicado"
          className="
            absolute right-4 top-3
            cursor-pointer text-2xl
            text-zinc-400 transition
            hover:text-[#c09a4b]
          "
        >
          ×
        </button>

        {/* Identificação */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-[#c09a4b]" />

          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#c09a4b]">
            Comunicado oficial
          </span>
        </div>

        {/* Alvo decorativo */}
        <div
          aria-hidden="true"
          className="
            relative mx-auto mb-6 h-20 w-20
            rounded-full border border-[#c09a4b]/50
          "
        >
          <div className="absolute inset-[10px] rounded-full border border-[#c09a4b]/50" />
          <div className="absolute inset-[20px] rounded-full border border-[#c09a4b]/70" />
          <div className="absolute inset-[30px] rounded-full bg-[#c09a4b]" />
        </div>

        {/* Título */}
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#c09a4b]">
          Encerramento da temporada
        </p>

        <h2
          id="titulo-aviso"
          className="text-3xl font-black uppercase leading-tight tracking-tight md:text-4xl"
        >
          Aulas experimentais

          <span className="mt-2 block text-[#c09a4b]">
            Encerradas em 2026
          </span>
        </h2>

        <div className="mx-auto my-6 h-px w-12 bg-[#c09a4b]/70" />

        {/* Mensagem */}
        <p className="text-sm leading-7 text-zinc-300">
          Informamos que os agendamentos de aulas
          experimentais para 2026 estão encerrados.
        </p>

        <p className="mt-4 text-sm leading-7 text-zinc-300">
          Agradecemos pelo interesse em conhecer
          a Centauro Arquearia.
        </p>

        <p className="mt-6 text-sm font-black uppercase tracking-[0.15em]">
          Nos vemos em Fevereiro 2027!
        </p>

        {/* Botão principal */}
        <button
          type="button"
          autoFocus
          onClick={fechar}
          className="
            mt-8 w-full cursor-pointer
            bg-[#c09a4b] px-5 py-4
            text-[11px] font-black uppercase
            tracking-[0.2em] text-[#181818]
            transition-all duration-300
            hover:bg-[#d4af60]
          "
        >
          Continuar navegando
        </button>
      </div>
    </dialog>
  );
}
