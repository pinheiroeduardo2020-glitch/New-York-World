/* Veículos do Remaster: carroçarias novas só por fora, com as medidas, cores e pinturas do jogo original. Frente = +z */
(()=>{const T=THREE;
const M=(c,o={})=>{const{ro,me,k=0,...q}=o;const m=new T.MeshLambertMaterial({color:c,nyw:k,...q});if(ro!=null)m.roughness=ro;if(me!=null)m.metalness=me;return m};
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const plate=(bg)=>cvs(128,128,(x,w)=>{x.fillStyle=bg?'#a3a8ad':'#555';x.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*32+16,j*32+16);x.rotate((i+j)%2?Math.PI/4:-Math.PI/4);x.fillStyle=bg?'#d9dde0':'#fff';x.beginPath();x.ellipse(0,0,13,3.6,0,0,7);x.fill();x.restore()}});
const wood=()=>cvs(256,64,(x,w,h)=>{x.fillStyle='#6b4423';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=`rgba(${i%2?'40,22,8':'150,100,55'},${.12+.2*((i*37%10)/10)})`;x.fillRect(0,(i*23)%h,w,1+(i%3))}});
/* materiais partilhados por todos os veículos */
const FIX={chr:()=>M(0xe4e8ec,{k:12,me:1,ro:.10}),steel:()=>M(0xaeb4b9,{k:12,me:1,ro:.34}),plate:()=>M(0xffffff,{k:12,me:.9,ro:.32,map:plate(1),bumpMap:plate(0),bumpScale:.006}),blk:()=>M(0x141517,{ro:.7}),rub:()=>M(0x1b1b1c,{ro:.92}),glass:()=>M(0x0c1216,{k:12,ro:.05,me:0}),dark:()=>M(0x26282b,{ro:.6}),brass:()=>M(0xc9963a,{k:12,me:1,ro:.25}),wood:()=>M(0xffffff,{map:wood(),ro:.5}),ww:()=>M(0xf2f1ea,{ro:.7}),pl:()=>M(0xd6d4cc,{ro:.5}),vinyl:()=>M(0x2b2622,{ro:.8}),volm:()=>M(0x3a3d43,{ro:.55}),esc:()=>M(0x0b0c0e,{ro:1}),esc2:()=>M(0x131417,{ro:.98}),most:()=>new T.MeshBasicMaterial({color:0xffb45a}),mosv:()=>new T.MeshBasicMaterial({color:0x5ce08a})};
/* cores usadas na versão leve (trânsito) */
const LITE={chr:0xc9ced4,steel:0x9aa0a6,plate:0xa3a8ad,blk:0x101113,rub:0x121212,glass:0x222b34,dark:0x2a2c30,brass:0xc9963a,wood:0x6b4423,ww:0xf2f1ea,pl:0xd6d4cc,vinyl:0x2b2622,rev:0x8a8a8a,ambL:0x8a5a00,ambR:0x8a5a00,flood:0xe0e0dc};
const LUZ={head:0xfff6d8,tail:0xd01818,sinal:0xffb020};
const LMP={head:0xf4f4ee,tail:0x8a0c0c,ambL:0xb86400,ambR:0xb86400,rev:0xd8d8d2,flood:0xf0f0ea,sinal:0x3a2600};
const mc={};const mat=k=>mc[k]||(mc[k]=FIX[k]?FIX[k]():M(+k,{k:11}));
function kit(lite){const acc={},V=new T.Vector3,Q=new T.Matrix4,E=new T.Euler;
 const put=(m,P,N,U)=>{const a=acc[m]||(acc[m]={p:[],n:[],u:[]});for(const v of P)a.p.push(v[0],v[1],v[2]);for(const v of N)a.n.push(v[0],v[1],v[2]);for(const v of U)a.u.push(v[0],v[1])};
 function box(m,w,h,l,x,y,z,o={}){const c=lite?0:Math.min(o.c??.012,w/3,h/3,l/3),X=w/2,Y=h/2,Z=l/2,P=[],N=[],U=[],rot=o.rx||o.ry||o.rz;if(rot)Q.makeRotationFromEuler(E.set(o.rx||0,o.ry||0,o.rz||0));
  const tr=p=>{V.set(p[0],p[1],p[2]);if(rot)V.applyMatrix4(Q);return[V.x+x,V.y+y,V.z+z]},tn=n=>{V.set(n[0],n[1],n[2]).normalize();if(rot)V.applyMatrix4(Q);return[V.x,V.y,V.z]};
  const quad=(a,b,d,e,n)=>{const nn=tn(n),ax=Math.abs(n[0])>.9?0:Math.abs(n[1])>.9?1:2,uv=p=>ax===0?[p[2]*4,p[1]*4]:ax===1?[p[0]*4,p[2]*4]:[p[0]*4,p[1]*4];const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];const cr=(uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2];for(const p of(e?(cr>=0?[a,b,d,a,d,e]:[a,d,b,a,e,d]):(cr>=0?[a,b,d]:[a,d,b]))){P.push(tr(p));N.push(nn);U.push(uv(p))}};
  const x1=X-c,y1=Y-c,z1=Z-c;for(const s of[-1,1]){quad([s*X,-y1,-z1],[s*X,y1,-z1],[s*X,y1,z1],[s*X,-y1,z1],[s,0,0]);quad([-x1,s*Y,-z1],[x1,s*Y,-z1],[x1,s*Y,z1],[-x1,s*Y,z1],[0,s,0]);quad([-x1,-y1,s*Z],[x1,-y1,s*Z],[x1,y1,s*Z],[-x1,y1,s*Z],[0,0,s]);
   if(c>.0045)for(const t of[-1,1]){quad([s*X,t*y1,-z1],[s*X,t*y1,z1],[s*x1,t*Y,z1],[s*x1,t*Y,-z1],[s,t,0]);quad([s*X,-y1,t*z1],[s*X,y1,t*z1],[s*x1,y1,t*Z],[s*x1,-y1,t*Z],[s,0,t]);quad([-x1,s*Y,t*z1],[x1,s*Y,t*z1],[x1,s*y1,t*Z],[-x1,s*y1,t*Z],[0,s,t]);for(const u of[-1,1])quad([s*X,t*y1,u*z1],[s*x1,t*Y,u*z1],[s*x1,t*y1,u*Z],null,[s,t,u])}}
  put(m,P,N,U)}
 function cyl(m,r,L,x,y,z,ax='x',n=10,r2=r){if(lite)n=Math.min(n,6);const g=new T.CylinderGeometry(r2,r,L,n,1).toNonIndexed();if(ax==='x')g.rotateZ(-Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);g.translate(x,y,z);const p=g.attributes.position.array,q=g.attributes.normal.array,P=[],N=[],U=[];for(let i=0;i<p.length;i+=3){P.push([p[i],p[i+1],p[i+2]]);N.push([q[i],q[i+1],q[i+2]]);U.push([p[i]*4+p[i+2]*4,p[i+1]*4])}put(m,P,N,U)}
 function hexa(m,b,t){const P=[],N=[],U=[],ce=[0,1,2].map(i=>[...b,...t].reduce((s,p)=>s+p[i],0)/8);const q=(a,b,c,d)=>{const u=[0,1,2].map(i=>c[i]-a[i]),v=[0,1,2].map(i=>d[i]-b[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n);if(l<1e-6)return;n=n.map(x=>x/l);const out=n[0]*(a[0]-ce[0])+n[1]*(a[1]-ce[1])+n[2]*(a[2]-ce[2])>0;if(!out)n=n.map(x=>-x);for(const p of out?[a,b,c,a,c,d]:[a,c,b,a,d,c]){P.push(p);N.push(n);U.push([p[0]*4+p[2]*4,p[1]*4])}};
  q(b[0],b[1],b[2],b[3]);q(t[0],t[1],t[2],t[3]);for(let i=0;i<4;i++){const k=(i+1)%4;q(b[i],b[k],t[k],t[i])}put(m,P,N,U)}
 const sim=(m,w0,y0,za,zb,w1,y1,zc,zd)=>hexa(m,[[w0,y0,za],[-w0,y0,za],[-w0,y0,zb],[w0,y0,zb]],[[w1,y1,zc],[-w1,y1,zc],[-w1,y1,zd],[w1,y1,zd]]);
 /* tampo com alturas diferentes à frente e atrás */
 const cunha=(m,w0,y0,za,zb,w1,ya,yb,zc,zd)=>hexa(m,[[w0,y0,za],[-w0,y0,za],[-w0,y0,zb],[w0,y0,zb]],[[w1,ya,zc],[-w1,ya,zc],[-w1,yb,zd],[w1,yb,zd]]);
 function grupo(){const G=new T.Group,mats={};for(const k in acc){const a=acc[k],g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.u,2));let mt;if(LMP[k]!=null)mt=mats[k]=k==='sinal'?new T.MeshBasicMaterial({color:0xffb020}):M(LMP[k],{k:12,ro:.15});else mt=mat(k);const m=new T.Mesh(g,mt);m.castShadow=m.receiveShadow=true;m.name=k;G.add(m)}if(K_.J){const j=new T.Mesh(K_.J.leve(),matV());j.castShadow=j.receiveShadow=true;j.name='jantes';G.add(j)}G.userData.lm=mats;if(K_.cabina)G.userData.cabina=K_.cabina;if(K_.rodas)G.userData.rodas=K_.rodas;return G}
 /* uma só malha com cores nos vértices, para o trânsito e para os carros estacionados */
 function leve(){const pos=[],nor=[],col=[],c=new T.Color;let nP=0,nL=0;const go=L=>{for(const k in acc){if((k in LUZ)!==L)continue;const a=acc[k];c.setHex(L?LUZ[k]:LITE[k]??+k);for(const v of a.p)pos.push(v);for(const v of a.n)nor.push(v);const n=a.p.length/3;for(let i=0;i<n;i++)col.push(c.r,c.g,c.b);if(L)nL+=n;else nP+=n}};go(false);go(true);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.addGroup(0,nP,0);g.addGroup(nP,nL,1);if(K_.rodas)g.userData.rodas=K_.rodas;return g}
 const K_={put,box,cyl,hexa,sim,cunha,grupo,leve,lite,acc};return K_}
let mV=null;const matV=()=>mV||(mV=new T.MeshLambertMaterial({vertexColors:true,nyw:6}));
/* luzes: faróis, travões, marcha-atrás e piscas de cada lado */
const luzes=(lm)=>{const E=(k,c,i)=>{if(lm[k]&&lm[k].emissive){lm[k].emissive.setHex(c);lm[k].emissiveIntensity=i}};return(h,b,r,il,ir)=>{E('head',h?0xfff2d8:0,2);E('tail',h||b?0xff1808:0,b?3:.8);E('rev',r?0xffffff:0,1.6);E('ambL',il?0xff8a10:h?0xff8a10:0,il?3:.35);E('ambR',ir?0xff8a10:h?0xff8a10:0,ir?3:.35)}};

/* roda quadrada (não roda, como no jogo): estilo 0 aço com tampão, 1 liga de raios, 2 faixa branca clássica, 3 todo-o-terreno, 4 camião */
const QC=n=>Array.from({length:n},(_,i)=>{const t=(i+.5)/n*Math.PI*2;return[Math.cos(t)*.5,Math.sin(t)*.5]}),QR=QC(24),VEIC_QR=QR,QL=QC(14);
function redondo(K,m,w,D,x,y,z,ch=0,lite){const QR=lite||D<.24?QL:VEIC_QR,put=K.put,P=[],N=[],U=[],n=QR.length,h=w/2,q=D-ch*2,pt=(i,d,X)=>[x+X,y+QR[i%n][1]*d,z+QR[i%n][0]*d],tri=(a,b,c,nn)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]),k=(u[1]*v[2]-u[2]*v[1])*nn[0]+(u[2]*v[0]-u[0]*v[2])*nn[1]+(u[0]*v[1]-u[1]*v[0])*nn[2];for(const e of k>=0?[a,b,c]:[a,c,b]){P.push(e);N.push(nn);U.push([e[2]*4,e[1]*4])}};
 for(let i=0;i<n;i++){const A=QR[i],B=QR[(i+1)%n],L=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nn=[0,-(B[0]-A[0])/L,(B[1]-A[1])/L];const k=h-ch;const a=pt(i,D,-k),b=pt(i+1,D,-k),c=pt(i+1,D,k),d=pt(i,D,k);tri(a,b,c,nn);tri(a,c,d,nn);
  for(const s of lite?[Math.sign(x)||1]:[-1,1]){tri([x+s*h,y,z],pt(i,q,s*h),pt(i+1,q,s*h),[s,0,0]);if(ch){const o=[s*.707,nn[1]*.707,nn[2]*.707],e=pt(i,D,s*k),f=pt(i+1,D,s*k),g=pt(i+1,q,s*h),j=pt(i,q,s*h);tri(e,f,g,o);tri(e,g,j,o)}}}
 K.put(m,P,N,U)}
function jante(K,s,F,R,z,est,rim){const D=R*2,box=(m,w,h,l,x,y,zz,o)=>h===l&&h>D*.10&&!(o&&o.rx)?redondo(K,m,w,h,x,y,zz,Math.min(.012,w*.3)):K.box(m,w,h,l,x,y,zz,o);
 if(est===2){box('ww',.012,D*.74,D*.74,F,R,z,{c:0});box('rub',.016,D*.64,D*.64,F,R,z,{c:0})}
 const q=D*(est===3?.56:.66);box(rim,.02,q,q,F+s*.002,R,z,{c:.004});
 if(est===1){box('blk',.022,q*.88,q*.88,F+s*.004,R,z,{c:0});for(let i=0;i<5;i++){const a=i*Math.PI*2/5;box(rim,.03,q*.46,q*.13,F+s*.008,R+Math.cos(a)*q*.23,z+Math.sin(a)*q*.23,{rx:a,c:.004})}box(rim,.045,q*.24,q*.24,F+s*.012,R,z,{c:.01});box('chr',.05,q*.11,q*.11,F+s*.014,R,z,{c:.006})}
 else if(est===2){box('chr',.04,q*.72,q*.72,F+s*.01,R,z,{c:.012});box('chr',.07,q*.38,q*.38,F+s*.016,R,z,{c:.018});for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;box('dark',.046,q*.09,q*.09,F+s*.012,R+Math.cos(a)*q*.27,z+Math.sin(a)*q*.27,{c:0})}}
 else if(est===4||est===5){box('steel',.022,q*.98,q*.98,F+s*.004,R,z,{c:.004});box('blk',.026,q*.86,q*.86,F+s*.006,R,z,{c:0});box('dark',.03,q*.72,q*.72,F+s*.01,R,z);box('chr',.06,q*.34,q*.34,F+s*.025,R,z,{c:.015});box('chr',.075,q*.18,q*.18,F+s*.03,R,z,{c:.012});for(let i=0;i<8;i++){const a=i*Math.PI/4;box('steel',.045,q*.09,q*.09,F+s*.016,R+Math.cos(a)*q*.27,z+Math.sin(a)*q*.27,{c:0})}}
 else{box('blk',.022,q*.86,q*.86,F+s*.004,R,z,{c:0});for(let i=0;i<8;i++){const a=i*Math.PI/4;box(rim,.026,q*.15,q*.11,F+s*.006,R+Math.cos(a)*q*.33,z+Math.sin(a)*q*.33,{rx:-a,c:0})}box(est===3?'steel':'chr',.04,q*.42,q*.42,F+s*.012,R,z,{c:.012});box('chr',.055,q*.22,q*.22,F+s*.018,R,z,{c:.01})}}
