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
    cruiseLovers: "https://www.cruiselovers.pt"   // vazio = a ligação não aparece
  },

  /*
    ---------- Formulário «Quero organizar um cruzeiro» ----------
    endpoint: endereço que recebe o pedido (POST). Recomendado: um webhook do Make.com
              (cenário: "Custom webhook" → "Enviar email" para o endereço abaixo).
              Campos enviados: nome, email, telefone, descricao, origem, criadoEm.
              Vazio = ao enviar, abre o programa de email do visitante já preenchido (alternativa sem serviço externo).
    destino:  email que recebe os pedidos (usado na alternativa acima e na mensagem de erro).
  */
  formulario: {
    endpoint: "",
    destino: "marcolima@famatour.pt",
    assunto: "Pedido de cruzeiro — marcolima.pt"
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

    amazonia:    { src: "", alt: "", focus: "50% 50%", w: 1200, h: 900 },
    japao:       { src: "", alt: "", focus: "50% 50%", w: 1200, h: 900 },
    padel:       { src: "", alt: "", focus: "50% 50%", w: 1200, h: 900 },

    padelJogos:  { src: "", alt: "", focus: "50% 50%", w: 1500, h: 1000 },
    padelGrupo:  { src: "", alt: "", focus: "50% 40%", w: 1500, h: 1000 },

    ep0:         { src: "", alt: "", focus: "50% 50%", w: 1280, h: 720 },
    ep1:         { src: "", alt: "", focus: "50% 50%", w: 1280, h: 720 },
    ep2:         { src: "", alt: "", focus: "50% 50%", w: 1280, h: 720 }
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
    padel: "",
    "padel-caso": ""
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
