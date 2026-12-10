import Image from "next/image";
import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { Icone } from "@/components/equipa/Icone";
import { RegistoLeitura } from "@/components/equipa/RegistoLeitura";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Missão e Visão" };

export default async function Missao() {
  const { missao: MISSAO, visao: VISAO } = await obterConteudo();
  return (
    <>
      <CabecalhoPagina
        slug="missao"
        subtitulo="Porque existimos e onde queremos chegar."
        imagem="/images/destinos/mediterraneo/1.jpg"
      />

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Missão */}
        <Aparecer>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-azul-700">Missão</p>
          <h2 className="mt-1 max-w-3xl font-display text-3xl font-semibold leading-tight text-azul-950 sm:text-5xl">
            Ajudamos cada cliente a escolher a viagem certa e a vivê-la com confiança.
          </h2>
        </Aparecer>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {MISSAO.somos.map((s, i) => (
            <li key={s.texto}>
              <Aparecer atraso={i * 0.08}>
                <div className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-azul-100">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azul-900 text-dourado-400">
                    <Icone nome={s.icone} className="h-6 w-6" />
                  </span>
                  <span className="font-semibold text-azul-950">{s.texto}</span>
                </div>
              </Aparecer>
            </li>
          ))}
        </ul>

        <Aparecer className="mt-10">
          <div className="rounded-3xl bg-azul-950 px-6 py-8 text-white sm:px-10 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
              Do princípio ao fim
            </p>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-azul-100">
              Aconselhamos com base no que conhecemos e acompanhamos o cliente{" "}
              <strong className="text-white">desde a primeira conversa até ao regresso.</strong>
            </p>
            <ol className="relative mt-8 flex items-start justify-between">
              <span
                aria-hidden="true"
                className="absolute left-5 right-5 top-5 h-0.5 bg-gradient-to-r from-dourado-400 via-dourado-500 to-dourado-400"
              />
              {MISSAO.jornada.map((passo, i) => (
                <li key={passo} className="relative z-10 flex w-1/3 flex-col items-center text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dourado-500 font-display font-semibold text-azul-950 ring-4 ring-azul-950">
                    {i + 1}
                  </span>
                  <span className="mt-3 px-1 text-sm font-semibold sm:text-base">{passo}</span>
                </li>
              ))}
            </ol>
          </div>
        </Aparecer>

        <details className="group mt-6 rounded-2xl bg-white p-5 ring-1 ring-azul-100">
          <summary className="cursor-pointer list-none text-[15px] font-semibold text-azul-800 focus-visible:outline-2 focus-visible:outline-dourado-500">
            Ler a missão completa
            <span className="ml-2 text-dourado-600 group-open:hidden">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-slate-700">{MISSAO.texto}</p>
        </details>

        {/* Visão */}
        <Aparecer className="mt-20">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-azul-700">Visão</p>
          <h2 className="mt-1 max-w-3xl font-display text-3xl font-semibold leading-tight text-azul-950 sm:text-5xl">
            Uma agência de referência em Portugal.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
            Na venda de cruzeiros e na organização de viagens de grupo.
          </p>
        </Aparecer>

        <div className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-azul-100 md:grid md:grid-cols-5">
          <div className="relative min-h-56 md:col-span-2">
            <Image
              src="/images/destinos/grecia/1.jpg"
              alt="Costa grega com casas brancas junto ao mar"
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 md:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-dourado-600">
              Queremos ser reconhecidos por
            </p>
            <ul className="mt-4 space-y-4">
              {VISAO.pilares.map((p, i) => (
                <li key={p.titulo}>
                  <Aparecer atraso={i * 0.08}>
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-azul-900 text-dourado-400">
                        <Icone nome={p.icone} className="h-6 w-6" />
                      </span>
                      <span className="font-display text-xl font-semibold text-azul-950 sm:text-2xl">
                        {p.titulo}
                      </span>
                    </div>
                  </Aparecer>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <details className="group mt-6 rounded-2xl bg-white p-5 ring-1 ring-azul-100">
          <summary className="cursor-pointer list-none text-[15px] font-semibold text-azul-800 focus-visible:outline-2 focus-visible:outline-dourado-500">
            Ler a visão completa
            <span className="ml-2 text-dourado-600 group-open:hidden">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-slate-700">{VISAO.texto}</p>
        </details>

        <RegistoLeitura slug="missao" />
        <ProximaSeccao slug="missao" />
      </div>
    </>
  );
}
