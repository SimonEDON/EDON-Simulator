"use strict";
// Die Landebahnen liegen auf derselben Achse. Oderblick ist ein fiktiver Platz in der Spielwelt.
const oder={x:6400,z:0,half:750,width:36,name:"Oderblick",short:"ODERBLICK",stand:[6496,117]};
const edon={x:0,z:0,half:1200,width:50,name:"Neuhardenberg",short:"EDON",stand:ap(2,23)};
const region={left:-5650,right:11950,top:-5300,bottom:5300};
const stripAt=(x,z)=>abs(z)<=25&&abs(x)<=1200?edon:abs(z)<=18&&abs(x-oder.x)<=750?oder:null;
const atOder=p=>abs(p.x-oder.x)<1090&&abs(p.z)<530;
function oderPaved(p){
 const x=p.x-oder.x,z=p.z;
 return abs(x)<751&&abs(z)<18.3||z>10&&z<100&&[0,-682,682].some(u=>abs(x-u)<9)||
   abs(x)<690&&abs(z-89)<8||abs(x)<170&&z>84&&z<165
}
const blades=[];
function fieldTiles(){
 const crops=["#88934b","#778240","#93804e","#a3a057","#627a40","#8d9852","#78783f","#b4a066","#b3a767","#8e974e"];
 return paper(1024,1024,(g,w,h)=>{
  g.fillStyle="#627338";g.fillRect(0,0,w,h);
  for(let ix=0;ix<w;ix+=256){
   let j=0;
   while(j<1024){
    let d=min(1024-j,Math.round(range(98,355)));
    g.save();g.translate(ix,j);
    g.fillStyle=crops[floor(random()*crops.length)];g.fillRect(1,1,253,d-2);
    g.fillStyle="#4a482033";
    if(random()>.46)for(let k=4;k<254;k+=13){g.fillRect(k,5,1.3,d-10);g.fillRect(k+3,5,1,d-10)}
    else for(let k=4;k<d-4;k+=14){g.fillRect(4,k,248,1.3);g.fillRect(4,k+3,248,1)}
    g.strokeStyle="#f1dd9f39";g.lineWidth=2;g.strokeRect(4,4,247,d-8);
    for(let k=0;k<33;k++){
     let x=range(16,235),y=range(5,d-4),r=range(6,40),s=g.createRadialGradient(x,y,0,x,y,r);
     s.addColorStop(0,k%2?"#5750232d":"#fbdf821f");s.addColorStop(1,"#a2976200");
     g.fillStyle=s;g.fillRect(x-r,y-r,2*r,2*r)
    }
    g.restore();j+=d
   }
  }
  for(let j=0;j<39000;j++){
   g.fillStyle=j%3?"#43381f28":"#ffdd9740";g.fillRect(range(0,w),range(0,h),range(.5,2.95),range(.7,3.8))
  }
 })
}
function grove(x,z,X,Z,n,spread){
 begin((x+X)/2,(z+Z)/2,0,0,2080);
 for(let i=0;i<n;i++){
  const t=i/n,h=range(7,18),u=lerp(x,X,t)+range(-spread,spread)-(x+X)/2,v=lerp(z,Z,t)+range(-spread,spread)-(z+Z)/2;
  for(let a of [.43,1.99])sign(u,h*.49,v,h*.94,h,forest[floor(random()*forest.length)],a,0xe6eee0);
  rectangle(u-h*.37,.017,v+h*.19,1.36*h,.74*h,0x405523,softSpot,-.41)
 }
 end()
}
function village(x,z,a){
 begin(x,z,a,0,2130);
 rectangle(0,-.038,0,308,10,0xdbd6b8,bitumen,0,17,.5);
 for(let i=-6;i<7;i++)for(let s of [-1,1]){
  const X=i*22+range(-1.3,1.3),Z=s*range(19,32),h=range(3.83,6.53),r=[0x9a4933,0x763e32,0x585559,0x994d31][floor(random()*4)];
  box(X,h/2,Z,12,h,9,0xe4ddbd,0,agedCement,6);
  for(let d of [-1,1]){
    quad([X-7,h,Z+5.25*d],[X+7,h,Z+5.25*d],[X+7,h+2.35,Z],[X-7,h+2.35,Z],d>0?r:mult(r,.78));
    quad([X+d*6,h,Z-4.5],[X+d*6,h,Z+4.5],[X+d*6,h+2.35,Z],null,0xd4cbb5);
    for(let j of [-3.6,-.7,3.5])box(X+j,1.93,Z+d*4.52,1.63,1.88,.085,0x445667)
  }
  rectangle(X-h*.73,.015,Z+h*.29,17,11,0x4c532b,softSpot);
  collide(X,Z,12,9,0,0,h+2.31)
 }
 end();grove(x-146,z+49,x+142,z+52,54,10)
}
function windFarm(x,z){
 begin(x,z,0,0,2780);
 rod([0,0,0],[0,78,0],2.42,0xe3e6e4,1.29,11);
 box(0,78,0,11,4,4,0xe8ecef);collide(0,0,5,5,0,0,80);
 for(let i of [12,16,20])rod([0,i,0],[0,i+2.4,0],2.48-i*.014,0xbf4b3b,2.46-i*.014,11);
 end();
 let parts=rig(()=>{
  for(let i=0;i<3;i++){
   const a=pi*2*i/3,p=(r,v)=>[0,r*cos(a)-v*sin(a),r*sin(a)+v*cos(a)];
   rod(p(0,0),p(9,0),1.275,0xe1e7eb,1.46,7);
   for(let [b,t,col] of [[9,28,0xf5f2e8],[28,32,0xc34029],[32,36,0xf2f1e8],[36,40,0xc34029]]){
    const w=r=>2.145-r*.048;
    quad(p(b,-w(b)),p(t,-w(t)),p(t,w(t)),p(b,w(b)),col)
   }
  }
  rod([-2.17,0,0],[.5,0,0],.57,snow,2.05,9)
 },2570);
 blades.push({x,z,parts});night.points.push([x,80.34,z,0xff3d35,1.19])
}
function regionWorld(){
 const crops=fieldTiles();
 begin(3100,0,0,0,4000);
 for(let ix=-9;ix<=9;ix++)for(let iz=-7;iz<=7;iz++){
  rectangle(ix*1536,-.65,iz*1536,1536,1536,0xf2f3ea,crops,0,1,1)
 }
 end();
 // Wasserfläche mit bewachsenem Ufer und kleinen Inseln.
 begin(3920,-660,0,0,3860);
 const edge=(a,k)=>[cos(a)*806*k,(-.318+.044*k),sin(a)*398*k],k=a=>.96+.12*sin(5*a)+.091*cos(3*a);
 for(let i=0;i<96;i++){
  let a=i*pi/48,b=(i+1)*pi/48;
  quad([0,-.341,0],edge(a,k(a)),edge(b,k(b)),null,0x527f89);
  quad(edge(a,k(a)),edge(b,k(b)),edge(b,k(b)+.037),edge(a,k(a)+.037),0x52632e);
  let [u,,v]=edge(a,k(a)+.033);
  for(let j=0;j<5;j++)sign(u+range(-23,23),6,v+range(-14,14),15,14,forest[(i+j)%forest.length],.67*j)
 }
 for(let i=0;i<452;i++){
  const a=range(0,pi*2),[u,,v]=edge(a,range(0,.83)*k(a));
  rectangle(u,-.19,v,range(5,68),range(.3,1.95),0x689296,softSpot)
 }
 end();
 for(let [x,z] of [[2582,483],[2801,601],[3020,454],[4880,-612],[5105,-670],[4754,-821],[7360,582],[7682,718]])windFarm(x,z);
 for(let t of [[2340,-369,.19],[3751,508,-.31],[5132,710,.18],[6060,-719,.52],[7960,-587,.28],[-2627,454,-.19],[-1555,-1149,-.08]])village(...t);
 for(let i=-3;i<11;i++)for(let s of [-1,1]){
   let z=s*range(1200,1740);
   grove(i*823,z,i*823+886,z+range(-200,200),121,62)
 }
 for(let r of [[2322,-271,3102,-523],[3231,482,3590,424],[4198,710,5249,533],[1698,408,2804,829],[5110,-411,6120,-341],[5667,432,6338,547],[7011,509,7546,331],[6791,-399,7493,-474],[8139,682,8713,308],[-2567,-451,-1623,-302]])grove(...r,154,56);
 // Landstraße mit einer durchgehenden, befahrbaren Verbindung beider Plätze.
 const path=smoothRoute([[1241,38],[1395,44],[1655,43],[2044,135],[2451,149],[2846,264],[3767,288],[4047,335],[4570,221],[5072,225],[5696,312],[5824,226],[6152,211],[6202,149],[6265,148]]);
 begin();road(path,9.34,0xbbaf8c,concrete,19,-.036);road(path,7.56,0xf2f2ef,bitumen,19,-.016);
 for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[X,Z]=path[j],d=hypot(X-x,Z-z),a=(X-x)/d,b=(Z-z)/d;
  laneParts.push({x,z,dist:d,u:a,v:b,r:4.2});
  for(let k=3;k<d-4;k+=14)strip(x+a*k,z+b*k,x+a*(k+4),z+b*(k+4),.15,-.002,markWhite,paint)
 }
 end();
 oderGround()
}
function regionStep(t,eye){
 for(let q of blades){
  if(hypot(q.x-eye.x,q.z-eye.z)<2620)moveGroup(q.parts,q.x-6,78,q.z,0,t*1.051+q.x*.42);
  else hideGroup(q.parts)
 }
}

