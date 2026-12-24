// Servidor de Valdebruma: sirve el juego y simula los monstruos para todos los jugadores.
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const web=http.createServer((q,res)=>{res.setHeader('content-type','text/html; charset=utf-8');fs.createReadStream(path.join(__dirname,'index.html')).pipe(res)});
const wss=new WebSocketServer({server:web,maxPayload:4096});
// Misma tabla de monstruos que el cliente
const MON=[];for(let i=0;i<10;i++)MON.push(i===9?{n:'Ogro de la bruma',hx:1050,hy:850,hp:600,atk:22,s:30}:{n:i%2?'Lobo':'Limo',hx:250+(i*347)%900,hy:150+(i*211)%700,hp:i%2?70:50,atk:i%2?9:6,s:16});
[[1750,350],[1780,750],[1900,450],[1920,650]].forEach(([hx,hy])=>MON.push({n:'Esqueleto',hx,hy,hp:160,atk:14,s:16}));
MON.push({n:'Señor de la cripta',hx:1990,hy:550,hp:1400,atk:26,s:34,resp:90000});
const S=MON.map(m=>({hp:m.hp,al:true,x:m.hx,y:m.hy,ox:0,oy:0,at:0,rt:0,c:{}}));
const P=new Map();let nid=0,ev=[],slamN=0;
const ok=a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.y);
wss.on('connection',ws=>{if(wss.clients.size>40)return ws.close();ws.id=++nid;P.set(ws,{peer:ws.id,presence:null,lm:{},hurt:0});
ws.send(JSON.stringify({t:'hello',id:ws.id}));ws.on('error',()=>{});
ws.on('message',d=>{let m;try{m=JSON.parse(d)}catch(e){return}if(!m||typeof m!=='object')return;const p=P.get(ws);
if(m.t==='p'&&m.p&&typeof m.p==='object')p.presence=m.p;else if(m.t==='atk')atk(ws,p,m)});
ws.on('close',()=>{P.delete(ws);for(const q of S)delete q.c[ws.id]})});
function atk(ws,p,m){const q=S[m.i],now=Date.now(),a=p.presence;if(!q||!q.al||!ok(a))return;if(now-(p.lm[m.i]||0)<150)return;
const v=Math.max(1,Math.min(600,Math.round(+m.v)||0));if(Math.hypot(q.x-a.x,q.y-a.y)>480)return;p.lm[m.i]=now;
q.hp-=v;q.c[ws.id]=(q.c[ws.id]|0)+v;ev.push({k:'hit',i:m.i,v,by:ws.id,c:m.c?1:0});
if(q.hp<=0){q.hp=0;q.al=false;q.rt=now+(MON[m.i].resp||30000);ev.push({k:'kill',i:m.i,by:Object.keys(q.c).map(Number)});q.c={}}}
setInterval(()=>{const now=Date.now(),dt=.05,PL=[...P.values()].filter(p=>ok(p.presence));
for(let i=0;i<S.length;i++){const q=S[i],m=MON[i];
if(!q.al){if(now>=q.rt){q.al=true;q.hp=m.hp;q.ox=q.oy=0;q.c={}}continue}
let best=null,bd=1e9;for(const p of PL){const a=p.presence,dh=Math.hypot(a.x-m.hx,a.y-m.hy);if(a.x>2250||Math.hypot(a.x-150,a.y-150)<=170)continue;const d=dh-(a.sh?500:0);if(dh<240&&d<bd){bd=d;best=a}}
const gx=best?best.x-m.hx-25:0,gy=best?best.y-m.hy:0,dx=gx-q.ox,dy=gy-q.oy,l=Math.hypot(dx,dy),st=Math.min(l,70*dt);if(l){q.ox+=dx/l*st;q.oy+=dy/l*st}
q.x=m.hx+q.ox+Math.sin(now/1900+i)*25;q.y=m.hy+q.oy+Math.cos(now/2300+i*2)*20;
for(const [ws,p] of P){const a=p.presence;if(!ok(a)||now<p.hurt||a.x>2250||Math.hypot(a.x-150,a.y-150)<120)continue;
if(Math.hypot(a.x-q.x,a.y-q.y)<m.s+45){if(ws.readyState===1)ws.send(JSON.stringify({t:'hurt',d:m.atk*(.85+Math.random()*.3)}));p.hurt=now+1100}}}
const sn=Math.floor(now/6000);if(sn!==slamN){slamN=sn;const b=S[S.length-1];if(b.al)ev.push({k:'slam',x:b.x,y:b.y})}},50);
setInterval(()=>{const m=S.map(q=>[Math.round(q.x),Math.round(q.y),q.hp,q.al?1:0]),b=S[S.length-1],bt=b.al?6000-Date.now()%6000:0,e=ev;ev=[];
const all=[...P.values()].filter(p=>p.presence).map(p=>({peer:p.peer,presence:p.presence}));
for(const [ws,p] of P)if(ws.readyState===1)ws.send(JSON.stringify({t:'s',p:all.filter(z=>z.peer!==p.peer),m,bt,ev:e}))},100);
web.listen(process.env.PORT||3000,()=>console.log('Valdebruma en marcha'));
