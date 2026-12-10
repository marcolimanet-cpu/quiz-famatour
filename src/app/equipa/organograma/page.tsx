import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { Icone } from "@/components/equipa/Icone";
import { Organograma } from "@/components/equipa/Organograma";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Organograma" };

export default async function PaginaOrganograma() {
  const { pessoas } = await obterConteudo();
  return (
    <>
      <CabecalhoPagina
        slug="organograma"
        subtitulo="Quem é quem e quem reporta a quem. Toca numa pessoa para abrir a ficha."
      />

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Aparecer>
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-azul-100 sm:p-8 md:overflow-x-auto">
            <Organograma pessoas={pessoas} />
          </div>
        </Aparecer>

        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-dourado-100 px-5 py-4 text-[15px] leading-relaxed text-[#5c410f]">
          <Icone nome="bandeira" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            <strong>As linhas de reporte são uma proposta.</strong> Cada pessoa valida o seu cargo e a
            sua chefia direta antes de o modelo entrar em vigor.
          </p>
        </div>

        <ProximaSeccao slug="organograma" />
      </div>
    </>
  );
}
