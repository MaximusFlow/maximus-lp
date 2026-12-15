import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const QS=new URLSearchParams(location.search),W=+(QS.get('w')||1920),PT=QS.get('pt')==='1',H=Math.round(QS.get('s')==='e'?W:PT?W*16/9:W*9/16);
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
R.setSize(W,H);R.setPixelRatio(1);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;document.body.appendChild(R.domElement);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ez=(x)=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},eo=x=>1-Math.pow(1-cl(x),4),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const halton=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
const AMB=new T.Color('#E9A126');
// ---- pedra
const NOISE=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;
function stone(color,rough,opt={}){
  const m=new T.MeshStandardMaterial({color,roughness:rough,metalness:0});
  m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSP;').replace('#include <begin_vertex>',`#include <begin_vertex>
    vec4 sp=vec4(position,1.);
    vSP=position;
    #ifdef USE_INSTANCING
    vSP+=vec3(float(gl_InstanceID)*13.7,float(gl_InstanceID)*5.1,0.);
    #endif`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vSP;'+NOISE)
    .replace('#include <color_fragment>',`#include <color_fragment>
      float ns=fb(vSP*${(opt.s||1.3).toFixed(2)});float w1=fb(vSP*.9+3.);
      float vein=1.-smoothstep(0.,.045,abs(fb(vSP*vec3(1.1,.55,1.1)+w1*1.6)-.5));
      diffuseColor.rgb*=.62+.75*ns;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${opt.vein||'.30,.235,.15'}),vein*${(opt.va??.32).toFixed(2)});
      float pit=smoothstep(.62,.8,n3(vSP*23.));diffuseColor.rgb*=1.-.35*pit;`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(ns-.5)*.5,.08,1.);`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {float hh=fb(vSP*9.)*.5+n3(vSP*31.)*.12;vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);
      vec3 g=sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(det)*normal-${(opt.b||.02).toFixed(3)}*g);}`);
  };m.customProgramCacheKey=()=>JSON.stringify(opt);return m;}
// ---- coluna canelada com base e capitel
function lathe(pts,seg=72){return new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg)}
function torus(y,h,r,o){const a=[];for(let i=0;i<=10;i++){const t=-Math.PI/2+Math.PI*i/10;a.push([r+Math.cos(t)*o,y+h/2+Math.sin(t)*h/2])}return a}
function column(Ht,rad){
  const g=[];const b=rad*.95,y0=b*.95,cap=rad*1.05,y1=Ht-cap;
  const pl=new T.BoxGeometry(rad*2.75,b*.35,rad*2.75);pl.translate(0,b*.175,0);g.push(pl);
  g.push(lathe([[0.01,b*.35],...torus(b*.35,b*.3,rad*1.12,rad*.22),[rad*1.1,b*.66],[rad*1.05,b*.7],...torus(b*.72,b*.2,rad*1.04,rad*.14),[rad*1.02,b*.95],[rad*.9,b*.95]]));
  const F=20,S=F*10,V=28,pos=[],idx=[];
  for(let j=0;j<=V;j++){const v=j/V,y=lerp(y0,y1,v);const e=rad*(1-.15*Math.pow(v,1.7));const fade=sm(0,.035,v)*(1-sm(.965,1,v));
    for(let i=0;i<=S;i++){const th=i/S*Math.PI*2,u=(i/10)%1;const c=Math.pow(Math.sin(Math.PI*cl((u-.09)/.82)),.62);const r=e*(1-.085*c*fade);pos.push(Math.cos(th)*r,y,Math.sin(th)*r)}}
  for(let j=0;j<V;j++)for(let i=0;i<S;i++){const a=j*(S+1)+i,c=a+S+1;idx.push(a,c,a+1,c,c+1,a+1)}
  const sh=new T.BufferGeometry();sh.setAttribute('position',new T.Float32BufferAttribute(pos,3));sh.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));sh.setIndex(idx);sh.computeVertexNormals();
  const n=sh.attributes.normal;for(let j=0;j<=V;j++){const a=j*(S+1),c=a+S;for(const k of [0,1,2]){const m=(n.array[a*3+k]+n.array[c*3+k])/2;n.array[a*3+k]=n.array[c*3+k]=m}}
  g.push(sh);const r=rad*.85;
  g.push(lathe([[r*.98,y1],...torus(y1,cap*.12,r,r*.1),[r,y1+cap*.14],[r,y1+cap*.3],...torus(y1+cap*.3,cap*.08,r,r*.07),[r*1.04,y1+cap*.4],[r*1.14,y1+cap*.48],[r*1.3,y1+cap*.58],[r*1.42,y1+cap*.66],[r*1.44,y1+cap*.7],[.01,y1+cap*.7]]));
  const ab=new T.BoxGeometry(r*3.05,cap*.3,r*3.05);ab.translate(0,Ht-cap*.15,0);g.push(ab);
  const nn=g.map(x=>{const q=x.index?x.toNonIndexed():x;for(const k of Object.keys(q.attributes))if(!['position','normal','uv'].includes(k))q.deleteAttribute(k);return q});
  return mergeGeometries(nn);}
const box=(w,h,d,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);return g};
const texs={};const TL=new T.TextureLoader();
async function loadT(){for(const n of ['f1','f2','f3','f4','f5','f6','core','wa','xl','ml','nt','cr','od','sd','sm',...[0,1,2,3,4].flatMap(i=>['k'+i+'a','k'+i+'b']),'n0','n1','n2','n3','n4','n5']){const t=await TL.loadAsync('tex/'+n+'.png');t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;texs[n]=t}
  for(const [f,u] of [['EBG','eb-garamond-latin'],['Ten','tenor-sans-latin']]){const ff=new FontFace(f,`url(tex/${u}.woff2)`);await ff.load();document.fonts.add(ff)}}
function card(n,w){const t=texs[n],a=t.image.height/t.image.width;const m=new T.Mesh(new T.PlaneGeometry(w,w*a),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.02,side:T.DoubleSide}));
  const sh=new T.Mesh(new T.BoxGeometry(w*.985,w*a*.985,.05),new T.MeshBasicMaterial({color:'#0c0a07'}));sh.position.z=-.032;sh.castShadow=true;sh.material.transparent=true;m.add(sh);m.h=w*a;m.w=w;m.back=sh;return m}
function label(txt,w,h,size,sp=.16){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const x=c.getContext('2d');x.fillStyle='#fff';x.font=`${size}px Ten`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=Math.round(size*sp)+'px';x.fillText(txt,512+size*sp/2,c.height/2);const t=new T.CanvasTexture(c);t.anisotropy=16;
  return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,color:AMB.clone(),blending:T.NormalBlending,depthWrite:false}))}
