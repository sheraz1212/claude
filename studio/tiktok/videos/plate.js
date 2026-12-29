// "Why do some people explode over one dirty plate?"  Hero = man; partner = girl. The glass fills through the first half.
ACC='#3fe07a';
const H=(x,h,p,o={})=>man(x,FY,h,p,o),W=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,...o});
const boom=.45;
// 1 the explosion, at once
F(0,()=>{const k=T>boom;const j=k?S(13,6):0;box(560,FY-190,230,16,6);box(584,FY-176,14,174,3);box(752,FY-176,14,174,3);plateI(675,FY-238-(k?Math.abs(S(3,14)):0),46);
 const m=H(350+j,460,k?{...PO.yell,l:14+S(4,4)}:{...PO.s,l:8,hd:12},{face:k?'angry':'flat'});if(k){for(const q of[-34,0,34])flame(m.head[0]+q,m.head[1]-26-(q?0:12),.55+.35*E(boom,.3));shout(470,FY-400,1,5,20)}else for(const q of[-1,1])txt('.',0,0,1);
 if(T>at('dirty plate'))rays(675,FY-238,64,96,9,E(at('dirty plate'),.2))});
B(0,()=>{if(T>boom){const s=POP(boom,.35);rays(CX,980,240,240+90*s,16,1,T*10,T*10+360,16)}});
X(boom,'boom-small',1);X(at('dirty plate'),'plate-set',.9);
B('A sock on',null);
// 2 three tiny things
const sock=(x,y,s,r=0)=>pth('M-30 -90 L26 -90 L28 -22 C52 -14 74 0 70 20 C68 34 40 34 4 30 C-24 26 -34 10 -32 -14Z M-31 -68 L27 -68',x,y,s,{fill:ACC,out:5,rot:r});
F('A sock on',()=>{sock(660,FY-34,1.15,-4);H(380,450,{...PO.s,hd:24,l:6},{face:'angry'});rays(660,FY-90,70,104,7,E(at('sock'),.2),190,350)});
F('A slow website',()=>{chair(380,FY,430);table(620,FY,230,170);const m=H(390,430,{...PO.sit,a:[44,92],b:[50,96]},{face:'angry'});pth('M-70 0 L70 0 L62 10 L-62 10Z M-54 -4 L-40 -92 L74 -92 L60 -4Z',630,FY-180,1.05,{fill:ACC,out:4});sweat(...m.head,40)});
B('A slow website',()=>{const n=10,a0=Math.floor(T*10);for(let i=0;i<n;i++){const a=rad(i*36);A(.25+.75*(((i-a0)%n+n)%n)/n,()=>dot(700+Math.cos(a)*130,800+Math.sin(a)*130,20))}});
F('Someone chewing',()=>{table(CX,FY,200,175);chair(270,FY,430);chair(770,FY,430,-1);H(280,430,{...PO.sit,a:[30,140],b:[36,146],over:1},{face:'angry'});const c=Math.abs(S(2.6));const m=H(760,430,{...PO.sit,b:[40,150],over:1},{dir:-1,face:c>.5?'o':'flat'});for(let i=0;i<4;i++){const z=(T*1.3+i/4)%1;A(Math.sin(z*3.14),()=>txt('crunch',m.head[0]-70-z*150,m.head[1]-30-z*190,46,{rot:-8+i*6}))}});
B('Someone chewing',null);
X('A sock','cloth-rustle',.6);X('slow website','clock-tick',.7);X('Someone chewing','paper-crinkle',.6);
// 3 screaming, everyone stares
F('And suddenly',()=>{const m=H(CX,500,{...PO.up,a:[-140,-160+S(5,8)],b:[140,160+S(5,8,1)]},{face:'angry'});for(const q of[-1,1])shout(CX+q*40,m.head[1],q,5,60)});
B('And suddenly',()=>{for(let i=0;i<3;i++)ring(CX,960,130+((T*1.2+i/3)%1)*190,16)});
F('Everyone thinks',()=>{H(CX,430,mx(PO.up,PO.small,E(at('Everyone'),.35)),{face:'wavy'});[[200,1],[330,1],[720,-1],[850,-1]].forEach((q,i)=>man(q[0],FY,440+i%2*20,PO.stand,{girl:i%2,face:'o',look:q[1]}));bubble(CX,FY-460,'over a plate?',POP(at('over a plate'),.22),{size:66,fill:0})});
B('Everyone thinks',null);X('suddenly','slam-hand',.8);X('over a plate','pop');
// 4 not the plate
F('But it was never',()=>{const k=E(at('But it was'),.3);SC(CX,FY-300,lp(.6,1,k),()=>plateI(CX,FY-300,190));cross(CX,FY-300,220,E(at('never'),.28),34)});
X('never about','marker-tick',1);
// 5 the glass
const lv=()=>{let l=.1;for(const[p,q]of[['Every feeling',.2],['swallow',.32],['one more drop',.44],['who shouted',.58],['nobody answered',.72],['you smiled',.86]])l=lp(l,q,E(at(p)+.22,.3));return l};
F('Picture a glass',()=>{glassI(CX,FY-6,330,560,lv());for(const p of['Every feeling','swallow','one more drop']){const t=at(p),k=(T-t)/.24;if(k>0&&k<1)drop(CX,lp(FY-690,FY-60-540*lv(),k*k),1.7)}});
for(const p of['Every feeling','swallow','one more drop','who shouted','nobody answered','you smiled'])X(at(p)+.2,'drip',.9);
// 6 what goes into it (the glass is always behind)
B('The boss who',()=>glassI(690,1330,330,620,lv()));
F('The boss who',()=>{H(300,400,{...PO.slump},{face:'sad'});man(690,FY,500,{...PO.yell,l:14+S(4,3)},{dir:-1,face:'angry'});box(666,FY-370,18,70,4,BK,0);shout(570,FY-430,-1,4,20)});
F('The message nobody',()=>{const m=H(330,450,PO.phone,{face:'sad'});phoneI(m.a[0]+16,m.a[1]-20,.75,12);bubble(640,FY-480,'hey, you there?',POP(at('message'),.2),{size:56});A(E(at('nobody answered'),.3),()=>txt('seen',735,FY-440,46,{f:'Hand'}))});
F('The day you',()=>{const k=E(at('you smiled'),.2);const m=H(380,460,PO.stand,{face:k>.5?'smile':'sad'});if(k>.5){const z=(T*.7)%1;A(1-z,()=>drop(m.head[0]+22,m.head[1]+6+z*60,.5,{out:3}))}bubble(500,FY-480,"I'm fine",POP(at('you were fine'),.2),{size:70})});
X('The boss who','stomp',.6);X('The message','msg-out',.6);X('you were fine','pop');
// 7 nobody sees it filling, only the spill
F('Nobody sees',()=>{for(let i=0;i<4;i++){const d=1,x=(i*290+T*70)%1160-40;man(x,FY,400,walk(1.5),{dir:d,girl:i%2,face:'shut'})}man(CX,FY,470,PO.stand,{face:'wavy'});box(CX-52,FY-348,104,140,14,BK,0);glassI(CX,FY-222,64,108,.5+.42*cl((T-at('Nobody sees'))/2))});
B('Nobody sees',null);
F('They only see',()=>{const k=T>at('spill')-.15;glassI(CX,FY-6,330,540,.97,k?1:0);if(k)box(CX-lp(60,330,E(at('spill'),.6)),FY-14,lp(120,660,E(at('spill'),.6)),14,7,ACC,0);for(const q of[-1,1])man(CX+q*330,FY,420,PO.head,{girl:q>0,face:'o'})});
X('it spill','splash',.9);
// 8 displaced anger
F('Psychologists call',()=>{const m=H(CX,440,PO.stand,{face:'angry'});for(const q of[-30,0,30])flame(m.head[0]+q,m.head[1]-26,.55)});
TOP('displaced anger','It lands on',()=>{txt('DISPLACED',CX,FY-655,140,{k:POP(at('displaced'),.22),rot:-4,o:9});txt('ANGER',CX+10,FY-545,110,{k:POP(at('displaced anger')+.3,.22),rot:-4,o:9})});
F('It lands on',()=>{const t0=at('safest'),k=E(t0-.1,.35),z=E(at('not the real'),.3);H(250,430,mx(PO.stand,PO.point,k),{face:'angry'});plateI(760,FY-240,86);ring(760,FY-240,120,9);ring(760,FY-240,155,6);const x=lp(330,690,k);if(k>0&&k<1)bolt(x,FY-330,1.1,{rot:-70});if(k>=1)rays(760,FY-240,170,215,10,E(t0+.25,.2));A(z,()=>{man(CX,FY-420,240,PO.fold,{face:'smile'});cross(CX,FY-540,110,E(at('real one'),.25),18)})});
X('displaced anger','boom-small',.8);X(at('safest')+.2,'crack',.7);
// 9 boss / plate / person
F("You can't yell",()=>{box(560,FY-190,320,188,8);man(720,FY-130,430,PO.fold,{face:'flat'});box(560,FY-190,320,188,8);const m=H(300,400,PO.s,{face:'none'});g.save();const[x,y]=m.head;for(const q of[-9,14]){dot(x+q,y-4,5,BK)}ln([[x-14,y+16],[x+20,y+16]],5,BK,0);for(let i=0;i<4;i++)ln([[x-10+i*9,y+10],[x-10+i*9,y+22]],3,BK,0);g.restore();sweat(x,y,40)});
F('So the plate',()=>{const t0=at('plate gets'),k=cl((T-t0+.15)/.3);H(300,460,mx({...PO.s,a:[-150,-120],l:-12},{...PO.point,l:22},E(t0-.15,.15)),{face:'angry'});if(k<1)plateI(lp(360,760,k),FY-420+k*k*330,62);else{const q=cl((T-t0-.15)/.5);for(let i=0;i<7;i++){const a=rad(195+i*25);pth('M-22 -14 L20 -20 L10 22Z',760+Math.cos(a)*q*190,FY-50+Math.sin(a)*q*200+q*q*70,1.2,{fill:ACC,rot:i*50+q*200})}rays(760,FY-30,40,120,7,1-q,190,350,9)}});
F('Or the person',()=>{H(300,460,{...PO.yell,l:14+S(4,3)},{face:'angry'});shout(420,FY-400,1,4,20);const m=W(730,430,{...PO.give,l:-4,a:[30,80],b:[36,86]},{dir:-1,face:'sad'});plateI(m.a[0]-10,m.a[1]-10,44);});
X(at('plate gets')+.12,'shatter',.8);X('Or the person','stomp',.6);
// 10 home gets the storm
F("And that's the painful",()=>{W(CX,430,PO.chest,{face:'cry'})});
B("And that's the painful",()=>house(CX,1330,2.6));
F('Home gets',()=>{cloud(CX,FY-520,1.75);if(S(1.7)>-.1)bolt(CX-60,FY-390,1.1);if(S(1.3,1,2)>.1)bolt(CX+80,FY-395,.9);const k=E(at('because home'),.4);W(lp(640,590,k),410,mx(PO.head,PO.small,k),{face:'sad'});H(lp(380,430,k),430,mx(PO.hips,PO.slump,k),{face:k>.5?'sad':'angry'})});
X('Home gets','thunder-far',.9);X('home feels','heartbeat',.8);
// 11 guilt
F('Then comes',()=>{const k=E(at('the guilt'),.4);const m=H(CX,440,mx(PO.stand,PO.curl,k),{face:'sad'});if(k>.8)scrib(m.head[0],m.head[1]-86,44)});
B('Then comes',null);
F('The slammed',()=>{const k=E(at('slammed')+.05,.16),j=T<at('slammed')+.5&&k>=1?S(14,6):0;doorI(CX+j,FY,270,560,1-k);if(k>=1)for(const q of[-1,1])rays(CX+q*150,FY-290,20,80,5,E(at('slammed')+.18,.15),q>0?-60:120,q>0?60:240)});
F('The quiet room',()=>{box(150,FY-128,740,22,8);box(180,FY-106,16,104,3);box(844,FY-106,16,104,3);const s={...PO.sitf,hd:16};man(270,FY,440,s,{face:'sad'});man(770,FY,440,s,{girl:1,face:'sad'});A(.3+.35*Math.abs(S(.6)),()=>bubble(CX,FY-300,'sorry',POP(at('The sorry'),.3),{size:64,fill:0}))});
B('The quiet room',()=>{ring(CX,760,110,14);ln([[CX,760],[CX,690]],12);const a=T*.9;ln([[CX,760],[CX+Math.sin(a)*82,760-Math.cos(a)*82]],8)});
X(at('slammed')+.14,'door-slam',1);X('quiet room','clock-tick',.9);X(at('quiet room')+1,'clock-tick',.7);
// 12 what am I carrying
F('So before you',()=>{const k=E(at('ask one'),.35);const m=H(CX,460,mx(PO.fold,PO.think,k),{face:k>.5?'flat':'angry'});A(1-k,()=>{for(const q of[-32,0,32])flame(m.head[0]+q,m.head[1]-26,.6)});if(k>0)txt('?',CX+190,FY-470,190,{f:'Outfit',k:POP(at('ask one'),.25),rot:S(.7,6)})});
B('So before you',null);
F('What am I',()=>{const N=['no sleep','work','money','that message','last week'],t0=at('What am I');const m=H(CX,350,{...PO.lift,t:[-30,8],u:[30,-8],hd:12},{face:'wavy'});const y0=Math.min(m.a[1],m.b[1])-10;N.forEach((s,i)=>{const y=y0-i*62,j=S(1.6+i*.1,3,i);SC(CX,y-28,POP(t0+.1+i*.3,.2),()=>{box(CX-170+j,y-58,340,54,10,ACC,4);txt(s,CX+j,y-29,46,{c:BK})})});sweat(...m.head,44)});
for(let i=0;i<5;i++)X(at('What am I')+.1+i*.3,'box-thud',.6);X('ask one','pop');
// 13 not an excuse
F("It's not an excuse",()=>{const k=E(at('But nobody'),.35);H(360,440,mx(PO.slump,{...PO.give,hd:10},k),{face:'sad'});W(700,430,mx(PO.fold,{...PO.give},k),{dir:-1,face:k>.5?'flat':'sad'});SC(530,FY-270,POP(at('But nobody'),.25),()=>plateI(530,FY-275,62,1,0))});
X('But nobody','plate-set',.7);
// 14 the last drop
F('That last drop',()=>{const t=at('last drop'),t1=end('drop was tiny'),k=cl((T-t)/(t1-t));glassI(CX,FY-6,330,500,.965+.02*E(t1,.1));drop(CX,lp(FY-690,FY-505,k*k),1.15);});
F('The glass was',()=>{const e=end('already full')+.05,u=E(e,.6);if(u<=0){glassI(CX,FY-6,330,500,.98,1);box(CX-330,FY-14,660,14,7,ACC,0)}else{H(330,440,mx(PO.s,{...PO.give,a:[80,100],b:[86,104]},u),{face:'smile'});W(760,430,mx(PO.s,{...PO.give,a:[80,100],b:[86,104]},u),{dir:-1,face:'smile'});g.save();g.translate(545,FY-250);g.rotate(rad(S(.8,2)));g.translate(-545,-(FY-250));glassI(545,FY-190,120,190,lp(.98,.18,E(e+.1,1.1)));g.restore()}});
B('The glass was',()=>{const e=end('already full')+.05;if(T>e)heart(545,800,2.6*POP(e+.2,.4))});
X(end('drop was tiny'),'drip',1.2);X(at('glass was already')+.1,'splash-small',.9);X(end('already full')+.1,'light-return',.8);
