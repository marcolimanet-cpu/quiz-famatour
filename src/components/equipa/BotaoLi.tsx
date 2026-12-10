"use client";

import { useState, useTransition } from "react";
import { marcarLido } from "@/app/equipa/(app)/acoes";
import { Icone } from "./Icone";

/** "Li e compreendi": regista que esta pessoa leu esta secção nesta versão. */
export function BotaoLi({ slug, lidoEm }: { slug: string; lidoEm?: string }) {
  const [aGravar, gravar] = useTransition();
  const [erro, setErro] = useState<string | null>(null);

  if (lidoEm) {
    return (
      <p className="mt-12 flex items-center gap-3 rounded-2xl bg-emerald-50 px-5 py-4 text-[15px] font-semibold text-emerald-900 ring-1 ring-emerald-200">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Icone nome="visto" className="h-5 w-5" />
        </span>
        Li e compreendi
        <span className="font-normal text-emerald-800">· {lidoEm}</span>
      </p>
    );
  }

  return (
    <div className="mt-12 rounded-2xl bg-white p-5 ring-1 ring-azul-100 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <p className="text-[15px] text-slate-700">
        <strong className="text-azul-950">Chegaste ao fim desta secção.</strong> Fica registado que
        leste esta secção.
      </p>
      <div className="mt-4 sm:mt-0 sm:shrink-0">
        <button
          type="button"
          disabled={aGravar}
          onClick={() =>
            gravar(async () => {
              const r = await marcarLido(slug);
              setErro(r.ok ? null : r.erro);
            })
          }
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 text-[15px] font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 sm:w-auto"
        >
          <Icone nome="visto" className="h-5 w-5" />
          {aGravar ? "A guardar…" : "Li e compreendi"}
        </button>
        {erro ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {erro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
