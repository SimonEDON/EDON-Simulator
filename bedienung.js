"use strict";
let resumeLock=false,pendingSun=null;
function dayText(){
 let m=night.minutes,hh=String(floor(m/60)).padStart(2,"0"),mm=String(m%60).padStart(2,"0");
 let on=night.lights>.01;
 $("#gameTime").textContent=$("#clockRead").textContent=hh+":"+mm;
 $("#timeSlider").value=m;$("#timeSlider").setAttribute("aria-valuetext",hh+":"+mm);
 $("#dayIcon").setAttribute("href",night.dark>.55?"#moon":"#sun");
 $("#temp").textContent=Math.round(24-night.dark*9)+" °C";
 $("#autoMode").textContent=on?"Pistenlicht an":"Pistenlicht aus";$(".lampMode").classList.toggle("on",on);
 for(let btn of document.querySelectorAll("#presets button"))btn.classList.toggle("selected",+btn.dataset.hour*60===m)
}
function previewSun(m){
 pendingSun=m;
 $("#clockRead").textContent=String(floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
 dirty=true
}
function commitSun(){
 if(pendingSun!==null){setSun(pendingSun);pendingSun=null;dayText();dirty=true}
}
function toggleTime(){
 if(menu==="time"){commitSun();panel(null,resumeLock);return}
 resumeLock=locked;
 panel("time");dayText()
}
function carHud(){
 const c=car,drive=c.drive;
 $("#switchView").hidden=!drive;$("#speedBox").hidden=!drive;$(".roadKeys").hidden=!drive;
 $("#carLabel").textContent=drive?"Aussteigen":"Einsteigen";
 $("#jump").textContent=drive?"Bremse":"Springen";
 $("#hints").hidden=drive;
 if(!drive)return;
 const speed=Math.round(abs(c.speed)*3.6);
 $("#kmh").textContent=speed;
 $("#gear").textContent=c.gear===-1?"R":c.gear?"D"+c.gear:"N";
 $("#speedLine").style.width=min(100,speed/1.55)+"%";
 $("#surface").textContent=abs(c.x)<=1200&&abs(c.z)<=25?"PISTE":abs(c.x-home.road)<5&&c.z>681?"ASPHALT":paved(c)?"BETON":"GRAS";
 $("#lamps").textContent=c.braking?"BREMSE":night.lights>.01?"LICHT AN":"TAG"
}
function switchVehicle(){
 if(!menu&&(ifsb.pilot||planeNear())){active();sounds();ifBoard();dirty=true;drawHud();return}
 if(menu||inCab||flight.view||heli.towing)return;
 active();sounds();
 const wasHeli=heli.pilot||nearbyAircraft();
 let msg=airportVehicle();dirty=true;
 if(wasHeli){drawHud();return}
 if(cleaner.drive&&!msg){startBlower();drawHud();return}
 if(msg)show(msg,1650);
 else if(car.drive)show("W · Gas    A / D · Lenken    S · Bremsen    C · Kamera",2700);
 else show("Ausgestiegen",1100);
 vehicleSound();drawHud()
}
function cameraSwap(){
 if(!menu&&ifsb.pilot){ifsb.inside=!ifsb.inside;ifsb.look=ifsb.orbit=0;dirty=true;drawHud();return}
 if(menu)return;
 if(heli.pilot){
  heli.inside=!heli.inside;heli.orbit=heli.look=0;dirty=true;
  show(heli.inside?"Heli · Cockpit":"Heli · Außenansicht",920);return
 }
 if(!car.drive)return;
 car.inside=!car.inside;car.orbit=car.look=0;dirty=true;
 show(car.inside?"Fahrerperspektive":"Außenansicht",900)
}
function parkNearEntrance(k){
 const bay=hangars[3];
 const dest=k===1?[...cabPoint(5.45,14.5),0]:[...place(bay.x,bay.z,bay.a,7.63,-17.83),bay.a+pi];
 if(carClear(...dest))seatAt(...dest);
 car.speed=0;car.drive=false;updateVehicleMesh()
}
function driverTravel(k){
 const [,x,z,yaw]=spots[k];
 const special=[
  [parked[0],parked[1],ramp.a-.29],[...cabPoint(1.6,14.4),0],[...ap(-222,-13),ramp.a-pi/2-.155],
  [...place(x,z,yaw,0,9),yaw],[-1214,0,pi/2],[1214,0,-pi/2],[home.road,home.park,0],[...place(x,z,yaw,0,6),yaw],[-1234,0,pi/2]
 ];
 let [X,Z,a]=special[k];
 if(carClear(X,Z,a)){seatAt(X,Z,a);return}
 if(carClear(x,z,yaw)){seatAt(x,z,yaw);return}
 show("Diese Position ist belegt.")
}
function extraControls(){
 $("#weather").onclick=$("#goTime").onclick=$("#closeTime").onclick=$("#applyTime").onclick=toggleTime;
 $("#timeSlider").oninput=e=>previewSun(+e.target.value);
 for(let btn of document.querySelectorAll("#presets button"))btn.onclick=()=>previewSun(+btn.dataset.hour*60);
 $("#switchCar").onclick=switchVehicle;$("#switchView").onclick=cameraSwap;
 $("#bumps").oninput=e=>cleaner.strength=privat.strength=followMe.strength=+e.target.value;
 const button=$("#jump");
 button.onpointerdown=e=>{
  e.preventDefault();active();
  if(ifsb.pilot){button.setPointerCapture(e.pointerId);ifsb.touch=1}
  else if(heli.pilot){button.setPointerCapture(e.pointerId);heli.liftTouch=1}
  else if(car.drive){button.setPointerCapture(e.pointerId);car.brakeTouch=true}
  else jumpTime=.17
 };
 button.onlostpointercapture=()=>{ifsb.touch=0;car.brakeTouch=false;heli.liftTouch=0};
 dayText()
}
