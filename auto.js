"use strict";
// Der lokale Ursprung sitzt in der Mitte der Achsen. Lokale Fahrtrichtung ist -Z.
const parked=ap(-21.7,13.3);
let car={
 x:parked[0],z:parked[1],yaw:ramp.a-.29,drive:false,inside:false,
 speed:0,steer:0,spin:0,braking:false,tilt:0,lean:0,orbit:0,look:0,
 front:0,rear:0,frontV:0,rearV:0,road:0,throttle:0,kick:0,brakeTouch:false,
 body:null,parts:[],strength:1,gear:1,lookTimer:0
};
const followMe=car,privat={...car,x:-640,z:878,yaw:0,private:true,parts:[]};
const wheelBase=2.72;
function carPart(kind,fn,side=0,axle=0){
 const start=batches.length;begin(0,0,0,0,420);fn();end();
 for(let b of batches.slice(start)){
   b.dynamic=true;b.vehicle=true;b.kind=kind;b.side=side;b.axle=axle;
   b.original=b.arr.slice();car.parts.push(b)
 }
}
function makeCar(){
 const yellow=car.private?0x23629c:0xffc51b,graphite=0x202730,frame=0x111921,glass=0x304355,chrome=0xbbc5c6;
 const checker=paper(512,128,(g,w,h)=>{
   g.fillStyle="#ffcb1c";g.fillRect(0,0,w,h);g.fillStyle="#101922";
   for(let i=0;i<8;i++)g.fillRect(i*64,i%2*64,64,64)
 });
 const ops=word("AIRPORT  OPS","#ffc518","#101e2b",512,128,800);
 const follow=word("FOLLOW ME","#15191c","#ffe143",512,128,900);
 follow.style=5;
 const plate=word(car.private?"MOL  H  07":"EDON  08","#eceee8","#121824",256,64);
 const painted=word("EDON","#ffcb1c","#171f29",256,128,900);
 const tails=tex(white.source,5);
 const front=tex(white.source,5);
 function shape(bands,color){
  let prev;
  for(let [y,w,n,r,cut] of bands){
   let pts=[[-w+cut,y,n],[w-cut,y,n],[w,y,n+cut],[w,y,r-cut],[w-cut,y,r],[-w+cut,y,r],[-w,y,r-cut],[-w,y,n+cut]];
   if(prev){
    for(let i=0;i<8;i++){
     let j=(i+1)%8;
     quad(prev[i],prev[j],pts[j],pts[i],mult(color,[.9,.97,.99,.85,.82,.76,.74,.85][i]))
    }
   }else quad(pts[0],pts[1],pts[4],pts[5],graphite);
   prev=pts
  }
  quad(prev[0],prev[1],prev[4],prev[5],color);
  for(let s of [0,4])quad(prev[s],prev[(s+3)%8],prev[s+2],prev[s+1],color)
 }
 carPart("body",()=>{
  shape([[.199,.825,-2.066,2.1,.18],[.32,.93,-2.219,2.21,.159],[.538,.951,-2.238,2.226,.145]],graphite);
  shape([[.417,.941,-2.199,2.186,.145],[.778,.959,-2.194,2.185,.147],[.91,.934,-2.097,2.164,.146],[1.046,.906,-.907,2.115,.11]],yellow);
  // Motorhaube und Kühlergrill
  quad([-.724,.937,-2.061],[.724,.937,-2.061],[.739,1.065,-.788],[-.739,1.065,-.788],car.private?0x4077ad:0xffd139);
  if(!car.private)quad([.338,1.02,-1.268],[-.338,1.02,-1.268],[-.338,.989,-1.574],[.338,.989,-1.574],0xffffff,painted);
  box(0,.67,-2.199,1.16,.403,.068,graphite);
  for(let i=-6;i<=6;i++)box(i*.077,.673,-2.245,.019,.283,.026,steel);
  box(0,.341,-2.228,1.341,.14,.026,0x101419);
  sign(0,.45,-2.266,.52,.123,plate,pi);
  box(0,.324,2.213,1.353,.117,.071,0x111820);
  box(0,.562,2.196,.635,.191,.072,0x2a2f34);
  sign(0,.561,2.235,.527,.118,plate);
  if(!car.private){sign(0,.852,2.204,.707,.153,ops);
  sign(0,.985,2.128,1.37,.104,checker,0)}else{box(0,.84,2.211,.942,.026,.014,chrome);box(0,.854,2.223,.131,.056,.021,chrome)}
  for(let s of [-1,1]){
    box(s*.707,.777,-2.188,.387,.154,.073,frame);
    box(s*.693,.794,-2.231,.312,.077,.034,0xeaf0ea,0,front);
    box(s*.712,.38,-2.203,.163,.046,.034,0xe4ebe3,0,front);
    box(s*.708,.814,2.178,.414,.161,.076,frame);
    box(s*.728,.829,2.221,.341,.074,.032,0xf71f21,0,tails);
    box(s*.849,.764,2.228,.065,.062,.032,0xff4831,0,tails);
    box(s*.764,.361,2.223,.192,.044,.023,0xd6442d);
    box(s*.941,.324,0,.068,.106,2.457,graphite);
    box(s*.956,.513,.026,.015,.028,1.832,graphite);
    for(let z of [-1.36,1.36]){
      for(let j=0;j<14;j++){
        let at=k=>[s*.961,.362+.417*sin(k*pi/14),z+.441*cos(k*pi/14)];
        rod(at(j),at(j+1),.027,graphite,.027,5)
      }
    }
    for(let z of [-.863,.234,.934])box(s*.961,.681,z,.01,.453,.009,car.private?0x163c5d:0x755b15);
    for(let z of [.085,.818])box(s*.973,.824,z,.026,.036,.136,frame);
    if(!car.private){quad([s*.936,.917,s*1.94],[s*.936,.917,-s*1.94],[s*.962,.777,-s*1.94],[s*.962,.777,s*1.94],0xffffff,checker,3.5);
    sign(s*.969,.693,-.309,.815,.192,ops,-s*pi/2);
    sign(s*.968,.686,.574,.402,.162,painted,-s*pi/2)}else box(.96*s,.897,.018,.017,.024,3.713,steel);
    rod([s*.868,1.081,-.713],[s*1.058,1.163,-.706],.028,graphite);
    box(1.094*s,1.182,-.726,.212,.118,.121,graphite);
    box(1.103*s,1.191,-.664,.172,.078,.017,chrome);
    rod([s*.68,.204,2.055],[s*.68,.204,2.256],.06,chrome,.06,12);
    rod([s*.68,.204,2.255],[s*.68,.204,2.26],.051,frame,.05,12)
  }
 });
 carPart("cabin",()=>{
  for(let s of [-1,1]){
    let p=(z,t)=>[s*(.886-.143*t),1.039+.578*t,z];
    quad(p(-.903,0),p(2.035,0),p(1.645,1),p(-.278,1),frame);
    for(let [a,b,c,d] of [[-.772,.155,.155,-.238],[.269,1.18,1.12,.269],[1.28,1.946,1.603,1.211]]){
      const f=(z,t)=>[s*(.901-.143*t),1.039+.578*t,z];
      quad(f(d,.94),f(c,.94),f(b,.07),f(a,.07),s>0?0xcbd6e1:0x9cadbd,canopy,.345,.86,.04,.05)
    }
    rod(p(-.907,0),p(-.28,1),.049,yellow);rod(p(2.032,0),p(1.658,1),.072,yellow);
    rod(p(-.888,0),p(2.041,0),.026,graphite);
    rod([s*.629,1.717,-.186],[s*.629,1.717,1.559],.029,graphite);
    for(let z of [-.1,1.326])box(s*.629,1.676,z,.059,.093,.132,graphite)
  }
  quad([-.743,1.617,-.278],[.743,1.617,-.278],[.886,1.039,-.917],[-.886,1.039,-.917],0xa6bacd,canopy,.83,.872,.09,.075);
  quad([-.745,1.617,1.652],[.745,1.617,1.652],[.887,1.04,2.053],[-.887,1.04,2.053],0x8192a3,canopy,.85,.76,.05,.106);
  rod([-.679,1.125,2.009],[.096,1.125,2.009],.015,frame);
  shape([[1.593,.774,-.317,1.728,.097],[1.671,.749,-.237,1.691,.089]],yellow);
  box(0,1.606,1.754,1.548,.054,.197,graphite);
  box(0,1.589,1.851,.657,.035,.017,0xfb362c,0,tails);
  if(!car.private){for(let s of [-1,1])box(s*.381,1.74,.578,.085,.169,.108,frame);
  box(0,1.958,.639,1.335,.368,.101,frame);
  sign(0,1.965,.694,1.267,.299,follow);sign(0,1.965,.583,1.267,.299,follow,pi);
  box(0,1.796,.264,1.097,.087,.267,graphite);
  for(let i of [-1,1])box(i*.404,1.893,.261,.298,.128,.241,0xff980a,0,front);
  rod([.625,1.707,1.334],[.637,2.284,1.403],.012,frame,.007)}else box(0,1.682,1.14,.135,.103,.337,frame);
 });
 carPart("dash",()=>{
  box(0,1.009,-.656,1.83,.158,.662,0x212933);
  box(0,1.051,-.528,1.827,.096,.453,0x303743);
  box(0,1.079,-.716,1.57,.032,.124,0x171f25);
  for(let s of [-1,1]){
   rod([s*.879,1.011,-.887],[s*.716,1.642,-.25],.044,0x222734);
   box(s*.888,.978,.371,.086,.181,2.432,graphite)
  }
  for(let j=0;j<32;j++){
    const p=k=>[-.325+.204*cos(k*pi/16),.989+.204*sin(k*pi/16),-.344-.03*sin(k*pi/16)];
    rod(p(j),p(j+1),.022,0x11171e,.022,6)
  }
 });
 for(let s of [-1,1])for(let n of [-1,1]){
  carPart("wheel",()=>{
    let p=(x,y=0,z=0)=>[x*s,y,z];
    rod(p(-.109),p(.113),.359,0x212428,.359,24);
    rod(p(.113),p(.136),.359,0x2c2d2e,.332,24);
    rod(p(.138),p(.143),.246,steel,.23,22);
    rod(p(.144),p(.147),.216,0x202633,.216,22);
    rod(p(.15),p(.157),.074,chrome,.069,12);
    for(let i=0;i<8;i++){
      let a=i*pi/4;
      rod(p(.153,.042*cos(a),.042*sin(a)),p(.15,.224*cos(a+.16),.224*sin(a+.16)),.026,0xc3c6c7,.018,5)
    }
  },s,n)
 }
 carPart("shadow",()=>{
  rectangle(0,.031,0,3.8,7.435,0x151a25,softSpot);
  for(let x of [-.868,.868])for(let z of [-1.36,1.36])rectangle(x,.033,z,.991,1.119,0x111111,softSpot)
 });
 car.tailMat=tails;car.frontMat=front;
 car.body={x:car.x,z:car.z,w:1,d:2.22,c:cos(car.yaw),s:sin(car.yaw),y0:0,y1:1.75,r:3.58};
 solids.push(car.body);updateVehicleMesh()
}
function updateVehicleMesh(){
 const c=car,cs=cos(c.yaw),sn=sin(c.yaw),seat=c.drive&&c.inside;
 Object.assign(c.body,{x:c.x,z:c.z,c:cs,s:sn});
 for(let b of c.parts){
   b.hidden=(seat&&b.kind==="cabin")||(!seat&&b.kind==="dash");
   b.cx=c.x;b.cz=c.z;b.rr=c.sweeper?9:4.23;
   if(b.hidden)continue;
   const o=b.original,a=b.arr,wheel=b.kind==="wheel",turn=b.axle<0?c.steer:0;
   let brightness=b.mat===c.tailMat?(c.braking?1.52:night.lights>.05?1:.54):b.mat===c.frontMat?(night.lights>.05?1.49:.89):1;
   let C=cos(c.spin),S=sin(c.spin),T=cos(turn),U=sin(turn);
   for(let i=0;i<o.length;i+=8){
     let x=o[i],y=o[i+1],z=o[i+2];
     if(wheel){
      let q=z*C-y*S;y=(c.sweeper?.624:.362)+y*C+z*S;
      z=(c.sweeper?b.axle:b.axle*1.36)+q*T+x*U;x=b.side*(c.sweeper?1.174:.871)+x*T-q*U
     }else if(b.kind==="turbine"){
      let u=x*cos(c.spinFan)-y*sin(c.spinFan);
      y=2.157+x*sin(c.spinFan)+y*cos(c.spinFan)+c.road+c.lean*u+c.tilt*4.22;
      x=u;z+=4.22
     }else if(b.kind!=="shadow"){
      y+=c.road+c.lean*x+c.tilt*z
     }
     a[i]=c.x+x*cs-z*sn;a[i+1]=y;a[i+2]=c.z+x*sn+z*cs;
     if(b.mat.style===5)for(let k=5;k<8;k++)a[i+k]=o[i+k]*brightness
   }
 }
}
function carClear(x,z,yaw){
 if(estate.enabled&&!estate.access&&(z<home.gate+4.8||z>916||abs(x-home.road)>3))return false;
 if(x<region.left||x>region.right||z<region.top||z>region.bottom)return false;
 const a=cos(yaw),b=sin(yaw),w=car.sweeper?2.06:1,d=car.sweeper?4.7:2.25;
 for(let o of solids){
  if(o===car.body||o.y1<.14||o.y0>(car.sweeper?3.73:2.145))continue;
  const X=x-o.x,Z=z-o.z;
  if(abs(X)>o.r+d||abs(Z)>o.r+d)continue;
  const k=abs(a*o.c+b*o.s),l=abs(b*o.c-a*o.s);
  if(abs(X*a+Z*b)>w+o.w*k+o.d*l||abs(Z*a-X*b)>d+o.w*l+o.d*k||
     abs(X*o.c+Z*o.s)>o.w+w*k+d*l||abs(Z*o.c-X*o.s)>o.d+w*l+d*k)continue;
  return false
 }
 return true
}
function seatAt(x,z,yaw){
 Object.assign(car,{x,z,yaw,drive:true,gear:0,speed:0,steer:0,orbit:0,look:0,lookTimer:0,braking:false,throttle:0,tilt:0,lean:0,kick:0,road:0,front:0,rear:0,frontV:0,rearV:0,brakeTouch:false});
 resetInput();syncPlayer();updateVehicleMesh()
}
function syncPlayer(){
 Object.assign(player,{x:car.x,z:car.z,yaw:car.yaw,pitch:0,y:0,vy:0,grounded:true,eye:1.715})
}
function board(){
 if(car.drive){
   if(abs(car.speed)>.75)return "Erst anhalten · Leertaste";
   for(let [u,v] of car.sweeper?[[-2.63,-3],[2.63,-3],[-2.62,0],[2.62,0],[0,-5.7],[0,5.7]]:[[-1.6,0],[1.6,0],[-1.8,1.4],[1.8,1.4],[0,2.91],[0,-2.96]]){
    const [x,z]=place(car.x,car.z,car.yaw,u,v),p={x,z,y:0,vy:0};
    constrain(p,0);
    if(hypot(p.x-x,p.z-z)>.01)continue;
    car.drive=false;car.speed=0;car.braking=false;car.throttle=0;car.brakeTouch=false;
    resetInput();Object.assign(player,{x,z,eye:1.715,yaw:Math.atan2(car.x-x,z-car.z),pitch:-.19});
    updateVehicleMesh();return ""
   }
   return "Etwas mehr Platz zum Aussteigen nötig"
 }
 if(hypot(car.x-player.x,car.z-player.z)<15){
  seatAt(car.x,car.z,car.yaw);return ""
 }
 let a=player.yaw;
 if(abs(player.z)<35&&abs(player.x)<1240)a=sin(a)>0?pi/2:-pi/2;
 for(let d of [0,3.4,6,9,13])for(let i=0;i<8;i++){
   let x=player.x+d*sin(a+pi*i/4),z=player.z-d*cos(a+pi*i/4);
   if(carClear(x,z,a)){seatAt(x,z,a);return ""}
 }
 return "Auf einer freien Fläche einsteigen"
}
function driverView(){
 const c=car,angle=c.yaw+c.orbit;
 if(c.sweeper){
  if(c.inside){
   const [x,z]=place(c.x,c.z,c.yaw,-.644,-3.074);
   return {x,z,eye:2.646+c.road+c.kick*.378,yaw:angle,pitch:-.119+c.look-c.tilt*.833}
  }
  return {x:c.x-15.06*sin(angle),z:c.z+15.06*cos(angle),eye:6.657+c.road*.69+c.kick,yaw:angle,pitch:-.348+c.look-.52*c.tilt}
 }
 if(c.inside){
  let [x,z]=place(c.x,c.z,c.yaw,-.326,.115);
  return {x,z,eye:1.388+c.road+c.kick*.49,yaw:angle,pitch:-.082+c.look-c.tilt*.87+c.kick*.206}
 }
 let dist=7.92;
 const backX=-sin(angle),backZ=cos(angle);
 for(let o of solids){
  if(o===c.body||o.y0>3.78||o.y1<2.1||hypot(o.x-c.x,o.z-c.z)>o.r+8)continue;
  for(let t=2.55;t<dist;t+=.42){
   let dx=c.x+t*backX-o.x,dz=c.z+t*backZ-o.z;
   if(abs(dx*o.c+dz*o.s)<o.w+.24&&abs(dz*o.c-dx*o.s)<o.d+.24){dist=max(2.45,t-.48);break}
  }
 }
 const h=3.63+min(.42,abs(c.speed)*.015)+c.road*.44+c.kick;
 return {x:c.x+dist*backX,z:c.z+dist*backZ,eye:h,yaw:angle,pitch:-.185+c.look-c.tilt*.43+c.kick*.055-(7.92-dist)*.072}
}


