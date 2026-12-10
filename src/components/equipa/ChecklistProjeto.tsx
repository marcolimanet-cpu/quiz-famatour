"use client";

import { useState } from "react";
import type { FiltroProjeto } from "@/lib/equipa/conteudo";
import { Icone } from "./Icone";

/**
 * Ferramenta de pensamento: não guarda nada. Serve para a equipa testar uma
 * ideia contra os 4 pontos antes de gastar tempo nela.
 */
export function ChecklistProjeto({ filtro }: { filtro: FiltroProjeto }) {
  const [respostas, setRespostas] = useState<(boolean | null)[]>(
    filtro.perguntas.map(() => null)
  );

  const responder = (i: number, valor: boolean) =>
    setRespostas((r) => r.map((x, j) => (j === i ? (x === valor ? null : valor) : x)));

  const tudo = respostas.every((r) => r !== null);
  const sims = respostas.filter((r) => r === true).length;
  const falhas = filtro.perguntas.filter((_, i) => respostas[i] === false);

  return (
    <div className="rounded-3xl bg-azul-950 p-5 text-white sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
        Foco estratégico
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
        {filtro.titulo}
      </h3>
      <p className="mt-2 text-azul-100">Pensa numa ideia nova e responde. Não fica guardado.</p>

      <ul className="mt-6 space-y-3">
        {filtro.perguntas.map((q, i) => (
          <li
            key={q.texto}
            className="flex flex-col gap-3 rounded-2xl bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="flex items-center gap-3 text-[15px] font-medium">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-dourado-500 text-azul-950">
                <Icone nome={q.icone} className="h-5 w-5" />
              </span>
              <span>
                <span className="mr-2 text-dourado-400">{i + 1}.</span>
                {q.texto}
              </span>
            </p>
            <div role="group" aria-label={q.texto} className="flex gap-2 sm:shrink-0">
              {([true, false] as const).map((valor) => {
                const on = respostas[i] === valor;
                return (
                  <button
                    key={String(valor)}
                    type="button"
                    aria-pressed={on}
                    onClick={() => responder(i, valor)}
                    className={`h-11 min-w-20 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-400 ${
                      on
                        ? valor
                          ? "bg-emerald-500 text-white"
                          : "bg-dourado-500 text-azul-950"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {valor ? "Sim" : "Não"}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>

      <div aria-live="polite" className="mt-6 min-h-16">
        {tudo ? (
          sims === filtro.perguntas.length ? (
            <p className="flex items-center gap-3 rounded-2xl bg-emerald-500/15 px-5 py-4 font-semibold text-emerald-200">
              <Icone nome="visto" className="h-6 w-6 shrink-0" />
              Todas respondidas com “sim”. Faz sentido avançar.
            </p>
          ) : (
            <div className="rounded-2xl bg-dourado-500/15 px-5 py-4 text-dourado-100">
              <p className="font-semibold">Ainda não. Falta resolver:</p>
              <ul className="mt-1 list-inside list-disc">
                {falhas.map((f) => (
                  <li key={f.texto}>{f.texto}</li>
                ))}
              </ul>
            </div>
          )
        ) : (
          <p className="text-sm text-azul-100/80">
            {respostas.filter((r) => r !== null).length} de {filtro.perguntas.length} respondidas.
          </p>
        )}
      </div>
    </div>
  );
}
