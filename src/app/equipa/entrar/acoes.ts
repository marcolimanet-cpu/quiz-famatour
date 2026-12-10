"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { supabaseServidor } from "@/lib/supabase/server";
import { authConfigurado, clienteAuth } from "@/lib/equipa/sessao";

export type EstadoEntrar = {
  passo: "email" | "codigo";
  email?: string;
  erro?: string;
};

const EMAIL_FAMATOUR = /^[^@\s]+@famatour\.pt$/;

async function origemDoPedido(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/** Passo 1: pede o código. Resposta igual para emails autorizados e não autorizados. */
export async function pedirCodigo(_: EstadoEntrar, form: FormData): Promise<EstadoEntrar> {
  if (!authConfigurado()) return { passo: "email", erro: "O login ainda não está configurado." };

  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_FAMATOUR.test(email)) {
    return { passo: "email", erro: "Usa o teu email @famatour.pt." };
  }

  // Só enviamos email a quem é membro ativo: não usamos o Supabase como
  // serviço de envio para endereços arbitrários, nem revelamos quem é membro.
  const { data: membro, error } = await supabaseServidor()
    .from("equipa_membros")
    .select("email")
    .eq("email", email)
    .eq("ativo", true)
    .maybeSingle();
  if (error) {
    console.error("[equipa] Não consegui verificar o membro:", error.message);
    return { passo: "email", erro: "Não foi possível continuar agora. Tenta daqui a pouco." };
  }

  if (membro) {
    const auth = await clienteAuth();
    const { error: eEnvio } = await auth.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${await origemDoPedido()}/equipa/auth/callback`,
      },
    });
    if (eEnvio) {
      console.error("[equipa] Falha ao enviar o código:", eEnvio.message);
      return {
        passo: "email",
        erro: "Não foi possível enviar o email agora. Tenta daqui a uns minutos.",
      };
    }
  }

  return { passo: "codigo", email };
}

/** Passo 2: valida o código de 6 a 8 dígitos. */
export async function verificarCodigo(_: EstadoEntrar, form: FormData): Promise<EstadoEntrar> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const token = String(form.get("codigo") ?? "").replace(/\s/g, "");
  if (!EMAIL_FAMATOUR.test(email)) return { passo: "email" };
  if (!/^\d{6,8}$/.test(token)) {
    return { passo: "codigo", email, erro: "O código tem 6 a 8 números." };
  }

  const auth = await clienteAuth();
  const { error } = await auth.auth.verifyOtp({ email, token, type: "email" });
  if (error) {
    return { passo: "codigo", email, erro: "Código inválido ou expirado. Pede um novo." };
  }
  redirect("/equipa");
}

export async function sair(): Promise<void> {
  if (authConfigurado()) {
    const auth = await clienteAuth();
    await auth.auth.signOut();
  }
  redirect("/equipa/entrar");
}
