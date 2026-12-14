/* ============================================================
   Cruise Padel 2027 · configuração editável
   Tudo o que está em null / "" é PENDENTE e aparece marcado no site.
   ============================================================ */
window.CP = {
  /* Para onde vai o pedido do formulário.
     PENDENTE: indicar o email ou sistema (ex.: webhook do GoHighLevel, Formspree, função própria).
     Enquanto estiver vazio, o formulário mostra a confirmação mas NÃO envia nada. */
  endpoint: "",

  contactoEmail: "info@cruisepadel.com", /* PENDENTE: o site atual usa .com e .pt — confirmar qual fica */

  /* Inscrição no torneio, por jogador (valor do site atual — por validar) */
  suplementoJogador: 49,

  /* Preços por pessoa, por programa > cabine > ocupação. null = a confirmar.
     Exemplo de preenchimento:  interior: { single: 1890, duplo: 1590, triplo: 1490, quadruplo: 1450 } */
  precos: {
    "com-voos": {
      interior:  { single: null, duplo: null, triplo: null, quadruplo: null },
      exterior:  { single: null, duplo: null, triplo: null, quadruplo: null },
      varanda:   { single: null, duplo: null, triplo: null, quadruplo: null }
    },
    "sem-voos": {
      interior:  { single: null, duplo: null, triplo: null, quadruplo: null },
      exterior:  { single: null, duplo: null, triplo: null, quadruplo: null },
      varanda:   { single: null, duplo: null, triplo: null, quadruplo: null }
    }
  }
};
