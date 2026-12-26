"use strict";
// Lokale Modellkoordinaten, damit sich jedes Gelenk unabhängig drehen kann.
const folk=[],smoke=[],campSites=[],navy=0x203446;
let visitor,officer,buggy,vapor;
function rig(fn,dist=165){
 let i=batches.length;begin(0,0,0,0,dist);fn();end();return bindGroup(i,dist)
}
function bindGroup(i,dist){
 let bits=batches.slice(i);
 for(let b of bits){b.dynamic=true;b.hidden=true;b.maxD=dist;b.original=b.arr.slice();b.rr+=6}
 return bits
}
function hideGroup(parts){for(let b of parts)b.hidden=true}
function moveGroup(parts,x,y,z,a,angle=0,axis=0,X=0,Y=0,Z=0){
 const c=cos(a),s=sin(a),C=cos(angle),S=sin(angle);
 for(let b of parts){
  b.hidden=false;b.cx=x;b.cz=z;
  const src=b.original,buf=b.arr;
  for(let i=0;i<buf.length;i+=8){
    let u=src[i],h=src[i+1],v=src[i+2];
    if(angle){
      if(axis===0){let l=h-Y,r=v-Z;h=Y+l*C-r*S;v=Z+l*S+r*C}
      if(axis===1){let l=u-X,r=v-Z;u=X+l*C-r*S;v=Z+l*S+r*C}
      if(axis===2){let l=u-X,r=h-Y;u=X+l*C-r*S;h=Y+l*S+r*C}
    }
    buf[i]=x+c*u-s*v;buf[i+1]=y+h;buf[i+2]=z+c*v+s*u
  }
 }
}
function oval(x,y,z,w,h,d,col,n=8){
 let p=(i,j)=>{
  let A=2*pi*i/n,B=pi*(j/5-.5),u=sin(A)*cos(B),v=cos(A)*cos(B);
  return [x+w*u,y+h*sin(B),z+d*v,light(u,sin(B),v)]
 };
 for(let i=0;i<n;i++)for(let j=0;j<5;j++)quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),col)
}
function chair(x,y,z,a,trim=0x365364){
 const b=(u,h,v,w,t,d,c)=>{let [X,Z]=place(x,z,a,u,v);box(X,y+h,Z,w,t,d,c,a)};
 b(0,.433,0,.49,.065,.49,trim);b(0,.737,.22,.479,.433,.056,trim);
 for(let s of [-1,1]){b(.19*s,.443,.208,.035,.87,.035,steel);b(.19*s,.213,-.195,.035,.426,.035,steel)}
}
function person(name,job,role,pos,a,shirt,variant=0,flags={}){
 const [x,z]=pos,e={name,job,role,x,z,a,shirt,variant,y:0,walk:0,wave:0,wait:0,visible:true,phase:folk.length*2.7,...flags};
 const skin=[0xe9b38a,0xd39872,0xc88456,0xf2bc95,0x86513c,0xe3aa78][variant%6];
 const hair=[0x523d30,0x352623,0x46382f,0xae7946,0x201e20,0x81766b][variant%6];
 const vest=e.vest,seat=e.seat,coat=vest||shirt,denim=e.denim||0x293d53;
 const base=seat?-.374:0;
 const band=(l,h,r,k,c)=>rod([0,l+base,0],[0,h+base,0],r,c,k,10);
 e.body=rig(()=>{
   band(.786,.924,.161,.175,denim);band(.89,1.005,.183,.16,coat);band(1,1.323,.161,.202,coat);
   band(1.306,1.383,.205,.135,coat);band(1.352,1.514,.081,.079,skin);
   oval(0,1.3+base,0,.243,.107,.153,coat);band(.866,.907,.183,.187,0x20232b);
   if(vest){
    band(1.014,1.064,.168,.177,0xf5f2d6);band(1.092,1.133,.176,.185,0xcad3d6);
    for(let s of [-1,1])rod([s*.09,1.14,-.158],[s*.121,1.35,-.118],.021,0xebeaca)
   }
   if(e.role==="pilot"||e.role==="atc"){
    for(let s of [-1,1]){
     box(s*.191,base+1.374,0,.109,.032,.125,navy);
     for(let k=0;k<3;k++)box(s*(.19+k*.016),base+1.393,0,.007,.006,.12,0xffc054)
    }
    box(-.094,base+1.24,-.177,.095,.028,.012,navy);box(-.094,base+1.243,-.187,.067,.012,.008,0xe3bd5a);
    rod([0,base+1.384,-.151],[0,base+1.31,-.207],.026,0x203750,.02,5);
    rod([0,base+1.31,-.207],[0,base+1.123,-.195],.02,0x203750,.025,5)
   }
   if(seat)for(let s of [-1,1]){
     let hip=[s*.105,.527,.02],knee=[s*.162,.49,-.375],ankle=[s*.167,.094,-.417];
     rod(hip,knee,.112,denim,.084);rod(knee,ankle,.084,denim,.059);
     oval(s*.168,.068,-.466,.085,.064,.148,0x191f28)
   }
 });
 e.face=rig(()=>{
  oval(0,0,-.013,.115,.157,.127,skin,11);oval(0,.069,.019,.121,.113,.124,hair,10);
  oval(0,.01,.068,.111,.135,.071,hair);
  for(let s of [-1,1]){
   oval(s*.113,-.012,0,.02,.034,.019,skin,6);
   box(s*.044,.006,-.132,.033,.011,.008,0x35292a);box(s*.046,.031,-.129,.043,.009,.009,hair);
   if(e.headset){
    rod([s*.124,.01,0],[s*.092,.149,0],.016,0x172736);
    oval(s*.13,.005,0,.04,.063,.051,0x162834);oval(s*.16,.008,0,.023,.047,.039,0x425449)
   }
  }
  if(e.headset){
   rod([-.097,.148,0],[.097,.148,0],.029,0x192331);
   rod([-.15,-.019,-.02],[-.045,-.065,-.17],.007,0x242631);
   oval(-.038,-.064,-.17,.029,.017,.017,ink)
  }
  oval(0,-.025,-.139,.021,.029,.023,skin,6);box(0,-.072,-.128,.059,.009,.011,0x874c46);
  if(e.cap){
   rod([0,.086,.005],[0,.177,.005],.136,e.cap,.105,10);
   oval(0,.091,-.118,.129,.013,.112,e.cap);box(0,.131,-.127,.074,.022,.005,0xf1df9e)
  }
  if(e.ponytail)oval(0,-.058,.151,.069,.15,.062,hair)
 });
 e.legs=seat?[]:[-1,1].map(s=>rig(()=>{
    let x=s*.102;
    rod([x,.863,0],[x,.482,-.026],.107,denim,.082);
    rod([x,.5,-.025],[s*.128,.108,.023],.085,denim,.056);
    if(vest)rod([s*.119,.248,.007],[s*.117,.278,.003],.071,steel,.072);
    oval(s*.128,.081,-.034,.082,.068,.149,0x1b2532);
    box(s*.128,.031,-.031,.151,.035,.25,0x181b1e)
 }));
 e.arms=[-1,1].map(s=>rig(()=>{
  let rest=seat||e.tool||e.role==="cook";
  let elbow=[s*.277,1.059,rest?-.087:.021],hand=[s*.271,rest?1.122:.824,rest?-.381:-.073];
  if(e.push){elbow=[s*.235,1.141,-.253];hand=[s*.222,1.235,-.508]}
  if(e.role==="cook")hand=[s*.127,1.068,-.371];
  rod([s*.198,1.319,0],elbow,.082,shirt,.062);
  oval(s*.221,1.29,-.006,.081,.093,.076,shirt,6);
  rod(elbow,hand,.055,skin,.038);oval(...hand,.049,.072,.052,skin,6);
  if(s<0&&e.tool){
   box(-.162,1.112,-.402,.252,.035,.326,0x67452e);
   box(-.162,1.132,-.394,.23,.007,.286,snow);
   for(let j=0;j<6;j++)box(-.162,1.137,-.49+j*.025,.176,.002,.005,0x607382)
  }
  if(s>0&&e.role==="cook")for(let i of [-1,1])rod([.129,1.079,-.341],[.087+i*.037,.91,-.905],.012,steel)
 }));
 e.raised=rig(()=>{
  rod([.183,1.3,0],[.437,1.439,-.054],.083,shirt,.06);
  rod([.437,1.439,-.054],[.456,1.679,-.099],.058,skin,.037);
  oval(.459,1.716,-.104,.053,.064,.036,skin);
  for(let i=-1;i<3;i++)rod([.435+i*.019,1.742,-.095],[.427+i*.026,1.81-abs(i)*.011,-.102],.012,skin,.01,5)
 });
 e.shadow=rig(()=>rectangle(0,.039,0,seat?1.49:1.034,1.58,0x132331,softSpot),103);
 e.glasses=e.shades?rig(()=>{
   for(let s of [-1,1])oval(.05*s,.008,-.144,.049,.034,.01,0x222f3b);
   box(0,.01,-.14,.043,.012,.017,ink)
 },52):[];
 e.mouth=e.seat&&e.role==="guest"?rig(()=>oval(0,-.074,-.134,.024,.012,.004,0x512c26,8),22):[];
 e.parts=[e.body,e.face,...e.legs,...e.arms,e.raised,e.shadow,e.glasses,e.mouth];
 if(!e.roaming||role==="driver"||role==="patrol"){
   e.hit={x,z,w:.254,d:.258,c:1,s:0,y0:e.y,y1:e.y+1.66,r:1.21};solids.push(e.hit)
 }
 folk.push(e);return e
}
function pointAt(x,z,X,Z){return Math.atan2(X-x,z-Z)}
function pose(e,t,eye){
 let {x,y,z,a}=e;
 const watching=heli.pilot&&heli.y>.35,rangeXZ=hypot(heli.x-x,heli.z-z);
 if(watching&&!e.seat&&rangeXZ<165)a=pointAt(x,z,heli.x,heli.z);
 if(!e.visible||hypot(eye.x-x,eye.z-z)>157){
   if(e.drawn)for(let piece of e.parts)hideGroup(piece);
   e.drawn=false;return
 }
 e.drawn=true;
 let T=t+e.phase,seat=e.seat?-.374:0,step=sin(e.walk*3.86)*.51;
 let bob=e.moving?.035*abs(step):.006*sin(T*2.42);
 let view=pointAt(x,z,player.x,player.z),near=hypot(player.x-x,player.z-z)<6;
 let twist=clamp(Math.atan2(sin(view-a),cos(view-a)),-1.08,1.08),turn=e.wave>0||near?twist:sin(T*.66)*.212;
 const gaze=watching&&rangeXZ<170;
 if(e.club||e===officer){
  turn=e===officer?near&&hypot(player.x-x,player.z-z)<2.43?twist:sin(T*.62)*.27:sin(T*1.72)*.119;
  if(e===ambient.speaker){turn+=.11*sin(t*4.12);bob+=.012*sin(t*7.52)}
 }
 if(e.push)turn=0;
 if(gaze)turn=clamp(angDiff(view,a),-1.6,1.6);
 let lift=y+seat+bob;
 const tilt=gaze?min(1.13,Math.atan2(heli.y+1,rangeXZ)):0;
 moveGroup(e.body,x,y+bob,z,a);moveGroup(e.face,x,lift+1.548,z,a+turn,tilt);
 if(e.shades&&night.dark<.34)moveGroup(e.glasses,x,lift+1.548,z,a+turn,tilt);
 else hideGroup(e.glasses);
 if(e===ambient.speaker&&ambient.left>.49&&sin(t*19+e.phase)+.43*sin(t*34)>-.32)moveGroup(e.mouth,x,lift+1.548,z,a+turn,tilt);
 else hideGroup(e.mouth);
 if(!e.onCart)moveGroup(e.shadow,x,y,z,a);
 for(let i=0;i<2;i++){
   let k=(i?1:-1)*step;
   if(!e.seat)moveGroup(e.legs[i],x,y,z,a,e.moving?k:(i?.075:-.075),0,0,.86,0);
   let swing=e.push?0:e.moving?-k*.71:e.role==="cook"?(.09+.08*sin(4*T+i)):e.tool?.104*sin(T*1.6+i):.026*sin(T*1.97+i);
   if(e===ambient.speaker&&i===1)swing=.38+.268*sin(T*5.11);
   if(i===1&&e.wave>0){
    hideGroup(e.arms[i]);moveGroup(e.raised,x,lift,z,a,.23*sin(t*9.5),2,.27,1.357,0)
   }else{
    if(i===1)hideGroup(e.raised);
    moveGroup(e.arms[i],x,lift,z,a,swing,0,0,1.319,0)
   }
 }
}

