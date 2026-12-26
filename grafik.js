"use strict";
// Die beiden Renderer verwenden dieselben Dreiecke, Texturen, Sichtachsen und Tiefentests.
function hardware(canvas,gl){
 const program=gl.createProgram();
 function shader(type,code){
  let s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s)
 }
 shader(gl.VERTEX_SHADER,`
  precision highp float;
  attribute vec3 pos,tint;
  attribute vec2 uv;
  varying vec3 worldPos;
  uniform vec3 camera;
  uniform vec4 axes;
  uniform vec2 lens;
  uniform float kind;
  varying vec2 st;
  varying vec3 color;
  varying float depth;
  void main(){
   vec3 p=pos;worldPos=pos;
   if(kind!=3.0)p-=camera;
   float x=dot(p.xz,axes.xy);
   float horizontal=p.x*axes.y-p.z*axes.x;
   float y=p.y*axes.z-horizontal*axes.w;
   float z=horizontal*axes.z+p.y*axes.w;
   gl_Position=vec4(x*lens.x,y*lens.y,z*1.000025-0.109,z);
   st=uv;color=tint/255.;depth=z;
  }`);
 shader(gl.FRAGMENT_SHADER,`
  precision highp float;
  uniform sampler2D surface;
  varying vec3 worldPos;
  uniform vec3 tintDay;
  uniform vec3 haze;
  uniform vec4 carPos;
  uniform vec2 power;
  uniform float fogSlope;
  uniform vec4 apron;
  uniform vec4 bay;
  float pool(vec2 p,float sq) { return max(0.,1.-dot(p,p)/sq); }
  uniform float kind;
  varying vec3 color;
  varying vec2 st;
  varying float depth;
  void main(){
    vec4 c=texture2D(surface,st);
    if(kind==1.0&&c.a<0.44)discard;
    if(kind==4.){ gl_FragColor=vec4(color,c.a);return; }
    if(kind==3.){ gl_FragColor=vec4(c.rgb,1.);return; }
    float fog=clamp((depth-32.)*fogSlope,0.,.97);
    vec3 gain=tintDay;
    if(power.x>.001&&depth<200.){
     vec2 a=worldPos.xz;
     float apronLight=pool(a-apron.xy,2380.)*.63+pool(a-apron.zw,806.)*.76;
     apronLight+=pool(a-vec2(-625.,632.),1200.)*.83+pool(a-vec2(-625.,661.),490.)*.55+pool(a-vec2(-640.,861.),336.)*.81;
     vec2 local=a-vec2(6400.,151.);
     apronLight+=max(0.,1.-abs(local.y)/73.)*clamp((178.-abs(local.x))*.042,0.,1.)*.85;
     gain+=power.x*vec3(1.,.875,.68)*apronLight*apronLight;
     if(bay.x<5000.) {
      vec2 rel=a-bay.xy;
      float u=abs(dot(rel,bay.zw));
      float v=dot(rel,vec2(-bay.w,bay.z));
      float sideLight=1.-smoothstep(4.5,7.15,u);
      float stripLight=(1.-smoothstep(9.,14.,abs(v)))*(.655+.097*cos(v*1.117+2.011));
      gain+=power.x*vec3(1.,.928,.81)*sideLight*stripLight*(1.-smoothstep(7.05,8.19,worldPos.y));
     }
     if(power.y>.0){
      vec2 offset=a-carPos.xy;
      float ahead=dot(offset,carPos.zw);
      float side=dot(offset,vec2(-carPos.w,carPos.z));
      float cone=max(0.,1.-abs(side)/(2.22+max(0.,ahead)*.263));
      float l=clamp((ahead-1.6)*1.6,0.,1.)*max(0.,1.-ahead/78.)*min(1.,cone*2.15);
      l*=clamp(2.93-worldPos.y,0.,1.);
      l+=.19*pool(offset,11.);
      gain+=power.y*vec3(1.,.972,.84)*l;
     }
    }
    if(kind==5.)gain=vec3(1.);
    gl_FragColor=vec4(mix(c.rgb*color*gain,haze,fog),kind==2.0?c.a:1.0);
  }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const loc=n=>gl.getUniformLocation(program,n),cam=loc("camera"),axes=loc("axes"),lens=loc("lens"),kind=loc("kind");
 const tintDay=loc("tintDay"),haze=loc("haze"),carPos=loc("carPos"),power=loc("power"),bayLight=loc("bay"),fogUniform=loc("fogSlope");
 gl.uniform4f(loc("apron"),...ap(-32,21),...cabPoint(0,0));
 const ext=gl.getExtension("EXT_texture_filter_anisotropic");
 for(let t of textures){
  t.changed=false;t.gl=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t.gl);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,t.source);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,min(8,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  gl.generateMipmap(gl.TEXTURE_2D)
 }
 const args=["pos","uv","tint"].map(n=>gl.getAttribLocation(program,n));
 for(let k of args)gl.enableVertexAttribArray(k);
 for(let b of batches){
  b.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b.buffer);
  gl.bufferData(gl.ARRAY_BUFFER,b.arr,b.dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW)
 }
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(.827,.89,.937,1);
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 return function render(p,fov){
  const v=makeView(p,canvas.width,canvas.height,fov);
  gl.uniform3f(tintDay,night.red,night.green,night.blue);
  const [R,G,B]=night.fog;
  gl.uniform3f(haze,R/255,G/255,B/255);gl.clearColor(R/255,G/255,B/255,1);
  const lampCar=ifsb.pilot?ifsb:car;
  gl.uniform1f(fogUniform,.00054-.000235*smooth(8,145,p.eye));
  gl.uniform4f(carPos,lampCar.x,lampCar.z,sin(lampCar.yaw),-cos(lampCar.yaw));
  gl.uniform2f(power,night.lights,car.drive?night.lights:ifsb.pilot?night.lights*(1-smooth(5,35,ifsb.y)):0);
  const bay=closestLitBay(p);
  if(bay)gl.uniform4f(bayLight,bay.x,bay.z,bay.c,bay.s);else gl.uniform4f(bayLight,9000,9000,0,0);
  gl.viewport(0,0,v.w,v.h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform3f(cam,v.x,v.y,v.z);gl.uniform4f(axes,v.r,v.s,v.t,v.q);gl.uniform2f(lens,2*v.f/v.w,2*v.f/v.h);
  let last=null;
  for(let b of v.draw){
   if(b.drawCount===0)continue;
   if(b.mat!==last){
    last=b.mat;gl.bindTexture(gl.TEXTURE_2D,last.gl);gl.uniform1f(kind,last.style);
    if(last.changed){
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,last.source);gl.generateMipmap(gl.TEXTURE_2D);last.changed=false
    }
    if(last.style===2||last.style===4){
     gl.enable(gl.BLEND);gl.depthMask(false);
     gl.blendFunc(gl.SRC_ALPHA,last.style===4?gl.ONE:gl.ONE_MINUS_SRC_ALPHA)
    }
    else {gl.disable(gl.BLEND);gl.depthMask(true)}
   }
   gl.bindBuffer(gl.ARRAY_BUFFER,b.buffer);
   if(b.dynamic)gl.bufferSubData(gl.ARRAY_BUFFER,0,b.arr);
   gl.vertexAttribPointer(args[0],3,gl.FLOAT,false,32,0);
   gl.vertexAttribPointer(args[1],2,gl.FLOAT,false,32,12);
   gl.vertexAttribPointer(args[2],3,gl.FLOAT,false,32,20);
   gl.drawArrays(gl.TRIANGLES,0,b.drawCount??b.arr.length/8)
  }
  gl.depthMask(true)
 }
}
// Software-Renderer für Browser ohne aktiviertes WebGL. Scanlines mit 1/z-Interpolation.
function software(canvas){
 const ctx=canvas.getContext("2d",{alpha:false});
 let W,H,frame,pixel,Z,view;
 const [hx,hz]=ap(-32,21),[tx,tz]=cabPoint(0,0);
 let beamX,beamZ,bay,fogSlope,lampCar;
 function prepare(t){
  if(t.mip)return;
  t.mip=[];let w=t.w,h=t.h,src=t.source;
  while(true){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    const g=c.getContext("2d");g.drawImage(src,0,0,w,h);
    t.mip.push({data:g.getImageData(0,0,w,h).data,w,h});
    if(w<=2||h<=2||t.style===3)break;
    w>>=1;h>>=1;src=c
  }
 }
 function tri(a,b,c,mat){
  let x=a[0],y=a[1],bx=b[0],by=b[1],cx=c[0],cy=c[1];
  if(min(x,bx,cx)>=W||max(x,bx,cx)<0||min(y,by,cy)>=H||max(y,by,cy)<0)return;
  if(y>by){let k=a;a=b;b=k}
  if(a[1]>cy){let k=a;a=c;c=k}
  if(b[1]>c[1]){let k=b;b=c;c=k}
  x=a[0];y=a[1];bx=b[0];by=b[1];cx=c[0];cy=c[1];
  let top=max(0,Math.ceil(y)),bottom=min(H,Math.ceil(cy));if(bottom<=top)return;
  let area=(bx-x)*(cy-y)-(cx-x)*(by-y);if(abs(area)<.00001)return;
  let iz=a[2],u=a[3],v=a[4],r=a[5],g=a[6],blue=a[7];
  let ax=(cy-y)/area,ay=(x-cx)/area,ex=(y-by)/area,ey=(bx-x)/area;
  let dz=(b[2]-iz)*ax+(c[2]-iz)*ex,ez=(b[2]-iz)*ay+(c[2]-iz)*ey;
  let du=(b[3]-u)*ax+(c[3]-u)*ex,eu=(b[3]-u)*ay+(c[3]-u)*ey;
  let dv=(b[4]-v)*ax+(c[4]-v)*ex,ev=(b[4]-v)*ay+(c[4]-v)*ey;
  let dr=(b[5]-r)*ax+(c[5]-r)*ex,er=(b[5]-r)*ay+(c[5]-r)*ey;
  let dg=(b[6]-g)*ax+(c[6]-g)*ex,eg=(b[6]-g)*ay+(c[6]-g)*ey;
  let db=(b[7]-blue)*ax+(c[7]-blue)*ex,eb=(b[7]-blue)*ay+(c[7]-blue)*ey;
  let m1=(cx-x)/(cy-y),m2=(bx-x)/(by-y),m3=(cx-bx)/(cy-by);
  let style=mat.style,isWhite=mat===white;
  const [fogR,fogG,fogB]=night.fog;
  const shade=style<3,nr=shade?night.red:1,ng=shade?night.green:1,nb=shade?night.blue:1;
  const go=shade&&night.lights>.001,inf=1/view.f;
  for(let j=top;j<bottom;j++){
   let planeY=(H*.5-j-.5)*inf,ground=view.t-planeY*view.q;
   let yy=j-y,L=x+yy*m1,R=j<by?x+yy*m2:bx+(j-by)*m3;
   let left=max(0,Math.ceil(min(L,R))),right=min(W,Math.ceil(max(L,R)));if(left>=right)continue;
   let xx=left-x,d=iz+dz*xx+ez*yy,U=u+du*xx+eu*yy,V=v+dv*xx+ev*yy;
   let cr=r+dr*xx+er*yy,cg=g+dg*xx+eg*yy,cb=blue+db*xx+eb*yy;
   let mip=0;
   if(!isWhite&&mat.mip.length>1){
    let h=(right-left)*.5,mid=d+h*dz;
    const delta=(abs(du*mid-(U+du*h)*dz)*mat.w+abs(dv*mid-(V+dv*h)*dz)*mat.h)/(mid*mid);
    if(delta>1.5)mip=min(mat.mip.length-1,max(0,Math.round(Math.log2(delta))));
   }
   const img=mat.mip[mip],data=img.data,w=img.w,h=img.h;
   for(let i=left,k=j*W+left;i<right;i++,k++,d+=dz,U+=du,V+=dv,cr+=dr,cg+=dg,cb+=db){
    if(d<=Z[k])continue;
    let dist=1/d,op=1,red=cr*dist,green=cg*dist,B=cb*dist;
    if(!isWhite){
      let l=((floor(U*dist*w)&(w-1))+(floor(V*dist*h)&(h-1))*w)*4;
      if(style===1&&data[l+3]<112)continue;
      if(style===2||style===4){op=data[l+3]/255;if(op<.004)continue}
      red*=data[l]/255;green*=data[l+1]/255;B*=data[l+2]/255;
    }
    let l=k*4;
    if(style===4){pixel[l]+=red*op;pixel[l+1]+=green*op;pixel[l+2]+=B*op;continue}
    const fog=style===3?0:min(.97,max(0,(dist-32)*fogSlope)),a1=(1-fog)*op,a2=fog*op;
    let lamp=0,beam=0;
    if(go&&dist<200){
      let side=(i+.5-W*.5)*inf,px=view.x+dist*(side*view.r+ground*view.s),pz=view.z+dist*(side*view.s-ground*view.r);
      let h=max(0,1-((px-hx)**2+(pz-hz)**2)/2380)*.63+max(0,1-((px-tx)**2+(pz-tz)**2)/806)*.76;
      h+=max(0,1-((px+625)**2+(pz-632)**2)/1200)*.83+max(0,1-((px+625)**2+(pz-661)**2)/490)*.55+max(0,1-((px+640)**2+(pz-861)**2)/336)*.81;
      if(px>6200)h+=max(0,1-abs(pz-151)/73)*clamp((178-abs(px-6400))*.042,0,1)*.85;
      lamp=h*h*night.lights;
      if(bay&&dist<65){
       const du=px-bay.x,dv=pz-bay.z;
       const u=abs(du*bay.c+dv*bay.s),v=abs(dv*bay.c-du*bay.s);
       if(u<7.15&&v<14)
        lamp+=night.lights*.643*min(1,(7.15-u)*.397)*min(1,(14-v)*.2)*clamp((8.19-view.y-dist*(planeY*view.t+view.q))*.88,0,1)
      }
      if(car.drive||ifsb.pilot&&ifsb.y<32){
       let dx=px-lampCar.x,dz=pz-lampCar.z,ahead=dx*beamX+dz*beamZ,breadth=abs(-dx*beamZ+dz*beamX);
       let cone=max(0,1-breadth/(2.22+max(0,ahead)*.263));
       let yPos=view.y+dist*(planeY*view.t+view.q);
       beam=night.lights*(min(1,max(0,(ahead-1.6)*1.6))*max(0,1-ahead/78)*min(1,cone*2.15)*min(1,max(0,2.93-yPos))+.19*max(0,1-(dx*dx+dz*dz)/11))
      }
    }
    pixel[l]=red*(nr+lamp+beam)*a1+fogR*a2+pixel[l]*(1-op);
    pixel[l+1]=green*(ng+lamp*.844+beam*.972)*a1+fogG*a2+pixel[l+1]*(1-op);
    pixel[l+2]=B*(nb+lamp*.605+beam*.84)*a1+fogB*a2+pixel[l+2]*(1-op);
    if(style!==2)Z[k]=d
   }
  }
 }
 let tmp=Array.from({length:6},()=>new Float64Array(8));
 function project(v,f){
  let z=1/v[2];v[0]=W*.5+v[0]*z*f-.5;v[1]=H*.5-v[1]*z*f-.5;v[2]=z;
  for(let i=3;i<8;i++)v[i]*=z
 }
 function clipped(f,m){
  const near=.055;let out=[];
  for(let k=0;k<3;k++){
   let a=tmp[k],b=tmp[(k+1)%3],ina=a[2]>=near,inb=b[2]>=near;
   if(ina)out.push(a);
   if(ina!==inb){
    let p=tmp[3+k],t=(near-a[2])/(b[2]-a[2]);for(let j=0;j<8;j++)p[j]=lerp(a[j],b[j],t);
    out.push(p)
   }
  }
  for(let a of out)project(a,f);
  if(out.length>=3)tri(out[0],out[1],out[2],m);
  if(out.length===4)tri(out[0],out[2],out[3],m)
 }
 return function render(p,fov){
  if(W!==canvas.width||H!==canvas.height){
   W=canvas.width;H=canvas.height;frame=ctx.createImageData(W,H);pixel=frame.data;Z=new Float32Array(W*H)
  }
  const rgb=night.fog;Z.fill(0);new Uint32Array(pixel.buffer).fill(0xff000000|(rgb[2]<<16)|(rgb[1]<<8)|rgb[0]);
  lampCar=ifsb.pilot?ifsb:car;fogSlope=.00054-.000235*smooth(8,145,p.eye);
  beamX=sin(lampCar.yaw);beamZ=-cos(lampCar.yaw);bay=closestLitBay(p);
  const v=makeView(p,W,H,fov);view=v;
  for(let b of v.draw){
   let a=b.arr,m=b.mat,sky=m.style===3,ox=sky?0:v.x,oy=sky?0:v.y,oz=sky?0:v.z;
   if(b.drawCount===0)continue;prepare(m);
   const last=b.drawCount===undefined?a.length:b.drawCount*8;
   for(let i=0;i<last;i+=24){
    let n=0;
    for(let k=0;k<3;k++){
     let l=i+k*8,pt=tmp[k],x=a[l]-ox,y=a[l+1]-oy,z=a[l+2]-oz,h=x*v.s-z*v.r;
     pt[0]=x*v.r+z*v.s;pt[1]=y*v.t-h*v.q;pt[2]=h*v.t+y*v.q;
     if(pt[2]<.055)n++;
     for(let j=3;j<8;j++)pt[j]=a[l+j]
    }
    if(n===3)continue;
    if(n){clipped(v.f,m);continue}
    project(tmp[0],v.f);project(tmp[1],v.f);project(tmp[2],v.f);
    tri(tmp[0],tmp[1],tmp[2],m)
   }
  }
  ctx.putImageData(frame,0,0)
 }
}
function renderer(canvas){
 let gl;
 try{
  let opt={alpha:false,antialias:true,powerPreference:"high-performance"};
  gl=canvas.getContext("webgl2",opt)||canvas.getContext("webgl",opt);
  if(gl)return {draw:hardware(canvas,gl),gpu:true,canvas}
 }catch(e){console.warn("Software-Grafik aktiviert",e)}
 if(gl){const next=canvas.cloneNode(false);canvas.replaceWith(next);canvas=next}
 return {draw:software(canvas),gpu:false,canvas}
}
