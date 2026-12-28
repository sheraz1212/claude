// "Why do some people say sorry when you bump into them?"  Hero = the girl with the ponytail, in every scene.
ACC='#ffb020';
const H=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,...o});
const hit=.62;
// 1 the bump happens at once
F(0,()=>{const k=E(hit,.16),r=E(hit+.55,.4),x=430-k*62+r*14;
 const q=lp(-150,0,cl((T+.12)/(hit+.12))),go=cl((T-hit-.35)/2.6);const bx=T<hit?540-q*1.5:540+E(hit,.25)*70;
 const m=H(x-60*E(hit,.2),430,mx(mx(PO.s,{...PO.s,l:-24,a:[60,96],b:[-50,-30],t:[14,20],u:[34,16],hd:-14},k*(1-r)),{...PO.give,l:10,hd:8},r),{face:T<hit?'flat':r>.5?'sad':'o'});
 const tk=E(at('bump'),.25);
 man(bx,FY,450,T<hit?walk(2.2,{a:[24,112]}):mx({...PO.phone,l:0},{...PO.phone,hd:-6,a:[24,96]},tk),{dir:-1,face:'flat'});phoneI(bx-72,FY-300,.62,-14);
 if(T>hit&&T<hit+.5)rays(478,FY-300,34,34+90*E(hit,.18),9);
 bubble(x-70,FY-450,'sorry!',POP(at('sorry'),.25),{size:66,tail:1});});
X(hit,'thump-small',1.1);X('sorry when','pop');
B('Why',()=>{txt('?',CX+40,900,560,{f:'Outfit',rot:S(.4,4),k:POP(.1,.4)})});
// 2 strangers, waiters, a chair
F('They say it to',()=>{const k=E(at('strangers')-.1,.3);const x=700+ (T-at('They say it to'))*130;man(x,FY,450,walk(1.7),{face:'flat'});H(380,430,mx(PO.s,PO.bow,k),{face:'sad'});bubble(400,FY-420,'sorry',POP(at('strangers'),.22),{size:58})});
F('To waiters',()=>{table(610,FY,190,170);chair(420,FY,430);const m=H(430,430,{...PO.sit,a:[40,96]},{face:'sad'});const w=man(800,FY,460,{...PO.s,a:[60,112],b:[-20,-10]},{dir:-1,face:'smile'});box(w.a[0]-62,w.a[1]-14,124,12,5);pth('M-16 0 L-12 -40 L12 -40 L16 0Z',w.a[0]-10,w.a[1]-14,1,{fill:ACC});bubble(400,FY-370,'sorry',POP(at('waiters')+.05,.22),{size:58})});
F('Even to a chair',()=>{const t0=at('chair'),j=T>t0-.12&&T<t0+.3?S(9,7):0;chair(640+j,FY,470,-1);H(410,430,mx(PO.s,{...PO.bow,l:24},E(t0+.1,.2)),{face:'sad'});rays(560,FY-40,20,60*E(t0-.1,.15),5,T<t0+.4?1:0,180,320);bubble(420,FY-430,'sorry, chair',POP(t0+.12,.22),{size:58})});
X('strangers','pop');X('waiters','pop');X(at('chair')-.1,'thump-small',.8);X(at('chair')+.12,'pop');
B('They say it to',()=>{for(let i=0;i<4;i++)man(((i*300+T*(60+i*14))%1300)-110,1390,560+i%2*50,walk(1.1+i*.1),{face:'none',girl:i%2})});
B('To waiters',()=>{for(const q of[230,CX,810]){ln([[q,560],[q,700]],8);pth('M-70 60 L-34 0 L34 0 L70 60Z',q,690,1.3,{fill:ACC})}});
B('Even to a chair',()=>txt('?!',CX+20,860,430,{f:'Outfit',rot:-6+S(.7,3)}));
// 3 manners / shield
F('It looks like',()=>{H(CX,450,mx(PO.small,{...PO.small,l:6,hd:16},E(at('good'),.3)),{face:'smile'});});
B('It looks like',()=>{ring(CX,820,190,16);const k=E(at('good'),.35);ln([[CX-80,825],[lp(CX-80,CX-20,cl(k*2)),lp(825,885,cl(k*2))],...(k>.5?[[lp(CX-20,CX+95,k*2-1),lp(885,755,k*2-1)]]:[])],24)});
const SH=(x,y,s)=>{pth('M-62 -92 C-30 -84 -14 -92 0 -104 C14 -92 30 -84 62 -92 C68 -20 46 40 0 70 C-46 40 -68 -20 -62 -92Z',x,y,s,{fill:ACC,out:6});pth('M0 -76 L0 40',x,y,s,{line:BK,w:9})};
F('But often',()=>{const z=E(at('shield')-.2,.22);H(420,430,mx(PO.s,PO.crouch,z),{face:z>.5?'shut':'flat'});SC(590,FY-150,POP(at('shield')-.12,.3),()=>SH(590,FY-125,1.5));
 if(T>at('shield'))for(let i=0;i<4;i++){const q=((T-at('shield'))*1.6+i*.27)%1;arrowTo(1000-q*330,FY-330+i*70,970-q*330-60,FY-320+i*68,1,9);if(q>.85)rays(655,FY-300+i*65,8,40,4,1,-60,60,5)}});
