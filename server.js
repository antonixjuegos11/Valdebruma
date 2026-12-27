// Servidor de Valdebruma: sirve el juego y simula los monstruos para todos los jugadores.
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const web=http.createServer((q,res)=>{res.setHeader('content-type','text/html; charset=utf-8');fs.createReadStream(path.join(__dirname,'index.html')).pipe(res)});
const wss=new WebSocketServer({server:web,maxPayload:4096});
// Misma tabla de monstruos que el cliente
const MON=[];for(let i=0;i<10;i++)MON.push(i===9?{n:'Ogro de la bruma',hx:1050,hy:850,hp:600,atk:22,s:30}:{n:i%2?'Lobo':'Limo',hx:250+(i*347)%900,hy:150+(i*211)%700,hp:i%2?70:50,atk:i%2?9:6,s:16});
[[1750,350],[1780,750],[1900,450],[1920,650]].forEach(([hx,hy])=>MON.push({n:'Esqueleto',hx,hy,hp:160,atk:14,s:16}));
MON.push({n:'Señor de la cripta',hx:1990,hy:550,hp:1400,atk:26,s:34,resp:90000});
for(const[n,hp,atk,s,xp,c,pts,per]of[['Escorpión',220,18,18,70,'#a8432f',[[500,1700],[150,1500],[1900,1700],[300,2100],[450,2050],[1650,1700],[350,2300],[1300,1750]]],['Momia',320,22,18,110,'#d8cfa8',[[1800,2000],[500,2650],[1750,1850],[1800,2200],[1950,2350],[600,2900],[1150,2950]]],['Gusano de arena',600,28,26,220,'#c98a4a',[[350,2950],[1400,3150],[1000,3000],[1900,1500]]],['Faraón',3000,34,40,1200,'#e8b84b',[[1800,3000]],120000]])for(const[hx,hy]of pts)MON.push({n,hx,hy,hp,atk,s,xp,c,per,resp:per});
for(const [n,hx,Y,hp,atk,s,xp,c,per] of [
 ['Vigía de escarcha',580,480,1800,16,42,780,'#80e7ff',55000],
 ['Nácar, la devoraluces',1750,460,3800,25,48,1650,'#ffb070',90000],
 ...[[615,1210],[850,830],[260,870],[1420,1270],[1950,970],[1720,1850]].map(([a,b])=>['Lince boreal',a,b,185,12,20,90,'#dae9fa',28000]),
 ...[[480,220],[890,1700],[1480,780],[1950,1450],[1420,280]].map(([a,b])=>['Custodio hueco',a,b,350,18,24,150,'#6997ab',36000])
])MON.push({n,hx,hy:Y-2600,hp,atk,s,xp,c,per,resp:per});
for(const [n,hp,atk,s,xp,c,arr,per] of [
 ['Cangrejo de cobre',480,25,22,148,'#e88d55',[[620,5170],[400,4640],[1050,5060],[1310,4610],[1830,5230]],31000],
 ['Centinela del rayo',850,32,25,280,'#42d3c8',[[830,4400],[1310,5320],[1740,4850]],42000],
 ['Orvén, el ojo del vendaval',5600,39,52,2400,'#83ecf6',[[1800,4440]],85000]
])for(const [hx,hy] of arr)MON.push({n,hx,hy,hp,atk,s,xp,c,per,resp:per});
for(const [n,hp,atk,s,xp,c,arr] of [
 ['Ciervo espectral',195,16,19,90,'#93eddb',[[805,-408],[1210,-190],[1870,-340]]],
 ['Escarabajo solar',450,22,22,176,'#ffc251',[[740,3840],[1080,3540],[1760,3790]]]
])for(const [hx,hy] of arr)MON.push({n,hx,hy,hp,atk,s,xp,c,per:31000,resp:31000});
const eastTowns=[[8870,550,'Sotoluz'],[10200,1650,'Cumbre de Cobre'],[9200,2750,'Puerto Vela'],[13250,550,'Lunaclara'],[16100,550,'Candeleda']];
const eastSafe=(a,b)=>a>=8000&&eastTowns.some(([u,v])=>Math.hypot(a-u,b-v)<330);
for(const [n,hp,atk,s,xp,c,arr,per] of [
 ['Jabalí musgoso',365,21,21,150,'#81b566',[[9500,840],[9870,275],[10800,750],[11640,370],[8300,895]],31000],
 ['Gárgola de cobre',710,30,24,235,'#cb734e',[[8620,1350],[9350,1790],[11060,1370],[11680,1840]],35000],
 ['Corsario de sal',940,35,23,340,'#3ac9c2',[[8440,2460],[9970,2600],[10410,3040],[10990,2330]],40000],
 ['Varda, la guardiana de las mareas',6800,44,52,2850,'#83ecf6',[[11700,2750]],85000]
])for(const [hx,hy] of arr)MON.push({n,hx,hy,hp,atk,s,xp,c,per,resp:per});