/* o pneu e a jante ficam numa malha à parte ("jantes"), escondida quando a roda está a girar */
function roda(K,s,x,z,R,w,est,rim){rim=String(rim);(K.rodas||(K.rodas=[])).push({s,x,z,R,w,est,rim});const F=x+s*w/2,D=R*2;
 if(K.lite){redondo(K,'rub',w,D,x,R,z,0,1);if(est===2)redondo(K,'ww',.008,D*.66,F,R,z,0,1);redondo(K,rim,.012,D*(est===2?.44:.56),F,R,z,0,1);return}
 const J=K.J||(K.J=kit(false));redondo(J,'rub',w,D,x,R,z,.03);jante(J,s,F,R,z,est,rim)}
/* jante solta (raio .36, virada para +x, branca para ser pintada) e a mesma já desfocada */
/* jante a girar: vê a jante verdadeira ponto a ponto e arrasta-a à volta do eixo. Aro, raios, furos e tampão ficam com a espessura, o relevo e a cor de cada modelo */
function janteGiro(g0){const p=g0.attributes.position.array,c=g0.attributes.color.array,nt=p.length/9,TR=[];
 for(let t=0;t<nt;t++){const i=t*9,ay=p[i+1],az=p[i+2],by=p[i+4],bz=p[i+5],cy=p[i+7],cz=p[i+8],d=(by-ay)*(cz-az)-(cy-ay)*(bz-az);if(Math.abs(d)<1e-9)continue;TR.push([ay,az,by,bz,cy,cz,1/d,p[i],p[i+3],p[i+6],c[i],c[i+1],c[i+2],Math.min(ay,by,cy),Math.max(ay,by,cy),Math.min(az,bz,cz),Math.max(az,bz,cz)])}
 const ve=(y,z)=>{let X=-9,T_=null;for(const t of TR){if(y<t[13]||y>t[14]||z<t[15]||z>t[16])continue;const u=((y-t[0])*(t[5]-t[1])-(t[4]-t[0])*(z-t[1]))*t[6],v=((t[2]-t[0])*(z-t[1])-(y-t[0])*(t[3]-t[1]))*t[6];if(u<-1e-4||v<-1e-4||u+v>1.0001)continue;const x=t[7]*(1-u-v)+t[8]*u+t[9]*v;if(x>X){X=x;T_=t}}return T_&&[X,T_[10],T_[11],T_[12]]};
 const NA=80,SG=40,RG=26;let rm=0;for(let r=.02;r<.36;r+=.004){let n=0;for(let a=0;a<24;a++)if(ve(Math.cos(a*Math.PI/12+.03)*r,Math.sin(a*Math.PI/12+.03)*r))n++;if(n>=18)rm=r}rm+=.002;
 const an=[];for(let k=0;k<RG;k++){const r=(k+.5)/RG*rm,S=[],m=[0,0,0,0];let n=0;for(let a=0;a<NA;a++){const q=a/NA*Math.PI*2+.01,h=ve(Math.cos(q)*r,Math.sin(q)*r);S.push(h);if(h){n++;for(let j=0;j<4;j++)m[j]+=h[j]}}for(let j=0;j<4;j++)m[j]/=n||1;
  /* rasto: média da volta toda, com uma sombra leve dos raios dessa jante */
  const C=[];for(let a=0;a<SG;a++){const o=[0,0,0];let w=0;for(let d=-3;d<=3;d++){const h=S[(a*2+1+d+NA)%NA]||m,f=4-Math.abs(d);w+=f;for(let j=0;j<3;j++)o[j]+=h[j+1]*f}C.push(o.map((v,j)=>m[j+1]+(v/w-m[j+1])*.38))}an.push({x:m[0],C})}
 const P=[],N=[],K=[],X=k=>k<=0?an[0].x:k>=RG?an[RG-1].x:(an[k-1].x+an[k].x)/2;
 for(let k=0;k<RG;k++){const r0=k/RG*rm,r1=(k+1)/RG*rm,x0=X(k),x1=X(k+1),dl=Math.max(-1.2,Math.min(1.2,(x0-x1)/(r1-r0))),q=Math.hypot(1,dl);for(let a=0;a<SG;a++){const A=a/SG*Math.PI*2,B=(a+1)/SG*Math.PI*2,V=(r,x,t)=>[x,Math.cos(t)*r,Math.sin(t)*r],v=[V(r0,x0,A),V(r1,x1,A),V(r1,x1,B),V(r0,x0,B)],nn=t=>[1/q,Math.cos(t)*dl/q,Math.sin(t)*dl/q],tn=[A,A,B,B];for(const i of k?[0,1,2,0,2,3]:[0,1,2]){P.push(...v[i]);N.push(...nn(tn[i]));K.push(...an[k].C[a])}}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));return g}
const JG={};function janteGeo(est,blur){const k=est+(blur?'b':'');if(JG[k])return JG[k];const K=kit(false),W='16777215',R=.36,q=R*2*(est===3?.56:.66),esc=est>=4;
 if(!blur)jante(K,1,0,R,0,est,W);
 else return JG[k]=janteGiro(janteGeo(est,false))
 const g=K.leve();g.translate(0,-R,0);return JG[k]=g}

/* ===== desenho de cada modelo ===== hd/rd: queda do capô e da mala; fr/rr: inclinação dos vidros; pz: pilares (0=trás 1=frente); lat: portas */
const EST={
 sedan:{hd:.09,rd:.04,fr:.62,rr:.55,pz:[.47],por:4,rod:0,bump:0x9a9a9a},
 euro:{hd:.10,rd:.03,fr:.60,rr:.52,pz:[.47],por:4,rod:1,bump:0x1c1d20},
 merc:{hd:.07,rd:.05,fr:.60,rr:.60,pz:[.45],por:4,rod:1,bump:0x9a9a9a,crom:1},
 vette:{hd:.17,rd:-.02,fr:.62,rr:.75,pz:[],por:2,rod:1,bump:null},
 insight:{hd:.14,rd:-.08,fr:.60,rr:.85,pz:[.22],por:2,rod:1,bump:null},
 coupe:{hd:.10,rd:.04,fr:.62,rr:.62,pz:[.30],por:2,rod:1,bump:0x9a9a9a},
 wagon:{hd:.09,rd:0,fr:.60,rr:.18,pz:[.30,.64],por:4,rod:0,bump:0x9a9a9a,car:1},
 pickup:{hd:.05,rd:0,fr:.36,rr:.06,pz:[],por:2,rod:3,bump:'chr',alto:1,cx:1},
 jeep:{hd:.04,rd:0,fr:.16,rr:.04,pz:[.36,.68],por:4,rod:3,bump:0x2a2c30,alto:1,car:1},
 sports:{hd:.16,rd:-.02,fr:.66,rr:.80,pz:[],por:2,rod:1,bump:null},
 limo:{hd:.09,rd:.04,fr:.62,rr:.5,pz:[.24,.46,.74],por:4,rod:0,bump:0x9a9a9a,crom:1},
 muscle:{hd:.06,rd:.06,fr:.50,rr:.62,pz:[],por:2,rod:1,bump:'chr'},
 wagon70:{hd:.05,rd:0,fr:.52,rr:.22,pz:[.30,.62],por:4,rod:2,bump:'chr',car:1,crom:1},
 boxy80:{hd:.05,rd:.04,fr:.42,rr:.36,pz:[.46],por:4,rod:0,bump:'chr',crom:1},
 minivan:{hd:.16,rd:0,fr:.72,rr:.12,pz:[.28,.62],por:4,rod:0,bump:0x6a6d72,car:1},
 suv90:{hd:.05,rd:0,fr:.34,rr:.12,pz:[.30,.64],por:4,rod:3,bump:'chr',alto:1,car:1},
 compact90:{hd:.12,rd:.02,fr:.58,rr:.55,pz:[.44],por:4,rod:0,bump:null},
 suvG:{hd:.05,rd:0,fr:.40,rr:.10,pz:[.34,.645],por:4,rod:0,bump:'steel',alto:1,car:1,reto:1}};
