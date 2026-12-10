# Descobre o teu Destino — Famatour

Quiz gamificado (tipo BuzzFeed) que revela o destino de férias ideal do
cliente e recolhe dados para marketing personalizado da Famatour.

Stack: **Next.js 16 (App Router) + TypeScript + Tailwind CSS + Supabase**,
alojado na **Vercel**.

## Como correr localmente

```bash
npm install
cp .env.example .env.local   # preenche as variáveis, ver abaixo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Sem `SUPABASE_URL` e
`SUPABASE_SERVICE_ROLE_KEY` válidos o quiz corre até ao ecrã de contacto mas
falha ao gravar a participação (erro tratado, não crasha) — precisas de um
projeto Supabase real para ver o ecrã de resultado.

```bash
npm run build   # build de produção + verificação de tipos
npm run lint    # eslint
```

## Configurar a base de dados (Supabase)

1. Cria um projeto em [supabase.com](https://supabase.com).
2. No SQL Editor, corre o conteúdo de `supabase/schema.sql` — cria a tabela
   `participacoes` com tudo o que a app precisa.
3. Copia o URL do projeto e a **service role key** (Project Settings → API)
   para `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` no `.env.local`.

A app só acede à base de dados a partir do servidor (Server Actions e Route
Handlers) com a service role key — nunca há acesso à BD a partir do browser,
por isso não há RLS por policies a configurar nem chave anon em lado nenhum.

## Plataforma interna da equipa (/equipa)

Área interna com a Missão, Visão e Valores e o Modelo de Direção e Autonomia
(v1, dezembro de 2026). Tem login, registo de leituras e validações e
administração. Não aparece em pesquisas (`noindex`).

### Como funciona o acesso

O login (Supabase Auth, por código enviado por email) só prova **quem és**. Quem
pode entrar decide-se na tabela `equipa_membros`: um email que não esteja lá, ou
esteja inativo, não vê nada, mesmo com login válido. Só se envia código a membros
ativos, e só a emails `@famatour.pt`. Se algo não estiver configurado, ninguém
entra (falha "fechada").

### Configurar (uma vez)

1. **Base de dados.** No SQL Editor do Supabase, por esta ordem:
   `supabase/equipa-schema.sql`, `supabase/equipa-seed.sql`,
   `supabase/equipa-acesso.sql`. Podem ser corridos mais do que uma vez.
2. **Primeiro administrador.** Copia `supabase/equipa-primeiro-admin.sql.exemplo`,
   troca o email pelo teu (`@famatour.pt`, minúsculas) e corre-o. Os restantes
   membros adicionam-se depois na plataforma, em Administração > Membros.
3. **Variável de ambiente** `SUPABASE_ANON_KEY` (Project Settings > API > anon
   public), na Vercel e no `.env.local`. As outras já existem do quiz.
4. **Supabase > Authentication:**
   - Providers > Email: ligado. Desligar "Confirm email" não é preciso.
   - Email Templates > "Magic Link": acrescenta o código ao texto, por exemplo
     `O teu código: {{ .Token }}`. Sem isto o email só traz o link.
   - URL Configuration: em "Redirect URLs" junta
     `https://O-TEU-DOMINIO/equipa/auth/callback` (e `http://localhost:3000/equipa/auth/callback`
     para desenvolvimento).
   - **Importante:** o envio de emails de origem do Supabase tem um limite muito
     baixo (poucos emails por hora para o projeto todo). Para uma equipa a usar a
     sério, configura SMTP próprio em Authentication > SMTP Settings.

### Conteúdo e versões

O conteúdo vive na base de dados e é lido a cada pedido. Em Administração:

- **Participação:** quem já leu cada secção e quem validou a ficha.
- **Membros:** adicionar, ligar a uma ficha, tornar administrador, desativar.
- **Conteúdo:** estado das secções, limites de decisão ("A definir" até serem
  preenchidos), pendentes aprovados e um editor avançado (JSON validado).
- **Versões:** publicar uma versão nova copia a atual; leituras e validações
  recomeçam (pertencem a uma versão); a anterior fica no histórico.

