const {createServer}=require('node:http')
const {DatabaseSync}=require('node:sqlite')
const {randomBytes,createHash,timingSafeEqual,scrypt}=require('node:crypto')
const fs=require('node:fs'),path=require('node:path')
const game=require('./game.cjs')
const {WebSocketServer}=require('ws')
const text=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const port=Number(process.env.PORT||8787),origin=process.env.PUBLIC_ORIGIN||'http://127.0.0.1:'+port
const secure=origin.startsWith('https://')
if(process.env.PUBLIC_ORIGIN&&(!secure||new URL(origin).origin!==origin))throw Error('Use an HTTPS origin without a trailing slash')
const data=process.env.DATA_DIR||path.join(__dirname,'data')
fs.mkdirSync(data,{recursive:true,mode:0o700})
const db=new DatabaseSync(path.join(data,'court.sqlite'))
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT UNIQUE COLLATE NOCASE, salt TEXT, verifier TEXT,admin INTEGER DEFAULT 0,banned INTEGER DEFAULT 0);
CREATE UNIQUE INDEX IF NOT EXISTS sole_admin ON users(admin) WHERE admin=1;
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value INTEGER);
INSERT OR IGNORE INTO settings VALUES('open',1);
CREATE TABLE IF NOT EXISTS audit(at INTEGER, action TEXT, target TEXT);`)
const run=(q,...v)=>db.prepare(q).run(...v),get=(q,...v)=>db.prepare(q).get(...v)
const random=()=>randomBytes(32).toString('hex'),hash=x=>createHash('sha256').update(x).digest('hex')
const sessions=new Map,rooms=new Map,limits=new Map
const fail=(status,message)=>{throw Object.assign(Error(message),{status})}
function limit(id,max,ms){
 let v=limits.get(id)
 if(!v||v.until<Date.now()){v={n:0,until:Date.now()+ms};limits.set(id,v)}
 if(++v.n>max)fail(429,'Too many requests. Try again later.')
}
let busy=0
async function derive(password,salt){
 if(busy>=2)fail(429,'Sign-in busy. Try again shortly.')
 busy++
 try{return await require('node:util').promisify(scrypt)(password,salt,64,{N:32768,r:8,p:3,maxmem:64*1024*1024})}
 finally{busy--}
}
const opened=()=>Boolean(get('SELECT value FROM settings WHERE key=?','open').value)
const account=u=>({id:u.id,name:u.name,admin:!!u.admin})
const allowed=i=>Number.isInteger(i)&&([-1,0,1,2,3,4,6,7,8,9,10,11,12].includes(i))
function find(id){return [...rooms.values()].find(r=>r.players.some(p=>p.id===id))}
function closeRoom(r,message){
 if(!r)return
 rooms.delete(r.code)
 for(const stream of r.streams.values()){send(stream,{closed:message});stream.close()}
}
function revoke(id){
 for(const [token,v] of sessions)if(v.user.id===id)sessions.delete(token)
 closeRoom(find(id),'Player disconnected')
}
function send(stream,state){
 if(stream.readyState===1&&stream.bufferedAmount<65536)stream.send(JSON.stringify(state))
}
function roomAPI(action,user,b,res,token){
 let r=find(user.id)
 if(action==='leave'){closeRoom(r,'Room closed');return {}}
 if(action==='create'||action==='join'){
  limit('rooms'+user.id,20,60000)
  if(r)fail(409,'Leave your current room first.')
  if(action==='create'){
   let code=randomBytes(5).toString('hex').toUpperCase()
   r={code,players:[user],streams:new Map,tokens:new Map,at:Date.now(),last:new Map}
   rooms.set(code,r)
  }else{
   r=rooms.get(String(b.code).toUpperCase())
   if(!r||r.players.length!==1)fail(404,'No open room with that code.')
   r.players.push(user)
   r.sim=game(r.players[0],true);r.sim.init(r.players.map(p=>p.name));r.at=Date.now()
  }
  r.last.set(user.id,Date.now());return {code:r.code}
 }
 if(!r)fail(404,'Room is closed.')
 const seat=r.players.findIndex(p=>p.id===user.id)
 fail(404,'Unknown action')
}
setInterval(()=>{
 for(const r of rooms.values()){
  const now=Date.now()
  if(now-r.at>600000||r.players.some(p=>r.streams.has(p.id)?!sessions.has(r.tokens.get(p.id)):now-r.last.get(p.id)>15000)){closeRoom(r,'Room expired');continue}
  if(!r.sim||r.streams.size!==2)continue
  if(!r.start)r.start=now+2500
  if(now>=r.start)for(let i=0;i<3;i++)r.sim.step(1/90)
  const state=r.sim.state()
  for(let [seat,p] of r.players.entries())send(r.streams.get(p.id),{seat,state,count:Math.max(0,Math.ceil((r.start-now)/1000))})
  if(state.end)closeRoom(r,'Final')
 }
},1000/30)
setInterval(()=>{
 for(let [k,v] of limits)if(v.until<Date.now())limits.delete(k)
 for(let [k,v] of sessions)if(v.until<Date.now())sessions.delete(k)
},15000)
const cookie=secure?'__Host-court':'court'
const script=game.toString().split('let network=null')[1].split('if(headless)return {')[0]
function gameJS(user){
 let body=script
 return 'const account=Object.freeze('+JSON.stringify(user)+'),headless=false;let network=null;\n'+body+text('client.js')
}
async function route(req,res){
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
 res.setHeader('Referrer-Policy','no-referrer')
 const page=(type,s)=>{res.setHeader('Content-Type',type+'; charset=utf-8');res.end(s)}
 const json=v=>page('application/json',JSON.stringify(v))
 const action=req.url.slice(1)
 const token=hash((req.headers.cookie||'').split('; ').find(s=>s.startsWith(cookie+'='))?.split('=')[1]||'')
 const session=sessions.get(token),user=session&&session.until>Date.now()?session.user:null
 if(req.method==='GET'){
  if(req.url==='/')return page('text/html',text(user?'court.html':'signin.html'))
  if(!user)fail(401,'Sign in first.')
  if(action==='game.js')return page('text/javascript',gameJS(user))

  if(action==='me')return json(user)
  fail(404,'Unknown page')
 }
 if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')fail(403,'Request denied.')
 let raw=''
 for await(const buf of req){raw+=buf;if(raw.length>4096)fail(413,'Request too large')}
 let b
 try{b=JSON.parse(raw)}catch{fail(400,'Invalid JSON')}
 if(!b||typeof b!=='object')fail(400,'Invalid request')
 if(['register','login'].includes(action)){
  const {name,password}=b
  if(typeof name!=='string'||!(/^[A-Za-z0-9_]{3,20}$/).test(name)||typeof password!=='string'||password.length<12||password.length>128)fail(400,'Use 3–20 letters, digits or underscores and a 12–128 character password.')
  limit('ip'+req.socket.remoteAddress,50,60000);limit('user'+name.toLowerCase(),10,60000)
  let row=get('SELECT * FROM users WHERE name=?',name)
  const salt=row?.salt||random(),digest=await derive(password,salt)
  if(action==='register'){
   if(row||get('SELECT id FROM users WHERE name=?',name))fail(409,'Username unavailable.')
   if(!opened())fail(403,'Registration is closed.')
   run('INSERT INTO users(name,salt,verifier) VALUES(?,?,?)',name,salt,digest.toString('hex'))
  }else if(!row||!timingSafeEqual(digest,Buffer.from(row.verifier,'hex')))fail(401,'Invalid credentials.')
  row=get('SELECT * FROM users WHERE name=?',name)
  if(row.banned)fail(403,'Account suspended.')
  const secret=random()
  sessions.delete(token);sessions.set(hash(secret),{user:account(row),until:Date.now()+86400000})
  res.setHeader('Set-Cookie',cookie+'='+secret+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=86400'+(secure?'; Secure':''))
  return json(account(row))
 }
 if(!user)fail(401,'Session expired.')
 if(action==='logout'){sessions.delete(token);closeRoom(find(user.id),'Player left');return json({})}
 if(action==='admin'){
  if(!user.admin)fail(403,'Admin only.')
  if(b.op){
   let target='registration'
   if(b.op==='open'||b.op==='close')run('UPDATE settings SET value=? WHERE key=?',Number(b.op==='open'),'open')
   else{
    const row=get('SELECT id,admin,name FROM users WHERE id=?',Number(b.id))
    if(!row||row.admin||!['ban','unban','kick'].includes(b.op))fail(400,'Invalid moderation action.')
    if(b.op!=='kick')run('UPDATE users SET banned=? WHERE id=?',Number(b.op==='ban'),row.id)
    if(b.op!=='unban')revoke(row.id)
    target=row.name
   }
   run('INSERT INTO audit VALUES(?,?,?)',Date.now(),b.op,target)
  }
  return json({open:opened(),users:db.prepare('SELECT id,name,admin,banned FROM users').all(),rooms:rooms.size,audit:db.prepare('SELECT * FROM audit ORDER BY rowid DESC LIMIT 15').all()})
 }
 if(action==='events')fail(405,'Use GET')
 json(roomAPI(action,user,b,res,token))
}
const server=createServer((req,res)=>route(req,res).catch(e=>{
 if(!e.status)console.error(e.message)
 if(!res.headersSent)res.writeHead(e.status||500,{'Content-Type':'application/json'})
 res.end(JSON.stringify({error:e.status?e.message:'Server error'}))
 }))
const sockets=new WebSocketServer({noServer:true,maxPayload:512,perMessageDeflate:false})
server.on('upgrade',(req,socket,head)=>{
 socket.on('error',()=>{})
 const token=hash((req.headers.cookie||'').split('; ').find(s=>s.startsWith(cookie+'='))?.split('=')[1]||'')
 const session=sessions.get(token),user=session?.user,r=user&&find(user.id)
 if(req.url!=='/live'||req.headers.origin!==origin||!r||session.until<=Date.now()||r.streams.has(user.id))return socket.destroy()
 sockets.handleUpgrade(req,socket,head,ws=>{
  ws.on('error',()=>ws.terminate())
  r.streams.set(user.id,ws);r.tokens.set(user.id,token)
  send(ws,{waiting:true,code:r.code})
  ws.on('close',()=>{if(r.streams.get(user.id)===ws&&rooms.has(r.code))closeRoom(r,'Player disconnected')})
  ws.on('message',raw=>{
   try{
    if(!r.sim||!r.start||Date.now()<r.start||!rooms.has(r.code))return
    if(!sessions.has(token)||session.until<=Date.now())return ws.close()
    limit('inputs'+user.id,90,1000)
    const b=JSON.parse(raw.toString())
    if(typeof b.down!=='boolean'||!allowed(b.i))return send(ws,{denied:true})
    r.sim.event(r.players.findIndex(p=>p.id===user.id),b.i,b.down)
   }catch{ws.close(1008,'Invalid input')}
  })
 })
})
server.listen(port,secure?'0.0.0.0':'127.0.0.1',()=>console.log('Hardcourt '+origin))
