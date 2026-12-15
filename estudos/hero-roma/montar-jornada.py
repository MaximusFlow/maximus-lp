# Gera ../../hero-jornada.html a partir do index.html atual, trocando só a abertura.
import pathlib
raiz=pathlib.Path(__file__).resolve().parents[2]
h=(raiz/'index.html').read_text()
i=h.index('<section class="hero hv-b"'); f=h.index('</section>',i)+len('</section>')
copy=h[h.index('<h1 id="hero-title"',i):h.index('</div>\n    <div class="hv-chaos',i)]
h=h[:i]+'''<section class="hero jornada" id="topo" aria-labelledby="hero-title">
  <div class="palco">
    <canvas aria-hidden="true"></canvas>
    <div class="passo abre" data-t="-1,0,3.1,3.6" data-m="-1,0,1.5,1.95">
      '''+copy.strip()+'''
    </div>
    <p class="passo fala" data-t="98,99,99,100" data-m="2.2,2.6,3.9,4.3">Cada área sustenta uma parte da empresa.</p>
    <p class="passo fala" data-t="4.5,4.9,7.2,7.7" data-m="4.7,5.1,7.1,7.6">Só que a informação fica espalhada.</p>
    <div class="passo fecha" data-t="8.5,9.2,99,99" data-m="8.5,9.2,99,99">
      <p class="t1">A gente liga tudo <em>num sistema só.</em></p>
      <div class="cta-row"><a class="btn wa" href="#contato">Agendar uma visita</a></div>
    </div>
    <span class="role" aria-hidden="true">Role para entrar</span>
  </div>
</section>'''+h[f:]
h=h.replace('<head>','<head>\n<meta name="robots" content="noindex">',1)
h=h.replace('</head>','''<style>
.hero.jornada{height:620vh;background:#0E0D0B;overflow:visible}
.palco{position:sticky;top:0;height:100vh;overflow:hidden}
.palco canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.palco::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(14,13,11,.72),rgba(14,13,11,0) 42%)}
.passo{position:absolute;z-index:2;left:min(var(--gutter),8vw);margin:0}
.abre,.fecha{top:50%;translate:0 -50%;width:min(500px,31vw)}
.hero.jornada .t1{font-size:clamp(32px,3.2vw,54px);margin:0}
.hero.jornada .sub{color:#CFC8BA;max-width:none}
.fecha{width:min(440px,23vw)}.fecha .cta-row{margin-top:28px}
.fala{bottom:9vh;max-width:20ch;font:400 clamp(28px,2.7vw,44px)/1.12 "EB Garamond",Georgia,serif;color:#F3EDE0;text-wrap:balance;text-shadow:0 1px 24px rgba(14,13,11,.9)}
.role{position:absolute;z-index:2;left:50%;bottom:22px;transform:translateX(-50%);font-size:14px;color:#CFC8BA;transition:opacity .3s}
.role::after{content:"";display:block;width:1px;height:26px;margin:8px auto 0;background:linear-gradient(#E9A126,transparent)}
.andou .role{opacity:0}
/* em pé: texto em cima, cena embaixo */
@media (max-aspect-ratio:4/5){
  .palco::after{background:linear-gradient(180deg,rgba(14,13,11,.9) 0,rgba(14,13,11,.7) 20%,rgba(14,13,11,0) 36%)}
  .abre,.fecha{top:calc(62px + 3.4vh);translate:none;width:auto;right:var(--gutter)}
  .hero.jornada .t1{font-size:clamp(27px,min(8.6vw,4.3vh),56px);max-width:19ch}
  .abre .sub,.abre .cta-note{display:none}
  .abre .cta-row{margin-top:20px}
  .fala{top:calc(62px + 3.4vh);bottom:auto;right:var(--gutter);font-size:clamp(28px,min(8.4vw,4.4vh),52px)}
  .fecha .cta-row{margin-top:14px}
  .role{bottom:calc(100vh - 100svh + 14px)}
}
@media (max-aspect-ratio:4/5) and (max-height:720px){.fecha .cta-row{display:none}} /* o botão do topo já está na tela */
/* janela quase quadrada: cena embaixo, texto no topo à esquerda */
@media (min-aspect-ratio:4/5) and (max-aspect-ratio:3/2){
  .abre{width:38vw}.fecha{top:84px;translate:none;width:60vw}.fecha .cta-row{margin-top:14px}
}
@media (max-height:560px) and (min-aspect-ratio:4/5){.abre .sub,.abre .cta-note,.role{display:none}.hero.jornada .t1{font-size:clamp(20px,6.4vh,34px)}.fala{font-size:24px}.abre,.fecha{top:56%}.abre{width:40vw}}
/* sem movimento ou sem JavaScript: só a imagem do templo pronto, sem trecho longo de rolagem */
.parada.jornada,html:not(.js) .jornada{height:auto}
.parada .palco,html:not(.js) .palco{position:relative;background:url(estudos/hero-roma/seq/d/067.webp) center/cover}
.parada canvas,.parada .fala,.parada .fecha,.parada .role,html:not(.js) .palco :is(canvas,.fala,.fecha,.role){display:none}
@media (max-aspect-ratio:4/5){.parada .palco,html:not(.js) .palco{background:#0E0D0B url(estudos/hero-roma/seq/m/053.webp) 50% 100%/auto 88% no-repeat}}
</style>
</head>''',1)
h=h.replace('</body>','<script src="estudos/hero-roma/jornada.js" defer></script>\n</body>',1)
(raiz/'hero-jornada.html').write_text(h)