Corrigir um erro de escrita não precisa de versão nova: edita o conteúdo sem
publicar. Publica só quando o modelo muda a sério.

Se a base de dados faltar ou um bloco tiver JSON inválido, a plataforma mostra o
conteúdo de arranque e avisa no rodapé, em vez de falhar. Para mudar o conteúdo
de arranque: edita `src/lib/equipa/conteudo.ts` e corre `npm run equipa:seed`
para regenerar `supabase/equipa-seed.sql`. A validação está em
`src/lib/equipa/esquemas.ts`.

## Variáveis de ambiente

Ver `.env.example` para a lista completa e comentada. Resumo:

| Variável | Para quê |
|---|---|
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Base de dados (server-only) |
| `NEXT_PUBLIC_SITE_URL` | Base dos links partilhados e do payload do webhook |
| `AUTOMATION_WEBHOOK_URL` | Webhook do Make.com (CRM/automação) |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` / `NEXT_PUBLIC_META_PIXEL_ID` | Analytics |
| `NEXT_PUBLIC_WHATSAPP_CONSULTOR_NUMERO` | Nº WhatsApp do consultor (formato internacional, sem `+`) |

## Fonte de verdade dos dados: o Excel

Todas as perguntas, opções e pontos vêm de `Quiz_Famatour_Destinos.xlsx`
(folhas `Destinos` e `Matriz_Pontos`), extraídos 1:1 para:

- `src/data/destinos.ts` — os 20 destinos
- `src/data/perguntas.ts` — as 12 perguntas (4 da Fase 1 + 2×4 da Fase 2, uma
  por cluster) com as suas opções e pontos por destino
- `src/data/perguntas-crm.ts` — as perguntas pós-resultado (não pontuam)

**Não editei nenhum ponto da matriz.** Se precisares de ajustar pesos, edita
diretamente `src/data/perguntas.ts` — está isolado dos componentes, como
pedido.

`src/data/conteudo-guia.ts` vem de um segundo ficheiro fonte,
`Guia_Destinos_Famatour.docx` (as 3 experiências, info prática, mala,
gastronomia, compras, cultura/etiqueta e dicionário de cada destino) — é
conteúdo real, não placeholder. Para atualizar, pede um novo `.docx` com a
mesma estrutura (título por destino em Heading 1, secções nos parágrafos
"a negrito", duas tabelas por destino) e eu extraio outra vez.

### Adaptação de texto (confirmada contigo)

3 perguntas da folha `Perguntas_CRM` usavam linguagem específica de
cruzeiros ("viagem de cruzeiro", "companhia de cruzeiros") e uma referia
"CruiseLovers" em vez de "Famatour". Foram adaptadas para linguagem
genérica de viagens em `src/data/perguntas-crm.ts` (a finalidade comercial
de cada pergunta manteve-se igual — só a palavra mudou). Ver o comentário no
topo desse ficheiro para o antes/depois exato.

## Identidade visual

O logótipo e a cor de azul (`#123572`, exata — extraída por pixel do
ficheiro real em famatour.pt) vêm do site oficial da Famatour:

- `public/images/brand/logo-azul.png` / `logo-branco.png` — lockup horizontal
  (ícone + "famatour"), fundo transparente
- `public/images/brand/marca-icon-azul.png` / `marca-icon-branco.png` — só o
  símbolo, para usos quadrados
- `src/components/BrandLogo.tsx` — componente que os usa (`variante="azul"`
  ou `"branco"` consoante o fundo)
- `src/app/icon.png`, `apple-icon.png`, `favicon.ico` — gerados a partir do
  símbolo

O dourado (`--color-dourado-*` em `globals.css`) não existe no site atual da
Famatour — é um acento que tinhas pedido explicitamente no briefing para dar
destaque a CTAs e à animação de seleção. Se preferires alinhar 100% com o
site (sem dourado), é só trocar essas variáveis.

## Lógica do jogo

`src/lib/scoring.ts` é o motor de pontuação (função pura, sem dependências
de UI ou de rede):

