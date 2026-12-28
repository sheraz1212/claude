// "Why do some people laugh at the worst possible moment?"  Hero = the man; laughs at the wrong times.
ACC='#19d3e6';
const H=(x,h,p,o={})=>man(x,FY,h,p,o);const LA=(f=1)=>({...PO.mouth,l:S(3,3*f),hd:S(3,5*f)});
const box0=(x,y)=>{pth('M-190 -40 L-150 -78 L150 -78 L190 -40 L150 0 L-150 0Z',x,y,1,{fill:ACC,out:5});pth('M0 -64 L0 -14 M-18 -48 L18 -48',x,y,1,{line:BK,w:9})};
// 1 funeral, everyone in black and one laugh
F(0,()=>{const L=T>.35;man(200,FY,420,{...PO.slump,hd:22},{face:T>1.1?'o':'sad',girl:1,dir:1});man(340,FY,440,{...PO.slump,hd:T>1.1?0:22},{face:T>1.1?'o':'sad'});
 const m=H(CX+10,450,L?LA():{...PO.small},{face:L?'laugh':'sad'});if(L)haha(m.head[0],m.head[1]-60,cl((T-.35)*4));man(710,FY,440,{...PO.slump,hd:T>1.1?0:22},{dir:-1,face:T>1.1?'o':'sad'});man(850,FY,420,{...PO.slump,hd:22},{dir:-1,girl:1,face:T>1.1?'o':'sad'})});
B(0,()=>{for(const x of[210,830])grave(x,1200,1.3);grave(CX,1180,2.5)});
X(.35,'laugh-soft',1);X('worst possible','low-thud',.8);
// 2 three wrong places
F('At a funeral',()=>{grave(720,FY,1.5);man(250,FY,430,PO.slump,{girl:1,face:'cry'});const m=H(460,440,LA(),{face:'laugh'});haha(m.head[0],m.head[1]-50,1,3)});
B('At a funeral',()=>{for(let i=0;i<16;i++){const k=(T*1.7+i*.317)%1,x=120+i*56;ln([[x-k*60,620+k*600],[x-k*60-12,620+k*600+60]],6)}});
F('In a fight',()=>{const p=S(2.2);man(250,FY,450,{...PO.yell,b:[88,92+p*20],a:[p>0?86:20,p>0?88:110],l:8+p*8},{face:'angry'});man(800,FY,450,{...PO.yell,b:[88,92-p*20],a:[p<0?86:20,p<0?88:110],l:8-p*8},{dir:-1,face:'angry'});const m=H(CX,430,LA(),{face:'laugh'});haha(m.head[0],m.head[1]-50,1,3)});
B('In a fight',()=>{bolt(CX-190,830,2.6,{rot:12});bolt(CX+200,830,2.6,{rot:-8});});
F("While they're being",()=>{const m=H(360,400,{...LA(),l:-6+S(3,2)},{face:'laugh'});haha(m.head[0]-20,m.head[1]-40,1,3);man(720,FY,480,{...PO.yell,l:16+S(4,3)},{dir:-1,face:'angry'});shout(590,FY-420,-1,5,20)});
B("While they're being",()=>man(700,1390,780,{...PO.yell,l:12+S(4,2)},{dir:-1,face:'angry'}));
X('At a funeral','thunder-far',.5);X('In a fight','stomp',.8);X("While they're being",'slam-hand',.7);
// 3 everyone stares / the opposite inside
F('Everyone stares',()=>{H(CX,420,mx(LA(),PO.small,E(at('stares')+.1,.3)),{face:T>at('stares')+.2?'wavy':'laugh'})});
B('Everyone stares',()=>{[[250,720],[CX,650],[800,720],[220,900],[820,900]].forEach((q,i)=>{const k=POP(at('Everyone')+i*.1,.25);SC(q[0],q[1],k,()=>bigEye(q[0],q[1],1.15,(CX-q[0])/420,(T*.4+i*.2)%1>.95?.1:1))})});
F('how heartless',()=>{const m=H(CX,440,PO.stand,{face:'flat'});SC(CX,FY-270,POP(at('heartless'),.2),()=>{pth(HEART,CX,FY-268,1.05,{fill:BK});pth('M0 -30 L-10 -14 L8 -4 L-6 12 L0 34',CX,FY-268,1.05,{line:ACC,w:5})});man(240,FY,430,PO.point,{face:'angry'});man(800,FY,430,PO.point,{dir:-1,girl:1,face:'angry'})});
F('But inside',()=>{const m=H(CX,430,PO.chest,{face:'cry'});tears(...m.head,46)});
B('But inside',()=>{const b=1+Math.pow(Math.abs(S(1.1)),6)*.12;heart(CX,840,4.3*b*Math.max(.3,POP(at('But inside'),.4)));waves(CX,700,240,3)});
X('Everyone stares','whoosh-soft',.8);X('But inside','heartbeat',1.2);X(at('But inside')+1.1,'heartbeat',1.2);
// 4 too much, nowhere to put it
F("They're feeling",()=>{const k=E(at('too much')-.2,.5);const m=H(CX+S(9,3*k),430,mx(PO.stand,PO.head,k),{face:'wavy'});for(let i=0;i<Math.floor(k*6);i++){const a=T*1.2+i*1.047;scrib(CX+Math.cos(a)*200,FY-330+Math.sin(a)*130,38,1,5)}});
F('and the body has',()=>{const k=E(at('nowhere'),.8),w=lp(420,185,k);H(CX,430,mx(PO.stand,{...PO.stand,a:[-60,-170],b:[60,170]},k),{face:k>.6?'wavy':'sad'});for(const q of[-1,1]){box(q<0?CX-w-46:CX+w,FY-560,46,556,6);for(let i=0;i<4;i++)arrowTo(CX+q*(w+170),FY-480+i*130,CX+q*(w+70),FY-480+i*130,1,9)}});
X('nowhere','bar-slide',.7);
// 5 kettle
const kettle=(x,y,s,sh)=>{g.save();g.translate(x+sh,y);g.scale(s,s);pth('M-84 0 C-104 -60 -78 -120 -46 -132 L46 -132 C78 -120 104 -60 84 0Z M-78 -88 L-134 -132 L-112 -146 L-58 -112Z',0,0,1,{fill:ACC,out:5});ring(0,-150,0,1);g.beginPath();g.arc(0,-128,72,Math.PI*1.08,Math.PI*1.92);g.lineWidth=13;g.strokeStyle=ACC;g.stroke();box(-20,-146,40,14,6);dot(0,-154,9);g.restore()};
F('Think of a kettle',()=>{const k=cl((T-at('Think of'))/(at('something has')-at('Think of'))),b=E(at('something has'),.2);kettle(CX+20,FY-70,1.9,S(13,2+k*9));for(const q of[-90,0,90])flame(CX+20+q,FY-2,.62+.3*k);
 const n=b?12:Math.floor(k*4);for(let i=0;i<n;i++){const z=(T*(1.1+b)+i*.137)%1;A((1-z)*.95,()=>ring(CX-225-z*(90+b*40),FY-340-z*(110+b*110)+S(1,16,i),16+z*(30+b*34),8))}});
