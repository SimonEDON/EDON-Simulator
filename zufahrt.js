"use strict";
// Die Zufahrt und der private Shelter gehören ausschließlich zur Spielwelt.
const home={x:-625,z:620,road:-640,gate:861,park:647,pad:659};
const estate={enabled:false,access:false,scan:0,arm:0,door:0,open:false,panels:[],parked:false,guide:true,inside:false};
const distTo=(x,z,p=player)=>hypot(x-p.x,z-p.z);
const toDoor=()=>distTo(home.x,home.z+13);
const gateReady=()=>abs(player.x-home.road)<5&&abs(player.z-home.gate)<8.7;
const ourRoad=p=>abs(p.x-home.road)<5&&p.z>=644&&p.z<937||abs(p.x-home.x)<25&&p.z>603&&p.z<681||abs(p.x-home.x-19)<5&&p.z>575&&p.z<660;
const fixed=(x,z,w,d,y1,y0=0)=>{let o={x,z,w:w*.5,d:d*.5,c:1,s:0,r:hypot(w,d)*.5+1,y0,y1};solids.push(o);return o};
function privateSite(){
 const {road,gate,x,z}=home;
 const metal=0x5c6e78,teal=0x18505b,safety=0xfebe3d,signBlue="#12334a",lit=tex(white.source,5);
 const siteName=word("NEUHARDENBERG",signBlue,"#ffffff",1024,128,800);
 const id=word("EDON","#ffce4d","#122b3b",256,128,900);
 const guide=word("↑   S 07     SHELTER",signBlue,"#ffda63",512,128);
 const arrow=word("↑",null,"#f0ebe0",128,128);
 begin(road,gate);
 rectangle(0,-.013,-71,9.4,283,0xf6f7f5,bitumen,0,.66,19.1);
 for(let s of [-1,1]){
  rectangle(s*4.08,.002,-71,.117,283,markWhite,paint,0,.1,65);
  rectangle(s*4.81,-.019,-71,.34,283,0xb7b5a0,concrete,0,.1,31);
  for(let i=0;i<19;i++){
   let v=27-i*12.6;
   box(5.5*s,.431,v,.13,.86,.17,0xf5f2e7);
   box(5.5*s,.676,v,.141,.182,.199,ink);
   box(5.5*s,.681,v+.11,.081,.087,.015,s<0?0xfef5be:0xff7c32,0,lit)
  }
 }
 for(let q=0;q<7;q++)rectangle(0,.01,-13-q*27,1.56,4.27,0xffffff,arrow);
 rectangle(0,.011,2.52,7.99,.27,markWhite,paint);
 rectangle(0,.012,4.07,3.8,1.85,0xffffff,word("STOP",null,"#fffcf4",256,128));
 for(let d of [14,100,172]){
  box(6.78,1.027,-d,.131,2.054,.131,steel);
  box(6.78,2.377,-d,4.082,1.152,.102,navy);
  sign(6.78,2.377,-d+.061,4.01,1.103,guide);
  collide(6.78,-d,.18,.18,0,0,3)
 }
 end();
 // Portierhaus, Schriftzug, Fahrbahn und rote Signalbake
 begin(road,gate,0,512,750);
 box(-7.48,1.64,.1,5.45,3.28,5.7,0xe0e1dc,0,steelplate,3);
 box(-7.48,2.02,.1,5.54,1.38,5.81,0x263646);
 for(let i=0;i<4;i++){
   sign(-9.5+1.36*i,2.04,3.015,1.282,1.215,canopy);
   sign(-4.688,2.04,-1.92+1.36*i,1.282,1.215,canopy,-pi/2)
 }
 box(-7.48,3.29,.1,6.214,.34,6.59,navy);
 box(-7.48,3.12,.1,6.22,.079,6.6,safety);
 box(-7.48,.29,.1,5.56,.58,5.76,metal);
 sign(-7.44,1,2.963,3.91,.488,word("Z U F A H R T    01",signBlue,"#ffffff",512,64));
 collide(-7.48,.1,5.5,5.76,0,0,3.5);
 for(let s of [-1,1]){
  box(s*4.21,2.91,0,.43,5.82,.57,navy);box(s*4.21,.38,0,.67,.76,.756,grey);
  box(s*4.21,1.63,.036,.45,.205,.57,safety);
  collide(s*4.21,0,.67,.776,0,0,6);
  box(s*4.05,.112,0,.81,.224,6.16,0xcdcebf);
  for(let v of [-2.7,2.7]){
   box(s*4.05,.76,v,.166,1.33,.166,safety);
   for(let h of [.65,1.13])box(s*4.05,h,v,.17,.19,.17,ink)
  }
  collide(s*4.05,0,.81,6.16,0,0,1.5);
  for(let i=0;i<=22;i++){
   let u=s*(4.4+i*3.35);
   box(u,1.14,-2.14,.095,2.28,.095,metal);
   if(i===22)continue;
   for(let h of [.25,1.96])box(u+s*1.68,h,-2.14,3.36,.063,.071,metal);
   for(let j=1;j<=7;j++)box(u+s*j*.416,1.046,-2.14,.035,1.985,.044,metal)
  }
  collide(41.2*s,-2.14,73.64,.16,0,0,2.25)
 }
 box(0,5.194,0,9.53,1.527,.72,navy);
 box(0,4.46,0,9.61,.086,.78,safety);
 sign(-3.567,5.22,.369,1.725,1.002,id);
 sign(1.026,5.22,.37,6.947,1.044,siteName);
 sign(0,5.22,-.37,7.295,.983,siteName,pi);
 for(let u of [-2,2])box(u,4.371,-.04,1.37,.063,.47,0xfff6d8,0,lit);
 box(-3.494,.682,.955,.531,1.364,.493,safety);
 box(-3.494,1.437,.955,.547,.194,.505,ink);
 box(-3.114,.721,2.549,.192,1.444,.176,ink);
 box(-3.114,1.461,2.549,.675,.909,.428,navy);
 sign(-3.114,1.494,2.77,.573,.293,word("AUSWEIS","#1d5262","#e9fcff",256,128));
 box(-3.114,1.215,2.786,.412,.068,.011,0x5df3fb,0,lit);
 collide(-3.32,1.49,1.02,2.78,0,0,1.94);
 box(3.43,1.22,1,.203,2.44,.201,grey);
 box(3.43,2.277,1,.561,1.1,.38,ink);
 for(let h of [2.021,2.514])rod([3.43,h,1.19],[3.43,h,1.24],.179,0x263539,.192,12);
 collide(3.43,1,.57,.45,0,0,2.83);
 end();
 for(let s of [-1,1])for(let i=0;i<18;i++){
  const t=13+4*sin(i*125+s),h=10+4*cos(i*61+s),v=gate+43-12.14*i;
  if(s<0&&abs(v-gate)<13||onLane(road+s*t,v,2.1))continue;
  begin(road+s*t,v,0,0,940);
  for(let a of [.16,1.74])sign(0,h/2-.06,0,h*.945,h,forest[i%forest.length],a);
  rectangle(-2,.003,1.25,h*.88,h*.62,0x485734,softSpot,-.33);collide(0,0,.44,.44,0,0,h);end()
 }
 begin(x,z);
 rectangle(0,0,22,50,78,0xeeeae5,concrete,0,2.5,3.9);
 rectangle(19,-.006,-10,8.5,87,0xeff0ef,asphalt,0,.42,4.35);
 strip(19,-52,19,29,.155,.007,paintYellow);
 strip(-15,58,-15,27,.149,.007,paintYellow);
 for(let s of [-1,1])rectangle(-15+s*1.86,.014,27,.152,6.9,markWhite,paint);
 rectangle(-15,.014,23.53,3.88,.16,markWhite,paint);
 rectangle(-15,.015,25.89,1.52,1.61,0xffffff,word("P","#15558a","#ffffff",128,128));
 for(let i=0;i<88;i++){
  let a=pi*i/44,b=a+pi/44;
  strip(9.6*cos(a),39+9.6*sin(a),9.6*cos(b),39+9.6*sin(b),.39,.013,markWhite,paint)
 }
 for(let s of [-1,1])rectangle(s*1.713,.015,39,.761,6.32,markWhite,paint);
 rectangle(0,.014,39,2.71,.78,markWhite,paint);
 for(let v=1;v<28;v+=3)rectangle(0,.012,v,.18,1.78,paintYellow);
 for(let u of [-10.65,10.65])rectangle(u,.013,13,.189,3.69,paintYellow);
 rectangle(0,.01,13,44.3,.377,metal);
 for(let u of [-9.39,9.39])for(let v of [13,26,39,52])night.points.push([x+u,.106,z+v,0x67d9ff,.83]);
 end();
 // Gewölbter Shelter mit Spanten, Lichtbändern und eingelassenem Hallentor
 begin(x,z,0,512,1480);
 for(let s of [-1,1]){
  box(s*13.4,3.59,-1.6,.72,7.18,29.3,0xb1b5b4,0,concrete,8);
  box(s*12.213,3.55,12.685,3.11,7.1,.578,0xd7d8cb,0,steelplate,4);
  box(s*10.771,3.52,13.065,.219,7.04,.267,teal);
  box(s*13.047,1.53,-1.3,.23,.471,28.5,safety);
  collide(s*13.4,-1.6,.72,29.3,0,0,7.2);
  collide(s*12.213,12.685,3.11,.58,0,0,7.3);
  for(let v=-14;v<13;v+=4.3){
    box(s*12.91,3.53,v,.253,7.06,.213,metal);
    box(s*6.66,7.272,v,13.34,.235,.234,metal);
    box(s*5.262,7.087,v,4.237,.055,.266,0xffefd0,0,lit);
    rod([s*12.927,5.71,v],[s*9.953,7.22,v],.082,metal)
  }
 }
 box(0,3.55,-16,27.47,7.1,.454,0xb4bbb5,0,concrete,8);
 collide(0,-16,27.47,.454,0,0,8.1);
 box(0,7.49,12.852,27.535,.964,.611,teal);
 collide(0,-1.62,27.47,29.41,0,7,10.2);
 const arcP=(t,z)=>[13.82*cos(t),7.02+3.46*sin(t),z];
 for(let i=0;i<28;i++){
  let a=pi*i/28,b=a+pi/28;
  quad(arcP(a,13.256),arcP(b,13.256),arcP(b,-16.44),arcP(a,-16.44),mult(0x677e69,.75+.41*cos(a)),steelplate,1.3,4);
  for(let v of [13.257,-16.44]){
   quad(arcP(a,v),arcP(b,v),[13.82*cos(b),7,v],[13.82*cos(a),7,v],teal);
   rod(arcP(a,v),arcP(b,v),.113,0xc3c7b9,.113,5)
  }
 }
 sign(0,8.534,13.286,11.46,1.059,word("S 07    /    HELIPORT",null,"#fff9e6",1024,128,800));
 box(0,7.083,13.671,27.6,.303,.471,metal);
 for(let s of [-1,1]){
  box(8.16*s,7.414,13.663,2.83,.185,.461,0xfff3d9,0,lit);
  night.points.push([x+8.16*s,7.414,z+13.915,0xffdfa1,1.26])
 }
 box(-17.58,1.232,23.49,.117,2.46,.133,steel);
 sign(-17.58,2.075,23.52,1.334,1.163,word("P","#15558a","#ffffff",128,128));
 sign(-17.58,1.279,23.521,1.31,.367,word("S 07","#ffffff","#165077",256,64));
 box(-12.349,1.46,13.155,.648,1.141,.288,ink);
 for(let y of [1.32,1.74])box(-12.349,y,13.317,.341,.164,.053,y<1.6?0xff5124:0x58ffbc,0,lit);
 for(let i=0;i<3;i++){
  box(11.418,.691,2+i*1.44,1.259,1.382,1.263,0x9f4338);
  for(let y of [.46,.73,1,1.27])box(11.407,y,2.01+i*1.44,1.276,.03,1.28,steel);
  collide(11.418,2+i*1.44,1.26,1.26,0,0,1.4)
 }
 end();
 // Leuchten am Tor
 night.points.push([road-2,4.31,gate,0xffdfaf,1.5],[road+2,4.31,gate,0xffdfaf,1.5])
}

