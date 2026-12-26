"use strict";
function linesFor(e){
 const f=flight,from=origins[f.origin],dark=night.dark>.6;
 let hello=dark?"Guten Abend!":"Hallo!";
 if(atOder(e)&&e.role==="ramp")return [hello+" Willkommen in Oderblick! Ich bin Lea und kümmere mich heute ums Vorfeld.",
  ["Wie groß ist die Bahn hier?","Unsere Asphaltbahn ist 1.500 Meter lang. Von hier siehst du den mittleren der drei Rollwege."],
  ["Wo kann ich mich umsehen?","Die Hangars am Vorfeld sind offen. David steht beim Clubhaus und erzählt dir bestimmt von seinem letzten Flug."],
  ["Wie komme ich mit der D-IFSB zurück?","Drück I, dann stehst du auf der 26 in Richtung Neuhardenberg. Mit L kann die Flughilfe übernehmen."]];
 if(atOder(e)&&e.role==="guest")return [hello+" Ich bin David. Vorhin bin ich von Neuhardenberg rübergeflogen.",
  ["Was hast du von oben gesehen?","Zwischen den Feldern liegt ein See. Am besten siehst du ihn, wenn du in der Außenansicht mit den Pfeiltasten zur Seite schaust."],
  ["Woran erkenne ich Neuhardenberg?","Der Solarpark glänzt schon von Weitem. Auf dem Rückweg liegt die Bahn genau zwischen den Modulreihen."],
  ["Wie klingt die D-IFSB von hier?","Erst hört man ein tiefes Brummen. Beim Vorbeifliegen schwillt es ganz leicht an und ab. Die beiden Propeller drehen sich ein kleines bisschen unterschiedlich."]];
 const lines={
  ground:[hello+" Ich helfe heute am Heliport aus. Ich bin gespannt, wie die D-HEDN aus der Luft aussieht!",
   ["Wie komme ich in die Luft?","Öffne das Tor am Shelter mit R. Mit B schiebst du die Maschine auf die Markierung. Steig mit E ein und halte die Leertaste zum Abheben gedrückt."],
   ["Wie komme ich zurück?","Du kannst mit Shift über einer freien Fläche landen. L bringt dich automatisch nach Hause. Steig aus und öffne das Tor, dann kannst du die D-HEDN mit B hineinschieben."],
   ["Schaut ihr mir beim Fliegen zu?","Na klar! Ben und ich winken dir vom Rand des Heliports zu. Martin im Tower meldet sich beim Abheben."]],
  ramp:[hello+" Ich habe heute Vorfelddienst. Zwischen den Maschinen gibt es immer was zu tun.",
    ["Was prüfst du da?",e.name==="Kira"?"Ich schaue, ob der Stand vor der Flugleitung für unseren Gast frei ist. Vom Tower aus hast du einen guten Blick darauf.":"Auf meiner Liste stehen die Parkpositionen. Vorhin habe ich direkt neben einem Rad noch eine lose Schraube gefunden."],
    ["Erwartet ihr heute Besuch?",f.active?"Felix kommt aus "+from[0]+". Sein Flieger ist der weiß-rote Hochdecker D-EMAR.":"Wenn du eine Landung sehen möchtest, schau bei Martin im Tower vorbei. Auf der Karte ist das die Nummer 2."],
    ["Wo finde ich die anderen?","Rico fährt seine Runde übers Vorfeld. Ein paar Leute vom Verein sind bei den Sheltern. Drück M und dann 4, um direkt zu ihnen zu kommen."]],
  tech:[hello+" Gut, dass du vorbeischaust. Ich bin gerade mit der Sichtprüfung beschäftigt.",
    ["Welches Flugzeug magst du am liebsten?","Die Zweimotorige vor dem Hangar. Diesen tiefen Klang von zwei Propellern erkennst du sogar mit geschlossenen Augen."],
    ["Was steht als Nächstes an?","Ich gleiche meine Notizen mit dem Bordbuch ab. Dann geht’s rüber zum Westvorfeld."],
    ["Kennst du den Piloten der D-EMAR?","Klar, Felix war vor ein paar Wochen schon hier. Frag ihn mal nach der Aussicht aus dem Cockpit."]],
  driver:["Moin! Ich halte mal kurz an. Brauchst du was?",
    ["Was hast du geladen?","Die Kiste hinten ist für die Kollegen am Hangar. Darin sind frische Warnwesten und ein neuer Gehörschutz."],
    ["Wie weit fährst du heute?","Meistens pendle ich zwischen den Stellplätzen. Auf meiner letzten Runde hat jemand am Rollweg seinen Rucksack vergessen."],
    ["Wo steht mein Auto?","Der gelbe Follow-Me-Wagen wartet auf dich. Mit E kannst du ihn auf einer freien Fläche zu dir holen."]],
  patrol:["Hi! Ich laufe meine Runde zwischen den Stellplätzen.",
    ["Warum gehst du die Strecke zu Fuß?","Kleine Teile sehe ich so besser. Vorhin lag da zum Beispiel ein schwarzer Kabelbinder auf dem Beton."],
    ["Gibt es einen guten Platz zum Zuschauen?","Probier mal die Fenster der Flugleitung. Du kannst im Tower sogar die Ankunft eines Flugzeugs planen."]],
  atc:[hello+" Ich bin Martin, heute habe ich die Flugleitung. "+(f.active?"Die D-EMAR steht auf meiner Liste.":"Wir können jederzeit einen Besuch einplanen."),
    ["Einen Anflug planen",openPlanner],
    ["Was macht ein Flugleiter?","Ich gebe den Piloten Informationen zum Flugplatz und halte die Flugbewegungen im Blick. Im Spiel begleite ich den Gast bis zum Stellplatz vor unserem Fenster."],
    ["Was kann ich am Funk hören?",f.active?"Felix meldet sich im Endanflug auf die "+f.runway+" und noch einmal, wenn er die Piste verlassen hat.":"Wähle mit G den Startflugplatz, die Piste und den Zeitpunkt. Felix meldet sich dann mit seinem Kennzeichen D-EMAR."],
    ["Wo treffe ich den Piloten?","Er parkt vor der Flugleitung. Drück Q, um wieder nach draußen zu gehen. Sobald er ausgestiegen ist, kannst du mit ihm reden."]],
  pilot:["Hallo! Ich bin Felix. Schön, wieder in Neuhardenberg zu sein. Ich komme gerade mit der D-EMAR aus "+from[0]+".",
    ["Wie war dein Flug?",from[2]+" "+(dark?"In der Dämmerung war das Leuchten der Piste besonders schön.":"Bei dem klaren Wetter konnte ich ziemlich weit schauen.")],
    ["Wie lange warst du unterwegs?","Ab "+from[0]+" waren es heute "+from[1]+". Das Rollen von der Piste bis hierher zieht sich danach ganz schön."],
    ["Wie war die Landung auf der "+f.runway+"?",f.runway==="26"?"Ganz ruhig. Ich bin Richtung Westen ausgerollt und konnte gleich auf Alpha abbiegen.":"Beim Aufsetzen war der Wind ruhig. Danach habe ich auf der Bahn gewendet und bin zurück zu Alpha gerollt."],
    ["Was fliegst du da genau?","Eine Cessna 172, ein einmotoriger Hochdecker. Ich mag den freien Blick unter den Tragflächen, gerade hier über dem Oderbruch."]],
  guest:[e.club?"Hallo! Wir schauen gerade, wer zur Null Acht rollt. Hier am Fenster sieht man fast die ganze Bahn.":e.seat?"Hi! Schön, dass du kurz anhältst. Wir machen gerade eine Pause vor dem Shelter.":"Servus! Ich bin heute mit dem Verein am Platz.",
    ["Was fliegst du?",["Meistens einen alten Hochdecker. Mit dem war ich letzte Woche an der Ostsee.","Ich fliege einen kleinen Tiefdecker. Der Heimflug am Abend ist oft der schönste Teil des Tages.","Zuletzt war ich mit einem Freund in einer Zweimotorigen unterwegs. Die alten Instrumente haben es mir angetan."][e.variant%3]],
    ["Was gefällt dir an Neuhardenberg?","Die vielen alten Shelter. Und der Kontrast zwischen der riesigen Bahn und unseren kleinen Maschinen ist schon besonders."],
    ["Wer ist heute noch da?",f.active?"Felix ist mit der D-EMAR unterwegs gewesen. Am Tower kannst du ihn treffen.":"Ein paar von uns sitzen mit Klappstühlen am Grill. Martin ist oben im Tower und Rico fährt übers Vorfeld."]],
  cook:["Na, auch schon Hunger? Gleich ist die nächste Runde fertig.",
    ["Was liegt auf dem Grill?","Bratwürste und Zucchini. Die erste Runde war so schnell weg, dass ich selbst keine abbekommen habe."],
    ["Seid ihr oft hier?","Wir treffen uns nach dem Fliegen an verschiedenen Sheltern. Wer zuerst da ist, holt die Klappstühle raus."],
    ["Bist du heute geflogen?","Ja, eine kleine Runde über das Oderbruch. Auf dem Rückweg konnte ich von oben schon die ersten Leute hier sitzen sehen."]]
 };
 return lines[e.role]
}
function nearby(){
 if(inCab)return [officer,...towerPilots].sort((a,b)=>distTo(a.x,a.z)-distTo(b.x,b.z));
 if(ifsb.pilot||car.drive||flight.view||heli.pilot||heli.towing)return [];
 const score=e=>hypot(e.x-player.x,e.z-player.z)+1.85*(1-cos(pointAt(player.x,player.z,e.x,e.z)-player.yaw));
 return folk.filter(e=>e.visible&&!e.club&&e!==officer&&(e!==visitor||flight.stage==="Angekommen")&&hypot(e.x-player.x,e.z-player.z)<(e.seat||e.role==="cook"?7.2:e===visitor?6.8:6.5)).sort((a,b)=>score(a)-score(b))
}
function talk(e){
 let [greeting,...list]=linesFor(e);
 $("#speaker").textContent=e.name;$("#role").textContent=e.job.toUpperCase();$("#said").textContent=greeting;
 const box=$("#topics"),also=$("#also");box.replaceChildren();also.replaceChildren();
 for(const [i,[q,a]] of list.entries()){
  let b=document.createElement("button"),k=document.createElement("kbd");
  k.textContent=i+1;b.append(k,document.createTextNode(q));box.append(b);
  b.onclick=()=>{
    if(typeof a==="function"){a();return}
    $("#said").textContent=a;
    for(let n of box.children)n.classList.toggle("active",n===b)
  }
 }
 for(let p of nearby().filter(p=>p!==e)){
  if(!also.children.length){let s=document.createElement("small");s.textContent="AUCH HIER";also.append(s)}
  let b=document.createElement("button");b.textContent=p.name;b.onclick=()=>talk(p);also.append(b)
 }
 const facing=pointAt(player.x,player.z,e.x,e.z);
 player.yaw=facing+.115;player.pitch=Math.atan2(e.y+(e.seat?1.06:1.482)-player.eye,hypot(e.x-player.x,e.z-player.z));
 if(e!==officer&&!e.seat&&!e.onCart&&e.role!=="cook")e.a=facing+pi;
 dirty=true;panel("chat")
}
function interaction(){
 if(menu==="chat"){panel(null);return}
 if(menu||car.drive||flight.view||heli.pilot||heli.towing)return;
 active();
 if(nearEntry()){show("Geh einfach die Treppe hinauf.");return}
 const e=nearby()[0];if(e)talk(e);
 else show("Geh näher an jemanden heran, um ein Gespräch zu starten.",1650)
}
function leaveCab(){
 if(menu||!inCab||flight.view)return;
 enterCab(false);dirty=true;drawHud()
}
function adjustPlan(){
 let seconds=+$("#delay").value;
 $("#launchBtn").textContent=seconds?"Anflug einplanen":"Anflug jetzt anmelden";
 $("#landingETA").textContent="Die Maschine setzt etwa "+(25+seconds)+" Sekunden nach deiner Bestätigung auf. Danach rollt sie über Alpha zum Tower an der 08."
}
function openPlanner(){
 if(!inCab||flight.view)return;
 if(!runwayFree()){show("Pistendienst auf der Bahn · mit J übernehmen und nach der Reinigung abfahren.");return}
 if(menu==="tower"){panel(null);return}
 let busy=flight.active&&flight.stage!=="Angekommen";
 $("#planner").hidden=busy;$("#existingFlight").hidden=!busy;
 if(busy){
   $("#flightCopy").textContent="D-EMAR aus "+origins[flight.origin][0]+" · Piste "+flight.runway+" · "+flight.stage;
   $("#repeatCall").textContent=flight.t<0?"Jetzt am Funk anmelden":"Funkspruch wiederholen"
 }
 adjustPlan();panel("tower")
}
function trackSwitch(){
 if(ifsb.pilot||heli.pilot||heli.towing)return;
 const f=flight;
 if(!f.active||f.t<0||car.drive||menu||f.stage==="Angekommen")return;
 resetInput();f.view=!f.view;dirty=true;drawHud()
}
function changeRate(){
 let f=flight;
 if(!menu&&f.active&&f.stage!=="Angekommen"&&f.more<0){
   f.rate=f.rate===1?4:f.rate===4?12:1;drawHud()
 }
}
function nextPhase(){
 const f=flight;
 if(!f.active||menu||f.stage==="Angekommen")return;
 if(f.t<0)f.t=0;
 else if(f.more>=0)f.t=f.plan.duration+9;
 else {
  let next=f.plan.segments.find(g=>g.at>f.t+.001);
  f.t=next?next.at:f.plan.duration
 }
 advanceArrival(0);dirty=true;drawHud()
}
function greetPilot(){
 if(ifsb.pilot||heli.pilot||heli.towing)return;
 if(!visitor.visible||flight.stage!=="Angekommen"||menu)return;
 if(car.drive){car.speed=0;if(board())return}
 enterCab(false);
 [player.x,player.z]=cabPoint(-8.98,-1.69);
 player.yaw=pointAt(player.x,player.z,visitor.x,visitor.z);player.pitch=-.087;
 drawHud();dirty=true
}
function airportInputs(){
 $("#speakBtn").onclick=interaction;$("#leaveBtn").onclick=leaveCab;$("#comBtn").onclick=openPlanner;
 $("#delay").onchange=adjustPlan;
 $("#launchBtn").onclick=()=>{
  panel(null);active();sounds();quietRadio();
  scheduleArrival($("#runwaySel").value,+$("#origin").value,+$("#delay").value,$("#trackNow").checked);
  $("#toast").style.display="none";dirty=true;drawHud()
 };
 $("#repeatCall").onclick=()=>{
  panel(null);sounds();
  if(flight.t<0)nextPhase();else announce(["Einparken","Ausstieg"].includes(flight.stage)?"Einparken":["Rollweg A","Vorfeld"].includes(flight.stage)?"Rollweg A":"Endanflug")
 };
 $("#cancelFlight").onclick=()=>{clearArrival();quietRadio();panel(null);openPlanner();dirty=true};
 $("#trackBtn").onclick=trackSwitch;$("#rateBtn").onclick=changeRate;$("#nextBtn").onclick=nextPhase;
 $("#visitBtn").onclick=greetPilot;
 $("#closeArrival").onclick=()=>{flight.dismissed=true;drawHud()};
 if(window.speechSynthesis)window.speechSynthesis.getVoices()
}
function airportKeys(k){
 if(k==="KeyR"&&(!menu||menu==="chat")){interaction();return true}
 if(menu==="chat"&&/^Digit[1-4]$/.test(k)){$("#topics").children[+k.slice(-1)-1]?.click();return true}
 if(k==="KeyG"&&inCab&&(!menu||["chat","tower"].includes(menu))){openPlanner();return true}
 if(menu)return false;
 if(k==="KeyQ"&&inCab){leaveCab();return true}
 if(k==="KeyV"){trackSwitch();return true}
 if(k==="KeyX"){changeRate();return true}
 if(k==="KeyN"&&flight.active){if(flight.stage==="Angekommen")greetPilot();else nextPhase();return true}
 if(k==="KeyH")return false;
 if(flight.view)return true;
 return inCab&&k==="KeyE"
}

