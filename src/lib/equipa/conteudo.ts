/**
 * Conteúdo da plataforma interna /equipa (v1, dezembro de 2026).
 *
 * FASE (a): os dados vivem aqui para podermos validar o design.
 * FASE (b): passam para a base de dados (tabelas equipa_*) e este ficheiro
 * fica só com os tipos e com o "seed" inicial. As páginas já consomem estes
 * dados através de funções, por isso a troca não obriga a mexer nos componentes.
 *
 * Regra: onde os PDFs dizem "por aprovar", mostramos "A definir". Nada de
 * valores inventados.
 */

export type Estado = "rascunho" | "em-validacao" | "aprovado";

export const ESTADOS: Record<Estado, { rotulo: string }> = {
  rascunho: { rotulo: "Rascunho" },
  "em-validacao": { rotulo: "Em validação" },
  aprovado: { rotulo: "Aprovado" },
};

export interface Versao {
  rotulo: string;
  /** Texto para mostrar, ex.: "dezembro de 2026". */
  dataRotulo: string;
}

const VERSAO_INICIAL: Versao = { rotulo: "v1", dataRotulo: "dezembro de 2026" };

export const NOMES_ICONE = [
  "casa",
  "bussola",
  "estrela",
  "organograma",
  "balanca",
  "rota",
  "prancheta",
  "bandeira",
  "coracao",
  "lampada",
  "olho",
  "escudo",
  "equipa",
  "visto",
  "seta-direita",
  "seta-cima",
  "seta-baixo",
  "menu",
  "fechar",
  "vendas",
  "margem",
  "sorriso",
  "relogio",
  "cadeado",
  "alvo",
] as const;

export type NomeIcone = (typeof NOMES_ICONE)[number];

/* ----------------------------- Secções ----------------------------- */

export interface Seccao {
  slug: string;
  href: string;
  titulo: string;
  curto: string;
  descricao: string;
  icone: NomeIcone;
  estado: Estado;
  /** Data (ISO) em que a secção entrou neste estado. */
  estadoEm: string;
}

const SECCOES_BASE: Omit<Seccao, "estadoEm">[] = [
  {
    slug: "inicio",
    href: "/equipa",
    titulo: "Início",
    curto: "Início",
    descricao: "A bússola da equipa, em 2 minutos.",
    icone: "casa",
    estado: "em-validacao",
  },
  {
    slug: "missao",
    href: "/equipa/missao",
    titulo: "Missão e Visão",
    curto: "Missão e Visão",
    descricao: "Porque existimos e onde queremos chegar.",
    icone: "bussola",
    estado: "em-validacao",
  },
  {
    slug: "valores",
    href: "/equipa/valores",
    titulo: "Valores",
    curto: "Valores",
    descricao: "Quatro valores e o que significam no dia a dia.",
    icone: "estrela",
    estado: "em-validacao",
  },
  {
    slug: "organograma",
    href: "/equipa/organograma",
    titulo: "Organograma",
    curto: "Organograma",
    descricao: "Quem é quem, quem reporta a quem.",
    icone: "organograma",
    estado: "em-validacao",
  },
  {
    slug: "autonomia",
    href: "/equipa/autonomia",
    titulo: "Quem decide o quê",
    curto: "Quem decide o quê",
    descricao: "Até onde cada pessoa decide e a quem pede aprovação.",
    icone: "balanca",
    estado: "em-validacao",
  },
  {
    slug: "decisoes",
    href: "/equipa/decisoes",
    titulo: "Decisões na prática",
    curto: "Na prática",
    descricao: "Três situações reais, passo a passo.",
    icone: "rota",
    estado: "em-validacao",
  },
  {
    slug: "organizacao",
    href: "/equipa/organizacao",
    titulo: "Como nos organizamos",
    curto: "Como nos organizamos",
    descricao: "Indicadores, responsabilidades e procedimentos de trabalho.",
    icone: "prancheta",
    estado: "em-validacao",
  },
  {
    slug: "pendentes",
    href: "/equipa/pendentes",
    titulo: "Pendentes e validação",
    curto: "Pendentes",
    descricao: "O que ainda falta aprovar.",
    icone: "bandeira",
    estado: "em-validacao",
  },
];

