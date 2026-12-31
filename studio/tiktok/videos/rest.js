// "Why do some people feel guilty the moment they sit down?"  Hero = man. The couch opens and closes the story.
ACC='#5aa2ff';
const H=(x,h,p,o={})=>man(x,FY,h,p,o);const SEAT=(f,p={},x=CX)=>{couch(CX,FY,620);return man(x,FY,440,{...PO.sitf,...p},{face:f})};
// 1 sits, and the eye opens
F(0,()=>{const k=E(.1,.35),g0=T>at('guilty')-.05;couch(CX,FY,620);const m=H(CX,440,mx(PO.stand,g0?{...PO.sitf,a:[-60,-120],b:[60,120],hd:0}:PO.sitf,k),{face:g0?'o':'smile'});if(!g0&&k>.9)rays(CX,FY-190,250,300,7,1-E(.5,.4),200,340);if(g0){rays(...m.head,56,84,9,E(at('guilty'),.2));sweat(...m.head,46)}});
B(0,null);B('feel guilty',()=>bigEye(CX,760,3.6*POP(at('guilty')-.1,.3),S(.8,.8)));
X(.4,'bed-flop',.8);X('guilty','piano-low-hit',.9);
// 2 soft, over, a voice
F('The couch is',()=>{SEAT('smile',{a:[-46,-100],b:[46,100],hd:-4})});
B('The couch is',()=>{moon(760,740,80);star(300,720,15);star(420,650,11);star(560,740,12)});
F('And a voice',()=>{SEAT('wavy',{},440);brainMan(740,FY-360,1.05,'angry',{arm:[[90,60],[60,30]]});bubble(690,FY-470,'do something!',POP(at('you should'),.22),{size:66,tail:1})});
B('And a voice',null);
X('The day is','crickets',.4);X('you should','pop');
// 3 up again
F('So they get',()=>{couch(330,FY,420);H(lp(480,800,cl((T-at('So they get'))/1.1)),440,walk(2.1),{face:'flat'})});
F('Wipe a clean',()=>{const q=S(1.8,46);table(640,FY,460,190);const m=H(330+q*.5,450,{...PO.push,l:20,a:[60,72],b:[70,78]},{face:'flat'});box(m.a[0]-30,FY-212,86,20,8);for(let i=0;i<3;i++)star(620+i*100,FY-250-(i%2)*46,18+S(1.5,8,i))});
F('Open the laptop',()=>{chair(370,FY,430);table(620,FY,250,170);const k=E(at('Open the')+.1,.25);H(380,430,{...PO.sit,a:[44,92],b:[50,96+S(5,5)]},{face:'flat'});g.save();g.translate(560,FY-180);box(-6,-8,150,12,4);g.rotate(rad(lp(84,12,k)));box(-6,-108,12,106,4);g.restore();if(k>.8)rays(575,FY-250,40,66,5,1,130,230)});
F('Answer one more',()=>{const m=H(CX-90,450,PO.phone,{face:'wavy'});phoneI(m.a[0]+16,m.a[1]-20,.75,12);const n=['quick one?','you there?','one more'];n.forEach((s,i)=>bubble(710,FY-250-i*120,s,POP(at('Answer one')+i*.32,.2),{size:46,fill:i%2}))});
X('So they get','steps',.7);X('Wipe a','cloth-rustle',.8);X('the laptop','keys-type',.6);for(let i=0;i<3;i++)X(at('Answer one')+i*.32,'msg-in',.5);
// 4 hard working / the wheel
F('People call them',()=>{H(CX,440,PO.stand,{face:'flat'});const k=POP(at('hard working'),.25);SC(CX,FY-270,k,()=>{dot(CX,FY-270,40,ACC,7);pth('M0 -10 C1 -2 2 -1 10 0 C2 1 1 2 0 10 C-1 2 -2 1 -10 0 C-2 -1 -1 -2 0 -10Z',CX,FY-270,3.2,{fill:BK})});for(const q of[-1,1])man(CX+q*300,FY,430,{...PO.give,a:[60,110+S(3,14)],b:[66,116-S(3,14)]},{dir:-q,girl:q>0,face:'smile'})});
F('Nobody sees',()=>{const y=FY-290;for(let i=0;i<14;i++){const a=rad(i*360/14-T*150);ln([[CX+Math.cos(a)*262,y+Math.sin(a)*262],[CX+Math.cos(a)*284,y+Math.sin(a)*284]],10,ACC,0)}ring(CX,y,286,12);man(CX,y+258,380,walk(2.6,{l:14}),{face:'wavy'});sweat(CX+20,y-90,42)});
B('Nobody sees',null);
X('hard working','clap-soft',.8);X('Nobody sees','run-steps',.7);
// 5 childhood
F('For some',()=>{const k=E(at('started early')-.2,.5);H(CX,lp(460,290,k),PO.stand,{kid:k>.5?1:0,face:'flat'})});
B('For some',()=>{const a=-T*5;ring(CX,820,200,16);ln([[CX,820],[CX+Math.sin(a)*150,820-Math.cos(a)*150]],14);ln([[CX,820],[CX+Math.sin(a/12)*95,820-Math.cos(a/12)*95]],18)});
F('Good grades',()=>{const k=E(at('got a hug')-.1,.35);const m=H(430,290,{...PO.give,a:[80,lp(110,120,k)],b:[88,lp(118,128,k)]},{kid:1,face:'smile'});if(k<.6)SC(CX+20,FY-330,1-k,()=>{sheetI(CX-40,FY-420,130,160,0);txt('A+',CX+25,FY-340,96,{c:BK})});man(lp(720,590,k),FY,470,mx({...PO.s},{...PO.give,l:16,a:[30,70],b:[38,76],hd:18},k),{girl:1,dir:-1,face:'smile'});if(k>.8)heart(CX,FY-520,1.3*POP(at('a hug')+.1,.25))});
B('Good grades',null);
F('Rest got',()=>{H(360,300,{...PO.sitf,hip:20,t:[70,60],u:[-70,-60],tl:1},{kid:1,face:'sad'});man(700,FY,500,PO.hips,{girl:1,face:'flat',look:-1})});
B('Rest got',()=>bigEye(700,720,2.1,-.8,.62));
X('started early','clock-spin',.6);X('got a hug','memory-chime',.6);X('Rest got','low-thud',.9);
// 6 the rule
F('So the child',()=>{frame(CX-40,FY-570,430,390,12,12);ln([[CX+40,FY-175],[CX+10,FY-4]],12);ln([[CX+310,FY-175],[CX+340,FY-4]],12);H(330,310,{...PO.s,a:[120,130+S(3,7)]},{kid:1,face:'flat'});txt('RULE',CX+175,FY-505,70);txt('loved',CX+175,FY-390,98,{k:POP(at("I'm loved"),.22),rot:-2});txt('= useful',CX+175,FY-275,98,{k:POP(at("I'm useful"),.22),rot:-2})});
B('So the child',null);
X('quiet rule','pencil',.8);X("I'm loved",'pencil',.7);X("I'm useful",'low-thud',.9);
// 7 the judge inside
F("Now they're grown",()=>{H(CX,470,PO.stand,{face:'flat',look:S(.5,1)})});
F('But the judge',()=>{const k=POP(at('judge')-.1,.3),b=Math.max(0,S(2.2));H(CX,620,PO.stand,{face:'wavy'});SC(CX,FY-285,k,()=>{box(CX-64,FY-372,128,176,16,BK,0);man(CX-14,FY-232,118,{...PO.s,a:[lp(120,70,b),lp(150,80,b)]},{face:'angry'});box(CX-60,FY-232,120,34,4)});if(b>.85)rays(CX+30,FY-240,20,46,5,1,200,340,5)});
B('But the judge',()=>{for(let i=0;i<3;i++)ring(CX,1000,180+((T*.8+i/3)%1)*200,13)});
for(let i=0;i<3;i++)X(at('But the judge')+.35+i*.45,'knock',.8);
// 8 the beach
F('Even on holiday',()=>{box(250,FY-96,520,24,8);for(const q of[290,710])box(q,FY-74,16,72,3);man(330,FY-124,400,{...PO.lie,side:.6},{rot:90,face:T>at('and the mind')?'wavy':'shut'});umbrella(300,FY-100,1.35,-4);const k=POP(at('and the mind'),.3);if(k>0){dot(700,FY-230,12*k);dot(730,FY-270,17*k);SC(740,FY-440,k,()=>{brainMan(700,FY-440,1.05,'wavy',{arm:[[60,40],[70,100+S(5,8)]]});box(800,FY-404,110,12,4);box(888,FY-490,12,90,4)})}});
B('Even on holiday',()=>sunI(780,740,100));
X('the beach','birds',.6);X('still at work','keys-type',.7);
// 9 the network
F('But a resting',()=>{brain(CX,FY-330,3.6,{face:'sleep'});zz(CX+250,FY-520)});
B('But a resting',null);
const NET=[[-190,-60],[-120,-170],[-60,40],[-150,90],[120,-170],[190,-60],[60,40],[150,90],[0,-90]],LK=[[0,1],[0,3],[1,8],[8,4],[4,5],[5,7],[7,6],[6,2],[2,3],[2,8],[6,8]];
F('It has a whole',()=>{const t0=at('lights up')-.3;brain(CX,FY-330,3.6);LK.forEach((q,i)=>{const k=E(t0+i*.09,.2);if(k>0){const a=NET[q[0]],b=NET[q[1]];ln([[CX+a[0],FY-330+a[1]],[CX+lp(a[0],b[0],k),FY-330+lp(a[1],b[1],k)]],9,BK,0)}});NET.forEach((q,i)=>{const k=POP(t0+i*.1,.2);dot(CX+q[0],FY-330+q[1],28*k,BK);dot(CX+q[0],FY-330+q[1],17*k*(1+S(1.6,.15,i)))});rays(CX,FY-320,345,395,16,E(at('lights up'),.4),180,360,9)});
X('switched off','breath-sleep',.5);X('lights up','light-return',.9);
// 10 sorts, connects, shower
F('It sorts',()=>{for(let i=0;i<3;i++){box(250+i*190,FY-130,150,126,8);box(290+i*190,FY-90,70,14,4,BK,0)}const z=(T*1.1)%1,i=Math.floor(T*1.1)%3,x=lp(CX,325+i*190,z);sheetI(x-40,lp(FY-370,FY-190,z*z),80,96,3);brainMan(CX,FY-480,1.15,'flat',{arm:[[60,20+S(1.1,30)],[60,20-S(1.1,30)]]})});
F('It connects',()=>{const k=E(at('connects ideas'),.6);[[250,-250],[400,-430],[560,-240]].forEach((q,i,a)=>{if(i<2){const kk=cl(k*3-i);ln([[q[0],FY+q[1]],[lp(q[0],a[i+1][0],kk),FY+lp(q[1],a[i+1][1],kk)]],10)}});const kk=cl(k*3-2);ln([[560,FY-240],[lp(560,760,kk),FY+lp(-240,-420,kk)]],10);[[250,-250],[400,-430],[560,-240]].forEach(q=>dot(q[0],FY+q[1],34,ACC,6));if(kk>.9){dot(770,FY-440,62,ACC,6);box(742,FY-384,56,30,7);rays(770,FY-440,86,124,8,1,180,360,8)}});
F("That's why answers",()=>{ln([[700,FY-4],[700,FY-610],[540,FY-610]],14);pth('M-70 0 L70 0 L44 -34 L-44 -34Z',CX,FY-566,1,{fill:ACC,out:4});for(let i=0;i<15;i++){const z=(T*1.7+i*.31)%1,x=CX-84+(i%7)*28;if(Math.abs(x-CX)<46&&z>.14)continue;A(1-z*.6,()=>ln([[x,FY-556+z*520],[x,FY-526+z*520]],7,ACC,0))}const k=at('the shower');const m=H(CX,410,T>k?{...PO.stand,b:[140,170]}:{...PO.head},{face:T>k?'smile':'shut'});if(T>k){SC(790,FY-440,POP(k,.25),()=>{dot(800,FY-440,40);box(782,FY-404,36,22,5);rays(800,FY-440,56,86,7,1,180,360,7)})}});
X('It sorts','paper-slide',.8);X('connects ideas','pen-write',.6);X('answers come','tap-water',.5);X('the shower','tick-mark',.9);
// 11 the phone charges
F('Even your phone',()=>{const k=cl((T-at('Even your phone'))/2.2);frame(CX-130,FY-590,260,480,34,14);box(CX-38,FY-566,76,14,7,ACC,0);batt(CX,FY-340,120,220,.15+.85*k);ln([[CX,FY-104],[CX,FY-50],[CX+130,FY-50],[CX+240,FY-20],[CX+420,FY-20]],12);bolt(CX+230,FY-380,1.4*(1+S(1.4,.08)))});
F('And you never',()=>{const k=E(at('it lazy'),.28);SC(CX,FY-330,POP(at('And you never')+.05,.25),()=>{box(CX-190,FY-430,380,190,24);txt('LAZY',CX,FY-330,170,{c:BK})},-4);cross(CX,FY-335,190,k,32)});
X('to charge','phones-on',.7);X('it lazy','marker-tick',1);
// 12 sit, let it talk
F('So tonight',()=>{const k=E(at('sit down')-.1+0,.01);couch(CX,FY,620);const z=E(find('tonight')&&at('tonight')+.35,.35);H(CX,440,mx(PO.stand,PO.sitf,z),{face:'flat'})});
B('So tonight',()=>{moon(760,740,80);star(300,720,15);star(420,650,11)});
F('When the voice',()=>{SEAT(T>at('let it talk')?'shut':'flat',{},420);const k=S(4,1);brainMan(760,FY-340+k*4,1.15,'angry',{arm:[[100,130+k*14],[80,60-k*14]]});for(let i=0;i<4;i++){const z=(T*1.1+i/4)%1;A(Math.sin(z*3.14),()=>txt('blah',640-z*190,FY-420-z*200,54,{rot:-8+i*5}))}});
F('And stay seated',()=>{const e=E(at('stay seated')+.2,.4);SEAT('smile',mx({},{},0),440);brainMan(650,lp(FY-340,FY-196,e),lp(1.15,.75,e),e>.7?'sleep':'flat',{arm:[[40,10],[40,10]]});if(e>.8)zz(710,FY-280)});
X(at('tonight')+.6,'bed-flop',.8);X('When the voice','whisper-always',.4);X('stay seated','sigh',.6);
// 13 worth loving
F('You were worth',()=>{H(620,470,{...PO.give,l:12,a:[34,74],b:[42,80],hd:16},{dir:-1,face:'smile'});H(470,290,{...PO.give,a:[70,100],b:[78,106]},{kid:1,face:'smile'})});
B('You were worth',()=>heart(CX,800,4.4*POP(at('worth loving')-.1,.4)*(1+S(1,.03))));
F('before you did',()=>{const e=end('single thing');H(CX,300,PO.open,{kid:1,face:T>e?'laugh':'smile',dy:-Math.max(0,S(1.4,18))});rays(CX,FY-150,240,lp(240,320,E(at('single thing'),.4)),13,1,180,360,9)});
X('worth loving','heartbeat',1.2);X('single thing','celesta-sparkle',.7);
