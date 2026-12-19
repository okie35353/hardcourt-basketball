// Shared simulation. Only this factory body is served to authenticated browsers.
module.exports=function simulation(account,headless){
let network=null

const $=id=>headless?null:document.getElementById(id),c=$('c');let g=c?.getContext('2d');const modal=$('modal'),rand=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const roster=`Atlanta Hawks|Trae Young|Dyson Daniels|Jalen Johnson|Zaccharie Risacher|Onyeka Okongwu
Boston Celtics|Jrue Holiday|Derrick White|Jaylen Brown|Jayson Tatum|Kristaps Porzingis
Brooklyn Nets|D’Angelo Russell|Cam Thomas|Cameron Johnson|Noah Clowney|Nic Claxton
Charlotte Hornets|LaMelo Ball|Josh Green|Brandon Miller|Miles Bridges|Mark Williams
Chicago Bulls|Josh Giddey|Coby White|Kevin Huerter|Patrick Williams|Nikola Vucevic
Cleveland Cavaliers|Darius Garland|Donovan Mitchell|Max Strus|Evan Mobley|Jarrett Allen
Dallas Mavericks|Kyrie Irving|Klay Thompson|P.J. Washington|Anthony Davis|Dereck Lively II
Denver Nuggets|Jamal Murray|Christian Braun|Michael Porter Jr.|Aaron Gordon|Nikola Jokic
Detroit Pistons|Cade Cunningham|Jaden Ivey|Ausar Thompson|Tobias Harris|Jalen Duren
Golden State Warriors|Stephen Curry|Brandin Podziemski|Jimmy Butler|Draymond Green|Trayce Jackson-Davis
Houston Rockets|Fred VanVleet|Jalen Green|Dillon Brooks|Amen Thompson|Alperen Sengun
Indiana Pacers|Tyrese Haliburton|Andrew Nembhard|Aaron Nesmith|Pascal Siakam|Myles Turner
LA Clippers|James Harden|Norman Powell|Kawhi Leonard|Derrick Jones Jr.|Ivica Zubac
Los Angeles Lakers|Luka Doncic|Austin Reaves|LeBron James|Rui Hachimura|Jaxson Hayes
Memphis Grizzlies|Ja Morant|Desmond Bane|Jaylen Wells|Jaren Jackson Jr.|Zach Edey
Miami Heat|Tyler Herro|Duncan Robinson|Andrew Wiggins|Nikola Jovic|Bam Adebayo
Milwaukee Bucks|Damian Lillard|Gary Trent Jr.|Khris Middleton|Giannis Antetokounmpo|Brook Lopez
Minnesota Timberwolves|Mike Conley|Anthony Edwards|Jaden McDaniels|Julius Randle|Rudy Gobert
New Orleans Pelicans|Dejounte Murray|CJ McCollum|Trey Murphy III|Zion Williamson|Yves Missi
New York Knicks|Jalen Brunson|Mikal Bridges|Josh Hart|OG Anunoby|Karl-Anthony Towns
Oklahoma City Thunder|Shai Gilgeous-Alexander|Lu Dort|Jalen Williams|Chet Holmgren|Isaiah Hartenstein
Orlando Magic|Jalen Suggs|Kentavious Caldwell-Pope|Franz Wagner|Paolo Banchero|Wendell Carter Jr.
Philadelphia 76ers|Tyrese Maxey|Kelly Oubre Jr.|Paul George|Caleb Martin|Joel Embiid
Phoenix Suns|Tyus Jones|Devin Booker|Bradley Beal|Kevin Durant|Jusuf Nurkic
Portland Trail Blazers|Anfernee Simons|Shaedon Sharpe|Deni Avdija|Jerami Grant|Deandre Ayton
Sacramento Kings|Malik Monk|Zach LaVine|DeMar DeRozan|Keegan Murray|Domantas Sabonis
San Antonio Spurs|Chris Paul|Devin Vassell|Harrison Barnes|Jeremy Sochan|Victor Wembanyama
Toronto Raptors|Immanuel Quickley|Gradey Dick|RJ Barrett|Scottie Barnes|Jakob Poeltl
Utah Jazz|Keyonte George|Collin Sexton|Lauri Markkanen|John Collins|Walker Kessler
Washington Wizards|Jordan Poole|Bub Carrington|Bilal Coulibaly|Kyle Kuzma|Alex Sarr`.split('\n').map(r=>r.split('|'))
const pos=['PG','SG','SF','PF','C'],stats=['Shooting','Handling','Speed','Defense','Steals','Blocks','Strength','Stamina','Dunk','Vertical'],actions=['Up','Left','Down','Right','Sprint','Pass','Shoot','Steal','Block','Crossover','Spin','Stepback','Dunk','Switch','Lock','Alley-Oop','Pause']
function player(name,i){return {name,pos:pos[i],skin:['#b56d44','#663a29','#da9062','#8d4b30','#edb88c'][i],hair:i%3,num:i*6+3,...Object.fromEntries(stats.map((s,j)=>[s,Math.round(73+rand()*14+(j<3?2-i:i-2)*4)]))}}
let S
try{S=JSON.parse(localStorage["friends."+account.id])}catch{}
S??={home:13,away:1,hero:player('Ace Morgan',0),teams:roster.map(r=>r.slice(1).map(player)),keys:'w a s d Shift e Space f r z x c q Tab l 6 Escape'.split(' '),lock:true,length:120}
const kits='E03A3E:FDB927 007A33:FFFFFF 101010:FFFFFF 1D1160:00B5E2 CE1141:000000 860038:FDBB30 00538C:B8C4CA 0E2240:FEC524 C8102E:1D42BA 1D428A:FFC72C CE1141:FFFFFF 002D62:FDBB30 1D428A:C8102E 552583:FDB927 5D76A9:12173F 98002E:F9A01B 00471B:EEE1C6 0C2340:78BE20 0C2340:C8102E 006BB6:F58426 007AC1:EF3B24 0077C0:C4CED4 006BB6:ED174C 1D1160:E56020 E03A3E:000000 5A2D81:FFFFFF 111111:C4CED4 CE1141:101010 4E008E:FFFFFF 002B5C:E31837'.split(' ').map(s=>s.split(':').map(k=>'#'+k))
function kit(side){return kits[side?S.away:S.home]}
function light(hex){let [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16));return r*.3+g*.59+b*.11>147}
function colors(side){
let [a,b]=kit(side),other=kit(0)[0]
if(side&&Math.hypot(...[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)-parseInt(other.slice(i,i+2),16)))<115)return ['#ffffff',a]
return [a,b]}
let fx=[],shout='',stamp=-5
function flash(x,y,col,word,size=65){fx.push({x,y,col,born:t,size});shout=word;stamp=t}
function lob(){
 if(!o||o.s){say('Alley-oop needs team possession');return false}
 let a=o,b=u!==a?u:aim&&!aim.s&&aim!==a?aim:near(hoop(0),mates(a)),h=hoop(0)
 if(dist(b,h)>245){say('Get the receiver closer to the rim');return false}
 flight={kind:'lob',a,b,x:a.x,y:a.y,from:{x:a.x,y:a.y},run:{x:b.x,y:b.y},start:t,len:clamp(dist(b,h)/540,.48,1.2)}
 charge=null;o=null;flash(a.x,a.y-24,'#ffdc65','LOB!',36);return true
}
const fans=Array.from({length:324},(_,i)=>{
 let n=(i*137+Math.floor(i/54)*31)%331
 return {x:(i%54)*18.7+(Math.floor(i/54)%2)*8,r:Math.floor(i/54)%3,j:Math.floor(i/162),s:+((i%54>31)!=(n%9<2)),n}
})
const fanArt=new Map()
function fanSprite(n,s){
 let jersey=n%8===0?'#e5eaf1':kit(s)[+(n%5===0)],skin=['#db9467','#8d5138','#5c3529','#efc59d','#be7341'][n%5],id=jersey+skin+n%4
 if(fanArt.has(id))return fanArt.get(id)
 let a=document.createElement('canvas');a.width=40;a.height=50
 let b=a.getContext('2d');b.scale(2,2);b.translate(10,12)
 function dot(x,y,r,h,c){b.beginPath();b.ellipse(x,y,r,h,0,0,Math.PI*2);b.fillStyle=c;b.fill()}
 dot(0,8,7.7,7,'#0a1020');dot(0,8,7,6.5,jersey)
 dot(0,-1,5.6,6.1,'#191321');dot(0,-1,5,5.6,skin)
 let hair=['#301f22','#17141f','#573424','#261b23'][n%4]
 dot(0,-5,5.6,3.2,hair)
 if(n%4===0){dot(0,-5,6,3,jersey);b.fillStyle='white';b.fillRect(-5,-5,11,1)}
 if(n%4===2)for(let k=-1;k<2;k++)dot(k*3,-6,2.6,3,hair)
 for(let k of [-2,2])dot(k,-1,.72,1,'#241821')
 dot(0,2,1.4,1.1,'#572939')
 b.fillStyle=light(jersey)?ink:'white';b.font='bold 6px Arial';b.textAlign='center';b.fillText(n%33,0,10)
 fanArt.set(id,a);return a
}
function stands(){
 let tick=live||end?t:last*.001
 g.save();g.lineCap='round'
 for(let y of [-32,522])rect(0,y,1000,60,'#0d1729')
 for(let {j,r,x,s,n} of fans){
 let base=(j?532:-30)+r*16+8,phase=tick*(4+n%3)+n
 let age=t-swishes[s]-.32*Math.abs(x-hoop(s).x)/1000
 let cheer=age>=0&&swishes[s]>=0?sat(1-age/2.8):0
 let wave=Math.max(0,Math.sin(tick*1.8-x*.011+j*2))**10
 let hype=Math.max(cheer,wave*.7,flight?.kind==='shot'&&flight.a.s===s?.42:0)
 let y=base+Math.sin(phase)*.85-hype*(4+Math.abs(Math.sin(phase*1.5))*6)
 let xx=x+Math.cos(phase*.65)*1.4
 let hands=n%8===0||hype>.25
 if(hands){
 let clap=Math.abs(Math.sin(phase*1.7))
 for(let k of [-1,1]){
 let hx=xx+k*(n%3===0?clap*6+1:7+clap*2),hy=y-8-clap*5
 line(xx+k*5,y+6,hx,hy,'#cc8b60',3)
 oval(hx,hy,2,2.4,'#ebae7d')
 if(n%13===0&&k===1){line(hx,hy,hx+Math.sin(phase)*9,hy-9,'#fff6d7',3)}
 }}
 g.drawImage(fanSprite(n,s),xx-10,y-12,20,25)
 if(r===1&&n%9===0){
 g.save();g.translate(xx,y-10+hype*-3);g.rotate(Math.sin(phase*.65)*.13)
 rect(-15,-7,30,14,white);rect(-14,-6,28,12,kit(s)[0])
 label(cheer>.1?'YES!':n%2?'GO!':'DEF!',0,3,9,white);g.restore()}
 if(n%17===0&&Math.sin(tick*(3+cheer*4)+n)>.987){
 rect(xx-19,y-19,38,38,shade(xx,y,18,'#ffffffed','#b8dcff00'))
 line(xx-8,y,xx+8,y,white,1);line(xx,y-8,xx,y+8,white,1)}
 }
 for(let rail of [522,12]){
 rect(0,rail,1000,16,'#07101d')
 for(let i=0;i<6;i++){
 let x=i*167,s=i%2,scored=t-swishes[s]<1.75&&swishes[s]>=0
 rect(x,rail,165,3,kit(s)[0]);if(scored)rect(x,rail,165,16,kit(s)[0])
 label(scored?'★   BUCKETS   ★':i===2||i===3?'◆   HARDCOURT   ◆':team(s?S.away:S.home).toUpperCase(),x+83,rail+13,9,'#f0f4ff')}
 for(let k=0;k<3;k++)rect((tick*210+k*333)%1000,rail,37,2,'#faffffbc')
 }
 g.restore()
}
let inbound=null
function baseline(q){
 give(q);inbound={p:q,start:t,x:q.x,y:q.y,edge:q.s?983:17,asked:false}
 q.vx=q.vy=0;q.fall=0
}
function deadBall(dt){
 let a=inbound,p=a.p,z=sat((t-a.start)/.84)
 if(flight){finishFlight();return}
 p.x=mix(a.x,a.edge,ease(z));p.y=mix(a.y,362,ease(z));p.walk+=dt*17
 if(z===1&&(a.asked||t-a.start>(p===u?3:1.56))){
 let list=mates(p).filter(q=>q.fall<=t)
 if(!list.length)return
 let receiver=!p.s&&a.asked&&list.includes(u)?u:!p.s&&list.includes(aim)?aim:near({x:p.s?810:190,y:309},list)
 pass(receiver);flight.from={x:p.x,y:p.y};flight.inbound=true
 }}
