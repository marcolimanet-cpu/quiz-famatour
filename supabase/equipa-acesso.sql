-- Plataforma interna /equipa — fase (c): acesso, leituras e validações.
-- Corre depois de equipa-schema.sql (e do seed). Pode ser corrido mais do que uma vez.
--
-- Modelo de acesso: o login (Supabase Auth) só prova QUEM és (o email). Quem
-- pode entrar é decidido por esta tabela, equipa_membros. Um email que não
-- esteja aqui, ou que esteja inativo, não vê nada, mesmo que consiga fazer login.
-- A app lê e escreve sempre pelo servidor (service role), depois de verificar
-- a sessão e o membro. As tabelas têm RLS ativo e SEM políticas: a chave pública
-- (anon) não consegue ler nem escrever nada.

create table if not exists public.equipa_membros (
  email text primary key
    check (email = lower(email) and email ~ '^[^@\s]+@famatour\.pt$'),
  nome text not null,
  -- Liga o membro à sua ficha no organograma (slug em equipa_blocos 'pessoas').
  -- Só quem tem ficha pode validá-la. Null = não tem ficha (ex.: um assistente).
  pessoa_slug text,
  admin boolean not null default false,
  -- Desativar em vez de apagar: o registo de leituras e validações mantém-se.
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

-- Cada ficha só pode pertencer a uma conta.
create unique index if not exists equipa_membros_pessoa_unica
  on public.equipa_membros (pessoa_slug) where pessoa_slug is not null;

create table if not exists public.equipa_leituras (
  versao_id uuid not null references public.equipa_versoes (id) on delete cascade,
  seccao_slug text not null,
  email text not null references public.equipa_membros (email) on update cascade,
  lido_em timestamptz not null default now(),
  primary key (versao_id, seccao_slug, email)
);

-- Uma validação por ficha e versão: quem validou e quando.
create table if not exists public.equipa_validacoes (
  versao_id uuid not null references public.equipa_versoes (id) on delete cascade,
  pessoa_slug text not null,
  email text not null references public.equipa_membros (email) on update cascade,
  validado_em timestamptz not null default now(),
  primary key (versao_id, pessoa_slug)
);

-- Registo de alterações feitas na administração.
create table if not exists public.equipa_historico (
  id bigint generated always as identity primary key,
  em timestamptz not null default now(),
  email text not null,
  acao text not null,
  detalhe jsonb not null default '{}'::jsonb
);

alter table public.equipa_membros enable row level security;
alter table public.equipa_leituras enable row level security;
alter table public.equipa_validacoes enable row level security;
alter table public.equipa_historico enable row level security;

-- Publica uma versão nova: copia a ativa, torna a nova ativa e deixa a antiga no
-- histórico. Tudo numa transação. Como leituras e validações pertencem a uma
-- versão, a equipa volta a ter de ler e validar o que mudou.
create or replace function public.equipa_publicar_versao(
  p_rotulo text,
  p_data_rotulo text,
  p_notas text,
  p_email text
) returns uuid
language plpgsql
as $$
declare
  v_antiga uuid;
  v_nova uuid;
begin
  select id into v_antiga from public.equipa_versoes where ativa for update;
  if v_antiga is null then
    raise exception 'Não há nenhuma versão ativa.';
  end if;

  update public.equipa_versoes set ativa = false where id = v_antiga;

  insert into public.equipa_versoes (rotulo, data_rotulo, notas, ativa)
  values (p_rotulo, p_data_rotulo, p_notas, true)
  returning id into v_nova;

  insert into public.equipa_seccoes
    (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
  select v_nova, slug, ordem, titulo, curto, descricao, icone, estado, estado_em
  from public.equipa_seccoes where versao_id = v_antiga;

  insert into public.equipa_blocos (versao_id, chave, conteudo)
  select v_nova, chave, conteudo
  from public.equipa_blocos where versao_id = v_antiga;

  insert into public.equipa_historico (email, acao, detalhe)
  values (p_email, 'publicar_versao',
          jsonb_build_object('de', v_antiga, 'para', v_nova, 'rotulo', p_rotulo));

  return v_nova;
end;
$$;

-- Só o servidor (service role) pode chamar a função.
revoke execute on function public.equipa_publicar_versao(text, text, text, text) from public;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke execute on function public.equipa_publicar_versao(text, text, text, text) from anon, authenticated;
  end if;
end
$$;