function oderGround(){
 const X=oder.x;
 begin(X,0,0,0,4020);
 rectangle(0,-.076,0,1950,635,0xf0f0d7,grass,0,145,47);
 rectangle(0,-.024,0,1512,44,0xd7d1b3,concrete,0,75.6,2.2);
 rectangle(0,.002,0,1500,36,0xe5e7ee,bitumen,0,79,1.9);
 for(let s of [-1,1]){
  let x=-750*s;
  const mark=(a,z,l,w,c=markWhite)=>rectangle(x+a*s,.016,z,l,w,c,paint,0,l*.12,w*.12);
  mark(750,s*17.53,1500,.28);mark(2,0,1.03,35);
  for(let j=0;j<4;j++)for(let d of [-1,1])mark(15,d*(2.14+j*3.93),19,1.74);
  rectangle(x+48*s,.018,0,15,20,0xffffff,word(s===1?"08":"26",null,"#f8f6e8",512,512,800),s*pi/2);
  for(let d of [-1,1]){
   mark(209,d*8.6,32,4.07);mark(344,d*9.51,15,1.48);
   for(let j=0;j<30;j++)rectangle(x+s*range(145,291),.024,d*range(2,4),range(15,84),.41,0x535453,softSpot,range(-.014,.014))
  }
  for(let j=-750;j<751;j+=50){
   if(s>0&&[0,-682,682].some(n=>abs(j-n)<16))continue;
   box(j,.13,19.5*s,.24,.25,.225,steel);
   night.points.push([X+j,.307,s*19.5,0xffedc2,.88])
  }
  for(let j=-15;j<=15;j+=3)night.points.push([X+x,.29,j,0x50ffa6,.83,-s]);
 }
 for(let d=-672;d<692;d+=48)rectangle(d,.015,0,23,.629,markWhite,paint);
 rectangle(0,-.003,89,1380,16,0xd4d7d4,concrete,0,69,.8);
 rectangle(0,.006,89,1364,.158,paintYellow);
 rectangle(0,.002,126,340,78,0xf4f3e8,concrete,0,17,3.9);
 for(let u of [-682,0,682]){
  rectangle(u,-.004,51,17,78,0xe1e0df,concrete,0,.85,3.9);
  rectangle(u,.011,51,.181,76,paintYellow);rectangle(u,.014,38.5,16,.29,paintYellow);
  for(let d of [-1,1]){
    let corner=[[u,69]];arc(corner,[u,69],[u,89],[u+18*d,89],15);
    road(corner,16,0xe7e6dc,concrete,17,-.012);road(corner,.141,paintYellow,paint,8,.014);
    for(let n of [24,42,61,79])night.points.push([u+X+d*9,.29,n,0x457bff,.786])
  }
 }
 for(let i=-650;i<=650;i+=50)night.points.push([X+i,.283,80,0x4793ff,.867]);
 for(let i of [-125,-91,-54,47,96,134]){
  rectangle(i,.017,104,.14,30,paintYellow);
  rectangle(i,.018,118,4.4,.15,paintYellow);
  rectangle(i,.015,136,18,.138,markWhite)
 }
 // Abstellfläche, orange Fußwege und kleine Leuchten am Flugplatzgebäude.
 rectangle(0,.018,144,321,.168,0xe5b531);
 for(let i=-146;i<148;i+=5)rectangle(i,.019,148,3,.161,markWhite);
 end();
 sock(X-530,-58);sock(X+307,61);
 for(let [i,u] of [-682,0,682].entries())airportSign(X+u+12,39,["A","B","C"][i],pi);
 for(let [i,u] of [-116,-63,121].entries())oderHall(X+u,177,i);
 oderClub(X+10,170);
 for(let [i,u] of [-125,-54,47].entries()){
   const [U,V]=rel(X+u,117);
   (i===1?lowWing:highWing)(U,V,pi*.5-ramp.a+(i-1)*.52,["D-EFLO","D-EBIR","D-EIVO"][i],[0x2f7672,0x793f2a,0x41548a][i],0xd4aa6b)
 }
 for(let u of [-150,-81,54,143]){
  begin(X+u,158,0,128,510);
  rod([0,0,0],[0,9,0],.186,0x414854,.091);box(0,9,-.85,.22,.21,1.95,ink);box(0,8.85,-1.69,1.16,.19,.61,steel);
  box(0,8.75,-1.69,1.07,.05,.56,0xfff4c9,0,utilityWhite);collide(0,0,.42,.42,0,0,9);end();
  night.points.push([X+u,8.72,156.3,0xffefbf,1.37])
 }
 for(let j=-12;j<=12;j++)if(abs(j)>5)grove(X+j*64,280,X+j*64+62,279,11,7)
}
function oderHall(x,z,j){
 begin(x,z,0,256,1720);
 const edge=0x663426,color=[0xa63d27,0x783c31,0xb14d33][j];
 rectangle(0,-.014,0,46,49,0xededde,concrete,0,2.3,2.45);
 for(let s of [-1,1]){
  box(s*19,3.8,0,.37,7.6,30,color,0,shutter,4);
  quad([s*20,7.62,-16],[0,11,-16],[0,11,16],[s*20,7.62,16],s>0?0xc1bbbb:0x928982,shutter,6,6);
  box(14.55*s,3.621,-15,9.33,7.28,.222,0xb3c3c1,0,shutter,3);
  box(14.55*s,1.01,-15.19,9.33,.391,.03,edge);
  box(14.55*s,4.938,-15.19,9.29,1.223,.065,snow,0,canopy,2.4);
  collide(s*19,0,.45,30,0,0,8.7);collide(14.55*s,-15,9.33,.33,0,0,7.25);
  box(0,7.641,15.1*s,39.16,.68,.283,color);
  quad([-19,7.63,15.1*s],[0,11,15.1*s],[19,7.63,15.1*s],null,color);
  box(s*6,7.42,.3,.151,.231,28,ink);
  for(let v of [-10,-2,7])box(s*6,7.321,v,.353,.108,3.59,0xffedd7,0,utilityWhite)
 }
 box(0,3.691,15,38,7.5,.4,color,0,shutter,3);
 collide(0,15,38,.51,0,0,8);
 sign(0,8.594,-15.19,8.26,1.478,word("HANGAR  0"+(j+1),"#833522","#fff8e6",512,128),pi);
 for(let i=-2;i<3;i++)box(i*2,1.031,12,1.93,2.062,1.55,0x977044,0,planks);
 end();
 const [U,V]=rel(x,z);
 lowWing(U,V,pi/2-ramp.a,["D-ENEO","D-ELOT","D-EALS"][j],0x275474,0xb64629)
}
function oderClub(x,z){
 begin(x,z,0,512,2200);
 const trim=0x113541,pale=0xe7dcc7;
 box(0,2.18,0,36,4.36,17,pale,0,agedCement,6);
 box(0,4.44,0,38.6,.38,19.4,trim);
 for(let i=-8;i<=8;i++)box(i*2.03,2.322,-8.554,1.85,2.753,.22,0xeaecec,0,canopy);
 for(let i of [-16,-8,8,16])box(i,2.276,-10.761,.218,4.552,.218,trim);
 box(0,4.336,-10,38,.244,4.3,trim);box(0,3.872,-12.1,29,1.193,.153,trim);
 sign(0,3.868,-12.204,22.128,.951,word("FLUGPLATZ   ODERBLICK",null,"#fff4d8",1024,64),pi);
 collide(0,0,36,17,0,0,5);
 box(-9,6.8,0,8.67,4.49,8.83,pale);
 for(let j of [-1,1]){
  box(-9,8.368,j*4.449,8.72,2.127,.075,snow,0,canopy,2.2);
  box(-9+j*4.392,8.368,0,.072,2.127,8.9,snow,0,canopy,2.2);
  for(let i=-4;i<=4;i++)box(-9+i,6.227,j*4.45,1.004,1.743,.091,i%2?0xa73d27:snow)
 }
 box(-9,9.52,0,10.25,.36,10.56,trim);
 rod([-9,9.56,0],[-9,15.72,0],.054,steel);
 night.points.push([x-9,15.837,z,0xff3f27,1.3]);end()
}
function oderPeople(){
 person("Lea","Vorfeld · Oderblick","ramp",[6487,128],pi-.13,0x426883,3,{vest:0xff9a22,ponytail:true});
 person("David","Pilot in Oderblick","guest",[6422,148],pi-.5,0x295970,5,{cap:navy})
}
