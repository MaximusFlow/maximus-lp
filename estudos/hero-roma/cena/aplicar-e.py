s = open('main.js').read()
ini, fim = '// >>> cena e', '// <<< cena e'
bloco = ini + open('cena-e.js').read() + fim + '\n'
if ini in s:
    a, b = s.index(ini), s.index(fim) + len(fim) + 1
    s = s[:a] + bloco + s[b:]
else:
    s = s.replace('// ---- acumulacao', bloco + '// ---- acumulacao', 1)
    s = s.replace("PT=QS.get('pt')==='1',H=Math.round(PT?W*16/9:W*9/16);", "PT=QS.get('pt')==='1',H=Math.round(QS.get('s')==='e'?W:PT?W*16/9:W*9/16);", 1)
    s = s.replace("'sd','sm']", "'sd','sm',...[0,1,2,3,4].flatMap(i=>['k'+i+'a','k'+i+'b','p'+i])]", 1)
    s = s.replace("loadT().then(()=>{window.ready=1;", "window.rects=n=>(cache[n]||(cache[n]=scenes[n]())).rects();loadT().then(()=>{window.ready=1;", 1)
open('main.js', 'w').write(s)
r = open('render.mjs').read()
if "mode==='rects'" not in r:
    r = r.replace("if(mode==='still')", "if(mode==='rects')console.log(JSON.stringify(await p.evaluate(n=>rects(n),name)));else if(mode==='lista'){fs.mkdirSync(arg,{recursive:true});const ts=JSON.parse(fs.readFileSync('tempos.json'));const s=Date.now();for(let i=0;i<ts.length;i++){fs.writeFileSync(`${arg}/${String(i).padStart(3,'0')}.jpg`,Buffer.from((await p.evaluate((a,t,n)=>frame(a,t,n,24),name,ts[i],+n)).split(',')[1],'base64'));if(i%40==0)console.log(i,((Date.now()-s)/1000|0)+'s')}}else if(mode==='still')", 1)
    open('render.mjs', 'w').write(r)