const DEF=EST.sedan;
/* faróis redondos com aro cromado / retangulares */
const FRENTE={
 euro(K,h){const{box,cyl,lite}=K,{hy,f,D}=h;for(const s of[-1,1]){box('glass',.62,.19,.03,s*.60,hy,f-.004);for(const x of[.46,.71]){cyl('chr',.088,.03,s*x,hy,f+.008,'z',12);cyl('head',.070,.03,s*x,hy,f+.016,'z',12)}box(s>0?'ambL':'ambR',.09,.17,.05,s*.875,hy,f-.02);
   box('0xd4d8dc',.25,.27,.05,s*.145,hy-.015,f+.008,{c:.03});box('blk',.185,.205,.03,s*.145,hy-.015,f+.026);if(!lite)for(let i=-3;i<=3;i++)box('0x9aa0a6',.007,.195,.012,s*.145+i*.025,hy-.015,f+.040,{c:0})}
  box('blk',1.1,.10,.03,0,D.by-.19,f+.115);for(const s of[-1,1])cyl(lite?'blk':'flood',.05,.02,s*.68,D.by-.19,f+.12,'z',10);if(!lite)cyl('chr',.035,.012,0,hy+.16,f-.01,'z',10)},
 merc(K,h){const{box,lite}=K,{hy,f,D,yF}=h;box('chr',.52,.30,.06,0,hy,f+.008,{c:.02});box('blk',.45,.235,.03,0,hy-.005,f+.032);if(!lite){for(let i=-3;i<=3;i++)box('chr',.45,.007,.012,0,hy-.005+i*.031,f+.047,{c:0});box('chr',.02,.235,.014,0,hy,f+.05,{c:0})}box('chr',.03,.11,.03,0,yF+.06,h.D.L/2-.12,{c:.008});if(!lite)K.cyl('chr',.055,.012,0,yF+.14,h.D.L/2-.12,'z',12);
  for(const s of[-1,1]){box('chr',.50,.225,.03,s*.56,hy+.01,f,{c:.015});box('head',.26,.18,.03,s*.62,hy+.01,f+.012,{c:.02});box('head',.15,.18,.03,s*.40,hy+.01,f+.012,{c:.02});box(s>0?'ambL':'ambR',.11,.18,.07,s*.86,hy+.01,f-.015)}box('blk',1.1,.08,.03,0,D.by-.2,f+.115)},
 vette(K,h){const{box,cyl,lite}=K,{f,D,top}=h;for(const s of[-1,1]){box('flood',.34,.075,.04,s*.66,D.by-.03,f-.01,{c:.012});box('head',.20,.06,.03,s*.62,D.by-.03,f+.004);box(s>0?'ambL':'ambR',.10,.06,.05,s*.80,D.by-.03,f-.008);
   if(!lite){box('blk',.46,.006,.008,s*.60,h.yH(D.L/2-.24)+.006,D.L/2-.24,{c:0});box('blk',.46,.006,.008,s*.60,h.yH(D.L/2-.60)+.006,D.L/2-.60,{c:0});for(const k of[-1,1])box('blk',.008,.006,.36,s*.60+k*.23,h.yH(D.L/2-.42)+.006,D.L/2-.42,{c:0,rx:h.ih})}box('blk',.035,.15,.50,s*(D.W/2+.002),D.by-.02,h.arcoF-.36,{c:.01})}
  box('blk',1.06,.10,.05,0,D.by-.18,f+.02)},
 sports(K,h){const{box}=K,{f,D}=h;for(const s of[-1,1]){box('blk',.44,.12,.03,s*.62,D.by+.03,f-.004);box('head',.36,.07,.03,s*.62,D.by+.035,f+.008,{c:.012});box(s>0?'ambL':'ambR',.14,.05,.03,s*.62,D.by-.09,f+.006)}box('blk',1.2,.11,.04,0,D.by-.17,f+.01);if(!K.lite)for(let i=0;i<5;i++)box('blk',D.W-.72,.014,.05,0,h.yH(D.L/2-.85-i*.12)+.007,D.L/2-.85-i*.12,{c:.003})},
 insight(K,h){const{box}=K,{f,D,hy}=h;for(const s of[-1,1]){box('flood',.40,.13,.04,s*.55,hy,f-.006,{c:.02});box('head',.22,.10,.03,s*.50,hy,f+.012,{c:.02});box(s>0?'ambL':'ambR',.09,.11,.05,s*.72,hy,f-.006)}box('blk',.5,.045,.03,0,hy+.01,f+.004);box('blk',.9,.09,.03,0,D.by-.16,f+.004)},
 muscle(K,h){const{box,cyl,lite}=K,{f,hy}=h;box('blk',1.70,.25,.04,0,hy-.02,f+.002);box('chr',1.74,.018,.05,0,hy+.112,f+.004);box('chr',1.74,.018,.05,0,hy-.152,f+.004);if(!lite)for(let i=-2;i<=2;i++)box('dark',.92,.012,.03,0,hy-.02+i*.042,f+.018,{c:0});for(const s of[-1,1])for(const x of lite?[.68]:[.575,.76]){cyl('chr',lite?.11:.092,.03,s*x,hy-.02,f+.022,'z',12);cyl('head',lite?.09:.075,.03,s*x,hy-.02,f+.032,'z',12)}for(const s of[-1,1])box(s>0?'ambL':'ambR',.16,.06,.03,s*.66,h.D.by-.21,f+.125)},
 quad(K,h){/* wagon70: grelha cromada e faróis duplos */const{box,cyl,lite}=K,{f,hy}=h;box('chr',1.0,.25,.04,0,hy-.03,f+.004,{c:.015});box('blk',.92,.18,.03,0,hy-.03,f+.018);if(!lite){for(let i=-2;i<=2;i++)box('chr',.92,.009,.02,0,hy-.03+i*.034,f+.03,{c:0});for(let i=-4;i<=4;i++)box('chr',.009,.18,.02,i*.1,hy-.03,f+.03,{c:0})}for(const s of[-1,1]){box('chr',.42,.22,.03,s*.735,hy-.03,f+.002,{c:.015});for(const x of[.635,.835]){cyl('blk',.092,.02,s*x,hy-.03,f+.014,'z',12);cyl('head',.078,.03,s*x,hy-.03,f+.022,'z',12)}box(s>0?'ambL':'ambR',.24,.05,.03,s*.70,h.D.by-.21,f+.13)}},
 boxy80(K,h){const{box,lite}=K,{f,hy}=h;box('chr',.84,.30,.05,0,hy-.02,f+.008,{c:.02});box('blk',.76,.23,.03,0,hy-.02,f+.026);if(!lite)for(let i=-7;i<=7;i++)box('chr',.012,.23,.02,i*.048,hy-.02,f+.04,{c:0});for(const s of[-1,1]){box('chr',.34,.29,.03,s*.62,hy-.02,f+.004,{c:.012});for(const d of[.052,-.092])box('head',.28,.105,.03,s*.62,hy+d,f+.016,{c:.015});box(s>0?'ambL':'ambR',.13,.27,.07,s*.87,hy-.02,f-.015,{c:.012})}},
 minivan(K,h){const{box}=K,{f,D,hy}=h;box('chr',.80,.27,.04,0,hy-.09,f+.002,{c:.02});box('blk',.74,.21,.03,0,hy-.09,f+.018);box('chr',.74,.035,.03,0,hy-.09,f+.034,{c:0});box('chr',.035,.21,.03,0,hy-.09,f+.034,{c:0});if(!K.lite)for(let i=0;i<3;i++)box('chr',.70,.008,.014,0,hy-.15+i*.032,f+.02,{c:0});for(const s of[-1,1]){box('flood',.42,.17,.04,s*.60,hy-.10,f-.002,{c:.025});box('head',.24,.13,.03,s*.56,hy-.10,f+.012,{c:.02});box(s>0?'ambL':'ambR',.11,.16,.07,s*.88,hy-.10,f-.018)}box('blk',1.2,.09,.03,0,D.by-.36,f+.10)},
 jipe(K,h){const{box,cyl,lite}=K,{f,hy}=h;box('blk',.95,.33,.03,0,hy,f+.004);if(!lite)for(let i=-4;i<=4;i++)box(h.cor,.045,.33,.03,i*.11,hy,f+.014,{c:.006});for(const s of[-1,1]){cyl('chr',.135,.03,s*.70,hy+.02,f+.006,'z',14);cyl('head',.112,.03,s*.70,hy+.02,f+.018,'z',14);box(s>0?'ambL':'ambR',.17,.06,.03,s*.70,hy-.17,f+.008)}},
 pick(K,h){const{box,lite}=K,{f,hy}=h;box('chr',1.0,.31,.05,0,hy,f+.006,{c:.02});box('blk',.90,.22,.03,0,hy,f+.024);box('chr',.90,.045,.03,0,hy,f+.032,{c:.008});if(!lite)for(let i=-1;i<=1;i+=2)for(let k=0;k<2;k++)box('dark',.90,.010,.02,0,hy+i*(.05+k*.03),f+.036,{c:0});for(const s of[-1,1]){box('chr',.38,.25,.03,s*.70,hy+.01,f+.004,{c:.015});box('head',.31,.17,.03,s*.70,hy+.03,f+.016,{c:.02});box(s>0?'ambL':'ambR',.31,.045,.03,s*.70,hy-.085,f+.016)}},
 grande(K,h){/* SUV americano de serviço */const{box,lite}=K,{f,hy}=h;box('steel',1.04,.34,.05,0,hy,f+.006,{c:.02});box('blk',.94,.25,.03,0,hy,f+.024);if(!lite){for(let i=-3;i<=3;i++)box('dark',.94,.012,.02,0,hy+i*.032,f+.036,{c:0});}box('steel',.94,.04,.03,0,hy,f+.034,{c:.008});for(const s of[-1,1]){box('steel',.44,.34,.03,s*.77,hy,f+.004,{c:.015});box('head',.36,.17,.03,s*.76,hy+.065,f+.018,{c:.02});box(s>0?'ambL':'ambR',.36,.09,.03,s*.76,hy-.095,f+.018,{c:.01})}},
 /* Honda/Acura: faixa preta a toda a largura, faróis finos atrás e tomada de ar baixa */
 fita(K,h){const{box,lite}=K,{f,hy,D}=h,w=D.W/2;box('blk',D.W-.34,.15,.04,0,hy+.01,f-.002,{c:.015});for(const s of[-1,1]){box('head',.40,.085,.03,s*(w-.42),hy+.01,f+.018,{c:.02});box(s>0?'ambL':'ambR',.10,.11,.10,s*(w-.135),hy+.01,f-.03,{c:.02});if(!lite)box('blk',.012,.10,.02,s*(w-.62),hy+.01,f+.03,{c:0});box('flood',.16,.07,.03,s*(w-.45),D.by-.20,f+.012,{c:.02})}box('chr',.10,.075,.02,0,hy+.015,f+.024,{c:.02});box('blk',.72,.13,.05,0,D.by-.20,f+.004,{c:.02});if(!lite)for(let i=-2;i<=2;i++)box('dark',.70,.008,.02,0,D.by-.20+i*.026,f+.03,{c:0})},
 /* Volvo: grelha preta com risca cruzada, faróis quadrados com escovas e piscas grandes */
 sueco(K,h){const{box,lite}=K,{f,hy,D}=h,w=D.W/2;box('chr',.66,.27,.04,0,hy,f+.004,{c:.012});box('blk',.60,.22,.03,0,hy,f+.020);if(!lite)for(let i=-6;i<=6;i++)box('dark',.010,.21,.02,i*.044,hy,f+.032,{c:0});box('chr',.030,.64,.025,0,hy,f+.040,{c:0,rz:1.225});box('0x1d3f8f',.085,.055,.03,0,hy,f+.052,{c:.012});for(const s of[-1,1]){box('chr',.37,.25,.03,s*(w-.45),hy,f+.002,{c:.012});box('head',.32,.205,.03,s*(w-.45),hy,f+.014,{c:.012});if(!lite)box('blk',.24,.014,.02,s*(w-.45),hy-.03,f+.034,{c:0,rz:s*.25});box(s>0?'ambL':'ambR',.13,.25,.10,s*(w-.15),hy,f-.026,{c:.012})}box('blk',1.0,.08,.03,0,D.by-.2,f+.115)},
 /* Toyota/Nissan: nariz da cor do carro, faróis ovais e uma ranhura fina */
 oval(K,h){const{box,cyl,lite}=K,{f,hy,D}=h,w=D.W/2;for(const s of[-1,1]){box('flood',.30,.135,.05,s*(w-.42),hy,f-.008,{c:.05});cyl('chr',.062,.03,s*(w-.36),hy,f+.012,'z',12);cyl('head',.050,.03,s*(w-.36),hy,f+.020,'z',12);cyl('head',.040,.03,s*(w-.48),hy,f+.016,'z',12);box(s>0?'ambL':'ambR',.13,.12,.10,s*(w-.18),hy,f-.040,{c:.04});cyl('flood',.045,.03,s*(w-.46),D.by-.19,f+.016,'z',10)}box('blk',.46,.040,.03,0,hy+.055,f+.004,{c:.012});cyl('chr',.045,.02,0,hy+.0,f+.012,'z',12);if(!lite)cyl('blk',.030,.02,0,hy+.0,f+.018,'z',10);box('blk',.80,.105,.04,0,D.by-.19,f+.004,{c:.03});box('chr',.78,.010,.02,0,D.by-.19,f+.026,{c:0})},
 /* Chevrolet/GMC grande: barra da cor do carro a meio e faróis em dois andares */
 tahoe(K,h){const{box,lite}=K,{f,hy,D}=h,w=D.W/2;box('chr',1.74,.40,.04,0,hy,f+.002,{c:.015});for(const y of[.098,-.098]){box('blk',1.00,.135,.03,0,hy+y,f+.018);if(!lite)for(let i=-1;i<=1;i++)box('dark',.98,.010,.02,0,hy+y+i*.036,f+.034,{c:0});}box(h.cor,1.02,.060,.03,0,hy,f+.030,{c:.01});box('0xc9a34a',.20,.055,.03,0,hy,f+.046,{c:.012});for(const s of[-1,1]){for(const y of[.095,-.045])box('head',.27,.115,.03,s*(w-.36),hy+y,f+.020,{c:.012});box(s>0?'ambL':'ambR',.27,.055,.03,s*(w-.36),hy-.150,f+.020);box(s>0?'ambL':'ambR',.09,.36,.10,s*(w-.11),hy,f-.030,{c:.015})}},
 /* Lincoln: grelha alta em cascata e faróis escondidos */
 lincoln(K,h){const{box,lite}=K,{f,hy,D,yF}=h,w=D.W/2;box('chr',.62,.34,.07,0,hy-.01,f+.014,{c:.02});box('blk',.54,.28,.03,0,hy-.015,f+.040);const n=lite?6:13;for(let i=0;i<n;i++)box('chr',lite?.022:.014,.28,.02,-.25+.5*i/(n-1),hy-.015,f+.054,{c:0});box('chr',.025,.12,.04,0,yF+.05,h.D.L/2-.10,{c:.008});for(const s of[-1,1]){box('chr',.50,.225,.03,s*(w-.42),hy,f+.002,{c:.012});box(h.cor,.46,.185,.03,s*(w-.42),hy,f+.014,{c:.01});box('chr',.44,.016,.02,s*(w-.42),hy,f+.032,{c:0});box('head',.40,.045,.03,s*(w-.42),hy-.125,f+.016,{c:.01});box(s>0?'ambL':'ambR',.12,.23,.10,s*(w-.11),hy,f-.028,{c:.012})}},
 simples(K,h){const{box,lite}=K,{f,hy,D}=h;const w=D.W*.36;box('blk',w,.14,.03,0,hy,f+.004);box('chr',w+.04,.018,.04,0,hy+.08,f+.004);if(!lite)for(let i=0;i<4;i++)box('chr',w,.008,.014,0,hy-.05+i*.033,f+.02,{c:0});for(const s of[-1,1]){const x=D.W/2-.40;box('flood',.42,.16,.04,s*x,hy,f-.002,{c:.02});box('head',.27,.125,.03,s*(x-.05),hy,f+.012,{c:.018});box(s>0?'ambL':'ambR',.12,.155,.08,s*(D.W/2-.125),hy,f-.02,{c:.015})}box('blk',D.W*.6,.07,.03,0,D.by-.2,f+.115)}};
const FR_DE={euro:'euro',merc:'merc',limo:'lincoln',coupe:'fita',wagon:'sueco',compact90:'oval',vette:'vette',sports:'sports',insight:'insight',muscle:'muscle',wagon70:'quad',boxy80:'boxy80',minivan:'minivan',jeep:'jipe',pickup:'pick',suv90:'tahoe',suvG:'grande'};

