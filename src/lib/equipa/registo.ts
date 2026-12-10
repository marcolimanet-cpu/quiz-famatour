import { cache } from "react";
import { supabaseServidor } from "@/lib/supabase/server";
import { formatarData } from "./ajudas";
import { obterConteudo } from "./dados";
import { exigirMembro } from "./sessao";

export interface Registo {
  /** Falso se não houver versão na base de dados: nesse caso não se regista nada. */
  ativo: boolean;
  /** Secções que o utilizador já leu → data (texto). */
  lidas: Record<string, string>;
  /** Fichas validadas nesta versão → quem e quando. */
  validacoes: Record<string, { por: string; em: string; meu: boolean }>;
}

const INATIVO: Registo = { ativo: false, lidas: {}, validacoes: {} };

export const obterRegisto = cache(async (): Promise<Registo> => {
  const eu = await exigirMembro();
  const c = await obterConteudo();
  const versaoId = c.versao.id;
  if (c.origem !== "base-de-dados" || !versaoId) return INATIVO;

  try {
    const sb = supabaseServidor();
    const [leituras, validacoes, membros] = await Promise.all([
      sb
        .from("equipa_leituras")
        .select("seccao_slug, lido_em")
        .eq("versao_id", versaoId)
        .eq("email", eu.email),
      sb
        .from("equipa_validacoes")
        .select("pessoa_slug, email, validado_em")
        .eq("versao_id", versaoId),
      sb.from("equipa_membros").select("email, nome"),
    ]);
    for (const r of [leituras, validacoes, membros]) if (r.error) throw r.error;

    const nomes = new Map((membros.data ?? []).map((m) => [m.email, m.nome]));
    return {
      ativo: true,
      lidas: Object.fromEntries(
        (leituras.data ?? []).map((l) => [l.seccao_slug, formatarData(l.lido_em)])
      ),
      validacoes: Object.fromEntries(
        (validacoes.data ?? []).map((v) => [
          v.pessoa_slug,
          {
            por: nomes.get(v.email) ?? v.email,
            em: formatarData(v.validado_em),
            meu: v.email === eu.email,
          },
        ])
      ),
    };
  } catch (e) {
    console.error("[equipa] Registo de leituras indisponível:", e instanceof Error ? e.message : e);
    return INATIVO;
  }
});
