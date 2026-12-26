"use strict";
// Die geparkte D-IFSB und die fliegende Maschine verwenden dieselben Flächen, Räder und Propeller.
function buildIF(){
 const f=ifsb,i=batches.length,start=solids.length;
 twin(0,0,0,"D-IFSB",0x15344a,0xba873d,true);
 f.body=bindGroup(i,795);
 f.hit=solids.slice(start);
 for(let o of f.hit){o.u=o.x;o.v=o.z;o.lo=o.y0;o.hi=min(3.96,o.y1)}
 f.props=[-1,1].map(s=>rig(()=>prop(-2.016,1.383,2.298*s,3,s*.65,steel),287));
 f.wheels=rig(()=>{
  for(let z of [-2.298,2.298]){
   rod([.528,1.123,z],[.581,.25,z],.076,steel);
   tire(.581,z,.245)
  }
  tire(-3.167,0,.219);rod([-3.19,.233,0],[-3.04,1.135,0],.063,steel)
 },295);
 f.shade=rig(()=>{
  rectangle(0,.035,0,12.24,2.83,0x141821,softSpot);
  rectangle(0,.036,0,3.8,16.69,0x121a23,softSpot);
  rectangle(5.14,.033,0,2.6,6.43,0x1e2331,softSpot);
  for(let z of [-2.298,2.298])rectangle(-.19,.034,z,5.63,1.79,0x192132,softSpot)
 },380);
 f.display=paper(2048,512,()=>{},5);
 f.cabin=rig(()=>{
  const coal=0x1e2528,brim=0x404c50;
  box(0,-.638,-1.078,2.66,.899,.256,coal);
  box(0,-.18,-1.095,2.78,.057,.342,brim);
  box(0,-.191,-.916,2.72,.035,.038,0x111718);
  sign(0,-.465,-.941,2.056,.514,f.display);
  for(let s of [-1,1]){
    rod([s*1.12,-.235,-1.091],[s*.626,.452,-.682],.046,coal,.033,7);
    rod([s*.638,.453,-.68],[s*.59,.49,.33],.047,coal,.069,7);
    box(s*.917,-.518,-.121,.341,.538,1.553,brim);
    box(s*.931,-.258,-.135,.38,.073,1.643,coal)
  }
  rod([-.683,.377,-.714],[.683,.377,-.714],.076,coal,.078,8);
  rod([.437,-.18,-1.206],[.315,.438,-.72],.018,coal,.015,8);
  box(.24,.289,-.77,.16,.058,.094,coal);
  for(let x of [-.23,.54]){
    rod([x,-.615,-.92],[x,-.445,-.554],.04,coal,.029,9);
    for(let d of [-1,1]){
     rod([x,-.422,-.56],[x+d*.139,-.381,-.558],.019,coal,.019,8);
     rod([x+d*.139,-.381,-.558],[x+d*.148,-.288,-.568],.023,brim,.025,8);
     box(x+d*.148,-.264,-.568,.023,.014,.028,verm)
    }
  }
  for(let j=0;j<20;j++)box(j*.047-.453,-.175,-1.026,.028,.019,.092,0x20272a);
  box(-.414,-.13,-1.029,.32,.053,.159,coal);sign(-.414,-.127,-.944,.18,.036,word("D-IFSB","#182125","#ffffff",256,64))
 },15);
 f.parts=[f.body,...f.props,f.wheels,f.cabin,f.shade];
 syncIF()
}
function ifPose(parts,f,spin=0,centerZ=0,wheels=false){
 const a=f.yaw+pi/2,C=cos(a),S=sin(a),A=cos(f.bank),B=sin(f.bank),P=cos(f.pitch),Q=sin(f.pitch),U=cos(spin),V=sin(spin);
 for(let b of parts){
  b.hidden=false;b.cx=f.x;b.cz=f.z;b.rr=11;
  const src=b.original,buf=b.arr;
  for(let i=0;i<buf.length;i+=8){
   let u=src[i],h=src[i+1],v=src[i+2];
   if(spin){
    let k=h-1.383,m=v-centerZ;
    h=1.383+k*U-m*V;v=centerZ+m*U+k*V
   }
   if(wheels){
    u+=(1-f.gear)*(1.13-h)*.68;
    h=1.13+(h-1.13)*f.gear
   }
   const y=(h-1.285)*A+v*B,z=v*A-(h-1.285)*B,x=u*P+y*Q;
   buf[i]=f.x+x*C-z*S;buf[i+1]=f.y+1.285+y*P-u*Q;buf[i+2]=f.z+x*S+z*C
  }
 }
}
function drawIF(eye){
 const f=ifsb;
 if(!f.body)return;
 const inside=f.pilot&&f.inside;
 if(!inside&&hypot(eye.x-f.x,eye.z-f.z)<720){
  ifPose(f.body,f);
  ifPose(f.props[0],f,f.spinL,-2.298);ifPose(f.props[1],f,f.spinR,2.298);
  if(f.gear>.02)ifPose(f.wheels,f,0,0,true);else hideGroup(f.wheels);
  if(f.y<97)moveGroup(f.shade,f.x-.83-f.y*.94,0,f.z+.53+f.y*.35,f.yaw+pi/2);else hideGroup(f.shade)
 }else for(let bits of [f.body,...f.props,f.wheels,f.shade])hideGroup(bits);
 if(inside){
   ifInstruments(f);
   moveGroup(f.cabin,eye.x,eye.eye-.21,eye.z,f.yaw,f.pitch*.32)
 }else hideGroup(f.cabin)
}
function ifView(){
 const f=ifsb,a=f.yaw+f.orbit;
 if(f.inside){
   let [x,z]=place(f.x,f.z,f.yaw,-.37,-1.331);
   return {x,z,eye:f.y+2.146+sin(f.pitch)*1.32,yaw:a,pitch:f.pitch*.32-.186+f.look}
 }
 let d=21.76+f.v*.046,slope=clamp(.238+.068*smooth(0,150,f.y)-f.look,-.112,1.182);
 return {x:f.x-d*cos(slope)*sin(a),z:f.z+d*cos(slope)*cos(a),eye:max(1.218,f.y+2.85+d*sin(slope)),yaw:a,pitch:-slope+.027+f.pitch*.284}
}
function ifLights(lamp,t){
 const f=ifsb;if(!f.pilot||f.inside)return;
 for(let s of [-1,1]){
  let [x,z]=place(f.x,f.z,f.yaw,s*6.53,0);
  lamp(x,f.y+1.63-s*6.53*sin(f.bank),z,s<0?0xff382a:0x42ff9f,1.017,.68+.31*night.lights);
  if(max(0,sin(t*6.85))>.965)lamp(x,f.y+1.69-s*6.53*sin(f.bank),z,0xf5fbff,1.67,1);
 }
 const [x,z]=place(f.x,f.z,f.yaw,0,5.54);
 lamp(x,f.y+4.282-5.54*sin(f.pitch),z,0xff3d1c,1.34,.066+.92*max(0,sin(t*5.61))**8)
}
function ifInstruments(f){
 if(f.lastDisplay&&f.time-f.lastDisplay<.078)return;
 f.lastDisplay=f.time;
 const m=f.display,g=m.source.getContext("2d");
 g.fillStyle="#151d22";g.fillRect(0,0,2048,512);
 const ink=(str,x,y,s=24,col="#e1edeb")=>{
  g.fillStyle=col;g.font="bold "+s+"px monospace";g.textAlign="center";g.fillText(str,x,y)
 };
 const dial=(x,y,n,name,val,unit,col="#faf6e9")=>{
   g.save();g.translate(x,y);
   for(let [r,c] of [[121,"#070b0e"],[115,"#50606a"],[110,"#101a21"]]){g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,2*pi);g.fill()}
   for(let i=0;i<=40;i++){
    let a=pi*(.74+i*.038);g.strokeStyle=i>35?"#f38766":i>11?"#85c4ac":"#c7c8b3";
    g.lineWidth=i%5?2.36:4;g.beginPath();g.moveTo(103*cos(a),103*sin(a));let r=i%5?96:88;g.lineTo(r*cos(a),r*sin(a));g.stroke()
   }
   let a=pi*(.74+1.52*clamp(n,0,1));
   g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.moveTo(37*cos(a),37*sin(a));g.lineTo(99*cos(a),99*sin(a));g.stroke();
   ink(name,0,-36,19,"#a3bcc7");ink(val,0,15,37);ink(unit,0,64,18,"#ffc970");g.restore()
 };
 dial(450,136,f.v/limitIF,"SPEED",Math.round(f.v*3.6),"km/h");
 dial(951,136,f.y/650,"ALT",Math.round(f.y),"m AGL");
 dial(450,393,f.rpm,"ENG 1",Math.round(f.rpm*2480),"RPM");
 dial(951,393,f.rpm,"ENG 2",Math.round(f.rpm*2496),"RPM");
 dial(704,393,.5+f.climb/34,"V / S",f.climb.toFixed(1),"m/s");
 g.save();g.translate(701,133);g.beginPath();g.arc(0,0,113,0,2*pi);g.clip();
 g.fillStyle="#5093be";g.fillRect(-120,-120,240,240);
 g.save();g.rotate(-f.bank);g.translate(0,f.pitch*283);
 g.fillStyle="#855441";g.fillRect(-121,0,242,260);g.fillStyle="white";
 for(let j=-4;j<=4;j++){let w=j===0?241:j%2?34:66;g.fillRect(-w/2,j*27,w,3)}
 g.restore();g.fillStyle="#ffe375";g.fillRect(-75,0,58,8);g.fillRect(18,0,58,8);g.fillRect(-5,-4,10,10);g.restore();
 g.fillStyle="#070d12";g.fillRect(1106,31,423,324);
 g.fillStyle="#153545";g.fillRect(1120,48,395,287);ink("GPS  •  "+f.dest.short,1318,91,29);
 const {aim,distance}=navToIF(f),a=angDiff(aim,f.yaw);
 g.save();g.translate(1316,208);g.rotate(a);g.strokeStyle="#74e9cf";g.lineWidth=7;
 g.beginPath();g.moveTo(0,62);g.lineTo(0,-66);g.lineTo(-19,-38);g.moveTo(0,-66);g.lineTo(19,-38);g.stroke();g.restore();
 ink(distance<1000?Math.round(distance)+" M":(distance/1000).toFixed(1).replace(".",",")+" KM",1318,315,29);
 ink("D-IFSB",1309,408,32,"#ffdf84");ink(f.gear>.97?"GEAR  •  DOWN":"GEAR  •  UP",1309,461,25,"#81e0a7");
 for(let j of [161,1710]){dial(j,135,f.power,"PWR",Math.round(f.power*100),"%");dial(j,394,((f.yaw+2*pi)%(2*pi))/2/pi,"HDG",bearingIF(f.yaw),"DEG")}
 m.changed=true;m.mip=null
}
let pistonAudio=null;
function ifSound(f){
 if(typeof ac==="undefined"||!ac||!master||!noise||(!pistonAudio&&!f.pilot))return;
 if(!pistonAudio){
  const bus=ac.createGain(),comp=ac.createDynamicsCompressor();
  comp.threshold.value=-11;comp.knee.value=9;comp.ratio.value=5;comp.attack.value=.008;comp.release.value=.165;
  bus.gain.value=0;bus.connect(comp);comp.connect(master);
  const motors=[];
  for(let side of [-1,1]){
   const filter=ac.createBiquadFilter(),pan=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();
   if(pan.pan)pan.pan.value=side*.51;
   filter.type="lowpass";filter.Q.value=1.38;
   filter.connect(pan);pan.connect(bus);
   const tones=[];
   for(let [k,amount] of [[1,.131],[1.5,.087],[3,.246],[6,.132],[9,.048]]){
     const osc=ac.createOscillator(),gain=ac.createGain();
     osc.type=k===3?"sawtooth":k===1.5?"triangle":"sine";gain.gain.value=amount;
     osc.connect(gain);gain.connect(filter);osc.start();tones.push({osc,k})
   }
   let propWash=ac.createBufferSource(),air=ac.createBiquadFilter(),level=ac.createGain();
   propWash.loop=true;propWash.buffer=noise;air.type="bandpass";air.Q.value=.49;level.gain.value=.056;
   propWash.connect(air);air.connect(level);level.connect(pan);propWash.start(0,side===1?.7:.11);
   motors.push({tones,air,filter,level,side})
  }
  pistonAudio={bus,motors,muted:false}
 }
 if(!f.rpm&&pistonAudio.muted)return;
 pistonAudio.muted=!f.rpm;
 const t=ac.currentTime;
 for(let {tones,side,air,level,filter} of pistonAudio.motors){
  const hz=max(12,(41.46+.138*side+sin(2.94*t+side)*.034)*f.rpm);
  for(let {osc,k} of tones)osc.frequency.setTargetAtTime(hz*k,t,.046);
  filter.frequency.setTargetAtTime((f.inside?324:474)+f.power*(f.inside?469:1120),t,.085);
  air.frequency.setTargetAtTime(190+f.rpm*678,t,.094);
  level.gain.setTargetAtTime(.052+f.power*.116+f.v*.00079,t,.093)
 }
 const intensity=typeof document==="undefined"?1:+($("#engineIF")?.value??1);
 pistonAudio.bus.gain.setTargetAtTime(f.rpm*(.73+.71*f.power)*(f.inside?.808:1)*intensity,t,.094)
}
