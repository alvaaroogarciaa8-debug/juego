<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>BLOCKSTRIKE</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
:root{--a:#ffb020}
*{margin:0;box-sizing:border-box}
body{overflow:hidden;background:#000;font:600 14px 'Segoe UI',system-ui,sans-serif;color:#fff;user-select:none}
canvas{display:block}button,input{font:inherit}button{cursor:pointer}u{text-decoration:none}
/* HUD */
#h{position:fixed;inset:0;pointer-events:none;text-shadow:0 1px 3px #000}
#cx{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #000}
#hm{position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px;border:2px solid #f44;transform:rotate(45deg);opacity:0;transition:opacity .15s}
#sc{position:absolute;inset:0;display:none;background:radial-gradient(circle at center,transparent 0,transparent 30vmin,#000 30.3vmin)}
#vg{position:absolute;inset:0;box-shadow:inset 0 0 140px 50px #f00a;opacity:0;transition:opacity .2s}
#lv{position:absolute;top:12px;left:12px;display:flex;align-items:center;gap:8px}
#lvn{width:38px;height:38px;border-radius:9px;background:linear-gradient(135deg,#ffb020,#ff5e3a);color:#1a1200;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;text-shadow:none}
#lv i{display:block;width:120px;height:7px;background:#0007;border-radius:4px;overflow:hidden}#lv u{display:block;height:100%;width:0;background:#ffb020}
#lb{position:absolute;top:62px;left:12px;white-space:pre;font-size:12px}
#kf{position:absolute;top:12px;right:14px;text-align:right}#kf div{background:#0008;padding:4px 10px;margin-bottom:4px;border-radius:6px}
#mn{position:absolute;top:12px;left:50%;transform:translateX(-50%);opacity:.8;letter-spacing:4px}
#hpw{position:absolute;left:24px;bottom:24px;width:260px;height:26px;background:#0008;border-radius:8px;overflow:hidden;border:1px solid #fff4}
#hp{position:absolute;left:0;top:0;height:100%;width:100%;transition:width .2s}
#hpt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800}
#am{position:absolute;right:26px;bottom:92px;font-size:42px;font-weight:900}
#wn{position:absolute;right:26px;bottom:76px;font-size:12px;opacity:.7;letter-spacing:2px}
#slots{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);display:flex;gap:8px}
#slots div{width:68px;height:56px;background:#0008;border:2px solid #fff3;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;position:relative;transition:.15s}
#slots small{position:absolute;top:2px;left:6px;font-size:10px;opacity:.7}#slots i{font-size:8px;font-style:normal;opacity:.7}
#slots .on{border-color:var(--a);background:#ffb02033;transform:translateY(-6px)}
#dm{position:absolute;inset:0;display:none;background:#a0202040;align-items:center;justify-content:center;font-size:48px;text-align:center}
#pp{position:fixed;left:50%;top:58%;transform:translateX(-50%);z-index:20;pointer-events:none;text-align:center;font-weight:900;font-size:22px;color:var(--a);text-shadow:0 2px 6px #000}
#pp div{animation:fl 3s forwards}@keyframes fl{0%{opacity:0;transform:translateY(10px)}10%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
/* HUB */
#m{position:fixed;inset:0;z-index:9;display:flex;flex-direction:column;background:radial-gradient(ellipse at 25% 15%,#26357acc,#070a14f0);backdrop-filter:blur(5px)}
#tb{display:flex;align-items:center;gap:12px;padding:12px 26px;background:#0007;border-bottom:1px solid #fff2}
#tb h1{font-size:26px;letter-spacing:6px;color:var(--a);flex:1;text-shadow:0 0 18px #ffb02088}
.pill{background:#fff1;padding:7px 14px;border-radius:20px}
.sm{background:#fff2;border:0;color:#fff;padding:7px 14px;border-radius:8px}
#hb{flex:1;display:grid;grid-template-columns:270px 1fr 300px;gap:20px;padding:24px 28px;min-height:0;overflow:auto}
.card{background:#ffffff0e;border:1px solid #fff2;border-radius:16px;padding:18px}
.card h3{font-size:11px;letter-spacing:3px;opacity:.55;margin-bottom:12px}
#pr{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;align-self:start}
#av{width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#ffb020,#ff5e3a);display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#1a1200;box-shadow:0 0 0 4px #fff2}
#un{font-size:22px;font-weight:800}#ulv{color:var(--a);letter-spacing:2px}
.bar{display:block;width:100%;height:10px;background:#0006;border-radius:6px;overflow:hidden}.bar u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffb020,#ff7a1a);transition:width .5s}
#st{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;margin-top:8px}
#st div{background:#0004;border-radius:10px;padding:10px}#st b{display:block;font-size:20px}#st small,#hxt{opacity:.6;font-size:12px}
#pl{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center}
#pl h2{font-size:64px;letter-spacing:10px;line-height:1;text-shadow:0 0 30px #ffb02066}
#go{padding:20px 80px;font-size:30px;font-weight:900;border:0;border-radius:14px;background:linear-gradient(#ffc84a,#ff9a00);color:#1a1200;box-shadow:0 7px 0 #a85f00,0 14px 36px #ff9a0066;letter-spacing:3px}
#go:active{transform:translateY(4px);box-shadow:0 3px 0 #a85f00}
#ctl{max-width:520px;line-height:1.8;opacity:.7;font-size:13px}
#col{display:flex;flex-direction:column;gap:20px}
#sk{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
#sk div{background:#0005;border-radius:8px;padding:7px 2px;text-align:center;font-size:10px}#sk b{display:block;color:var(--a);font-size:12px}
#sk .dn{background:#2e7d3299}#sk .td{outline:2px solid var(--a);background:#ffb02033}
#skt{margin-top:10px;font-size:13px}
.tr{display:flex;gap:10px;padding:6px 0;border-bottom:1px solid #fff1}.tr span{width:20px;opacity:.5}.tr b{flex:1}.tr em{color:var(--a);font-style:normal}
#au{position:absolute;inset:0;background:#000b;display:none;align-items:center;justify-content:center;z-index:2}
#ac{width:340px;display:flex;flex-direction:column;gap:10px;text-align:center;background:#12182e}
#ac input{padding:12px;border-radius:8px;border:0;font-size:16px;text-align:center}
#ac .pri{padding:12px;border:0;border-radius:8px;background:var(--a);font-weight:800;color:#1a1200}
#ac button:not(.pri){padding:10px;border:0;border-radius:8px;background:#fff2;color:#fff}
#ae{color:#ff6b6b;min-height:18px}
</style></head><body>
<div id="h"><div id="sc"></div><div id="cx"></div><div id="hm"></div><div id="vg"></div>
<div id="lv"><b id="lvn">1</b><i><u id="xpf"></u></i></div><div id="lb"></div><div id="kf"></div><div id="mn"></div>
<div id="hpw"><u id="hp"></u><span id="hpt">100</span></div><div id="am"></div><div id="wn"></div><div id="slots"></div><div id="dm"></div></div>
<div id="pp"></div>
<div id="m">
 <div id="tb"><h1>BLOCKSTRIKE</h1><span class="pill" id="who">Invitado</span><button id="lo" class="sm">Salir</button></div>
 <div id="hb">
  <div class="card" id="pr"><div id="av">?</div><div id="un">Invitado</div><div id="ulv">NIVEL 1</div><i class="bar"><u id="hxf"></u></i><small id="hxt"></small><div id="st"></div></div>
  <div id="pl"><h2>BLOCKSTRIKE</h2><div id="onl"></div><button id="go">JUGAR</button>
   <p id="ctl">WASD mover · Espacio saltar · Shift correr · Click disparar · Click der. zoom<br>R recargar · 1-5 o rueda: fusil, subfusil, escopeta, francotirador, cuchillo<br>Headshot = doble daño · Baja +100 XP · Headshot +50 · Cuchillo +50 · Mapa nuevo cada 5 min</p></div>
  <div id="col"><div class="card"><h3>RACHA DIARIA</h3><div id="sk"></div><div id="skt"></div></div>
   <div class="card"><h3>TOP JUGADORES</h3><div id="tp"></div></div></div>
 </div>
 <div id="au"><div class="card" id="ac"><h2>Entra al juego</h2>
  <input id="iu" maxlength="12" placeholder="Usuario" autocomplete="username"><input id="ip" type="password" maxlength="40" placeholder="Contraseña" autocomplete="current-password">
  <div id="ae"></div><button id="bl" class="pri">Entrar</button><button id="br">Crear cuenta</button><button id="bg">Jugar como invitado (sin guardar progreso)</button></div></div>
</div>


<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const $=i=>document.getElementById(i),R=.4,H=1.75,G=24;
let B=[],SP=[],ms=[],myId=0,ws,AC,L=false,T=0,nf=0,rel=0,kick=0,md=false,sc=false,myHp=100,s=7,nm='',lbT=0;
const rnd=()=>(s=s*16807%2147483647)/2147483647;
const NAMES=['ALMACÉN','TORRES'],SKY=[0x9ab8d4,0x2a2d4a];
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(80,innerWidth/innerHeight,.05,200);
const ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(innerWidth,innerHeight);ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
document.body.prepend(ren.domElement);scene.add(cam);cam.rotation.order='YXZ';
scene.add(new THREE.HemisphereLight(0xffffff,0x556677,.95));
const sun=new THREE.DirectionalLight(0xffffff,.7);sun.position.set(.5,1,.3);scene.add(sun);
const Mt=c=>new THREE.MeshLambertMaterial({color:c}),Bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);


/* ---------- MAPAS ---------- */


function mkTex(f){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');f(x);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const nse=(x,n,a)=>{for(let i=0;i<n;i++){const v=Math.random()*255|0;x.fillStyle='rgba('+v+','+v+','+v+','+a+')';x.fillRect(Math.random()*128,Math.random()*128,2,2)}};
const TX={
c:mkTex(x=>{x.fillStyle='#ececec';x.fillRect(0,0,128,128);nse(x,1800,.1);x.strokeStyle='#0005';x.lineWidth=3;x.strokeRect(0,0,128,128);x.lineWidth=1.5;x.beginPath();x.moveTo(0,64);x.lineTo(128,64);x.stroke();x.fillStyle='#0004';for(const p of[[10,10],[118,10],[10,118],[118,118]]){x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill()}}),
w:mkTex(x=>{x.fillStyle='#f0dcb4';x.fillRect(0,0,128,128);for(let i=0;i<8;i++){x.fillStyle='rgba(90,55,20,'+(.06+Math.random().14)+')';x.fillRect(0,i16,128,16);x.fillStyle='#0004';x.fillRect(0,i*16,128,1.5)}nse(x,700,.1);x.strokeStyle='#6b4423';x.lineWidth=10;x.strokeRect(5,5,118,118);x.lineWidth=7;x.beginPath();x.moveTo(8,8);x.lineTo(120,120);x.moveTo(120,8);x.lineTo(8,120);x.stroke()}),
f:mkTex(x=>{x.fillStyle='#dedede';x.fillRect(0,0,128,128);nse(x,3000,.14);x.strokeStyle='#0006';x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeStyle='#0002';x.lineWidth=1;x.beginPath();x.moveTo(64,0);x.lineTo(64,128);x.moveTo(0,64);x.lineTo(128,64);x.stroke()}),
m:mkTex(x=>{x.fillStyle='#eceef4';x.fillRect(0,0,128,128);for(let i=0;i<128;i+=2){x.fillStyle='rgba(0,0,0,'+Math.random()*.1+')';x.fillRect(i,0,1,128)}x.strokeStyle='#0006';x.lineWidth=4;x.strokeRect(2,2,124,124);x.fillStyle='#0005';for(const a of[16,64,112])for(const b of[16,112]){x.beginPath();x.arc(a,b,3.5,0,7);x.fill()}})};
const MC={},mat=(c,t)=>MC[c+t]||(MC[c+t]=new THREE.MeshLambertMaterial({color:c,map:TX[t]}));
function bx(x,y,z,w,h,d,c,t='c'){
  B.push({a:[x-w/2,y,z-d/2],b:[x+w/2,y+h,z+d/2]});
  const g=Bx(w,h,d),uv=g.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let i=0;i<4;i++){const j=f*4+i;uv.setXY(j,uv.getX(j)*dm[f][0]/2.5,uv.getY(j)*dm[f][1]/2.5)}
  const m=new THREE.Mesh(g,mat(c,t));m.position.set(x,y+h/2,z);
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:0,transparent:true,opacity:.2})));
  scene.add(m);ms.push(m);
}
function st(x,z,dx,dz,n,c){for(let i=0;i<n;i++)bx(x+dxi,0,z+dzi,dx?1:4,(n-i)*.5,dz?1:4,c)}
const walls=(S,h,c)=>{for(const[x,z,w,d]of[[0,-S,2S+1,1],[0,S,2S+1,1],[-S,0,1,2S+1],[S,0,1,2S+1]])bx(x,0,z,w,h,d,c)};
const MAPS=[
()=>{ // ALMACÉN: plataforma central, torres en esquinas, cajas
  bx(0,-1,0,70,1,70,0x5a5f6b,'f');walls(35,10,0x7b8aa6);
  bx(0,0,0,14,3,14,0xd08770,'m');
  st(7.5,0,1,0,6,0xebcb8b);st(-7.5,0,-1,0,6,0xebcb8b);st(0,7.5,0,1,6,0xebcb8b);st(0,-7.5,0,-1,6,0xebcb8b);
  for(const sx of[-1,1])for(const sz of[-1,1]){bx(sx24,0,sz24,7,4,7,0x81a1c1);st(sx20,sz24,-sx,0,8,0x5e81ac)}
  for(const[x,z,w,d]of[[-10,-27,8,1],[10,27,8,1],[27,-10,1,8],[-27,10,1,8]])bx(x,0,z,w,2.5,d,0x4c566a);
  for(let i=0;i<26;i++){const x=(rnd()-.5)*38,z=(rnd()-.5)*38,w=1.5+rnd()*2,h=1+rnd()*1.8;
    if(Math.abs(x)<14&&Math.abs(z)<14)continue;bx(x,0,z,w,h,w,[0xa3be8c,0xb48ead,0xebcb8b,0x88c0d0][i%4],'w')}
  SP=[[-31,-31],[31,31],[-31,31],[31,-31],[0,-31],[0,31],[-31,0],[31,0]];
},
()=>{ // TORRES: 4 torres con puentes, bunker central
  bx(0,-1,0,82,1,82,0x4a5268,'f');walls(41,14,0x7a7fae);
  for(const sx of[-1,1])for(const sz of[-1,1]){bx(sx20,0,sz20,8,6,8,0xb48ead);st(sx20,sz24.5,0,sz,12,0x8fbcbb)}
  bx(0,5.5,-20,32,.5,3,0x88c0d0,'m');bx(0,5.5,20,32,.5,3,0x88c0d0,'m');bx(-20,5.5,0,3,.5,32,0x88c0d0,'m');bx(20,5.5,0,3,.5,32,0x88c0d0,'m');
  bx(0,0,0,10,2,10,0xd08770,'m');st(5.5,0,1,0,4,0xebcb8b);st(-5.5,0,-1,0,4,0xebcb8b);st(0,5.5,0,1,4,0xebcb8b);st(0,-5.5,0,-1,4,0xebcb8b);
  for(let i=0;i<22;i++){const x=(rnd()-.5)*60,z=(rnd()-.5)*60,w=1.5+rnd()*2.5,h=1+rnd()*2;
    if(Math.abs(x)>13&&Math.abs(z)>13)continue;if(Math.abs(x)<10&&Math.abs(z)<10)continue;bx(x,0,z,w,h,w,[0xebcb8b,0xa3be8c,0xbf616a][i%3],'w')}
  SP=[[-37,0],[37,0],[0,-37],[0,37],[-37,-37],[37,37],[-37,37],[37,-37]];
}];
function loadMap(i){
  ms.forEach(m=>scene.remove(m));ms=[];B=[];s=7;MAPS[i]();
  scene.background=new THREE.Color(SKY[i]);scene.fog=new THREE.Fog(SKY[i],40,130);
  $('mn').textContent=NAMES[i];respawn();
}


/* ---------- ARMAS ---------- */
const W=[
{n:'FUSIL',d:22,r:.095,mag:30,rl:1.9,sp:.012,rc:.012,pel:1,auto:1,col:0x3a3f4b,sz:[.07,.1,.7],spd:1},
{n:'SUBFUSIL',d:13,r:.06,mag:35,rl:1.5,sp:.03,rc:.008,pel:1,auto:1,col:0x5b7a3a,sz:[.07,.1,.45],spd:1.1},
{n:'ESCOPETA',d:11,r:.85,mag:6,rl:2.4,sp:.07,rc:.07,pel:9,auto:0,col:0x8b5a2b,sz:[.09,.1,.75],spd:1},
{n:'FRANCOTIRADOR',d:85,r:1.2,mag:5,rl:2.6,sp:.05,rc:.06,pel:1,auto:0,sc:1,col:0x222222,sz:[.06,.08,1],spd:.95},
{n:'CUCHILLO',knife:1,d:55,r:.45,col:0xcccccc,sz:[.03,.1,.35],spd:1.2}];
W.forEach(w=>w.m=w.mag);
const VM=W.map(w=>{const g=new THREE.Group(),m=new THREE.Mesh(Bx(...w.sz),mat(w.col,'m'));m.position.z=-w.sz[2]/2;g.add(m);
  if(!w.knife){const h=new THREE.Mesh(Bx(.05,.14,.06),Mt(0x222222));h.position.set(0,-.1,-.1);g.add(h)}
  else{const h=new THREE.Mesh(Bx(.04,.05,.14),Mt(0x442200));h.position.z=.05;g.add(h)}
  const hd=new THREE.Mesh(Bx(.08,.08,.16),Mt(0xe8b98a));hd.position.set(0,-.09,-.12);g.add(hd);g.position.set(.22,-.2,-.45);g.visible=false;cam.add(g);return g});


/* ---------- JUGADOR / FÍSICA ---------- */
const P={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:false,yaw:0,pitch:0,w:0,dead:false},k={};
const hit=(x,y,z)=>{for(const b of B)if(x+R>b.a[0]&&x-R<b.b[0]&&z+R>b.a[2]&&z-R<b.b[2]&&y+H>b.a[1]&&y<b.b[1])return b;return null};
function phys(dt){
  const nx=P.x+P.vx*dt;if(hit(nx,P.y,P.z)){if(P.g&&!hit(nx,P.y+.55,P.z)){P.x=nx;P.y+=.55}else P.vx=0}else P.x=nx;
  const nz=P.z+P.vz*dt;if(hit(P.x,P.y,nz)){if(P.g&&!hit(P.x,P.y+.55,nz)){P.z=nz;P.y+=.55}else P.vz=0}else P.z=nz;
  P.vy-=Gdt;const ny=P.y+P.vydt,h=hit(P.x,ny,P.z);
  if(h){if(P.vy<0){P.y=h.b[1];P.g=true}else P.y=h.a[1]-H;P.vy=0}else{P.y=ny;P.g=false}
}
function respawn(){
  const p=SP[Math.random()*SP.length|0];
  Object.assign(P,{x:p[0],y:0,z:p[1],vx:0,vy:0,vz:0,dead:false,yaw:Math.atan2(p[0],p[1]),pitch:0});
  W.forEach(w=>w.m=w.mag);rel=0;$('dm').style.display='none';
}


/* ---------- DISPARO ---------- */
function rb(o,d,a,b){let t0=0,t1=1e9;for(let i=0;i<3;i++){const inv=1/(d[i]||1e-9);let n=(a[i]-o[i])*inv,f=(b[i]-o[i])*inv;if(n>f)[n,f]=[f,n];if(n>t0)t0=n;if(f<t1)t1=f;if(t0>t1)return 1e9}return t0}
const norm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};
function snd(f,d,v){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(40,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(t+d)}
function hitmark(h){const e=$('hm');e.style.opacity=1;e.style.borderColor=h?'#ff0':'#f44';setTimeout(()=>e.style.opacity=0,120);snd(900,.05,.1)}
const rem=new Map();
function shoot(o,d,range,dmg){
  let tw=range,tg=null,hd=false;
  for(const b of B){const t=rb(o,d,b.a,b.b);if(t<tw)tw=t}
  for(const[id,r]of rem){if(r.hp<=0)continue;const t=rb(o,d,[r.x-.4,r.y,r.z-.4],[r.x+.4,r.y+1.95,r.z+.4]);
    if(t<tw){tw=t;tg=id;hd=o[1]+d[1]*t>r.y+1.45}}
  if(tg){ws.send(JSON.stringify({t:'h',id:tg,dmg:dmg*(hd?2:1),hs:hd}));hitmark(hd)}
  return tw;
}
function tracer(o,d,t){
  const a=new THREE.Vector3(o[0]+d[0].6+Math.cos(P.yaw).2,o[1]+d[1].6-.15,o[2]+d[2].6-Math.sin(P.yaw)*.2),
        b=new THREE.Vector3(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t),
        l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:0xffe08a}));
  scene.add(l);setTimeout(()=>{scene.remove(l);l.geometry.dispose()},60);
}
function reload(){const w=W[P.w];if(w.knife||rel>0||w.m===w.mag)return;rel=w.rl;snd(200,.2,.1)}
function fire(){
  const w=W[P.w];if(P.dead||T<nf||rel>0)return;
  if(!w.knife&&w.m<=0){reload();return}
  nf=T+w.r;
  const cp=Math.cos(P.pitch),o=[P.x,P.y+1.6,P.z],f=[-Math.sin(P.yaw)*cp,Math.sin(P.pitch),-Math.cos(P.yaw)*cp];
  if(w.knife){kick=.5;snd(300,.1,.1);shoot(o,f,2.6,w.d);return}
  w.m--;kick=w.pel>1?.12:.05;snd(w.pel>1?120:w.d>50?90:180,.18,.25);
  P.pitch=Math.min(1.5,P.pitch+w.rc*(.7+Math.random().6));P.yaw+=(Math.random()-.5)*w.rc.6;
  const sp=sc&&w.sc?0:w.sp*(sc?.5:1);
  for(let i=0;i<w.pel;i++){const d=norm(f.map(c=>c+(Math.random()-.5)2sp));tracer(o,d,shoot(o,d,120,w.d))}
}
const IC=['','','','',''],SL=$('slots');
W.forEach((w,i)=>{const d=document.createElement('div');d.innerHTML='<small>'+(i+1)+'</small>'+IC[i]+'<i>'+w.n+'</i>';SL.append(d)});
function sw(i){if(i===P.w)return;P.w=i;rel=0;nf=T+.25;$('wn').textContent=W[i].n;[...SL.children].forEach((d,j)=>d.className=j===i?'on':'')}


