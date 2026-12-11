import { z } from "zod";
import {
  NOMES_ICONE,
  type BlocosEquipa,
  type Estado,
  type Seccao,
} from "./conteudo";

/**
 * Validação do que vem da base de dados. O conteúdo é JSON editável por
 * pessoas; se alguém partir a estrutura, preferimos detetar aqui (e cair no
 * conteúdo de arranque, com erro no log) do que rebentar a página.
 *
 * Cada esquema está tipado com z.ZodType<Tipo>: se mudares um tipo em
 * conteudo.ts e te esqueceres daqui, o TypeScript avisa.
 */

const texto = z.string();
const icone = z.enum(NOMES_ICONE);
const itemIcone = z.object({ icone, texto });

export const EstadoSchema: z.ZodType<Estado> = z.enum([
  "rascunho",
  "em-validacao",
  "aprovado",
]);

export const SeccaoSchema: z.ZodType<Seccao> = z.object({
  slug: texto,
  href: texto,
  titulo: texto,
  curto: texto,
  descricao: texto,
  icone,
  estado: EstadoSchema,
  estadoEm: texto,
});

const pessoa = z.object({
  slug: texto,
  nome: texto,
  iniciais: texto,
  foto: z.string().startsWith("/images/").optional(),
  cargo: texto,
  reportaA: texto.nullable(),
  dirige: texto,
  funcoes: texto,
  podeDecidir: texto,
  pedeAprovacao: texto,
  equipa: z.array(texto),
});

const degrau = z.object({
  pessoa: texto,
  decide: texto,
  limiteADefinir: z.boolean().optional(),
});

const tipoDecisao = z.object({
  slug: texto,
  titulo: texto,
  icone,
  degraus: z.array(degrau).min(1),
  nota: texto.optional(),
});

const passo = z.object({
  pessoa: texto,
  tipo: z.enum(["acao", "pergunta", "decisao"]),
  texto,
  ramo: texto.optional(),
});

const cenario = z.object({
  slug: texto,
  titulo: texto,
  situacao: texto,
  icone,
  passos: z.array(passo).min(1),
  resumo: texto,
});

const pendente = z.object({ titulo: texto, detalhe: texto, quemDecide: texto });

export const ESQUEMAS_BLOCOS: { [K in keyof BlocosEquipa]: z.ZodType<BlocosEquipa[K]> } = {
  missao: z.object({
    texto,
    destaques: z.array(texto),
    somos: z.array(itemIcone),
    jornada: z.array(texto),
  }),
  visao: z.object({
    texto,
    pilares: z.array(z.object({ icone, titulo: texto })),
  }),
  valores: z.array(
    z.object({ slug: texto, titulo: texto, icone, descricao: texto, naPratica: texto, exemploValidado: z.boolean().optional() })
  ),
  pessoas: z.array(pessoa).min(1),
  decisoes: z.object({ tipos: z.array(tipoDecisao), regraInformar: texto }),
  cenarios: z.array(cenario),
  organizacao: z.object({
    indicadores: z.array(z.object({ icone, titulo: texto })),
    indicadoresNota: texto,
    partilhadas: z.array(z.object({ titulo: texto, texto, responsavel: texto })),
    procedimentos: z.object({ texto, tarefas: z.array(texto) }),
    filtroProjeto: z.object({ titulo: texto, perguntas: z.array(itemIcone) }),
  }),
  pendentes: z.array(
    z.object({ titulo: texto, icone, itens: z.array(pendente) })
  ),
};
