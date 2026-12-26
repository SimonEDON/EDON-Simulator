"use strict";
const cabPoint=(u,v)=>place(towerSite.x,towerSite.z,towerSite.a,u,v);
const cabLocal=p=>local(towerSite.x,towerSite.z,towerSite.a,p.x,p.z);
let inCab=false,towerPilots=[],scopeTex,metTex,scopeRefresh=-1;
function tower(){
 const red=0xc33824,cream=0xecebdd,frame=0x293f4b;
 begin(...cabPoint(0,0),towerSite.a,512,1420);
 box(0,.15,0,10.99,.3,7.535,0xbdc0bc,0,agedCement,4);
 box(0,1.56,0,10.407,2.733,7.03,cream,0,agedCement,5);
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   box(-4.57+2.285*i,1.58,3.54*s,1.01,2.63,.081,i%2?red:cream);
   if(i!==2){box(-4.57+2.285*i,1.665,3.605*s,1.39,1.41,.054,navy);
   sign(-4.57+2.285*i,1.666,3.642*s,1.256,1.296,canopy,s<0?pi:0)}
  }
  for(let j=0;j<7;j++){
    box(5.22*s,1.589,j-3,.102,2.619,1,j%2?red:cream);
    if(j===2||j===4)box(5.287*s,1.614,j-3,.035,1.212,1.346,navy)
  }
  box(0,2.924,s*3.793,10.98,.2,.16,frame);
  for(let q of [-1,1])rod([s*4.953,5.755,2.873*q],[s*4.953,q<0?9.05:7.09,2.873*q],.044,grey,.021);
  if(s<0)box(0,3.423,s*3.54,10.617,.83,.145,cream);
  else for(let j of [-1,1])box(j*3.21,3.423,s*3.54,4.18,.83,.145,cream);
  box(s*5.2,3.425,0,.171,.85,7.136,cream);
  for(let i=-4;i<=4;i+=2)if(i||s<0)box(i,3.443,s*3.641,.97,.78,.068,red);
  if(s<0)box(0,3.857,3.55*s,10.62,.096,.276,frame);
  else for(let j of [-1,1])box(j*3.21,3.857,3.55*s,4.18,.096,.276,frame);
  box(5.216*s,3.857,0,.224,.098,7.117,frame);
  for(let m of [-5.186,-3.212,-1.23,1.23,3.212,5.186])rod([m,3.836,3.545*s],[m*1.042,5.618,3.801*s],.058,frame);
  for(let m of [-1.76,0,1.76])rod([5.213*s,3.877,m],[5.41*s,5.627,m],.053,frame)
 }
 box(0,2.941,0,10.95,.116,7.695,0x939fa1);
 box(0,5.647,0,11.337,.219,8.05,0xdbe0de);
 box(0,5.803,0,11.438,.133,8.131,frame);
 box(0,5.935,-.17,8.918,.175,6.52,0xcacccd,0,steelplate,2);
 for(let m of [-1,1])rod([m*2.83,6.05,-2.36],[m*2.83,8.51,-2.36],.021,steel);
 box(3.621,6.105,1.997,.476,.32,.452,steel);
 rod([3.62,6.25,2],[3.62,6.55,2],.109,0xff322e,.119);
 box(-3.498,3.705,3.711,3.79,.663,.1,navy);
 sign(-3.49,3.701,3.778,3.57,.482,word("EDON    119.130","#172d3a","#f9f8ef",512,64));
 sign(3.386,3.528,3.697,1.778,.703,word("TOWER","#ffcd38","#112a3a",512,128));
 sign(-3.29,3.468,-3.687,3.468,.691,word("NEUHARDENBERG","#173748","#ffffff",512,128),pi);
 collide(0,0,10.63,7.27,0,0,6.02);solids.at(-1).towerBase=true;
 // Begehbare Außentreppe mit Podest und offener Glastür.
 for(let i=0;i<18;i++){
  const h=(i+1)/6,v=11-(i+.5)/3;
  box(0,h-.065,v,2.433,.127,.352,0x909795,0,agedCement,2);
  box(0,h-.016,v+.173,2.433,.041,.046,i%6===5?paintYellow:ink);
 }
 box(0,2.928,4.282,2.46,.14,1.464,0x989f9f);
 for(let s of [-1,1]){
  for(let i=0;i<7;i++){
   const h=i*.5+.091;
   rod([s*1.167,h,10.888-i],[s*1.167,h+1.016,10.888-i],.042,steel)
  }
  for(let h of [0,.552,1.11])rod([s*1.164,h,11],[s*1.164,h+3,5],h===0?.085:.05,h>1?paintYellow:frame);
  rod([s*1.164,4.11,5],[s*1.164,4.11,3.537],.05,paintYellow);
  box(s*1.145,4.301,3.641,.154,2.702,.214,frame);
  box(s*1.16,4.586,3.721,.126,.861,.081,0xffeece,0,utilityWhite);
  collide(s*1.207,7.402,.127,7.32,0,0,4)
 }
 box(0,5.368,3.864,2.621,.389,.24,navy);
 sign(0,5.367,3.991,2.365,.29,word("FLUGLEITUNG","#203446","#ffdc78",512,64));
 sign(0,5.363,3.729,2.268,.294,word("AUSGANG","#125848","#ffffff",512,64),pi);
 box(0,1.459,3.431,2.259,2.86,.241,ink);
 for(let i=0;i<3;i++)box(3.419+i*.186,.583,5.257,.158,1.14,.26,steel);
 end();
 night.points.push([towerSite.x,5.25,towerSite.z+3.99,0xffedc1,.87]);
}
function buildCab(){
 const lamp=utilityWhite;
 scopeTex=paper(512,256,()=>{},5);metTex=paper(512,256,()=>{},5);
 const radio=word("119.130","#132524","#9affc4",512,128);radio.style=5;
 const instrument=paper(512,256,(g,w,h)=>{
   g.fillStyle="#101e2c";g.fillRect(0,0,w,h);
   g.fillStyle="#98d2e8";g.font="bold 20px monospace";g.fillText("EDON    /    FLUGBUCH",20,34);
   g.font="19px monospace";
   for(let i=0;i<6;i++){
    g.fillStyle=i%2?"#1e3b51":"#192d41";g.fillRect(12,48+i*33,488,30);
    g.fillStyle=i%2?"#ebebdf":"#6de3c0";
    g.fillText(["D-IFSB    C421       HANGAR","D-HEDN    HELI       S 07","D-EMDE    C172       VORFELD","D-EKIM    PA28       S 04","D-EDON    C172       VORFELD","D-EVIK    C172       N 06"][i],24,69+33*i)
   }
 },5);
 const chart=paper(512,256,(g,w,h)=>{
  g.fillStyle="#dde4d8";g.fillRect(0,0,w,h);
  for(let i=0;i<28;i++){g.fillStyle="#abbfb7";g.fillRect(i*20,0,.8,256);g.fillRect(0,i*20,512,.8)}
  g.fillStyle="#32465a";g.fillRect(73,98,364,11);g.font="bold 17px sans-serif";g.fillText("08",46,111);g.fillText("26",445,111);g.fillText("NEUHARDENBERG    /    EDON",19,34);
  g.strokeStyle="#b46914";g.lineWidth=4;g.beginPath();g.moveTo(117,104);g.lineTo(91,121);g.lineTo(127,175);g.lineTo(211,206);g.stroke()
 });
 const glass=paper(128,128,(g,w,h)=>{
  let gradient=g.createLinearGradient(0,0,0,h);gradient.addColorStop(0,"#95c9ed51");gradient.addColorStop(.54,"#a3cceb0a");gradient.addColorStop(1,"#51758c42");
  g.fillStyle=gradient;g.fillRect(0,0,w,h)
 },2);
 begin(...cabPoint(0,0),0,0,520);
 for(let s of [-1,1]){
  for(let [left,right] of (s>0?[[-5.21,-1.19],[1.19,5.21]]:[[-5.21,5.21]])){
   quad([left*1.04,5.605,s*3.8],[right*1.04,5.605,s*3.8],[right,3.845,s*3.535],[left,3.845,s*3.535],0xffffff,glass)
  }
  quad([s*5.41,5.57,-3.8],[s*5.41,5.57,3.8],[s*5.21,3.83,3.545],[s*5.21,3.83,-3.545],0xffffff,glass)
 }
 end();
 begin(...cabPoint(0,0),0,0,117);
 rectangle(0,3.01,0,10.297,7.108,0x818b93,agedCement,0,2.56,1.75);
 rectangle(0,3.018,2.65,2.37,1.452,0x334a54,shutter,pi/2,1.42,.51);
 for(let x of [-3.714,-1.237,1.237,3.714]){
  for(let z of [-1.74,1.74]){
   box(x,5.517,z,1.723,.038,.291,0x56646c);
   box(x,5.486,z,1.653,.019,.246,0xfff9e3,0,lamp)
  }
 }
 for(let s of [-1,1]){
  box(s*5.056,3.828,0,.264,.063,7.121,navy);
  box(0,5.34,-3.642,10.533,.189,.151,navy)
 }
 box(0,3.808,-2.397,9.633,.102,1.419,0xd2c6a9,0,planks,2.44);
 box(0,3.724,-2.394,9.627,.095,1.374,navy);
 for(let u of [-4.403,-.16,4.399]){
  box(u,3.398,-2.34,.545,.782,.947,0x909a9a);
  for(let j=0;j<3;j++){
   box(u,3.14+j*.216,-1.849,.487,.187,.041,0xc8cdcd);
   box(u,3.159+j*.216,-1.817,.162,.024,.027,ink)
  }
 }
 for(let [i,x] of [-2.856,-1.666,1.24,2.418].entries()){
  box(x,3.874,-2.598,.395,.041,.278,ink);
  box(x,4.038,-2.598,.089,.336,.067,ink);
  box(x,4.254,-2.501,1.081,.609,.085,0x141c25);
  sign(x,4.254,-2.454,1.018,.535,[metTex,scopeTex,scopeTex,instrument][i]);
  box(x,3.878,-1.993,.618,.035,.206,ink);
  for(let a=0;a<15;a++)for(let j=0;j<4;j++)box(x-.271+a*.039,3.903,-2.057+j*.042,.034,.011,.035,0x758289);
  oval(x+.418,3.884,-1.996,.051,.035,.082,ink)
 }
 for(let u of [-.589,3.648]){
  box(u,3.994,-2.121,.656,.259,.469,0x152636);sign(u,4.035,-1.881,.393,.11,radio);
  for(let j=0;j<6;j++)box(u-.218+j*.086,3.932,-1.881,.061,.031,.048,j<2?0xa9d185:0x9ca7a9);
  rod([u,4.118,-2.17],[u-.113,4.409,-1.91],.013,ink);
  oval(u-.122,4.448,-1.904,.04,.063,.043,rubber)
 }
 chair(-1.763,3,-.974,-.127);chair(1.686,3,-.956,.368);
 box(4.636,3.433,1.582,.638,.849,2.76,0x71818a);
 for(let i=0;i<8;i++){box(4.577,4.075,.442+i*.125,.349,.42,.122,[0xb53429,0x263953,0x227472][i%3]);box(4.399,4.123,.442+i*.125,.015,.152,.079,snow)}
 box(4.585,4.16,2.36,.413,.596,.471,ink);box(4.339,4.133,2.36,.094,.343,.337,rubber);
 box(4.301,4.051,2.36,.269,.035,.368,steel);
 for(let [x,z] of [[-.524,-2.758],[-3.72,-1.971],[4.105,2.32],[-3.89,1.412],[-3.329,1.854]]){
  const y=z<0||x>0?3.869:3.766;
  rod([x,y,z],[x,y+.174,z],.069,0xf5ebd7,.083,12);
  rod([x,y+.174,z],[x,y+.177,z],.074,0x593320,.074,12)
 }
 rectangle(.346,3.868,-2.213,.707,.413,0xffffff,chart,.156);
 rod([-3.541,3.01,1.637],[-3.541,3.68,1.637],.141,ink,.081);
 rod([-3.541,3.677,1.637],[-3.541,3.763,1.637],.673,0xad7549,.676,20);
 rectangle(-3.411,3.774,1.522,.424,.255,0xffffff,chart,.442);
 for(let s of [-1,1])chair(-3.54+s*.978,3,1.64,-s*pi*.5-.165);
 rectangle(-3.536,3.026,1.638,3.172,2.475,0x334b5d,shutter);
 end();
 spots[1]=["Tower · 08",...cabPoint(0,14.4),0,.143]
}