/* ---------- RED ---------- */
const faceTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#e8b98a';x.fillRect(0,0,64,64);x.fillStyle='#fff';x.fillRect(11,24,18,11);x.fillRect(35,24,18,11);x.fillStyle='#1a2a4a';x.fillRect(19,26,10,9);x.fillRect(35,26,10,9);x.fillStyle='#000';x.fillRect(23,29,4,4);x.fillRect(39,29,4,4);x.fillStyle='#5a3020';x.fillRect(9,17,20,4);x.fillRect(35,17,20,4);x.fillStyle='#9a4a3a';x.fillRect(22,46,20,4);return new THREE.CanvasTexture(c)})();
const vestTex=mkTex(x=>{x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#0003';x.fillRect(16,72,40,38);x.fillRect(72,72,40,38);x.fillStyle='#0002';x.fillRect(0,0,128,14);x.fillRect(58,0,12,128);nse(x,900,.12)});
function mkPlayer(id){
  const g=new THREE.Group(),col=new THREE.Color().setHSL((id*.17)%1,.65,.5),
  M=(c,t)=>new THREE.MeshLambertMaterial({color:c,map:t||null}),
  box=(p,w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(Bx(w,h,d),m);o.position.set(x,y,z);p.add(o);return o},
  piv=(x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);return p},skin=M(0xe8b98a);
  box(g,.6,.75,.32,M(col,vestTex),0,1.12,0);
  box(g,.34,.34,.34,[skin,skin,skin,skin,skin,M(0xffffff,faceTex)],0,1.67,0);
  box(g,.4,.14,.4,M(0x2f3640),0,1.9,0);box(g,.4,.12,.06,M(0x2f3640),0,1.78,.17);
  const legL=piv(-.15,.75),legR=piv(.15,.75),armL=piv(-.4,1.45),armR=piv(.4,1.45);
  for(const l of[legL,legR]){box(l,.25,.6,.27,M(0x2b3140,TX.c),0,-.3,0);box(l,.27,.15,.34,M(0x15171c),0,-.68,-.03)}
  box(armL,.18,.6,.2,M(col),0,-.3,0);
  box(armR,.18,.45,.2,M(col),0,-.22,0);armR.rotation.x=1.5;box(armR,.07,.6,.1,M(0x222222),0,-.55,0);box(armR,.1,.14,.1,skin,0,-.45,0);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true}));sp.scale.set(2.2,.42,1);sp.position.y=2.4;g.add(sp);
  scene.add(g);return{g,legL,legR,armL,sp};
}
function settag(r){
  const k=r.name+'|'+r.lv;if(r.tk===k)return;r.tk=k;
  const c=document.createElement('canvas');c.width=256;c.height=48;const x=c.getContext('2d');
  x.fillStyle='#000a';x.fillRect(0,0,256,48);x.font='bold 24px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffb020';
  x.fillText('Nv'+(r.lv||1)+'  '+r.name,128,26);
  const m=r.sp.material;if(m.map)m.map.dispose();m.map=new THREE.CanvasTexture(c);m.needsUpdate=true;
}
function feed(t){const d=document.createElement('div');d.textContent=t;$('kf').append(d);setTimeout(()=>d.remove(),5000)}
function connect(){
  ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+(tk?'?tk='+encodeURIComponent(tk):''));
  ws.onmessage=e=>{const d=JSON.parse(e.data);
    if(d.t==='hi'){myId=d.id;loadMap(d.m)}
    else if(d.t==='m'){loadMap(d.m);feed('Mapa: '+NAMES[d.m])}
    else if(d.t==='r')respawn();
    else if(d.t==='dm'){$('vg').style.opacity=1;setTimeout(()=>$('vg').style.opacity=0,220)}
    else if(d.t==='xp'){prof=d.p;showProf();pop('+'+d.add+' XP  '+d.why);if(d.up)pop(' ¡NIVEL '+lvl(prof.xp)+'!')}
    else if(d.t==='k'){feed(d.a+'  '+IC[d.w]+(d.hs?'':'')+'  '+d.v);
      if(d.vid===myId){P.dead=true;$('dm').textContent='ELIMINADO POR '+d.a;$('dm').style.display='flex'}}
    else if(d.t==='u'){
      const seen=new Set();
      for(const p of d.p){
        if(p.id===myId){myHp=p.hp;continue}
        seen.add(p.id);let r=rem.get(p.id);
        if(!r){const o=mkPlayer(p.id);r=Object.assign({mesh:o.g},o);r.mesh.position.set(p.x,p.y,p.z);rem.set(p.id,r)}
        Object.assign(r,p);settag(r);
      }
      for(const[id,r]of rem)if(!seen.has(id)){scene.remove(r.mesh);rem.delete(id)}
      if(T>lbT){lbT=T+.5;$('lb').textContent=[...d.p].sort((a,b)=>b.k-a.k).slice(0,6).map(p=>p.k+' / '+p.d+'   '+p.name+(p.id===myId?' ◄':'')).join('\n')}
    }};
  ws.onclose=()=>{myId=0;setTimeout(connect,2000)};
}
setInterval(()=>{if(ws&&ws.readyState===1&&myId)ws.send(JSON.stringify({t:'s',x:+P.x.toFixed(2),y:+P.y.toFixed(2),z:+P.z.toFixed(2),ry:+P.yaw.toFixed(2),w:P.w,n:nm}))},50);