/* ===== traseiras: cada modelo tem os seus farolins ===== */
const TRAS={
 /* Crown Victoria: blocos altos nos cantos, faixa vermelha refletora de um lado ao outro e friso cromado */
 sedan(K,{W2,b,ty,det,A}){const{box}=K;box('0x5a0c0e',W2*2-.92,.075,.03,0,ty+.055,b+.002,{c:.006});if(det)box('chr',W2*2-.10,.014,.03,0,ty+.128,b);for(const s of[-1,1]){box('blk',.45,.245,.03,s*(W2-.235),ty,b+.006,{c:.012});box('tail',.27,.215,.05,s*(W2-.155),ty,b,{c:.018});box(A(s),.13,.10,.05,s*(W2-.365),ty+.057,b,{c:.012});box('rev',.13,.10,.05,s*(W2-.365),ty-.057,b,{c:.012});if(det)for(let i=-1;i<=1;i++)box('0x5a0c0e',.27,.008,.012,s*(W2-.155),ty+i*.05,b-.027,{c:0})}},
 /* BMW: farolim em L, âmbar em cima, branco para dentro, juntas pretas e valência escura com dois escapes */
 euro(K,{D,W2,b,ty,y0,det,A}){const{box,cyl}=K;for(const s of[-1,1]){box('blk',.62,.215,.025,s*(W2-.325),ty,b+.006,{c:.01});box('tail',.30,.125,.05,s*(W2-.165),ty-.036,b,{c:.016});box(A(s),.30,.060,.05,s*(W2-.165),ty+.064,b,{c:.012});box('tail',.25,.060,.05,s*(W2-.475),ty-.066,b,{c:.012});box('rev',.25,.050,.05,s*(W2-.475),ty-.004,b,{c:.010});box('tail',.25,.060,.05,s*(W2-.475),ty+.064,b,{c:.012})}
  box('0x141517',W2*2-.35,.10,.05,0,y0+.05,b-.015,{c:.012});if(det){cyl('chr',.040,.012,0,ty+.10,b-.004,'z',14);cyl('0x20242c',.032,.016,0,ty+.10,b-.005,'z',12);for(const x of[.44,.53])cyl('chr',.030,.14,x,y0-.01,b-.02,'z',10);box('blk',.42,.02,.02,0,ty+.02,b-.004)}},
 /* Mercedes: faixas caneladas largas e régua cromada por cima da matrícula */
 merc(K,{b,ty,W2,det,A}){const{box}=K;for(const s of[-1,1]){box('tail',.44,.12,.05,s*(W2-.25),ty-.04,b,{c:.018});box(A(s),.44,.075,.05,s*(W2-.25),ty+.062,b,{c:.014});box('rev',.20,.12,.045,s*(W2-.58),ty-.04,b,{c:.012});box('tail',.20,.075,.045,s*(W2-.58),ty+.062,b,{c:.012});if(det)for(let i=-2;i<=2;i++)box('dark',.66,.008,.010,s*(W2-.35),ty+i*.040,b-.027,{c:0})}box('chr',.62,.035,.035,0,ty+.09,b,{c:.008});if(det){box('chr',.012,.07,.012,0,ty+.165,b+.02,{c:0})}},
 /* limusina: barra de luz inteira com moldura cromada e cantos verticais */
 limo(K,{b,ty,W2,det,A}){const{box}=K;box('chr',W2*2-.10,.155,.03,0,ty+.01,b+.004,{c:.01});box('tail',W2*2-.62,.10,.05,0,ty+.01,b,{c:.012});for(const s of[-1,1]){box('chr',.22,.29,.035,s*(W2-.13),ty-.01,b+.004,{c:.01});box('tail',.16,.15,.05,s*(W2-.13),ty+.045,b,{c:.014});box(A(s),.16,.085,.05,s*(W2-.13),ty-.085,b,{c:.01});if(det)for(const x of[.22,.44])box('chr',.012,.10,.014,s*x,ty+.01,b-.026,{c:0})}box('rev',.20,.07,.04,0,ty-.115,b)},
 /* Chevrolet Caprice dos anos 80: três quadrados de cada lado com aro cromado */
 boxy80(K,{b,ty,W2,det,A}){const{box}=K;box('blk',W2*2-.12,.215,.02,0,ty-.005,b+.008);box('chr',W2*2-.08,.018,.035,0,ty+.112,b);box('chr',W2*2-.08,.018,.035,0,ty-.122,b);for(const s of[-1,1]){const q=[['tail',.155],['rev',.355],['tail',.555]];for(const[c,x]of q){box('chr',.178,.182,.03,s*(W2-x),ty-.005,b+.001,{c:.01});box(c,.146,.150,.05,s*(W2-x),ty-.005,b-.002,{c:.014});if(det)box('chr',.146,.010,.010,s*(W2-x),ty-.005,b-.030,{c:0})}box(A(s),.045,.15,.07,s*(W2-.035),ty-.005,b+.014,{c:.01})}},
 /* compacto japonês: farolins pequenos e altos a dar a volta ao canto, matrícula no meio de uma régua */
 compact90(K,{b,ty,W2,C,det,A}){const{box}=K;for(const s of[-1,1]){box('tail',.30,.10,.05,s*(W2-.17),ty+.045,b,{c:.022});box(A(s),.17,.065,.06,s*(W2-.10),ty-.045,b+.006,{c:.016});box('rev',.12,.065,.05,s*(W2-.255),ty-.045,b,{c:.014})}box('0x7a1416',W2*2-.72,.030,.03,0,ty+.080,b,{c:.006});box('0x1a1b1e',W2*2-.5,.055,.05,0,ty-.36,b-.015,{c:.012});if(det)box(C,W2*2-.5,.03,.12,0,ty+.155,b+.05,{c:.012})},
 /* coupé americano: barra fumada de um lado ao outro com as luzes por trás */
 coupe(K,{b,ty,W2,det,A}){const{box}=K;box('blk',W2*2-.10,.175,.035,0,ty,b+.004,{c:.014});for(const s of[-1,1]){box('tail',.54,.115,.045,s*(W2-.36),ty,b-.002,{c:.014});box(A(s),.09,.115,.07,s*(W2-.065),ty,b+.012,{c:.012});if(det)for(let i=0;i<5;i++)box('blk',.012,.115,.012,s*(W2-.16-i*.095),ty,b-.026,{c:0})}box('rev',.30,.045,.04,0,ty-.035,b-.002);box('0x7a1416',.30,.045,.04,0,ty+.035,b-.002)},
 /* desportivo: grelha preta de lâminas com as luzes escondidas atrás e difusor */
 sports(K,{b,ty,W2,y0,det,A}){const{box,cyl}=K;box('blk',W2*2-.20,.19,.03,0,ty,b+.006,{c:.01});for(const s of[-1,1]){box('tail',.42,.13,.03,s*(W2-.35),ty,b-.002,{c:.01});box(A(s),.13,.13,.03,s*(W2-.65),ty,b-.002,{c:.01})}for(let i=-2;i<=2;i++)box('0x0c0c0e',W2*2-.20,.016,.03,0,ty+i*.040,b-.014,{c:0});box('0x101113',W2*2-.5,.12,.07,0,y0+.05,b-.01,{c:.012});if(det){for(let i=-2;i<=2;i++)box('dark',.015,.12,.05,i*.22,y0+.05,b-.05,{c:0});for(const x of[-.30,-.20,.20,.30])cyl('chr',.040,.10,x,y0+.02,b-.03,'z',12)}},
 /* carrinha dos anos 70: farolins ao alto metidos no cromado e painel de madeira na porta */
 wagon70(K,{b,ty,W2,det,A}){const{box}=K;box('wood',W2*2-.46,.20,.02,0,ty-.02,b+.004);box('chr',W2*2-.42,.016,.03,0,ty+.088,b);box('chr',W2*2-.42,.016,.03,0,ty-.128,b);for(const s of[-1,1]){box('chr',.17,.36,.035,s*(W2-.105),ty-.02,b+.002,{c:.012});box('tail',.12,.20,.05,s*(W2-.105),ty+.045,b,{c:.014});box('rev',.12,.055,.05,s*(W2-.105),ty-.090,b);box(A(s),.12,.050,.05,s*(W2-.105),ty-.150,b);if(det)box('chr',.12,.008,.010,s*(W2-.105),ty+.045,b-.027,{c:0})}if(det)box('chr',.24,.03,.03,0,ty+.05,b-.006,{c:.008})},
 /* carrinha familiar: coluna alta que sobe pelo canto */
 wagon(K,{b,top,W2,det,A}){const{box}=K,y=top-.20;for(const s of[-1,1]){box('blk',.19,.42,.02,s*(W2-.105),y,b+.006);box(A(s),.16,.085,.05,s*(W2-.105),y+.155,b,{c:.012});box('tail',.16,.185,.05,s*(W2-.105),y+.010,b,{c:.014});box('rev',.16,.085,.05,s*(W2-.105),y-.135,b,{c:.012})}box('chr',.70,.030,.03,0,y+.06,b,{c:.008});if(det)box('blk',.30,.035,.02,0,y+.02,b-.004)},
 /* monovolume: farolins largos em baixo do vidro e régua da cor do para-choques */
 minivan(K,{b,top,W2,det,A}){const{box}=K,y=top-.13;for(const s of[-1,1]){box('tail',.24,.23,.05,s*(W2-.14),y,b,{c:.030});box(A(s),.10,.105,.055,s*(W2-.315),y+.060,b+.002,{c:.018});box('rev',.10,.105,.055,s*(W2-.315),y-.060,b+.002,{c:.018})}box('0x6a6d72',W2*2-.92,.085,.03,0,y+.035,b,{c:.010});if(det)box('blk',.26,.035,.03,0,y+.035,b-.010)},
 /* pick-up: farolins ao alto com aro cromado, portão estampado e puxador */
 pickup(K,{b,top,W2,C,det,A}){const{box}=K,y=top-.20;for(const s of[-1,1]){box('chr',.175,.40,.025,s*(W2-.105),y,b+.002,{c:.010});box('tail',.135,.165,.05,s*(W2-.105),y+.095,b,{c:.012});box('rev',.135,.070,.05,s*(W2-.105),y-.030,b,{c:.010});box('tail',.135,.100,.05,s*(W2-.105),y-.125,b,{c:.012});box(A(s),.040,.165,.055,s*(W2-.025),y+.095,b+.004)}box(C,W2*2-.62,.20,.025,0,y+.02,b-.004,{c:.012});if(det)for(const s of[-1,1])box('blk',.010,.42,.010,s*(W2-.215),y-.01,b-.001,{c:0})},
 /* jipe: farolins quadrados pequenos por fora da carroçaria */
 jeep(K,{b,top,W2,det,A}){const{box}=K,y=top-.36;for(const s of[-1,1]){box('blk',.19,.29,.06,s*(W2-.13),y,b-.010,{c:.012});box('tail',.145,.135,.04,s*(W2-.13),y+.060,b-.038,{c:.010});box(A(s),.065,.070,.04,s*(W2-.09),y-.075,b-.038);box('rev',.065,.070,.04,s*(W2-.17),y-.075,b-.038);if(det)for(let i=-1;i<=1;i++)box('blk',.15,.010,.012,s*(W2-.13),y+.060+i*.045,b-.062,{c:0})}},
 /* Chevrolet Tahoe: portas de abrir ao meio e farolins altos em três cores */
 suv90(K,{b,top,W2,y0,det,A}){const{box}=K,y=top-.21;for(const s of[-1,1]){box('chr',.155,.45,.02,s*(W2-.095),y,b+.004,{c:.008});box('tail',.125,.215,.05,s*(W2-.095),y+.100,b,{c:.014});box(A(s),.125,.085,.05,s*(W2-.095),y-.058,b,{c:.010});box('rev',.125,.080,.05,s*(W2-.095),y-.148,b,{c:.010})}box('blk',.014,top-y0-.10,.012,0,(top+y0)/2,b-.001,{c:0});if(det){box('blk',.05,.13,.03,.09,y-.02,b-.008,{c:.008});for(const s of[-1,1])for(const k of[.06,-.22])box('blk',.05,.09,.03,s*(W2-.200),y+k,b-.006)}box('chr',W2*2-.60,.022,.02,0,y-.20,b)}};
