import type { Metadata } from "next";
import { Cenarios } from "@/components/equipa/Cenarios";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { RegistoLeitura } from "@/components/equipa/RegistoLeitura";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";
import { obterConteudo } from "@/lib/equipa/dados";

export const metadata: Metadata = { title: "Decisões na prática" };

export default async function Decisoes() {
  const { cenarios, pessoas } = await obterConteudo();
  return (
    <>
      <CabecalhoPagina
        slug="decisoes"
        subtitulo="Escolhe uma situação e vê, passo a passo, quem faz o quê."
      />
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Cenarios cenarios={cenarios} pessoas={pessoas} />
        <RegistoLeitura slug="decisoes" />
        <ProximaSeccao slug="decisoes" />
      </div>
    </>
  );
}