B('But often',null);B(at('shield'),()=>man(740,1390,700,PO.yell,{dir:-1,face:'angry'}));
X(at('shield')-.1,'low-thud',1);
// 4 grew up around a mood
const kid=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,kid:1,...o});
F('Many of them',()=>{const k=at('flip');kid(CX-120,270,mx({...ST,a:[-30,-70],b:[8,4]},{...PO.small},E(k,.15)),{face:T<k?'smile':'o',look:1});if(T>k)sweat(CX-120,FY-250,34)});
B('Many of them',()=>{const k=at('flip'),z=T>k&&T<k+.35?S(14,9):0;man(690+z,1390,740,T<k?PO.hips:mx(PO.hips,PO.yell,E(k,.14)),{dir:-1,face:T<k?'smile':'angry'});if(T>k){shout(520,800,-1,5,30)}});
X('flip','boom-small',.9);
// 5 one wrong word, the house goes cold
F('One wrong word',()=>{const k=at('house');const sh=T>at('cold')-.2?S(11,4):0;kid(CX+sh,290,mx({...ST,b:[60,120]},PO.small,E(k,.25)),{face:T<k?'o':'wavy'});if(T<k)bubble(CX+60,FY-290,'...',POP(at('wrong'),.2),{size:58});});
B('One wrong word',()=>{house(CX,1330,2.35);if(T>at('house'))A(E(at('house'),.5),()=>snow(CX,820,560,480,16))});
X('wrong','low-thud',.7);X('house','cymbal-swell',.35);
// 6 the trick
F('So the child',()=>{kid(CX,300,mx(PO.think,PO.up,E(at('trick')-.05,.18)),{face:T<at('trick')?'flat':'smile'});SC(CX,FY-400,POP(at('trick'),.28),()=>{dot(CX,FY-420,46);box(CX-20,FY-378,40,24,5);rays(CX,FY-420,62,96,7,1,180,360,7)})});
B('So the child',()=>{cloud(CX+10,760,2.4);if(S(1.6)>0)bolt(CX-60,930,1.5);if(S(1.9,1,2)>.2)bolt(CX+140,920,1.2)});
F('Say sorry first',()=>{kid(330,290,mx(PO.s,PO.bow,E(at('sorry first'),.2)),{face:'sad'});man(740,FY,450,mx(PO.yell,{...PO.s},E(at('storm'),.3)),{dir:-1,face:T<at('storm')?'angry':'flat'});if(T<at('storm'))shout(610,FY-370,-1,4,20);bubble(350,FY-280,'sorry!',POP(at('sorry first'),.22),{size:62})});
B('Say sorry first',()=>{const k=E(at('storm'),1.6);A(1-k*.9,()=>{cloud(CX+k*420,780-k*40,2.2-k);if(k<.2&&S(1.8)>0)bolt(CX,950,1.5)})});
X('trick','tick-mark',.9);X('sorry first','pop');X('storm passes','whoosh-soft',.9);
// 7 saved as a rule
F('It worked',()=>{kid(CX,300,mx(PO.stand,PO.chest,E(at('worked'),.3)),{face:'smile'})});
B('It worked',()=>{const k=at('Sorry means');SC(CX,830,1.02+S(.8,.02),()=>brain(CX,830,2.7))});
TOP('Sorry means',at('Years later')-.1,()=>{SC(CX,850,POP(at('Sorry means'),.22),()=>{box(CX-265,790,530,120,18,ACC,10);txt('SORRY = SAFE',CX,853,84,{c:BK})},-5)});
X('brain saved','whoosh-soft',.7);X('Sorry means','stomp',.8);
// 8 the rule still runs
F('Years later',()=>{const k=E(at('Years later')+.15,.8);man(CX,FY,lp(290,450,k),mx(PO.small,PO.stand,k),{girl:1,kid:k<.5?1:0,face:'flat'});});
B('Years later',()=>{const k=E(at('storm is'),.7);A(1-k,()=>cloud(CX+k*300,760,2.1));A(E(at('But the rule'),.3),()=>{gear(CX-70,800,135,T*70);gear(CX+128,945,88,-T*108+22)})});
X('rule is','clock-tick',1);X(at('rule is')+.5,'clock-tick',1);X(at('rule is')+1,'clock-tick',1);
// 9 asking, crying, taking up space
F('Sorry for asking',()=>{H(CX-60,440,{...ST,b:[164,172],a:[-14,80],over:1},{face:'wavy'});bubble(CX+190,FY-300,'sorry...',POP(at('Sorry for asking')+.1,.2),{size:56,tail:-1})});
B('Sorry for asking',()=>txt('?',760,860,420,{f:'Outfit',rot:S(.6,5)}));
F('Sorry for crying',()=>{const m=H(CX-60,430,PO.curl,{face:'cry'});tears(...m.head,40);bubble(CX+60,FY-290,'sorry...',POP(at('Sorry for crying')+.1,.2),{size:56})});
B('Sorry for crying',()=>{for(let i=0;i<9;i++){const k=(T*.8+i*.23)%1;A(Math.sin(k*3.14),()=>pth('M0 -20 C10 -4 12 6 0 14 C-12 6 -10 -4 0 -20Z',230+i*75,690+k*430,2,{fill:ACC}))}});
F('Sorry for taking',()=>{const k=E(at('taking'),.7);box(170,FY-128,700,22,8);box(200,FY-106,16,104,3);box(824,FY-106,16,104,3);const s=p=>({...PO.sitf,...p});man(330-20*(1-k),FY,480,s({t:[-60,-4],u:[60,4],tl:.6}),{face:'flat'});man(710+20*(1-k),FY,480,s({t:[-60,-4],u:[60,4],tl:.6}),{face:'flat'});H(CX,lp(400,330,k),s({t:[-6,-1],u:[6,1],a:[-4,40],b:[4,-40],hd:14}),{face:'sad'})});
B('Sorry for taking',()=>{for(const q of[-1,1])arrowTo(CX+q*330,800,CX+q*110,800,.55+.45*Math.abs(S(.8)),16)});
X('Sorry for asking','pop');X('Sorry for crying','pop');X('Sorry for taking','pop');
// 10 the hidden question
F('They\'re not admitting',()=>{H(CX,450,PO.shrug,{face:'flat'});cross(CX,FY-240,150,E(at('guilt'),.3),24)});
B('They\'re not admitting',()=>{for(const q of[-1,1]){ring(CX+q*120,830,96,26)}ln([[CX-28,830],[CX+28,830]],22)});
F('They\'re asking',()=>{const k=E(at('hidden')-.15,.3);H(330,410,mx(PO.stand,{...PO.small,l:0,hd:-12},k),{face:'wavy',look:1});});
B('They\'re asking',()=>{man(690,1390,740,{...PO.fold,hd:-6},{face:T>at('Are you mad')?'flat':'none'})});
TOP('Are you mad','Some therapists',()=>{bubble(400,FY-425,'are you mad at me?',POP(at('Are you mad'),.25),{size:68,tail:-1})});
X('guilt','stone-drop',.5);X('Are you mad','heartbeat',1.2);
// 11 fawning
B('Some therapists',null);
F('Some therapists',()=>{H(CX,430,PO.stand,{face:'smile'})});
TOP('fawning','Keeping everyone',()=>SC(CX,800,POP(at('fawning')-.05,.25),()=>txt('FAWNING',CX,800,210),-6));
F('Keeping everyone',()=>{const m=H(CX,430,{...ST,a:[-70-S(1.6,22),-150],b:[70-S(1.6,22),150]},{face:T>at('feel safe')-.4?'wavy':'smile'});for(let i=0;i<5;i++){const a=T*3.1+i*1.2566,x=CX+Math.cos(a)*250,y=FY-520-Math.sin(a)*120;dot(x,y,46,ACC,6);SC(x,y,5,()=>face(x,y,1,Math.sin(a)>-.4?'smile':'sad',1,0,0))}sweat(m.head[0],m.head[1],44)});
X('fawning','boom-small',.7);X('Keeping everyone','whoosh-soft',.8);
// 12 the price
F('But it has',()=>{const a0=at('Say sorry for everything'),n=Math.floor(cl((T-a0+.1)/2.3,0,.999)*5)+1,k=cl((n-1)/4);const m=H(CX,340,mx({...PO.lift},{...PO.lift,t:[-34,8],u:[34,-8],hd:16},k),{face:k>.4?'wavy':'sad',dy:0});const y0=Math.min(m.a[1],m.b[1])-12;for(let i=0;i<n;i++){const kk=POP(a0+i*.46,.2);const y=y0-i*54,j=S(1.7+i*.1,k*5,i);SC(CX,y-34,i?kk:1,()=>{box(CX-150+j,y-56,300,50,10,ACC,4);txt('sorry',CX+j,y-30,44,{c:BK})})}if(k>.5)sweat(...m.head,46)});
B('But it has',null);
F('you start to believe',()=>{H(CX,390,PO.small,{face:'sad'});const k=E(at('everything is'),.25);for(let i=0;i<5;i++){const a=rad(180+i*45),q=lp(350,300,k),x=CX+Math.cos(a)*q,y=FY-230+Math.sin(a)*q*.95-(i==2?0:0);if(i!==2)continue;g.save();g.translate(x,y);g.rotate(a+Math.PI);box(-120,-24,130,48,12);ln([[0,-10],[74,-10]],20);ln([[0,14],[24,14]],18);g.restore()}
 for(const q of[-1,1]){const x=CX+q*lp(480,330,k);man(x,FY,450,{...PO.point,a:[78,84]},{dir:-q,face:'angry'})}});
