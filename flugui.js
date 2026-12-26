"use strict";
const bearingIF=y=>String(Math.round(((y/rad-5)%360+360)%360)%360).padStart(3,"0")+"°";
function ifKey(k){
 const f=ifsb;
 if(menu&&menu!=="map")return false;
 if(k==="KeyI"){
  if(menu)panel(null);
  active();sounds();ifLaunch();dirty=true;drawHud();return true
 }
 if(menu==="map"&&k==="Digit0"){visitOder();return true}
 if(menu||!f.pilot)return false;
 if(k==="KeyL"||k==="KeyZ"){
   if(k==="KeyL")toggleIF();else ifDestination();
   active();drawHud();dirty=true;return true
 }
 return false
}
function visitOder(){
 if(!canTravel()){
  show(!estate.access?"Zuerst den Spielausweis an der Schranke scannen.":"Lande und steige zuerst aus.");return
 }
 if(inCab)enterCab(false);
 if(!runwayFree())parkCleaner();
 if(car.drive){car.drive=false;car.speed=0;updateVehicleMesh();vehicleSound()}
 flight.view=false;estate.guide=false;resetInput();stopConversation();
 Object.assign(player,{x:6482,z:127,y:0,eye:1.715,pitch:-.017,yaw:pointAt(6482,127,6410,160),grounded:true,vy:0,step:0});
 constrain(player,0);panel(null);active();show("Flugplatz Oderblick · I für den Rückflug",3000)
}
function ifInputs(){
 $("#departIF").onclick=$("#mapIF").onclick=()=>ifKey("KeyI");
 $("#mapOder").onclick=visitOder;
 $("#assistIF").onclick=()=>ifKey("KeyL");
 $("#turnIF").onclick=()=>ifKey("KeyZ")
}
function ifHud(){
 const f=ifsb,fly=f.pilot;
 $("#hud").classList.toggle("inPlane",fly);
 $("#hud").classList.toggle("cockpitIF",fly&&f.inside);
 $("#navIF").hidden=$("#dashIF").hidden=!fly;
 $("#keysIF").hidden=!fly||f.inside;
 const other=atOder(player);
 $("#brand b").textContent=fly?"D-IFSB":other?"ODER":"EDON";
 $("#brand span").textContent=fly?(f.inside?"Cockpit":"Zweimotorig"):other?"Oderblick":"Neuhardenberg";
 $("#departIF").hidden=!estate.access||inCab||heli.pilot||!!heli.towing||flight.view||cleaner.drive||fly&&(f.y>.05||f.v>1||f.ready||!!f.auto);
 $("#departIF span").textContent=fly?"Zur Piste":"D-IFSB";
 if(!fly){$("#switchCar").hidden=false;if(planeNear())$("#carLabel").textContent="D-IFSB besteigen";return}
 $("#switchView").hidden=false;$("#jump").textContent="Steigen";$("#sink").hidden=false;
 $("#carLabel").textContent="Aussteigen";$("#switchCar").hidden=f.v>.55||!!f.auto||f.y>0;
 $("#hints").hidden=true;
 const dest=f.dest,d=approachLeft(f),dir=airDir(f),v=Math.round(f.v*3.6),flying=f.y>.06;
 const runway=dir>0?"08":"26";
 const {aim,distance}=navToIF(f);
 const phase=f.auto==="rollen"?"ROLLEN":flying?f.auto==="bogen"?"ANFLUGKURVE":d<2300&&d>0?"ANFLUG":"IM FLUG":f.landed?"GELANDET":v>3?"STARTLAUF":onStrip(f)?"STARTBEREIT":"VORFELD";
 $("#phaseIF").textContent=phase;$("#rwyIF").textContent="RWY "+runway;
 $("#nameIF").textContent=dest.name;
 $("#rangeIF").textContent=distance<1000?Math.round(distance)+" m":(distance/1000).toFixed(1).replace(".",",")+" km";
 $("#courseIF").textContent="Kurs "+bearingIF(aim);
 $("#lineIF").style.width=(100*clamp(1-max(0,d)/(oder.x+toFieldIF(f).half-dest.half),0,1))+"%";
 $("#arrowIF").style.transform="rotate("+angDiff(aim,f.yaw)+"rad)";
 $("#assistIF span").textContent=f.auto?"Selbst steuern":flying?"Landehilfe":"Flughilfe";
 $("#assistIF").hidden=!f.auto&&!flying&&(!onStrip(f)||onStrip(f)===dest);
 let tip="";
 if(f.auto==="start")tip="Automatischer Start · Halte Kurs "+bearingIF(dir*pi/2);
 else if(f.auto==="anflug")tip=d>2890?"Flughilfe aktiv · Unterwegs nach "+dest.name+".":"Landehilfe aktiv · Die Maschine sinkt zur Bahn.";
 else if(f.auto==="bogen")tip="Landehilfe aktiv · Die Maschine dreht zum Endanflug.";
 else if(f.auto==="rollen")tip="Die D-IFSB rollt zum Parkplatz.";
 else if(flying)tip=v<124?"Langsam · W für mehr Leistung":f.y>=649?"Maximale Höhe · Shift zum Sinken":d<2600&&d>0?"S zum Abbremsen, Shift zum Sinken. L hilft beim Landen.":"A / D lenken · Leertaste steigt, Shift sinkt.";
 else if(f.landed)tip=v>1?"S halten und bis zum Stillstand bremsen.":"E aussteigen · I zum Rückflug";
 else if(!onStrip(f))tip="Mit W rollen oder I für den direkten Start auf der Bahn.";
 else tip=v<125?"W halten. Ab 125 km/h mit der Leertaste abheben.":"Leertaste halten und abheben!";
 $("#tipIF").textContent=f.time<f.until?f.notice:tip;
 $("#kmIF").textContent=v;$("#aglIF").textContent=Math.round(f.y);
 $("#gasIF").style.width=(100*f.power)+"%";
 $("#rpmIF").textContent=Math.round(f.rpm*2480)+" RPM";
 $("#gearIF").textContent=f.gear>.98?"Räder unten":f.gear<.02?"Räder oben":"Fahrwerk …"
}
function toFieldIF(f){return f.dest===edon?oder:edon}
function drawIFMap(c,mini){
 const f=ifsb;
 c.save();
 c.fillStyle="#748187";c.fillRect(5650,-18,1500,36);c.fillRect(6230,87,340,78);c.fillRect(5710,81,1380,16);
 for(let x of [5718,6400,7082])c.fillRect(x-8,16,16,72);
 for(let x of [6284,6337,6410,6521]){c.fillStyle="#d4997e";c.fillRect(x-19,161,38,31)}
 c.fillStyle="#f1f1e0";for(let d=-672;d<692;d+=48)c.fillRect(6400+d,-.9,24,1.8);
 if(mini&&f.pilot){
   c.lineWidth=1.36+smooth(0,95,f.y)*16;c.strokeStyle="#65d9c9";
   c.setLineDash([c.lineWidth*3.6,c.lineWidth*2.7]);c.beginPath();c.moveTo(f.x,f.z);let {x,z}=navToIF(f);c.lineTo(x,z);c.stroke()
 }
 if(!f.pilot){
  c.translate(f.x,f.z);c.rotate(f.yaw);let k=mini?1.54:4;c.scale(k,k);
  c.fillStyle="#ffc454";
  c.fillRect(-6.75,-.53,13.5,1.63);c.fillRect(-.749,-5.11,1.498,11.002);
  c.fillRect(-2.51,4.52,5.02,1.06);
  for(let d of [-1,1])c.fillRect(d*2.3-.43,-2.36,.86,3.98)
 }
 c.restore()
}
function drawRouteIF(){
 const g=$("#lineChart").getContext("2d"),f=ifsb;
 g.clearRect(0,0,1040,126);
 g.fillStyle="#0c1e2b";g.fillRect(0,0,1040,126);
 g.lineWidth=3;g.strokeStyle="#9ecacf";g.setLineDash([11,9]);
 g.beginPath();g.moveTo(98,80);g.lineTo(950,80);g.stroke();g.setLineDash([]);
 for(let [x,label,w] of [[98,"NEUHARDENBERG",132],[945,"ODERBLICK",89]]){
  g.textAlign=x<200?"left":"right";g.fillStyle="#f4f4f4";g.font="bold 25px Arial";
  g.fillText(label,x<200?28:1004,39);g.fillStyle="#899aa5";g.fillRect(x-w*.5,69,w,22);
  g.fillStyle="#e1e4eb";
  for(let i=0;i<6;i++)g.fillRect(x-w*.43+i*w/6.68,79,w*.105,2)
 }
 g.textAlign="center";g.font="22px Arial";g.fillStyle="#92d7d1";g.fillText("6,4 km    /    08 – 26",520,39);
 const project=p=>[98+847*clamp(p.x/6400,-.071,1.072),80+clamp(p.z*.016,-20,22)];
 let [x,z]=project(f);
 g.save();g.translate(x,z);g.rotate(f.yaw);
 g.fillStyle="#ffd06a";g.fillRect(-19,-3,38,6);g.fillRect(-3,-15,6,32);g.fillRect(-9,12,18,4);g.restore();
 if(!f.pilot){g.fillStyle="#58dbf1";g.beginPath();g.arc(...project(player),7,0,pi*2);g.fill()}
}
