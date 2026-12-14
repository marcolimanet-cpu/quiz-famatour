/* Preços: troca Jogador/Acompanhante e Com/Sem voos; actualiza valores e ligações «Pedir reserva». */
(function(){
  var CP=window.CP||{}, d=document;
  var form=d.getElementById('pick'); if(!form) return;
  var occN={single:1,duplo:2,triplo:3,quadruplo:4};
  var fmt=function(n){return new Intl.NumberFormat('pt-PT',{maximumFractionDigits:0}).format(n)+' €'};
  function val(name){var r=form.querySelector('input[name='+name+']:checked');return r?r.value:''}
  function render(){
    var part=val('part'), prog=val('prog');
    var rows=d.querySelectorAll('tr.row');
    for(var i=0;i<rows.length;i++){
      var r=rows[i], c=r.getAttribute('data-cab'), o=r.getAttribute('data-occ');
      var base=CP.precos&&CP.precos[prog]&&CP.precos[prog][c]?CP.precos[prog][c][o]:null;
      var cell=r.querySelector('.price');
      if(base==null){
        cell.innerHTML='<span class="pend" data-note="Preço por pessoa por confirmar ('+c+', '+o+', '+(prog==='com-voos'?'com voos':'sem voos')+')">A confirmar</span>'+(part==='jogador'?'<small>+ '+CP.suplementoJogador+' € de inscrição no torneio</small>':'');
      }else{
        var tot=base+(part==='jogador'?CP.suplementoJogador:0);
        cell.innerHTML=fmt(tot)+'<small>por pessoa'+(part==='jogador'?' · inclui inscrição no torneio':'')+'</small>';
      }
      var a=r.querySelector('a.btn');
      a.href='/reservar/?tipo=reserva&part='+part+'&prog='+prog+'&cabine='+c+'&ocup='+o+'#pedido';
    }
    /* nota sobre voos */
    var n=d.getElementById('prog-note');
    if(n) n.textContent=prog==='com-voos'?'Voos de ida e volta desde Lisboa ou Porto e transferes aeroporto–porto incluídos.':'Tratas dos teus voos e da deslocação até ao porto de Marselha.';
  }
  form.addEventListener('change',render); render();
})();
