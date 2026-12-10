import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { Icone } from "@/components/equipa/Icone";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Pendentes e validação" };

export default async function Pendentes() {
  const { pendentes: PENDENTES } = await obterConteudo();
  const total = PENDENTES.reduce((n, g) => n + g.itens.length, 0);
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
              pontos por aprovar.
              <span className="block text-sm text-azul-100">
                Até lá, os limites aparecem como “A definir”.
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
                          <span className="shrink-0 rounded-full bg-dourado-100 px-2.5 py-0.5 text-xs font-semibold text-[#7a5614] ring-1 ring-inset ring-dourado-400/60">
                            Por aprovar
                          </span>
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
      </div>
    </>
  );
}
