import type { Metadata } from "next";
import { Cenarios } from "@/components/equipa/Cenarios";
import { CabecalhoPagina } from "@/components/equipa/CabecalhoPagina";
import { ProximaSeccao } from "@/components/equipa/ProximaSeccao";

export const metadata: Metadata = { title: "Decisões na prática" };

export default function Decisoes() {
  return (
    <>
      <CabecalhoPagina
        slug="decisoes"
        subtitulo="Escolhe uma situação e vê, passo a passo, quem faz o quê."
      />
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Cenarios />
        <ProximaSeccao slug="decisoes" />
      </div>
    </>
  );
}
