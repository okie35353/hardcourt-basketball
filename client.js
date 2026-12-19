async function api(action,data={}){
 const r=await fetch('/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(r.status===401){location.replace('/');throw Error('Sign in again')}
 const body=await r.json()
 if(!r.ok)throw Error(body.error)
 return body
}
async function signOut(){await api('logout');location.replace('/')}
async function moderate(op,id){
 if(!account.admin)return
 if(op==='ban'&&!confirm('Suspend this account and close its current match?'))return
 try{
 let data=await api('admin',{op,id})
 show('League admin','<p>'+data.users.length+' accounts · '+data.rooms+' rooms</p><button onclick="moderate(\''+(data.open?'close':'open')+'\')">'+(data.open?'Close':'Open')+' registration</button>'+
 data.users.map(a=>'<article class=row><b>'+esc(a.name)+'</b>'+(a.admin?'Admin':a.banned?'<button onclick="moderate(\'unban\','+a.id+')">Unban</button>':'<div><button onclick="moderate(\'kick\','+a.id+')">Sign out</button> <button onclick="moderate(\'ban\','+a.id+')">Ban</button></div>')+'</article>').join('')+
 '<h3>Recent actions</h3>'+data.audit.map(a=>'<p>'+new Date(a.at).toLocaleString()+' · '+esc(a.action)+' · '+esc(a.target)+'</p>').join(''))
 }catch(e){alert(e.message)}
}
let stream,countdown=0,seat=0
function lobby(){
 if(live)return
 show('Online 1v1','<p>First to 21 or the leader after 2:30 wins. Both players use their own movement and shooting keys. Online matches use equal ratings.</p><button class=primary onclick="connectRoom()">Create private room</button><label>Room code<input id=invite maxlength=10 autocomplete=off></label><button onclick="connectRoom($(\'invite\').value.trim())">Join match</button><p id=error></p>')
}
async function connectRoom(code){
 try{
 let result=await api(code===undefined?'create':'join',{code})
 show('Waiting for opponent','<p>Share this room code privately.</p><h1>'+esc(result.code)+'</h1><p>Keep this window open. Close it to cancel.</p>')
 const feed=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/live');stream=feed
 const cancel=()=>{if(stream===feed&&!network){feed.close();stream=null;api('leave').catch(()=>{})}}
 modal.addEventListener('close',cancel,{once:true})
 feed.onmessage=e=>{
 if(feed!==stream)return
 let m=JSON.parse(e.data)
 if(m.closed){stopOnline(m.closed);return}
 if(m.waiting||m.denied)return
 if(!network){
 network=result.code;seat=m.seat;mode=3;S.home=13;S.away=1;restart=null;inbound=null;aim=null;live=true;end=false;paused=false
 modal.removeEventListener('close',cancel);modal.close()
 document.body.className='live';$('match').textContent='Leave court'
 document.querySelectorAll('nav button:not(#match)').forEach(b=>b.hidden=true)
 $('match').onclick=quitRoom
 pad()
 }
 countdown=m.count;applyState(m.state)
 if(end)stopOnline(points[seat]>points[1-seat]?'Victory':'Defeat')
 }
 feed.onclose=feed.onerror=()=>{if(feed===stream)stopOnline('Connection lost')}
 }catch(e){if($('error'))$('error').textContent=e.message;else alert(e.message)}
}
function applyState(s){
 const prior=P
 ;({P,t,side,points,time,age,shot,end,swishes,fx,stamp,shout,notice,until,charge,flight}=s)
 P.forEach((p,i)=>p.sprite=prior[i]?.sprite)
 me=P[0];p2=P[1];u=P[s.u];o=P[s.o]
 if(charge)charge.player=P[charge.player]
 if(flight){flight.a=P[flight.a];flight.def=P[flight.def];if(flight.target!==null)flight.b=P[flight.target]}
}
function onlineHUD(){
 $('status').innerHTML='<b>'+esc(account.name)+' · P'+(seat+1)+'</b><span>'+esc(countdown?'Tip-off in '+countdown:until>t?notice:seat?'← Attack left':'Attack right →')+'</span><small>'+'LIVE 1V1'+'</small>'
 $('help').textContent=S.keys.slice(0,4).join(' / ')+' move · '+S.keys[6]+' shoot · '+S.keys[12]+' dunk · '+S.keys[7]+' steal · '+S.keys[8]+' block'
 Array.from($('pad').children).forEach((b,j)=>b.hidden=[5,13,14,15,16].includes(j+4))
}
function sendInput(i,down){
 if(!network||countdown||![-1,0,1,2,3,4,6,7,8,9,10,11,12].includes(i))return
 if(stream?.readyState===1)stream.send(JSON.stringify({i,down}))
}
function quitRoom(){if(confirm('End the match for both players?'))stopOnline('Left match')}
function stopOnline(reason){
 stream?.close();stream=null;live=false;end=true;network=null
 if(modal.open){location.reload();return}
 show(reason,'<h2>'+points.join(' — ')+'</h2><button class=primary onclick="location.reload()">Return to matchup</button>')
 modal.addEventListener('close',()=>location.reload(),{once:true})
}
$('admin').hidden=!account.admin
$('logout').textContent='Sign out · '+account.name
setup();reset();pad();requestAnimationFrame(frame)
setInterval(async()=>{
 try{const r=await fetch('/me');if(!r.ok||(await r.json()).id!==account.id)location.replace('/')}catch{}
},5000)
