/* Camião FDNY (Engine) detalhado para o Remaster. Frente = +z, esquerda do condutor = +x */
window.fdnyEngine=(num='99',o={})=>{const TP=o.tipo||'engine',EN=TP==='engine',RG=o.roda||(EN?[-3]:TP==='ladder'||TP==='tower'?[-2.55,-3.80]:[-2.7]);const T=THREE,G=new T.Group;
 const M=(c,o={})=>{const{ro,me,k=0,...q}=o;const m=new T.MeshLambertMaterial({color:c,nyw:k,...q});if(ro!=null)m.roughness=ro;if(me!=null)m.metalness=me;return m};
 const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 const plB=cvs(128,128,(x,w)=>{x.fillStyle='#555';x.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*32+16,j*32+16);x.rotate((i+j)%2?Math.PI/4:-Math.PI/4);x.fillStyle='#fff';x.beginPath();x.ellipse(0,0,13,3.6,0,0,7);x.fill();x.restore()}});
 const plC=cvs(128,128,(x,w)=>{x.fillStyle='#a3a8ad';x.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*32+16,j*32+16);x.rotate((i+j)%2?Math.PI/4:-Math.PI/4);x.fillStyle='#d9dde0';x.beginPath();x.ellipse(0,0,13,3.6,0,0,7);x.fill();x.restore()}});
 const hoseT=cvs(64,64,(x,w)=>{x.fillStyle='#c9b98f';x.fillRect(0,0,w,w);for(let i=0;i<64;i+=4){x.fillStyle=i%8?'rgba(80,60,30,.28)':'rgba(255,255,240,.18)';x.fillRect(0,i,64,2)}for(let i=0;i<64;i+=4){x.fillStyle='rgba(60,45,20,.16)';x.fillRect(i,0,1,64)}});
 const mats={red:M(o.cor??0xb3101a,{k:11}),white:M(o.teto??0xf0eee6,{k:11}),ouro:M(o.novo?0xf5f3ec:0xd9a93a,{k:11}),fio:M(0xe9ae2e,{k:11}),f1:M(o.f1??0xffffff,{k:11}),f2:M(o.f2??0xffffff,{k:11}),ambL:M(0xb86400,{k:12,ro:.2}),ambR:M(0xb86400,{k:12,ro:.2}),chr:M(0xe4e8ec,{k:12,me:1,ro:.10}),steel:M(0xaeb4b9,{k:12,me:1,ro:.34}),plate:M(0xffffff,{k:12,me:.9,ro:.32,map:plC,bumpMap:plB,bumpScale:.006}),blk:M(0x141517,{ro:.7}),rub:M(0x1b1b1c,{ro:.92}),glass:M(0x0c1216,{k:12,ro:.05,me:0}),yel:M(0xf2b90c,{k:11}),hose:M(0xffffff,{map:hoseT,ro:.95}),hoseR:M(0x9c2a22,{ro:.9}),hoseY:M(0xd6a92a,{ro:.9}),wood:M(0x9a6a3a,{ro:.75}),dark:M(0x26282b,{ro:.6}),
  flood:M(0xf0f0ea,{k:12,ro:.12}),head:M(0xf4f4ee,{k:12,ro:.12}),amb:M(0xb86400,{k:12,ro:.2}),tail:M(0x8a0c0c,{k:12,ro:.2}),rev:M(0xd8d8d2,{k:12,ro:.2}),brass:M(0xc9963a,{k:12,me:1,ro:.25})};
 const acc={};const put=(m,P,N,U)=>{const a=acc[m]||(acc[m]={p:[],n:[],u:[]});for(const v of P)a.p.push(...v);for(const v of N)a.n.push(...v);for(const v of U)a.u.push(...v)};
 const V=new T.Vector3,Q=new T.Matrix4,E_=new T.Euler;
 /* caixa com aresta chanfrada; uv em metros */
 function box(m,w,h,l,x,y,z,o={}){const c=Math.min(o.c??.012,w/3,h/3,l/3),X=w/2,Y=h/2,Z=l/2;const P=[],N=[],U=[];Q.makeRotationFromEuler(E_.set(o.rx||0,o.ry||0,o.rz||0));const tr=(p)=>{V.set(...p).applyMatrix4(Q);return[V.x+x,V.y+y,V.z+z]},tn=n=>{V.set(...n).normalize().applyMatrix4(Q);return[V.x,V.y,V.z]};
  const quad=(a,b,d,e,n)=>{const nn=tn(n);const ax=Math.abs(n[0])>.9?0:Math.abs(n[1])>.9?1:2;const uv=p=>ax===0?[p[2]*4,p[1]*4]:ax===1?[p[0]*4,p[2]*4]:[p[0]*4,p[1]*4];
   /* garante o sentido para fora */const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];const cr=(uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2];const L=cr>=0?[a,b,d,a,d,e]:[a,d,b,a,e,d];for(const p of L){P.push(tr(p));N.push(nn);U.push(uv(p))}};
  const x1=X-c,y1=Y-c,z1=Z-c;for(const s of[-1,1]){quad([s*X,-y1,-z1],[s*X,y1,-z1],[s*X,y1,z1],[s*X,-y1,z1],[s,0,0]);quad([-x1,s*Y,-z1],[x1,s*Y,-z1],[x1,s*Y,z1],[-x1,s*Y,z1],[0,s,0]);quad([-x1,-y1,s*Z],[x1,-y1,s*Z],[x1,y1,s*Z],[-x1,y1,s*Z],[0,0,s]);
   for(const t of[-1,1]){quad([s*X,t*y1,-z1],[s*X,t*y1,z1],[s*x1,t*Y,z1],[s*x1,t*Y,-z1],[s,t,0]);quad([s*X,-y1,t*z1],[s*X,y1,t*z1],[s*x1,y1,t*Z],[s*x1,-y1,t*Z],[s,0,t]);quad([-x1,s*Y,t*z1],[x1,s*Y,t*z1],[x1,s*y1,t*Z],[-x1,s*y1,t*Z],[0,s,t])}for(const s of[-1,1])for(const t of[-1,1])for(const u of[-1,1])quad([s*X,t*y1,u*z1],[s*x1,t*Y,u*z1],[s*x1,t*y1,u*Z],[s*x1,t*y1,u*Z],[s,t,u])}
  put(m,P,N,U)}
 /* cilindro com n lados (n=8 mantém o ar de blocos) ao longo de um eixo */
 function cyl(m,r,L,x,y,z,ax='x',n=10,r2=r){const g=new T.CylinderGeometry(r2,r,L,n,1).toNonIndexed();if(ax==='x')g.rotateZ(-Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);g.translate(x,y,z);const p=g.attributes.position.array,q=g.attributes.normal.array,P=[],N=[],U=[];for(let i=0;i<p.length;i+=3){P.push([p[i],p[i+1],p[i+2]]);N.push([q[i],q[i+1],q[i+2]]);U.push([p[i]*4+p[i+2]*4,p[i+1]*4])}put(m,P,N,U)}
 const rail=(x,y,z,L,ax='y')=>{cyl('chr',.018,L,x,y,z,ax,8);for(const s of[-1,1]){const d=s*L/2,sx=Math.sign(x);if(ax==='y')box('chr',.07,.04,.05,x-sx*.03,y+d,z);if(ax==='z')box('chr',.07,.05,.04,x-sx*.03,y,z+d);if(ax==='x')box('chr',.04,.05,.07,x+d,y,z-Math.sign(z)*.03)}};
 const decal=(t,w,h,x,y,z,ry=0,rx=0,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),M(0xffffff,{map:t,transparent:true,alphaTest:.04,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,ro:.35,...o}));m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');G.add(m);return m};
 const txt=(s,w,h,font,o={})=>cvs(w,h,x=>{x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.font=font;x.lineJoin='round';if(o.sombra!==0){x.fillStyle='rgba(10,8,8,.9)';x.fillText(s,w/2+5,h/2+6)}if(o.borda){x.strokeStyle=o.borda;x.lineWidth=o.bw||8;x.strokeText(s,w/2,h/2)}const g=x.createLinearGradient(0,h*.2,0,h*.8);(o.cor||['#fff0b0','#e0ac2c','#a8751a']).forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.fillStyle=g;x.fillText(s,w/2,h/2+2)});
 const W=1.25;
 /* ===== quadro ===== */
 box('blk',.9,.28,9.4,0,.62,-.1);box('blk',2.2,.22,.3,0,.5,3);for(const z of RG)box('blk',2.2,.22,.3,0,.5,z);box('dark',.55,.42,1.2,.72,.62,.35);box('steel',.16,.16,1.6,-.95,.42,-.8);box('chr',.18,.18,.3,-1.16,.42,-1.55);
 /* ===== cabina ===== */
 const cy0=.78;
 box('red',2.5,.62,1.32,0,1.10,4.42);box('red',2.5,.62,.92,0,1.10,1.88);box('red',2.5,.34,1.56,0,1.60,3.02);box('red',2.5,.36,1.36,0,1.59,4.42);box('red',2.5,.36,.92,0,1.59,1.88);box('blk',2.3,.8,1.5,0,1.15,3.02);
 box('glass',2.40,.86,3.62,0,2.19,3.25,{c:.03});
 for(const s of[-1,1]){for(const[z,l]of[[5.02,.12],[3.62,.16],[2.50,.20],[1.50,.18]])box('red',.075,.90,l,s*1.215,2.19,z);box('red',.08,.12,3.66,s*1.21,1.80,3.25);box('blk',.05,.035,1.24,s*1.235,1.875,4.32);box('blk',.05,.035,.9,s*1.235,1.875,3.08);
  box('chr',.03,.05,.9,s*1.262,2.30,3.08,{c:.004});}
 box('red',.14,.92,.1,0,2.19,5.06);box('red',2.5,.14,.09,0,1.82,5.07);
 box('white',2.58,.30,3.86,0,2.76,3.25,{c:.06});box('white',2.5,.10,3.6,0,2.95,3.2,{c:.05});box('chr',2.6,.035,3.88,0,2.60,3.25,{c:.006});
 /* costuras, puxadores e dobradiças das portas */
 /* cava da roda com cantos cortados, para não sobrar um buraco preto à volta do pneu */
 for(const s of[-1,1])for(const[z0,hz,yt,mt]of[...(EN?[3,-3]:[3]).map(z=>[z,.72,1.40,'red']),...(EN?[]:TP==='ladder'||TP==='tower'?[[(RG[0]+RG[1])/2,1.30,1.20,'red']]:RG.map(z=>[z,.66,1.20,'red']))]){const X=s*1.215;if(yt>1.3)box(mt,.07,yt-1.17,hz*2,X,(yt+1.17)/2,z0,{c:.006});for(const k of[-1,1]){const zc=z0+k*hz;for(let i=0;i<16;i++){const w=.30*(1-(i+.5)/16);box(mt,.07,.0205,w,X,1.171-i*.0194,zc-k*w/2,{c:0})}box('chr',.055,.045,.43,s*1.262,1.03,zc-k*.155,{c:.008,rx:k*.80})}box('chr',.055,.05,hz*2-.58,s*1.262,1.17,z0,{c:.008})}
 for(const s of[-1,1]){for(const z of[4.98,3.80,2.40,1.46])box('blk',.012,1.28,.018,s*1.252,1.33,z,{c:.002});box('blk',.012,.018,1.18,s*1.252,.84,4.39,{c:.002});box('blk',.012,.018,.94,s*1.252,.84,1.93,{c:.002});
  for(const z of[4.02,2.20]){box('blk',.02,.10,.22,s*1.255,1.66,z);box('chr',.04,.045,.17,s*1.275,1.665,z)}
  for(const z of[4.95,2.36])for(const y of[1.05,1.62])box('chr',.03,.11,.05,s*1.262,y,z);
  rail(s*1.30,1.75,3.70,1.35);rail(s*1.30,1.75,1.36,1.35);
  /* degraus em chapa xadrez */
  box('plate',.34,.05,1.05,s*1.10,.60,4.38);box('plate',.05,.18,1.05,s*1.25,.70,4.38);box('plate',.34,.05,.82,s*1.10,.60,1.90);box('plate',.05,.18,.82,s*1.25,.70,1.90);
  /* arco da roda cromado */
  for(const z0 of EN?[3,-3]:[3]){box('chr',.05,.07,1.54,s*1.265,1.42,z0);box('chr',.05,.62,.07,s*1.265,1.10,z0+.74);box('chr',.05,.62,.07,s*1.265,1.10,z0-.74);0}
  /* espelhos */
  box('chr',.36,.03,.03,s*1.44,2.52,4.98);box('chr',.36,.03,.03,s*1.44,1.98,4.98);box('chr',.03,.6,.03,s*1.60,2.25,4.98);box('chr',.24,.46,.07,s*1.62,2.30,5.02,{c:.02});box('glass',.20,.40,.02,s*1.62,2.30,4.98);box('chr',.20,.17,.06,s*1.62,1.94,5.02,{c:.02});
  /* luz lateral e pisca */
  box('amb',.03,.07,.16,s*1.262,1.42,5.0);if(EN)box('amb',.03,.06,.14,s*1.262,1.60,-4.9)}
 if(o.f1!=null||TP==='tower'&&!o.novo)for(const s of[-1,1]){const m=TP==='tower'?'white':'f1';for(const[z,l]of[[4.42,1.14],[1.92,.88]]){box(m,.012,.22,l,s*1.2545,TP==='tower'?1.05:1.15,z,{c:.002});if(TP!=='tower')box('f2',.012,.045,l,s*1.2545,1.45,z,{c:.002})}}
 /* frente */
 box('red',2.5,1.0,.05,0,1.28,5.09);box('chr',1.36,.86,.06,0,1.27,5.125,{c:.02});box('blk',1.22,.72,.05,0,1.27,5.135);for(let i=0;i<9;i++)box('chr',1.22,.028,.05,0,.95+i*.08,5.16,{c:.006});for(const x of[-.4,0,.4])box('chr',.035,.72,.055,x,1.27,5.165,{c:.006});
 for(const s of[-1,1]){box('chr',.50,.33,.07,s*.95,1.06,5.13,{c:.02});for(const k of[0,1]){box('blk',.215,.235,.03,s*(.835+k*.235),1.06,5.158);box('head',.18,.20,.04,s*(.835+k*.235),1.06,5.17,{c:.02})}box('chr',.50,.17,.06,s*.95,1.36,5.125,{c:.015});box(s>0?'ambL':'ambR',.42,.11,.05,s*.95,1.36,5.145,{c:.015});box('chr',.34,.20,.05,s*.98,1.60,5.12,{c:.015});
  /* limpa para-brisas */box('blk',.025,.62,.02,s*.55,2.10,5.115,{rz:s*.72,c:.004});box('blk',.02,.5,.025,s*.42,2.24,5.125,{rz:s*1.0,c:.004})}
 /* para-choques comprido com tabuleiro de mangueira, sirene mecânica e buzinas */
 box('chr',2.62,.34,.16,0,.74,5.72,{c:.03});for(const s of[-1,1])box('chr',.14,.34,.66,s*1.24,.74,5.42,{c:.03});box('plate',2.4,.05,.56,0,.92,5.40);box('blk',2.3,.2,.5,0,.72,5.38);box('blk',2.64,.05,.03,0,.74,5.805);
 for(const s of[-1,1]){box('red',.09,.16,.10,s*.72,.60,5.80);box('chr',.16,.10,.03,s*.98,.74,5.81)}
 box('steel',.78,.12,.40,-.06,.99,5.40);if(TP!=='esu')for(let i=0;i<5;i++)box('hose',.13,.10+(i%2)*.02,.36,-.33+i*.14,1.03,5.40,{c:.03});cyl('brass',.045,.14,.36,1.08,5.45,'z',8);
 /* sirene tipo Q */
 if(TP!=='esu'){cyl('chr',.17,.30,.86,1.17,5.42,'z',12);cyl('chr',.20,.05,.86,1.17,5.58,'z',12);cyl('blk',.155,.02,.86,1.17,5.612,'z',12);for(let i=0;i<6;i++)box('chr',.018,.32,.03,.86,1.17,5.62,{rz:i*Math.PI/6,c:.003});cyl('chr',.06,.06,.86,1.17,5.64,'z',8);cyl('chr',.12,.12,.86,1.17,5.22,'z',12,.08);box('chr',.14,.1,.18,.86,.98,5.42);
 /* sino */
 cyl('brass',.15,.16,-.88,1.12,5.42,'y',12,.09);cyl('brass',.18,.03,-.88,1.04,5.42,'y',12);box('chr',.03,.36,.03,-.68,1.10,5.42);box('chr',.03,.36,.03,-1.08,1.10,5.42);box('chr',.43,.03,.03,-.88,1.28,5.42)}
 /* buzinas de ar no tejadilho */
 for(const s of[-1,1]){cyl('chr',.035,.62,s*.95,3.09,4.55,'z',8,.055);cyl('chr',.085,.08,s*.95,3.09,4.88,'z',10,.10);box('chr',.05,.1,.05,s*.95,3.03,4.4)}
 for(let i=0;i<5;i++)box('amb',.10,.05,.05,-.8+i*.4,2.80,5.20,{c:.012});
 /* faróis de trabalho em postes atrás da cabina */
 for(const s of[-1,1]){cyl('chr',.025,.9,s*1.06,2.85,1.36,'y',8);box('chr',.30,.20,.14,s*1.06,3.36,1.36,{c:.02});box('flood',.25,.15,.02,s*1.06,3.36,1.435);box('dark',.26,.16,.03,s*1.06,3.36,1.285)}
 if(EN){ /* ===== bomba ===== */
 box('red',2.36,1.6,.86,0,1.55,.92);box('plate',2.5,.05,.90,0,2.33,.92);
 const man=cvs(128,128,x=>{x.fillStyle='#d8dcdf';x.fillRect(0,0,128,128);x.fillStyle='#fbfbf6';x.beginPath();x.arc(64,64,52,0,7);x.fill();x.lineWidth=7;x.strokeStyle='#8a8f94';x.stroke();x.strokeStyle='#111';x.lineWidth=3;for(let i=0;i<=10;i++){const a=2.4+i*.44;x.beginPath();x.moveTo(64+Math.cos(a)*44,64+Math.sin(a)*44);x.lineTo(64+Math.cos(a)*34,64+Math.sin(a)*34);x.stroke()}x.strokeStyle='#c01818';x.lineWidth=5;x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(3.6)*36,64+Math.sin(3.6)*36);x.stroke();x.fillStyle='#111';x.font='700 15px Arial';x.textAlign='center';x.fillText('PSI',64,96)});
 const mm=M(0xffffff,{map:man,ro:.2});for(const s of[-1,1]){const X=s*1.215;box('steel',.07,1.42,.84,X,1.56,.92,{c:.01});box('chr',.085,.05,.88,X,2.27,.92);box('chr',.085,.05,.88,X,.85,.92);const F=s*1.252;
  const g=(r,y,z)=>{cyl('chr',r+.02,.03,F,y,z,'x',16);const c=new T.Mesh(new T.CircleGeometry(r,20),mm);c.position.set(F+s*.017,y,z);c.rotation.y=s*Math.PI/2;G.add(c)};
  g(.105,2.06,.76);g(.105,2.06,1.06);for(let i=0;i<4;i++)g(.055,1.84,.62+i*.20);
  /* alavancas das válvulas com cores */
  ['yel','red','white','hoseY'].forEach((m,i)=>{const z=.62+i*.20;box('blk',.02,.17,.04,F,1.62,z);box('chr',.09,.025,.025,F+s*.045,1.64,z);box(m,.05,.075,.075,F+s*.10,1.64,z,{c:.02})});
  /* saídas e entradas com tampas cromadas */
  for(const z of[.68,1.16]){cyl('chr',.075,.16,F+s*.06,1.34,z,'x',10);cyl('chr',.095,.06,F+s*.15,1.34,z,'x',8);box('chr',.04,.03,.23,F+s*.17,1.34,z);cyl('steel',.012,.14,F+s*.05,1.23,z,'y',5)}
  cyl('chr',.15,.16,F+s*.06,1.06,.92,'x',14);cyl('chr',.18,.07,F+s*.16,1.06,.92,'x',12);for(const r of[0,1])box('chr',.05,.05,.42,F+s*.18,1.06,.92,{rx:r*Math.PI/2+.4,c:.01});
  box('red',.012,.05,.16,F,1.48,.70);box('white',.012,.05,.16,F,1.48,1.14);
  /* mangueiras transversais prontas a puxar */
  for(let k=0;k<3;k++)for(let j=0;j<3;j++)box(['hoseY','hoseR','hose'][k],.05,.055,.21,s*(1.24+(j%2)*.02),2.40+j*.062,.66+k*.26,{c:.02});}
 for(let k=0;k<3;k++)box(['hoseY','hoseR','hose'][k],2.4,.17,.21,0,2.46,.66+k*.26,{c:.02});for(const z of[.52,.79,1.05,1.32])box('plate',2.46,.34,.025,0,2.46,z);
 /* monitor de água */
 cyl('chr',.09,.30,0,2.72,.92,'y',10);cyl('red',.075,.5,0,2.90,1.05,'z',10);cyl('chr',.065,.42,0,2.98,1.48,'z',10,.045);cyl('blk',.075,.06,0,2.98,1.72,'z',10);box('chr',.5,.03,.03,0,2.86,.74);
 /* ===== caixa de trás ===== */
 box('red',2.44,1.23,3.66,0,1.775,-1.36);box('red',2.44,.42,2.74,0,.97,-.90);box('red',2.44,.95,4.0,0,1.92,-3.05);box('red',2.44,.72,1.28,0,1.12,-4.38);box('blk',2.3,.8,1.5,0,1.15,-3.0);
 for(const s of[-1,1]){const X=s*1.232;const door=(y,h,z,l,m='red')=>{box('blk',.03,h+.05,l+.05,X-s*.012,y,z,{c:.004});box(m,.045,h,l,X+s*.004,y,z,{c:.014});box('chr',.03,.075,.17,X+s*.034,y-h*.12,z,{c:.01});box('blk',.02,.045,.11,X+s*.046,y-h*.12,z);box('chr',.03,h-.06,.022,X+s*.028,y,z+l/2-.02,{c:.004})};
  door(1.12,.66,-.10,1.0);door(1.12,.66,-1.36,1.34);door(1.97,.60,-.10,1.0);door(1.97,.60,-1.36,1.34,'steel');door(1.97,.60,-3.0,1.62);door(1.14,.62,-4.42,1.10);door(1.97,.60,-4.42,1.10,'steel');
  for(const[z,l]of[[-1.36,1.30],[-4.42,1.06]])for(let i=0;i<7;i++)box('dark',.012,.010,l,X+s*.029,1.72+i*.083,z,{c:.002});
  box('plate',.06,.12,3.5,s*1.23,.77,-.82+.1);box('plate',.06,.12,1.28,s*1.23,.77,-4.38);
  /* faixa refletora */
  box(o.novo?'ouro':'yel',.014,.13,5.46,s*1.262,1.555,-2.27,{c:.002});box(o.novo?'fio':'white',.014,.028,5.46,s*1.262,1.648,-2.27,{c:.002});box(o.novo?'fio':'white',.014,.028,5.46,s*1.262,1.462,-2.27,{c:.002});if(!o.novo)for(const[z,l]of[[4.42,1.1],[1.92,.86]]){box('yel',.012,.13,l,s*1.256,1.46,z,{c:.002});box('white',.012,.028,l,s*1.256,1.553,z,{c:.002});box('white',.012,.028,l,s*1.256,1.367,z,{c:.002})}
  box('chr',.05,.05,5.6,s*1.235,2.42,-2.28);
  /* paredes da caixa das mangueiras */
  box('red',.06,.34,5.5,s*1.20,2.58,-2.30);box('plate',.10,.03,5.52,s*1.20,2.76,-2.30);rail(s*1.20,2.86,-2.3,5.1,'z');
  /* luzes de cena */
  for(const z of[-.6,-3.9]){box('chr',.04,.15,.34,s*1.245,2.585,z,{c:.012});box('flood',.02,.10,.28,s*1.27,2.585,z)}
  /* calços e extintor */
  box('steel',.20,.03,.70,s*1.12,.60,-1.30);box('steel',.02,.09,.70,s*1.215,.645,-1.30);for(const z of[-.97,-1.63])box('steel',.20,.30,.03,s*1.12,.74,z);for(const z of[-1.15,-1.45])box('yel',.14,.15,.22,s*1.13,.69,z,{c:.03})}
 /* mangueiras dobradas em cima */
 box('plate',2.3,.04,5.4,0,2.40,-2.30);for(let i=0;i<13;i++){const x=-1.03+i*.172;const m=i<5?'hoseY':i<9?'hose':'hoseR';for(let j=0;j<3;j++)box(m,.15,.085,5.0-(i*7%5)*.06,x,2.47+j*.092,-2.34-(j%2)*.05,{c:.035})}for(const x of[-.18-.0,.51])box('steel',.03,.42,5.2,x,2.60,-2.30);
 /* escada de alumínio à direita, tubos de aspiração à esquerda */
 {const X=-1.40;for(const y of[2.08,2.52])for(const d of[0,.075]){box('steel',.045,.085,5.2-d*3,X-d,y+(d?.01:0),-2.05,{c:.008})}for(let i=0;i<14;i++)box('steel',.03,.40,.035,X,2.30,-4.45+i*.37,{c:.008});for(let i=0;i<12;i++)box('steel',.03,.38,.035,X-.075,2.30,-4.2+i*.37,{c:.008});for(const z of[-3.9,-.3]){box('chr',.24,.06,.06,-1.33,2.02,z);box('chr',.05,.62,.06,-1.52,2.30,z);box('chr',.24,.05,.06,-1.42,2.61,z)}
  for(const y of[2.15,2.42]){cyl('rub',.095,3.5,1.37,y,-2.4,'z',10);for(let i=0;i<22;i++)cyl('dark',.102,.03,1.37,y,-4.05+i*.157,'z',10);for(const z of[-4.2,-.6])cyl('chr',.115,.14,1.37,y,z,'z',10)}for(const z of[-3.8,-1.0]){box('chr',.20,.04,.07,1.36,2.03,z);box('chr',.03,.52,.07,1.485,2.28,z);box('chr',.2,.04,.07,1.40,2.545,z)}
  /* machado e croque */
  box('wood',.035,.035,.8,1.30,1.86-.0,.0-.1);box('steel',.03,.20,.10,1.30,1.86,.30);box('red',.03,.06,.08,1.30,1.86,.38);}
 /* ===== traseira ===== */
 box('plate',2.44,1.50,.05,0,1.70,-5.05);box('blk',1.16,.86,.03,0,1.52,-5.07);box('steel',1.10,.80,.05,0,1.52,-5.085);for(let i=0;i<9;i++)box('dark',1.06,.010,.012,0,1.16+i*.085,-5.113,{c:.002});box('chr',.30,.05,.04,0,1.17,-5.125);
 box('plate',2.5,.07,.52,0,.66,-5.28);box('chr',2.52,.10,.05,0,.63,-5.55,{c:.015});box('yel',2.3,.04,.012,0,.66,-5.58);for(const s of[-1,1])box('blk',.1,.2,.3,s*.6,.5,-5.2);
 for(const s of[-1,1]){box('chr',.24,.86,.04,s*1.02,1.42,-5.085,{c:.015});box('tail',.18,.22,.05,s*1.02,1.70,-5.10,{c:.02});box(s>0?'ambL':'ambR',.18,.22,.05,s*1.02,1.42,-5.10,{c:.02});box('rev',.18,.22,.05,s*1.02,1.14,-5.10,{c:.02});rail(s*.78,1.62,-5.16,1.0);rail(s*1.18,2.3,-5.14,.7);box('plate',.30,.05,.24,s*1.05,.98,-5.18)}
 rail(0,2.42,-5.15,1.9,'x');for(let i=0;i<13;i++)for(let j=0;j<3;j++)box(i<5?'hoseY':i<9?'hose':'hoseR',.14,.075,.10,-1.03+i*.172,2.48+j*.092,-4.90-((i+j)%2)*.05,{c:.035});cyl('brass',.055,.16,-.55,2.36,-5.05,'z',8);cyl('brass',.055,.16,.3,2.36,-5.05,'z',8);
 box('white',.32,.17,.02,.0,.86,-5.09);cyl('red',.075,.42,-.60,1.0,-5.20,'y',10);cyl('blk',.03,.08,-.60,1.25,-5.20,'y',6);
 }
 /* ===== outras caixas: salvamento, materiais perigosos, escadas e ESU ===== */
 if(!EN){const HB=TP==='ladder'||TP==='tower',B0=1.24,B1=HB?-5.35:-4.55,LB=B0-B1,CB=(B0+B1)/2,H1=HB?2.32:3.10,ah=.68;
  /* painéis entre as rodas */
  const cortes=[];let z0=B0;const rz=HB?[(RG[0]+RG[1])/2]:RG,ahh=HB?1.32:ah;for(const z of rz){cortes.push([z0,z+ahh]);z0=z-ahh}cortes.push([z0,B1]);for(const[a,c]of cortes)box('red',2.44,.62,a-c,0,.92,(a+c)/2,{c:.015});box('red',2.44,H1-1.20,LB,0,(H1+1.20)/2,CB,{c:.03});box('blk',2.2,.9,LB-.2,0,.95,CB,{c:0});
  for(const s of[-1,1]){const X=s*1.222;for(const z of rz){box('chr',.05,.06,ahh*2+.06,s*1.235,1.215,z);for(const k of[-1,1])box('chr',.05,.62,.06,s*1.235,.92,z+k*ahh)}
   const rolo=(y,h,z,l,m='steel')=>{box('blk',.02,h+.06,l+.06,X,y,z,{c:0});box(m,.035,h,l,X+s*.010,y,z,{c:.01});const n=Math.round(h/.085);if(m==='steel')for(let i=1;i<n;i++)box('dark',.008,.009,l-.02,X+s*.028,y-h/2+i*h/n,z,{c:0});box('chr',.03,.05,.28,X+s*.032,y-h/2+.07,z,{c:.008});if(m!=='steel')box('chr',.03,h-.08,.022,X+s*.026,y,z+l/2-.03,{c:.004})};
   if(TP==='rescue'||TP==='hazmat'){const n=3,w=(LB-.36)/n;for(let i=0;i<n;i++)rolo(1.97,1.16,B0-.18-w*(i+.5),w-.14);rolo(.90,.40,.0+(B0+RG[0]+ah)/2,1.6,'red');
    box('ouro',.018,.17,LB-.02,X+s*.012,1.31,CB,{c:.003});box('white',.02,.12,LB,X+s*.004,3.03,CB,{c:.004})}
   if(TP==='esu'){const n=3,w=(LB-.36)/n;for(let i=0;i<n;i++)rolo(1.79,.62,B0-.18-w*(i+.5),w-.16);box('f1',.018,.24,LB-.02,X+s*.012,1.31,CB,{c:.003});box('f2',.018,.045,LB-.02,X+s*.012,1.455,CB,{c:.002})}
   if(TP==='ladder'){for(const[z,l]of[[.36,1.55],[-4.90+.02,.72]])rolo(1.54,.44,z,l);rolo(1.54,.44,-1.55+.35,1.3);rolo(.90,.42,-.02,1.9,'red');box('ouro',.018,.14,LB-.02,X+s*.012,1.265,CB,{c:.003});box('white',.02,.05,LB,X+s*.006,2.30,CB,{c:.004})}
   if(TP==='tower'){rolo(.90,.42,-.02,1.9,'red');box('white',.018,.20,LB-.02,X+s*.012,1.33,CB,{c:.003});for(const z of[.36,-1.2,-4.6])box('blk',.008,.86,.012,X+s*.003,1.86,z,{c:0})}
   /* degraus e luz */box('plate',.20,.05,1.7,s*1.16,.60,.05);for(const z of[-.6,.7])box('steel',.16,.16,.05,s*1.13,.68,z);for(const z of[B0-.35,B1+.35]){box('chr',.03,.14,.30,X+s*.006,H1-(HB?.12:.22)+(TP==='esu'?.06:0),z,{c:.01});box('flood',.02,.09,.24,X+s*.018,H1-(HB?.12:.22)+(TP==='esu'?.06:0),z)}
   if(TP==='hazmat')for(let i=0;i<7;i++)box(i%2?'blk':'yel',.02,.13,.24,X+s*.012,.655,1.06-i*.245,{c:.002});rail(s*1.29,1.75,1.36,1.2)}
  const y2=H1;box('plate',2.3,.04,LB-.1,0,y2+.02,CB);
  if(!HB){for(const s of[-1,1]){rail(s*1.05,y2+.22,CB,LB-.7,'z');for(let i=0;i<4;i++)box('chr',.03,.20,.03,s*1.05,y2+.12,B0-.5-i*(LB-1)/3)}box('steel',1.5,.34,1.5,0,y2+.20,-.2,{c:.03});for(let i=0;i<5;i++)box('dark',1.3,.02,.06,0,y2+.38,-.7+i*.25,{c:0});box('dark',2.0,.24,2.0,0,y2+.15,-2.9,{c:.03});for(const x of[-.55,-.1])box('steel',.05,.08,3.0,x,y2+.46,-2.0);for(let i=0;i<8;i++)box('steel',.45,.03,.03,-.325,y2+.46,-3.4+i*.38);cyl('chr',.04,1.1,.95,y2+.5,B0-.25,'y',8);box('chr',.55,.26,.12,.80,y2+1.1,B0-.25,{c:.02});for(const k of[-1,1])box('flood',.22,.18,.02,.80+k*.13,y2+1.1,B0-.185)}
  else{/* prato giratório, consola e escada */
   cyl('dark',.95,.16,0,2.44,-4.0,'y',16);cyl('steel',.80,.12,0,2.57,-4.0,'y',16);for(const s of[-1,1]){box('red',.20,.80,.95,s*.62,2.98,-4.05,{c:.03});cyl('chr',.09,1.25,s*.34,2.86,-3.35,'z',10,.06)}box('red',.42,.52,.42,.98,2.92,-4.42,{c:.03});box('blk',.36,.10,.26,.98,3.22,-4.36,{rx:.5});for(let i=0;i<4;i++)box(['red','yel','white','chr'][i],.03,.09,.03,.86+i*.08,3.29,-4.32);cyl('chr',.02,.75,1.18,2.9,-4.75,'y',6);
   /* secções telescópicas em treliça */
   const L=TP==='tower'?7.6:10.1,ZA=-4.5;for(let q=0;q<3;q++){const w=.58-q*.11,y=3.22+q*.055,za=ZA+q*.25,zb=ZA+L-(2-q)*.35,l=zb-za,c=(za+zb)/2,h=.36-q*.04;for(const s of[-1,1]){box('steel',.055,.075,l,s*w,y,c,{c:.008});box('steel',.045,.045,l,s*w,y+h,c,{c:.006});if(q===0){const n=Math.floor(l/.42);for(let i=0;i<=n;i++)box('steel',.028,h,.028,s*w,y+h/2,za+.05+i*(l-.1)/n,{c:0});for(let i=0;i<n;i++)box('steel',.022,.026,Math.hypot(h,l/n),s*w,y+h/2,za+.05+(i+.5)*(l-.1)/n,{c:0,rx:(i%2?1:-1)*Math.atan2(h,l/n)})}}
     if(q===2)for(let i=0;i<l/.35;i++)box('steel',w*2,.032,.032,0,y,za+.1+i*.35,{c:0})}
   box('red',.02,.24,2.6,.63,3.42,-1.2,{c:.004});box('red',.02,.24,2.6,-.63,3.42,-1.2,{c:.004});
   /* descanso da escada atrás da cabina */for(const s of[-1,1])box('steel',.08,.75,.08,s*.75,2.75,.95);box('steel',1.6,.08,.12,0,3.12,.95);
   if(TP==='tower'){const z=3.72,y=3.62;box('plate',1.72,.06,1.2,0,y-.36,z);for(const s of[-1,1]){box('steel',.05,.62,1.2,s*.84,y,z);box('chr',.06,.05,1.24,s*.84,y+.33,z);cyl('chr',.07,.5,s*.45,y+.32,z+.72,'z',10,.05);box('flood',.2,.14,.06,s*.62,y-.12,z+.64)}for(const k of[-1,1]){box('steel',1.72,.62,.05,0,y,z+k*.6);box('chr',1.76,.05,.06,0,y+.33,z+k*.6)}box('red',1.2,.26,.02,0,y+.02,z+.635)}
   else{box('red',.9,.22,.10,0,3.42,5.62);cyl('chr',.06,.5,0,3.62,5.45,'z',10,.045);for(const s of[-1,1])box('flood',.16,.12,.08,s*.34,3.60,5.62)}
   /* estabilizadores */for(const z of[1.02,-5.0+.02])for(const s of[-1,1]){box('chr',.10,.34,.26,s*1.24,.62,z>0?.98:-5.05);box('yel',.12,.06,.28,s*1.245,.48,z>0?.98:-5.05)}
   /* escadas de mão guardadas */for(let i=0;i<4;i++)box('steel',.06,.10,.05,-.7+i*.18,1.75,B1-.02)}
  /* traseira */
  const b=B1;box('blk',1.30,HB?.72:1.72,.02,0,HB?1.56:1.90,b-.006,{c:0});box(HB?'steel':'red',1.22,HB?.64:1.64,.035,0,HB?1.56:1.90,b-.014,{c:.01});if(!HB){box('blk',.012,1.64,.01,0,1.90,b-.034,{c:0});for(const s of[-1,1])box('chr',.04,.24,.04,s*.10,1.75,b-.045)}else for(let i=0;i<7;i++)box('dark',1.18,.009,.01,0,1.30+i*.085,b-.034,{c:0});
  box('plate',2.44,.07,.40,0,.60,b-.20);box('chr',2.5,.12,.06,0,.60,b-.42,{c:.015});for(const s of[-1,1]){box('chr',.24,.84,.03,s*1.02,1.42,b-.012,{c:.012});box('tail',.18,.22,.05,s*1.02,1.69,b-.026,{c:.02});box(s>0?'ambL':'ambR',.18,.22,.05,s*1.02,1.42,b-.026,{c:.02});box('rev',.18,.20,.05,s*1.02,1.15,b-.026,{c:.02});rail(s*.80,HB?1.5:1.9,b-.09,.9);box('tail',.05,.07,.14,s*1.23,.78,b+.12)}box('white',.32,.17,.02,0,.86,b-.012)}
 /* junta tudo */
 for(const k in acc){const a=acc[k],g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.u,2));const m=new T.Mesh(g,mats[k]);m.castShadow=m.receiveShadow=true;m.name=k;G.add(m)}
 if(EN){ /* ===== letras ===== */
 const SE='"Times New Roman",Tinos,"Liberation Serif",serif',SA='Oswald,"Arial Narrow","Liberation Sans Narrow",Arial,sans-serif';
 const fd=txt('FDNY',512,200,'900 170px '+SE,{borda:'#3a0a0a'}),nm=txt(num,256,256,'900 210px '+SE,{borda:'#3a0a0a'}),en=txt('ENGINE '+num,1024,160,'900 118px '+SE,{borda:'#3a0a0a'}),ny=txt('CITY OF NEW YORK',1024,110,'700 74px '+SE,{borda:'#3a0a0a',bw:5}),nw=txt(num,256,256,'900 220px '+SA,{sombra:0,cor:['#c01420','#a01018','#8c0c14']}),kb=cvs(1024,128,x=>{x.fillStyle='#b3101a';x.fillRect(0,0,1024,128);x.strokeStyle='#f4f0e0';x.lineWidth=8;x.strokeRect(10,10,1004,108);x.fillStyle='#fffdf4';x.textAlign='center';x.textBaseline='middle';x.font='700 84px Arial,"Liberation Sans",sans-serif';x.fillText('KEEP BACK 200 FEET',512,70,960)}),fr=txt('ENGINE '+num,1024,150,'900 112px '+SA,{sombra:0,cor:['#c01420','#a01018']});
 for(const s of[-1,1]){const r=s*Math.PI/2;if(!o.novo){decal(fd,.86,.34,s*1.264,1.16,4.42,r);decal(nm,.42,.42,s*1.264,1.12,1.90,r)}decal(en,1.55,.25,s*1.268+s*.012,1.24,-1.36,r);decal(ny,2.6,.28,s*1.236,2.585,-2.25,r);decal(nw,.26,.26,s*1.295,2.77,2.0,r)}
 decal(fr,1.5,.22,0,2.77,5.185);decal(nw,1.2,1.2,0,3.003,2.55,Math.PI,-Math.PI/2);decal(kb,1.76,.22,0,2.16,-5.082,Math.PI);decal(nm,.44,.44,-.36,1.60,-5.118,Math.PI);decal(fd,.52,.22,.22,1.60,-5.118,Math.PI);
 }
 const wheels=[];{const K=window.VEIC.kit(false);for(const s of[1,-1]){window.VEIC.roda(K,s,s*1.09,3,.53,.30,4,'steel');for(const z of RG){window.VEIC.roda(K,s,s*1.09,z,.53,.30,4,'steel');window.VEIC.redondo(K.J,'rub',.30,1.06,s*.73,.53,z,.03)}}G.add(K.grupo())}
 G.userData.cabina={W2:1.262,wt:1.25,y0:.70,ya:1.2,top:1.83,yt:2.60,cb:1.21,ct:1.20,ztf:5.04,zt0:5.0,zbr:1.46,zb1:1.46,portas:[[4.98,3.80,4.965,4.965,3.70,3.70],[2.40,1.46,2.41,2.41,1.56,1.56]],cor:String(o.cor??0xb3101a),car:true,furg:4};return{g:G,wheels,mats}};
