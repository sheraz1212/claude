// TikTok kit: slim one-colour pictogram people on black. Two layers (bright front, dim back), karaoke words, 1080x1920.
const C=document.getElementById('c'),G=C.getContext('2d'),WW=1080,HH=1920,FY=1390,CX=520;
let ACC='#ffb020',g=null,T=0;const BK='#000';
const rad=a=>a*Math.PI/180,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,k)=>a+(b-a)*k;
const E=(t0,d=.3)=>{const k=cl((T-t0)/d);return k*k*(3-2*k)};                                  // eased ramp on global time
const POP=(t0,d=.32)=>{const k=cl((T-t0)/d);return k<=0?0:k>=1?1:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2)};
const S=(f=1,a=1,p=0)=>Math.sin(T*f*6.2832+p)*a;                                               // f = cycles per second
const mx=(a,b,k)=>{if(typeof a==='number'&&typeof b==='number')return lp(a,b,k);if(Array.isArray(a)&&Array.isArray(b))return a.map((v,i)=>mx(v,b[i],k));
 if(a&&b&&typeof a==='object'){const o={};for(const q of new Set([...Object.keys(a),...Object.keys(b)]))o[q]=mx(a[q]??(typeof b[q]==='number'?0:b[q]),b[q]??(typeof a[q]==='number'?0:a[q]),k);return o}return k<.5?a:b};
