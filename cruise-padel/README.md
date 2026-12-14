# Cruise Padel 2027 · site (primeira versão)

Site estático (HTML/CSS/JS sem dependências), pensado para telemóvel e para carregar depressa.
Vive nesta pasta e não mexe no resto do repositório (o quiz da Famatour).

- Ver localmente: `python3 -m http.server 8099` nesta pasta e abrir http://localhost:8099
- Editar textos: `src/*.html` e depois `node build.mjs` (regera as páginas com cabeçalho/rodapé partilhados)
- Preços, email do formulário e endpoint: `assets/js/config.js`
- Campos pendentes: marcados a amarelo no site (botão «Revisão»); lista em `PENDENTES.md`
- Páginas: `/`, `/itinerario/`, `/edicao-2026/`, `/precos/`, `/faq/` e `/reservar/` (formulário único)
- O site está com `noindex` até ser publicado (remover em `build.mjs`)

## Formulário
Enquanto `endpoint` estiver vazio em `config.js`, o formulário valida e mostra a confirmação, mas **não envia nada** (e di-lo no ecrã).
Envia JSON por POST. O consentimento de marketing vai num campo separado (`aceita_marketing`) e nunca condiciona o pedido.

## Imagens e vídeo
Vêm do site atual (resolução máx. 1024 px nas fotos de 2026). Para a versão final, pedir os originais.
