"use strict";
// Lokale Flugzeugachse von der Nase zum Leitwerk. Querschnitte mit separat eingefassten Fenstern.
const snow=0xfafaf6,rubber=0x23252a,steel=0xc4cbd0;
function fuselage(rings,paint,accent,windows=[],belt=true){
 const samples=[-1,-.95,-.85,-.7,-.53,-.42,-.34,-.22,-.1,-.05,.02,.08,.14,.23,.39,.56,.7,.79,.87,.94,.98,1];
 function pt(r,k,s,glass){
   let [x,y,h,w]=r,a=samples[k],b=Math.pow(max(0,1-abs(a)**2.4),1/2.4);
   let N=unit([0,a*abs(a)**.4,s*b**1.4]);
   let l=light(...N);
   if(glass)l=.76+.13*abs(a);
   else l+=.065*Math.exp(-((a-.56)**2)*140);
   return [x,y+h*a,s*w*b,l]
 }
 for(let s of [-1,1])for(let i=1;i<rings.length;i++)for(let k=0;k<samples.length-1;k++){
   let l=rings[i-1],r=rings[i],a=samples[k];
   let windshield=i===windows[0], window=windows.includes(i)&&a>=.14&&(a<.87||windshield);
   if(windshield&&a===.98&&s===1){
    rod([l[0]-.008,l[1]+l[2]+.006,0],[r[0]-.007,r[1]+r[2]+.007,0],.014,0x293848,.012,6)
   }
   let col=snow;
   if(belt){
    if(a<-.42)col=paint;
    if(a>=-.34&&a<-.22)col=accent;
    if(a>=-.22&&a<-.05)col=paint;
    if(a>=.02&&a<.08)col=paint;
    if(windows.includes(i)&&(a===.08||a===.87))col=0x363c47
   }else if(paint)col=paint;
   let A=pt(l,k,s,window),B=pt(r,k,s,window),C=pt(r,k+1,s,window),D=pt(l,k+1,s,window);
   if(window&&windshield){
    let u=(a-.14)/.86,v=(samples[k+1]-.14)/.86;
    quad(A,D,C,B,0xf4f8ff,canopy,(v-u)*s*.437,-.739,.5+(u-1)*s*.437,.869)
   }
   else if(window)quad(A,B,C,D,0xf6faff,canopy,.236,-(samples[k+1]-a)*1.24,windows.indexOf(i)*.25+.009,.94-(a-.14)*1.24);
   else quad(A,B,C,D,col);
   if(i===1)quad(A,D,[l[0],l[1],0],null,mult(col,.86));
   if(i===rings.length-1)quad(B,C,[r[0],r[1],0],null,col)
 }
}
function wing(x,y,span,chord,tip,sweep,rise,paint,tail=false){
 const air=[[-.50,0],[-.475,.045],[-.39,.068],[-.24,.081],[.06,.062],[.25,.04],[.27,.037],[.5,.009],[.5,-.001],[.16,-.024],[-.25,-.035],[-.45,-.023],[-.5,0]];
 for(let s of [-1,1]){
  let stations=[0,.47,.94,.976,1];
  function p(i,t){
   let [q,h]=air[i],c=lerp(chord,tip,max(0,(t-.47)/.53));
   return [x+q*c+sweep*t,y+rise*t+c*h*(tail?.70:1),t*span*s]
  }
  for(let i=1;i<air.length;i++){
    let normal=unit([air[i-1][1]-air[i][1],air[i][0]-air[i-1][0],0]);
    for(let j=1;j<stations.length;j++){
     let a=stations[j-1],b=stations[j];
     let col=j===4?paint:i===6?0xa9afb5:snow;
     quad(p(i-1,a),p(i-1,b),p(i,b),p(i,a),mult(col,light(...normal)))
    }
    quad(p(i-1,1),p(i,1),[x+sweep,y+rise,span*s],null,mult(paint,.82))
  }
  if(!tail){
   rod([x+sweep-.31*tip,y+rise+.02,span*s],[x+sweep-.21*tip,y+rise+.02,span*s],.047,s<0?0x16b98d:0xf02a21);
   for(let j of [.466,.713,.91]){
    let m=p(8,j);rod(m,plus(m,[-.16,-.037,0]),.013,steel)
   }
  }
 }
}
function fin(x,y,h,chord,paint,accent){
 function p(r,t,s){
  let w=chord*lerp(1,.38,t);
  return [x+chord*.73*t+w*r,y+t*h,s*lerp(.072,.027,t)]
 }
 let u=[0,.16,.28,.67,.68,.78,.825,.96,1];
 for(let side of [-1,1]){
  for(let j=1;j<u.length;j++){
   let t=u[j-1],v=u[j],c=j===2?accent:j===1||j===6||j===8?paint:snow;
   quad(p(0,t,side),p(1,t,side),p(1,v,side),p(0,v,side),mult(c,light(0,.08,side)));
   quad(p(.73,t,side*1.04),p(.742,t,side*1.04),p(.742,v,side*1.04),p(.73,v,side*1.04),0x6c7378)
  }
  quad(p(0,0,side),p(1,0,side),p(1,0,-side),p(0,0,-side),paint);
  for(let i=0;i<3;i++){
   let t=.84+.035*i;
   quad(p(.25,t,side*1.07),p(.68,t,side*1.07),p(.68,t+.035,side*1.07),p(.25,t+.035,side*1.07),[0xffc836,0xda312b,0x15161a][i])
  }
 }
 for(let r of [0,1])quad(p(r,0,1),p(r,1,1),p(r,1,-1),p(r,0,-1),snow);
 quad(p(0,1,1),p(0,1,-1),p(1,1,-1),p(1,1,1),paint);
 let a=p(.8,1,0);rod(a,plus(a,[0,.06,0]),.038,0xff2922)
}
function tire(x,z,r,fair=false){
 const p=(a,b)=>[x+a*r,r,z+b*r];
 rod(p(0,-.285),p(0,.285),r,rubber,r,18);
 for(let s of [-1,1]){
   rod(p(0,.28*s),p(0,.34*s),r*.94,0x333338,.77*r,16);
   rod(p(0,.34*s),p(0,.35*s),r*.52,0xcacdd2,.5*r,16);
   rod(p(0,.35*s),p(0,.379*s),r*.36,0x42454a,.35*r,12);
   rod(p(0,.378*s),p(0,.40*s),r*.22,0xc8cacb,.2*r);
 }
 blob(x,z,r*1.9,r*1.35,.90);blob(x,z,.85,.58,.35);
 if(fair){
  let profile=[[-1.42,.02,.04],[-1.24,.51,.51],[-.55,.76,.76],[.04,.81,.76],[.8,.72,.69],[1.8,.28,.30],[2.12,.025,.02]];
  for(let i=1;i<profile.length;i++)for(let j=0;j<12;j++){
    let pt=(k,l)=>{let [a,b,c]=profile[k],t=pi*l/12;return [x+r*a,r*(1.205+b*sin(t)),z+r*c*cos(t),light(0,sin(t),cos(t))]};
    quad(pt(i-1,j),pt(i,j),pt(i,j+1),pt(i-1,j+1),snow)
  }
 }
}
function prop(x,y,z,n,spin,shade){
 let at=(a,b,c=0)=>[x+a,y+cos(c)*b,z+sin(c)*b];
 rod(at(-.03,0),at(.16,0),.205,steel,.203,20);
 rod(at(.101,0),at(.132,0),.21,0x1b2b41,.21,20);
 rod(at(-.16,0),at(-.03,0),.106,shade,.205,20);
 rod(at(-.22,0),at(-.16,0),.028,shade,.106,20);
 for(let k=0;k<n;k++){
   let angle=spin+k*2*pi/n;
   let prev;
   for(let [b,w,s] of [[.14,.033,0],[.31,.074,.01],[.67,.061,.024],[.84,.047,.046],[.88,.045,.053],[.935,.038,.061],[.967,.02,.067]]){
    const p=(j,offset)=>plus(at(.045+j*.01,b,angle),at(0,s+j*w,angle+pi/2).map((v,i)=>v-[x,y,z][i]),offset);
    let L=p(-1,1),R=p(1,1);
    if(prev)quad(prev[0],prev[1],R,L,b===.88||b===.967?snow:b===.935?0xd4a638:0x15191f);
    prev=[L,R]
   }
 }
}
function noseVents(x,y,z){
 for(let side of [-1,1]){
  let a=[x,y+.065,z+side*.27];rod(a,plus(a,[-.052,0,0]),.108,0x535960,.088,12);
  rod(plus(a,[-.054,0,0]),plus(a,[-.057,0,0]),.086,0x171d24,.086,12)
 }
}
function letters(rings,mat,from,to,bot,top){
 for(let s of [-1,1])for(let i=1;i<rings.length;i++){
  const l=rings[i-1],r=rings[i];let a=max(from,l[0]),b=min(to,r[0]);if(a>=b)continue;
  const at=(x,t)=>{
   let k=(x-l[0])/(r[0]-l[0]), y=lerp(l[1],r[1],k),h=lerp(l[2],r[2],k),w=lerp(l[3],r[3],k);
   return [x,y+h*t,s*(w*(1-abs(t)**2.4)**(1/2.4)+.011)]
  };
  let n=8;
  for(let j=0;j<n;j++){
   let f=lerp(top,bot,j/n),g=lerp(top,bot,(j+1)/n);
   quad(at(a,f),at(b,f),at(b,g),at(a,g),0xffffff,mat,(b-a)/(to-from)*s,1/n,s===1?(a-from)/(to-from):(to-a)/(to-from),j/n)
  }
 }
}
function highWing(u,v,yaw,reg,paint,accent,arriving=false){
 if(arriving)begin(0,0,0,0,3300);else begin(...ap(u,v),ramp.a+yaw,512,400);
 let rings=[[-2.65,1.29,.19,.28],[-2.57,1.26,.31,.405],[-2.32,1.24,.39,.472],[-1.2,1.22,.44,.535],[-.54,1.357,.685,.567],[-.465,1.357,.685,.568],[.24,1.351,.678,.568],[.33,1.35,.675,.566],[.94,1.34,.647,.52],[1.035,1.34,.633,.51],[1.49,1.31,.492,.459],[1.64,1.31,.423,.433],[2.55,1.361,.335,.325],[4.71,1.49,.18,.158],[5.41,1.546,.122,.083],[5.56,1.552,.044,.026]];
 fuselage(rings,paint,accent,[4,6,8,10]);
 letters(rings,word(reg,null,"#152233",512,128,700),1.69,3.54,.12,.87);
 wing(.03,2.035,5.51,1.62,1.07,.19,.22,paint);
 wing(4.72,1.52,1.72,.97,.56,.24,.055,paint,true);
 fin(3.645,1.55,1.438,1.77,paint,accent);
 rod([-2.63,1.29,0],[-2.74,1.29,0],.196,paint,.165,20);noseVents(-2.61,1.285,0);
 if(!arriving)prop(-2.79,1.29,0,2,.88,steel);
 for(let s of [-1,1]){
  rod([-.45,.911,.372*s],[-.34,2.191,3.55*s],.046,snow,.032);
  rod([.21,.911,.29*s],[.44,.233,1.2*s],.066,snow,.054);
  tire(.44,1.21*s,.213,true);

  if(!arriving)box(.20,.059,1.21*s,.122,.119,.306,0xffb317);
  if(!arriving)box(.68,.059,1.21*s,.122,.119,.306,0xffb317);
  rod([-.539,1.46,s*.569],[-.536,1.91,s*.435],.019,snow);
  rod([-.505,.925,.515*s],[-.46,1.474,.564*s],.006,0x59606c);
  rod([.30,.906,.51*s],[.288,1.461,.57*s],.006,0x59606c);
  box(.152,1.39,.579*s,.126,.024,.026,steel);
  rod([-.78,1.911,.11*s],[-1.232,1.4,.19*s],.014,snow);
  rod([-.811,.779,s*.385],[-.811,.606,s*.666],.019,steel);
  rod([-.931,.606,s*.666],[-.59,.606,s*.666],.025,rubber);
  rod([.08,2.122,s*.365],[.235,2.438,s*.39],.016,snow,.008);
  rod([-2.175,.933,s*.22],[-2.038,.69,s*.28],.036,0x665c52);
  let ll=[-.487,2.225,s*4.45];rod(ll,plus(ll,[.136,0,0]),.052,ink,.063,12);
  rod(plus(ll,[-.009,0,0]),ll,.041,0xeaf0fd,.046,12);
  rod([-.544,1.956,s*.401],[-1.224,1.254,s*.516],.012,0x334155);
  for(let n=0;n<11;n++){
    let u=n/10,z=lerp(.469,.535,u);
    rod([-2.305+1.031*u,1.288,z*s],[-2.305+1.031*u,1.288,(z+.009)*s],.007,0x8e9292,.007,4)
  }
  rod([-2.292,1.276,.472*s],[-1.197,1.274,.536*s],.006,0x808891,.006,5);
  for(let x of [-.463,.295]){
    const a=1.35;
    for(let n=0;n<8;n++){
      let m=i=>[x,a+i*.078-.469,.571*s*(1-(abs(i*.078-.469)/.684)**2.4)**(1/2.4)];
      rod(m(n),m(n+1),.005,0x45535e,.005,4)
    }
  }
 }
 rod([-1.89,1.004,0],[-1.972,.22,0],.049,steel);
 rod([-1.94,.593,0],[-1.964,.39,0],.065,snow);
 tire(-1.971,0,.187,true);
 rod([1.62,1.72,0],[1.714,1.94,0],.022,snow,.011);
 blob(-.15,0,3.52,1.14,.39);
 collide(-.34,0,4.95,1.13);collide(3.37,0,3.95,.58);
 collide(.05,0,1.52,10.96,0,1.968,2.39);collide(4.79,0,.93,3.44);
 for(let s of [-1,1]){collide(-.4,s*1.84,.09,2.59);collide(.42,s*1.02,.57,.60,0,0,.88)}
 collide(-2.749,0,.215,1.42);end()
}
function twin(u,v,yaw,reg,paint,accent,mobile=false){
 if(mobile)begin(0,0,0,0,790);else begin(...ap(u,v),ramp.a+yaw,512,490);
 let rings=[[-4.8,1.59,.04,.05],[-4.62,1.57,.246,.31],[-4.12,1.545,.447,.524],[-2.36,1.537,.575,.743],[-1.56,1.748,.812,.755],[-1.465,1.748,.812,.757],[-.84,1.751,.811,.757],[-.658,1.751,.81,.757],[-.16,1.757,.805,.756],[.07,1.757,.804,.752],[.57,1.757,.803,.743],[.77,1.757,.796,.73],[1.28,1.748,.77,.703],[1.48,1.744,.75,.689],[1.96,1.732,.704,.638],[2.32,1.752,.64,.59],[3.32,1.822,.503,.447],[5.3,1.982,.236,.195],[6.24,2.03,.095,.07]];
 fuselage(rings,paint,accent,[4,6,8,10,12,14]);letters(rings,word(reg,null,"#142233"),2.1,4.17,.145,.836);
 wing(.279,1.046,6.53,2.38,1.10,.42,.562,paint);
 wing(5.19,2.07,2.39,1.495,.778,.35,.105,paint,true);
 fin(3.819,2.055,1.631,2.31,paint,accent);
 for(let s of [-1,1]){
  let z=2.298*s;
  rod([-1.828,1.38,z],[.62,1.372,z],.41,snow,.379,24);
  rod([.62,1.372,z],[1.988,1.4,z],.38,snow,.06,20);
  rod([-1.84,1.38,z],[-1.648,1.38,z],.392,paint,.43,24);
  noseVents(-1.84,1.38,z);if(!mobile){prop(-2.016,1.383,z,3,s*.65,steel);
  rod([.528,1.123,z],[.581,.25,z],.076,steel);
  tire(.581,z,.245)}
  rod([-1.06,1.61,s*6.53],[.31,1.615,s*6.53],.089,snow,.241,14);
  rod([.31,1.615,s*6.53],[1.75,1.636,s*6.53],.241,paint,.038,14);
  rod([-1.15,1.61,s*6.53],[-1.056,1.61,s*6.53],.028,s===1?0xdd2818:0x22be92,.09);
  collide(.403,z,1.42,.596);
  collide(-1.16,z,2.16,.85)
 }
 if(!mobile){tire(-3.167,0,.219);rod([-3.19,.233,0],[-3.04,1.135,0],.063,steel)}
 rod([.93,2.46,0],[1.09,2.8,0],.025,snow,.013);
 blob(.31,0,4.75,1.36,.51);
 collide(-.44,0,8.48,1.43);collide(4.87,0,2.56,.53);
 collide(.4,0,1.94,13.4);collide(5.35,0,1.2,4.7,0,1.91,2.3);end()
}
function lowWing(u,v,yaw,reg,paint,accent){
 begin(...ap(u,v),ramp.a+yaw,512,395);
 let rings=[[-2.84,1.13,.205,.28],[-2.59,1.136,.349,.425],[-1.2,1.15,.42,.584],[-.415,1.34,.691,.621],[-.34,1.34,.691,.621],[.367,1.336,.688,.62],[.46,1.336,.676,.62],[1.22,1.304,.55,.528],[1.54,1.27,.443,.48],[3.87,1.36,.212,.176],[4.858,1.423,.089,.056]];
 fuselage(rings,paint,accent,[3,5,7]);letters(rings,word(reg,null,"#22303a"),1.58,3.325,.14,.828);
 wing(.073,.83,5.194,1.855,.90,.273,.475,paint);wing(4.183,1.4,1.956,.912,.607,.16,.138,paint,true);
 fin(3.108,1.434,1.18,1.693,paint,accent);
 noseVents(-2.732,1.128,0);prop(-2.919,1.154,0,2,1.16,paint);
 for(let s of [-1,1]){
  rod([.183,.856,1.338*s],[.266,.201,1.394*s],.057,snow);
  tire(.266,s*1.395,.198,true)
 }
 rod([-2.116,.954,0],[-2.007,.215,0],.05,steel);tire(-2.007,0,.17,true);
 blob(0,0,2.98,1.408,.36);
 collide(-.4,0,5.412,1.2);collide(3.508,0,2.83,.56);collide(.225,0,1.645,10.399);collide(4.213,0,1,3.936);end()
}
function fleet(){
 highWing(-12,10,pi-1.005,"D-EDON",0x133565,0xc3984a);
 buildIF();
 lowWing(-38,14,2.47,"D-EBAV",0xb52821,0xe49342);
 lowWing(56,12,3.71,"D-EIDV",0xb4262a,0x192c43);
 highWing(83,18,3.91,"D-EMDE",0x1e589f,0x9caab5);
 lowWing(-120,19,2.47,"D-EFNP",0x187558,0x9dba3a);
 highWing(-191,15,1.98,"D-EJPL",0xb2221d,0x253951);
 twin(-245,15,2.07,"D-IMOL",0x20446c,0x989d9e)
}
