import { supabaseServidor } from "@/lib/supabase/server";
import type { BlocosEquipa } from "./conteudo";
import { ESQUEMAS_BLOCOS } from "./esquemas";

/**
 * Escrita no conteúdo da versão ativa (usada só pela administração).
 * Quem chama TEM de ter passado por exigirAdmin() antes.
 */

export async function versaoAtivaId(): Promise<string> {
  const { data, error } = await supabaseServidor()
    .from("equipa_versoes")
    .select("id")
    .eq("ativa", true)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Não há nenhuma versão ativa.");
  return data.id;
}

export async function lerBloco<K extends keyof BlocosEquipa>(
  chave: K,
  versaoId: string
): Promise<BlocosEquipa[K]> {
  const { data, error } = await supabaseServidor()
    .from("equipa_blocos")
    .select("conteudo")
    .eq("versao_id", versaoId)
    .eq("chave", chave)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error(`O bloco "${chave}" não existe.`);
  return ESQUEMAS_BLOCOS[chave].parse(data.conteudo) as BlocosEquipa[K];
}

/** Valida e grava. Devolve a mensagem do primeiro problema, ou null se correu bem. */
export async function gravarBloco<K extends keyof BlocosEquipa>(
  chave: K,
  valor: unknown,
  versaoId: string
): Promise<{ erro: string } | { valor: BlocosEquipa[K] }> {
  const r = ESQUEMAS_BLOCOS[chave].safeParse(valor);
  if (!r.success) {
    const i = r.error.issues[0];
    const onde = i?.path.length ? ` (em ${i.path.join(".")})` : "";
    return { erro: `${i?.message ?? "Estrutura inválida"}${onde}` };
  }
  const { error } = await supabaseServidor()
    .from("equipa_blocos")
    .update({ conteudo: r.data, atualizado_em: new Date().toISOString() })
    .eq("versao_id", versaoId)
    .eq("chave", chave);
  if (error) return { erro: `Erro ao gravar: ${error.message}` };
  return { valor: r.data as BlocosEquipa[K] };
}

export async function registarAlteracao(
  email: string,
  acao: string,
  detalhe: Record<string, unknown> = {}
): Promise<void> {
  const { error } = await supabaseServidor()
    .from("equipa_historico")
    .insert({ email, acao, detalhe });
  // O histórico nunca deve impedir a alteração em si, mas convém ver a falha.
  if (error) console.error("[equipa] Não consegui registar no histórico:", error.message);
}
