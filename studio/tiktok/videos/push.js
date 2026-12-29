// "Why do some people push away the ones who love them most?"  Hero = girl; he = the one who loves her. The wall runs through the story.
ACC='#ff6ab0';
const H=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,...o}),M=(x,h,p,o={})=>man(x,FY,h,p,o);
const ph=.55;
const inWin=(w,f)=>{g.save();g.beginPath();g.rect(...w);g.clip();g.fillStyle=BK;g.fillRect(...w);f();g.restore()};
// 1 the push
F(0,()=>{const k=E(ph,.16),s=E(ph+.05,.6);const m=M(640+s*80,460,mx({...PO.give,a:[62,84],b:[70,90]},{...PO.pull,a:[60,40],b:[-60,-90],l:-26},k),{dir:-1,face:k>.5?'o':'smile'});
 H(360,440,mx(mx(PO.s,PO.push,k),{...PO.fold,side:1},E(ph+1.4,.4)),{face:k>.3?'angry':'flat'});if(k<.5)heart(m.a[0]-20,m.a[1]-18,1.1);else{const z=cl((T-ph)/.8);brokenHeart(600-z*85,FY-300-Math.sin(z*3.14)*150+z*z*240,1.05,14+z*16)}if(T>ph&&T<ph+.45)rays(545,FY-300,40,130,9,E(ph,.15))});
B('push away',()=>{const p=E(at('push away'),.3);for(const q of[-1,1])arrowTo(CX+q*70,860,CX+q*330,860,p,26)});
X(ph,'stomp',1);X(ph+.1,'crack',.5);
// 2 late reply, fight, leaves first
F('They reply late',()=>{const m=H(CX-60,440,{...PO.phone,b:[10,16]},{face:'flat'});phoneI(m.a[0]+16,m.a[1]-20,.75,12);bubble(690,FY-420,'you ok?',POP(at('They reply'),.2),{size:54,fill:0})});
B('They reply late',()=>{ring(CX,830,190,18);ln([[CX,830],[CX+Math.sin(T*6)*140,830-Math.cos(T*6)*140]],14);ln([[CX,830],[CX+Math.sin(T*1.2)*90,830-Math.cos(T*1.2)*90]],18)});
F('They pick a',()=>{H(350,440,{...PO.yell,l:13+S(4,3)},{face:'angry'});shout(470,FY-380,1,5,20);M(720,460,{...PO.shrug},{face:'sad'})});
B('They pick a',()=>{bolt(CX+20,820,3.1)});
F('They leave, before',()=>{const k=cl((T-at('They leave'))/2.2);doorI(770,FY,250,540,.9);const m=H(lp(330,690,k),430,walk(1.8),{face:'sad'});box(m.b[0]-44,m.b[1]-2,88,70,10);ln([[m.b[0]-16,m.b[1]],[m.b[0]-16,m.b[1]-14],[m.b[0]+16,m.b[1]-14],[m.b[0]+16,m.b[1]]],6,ACC,0);M(190,440,PO.stand,{face:'sad',look:1})});
B('They leave, before',null);
X('They reply','msg-in',.7);X('They pick','slam-hand',.7);X('They leave','steps',.8);X('can be left','door-close-soft',.8);
// 3 cold outside, alarm inside
F('From outside',()=>{H(CX,460,PO.fold,{face:'flat'})});
B('From outside',()=>{flake(CX,820,190,T*10);snow(CX,640,820,520,12)});
F('Inside, an alarm',()=>{const j=S(12,5);const m=H(CX+j,440,PO.head,{face:'o'});waves(CX,FY-400,280,3)});
B('Inside, an alarm',()=>{const j=S(9,12);pth('M-90 40 C-70 20 -76 -20 -70 -50 C-60 -110 60 -110 70 -50 C76 -20 70 20 90 40Z',CX+j,850,1.9,{fill:ACC,rot:S(9,7)});dot(CX-j*2,955,30);for(const q of[-1,1])for(let i=0;i<2;i++){g.beginPath();g.arc(CX,840,235+i*55,q<0?2.6:-.55,q<0?3.7:.55);g.lineWidth=15;g.strokeStyle=ACC;A(.4+.6*(S(3,1,-i)>0),()=>g.stroke())}});
X('looks cold','glow-hum',.4);X('an alarm','alarm-ring',.55);
// 4 once
F('Because once',()=>{const k=E(at('get close')-.2,.4);H(lp(360,470,k),430,mx(PO.s,{...PO.give,a:[62,96],b:[70,100],hd:12},k),{face:k>.6?'shut':'smile'});M(lp(760,590,k),450,mx(walk(1.4),{...PO.give,a:[64,92],b:[72,98],hd:12},k),{dir:-1,face:k>.6?'shut':'smile'})});
B('Because once',()=>heart(CX,830,3.9*(1+S(.9,.03))));
F("And that's exactly",()=>{const k=cl((T-at("And that's exactly"))/2);H(390,430,mx(PO.s,PO.slump,E(at('hurt them'),.3)),{face:'cry'});M(620+k*220,450,walk(1.6),{face:'flat'});tears(400,FY-370,40)});
B("And that's exactly",()=>{const k=E(at('who hurt'),.35);brokenHeart(CX,840,3.9,k*46)});
X('get close','heartbeat',1);X('who hurt','crack-body',.8);
// 5 the rule
F('So the mind',()=>{frame(CX-20,FY-560,400,390,12,12);ln([[CX+60,FY-165],[CX+30,FY-4]],12);ln([[CX+300,FY-165],[CX+330,FY-4]],12);brainMan(270,FY-190,1.45,'flat',{arm:[[50,20],[100+S(2,10),110]]});
 txt('RULE',CX+180,FY-500,66,{k:POP(at('a rule'),.22)});txt('1. love',CX+165,FY-385,92,{k:POP(at('comes love'),.22),rot:-2});txt('2. pain',CX+165,FY-265,92,{k:POP(at('comes pain'),.22),rot:-2})});
