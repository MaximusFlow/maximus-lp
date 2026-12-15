import {createRequire} from 'module';const r=createRequire('/Users/marcohartz/Projetos/clientes/casagrande/VideosAppGestao/abertura-beneficios/package.json');const pp=r('puppeteer-core');
const b=await pp.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files']});const p=await b.newPage();await p.setViewport({width:1400,height:900,deviceScaleFactor:3});
await p.goto('file://'+process.cwd()+'/telas.html');await p.evaluate(()=>document.fonts.ready);
for(const n of ['wa','xl','ml','nt','cr','od','sd','sm'])await (await p.$('#'+n)).screenshot({path:`tex/${n}.png`,omitBackground:true});await b.close();