- **Fase 1** (4 perguntas gerais) decide o **cluster** vencedor — soma os
  pontos de todos os destinos de cada cluster e escolhe o maior.
- **Fase 2** mostra só as 2 perguntas de afinação do cluster vencedor.
- O **resultado final** é a soma de Fase 1 + Fase 2, ordenada, com top 3.
- **Desempate**: função `desempatar()` isolada (baralha aleatoriamente os
  empatados) — decisão de negócio em aberto, fácil de trocar por uma regra
  fixa mais tarde sem tocar no resto do motor.

Validado contra a folha "Simulador" do Excel (mesmo exemplo, mesmo
resultado: Maldivas 10, Rep. Dominicana 8, top 3 consistente).

O resultado é **sempre recalculado no servidor** a partir das respostas
cruas (`src/app/actions.ts`) — nunca confiamos num resultado vindo do
cliente, mesmo sendo um quiz de marketing sem grande incentivo a fazer
batota.

## RGPD

- O checkbox de consentimento CRM (`src/data/perguntas-crm.ts`, campo
  `consentimento`) está sempre desmarcado por defeito.
- As respostas da secção CRM só são gravadas se o consentimento vier a
  `true` — ver `submeterCrm` em `src/app/actions.ts`.
- A data/hora do consentimento é gravada em `consentimento_crm_em`.
- O acesso ao resultado do quiz nunca depende deste consentimento.

## Integração com automação (Make.com)

`src/lib/services/automation.ts` é o único sítio que sabe falar com a
ferramenta de automação externa — um POST JSON para
`AUTOMATION_WEBHOOK_URL`. Para trocar de ferramenta (HubSpot, Zapier,
outra), só este ficheiro muda. Três eventos distintos, pelo mesmo webhook
(o Make.com decide o que fazer com cada um a partir do campo `evento`):

- **`resultado_calculado`** — disparado sempre que o resultado é calculado
  (`criarParticipacao`), sem depender de consentimento CRM. É transacional:
  entrega o link do guia completo (`/guia/[destino]`) ao email/telemóvel
  que a pessoa acabou de dar precisamente para isso — não é "comunicações e
  ofertas personalizadas", por isso não precisa do checkbox de consentimento.
  Corre depois da resposta ser enviada ao browser (`after()` do Next.js),
  para não atrasar a revelação do resultado.
- **`crm_consentido`** — disparado só com consentimento CRM explícito
  (`submeterCrm`), com as respostas da secção CRM e os sinais de
  comportamento. Este sim alimenta marketing personalizado.
- **`crm_sem_consentimento`** — disparado quando a pessoa submete o
  formulário CRM mas não marca a checkbox de consentimento
  (`submeterCrm`). Só leva dados básicos de contacto (nome, email,
  telemóvel, destino, UTM, link do resultado) — nunca as respostas do
  formulário, que continuam a só existir com consentimento explícito (nem
  chegam a ser guardadas na BD). Existe para o Marco não perder o registo
  de que alguém respondeu, mesmo sem poder usar isso para marketing
  direto — por exemplo, configurando um email de aviso no Make.com a
  partir deste evento.

Falhas do evento `crm_consentido` ficam registadas em `webhook_enviado` /
`webhook_ultimo_erro` na tabela `participacoes`, para poderes reprocessar
manualmente. Falhas do `resultado_calculado` e do `crm_sem_consentimento`
só vão para o log (Vercel Runtime Logs) — são envios best-effort
complementares a dados que já ficam disponíveis por outra via (o link de
`/resultado/[id]`, e a própria participação já gravada na BD,
respetivamente), por isso não têm o mesmo peso de "perdi um lead" que o
`crm_consentido` tem.

## Sinais de comportamento

Gravados sem pedir nada ao utilizador, via `POST /api/sinais`
(`fetch(..., { keepalive: true })`, sobrevive ao fecho da página):

