import glob, os, json
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
out = '/Users/marcohartz/Projetos/maximus-flow/maximusflow-site-v3/estudos/hero-roma/solucoes'
def f(a):
    p, o, w, q = a
    im = Image.open(p)
    if im.width != w: im = im.resize((w, w), Image.LANCZOS)
    im.save(o, 'WEBP', quality=q, method=6)
    return os.path.getsize(o)
src = sorted(glob.glob('seq/e/*.jpg'))
for k, w, q in (('d', 1440, 64), ('m', 1000, 50)):
    os.makedirs(f'{out}/{k}', exist_ok=True)
    with ThreadPoolExecutor(8) as e:
        s = list(e.map(f, [(p, f'{out}/{k}/{os.path.basename(p)[:-4]}.webp', w, q) for p in src]))
    print(k, len(s), sum(s) // 1024, 'KB, maior', max(s) // 1024, 'KB; capa', f(('out/e-0.jpg', f'{out}/{k}/capa.webp', 2000 if k == 'd' else 1200, 80)) // 1024, 'KB')
json.dump({'n': len(src), 'par': json.load(open('par.json')), 'q': json.load(open('cantos.json'))}, open(out + '/cantos.json', 'w'), separators=(',', ':'))
