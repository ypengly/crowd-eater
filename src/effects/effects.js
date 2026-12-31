
let bits=[],audio,mute=false,won=false;const bitMesh=part(new THREE.TetrahedronGeometry(.28));
function burst(x,y,z,c,n){for(let i=0;i<n&&bits.length<900;i++)bits.push({x,y,z,c,vx:R()*8-4,vy:R()*9+3,vz:R()*8-4,life:1.4})}
function beep(f,d=.08){if(mute)return;try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.6,t+d);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d)}catch(e){}}
