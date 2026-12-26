// Metricas e link de prospecção. As metricas só carregam depois do "Pode medir" e só em kouichi.com.br
// (preview do Cloudflare, localhost e testes não contam como visita).
(function () {
  var GA = 'G-FSXL9WXYXS', CL = 'xoelmjczir';
  var prod = /(^|\.)kouichi\.com\.br$/.test(location.hostname);

  // ?nome=Padaria+Do+Ze: o nome do lead entra na mensagem dos botões de WhatsApp
  var nome = (new URLSearchParams(location.search).get('nome') || '').trim().slice(0, 60);
  if (nome) {
    document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
      var u = new URL(a.href);
      u.searchParams.set('text', 'Oi, Kouichi! Aqui é do ' + nome + '. Quero te contar do meu negócio.');
      a.href = u.href;
    });
  }

  // licença para medir: 'sim' ou 'nao' guardado no aparelho; sem resposta, nada carrega
  var CH = 'medir';
  function ler() { try { return localStorage.getItem(CH); } catch (e) { return null; } }
  function ligar() {
    if (!prod || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA, { anonymize_ip: true });
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    var inj = function (src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };
    var carregar = function () { inj('https://www.clarity.ms/tag/' + CL); inj('https://www.googletagmanager.com/gtag/js?id=' + GA); };
    var depois = function () { 'requestIdleCallback' in window ? requestIdleCallback(carregar, { timeout: 3000 }) : setTimeout(carregar, 1500); };
    document.readyState === 'complete' ? depois() : addEventListener('load', depois, { once: true });
  }
  function perguntar() {
    var c = document.createElement('section');
    c.className = 'licenca'; c.setAttribute('aria-label', 'Licença para medir as visitas');
    c.innerHTML = '<p>Posso medir como você usa o site? Uso Google Analytics e Clarity, com cookies. <a href="/privacidade">Saiba mais</a></p><div><button type="button" data-r="nao">Não medir</button><button type="button" data-r="sim">Pode medir</button></div>';
    c.addEventListener('click', function (e) {
      var r = e.target.getAttribute('data-r'); if (!r) return;
      try { localStorage.setItem(CH, r); } catch (x) {}
      c.remove(); if (r === 'sim') ligar();
    });
    document.body.appendChild(c);
  }
  if (ler() === 'sim') ligar();
  else if (ler() !== 'nao') {
    // só depois de rolar, para não cobrir o botão do topo
    var pedir = function () { if (scrollY > 300) { removeEventListener('scroll', pedir); perguntar(); } };
    addEventListener('scroll', pedir, { passive: true });
  }

  function track(ev, p) {
    try {
      if (window.gtag && prod) window.gtag('event', ev, p || {});
      if (window.clarity && prod) { window.clarity('event', ev); for (var k in p) window.clarity('set', k, String(p[k])); }
    } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a[href]');
    if (!el) return;
    var r = el.getAttribute('data-track'), h = el.getAttribute('href') || '';
    if (h.indexOf('wa.me') > -1) track('whatsapp_click', { location: r || 'wa_desconhecido' });
    else if (h.indexOf('mailto:') === 0) track('email_click', { location: r || 'email' });
    else if (r) track('link_click', { location: r });
  });
  var vistas = {}, ag = false;
  addEventListener('scroll', function () {
    if (ag) return; ag = true;
    requestAnimationFrame(function () {
      ag = false;
      var alt = document.documentElement.scrollHeight - innerHeight;
      if (alt <= 0) return;
      [25, 50, 75, 100].forEach(function (m) {
        if (scrollY / alt * 100 >= m && !vistas[m]) { vistas[m] = 1; track('scroll_depth', { percent: m, page: location.pathname }); }
      });
    });
  }, { passive: true });
})();