function inboundText(){
 if(flight)return 'Inbound pass'
 if(side)return 'Opponent inbound'
 return inbound.asked?'Pass requested':S.keys[5]+' • '+(u===o?'Inbound to selected teammate':'Call for the inbound')
}
function effects(){
fx=fx.filter(a=>t-a.born<.6)
g.save()
for(let a of fx){let k=sat((t-a.born)/.6)
g.globalAlpha=(1-k)**2
for(let i=0;i<18;i++){
 let ang=i*Math.PI/9,r=a.size*(.23+k),len=a.size*(.17+.29*(i%3))
 line(a.x+Math.cos(ang)*r,a.y+Math.sin(ang)*r,a.x+Math.cos(ang)*(r+len),a.y+Math.sin(ang)*(r+len),i%2?'#fffcec':a.col,1.7)
}
g.globalAlpha=1-k;oval(a.x,a.y,a.size*Math.sqrt(k),a.size*.55*Math.sqrt(k),null,a.col,4)
for(let i=0;i<22;i++){let angle=i*2.4,r=a.size*k*(1+i%3*.21);rect(a.x+Math.cos(angle)*r,a.y+Math.sin(angle)*r*.65+k*k*28,4,3,i%2?a.col:white)}}
g.restore()
if(t-stamp<1){g.save();let elapsed=t-stamp,scale=.65+.35*ease(elapsed/.12)+Math.sin(Math.PI*sat(elapsed/.22))*.22
g.globalAlpha=1-ease((elapsed-.72)/.28);g.translate(500,48);g.scale(scale,scale);g.transform(1,0,-.17,1,0,0);let w=shout.length*13+28;rect(-w/2+3,-16,w,30,mint);rect(-w/2,-19,w,30,ink)
for(let i=0;i<3;i++)for(let j of [-1,1])rect(j*(w/2+9+i*7),-18,4,28,mint)
label(shout,0,4,20,mint);g.restore()}
}

const hero=S.hero,team=i=>roster[i][0],options=(arr,val)=>arr.map((x,i)=>'<option value="'+i+'" '+(i==val?'selected':'')+'>'+esc(x)+'</option>').join(''),teams=v=>options(roster.map(r=>r[0]),v)
function save(){if(network||headless)return;try{localStorage["friends."+account.id]=JSON.stringify(S)}catch{$('help').textContent='Browser storage unavailable. Changes last until reload.'}}
let P=[],me,u,o,flight,charge=null,time,points,live=false,paused=false,end=false,held={},t=0,shot,age,notice='',until=0,binding=-1,aim,side=0
const maps=['Arena • Maple','Neon • Midnight','Skyline • Sunset','Lagoon • Palms']
S.map??=0
let swishes=[-2,-2]
const modes=['Exhibition','King of the Court','3-Point Contest','Local 2-Player','Playoffs']
const rules=['5v5 exhibition. Your player starts at their selected position.','1v1 against the computer. First to 21 or the leader after 2:30 wins. Score and keep possession.','Five racks. Five shots each. The last ball on each rack is worth two. Score up to 30 in 60 seconds.','Two players on one keyboard. First to 21 or the leader at the buzzer wins. Possession changes after each basket.','Four teams. Win the semifinal and face a tougher opponent in the championship.']
let mode=0,rival=0,p2,other={},results=[],restart=null,round=0,cup=null
const duel=()=>mode===1||mode===3
const spots=[[846,55],[717,97],[646,275],[717,453],[846,495]]
const rack=()=>Math.min(4,Math.floor(results.length/5))
const second=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight','/','-', 'Enter','k','l','i','o','p','m']
const p2keys=()=>{let used=S.keys.filter((k,i)=>[0,1,2,3,4,6,7,8,9,10,11,12,16].includes(i)),list=[]
for(let k of second){let a=[k,...'yuhjbnv67890;,.[]'].find(x=>!used.includes(x)&&!list.includes(x));list.push(a)}return list}
function format(){if(!headless)$('online').disabled=live;
 let el=$('setup'),labels=el.querySelectorAll(':scope > label')
 el.insertAdjacentHTML('afterbegin','<label class=pick>GAME MODE<select onchange="mode=+this.value;setup();reset();pad()">'+options(modes,mode)+'</select></label>')
 el.querySelector('small').textContent=['5 VS 5','1 VS 1 • 21','25 BALLS','1 VS 1 • LOCAL','5 VS 5 • BRACKET'][mode]
 el.querySelector('h1').textContent=modes[mode]
 el.querySelector('p:last-child').textContent=rules[mode]
 if(mode===2)labels[1].remove()
 if(mode===1||mode===2)labels[3].remove()
 if(duel()||mode===2)labels[4].remove()
 if(duel()){
 labels[1].firstChild.textContent=mode===3?'PLAYER 2 • ATTACK LEFT':'COMPUTER'
 labels[1].insertAdjacentHTML('afterend','<label>Opponent<select onchange="rival=+this.value;reset()">'+options(S.teams[S.away].map(p=>p.name),rival)+'</select></label>')}
 if(mode===4){
 labels[1].firstChild.textContent='SEMIFINAL OPPONENT'
 el.querySelector('.primary').textContent='View bracket →'
 if(S.cup)el.querySelector('.primary').insertAdjacentHTML('beforebegin','<button onclick="resumeCup()">Resume final • '+team(S.cup.home)+'</button>')}
}
function bracket(){
 let rest=roster.map((_,i)=>i).filter(i=>i!==S.home&&i!==S.away)
 let b=rest.splice(Math.floor(rand()*rest.length),1)[0],c=rest[Math.floor(rand()*rest.length)]
 cup={home:S.home,first:S.away,b,c,length:S.length}
 show('Playoffs',bracketView()+'<button class=primary onclick="modal.close();start()">Play semifinal →</button>')
}
function bracketView(){
 let {home,first,b,c,finalist,score}=cup
 return '<div class=grid><article><small>SEMIFINAL 01</small><h3>'+team(home)+'</h3>'+team(first)+'<p>'+(score||'Your game')+'</p></article><article><small>SEMIFINAL 02</small><h3>'+team(b)+'</h3>'+team(c)+'<p>'+(cup.sim||'Simulated')+'</p></article></div><article><small>CHAMPIONSHIP</small><h3>'+(score?team(home)+' vs '+team(finalist):'Winner 01 vs Winner 02')+'</h3></article>'
}
function resumeCup(){
 cup=S.cup;mode=4;S.home=cup.home;S.away=cup.finalist;S.length=cup.length
 if(modal.open)modal.close()
 start(true)
}
function finishGame(){if(headless){live=false;end=true;return}
 live=false;end=true;charge=null;held={};other={};$('pause').hidden=true;$('match').textContent='Matchup'
 let won=points[0]>points[1],title=won?'Victory':'Defeat',html='<h2>'+points.join(' — ')+'</h2><p>'+modes[mode]+'</p>',button='<button onclick="modal.close();start()">Rematch</button>'
 if(mode===3)title='Player '+(won?1:2)+' wins'
 if(mode===2){
 S.best3=Math.max(S.best3||0,points[0]);save();title='3-Point Contest'
 html='<h2>'+points[0]+' / 30</h2><p>'+results.filter(Boolean).length+' made out of '+results.length+' attempts • Best '+S.best3+'</p>'+rackStrip()}
 if(mode===4){
 button='<button onclick="modal.close();leave()">Back to playoffs</button>'
 if(won&&!round){
 let a=70+Math.floor(rand()*44),b=70+Math.floor(rand()*44);if(a===b)a++
 cup.finalist=a>b?cup.b:cup.c;cup.score=points.join(' — ');cup.sim=a+' — '+b;S.cup=cup;save()
 title='Finals bound';html=bracketView();button='<button class=primary onclick="resumeCup()">Play championship →</button>'
 }else if(round){
 if(won){title='Champions';html='<div style="text-align:center"><div style="font-size:88px">🏆</div><h2>'+team(cup.home)+'</h2><p>'+points.join(' — ')+' against '+team(cup.finalist)+'</p></div>'+bracketView()}
 delete S.cup;save()
 }}
 show(title,html+button+(mode===4?'':' <button onclick="modal.close();leave()">Matchup</button>'));hud()
}
function rackStrip(){
 return '<div class=racks>'+spots.map((_,r)=>'<div class="'+(rack()===r?'current':'')+'"><small>RACK '+(r+1)+'</small><br>'+Array.from({length:5},(_,i)=>'<span style="color:'+(results[r*5+i]===undefined?i===4?'#ffd45a':'#8997a8':results[r*5+i]?mint:coral)+'">'+(results[r*5+i]===false?'×':i===4?'★':'●')+'</span>').join(' ')+'</div>').join('')+'</div>'
}
function lineUp(){
 ;[me.x,me.y]=spots[rack()];me.vx=me.vy=0;give(me)
}
function checkBall(p){
 for(let q of P){q.x=q.s?554:446;q.y=275;q.vx=q.vy=0;q.fall=0;q.move=0}
 mouse=null;restart=null;give(p);shot=12
}
function localAction(i,down){
 if(!active())return
 other[i]=down
 if(restart||p2.fall>t)return
 if(!down){if(charge?.player===p2&&charge.i===i&&o===p2)shoot(p2,charge.dunk,fill());return}
 if(i===7)steal(p2)
 if(i===8)block(p2)
 if(o!==p2)return
 if(i===6||i===12){
 if(i===12&&dist(p2,hoop(1))>138){say('P2 • Move closer');return}
 if(!charge)charge={player:p2,i,start:t,dunk:i===12}}
 if(i>=9&&i<=11){
 let v=direction(other);p2.move=t+.35;p2.trick=i;p2.dx=i===11?1:v.x||-1;p2.dy=i===9?v.y||1:v.y
 if(dist(p2,me)<109&&rand()<.48*rate(p2,'Handling')/(rate(me,'Defense')+.25))me.fall=t+1.25
 }}
