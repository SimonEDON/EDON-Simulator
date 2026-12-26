"use strict";
// Der Westkopf orientiert sich am Luftbild. Maße der ergänzten Wege sind Näherungen.
const towerSite={x:-1099,z:102,a:0};
const hangars=[],accessWays=[],laneParts=[];
let bitumen,agedCement,meadow,planks,shutter;
function detailMaterials(){
 const tile=(w,h,fn)=>paper(w,h,fn);
 bitumen=tile(1024,1024,(g,w,h)=>{
   g.drawImage(noiseMat(512,80,82,83,14).source,0,0,w,h);
   for(let i=0;i<85500;i++){
    let q=random(),x=random()*w,y=random()*h,s=range(.38,2.52);
    g.fillStyle=q>.59?"#dae0da28":"#181c2048";g.fillRect(x,y,s,s*.73)
   }
   for(let i=0;i<14;i++){
    let x=random()*w,y=random()*h;g.beginPath();g.moveTo(x,y);
    for(let n=0;n<16;n++){x+=range(-6,13);y+=range(-7,12);g.lineTo(x,y)}
    g.lineWidth=range(.7,1.7);g.strokeStyle="#141a1d54";g.stroke()
   }
   for(let i=0;i<75;i++){
    let x=random()*w,y=random()*h;
    let r=range(5,73),a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,"#2025362b");a.addColorStop(1,"#35363600");g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
   }
 });
 agedCement=tile(1024,512,(g,w,h)=>{
   g.drawImage(noiseMat(512,174,171,161,22).source,0,0,w,h);
   for(let i=0;i<740;i++){
     let x=range(0,w),y=range(0,h),a=range(.1,2.4);
     g.fillStyle=i%4?"#3035311f":"#e7e5df35";g.fillRect(x,y,a,range(1,63))
   }
   for(let y=0;y<512;y+=128)for(let x=0;x<1024;x+=256){
    g.fillStyle="#3439394f";g.fillRect(x,y,256,1.6);g.fillRect(x,y,1.2,128);
    g.fillStyle="#ffffff4c";g.fillRect(x,y+1.6,256,1.6);
    for(let j of [16,240])for(let n of [16,112]){g.fillStyle="#20282888";g.beginPath();g.arc(x+j,y+n,1.7,0,2*pi);g.fill()}
   }
 });
 planks=tile(512,256,(g,w,h)=>{
  g.fillStyle="#ad8055";g.fillRect(0,0,w,h);
  for(let j=0;j<h;j++){g.fillStyle=j%3?"#68381930":"#ffc7932b";g.fillRect(random()*w,j,range(42,512),1)}
  for(let j=0;j<h;j+=64){g.fillStyle="#4a321579";g.fillRect(0,j,w,1.4)}
 });
 shutter=tile(512,512,(g,w,h)=>{
  for(let j=0;j<w;j+=16){
    let t=g.createLinearGradient(j,0,j+16,0);
    for(let [k,c] of [[0,"#526569"],[.21,"#a4b1ac"],[.38,"#d1d6d1"],[.8,"#a5b1aa"],[1,"#8a9490"]])t.addColorStop(k,c);
    g.fillStyle=t;g.fillRect(j,0,16,h)
  }
  for(let i=0;i<1900;i++){g.fillStyle=i%2?"#51545321":"#dcddd131";g.fillRect(random()*w,random()*h,.93,range(1,58))}
  for(let j=0;j<h;j+=128){g.fillStyle="#15252f5e";g.fillRect(0,j,512,1.5)}
 });
 meadow=tile(512,256,(g,w,h)=>{
   for(let i=0;i<1880;i++){
    let x=random()*w,H=range(18,193)*(1-abs(x-256)/546),t=range(-32,15);
    g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+t*.13,h-H*.53,x+t,h-H);
    g.lineWidth=range(.48,2.33);g.strokeStyle=["#4d5928","#747831","#aea653","#8a9435","#b4a861","#606c20"][i%6];g.stroke();
    if(i%45===0){g.fillStyle=i%2?"#efdfb2":"#ffcb41";g.beginPath();g.ellipse(x+t,h-H,3,2,0,0,2*pi);g.fill()}
   }
 });meadow.style=1;

}
function smoothRoute(nodes){
 const res=[nodes[0]];
 for(let i=1;i<nodes.length-1;i++){
   let c=nodes[i];
   const cut=b=>{let t=min(.38,18/hypot(b[0]-c[0],b[1]-c[1]));return [lerp(c[0],b[0],t),lerp(c[1],b[1],t)]};
   let a=cut(nodes[i-1]),b=cut(nodes[i+1]);res.push(a);arc(res,a,c,b,10)
 }
 res.push(nodes.at(-1));return res
}
function laneOffset(points,d){
 return points.map(([x,z],i)=>{
  let a=points[max(i-1,0)],b=points[min(i+1,points.length-1)],f=Math.atan2(b[1]-a[1],b[0]-a[0]);
  return [x-d*sin(f),z+d*cos(f)]
 })
}
function accessRoad(list,width=7.8,major=true){
 const path=smoothRoute(list);accessWays.push({path,width});
 begin();road(path,width+.69,0xb7af97,concrete,13,-.032);
 road(path,width,0xe4e5e3,bitumen,15,-.015);
 for(let s of [-1,1]){
  road(laneOffset(path,(width*.5-.25)*s),.11,0xdedbc8,paint,3,-.004);
  for(let d of [1.01,2.58])if(major)road(laneOffset(path,s*d),.284,0xcacdd0,bitumen,15,-.01)
 }
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i],dist=hypot(X-x,Z-z);
  if(!dist)continue;
  const u=(X-x)/dist,v=(Z-z)/dist;
  laneParts.push({x,z,u,v,dist,r:width*.5});
  if(major)for(let t=4;t<dist-4;t+=12)strip(x+u*t,z+v*t,x+u*(t+3.4),z+v*(t+3.4),.117,-.004,0xe2dfd3,paint)
 }
 end()
}
function onLane(x,z,pad=0){
 for(let l of laneParts){
  const u=x-l.x,v=z-l.z,r=l.r+pad;
  if(abs(u)>l.dist+r||abs(v)>l.dist+r)continue;
  if(abs(v*l.u-u*l.v)>r)continue;
  let k=u*l.u+v*l.v;
  if(k>-r&&k<l.dist+r)return true
 }
 return false
}
function placeRoads(){
 accessRoad([[-640,697],[-760,696],[-906,630],[-1108,507],[-1196,334],[-1234,178],[-1234,-65],[370,-65],[370,-222]],8.1);
 accessRoad([[-640,697],[-546,700],[-508,677],ap(-263,-3),ap(-222,-4)],7.72);
 accessRoad([[-764,694],[-756,604],[-735,514]],6.8,false);
 accessRoad([[-1144,438],[-1050,427],[-952,403]],6.8,false);
 accessRoad([[-1234,121],[-1141,121],[-1099,120],[-1075,115],[-1075,80],[-1087,71]],6.62,false);
 accessRoad([[-1234,0],[-1199,0]],11,false);
 accessRoad([[370,-220],[399,-244],[399,-288],[370,-302],[370,-591],[566,-591],[611,-623]],7.85);
 accessRoad([[370,-65],[1213,-65],[1241,-47],[1241,38],[1210,63],[989,63]],7.18);
 accessRoad([[-1234,77],[-1119,77]],5.8,false);
 accessRoad([[-608,649],[-508,644],ap(-215,0)],6.74,false);
 begin();
 rectangle(-1221,-.003,0,42.4,26,0xf4f3ef,concrete,0,2.12,1.3);
 for(let i=0;i<8;i++)rectangle(-1230+i*4,.014,-6.8,.22,2.1,paintYellow,paint,-.63);
 rectangle(-1119,-.005,84,22,47,0xe7e6db,concrete,0,1.1,2.35);
 rectangle(-1099,-.007,107,17,21,0xe5e4d7,concrete,0,.85,1.05);
 rectangle(-1111,-.002,101,15,4,0xe0ded4,concrete);
 rectangle(-1107,-.003,95.7,6.17,7.91,0xf5ebdf,concrete,0,.309,.396);
 for(let i=0;i<5;i++)rectangle(-1109.2+i*.971,.009,96,.484,2.4,markWhite,paint);
 for(let v of [-6,-19,-31]){
  let route=turnout(v);road(route,11.91,0xf3f1e7,concrete,20,-.0075-v*.00003);
  road(route,.128,0xecc146,paint,4,.015-v*.00003);
  strip(-1114,towerSite.z+v-1.6,-1114,towerSite.z+v+1.6,.18,.018,paintYellow)
 }
 for(let s of [-1,1])rectangle(-1099+s*1.63,.012,116.05,.17,4.32,markWhite,paint);
 // Verbreiterung der Einmündung von Alpha an der 08.
 quad([-1198,-.012,23],[-1106,-.012,23],[-1152,-.012,72],[-1169,-.012,72],0xefe9dc,concrete,4.6,2.48);
 for(let n of [-1,1])strip(-1166+n*.51,75,-1153+n*.51,68,.37,.017,paintYellow);
 end();
 roadsideSign(-654,689,.067,"TOWER    /    08","WESTSTRASSE    1,1 km");
 roadsideSign(-622,691,-.02,"VORFELD","OSTSTRASSE    300 m");
 roadsideSign(-1225,132,pi,"TOWER    08","FLUGLEITUNG");
 roadsideSign(-1241,20,.02,"PISTENDIENST","STATION 08");
 roadsideSign(378,-237,0,"SHELTER NORD","FLUGVEREIN");
 for(let [j,v] of accessWays.entries()){
  let t=0;
  for(let i=1;i<v.path.length;i++){
   let [x,z]=v.path[i-1],[X,Z]=v.path[i],d=hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x);
   if(d<10)continue;
   for(let n=11;n<d-8;n+=33){
    const s=(t++%2)*2-1;
    let [u,b]=place(x,z,a,n,s*(v.width*.5+.62));
    if(abs(b)<42||taxiDistance(u,b)<11||distTo(home.road,home.park,{x:u,z:b})<66||abs(u+1099)<59&&b<152||onLane(u,b,-.05))continue;
    begin(u,b,a,0,224);
    box(0,.419,0,.124,.838,.127,snow);box(0,.643,0,.138,.214,.143,ink);
    box(0,.65,0,.151,.093,.092,s>0?0xffcc79:0xe9ecc8);
    for(let m=0;m<3;m++)sign(m*.53,.123,.23*s,1.18,.44,meadow,.24*m);
    end()
   }
  }
 }
}
function roadsideSign(x,z,a,label,small){
 begin(x,z,a,128,280);
 for(let u of [-1.17,1.17])box(u,.831,0,.071,1.662,.074,steel);
 box(0,1.926,0,3.8,1.18,.077,navy);
 sign(0,2.116,.046,3.51,.655,word(label,"#203446","#ffda6f",512,128));
 sign(0,1.606,.047,3.51,.301,word(small,"#203446","#ffffff",512,64));
 box(0,1.341,0,3.815,.068,.084,paintYellow);end()
}
function inShelter(p){
 for(let s of hangars){
  if(abs(p.x-s.x)>19||abs(p.z-s.z)>19)continue;
  let [u,v]=local(s.x,s.z,s.a,p.x,p.z);
  if(abs(u)<7.2&&abs(v)<12.4)return s
 }
}
function closestLitBay(p){
 if(night.lights<.001)return null;
 let best=51**2,bay=null;
 for(let h of hangars){
  const d=(p.x-h.x)**2+(p.z-h.z)**2;
  if(d<best){best=d;bay=h}
 }
 return bay
}
function detailGround(){
 // Niedrige Randvegetation, Gummispuren und ausgebesserte Fugen.
 for(let s of [-1,1]){
  for(let j=0;j<20;j++){
   begin(home.road+s*5.31,home.gate+23-j*11.83,0,0,92);
   for(let i=0;i<16;i++){
    let z=-i*.73;
    if(abs(group.z+z-home.gate)<5||onLane(group.x,group.z+z,.54))continue;
    sign(s*range(-.34,.9),.145,z,range(1.05,2),range(.28,.65),meadow,pi/2+range(-.25,.25))
   }
   end()
  }
  begin(home.road,home.gate);
  for(let k=0;k<11;k++)rectangle(s*(.966+range(-.23,.23)),.005,range(-1,13),.241,range(8,29),0x6a6865,softSpot,.002);
  end();
  for(let j=0;j<27;j++){
   let x=-1150+j*87;
   begin(x,25.81*s,0,0,145);
   for(let i=0;i<56;i++){
    let u=i*1.56;
    if(taxiDistance(x+u,25.81*s)<19)continue;
    sign(u,.092,s*range(.19,1.5),range(1.73,2.67),range(.27,.56),meadow,range(-.31,.31))
   }
   end()
  }
 }
 begin();
 for(let j=0;j<108;j++){
  const x=range(-1175,1175),z=(j%2?1:-1)*range(4.3,22.75);
  const pts=[[x,z]];
  for(let n=0;n<7;n++)pts.push([x+n*.48,z+.13*sin(n*14)+range(-.22,.22)]);
  road(pts,range(.036,.079),0x554f48,paint,1,.009)
 }
 end()
}

