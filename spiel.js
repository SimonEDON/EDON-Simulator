"use strict";
let device,canvas,menu=null,started=false,locked=false,drag=false,hiddenHud=false;
let dirty=true,coarse=matchMedia("(pointer:coarse)").matches,first=true,lastMove=0;
let wantLock=false,canLock=true,dragId=-1,ox=0,oy=0;
let fov=59*rad,scale=0,clock=0,toastTimer,viewTimer;
let ac,master,noise,nextBird=4;
const vol=$("#volume"),sens=$("#sens"),quality=$("#quality"),bob=$("#bob");
function show(text,ms=2400){
 const el=$("#toast");clearTimeout(toastTimer);el.textContent=text;el.style.display="block";toastTimer=setTimeout(()=>el.style.display="none",ms)
}
function sounds(){
 if(!window.AudioContext||menu)return;
 try{
  if(ac){ac.resume().catch(()=>{});return}
  ac=new AudioContext();master=ac.createGain();master.gain.value=+vol.value;master.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
  const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  for(let f of [335,1140]){
    const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
    src.buffer=noise;src.loop=true;filter.type="lowpass";filter.frequency.value=f;
    gain.gain.value=f>500?.023:.072;src.connect(filter).connect(gain).connect(master);src.start()
  }
 }catch(e){ac=null}
}
function stepSound(land){
 if(!ac||!master||!noise||ac.state!=="running")return;
 let hard=paved(player),t=ac.currentTime;
 for(let f of [hard?155:97,hard?1550:2770]){
  let src=ac.createBufferSource(),g=ac.createGain(),filter=ac.createBiquadFilter();
  src.buffer=noise;filter.type="lowpass";filter.frequency.value=f*range(.8,1.22);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime((land?1.32:1)*(f<200?1.3:hard?.17:.14),t+.009);
  g.gain.exponentialRampToValueAtTime(.0001,t+(hard?.185:.27));
  src.connect(filter).connect(g).connect(master);src.start(t,range(.1,2.4));src.stop(t+.32)
 }
}
function chirp(){
 nextBird=clock+range(6.7,14);
 if(!ac||!master||ac.state!=="running")return;
 let f=range(2130,2790);
 for(let i=0;i<3;i++){
  const t=ac.currentTime+i*.153,o=ac.createOscillator(),g=ac.createGain();
  o.frequency.setValueAtTime(f+i*184,t);o.frequency.exponentialRampToValueAtTime(f*1.35,t+.045);
  o.frequency.exponentialRampToValueAtTime(f*.85,t+.107);
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(.016,t+.024);g.gain.exponentialRampToValueAtTime(.00001,t+.135);
  o.connect(g).connect(master);o.start(t);o.stop(t+.15)
 }
}
function active(){
 if(!started)sounds();started=true;
 $("#hints").classList.add("off");
 lastMove=performance.now();dirty=true
}
function hint(){
 if(!locked&&!menu&&!coarse)$("#hints").classList.remove("off");
 $("#mouseLabel").textContent=canLock?"Zum Umsehen ins Bild klicken":"Zum Umsehen mit der Maus ziehen"
}
function grab(){
 if(menu||coarse||locked)return;
 active();sounds();
 let failed=()=>{canLock=false;wantLock=false;hint()};
 if(!canvas.requestPointerLock){failed();return}
 wantLock=true;
 try{canvas.requestPointerLock()?.catch(failed)}catch(e){failed()}
}
function unlock(){
 wantLock=false;
 if(document.pointerLockElement===canvas)document.exitPointerLock();
 locked=false
}
function panel(which,lockAfter=false){
 if(menu==="time")commitSun();
 resetInput();ifsb.touch=0;heli.liftTouch=0;car.brakeTouch=false;drag=false;dragId=-1;wantLock=false;menu=which;
 $("#hud").hidden=!!which||hiddenHud;
 $("#veil").hidden=!which||which==="time";$("#sunPanel").hidden=which!=="time";$("#pauseMenu").hidden=which!=="pause";$("#mapMenu").hidden=which!=="map";
 $("#towerPanel").hidden=which!=="tower";$("#chatPanel").hidden=which!=="chat";
 $("#veil").classList.toggle("chat",which==="chat");
 if(which){
  stopConversation();
  if(spoken)window.speechSynthesis?.pause();
  unlock();ac?.suspend().catch(()=>{});
  if(which==="map"){drawMap($("#chart").getContext("2d"),false);drawRouteIF()}
  (which==="time"?$("#timeSlider"):$("#"+which+"Menu .close")||$("#"+which+"Panel .close")).focus({preventScroll:true})
 }else{
  canvas.focus({preventScroll:true});dirty=true;drawHud();lastMove=performance.now();
  if(started)sounds();
  if(spoken)window.speechSynthesis?.resume();
  if(lockAfter)grab();else hint()
 }
}
function travel(i){
 if(ifsb.pilot){show("Erst die D-IFSB landen und mit E aussteigen.");return}
 if(!canTravel()){
  show(!estate.access?"Scanne zuerst deinen Spielausweis am Tor.":heli.pilot?"Lande und steige zuerst aus.":"Warte kurz, bis der Heli steht.");return
 }
 estate.guide=false;
 flight.view=false;
 if(inCab)enterCab(false);
 if(i===8){
  panel(null,false);active();beginDuty();dirty=true;drawHud();return
 }
 if(!runwayFree())parkCleaner();
 if(car.drive&&(i===1||i===7)){parkNearEntrance(i);vehicleSound()}
 if(car.drive)driverTravel(i);
 else {
   moveTo(i);
   for(let j=0;j<5;j++){
    const x=player.x,z=player.z;constrain(player,0);
    if(hypot(player.x-x,player.z-z)<.001)break
   }
   updateVehicleMesh()
 }
 panel(null,false);show(spots[i][0],1250);
}
function full(){
 try{
  let req=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  req?.catch(()=>show("Für Vollbild im Browser F11 drücken."))
 }catch(e){show("Für Vollbild im Browser F11 drücken.")}
}
function look(dx,dy,touch=false){
 if(menu||flight.view)return;
 let m=.0024*Number(sens.value)*(touch?1.75:1)*(zoom?.39:1);
 if(ifsb.pilot){
   const f=ifsb;
   f.orbit=clamp(f.orbit+dx*m,f.inside?-.98:-pi,f.inside?.98:pi);
   f.look=clamp(f.look-dy*m,f.inside?-.46:-1.01,.31);f.lookTime=2.91;
   lastMove=performance.now();dirty=true;return
 }
 if(heli.pilot){
   heli.orbit=clamp(heli.orbit+dx*m,heli.inside?-1.42:-pi,heli.inside?1.42:pi);
   heli.look=clamp(heli.look-dy*m,-1.03,.319);heli.lookTimer=2.2;
   lastMove=performance.now();dirty=true;return
 }
 if(heli.towing)return;
 if(car.drive){
   car.orbit=clamp(car.orbit+dx*m,car.inside?-1.28:-pi,car.inside?1.28:pi);
   car.look=clamp(car.look-dy*m,-.36,.41);car.lookTimer=1;
   lastMove=performance.now();dirty=true;return
 }
 player.yaw+=clamp(dx,-450,450)*m;player.pitch=clamp(player.pitch-dy*m,-1.511,1.511);lastMove=performance.now();dirty=true
}
function input(){
 $("#position").onclick=()=>panel("map");$("#goMap").onclick=()=>panel("map");
 $("#pauseGame").onclick=()=>panel("pause");$("#fullScreen").onclick=full;
 $("#capture").onclick=grab;$("#resume").onclick=()=>panel(null,true);
 document.querySelectorAll(".close").forEach(btn=>btn.onclick=()=>panel(null));
 $("#veil").onclick=e=>{if(e.target===$("#veil"))panel(null)};
 $("#volume").oninput=()=>{if(master)master.gain.value=+vol.value};
 for(let [i,[name,x,z]] of spots.entries()){
   let pin=document.createElement("button"),button=document.createElement("button");
   button.innerHTML="<b>"+(i+1)+"</b>"+name;
   pin.textContent=i+1;pin.title=name;pin.setAttribute("aria-label","Zu "+name);
   let X=(x-mapBounds[0])/mapBounds[2]*100,Y=(z-mapBounds[1])/mapBounds[3]*100;
   let [dx,dz]=pinShift(i);X+=dx;Y+=dz;
   pin.style.left=X+"%";pin.style.top=Y+"%";pin.onclick=button.onclick=()=>travel(i);
   $("#destinations").append(button);$("#pins").append(pin)
 }
 window.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.code;
  if(e.repeat){if(!menu&&(k==="Space"||k.startsWith("Arrow")))e.preventDefault();return}
  if(k==="KeyT"){e.preventDefault();toggleTime();return}
  if(k==="KeyM"){panel(menu==="map"?null:"map");return}
  if(k==="KeyP"||k==="Escape"){panel(menu?null:"pause");return}
  if(k==="KeyF"){full();return}
  if(ifKey(k)||!ifsb.pilot&&(operationsKey(k)||tripKey(k)||airportKeys(k))){e.preventDefault();return}
  if(menu){
   if(menu==="map"&&/^Digit[1-9]$/.test(k))travel(Number(k.slice(-1))-1);
   return
  }
  if(k==="KeyE"){e.preventDefault();switchVehicle();return}
  if(k==="KeyC"){e.preventDefault();cameraSwap();return}
  if(k==="KeyH"){hiddenHud=!hiddenHud;$("#hud").hidden=hiddenHud;return}
  if(!/^(Key[WASD]|ShiftLeft|ShiftRight|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Space)$/.test(k))return;
  e.preventDefault();active();keys.add(k);
  if(k==="Space"&&heli.pilot&&heli.y<.08&&!heli.auto)heli.lift=true;
  if(k==="Space"&&!ifsb.pilot&&!car.drive&&!heli.pilot&&!heli.towing)jumpTime=.16
 });
 window.addEventListener("keyup",e=>keys.delete(e.code));
 document.addEventListener("pointerlockchange",()=>{
  const had=locked;locked=document.pointerLockElement===canvas;
  if(locked){
    if(menu){unlock();return}
    wantLock=false;drag=false;canLock=true;active()
  }else if(had&&!menu){panel("pause")}
 });
 document.addEventListener("pointerlockerror",()=>{wantLock=false;canLock=false;hint()});
 document.addEventListener("mousemove",e=>{if(locked)look(e.movementX,e.movementY)});
 canvas.addEventListener("contextmenu",e=>e.preventDefault());
 canvas.addEventListener("pointerdown",e=>{
   if(menu)return;active();sounds();
   if(e.button===2){zoom=true;return}
   if(e.button!==0||locked)return;
   drag=true;dragId=e.pointerId;ox=e.clientX;oy=e.clientY;
   if(e.pointerType==="mouse"&&!coarse)grab();
   if(!locked)try{canvas.setPointerCapture(e.pointerId)}catch(e){}
 });
 canvas.addEventListener("pointermove",e=>{
  if(locked||!drag||e.pointerId!==dragId||menu)return;
  let x=e.clientX,y=e.clientY;look(x-ox,y-oy,e.pointerType!=="mouse");ox=x;oy=y
 });
 for(let event of ["pointerup","pointercancel"]){
  window.addEventListener(event,e=>{
   if(e.pointerId===dragId){drag=false;dragId=-1}if(e.button===2||event==="pointercancel")zoom=false
  })
 }
 let joy=$("#stick"),button=$("#jump"),joyId;
 function drive(e){
   if(e.pointerId!==joyId)return;
   let b=joy.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
   let s=max(38,hypot(x,y));stickX=x/s;stickY=y/s;
   $("#knob").style.transform="translate("+stickX*34+"px,"+stickY*34+"px)"
 }
 joy.onpointerdown=e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);active();sounds();drive(e)};
 joy.onpointermove=drive;
 joy.onlostpointercapture=()=>{joyId=-1;stickX=stickY=0;$("#knob").style.transform=""};
 extraControls();airportInputs();tripInputs();operationsInputs();ifInputs();
 window.addEventListener("blur",()=>{resetInput();ifsb.touch=0;heli.liftTouch=0;drag=false;if(started&&!menu&&locked)panel("pause")});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&started&&!menu)panel("pause")});
 window.addEventListener("resize",()=>{scale=0;dirty=true});
 canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();show("Grafik wird neu geladen …")});
 canvas.addEventListener("webglcontextrestored",()=>location.reload())
}
let lastFrame=0,lastDraw=0,lastHud=0;
function tick(now){
 const elapsed=lastFrame?clamp((now-lastFrame)/1000,.001,1):.016,dt=min(device.gpu?.25:.41,elapsed);lastFrame=now;
 if((!menu||menu==="time"||menu==="chat"&&dirty)&&!document.hidden){
   commitSun();
   if(!menu){
    clock+=dt;living(dt,clock);advanceArrival(elapsed);rollTraffic(dt);talkNear(dt);
    if(!estate.access&&estate.scan||estate.door!==Number(estate.open)){dirty=true;lastMove=now}
    estateStep(dt);
    if(flight.view){resetInput();dirty=true;lastMove=now}
   }
   if(clock>nextBird&&night.dark<.65&&!ifsb.pilot&&!car.drive&&!heli.pilot&&!menu)chirp();
   const movingNow=keys.size||hypot(player.vx,player.vz)>.01||abs(stickX)+abs(stickY)>.01||!player.grounded||abs(player.eye-1.715-player.y)>.002||jumpTime>0;
   if(!menu&&(heli.pilot||heli.towing||heli.rpm>0)){
    runHeli(dt);dirty=true;lastMove=now
   }
   if(!menu&&(ifsb.pilot||ifsb.rpm>0)){runIF(dt);dirty=true;if(ifsb.pilot)lastMove=now}
   if(!menu&&car.drive){
    const movingCar=abs(car.speed)>.01||abs(car.road)>.001||abs(car.kick)>.001||movingNow||car.brakeTouch;
    runCar(dt,thump);vehicleSound();
    if(movingCar){dirty=true;lastMove=now}
   }else if(!menu&&!ifsb.pilot&&movingNow&&!flight.view&&!heli.pilot&&!heli.towing){timeStep(dt,bob.checked);dirty=true;lastMove=now}
   if(!menu)dutyStep(dt);
   if(!locked&&started&&!drag&&!coarse&&now-lastMove>4900)hint();
   const isActive=now-lastMove<280&&started;
   const high=quality.value==="full",light=quality.value==="light";
   const pixels=high?3500000:light?(device.gpu?1050000:241000):device.gpu?2640000:isActive?415000:1510000;
   const px=min(devicePixelRatio||1,sqrt(pixels/(innerWidth*innerHeight)),2);
   if(px!==scale){
     scale=px;canvas.width=max(1,Math.round(innerWidth*px));canvas.height=max(1,Math.round(innerHeight*px));dirty=true
   }
   let vfov=max(59,min(93,2*Math.atan(.786*innerHeight/innerWidth)/rad))*rad;
   let goal=zoom?22*rad:vfov;
   if(abs(goal-fov)>.0005){fov=first?goal:lerp(fov,goal,1-Math.exp(-dt*12.7));dirty=true}
   if(dirty||!menu&&now-lastDraw>(device.gpu?32:car.drive||flight.active?92:137)){
    wind(clock,player);
    if(car.drive)updateVehicleMesh();
    drawAirportFrame();lastDraw=now;dirty=false;
    if(now-lastHud>=48||first){drawHud();lastHud=now}
    if(first){first=false;$("#loading").hidden=true;$("#hud").hidden=false}
   }
 }
 requestAnimationFrame(tick)
}
const breathe=()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
async function init(){
 const sky=new Image();sky.src="himmel.webp";await sky.decode();
 makeSky(sky);materials();scenery();paving();taxiRoutes();
 $("#status").textContent="Flugzeuge und Hangar werden geladen …";await breathe();
 fleet();infrastructure();landscape();privateSite();detailGround();regionWorld();optimize();makeCar();buildCab();makeCommunity();buildVisitor();buildTrip();siteDetails();buildCleaner();buildTraffic();oderPeople();buildLights();
 $("#status").textContent="Vorfeld wird aufgebaut …";await breathe();
 device=renderer($("#view"));canvas=device.canvas;
 $("#engine").textContent=device.gpu?"3D-Grafik · WebGL":"3D-Grafik · Softwaremodus";
 moveTo(0);startTrip();input();requestAnimationFrame(tick)
}
function failure(e){
 $("#loading").hidden=false;$("#status").textContent="Der Rundgang konnte nicht geladen werden. Bitte die Seite neu laden.";
 console.error(e)
}
init().catch(failure);
