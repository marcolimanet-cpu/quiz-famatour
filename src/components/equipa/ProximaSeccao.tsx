import Link from "next/link";
import { seccaoSeguinte } from "@/lib/equipa/ajudas";
import { obterConteudo } from "@/lib/equipa/dados";
import { Icone } from "./Icone";

/** Botão "Continuar" no fim de cada página: guia a leitura em sequência. */
export async function ProximaSeccao({ slug }: { slug: string }) {
  const c = await obterConteudo();
  const s = seccaoSeguinte(c.seccoes, slug);
  if (!s) return null;
  return (
    <Link
      href={s.href}
      className="group mt-14 flex items-center justify-between gap-4 rounded-2xl bg-azul-900 px-6 py-5 text-white shadow-lg shadow-azul-900/20 transition hover:bg-azul-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado-500"
    >
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
          Continuar
        </span>
        <span className="mt-1 block font-display text-xl font-semibold">{s.titulo}</span>
        <span className="mt-0.5 block text-sm text-azul-100">{s.descricao}</span>
      </span>
      <Icone
        nome="seta-direita"
        className="h-7 w-7 shrink-0 text-dourado-400 transition group-hover:translate-x-1"
      />
    </Link>
  );
}
