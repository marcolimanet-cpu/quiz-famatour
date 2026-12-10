import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { EcraEntrada } from "@/components/equipa/EcraEntrada";
import { sair } from "@/app/equipa/entrar/acoes";
import { obterSessao } from "@/lib/equipa/sessao";

export const metadata: Metadata = { title: "Sem acesso" };

export default async function SemAcesso() {
  const s = await obterSessao();
  if (s.tipo === "membro") redirect("/equipa");
  if (s.tipo !== "sem-acesso") redirect("/equipa/entrar");

  return (
    <EcraEntrada>
      <h1 className="font-display text-2xl font-semibold text-azul-950">Esta conta não tem acesso</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
        Entraste com <strong className="break-all text-azul-900">{s.email}</strong>, mas este email
        não está na lista da equipa. Pede ao Marco ou à Daniela para te adicionarem.
      </p>
      <form action={sair} className="mt-6">
        <button
          type="submit"
          className="h-12 w-full rounded-full bg-azul-900 text-[15px] font-semibold text-white transition hover:bg-azul-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado-500"
        >
          Sair
        </button>
      </form>
    </EcraEntrada>
  );
}
