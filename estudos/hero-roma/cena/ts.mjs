import {createRequire} from 'module';
const r=createRequire('/Users/marcohartz/Projetos/clientes/casagrande/VideosAppGestao/abertura-beneficios/package.json');const pp=r('puppeteer-core');
const b=await pp.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});
const sizes=process.argv[2].split(','),ps=process.argv[3].split(',').map(Number),cpu=+process.argv[4]||0;
const esp=t=>new Promise(r=>setTimeout(r,t));
for(const z of sizes){const [w,h]=z.split('x').map(Number),m=w<900;const p=await b.newPage();const er=[];
 p.on('pageerror',e=>er.push(e.message));p.on('response',q=>q.status()>=400&&er.push(q.status()+' '+q.url()));
 await p.setViewport({width:w,height:h,deviceScaleFactor:m?3:(w>1500?1:2),isMobile:m,hasTouch:m});
 await p.goto('http://localhost:8094/hero-solucoes.html',{waitUntil:'networkidle0'});await esp(1200);
 const ir=q=>p.evaluate(q=>{const s=document.querySelector('.solucoes'),T=+getComputedStyle(s).getPropertyValue('--telas');scrollTo({top:q/T*(s.offsetHeight-s.firstElementChild.offsetHeight),behavior:'instant'})},q);
 for(const q of ps){await ir(q);await esp(1300);await p.screenshot({path:`out/s-${z}-${q}.jpg`,type:'jpeg',quality:88})}
 console.log(z,'sobra horizontal',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),er);
 if(cpu){const c=await p.createCDPSession();await c.send('Emulation.setCPUThrottlingRate',{rate:cpu});await ir(0);await esp(1200);
  console.log(await p.evaluate(()=>new Promise(R=>{const s=document.querySelector('.solucoes'),T=s.offsetHeight-innerHeight,d=[];let a=performance.now(),l=a;const f=n=>{d.push(n-l);l=n;const u=(n-a)/8000;scrollTo({top:T*u,behavior:'instant'});if(u<1)requestAnimationFrame(f);else{d.sort((x,y)=>x-y);R('media '+(d.reduce((x,y)=>x+y)/d.length).toFixed(1)+' ms, p95 '+d[d.length*.95|0].toFixed(1)+', pior '+d.at(-1).toFixed(1))}};requestAnimationFrame(f)})))}
 await p.close()}
await b.close();
