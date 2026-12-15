// Abertura com texto fixo e cena à direita, controlada pela rolagem.
// A cena é uma sequência de quadros. Perto de cada card a câmera desacelera, e o card vira HTML
// na mesma perspectiva da imagem, para o texto ficar nítido. CANTOS traz a posição dele em cada quadro.
(() => {
  const sec = document.querySelector('.solucoes');
  const cena = sec.querySelector('.cena'), cv = cena.querySelector('canvas'), cx = cv.getContext('2d');
  const sobre = cena.querySelector('.sobre');
  const pecas = [...sobre.children]; // cinco cards e, no fim, as áreas interligadas
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) { sec.classList.add('parada'); return; }

  const BASE = 'estudos/hero-roma/solucoes/';
  const { n: N, par: PAR, q: CANTOS } = window.CENA; // PAR: primeiro e último quadro de cada trecho lento
  const CHAVE = [...new Set(PAR.flat())];
  const F = PAR.length - 1; // trecho final
  const CENTRO = PAR.slice(1).map(([de], i) => { if (i === F - 1) return .5; const p = CANTOS[i][de + 5]; return (p[0] + p[2] + p[4] + p[6]) / 4; });
  // rolagem, em alturas de tela: andar e passar devagar pelo card
  const ANDA = [.8, .5, .5, .5, .5, .7], LER = .5, SOBRA = .35;
  const trechos = [];
  let tot = 0;
  for (let i = 0; i < F; i++) {
    trechos.push({ de: tot, ate: tot += ANDA[i], a: PAR[i][1], b: PAR[i + 1][0] });
    trechos.push({ de: tot, ate: tot += LER, a: PAR[i + 1][0], b: PAR[i + 1][1] });
  }
  tot += SOBRA;
  sec.style.setProperty('--telas', tot.toFixed(2));

  const pequeno = matchMedia('(max-width: 820px), (max-aspect-ratio: 4/5)');
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  let k, blobs = [], bmps = new Map(), pend = new Set(), capa = null, ger = 0;
  let pos = 0, alvo = 0, ult = 0, raf = 0, vis = true, sujo = true, CW = 0, CH = 0, R = { x: 0, y: 0, l: 0 }, w = 0, h = 0, d = 1;

  function medir() {
    w = cena.clientWidth; h = cena.clientHeight;
    d = Math.min(devicePixelRatio || 1, k === 'm' ? 3 : 2);
    CW = cv.width = Math.round(w * d); CH = cv.height = Math.round(h * d);
    sujo = true;
  }
  // para onde o recorte olha: meio da fachada, depois o card da vez
  function foco(q) {
    let i = 0;
    while (i < F && q > PAR[i + 1][0]) i++;
    if (i === F) return CENTRO[F - 1];
    const a = PAR[i][1], b = PAR[i + 1][0], u = cl((q - a) / (b - a)), de = i ? CENTRO[i - 1] : .5;
    return de + (CENTRO[i] - de) * u * u * (3 - 2 * u);
  }
  // a fachada cabe inteira; dentro do templo a cena enche a área
  function enquadrar(q) {
    const z = cl(q / PAR[1][0] / .8), s = z * z * (3 - 2 * z), lado = cena.offsetLeft > 0, mix = (a, b) => a + (b - a) * s;
    const l1 = lado ? Math.max(w, h) : Math.min(Math.max(w, h), w * 1.8);
    const l0 = lado ? Math.min(w * .92, (h - 60) / .78) : Math.min(l1, w * 1.1);
    const l = mix(l0, l1), y0 = lado ? Math.max((h - l0) / 2, 70 - .13 * l0) : (h - l0) / 2;
    R = { l, x: l < w ? w - l : Math.min(0, Math.max(w - l, w / 2 - foco(q) * l)), y: mix(y0, lado ? Math.max((h - l1) / 2, 72 - 0.20 * l1) : (h - l1) / 2) }; // a rede do fim nunca fica sob o menu
  }
  const perto = i => { for (let n = 0; n < N; n++) { if (bmps.has(i - n)) return i - n; if (bmps.has(i + n)) return i + n; } return -1; };
  function desenhar(q) {
    const a = Math.floor(q), f = q - a, i = perto(a);
    if (i < 0 && !capa) return false;
    const por = (img, al) => { cx.globalAlpha = al; cx.drawImage(img, R.x * d, R.y * d, R.l * d, R.l * d); };
    cx.globalAlpha = 1; cx.clearRect(0, 0, CW, CH);
    if (capa && (q < .02 || i < 0)) { por(capa, 1); cx.globalAlpha = 1; borda(); return true; }
    por(bmps.get(i), 1);
    if (i === a && f > .02 && bmps.has(a + 1)) por(bmps.get(a + 1), f);
    cx.globalAlpha = 1; borda();
    return i === a;
  }
  // quando o quadro é menor que a área, some com a emenda em cima e embaixo
  function borda() {
    const y0 = R.y * d, y1 = (R.y + R.l) * d, f = R.l * d * .11;
    cx.globalCompositeOperation = 'destination-out';
    const faixa = (de, ate, y) => { const g = cx.createLinearGradient(0, de, 0, ate); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(0, y, CW, f + 2); };
    if (R.x > 1 && cena.offsetLeft > 0) { const x = R.x * d, g = cx.createLinearGradient(x, 0, x + f * .35, 0); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(x - 1, 0, f + 2, CH); }
    if (y0 > 1 || cena.offsetLeft === 0) faixa(Math.max(0, y0), Math.max(0, y0) + f, Math.max(0, y0) - 1);
    if (y1 < CH - 1) faixa(y1, y1 - f, y1 - f - 1);
    cx.globalCompositeOperation = 'source-over';
  }
  // só o que está perto fica decodificado, para não estourar a memória do celular
  function janela(q) {
    const c = Math.round(q), dir = alvo >= pos ? 1 : -1, g = ger, de = dir > 0 ? c - 5 : c - 13, ate = dir > 0 ? c + 13 : c + 5;
    for (const [i, b] of bmps) if ((i < de - 4 || i > ate + 4) && !CHAVE.includes(i)) { b.close(); bmps.delete(i); }
    const ordem = [];
    for (let i = Math.max(0, de); i <= Math.min(N - 1, ate); i++) ordem.push(i);
    ordem.sort((x, y) => Math.abs(x - c) - Math.abs(y - c));
    for (const i of ordem) {
      if (pend.size >= 6) break;
      if (bmps.has(i) || pend.has(i) || !blobs[i]) continue;
      pend.add(i);
      createImageBitmap(blobs[i]).then(b => { if (g !== ger) return b.close(); pend.delete(i); bmps.set(i, b); sujo = true; acordar(); }, () => { if (g === ger) pend.delete(i); });
    }
  }
  async function baixar() {
    const g = ger, fila = [...CHAVE], url = n => BASE + k + '/' + n + '.webp';
    const pega = async n => { const r = await fetch(url(n)); if (!r.ok) throw r.status; return r.blob(); };
    for (const p of [8, 4, 2, 1]) for (let i = 0; i < N; i += p) if (!fila.includes(i)) fila.push(i);
    try { const m = await createImageBitmap(await pega('capa')); if (g !== ger) return m.close(); capa = m; sujo = true; acordar(); } catch { /* fica o primeiro quadro */ }
    let q = 0;
    const um = async () => {
      while (q < fila.length && g === ger) {
        const i = fila[q++];
        try {
          const b = await pega(String(i).padStart(3, '0')); if (g !== ger) return;
          blobs[i] = b;
          if (CHAVE.includes(i)) { const m = await createImageBitmap(b); if (g !== ger) return m.close(); bmps.set(i, m); }
          sujo = true; acordar();
        } catch { /* sem este quadro, vale o vizinho */ }
      }
    };
    await Promise.all(Array.from({ length: 8 }, um));
  }
  // matriz que leva o retângulo W x H da peça aos quatro cantos dele na tela
  function matriz(p, W, H) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = p, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
    const t = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / t, j = (dx1 * sy - sx * dy1) / t;
    return `matrix3d(${[(x1 - x0 + g * x1) / W, (y1 - y0 + g * y1) / W, 0, g / W, (x3 - x0 + j * x3) / H, (y3 - y0 + j * y3) / H, 0, j / H, 0, 0, 1, 0, x0, y0, 0, 1].map(v => +v.toFixed(8)).join()})`;
  }
  function camadas(q) {
    const a = Math.floor(q), f = q - a;
    pecas.forEach((e, i) => {
      const [de, ate] = PAR[Math.min(i + 1, F)], op = cl(2.5 - Math.max(de - q, q - ate, 0)), p = CANTOS[i][a], n = CANTOS[i][a + 1] || p;
      const ve = op > 0 && p;
      e.style.visibility = ve ? 'visible' : 'hidden';
      if (!ve) return;
      e.style.opacity = op;
      e.style.transform = matriz(p.map((v, k) => (v + (n[k] - v) * f) * R.l + (k % 2 ? R.y : R.x)), e.offsetWidth, e.offsetHeight);
    });
  }
  function passo(ts) {
    raf = 0; if (!vis) return;
    const dt = Math.min(64, ts - ult || 16); ult = ts;
    alvo = cl(-sec.getBoundingClientRect().top / (sec.offsetHeight - sec.firstElementChild.offsetHeight)) * tot;
    pos += (alvo - pos) * (1 - Math.exp(-dt / 90)); if (Math.abs(alvo - pos) < .0015) pos = alvo;
    const tr = trechos.find(t => pos <= t.ate) || trechos.at(-1), u = cl((pos - tr.de) / (tr.ate - tr.de));
    const qa = tr.a + (tr.b - tr.a) * u, solto = cl(Math.abs(alvo - pos) / .012);
    const q = Math.round(qa) + (qa - Math.round(qa)) * solto; // ao parar, encosta num quadro inteiro: sem imagem dobrada
    enquadrar(q); janela(q);
    const certo = desenhar(q); camadas(q);
    sec.classList.toggle('andou', pos > .04);
    sujo = !certo;
    if (pos !== alvo || (sujo && pend.size)) acordar();
  }
  const acordar = () => { if (!raf) raf = requestAnimationFrame(passo); };
  function trocar() {
    ger++; bmps.forEach(b => b.close()); capa?.close();
    k = pequeno.matches ? 'm' : 'd'; blobs = []; bmps = new Map(); pend = new Set(); capa = null;
    medir(); baixar(); acordar();
  }
  let lw = 0, lh = 0;
  new ResizeObserver(() => { if (cena.clientWidth !== lw || cena.clientHeight !== lh) { lw = cena.clientWidth; lh = cena.clientHeight; medir(); acordar(); } }).observe(cena);
  pequeno.addEventListener('change', trocar);
  addEventListener('scroll', acordar, { passive: true });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) acordar(); }).observe(sec);
  trocar();
})();
