
const TYPES=[['+5',0x00e5ff],['+10',0x00b0ff],['+20',0x2962ff],['x2',0xff4081],['x3',0xd500f9],['Speed',0xffea00],['Shield',0xffffff],['Chest',0xb26a00]];
function label(t,c){const v=document.createElement('canvas');v.width=256;v.height=96;const g=v.getContext('2d');g.font='900 56px system-ui';g.textAlign='center';g.lineWidth=10;g.strokeStyle='#14213d';g.strokeText(t,128,68);g.fillStyle=c;g.fillText(t,128,68);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(v),depthTest:false}));s.scale.set(8,3,1);scene.add(s);return s}
const spot=()=>{let x,z;do{x=R()*140-70;z=R()*140-70}while(blocks.some(b=>Math.hypot(x-b.x,z-b.z)<b.r+4));return{x,z}};
let pickups=[];TYPES.forEach(([t,c],k)=>{for(let i=0;i<(k<2?3:1);i++){const css='#'+c.toString(16).padStart(6,'0');pickups.push({k,t,ring:mesh(new THREE.CylinderGeometry(2.5,2.5,.2,20),c,0,.15,0),s:label(t,css),wait:0})}});
function place(p){Object.assign(p,spot());p.ring.position.set(p.x,.15,p.z);p.s.position.set(p.x,4,p.z)}
let floats=[];function float(t,x,z){const s=label(t,'#fff');s.position.set(x,5,z);floats.push({s,life:1})}
const tags=[];

let teams=[],neutrals=[],mode,state='menu',time=0,absorbed=0,chests=0;
const man=(x,z)=>({x,z,p:R()*7});
function add(t,n,x,z){n=Math.min(n,CAP-t.m.length);for(let i=0;i<n;i++)t.m.push(man((x??t.x)+R()*3-1.5,(z??t.z)+R()*3-1.5));return n}
function spawn(i,n){const p=i?spot():{x:0,z:0},me=teams[0];
 if(i&&me){let k=0;while(Math.hypot(p.x-me.x,p.z-me.z)<35&&k++<30)Object.assign(p,spot())}
 const t={i,x:p.x,z:p.z,dx:0,dz:0,m:[],agg:.6+R()*.8,think:0,boost:0,shield:i?0:4,dead:0};add(t,n);teams[i]=t}
function start(k){mode=k;state='play';time=k=='Time attack'?180:0;absorbed=chests=0;teams=[];floats.forEach(f=>scene.remove(f.s));floats=[];
 spawn(0,5);for(let i=1;i<6;i++)spawn(i,3+i);neutrals=[];for(let i=0;i<140;i++){const p=spot();neutrals.push(man(p.x,p.z))}
 pickups.forEach(p=>{place(p);p.wait=0});$('menu').style.display='none';$('hud').style.display=$('map').style.display=$('pause').style.display='';bits=[]}
function end(win){state='over';won=win;beep(win?500:150,.6);const n=teams[0].m.length,rank=1+teams.filter(t=>t.m.length>n).length,coins=Math.floor(absorbed/5+n/10)+chests*25+(win?100:0);
 save.coins+=coins;save.xp+=n+absorbed;save.best=Math.max(save.best,n);save.games++;if(win)save.wins++;store();
 show(`<h1>${win?'Winner!':mode=='Time attack'&&n?'Time’s up':'Eaten!'}</h1><p>${win?'':'Winning crew: '+NAMES[teams.reduce((a,t)=>t.m.length>a.m.length?t:a).i]+'<br>'}Final crowd ${n}<br>Rank ${rank} of 6<br>Absorbed ${absorbed}<br>Coins earned ${coins}</p><button data-s="${mode}">Play again</button><button data-a="home">Menu</button>`)}
function show(h){$('hud').style.display=$('map').style.display=$('pause').style.display=state=='menu'?'none':'';$('menu').innerHTML=LOGO+h;$('menu').style.display='block'}
function home(){state='menu';neutrals=[];teams=COL.map((c,i)=>{const t={i,x:(i-2.5)*3.6,z:i%2*2+5,m:[]};for(let k=0;k<5;k++)t.m.push({x:t.x+R()*3-1.5,z:t.z+R()*3-1.5,p:R()*7,cheer:k%2==0});return t});show(`<p>Grow bigger. Eat smaller. Rule the arena.</p><p>Gather grey people. Eat crowds smaller than yours. Run from bigger ones.</p>${['Classic','Time attack','Survival','Endless'].map(m=>`<button data-s="${m}">${m}</button>`).join('')}<p>Shop: team colors</p>${SKINS.map((s,i)=>`<button data-k="${i}">${s[0]} ${save.skins.includes(i)?(save.skin==i?'✓':''):s[2]+' coins'}</button>`).join('')}<p>Level ${1+Math.floor(save.xp/500)}, ${save.coins} coins<br>Best crowd ${save.best}, wins ${save.wins} of ${save.games}</p><button data-a="snd">Sound: ${mute?'off':'on'}</button>`)}
$('menu').onclick=e=>{const d=e.target.dataset;if(d.s)start(d.s);if(d.a=='home')home();if(d.a=='snd'){mute=!mute;home()}if(d.a=='go'){state='play';$('menu').style.display='none'}
 if(d.k){const i=+d.k;if(!save.skins.includes(i)){if(save.coins<SKINS[i][2])return;save.coins-=SKINS[i][2];save.skins.push(i)}save.skin=i;store();home()}};
