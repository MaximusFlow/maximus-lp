import {createRequire} from 'module';
const r=createRequire('/Users/marcohartz/Projetos/clientes/casagrande/VideosAppGestao/abertura-beneficios/package.json');
const pp=r('puppeteer-core');
const b=await pp.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const p=await b.newPage();await p.setViewport({width:1440,height:900,deviceScaleFactor:5});
await p.goto('http://localhost:8094/',{waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,2500));
await p.addStyleTag({content:'.frag,.hv-core{animation:none!important;transform:none!important;translate:none!important;box-shadow:none!important;rotate:none!important;position:relative!important;inset:auto!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;margin:40px!important;opacity:1!important}.hv-core{width:300px!important}.hv-wires{display:none}.hv-chaos{height:auto!important}html,body,.hero,.stage,.stage *{animation:none!important}html,body,.hero,.stage,.hv-chaos{background:transparent!important}.ruler,.hero::before,.hero::after,.stage::before,.stage::after{display:none!important}'});
const out={};
for(const [n,s] of [['f1','.frag.f1'],['f2','.frag.f2'],['f3','.frag.f3'],['f4','.frag.f4'],['f5','.frag.f5'],['f6','.frag.f6'],['core','.hv-core']]){
 const e=await p.$(s);await e.scrollIntoView();const bb=await e.boundingBox();out[n]=[bb.width,bb.height];
 await e.screenshot({path:`tex/${n}.png`,omitBackground:true});}
console.log(JSON.stringify(out));await b.close();
