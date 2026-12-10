import { NextResponse, type NextRequest } from "next/server";
import { authConfigurado, clienteAuth } from "@/lib/equipa/sessao";

/** Destino do link do email (quando a pessoa clica em vez de escrever o código). */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const falhou = NextResponse.redirect(new URL("/equipa/entrar?erro=link", request.url));
  if (!code || !authConfigurado()) return falhou;

  const auth = await clienteAuth();
  const { error } = await auth.auth.exchangeCodeForSession(code);
  if (error) return falhou;

  return NextResponse.redirect(new URL("/equipa", request.url));
}
