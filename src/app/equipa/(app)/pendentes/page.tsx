import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { Icone } from "@/components/equipa/Icone";
import { RegistoLeitura } from "@/components/equipa/RegistoLeitura";
import { obterConteudo } from "@/lib/equipa/dados";
import { obterRegisto } from "@/lib/equipa/registo";

export const metadata: Metadata = { title: "Pendentes e validação" };

export default async function Pendentes() {
  const [{ pendentes: PENDENTES, pessoas }, registo] = await Promise.all([
    obterConteudo(),
    obterRegisto(),
  ]);
  const total = PENDENTES.reduce((n, g) => n + g.itens.filter((i) => !i.aprovado).length, 0);
  const validadas = pessoas.filter((p) => registo.validacoes[p.slug]).length;
  return (
    <>
      <CabecalhoPagina
        slug="pendentes"
        subtitulo="O que ainda falta aprovar antes de o modelo entrar em vigor."
      />

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Aparecer>
          <p className="flex items-center gap-4 rounded-3xl bg-azul-950 p-6 text-white">
            <span className="font-display text-6xl font-semibold text-dourado-400">{total}</span>
            <span className="text-lg leading-snug">
              {total === 1 ? "ponto por aprovar." : "pontos por aprovar."}
              <span className="block text-sm text-azul-100">
                {total === 0
                  ? "Está tudo aprovado."
                  : "Até lá, os limites aparecem como “A definir”."}
              </span>
            </span>
          </p>
        </Aparecer>

        <div className="mt-10 space-y-10">
          {PENDENTES.map((g) => (
            <section key={g.titulo} aria-labelledby={g.titulo}>
              <h2
                id={g.titulo}
                className="flex items-center gap-3 font-display text-2xl font-semibold text-azul-950"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azul-900 text-dourado-400">
                  <Icone nome={g.icone} />
                </span>
                {g.titulo}
              </h2>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {g.itens.map((p, i) => (
                  <li key={p.titulo}>
                    <Aparecer atraso={i * 0.05} className="h-full">
                      <article className="flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-azul-100">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-semibold text-azul-950">{p.titulo}</h3>
                          {p.aprovado ? (
                            <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-300">
                              Aprovado
                            </span>
                          ) : (
                            <span className="shrink-0 rounded-full bg-dourado-100 px-2.5 py-0.5 text-xs font-semibold text-[#7a5614] ring-1 ring-inset ring-dourado-400/60">
                              Por aprovar
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{p.detalhe}</p>
                        <p className="mt-auto pt-4 text-sm text-slate-600">
                          <span className="font-semibold text-azul-900">Quem decide: </span>
                          {p.quemDecide}
                        </p>
                      </article>
                    </Aparecer>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {registo.ativo ? (
          <section aria-labelledby="fichas" className="mt-12">
            <h2
              id="fichas"
              className="flex items-center gap-3 font-display text-2xl font-semibold text-azul-950"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azul-900 text-dourado-400">
                <Icone nome="visto" />
              </span>
              Validação das fichas
            </h2>
            <p className="mt-2 text-slate-700">
              {validadas} de {pessoas.length} pessoas já validaram o seu cargo e a sua chefia
              direta. Cada pessoa valida a sua, no organograma.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pessoas.map((p) => {
                const v = registo.validacoes[p.slug];
                return (
                  <li
                    key={p.slug}
                    className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-azul-100"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        v ? "bg-emerald-600 text-white" : "border-2 border-dashed border-slate-300 text-slate-400"
                      }`}
                    >
                      {v ? <Icone nome="visto" className="h-5 w-5" /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-azul-950">{p.nome}</span>
                      <span className="block text-sm text-slate-600">
                        {v ? `Validada a ${v.em}` : "Por validar"}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <RegistoLeitura slug="pendentes" />
      </div>
    </>
  );
}