function openShelter(x,z,a){
 const index=hangars.length,nr=index<7?(index===6?"S 08":"S 0"+(index+1)):"N 0"+(index-6);
 let reg=["D-ENOB","D-EKER","D-EHMS","D-EKIM","D-ELIO","D-EMOA","D-EFEL","D-EKLA","D-EJAN","D-EHUG","D-EKLE","D-EFIN","D-EVIK","D-EAJO"][index];
 const data={x,z,a,nr,reg,c:cos(a),s:sin(a)};hangars.push(data);
 begin(x,z,a,0,830);
 const len=z>0?taxiDistance(x,z)+3:51;
 rectangle(0,-.013,-len*.5,14.31,len,0xeee9db,concrete,0,.716,len/20);
 rectangle(0,-.008,-(len+12)/2,.12,Math.max(1,len-12),0xeaca6d,paint);
 rectangle(0,.001,0,14.86,24.5,0xc0c3c4,concrete,0,.743,1.225);
 end();
 const rim=(k,v,r=1)=>[7.491*cos(pi*k/24)*r,.01+7.61*sin(pi*k/24)*r,v];
 const skin=(k,v)=>[14.36*cos(pi*k/24),8.214*sin(pi*k/24),v];
 begin(x,z,a,256,930);
 for(let j=0;j<24;j++){
  const p=j+1;
  quad(rim(j,-12.1,.926),rim(p,-12.1,.926),rim(p,12,.926),rim(j,12,.926),mult(0x9ca5a6,.67+.26*sin(pi*(j+.5)/24)),agedCement,.182,3.8);
  quad(rim(j,12),rim(p,12),[0,0,12],null,0x85877d,agedCement,.177,1);
  quad(rim(j,-12.1),rim(p,-12.1),rim(p,-12.1,.925),rim(j,-12.1,.925),0xffffff,agedCement,.16,.13);
  quad(skin(j,-11.27),skin(p,-11.27),skin(p,15),skin(j,15),mult(0xbacd9c,.85+.15*cos(j*.26)),grass,.28,2.1);
  quad(skin(j,15),skin(p,15),[0,0,19],null,0xa8aa87,grass,.3,.76);
  quad(skin(j,-11.27),skin(p,-11.27),rim(p,-12.098),rim(j,-12.098),0xbbc08f,grass,.34,.8);
  for(let v of [-11.92,-6.5,-1,4.5,10.6])quad(rim(j,v,.917),rim(j+1,v,.917),rim(j+1,v+.17,.917),rim(j,v+.17,.917),0x52636c);
 }
 for(let s of [-1,1]){
  collide(10.276*s,1.48,7.963,27.19,0,0,7.6);
  box(s*8.15,2.047,-12.225,3.642,4.094,.224,0x839d91,0,shutter,2.4);
  box(s*8.15,.86,-12.352,3.623,.224,.066,0xe9b744);
  for(let i=0;i<6;i++)box(6.39*s,.239+i*.478,-12.376,.123,.478,.144,i%2?verm:wall);
  rectangle(s*2.131,.013,-1,.082,21,0xdeb352,paint);
  box(s*3.23,5.878,0,.064,.091,22.94,ink)
 }
 collide(0,13.43,14.04,3.49,0,0,7.8);
 collide(0,1.47,12.62,27.2,0,4.25,8.2);
 blob(0,-3.3,7.3,13.81,.32);end();
 begin(x,z,a,0,185);
 const badge=word(nr,"#193042","#fff6d8",256,128,900);
 sign(-7.641,3.043,-12.364,2.061,1.113,badge,pi);
 sign(0,3.626,11.946,3.1,1.47,badge,pi);
 box(-4.75,.487,8.975,2.42,.974,.866,0xad4734);
 for(let j=0;j<5;j++){
  box(-4.75,.164+j*.162,8.531,2.33,.137,.064,0x903626);
  box(-4.75,.188+j*.163,8.487,1.977,.022,.047,steel)
 }
 box(-4.75,.984,8.978,2.572,.071,.997,0x897354,0,planks);
 collide(-4.75,8.98,2.585,.997,0,0,1.1);
 for(let i=0;i<3;i++){
  const u=3.46+.776*i;
  rod([u,.012,9.43],[u,.933,9.43],.327,0x276187,.332,10);
  for(let h of [.194,.558,.886])rod([u,h,9.43],[u,h+.042,9.43],.343,h===.558?snow:steel,.345,10)
 }
 collide(4.255,9.43,2.344,.73,0,0,.968);
 for(let j=0;j<5;j++)box(5.884,.198,.183-1.42*j,.35,.383,.93,0x364b54);
 for(let v of [-8,-2,4,9]){
  for(let u of [-2.267,2.267]){
   box(u,6.43,v,1.979,.107,.232,ink);
   box(u,6.37,v,1.769,.038,.187,0xffefd7,0,utilityWhite)
  }
 }
 const axle=index%2?-.554:-.38,offset=index%2?1.394:1.21;
 for(let u of [-offset,offset])for(let v of [axle-.287,axle+.287])box(u,.071,v,.35,.142,.133,paintYellow);
 end();
 const [U,V]=rel(...place(x,z,a,0,-.82)),from=batches.length;
 (index%2?lowWing:highWing)(U,V,a-ramp.a+pi/2,reg,[0x2d5973,0xba3c32,0xdd8a25,0x1e6758][index%4],index%2?0x254652:0xebac46);
 for(let m of batches.slice(from))m.maxD=min(m.maxD,120);
 const [X,Z]=place(x,z,a,0,-11.29);
 night.points.push([X,6.181,Z,0xffcf91,.88])
}
let utilityWhite;
function scenery(){
 utilityWhite=tex(white.source,5);detailMaterials();placeRoads()
}
function siteDetails(){
 const bay=hangars[3];
 spots.push(["Shelter S 04",...place(bay.x,bay.z,bay.a,2.171,-16.2),bay.a+pi+.112,.098]);
 spots.push(["Pistendienst 08",-1224,0,pi/2,-.085])
}
