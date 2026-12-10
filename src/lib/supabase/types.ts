import type {
  ClusterNome,
  DestinoChave,
  PontuacaoDestino,
  RespostaQuiz,
} from "@/types/quiz";

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

export type RespostaCrmGuardada = {
  chave: string;
  valor: string;
};

export type ParticipacaoRow = {
  id: string;
  criado_em: string;
  nome: string;
  email: string | null;
  telemovel: string | null;
  respostas: RespostaQuiz[];
  cluster_vencedor: ClusterNome;
  destino_vencedor: DestinoChave;
  top3: PontuacaoDestino[];
  todas_pontuacoes: PontuacaoDestino[];
  utm: UtmParams;
  partilha_id: string;
  referrer_partilha_id: string | null;
  guia_email: string | null;
  guia_aberto_completo: boolean;
  partilha_whatsapp_clicada: boolean;
  consultor_whatsapp_clicado: boolean;
  consentimento_crm: boolean;
  consentimento_crm_em: string | null;
  respostas_crm: RespostaCrmGuardada[] | null;
  webhook_enviado: boolean;
  webhook_tentativas: number;
  webhook_ultimo_erro: string | null;
  webhook_ultimo_erro_em: string | null;
};

export type ParticipacaoInsert = Omit<
  ParticipacaoRow,
  | "id"
  | "criado_em"
  | "partilha_id"
  | "guia_email"
  | "guia_aberto_completo"
  | "partilha_whatsapp_clicada"
  | "consultor_whatsapp_clicado"
  | "consentimento_crm"
  | "consentimento_crm_em"
  | "respostas_crm"
  | "webhook_enviado"
  | "webhook_tentativas"
  | "webhook_ultimo_erro"
  | "webhook_ultimo_erro_em"
> & {
  referrer_partilha_id?: string | null;
  guia_email?: string | null;
};


/* ---- Plataforma interna /equipa (ver supabase/equipa-schema.sql) ---- */

export type EquipaVersaoRow = {
  id: string;
  rotulo: string;
  data_rotulo: string;
  notas: string | null;
  ativa: boolean;
  criada_em: string;
};

export type EquipaSeccaoRow = {
  versao_id: string;
  slug: string;
  ordem: number;
  titulo: string;
  curto: string;
  descricao: string;
  icone: string;
  estado: string;
  estado_em: string;
};

export type EquipaBlocoRow = {
  versao_id: string;
  chave: string;
  conteudo: unknown;
  atualizado_em: string;
};

export type EquipaMembroRow = {
  email: string;
  nome: string;
  pessoa_slug: string | null;
  admin: boolean;
  ativo: boolean;
  criado_em: string;
};

export type EquipaLeituraRow = {
  versao_id: string;
  seccao_slug: string;
  email: string;
  lido_em: string;
};

export type EquipaValidacaoRow = {
  versao_id: string;
  pessoa_slug: string;
  email: string;
  validado_em: string;
};

export type EquipaHistoricoRow = {
  id: number;
  em: string;
  email: string;
  acao: string;
  detalhe: Record<string, unknown>;
};

/**
 * Tipagem mínima do schema Supabase usada pelo cliente tipado. Mantém-se de
 * propósito pequena (só a tabela que a app usa) em vez de gerar o schema
 * completo — evita depender de `supabase gen types` neste momento inicial.
 *
 * `Relationships`, `Views` e `Functions` têm de existir (mesmo vazios) para
 * corresponder ao tipo `GenericSchema` que o @supabase/postgrest-js espera
 * — sem eles o TypeScript infere `never` em todas as queries tipadas.
 *
 * Tem de ser `type`, não `interface`: com `interface` o TypeScript não
 * consegue confirmar que isto satisfaz `GenericSchema` (verificado em
 * isolamento) e todas as queries tipadas do cliente colapsam para `never`.
 */
export type Database = {
  public: {
    Tables: {
      participacoes: {
        Row: ParticipacaoRow;
        Insert: ParticipacaoInsert;
        Update: Partial<ParticipacaoRow>;
        Relationships: [];
      };
      equipa_versoes: {
        Row: EquipaVersaoRow;
        Insert: Partial<EquipaVersaoRow> & Pick<EquipaVersaoRow, "rotulo" | "data_rotulo">;
        Update: Partial<EquipaVersaoRow>;
        Relationships: [];
      };
      equipa_seccoes: {
        Row: EquipaSeccaoRow;
        Insert: Partial<EquipaSeccaoRow> & Pick<EquipaSeccaoRow, "versao_id" | "slug">;
        Update: Partial<EquipaSeccaoRow>;
        Relationships: [];
      };
      equipa_blocos: {
        Row: EquipaBlocoRow;
        Insert: Partial<EquipaBlocoRow> & Pick<EquipaBlocoRow, "versao_id" | "chave">;
        Update: Partial<EquipaBlocoRow>;
        Relationships: [];
      };
      equipa_membros: {
        Row: EquipaMembroRow;
        Insert: Partial<EquipaMembroRow> & Pick<EquipaMembroRow, "email" | "nome">;
        Update: Partial<EquipaMembroRow>;
        Relationships: [];
      };
      equipa_leituras: {
        Row: EquipaLeituraRow;
        Insert: Partial<EquipaLeituraRow> &
          Pick<EquipaLeituraRow, "versao_id" | "seccao_slug" | "email">;
        Update: Partial<EquipaLeituraRow>;
        Relationships: [];
      };
      equipa_validacoes: {
        Row: EquipaValidacaoRow;
        Insert: Partial<EquipaValidacaoRow> &
          Pick<EquipaValidacaoRow, "versao_id" | "pessoa_slug" | "email">;
        Update: Partial<EquipaValidacaoRow>;
        Relationships: [];
      };
      equipa_historico: {
        Row: EquipaHistoricoRow;
        Insert: Partial<EquipaHistoricoRow> & Pick<EquipaHistoricoRow, "email" | "acao">;
        Update: Partial<EquipaHistoricoRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      equipa_publicar_versao: {
        Args: { p_rotulo: string; p_data_rotulo: string; p_notas: string; p_email: string };
        Returns: string;
      };
    };
  };
};
