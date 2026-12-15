// Fotografa os cards de cartoes-tex.html para virarem textura (a = começo, b = completo)
import {createRequire} from 'module';
const r=createRequire('/Users/marcohartz/Projetos/clientes/casagrande/VideosAppGestao/abertura-beneficios/package.json');const pp=r('puppeteer-core');
const b=await pp.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:600,height:900,deviceScaleFactor:4});
await p.goto('file://'+process.cwd()+'/cartoes-tex.html');await p.evaluate(()=>document.fonts.ready);
const c=await p.$$('.cx');
for(const n of [0,3]){await p.evaluate(n=>document.querySelectorAll('.cx').forEach(e=>e.dataset.n=n),n);for(let i=0;i<5;i++)await c[i].screenshot({path:`tex/k${i}${n?'b':'a'}.png`,omitBackground:true})}
const g=await p.$$('.no');for(let i=0;i<g.length;i++)await g[i].screenshot({path:`tex/n${i}.png`,omitBackground:true});
console.log('sobra',await p.evaluate(()=>[...document.querySelectorAll('.cx .m')].map(e=>e.scrollHeight-e.clientHeight)));
await b.close();
