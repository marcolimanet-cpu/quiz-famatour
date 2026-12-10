import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { EcraEntrada } from "@/components/equipa/EcraEntrada";
import { FormularioEntrar } from "@/components/equipa/FormularioEntrar";
import { obterSessao } from "@/lib/equipa/sessao";

export const metadata: Metadata = { title: "Entrar" };

export default async function Entrar({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const s = await obterSessao();
  if (s.tipo === "membro") redirect("/equipa");
  if (s.tipo === "sem-acesso") redirect("/equipa/sem-acesso");

  const { erro } = await searchParams;

  if (s.tipo === "nao-configurado") {
    return (
      <EcraEntrada>
        <h1 className="font-display text-2xl font-semibold text-azul-950">
          Falta configurar o acesso
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
          O login desta plataforma ainda não está ligado. Quem administra precisa de:
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] text-slate-700">
          <li>
            Definir a variável <code className="rounded bg-azul-50 px-1">SUPABASE_ANON_KEY</code>.
          </li>
          <li>
            Correr <code className="rounded bg-azul-50 px-1">supabase/equipa-acesso.sql</code>.
          </li>
          <li>Criar o primeiro administrador.</li>
        </ol>
        <p className="mt-4 text-sm text-slate-500">Passos completos no README.</p>
      </EcraEntrada>
    );
  }

  return (
    <EcraEntrada>
      <FormularioEntrar
        erroInicial={
          erro === "link"
            ? "O link expirou ou já foi usado. Pede um código novo."
            : undefined
        }
      />
    </EcraEntrada>
  );
}
