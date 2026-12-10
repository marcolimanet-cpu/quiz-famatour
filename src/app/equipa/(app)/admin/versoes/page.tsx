import type { Metadata } from "next";
import { Aviso, botaoAdmin, campoAdmin, CabecalhoAdmin, SemBaseDeDados } from "@/components/equipa/AdminUI";
import { formatarData } from "@/lib/equipa/ajudas";
import { obterConteudo } from "@/lib/equipa/dados";
import { exigirAdmin } from "@/lib/equipa/sessao";
import { supabaseServidor } from "@/lib/supabase/server";
import { publicarVersao } from "../acoes";

export const metadata: Metadata = { title: "Administração · Versões" };

const ROTULOS_ACAO: Record<string, string> = {
  guardar_membro: "Membro guardado",
  estado_seccao: "Estado de secção",
  limite: "Limite de decisão",
  pendente: "Pendente",
  bloco_json: "Conteúdo editado",
  publicar_versao: "Versão publicada",
};

export default async function Versoes({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; erro?: string }>;
}) {
  await exigirAdmin();
  const { ok, erro } = await searchParams;
  const c = await obterConteudo();

  const cabecalho = (
    <CabecalhoAdmin
      ativa="/equipa/admin/versoes"
      titulo="Versões"
      subtitulo="Quando o modelo muda a sério, publica uma versão nova. A equipa volta a ler e a validar."
    />
  );
  if (c.origem !== "base-de-dados") {
    return (
      <>
        {cabecalho}
        <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
          <SemBaseDeDados />
        </div>
      </>
    );
  }

  const sb = supabaseServidor();
  const [versoes, leituras, validacoes, historico] = await Promise.all([
    sb.from("equipa_versoes").select("id, rotulo, data_rotulo, notas, ativa, criada_em").order("criada_em", { ascending: false }),
    sb.from("equipa_leituras").select("versao_id"),
    sb.from("equipa_validacoes").select("versao_id"),
    sb.from("equipa_historico").select("id, em, email, acao, detalhe").order("id", { ascending: false }).limit(40),
  ]);
  for (const r of [versoes, leituras, validacoes, historico]) if (r.error) throw r.error;

  const contar = (linhas: { versao_id: string }[] | null, id: string) =>
    (linhas ?? []).filter((l) => l.versao_id === id).length;
  const titulo = "font-display text-2xl font-semibold text-azul-950";

  return (
    <>
      {cabecalho}
      <div className="mx-auto max-w-5xl space-y-14 px-5 py-10 sm:px-8 sm:py-14">
        <Aviso ok={ok} erro={erro} />

        <section aria-labelledby="publicar" className="rounded-2xl bg-white p-5 ring-1 ring-azul-100 sm:p-6">
          <h2 id="publicar" className={titulo}>
            Publicar nova versão
          </h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">
            Copia o conteúdo atual ({c.versao.rotulo}) para uma versão nova e torna-a a ativa. A
            anterior fica guardada. <strong>Todas as leituras e validações recomeçam</strong>, porque
            pertencem a uma versão. Para corrigir um erro de escrita, edita o conteúdo sem publicar.
          </p>
          <form action={publicarVersao} className="grid gap-3 sm:grid-cols-6">
            <div className="sm:col-span-2">
              <label htmlFor="rotulo" className="mb-1 block text-xs font-semibold text-azul-900">
                Nome da versão
              </label>
              <input id="rotulo" name="rotulo" required placeholder="v2" className={campoAdmin} />
            </div>
            <div className="sm:col-span-4">
              <label htmlFor="data_rotulo" className="mb-1 block text-xs font-semibold text-azul-900">
                Data a mostrar
              </label>
              <input id="data_rotulo" name="data_rotulo" required placeholder="janeiro de 2027" className={campoAdmin} />
            </div>
            <div className="sm:col-span-6">
              <label htmlFor="notas" className="mb-1 block text-xs font-semibold text-azul-900">
                O que mudou
              </label>
              <textarea
                id="notas"
                name="notas"
                required
                rows={3}
                placeholder="Ex.: Aprovados os limites de desconto. A Constança passa a reportar à Rafaela."
                className="w-full rounded-xl border border-azul-100 bg-white p-3 text-[15px] focus-visible:border-azul-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500"
              />
            </div>
            <div className="sm:col-span-6">
              <button type="submit" className={botaoAdmin}>
                Publicar versão
              </button>
            </div>
          </form>
        </section>

        <section aria-labelledby="historico-versoes">
          <h2 id="historico-versoes" className={`${titulo} mb-4`}>
            Histórico de versões
          </h2>
          <ul className="space-y-3">
            {(versoes.data ?? []).map((v) => (
              <li
                key={v.id}
                className={`rounded-2xl bg-white p-5 ring-1 ${v.ativa ? "ring-2 ring-emerald-500" : "ring-azul-100"}`}
              >
                <p className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-xl font-semibold text-azul-950">{v.rotulo}</span>
                  <span className="text-sm text-slate-600">· {v.data_rotulo}</span>
                  {v.ativa ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-300">
                      Ativa
                    </span>
                  ) : null}
                </p>
                {v.notas ? <p className="mt-1 text-[15px] text-slate-700">{v.notas}</p> : null}
                <p className="mt-2 text-sm text-slate-600">
                  Criada a {formatarData(v.criada_em)} · {contar(leituras.data, v.id)} leituras ·{" "}
                  {contar(validacoes.data, v.id)} fichas validadas
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="alteracoes">
          <h2 id="alteracoes" className={`${titulo} mb-4`}>
            Registo de alterações
          </h2>
          {(historico.data ?? []).length === 0 ? (
            <p className="rounded-2xl bg-white p-5 text-slate-600 ring-1 ring-azul-100">
              Ainda não há alterações.
            </p>
          ) : (
            <ul className="divide-y divide-azul-100 rounded-2xl bg-white ring-1 ring-azul-100">
              {(historico.data ?? []).map((h) => (
                <li key={h.id} className="px-5 py-3 text-sm">
                  <span className="font-semibold text-azul-950">{ROTULOS_ACAO[h.acao] ?? h.acao}</span>
                  <span className="text-slate-600">
                    {" "}
                    · {h.email} · {formatarData(h.em)}
                  </span>
                  {Object.keys(h.detalhe).length ? (
                    <code className="mt-1 block break-all text-xs text-slate-500">
                      {JSON.stringify(h.detalhe)}
                    </code>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
