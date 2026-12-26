// Aus dem Projektordner mit node tools/test.mjs ausführen.
// Reine Geometrie- und Bewegungstests, ohne Browser und Grafikbibliothek.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
const files=['welt','boden','flugzeuge','gebaeude','umgebung','rundgang','licht','auto','bedienung','menschen','tower','ankunft','betrieb','zufahrt','helikopter','platz','verkehr','dienst','oderblick','flug','maschine','flugui'];
const src=files.map(f=>readFileSync(new URL('../'+f+'.js', import.meta.url),'utf8')).join('\n');
const stub=new Proxy({},{get:(t,p)=>p==="createRadialGradient"||p==="createLinearGradient"?()=>({addColorStop(){}}):()=>{}});
let script=src+`
paper=function(w,h,fn,s=0){return tex({width:w,height:h,getContext(){return stub}},s)};
const clock=0;
function show(msg){throw Error(msg)}
announce=function(){};
makeSky({width:4096,height:1024});materials();scenery();paving();taxiRoutes();fleet();infrastructure();landscape();privateSite();detailGround();regionWorld();optimize();makeCar();buildCab();makeCommunity();buildVisitor();buildLights();
function stepSound(){}
const count=batches.reduce((n,b)=>n+b.arr.length/24,0);
console.log(count+" Dreiecke, "+solids.length+" Hindernisse");
for(let b of batches){
 assert.equal(b.arr.length%24,0);assert.ok(b.arr.every(Number.isFinite));
 assert.ok((b.mat.w&(b.mat.w-1))===0 && (b.mat.h&(b.mat.h-1))===0);
}
function blocked(x,z){
 let p={x,z,y:0,vy:0};
 constrain(p,0);return hypot(p.x-x,p.z-z)>.0001
}
for(let i=0;i<spots.length;i++){
 moveTo(i);assert.ok(!blocked(player.x,player.z),spots[i][0]+" ist blockiert");
 console.log("Ziel",i+1,area(player),spots[i][0])
}
function run(seconds){
 let frames=Math.round(seconds*60);
 for(let i=0;i<frames;i++)timeStep(1/60);
}
for(let [code,dx,dz] of [["KeyW",0,-1],["KeyA",-1,0],["KeyS",0,1],["KeyD",1,0]]){
 moveTo(4);player.x=0;player.z=0;player.yaw=0;keys.add(code);
 run(1);assert.ok(hypot(player.x-dx*3.1,player.z-dz*3.1)<.05)
}
moveTo(4);jumpTime=.12;run(.4);let top=player.y;
assert.ok(top>.8&&top<1);run(.65);assert.ok(player.grounded&&player.y===0);
console.log("WASD, Sprunghöhe",top.toFixed(2),"m, Landung OK");
moveTo(0);keys.add("KeyW");run(5);assert.ok(hypot(player.x-spots[0][1],player.z-spots[0][2])<13,"Flugzeug durchlaufen");
let length=0,problems=[];
function track(points){
 for(let i=1;i<points.length;i++){
  let [x,z]=points[i-1],[u,v]=points[i];
  let d=hypot(u-x,v-z);length+=d;
  for(let k=0;k<=d;k+=.2){
   let a=lerp(x,u,k/d),b=lerp(z,v,k/d);
   if(blocked(a,b))problems.push([a,b])
  }
 }
}
track([[spots[0][1],spots[0][2]],ap(-14.15,-8),...taxi.slice(1)]);
console.log("Vom Start zur Piste",length.toFixed(1),"m, blockierte Punkte",problems.length,problems.slice(0,2));
track([[-1200,0],[1200,0]]);
assert.equal(problems.length,0);
moveTo(0);
const route=[ap(-14.15,-8),...taxi.slice(1),[1200,0]];
keys.add("KeyW");keys.add("ShiftLeft");let duration=0;
for(let [x,z] of route){
 let limit=duration+370;
 while(hypot(x-player.x,z-player.z)>.53){
  assert.ok(duration<limit,"Hindernis bei "+player.x+","+player.z);
  player.yaw=Math.atan2(x-player.x,player.z-z);timeStep(1/30,false);duration+=1/30
 }
}
console.log("Durchgehender Lauf vom Hauptvorfeld über A bis zum Ende der Piste in",duration.toFixed(1),"s");

// Fahrzeug, Achsfolge und automatische Beleuchtung
moveTo(0);assert.equal(board(),"");assert.ok(car.drive);
assert.ok(hypot(car.x-parked[0],car.z-parked[1])<.001);
function advance(n,button,callback){
 keys.clear();keys.add(button);
 for(let i=0;i<n;i++)runCar(1/60,callback);
 keys.clear()
}
advance(145,"KeyW");assert.ok(car.speed>10,"Keine freie Fahrt am Vorfeld");
assert.match(board(),/anhalten/);
advance(90,"Space");assert.equal(abs(car.speed),0);assert.equal(board(),"");assert.ok(!car.drive);
assert.ok(!blocked(player.x,player.z));
assert.equal(board(),"");
for(let i=0;i<spots.length;i++){
 driverTravel(i);assert.ok(carClear(car.x,car.z,car.yaw),"Ziel belegt: "+spots[i][0]);
 assert.ok(hypot(car.x-spots[i][1],car.z-spots[i][2])<36,"Falsches Ziel");
}
for(let n of [4,5]){
 driverTravel(n);
 const dir=n===4?1:-1;
 let hits=[],peak=0,f=0;
 keys.add("KeyW");
 while(car.x*dir<1206&&f<5000){
  runCar(1/60,(axle,force,when)=>{hits.push([axle,force,when+f/60])});
  peak=max(peak,abs(car.road));f++
 }
 keys.clear();
 assert.ok(car.x*dir>=1206,"Piste blockiert bei "+car.x);
 assert.equal(hits.length,962);
 for(let i=0;i<hits.length;i++){
  const [a,value,time]=hits[i];assert.equal(a,i%2?-1:1);
  assert.ok(value>0&&value<=2&&Number.isFinite(time));
  if(i)assert.ok(time>hits[i-1][2])
 }
 assert.ok(hits[1][2]-hits[0][2]>hits[411][2]-hits[410][2]);
 assert.ok(peak>.015&&peak<.13);
 console.log(spots[n][0],hits.length/2,"Plattenfugen, beide Achsen, Federweg",Math.round(peak*1000),"mm");
 advance(230,"Space");assert.equal(abs(car.speed),0)
}
seatAt(-2.5,0,pi/2);
let rev=[];advance(150,"KeyS",axle=>rev.push(axle));
assert.ok(car.speed<0&&rev.length>1&&rev[0]===-1);advance(90,"Space");
seatAt(0,0,pi/2);car.strength=0;advance(196,"KeyW",()=>assert.fail("Fugen deaktiviert"));
assert.equal(car.road,0);car.strength=1;
keys.add("KeyD");runCar(.2);keys.clear();assert.ok(car.yaw>pi/2);
advance(150,"Space");assert.equal(board(),"");
moveTo(4);player.yaw=pi/2;
for(let [minutes,on] of [[780,false],[1155,true],[1380,true],[0,true],[300,true],[660,false]]){
 setSun(minutes);assert.equal(night.lights>.01,on);makeView(player,1280,720,1);
 let n=night.glow.drawCount;assert.ok(on?n>400:n===0);
 assert.ok(n*8<=night.glow.arr.length&&night.glow.arr.every(Number.isFinite));
}
console.log("Alle Fahrzeugziele, Lenken, Rückwärtsfahrt, Bremsen, Tag / Dämmerung / Nacht OK");

// Begegnungen, Flugleitung und wiederholbare Ankünfte einschließlich Nachtbetrieb.
moveTo(0);assert.ok(nearby().some(p=>p.name==="Lena"));
for(let p of folk){assert.ok(linesFor(p).length>=3)}
assert.equal(folk.length,25);
moveTo(3);assert.ok(nearby().some(p=>p.role==="cook"));assert.ok(nearby().some(p=>p.role==="guest"));
let seat=nearby().find(p=>p.seat);
living(.1,2.1);showLife(2.1,player);
assert.ok(seat.wave>0&&seat.raised.every(b=>!b.hidden));assert.ok(seat.arms[1].every(b=>b.hidden));
let parkedAt=buggy.progress;living(.2,2.3);assert.ok(parkedAt!==buggy.progress);
Object.assign(player,{x:buggy.x,z:buggy.z});let nearCart=buggy.progress;
living(.15,2.45);assert.equal(nearCart,buggy.progress);
moveTo(1);assert.ok(nearEntry());enterCab(true);
assert.ok(nearby().includes(officer));assert.ok(inCab);
for(const button of ["KeyW","KeyS","KeyD","KeyA"]){
 keys.add(button);run(1.7);keys.clear();const [i,j]=cabLocal(player);
 assert.ok(abs(i)<4.82&&j>=-1.377&&j<3.68&&player.y===3);
}
jumpTime=.12;run(.15);assert.ok(player.eye<5.38);run(.72);
enterCab(false);assert.ok(!inCab);assert.ok(!blocked(player.x,player.z));
console.log("25 Figuren, Grillrunde, Winken, Dienstwagen und begehbare Flugleitung OK");
const sequence=[],baseSolids=solids.length;
announce=step=>sequence.push(step);
for(const [rwy,origin,pause] of [["26",0,0],["08",2,15],["26",1,60]]){
 moveTo(1);enterCab(true);sequence.length=0;
 setSun(rwy==="08"?1380:780);
 scheduleArrival(rwy,origin,pause,true);
 if(pause){
   advanceArrival(pause-.01);assert.equal(flight.stage,"Geplant");
   assert.equal(sequence.length,0);advanceArrival(.02)
 }
 assert.equal(flight.stage,"Endanflug");assert.ok(flight.view);
 assert.ok(flight.y>47);assert.equal(flight.x,rwy==="08"?-1800:1800);
 const plan=flight.plan;
 for(const seg of plan.segments){
  const pos=arrivalAt(plan,seg.at);assert.equal(pos.stage,seg.label);
  if(seg.at>0)assert.equal(pos.y,0);
  const a=arrivalAt(plan,seg.at+seg.dt-.0001),b=arrivalAt(plan,seg.at+seg.dt+.0001);
  assert.ok(hypot(a.x-b.x,a.z-b.z)<.019,"Sprung an "+seg.label);
 }
 flight.rate=12;
 let i=0;
 while(flight.stage!=="Angekommen"&&i<700){
   advanceArrival(.1);
   if(i%30===0||flight.more>0&&i%8===0){
    let eye=flight.view?trackCamera():player;animatedPlane(eye);showLife(i/10,eye);
    const v=makeView(eye,1344,750,.93);
    assert.ok([v.x,v.y,v.z,v.s,v.r,v.t,v.q].every(Number.isFinite));
    for(let b of flight.pieces.flat())assert.ok(b.arr.every(Number.isFinite));
    if(flight.stage==="Rollweg A")assert.ok(taxiDistance(flight.x,flight.z)<.002)
   }
   i++
 }
 assert.equal(flight.stage,"Angekommen");
 assert.equal(flight.view,false);assert.ok(visitor.visible&&!visitor.moving);
 assert.ok(hypot(...cabLocal(flight).map((v,n)=>v-[-15,flight.stand][n]))<.01);
 assert.ok(sequence.includes("Rollweg A")&&sequence.includes("Ausstieg"));
 assert.equal(solids.length,baseSolids+flight.solids.length);
 enterCab(false);
 Object.assign(player,{x:towerSite.x-8.98,z:towerSite.z-1.69});assert.equal(nearEntry(),false);assert.ok(nearby()[0]===visitor);
 assert.ok(linesFor(visitor)[0].includes(origins[origin][0]));
 console.log("Von",origins[origin][0],"über",rwy,sequence.join(" / "),"bis zum Pilotengespräch")
}
clearArrival();assert.equal(solids.length,baseSolids);assert.equal(visitor.visible,false);
scheduleArrival("08",0,60,false);clearArrival();advanceArrival(240);
assert.equal(flight.active,false);assert.ok(flight.pieces.flat().every(b=>b.hidden));
// Zugang, beide Autos, Tor, Rollen, Flug und automatische Rückkehr.
buildTrip();startTrip();
assert.ok(car===privat);assert.equal(canTravel(),false);
assert.ok(!canPush());assert.ok(!gateReady());
advance(280,"KeyW");
console.log('An der Schranke',car.x,car.z,car.speed);
assert.ok(gateReady()&&abs(car.speed)<.01&&car.z>home.gate+4.8);
startScan();estateStep(1);assert.ok(!canTravel());
estateStep(2);assert.ok(canTravel());
advance(1050,"KeyW");
console.log('Am Parkplatz',car.x,car.z,car.speed);
assert.ok(abs(car.z-home.park)<.2&&abs(car.speed)<.1);
assert.ok(!airportVehicle());assert.ok(!car.drive);assert.ok(atShelter());
assert.ok(!canPush());assert.ok(!nearbyAircraft());
flipDoor();estateStep(2);assert.ok(!canPush());estateStep(2);
assert.ok(canPush());assert.ok(!doorBlocked());
towHeli();assert.ok(!canTravel());assert.equal(heli.towing,1);
for(let n=0;n<87;n++){runHeli(.1);if(heli.towing){
 operatorPose(n/10,heliView());
 assert.ok(heli.operator.drawn&&heli.dolly.every(b=>!b.hidden));
 assert.ok(Number.isFinite(heliView().x))
}}
console.log("Auf dem Heliport",heli.z,heli.towing,player.x,player.z);
operatorPose(9,player);
assert.ok(!heli.operator.drawn&&heli.dolly.every(b=>b.hidden));
assert.ok(onPad()&&nearbyAircraft()&&!heli.stored);
const pos={x:player.x,z:player.z};
player.x=home.x;player.z=home.z+13.33;
assert.ok(doorBlocked());
Object.assign(player,pos);
assert.ok(!doorBlocked());
flipDoor();estateStep(4);assert.equal(estate.door,0);
mountHeli();assert.ok(heli.pilot&&!canTravel());
scheduleArrival("26",0,15,true);
advanceArrival(16);assert.ok(!flight.view,"Die Anflugkamera darf den Heli nicht übernehmen");
clearArrival();
keys.add("Space");for(let j=0;j<90;j++)runHeli(.07);
keys.clear();assert.ok(heli.y>24&&heli.greeted&&heli.voice.includes("guten Flug"));
living(.1,11.3);showLife(11.3,heliView());
assert.ok(folk.filter(q=>q.role==="ground").every(q=>q.wave>0&&q.drawn));
keys.add("KeyD");for(let j=0;j<28;j++)runHeli(.1);keys.clear();
assert.ok(cos(heli.yaw)>.91);
keys.add("KeyW");for(let j=0;j<117;j++)runHeli(.1);
keys.clear();assert.ok(heli.z<150&&heli.v>50);
heli.inside=true;runHeli(.05);
assert.ok(heli.parts.filter(b=>b.rotorPart==="cab").every(b=>!b.hidden));
assert.ok(heli.parts.filter(b=>b.rotorPart==="hull").every(b=>b.hidden));
heli.inside=false;
console.log("Flug",heli.x,heli.y,heli.z,heli.yaw);
heli.auto=true;let elapsed=0;
while(heli.auto&&elapsed<60){runHeli(.1);elapsed+=.1}
console.log("Rückflug",heli.x,heli.z,heli.y,elapsed);
assert.ok(!heli.auto&&onPad()&&heli.y===0);
assert.ok(heli.voice.includes("willkommen zurück"));
keys.add("Space");for(let j=0;j<20;j++)runHeli(.1);keys.clear();assert.ok(heli.y>16);
keys.add("ShiftLeft");for(let j=0;j<60;j++)runHeli(.1);keys.clear();
assert.equal(heli.y,0);
mountHeli();assert.ok(!heli.pilot);
for(let j=0;j<30;j++)runHeli(.1);
flipDoor();estateStep(4);assert.ok(canPush());
towHeli();for(let i=0;i<90;i++)runHeli(.1);assert.ok(heli.stored);
flipDoor();estateStep(4);assert.equal(estate.door,0);
for(let b of batches)assert.ok(b.arr.every(Number.isFinite));
assert.equal(estate.access,true);assert.ok(!blocked(player.x,player.z));
assert.ok(closestCar()===privat);
assert.equal(airportVehicle(),"");assert.ok(car===privat&&privat.drive);
driverTravel(4);assert.ok(abs(privat.x+1214)<1);
assert.ok(!airportVehicle());moveTo(0);
assert.ok(closestCar()===followMe);assert.equal(airportVehicle(),"");
assert.ok(car===followMe&&followMe.drive&&!privat.drive);
console.log("Privatwagen und Follow Me bleiben separat nutzbar");
console.log("Ausweis, Parken, Tor, Heli, Winken, Funk, Rückflug, manuelle Landung und Einparken OK");


// Natürliche Wege zu den Gebäuden und wieder zurück.
siteDetails();buildCleaner();oderPeople();
parkNearEntrance(1);assert.ok(!car.drive);
moveTo(1);keys.add("KeyW");run(4.35);keys.clear();
console.log('Aufgang',inCab,player.y,cabLocal(player));
assert.ok(inCab&&player.y===3);
estateStep(10);talkNear(1);let voice1=ambient.speaker;talkNear(7);
assert.ok(voice1&&ambient.speaker&&ambient.speaker!==voice1);
keys.add("KeyS");run(5.5);keys.clear();
assert.ok(!inCab&&player.y===0);
talkNear(.1);assert.ok(!ambient.speaker);
console.log("Freier Auf- und Abstieg und wechselnde Pilotengespräche OK");
for(let bay of hangars) {
 const [x,z]=place(bay.x,bay.z,bay.a,2.1,-15.86);resetInput();
 Object.assign(player,{x,z,yaw:bay.a+pi,pitch:0,y:0,vy:0,grounded:true});
 keys.add("KeyW");run(2.85);keys.clear();
 let offset=local(bay.x,bay.z,bay.a,player.x,player.z);
 assert.ok(inShelter(player)===bay&&offset[1]>-9.85, bay.nr+" "+offset)
}
console.log("Alle",hangars.length,"Shelter begehbar");
moveTo(7);keys.add("KeyW");run(2.76);keys.clear();assert.ok(inShelter(player)===hangars[3]);
let occupied=[];
for(let [n,w] of accessWays.entries()){
 let bad=[];
 for(let i=1;i<w.path.length;i++){
  const [x,z]=w.path[i-1],[X,Z]=w.path[i],d=hypot(X-x,Z-z);
  for(let t=0;t<d;t+=2){
    let xx=lerp(x,X,t/d),zz=lerp(z,Z,t/d);
    if(!carClear(xx,zz,pointAt(x,z,X,Z)))bad.push([Math.round(xx),Math.round(zz)])
  }
 }
 if(bad.length)occupied.push([n,bad.length,bad[0],bad.at(-1)])
}
assert.ok(occupied.every(e=>e[0]===5),"Straße belegt "+JSON.stringify(occupied));
console.log(accessWays.length,"Verbindungen frei bis auf Abstellplatz Pistendienst");
buildTraffic();
assert.ok(traffic.length===4);
const fixedOnly=solids.filter(o=>!traffic.some(q=>o===q.hit)&&o!==buggy.driver.hit);
for(let p of [traffic[0],...traffic.slice(2)]) {
  let hits=new Set();
  for(let j=0;j<p.path.dist;j+=3){
    let [x,z]=roadAt(p,j),[X,Z]=roadAt(p,j+1),yaw=pointAt(x,z,X,Z),a=cos(yaw),b=sin(yaw);
    for(let [w,d,y0] of [[.874,3.8,0],[5.49,.871,1.96]])for(let o of fixedOnly){
      if(o.y1<y0||o.y0>2.42||abs(x-o.x)>o.r+6||abs(z-o.z)>o.r+6)continue;
      let u=x-o.x,v=z-o.z,k=abs(a*o.c+b*o.s),l=abs(b*o.c-a*o.s);
      if(abs(u*a+v*b)>w+o.w*k+o.d*l||abs(v*a-u*b)>d+o.w*l+o.d*k||
      abs(u*o.c+v*o.s)>o.w+w*k+d*l||abs(v*o.c-u*o.s)>o.d+w*l+d*k)continue;
      hits.add([o.x,o.z,o.w,o.d,y0].map(v=>v.toFixed(1)).join(','))
    }
  }
  assert.equal(hits.size,0,p.reg+" zu wenig Platz am Rollweg "+[...hits]);
}

beginDuty();
assert.ok(car===cleaner&&cleaner.drive&&cleaner.fan);
const driven=traffic.map(q=>0);
keys.add("KeyW");
for(let i=0;i<1300;i++){
 runCar(.1);dutyStep(.1);serviceRoute(.1);rollTraffic(.1);
 for(let [j,q] of traffic.entries())driven[j]+=q.v*.1;
 if(job.done)break
}
for(let j=0;j<90;j++){runCar(.1);dutyStep(.1)}
assert.ok(car.x>1160&&car.x<1195&&car.speed<.01);
keys.clear();console.log("Einsatz",car.x,car.z,job.completed,driven);
assert.ok(job.done&&!cleaner.fan&&job.completed===10);
assert.ok(driven.every(d=>Number.isFinite(d)&&d>50));
for(let i=0;i<31;i++)dutyStep(.1);
assert.ok(job.segments.every(q=>q.piles[0].hidden));
beginDuty();assert.ok(job.completed===0&&cleaner.fan);
let acft=traffic[3];acft.progress=42;acft.stopped=0;taxiPose(acft);
let block=roadAt(acft,acft.progress+13);
Object.assign(player,{x:block[0],z:block[1]});
for(let i=0;i<120;i++)rollTraffic(.1);
assert.ok(acft.v<.1);
Object.assign(player,{x:-1225,z:0});
for(let i=0;i<120;i++)rollTraffic(.1);
assert.ok(acft.v>1);
parkCleaner();assert.ok(runwayFree());
setSun(1370);moveTo(7);assert.ok(closestLitBay(player)===hangars[3]);
moveTo(3);talkNear(1);assert.ok(ambient.caption&&ambient.speaker&&ambient.speaker.role==="guest");
showLife(2.42,player);
assert.ok(folk.every(e=>e.glasses.every(p=>p.hidden)));
moveTo(1);talkNear(.1);assert.ok(!ambient.speaker);
assert.ok(towerPilots.length===2);showLife(3,player);
assert.ok(officer.drawn&&towerPilots.every(p=>p.drawn));
for(let b of batches)assert.ok(b.arr.every(Number.isFinite));
console.log("Pistenreinigung 10/10, Wiederholung, Anhalten und Anrollen der Flugzeuge OK");

// D-IFSB. Fliegen, Grenzen, beide Richtungen mit echter Rollkurve, Fahrwerk und Parkposition.
if(car.drive){car.drive=false;updateVehicleMesh()}
Object.assign(player,{x:ifsb.x+4,z:ifsb.z});assert.ok(planeNear());ifBoard();assert.ok(ifsb.pilot);
ifLaunch();
assert.ok(ifsb.pilot&&ifsb.dest===oder&&ifsb.x===-1152&&ifsb.z===0);
function airRun(maxTime,until=()=>false){
 let f=ifsb,elapsed=0,mode=f.auto;
 for(;elapsed<=maxTime;elapsed+=.125){
  let x=f.x,y=f.y,z=f.z;runIF(.125);
  assert.ok(f.v<=300/3.6+1e-8&&f.v>=0&&Number.isFinite(f.yaw));
  assert.ok(hypot(f.x-x,f.y-y,f.z-z)<=.125*300/3.6+.004);
  if(mode!==f.auto){
   mode=f.auto;console.log("D-IFSB",mode||"Hand",...([f.x,f.z,f.y,f.v*3.6].map(Math.round)))
  }
  if(until())break
 }
 return elapsed
}
keys.add("KeyW");airRun(9);
assert.ok(ifsb.v>34&&ifsb.y===0);
keys.add("Space");airRun(10);keys.clear();
assert.ok(ifsb.y>80&&ifsb.gear<.1);
keys.add("KeyW");airRun(11);keys.clear();
assert.ok(abs(ifsb.v*3.6-300)<.00001);
console.log("Höhe",ifsb.y,"vmax",ifsb.v*3.6);
keys.add("KeyD");airRun(1.7);keys.clear();assert.ok(ifsb.yaw>1.719&&ifsb.bank>.1);
drawIF(ifView());ifsb.inside=true;drawIF(ifView());ifsb.inside=false;
toggleIF();airRun(250,()=>!ifsb.auto);
console.log("Ziel",ifsb.x,ifsb.z,ifsb.notice);
assert.ok(!ifsb.auto&&ifsb.v===0&&abs(ifsb.x-oder.stand[0])<.1);
ifBoard();assert.ok(!ifsb.pilot&&planeNear()&&atOder(player));
ifBoard();assert.ok(ifsb.pilot);ifLaunch();assert.ok(ifsb.x===7102&&ifsb.dest===edon);
toggleIF();airRun(420,()=>!ifsb.auto);
console.log("Rückflug",ifsb.x,ifsb.z,ifsb.notice);
assert.ok(!ifsb.auto&&ifsb.landed&&ifsb.v===0&&hypot(ifsb.x+1114,ifsb.z-83)<.18);
ifBoard();assert.ok(!ifsb.pilot&&planeNear());console.log("Beide Flugplätze, Motoren, Abheben, Landen, Rollen, Ausstieg OK.");

`;
runInNewContext(script,{document:{createElement(){return {getContext(){return stub}}}},stub,assert,console});
