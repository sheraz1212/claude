// "Why do some people get scared the moment life gets good?"  Hero = man. The boot = "the other shoe", hanging over him.
ACC='#9d7bff';
const H=(x,h,p,o={})=>man(x,FY,h,p,o);
const sc=.75;
const conf=(k)=>{for(let i=0;i<22;i++){const z=((T*.55+i*.137)%1);g.save();g.translate(130+(i*.618%1)*780,FY-700+z*600);g.rotate(T*3+i);A(k*Math.sin(z*3.14),()=>{g.fillStyle=ACC;g.fillRect(-11,-6,22,12)});g.restore()}};
// 1 party, then the shadow of the boot
F(0,()=>{const k=E(sc,.25);conf(1-k*.9);const m=H(CX,440,mx({...PO.up,a:[-150,-165+S(3,10)],b:[150,165-S(3,10)]},{...PO.head,hd:-4},k),{face:k>.5?'o':'laugh'});if(k>.5)sweat(...m.head,44);
 const y=FY-700+E(sc-.1,.4)*165+S(.9,8);if(T>sc-.1){for(const q of[-20,8])ln([[CX+q,FY-724],[CX+q,y-140]],4,ACC,0);bootI(CX-26,y,1.15,S(.9,3))}});
X(.05,'party-pop',.8);X(sc,'low-thud',1.1);X('gets good','thread-creak',.6);
B(0,null);
// 2 job, calm house, love
F('The job works',()=>{H(370,450,{...PO.give,hd:-4},{face:'smile'});man(690,FY,470,{...PO.give,hd:4},{dir:-1,face:'smile'});SC(CX,FY-545,POP(at('job'),.22),()=>{box(CX-140,FY-600,280,104,14);txt('HIRED',CX,FY-545,84,{c:BK})},-4)});
F('The house is',()=>{box(330,FY-170,30,168,8);box(330,FY-96,420,66,12);box(724,FY-150,30,148,8);man(490,FY-20,430,{...PO.sit},{face:'smile'});pth('M-20 0 L-15 -44 L15 -44 L20 0Z',810,FY-120,1,{fill:ACC});box(770,FY-118,80,14,5);box(803,FY-104,14,102,3);for(let i=0;i<2;i++){const z=(T*.6+i*.5)%1;A(Math.sin(z*3.14),()=>ring(810+S(.7,8,i),FY-180-z*70,8+z*9,5))}});
B('The house is',()=>house(CX,1330,2.5));
F('Someone finally',()=>{H(430,450,{...PO.give,a:[62,94],b:[70,98],hd:10},{face:'shut'});man(585,FY,430,{...PO.give,a:[64,92],b:[72,98],hd:12},{dir:-1,girl:1,face:'shut'})});
B('Someone finally',()=>heart(CX,820,4*(1+S(1,.03))));
X('The job','win-chime',.5);X('house is calm','cup-clink',.5);X('loves them','heartbeat',.9);
// 3 waiting
F('And instead',()=>{const k=E(at('they wait')-.1,.3);const m=H(CX,460,mx(PO.stand,PO.small,k),{face:k>.5?'wavy':'smile'});if(k>.5)sweat(...m.head,42)});
B('And instead',()=>{ring(CX,830,200,18);const a=Math.floor(T*2)/2*1.05;ln([[CX,830],[CX+Math.sin(a)*150,830-Math.cos(a)*150]],14);ln([[CX,830],[CX+70,790]],18)});
F('For the phone',()=>{table(660,FY,220,180);const r=T>at('phone call')?S(11,7):0;phoneI(660+r,FY-250,1.15,r);if(r!==0||T>at('phone call'))for(const q of[-1,1])shout(660+q*20,FY-250,q,3,46);H(330,430,{...PO.pull,l:-10,a:[40,130],b:[46,136]},{face:'o'})});
F('For the crash',()=>{const k=cl((T-at('For the crash'))/1.1);H(400,420,{...PO.crouch},{face:'shut'});g.save();const x=lp(960,640,k),y=lp(FY-720,FY-200,k*k);for(let i=0;i<3;i++)ln([[x+40+i*22,y-60-i*8],[x+130+i*22,y-190-i*8]],9,ACC,0);dot(x,y,66,ACC,6);dot(x-18,y-14,12,BK);dot(x+20,y+16,16,BK);dot(x+18,y-28,7,BK);g.restore();if(k>=1)rays(640,FY-150,80,150,8,1,180,360)});
B('For the phone',null);
X('they wait','clock-tick',1);X(at('they wait')+.5,'clock-tick',1);X('phone call','phone-ring',.6);X(at('For the crash')+.5,'boom-small',.8);
// 4 the brain has a reason
F('It sounds crazy',()=>{const m=H(CX,450,PO.shrug,{face:'flat'});scrib(CX,FY-560,64)});
F('But the brain',()=>{brainMan(CX,FY-250,2.1,'flat',{arm:[[50,20],[120,176]]});SC(CX+290,FY-545,POP(at('a reason'),.25),()=>{dot(CX+250,FY-520,46);box(CX+230,FY-478,40,24,5);rays(CX+250,FY-520,60,92,7,1,180,360,7)})});
X('a reason','tick-mark',.9);
// 5 the last time
F('Maybe the last',()=>{const k=at('everything fell');const u=cl((T-k)/.7);if(T<k){H(CX,440,{...PO.up,a:[-150,-165+S(2.4,10)],b:[150,165-S(2.4,10)]},{face:'laugh',dy:-Math.abs(S(1.6,26))});[[250,520],[390,630],[660,640],[800,530]].forEach((q,i)=>{const x=q[0],y=FY-q[1]+S(.8,10,i);ln([[x,y+40],[x+S(.5,8,i),y+140]],4,ACC,0);dot(x,y,46);pth('M-9 0 L9 0 L0 -12Z',x,y+52,1,{fill:ACC})})}else{H(CX,410,PO.head,{face:'cry'});for(let i=0;i<9;i++){const a=(i*.618%1),x=140+a*760,z=cl(u*1.5-(i%4)*.12),y=lp(FY-590,FY-72-(i%3)*8,z*z);if(Math.abs(x-CX)<90||z<=0)continue;pth('M-44 -30 L40 -38 L50 24 L-36 34Z',x,y,1.1+(i%3)*.25,{fill:ACC,out:5,rot:i*37+u*60})}}});
B('Maybe the last',()=>{if(T>at('everything fell'))house(CX,1330,2.5)});
X('felt this happy','party-pop',.5);X('everything fell','brick-fall',1);
// 6 the dots
F('So the brain connected',()=>{const k=E(at('the dots'),.5);SC(280,FY-420,1,()=>{dot(280,FY-420,96);SC(280,FY-420,10,()=>face(280,FY-420,1,'smile',1,0,0))});g.beginPath();g.setLineDash([26,20]);g.moveTo(390,FY-420);g.lineTo(lp(390,640,k),FY-420);g.lineWidth=13;g.strokeStyle=ACC;g.stroke();g.setLineDash([]);const j=T>at('danger')?S(9,5):0;pth('M0 -100 L112 86 L-112 86Z',760+j,FY-420,1,{fill:ACC,line:ACC,w:22});box(750+j,FY-468,20,78,8,BK,0);dot(760+j,FY-362,12,BK);txt('happy',280,FY-265,76,{k:POP(at('Happy means'),.2)});txt('danger',760,FY-265,76,{k:POP(at('danger'),.2)});brainMan(CX,FY-130,1.05,'flat',{arm:[[120,150],[120,150]]})});
B('So the brain connected',null);
F("Don't relax",()=>{const m=H(CX,460,{...PO.stand,a:[-4,-2],b:[4,2]},{face:'o'});waves(CX,FY-410,300,3);sweat(...m.head,44)});
X('the dots','pencil',.8);X('means danger','alarm',.35);X("Don't relax",'heartbeat',1);
// 7 researchers: contrast avoidance (Newman & Llera 2011)
F('Researchers found',()=>{const m=H(420,460,{...PO.s,a:[56,120],b:[40,70]},{face:'flat'});box(m.b[0]-4,m.b[1]-76,92,118,8);for(let i=0;i<4;i++)ln([[m.b[0]+12,m.b[1]-52+i*24],[m.b[0]+70,m.b[1]-52+i*24]],6,BK,0);for(const q of[-11,13])ring(m.head[0]+q,m.head[1]-5,10,4,BK)});
B('Researchers found',()=>{const x=700+S(.5,40),y=800;ring(x,y,140,26);ln([[x+100,y+100],[x+190,y+200]],40)});
F('Some people stay',()=>{const k=E(at('almost on')-.1,.4),x=CX+S(.7,14),y=lp(FY-600,FY-560,k);const m=man(CX,FY,430,{...PO.s,a:[60,lp(150,170,k)],b:[8,12]},{face:k>.5?'shut':'wavy'});ln([[m.a[0],m.a[1]],[m.a[0]+6,m.a[1]-60],[x+70,y+34]],6,ACC,0);cloud(x,y,1.5);for(let i=0;i<9;i++){const z=(T*1.5+i*.37)%1,X=x-120+i*30;if(Math.abs(X-m.head[0])<62&&z>.12)continue;A(1-z*.7,()=>ln([[X,y+56+z*190],[X-5,y+84+z*190]],8,ACC,0))}});
B('Some people stay',null);
X('something strange','scroll-flick',.6);X('on purpose','cloth-rustle',.7);
// 8 the fall
F('Because falling',()=>{const t=at('to hurt'),k=cl((T-t)/.55);box(120,FY-300,170,296,8);box(690,FY-90,230,86,8);const fx=lp(205,340,Math.min(1,k*1.2)),fy=k<=0?FY-300:lp(FY-300,FY-30,k*k)-Math.sin(k*3.14)*60;man(fx,k>=1?FY-30:fy,330,k<=0?{...PO.open}:k<1?{...PO.up,t:[-30,-50],u:[30,50]}:{...PO.lie,side:.6},{face:k<=0?'smile':k<1?'o':'cry',rot:k<=0?0:k<1?k*90:90});if(k>=1)rays(500,FY-60,90,150,8,E(t+.55,.2),190,350);man(805,FY-90,330,{...PO.sitf,hd:12},{face:T>at('already being')?'sad':'flat'})});
B('Because falling',null);
X('to hurt feels','whoosh-soft',1);X(at('to hurt feels')+.52,'thump-small',1.2);
// 9 practising pain: a cinema of bad days
const screen=()=>{frame(190,FY-700,660,400,14,12)};
F('So they practice',()=>{screen();const s=T<at('The accident')?0:T<at('The goodbye')?1:T<at('The empty')?2:3,y=FY-330;
 if(s===0){txt(String(3-Math.floor(T*2.2)%3),CX,FY-500,230,{f:'Outfit'});ring(CX,FY-500,150,8)}
 if(s===1){const k=E(at('The accident'),.35);const x=lp(300,470,k);pth('M-110 0 L-110 -44 L-70 -52 L-40 -96 L50 -96 L82 -50 L112 -42 L112 0Z',x,y-20,1.05,{fill:ACC});dot(x-62,y-16,24,ACC,6);dot(x+62,y-16,24,ACC,6);box(660,FY-560,34,216,6);if(k>=1)rays(620,y-70,26,96,9,E(at('accident')+.2,.2),0,360,9)}
 if(s===2){man(400,y,250,{...PO.stand,a:[-125,-155+S(2,14)]},{face:'cry'});man(640+(T-at('The goodbye'))*70,y,260,walk(1.6),{girl:1,face:'flat'})}
 if(s===3){chair(CX,y,330)}
 const h={...PO.sitf,hd:0};man(CX,FY,270,h,{face:'none'});box(CX-90,FY-70,180,68,10);for(const q of[-230,230]){box(CX+q-70,FY-120,140,118,14)}});