function airportHud(){
 const f=flight,e=nearby()[0],done=f.stage==="Angekommen";
 $("#hud").classList.toggle("inTower",inCab);$("#hud").classList.toggle("tracking",f.view);
 $("#speakBtn").hidden=!e;
 $("#speakBtn span").textContent=e?"Mit "+e.name+" sprechen":"";
 $("#comBtn").hidden=$("#leaveBtn").hidden=!inCab;
 $("#flightCard").hidden=!f.active||!!f.dismissed;
 $("#airwaves").hidden=!f.active||f.radioLeft<=0;
 $("#salute").hidden=!hello||hello.until<clock||!$("#airwaves").hidden;
 if(hello)$("#salute").textContent=hello.name+" winkt dir zu!";
 if(!f.active)return;
 $("#rw").textContent="PISTE "+f.runway;
 $("#phase").textContent=f.stage;$("#eta").textContent=f.t<0?Math.ceil(-f.t)+" s":done?"Am Tower":f.more>=0?"":Math.round(f.v*1.944)+" kt";
 $("#trackTools").hidden=done;$("#visitBtn").hidden=$("#closeArrival").hidden=!done;
 $("#trackBtn").hidden=car.drive||f.t<0;
 $("#trackBtn span").textContent=f.view?"Zurück":"Kamera";
 $("#rateBtn").hidden=f.more>=0;$("#rateBtn span").textContent=f.rate+"×";
 $("#channel").textContent=done?"VORFELD  /  EDON":"119.130 MHz   /   D-EMAR";
 $("#airwaves span").textContent=f.radio
}
function mapTraffic(c,mini){
 let f=flight;
 function dot(x,z,r,color){
  c.fillStyle=color;c.strokeStyle="#102438";c.lineWidth=mini?1.4:3;
  c.beginPath();c.arc(x,z,r,0,2*pi);c.fill();c.stroke()
 }
 if(mini){
   for(let p of folk)if(p.visible&&(inCab||p!==officer&&!p.club))dot(p.x,p.z,p===visitor?6:3.71,p===visitor?"#ffee93":"#61dfca")
 }else for(let c0 of campSites)dot(c0.x,c0.z,9,"#61dfca");
 if(f.active&&f.t>=0){
  c.save();c.translate(f.x,f.z);c.rotate(f.a);
  let u=mini?1.66:3.38;c.scale(u,u);
  c.fillStyle="#ff987e";c.fillRect(-6,-1,12,2);c.fillRect(-1,-5,2,10);c.fillRect(4,-2,1.3,4);c.restore()
 }
}
function drawAirportFrame(){
 const eye=ifsb.pilot?ifView():flight.view?trackCamera():heli.pilot||heli.towing?heliView():car.drive?driverView():player;
 regionStep(clock,eye);showLife(clock,eye);animatedPlane(eye);renderOperations(eye);drawIF(eye);
 if(!menu)propSound(eye);
 device.draw(eye,flight.view?49*rad:fov)
}
