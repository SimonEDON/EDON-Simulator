"use strict";
const ramp={x:-240,z:740,a:.306};
const ap=(u,v)=>place(ramp.x,ramp.z,ramp.a,u,v);
const rel=(x,z)=>local(ramp.x,ramp.z,ramp.a,x,z);
const paintYellow=0xf5bd26, markWhite=0xf6f5eb;
let grass,concrete,asphalt,steelplate,solar,paint,forest=[],softSpot,canopy,panes;
function noiseMat(size,r,g,b,rough,grassland=false){
 return paper(size,size,(c,w,h)=>{
  let data=c.createImageData(w,h),p=data.data;
  let noise=new Float32Array(w*h);
  for(let n=4;n<size;n*=2){
    let table=Float32Array.from({length:n*n},()=>random()-.5);
    let wave=(i,j)=>table[(i&(n-1))+n*(j&(n-1))];
    for(let j=0;j<h;j++){
     let z=j*n/h,y=floor(z),v=z-y;
     for(let i=0;i<w;i++){
      let x=i*n/w,a=floor(x),u=x-a;
      noise[i+j*w]+=lerp(lerp(wave(a,y),wave(a+1,y),u),lerp(wave(a,y+1),wave(a+1,y+1),u),v)*rough*(n>64?.81:.66)
     }
    }
  }
  for(let i=0;i<w*h;i++){
    let l=noise[i]+(random()+random()-1)*rough*1.8;
    p[i*4]=r+l*(grassland?1.38:1);p[i*4+1]=g+l;p[i*4+2]=b+l*(grassland?.62:1);p[i*4+3]=255
  }
  c.putImageData(data,0,0);
  if(grassland){
   for(let i=0;i<9;i++){
     c.fillStyle=i%2?"#ded7890e":"#2d4d200e";c.fillRect(0,i*h/9,w,h/9)
   }
   for(let i=0;i<177000;i++){
    let x=random()*w,y=random()*w;
    c.fillStyle=i%2?"rgba(53,61,24,.34)":"rgba(220,210,111,.29)";
    c.fillRect(x,y,range(.4,2.1),range(1,6))
   }
   return
  }
  if(size<1024)return;
  for(let i=0;i<160;i++){
   let x=random()*w,y=random()*h,s=range(3,34);
   let g=c.createRadialGradient(x,y,0,x,y,s);
   g.addColorStop(0,i%3?"#39343228":"#fff7e025");g.addColorStop(1,"#48423d00");c.fillStyle=g;c.fillRect(x-s,y-s,2*s,2*s)
  }
  for(let i=0;i<780;i++){
   let x=random()*w,y=random()*h;
   c.fillStyle=i%2?"#231c1915":"#e6e2d41d";
   c.fillRect(x,y,.76,range(1,74))
  }
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   let x=i*w/4,y=j*h/4,D=w/4;
   c.fillStyle=(random()<.5?"rgba(22,19,15,":"rgba(255,249,241,")+range(.013,.094)+")";c.fillRect(x,y,D,D);
   for(let k=0;k<2;k++){
    c.save();c.translate(x,y);if(k)c.rotate(pi/2);
    c.fillStyle="rgba(38,33,27,.15)";c.fillRect(0,-2.8,D,5.6);
    c.fillStyle="rgba(48,46,43,.71)";c.fillRect(0,-.8,D,1.58);
    c.fillStyle="rgba(255,246,233,.31)";c.fillRect(0,1.1,D,.78);
    c.fillStyle="rgba(34,30,25,.137)";c.fillRect(0,-6,D,12);
   for(let l=0;l<60;l++){
     c.fillStyle="rgba(45,40,39,.33)";c.fillRect(random()*D,range(-1.6,1.2),range(.5,6),range(.1,2))
    }
    if(random()<.36){
     c.strokeStyle="rgba(47,44,40,.5)";c.lineWidth=.9;c.beginPath();let X=random()*D,Y=0;c.moveTo(X,Y);
     for(let q=0;q<32;q++){X+=range(-3,6);Y+=range(-1,5);c.lineTo(X,Y)}
     c.stroke()
    }
    c.restore()
   }
  }
  for(let i=0;i<520;i++){
   let x=random()*w,y=random()*h,s=range(.5,11);
   c.fillStyle="rgba(48,41,33,"+range(.04,.16)+")";c.beginPath();c.ellipse(x,y,s,s*range(.21,.98),random()*pi,0,2*pi);c.fill()
  }
 })
}
function vegetation(pine){
 return paper(512,512,(g,w,h)=>{
  let tufts=[];
  function branch(x,y,a,l,t,n){
   let X=x+cos(a)*l,Y=y+sin(a)*l;
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=t;g.strokeStyle=n>4?"#493d2d":"#423923";g.stroke();
   if(n<3)tufts.push([X,Y,range(8,23),range(-.16,.19)]);
   if(!n)return;
   branch(X,Y,a-range(.19,.62),l*range(.58,.8),t*.72,n-1);
   branch(X,Y,a+range(.19,.68),l*range(.61,.8),t*.77,n-1)
  }
  if(pine){
   g.fillStyle="#463a2c";g.fillRect(251,63,9,450);
   for(let i=0;i<64;i++){
    let z=i/64;
    branch(256,55+z*341,i%2?pi-.21:.21,6+z*range(33,59),3,3)
   }
  }else{
   branch(256,516,-pi/2,126,16,6);
   for(let i=-2;i<=2;i++)branch(256,365,-pi/2+i*.43,range(80,115),10,6)
  }
  let green=range(.8,1.1),yellow=range(.79,1.14);
  for(let pass=0;pass<2;pass++)for(let [x,y,size,br] of tufts){
   if(x<26||x>w-26||y<28||y>463)continue;
   let b=clamp(br+.32+.52*(1-y/h)+.22*x/w,.4,1.1);
   for(let k=0;k<28;k++){
    let a=random()*2*pi,r=size*sqrt(random()),u=cos(a)*r,v=sin(a)*r;
    let f=(b+.31*(u-v)/size+range(-.18,.16))*(pass?.99:.57);
    g.fillStyle="rgb("+floor(85*f*yellow)+","+floor(112*f*green)+","+floor(50*f)+")";
    let rad=pass?range(.8,4.2):range(2,7);
    g.beginPath();g.ellipse(x+u,y+v,rad,rad*.71,a,0,2*pi);g.fill()
   }
  }
 },1)
}
function materials(){
 concrete=noiseMat(1024,166,161,153,19);
 asphalt=noiseMat(1024,112,110,108,17);
 grass=noiseMat(1024,122,136,70,19,true);
 paint=noiseMat(256,240,240,240,17);
 const g=paint.source.getContext("2d");for(let n=0;n<1850;n++){
  g.fillStyle=n%2?"#655e5138":"#3f474f20";
  g.fillRect(random()*256,random()*256,range(.12,2.9),range(.23,1.9))
 }
 steelplate=paper(256,256,(g,w,h)=>{
   g.fillStyle="#d6dbdd";g.fillRect(0,0,w,h);
   for(let i=0;i<w;i+=16){
    g.fillStyle="#a5abad";g.fillRect(i,0,3,h);g.fillStyle="#e9ebed";g.fillRect(i+3,0,3,h)
   }
   g.fillStyle="#8e9399";g.fillRect(0,0,w,1.5)
 });
 solar=paper(256,256,(g,w,h)=>{
   g.fillStyle="#283f5b";g.fillRect(0,0,w,h);
   for(let i=0;i<=w;i+=8){
    g.fillStyle=i%64?"#425578":"#bfc4c8";let d=i%64?.7:2;
    g.fillRect(i,0,d,h);g.fillRect(0,i,w,d)
   }
 });
 // Glasflächen mit Horizontreflexion und Lichtverlauf
 canopy=paper(512,256,(c,w,h)=>{
   const q=c.createLinearGradient(0,0,0,h);
   for(let [t,col] of [[0,"#153042"],[.28,"#30516b"],[.51,"#7093ad"],[.61,"#95b3c6"],[.68,"#233448"],[.72,"#132030"],[1,"#39464e"]])q.addColorStop(t,col);
   c.fillStyle=q;c.fillRect(0,0,w,h);
   for(let i=0;i<w;i++){
    let y=164+4*sin(i/27)+4*sin(i/12)+2*cos(i/4)+1.4*cos(i/1.76);
    c.fillStyle="#1d2e39b0";c.fillRect(i,y,1,183-y)
   }
   for(let j=0;j<4;j++){
    c.fillStyle="#0c141c6e";c.beginPath();c.roundRect(24+127*j,132,71,96,23);c.fill();
    c.fillStyle="#0c141c36";c.fillRect(42+j*127,210,41,46);
    c.fillStyle="#b9d1db26";c.fillRect(9+127*j,0,3,242)
   }
   for(let i=0;i<6;i++){
    c.fillStyle="#e1f4ff1b";c.beginPath();c.moveTo(i*109-24,0);c.lineTo(i*109+11,0);c.lineTo(i*109-48,253);c.lineTo(i*109-65,253);c.fill()
   }
 });
 panes=paper(256,256,(c,w,h)=>{
   let grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,"#435867");grad.addColorStop(.33,"#718789");
   grad.addColorStop(.71,"#8a9b98");grad.addColorStop(.83,"#526963");grad.addColorStop(1,"#7c8583");
   c.fillStyle=grad;c.fillRect(0,0,w,h);
   for(let i=0;i<32;i++){
    c.fillStyle="rgba(220,237,240,"+(.03+.04*cos(i*24))+")";c.fillRect(i*8,0,3,h)
   }
   c.fillStyle="#172a3d45";c.beginPath();c.moveTo(81,0);c.lineTo(99,0);c.lineTo(12,245);c.lineTo(0,245);c.fill();
   c.fillRect(0,169,256,2);c.fillRect(180,0,4,256);
   c.fillStyle="#fff9ef40";c.fillRect(0,0,5,h)
 });
 for(let i=0;i<5;i++)forest.push(vegetation(i>=3));
 softSpot=paper(128,128,(g,w,h)=>{
  let d=g.createRadialGradient(64,64,2,64,64,64);d.addColorStop(0,"#151814ac");d.addColorStop(1,"#18191800");
  g.fillStyle=d;g.fillRect(0,0,w,h)
 },2)
}
function road(points,width,base,texture,repeat,level){
 // Gemeinsame Eckpunkte erhalten die durchgehende Textur entlang der Kurven.
 let last,D=0;
 for(let i=0;i<points.length;i++){
  const p=points[i],a=points[max(0,i-1)],b=points[min(points.length-1,i+1)];
  let ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
  let side=s=>[p[0]-sin(ang)*width*s/2,level,p[1]+cos(ang)*width*s/2];
  let L=side(-1),R=side(1),d=hypot(p[0]-a[0],p[1]-a[1]);
  if(last){quad(last[0],L,R,last[1],base,texture,d/repeat,width/repeat,D/repeat,0);D+=d}
  last=[L,R]
 }
}
function arc(arr,a,b,c,n=18){
 for(let i=1;i<=n;i++){
  let t=i/n;arr.push(a.map((x,j)=>x*(1-t)**2+2*b[j]*t*(1-t)+t*t*c[j]))
 }
}
const taxi=[ap(151,-8),ap(-158,-8)];
arc(taxi,taxi.at(-1),ap(-212,-8),[-498,634]);
taxi.push([-924,417]);
arc(taxi,taxi.at(-1),[-978,392],[-1006,345]);
taxi.push([-1146,97]);
arc(taxi,taxi.at(-1),[-1199,0],[-1079,0],28);
const taxiDistance=(x,z)=>{
 let d=1e6;
 for(let i=1;i<taxi.length;i++){
  let [u,v]=taxi[i-1],[X,Z]=taxi[i],a=X-u,b=Z-v,t=clamp(((x-u)*a+(z-v)*b)/(a*a+b*b),0,1);
  d=min(d,(x-u-a*t)**2+(z-v-b*t)**2)
 }return sqrt(d)
};
function paving(){
 begin();
 rectangle(0,-.045,0,5600,4700,0xffffff,grass,0,420,352.5);
 rectangle(0,.004,0,2400,50,0xe1e3e5,concrete,0,120,2.5);
 road(taxi,14.3,0xeeeae4,concrete,20,-.009);
 road(taxi,.274,0x645d4e,paint,2,.011);
 road(taxi,.19,paintYellow,paint,2,.014);
 end();
 begin(ramp.x,ramp.z,ramp.a);
 rectangle(0,0,0,320,70,0xffffff,concrete,0,16,3.5);
 rectangle(-215,-.003,-5,110,87.27,0xf2f2ef,concrete,0,5.5,4.3635);
 rectangle(-32,.001,54,86,40,0xeeeae8,concrete,0,4.3,2);
 rectangle(94,-.003,-38,22,10,0xffffff,concrete,0,1.1,.5);
 for(let v of [-32,32])rectangle(0,.008,v,317,.115,markWhite,paint,0,160,.12);
 for(let u of [-120,-38,-12,2,56,83,121,-191,-245]){
  let route=[[u+10,-8]];arc(route,[u+10,-8],[u,-8],[u,2]);route.push([u,14.3]);
  road(route,.193,0x706656,paint,2,.013);
  road(route,.146,paintYellow,paint,2,.016);
  rectangle(u,.017,8.1,3.3,.127,paintYellow,paint);rectangle(u,.017,14.3,2.4,.15,paintYellow,paint)
 }
 for(let i=0;i<20;i++){
  let u=range(-157,145),v=range(-24,28);
  rectangle(u,.021,v,range(.08,.27),range(1.1,5.3),0x6f7072,softSpot,range(0,pi))
 }
 end();
 begin();
 // Weiße Schwellenbalken, Zielpunkte und Aufsetzzonen aus beiden Richtungen.
 for(let dir of [1,-1]){
   let x=-dir*1200;
   let m=(d,z,l,w,c=markWhite)=>rectangle(x+dir*d,.012,z,l,w,c,paint,0,max(.25,l*.4),max(.15,w*.4));
   m(1,0,1.5,49);
   for(let s of [-1,1]){
    for(let i=0;i<6;i++)m(21,(2.75+i*3.35)*s,30,1.81);
    m(319,10*s,45,6);
    for(let [d,n] of [[151,3],[450,2],[600,2],[750,1],[900,1]])for(let q=0;q<n;q++)m(d,(8.86+q*3.1)*s,22.5,1.8);
    m(600,24.45*s,1200,.38)
   }
   let num=word(dir===1?"08":"26",null,"#f4f4ed",512,512,800);
   rectangle(x+dir*62,.016,0,17,25,0xffffff,num,dir*pi*.5);
   for(let d=104;d<1200;d+=60)m(d,0,30,.87);
   for(let j=0;j<74;j++){
     let d=range(213,540);
     rectangle(x+dir*d,.022,(j%2?1:-1)*range(2.62,5.21),range(12,135),range(.18,.69),0x808080,softSpot,range(-.018,.018))
   }
 }
 end();
 for(let side of [-1,1]){
  for(let i=-1200;i<=1200;i+=60){
   if(side>0&&i===-1140)continue;
   begin(i,side*26.6,0,0,250);
   box(0,.041,0,.49,.082,.48,0xb7b2aa);rod([0,.081,0],[0,.32,0],.065,0xfcbb31);rod([0,.32,0],[0,.432,0],.103,0xfffcde,.061);
   end()
  }
  for(let i=-20;i<=20;i+=4){
   begin(side*1202,i,0,0,310);
   rectangle(-.092,-.018,.068,.8,.58,0xb7b8ab,softSpot);
   box(0,.005,0,.412,.086,.371,0x9a9994);
   rod([0,.021,0],[0,.106,0],.133,0xd18c28,.09);
   rod([0,.106,0],[0,.228,0],.034,0xefaf29);
   rod([0,.217,0],[0,.262,0],.103,0x282f38,.098,10);
   rod([0,.261,0],[0,.328,0],.096,0x49ad98,.063,10);
   rod([0,.33,0],[0,.352,0],.063,0x596068,.066,10);end()
  }
  for(let k=0;k<4;k++){
   begin(side*882,-side*(39+k*8),0,0,470);
   box(0,.107,0,2,.214,1.72,0xaea698);
   box(0,.562,0,1.041,.561,1.43,0xe5e8e2);
   box(side*.534,.581,0,.063,.335,1.322,0x261d1e);
   for(let j=-1;j<=1;j++)box(side*.576,.579,j*.36,.056,.12,.28,k<2?0xfef5bc:0xf6482a);
   collide(0,0,1.14,1.45,0,0,.88);end()
  }
 }
 // Haltepunkt vor Piste 08.
 begin(-1146,97,1.057);
 for(let i=0;i<4;i++){
   if(i<2)for(let v=-6.54;v<7;v+=1.67)rectangle(i*.4,.014,v,.194,.94,paintYellow);
   else rectangle(i*.4,.014,0,.194,14,paintYellow)
 }
 end()
}

