import Link from "next/link";
import { Icone } from "./Icone";

const ABAS = [
  { href: "/equipa/admin", rotulo: "Participação" },
  { href: "/equipa/admin/membros", rotulo: "Membros" },
  { href: "/equipa/admin/conteudo", rotulo: "Conteúdo" },
  { href: "/equipa/admin/versoes", rotulo: "Versões" },
] as const;

export function CabecalhoAdmin({
  ativa,
  titulo,
  subtitulo,
}: {
  ativa: (typeof ABAS)[number]["href"];
  titulo: string;
  subtitulo: string;
}) {
  return (
    <header className="bg-azul-950 text-white">
      <div className="mx-auto max-w-5xl px-5 pb-0 pt-10 sm:px-8 sm:pt-14">
        <div className="mb-5 h-1 w-10 rounded bg-dourado-400" aria-hidden="true" />
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
          <Icone nome="cadeado" className="h-4 w-4" />
          Administração
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">{titulo}</h1>
        <p className="mt-3 max-w-2xl text-base text-azul-100 sm:text-lg">{subtitulo}</p>
        <nav aria-label="Administração" className="-mx-1 mt-8 flex gap-1 overflow-x-auto">
          {ABAS.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              aria-current={a.href === ativa ? "page" : undefined}
              className={`whitespace-nowrap rounded-t-xl px-4 py-3 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-dourado-500 ${
                a.href === ativa
                  ? "bg-azul-50 text-azul-950"
                  : "text-azul-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              {a.rotulo}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

/** Mensagem de sucesso/erro vinda do redirect das ações (?ok= / ?erro=). */
export function Aviso({ ok, erro }: { ok?: string; erro?: string }) {
  if (!ok && !erro) return null;
  return (
    <p
      role={erro ? "alert" : "status"}
      className={`mb-8 rounded-2xl px-5 py-4 text-[15px] font-semibold ${
        erro ? "bg-red-50 text-red-800 ring-1 ring-red-200" : "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200"
      }`}
    >
      {erro ?? ok}
    </p>
  );
}

export const campoAdmin =
  "h-11 w-full rounded-xl border border-azul-100 bg-white px-3 text-[15px] text-azul-950 focus-visible:border-azul-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500";

export const botaoAdmin =
  "inline-flex h-11 items-center justify-center rounded-full bg-azul-900 px-5 text-sm font-semibold text-white transition hover:bg-azul-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado-500";

/** Aviso quando a base de dados ainda não tem a versão (seed por correr). */
export function SemBaseDeDados() {
  return (
    <div className="rounded-2xl bg-dourado-100 p-6 text-[#5c410f]">
      <p className="font-semibold">A base de dados ainda não tem o conteúdo.</p>
      <p className="mt-1 text-[15px]">
        Corre <code>supabase/equipa-schema.sql</code> e <code>supabase/equipa-seed.sql</code> no
        Supabase. Sem isso não há o que administrar.
      </p>
    </div>
  );
}
