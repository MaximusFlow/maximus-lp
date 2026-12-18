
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
  // rede no fundo: a empresa no meio, as areas e a IA em volta, tudo ligado por fios de luz
  const CY=3.3,nc=[0,3.72],NP=[nc,...[[-.93,1.61],[.93,1.61],[1.86,0],[.93,-1.61],[-.93,-1.61],[-1.86,0]].map(([x,y])=>[x,nc[1]+y])];
  const N=NP.map(([x,y],i)=>{const w=i?1.3:1.46,m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:texs['n'+i],transparent:true,alphaTest:.02}));m.h=w;m.position.set(x,y,Pz);
    const k=new T.Mesh(new T.CylinderGeometry(w*.485,w*.485,.08,64).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#0c0a07',transparent:true}));k.position.z=-.05;k.castShadow=true;m.add(k);m.back=k;s.add(m);return m});
  const liga=(a,b)=>{const w=wire([[...NP[a],Pz-.06],[...NP[b],Pz-.06]],.024,false);s.add(w);S.wires.push(w);return w};
  const anel=[[4,3],[5,6],[3,2],[6,1],[2,1],[4,5]].map(p=>liga(...p)),raio=[4,5,3,6,2,1].map(i=>liga(i,0));
  const cw=2.2,cx=.98,Z=[-6,-12,-18,-24,-30],D=5.9;
  const C=Z.map((z,i)=>{const sg=i%2?-1:1,y=CY+(i%2?-.06:.1),c=card('k'+i+'b',cw);c.sg=sg;c.p0=[sg*cx,y,z];s.add(c);
    const px=sg*(1.3-(i>>1)*.17),w=wire([[sg*cx,y-c.h/2,z-.05],[sg*(cx+.12),y-c.h/2-.45,z-.9],[sg*(1.4-.14*(i>>1)),yF+.2,z-2.8],[sg*(1.35-.16*(i>>1)),yF+.08,lerp(z,Pz,.55)],[px,yF+.1,Pz+1.6],[px,yF+.3,Pz+.1],[px,nc[1]-1.8,Pz-.06]],.02);s.add(w);S.wires.push(w);c.w=w;return c});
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
    const so=sm(4.4,5.8,t);N.forEach((m,i)=>{const f=sm(i?4.6+[0,.5,.55,.3,.1,.15,.35][i]:5.2,i?5.1+[0,.5,.55,.3,.1,.15,.35][i]:5.75,t);m.material.opacity=f;m.back.material.opacity=f;m.visible=f>.01;m.material.color.setScalar(lerp(.4,.93,f));m.scale.setScalar(lerp(.8,1,f))});
    anel.forEach((w,i)=>w.set(ez((t-4.9-i*.1)/.6),(t-5.6-i*.12)/.75));raio.forEach((w,i)=>w.set(ez((t-5.2-i*.06)/.5),(t-5.75-i*.1)/.7));
    S.bloom=lerp(1,.45,ent)-.15*so;
    const kx=lerp(-17,-24,ent);S.L={key:[[kx,lerp(13,19,ent),lerp(12,-13,ent)],lerp(6,6.8,ent),1.2],keyT:[0,0,lerp(-4,lerp(-10,-31,sm(1,5.6,t)),ent)],sky:[lerp(.9,2.3,ent)],skyDir:[.2,.9,.6],glow:S.near?lerp(2,52,so)*sm(.5,.9,t):8*(1-sm(.35,.5,t)),glowC:S.near?'#FFDDB0':'#E9A126',vol:lerp(.02,.15,ent),volD:[4,46]}};
  // cantos de cada card em cada quadro (fracao da imagem), para a pagina por o texto real em cima, na mesma perspectiva
  S.rects=ts=>{const o=[];const c=S.cam;[...C,...N].forEach((m,i)=>{const q={};ts.forEach((t,n)=>{if(i<5?Math.abs(t-i-1)>.3:t<5.98)return;S.upd(t);c.clearViewOffset();c.lookAt(...S.look);c.setViewOffset(W,H,S.shift*-W,-S.shiftY*H,W,H);c.updateProjectionMatrix();c.updateMatrixWorld();m.updateWorldMatrix(true,false);
      q[n]=[[-1,1],[1,1],[1,-1],[-1,-1]].flatMap(([x,y])=>{const p=new T.Vector3(x*m.geometry.parameters.width/2,y*m.h/2,0).applyMatrix4(m.matrixWorld).project(c);return [+((p.x+1)/2).toFixed(5),+((1-p.y)/2).toFixed(5)]})});o.push(q)});return o};
  return S};
