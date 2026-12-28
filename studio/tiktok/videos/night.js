// "Why does your brain attack you the second you try to sleep?"  Hero = man in bed; the brain is a second character.
ACC='#ff5a4f';
const H=(x,h,p,o={})=>man(x,FY,h,p,o);
const lieIn=(x,face,o={})=>{bed(x,FY,640);const m=man(x-250+(o.sit?60:0),FY-88,360,{...PO.lie,side:.6},{rot:90,face,dir:1});return m};
// person under a blanket: head on a pillow, one eye state
const inBed=(f,lift=0)=>{const x=CX;box(x-330,FY-250,20,250,5);box(x+310,FY-150,20,150,5);box(x-320,FY-74,640,44,6);box(x-300,FY-118,150,44,20);const br=S(.35,4);
 const hx=x-215,hy=FY-158-lift*74;pth(`M-160 74 C-150 ${-6-br} -60 ${-34-br} 30 ${-26-br} C150 ${-30-br} 240 0 300 20 L306 74Z`,x,FY-150,1,{fill:ACC,out:6});dot(hx,hy,43,ACC,6);SC(hx,hy,5,()=>face(hx,hy,1,f,1,.4,0));return[hx,hy]};
const BR=(x,y,s,f,o={})=>{const q=S(2.2,4);for(const e of[-1,1]){ln([[x+e*24*s,y+52*s],[x+e*26*s,y+82*s+q*e],[x+e*40*s,y+82*s+q*e]],11*s/1.3);const a=o.arm?o.arm[e<0?0:1]:[60,40];ln([[x+e*78*s,y+4*s],[x+e*(78+34*Math.sin(rad(a[0])))*s,y+(4+34*Math.cos(rad(a[0])))*s],[x+e*(78+34*Math.sin(rad(a[0]))+34*Math.sin(rad(a[1])))*s,y+(4+34*Math.cos(rad(a[0]))+34*Math.cos(rad(a[1])))*s]],11*s/1.3)}brain(x,y,s,{face:f})};
// 1 the attack
F(0,()=>{const k=T>.35;const p=S(3.4);const a=inBed(k?'o':'sleep',k?.25+Math.abs(p)*.12:0);const bx=lp(740,470,E(.12,.25))+(k?p*16:0),by=FY-440+Math.abs(p)*14;BR(bx,by,1.55,'angry',{arm:[[k?60+p*50:120,k?20+p*30:160],[k?120+p*40:120,150]]});if(k)rays(a[0],a[1],66,106,8,.7+.3*Math.abs(p),190,350,8);if(T<.35)zz(a[0]+20,a[1]-60)});
B(0,()=>{moon(800,700,80);star(250,700,18);star(400,640,12);star(640,660,14);star(200,900,12)});
X(.38,'thump-small',1);X(.75,'thump-small',.8);X(1.15,'thump-small',.8);
// 2 that thing you said
F('You close your eyes',()=>{const k=T>at('there it is');const a=inBed(k?'o':'shut',k?.3:0);if(k)rays(a[0],a[1],66,104,7,E(at('there it is'),.15),190,350,8)});
B('You close your eyes',()=>{moon(800,700,80);star(250,700,18);star(640,660,14)});
F('That thing you',()=>{table(CX,FY,170,170);chair(300,FY,430);H(310,430,{...PO.sit,b:[60,120]},{face:T>at('you said')+.55?'wavy':'smile'});const w=man(760,FY,460,{...PO.give},{dir:-1,girl:1,face:T>at('you said')+.55?'flat':'smile'});pth('M-46 -26 L46 -26 C40 6 -40 6 -46 -26Z',CX,FY-172,1.1,{fill:ACC,out:4});bubble(720,FY-470,'enjoy your meal!',POP(at('That thing'),.2),{size:52,fill:0,tail:1});bubble(330,FY-370,'you too!',POP(at('you said')+.1,.2),{size:64})});
B('That thing you',null);
F('Seven years ago',()=>{for(let i=0;i<7;i++){const k=POP(at('Seven')+i*.09,.2),x=CX+(i-3)*22,y=FY-260-(i%2)*8-i*6;SC(x,y,k,()=>{g.save();g.translate(x,y);g.rotate(rad((i-3)*5));frame(-120,-130,240,260,12,9);box(-120,-130,240,62,12,ACC,0);txt(String(i+1),0,40,150,{f:'Outfit'});g.restore()})}});
X('there it is','notif',.6);X('you said','pop');X('Seven years','cards-riffle',.8);
// 3 stomach drops, face burns, right now
F('Your stomach drops',()=>{const k=cl((T-at('stomach'))/1.1);H(CX,460,mx(PO.stand,PO.fold,E(at('stomach'),.25)),{face:'o'});const y=FY-250+Math.pow(k,2)*190;pth('M-44 0 L-30 -34 L20 -40 L46 -8 L30 28 L-26 30Z',CX+170,y,1.3,{fill:ACC,out:5});for(let i=0;i<3;i++)ln([[CX+140+i*30,y-70],[CX+140+i*30,y-70-90*k]],7)});
F('Your face burns',()=>{const m=H(CX,450,PO.head,{face:'cry'});for(const q of[-46,0,46])flame(m.head[0]+q,m.head[1]-22-(q?0:14),.95);SC(m.head[0],m.head[1],1,()=>{dot(m.head[0],m.head[1],39,ACC,6);SC(m.head[0],m.head[1],4.5,()=>face(m.head[0],m.head[1],1,'cry',1,0,0))})});
F("Like it's happening",()=>{H(CX,430,PO.small,{face:'wavy'});for(const q of[-1,1])man(CX+q*300,FY,440,{...PO.point,hd:S(2,4)},{dir:-q,girl:q>0,face:'laugh'})});
B('Your stomach drops',null);B("Like it's happening",()=>{const r=200,y=830;ring(CX,y,r,18);ln([[CX,y],[CX+Math.sin(-T*7)*120,y-Math.cos(-T*7)*120]],18);ln([[CX,y],[CX+Math.sin(-T*1.4)*80,y-Math.cos(-T*1.4)*80]],20);arrowTo(CX+60,y-r-10,CX-70,y-r-10,1,16)});
X('stomach drops','stone-drop',1);X('face burns','fuse-light',.6);X('right now','clock-spin',.6);
// 4 the busy day
F("Here's why",()=>{H(CX,450,mx(PO.stand,{...PO.stand,b:[164,172]},E(at('why.'),.2)),{face:'flat'})});
F('All day',()=>{const m=H(CX,430,{...walk(2.2)},{face:'flat'});const it=[['Noise',-260,-420],['People',0,-560],['Your phone',260,-420]];it.forEach((q,i)=>{const k=POP(at(q[0]),.22),x=CX+q[1],y=FY+q[2]+S(1.4,9,i);SC(x,y,k,()=>{if(i===0){pth('M-46 -18 L-16 -18 L22 -50 L22 50 L-16 18 L-46 18Z',x,y,1.25,{fill:ACC});for(let j=0;j<3;j++){g.beginPath();g.arc(x+26,y,34+j*24,-.7,.7);g.lineWidth=8;g.strokeStyle=ACC;A(.4+.6*(S(2,1,-j)>0),()=>g.stroke())}}else if(i===1){for(const d of[-46,46,0]){dot(x+d,y-20+(d?0:-10),24,ACC,5);box(x+d-32,y+10+(d?0:-10),64,44,18,ACC,5)}}else{phoneI(x,y,1.4,S(5,7));dot(x+40,y-62,20)}})})});
B("Here's why",()=>brain(CX,850,3));B('All day',()=>{pth('M0 0',0,0,1);dot(800,720,70);rays(800,720,95,135,10,1,T*20,T*20+360,14);for(let i=0;i<5;i++){const h=[260,380,300,430,280][i],x=((i*230-T*60)%1150+1150)%1150-60;box(x,1250-h,150,h+140,6);for(let a=0;a<3;a++)for(let b=0;b<2;b++)box(x+28+b*56,1250-h+34+a*70,34,40,4,BK,0)}});
X('Noise','car-beep',.35);X('People','crowd',.3);X('Your phone','phone-buzz',.6);
// 5 night: the files open
F('At night',()=>{inBed('sleep');});
B('At night',()=>{const k=E(at('noise stops'),.4);moon(760,740,100);A(k,()=>{star(300,700,20);star(430,640,14);star(230,860,14);star(580,700,12)})});
F('And the brain opens',()=>{const k=E(at('opens'),.35);box(600,FY-430,250,428,10);for(let i=0;i<3;i++){const y=FY-414+i*138;if(i===0&&k>0){box(600-90*k,y,250,122,8,ACC,7);box(690-90*k,y+48,70,16,6,BK,0);for(let j=0;j<4;j++)box(628-90*k+j*48,y-44*k,40,50,5,ACC,5)}else{frame(616,y,218,122,8,6,BK,ACC);box(690,y+48,70,16,6,BK,0)}}BR(340,FY-210,1.75,'smile',{arm:[[50,20],[100,110]]});});
TOP('unfinished files','It rarely',()=>txt('unfinished',CX+40,FY-555,110,{k:POP(at('unfinished'),.22),rot:-4}));
B('And the brain opens',null);
X('noise stops','light-flicker',.4);X('opens its','drawer',1);X('unfinished files','note-slap',.7);
// 6 glue
F('It rarely picks',()=>{const k=E(at('happy'),.6);BR(340,FY-210,1.75,'flat',{arm:[[50,20],[lp(70,150,k),lp(90,160,k)]]});const x=lp(540,860,k),y=FY-270-Math.sin(k*3)*260;g.save();g.translate(x,y);g.rotate(k*5);frame(-70,-84,140,168,10,8);SC(0,0,9,()=>{dot(0,0,8.6);face(0,0,1,'smile',1,0,0)});g.restore()});
F('Emotion works',()=>{const k=E(at('glue'),.35);const x=CX,y=FY-160;frame(x-150,y-60,300,210,12,10);SC(x,y+45,11,()=>{dot(x,y+45,8.6);face(x,y+45,1,'cry',1,0,0)});g.save();g.translate(x+110,y-150);g.rotate(rad(lp(20,-140,k)));box(-46,-30,92,150,16);box(-24,-66,48,40,6);pth('M-10 0 L10 0 L4 -34 L-4 -34Z',0,-64,1,{fill:ACC});txt('GLUE',0,46,36,{c:BK});g.restore();if(k>.8)for(let i=0;i<3;i++){const z=(T*1.1+i*.33)%1;dot(x+20-i*8,y-150+z*90,12-z*3)}});
F('The stronger the',()=>{const k=E(at('harder'),.3),j=k*S(7,8);const m=H(410,430,mx(PO.stand,{...PO.pull,a:[92,96],b:[96,98]},k),{face:k>.4?'angry':'sad'});const x=650+j,y=FY-290;for(let i=0;i<4;i++)if(k)ln([[x+90,y-60+i*40],[830,y-70+i*46]],14);if(k)box(826,FY-460,26,456,6);frame(x-96,y-100,192,200,12,10);SC(x,y,9.5,()=>{dot(x,y,8.6);face(x,y,1,'cry',1,0,0)})});
B('It rarely picks',null);B('The stronger the',()=>txt('shame',CX,800,300,{rot:-5,k:lp(.4,1,E(at('shame')-.3,.5))}));
X('happy ones','whoosh-soft',.9);X('glue','glue-squeeze',1);X('memory sticks','thread-creak',.7);
// 7 ancestors
F('For our ancestors',()=>{const k=at('thrown');flame(330,FY-2,1.6+S(3,.05));ln([[260,FY-12],[400,FY-12]],18);const o=E(k,.7);man(210,FY,400,T>k?PO.point:PO.sit,{face:T>k?'angry':'smile',girl:1});man(460,FY,430,T>k?{...PO.push}:PO.stand,{face:T>k?'angry':'smile'});H(lp(680,880,o),410,T>k?{...PO.pull,a:[60,80],b:[-30,-20],l:-18}:PO.stand,{dir:T>k?-1:1,face:T>k?'o':'smile'})});
B('For our ancestors',()=>{pth('M-520 700 L-250 60 L-60 380 L160 -40 L560 700Z',CX,740,1,{fill:ACC})});
F('could mean death',()=>{H(CX,360,PO.small,{face:'wavy'});for(let i=0;i<5;i++){const a=[[130,-330],[830,-420],[250,-520],[760,-200],[160,-140]][i];if((T*.7+i*.23)%1>.1)for(const q of[-1,1])pth('M-17 0 Q0 -15 17 0 Q0 9 -17 0Z',a[0]+60+q*24,FY+a[1],q<0?1.2:1.2,{fill:ACC,rot:q<0?20:200})}});
B('could mean death',()=>grave(CX,1290,3.6));
X('ancestors','fuse-hiss',.25);X('thrown out','stomp',.8);X('mean death','boom-small',1);
// 8 like real danger
F('So your brain still',()=>{const k=at('awkward'),z=E(k,.2);H(300,430,mx(walk(1.8),{...PO.s,l:32,hd:-6,a:[90,100],b:[60,80],t:[-30,-50],u:[30,10]},z),{face:T>k?'o':'smile'});pth('M-46 0 C-40 -30 40 -30 46 0Z',420,FY,1,{fill:ACC});BR(790,FY-250,1.3,T>k?'angry':'flat',{arm:[[70,60],[100,T>k?170:60]]})});
F('like real danger',()=>{const j=S(8,5);SC(CX,FY-250,POP(at('like real'),.25),()=>{pth('M0 -210 L230 170 L-230 170Z',CX+j,FY-190,1,{fill:ACC,line:ACC,w:40});box(CX-20+j,FY-320,40,170,18,BK,0);dot(CX+j,FY-100,25,BK)})});
B('So your brain still',null);B('like real danger',()=>{rays(CX,1000,360,470,14,.6+.4*Math.abs(S(2)),180,360,20)});
X('awkward moment','bump',.8);X('like real danger','alarm',.35);
// 9 not hurting, protecting
F("It's not trying",()=>{H(320,420,PO.small,{face:'wavy'});BR(690,FY-220,1.7,'flat',{arm:[[70,170],[70,170]]});cross(690,FY-230,130,E(at('hurt'),.25),24)});
F("It's trying to protect",()=>{const k=POP(at('protect')-.1,.3);H(330,400,PO.stand,{face:'smile'});BR(560,FY-230,1.6,'smile',{arm:[[80,90],[70,90]]});SC(770,FY-200,k,()=>pth('M-62 -92 C-30 -84 -14 -92 0 -104 C14 -92 30 -84 62 -92 C68 -20 46 40 0 70 C-46 40 -68 -20 -62 -92Z',790,FY-170,1.7,{fill:ACC,out:7}))});
B("It's not trying",null);
X('to hurt you','marker-tick',.7);X('protect you','glow-hum',.6);
// 10 everyone remembers
F('But it gets one',()=>{BR(CX,FY-230,1.8,'flat',{arm:[[60,40],[120,172]]});badge(CX+230,FY-520,'1',50,POP(at('one thing'),.2))});
F('It tells you',()=>{const k=at('everyone');H(CX,265,PO.small,{face:'sad'});[-335,-215,215,335].forEach((q,i)=>{man(CX+q*.95,FY,430+i%2*26,PO.point,{dir:q<0?1:-1,girl:i%2,face:'laugh'})});for(const q of[-1,1])bubble(CX+q*240,FY-450,'you too!',POP(k+.1+(q>0?.15:0),.2),{size:50,fill:0,tail:-q})});
X('one thing wrong','low-thud',.7);X('everyone remembers','laugh-crowd',.45);
// 11 spotlight effect
F('Psychologists call',()=>{const k=E(at('spotlight'),.12);if(k){A(k*.32,()=>pth('M-55 -738 L55 -738 L250 0 L-250 0Z',CX,FY,1,{fill:ACC}));}man(CX,FY,430,PO.small,{face:'wavy'})});
TOP('spotlight effect','You feel',()=>{txt('SPOTLIGHT',CX,FY-640,150,{k:POP(at('spotlight'),.22),rot:-4,o:10});txt('EFFECT',CX+20,FY-515,120,{k:POP(at('effect'),.22),rot:-4,o:10})});
F('You feel like',()=>{A(.32,()=>pth('M-55 -738 L55 -738 L250 0 L-250 0Z',CX,FY,1,{fill:ACC}));man(CX,FY,430,{...PO.small,hd:12+S(3,3)},{face:'wavy'});sweat(CX,FY-390,44)});
B('You feel like',()=>{for(let i=0;i<8;i++){const x=130+(i%4)*260,y=700+Math.floor(i/4)*190;SC(x,y,POP(at('You feel')+i*.06,.2),()=>bigEye(x,y,.95,(CX-x)/420,(T*.4+i*.17)%1>.95?.1:1))}});
X('spotlight','toggle-click',1.2);X('effect','boom-small',.6);X('You feel like','whoosh-soft',.6);
// 12 busy with themselves
F('Most of them',()=>{[-330,-110,110,330].forEach((q,i)=>{const x=CX+q;const m=man(x,FY,400+i%2*20,[PO.think,PO.head,PO.small,PO.mouth][i],{girl:i%2,face:['wavy','sad','sad','wavy'][i]});const k=POP(at('busy worrying')+i*.12,.22);SC(x+10,FY-520,k,()=>{ring(x+10,FY-520,70,8);dot(x-14,FY-436,9);dot(x-6,FY-428,5);scrib(x+10,FY-520,36,1,5)})})});
B('Most of them',null);
X('busy worrying','scroll-flick',.6);
// 13 the question
F('So tonight',()=>{const a=inBed('flat',.3);BR(690,FY-330,1.35,'flat',{arm:[[60,30],[60,30]]});bubble(a[0]+60,a[1]-66,'one question...',POP(at('one question'),.2),{size:56})});
B('So tonight',()=>{moon(800,680,70);star(250,700,18);star(500,640,12)});
F('What embarrassing',()=>{const j=E(at('someone'),.3);man(CX,FY,470,PO.think,{girl:1,face:'none'});SC(CX,FY-430,1,()=>{});txt('?',CX,FY-560,190,{f:'Outfit',k:POP(at('someone')-.1,.25),rot:S(.6,7)});for(const q of[-1,1])man(CX+q*270,FY,440,PO.stand,{face:'none',c:'#5a201c'})});
X('one question','pop');X('someone else','whoosh-soft',.6);
// 14 punch line
F("You can't remember",()=>{const a=inBed('flat',.35);BR(690,FY-330,1.35,'o',{arm:[[110,165],[110,165]]});dots(a[0]+70,a[1]-60,POP(at("can't remember"),.2),{size:56})});
F('And neither',()=>{const k=at('neither'),z=E(end('can they')+.1,.4);A(1-z,()=>[-291,-97,97,291].forEach((q,i)=>man(CX+q,FY,390+i%2*20,mx(PO.stand,{...PO.shrug,a:[-22,-130],b:[22,130]},E(k+.05+i*.07,.2)),{girl:i%2,face:'flat'})));if(z)A(z,()=>{const a=inBed('sleep');zz(a[0]+20,a[1]-60);SC(700,FY-140-60,.75,()=>{brain(700,FY-240,1.2,{face:'sleep'})})})});
B('And neither',()=>{A(E(end('can they')+.1,.4),()=>{moon(800,700,80);star(250,700,18);star(400,640,12);star(640,660,14)})});
X("You can't",'pop');X('neither','tick-mark',.7);X(end('can they')+.1,'breath-sleep',.7);
