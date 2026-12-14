/* Formulário único: «Quero informações» / «Quero pedir reserva». */
(function(){
  var d=document, CP=window.CP||{};
  var f=d.getElementById('pedido-form'); if(!f) return;
  var box=d.getElementById('form-box');
  var $=function(s,r){return (r||d).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
  var NAMES={interior:'Interior',exterior:'Exterior',varanda:'Com varanda',nao:'Ainda não sei'};
  var OCC={single:'Individual',duplo:'Duplo',triplo:'Triplo',quadruplo:'Quádruplo',nao:'Ainda não sei'};
  var occN={single:1,duplo:2,triplo:3,quadruplo:4};

  function val(n){var r=f.querySelector('[name='+n+']:checked');return r?r.value:''}
  function setRadio(n,v){var r=f.querySelector('[name='+n+'][value="'+v+'"]');if(r){r.checked=true;return true}return false}

  /* mostra/esconde campos conforme a opção escolhida */
  function sync(){
    var res=val('tipo')==='reserva';
    $$('[data-only=reserva]',f).forEach(function(el){el.hidden=!res});
    var air=$('[data-airport]',f); if(air) air.hidden=!res||val('programa')!=='com-voos';
    var m=$('#f-msg'); m.required=!res;
    $('#msg-lbl').textContent=res?'Mensagem (opcional)':'Mensagem';
    $('#msg-hint').textContent=res?'Se jogas: indica a categoria (feminina, masculina ou mista), o teu nível e o parceiro, se já tiveres.':'Diz-nos o que queres saber.';
    $('#submit-lbl').textContent=res?'Pedir reserva':'Enviar pedido';
  }

  /* pré-preenchimento vindo da tabela de preços (?tipo=reserva&part=jogador&prog=com-voos&cabine=interior&ocup=duplo) */
  var q=new URLSearchParams(location.search);
  if(q.get('tipo')==='reserva'||q.get('tipo')==='info') setRadio('tipo',q.get('tipo'));
  if(q.get('prog')) setRadio('programa',q.get('prog'));
  var cab=q.get('cabine'), oc=q.get('ocup'), part=q.get('part');
  if(cab&&NAMES[cab]) $('#f-cabine').value=cab;
  if(oc&&OCC[oc]) $('#f-ocup').value=oc;
  if(oc&&occN[oc]){ $('#f-pax').value=occN[oc]; $('#f-play').value=part==='jogador'?occN[oc]:0; }
  else if(part){ $('#f-play').value=part==='jogador'?1:0; }
  if(cab||oc||part){
    var s=$('.pick-sum'), bits=[];
    if(part) bits.push(part==='jogador'?'Jogador':'Acompanhante');
    if(q.get('prog')) bits.push(q.get('prog')==='com-voos'?'Com voos':'Sem voos');
    if(cab&&NAMES[cab]) bits.push('Cabine '+NAMES[cab].toLowerCase());
    if(oc&&OCC[oc]) bits.push(OCC[oc].toLowerCase());
    s.innerHTML='<b>A tua escolha:</b> '+bits.join(' · ')+'. Podes alterar tudo abaixo.'; s.classList.add('on');
  }
  f.addEventListener('change',sync); sync();

  /* validação */
  function bad(id,msg){var el=d.getElementById(id), fld=el.closest('.field')||el.closest('.chk'); fld.classList.add('bad'); if(id==='f-priv'&&fld.nextElementSibling) fld.nextElementSibling.classList.add('bad'); var e=$('.err',fld); if(e&&msg) e.textContent=msg; return fld;}
  function validate(){
    $$('.bad',f).forEach(function(x){x.classList.remove('bad')});
    var res=val('tipo')==='reserva', first=null, mailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function fail(id,msg){var x=bad(id,msg); if(!first) first=x.querySelector('input,select,textarea')||x;}
    if(!$('#f-nome').value.trim()) fail('f-nome','Diz-nos o teu nome.');
    if(!mailRe.test($('#f-email').value.trim())) fail('f-email','Indica um email válido.');
    if(!res && $('#f-msg').value.trim().length<3) fail('f-msg','Escreve uma pequena mensagem.');
    if(res){
      var pax=parseInt($('#f-pax').value,10), pl=parseInt($('#f-play').value,10);
      if(!(pax>=1)) fail('f-pax','Indica quantas pessoas viajam.');
      if(!(pl>=0)||pl>pax) fail('f-play','Os jogadores não podem ser mais do que os participantes.');
      if(!$('#f-cabine').value) fail('f-cabine','Escolhe um tipo de cabine (ou «Ainda não sei»).');
      if(val('programa')==='com-voos'&&!$('#f-air').value) fail('f-air','Escolhe o aeroporto de partida.');
    }
    if(!$('#f-priv').checked) fail('f-priv','Precisamos que confirmes que leste a informação sobre privacidade.');
    if(first){first.focus();first.scrollIntoView({block:'center',behavior:'smooth'});}
    return !first;
  }

  f.addEventListener('submit',function(e){
    e.preventDefault();
    if($('.hp input',f).value) return; /* armadilha anti-spam */
    if(!validate()) return;
    var res=val('tipo')==='reserva';
    var data={
      tipo: res?'reserva':'informacoes',
      nome:$('#f-nome').value.trim(), email:$('#f-email').value.trim(), mensagem:$('#f-msg').value.trim(),
      /* consentimentos SEPARADOS: o pedido de contacto nunca depende do marketing */
      aviso_privacidade_lido:true,
      aceita_marketing:$('#f-mkt').checked,
      origem:location.pathname+location.search, enviado_em:new Date().toISOString()
    };
    if(res){
      data.participantes=parseInt($('#f-pax').value,10); data.jogadores=parseInt($('#f-play').value,10);
      data.cabine=$('#f-cabine').value; data.ocupacao=$('#f-ocup').value||'nao';
      data.programa=val('programa'); data.aeroporto=data.programa==='com-voos'?$('#f-air').value:null;
      data.telemovel=$('#f-tel').value.trim()||null;
    }
    var btn=$('button[type=submit]',f), err=$('.fm-err',f); err.classList.remove('on'); btn.disabled=true;
    function ok(){
      var sum=$('.sum',box), rows=[['Pedido',res?'Reserva':'Informações'],['Nome',data.nome],['Email',data.email]];
      if(res){rows.push(['Participantes',data.participantes+' ('+data.jogadores+' a jogar)'],['Cabine',(NAMES[data.cabine]||'')+' · '+(OCC[data.ocupacao]||'')],['Programa',data.programa==='com-voos'?'Com voos'+(data.aeroporto?' · '+data.aeroporto:''):'Sem voos']);}
      sum.innerHTML=rows.map(function(r){return '<div><span>'+r[0]+'</span><strong></strong></div>'}).join('');
      $$('strong',sum).forEach(function(s,i){s.textContent=rows[i][1]});
      $('#done-lead').textContent=res?'O teu pedido de reserva ficou registado.':'A tua mensagem seguiu.';
      box.classList.add('sent'); var h=$('.done h3',box); h.setAttribute('tabindex','-1'); h.focus(); box.scrollIntoView({behavior:'smooth',block:'start'});
    }
    if(!CP.endpoint){ console.info('[Cruise Padel] Formulário em modo de demonstração. Dados que seriam enviados:',data); btn.disabled=false; ok(); return; }
    fetch(CP.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      .then(function(r){if(!r.ok) throw new Error(r.status); ok();})
      .catch(function(){err.innerHTML='Não conseguimos enviar o pedido agora. Tenta de novo ou escreve para <a href="mailto:'+CP.contactoEmail+'">'+CP.contactoEmail+'</a>.'; err.classList.add('on'); err.scrollIntoView({block:'center'});})
      .finally(function(){btn.disabled=false});
  });
  /* sem endpoint: mostrar aviso permanente na confirmação */
  if(CP.endpoint){var dm=$('.demo',box); if(dm) dm.remove();}
})();
