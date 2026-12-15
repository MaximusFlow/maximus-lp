# Leva a abertura aprovada para o site: arquivos em assets/hero/v1 e a seção no index.html.
# Os arquivos de assets/ ficam um ano no cache do navegador. Se mudar a abertura, trocar v1 por v2.
import pathlib, shutil, re
aqui = pathlib.Path(__file__).resolve().parent
raiz = aqui.parents[1]
V = 'assets/hero/v1/'
dest = raiz / V
shutil.copytree(aqui / 'solucoes' / 'd', dest / 'd', dirs_exist_ok=True)
shutil.copytree(aqui / 'solucoes' / 'm', dest / 'm', dirs_exist_ok=True)
css = (aqui / 'cartoes.css').read_text() + (aqui / 'solucoes.css').read_text()
(dest / 'hero.css').write_text(css.replace('estudos/hero-roma/solucoes/', ''))
js = (aqui / 'solucoes.js').read_text()
assert "'estudos/hero-roma/solucoes/'" in js
(dest / 'hero.js').write_text('window.CENA = ' + (aqui / 'solucoes' / 'cantos.json').read_text() + ';\n' + js.replace("'estudos/hero-roma/solucoes/'", f"'{V}'"))
p = (raiz / 'hero-solucoes.html').read_text()
i = p.index('<section class="hero solucoes"'); sec = p[i:p.index('</section>', i) + 10]
h = (raiz / 'index.html').read_text()
i = h.index('<section class="hero '); h = h[:i] + sec + h[h.index('</section>', i) + 10:]
if V not in h:
    h = h.replace('</head>', f'<link rel="stylesheet" href="{V}hero.css">\n</head>', 1).replace('</body>', f'<script src="{V}hero.js" defer></script>\n</body>', 1)
(raiz / 'index.html').write_text(h)
