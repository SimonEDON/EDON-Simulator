"use strict";
const cleaner={...followMe,x:-1224,z:0,yaw:pi/2,sweeper:true,parts:[],fan:true,spinFan:0};
const job={segments:[],dust:null,power:0,done:false,until:0,dispatch:0,visible:false,once:false,t:0,offDuty:false,completed:0};
function buildCleaner(){
 const previous=car;car=cleaner;
 const tangerine=0xf2791c,graphite=0x243342,rim=0x9ca8a9,indicator=tex(white.source,5);
 const name=word("PISTENDIENST","#173048","#fff4d9",512,128,900);
 const team=word("EDON  08","#eeeeea","#183146",512,128);
 const caution=paper(256,64,(g,w,h)=>{
  g.fillStyle="#ece7d9";g.fillRect(0,0,w,h);
  g.lineWidth=28;g.strokeStyle="#d93721";for(let u=-48;u<=292;u+=64){g.beginPath();g.moveTo(u,64);g.lineTo(u+46,0);g.stroke()}
 });
 carPart("body",()=>{
  box(0,.881,0,2.088,.528,8.925,graphite);
  box(0,1.203,.701,2.628,.134,7.596,ink);
  box(0,1.428,-3.031,2.763,1.163,2.818,tangerine);
  box(0,.851,-4.422,2.803,.488,.254,graphite);
  box(0,1.451,-4.445,1.73,.711,.155,navy);
  for(let n=0;n<6;n++)box(0,1.178+.098*n,-4.527,1.611,.033,.016,steel);
  sign(0,.857,-4.557,.691,.156,team,pi);
  for(let s of [-1,1]){
   box(1.129*s,1.277,-4.454,.431,.235,.121,0xfffcdd,0,indicator);
   box(1.179*s,.877,-4.572,.281,.11,.041,0xffebce,0,indicator);
   box(s*1.41,.907,-.819,.234,.559,1.372,steel);
   box(s*1.414,1.334,-.562,.181,.208,1.788,graphite);
   for(let z of [-2.793,1.624,3.126]){
    box(s*1.238,1.327,z,.545,.084,1.477,ink);
    for(let i of [-1,1])box(s*1.287,.952,z+i*.727,.477,.695,.051,graphite)
   }
   for(let k=0;k<3;k++)box(1.417*s,.481+k*.269,-3.826,.336,.062,.741,steel);
   sign(1.394*s,1.688,-2.945,1.604,.326,name,-s*pi/2);
   box(1.422*s,1.749,-1.909,.054,.083,.301,ink)
  }
  box(0,2.109,.064,2.536,1.608,3.18,tangerine);
  box(0,2.94,.075,2.713,.093,3.267,0x646e6a);
  for(let s of [-1,1]){
   box(1.294*s,2.203,.317,.093,1.066,1.886,navy);
   for(let j=0;j<14;j++)box(1.362*s,1.739+j*.072,.317,.074,.022,1.849,0x899397);
   box(1.306*s,2.133,-1.113,.047,1.12,.62,0xcf5919);
   box(1.338*s,2.154,-1.113,.043,.071,.202,graphite);
   rod([s*.967,2.597,1.024],[s*.967,3.312,1.024],.128,graphite,.134,12);
   rod([s*.967,3.312,1.024],[s*.967,3.546,1.212],.134,ink,.139,12)
  }
  // Gebläsegehäuse, Lufteinlässe und seitliche Ausblasdüsen
  rod([0,2.157,1.623],[0,2.157,3.916],1.186,tangerine,1.171,32);
  for(let z of [1.961,3.708])rod([0,2.157,z],[0,2.157,z+.115],1.194,graphite,1.194,32);
  rod([0,2.157,3.911],[0,2.157,4.117],1.222,0xfd8f29,1.201,36);
  rod([0,2.157,4.117],[0,2.157,4.175],1.062,0x14222a,1.052,36);
  for(let h of [.347,.662,1.006])for(let i=0;i<28;i++){
    const at=j=>[cos(j*pi/14)*h,2.157+sin(j*pi/14)*h,4.321];
    rod(at(i),at(i+1),.012,ink,.012,4)
  }
  for(let s of [-1,1]){
   rod([.788*s,1.748,2.883],[1.473*s,.804,3.696],.427,0xf6a13d,.406,16);
   rod([s*1.473,.804,3.696],[s*1.837,.524,3.704],.421,graphite,.351,16);
   box(s*1.88,.569,3.698,.229,.647,.934,tangerine);
   box(s*2.016,.541,3.706,.062,.422,.741,ink);
   for(let j=0;j<4;j++)box(s*2.052,.389+.114*j,3.709,.034,.021,.748,steel);
   rod([s*.388,2.157,4.316],[s*1.04,2.157,4.316],.029,graphite);
   for(let n=0;n<3;n++)box(s*1.218,1.166+n*.143,4.528,.214,.106,.129,n===2?0xffbe40:0xff3120,0,indicator)
  }
  box(0,.921,4.438,2.861,.435,.346,graphite);
  box(0,.567,4.593,2.539,.121,.102,steel);
  sign(0,.94,4.627,2.729,.358,caution);
  sign(0,1.294,4.527,1.556,.257,name);
  box(0,1.291,4.47,1.847,.314,.092,navy)
 });
 carPart("turbine",()=>{
  for(let i=0;i<13;i++){
   let f=2*pi*i/13;
   let p=(r,t,z)=>[r*cos(f+t),r*sin(f+t),z];
   quad(p(.18,0,0),p(.99,.16,.027),p(.91,.42,.061),p(.17,.35,.042),i%2?0x919fa3:0x5d727f)
  }
  rod([0,0,-.076],[0,0,.112],.268,steel,.212,16)
 });
 carPart("cabin",()=>{
  box(0,2.713,-2.994,2.731,1.534,2.722,navy);
  sign(0,2.688,-4.372,2.584,1.312,canopy,pi);
  box(0,3.457,-3,2.816,.141,2.847,tangerine);
  box(0,3.563,-3.247,1.672,.149,1.658,0xdae2dc);
  for(let s of [-1,1]){
   sign(s*1.373,2.691,-3.047,2.352,1.182,canopy,-s*pi/2);
   box(s*1.38,2.758,-2.64,.049,1.281,.091,ink);
   box(s*1.077,3.67,-2.664,.451,.231,.394,0xff9a14,0,indicator);
   rod([s*1.26,3.192,-4.222],[s*1.641,3.129,-4.175],.048,ink);
   box(s*1.614,2.887,-4.169,.197,.602,.273,graphite);
   sign(.61*s,2.732,-1.619,.833,.993,canopy)
  }
 });
 carPart("dash",()=>{
  box(0,2.018,-4.16,2.819,.205,.723,ink);
  for(let s of [-1,1])rod([s*1.324,2.043,-4.379],[s*1.304,3.461,-4.237],.078,ink);
  for(let i=0;i<28;i++){
   let p=k=>[-.659+.292*cos(k*pi/14),2.021+.245*sin(k*pi/14),-3.74-.144*sin(k*pi/14)];
   rod(p(i),p(i+1),.028,0x13181b,.028,5)
  }
  box(.147,2.181,-4.013,.512,.226,.192,ink);
  sign(.147,2.184,-3.912,.442,.132,word("EDON  /  08","#1c3e42","#c8ffd8",256,64))
 });
 for(let s of [-1,1])for(let z of [-2.793,1.624,3.126])carPart("wheel",()=>{
  let p=(r,y=0,z=0)=>[s*r,y,z];
  rod(p(-.245),p(.259),.624,0x1a2124,.623,24);
  rod(p(.259),p(.294),.612,rubber,.562,24);
  rod(p(.294),p(.318),.365,rim,.354,24);
  rod(p(.318),p(.39),.155,graphite,.134,12);
  for(let k=0;k<10;k++){
   let a=pi*.2*k;
   rod(p(.318,.247*sin(a),.247*cos(a)),p(.333,.247*sin(a),.247*cos(a)),.044,ink,.039,6)
  }
 },s,z);
 carPart("shadow",()=>rectangle(-.787,.034,.505,6.52,13.58,0x0b1621,softSpot));
 car.body=fixed(car.x,car.z,3.77,9.34,3.773);updateVehicleMesh();car=previous;
 makeDebris()
}
function makeDebris(){
 const puff=paper(128,128,(g,w,h)=>{
   let grad=g.createRadialGradient(64,64,2,64,64,64);
   grad.addColorStop(0,"#e7d0ac83");grad.addColorStop(.52,"#c4ac852a");grad.addColorStop(1,"#b3977800");
   g.fillStyle=grad;g.fillRect(0,0,128,128)
 },2);
 job.dust=rig(()=>{
  for(let i=0;i<54;i++)quad([-1,1,0],[1,1,0],[1,-1,0],[-1,-1,0],0xffffff,puff)
 },94);
 for(let [n,x] of [-1132,-896,-659,-364,-88,168,432,648,888,1128].entries()){
   const z=4.83*sin(n*3.93+.47);
   const piles=rig(()=>{
    for(let j=0;j<68;j++){
     let u=range(-3.52,3.52),v=range(-3.72,3.72),r=range(.066,.265),a=range(0,pi);
     let p=(f,h,w)=>[u+(f*cos(a)-w*sin(a))*r,.035+r*h,v+(w*cos(a)+f*sin(a))*r];
     quad(p(-1,.03,0),p(-.34,.26,.61),p(1,.08,0),p(.18,.086,-.59),[0xab6d33,0x735025,0xd4a948,0x693e22,0x7d7a26,0x523e2f][j%6])
    }
   },258);
   job.segments.push({x,z,piles,clean:false,t:0});
   moveGroup(piles,x,0,z,0)
 }
}
// Parkende Wagen am Rand derselben Schwelle abstellen, auch wenn der Fahrer schon ausgestiegen ist.
function clearRunwayParking(){
 ifParkSafe();
 const previous=car;
 for(let c of [privat,followMe]){
   if(!c.body||abs(c.z)>29||(abs(c.x)>1266&&abs(c.x-oder.x)>oder.half+52))continue;
   car=c;
   for(let z of [-35,35,-48,48,-58,58]){
     if(!carClear(c.x,z,c.yaw))continue;
     Object.assign(c,{z,speed:0,braking:false,throttle:0,drive:false,road:0,tilt:0,lean:0});
     updateVehicleMesh();break
   }
 }
 car=previous
}
function parkCleaner(){
 const previous=car;
 car=cleaner;
 Object.assign(cleaner,{speed:0,drive:false,braking:false,throttle:0,fan:false,autoStop:false,road:0,tilt:0,lean:0,yaw:pi/2,inside:false});
 for(let x of [-1224,-1235,-1247,-1259]){
   if(carClear(x,0,pi/2)){Object.assign(cleaner,{x,z:0});break}
 }
 updateVehicleMesh();car=previous===cleaner?followMe:previous;
 if(typeof ac!=="undefined")vehicleSound()
}
function beginDuty(){
 if(!canTravel()||flight.view)return;
 if(flight.active&&flight.stage!=="Angekommen"){show("Die Piste ist für die D-EMAR reserviert.");return}
 if(inCab)enterCab(false);
 clearRunwayParking();
 if(car.drive&&!car.sweeper){
   car.drive=false;car.speed=0;car.braking=false;car.throttle=0;updateVehicleMesh()
 }
 car=cleaner;estate.guide=false;car.inside=false;
 if(job.done)resetDuty();
 const dest=nextDebris();
 const start=dest&&job.completed?dest.x-41:-1224;
 const spotsX=[start,start-12,start-24,-1224,-1247];
 for(let x of spotsX)if(carClear(x,0,pi/2)){seatAt(x,0,pi/2);break}
 if(!car.drive)seatAt(-1259,0,pi/2);
 startBlower()
}
function nextDebris(){
 return job.segments.find(q=>!q.clean)
}
function startBlower(){
 job.visible=true;job.once=true;job.offDuty=false;cleaner.fan=!job.done
}
function resetDuty(){
 for(let q of job.segments){q.clean=false;q.t=0;moveGroup(q.piles,q.x,0,q.z,0)}
 cleaner.autoStop=false;job.completed=0;job.done=false;job.once=false;job.dispatch=0
}
function switchFan(){
 if(!cleaner.drive||job.done||menu)return;
 active();cleaner.fan=!cleaner.fan;dirty=true
}
function dutyStep(dt){
 const c=cleaner;
 job.t+=dt;
 if(!job.done&&estate.access&&!job.once&&!inCab&&!heli.pilot&&!heli.towing&&!flight.active){
  job.dispatch+=dt;
  if(job.dispatch>52){job.once=true;job.until=job.t+10.5}
 }
 if(job.done&&!cleaner.drive&&job.t>job.until+230&&!flight.active)resetDuty();
 const on=c.drive&&c.fan&&!job.done;
 job.power=clamp(job.power+(on?dt*.927:-dt*1.41),0,1);
 c.spinFan=(c.spinFan+dt*job.power*23)%(pi*2);
 for(let q of job.segments){
  if(!q.clean&&on&&job.power>.3){
   // Lage des Blasbalkens in Fahrzeugkoordinaten.
   const [u,v]=local(c.x,c.z,c.yaw,q.x,q.z);
   if(abs(u)<10.3&&v>=-2.1&&v<=9.7){
    q.clean=true;job.completed++;
    if(job.completed===job.segments.length){
     job.done=true;c.autoStop=c.x>=1100&&sin(c.yaw)>.86;job.until=job.t+12;beep(918,.203)
    }else beep(544,.131)
   }
  }
  if(!q.clean||q.t>=2.47)continue;
  q.t+=dt;
  const b=q.piles[0],arr=b.arr,orig=b.original;
  if(q.t>=2.47){hideGroup(q.piles);continue}
  b.rr=48;
  for(let i=0;i<arr.length;i+=48){
    const j=i/48,t=clamp((q.t-(j%8)*.026)/(1.46+(j%7)*.119),0,1),k=1-(1-t)**2;
    const dx=k*(3.92+5*sin(j*77)),dz=((q.z+orig[i+2])>0?1:-1)*k*(31+(j%9)),y=sin(pi*t)*(1.02+2.42*abs(sin(j*2.89)))+.31*abs(sin(4*pi*t));
    for(let m=i;m<i+48;m+=8){
     arr[m]=q.x+orig[m]+dx;arr[m+1]=orig[m+1]+y+.127*sin(28*t+m)*sin(t*pi);arr[m+2]=q.z+orig[m+2]+dz
    }
  }
 }
 if(job.done&&c.drive)c.fan=false;
 if(job.power>0||job.noise)blowerSound()
}
function spray(eye){
 const b=job.dust[0],c=cleaner;
 if(job.power<.07||!c.drive||c.inside){b.hidden=true;return}
 b.hidden=false;b.cx=c.x;b.cz=c.z;b.rr=24;
 let a=b.arr,src=b.original;
 for(let i=0;i<54;i++){
  const t=(job.t*(1.298+.011*(i%9))+i*.38196)%1,s=i%2?1:-1,scale=job.power*sin(t*pi)*(.79+1.48*t);
  let [x,z]=place(c.x,c.z,c.yaw,s*(1.703+10.77*t),3.7+(sin(i*4.97)+c.speed*.327)*t);
  const y=.31+.76*t+sin(t*pi)*(i%4)*.266;
  for(let k=i*48;k<i*48+48;k+=8){
   a[k]=x+src[k]*cos(eye.yaw)*scale;a[k+1]=y+src[k+1]*scale*.65;a[k+2]=z+src[k]*sin(eye.yaw)*scale
  }
 }
}
function blowerSound(){
 if(typeof ac==="undefined"||!ac||!master||!noise)return;
 if(!job.noise){
  const out=ac.createGain(),fan=ac.createOscillator(),gain=ac.createGain(),source=ac.createBufferSource(),bp=ac.createBiquadFilter();
  gain.gain.value=.102;out.gain.value=0;bp.type="bandpass";bp.frequency.value=445;bp.Q.value=.5;
  source.buffer=noise;source.loop=true;source.connect(bp).connect(out).connect(master);
  fan.type="triangle";fan.connect(gain).connect(out);source.start();fan.start();
  job.noise={out,fan,bp}
 }
 const {out,fan,bp}=job.noise,t=ac.currentTime;
 out.gain.setTargetAtTime(job.power*(cleaner.inside?.132:.327),t,.084);
 fan.frequency.setTargetAtTime(54+job.power*112+sin(7*job.t)*1.61,t,.123);
 bp.frequency.setTargetAtTime(164+job.power*742,t,.168)
}

