// Maximus comex: the hero video and the ship in "Como funciona" follow the scroll, the Mapping steps too, and the system screens switch by clicking its menu.
(() => {
  'use strict';
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const MOBILE = matchMedia('(max-width: 900px)');

  // ---------- abertura: o vídeo do navio anda com a rolagem ----------
  // Vídeo codificado todo em quadros-chave (all-intra), então cada busca decodifica um quadro só.
  // Carrega como Blob para a busca não depender da rede; com movimento reduzido fica a imagem final.
  const hero = document.querySelector('.hero-cx');
  const palco = document.getElementById('hero-palco');
  const video = document.getElementById('hero-video');
  if (hero && palco && video) {
    const VIDEO = 'assets/hero/navio-scrub.mp4';
    const smooth = (p, a, b) => { const t = clamp((p - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    let alvo = 0, visto = 0, raf = null, ultimo = 0, ocupado = false, pendente = null, carregado = false, ligado = false;
    const progresso = () => { const faixa = hero.offsetHeight - palco.offsetHeight; return faixa > 0 ? clamp(-hero.getBoundingClientRect().top / faixa, 0, 1) : 0; };
    const buscar = t => {
      if (!carregado || !video.duration) return;
      t = clamp(t, 0, video.duration - 0.04);
      if (ocupado) { pendente = t; return; }
      if (Math.abs(video.currentTime - t) < 0.001) return;
      ocupado = true; video.currentTime = t;
    };
    video.addEventListener('seeked', () => { ocupado = false; if (pendente !== null) { const t = pendente; pendente = null; buscar(t); } });
    const pintar = p => {
      // o texto fica; o véu clareia e a névoa cresce conforme o navio acende
      palco.style.setProperty('--v', smooth(p, 0.05, 0.6).toFixed(3));
    };
    const tick = agora => {
      const dt = Math.min(100, agora - (ultimo || agora)); ultimo = agora;
      visto += (alvo - visto) * (1 - Math.pow(1 - 0.14, dt / 16.667));
      if (Math.abs(alvo - visto) < 0.0005) { visto = alvo; raf = null; ultimo = 0; } else raf = requestAnimationFrame(tick);
      if (video.duration) buscar(visto * video.duration);
      pintar(visto);
    };
    const rolar = () => { if (!ligado) return; alvo = progresso(); if (raf === null) raf = requestAnimationFrame(tick); };
    const carregar = async () => {
      try {
        const res = await fetch(VIDEO);
        if (!res.ok) throw new Error(String(res.status));
        video.src = URL.createObjectURL(await res.blob());
        video.addEventListener('loadeddata', () => {
          const mostrar = () => { carregado = true; buscar(progresso() * video.duration); palco.classList.add('video-ok'); };
          // o iOS só pinta o vídeo parado depois de tocar uma vez; tocar sem som é sempre permitido
          const pr = video.play();
          if (pr && pr.then) pr.then(() => { video.pause(); mostrar(); }, mostrar); else { video.pause(); mostrar(); }
        }, { once: true });
      } catch (e) { palco.classList.add('video-falhou'); }
    };
    const modo = () => {
      if (RM.matches) { ligado = false; pintar(0); palco.classList.add('parado'); return; }
      palco.classList.remove('parado');
      if (!ligado) {
        ligado = true;
        addEventListener('scroll', rolar, { passive: true });
        addEventListener('resize', rolar, { passive: true });
        if (!video.getAttribute('src')) carregar();
      }
      alvo = visto = progresso(); pintar(visto); rolar();
    };
    RM.addEventListener('change', modo);
    modo();
  }

  // ---------- mapping: a rolagem passa pelas quatro etapas ----------
  const mapa = document.querySelector('.mapa');
  const trilha = document.querySelector('.map-trilha');
  if (mapa && trilha) {
    const grade = trilha.querySelector('.map-grade');
    const etapas = [...trilha.querySelectorAll('.map-passos li')];
    const PRESO = matchMedia('(min-width: 901px) and (min-height: 640px)');
    let raf = null, atual = 0;
    const pintar = () => {
      raf = null;
      let n;
      if (PRESO.matches) {
        const alto = grade.offsetHeight;
        trilha.style.setProperty('--alto', alto + 'px');
        const andou = grade.getBoundingClientRect().top - trilha.getBoundingClientRect().top;
        n = Math.floor(andou / (trilha.offsetHeight - alto) * etapas.length);
      } else {
        // sem a grade presa, vale a etapa que já entrou na metade de baixo da tela
        n = etapas.filter(li => li.getBoundingClientRect().top < innerHeight * 0.66).length - 1;
      }
      n = clamp(n, 0, etapas.length - 1);
      if (n === atual) return;
      atual = n;
      mapa.dataset.passo = n + 1;
      etapas.forEach((li, i) => li.classList.toggle('on', i === n));
    };
    const pedir = () => { if (raf === null) raf = requestAnimationFrame(pintar); };
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir, { passive: true });
    pintar();
  }

  // ---------- como funciona: navio ----------
  const sec = document.querySelector('.viagem');
  if (sec) {
    const pin = sec.querySelector('.viagem-pin');
    const mar = sec.querySelector('.mar');
    const lista = sec.querySelector('.paradas');
    const itens = [...lista.children];
    const portos = [...sec.querySelectorAll('.porto')];
    let raf = null;
    const marcar = on => { itens.forEach((li, i) => li.classList.toggle('on', on[i])); portos.forEach((pt, i) => pt.classList.toggle('on', on[i])); };
    const pintar = () => {
      raf = null;
      if (RM.matches) { sec.style.setProperty('--p', 1); marcar(itens.map(() => true)); return; }
      if (MOBILE.matches) {
        // rota vertical: mede a lista e põe cada porto na altura da sua etapa
        mar.style.setProperty('--topo', lista.offsetTop + 'px');
        mar.style.setProperty('--alt', lista.offsetHeight + 'px');
        const ys = itens.map(li => li.offsetTop - lista.offsetTop + 18);
        portos.forEach((pt, i) => pt.style.setProperty('--y', ys[i] + 'px'));
        const r = lista.getBoundingClientRect();
        const y = clamp(innerHeight * 0.55 - r.top, 0, r.height);
        sec.style.setProperty('--p', (y / r.height).toFixed(4));
        marcar(ys.map(v => y >= v - 4));
      } else {
        const r = sec.getBoundingClientRect();
        const alto = pin.offsetHeight;
        sec.style.setProperty('--pin', alto + 'px');
        // o palco fica preso no meio da tela enquanto o resto da seção passa
        const p = clamp(((innerHeight - alto) / 2 - r.top) / (innerHeight * 2), 0, 1);
        sec.style.setProperty('--p', p.toFixed(4));
        marcar(itens.map((_, i) => p >= i / 3 - 0.02));
      }
    };
    const pedir = () => { if (raf === null) raf = requestAnimationFrame(pintar); };
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir, { passive: true });
    MOBILE.addEventListener('change', pedir);
    RM.addEventListener('change', pedir);
    pintar();
  }

  // ---------- o sistema: o menu do print troca a tela ----------
  const sis = document.querySelector('.sistema');
  if (sis) {
    const telas = [...sis.querySelectorAll('.sis-telas img')];
    sis.querySelectorAll('.sis-clique button').forEach(b => b.addEventListener('click', () => {
      telas.forEach(t => { const on = t.dataset.tela === b.dataset.tela; if (on) t.loading = 'eager'; t.classList.toggle('on', on); });
    }));
    // quando a seção se aproxima, carrega as outras telas para a troca ser instantânea
    new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { telas.forEach(t => { t.loading = 'eager'; }); io.disconnect(); } }, { rootMargin: '400px' }).observe(sis);
  }
})();
