"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pessoaPorSlug } from "@/lib/equipa/ajudas";
import type { Cenario, Passo, Pessoa } from "@/lib/equipa/conteudo";
import { Icone } from "./Icone";

const ESTILO_PASSO: Record<Passo["tipo"], { cartao: string; etiqueta: string; rotulo: string }> = {
  acao: {
    cartao: "border-azul-100 bg-white",
    etiqueta: "bg-azul-100 text-azul-800",
    rotulo: "Faz",
  },
  pergunta: {
    cartao: "border-dourado-400 bg-dourado-100/60",
    etiqueta: "bg-dourado-500 text-azul-950",
    rotulo: "Pergunta",
  },
  decisao: {
    cartao: "border-emerald-200 bg-emerald-50",
    etiqueta: "bg-emerald-600 text-white",
    rotulo: "Decide",
  },
};

function CartaoPasso({ p, pessoas, indice }: { p: Passo; pessoas: Pessoa[]; indice: number }) {
  const pessoa = pessoaPorSlug(pessoas, p.pessoa);
  const e = ESTILO_PASSO[p.tipo];
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: indice * 0.08, duration: 0.3 }}
      className="relative"
    >
      {indice > 0 ? (
        <div className="flex flex-col items-center py-2" aria-hidden="true">
          <Icone nome="seta-baixo" className="h-6 w-6 text-dourado-500" />
        </div>
      ) : null}
      {p.ramo ? (
        <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wide text-[#7a5614]">
          {p.ramo}
        </p>
      ) : null}
      <div className={`flex items-start gap-4 rounded-2xl border p-4 ${e.cartao}`}>
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-azul-700 to-azul-950 font-display text-sm font-semibold text-white ring-2 ring-dourado-400/70"
        >
          {pessoa.iniciais}
        </span>
        <div>
          <p className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-azul-950">{pessoa.nome}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${e.etiqueta}`}>
              {e.rotulo}
            </span>
          </p>
          <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{p.texto}</p>
        </div>
      </div>
    </motion.li>
  );
}

export function Cenarios({ cenarios, pessoas }: { cenarios: Cenario[]; pessoas: Pessoa[] }) {
  const [ativo, setAtivo] = useState(cenarios[0]?.slug);
  const c = cenarios.find((x) => x.slug === ativo) ?? cenarios[0];
  if (!c) return null;

  return (
    <div>
      <div role="tablist" aria-label="Situações" className="grid gap-3 sm:grid-cols-3">
        {cenarios.map((x) => {
          const on = x.slug === ativo;
          return (
            <button
              key={x.slug}
              role="tab"
              id={`tab-${x.slug}`}
              aria-selected={on}
              aria-controls="painel-cenario"
              type="button"
              onClick={() => setAtivo(x.slug)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500 ${
                on
                  ? "border-azul-900 bg-azul-900 text-white shadow-lg shadow-azul-900/20"
                  : "border-azul-100 bg-white text-azul-950 hover:border-azul-600"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  on ? "bg-dourado-500 text-azul-950" : "bg-azul-50 text-azul-700"
                }`}
              >
                <Icone nome={x.icone} className="h-5 w-5" />
              </span>
              <span className="text-[15px] font-semibold leading-snug">{x.titulo}</span>
            </button>
          );
        })}
      </div>

      <div
        id="painel-cenario"
        role="tabpanel"
        aria-labelledby={`tab-${c.slug}`}
        className="mt-8 rounded-3xl bg-azul-50 p-5 sm:p-8"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={c.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-azul-700">
              A situação
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-azul-950">{c.situacao}</p>

            <ol className="mx-auto mt-7 max-w-xl">
              {c.passos.map((p, i) => (
                <CartaoPasso key={`${c.slug}-${i}`} p={p} pessoas={pessoas} indice={i} />
              ))}
            </ol>

            <p className="mx-auto mt-8 max-w-xl rounded-2xl bg-azul-900 px-5 py-4 text-center text-[15px] font-medium leading-relaxed text-white">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
                Em resumo
              </span>
              {c.resumo}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
