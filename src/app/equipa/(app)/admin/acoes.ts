"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { supabaseServidor } from "@/lib/supabase/server";
import { CHAVES_BLOCOS } from "@/lib/equipa/conteudo";
import { gravarBloco, lerBloco, registarAlteracao, versaoAtivaId } from "@/lib/equipa/escrita";
import { exigirAdmin } from "@/lib/equipa/sessao";

/**
 * Ações da administração. Todas começam por exigirAdmin(): não basta esconder
 * os botões a quem não é administrador.
 *
 * Terminam com redirect para a página de origem + mensagem (?ok= / ?erro=).
 */

type Pagina = "/equipa/admin/membros" | "/equipa/admin/conteudo" | "/equipa/admin/versoes";

function terminar(pagina: Pagina, tipo: "ok" | "erro", mensagem: string, extra = ""): never {
  revalidatePath("/equipa", "layout");
  redirect(`${pagina}?${tipo}=${encodeURIComponent(mensagem.slice(0, 300))}${extra}`);
}

const texto = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/* ------------------------------- Membros ------------------------------- */

const MembroSchema = z.object({
  email: z
    .string()
    .toLowerCase()
    .regex(/^[^@\s]+@famatour\.pt$/, "O email tem de ser @famatour.pt."),
  nome: z.string().min(1, "Falta o nome."),
  pessoa_slug: z.string().nullable(),
});

export async function guardarMembro(form: FormData): Promise<void> {
  const eu = await exigirAdmin();
  const admin = form.get("admin") === "on";
  const ativo = form.get("ativo") === "on";

  const r = MembroSchema.safeParse({
    email: texto(form, "email"),
    nome: texto(form, "nome"),
    pessoa_slug: texto(form, "pessoa_slug") || null,
  });
  if (!r.success) terminar("/equipa/admin/membros", "erro", r.error.issues[0].message);

  const m = r.data;
  // Não deixar a própria pessoa trancar-se fora ou perder a administração.
  if (m.email === eu.email && (!admin || !ativo)) {
    terminar("/equipa/admin/membros", "erro", "Não podes retirar a tua própria administração nem desativar a tua conta.");
  }

  if (m.pessoa_slug) {
    const v = await versaoAtivaId();
    const pessoas = await lerBloco("pessoas", v);
    if (!pessoas.some((p) => p.slug === m.pessoa_slug)) {
      terminar("/equipa/admin/membros", "erro", "Essa ficha não existe no organograma.");
    }
  }

  const { error } = await supabaseServidor()
    .from("equipa_membros")
    .upsert({ email: m.email, nome: m.nome, pessoa_slug: m.pessoa_slug, admin, ativo }, { onConflict: "email" });
  if (error) {
    const duplicada = error.message.includes("equipa_membros_pessoa_unica");
    terminar(
      "/equipa/admin/membros",
      "erro",
      duplicada ? "Essa ficha já pertence a outra conta." : "Não foi possível guardar o membro."
    );
  }

  await registarAlteracao(eu.email, "guardar_membro", { email: m.email, admin, ativo, ficha: m.pessoa_slug });
  terminar("/equipa/admin/membros", "ok", `${m.nome} guardado.`);
}

/* ------------------------------- Conteúdo ------------------------------- */

export async function definirEstadoSeccao(form: FormData): Promise<void> {
  const eu = await exigirAdmin();
  const slug = texto(form, "slug");
  const estado = z.enum(["rascunho", "em-validacao", "aprovado"]).safeParse(texto(form, "estado"));
  if (!estado.success) terminar("/equipa/admin/conteudo", "erro", "Estado inválido.");

  const versao = await versaoAtivaId();
  const { data, error } = await supabaseServidor()
    .from("equipa_seccoes")
    .update({ estado: estado.data, estado_em: new Date().toISOString() })
    .eq("versao_id", versao)
    .eq("slug", slug)
    .select("slug");
  if (error || !data?.length) terminar("/equipa/admin/conteudo", "erro", "Não foi possível mudar o estado.");

  await registarAlteracao(eu.email, "estado_seccao", { slug, estado: estado.data });
  terminar("/equipa/admin/conteudo", "ok", "Estado atualizado.");
}