/* ------------------------- Missão, visão, valores ------------------------- */

export interface ItemIcone {
  icone: NomeIcone;
  texto: string;
}

export interface Missao {
  texto: string;
  destaques: string[];
  somos: ItemIcone[];
  jornada: string[];
}

export interface Visao {
  texto: string;
  pilares: { icone: NomeIcone; titulo: string }[];
}

const MISSAO: Missao = {
  texto:
    "Ajudamos cada cliente a escolher a viagem certa e a vivê-la com confiança. Somos especialistas em cruzeiros, organizamos grupos acompanhados e criamos experiências próprias. Aconselhamos com base no que conhecemos e acompanhamos o cliente desde a primeira conversa até ao regresso.",
  destaques: [
    "Escolher a viagem certa",
    "Vivê-la com confiança",
    "Acompanhar da primeira conversa ao regresso",
  ],
  somos: [
    { icone: "bussola", texto: "Especialistas em cruzeiros" },
    { icone: "equipa", texto: "Grupos acompanhados" },
    { icone: "estrela", texto: "Experiências próprias" },
  ],
  jornada: ["Primeira conversa", "A viagem", "O regresso"],
};

const VISAO: Visao = {
  texto:
    "Consolidar a Famatour como uma agência de referência em Portugal na venda de cruzeiros e na organização de viagens de grupo, reconhecida pela qualidade do aconselhamento, pela proximidade com os clientes e pelas experiências que cria.",
  pilares: [
    { icone: "visto", titulo: "Qualidade do aconselhamento" },
    { icone: "coracao", titulo: "Proximidade com os clientes" },
    { icone: "estrela", titulo: "Experiências que criamos" },
  ],
};

export interface Valor {
  slug: string;
  titulo: string;
  icone: NomeIcone;
  descricao: string;
  /** Exemplo concreto. Por defeito é uma proposta por validar. */
  naPratica: string;
  /** true quando o exemplo já vem da direção e deixa de ser "Exemplo proposto". */
  exemploValidado?: boolean;
}

