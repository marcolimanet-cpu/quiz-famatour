import { obterRegisto } from "@/lib/equipa/registo";
import { BotaoLi } from "./BotaoLi";

/** Mostra "Li e compreendi" no fim de uma secção, se houver registo ativo. */
export async function RegistoLeitura({ slug }: { slug: string }) {
  const r = await obterRegisto();
  if (!r.ativo) return null;
  return <BotaoLi slug={slug} lidoEm={r.lidas[slug]} />;
}
