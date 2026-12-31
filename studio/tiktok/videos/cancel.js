// "Why do some people feel so happy when plans get cancelled?"  Hero = man. The funniest one: keep it bouncing.
ACC='#c3f23a';
const H=(x,h,p,o={})=>man(x,FY,h,p,o),W=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,...o});
const conf=(k)=>{for(let i=0;i<24;i++){const z=((T*.6+i*.137)%1);g.save();g.translate(110+(i*.618%1)*820,FY-690+z*600);g.rotate(T*3+i);A(k*Math.sin(z*3.14),()=>{g.fillStyle=ACC;g.fillRect(-11,-6,22,12)});g.restore()}};
const dance=(f=1.5)=>({...ST,l:S(f,9),hd:S(f,10),a:[-120+S(f,40),-160+S(f,30)],b:[120+S(f,40),160+S(f,30)],t:[-14+S(f,14),-4],u:[14+S(f,14),4]});
// 1 cancelled!
F(0,()=>{const c=.75,k=E(c,.2);if(k>.3)conf(1);const m=H(CX,430,k>.5?dance(1.6):PO.stand,{face:k>.5?'laugh':'flat',dy:k>.5?-Math.abs(S(1.6,34)):0});bubble(CX,FY-545,T>at('plans get')?'plan: CANCELLED':'party tonight 8pm',1,{size:66,fill:T>at('plans get')?1:0})});
B(0,null);
X(.75,'party-pop',.9);X('plans get','win-chime',.7);
// 2 Monday, Friday
const cal=(d,x=CX)=>{frame(x-130,FY-640,260,230,18,10);box(x-130,FY-640,260,56,14,ACC,0);txt(d,x,FY-498,98,{f:'Outfit'})};
F('They said yes',()=>{cal('MON',300);H(580,420,{...PO.up,a:[-150,-165],b:[20,10]},{face:'smile'});bubble(800,FY-430,'yes!',POP(at('said yes'),.2),{size:84,tail:-1})});
F('They meant it',()=>{H(CX,450,PO.chest,{face:'smile'})});
B('They meant it',()=>heart(CX,820,3));
F('By Friday',()=>{cal('FRI',720);H(360,440,{...PO.crouch,l:4,hd:-22,a:[60,150],b:[66,156],t:[60,-60],u:[20,-84],over:1},{face:'wavy'})});
B('By Friday',()=>{const k=E(at('praying'),.4);A(k,()=>{cloud(330,700,1.7);for(let i=0;i<9;i++){const z=(T*1.3+i*.29)%1;ln([[210+i*30,770+z*200],[204+i*30,805+z*200]],9,ACC,0)}})});
X('said yes','pop');X('By Friday','clock-tick',.9);X('for rain','cloud-rumble',.6);
// 3 the message
F('Then the phone',()=>{const r=S(10,6);SC(CX+r,FY-330,1,()=>{frame(CX-125,FY-590,250,470,34,14);dot(CX,FY-150,13)},r);for(const q of[-1,1])shout(CX+q*110,FY-350,q,4,50)});
B('Then the phone',null);
F("Sorry, can't",()=>{const m=H(CX-120,450,PO.phone,{face:'o'});phoneI(m.a[0]+16,m.a[1]-20,.8,12);bubble(CX+110,FY-470,"sorry, can't make it",POP(at("can't make"),.22),{size:62})});
F('And their whole',()=>{const k=E(at('thank you')-.15,.35);H(CX,460,mx(PO.small,{...PO.open,hd:-14},k),{face:k>.5?'laugh':'o'});if(k>0)rays(CX,FY-250,290,300+110*k,16,k,180,360,10)});
X('phone lights','phone-buzz',.8);X("can't make",'msg-in',.7);X('thank you','light-return',1);
// 4 so sad
F('They still type',()=>{const m=H(330,450,{...PO.phone,b:[34,118]},{face:'smile'});phoneI(m.a[0]+16,m.a[1]-20,.8,12);bubble(650,FY-440,'oh no, so sad :(',POP(at('oh no')-.1,.22),{size:66,fill:0,tail:-1})});
F('While dancing',()=>{const x=CX+S(.75,150);H(x,450,dance(1.9),{face:'laugh',dy:-Math.abs(S(1.9,30))});for(let i=0;i<4;i++){const z=(T*.7+i/4)%1,X0=200+i*215;A(Math.sin(z*3.14),()=>{const y=FY-430-z*180;ln([[X0+12,y],[X0+12,y-56],[X0+40,y-64]],7,ACC,0);dot(X0,y,14)})}});
X('oh no','keys-type',.7);X('While dancing','harm-tune-1',.35);
// 5 friends
F("It doesn't mean",()=>{H(CX,450,PO.fold,{face:'angry'});cross(CX,FY-250,190,E(at('hate their'),.28),30)});
F('They love them',()=>{H(CX,450,{...PO.open,a:[-70,-60],b:[70,60]},{face:'smile'});H(330,430,PO.stand,{face:'smile'});W(710,430,PO.stand,{face:'smile'});H(CX,450,{...PO.open,a:[-78,-96],b:[78,96]},{face:'smile'})});
B('They love them',()=>heart(CX,800,3.9*(1+S(1.1,.04))));
X('hate their','marker-tick',.8);X('love them','heartbeat',1);
// 6 full time job
F('But for some',()=>{const m=H(lp(230,430,cl((T-at('But for some'))/2)),450,walk(1.4),{face:'wavy'});bag(m.b,1.3);A(E(at('full time'),.25),()=>{box(610,FY-520,330,190,16);txt('PARTY',775,FY-455,88,{c:BK});txt('shift: 8 hours',775,FY-380,50,{c:BK})})});
B('But for some',()=>{for(let i=0;i<3;i++){const x=300+i*220,y=700+(i%2)*60+S(.6,8,i);ln([[x,620],[x,y]],5,ACC,0);dot(x,y,46)}});
X('full time','stomp',.8);
// 7 smile, laugh, weird, hands
F('Smile now',()=>{H(CX,430,PO.stand,{face:'smile'});SC(CX,FY-570,POP(at('Smile now'),.18),()=>{box(CX-190,FY-640,380,130,14);txt('SMILE',CX,FY-573,108,{c:BK})},-3)});
F('Laugh here',()=>{const m=H(CX,430,PO.hips,{face:'laugh'});SC(CX,FY-570,POP(at('Laugh here'),.18),()=>{box(CX-190,FY-640,380,130,14);txt('LAUGH',CX,FY-573,108,{c:BK})},3)});
F('Was that weird',()=>{H(CX,440,PO.head,{face:'wavy'});scrib(CX,FY-550,60);for(const q of[-1,1])man(CX+q*330,FY,440,PO.stand,{girl:q>0,face:'flat',look:-q})});
B('Smile now',null);
F('Where do I',()=>{const L=[PO.hips,PO.fold,PO.up,PO.chest,PO.shrug,PO.think,PO.head,{...PO.stand,a:[-40,-120],b:[40,-10]}],i=Math.floor(Math.max(0,T-at('Where do I'))/.26)%L.length;const m=H(CX,460,L[i],{face:'wavy'});sweat(...m.head,44)});
X('Smile now','camera-shutter',.7);X('Laugh here','camera-shutter',.7);X('Was that','scroll-flick',.6);for(let i=0;i<6;i++)X(at('Where do I')+i*.26,'pop',.6);
// 8 half of you
F('Half of you',()=>{H(CX-20,440,{...PO.give,a:[50,120]},{face:'smile'});W(790,430,{...PO.give,a:[50,120]},{dir:-1,face:'laugh'});W(230,430,PO.up,{face:'laugh'})});
F('The other half',()=>{const k=E(at('is watching'),.3);H(330,440,PO.s,{face:'wavy'});const m=H(740,460,{...PO.s,a:[70,128],hd:6},{dir:-1,face:'flat'});box(m.a[0]-36,m.a[1]-34,64,46,8);dot(m.a[0]-44,m.a[1]-11,16,ACC,4);if(k>0){g.beginPath();g.moveTo(m.a[0]-66,m.a[1]-11);g.lineTo(300,FY-470);g.lineTo(300,FY-60);g.closePath();g.lineWidth=6;g.strokeStyle=ACC;g.setLineDash([20,16]);g.stroke();g.setLineDash([])}});
B('The other half',()=>bigEye(CX,730,2.7,-.5));
X('Half of you','cup-clink',.7);X('is watching','camera-shutter',.7);
// 9 the battery
F('No wonder',()=>{const k=1-cl((T-at('No wonder'))/1.5);batt(700,FY-230,190,360,.06+.94*k*k);H(330,440,mx(PO.slump,PO.stand,k),{face:k>.5?'flat':'sad'});});
B('No wonder',null);
F('before the cake',()=>{const x=lp(980,760,cl((T-at('before the cake'))/.8));const m=W(x,440,{...walk(1.6),a:[52,88],b:[58,92]},{dir:-1,face:'smile'});const cx=m.a[0]-24,cy=m.a[1]-6;box(cx-70,cy-64,140,60,10);box(cx-46,cy-108,92,44,10);for(let i=0;i<3;i++){box(cx-32+i*27,cy-136,8,28,2);flame(cx-28+i*27,cy-134,.28)}man(180,FY-34,400,{...PO.lie,a:[1,3],b:[3,5],side:.6},{rot:90,face:'sleep'});zz(560,FY-120)});
X('battery dies','harm-down',.7);X('the cake','bar-ding',.5);
// 10 the lie, the train
F('But the brain',()=>{brainMan(CX-60,FY-270,2,'smile',{arm:[[50,20],[60,40]]});const k=E(at('small lie'),.5);ln([[CX-56,FY-268],[CX-56+k*330,FY-292]],24);});
const seats=()=>{for(const x of[330,710]){box(x-90,FY-128,180,30,10);box(x-70,FY-98,18,94,4);box(x+52,FY-98,18,94,4)}},pane=()=>{frame(170,FY-640,700,250,26,12);g.save();g.beginPath();g.roundRect(180,FY-630,680,230,20);g.clip();for(let i=0;i<6;i++){const x=((i*170-T*330)%1020+1020)%1020+60;pth('M-70 0 L-70 -90 L0 -90 L0 -140 L60 -140 L60 0Z',x,FY-396,.9+(i%3)*.25,{fill:ACC})}g.restore()};
F('In one experiment',()=>{pane();seats();const k=E(at('had to talk'),.3);H(330,410,PO.sitf,{face:k>.5?'wavy':'flat',look:k});W(710,410,PO.sitf,{face:'flat'});if(k>.5)dots(400,FY-395,POP(at('had to talk'),.25),{fill:1})});
X('small lie','bar-slide-up',.6);X('In one experiment','subway-amb',.6);X('a stranger','pop',.8);
// 11 expected / enjoyed
F('They expected to',()=>{H(CX,430,PO.think,{face:'sad'});dot(CX+80,FY-450,12);dot(CX+110,FY-490,18);SC(CX+170,FY-590,POP(at('hate it')-.25,.25),()=>{cloud(CX+190,FY-585,1.4);SC(CX+185,FY-588,6,()=>face(CX+185,FY-588,1,'cry',1,0,0))})});
F('On average',()=>{pane();seats();const k=E(at('they enjoyed'),.3);const a=H(330,410,{...PO.sitf,b:k>.5?[60,130+S(2,14)]:[18,-18]},{face:k>.5?'laugh':'smile',look:1});W(710,410,{...PO.sitf,a:k>.5?[-60,-130-S(2,14)]:[-18,18]},{face:'laugh',look:-1});haha(CX,FY-330,k,4)});
X('hate it','low-thud',.8);X('they enjoyed','laugh-soft',.7);
// 12 the door
F('So the worst',()=>{const k=E(at('Not behind'),.35);doorI(CX+130,FY,270,570,0);H(250,430,PO.small,{face:'wavy',look:1})});
B('So the worst',()=>{const s=1+S(.8,.03);man(CX+130,1390,665*s,{...PO.up,a:[-120,-150],b:[120,150]},{face:'none'});for(const q of[-1,1])ln([[CX+130+q*24,725],[CX+130+q*60,672]],20,ACC,0)});
F('Not behind it',()=>{const x=CX+130;frame(x-150,FY-590,300,586,6,12);W(x-58,390,{...PO.open,a:[-20,-30],b:[70,150+S(2.4,16)]},{face:'laugh'});H(x+64,410,PO.stand,{face:'smile'});H(220,430,PO.stand,{face:'o',look:1})});
B('Not behind it',null);
X('the door','low-thud',1);X('Not behind','door-open',.8);
// 13 home or twenty minutes
F('Stay home when',()=>{couch(CX,FY,600);H(CX,430,{...PO.sitf,hd:12},{face:'shut'});box(CX-120,FY-190,240,120,30);batt(820,FY-430,90,170,.1+.12*Math.floor((T*2)%4))});
F("But if it's",()=>{const m=H(CX,400,PO.head,{face:'o'});waves(CX,FY-370,270,3)});
B("But if it's",()=>{const s=1+S(1.2,.03);man(CX,1390,650*s,{...PO.up,a:[-120,-150],b:[120,150]},{face:'none'})});
F('go for twenty',()=>{const t=at('go for twenty'),k=cl((T-t)/1.3);H(lp(280,440,k),450,walk(1.7),{face:'flat'});const x=720,y=FY-400;ring(x,y,140,10);g.beginPath();g.moveTo(x,y);g.arc(x,y,122,-Math.PI/2,-Math.PI/2+2.094*k);g.closePath();g.fillStyle=ACC;g.fill();txt('20',x-24,y+42,92,{f:'Outfit'});box(x-14,y-176,28,30,6)});
B('go for twenty',null);
X('Stay home','bed-flop',.6);X("it's only fear",'heartbeat',1);X('twenty minutes','timer-wind',.7);
// 14 the saved seat
const bench=()=>{box(160,FY-128,720,24,8);for(const x of[190,836])box(x,FY-104,18,100,3)};
F('The right people',()=>{const k=E(at('need your show'),.45);const m=H(CX,460,{...PO.stand,b:[lp(130,30,k),lp(160,20,k)]},{face:'flat'});g.save();g.translate(lp(m.head[0],m.b[0]+30,k),lp(m.head[1],m.b[1]+20,k));g.rotate(rad(k*40));dot(0,0,58,ACC,7);SC(0,0,6.2,()=>face(0,0,1,'laugh',1,0,0));g.restore()});
F('They just saved',()=>{const e=E(end('you a seat')-.15,.35);bench();H(250,430,{...PO.sitf},{face:'smile',look:1});W(790,430,{...PO.sitf,a:[-60,-40+S(2.4,16)]},{face:'smile',look:-1});if(e<.5)A(.5+.5*Math.abs(S(1.2)),()=>{g.setLineDash([18,14]);frame(CX-85,FY-330,170,190,26,7,ACC,null);g.setLineDash([])});A(e,()=>H(CX,430,{...PO.sitf,a:[-40,-70],b:[40,70]},{face:'laugh'}))});
B('They just saved',()=>heart(CX,760,3.3*POP(end('you a seat')+.05,.4)));
X('need your show','puff',.7);X('saved you','chair-creak',.7);X(end('you a seat'),'heartbeat',1.2);
