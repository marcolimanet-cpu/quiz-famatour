-- Plataforma interna /equipa (Famatour) — fase (b): conteúdo na base de dados.
-- Corre este ficheiro uma vez no SQL Editor do Supabase e depois corre
-- supabase/equipa-seed.sql para carregar a versão v1.
--
-- Modelo:
--   equipa_versoes  uma linha por versão do documento ("v1 · dezembro de 2026");
--                   só uma pode estar ativa.
--   equipa_seccoes  as 8 secções e o estado de cada uma, por versão.
--   equipa_blocos   o conteúdo (JSON validado pela app), um bloco por chave e versão.
--
-- Para publicar uma versão nova: copiar as linhas da versão anterior para uma
-- versão nova, editar, e só então marcá-la como ativa (a anterior fica no histórico).

create table if not exists public.equipa_versoes (
  id uuid primary key default gen_random_uuid(),
  rotulo text not null unique,
  data_rotulo text not null,
  notas text,
  ativa boolean not null default false,
  criada_em timestamptz not null default now()
);

-- Garante que nunca há duas versões ativas ao mesmo tempo.
create unique index if not exists equipa_versoes_so_uma_ativa
  on public.equipa_versoes (ativa) where ativa;

create table if not exists public.equipa_seccoes (
  versao_id uuid not null references public.equipa_versoes (id) on delete cascade,
  slug text not null,
  ordem integer not null,
  titulo text not null,
  curto text not null,
  descricao text not null,
  icone text not null,
  estado text not null check (estado in ('rascunho', 'em-validacao', 'aprovado')),
  estado_em timestamptz not null default now(),
  primary key (versao_id, slug)
);

create table if not exists public.equipa_blocos (
  versao_id uuid not null references public.equipa_versoes (id) on delete cascade,
  chave text not null check (
    chave in ('missao', 'visao', 'valores', 'pessoas', 'decisoes', 'cenarios', 'organizacao', 'pendentes')
  ),
  conteudo jsonb not null,
  atualizado_em timestamptz not null default now(),
  primary key (versao_id, chave)
);

-- Tal como em "participacoes": RLS ativo e sem políticas. Nesta fase só o
-- servidor da app lê (service role, que ignora RLS). Na fase (c), com login,
-- acrescentam-se políticas para a equipa autenticada (@famatour.pt).
alter table public.equipa_versoes enable row level security;
alter table public.equipa_seccoes enable row level security;
alter table public.equipa_blocos enable row level security;

comment on table public.equipa_blocos is
  'Conteúdo da plataforma /equipa. A estrutura de cada bloco é validada em src/lib/equipa/esquemas.ts; JSON inválido faz a app mostrar o conteúdo de arranque.';