// ---- fio de luz: cresce de 0 a 1 e ganha um pulso
function wire(pts,r=.018,smooth=true){const crv=smooth?new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'centripetal'):(()=>{const c=new T.CurvePath();for(let i=0;i<pts.length-1;i++)c.add(new T.LineCurve3(new T.Vector3(...pts[i]),new T.Vector3(...pts[i+1])));return c})();
  const g=new T.TubeGeometry(crv,260,r,8,false);const m=new T.ShaderMaterial({uniforms:{p:{value:0},c:{value:AMB},k:{value:1},q:{value:-1}},vertexShader:'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying float u;uniform float p,k,q;uniform vec3 c;void main(){if(u>p)discard;float h=exp(-pow((p-u)*26.,2.))*step(p,.999);float pu=exp(-pow((u-q)*22.,2.));gl_FragColor=vec4(c*k*(1.05+5.*h+3.2*pu),1.);}'});
  const o=new T.Mesh(g,m);o.crv=crv;o.set=(p,q=-1,k=1)=>{m.uniforms.p.value=p;m.uniforms.q.value=q;m.uniforms.k.value=k;o.p=p;o.k=k;o.visible=p>.001};o.set(0);return o}
// ---- cena base
function base(o){const s=new T.Scene();s.background=new T.Color(o.bg||'#070605');
  const key=new T.DirectionalLight(o.keyC,1);key.castShadow=true;const sky=new T.DirectionalLight(o.skyC||'#9DB0C8',1);sky.castShadow=true;
  for(const [l,z] of [[key,o.map||2048],[sky,2048]]){l.shadow.mapSize.set(z,z);const c=l.shadow.camera,e=o.ext||16;c.left=-e;c.right=e;c.top=e;c.bottom=-e;c.near=1;c.far=120;l.shadow.bias=-.0006;l.shadow.normalBias=.03;s.add(l,l.target)}
  const gl=[0,1,2].map(()=>{const p=new T.PointLight(AMB,0,0,2);s.add(p);return p});
  const vol=[];for(let i=0;i<4;i++){const g=new T.PlaneGeometry(1,1);const n=g.attributes.normal;for(let k=0;k<n.count;k++)n.setXYZ(k,0,0,o.volN??-1);const m=new T.Mesh(g,new T.MeshLambertMaterial({color:'#fff',transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace('#if ( NUM_POINT_LIGHTS > 0 )','#if 0 && ( NUM_POINT_LIGHTS > 0 )'))};m.receiveShadow=true;m.frustumCulled=false;m.renderOrder=5;s.add(m);vol.push(m)}
  const cam=new T.PerspectiveCamera(o.fov||35,W/H,.1,200);
  return {s,key,sky,gl,vol,cam,o,wires:[],emit:[],focus:15,ap:.02,shift:0}}
const mesh=(g,m,s)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;s.add(x);return x};
const scenes={};
// A: o portico se abre
scenes.a=()=>{const S=base({keyC:'#FFB45A',ext:15,fov:34});const {s}=S;S.dur=6;
  const M=stone('#57503f',.62),F=stone('#16130f',.5,{s:.5,va:.05,b:.006});
  const fl=mesh(new T.PlaneGeometry(120,120).rotateX(-Math.PI/2),F,s);
  const g=column(9,.72),N=13,cols=[];for(const sd of [-1,1])for(let i=0;i<N;i++){const c=mesh(g,M,s);c.sd=sd;c.i=i;c.rotation.y=(i*7+sd)*.31;cols.push(c)}
  mesh(mergeGeometries([box(80,1.1,2.5,0,9.55,0),box(80,.5,2.8,0,10.35,0),box(80,.9,3.3,0,11.05,0)]),M,s);
  mesh(mergeGeometries([box(80,.28,3.1,0,.14,0),box(80,.14,4.1,0,.07,0)]),M,s);
  const P=card('core',3.5);P.position.set(0,3.75,-3.2);s.add(P);
  const C=[['f1',-3.4,6.05,-2.6,.16],['f2',3.35,6.0,-2.9,-.16],['f3',-3.8,3.72,-2.3,.2],['f4',3.8,3.75,-2.3,-.2],['f5',-3.2,1.42,-2.0,.14],['f6',3.2,1.55,-2.2,-.14]].map(([n,x,y,z,r],i)=>{const c=card(n,2.15);c.p0=[x,y,z];c.rotation.set(0,r,(i%2?-1:1)*.045);s.add(c);
    const w=(()=>{const q=Math.sign(x),e=Math.abs(x)-1.0,yy=3.75+Math.sign(Math.round(y-3.75))*.95;return wire([[q*(e+.02),y,z-.04],[q*(e-.16),y,z-.06],[q*lerp(e,1.76,.6),lerp(y,yy,.75),lerp(z,-3.2,.6)],[q*1.9,yy,-3.22],[q*1.72,yy,-3.22]],.018)})();s.add(w);S.wires.push(w);return c});
  S.emit=[()=>[(rnd()-.5)*3.4,3.75+(rnd()-.5)*3.3,-2.9]];
  S.upd=t=>{for(const c of cols){const d=ez((t-.55-c.i*.07)/2.7);const x0=.74+c.i*1.48,x1=5.35+c.i*2.15;c.position.set(c.sd*lerp(x0,x1,d),.28,0);c.rotation.y=(c.i*7+c.sd)*.31+c.sd*d*.9}
    const op=ez((t-.7)/2.6);P.scale.setScalar(lerp(.9,1,eo((t-1.2)/2)));
    C.forEach((c,i)=>{const k=eo((t-1.9-i*.12)/1.3);c.position.set(c.p0[0]*lerp(.75,1,k),c.p0[1]+Math.sin(t*1.1+i*1.7)*.05,lerp(-6,c.p0[2],k));c.material.opacity=k;c.back.material.opacity=k;c.visible=k>.01;S.wires[i].set(ez((t-2.9-i*.13)/1.1),(t-4.2-i*.16)/1.2)});
    S.cam.position.set(lerp(.5,0,ez(t/5.5)),lerp(2.0,3.0,ez(t/5.5)),lerp(19.5,15.6,ez(t/5.6)));S.look=[0,lerp(4.2,4.0,ez(t/5)),0];S.shift=.165;S.focus=S.cam.position.z+lerp(0,2.8,op);
    S.L={key:[[5,13,-21],lerp(9,3,op),1.4],sky:[lerp(.42,.72,op)],skyDir:[-.5,.6,.9],glow:lerp(2,42,sm(1.6,4,t)),vol:lerp(.42,.055,sm(1.2,4.2,t)),volD:[10,30]}}
  return S};
