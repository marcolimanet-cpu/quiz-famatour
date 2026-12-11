import Image from "next/image";
import type { Pessoa } from "@/lib/equipa/conteudo";

interface Props {
  p: Pessoa;
  /** Classes de tamanho e de texto das iniciais, por ex. "h-10 w-10 text-sm". */
  tamanho: string;
  /** Fundo das iniciais quando não há fotografia. */
  fundo?: string;
  /** Anel dourado à volta. */
  anel?: boolean;
}

/** Fotografia da pessoa; sem foto, mostra as iniciais. Decorativo: o nome vem ao lado. */
export function AvatarPessoa({
  p,
  tamanho,
  fundo = "bg-gradient-to-br from-azul-700 to-azul-950",
  anel = true,
}: Props) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-display font-semibold text-white ${
        anel ? "ring-2 ring-dourado-400/70" : ""
      } ${p.foto ? "bg-azul-100" : fundo} ${tamanho}`}
    >
      {p.foto ? (
        <Image src={p.foto} alt="" fill sizes="64px" className="origin-[50%_30%] scale-[1.45] object-cover object-[50%_30%]" />
      ) : (
        p.iniciais
      )}
    </span>
  );
}
