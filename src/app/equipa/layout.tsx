import type { Metadata } from "next";
import { Navegacao } from "@/components/equipa/Navegacao";
import { MovimentoSeguro } from "@/components/equipa/Aparecer";
import { obterConteudo } from "@/lib/equipa/dados";

// Área interna: nunca deve aparecer em motores de pesquisa nem em partilhas.
export const metadata: Metadata = {
  title: {
    default: "Plataforma da equipa | Famatour",
    template: "%s | Famatour · Equipa",
  },
  description: "Documento interno da Famatour.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: null,
  twitter: null,
};

export default async function EquipaLayout({ children }: LayoutProps<"/equipa">) {
  const c = await obterConteudo();
  return (
    <MovimentoSeguro>
      <div className="min-h-screen bg-azul-50 lg:pl-72">
        <Navegacao seccoes={c.seccoes} versao={c.versao} />
        <main id="conteudo">{children}</main>
        <footer className="border-t border-azul-100 bg-white px-5 py-6 text-center text-xs text-slate-600">
          Famatour · Documento interno · Não partilhar fora da equipa
          {process.env.EQUIPA_FONTE === "base-de-dados" && c.origem === "ficheiro" ? (
            <span className="mt-1 block text-slate-500">
              A base de dados não respondeu: a mostrar o conteúdo de arranque.
            </span>
          ) : null}
        </footer>
      </div>
    </MovimentoSeguro>
  );
}