// B: cada area e um pilar
scenes.b=()=>{const S=base({keyC:'#FFD9A0',ext:15,fov:30,volN:1});const {s}=S;S.dur=6.5;
  const M=stone('#4d4637',.6),F=stone('#14110d',.3,{s:.5,va:.05,b:.006});mesh(new T.PlaneGeometry(120,120).rotateX(-Math.PI/2),F,s);
  mesh(mergeGeometries([box(15,.22,5.6,0,.11,-.6),box(14.2,.22,4.8,0,.33,-.6),box(13.4,.22,4,0,.55,-.6)]),M,s);
  const g=column(5.6,.56),X=[-5.35,-2.95,2.95,5.35],nm=['COMERCIAL','OPERAÇÃO','FINANCEIRO','PESSOAS'];
  const pg=mergeGeometries([box(1.9,.16,1.9,0,.08,0),box(1.66,1.12,1.66,0,.7,0),box(1.9,.16,1.9,0,1.33,0)]);
  const cols=X.map((x,i)=>{const G=new T.Group();const a=mesh(g,M,G);a.position.y=1.41;a.rotation.y=i*.7;mesh(pg,M,G);const pl=new T.Mesh(new T.BoxGeometry(1.5,.56,.03),new T.MeshStandardMaterial({color:'#0b0906',roughness:.45}));pl.position.set(0,.71,.835);pl.receiveShadow=true;G.add(pl);const l=label(nm[i],1.5,.5,104);l.position.set(0,.71,.856);G.add(l);G.l=l;G.position.x=x;s.add(G);return G});
  for(const x of X)for(const z of [-3.4]){const c=mesh(g,M,s);c.back=1;c.position.set(x,2.07,z);c.x0=x;(S.bk=S.bk||[]).push(c)}
  mesh(box(13,.1,6.6,0,.6,-1.6),M,s);
  const top=new T.Group();s.add(top);mesh(mergeGeometries([box(12.9,.62,1.75,0,.31,0),box(12.7,.62,1.6,0,.93,0),box(13.5,.2,2.3,0,1.34,0)]),M,top);
  const sh=new T.Shape();sh.moveTo(-6.75,0);sh.lineTo(6.75,0);sh.lineTo(0,2.35);sh.closePath();const sh2=new T.Shape();sh2.moveTo(-5.5,.22);sh2.lineTo(5.5,.22);sh2.lineTo(0,2.02);sh2.closePath();
  const ped=new T.ExtrudeGeometry(sh2,{depth:1.2,bevelEnabled:false});ped.translate(0,1.44,-.75);mesh(ped,M,top);
  const ring=sh.clone();const ho=new T.Path();ho.moveTo(-5.5,.22);ho.lineTo(0,2.02);ho.lineTo(5.5,.22);ho.closePath();ring.holes.push(ho);const rg=new T.ExtrudeGeometry(ring,{depth:2.3,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});rg.translate(0,1.44,-1.15);mesh(rg,M,top);
  // simbolo MF no frontao
  const mf=(P)=>{const q=new T.Shape();P.forEach(([x,y],i)=>{const a=(x-263)/360*1.55,b=-(y-252)/360*1.55;i?q.lineTo(a,b):q.moveTo(a,b)});return new T.ShapeGeometry(q)};
  const MF=new T.Mesh(mergeGeometries([mf([[83,141],[126,141],[209,279],[292,140],[443,140],[443,188],[312,188],[220,340],[197,340],[132,233],[132,364],[83,364]]),mf([[335,227],[412,227],[412,274],[335,274],[335,364],[286,364],[286,306]])]),new T.MeshBasicMaterial({color:AMB.clone(),side:T.DoubleSide}));MF.position.set(0,1.44+.83,.47);top.add(MF);
  const P=card('core',3.55);P.position.set(0,3.65,-.2);s.add(P);
  const yT=.66+1.41+5.6;
  const ws=X.map((x,i)=>{const sg=Math.sign(x),z=.86;return wire([[x,2.12,.62+.2],[x,yT-.75,.62],[x,yT+.31,.9],[sg*.9+(Math.abs(x)>4?sg*.28:0),yT+.31,.9],[sg*.9+(Math.abs(x)>4?sg*.28:0),5.38,-.1]],.022,false)});ws.forEach(w=>{s.add(w);S.wires.push(w)});
  S.emit=[()=>[(rnd()-.5)*3.5,3.65+(rnd()-.5)*3.4,.1]];
  S.upd=t=>{const ord=[1,0,0,1];cols.forEach((c,i)=>{const k=eo((t-.15-ord[i]*.3-(i>1?.12:0))/1.9);c.position.y=lerp(-7.4,.66,k);c.l.material.opacity=1;c.l.material.color.set('#F3E4C4').multiplyScalar(lerp(.35,1.1,sm(2.7+ord[i]*.1,3.2,t)))});
    S.bk.forEach((c,i)=>{c.position.y=lerp(-6,2.07,eo((t-.5-i*.08)/1.9))});const d=ez((t-1.35)/1.35);top.position.set(0,yT+lerp(5.5,0,d),0);
    ws.forEach((w,i)=>w.set(ez((t-2.75-ord[i]*.12)/1.35),((t-4.5-i*.22)/1.1)));
    const on=sm(3.8,4.5,t);MF.material.color.copy(AMB).multiplyScalar(lerp(.04,1.15,on));P.material.color.setScalar(lerp(.0,1,on));P.material.opacity=on;P.back.material.opacity=on;P.visible=on>.01;P.scale.setScalar(lerp(.94,1,eo((t-3.8)/1)));
    const k=ez(t/6.2);S.cam.position.set(lerp(-5.5,-2.2,k),lerp(1.4,2.5,k),lerp(29,26.6,k));S.look=[0,lerp(5.6,5.3,k),0];S.shift=.17;S.focus=27;
    S.L={key:[[-19,13,9],5.4,1.2],sky:[.4],skyDir:[.3,.8,.5],glow:lerp(0,46,on),vol:.012,volD:[14,44]}}
  return S};