/* ---------- INPUT ---------- */
let tk=null,prof=null,guest=false;
const lvl=x=>Math.floor(Math.sqrt(x/150))+1,lb0=l=>150*(l-1)*(l-1);
async function api(p,b){try{const r=await fetch(p,b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{});return await r.json()}catch(e){return{e:'Sin conexión con el servidor'}}}
function pop(t){const d=document.createElement('div');d.textContent=t;$('pp').append(d);setTimeout(()=>d.remove(),3000)}
function showProf(){
  const u=prof,n=u?u.name:(nm||'Invitado'),x=u?u.xp:0,l=lvl(x),b=lb0(l),nx=150ll,pc=(100*(x-b)/(nx-b))+'%';
  $('who').textContent=n;$('un').textContent=n;$('av').textContent=n[0].toUpperCase();$('ulv').textContent='NIVEL '+l;
  $('hxf').style.width=pc;$('xpf').style.width=pc;$('lvn').textContent=l;
  $('hxt').textContent=u?(x-b)+' / '+(nx-b)+' XP':'Crea una cuenta para guardar tu progreso';
  $('st').innerHTML=u?[['Bajas',u.k],['Muertes',u.d],['K/D',(u.k/Math.max(1,u.d)).toFixed(2)],['Headshots',u.hs]].map(a=>'<div><b>'+a[1]+'</b><small>'+a[0]+'</small></div>').join(''):'';
  if(u){const cy=(u.streak-1)%7+1;
    $('sk').innerHTML=[1,2,3,4,5,6,7].map(d=>'<div class="'+(d<cy?'dn':d===cy?'td':'')+'"><small>Día '+d+'</small><b>+'+d*100+'</b></div>').join('');
    $('skt').textContent=' '+u.streak+' día'+(u.streak>1?'s':'')+' seguidos · récord '+u.best}
  else{$('sk').innerHTML='';$('skt').textContent='Entra con tu cuenta para empezar tu racha diaria'}
  $('lo').style.display=u?'':'none';
}
async function loadTop(){const r=await api('/api/top');
  $('tp').innerHTML=(r.t||[]).map((u,i)=>'<div class="tr"><span>'+(i+1)+'</span><b>'+u.name+'</b><em>Nv '+lvl(u.xp)+'</em></div>').join('')||'<small>Aún no hay jugadores</small>';
  $('onl').textContent=r.o!=null?r.o+' jugador'+(r.o===1?'':'es')+' en línea':''}
