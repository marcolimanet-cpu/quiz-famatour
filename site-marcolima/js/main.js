/* Aplica js/config.js ao HTML. Sem dependências. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---- Ligações das marcas: sem endereço, a ligação não aparece ---- */
  var links = C.links || {};
  $$("[data-link]").forEach(function (a) {
    var url = links[a.getAttribute("data-link")];
    if (url) { a.href = url; } else { a.hidden = true; }
  });

  /* ---- Email ---- */
  var ct = C.contact || {};
  $$("[data-mailto]").forEach(function (a) {
    if (!ct.email) { a.hidden = true; return; }
    var q = [];
    if (ct.assunto) q.push("subject=" + encodeURIComponent(ct.assunto));
    if (ct.corpo) q.push("body=" + encodeURIComponent(ct.corpo));
    a.href = "mailto:" + ct.email + (q.length ? "?" + q.join("&") : "");
  });

  /* ---- Fotografias ---- */
  function setImg(fig, cfg, eager) {
    if (!cfg || !cfg.src) return false;
    var img = new Image();
    img.src = cfg.src;
    img.alt = cfg.alt || "";
    if (cfg.w) img.width = cfg.w;
    if (cfg.h) img.height = cfg.h;
    img.decoding = "async";
    if (eager) { img.fetchPriority = "high"; } else { img.loading = "lazy"; }
    if (cfg.focus) fig.style.setProperty("--focus", cfg.focus);
    if (cfg.focusMobile) fig.style.setProperty("--focus-m", cfg.focusMobile);
    img.onerror = function () { img.remove(); fig.classList.remove("tem-img"); };
    fig.appendChild(img);
    fig.classList.add("tem-img");
    return true;
  }
  var imgs = C.images || {};
  $$("[data-slot]").forEach(function (fig) {
    var k = fig.getAttribute("data-slot");
    setImg(fig, imgs[k], k === "hero");
  });

  /* ---- Papel do Marco em cada projeto ---- */
  var papel = C.papel || {};
  $$("[data-papel]").forEach(function (p) {
    var t = papel[p.getAttribute("data-papel")];
    if (t) p.textContent = t;
  });

  /* ---- Episódios do Diário de Bordo ---- */
  function youtubeId(u) {
    try {
      var x = new URL(u);
      if (/(^|\.)youtu\.be$/.test(x.hostname)) return x.pathname.slice(1).split("/")[0];
      if (/(^|\.)youtube(-nocookie)?\.com$/.test(x.hostname)) {
        if (x.searchParams.get("v")) return x.searchParams.get("v");
        var m = x.pathname.match(/\/(embed|shorts)\/([\w-]{6,})/);
        if (m) return m[2];
      }
    } catch (e) {}
    return null;
  }
  var eps = C.episodios || [];
  $$("[data-ep]").forEach(function (li) {
    var i = +li.getAttribute("data-ep");
    var cfg = eps[i] || {};
    var media = $("[data-ep-media]", li);
    var estado = $("[data-ep-estado]", li);
    var titulo = $("h3", li).textContent;
    var thumbCfg = (C.images || {})["ep" + i];

    if (!cfg.url) { estado.textContent = "Em breve"; return; }   /* sem vídeo: sem controlos */

    var id = youtubeId(cfg.url);
    if (id) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "ep__play";
      b.innerHTML = "<span>Ver episódio</span>";
      b.setAttribute("aria-label", "Ver episódio: " + titulo);
      b.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.className = "ep__video";
        f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
        f.title = titulo;
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        media.appendChild(f);
        b.remove();
        f.focus();
      });
      media.appendChild(b);
    } else {
      /* Outro serviço: ligação normal, abre à parte */
      var a = document.createElement("a");
      a.className = "seta"; a.href = cfg.url; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = "Ver episódio<span class='sr-only'> (abre num novo separador): " + titulo.replace(/</g, "&lt;") + "</span>";
      estado.replaceWith(a);
    }
  });

  /* ---- Recursos de imprensa: cada um só aparece se for real ---- */
  var im = C.imprensa || {}, algum = false;
  function recurso(nome, url) {
    var li = $('[data-recurso="' + nome + '"]');
    if (!li || !url) return;
    var a = $("a", li); if (a) a.href = url;
    li.hidden = false; algum = true;
  }
  recurso("bio", im.biografia);
  recurso("foto", im.fotografia);
  if (im.entrevistas && im.entrevistas.length) {
    var ul = $("[data-lista-entrevistas]");
    im.entrevistas.forEach(function (e) {
      if (!e || !e.url || !e.titulo) return;
      var li = document.createElement("li"), a = document.createElement("a");
      a.className = "seta"; a.href = e.url; a.textContent = e.titulo; a.target = "_blank"; a.rel = "noopener";
      li.appendChild(a); ul.appendChild(li);
    });
    if (ul.children.length) { $('[data-recurso="entrevistas"]').hidden = false; algum = true; }
  }
  if (algum) $("[data-recursos]").hidden = false;

  /* ---- Formulário de pedido ---- */
  var form = $("#form-pedido");
  if (form) {
    var F = C.formulario || {};
    var estado = $("#form-estado");
    var regras = [
      ["f-nome", "e-nome", function (v) { return v.trim() ? "" : "Indica o teu nome."; }],
      ["f-email", "e-email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Indica um email válido."; }],
      ["f-desc", "e-desc", function (v) { return v.trim().length >= 10 ? "" : "Descreve brevemente o que pretendes."; }],
      ["f-ok", "e-ok", function (v, el) { return el.checked ? "" : "Para enviar, é preciso aceitar."; }]
    ];
    function validar() {
      var primeiro = null;
      regras.forEach(function (r) {
        var el = document.getElementById(r[0]), er = document.getElementById(r[1]);
        var msg = r[2](el.value, el);
        er.textContent = msg; er.hidden = !msg;
        if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", r[1]); if (!primeiro) primeiro = el; }
        else { el.removeAttribute("aria-invalid"); }
      });
      if (primeiro) primeiro.focus();
      return !primeiro;
    }
    function aviso(txt, erro) { estado.textContent = txt; estado.className = "estado" + (erro ? " estado--erro" : " estado--ok"); }
    function viaEmail(d) {
      var corpo = "Nome: " + d.nome + "\nEmail: " + d.email + "\nTelefone: " + (d.telefone || "—") + "\n\n" + d.descricao;
      location.href = "mailto:" + F.destino + "?subject=" + encodeURIComponent(F.assunto || "Pedido de cruzeiro") + "&body=" + encodeURIComponent(corpo);
      aviso("A abrir o teu programa de email. Se nada acontecer, escreve para " + F.destino + ".", false);
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if ($("#f-site").value) return;                       /* armadilha anti-spam */
      if (!validar()) return;
      var d = {
        nome: $("#f-nome").value.trim(), email: $("#f-email").value.trim(),
        telefone: $("#f-tel").value.trim(), descricao: $("#f-desc").value.trim(),
        origem: "marcolima.pt", criadoEm: new Date().toISOString()
      };
      if (!F.endpoint) { viaEmail(d); return; }
      var btn = $("button[type=submit]", form); btn.disabled = true; aviso("A enviar…", false);
      fetch(F.endpoint, { method: "POST", headers: { "Accept": "application/json" }, body: new URLSearchParams(d) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); aviso("Pedido enviado. Obrigado! Respondo-te em breve.", false); })
        .catch(function () { aviso("Não foi possível enviar o pedido. Escreve-me diretamente para " + F.destino + ".", true); })
        .then(function () { btn.disabled = false; estado.focus(); });
    });
  }

  /* ---- Ano no rodapé ---- */
  var ano = $("#ano"); if (ano) ano.textContent = new Date().getFullYear();

  /* ---- Entrada suave (desligada com movimento reduzido) ---- */
  var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduz && "IntersectionObserver" in window) {
    var alvos = $$(".cab, .percurso > *, .marca, .proj, .caso > *, .ep, .contacto > *");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    alvos.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