const VALORES: Valor[] = [
  {
    slug: "espirito-de-equipa",
    titulo: "Espírito de equipa",
    icone: "equipa",
    descricao:
      "Partilhamos informação, ajudamos a resolver problemas e garantimos que cada processo tem um responsável claro.",
    naPratica:
      "Um cliente a quem a Carolina enviou uma proposta liga para a Famatour. A Fabiana atende, consulta o processo e responde se tiver a certeza. Regista a chamada e avisa logo a Carolina do que o cliente quer. A Carolina retoma o contacto com a informação toda e dá seguimento ao pedido.\n\nA regra para a equipa: quem atende ajuda logo no que consegue confirmar e garante que o pedido tem seguimento. A Carolina continua responsável pelo processo. Se estiver ausente e o prazo for apertado, a Fabiana assegura a resposta combinada entre a Carolina e o cliente.",
    exemploValidado: true,
  },
  {
    slug: "iniciativa-e-melhoria",
    titulo: "Iniciativa e melhoria",
    icone: "lampada",
    descricao:
      "Propomos melhorias, testamos ideias e corrigimos as causas dos erros que se repetem.",
    naPratica:
      "A Fabiana repara que vários clientes perguntam se as bebidas e as gorjetas estão incluídas no orçamento do cruzeiro. Propõe acrescentar um resumo com o que está incluído e o que é pago à parte. Testa-o nas propostas da semana e, se as dúvidas diminuírem, partilha o modelo com a equipa para todos o usarem.\n\nAo preparar uma reserva, alguém da equipa verifica que um operador oferece um preço mais baixo para as mesmas condições ou que um fornecedor responde mais depressa a determinados pedidos. Quem deteta essa diferença partilha a informação com a equipa, para que, nas próximas reservas, todos saibam a quem vale a pena pedir cotação primeiro ou mais rápido.",
    exemploValidado: true,
  },
  {
    slug: "transparencia-e-responsabilidade",
    titulo: "Transparência e responsabilidade",
    icone: "olho",
    descricao:
      "Explicamos preços, condições e limitações com clareza. Quando surge um erro, comunicamo-lo cedo, assumimos a resolução e acompanhamos o caso até ficar fechado.",
    naPratica:
      "Um casal pede à Fabiana um orçamento para um cruzeiro nas Caraíbas. Na proposta, ela discrimina o preço de tudo o que está incluído e do que não está incluído e é relevante. Explica as datas de pagamento e as condições de cancelamento. Assim, o cliente sabe quanto vai pagar e em que condições, antes de decidir.\n\nAo conferir uma reserva, a Rafaela deteta que o transfer de um cliente não foi reservado. Assim que se apercebe, liga ao cliente, assume o erro e informa que o valor do transfer é 100 €. O mesmo vale para a validade do passaporte: se a detetarmos depois de a reserva estar feita, é obrigatório ligar ao cliente e dizer: ‘O seu passaporte tem menos de 6 meses de validade, aconselhamos a que tire um novo.’",
    exemploValidado: true,
  },
  {
    slug: "paixao-com-rigor",
    titulo: "Paixão com rigor",
    icone: "escudo",
    descricao:
      "Conhecemos o que vendemos, confirmamos os detalhes antes de prometer e aconselhamos de acordo com o perfil de cada cliente.",
    naPratica:
      "Uma família pede à Rafaela um cruzeiro num navio barato que viu nas redes sociais. Ao conversar com os pais, ela percebe que o navio não tem atividades adequadas para os filhos. Antes de fazer a reserva, explica com cuidado que aquele navio não é o indicado para aquela família. O mesmo se aplica a um itinerário que não deve ser feito numa determinada data.\n\nUm casal com dificuldades de locomoção quer fazer um cruzeiro pelas ilhas gregas. Antes de recomendar o itinerário, confirma-se com a companhia se há uma cabine adaptada disponível e explica-se ao casal que o itinerário implica algumas caminhadas.",
    exemploValidado: true,
  },
];

/* ------------------------------ Pessoas ------------------------------ */

export interface Pessoa {
  slug: string;
  nome: string;
  iniciais: string;
  /** Caminho da fotografia em /public; sem foto, mostram-se as iniciais. */
  foto?: string;
  cargo: string;
  /** Nome de quem reporta; null para o topo da estrutura. */
  reportaA: string | null;
  dirige: string;
  funcoes: string;
  podeDecidir: string;
  pedeAprovacao: string;
  /** Filhos no organograma (slugs). */
  equipa: string[];
}