// C: travessia entre as colunas
scenes.c=()=>{const S=base({keyC:'#FFC27A',ext:30,map:4096,fov:42});const {s}=S;S.dur=7;
  const M=stone('#665d4a',.6),F=stone('#1d1914',.3,{s:.5,va:.05,b:.006});mesh(new T.PlaneGeometry(160,160).rotateX(-Math.PI/2),F,s);
  const g=column(8.2,.68);const n=13;for(const sd of [-1,1])for(let i=0;i<n;i++){const c=mesh(g,M,s);c.position.set(sd*3.9,.2,10-i*3.9);c.rotation.y=i*.8+sd}
  for(const sd of [-1,1]){mesh(mergeGeometries([box(2.4,.2,56,sd*3.9,.1,-13),box(2,1.0,56,sd*3.9,8.9,-13),box(2.3,.45,56,sd*3.9,9.62,-13)]),M,s)}
  const bm=[];for(let i=0;i<n;i++)bm.push(box(6,.8,.9,0,9.4,10-i*3.9));mesh(mergeGeometries(bm),M,s);
  const Pz=-30,P=card('core',4.6);P.position.set(0,3.9,Pz);s.add(P);
  const C=[['f1',1.95,3.5,4.4],['f2',-1.95,3.0,.6],['f3',2.0,2.9,-3.4],['f4',-1.9,3.4,-7.3],['f6',2.0,3.5,-11.2],['f5',-1.9,2.9,-15]].map(([nn,x,y,z],i)=>{const c=card(nn,1.7);c.p0=[x,y,z];c.rotation.y=-Math.sign(x)*.42;s.add(c);const sg=Math.sign(x);
    const w=wire([[x,y-c.h/2,z-.05],[x*.96,y-c.h/2-.5,z-1.2],[sg*(1.5-.16*i),.5,z-4],[sg*(1.2-.13*i),.35,(z+Pz)/2],[sg*(1.0-.12*i),.5,Pz+4],[sg*(.9-.2*(i>>1)),1.6,Pz+.05]],.02);s.add(w);S.wires.push(w);return c});
  S.emit=[()=>[(rnd()-.5)*4.5,3.9+(rnd()-.5)*4.4,Pz+.6]];
  S.upd=t=>{const k=ez((t+.35)/6.5);const z=lerp(13.5,-19.2,k);S.cam.position.set(lerp(-.35,0,k),lerp(1.9,3.1,k),z);S.look=[0,lerp(3.4,3.75,k),z-20];S.shift=.17;S.focus=lerp(9,11,k);
    C.forEach((c,i)=>{c.position.set(...c.p0);c.position.y+=Math.sin(t*1.2+i*1.9)*.05;{const f=c.p0[0]<0?sm(4.6,7,z-c.p0[2]):sm(2.6,5.2,z-c.p0[2]);c.material.opacity=f;c.back.material.opacity=f;c.visible=f>.01}S.wires[i].set(ez((t-.5-i*.35)/2.3),((t-3.2-i*.3)/1.8))});
    const on=sm(2.6,4.2,t);P.material.color.setScalar(lerp(.35,1,on));
    S.L={key:[[26,20,-16],6.5,1.2],keyT:[0,0,-13],sky:[.85],skyDir:[-.2,.9,.7],glow:lerp(8,40,on),vol:.2,volD:[3,48]}}
  return S};
