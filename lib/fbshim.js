/* New York World 2 — multijogador via Firebase Realtime Database (substitui o "room" do Claude fora do Claude) */
(function(){
  const CFG={apiKey:"AIzaSyApoTn8cpd_vnnFGAJApyHIUKFRBm9NGl4",authDomain:"new-york-world.firebaseapp.com",databaseURL:"https://new-york-world-default-rtdb.europe-west1.firebasedatabase.app",projectId:"new-york-world",storageBucket:"new-york-world.firebasestorage.app",messagingSenderId:"10388681078",appId:"1:10388681078:web:9df9ecacca383a59940a57"};
  const rid=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,8);
  let BY;try{BY=localStorage.getItem('nyw-uid');if(!BY){BY='u'+rid();localStorage.setItem('nyw-uid',BY)}}catch(_){BY='u'+rid()}
  const PEER='p'+rid();
  if(location.hash==='#dono'){try{localStorage.setItem('nyw-dono','1')}catch(_){}}
  addEventListener('keydown',e=>{if(e.ctrlKey&&e.shiftKey&&e.code==='KeyD'){try{localStorage.setItem('nyw-dono','1')}catch(_){}alert('Modo dono ativado neste computador. Recarrega a página para teres o blindado da SWAT.')}});
  const NAMES={};
  const limpa=(v,n=0)=>typeof v==='string'?(v.length>9000?'':v.replace(/[<>]/g,'')):v&&typeof v==='object'?(n>6?null:Array.isArray(v)?v.slice(0,40).map(x=>limpa(x,n+1)):Object.fromEntries(Object.entries(v).slice(0,60).map(([k,x])=>[k,limpa(x,n+1)]))):v;
  function myName(){let n='';try{n=localStorage.getItem('nyw-nome')||''}catch(_){}
    if(!n){try{n=(prompt('Nome de jogador para o multijogador:','')||'').trim().slice(0,20)}catch(_){}if(!n)n='Jogador '+BY.slice(-4).toUpperCase();try{localStorage.setItem('nyw-nome',n)}catch(_){}}return n}
  let db=null,offset=0,conn=false;const connCbs=new Set();
  function init(){if(db)return db;if(!window.firebase)return null;try{firebase.initializeApp(CFG)}catch(_){}db=firebase.database();
    db.ref('.info/serverTimeOffset').on('value',s=>{offset=s.val()||0});
    db.ref('.info/connected').on('value',s=>{conn=!!s.val();connCbs.forEach(f=>{try{f(conn)}catch(_){}})});return db}
  function makeRoom(path,name){const ref=db.ref(path),me={};let nm='';const map=new Map(),peersCbs=new Set();let snap=Object.freeze([]),left=false;
    const meRef=ref.child(PEER);let todo=true,ult={};const volta=c=>{if(c&&!left){meRef.onDisconnect().remove();todo=true;if(Object.keys(me).length)presence_({})}};connCbs.add(volta);
    const mine=()=>Object.freeze({peer:PEER,by:BY,isMe:true,sameTab:true,kind:'viewer',guest:false,presence:Object.freeze({...me}),updatedAt:Date.now()});
    function rebuild(){snap=Object.freeze([mine(),...map.values()])}
    function emit(ch){rebuild();const c={peers:snap,joined:ch.joined||[],left:ch.left||[],updated:ch.updated||[]};peersCbs.forEach(f=>{try{f(c)}catch(_){}})}
    const now=()=>Date.now()+offset;
    function toPeer(id,v){if(v&&v.nm&&v.by)NAMES[v.by]=String(v.nm).replace(/[<>]/g,'').slice(0,24);return Object.freeze({peer:id,by:v&&v.by||null,isMe:false,sameTab:false,kind:'viewer',guest:false,presence:Object.freeze(limpa((v&&v.p)||{})),updatedAt:Date.now()})}
    const fresh=v=>v&&typeof v.t==='number'&&now()-v.t<45000;
    ref.on('child_added',s=>{if(left||s.key===PEER)return;const v=s.val();if(!fresh(v))return;const p=toPeer(s.key,v);map.set(s.key,p);emit({joined:[p]})});
    ref.on('child_changed',s=>{if(left||s.key===PEER)return;const v=s.val();const had=map.has(s.key);const p=toPeer(s.key,v);map.set(s.key,p);emit(had?{updated:[p]}:{joined:[p]})});
    ref.on('child_removed',s=>{if(left||s.key===PEER)return;const p=map.get(s.key);if(p){map.delete(s.key);emit({left:[p]})}});
    const sweep=setInterval(()=>{if(left)return;for(const[id,p]of map){if(Date.now()-p.updatedAt>20000){map.delete(id);emit({left:[p]})}}},5000);
    /* só vai para a rede o que mudou: gasta muito menos do limite grátis. Parado, dá sinal de vida de 5 em 5 segundos */
    let pend=null,lastW=0,lastT=0;
    function flush(){pend=null;if(left||!conn)return;const T=firebase.database.ServerValue.TIMESTAMP,ag=Date.now();if(!nm)nm=myName();
      const p={};for(const k in me){if(k==='vo'&&!name&&me.vo&&me.vo.sg){const{sg,...v}=me.vo;p[k]=v}else p[k]=me[k]}
      /* sem nada para mostrar (mudou de servidor): sai da lista deste */if(!Object.keys(p).length){if(!todo)meRef.remove().catch(()=>{});todo=true;ult={};return}
      if(todo){todo=false;ult={};for(const k in p)ult[k]=JSON.stringify(p[k]);lastW=lastT=ag;meRef.set({p,by:BY,nm,t:T}).catch(()=>{todo=true});return}
      const u={};let n=0;for(const k in p){const t=JSON.stringify(p[k]);if(t!==ult[k]){ult[k]=t;u['p/'+k]=p[k];n++}}for(const k in ult)if(!(k in p)){delete ult[k];u['p/'+k]=null;n++}
      if(!n&&ag-lastT<5000)return;if(ag-lastT>4000){u.t=T;lastT=ag}lastW=ag;if(n||u.t)meRef.update(u).catch(()=>{todo=true})}
    function presence_(patch){for(const k in patch){if(patch[k]===null)delete me[k];else me[k]=patch[k]}rebuild();if(!pend)pend=setTimeout(flush,Math.max(0,100-(Date.now()-lastW)));return Promise.resolve()}
    const api={name,
      presence:presence_,
      peers(){return snap},
      onPeers(fn){peersCbs.add(fn);queueMicrotask(()=>{rebuild();try{fn({peers:snap,joined:snap.slice(),left:[],updated:[]})}catch(_){}});return()=>peersCbs.delete(fn)},
      connected(){return conn},
      onConnection(fn){connCbs.add(fn);queueMicrotask(()=>{try{fn(conn)}catch(_){}});return()=>connCbs.delete(fn)},
      emit(){return Promise.resolve()},on(){return()=>{}},
      async leave(){left=true;connCbs.delete(volta);clearTimeout(pend);clearInterval(sweep);ref.off();try{await meRef.remove()}catch(_){}peersCbs.clear()},
      async canSendToClaudeSession(){return 'off'}};
    rebuild();return api}
  let LOBBY=null;const rooms={};
  async function getRoom(){if(!init())return null;if(LOBBY)return LOBBY;LOBBY=makeRoom('servers/geral/players','');
    LOBBY.join=async n=>{n=String(n).toLowerCase().replace(/[^a-z0-9_.-]/g,'-').slice(0,48);if(rooms[n])return rooms[n];const r=makeRoom('servers/s-'+n+'/players',n);const lv=r.leave;r.leave=async()=>{delete rooms[n];return lv()};return rooms[n]=r};return LOBBY}
  const USER={async isOwner(){try{return localStorage.getItem('nyw-dono')==='1'}catch(_){return false}},async id(){return BY},
    async profiles(ids){const o={};for(const i of ids)o[i]={name:NAMES[i]||''};return o},async canEdit(){return false}};
  window.claude={use:async n=>n==='room'?getRoom():n==='user'?USER:null};
})();