const PESSOAS: Pessoa[] = [
  {
    slug: "marco",
    nome: "Marco Lima",
    iniciais: "ML",
    foto: "/images/equipa/marco.png",
    cargo: "CEO",
    reportaA: null,
    dirige: "Daniela Ferreira.",
    funcoes:
      "Lidera a estratégia, os investimentos e as parcerias. Define os objetivos da empresa, os limites de decisão da equipa e o posicionamento das marcas.",
    podeDecidir:
      "Alterações estruturais, contratações, investimentos fora do orçamento e compromissos acima da autonomia da Daniela. Comissões, exclusividades e mudanças ao modelo de parceria. Política de preços e margens.",
    pedeAprovacao:
      "Ninguém acima. Quando uma decisão passa o nível da Daniela, decide o Marco.",
    equipa: ["daniela"],
  },
  {
    slug: "daniela",
    nome: "Daniela Ferreira",
    iniciais: "DF",
    foto: "/images/equipa/daniela.png",
    cargo: "Diretora de Operações e Qualidade",
    reportaA: "Marco Lima",
    dirige: "Rafaela, Vera e Constança. Coordena a operação das três áreas.",
    funcoes:
      "Acompanha prazos, satisfação dos clientes e erros recorrentes. Garante a aplicação dos procedimentos e resolve bloqueios entre áreas.",
    podeDecidir:
      "Define prioridades, redistribui recursos, aprova procedimentos e decide como resolver falhas de serviço. Autoriza correções e compensações até ao seu limite.",
    pedeAprovacao:
      "Ao Marco: alterações estruturais, contratações, investimentos fora do orçamento e compromissos acima da autonomia da Daniela.",
    equipa: ["rafaela", "vera", "constanca"],
  },
  {
    slug: "rafaela",
    nome: "Rafaela Silva",
    iniciais: "RS",
    foto: "/images/equipa/rafaela.png",
    cargo: "Diretora Comercial e de Produto",
    reportaA: "Daniela Ferreira",
    dirige: "Carolina e Fabiana. Orienta a equipa e define as prioridades comerciais.",
    funcoes:
      "Acompanha a atividade comercial e orienta a equipa na escolha de produtos e na preparação de propostas. É a referência interna em navios, companhias e itinerários.",
    podeDecidir:
      "Distribui pedidos e carteiras, escolhe os produtos a destacar, pede a revisão de propostas e aprova descontos até ao seu limite, respeitando a margem mínima.",
    pedeAprovacao:
      "À Daniela: exceções acima do limite da Rafaela. Ao Marco, através da Daniela: alterações à política de preços e margens.",
    equipa: ["carolina", "fabiana"],
  },
  {
    slug: "vera",
    nome: "Vera Coelho",
    iniciais: "VC",
    foto: "/images/equipa/vera.png",
    cargo: "Diretora de Viagens de Grupo",
    reportaA: "Daniela Ferreira",
    dirige:
      "As pessoas que a Daniela afeta a cada grupo e os responsáveis pelo acompanhamento da viagem.",
    funcoes:
      "Desenha programas, pede cotações, negoceia com fornecedores e organiza reservas, documentação, logística e acompanhamento.",
    podeDecidir:
      "Ajusta horários, fornecedores e detalhes do programa dentro do orçamento e das condições aprovadas, respeitando o compromisso com o cliente.",
    pedeAprovacao:
      "À Daniela: alterações relevantes, compensações acima do limite da Vera e compromissos dentro da autonomia da Daniela. Acima desse nível, decide o Marco.",
    equipa: [],
  },
  {
    slug: "constanca",
    nome: "Constança Almeida",
    iniciais: "CA",
    foto: "/images/equipa/constanca.png",
    cargo: "Diretora de Desenvolvimento e Expansão dos Embaixadores CruiseLovers",
    reportaA: "Daniela Ferreira",
    dirige: "A atividade e o desenvolvimento da rede de embaixadores.",
    funcoes:
      "Recruta e integra embaixadores, organiza a formação inicial e acompanha a atividade da rede. A Rafaela define como o comercial recebe e trata os pedidos da rede.",
    podeDecidir:
      "Seleciona candidatos segundo os critérios aprovados e define o calendário de recrutamento dentro do plano.",
    pedeAprovacao:
      "À Daniela: iniciativas fora do plano ou do orçamento. Ao Marco, através da Daniela: comissões, exclusividades e mudanças ao modelo de parceria.",
    equipa: [],
  },
  {
    slug: "carolina",
    nome: "Carolina Vilaça",
    iniciais: "CV",
    foto: "/images/equipa/carolina.png",
    cargo: "Diretora de Propostas e Seguimento Comercial",
    reportaA: "Rafaela Silva",
    dirige:
      "O processo de propostas e seguimento comercial. A função pode começar sem equipa própria.",
    funcoes:
      "Define modelos de proposta e propõe a frequência do seguimento. Aconselha os clientes que lhe são atribuídos e acompanha os pedidos.",
    podeDecidir:
      "Prepara propostas, sugere alternativas, aplica condições aprovadas e fecha reservas dentro das regras em vigor.",
    pedeAprovacao:
      "À Rafaela: exceções comerciais, descontos fora da autonomia da Carolina e alterações de prioridade que afetem a equipa.",
    equipa: [],
  },
  {
    slug: "fabiana",
    nome: "Fabiana Rodrigues",
    iniciais: "FR",
    foto: "/images/equipa/fabiana.png",
    cargo: "Diretora de Acompanhamento ao Cliente",
    reportaA: "Rafaela Silva",
    dirige:
      "O processo de acompanhamento após a reserva. A função pode começar sem equipa própria.",
    funcoes:
      "Define os contactos e as verificações após a reserva, acompanha prazos e documentação e identifica falhas na passagem de informação.",
    podeDecidir:
      "Gere os clientes que lhe são atribuídos, contacta clientes e fornecedores, pede correções e resolve pedidos de rotina dentro das condições contratadas.",
    pedeAprovacao:
      "À Rafaela: exceções comerciais. Envolve a Daniela em falhas de serviço, custos extraordinários ou casos que abranjam várias áreas.",
    equipa: [],
  },
];

