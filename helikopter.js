"use strict";
// Zweimotoriger, ziviler Mehrzweckhubschrauber. Im Modell zeigt die Nase nach -Z.
const heli={x:home.x,y:0,z:home.z+1,yaw:pi,bank:0,pitch:0,v:0,side:0,climb:0,turn:0,
 pilot:false,inside:false,stored:true,towing:0,progress:0,rpm:0,spin:0,orbit:0,look:0,
 auto:false,greeted:false,call:0,voice:"",liftTouch:0,lookTimer:0,airtime:0,parts:[],hit:[],margin:0};
function buildHeli(){
 const h=heli,orange=0xf55c1d,deep=0x14344b,coal=0x18202b,trim=0x293d48,milk=0xf7f6ec,gold=0xffc13e;
 const shiny=tex(white.source,5);
 const mark=word("D-HEDN",null,"#16344c",512,128,900);
 const homeName=word("NEUHARDENBERG",null,"#ffffff",1024,128,800);
 const decal=word("07",null,"#ffffff",256,256,900);
 function part(type,fn,dist=1570){
  let pieces=rig(fn,dist);
  for(let b of pieces){b.rr=max(17,b.rr);b.rotorPart=type;h.parts.push(b)}
 }
 part("hull",()=>{
  // Geschwungener Rumpf aus Querschnitten mit separaten Scheiben und Lackstreifen.
  const rings=[
   [-5.71,1.569,.263,.213],[-5.55,1.562,.65,.495],[-5.117,1.71,1.013,.84],
   [-4.367,1.907,1.318,1.177],[-3.29,1.989,1.486,1.353],[-2.103,2.025,1.541,1.413],
   [.377,2.014,1.55,1.415],[1.942,2.053,1.474,1.334],[3.031,2.267,1.242,1.094],
   [3.881,2.444,.855,.784],[4.973,2.629,.518,.503]
  ];
  function point(i,t){
   let [z,y,w,r]=rings[i],c=cos(t*pi/12),s=sin(t*pi/12);
   return [w*Math.sign(s)*abs(s)**.696,y+r*Math.sign(c)*abs(c)**.773,z,light(s,c,i<4?-.5:.03)]
  }
  for(let i=0;i<rings.length-1;i++)for(let j=-12;j<12;j++){
   let k=abs(j+.5);
   let col=k>9?deep:k>7?orange:k>6?deep:k<2&&i>3?orange:milk;
   if(i<2)col=k<6?deep:orange;
   if(i>=2&&i<5&&k<6)col=coal;
   if(i===2&&k<3||i===3&&k<5||i===4&&k>=2&&k<6)col=deep;
   if(i>=2&&i<=3&&k<5){
    const g=(i,j)=>{let [x,y,z]=point(i,j);return [x,y,z]};
    quad(g(i+1,j),g(i+1,j+1),g(i,j+1),g(i,j),0xc9e1eb,canopy,.096,.414,.02+.096*(j+5),.065+.414*(3-i));
    if(i===2)rod(g(i,j),g(i,j+1),.044,coal,.048,6);
    if(i===3)rod(g(i+1,j),g(i+1,j+1),.047,coal,.044,6);
    if([0,-3,3,-5].includes(j))rod(g(i,j),g(i+1,j),.047,coal,.052,6);
    if(j===4)rod(g(i,5),g(i+1,5),.048,coal,.049,6)
   }else quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),col);
   if(!i)quad(point(i,j),point(i,j+1),[0,1.569,-5.71],null,deep)
  }
  for(let s of [-1,1]){
   const p=(u,y,v)=>[u*s,y,v];
   rod(p(.149,2.569,-5.156),p(.816,2.659,-4.711),.022,coal);
   rod(p(.792,2.517,-4.875),p(.849,2.901,-4.341),.026,coal);

   for(let [a,b] of [[-3.526,-2.14],[-1.956,-.737],[-.586,.652],[.811,1.916],[2.09,2.683]]){
    const W=v=>1.587-max(0,v-1.42)*.164-max(0,-v-2.7)*.055;
    const r=(v,y,of=0)=>p(W(v)-.144*(y-2.02)**2+of,y,v);
    let pts=[r(a+.166,2.927),r(b-.05,2.908),r(b,1.984),r(a,1.971)];
    quad(...pts,0x9db4ca,canopy,.473,.79,(a+3.8)*.04,.08);
    for(let i=0;i<4;i++)rod(pts[i],pts[(i+1)%4],.042,coal,.041,6);
    rod(r(a,.994,.081),r(a,1.96,.008),.013,trim,.014,5);
    if(b<2)box(s*1.557,1.744,b-.221,.045,.055,.269,steel)
   }
   rod(p(1.57,1.438,-2.013),p(1.57,1.438,1.921),.029,milk);
   rod(p(1.658,.809,-3.322),p(1.658,.809,1.244),.064,steel);
   for(let v of [-3.046,-1.43,1.115])rod(p(1.68,.814,v),p(.927,.817,v),.041,steel);
   box(s*1.562,1.274,-.801,.061,.434,3.326,orange);
   sign(s*1.598,1.283,-.811,2.858,.343,homeName,-s*pi/2);
   oval(s*1.354,1.115,1.893,.574,.427,1.453,orange,13);
   oval(s*1.438,1.011,1.915,.521,.317,1.375,deep,13);
   box(1.839*s,1.251,1.679,.104,.133,.461,s===1?0x48ffa2:0xff2821,0,shiny);
   // Turbinengondel mit Ansauggitter, Verkleidung und Auslass
   oval(.693*s,3.373,.285,.708,.605,2.56,orange,14);
   rod(p(.747,3.502,-1.884),p(.752,3.459,-1.084),.374,deep,.552,16);
   rod(p(.747,3.502,-1.903),p(.747,3.502,-1.924),.312,coal,.298,16);
   for(let j=-2;j<=2;j++)box(.752*s,3.517+j*.089,-1.936,.482,.017,.024,0x8a9ca5);
   rod(p(.825,3.505,1.193),p(.903,3.678,2.731),.442,0x68767e,.383,14);
   rod(p(.903,3.678,2.729),p(.917,3.692,2.788),.327,0x1d2123,.321,14);
   for(let i=0;i<7;i++)rod(p(1.378,3.433,-.764+i*.174),p(1.31,3.682,-.642+i*.174),.026,coal,.029,5)
  }
  // Bugfahrwerk, Hauptfahrwerke, Suchscheinwerfer
  for(let [u,v] of [[-1.518,1.854],[1.518,1.854],[0,-3.897]]){
   let r=u?.374:.299,s=u<0?-1:1;
   rod([u,1.168,v],[u,r,v],.082,steel,.062);
   rod([u*.717,1.002,v-.61],[u,r+.106,v],.043,trim);
   for(let j of [-1,1]){
    let at=n=>[u+n*j,r,v];
    rod(at(.041),at(.218),r,0x171c22,r,16);
    rod(at(.214),at(.23),r*.61,grey,r*.61,14);
    rod(at(.228),at(.263),r*.367,ink,r*.329,10)
   }
  }
  oval(0,1.009,-4.982,.389,.297,.353,trim);
  rod([0,1.038,-5.119],[0,1.038,-5.312],.181,steel,.18,12);
  box(0,1.058,-5.316,.257,.185,.021,0xfff1cc,0,shiny);
  rod([0,2.59,3.028],[0,3.269,10.581],.804,milk,.283,18);
  rod([0,3.225,9.685],[0,3.269,10.62],.332,orange,.291,18);
  // Großes Seitenleitwerk und Höhenflosse
  for(let s of [-1,1]){
   let p=(x,y,v)=>[x*s,y,v];
   const fin=[p(.137,5.51,10.511),p(.137,5.484,11.31),p(.193,2.252,10.437),p(.19,2.513,9.34)];
   quad(...fin,orange);
   quad(fin[0],fin[3],[-.19*s,2.513,9.34],[-.137*s,5.51,10.511],deep);
   quad(p(.149,5.18,10.415),p(.149,5.153,11.211),p(.179,4.78,11.119),p(.179,4.806,10.284),milk);
   rod(p(.03,2.457,9.693),p(.032,1.635,10.6),.046,trim);
   sign(s*.635,2.972,6.747,2.778,.612,mark,-s*pi/2);
   sign(s*.211,4.193,10.409,.635,.675,decal,-s*pi/2);
   box(s*1.158,3.216,8.08,2.367,.135,.79,deep,s*.102);
   box(s*2.345,3.288,8.192,.081,.423,.872,orange,s*.102)
  }
  box(0,5.472,10.918,.286,.11,.804,orange);
  box(0,5.589,10.923,.194,.151,.242,0xff3626,0,shiny);
  rod([-.311,4.166,10.426],[.408,4.166,10.426],.188,steel,.18,14);
  rod([0,3.373,0],[0,4.196,0],.832,deep,.393,16);
  rod([0,4.08,0],[0,4.894,0],.15,steel,.147,16);
  for(let a=0;a<6;a++)rod([.418*cos(a),4.161,.418*sin(a)],[.284*cos(a),4.702,.284*sin(a)],.027,trim)
 });
 part("main",()=>{
  rod([0,4.685,0],[0,4.977,0],.542,0x485763,.409,14);
  oval(0,4.986,0,.637,.133,.637,0xe3e3da,14);
  for(let j=0;j<5;j++){
   let a=pi*.4*j;
   const pt=(u,v,y)=>[cos(a)*u-sin(a)*v,y,sin(a)*u+cos(a)*v];
   rod(pt(.273,0,4.81),pt(1.275,0,4.824),.132,steel,.091);
   function blade(u,v,w,d,r,t,col){
    let A=pt(u,r-w,4.864),B=pt(v,t-d,4.864),C=pt(v,t+d,4.783),D=pt(u,r+w,4.783);
    quad(A,B,C,D,col);
    quad(A,B,[B[0],B[1]-.046,B[2]],[A[0],A[1]-.046,A[2]],trim)
   }
   blade(1.021,1.732,.143,.286,0,0,trim);
   blade(1.732,7.236,.286,.232,0,.033,coal);
   blade(7.236,7.543,.232,.228,.033,.039,milk);
   blade(7.543,7.853,.228,.21,.039,.096,coal);
   blade(7.853,8.283,.21,.172,.096,.279,gold)
  }
 });
 part("tail",()=>{
  for(let k=0;k<4;k++){
   let a=pi*k*.5;
   let pt=(u,v)=>[.432,4.166+u*cos(a)-v*sin(a),10.426+u*sin(a)+v*cos(a)];
   for(let [u,v,c] of [[.06,1.143,coal],[1.143,1.354,markWhite],[1.354,1.501,verm]])quad(pt(u,-.108),pt(v,-.105),pt(v,.147),pt(u,.144),c);
  }
  rod([.425,4.166,10.426],[.567,4.166,10.426],.167,steel,.104,10)
 },730);
 const blur=paper(256,256,(g,w,H)=>{
  for(let i=12;i<128;i++){g.strokeStyle="rgba(79,98,121,"+(.08+.17*(i%4===0)) +")";g.beginPath();g.arc(128,128,i,0,2*pi);g.stroke()}
 },2);
 part("disc",()=>rectangle(0,4.845,0,16.56,16.56,0xffffff,blur),610);
 part("shade",()=>{
   rectangle(0,.044,-.736,7.24,14.31,0x061124,softSpot);
   rectangle(0,.045,5.258,2.952,11.861,0x0d1523,softSpot);
   for(let s of [-1,1])rectangle(s*1.515,.045,1.839,1.33,1.541,0x061121,softSpot)
 },380);
 const dial=paper(512,256,(g,w,H)=>{
   g.fillStyle="#101e29";g.fillRect(0,0,w,H);
   for(let i=0;i<2;i++){
    let x=126+i*260;
    g.save();g.translate(x,128);g.beginPath();g.arc(0,0,98,0,2*pi);g.clip();
    g.fillStyle=i?"#243c48":"#31659a";g.fillRect(-120,-120,240,240);
    if(!i){g.fillStyle="#9f6946";g.fillRect(-120,0,240,120)}
    g.fillStyle="#ebf7ff";g.fillRect(-100,-1,200,2);
    for(let j=-3;j<=3;j++)g.fillRect(-23,19*j,46,2);
    for(let j=0;j<36;j++){g.fillRect(-1,-93,2,j%3?7:13);g.rotate(pi/18)}
    g.fillStyle="#ffd458";g.fillRect(-51,-4,102,7);g.fillRect(-2,-24,4,43);g.restore()
   }
 },5);
 part("cab",()=>{
  box(0,1.589,-4.217,2.224,.663,.514,coal);
  box(0,1.931,-4.26,2.308,.061,.622,trim);
  for(let s of [-1,1]){
   sign(s*.528,1.723,-3.947,.821,.424,dial);
   rod([s*1.204,1.498,-4.282],[s*.981,3.156,-3.538],.072,coal);
   rod([s*1.326,1.316,-3.273],[s*1.331,3.021,-2.887],.052,coal);
   rod([0,3.166,-3.521],[s*1.075,3.039,-3.519],.082,trim);
   for(let i=0;i<5;i++)box(s*(.19+i*.134),1.46,-3.935,.075,.061,.044,i===2?orange:steel)
  }
  rod([0,1.756,-4.522],[0,3.172,-3.517],.053,coal);
  box(0,1.508,-3.682,.244,.347,.917,ink)
 },55);
 h.hit=[fixed(h.x,h.z,3.62,8.44,3.992),fixed(h.x,h.z,1.94,1.76,2.43),fixed(h.x,h.z,1.06,6.8,5.32,1.822)];
 // Bodenrangiergerät und eigene Spielfigur nur beim Schieben einblenden.
 h.operator=person("Pilot","Privatpilot","self",[h.x-2.24,h.z-2.91],pi,0x143550,0,{cap:navy,headset:true,vest:0xffc526,roaming:true,push:true});
 folk.pop();
 h.dolly=rig(()=>{
   box(0,.179,0,.65,.176,1.281,0xdd8a16);
   box(0,.294,.082,.578,.085,.751,ink);
   box(.279,.197,.046,.563,.073,.189,steel);
   box(0,.474,-.232,.482,.44,.53,paintYellow);
   for(let s of [-1,1]){
    rod([s*.214,.327,-.231],[s*.202,1.238,-.562],.041,steel);
    for(let v of [-.443,.392])rod([s*.284,.164,v],[s*.391,.164,v],.163,rubber,.163,12)
   }
   rod([-.366,1.238,-.562],[.366,1.238,-.562],.043,rubber)
 },112);
 syncHeliHits()
}
function operatorPose(t,eye){
 let h=heli,e=h.operator;
 if(!e)return;
 if(!h.towing){
  if(e.drawn){for(let g of e.parts)hideGroup(g);hideGroup(h.dolly);e.drawn=false}
  return
 }
 const [x,z]=place(h.x,h.z,h.yaw,2.233,2.924);
 Object.assign(e,{x,z,a:h.yaw,walk:(h.z-home.z)*.76,moving:true});
 const [u,v]=place(h.x,h.z,h.yaw,2.233,1.854);
 moveGroup(h.dolly,u,0,v,h.yaw-pi);pose(e,t,eye)
}
function syncHeliHits(){
 const h=heli;
 let i=0;
 for(let [v,lo,hi] of [[-.432,0,3.992],[-4.812,.703,2.436],[7.54,1.822,5.52]]){
  const [x,z]=place(h.x,h.z,h.yaw,0,v);
  Object.assign(h.hit[i++],{x,z,c:cos(h.yaw),s:sin(h.yaw),y0:h.y+lo,y1:h.y+hi})
 }
}
function syncHeliMesh(){
 const h=heli,C=cos(h.yaw),S=sin(h.yaw),P=cos(h.pitch),Q=sin(h.pitch),A=cos(h.bank),D=sin(h.bank);
 for(let b of h.parts){
  const type=b.rotorPart,seat=h.pilot&&h.inside;
  b.hidden=type==="cab"?!seat:type==="shade"?h.y>92:type==="disc"?h.rpm<.55||seat:seat;
  if(b.hidden)continue;
  const shadow=type==="shade",main=type==="main",tail=type==="tail";
  const x=h.x-(shadow?h.y*.31:0),z=h.z+(shadow?h.y*.19:0);
  b.cx=x;b.cz=z;
  const src=b.original,a=b.arr,r=tail?-h.spin*4.235:h.spin,c=cos(r),s=sin(r);
  for(let i=0;i<a.length;i+=8){
   let u=src[i],v=src[i+2],y=src[i+1];
   if(main){let m=u;u=u*c-v*s;v=m*s+v*c}
   if(tail){let m=y-4.166,n=v-10.426;y=4.166+m*c-n*s;v=10.426+m*s+n*c}
   if(!shadow){
    let l=u*A-(y-2)*D,Y=(y-2)*A+u*D;
    y=2+h.y+Y*P-v*Q;v=Y*Q+v*P;u=l
   }
   a[i]=x+u*C-v*S;a[i+1]=y;a[i+2]=z+u*S+v*C
  }
 }
}

