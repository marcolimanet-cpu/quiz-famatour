import Link from "next/link";
import type { Metadata } from "next";
import { Aviso, botaoAdmin, campoAdmin, CabecalhoAdmin, SemBaseDeDados } from "@/components/equipa/AdminUI";
import { EditorJson } from "@/components/equipa/EditorJson";
import { ESTADOS, CHAVES_BLOCOS, type Estado } from "@/lib/equipa/conteudo";
import { pessoaPorSlug } from "@/lib/equipa/ajudas";
import { obterConteudo } from "@/lib/equipa/dados";
import { exigirAdmin } from "@/lib/equipa/sessao";
import { definirEstadoSeccao, definirLimite, definirPendente } from "../acoes";

export const metadata: Metadata = { title: "Administração · Conteúdo" };

export default async function Conteudo({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; erro?: string; bloco?: string }>;
}) {
  await exigirAdmin();
  const { ok, erro, bloco } = await searchParams;
  const c = await obterConteudo();

  const cabecalho = (
    <CabecalhoAdmin
      ativa="/equipa/admin/conteudo"
      titulo="Conteúdo"
      subtitulo="Estados, limites de decisão e pendentes. Sem mexer em código."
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

  const chaveAtiva = (CHAVES_BLOCOS as readonly string[]).includes(bloco ?? "")
    ? (bloco as (typeof CHAVES_BLOCOS)[number])
    : "missao";
  const titulo = "font-display text-2xl font-semibold text-azul-950";

  return (
    <>
      {cabecalho}
      <div className="mx-auto max-w-5xl space-y-14 px-5 py-10 sm:px-8 sm:py-14">
        <Aviso ok={ok} erro={erro} />

        {/* Estados */}
        <section aria-labelledby="estados">
          <h2 id="estados" className={titulo}>
            Estado de cada secção
          </h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">
            Muda para “Aprovado” quando a direção validar. A data fica registada.
          </p>
          <ul className="space-y-2">
            {c.seccoes.map((s) => (
              <li key={s.slug} className="rounded-2xl bg-white p-4 ring-1 ring-azul-100">
                <form action={definirEstadoSeccao} className="flex flex-wrap items-center gap-3">
                  <input type="hidden" name="slug" value={s.slug} />
                  <span className="min-w-40 flex-1 font-semibold text-azul-950">{s.titulo}</span>
                  <select
                    name="estado"
                    defaultValue={s.estado}
                    aria-label={`Estado de ${s.titulo}`}
                    className={`${campoAdmin} w-auto`}
                  >
                    {(Object.keys(ESTADOS) as Estado[]).map((e) => (
                      <option key={e} value={e}>
                        {ESTADOS[e].rotulo}
                      </option>
                    ))}
                  </select>
                  <button type="submit" className={botaoAdmin}>
                    Guardar
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </section>

        {/* Limites */}
        <section aria-labelledby="limites">
          <h2 id="limites" className={titulo}>
            Limites de decisão
          </h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">
            Enquanto estiver vazio, a equipa vê “A definir”. Escreve o valor tal como o queres mostrar
            (por exemplo “500 € por reserva”).
          </p>
          <div className="space-y-6">
            {c.decisoes.tipos.map((t) => {
              const comLimite = t.degraus
                .map((d, i) => ({ d, i }))
                .filter(({ d }) => d.limiteADefinir);
              if (comLimite.length === 0) return null;
              return (
                <div key={t.slug}>
                  <h3 className="mb-2 font-semibold text-azul-900">{t.titulo}</h3>
                  <ul className="space-y-2">
                    {comLimite.map(({ d, i }) => {
                      const p = pessoaPorSlug(c.pessoas, d.pessoa);
                      return (
                        <li key={i} className="rounded-2xl bg-white p-4 ring-1 ring-azul-100">
                          <form action={definirLimite} className="flex flex-wrap items-end gap-3">
                            <input type="hidden" name="tipo" value={t.slug} />
                            <input type="hidden" name="degrau" value={i} />
                            <div className="min-w-48 flex-1">
                              <label
                                htmlFor={`limite-${t.slug}-${i}`}
                                className="mb-1 block text-sm font-semibold text-azul-950"
                              >
                                {p.nome}
                              </label>
                              <input
                                id={`limite-${t.slug}-${i}`}
                                name="limite"
                                defaultValue={d.limite ?? ""}
                                placeholder="A definir"
                                className={campoAdmin}
                              />
                            </div>
                            <button type="submit" className={botaoAdmin}>
                              Guardar
                            </button>
                          </form>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pendentes */}
        <section aria-labelledby="pendentes">
          <h2 id="pendentes" className={titulo}>
            Pendentes
          </h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">
            Marca como aprovado o que a direção já decidiu. Deixa de contar como pendente.
          </p>
          <div className="space-y-6">
            {c.pendentes.map((g, gi) => (
              <div key={g.titulo}>
                <h3 className="mb-2 font-semibold text-azul-900">{g.titulo}</h3>
                <ul className="space-y-2">
                  {g.itens.map((it, ii) => (
                    <li key={it.titulo} className="rounded-2xl bg-white p-4 ring-1 ring-azul-100">
                      <form action={definirPendente} className="flex flex-wrap items-center gap-3">
                        <input type="hidden" name="grupo" value={gi} />
                        <input type="hidden" name="item" value={ii} />
                        <input type="hidden" name="aprovado" value={it.aprovado ? "false" : "true"} />
                        <span className="min-w-48 flex-1">
                          <span className="block font-semibold text-azul-950">{it.titulo}</span>
                          <span className="block text-sm text-slate-600">
                            {it.aprovado ? "Aprovado" : "Por aprovar"}
                          </span>
                        </span>
                        <button type="submit" className={botaoAdmin}>
                          {it.aprovado ? "Voltar a por aprovar" : "Marcar como aprovado"}
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Editor avançado */}
        <section aria-labelledby="avancado">
          <h2 id="avancado" className={titulo}>
            Editor avançado
          </h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">
            Para mudar textos, cargos, passos dos cenários ou qualquer outro conteúdo. É validado
            antes de gravar: se a estrutura estiver errada, não grava e diz onde.
          </p>
          <nav aria-label="Blocos" className="mb-4 flex flex-wrap gap-2">
            {CHAVES_BLOCOS.map((k) => (
              <Link
                key={k}
                href={`/equipa/admin/conteudo?bloco=${k}#avancado`}
                aria-current={k === chaveAtiva ? "true" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-dourado-500 ${
                  k === chaveAtiva ? "bg-azul-900 text-white" : "bg-white text-azul-900 ring-1 ring-azul-100 hover:ring-azul-600"
                }`}
              >
                {k}
              </Link>
            ))}
          </nav>
          <EditorJson
            key={chaveAtiva}
            chave={chaveAtiva}
            inicial={JSON.stringify(c[chaveAtiva], null, 2)}
          />
        </section>
      </div>
    </>
  );
}
