import type { Metadata } from "next";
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

export default function EquipaLayout({ children }: { children: React.ReactNode }) {
  return <MovimentoSeguro>{children}</MovimentoSeguro>;
}
