const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process')
test('accounts and rooms',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'hardcourt-')),port=20000+Math.floor(Math.random()*20000),origin='http://127.0.0.1:'+port
 const child=spawn(process.execPath,['server.cjs'],{env:{...process.env,PORT:port,DATA_DIR:dir,PUBLIC_ORIGIN:''},stdio:['ignore','pipe','inherit']})
 t.after(()=>{child.kill();fs.rmSync(dir,{recursive:true,force:true})})
 await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.once('exit',()=>reject(Error('Server exited')))})
 const password='random-'+require('node:crypto').randomUUID()
 const post=(action,cookie='',data={})=>fetch(origin+'/'+action,{method:'POST',headers:{origin,cookie,'Content-Type':'application/json'},body:JSON.stringify(data)})
 async function register(name,extra){
 let r=await post('register','',{name,password,...extra})
 assert.equal(r.status,200)
 return r.headers.get('set-cookie').split(';')[0]
 }
 const guest=await register('player',{admin:true}),friend=await register('friend')
 assert.equal((await post('admin',guest)).status,403)
 assert.equal((await fetch(origin+'/game.js')).status,401)
 for(let cookie of [guest,friend]){
 const script=await (await fetch(origin+'/game.js',{headers:{cookie}})).text()
 new (require('node:vm').Script)(script)
 }
 const room=await (await post('create',guest)).json()
 assert.equal((await post('join',friend,{code:room.code})).status,200)
 const WS=require('ws')
 function connect(cookie){
  const ws=new WS(origin.replace('http','ws')+'/live',{headers:{cookie,origin}})
  ws.on('message',m=>{let v=JSON.parse(m);if(v.state)ws.snapshot=v;if(v.denied)ws.denied=true})
  return ws
 }
 async function until(check){
   for(let i=0;i<150;i++){if(check())return;await new Promise(r=>setTimeout(r,40))}
   assert.fail('Condition timed out')
 }
 const first=connect(guest),second=connect(friend)
 await until(()=>first.snapshot?.count===0&&second.snapshot?.count===0)
 assert.equal(first.snapshot.seat,0);assert.equal(second.snapshot.seat,1)
 const input=(ws,i,down=true)=>ws.send(JSON.stringify({i,down}))
 input(first,15);input(first,21);await until(()=>first.denied)
 input(first,2);await until(()=>first.snapshot.state.P[0].y>285);input(first,2,false)
})