const toHeli=()=>distTo(heli.x,heli.z);
const onPad=()=>distTo(home.x,home.pad,heli)<1.76&&heli.y<.003;
const angDiff=(a,b)=>Math.atan2(sin(a-b),cos(a-b));
const atShelter=()=>toDoor()<38&&!inCab&&!flight.view;
const canPush=()=>!car.drive&&!heli.pilot&&!heli.towing&&estate.access&&estate.open&&estate.door===1&&atShelter()&&(heli.stored||onPad());
function towHeli(){
 const h=heli;
 if(!canPush())return;
 if([privat,followMe].some(p=>abs(p.x-home.x)<6.31&&p.z>=home.z-11&&p.z<home.pad+8)){
  show("Stell das Auto links neben den gelben Rollstreifen.");return
 }
 if(h.rpm>.01){show("Warte, bis die Rotoren stillstehen.");return}
 h.towing=h.stored?1:-1;h.progress=0;
 h.fromX=h.x;h.fromZ=h.z;h.fromYaw=h.yaw;
 resetInput();towStep(0);beep(490,.108)
}
function towStep(dt){
 const h=heli,t=clamp(h.progress+dt/8.35,0,1);
 h.progress=t;
 let f=lerp(t,smooth(0,1,t),.678);
 h.z=lerp(h.fromZ,h.towing>0?home.pad:home.z+1,f);
 h.x=lerp(h.fromX,home.x,f);h.yaw=h.fromYaw+angDiff(pi,h.fromYaw)*smooth(0,.27,t);
 // Die Spielfigur bewegt sich beim Schieben am seitlichen Griff mit.
 Object.assign(player,{x:h.x-2.338,z:h.z-1.6,y:0,eye:1.715,yaw:pointAt(h.x-2.338,h.z-1.6,h.x,h.z),pitch:.096,grounded:true,vy:0});
 if(t===1){
  h.stored=h.towing<0;h.towing=0;h.yaw=pi;h.progress=0;
  Object.assign(player,{x:h.x-5.62,z:h.z+6.84,yaw:pointAt(h.x-5.62,h.z+6.84,h.x,h.z),pitch:.063});
  if(h.stored){
   Object.assign(player,{x:home.x-7,z:home.z+26,yaw:.366,pitch:.106});
   constrain(player,0)
  }
  resetInput();beep(880,.092)
 }
 syncHeliHits()
}
function mountHeli(){
 const h=heli;
 if(h.towing||car.drive||flight.view||inCab||!estate.access)return;
 if(h.pilot){
  if(h.y>.001||h.auto||h.climb>.05||h.lift){show("Vor dem Aussteigen landen · Shift sinkt, L bringt dich zurück.");return}
  Object.assign(h,{pilot:false,inside:false,auto:false,liftTouch:0,v:0,side:0,climb:0,turn:0,bank:0,pitch:0,lift:false});
  let [x,z]=place(h.x,h.z,h.yaw,5.63,-6.84);
  Object.assign(player,{x,z,y:0,vy:0,eye:1.715,yaw:pointAt(x,z,h.x,h.z),pitch:.069,grounded:true});
  constrain(player,0);resetInput();return
 }
 if(h.stored||toHeli()>10.5)return;
 Object.assign(h,{pilot:true,orbit:.643,look:0,lookTimer:2,inside:false,lift:false});
 resetInput();syncPilot()
}
function syncPilot(){
 const h=heli;
 Object.assign(player,{x:h.x,z:h.z,y:h.y,eye:h.y+2.35,yaw:h.yaw,pitch:h.pitch,grounded:h.y<.001,vy:0})
}
function heliView(){
 let h=heli;
 if(h.towing){
  let k=smooth(home.z+1,home.pad,h.z);
  let x=h.x-9.752-3.04*k,z=h.z+11.21+1.655*k;
  return {x,z,eye:3.23+2.59*k,pitch:-.064-.147*k,yaw:pointAt(x,z,h.x,h.z+.19)}
 }
 const a=h.yaw+h.orbit;
 if(h.inside){
   const [x,z]=place(h.x,h.z,h.yaw,.534,-3.015);
   return {x,z,eye:h.y+2.383+3*h.pitch+.52*h.bank,pitch:h.pitch-.166+h.look,yaw:a}
 }
 let d=21.45+abs(h.v)*.051,p=clamp(.243+.232*smooth(0,83,h.y)-h.look,-.106,1.31);
 if(h.y<23){
  let base=p;
  for(let o of solids){
   if(o.y1<h.y+2||h.hit.includes(o)||o===estate.barrier&&estate.access)continue;
   let dx=o.x-h.x,dz=o.z-h.z;
   if(abs(dx)>o.r+d||abs(dz)>o.r+d)continue;
   for(let dist=4;dist<d;dist+=1.17){
     let u=dx+sin(a)*dist,v=dz-cos(a)*dist;
     if(abs(u*o.c+v*o.s)>o.w+.36||abs(v*o.c-u*o.s)>o.d+.36)continue;
     base=max(base,min(.788,Math.atan2(o.y1-h.y-2.4,dist)));break
   }
  }
  p=base
 }
 if(h.y<13&&h.z>=home.z+14&&h.z<home.z+35&&abs(h.x-home.x)<20)p=max(p,.45);
 return {x:h.x-sin(a)*d*cos(p),z:h.z+cos(a)*d*cos(p),eye:max(1.11,h.y+3.146+sin(p)*d),pitch:-p+.011,yaw:a}
}
// Überflug über dem Gelände. Bei geringer Höhe die Rotorfläche und den Ausstieg freihalten.
function clearance(x,z){
 let floorY=0;
 for(let o of solids){
  if(heli.hit.includes(o)||o.y1<=.14||o===estate.barrier&&estate.access)continue;
  const dx=x-o.x,dz=z-o.z;
  if(abs(dx)>o.r+11.7||abs(dz)>o.r+11.7)continue;
  const a=abs(dx*o.c+dz*o.s),b=abs(dz*o.c-dx*o.s);
  const d=hypot(max(0,a-o.w),max(0,b-o.d));
  if(d<9.3)floorY=max(floorY,o.y1+.87);
  else if(d<11.56&&o.y1>3)floorY=max(floorY,o.y1-1)
 }
 return floorY
}
function flyStep(dt){
 const h=heli,forward=clamp(down("KeyW")-down("KeyS")-stickY,-1,1);
 const steering=clamp(down("KeyD")-down("KeyA")+stickX,-1,1),side=down("ArrowRight")-down("ArrowLeft");
 const rise=down("Space")||h.liftTouch>0,desc=down("ShiftLeft")||down("ShiftRight")||h.liftTouch<0;
 if(rise&&h.y<.08&&!h.auto)h.lift=true;
 if(h.y>=5.6||desc||h.auto)h.lift=false;
 h.look=clamp(h.look+dt*(down("ArrowUp")-down("ArrowDown")),-1.03,.319);
 h.lookTimer-=dt;
 if(h.lookTimer<=0&&(abs(h.v)>2||abs(h.turn)>.03||h.auto)){
   h.orbit*=Math.exp(-dt*2.7);h.look*=Math.exp(-dt*1.52)
 }
 if(h.rpm<.92)return;
 const atHeight=smooth(.74,6,h.y);
 let targetV=forward*(forward>=0?56:18)*atHeight,targetSide=side*16*atHeight,targetTurn=steering*1.177;
 let climb=desc?-min(8.7,1.48+h.y*.83):rise||h.lift?11.2:0;
 const dx=home.x-h.x,dz=home.pad-h.z,d=hypot(dx,dz);
 if(h.auto){
   const dir=d>2?pointAt(h.x,h.z,home.x,home.pad):pi;
   let da=angDiff(dir,h.yaw);
   targetTurn=clamp(da*3,-1.5,1.5);
   targetV=h.y>35&&d>2?min(55,d*.81)*max(0,cos(da))**4:0;
   targetSide=0;
   climb=d>2?clamp((43-h.y)*1.46,-11,11):abs(da)>.17?0:-min(9.43,1.42+.713*h.y);
   if(d<=2){let k=1-Math.exp(-dt*4);h.x+=dx*k;h.z+=dz*k;h.v=h.side=0}
 }
 h.turn=lerp(h.turn,targetTurn,1-Math.exp(-dt*6.37));
 h.yaw+=h.turn*dt;
 h.v=lerp(h.v,targetV,1-Math.exp(-dt*(h.auto?3.5:forward?1.32:2.55)));
 h.side=lerp(h.side,targetSide,1-Math.exp(-dt*2.52));
 h.climb=lerp(h.climb,climb,1-Math.exp(-dt*4.68));
 const X=clamp(h.x+(sin(h.yaw)*h.v+cos(h.yaw)*h.side)*dt,region.left,region.right);
 const Z=clamp(h.z+(-cos(h.yaw)*h.v+sin(h.yaw)*h.side)*dt,region.top,region.bottom);
 const ground=h.y<25?clearance(X,Z):0;
 h.margin=ground;
 if(h.y+.03>=ground){h.x=X;h.z=Z}
 else {h.v=0;h.side=0}
 let limit=ground>h.y+.03?0:ground;
 if(limit&&h.auto&&d<=2&&h.y<=limit+.3){h.auto=false;show("Landeplatz belegt · Über einer freien Fläche landen.")}
 let last=h.y;
 h.y=clamp(h.y+h.climb*dt,limit,285);
 if(!h.y||h.y===285||h.y===limit&&h.climb<0)h.climb=0;
 if(h.y>.73&&!h.greeted){
  h.greeted=true;
  heliRadio("Delta Hotel Echo Delta November, Neuhardenberg Radio. Wir wünschen dir einen guten Flug und viel Spaß über dem Oderbruch!")
 }
 if(h.y>.1)h.airtime+=dt;
 if(h.y===0){
   if(h.auto&&d<=2){
    Object.assign(h,{x:home.x,z:home.pad,yaw:pi,auto:false,turn:0,orbit:.59,look:0,lookTimer:2});
   }
   h.v=h.side=0;
   if(last>0&&h.greeted){
    if(h.airtime>8.5)heliRadio("Delta Hotel Echo Delta November, willkommen zurück in Neuhardenberg! Schön, dich wieder am Boden zu sehen.");
    h.greeted=false;h.airtime=0
   }
 }
 h.pitch=lerp(h.pitch,-.184*atHeight*(h.v/56+.26*(targetV-h.v)/56),1-Math.exp(-dt*3.1));
 h.bank=lerp(h.bank,-atHeight*clamp(h.turn*(.093+abs(h.v)*.0042)+h.side*.012,-.359,.359),1-Math.exp(-dt*3.6))
}
function runHeli(dt){
 const h=heli;
 const n=Math.ceil(dt*45);
 for(let i=0;i<n;i++){
   h.rpm=clamp(h.rpm+dt/n*(h.pilot?.376:-.404),0,1);
   h.spin=(h.spin+dt/n*h.rpm*24.46)%(2*pi*200);
   if(h.pilot)flyStep(dt/n)
 }
 if(h.pilot){syncPilot();syncHeliHits()}
 if(h.towing)towStep(dt);
 syncHeliMesh();rotorSound()
}
function heliRadio(phrase){
 heli.voice=phrase;heli.call=8.75;
 if(typeof window!=="undefined")speakRadio(phrase)
}
let rotorAudio=null;
function rotorSound(){
 if(typeof ac==="undefined"||!ac||!master||!noise)return;
 let t=ac.currentTime,r=heli.rpm;
 if(!rotorAudio){
  if(r<=0)return;
  const out=ac.createGain(),f=ac.createBiquadFilter(),pulse=ac.createGain();
  out.gain.value=0;f.type="lowpass";f.frequency.value=388;
  let noiseNode=ac.createBufferSource();noiseNode.buffer=noise;noiseNode.loop=true;
  noiseNode.connect(f).connect(pulse).connect(out).connect(master);noiseNode.start();pulse.gain.value=.5;
  let harmonics=[];
  for(let n of [1,2.01,4.017,12.84,34.55]){
    let osc=ac.createOscillator(),amp=ac.createGain();
    osc.type=n<3?"triangle":"sine";amp.gain.value=n===1?.44:.26/n;
    osc.connect(amp).connect(n===1?pulse.gain:out);osc.start();harmonics.push([osc,n])
  }
  rotorAudio={out,f,harmonics}
 }
 const {out,f,harmonics}=rotorAudio;
 out.gain.setTargetAtTime(r*(heli.inside?.265:.476),t,.064);
 f.frequency.setTargetAtTime(165+r*368+abs(heli.climb)*7,t,.099);
 for(let [o,n] of harmonics)o.frequency.setTargetAtTime(n*(2.4+r*17.065),t,.075)
}