/* --------------------------- Quem decide o quê --------------------------- */

export interface DegrauDecisao {
  pessoa: string; // slug
  /** O que esta pessoa decide neste tipo de decisão. */
  decide: string;
  /** Limite que ainda não está aprovado → mostra "A definir". */
  limiteADefinir?: boolean;
}

export interface TipoDecisao {
  slug: string;
  titulo: string;
  icone: NomeIcone;
  /** Do primeiro nível (mais perto do cliente) até ao topo. */
  degraus: DegrauDecisao[];
  nota?: string;
}

const DECISOES: TipoDecisao[] = [
  {
    slug: "descontos",
    titulo: "Descontos e exceções comerciais",
    icone: "margem",
    degraus: [
      {
        pessoa: "carolina",
        decide: "Fecha a venda se o desconto estiver dentro das condições aprovadas.",
      },
      {
        pessoa: "rafaela",
        decide: "Aprova descontos de exceção até ao seu limite, respeitando a margem mínima.",
        limiteADefinir: true,
      },
      {
        pessoa: "daniela",
        decide: "Decide as exceções acima do limite da Rafaela, dentro da sua autonomia.",
        limiteADefinir: true,
      },
      {
        pessoa: "marco",
        decide: "Aprova alterações à política de preços e margens (através da Daniela).",
      },
    ],
    nota: "Fixar o desconto máximo e a margem mínima por reserva, para cada nível.",
  },
  {
    slug: "compensacoes",
    titulo: "Correções e compensações",
    icone: "balanca",
    degraus: [
      {
        pessoa: "vera",
        decide: "Autoriza compensações nos grupos até ao seu limite.",
        limiteADefinir: true,
      },
      {
        pessoa: "daniela",
        decide: "Autoriza correções e compensações até ao seu limite.",
        limiteADefinir: true,
      },
      {
        pessoa: "marco",
        decide: "Decide o que ultrapassa a autonomia da Daniela.",
      },
    ],
    nota: "Pedidos de rotina: a Fabiana resolve-os dentro das condições contratadas e pede correções. Em falhas de serviço, custos extraordinários ou casos que abranjam várias áreas, envolve a Daniela.",
  },
  {
    slug: "fornecedores",
    titulo: "Fornecedores e programas de grupo",
    icone: "rota",
    degraus: [
      {
        pessoa: "vera",
        decide:
          "Ajusta horários, fornecedores e detalhes do programa dentro do orçamento e das condições aprovadas.",
      },
      {
        pessoa: "daniela",
        decide:
          "Aprova alterações relevantes e compromissos dentro da sua autonomia.",
        limiteADefinir: true,
      },
      {
        pessoa: "marco",
        decide: "Decide acima do nível da Daniela.",
      },
    ],
    nota: "Ainda por definir: quem pode aprovar depósitos, bloqueios de cabines e outros compromissos financeiros.",
  },
  {
    slug: "trabalho",
    titulo: "Prioridades e organização do trabalho",
    icone: "prancheta",
    degraus: [
      {
        pessoa: "rafaela",
        decide:
          "Distribui pedidos e carteiras, escolhe os produtos a destacar e define as prioridades comerciais.",
      },
      {
        pessoa: "daniela",
        decide:
          "Define prioridades, redistribui recursos, aprova procedimentos e resolve conflitos entre áreas.",
      },
      {
        pessoa: "marco",
        decide:
          "Aprova alterações estruturais, contratações e investimentos fora do orçamento.",
      },
    ],
  },
  {
    slug: "embaixadores",
    titulo: "Embaixadores CruiseLovers",
    icone: "equipa",
    degraus: [
      {
        pessoa: "constanca",
        decide:
          "Seleciona candidatos segundo os critérios aprovados e define o calendário de recrutamento dentro do plano.",
      },
      {
        pessoa: "daniela",
        decide: "Aprova iniciativas fora do plano ou do orçamento.",
      },
      {
        pessoa: "marco",
        decide:
          "Decide sobre comissões, exclusividades e mudanças ao modelo de parceria (através da Daniela).",
      },
    ],
  },
];