function direction(k){return {x:+!!k[3]-!!k[1],y:+!!k[2]-!!k[0]}}
function modePad(){
 if(!duel()&&mode!==2)return
 let keys=p2keys()
 Array.from($('pad').children).forEach((b,j)=>{b.hidden=mode===2?![6,16].includes(j+4):[5,13,14,15].includes(j+4)||j+4>=17})
 $('help').textContent=mode===2?'Hold '+S.keys[6]+' and release in green. Gold stars score two. Racks advance automatically.':mode===1?rules[1]:'P1  '+S.keys.slice(0,4).join(' / ')+' • '+S.keys[6]+' shoot   |   P2  '+(keys[0]==='ArrowUp'?'Arrows':keys.slice(0,4).join(' / '))+' • '+[6,12,4,7,8,9,10,11].map(i=>keys[i]+' '+actions[i]).join(' • ')
}
function modeHUD(){
 if(mode===2){
 $('score').innerHTML='<div class=club style="--a:'+kit(0)[0]+'"><em>3-POINT</em><i>'+points[0]+'</i></div><div class=timer>'+Math.ceil(time)+'s<small>RACK '+(rack()+1)+'</small></div><div class=club style="--a:#284266"><em>BEST</em><i>'+(S.best3||0)+'</i></div>'
 $('status').innerHTML=rackStrip();return}
 if(!mode)return
 let label=mode===4?round?'CHAMPIONSHIP':'SEMIFINAL':mode===3?'P1  →   FIRST TO 21   ←  P2':'KING • FIRST TO 21'
 $('status').innerHTML='<b>'+label+'</b><span>'+esc(until>t?notice:inbound?inboundText():mode===1?'Make it, take it':modes[mode])+'</span><small>'+esc(duel()?side?p2.d.name:me.d.name:team(S.home))+'</small>'
}
function courtRacks(){
 for(let [j,[x,y]] of spots.entries()){
 oval(x,y,24,10,null,j===rack()?mint:'#ffffff85',2)
 let Y=y<150?y+92:y-111
 for(let k of [-27,27]){line(x+k,Y,x+k,Y+16,ink,3);oval(x+k,Y+17,4,3,ink)}rect(x-35,Y,70,4,ink);for(let i=0;i<5;i++)if(j*5+i>=results.length)oval(x-26+i*13,Y-6,6,6,i===4?'#ffda58':'#f47a2d',ink,1)
 }
}

