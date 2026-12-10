import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { Icone } from "@/components/equipa/Icone";
import { RegistoLeitura } from "@/components/equipa/RegistoLeitura";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Valores" };

export default async function Valores() {
  const { valores } = await obterConteudo();
  return (
    <>
      <CabecalhoPagina
        slug="valores"
        titulo="Os nossos valores"
        subtitulo="Quatro ideias simples. Cada uma com um exemplo do dia a dia."
        imagem="/images/destinos/madeira/1.jpg"
      />

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <ul className="grid gap-5 md:grid-cols-2">
          {valores.map((v, i) => (
            <li key={v.slug}>
              <Aparecer atraso={(i % 2) * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-azul-100">
                  <div className="p-6 sm:p-7">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-azul-900 text-dourado-400">
                      <Icone nome={v.icone} className="h-7 w-7" />
                    </span>
                    <h2 className="mt-4 font-display text-2xl font-semibold text-azul-950">
                      {v.titulo}
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{v.descricao}</p>
                  </div>

                  <div className="mt-auto border-t-4 border-dourado-400 bg-dourado-100/70 p-6 sm:px-7">
                    <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7a5614]">
                      Na prática
                      <span className="rounded-full bg-white px-2 py-0.5 normal-case tracking-normal ring-1 ring-dourado-400/60">
                        Exemplo proposto
                      </span>
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-azul-950">{v.naPratica}</p>
                  </div>
                </article>
              </Aparecer>
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-2xl bg-azul-100 px-5 py-4 text-sm leading-relaxed text-azul-900">
          Os exemplos “Na prática” são propostas para facilitar a conversa na equipa. Ainda não foram
          aprovados pela direção.
        </p>

        <RegistoLeitura slug="valores" />
        <ProximaSeccao slug="valores" />
      </div>
    </>
  );
}
