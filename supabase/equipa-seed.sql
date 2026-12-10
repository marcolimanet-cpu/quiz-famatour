-- GERADO por scripts/gerar-seed-equipa.ts. Não editar à mão: edita conteudo.ts e corre npm run equipa:seed.
-- Corre depois de supabase/equipa-schema.sql.

insert into public.equipa_versoes (rotulo, data_rotulo, notas, ativa)
values ($equipa$v1$equipa$, $equipa$dezembro de 2026$equipa$, $equipa$Versão inicial, a partir dos PDFs de dezembro de 2026.$equipa$, true)
on conflict (rotulo) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$inicio$equipa$, 0, $equipa$Início$equipa$, $equipa$Início$equipa$, $equipa$A bússola da equipa, em 2 minutos.$equipa$, $equipa$casa$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$missao$equipa$, 1, $equipa$Missão e Visão$equipa$, $equipa$Missão e Visão$equipa$, $equipa$Porque existimos e onde queremos chegar.$equipa$, $equipa$bussola$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$valores$equipa$, 2, $equipa$Valores$equipa$, $equipa$Valores$equipa$, $equipa$Quatro valores e o que significam no dia a dia.$equipa$, $equipa$estrela$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$organograma$equipa$, 3, $equipa$Organograma$equipa$, $equipa$Organograma$equipa$, $equipa$Quem é quem, quem reporta a quem.$equipa$, $equipa$organograma$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$autonomia$equipa$, 4, $equipa$Quem decide o quê$equipa$, $equipa$Quem decide o quê$equipa$, $equipa$Até onde cada pessoa decide e a quem pede aprovação.$equipa$, $equipa$balanca$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$decisoes$equipa$, 5, $equipa$Decisões na prática$equipa$, $equipa$Na prática$equipa$, $equipa$Três situações reais, passo a passo.$equipa$, $equipa$rota$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$organizacao$equipa$, 6, $equipa$Como nos organizamos$equipa$, $equipa$Como nos organizamos$equipa$, $equipa$Indicadores, responsabilidades e o filtro dos 4 pontos.$equipa$, $equipa$prancheta$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_seccoes (versao_id, slug, ordem, titulo, curto, descricao, icone, estado, estado_em)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$pendentes$equipa$, 7, $equipa$Pendentes e validação$equipa$, $equipa$Pendentes$equipa$, $equipa$O que ainda falta aprovar.$equipa$, $equipa$bandeira$equipa$, $equipa$em-validacao$equipa$, $equipa$2026-12-10T00:00:00+00:00$equipa$::timestamptz
on conflict (versao_id, slug) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$missao$equipa$, $equipa${
  "texto": "Ajudamos cada cliente a escolher a viagem certa e a vivê-la com confiança. Somos especialistas em cruzeiros, organizamos grupos acompanhados e criamos experiências próprias. Aconselhamos com base no que conhecemos e acompanhamos o cliente desde a primeira conversa até ao regresso.",
  "destaques": [
    "Escolher a viagem certa",
    "Vivê-la com confiança",
    "Acompanhar da primeira conversa ao regresso"
  ],
  "somos": [
    {
      "icone": "bussola",
      "texto": "Especialistas em cruzeiros"
    },
    {
      "icone": "equipa",
      "texto": "Grupos acompanhados"
    },
    {
      "icone": "estrela",
      "texto": "Experiências próprias"
    }
  ],
  "jornada": [
    "Primeira conversa",
    "A viagem",
    "O regresso"
  ]
}$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$visao$equipa$, $equipa${
  "texto": "Consolidar a Famatour como uma agência de referência em Portugal na venda de cruzeiros e na organização de viagens de grupo, reconhecida pela qualidade do aconselhamento, pela proximidade com os clientes e pelas experiências que cria.",
  "pilares": [
    {
      "icone": "visto",
      "titulo": "Qualidade do aconselhamento"
    },
    {
      "icone": "coracao",
      "titulo": "Proximidade com os clientes"
    },
    {
      "icone": "estrela",
      "titulo": "Experiências que criamos"
    }
  ]
}$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$valores$equipa$, $equipa$[
  {
    "slug": "espirito-de-equipa",
    "titulo": "Espírito de equipa",
    "icone": "equipa",
    "descricao": "Partilhamos informação, ajudamos a resolver problemas e garantimos que cada processo tem um responsável claro.",
    "naPratica": "Um cliente a quem a Carolina enviou uma proposta liga para a Famatour. A Fabiana atende, consulta o processo e responde se tiver a certeza. Regista a chamada e avisa logo a Carolina do que o cliente quer. A Carolina retoma o contacto com a informação toda e dá seguimento ao pedido.\n\nA regra para a equipa: quem atende ajuda logo no que consegue confirmar e garante que o pedido tem seguimento. A Carolina continua responsável pelo processo. Se estiver ausente e o prazo for apertado, a Fabiana assegura a resposta combinada entre a Carolina e o cliente.",
    "exemploValidado": true
  },
  {
    "slug": "iniciativa-e-melhoria",
    "titulo": "Iniciativa e melhoria",
    "icone": "lampada",
    "descricao": "Propomos melhorias, testamos ideias e corrigimos as causas dos erros que se repetem.",
    "naPratica": "A Fabiana repara que vários clientes perguntam se as bebidas e as gorjetas estão incluídas no orçamento do cruzeiro. Propõe acrescentar um resumo com o que está incluído e o que é pago à parte. Testa-o nas propostas da semana e, se as dúvidas diminuírem, partilha o modelo com a equipa para todos o usarem.\n\nAo preparar uma reserva, alguém da equipa verifica que um operador oferece um preço mais baixo para as mesmas condições ou que um fornecedor responde mais depressa a determinados pedidos. Quem deteta essa diferença partilha a informação com a equipa, para que, nas próximas reservas, todos saibam a quem vale a pena pedir cotação primeiro ou mais rápido.",
    "exemploValidado": true
  },
  {
    "slug": "transparencia-e-responsabilidade",
    "titulo": "Transparência e responsabilidade",
    "icone": "olho",
    "descricao": "Explicamos preços, condições e limitações com clareza. Quando surge um erro, comunicamo-lo cedo, assumimos a resolução e acompanhamos o caso até ficar fechado.",
    "naPratica": "Um casal pede à Fabiana um orçamento para um cruzeiro nas Caraíbas. Na proposta, ela discrimina o preço de tudo o que está incluído e do que não está incluído e é relevante. Explica as datas de pagamento e as condições de cancelamento. Assim, o cliente sabe quanto vai pagar e em que condições, antes de decidir.\n\nAo conferir uma reserva, a Rafaela deteta que o transfer de um cliente não foi reservado. Assim que se apercebe, liga ao cliente, assume o erro e informa que o valor do transfer é 100 €. O mesmo vale para a validade do passaporte: se a detetarmos depois de a reserva estar feita, é obrigatório ligar ao cliente e dizer: ‘O seu passaporte tem menos de 6 meses de validade, aconselhamos a que tire um novo.’",
    "exemploValidado": true
  },
  {
    "slug": "paixao-com-rigor",
    "titulo": "Paixão com rigor",
    "icone": "escudo",
    "descricao": "Conhecemos o que vendemos, confirmamos os detalhes antes de prometer e aconselhamos de acordo com o perfil de cada cliente.",
    "naPratica": "Uma família pede à Rafaela um cruzeiro num navio barato que viu nas redes sociais. Ao conversar com os pais, ela percebe que o navio não tem atividades adequadas para os filhos. Antes de fazer a reserva, explica com cuidado que aquele navio não é o indicado para aquela família. O mesmo se aplica a um itinerário que não deve ser feito numa determinada data.\n\nUm casal com dificuldades de locomoção quer fazer um cruzeiro pelas ilhas gregas. Antes de recomendar o itinerário, confirma-se com a companhia se há uma cabine adaptada disponível e explica-se ao casal que o itinerário implica algumas caminhadas.",
    "exemploValidado": true
  }
]$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$pessoas$equipa$, $equipa$[
  {
    "slug": "marco",
    "nome": "Marco Lima",
    "iniciais": "ML",
    "cargo": "CEO",
    "reportaA": null,
    "dirige": "Daniela Ferreira.",
    "funcoes": "Lidera a estratégia, os investimentos e as parcerias. Define os objetivos da empresa, os limites de decisão da equipa e o posicionamento das marcas.",
    "podeDecidir": "Alterações estruturais, contratações, investimentos fora do orçamento e compromissos acima da autonomia da Daniela. Comissões, exclusividades e mudanças ao modelo de parceria. Política de preços e margens.",
    "pedeAprovacao": "Ninguém acima. Quando uma decisão passa o nível da Daniela, decide o Marco.",
    "equipa": [
      "daniela"
    ]
  },
  {
    "slug": "daniela",
    "nome": "Daniela Ferreira",
    "iniciais": "DF",
    "cargo": "Diretora de Operações e Qualidade",
    "reportaA": "Marco Lima",
    "dirige": "Rafaela, Vera e Constança. Coordena a operação das três áreas.",
    "funcoes": "Acompanha prazos, satisfação dos clientes e erros recorrentes. Garante a aplicação dos procedimentos e resolve bloqueios entre áreas.",
    "podeDecidir": "Define prioridades, redistribui recursos, aprova procedimentos e decide como resolver falhas de serviço. Autoriza correções e compensações até ao seu limite.",
    "pedeAprovacao": "Ao Marco: alterações estruturais, contratações, investimentos fora do orçamento e compromissos acima da autonomia da Daniela.",
    "equipa": [
      "rafaela",
      "vera",
      "constanca"
    ]
  },
  {
    "slug": "rafaela",
    "nome": "Rafaela Silva",
    "iniciais": "RS",
    "cargo": "Diretora Comercial e de Produto",
    "reportaA": "Daniela Ferreira",
    "dirige": "Carolina e Fabiana. Orienta a equipa e define as prioridades comerciais.",
    "funcoes": "Acompanha a atividade comercial e orienta a equipa na escolha de produtos e na preparação de propostas. É a referência interna em navios, companhias e itinerários.",
    "podeDecidir": "Distribui pedidos e carteiras, escolhe os produtos a destacar, pede a revisão de propostas e aprova descontos até ao seu limite, respeitando a margem mínima.",
    "pedeAprovacao": "À Daniela: exceções acima do limite da Rafaela. Ao Marco, através da Daniela: alterações à política de preços e margens.",
    "equipa": [
      "carolina",
      "fabiana"
    ]
  },
  {
    "slug": "vera",
    "nome": "Vera Coelho",
    "iniciais": "VC",
    "cargo": "Diretora de Viagens de Grupo",
    "reportaA": "Daniela Ferreira",
    "dirige": "As pessoas que a Daniela afeta a cada grupo e os responsáveis pelo acompanhamento da viagem.",
    "funcoes": "Desenha programas, pede cotações, negoceia com fornecedores e organiza reservas, documentação, logística e acompanhamento.",
    "podeDecidir": "Ajusta horários, fornecedores e detalhes do programa dentro do orçamento e das condições aprovadas, respeitando o compromisso com o cliente.",
    "pedeAprovacao": "À Daniela: alterações relevantes, compensações acima do limite da Vera e compromissos dentro da autonomia da Daniela. Acima desse nível, decide o Marco.",
    "equipa": []
  },
  {
    "slug": "constanca",
    "nome": "Constança Almeida",
    "iniciais": "CA",
    "cargo": "Diretora de Desenvolvimento e Expansão dos Embaixadores CruiseLovers",
    "reportaA": "Daniela Ferreira",
    "dirige": "A atividade e o desenvolvimento da rede de embaixadores.",
    "funcoes": "Recruta e integra embaixadores, organiza a formação inicial e acompanha a atividade da rede. A Rafaela define como o comercial recebe e trata os pedidos da rede.",
    "podeDecidir": "Seleciona candidatos segundo os critérios aprovados e define o calendário de recrutamento dentro do plano.",
    "pedeAprovacao": "À Daniela: iniciativas fora do plano ou do orçamento. Ao Marco, através da Daniela: comissões, exclusividades e mudanças ao modelo de parceria.",
    "equipa": []
  },
  {
    "slug": "carolina",
    "nome": "Carolina Vilaça",
    "iniciais": "CV",
    "cargo": "Diretora de Propostas e Seguimento Comercial",
    "reportaA": "Rafaela Silva",
    "dirige": "O processo de propostas e seguimento comercial. A função pode começar sem equipa própria.",
    "funcoes": "Define modelos de proposta e propõe a frequência do seguimento. Aconselha os clientes que lhe são atribuídos e acompanha os pedidos.",
    "podeDecidir": "Prepara propostas, sugere alternativas, aplica condições aprovadas e fecha reservas dentro das regras em vigor.",
    "pedeAprovacao": "À Rafaela: exceções comerciais, descontos fora da autonomia da Carolina e alterações de prioridade que afetem a equipa.",
    "equipa": []
  },
  {
    "slug": "fabiana",
    "nome": "Fabiana Rodrigues",
    "iniciais": "FR",
    "cargo": "Diretora de Acompanhamento ao Cliente",
    "reportaA": "Rafaela Silva",
    "dirige": "O processo de acompanhamento após a reserva. A função pode começar sem equipa própria.",
    "funcoes": "Define os contactos e as verificações após a reserva, acompanha prazos e documentação e identifica falhas na passagem de informação.",
    "podeDecidir": "Gere os clientes que lhe são atribuídos, contacta clientes e fornecedores, pede correções e resolve pedidos de rotina dentro das condições contratadas.",
    "pedeAprovacao": "À Rafaela: exceções comerciais. Envolve a Daniela em falhas de serviço, custos extraordinários ou casos que abranjam várias áreas.",
    "equipa": []
  }
]$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$decisoes$equipa$, $equipa${
  "tipos": [
    {
      "slug": "descontos",
      "titulo": "Descontos e exceções comerciais",
      "icone": "margem",
      "degraus": [
        {
          "pessoa": "carolina",
          "decide": "Fecha a venda se o desconto estiver dentro das condições aprovadas."
        },
        {
          "pessoa": "rafaela",
          "decide": "Aprova descontos de exceção até ao seu limite, respeitando a margem mínima.",
          "limiteADefinir": true
        },
        {
          "pessoa": "daniela",
          "decide": "Decide as exceções acima do limite da Rafaela, dentro da sua autonomia.",
          "limiteADefinir": true
        },
        {
          "pessoa": "marco",
          "decide": "Aprova alterações à política de preços e margens (através da Daniela)."
        }
      ],
      "nota": "Fixar o desconto máximo e a margem mínima por reserva, para cada nível."
    },
    {
      "slug": "compensacoes",
      "titulo": "Correções e compensações",
      "icone": "balanca",
      "degraus": [
        {
          "pessoa": "vera",
          "decide": "Autoriza compensações nos grupos até ao seu limite.",
          "limiteADefinir": true
        },
        {
          "pessoa": "daniela",
          "decide": "Autoriza correções e compensações até ao seu limite.",
          "limiteADefinir": true
        },
        {
          "pessoa": "marco",
          "decide": "Decide o que ultrapassa a autonomia da Daniela."
        }
      ],
      "nota": "Pedidos de rotina: a Fabiana resolve-os dentro das condições contratadas e pede correções. Em falhas de serviço, custos extraordinários ou casos que abranjam várias áreas, envolve a Daniela."
    },
    {
      "slug": "fornecedores",
      "titulo": "Fornecedores e programas de grupo",
      "icone": "rota",
      "degraus": [
        {
          "pessoa": "vera",
          "decide": "Ajusta horários, fornecedores e detalhes do programa dentro do orçamento e das condições aprovadas."
        },
        {
          "pessoa": "daniela",
          "decide": "Aprova alterações relevantes e compromissos dentro da sua autonomia.",
          "limiteADefinir": true
        },
        {
          "pessoa": "marco",
          "decide": "Decide acima do nível da Daniela."
        }
      ],
      "nota": "Ainda por definir: quem pode aprovar depósitos, bloqueios de cabines e outros compromissos financeiros."
    },
    {
      "slug": "trabalho",
      "titulo": "Prioridades e organização do trabalho",
      "icone": "prancheta",
      "degraus": [
        {
          "pessoa": "rafaela",
          "decide": "Distribui pedidos e carteiras, escolhe os produtos a destacar e define as prioridades comerciais."
        },
        {
          "pessoa": "daniela",
          "decide": "Define prioridades, redistribui recursos, aprova procedimentos e resolve conflitos entre áreas."
        },
        {
          "pessoa": "marco",
          "decide": "Aprova alterações estruturais, contratações e investimentos fora do orçamento."
        }
      ]
    },
    {
      "slug": "embaixadores",
      "titulo": "Embaixadores CruiseLovers",
      "icone": "equipa",
      "degraus": [
        {
          "pessoa": "constanca",
          "decide": "Seleciona candidatos segundo os critérios aprovados e define o calendário de recrutamento dentro do plano."
        },
        {
          "pessoa": "daniela",
          "decide": "Aprova iniciativas fora do plano ou do orçamento."
        },
        {
          "pessoa": "marco",
          "decide": "Decide sobre comissões, exclusividades e mudanças ao modelo de parceria (através da Daniela)."
        }
      ]
    }
  ],
  "regraInformar": "Quem tem autonomia pode agir e informa a chefia quando o caso afeta outras áreas ou precisa de seguimento. Se a decisão ultrapassar um limite, prepara a solução e pede aprovação antes de comprometer a Famatour."
}$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$cenarios$equipa$, $equipa$[
  {
    "slug": "desconto",
    "titulo": "Um cliente pede um desconto",
    "situacao": "Um cliente pede um desconto numa reserva de cruzeiro.",
    "icone": "margem",
    "passos": [
      {
        "pessoa": "carolina",
        "tipo": "pergunta",
        "texto": "O desconto está dentro das condições aprovadas?"
      },
      {
        "pessoa": "carolina",
        "tipo": "decisao",
        "ramo": "Sim",
        "texto": "Fecha a venda."
      },
      {
        "pessoa": "rafaela",
        "tipo": "decisao",
        "ramo": "É uma exceção",
        "texto": "Decide até ao seu limite."
      },
      {
        "pessoa": "daniela",
        "tipo": "decisao",
        "ramo": "Acima do limite da Rafaela",
        "texto": "Decide, dentro da sua autonomia."
      }
    ],
    "resumo": "A Carolina fecha. A Rafaela decide as exceções. Acima disso, decide a Daniela."
  },
  {
    "slug": "cabines",
    "titulo": "A companhia troca cabines com varanda por exteriores",
    "situacao": "Uma companhia altera a cabine de um grupo: de varanda para exterior.",
    "icone": "rota",
    "passos": [
      {
        "pessoa": "vera",
        "tipo": "acao",
        "texto": "Contacta a companhia, negoceia alternativas e propõe uma solução."
      },
      {
        "pessoa": "vera",
        "tipo": "pergunta",
        "texto": "A mudança afeta o compromisso com o cliente, ou pede uma compensação acima do limite da Vera?"
      },
      {
        "pessoa": "vera",
        "tipo": "decisao",
        "ramo": "Não",
        "texto": "Segue com a solução dentro da sua autonomia."
      },
      {
        "pessoa": "daniela",
        "tipo": "decisao",
        "ramo": "Sim",
        "texto": "Decide o que a Famatour pode assumir."
      }
    ],
    "resumo": "A Vera negoceia e propõe. Se o compromisso com o cliente muda, quem decide é a Daniela."
  },
  {
    "slug": "dois-processos",
    "titulo": "Uma cliente da Fabiana está inscrita num grupo da Vera",
    "situacao": "A mesma cliente está em dois processos: acompanhamento e grupo.",
    "icone": "equipa",
    "passos": [
      {
        "pessoa": "fabiana",
        "tipo": "acao",
        "texto": "Mantém o contacto com a cliente e acompanha o pedido."
      },
      {
        "pessoa": "vera",
        "tipo": "decisao",
        "texto": "Decide sobre o programa e a operação do grupo."
      },
      {
        "pessoa": "daniela",
        "tipo": "decisao",
        "ramo": "Se as prioridades das duas áreas entrarem em conflito",
        "texto": "Resolve."
      }
    ],
    "resumo": "Cada uma fica com o seu papel. Se houver conflito entre áreas, a Daniela resolve."
  }
]$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$organizacao$equipa$, $equipa${
  "indicadores": [
    {
      "icone": "vendas",
      "titulo": "Vendas"
    },
    {
      "icone": "margem",
      "titulo": "Margem"
    },
    {
      "icone": "sorriso",
      "titulo": "Satisfação do cliente"
    },
    {
      "icone": "relogio",
      "titulo": "Cumprimento de prazos"
    },
    {
      "icone": "cadeado",
      "titulo": "Autonomia da equipa"
    }
  ],
  "indicadoresNota": "Rever os resultados com regularidade e atribuir responsáveis às ações de melhoria.",
  "partilhadas": [
    {
      "titulo": "Conteúdos",
      "texto": "A aprovação é atribuída a um responsável interno. A execução é articulada com o parceiro externo.",
      "responsavel": "A definir"
    },
    {
      "titulo": "Reclamações",
      "texto": "Identificar quem acompanha cada caso, informa o cliente e envolve a chefia quando necessário.",
      "responsavel": "A definir"
    },
    {
      "titulo": "Seguros",
      "texto": "Identificar quem acompanha cada caso, informa o cliente e envolve a chefia quando necessário.",
      "responsavel": "A definir"
    }
  ],
  "procedimentos": {
    "texto": "Registar quem assegura cada tarefa de rotina. Identificar quem recebe cada processo, em que prazo e com que informação.",
    "tarefas": [
      "Chamadas",
      "Documentação",
      "Consumíveis",
      "Marcação de formações"
    ]
  },
  "filtroProjeto": {
    "titulo": "Antes de avançar com um novo projeto",
    "perguntas": [
      {
        "icone": "alvo",
        "texto": "Reforça a nossa especialização?"
      },
      {
        "icone": "vendas",
        "texto": "Existe procura?"
      },
      {
        "icone": "margem",
        "texto": "Tem margem?"
      },
      {
        "icone": "escudo",
        "texto": "A equipa consegue entregá-lo com qualidade?"
      }
    ]
  }
}$equipa$::jsonb
on conflict (versao_id, chave) do nothing;