X('practice the pain','ff-amb',.4);X('The accident','crack',.8);X('The goodbye','piano-low-hit',.6);X('The empty','chair-creak',.8);
// 10 raincoat in the sunshine
const coat=(x,h,p,f)=>{const m=H(x,h,p,{face:f});const s=h/100;pth('M-14 -78 L14 -78 L24 -28 L-24 -28Z',x,FY,s,{fill:ACC,out:4/s});ln([[x,FY-76*s],[x,FY-30*s]],4,BK,0);for(let i=0;i<3;i++)dot(x+9,FY-(66-i*13)*s,4.5,BK);return m};
F("It's like wearing",()=>{const m=coat(CX,450,{...PO.stand,b:[60,150],a:[-10,-6]},'wavy');ln([[CX+46,FY-336],[m.b[0],m.b[1]]],30);umbrella(m.b[0],m.b[1]+40,1.35,S(.6,3));for(const q of[-1,1])man(CX+q*340,FY,410,PO.stand,{girl:q>0,face:'smile'})});
B("It's like wearing",()=>sunI(780,760,120));
X('raincoat','zipper',.7);X('the sunshine','birds',.5);
// 11 worry steals the sun
F('But worry never',()=>{const j=S(7,4);H(360+j,440,PO.push,{face:'angry'});cloud(690+Math.max(0,S(3,5)),FY-300,1.55);sweat(360,FY-380,40);if(T>at('single storm'))bolt(690,FY-160,1.2)});
B('But worry never',null);
F('It only stole',()=>{const t=at('It only stole');for(let i=0;i<5;i++){const x=180+i*170,y=FY-430,k=E(t+.35+i*.27,.25);frame(x-68,y-86,136,170,10,8);box(x-68,y-86,136,38,8,ACC,0);A(1-k,()=>SC(x,y+20,1-k*.6,()=>sunI(x,y+20-k*90,24)));if(k>.9)scrib(x,y+22,28,1,5)}H(CX,300,PO.shrug,{face:'sad'})});
X('single storm','thunder-far',.8);for(let i=0;i<5;i++)X(at('It only stole')+.4+i*.27,'pop',.8);
// 12 face it then, once
F('If the bad day',()=>{const k=E(at("you'll face"),.3);H(370,460,mx(PO.small,{...PO.hips},k),{face:k>.5?'flat':'wavy',look:1});cloud(740,FY-430,1.2);if(S(1.6)>0)bolt(740,FY-320,.9)});
B('If the bad day',()=>{const k=E(at("you'll face"),.4);A(k,()=>man(330,1390,760,PO.hips,{face:'none'}))});
F("You don't have",()=>{const k=at('live it twice');[[320,0],[720,1]].forEach(q=>{A(q[1]&&T>k+.3?.35:1,()=>{H(q[0],400,PO.slump,{face:'sad'});cloud(q[0]+20,FY-520,.95);if(S(1.6,1,q[1]*2)>0)bolt(q[0]+20,FY-430,.7)})});cross(730,FY-290,170,E(k+.3,.28),30)});
B("You don't have",null);
X("face it then",'stomp',.7);X(at('live it twice')+.3,'marker-tick',1);
// 13 stay in it
F('So when something',()=>{const k=E(at('something good'),.5);const m=H(CX,460,{...PO.stand,b:[50,100]},{face:k>.5?'smile':'flat',look:1});const x=lp(900,m.b[0]+6,k),y=lp(FY-680,m.b[1]-44,k);heart(x,y,1.25*(1+S(1.2,.05)));if(k>=1)rays(x,y,72,104,9,.6+.4*Math.abs(S(1)),190,350)});
B('So when something',null);
F('Ten seconds',()=>{const t=at('Ten seconds'),k=E(t,1.3);H(CX,400,PO.chest,{face:'shut'});ring(CX,FY-545,112,8);g.beginPath();g.arc(CX,FY-545,112,-Math.PI/2,-Math.PI/2+6.283*k);g.lineWidth=24;g.stroke();txt(String(Math.max(1,Math.round(k*10))),CX,FY-541,120,{f:'Outfit'})});
F('Let it land',()=>{const k=E(at('it land'),.5);H(CX,460,{...PO.chest},{face:'smile'});const y=lp(FY-680,FY-275,k);heart(CX,y,1.5,{out:7});if(k>=1)for(const q of[-1,1])rays(CX,FY-275,185,250,6,E(at('it land')+.45,.3),q>0?-50:130,q>0?50:230,10)});
X('something good','memory-chime',.7);X('Ten seconds','clock-set',.6);X(at('it land')+.4,'heartbeat',1.2);
// 14 survived
F("You're not waiting",()=>{const k=E(at('storm anymore'),.6);const y=FY-535+S(.9,8)-k*230;H(CX,440,mx(PO.small,PO.stand,k),{face:k>.5?'flat':'wavy'});A(1-k,()=>{for(const q of[-20,8])ln([[CX+q,FY-724],[CX+q,y-140]],4,ACC,0);bootI(CX-26,y,1.15,S(.9,3))})});
F("You're the one",()=>{const k=E(at('survived it'),.4);const m=H(CX,460,mx(PO.stand,PO.open,k),{face:'smile'});if(k>0)rays(CX,FY-250,300,300+130*k,14,k,180,360,10);conf(E(end('survived it'),.4))});
B("You're the one",()=>{const k=E(at('survived it'),.5);A(k,()=>sunI(CX,FY-480,120))});
X('storm anymore','thread-snap',.8);X('survived it','light-return',1);X(end('survived it'),'party-pop',.5);