for(const [n,lv,hp,atk,s,xp,c,arr] of [
 ['Polilla de vidrio',21,990,36,23,420,'#a2fbed',[[12740,820],[13870,345],[14800,710],[15100,300]]],
 ['Centinela de basalto',24,1390,42,26,560,'#ffb566',[[12640,1320],[13400,1920],[14340,1800],[14950,1280]]],
 ['Raya de tormenta',26,1620,48,27,695,'#d7adff',[[12820,2950],[13540,2400],[14280,3020],[15060,2340]]],
 ['Ursa, corazón de piedra',25,8100,51,50,3650,'#ffac72',[[14760,1660]]],
 ['El astrónomo de sal',28,10600,56,54,4800,'#bdadff',[[14860,2740]]]
])for(const [hx,hy] of arr)MON.push({n,lv,hx,hy,hp,atk,s,xp,c,per:s>=30?38000:20000,resp:s>=30?38000:20000});
for(const [n,lv,hp,atk,s,xp,c,arr] of [
 ['Zorro de rocío',29,1820,51,24,780,'#a7f1e7',[[15720,280],[16680,760],[17130,360],[17550,820]]],
 ['Azor de ceniza',30,2090,55,26,880,'#ffc586',[[15670,1310],[16400,1360],[16900,1950],[17520,1240]]],
 ['Caballero de cera',33,2430,63,28,1050,'#ffecaa',[[15710,2440],[16230,3100],[16700,2540],[17450,3150]]],
 ['Runa, el ala inmóvil',31,12100,63,50,4900,'#ffbc69',[[17400,1670]]],
 ['El rey de las velas',34,15600,72,54,6400,'#88f8ea',[[17320,2730]]]
])for(const [hx,hy] of arr)MON.push({n,lv,hx,hy,hp,atk,s,xp,c,per:s>=30?39000:22000,resp:s>=30?39000:22000});
for(const [n,lv,hp,atk,s,xp,c,arr] of [
 ['Vigía de latón',35,2760,65,23,1250,'#e6af60',[[500,850],[1150,600],[850,2360],[300,2870],[1540,1530]]],
 ['Polilla de tinta',36,2530,68,24,1390,'#a899ff',[[1960,720],[2710,390],[2920,1180],[1580,2630],[2530,3020]]],
 ['Buzo sin rostro',38,3280,74,27,1660,'#56e0c3',[[3310,2310],[4080,2910],[3690,870],[4440,1290],[2780,2340],[4000,2150]]],
 ['El revisor de medianoche',37,18100,78,50,7200,'#ffa04e',[[2000,1660]]],
 ['El Corazón de Liria',40,22400,84,54,8700,'#86f9d5',[[4170,1660]]]
])for(const [a,hy] of arr)MON.push({n,lv,hx:17800+a,hy,hp,atk,s,xp,c,per:s>=30?39000:22000,resp:s>=30?39000:22000});
const vaults=[
 {name:'La abadía sumergida',level:7,gate:[365,215],set:'Marea',color:'#67e6d6',boss:['Silas, el campanero','Madre Abisal'],hp:[1150,2150],atk:[16,21],rank:[7,10]},
 {name:'La fragua del eclipse',level:15,gate:[9900,1730],set:'Ascua',color:'#ff9c59',boss:['Torvak, el herrero','Sol Negro'],hp:[3450,5900],atk:[28,36],rank:[15,19]},
 {name:'El archivo de las mareas',level:26,gate:[13800,2860],set:'Bruma',color:'#b8a4ff',boss:['El escriba ciego','La memoria del mar'],hp:[8500,11500],atk:[47,56],rank:[26,28]},
 {name:'El invernadero de hierro',level:36,gate:[21000,650],set:'Solsticio',color:'#94ee95',boss:['La jardinera de cobre','Raíz de tormenta'],hp:[16200,21100],atk:[73,82],rank:[36,39]}
];
const chamberX=i=>24600+i*1800;
const firstVault=MON.length;
vaults.forEach((v,d)=>v.boss.forEach((n,j)=>{let room=d*2+j;MON.push({n,hx:chamberX(room),hy:700,hp:v.hp[j],atk:v.atk[j],s:j?48:38,xp:(d+1)*(j?900:430),c:v.color,per:23000,resp:23000,room})}));
const S=MON.map(m=>({hp:m.hp,al:true,x:m.hx,y:m.hy,ox:0,oy:0,at:0,rt:0,c:{}}));
const P=new Map();let nid=0,ev=[],slamN=0;
const ok=a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.y);
// Cada héroe conserva una credencial privada. Nunca se incluye en la presencia pública.
const crypto=require('crypto');
const clanPath=process.env.CLAN_FILE||path.join(require('os').homedir(),'.valdebruma','clanes.json');
const legacy=path.join(__dirname,'clanes.json'),backup=clanPath+'.bak';
function writeClans(file,data){
 fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});
 const tmp=file+'.tmp',fd=fs.openSync(tmp,'w',0o600);
 try{fs.writeFileSync(fd,data);fs.fsyncSync(fd)}finally{fs.closeSync(fd)}
 fs.renameSync(tmp,file)
}
function readClans(){
 const files=[clanPath,backup];
 if(!process.env.CLAN_FILE&&!files.some(f=>fs.existsSync(f)))files.push(legacy);
 for(const f of files)if(fs.existsSync(f)){
 let data;
 try{data=JSON.parse(fs.readFileSync(f,'utf8'));if(!Array.isArray(data)||data.some(c=>!c?.members?.length||!Array.isArray(c.chat)))throw Error('Registro inválido')}
 catch(e){console.error('No se pudo leer',f,e.message);continue}
 if(f!==clanPath){writeClans(clanPath,JSON.stringify(data));console.log('Clanes recuperados de',f)}
 return data
 }
 if(files.some(f=>fs.existsSync(f)))throw Error('Revisa los archivos de clan antes de iniciar el servidor.');
 return []
}
let clans=readClans(),committed=JSON.stringify(clans);
const token=n=>crypto.randomBytes(n).toString('hex');
const findClan=p=>p.uid&&clans.find(c=>c.members.some(m=>m.id===p.uid));
const sendClan=(w,obj)=>{if(w.readyState===1)w.send(JSON.stringify({t:'clan',...obj}))};
function notifyClan(w,p,msg=''){
 const c=findClan(p);
 const active=id=>[...P.values()].some(q=>q.uid===id);
 sendClan(w,{msg,ready:!!p.uid,clan:!c?null:{name:c.name,code:c.code,points:c.points,chief:c.members[0].id===p.uid,
 members:c.members.map(m=>({name:m.name,me:m.id===p.uid,tag:m.tag,on:active(m.id)})),chat:c.chat}})
}
function broadcastClan(c){
 if(c)for(const [w,p] of P)if(findClan(p)===c)notifyClan(w,p)
}
function persistClan(c){
 const data=JSON.stringify(clans);
 try{writeClans(clanPath,data)}
 catch(e){
 console.error('Error al guardar clanes',e.message);
 clans=JSON.parse(committed);
 for(const [w,p] of P)if(p.uid)notifyClan(w,p,'No se guardó el cambio. Comprueba los permisos del servidor.');
 return false
 }
 committed=data;
 try{writeClans(backup,data)}catch(e){console.error('No se pudo actualizar la copia del clan',e.message)}
 broadcastClan(c);return true
}
function clanCmd(w,p,m){
 const name=String(m.name||'').trim().slice(0,20);
 if(m.a==='identify'){
 if(p.uid||typeof m.key!=='string'||!/^[a-f0-9]{48}$/.test(m.key))return;
 p.uid=crypto.createHash('sha256').update(m.key).digest('hex');p.nick=name.slice(0,14)||'Viajero';
 const c=findClan(p);if(c){const member=c.members.find(q=>q.id===p.uid);if(member.name!==p.nick){member.name=p.nick;persistClan(c)}else broadcastClan(c)}else notifyClan(w,p);return
 }
 const error=t=>notifyClan(w,p,t);
 if(!p.uid)return error('Espera a que se identifique tu héroe.');
 if(p.clanTime&&Date.now()-p.clanTime<220)return error('Espera un instante.');
 p.clanTime=Date.now();let c=findClan(p);
 if(!c){
 const member={id:p.uid,tag:token(8),name:p.nick};
 if(m.a==='create'){
 if(!/^[\p{L}\p{N}][\p{L}\p{N} '-]{2,19}$/u.test(name))return error('Usa de 3 a 20 caracteres, letras y números.');
 if(clans.some(g=>g.name.toLowerCase()===name.toLowerCase()))return error('Ese nombre ya está en uso.');
 c={name,code:token(6).toUpperCase(),members:[member],points:0,chat:[]};clans.push(c)
 }else if(m.a==='join'){
 c=clans.find(g=>g.code===String(m.code||'').trim().toUpperCase());
 if(!c)return error('Código de invitación incorrecto.');
 if(c.members.length>=30)return error('Clan completo.');
 c.members.push(member)
 }else return notifyClan(w,p)
 }else if(m.a==='chat'){
 const t=String(m.text||'').trim().slice(0,160);if(!t)return;
 c.chat.push([p.nick,t]);c.chat=c.chat.slice(-30)
 }else if(m.a==='leave'||m.a==='kick'){
 const i=c.members.findIndex(q=>m.a==='leave'?q.id===p.uid:q.tag===m.tag);
 if(i<0||m.a==='kick'&&(i===0||c.members[0].id!==p.uid))return error('Acción no permitida.');
 const [old]=c.members.splice(i,1);
 if(!c.members.length)clans.splice(clans.indexOf(c),1);
 if(!persistClan(c))return;for(const [a,q] of P)if(q.uid===old.id)notifyClan(a,q,m.a==='leave'?'Has salido del clan.':'Has salido de la plantilla.');return
 }else if(m.a==='rotate'&&c.members[0].id===p.uid)c.code=token(6).toUpperCase();
 else return notifyClan(w,p);
 persistClan(c)
}
function clanAward(i,q){
 const rewarded=new Set();
 for(const p of P.values())if(q.c[p.peer]>0){
 const c=findClan(p);if(!c||rewarded.has(c))continue;
 rewarded.add(c);c.points+=i>=firstVault?30:10;persistClan(c)
 }
}
// Antesala temporal. Solo los miembros reciben la clave y la lista del grupo.
const waiting=new Map();
function foyerSend(w,data){if(w.readyState===1)w.send(JSON.stringify({t:'foyer',...data}))}
function foyerState(g){
 if(!g)return;
 const people=g.members.map(w=>({nick:P.get(w).nick,ready:!!P.get(w).prepared,lv:P.get(w).presence?.l,c:P.get(w).presence?.c}));
 g.members.forEach((w,i)=>foyerSend(w,{party:{code:g.code,d:g.d,stage:g.stage,people,index:i}}))
}
function foyerLeave(w){
 const p=P.get(w),g=p?.foyer;if(!g)return;
 p.foyer=null;p.prepared=false;g.members=g.members.filter(u=>u!==w);
 if(!g.members.length)waiting.delete(g.code);else foyerState(g);
 foyerSend(w,{party:null})
}
function eligible(p,d){
 const a=p.presence;return p.uid&&ok(a)&&a.l>=vaults[d].level&&((a.x>2250&&a.x<8000)||eastSafe(a.x,a.y)||Math.hypot(a.x-150,a.y-150)<120)
}
function foyerCmd(w,p,m){
 let g=p.foyer;
 const error=msg=>foyerSend(w,{msg});
 if(m.a==='leave')return foyerLeave(w);
 if(m.a==='create'||m.a==='join'){
 if(g)return error('Sal de tu sala antes de entrar en otra.');
 const create=m.a==='create';
 if(!create)g=waiting.get(String(m.code||'').trim().toUpperCase());
 if(!create&&!g)return error('No existe una sala abierta con esa clave.');
 const d=create?m.d:g.d;
 if(!Number.isInteger(d)||!vaults[d]||!eligible(p,d))return error('Necesitas una zona segura y nivel suficiente. Espera a que se sincronice tu posición.');
 if(create){
 let code;do{code=token(3).toUpperCase()}while(waiting.has(code));
 const stage=m.stages?.[d]===1?1:0;
 g={code,d,stage,members:[]};waiting.set(code,g)
 }
 if(g.members.length>=5)return error('La sala está completa.');
 if(g.members.some(u=>P.get(u).uid===p.uid))return error('Este héroe ya está en la sala.');
 if(g.stage&&!m.stages?.[d])return error('El grupo va por el segundo jefe. Crea una sala desde el principio para ir juntos.');
 g.members.push(w);p.foyer=g;p.prepared=false;return foyerState(g)
 }
 if(!g||g.code!==m.code)return;
 if(m.a==='ready'){p.prepared=!p.prepared;return foyerState(g)}
 if(m.a==='launch'&&w===g.members[0]){
 if(!g.members.every(u=>P.get(u).prepared&&eligible(P.get(u),g.d)))return error('Todo el grupo debe estar listo en zona segura.');
 waiting.delete(g.code);
 for(const u of g.members){const a=P.get(u);a.foyer=null;a.prepared=false;foyerSend(u,{party:null,launch:g.d,stage:g.stage})}
 }
}
wss.on('connection',ws=>{if(wss.clients.size>40)return ws.close();ws.id=++nid;P.set(ws,{peer:ws.id,presence:null,lm:{},hurt:0});
ws.send(JSON.stringify({t:'hello',id:ws.id}));ws.on('error',()=>{});
ws.on('message',d=>{let m;try{m=JSON.parse(d)}catch(e){return}if(!m||typeof m!=='object')return;const p=P.get(ws);
if(m.t==='foyer')foyerCmd(ws,p,m);else if(m.t==='clan')clanCmd(ws,p,m);else if(m.t==='p'&&m.p&&typeof m.p==='object')p.presence=m.p;else if(m.t==='atk')atk(ws,p,m);else if(m.t==='tr')trade(ws,p,m)});
ws.on('close',()=>{foyerLeave(ws);endTrade(ws,'El otro jugador se ha desconectado');const old=findClan(P.get(ws));P.delete(ws);broadcastClan(old);for(const q of S)delete q.c[ws.id]})});
// Intercambios: el servidor guarda ambas ofertas y solo cierra el trato si los dos aceptan la misma versión
const MATS=['lucita','pluma','veneno','venda','cristal','reliquia','gel','piel','colmillo','hueso','polvo','cuero','esencia','madera','piedra','hierro'];
const int=(v,max)=>Math.max(0,Math.min(max,Math.floor(+v)||0));
const clean=o=>({gold:int(o&&o.gold,1e6),p:int(o&&o.p,99),mat:Object.fromEntries(MATS.map(k=>[k,int(o&&o.mat&&o.mat[k],9999)]).filter(e=>e[1])),
items:(Array.isArray(o&&o.items)?o.items:[]).slice(0,8).filter(i=>i&&(['w','a','helm','feet','ring','charm'].includes(i.t)&&(['w','a'].includes(i.t)||Number.isInteger(i.v)&&i.v>=1&&i.v<=5))).map(i=>({t:i.t,n:String(i.n).slice(0,40),v:int(i.v,999),r:int(i.r,2),tier:int(i.tier,5)}))});
const tx=(ws,o)=>{if(ws.readyState===1)ws.send(JSON.stringify({t:'tr',...o}))};
const nom=ws=>String(P.get(ws)?.presence?.n||'Jugador').slice(0,14);
const cerca=(a,b)=>{const x=P.get(a)?.presence,y=P.get(b)?.presence;return ok(x)&&ok(y)&&Math.hypot(x.x-y.x,x.y-y.y)<200};
function sync(T){T.w.forEach((ws,i)=>tx(ws,{a:'st',v:T.v,n:nom(T.w[1-i]),theirs:T.o[1-i],ok:T.ok[i],theirOk:T.ok[1-i]}))}
function endTrade(ws,why){const p=P.get(ws),T=p&&p.tr;if(!T)return;for(const w of T.w){const q=P.get(w);if(q)q.tr=null;tx(w,{a:'end',why})}}
function trade(ws,p,m){const T=p.tr;
if(m.a==='req'||m.a==='yes'){const o=[...P.keys()].find(w=>w.id===m.to&&w!==ws);if(!o||T||P.get(o).tr||!cerca(ws,o))return tx(ws,{a:'end',why:'Ese jugador no está disponible'});
if(m.a==='req'){p.ask={to:o.id,at:Date.now()};return tx(o,{a:'req',from:ws.id,n:nom(ws)})}
const ask=P.get(o).ask;if(!ask||ask.to!==ws.id||Date.now()-ask.at>30000)return tx(ws,{a:'end',why:'La petición ha caducado'});
const N={w:[o,ws],o:[clean(),clean()],ok:[false,false],v:0};P.get(o).tr=p.tr=N;P.get(o).ask=null;return sync(N)}
if(!T)return;const i=T.w.indexOf(ws);
if(m.a==='off'){T.o[i]=clean(m.o);T.ok=[false,false];T.v++;sync(T)}
else if(m.a==='no')endTrade(ws,'Intercambio cancelado');
else if(m.a==='ok'&&m.v===T.v){if(!cerca(...T.w))return endTrade(ws,'Os habéis alejado demasiado');T.ok[i]=true;if(!(T.ok[0]&&T.ok[1]))return sync(T);
T.w.forEach((w,j)=>{const q=P.get(w);q.tr=null;tx(w,{a:'done',give:T.o[j],get:T.o[1-j]})})}}
function atk(ws,p,m){const q=S[m.i],now=Date.now(),a=p.presence;if(!q||!q.al||!ok(a))return;if(now-(p.lm[m.i]||0)<150)return;
const v=Math.max(1,Math.min(600,Math.round(+m.v)||0));if(Math.hypot(q.x-a.x,q.y-a.y)>480)return;p.lm[m.i]=now;
q.hp-=v;q.c[ws.id]=(q.c[ws.id]|0)+v;ev.push({k:'hit',i:m.i,v,by:ws.id,c:m.c?1:0});
if(q.hp<=0){if(MON[m.i].s>=30)clanAward(m.i,q);q.hp=0;q.al=false;q.rt=now+(MON[m.i].resp||30000);ev.push({k:'kill',i:m.i,by:Object.keys(q.c).map(Number)});q.c={}}}
setInterval(()=>{const now=Date.now(),dt=.05,PL=[...P.values()].filter(p=>ok(p.presence));
for(let i=0;i<S.length;i++){const q=S[i],m=MON[i];
if(!q.al){if(now>=q.rt){q.al=true;q.hp=m.hp;q.ox=q.oy=0;q.c={}}continue}
let best=null,bd=1e9;for(const p of PL){const a=p.presence,dh=Math.hypot(a.x-m.hx,a.y-m.hy);if((a.x>2250&&a.x<8000||eastSafe(a.x,a.y))||Math.hypot(a.x-150,a.y-150)<=170)continue;const d=dh-(a.sh?500:0);if(!(i>=firstVault&&a.cleared===i)&&dh<240&&d<bd){bd=d;best=a}}
const gx=best?best.x-m.hx-(m.s>=30?65:25):0,gy=best?best.y-m.hy:0,dx=gx-q.ox,dy=gy-q.oy,l=Math.hypot(dx,dy),st=Math.min(l,70*dt);if(l){q.ox+=dx/l*st;q.oy+=dy/l*st}
q.x=m.hx+q.ox+Math.sin(now/1900+i)*25;q.y=m.hy+q.oy+Math.cos(now/2300+i*2)*20;
for(const [ws,p] of P){const a=p.presence;if(!ok(a)||(i>=firstVault&&a.cleared===i)||now<p.hurt||(a.x>2250&&a.x<8000||eastSafe(a.x,a.y))||Math.hypot(a.x-150,a.y-150)<120)continue;
if(Math.hypot(a.x-q.x,a.y-q.y)<m.s+45){if(ws.readyState===1)ws.send(JSON.stringify({t:'hurt',i,d:m.atk*(.85+Math.random()*.3)}));p.hurt=now+1100}}}
const sn=Math.floor(now/6000);if(sn!==slamN){slamN=sn;const b=S[14];if(b.al)ev.push({k:'slam',x:b.x,y:b.y})}},50);
setInterval(()=>{const m=S.map(q=>[Math.round(q.x),Math.round(q.y),q.hp,q.al?1:0]),b=S[14],bt=b.al?6000-Date.now()%6000:0,e=ev;ev=[];
const all=[...P.values()].filter(p=>p.presence).map(p=>({peer:p.peer,presence:p.presence}));
for(const [ws,p] of P)if(ws.readyState===1)ws.send(JSON.stringify({t:'s',p:all.filter(z=>z.peer!==p.peer),m,bt,ev:e}))},100);
web.listen(process.env.PORT||3000,()=>console.log('Valdebruma en marcha'));
