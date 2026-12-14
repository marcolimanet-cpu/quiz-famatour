/* Cruise Padel 2027 · comportamento geral (sem dependências) */
(function(){
  var d=document, b=d.body;
  var $=function(s,r){return (r||d).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};

  /* cabeçalho: fundo ao fazer scroll + menu de telemóvel */
  var h=$('.hdr'), burger=$('.burger');
  function solid(){h.classList.toggle('solid',window.scrollY>40)}
  solid(); window.addEventListener('scroll',solid,{passive:true});
  if(burger){burger.addEventListener('click',function(){
    var o=h.classList.toggle('open'); burger.setAttribute('aria-expanded',o);
    b.style.overflow=o?'hidden':'';
  });}

  /* barra fixa de CTA: aparece depois do arranque da página */
  var bar=$('.bar');
  if(bar){var t=function(){bar.classList.toggle('on',window.scrollY>window.innerHeight*.6)};t();window.addEventListener('scroll',t,{passive:true});}

  /* vídeo do hero: respeita movimento reduzido / poupança de dados + botão de pausa */
  var v=$('[data-hero-video]'), vc=$('.vctl');
  if(v){
    var conn=navigator.connection||{};
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches||conn.saveData;
    if(reduce){v.removeAttribute('autoplay');v.pause();if(vc)vc.setAttribute('aria-pressed','true');}
    if(vc){vc.addEventListener('click',function(){
      if(v.paused){v.play();vc.setAttribute('aria-pressed','false');vc.setAttribute('aria-label','Pausar vídeo');}
      else{v.pause();vc.setAttribute('aria-pressed','true');vc.setAttribute('aria-label','Retomar vídeo');}
    });}
  }

  /* lightbox simples para as fotografias da edição de 2026 */
  var lb=$('#lb');
  if(lb&&lb.showModal){
    var li=$('img',lb), lc=$('p',lb);
    $$('[data-zoom]').forEach(function(btn){btn.addEventListener('click',function(){
      var im=$('img',btn); li.src=btn.getAttribute('data-zoom')||im.src; li.alt=im.alt; lc.textContent=btn.getAttribute('data-cap')||''; lb.showModal();
    });});
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.closest('[data-close]'))lb.close()});
  }

  /* ---------- modo revisão: realça e lista tudo o que está pendente ---------- */
  var items=$$('[data-note]');
  var on=localStorage.getItem('cp-rev')!=='0';
  function setRev(x){on=x;b.classList.toggle('rev',x);localStorage.setItem('cp-rev',x?'1':'0');var t=$('.revtoggle');if(t)t.textContent=x?'Ocultar marcas':'Mostrar marcas'}
  if(items.length){
    var btn=d.createElement('button');btn.className='revbtn';btn.type='button';
    btn.innerHTML='Revisão <b>'+items.length+'</b>';btn.setAttribute('aria-label','Abrir lista de '+items.length+' campos pendentes desta página');
    var p=d.createElement('aside');p.className='revpanel';p.setAttribute('aria-label','Campos pendentes');
    p.innerHTML='<h2>Campos pendentes</h2><p>Primeira versão para revisão. O que está a amarelo ainda não está confirmado. Toca num item para ir ao sítio.</p><ol></ol><div class="row"><button type="button" class="revtoggle"></button><button type="button" class="p" data-x>Fechar</button></div>';
    var ol=$('ol',p);
    items.forEach(function(el,i){
      var li=d.createElement('li'),bt=d.createElement('button');bt.type='button';
      var txt=(el.classList.contains('pend-only')?'Bloco em falta':(el.textContent||'').trim().slice(0,60));
      bt.innerHTML='<b>'+txt.replace(/</g,'&lt;')+'</b>'+el.getAttribute('data-note').replace(/</g,'&lt;');
      bt.addEventListener('click',function(){p.classList.remove('on');if(!on)setRev(true);el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flash-it');setTimeout(function(){el.classList.remove('flash-it')},1700)});
      li.appendChild(bt);ol.appendChild(li);
    });
    b.appendChild(btn);b.appendChild(p);
    btn.addEventListener('click',function(){p.classList.toggle('on')});
    $('[data-x]',p).addEventListener('click',function(){p.classList.remove('on')});
    $('.revtoggle',p).addEventListener('click',function(){setRev(!on)});
  }
  /* title do rato em cada pendente */
  items.forEach(function(el){if(!el.title)el.title='Pendente: '+el.getAttribute('data-note')});
  setRev(on);
})();
