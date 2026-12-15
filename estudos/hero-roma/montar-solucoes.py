# Gera ../../hero-solucoes.html a partir do index.html atual, trocando só a abertura.
import pathlib
aqui = pathlib.Path(__file__).resolve().parent
raiz = aqui.parents[1]
h = (raiz / 'index.html').read_text()
i = h.index('<section class="hero hv-b"')
f = h.index('</section>', i) + len('</section>')
copy = h[h.index('<h1 id="hero-title"', i):h.index('</div>\n    <div class="hv-chaos', i)].strip()
h = h[:i] + f'''<section class="hero solucoes" id="topo" aria-labelledby="hero-title">
  <div class="palco">
    <div class="copy">
      {copy}
    </div>
    <div class="cena">
      <canvas aria-hidden="true"></canvas>
      <div class="sobre" aria-hidden="true">
{(aqui / 'cartoes.html').read_text()}      </div>
      <span class="role" aria-hidden="true">Role para entrar</span>
      <small class="ex">Dados de exemplo</small>
    </div>
  </div>
</section>''' + h[f:]
h = h.replace('<head>', '<head>\n<meta name="robots" content="noindex">', 1)
h = h.replace('</head>', '<link rel="stylesheet" href="estudos/hero-roma/cartoes.css">\n<style>\n' + (aqui / 'solucoes.css').read_text() + '</style>\n</head>', 1)
h = h.replace('</body>', '<script>window.CENA=' + (aqui / 'solucoes' / 'cantos.json').read_text() + '</script>\n<script src="estudos/hero-roma/solucoes.js" defer></script>\n</body>', 1)
(raiz / 'hero-solucoes.html').write_text(h)
