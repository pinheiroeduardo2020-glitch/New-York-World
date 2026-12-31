/* Carro-patrulha da NYPD, anos 90, para o Remaster. Só exterior. Frente = +z */
window.nypdCar=(num='2771',liv,o={})=>{const PB=o.push!==false,SP=o.spot!==false,WHC=o.cor??0xf0eee6;const T=THREE,G=new T.Group;
 const M=(c,o={})=>{const{ro,me,k=0,...q}=o;const m=new T.MeshLambertMaterial({color:c,nyw:k,...q});if(ro!=null)m.roughness=ro;if(me!=null)m.metalness=me;return m};
 const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 const plB=cvs(128,128,(x,w)=>{x.fillStyle='#555';x.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*32+16,j*32+16);x.rotate((i+j)%2?Math.PI/4:-Math.PI/4);x.fillStyle='#fff';x.beginPath();x.ellipse(0,0,13,3.6,0,0,7);x.fill();x.restore()}});
 const plC=cvs(128,128,(x,w)=>{x.fillStyle='#a3a8ad';x.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*32+16,j*32+16);x.rotate((i+j)%2?Math.PI/4:-Math.PI/4);x.fillStyle='#d9dde0';x.beginPath();x.ellipse(0,0,13,3.6,0,0,7);x.fill();x.restore()}});
 const hoseT=cvs(64,64,(x,w)=>{x.fillStyle='#c9b98f';x.fillRect(0,0,w,w);for(let i=0;i<64;i+=4){x.fillStyle=i%8?'rgba(80,60,30,.28)':'rgba(255,255,240,.18)';x.fillRect(0,i,64,2)}for(let i=0;i<64;i+=4){x.fillStyle='rgba(60,45,20,.16)';x.fillRect(i,0,1,64)}});
 const mats={red:M(0xb3101a,{k:11}),white:M(WHC,{k:11}),teto:M(o.teto??WHC,{k:11}),ambL:M(0xb86400,{k:12,ro:.2}),ambR:M(0xb86400,{k:12,ro:.2}),chr:M(0xe4e8ec,{k:12,me:1,ro:.10}),steel:M(0xaeb4b9,{k:12,me:1,ro:.34}),plate:M(0xffffff,{k:12,me:.9,ro:.32,map:plC,bumpMap:plB,bumpScale:.006}),blk:M(0x141517,{ro:.7}),rub:M(0x1b1b1c,{ro:.92}),glass:M(0x0c1216,{k:12,ro:.05,me:0}),yel:M(0xf2b90c,{k:11}),hose:M(0xffffff,{map:hoseT,ro:.95}),hoseR:M(0x9c2a22,{ro:.9}),hoseY:M(0xd6a92a,{ro:.9}),wood:M(0x9a6a3a,{ro:.75}),dark:M(0x26282b,{ro:.6}),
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

 /* bloco de 8 cantos: baixo e cima, cada um [frente-esq, frente-dir, trás-dir, trás-esq] */
 function hexa(m,b,t){const P=[],N=[],U=[],ce=[0,1,2].map(i=>[...b,...t].reduce((s,p)=>s+p[i],0)/8);const q=(a,b,c,d)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);const out=n[0]*(a[0]-ce[0])+n[1]*(a[1]-ce[1])+n[2]*(a[2]-ce[2])>0;if(!out)n=n.map(x=>-x);for(const p of out?[a,b,c,a,c,d]:[a,c,b,a,d,c]){P.push(p);N.push(n);U.push([p[0]*4+p[2]*4,p[1]*4])}};
  q(b[0],b[1],b[2],b[3]);q(t[0],t[1],t[2],t[3]);for(let i=0;i<4;i++){const k=(i+1)%4;q(b[i],b[k],t[k],t[i])}put(m,P,N,U)}
 const sim=(m,w0,y0,za,zb,w1,y1,zc,zd)=>hexa(m,[[w0,y0,za],[-w0,y0,za],[-w0,y0,zb],[w0,y0,zb]],[[w1,y1,zc],[-w1,y1,zc],[-w1,y1,zd],[w1,y1,zd]]);
 const WB=1.55,R=.36;
 /* ===== chassis e painéis ===== */
 box('blk',1.7,.16,4.9,0,.30,0);
 /* enchimento por dentro: nada de aberturas entre painéis, farolins e para-choques */
 box('white',1.88,.46,.50,0,.62,2.24,{c:0});box('white',1.88,.50,.50,0,.62,-2.28,{c:0});box('blk',1.50,.52,3.9,0,.56,0,{c:0});box('white',1.86,.16,3.5,0,.84,0,{c:0});
 for(const s of[-1,1]){const X=s*.965;
  box('white',.09,.40,.50,X,.52,2.27,{c:.02});box('white',.09,.46,2.06,X,.50,0,{c:.02});box('white',.09,.40,.56,X,.52,-2.30,{c:.02});box('white',.09,.24,3.58,X-s*.004,.82,-.77,{c:.012});hexa('white',[[s*1.006,.70,2.52],[s*.90,.70,2.52],[s*.90,.70,1.0],[s*1.006,.70,1.0]],[[s*1.0,.872,2.50],[s*.90,.876,2.50],[s*.90,.943,1.0],[s*1.0,.940,1.0]]);
  /* arcos das rodas */
  for(const z of[WB,-WB]){box('blk',.5,.37,.96,s*.70,.545,z);box('white',.035,.045,1.06,s*1.012,.735,z,{c:.01});for(const k of[-1,1])box('white',.035,.40,.045,s*1.012,.54,z+k*.515,{c:.01})}
  /* friso preto, soleira, portas */
  box('blk',.05,.07,2.04,s*.985,.275,0);
  for(const z of[1.00,-.12,-1.06])box('blk',.008,.60,.012,s*1.012,.63,z,{c:.001});box('blk',.008,.010,1.98,s*1.012,.33,-.03,{c:.001});
  for(const z of[.10,-.90]){box('dark',.008,.038,.15,s*1.009,.903,z,{c:.003});box('white',.026,.026,.13,s*1.024,.908,z,{c:.006})}
  box('chr',.012,.018,2.72,s*1.004,.948,-.28,{c:.003});
  /* espelho, luz lateral, tampa do combustível */
  box('blk',.12,.03,.05,s*1.02,1.00,.86);box('white',.19,.13,.10,s*1.15,1.04,.86,{c:.025});box('glass',.15,.10,.01,s*1.15,1.04,.805);
  box(s>0?'ambL':'ambR',.014,.05,.13,s*1.013,.70,2.36);box('tail',.014,.05,.13,s*1.013,.70,-2.42);if(s<0)box('blk',.006,.16,.008,X-.05,.80,-1.98,{c:.001});
  /* holofote no pilar */
  if(SP){cyl('blk',.012,.14,s*.95,1.05,.92,'z',6);cyl('chr',.075,.10,s*1.02,1.10,.98,'z',12,.062);cyl('flood',.062,.012,s*1.02,1.10,1.035,'z',12)}}
 /* capô com vincos, grelha do para-brisas */
 sim('white',.985,.80,2.50,1.02,.955,.955,1.06,1.02);hexa('white',[[.955,.80,2.50],[-.955,.80,2.50],[-.955,.80,1.02],[.955,.80,1.02]],[[.94,.875,2.46],[-.94,.875,2.46],[-.95,.958,1.06],[.95,.958,1.06]]);
 for(const s of[-1,1])hexa('white',[[s*.52+.03,.86,2.42],[s*.52-.03,.86,2.42],[s*.60-.03,.94,1.1],[s*.60+.03,.94,1.1]],[[s*.52+.012,.893,2.40],[s*.52-.012,.893,2.40],[s*.60-.012,.972,1.1],[s*.60+.012,.972,1.1]]);
 box('blk',1.7,.02,.12,0,.955,1.09);for(const s of[-1,1])box('blk',.018,.018,.56,s*.38+.12,1.01,.93,{ry:s*.0+1.15,rx:0});
 /* mala */
 hexa('white',[[.97,.80,-1.55],[-.97,.80,-1.55],[-.97,.80,-2.52],[.97,.80,-2.52]],[[.95,.965,-1.60],[-.95,.965,-1.60],[-.93,.945,-2.50],[.93,.945,-2.50]]);box('blk',1.62,.006,.010,0,.965,-1.70,{c:.001});for(const s of[-1,1])box('blk',.010,.006,.80,s*.82,.960,-2.08,{c:.001});
 /* ===== habitáculo: só vidro escuro ===== */
 sim('glass',.90,.94,1.06,-1.66,.715,1.425,.33,-.94);
 const y0=.94,y1=1.43,pil=(za,zb,zc,zd,e=.012)=>{for(const s of[-1,1])hexa('white',[[s*(.90+e),y0,za],[s*.80,y0,za],[s*.80,y0,zb],[s*(.90+e),y0,zb]],[[s*(.715+e),y1,zc],[s*.62,y1,zc],[s*.62,y1,zd],[s*(.715+e),y1,zd]])};
 pil(1.085,.985,.355,.27);pil(-.09,-.18,-.20,-.28);pil(-1.34,-1.69,-.78,-.97);
 for(const s of[-1,1])hexa('blk',[[s*.914,y0,-.70],[s*.88,y0,-.70],[s*.88,y0,-.73],[s*.914,y0,-.73]],[[s*.728,y1,-.60],[s*.69,y1,-.60],[s*.69,y1,-.63],[s*.728,y1,-.63]]);
 sim('teto',.735,1.415,.36,-.97,.68,1.475,.26,-.87);box('blk',1.80,.012,.02,0,.965,1.075);
 for(const s of[-1,1])box('chr',.012,.014,1.22,s*.738,1.425,-.31,{c:.003});
 /* ===== frente ===== */
 box('white',1.94,.24,.10,0,.70,2.47,{c:.02});box('chr',.98,.20,.05,0,.72,2.525,{c:.015});box('blk',.90,.145,.04,0,.72,2.54);for(let i=0;i<13;i++)box('chr',.010,.145,.03,-.42+i*.07,.72,2.556,{c:.002});box('chr',.90,.012,.03,0,.72,2.558,{c:.002});
 for(const s of[-1,1]){box('chr',.38,.20,.05,s*.71,.72,2.525,{c:.012});box('head',.30,.155,.05,s*.685,.72,2.535,{c:.02});box(s>0?'ambL':'ambR',.075,.155,.10,s*.895,.72,2.505,{c:.015});if(PB)box('red',.10,.05,.03,s*.30,.72,2.575)}
 box('white',2.0,.20,.24,0,.46,2.56,{c:.04});box('blk',2.01,.035,.25,0,.535,2.565);box('blk',1.5,.09,.08,0,.345,2.60);box('dark',.62,.07,.02,0,.40,2.685);
 if(PB){
 for(const s of[-1,1]){box('blk',.05,.50,.07,s*.34,.58,2.76,{c:.012});box('rub',.06,.44,.035,s*.34,.58,2.805,{c:.012});box('blk',.04,.05,.22,s*.34,.42,2.68)}box('blk',.72,.05,.06,0,.80,2.76,{c:.012});box('blk',.72,.05,.06,0,.42,2.76,{c:.012});box('dark',.22,.17,.10,0,.61,2.70,{c:.02});for(let i=0;i<4;i++)box('blk',.18,.012,.01,0,.555+i*.037,2.752,{c:.002});}
 /* ===== traseira ===== */
 box('white',1.92,.24,.08,0,.72,-2.52,{c:.02});box('tail',1.86,.17,.05,0,.75,-2.555,{c:.02});box('white',.72,.19,.06,0,.75,-2.56,{c:.015});for(const s of[-1,1]){box('rev',.16,.10,.03,s*.47,.75,-2.578);box(s>0?'ambL':'ambR',.18,.13,.03,s*.80,.75,-2.578);box('chr',.012,.17,.02,s*.60,.75,-2.583,{c:.003});box('dark',.08,.05,.16,s*.62,.30,-2.60)}
 box('white',2.0,.20,.24,0,.46,-2.58,{c:.04});box('blk',2.01,.035,.25,0,.535,-2.585);box('blk',1.3,.09,.08,0,.345,-2.62);
 /* antenas e luzes no vidro de trás */
 for(const[x,z,h]of(o.ant||[[.55,-1.85,.62],[-.40,-2.05,.42],[.12,-1.95,.34]])){cyl('blk',.024,.05,x,.985,z,'y',8);cyl('blk',.006,h,x,1.0+h/2,z,'y',5,.003)}cyl('blk',.05,.05,.40,1.50,-.75,'y',10,.04);
 /* base espelhada da barra */
 if(o.base!==false){box('chr',1.36,.025,.34,0,1.50,-.22,{c:.006});for(const s of[-1,1])box('blk',.05,.06,.10,s*.60,1.485,-.22)}
 /* junta tudo */
 for(const k in acc){const a=acc[k],g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.u,2));const m=new T.Mesh(g,mats[k]);m.castShadow=m.receiveShadow=true;m.name=k;G.add(m)}

 const SB='"Arial Black","Liberation Sans",Arial,sans-serif',AZ='#1b3f94';
 const T_=(s,w,h,f,c)=>cvs(w,h,x=>{x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.font=f;x.fillStyle=c;x.fillText(s,w/2,h/2+3,w*.96)});
 const pl=cvs(256,128,x=>{x.fillStyle='#f3f1ea';x.fillRect(0,0,256,128);x.strokeStyle='#20356e';x.lineWidth=6;x.strokeRect(5,5,246,118);x.fillStyle='#20356e';x.textAlign='center';x.font='700 24px Arial,"Liberation Sans",sans-serif';x.fillText('NEW YORK',128,34);x.font='700 62px Arial,"Liberation Sans Narrow",sans-serif';x.fillText(o.placa||'PD '+num,128,98,226)});
 /* pintura original do jogo, recortada à volta das rodas */
 if(liv)for(const s of[-1,1]){const L=5.0,H=.6,Y=.68,X=s*1.0145,P=[],N=[],U=[];const q=(z0,z1,y0,y1)=>{const v=(z,y)=>[[X,y,z],[s>0?.5-z/L:.5+z/L,(y-Y)/H+.5]],A=v(z0,y0),B=v(z1,y0),C=v(z1,y1),D=v(z0,y1);for(const[p,u]of s>0?[A,C,B,A,D,C]:[A,B,C,A,C,D]){P.push(...p);N.push(s,0,0);U.push(...u)}};
  q(-2.5,2.5,.757,.98);q(2.055,2.5,.38,.757);q(-1.045,1.045,.38,.757);q(-2.5,-2.055,.38,.757);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));const mt=liv(L,H,o.extra||'NYC',s<0);const m=new T.Mesh(g,M(0xffffff,{map:mt.map,transparent:true,alphaTest:.02,ro:.3,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:T.DoubleSide}));m.renderOrder=2;G.add(m)}
 decal(pl,.28,.13,0,.438,-2.704,Math.PI);decal(pl,.28,.13,-.70,.438,2.684,0);
 const wheels=[];{const K=window.VEIC.kit(false);for(const z of[WB,-WB])for(const s of[1,-1])window.VEIC.roda(K,s,s*.868,z,R,.22,5,0x1a1c1e);G.add(K.grupo())}
 G.userData.cabina={W2:1.01,wt:1.0,y0:.27,ya:.74,top:.945,yt:1.425,cb:.90,ct:.715,ztf:1.06,zt0:.33,zbr:-1.66,zb1:-.94,portas:[[1.0,-.12,.985,.27,-.135,-.24],[-.12,-1.03,-.135,-.24,-1.32,-.77]],cor:o.cor!=null?String(o.cor):'15789798',car:false};return{g:G,wheels,mats}};
