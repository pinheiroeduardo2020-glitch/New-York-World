/* New York World Remaster: motor de luz e materiais novo por cima do jogo (three.js r128) */
(()=>{'use strict';
const T=THREE,V3=T.Vector3,V4=T.Vector4,NL=14;
const vv=n=>Array.from({length:n},()=>new V4());
/* uniforms partilhados por todos os materiais: os arrays são copiados por referência, por isso basta mudar os vetores */
const G=vv(8),LP=vv(NL),LC=vv(NL),LD=vv(NL),TX=[null,null],NEM=9,QP=vv(NEM);
{const d=new T.DataTexture(new Uint8Array(4),1,1,T.RGBAFormat);d.needsUpdate=true;TX[0]=d}
const NYR=window.NYR={kinds:new Map(),lights:[],ctx:null,G,q:2,lampR:{x:0,z:0,s:1,w:1,h:1}};
/* ---------- tudo passa a ser calculado em luz linear (as cores do jogo ficam iguais) ---------- */
const S=T.ShaderChunk,L=T.ShaderLib,lin=x=>`pow(max(${x},vec3(0.)),vec3(2.2))`;
S.map_fragment=S.map_fragment.replace('diffuseColor *= texelColor;','texelColor.rgb='+lin('texelColor.rgb')+';\n#ifndef NY_NOMAP\ndiffuseColor *= texelColor;\n#endif');
S.map_particle_fragment=S.map_particle_fragment.replace('diffuseColor *= mapTexel;','mapTexel.rgb='+lin('mapTexel.rgb')+';\ndiffuseColor *= mapTexel;');
S.color_fragment=S.color_fragment.replace('diffuseColor *= vColor;','diffuseColor *= vec4('+lin('vColor.rgb')+',vColor.a);').replace('diffuseColor.rgb *= vColor;','diffuseColor.rgb *= '+lin('vColor')+';');
S.emissivemap_fragment=S.emissivemap_fragment.replace('totalEmissiveRadiance *= emissiveColor.rgb;','totalEmissiveRadiance *= '+lin('emissiveColor.rgb')+';')+'\n#ifdef NY_STD\ntotalEmissiveRadiance=mix(totalEmissiveRadiance,nyE,nyEo);\n#ifdef NY_GX\n{vec2 c_=vUv*vec2(NY_GX,NY_GY),a_=fwidth(c_),i_=floor(c_);float p_=dot(vNW.xz,nyN.xz)*.037,f_=smoothstep(.3,.9,a_.x);totalEmissiveRadiance*=mix(nyPiso(i_,p_,f_)*1.5,vec3(.66,.56,.42)*(.08+.9*nyZona(i_,p_)),smoothstep(.5,1.2,a_.y));}\n#endif\n#endif';
S.fog_fragment=S.fog_fragment.replace('smoothstep( fogNear, fogFar, fogDepth )','nyFog(fogDepth)').replace('fogColor, fogFactor',lin('fogColor')+', fogFactor');
S.fog_pars_fragment+='\n#if defined(USE_FOG)&&!defined(FOG_EXP2)\nfloat nyFog(float d){float x=max(0.,d-fogNear)/(fogFar-fogNear);return clamp(1.-exp(-x*x*2.6-x*.55),0.,1.);}\n#endif';
for(const k in L){const s=L[k];if(!s||!s.fragmentShader)continue;s.fragmentShader=s.fragmentShader.replace(/vec4 diffuseColor = vec4\( diffuse, opacity \);/,'vec4 diffuseColor = vec4('+lin('diffuse')+',opacity);').replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance = '+lin('emissive')+';')}
/* ---------- posição no mundo ---------- */
S.project_vertex+='\n#ifdef NY_STD\n#if defined(NY_K)&&NY_K==13\nvR=aR;vP=position;\n#endif\n#if defined(NY_K)&&(NY_K==1||NY_K==2)\nvFN=vec3(0.,0.,aN);\n#elif defined(NY_K)&&NY_K==9\nvFN=vec3(0.);\n#ifdef USE_INSTANCING\n{vec3 sc_=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));bool lx_=abs(normal.x)>.5;float W_=lx_?sc_.z:sc_.x,p_=lx_?position.z:position.x,n_=max(1.,floor(W_/3.+.5));if(sc_.y>2.)vFN=vec3((p_+.5)*n_*3.,position.y*max(1.,floor(sc_.y/3.12))*3.5,n_);}\n#endif\n#endif\n{vec4 nyw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nnyw=instanceMatrix*nyw;\nvNS=fract(instanceMatrix[3].xz*.137);\n#else\nvNS=vec2(0.);\n#endif\nvNW=(modelMatrix*nyw).xyz;}\n#endif';
const NOISE=`float nh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float nh3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(nh(i),nh(i+vec2(1,0)),f.x),mix(nh(i+vec2(0,1)),nh(i+1.),f.x),f.y);}
float gr_(vec2 p){return nn(p*23.);}
float nf(vec2 p){return nn(p)*.5+nn(p*2.03+7.1)*.27+nn(p*4.1+3.7)*.15+nn(p*8.3)*.08;}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(nh3(i),nh3(i+vec3(1,0,0)),f.x),mix(nh3(i+vec3(0,1,0)),nh3(i+vec3(1,1,0)),f.x),f.y),mix(mix(nh3(i+vec3(0,0,1)),nh3(i+vec3(1,0,1)),f.x),mix(nh3(i+vec3(0,1,1)),nh3(i+1.),f.x),f.y),f.z);}`;
NYR.NOISE=NOISE;
/* céu analítico: usado no fundo e nos reflexos */
const SKY=`uniform vec4 nyG[8];
vec3 nySky(vec3 d){float y=max(d.y,0.),day=nyG[0].x,dusk=nyG[0].y,ov=max(nyG[1].x,nyG[1].y);vec3 s=nyG[2].xyz;float m=max(dot(d,s),0.);
vec3 z=mix(vec3(.0022,.0034,.0085),vec3(.075,.19,.52),day),h=mix(vec3(.020,.021,.030),vec3(.50,.66,.86),day);
z=mix(z,vec3(.05,.06,.17),dusk*.7);h=mix(h,vec3(.95,.38,.13)*(.45+.9*pow(m,2.)),dusk*.85);
vec3 c=mix(h,z,pow(smoothstep(0.,1.,y),.42));c+=vec3(1.,.72,.42)*(pow(m,6.)*.22+pow(m,60.)*.5)*(day*.7+dusk)*(1.-ov*.9);
c+=vec3(.085,.045,.020)*exp(-y*6.)*(1.-day)*(1.-dusk);
{float cz=dot(c,vec3(.25,.5,.25));c=mix(c,vec3(cz)*vec3(1.02,1.,.97),.26*day*(1.-dusk*.6));}vec3 g=mix(vec3(.030,.026,.026),vec3(.36,.40,.45),day);return mix(c,g*(1.-.35*y),ov*.92);}`;
const VPARS='\n#ifdef NY_STD\nvarying vec3 vNW;varying vec2 vNS;\n#if defined(NY_K)&&NY_K==13\nattribute vec2 aR;varying vec2 vR;varying vec3 vP;\n#endif\n#if defined(NY_K)&&(NY_K==1||NY_K==2||NY_K==9)\n#if NY_K!=9\nattribute float aN;\n#endif\nvarying vec3 vFN;\n#endif\n#endif\n';
/* ---------- materiais: relevo, desgaste, janelas, asfalto molhado ---------- */
const FPARS=`#define NY_STD
varying vec3 vNW;varying vec2 vNS;
#if NY_K==13
varying vec2 vR;varying vec3 vP;
#endif
uniform vec4 nyP[${NL}];uniform vec4 nyC[${NL}];uniform vec4 nyD[${NL}];uniform sampler2D nyT[2];uniform vec4 nyQ[${NEM}];
${SKY}
${NOISE}
vec3 nyE;float nyEo,nyWet,nyAO,nyGl;vec3 nyN;
vec3 nyBump(vec3 n,float h,float k){vec3 p=vNW,dx=dFdx(p),dy=dFdy(p);float a=dFdx(h),b=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);vec3 g=sign(d)*(a*r1+b*r2);return normalize(abs(d)*n-k*g+1e-9*n);}
float nyLn(float x,float w,float aa){return smoothstep(w+aa,max(w-aa,0.),abs(x));}
vec3 nyEnv(vec3 r,float ro,vec3 p){vec3 a=nySky(normalize(vec3(r.x,abs(r.y)+.02+ro*.25,r.z)));
 /* prédios do outro lado da rua, desfocados */
 float an=atan(r.z,r.x)*9.+floor(p.x/60.)*2.3+floor(p.z/60.)*4.1;float hb=.12+.55*nh(vec2(floor(an),3.7));float b=smoothstep(hb+.04+ro*.4,hb-.04-ro*.4,r.y);
 vec3 bc=mix(vec3(.010,.009,.009),vec3(.17,.155,.145),nyG[0].x)*(.6+.8*nh(vec2(floor(an),9.)));
 vec2 wq=vec2(an*5.,r.y*46.),wf=abs(fract(wq)-.5);float wa=clamp(max(fwidth(wq.x),fwidth(wq.y)),0.,1.);float wl=mix(step(.62,nh(floor(wq)))*smoothstep(.46,.20,wf.x)*smoothstep(.46,.20,wf.y),.12,smoothstep(.25,.9,wa))*(1.-nyG[0].x)*.26*smoothstep(.17,.06,ro)*(1.-min(nyWet*2.,1.));bc+=vec3(1.,.66,.34)*wl;
 a=mix(a,bc,b*.92);return mix(a,mix(vec3(.012),vec3(.13,.125,.12),nyG[0].x),smoothstep(.02,-.25,r.y));}`;
/* fachadas: u,v em metros */
const FACADE=`
#if NY_K==1||NY_K==2||NY_K==9
varying vec3 vFN;
#define NYFN vFN.z
#else
#define NYFN 0.
#endif
/* escritórios à noite: empresas que ocupam vários pisos, andares inteiros acesos, pisos às escuras, salas soltas e tons quentes e frios */
float nyZona(vec2 id,float pl){return smoothstep(.30,.72,nn(vec2(id.x*.037+pl*9.,id.y*.15+pl*5.))*.62+nn(vec2(id.y*.31+pl*3.,pl*7.+4.))*.38);}
vec3 nyPiso(vec2 id,float pl,float fa){float fl=id.y,h1=nh(vec2(fl*1.37+3.,17.)),h2=nh(vec2(fl*2.11+1.,71.)),z=nyZona(id,pl);
 float run=nn(vec2(id.x*mix(.035,.31,h2*h2)+h1*83.+fl*5.3,fl*3.71+pl)),on=step(mix(.92,.36,z)+(h1-.5)*.30,run);on=max(on*step(.18,nh(vec2(fl*1.9,19.))),step(.965,h2)*step(.2,z));
 on=max(on*mix(step(.24,nh(id)),.76,fa),step(.982,nh(id+7.))*(1.-fa));
 float br=(.24+1.05*pow(nh(vec2(floor(id.x*.13+h2*9.),fl+31.)),1.5))*mix(.6+.8*nh(id+3.),1.,fa);
 return mix(vec3(1.,.78,.46),vec3(.84,.94,1.),step(.64,nh(vec2(floor(id.x*.06+h1*5.),fl+9.))))*on*br;}
void nyFacade(inout vec4 col,inout float ro,inout float me,inout vec3 n,vec2 uv,float glass,float seed,float night){
 vec2 cs=glass>.5?vec2(1.5,3.5):vec2(3.,3.5);vec2 c=uv/cs,id=floor(c),f=fract(c);vec2 aa=fwidth(c)*.75;float far=smoothstep(.22,.75,max(aa.x,aa.y));
 float dist=length(cameraPosition-vNW);vec3 wall=col.rgb;float nz=nf(vNW.xz*.11+vNW.y*.07+seed*9.);
 float gnd=(1.-smoothstep(3.7,3.75,vNW.y))*step(-.5,NYFN);
 if(glass<.5){
  /* tijolo ou pedra conforme a cor */
  float brick=smoothstep(1.45,1.9,wall.r/max(wall.b,.002));vec2 b=uv/vec2(.44,.15);b.x+=.5*mod(floor(b.y),2.);vec2 bf=fract(b),ba=fwidth(b);float bk=1.-smoothstep(.10,.38,max(ba.x,ba.y));
  float mort=max(nyLn(bf.x-.5>0.?bf.x-1.:bf.x,.05,ba.x),nyLn(bf.y-.5>0.?bf.y-1.:bf.y,.09,ba.y))*bk*brick;
  float bh=nh(floor(b));wall*=mix(1.,.72+.56*bh,bk*brick);wall=mix(wall,vec3(.20,.185,.165),mort*.75);wall=mix(wall,vec3(.20,.185,.165),.27*(1.-bk)*brick);{vec2 g_=uv/vec2(1.76,.60);g_.x+=.5*mod(floor(g_.y),2.);vec2 ga=fwidth(g_);wall*=1.+(nh(floor(g_))-.5)*.30*brick*(1.-bk)*(1.-smoothstep(.15,.6,max(ga.x,ga.y)));}
  vec2 st=uv/vec2(1.5,.875);vec2 sf=fract(st),sa=fwidth(st);float jn=max(nyLn(sf.x-.5>0.?sf.x-1.:sf.x,.012,sa.x),nyLn(sf.y-.5>0.?sf.y-1.:sf.y,.02,sa.y))*(1.-brick)*(1.-smoothstep(.12,.45,max(sa.x,sa.y)));wall*=1.-.45*jn;wall*=mix(.90+.2*nh(floor(st)),1.,brick);
  /* janela */
  vec2 w=(f-.5)*cs;w.y-=.05;vec2 hs=vec2(.72,1.02)*(.92+.12*nh(vec2(seed*91.,3.)));vec2 e=abs(w)-hs;vec2 ea=aa*cs;
  float win=smoothstep(ea.x,-ea.x,e.x)*smoothstep(ea.y,-ea.y,e.y);float fr=win*max(max(smoothstep(-.09-ea.x,-.09+ea.x,e.x),smoothstep(-.09-ea.y,-.09+ea.y,e.y)),nyLn(w.y,.045,ea.y));
  float sill=smoothstep(.12+ea.x,.12-ea.x,e.x)*step(0.,e.y)*smoothstep(.16+ea.y,.16-ea.y,e.y)*step(w.y,0.);float lint=smoothstep(.1+ea.x,.1-ea.x,e.x)*step(0.,e.y)*smoothstep(.24+ea.y,.24-ea.y,e.y)*step(0.,w.y);
  float under=smoothstep(hs.x+.16,hs.x-.30,abs(w.x))*smoothstep(-hs.y-1.1,-hs.y,w.y)*step(w.y,-hs.y)*(.25+.75*nn(vec2(uv.x*5.,id.y*3.1)+seed*19.))*(1.-far*.8);
  float drip=smoothstep(.35,.75,nn(vec2(uv.x*2.3,uv.y*.12)+seed*50.))*smoothstep(hs.x+.3,hs.x-.1,abs(w.x));wall*=1.-.22*drip;
  wall*=.78+.44*nz;{float dl=.45+.55*nh(vec2(seed*13.,5.)),e1=nn(vec2(uv.x*.85,uv.y*.040)+seed*31.),e2=nn(vec2(uv.x*4.3,uv.y*.13)+seed*7.),es=smoothstep(.44,.86,e1*.60+e2*.40),fu=.55*exp(-max(vNW.y,0.)*.20)+.22*smoothstep(.45,.75,nn(uv*vec2(.10,.16)+seed*3.));wall=mix(vec3(dot(wall,vec3(.3,.55,.15)))*vec3(1.04,.99,.90),wall,.84);wall=mix(wall,wall*vec3(.44,.40,.35)+vec3(.004,.0036,.003),clamp((es*.80+under*.62+fu)*dl,0.,.82));}wall=mix(wall,wall*.62,smoothstep(6.,0.,vNW.y)*.35);
  vec3 trim=mix(wall*1.25+.02,vec3(.42,.39,.34),brick*.7);wall=mix(wall,trim,max(sill,lint)*(1.-far));
  float hgt=-mort*.012-jn*.012+max(sill,lint)*.05+win*-.12;if(dist<140.&&gnd<.5)n=nyBump(n,hgt,(1.-smoothstep(60.,140.,dist))*(1.-win));
  float W=win*(1.-fr),R=nh(id+seed*37.);
  /* interior: cortinas, estores e luz */
  vec3 V=normalize(vNW-cameraPosition);vec3 tg=normalize(vec3(-n.z,0.,n.x));float cu=step(.45,nh(id+seed*11.));vec2 iw=w/hs;float bl=smoothstep(1.-2.*nh(id*1.7+seed),1.02-2.*nh(id*1.7+seed),iw.y)*step(.35,nh(id*2.3+4.));
  float cur=max(cu*smoothstep(.55,.6,abs(iw.x)),bl);vec2 par=vec2(dot(V,tg),V.y)/max(-dot(V,n),.15);vec2 rm=iw*.5+par*.55;float ceil_=smoothstep(.35,.8,rm.y);
  /* cada casa tem a sua vida: divisões da mesma casa acendem juntas, há prédios mais acordados do que outros, escadas sempre acesas, televisões a piscar e luzes que se acendem e apagam com o tempo */
  float tt=nyG[3].x,mu=step(.82,nh(id+8.))*floor(tt/55.+nh(id+6.)),oc=.20+.36*nh(vec2(seed*53.,2.)),ap=floor((id.x+floor(nh(vec2(id.y,seed*7.))*3.))/mix(2.,3.,step(.5,nh(vec2(seed*29.,7.)))));
  float ac=step(1.-oc*1.15,nh(vec2(ap,id.y)+seed*21.)),lit=max(ac*step(.27,nh(id+seed*37.+mu*.37)),step(.95,nh(id+seed*41.+mu*.73)));
  float esc=step(.94,nh(vec2(id.x,seed*83.)))*step(.45,nh(vec2(seed*61.,9.)));lit=max(lit,esc)*night;
  float tv=step(.955,nh(id+seed*47.))*(1.-lit)*night*(.55+.45*nn(vec2(tt*2.3+R*90.,R*50.)))*(1.-far);
  vec3 warm=mix(vec3(1.,.60,.28),vec3(1.,.80,.55),nh(vec2(ap,id.y)+5.));warm=mix(warm,vec3(.75,.88,1.),step(.86,nh(vec2(ap,id.y)+9.)));warm=mix(warm,vec3(.80,.92,.74)*.62,esc);
  vec3 inl=warm*(.22+.80*pow(nh(id+2.),1.4))*(.55+.5*ceil_+.35*smoothstep(.25,.0,length(rm-vec2(.1,.55))))*mix(1.,.62,cur);
  float mullion=1.-.0*W;nyE+=inl*lit*W*mullion*(1.-far)*1.25+vec3(.30,.48,1.)*tv*W*.34;
  /* de longe a janela média */
  float avg=.31;nyE+=warm*.40*lit*avg*far*.9;
  vec3 gl=mix(vec3(.018,.022,.026),vec3(.22,.20,.17)*(.5+.5*nh(id+1.)),cur*.75);col.rgb=mix(wall,mix(vec3(.30,.28,.25)*(.5+nh(vec2(seed*71.,1.))),wall*.5,.35),fr);col.rgb=mix(col.rgb,gl,W);col.rgb=mix(col.rgb,mix(wall,vec3(.03),avg*.8),far);
  ro=mix(.88,.07,W*(1.-far));nyGl=max(W*(1.-far),far*.12);
  /* rés-do-chão: lojas e entradas */
  if(gnd>.5&&dist<260.){nyE=vec3(0.);float nw_=floor(NYFN+.5),st_=nw_>.5?floor(uv.x/192.+.001)*192.:0.,nb_=max(1.,floor(nw_*.5+.25)),bw=nw_>.5?nw_*3./nb_:6.;vec2 q=vec2((uv.x-st_)/bw,vNW.y);float si=nw_>.5?clamp(floor(q.x),0.,nb_-1.):floor(q.x);float x=(q.x-si-.5)*bw,y=vNW.y;si+=st_*.37;float gx=fwidth(uv.x),gy=fwidth(y);float t=nh(vec2(si,seed*53.));
   float pil=smoothstep(bw*.5-.28-gx,bw*.5-.28+gx,abs(x));float head=smoothstep(2.95-gy,2.95+gy,y);float base=smoothstep(.5+gy,.5-gy,y);
   float door=smoothstep(.62+gx,.62-gx,abs(x-1.7*(t>.5?1.:-1.)))*smoothstep(2.4+gy,2.4-gy,y);float sg=(1.-pil)*(1.-head)*max(1.-base,door);
   float fm=max(nyLn(fract(x/1.35+.5)-.5,.022,gx/1.35),nyLn(y-2.42,.04,gy))*sg;float shut=step(.80,t)*sg;float rib=.5+.5*sin(y*46.);
   vec3 pc=.03+.16*vec3(nh(vec2(si,seed*3.)),nh(vec2(si,seed*5.)),nh(vec2(si,seed*7.)));vec3 stc=mix(wall*.8,pc,.65)*(.8+.4*nz);col.rgb=mix(stc,wall*.75+.02,pil);
   vec3 shc=vec3(.16,.165,.17)*(.7+.35*rib*(1.-smoothstep(.02,.12,gy)));
   float on=night*step(t,.62)*(1.-shut);vec3 wc=mix(vec3(1.,.72,.42),vec3(.85,.93,1.),step(.5,nh(vec2(si,8.))));vec2 dq=vec2(x,y)+vec2(dot(V,tg),V.y)/max(-dot(V,n),.2)*1.1;float goods=step(.45,nh(floor(dq*vec2(2.6,2.2))+si))*step(dq.y,1.75)*step(.35,dq.y);
   vec3 inn=wc*(.38+.35*smoothstep(1.2,2.7,dq.y))*mix(1.,.45,goods);nyE=mix(nyE,inn*on*1.3,sg*(1.-fm)*(1.-shut));nyE*=1.-max(pil,head)*1.;
   col.rgb=mix(col.rgb,mix(vec3(.03,.035,.04),shc,shut),sg);col.rgb=mix(col.rgb,vec3(.05,.045,.04),fm*(1.-shut));ro=mix(.8,mix(.06,.55,shut),sg*(1.-fm));nyGl=sg*(1.-fm)*(1.-shut);
   n=nyBump(n,-sg*.10+shut*rib*.02,.8*(1.-smoothstep(30.,80.,dist)));}
 }else{
  vec2 w=(f-.5)*cs;vec2 ea=aa*cs;float mx=nyLn(abs(w.x)-cs.x*.5,.05,ea.x),my=nyLn(abs(w.y)-cs.y*.5,.42,ea.y);float R=nh(id*vec2(.5,1.)+seed*17.);vec3 lz=nyPiso(id+vec2(floor(seed*900.),0.),seed*31.,far)*night;
  vec3 V=normalize(vNW-cameraPosition);vec3 tg=normalize(vec3(-n.z,0.,n.x));vec2 rm=w/cs+vec2(dot(V,tg),V.y)/max(-dot(V,n),.15)*.4;float strip=smoothstep(.10,.04,abs(fract(rm.x*.5)-.5))*smoothstep(.15,.4,rm.y);
  float W=(1.-mx)*(1.-my);
  nyE+=lz*mix(W*(.20+.35*smoothstep(-.3,.5,rm.y)+strip*.9),.22,far);
  vec3 tint=mix(vec3(.030,.040,.046),wall*.35,.45);vec3 sp=mix(wall*.55,vec3(.06,.065,.07),.4)*(.85+.3*nh(id+4.));col.rgb=mix(mix(tint,sp,my),vec3(.16,.165,.17),mx*(1.-far));col.rgb=mix(col.rgb,mix(tint,sp,.28),far);
  col.rgb*=1.-.30*smoothstep(.45,.85,nn(vec2(uv.x*1.1,uv.y*.05)+seed*23.))*my;ro=mix(.32,.045,W);me=mix(.0,.0,W);nyGl=mix(.35,1.,max(W,far*.75));vec2 wob=vec2(nh(id+1.),nh(id+3.))-.5;n=normalize(n+(tg*wob.x+vec3(0.,wob.y,0.))*.022*(1.-far));
 }
}`;
const FMAT=`
#ifdef NY_STD
nyE=vec3(0.);nyEo=0.;nyWet=0.;nyAO=1.;nyGl=0.;
nyN=inverseTransformDirection(normal,viewMatrix);float nyV=length(cameraPosition-vNW);float nyR=nyG[1].x;
#if NY_K==9
/* telhado cinzento */ if(nyN.y>.5){float l_=dot(diffuseColor.rgb,vec3(.3,.59,.11));float n_=fract(sin(dot(vNS,vec2(41.3,17.7)))*913.7);diffuseColor.rgb=vec3(.150,.146,.142)*(.62+.75*n_)+vec3(l_)*.18;}
#endif
#if NY_K==1||NY_K==2||NY_K==9
 float night_=nyG[0].z;
 if(abs(nyN.y)<.5){vec2 q;
 #if defined(USE_UV)&&NY_K!=9
  q=vUv*vec2(12.,14.);
 #else
  #if NY_K==9
  if(vFN.z>.5)q=vFN.xy;else
  #endif
  q=vec2(dot(vNW.xz,normalize(vec2(-nyN.z,nyN.x)))+7.,vNW.y);
 #endif
  float sd=floor(fract(diffuseColor.r*31.7+diffuseColor.g*17.3+vNS.x*3.1+vNS.y*5.3+floor(dot(vNW.xz,nyN.xz)/14.+.37)*.37)*47.+.31)*.021+.013;
  nyFacade(diffuseColor,roughnessFactor,metalnessFactor,nyN,q,float(NY_K==2),sd,night_);nyEo=1.;nyAO=mix(.5,1.,smoothstep(0.,26.,vNW.y));
 }else{float r=nf(vNW.xz*.35);diffuseColor.rgb*=.50+.74*r;diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.49,.45),smoothstep(.50,.72,nf(vNW.xz*.075+11.))*.75);vec2 g=fract(vNW.xz/2.4)-.5;diffuseColor.rgb*=1.-.35*(1.-smoothstep(0.,.03+fwidth(vNW.x)*.5,min(abs(abs(g.x)-.5),abs(abs(g.y)-.5))))*(1.-smoothstep(60.,200.,nyV));roughnessFactor=mix(.95,.25,nyR*smoothstep(.45,.6,r));nyEo=1.;}
#elif NY_K==3||NY_K==4||NY_K==10
 {vec2 p=vNW.xz;float near=1.-smoothstep(25.,110.,nyV);float big=nf(p*.045),mid=nf(p*.6);
  #if NY_K==3
   float gr=mix(.5,nn(p*38.)*.6+nn(p*81.)*.4,1.-smoothstep(6.,34.,nyV));diffuseColor.rgb*=vec3(.43,.44,.46);diffuseColor.rgb*=.80+.26*big+.12*mid;diffuseColor.rgb*=.72+.56*gr;
   /* remendos, fendas e manchas de óleo */
   vec2 pc=p*.09;float pt=step(.80,nh(floor(pc)))*step(.12,fract(pc.x))*step(.2,fract(pc.y));float ck=abs(nf(p*.23+31.)-.5);ck=(1.-smoothstep(.0,.0035+nyV*.0004,ck))*smoothstep(.5,.62,nf(p*.06+50.));diffuseColor.rgb*=1.-.20*ck*near;
   diffuseColor.rgb*=1.-.13*smoothstep(.56,.80,nf(p*.35+9.));diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.76,.70),smoothstep(.42,.70,nf(p*.028+4.)));roughnessFactor=.86-.12*mid;nyN=nyBump(nyN,gr*.0045-ck*.006,near);
  #elif NY_K==10
   /* tinta de estrada: gasta pelos pneus, estalada e suja; não tem luz própria */
   vec3 tin=diffuseColor.rgb*.45;float suj=nf(p*.55+7.),des=nf(p*.23+21.),gr=mix(.5,nn(p*46.)*.6+nn(p*95.)*.4,1.-smoothstep(5.,26.,nyV));tin*=.70+.42*suj;tin*=.86+.28*gr;
   float fal=smoothstep(.60,.70,nf(p*3.1)*.55+nf(p*9.)*.30+.34*des);float est=1.-smoothstep(.0,.012+nyV*.0009,abs(nf(p*vec2(1.9,1.1)+nf(p*7.)*.22+13.)-.5));est*=smoothstep(.46,.60,nf(p*.8+3.));float ras=smoothstep(.50,.74,des)*.45;
   float some=clamp(max(max(fal*.50,est*.30*near),ras*.7),0.,.6);diffuseColor.rgb=mix(tin,vec3(.050,.050,.053)*(.6+.8*gr),some);roughnessFactor=mix(.70,.88,some);nyN=nyBump(vec3(0.,1.,0.),gr*.003-some*.004,near);
  #else
   vec2 s=p/1.5;vec2 sf=abs(fract(s)-.5),sa=fwidth(s);float jt=max(smoothstep(.5-.016-sa.x,.5-.008,sf.x),smoothstep(.5-.016-sa.y,.5-.008,sf.y))*(1.-smoothstep(.15,.6,max(sa.x,sa.y)));diffuseColor.rgb*=.62;diffuseColor.rgb*=.80+.34*nh(floor(s))*near+.25*mid-.12;diffuseColor.rgb*=1.-.5*jt;{float mn_=nf(p*.17+5.),mf=nn(p*1.9+8.);diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.47,.43),smoothstep(.46,.70,mn_)*.62+smoothstep(.66,.88,mf)*.20);float rc=abs(nf(p*.55+17.)-.5);diffuseColor.rgb*=1.-.40*(1.-smoothstep(.0,.004+nyV*.0005,rc))*smoothstep(.48,.62,nf(p*.12+2.))*near;vec2 lp=p*.62,li=floor(lp);float lh=nh(li+3.);if(lh>.955){vec2 lo=fract(lp)-.5-(vec2(nh(li+7.),nh(li+13.))-.5)*.6;float la=lh*400.;lo=mat2(cos(la),-sin(la),sin(la),cos(la))*lo;float lw=smoothstep(.012,.0,max(abs(lo.x)-.07,abs(lo.y)-.10));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.40,.35),vec3(.24,.17,.09),step(.5,nh(li+21.)))*(.7+.5*gr_(p)),lw*near);}}
   float gum=step(.93,nh(floor(p*3.1)))*smoothstep(.16,.08,length(fract(p*3.1)-.5));diffuseColor.rgb*=1.-.45*gum*near;float gr=mix(.5,nn(p*50.),near);diffuseColor.rgb*=.88+.24*gr;roughnessFactor=.82;nyN=nyBump(nyN,-jt*.012+gr*.003,near);
  #endif
  /* chuva: tudo escuro e brilhante, com poças nas zonas baixas */
  float pud=smoothstep(.50,.66,nf(p*.13+3.3)+.10*mid)*nyR;float wt=nyR;diffuseColor.rgb*=mix(1.,.46,wt);
  vec3 up=vec3(0.,1.,0.);vec2 rp=vec2(0.);if(nyR>.05&&nyV<26.){for(int i=0;i<2;i++){vec2 q=p*(1.6+float(i)*.9)+float(i)*7.;vec2 c=floor(q);float h=nh(c+float(i)*13.);float t=fract(nyG[3].x*(.8+h*.5)+h*7.);vec2 d=fract(q)-.5-.3*(vec2(h,nh(c+5.))-.5);float l=length(d);rp+=normalize(d+1e-4)*sin((l-t*.5)*48.)*smoothstep(.09,.0,abs(l-t*.5))*(1.-t);}}
  nyN=normalize(mix(nyN,up,max(pud,wt*.55))+vec3(rp.x,0.,rp.y)*.10*wt*(1.-smoothstep(12.,26.,nyV)));
  roughnessFactor=mix(roughnessFactor,mix(.30,.035,pud),wt);nyWet=wt*mix(.42,1.,pud);}
#elif NY_K==5
 {vec2 p=vNW.xz;float b=nf(p*.07),m=nf(p*1.3),bl=mix(.5,nn(p*26.)*.5+nn(vec2(p.x*60.,p.y*22.))*.5,1.-smoothstep(5.,40.,nyV));diffuseColor.rgb*=vec3(.47,.49,.34)*(.5+.6*b+.4*m)*(.55+.9*bl);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.062,.036),smoothstep(.62,.78,nf(p*.21+4.))*.6);nyN=nyBump(nyN,bl*.05,1.-smoothstep(5.,40.,nyV));roughnessFactor=.95;}
#elif NY_K==6
 {float l=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));float gls=smoothstep(.012,.0,distance(diffuseColor.rgb,vec3(.0159,.0242,.0343))),blk=1.-smoothstep(.012,.03,l);roughnessFactor=mix(mix(.30,.85,blk),.06,gls);nyGl=mix(.42*(1.-blk),1.,gls);diffuseColor.rgb*=mix(1.,.45,gls);
  float dr=nn(vNW.xz*3.+vNW.y*4.);diffuseColor.rgb*=1.-.10*dr;}
#elif NY_K==13
 {vec3 q=vP*2.;float y=q.y,z=q.z,ay=abs(y),az=abs(z),m=length(q.yz);float s=1.+atan(z,y)*1.27324;float p=s-vR.x,aa=fwidth(m)*3.+.02;
  float lg=smoothstep(.16-aa,.16+aa,abs(fract(p*2.5)-.5)*2.*.5);lg=mix(lg,.72,vR.y);float side=step(.96,abs(q.x));vec3 c=vec3(.020,.020,.021);
  if(side>.5){float bd=smoothstep(.86-aa*.4,.88,m);c*=mix(1.,mix(.16,2.6,lg),bd);float tk=smoothstep(.40,.46,abs(fract(p*.5)-.5))*smoothstep(.745,.76,m)*smoothstep(.835,.82,m);c+=vec3(.16)*mix(tk,.16*smoothstep(.745,.76,m)*smoothstep(.835,.82,m),vR.y);c*=mix(.45,1.,smoothstep(.62,.70,m));}
  else{float gr=smoothstep(.05,.09,abs(abs(q.x)-.38));c*=mix(.14,2.1,lg)*mix(.5,1.,gr);}
  diffuseColor.rgb=c;roughnessFactor=.82;}
#elif NY_K==14
 {float w=.5+.5*sin(dot(vNW,vec3(1.,.6,.8))*230.);float n=nn(vNW.xz*9.+vNW.y*7.);diffuseColor.rgb*=.90+.14*n+.03*w*(1.-smoothstep(4.,12.,nyV));roughnessFactor=.86;}
#elif NY_K==11
 {roughnessFactor=.22;nyGl=.62;diffuseColor.rgb*=.94;}
#elif NY_K==12
 {nyGl=1.;}
#elif NY_K==7
 {vec3 p=vNW;float a=n3(p*5.2),b=n3(p*11.),c=n3(p*1.3);float ed=abs(dot(normalize(cameraPosition-p),nyN));float lf=a*.6+b*.4;if(lf<.60-.62*ed)discard;diffuseColor.rgb*=vec3(.62,.66,.42)*(.35+1.1*lf)*(.7+.6*c);nyN=normalize(nyN+(vec3(a,b,n3(p*5.2+19.))-.5)*1.5);roughnessFactor=.75;nyAO=.35+.75*lf;}
#elif NY_K==8
 {vec2 q=vec2(dot(vNW.xz,normalize(vec2(-nyN.z,nyN.x)+1e-5)),vNW.y);if(abs(nyN.y)<.5){vec2 c=q/vec2(1.0,3.8),aa=fwidth(c);vec2 f=fract(c),id=floor(c);float fa=smoothstep(.2,.7,aa.x);float rib=smoothstep(.22+aa.x,.22-aa.x,abs(f.x-.5));float W=rib*smoothstep(.12,.16,f.y);W=mix(W,.40,fa);diffuseColor.rgb=mix(vec3(.46,.47,.49)*(.85+.25*nf(q*.05)),vec3(.03,.035,.04),W);
  if(nyG[0].z>.01){float pl=dot(vNW.xz,nyN.xz)*.037;vec3 lz=nyPiso(id,pl,fa);float per=mix(smoothstep(.10,.55,f.y+.55*nh(id+13.)),1.,fa);nyE=mix(lz*per,vec3(.25,.215,.16)*(.12+1.1*nyZona(id,pl)),smoothstep(.45,1.1,aa.y))*W*.62*nyG[0].z;}nyEo=1.;roughnessFactor=mix(.34,.08,W);metalnessFactor=mix(.55,0.,W);nyGl=.7;}}
#else
 {float a=n3(vNW*2.7),b=n3(vNW*17.);float k=1.-smoothstep(25.,90.,nyV);diffuseColor.rgb*=1.-.09*k*(a-.4)-.09*k*(b-.5);if(nyG[4].y>.6){float vt=1.-smoothstep(.45,.75,abs(nyN.y)),hx=dot(vNW.xz,normalize(vec2(-nyN.z,nyN.x)+1e-4)),e_=smoothstep(.46,.86,nn(vec2(hx*.8,vNW.y*.045)+17.)*.58+nn(vec2(hx*4.1,vNW.y*.14)+5.)*.42)*vt,m_=smoothstep(.48,.74,nf(vec2(hx+vNW.x*.2,vNW.y+vNW.z*.3)*.13+3.));float alt_=smoothstep(.3,2.5,vNW.y);diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.52,.46),clamp(e_*.58+m_*.26+.20*exp(-max(vNW.y,0.)*.22),0.,.72)*alt_);}roughnessFactor*=.88+.2*a;}
#endif
#if NY_K!=3&&NY_K!=4&&NY_K!=10&&NY_K!=6&&NY_K!=7&&NY_K!=11&&NY_K!=12&&NY_K!=13
 {float up=smoothstep(.5,.9,nyN.y)*nyR;roughnessFactor=mix(roughnessFactor,.18,up);diffuseColor.rgb*=1.-.35*max(up,nyR*.35);}
#endif
normal=normalize((viewMatrix*vec4(nyN,0.)).xyz);geometryNormal=normal;
#endif`;
const FLIGHT=`
#ifdef NY_STD
{vec3 N=nyN,Vv=normalize(cameraPosition-vNW);float ro=clamp(roughnessFactor,.04,1.),a2=ro*ro*ro*ro;vec3 F0=mix(vec3(.04),diffuseColor.rgb,metalnessFactor),df=diffuseColor.rgb*(1.-metalnessFactor);float nv=max(dot(N,Vv),.02);vec3 dd=vec3(0.),ss=vec3(0.);
 /* candeeiros da cidade inteira, a partir de um mapa de luz */
 float lk=nyG[4].x;if(lk>.01){vec2 u=(vNW.xz-nyG[5].xy)/nyG[5].zw;if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec4 t=texture2D(nyT[0],u);float s=t.r*t.r*7.2;if(s>.0004){vec2 dh=t.gb*2.-1.;float hh=7.3-vNW.y;float up=sqrt(max(1.-dot(dh,dh),.04));vec3 Lv=normalize(vec3(dh.x*1.15,up*clamp(hh/3.,-1.,1.)+.02,dh.y*1.15));float fall=hh>0.?1.+.35*(1.-hh/7.3):1./(1.+hh*hh*.10);
   float nl=max(dot(N,Lv),0.)*.86+.14;vec3 lc=vec3(1.,.52,.20)*s*fall*lk;dd+=lc*nl;vec3 H=normalize(Lv+Vv);float nh_=max(dot(N,H),0.);float dn=nh_*nh_*(a2-1.)+1.;ss+=lc*min(a2/(dn*dn)*.12,6.)*max(dot(N,Lv),0.);}}}
 for(int i=0;i<${NL};i++){vec4 P=nyP[i];if(P.w<=0.)break;vec3 l=P.xyz-vNW;float d2=dot(l,l);if(d2>P.w*P.w)continue;float d=sqrt(d2);l/=d;float w=1.-d2/(P.w*P.w);float at=w*w/(1.+d2*nyC[i].w)*mix(.10,1.,smoothstep(.3,4.5,d));vec4 D=nyD[i];if(D.w>-1.5){float c=dot(-l,D.xyz);at*=mix(.12,1.,smoothstep(1.5,13.,d));at*=smoothstep(D.w,mix(D.w,1.,.9),c);}
  if(at<.0005)continue;float nl=max(dot(N,l),0.);vec3 lc=nyC[i].rgb*at;dd+=lc*(nl*.93+.07);vec3 H=normalize(l+Vv);float q=max(dot(N,H),0.);float dn=q*q*(a2-1.)+1.;ss+=lc*min(a2/(dn*dn)*.12,1.6)*nl;}
 for(int i=0;i<${NEM};i++){vec4 Q=nyQ[i];if(Q.w<=0.)break;vec3 r=vNW-Q.xyz;float d2=dot(r,r);if(d2>3000.)continue;float d=sqrt(d2),h=max(length(r.xz),.05),el=(r.y/h+.06)/Q.w;vec3 c=texture2D(nyT[1],vec2(atan(r.x,r.z)*.1591549,(float(i)+.5)/${NEM}.)).rgb;c*=c*24.*exp(-.5*el*el);if(c.r+c.g+c.b<.004)continue;
  float w=1.-d2/3000.;c*=w*w/(1.+d2*.0045)*mix(.12,1.,smoothstep(.8,9.,d));vec3 l=-r/d;float nl=max(dot(N,l),0.);dd+=c*(nl*.93+.05);vec3 H=normalize(l+Vv);float q=max(dot(N,H),0.),dn=q*q*(a2-1.)+1.;ss+=c*min(a2/(dn*dn)*.12,1.6)*nl;}
 reflectedLight.directDiffuse+=dd*df;
#if NY_K==0||NY_K==6||NY_K==11||NY_K==13||NY_K==14
 ss*=mix(mix(.13,.04,smoothstep(.16,.55,ro)),.26,metalnessFactor);
#endif
 reflectedLight.directSpecular+=ss*mix(vec3(1.),F0*5.,metalnessFactor);
 vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);float ek=mix(.28,1.,max(nyGl,nyWet));vec3 R=reflect(-Vv,N);vec3 ev=nyEnv(R,ro,vNW);
#if NY_K==12
if(metalnessFactor>.5){float ry=R.y;vec3 sk=nySky(normalize(vec3(R.x,abs(ry)*1.5+.12,R.z)))*1.7,gr=mix(vec3(.010,.009,.009),vec3(.075,.072,.07),nyG[0].x);float cc=smoothstep(-.05-ro*.5,.05+ro*.5,ry-.02);vec3 mid=mix(ev,sk,smoothstep(.12,.42+ro,ry));ev=mix(gr*(1.+1.5*smoothstep(-.2,-1.,ry)),mid,cc);ev+=vec3(1.,.95,.85)*nyG[0].x*.35*smoothstep(.10,.0,abs(ry-.22))*(1.-ro);ev=mix(ev,vec3(dot(ev,vec3(.3,.55,.15)))*vec3(.96,1.,1.05),.72);}
#endif
reflectedLight.indirectSpecular=ev*F*ek*(1.-ro*.7)*nyG[4].y;
 reflectedLight.indirectDiffuse*=nyAO;}
#endif`;
S.color_vertex=S.color_vertex.replace('vColor.xyz *= instanceColor.xyz;','\n#if defined(NY_K)&&(NY_K==6||NY_K==14)&&defined(USE_COLOR)\n vColor.xyz*=mix(vec3(1.),instanceColor.xyz,step(2.999,color.r+color.g+color.b));\n#else\n vColor.xyz*=instanceColor.xyz;\n#endif\n');
S.normal_fragment_maps+=FMAT;S.lights_fragment_end+=FLIGHT;
for(const k of['standard','physical']){const s=L[k];
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+VPARS);
 s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>','#include <lights_physical_pars_fragment>\n#ifdef NY_K\n'+FPARS+FACADE+'\n#endif').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','vec3 nyO=min(outgoingLight,vec3(60.));\n#if defined(NY_K)&&(NY_K==3||NY_K==4||NY_K==10)\n{float nyM=max(nyO.r,max(nyO.g,nyO.b));if(nyM>.45)nyO*=(.45+(nyM-.45)/(1.+(nyM-.45)*1.9))/nyM;}\n#endif\ngl_FragColor = vec4( nyO, diffuseColor.a );\n#if defined(NY_K)&&(NY_K==3||NY_K==4)\ngl_FragColor.a=1.-nyWet*nyG[4].z;\n#endif');
 Object.assign(s.uniforms,{nyG:{value:G},nyP:{value:LP},nyC:{value:LC},nyD:{value:LD},nyT:{value:TX},nyQ:{value:QP}})}
/* ---------- os materiais simples do jogo passam a materiais físicos ---------- */
const guess=p=>{if(p.nyw!=null)return p.nyw;if(p.map&&NYR.kinds.has(p.map))return NYR.kinds.get(p.map);return 0};
function conv(ro){return class extends T.MeshStandardMaterial{constructor(p={}){super();const q={...p},k=guess(p);delete q.nyw;delete q.shininess;delete q.specular;delete q.reflectivity;delete q.combine;this.roughness=ro;this.nyk=k;this.setK(k);this.setValues(q)}
 setK(k){this.nyk=k;this.defines={STANDARD:'',NY_STD:'',NY_K:k};if(k===1||k===2||k===8)this.defines.NY_NOMAP='';this.needsUpdate=true}
 copy(s){super.copy(s);if(s.nyk!=null)this.setK(s.nyk);return this}}}
T.MeshLambertMaterial=conv(.82);T.MeshPhongMaterial=conv(.35);
/* ---------- luzes: em vez de dezenas de luzes do motor, escolhem-se as mais próximas ---------- */
const tmp=new V3,tmp2=new V3;
class NL_ extends T.Object3D{constructor(c,i=1,d=0,k=1){super();this.color=new T.Color(c);this.intensity=i;this.distance=d;this.decay=k;NYR.lights.push(this)}}
T.PointLight=class extends NL_{constructor(...a){super(...a);this.type='PointLight';this.isPointLight=true;this.shadow={}}};
T.SpotLight=class extends NL_{constructor(c,i,d,an=Math.PI/3,pe=0,k=1){super(c,i,d,k);this.type='SpotLight';this.isSpotLight=true;this.angle=an;this.penumbra=pe;this.target=new T.Object3D;this.shadow={}}};
/* luzes de emergência: cada emissor guarda, num círculo de 256 passos, todos os seus feixes (um por lâmpada) */
{const w=256,d=new Uint8Array(w*NEM*4),f=new Float32Array(w*3),t=new T.DataTexture(d,w,NEM,T.RGBAFormat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearFilter;t.wrapS=T.RepeatWrapping;t.generateMipmaps=false;t.needsUpdate=true;TX[1]=t;
 NYR.emissores=L=>{let n=0;for(;n<L.length&&n<NEM;n++){const e=L[n];QP[n].set(e.x,e.y,e.z,e.v);f.fill(0);for(const b of e.b){const s=b.s*w/6.28319,c=((b.a/6.28319)%1+1)%1*w-.5,R=Math.ceil(s*3);for(let i=-R;i<=R;i++){const q=Math.floor(c)+i,g=Math.exp(-.5*((q-c)/s)**2),j=((q%w)+w)%w*3;f[j]+=b.r*g;f[j+1]+=b.g*g;f[j+2]+=b.b*g}}const o=n*w*4;for(let i=0;i<w;i++)for(let k=0;k<3;k++)d[o+i*4+k]=Math.min(255,Math.sqrt(f[i*3+k]/24)*255)}
  if(n)t.needsUpdate=true;for(;n<NEM;n++)QP[n].w=0}}
const lc=new T.Color,cand=[];
function luzes(cam,ctx){cand.length=0;const C=cam.position;const LS=NYR.lights;if(NYR.t%240===0)for(let i=LS.length;i--;){let o=LS[i];while(o.parent)o=o.parent;if(!o.isScene&&(LS[i].nyD=(LS[i].nyD||0)+1)>3)LS.splice(i,1);else if(o.isScene)LS[i].nyD=0}
 const add=(x,y,z,r,g,b,I,ran,k,dx,dy,dz,c)=>{const d=Math.hypot(x-C.x,y-C.y,z-C.z);if(d>ran+170)return;cand.push([Math.max(0,d-ran*.5)/Math.sqrt(I+.05),x,y,z,r,g,b,I,ran,k,dx,dy,dz,c])};
 for(const l of LS){if(!(l.intensity>.01))continue;let o=l,v=true;while(o){if(!o.visible){v=false;break}if(!o.parent)break;o=o.parent}if(!v||!o.isScene)continue;l.getWorldPosition(tmp);lc.copy(l.color).convertSRGBToLinear();const ran=l.distance||60;
  if(l.isSpotLight){l.target.getWorldPosition(tmp2);tmp2.sub(tmp).normalize();if(l.nySkip)continue;add(tmp.x,tmp.y,tmp.z,lc.r,lc.g,lc.b,l.intensity*3.2,ran,.0012,tmp2.x,tmp2.y,tmp2.z,Math.cos(l.angle))}
  else add(tmp.x,tmp.y,tmp.z,lc.r,lc.g,lc.b,l.intensity*(ctx.indoor?1.5:l.distance<16?1.1:1.7),ran,ctx.indoor?.10:.06,0,0,0,-2)}
 if(ctx.heads)for(const h of ctx.heads)add(h[0],h[1],h[2],1,.80,.52,h[5]||5,h[6]||46,.010,h[3],-.085,h[4],.72);
 cand.sort((a,b)=>a[0]-b[0]);for(let i=0;i<NL;i++){const c=cand[i];if(!c||i>=NYR.nl){LP[i].w=0;continue}LP[i].set(c[1],c[2],c[3],c[8]);LC[i].set(c[4]*c[7],c[5]*c[7],c[6]*c[7],c[9]);const n=Math.hypot(c[10],c[11],c[12])||1;LD[i].set(c[10]/n,c[11]/n,c[12]/n,c[13])}}
/* mapa de luz dos candeeiros: x,z,dirx,dirz */
NYR.lamps=a=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const P=[];for(let i=0;i<a.length;i+=4){const x=a[i]+a[i+2]*2.1,z=a[i+1]+a[i+3]*2.1;P.push(x,z);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}x0-=60;z0-=60;x1+=60;z1+=60;const mx=T_MAX(),s=Math.max(2.2,(x1-x0)/mx,(z1-z0)/mx),w=Math.ceil((x1-x0)/s),h=Math.ceil((z1-z0)/s),S_=new Float32Array(w*h),X=new Float32Array(w*h),Z=new Float32Array(w*h),R=34,r=Math.ceil(R/s);
 for(let q=0;q<P.length;q+=2){const cx=(P[q]-x0)/s,cz=(P[q+1]-z0)/s;for(let j=Math.max(0,cz-r|0);j<Math.min(h,cz+r+1);j++)for(let i=Math.max(0,cx-r|0);i<Math.min(w,cx+r+1);i++){const dx=(cx-i-.5)*s,dz=(cz-j-.5)*s,d=Math.hypot(dx,dz);if(d>R)continue;const H=7.3,e=Math.pow(H*H/(H*H+d*d),.95)*Math.pow(1-d/R,.8),k=j*w+i,l=Math.sqrt(d*d+H*H);S_[k]+=e;X[k]+=e*dx/l;Z[k]+=e*dz/l}}
 const D=new Uint8Array(w*h*4);for(let k=0;k<w*h;k++){const v=S_[k];D[k*4]=Math.min(255,Math.sqrt(v/2.4)*255);D[k*4+1]=v?(X[k]/v*.5+.5)*255:127;D[k*4+2]=v?(Z[k]/v*.5+.5)*255:127;D[k*4+3]=255}
 const t=new T.DataTexture(D,w,h,T.RGBAFormat);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;TX[0]=t;NYR.lampTex=t;G[5].set(x0,z0,w*s,h*s)};
const T_MAX=()=>2600;
/* ---------- céu ---------- */
NYR.sky=()=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{nyG:{value:G}},vertexShader:'#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\n#include <logdepthbuf_vertex>\ngl_Position.z=gl_Position.w*.9999;\n}',
 fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vD;${SKY}
${NOISE}
void main(){
#include <logdepthbuf_fragment>
vec3 d=normalize(vD);vec3 c=nySky(d);float y=max(d.y,0.),day=nyG[0].x,dusk=nyG[0].y,ov=max(nyG[1].x,nyG[1].y);vec2 u=d.xz/(y+.16);float t=nyG[3].x*.006;float q=nf(u*.9+t)*.62+nf(u*2.7-t*1.6+9.)*.38;float cl=smoothstep(mix(.52,.30,ov),mix(.74,.60,ov),q)*smoothstep(0.,.10,y);float th=nf(u*.9+t+nyG[2].xz*.12);
 float m=max(dot(d,nyG[2].xyz),0.);vec3 lit=mix(vec3(.030,.030,.040),vec3(1.05,1.04,1.02),day);lit=mix(lit,vec3(1.3,.55,.26),dusk*.8);vec3 dk=mix(vec3(.013,.013,.017),vec3(.42,.46,.53),day);dk=mix(dk,vec3(.20,.13,.17),dusk*.7);vec3 cc=mix(lit,dk,clamp((th-.35)*2.2+ov*.6,0.,1.));cc+=vec3(1.,.8,.5)*pow(m,14.)*.6*(day+dusk)*(1.-ov);cc=mix(cc,mix(vec3(.030,.025,.024),vec3(.33,.36,.41),day),ov*.75);
 cc+=vec3(.07,.036,.016)*(1.-day)*exp(-y*3.5);c=mix(c,cc,cl*mix(.85,.9,ov));gl_FragColor=vec4(c,1.);}`});
/* ---------- imagem final ---------- */
const FSV='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fs=new T.Scene,fc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2),null);quad.frustumCulled=false;fs.add(quad);
const sm=(f,u)=>new T.ShaderMaterial({vertexShader:FSV,fragmentShader:'varying vec2 u;\n'+f,uniforms:u,depthTest:false,depthWrite:false,blending:T.NoBlending});
const U=()=>({value:null});
const DEP=`uniform sampler2D tD;uniform float lf;uniform mat4 iP,iV,P,Vw;uniform vec3 cp;uniform vec2 px;float dw(vec2 q){return exp2(texture2D(tD,q).r*lf)-1.;}vec3 vp(vec2 q,float w){vec4 c=iP*vec4(q*2.-1.,.5,1.);vec3 r=c.xyz/c.w;return r*(w/-r.z);}`;
const cu=()=>({tD:U(),lf:{value:1},iP:{value:new T.Matrix4},iV:{value:new T.Matrix4},P:{value:new T.Matrix4},Vw:{value:new T.Matrix4},cp:{value:new V3},px:{value:new T.Vector2}});
const mAO=sm(DEP+NOISE+`uniform float t;void main(){float w=dw(u);if(w>260.){gl_FragColor=vec4(1.);return;}vec3 p=vp(u,w);vec3 a=vp(u+vec2(px.x,0.),dw(u+vec2(px.x,0.)))-p,a2=p-vp(u-vec2(px.x,0.),dw(u-vec2(px.x,0.))),b=vp(u+vec2(0.,px.y),dw(u+vec2(0.,px.y)))-p,b2=p-vp(u-vec2(0.,px.y),dw(u-vec2(0.,px.y)));vec3 n=normalize(cross(abs(a.z)<abs(a2.z)?a:a2,abs(b.z)<abs(b2.z)?b:b2));
 float an=nh(gl_FragCoord.xy)*6.283,o=0.;float R=1.6,rs=min(R*P[1][1]*.5/w,.16);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,r=rs*f;vec2 q=u+vec2(cos(an+f*15.),sin(an+f*15.))*r*vec2(P[0][0]/P[1][1],1.);vec3 s=vp(q,dw(q))-p;float d=length(s);o+=max(dot(n,s/max(d,.001))-.12,0.)*smoothstep(R*1.6,0.,d);}
 gl_FragColor=vec4(mix(clamp(1.-o/12.*2.6,0.,1.),1.,smoothstep(140.,260.,w)));}`,{...cu(),t:{value:0}});
/* reflexos no chão molhado */
const mSSR=sm(DEP+NOISE+`uniform sampler2D tC;uniform float t;void main(){vec4 c=texture2D(tC,u);float k=1.-clamp(c.a,0.,1.);gl_FragColor=vec4(0.);if(k<.03)return;float w=dw(u);if(w>220.)return;vec3 p=vp(u,w);vec3 wp=(iV*vec4(p,1.)).xyz;
 float n1=nn(wp.xz*1.7+t*.4)-.5,n2=nn(wp.xz*1.7+40.-t*.3)-.5;float rough=mix(.055,.010,smoothstep(.55,.95,k));vec3 N=normalize(vec3(n1*rough*.5,1.,n2*rough*.5));vec3 I=normalize(wp-cp);vec3 R=reflect(I,N);vec3 rv=(Vw*vec4(R,0.)).xyz;float j=nh(gl_FragCoord.xy+t*7.);float s=.35+j*.5;vec3 col=vec3(0.);float hit=0.;vec2 q;float sl=0.;
 for(int i=0;i<13;i++){vec3 r=p+rv*s;if(r.z>-.3)break;vec4 h=P*vec4(r,1.);q=h.xy/h.w*.5+.5;if(q.x<0.||q.x>1.||q.y>1.||q.y<0.)break;float z=dw(q),dz=-r.z-z;if(dz>0.&&dz<.6+s*.30){float lo=sl,hi=s;for(int m=0;m<5;m++){float md=(lo+hi)*.5;vec3 rr=p+rv*md;vec4 hh=P*vec4(rr,1.);q=hh.xy/hh.w*.5+.5;if(-rr.z>dw(q))hi=md;else lo=md;}hit=1.;break;}sl=s;s=s*1.52+.35;}
 float F=.05+.95*pow(1.-max(dot(-I,vec3(0.,1.,0.)),0.),4.);if(hit>.5){float bl=clamp(s*rough*.05,0.,.02);vec3 a=vec3(0.);for(int i=0;i<4;i++){float y=(float(i)-1.5)*bl*.85;a+=min(texture2D(tC,q+vec2((nh(gl_FragCoord.xy+float(i)*3.)-.5)*bl*.35,y)).rgb,vec3(6.));}col=a/4.;hit*=smoothstep(0.,.06,q.x)*smoothstep(1.,.94,q.x)*smoothstep(1.,.90,q.y);}
 gl_FragColor=vec4(col*F*k*hit,F*k*hit);}`,{...cu(),tC:U(),t:{value:0}});
const mBl=sm(`uniform sampler2D tA;uniform vec2 px;void main(){vec4 s=texture2D(tA,u)*.25;s+=(texture2D(tA,u+px*vec2(1.,1.))+texture2D(tA,u+px*vec2(-1.,1.))+texture2D(tA,u+px*vec2(1.,-1.))+texture2D(tA,u+px*vec2(-1.,-1.)))*.125;s+=(texture2D(tA,u+px*vec2(1.5,0.))+texture2D(tA,u-px*vec2(1.5,0.))+texture2D(tA,u+px*vec2(0.,1.5))+texture2D(tA,u-px*vec2(0.,1.5)))*.0625;gl_FragColor=s;}`,{tA:U(),px:{value:new T.Vector2}});
const mDn=sm(`uniform sampler2D tA;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec2 o=i==0?vec2(0.):i==1?vec2(1.,1.):i==2?vec2(-1.,1.):i==3?vec2(1.,-1.):vec2(-1.,-1.);vec3 c=min(texture2D(tA,u+o*px).rgb,vec3(30.));float w=(i==0?1.:.5)/(1.+max(c.r,max(c.g,c.b))*(th>0.?.35:0.));s+=max(c-th,vec3(0.))*w;W+=w;}gl_FragColor=vec4(s/W,1.);}`,{tA:U(),px:{value:new T.Vector2},th:{value:0}});
const mUp=sm(`uniform sampler2D tA,tB;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture2D(tA,u+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(s/16.*.86+texture2D(tB,u).rgb,1.);}`,{tA:U(),tB:U(),px:{value:new T.Vector2}});
const mF=sm(`uniform sampler2D tC,tB,tO,tR;uniform float ex,bl,ao,sr,t,night,dusk;uniform vec2 px;${NOISE}
vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(tC,u).rgb;if(ao>.5){float o=(texture2D(tO,u).r*2.+texture2D(tO,u+px*vec2(2.,0.)).r+texture2D(tO,u-px*vec2(2.,0.)).r+texture2D(tO,u+px*vec2(0.,2.)).r+texture2D(tO,u-px*vec2(0.,2.)).r)/6.;c*=mix(1.,o,mix(.85,.6,night));}
 if(sr>.5){vec4 r=texture2D(tR,u);r+=texture2D(tR,u+px*vec2(1.5,.5))+texture2D(tR,u+px*vec2(-.5,1.5))+texture2D(tR,u+px*vec2(-1.5,-.5))+texture2D(tR,u+px*vec2(.5,-1.5));r/=5.;c=c*(1.-min(r.a,1.)*.8)+r.rgb*1.15;}
 c+=texture2D(tB,u).rgb*bl;c*=ex;vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=aces(c*1.35);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,mix(.84,.93,night));c*=mix(mix(vec3(.96,1.,.99),vec3(1.035,1.,.925),smoothstep(.05,.65,l)),vec3(1.),night);c=mix(c,c*c*(3.-2.*c),.10);c*=mix(vec3(1.),mix(vec3(.93,.98,1.10),vec3(1.05,1.,.95),smoothstep(0.,.45,l)),night*.7+dusk*.25);
 c=pow(max(c,0.),vec3(1./2.2));c+=(nh(gl_FragCoord.xy+fract(t)*91.)-.5)*.016;gl_FragColor=vec4(c,1.);}`,{tC:U(),tB:U(),tO:U(),tR:U(),ex:{value:1},bl:{value:.05},ao:{value:1},sr:{value:0},t:{value:0},night:{value:0},dusk:{value:0},px:{value:new T.Vector2}});
const mFX=sm(`uniform sampler2D tA;uniform vec2 px;float l(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(tA,u).rgb;float a=l(texture2D(tA,u+px*vec2(-1.,-1.)).rgb),b=l(texture2D(tA,u+px*vec2(1.,-1.)).rgb),c=l(texture2D(tA,u+px*vec2(-1.,1.)).rgb),d=l(texture2D(tA,u+px*vec2(1.,1.)).rgb),e=l(m);float mn=min(e,min(min(a,b),min(c,d))),mx=max(e,max(max(a,b),max(c,d)));if(mx-mn<max(.04,mx*.12)){gl_FragColor=vec4(m,1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);g=clamp(g/(min(abs(g.x),abs(g.y))+r),-8.,8.)*px;vec3 A=.5*(texture2D(tA,u+g*(1./3.-.5)).rgb+texture2D(tA,u+g*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(tA,u-g*.5).rgb+texture2D(tA,u+g*.5).rgb);float k=l(B);gl_FragColor=vec4(k<mn||k>mx?A:B,1.);}`,{tA:U(),px:{value:new T.Vector2}});
let W=0,H=0,ms=-1,A=null,AO,SR,TMP,FX,BL=[],BU=[];const HF=T.HalfFloatType,rt=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),{minFilter:T.LinearFilter,magFilter:T.LinearFilter,type:HF,format:T.RGBAFormat,depthBuffer:false,stencilBuffer:false,...o});
function monta(w,h,m){for(const r of[A,AO,SR,TMP,FX,...BL,...BU])r&&r.dispose();W=w;H=h;ms=m;const o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,type:HF,format:T.RGBAFormat,stencilBuffer:false};A=m?new T.WebGLMultisampleRenderTarget(w,h,o):new T.WebGLRenderTarget(w,h,o);if(m)A.samples=m;A.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);A.depthTexture.minFilter=A.depthTexture.magFilter=T.NearestFilter;
 AO=rt(w/2,h/2,{type:T.UnsignedByteType});SR=rt(w/NYR.sd,h/NYR.sd);FX=rt(w,h,{type:T.UnsignedByteType});BL=[];BU=[];for(let i=0;i<6;i++){BL.push(rt(w>>i+1,h>>i+1));BU.push(rt(w>>i+1,h>>i+1))}}
NYR.nl=NL;NYR.sd=1;NYR.t=0;
/* qualidade: ajusta-se às opções do jogo */
NYR.level=k=>{NYR.k=k;const q={minima:0,baixa:0,media:1,alta:2,ultra:3}[k]??2;NYR.q=q;NYR.nl=[5,8,12,14][q];NYR.sd=2;ms=-1};
const sz=new T.Vector2,smo={d:1,w:0,first:1};
NYR.render=(R,scene,cam)=>{NYR.t++;const c=NYR.ctx(),pass=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(fs,fc)};R.getDrawingBufferSize(sz);const m=NYR.q>=3?4:0;if(sz.x!==W||sz.y!==H||m!==ms)monta(sz.x,sz.y,m);
 const day=c.day,dusk=c.dusk,rn=c.rain,fg=c.fog,nt=1-day;G[0].set(day,dusk,smooth(.55,.1,day),0);G[1].set(c.indoor?0:rn,fg,0,0);tmp.copy(c.sunDir).normalize();G[2].set(tmp.x,tmp.y,tmp.z,0);G[3].set((performance.now()/1000)%3000,0,0,0);G[4].set(c.indoor?0:Math.pow(nt,1.5)*.95,c.indoor?.35:1,NYR.q>0?1:0,0);
 luzes(cam,c);
 const {sun,hemi}=c,s0=sun.intensity,h0=hemi.intensity,hg=hemi.groundColor.clone(),hc=hemi.color.clone(),sc=sun.color.clone();sun.color.convertSRGBToLinear();hemi.color.convertSRGBToLinear();hemi.groundColor.convertSRGBToLinear();
 sun.intensity=s0*(c.indoor?.0:mix(2.6,3.6,day));hemi.intensity=h0*(c.indoor?1.1:mix(.75,.92,day));hemi.groundColor.multiplyScalar(mix(.4,.75,day));
 const cs=R.autoClear;R.setRenderTarget(A);R.autoClear=true;R.render(scene,cam);
 sun.intensity=s0;hemi.intensity=h0;sun.color.copy(sc);hemi.color.copy(hc);hemi.groundColor.copy(hg);
 const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const set=mm=>{const x=mm.uniforms;x.tD.value=A.depthTexture;x.lf.value=Math.log2(cam.far+1);x.iP.value.copy(cam.projectionMatrixInverse);x.P.value.copy(cam.projectionMatrix);x.iV.value.copy(cam.matrixWorld);x.Vw.value.copy(cam.matrixWorldInverse);x.cp.value.setFromMatrixPosition(cam.matrixWorld)};
 const f=mF.uniforms,ec=NYR.eco|0,ao=NYR.q>0&&ec<3,ssr=NYR.q>0&&rn>.03&&!c.indoor&&ec<4;if(ao){set(mAO);mAO.uniforms.px.value.set(2/W,2/H);pass(mAO,AO)}if(ssr){set(mSSR);mSSR.uniforms.tC.value=A.texture;mSSR.uniforms.t.value=G[3].x;pass(mSSR,SR)}
 let src=A;const n=NYR.q>0?6:4;for(let i=0;i<n;i++){mDn.uniforms.tA.value=src.texture;mDn.uniforms.px.value.set(1/src.width,1/src.height);mDn.uniforms.th.value=i?0:mix(.55,1.1,day);pass(mDn,BL[i]);src=BL[i]}let up=BL[n-1];for(let i=n-2;i>=0;i--){mUp.uniforms.tA.value=up.texture;mUp.uniforms.tB.value=BL[i].texture;mUp.uniforms.px.value.set(1/up.width,1/up.height);pass(mUp,BU[i]);up=BU[i]}
 f.tC.value=A.texture;f.tB.value=up.texture;f.tO.value=AO.texture;f.tR.value=SR.texture;f.ao.value=ao?1:0;f.sr.value=ssr?1:0;f.t.value=G[3].x;f.night.value=nt*(1-dusk);f.dusk.value=dusk;f.px.value.set(1/W,1/H);f.bl.value=mix(.16,.05,day)*(1+fg*.8+rn*.4);f.ex.value=(c.indoor?1.1:mix(1.55,.80,Math.pow(day,.6))*(1+.25*Math.max(rn,fg)*day))*(NYR.br||1);
 if(m)pass(mF,null);else{pass(mF,FX);mFX.uniforms.tA.value=FX.texture;mFX.uniforms.px.value.set(1/W,1/H);pass(mFX,null)}R.shadowMap.autoUpdate=au;R.autoClear=cs};
const mix=(a,b,k)=>a+(b-a)*k,smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
})();