function setup(){
$('setup').innerHTML=`<small>EXHIBITION &nbsp; / &nbsp; 5 VS 5</small><h1>Tip-off</h1><label>YOUR TEAM • ATTACK RIGHT<select onchange="choose(+this.value,S.away)">${teams(S.home)}</select></label><label>COMPUTER<select onchange="choose(S.home,+this.value,true)">${teams(S.away)}</select></label><label>Court<select onchange="S.map=+this.value;arena();save()">${options(maps,S.map)}</select></label><label>Game clock<select onchange="S.length=+this.value;save();reset()">
${[60,120,300,600].map(n=>'<option '+(S.length==n?'selected':'')+' value='+n+'>'+n/60+' min</option>').join('')}</select></label><article><small>MY PLAYER • ${hero.pos}</small><div class=row><b>${esc(hero.name)}</b><button onclick="edit(hero)">Edit</button></div></article>${['lock'].map((k,i)=>'<label class=row>'+'Player Lock'+'<input type=checkbox '+(S[k]?'checked':'')+' onchange="toggle(\''+k+'\')"></label>').join('')}<button class=primary onclick="mode===4?bracket():start()">Start game &nbsp; →</button><p>Your player starts in place of the selected position. Preset lineups are editable.</p>`
format()
}
function choose(a,b,away=false){if(live)return;if(a==b){if(away)a=S.away;else b=S.home}S.home=a;S.away=b;save();setup();reset()}
function show(title,html){held={};other={};charge=null;$('title').textContent=title;$('bodybox').innerHTML=html;if(!modal.open)modal.showModal()}
if(!headless)modal.onclose=()=>{if(network)return;binding=-1;save();setup();if(!live&&!end)reset();pad()}
function preview(d,index){
 let el=$('modelView');if(!el)return
 let main=g;g=el.getContext('2d');g.save()
 try{
 let i=pos.indexOf(d.pos)
 rect(0,0,480,500,shade(240,180,310,kits[index][0],'#0a1020'))
 oval(240,433,160,28,'#090e1bbb','#ffffff55')
 g.scale(4.65,4.65)
 drawPlayer({x:51,y:93,d,i,previewTeam:index,s:0,jump:0,move:0,fall:0,walk:0,vx:0,vy:0})
 }finally{g.restore();g=main}
}
function edit(p,idx=S.home){
let custom=p===hero;p??=S.teams[idx][0]
show(custom?'My player':'Roster editor',custom?`<label>Team<select ${live?'disabled':''} onchange="choose(+this.value,S.away);preview(hero,S.home)">${teams(S.home)}</select></label>`:`<div class=grid><label>Team<select onchange="edit(null,+this.value)">${teams(idx)}</select></label><label>Player<select onchange="edit(S.teams[${idx}][this.value],${idx})">${options(S.teams[idx].map(a=>a.name),S.teams[idx].indexOf(p))}</select></label></div>`)
let wrap=document.createElement('div');wrap.style='display:grid;grid-template-columns:32% 1fr;gap:16px;align-items:start'
wrap.innerHTML='<canvas id=modelView width=480 height=500 style="position:sticky;top:12px"></canvas>'
let box=document.createElement('div');box.className='grid';wrap.append(box);$('bodybox').append(wrap)
let redraw=()=>preview(p,custom?S.home:idx);redraw()
let i=pos.indexOf(p.pos)
p.build??=i>=3?2:i===0?0:1;p.sleeve??=i%3;p.legs??=i%3;p.beard??=+(p.num%3===0);p.shoe??='#f7fafc'
let lists={pos,hair:['Crop','Curls','Headband','Twists','Bun','Shaved'],build:['Lean','Athletic','Power'],beard:['Clean shaven','Beard'],sleeve:['None','White','Black'],legs:['None','Black','White']}
for(let k of ['name','num','pos','skin','hair','build','beard','sleeve','legs','shoe',...stats]){
let l=document.createElement('label');l.textContent=({num:'Jersey',pos:'Position',skin:'Skin tone',hair:'Hair',build:'Build',beard:'Facial hair',sleeve:'Arm sleeve',legs:'Tights',shoe:'Sneakers',name:'Name'})[k]||k
let list=lists[k]
let f=document.createElement(list?'select':'input')
if(list)f.innerHTML=options(list,k=='pos'?pos.indexOf(p.pos):p[k])
else{f.type=k=='name'?'text':(k=='skin'||k=='shoe')?'color':'number';f.min=0;f.value=p[k];f.maxLength=22}
f.oninput=()=>{p[k]=k=='pos'?pos[f.value]:k=='name'||k=='skin'||k=='shoe'?f.value:Math.max(0,+f.value||0);save();redraw()};l.append(f);box.append(l)}
$('bodybox').insertAdjacentHTML('beforeend','<p>Ratings can exceed 99. Lineup and position changes apply next game. Ratings apply immediately.</p>')
}
function settings(){show('Controls','<p>Select a key and press its replacement. Duplicate keys swap.</p><div class=grid>'+actions.map((a,i)=>`<label>${a}<button onclick="binding=${i};this.textContent='Press key…'">${esc(S.keys[i])}</button></label>`).join('')+'</div>')}
const hoop=s=>({x:s?91:909,y:275}),dir=p=>p.s?-1:1,near=(a,b)=>b.slice().sort((p,q)=>dist(a,p)-dist(a,q))[0],mates=p=>P.filter(q=>q.s==p.s&&q!=p),foes=p=>P.filter(q=>q.s!=p.s),rate=(p,k)=>Math.sqrt(p.d[k]/80),active=()=>live&&!paused&&(headless||!modal.open)
function say(s){notice=s;until=t+1.55}
function reset(){
other={};restart=null;results=[];p2=null;
inbound=null;fx=[];stamp=-5;swishes=[-2,-2];mouse=null;P=[];points=[0,0];time=S.length;t=until=0;aim=flight=null;held={};other={};charge=null
for(let s of [0,1])for(let i=0;i<5;i++){let d=!s&&i==pos.indexOf(hero.pos)?hero:S.teams[s?S.away:S.home][i],p={s,i,d,x:s?565+i*65:435-i*65,y:[275,113,437,195,355][i],energy:1,fall:0,jump:0,move:0,walk:0,next:0,vx:0,vy:0};P.push(p);if(d===hero)me=p}
if(me.i){let a=P[0];[me.x,a.x]=[a.x,me.x];[me.y,a.y]=[a.y,me.y]}
u=me;give(me)
if(duel()){p2=P[5+rival];P=[me,p2];checkBall(me);if(mode===1)time=150}
if(mode===2){P=[me];time=60;lineUp()}
hud()
}
function start(final=false){$('online').disabled=true;round=final?1:0;$('pause').textContent='Pause';live=true;paused=end=false;reset();document.body.className='live';$('pause').hidden=false;$('match').textContent='Exit game';say(mode===2?'Shoot for 30':'Attack right →');pad()}
function leave(){live=paused=end=false;document.body.className='';$('pause').hidden=true;$('match').textContent='Matchup';setup();reset();pad()}
if(!headless)$('match').onclick=()=>{if(live)show('Leave this match?','<p>The score will reset. Your player and settings stay saved.</p><button onclick="modal.close();leave()">Exit to matchup</button>');else leave()}
function pauseGame(){if(!live)return;paused=!paused;held={};other={};charge=null;$('pause').textContent=paused?'Resume':'Pause'}
if(!headless)$('pause').onclick=pauseGame
function toggle(k){S.lock=!S.lock;u=S.lock?me:o&&!o.s?o:me;charge=null;save();setup();say('Player Lock '+(S.lock?'on':'off'));pad()}
function give(p){
inbound=null;
if(p.s!=side||!flight||flight.kind!='pass')shot=16
side=p.s;o=p;flight=null;age=0;charge=null
if(!S.lock)u=p.s?near(p,foes(p)):p
}
function pass(p){if(!p||!o)return;o.toss=t;flight={a:o,b:p,x:o.x,y:o.y,start:t,len:clamp(dist(o,p)/950,.12,.55),kind:'pass'};o=null;charge=null}
function pressure(p){return Math.min(1.4,foes(p).reduce((n,q)=>n+(q.fall>t?0:Math.max(0,1-dist(q,p)/110)*rate(q,'Defense')*(q.jump>t?1.6:1)),0))}
function meter(p,dunk){
let r=dist(p,hoop(p.s)),v=pressure(p),skill=dunk?(rate(p,'Dunk')+rate(p,'Vertical'))/2:rate(p,'Shooting'),w=clamp(.22*skill/(1+r/420+v*1.6),.012,.32),mid=.63+.05*v
return {r,v,skill,w,mid}}
const fill=()=>1-Math.abs(1-((t-charge.start)*1.45)%2)
function shoot(p,dunk,timing){
let h=hoop(p.s),{r,v,skill,w,mid}=meter(p,dunk),error=Math.abs(timing-mid),perfect=error<=w,def=near(p,foes(p)),poster=dunk&&perfect&&p.d.Dunk>=90&&p.d.Vertical>=90
let make=perfect||rand()<clamp((.85+skill*.34-error*1.8-v*.31-r/880)*(timing>.08?1:.15),0,.94)
let len=dunk?.46:.56+r/895
flight={kind:'shot',a:p,x:p.x,y:p.y,from:{x:p.x,y:p.y},b:h,start:t,len,dunk,make,perfect,def,poster,value:!dunk&&(r>244||Math.abs(p.y-275)>210)?3:2}
let gather=charge?sat((t-charge.start)/.43):0
let delay=(1-gather)*.24
flight.start+=delay;p.gather=gather;p.release=t+delay;p.jump=0;o=null;charge=null
say((perfect?'GREEN! ':make?'On target ':timing<mid?'Early ':'Late ')+Math.round(v*70)+'% contest')
}
function loose(a,x,y){flight={kind:'loose',a,x,y,origin:{x,y},start:t,b:{x:clamp(x+rand()*160-80,55,945),y:clamp(y+rand()*180-90,60,490)},len:.52};o=null;charge=null}
function block(p){
let f=flight;p.jump=t+.55;p.swipe=t
if(f?.kind=='shot'&&f.a.s!=p.s&&(dist(p,f)<84+rate(p,'Vertical')*15)&&(rand()<.46*rate(p,'Blocks'))){
loose(f.a,f.x,f.y);say('BLOCK!');return true}}
function steal(p){p.lunge=t;if(o&&p.s!=o.s&&dist(o,p)<73&&(rand()<.37*rate(p,'Steals')/(.3+rate(o,'Handling')*.7))){give(p);say('Stolen!')}}
function finishFlight(){
let f=flight;if(!f)return
let z=clamp((t-f.start)/f.len,0,1),a=f.from||f.a
if(f.kind=='lob'){
let b=f.b;b.x=mix(f.run.x,869,z);b.y=mix(f.run.y,275,z);f.x=mix(f.from.x,b.x,z);f.y=mix(f.from.y,b.y,z)
if(z>=1){give(b);shoot(b,true,.65);flight.start=t;b.release=t;flight.oop=true;flight.make=rand()<clamp(.83*rate(b,'Dunk')-.22*pressure(b),.15,.99);say('Alley-oop!')}
return}
if(f.kind=='loose'){f.x=mix(f.origin.x,f.b.x,1-(1-z)**2);f.y=mix(f.origin.y,f.b.y,1-(1-z)**2)}
else{f.x=a.x+(f.b.x-a.x)*z;f.y=a.y+(f.b.y-a.y)*z}
if(f.dunk&&z===1)f.a.touchdown=t;if(f.dunk){{let q=near(f,foes(f.a));if(dist(q,f)<48)f.def=q}f.a.x=f.x-dir(f.a)*z*16;f.a.y=f.y;}
if(z<1)return
if(mode===2){
 let value=results.length%5===4?2:1;results.push(f.make)
 if(f.make){points[0]+=value;swishes[0]=t;flash(909,216,mint,value===2?'MONEY +2':'+1',55)}
 else flash(909,216,coral,'MISS',26)
 lineUp();return}
if(f.kind=='pass')give(f.b)
else if(f.kind=='loose'){let q=P.filter(p=>p.fall<=t).sort((a,b)=>dist(f,a)-dist(f,b)-12*(rate(a,'Strength')-rate(b,'Strength')))[0]||me;give(q);say('Rebound • '+q.d.name)}
else if(f.make){
flash(f.b.x,216,f.perfect?mint:'#ffbd55',f.oop?'ALLEY-OOP!':f.dunk?'SLAM!':f.perfect?'PERFECT!':f.value==3?'THREE!':'+2',f.dunk?123:72)
swishes[f.a.s]=t;points[f.a.s]+=f.value
let poster=f.poster&&dist(f.def,f.b)<87
if(poster){f.def.fall=t+1.65;f.def.y+=45}
if(duel()){
 if(headless){u=me}
 restart={p:mode===1?f.a:foes(f.a)[0],at:t+.78};flight=null;charge=null;side=restart.p.s;say('+'+f.value+' • '+(mode===1?'Keep possession':'Change ends'));return}
let q=near(f.b,foes(f.a).filter(p=>p!=f.def||!poster));baseline(q);f.a.celebrate=t;say((poster?'POSTER! ':f.dunk?'DUNK! ':f.perfect?'SWISH! ':'Basket ')+'+'+f.value)
}else{loose(f.a,f.x,f.y);say('Off the rim!')}
}
function input(){return {x:+!!held[3]-!!held[1],y:+!!held[2]-!!held[0]}}
function press(i){if(network){sendInput(i,true);return}
if(i==16){pauseGame();return}
if(!headless&&(duel()||mode===2)&&[14,15].includes(i))return
if(i==14){toggle('lock');return}
if(!active())return
held[i]=true;$('pad')?.children[i-4]?.classList.add("pressed")
if(restart||mode===2&&i!==6||duel()&&(i===5||i===13||!headless&&i>=17))return
if(inbound&&i>=5){if(i===5&&!side)inbound.asked=true;return}
if(i===15){lob();return}
if(u.fall>t)return
let {x,y}=input()
if(i==5&&o){if(o==u){let list=mates(u);pass(aim&&list.includes(aim)?aim:near({x:u.x+(x||(!y?dir(u):0))*240,y:u.y+y*210},list))}else if(o.s==u.s)pass(u)}
if(i==13&&!S.lock&&o!==u){u=aim&&!aim.s?aim:near(o||flight,mates(u))}
if(i==7)steal(u)
if(i==8)block(u)
if((i==6||i==12)&&u==o&&!charge){
if(i==12&&dist(u,hoop(u.s))>138){say('Move closer to dunk');return}
charge={start:t,dunk:i==12,i,player:u}}
if(i>=9&&i<=11&&o===u){
let q=near(u,foes(u));u.move=t+.35;u.trick=i;u.dx=i==11?-dir(u):x||dir(u);u.dy=i==9?(y||Math.sign(u.y-q.y)||1):y
if(dist(u,q)<109&&rand()<.48*rate(u,'Handling')/(rate(q,'Defense')+.25)){q.fall=t+1.25;say('Ankle breaker!')}else say(actions[i])
}}
function release(i){if(network){sendInput(i,false);return}$('pad')?.children[i-4]?.classList.remove("pressed");delete held[i];if(active()&&charge?.i===i&&o==u)shoot(u,charge.dunk,fill())}
const key=e=>mode===3&&e.code==='Slash'?'/':e.key==' '?'Space':e.key.length==1?e.key.toLowerCase():e.key
if(!headless)window.onkeydown=e=>{if(network){let i=S.keys.indexOf(key(e));if(i>=0){e.preventDefault();if(!e.repeat)sendInput(i,true)}return}if(e.metaKey||e.ctrlKey||e.altKey)return;let k=key(e),i=S.keys.indexOf(k)
if(binding>=0){e.preventDefault();if(i>=0)S.keys[i]=S.keys[binding];S.keys[binding]=k;binding=-1;save();settings();return}
if(!modal.open&&live&&mode===3&&p2keys().includes(k)){e.preventDefault();if(!e.repeat)localAction(p2keys().indexOf(k),true);return}
if(modal.open||!live||i<0)return
if(e.target.tagName=='BUTTON'&&k=='Enter'&&i<0)return
e.preventDefault();if(!e.repeat)press(i)}
if(!headless)window.onkeyup=e=>{if(network){sendInput(S.keys.indexOf(key(e)),false);return}let k=key(e);if(mode===3&&p2keys().includes(k))localAction(p2keys().indexOf(k),false);else release(S.keys.indexOf(k))}
if(!headless)window.onblur=()=>{if(network)sendInput(-1,false);else if(active())pauseGame()}
let mouse=null
if(!headless)c.onpointerdown=e=>{if(network||!active()||mode===2)return;let r=c.getBoundingClientRect(),pt={x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*613.75/r.height-32},q=near(pt,P);if(dist(pt,q)<33&&q!=u){aim=q;say('Target • '+q.d.name);mouse=null}else{aim=null;mouse=pt}}
function pad(){
$('pad').innerHTML=''
actions.forEach((a,i)=>{if(i<4)return;let b=document.createElement('button');b.innerHTML='<kbd>'+esc(S.keys[i])+'</kbd> '+a;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(i)};b.onlostpointercapture=()=>release(i);b.tabIndex=-1;$('pad').append(b)})
$('help').textContent=S.keys.slice(0,4).join(' / ')+' to move or click the floor. Click a player to target. Hold Shoot or Dunk and release in green. Pass calls for the ball when off-ball. Switch works with Lock off. Alley-Oop works near the hoop.';modePad()}
function update(dt){
t+=dt
for(let p of P){
 let speed=Math.hypot(p.vx,p.vy)
 p.rhythm=((p.rhythm??.21)+dt*(2.05+Math.min(1.1,speed/190)))%1
 p.stance=mix(p.stance||0,p.s!==side&&!inbound&&p.fall<t?1:0,1-Math.exp(-dt*12))
 p.run=mix(p.run||0,p.fall>t?0:sat(speed/145),1-Math.exp(-dt*16))
}
if(restart){if(t>=restart.at)checkBall(restart.p);else return}
if(inbound)deadBall(dt)
else{time=Math.max(0,time-dt);shot-=dt;age+=dt;finishFlight()}
if(mode===2){if(results.length===25||time<=0&&!flight)finishGame();return}
if(duel()&&Math.max(...points)>=21){finishGame();return}
if(time<=0&&flight?.kind!='shot'){
if(points[0]===points[1]){time=30;say('Overtime • 30 seconds')}
else{finishGame();return}}
if(restart)return
if(shot<=0&&flight?.kind!='shot'&&flight?.kind!='loose'){if(duel())checkBall(side?me:p2);else give(near(o||flight,P.filter(p=>p.s!=side)));say('Shot clock violation')}
if(mode!==3&&!inbound&&o&&o!=u&&age>.6&&o.fall<t){
let r=dist(o,hoop(o.s))
if(r<95||age>1.6&&r<287&&rand()<dt*1.1||shot<1||time<1.1)shoot(o,r<96,.68+(rand()-.5)*(mode===4&&round&&o.s?.46:.68))
else if(!duel()&&age>1.15&&shot>5&&rand()<dt*.38){let q=near(hoop(o.s),mates(o));if(dist(q,hoop(o.s))<r+30)pass(q)}}
for(let p of P){
if(p===inbound?.p||flight?.kind=="lob"&&flight.b==p||p.fall>t||flight?.kind=='shot'&&flight.a==p)continue
let x=0,y=0,speed=127*(.35+.65*rate(p,'Speed')),target,sprint=false
if(mode===4&&round&&p.s)speed*=1.15
if(mode===3&&p===p2){let v=direction(other);x=v.x;y=v.y;sprint=other[4]}
else if(p==u){
let v=input();x=v.x;y=v.y;if(x||y)mouse=null
else if(mouse&&dist(mouse,p)>5){x=mouse.x-p.x;y=mouse.y-p.y}
sprint=held[4];
}else{
if(inbound){
let offset=p.s===side?[158,240,240,335,155][p.i]:[355,430,430,495,360][p.i]
target={x:side?1000-offset:offset,y:[274,120,428,210,360][p.i]};speed*=1.28
}
else if(flight?.kind=='loose')target=flight.b
else if(p==o)target=hoop(p.s)
else if(p.s==side){let h=hoop(side);target={x:h.x-dir(p)*[221,113,113,62,62][p.i],y:[275,93,457,200,350][p.i]+Math.sin(t*2+p.i)*25}}
else{
let a=duel()?me:P[(1-p.s)*5+p.i],h=hoop(side)
target={x:a.x+dir(a)*Math.min(60,dist(a,h)*.6),y:a.y+(275-a.y)*.17}
if(t>p.next&&dist(p,o||flight)<65){p.next=t+1.2;if(o&&age>1.5&&dist(o,p)<48&&rand()<.085){p.next=t+2.6;steal(p)}else if(flight?.kind=='shot'&&rand()<.55)block(p)}}
x=target.x-p.x;y=target.y-p.y;if(Math.hypot(x,y)<6)x=y=0
}
let m=Math.hypot(x,y)||1
if(sprint&&p.energy>.04){speed*=1.55;p.energy-=dt*.19/(.2+rate(p,'Stamina'))}else p.energy=Math.min(1,p.energy+dt*.12)
if(charge&&p===charge.player)speed*=.44
let dash=p.move>t?260*rate(p,'Handling'):0
p.vx+=(x/m*speed+dash*(p.dx||0)-p.vx)*Math.min(1,dt*20);p.vy+=(y/m*speed+dash*(p.dy||0)-p.vy)*Math.min(1,dt*20)
p.x+=p.vx*dt;p.y+=p.vy*dt;p.walk+=Math.min(22,Math.hypot(p.vx,p.vy)*.115)*dt
for(let q of P)if(q!==inbound?.p&&q!=p&&q.fall<t){let d=dist(p,q);if(d<30&&d>.01){p.x+=(p.x-q.x)/d*(30-d)*.38;p.y+=(p.y-q.y)/d*(30-d)*.38}}
p.x=clamp(p.x,41,959);p.y=clamp(p.y,48,502)
}
}
const mint='#71ffca',coral='#ff705b',white='#fff8df',ink='#112135'
function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
function line(x,y,X,Y,color,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=color;g.stroke()}
function oval(x,y,r,h,color,stroke,w=2){g.beginPath();g.ellipse(x,y,r,h,0,0,Math.PI*2);if(color){g.fillStyle=color;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}}
function label(str,x,y,n,color){g.fillStyle=color;g.textAlign='center';g.font='900 '+n+'px Arial';g.fillText(str,x,y)}
if(!headless){g.scale(1.6,1.6);g.translate(0,32)}
function court(){
environment();if(!S.map)
for(let y=29;y<521;y+=12)for(let x=30-(y%5)*31;x<970;x+=157){let k=rand()*18;rect(Math.max(30,x),y,Math.min(970,x+157)-Math.max(30,x),12,'rgb('+(211+k)+','+(149+k)+','+(86+k)+')');line(Math.max(30,x),y,Math.min(970,x+157),y,'#69341920',1)}
line(500,29,500,521,white);oval(500,275,66,66,ink,white,3);oval(500,275,57,57,null,'#61738b')
g.save();g.translate(500,275);g.transform(1,0,-.25,1,0,0);label(['HC','⚡','☀','≈'][S.map],0,16,48,[mint,'#8ffcff','#ffc85c',mint][S.map]);g.restore()
for(let s of [0,1]){
g.save();if(s){g.translate(1000,550);g.rotate(Math.PI)}
rect(30,195,190,160,['#27475b','#6442bc','#993a52','#106373'][S.map]);g.strokeStyle=white;g.lineWidth=2;g.strokeRect(30,195,190,160)
oval(220,275,60,60,null,white)
g.beginPath();g.arc(91,275,244,-Math.asin(210/244),Math.asin(210/244));g.stroke()
for(let y of [65,485])line(30,y,215,y,white)
g.beginPath();g.arc(91,275,41,-Math.PI/2,Math.PI/2);g.stroke()
for(let x=100;x<=178;x+=26)for(let y of [191,359])rect(x,y-4,3,8,white)
g.restore()}
g.strokeStyle=white;g.strokeRect(30,29,940,492)
label(maps[S.map].toUpperCase()+'    /    5 V 5',500,19,12,'#97aec3');label('◆     ◆     ◆',500,541,12,mint)
}
function poly(color,...v){g.beginPath();for(let i=0;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);g.closePath();g.fillStyle=color;g.fill()}
function environment(){
let m=S.map
rect(0,0,1000,550,['#19283c','#112438','#321d46','#133f45'][m])
if(!m)return
g.save();g.beginPath();g.rect(30,29,940,492);g.clip()
let grad=g.createLinearGradient(0,29,0,521)
grad.addColorStop(0,['','#131832','#ff9667','#12878c'][m]);grad.addColorStop(1,['','#313968','#7e427a','#104d61'][m]);rect(30,29,940,492,grad)
if(m==1){
for(let i=-20;i<21;i++){line(500+i*30,29,500+i*70,521,'#8c81ff34',1);if(i>0)line(30,28+i*i*1.5,970,28+i*i*1.5,'#8c81ff44',1)}
for(let x of [300,700])for(let j=0;j<4;j++)line(x-36*j,29,x-36*j-96,155,'#30f9fc18',13)
}else if(m==2){
oval(500,207,151,151,'#ffda86')
for(let j=0;j<10;j++)rect(340,195+j*14,320,j+1,'#dd736d')
for(let j=0;j<2;j++)for(let x=30;x<975;x+=26){let y=240+rand()*110+j*80;rect(x,y,27,521-y,j?'#633668':'#a75170');for(let k=y+7;k<506;k+=12)if(rand()<.55)rect(x+6,k,12,3,'#ffbc8150')}
}else{
for(let j=0;j<12;j++)for(let x=-100;x<1100;x+=70)oval(x+(j%2)*35,472+j*6,36,14,j%2?'#39b3ad':'#227c8c')
for(let x of [105,895]){g.save();g.translate(x,110);g.scale(x>500?-1:1,1);poly('#0c5963',0,0,-44,210,-22,210,6,0);for(let i=0;i<8;i++){g.rotate(.78);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(60,-30,115,26);g.quadraticCurveTo(58,0,0,0);g.fillStyle='#0c5963';g.fill()}g.restore()}}
for(let j=0;j<12000;j++)rect(rand()*1000,rand()*550,1,1,'#ffffff14')
g.restore()
}
function arena(){court();gloss();bg.getContext('2d').drawImage(c,0,0)}
let bg;if(!headless){bg=document.createElement('canvas');bg.width=c.width;bg.height=c.height;arena()}
function basket(s){
g.save();g.translate(hoop(s).x,275+Math.sin((t-swishes[s])*49)*3*(1-sat((t-swishes[s])/.32)));g.scale(s?1:-1,1)
oval(-48,3,43,10,'#0a142352')
rect(-87,-16,23,32,'#081320');rect(-84,-12,17,23,'#405777')
line(-76,0,-76,-67,'#0a1728',16);line(-78,-4,-78,-64,'#627995',6)
line(-76,-24,-37,-64,'#142233',9);line(-76,-24,-37,-64,'#adc1cc',3)
line(-76,-66,-25,-66,ink,12);line(-76,-68,-25,-68,'#b1d2de',5)
rect(-86,-44,21,45,'#102138');rect(-85,-42,5,39,'#31516b');rect(-85,-11,19,4,mint)
poly('#bbebffae',-36,-105,-19,-63,-19,-17,-36,-59)
for(let [a,b,d,e] of [[-36,-105,-19,-63],[-19,-63,-19,-17],[-19,-17,-36,-59],[-36,-59,-36,-105]]){
line(a,b,d,e,ink,6);line(a,b,d,e,'#f2fbff',2)}
line(-31,-78,-24,-60,'#ff5626',2);line(-31,-78,-31,-62,'#ff5626',2);line(-24,-60,-24,-44,'#ff5626',2)
line(-28,-58,-13,-58,'#86371e',6)
let z=clamp((t-swishes[s])/.62,0,1),bounce=Math.sin(z*Math.PI*3.6)*(1-z)**2*17
let tug=Math.sin(z*Math.PI*2)*Math.exp(-z*3)*18
function mesh(i,j){
 let depth=j/4,a=i*Math.PI/6+.27*j
 let width=15-5*depth+Math.max(0,tug)*.24*depth
 return [width*Math.cos(a)+depth*bounce*.55,-58+depth*(23+tug)+(7-4*depth)*Math.sin(a)]
}
for(let j=0;j<4;j++)for(let i=0;i<12;i++){
 let a=mesh(i,j),b=mesh(i,j+1),c=mesh(i-1,j+1)
 for(let q of [b,c])line(...a,...q,i<6?'#fffcf5f5':'#bcd3e4b5',1.05)
}
oval(bounce*.55,-35+tug,10+Math.max(0,tug)*.24,3,null,white,1)
oval(0,-57,16,8,null,'#872411',5);oval(0,-59,16,8,null,'#ff6224',3)
if(z<.394)ball(bounce*.4,-59+71*z)
g.beginPath();g.ellipse(0,-59,16,8,0,0,Math.PI);g.lineWidth=2.5;g.strokeStyle='#ff7128';g.stroke()
g.restore()
}
function shade(x,y,r,a,b){
 let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,a);l.addColorStop(1,b);return l
}
function gloss(){
 g.save();g.beginPath();g.rect(30,29,940,492);g.clip()
 if(!S.map){
 for(let i=0;i<10500;i++){
 let x=rand()*940+30,y=rand()*492+29
 rect(x,y,rand()*47,.55,i%2?'#74371114':'#ffefae2b')
 }
 }
 for(let s of [0,1]){
 g.save();if(s){g.translate(1000,550);g.rotate(Math.PI)}
 for(let j=0;j<3;j++)poly('#ffffff19',42+j*16,211,53+j*16,211,80+j*16,275,53+j*16,339,42+j*16,339,69+j*16,275)
 for(let j=0;j<64;j++){
 let a=(j/63-.5)*2.06
 line(91+250*Math.cos(a),275+250*Math.sin(a),91+254*Math.cos(a),275+254*Math.sin(a),'#ffffff85',1)
 }
 g.restore()
 }
 for(let x of [365,635]){
 g.save();g.translate(x, x===365?487:63);g.transform(1,0,-.24,1,0,0)
 g.globalAlpha=.65;g.fillStyle=S.map?'#f7fbff':'#533122'
 g.font='italic 900 12px Arial';g.textAlign='center';g.fillText('H A R D C O U R T',0,0)
 rect(-71,-9,10,9,g.fillStyle);rect(61,-9,10,9,g.fillStyle);g.restore()
 }
 let col=['#ffe7b2','#28edff','#ffbfa0','#5ef9fa'][S.map]
 rect(0,0,1000,550,shade(500,248,525,'#03032300','#06092261'))
 for(let x of [185,500,815]){
 rect(x-180,29,360,492,shade(x,38,180,col+'5c',col+'00'))
 rect(x-180,29,360,492,shade(x,519,180,col+'38',col+'00'))
 }
 for(let x of [182,270,690,778]){
 poly('#ffffff0d',x,29,x+68,29,x-62,521,x-130,521)
 for(let i=0;i<33;i++)rect(x-i*4,31+i*15,rand()*55+15,rand()*4,'#ffffff0d')
 }
 g.restore()
 g.save();g.translate(500,275)
 oval(0,0,65,65,'#0d192d',white,2)
 oval(0,0,59,59,null,col,1)
 for(let i=0;i<32;i++){g.rotate(Math.PI/16);line(0,50,0,55,i%4?col+'80':white,1.6)}
 g.transform(1,0,-.24,1,0,0)
 for(let j of [-1,1]){
 poly(col,-32,j*27,31,j*27,17,j*31,-18,j*31)
 }
 label(['HC','N°','SS','LP'][S.map],0,17,46,col)
 g.restore()
}
function ball(x,y){
 g.save();g.translate(x,y)
 oval(0,0,9.3,9.3,mode===2&&results.length%5===4?shade(-4,-5,15,'#fffacc','#ffd115'):shade(-4,-5,15,'#ffcb66','#c33a0b'),'#321d16',1.5)
 g.rotate(t*8);line(-9,0,9,0,'#502312',1.1);line(0,-9,0,9,'#502312',1.1)
 for(let k of [-1,1]){g.beginPath();g.moveTo(k*6,-7);g.quadraticCurveTo(k*2,0,k*6,7);g.stroke()}
 g.rotate(-t*8);oval(-3,-5,3,1.4,'#fff7d180');g.restore()
}
function footwork(p,x,y,jump,pace){
 g.save();g.translate(x,y);g.scale(1,.35)
 oval(0,0,32,32,shade(0,0,32,'#10112794','#10112700'))
 if(mode===3&&p===p2)oval(0,0,24,24,null,coral,3)
 if(p===u||p===aim){
 let c=p===aim?'#fff':mint
 oval(0,0,23,23,'#031d3340','#031021',5)
 oval(0,0,23,23,null,c,2)
 g.rotate(t*2)
 for(let j=0;j<3;j++){g.rotate(Math.PI*2/3);g.beginPath();g.arc(0,0,28,0,.85);g.strokeStyle=c;g.lineWidth=3;g.stroke()}
 }
 g.restore()
 if(pace>.7&&p===u){
 for(let i=0;i<6;i++){let k=(t*3+i*.23)%1
 oval(x-p.vx*k*.12+i%2*9-4,y-p.vy*k*.12-k*4,3*k,2*k,'#fffde389')}
 }
}
function surface(c,w){
 let v=g.createLinearGradient(-w,0,w,0)
 for(let [k,amt] of [[0,-.48],[.18,-.21],[.38,.12],[.65,0],[.91,-.3],[1,-.46]]){
 let rgb=c.slice(1).match(/../g).map(x=>parseInt(x,16))
 v.addColorStop(k,'rgb('+rgb.map(x=>Math.round(mix(x,amt<0?0:255,Math.abs(amt)))).join(',')+')')}
 return v
}
function portrait(d,color,turn,reach,blink){
 let hair='#211c20',skin=d.skin
 g.save();g.rotate(-reach*.28)
 let face=surface(skin,5.7)
 oval(-.4,-1,5.8,6.6,hair)
 poly(face,-5,-3,4,-4,5.3,-1,5.6,4,3.6,7,.7,7.3,-3.8,5,-5.5,1)
 if(turn<-.35){oval(-.5,0,5.8,6.8,hair);g.restore();return}
 oval(-4.5,1,1.2,1.9,skin)
 poly('#39181345',-4.8,2,-.9,3,1,6.7,-3.8,5)
 poly(hair,-5,-3,-3.2,-4,-2,0,-3,1,-4,-1,-5,-1)
 let style=d.hair
 if(style===1)for(let i=0;i<11;i++)oval(-.4+5*Math.cos(i*.32),-4-2.6*Math.sin(i*.32),1.75,1.9,i%2?hair:'#302932')
 if(style===2){line(-5,-3,5,-3,color,2.2);line(-4,-3.8,4,-3.8,white,.5)}
 if(style===3)for(let i=0;i<6;i++){let x=-5+i*1.7;line(x,-5,x-1,-2+Math.sin(i)*2,hair,1.6);line(x-1,-3,x-1.3,-2,'#584133',.45)}
 if(style===4){oval(-6,-6,3.7,3.4,hair);line(-5,-6,-3,-4,color,1)}
 if(style===5)oval(-.3,-3,5.4,4.5,face)
 for(let x of [-.3,3.8]){
 line(x-1,-.8,x+1,-.5,'#301d19',.74)
 if(!blink){oval(x,.47,1,.49,'#ffecd8');oval(x+.28,.44,.52,.57,'#211b23')}
 else line(x-.7,.45,x+.7,.45,hair,.4)
 }
 poly('#512c264d',1.9,.6,3,3,1.2,3)
 if(d.beard??(d.num%3===0))poly('#281a1de0',-3.3,.6,-1.5,3.9,2,3.6,5.4,3.8,4.7,6.5,2.5,7.7,0,7.2,-3,5)
 line(.7,4.8,3.6,4.7,'#421f1b',.68);line(1.5,5.3,3,5.2,'#f6c19c88',.4)
 g.restore()
}
function segment(x,y,X,Y,r,R,c){
 g.save();g.translate(x,y);g.rotate(Math.atan2(y-Y,x-X)+Math.PI/2)
 let h=Math.hypot(X-x,Y-y),v=surface(c,r)
 g.beginPath();g.arc(0,0,r,Math.PI,2*Math.PI);g.lineTo(R,h);g.arc(0,h,R,0,Math.PI);g.closePath()
 g.lineWidth=.64;g.strokeStyle='#110f2055';g.stroke();g.fillStyle=v;g.fill();g.restore()
}
const sat=n=>clamp(n,0,1),ease=n=>sat(n)**2*(3-2*sat(n)),mix=(a,b,k)=>a+(b-a)*k
function poseLayer(p,x,y){
 if(!p.sprite){
 let c=document.createElement('canvas');c.width=440;c.height=568;p.sprite=c
 }
 const pen=p.sprite.getContext('2d')
 pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,440,568)
 pen.setTransform(2,0,0,2,220-x*2,490-y*2)
 return pen
}
function composite(p,x,y,jump){
 let img=p.sprite
 g.save()
 g.beginPath();g.rect(30,29,940,492);g.clip()
 g.translate(x,y)
 g.transform(1,0,0,-.4,0,2)
 g.globalAlpha=.135*(1-sat(jump/100))
 g.drawImage(img,-110,-245,220,284)
 g.restore()
 if(p.move>t){
 g.save()
 for(let i=3;i>0;i--){g.globalAlpha=(4-i)*.052;g.drawImage(img,x-110-p.vx*.028*i,y-245-p.vy*.028*i,220,284)}
 g.restore()
 }
 g.drawImage(img,x-110,y-245,220,284)
}
function joint(sx,sy,hx,hy,bend,length){
 let x=hx-sx,y=hy-sy,len=Math.max(.01,Math.hypot(x,y))
 let offset=Math.sqrt(Math.max(0,length*length-len*len*.25))*bend
 return [(sx+hx)*.5+y/len*offset,(sy+hy)*.5-x/len*offset]
}
function arenaLight(){
 let clock=live||end?t:last*.001
 g.save();g.beginPath();g.rect(30,29,940,492);g.clip()
 for(let j of [0,1]){
 let y=j?521:29
 let tint=['#fff5d4','#65ffff','#ffcd88','#b3ffff'][S.map]
 for(let i=0;i<5;i++){
 let x=105+i*196+Math.sin(clock*.72+i*2)*21
 g.save();g.translate(x,y);g.scale(1,.35)
 rect(-120,-120,240,240,shade(0,0,120,tint+'47',tint+'00'))
 for(let k=0;k<4;k++)rect(-24+k*13,-4,10,12,tint+'cf')
 g.restore()
 }}
 g.restore()
}
function nameplates(order){
 let used=[]
 if(charge){let v=charge.player,cx=clamp(v.x-77,8,838)+77,cy=v.y<182?v.y+47:v.y-148
 for(let offset of [-8,8])used.push({x:cx,y:cy+offset,w:167})}
 if(charge)for(let dy=-120;dy<=-40;dy+=14)used.push({x:charge.player.x+dir(charge.player)*10,y:charge.player.y+dy,w:44})
 for(let p of [u,...order.filter(a=>a!==u)]){
 let name=(p.d).name.split(' ').pop().slice(0,15)
 g.font='900 11px Arial'
 let w=Math.ceil(g.measureText(name).width)+16,x=clamp(p.x,w/2+2,998-w/2),y=p.y+14
 let best=Infinity,choice=[x,y]
 for(let [dx,dy] of [[0,0],[0,17],[-w*.65,0],[w*.65,0],[0,34],[-w*.9,-32],[w*.9,-32],[-104,0],[104,0],[-90,-15],[90,-15]]){
 let cx=clamp(x+dx,w/2+1,999-w/2),cy=clamp(y+dy,34,514)
 let cost=Math.abs(dx)+Math.abs(dy)
 for(let q of used)if(Math.abs(cx-q.x)<(w+q.w)/2+1&&Math.abs(cy-q.y)<17)cost+=500
 for(let q of order)if(q!==p&&Math.abs(cx-q.x)<w/2+10&&cy<q.y+4&&cy>q.y-77)cost+=115
 if(cost<best){best=cost;choice=[cx,cy]}}
 ;[x,y]=choice;used.push({x,y,w})
 if((!charge||Math.abs(x-p.x)<72)&&(Math.abs(x-p.x)>5||Math.abs(y-p.y-14)>5))line(p.x,p.y+3,x,y,'#0c172698',1.4)
 g.save();g.translate(x,y);g.beginPath();g.roundRect(-w/2,-7,w,15,4)
 g.fillStyle=p===u?mint:'#061125dd';g.fill()
 if(p!==u){rect(-w/2+1,-4,3,9,colors(p.s)[0])}
 label(name,1,4,11,p===u?ink:white)
 if(p===u){rect(-w/2+2,8,w-4,2,ink);rect(-w/2+2,8,(w-4)*p.energy,2,mint)}
 g.restore()
 }}