function buildTrip(){
 const t=estate,h=home;
 t.bar=rig(()=>{
  box(3.43,0,0,6.964,.199,.151,snow);
  for(let i=0;i<10;i++)box(.411+i*.695,0,0,.341,.201,.154,0xf33721);
  rod([0,0,-.139],[0,0,.151],.174,ink,.174,12)
 },620);
 t.barrier=fixed(h.road,h.gate+.955,7.26,.214,2.1);
 for(let s of [-1,1]){
  let sheet=rig(()=>{
    box(0,3.456,0,10.695,6.908,.329,0x97aaa1,0,shutter,2.94);
    for(let i=-5;i<=5;i++)box(i*1.019,3.524,.182,.056,6.841,.057,0x6a807d);
    for(let y of [.242,4.633,6.767])box(0,y,.213,10.689,.185,.126,navy);
    for(let i=-4;i<=4;i++)sign(i*1.049,5.691,.223,.909,1.31,canopy);
    box(0,.957,.197,10.686,.367,.065,paintYellow);
    sign(s*1.772,3.041,.231,2.745,2.369,word(s>0?"07":"S",null,"#f4f6e8",256,256,900))
  },900);
  let hit=fixed(h.x,h.z+13.339,10.7,.58,7.03);
  t.panels.push({s,sheet,hit})
 }
 car=privat;makeCar();car=followMe;
 person("Jule","Hubschrauber-Service","ground",[h.x+11.865,h.z+24],-pi*.684,navy,3,{vest:0xfadd36,headset:true,ponytail:true});
 person("Ben","Hubschrauber-Service","ground",[h.x-11.582,h.z+38],pi*.518,0x245478,1,{vest:0xff972b,cap:navy,headset:true});
 buildHeli();shiftDoors();syncHeliMesh();
 spots.push(["Mein Shelter S 07",h.x-7,h.z+22,.43,.037])
}
function startTrip(){
 estate.enabled=true;car=privat;car.inside=false;
 seatAt(home.road,home.gate+17,0)
}
function shiftDoors(){
 const t=estate,h=home;
 moveGroup(t.bar,h.road-3.494,1.375,h.gate+.955,0,smooth(0,1,t.arm)*1.501,2);
 t.barrier.y0=t.access?4:0;
 for(let p of t.panels){
   p.hit.x=h.x+p.s*(5.35+10.98*smooth(0,1,t.door));
   moveGroup(p.sheet,p.hit.x,.012,h.z+13.34,0)
 }
}
function canTravel(){
 return estate.access&&!heli.pilot&&!heli.towing&&!ifsb.pilot
}
function startScan(){
 const t=estate;
 if(t.access||t.scan>0)return;
 if(!gateReady()){show("Fahr bis zur Haltelinie an der Schranke.");return}
 if(car.drive&&abs(car.speed)>.72){t.waitScan=true;return}
 t.scan=.001;
 if(car.drive)car.speed=0;
 beep(580,.083)
}
function beep(f,len){
 if(typeof ac==="undefined"||!ac||!master)return;
 const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
 o.frequency.value=f;g.gain.setValueAtTime(.016,t);g.gain.linearRampToValueAtTime(.086,t+.019);
 g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(master);o.start();o.stop(t+len)
}
function flipDoor(){
 const t=estate;
 if(!t.access||car.drive||heli.pilot||heli.towing||toDoor()>38)return;
 if(t.open&&doorBlocked()){show("Bitte den Torbereich freimachen.");return}
 t.open=!t.open;t.guide=false;beep(370,.177);
 if(t.open&&heli.stored){player.yaw=pointAt(player.x,player.z,home.x,home.z);player.pitch=.076}
}
function doorBlocked(){
 const blocked=(p,w,d)=>abs(p.x-home.x)<22+w&&abs(p.z-home.z-13.35)<d;
 return blocked(player,.5,.9)||blocked(privat,2.6,2.98)||blocked(followMe,2.6,2.98)||!heli.stored&&heli.y<8&&blocked(heli,9,10.62)
}
function estateStep(dt){
 const t=estate;
 if(!t.access&&t.waitScan&&abs(car.speed)<=.72){t.waitScan=false;if(gateReady())startScan()}
 if(!t.access&&t.scan){
   t.scan+=dt;
   t.arm=clamp((t.scan-1.42)/1.44,0,1);
   if(t.arm>=1){t.access=true;beep(1100,.22)}
   shiftDoors()
 }
 if(t.door!==Number(t.open)){
   if(!t.open&&doorBlocked()){t.open=true;show("Tor stoppt · Durchfahrt belegt")}
   t.door=clamp(t.door+dt*(t.open?1:-1)/3.52,0,1);shiftDoors()
 }
 if(t.access&&player.z<home.gate-2.45)t.inside=true;
 if(heli.call>0)heli.call=max(0,heli.call-dt)
}
// Niedrige Geschwindigkeit auf der Zufahrt und Parkhilfe am markierten Stellplatz.
function driveway(c){
 if(!estate.enabled||!c.private)return;
 const t=estate,h=home;
 if(!t.access){
  const gap=c.z-h.gate-4.95;
  c.speed=t.scan?0:clamp(c.speed,-4,min(8,sqrt(max(0,gap)*11)));
  if(gap<.012&&c.speed>=0)c.speed=0;
  if(gap<4&&c.speed>0)c.braking=true;
  return
 }
 if(!t.guide||t.parked||!ourRoad(c)||abs(c.x-h.road)>3.92||cos(c.yaw)<.85||c.z<h.park-.75)return;
 const gap=c.z-h.park;
 c.speed=min(c.speed,19,sqrt(max(0,gap)*11.5));
 if(c.speed>0&&gap<29)c.braking=true;
 if(gap<=.035&&c.speed>=0){
   c.speed=0;c.braking=true;c.throttle=0;
   if(!down("KeyW")&&stickY>=-.15)t.parked=true
 }
}
function tripExit(){
 if(!car.drive&&nearEntry()){player.yaw=0;player.pitch=.147;return}
 if(!estate.access||!car.private||car.drive||toDoor()>31)return;
 estate.guide=false;
 player.yaw=pointAt(player.x,player.z,home.x,home.z+9);
 player.pitch=.071
}
function tripMap(c,mini){
 const h=home;
 path(c,[[h.road,930],[h.road,h.park]],"#78909a",mini?10:17);
 path(c,[[h.x+19,577],[h.x+19,655]],"#71818a",mini?8:13);
 path(c,[[h.road-30,h.gate],[h.road+30,h.gate]],estate.access?"#55dec1":"#ff8b67",mini?3:6);
 c.fillStyle="#8294a0";c.fillRect(h.x-24,h.z-17,48,77);
 c.fillStyle="#334e60";c.fillRect(h.x-14,h.z-16,28,29);
 c.fillStyle="#fcda79";c.fillRect(h.x-11,h.z+12,22,3);
 c.beginPath();c.arc(h.x,h.pad,10,0,2*pi);c.strokeStyle="#ffffff";c.lineWidth=1.3;c.stroke();
 c.fillStyle="#ffffff";c.font="bold 13px Arial";c.textAlign="center";c.fillText("H",h.x,h.pad+4);
 if(!heli.pilot){
  c.save();c.translate(heli.x,heli.z);c.rotate(heli.yaw);let sc=mini?1:2.17;c.scale(sc,sc);
  c.fillStyle="#ffab51";c.fillRect(-3,-6,6,9);c.fillRect(-1,1,2,10);c.fillRect(-4,9,8,2);
  c.fillStyle="#16394a";c.fillRect(-7,-1,14,2);c.restore()
 }
 for(let v of [followMe,privat]){
   if(v.drive)continue;
   c.save();c.translate(v.x,v.z);c.rotate(v.yaw);c.scale(mini?.65:1.55,mini?.65:1.55);
   c.fillStyle="#13222f";c.fillRect(-6,-9,12,18);c.fillStyle=v.private?"#64caff":"#ffcb4b";c.fillRect(-4.75,-7.5,9.5,15);
   c.fillStyle="#1d2933";c.fillRect(-4,-4.7,8,3);c.fillRect(-4,3.8,8,2);c.restore()
 }
}