X('Say sorry for everything','box-thud',.7);X(at('Say sorry for everything')+.9,'box-thud',.8);X(at('Say sorry for everything')+1.8,'box-thud',.9);X('everything is','low-thud',.9);
// 13 the swap
F('So try one',()=>{const k=E(at('swap')-.15,.3);H(CX,440,mx(PO.stand,PO.open,k),{face:'smile'});const a=T*2;if(k>0)for(const q of[0,Math.PI])A(k,()=>arrowTo(CX+Math.cos(q)*-150,FY-560+(q?60:0),CX+Math.cos(q)*150,FY-560+(q?60:0),k,13))});
F('Not, sorry',()=>{H(330,430,mx(walk(2.4),{...PO.bow,l:16},E(at("I'm late"),.2)),{face:'sad'});man(740,FY,450,{...PO.fold},{face:'flat'});bubble(440,FY-440,"sorry I'm late",POP(at('sorry I\'m'),.2),{size:66,fill:0});cross(440,FY-516,92,E(at('late')+.12,.25),20)});
F('Say, thank',()=>{const k=at('thank');H(350,440,mx(PO.s,{...PO.give,a:[70,96]},E(k,.2)),{face:'smile'});const z=E(at('waiting')-.1,.25);man(720,FY,450,mx(PO.fold,{...PO.give,a:[70,96]},z),{dir:z>.3?-1:1,face:z>.3?'smile':'flat'});bubble(420,FY-440,'thank you for waiting',POP(k,.24),{size:66});if(z>.5)rays(535,FY-300,30,66,8,z)});
X('late','marker-tick',1);X('thank','win-chime',.5);
// 14 ending: she stands up
F('You were never',()=>{H(CX,430,{...PO.stand,hd:4},{face:'flat'})});
B('You were never',()=>{const k=E(at('never'),.6);for(let i=0;i<3;i++)ring(CX,1010,(150+i*100)*k,10)});
F('You just learned',()=>{const u=E(end('yourself small')+.12,.5),k=E(at('make yourself'),.5);const W=lp(lp(430,190,k),1400,u),Hh=lp(lp(560,250,k),1400,u);A(1-u,()=>frame(CX-W/2,FY-Hh-4,W,Hh+4,8,10,ACC,null));
 H(CX+lp(-30*k,0,u),430,mx(mx(PO.small,{...PO.curl},k),PO.open,u),{face:u>.4?'smile':'sad',girl:1});if(u>0)rays(CX,FY-240,290,290+130*u,14,u,180,360,10)});
B('You just learned',()=>{const u=E(end('yourself small')+.12,.5);if(u>0)man(CX,1390,lp(500,740,u),PO.open,{girl:1,face:'smile'})});
X('make yourself','bar-slide',.5);X(end('yourself small')+.12,'light-return',.9);