// D: o templo se ergue, a camera entra, tudo se liga no sistema
scenes.d=()=>{const S=base({keyC:'#FFCB8C',ext:22,map:4096,fov:PT?42:30});const {s}=S;S.dur=10;S.grain=.004;S.shut=.35;
  const M=stone('#5d5442',.6),F=stone('#1a1611',.3,{s:.5,va:.05,b:.006});
  const xi=PT?2.45:3.2,xo=PT?4.5:5.75,hx=PT?2.75:3.6,e=xo+1.35,Pz=-34,yF=.66,hF=5.6,yT=yF+1.41+hF,hI=yT-yF;
  mesh(new T.PlaneGeometry(200,200).rotateX(-Math.PI/2),F,s);
  mesh(mergeGeometries([box(2*e+2.4,.22,42,0,.11,-18.4),box(2*e+1.5,.22,41.2,0,.33,-18.4),box(2*e+.6,.22,40.4,0,.55,-18.4)]),M,s);
  mesh(new T.PlaneGeometry(hx*2-1.5,38).rotateX(-Math.PI/2).translate(0,yF+.006,-17.6),stone('#2a241b',.34,{s:.5,va:.08,b:.005}),s);
  const X=[-xo,-xi,xi,xo],nm=['COMERCIAL','OPERAÇÃO','FINANCEIRO','ADMINISTRATIVO'],gF=column(hF,.56),gI=column(hI,.62);
  const pg=mergeGeometries([box(1.9,.16,1.9,0,.08,0),box(1.66,1.12,1.66,0,.7,0),box(1.9,.16,1.9,0,1.33,0)]);
  const dark=new T.MeshStandardMaterial({color:'#0b0906',roughness:.45});
  const cols=X.map((x,i)=>{const G=new T.Group();const a=mesh(gF,M,G);a.position.y=1.41;a.rotation.y=i*.7;mesh(pg,M,G);let l;
    if(PT){const pl=mesh(new T.BoxGeometry(.74,3.9,.08),dark,G);pl.position.set(0,4.05,.63);l=label(nm[i],3.8,.7,i===3?92:118,i===3?.08:.16);l.rotation.z=Math.PI/2;l.position.set(0,4.05,.68)}
    else{const pl=mesh(new T.BoxGeometry(1.56,.56,.03),dark,G);pl.position.set(0,.71,.835);l=label(nm[i],1.54,.5,i===3?94:104,i===3?.03:.16);l.position.set(0,.71,.856)}
    G.add(l);G.l=l;G.position.x=x;s.add(G);return G});
  const inn=[];for(let i=0;i<8;i++)for(const sd of [-1,1]){const c=mesh(gI,M,s);c.position.set(sd*hx,0,-4-i*3.75);c.rotation.y=i*.8+sd;c.i=i;inn.push(c)}
  for(let i=0;i<5;i++)for(const sd of [-1,1]){const c=mesh(gI,M,s);c.position.set(sd*(xo+.15),0,-6-i*6.4);c.rotation.y=i+sd;c.i=i*1.7;inn.push(c)}
  const wall=mesh(mergeGeometries([box(2*e,.9,1.2,0,.45,0),box(2*e-.4,hI+2.4,.8,0,hI/2+1.2,0)]),M,s);wall.position.z=Pz-2.2;
  const top=new T.Group();s.add(top);
  mesh(mergeGeometries([box(2*e-1.2,.62,1.75,0,.31,0),box(2*e-1.4,.62,1.6,0,.93,0),box(2*e-.6,.2,2.3,0,1.34,0)]),M,top);
  for(const sd of [-1,1])mesh(mergeGeometries([box(1.7,.9,34,sd*hx,.45,-18.2),box(1.9,.3,34,sd*hx,1.05,-18.2),box(1.6,1.2,35,sd*(xo+.15),.6,-18.2)]),M,top);
  const bm=[];for(let i=0;i<10;i++)bm.push(box(2*xo+1,.7,.8,0,1.5,-3.2-i*3.5));mesh(mergeGeometries(bm),M,top);
  const E=e-.3,hp=2.35,tri=(E,h,y)=>{const q=new T.Shape();q.moveTo(-E,y);q.lineTo(E,y);q.lineTo(0,h);q.closePath();return q};
  const Ei=E-1.25,ped=new T.ExtrudeGeometry(tri(Ei,2.02,.22),{depth:1.2,bevelEnabled:false});ped.translate(0,1.44,-.75);mesh(ped,M,top);
  const ring=tri(E,hp,0),ho=new T.Path();ho.moveTo(-Ei,.22);ho.lineTo(0,2.02);ho.lineTo(Ei,.22);ho.closePath();ring.holes.push(ho);const rg=new T.ExtrudeGeometry(ring,{depth:2.3,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});rg.translate(0,1.44,-1.15);mesh(rg,M,top);
  const mk=1.62,mf=P=>{const q=new T.Shape();P.forEach(([x,y],i)=>{const a=(x-263)/360*mk,b=-(y-252)/360*mk;i?q.lineTo(a,b):q.moveTo(a,b)});return new T.ShapeGeometry(q)};
  const MF=new T.Mesh(mergeGeometries([mf([[83,141],[126,141],[209,279],[292,140],[443,140],[443,188],[312,188],[220,340],[197,340],[132,233],[132,364],[83,364]]),mf([[335,227],[412,227],[412,274],[335,274],[335,364],[286,364],[286,306]])]),new T.MeshBasicMaterial({color:AMB.clone(),side:T.DoubleSide}));MF.position.set(0,1.44+.83,.47);top.add(MF);
  // fios da fachada: cada pilar sobe e se junta embaixo do simbolo
  const fz=PT?.72:.62,fw4=X.map((x,i)=>{const sg=Math.sign(x),o=Math.abs(x)>xi+.1?.34:.12,w=wire([[x,PT?yF+6.05:2.12,PT?.64:.82],[x,yT-.7,fz],[x,yT+.31,.9],[sg*o,yT+.31,.9],[sg*o,yT+1.2,.9]],.022,false);s.add(w);S.wires.push(w);return w});
  // sistema
  const pw=PT?3.35:7.6,P=card(PT?'sm':'sd',pw),pyc=PT?3.75:3.72;P.position.set(0,pyc,Pz);s.add(P);
  const fr=new T.Mesh(new T.BoxGeometry(pw+.1,P.h+.1,.1),new T.MeshStandardMaterial({color:'#20242c',roughness:.35}));fr.position.set(0,pyc,Pz-.1);fr.castShadow=true;if(!PT)s.add(fr);
  const cw=PT?1.62:1.95,cx=PT?.86:1.75;
  const C=[['wa',1,3.6,-4.6],['xl',-1,3.05,-8.2],['ml',1,3.1,-11.8],['nt',-1,3.55,-15.2],['cr',1,3.6,-18.6],['od',-1,3.1,-21.6]].map(([nn,sg,y,z],i)=>{const c=card(nn,nn==='nt'?cw*.8:cw);c.sg=sg;c.p0=[sg*cx,y,z];s.add(c);
    const px=sg*(pw*.42-(i>>1)*pw*.15),w=wire([[sg*cx,y-c.h/2,z-.05],[sg*cx*.96,y-c.h/2-.45,z-1],[sg*(cx*.72-.1*(i>>1)),yF+.22,z-3],[sg*(cx*.6-.12*(i>>1)),yF+.1,lerp(z,Pz,.55)],[px,yF+.12,Pz+2],[px,pyc-P.h/2,Pz-.02]],PT?.017:.02);s.add(w);S.wires.push(w);c.w=w;return c});
  S.emit=[()=>S.near?[(rnd()-.5)*pw,pyc+(rnd()-.5)*P.h,Pz+.7]:[(rnd()-.5)*1.4,yT+2.2,1.3]];
  const pth=(t,a)=>{for(let i=0;i<a.length-1;i++){if(t<=a[i+1][0]){const p=a[Math.max(i-1,0)],b=a[i],c=a[i+1],d=a[Math.min(i+2,a.length-1)],u=cl((t-b[0])/(c[0]-b[0])),h=c[0]-b[0];const m1=i?(c[1]-p[1])/(c[0]-p[0])*h:0,m2=i<a.length-2?(d[1]-b[1])/(d[0]-b[0])*h:0,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*b[1]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c[1]+(u3-u2)*m2}}return a[a.length-1][1]};
  const zE=PT?Pz+7.9:Pz+10.7;
  S.upd=t=>{const ord=[1,0,0,1];
    cols.forEach((c,i)=>{const k=ez((t+.75-ord[i]*.3-(i>1?.12:0))/2.35);c.position.y=lerp(-7.2,yF,k);c.l.material.color.set('#F3E4C4').multiplyScalar(lerp(.55,1.1,sm(1.6,2.6,t)))});
    inn.forEach(c=>{c.position.y=lerp(-7.4,yF,ez((t+.35-c.i*.13)/2.2))});wall.position.y=lerp(-9.8,yF,ez((t-.6)/2));
    const d=1-Math.pow(1-cl((t-1.05)/1.8),1.8);const dd=d*d*(3-2*d);top.position.set(0,yT+lerp(46,0,dd),0);
    fw4.forEach((w,i)=>w.set(ez((t-2.45-ord[i]*.08)/.8),(t-3.3-i*.1)/.7));
    const on=sm(2.95,3.35,t);MF.material.color.copy(AMB).multiplyScalar(lerp(.04,1.2,on));
    const z=pth(t,[[0,PT?30:28.5],[3.3,PT?28.5:26.5],[4.9,4.5],[7.4,-13],[9.5,zE],[10,zE]]),ent=sm(3.3,5,t),end=sm(7.9,9.5,t);
    S.cam.position.set(lerp(PT?-1.6:-4.6,0,sm(0,4.3,t)),lerp(lerp(1.5,2.6,sm(0,3,t)),lerp(3.15,pyc,end),ent),z);S.cam.fov=PT?lerp(48,56,ent):lerp(35,lerp(44,38,end),ent);
    S.look=[0,lerp(PT?5.0:5.7,lerp(3.3,pyc,end),ent),lerp(0,z-14,ent)];S.shift=PT?0:lerp(.16,lerp(0,.13,end),ent);S.shiftY=PT?lerp(.17,lerp(.02,.12,end),ent):0;
    S.focus=lerp(z,lerp(PT?6:7.5,z-Pz,end),sm(3.4,5,t));S.near=t>4;S.ap=lerp(.02,.026,ent)*(1-end*.6);
    C.forEach((c,i)=>{const dz=z-c.p0[2],out=1-sm(PT?1.5:1.2,PT?4.6:5,dz);const x=c.sg*(cx+(PT?.95:.75)*out);c.position.set(x,c.p0[1]+Math.sin(t*1.1+i*1.9)*.05,c.p0[2]);c.rotation.set(0,-c.sg*lerp(.3,.6,out),c.sg*.03*(i%3-1));
      const f=sm(.5,1.7,dz)*sm(3.5,4.4,t);c.material.opacity=f;c.back.material.opacity=f;c.visible=f>.01;c.material.color.setScalar(.82);c.w.set(ez((t-4.3-i*.42)/2.6),(t-7.4-i*.2)/1.6)});
    const so=sm(6.6,8.6,t);P.material.color.setScalar(lerp(.3,.94,so));{const v=sm(6,7,t);P.material.opacity=v;P.back.material.opacity=v;P.visible=v>.01;fr.visible=v>.98;S.bloom=1-.8*so};
    const kx=lerp(-17,-24,ent);S.L={key:[[kx,lerp(13,19,ent),lerp(11,-13,ent)],lerp(5,6.4,ent),1.2],keyT:[0,0,lerp(-4,lerp(-10,-24,sm(5,8.5,t)),ent)],sky:[lerp(.5,1.15,ent)],skyDir:[.2,.9,.6],glow:S.near?lerp(2,60,so)*sm(4,5,t):on*10*(1-sm(3.8,4,t)),glowC:S.near?'#BFD6FF':'#E9A126',vol:lerp(.02,.16,ent),volD:[4,46]}};
  return S};