// Reifen und Federung. Die 20-m-Textur besteht aus vier 5-m-Platten pro Richtung.
function joint(x,z,X,Z,axle,v,dt,delay,onHit){
 if(v<.55)return;
 for(let [a,b,q,r,limit,other] of [[x,X,z,Z,1200,25],[z,Z,x,X,25,1200]]){
   let i=floor(a/5),j=floor(b/5);
   if(i===j||abs(b-a)<.000001)continue;
   let line=max(i,j)*5,t=(line-a)/(b-a);
   if(abs(line)>limit||abs(lerp(q,r,t))>other)continue;
   let f=(abs(line)===limit?1.41:max(i,j)%2===0?1:.40)*(.94+.12*sin(line*8.15));
   let force=f*clamp((v+.3)/10,.08,1.19)*car.strength;
   if(axle===1)car.frontV+=force*.79;else car.rearV+=force*.72;
   car.kick=clamp(car.kick+(axle===1?.027:-.017)*force,-.065,.065);
   if(onHit&&force>0)onHit(axle,force,delay+clamp(t,0,1)*dt)
 }
}
function driveStep(dt,delay=0,onHit){
 const c=car,old=c.speed;
 let u=clamp(down("KeyW")-down("KeyS")-stickY,-1,1);
 let turn=clamp(down("KeyD")-down("KeyA")+stickX,-1,1);
 if(c.sweeper&&c.autoStop&&(u<0||abs(turn)>.05))c.autoStop=false;
 if(c.sweeper&&c.autoStop&&c.x>=1161){
    u=0;
    if(old<=0&&!down("KeyW")&&stickY>=0)c.autoStop=false
 }
 const hard=!!down("Space")||c.brakeTouch||c.sweeper&&c.autoStop&&c.x>=1161;
 const asphaltHere=abs(c.z)<=25&&abs(c.x)<=1200;
 const gravel=!asphaltHere&&!paved(c);
 let braking=hard||u*old<-.01;
 c.braking=braking;c.throttle=braking?0:abs(u);
 const coast=gravel?3.7:1.04;
 if(braking||abs(u)<.015){
  c.speed=Math.sign(old)*max(0,abs(old)-dt*(hard?14.4:braking?10.3:coast+.0014*old*old))
 }else{
   const maxV=gravel?12.5:u>0?(c.sweeper?25:43):11;
   let acc=u>0?(c.sweeper?4.17:6.18):4.7;
   c.speed+=u*clamp(acc*(1-(old/maxV)**2),-5.7,6.3)*dt;
   c.speed=clamp(c.speed,-11,43)
 }
 driveway(c);
 const v=abs(c.speed);
 let target=turn*(.591/(1+.0125*v*v));
 c.steer=lerp(c.steer,target,1-Math.exp(-dt*8.7));
 let Y=c.yaw+c.speed*dt*Math.tan(c.steer)/(c.sweeper?5.241:wheelBase);
 let X=c.x+sin(Y)*c.speed*dt,Z=c.z-cos(Y)*c.speed*dt;
 if(!carClear(X,Z,Y)){
   if(v>1&&onHit)onHit(0,.82,delay);
   c.speed=0;c.steer=0;c.throttle=0;c.braking=true;X=c.x;Z=c.z;Y=c.yaw
 }else{
   for(let axle of [1,-1]){
     let d=c.sweeper?(axle>0?2.793:-2.36):wheelBase*.5*axle;
     joint(c.x+d*sin(c.yaw),c.z-d*cos(c.yaw),X+d*sin(Y),Z-d*cos(Y),axle,v,dt,delay,onHit)
   }
 }
 c.spin+=c.speed*dt/(c.sweeper?.624:.36);c.x=X;c.z=Z;c.yaw=Y;
 for(let a of ["front","rear"]){
   c[a+"V"]+=(-420*c[a]-21*c[a+"V"])*dt;c[a]+=c[a+"V"]*dt
 }
 c.kick*=Math.exp(-dt*27);
 let rough=gravel?.013:asphaltHere?.0045:.002;
 let fine=rough*(sin(X*4.85+1.6*Z)+.61*sin(X*2.15+Z*5.7))*min(1,v/13)*c.strength;
 c.road=(c.front+c.rear)*.65+fine;
 let load=clamp((c.speed-old)/dt,-10,8);
 c.tilt=lerp(c.tilt,(c.rear-c.front)/wheelBase-load*.0028,1-Math.exp(-dt*17));
 c.lean=lerp(c.lean,Math.tan(c.steer)*v*v*.0015,1-Math.exp(-dt*8.5));
 c.gear=c.speed<-.035?-1:v<.035?0:min(5,1+floor(v/8.9));
 if(down("ArrowLeft")||down("ArrowRight")){
   c.orbit+=dt*1.65*(down("ArrowRight")-down("ArrowLeft"));c.lookTimer=1
 }
 c.lookTimer-=dt;
 if(c.lookTimer<=0&&v>.6){
   c.orbit*=Math.exp(-dt*3.25);c.look*=Math.exp(-dt*3.25)
 }
 syncPlayer()
}
function runCar(dt,onHit){
 let steps=Math.ceil(dt*120);
 for(let i=0;i<steps;i++)driveStep(dt/steps,i*dt/steps,onHit)
}
let motor=null;
function vehicleSound(){
 if(!ac||!master||!noise)return;
 let t=ac.currentTime;
 if(!motor){
  if(!car.drive)return;
  let output=ac.createGain(),muffler=ac.createBiquadFilter(),wheels=ac.createGain(),hum=ac.createGain();
  output.gain.value=0;muffler.type="lowpass";muffler.frequency.value=290;
  muffler.connect(hum).connect(output);output.connect(master);
  let cylinders=[];
  for(let n of [1,1.011,2.002,3.015]){
    let o=ac.createOscillator(),v=ac.createGain();v.gain.value=.5/n;
    o.type=n<2?"triangle":"sine";o.frequency.value=32*n;o.connect(v).connect(muffler);o.start();cylinders.push([o,n])
  }
  let source=ac.createBufferSource(),filter=ac.createBiquadFilter();
  source.buffer=noise;source.loop=true;filter.type="lowpass";filter.frequency.value=1300;
  wheels.gain.value=0;source.connect(filter).connect(wheels).connect(output);source.start();
  motor={cylinders,hum,wheels,output,filter,muffler}
 }
 if(motor.muted===!car.drive&&!car.drive)return;
 motor.muted=!car.drive;motor.output.gain.setTargetAtTime(car.drive?1:0,t,.042);
 if(!car.drive)return;
 let speed=abs(car.speed),part=speed/43;
 let note=(29+min(1,speed/9)*34+(speed%8.9)*5+part*21+car.throttle*10)*(car.sweeper?.681:1);
 motor.hum.gain.setTargetAtTime(.063+car.throttle*.052,t,.075);
 motor.muffler.frequency.setTargetAtTime(181+part*255+car.throttle*89,t,.085);
 for(let [o,n] of motor.cylinders)o.frequency.setTargetAtTime(n*note,t,.082);
 motor.wheels.gain.setTargetAtTime(.096*part+.017*min(speed/4,1),t,.102);
 motor.filter.frequency.setTargetAtTime(710+part*2306,t,.13)
}
// Vorder- und Hinterachse werden mit ihren eigenen Zeitstempeln ins Audiosignal gemischt.
function thump(axle,force,when){
 if(!ac||!master||!noise||ac.state!=="running")return;
 let t=ac.currentTime+.008+when,o=ac.createOscillator(),g=ac.createGain();
 let peak=min(force,1.5)*(axle===1?.345:.275);
 o.type="sine";o.frequency.setValueAtTime(axle===1?138:109,t);o.frequency.exponentialRampToValueAtTime(axle===1?53:43,t+.064);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+.004);
 g.gain.exponentialRampToValueAtTime(.0001,t+.142);
 o.connect(g).connect(master);o.start(t);o.stop(t+.148);
 let src=ac.createBufferSource(),tg=ac.createGain(),lp=ac.createBiquadFilter();
 src.buffer=noise;lp.type="lowpass";lp.frequency.value=axle===1?893:628;
 tg.gain.setValueAtTime(.0001,t);tg.gain.linearRampToValueAtTime(peak*2.23,t+.002);tg.gain.exponentialRampToValueAtTime(.0001,t+.086);
 src.connect(lp).connect(tg).connect(master);src.start(t,.3+Math.random()*1.63);src.stop(t+.11)
}
