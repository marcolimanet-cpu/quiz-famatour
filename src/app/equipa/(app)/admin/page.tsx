import type { Metadata } from "next";
import { CabecalhoAdmin, SemBaseDeDados } from "@/components/equipa/AdminUI";
import { Icone } from "@/components/equipa/Icone";
import { formatarData } from "@/lib/equipa/ajudas";
import { obterConteudo } from "@/lib/equipa/dados";
import { exigirAdmin } from "@/lib/equipa/sessao";
import { supabaseServidor } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Administração · Participação" };

export default async function Participacao() {
  await exigirAdmin();
  const c = await obterConteudo();
  const versaoId = c.versao.id;

  const cabecalho = (
    <CabecalhoAdmin
      ativa="/equipa/admin"
      titulo="Quem já leu e validou"
      subtitulo={`Versão ${c.versao.rotulo}. Cada pessoa lê as secções e valida a sua ficha.`}
    />
  );
  if (c.origem !== "base-de-dados" || !versaoId) {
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
  const [membros, leituras, validacoes] = await Promise.all([
    sb.from("equipa_membros").select("email, nome, pessoa_slug, ativo").order("nome"),
    sb.from("equipa_leituras").select("seccao_slug, email, lido_em").eq("versao_id", versaoId),
    sb.from("equipa_validacoes").select("pessoa_slug, email, validado_em").eq("versao_id", versaoId),
  ]);
  for (const r of [membros, leituras, validacoes]) if (r.error) throw r.error;

  const seccoes = c.seccoes.filter((s) => s.slug !== "inicio");
  const lido = new Map((leituras.data ?? []).map((l) => [`${l.email}|${l.seccao_slug}`, l.lido_em]));
  const validada = new Map((validacoes.data ?? []).map((v) => [v.pessoa_slug, v]));
  const ativos = (membros.data ?? []).filter((m) => m.ativo);
  const completos = ativos.filter((m) => seccoes.every((s) => lido.has(`${m.email}|${s.slug}`))).length;
  const comFicha = ativos.filter((m) => m.pessoa_slug);
  const fichasOk = comFicha.filter((m) => validada.has(m.pessoa_slug!)).length;

  return (
    <>
      {cabecalho}
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        {ativos.length === 0 ? (
          <p className="rounded-2xl bg-dourado-100 p-6 text-[#5c410f]">
            Ainda não há membros. Adiciona a equipa no separador <strong>Membros</strong>.
          </p>
        ) : (
          <>
            <ul className="grid gap-3 sm:grid-cols-2">
              <li className="rounded-2xl bg-white p-5 ring-1 ring-azul-100">
                <p className="font-display text-4xl font-semibold text-azul-950">
                  {completos}
                  <span className="text-xl text-slate-500"> de {ativos.length}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">leram todas as secções</p>
              </li>
              <li className="rounded-2xl bg-white p-5 ring-1 ring-azul-100">
                <p className="font-display text-4xl font-semibold text-azul-950">
                  {fichasOk}
                  <span className="text-xl text-slate-500"> de {comFicha.length}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">fichas validadas</p>
              </li>
            </ul>

            <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-azul-100">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <caption className="sr-only">Leituras e validações por membro</caption>
                <thead>
                  <tr className="border-b border-azul-100 bg-azul-50 text-azul-900">
                    <th scope="col" className="sticky left-0 bg-azul-50 px-4 py-3 font-semibold">
                      Membro
                    </th>
                    {seccoes.map((s) => (
                      <th key={s.slug} scope="col" className="px-2 py-3 text-center font-semibold">
                        {s.curto}
                      </th>
                    ))}
                    <th scope="col" className="px-3 py-3 text-center font-semibold">
                      Ficha
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ativos.map((m) => {
                    const v = m.pessoa_slug ? validada.get(m.pessoa_slug) : undefined;
                    return (
                      <tr key={m.email} className="border-b border-azul-100 last:border-0">
                        <th
                          scope="row"
                          className="sticky left-0 bg-white px-4 py-3 font-semibold text-azul-950"
                        >
                          {m.nome}
                        </th>
                        {seccoes.map((s) => {
                          const em = lido.get(`${m.email}|${s.slug}`);
                          return (
                            <td key={s.slug} className="px-2 py-3 text-center">
                              {em ? (
                                <span
                                  title={`Leu a ${formatarData(em)}`}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-800"
                                >
                                  <Icone nome="visto" className="h-4 w-4" />
                                  <span className="sr-only">Leu a {formatarData(em)}</span>
                                </span>
                              ) : (
                                <span className="text-slate-400">
                                  –<span className="sr-only">Ainda não leu</span>
                                </span>
                              )}
                            </td>
                          );
                        })}
                        <td className="px-3 py-3 text-center">
                          {!m.pessoa_slug ? (
                            <span className="text-slate-400" title="Sem ficha">
                              n/a
                            </span>
                          ) : v ? (
                            <span
                              title={`Validada a ${formatarData(v.validado_em)}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white"
                            >
                              <Icone nome="visto" className="h-4 w-4" />
                              <span className="sr-only">Validada a {formatarData(v.validado_em)}</span>
                            </span>
                          ) : (
                            <span className="text-slate-400">
                              –<span className="sr-only">Por validar</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </>
  );
}
