import glob,os,sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
out='/Users/marcohartz/Projetos/maximus-flow/maximusflow-site-v3/estudos/hero-roma/seq'
def f(a):
    p,o,q=a;Image.open(p).save(o,'WEBP',quality=q,method=6);return os.path.getsize(o)
for k,q in (('d',int(sys.argv[1])),('m',int(sys.argv[2]))):
    os.makedirs(f'{out}/{k}',exist_ok=True)
    for x in glob.glob(f'{out}/{k}/*'): os.remove(x)
    L=[(p,f'{out}/{k}/{os.path.basename(p)[:-4]}.webp',q) for p in sorted(glob.glob(f'seq/{k}/*.jpg'))]
    with ThreadPoolExecutor(8) as e: s=list(e.map(f,L))
    print(k,len(s),sum(s)//1024,'KB',max(s)//1024)
print(f(('out/d-10.jpg',out+'/d/fim.webp',80))//1024,f(('out/dp-10.jpg',out+'/m/fim.webp',80))//1024)