function drawPlayer(p){
let {x,y}=p,d=p.d,red=p.s,[jersey,color]=p.previewTeam!=null?kits[p.previewTeam]:colors(+!!red),sign=dir(p)
let f=flight?.a===p&&flight.kind=='shot'?flight:null,z=f?sat((t-f.start)/f.len):0
let holding=charge&&o===p,elapsed=t-(p.release??-5),follow=1-ease((elapsed-.22)/.21),wind=holding?sat((t-charge.start)/.43):follow
if(elapsed<0)wind=sat(1+elapsed/.24)
let dip=holding||elapsed<0?Math.sin(Math.PI*sat(wind*1.6)):0,lift=holding||elapsed<0?ease((wind-.35)/.65):1-sat(elapsed/.32)**2
let drive=f?.dunk?Math.sin(Math.PI*z):0,swat=sat((p.jump-t)/.55),jump=f?.dunk&&elapsed>=0?32*(1-z)+drive*49:Math.max(lift*32,Math.sin(swat*Math.PI)*43)
let landing=Math.max(Math.sin(Math.PI*sat((elapsed-.31)/.18)),Math.sin(Math.PI*sat((t-(p.touchdown??-2))/.22)),Math.sin(Math.PI*sat((t-p.jump)/.16))*(p.jump>0?1:0))
let bend=10*dip+8*landing,tr=sat((p.move-t)/.35),wave=Math.sin(tr*Math.PI),pace=(p.run||0)*(1-wind)*(1-sat(jump/13)),stride=Math.sin(p.walk)*pace
if(flight?.kind==='lob'&&flight.b===p){let rise=ease(((t-flight.start)/flight.len-.68)/.32);jump=32*rise;wind=rise}
let receiving=flight?.b===p&&flight.kind==='pass'?ease((t-flight.start)/flight.len):0
let throwPose=1-ease((t-(p.toss??-3))/.26),hands=Math.max(throwPose,receiving)
let spin=p.trick==10&&tr?Math.cos(tr*Math.PI*2):1
let duck=f?.dunk?Math.sin(z*Math.PI):0
let finish=f?.dunk?ease((z-.55)/.41):0
let fall=sat((p.fall-t)*4),tilt=fall*ease((1.3-(p.fall-t))/.25)
let bob=(1-Math.cos(p.walk*2))*1.45*pace+Math.sin(t*4+p.i)*.65*(1-pace),reach=Math.max(wind,drive,swat>0?Math.sin(swat*Math.PI):0)
footwork(p,x,y,jump,pace)
if(tr){
for(let i=1;i<=8;i++){let k=(t*3+i*.173)%1
line(x-p.vx*(k*.12),y-i*6,x-p.vx*(k*.12+.04),y-i*6-p.vy*.04,i%2?'#78fff58c':'#ffffff90',1+i%3)}
}
jump=mode===2?jump:Math.min(jump,Math.max(0,y-65))
let mainPen=g
if(p.previewTeam==null)g=poseLayer(p,x,y)
g.save();g.translate(x,y-jump);g.scale(sign,1);g.rotate(tilt*1.48+duck*.055+(p.trick==9?.31:p.trick==11?-.33:0)*wave)
g.lineCap='round';if(p.trick==10&&tr)g.scale(.72+.28*Math.abs(spin),1)
let build=d.build??(p.i>=3?2:p.i===0?0:1),size=.92+.08*build
let guard=(p.stance||0)*(1-reach)
let swipe=Math.sin(Math.PI*sat((t-(p.lunge??-2))/.31))
let cross=p.trick===9?wave:0
let retreat=p.trick===11?wave:0
let low=guard*7+cross*9+pace*3+swipe*6+retreat*4
let hip=-35-1.25*p.i+bend-bob+low,shoulder=hip-23-p.i*.6,lean=clamp(p.vx*sign*.032,-7,8)+dip*4+guard*3+swipe*7+cross*3
let legWear=d.legs??(p.i%3),sleeve=d.sleeve??(p.i%3)
for(let a of [1,-1]){
 let cycle=(p.walk/(2*Math.PI)+(a<0?.5:0))%1
 let step=cycle<.5?0:Math.sin((cycle-.5)*Math.PI*2)*pace
 let along=cycle<.5?1-4*cycle:2*ease((cycle-.5)*2)-1
 let heading=clamp(p.vx*sign/130,-1,1)
 let foot=a*(8+guard*5+wave*4+landing*2)+along*pace*heading*12-jump*.046-duck*(11-a*5)
 let fy=-3-step*13-duck*(a>0?14:7)+along*pace*clamp(p.vy/130,-1,1)*4
 let [knee,ky]=joint(a*5,hip,foot,fy,.83,17+p.i*.55)
 knee+=step*4+duck*5
 let under=legWear===1?'#232533':legWear===2?'#e6e8eb':d.skin
 segment(knee,ky,foot,fy,3.35*size,1.95,under)
 segment(foot,fy,foot+(knee-foot)*.38,mix(fy,ky,.38),2,2.6,'#fafafa')
 segment(5*a,hip,knee,ky,4.9*size,3.2*size,under)
 let hem=mix(5*a,knee,.58),bottom=mix(hip,ky,.58)
 segment(5*a,hip,hem,bottom,5.2*size,4.8*size,jersey)
 line(hem-4.5,bottom+2.5,hem+4.5,bottom+2.5,color,1.2)
 line(9*a,hip,hem+4*a,bottom+2,color,1.5)
 g.save();g.translate(foot,fy);g.rotate(.67*Math.max(0,step)+duck*.55)
 let shoe=d.shoe||'#f7fafc'
 poly('#161320',-3.7,-4,2,-4,6,-1,9,0,9,3,-4,3)
 poly(shoe,-3.2,-4,1.7,-4,4,-1.4,8,.3,8,2,-3.5,2)
 line(-3,1.8,8,1.8,color,1.25);line(-2,-2,2,0,jersey,1.4)
 line(2,-2,4,-1.6,ink,.6);g.restore()}
let phase=p.rhythm??.21,gather=ease(wind)
let bounce=4*phase*(1-phase)
let hand=mix(19+pace*4,23*Math.cos((1-tr)*Math.PI*2),wave)
let bx=mix(hand,13,gather),by=mix(-9-bounce*(31-pace*5)-4*guard,-85,gather)+dip*4
if(cross>0)by=mix(by,-9-Math.cos(tr*Math.PI*2)**2*22,cross)
if(o===p)oval(bx,jump,7,2.6,'#13122133')
function arm(a){
let sx=lean+a*9,sy=shoulder+3,hx=a*(14+guard*14)-a*stride*(10-guard*7),hy=hip+5-guard*15-Math.max(0,-a*stride)*(11-guard*8)
if(guard){hx+=a*3*guard;hy-=guard*(4+3*Math.sin(t*3+p.i+a))}
if(swipe&&a===1){hx=mix(hx,38,swipe);hy=mix(hy,-35,swipe)}
if(o===p&&a===(bx<0?-1:1)){hx=bx;hy=Math.min(by-6,shoulder+27)}
if(a===-1&&o===p&&bx>=0){hx-=pace*4;hy-=pace*6}
if(inbound?.p===p&&o===p){hx=13+a*6;hy=-46}
if(t-(p.celebrate??-10)<1.5&&inbound&&a===1){hx=13;hy=-83+Math.sin(t*16)*5}
if(inbound&&p.s===side&&p!==inbound.p&&a===-1){hx=-15;hy=-77+Math.sin(t*10)*6}
hx=mix(hx,a==1?17:6,reach);hy=mix(hy,a==1?-85:-76,reach)
if(o===p&&wind>0&&a==-1){hx=mix(hx,bx-7,ease(wind*3));hy=mix(hy,by+3,ease(wind*3))}
if(f?.dunk&&a==-1){hx=-22;hy=-34-duck*12}
if(f?.dunk&&a==1){hx=14+2*z-duck*12;hy=-85+26*z}
hx=mix(hx,21+a*3,hands);hy=mix(hy,-49,hands)
let ex=mix(sx+a*6,a==1?19:-4,reach),ey=mix(sy+12,-68,reach)
if(guard){ex=mix(ex,sx+a*11,guard);ey=mix(ey,sy+8,guard)}
if(a==1&&o===p&&!holding){ex=bx*.65+3;ey=(sy+hy)/2}
if(hy< -48&&reach<.3)ey=sy+8
ex=mix(ex,10+a*5,hands)
if(f?.dunk&&a==1){ex=9;ey=hy+12}

let [jx,jy]=joint(sx,sy,hx,hy,hy<sy?-.76*a:.82*a,13.8)
let ik=.82*(1-reach*.72)*(1-.8*guard)
ex=mix(ex,jx,ik);ey=mix(ey,jy,ik)
let fabric=sleeve==1?'#f7f7fc':'#222532'
let compression=sleeve&&a===-1
segment(sx,sy,ex,ey,3.9*size,2.8*size,d.skin)
segment(ex,ey,hx,hy,3.05*size,1.8,compression?fabric:d.skin)
if(compression)segment(ex,ey,mix(sx,ex,.58),mix(sy,ey,.58),3.1*size,3.4*size,fabric)
let snap=elapsed>=0&&elapsed<.4?ease(elapsed/.08):0
let angle=Math.atan2(hy-ey,hx-ex)+snap*2
segment(hx,hy,hx+3.5*Math.cos(angle),hy+3.5*Math.sin(angle),2,1.4,d.skin)
oval(hx+1.8*Math.cos(angle)-1.5,hy+1.8*Math.sin(angle),1.1,1.6,d.skin)
}
arm(1)
segment(lean,shoulder+2,lean+1,shoulder-6,4,3.5,d.skin)
g.save();g.translate(0,hip);g.transform(size,0,-lean/(hip-shoulder),1,0,0)
let top=shoulder-hip
g.beginPath();g.moveTo(-9,1);g.lineTo(-10,top+9);g.quadraticCurveTo(-7,top+5,-9,top);g.lineTo(-4,top-1);g.quadraticCurveTo(0,top+6,4,top-1);g.lineTo(9,top);g.quadraticCurveTo(7,top+5,10,top+9);g.lineTo(9,1);g.closePath()
g.strokeStyle='#17162b';g.lineWidth=1;g.stroke();g.fillStyle=surface(jersey,10);g.fill()
for(let k of [-1,1]){
 line(8*k,top,8.7*k,top+8,color,1.15);line(8.7*k,top+8,8*k,0,color,1.7)
 line(4*k,top-.8,0,top+2.5,color,1)
 poly('#FFFFFF28',k*8,-2,k*8,-7,k*4,-4)
}
line(-9,0,9,0,color,1.2)
g.scale(sign,1)
let print=light(jersey)?ink:'#ffffff'
let word=team(p.previewTeam??(red?S.away:S.home)).split(' ').pop().toUpperCase()
g.font='900 3.7px Arial';g.fillStyle=print;g.textAlign='center';g.fillText(spin<0?d.name.split(' ').pop().toUpperCase():word,0,top+8,15)
g.font='900 10px Arial';g.fillText(d.num,0,-4,14)
g.restore()
g.save();g.translate(lean+1.4,shoulder-8.5);g.rotate(.08*stride-.1*guard)
portrait(d,color,spin,reach,(t+p.i*.6)%3.6<.09);g.restore()
arm(-1)
if(inbound?.p===p&&o===p){bx=13;by=-46}
if((o==p||elapsed<0)&&!(inbound?.p===p&&t-inbound.start<.52))ball(bx,mode===2?by:Math.max(by,10-y+jump))
g.restore()
if(p.previewTeam!=null)return
g=mainPen;composite(p,x,y,jump)
if(p===inbound?.p&&o===p){let xx=p.s?938:62;rect(xx-37,y-94,74,18,ink);label('INBOUND',xx,y-81,11,mint)}
if(mode===3&&p===p2&&!holding)label('P2',x,Math.max(12,y-jump-94),13,ink)
if(p==u){if(!holding){let v=Math.max(13,y-jump-95+2*Math.sin(t*5));poly(ink,x-9,v-9,x+9,v-9,x,v+2);poly(mint,x-6,v-8,x+6,v-8,x,v-1)}}
}
function draw(){
if(mode===2){
 rect(0,-32,1000,614,'#0c1726')
 stands()
 g.save();g.translate(0,92);g.scale(1,.82)
 g.drawImage(bg,0,51,1600,880,0,0,1000,550)
 rect(0,-90,1000,118,'#101e30')
 for(let i=0;i<10;i++)poly('#182941',i*100,-90,i*100+42,-90,i*100-12,28,i*100-54,28)
 label('3-POINT CONTEST',205,-24,29,white)
 label('BALL '+Math.min(25,results.length+1)+' / 25',470,-25,21,mint)
 label(results.length%5===4?'★  MONEY BALL  +2':'REGULAR  +1',666,-25,16,results.length%5===4?'#ffda58':white)
}else{g.drawImage(bg,0,-32,1000,613.75);stands()}
arenaLight()
if(flight?.dunk&&t>=flight.start){
let f=flight,z=sat((t-f.start)/f.len),a=Math.sin(Math.PI*z)
g.save();g.globalAlpha=a*.65
rect(0,0,1000,550,shade(f.x,f.y-80,500,'#11102700','#091126ee'))
g.globalAlpha=a*.7
for(let i=0;i<21;i++){
 let q=(i*.618+z*2)%1,dy=Math.sin(i*9)*72
 let xx=f.x-dir(f.a)*(30+q*134),yy=f.y+dy-78
 line(xx,yy,xx-dir(f.a)*(14+35*q),yy+4,i%2?mint:white,1.4)
}
g.restore()}
basket(0);basket(1);if(mode===2)courtRacks()
let order=P.slice().sort((a,b)=>a.y-b.y);order.forEach(drawPlayer);nameplates(order)
if(inbound&&t-inbound.start>=.244&&t-inbound.start<.52){
let p=inbound.p,k=(t-inbound.start-.244)/.276
ball(mix(hoop(1-p.s).x,p.x+dir(p)*13,k),mix(244,p.y-46,k)+Math.sin(Math.PI*k)*26)}
if(flight&&t>=flight.start){
let f=flight,z=sat((t-f.start)/f.len),d=dir(f.a)
let high=f.kind==='shot'||f.kind==='lob'
let arc=high?Math.min(175,96+dist(f.from,f.b)*.105):20
function path(k){
 let src=f.from||f.a,x=mix(src.x,f.b.x,k),y=mix(src.y,f.b.y,k)
 if(f.kind==='loose')return [f.x,f.y-9-50*(1-k)**2-23*Math.abs(Math.sin(2*Math.PI*k))*(1-k)]
 if(f.dunk)return [x+d*(14*(1-k)-9*Math.sin(Math.PI*k)),y-117+58*k-Math.sin(k*Math.PI)*49]
 if(!high)return [x+dir(f.a)*18*(1-k)+dir(f.b)*18*k,y-46-4*k*(1-k)*(f.inbound?42:22)]
 let start=Math.max(mode===2?-71:-10,src.y-(f.kind==='lob'?46:117)),end=f.b.y-(f.kind==='lob'?117:59)
 let rise=Math.min(arc,((Math.sqrt(start+(mode===2?76:15))+Math.sqrt(end+(mode===2?76:15)))**2)/4)
 return [x+(f.kind==='shot'?d*14*(1-k):d*14*k),mix(start,end,k)-4*k*(1-k)*rise]
}
let [x,y]=path(z)
if(f.perfect&&high&&!f.dunk){
 let a=sat(z*7)*(1-z*.45)
 g.save();g.globalAlpha=a
 rect(x-26,y-26,52,52,shade(x,y,26,'#7effda96','#43ffba00'))
 g.restore()
}
oval(f.x,f.y,7,2.7,'#09122455')
if(high){g.save();g.lineCap='round'
for(let j=12;j>0;j--){let a=path(sat(z-j*.008)),b=path(sat(z-(j-1)*.008))
g.globalAlpha=(13-j)/15;line(...a,...b,f.perfect?mint:'#ffbc5d',14-j)}
g.restore()}
ball(x,y)}
effects();if(charge){let v=charge.player,{mid,w}=meter(v,charge.dunk),x=clamp(v.x-77,8,838),y=v.y<182?v.y+40:v.y-155
g.save();g.shadowColor='#11182b80';g.shadowBlur=10;g.beginPath();g.roundRect(x-5,y-5,164,24,5);g.fillStyle=ink;g.fill();g.restore();rect(x,y,154,14,'#87435e');let left=sat(mid-w),right=sat(mid+w);g.save();g.beginPath();g.rect(x,y,154,14);g.clip();rect(x+left*154,y,154*(right-left),14,'#26ff86');g.restore();rect(x,y,154,3,'#ffffff30')
let mx=x+154*fill();rect(mx-2,y-5,4,24,'white');poly(white,mx-5,y-7,mx+5,y-7,mx,y-1)}
if(mode===2)g.restore()
if(paused||end){rect(0,0,1000,550,'#06101ac4');label(end?'FINAL':'PAUSED',500,286,42,white)}
}
function hud(){if(headless)return;
let n=Math.ceil(time),clock=Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
function club(j){let a=team(j?S.away:S.home).split(' '),last=a.pop()
return `<div class="club" style="--a:${kit(j)[0]}"><div><small>${side===j?'● ':''}${a.join(' ').toUpperCase()}</small><em>${last.toUpperCase()}</em></div><i>${points[j]}</i></div>`}
let markup=club(0)+'<div class=timer>'+clock+'<small>'+(live?inbound?'INBOUND':'SHOT '+Math.max(0,Math.ceil(shot)):end?'FINAL':duel()?'1 VS 1':'5 VS 5')+'</small></div>'+club(1)
if(hud.prev!==markup){$('score').innerHTML=markup;hud.prev=markup}
$('status').innerHTML='<b>'+esc(u.d.name)+'</b><span>'+esc(inbound?inboundText():until>t?notice:live?'Shot clock '+Math.ceil(shot)+'s':'Home attacks right →')+'</span><small>LOCK '+(S.lock?'ON':'OFF')+'</small>'
modeHUD();if(network)onlineHUD();
}
let last=0,refresh=0
function frame(now){let dt=Math.min(.05,(now-last)/1000);last=now
while(!network&&dt>0&&active()){let h=Math.min(dt,1/90);update(h);dt-=h}
draw();if(now>refresh){hud();refresh=now+90}requestAnimationFrame(frame)}


if(headless)return {
 init(names){
   mode=3;S.length=150;S.lock=true;live=true;reset()
   P.forEach((p,i)=>{p.d.name=names[i];for(let k of stats)p.d[k]=82})
 },
 event(seat,i,down){
   if(!live)return
   if(i===-1){if(seat)other={};else held={};if(charge?.player===P[seat])charge=null;return}
   if(seat)localAction(i,down);else if(down)press(i);else release(i)
 },
 step(dt){if(live)update(dt)},
 state(){
   const ref=p=>P.includes(p)?p.s:null
   return {P,t,side,points,time,age,shot,end,swishes,fx:fx.filter(a=>t-a.born<.7),stamp,shout,notice,until,
    u:ref(u),o:ref(o),charge:charge&&{...charge,player:ref(charge.player)},
    flight:flight&&{...flight,a:ref(flight.a),def:ref(flight.def),target:ref(flight.b)}}
 }
}
}
