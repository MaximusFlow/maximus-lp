// The house: one render per group of lamps, added together on the GPU in linear light, so each room really turns on and off.
(() => {
  const { $$, calm, clamp, progress, fit } = modelo;
  const rooms = ['entrada', 'jardim', 'sala', 'cozinha', 'quarto', 'escritorio'];
  const stage = document.querySelector('.palco'), cv = stage.querySelector('canvas');
  const keys = Object.fromEntries($$('.chave').map(b => [b.dataset.l, b]));
  const level = {}, goal = {}, byHand = {};
  const at = { entrada: -1, jardim: -1, sala: .12, cozinha: .27, quarto: .42, escritorio: .57 };
  let p = 0, born = 0;

  // The wire and the photo drift do not depend on WebGL.
  const body = document.querySelector('.corpo'), wire = document.querySelector('.fio');
  progress(body, () => {
    const r = body.getBoundingClientRect(), y = calm ? 1 : clamp((innerHeight * .62 - r.top) / r.height);
    wire.style.setProperty('--y', y);
    wire.style.setProperty('--q', y * r.height + 'px');
  }, 'pass');
  $$('[data-passa]').forEach(s => progress(s, v => s.style.setProperty('--p', calm ? .5 : v), 'pass'));
  const end = document.querySelector('.fim');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { end.classList.add('v'); o.disconnect(); } }, { threshold: .35 }).observe(end);

  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) { document.querySelector('.chaves').hidden = true; return; }
  const names = ['ceu', ...rooms];
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D t[7];uniform sampler2D z;uniform float w[7];uniform vec2 box,img,pan,foc;uniform float zoom;
vec3 q(sampler2D s,vec2 u,float k){vec3 c=texture2D(s,u).rgb;return c*c*k;}
void main(){float s=max(box.x/img.x,box.y/img.y)*zoom;vec2 sz=box/(img*s);vec2 o=(1.-sz)*foc;vec2 u=o+vec2(v.x,1.-v.y)*sz;
float d=texture2D(z,u).r;u+=pan*(d-.35);
vec3 c=q(t[0],u,w[0])*vec3(.42,.66,.78)+q(t[1],u,w[1])+q(t[2],u,w[2])+q(t[3],u,w[3])+q(t[4],u,w[4])+q(t[5],u,w[5])+q(t[6],u,w[6]);
c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/170.,1.);}`));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { document.querySelector('.chaves').hidden = true; return; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  const u = { t: U('t'), z: U('z'), w: U('w'), box: U('box'), img: U('img'), pan: U('pan'), foc: U('foc'), zoom: U('zoom') };
  gl.uniform1iv(u.t, [0, 1, 2, 3, 4, 5, 6]); gl.uniform1i(u.z, 7);

  const tall = matchMedia('(max-aspect-ratio:9/10)');
  let set = null, size = [1, 1], ready = false, turn = 0;
  function load() {
    const k = tall.matches ? 'm' : 'd', my = ++turn;
    if (set === k) return;
    set = k; ready = false;
    Promise.all([...names, 'prof'].map(async n => {
      const g = new Image(); g.src = `/assets/oferta/casa/${k}-${n}.webp`; await g.decode(); return g;
    })).then(im => {
      if (my !== turn) return;
      im.forEach((g, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, g);
        for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      });
      size = [im[0].width, im[0].height]; ready = true; born = 0;
      stage.classList.add('gl');
    }).catch(() => {});
  }
  load(); tall.addEventListener('change', load);

  for (const r of rooms) {
    level[r] = calm ? 1 : 0;
    keys[r].addEventListener('click', () => { byHand[r] = !(goal[r] > 0); });
  }
  let mx = 0, my = 0, cx = 0, cy = 0;
  if (matchMedia('(hover:hover)').matches && !calm) stage.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  const draw = (v, now) => {
    if (!ready) return;
    if (!born) born = now;
    p = v;
    const age = (now - born) / 1000;
    rooms.forEach((r, i) => {
      const auto = calm || (at[r] < 0 ? age > .5 + i * .45 : p > at[r]);
      goal[r] = (r in byHand ? byHand[r] : auto) ? 1 : 0;
      // A lamp snaps on and then settles; it fades faster than it warms.
      level[r] += (goal[r] - level[r]) * (goal[r] ? .13 : .2);
      keys[r].setAttribute('aria-pressed', goal[r] > 0);
    });
    cx += (mx - cx) * .05; cy += (my - cy) * .05;
    fit(cv, 1.5);
    gl.viewport(0, 0, cv.width, cv.height);
    const e = window.casaLuz[set];
    gl.uniform1fv(u.w, names.map((n, i) => e[n] * (i ? level[n] : 1)));
    gl.uniform2f(u.box, cv.width, cv.height); gl.uniform2f(u.img, ...size);
    gl.uniform2f(u.pan, cx * -.012, cy * -.008);
    gl.uniform2f(u.foc, set === 'd' ? .66 : .5, .58);
    gl.uniform1f(u.zoom, 1.02 + (calm ? 0 : p * .16));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  // Reduced motion still needs the loop, because the switches keep working.
  progress(document.querySelector('.casa'), (v, now) => draw(calm ? 1 : v, now));
})();
