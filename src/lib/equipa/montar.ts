import {
  CHAVES_BLOCOS,
  type BlocosEquipa,
  type ConteudoEquipa,
} from "./conteudo";
import { ESQUEMAS_BLOCOS, SeccaoSchema } from "./esquemas";

export interface LinhaVersao {
  id: string;
  rotulo: string;
  data_rotulo: string;
}

export interface LinhaSeccao {
  slug: string;
  ordem: number;
  titulo: string;
  curto: string;
  descricao: string;
  icone: string;
  estado: string;
  estado_em: string;
}

export interface LinhaBloco {
  chave: string;
  conteudo: unknown;
}

/**
 * Junta as linhas lidas da base de dados no conteúdo que as páginas usam.
 * Função pura (sem rede) para ser fácil de testar. Lança erro com a lista do
 * que está mal se faltar algum bloco ou se a estrutura de algum for inválida.
 */
export function montarConteudo(
  versao: LinhaVersao,
  seccoes: LinhaSeccao[],
  blocos: LinhaBloco[]
): ConteudoEquipa {
  const problemas: string[] = [];

  const seccoesOk = [...seccoes]
    .sort((a, b) => a.ordem - b.ordem)
    .flatMap((s) => {
      const r = SeccaoSchema.safeParse({
        slug: s.slug,
        href: s.slug === "inicio" ? "/equipa" : `/equipa/${s.slug}`,
        titulo: s.titulo,
        curto: s.curto,
        descricao: s.descricao,
        icone: s.icone,
        estado: s.estado,
        estadoEm: s.estado_em,
      });
      if (!r.success) {
        problemas.push(`secção "${s.slug}": ${r.error.issues[0]?.message}`);
        return [];
      }
      return [r.data];
    });
  if (seccoesOk.length === 0) problemas.push("não há secções");

  const lidos: Partial<BlocosEquipa> = {};
  for (const chave of CHAVES_BLOCOS) {
    const linha = blocos.find((b) => b.chave === chave);
    if (!linha) {
      problemas.push(`falta o bloco "${chave}"`);
      continue;
    }
    const r = ESQUEMAS_BLOCOS[chave].safeParse(linha.conteudo);
    if (!r.success) {
      const i = r.error.issues[0];
      problemas.push(`bloco "${chave}" inválido em ${i?.path.join(".") || "(raiz)"}: ${i?.message}`);
      continue;
    }
    (lidos as Record<string, unknown>)[chave] = r.data;
  }

  if (problemas.length > 0) {
    throw new Error(`Conteúdo da equipa inválido:\n- ${problemas.join("\n- ")}`);
  }

  return {
    versao: { id: versao.id, rotulo: versao.rotulo, dataRotulo: versao.data_rotulo },
    seccoes: seccoesOk,
    ...(lidos as BlocosEquipa),
    origem: "base-de-dados",
  };
}
