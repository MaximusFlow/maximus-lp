// Shared by the three sample sites.
(() => {
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

  // On a client's site these buttons open their own WhatsApp. Here they only say so.
  const note = document.querySelector('.aviso');
  let t;
  document.addEventListener('click', e => {
    if (!e.target.closest('button.zap')) return;
    note.textContent = 'No seu site, este botão abre o WhatsApp da sua empresa.';
    note.classList.add('on');
    clearTimeout(t);
    t = setTimeout(() => note.classList.remove('on'), 3400);
  });

  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('v'); seen.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-r]').forEach(e => seen.observe(e));

  // Scroll progress: fn(p) runs every frame, only while the element is near the screen.
  // mode 'pin': 0 when its top reaches the top, 1 when its end reaches the bottom.
  // mode 'pass': 0 when it enters from below, 1 when it leaves at the top.
  function progress(el, fn, mode = 'pin') {
    let on = false, cur = null;
    const read = () => {
      const r = el.getBoundingClientRect(), h = innerHeight;
      return mode === 'pin' ? clamp(-r.top / Math.max(1, r.height - h)) : clamp((h - r.top) / (r.height + h));
    };
    const step = now => {
      if (!on) return;
      const p = read();
      cur = cur === null || calm ? p : cur + (p - cur) * .14;
      if (Math.abs(p - cur) < .0004) cur = p;
      fn(cur, now);
      requestAnimationFrame(step);
    };
    new IntersectionObserver(([e]) => {
      const was = on; on = e.isIntersecting;
      if (on && !was) requestAnimationFrame(step);
    }, { rootMargin: '20% 0px' }).observe(el);
    fn(calm ? 1 : read(), 0);
  }

  // Frame sequence painted on canvases that cover their box. Loads coarse to fine, so it can scrub early.
  function sequence(path, n, onReady) {
    const im = Array(n).fill(null), order = [];
    for (const s of [8, 4, 2, 1]) for (let i = 0; i < n; i += s) if (!order.includes(i)) order.push(i);
    if (!order.includes(n - 1)) order.unshift(n - 1);
    let k = 0;
    const next = () => {
      if (k >= order.length) return;
      const i = order[k++], g = new Image();
      g.decoding = 'async';
      g.src = path(i);
      g.decode().then(() => { im[i] = g; onReady && onReady(i); }, () => {}).finally(next);
    };
    for (let j = 0; j < 5; j++) next();
    return i => {
      for (let d = 0; d < n; d++) { if (im[i - d]) return im[i - d]; if (im[i + d]) return im[i + d]; }
      return null;
    };
  }
  function cover(cv, img, alpha = 1, fx = .5, fy = .5) {
    const c = cv.getContext('2d'), s = Math.max(cv.width / img.width, cv.height / img.height);
    const w = img.width * s, h = img.height * s;
    c.globalAlpha = alpha;
    c.drawImage(img, (cv.width - w) * fx, (cv.height - h) * fy, w, h);
  }
  function fit(cv, max = 1.6) {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, max);
    const w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; return true; }
    return false;
  }

  // Order builder: the chosen options write the message the visitor would send.
  $$('form[data-msg]').forEach(f => {
    const out = f.querySelector('output');
    const write = () => {
      const d = new FormData(f);
      out.textContent = f.dataset.msg.replace(/\{(\w+)\}/g, (_, k) => d.getAll(k).join(', ') || '...');
    };
    f.addEventListener('change', write);
    f.addEventListener('submit', e => e.preventDefault());
    $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
      const i = f.querySelector(`input[value="${b.dataset.pick}"]`);
      if (i) { i.checked = true; write(); }
    }));
    write();
  });

  window.modelo = { $$, calm, clamp, progress, sequence, cover, fit };
})();