/* carro completo. D = medidas do jogo; o: {st risca, rim jante, tint, sp aileron, teto, sem} */
function carro(m,cor,D,o={},lite=false){const K=kit(lite),{box,cyl,hexa,sim,cunha}=K,S=EST[m]||DEF,C=String(cor),det=!lite;
 const top=D.by+D.bh/2,y0=S.alto?Math.min(D.by-D.bh/2,.40):.255,R=D.wh/2,L2=D.L/2,W2=D.W/2,ah=R+.075,ya=Math.min(D.wh+.055,top-.10),tw=S.reto?1:.972;
 const yF=Math.max(top-S.hd,ya+.05),yR=top-S.rd,ztf=D.cz+D.cl/2+S.fr*.42,zt0=ztf-S.fr,zbr=Math.max(D.cz-D.cl/2-S.rr*.42,-L2+(S.car?.03:.10)),zb1=Math.max(zbr+S.rr,D.cz-D.cl/2+.1),teto=o.teto!=null?String(o.teto):C,rim=o.rim!=null?String(o.rim):(S.rod===1?0xb8bdc4:S.rod===0?0x9da3a9:0xc4c8cc)+'';
 const B1=S.bump==null?C:String(S.bump),f=L2+.004,b=-L2-.004,yb=y0+.0;
 /* casco: por baixo entre as rodas, por cima a todo o comprimento */
 for(const[za,zb]of[[L2,D.wx+ah],[D.wx-ah,-D.wx+ah],[-D.wx-ah,-L2]])if(za-zb>.03)sim(C,W2*.965,yb,za,zb,W2,ya,za,zb);
 box('blk',D.W-.5,ya-yb+.04,D.L-.3,0,(ya+yb)/2-.02,0,{c:0});if(det)for(const s of[-1,1])for(const z of[D.wx,-D.wx])box('blk',.30,ya+.04-yb,ah*2,s*(W2-.20),(ya+.04+yb)/2,z,{c:0});
 const wt=W2*tw,hz=ztf-.02;
 cunha(C,W2,ya,L2,hz,wt,yF,top,L2-(S.reto?.02:.05),hz);sim(C,W2,ya,hz,zbr,wt,top,hz,zbr);if(zbr+L2>.02)cunha(C,W2,ya,zbr,-L2,wt,top,yR,zbr,-L2+.03);
 const ih=Math.atan2(top-yF,L2-hz),yH=z=>yF+(top-yF)*(L2-.05-z)/(L2-.05-hz);
 /* habitáculo só em vidro escuro, tejadilho e pilares da cor */
 const cb=Math.min(D.cw/2+(S.reto||S.alto?.0:.055),wt-.01),ct=S.alto?D.cw/2-(S.reto?.02:.05):D.cw/2-.075,yt=top+D.ch;
 sim('glass',cb,top-.01,ztf,zbr,ct,yt,zt0,zb1);
 cunha(teto,ct+.022,yt-.015,zt0+.03,zb1-.03,ct-.03,yt+.075,yt+.075,zt0-.07,zb1+.05);
 const e=.012,pil=(za,zb,zc,zd,mm=o.pil!=null?String(o.pil):C)=>{for(const s of[-1,1])hexa(mm,[[s*(cb+e),top-.01,za],[s*(cb-.08),top-.01,za],[s*(cb-.08),top-.01,zb],[s*(cb+e),top-.01,zb]],[[s*(ct+e),yt,zc],[s*(ct-.07),yt,zc],[s*(ct-.07),yt,zd],[s*(ct+e),yt,zd]])},lb=ztf-zbr,lt=zt0-zb1;
 pil(ztf+.02,ztf-.07,zt0+.025,zt0-.055);pil(zbr+(S.car?.10:.30),zbr-.02,zb1+(S.car?.09:.17),zb1-.02);for(const u of S.pz){pil(zbr+lb*u+.05,zbr+lb*u-.05,zb1+lt*u+.045,zb1+lt*u-.045)}
 if(det)for(const s of[-1,1])hexa('chr',[[s*(ct+.02),yt-.012,zt0],[s*(ct+.005),yt-.012,zt0],[s*(ct+.005),yt-.012,zb1],[s*(ct+.02),yt-.012,zb1]],[[s*(ct+.02),yt+.004,zt0],[s*(ct+.005),yt+.004,zt0],[s*(ct+.005),yt+.004,zb1],[s*(ct+.02),yt+.004,zb1]]);
 /* rodas */
 const rw=S.rod===3?.27:.23;for(const s of[-1,1])for(const z of[D.wx,-D.wx])roda(K,s,s*(W2-rw/2-.012),z,R,rw,o.rod??S.rod,rim);
 /* para-choques */
 const bh=m==='wagon70'||m==='boxy80'?.17:S.alto?.20:.19,by=S.alto?Math.min(D.by-D.bh/2+.07,.60):D.by-.225;
 if(S.bump!=null){box(B1,D.W+.05,bh,.22,0,by,L2,{c:.035});box(B1,D.W+.05,bh,.22,0,by,-L2,{c:.035});if(det){box('blk',D.W+.055,.03,.225,0,by+.045,L2+.002,{c:.004});box('blk',D.W+.055,.03,.225,0,by+.045,-L2-.002,{c:.004})}}
 else{box(C,D.W-.02,bh+.03,.14,0,by,L2-.01,{c:.045});box(C,D.W-.02,bh+.03,.14,0,by,-L2+.01,{c:.045})}
 const H={hy:Math.min(D.by+.1,yF-.105),f,D,top,yF,yH,ih,cor:C,arcoF:D.wx-ah};(FRENTE[FR_DE[m]]||FRENTE.simples)(K,H);
 /* traseira */
 const ty=Math.min(D.by+.12,yR-.10);
 if(m==='vette'){box('blk',1.55,.23,.02,0,ty-.02,b+.006);for(const s of[-1,1])for(const x of[.44,.69]){cyl('dark',.10,.02,s*x,ty-.02,b-.004,'z',14);cyl('tail',.083,.03,s*x,ty-.02,b-.008,'z',14)}for(const k of[-.12,-.04,.04,.12])cyl('chr',.035,.12,k,y0+.02,b-.02,'z',8)}
 else if(TRAS[m])TRAS[m](K,{D,S,W2,b,ty,top,yR,ya,y0,det,C,A:s=>s>0?'ambL':'ambR'});
 else if(m==='insight'){box('tail',1.36,.085,.05,0,ty+.05,b);for(const s of[-1,1])box(s>0?'ambL':'ambR',.14,.085,.06,s*.76,ty+.05,b+.01)}
 else if(m==='muscle'){box('blk',1.76,.20,.03,0,ty-.02,b+.004);for(const s of[-1,1])for(let k=0;k<3;k++)box('tail',.16,.15,.04,s*(.40+k*.19),ty-.02,b-.006,{c:.015})}
 else if(S.alto||m==='minivan'||m==='wagon'){const tyy=top-.17,th=.34;for(const s of[-1,1]){box('chr',.17,th+.03,.02,s*(W2-.11),tyy,b+.002);box('tail',.14,th*.62,.04,s*(W2-.11),tyy+.06,b-.006,{c:.012});box(s>0?'ambL':'ambR',.14,th*.2,.04,s*(W2-.11),tyy-.085,b-.006);box('rev',.14,th*.16,.04,s*(W2-.11),tyy-.145,b-.006)}}
 else TRAS.sedan(K,{D,S,W2,b,ty,top,yR,ya,y0,det,C,A:s=>s>0?'ambL':'ambR'});
 if(det){box('pl',.32,.16,.02,0,D.by-(S.alto?.02:.06),b-.004-(S.alto?0:.0),{c:.006});box('dark',.35,.19,.012,0,D.by-(S.alto?.02:.06),b,{c:.004});if(m!=='vette')for(const s of S.rod===1&&m!=='insight'?[-1,1]:[1])cyl('steel',.032,.16,s*.55,y0-.03,b+.02,'z',8)}
 else box('pl',.34,.16,.03,0,D.by-.06,b);
 if(!lite){/* pormenores */
  for(const s of[-1,1]){const X=s*(W2+.0015),xs=y=>s*((S.reto?W2:W2-(W2-wt)*Math.max(0,(y-ya)/(top-ya)))+.0015);
   /* arcos das rodas */
   for(const z of[D.wx,-D.wx])if(!(m==='insight'&&z<0)){const am=S.alto?'blk':C;box(am,.05,.035,ah*2+.03,s*(W2-.008),ya-.012,z,{c:.01});for(const k of[-1,1])box(am,.05,ya-yb-.03,.035,s*(W2-.012),(ya+yb)/2-.01,z+k*(ah-.004),{c:.01})}
   /* portas: juntas, puxadores */
   const z1=Math.min(ztf-.12,D.wx-ah-.02),zm=zbr+lb*(S.pz.length?S.pz[S.pz.length-1]:.30),z2=S.por===4?Math.max(zbr+lb*(S.pz.length>1?S.pz[S.pz.length-2]:.02)+.06,-D.wx+ah*.55):zm;
   const jun=z=>{box('blk',.007,ya-yb-.05,.011,s*(W2-.001),(ya+yb)/2+.02,z,{c:0});hexa('blk',[[s*(W2+.003),ya,z-.0055],[s*(W2-.01),ya,z-.0055],[s*(W2-.01),ya,z+.0055],[s*(W2+.003),ya,z+.0055]],[[s*(wt+.003),top-.01,z-.0055],[s*(wt-.01),top-.01,z-.0055],[s*(wt-.01),top-.01,z+.0055],[s*(wt+.003),top-.01,z+.0055]])};
   const zz=S.por===4?[z1,zm,z2]:[z1,zm];if(m==='limo')zz.push(zbr+lb*.46);for(const z of zz)jun(z);
   box('blk',.007,.010,z1-(S.por===4?Math.max(z2,-D.wx+ah):Math.max(zm,-D.wx+ah)),s*(W2*.985),yb+.075,(z1+(S.por===4?Math.max(z2,-D.wx+ah):Math.max(zm,-D.wx+ah)))/2,{c:0});
   for(const z of S.por===4?[zm+.16,z2+.16]:[zm+.17]){const y=top-.085;box('dark',.008,.040,.15,xs(y),y,z,{c:0});box(S.crom||S.bump==='chr'?'chr':C,.026,.024,.13,xs(y)+s*.013,y+.004,z,{c:.007})}
   /* friso, soleira, guarda-lamas */
   if(S.crom){box('chr',.014,.022,D.L-.35,xs(D.by+.05)+s*.003,D.by+.05,0,{c:.004})}
   else if(m!=='vette'&&m!=='sports'&&m!=='insight'&&m!=='muscle'&&!S.reto)for(const[a,c]of[[L2-.08,D.wx+ah+.03],[D.wx-ah-.03,-D.wx+ah+.03],[-D.wx-ah-.03,-L2+.08]])if(a-c>.1)box(m==='euro'?'blk':C,.022,.055,a-c,s*(W2+.004),D.by-.0,(a+c)/2,{c:.008});
   box('blk',.04,.05,D.wx*2-ah*2-.02,s*(W2*.965),yb+.015,0,{c:.008});
   box('chr',.010,.014,lb*.86,s*(cb+.008),top+.004,(ztf+zbr)/2,{c:0});
   /* espelhos */const ex=S.alto?.17:.15,ey=top+(S.alto?.13:.085),ez=ztf-.22;box('blk',.10,.03,.05,s*(wt+.02),top+.03,ez);box(S.bump==='chr'||S.crom?'chr':C,ex,S.alto?.19:.115,.09,s*(wt+.10),ey,ez,{c:.024});box('glass',ex-.035,S.alto?.155:.085,.01,s*(wt+.10),ey,ez-.046,{c:0});
   /* luzes laterais e depósito */
   box(s>0?'ambL':'ambR',.012,.045,.12,s*(W2+.002),D.by+.04,L2-.17,{c:.003});box('tail',.012,.045,.12,s*(W2+.002),D.by+.04,-L2+.17,{c:.003});
   if(s<0){const y=top-.16,z=-D.wx-.02;for(const[h,l,dy,dz]of[[.007,.15,.075,0],[.007,.15,-.075,0],[.15,.007,0,.075],[.15,.007,0,-.075]])box('blk',.006,h,l,xs(y),y+dy,z+dz,{c:0})}
   /* juntas do capô */const cw=wt-.09;hexa('blk',[[s*cw,yF-.01,L2-.12],[s*(cw-.010),yF-.01,L2-.12],[s*(cw-.010),top-.01,hz],[s*cw,top-.01,hz]],[[s*cw,yH(L2-.12)+.004,L2-.12],[s*(cw-.010),yH(L2-.12)+.004,L2-.12],[s*(cw-.010),top+.004,hz],[s*cw,top+.004,hz]]);
   /* vincos do capô */if(m!=='jeep')hexa(C,[[s*.50+.035,yF-.02,L2-.12],[s*.50-.035,yF-.02,L2-.12],[s*.58-.035,top-.02,hz-.0],[s*.58+.035,top-.02,hz]],[[s*.50+.012,yH(L2-.12)+.016,L2-.12],[s*.50-.012,yH(L2-.12)+.016,L2-.12],[s*.58-.012,top+.016,hz],[s*.58+.012,top+.016,hz]]);
   /* limpa para-brisas */box('blk',.44,.014,.016,s*.30-.08,top+.035,ztf-.012,{rz:.06,c:0})}
  box('blk',wt*1.7,.012,.09,0,top+.002,ztf+.055,{c:0});
  if(!S.car&&zbr+L2>.35){box('blk',wt*1.66,.006,.010,0,top+.002,zbr-.10,{c:0});for(const s of[-1,1])box('blk',.010,.006,zbr+L2-.18,s*wt*.83,(top+yR)/2+.002,(zbr-.10-L2+.08)/2,{c:0,rx:-Math.atan2(top-yR,zbr+L2)});box('dark',.05,.05,.012,0,yR-.07,b,{c:0})}
  if(S.car){box('blk',D.W*.80,.010,.008,0,y0+.10,b,{c:0});for(const s of[-1,1])box('blk',.010,top-y0-.12,.008,s*D.W*.40,(top+y0)/2+.05,b,{c:0});box('chr',.20,.035,.03,0,top-.10,b-.01);box('blk',.40,.014,.014,-.1,top+.03,zbr-.01,{c:0,rz:.05})}
  if(!S.reto)cyl('blk',.006,.62,-wt+.12,yH(ztf+.30)+.30,ztf+.30,'y',5,.003)}
 /* ===== o que distingue cada modelo ===== */
 if(m==='pickup'){const z0=zbr-.04,z1=-L2+.02;box('dark',D.W-.24,.03,z0-z1,0,top+.012,(z0+z1)/2,{c:0});for(const s of[-1,1]){box(C,.11,.38,z0-z1,s*(W2-.065),top+.18,(z0+z1)/2,{c:.02});if(det){box('blk',.13,.02,z0-z1,s*(W2-.065),top+.375,(z0+z1)/2);for(let i=0;i<6;i++)box('dark',.02,.012,z0-z1-.2,s*(.15+i*.13),top+.03,(z0+z1)/2,{c:0})}}box(C,D.W-.02,.38,.10,0,top+.18,-L2+.055,{c:.02});box(C,D.W-.24,.38,.06,0,top+.18,z0-.02);if(det){box('blk',.26,.05,.012,0,top+.27,b);box('blk',D.W-.30,.008,.008,0,top+.0,b,{c:0})}}
 if(m==='jeep'){const z=-L2-.13;{const P=K.put;K.put=(m,p,n,u)=>P(m,p.map(q=>[-(q[2]-0),q[1],q[0]+z]),n.map(q=>[-q[2],q[1],q[0]]),u);redondo(K,'rub',.24,.76,0,top+.02,0,.03);redondo(K,'steel',.02,.44,-.125,top+.02,0,.004);redondo(K,'blk',.03,.26,-.13,top+.02,0,.004);K.put=P}box(C,D.W*.2,.02,.02,0,0.5,-L2,{c:0});if(det){for(const s of[-1,1]){box('blk',.05,.05,D.cl-.5,s*(ct-.14),yt+.13,D.cz,{c:.01});box('blk',.16,.05,D.wx*1.35,s*(W2+.02),y0-.04,0)}for(let i=0;i<4;i++)box('blk',ct*2-.28,.03,.05,0,yt+.13,D.cz-.9+i*.6,{c:.006})}}
 if(m==='sports'){box('0x1a1a1a',D.W-.12,.05,.34,0,top+.27,-L2+.28,{c:.015});for(const s of[-1,1])box('0x1a1a1a',.05,.24,.18,s*.66,top+.13,-L2+.30)}
 if(m==='limo'&&det){box('chr',.02,.02,D.cl*.8,W2+.004,D.by-.13,-.3,{c:.004});box('chr',.02,.02,D.cl*.8,-W2-.004,D.by-.13,-.3,{c:.004});cyl('blk',.012,.35,.3,top+.17,-L2+.5,'y',5)}
 if(m==='muscle'){box('0x101010',.56,.10,.86,0,yH(L2-1.3)+.045,L2-1.3,{c:.03,rx:ih});box('blk',.44,.055,.02,0,yH(L2-.88)+.05,L2-.865);box(C,D.W-.16,.035,.26,0,top+.03,-L2+.20,{c:.012});if(det){for(const s of[-1,1])for(let i=0;i<3;i++)box('blk',.012,.09,.035,s*(W2+.002),D.by+.02,D.wx-ah-.12-i*.07,{c:0});box('blk',ct*1.5,.012,.03,0,yt-.02,zb1-.06)}}
 if(m==='wagon70'){for(const s of[-1,1]){const zs=[[L2-.42,D.wx+ah+.04],[D.wx-ah-.04,-D.wx+ah+.04],[-D.wx-ah-.04,-L2+.12]],w=(ya-.36)*.0+.17;box('wood',.016,Math.max(.12,top-.09-ya),D.L-.62,s*(W2-.004),(top-.09+ya)/2,-.12,{c:0});for(const[a,c]of zs)if(a-c>.08)box('wood',.016,ya-.50,a-c,s*(W2+.0),(ya+.50)/2,(a+c)/2,{c:0});box('0xd8c49a',.022,.032,D.L-.60,s*(W2-.004),top-.085,-.12,{c:.006});for(const[a,c]of zs)if(a-c>.08)box('0xd8c49a',.022,.032,a-c,s*(W2+.002),.50,(a+c)/2,{c:.006});box('chr',.035,.035,D.cl-.6,s*(ct-.12),yt+.14,D.cz)}if(det)for(let i=0;i<5;i++)box('chr',ct*2-.24,.018,.03,0,yt+.13,D.cz+1.2-i*.6,{c:.004})}
 if(m==='boxy80'&&!o.st&&o.teto==null)cunha('vinyl',ct+.026,yt-.01,zt0-.45,zb1-.036,ct-.02,yt+.082,yt+.082,zt0-.48,zb1+.03);
 if((m==='minivan'||m==='wagon')&&det)for(const s of[-1,1]){box(m==='wagon'?'chr':'blk',.035,.035,D.cl-1.1,s*(ct-.13),yt+.125,D.cz-.1,{c:.008});if(m==='minivan'){box('blk',.012,.02,1.35,s*(W2-.01),top-.20,-.95,{c:0});box('blk',.02,.055,1.6,s*(W2+.003),D.by-.12,-.2,{c:.006})}}
 if(m==='suv90'&&det)for(const s of[-1,1])box('blk',.035,.04,D.cl-1,s*(ct-.13),yt+.13,D.cz-.1);
 if(m==='insight')for(const s of[-1,1])box(C,.06,D.wh*.66,ah*2+.02,s*(W2+.02),ya-D.wh*.32,-D.wx,{c:.02});
 if(m==='vette'&&det){for(const s of[-1,1])hexa('blk',[[s*(wt+.004),top-.012,hz],[s*(wt-.02),top-.012,hz],[s*(wt-.02),top-.012,-L2+.1],[s*(wt+.004),top-.012,-L2+.1]],[[s*(wt+.004),top-.004,hz],[s*(wt-.02),top-.004,hz],[s*(wt-.02),top-.004,-L2+.1],[s*(wt+.004),top-.004,-L2+.1]])}
 /* extras da garagem: riscas e aileron */
 if(o.st){const c=String(o.st);for(const s of[-1,1]){const x=s*.28;hexa(c,[[x+.18,yF-.03,L2-.06],[x-.18,yF-.03,L2-.06],[x-.18,top-.03,hz],[x+.18,top-.03,hz]],[[x+.18,yF+.007,L2-.06],[x-.18,yF+.007,L2-.06],[x-.18,top+.007,hz],[x+.18,top+.007,hz]]);box(c,.36,.012,zt0-zb1-.16,x,yt+.078,(zt0+zb1)/2,{c:0});if(zbr+L2>.2)hexa(c,[[x+.18,top-.03,zbr-.02],[x-.18,top-.03,zbr-.02],[x-.18,yR-.03,-L2+.04],[x+.18,yR-.03,-L2+.04]],[[x+.18,top+.007,zbr-.02],[x-.18,top+.007,zbr-.02],[x-.18,yR+.007,-L2+.04],[x+.18,yR+.007,-L2+.04]])}}
 if(o.sp&&m!=='sports'){const hi=S.car?yt+.10:top,z=S.car?zb1+.05:-L2+.28;for(const s of[-1,1])box('blk',.06,.20,.14,s*.62,hi+.10,z);box(C,D.W-.14,.05,.34,0,hi+.22,z,{c:.018})}
 {const pz=S.pz,u=pz.length?pz[pz.length-1]:.30,lb=ztf-zbr,lt=zt0-zb1,q4=S.por===4,u2=pz.length>1?pz[pz.length-2]:null,z1=Math.min(ztf-.12,D.wx-ah-.02),zm=zbr+lb*u,z2=q4?Math.max(zbr+lb*(u2??.02)+.06,-D.wx+ah*.55):null;K.cabina={W2,wt,y0:yb,ya,top,yt,cb,ct,ztf,zt0,zbr,zb1,portas:[[z1,zm,ztf-.075,zt0-.062,zm,zb1+lt*u],...(q4?[[zm,Math.max(z2,-D.wx+ah+.02),zm,zb1+lt*u,u2!=null?zbr+lb*u2:zbr+.32,u2!=null?zb1+lt*u2:zb1+.19]]:[])],cor:C,car:!!S.car}}
 K.D=D;K.info={top,yt,ct,cb,wt,zt0,zb1,ztf,zbr,ya,ah,yF,yR};return K}

