"use strict";
const spots=[
 ["Hauptvorfeld",...ap(-14.15,.62),pi+ramp.a-.049,.004],
 ["Flugleitung",...ap(89.25,-25.5),ramp.a+.32,.049],
 ["Westvorfeld",...ap(-231,1),ramp.a+pi+.76,-.018],
 ["Shelter", -861,455,pi+.44,.039],
 ["Schwelle 08",-1214,2.1,pi/2-.025,-.103],
 ["Schwelle 26",1214,-2.1,-pi/2-.025,-.103]
];
const player={x:0,z:0,y:0,eye:1.715,yaw:0,pitch:0,vx:0,vz:0,vy:0,grounded:true,step:0};
let keys=new Set(),stickX=0,stickY=0,jumpTime=0,zoom=false,walked=0;
function resetInput(){
 keys.clear();stickX=stickY=jumpTime=0;zoom=false;player.vx=player.vz=0
}
function moveTo(k){
 let [name,x,z,yaw,pitch]=spots[k];
 resetInput();Object.assign(player,{x,z,yaw,pitch,y:0,eye:1.715,vy:0,grounded:true,step:0});walked=0
}
function area(p){
 if(ifsb.pilot)return "D-IFSB";
 if(inCab)return "Im Tower";
 if(atOder(p))return onStrip(p)?"Oderblick · 08 / 26":"Flugplatz Oderblick";
 if(p.x>1640||p.x< -1640||abs(p.z)>1115)return "Oderbruch";
 if(estate.enabled){
   if(heli.pilot)return "D-HEDN";
   if(toDoor()<52)return "Shelter S 07";
   if(!estate.access||distTo(home.road,home.gate)<42)return "Zufahrt 01";
   if(ourRoad(p))return "Zum Shelter"
 }
 let {x,z}=p,[u,v]=rel(x,z);
 if(abs(x)<1220&&abs(z)<26)return x<-1090?"Schwelle 08":x>1090?"Schwelle 26":"Piste 08 / 26";
 if(distTo(towerSite.x,towerSite.z,p)<30)return "Flugleitung 08";
 let bay=inShelter(p);if(bay)return "Shelter "+bay.nr;
 if(abs(u+32)<26&&v>=34&&v<=86)return "Flugzeughangar";
 if(abs(u)<161&&v>-36&&v<=36)return "Hauptvorfeld";
 if(u<=-161&&u>-271&&v>=-49&&v<39)return "Westvorfeld";
 if(abs(x+910)<185&&abs(z-413)<174||campSites.some(c=>hypot(c.x-x,c.z-z)<56))return "Shelter";
 if(taxiDistance(x,z)<9)return "Rollweg A";
 if(abs(z)<102&&abs(x)<1290)return "Pistenrand";
 if(abs(x-370)<112&&z<-267)return "Nordgelände";
 if(pv.some(([a,q,b])=>x>=a&&x<=b&&abs(z-q)<6))return "Solarpark";
 if(onLane(x,z))return "Betriebsstraße";
 return "Flugplatzgelände"
}
function paved(p){
 let [u,v]=rel(p.x,p.z);
 return oderPaved(p)||ourRoad(p)||onLane(p.x,p.z)||distTo(towerSite.x,towerSite.z,p)<24||!!inShelter(p)||abs(p.x)<1200&&abs(p.z)<25||abs(u)<160&&abs(v)<35||abs(u+32)<42&&v<85&&v>34||u<-160&&u>-270&&abs(v+5)<43.64||taxiDistance(p.x,p.z)<7.16
}
// Kreis gegen gedrehte Rechtecke. Kurze Zeitschritte verhindern Durchlaufen schmaler Bauteile.
function constrain(p,previous){
 const level=towerFloor(p);
 if(level===-2)return;
 let floorY=max(0,level);
 for(let pass=0;pass<2;pass++)for(let o of solids){
   if(level>=0&&o.towerBase)continue;
   let X=p.x-o.x,Z=p.z-o.z;
   if(abs(X)>o.r||abs(Z)>o.r||p.y+1.822<o.y0)continue;
   let a=X*o.c+Z*o.s,b=Z*o.c-X*o.s;
   let dx=a-clamp(a,-o.w,o.w),dz=b-clamp(b,-o.d,o.d);
   let d2=dx*dx+dz*dz;
   if(d2>=.30**2)continue;
   if(previous>=o.y1-.001||o.y1<.16){floorY=max(floorY,o.y1);continue}
   if(previous+1.822<=o.y0+.001&&o.y0>1.83){
     p.y=min(p.y,o.y0-1.823);p.vy=min(0,p.vy);continue
   }
   if(d2<1e-11){
    if(o.w-abs(a)<o.d-abs(b))dx=(a<0?-1:1)*(o.w+.301-abs(a));
    else dz=(b<0?-1:1)*(o.d+.301-abs(b))
   }else{
    let f=.301/sqrt(d2)-1;dx*=f;dz*=f
   }
   p.x+=dx*o.c-dz*o.s;p.z+=dx*o.s+dz*o.c
 }
 if(estate.enabled&&!estate.access){p.z=clamp(p.z,home.gate+1.744,919);p.x=clamp(p.x,home.road-9,home.road+9)}
 p.x=clamp(p.x,region.left,region.right);p.z=clamp(p.z,region.top,region.bottom);
 if(p.y<=floorY||p.grounded&&previous-floorY<.056&&p.vy<=0){
  if(p.vy< -2.6)stepSound(true);
  p.y=floorY;p.grounded=true;p.vy=0
 }else p.grounded=false
}
const down=code=>keys.has(code)?1:0;
function physics(dt,bob=true){
 const p=player;
 let turn=down("ArrowRight")-down("ArrowLeft"),up=down("ArrowUp")-down("ArrowDown");
 p.yaw+=turn*dt*(zoom?.62:1.92);p.pitch=clamp(p.pitch+up*dt*1.35,-1.511,1.52);
 let f=down("KeyW")-down("KeyS")-stickY,r=down("KeyD")-down("KeyA")+stickX;
 let speed=down("ShiftLeft")||down("ShiftRight")||hypot(stickX,stickY)>.92?7.2:3.26;
 let v=speed/max(1,hypot(f,r)),blend=1-Math.exp(-dt*(p.grounded?17:5));
 p.vx=lerp(p.vx,(sin(p.yaw)*f+cos(p.yaw)*r)*v,blend);
 p.vz=lerp(p.vz,(-cos(p.yaw)*f+sin(p.yaw)*r)*v,blend);
 if(jumpTime>0&&p.grounded){p.vy=4.64;jumpTime=0;p.grounded=false}
 jumpTime=max(0,jumpTime-dt);
 let x=p.x,z=p.z,y=p.y;
 p.vy-=11.8*dt;p.y+=p.vy*dt;
 p.x+=p.vx*dt;p.z+=p.vz*dt;
 constrain(p,y);
 let d=hypot(p.x-x,p.z-z)*(p.grounded?1:0);
 p.step+=d*(speed>4?2.36:3.46);walked+=d;
 if(walked>(speed>4?1.49:1.03)){walked=0;stepSound(false)}
 let target=p.y+1.715+(bob?sin(p.step*2)*min(1,d/dt*.44)*.026:0);
 p.eye=lerp(p.eye,target,1-Math.exp(-dt*38))
}
function timeStep(dt,bob=true){
 let n=Math.ceil(dt*120);for(let i=0;i<n;i++)physics(dt/n,bob)
}
// Zeichnung in denselben Weltkoordinaten wie die begehbaren Flächen.
const mapBounds=[-1760,-706,3520,3520*890/1800];
const pinShift=i=>[[0,7.7],[3.1,8.28],[-3.5,-5.9],[-1.5,6.6],[0,-8],[0,8],[-1.3,9.3],[3.3,-4.7],[-4.8,6.1]][i];
function path(c,arr,color,width){
 c.beginPath();for(let [x,z] of arr)c.lineTo(x,z);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
function drawMap(c,mini){
 const w=c.canvas.width,h=c.canvas.height,p=player;
 c.clearRect(0,0,w,h);c.fillStyle=mini?"#172a36":"#152935";c.fillRect(0,0,w,h);c.save();
 if(mini){c.translate(w/2,h/2);const scale=ifsb.pilot?lerp(.766,.087,smooth(0,95,ifsb.y)):1.46;c.scale(scale,scale);c.translate(-p.x,-p.z)}
 else {c.scale(w/mapBounds[2],w/mapBounds[2]);c.translate(-mapBounds[0],-mapBounds[1])}
 c.lineCap="round";c.lineJoin="round";
 let size=mini?25:200;
 c.fillStyle="#223c45";
 for(let x=-1600;x<1601;x+=size)c.fillRect(x,-740,mini?.39:1.45,1880);
 for(let z=-700;z<1120;z+=size)c.fillRect(-1630,z,3260,mini?.39:1.45);
 c.fillStyle=mini?"#27404c":"#203b4b";
 for(let [x,z,X] of pv)if(!mini||abs(z-p.z)<119&&x<p.x+117&&X>p.x-117)c.fillRect(x,z-2.6,X-x,5.2);
 for(const {path:line,width:w} of accessWays)path(c,line,"#526a76",mini?w:10);
 for(let bay of hangars){
  c.save();c.translate(bay.x,bay.z);c.rotate(bay.a);
  c.fillStyle="#456350";c.fillRect(-13.71,-11,27.42,26);
  c.fillStyle="#9fada8";c.fillRect(-6.8,-12.1,13.6,22);
  c.fillStyle="#ffdc82";c.fillRect(-6.8,-12.3,13.6,1.8);
  c.restore()
 }
 c.fillStyle="#9ba8a9";c.fillRect(-1130,60,22,47);
 c.fillStyle="#f1f0eb";c.fillRect(towerSite.x-5.3,towerSite.z-3.6,10.6,7.2);
 c.fillStyle="#ff6753";c.fillRect(towerSite.x-4.9,towerSite.z-3.21,3.1,6.4);c.fillRect(towerSite.x+2,towerSite.z-3.21,3,6.4);
 c.fillStyle="#637786";c.fillRect(-1200,-25,2400,50);
 c.fillStyle="#435765";c.fillRect(-1197,-22,2394,44);
 path(c,taxi,"#6a7b86",mini?14.3:24);
 c.save();c.translate(ramp.x,ramp.z);c.rotate(ramp.a);
 c.fillStyle="#495e6d";c.fillRect(-160,-35,320,70);c.fillRect(-270,-48.64,110,87.28);
 c.fillStyle="#91a2ae";c.fillRect(-57,35,50,50);
 if(mini){
   c.fillStyle="#bbcad1";
   for(let [x,z,a] of [[-12,10,2.137],[-38,14,2.47],[56,12,3.71],[83,18,3.91],[-120,19,2.47],[-191,15,1.98],[-245,15,2.07]]){
    c.save();c.translate(x,z);c.rotate(a);c.fillRect(-4,-.79,9,1.58);c.fillRect(-.7,-5,1.49,10);c.fillRect(3.41,-2,1.02,4);c.restore()
   }
 }
 c.restore();
 path(c,taxi,"#edbd50",mini?1.79:5.46);
 c.fillStyle="#f1f3eb";for(let i=-1090;i<1110;i+=60)c.fillRect(i,-1.66,31,3.32);
 for(let s of [-1,1])for(let i=-5;i<5;i++)c.fillRect(s*1172-14,i*4,28,2.24);
 if(!mini){
  for(let [i,[name,x,z]] of spots.entries()){
   let [dx,dz]=pinShift(i);
   path(c,[[x,z],[x+dx*mapBounds[2]/100,z+dz*mapBounds[3]/100]],"#eac35c",3);
   c.fillStyle="#ffcf55";c.beginPath();c.arc(x,z,9,0,2*pi);c.fill()
  }
  c.textAlign="center";c.fillStyle="#e1e9ec";c.font="bold 46px Arial";c.fillText("08",-1265,16);c.fillText("26",1265,16);
  c.fillStyle="#a6bdcc";c.font="600 39px Arial";c.fillText("2 400 × 50 m",0,-72);
  c.fillStyle="#7fa2b8";c.font="500 43px Arial";c.fillText("Solarpark",32,339);
  c.save();c.translate(-733,469);c.rotate(.47);c.fillStyle="#ffcf55";c.fillText("A",0,0);c.restore();
  c.fillStyle="#a6c1ca";c.fillRect(1000,877,400,5);c.fillText("400 m",1200,850);c.fillText("N",1370,-365);
  path(c,[[1341,-300],[1370,-339],[1399,-300]],"#cedce8",6)
 }
 if(estate.enabled)tripMap(c,mini);
 drawServiceMap(c,mini);mapTraffic(c,mini);drawIFMap(c,mini);
 c.translate(p.x,p.z);c.rotate(p.yaw);
 let k=mini?(ifsb.pilot?1.46/lerp(.766,.087,smooth(0,95,ifsb.y)):1):2.6;
 c.scale(k,k);
 c.fillStyle=mini?"#ffd0563b":"#52dfec40";c.beginPath();c.moveTo(0,0);c.arc(0,0,mini?63:36,-pi*.68,-pi*.32);c.closePath();c.fill();
 c.fillStyle=mini?"#ffca4f":"#47e3fa";c.strokeStyle=mini?"#192936":"white";c.lineWidth=mini?2:1.4;
 c.beginPath();c.moveTo(0,-14);c.lineTo(10,11);c.lineTo(0,6);c.lineTo(-10,11);c.closePath();c.fill();c.stroke();c.restore();
 if(mini){
  c.fillStyle="#f2f6fa";c.textAlign="center";c.font="bold 23px Arial";c.fillText("N",159,31);
  c.strokeStyle="#ffffff8a";c.lineWidth=2;
  for(let i=1;i<36;i++){let a=i*rad*10,t=i%9===0?134:145;path(c,[[159+sin(a)*t,159-cos(a)*t],[159+sin(a)*152,159-cos(a)*152]],"#ffffff83",2)}
 }
}
function drawHud(){
 let c=$("#rose").getContext("2d");
 c.clearRect(0,0,660,98);c.textAlign="center";
 let hdg=((player.yaw/rad-5)%360+360)%360;
 for(let i=floor(hdg/5)*5-45;i<hdg+50;i+=5){
   let dx=330+(i-hdg)*7.4,n=(i+360)%360;
   c.fillStyle="white";c.fillRect(dx-1,i%15===0?50:58,2.6,i%15===0?18:10);
   if(i%15)continue;
   let s=["N","NO","O","SO","S","SW","W","NW"][n/45];
   c.font=s?"bold 29px Arial":"500 24px Arial";c.fillText(s||n,dx,37)
 }
 $("#bearing").textContent=String(Math.round(hdg)%360).padStart(3,"0")+"°";
 carHud();airportHud();tripHud();operationsHud();ifHud();$("#placeName").textContent=area(player);drawMap($("#mini").getContext("2d"),true)
}
