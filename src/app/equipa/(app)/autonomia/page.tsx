import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { EscadaDecisao } from "@/components/equipa/EscadaDecisao";
import { Icone } from "@/components/equipa/Icone";
import { RegistoLeitura } from "@/components/equipa/RegistoLeitura";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Quem decide o quê" };

export default async function Autonomia() {
  const { decisoes, pessoas } = await obterConteudo();
  return (
    <>
      <CabecalhoPagina
        slug="autonomia"
        subtitulo="Até onde vai a autonomia de cada pessoa e a quem pede aprovação."
      />

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Aparecer>
          <h2 className="font-display text-2xl font-semibold text-azul-950 sm:text-3xl">
            Como ler esta página
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            <li className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
              <p className="flex items-center gap-2 font-semibold text-emerald-900">
                <Icone nome="visto" className="h-5 w-5" />
                Decide
              </p>
              <p className="mt-1 text-sm leading-relaxed text-emerald-900/90">
                Está dentro da tua autonomia. Podes agir.
              </p>
            </li>
            <li className="rounded-2xl bg-dourado-100 p-4 ring-1 ring-dourado-400/60">
              <p className="flex items-center gap-2 font-semibold text-[#5c410f]">
                <Icone nome="seta-cima" className="h-5 w-5" />
                Pede aprovação
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#5c410f]">
                Passou o limite. Preparas a solução e pedes antes de comprometer a Famatour.
              </p>
            </li>
            <li className="rounded-2xl bg-azul-100 p-4 ring-1 ring-azul-600/20">
              <p className="flex items-center gap-2 font-semibold text-azul-900">
                <Icone nome="equipa" className="h-5 w-5" />
                Informa
              </p>
              <p className="mt-1 text-sm leading-relaxed text-azul-900/90">
                Regra geral: se o caso afeta outras áreas, avisas a chefia.
              </p>
            </li>
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{decisoes.regraInformar}</p>
        </Aparecer>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-dourado-500 bg-white px-5 py-4 text-[15px] leading-relaxed text-azul-950">
          <Icone nome="bandeira" className="mt-0.5 h-5 w-5 shrink-0 text-dourado-600" />
          <p>
            Onde aparece <strong>“A definir”</strong>, o limite ainda não está aprovado. Não há valores
            fixados.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {decisoes.tipos.map((d, i) => (
            <Aparecer key={d.slug} atraso={0.05 * (i % 2)}>
              <EscadaDecisao d={d} pessoas={pessoas} />
            </Aparecer>
          ))}
        </div>

        <RegistoLeitura slug="autonomia" />
        <ProximaSeccao slug="autonomia" />
      </div>
    </>
  );
}