/* clássicos dos anos 50 */
function classico(m,cor,D,alt,o={},lite=false){const K=kit(lite),{box,cyl,hexa,sim,cunha}=K,C=String(cor),A=String(alt),det=!lite,L2=D.L/2,W2=D.W/2,R=D.wh/2,top=D.by+D.bh/2+.09,y0=.27,ya=D.wh+.05,ah=R+.07;
 const cab={f_bel:[2.0,-.3,.46,1.68],f_cad:[2.2,-.35,.44,1.72],f_wag:[3.1,-.75,.5,1.7],f_coupe:[1.45,-.45,.42,1.6],f_pick:[1.25,.62,.52,1.72]}[m],[cl,cz,ch,cw]=cab,fin=m==='f_cad'?2:m==='f_pick'?0:1,wag=m==='f_wag',pk=m==='f_pick',f=L2+.004,b=-L2-.004;
 const fr=.42,rr=wag?.2:pk?.05:.5,ztf=cz+cl/2+.2,zt0=ztf-fr,zbr=Math.max(cz-cl/2-(wag||pk?0:.2),-L2+.05),zb1=zbr+rr,yF=top-.05,yR=top-.06,wt=W2*.95;
 for(const[za,zb]of[[L2,D.wx+ah],[D.wx-ah,-D.wx+ah],[-D.wx-ah,-L2]])sim(C,W2*.95,y0,za,zb,W2,ya,za,zb);box('blk',D.W-.5,ya-y0,D.L-.3,0,(ya+y0)/2,0,{c:0});if(det)for(const s of[-1,1])for(const z of[D.wx,-D.wx])box('blk',.3,ya+.025-R*1.05,ah*2,s*(W2-.2),(ya+.025+R*1.05)/2,z,{c:0});
 const hz=ztf;if(pk){/* capô estreito e guarda-lamas largos */cunha(C,W2*.66,ya,L2-.02,hz,W2*.58,yF+.05,top+.10,L2-.10,hz);for(const s of[-1,1])hexa(C,[[s*W2,ya,L2],[s*W2*.6,ya,L2],[s*W2*.6,ya,hz-.1],[s*W2,ya,hz-.1]],[[s*W2*.96,top-.14,L2-.12],[s*W2*.62,top-.10,L2-.12],[s*W2*.62,top-.02,hz-.05],[s*W2*.96,top-.08,hz-.05]]);sim(C,W2,ya,hz,zbr,wt,top+.10,hz,zbr)}
 else{cunha(C,W2,ya,L2,hz,wt,yF,top,L2-.05,hz);sim(C,W2,ya,hz,zbr,wt,top,hz,zbr);cunha(C,W2,ya,zbr,-L2,wt,top,yR,zbr,-L2+.04)}
 const tt=pk?top+.10:top,cb=cw/2+.02,ct=cw/2-.08,yt=tt+ch;sim('glass',cb,tt-.01,ztf,zbr,ct,yt,zt0,zb1);cunha(pk?C:A,ct+.03,yt-.015,zt0+.05,zb1-.05,ct-.04,yt+.075,yt+.075,zt0-.07,zb1+.06);
 const pil=(za,zb,zc,zd,mm)=>{for(const s of[-1,1])hexa(mm,[[s*(cb+.012),tt-.01,za],[s*(cb-.07),tt-.01,za],[s*(cb-.07),tt-.01,zb],[s*(cb+.012),tt-.01,zb]],[[s*(ct+.012),yt,zc],[s*(ct-.06),yt,zc],[s*(ct-.06),yt,zd],[s*(ct+.012),yt,zd]])};
 pil(ztf+.02,ztf-.05,zt0+.02,zt0-.05,'chr');pil(zbr+(wag?.1:pk?.16:.26),zbr-.02,zb1+(wag?.09:pk?.15:.15),zb1-.02,pk?C:A);if(!pk)for(const u of wag?[.32,.64]:m==='f_coupe'?[]:[.46])pil(zbr+(ztf-zbr)*u+.03,zbr+(ztf-zbr)*u-.03,zb1+(zt0-zb1)*u+.03,zb1+(zt0-zb1)*u-.03,'chr');
 /* rodas de faixa branca; o Cadillac tapa as de trás */
 for(const s of[-1,1])for(const z of[D.wx,-D.wx])roda(K,s,s*(W2-.13),z,R,.23,2,o.rim!=null&&o.rim!==0x121212?String(o.rim):C);
 for(const s of[-1,1]){if(m==='f_cad')box(C,.06,D.wh*.62,ah*2+.02,s*(W2+.028),ya-D.wh*.30,-D.wx,{c:.02});
  if(fin){const fh=fin===2?.36:.15,fd=fin===2?1.9:1.3;hexa(C,[[s*W2*.99,ya+.02,-L2+fd],[s*(W2-.22),top-.02,-L2+fd],[s*(W2-.22),top-.08,-L2+.02],[s*W2*.99,ya+.02,-L2+.02]],[[s*(W2*.95),top+.005,-L2+fd],[s*(W2*.95-.06),top+.005,-L2+fd],[s*(W2*.98-.07),top+fh,-L2-(fin===2?.06:.02)],[s*W2*.98,top+fh,-L2-(fin===2?.06:.02)]]);if(fin===2){for(const d of[0,-.13])cyl('tail',.045,.12,s*(W2*.98-.05),top+.17+d,-L2-.05,'z',8,.012);box('chr',.02,.02,2.6,s*(W2+.004),D.by+.0,-L2+1.5,{c:.004})}}
  /* friso cromado e segunda cor */
  if(!wag&&!pk){hexa(A,[[s*(W2+.003),ya,.1],[s*(W2-.02),ya,.1],[s*(W2-.02),ya,-L2+.12],[s*(W2+.003),ya,-L2+.12]],[[s*(wt+.022),top-.10,-.15],[s*(wt),top-.10,-.15],[s*(wt),top-.10,-L2+.12],[s*(wt+.022),top-.10,-L2+.12]])}
  if(wag)for(const[a,c]of[[D.wx-ah-.02,-D.wx+ah+.02],[-D.wx-ah-.02,-L2+.06]]){box('wood',.016,ya-.42,a-c,s*W2,(ya+.42)/2,(a+c)/2,{c:0});if(det)for(let i=0;i<=3;i++)box('0xd8b27a',.024,ya-.42,.04,s*W2,(ya+.42)/2,c+(a-c)*i/3,{c:.006})}
  if(wag){box('wood',.016,top-ya-.06,D.L-2.0,s*(W2-.012),(top+ya)/2-.02,-.95,{c:0});for(const y of[ya+.0,top-.05])box('0xd8b27a',.024,.035,D.L-2.0,s*(W2-.012+(y>ya+.05?-.02:.01)),y,-.95,{c:.006})}
  box('chr',.02,.028,D.L*.86,s*(W2+.0),ya+.03,-.05,{c:.006});if(det){box('chr',.018,.045,D.wx*2-ah*2,s*W2*.965,y0+.03,0,{c:.006});for(const z of pk?[.95,.02]:m==='f_coupe'?[ztf-.25,-.62]:[ztf-.25,cz+.05,zbr+.35]){box('blk',.006,ya-y0-.06,.010,s*(W2-.002),(ya+y0)/2,z,{c:0})}for(const z of pk?[.15]:m==='f_coupe'?[-.45]:[cz+.22,zbr+.52])box('chr',.03,.026,.15,s*(W2*.985+.012),top-.085,z,{c:.008});
   cyl('chr',.016,.10,s*(wt-.02),tt+.05,ztf+.10,'y',6);cyl('chr',.065,.05,s*(wt+.0),tt+.13,ztf+.10,'z',10,.05);box('blk',.36,.012,.014,s*.30-.06,tt+.03,ztf-.0,{c:0})}
  /* faróis redondos com pala */
  const hx=pk?.76:.74,hy=pk?.90:D.by+.13;cyl('chr',.155,.12,s*hx,hy,f-.02,'z',14);cyl('head',.122,.04,s*hx,hy,f+.035,'z',14);if(m==='f_cad'){cyl('chr',.125,.12,s*.46,hy,f-.02,'z',14);cyl('head',.10,.04,s*.46,hy,f+.035,'z',14)}cyl(s>0?'ambL':'ambR',.05,.04,s*(hx-.02),D.by-.10,f+.03,'z',8);
  if(fin!==2){const tyy=pk?.95:top-.02;if(pk){cyl('chr',.075,.03,s*.60,.92,b+.02,'z',10);cyl('tail',.06,.04,s*.60,.92,b+.0,'z',10)}else{box('chr',.15,.25,.05,s*(W2-.10),tyy,b+.0,{c:.02});box('tail',.10,.13,.06,s*(W2-.10),tyy+.03,b-.01,{c:.02});box('rev',.10,.05,.05,s*(W2-.10),tyy-.075,b-.01)}}}
 /* grelha, para-choques cromados com bicos, ornamento */
 const gy=D.by+.02;box('chr',W2*1.15,.25,.05,0,gy,f+.004,{c:.02});box('blk',W2*1.07,.19,.03,0,gy,f+.022);if(det){for(let i=-2;i<=2;i++)box('chr',W2*1.07,.010,.02,0,gy+i*.036,f+.036,{c:0});for(let i=-6;i<=6;i++)box('chr',.010,.19,.02,i*W2*.082,gy,f+.036,{c:0})}else box('chr',W2*1.07,.03,.03,0,gy,f+.03);
 for(const z of[1,-1]){box('chr',D.W+.06,.17,.13,0,.44,z*(L2+.10),{c:.04});box(C,D.W-.16,.22,.14,0,.42,z*(L2-.0),{c:0});for(const s of[-1,1]){box('chr',.16,.17,.42,s*(W2-.05),.44,z*(L2-.06),{c:.04});cyl('chr',.075,.16,s*.42,.50,z*(L2+.20),'z',10,.075);if(det&&z>0)cyl('chr',.075,.08,s*.42,.50,L2+.30,'z',10,.025)}}
 const zo=L2-.30;box('chr',.045,.045,.38,0,(pk?yF+.10:yF)+.024,zo,{c:.014});box('chr',.02,.09,.12,0,(pk?yF+.10:yF)+.07,zo-.12,{c:.006});
 box('pl',.32,.16,.02,0,D.by-.02,b-.006);if(!pk&&det){box('chr',.30,.03,.03,0,top-.12,b);box('blk',wt*1.6,.006,.010,0,top+.001,zbr-.08,{c:0})}
 if(pk){const z0=zbr-.05,z1=-L2+.05;for(const s of[-1,1]){box(C,.07,.52,z0-z1,s*.72,.98,(z0+z1)/2,{c:.015});box('wood',.10,.02,z0-z1,s*.72,1.25,(z0+z1)/2);/* guarda-lamas de trás */hexa(C,[[s*W2,.55,-D.wx+.55],[s*.70,.55,-D.wx+.55],[s*.70,.55,-D.wx-.55],[s*W2,.55,-D.wx-.55]],[[s*W2*.96,.92,-D.wx+.36],[s*.70,.92,-D.wx+.36],[s*.70,.92,-D.wx-.36],[s*W2*.96,.92,-D.wx-.36]])}box('wood',1.38,.03,z0-z1,0,.80,(z0+z1)/2);box(C,1.44,.52,.06,0,.98,-L2+.05,{c:.015});if(det)box('chr',.5,.05,.02,0,1.0,-L2+.01)}
 {const hp=pk?[[.95,.02]]:m==='f_coupe'?[[Math.min(ztf-.25,D.wx-ah-.02),-.62]]:[[Math.min(ztf-.25,D.wx-ah-.02),cz+.05],[cz+.05,Math.max(zbr+.35,-D.wx+ah+.02)]],u=wag?.64:.46,zu=pk?[zbr+.17,zb1+.16]:m==='f_coupe'?[zbr+.27,zb1+.16]:[zbr+(ztf-zbr)*u,zb1+(zt0-zb1)*u],zv=wag?[zbr+(ztf-zbr)*.32,zb1+(zt0-zb1)*.32]:[zbr+.27,zb1+.16];K.cabina={W2,wt,y0,ya,top:tt,yt,cb,ct,ztf,zt0,zbr,zb1,portas:hp.map((h,i)=>i?[h[0],h[1],zu[0],zu[1],zv[0],zv[1]]:[h[0],h[1],ztf-.055,zt0-.055,zu[0],zu[1]]),cor:C,car:wag||pk,banco:1}}
 K.D=D;K.info={top:tt,yt};return K}

/* UMM Alter: caixa quadrada, grelha de barras da cor, roda suplente atrás */
function umm(cor,D,o={},lite=false){const K=kit(lite),{box,cyl,sim}=K,C=String(cor),W2=.9,L2=2.15,R=.4,RF=String(0xf2f2ee),det=!lite,ya=.86;
 for(const[a,c]of[[L2,1.25+.46],[1.25-.46,-1.25+.46],[-1.25-.46,-L2]])box(C,1.8,ya-.56,a-c,0,(ya+.56)/2,(a+c)/2,{c:.015});box(C,1.8,1.32-ya,4.3,0,(1.32+ya)/2,0,{c:.02});box('blk',1.3,.4,4.1,0,.62,0,{c:0});box(C,1.5,.06,1.25,0,1.35,1.5,{c:.02});
 box('glass',1.72,.56,2.98,0,1.62,-.65,{c:.01});box(RF,1.80,.09,3.06,0,1.94,-.65,{c:.03});for(const s of[-1,1]){for(const[z,l]of[[.80,.09],[-.25,.09],[-1.15,.06],[-2.10,.09]])box(C,.05,.58,l,s*.875,1.63,z);box(C,.05,.10,2.98,s*.875,1.36,-.65);
  for(const z of[1.25,-1.25]){box('blk',.16,.05,1.06,s*.93,.885,z);for(const k of[-1,1])box('blk',.14,.34,.05,s*.92,.71,z+k*.51)}box('blk',.17,.05,1.45,s*.95,.55,0);
  if(det){for(const z of[.72,-.27])box('blk',.008,.70,.012,s*.903,.98,z,{c:0});box('chr',.03,.03,.13,s*.915,1.14,-.12);box('blk',.16,.20,.05,s*1.02,1.58,.86,{c:.02});for(const y of[.80,1.18])box('blk',.02,.07,.05,s*.905,y,.67);box('blk',.012,.014,1.5,s*.90,1.62,-1.2,{c:0})}
  cyl('blk',.17,.03,s*.66,1.05,L2+.005,'z',14);cyl('chr',.14,.03,s*.66,1.05,L2+.018,'z',14);cyl('head',.118,.03,s*.66,1.05,L2+.028,'z',14);box(s>0?'ambL':'ambR',.12,.08,.04,s*.66,.80,L2+.02);box('tail',.12,.17,.05,s*.78,1.14,-L2-.01);box(s>0?'ambL':'ambR',.12,.08,.05,s*.78,1.00,-L2-.01);
  for(const z of[1.25,-1.25])roda(K,s,s*.80,z,R,.26,3,'steel');if(det)box('blk',.05,.06,2.3,s*.70,2.02,-.7)}
 box(C,1.72,.09,.05,0,1.34,.86);box(C,.05,.52,.05,0,1.62,.86);
 box('blk',1.12,.48,.03,0,1.0,L2+.005);for(let i=0;i<4;i++)box(C,1.10,.05,.035,0,.83+i*.115,L2+.018,{c:.01});for(const s of[-1,1])box('blk',1.92,.17,.17,0,.55,s*(L2+.09),{c:.03});if(det){for(const x of[-.45,.45]){box('blk',.05,.42,.05,x,.78,L2+.15)}box('blk',.95,.05,.05,0,.98,L2+.15);for(let i=0;i<4;i++)box('blk',1.4,.03,.05,0,2.05,-1.6+i*.6)}
 cyl('blk',.05,.95,.98,1.62,.74,'y',8);box('blk',.16,.08,.20,.98,2.12,.80);box('rub',.74,.74,.24,0,1.34,-L2-.13,{c:.03});box('steel',.40,.40,.02,0,1.34,-L2-.255);box('blk',.2,.2,.03,0,1.34,-L2-.26);box('pl',.30,.16,.02,-.5,.82,-L2-.012);
 K.cabina={W2:.9,wt:.9,y0:.56,ya,top:1.34,yt:1.90,cb:.86,ct:.86,ztf:.84,zt0:.80,zbr:-2.10,zb1:-2.10,portas:[[.72,-.27,.75,.75,-.21,-.21]],cor:C,car:true};K.D=D;K.info={top:1.33,yt:1.9};return K}