function drawServiceMap(g,mini){
 const truck=cleaner;
 if(!truck.drive){
  g.save();g.translate(truck.x,truck.z);g.rotate(truck.yaw);
  g.fillStyle="#ff8f3a";g.fillRect(-6,-11,12,22);g.fillStyle="#273843";g.fillRect(-5,-8,10,5);g.restore()
 }
 for(let q of job.segments)if(!q.clean&&(truck.drive||!mini)){
  g.beginPath();g.arc(q.x,q.z,mini?5.9:8,0,pi*2);g.fillStyle="#f1a250";g.fill()
 }
 for(let q of traffic){
  g.save();g.translate(q.x,q.z);g.rotate(q.a);
  const k=mini?1.57:3.71;g.scale(k,k);
  g.fillStyle="#5ce4cf";g.fillRect(-5.41,-.786,10.82,1.572);g.fillRect(-1.5,-5.45,1.6,10.9);g.fillRect(3.91,-2,1.06,4);
  g.restore()
 }
}
function operationsKey(k){
 if(menu||flight.view||ifsb.pilot)return false;
 if(k==="KeyJ"){
  if(!estate.access){show("Scanne zuerst den Spielausweis.");return true}
  if(!canTravel()){show("Lande und steige zuerst aus.");return true}
  active();beginDuty();dirty=true;drawHud();return true
 }
 if(k==="KeyB"&&cleaner.drive){switchFan();return true}
 return false
}
function operationsInputs(){
 $("#fanBtn").onclick=switchFan;
 $("#dispatch").onclick=()=>operationsKey("KeyJ");
 $("#returnClean").onclick=()=>operationsKey("KeyJ");
 $("#voices").onchange=()=>{if(!$("#voices").checked)stopConversation()}
}
function operationsHud(){
 const a=ambient,c=cleaner,showDuty=c.drive&&!flight.view;
 $("#banter").hidden=!a.speaker||!a.caption||flight.view||flight.radioLeft>0||heli.call>0||menu;
 if(!$("#banter").hidden){
   $("#talker").textContent=a.speaker.name+"  ·  "+(inCab?"Tower":"Flugverein");
   $("#remark").textContent=a.caption
 }
 $("#sweepBox").hidden=!showDuty;
 $("#dispatch").hidden=!estate.access||inCab||heli.pilot||!!heli.towing||flight.view||showDuty||flight.active&&flight.stage!=="Angekommen"||job.done||!$("#journey").hidden||job.t>job.until&&!nearTruck();
 $("#entryHint").hidden=!nearEntry()||flight.view||inCab;
 if(!showDuty)return;
 const q=nextDebris(),done=job.done;
 $("#sweepTitle").textContent=done?"Piste sauber":"Pistenreinigung";
 $("#sweepCount").textContent=job.completed+" / "+job.segments.length;
 $("#sweepBar").style.width=(job.completed*100/job.segments.length)+"%";
 $("#sweepNext").textContent=done?"Einsatz beendet. Danke vom Tower!":!c.fan?"Gebläse einschalten.":abs(c.z)>12?"Zurück zur Mittellinie fahren.":q&&c.x>q.x+9?"Stelle verpasst · mit J zurück":q?"Nächste Stelle in "+Math.round(distTo(q.x,q.z,c))+" m":"";
 $("#fanText").textContent=c.fan?"Gebläse ausschalten":"Gebläse einschalten";
 $("#fanBtn").hidden=done;
 $("#returnClean").hidden=!done&&abs(c.z)<12&&!(q&&c.x>q.x+9);
 $("#returnClean span").textContent=done?"Neuer Einsatz":"Zur nächsten Stelle";
 $("#blowerStatus").textContent=done?"ERLEDIGT":c.fan?"GEBLÄSE AN":"GEBLÄSE AUS";
 $("#surface").textContent=abs(c.z)<=25&&abs(c.x)<1201?"RWY 08 / 26":paved(c)?"BETON":"GRAS"
}
function nearTruck(){
 return distTo(cleaner.x,cleaner.z)<10.3
}
function renderOperations(eye){
 updateScopes(clock);drawTraffic(eye);spray(eye)
}
function runwayFree(){
 return !cleaner.drive&&!(abs(cleaner.z)<28&&abs(cleaner.x)<1209)
}
