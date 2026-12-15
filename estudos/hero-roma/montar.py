# Gera ../../hero-roma.html a partir do index.html atual, trocando só a abertura.
import re,pathlib
raiz=pathlib.Path(__file__).resolve().parents[2]
h=(raiz/'index.html').read_text()
i=h.index('<div class="hv-chaos'); f=h.index('</section>',i)
h=h[:i]+'''</div>
</section>'''+h[f+len('</section>'):]
h=h.replace('<section class="hero hv-b" id="topo" aria-labelledby="hero-title">','''<section class="hero roma" id="topo" aria-labelledby="hero-title">
  <video id="rv" muted playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>''',1)
h=h.replace('<head>','<head>\n<meta name="robots" content="noindex">',1)
css='''<style>
.hero.roma{overflow:hidden;background:#0E0D0B}
.roma video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:68% 50%}
.roma::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(14,13,11,.9) 0%,rgba(14,13,11,.74) 28%,rgba(14,13,11,0) 44%),linear-gradient(0deg,#0E0D0B 0%,rgba(14,13,11,0) 14%)}
.roma .stage{z-index:1;display:flex;min-height:100vh;min-height:100svh}
.roma .copy{width:min(500px,28vw)}
.roma .t1{font-size:clamp(34px,3.2vw,54px)}
.hero.roma .sub{color:#CFC8BA;max-width:none}
@media (max-width:1100px){
  .roma video{top:auto;bottom:0;height:46svh;object-position:74% 50%}
  .roma::after{background:linear-gradient(0deg,#0E0D0B 0%,rgba(14,13,11,0) 8%,rgba(14,13,11,0) 38%,#0E0D0B 46%)}
  .roma .stage{align-items:flex-start;padding-top:100px;padding-bottom:48svh}
  .roma .copy{width:min(640px,100%)}
}
.troca{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:90;display:flex;gap:4px;padding:5px;border-radius:10px;background:rgba(20,18,14,.94);border:1px solid rgba(236,230,218,.18);max-width:calc(100vw - 20px)}
.troca button{min-height:40px;padding:0 14px;border:0;border-radius:7px;background:none;color:#CFC8BA;font:500 13px/1.1 Geist,sans-serif;cursor:pointer;white-space:nowrap}
.troca button[aria-pressed=true]{background:#D9951C;color:#14110C}
@media (max-width:560px){.troca button{padding:0 9px;font-size:12px}}
</style>
</head>'''
h=h.replace('</head>',css,1)
h=h.replace('</body>','''<div class="troca" role="group" aria-label="Versões do vídeo">
<button data-v="a">A. Pórtico</button><button data-v="b">B. Templo</button><button data-v="c">C. Travessia</button><button data-r>Repetir</button></div>
<script>
(()=>{const v=document.getElementById('rv'),bs=[...document.querySelectorAll('[data-v]')];
const parado=matchMedia('(prefers-reduced-motion: reduce)').matches;
function ver(k){bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k));if(parado)v.poster='estudos/hero-roma/'+k+'-fim.jpg';else v.src='estudos/hero-roma/'+k+'.mp4';history.replaceState(null,'','?v='+k);if(!parado)v.play().catch(()=>{})}
bs.forEach(b=>b.onclick=()=>{scrollTo(0,0);ver(b.dataset.v)});
document.querySelector('[data-r]').onclick=()=>{scrollTo(0,0);v.currentTime=0;v.play()};
const q=new URLSearchParams(location.search).get('v');ver('abc'.includes(q)&&q?q:'a');})();
</script>
</body>''',1)
(raiz/'hero-roma.html').write_text(h)
