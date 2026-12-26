"use strict";
const pv=[];
function solarRow(x,z,X){
 if(X-x<12)return;
 for(let a=x;a<X;a+=92){
  let b=min(X,a+91.4);
  pv.push([a,z,b]);
  begin(a,z,0,0,1680);
  let length=b-a;
  quad([0,2.1,-2.14],[length,2.1,-2.14],[length,.7,2.14],[0,.7,2.14],0xffffff,solar,length/4.2,1);
  quad([0,2.1,-2.14],[length,2.1,-2.14],[length,1.96,-2.14],[0,1.96,-2.14],0x8c98a2);
  quad([0,.69,2.14],[length,.69,2.14],[length,.564,2.14],[0,.564,2.14],0x8c959b);
  rectangle(length/2,-.028,.77,length,4.52,0x697047);
  for(let i=1;i<length;i+=9){
    quad([i,0,0],[i+.17,0,0],[i+.17,1.46,0],[i,1.46,0],0x67696a)
  }
  collide(length*.5,0,length,4.28);end()
 }
}
function landscape(){
 for(let z=108;z<681;z+=9.65){
  let left=z<358?-1115+(z-100)*.581:-958+(z-358)*2.01;
  if(z>312&&z<480)left+=53;
  let right=1128-(z-108)*1.995;
  if(z>585)left+=34;
  if(z<160)left=max(left,-1065);
  solarRow(left,z,right);
 }
 for(let z=-107;z>=-253;z-=9.65){
   solarRow(-1367,z,359);solarRow(z< -208?411:381,z,1280);
 }
 for(let z=-263;z>=-435;z-=9.65){
   solarRow(-1217+(abs(z)-263)*2.75,z,229);
   solarRow(527,z,1052+(z+263)*1.6)
 }
 for(let z=-111;z<138;z+=10){
  solarRow(-1541+abs(z)*.375,z,-1287);if(abs(z-43)>12)solarRow(1287,z,1497-abs(z)*.49)
 }
 begin();rectangle(0,-.021,-256,2260,10,0xd3cfc6,asphalt,0,113,.5);

 rectangle(118,-.024,718,640,8,0xffffff,asphalt,-.915,32,.4);
 rectangle(-334,-.021,816,732,7.8,0xdbd6cb,asphalt,.322,36,.4);end();
 // Baumgruppen rund um die Flugbetriebsflächen, mit freier Sicht an beiden Bahnenden.
 function trees(x,z,X,Z,count,spread,size=1,solid=false){
  for(let i=0;i<count;i++){
   let k=i/count,xx=lerp(x,X,k)+range(-spread,spread),zz=lerp(z,Z,k)+range(-spread,spread);
   if(xx>1250&&abs(zz-43)<20||onLane(xx,zz,6.5)||hangars.some(h=>abs(xx-h.x)<19&&abs(zz-h.z)<19))continue;
   if(xx> -684&&xx< -586&&zz>584&&zz<961)continue;
   let [u,v]=rel(xx,zz);
   if(abs(u+32)<41&&v>30&&v<89||abs(u)<168&&abs(v)<34||abs(zz)<62&&abs(xx)<1420)continue;
   let h=range(8,21)*size,m=floor(random()*forest.length),w=h*(m>=3?.78:1.04),a=range(0,pi);
   begin(xx,zz,0,0,2450);
   sign(0,h*.5-.2,0,w,h,forest[m],a);
   sign(0,h*.5-.15,0,w,h,forest[m],a+pi*.5,0xedf2ed);
   if(solid){collide(0,0,.39,.39);rectangle(-2,-.019,1.22,w*.85,h*.69,0x8d9374,softSpot,-.41)}
   end()
  }
 }
 trees(-1640,-410,-1565,680,284,50,1.24);
 trees(-1610,626,-234,1052,314,44,1.06);
 trees(-1846,-588,1477,-691,550,77,1.29);
 trees(1571,-577,1677,370,211,38,1.13);
 trees(1437,212,65,963,364,42,1.03);
 trees(128,999,-196,980,110,42,1);
 trees(...ap(-307,76),...ap(-96,69),95,15,.94,true);
 trees(...ap(-87,64),...ap(132,76),88,18,1.09,true);
 trees(...ap(140,46),...ap(201,78),63,13,.92,true);
 trees(-968,568,-538,824,113,23,.94,true);
 trees(38,737,467,458,119,21,.69);
 trees(-1204,-530,-770,-476,130,17,.94);
 // Wenige unterschiedliche Grasbüschel als Alpha-Schnitt am Rand des Betons.
 let clump=paper(256,128,(g,w,h)=>{
  for(let i=0;i<560;i++){
   let x=random()*w;
   g.strokeStyle=["#a2a14e","#7c893b","#b5aa59","#65682c","#919441"][i%5];
   g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x,86,x+range(-28,29),128-random()**2*99);
   g.lineWidth=range(.66,2.37);g.stroke()
  }
 },1);
 for(let s of [-1,1]){
  begin(ramp.x,ramp.z,ramp.a,0,94);
  for(let u=-159;u<159;u+=range(.57,2)){
   if(s>0&&abs(u+36)<46||s<0&&abs(u-94)<12)continue;
   sign(u,.091,35.092*s,range(.82,2.51),range(.21,.56),clump,range(-.17,.17))
  }
  end();
  for(let x=-1180;x<1200;x+=65){
   begin(x,25.39*s,0,0,54);
   for(let i=0;i<58;i++)sign(range(-33,33),.054,range(-.16,4)*s,range(.61,1.53),range(.155,.325),clump,range(-.66,.66));
   end()
  }
 }
}
// Texturgleiche Teile räumlich bündeln. Sie werden als eine Gruppe ausgeblendet.
function optimize(){
 let bins=new Map(),fixed=[];
 for(let b of batches){
  if(b.dynamic||b.rr>66||b.mat.style===2&&b.mat!==softSpot||b.mat.style===3){fixed.push(b);continue}
  let l=b.maxD-b.rr,step=l<180?42:l<600?76:214;
  let key=[floor(b.cx/step),floor(b.cz/step),b.mat.id,Math.round(l)].join("/");
  if(!bins.has(key))bins.set(key,[]);
  bins.get(key).push(b)
 }
 for(let parts of bins.values()){
  if(parts.length<2){fixed.push(parts[0]);continue}
  let arr=new Float32Array(parts.reduce((v,p)=>v+p.arr.length,0)),offset=0;
  let cx=0,cz=0,rr=0,maxD=0;
  for(let b of parts){arr.set(b.arr,offset);offset+=b.arr.length;cx+=b.cx;cz+=b.cz}
  cx/=parts.length;cz/=parts.length;
  for(let b of parts){
   let d=hypot(cx-b.cx,cz-b.cz);
   rr=max(rr,d+b.rr);maxD=max(maxD,d+b.maxD)
  }
  fixed.push({arr,cx,cz,rr,maxD,mat:parts[0].mat})
 }
 batches.length=0;
 const order=t=>t.style===2?3:t.style===3?2:t.style;
 batches.push(...fixed.sort((a,b)=>order(a.mat)-order(b.mat)||a.mat.id-b.mat.id))
}
function wind(t,p){
 for(let obj of moving){
  if(hypot(obj.x-p.x,obj.z-p.z)>120)continue;
  const a=obj.b.arr,o=obj.original;
  for(let i=0;i<a.length;i+=8){
   let k=clamp((o[i]-obj.x-.321)/2.73,0,1);
   a[i+1]=o[i+1]+(.12*sin(t*3.4-k*6)+.159*sin(t*2.15))*k;
   a[i+2]=o[i+2]+(.205*sin(t*2.1-k*4)+.44*sin(t*.71))*k
  }
 }
}
