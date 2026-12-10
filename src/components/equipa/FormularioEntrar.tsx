"use client";

import { useActionState, useState } from "react";
import {
  pedirCodigo,
  verificarCodigo,
  type EstadoEntrar,
} from "@/app/equipa/entrar/acoes";

const inicial: EstadoEntrar = { passo: "email" };
const campo =
  "h-12 w-full rounded-xl border border-azul-100 bg-white px-4 text-base text-azul-950 placeholder:text-slate-400 focus-visible:border-azul-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500";
const botao =
  "h-12 w-full rounded-full bg-azul-900 text-[15px] font-semibold text-white transition hover:bg-azul-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado-500";

export function FormularioEntrar({ erroInicial }: { erroInicial?: string }) {
  const [pedido, pedir, aPedir] = useActionState(pedirCodigo, inicial);
  const [verificacao, verificar, aVerificar] = useActionState(verificarCodigo, inicial);
  // "Usar outro email" volta ao passo 1 sem perder o histórico dos estados.
  const [recomecar, setRecomecar] = useState(false);

  const noCodigo = pedido.passo === "codigo" && !recomecar;
  const email = pedido.email ?? "";
  const erro = noCodigo ? verificacao.erro : pedido.erro ?? erroInicial;

  if (!noCodigo) {
    return (
      <form
        action={(f) => {
          setRecomecar(false);
          pedir(f);
        }}
        className="space-y-5"
      >
        <div>
          <h1 className="font-display text-2xl font-semibold text-azul-950">Entrar</h1>
          <p className="mt-1 text-[15px] text-slate-600">
            Escreve o teu email da Famatour. Enviamos-te um código, sem palavra-passe.
          </p>
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-azul-900">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="nome@famatour.pt"
            className={campo}
          />
        </div>
        {erro ? (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
            {erro}
          </p>
        ) : null}
        <button type="submit" disabled={aPedir} className={botao}>
          {aPedir ? "A enviar…" : "Enviar código"}
        </button>
      </form>
    );
  }

  return (
    <form action={verificar} className="space-y-5">
      <input type="hidden" name="email" value={email} />
      <div>
        <h1 className="font-display text-2xl font-semibold text-azul-950">Vê o teu email</h1>
        <p className="mt-1 text-[15px] text-slate-600">
          Se <strong className="break-all text-azul-900">{email}</strong> tiver acesso, enviámos
          um código. Escreve-o aqui, ou clica no link do email.
        </p>
      </div>
      <div>
        <label htmlFor="codigo" className="mb-1.5 block text-sm font-semibold text-azul-900">
          Código
        </label>
        <input
          id="codigo"
          name="codigo"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9 ]{6,9}"
          maxLength={9}
          required
          autoFocus
          placeholder="123456"
          className={`${campo} text-center font-display text-2xl tracking-[0.3em]`}
        />
      </div>
      {erro ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {erro}
        </p>
      ) : null}
      <button type="submit" disabled={aVerificar} className={botao}>
        {aVerificar ? "A verificar…" : "Entrar"}
      </button>
      <button
        type="button"
        onClick={() => setRecomecar(true)}
        className="w-full text-center text-sm font-semibold text-azul-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-dourado-500"
      >
        Usar outro email
      </button>
    </form>
  );
}
