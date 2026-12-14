/*
  CONFIGURAÇÃO DO SITE — é aqui que se substitui tudo o que muda sem tocar no HTML.

  - Um campo vazio ("") significa "ainda não existe": o elemento correspondente fica escondido
    (ligações) ou mostra o espaço reservado (fotografias).
  - Caminhos de imagem são relativos à pasta do site, por exemplo "img/hero.jpg".
  - A lista de fotografias esperadas está em docs/IMAGENS.md.
*/
window.SITE_CONFIG = {

  /* ---------- Contacto ---------- */
  contact: {
    // Recebe os contactos de entrevistas, eventos e parcerias.
    email: "marcolima@famatour.pt",
    assunto: "Contacto através de marcolima.pt",
    corpo: "Olá Marco,\n\nEstou a preparar:\n\nGostava de fazer contigo:\n\n"
  },

  /* ---------- Ligações das marcas ---------- */
  links: {
    famatour: "https://www.famatour.pt",
    cruiseLovers: "https://www.cruiselovers.pt",  // vazio = a ligação não aparece
    // Redes pessoais (secção Contactos). Cola o endereço completo; vazio = a linha não aparece.
    whatsapp: "https://wa.me/351918969613",
    linkedin: "https://www.linkedin.com/in/marcolimapt/",
    instagram: "https://www.instagram.com/marcolima.pt/",
    facebook: "https://www.facebook.com/marco.lima.735"
  },

  /*
    ---------- «Quero organizar um cruzeiro» ----------
    Abre um email para contact.email, já com assunto e um guia do que a pessoa deve indicar.
  */
  viagem: {
    assunto: "Quero organizar um cruzeiro",
    corpo: "Olá Marco,\n\nQuero organizar um cruzeiro.\n\nNome:\nTelefone:\nDestino ou ideia:\nNúmero de pessoas:\nQuando:\n\nMais detalhes:\n"
  },

  /*
    ---------- Fotografias ----------
    src:   ficheiro da imagem (vazio = mostra o espaço reservado)
    alt:   texto alternativo — descreve o que a fotografia mostra, não o que "é" (obrigatório com src)
    focus: ponto de enquadramento no computador, "x% y%" (ex.: "50% 30%" mantém o topo da imagem)
    focusMobile: o mesmo, para telemóvel (opcional)
    w, h:  dimensões reais do ficheiro, para evitar saltos de layout (opcional, recomendado)
  */
  images: {
    hero:        { src: "img/hero.jpg", alt: "Marco Lima sorri para a câmara, de óculos e camisa escura, em frente à estrutura iluminada de um navio de cruzeiro ao entardecer", focus: "50% 60%", focusMobile: "50% 58%", w: 1066, h: 1600 },

    amazonia:    { src: "img/amazonia.jpg", alt: "Marco Lima, de boné do Cruise Lovers e casaco impermeável, debruçado num muro verde em frente a uma casa lilás com uma arara decorativa na parede", focus: "50% 50%", w: 900, h: 675 },
    japao:       { src: "img/japao.jpg", alt: "Marco Lima, de chapéu e óculos de sol, a caminhar diante de um portão vermelho e dourado de um templo japonês", focus: "50% 50%", w: 900, h: 675 },
    islandia:    { src: "img/islandia.jpg", alt: "Marco Lima, de óculos de sol e braços abertos, sobre as rochas junto a uma grande cascata na Islândia", focus: "50% 50%", w: 1200, h: 900 },
    ilhasGregas: { src: "img/ilhas-gregas.jpg", alt: "Marco Lima, de chapéu, óculos de sol e braços cruzados, com uma baía azul e um navio de cruzeiro ao fundo", focus: "50% 50%", w: 1000, h: 750 },
    golfoPersico:{ src: "img/golfo-persico.jpg", alt: "Marco Lima, de chapéu, óculos de sol e braços cruzados, diante de uma longa colunata branca com colunas douradas e um espelho de água", focus: "50% 50%", w: 901, h: 676 },
    caraibas:    { src: "img/caraibas.jpg", alt: "Marco Lima, de boné e óculos de sol, numa praia de areia clara com um grande navio de cruzeiro atracado ao fundo", focus: "50% 50%", w: 803, h: 602 },

    summitPrincipal: { src: "img/summit-premios-2025.jpg", alt: "Sete pessoas em palco, entre elas Marco Lima, a posar com as placas do Cruise Lovers Summit 2025, em frente ao ecrã do evento", focus: "50% 50%", w: 1500, h: 1000 },
    summit1: { src: "img/summit-palestra.jpg", alt: "Marco Lima a falar ao microfone, sentado, num painel do Cruise Lovers Summit, com a plateia ao fundo", focus: "50% 50%", w: 800, h: 600 },
    summit2: { src: "img/summit-painel.jpg", alt: "Painel de seis oradores sentados em bancos altos, perante a plateia, num salão do navio durante o Cruise Lovers Summit", focus: "50% 50%", w: 1000, h: 750 },
    summit3:     { src: "img/summit-convidados.jpg", alt: "Quatro convidados sentados em palco, entre eles Marco Lima, a sorrir durante o Cruise Lovers Summit 2025", focus: "50% 50%", w: 1000, h: 750 },
    padelJogos:  { src: "", alt: "", focus: "50% 50%", w: 1500, h: 1000 },
    padelGrupo:  { src: "img/cruise-padel-grupo.jpg", alt: "Grupo numeroso, todo vestido de preto, a acenar nas escadas do convés de um navio, atrás de duas bandeiras amarelas do Cruise Padel", focus: "50% 50%", w: 1500, h: 999 },
    f1:          { src: "img/f1-abu-dhabi.jpg", alt: "Marco Lima, de chapéu, óculos de sol e camisa coral, de braços cruzados, ao lado de um monolugar de Fórmula 1 com as cores da MSC exposto no convés de um navio", focus: "50% 50%", w: 1400, h: 1050 },
    realty:      { src: "img/realty-one-group.jpg", alt: "Grande grupo de pessoas reunido num salão do navio, com duas bandeiras amarelas da Realty ONE Group", focus: "50% 50%", w: 1400, h: 1050 },

    ep0:         { src: "img/diario-virgin.jpg", alt: "Marco Lima a falar para a câmara, sentado a uma mesa, em frente a uma estante com maquetas de navios e uma boia com a inscrição Cruise Lovers", focus: "50% 40%", w: 1200, h: 900 },
    ep1:         { src: "img/diario-valletta.jpg", alt: "Marco Lima, de t-shirt preta e mãos juntas, em frente a uma estante com miniaturas de navios.", focus: "50% 30%", w: 1200, h: 900 },
    ep2:         { src: "img/diario-desde.jpg", alt: "Marco Lima, de fato azul e mãos cruzadas, em frente a uma estante com miniaturas de navios.", focus: "50% 30%", w: 1200, h: 900 },
    ep3:         { src: "img/diario-4.jpg", alt: "Marco Lima, de t-shirt preta e mãos juntas, em frente a uma estante com miniaturas de navios.", focus: "50% 30%", w: 1200, h: 900 },
    ep4:         { src: "img/diario-5.jpg", alt: "Marco Lima, de fato azul, sentado a uma mesa, a falar para a câmara, com uma boia Cruise Lovers atrás.", focus: "50% 35%", w: 1200, h: 900 },
    ep5:         { src: "img/diario-6.jpg", alt: "Marco Lima, de casaco bege, sentado a uma mesa, a falar para a câmara, com uma boia Cruise Lovers atrás.", focus: "50% 35%", w: 1200, h: 900 }
  },

  /*
    ---------- O papel do Marco em cada projeto ----------
    Frases curtas, na primeira pessoa, com decisões concretas (o que escolheu, o que desenhou, o que decidiu).
    Vazio = a linha não aparece.
    Ex.: "Escolhi o itinerário e desenhei o programa de visitas em terra."
  */
  papel: {
    amazonia: "",
    japao: "",
    islandia: "",
    ilhasGregas: "",
    golfoPersico: "",
    caraibas: "",
    "summit-caso": "",
    "padel-caso": "",
    "f1-caso": "",
    "realty-caso": ""
  },

  /*
    ---------- Diário de Bordo ----------
    url: ligação do episódio. Se for YouTube (youtube.com ou youtu.be), o vídeo só é carregado
         depois de o visitante clicar em «Ver episódio». Qualquer outro endereço abre numa nova página.
         Vazio = o episódio aparece como «Em breve», sem botão de reprodução.
    A ordem é a mesma do HTML: 0 = Virgin e o buffet, 1 = Valletta, 2 = preço «desde».
  */
  episodios: [
    { url: "" },
    { url: "" },
    { url: "" }
  ],

  /* ---------- Recursos de imprensa (cada um só aparece quando preenchido) ---------- */
  imprensa: {
    biografia: "",        // ex.: "docs/biografia-marco-lima.pdf"
    fotografia: "",       // ex.: "img/imprensa/marco-lima.jpg" (alta resolução)
    entrevistas: [
      // { titulo: "Nome do podcast, jornal ou evento", url: "https://..." }
    ]
  }
};