/* carrinha de caixa (Econoline / entregas): W L e teto do original; est: {jan:[..] janelas laterais} */
function carrinha(cor,q,lite=false){const K=kit(lite),{box,cyl,sim,cunha,hexa}=K,C=String(cor),det=!lite,{W,f,b,yt,y0=.42,wz,R=.38}=q,W2=W/2,L=f-b,ya=R*2+.07,ah=R+.08,nb=.62,hb=y0+.72,cz=(f+b)/2;
 const wf=wz[0],wr=wz[1];for(const[a,c]of[[f,wf+ah],[wf-ah,wr+ah],[wr-ah,b]])if(a-c>.03)box(C,W,ya-y0,a-c,0,(ya+y0)/2,(a+c)/2,{c:.012});box('blk',W-.5,.5,L-.3,0,.6,cz,{c:0});if(det)for(const s of[-1,1])for(const z of[wf,wr])box('blk',.3,ya+.005-y0,ah*2,s*(W2-.2),(ya+.005+y0)/2,z,{c:0});
 /* nariz curto, para-brisas inclinado, caixa direita */
 const zc=f-nb;box(C,W,hb-ya+.08,nb+.3,0,(hb+.08+ya)/2-.04+.0,f-(nb+.3)/2,{c:.03});box(C,W-.012,hb+.17-ya,.62,0,(hb+.17+ya)/2,zc-.24,{c:0});box('blk',W-.52,ya-y0+.1,L-.3,0,(ya+y0)/2+.05,cz,{c:0});cunha(C,W2*.985,hb,f-.03,zc-.05,W2*.96,hb+.05,hb+.20,f-.14,zc-.05);
 box(C,W,yt-ya,zc-.42-b,0,(yt+ya)/2,(zc-.42+b)/2,{c:.05});cunha(C,W2,hb,zc+.05,zc-.5,W2,hb+.2,hb+.2,zc+.02,zc-.5);
 const zg=zc+.03,zu=zc-.40,yg=hb+.18,yw=yt-.16,yj=q.jy||yg;hexa('glass',[[W2*.95,yg,zg],[-W2*.95,yg,zg],[-W2*.95,yg,zu-.1],[W2*.95,yg,zu-.1]],[[W2*.90,yw,zu+.04],[-W2*.90,yw,zu+.04],[-W2*.90,yw,zu-.1],[W2*.90,yw,zu-.1]]);
 for(const s of[-1,1])hexa(C,[[s*W2*.985,yg-.03,zg+.03],[s*W2*.88,yg-.03,zg+.03],[s*W2*.88,yg-.03,zu-.1],[s*W2*.985,yg-.03,zu-.1]],[[s*W2*.985,yw+.02,zu+.09],[s*W2*.86,yw+.02,zu+.07],[s*W2*.86,yw+.02,zu-.1],[s*W2*.985,yw+.02,zu-.1]]);
 cunha(C,W2*.985,yw,zu+.09,zu-.1,W2*.96,yt-.01,yt,zu-.02,zu-.1);box(C,W-.18,.05,zu-b-.15,0,yt+.01,(zu+b)/2,{c:.02});
 for(const s of[-1,1]){/* janela da porta */if(q.jy){const zj=zg+.03+(zu+.09-zg-.03)*(yj-yg)/(yw-yg);hexa(C,[[s*W2,yg-.05,zg+.03],[s*(W2-.06),yg-.05,zg+.03],[s*(W2-.06),yg-.05,zu-.1],[s*W2,yg-.05,zu-.1]],[[s*W2,yj,zj],[s*(W2-.06),yj,zj],[s*(W2-.06),yj,zu-.1],[s*W2,yj,zu-.1]])}const zf0=q.jy?zc-.06-(yj-yg)*.37:zc-.06;hexa('glass',[[s*(W2+.004),yj,zf0],[s*(W2-.02),yj,zf0],[s*(W2-.02),yj,zu-.60],[s*(W2+.004),yj,zu-.60]],[[s*(W2+.004),yw-.02,zu-.0],[s*(W2-.02),yw-.02,zu],[s*(W2-.02),yw-.02,zu-.60],[s*(W2+.004),yw-.02,zu-.60]]);
  for(const[z,l]of q.jan||[]){box('blk',.012,yw-yj+.06,l+.06,s*W2,(yw+yj)/2,z,{c:.004});box('glass',.016,yw-yj,l,s*(W2+.001),(yw+yj)/2,z,{c:.004})}
  if(det){for(const z of[wf-ah-.03,zu-.70,zu-2.0]){box('blk',.006,yt-y0-.30,.011,s*(W2+.001),(yt+y0)/2-.03,z,{c:0})}box('blk',.006,.011,1.3,s*(W2+.001),yt-.19,zu-1.35,{c:0});if(!q.jy)box('blk',.022,.03,1.7,s*(W2+.002),yg-.10,zu-2.4+.0,{c:0});
   for(const z of[zu-.55,zu-.84])box('blk',.026,.045,.15,s*(W2+.012),yg-.14,z,{c:.008});box('blk',.20,.03,.03,s*(W2+.10),yg+.02,zc-.02);box('blk',.17,.30,.10,s*(W2+.16),yg+.17,zc-.02,{c:.03});box('glass',.13,.25,.01,s*(W2+.16),yg+.17,zc-.074,{c:0});
   for(const z of[wf,wr]){box('blk',.05,.04,ah*2+.04,s*(W2-.004),ya-.008,z,{c:.01});for(const k of[-1,1])box('blk',.05,ya-y0,.04,s*(W2-.004),(ya+y0)/2,z+k*ah,{c:.01})}box('blk',.05,.05,wf-wr-ah*2,s*(W2-.02),y0+.01,(wf+wr)/2);box('blk',.03,.03,zu-b-.3,s*(W2-.02),yt-.05,(zu+b)/2,{c:.008});box(s>0?'ambL':'ambR',.014,.05,.13,s*(W2+.002),.80,f-.12);box('tail',.014,.05,.13,s*(W2+.002),.80,b+.14);box('blk',.42,.014,.016,s*.35-.08,yg+.03,zg+.012,{c:0})}
  for(const z of[wf,wr])roda(K,s,s*(W2-.135),z,R,.24,q.rod??0,q.rim!=null?String(q.rim):String(0x9da3a9));
  /* frente e traseira */
  box('blk',.52,.25,.03,s*(W2-.33),.90,f+.0);box('head',.27,.18,.03,s*(W2-.42),.91,f+.014,{c:.018});box(s>0?'ambL':'ambR',.15,.18,.06,s*(W2-.17),.91,f+.002,{c:.012});
  box('chr',.15,.42,.02,s*(W2-.12),1.10,b-.002);box('tail',.12,.20,.04,s*(W2-.12),1.19,b-.01);box(s>0?'ambL':'ambR',.12,.08,.04,s*(W2-.12),1.03,b-.01);box('rev',.12,.07,.04,s*(W2-.12),.94,b-.01);
  if(q.vt!==0)box('glass',W2*.62,yw-yj,.016,s*W2*.40,(yw+yj)/2,b-.002,{c:.004})}
 box('steel',W-1.24,.27,.04,0,.90,f+.002,{c:.015});box('blk',W-1.32,.20,.03,0,.90,f+.016);if(det)for(let i=-2;i<=2;i++)box('steel',W-1.32,.014,.02,0,.90+i*.04,f+.03,{c:0});
 const bc=q.bump||'chr';box(bc,W+.04,.20,.20,0,.54,f+.03,{c:.035});box(bc,W+.04,.18,.20,0,.52,b-.03,{c:.035});if(det){box('blk',W+.045,.035,.205,0,.57,f+.032,{c:0});box('blk',.012,yt-y0-.35,.008,0,(yt+y0)/2,b,{c:0});for(const s of[-1,1]){box('blk',.010,yt-y0-.35,.008,s*(W2-.05),(yt+y0)/2,b,{c:0});for(const y of[.75,1.4,yt-.35])box('blk',.05,.09,.025,s*(W2-.03),y,b-.008)}box('blk',.05,.16,.03,.10,yg-.18,b-.012);box('pl',.32,.16,.02,0,.82,b-.012);cyl('steel',.03,.2,W2-.3,.34,b+.05,'z',8)}
 K.cabina={W2,wt:W2,y0,ya,top:yj-.02,yt:yw+.03,cb:W2-.03,ct:W2-.05,ztf:zg,zt0:zu,zbr:zu-1.0,zb1:zu-1.0,portas:[[wf-ah-.03,zu-.70,zc-.02-(yj-yg)*.37,zu+.06,zu-.70,zu-.70]],arco:[zc-.06,ya+.03],cor:C,car:true,furg:1};K.info={yt};return K}

/* ambulância: cabina de carrinha e caixa atrás (medidas do original) */
function ambul(cor,q){const K=kit(false),{box,cyl,cunha,hexa,sim}=K,C=String(cor),W=2.2,W2=1.1,BW=2.3,f=q.f??3.12,b=q.b??-2.94,zf=q.zf??1.04,wz=q.wz||[2.12,-1.85],R=.38,ya=.83,ah=.46,hb=1.18;
 for(const[a,c]of[[f,wz[0]+ah],[wz[0]-ah,zf]])if(a-c>.02)box(C,W,ya-.45,a-c,0,(ya+.45)/2,(a+c)/2);box('blk',1.6,.5,f-b-.3,0,.62,(f+b)/2,{c:0});box('blk',2.0,.375,1.0,0,.6375,wz[0],{c:0});
 box(C,W,hb-ya+.02,f-zf,0,(hb+ya)/2,(f+zf)/2,{c:.03});cunha(C,W2*.97,hb-.02,f-.03,2.28,W2*.93,hb+.05,hb+.22,f-.15,2.28);
 /* cabina */
 sim('glass',1.06,hb+.0,2.42,zf,.96,2.10,1.90,zf);cunha(C,.985,2.07,1.94,zf,.93,2.18,2.20,1.84,zf);
 const p=(za,zb,zc,zd)=>{for(const s of[-1,1])hexa(C,[[s*1.075,hb,za],[s*.98,hb,za],[s*.98,hb,zb],[s*1.075,hb,zb]],[[s*.975,2.10,zc],[s*.88,2.10,zc],[s*.88,2.10,zd],[s*.975,2.10,zd]])};p(2.45,2.35,1.93,1.84);p(1.30,zf,1.26,zf);sim(C,1.085,hb-.02,2.46,zf,1.07,hb+.10,2.38,zf);
 /* caixa */
 box(C,BW,2.0,zf-b,0,1.84-.0,(zf+b)/2,{c:.05});for(const[a,c]of[[zf,wz[1]+ah],[wz[1]-ah,b]])box(C,BW,.36,a-c,0,.68,(a+c)/2,{c:.015});box('blk',2.1,.335,1.0,0,.6575,wz[1],{c:0});
 for(const s of[-1,1]){const X=s*(BW/2+.001);
  for(const[z,l,y,h]of q.arm||[[.52,.80,1.80,1.62],[-2.42,.82,1.85,1.50]]){box('blk',.010,h+.03,l+.03,X,y,z,{c:0});box(C,.022,h,l,X+s*.004,y,z,{c:.008});box('chr',.03,.10,.05,X+s*.018,y-.1,z-l/2+.09,{c:.008});for(const k of[-1,1])box('chr',.02,.09,.03,X+s*.012,y+k*h*.36,z+l/2-.01)}
  box('chr',.03,.05,zf-b,X,.87,(zf+b)/2,{c:.008});box('chr',.05,.05,ah*2+.04,X,ya+.01,wz[1]);for(const k of[-1,1])box('chr',.05,.36,.05,X,.67,wz[1]+k*(ah+.01));
  box('steel',.03,.03,zf-b-.1,s*(BW/2-.01),2.80,(zf+b)/2);for(const z of[.72,-2.62]){box('chr',.025,.17,.28,X+s*.004,2.62,z,{c:.01});box('flood',.02,.12,.23,X+s*.014,2.62,z)}
  /* porta da cabina */for(const z of[wz[0]-ah-.0,1.20])box('blk',.006,.72,.011,s*(W2+.001),.84,z,{c:0});box('blk',.026,.04,.15,s*(W2+.012),1.08,1.36,{c:.008});box('blk',.14,.04,.04,s*(W2+.06),1.30,2.12);box('blk',.18,.34,.09,s*(W2+.16),1.46,2.12,{c:.025});box('glass',.14,.29,.01,s*(W2+.16),1.46,2.07,{c:0});box('plate',.20,.05,.9,s*(W2-.05),.40,1.34);
  box('blk',.05,.04,ah*2+.04,s*(W2-.004),ya+.0,wz[0]);for(const k of[-1,1])box('blk',.05,.38,.04,s*(W2-.004),.64,wz[0]+k*ah);
  for(const z of wz)roda(K,s,s*((z>0?W2:BW/2)-.14),z,R,.25,4,'steel');
  box('chr',.56,.30,.03,s*.76,.92,f+.0,{c:.015});box('head',.30,.19,.03,s*.70,.94,f+.014,{c:.02});box(s>0?'ambL':'ambR',.14,.19,.05,s*.95,.94,f+.006);
  box('chr',.22,.56,.02,s*.98,1.14,b-.002);box('tail',.17,.19,.04,s*.98,1.29,b-.010,{c:.015});box(s>0?'ambL':'ambR',.17,.14,.04,s*.98,1.11,b-.010,{c:.012});box('rev',.17,.12,.04,s*.98,.96,b-.010,{c:.012});
  box('glass',.52,.52,.016,s*.38,2.18-.0+(q.vy||0),b-.002,{c:.004});box('blk',.40,.014,.016,s*.33-.08,hb+.12,2.40,{c:0})}
 box('chr',.88,.32,.04,0,.92,f+.004,{c:.02});box('blk',.78,.23,.03,0,.92,f+.02);for(let i=-3;i<=3;i++)box('chr',.78,.012,.02,0,.92+i*.032,f+.034,{c:0});
 box('chr',2.24,.22,.20,0,.54,f+.06,{c:.035});box('plate',2.24,.08,.34,0,.50,b-.14);box('chr',2.24,.12,.04,0,.50,b-.32,{c:.012});
 for(const x of[-.72,0,.72])box('blk',.010,1.75,.008,x,1.78,b,{c:0});for(const s of[-1,1]){box('chr',.03,.40,.03,s*.09,1.14,b-.03);box('chr',.02,.10,.05,s*.70,1.1,b-.01);box('chr',.02,.10,.05,s*.70,2.4,b-.01)}box('blk',1.46,.010,.008,0,2.66,b,{c:0});box('pl',.32,.16,.02,0,.76,b-.008);
 box('steel',.9,.16,.7,0,2.91,-1.7,{c:.03});box('blk',.7,.02,.5,0,3.0,-1.7,{c:0});cyl('steel',.05,.16,1.02,.38,-.9,'x',8);K.cabina={W2,wt:W2,y0:.45,ya,top:1.27,yt:2.075,cb:1.05,ct:.97,ztf:2.42,zt0:1.88,zbr:1.05,zb1:1.05,portas:[[wz[0]-ah,1.18,2.345,1.835,1.21,1.20]],arco:[2.30,ya+.04],cor:C,car:true,furg:2};K.info={};return K}