function barbeque(x,z,a){
 begin(x,z,a,128,175);
 for(let i=0;i<3;i++){
  const p=(r,y)=>[sin(i*pi*2/3)*r,y,cos(i*pi*2/3)*r];
  rod(p(.32,.021),p(.18,.732),.023,steel)
 }
 rod([0,.52,0],[0,.79,0],.168,0x293443,.395,16);
 rod([0,.79,0],[0,.823,0],.4,0x8e3231,.402,16);
 rod([0,.822,0],[0,.828,0],.367,0x713226,.366,14);
 for(let j=0;j<20;j++){
  const h=j*2.39,m=.298*sqrt(j/20);
  oval(cos(h)*m,.829,sin(h)*m,.055,.027,.049,j%3?0x3c3530:0xff6a23,5)
 }
 for(let j=-7;j<=7;j++){
   let x=j*.052,r=sqrt(.396**2-x*x);
   rod([x,.863,-r],[x,.863,r],.0055,steel,.0055,4)
 }
 for(let j=-2;j<2;j++){
   let u=j*.09+.044;
   rod([u,.887,-.17],[u,.892,.093],.029,0xad5729,.026,8);
   for(let k=0;k<4;k++)box(u,.917,-.14+k*.057,.04,.004,.013,0x693e23,.3)
 }
 for(let i of [-1,1])rod([.265*i,.867,.023],[.265*i,.907,.023],.066,0x7d9a41,.061,10);
 collide(0,0,.82,.82,0,0,.91);end();
 for(let i=0;i<5;i++){
  let r=.137+i*.013;
  let b=rig(()=>{
   quad([-r,r,0],[r,r,0],[r,-r,0],[-r,-r,0],0xffffff,vapor);
   quad([0,r,-r],[0,r,r],[0,-r,r],[0,-r,-r],0xffffff,vapor)
  },58);
  smoke.push({x,z,b,i})
 }
}
function camp(x,z,a,level){
 let at=(u,v)=>place(x,z,a,u,v);
 campSites.push({x,z,a,level});
 person(["Jens","Sven","Frank","Leon"][level],"Hobbypilot am Grill","cook",at(1.47,.72),a,0x345561,level,{cap:0xd9be83});
 barbeque(...at(1.47,-.15),a);
 for(let k=0;k<2;k++){
   let [X,Z]=at(-1.73+k*1.39,.435+k*.278),yaw=a+.33-k*.42;
   begin(X,Z,yaw,128,132);chair(0,0,0,0,k?0xa44932:0x1e5348);end();
   let index=level*2+k;
   person(["Lea","Henning","Jonas","Pia","Jana","Tobias","Armin","Nina"][index],"Hobbypilot"+([0,3,4,7].includes(index)?"in":""),"guest",[X,Z],yaw,[0xa34b35,0x475f81,0xd18c45,0x796a99][index%4],(index+3)%6,{seat:true,cap:k?0x315275:null,shades:!k,ponytail:!k,denim:k?0x837464:0x39567a,canWave:true})
 }
 begin(x,z,a,128,140);
 box(-.986,.513,-.598,1.426,.055,.648,0xcba67a);
 for(let s of [-1,1])for(let q of [-1,1])box(-.986+s*.618,.249,-.598+q*.244,.046,.5,.046,steel);
 for(let u of [-1.46,-.671]){
  rod([u,.542,-.55],[u,.564,-.55],.124,snow,.139,12);
  rod([u+.132,.542,-.808],[u+.132,.688,-.808],.044,0x34758c,.045);
  rod([u+.132,.688,-.808],[u+.132,.7,-.808],.045,snow,.045)
 }
 box(-.974,.568,-.688,.281,.036,.16,0xffdb91);
 box(2.4,.225,.899,.654,.439,.41,0x336887);box(2.4,.457,.899,.674,.069,.439,snow);
 collide(-.986,-.598,1.44,.662,0,0,.55);end()
}
function createBuggy(){
 const parts=rig(()=>{
  let paint=0xe6e9e9;
  box(0,.334,0,1.405,.193,2.77,navy);
  box(0,.517,-1.053,1.472,.387,.756,paint);box(0,.731,-1.046,1.448,.064,.709,0xefa927);
  box(0,.778,-.73,1.401,.124,.147,ink);
  box(0,.64,.943,1.41,.4,.859,paint);box(0,.862,.967,1.459,.056,.888,0x929b99);
  box(0,.988,.983,.871,.233,.567,0x314859);
  box(0,.65,.003,1.206,.119,.44,ink);box(0,.929,.205,1.181,.564,.133,ink);
  box(0,1.852,-.171,1.558,.094,1.306,paint);
  box(0,1.947,-.13,.345,.115,.203,0xff9a18);
  for(let s of [-1,1]){
    for(let n of [-1,1]){
     rod([.548*s,.271,n*.93],[.782*s,.271,n*.93],.263,rubber,.265,12);
     rod([.782*s,.271,n*.93],[.801*s,.271,n*.93],.154,steel,.149,10);
     rod([.682*s,.525,n>.1?.388:-.769],[.68*s,1.84,n>.1?.379:-.629],.033,ink)
    }
    box(.515*s,.572,-1.442,.255,.132,.029,0xfff8d1);box(.513*s,.596,1.399,.216,.113,.035,0x9c2020)
  }
  rod([-.278,.754,-.476],[-.278,1.036,-.311],.031,ink);
  rod([-.477,1.041,-.304],[-.071,1.041,-.304],.024,ink);
  rectangle(0,.042,0,2.97,4.21,0x162336,softSpot)
 },240);
 const driver=person("Rico","Vorfeldservice","driver",ap(-42,-15),0,0x1e4354,4,{seat:true,cap:0x19354c,vest:0xf9be2e,onCart:true,roaming:true,y:.22});
 buggy={parts,driver,progress:84,x:0,z:0,a:0,stopped:0};
 serviceRoute(0);
}
function serviceRoute(dt){
 const b=buggy,span=173,R=2.3,arc=pi*R,total=2*(span+arc),d=b.progress;
 let u=-113,v=-16,A=0;
 if(d<span)u+=d;
 else if(d<span+arc){A=-(d-span)/R;u+=span-sin(A)*R;v+=(cos(A)-1)*R}
 else if(d<2*span+arc){u+=2*span+arc-d;v-=2*R;A=-pi}
 else{A=-pi-(d-2*span-arc)/R;u-=sin(A)*R;v+=(cos(A)-1)*R}
 const [X,Z]=ap(u,v),a=A+ramp.a+pi/2;
 if(hypot(X-player.x,Z-player.z)<6.6||hypot(X-car.x,Z-car.z)<5.25)b.stopped=1.5;
 if(b.stopped>0)b.stopped-=dt;
 else b.progress=(b.progress+dt*4.25)%total;
 Object.assign(b,{x:X,z:Z,a});
 const [x,z]=place(X,Z,a,-.275,0);
 Object.assign(b.driver,{x,z,a});Object.assign(b.driver.hit,{x:X,z:Z,w:.76,d:1.43,c:cos(a),s:sin(a),r:2.74})
}
function makeCommunity(){
 vapor=paper(64,64,ctx=>{
   const gr=ctx.createRadialGradient(32,32,1,32,32,31);
   gr.addColorStop(0,'#e1e3e695');gr.addColorStop(.4,'#c7c7c748');gr.addColorStop(1,'#bdbdbc00');
   ctx.fillStyle=gr;ctx.fillRect(0,0,64,64)
 },2);
 person("Lena","Vorfeldaufsicht","ramp",ap(-10.65,5.68),ramp.a-.61,0x193b51,3,{vest:0xefec37,cap:navy,tool:true,ponytail:true});
 person("Tom","Flugzeugmechaniker","tech",ap(-17.7,10.45),ramp.a+.495,0x23547b,1,{cap:0xb32e27,tool:true});
 person("Farid","Hangarservice","tech",ap(-29,28),ramp.a+.26,0x294f6e,2,{tool:true,vest:0xff8c32});
 person("Paula","Flugschülerin","guest",ap(51,11),ramp.a-1.11,0xd6ac53,1,{ponytail:true,cap:0x174c60});
 person("Ole","Westvorfeld","ramp",ap(-227,4),ramp.a-.83,0x29495b,0,{cap:ink,vest:0xee7923,tool:true});
 person("Mara","Platzkontrolle","patrol",ap(35,.5),ramp.a+pi/2,0x285574,5,{vest:0xf2da32,roaming:true,cap:0x223e4c});
 person("Kira","Flugvorbereitung","ramp",cabPoint(7.6,7.6),-.74,0x274159,2,{vest:0xe9da36,tool:true,ponytail:true});
 person("Nils","Fluglehrer","guest",[-845,440],pi+.28,0x3d6471,5,{shades:true});
 const positions=[[-880,497,.472],[-943,465,.472],[-809,534,.472],[-1073,287,1.04],[-1028,365,1.04],[-847,416,3.613],[-921,379,3.613]];
 for(const i of [floor(Math.random()*3),3+floor(Math.random()*2),5+floor(Math.random()*2)]){
  let [x,z,a]=positions[i];camp(...place(x,z,a,-10,-20),a,campSites.length)
 }
 camp(...place(319,-374,pi/2,10,-21),pi/2,campSites.length);
 const {x,z,a}=campSites[0];
 spots[3]=["Shelter · Grillrunde",...place(x,z,a,.1,-5.85),a+pi,-.112];
 createBuggy();
 officer=person("Martin","Flugleiter","atc",cabPoint(-1.763,-.974),-.127,snow,5,{seat:true,headset:true,roaming:true,y:3});
 addGuests();
 visitor=person("Felix","Pilot · D-EMAR","pilot",ap(91,-31),ramp.a+pi,snow,1,{shades:true,visible:false,roaming:true})
}
let hello=null;
function living(dt,t){
 serviceRoute(dt);
 for(const e of folk){
   if(!e.visible)continue;
   const d=hypot(player.x-e.x,player.z-e.z);
   if(e.role==="patrol"){
    e.moving=d>3.1;
    if(e.moving)e.walk+=dt*1.3;
    let u=e.walk%64;
    [e.x,e.z]=ap(18+(u<32?u:64-u),.5);e.a=ramp.a+(u<32?pi/2:-pi/2);
    Object.assign(e.hit,{x:e.x,z:e.z})
   }
   e.wave=max(0,e.wave-dt);e.wait=max(0,e.wait-dt);
   if(heli.pilot&&heli.y>.38&&d<140&&e.wait<=0&&e!==officer){
    e.wave=2.25+e.phase%1.515;e.wait=6+e.phase%3;
    if(d<80)hello={name:e.name,until:t+2.172}
   }
   if(!heli.pilot&&e.canWave&&e.wait===0&&d<(car.drive?45:9)&&!inCab){
    e.wave=2.95+e.phase%1.5;e.wait=6+e.phase%3;
    if(car.drive)hello={name:e.name,until:t+2.6}
   }
 }
}
function showLife(t,eye){
 operatorPose(t,eye);
 for(let e of folk)pose(e,t,eye);
 if(hypot(eye.x-buggy.x,eye.z-buggy.z)<235)moveGroup(buggy.parts,buggy.x,0,buggy.z,buggy.a);
 else hideGroup(buggy.parts);
 for(let q of smoke){
   if(hypot(eye.x-q.x,eye.z-q.z)>55){hideGroup(q.b);continue}
   let k=(t*.57+q.i*.21)%1;
   moveGroup(q.b,q.x+k*.456+.053*sin(t*4+q.i),.91+k*.72,q.z+.045*sin(t*3+q.i),t)
 }
}
