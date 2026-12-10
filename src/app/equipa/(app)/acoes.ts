"use server";

import { revalidatePath } from "next/cache";
import { supabaseServidor } from "@/lib/supabase/server";
import { obterConteudo } from "@/lib/equipa/dados";
import { exigirMembro } from "@/lib/equipa/sessao";

export type Resultado = { ok: true } | { ok: false; erro: string };

const FALHA: Resultado = { ok: false, erro: "Não foi possível guardar. Tenta outra vez." };

/** A versão ativa, só se vier da base de dados (sem ela não há onde registar). */
async function versaoAtiva() {
  const c = await obterConteudo();
  if (c.origem !== "base-de-dados" || !c.versao.id) return null;
  return { id: c.versao.id, conteudo: c };
}

export async function marcarLido(slug: string): Promise<Resultado> {
  const eu = await exigirMembro();
  const v = await versaoAtiva();
  if (!v) return FALHA;
  // Só secções de leitura: o início não conta.
  if (!v.conteudo.seccoes.some((s) => s.slug === slug && slug !== "inicio")) {
    return { ok: false, erro: "Secção desconhecida." };
  }

  const { error } = await supabaseServidor()
    .from("equipa_leituras")
    .upsert(
      { versao_id: v.id, seccao_slug: slug, email: eu.email },
      { onConflict: "versao_id,seccao_slug,email", ignoreDuplicates: true }
    );
  if (error) {
    console.error("[equipa] marcarLido:", error.message);
    return FALHA;
  }
  revalidatePath("/equipa", "layout");
  return { ok: true };
}

/** Cada pessoa valida a SUA ficha (cargo e chefia direta). Ninguém valida a de outro. */
export async function validarFicha(pessoaSlug: string): Promise<Resultado> {
  const eu = await exigirMembro();
  if (eu.pessoaSlug !== pessoaSlug) {
    return { ok: false, erro: "Só podes validar a tua própria ficha." };
  }
  const v = await versaoAtiva();
  if (!v) return FALHA;

  const { error } = await supabaseServidor()
    .from("equipa_validacoes")
    .upsert(
      {
        versao_id: v.id,
        pessoa_slug: pessoaSlug,
        email: eu.email,
        validado_em: new Date().toISOString(),
      },
      { onConflict: "versao_id,pessoa_slug" }
    );
  if (error) {
    console.error("[equipa] validarFicha:", error.message);
    return FALHA;
  }
  revalidatePath("/equipa", "layout");
  return { ok: true };
}

export async function retirarValidacao(pessoaSlug: string): Promise<Resultado> {
  const eu = await exigirMembro();
  if (eu.pessoaSlug !== pessoaSlug) {
    return { ok: false, erro: "Só podes retirar a tua própria validação." };
  }
  const v = await versaoAtiva();
  if (!v) return FALHA;

  const { error } = await supabaseServidor()
    .from("equipa_validacoes")
    .delete()
    .eq("versao_id", v.id)
    .eq("pessoa_slug", pessoaSlug)
    .eq("email", eu.email);
  if (error) {
    console.error("[equipa] retirarValidacao:", error.message);
    return FALHA;
  }
  revalidatePath("/equipa", "layout");
  return { ok: true };
}
