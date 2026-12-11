import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { ChecklistProjeto } from "@/components/equipa/ChecklistProjeto";
import { Icone } from "@/components/equipa/Icone";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";
import Link from "next/link";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Como nos organizamos" };

export default async function Organizacao() {
  const { organizacao: o, pessoas } = await obterConteudo();
  return (
    <>
      <CabecalhoPagina
        slug="organizacao"
        subtitulo="Decisões, qualidade do serviço e critérios para crescer."
        imagem="/images/destinos/italia/1.jpg"
      />

      <div className="mx-auto max-w-5xl space-y-16 px-5 py-12 sm:px-8 sm:py-16">
        {/* Indicadores */}
        <section aria-labelledby="indicadores">
          <Aparecer>
            <h2 id="indicadores" className="font-display text-3xl font-semibold text-azul-950">
              O que acompanhamos
            </h2>
            <p className="mt-2 text-slate-700">{o.indicadoresNota}</p>
          </Aparecer>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {o.indicadores.map((ind, i) => (
              <li key={ind.titulo}>
                <Aparecer atraso={i * 0.06} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-2xl bg-white p-5 text-center ring-1 ring-azul-100">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-azul-900 text-dourado-400">
                      <Icone nome={ind.icone} className="h-6 w-6" />
                    </span>
                    <span className="mt-3 text-[15px] font-semibold text-azul-950">
                      {ind.titulo}
                    </span>
                  </div>
                </Aparecer>
              </li>
            ))}
          </ul>
        </section>

        {/* Responsabilidades de cada pessoa */}
        <section aria-labelledby="pessoas">
          <Aparecer>
            <h2 id="pessoas" className="font-display text-3xl font-semibold text-azul-950">
              O que cada pessoa assegura
            </h2>
            <p className="mt-2 text-slate-700">
              Funções de cada cargo.{" "}
              <Link
                href="/equipa/organograma"
                className="font-semibold text-azul-700 underline decoration-dourado-400 underline-offset-4"
              >
                Ver quem reporta a quem
              </Link>
              .
            </p>
          </Aparecer>
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {pessoas.map((p, i) => (
              <li key={p.slug}>
                <Aparecer atraso={(i % 3) * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-azul-100">
                    <div>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-azul-700 to-azul-950 font-display text-base font-semibold text-white ring-2 ring-dourado-400/70">
                        {p.iniciais}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-semibold leading-tight text-azul-950">
                        {p.nome}
                      </h3>
                      <p className="mt-0.5 text-sm leading-snug text-slate-600">{p.cargo}</p>
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a5614]">
                      Funções
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{p.funcoes}</p>
                    <p className="mt-auto pt-4 text-sm text-slate-600">
                      <span className="font-semibold text-azul-900">Dirige: </span>
                      {p.dirige}
                    </p>
                  </article>
                </Aparecer>
              </li>
            ))}
          </ul>
        </section>

        {/* Responsabilidades partilhadas */}
        <section aria-labelledby="partilhadas">
          <Aparecer>
            <h2 id="partilhadas" className="font-display text-3xl font-semibold text-azul-950">
              Responsabilidades partilhadas
            </h2>
            <p className="mt-2 text-slate-700">
              Todos os casos precisam de alguém com o nome escrito.
            </p>
          </Aparecer>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {o.partilhadas.map((p, i) => (
              <li key={p.titulo}>
                <Aparecer atraso={i * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-azul-100">
                    <h3 className="font-display text-xl font-semibold text-azul-950">{p.titulo}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{p.texto}</p>
                    <p className="mt-auto pt-4 text-sm">
                      <span className="font-semibold text-azul-900">Responsável: </span>
                      <span
                        className={
                          p.responsavel === "A definir"
                            ? "rounded-full border border-dashed border-dourado-500 px-2.5 py-0.5 text-xs font-semibold text-[#7a5614]"
                            : "rounded-full bg-azul-900 px-2.5 py-0.5 text-xs font-semibold text-white"
                        }
                      >
                        {p.responsavel}
                      </span>
                    </p>
                  </article>
                </Aparecer>
              </li>
            ))}
          </ul>
        </section>

        {/* Procedimentos */}
        <section aria-labelledby="procedimentos">
          <Aparecer>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-azul-100 sm:p-8">
              <h2 id="procedimentos" className="font-display text-3xl font-semibold text-azul-950">
                Procedimentos de trabalho
              </h2>
              <p className="mt-2 max-w-2xl text-slate-700">{o.procedimentos.texto}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {o.procedimentos.tarefas.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2 rounded-full bg-azul-50 px-4 py-2 text-sm font-semibold text-azul-900"
                  >
                    <Icone nome="visto" className="h-4 w-4 text-azul-700" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-600">
                Quem assegura cada tarefa: <strong>A definir</strong>.
              </p>
            </div>
          </Aparecer>
        </section>

        {/* Filtro dos 4 pontos */}
        <Aparecer>
          <ChecklistProjeto filtro={o.filtroProjeto} />
        </Aparecer>

        <ProximaSeccao slug="organizacao" />
      </div>
    </>
  );
}