function enter(r){tk=r.token;prof=r.p;try{localStorage.tk=tk}catch(e){}nm=prof.name;$('au').style.display='none';showProf();loadTop();
  if(r.bonus)pop(' Racha de '+prof.streak+' día'+(prof.streak>1?'s':'')+': +'+r.bonus+' XP')}
async function auth(mode){$('ae').textContent='';const r=await api('/api/auth',{mode,name:$('iu').value.trim(),pass:$('ip').value});if(r.e){$('ae').textContent=r.e;return}enter(r)}
$('bl').onclick=()=>auth('login');$('br').onclick=()=>auth('register');
$('bg').onclick=()=>{nm=($('iu').value.replace(/\W/g,'')||'Invitado').slice(0,12);guest=true;$('au').style.display='none';showProf();loadTop()};
$('lo').onclick=()=>{try{delete localStorage.tk}catch(e){}location.reload()};
(async()=>{let t;try{t=localStorage.tk}catch(e){}
  if(t){const r=await api('/api/me',{token:t});if(!r.e)return enter({...r,token:t})}
  $('au').style.display='flex';loadTop()})();
$('go').onclick=()=>{
  if(!prof&&!guest){$('au').style.display='flex';return}
  AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  if(!ws)connect();$('go').textContent='CONTINUAR';ren.domElement.requestPointerLock();
};
document.addEventListener('pointerlockchange',()=>{L=document.pointerLockElement===ren.domElement;$('m').style.display=L?'none':'flex';if(!L){md=false;sc=false;loadTop();showProf()}});
document.addEventListener('mousemove',e=>{if(!L)return;const q=.0022cam.fov/80;P.yaw-=e.movementXq;P.pitch=Math.max(-1.5,Math.min(1.5,P.pitch-e.movementY*q))});
document.addEventListener('mousedown',e=>{if(!L)return;if(e.button===0){md=true;fire()}if(e.button===2)sc=true});
document.addEventListener('mouseup',e=>{if(e.button===0)md=false;if(e.button===2)sc=false});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('wheel',e=>{if(L)sw((P.w+(e.deltaY>0?1:4))%5)});
document.addEventListener('keydown',e=>{k[e.code]=1;if(e.code==='KeyR')reload();const n=+e.code.replace('Digit','');if(n>=1&&n<=5)sw(n-1)});
document.addEventListener('keyup',e=>k[e.code]=0);
addEventListener('resize',()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});