insert into public.equipa_blocos (versao_id, chave, conteudo)
select (select id from public.equipa_versoes where rotulo = $equipa$v1$equipa$), $equipa$pendentes$equipa$, $equipa$[
  {
    "titulo": "Limites de decisão por aprovar",
    "icone": "balanca",
    "itens": [
      {
        "titulo": "Descontos e margem",
        "detalhe": "Fixar o desconto máximo e a margem mínima por reserva, para cada nível de aprovação.",
        "quemDecide": "Marco"
      },
      {
        "titulo": "Correções e compensações",
        "detalhe": "Definir quanto cada função pode autorizar para resolver uma falha.",
        "quemDecide": "Marco"
      },
      {
        "titulo": "Fornecedores",
        "detalhe": "Definir quem pode aprovar depósitos, bloqueios de cabines e outros compromissos financeiros.",
        "quemDecide": "Marco"
      }
    ]
  },
  {
    "titulo": "Estrutura a validar",
    "icone": "organograma",
    "itens": [
      {
        "titulo": "Linhas de reporte",
        "detalhe": "Validar a chefia direta da Carolina e da Fabiana e a linha de reporte da Constança. Cada pessoa valida o seu cargo.",
        "quemDecide": "Cada pessoa, com o Marco"
      },
      {
        "titulo": "Daniela como COO",
        "detalhe": "Eventual passagem da Daniela a COO. É uma proposta para 2027.",
        "quemDecide": "Marco"
      }
    ]
  },
  {
    "titulo": "Responsáveis por atribuir",
    "icone": "prancheta",
    "itens": [
      {
        "titulo": "Conteúdos",
        "detalhe": "Atribuir a aprovação dos conteúdos a um responsável interno.",
        "quemDecide": "A definir"
      },
      {
        "titulo": "Reclamações e seguros",
        "detalhe": "Identificar quem acompanha cada caso.",
        "quemDecide": "A definir"
      },
      {
        "titulo": "Tarefas de rotina",
        "detalhe": "Registar quem assegura chamadas, documentação, consumíveis e marcação de formações.",
        "quemDecide": "A definir"
      }
    ]
  }
]$equipa$::jsonb
on conflict (versao_id, chave) do nothing;
