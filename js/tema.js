/* ============================================================
   Grupo Innovus — tema claro / escuro
   Carregado no <head>, antes da página aparecer, para não piscar
   branco quando a pessoa escolheu o escuro. A escolha fica salva
   neste aparelho.
   ============================================================ */
(function () {
  var CHAVE = 'adm_tema';

  function ler() {
    try { var t = localStorage.getItem(CHAVE); return t === 'escuro' ? 'escuro' : 'claro'; }
    catch (e) { return 'claro'; }
  }

  var ICONE_LUA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  var ICONE_SOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  var T = window.TEMA = {
    atual: ler,

    /* logo certa para o tema: letras azuis no claro, brancas no escuro */
    logo: function () {
      return (ler() === 'escuro' ? window.INNOVUS_LOGO_ESCURO : window.INNOVUS_LOGO) || '';
    },

    aplicar: function () {
      var t = ler();
      document.documentElement.setAttribute('data-tema', t);
      var m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute('content', t === 'escuro' ? '#06111f' : '#001b3d');
      var src = T.logo();
      if (src) {
        Array.prototype.forEach.call(document.querySelectorAll('img[data-logo]'), function (img) { img.src = src; });
      }
      var b = document.getElementById('btnTema');
      if (b) {
        b.innerHTML = t === 'escuro' ? ICONE_SOL : ICONE_LUA;
        b.title = t === 'escuro' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro';
        b.setAttribute('aria-label', b.title);
      }
      document.dispatchEvent(new CustomEvent('tema', { detail: t }));
    },

    definir: function (t) {
      try { localStorage.setItem(CHAVE, t === 'escuro' ? 'escuro' : 'claro'); } catch (e) {}
      T.aplicar();
    },

    alternar: function () { T.definir(ler() === 'escuro' ? 'claro' : 'escuro'); }
  };

  /* antes de a página desenhar */
  document.documentElement.setAttribute('data-tema', ler());

  document.addEventListener('DOMContentLoaded', function () {
    var topo = document.querySelector('.topo');
    if (topo && !document.getElementById('btnTema')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'btnTema'; b.className = 'btn-tema';
      b.addEventListener('click', T.alternar);
      topo.appendChild(b);
    }
    T.aplicar();
  });
})();
