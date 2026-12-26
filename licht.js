"use strict";
// Lokale Spielzeit, unabhängig von Rechnerzeit oder Internet.
const night={minutes:780,lights:0,dark:0,red:1,green:1,blue:1,fog:[211,227,239],glow:null,points:[],sky:null,skyImage:null};
const smooth=(a,b,x)=>{let k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)};
function lightAt(minutes){
 let h=minutes/60,elevation=min(h-5.8,19.65-h);
 let day=smooth(-1.06,2.24,elevation),warm=Math.exp(-((elevation-.32)**2)/1.01);
 let lamps=1-smooth(-.23,.84,elevation);
 return {minutes,lights:lamps,dark:1-day,warm,red:.123+.877*day+.24*warm,
  green:.165+.835*day+.034*warm,blue:.26+.74*day-.082*warm,
  fog:[22+189*day+102*warm,36+191*day+23*warm,67+172*day-24*warm]}
}
function recolorSky(){
 const t=night.sky,dark=night.dark,warm=night.warm;
 if(dark<.0005&&warm<.002){t.source=night.skyImage}
 else{
  const c=document.createElement("canvas"),w=2048,h=512;c.width=w;c.height=h;
  const g=c.getContext("2d");g.drawImage(night.skyImage,0,0,w,h);
  function color(R,G,B){return "rgb("+floor(R)+","+floor(G)+","+floor(B)+")"}
  let grad=g.createLinearGradient(0,0,0,h);
  const d=1-dark;
  grad.addColorStop(0,color(10+245*d,16+239*d,36+219*d));
  grad.addColorStop(.52,color(16+239*d,21+234*d,40+215*d));
  grad.addColorStop(.876,color(20+235*d+48*warm,27+228*d,51+204*d-31*warm));
  grad.addColorStop(1,color(23+232*d+92*warm,38+217*d+9*warm,69+186*d-21*warm));
  g.globalCompositeOperation="multiply";g.fillStyle=grad;g.fillRect(0,0,w,h);
  g.globalCompositeOperation="lighter";
  let horizon=g.createLinearGradient(0,h*.535,0,h);
  horizon.addColorStop(0,"#00000000");horizon.addColorStop(1,"rgba(39,44,74,"+(.24*dark)+")");
  g.fillStyle=horizon;g.fillRect(0,0,w,h);
  if(warm>.004){
   let x=night.minutes<720?w*.238:w*.758;
   g.save();g.translate(x,h*.979);g.scale(1,.414);
   let glow=g.createRadialGradient(0,0,5,0,0,478);
   glow.addColorStop(0,"#ffca73");glow.addColorStop(.22,"#cc5d26");glow.addColorStop(.65,"#a543210a");glow.addColorStop(1,"#00000000");
   g.globalAlpha=warm;g.fillStyle=glow;g.fillRect(-478,-480,956,1000);g.restore()
  }
  if(dark>.2){
   let seed=412;const pick=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
   for(let i=0;i<3450;i++){
    let x=pick()*w,y=pick()*h,r=pick()**5,k=sin(y/h*pi/2)*smooth(.98,.71,y/h);
    g.fillStyle=pick()>.37?"#c2deff":"#fff7dd";g.globalAlpha=clamp((.22+r*.75)*dark*dark*k,0,1);
    g.fillRect(x,y,.75+r*1.1,.69+r*.95)
   }
   const x=.28*w,y=.713*h;g.globalAlpha=dark*dark;
   const glow=g.createRadialGradient(x,y,3,x,y,76);
   glow.addColorStop(0,"#dbedffeb");glow.addColorStop(.19,"#a8c8f724");glow.addColorStop(1,"#6994ef00");
   g.fillStyle=glow;g.fillRect(x-76,y-76,152,152);
   g.fillStyle="#edf5ff";g.beginPath();g.ellipse(x,y,6.1,5.4,0,0,pi*2);g.fill()
  }
  t.source=c
 }
 t.w=t.source.width;t.h=t.source.height;t.mip=null;t.changed=true
}
function setSun(minutes){
 Object.assign(night,lightAt(minutes));recolorSky()
}
function buildLights(){
 night.sky=batches.find(b=>b.mat.style===3).mat;night.skyImage=night.sky.source;
 const pts=night.points;
 for(let s of [-1,1]){
  for(let i=-1200;i<=1200;i+=60){
   if(s>0&&i===-1140)continue;
   pts.push([i,.416,s*26.6,0xfff1cb,1.08])
  }
  for(let i=-20;i<=20;i+=4)pts.push([s*1202,.324,i,0x47ffab,.88,s]);
  for(let k=0;k<4;k++)pts.push([s*882+s*.631,.579,-s*(39+k*8),k<2?0xfff5e1:0xff3635,1.12,2*s])
 }
 // Blaue Rollwegleuchten außerhalb des Vorfelds
 let distance=0,next=52;
 for(let i=1;i<taxi.length;i++){
  let [x,z]=taxi[i-1],[u,v]=taxi[i],d=hypot(u-x,v-z);
  while(next<distance+d){
   let f=(next-distance)/d;
   for(let s of [-1,1]){
    let a=lerp(x,u,f)-s*8.15*(v-z)/d,b=lerp(z,v,f)+s*8.15*(u-x)/d;
    if(b>26&&rel(a,b)[0]< -270)pts.push([a,.29,b,0x438cff,.81])
   }
   next+=48
  }
  distance+=d
 }
 for(let x of [-52,-43,-21,-12]){
   const [u,v]=ap(x,33.85);pts.push([u,10.22,v,0xffedc1,1.48])
 }
 for(let x of [-4,4]){
   let [u,v]=cabPoint(x,-3.69);pts.push([u,4.126,v,0xffe6ad,.883])
 }
 let [ax,az]=cabPoint(3.62,2);pts.push([ax,6.568,az,0xff3633,.93]);
 const halo=paper(128,128,(g,w,h)=>{
   let grad=g.createRadialGradient(w/2,h/2,0,w/2,h/2,64);
   for(let [r,c] of [[0,"#ffffffff"],[.105,"#ffffffff"],[.14,"#fffffff2"],[.18,"#ffffffaa"],[.26,"#ffffff57"],[.5,"#ffffff20"],[1,"#ffffff00"]])grad.addColorStop(r,c);
   g.fillStyle=grad;g.fillRect(0,0,w,h)
 },4);
 let glow={mat:halo,cx:0,cz:0,rr:4000,maxD:8000,arr:new Float32Array((pts.length+64)*48),dynamic:true,drawCount:0};
 night.glow=glow;batches.push(glow);
 setSun(780)
}
// Die Lichtpunkte laufen durch den Tiefentest der Szene. Entfernte Lampen behalten einen sichtbaren Kern.
function glowForView(v,clock){
 let b=night.glow,arr=b.arr,i=0;
 function lamp(x,y,z,c,size,power=night.lights){
   let X=x-v.x,Y=y-v.y,Z=z-v.z;
   const f=X*v.s-Z*v.r,d=f*v.t+Y*v.q;
   if(d<.17||d>2750||power<.01)return;
   let px=(X*v.r+Z*v.s)*v.f/d,py=(Y*v.t-f*v.q)*v.f/d;
   if(abs(px)>v.w*.5+55||abs(py)>v.h*.5+55)return;
   const radius=size*(.246+min(.9,10.6/d)*.09+d/v.f*max(3.35,7.23-1.42*Math.log10(1+d)))*(.33+.67*sqrt(power));
   const intensity=power*max(.63,1.06-d*.00025);
   let r=(c>>16)*intensity,g=(c>>8&255)*intensity,bl=(c&255)*intensity;
   function pt(u,w){
    let h=radius*u,k=radius*w;
    arr[i++]=x+h*v.r-k*v.s*v.q;arr[i++]=y+k*v.t;arr[i++]=z+h*v.s+k*v.r*v.q;
    arr[i++]=.5+.499*u;arr[i++]=.5-.499*w;arr[i++]=r;arr[i++]=g;arr[i++]=bl
   }
   pt(-1,1);pt(1,1);pt(1,-1);pt(-1,1);pt(1,-1);pt(-1,-1)
 }
 if(night.lights>.01)for(let [x,y,z,c,size,s] of night.points){
   if(abs(s)===1&&(v.x-x)*s<0)c=0xff2524;
   if(abs(s)===2&&(v.x-x)*s<0)continue;
   lamp(x,y,z,c,size)
 }
 if(car.drive&&!car.inside&&!car.sweeper){
  const front=(v.x-car.x)*sin(car.yaw)-(v.z-car.z)*cos(car.yaw)>0;
  for(let s of [-1,1]){
   let [x,z]=place(car.x,car.z,car.yaw,.726*s,front?-2.28:2.273);
   lamp(x,front?.81:.833,z,front?0xfff4cd:0xff3327,front?.81:.58,car.braking&&!front?1:night.lights);
   [x,z]=place(car.x,car.z,car.yaw,.41*s,.225);
   if(!car.private)lamp(x,1.96,z,0xffad22,1.06,.09+.91*max(0,sin(clock*6.92+s*1.52))**6)
  }
 }
 trafficLights(lamp,clock);ifLights(lamp,clock);
 if(estate.enabled){
  const ok=estate.arm>0;
  lamp(home.road+3.43,ok?2.021:2.514,home.gate+1.26,ok?0x42ff9b:0xff331c,1.48,1);
  lamp(home.road-3.114,1.21,home.gate+2.822,ok?0x46ff82:0x5dffff,.52,1);
  if(heli.rpm>.04&&!heli.inside){
    for(let s of [-1,1]){
     const [x,z]=place(heli.x,heli.z,heli.yaw,s*1.951,1.68);
     lamp(x,heli.y+1.28+heli.bank*1.83*s-heli.pitch*1.68,z,s<0?0xff2e1f:0x41ff9e,.96,.58+.42*night.lights)
    }
    const [x,z]=place(heli.x,heli.z,heli.yaw,0,10.92);
    lamp(x,heli.y+5.711-heli.pitch*10.92,z,0xff3426,1.49,.08+.92*max(0,sin(clock*6.28))**8)
  }
 }
 if(flight.active&&flight.t>=0&&flight.more<1.6){
  const f=flight;
  function nav(u,h,q,c,size,power){
   let [x,z]=place(f.x,f.z,f.a,u,q);
   lamp(x,h+f.y-u*f.pitch,z,c,size,power)
  }
  nav(.183,2.284,5.535,0xff3732,.54,.42+.58*night.lights);
  nav(.183,2.284,-5.535,0x38ff9c,.54,.42+.58*night.lights);
  nav(5.18,2.94,0,0xff372a,.74,.03+.97*max(0,sin(clock*5.25))**9);
  if((v.x-f.x)*cos(f.a)+(v.z-f.z)*sin(f.a)<0){
   for(let s of [-1,1])nav(-.526,2.232,s*4.45,0xfff1cc,.794,.345+night.lights*.65)
  }
 }
 b.drawCount=i/8
}

