import Image from "next/image";
import { BrandLogo } from "@/components/BrandLogo";

/** Moldura dos ecrãs fora da plataforma (login, sem acesso): foto + cartão. */
export function EcraEntrada({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-azul-950 px-5 py-10">
      <Image
        src="/images/hero/inicio.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-azul-950/80 via-azul-950/70 to-azul-950/95" />
      <div className="w-full max-w-md">
        <BrandLogo variante="branco" className="mx-auto h-8 w-auto" />
        <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
          Plataforma da equipa
        </p>
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-2xl sm:p-8">{children}</div>
        <p className="mt-6 text-center text-xs text-azul-100/70">
          Documento interno · Famatour
        </p>
      </div>
    </div>
  );
}
