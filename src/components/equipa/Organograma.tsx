"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pessoaPorSlug } from "@/lib/equipa/ajudas";
import type { Pessoa } from "@/lib/equipa/conteudo";
import { Icone } from "./Icone";
import styles from "./organograma.module.css";

function Avatar({ p, grande = false }: { p: Pessoa; grande?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-azul-700 to-azul-950 font-display font-semibold text-white ring-2 ring-dourado-400/70 ${
        grande ? "h-14 w-14 text-lg" : "h-10 w-10 text-sm"
      }`}
    >
      {p.iniciais}
    </span>
  );
}

function CartaoPessoa({
  p,
  ativo,
  aoAbrir,
}: {
  p: Pessoa;
  ativo: boolean;
  aoAbrir: (slug: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => aoAbrir(p.slug)}
      aria-haspopup="dialog"
      aria-label={`${p.nome}, ${p.cargo}. Abrir ficha`}
      className={`inline-flex w-full items-center gap-3 rounded-2xl border bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500 md:w-44 md:flex-col md:text-center ${
        ativo ? "border-dourado-500 ring-2 ring-dourado-400/50" : "border-azul-100"
      }`}
    >
      <Avatar p={p} />
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold text-azul-950">{p.nome}</span>
        <span className="mt-0.5 block text-xs leading-snug text-slate-600">{p.cargo}</span>
      </span>
    </button>
  );
}

function No({
  slug,
  pessoas,
  aberto,
  aoAbrir,
}: {
  slug: string;
  pessoas: Pessoa[];
  aberto: string | null;
  aoAbrir: (slug: string) => void;
}) {
  const p = pessoaPorSlug(pessoas, slug);
  return (
    <li>
      <CartaoPessoa p={p} ativo={aberto === p.slug} aoAbrir={aoAbrir} />
      {p.equipa.length > 0 ? (
        <ul>
          {p.equipa.map((filho) => (
            <No key={filho} slug={filho} pessoas={pessoas} aberto={aberto} aoAbrir={aoAbrir} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

const LINHAS_FICHA: {
  chave: keyof Pick<Pessoa, "dirige" | "funcoes" | "podeDecidir" | "pedeAprovacao">;
  titulo: string;
  icone: Parameters<typeof Icone>[0]["nome"];
  cor: string;
}[] = [
  { chave: "dirige", titulo: "Dirige", icone: "equipa", cor: "bg-azul-100 text-azul-800" },
  { chave: "funcoes", titulo: "Funções", icone: "prancheta", cor: "bg-azul-100 text-azul-800" },
  {
    chave: "podeDecidir",
    titulo: "Pode decidir",
    icone: "visto",
    cor: "bg-emerald-100 text-emerald-800",
  },
  {
    chave: "pedeAprovacao",
    titulo: "Pede aprovação",
    icone: "seta-cima",
    cor: "bg-dourado-100 text-[#7a5614]",
  },
];

function Ficha({ p, aoFechar }: { p: Pessoa; aoFechar: () => void }) {
  const fechar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    fechar.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && aoFechar();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aoFechar]);

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-azul-950/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={aoFechar}
        aria-hidden="true"
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="ficha-titulo"
        className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white shadow-2xl md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[28rem] md:rounded-none md:rounded-l-3xl"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="sticky top-0 flex items-start gap-4 bg-azul-950 px-6 py-5 text-white">
          <Avatar p={p} grande />
          <div className="min-w-0 flex-1">
            <h2 id="ficha-titulo" className="font-display text-2xl font-semibold">
              {p.nome}
            </h2>
            <p className="mt-0.5 text-sm text-azul-100">{p.cargo}</p>
          </div>
          <button
            ref={fechar}
            type="button"
            onClick={aoFechar}
            aria-label="Fechar ficha"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 focus-visible:outline-2 focus-visible:outline-dourado-500"
          >
            <Icone nome="fechar" className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          <div className="flex items-center gap-3 rounded-xl bg-azul-50 px-4 py-3 text-sm">
            <Icone nome="organograma" className="h-5 w-5 text-azul-700" />
            <p>
              <span className="font-semibold text-azul-900">Reporta a </span>
              {p.reportaA ?? "Ninguém. É o topo da estrutura."}
            </p>
          </div>

          {LINHAS_FICHA.map((l) => (
            <section key={l.chave}>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-azul-900">
                <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${l.cor}`}>
                  <Icone nome={l.icone} className="h-4 w-4" />
                </span>
                {l.titulo}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{p[l.chave]}</p>
            </section>
          ))}
        </div>
      </motion.aside>
    </>
  );
}

export function Organograma({ pessoas }: { pessoas: Pessoa[] }) {
  const [aberto, setAberto] = useState<string | null>(null);
  const aoFechar = () => setAberto(null);
  const pessoa = aberto ? pessoas.find((p) => p.slug === aberto) : null;

  return (
    <div>
      <nav aria-label="Organograma da Famatour">
        <ul className={styles.arvore}>
          <No slug="marco" pessoas={pessoas} aberto={aberto} aoAbrir={setAberto} />
        </ul>
      </nav>

      <AnimatePresence>
        {pessoa ? <Ficha key={pessoa.slug} p={pessoa} aoFechar={aoFechar} /> : null}
      </AnimatePresence>
    </div>
  );
}
