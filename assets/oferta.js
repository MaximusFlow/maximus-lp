// /site: the opening loop (search, website, WhatsApp), the sample videos, the search scenes and the fixed button on phones.
(() => {
  'use strict';
  const stage = document.querySelector('.palco');
  const text = stage.querySelector('.b-txt');
  const tap = stage.querySelector('.toque');
  const toggle = stage.querySelector('.pausa');
  const query = text.textContent;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');

  // Clock that only runs while the loop should be playing, so pausing freezes the story where it is.
  let visible = false, paused = false;
  const playing = () => visible && !paused && !document.hidden;
  const wait = ms => new Promise(done => {
    let left = ms, last = performance.now();
    const tick = now => {
      if (playing()) left -= Math.min(now - last, 100);
      last = now;
      left <= 0 ? done() : requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const touch = target => {
    const s = tap.parentElement.getBoundingClientRect(), r = target.getBoundingClientRect();
    tap.style.top = (r.top - s.top + r.height / 2) / s.height * 100 + '%';
    tap.classList.remove('on');
    void tap.offsetWidth;
    tap.classList.add('on');
  };

  async function loop() {
    for (;;) {
      text.textContent = '';
      stage.classList.remove('achou');
      stage.dataset.t = 1;
      await wait(700);
      for (const c of query) { text.textContent += c; await wait(62); }
      await wait(350);
      stage.classList.add('achou');
      await wait(1500);
      touch(stage.querySelector('.b-emp'));
      await wait(450);
      stage.dataset.t = 2;
      await wait(3600);
      touch(stage.querySelector('.m-bt'));
      await wait(500);
      stage.dataset.t = 3;
      await wait(6400);
    }
  }
  // With reduced motion the stage keeps the final picture that is already in the HTML.
  if (!RM.matches) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 }).observe(stage);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      paused = !paused;
      toggle.setAttribute('aria-pressed', paused);
      toggle.textContent = paused ? 'Continuar animação' : 'Pausar animação';
    });
    loop();
  }

  // Sample videos load and play only while on screen. With reduced motion the poster stays.
  if (!RM.matches) {
    const play = new IntersectionObserver(es => es.forEach(e => {
      e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause();
    }), { threshold: 0.25 });
    document.querySelectorAll('.exc-v').forEach(v => play.observe(v));
  }

  // Search, AI and speed: the text in the reading line chooses the scene.
  const scenes = document.querySelector('.acha-g'), steps = [...scenes.querySelectorAll('.acha-l>li')];
  const phone = matchMedia('(max-width:640px)').matches;
  const reading = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    scenes.dataset.a = steps.indexOf(e.target) + 1;
    steps.forEach(s => s.classList.toggle('on', s === e.target));
  }), { rootMargin: phone ? '-70% 0px -29% 0px' : '-50% 0px -49% 0px' });
  steps.forEach(s => reading.observe(s));

  // The fixed button shows only while no other "Quero meu site" is on screen.
  const bar = document.querySelector('.fixo');
  const seen = new Set();
  const io = new IntersectionObserver(es => {
    es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target));
    bar.classList.toggle('on', !seen.size);
  });
  document.querySelectorAll('main .wa-site').forEach(a => io.observe(a));
})();