const REGRA_INFORMAR: string =
  "Quem tem autonomia pode agir e informa a chefia quando o caso afeta outras áreas ou precisa de seguimento. Se a decisão ultrapassar um limite, prepara a solução e pede aprovação antes de comprometer a Famatour.";

/* --------------------------- Decisões na prática --------------------------- */

export type TipoPasso = "acao" | "pergunta" | "decisao";

export interface Passo {
  pessoa: string; // slug
  tipo: TipoPasso;
  texto: string;
  /** Texto do ramo que leva a este passo, por ex. "Se for uma exceção". */
  ramo?: string;
}

export interface Cenario {
  slug: string;
  titulo: string;
  situacao: string;
  icone: NomeIcone;
  passos: Passo[];
  resumo: string;
}

const CENARIOS: Cenario[] = [
  {
    slug: "desconto",
    titulo: "Um cliente pede um desconto",
    situacao: "Um cliente pede um desconto numa reserva de cruzeiro.",
    icone: "margem",
    passos: [
      {
        pessoa: "carolina",
        tipo: "pergunta",
        texto: "O desconto está dentro das condições aprovadas?",
      },
      {
        pessoa: "carolina",
        tipo: "decisao",
        ramo: "Sim",
        texto: "Fecha a venda.",
      },
      {
        pessoa: "rafaela",
        tipo: "decisao",
        ramo: "É uma exceção",
        texto: "Decide até ao seu limite.",
      },
      {
        pessoa: "daniela",
        tipo: "decisao",
        ramo: "Acima do limite da Rafaela",
        texto: "Decide, dentro da sua autonomia.",
      },
    ],
    resumo: "A Carolina fecha. A Rafaela decide as exceções. Acima disso, decide a Daniela.",
  },
  {
    slug: "cabines",
    titulo: "A companhia troca cabines com varanda por exteriores",
    situacao: "Uma companhia altera a cabine de um grupo: de varanda para exterior.",
    icone: "rota",
    passos: [
      {
        pessoa: "vera",
        tipo: "acao",
        texto: "Contacta a companhia, negoceia alternativas e propõe uma solução.",
      },
      {
        pessoa: "vera",
        tipo: "pergunta",
        texto:
          "A mudança afeta o compromisso com o cliente, ou pede uma compensação acima do limite da Vera?",
      },
      {
        pessoa: "vera",
        tipo: "decisao",
        ramo: "Não",
        texto: "Segue com a solução dentro da sua autonomia.",
      },
      {
        pessoa: "daniela",
        tipo: "decisao",
        ramo: "Sim",
        texto: "Decide o que a Famatour pode assumir.",
      },
    ],
    resumo: "A Vera negoceia e propõe. Se o compromisso com o cliente muda, quem decide é a Daniela.",
  },
  {
    slug: "dois-processos",
    titulo: "Uma cliente da Fabiana está inscrita num grupo da Vera",
    situacao: "A mesma cliente está em dois processos: acompanhamento e grupo.",
    icone: "equipa",
    passos: [
      {
        pessoa: "fabiana",
        tipo: "acao",
        texto: "Mantém o contacto com a cliente e acompanha o pedido.",
      },
      {
        pessoa: "vera",
        tipo: "decisao",
        texto: "Decide sobre o programa e a operação do grupo.",
      },
      {
        pessoa: "daniela",
        tipo: "decisao",
        ramo: "Se as prioridades das duas áreas entrarem em conflito",
        texto: "Resolve.",
      },
    ],
    resumo: "Cada uma fica com o seu papel. Se houver conflito entre áreas, a Daniela resolve.",
  },
];