export async function definirLimite(form: FormData): Promise<void> {
  const eu = await exigirAdmin();
  const tipo = texto(form, "tipo");
  const indice = Number(texto(form, "degrau"));
  const valor = texto(form, "limite");

  const versao = await versaoAtivaId();
  const bloco = await lerBloco("decisoes", versao);
  const degrau = bloco.tipos.find((t) => t.slug === tipo)?.degraus[indice];
  if (!degrau || !degrau.limiteADefinir) {
    terminar("/equipa/admin/conteudo", "erro", "Esse degrau não tem limite.");
  }

  if (valor) degrau.limite = valor;
  else delete degrau.limite;

  const r = await gravarBloco("decisoes", bloco, versao);
  if ("erro" in r) terminar("/equipa/admin/conteudo", "erro", r.erro);

  await registarAlteracao(eu.email, "limite", { tipo, degrau: indice, limite: valor || null });
  terminar("/equipa/admin/conteudo", "ok", valor ? "Limite guardado." : "Limite removido (volta a “A definir”).");
}

export async function definirPendente(form: FormData): Promise<void> {
  const eu = await exigirAdmin();
  const g = Number(texto(form, "grupo"));
  const i = Number(texto(form, "item"));
  const aprovado = texto(form, "aprovado") === "true";

  const versao = await versaoAtivaId();
  const bloco = await lerBloco("pendentes", versao);
  const item = bloco[g]?.itens[i];
  if (!item) terminar("/equipa/admin/conteudo", "erro", "Esse ponto não existe.");

  if (aprovado) item.aprovado = true;
  else delete item.aprovado;

  const r = await gravarBloco("pendentes", bloco, versao);
  if ("erro" in r) terminar("/equipa/admin/conteudo", "erro", r.erro);

  await registarAlteracao(eu.email, "pendente", { titulo: item.titulo, aprovado });
  terminar("/equipa/admin/conteudo", "ok", aprovado ? "Marcado como aprovado." : "Voltou a por aprovar.");
}

export type EstadoJson = { ok?: boolean; erro?: string };

/** Editor avançado: qualquer bloco, em JSON, sempre validado antes de gravar. */
export async function guardarBlocoJson(_: EstadoJson, form: FormData): Promise<EstadoJson> {
  const eu = await exigirAdmin();
  const chave = texto(form, "chave");
  if (!(CHAVES_BLOCOS as readonly string[]).includes(chave)) return { erro: "Bloco desconhecido." };

  let valor: unknown;
  try {
    valor = JSON.parse(String(form.get("json") ?? ""));
  } catch (e) {
    return { erro: `JSON inválido: ${e instanceof Error ? e.message : "erro de sintaxe"}` };
  }

  const versao = await versaoAtivaId();
  const r = await gravarBloco(chave as (typeof CHAVES_BLOCOS)[number], valor, versao);
  if ("erro" in r) return { erro: r.erro };

  await registarAlteracao(eu.email, "bloco_json", { chave });
  revalidatePath("/equipa", "layout");
  return { ok: true };
}

/* ------------------------------- Versões ------------------------------- */

export async function publicarVersao(form: FormData): Promise<void> {
  const eu = await exigirAdmin();
  const r = z
    .object({
      rotulo: z.string().min(1, "Falta o nome da versão (ex.: v2).").max(30),
      dataRotulo: z.string().min(1, "Falta a data (ex.: janeiro de 2027).").max(40),
      notas: z.string().min(1, "Explica o que mudou.").max(1000),
    })
    .safeParse({
      rotulo: texto(form, "rotulo"),
      dataRotulo: texto(form, "data_rotulo"),
      notas: texto(form, "notas"),
    });
  if (!r.success) terminar("/equipa/admin/versoes", "erro", r.error.issues[0].message);

  const { error } = await supabaseServidor().rpc("equipa_publicar_versao", {
    p_rotulo: r.data.rotulo,
    p_data_rotulo: r.data.dataRotulo,
    p_notas: r.data.notas,
    p_email: eu.email,
  });
  if (error) {
    const repetida = error.message.includes("equipa_versoes_rotulo_key");
    terminar(
      "/equipa/admin/versoes",
      "erro",
      repetida ? "Já existe uma versão com esse nome." : "Não foi possível publicar a versão."
    );
  }
  terminar("/equipa/admin/versoes", "ok", `Versão ${r.data.rotulo} publicada. A equipa vai ter de voltar a ler e validar.`);
}
