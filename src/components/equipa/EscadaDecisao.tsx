import { pessoaPorSlug } from "@/lib/equipa/ajudas";
import type { Pessoa, TipoDecisao } from "@/lib/equipa/conteudo";
import { Icone } from "./Icone";

/**
 * Cada tipo de decisão é uma "escada": o primeiro degrau decide o que está
 * dentro das regras; quando passa o limite, sobe um degrau e pede aprovação.
 */
export function EscadaDecisao({ d, pessoas }: { d: TipoDecisao; pessoas: Pessoa[] }) {
  return (
    <article className="rounded-3xl border border-azul-100 bg-white p-5 shadow-sm sm:p-7">
      <h3 className="flex items-center gap-3 font-display text-xl font-semibold text-azul-950">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azul-900 text-dourado-400">
          <Icone nome={d.icone} />
        </span>
        {d.titulo}
      </h3>

      <ol className="mt-6">
        {d.degraus.map((g, i) => {
          const p = pessoaPorSlug(pessoas, g.pessoa);
          const ultimo = i === d.degraus.length - 1;
          return (
            <li key={`${g.pessoa}-${i}`}>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-display text-sm font-semibold text-white"
                  >
                    {p.iniciais}
                  </span>
                  {!ultimo ? <span className="mt-1 w-0.5 flex-1 bg-azul-100" aria-hidden="true" /> : null}
                </div>
                <div className={ultimo ? "pb-0" : "pb-2"}>
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-semibold text-azul-950">{p.nome}</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-200">
                      Decide
                    </span>
                    {g.limite ? (
                      <span className="rounded-full bg-azul-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                        Limite: {g.limite}
                      </span>
                    ) : g.limiteADefinir ? (
                      <span className="rounded-full border border-dashed border-dourado-500 px-2.5 py-0.5 text-xs font-semibold text-[#7a5614]">
                        Limite: A definir
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{g.decide}</p>

                  {!ultimo ? (
                    <p className="my-3 inline-flex items-center gap-2 rounded-full bg-dourado-100 px-3 py-1 text-xs font-semibold text-[#7a5614]">
                      <Icone nome="seta-cima" className="h-3.5 w-3.5" />
                      Acima do limite, pede aprovação a {pessoaPorSlug(pessoas, d.degraus[i + 1].pessoa).nome.split(" ")[0]}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {d.nota ? (
        <p className="mt-5 rounded-xl bg-azul-50 px-4 py-3 text-sm leading-relaxed text-azul-900">
          {d.nota}
        </p>
      ) : null}
    </article>
  );
}