/* ---------- BUCLE ---------- */
let last=performance.now();
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
  const w=W[P.w];
  if(B.length){
    if(L&&!P.dead){
      const ix=(k.KeyD?1:0)-(k.KeyA?1:0),iz=(k.KeyW?1:0)-(k.KeyS?1:0),l=Math.hypot(ix,iz)||1,
        sp=(k.ShiftLeft&&!sc?9:6.5)*(sc?.5:1)*w.spd,c=Math.cos(P.yaw),sn=Math.sin(P.yaw),
        tx=(ixc-izsn)/lsp,tz=(-ixsn-izc)/lsp,ac=Math.min(1,(P.g?12:3)*dt);
      P.vx+=(tx-P.vx)*ac;P.vz+=(tz-P.vz)*ac;
      if(k.Space&&P.g){P.vy=8.2;P.g=false}
      if(md&&w.auto)fire();
    }else{P.vx*=.9;P.vz*=.9}
    phys(dt);if(P.y<-20)respawn();
  }
  if(rel>0){rel-=dt;if(rel<=0)w.m=w.mag}
  cam.position.set(P.x,P.y+(P.dead?.4:1.6),P.z);cam.rotation.set(P.pitch,P.yaw,0);
  cam.fov+=((sc?(w.sc?20:62):80)-cam.fov)*Math.min(1,dt*14);cam.updateProjectionMatrix();
  kick*=Math.max(0,1-14*dt);
  VM.forEach((g,j)=>g.visible=j===P.w&&!(sc&&w.sc)&&!P.dead);
  const g=VM[P.w];g.position.set(.22,-.2-(rel>0?.2:0),-.45+(w.knife?-kick*.4:kick));g.rotation.x=w.knife?-kick2.5:kick.8;
  $('sc').style.display=sc&&w.sc?'block':'none';
  $('hp').style.width=Math.max(0,myHp)+'%';$('hp').style.background=myHp>50?'#4cd964':myHp>25?'#ffcc00':'#ff3b30';$('hpt').textContent=Math.max(0,myHp|0);
  $('am').textContent=w.knife?'':w.m+' / '+w.mag+(rel>0?' ⟳':'');
  for(const r of rem.values()){const m=r.mesh,q=Math.min(1,dt*15),ox=m.position.x,oz=m.position.z;m.visible=r.hp>0;
    m.position.x+=(r.x-m.position.x)*q;m.position.y+=(r.y-m.position.y)*q;m.position.z+=(r.z-m.position.z)*q;m.rotation.y=r.ry;
    const v=Math.hypot(m.position.x-ox,m.position.z-oz)/Math.max(dt,.001);r.ph=(r.ph||0)+Math.min(v,9)dt1.6;
    const a=Math.min(1,v/3).9Math.sin(r.ph);r.legL.rotation.x=a;r.legR.rotation.x=-a;r.armL.rotation.x=-a*.8}
  ren.render(scene,cam);
}
loadMap(0);sw(1);sw(0);requestAnimationFrame(loop);
</script></body></html>
