"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { sair } from "@/app/equipa/entrar/acoes";
import type { Seccao, Versao } from "@/lib/equipa/conteudo";
import { Icone } from "./Icone";

export interface UtilizadorNav {
  nome: string;
  admin: boolean;
}

function ativa(pathname: string, href: string) {
  return href === "/equipa" ? pathname === "/equipa" : pathname.startsWith(href);
}

function ListaLinks({
  seccoes,
  lidas,
  admin,
  aoNavegar,
}: {
  seccoes: Seccao[];
  lidas: Record<string, string>;
  admin: boolean;
  aoNavegar?: () => void;
}) {
  const pathname = usePathname();
  return (
    <ul className="space-y-1">
      {seccoes.map((s) => {
        const on = ativa(pathname, s.href);
        return (
          <li key={s.slug}>
            <Link
              href={s.href}
              onClick={aoNavegar}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition focus-visible:outline-2 focus-visible:outline-dourado-500 ${
                on
                  ? "bg-white/10 text-white"
                  : "text-azul-100 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  on ? "bg-dourado-500 text-azul-950" : "bg-white/5 text-dourado-400"
                }`}
              >
                <Icone nome={s.icone} className="h-[18px] w-[18px]" />
              </span>
              <span className="flex-1">{s.curto}</span>
              {lidas[s.slug] ? (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <Icone nome="visto" className="h-3.5 w-3.5" />
                  <span className="sr-only">Lido</span>
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
      {admin ? (
        <li className="mt-3 border-t border-white/10 pt-3">
          <Link
            href="/equipa/admin"
            onClick={aoNavegar}
            aria-current={ativa(pathname, "/equipa/admin") ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition focus-visible:outline-2 focus-visible:outline-dourado-500 ${
              ativa(pathname, "/equipa/admin")
                ? "bg-white/10 text-white"
                : "text-azul-100 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-dourado-400">
              <Icone nome="cadeado" className="h-[18px] w-[18px]" />
            </span>
            Administração
          </Link>
        </li>
      ) : null}
    </ul>
  );
}

function Rodape({ versao, utilizador }: { versao: Versao; utilizador: UtilizadorNav }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-dourado-500 font-display text-sm font-semibold text-azul-950"
        >
          {utilizador.nome.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">
          {utilizador.nome}
        </span>
        <form action={sair}>
          <button
            type="submit"
            className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-dourado-500"
          >
            Sair
          </button>
        </form>
      </div>
      <p className="text-xs leading-relaxed text-azul-100/70">
        Documento interno · {versao.rotulo} · {versao.dataRotulo}
      </p>
    </div>
  );
}

export function Navegacao({
  seccoes,
  versao,
  utilizador,
  lidas,
}: {
  seccoes: Seccao[];
  versao: Versao;
  utilizador: UtilizadorNav;
  lidas: Record<string, string>;
}) {
  const [aberto, setAberto] = useState(false);

  // O menu fecha ao tocar num link (aoNavegar) e com a tecla Esc.
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  return (
    <>
      {/* Desktop: barra lateral fixa */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-azul-950 px-5 py-7 lg:flex">
        <Link href="/equipa" aria-label="Famatour, início da plataforma da equipa">
          <BrandLogo variante="branco" className="h-7 w-auto" />
        </Link>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
          Plataforma da equipa
        </p>
        <nav aria-label="Secções" className="mt-8 flex-1 overflow-y-auto">
          <ListaLinks seccoes={seccoes} lidas={lidas} admin={utilizador.admin} />
        </nav>
        <Rodape versao={versao} utilizador={utilizador} />
      </aside>

      {/* Telemóvel e tablet: barra superior + menu em ecrã inteiro */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-azul-950 px-5 py-3 lg:hidden">
        <Link href="/equipa" aria-label="Famatour, início da plataforma da equipa">
          <BrandLogo variante="branco" className="h-6 w-auto" />
        </Link>
        <button
          type="button"
          onClick={() => setAberto(true)}
          aria-expanded={aberto}
          aria-controls="menu-equipa"
          className="flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-dourado-500"
        >
          <Icone nome="menu" className="h-5 w-5" />
          Menu
        </button>
      </div>

      <AnimatePresence>
        {aberto ? (
          <motion.div
            id="menu-equipa"
            role="dialog"
            aria-modal="true"
            aria-label="Menu da plataforma"
            className="fixed inset-0 z-40 flex flex-col bg-azul-950 px-5 py-4 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between py-0">
              <BrandLogo variante="branco" className="h-6 w-auto" />
              <button
                type="button"
                onClick={() => setAberto(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white focus-visible:outline-2 focus-visible:outline-dourado-500"
                aria-label="Fechar menu"
              >
                <Icone nome="fechar" className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Secções" className="mt-8 flex-1 overflow-y-auto">
              <ListaLinks
                seccoes={seccoes}
                lidas={lidas}
                admin={utilizador.admin}
                aoNavegar={() => setAberto(false)}
              />
            </nav>
            <Rodape versao={versao} utilizador={utilizador} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
