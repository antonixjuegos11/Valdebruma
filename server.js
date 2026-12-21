const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const web=http.createServer((q,res)=>{res.setHeader('content-type','text/html; charset=utf-8');fs.createReadStream(path.join(__dirname,'index.html')).pipe(res)});
const wss=new WebSocketServer({server:web,maxPayload:4096}),state=new Map();let n=0;
wss.on('connection',ws=>{if(wss.clients.size>40)return ws.close();ws.id='p'+(++n);
ws.on('error',()=>{});
ws.on('message',d=>{try{const o=JSON.parse(d);if(o&&typeof o==='object')state.set(ws,{peer:ws.id,presence:o})}catch(e){}});
ws.on('close',()=>state.delete(ws))});
setInterval(()=>{for(const c of wss.clients)if(c.readyState===1)c.send(JSON.stringify([...state].filter(([w])=>w!==c).map(([,v])=>v)))},100);
web.listen(process.env.PORT||3000,()=>console.log('Valdebruma en marcha'));
