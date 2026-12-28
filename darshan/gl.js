/* The darshan stage: every photograph is a relief with its own depth, lit by a lamp. One darshan turns into the next by things of worship. WebGL2, no libraries. */
window.DGL=(()=>{
const NOISE=`float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.1;a*=.5;}return s/.9375;}
`;
const VS=`#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
// ---- one photograph as a relief: parallax by its depth, a warm lamp, glints on jewels, its own blurred colours as surroundings
const PHOTO=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uI,uD;uniform vec2 uR,uPar,uPan;uniform float uAR,uZoom,uT,uAmb,uLI,uGl,uFit;uniform vec3 uL,uC;uniform vec2 uFace;
${NOISE}
float D(vec2 u){return texture(uD,clamp(u,.002,.998)).r;}
void main(){float ra=uR.x/uR.y;vec2 s=(v-.5)*vec2(ra,1.);vec2 q=s/uZoom*uFit+uPan*vec2(uAR,1.);vec2 u=q/vec2(uAR,1.)+.5;u.y=1.-u.y;
 // walk along the line of sight until it meets the relief
 float calmF=smoothstep(.05,.30,length((u-uFace)*vec2(uAR,1.)));vec2 par=vec2(uPar.x,-uPar.y)*mix(.42,1.,calmF);float h=1.,st=1./18.,d=0.,ph=1.,pd=0.;vec2 w=u;for(int i=0;i<19;i++){w=u+par*(h-.55);d=D(w);if(d>=h)break;ph=h;pd=d;h-=st;}
 float a=clamp((ph-pd)/max(ph-pd+d-h,1e-4),0.,1.);h=mix(ph,h,a);w=u+par*(h-.55);d=D(w);
 vec2 c=clamp(w,.001,.999);vec3 col=texture(uI,c).rgb;col=col*col;
 vec2 e=vec2(3./512.,0);float dx=D(w+e)-D(w-e),dy=D(w+e.yx)-D(w-e.yx);dx=clamp(dx,-.07,.07);dy=clamp(dy,-.07,.07);vec2 px=vec2(1./900.,0);float l0=dot(textureLod(uI,c+px,1.).rgb-textureLod(uI,c-px,1.).rgb,vec3(.33)),l1=dot(textureLod(uI,c+px.yx,1.).rgb-textureLod(uI,c-px.yx,1.).rgb,vec3(.33));
 vec3 n=normalize(vec3(-dx*5.-l0*.9,dy*5.+l1*.9,1.));
 vec3 p=vec3((w.x-.5)*uAR,.5-w.y,d*.32),L=uL-p;float r2=dot(L,L);L=normalize(L);float df=max(dot(n,L),0.),at=1./(1.+r2*mix(17.,5.5,uAmb));vec3 hf=normalize(L+vec3(0,0,1.2));float sp=pow(max(dot(n,hf),0.),38.);
 float lum=dot(col,vec3(.3,.59,.11));float jw=smoothstep(.34,.92,lum);
 vec3 warm=vec3(1.5,.92,.47),night=vec3(.36,.42,.72);
 vec3 lit=col*(mix(night*.035,vec3(1.),uAmb)+warm*uLI*at*(.25+1.9*df))+warm*sp*uLI*at*(.10+.75*jw);
 // jewels answer to every movement of the eye
 vec2 g=floor(c*vec2(uAR,1.)*260.);float k=hash(g),tw=pow(max(0.,sin(uT*(.7+k*2.2)+k*60.+dot(uPar,vec2(210.,170.)))),30.);lit+=smoothstep(.55,.95,lum)*tw*step(.72,k)*vec3(1.6,1.35,.95)*uGl*(.35+at*uLI);
 // surroundings: the same colours, far out of focus, with a few lamps
 vec2 b=(v-.5)*vec2(min(1.,ra/uAR),min(1.,uAR/ra))*.82+.5;b.y=1.-b.y;vec3 bg=textureLod(uI,b+uPar*.4,5.6).rgb;bg=mix(bg*bg,uC*uC,.45)*(.02+.42*uAmb+.18*uLI*exp(-2.5*length(s-vec2(uL.x-uPan.x*uAR,uL.y)*uZoom)));
 for(int i=0;i<7;i++){float f=float(i),hh=hash(vec2(f,3.));vec2 bp=vec2((hash(vec2(f,1.))-.5)*ra*1.15,(hash(vec2(f,2.))-.5)*.9)+uPar*(1.+hh*2.);float rr=.018+.045*hh,q1=length(s-bp);bg+=warm*smoothstep(rr,rr*.72,q1)*(.05+.05*sin(uT*.8+f*2.))*(.6+.6*q1/rr);}
 vec2 ed=smoothstep(vec2(0.),vec2(.13,.03),u)*smoothstep(vec2(0.),vec2(.13,.03),1.-u);float m=ed.x*mix(ed.y,1.,step(uAR,ra));if(ra<uAR)m=ed.y;m=smoothstep(0.,1.,m);
 lit=mix(lit,.72+.34*(1.-exp(-(lit-.72)/.34)),step(.72,lit));lit=mix(bg,lit,m);o=vec4(sqrt(max(lit,0.)),d*m);}`;
const HEAD=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D tA,tB;uniform float p,ratio,time;uniform vec3 colA,colB;uniform vec2 faceA,faceB;
${NOISE}
vec4 A(vec2 u){return vec4(texture(tA,clamp(u,.001,.999)).rgb,1.);}vec4 B(vec2 u){return vec4(texture(tB,clamp(u,.001,.999)).rgb,1.);}
float dA(vec2 u){return texture(tA,clamp(u,.001,.999)).a;}float dB(vec2 u){return texture(tB,clamp(u,.001,.999)).a;}
`;
// ---- the turns from one darshan to the next
const TR={
pushpa:`// a shower of flowers falls; behind it the next darshan stands
float pushpaPetal(vec2 q,float r){q=mat2(cos(r),-sin(r),sin(r),cos(r))*q;q.x*=1.75+.5*sin(r*3.);float a=atan(q.x,-q.y);return length(q)-.30*(.72+.28*cos(a))*(1.+.12*q.y);}
vec4 pushpa(vec2 u,float p){float fr=p*1.9-.45;float y=1.-u.y;float e=(fbm(u*vec2(ratio,1.)*3.+time*.05)-.5)*.34;float m=smoothstep(-.02,.05,fr-y+e);vec4 c=mix(A(u+vec2(0,.012*(1.-m)*p)),B(u),m);
 float env=smoothstep(0.,.12,p)*smoothstep(1.,.86,p);vec3 sum=c.rgb;
 for(int L=0;L<5;L++){float f=float(L),sc=5.5+f*3.1;vec2 q=u*vec2(ratio,1.)*sc;q.y+=p*(9.-f*.9)+f*3.7;q.x+=sin(q.y*.35+f*2.+time*.4)*.7;vec2 id=floor(q),g=fract(q)-.5;float h=hash(id+f*31.);vec2 of=(vec2(hash(id+7.),hash(id+11.))-.5)*.42;float near=1.-abs(fr-y+e-.02)*2.1;if(h>1.05-near*.95*env)continue;
  float d=pushpaPetal(g-of,h*6.28+p*(3.+h*5.));float al=smoothstep(.035,-.01,d);float h3=hash(id+3.);vec3 pc=h3<.38?vec3(.93,.42,.05):h3<.68?vec3(.74,.05,.17):h3<.86?vec3(.95,.45,.55):vec3(.98,.90,.78);pc*=.86+.26*(1.-smoothstep(-.22,-.02,d))+.50*(g.y-of.y)-.16*smoothstep(.03,.0,abs(dot(g-of,vec2(cos(h*6.28+p*(3.+h*5.)),-sin(h*6.28+p*(3.+h*5.))))));pc=max(pc,0.);sum*=1.-.35*smoothstep(.12,-.05,pushpaPetal(g-of-vec2(.05,.07),h*6.28+p*(3.+h*5.)))*env;sum=mix(sum,pc*(1.12-f*.11),al*env);}
 return vec4(sum,1.);}`,
tera:`// the temple curtain closes and opens again
vec3 teraCloth(float x,float y,float side,float tight){float n=(15.+12.*tight)*3.1416,ph=x*n+.5*sin(y*2.6+x*7.)+side;float s=abs(sin(ph)),sh=mix(.10,1.,smoothstep(0.,.95,s)),hi=pow(s,16.);float wv=.94+.06*sin(x*900.)*sin(y*700.);vec3 b=mix(vec3(.13,.004,.025),vec3(.60,.030,.10),sh)*wv+hi*vec3(.30,.05,.06);vec3 gold=mix(vec3(.42,.20,.04),vec3(1.,.77,.34),sh)*(.8+.5*hi)+pow(abs(sin(ph*2.+y*31.)),22.)*vec3(.5,.4,.2);vec2 g=vec2(x*23.,y*13.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;f.x*=.62;float a=atan(f.y,f.x),q=length(f);float bt=smoothstep(.015,-.01,q-.105*(.62+.38*abs(cos(a*3.))))-smoothstep(.01,-.01,q-.026);b=mix(b,gold,clamp(bt,0.,1.)*.85);float w=.078;if(x<w){float u=x/w;vec2 v=vec2(u,y*20.);vec2 h=vec2(u-.5,fract(v.y)-.5);float di=abs(h.x)*1.25+abs(h.y);float pt=smoothstep(.02,-.02,abs(di-.40)-.035)+smoothstep(.02,-.02,di-.17)-smoothstep(.02,-.02,di-.07);pt+=smoothstep(.02,-.02,abs(abs(h.x)-.44)-.035)+smoothstep(.03,-.02,length(vec2(abs(h.x)-.33,abs(h.y)-.5)*vec2(1.,1.))-.07);b=mix(vec3(.30,.012,.05)*(.4+.8*sh),gold*1.12,clamp(pt,0.,1.));}if(y<.085){float u=y/.085;vec2 h=vec2(fract(x*26.)-.5,u-.55);float di=abs(h.x)+abs(h.y)*.9;float pt=smoothstep(.03,-.02,abs(di-.34)-.05)+smoothstep(.03,-.02,di-.12)+step(.92,u)+step(u,.10);b=mix(vec3(.30,.012,.05)*(.4+.8*sh),gold*1.1,clamp(pt,0.,1.));}return b*(.74+.36*y);}
vec4 tera(vec2 u,float p){float c=p<.5?smoothstep(0.,.46,p):smoothstep(1.,.54,p);float sway=.012*sin(u.y*5.+time*1.4)*(1.-c)+.03*(1.-u.y)*sin(p*9.)*(1.-c);float w=c*.505+.0;float l=w+sway*c,r=1.-w-sway*c;vec4 s=p<.5?A(u):B(u);float shade=smoothstep(.10,0.,u.x-l)*step(l,u.x)+smoothstep(.10,0.,r-u.x)*step(u.x,r);s.rgb*=1.-.55*shade*step(.002,c);
 if(u.x<l&&c>.001)s.rgb=teraCloth((l-u.x)/1.,u.y,-1.,1.-c);else if(u.x>r&&c>.001)s.rgb=teraCloth((u.x-r)/1.,u.y,1.,1.-c);s.rgb*=1.+.5*smoothstep(.5,.62,p)*smoothstep(.9,.62,p)*vec3(1.,.8,.5)*exp(-3.*length((u-faceB)*vec2(ratio,1.)));return s;}`,
deepam:`// the light gathers into one flame, crosses over, and opens on the next face
vec4 deepam(vec2 u,float p){vec2 c=mix(faceA,faceB,smoothstep(.3,.7,p))+vec2(.05*sin(p*9.),.03*sin(p*13.))*sin(p*3.1416);float R=p<.5?mix(1.9,.13,smoothstep(0.,.47,p)):mix(.13,1.9,smoothstep(.53,1.,p));vec2 q=(u-c)*vec2(ratio,1.);float d=length(q)+.05*(fbm(q*5.+time*.6)-.5);float m=smoothstep(R,R*.35,d);vec4 a=A(u),b=B(u),s=mix(a,b,smoothstep(.42,.58,p));float k=sin(p*3.1416);vec3 w=mix(vec3(1.),vec3(1.28,.86,.5),k*.8);s.rgb*=mix(1.,m,smoothstep(0.,.08,p)*smoothstep(1.,.92,p))*w;
 vec2 f=q-vec2(0,-.02);f.x+=.012*sin(time*9.+f.y*30.)*smoothstep(0.,.1,f.y);float y=f.y+.05;float wd=.030*smoothstep(0.,.035,y)*smoothstep(.17,.03,y);float fl=smoothstep(wd,wd*.2,abs(f.x))*step(0.,y)*step(y,.17);float on=smoothstep(.2,.4,p)*smoothstep(.8,.6,p);s.rgb+=on*(fl*mix(vec3(1.6,.7,.12),vec3(1.7,1.5,1.),smoothstep(.09,.02,y))+vec3(1.,.55,.18)*.16*exp(-7.*length(q)));return s;}`,
yamuna:`// the river rises over the picture and leaves the next one
vec4 yamuna(vec2 u,float p){float w=p*1.24-.12+.014*sin(u.x*9.*ratio+time*2.)+.008*sin(u.x*23.+time*3.1);float d=w-u.y;float s=smoothstep(0.,.006,d);float am=.020*exp(-d*2.2)*s*smoothstep(1.,.75,p);float fc=smoothstep(.10,.42,length((u-faceB)*vec2(ratio,1.)));am*=mix(.12,1.,fc);vec2 r=vec2(sin(u.y*70.+time*3.+fbm(u*6.)*7.),cos(u.y*46.-time*2.2+u.x*12.))*am;vec4 a=A(u),b=B(u+r);vec3 deep=mix(vec3(.02,.09,.16),colB*.35,.4);float t=s*(1.-smoothstep(0.,.55,d))*smoothstep(1.,.8,p);vec3 c=mix(a.rgb,mix(b.rgb,deep+b.rgb*.45,t*.75),s);float ln=exp(-abs(d)*150.);float gl=pow(max(0.,sin(u.y*130.+sin(u.x*34.+time*2.)*2.4+time*4.)),18.)*exp(-d*7.)*s;c+=(ln*.55+gl*.5)*vec3(1.,.86,.62)*smoothstep(0.,.05,p)*smoothstep(1.,.9,p);return vec4(c,1.);}`,
mala:`// the eye walks through the garlands into the next darshan
vec4 mala(vec2 u,float p){vec2 fa=faceA;float z=dA(u);float k=p*p*1.1;vec2 ua=u;for(int i=0;i<3;i++){z=dA(ua);ua=fa+(u-fa)/(1.+k*(.35+1.6*z));}z=dA(ua);float cut=1.12-p*1.35;float ed=(noise(ua*vec2(ratio,1.)*26.)-.5)*.10;float vis=smoothstep(cut+.05,cut-.05,z+ed);float rim=smoothstep(.10,0.,abs(z+ed-cut))*smoothstep(0.,.1,p)*smoothstep(1.,.85,p);vec2 ub=faceB+(u-faceB)*(1.+.22*(1.-p)*(1.-p));vec4 b=B(ub);b.rgb*=mix(.45,1.,smoothstep(.1,.8,p));vec4 a=A(ua);vec3 c=mix(b.rgb,a.rgb*(1.-.25*p),vis*(1.-smoothstep(.86,1.,p)));c+=rim*vec3(1.,.62,.22)*.42*(.4+a.rgb);return vec4(c,1.);}`,
mayura:`// the eyes of the peacock feather open, one after another
vec4 mayura(vec2 u,float p){vec2 q=(u-faceB)*vec2(ratio,1.);float r=length(q),a=atan(q.y,q.x);float ring=floor(r*5.2),n=9.+ring*6.;float aa=a+ring*.5+p*.35;float id=floor(aa/6.2832*n+.5);float ca=id/n*6.2832-ring*.5-p*.35;vec2 c=vec2(cos(ca),sin(ca))*(ring+.5)/5.2;vec2 g=q-c;float cs=cos(-ca+1.5708),sn=sin(-ca+1.5708);g=mat2(cs,sn,-sn,cs)*g;g.y*=.72;float t=clamp(p*2.3-clamp(1.-ring/(4.2*max(ratio,1.)),0.,1.)-.10*hash(vec2(id,ring)),0.,1.);float R=t*.30;float d=length(g+vec2(0,.02));vec4 s=mix(A(u),B(u),smoothstep(R,R-.02,d)*step(.001,t));s=mix(s,B(u),smoothstep(.72,1.,p));
 float e=R*.98;float on=smoothstep(0.,.12,t)*smoothstep(1.,.45,t)*(1.-smoothstep(.75,.95,p))*smoothstep(.4,2.,ring);float x=d/max(e,.001);vec3 f=mix(vec3(.03,.10,.42),vec3(.02,.55,.62),smoothstep(.22,.42,x));f=mix(f,vec3(.80,.52,.16),smoothstep(.52,.62,x));f=mix(f,vec3(.16,.52,.20),smoothstep(.78,.9,x));f*=.7+.5*sin(atan(g.y,g.x)*46.)*.4+.35*sin(x*9.+time);s.rgb=mix(s.rgb,f*1.25,on*smoothstep(1.02,.96,x)*.88);return s;}`,
dhupa:`// incense smoke carries one away and brings the other
vec4 dhupa(vec2 u,float p){vec2 q=u*vec2(ratio,1.);float t=time*.12;vec2 w=vec2(fbm(q*2.+vec2(0.,-t*3.)),fbm(q*2.+vec2(5.2,-t*3.+1.3)));float n=fbm(q*2.6+w*1.7+vec2(0.,-t*4.));float k=sin(p*3.1416);float m=smoothstep(n-.16,n+.16,p*1.32-.16);vec2 dr=(w-.5)*vec2(.03,.09)*k;vec3 a=A(u-dr*(p)).rgb,b=B(u+dr*(1.-p)).rgb;vec3 c=mix(a,b,m);float sm=smoothstep(.42,.86,fbm(q*2.1+w*2.6+vec2(0.,-t*6.)))*k;float ed=exp(-pow((p*1.32-.16-n)*7.,2.))*k;vec3 sc=mix(vec3(.80,.74,.84),vec3(1.,.72,.42),smoothstep(.9,.1,length((u-mix(faceA,faceB,p))*vec2(ratio,1.))));return vec4(c+sc*(sm*.30+ed*.22),1.);}`,
mayuraPankh:`// one peacock feather sweeps across (by Grok)
float mayuraPankhKeep(vec2 uv) {
  vec2 s = vec2(ratio, 1.0);
  float r = min(length((uv - faceA) * s), length((uv - faceB) * s));
  return smoothstep(0.08, 0.24, r);
}
vec4 mayuraPankh(vec2 uv, float p) {
  if (p <= 0.0) return A(uv);
  if (p >= 1.0) return B(uv);
  vec4 a = A(uv);
  vec4 b = B(uv);
  float keep = mayuraPankhKeep(uv);
  float faceSoft = 1.0 - keep;
  float shaftX = mix(-0.32, 1.32, p);
  float curve = sin(uv.y * 3.14159265) * 0.048 - (1.0 - uv.y) * 0.028;
  float rachis = shaftX + curve;
  float band = mix(0.042, 0.22, faceSoft);
  float wHard = 1.0 - smoothstep(rachis - band, rachis + band * 0.45, uv.x);
  float wFace = smoothstep(0.18, 0.74, p);
  float w = mix(wHard, wFace, faceSoft);
  vec3 photo = mix(a.rgb, b.rgb, w);
  float z = mix(dA(uv), dB(uv), w);
  float eps = 0.0038;
  float dxz = mix(dA(uv + vec2(eps, 0.0)) - dA(uv - vec2(eps, 0.0)), dB(uv + vec2(eps, 0.0)) - dB(uv - vec2(eps, 0.0)), w);
  float dyz = mix(dA(uv + vec2(0.0, eps)) - dA(uv - vec2(0.0, eps)), dB(uv + vec2(0.0, eps)) - dB(uv - vec2(0.0, eps)), w);
  float rim = clamp(length(vec2(dxz, dyz)) * 8.5, 0.0, 1.0);
  float life = smoothstep(0.0, 0.06, p) * (1.0 - smoothstep(0.84, 0.98, p));
  photo += vec3(0.9, 0.72, 0.32) * rim * z * 0.1 * keep * life;
  float dx = (uv.x - rachis) * ratio;
  float shapeArg = clamp((uv.y - 0.06) / 0.9, 0.0, 1.0) * 3.14159265;
  float shape = sin(shapeArg);
  float vaneW = 0.014 + 0.15 * pow(max(shape, 0.0), 0.62);
  float vane = 1.0 - smoothstep(vaneW * 0.42, vaneW, abs(dx));
  vane *= smoothstep(0.02, 0.14, uv.y) * (1.0 - smoothstep(0.8, 0.99, uv.y));
  float barbs = 0.68 + 0.32 * (0.5 + 0.5 * sin(uv.y * 430.0 + dx * 48.0));
  float shaft = exp(-abs(dx) * 85.0);
  vec3 gold = mix(vec3(0.7, 0.46, 0.12), vec3(1.0, 0.88, 0.5), 0.55);
  gold = mix(gold, colA, 0.15);
  vec3 emerald = mix(vec3(0.0, 0.11, 0.07), vec3(0.06, 0.4, 0.26), barbs);
  emerald = mix(emerald, colB, 0.1);
  emerald = mix(emerald, vec3(0.01, 0.16, 0.14), clamp(abs(dx) / max(vaneW, 0.02), 0.0, 1.0));
  vec3 vaneCol = mix(emerald, gold, clamp(shaft * 1.35, 0.0, 1.0));
  vaneCol += gold * barbs * shaft * 0.2;
  float eyeY = clamp(max(faceA.y, faceB.y) + 0.2, 0.6, 0.9);
  float eyeX = shaftX + sin(eyeY * 3.14159265) * 0.048 - (1.0 - eyeY) * 0.028;
  vec2 eq = (uv - vec2(eyeX, eyeY)) * vec2(ratio, 1.0);
  float er = length(eq);
  float dOut = 1.0 - smoothstep(0.072, 0.105, er);
  float dGold = 1.0 - smoothstep(0.05, 0.074, er);
  float dTeal = 1.0 - smoothstep(0.03, 0.052, er);
  float dBlue = 1.0 - smoothstep(0.014, 0.032, er);
  float dPupil = 1.0 - smoothstep(0.0, 0.014, er);
  vec3 eyeCol = emerald;
  eyeCol = mix(eyeCol, gold, dOut);
  eyeCol = mix(eyeCol, vec3(0.0, 0.45, 0.4), dGold);
  eyeCol = mix(eyeCol, vec3(0.12, 0.4, 0.72), dTeal);
  eyeCol = mix(eyeCol, vec3(0.03, 0.06, 0.16), dBlue);
  eyeCol = mix(eyeCol, vec3(0.0, 0.0, 0.02), dPupil);
  float glint = 1.0 - smoothstep(0.0, 0.016, length(eq - vec2(-0.014, 0.012)));
  eyeCol += vec3(1.0, 0.96, 0.84) * glint * 0.85;
  vaneCol = mix(vaneCol, eyeCol, dOut);
  float side = dx - 0.028;
  float shadow = exp(-(side * side) / 0.004) * (0.25 + 0.75 * vane);
  photo *= 1.0 - shadow * 0.33 * life * mix(0.12, 1.0, keep);
  float featherA = clamp(max(vane, dOut), 0.0, 1.0) * life * mix(0.2, 1.0, keep);
  vec3 col = mix(photo, clamp(vaneCol, 0.0, 1.0), featherA);
  col += gold * vane * keep * life * rim * 0.12;
  return vec4(clamp(col, 0.0, 1.0), mix(a.a, b.a, w));
}`
};
const FINAL=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D uS,uB1,uB2;uniform vec2 uR;uniform float uT,uOpen,uFlash;
${NOISE}
${TR.tera.match(/vec3 teraCloth[^\n]*\n/)[0]}
void main(){vec3 c=texture(uS,v).rgb;vec3 b=texture(uB1,v).rgb*.55+texture(uB2,v).rgb*.75;c=1.-(1.-c)*(1.-min(b*.62,1.));vec2 q=v-.5;c*=1.-dot(q,q)*.62;c*=1.+uFlash*vec3(.5,.36,.18);
 if(uOpen<.999){float e=uOpen*uOpen*(3.-2.*uOpen),w=.502*(1.-e),sw=.02*sin(v.y*4.+uT*1.1)*(1.-abs(2.*e-1.))+.05*(1.-v.y)*sin(e*7.)*(1.-e);float l=w+sw*step(.002,uOpen),r=1.-l;float lamp=.55+.6*exp(-2.6*length((v-vec2(.5,.42))*vec2(uR.x/uR.y,1.)));c*=smoothstep(0.,.35,uOpen);if(v.x<l)c=teraCloth(l-v.x,v.y,-1.,uOpen*.8)*lamp;else if(v.x>r)c=teraCloth(v.x-r,v.y,1.,uOpen*.8)*lamp;}
 c+=(hash(v*uR+fract(uT)*91.)-.5)*.022;o=vec4(c,1);}`;
const BRIGHT=`#version 300 es
precision mediump float;in vec2 v;out vec4 o;uniform sampler2D uS;void main(){vec3 c=texture(uS,v).rgb;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.80,1.06,l),1);}`;
const BLUR=`#version 300 es
precision mediump float;in vec2 v;out vec4 o;uniform sampler2D uS;uniform vec2 uDir;void main(){vec3 s=texture(uS,v).rgb*.227;s+=(texture(uS,v+uDir*1.385).rgb+texture(uS,v-uDir*1.385).rgb)*.316;s+=(texture(uS,v+uDir*3.231).rgb+texture(uS,v-uDir*3.231).rgb)*.0703;o=vec4(s,1);}`;
const PV=`#version 300 es
layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 c;out vec2 q;out vec4 col;out float k;uniform float uRa;void main(){vec2 s=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q=s;col=c;k=b.w;float cr=cos(b.x),sr=sin(b.x);vec2 r=vec2(s.x*(.35+.65*abs(cos(b.y))),s.y);r=mat2(cr,sr,-sr,cr)*r*a.z;gl_Position=vec4((a.x+r.x)/uRa*2.,(a.y+r.y)*2.,0,1);}`;
const PF=`#version 300 es
precision mediump float;in vec2 q;in vec4 col;in float k;out vec4 o;void main(){if(k>.5){float d=length(q);float a=smoothstep(1.,.7,d)*(.55+.45*smoothstep(.5,.95,d));o=vec4(col.rgb*a*col.a,0.);return;}vec2 p=q;float a=atan(p.x,-p.y),r=length(p*vec2(1.25,1.));float ed=.80*(.74+.26*cos(a));float m=smoothstep(ed,ed-.09-col.a*0.,r);float sh=.62+.5*smoothstep(-.9,.7,p.y+.25*p.x)-.18*smoothstep(.10,.0,abs(p.x+p.y*.06))*step(p.y,.5);o=vec4(col.rgb*sh,1.)*m*col.a;}`;
function make(cv,o={}){const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!o.keep});if(!gl)return null;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const u=gl.getActiveUniform(p,i);U[u.name]=[gl.getUniformLocation(p,u.name),u.type]}return{p,U}};
 const use=(P,u)=>{gl.useProgram(P.p);let t=0;for(const k in u){const x=P.U[k];if(!x)continue;const v=u[k];if(x[1]===gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+t);gl.bindTexture(gl.TEXTURE_2D,v);gl.uniform1i(x[0],t++)}else if(typeof v==='number')gl.uniform1f(x[0],v);else gl['uniform'+v.length+'fv'](x[0],v)}};
 const empty=gl.createVertexArray(),tri=()=>{gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLES,0,3)};
 const photo=prog(VS,PHOTO),bright=prog(VS,BRIGHT),blur=prog(VS,BLUR),final=prog(VS,FINAL),pet=prog(PV,PF),T={};
 const trans=k=>T[k]??=(()=>{try{return prog(VS,HEAD+TR[k]+`\nvoid main(){vec4 c=p<=.0001?A(v):p>=.9999?B(v):${k}(v,p);o=vec4(c.rgb,1);}`)}catch(e){console.warn('turn',k,e.message.slice(0,200));return 0}})();
 let W=0,H=0,F={},scale=1;const fbo=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{f,t,w,h}};
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,o.dpr||1.6)*scale;let w=Math.max(2,Math.round(r.width*d)),h=Math.max(2,Math.round(r.height*d));const cap=2560/Math.max(w,h);if(cap<1){w=Math.round(w*cap);h=Math.round(h*cap)}if(w===W&&h===H)return;W=w;H=h;cv.width=w;cv.height=h;for(const k in F){gl.deleteFramebuffer(F[k].f);gl.deleteTexture(F[k].t)}F={A:fbo(w,h),B:fbo(w,h),M:fbo(w,h),b1:fbo(w>>2,h>>2),b2:fbo(w>>2,h>>2),c1:fbo(w>>4||1,h>>4||1),c2:fbo(w>>4||1,h>>4||1)}};
 const to=f=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f?f.f:null);gl.viewport(0,0,f?f.w:W,f?f.h:H)};
 const tex=(img,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t};
 const N=560,buf=new Float32Array(N*12),vb=gl.createBuffer(),va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);
 return{gl,tex,free:t=>t&&gl.deleteTexture(t),get w(){return W},get h(){return H},get scale(){return scale},set scale(s){scale=s;W=0},turns:Object.keys(TR),
  draw(s){size();const ra=W/H,ph=(f,x)=>{to(f);use(photo,{uI:x.img,uD:x.dep,uR:[W,H],uPar:x.par,uPan:x.pan,uAR:x.ar,uZoom:x.zoom,uFit:x.fit,uT:s.t,uAmb:x.amb,uLI:x.li,uGl:s.glint,uL:x.lamp,uC:x.col,uFace:x.fuv});tri()};gl.disable(gl.BLEND);ph(F.A,s.a);let src=F.A;
   if(s.b&&s.p>0){ph(F.B,s.b);const t=trans(s.turn)||trans('dhupa');to(F.M);use(t,{tA:F.A.t,tB:F.B.t,p:s.p,ratio:ra,time:s.t,colA:s.a.col,colB:s.b.col,faceA:s.a.face,faceB:s.b.face});tri();src=F.M}
   if(s.n){buf.set(s.petals.subarray(0,s.n*12));to(src);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);use(pet,{uRa:ra});gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf,0,s.n*12);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,s.n);gl.disable(gl.BLEND)}
   to(F.b1);use(bright,{uS:src.t});tri();to(F.b2);use(blur,{uS:F.b1.t,uDir:[1/F.b1.w,0]});tri();to(F.b1);use(blur,{uS:F.b2.t,uDir:[0,1/F.b1.h]});tri();to(F.c1);use(blur,{uS:F.b1.t,uDir:[1.5/F.c1.w,0]});tri();to(F.c2);use(blur,{uS:F.c1.t,uDir:[0,1.5/F.c1.h]});tri();to(F.c1);use(blur,{uS:F.c2.t,uDir:[2.5/F.c1.w,0]});tri();to(F.c2);use(blur,{uS:F.c1.t,uDir:[0,2.5/F.c1.h]});tri();
   to(null);use(final,{uS:src.t,uB1:F.b1.t,uB2:F.c2.t,uR:[W,H],uT:s.t,uOpen:s.open,uFlash:s.flash||0});tri()},
  test(){const r={};for(const k in TR)r[k]=!!trans(k);return r},add(k,g){TR[k]=g;delete T[k];return !!trans(k)},drop(k){delete TR[k]}}}
return{make,TR}})();
