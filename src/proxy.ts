import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Proxy da área /equipa (no Next 16 o "middleware" chama-se proxy).
 *
 * Faz duas coisas:
 *  1. Renova a sessão do Supabase (os Server Components não conseguem gravar
 *     cookies, por isso a renovação tem de acontecer aqui).
 *  2. Redireciona para o login quem não tem sessão. É uma verificação
 *     "otimista": a verificação a sério (membro ativo na base de dados) está em
 *     src/lib/equipa/sessao.ts e corre junto dos dados.
 */
const PUBLICAS = ["/equipa/entrar", "/equipa/auth/"];

export async function proxy(request: NextRequest) {
  const caminho = request.nextUrl.pathname;
  const publica = PUBLICAS.some((p) => caminho === p || caminho.startsWith(p));
  const paraEntrar = () => NextResponse.redirect(new URL("/equipa/entrar", request.url));

  const url = process.env.SUPABASE_URL;
  const chave = process.env.SUPABASE_ANON_KEY;
  if (!url || !chave) return publica ? NextResponse.next() : paraEntrar();

  let resposta = NextResponse.next({ request });
  const supabase = createServerClient(url, chave, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(lista) {
        lista.forEach(({ name, value }) => request.cookies.set(name, value));
        resposta = NextResponse.next({ request });
        lista.forEach(({ name, value, options }) => resposta.cookies.set(name, value, options));
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  if (!data.user && !publica) {
    const redirecionar = paraEntrar();
    // Mantém os cookies que o Supabase possa ter limpado.
    resposta.cookies.getAll().forEach((c) => redirecionar.cookies.set(c));
    return redirecionar;
  }
  return resposta;
}

export const config = { matcher: ["/equipa/:path*"] };
