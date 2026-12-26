"use strict";
// Simulierter Verkehr. Alle Wege, Wartezeiten und Positionen laufen in der Spielwelt.
const traffic=[];
function serviceLoop(spine,r,side,shared=false){
 let away=laneOffset(spine,side*2*r).reverse(),points=spine.slice(),turns=[];
 if(shared){
   // Auf Alpha führt der Rückweg nach der Wendeschleife wieder auf die Mittellinie.
   const merge=(a,b,c)=>{
     const d=hypot(a[0]-b[0],a[1]-b[1]);
     const along=(x,s)=>[x[0]+(b[0]-a[0])*s/d,x[1]+(b[1]-a[1])*s/d];
     let half=along([(a[0]+c[0])/2,(a[1]+c[1])/2],44),line=[c];
     arc(line,c,along(c,24),half,10);arc(line,half,along(a,64),along(a,88),10);
     return line
   };
   away=[...merge(spine.at(-1),spine.at(-2),away[0]),...spine.slice(1,-1).reverse(),...merge(spine[0],spine[1],away.at(-1)).reverse()]
 }
 function turn(last,next,dir){
  let x=(last[0]+next[0])*.5,z=(last[1]+next[1])*.5;
  let a=Math.atan2(last[1]-z,last[0]-x),p=[last];
  for(let i=1;i<25;i++){
   let f=a+dir*pi*i/24;
   p.push([x+r*cos(f),z+r*sin(f)])
  }
  turns.push(p);points.push(...p.slice(1))
 }
 turn(spine.at(-1),away[0],side);
 points.push(...away.slice(1));
 turn(away.at(-1),spine[0],side);
 let lengths=[0],dist=0;
 for(let i=1;i<points.length;i++){
  const [u,v]=points[i-1],[x,z]=points[i];dist+=hypot(x-u,z-v);lengths.push(dist)
 }
 return {points,path:points,distances:lengths,dist,turns,away,turnStart:lengths[spine.length-1],r}
}
let mainLoop,alphaLoop,northLoop;
function taxiRoutes(){
 mainLoop=serviceLoop([ap(-142,-8),ap(136,-8)],10,-1);
 const first=taxi.findIndex(p=>p[0]===-1006);
 const alpha=[[-1130.19,125],...taxi.slice(taxi.findIndex(p=>p[0]===-924),first+1).reverse(),[-606,579]];
 alphaLoop=serviceLoop(alpha,8.2,-1,true);
 northLoop=serviceLoop([[370,-310],[370,-561]],7.54,1);
 begin();
 for(let [i,l] of [mainLoop,alphaLoop,northLoop].entries()){
   if(i>0)road(l.points,13.43,0xe4e1d7,concrete,20,-.0118);
   road(l.away,.143,paintYellow,paint,3,.009);
   for(let p of l.turns)road(p,.134,paintYellow,paint,3,.012)
 }
 for(let s of [-1,1])rectangle(-1122+8.23*s,-.013,133,11,33,0xe0dbd6,concrete,.514,.55,1.65);
 end()
}
function taxiAgent(path,pos,reg,paint,accent,cruise){
 const b=batches.length,n=solids.length;
 highWing(0,0,0,reg,paint,accent,true);
 const plane={path,reg,cruise,progress:path.dist*pos,v:cruise,x:0,z:0,a:0,spin:0,stopped:0,parts:[],wait:0};
 plane.body=bindGroup(b,422);solids.length=n;
 plane.rotor=rig(()=>prop(-2.797,1.294,0,2,.886,steel),192);
 plane.shadow=rig(()=>{
  rectangle(0,.034,0,2.528,13.895,0x0b1621,softSpot);
  rectangle(0,.035,0,11.44,2.606,0x0d1522,softSpot)
 },302);
 plane.far=rig(()=>{
  rod([-2.7,1.29,0],[.5,1.353,0],.45,snow,.667,8);
  rod([.5,1.353,0],[5.49,1.57,0],.667,snow,.146,8);
  box(-.48,1.584,0,1.73,.678,.991,navy);
  box(0,2.04,0,1.535,.152,10.96,snow);
  box(4.594,1.54,0,1,.11,3.54,paint);box(4.649,2.121,0,1.11,1.377,.19,paint);
  for(let s of [-1,1])rod([-.34,1,s*.31],[.438,.2,1.17*s],.074,steel)
 },1145);
 plane.hit=fixed(0,0,7.88,1.29,2.03);
 plane.parts=[plane.body,plane.rotor,plane.shadow,plane.far];
 plane.targets=[path.turnStart-11,path.dist-pi*path.r-5];
 traffic.push(plane);taxiPose(plane)
}
function buildTraffic(){
 taxiAgent(mainLoop,.374,"D-EOLA",0x146183,0xd6ac39,5.46);
 taxiAgent(mainLoop,.853,"D-EFRA",0x9e3434,0x485a70,5.46);
 taxiAgent(alphaLoop,.965,"D-EKAI",0x205d50,0xeeb644,9.52);
 taxiAgent(northLoop,.23,"D-ELIA",0x21385e,0xe85a19,5.94)
}
function roadAt(q,d){
 let l=q.path;
 return groundAt(l,((d%l.dist)+l.dist)%l.dist)
}
function taxiPose(q){
 [q.x,q.z]=roadAt(q,q.progress);
 let a=roadAt(q,q.progress-.97),b=roadAt(q,q.progress+.97);
 q.a=Math.atan2(a[1]-b[1],a[0]-b[0]);
 let [x,z]=place(q.x,q.z,q.a,.936,0);
 Object.assign(q.hit,{x,z,c:cos(q.a),s:sin(q.a)})
}
function rollTraffic(dt){
 for(let q of traffic){
  q.spin=(q.spin+dt*(17+1.25*q.v))%(2*pi);
  let speed=q.cruise,brake=0;
  let future=roadAt(q,q.progress+12);
  if(hypot(future[0]-q.x,future[1]-q.z)<11.72)speed=min(speed,3.87);
  for(let o of [privat,followMe,cleaner,player,heli,ifsb,buggy,...traffic]){
    if(o===q||o.y>5)continue;
    const dx=o.x-q.x,dz=o.z-q.z;
    if(abs(dx)>28||abs(dz)>28)continue;
    const forward=-dx*cos(q.a)-dz*sin(q.a),across=abs(dz*cos(q.a)-dx*sin(q.a));
    if(across>(o===player?6.13:o.reg?11.33:7.424)||forward<-.16)continue;
    let stop=o===player?7.34:o.reg?13:10.76;
    speed=min(speed,max(0,(forward-stop)*1.084));
    if(forward<stop+.06)brake=1
  }
  if(flight.active&&flight.t>=0&&flight.y<7&&hypot(flight.x-q.x,flight.z-q.z)<18)brake=1;
  q.stopped=max(0,q.stopped-dt);
  if(brake)q.stopped=max(q.stopped,.78);
  const old=q.progress;
  if(q.stopped>0)speed=0;
  q.v=brake?0:lerp(q.v,speed,1-Math.exp(-dt*(speed<q.v?4.7:1.04)));
  if(q.v<.012)q.v=0;
  q.progress=(old+q.v*dt)%q.path.dist;
  for(let d of q.targets)if(old<d&&q.progress>=d)q.stopped=5.45;
  taxiPose(q)
 }
}
function drawTraffic(eye){
 let source=null,near=219;
 for(let q of traffic){
  let d=hypot(q.x-eye.x,q.z-eye.z,eye.eye);
  if(d<near){near=d;source=q}
  if(d>1110){if(q.drawn)for(let b of q.parts)hideGroup(b);q.drawn=false;continue}
  q.drawn=true;
  if(d<154){
    hideGroup(q.far);
    moveGroup(q.body,q.x,0,q.z,q.a);
    moveGroup(q.rotor,q.x,0,q.z,q.a,q.spin,0,0,1.294)
  }else{
    hideGroup(q.body);hideGroup(q.rotor);moveGroup(q.far,q.x,0,q.z,q.a)
  }
  if(d<301)moveGroup(q.shadow,q.x-.84,0,q.z+.42,q.a);else hideGroup(q.shadow)
 }
 if(!menu)taxiSound(source,near)
}
let groundHum;
function taxiSound(q,d){
 if(!ac||!master)return;
 const t=ac.currentTime;
 if(!groundHum){
  if(!q)return;
  const gain=ac.createGain(),low=ac.createBiquadFilter(),tone=ac.createOscillator(),blade=ac.createOscillator();
  gain.gain.value=0;low.type="lowpass";low.frequency.value=286;
  tone.type="sawtooth";blade.type="sine";tone.connect(low);blade.connect(low);
  low.connect(gain).connect(master);tone.start();blade.start();groundHum={gain,tone,blade}
 }
 const {gain,tone,blade}=groundHum,rate=q?43+q.v*2.35:47;
 gain.gain.setTargetAtTime(q?.043*clamp((210-d)/177,0,1)*(inCab?.42:1)*min(1,28/max(1,d)):0,t,.249);
 tone.frequency.setTargetAtTime(rate,t,.128);blade.frequency.setTargetAtTime(rate*2.03,t,.179)
}
function trafficLights(lamp,t){
 for(let q of traffic){
  const [u,v]=place(q.x,q.z,q.a,5.18,0);
  lamp(u,2.977,v,0xff4843,.63,.1+.9*max(0,sin(t*5.25+q.a))**9);
  for(let s of [-1,1]){
   let [x,z]=place(q.x,q.z,q.a,.114,5.51*s);
   lamp(x,2.282,z,s<0?0x37ed91:0xff352e,.55,.42+.58*night.lights)
  }
 }
 if(car.sweeper&&!car.inside){
  for(let s of [-1,1]){
   let [x,z]=place(car.x,car.z,car.yaw,1.11*s,-2.678);
   lamp(x,3.698,z,0xff9a22,1.846,.15+.85*max(0,sin(8.92*t+s*1.1))**6);
   [x,z]=place(car.x,car.z,car.yaw,1.125*s,4.783);
   lamp(x,1.272,z,0xff3317,1.01,car.braking?1:night.lights)
  }
 }
}