B('Think of a kettle',()=>{const k=cl((T-at('The pressure'))/(at('something has')-at('The pressure'))),y=820;g.beginPath();g.arc(CX+190,y,190,Math.PI*.85,Math.PI*2.15);g.lineWidth=24;g.strokeStyle=ACC;g.stroke();const a=lp(Math.PI*.9,Math.PI*2.1,k)+S(8,.03*k);ln([[CX+190,y],[CX+190+Math.cos(a)*140,y+Math.sin(a)*140]],16);dot(CX+190,y,24)});
X('kettle','fuse-light',.5);X('The pressure','fuse-hiss',.45);X('something has','fizz-out',1);
// 6 laughter
F('For some people',()=>{const t0=at('laughter');const L=T>t0;const m=H(CX,460,L?LA(1.6):mx(PO.stand,PO.fold,E(at('For some'),.4)),{face:L?'laugh':'wavy'});if(L){haha(m.head[0],m.head[1]-50,1.2,6);}for(const q of[-1,1])for(let i=0;i<4;i++){const z=(T*1.6+i*.25)%1;A((1-z)*(L?1:.45),()=>ring(m.head[0]+q*(62+z*120),m.head[1]-z*50,9+z*24,7))}});
B('For some people',null);X('something is laughter','whoosh-soft',.6);X('laughter','laugh-soft',1.1);
// 7 the experiment (Milgram 1963: volunteers believed the shocks were real; 14 of 40 had fits of nervous laughter)
F('In a famous',()=>{const k=at('electric');box(560,FY-190,300,186,8);for(let i=0;i<6;i++){dot(592+i*47,FY-150,11,BK);ln([[592+i*47,FY-100],[592+i*47,FY-100+(i<3?-24:24)]],10,BK,0)}chair(330,FY,430);const p=E(k-.25,.2);const m=H(340,430,{...PO.sit,a:[lp(40,66,p),88],b:[44,86]},{face:'wavy'});if(T>k)rays(560,FY-240,14,60,5,E(k,.2),180,330)});
B('In a famous',()=>{const z=T>at('electric')?S(16,7):0;chair(792,1110,480,-1);man(800+z,1110,480,{...PO.sit,a:[20,60]},{dir:-1,face:T>at('electric')?'o':'flat'});if(T>at('electric')&&S(4)>-.4){bolt(600,760,1.7,{rot:20});bolt(930,740,1.7,{rot:-20})}});
TOP('nineteen sixties','people believed',()=>txt('1960s',CX-150,FY-600,130,{k:POP(at('nineteen'),.25),rot:-5}));
X('nineteen sixties','marker-tick',.8);X('electric shocks','laser',.35);
F('They were sweating',()=>{const sh=T>at('Shaking')?S(12,7):0;const m=H(CX+sh,470,T>at('Shaking')?PO.chest:PO.stand,{face:'wavy'});sweat(...m.head,46);sweat(m.head[0],m.head[1]+30,60);if(sh)waves(CX,FY-420,300,3)});
B('They were sweating',null);
F('And more than a third',()=>{const n0=at('more than');for(let i=0;i<40;i++){const x=CX-315+(i%8)*90,y=FY-560+Math.floor(i/8)*118,on=[1,4,6,9,11,15,18,20,23,26,28,31,34,37].indexOf(i),k=on>=0&&T>n0+.25+on*.085;const j=k?S(3,5,i):0;A(k?1:.32,()=>{dot(x,y+j,28);box(x-27,y+34+j,54,38,14,ACC,0);SC(x,y+j,3.2,()=>face(x,y+j,1,k?'laugh':'flat',1,0,0))})}});
for(let i=0;i<14;i+=2)X(at('more than')+.25+i*.085,'vol-tick',.7);X('started laughing','laugh-crowd',.4);
// 8 not funny, unbearable
F('Not because it was',()=>{const m=H(CX,440,PO.shrug,{face:'flat'});SC(CX,FY-545,1,()=>{dot(CX,FY-545,66);SC(CX,FY-545,7,()=>face(CX,FY-545,1,'laugh',1,0,0))});cross(CX,FY-545,84,E(at('funny'),.25),22)});
F(at('it was unbearable')-.25,()=>{const k=E(at('it was unbearable')-.25,.4),j=S(9,4);const m=H(CX+j,390,{...PO.lift,t:[-34,10],u:[34,-10],hd:14,l:0},{face:'cry'});const y=Math.min(m.a[1],m.b[1])-4;pth('M-190 0 L-215 -90 L-120 -200 L40 -225 L190 -150 L220 -50 L170 0Z',CX+j,y-(1-k)*70,1.05,{fill:ACC,out:6});pth('M-60 -200 L-30 -130 L-70 -80 M100 -180 L80 -110',CX+j,y-(1-k)*70,1.05,{line:BK,w:7});sweat(...m.head,46)});
X('funny','marker-tick',.8);X(at('it was unbearable')-.2,'boom-small',1);
// 9 emergency brake
F('Nervous laughter can',()=>{const k=E(at('emergency')-.05,.35);const px=600,a=lp(28,-34,k);ln([[px,FY-20],[px+Math.sin(rad(a))*250,FY-20-Math.cos(rad(a))*250]],20);dot(px+Math.sin(rad(a))*255,FY-20-Math.cos(rad(a))*255,28);box(px-80,FY-34,160,30,8);H(lp(470,330,k),440,mx({...PO.push,a:[74,70],b:[80,74]},{...PO.pull,a:[66,70],b:[72,76],l:-14},k),{face:k>.4?'laugh':'wavy'});if(k>.6)rays(px,FY-30,96,150,6,1,190,350,8)});
B('Nervous laughter can',()=>{const s=E(at('emergency'),1);SC(CX+60,810,1+S(1.6*(1-s*.7),.03),()=>brain(CX+60,810,2.8));});
F('when a feeling gets',()=>{const k=E(at('feeling gets'),1);const m=H(400,430,{...PO.s,b:[130,150],a:[120,146],hd:-14,over:1},{face:'o'});const s=lp(1,4.1,k),bx=640,by=FY-430-k*30;ln([[m.b[0],m.b[1]],[bx,by+34*s]],5);heart(bx,by,s*(1+S(2,.03)))});
B('when a feeling gets',null);
X('emergency brake','bar-slip',.9);X('feeling gets','cymbal-swell',.4);
// 10 bad news / not cold / barely holding on
F('So the one who',()=>{const L=T>at('laughs at');const m=H(430,450,L?{...PO.phone,hd:12+S(3,4)}:PO.phone,{face:L?'laugh':'flat'});phoneI(m.a[0]+18,m.a[1]-20,.8,12);bubble(740,FY-400,'bad news',POP(at('bad'),.2),{size:58,fill:0});if(L)haha(m.head[0],m.head[1]-50,1,3)});
F("isn't always cold",()=>{H(CX,440,PO.stand,{face:'flat'});cross(CX,FY-560,100,E(at('cold.')+.1,.25),22)});
B("isn't always cold",()=>{const r=170;flake(CX,790,r,T*12);snow(CX,640,800,520,10)});
B("Sometimes, they're the",null);
F("Sometimes, they're the",()=>{const s=S(.9,5),sl=E(at('holding'),.25)*22;box(CX-60,FY-560,440,40,8);g.save();g.translate(CX,FY-556);g.rotate(rad(s));g.translate(-CX,-(FY-556));const m=man(CX,FY-556+455+sl,430,{...PO.hang,t:[-10+s*2,-20],u:[12+s*2,0],hip:46},{face:'cry'});tears(...m.head,42);g.restore();for(let i=0;i<4;i++){const z=(T*.9+i*.25)%1;A(1-z,()=>dot(CX-30+i*46,FY-510+z*300,6))}});
X('bad news','msg-in',.7);X('barely holding','thread-creak',.9);
// 11 alone at night
F('And later',()=>{const m=H(380,440,PO.sitsad,{face:'sad'});box(250,FY-104,250,26,8);box(262,FY-80,14,78,3);box(474,FY-80,14,78,3);const k=POP(at('Why did I'),.25);bubble(560,FY-350,'why did I laugh?',k,{size:66,fill:0})});
B('And later',()=>{frame(600,640,260,300,8,12);ln([[730,640],[730,940]],8);moon(790,730,40);star(670,740,16);star(690,850,11);star(790,870,13)});
X('And later','crickets',.4);X('Why did I','piano-low-hit',.5);
// 12 not cruel, not broken
F("You're not cruel",()=>{const k=E(at("cruel")-.1,.3);H(lp(400,470,k),430,mx(PO.slump,{...PO.give,a:[60,96],b:[70,100],hd:16},k),{face:k>.6?'shut':'sad'});man(lp(860,590,k),FY,440,mx(walk(1.8),{...PO.give,a:[66,92],b:[74,98],hd:14},k),{dir:-1,girl:1,face:'shut'})});
B("You're not cruel",()=>{const k=E(at('not broken'),.5);for(const q of[-1,1]){g.save();g.beginPath();g.rect(q<0?0:CX,500,q<0?CX:600,900);const off=(1-k)*46;g.translate(q*off,0);g.rotate(0);g.clip();heart(CX,830,3.8);g.restore()}if(k>.9){rays(CX,810,250,310,5,1,-45,30,14);rays(CX,810,250,310,5,1,150,225,14)}});
X('cruel','cloth-rustle',.6);X('not broken','glow-hum',.5);
// 13 the heart screams, the mouth laughs
F('Your heart was',()=>{const m=H(CX,440,{...PO.stand,hd:S(2.4,3)},{face:'laugh'});tears(...m.head,46)});
B('Your heart was',()=>{const j=S(14,7);heart(CX+j,860,4.6);SC(CX+j,830,13,()=>{g.fillStyle=ACC;face(CX+j,830,1,'angry',1,0,0)});{rays(CX,850,300,370,6,1,-50,50,12);rays(CX,850,300,370,6,1,130,230,12)}});
F('It just came',()=>{const k=at('came out wrong');const cry=T>end('out wrong')+.1;const m=H(CX,450,mx(mx(PO.stand,LA(),cry?0:1),PO.chest,E(end('out wrong')+.1,.3)),{face:cry?'cry':'laugh'});if(!cry)haha(m.head[0],m.head[1]-50,.9,4);tears(...m.head,46)});
B('It just came',()=>{const b=1+Math.pow(Math.abs(S(.9)),6)*.1;heart(CX,860,4.3*b)});
X('Your heart was','heartbeat',1.1);X('screaming','boom-small',.7);X('It just came','laugh-soft',.8);X(end('out wrong')+.1,'piano-tear-note',.9);