B('So the mind',null);
X('wrote a rule','marker-tick',.8);X('comes love','pencil',.8);X('comes pain','low-thud',1);
// 6 the scan: the same areas (Eisenberger 2003: some overlap, so "some of the same areas")
F('And that pain',()=>{const m=H(CX,460,mx(PO.stand,PO.chest,E(at('real'),.25)),{face:'cry'});rays(CX,FY-290,60,110+S(2,14),10,E(at('is real'),.3),0,360,8)});
F('In brain scans',()=>{const k=E(at('lights up'),.3),pu=.6+.4*Math.abs(S(1.6));[[290,'rejection'],[750,'physical pain']].forEach((q,i)=>{const kk=POP(i?at('physical pain')-.6:at('In brain')+.02,.3);SC(q[0],FY-370,kk,()=>{brain(q[0],FY-370,1.95);txt(q[1],q[0],FY-180,62);if(k>0)A(k,()=>{dot(q[0]+58,FY-405,40*pu+10,BK);dot(q[0]+58,FY-405,34*pu+4);ring(q[0]+58,FY-405,62*pu+10,5,BK)})})});if(T>at('same areas'))A(E(at('same areas'),.3),()=>txt('=',CX,FY-380,150,{f:'Outfit'}))});
X('is real','heartbeat',1.1);X('brain scans','laptop-close',.4);X('lights up','toggle-click',1);X('same areas','memory-chime',.5);
// 7 the wall
F('So they built',()=>{H(CX,430,PO.small,{face:'sad'});const k=cl((T-at('So they built'))/(end('Perfect')-at('So they built')-.2));wallI(230,FY,6,9,97,60,k)});
for(const p of['they built','High','Thick','Perfect'])X(p,'brick',.8);
// 8 locks one person in
F('But a wall',()=>{const k=E(at('also locks'),.5);const D=lp(0,1,k);A(1-D,()=>wallI(230,FY,6,9,97,60));A(D,()=>{wallI(130,FY,2,10,70,60);wallI(770,FY,2,10,70,60);H(CX,430,PO.curl,{face:'sad'})});for(const q of[-1,1])if(D<.4)A(1-D*2,()=>man(CX+q*380,FY,430,PO.stand,{girl:0,face:'flat',look:-q}))});
B('But a wall',()=>{const k=E(at('locks one'),.35);if(k>0){pth('M-80 0 L80 0 L80 130 L-80 130Z',CX,800,1.4,{fill:ACC});g.beginPath();g.arc(CX,800-(1-k)*50,78,Math.PI,0);g.lineWidth=30;g.strokeStyle=ACC;g.stroke();dot(CX,880,26,BK)}});
X('locks one','drawer',.9);
// 9 somebody kind
const flower=(x,y,s=1)=>{ln([[x,y],[x+6,y-70*s]],6,ACC,3);for(let i=0;i<6;i++){const a=rad(i*60+T*20);dot(x+6+Math.cos(a)*17*s,y-84*s+Math.sin(a)*17*s,12*s)}dot(x+6,y-84*s,9*s,BK)};
F('Then somebody kind',()=>{const k=cl((T-at('Then somebody'))/1.5);const m=M(lp(980,720,k),450,k<1?walk(1.6,{a:[40,100]}):{...PO.give,b:[10,8]},{dir:-1,face:'smile'});flower(m.a[0]-4,m.a[1]+8,1.15);wallI(150,FY,2,5,97,60);man(255,FY-10,420,PO.stand,{girl:1,face:'o',look:1});wallI(150,FY,3,5,97,60)});
B('Then somebody kind',()=>A(E(at('Warm'),.4),()=>sunI(760,800,120)));
F("And that's the scariest",()=>{const j=S(10,4);H(330+j,400,{...PO.pull,a:[50,130],b:[56,136],l:-14},{face:'o'});sweat(330,FY-370,44);const m=M(730,450,PO.give,{dir:-1,face:'smile'});flower(m.a[0]-4,m.a[1]+8,1.15)});
B("And that's the scariest",()=>man(730,1390,790,{...PO.give},{dir:-1,face:'none'}));
X('somebody kind','steps-small',.7);X('Warm','light-return',.5);X('scariest part','low-thud',1);
// 10 the tests
F('So they test',()=>{H(350,440,PO.hips,{face:'flat',look:1});M(730,460,PO.stand,{face:'wavy',look:-1});bubble(480,FY-465,'will you stay?',POP(at('Will you'),.22),{size:64})});
B('So they test',()=>{txt('?',CX,850,480,{f:'Outfit',rot:S(.6,5)})});
F('What if',()=>{const m=H(260,440,{...PO.yell,l:14+S(5,4)},{face:'angry'});for(let i=0;i<4;i++){const z=(T*1.3+i/4)%1;A(1-z*.6,()=>bolt(lp(400,560,z),FY-470+i*66,.62,{rot:-75}))}const p=M(860,450,{...PO.s,a:[70,110],l:-6},{dir:-1,face:'wavy'});g.save();umbrella(p.a[0]+4,p.a[1]+20,1.05,-72);g.restore()});
B('What if',()=>{cloud(330,740,1.9);if(S(1.7)>0)bolt(330,900,1.5)});
X('Will you','pop');X('What if','thunder-far',.9);
// 11 he goes, the mind whispers
F('And when that',()=>{const k=cl((T-at('gets tired'))/2);M(lp(600,860,k),440,T>at('gets tired')?{...walk(1.1),l:14,hd:22}:PO.slump,{face:'sad'});H(300,430,PO.s,{face:'sad'})});
B('And when that',null);
F('the mind whispers',()=>{H(CX+90,430,PO.sitsad,{face:'cry'});stool(CX+66,FY,150,96);H(CX+90,430,PO.sitsad,{face:'cry'});brainMan(300,FY-330,1.15,'smile',{arm:[[50,20],[90,120]]});bubble(330,FY-470,'told you',POP(at('I told'),.22),{size:66})});
X('gets tired','steps',.7);X('mind whispers','whoosh-soft',.6);X('told you','piano-low-hit',.8);
// 12 fear wrote the ending
F("But love didn't",()=>{const s=3.1*(1+Math.pow(Math.abs(S(1)),6)*.1);heart(CX,FY-330,s);rays(CX,FY-340,205,265,12,E(at("didn't fail"),.3),0,360,9)});
F('Fear wrote',()=>{const x=CX,y=FY-210;pth('M0 -120 C-60 -160 -180 -160 -250 -130 L-250 120 C-180 90 -60 90 0 130 C60 90 180 90 250 120 L250 -130 C180 -160 60 -160 0 -120Z',x,y,1.15,{fill:ACC,out:5});ln([[x,y-138],[x,y+146]],7,BK,0);for(let i=0;i<5;i++)ln([[x-240,y-86+i*42],[x-60,y-96+i*42]],8,BK,0);const k=E(at('the ending'),.5);if(k>0)txt('the end',x+136,y-20,70,{c:BK,k:1,rot:-6});const p=lp(0,1,k);g.save();g.translate(x+90+p*150,y-10+S(5,8));g.rotate(rad(28));box(-9,-190,18,150,4);pth('M-9 -40 L9 -40 L0 -8Z',0,0,1,{fill:ACC,out:4});g.restore()});
B('Fear wrote',()=>{man(CX,1390,800,{...PO.stand,a:[-30,-10],b:[34,12]},{face:'none'})});
X("didn't fail",'heartbeat',1.2);X('the ending','pen-write',1);
// 13 the window
const WIN=[425,FY-420,194,120];
F("You don't have",()=>{wallI(230,FY,6,9,97,60);cross(CX,FY-270,0,0)});
B("You don't have",null);
F('Just open one',()=>{const k=E(at('small window')-.1,.4);wallI(230,FY,6,9,97,60);if(k>0)inWin(WIN,()=>H(CX,430,{...PO.stand},{face:'smile'}));if(k>0){frame(WIN[0],WIN[1],WIN[2],WIN[3],4,9,ACC,null);for(const q of[-1,1])pth('M0 0 L0 118 L-52 100 L-52 18Z',q<0?WIN[0]:WIN[0]+WIN[2],WIN[1],1,{fill:BK,line:ACC,w:7});if(k<1)A(1-k,()=>box(WIN[0],WIN[1],WIN[2],WIN[3],2,ACC,0));rays(CX+2,FY-360,0,0,1,0)}});
B('Just open one',()=>{const k=E(at('small window'),.4);if(k>0)rays(CX,1080,410,470,14,k,190,350,18)});
X("You don't have",'brick',.6);X('small window','light-return',.9);
B('The right person',null);
// 14 knock, wait
const SW=[680,FY-420,180,120],side=(f)=>{wallI(590,FY,4,9,90,60);inWin(SW,()=>H(770,430,PO.stand,{face:f,look:-1}))};
F("The right person",()=>{const kn=at("They'll knock"),k=T>kn-.1&&T<kn+.7;side(T>kn+.3?'smile':'flat');frame(680,FY-420,180,120,4,8,ACC,null);M(420,450,k?{...PO.s,a:[72,96+Math.max(0,S(3.4))*22],b:[8,12]}:PO.s,{face:'smile'});if(k)rays(585,FY-300,10,56,5,.5+.5*Math.abs(S(3.4)),120,240)});
F("And they'll wait",()=>{const u=E(end("they'll wait")+.1,.6);side('smile');frame(680,FY-420,180,120,4,8,ACC,null);const m=M(470,440,{...PO.curl,l:-6,hd:4},{dir:-1,face:u>.4?'smile':'flat'});if(u>0)heart(lp(720,560,u),FY-390-Math.sin(u*3.14)*90-u*40,.95*u+.1)});
B("And they'll wait",()=>{moon(300,730,64);star(420,680,14);star(200,850,12);star(560,760,12)});
for(let i=0;i<3;i++)X(at("They'll knock")+i*.2,'knock-soft',1);X(end("they'll wait")+.1,'celesta-sparkle',.7);