function pause(){if(state=='play'){state='pause';show('<h1>Paused</h1><button data-a="go">Resume</button><button data-a="home">Quit</button>')}}
$('pause').onclick=pause;document.addEventListener('visibilitychange',()=>document.hidden&&pause());

const keys={};let aim={x:0,z:0},anchor=null;
onkeydown=e=>{keys[e.code]=1;if(e.code=='Escape')pause()};onkeyup=e=>keys[e.code]=0;
const cv=ren.domElement;
function point(e){const o=anchor||{x:innerWidth/2,y:innerHeight/2},x=e.clientX-o.x,y=e.clientY-o.y,d=Math.max(Math.hypot(x,y),45);aim={x:x/d,z:y/d}}
cv.onpointerdown=e=>{if(e.pointerType!='mouse'){anchor={x:e.clientX,y:e.clientY};Object.assign($('joy').style,{display:'block',left:e.clientX+'px',top:e.clientY+'px'});cv.setPointerCapture(e.pointerId)}};
cv.onpointermove=e=>{if(e.pointerType=='mouse'||anchor)point(e)};
cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerType!='mouse'){anchor=null;aim={x:0,z:0};$('joy').style.display='none'}};

const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),rad=t=>.7*Math.sqrt(t.m.length)+1;
function push(o,pad){for(const b of blocks.concat(cars)){const x=o.x-b.x,z=o.z-b.z,d=Math.hypot(x,z),m=b.r+pad;if(d<m&&d>0){o.x=b.x+x/d*m;o.z=b.z+z/d*m}}
 o.x=Math.max(-H+1,Math.min(H-1,o.x));o.z=Math.max(-H+1,Math.min(H-1,o.z))}
function think(t){let threat,prey,td=24,pd=45*t.agg;const n=t.m.length;
 for(const o of teams){if(o==t||!o.m.length)continue;const d=dist(t,o);
  if(o.m.length>n&&d<td){td=d;threat=o}if(o.m.length<n&&d<pd&&!(o.shield>0)){pd=d;prey=o}}
 let x,z;
 if(threat){x=t.x-threat.x;z=t.z-threat.z;x-=t.x*Math.abs(t.x)/250;z-=t.z*Math.abs(t.z)/250}
 else if(prey){x=prey.x+prey.dx*(t.i%3)*3-t.x;z=prey.z+prey.dz*(t.i%3)*3-t.z}
 else{let best=1e9,g;for(const q of neutrals){const d=dist(t,q);if(d<best){best=d;g=q}}x=g?g.x-t.x:-t.x;z=g?g.z-t.z:-t.z}
 x+=R()*4-2;z+=R()*4-2;const d=Math.hypot(x,z)||1;t.dx=x/d;t.dz=z/d}
function move(t,dt){
 if(t.i){if((t.think-=dt)<0){t.think=.3;think(t)}}
 else{const x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),z=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0),d=Math.hypot(x,z),v=d?{x:x/d,z:z/d}:aim,k=Math.min(1,dt*10);t.dx+=(v.x-t.dx)*k;t.dz+=(v.z-t.dz)*k}
 let s=t.i?8.5+(mode=='Survival'?Math.min(time/40,3.5):0):11;if(t.boost>0)s*=1.5;t.boost-=dt;t.shield-=dt;
 t.x+=t.dx*s*dt;t.z+=t.dz*s*dt;push(t,1);
 t.m.forEach((q,i)=>{const a=i*2.39996,r=.8*Math.sqrt(i),x=t.x+Math.cos(a)*r-q.x,z=t.z+Math.sin(a)*r-q.z,d=Math.hypot(x,z),step=Math.min(d,(s*1.5)*dt*Math.min(1,d));
  if(d>.01){q.x+=x/d*step;q.z+=z/d*step}q.p+=dt*(d>.2?14:4);push(q,.4)})}
function fight(a,b,dt){const big=a.m.length>b.m.length?a:b,small=big==a?b:a;
 if(a.m.length==b.m.length||small.shield>0||dist(a,b)>rad(a)*.7+rad(b)*.7)return;
 big.debt=(big.debt||0)+dt*(12+small.m.length*1.5);
 while(big.debt>=1&&small.m.length){big.debt--;const q=small.m.pop();if(big.debt<1){burst(q.x,1.5,q.z,COL[big.i],5);if(!big.i||!small.i)beep(350+R()*200)}if(big.m.length<CAP)big.m.push(q);if(!big.i)absorbed++;big.gain=(big.gain||0)+1}
 if(!small.m.length){float((big.gain>=40?'MEGA +':'+')+big.gain,big.x,big.z);if(big.gain>=40){burst(big.x,3,big.z,0xffd43b,150);beep(200,.5)}big.gain=0;small.dead=5}}