/* pick-up de apoio com armários de alumínio (FDNY · Apoio) */
function apoio(cor){const D={L:5.8,W:2.15,bh:.80,by:.85,cl:1.7,cz:1.05,ch:.78,cw:2.02,wh:.78,wx:1.85};const K=carro('pickup',cor,D,{teto:0xf3f3f0,rod:0}),{box,cyl}=K,C=String(cor),W2=1.075;
 for(const s of[-1,1]){box(C,.42,.86,2.72,s*(W2-.205),1.68,-1.46,{c:.02});for(let i=0;i<2;i++){const z=-.76-i*1.30;box('blk',.010,.66,1.16,s*(W2+.006),1.66,z,{c:0});box('steel',.024,.62,1.12,s*(W2+.012),1.66,z,{c:.008});for(let k=0;k<7;k++)box('dark',.008,.008,1.10,s*(W2+.026),1.40+k*.085,z,{c:0});box('chr',.03,.05,.16,s*(W2+.032),1.39,z)}box('steel',.06,.06,2.72,s*.98,2.17,-1.46);for(const z of[-.15,-1.4,-2.75])box('steel',.06,.14,.06,s*.98,2.12,z);box('chr',.03,.05,2.72,s*(W2+.004),2.105,-1.46)}
 for(const z of[-.15,-2.75])box('steel',2.0,.06,.06,0,2.17,z);box('plate',1.3,.03,2.7,0,1.33,-1.46);for(const x of[-.35,.0,.35])box('0xd6a92a',.22,.20,1.2,x,1.45,-1.9,{c:.05});cyl('chr',.09,.7,.3,1.45,-.6,'z',10);
 for(const x of[-.28,.28])box('steel',.05,.08,3.1,x,2.24,-1.4,{c:.008});for(let i=0;i<9;i++)box('steel',.56,.03,.035,0,2.24,-2.8+i*.35,{c:0});return K}

/* autocarro da cidade: branco, faixa azul do original, janelas grandes */
function autocarro(lite=false){const K=kit(lite),{box,cyl,cunha,hexa}=K,det=!lite,W=2.55,W2=1.275,L2=5.8,C=String(0xf2f2ee),AZ=String(0x1d4fa0),wz=[3.8,-3.8],R=.46,ah=.58,ya=1.02;
 for(const[a,c]of[[L2,3.8+ah],[3.8-ah,-3.8+ah],[-3.8-ah,-L2]])box(C,W,ya-.38,a-c,0,(ya+.38)/2,(a+c)/2,{c:.02});box('blk',2.0,.6,11.2,0,.7,0,{c:0});box(C,W,1.62-ya+.02,L2*2,0,(1.62+ya)/2,0,{c:.02});box('glass',W-.03,.98,L2*2-.05,0,2.07,0,{c:.02});box(AZ,W,.46,L2*2,0,2.76,0,{c:.09});const AM_=String(0xf2c21a);box(String(0xdadad6),W-.35,.08,L2*2-.5,0,3.01,0,{c:.02});
 for(const s of[-1,1]){const X=s*(W2+.004);box(AZ,.012,1.175-ya,L2*2-.04,X,(1.175+ya)/2,0,{c:0});box(AM_,.013,.06,L2*2-.04,X,1.215,0,{c:0});for(const[a,c]of[[L2-.02,3.8+ah],[3.8-ah,-3.8+ah],[-3.8-ah,-L2+.02]])box(AZ,.012,ya-.40,a-c,X,(ya+.40)/2,(a+c)/2,{c:0});
  const N=lite?6:8;for(let i=0;i<=N;i++)box(C,.035,1.0,.10,s*(W2-.012),2.07,-5.45+i*(9.7/N),{c:.004});box(C,.035,1.0,.12,s*(W2-.012),2.07,L2-.08);
  if(det){for(let i=0;i<8;i++)box('blk',.014,.022,1.10,s*(W2-.008),2.28,-4.84+i*1.2125,{c:0});for(const y of[.62,1.30,1.45])box('steel',.012,.016,L2*2-.2,s*(W2+.002),y===.62?.60:y,0,{c:0})}
  /* rodas e arcos */for(const z of wz){box('blk',.30,ya-.40,ah*2,s*(W2-.18),(ya+.40)/2,z,{c:0});if(det){box('blk',.05,.05,ah*2+.05,s*(W2-.004),ya,z);}roda(K,s,s*(W2-.18),z,R,.30,4,'steel')}
  box(s>0?'ambL':'ambR',.014,.06,.16,X,1.36,5.2);box('ambL',.014,.06,.16,X,1.36,0);box('tail',.014,.06,.16,X,1.36,-5.5);
  /* espelhos */box('blk',.05,.05,.34,s*(W2+.03),2.35,L2+.12);box('blk',.20,.42,.10,s*(W2+.10),2.18,L2+.26,{c:.03});if(det)box('glass',.16,.36,.01,s*(W2+.10),2.18,L2+.205,{c:0});
  /* frente */box('glass',1.13,1.0,.03,s*.60,2.02,L2+.004,{c:.01});box('blk',.62,.24,.03,s*.88,.92,L2+.004,{c:.01});for(const x of[.76,.99]){cyl('chr',.095,.03,s*x,.92,L2+.014,'z',12);cyl('head',.078,.03,s*x,.92,L2+.022,'z',12)}box(s>0?'ambL':'ambR',.16,.09,.04,s*1.06,1.18,L2+.008);box('blk',.03,.72,.025,s*.45,1.86,L2+.03,{rz:s*.5,c:0});
  /* traseira */box('tail',.20,.24,.05,s*1.07,1.42,-L2-.01,{c:.02});box(s>0?'ambL':'ambR',.20,.18,.05,s*1.07,1.18,-L2-.01,{c:.02});box('rev',.20,.12,.05,s*1.07,1.0,-L2-.01);box('tail',.12,.08,.04,s*1.02,2.82,-L2-.006)}
 /* portas do lado direito */
 for(const z of[5.02,-1.15]){box('blk',.02,2.22,1.12,-W2+.0,1.52,z,{c:0});for(const k of[-1,1]){box('glass',.03,1.86,.44,-W2-.002,1.60,z+k*.27,{c:.004});if(det){box('steel',.034,.05,.50,-W2-.002,.62,z+k*.27);box('blk',.034,.5,.03,-W2-.006,1.35,z+k*.10,{c:0})}}box('blk',.03,2.22,.03,-W2-.004,1.52,z,{c:0})}
 /* letreiro, para-choques, motor, ar condicionado */
 box('blk',1.95,.36,.04,0,2.74,L2+.004,{c:.01});box('sinal',1.6,.22,.02,0,2.74,L2+.022,{c:0});for(const s of[-1,1])box('blk',W+.04,.24,.18,0,.55,s*(L2+.06),{c:.04});box('blk',.05,1.0,.035,0,2.02,L2+.006,{c:0});
 box('dark',1.75,.62,.03,0,1.30,-L2-.004);if(det){for(let i=0;i<9;i++)box('blk',1.68,.03,.02,0,1.05+i*.062,-L2-.022,{c:0});box('chr',.30,.17,.03,.0,1.72,-L2-.004);box('pl',.32,.16,.02,0,.80,-L2-.01);for(let i=0;i<5;i++)box('ambL',.10,.05,.05,-.8+i*.4,2.99,L2-.12,{c:.012})}
 box('dark',2.0,.62,.04,0,2.34,-L2-.004,{c:.02});box(String(0xdadad6),1.7,.22,2.4,0,3.10,-3.6,{c:.05});box(String(0xdadad6),.8,.12,.8,0,3.08,.4,{c:.03});box(String(0xdadad6),.8,.12,.8,0,3.08,3.2,{c:.03});K.cabina={W2,wt:W2,y0:.38,ya,top:1.60,yt:2.565,cb:1.262,ct:1.255,ztf:5.80,zt0:5.76,zbr:-5.78,zb1:-5.78,portas:[[5.585,4.455,5.585,5.585,4.455,4.455]],lados:[-1],cx:.62,cor:'1579551',car:true,furg:5,bus:1};K.info={};return K}

/* blindado da ESU */
function blindado(){const K=kit(false),{box,cyl,cunha,hexa}=K,C=String(0x1c2230),D2=String(0x262d3b),W=2.5,W2=1.25,wz=[2.15,-2.0],R=.55,ya=1.18,ah=.64;
 for(const[a,c]of[[3.2,2.15+ah],[2.15-ah,-2.0+ah],[-2.0-ah,-3.05]])if(a-c>.02)box(C,W,ya-.55,a-c,0,(ya+.55)/2,(a+c)/2);box('blk',1.7,.6,6,0,.8,.05,{c:0});
 cunha(C,W2,ya,3.2,1.5,W2*.94,1.50,1.66,3.12,1.5);hexa(C,[[W2,ya,1.55],[-W2,ya,1.55],[-W2,ya,-3.05],[W2,ya,-3.05]],[[W2,2.45,1.55],[-W2,2.45,1.55],[-W2,2.45,-3.05],[W2,2.45,-3.05]]);hexa(C,[[W2,2.45,1.55],[-W2,2.45,1.55],[-W2,2.45,-3.05],[W2,2.45,-3.05]],[[W2*.84,3.0,1.25],[-W2*.84,3.0,1.25],[-W2*.84,3.0,-3.0],[W2*.84,3.0,-3.0]]);
 for(const s of[-1,1]){for(const k of[-1,1]){box('blk',.95,.06,.05,s*.56,2.12+k*.22,1.56,{c:.01});box('blk',.06,.50,.05,s*.56+k*.445,2.12,1.56,{c:.01})}box('glass',.84,.40,.04,s*.56,2.12,1.575);for(const z of[.75,-.55,-1.85]){for(const k of[-1,1]){box('blk',.04,.05,.72,s*W2,2.12+k*.155,z,{c:.008});box('blk',.04,.36,.06,s*W2,2.12,z+k*.33,{c:.008})}box('glass',.05,.26,.60,s*(W2+.002),2.12,z);cyl('steel',.05,.05,s*(W2+.01),1.86,z,'x',8)}
  for(const z of[1.35,.18])box('blk',.012,1.35,.02,s*(W2+.002),1.75,z,{c:0});for(const y of[1.3,2.1])for(const z of[1.30])box('steel',.05,.14,.08,s*(W2+.01),y,z);box('blk',.04,.05,.2,s*(W2+.02),1.62,.32);box('plate',.26,.05,1.7,s*(W2-.02),.62,.05);box('blk',.06,.06,ah*2+.06,s*(W2+.0),ya+.0,wz[0]);box('blk',.06,.06,ah*2+.06,s*W2,ya,wz[1]);
  for(const z of wz){box('blk',.3,.57,ah*2,s*(W2-.25),.865,z,{c:0});roda(K,s,s*(W2-.12),z,R,.40,4,'dark')}for(let i=0;i<9;i++)box(D2,.02,.03,.03,s*(W2+.002),2.40,1.3-i*.5,{c:0});
  cyl('blk',.15,.05,s*.95,1.30,3.20,'z',12);cyl('head',.11,.04,s*.95,1.30,3.235,'z',12);box(s>0?'ambL':'ambR',.16,.08,.04,s*.95,1.10,3.21);box('tail',.20,.12,.05,s*1.05,1.55,-3.07);box(s>0?'ambL':'ambR',.20,.09,.05,s*1.05,1.42,-3.07);box('blk',.05,.05,.3,s*1.25,1.9,1.6);box('blk',.22,.36,.08,s*1.42,2.0,1.66,{c:.02});
  for(const z of[1.0,-2.6]){box('blk',.22,.14,.12,s*.85,3.07,z);box('flood',.18,.10,.02,s*.85,3.07,z+.065)}box('steel',.03,1.1,.03,s*.62,2.0,-3.12)}
 for(let i=0;i<8;i++)box('blk',1.5,.03,.03,0,1.18+i*.055,3.19,{c:0});box('blk',2.64,.36,.30,0,.80,3.28,{c:.03});for(const x of[-.7,0,.7])box('blk',.10,.78,.10,x,1.16,3.40,{c:.02});box('blk',2.5,.10,.10,0,1.52,3.40);box('steel',.5,.16,.14,0,.78,3.46);box('blk',2.56,.30,.24,0,.62,-3.12);box('plate',1.4,.05,.4,0,.62,-3.28);
 box('blk',1.24,1.62,.03,0,1.86,-3.055);box(D2,1.16,1.54,.04,0,1.86,-3.07,{c:.02});box('blk',.05,.05,.04,0,1.7,-3.10);cyl(D2,.62,.18,0,3.09,-.6,'y',12);cyl('blk',.40,.10,0,3.22,-.6,'y',12);box(D2,.9,.34,.06,0,3.34,-.22);for(const s of[-1,1])box(D2,.06,.34,.7,s*.45,3.34,-.55);cyl('blk',.012,1.2,-.9,3.55,-2.6,'y',5,.004);K.cabina={W2,wt:W2,y0:.60,ya,top:1.86,yt:2.42,cb:1.24,ct:1.23,ztf:1.585,zt0:1.52,zbr:-.9,zb1:-.9,portas:[[1.35,.18,1.35,1.35,.18,.18]],cor:C,car:true,furg:3};K.info={};return K}
window.VEIC={TRAS,redondo,QR,pneuGeo(){const K=kit(false);redondo(K,'rub',1,1,0,0,0,.045);return K.leve()},LITE,janteGeo,kit,carro,classico,umm,carrinha,ambul,apoio,autocarro,blindado,roda,luzes,mat,M,cvs,EST};
})();
