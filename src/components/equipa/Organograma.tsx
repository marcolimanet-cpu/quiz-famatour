"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pessoaPorSlug } from "@/lib/equipa/ajudas";
import { retirarValidacao, validarFicha } from "@/app/equipa/(app)/acoes";
import type { Pessoa } from "@/lib/equipa/conteudo";
import type { Registo } from "@/lib/equipa/registo";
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
  validada,
  aoAbrir,
}: {
  p: Pessoa;
  ativo: boolean;
  validada: boolean;
  aoAbrir: (slug: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => aoAbrir(p.slug)}
      aria-haspopup="dialog"
      aria-label={`${p.nome}, ${p.cargo}. ${validada ? "Ficha validada." : "Ficha por validar."} Abrir ficha`}
      className={`relative inline-flex w-full items-center gap-3 rounded-2xl border bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500 md:w-44 md:flex-col md:text-center ${
        ativo ? "border-dourado-500 ring-2 ring-dourado-400/50" : "border-azul-100"
      }`}
    >
      {validada ? (
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white ring-2 ring-white"
        >
          <Icone nome="visto" className="h-3.5 w-3.5" />
        </span>
      ) : null}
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
  validacoes,
  aberto,
  aoAbrir,
}: {
  slug: string;
  pessoas: Pessoa[];
  validacoes: Registo["validacoes"];
  aberto: string | null;
  aoAbrir: (slug: string) => void;
}) {
  const p = pessoaPorSlug(pessoas, slug);
  return (
    <li>
      <CartaoPessoa
        p={p}
        ativo={aberto === p.slug}
        validada={Boolean(validacoes[p.slug])}
        aoAbrir={aoAbrir}
      />
      {p.equipa.length > 0 ? (
        <ul>
          {p.equipa.map((filho) => (
            <No
              key={filho}
              slug={filho}
              pessoas={pessoas}
              validacoes={validacoes}
              aberto={aberto}
              aoAbrir={aoAbrir}
            />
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

function BlocoValidacao({
  p,
  validacao,
  souEu,
}: {
  p: Pessoa;
  validacao: Registo["validacoes"][string] | undefined;
  souEu: boolean;
}) {
  const [aGravar, gravar] = useTransition();
  const [erro, setErro] = useState<string | null>(null);
  const correr = (acao: (slug: string) => Promise<{ ok: boolean; erro?: string }>) =>
    gravar(async () => {
      const r = await acao(p.slug);
      setErro(r.ok ? null : (r.erro ?? "Não foi possível guardar."));
    });

  if (validacao) {
    return (
      <section className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
        <p className="flex items-center gap-2 font-semibold text-emerald-900">
          <Icone nome="visto" className="h-5 w-5" />
          Ficha validada
        </p>
        <p className="mt-1 text-sm text-emerald-900/90">
          Por {validacao.por} a {validacao.em}.
        </p>
        {souEu ? (
          <button
            type="button"
            disabled={aGravar}
            onClick={() => correr(retirarValidacao)}
            className="mt-3 text-sm font-semibold text-emerald-900 underline underline-offset-4 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            {aGravar ? "A guardar…" : "Retirar validação"}
          </button>
        ) : null}
        {erro ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {erro}
          </p>
        ) : null}
      </section>
    );
  }

  if (souEu) {
    return (
      <section className="rounded-2xl bg-dourado-100 p-4 ring-1 ring-dourado-400/60">
        <p className="font-semibold text-[#5c410f]">Esta é a tua ficha.</p>
        <p className="mt-1 text-sm text-[#5c410f]">
          Se o teu cargo e a tua chefia direta estão certos, valida. Se não, fala com o Marco ou a
          Daniela antes.
        </p>
        <button
          type="button"
          disabled={aGravar}
          onClick={() => correr(validarFicha)}
          className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-azul-900 px-6 text-[15px] font-semibold text-white transition hover:bg-azul-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado-500"
        >
          <Icone nome="visto" className="h-5 w-5" />
          {aGravar ? "A guardar…" : "Valido o meu cargo e a minha chefia"}
        </button>
        {erro ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {erro}
          </p>
        ) : null}
      </section>
    );
  }

  return (
    <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
      Ainda por validar. Só {p.nome.split(" ")[0]} pode validar esta ficha.
    </p>
  );
}

function Ficha({
  p,
  validacao,
  souEu,
  registoAtivo,
  aoFechar,
}: {
  p: Pessoa;
  validacao: Registo["validacoes"][string] | undefined;
  souEu: boolean;
  registoAtivo: boolean;
  aoFechar: () => void;
}) {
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

          {registoAtivo ? <BlocoValidacao p={p} validacao={validacao} souEu={souEu} /> : null}
        </div>
      </motion.aside>
    </>
  );
}

export function Organograma({
  pessoas,
  validacoes,
  meuSlug,
  registoAtivo,
}: {
  pessoas: Pessoa[];
  validacoes: Registo["validacoes"];
  meuSlug: string | null;
  registoAtivo: boolean;
}) {
  const [aberto, setAberto] = useState<string | null>(null);
  const aoFechar = () => setAberto(null);
  const pessoa = aberto ? pessoas.find((p) => p.slug === aberto) : null;

  return (
    <div>
      {registoAtivo ? (
        <p className="mb-6 flex items-center justify-center gap-2 text-sm font-semibold text-azul-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white">
            <Icone nome="visto" className="h-3.5 w-3.5" />
          </span>
          {pessoas.filter((p) => validacoes[p.slug]).length} de {pessoas.length} fichas validadas
        </p>
      ) : null}
      <nav aria-label="Organograma da Famatour">
        <ul className={styles.arvore}>
          <No
            slug="marco"
            pessoas={pessoas}
            validacoes={validacoes}
            aberto={aberto}
            aoAbrir={setAberto}
          />
        </ul>
      </nav>

      <AnimatePresence>
        {pessoa ? (
          <Ficha
            key={pessoa.slug}
            p={pessoa}
            validacao={validacoes[pessoa.slug]}
            souEu={meuSlug === pessoa.slug}
            registoAtivo={registoAtivo}
            aoFechar={aoFechar}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