// time (s) at which a phrase is spoken; end(phrase) = when its last word stops
const nz=s=>s.toLowerCase().replace(/[^a-z' ]/g,'').trim();
function find(p){const q=nz(p).split(/\s+/);for(let i=0;i+q.length<=WORDS.length;i++)if(q.every((w,j)=>nz(WORDS[i+j][0])===w))return[i,i+q.length-1];throw new Error('phrase not found: '+p)}
const at=p=>WORDS[find(p)[0]][1],end=p=>WORDS[find(p)[1]][2];

// ---------- strokes ----------
function ln(pts,w,c=ACC,o=5){g.lineCap='round';g.lineJoin='round';const pa=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};
 if(o){pa();g.lineWidth=w+o*2;g.strokeStyle=BK;g.stroke()}pa();g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function pth(d,x,y,s,{fill=null,line=null,w=5,rot=0,out=0}={}){g.save();g.translate(x,y);g.rotate(rad(rot));g.scale(s,s);const p=new Path2D(d);g.lineCap=g.lineJoin='round';
 if(out){g.lineWidth=(out*2)/s;g.strokeStyle=BK;g.stroke(p)}if(fill){g.fillStyle=fill;g.fill(p)}if(line){g.lineWidth=w/s;g.strokeStyle=line;g.stroke(p)}g.restore()}
function dot(x,y,r,c=ACC,o=0){g.beginPath();g.arc(x,y,r+o,0,7);if(o){g.fillStyle=BK;g.fill();g.beginPath();g.arc(x,y,r,0,7)}g.fillStyle=c;g.fill()}
function ring(x,y,r,w=5,c=ACC){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function box(x,y,w,h,r=10,c=ACC,o=5){if(o){g.beginPath();g.roundRect(x-o,y-o,w+o*2,h+o*2,r+o);g.fillStyle=BK;g.fill()}g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function frame(x,y,w,h,r=10,lw=8,c=ACC,fill=BK){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}g.lineWidth=lw;g.strokeStyle=c;g.stroke()}
function txt(s,x,y,size,{c=ACC,f='Hand',rot=0,k=1,al='center',o=0}={}){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rad(rot));g.scale(k,k);g.font=(f==='Hand'?'':'600 ')+size+'px '+f;g.textAlign=al;g.textBaseline='middle';
 if(o){g.lineWidth=o*2;g.lineJoin='round';g.strokeStyle=BK;g.strokeText(s,0,0)}g.fillStyle=c;g.fillText(s,0,0);g.restore()}
const A=(a,f)=>{g.save();g.globalAlpha*=cl(a);f();g.restore()};
const SC=(x,y,k,f,r=0)=>{if(k<=0.001)return;g.save();g.translate(x,y);g.rotate(rad(r));g.scale(k,k);g.translate(-x,-y);f();g.restore()};

// ---------- the person ----------
// pose: l lean, hd head tilt, a/b arms [upper, forearm], t/u legs [thigh, shin]; angles from straight down, + = facing way. side 0 front .. 1 side view.
// hip: height of the hip over the floor (default: feet stand on the floor)
const ST={side:0,l:0,hd:0,a:[-7,-3],b:[7,3],t:[-2,-1],u:[2,1]};
const PO={
 stand:ST, open:{...ST,a:[-52,-88],b:[52,88]}, shrug:{...ST,a:[-28,-120],b:[28,120],hd:6}, up:{...ST,a:[-150,-165],b:[150,165]},
 hips:{...ST,a:[-42,28],b:[42,-28]}, fold:{...ST,a:[-16,78],b:[16,-78],over:1}, head:{...ST,a:[-100,142],b:[100,-142],hd:0,over:1}, mouth:{...ST,a:[-22,152],fl:1.32,b:[8,4],over:1},
 think:{...ST,a:[-22,152],fl:1.32,b:[20,-82],over:1,hd:-5}, chest:{...ST,a:[-24,112],b:[24,-112],over:1}, small:{...ST,a:[-8,100],b:[8,-100],l:0,hd:12,over:1},
 s:{side:1,l:2,hd:0,a:[-4,4],b:[6,14],t:[-3,-4],u:[5,3]}, bow:{side:1,l:38,hd:20,a:[6,16],b:[14,24],t:[-3,-3],u:[3,3]}, slump:{side:1,l:14,hd:26,a:[4,8],b:[10,16],t:[-3,-5],u:[4,2]},
 point:{side:1,l:9,hd:0,a:[86,90],b:[-30,20],t:[-16,-10],u:[18,6]}, yell:{side:1,l:16,hd:-4,a:[-34,-64],b:[88,92],t:[-16,-12],u:[24,6]}, give:{side:1,l:4,hd:0,a:[48,82],b:[56,88],t:[-4,-4],u:[6,3]},
 phone:{side:1,l:4,hd:20,a:[24,112],b:[10,16],t:[-3,-3],u:[4,2]}, push:{side:1,l:20,hd:0,a:[74,84],b:[82,90],t:[-26,-20],u:[26,4]},
 sit:{side:1,l:4,hd:4,a:[16,62],b:[22,70],t:[84,0],u:[90,3]}, sitsad:{side:1,l:32,hd:26,a:[30,128],b:[36,134],t:[84,2],u:[90,5],over:1}, curl:{side:1,l:10,hd:38,a:[22,72],b:[28,78],t:[128,-4],u:[134,-2],hip:12,over:1},
 sitf:{...ST,a:[-18,18],b:[18,-18],t:[-26,-4],u:[26,4],tl:.35,over:1}, crouch:{side:1,l:32,hd:8,a:[60,96],b:[70,104],t:[104,-28],u:[84,-16]}, lie:{side:1,l:0,hd:0,a:[8,12],b:[12,18],t:[2,0],u:[4,2]},
 pull:{side:1,l:-20,hd:0,a:[78,84],b:[84,90],t:[18,26],u:[38,30]}, hang:{side:.3,l:0,hd:10,a:[-174,-178],b:[14,8],t:[-8,-20],u:[10,-2]}, lift:{...ST,a:[-140,-172],b:[140,172],t:[-16,-4],u:[16,4]},
};
const walk=(f=1.6,o={})=>{const s=Math.sin(T*f*6.2832);return{...PO.s,l:5,a:[-s*26,-s*20+12],b:[s*26,s*20+12],t:[s*26,s*18-9],u:[-s*26,-s*18-9],...o}};
// o: dir 1/-1, girl, kid, face, rot (whole body), dy, c
function man(x,y,h,p,o={}){
 const s=h/100,dir=o.dir||1,c=o.c||ACC,sd=p.side||0,kid=o.kid?1:0,out=4.2/ s*Math.max(.8,s/4.4);
 const LW=o.girl?7.2:8.4,AW=o.girl?6.2:7,tw=lp(o.girl?17:21,o.girl?12.5:14.5,sd),R=kid?11.5:8.6,TH=kid?19:23,SH=kid?17:22,TR=kid?28:33;
 const V=(q,L)=>[Math.sin(rad(q))*L,Math.cos(rad(q))*L];
 g.save();g.translate(x,y+(o.dy||0));if(o.rot)g.rotate(rad(o.rot));g.scale(s*dir,s);
 const leg=q=>{const a=V(q[0],TH*(p.tl||1)),b=V(q[1],SH);return[a,[a[0]+b[0],a[1]+b[1]]]},t=leg(p.t),u=leg(p.u);
 let hy=p.hip!=null&&p.hip!==0?-p.hip:-Math.max(t[0][1],t[1][1],u[0][1],u[1][1])-LW/2;const hs=lp(5.6,1.2,sd);
 const br=Math.sin(T*2.1+x)*.35, up=V(180-p.l,TR+br),nx=Math.cos(rad(p.l)),ny=Math.sin(rad(p.l)),sh=[up[0],hy+up[1]],ss=lp(tw/2-1.2,1.5,sd);
 const LG=(sx,q)=>ln([[sx,hy],[sx+q[0][0],hy+q[0][1]],[sx+q[1][0],hy+q[1][1]]],LW,c,out);
 const ARM=(sg,q)=>{const k=[sh[0]+nx*ss*sg,sh[1]+ny*ss*sg+3.4],a=V(q[0],kid?14:18),b=V(q[1],(kid?13:18)*(sg<0&&p.fl||1));const e=[k[0]+a[0],k[1]+a[1]];ln([k,e,[e[0]+b[0],e[1]+b[1]]],AW,c,out);hand[sg]=[e[0]+b[0],e[1]+b[1]]},hand={};
 LG(hs,u);if(sd>.5)ARM(1,p.b);LG(-hs,t);
 // torso
 const pt=(a,b)=>[a*nx+Math.sin(rad(p.l))*b,hy+a*ny-Math.cos(rad(p.l))*b];
 const skirt=o.girl&&Math.abs(p.t[0])<50&&Math.abs(p.u[0])<50,W=tw/2,P=skirt?[[-W,TR],[W,TR],[W*.86,TR*.42],[W+6,-10],[-W-6,-10],[-W*.86,TR*.42]]:[[-W,TR],[W,TR],[W*.9,-3],[-W*.9,-3]];
 g.lineJoin='round';const tp=()=>{g.beginPath();P.forEach((q,i)=>{const z=pt(q[0]*(1-.18),q[1]-(i<2?3:0));i?g.lineTo(...z):g.moveTo(...z)});g.closePath()};
 tp();g.lineWidth=5+out*2;g.strokeStyle=BK;g.stroke();tp();g.lineWidth=5;g.strokeStyle=c;g.stroke();g.fillStyle=c;g.fill();
 // head
 const ha=rad(p.l*.6+p.hd),hd=[sh[0]+Math.sin(ha)*(R+3.2),sh[1]-Math.cos(ha)*(R+3.2)];
 const HEAD=()=>{if(o.girl){const q=sd>.5?-1:1,sw=S(.6,1.2);ln([[hd[0]+q*R*.75,hd[1]-R*.35],[hd[0]+q*(R+3.6),hd[1]+R*.3],[hd[0]+q*(R+2.6)+sw,hd[1]+R*1.5]],5,c,out)}
  dot(hd[0],hd[1],R,c,out);face(hd[0]+(sd*2.6+(o.look||0)*2.2),hd[1]+(p.hd>18?1.6:0),R/8.6,o.face||'flat',dir,sd,p.l*.6+p.hd)};
 HEAD();if(sd<=.5)ARM(1,p.b);else if(p.over)ARM(1,p.b);ARM(-1,p.a);
 const m=g.getTransform();g.restore();const inv=g.getTransform().inverse(),W2=q=>{const z=inv.transformPoint(m.transformPoint(new DOMPoint(q[0],q[1])));return[z.x,z.y]};
 return{head:W2(hd),a:W2(hand[-1]),b:W2(hand[1]),sh:W2(sh),hip:W2([0,hy]),r:R*s};
}
function face(x,y,k,f,dir,sd,rot){g.save();g.translate(x,y);g.rotate(rad(rot*.5));g.scale(k,k);g.strokeStyle=g.fillStyle=BK;g.lineCap='round';g.lineWidth=1.25;const e=lp(3,2.5,sd);
 const arc=(cx,cy,r,a,b)=>{g.beginPath();g.arc(cx,cy,r,a,b);g.stroke()},L=(...q)=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()};
 const eye=()=>{const bl=(T*.31+x*.013)%1>.965?.15:1;for(const q of[-e,e]){g.beginPath();g.ellipse(q,-1,1.05,1.35*bl,0,0,7);g.fill()}};
 if(f==='none'){}
 else if(f==='laugh'){arc(-e,-1,1.6,Math.PI,0);arc(e,-1,1.6,Math.PI,0);const o=.75+.25*Math.abs(S(3));g.beginPath();g.arc(0,1.8,3.3,0,Math.PI);g.closePath();g.save();g.translate(0,1.8);g.scale(1,o);g.translate(0,-1.8);g.fill();g.restore()}
 else if(f==='shut'||f==='sleep'){arc(-e,-1.4,1.5,.15,Math.PI-.15);arc(e,-1.4,1.5,.15,Math.PI-.15);f==='sleep'?arc(0,1.6,1.8,.3,Math.PI-.3):L(-1.4,3.2,1.4,3.2)}
 else if(f==='cry'){L(-e-1.4,-.4,-e+1.2,-1.4);L(e+1.4,-.4,e-1.2,-1.4);arc(0,5.2,2.3,Math.PI+.35,-.35)}
 else if(f==='angry'){L(-e-1.5,-2.8,-e+1.4,-1.2);L(e+1.5,-2.8,e-1.4,-1.2);const o=.7+.3*Math.abs(S(2.6));g.beginPath();g.ellipse(0,3.4,2.4,1.9*o,0,0,7);g.fill()}
 else{eye();if(f==='sad')arc(0,5.4,2.2,Math.PI+.4,-.4);else if(f==='smile')arc(0,1.4,2.7,.35,Math.PI-.35);else if(f==='o'){g.beginPath();g.ellipse(0,3.6,1.4,1.8,0,0,7);g.fill()}
  else if(f==='wavy'){g.beginPath();g.moveTo(-2.6,3.4);g.quadraticCurveTo(-1.3,2.2,0,3.4);g.quadraticCurveTo(1.3,4.6,2.6,3.4);g.stroke()}else L(-1.8,3.4,1.8,3.4)}
 g.restore()}

// ---------- small marks ----------
function tears(x,y,r=34){for(let i=0;i<4;i++){const k=(T*1.5+i*.27)%1,q=i%2?1:-1;A(1-k,()=>pth('M0 -9 C5 -2 6 2 0 6 C-6 2 -5 -2 0 -9Z',x+q*(r*.7+k*r),y-6+k*k*r*1.5-k*r*.6,1.25,{fill:ACC,rot:q*-20}))}}
function sweat(x,y,r=40){for(let i=0;i<3;i++){const k=(T*1.2+i*.33)%1,q=[-1,1,1][i];A(1-k,()=>pth('M0 -9 C5 -2 6 2 0 6 C-6 2 -5 -2 0 -9Z',x+q*(r+6+i*5),y-14+k*52+i*8,1.3,{fill:ACC}))}}
function scrib(x,y,r,k=1,w=4.5){g.beginPath();const j=Math.floor(T*8);for(let i=0;i<=46*k;i++){const a=i*.72,q=r*(.45+.55*Math.abs(Math.sin(i*2.3+j*.7))),X=x+Math.cos(a)*q*1.25,Y=y+Math.sin(a*1.13)*q*.72;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.lineWidth=w;g.strokeStyle=ACC;g.lineJoin='round';g.stroke()}
function rays(x,y,r0,r1,n=9,k=1,a0=0,a1=360,w=6){if(k<=0)return;for(let i=0;i<n;i++){const a=rad(lp(a0,a1,n>1?i/(a1-a0>=360?n:n-1):0));ln([[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*lp(r0,r1,k),y+Math.sin(a)*lp(r0,r1,k)]],w,ACC,0)}}
function shout(x,y,dir=1,n=4,r=46){const f=Math.floor(T*9)%2;for(let i=0;i<n;i++){const a=rad((i-(n-1)/2)*24),q=r+(f&&i%2?10:0);ln([[x+dir*Math.cos(a)*q,y+Math.sin(a)*q],[x+dir*Math.cos(a)*(q+30),y+Math.sin(a)*(q+30)]],6,ACC,0)}}
function waves(x,y,h,n=3){for(const q of[-1,1])for(let i=0;i<n;i++){g.beginPath();for(let j=0;j<=12;j++){const X=x+q*(70+i*4)+Math.sin(j*1.1+T*22+i)*7,Y=y+i*h/n+j*h/n/16;j?g.lineTo(X,Y):g.moveTo(X,Y)}g.lineWidth=5;g.strokeStyle=ACC;g.stroke()}}
function haha(x,y,k=1,n=4){for(let i=0;i<n;i++){const q=(T*.9+i/n)%1,d=i%2?1:-1;A(k*Math.sin(q*Math.PI)*1.3,()=>txt(i%3?'ha':'HA',x+d*(62+q*70+i*7),y+20-q*120,46+i*5,{rot:d*(8+q*14)}))}}
function bubble(x,y,s,k=1,{tail=-1,size=48,fill=1,f='Hand'}={}){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.font=(f==='Hand'?'':'600 ')+size+'px '+f;const w=Math.max(90,g.measureText(s).width+48),h=size+34,yy=-h-26;
 g.beginPath();g.roundRect(-w/2,yy,w,h,26);g.moveTo(tail*8,yy+h-4);g.lineTo(tail*30,yy+h+26);g.lineTo(tail*34+8,yy+h-4);g.lineWidth=10;g.strokeStyle=BK;g.stroke();if(fill){g.fillStyle=ACC;g.fill()}else{g.fillStyle=BK;g.fill();g.lineWidth=5;g.strokeStyle=ACC;g.stroke()}
 txt(s,0,yy+h/2+3,size,{c:fill?BK:ACC,f});g.restore()}
function dots(x,y,k=1,o={}){bubble(x,y,'   ',k,o);if(k>.9)for(let i=0;i<3;i++)dot(x-22+i*22,y-26-41+Math.max(0,S(1.4,1,-i*.9))*-7,7,o.fill===0?ACC:BK)}
function badge(x,y,s,r=44,k=1){SC(x,y,k,()=>{ring(x,y,r,7);txt(s,x,y+4,r*1.35,{f:'Outfit'})},S(.5,5))}
function cross(x,y,r,k=1,w=22){const a=cl(k*2),b=cl(k*2-1);if(a)ln([[x-r,y-r],[x-r+2*r*a,y-r+2*r*a]],w);if(b)ln([[x+r,y-r],[x+r-2*r*b,y-r+2*r*b]],w)}
function arrowTo(x0,y0,x1,y1,k,w=8){const X=lp(x0,x1,k),Y=lp(y0,y1,k),a=Math.atan2(y1-y0,x1-x0);ln([[lp(x0,x1,Math.max(0,k-.45)),lp(y0,y1,Math.max(0,k-.45))],[X,Y]],w);for(const q of[2.6,-2.6])ln([[X,Y],[X+Math.cos(a+q)*26,Y+Math.sin(a+q)*26]],w,ACC,0)}
const bolt=(x,y,s,o={})=>pth('M10 -50 L-24 6 L-2 6 L-12 50 L26 -10 L4 -10 Z',x,y,s,{fill:ACC,out:4,...o});
const HEART='M0 34 C-60 -6 -44 -52 -16 -46 C-6 -44 0 -34 0 -28 C0 -34 6 -44 16 -46 C44 -52 60 -6 0 34Z';
const heart=(x,y,s,o={})=>pth(HEART,x,y,s,{fill:ACC,out:4,...o});
function flake(x,y,r,rot=0){for(let i=0;i<3;i++){const a=rad(i*60+rot);ln([[x-Math.cos(a)*r,y-Math.sin(a)*r],[x+Math.cos(a)*r,y+Math.sin(a)*r]],Math.max(3,r*.16),ACC,0)}for(let i=0;i<6;i++){const a=rad(i*60+rot);for(const q of[-.5,.5])ln([[x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6],[x+Math.cos(a+q*.7)*r*.92,y+Math.sin(a+q*.7)*r*.92]],Math.max(2,r*.12),ACC,0)}}
function snow(x,y,w,h,n=14){for(let i=0;i<n;i++){const k=(T*.35+i*.371)%1;A(Math.sin(k*Math.PI),()=>flake(x+((i*.618)%1-.5)*w+S(.3,14,i),y+k*h,13+i%3*5,T*40+i*30))}}
function cloud(x,y,s){pth('M-90 30 C-130 30 -130 -24 -88 -24 C-84 -70 -22 -78 -6 -44 C20 -74 74 -54 70 -18 C112 -20 112 30 76 30Z',x,y,s,{fill:ACC,out:5})}
function gear(x,y,r,rot,w=0){g.save();g.translate(x,y);g.rotate(rad(rot));g.fillStyle=ACC;for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.roundRect(-r*.17,-r*1.22,r*.34,r*.4,r*.06);g.fill()}g.beginPath();g.arc(0,0,r,0,7);g.arc(0,0,r*.45,0,7,true);g.fill();g.restore()}
// brain: rounded two-lobe shape, own design
function brain(x,y,s,o={}){const D='M-8 -62 C-34 -84 -66 -66 -66 -42 C-96 -34 -98 2 -78 14 C-82 42 -50 60 -30 48 C-22 62 -8 58 -5 48 L-5 -58Z M8 -62 C34 -84 66 -66 66 -42 C96 -34 98 2 78 14 C82 42 50 60 30 48 C22 62 8 58 5 48 L5 -58Z';
 pth(D,x,y,s,{fill:ACC,out:5});pth('M-26 -56 C-30 -38 -48 -40 -50 -28 M-70 -8 C-52 -14 -42 -2 -28 -10 M-58 26 C-46 18 -40 28 -28 22 M26 -56 C30 -38 48 -40 50 -28 M70 -8 C52 -14 42 -2 28 -10 M58 26 C46 18 40 28 28 22',x,y,s,{line:BK,w:6});if(o.face)SC(x,y,s*5.2,()=>{g.fillStyle=ACC;g.beginPath();g.roundRect(x-7,y-6,14,13,5);g.fill();face(x,y,1,o.face,1,0,0)})}
function bigEye(x,y,s,look=0,open=1){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-100,0);g.quadraticCurveTo(0,-88*open,100,0);g.quadraticCurveTo(0,88*open,-100,0);g.closePath();g.fillStyle=BK;g.fill();g.lineWidth=11;g.strokeStyle=ACC;g.stroke();g.clip();g.fillStyle=ACC;g.beginPath();g.arc(look*34,0,31,0,7);g.fill();g.fillStyle=BK;g.beginPath();g.arc(look*38,0,12,0,7);g.fill();g.restore()}
function chair(x,y,h,dir=1){const s=h/100;ln([[x-dir*15*s,y-62*s],[x-dir*13*s,y-23*s],[x-dir*15*s,y-2]],5*s);ln([[x-dir*13*s,y-23*s],[x+dir*15*s,y-23*s],[x+dir*17*s,y-2]],5*s)}
function stool(x,y,w,h){box(x-w/2,y-h,w,h,8)}
function table(x,y,w,h){box(x-w/2,y-h,w,14,6);box(x-w/2+14,y-h+14,12,h-14,3);box(x+w/2-26,y-h+14,12,h-14,3)}
function bed(x,y,w){box(x-w/2,y-150,16,150,5);box(x+w/2-16,y-88,16,88,5);box(x-w/2+10,y-62,w-20,34,6)}
function phoneI(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rad(rot));g.scale(s,s);frame(-26,-46,52,92,10,7);dot(0,34,4);g.restore()}
function moon(x,y,r){g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=ACC;g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x+r*.45,y-r*.22,r*.86,0,7);g.fill();g.restore()}
function star(x,y,r){pth('M0 -10 C1 -2 2 -1 10 0 C2 1 1 2 0 10 C-1 2 -2 1 -10 0 C-2 -1 -1 -2 0 -10Z',x,y,r/10,{fill:ACC})}
function house(x,y,s){pth('M-120 0 L-120 -110 L-150 -110 L0 -230 L150 -110 L120 -110 L120 0Z',x,y,s,{fill:BK,line:ACC,w:12})}
function grave(x,y,s){pth('M-60 0 L-60 -110 C-60 -180 60 -180 60 -110 L60 0Z',x,y,s,{fill:ACC,out:5});pth('M0 -128 L0 -66 M-22 -108 L22 -108',x,y,s,{line:BK,w:10*s})}
function flame(x,y,s){const w=1+S(5,.07),q=S(3,4);g.save();g.translate(x,y);g.scale(w*s,s*(1+S(4,.06,1)));pth(`M0 0 C-40 0 -44 -40 -22 -62 C-20 -46 -12 -44 -10 -50 C-14 -78 ${q} -92 ${6+q} -104 C6 -78 40 -66 36 -28 C34 -8 18 0 0 0Z`,0,0,1,{fill:ACC});pth('M0 -4 C-16 -4 -18 -22 -6 -36 C-2 -26 4 -28 4 -38 C18 -24 16 -4 0 -4Z',0,0,1,{fill:BK});g.restore()}
function zz(x,y){for(let i=0;i<3;i++){const k=(T*.45+i/3)%1;A(Math.sin(k*Math.PI),()=>txt('z',x+k*70,y-k*120,34+k*36))}}

