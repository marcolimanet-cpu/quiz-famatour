import { ESTADOS, type Estado } from "@/lib/equipa/conteudo";

const ESTILOS: Record<Estado, string> = {
  rascunho: "bg-slate-100 text-slate-700 ring-slate-300",
  "em-validacao": "bg-dourado-100 text-[#7a5614] ring-dourado-400/60",
  aprovado: "bg-emerald-50 text-emerald-800 ring-emerald-300",
};

const PONTOS: Record<Estado, string> = {
  rascunho: "bg-slate-400",
  "em-validacao": "bg-dourado-500",
  aprovado: "bg-emerald-600",
};

interface SeloEstadoProps {
  estado: Estado;
  /** Ex.: "v1 · dezembro de 2026" */
  data?: string;
  escuro?: boolean;
}

export function SeloEstado({ estado, data, escuro = false }: SeloEstadoProps) {
  const base = escuro
    ? "bg-white/10 text-white ring-white/25"
    : ESTILOS[estado];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${base}`}
    >
      <span className={`h-2 w-2 rounded-full ${PONTOS[estado]}`} aria-hidden="true" />
      {ESTADOS[estado].rotulo}
      {data ? <span className="font-normal opacity-80">· {data}</span> : null}
    </span>
  );
}
