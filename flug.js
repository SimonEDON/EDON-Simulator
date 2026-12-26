"use strict";
// Vereinfachte Flugphysik für die D-IFSB. Die Geschwindigkeit ist die Länge des 3D-Geschwindigkeitsvektors.
const limitIF=300/3.6;
const ifsb={x:edon.stand[0],z:edon.stand[1],y:0,yaw:ramp.a+3.51-pi/2,pitch:0,bank:0,
 v:0,climb:0,thrust:0,power:0,rpm:0,spinL:0,spinR:0,gear:1,turn:0,orbit:0,look:0,
 pilot:false,inside:false,auto:"",raised:false,time:0,dest:oder,hit:[],route:null,touch:0,airtime:0,
 lookTime:0,notice:"",until:0,landed:false,legs:0,braked:false,ready:false};
const planeNear=()=>estate.access&&!ifsb.pilot&&!car.drive&&!heli.pilot&&!heli.towing&&!inCab&&ifsb.y<.15&&distTo(ifsb.x,ifsb.z)<9.7;
const fieldNear=x=>x>oder.x/2?oder:edon;
const toField=()=>fieldNear(ifsb.x);
const airDir=f=>f.dest===oder?1:-1;
const threshold=f=>f.dest.x-airDir(f)*f.dest.half;
const onStrip=f=>stripAt(f.x,f.z);
const approachLeft=f=>(threshold(f)-f.x)*airDir(f);
const tend=(v,goal,k,dt)=>lerp(v,goal,1-Math.exp(-k*dt));
const advanceTo=(x,to,delta)=>x+clamp(to-x,-delta,delta);
// Anflug bis zur Schwelle und danach bis zur Abstellposition, für alle Anzeigen gleich.
function navToIF(f){
 const dir=airDir(f),d=approachLeft(f);
 let x=threshold(f),z=0;
 if(f.auto==="rollen") [x,z]=f.route.path.at(-1);
 else if(f.landed&&toField()===f.dest) [x,z]=f.dest===oder?oder.stand:(f.parking||[-1114,83]);
 else if(d<=32&&abs(f.z)<25&&onStrip(f)===f.dest){x=f.dest.x+dir*f.dest.half}
 const distance=hypot(x-f.x,z-f.z),aim=distance>.6?pointAt(f.x,f.z,x,z):f.yaw;
 return {x,z,distance,aim}
}
function noteIF(label,seconds=4){
 ifsb.notice=label;ifsb.until=ifsb.time+seconds
}
function syncIF(){
 const f=ifsb;
 if(f.pilot)Object.assign(player,{x:f.x,z:f.z,y:f.y,yaw:f.yaw,pitch:f.pitch,eye:f.y+2.32,grounded:f.y<.001,vy:0});
 for(let o of f.hit){
  const a=f.yaw+pi/2,[x,z]=place(f.x,f.z,a,o.u,o.v);
  Object.assign(o,{x,z,c:cos(a),s:sin(a),y0:f.y+o.lo,y1:f.y+o.hi})
 }
}
function ifBlocked(x,z,yaw,height=0){
 if(height>125)return false;
 const a=cos(yaw),b=sin(yaw);
 for(let o of solids){
  if(abs(o.x-x)>o.r+8||abs(o.z-z)>o.r+8||ifsb.hit.includes(o)||o.y1<height+.134||o.y0>height+3.35)continue;
  const dx=o.x-x,dz=o.z-z,u=dx*a+dz*b,v=dz*a-dx*b;
  const c=abs(a*o.c+b*o.s),s=abs(a*o.s-b*o.c);
  if(abs(u)>6.87+o.w*c+o.d*s||abs(v)>6.16+o.w*s+o.d*c)continue;
  for(let [w,d,q] of [[.885,5.63,.69],[6.759,1.238,.28],[2.46,.795,5.207]]){
   const X=dx+q*b,Z=dz-q*a;
   if(abs(u)>w+o.w*c+o.d*s||abs(v-q)>d+o.w*s+o.d*c||
    abs(X*o.c+Z*o.s)>o.w+w*c+d*s||abs(Z*o.c-X*o.s)>o.d+w*s+d*c)continue;
   return true
  }
 }
 return false
}
function ifParkSafe(){
 const f=ifsb;
 if(f.pilot||!f.hit.length||abs(f.x)>1250||abs(f.z)>37)return;
 for(let [x,z] of [edon.stand,ap(32,19),ap(-75,17),ap(115,17)]){
  const yaw=ramp.a+3.51-pi/2;
  if(ifBlocked(x,z,yaw))continue;
  Object.assign(f,{x,z,yaw,ready:false});syncIF();return
 }
}
function ifBoard(){
 const f=ifsb;
 if(f.pilot){
  if(f.y>.03||f.v>.6||f.auto){noteIF("Zum Aussteigen landen und mit S anhalten.");return}
  Object.assign(f,{pilot:false,inside:false,auto:"",raised:false,pitch:0,bank:0,v:0,gear:1,climb:0,touch:0,thrust:0,turn:0,route:null,ready:false});
  resetInput();syncIF();
  for(let [u,v] of [[-2.67,3.55],[2.67,3.55],[-3.3,-4.42],[3.3,-4.42],[0,-6.92]]){
   const [x,z]=place(f.x,f.z,f.yaw,u,v);
   const p={x,z,y:0,vy:0,grounded:true};constrain(p,0);
   if(hypot(p.x-x,p.z-z)>.06)continue;
   Object.assign(player,{...p,yaw:pointAt(x,z,f.x,f.z),pitch:.036,eye:1.715});break
  }
  return
 }
 if(!planeNear())return;
 if(flight.active&&flight.stage!=="Angekommen"){show("Bitte warte, bis die D-EMAR am Tower steht.");return}
 const target=toField()===edon?oder:edon;
 f.pilot=true;f.dest=target;f.orbit=0;f.look=0;f.notice="";f.until=0;
 estate.guide=false;resetInput();stopConversation();syncIF()
}
function ifLaunch(){
 const f=ifsb;
 if(!estate.access){show("Erst den Spielausweis an der Schranke mit R scannen.");return}
 if(heli.pilot||heli.towing||flight.view){show("Zuerst landen und aussteigen oder die Verfolgung beenden.");return}
 if(flight.active&&flight.stage!=="Angekommen"){show("Die D-EMAR ist noch unterwegs. Warte, bis sie am Tower steht.");return}
 if(f.pilot&&f.y>.05){noteIF("Du fliegst schon. L übernimmt die Landung.");return}
 if(inCab)enterCab(false);
 const start=fieldNear(player.x),dir=start===edon?1:-1;
 if(car.drive){car.drive=false;car.throttle=0;car.speed=0;car.braking=false;updateVehicleMesh();if(typeof ac!=="undefined")vehicleSound()}
 if(!runwayFree())parkCleaner();
 clearRunwayParking();
 const z=0,yaw=dir*pi/2;
 let x;
 for(let n=0;n<16;n++){
  let px=start.x-dir*(start.half-48-24*n);
  if(!ifBlocked(px,z,yaw)){x=px;break}
 }
 if(x===undefined){show("Die Startbahn ist belegt.");return}
 estate.guide=false;stopConversation();resetInput();
 Object.assign(f,{x,z,yaw,y:0,v:0,turn:0,bank:0,pitch:0,climb:0,gear:1,pilot:true,auto:"",dest:start===edon?oder:edon,look:0,orbit:0,lookTime:0,inside:false,parking:null,raised:false,ready:true,notice:"",until:0,thrust:0,touch:0,landed:false,airtime:0,route:null});
 syncIF()
}
function ifDestination(){
 const f=ifsb;
 if(f.auto==="rollen"){noteIF("Zum Ändern des Ziels zuerst das Rollen beenden.");return}
 f.dest=f.dest===edon?oder:edon;
 if(f.y>.1&&f.auto)chooseCourse(f);
 else f.auto="";
 noteIF("Ziel geändert · "+f.dest.name,2.4)
}
function chooseCourse(f){
 const d=approachLeft(f),offset=abs(f.z),angle=abs(angDiff(airDir(f)*pi/2,f.yaw));
 const stable=d>140&&offset<max(41,d*.49)&&angle<1.035&&f.y<max(25,(d+142)*.116);
 f.auto=stable?"anflug":"bogen";
 if(!stable){
  f.side=f.z>200?1:f.z< -200?-1:airDir(f);
  f.outer=d>2780&&offset>370;
 }
}
function toggleIF(){
 let f=ifsb;
 if(f.auto){f.auto="";f.route=null;noteIF("Du steuerst wieder selbst.",1.8);return}
 if(f.y<.05){
  if(!onStrip(f)||onStrip(f)===f.dest||abs(angDiff(airDir(f)*pi/2,f.yaw))>.42||abs(f.z)>13){
   noteIF("Mit I an den Start rollen lassen.");return
  }
  let remaining=(toField().x-f.x)*airDir(f)+toField().half;
  if(remaining<335){noteIF("Mit I zum Anfang der Bahn.");return}
  f.auto="start"
 }else chooseCourse(f);
 f.until=0;f.orbit=0;f.look=0
}
function coastIF(f){
 // Die letzte Kurve führt vom Rollweg zur Abstellposition am Clubhaus bzw. vor dem Tower.
 let p=[[f.x,f.z]],start=f.dest===oder?oder.x-42:-1079;
 p.push([start,0]);
 if(f.dest===oder){
  arc(p,p.at(-1),[6400,0],[6400,32],24);
  arc(p,p.at(-1),[6400,89],[6454,89],24);
  arc(p,p.at(-1),[6496,89],oder.stand,24)
 }else{
  p.push(...taxi.slice(branchIndex()).reverse().slice(1));
  const stand=[-19,-31,-6].find(z=>!flight.active||flight.stand!==z);
  p.push(...turnout(stand).slice(1))
 }
 let distances=[0],dist=0;
 for(let j=1;j<p.length;j++){
  dist+=hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]);distances.push(dist)
 }
 f.parking=p.at(-1);
 f.route={path:p,dist,distances,s:0,bend:distances[1]};
 f.auto="rollen";f.climb=0;f.y=0
}
function followTaxi(f,dt){
 const line=f.route,rem=line.dist-line.s;
 const aim=min(38,sqrt(max(0,rem)*3.95),sqrt(42+max(0,line.bend-line.s)*(f.dest===oder?3.15:1.03)));
 f.v=advanceTo(f.v,aim,dt*4.8);
 const next=min(line.dist,line.s+dt*f.v);
 let [x,z]=groundAt(line,next),[X,Z]=groundAt(line,next+2),[u,v]=groundAt(line,next-2);
 const yaw=pointAt(u,v,X,Z);
 if(ifBlocked(x,z,yaw)){
   f.v=0;noteIF("Rollweg belegt · Warte auf freie Fahrt.",1.3);return
 }
 f.x=x;f.z=z;line.s=next;f.yaw=yaw;f.thrust=.16;
 if(next>=line.dist-.006||rem<.008){
  f.v=0;f.thrust=0;f.auto="";f.route=null;f.landed=true;f.legs++;
  noteIF("Willkommen in "+f.dest.name+"!  E aussteigen · I Rückflug",9)
 }
}
function ifControl(f,dt){
 const dir=airDir(f),d=approachLeft(f),distance=d+146;
 let heading=dir*pi/2,goal=limitIF,alt=174;
 if(f.auto==="start"){
  heading+=clamp(-f.z*dir*.016,-.095,.095);
  if(f.y>12)f.auto="anflug"
 }else if(f.auto==="bogen"){
  const px=threshold(f)-dir*(f.outer?2870:2160),pz=f.outer?0:f.side*917;
  heading=pointAt(f.x,f.z,px,pz);goal=57;
  if(hypot(px-f.x,pz-f.z)<222){
   if(!f.outer)f.outer=true;
   else f.auto="anflug"
  }
 }else{
  let correction=Math.atan2(-f.z*dir,clamp(distance*.34,115,525));
  heading+=clamp(correction,-1.15,1.15);
  alt=clamp(distance*.061,0,174);
  if(distance<64)alt=max(0,distance*0.042);
  goal=38+smooth(230,3060,distance)*(limitIF-38);
  if(distance<330&&(abs(f.z)>31||f.y>66||abs(angDiff(dir*pi/2,f.yaw))>.39)){
   f.auto="bogen";f.side=f.z>0?1:-1;f.outer=false;alt=170;goal=65
  }
 }
 const turn=angDiff(heading,f.yaw),minTurn=max(.171,11.44/max(23,f.v));
 f.turn=tend(f.turn,clamp(turn*1.7,-minTurn,minTurn),6.1,dt);
 f.v=advanceTo(f.v,goal,(goal>f.v?5.12-2.713*f.v/limitIF:4.84)*dt);
 f.thrust=clamp(.24+.78*f.v/limitIF+(goal-f.v)*.087,.14,1);
 let rate=clamp((alt-f.y)*.995,-10.65,11.85);
 if(f.auto==="anflug"&&distance<2850&&distance>10)rate=clamp((alt-f.y)*1.11-f.v*(distance<90?.04:.061),-10.65,10);
 if(f.auto==="anflug"&&distance<7)rate=-1.24;
 return f.v>=34?rate:0
}
function ifTick(f,dt){
 f.time+=dt;
 if(f.auto==="rollen"){
   followTaxi(f,dt);f.bank=tend(f.bank,0,5,dt);f.pitch=tend(f.pitch,0,4,dt);
   return
 }
 const was=f.y>.001;
 let climb=0;
 if(f.auto)climb=ifControl(f,dt);
 else {
  const turn=clamp(down("KeyD")-down("KeyA")+stickX,-1,1);
  const throttle=clamp(down("KeyW")-down("KeyS")-stickY,-1,1);
  const height=clamp(down("Space")-down("ShiftLeft")-down("ShiftRight")+f.touch,-1,1);
  const turf=!onStrip(f)&&!paved(f);
  const maxV=was||onStrip(f)?limitIF:turf?9:17;
  if(throttle>0)f.v+=throttle*(5.17-2.27*f.v/limitIF)*dt;
  else if(throttle<0)f.v=max(was?27:0,f.v+dt*throttle*(was?5.6:8.7));
  else if(!was)f.v=max(0,f.v-dt*1.27);
  f.v=min(f.v,maxV);
  f.thrust=throttle>0?1:throttle<0?0:was?.2+f.v/limitIF*.677:0;
  let maxTurn=was?min(.392,11.79/max(f.v,1)):min(.805,f.v*.104,6.2/max(1,f.v));
  f.turn=tend(f.turn,turn*maxTurn,was?3.27:6.37,dt);
  if(f.v>=125/3.6||was)climb=height*(height>0?min(15,f.v*.241):12.9);
  if(was&&f.v<33)climb=min(climb,-.83-(33-f.v)*.856);
 }
 if(!was){f.raised=false;if(f.y<.001&&climb===0){f.y=0;f.climb=0}}
 f.v=clamp(f.v,0,limitIF);
 if(f.v>.15)f.yaw+=f.turn*dt;
 f.climb=tend(f.climb,climb,climb<0&&f.auto?4.7:3.64,dt);
 const dy=clamp(f.y+f.climb*dt,0,650)-f.y;
 const H=sqrt(max(0,(dt*f.v)**2-dy*dy)),x=f.x+sin(f.yaw)*H,z=f.z-cos(f.yaw)*H;
 if(!f.auto&&was&&(x<region.left+510||x>region.right-510||abs(z)>region.bottom-510)){
   f.dest=fieldNear(f.x);chooseCourse(f);noteIF("Kartenrand · Rückkurs nach "+f.dest.name);
 }
 if(!f.auto&&!was&&(x<region.left||x>region.right||abs(z)>region.bottom)){
  f.v=0;noteIF("Kartenrand · I bringt dich zur Piste.");return
 }
 if(!f.auto&&ifBlocked(x,z,f.yaw,f.y+dy)){
  if(was){
   f.v=max(f.v,42);f.climb=10;f.y+=10*dt;noteIF("Hindernis · Steigflug",1.3)
  }else{
   f.v=0;f.turn=0;noteIF("Weg belegt · Mit I zur Startbahn",1.9)
  }
  return
 }
 f.x=x;f.z=z;f.y+=dy;
 if(f.y>=650||f.y<=0)f.climb=0;
 f.bank=tend(f.bank,f.y>.8?Math.atan(f.v*f.turn/10.5):0,4.36,dt);
 f.pitch=tend(f.pitch,f.y>.005?Math.asin(clamp(f.climb/max(1,f.v),-.31,.31))+.033:0,4.4,dt);
 if(was&&f.y<=.001){
   f.y=0;f.climb=0;f.gear=1;f.raised=false;
   if(onStrip(f)===f.dest){
    f.landed=true;
    if(f.auto)coastIF(f);else noteIF("Aufgesetzt in "+f.dest.name+" · S bremsen",5)
   }else if(!onStrip(f)){f.v=min(11,f.v);noteIF("Außenlandung · I bringt dich zur nächsten Piste.")}
 }
 if(f.y>.08){f.airtime+=dt;f.ready=false;f.landed=false}
 f.gear=advanceTo(f.gear,f.y>35&&f.climb>=-1.6||f.y>68?0:1,dt*.63);
}
function runIF(dt){
 const f=ifsb;
 if(f.pilot){
  const n=Math.ceil(dt*65);
  for(let i=0;i<n;i++)ifTick(f,dt/n);
  syncIF();
  if(down("ArrowLeft")||down("ArrowRight")){
   f.orbit=clamp(f.orbit+(down("ArrowRight")-down("ArrowLeft"))*dt*1.63,-pi,pi);
   f.lookTime=2.65
  }
  f.lookTime-=dt;
  if(f.lookTime<=0&&f.v>1){f.orbit=tend(f.orbit,0,3.22,dt);f.look=tend(f.look,0,3.22,dt)}
 }
 f.power=tend(f.power,f.pilot?f.thrust:0,3.85,dt);
 f.rpm=tend(f.rpm,f.pilot?.309+f.power*.691:0,f.pilot?2.36:1.14,dt);
 if(!f.pilot&&f.rpm<.001)f.rpm=0;
 f.spinL=(f.spinL+dt*162*f.rpm)%(2*pi);f.spinR=(f.spinR+dt*163.3*f.rpm)%(2*pi);
 ifSound(f)
}
