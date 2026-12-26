"use strict";
const grey=0x9ca5ab,wall=0xf2f1e9,verm=0xc33925,ink=0x2d3740;
function hangar(){
 const x=-32;begin(...ap(x,60),ramp.a,1024,1100);
 // Außenhaut, Bodenschiene und Halleninneres
 rectangle(0,.009,0,50,50,0x737678,concrete,0,2.5,2.5);
 box(0,5.876,24.77,50,11.75,.46,0xb7b8b4,0,steelplate,2);
 collide(0,24.77,50,.46);
 for(let s of [-1,1]){
  box(s*24.81,5.875,0,.38,11.75,50,wall,0,steelplate,2);
  collide(s*24.81,0,.38,50);
  quad([0,13.7,-25.6],[s*25.55,11.86,-25.6],[s*25.55,11.86,25.64],[0,13.7,25.64],0xa9b8c2,steelplate,12,25);
  for(let i=0;i<10;i++){
   let z=-22.5+i*5;
   box(s*24.912,5.53,z,.36,9.25,4.62,0x54636b);
   for(let j=1;j<5;j++)box(s*25.122,1+j*1.83,z,.07,.07,4.62,0xadb4b5);
   box(s*24.56,5.625,z-2.25,.285,11.25,.225,ink);
   rod([s*24.52,11.3,z],[0,13.36,z],.18,ink);
   rod([s*24.52,10.95,z],[0,10.95,z],.092,ink)
  }
  // Stahlgerüst für die seitlich verschiebbaren Tore
  let edge=s*35.5;
  box(30.19*s,10.82,-25.024,10.65,1.52,1.098,0xe6e5df,0,steelplate,2);
  box(30.16*s,11.638,-25,10.82,.15,1.34,grey);
  for(let z of [-25.33,-24.68]){
    box(edge,5.5,z,.17,11,.16,grey);
    rod([edge,7.36,z],[edge-2.57*s,10.21,z],.088,grey);
  }
  for(let j=0;j<8;j++)rod([edge,j*1.28,-25.33],[edge,(j+1)*1.28,-24.68],.037,grey);
  collide(edge,-25,.245,.994);
  box(edge,.36,-25,.78,.72,1.27,0xaea698);
 }
 box(0,11.07,-25,50,1.89,1.42,0xffffff,0,steelplate,2);
 quad([-25,11.91,-25.71],[0,13.69,-25.71],[25,11.91,-25.71],[0,11.8,-25.71],0xdaddda,steelplate,22,1);
 for(let s of [-1,1])rod([0,13.735,-25.685],[s*25.256,11.916,-25.685],.115,grey,.116,6);
 box(0,10.014,-25.67,50,.212,.109,0x696d6f);
 box(0,.021,-25.12,71,.042,.083,steel);
 for(let s of [-1,1]){
  let count=s===1?10:9;
  for(let i=0;i<count;i++){
   let a=s*(5.81+2.301*i);
   box(a,4.98,-25.08,2.29,9.95,.28,0xabb3b4);
   // Schmutz und unterschiedliche Tönung der Scheiben
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
    let b=a+(k-.5)*1.02,y=2.24+j*2.15;
    let col=mult(0xfafdfb,range(.76,1.054));
    quad([b-.482,y+.999,-25.241],[b+.482,y+.999,-25.241],[b+.482,y-1.026,-25.241],[b-.482,y-1.026,-25.241],col,panes,.481,.227,k*.491,.75-j*.24);
    box(b,y,-25.254,.995,.026,.017,grey);
    box(b,y,-25.255,.022,2.026,.018,grey)
   }
   box(a,5.01,-25.288,.081,9.82,.104,0xa9b0b3);
   box(a-s*1.139,5,-25.232,.177,9.92,.17,0xd3d4d0);
   box(a,.614,-25.258,2.006,1.074,.12,0xd2d3ce,0,steelplate,2);
   if(i%3===0)box(a,.467,-25.349,.17,.088,.11,ink)
  }
  collide(s*(4.66+count*1.15),-25.089,count*2.30,.51);
  box(12*s,.6,19,6,1.2,3,0x7d8387);collide(12*s,19,6,3);
  box(12*s,1.45,19,4,.5,2.44,0x857663);
 }
 // Lesbare, selbst gesetzte Fassadenbeschriftung
 const logo=paper(1024,256,(c,w,h)=>{
   c.fillStyle="#edece7";c.fillRect(0,0,w,h);
   c.font="bold 80px Arial";c.fillStyle="#137353";c.fillText("Airport",32,135,282);
   c.fillStyle="#253543";c.fillText("Neuhardenberg",325,135,660);
   c.fillStyle="#217d57";c.beginPath();c.moveTo(52,69);c.quadraticCurveTo(560,-20,569,49);c.quadraticCurveTo(545,78,331,54);c.fill();
   c.fillRect(30,148,950,3);c.font="62px Arial";c.textAlign="center";c.fillText("bei Berlin",510,218)
 });
 box(0,11.88,-25.776,12.54,2.641,.123,grey);sign(0,11.88,-25.847,12.38,2.52,logo,pi);
 for(let i of [-20,-11,11,20]){
  box(i,10.25,-25.91,.54,.24,.31,ink);box(i,10.215,-26.077,.468,.155,.044,0xfaf9e1)
 }
 blob(0,-25,32,1.87,.42);end()
}
function sock(x,z){
 begin(x,z,0,256,715);
 box(0,.064,0,.86,.128,.86,0xb6b1a7);collide(0,0,.23,.23);
 for(let j=0;j<8;j++)rod([0,j*.9,0],[0,(j+1)*.9,0],.066-.004*j,j%2?wall:verm,.062-.004*j);
 rod([0,7.156,0],[0,7.278,0],.091,verm);
 end();
 begin(x,z,-.532,0,620);
 for(let j=0;j<5;j++)for(let ring=0;ring<12;ring++){
   let at=(k,i)=>{
    let a=i*pi/6,r=.394-.043*k;
    return [.501+.591*k,6.836+cos(a)*r-.033*k*k,sin(a)*r,light(0,cos(a),sin(a))]
   };
   quad(at(j,ring),at(j+1,ring),at(j+1,ring+1),at(j,ring+1),j%2?0xfff9ec:0xff5414);
   if(j===0&&ring%3===0)rod([0,6.847,0],at(0,ring),.009,ink,.009,4)
 }
 end();let b=batches.at(-1);b.dynamic=true;
 moving.push({x,z,b,original:b.arr.slice()})
}
function cone(u,v){
 begin(...ap(u,v),ramp.a,128,160);
 box(0,.031,0,.386,.062,.386,rubber);
 for(let j=0;j<5;j++)rod([0,.057+.104*j,0],[0,.161+.104*j,0],.14-.022*j,j%2?snow:0xff5517,.118-.022*j,12);
 blob(0,0,.49,.42,.49);end()
}
function airportSign(x,z,text,a,red=false){
 begin(x,z,a,128,410);
 let w=red?2.336:1.22;
 for(let s of [-1,1])box(s*w*.35,.263,0,.067,.526,.072,ink);
 box(0,.575,0,w,.668,.189,ink);
 sign(0,.575,.104,w-.046,.625,word(text,red?"#ac1d1b":"#f2c528",red?"#fff":"#171920",512,128));
 sign(0,.575,-.104,w-.046,.625,word(text,red?"#ac1d1b":"#f2c528",red?"#fff":"#171920",512,128),pi);
 collide(0,0,w,.189,0,0,.901);end()
}
function infrastructure(){
 hangar();tower();
 for(let [x,z] of [[6.1,36.73],[107,-39],[-216,-51]])sock(...ap(x,z));
 sock(-1078,58);sock(1093,-58);
 for(let [u,v] of [[-6.55,5.61],[-18.4,7.6],[4.4,10.1],[-25,30],[-27,30],[-39,30],[47,9],[61,12],[-124,13],[-201,4]])cone(u,v);
 airportSign(-1177.5,83.5,"08 – 26",-.53,true);airportSign(-1182.2,62,"A",-.169);
 airportSign(...ap(-163,-18),"A",ramp.a);airportSign(-842,445,"A",.452);
 const sites=[[-1073,287,1.04],[-1028,365,1.04],[-943,465,.472],[-880,497,.472],[-809,534,.472],[-921,379,3.613],[-847,416,3.613]];
 for(let [x,z,a] of sites)openShelter(x,z,a);
 for(let j=0;j<7;j++)openShelter(370+(j%2?51:-51),-290-j*42,j%2?-pi/2:pi/2);
 for(let [x,z,w,d,a] of [[-165,848,43,20,.31],[-92,866,54,22,.31],[-44,844,37,18,.31],[101,757,68,31,-.92],[196,669,65,21,-.91],[-561,-449,85,32,.02],[-490,-484,70,26,.02],[362,-266,51,28,.02]]){
  begin(x,z,a,256,1275);box(0,3.54,0,w,7.08,d,0xc4bda9);box(0,7.16,0,w+.624,.3,d+.55,0x616664);
  for(let s of [-1,1])for(let i=2;i<w-1;i+=3.8)for(let h of [2.03,5.39]){
    box(i-w*.5,h,s*d*.5,2.2,1.866,.137,0x414f5b);box(i-w*.5,h,s*d*.5,.087,1.9,.179,0xcacccd)
  }
  collide(0,0,w,d);end()
 }
}