// ---------- scenes ----------
const VID={front:[],back:[],top:[],sfx:[]};
const F=(p,f)=>VID.front.push([typeof p==='number'?p:at(p),f]),B=(p,f)=>VID.back.push([typeof p==='number'?p:at(p),f]),TOP=(p,q,f)=>VID.top.push([typeof p==='number'?p:at(p),typeof q==='number'?q:at(q),f]);
const X=(p,n,v=1)=>VID.sfx.push([typeof p==='number'?p:at(p),n,v]);
const mk=()=>{const c=document.createElement('canvas');c.width=WW;c.height=HH;return c.getContext('2d')};const LF=mk(),LB=mk();
const FD=.24,FS=1.12;   // FS: front layer enlarged around the floor point
function layer(L,arr,back){for(let i=0;i<arr.length;i++){const[t0,f]=arr[i],t1=i+1<arr.length?arr[i+1][0]:DUR+9;if(!f)continue;const st=i===0?-1:t0-FD*.5;if(T<st||T>t1+FD*.5)continue;
  const a=Math.min(cl((T-st)/FD),cl((t1+FD*.5-T)/FD));if(a<=0)continue;L.setTransform(1,0,0,1,0,0);L.globalAlpha=1;L.globalCompositeOperation='source-over';L.clearRect(0,0,WW,HH);g=L;
  const z=(1+.035*cl((T-t0)/3.5)-(back?.02:.0)-(1-E(st,.34))*(back?.05:.035))*(back?1:FS);g.save();g.translate(CX,back?1000:FY);g.scale(z,z);g.translate(-CX,-(back?1000:FY));f(T-t0,t1-t0);g.restore();
  if(back){L.globalCompositeOperation='destination-in';const q=L.createLinearGradient(0,1150,0,1375);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');L.fillStyle=q;L.fillRect(0,0,WW,HH);L.globalCompositeOperation='source-over'}
  G.globalAlpha=a*(back?.34:1);G.drawImage(L.canvas,0,0);G.globalAlpha=1}}
// words: 1-3 at a time, the spoken one in colour
let CH=null;function chunks(){CH=[];let c=[];WORDS.forEach((w,i)=>{c.push(i);const len=c.map(j=>WORDS[j][0]).join(' ').length,nx=WORDS[i+1];if(/[.,?]$/.test(w[0])||c.length>=3||!nx||nx[3]!==w[3]||len+nx[0].length>17){CH.push(c);c=[]}})}
function words(){if(!CH)chunks();for(let i=0;i<CH.length;i++){const c=CH[i],a=i?WORDS[c[0]][1]:-1,b=i+1<CH.length?WORDS[CH[i+1][0]][1]:1e9,e=Math.min(b,WORDS[c[c.length-1]][2]+.45);if(T<a-.03||T>=e-.03)continue;
  const cl0=w=>{let s=w.replace(/[.,]/g,'').toLowerCase();return s.replace(/^i(?=$|')/,'I')};const ws=c.map(j=>cl0(WORDS[j][0]));G.font='600 76px Outfit';G.textBaseline='middle';G.textAlign='left';const sp=22,tot=ws.reduce((s,w)=>s+G.measureText(w).width,0)+sp*(ws.length-1);
  const k=.94+.06*cl((T-a+.03)/.1);G.save();G.translate(WW/2,505);G.scale(k,k);let x=-tot/2;c.forEach((j,n)=>{const on=T>=WORDS[j][1]-.03&&(n===c.length-1||T<WORDS[c[n+1]][1]-.03);G.fillStyle=on?ACC:'#fff';G.fillText(ws[n],x,0);x+=G.measureText(ws[n]).width+sp});G.restore()}}
function draw(t){T=t;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.fillStyle=BK;G.fillRect(0,0,WW,HH);layer(LB,VID.back,true);layer(LF,VID.front,false);
 g=G;for(const[a,b,f]of VID.top)if(T>=a-.05&&T<b+.2){G.save();G.translate(CX,FY);G.scale(FS,FS);G.translate(-CX,-FY);G.globalAlpha=Math.min(1,cl((b+.2-T)/.2));f(T-a);G.restore()}
 const q=G.createLinearGradient(0,0,WW,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.18,'rgba(255,255,255,.55)');q.addColorStop(.5,'#fff');q.addColorStop(.82,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');G.fillStyle=q;G.fillRect(0,FY,WW,4);
 G.font='600 30px Outfit';G.textAlign='left';G.fillStyle='rgba(255,255,255,.6)';G.fillText('Inner Static',62,FY+38);words();
 const o=cl((DUR-T)/.45);if(o<1){G.fillStyle=`rgba(0,0,0,${1-o})`;G.fillRect(0,0,WW,FY-1);G.fillRect(0,0,WW,HH)}}

// ---------- props added with plate / push / good ----------
function brainMan(x,y,s,f,o={}){const q=S(2.2,4);for(const e of[-1,1]){ln([[x+e*24*s,y+52*s],[x+e*26*s,y+82*s+q*e],[x+e*40*s,y+82*s+q*e]],8.5*s);const a=(o.arm||[[60,40],[60,40]])[e<0?0:1],p=[x+e*(78+34*Math.sin(rad(a[0])))*s,y+(4+34*Math.cos(rad(a[0])))*s];ln([[x+e*78*s,y+4*s],p,[p[0]+e*34*Math.sin(rad(a[1]))*s,p[1]+34*Math.cos(rad(a[1]))*s]],8.5*s)}brain(x,y,s,{face:f})}
function plateI(x,y,r,crack=0,dirty=1){dot(x,y,r,ACC,6);g.beginPath();g.arc(x,y,r*.66,0,7);g.lineWidth=r*.07;g.strokeStyle=BK;g.stroke();if(dirty){g.fillStyle=BK;for(const[a,b,c]of[[-.2,-.1,.17],[.18,.14,.12],[.08,-.26,.07],[-.24,.24,.06]]){g.beginPath();g.ellipse(x+a*r,y+b*r,c*r,c*r*.7,.5,0,7);g.fill()}}
 if(crack>0)A(crack,()=>pth('M-10 -100 L6 -52 L-22 -20 L14 14 L-10 52 L10 100 M6 -52 L48 -66 M14 14 L66 34',x,y,r/100,{line:BK,w:r*.075}))}
// glass: x centre, y bottom, lv 0..1, over = spilling
function glassI(x,y,w,h,lv,over=0){const tl=x-w/2,tr=x+w/2,bl=x-w*.38,br=x+w*.38,yy=y-10-(h-26)*lv,k=lv*.96,xl=lp(bl,tl,k)+9,xr=lp(br,tr,k)-9;g.beginPath();g.moveTo(bl+9,y-9);for(let i=0;i<=16;i++){const X=lp(xl,xr,i/16);g.lineTo(X,yy+Math.sin(i*.9+T*5)*h*.012*(1+over*2))}g.lineTo(br-9,y-9);g.closePath();g.fillStyle=ACC;g.fill();
 ln([[tl,y-h],[bl,y],[br,y],[tr,y-h]],h*.032,ACC,0);if(over)for(const q of[-1,1])for(let i=0;i<4;i++){const z=(T*.9+i*.25+(q>0?.12:0))%1;A(1-z*z,()=>pth('M0 -20 C10 -4 12 6 0 14 C-12 6 -10 -4 0 -20Z',x+q*(w/2+14+z*16),y-h+z*h,.9+h/700,{fill:ACC}))}}
function drop(x,y,s=1,o={}){pth('M0 -24 C12 -5 15 8 0 18 C-15 8 -12 -5 0 -24Z',x,y,s,{fill:ACC,...o})}
function doorI(x,y,w,h,op=0){frame(x-w/2,y-h,w,h,6,10);const W=w*(1-op*.72);g.beginPath();g.moveTo(x-w/2+10,y-h+10);g.lineTo(x-w/2+W-10,y-h+10+op*34);g.lineTo(x-w/2+W-10,y-2+op*12);g.lineTo(x-w/2+10,y-2);g.closePath();g.fillStyle=ACC;g.fill();dot(x-w/2+W-34,y-h*.47,9,BK)}
function umbrella(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rad(rot));g.scale(s,s);ln([[0,0],[0,-150]],9,ACC,4);pth('M-120 -140 C-112 -250 112 -250 120 -140 C100 -162 70 -162 60 -140 C44 -160 14 -160 0 -140 C-14 -160 -44 -160 -60 -140 C-70 -162 -100 -162 -120 -140Z',0,0,1,{fill:ACC,out:5});g.restore()}
// brick wall: left x, floor y, cols, rows; k 0..1 how much is built; hole [col,row,w,h] left open
function wallI(x,y,cols,rows,bw,bh,k=1,hole=null){const ga=g.globalAlpha,n=cols*rows*k;let c=0;for(let r=0;r<rows;r++)for(let i=0;i<cols;i++,c++){if(c>=n)return;const kk=cl(n-c),of=r%2?bw/2:0;let X=x+i*bw-of,w=bw;if(X<x){w=bw/2;X=x}const Y=y-(r+1)*bh-(1-kk)*60;const inH=hole&&X+w>hole[0]&&X<hole[0]+hole[2]&&Y+bh>hole[1]&&Y<hole[1]+hole[3];if(inH)continue;g.globalAlpha=ga*kk;g.fillStyle=BK;g.fillRect(X-2,Y-2,w+4,bh+4);g.beginPath();g.roundRect(X+3,Y+3,w-6,bh-6,5);g.fillStyle=ACC;g.fill();g.globalAlpha=ga}
 for(let r=1;r<rows;r+=2){const id=(r+1)*cols;if(id<=n){const X=x+cols*bw-bw/2,Y=y-(r+1)*bh;if(hole&&X+bw/2>hole[0]&&X<hole[0]+hole[2]&&Y+bh>hole[1]&&Y<hole[1]+hole[3])continue;g.fillStyle=BK;g.fillRect(X-2,Y-2,bw/2+4,bh+4);g.beginPath();g.roundRect(X+3,Y+3,bw/2-6,bh-6,5);g.fillStyle=ACC;g.fill()}}}
function bootI(x,y,s,rot=0){pth('M-46 -150 L30 -150 L34 -58 C70 -52 112 -40 116 -8 L116 4 L-52 4 L-52 -40Z',x,y,s,{fill:ACC,out:6,rot});g.save();g.translate(x,y);g.rotate(rad(rot));g.scale(s,s);ln([[-52,14],[116,14]],16,ACC,4);for(let i=0;i<3;i++)ln([[-4,-122+i*28],[28,-122+i*28]],6,BK,0);g.restore()}
function sunI(x,y,r,k=1){dot(x,y,r);rays(x,y,r*1.32,r*1.75,10,k,T*16,T*16+360,r*.14)}
function brokenHeart(x,y,s,off=20){for(const q of[-1,1]){g.save();g.translate(x+q*off,y);g.rotate(rad(q*off*.25));g.scale(s,s);g.beginPath();const z=[[0,-60],[-9,-22],[9,-4],[-8,14],[0,50]];z.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineTo(q*90,50);g.lineTo(q*90,-60);g.closePath();g.clip();pth(HEART,0,0,1,{fill:ACC});g.restore()}}

// ---------- props added with ex / rest / strong / cancel ----------
// pigeon standing at (x,y); k 0..1 = pecking forward
function pigeon(x,y,s,k=0,dir=1){g.save();g.translate(x,y);g.scale(s*dir,s);for(const q of[-8,14])ln([[q,-40],[q+3,-2],[q+18,-2]],6,ACC,3);pth('M-120 -66 L-60 -104 C-30 -138 30 -140 50 -96 C58 -56 20 -34 -16 -38 C-50 -42 -80 -56 -120 -66Z',0,0,1,{fill:ACC,out:5});pth('M-54 -84 C-30 -108 0 -104 14 -84 C-4 -62 -32 -62 -54 -84Z',0,0,1,{line:BK,w:5});
 const hx=lp(58,98,k),hy=lp(-168,-86,k);ln([[34,-104],[hx-4,hy+6]],34,ACC,4);dot(hx,hy,25,ACC,4);pth('M0 -9 L34 4 L0 12Z',hx+20,hy,1,{fill:ACC,out:3,rot:k*24});dot(hx+7,hy-5,5,BK);g.restore()}
// wall panel with a food button and a tray, left edge x
function feeder(x,y,on=0){box(x,y-330,150,326,14);frame(x+22,y-306,106,70,8,5,BK,ACC);txt('FOOD',x+75,y-270,42,{c:BK});dot(x+34,y-158,33,BK);dot(x+34-(on?0:5),y-158,24);box(x-34,y-40,60,14,5)}
function couch(x,y,w){box(x-w/2+26,y-262,w-52,170,34);box(x-w/2+20,y-134,w-40,98,16);for(const q of[-1,1]){box(x+q*(w/2-24)-32,y-190,64,160,26);box(x+q*(w/2-44)-9,y-30,18,28,4)}}
function batt(x,y,w,h,lv,rot=0){g.save();g.translate(x,y);g.rotate(rad(rot));box(-w*.16,-h/2-22,w*.32,24,6);frame(-w/2,-h/2,w,h,18,11);const H=(h-40)*cl(lv);if(H>3)box(-w/2+20,h/2-20-H,w-40,H,8,ACC,0);g.restore()}
function pot(x,y,s=1){box(x-58*s,y-66*s,116*s,64*s,14*s);box(x-68*s,y-80*s,136*s,16*s,7*s);dot(x,y-88*s,9*s,ACC,4);for(let i=0;i<3;i++)ln(Array.from({length:7},(_,j)=>[x+(i-1)*34*s+Math.sin(j*1.1+T*5+i)*7*s,y-(108+j*9)*s]),6*s,ACC,0)}
function sheetI(x,y,w,h,n=4){box(x,y,w,h,8);for(let i=0;i<n;i++)ln([[x+w*.16,y+h*(i+1)/(n+1)],[x+w*(i%2?.7:.84),y+h*(i+1)/(n+1)]],6,BK,0)}
function wrench(x,y,s,rot=0){pth('M-12 90 L-12 -30 C-46 -44 -46 -92 -18 -104 L-18 -66 L18 -66 L18 -104 C46 -92 46 -44 12 -30 L12 90 C12 106 -12 106 -12 90Z',x,y,s,{fill:ACC,out:5,rot})}
function bag(m,s=1){box(m[0]-34*s,m[1]+8,68*s,62*s,8);ln([[m[0]-15*s,m[1]+8],[m[0],m[1]-8],[m[0]+15*s,m[1]+8]],5,ACC,0)}
function roofI(x,y,s=1){pth('M-300 0 L0 -140 L300 0 L300 34 L-300 34Z',x,y,s,{fill:ACC,out:6})}
