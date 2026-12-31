// "Why do some people carry everything alone, and never ask for help?"  Hero = girl. The roof she holds comes back at the end.
ACC='#ff8a3c';
const H=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,...o}),M=(x,h,p,o={})=>man(x,FY,h,p,o);
const pile=(m,N,t0,st=.3)=>{const y0=Math.min(m.a[1],m.b[1])-8;N.forEach((s,i)=>{const y=y0-i*60,j=S(1.5+i*.1,3+i,i);SC(CX+j,y-28,POP(t0+i*st,.2),()=>{box(CX-165+j,y-56,330,52,10,ACC,4);txt(s,CX+j,y-28,46,{c:BK})})})};
B(0,null);
// 1 the load
F(0,()=>{const m=H(CX,340,{...PO.lift,t:[-30,8],u:[30,-8],hd:10+S(2,3)},{face:'wavy'});pile(m,['work','family','bills','their problems','everything'],-.1,.42);sweat(...m.head,40)});
F('and never ask',()=>{const m=H(CX,460,PO.stand,{face:'flat'});const k=at('ask for help');bubble(CX+20,FY-500,'help?',POP(at('and never ask')+.1,.22),{size:96,fill:0});cross(CX+20,FY-590,96,E(k+.15,.28),24)});
for(let i=0;i<5;i++)X(.02+i*.42,'box-thud',.8);X(at('ask for help')+.2,'marker-tick',1);
// 2 every call, every problem
F('They answer every',()=>{const m=H(CX,440,{...PO.phone,b:[60,112]},{face:'flat'});phoneI(m.a[0]+16,m.a[1]-20,.75,12);[[230,-360],[800,-380],[270,-590],[760,-600]].forEach((q,i)=>SC(q[0],FY+q[1],POP(at('answer every')+i*.15,.2),()=>{const r=S(11,8,i);phoneI(q[0]+r,FY+q[1],1.15,r);shout(q[0],FY+q[1],1,3,42);shout(q[0],FY+q[1],-1,3,42)}))});
F('They fix every',()=>{const a=T*60;gear(680,FY-330,130,a);gear(505,FY-520,72,-a*1.8+20);const m=H(330,440,{...PO.push,l:12,a:[80,96+S(2,10)],b:[84,90]},{face:'flat'});wrench(m.a[0]+26,m.a[1]-10,.85,70+S(2,16))});
F('They say',()=>{H(CX,460,PO.stand,{face:'smile'});bubble(CX+10,FY-500,"don't worry about me",POP(at("don't worry"),.22),{size:64})});
X('answer every','phone-ring',.5);X('They fix','clock-spin',.5);X("don't worry",'pop');
// 3 believed
F('And everybody',()=>{const k=at('believes them');[200,420,640,860].forEach((x,i)=>man(x,FY,440+i%2*16,{...PO.stand,hd:Math.max(0,S(1.4,14,i*.4))},{girl:i%2,face:'smile'}))});
F("That's the sad",()=>{H(300,430,PO.slump,{face:'sad'});for(let i=0;i<2;i++)man(600+i*165+(T-at("That's the sad"))*46,FY,430,walk(1.5,{hd:0}),{girl:i%2,face:'flat'})});
F('Nobody asks',()=>{H(CX,440,PO.small,{face:'wavy'});const k=at('are you');A(.45+.3*Math.abs(S(.7)),()=>bubble(CX,FY-480,T>k?'are you okay?':'               ',POP(at('strong one'),.25),{size:72,fill:0}))});
B('Nobody asks',()=>{for(const q of[-1,1])man(CX+q*330,1390,640,PO.stand,{girl:q>0,face:'none'})});
X('sad part','piano-tear-note',.7);X('are you','whoosh-soft',.6);
// 4 not pride, memory
F("It's not pride",()=>{const k=E(at('not pride'),.35);H(CX,440,PO.hips,{face:'flat'});pth('M-70 40 L-86 -44 L-36 -4 L0 -66 L36 -4 L86 -44 L70 40Z',CX,FY-530,1,{fill:ACC,out:4});cross(CX,FY-535,100,k,24)});
B("It's not pride",null);
F("Often, it's",()=>{brain(CX,FY-340,3.5);SC(CX,FY-335,POP(at('memory')-.1,.3),()=>{box(CX-88,FY-440,176,200,14,BK,0);man(CX,FY-262,140,PO.stand,{girl:1,kid:1,face:'sad'})})});
X('not pride','marker-tick',.8);X("it's memory",'memory-chime',.7);
// 5 small, asked, nobody
F('Once, they were',()=>{const k=E(at('they did ask')-.1,.35);H(CX,290,mx(PO.stand,PO.up,k),{kid:1,face:k>.5?'o':'flat'});if(k>.6)shout(CX,FY-300,1,3,60),shout(CX,FY-300,-1,3,60)});
B('Once, they were',()=>house(CX,1330,2.5));
F('And nobody came',()=>{const k=E(at('nobody came'),.6);box(620,FY-520,220,516,8,ACC,0);box(634,FY-506,192,502,4,BK,0);H(lp(360,360,k),280,{...PO.s,hd:lp(-6,26,k)},{kid:1,face:'cry'});g.beginPath();g.moveTo(634,FY-4);g.lineTo(826,FY-4);g.lineTo(640,FY+0);g.closePath();tears(370,FY-230,30)});
B('And nobody came',()=>{ring(330,760,120,14);const a=T*1.2;ln([[330,760],[330,690]],12);ln([[330,760],[330+Math.sin(a)*88,760-Math.cos(a)*88]],9)});
X('they did ask','inhale',.5);X('nobody came','door-close-soft',.8);X(at('nobody came')+.5,'clock-tick',.8);X(at('nobody came')+1,'clock-tick',.7);
// 6 own rescue
F('So they learned',()=>{const k=E(at('own rescue')-.1,.35),w=S(1.4,10);if(k>0)SC(CX,FY-210,k,()=>pth(`M-30 -10 C-90 20 ${-190+w} 60 ${-230+w} 170 C-150 150 -90 170 -20 150Z`,CX,FY-210,1,{fill:ACC,out:5}));H(CX,330,PO.hips,{kid:1,face:'flat'})});
B('So they learned',null);
F('Tie your own',()=>{const m=H(CX-60,320,{...PO.crouch,a:[50+S(2.4,8),60],b:[60-S(2.4,8),70],hd:20},{kid:1,face:'flat'});for(const q of[-1,1])ln([[m.a[0]+10,FY-34],[m.a[0]+10+q*34,FY-64],[m.a[0]+10+q*40,FY-30],[m.a[0]+10,FY-34]],6)});
F('Dry your own',()=>{const m=H(CX,330,{...PO.mouth,a:[-26,158+S(2.4,7)]},{kid:1,face:'cry'});tears(...m.head,36)});
X('own rescue','cloth-rustle',.8);X('own shoes','zipper',.4);X('own face','sniffle',.7);
// 7 hyper independence
F('Some call it',()=>{H(CX,430,PO.fold,{face:'flat'})});
TOP('hyper independence','It looks',()=>{const k=POP(at('hyper'),.22);txt('HYPER',CX,FY-655,130,{k,rot:-3,o:9});txt('INDEPENDENCE',CX+6,FY-550,118,{k:POP(at('independence'),.22),rot:-3,o:9})});
F('It looks like',()=>{H(CX,460,{...PO.stand,a:[-88,-172+S(1.6,6)],b:[88,172-S(1.6,6)]},{face:'smile'});rays(CX,FY-270,270,330,12,E(at('power'),.25),180,360,9)});
B('It looks like',()=>man(CX,1390,800,{...PO.stand,a:[-88,-172],b:[88,172]},{girl:1,face:'none'}));
F('It feels like',()=>{const j=S(10,3);const m=H(CX+j,430,{...PO.lift,t:[-30,10],u:[30,-10],hd:14},{face:'cry'});roofI(CX+j*.5,Math.min(m.a[1],m.b[1])-42+S(2,3));sweat(...m.head,42);for(let i=0;i<4;i++){const z=(T*.9+i*.27)%1;A(1-z,()=>box(300+i*150,FY-430+z*z*400,14,14,3))}});
B('It feels like',null);
X('hyper independence','boom-small',.8);X('looks like power','win-chime',.4);X('holding up','brick',.8);X('up a roof','low-thud',.9);
// 8 ten bags
F("They'll carry",()=>{const w=walk(1.1,{l:8,hd:12});const m=H(CX,440,{...w,a:[-22,-14],b:[26,30]},{face:'wavy'});for(const q of[-1,1]){const z=q<0?m.a:m.b;for(let i=0;i<5;i++){const x=z[0]+q*(i%3-0)*40,y=z[1]+(i>2?74:0);box(x-32,y+10,64,62,8,ACC,4);ln([[x-14,y+10],[z[0],z[1]],[x+14,y+10]],4,ACC,0)}}sweat(...m.head,42)});
F('before they ask',()=>{const k=E(at('one hand')-.2,.3);const m=M(760,460,{...PO.give},{dir:-1,face:'smile'});const h=H(320,440,{...PO.s,a:[-10,-4],b:[-6,0]},{dir:k>.5?-1:1,face:k>.5?'shut':'flat'});for(const q of[-1,1])bag([h.hip[0]+q*62,FY-190],1);if(k>.5)bubble(330,FY-460,"I'm good",POP(at('one hand'),.2),{size:58})});
X('ten bags','paper-crinkle',.8);X('one hand','pop');
// 9 the guess
F('But in experiments',()=>{const m=man(330,FY,460,{...PO.s,a:[56,120],b:[40,70]},{face:'flat'});for(const q of[-11,13])ring(m.head[0]+q,m.head[1]-5,10,4,BK);sheetI(m.b[0]-4,m.b[1]-76,92,120);const k=at('needed help');H(730,420,mx(PO.small,PO.think,E(k,.3)),{face:'wavy',look:-1});txt('?',850,FY-470,130,{f:'Outfit',k:POP(at('guessed wrong')-.1,.25)})});
F('They expected a',()=>{H(CX,400,PO.head,{face:'wavy'});[[270,-430,78],[780,-440,86],[400,-535,84],[680,-550,70]].forEach((q,i)=>bubble(q[0],FY+q[1],'no',POP(at('expected a')+i*.16,.18),{size:q[2],fill:i%2}))});
X('guessed wrong','atm-deny',.5);for(let i=0;i<4;i++)X(at('expected a')+i*.16,'pop',.8);
// 10 strangers say yes
F('Strangers said yes',()=>{H(CX,410,PO.stand,{face:'o'});[[210,1],[830,-1]].forEach((q,i)=>man(q[0],FY,440,{...PO.give},{dir:q[1],girl:i,face:'smile'}));const t=at('said yes');[[250,-470,100],[790,-480,100],[CX,-500,104]].forEach((q,i)=>bubble(q[0],FY+q[1],'yes!',POP(t+i*.2,.2),{size:q[2]}))});
F('far more often',()=>{[[270,'guess',150],[600,'real',460]].forEach((q,i)=>{const k=E(at('far more')+i*.35,.5);box(q[0]-20,FY-6-q[2]*k,180,q[2]*k,8);txt(q[1],q[0]+70,FY-q[2]*k-50,64,{k:k>.05?1:0})})});
for(let i=0;i<3;i++)X(at('said yes')+i*.2,'pop',.9);X('far more','bar-slide-up',.8);
// 11 help was there
F('So the help',()=>{const t=at('So the help');[180,330,710,860].forEach((x,i)=>{const d=x<CX?1:-1;A(E(t+i*.14,.3),()=>man(x,FY,430+i%2*18,PO.give,{dir:d,girl:i%2,face:'smile'}))});H(CX,420,PO.stand,{face:'o',look:S(.7,1.2)})});
F('It was waiting',()=>{const k=at('one small');H(330,440,mx(PO.small,{...PO.give,side:1},E(k,.35)),{face:T>k?'flat':'wavy'});M(740,460,mx(PO.stand,{...PO.give,side:1},E(k+.4,.3)),{dir:-1,face:'smile'});bubble(400,FY-470,'can you help me?',POP(k,.25),{size:62})});
X('was always there','light-return',.6);X('one small','pop');
// 12 show up with food
F('And if you know',()=>{doorI(730,FY,240,540,0);const k=Math.max(0,S(3.2));M(440,450,{...PO.s,a:[74,96+k*20],b:[8,12]},{face:'flat'});rays(590,FY-300,14,60,5,.5+.5*k,120,240);bubble(330,FY-470,"I'm fine",POP(at("they're fine")-.1,.2),{size:58,fill:0})});
F('Show up with',()=>{const k=E(at('with food'),.35);const m=M(370,450,{...PO.give,a:[50,86],b:[58,92]},{face:'smile'});pot(m.a[0]+36,m.a[1]+10,1.05);H(730,430,mx(PO.stand,{...PO.chest},k),{face:k>.5?'smile':'o',look:-1})});
B('Show up with',()=>heart(CX,780,3.2*POP(at('with food'),.35)));
for(let i=0;i<3;i++)X(at('And if you know')+.3+i*.31,'knock-soft',.9);X('Show up','door-open',.6);X('with food','sizzle-pan',.5);
// 13 the roof, together
F('Because even',()=>{const m=H(CX,420,{...PO.lift,t:[-30,10],u:[30,-10],hd:14},{face:'sad'});roofI(CX,Math.min(m.a[1],m.b[1])-42+S(2,2))});
B('Because even',null);
F('needs somewhere',()=>{const e=E(at('needs somewhere')+.1,.5);let y=0;[[235,0],[805,1]].forEach((q,i)=>{const m=man(q[0],FY,440,PO.lift,{girl:q[1],face:'smile'});y=Math.min(m.a[1],m.b[1])});roofI(CX,y-42,1.26);A(e,()=>{box(370,FY-60,300,30,8);box(370,FY-30,16,28,3);box(654,FY-30,16,28,3);man(400,FY-78,250,{...PO.lie,side:.6},{girl:1,rot:90,face:'sleep'});zz(660,FY-130)})});
B('needs somewhere',()=>{for(const q of[[200,640],[860,660],[520,600]])star(q[0],q[1],15)});
X('holds the roof','brick',.7);X('needs somewhere','light-return',.7);X('to sleep','breath-sleep',.6);
