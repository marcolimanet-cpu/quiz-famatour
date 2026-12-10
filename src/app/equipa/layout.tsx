import type { Metadata } from "next";
import { Navegacao } from "@/components/equipa/Navegacao";
import { MovimentoSeguro } from "@/components/equipa/Aparecer";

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

export default function EquipaLayout({ children }: LayoutProps<"/equipa">) {
  return (
    <MovimentoSeguro>
      <div className="min-h-screen bg-azul-50 lg:pl-72">
        <Navegacao />
        <main id="conteudo">{children}</main>
        <footer className="border-t border-azul-100 bg-white px-5 py-6 text-center text-xs text-slate-600">
          Famatour · Documento interno · Não partilhar fora da equipa
        </footer>
      </div>
    </MovimentoSeguro>
  );
}