- Tempo de resposta por pergunta (`tempoRespostaSegundos` em cada resposta)
- Se o guia completo foi aberto (`/guia/[destino]`, a partir do botão
  "Descarrega o teu guia completo" ou do link enviado por email)
- Se o botão de partilha WhatsApp foi clicado
- Se o botão "falar com consultor" foi clicado (no resultado ou no guia)

## O guia completo (/guia/[destino])

Página pública e estática, com o mesmo conteúdo para toda a gente que
recebeu aquele destino — não tem nada específico do participante. O botão
no ecrã de resultado abre `/guia/[destino]?p={participacaoId}`; o `?p=` só
serve para registar o sinal "guia aberto" (`guia_aberto_completo`) daquela
participação — nunca é usado para mostrar dados dela na página, por isso
não há problema de privacidade em o link circular.

## Privacidade do link de resultado partilhado

O link `/resultado/[id]` é feito para ser partilhado publicamente
(WhatsApp, Instagram). `src/lib/participacoes.ts` só devolve o subconjunto
seguro dos dados (destino, top 3) — nunca nome, email, telemóvel ou
respostas do participante original. A saudação personalizada ("Marco, o teu
destino é...") só aparece no browser da própria pessoa, via `sessionStorage`
(nunca chega ao servidor nem a quem abre o link partilhado).

## Links absolutos e Open Graph

`src/lib/site-url.ts` (`urlBaseAbsoluta()`) é o único sítio que decide a
URL base do site, usado em todos os links partilhados (WhatsApp, Open
Graph) e no payload do webhook — prioriza `NEXT_PUBLIC_SITE_URL`, com o
host do próprio pedido HTTP como rede de segurança quando a variável não
está definida (ou definida como string vazia, que `??` sozinho não
apanhava — foi exatamente esse bug que partilhava links relativos tipo
`/resultado/xyz` no WhatsApp, sem protocolo nem domínio, por isso o
WhatsApp não os reconhecia como link nem gerava pré-visualização).

`/resultado/[id]` e `/guia/[destino]` têm `generateMetadata` com Open
Graph e Twitter Card específicos do destino (título, descrição, e
`og:image` a apontar para a foto real do destino) — a pré-visualização
com imagem ao colar o link no WhatsApp/Instagram/Facebook depende destas
tags, não só do link estar completo. A página inicial (`/`) usa o
`metadata` estático de `layout.tsx`, com um fallback próprio para o
domínio de produção (`quiz-famatour.vercel.app`) se `NEXT_PUBLIC_SITE_URL`
não estiver definida — ao contrário das páginas dinâmicas, o layout não
corre por pedido, por isso não tem acesso ao host real como rede de
segurança, só ao momento do build.

### Imagens de Open Graph (`public/images/og/`)

Todas as imagens usadas em `og:image` são versões dedicadas, geradas a
partir das fotos originais — nunca a foto "crua" diretamente, que tem
outra proporção e passa dos ~300KB que o WhatsApp aceita bem:

- `public/images/og/inicio.jpg` — a foto do ecrã inicial, recortada para
  1200x630 com o logótipo da Famatour composto por cima (a versão ao
  vivo do ecrã inicial mostra o logótipo como elemento HTML sobreposto,
  que uma imagem estática partilhada não tem como reproduzir sozinha).
- `public/images/og/destinos/{chave}.jpg` — a foto de cada um dos 20
  destinos, recortada para 1200x630 (sem logótipo).

Todas a 1200x630px, JPEG, sempre abaixo de 300KB. Gerados com um script
Python (PIL) que recorta ao centro para a proporção certa antes de
redimensionar, evitando distorcer a imagem — pede-me o script se
precisares de o voltar a correr (ex: depois de trocares o `inicio.jpg`
ou algum `1.jpg` de destino).

## Cartão de partilha (formato Stories)

O botão "Partilhar nas redes sociais" do ecrã de resultado
(`ShareButtons.tsx`) gera, em `src/lib/cartao-partilha.ts`, uma imagem
vertical 1080x1920 com a foto real do destino
(`/images/destinos/{chave}/1.jpg`), o logótipo da
Famatour e o nome do destino sobrepostos com gradiente.

- **Em telemóveis que suportam a Web Share API com ficheiros**
  (`navigator.canShare({ files })`) — a maioria dos Android/iOS recentes —
  abre a caixa nativa de partilha do sistema, onde a pessoa escolhe
  Instagram ou qualquer outra app. Não é possível abrir o Instagram
  diretamente nem pré-preencher a Story a partir do browser — é uma
  limitação da própria Web Share API, não desta implementação.
- **Em computador (ou telemóveis sem esse suporte)** a imagem é
  descarregada diretamente, com a instrução "Guarda esta imagem e
  publica-a na tua Story" visível por baixo do botão.

O comportamento real da caixa de partilha nativa (com o Instagram a
aparecer como opção) só é verificável num telemóvel a sério — o browser
headless usado em ambiente de desenvolvimento não tem apps instaladas
para o sistema oferecer, por isso só consigo validar aqui a lógica (deteção
de suporte, geração da imagem, fallback de download), não a experiência
final no ecrã do telemóvel.

## O que falta antes do lançamento

- **Imagens dos destinos — `1.jpg` completo.** Os 20 destinos já têm o
  `1.jpg` (imagem principal, fornecida pelo Marco), usado no ecrã de
  resultado e no topo do guia completo. `/public/images/quiz/` e
  `/public/images/hero/inicio.jpg` também já são imagens finais (Pexels e o
  Marco, respetivamente — créditos do Pexels em
  `public/images/quiz/CREDITOS.md`). O guia completo já não tem uma
  mini-galeria `2.jpg`/`3.jpg` — era só placeholder gerado por código
  (nunca chegou a ter fotos reais) e foi substituída pelos botões
  "Partilhar com um amigo" e "Falar com a Famatour" logo a seguir à
  introdução. Se um dia quiseres mesmo uma galeria de 3-5 fotos por
  destino, é uma funcionalidade nova a construir, não uma correção.
- **`tipoVisual` das perguntas.** Classificação inicial minha
  (texto/imagem) em `src/data/perguntas.ts` — valida depois de veres o
  protótipo com os dois tipos de cartão.
- **Coluna "Alinhado com catálogo Famatour"** da folha Destinos — validação
  de negócio, não fica representada no código.
- **Nº de WhatsApp do consultor** e **URL do webhook Make.com** — configurar
  via variáveis de ambiente antes de ativar em produção. Sem
  `AUTOMATION_WEBHOOK_URL`, o guia continua acessível pelo botão no
  resultado, só o envio automático por email fica em falta.
- **Verificação de cliente existente** — não implementada nesta fase
  (decisão tua: a base de clientes atual não está facilmente consultável).
  A estrutura de dados já tem `referrer_partilha_id` preparado para
  funcionalidades futuras de partilha em grupo.

## Estrutura do projeto

```
src/
  types/quiz.ts              tipos partilhados (usar `type`, nunca `interface`
                              — ver nota no topo do ficheiro)
  data/                       dados extraídos do Excel (fonte de verdade)
  lib/scoring.ts              motor de pontuação
  lib/mini-guia.ts            lógica da dica personalizada do mini-guia
  lib/supabase/               cliente Supabase + tipos da BD
  lib/services/automation.ts  webhook de CRM/automação
  lib/sinais.ts                sinais de comportamento (cliente)
  lib/analytics.ts             GA4 + Meta Pixel (cliente)
  app/actions.ts               Server Actions (criar participação, CRM)
  app/api/sinais/               Route Handler dos sinais de comportamento
  app/page.tsx                  landing + quiz (SPA cliente)
  app/resultado/[id]/           página de resultado pública/partilhável
  app/guia/[destino]/           guia completo do destino (público, sem dados do participante)
  components/quiz/              ecrãs e cartões do quiz
  components/resultado/         mini-guia (prévia), partilha, CRM, CTA consultor
  components/guia/              conteúdo do guia completo, botão "Guardar em PDF"
supabase/schema.sql            schema da tabela participacoes
```
