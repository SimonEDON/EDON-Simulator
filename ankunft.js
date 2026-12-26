"use strict";
// Die Punkte der Rollstrecke stammen vom selben Linienzug wie die Bodenmarkierung.
const origins=[["Strausberg","knapp 20 Minuten","Wir sind in Strausberg gestartet und haben die Seen am Rand der Märkischen Schweiz gesehen."],["Schönhagen","etwa 40 Minuten","Hinter den Seen südlich von Berlin wurde die Sicht richtig gut. Kurz vor dem Oderbruch war schon der Solarpark zu sehen."],["Kyritz","gut eine Stunde","Die Seen bei Neuruppin waren mein Lieblingsabschnitt. Die letzte Strecke führte uns über die Felder der Schorfheide."]];
const flight={active:false,view:false,stage:"",rate:1,t:0,runway:"26",origin:0,pieces:[],solids:[],spin:0,radio:"",radioLeft:0};
function buildVisitor(){
 const f=flight,first=batches.length,start=solids.length;
 highWing(0,0,0,"D-EMAR",0x9d2936,0xff9632,true);
 f.airframe=bindGroup(first,3300);
 f.solids=solids.splice(start);
 for(let o of f.solids){o.u=o.x;o.v=o.z}
 f.rotor=rig(()=>prop(-2.79,1.29,0,2,.88,steel),465);
 f.door=rig(()=>{
  box(-.085,1.181,.582,.747,.526,.027,0xe7e9e9);
  box(-.085,1.222,.602,.74,.112,.024,0x972332);
  box(-.085,1.641,.563,.734,.379,.029,0x334557);
  for(let x of [-.453,.273])box(x,1.417,.579,.027,.917,.029,steel);
  box(.131,1.376,.606,.112,.028,.021,ink)
 },205);
 f.shadow=rig(()=>{
  rectangle(0,.034,0,12,2.52,0x0d1522,softSpot);
  rectangle(0,.036,0,2.55,14.61,0x0b1621,softSpot);
  for(let s of [-1,1])rectangle(.44,.033,s*1.21,.921,.68,0x13181f,softSpot)
 },380);
 f.pieces=[f.airframe,f.rotor,f.door,f.shadow]
}
// Neue Abstellposition gegenüber dem Tower. Verzweigung am Westkopf von Alpha.
function branchIndex(){
 let i=taxi.length-1;
 while(i>0&&taxi[i][1]<43)i--;
 return i
}
function turnout(stand){
 let [x,z]=taxi[branchIndex()],v=towerSite.z+stand,path=[[x,z]];
 arc(path,[x,z],[x+(v-z)*.53,v],cabPoint(-30,stand),20);
 path.push(cabPoint(-15,stand));return path
}
function routePlan(rwy,stand){
 const segments=[];let duration=0;
 function add(label,path,v0,v1,y=0){
  let distances=[0],dist=0;
  for(let i=1;i<path.length;i++){
    dist+=hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);distances.push(dist)
  }
  let dt=2*dist/(v0+v1);
  segments.push({label,path,distances,dist,v0,v1,dt,y,at:duration});duration+=dt
 }
 const west=rwy==="26",s=west?1:-1;
 add("Endanflug",[[1800*s,0],[870*s,0]],42,32,49);
 if(west)add("Ausrollen",[[870,0],[-1079,0]],32,7.9);
 else{
   add("Ausrollen",[[-870,0],[46,0]],32,7);
   let turn=[[46,0]];for(let i=1;i<=38;i++){let a=pi*i/38;turn.push([46+9*sin(a),9-9*cos(a)])}
   arc(turn,turn.at(-1),[-11,18],[-70,9]);
   arc(turn,turn.at(-1),[-129,0],[-190,0]);
   add("Wenden",turn,7,7);
   add("Zurückrollen",[[-190,0],[-1079,0]],7,9)
 }
 const taxiPath=taxi.slice(branchIndex()).reverse();
 add("Rollweg A",taxiPath,west?7.9:9,7.22);
 let approach=turnout(stand);
 add("Vorfeld",approach.slice(0,-1),7.22,3.7);
 add("Einparken",approach.slice(-2),3.7,0);
 return {segments,duration}
}
function groundAt(seg,d){
 d=clamp(d,0,seg.dist);
 let i=1;while(i<seg.path.length-1&&d>seg.distances[i])i++;
 let k=(d-seg.distances[i-1])/max(.001,seg.distances[i]-seg.distances[i-1]);
 return seg.path[i].map((v,n)=>lerp(seg.path[i-1][n],v,k))
}
function arrivalAt(plan,t){
 const g=plan.segments.find(g=>t<g.at+g.dt)||plan.segments.at(-1);
 const r=clamp((t-g.at)/g.dt,0,1),v=lerp(g.v0,g.v1,r),d=g.dt*r*(g.v0+v)*.5;
 const [x,z]=groundAt(g,d),before=groundAt(g,d-2.1),after=groundAt(g,d+2.1);
 const a=Math.atan2(before[1]-after[1],before[0]-after[0]);
 const h=1-r,y=g.y*(h>.14?(h-.07)/.93:h*h/(.28*.93));
 const pitch=g.y?.042*smooth(.8,.991,r):g.label==="Ausrollen"?.042*max(0,1-r*16):0;
 let more=t-plan.duration;
 let stage=more>=9?"Angekommen":more>=0?"Ausstieg":g.label;
 return {x,z,y,a,pitch,v,stage,more}
}
function parkedHull(on){
 let f=flight;
 if(f.parked===on)return;
 f.parked=on;
 for(let o of f.solids){
   if(on){
    [o.x,o.z]=place(f.x,f.z,f.a,o.u,o.v);o.c=cos(f.a);o.s=sin(f.a);
    solids.push(o)
   }else{let i=solids.indexOf(o);if(i>=0)solids.splice(i,1)}
 }
}
function clearArrival(){
 const f=flight;
 f.active=false;f.view=false;f.stage="";f.radioLeft=0;f.rate=1;
 visitor.visible=false;visitor.moving=false;
 for(let p of f.pieces)hideGroup(p);
 parkedHull(false)
}
function scheduleArrival(runway,origin,delay,track=true){
 clearArrival();
 clearRunwayParking();
 const stand=[-6,-19,-31].find(v=>{
  const [x,z]=cabPoint(-15,v);return [privat,followMe,heli,ifsb].every(p=>distTo(x,z,p)>8)
 })??-6;
 Object.assign(flight,{active:true,runway,origin,stand,plan:routePlan(runway,stand),t:-delay,stage:"Geplant",rate:1,
   track,view:false,spin:0,radio:"",stowed:false,dismissed:false,more:-1});
 visitor.walk=0;
 advanceArrival(0)
}
function advanceArrival(dt){
 const f=flight;
 if(!f.active)return;
 f.radioLeft=max(0,f.radioLeft-dt);
 const rate=f.more>=0&&f.t>=0?1:f.rate;
 let prev=f.stage,oldT=f.t;
 f.t=min(f.plan.duration+10,f.t+dt*rate);
 if(f.t<0){f.more=-1;return}
 if(oldT<0)f.t=0;
 if(oldT<f.plan.duration&&f.t>f.plan.duration)f.t=f.plan.duration;
 Object.assign(f,arrivalAt(f.plan,f.t));
 if(f.more>=0)f.rate=1;
 if(prev!==f.stage){
   if(f.stage==="Endanflug")f.view=f.track&&!ifsb.pilot&&!car.drive&&!heli.pilot&&!heli.towing;
   if(f.stage==="Ausrollen")f.radioLeft=0;
   if(f.stage==="Angekommen")f.view=false;
   announce(f.stage)
 }
 f.spin+=dt*(f.more<0?27:27*max(0,1-f.more/1.53)**2);
 if(f.more>=0)parkedHull(true);
 visitor.visible=f.more>2.42;
 if(visitor.visible){
  let q=clamp((f.more-2.42)/1.9,0,1),k=clamp((f.more-4.32)/4.58,0,1);
  let u=-14.53+7.86*k,v=f.stand-.61-1.921*q+(-5-f.stand+2.531)*k;
  [visitor.x,visitor.z]=cabPoint(u,v);
  visitor.moving=k<1;visitor.walk=q*2.39+k*8.46;
  visitor.a=lerp(0,Math.atan2(7.86,f.stand+2.469),smooth(.8,1,q));
  visitor.y=.416*(1-smooth(0,.382,q));
  if(!visitor.moving){
   visitor.a=pointAt(visitor.x,visitor.z,player.x,player.z);
   if(f.stage==="Angekommen"&&prev!==f.stage)visitor.wave=2.82
  }
 }
}
function animatedPlane(eye){
 const f=flight;
 if(!f.active||f.t<0)return;
 const {x,y,z,a,more,pitch}=f;
 let d=hypot(eye.x-x,eye.z-z);
 if(f.stowed&&f.stage==="Angekommen")return;
 moveGroup(f.airframe,x,y,z,a,-pitch,2,.44,0,0);
 if(d<455||more>=0){
  moveGroup(f.rotor,x,y+3.23*pitch,z,a,f.spin,0,0,1.29,0);
  let open=smooth(1.48,2.72,more)*(1-smooth(7.7,8.96,more));
  moveGroup(f.door,x,y,z,a,open*1.33,1,-.465,0,.573)
 }else{hideGroup(f.rotor);hideGroup(f.door)}
 if(y<16)moveGroup(f.shadow,x-y*.79,0,z+y*.22,a);else hideGroup(f.shadow);
 if(f.stage==="Angekommen")f.stowed=true
}
function trackCamera(){
 const f=flight,{x,z,y,a}=f;
 let dx=6.9,dz=13.87,h=4.72,ty=1.006;
 if(f.stage==="Endanflug"){dx=10;dz=14.85;h=4.27;ty=.998}
 if(f.stage==="Ausrollen"){dx=-6.93;dz=13.41;h=2.12}
 if(["Vorfeld","Einparken"].includes(f.stage)){dx=9.83;dz=-10.89;h=4.71}
 if(f.more>=0){dx=-5.773;dz=7.1;h=2.38;ty=1.237}
 let [u,v]=place(x,z,a,dx,dz),X=x,Z=z;
 if(f.more>2.42&&visitor.visible){
   let k=smooth(2.42,5.55,f.more);
   X=lerp(x,visitor.x,k);Z=lerp(z,visitor.z,k);
   [u,v]=cabPoint(lerp(-9.21,-10.51,k),lerp(f.stand-7.06,-.746,k));h=lerp(h,1.817,k)
 }
 return {x:u,z:v,eye:y+h,yaw:pointAt(u,v,X,Z),pitch:Math.atan2(ty-h,hypot(X-u,Z-v))}
}

