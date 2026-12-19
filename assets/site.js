// Maximus v3, rodada 5 (10/12). Abertura com um texto só; formulários de visita e de sistema sob medida.
(() => {
  'use strict';

  // ---------- WhatsApp: as duas portas ----------
  const WHATSAPP = '5554999450868';
  const WA = {
    visita: 'Oi, vim pelo site da Maximus e quero agendar uma visita.\n\nEmpresa:\nSetor:\nPessoas no time:',
    orcamento: 'Oi, vim pelo site da Maximus. Quero um sistema sob medida para a minha empresa.\n\nEmpresa:\nO que o sistema precisa fazer:',
    site: 'Oi, quero um site para a minha empresa.\n\nEmpresa:\nPessoas na empresa:'
  };
  const waLink = t => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t);
  const dlg = { visita: document.getElementById('dlg-visita'), orcamento: document.getElementById('dlg-orcamento'), site: document.getElementById('dlg-site') };
  function wire(sel, kind) {
    document.querySelectorAll(sel).forEach(a => {
      a.href = waLink(WA[kind]); a.target = '_blank'; a.rel = 'noopener';
      const d = dlg[kind];
      if (d && d.showModal) a.addEventListener('click', e => { e.preventDefault(); d.showModal(); if (matchMedia('(pointer: fine)').matches) d.querySelector('input').focus(); });
    });
  }
  wire('a.wa', 'visita');
  wire('a.wa-orc', 'orcamento');
  wire('a.wa-site', 'site');

  // ---------- grava o contato na planilha de leads antes de abrir o WhatsApp ----------
  // Endereço do Apps Script da planilha (deploy/leads.gs). Vazio: nada é gravado.
  const LEAD_URL = 'https://script.google.com/macros/s/AKfycbxgMpypmAn6VH24OVqKX4hvEX5AbQtziHA9cliP3b3HdF7IZy7iwgcYQxRNok7XyuT0Eg/exec';
  const query = new URLSearchParams(location.search);
  const fromAd = query.has('gclid') || query.get('utm_source') === 'google';
  function saveLead(lead) {
    if (!LEAD_URL) return;
    // keepalive: o envio termina mesmo se o celular trocar a página pelo WhatsApp.
    // no-cors com texto simples: o Apps Script não responde à consulta prévia (OPTIONS) do navegador.
    fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify(lead) }).catch(() => {});
  }
  document.querySelectorAll('.lead-form').forEach(f => {
    f.addEventListener('submit', e => {
      if (e.submitter && e.submitter.value === 'cancel') return;
      const v = n => (f.elements[n] ? f.elements[n].value.trim() : '');
      const tipos = [...f.querySelectorAll('input[name="tipo"]:checked')].map(c => c.value).join(', ');
      saveLead({
        form: f.dataset.kind, nome: v('nome'), email: v('email'), telefone: v('telefone'), empresa: v('empresa'),
        pessoas: v('pessoas'), tipos, dor: v('dor'), origem: v('origem'),
        pagina: location.pathname, campanha: query.get('utm_campaign') || '', gclid: query.get('gclid') || ''
      });
      const text = f.dataset.kind === 'visita'
        ? 'Oi, vim pelo site da Maximus e quero agendar uma visita.\n\nNome: ' + v('nome') + '\nWhatsApp: ' + v('telefone') + '\nEmpresa: ' + v('empresa') + '\nPessoas na empresa: ' + v('pessoas') + (v('dor') ? '\nO que mais trava hoje: ' + v('dor') : '')
        : f.dataset.kind === 'site'
        ? 'Oi, quero um site para a minha empresa.\n\nNome: ' + v('nome') + '\nWhatsApp: ' + v('telefone') + '\nEmpresa: ' + v('empresa') + '\nPessoas na empresa: ' + v('pessoas') + (fromAd ? '\nComo conheci: anúncio do Google' : '')
        : 'Oi, vim pelo site da Maximus e quero um sistema sob medida.\n\nNome: ' + v('nome') + '\nWhatsApp: ' + v('telefone') + '\nEmpresa: ' + v('empresa') + (tipos ? '\nPreciso de: ' + tipos : '') + '\nO que o sistema precisa fazer: ' + v('dor');
      const origem = v('origem');
      const link = waLink(text + (origem ? '\nComo conheci: ' + origem : ''));
      window.open(link, '_blank', 'noopener');
      // a janela continua aberta com a confirmação: o navegador pode bloquear a aba do WhatsApp
      e.preventDefault();
      const done = f.parentElement.querySelector('.form-done');
      done.querySelector('a').href = link;
      f.hidden = true; done.hidden = false;
      done.querySelector('h2').focus();
      f.reset();
    });
    f.parentElement.addEventListener('close', () => { f.hidden = false; f.parentElement.querySelector('.form-done').hidden = true; });
    // DDD + número: sem isso o contato não serve e a planilha recusa
    const tel = f.elements.telefone;
    tel.addEventListener('input', () => tel.setCustomValidity(tel.value.replace(/\D/g, '').length < 10 ? 'Informe o DDD e o número.' : ''));
  });
  document.querySelectorAll('.form-dlg').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

  // ---------- utilitários ----------
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const RM = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- divisão do texto (uma vez, no load) ----------
  const hero = document.querySelector('.hero');

  // cabeçalho escuro enquanto a abertura está na tela
  const nav = document.querySelector('.nav');
  if (hero && nav) {
    const setDark = () => {
      const r = hero.getBoundingClientRect();
      nav.classList.toggle('on-dark', r.bottom > nav.offsetHeight + 4);
    };
    addEventListener('scroll', setDark, { passive: true });
    addEventListener('resize', setDark, { passive: true });
    setDark();
  }

  // ---------- régua de progresso ----------
  const ruler = document.querySelector('.ruler span');
  let rulerP = -1, rulerRaf = null;
  function updateRuler() {
    rulerRaf = null;
    if (!ruler) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    if (Math.abs(p - rulerP) > 0.002) { rulerP = p; ruler.style.setProperty('--p', p.toFixed(4)); }
  }
  addEventListener('scroll', () => { if (rulerRaf === null) rulerRaf = requestAnimationFrame(updateRuler); }, { passive: true });
  updateRuler();

  // ---------- entradas das seções ----------
  const pinAll = () => document.querySelectorAll('.reveal').forEach(s => s.classList.add('in', 'done'));
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add('done'), 1300);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(s => io.observe(s));
  if (RM.matches) pinAll();
  RM.addEventListener('change', e => { if (e.matches) pinAll(); });
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  // ---------- como funciona: a linha acende com a rolagem ----------
  const road = document.querySelector('.road');
  if (road) {
    const pts = [...road.children];
    let roadRaf = null;
    const paint = () => {
      roadRaf = null;
      const r = road.getBoundingClientRect();
      const fill = clamp(innerHeight * 0.62 - r.top, 0, r.height);
      road.style.setProperty('--fill', (fill / r.height).toFixed(4));
      pts.forEach(li => li.classList.toggle('on', li.offsetTop + 18 <= fill));
    };
    addEventListener('scroll', () => { if (roadRaf === null) roadRaf = requestAnimationFrame(paint); }, { passive: true });
    addEventListener('resize', paint, { passive: true });
    paint();
  }

  // ---------- vídeo dos setores: toca só quando está na tela ----------
  document.querySelectorAll('video[data-autoplay]').forEach(v => {
    if (RM.matches || !('IntersectionObserver' in window)) { v.controls = true; return; }
    v.muted = true;
    new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.25 }).observe(v);
  });


})();