function update(dt){
 time+=mode=='Time attack'?-dt:dt;
 cars.forEach((c,i)=>{c.x=Math.sin(performance.now()/3000+i*3)*60;c.m.position.x=c.x});
 const live=teams.filter(t=>t.m.length);live.forEach(t=>move(t,dt));
 for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++)if(live[i].m.length&&live[j].m.length)fight(live[i],live[j],dt);
 for(const t of live){if(!t.m.length)continue;neutrals=neutrals.filter(q=>{if(t.m.length<CAP&&dist(q,t)<rad(t)+.8){t.m.push(q);return false}return true});
  for(const p of pickups){if(p.wait>0||dist(p,t)>rad(t)+2)continue;let got=0;
   if(p.k<3)got=add(t,[5,10,20][p.k]);else if(p.k<5)got=add(t,t.m.length*(p.k-2));else if(p.k==5)t.boost=6;else if(p.k==6)t.shield=8;else if(!t.i)chests++;else continue;
   float(got?'+'+got:p.t,p.x,p.z);p.wait=12;burst(p.x,1,p.z,0xffffff,20);if(!t.i)beep(600,.15)}}
 for(const p of pickups){if(p.wait>0&&(p.wait-=dt)<=0)place(p);p.ring.visible=p.s.visible=p.wait<=0}
 while(neutrals.length<100){const p=spot();neutrals.push(man(p.x,p.z))}
 if(mode!='Classic')teams.forEach(t=>{if(t.i&&!t.m.length&&(t.dead-=dt)<0)spawn(t.i,Math.floor(5+R()*teams[0].m.length*(mode=='Survival'?1.1:.7)))});
 if(!teams[0].m.length)end(false);else if(mode=='Classic'&&teams.every(t=>!t.i||!t.m.length))end(true);else if(mode=='Time attack'&&time<=0)end(false)}
let last=0,hudT=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;
 if(state=='play')update(dt);
  for(const k in P)P[k].n=0;bitMesh.n=0;
 const total=teams.reduce((s,t)=>s+t.m.length,0),detail=total<1200,top=Math.max(0,...teams.map(t=>t.m.length));
 teams.forEach(t=>{const c=t.i?COL[t.i]:SKINS[save.skin][1],cheer=state=='over'&&t.m.length==top;t.m.forEach(q=>drawMan(q,t.i,c,dt,detail,cheer||state=='menu'&&q.cheer));
  let g=tags[t.i];if(!g||g.n!=t.m.length){if(g){g.s.material.map.dispose();g.s.material.dispose();scene.remove(g.s)}g=tags[t.i]={n:t.m.length,s:label(t.m.length+(t.i?'':' you'),'#'+c.toString(16).padStart(6,'0'))}}
  g.s.visible=g.n>0&&state!='menu';g.s.position.set(t.x,4+rad(t)*.3,t.z)});
 neutrals.forEach(q=>drawMan(q,6,0xb9c4d4,dt,detail));
 if(state=='over'&&won&&teams[0])burst(teams[0].x+R()*16-8,9,teams[0].z+R()*10-5,COL[Math.floor(R()*6)],3);
 base.position.set(0,0,0);base.rotation.y=0;base.updateMatrix();
 bits=bits.filter(p=>{p.life-=dt;p.vy-=18*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.life<=0)return false;put(bitMesh,p.c,p.x,p.y,p.z,1,1,1,p.life*8,p.life*5);return true});
 for(const m of[...Object.values(P),bitMesh]){m.count=m.n;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 floats=floats.filter(f=>{f.life-=dt;f.s.position.y+=dt*4;if(f.life>0)return true;scene.remove(f.s);return false});
 const me=teams[0]||{x:0,z:0,m:[]},h=(state=='menu'?15:18)+Math.sqrt(me.m.length)*1.7,far=cam.aspect<1?1.35:1;
 cam.position.lerp(new THREE.Vector3(me.x,h*far,me.z+h*.75*far),.08);cam.lookAt(cam.position.x,0,cam.position.z-h*.75*far);
 ren.render(scene,cam);
 if((hudT-=dt)<0&&teams.length){hudT=.15;const live=teams.filter(t=>t.m.length).sort((a,b)=>b.m.length-a.m.length),s=Math.max(0,Math.floor(time));
  $('hud').innerHTML=`<b>${teams[0].m.length}</b><br>${mode} ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}<br>Rank ${live.findIndex(t=>!t.i)+1||'-'} of ${live.length}<br>`+live.map(t=>`<span style="color:#${COL[t.i].toString(16).padStart(6,'0')}">●</span> ${NAMES[t.i]}: ${t.m.length}`).join('<br>');
  const g=$('map').getContext('2d');g.clearRect(0,0,110,110);for(const t of live){g.fillStyle='#'+(t.i?COL[t.i]:SKINS[save.skin][1]).toString(16).padStart(6,'0');g.beginPath();g.arc(55+t.x*.68,55+t.z*.68,2+Math.sqrt(t.m.length)*.4,0,7);g.fill();g.strokeStyle='#fff';if(!t.i)g.stroke()}}}
home();requestAnimationFrame(frame);setTimeout(()=>$('load').remove(),900);