// >>> cena e
// E: mesma linguagem da versao D. Templo pronto, cinco cards de lado entre as colunas, e no fundo as areas todas interligadas.
// Tempo de 0 a 6.6: 0 = fachada, 1 a 5 = card em destaque (a camera so desacelera), 6 = chegada a rede.
scenes.e=()=>{const S=base({keyC:'#FFCB8C',ext:22,map:4096,fov:42});const {s}=S;S.dur=6.6;S.grain=.003;S.shut=.12;
  const M=stone('#665c48',.6),F=stone('#1a1611',.3,{s:.5,va:.05,b:.006});
  const xi=3.05,xo=5.55,hx=3.5,e=xo+1.45,Pz=-42.5,yF=.66,hF=5.6,yT=yF+1.41+hF,hI=yT-yF;
  mesh(new T.PlaneGeometry(200,200).rotateX(-Math.PI/2),F,s);
  mesh(mergeGeometries([box(2*e+2.4,.22,50.5,0,.11,-22.65),box(2*e+1.5,.22,49.7,0,.33,-22.65),box(2*e+.6,.22,48.9,0,.55,-22.65)]),M,s);
  mesh(new T.PlaneGeometry(hx*2-1.5,46.5).rotateX(-Math.PI/2).translate(0,yF+.006,-21.85),stone('#2a241b',.34,{s:.5,va:.08,b:.005}),s);
  const X=[-xo,-xi,xi,xo],nm=['COMERCIAL','OPERAÇÃO','FINANCEIRO','ADMINISTRATIVO'],gF=column(hF,.56),gI=column(hI,.62);
  const pg=mergeGeometries([box(2.3,.16,1.9,0,.08,0),box(2.1,1.12,1.66,0,.7,0),box(2.3,.16,1.9,0,1.33,0)]);
  const dark=new T.MeshStandardMaterial({color:'#0b0906',roughness:.45});
  X.forEach((x,i)=>{const G=new T.Group();const a=mesh(gF,M,G);a.position.y=1.41;a.rotation.y=i*.7;mesh(pg,M,G);
    const pl=mesh(new T.BoxGeometry(2.04,.74,.03),dark,G);pl.position.set(0,.71,.835);const l=label(nm[i],2.02,.7,i===3?104:i===2?128:134,i===3?.015:.05);l.material.color.set('#FFF3DA').multiplyScalar(1.15);l.position.set(0,.71,.856);G.add(l);G.position.set(x,yF,0);s.add(G)});
  for(let i=0;i<11;i++)for(const sd of [-1,1]){const c=mesh(gI,M,s);c.position.set(sd*hx,yF,-4-i*3.75);c.rotation.y=i*.8+sd}
  for(let i=0;i<6;i++)for(const sd of [-1,1]){const c=mesh(gI,M,s);c.position.set(sd*(xo+.15),yF,-6-i*6.4);c.rotation.y=i+sd}
  const wall=mesh(mergeGeometries([box(2*e,.9,1.2,0,.45,0),box(2*e-.4,hI+2.4,.8,0,hI/2+1.2,0)]),M,s);wall.position.set(0,yF,Pz-2.2);
  const top=new T.Group();top.position.y=yT;s.add(top);
  mesh(mergeGeometries([box(2*e-1.2,.62,1.75,0,.31,0),box(2*e-1.4,.62,1.6,0,.93,0),box(2*e-.6,.2,2.3,0,1.34,0)]),M,top);
  for(const sd of [-1,1])mesh(mergeGeometries([box(1.7,.9,42.5,sd*hx,.45,-22.45),box(1.9,.3,42.5,sd*hx,1.05,-22.45),box(1.6,1.2,43.5,sd*(xo+.15),.6,-22.45)]),M,top);
  const bm=[];for(let i=0;i<12;i++)bm.push(box(2*xo+1,.7,.8,0,1.5,-3.2-i*3.5));mesh(mergeGeometries(bm),M,top);
  const E=e-.3,hp=2.35,tri=(E,h,y)=>{const q=new T.Shape();q.moveTo(-E,y);q.lineTo(E,y);q.lineTo(0,h);q.closePath();return q};
  const Ei=E-1.25,ped=new T.ExtrudeGeometry(tri(Ei,2.02,.22),{depth:1.2,bevelEnabled:false});ped.translate(0,1.44,-.75);mesh(ped,M,top);
  const ring=tri(E,hp,0),ho=new T.Path();ho.moveTo(-Ei,.22);ho.lineTo(0,2.02);ho.lineTo(Ei,.22);ho.closePath();ring.holes.push(ho);const rg=new T.ExtrudeGeometry(ring,{depth:2.3,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});rg.translate(0,1.44,-1.15);mesh(rg,M,top);
  const mk=1.62,mf=P=>{const q=new T.Shape();P.forEach(([x,y],i)=>{const a=(x-263)/360*mk,b=-(y-252)/360*mk;i?q.lineTo(a,b):q.moveTo(a,b)});return new T.ShapeGeometry(q)};
  const MF=new T.Mesh(mergeGeometries([mf([[83,141],[126,141],[209,279],[292,140],[443,140],[443,188],[312,188],[220,340],[197,340],[132,233],[132,364],[83,364]]),mf([[335,227],[412,227],[412,274],[335,274],[335,364],[286,364],[286,306]])]),new T.MeshBasicMaterial({color:AMB.clone().multiplyScalar(1.2),side:T.DoubleSide}));MF.position.set(0,1.44+.83,.47);top.add(MF);
  X.forEach(x=>{const sg=Math.sign(x),o=Math.abs(x)>xi+.1?.34:.12,w=wire([[x,2.12,.82],[x,yT-.7,.62],[x,yT+.31,.9],[sg*o,yT+.31,.9],[sg*o,yT+1.2,.9]],.024,false);w.set(1);s.add(w)});
  // rede no fundo: IA no meio, as areas em volta, tudo ligado por fios de luz
  const CY=3.3,nc=[0,3.72],NP=[nc,...[[0,1.82],[1.75,.5],[1.12,-1.5],[-1.12,-1.5],[-1.75,.5]].map(([x,y])=>[x,nc[1]+y])];
  const N=NP.map(([x,y],i)=>{const w=i?1.3:1.46,m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:texs['n'+i],transparent:true,alphaTest:.02}));m.h=w;m.position.set(x,y,Pz);
    const k=new T.Mesh(new T.CylinderGeometry(w*.485,w*.485,.08,64).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#0c0a07',transparent:true}));k.position.z=-.05;k.castShadow=true;m.add(k);m.back=k;s.add(m);return m});
  const liga=(a,b)=>{const w=wire([[...NP[a],Pz-.06],[...NP[b],Pz-.06]],.024,false);s.add(w);S.wires.push(w);return w};
  const anel=[[3,2],[4,5],[2,1],[5,1],[3,4]].map(p=>liga(...p)),raio=[3,4,2,5,1].map(i=>liga(i,0));
  const cw=2.2,cx=.98,Z=[-6,-12,-18,-24,-30],D=5.9;
  const C=Z.map((z,i)=>{const sg=i%2?-1:1,y=CY+(i%2?-.06:.1),c=card('k'+i+'b',cw);c.sg=sg;c.p0=[sg*cx,y,z];s.add(c);
    const px=sg*(1.3-(i>>1)*.17),w=wire([[sg*cx,y-c.h/2,z-.05],[sg*(cx+.12),y-c.h/2-.45,z-.9],[sg*(1.4-.14*(i>>1)),yF+.2,z-2.8],[sg*(1.35-.16*(i>>1)),yF+.08,lerp(z,Pz,.55)],[px,yF+.1,Pz+1.6],[px,yF+.3,Pz+.1],[px,NP[3][1]-.3,Pz-.06]],.02);s.add(w);S.wires.push(w);c.w=w;return c});
  // a camera nunca trava: perto de cada card ela so anda bem devagar
  const zE=Pz+9.1,dw=.16,dz=.42,K=[[0,21.2,0]];Z.forEach((z,i)=>K.push([i+1-dw,z+D+dz,-dz/dw],[i+1+dw,z+D-dz,-dz/dw]));K.push([6,zE+.3,-.5],[6.6,zE,-.5]);
  const pth=t=>{t=cl(t,0,6.6);let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=(t-a[0])/h,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*a[1]+(u3-2*u2+u)*a[2]*h+(3*u2-2*u3)*b[1]+(u3-u2)*b[2]*h};
  // leve curva da camera: abre para o lado oposto ao card
  const side=t=>{let v=0;for(let i=0;i<5;i++)v+=-C[i].sg*(1-sm(.1,.75,Math.abs(t-i-1)));return v};
  S.emit=[()=>S.near?[(rnd()-.5)*4,nc[1]+(rnd()-.5)*3.6,Pz+.8]:[(rnd()-.5)*1.4,yT+2.2,1.3]];
  S.upd=t=>{t=cl(t,0,6.6);const z=pth(t),ent=sm(.15,.85,t),end=sm(5.2,6,t),v=side(t);
    S.cam.fov=lerp(40,50,ent);S.cam.position.set(lerp(-1.7,v*.3,sm(0,.8,t)),lerp(2.9,lerp(3.2,nc[1],end),ent),z);
    S.look=[v*.1,lerp(5.35,lerp(3.3,nc[1],end),ent),lerp(0,z-14,ent)];S.shift=0;S.shiftY=lerp(.03,0,ent);
    S.focus=lerp(z,lerp(D,z-Pz,end),sm(.2,.8,t));S.near=t>.5;S.ap=lerp(.02,.024,ent)*(1-end*.6);
    C.forEach((c,i)=>{const d=z-c.p0[2],out=1-sm(1.6,4.9,d);c.position.set(c.sg*(cx+1.35*out),c.p0[1]+Math.sin(t*2+i*1.9)*.03,c.p0[2]);c.rotation.set(0,-c.sg*lerp(.34,.75,out),0);
      const f=sm(.5,1.5,d)*sm(.25,.6,t);c.material.opacity=f;c.back.material.opacity=f;c.visible=f>.01;c.material.color.setScalar(.88);
      c.w.set(ez((t-i*.85-.45)/2.1),(t-4.6-i*.2)/1.5)});
    const so=sm(4.4,5.8,t);N.forEach((m,i)=>{const f=sm(i?4.6+[0,.5,.3,.1,.15,.35][i]:5.2,i?5.1+[0,.5,.3,.1,.15,.35][i]:5.75,t);m.material.opacity=f;m.back.material.opacity=f;m.visible=f>.01;m.material.color.setScalar(lerp(.4,.93,f));m.scale.setScalar(lerp(.8,1,f))});
    anel.forEach((w,i)=>w.set(ez((t-4.9-i*.1)/.6),(t-5.6-i*.12)/.75));raio.forEach((w,i)=>w.set(ez((t-5.2-i*.06)/.5),(t-5.75-i*.1)/.7));
    S.bloom=lerp(1,.45,ent)-.15*so;
    const kx=lerp(-17,-24,ent);S.L={key:[[kx,lerp(13,19,ent),lerp(12,-13,ent)],lerp(6,6.8,ent),1.2],keyT:[0,0,lerp(-4,lerp(-10,-31,sm(1,5.6,t)),ent)],sky:[lerp(.9,2.3,ent)],skyDir:[.2,.9,.6],glow:S.near?lerp(2,52,so)*sm(.5,.9,t):8*(1-sm(.35,.5,t)),glowC:S.near?'#FFDDB0':'#E9A126',vol:lerp(.02,.15,ent),volD:[4,46]}};
  // cantos de cada card em cada quadro (fracao da imagem), para a pagina por o texto real em cima, na mesma perspectiva
  S.rects=ts=>{const o=[];const c=S.cam;[...C,...N].forEach((m,i)=>{const q={};ts.forEach((t,n)=>{if(i<5?Math.abs(t-i-1)>.3:t<5.98)return;S.upd(t);c.clearViewOffset();c.lookAt(...S.look);c.setViewOffset(W,H,S.shift*-W,-S.shiftY*H,W,H);c.updateProjectionMatrix();c.updateMatrixWorld();m.updateWorldMatrix(true,false);
      q[n]=[[-1,1],[1,1],[1,-1],[-1,-1]].flatMap(([x,y])=>{const p=new T.Vector3(x*m.geometry.parameters.width/2,y*m.h/2,0).applyMatrix4(m.matrixWorld).project(c);return [+((p.x+1)/2).toFixed(5),+((1-p.y)/2).toFixed(5)]})});o.push(q)});return o};
  return S};
