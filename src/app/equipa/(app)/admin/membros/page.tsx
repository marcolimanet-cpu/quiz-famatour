import type { Metadata } from "next";
import { Aviso, botaoAdmin, campoAdmin, CabecalhoAdmin, SemBaseDeDados } from "@/components/equipa/AdminUI";
import { obterConteudo } from "@/lib/equipa/dados";
import { exigirAdmin } from "@/lib/equipa/sessao";
import { supabaseServidor } from "@/lib/supabase/server";
import { guardarMembro } from "../acoes";

export const metadata: Metadata = { title: "Administração · Membros" };

function FormMembro({
  m,
  fichas,
  emUso,
}: {
  m?: { email: string; nome: string; pessoa_slug: string | null; admin: boolean; ativo: boolean };
  fichas: { slug: string; nome: string }[];
  emUso: Set<string | null>;
}) {
  return (
    <form action={guardarMembro} className="grid gap-3 sm:grid-cols-6 sm:items-end">
      <div className="sm:col-span-2">
        <label className="mb-1 block text-xs font-semibold text-azul-900">Email</label>
        {m ? (
          <>
            <input type="hidden" name="email" value={m.email} />
            <p className="flex h-11 items-center break-all text-[15px] text-azul-950">{m.email}</p>
          </>
        ) : (
          <input
            name="email"
            type="email"
            required
            placeholder="nome@famatour.pt"
            className={campoAdmin}
          />
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-xs font-semibold text-azul-900">Nome</label>
        <input name="nome" required defaultValue={m?.nome} className={campoAdmin} />
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-xs font-semibold text-azul-900">Ficha no organograma</label>
        <select name="pessoa_slug" defaultValue={m?.pessoa_slug ?? ""} className={campoAdmin}>
          <option value="">Sem ficha</option>
          {fichas.map((f) => (
            <option
              key={f.slug}
              value={f.slug}
              disabled={emUso.has(f.slug) && f.slug !== m?.pessoa_slug}
            >
              {f.nome}
              {emUso.has(f.slug) && f.slug !== m?.pessoa_slug ? " (já atribuída)" : ""}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-5 sm:col-span-4">
        <label className="flex items-center gap-2 text-sm font-semibold text-azul-900">
          <input
            type="checkbox"
            name="admin"
            defaultChecked={m?.admin ?? false}
            className="h-5 w-5 accent-azul-900"
          />
          Administrador
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-azul-900">
          <input
            type="checkbox"
            name="ativo"
            defaultChecked={m?.ativo ?? true}
            className="h-5 w-5 accent-azul-900"
          />
          Ativo
        </label>
      </div>
      <div className="sm:col-span-2 sm:text-right">
        <button type="submit" className={botaoAdmin}>
          {m ? "Guardar" : "Adicionar membro"}
        </button>
      </div>
    </form>
  );
}

export default async function Membros({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; erro?: string }>;
}) {
  const eu = await exigirAdmin();
  const { ok, erro } = await searchParams;
  const c = await obterConteudo();

  const { data, error } = await supabaseServidor()
    .from("equipa_membros")
    .select("email, nome, pessoa_slug, admin, ativo")
    .order("nome");
  if (error) throw error;
  const membros = data ?? [];

  const fichas = c.pessoas.map((p) => ({ slug: p.slug, nome: p.nome }));
  const emUso = new Set(membros.map((m) => m.pessoa_slug).filter(Boolean));

  return (
    <>
      <CabecalhoAdmin
        ativa="/equipa/admin/membros"
        titulo="Membros"
        subtitulo="Quem pode entrar. Só os emails desta lista têm acesso."
      />
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <Aviso ok={ok} erro={erro} />
        {c.origem !== "base-de-dados" ? <SemBaseDeDados /> : null}

        <section aria-labelledby="novo" className="rounded-2xl bg-white p-5 ring-1 ring-azul-100 sm:p-6">
          <h2 id="novo" className="font-display text-xl font-semibold text-azul-950">
            Adicionar membro
          </h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">
            Só emails @famatour.pt. Quem sai da equipa desativa-se (não se apaga), para o registo de
            leituras se manter.
          </p>
          <FormMembro fichas={fichas} emUso={emUso} />
        </section>

        <h2 className="mb-4 mt-12 font-display text-xl font-semibold text-azul-950">
          Equipa ({membros.length})
        </h2>
        {membros.length === 0 ? (
          <p className="rounded-2xl bg-white p-5 text-slate-600 ring-1 ring-azul-100">
            Ainda não há membros.
          </p>
        ) : (
          <ul className="space-y-3">
            {membros.map((m) => (
              <li
                key={m.email}
                className={`rounded-2xl bg-white p-5 ring-1 ring-azul-100 ${m.ativo ? "" : "opacity-70"}`}
              >
                <FormMembro m={m} fichas={fichas} emUso={emUso} />
                {m.email === eu.email ? (
                  <p className="mt-2 text-xs text-slate-500">
                    És tu. Não podes retirar a tua administração nem desativar-te.
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
