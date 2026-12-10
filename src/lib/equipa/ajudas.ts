import type { Pessoa, Seccao } from "./conteudo";

export function pessoaPorSlug(pessoas: Pessoa[], slug: string): Pessoa {
  const p = pessoas.find((x) => x.slug === slug);
  if (!p) throw new Error(`Pessoa desconhecida: ${slug}`);
  return p;
}

export function seccaoPorSlug(seccoes: Seccao[], slug: string): Seccao {
  const s = seccoes.find((x) => x.slug === slug);
  if (!s) throw new Error(`Secção desconhecida: ${slug}`);
  return s;
}

/** Secção seguinte, para o botão "Continuar" no fim de cada página. */
export function seccaoSeguinte(seccoes: Seccao[], slug: string): Seccao | null {
  const i = seccoes.findIndex((x) => x.slug === slug);
  return i >= 0 && i < seccoes.length - 1 ? seccoes[i + 1] : null;
}

/** "10 de dezembro de 2026", sempre no fuso de Lisboa. */
export function formatarData(iso: string): string {
  return new Intl.DateTimeFormat("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Lisbon",
  }).format(new Date(iso));
}
