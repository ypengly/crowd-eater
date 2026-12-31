
function part(g){const m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial(),4000);m.frustumCulled=false;m.instanceMatrix.setUsage(35048);m.setColorAt(0,new THREE.Color(1,1,1));scene.add(m);m.n=0;return m}
const ball=r=>new THREE.SphereGeometry(r,9,7),cyl=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,7);
const P={shadow:part(new THREE.CircleGeometry(.45,10).rotateX(-Math.PI/2)),torso:part(cyl(.22,.34,.6)),head:part(ball(.42)),hair:part(new THREE.SphereGeometry(.45,9,5,0,7,0,1.4)),limb:part(cyl(.1,.1,.42)),shoe:part(boxG(.2,.13,.34)),eye:part(ball(.065)),mouth:part(boxG(.2,.05,.05)),brow:part(boxG(.16,.05,.05)),acc:part(new THREE.ConeGeometry(.2,.4,6))};
const SKIN=[0xffd9b3,0xf1c27d,0xc68642,0x8d5524],HAIR=[0x2b1b12,0x6b3e1f,0xe8b04b,0x222222,0xb5462f],base=new THREE.Object3D(),loc=new THREE.Object3D(),mx=new THREE.Matrix4(),tc=new THREE.Color();
function put(m,c,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0){loc.position.set(x,y,z);loc.rotation.set(rx,0,rz);loc.scale.set(sx,sy,sz);loc.updateMatrix();mx.multiplyMatrices(base.matrix,loc.matrix);m.setMatrixAt(m.n,mx);m.setColorAt(m.n,typeof c=='number'?tc.setHex(c):c);m.n++}
function drawMan(q,team,color,dt,detail,cheer){
 if(!q.v){q.v=Math.floor(R()*997);q.col=new THREE.Color(color);q.h=0;q.lx=q.x;q.lz=q.z}
 q.col.lerp(tc.setHex(color),Math.min(1,dt*3));
 const v=q.v,dx=q.x-q.lx,dz=q.z-q.lz,sp=Math.hypot(dx,dz)/(dt||1);q.lx=q.x;q.lz=q.z;if(sp>1)q.h=Math.atan2(dx,dz);else q.h*=.9;
 if(sp<=1||cheer)q.p+=dt*(cheer?9:0);
 const sw=Math.sin(q.p)*(sp>7?.9:sp>1?.5:.05),y=cheer?Math.abs(Math.sin(q.p))*.8:Math.abs(sw)*.12,w=.88+(v%5)*.06,skin=SKIN[v%4];
 base.position.set(q.x,0,q.z);base.rotation.y=q.h;base.updateMatrix();put(P.shadow,0x3d7a42,0,.14,0);
 base.position.y=y;base.scale.setScalar(.9+(v%3)*.07);base.updateMatrix();
 put(P.torso,q.col,0,.72,0,w,1,w);put(P.head,skin,0,1.4,0,1,.92+(v%4)*.05,1);
 put(P.hair,HAIR[v%5],0,1.46,-.04,1,team==5?1.6:.7+(v%3)*.25,1,-.25);
 for(const s of[-1,1]){const a=sw*s;put(P.limb,0x182337,s*.14,.45-Math.cos(a)*.18,-Math.sin(a)*.18,1,1,1,a);put(P.shoe,team==0?0xffffff:team==1?0x222222:v%2?0xffffff:0x1451b8,s*.14,.11,-Math.sin(a)*.4+.05);
  put(P.limb,q.col,s*.36,cheer?1.15:.78,cheer?0:Math.sin(a)*.14,1,1,1,cheer?0:a,cheer?s*2.5:s*.35)}
 if(detail){for(const s of[-1,1]){put(P.eye,0x182337,s*.15,1.43,.39,1,team==4?.5:1.3,1);if(team==1||team==4)put(P.brow,0x222222,s*.15,1.57,.39,1,1,1,0,s*.4)}
  put(P.mouth,0x7a2630,0,1.22,.39,team==2||team==5?1.3:.8,team==2||team==5||cheer?2.6:1,1)}
 if(v%3==0){const A=[[0xffd43b,1.9,1,1],[0xff4545,1.86,1.9,.35],[0xff9138,1.82,2,.6],[0x32d583,1.95,.8,1],[0x222a44,1.82,2.1,.9],[0xffd43b,2.05,.7,1.6]][team];if(A)put(P.acc,A[0],0,A[1],0,A[2],A[3],A[2])}
 base.scale.setScalar(1)}
