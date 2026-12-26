"use strict";
// Maße in Metern, X längs der Piste 08, Z nach rechts, Y nach oben.
const $=s=>document.querySelector(s), pi=Math.PI, rad=pi/180, {cos,sin,sqrt,abs,hypot,min,max,floor}=Math;
const clamp=(v,l,h)=>max(l,min(h,v)), lerp=(a,b,t)=>a+(b-a)*t;
let seed=8826;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const range=(a,b)=>lerp(a,b,random());
const sun=[.725,.624,-.292], mist=[211,227,239], batches=[], solids=[], textures=[], moving=[];
function tex(source,style=0){
  let t={source,style,w:source.width,h:source.height,id:textures.length};
  textures.push(t);return t
}
function paper(w,h,fn,style=0){
  const c=document.createElement("canvas");c.width=w;c.height=h;
  const g=c.getContext("2d");fn(g,w,h);return tex(c,style);
}
const white=paper(1,1,g=>{g.fillStyle="white";g.fillRect(0,0,1,1)});
function word(label,bg,fg,w=512,h=128,weight=700){
 return paper(w,h,(g,w,h)=>{
   if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}
   g.font=weight+" "+(h*.86)+"px Arial,sans-serif";g.textAlign="center";g.textBaseline="middle";
   g.fillStyle=fg;g.fillText(label,w/2,h*.54,w*.96);
 },bg?0:1)
}
function mult(col,f){
 return (min(255,((col>>16)&255)*f)<<16)|(min(255,((col>>8)&255)*f)<<8)|min(255,(col&255)*f)
}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function unit(a){let d=hypot(...a)||1;return a.map(v=>v/d)}
function plus(a,b,t=1){return [a[0]+b[0]*t,a[1]+b[1]*t,a[2]+b[2]*t]}
function place(x,z,a,u,v){return [x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v]}
function local(x,z,a,u,v){return place(0,0,-a,u-x,v-z)}
let group;
function begin(x=0,z=0,a=0,shadow=0,distance=2900){
 group={x,z,a,c:cos(a),s:sin(a),shadow,distance,parts:new Map(),floor:[],minX:1e6,minZ:1e6,maxX:-1e6,maxZ:-1e6,height:0};
 return group;
}
function world(u,v){return place(group.x,group.z,group.a,u,v)}
function collide(u,v,w,d,a=0,y0=0,y1=20){
 let [x,z]=world(u,v),b=a+group.a;
 solids.push({x,z,w:w*.5,d:d*.5,c:cos(b),s:sin(b),r:hypot(w,d)*.5+1,y0,y1})
}
function light(nx,ny,nz){
 let dot=(nx*group.c-nz*group.s)*sun[0]+ny*sun[1]+(nx*group.s+nz*group.c)*sun[2];
 return .689+.095*ny+.38*max(0,dot)+.041*max(0,-dot);
}
function vertex(out,p,col,u,v){
 let x=group.x+p[0]*group.c-p[2]*group.s,z=group.z+p[0]*group.s+p[2]*group.c;
 let l=p[3]??1;
 out.push(x,p[1],z,u,v,((col>>16)&255)*l,((col>>8)&255)*l,(col&255)*l)
 group.minX=min(group.minX,x);group.maxX=max(group.maxX,x);
 group.minZ=min(group.minZ,z);group.maxZ=max(group.maxZ,z);group.height=max(group.height,p[1]);
}
function quad(a,b,c,d,col=0xffffff,mat=white,w=1,h=1,u=0,v=0){
 let out=group.parts.get(mat);if(!out){out=[];group.parts.set(mat,out)}
 vertex(out,a,col,u,v);vertex(out,b,col,u+w,v);vertex(out,c,col,u+w,v+h);
 if(d){vertex(out,a,col,u,v);vertex(out,c,col,u+w,v+h);vertex(out,d,col,u,v+h)}
}
function rectangle(x,y,z,w,d,col,mat=white,angle=0,repeatX=1,repeatY=1){
 const p=(u,v)=>{let [X,Z]=place(x,z,angle,u*w*.5,v*d*.5);return [X,y,Z]};
 quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),col,mat,repeatX,repeatY)
}
function strip(x,z,X,Z,width,y,col,mat=white,repeat=0){
 let len=hypot(X-x,Z-z);
 rectangle((x+X)/2,y,(z+Z)/2,len+.005,width,col,mat,Math.atan2(Z-z,X-x),repeat?len/repeat:1,repeat?width/repeat:1)
}
function box(x,y,z,w,h,d,col,a=0,mat=white,repeat=0){
 let p=(i,j,k)=>[x+(i*w*cos(a)-k*d*sin(a))*.5,y+j*h*.5,z+(k*d*cos(a)+i*w*sin(a))*.5];
 let lx=cos(a),lz=sin(a);
 for(let s of [-1,1]){
  quad(p(-1,1,s),p(1,1,s),p(1,-1,s),p(-1,-1,s),mult(col,light(-s*lz,0,s*lx)),mat,repeat?w/repeat:1,repeat?h/repeat:1);
  quad(p(s,1,-1),p(s,1,1),p(s,-1,1),p(s,-1,-1),mult(col,light(s*lx,0,s*lz)),mat,repeat?d/repeat:1,repeat?h/repeat:1);
  quad(p(-1,s,-1),p(1,s,-1),p(1,s,1),p(-1,s,1),mult(col,light(0,s,0)),mat,repeat?w/repeat:1,repeat?d/repeat:1)
 }
}
function rod(a,b,r,col,r2=r,n=8){
 const dir=unit(plus(b,a,-1)),i=unit(cross(dir,abs(dir[1])<.9?[0,1,0]:[1,0,0])),j=cross(dir,i);
 let p,q;
 for(let k=0;k<=n;k++){
   let t=k*pi*2/n,N=plus(i.map(e=>e*cos(t)),j,sin(t)),l=light(...N);
   let m=plus(a,N,r),v=plus(b,N,r2);m.push(l);v.push(l);
   if(k){quad(p,q,v,m,col);quad(a,p,m,null,col);quad(b,q,v,null,col)}
   p=m;q=v;
 }
}
function sign(x,y,z,w,h,mat,a=0,col=0xffffff){
 const p=(i,j)=>[x+i*w*.5*cos(a),y+j*h*.5,z+i*w*.5*sin(a)];
 quad(p(-1,1),p(1,1),p(1,-1),p(-1,-1),col,mat)
}
function blob(x,z,w,d,opacity=.52){group.floor.push([...world(x,z),w,d,opacity,group.a])}
// Statische Schatten im Maßstab der jeweiligen Objektgruppe vorab auf den Boden projizieren.
function bakeShadow(g){
 let size=g.shadow,ax=1e6,bx=-1e6,az=1e6,bz=-1e6;
 const projected=[];
 for(let [t,arr] of g.parts){
  if(t.style===1)continue;
  for(let i=0;i<arr.length;i+=8){
   let x=arr[i]-sun[0]/sun[1]*arr[i+1],z=arr[i+2]-sun[2]/sun[1]*arr[i+1];
   ax=min(ax,x);bx=max(bx,x);az=min(az,z);bz=max(bz,z);projected.push(x,z)
  }
 }
 if(!projected.length)return;
 ax=min(ax,g.minX)-1;az=min(az,g.minZ)-1;bx=max(bx,g.maxX)+1;bz=max(bz,g.maxZ)+1;
 const shadow=paper(size,size,(ctx,w,h)=>{
  let s=document.createElement("canvas");s.width=w;s.height=h;
  let c=s.getContext("2d");c.scale(w/(bx-ax),h/(bz-az));c.translate(-ax,-az);
  c.fillStyle="#101d32";c.strokeStyle=c.fillStyle;c.lineWidth=(bx-ax)/w*.76;
  for(let i=0;i<projected.length;i+=6){
   c.beginPath();c.moveTo(projected[i],projected[i+1]);c.lineTo(projected[i+2],projected[i+3]);c.lineTo(projected[i+4],projected[i+5]);c.closePath();c.fill();c.stroke()
  }
  ctx.globalAlpha=.458;ctx.filter="blur(1.05px)";ctx.drawImage(s,0,0);ctx.filter="none";ctx.globalAlpha=1;
  ctx.scale(w/(bx-ax),h/(bz-az));ctx.translate(-ax,-az);
  for(let [x,z,rx,rz,k,a] of g.floor){
   ctx.save();ctx.translate(x,z);ctx.rotate(a);ctx.scale(rx,rz);
   let grd=ctx.createRadialGradient(0,0,0,0,0,1);grd.addColorStop(0,"rgba(9,14,24,"+k+")");grd.addColorStop(1,"rgba(12,15,20,0)");
   ctx.fillStyle=grd;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
 },2);
 begin(0,0,0,0,min(g.distance,430));
 rectangle((ax+bx)/2,.025,(az+bz)/2,bx-ax,bz-az,0xffffff,shadow);
 end();
}
function end(){
 let g=group;
 const cx=(g.minX+g.maxX)/2,cz=(g.minZ+g.maxZ)/2,rr=hypot(g.maxX-g.minX,g.maxZ-g.minZ)*.5+g.height;
 for(let [mat,arr] of g.parts){
   batches.push({mat,arr:new Float32Array(arr),cx,cz,rr,maxD:g.distance+rr})
 }
 if(g.shadow)bakeShadow(g);
 group=null
}
function makeSky(img){
 const sky=tex(img,3);begin();
 let pt=(i,j)=>{let a=i*2*pi/96,b=j*pi*.5/24;return [sin(a)*cos(b)*3200,sin(b)*3200,-cos(a)*cos(b)*3200]};
 for(let j=0;j<24;j++)for(let i=0;i<96;i++){
  quad(pt(i,j+1),pt(i+1,j+1),pt(i+1,j),pt(i,j),0xffffff,sky,1/96,(1-2/img.height)/24,i/96,1/img.height+(23-j)*(1-2/img.height)/24);
 }
 end()
}
function visible(p,fx,fz,wide){
 let list=[];
 for(let b of batches){
   if(b.hidden)continue;
   if(b.mat.style===3||b.mat.style===4){list.push(b);continue}
   let dx=b.cx-p.x,dz=b.cz-p.z,d2=dx*dx+dz*dz;
   if(d2>b.maxD*b.maxD)continue;
   if(dx*fx+dz*fz+b.rr<0&&abs(p.pitch)<1.32&&p.eye<6)continue;
   if(abs(p.pitch)<.6&&abs(dx*fz-dz*fx)>wide*max(0,dx*fx+dz*fz+p.eye*abs(sin(p.pitch)))+b.rr*(1+wide))continue;
   list.push(b)
 }
 return list;
}
function makeView(p,w,h,fov){
 let f=h/(2*Math.tan(fov/2)),r=cos(p.yaw),s=sin(p.yaw),t=cos(p.pitch),q=sin(p.pitch);
 const view={x:p.x,y:p.eye,z:p.z,r,s,t,q,f,w,h,draw:visible(p,s,-r,w/f*.7+.32)};
 glowForView(view,clock);return view
}

