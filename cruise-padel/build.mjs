// Gera as páginas estáticas a partir de src/*.html (cabeçalho, rodapé e metadados partilhados).
// Uso:  node build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const SITE = 'https://cruisepadel.pt'; // PENDENTE: domínio final
const NAV = [
  ['inicio', '/', 'Início'],
  ['itinerario', '/itinerario/', 'Itinerário'],
  ['edicao-2026', '/edicao-2026/', 'Edição 2026'],
  ['precos', '/precos/', 'Preços e condições'],
  ['faq', '/faq/', 'Perguntas frequentes'],
];

// {{p:texto|nota}} → campo pendente de validação (realçado no modo revisão)
const pend = (h) => h.replace(/\{\{p:(.+?)\|(.+?)\}\}/g, (_, t, n) => `<span class="pend" data-note="${n.replace(/"/g, '&quot;')}">${t}</span>`);

const icons = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

function header(cur, hero) {
  const links = NAV.map(([k, h, t]) => `<a href="${h}"${k === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<header class="hdr"><div class="wrap hdr__in">
<a class="brand" href="/" aria-label="Cruise Padel 2027 · início"><img src="/assets/img/logo-cruise-padel-nuestro.svg" alt="Cruise Padel by Pádel Nuestro" width="236" height="36"></a>
<nav class="nav" aria-label="Principal">${links}<a class="btn btn--sm" href="/reservar/"><span>Quero participar</span></a></nav>
<button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><span></span><span></span><span></span></button>
</div><nav class="mnav" id="mnav" aria-label="Menu móvel">${links}<a class="btn" href="/reservar/"><span>Quero participar ${icons.arrow}</span></a></nav></header>`;
}

const cta = `<section class="sec dark cta" aria-labelledby="cta-t"><div class="wrap">
<p class="eyebrow">2ª edição · 2027</p><h2 id="cta-t">Vem jogar no mar.</h2>
<p class="lede" style="margin-inline:auto">Diz-nos que queres vir e dizemos-te o resto. Sem compromisso: o pedido fica sujeito a confirmação de disponibilidade pela Famatour.</p>
<div class="actions"><a class="btn" href="/reservar/?tipo=reserva#pedido"><span>Quero participar ${icons.arrow}</span></a><a class="btn btn--ghost" href="/reservar/?tipo=info#pedido"><span>Quero informações</span></a></div>
</div></section>`;

const footer = `<footer class="ftr"><div class="wrap"><div class="ftr__g">
<div><img src="/assets/img/logo-cruise-padel-nuestro.svg" alt="Cruise Padel by Pádel Nuestro" width="236" height="36" loading="lazy"><p>Padel em terra, cruzeiro no Mediterrâneo e festa a bordo.<br>{{p:Organização Pádel Nuestro · reservas Famatour|Confirmar identificação da organização e da agência (nome legal, RNAVT) para o rodapé}}</p></div>
<div><h4>O site</h4><ul><li><a href="/itinerario/">Itinerário</a></li><li><a href="/edicao-2026/">Edição 2026</a></li><li><a href="/precos/">Preços e condições</a></li><li><a href="/faq/">Perguntas frequentes</a></li></ul></div>
<div><h4>Participar</h4><ul><li><a href="/reservar/?tipo=reserva#pedido">Pedir reserva</a></li><li><a href="/reservar/?tipo=info#pedido">Pedir informações</a></li></ul></div>
<div><h4>Contacto</h4><ul><li><a href="mailto:info@cruisepadel.com">{{p:info@cruisepadel.com|O site atual usa .com e .pt em sítios diferentes. Confirmar o email oficial}}</a></li><li><a href="https://cruisepadel.pt/politica-de-privacidade">{{p:Política de privacidade|Ligação ao texto atual, que ainda tem campos «a preencher» (NIF, morada, RNAVT)}}</a></li><li><a href="https://cruisepadel.pt/termos-e-condicoes">{{p:Termos e condições|Rever e confirmar o texto legal}}</a></li></ul></div>
</div><div class="ftr__b"><span>© 2027 Cruise Padel by Pádel Nuestro</span><span>Fotografias: edição de 2026, salvo indicação em contrário.</span></div></div></footer>
<div class="bar" aria-label="Acesso rápido"><a class="btn btn--ghost" href="/precos/"><span>Preços</span></a><a class="btn" href="/reservar/"><span>Quero participar</span></a></div>`;

function page(meta, body) {
  const url = SITE + meta.path;
  return `<!DOCTYPE html>
<html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${meta.title}</title><meta name="description" content="${meta.desc}">
<link rel="canonical" href="${url}"><meta name="theme-color" content="#050B3D">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_PT"><meta property="og:title" content="${meta.title}"><meta property="og:description" content="${meta.desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}${meta.og || '/img/navio-alto-mar.webp'}">
<meta name="robots" content="noindex,nofollow"><!-- PENDENTE: remover quando o site for publicado -->
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/barlow-condensed-800i.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/barlow-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css">${meta.head || ''}</head>
<body class="rev">
<a class="skip" href="#conteudo">Saltar para o conteúdo</a>
${header(meta.nav)}
<main id="conteudo">
${body}
${meta.noCta ? '' : cta}
</main>
${footer}
${meta.scripts || ''}<script src="/assets/js/config.js"></script>${(meta.extraJs || []).map((s) => `<script src="/assets/js/${s}" defer></script>`).join('')}<script src="/assets/js/main.js" defer></script>
</body></html>`;
}

for (const f of readdirSync('src').filter((f) => f.endsWith('.html'))) {
  const raw = readFileSync(join('src', f), 'utf8');
  const m = raw.match(/^<!--(\{[\s\S]*?\})-->\s*/);
  if (!m) throw new Error(f + ': falta o cabeçalho JSON');
  const meta = JSON.parse(m[1]);
  const html = page(meta, pend(raw.slice(m[0].length)));
  const out = meta.path === '/' ? 'index.html' : join(meta.path.slice(1), 'index.html');
  mkdirSync(dirname(out) || '.', { recursive: true });
  writeFileSync(out, pend(html)); // 2.ª passagem: marcas dentro do cabeçalho/rodapé
  console.log('✓', out);
}
