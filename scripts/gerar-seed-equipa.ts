/**
 * Gera supabase/equipa-seed.sql a partir do conteúdo de arranque
 * (src/lib/equipa/conteudo.ts). Assim há uma só fonte de verdade: o que se vê
 * na base de dados é exatamente o que foi revisto no código.
 *
 *   npm run equipa:seed
 *
 * O SQL gerado é seguro de voltar a correr: "on conflict do nothing" não
 * sobrepõe edições feitas depois na base de dados.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { CHAVES_BLOCOS, CONTEUDO_INICIAL } from "../src/lib/equipa/conteudo";

const TAG = "$equipa$";

/** Texto entre dollar-quotes: dispensa qualquer escape de aspas. */
function q(valor: string): string {
  if (valor.includes(TAG)) throw new Error(`O texto contém ${TAG}, escolhe outra tag.`);
  return `${TAG}${valor}${TAG}`;
}

const c = CONTEUDO_INICIAL;
const v = c.versao.rotulo;
const versaoId = `(select id from public.equipa_versoes where rotulo = ${q(v)})`;

const linhas: string[] = [
  "-- GERADO por scripts/gerar-seed-equipa.ts. Não editar à mão: edita conteudo.ts e corre npm run equipa:seed.",
  "-- Corre depois de supabase/equipa-schema.sql.",
  "",
  "insert into public.equipa_versoes (rotulo, data_rotulo, notas, ativa)",
  `values (${q(v)}, ${q(c.versao.dataRotulo)}, ${q("Versão inicial, a partir dos PDFs de dezembro de 2026.")}, true)`,
  "on conflict (rotulo) do nothing;",
  "",
];

c.seccoes.forEach((s, ordem) => {
  linhas.push(
    "insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)",
    `select ${versaoId}, ${q(s.slug)}, ${ordem}, ${q(s.titulo)}, ${q(s.curto)}, ${q(s.descricao)}, ${q(s.icone)}, ${q(s.estado)}, ${q(s.estadoEm)}::timestamptz`,
    "on conflict (versao_id, slug) do nothing;",
    ""
  );
});

for (const chave of CHAVES_BLOCOS) {
  const json = JSON.stringify(c[chave], null, 2);
  linhas.push(
    "insert into public.equipa_blocos (versao_id, chave, conteudo)",
    `select ${versaoId}, ${q(chave)}, ${q(json)}::jsonb`,
    "on conflict (versao_id, chave) do nothing;",
    ""
  );
}

const destino = resolve(__dirname, "../supabase/equipa-seed.sql");
writeFileSync(destino, linhas.join("\n"), "utf-8");
console.log(`Escrito ${destino} (${c.seccoes.length} secções, ${CHAVES_BLOCOS.length} blocos).`);