function updateScopes(t){
 if(!scopeTex||!inCab&&distTo(towerSite.x,towerSite.z)>72||scopeRefresh>=0&&t-scopeRefresh<.44&&night.minutes===scopeTex.time)return;
 scopeRefresh=t;scopeTex.time=night.minutes;
 const g=scopeTex.source.getContext("2d");if(!g.clearRect)return;
 g.fillStyle="#0b222d";g.fillRect(0,0,512,256);
 g.strokeStyle="#245265";g.lineWidth=1;
 for(let i=1;i<7;i++){g.beginPath();g.arc(244,119,i*46,0,2*pi);g.stroke()}
 const plot=(x,z)=>[245+x*.166,93+z*.149];
 const line=(list,c,b)=>{g.beginPath();for(let [x,z] of list)g.lineTo(...plot(x,z));g.strokeStyle=c;g.lineWidth=b;g.stroke()};
 line([[-1200,0],[1200,0]],"#bdcbbf",6);line(taxi,"#688b9b",3);
 g.font="bold 16px monospace";g.fillStyle="#f1faf6";g.fillText("EDON    08/26     ROLLVERKEHR",18,24);
 const blip=(x,z,name,c)=>{
  let [u,v]=plot(x,z);g.fillStyle=c;g.fillRect(u-4,v-4,9,9);g.fillText(name,clamp(u+9,4,430),v-5)
 };
 for(let a of traffic)blip(a.x,a.z,a.reg,"#60f5b0");
 if(flight.active&&flight.t>=0)blip(flight.x,flight.z,"D-EMAR","#ffe19c");
 if(heli.pilot)blip(heli.x,heli.z,"D-HEDN","#fda475");
 g.fillStyle="#89d6de";g.fillText("119.130     /     NEUHARDENBERG",19,241);
 let m=metTex.source.getContext("2d"),hour=String(floor(night.minutes/60)).padStart(2,"0")+":"+String(night.minutes%60).padStart(2,"0");
 m.fillStyle="#14273b";m.fillRect(0,0,512,256);
 m.font="bold 21px monospace";m.fillStyle="#b6d2e6";m.fillText("PLATZWETTER          "+hour+" LT",18,32);
 m.fillStyle="#eaf9fa";m.font="bold 36px monospace";m.fillText("080°   05 KT",21,91);
 m.font="22px monospace";m.fillStyle="#85edca";m.fillText("SICHT   >10 KM    "+Math.round(24-night.dark*9)+" °C",18,138);
 m.fillText("QNH     1016 HPA",18,179);m.fillStyle="#ffe1a3";m.fillText(night.lights>.01?"PISTENLICHT    AN":"PISTENLICHT   AUS",18,226);
 for(let mat of [metTex,scopeTex]){mat.mip=null;mat.changed=true}
}
function setCab(active){
 inCab=active;
 if(!active)stopConversation()
}
function enterCab(active){
 setCab(active);resetInput();
 let [x,z]=active?cabPoint(.405,1.572):cabPoint(0,13.153);
 Object.assign(player,{x,z,y:active?3:0,eye:active?4.715:1.715,pitch:active?-.152:-.017,
   yaw:active?-.262:pi,grounded:true,vy:0,step:0})
}
function towerFloor(p){
 if(p!==player||car.drive||heli.pilot||heli.towing)return -1;
 let [u,v]=cabLocal(p);
 if(inCab){
  if(v>3.625&&abs(u)<.931)setCab(false);
  else {limitCab(p);return -2}
 }else if(v<3.64&&v>2.91&&abs(u)<1.041&&p.y>2.91){
   setCab(true);p.pitch=clamp(p.pitch-.228,-.49,.18);limitCab(p);return -2
 }
 if(abs(u)<1.083&&v>=3.58&&v<=11.13){
   if(v<4.64)p.x=towerSite.x+clamp(u,-.869,.869);
   return 3*clamp((11.1-v)/6,0,1)
 }
 return -1
}
function limitCab(p){
 let [x,z]=cabLocal(p);
 if(z>3.127&&abs(x)>.892)z=3.122;
 x=clamp(x,-4.786,4.818);z=clamp(z,-1.376,3.662);
 if(x>4.006&&z>-.023)x=4.005;
 for(let [X,Z,r] of [[-1.763,-.974,.622],[1.686,-.956,.57],[-3.544,1.633,.967],[-4.518,1.641,.595],[-2.562,1.641,.595]]){
   let u=x-X,v=z-Z,d=hypot(u,v);
   if(d<r){x=X+u*r/(d||1);z=Z+v*r/(d||1)}
 }
 [p.x,p.z]=cabPoint(clamp(x,-4.786,4.818),clamp(z,-1.376,3.651));
 if(p.y>3.597){p.y=3.597;p.vy=min(p.vy,0)}
 if(p.y<=3){p.y=3;p.vy=0;p.grounded=true}else p.grounded=false
}
function nearEntry(){
 let [u,v]=cabLocal(player);
 return !car.drive&&!inCab&&v>3.6&&v<16.75&&abs(u)<2.241
}
function addGuests(){
 for(let [i,name] of ["Maja","Timo"].entries()){
  const s=i?1:-1;
  let p=person(name,i?"Vereinspilot":"Vereinspilotin","guest",cabPoint(-3.54+s*.978,1.64),-s*pi*.5-.165,i?0x305579:0xcc6038,i?1:3,{seat:true,roaming:true,ponytail:!i,y:3,club:true});
  towerPilots.push(p)
 }
}
const ambient={pair:[],i:0,left:0,speaker:null,caption:"",section:0,speech:null};
function stopConversation(){
 const a=ambient;
 if(a.speech&&typeof window!=="undefined"&&window.speechSynthesis)window.speechSynthesis.cancel();
 a.speech=null;a.speaker=null;a.caption="";a.left=0;a.pair=[];a.i=0
}
function talkNear(dt){
 const a=ambient;
 let pair=inCab?towerPilots:null;
 if(!inCab&&!car.drive&&!heli.pilot&&!heli.towing&&!ifsb.pilot){
  for(let c of campSites)if(distTo(c.x,c.z)<13.4){
   pair=folk.filter(e=>e.seat&&e.role==="guest"&&hypot(e.x-c.x,e.z-c.z)<5);break
  }
 }
 if(!pair?.length||flight.view||flight.radioLeft>0||heli.call>0){
   if(a.pair.length)stopConversation();
   return
 }
 if(a.pair[0]!==pair[0]){stopConversation();a.pair=pair;a.left=.52}
 a.left-=dt;
 if(a.left>0)return;
 const exchanges=inCab?[
  ["Hast du die Maschine auf Alpha gesehen?","Ja, vom Fenster hier sieht man den Rollweg richtig gut.","Und dahinter liegt schon die Null Acht.","Wollen wir nachher noch eine Runde fliegen?"],
  ["Wie war dein Flug heute Morgen?","Über dem Oderbruch war die Luft ganz ruhig.","So mag ich das. Nur die Felder und die kleinen Seen.","Beim nächsten Mal nehme ich die Kamera mit."],
  ["Hast du Martin schon wegen der Platzrunde gefragt?","Ich warte noch kurz, er ist gerade am Funk.","Dann hole ich uns noch einen Kaffee.","Gerne, für mich mit Milch."],
  job.done?["Da hat der Pistendienst ja ganze Arbeit geleistet.","Vorhin lag noch das ganze Laub auf der Bahn.","Hast du das Gebläse gehört?","Ja, sogar durch die geschlossene Kabinentür."]:["Weißt du noch, wie es bei deiner ersten Landung hier war?","Oh ja. Ich bin gleich zweimal aufgesetzt.","Na, zwei Landungen zum Preis von einer.","Genau das hat mein Fluglehrer auch gesagt."],
  night.lights>.45?["Siehst du, wie die Pistenlichter angegangen sind?","Ja, von hier sieht man die ganze Bahn.","Wollen wir noch ein Foto vom Rollweg machen?","Gute Idee, die Kamera ist noch im Auto."]:["Gehen wir nachher noch zu den anderen rüber?","Zum Grill? Ich dachte, du wolltest noch zum Hangar.","Erst zum Hangar. Dann mit dem Rad zum Grill.","Ich komme mit."]
 ]:[
  ["Wie lange warst du heute oben?","Knapp eine Stunde. Die Sicht war super.","Ich hab dich vom Grill aus gesehen.","Dann hast du bestimmt auch mein Wackeln mit den Flügeln gesehen!"],
  night.lights>.45?["Ist noch jemand draußen am Vorfeld?","Ja, ich hab gerade die Lichter einer Maschine gesehen.","Willst du noch mal rüber?","Lass uns vorher noch den Tisch reintragen."]:["Bleibst du bis zum Abend?","Klar, ich will die Pistenlichter sehen.","Dann setzen wir uns nachher vorne an den Shelter.","Gute Idee. Ich hole noch zwei Stühle."],
  ["Sag mal, wer hat eigentlich die Grillzange?","Sie liegt doch direkt neben dir.","Ach, unter der Serviette. Danke!","Und denk an mein Brötchen."]
 ];
 if(a.i===0)a.script=exchanges[a.section%exchanges.length];
 const seq=a.script;
 if(a.i>=seq.length){a.speaker=null;a.caption="";a.i=0;a.section++;a.left=6.7;return}
 a.speaker=a.pair[a.i%2];a.caption=seq[a.i];a.left=1.46+a.caption.length*.064;
 a.i++;
 if(typeof window==="undefined"||!window.speechSynthesis||!window.SpeechSynthesisUtterance||!+vol.value||spoken||!$("#voices").checked)return;
 try{
  if(a.speech)window.speechSynthesis.cancel();
  let u=new SpeechSynthesisUtterance(a.caption),voices=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith("de"));
  u.lang="de-DE";u.rate=a.i%2?1.012:.968;u.pitch=a.i%2?1.106:.88;u.volume=min(1,+vol.value*(inCab?1.26:.85));
  if(voices.length)u.voice=voices[(a.i-1)%2%voices.length];
  u.onend=u.onerror=()=>{if(a.speech===u)a.speech=null};
  a.speech=u;window.speechSynthesis.speak(u)
 }catch{}
}
