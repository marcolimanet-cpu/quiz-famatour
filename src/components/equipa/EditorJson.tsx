"use client";

import { useActionState, useState } from "react";
import { guardarBlocoJson, type EstadoJson } from "@/app/equipa/(app)/admin/acoes";
import { botaoAdmin } from "./AdminUI";

/** Editor avançado de um bloco. O texto fica nos teus dedos mesmo se der erro. */
export function EditorJson({ chave, inicial }: { chave: string; inicial: string }) {
  const [texto, setTexto] = useState(inicial);
  const [estado, guardar, aGuardar] = useActionState<EstadoJson, FormData>(guardarBlocoJson, {});

  return (
    <form action={guardar} className="space-y-3">
      <input type="hidden" name="chave" value={chave} />
      <label htmlFor="json" className="block text-sm font-semibold text-azul-900">
        Conteúdo do bloco “{chave}” (JSON)
      </label>
      <textarea
        id="json"
        name="json"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        spellCheck={false}
        rows={22}
        className="w-full rounded-xl border border-azul-100 bg-white p-3 font-mono text-[13px] leading-relaxed text-azul-950 focus-visible:border-azul-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500"
      />
      {estado.erro ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {estado.erro}
        </p>
      ) : null}
      {estado.ok ? (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          Guardado.
        </p>
      ) : null}
      <button type="submit" disabled={aGuardar} className={`${botaoAdmin} disabled:opacity-60`}>
        {aGuardar ? "A validar e guardar…" : "Validar e guardar"}
      </button>
    </form>
  );
}
