// Abertura controlada pela rolagem: desenha a sequência de quadros no canvas.
// Vídeo com currentTime engasga no iPhone; quadro solto decodificado antes, não.
(() => {
  const sec = document.querySelector('.jornada');
  const cv = sec.querySelector('canvas'), cx = cv.getContext('2d', { alpha: false });
  const passos = [...sec.querySelectorAll('[data-t]')];
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  const emPe = matchMedia('(max-aspect-ratio: 4/5)');
  const BASE = 'estudos/hero-roma/seq/';
  const DUR = 10, INTRO = 1.3; // segundos da cena; a introdução toca sozinha ao abrir
  const SETS = { d: { n: 200, w: 1600, h: 900 }, m: { n: 160, w: 720, h: 1280 } };
  const FUNDO = '#0E0D0B';
  let S, k, blobs, bmps, pend, fim, ger = 0;
  let cur = 0, alvo = 0, intro = true, t0 = 0, ult = 0, raf = 0, vis = true, sujo = true;
  let CW = 0, CH = 0, R;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const nome = i => BASE + k + '/' + String(i).padStart(3, '0') + '.webp';

  function medir() {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, k === 'm' ? 3 : 2, (k === 'm' ? 1290 : 2560) / w);
    CW = cv.width = Math.round(w * d); CH = cv.height = Math.round(h * d);
    const a = S.w / S.h;
    let iw = Math.max(CW, CH * a);
    if (k === 'm') iw = Math.min(iw, CH * a / .9);        // tablet em pé: não corta o topo nem a base
    else if (CW / CH < 1.5) iw = CW;                       // janela quase quadrada: largura inteira, texto em cima
    const ih = iw / a, curto = ih < CH - 1;
    R = { x: (CW - iw) / 2, y: curto ? CH - ih : (CH - ih) * .5, w: iw, h: ih, lado: iw < CW - 1, topo: curto };
    sujo = true;
  }
  function borda() {
    if (!R.lado && !R.topo) return;
    const faixa = (x0, y0, x1, y1, x, y, w, h) => { const g = cx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, FUNDO); g.addColorStop(1, 'rgba(14,13,11,0)'); cx.fillStyle = g; cx.fillRect(x, y, w, h); };
    if (R.lado) { const f = R.w * .12; faixa(R.x, 0, R.x + f, 0, R.x - 1, 0, f + 1, CH); faixa(R.x + R.w, 0, R.x + R.w - f, 0, R.x + R.w - f, 0, f + 1, CH); }
    if (R.topo) { const f = R.h * .16; faixa(0, R.y, 0, R.y + f, 0, R.y - 1, CW, f + 1); }
  }
  function perto(i) { // quadro decodificado mais próximo
    for (let d = 0; d < S.n; d++) { if (bmps.has(i - d)) return i - d; if (bmps.has(i + d)) return i + d; }
    return -1;
  }
  const por = (img, al) => { cx.globalAlpha = al; cx.drawImage(img, R.x, R.y, R.w, R.h); };
  function desenhar() {
    const a = Math.floor(cur), f = cur - a, i = perto(a);
    if (i < 0) return false;
    cx.globalAlpha = 1;
    if (R.lado || R.topo) { cx.fillStyle = FUNDO; cx.fillRect(0, 0, CW, CH); }
    if (fim && cur >= S.n - 1.01) por(fim, 1);
    else { por(bmps.get(i), 1); if (i === a && f > .02 && bmps.has(a + 1)) por(bmps.get(a + 1), f); }
    cx.globalAlpha = 1; borda();
    return i === a;
  }
  // guarda decodificado só o que está perto; no celular isso evita estourar a memória
  function janela() {
    const c = Math.round(cur), dir = Math.sign(alvo - cur) || 1, g = ger;
    const frente = k === 'm' ? 14 : 16, tras = 6, de = dir > 0 ? c - tras : c - frente, ate = dir > 0 ? c + frente : c + tras;
    for (const [i, b] of bmps) if ((i < de - 4 || i > ate + 4) && i % 20) { b.close(); bmps.delete(i); }
    const ordem = []; for (let i = de; i <= ate; i++) ordem.push(i);
    ordem.sort((x, y) => Math.abs(x - c) - Math.abs(y - c));
    for (const i of ordem) {
      if (pend.size >= 6) break;
      if (i < 0 || i >= S.n || bmps.has(i) || pend.has(i) || !blobs[i]) continue;
      pend.add(i);
      createImageBitmap(blobs[i]).then(b => { if (g !== ger) return b.close(); pend.delete(i); bmps.set(i, b); sujo = true; acordar(); }, () => g === ger && pend.delete(i));
    }
  }
  async function baixar() {
    const g = ger, n = S.n, ni = Math.ceil(INTRO / DUR * n) + 1, fila = [], ja = new Set();
    const add = i => { if (i < n && !ja.has(i)) { ja.add(i); fila.push(i); } };
    if (scrollY < 40) for (let i = 0; i <= ni; i++) add(i);
    for (const p of [20, 8, 4, 2, 1]) for (let i = 0; i < n; i += p) add(i);
    add(n - 1);
    let q = 0;
    const um = async () => { while (q < fila.length && g === ger) { const i = fila[q++]; try { const r = await fetch(nome(i)); if (r.ok) { const b = await r.blob(); if (g !== ger) return; blobs[i] = b; if (i % 20 === 0 && !bmps.has(i)) { const m = await createImageBitmap(b); if (g !== ger) return m.close(); bmps.has(i) ? m.close() : bmps.set(i, m); } acordar(); } } catch { /* sem o quadro, vale o vizinho */ } } };
    await Promise.all(Array.from({ length: 8 }, um));
    if (g !== ger) return;
    try { const m = await createImageBitmap(await (await fetch(BASE + k + '/fim.webp')).blob()); if (g === ger) { fim = m; sujo = true; acordar(); } else m.close(); } catch { /* fica o último quadro da sequência */ }
  }
  function textos(t) {
    for (const e of passos) {
      const [a, b, c, d] = e.dataset[k === 'm' ? 'm' : 't'].split(',').map(Number);
      const o = Math.min(a < 0 ? 1 : cl((t - a) / (b - a)), c > 90 ? 1 : 1 - cl((t - c) / (d - c)));
      e.style.opacity = o; e.style.visibility = o < .01 ? 'hidden' : 'visible';
      e.style.transform = `translate3d(0,${((1 - o) * (a >= 0 && t < b ? 18 : -18)).toFixed(1)}px,0)`;
    }
    sec.classList.toggle('andou', t > INTRO + .15);
  }
  function mirar() {
    const tr = sec.offsetHeight - cv.parentElement.offsetHeight, p = cl(-sec.getBoundingClientRect().top / (tr * .94));
    alvo = Math.round((INTRO + p * (DUR - INTRO)) / DUR * (S.n - 1));
    if (p > .004) intro = false;
  }
  function passo(ts) {
    raf = 0; if (!vis) return;
    const dt = Math.min(64, ts - ult || 16); ult = ts;
    mirar();
    const ni = INTRO / DUR * (S.n - 1);
    if (intro) { if (!blobs[0] && !t0) { acordar(); return; } t0 = t0 || ts; const u = cl((ts - t0) / 1900); cur = ni * (1 - Math.pow(1 - u, 2)); if (u >= 1) intro = false; }
    else { cur += (alvo - cur) * (1 - Math.exp(-dt / 95)); if (Math.abs(alvo - cur) < .04) cur = alvo; }
    janela();
    const certo = desenhar(); textos(cur / (S.n - 1) * DUR);
    sujo = !certo;
    if (intro || cur !== alvo || (sujo && pend.size)) acordar();
  }
  const acordar = () => { if (!raf) raf = requestAnimationFrame(passo); };
  function trocar() {
    ger++; bmps?.forEach(b => b.close()); fim?.close?.();
    k = emPe.matches ? 'm' : 'd'; S = SETS[k]; blobs = []; bmps = new Map(); pend = new Set(); fim = null;
    intro = scrollY < 40; t0 = 0; medir(); mirar(); if (!intro) cur = alvo;
    baixar(); acordar();
  }
  if (parado) { sec.classList.add('parada'); return; }
  let lw = 0, lh = 0;
  new ResizeObserver(() => { if (cv.clientWidth !== lw || cv.clientHeight !== lh) { lw = cv.clientWidth; lh = cv.clientHeight; if (S) { medir(); acordar(); } } }).observe(cv);
  emPe.addEventListener('change', trocar);
  addEventListener('scroll', acordar, { passive: true });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) acordar(); }).observe(sec);
  trocar();
})();
