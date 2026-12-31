const LOGO=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150" width="100%" role="img" aria-label="Crowd Eater"><path d="M118 40a34 34 0 1 1 0-1l-30 4z" fill="#2589FF"/><circle cx="100" cy="22" r="5" fill="#fff"/><g fill="#FF4545"><circle cx="150" cy="42" r="10"/><circle cx="178" cy="30" r="8"/><circle cx="202" cy="46" r="7"/></g><g fill="#71C7FF"><circle cx="50" cy="48" r="10"/><circle cx="30" cy="32" r="8"/></g><g font-family="Arial Black,system-ui" font-weight="900" font-size="44" text-anchor="middle" stroke="#1451B8" stroke-width="8" paint-order="stroke"><text x="160" y="105" fill="#fff">CROWD</text><text x="160" y="146" fill="#FFD43B">EATER</text></g></svg>`;
const $=id=>document.getElementById(id),R=Math.random,H=80,CAP=600;
const NAMES=['Royal Runners','Fire Squad','Golden Gang','Jungle Crew','Shadow Crew','Crazy Crew'],COL=[0x2589ff,0xff4545,0xffd43b,0x32d583,0xa66bff,0xff9138];
const SKINS=[['Blue',0x2589ff,0],['Pink',0xff4fa3,100],['Teal',0x00d5d5,250],['Night',0x223055,500]];
let save={coins:0,xp:0,skins:[0],skin:0,best:0,games:0,wins:0};
try{Object.assign(save,JSON.parse(localStorage.crowdEater||'{}'))}catch(e){}
const store=()=>{try{localStorage.crowdEater=JSON.stringify(save)}catch(e){}};

const scene=new THREE.Scene();scene.background=new THREE.Color(0x71c7ff);
const cam=new THREE.PerspectiveCamera(50,1,1,500),ren=new THREE.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.prepend(ren.domElement);
const resize=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};onresize=resize;resize();
scene.add(new THREE.HemisphereLight(0xffffff,0x557755,1));
const sun=new THREE.DirectionalLight(0xffffff,.5);sun.position.set(30,60,20);scene.add(sun);
const mat=c=>new THREE.MeshLambertMaterial({color:c});
function mesh(g,c,x,y,z){const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);scene.add(m);return m}
const boxG=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
mesh(boxG(H*2,1,H*2),0x78c96b,0,-.5,0);
for(const p of[-30,30]){mesh(boxG(H*2,.1,9),0x4a5263,0,.02,p);mesh(boxG(9,.1,H*2),0x4a5263,p,.04,0)}
const blocks=[];
for(const[x,z]of[[-55,-55],[-12,-52],[50,-55],[-55,5],[14,12],[55,8],[-50,55],[5,55],[52,52],[-15,-12]]){
 mesh(boxG(9,10,9),[0xf4a261,0xe9c4f0,0x8ecae6][blocks.length%3],x,5,z);mesh(boxG(10,1,10),0xc0504d,x,10.5,z);blocks.push({x,z,r:6});
 mesh(boxG(12,.15,12),0xb9c4d4,x,.05,z);for(const y of[3,6,8.5])for(const o of[-2.5,0,2.5]){mesh(boxG(1.4,1.3,.2),0x2589ff,x+o,y,z+4.55);mesh(boxG(.2,1.3,1.4),0x71c7ff,x+4.55,y,z+o)}}
for(const p of[-30,30]){for(const s of[-5.3,5.3]){mesh(boxG(H*2,.2,1.6),0xb9c4d4,0,.08,p+s);mesh(boxG(1.6,.22,H*2),0xb9c4d4,p+s,.08,0)}for(let d=-76;d<H;d+=8){mesh(boxG(3,.05,.35),0xffffff,d,.11,p);mesh(boxG(.35,.05,3),0xffffff,p,.13,d)}}
for(let d=-78;d<=78;d+=4)for(const s of[-79,79]){mesh(boxG(.4,1.6,.4),0xffffff,d,.8,s);mesh(boxG(.4,1.6,.4),0xffffff,s,.8,d)}
for(const s of[-79,79]){mesh(boxG(158,.25,.2),0xffffff,0,1.1,s);mesh(boxG(.2,.25,158),0xffffff,s,1.1,0)}
for(let i=0;i<220;i++)mesh(boxG(.5,.3,.5),i%3?0x4b9950:[0xff4545,0xffd43b,0xffffff][i%9/3],R()*150-75,.1,R()*150-75)
for(let i=0;i<50;i++){const x=R()*150-75,z=R()*150-75;
 if(Math.abs(Math.abs(x)-30)<7||Math.abs(Math.abs(z)-30)<7||blocks.some(b=>Math.hypot(x-b.x,z-b.z)<10))continue;
 mesh(new THREE.ConeGeometry(1.6,4,7),0x4b9950,x,3,z);mesh(new THREE.CylinderGeometry(.35,.45,1.4,6),0x8a5a3b,x,.7,z);blocks.push({x,z,r:1})}
const cars=[-30,30].map(z=>({m:mesh(boxG(6,2.5,3),0xffffff,0,1.3,z),x:z,z,r:3}));

