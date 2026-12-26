// Panoramischer Sommerhimmel. g++ -O3 -fopenmp sky.cpp -l:libwebp.so.7 -o sky
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
extern "C" size_t WebPEncodeRGB(const unsigned char*,int,int,int,float,unsigned char**);
using namespace std;
constexpr int W=4096,H=1024;
static unsigned char rgb[H][W][3];
float data3[128][128][128];
float sat(float v){return min(1.f,max(0.f,v));}
float mix(float a,float b,float x){return a+x*(b-a);}
float sm(float v){v=sat(v);return v*v*(3-2*v);}
float noise(float x,float y,float z){
 int ix=floor(x),iy=floor(y),iz=floor(z);
 float dx=sm(x-ix),dy=sm(y-iy),dz=sm(z-iz);
 auto row=[&](int j,int k){float *p=data3[k&127][j&127];return mix(p[ix&127],p[(ix+1)&127],dx);};
 auto plane=[&](int k){return mix(row(iy,k),row(iy+1,k),dy);};
 return mix(plane(iz),plane(iz+1),dz);
}
float density(float x,float y,float z, int n){
 float h=(y-1.0)*2.1;
 if(h<0||h>1)return 0;
 float v=.99*noise(x*1.17,7.63+y*1.9,z*1.31)+.17*noise(x*.66,4,z*.7);
 v-=.68+.28*h*h+.22*(1-sm(h*6.f));
 if(v<-.28)return 0;
 float a=.27;
 for(int k=0;k<n;k++){
   v+=a*(noise(x*3.47f,y*4.4f,z*3.74f)-.5);
   float ox=x; x=1.6f*x+1.28f*z+5.23; z=1.6f*z-1.28f*ox-3.23;y=y*2.15+1.74;a*=.53;
 }
 return sat(5*v);
}
int main(int argc,char**argv){
 srand(318);for(auto&a:data3)for(auto&b:a)for(float&v:b)v=float(rand())/RAND_MAX;
 #pragma omp parallel for schedule(dynamic)
 for(int i=0;i<H;i++)for(int j=0;j<W;j++){
   float t=(H-i-.5)/H*M_PI*.5,az=(j+.5)/W*M_PI*2;
   float x=sin(az)*cos(t),y=sin(t),z=-cos(az)*cos(t);
   float sx=.725,sy=.624,sz=-.292;
   float dot=sat(x*sx+y*sy+z*sz);
   float haze=exp(-y*5.f),air=sm(y*.91+.20);
   float sun=pow(dot,12)*29+pow(dot,90)*48+pow(dot,550)*90+pow(dot,9000)*202;
   float r=mix(mix(68,18,air),214,haze)+sun;
   float g=mix(mix(152,83,air),229,haze)+sun*.92;
   float b=mix(mix(222,171,air),238,haze)+sun*.70;
   float thin=0,amp=1;
   for(int k=1;k<=32;k*=2){
      thin+=(noise(x/(y+.04)*1.3*k,33,z/(y+.04)*3.1*k)-.5f)*amp; amp*=.58f;
   }
   float veil=sm((thin-.12)*2)*.24*sm(y*5);
   r=mix(r,250,veil);g=mix(g,251,veil);b=mix(b,254,veil);
   float transmit=1,cr=0,cg=0,cb=0;
   if(y>.013){
    float step=.014+.052*exp(-y*15);
    float delta=step*y;int it=0;
    for(float a=1.002;a<1.477&&transmit>.009&&it++<190;a+=delta){
     float X=x*a/y+3.548,Z=z*a/y+5.81;
     float d=density(X,a,Z,6);
     if(d<.003){a+=delta*.38;continue;}
     float shadow=0;
     for(float u:{.022f,.055f,.112f,.20f,.34f,.50f}){
       shadow+=density(X+u*sx,a+u*sy,Z+u*sz,3)*(.37f+u*2);
     }
     float l=exp(-shadow)*.89f+sm((a-1)*2.5)*.24f;
     float alpha=transmit*(1-exp(-step*d*29));
     cr+=alpha*(153+123*l+sun*.4);
     cg+=alpha*(174+100*l+sun*.35);
     cb+=alpha*(202+70*l+sun*.33);transmit-=alpha;
    }
   }
   float k=sm(y*12)*exp(-.026/max(.01f,y));
   float jitter=((j*1973u+i*9277u+j*i*3137u)&1023)/1024.f-.5f;
   auto output=[&](float v,float c){return (unsigned char)(sat((v*(1-k+k*transmit)+c*k+jitter)/255)*255+.5);};
   rgb[i][j][0]=output(r,cr);rgb[i][j][1]=output(g,cg);rgb[i][j][2]=output(b,cb);
 }
 unsigned char *p;size_t len=WebPEncodeRGB(&rgb[0][0][0],W,H,3*W,94,&p);
 FILE*f=fopen(argc>1?argv[1]:"himmel.webp","wb");fwrite(p,1,len,f);fclose(f);
}
