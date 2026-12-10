import Image from "next/image";
import { formatarData, seccaoPorSlug } from "@/lib/equipa/ajudas";
import { obterConteudo } from "@/lib/equipa/dados";
import { SeloEstado } from "./SeloEstado";
import { Icone } from "./Icone";

interface CabecalhoPaginaProps {
  slug: string;
  titulo?: string;
  subtitulo: string;
  imagem?: string;
}

/** Faixa azul-marinho no topo de cada secção, como nos PDFs originais. */
export async function CabecalhoPagina({ slug, titulo, subtitulo, imagem }: CabecalhoPaginaProps) {
  const c = await obterConteudo();
  const s = seccaoPorSlug(c.seccoes, slug);
  return (
    <header className="relative overflow-hidden bg-azul-950 text-white">
      {imagem ? (
        <>
          <Image
            src={imagem}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-azul-950 via-azul-950/85 to-azul-950/40" />
        </>
      ) : null}
      <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
        <div className="mb-5 h-1 w-10 rounded bg-dourado-400" aria-hidden="true" />
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
          <Icone nome={s.icone} className="h-4 w-4" />
          Famatour / Documento interno
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          {titulo ?? s.titulo}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-azul-100 sm:text-lg">{subtitulo}</p>
        <div className="mt-6">
          <SeloEstado
            estado={s.estado}
            data={`${c.versao.rotulo} · ${formatarData(s.estadoEm)}`}
            escuro
          />
        </div>
      </div>
    </header>
  );
}