function nearbyAircraft(){return !car.drive&&!inCab&&!heli.towing&&!heli.stored&&toHeli()<10.5}
function closestCar(){
 if(!estate.access)return privat;
 const dp=distTo(privat.x,privat.z),df=distTo(followMe.x,followMe.z);
 if(nearTruck()&&distTo(cleaner.x,cleaner.z)<min(dp,df))return cleaner;
 if(dp<14.8&&dp<=df)return privat;
 if(atShelter()&&heli.stored&&df>=15)return null;
 return followMe
}
function airportVehicle(){
 const h=heli;
 if(h.towing)return;
 if(h.pilot||nearbyAircraft()){mountHeli();return ""}
 if(!car.drive){
   const choice=closestCar();
   if(!choice)return "Zum Heli · Tor mit R öffnen und mit B herausschieben.";
   if(choice.private&&distTo(privat.x,privat.z)>=15)return "Geh zurück zum Privatwagen.";
   if(choice.sweeper&&flight.active&&flight.stage!=="Angekommen")return "Die D-EMAR ist im Anflug.";
   car=choice
 }
 const exiting=car.drive;
 let result=board();if(!result&&exiting)tripExit();
 return result
}
function tripKey(k){
 if(menu||flight.view||ifsb.pilot)return false;
 const h=heli,t=estate;
 if(!t.enabled)return false;
 if(k==="KeyL"&&h.pilot){
  active();if(!h.auto&&onPad()){show("Du stehst bereits auf dem Heliport.");return true}
  h.auto=!h.auto;h.lift=false;h.lookTimer=0;resetInput();return true
 }
 if(k==="KeyR"&&!t.access){active();startScan();return true}
 if(h.pilot||h.towing)return ["KeyR","KeyN","KeyV","KeyX","KeyG","KeyB"].includes(k);
 if(car.drive||inCab)return false;
 if((k==="KeyR"&&!nearby().length||k==="KeyO")&&atShelter()){active();flipDoor();return true}
 if(k==="KeyB"&&atShelter()){
  active();
  if(canPush())towHeli();
  else if(!t.open)show("Öffne zuerst das Sheltertor mit R.");
  else if(t.door<1)show("Warte, bis das Tor ganz offen ist.");
  else if(!onPad())show("Flieg mit L zurück zur Markierung vor dem Shelter.");
  return true
 }
 return false
}
function tripInputs(){
 $("#taskAction").onclick=()=>{let k=$("#taskAction").dataset.key;if(k==="KeyE")switchVehicle();else if(k)tripKey(k)};
 $("#taskOther").onclick=()=>tripKey($("#taskOther").dataset.key);
 $("#stowBtn").onclick=()=>tripKey("KeyB");
 $("#sink").onpointerdown=e=>{e.preventDefault();active();e.currentTarget.setPointerCapture(e.pointerId);if(ifsb.pilot)ifsb.touch=-1;else heli.liftTouch=-1};
 $("#sink").onlostpointercapture=()=>{ifsb.touch=heli.liftTouch=0}
}
function tripHud(){
 const t=estate,h=heli;
 if(!t.enabled)return;
 const book=$("#journey"),btn=$("#taskAction"),extra=$("#taskOther"),fly=h.pilot;
 let head="",msg="",action="",k="",alt="",other="";
 const dist=Math.round(distTo(home.road,home.park));
 let meter=-1;
 if(!t.access){
   head="01    /    Zufahrt";
   if(t.scan>0){
    msg=t.arm>0?"Ausweis gültig · Schranke öffnet":"Spielausweis wird gelesen …";
    meter=t.scan/2.86
   }else if(!car.drive&&distTo(privat.x,privat.z)>12){
    msg="Zurück zum blauen Privatwagen";
   }else if(gateReady()){
    msg=t.waitScan?"Wagen bremst …":"EDON  /  Privater Zugang";
    k="R";action="Spielausweis scannen"
   }else{
    msg="Fahr bis zur Haltelinie. Der Wagen bremst dort automatisch.";
    if(!car.drive){action="Privatwagen";k="E"}
    else {msg="Halte W bis zur Schranke gedrückt.";head+="   ·   "+Math.ceil(max(0,player.z-home.gate-4.95))+" m"}
   }
 }else if(h.towing){
  head="04    /    D-HEDN";
  msg=h.towing>0?"Du schiebst den Heli zum Startplatz.":"Du schiebst den Heli in den Shelter.";
  meter=h.progress
 }else if(fly){
  head="D-HEDN    /    "+(h.auto?"Rückflug":h.y>.1?"Im Flug":onPad()?"Heliport":"Am Boden");
  if(h.auto){msg="Zurück zu S 07 · "+Math.round(distTo(home.x,home.pad,h))+" m";action="Übernehmen";k="L"}
  else if(h.rpm<.92){msg=h.lift?"Rotor läuft an · Start vorgemerkt":"Rotor läuft an · Leertaste zum Abheben";meter=h.rpm/.92}
  else if(h.y<=.1){msg="Leertaste zum Abheben halten.";k="E";action="Aussteigen"}
  else{
   let dir=angDiff(pointAt(h.x,h.z,home.x,home.pad),h.yaw),rangeHome=distTo(home.x,home.pad,h);
   msg=h.margin>h.y-.16&&h.margin>0?"Hindernis · höher steigen":h.x<=region.left+1||h.x>=region.right-1||abs(h.z)>=region.bottom-1?"Kartenrand · mit A oder D wenden":h.y>284?"Maximale Flughöhe erreicht":rangeHome<2?"Über S 07 · Piste im Norden":"S 07   "+(abs(dir)<.2?"↑":dir>0?"→":"←")+"   "+Math.round(rangeHome)+" m";
   k="L";action="Zurück zum Shelter"
  }
 }else if(car.drive&&car.private&&t.guide){
   head="02    /    Shelter S 07   ·   "+dist+" m";
   const arrived=dist<6&&abs(car.speed)<.73;
   msg=arrived?"Parkplatz erreicht.":(t.inside?"W halten und geradeaus zum Stellplatz fahren.":"Ausweis gültig · Mit W durch die Schranke.");
   if(arrived){action="Aussteigen";k="E"}
 }else if(!car.drive&&atShelter()){
   head="03    /    Mein Shelter S 07";
   const key=nearby().length?"O":"R";
   if(t.door!==Number(t.open)){
    msg=t.open?"Sheltertor öffnet …":"Sheltertor schließt …";meter=t.open?t.door:1-t.door;
    action="Richtung wechseln";k=key
   }else if(nearbyAircraft()){
    head="D-HEDN    /    "+(onPad()?"Startplatz":"Hubschrauber");
    msg=h.rpm>.01?"Rotor läuft aus.":"Bereit zum Abheben.";
    action="Heli besteigen";k="E";
    alt=t.open?"Tor schließen":"Tor öffnen";other=key;
    if(t.open&&onPad()&&h.rpm<=.01)msg="Auf der Startmarkierung."
   }else if(canPush()){
    msg=h.stored?"Die Bahn zum Startplatz ist frei.":"Der Heli steht auf der Markierung.";
    k="B";action=h.stored?"Heli herausschieben":"Heli hineinschieben";other=key;alt="Tor schließen"
   }else{
    msg=h.stored?"Dein Hubschrauber steht in der Halle.":"Dein Hubschrauber steht draußen.";
    k=key;action=t.open?"Tor schließen":"Tor öffnen"
   }
 }else if(!car.drive&&nearbyAircraft()){
  head="D-HEDN    /    Hubschrauber";msg="Am Boden";action="Heli besteigen";k="E"
 }else if(!car.drive&&t.guide&&distTo(privat.x,privat.z)<12&&!inCab){
   head="02    /    Shelter S 07";msg="Folge der Straße zum Stellplatz.";k="E";action="Privatwagen"
 }
 book.hidden=flight.view||inCab||!head;
 if(!book.hidden){
  $("#taskHead").textContent=head;$("#taskText").textContent=msg;
  $("#taskMeter").hidden=meter<0;$("#taskMeter b").style.width=(100*clamp(meter,0,1))+"%";
  for(let [b,key,label] of [[btn,k,action],[extra,other,alt]]){
   b.hidden=!key;if(key){b.dataset.key="Key"+key;b.querySelector("kbd").textContent=key;b.querySelector("span").textContent=label}
  }
 }
 $("#stowBtn").hidden=!(canPush()&&nearbyAircraft()&&onPad()&&h.rpm<=.01);
 $("#pass").hidden=!(t.scan>0&&!t.access);
 $("#pass").classList.toggle("checked",t.arm>0);
 $("#passStatus").textContent=t.arm>0?"ZUGANG FREI":"SCAN LÄUFT";
 $("#hud").classList.toggle("piloting",fly);
 $("#hud").classList.toggle("pushing",!!h.towing);
 $("#heliBox").hidden=$("#heliKeys").hidden=$("#sink").hidden=!fly;
 if(fly||h.towing){
   $("#hints").hidden=$("#speakBtn").hidden=$("#trackBtn").hidden=$("#visitBtn").hidden=true;
   $("#carLabel").textContent="Aussteigen";$("#switchView").hidden=!fly;
   $("#jump").textContent="Steigen";
   $("#knots").textContent=Math.round(hypot(h.v,h.side)*1.944);
   $("#altitude").textContent=Math.round(h.y*3.28084);
   $("#vspeed").textContent=(h.climb>0?"+":"")+Math.round(h.climb*1.969)*100;
   $("#rotor").textContent=Math.round(h.rpm*100)+" %";
   if(h.call>0){
    $("#airwaves").hidden=false;$("#salute").hidden=true;
    $("#channel").textContent="119.130 MHz   /   MARTIN · FLUGLEITUNG";
    $("#airwaves span").textContent=h.voice
   }
 }else if(!car.drive){
   const choice=closestCar();
   $("#carLabel").textContent=nearbyAircraft()?"Heli besteigen":!choice?"Heli im Shelter":choice.private?"Privatwagen":choice.sweeper?"Pistendienst":"Follow Me"
 }
}