// <<< cena e
// ---- acumulacao
const hf={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
const RT=new T.WebGLRenderTarget(W,H,hf),AC=new T.WebGLRenderTarget(W,H,{type:T.FloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false});
const LV=[2,4,8,16,32].map(d=>[0,1].map(()=>new T.WebGLRenderTarget(W/d|0,H/d|0,{...hf,depthBuffer:false})));
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;qs.add(q);
const fs=(f,u,x={})=>new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false,...x});
const add=fs('uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(24.))*k,1.);}',{t:{value:RT.texture},k:{value:1}},{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,transparent:true});
const blur=fs('uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);vec3 c=texture2D(t,v+d*float(i)).rgb;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}s+=c*g;w+=g;}gl_FragColor=vec4(s/w,1.);}',{t:{value:null},d:{value:new T.Vector2()},th:{value:0}});
const fin=fs(`uniform sampler2D t,b0,b1,b2,b3,b4;uniform float sd,gr,bk;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+sd)*43758.5453);}
vec3 sh(vec3 x){vec3 y=.72+.28*(1.-exp(-(x-.72)/.28*.75));return mix(x,y,step(.72,x));}
void main(){vec3 c=texture2D(t,v).rgb;c+=bk*(texture2D(b0,v).rgb*.10+texture2D(b1,v).rgb*.12+texture2D(b2,v).rgb*.12+texture2D(b3,v).rgb*.10+texture2D(b4,v).rgb*.08);
vec2 p=v-.5;c*=1.-.55*smoothstep(.25,.85,length(p*vec2(1.1,1.)));c=sh(c);
c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));c=max(c,vec3(.055,.051,.043)*.92);
c+=(h(gl_FragCoord.xy)-.5)*gr;gl_FragColor=vec4(c,1.);}`,{t:{value:AC.texture},b0:{value:LV[0][0].texture},b1:{value:LV[1][0].texture},b2:{value:LV[2][0].texture},b3:{value:LV[3][0].texture},b4:{value:LV[4][0].texture},sd:{value:0},gr:{value:.014},bk:{value:1}});
const pass=(m,rt)=>{q.material=m;R.setRenderTarget(rt);R.render(qs,qc)};
const cache={};const v1=new T.Vector3(),fw=new T.Vector3();
window.frame=(name,t,N,fps=30)=>{const S=cache[name]||(cache[name]=scenes[name]());const {cam,key,sky}=S;R.autoClear=true;
  R.setRenderTarget(AC);R.setClearColor(0,1);R.clear();seed=1234+Math.round(t*1000)*7;
  for(let i=0;i<N;i++){const h=b=>(halton(i+1,b)+((seed%97)/97))%1;
    S.upd(t+((i+.5)/N-.5)*(S.shut||.5)/fps);const L=S.L;
    cam.clearViewOffset();cam.updateMatrixWorld();
    const a=Math.sqrt(h(2))*S.ap*(S.apk||1)*1.6,th=h(3)*6.283;cam.lookAt(...S.look);cam.updateMatrixWorld();
    const rx=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),uy=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1);cam.getWorldDirection(fw);const fp=cam.position.clone().addScaledVector(fw,S.focus);
    cam.position.addScaledVector(rx,Math.cos(th)*a).addScaledVector(uy,Math.sin(th)*a);cam.lookAt(fp);
    cam.setViewOffset(W,H,-S.shift*W+h(5)-.5,-(S.shiftY||0)*H+h(7)-.5,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const kt=L.keyT||[0,3,0];key.target.position.set(...kt);key.position.set(L.key[0][0]+kt[0]*0+(h(11)-.5)*2*L.key[2],L.key[0][1]+(h(13)-.5)*2*L.key[2],L.key[0][2]+(h(17)-.5)*2*L.key[2]);key.intensity=L.key[1];
    const u=h(19),ph=h(23)*6.283,r=Math.sqrt(u);v1.set(r*Math.cos(ph),Math.sqrt(1-u)+.08,r*Math.sin(ph)).addScaledVector(new T.Vector3(...L.skyDir),.55).normalize().multiplyScalar(45);sky.target.position.set(...kt);sky.position.copy(sky.target.position).add(v1);sky.intensity=L.sky[0]*Math.PI*.6;
    S.gl[0].position.set(...S.emit[0]());S.gl[0].intensity=L.glow;if(L.glowC)S.gl[0].color.set(L.glowC);
    const lit=S.wires.filter(w=>w.p>.02);for(const j of [1,2]){if(lit.length){const w=lit[Math.floor(rnd()*lit.length)];w.crv.getPointAt(rnd()*Math.min(w.p,1),v1);S.gl[j].position.copy(v1);S.gl[j].position.z+=.35;S.gl[j].intensity=lit.length*.32}else S.gl[j].intensity=0}
    S.vol.forEach((m,j)=>{const d=lerp(L.volD[0],L.volD[1],(j+h(29))/4);const hh=2*Math.tan(cam.fov*Math.PI/360)*d*2.2;m.position.copy(cam.position).addScaledVector(fw,d);m.quaternion.copy(cam.quaternion);m.scale.set(hh*W/H,hh,1);m.material.color.setScalar(L.vol*.16)});
    R.setRenderTarget(RT);R.setClearColor(0x070605,1);R.clear();R.render(S.s,cam);
    R.autoClear=false;add.uniforms.k.value=1/N;pass(add,AC);R.autoClear=true}
  let src=AC.texture;LV.forEach((l,i)=>{blur.uniforms.t.value=src;blur.uniforms.th.value=i?0:.62;blur.uniforms.d.value.set(1/l[0].width,0);pass(blur,l[1]);blur.uniforms.t.value=l[1].texture;blur.uniforms.th.value=0;blur.uniforms.d.value.set(0,1/l[0].height);pass(blur,l[0]);src=l[0].texture});
  fin.uniforms.bk.value=S.bloom??1;fin.uniforms.gr.value=S.grain??.014;fin.uniforms.sd.value=(t*31.7)%10;pass(fin,null);return R.domElement.toDataURL('image/jpeg',.96)};
window.rects=(n,ts)=>(cache[n]||(cache[n]=scenes[n]())).rects(ts);loadT().then(()=>{window.ready=1;window.durs=Object.fromEntries((QS.get('s')||'a,b,c').split(',').map(k=>[k,(cache[k]=scenes[k]()).dur]))});