// Der simulierte Funk ist auch als Text verfügbar.
let aircraftNoise=null,spoken=null;
function hiss(when,duration,level){
 if(!ac||!noise||!master)return;
 const s=ac.createBufferSource(),bp=ac.createBiquadFilter(),g=ac.createGain();
 s.buffer=noise;bp.type="bandpass";bp.frequency.value=1660;bp.Q.value=.49;
 g.gain.value=level;s.connect(bp).connect(g).connect(master);
 s.start(when);s.stop(when+duration)
}
function quietRadio(){
 if(spoken&&window.speechSynthesis){window.speechSynthesis.cancel();spoken=null}
}
function announce(stage){
 const f=flight,from=origins[f.origin][0],r=f.runway==="26"?"zwei sechs":"null acht";
 let phrase={
   "Endanflug":"Neuhardenberg Radio, Delta Echo Mike Alfa Romeo, aus "+from+", im Endanflug auf die Piste "+r+" zur Landung.",
   "Rollweg A":"Delta Mike Romeo, Piste verlassen. Rolle über Alpha zum Vorfeld.",
   "Einparken":"Delta Mike Romeo, am Tower angekommen. Vielen Dank und bis gleich!",
   "Angekommen":"Felix wartet vor dem Tower."
 }[stage];
 if(!phrase)return;
 f.radio=phrase;f.radioLeft=stage==="Endanflug"?9:5.7;
 if(stage==="Angekommen"||heli.call>0)return;
 speakRadio(phrase)
}
function speakRadio(phrase){
 stopConversation();
 quietRadio();
 if(ac){hiss(ac.currentTime,.154,.287);hiss(ac.currentTime+.147,2.13,.027)}
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance||+vol.value===0)return;
 try{
  let u=new SpeechSynthesisUtterance(phrase);
  u.lang="de-DE";u.rate=1.09;u.pitch=.928;u.volume=min(1,+vol.value*1.52);
  let de=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith("de"));
  if(de.length)u.voice=de.find(v=>v.localService)||de[0];
  u.onend=()=>{if(spoken===u){spoken=null;if(ac)hiss(ac.currentTime,.123,.23)}};
  u.onerror=()=>{if(spoken===u)spoken=null};
  spoken=u;window.speechSynthesis.speak(u)
 }catch{}
}
function propSound(eye){
 if(!ac||!master)return;
 const f=flight,t=ac.currentTime;
 let live=f.active&&f.t>=0&&f.more<1.6;
 if(!live&&!aircraftNoise)return;
 if(!aircraftNoise){
  let g=ac.createGain(),low=ac.createBiquadFilter(),osc=[];
  g.gain.value=0;low.type="lowpass";low.frequency.value=395;
  low.connect(g).connect(master);
  for(let n of [1,2.014,3.012]){
    const s=ac.createOscillator(),v=ac.createGain();
    s.type=n===1?"sawtooth":"triangle";v.gain.value=.51/n;
    s.connect(v).connect(low);s.start();osc.push([s,n])
  }
  aircraftNoise={osc,g}
 }
 if(!live&&aircraftNoise.quiet)return;
 const power=live?max(0,1-max(0,f.more)/1.6)*min(1,38/max(1,hypot(f.x-eye.x,f.z-eye.z,f.y-eye.eye))):0;
 aircraftNoise.g.gain.setTargetAtTime(power*(.098+.0027*(f.v||0)),t,.112);aircraftNoise.quiet=!live;
 if(live)for(const [o,n] of aircraftNoise.osc)o.frequency.setTargetAtTime(n*(41+f.v*1.083)*max(.23,1-max(f.more,0)/1.6),t,.18)
}
