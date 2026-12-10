import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";
import { supabaseServidor } from "@/lib/supabase/server";

/**
 * Camada de acesso (DAL) da plataforma /equipa.
 *
 * O Supabase Auth só prova QUEM és (o email). Quem pode entrar decide-se na
 * tabela equipa_membros: um email que não esteja lá (ou esteja inativo) fica
 * sem acesso, mesmo com login válido. Falha sempre "fechada": se algo não
 * estiver configurado, ninguém entra.
 */

export function authConfigurado(): boolean {
  return Boolean(
    process.env.SUPABASE_URL &&
      process.env.SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

/** Cliente de autenticação ligado aos cookies do pedido (só no servidor). */
export async function clienteAuth() {
  const jar = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll(lista) {
        // Em Server Components não se podem gravar cookies; o proxy.ts trata de
        // renovar a sessão. Em Server Actions e Route Handlers isto funciona.
        try {
          lista.forEach(({ name, value, options }) => jar.set(name, value, options));
        } catch {
          /* ignorado de propósito */
        }
      },
    },
  });
}

export interface Membro {
  email: string;
  nome: string;
  /** Slug da ficha no organograma; null se não tiver ficha. */
  pessoaSlug: string | null;
  admin: boolean;
}

export type Sessao =
  | { tipo: "nao-configurado" }
  | { tipo: "anonimo" }
  | { tipo: "sem-acesso"; email: string }
  | ({ tipo: "membro" } & Membro);

export const obterSessao = cache(async (): Promise<Sessao> => {
  // A sessão depende sempre do pedido. Sem isto o build tenta pré-renderizar e o
  // erro interno do Next (cookies fora de um pedido) cairia no catch abaixo.
  await connection();
  if (!authConfigurado()) return { tipo: "nao-configurado" };

  try {
    const auth = await clienteAuth();
    // getUser() valida o token junto do Supabase. Nunca confiar só no cookie.
    const { data } = await auth.auth.getUser();
    const email = data.user?.email?.toLowerCase();
    if (!email) return { tipo: "anonimo" };

    const { data: membro, error } = await supabaseServidor()
      .from("equipa_membros")
      .select("email, nome, pessoa_slug, admin, ativo")
      .eq("email", email)
      .maybeSingle();
    if (error) throw error;
    if (!membro || !membro.ativo) return { tipo: "sem-acesso", email };

    return {
      tipo: "membro",
      email: membro.email,
      nome: membro.nome,
      pessoaSlug: membro.pessoa_slug,
      admin: membro.admin,
    };
  } catch (e) {
    console.error("[equipa] Falha ao verificar a sessão:", e instanceof Error ? e.message : e);
    return { tipo: "nao-configurado" };
  }
});

/** Para páginas, layouts, leituras de dados e ações: só deixa passar membros. */
export async function exigirMembro(): Promise<Membro> {
  const s = await obterSessao();
  if (s.tipo === "membro") return s;
  if (s.tipo === "sem-acesso") redirect("/equipa/sem-acesso");
  redirect("/equipa/entrar");
}

/** Só administradores (Marco e Daniela). */
export async function exigirAdmin(): Promise<Membro> {
  const m = await exigirMembro();
  if (!m.admin) redirect("/equipa");
  return m;
}