/* ---------------------------- Como nos organizamos ---------------------------- */

const INDICADORES: Indicador[] = [
  { icone: "vendas", titulo: "Vendas" },
  { icone: "margem", titulo: "Margem" },
  { icone: "sorriso", titulo: "Satisfação do cliente" },
  { icone: "relogio", titulo: "Cumprimento de prazos" },
  { icone: "cadeado", titulo: "Autonomia da equipa" },
];

const INDICADORES_NOTA: string =
  "Rever os resultados com regularidade e atribuir responsáveis às ações de melhoria.";

export interface Indicador {
  icone: NomeIcone;
  titulo: string;
}

export interface Procedimentos {
  texto: string;
  tarefas: string[];
}

export interface FiltroProjeto {
  titulo: string;
  perguntas: ItemIcone[];
}

export interface Partilhada {
  titulo: string;
  texto: string;
  /** Responsável ainda por atribuir. */
  responsavel: string;
}

const PARTILHADAS: Partilhada[] = [
  {
    titulo: "Conteúdos",
    texto:
      "A aprovação é atribuída a um responsável interno. A execução é articulada com o parceiro externo.",
    responsavel: "Marco Lima",
  },
  {
    titulo: "Reclamações",
    texto:
      "Identificar quem acompanha cada caso, informa o cliente e envolve a chefia quando necessário.",
    responsavel: "Vera Coelho",
  },
  {
    titulo: "Seguros",
    texto:
      "Identificar quem acompanha cada caso, informa o cliente e envolve a chefia quando necessário.",
    responsavel: "Vera Coelho",
  },
];

const PROCEDIMENTOS: Procedimentos = {
  texto:
    "Registar quem assegura cada tarefa de rotina. Identificar quem recebe cada processo, em que prazo e com que informação.",
  tarefas: ["Chamadas", "Documentação", "Consumíveis", "Marcação de formações"],
};

const FILTRO_PROJETO: FiltroProjeto = {
  titulo: "Antes de avançar com um novo projeto",
  perguntas: [
    { icone: "alvo", texto: "Reforça a nossa especialização?" },
    { icone: "vendas", texto: "Existe procura?" },
    { icone: "margem", texto: "Tem margem?" },
    { icone: "escudo", texto: "A equipa consegue entregá-lo com qualidade?" },
  ],
};

/* ------------------------------ Pendentes ------------------------------ */

export interface Pendente {
  titulo: string;
  detalhe: string;
  quemDecide: string;
}

export interface GrupoPendentes {
  titulo: string;
  icone: NomeIcone;
  itens: Pendente[];
}

