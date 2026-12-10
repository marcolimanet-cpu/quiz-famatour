import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Aparecer } from "@/components/equipa/Aparecer";
import { Icone } from "@/components/equipa/Icone";
import { SeloEstado } from "@/components/equipa/SeloEstado";
import { formatarData } from "@/lib/equipa/ajudas";
import { obterConteudo } from "@/lib/equipa/dados";
import { obterRegisto } from "@/lib/equipa/registo";
import { exigirMembro } from "@/lib/equipa/sessao";
import type { NomeIcone } from "@/lib/equipa/conteudo";

export const metadata: Metadata = { title: "Início" };

const EM_2_MINUTOS: { n: string; icone: NomeIcone; titulo: string; texto: string; href: string }[] = [
  {
    n: "1",
    icone: "bussola",
    titulo: "Percebe para onde vamos",
    texto: "Missão, visão e os quatro valores que nos guiam.",
    href: "/equipa/missao",
  },
  {
    n: "2",
    icone: "balanca",
    titulo: "Sabe quem decide o quê",
    texto: "Até onde vai a tua autonomia e a quem pedes aprovação.",
    href: "/equipa/autonomia",
  },
  {
    n: "3",
    icone: "bandeira",
    titulo: "Vê o que ainda falta",
    texto: "O que está por aprovar e o que depende de ti.",
    href: "/equipa/pendentes",
  },
];

export default async function Inicio() {
  const eu = await exigirMembro();
  const [c, registo] = await Promise.all([obterConteudo(), obterRegisto()]);
  const totalPendentes = c.pendentes.reduce(
    (n, g) => n + g.itens.filter((i) => !i.aprovado).length,
    0
  );
  const atalhos = c.seccoes.filter((s) => s.slug !== "inicio");
  const inicio = c.seccoes.find((s) => s.slug === "inicio");
  const porLer = atalhos.filter((s) => !registo.lidas[s.slug]);
  const lidas = atalhos.length - porLer.length;
  const minhaFicha = eu.pessoaSlug ? registo.validacoes[eu.pessoaSlug] : undefined;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-azul-950 text-white">
        <Image
          src="/images/hero/inicio.jpg"
          alt="Um cruzeiro a navegar junto a uma vila costeira no Mediterrâneo"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-azul-950 via-azul-950/70 to-azul-950/20" />
        <div className="mx-auto flex min-h-[30rem] max-w-5xl flex-col justify-end px-5 pb-12 pt-24 sm:min-h-[36rem] sm:px-8 sm:pb-16">
          <div className="mb-5 h-1 w-10 rounded bg-dourado-400" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
            Famatour / Documento interno
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Mais do que cruzeiros, <span className="text-dourado-400">experiências.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-azul-100">
            Quem somos, quem decide o quê e a quem pedes aprovação. Tudo num só lugar.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <SeloEstado
              estado={inicio?.estado ?? "em-validacao"}
              data={`${c.versao.rotulo} · ${inicio ? formatarData(inicio.estadoEm) : c.versao.dataRotulo}`}
              escuro
            />
            <Link
              href="/equipa/missao"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-dourado-500 px-6 text-[15px] font-semibold text-azul-950 transition hover:bg-dourado-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Começar
              <Icone nome="seta-direita" className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        {registo.ativo ? (
          <Aparecer className="mb-14">
            <section
              aria-label="O teu progresso"
              className="rounded-3xl bg-azul-950 p-6 text-white sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dourado-400">
                O teu progresso, {eu.nome.split(" ")[0]}
              </p>
              <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex-1">
                  <p className="font-display text-3xl font-semibold">
                    {lidas} de {atalhos.length} secções lidas
                  </p>
                  <div
                    className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/15"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={atalhos.length}
                    aria-valuenow={lidas}
                    aria-label="Secções lidas"
                  >
                    <div
                      className="h-full rounded-full bg-dourado-400 transition-all"
                      style={{ width: `${(lidas / atalhos.length) * 100}%` }}
                    />
                  </div>
                  {eu.pessoaSlug ? (
                    <p className="mt-3 flex items-center gap-2 text-sm text-azul-100">
                      <Icone
                        nome={minhaFicha ? "visto" : "bandeira"}
                        className="h-4 w-4 text-dourado-400"
                      />
                      {minhaFicha
                        ? `A tua ficha está validada (${minhaFicha.em}).`
                        : "A tua ficha ainda está por validar."}
                    </p>
                  ) : null}
                </div>
                {porLer[0] ? (
                  <Link
                    href={porLer[0].href}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-dourado-500 px-6 text-[15px] font-semibold text-azul-950 transition hover:bg-dourado-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {lidas === 0 ? "Começar a ler" : "Continuar"}: {porLer[0].curto}
                    <Icone nome="seta-direita" className="h-5 w-5" />
                  </Link>
                ) : (
                  <p className="flex items-center gap-2 rounded-full bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200">
                    <Icone nome="visto" className="h-5 w-5" />
                    Leste tudo. Obrigado.
                  </p>
                )}
              </div>
            </section>
          </Aparecer>
        ) : null}

        <Aparecer>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-azul-700">
            Em 2 minutos
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-azul-950 sm:text-4xl">
            Três passos para ficares a par
          </h2>
        </Aparecer>

        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {EM_2_MINUTOS.map((p, i) => (
            <li key={p.n}>
              <Aparecer atraso={i * 0.08} className="h-full">
                <Link
                  href={p.href}
                  className="group relative block h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-azul-100 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500"
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-3 font-display text-6xl font-semibold text-azul-100"
                  >
                    {p.n}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-azul-900 text-dourado-400">
                    <Icone nome={p.icone} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-azul-950">
                    {p.titulo}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{p.texto}</p>
                </Link>
              </Aparecer>
            </li>
          ))}
        </ol>

        <Aparecer className="mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-azul-700">
            Tudo o que está aqui
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-azul-950 sm:text-4xl">
            Acesso rápido
          </h2>
        </Aparecer>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {atalhos.map((s, i) => (
            <li key={s.slug}>
              <Aparecer atraso={(i % 2) * 0.06}>
                <Link
                  href={s.href}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-azul-100 transition hover:ring-azul-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado-500"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azul-50 text-azul-800 transition group-hover:bg-azul-900 group-hover:text-dourado-400">
                    <Icone nome={s.icone} className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-azul-950">{s.titulo}</span>
                    <span className="block text-sm text-slate-600">{s.descricao}</span>
                  </span>
                  <Icone
                    nome="seta-direita"
                    className="h-5 w-5 shrink-0 text-azul-600 transition group-hover:translate-x-1"
                  />
                </Link>
              </Aparecer>
            </li>
          ))}
        </ul>

        <Aparecer className="mt-14">
          <div className="flex flex-col gap-4 rounded-3xl bg-dourado-100 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-azul-900 text-dourado-400">
                <Icone nome="bandeira" className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-azul-950">
                  Este modelo ainda está em validação
                </p>
                <p className="mt-1 text-[15px] text-[#5c410f]">
                  {totalPendentes} pontos por aprovar, incluindo os limites de desconto, margem e
                  compensações.
                </p>
              </div>
            </div>
            <Link
              href="/equipa/pendentes"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-azul-900 px-6 text-[15px] font-semibold text-white transition hover:bg-azul-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado-500"
            >
              Ver pendentes
              <Icone nome="seta-direita" className="h-5 w-5" />
            </Link>
          </div>
        </Aparecer>
      </div>
    </>
  );
}