const PENDENTES: GrupoPendentes[] = [
  {
    titulo: "Limites de decisão por aprovar",
    icone: "balanca",
    itens: [
      {
        titulo: "Descontos e margem",
        detalhe:
          "Fixar o desconto máximo e a margem mínima por reserva, para cada nível de aprovação.",
        quemDecide: "Marco",
      },
      {
        titulo: "Correções e compensações",
        detalhe: "Definir quanto cada função pode autorizar para resolver uma falha.",
        quemDecide: "Marco",
      },
      {
        titulo: "Fornecedores",
        detalhe:
          "Definir quem pode aprovar depósitos, bloqueios de cabines e outros compromissos financeiros.",
        quemDecide: "Marco",
      },
    ],
  },
  {
    titulo: "Estrutura a validar",
    icone: "organograma",
    itens: [
      {
        titulo: "Linhas de reporte",
        detalhe:
          "Validar a chefia direta da Carolina e da Fabiana e a linha de reporte da Constança. Cada pessoa valida o seu cargo.",
        quemDecide: "Cada pessoa, com o Marco",
      },
      {
        titulo: "Daniela como COO",
        detalhe: "Eventual passagem da Daniela a COO. É uma proposta para 2027.",
        quemDecide: "Marco",
      },
    ],
  },
  {
    titulo: "Responsáveis por atribuir",
    icone: "prancheta",
    itens: [
      {
        titulo: "Tarefas de rotina",
        detalhe:
          "Registar quem assegura chamadas, documentação, consumíveis e marcação de formações.",
        quemDecide: "A definir",
      },
    ],
  },
];

/* ------------------------- Conteúdo completo ------------------------- */

export interface Organizacao {
  indicadores: Indicador[];
  indicadoresNota: string;
  partilhadas: Partilhada[];
  procedimentos: Procedimentos;
  filtroProjeto: FiltroProjeto;
}

export interface Decisoes {
  tipos: TipoDecisao[];
  regraInformar: string;
}

/** Os blocos que vivem na base de dados (tabela equipa_blocos). */
export interface BlocosEquipa {
  missao: Missao;
  visao: Visao;
  valores: Valor[];
  pessoas: Pessoa[];
  decisoes: Decisoes;
  cenarios: Cenario[];
  organizacao: Organizacao;
  pendentes: GrupoPendentes[];
}

export const CHAVES_BLOCOS = [
  "missao",
  "visao",
  "valores",
  "pessoas",
  "decisoes",
  "cenarios",
  "organizacao",
  "pendentes",
] as const satisfies readonly (keyof BlocosEquipa)[];

export interface ConteudoEquipa extends BlocosEquipa {
  versao: Versao;
  seccoes: Seccao[];
  /** De onde vieram os dados: útil para avisar quando é só o conteúdo de arranque. */
  origem: "base-de-dados" | "ficheiro";
}

const ESTADO_EM_INICIAL = "2026-12-10T00:00:00+00:00";

/**
 * Conteúdo de arranque (v1). Serve de "seed" para a base de dados
 * (npm run equipa:seed) e de rede de segurança se a base de dados não
 * estiver disponível.
 */
export const CONTEUDO_INICIAL: ConteudoEquipa = {
  versao: VERSAO_INICIAL,
  seccoes: SECCOES_BASE.map((s) => ({ ...s, estadoEm: ESTADO_EM_INICIAL })),
  missao: MISSAO,
  visao: VISAO,
  valores: VALORES,
  pessoas: PESSOAS,
  decisoes: { tipos: DECISOES, regraInformar: REGRA_INFORMAR },
  cenarios: CENARIOS,
  organizacao: {
    indicadores: INDICADORES,
    indicadoresNota: INDICADORES_NOTA,
    partilhadas: PARTILHADAS,
    procedimentos: PROCEDIMENTOS,
    filtroProjeto: FILTRO_PROJETO,
  },
  pendentes: PENDENTES,
  origem: "ficheiro",
};
