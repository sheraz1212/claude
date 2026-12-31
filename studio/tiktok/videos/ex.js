// "Why do some people miss the person who hurt them most?"  Hero = girl. The food button and the pigeon carry the idea.
ACC='#ffe23f';
const H=(x,h,p,o={})=>man(x,FY,h,p,{girl:1,...o}),M=(x,h,p,o={})=>man(x,FY,h,p,o);
const nap=(f)=>{box(190,FY-170,28,168,8);box(190,FY-92,640,60,12);box(802,FY-146,28,144,8);return man(430,FY-14,420,{...PO.phone,t:[84,0],u:[90,3],l:6},{girl:1,face:f})};
// 1 she reaches after him, a thread from her heart
F(0,()=>{const k=cl(T/3.2),s=Math.abs(S(1.3))*10;const h=H(330,450,{...PO.push,l:20,a:[80,92],b:[88,96]},{face:'cry'});const m=M(lp(640,840,k),450,walk(1.4),{face:'flat'});ln([[h.a[0],h.a[1]],[(h.a[0]+m.sh[0])/2,h.a[1]+46-s-k*36],[m.sh[0]-14,m.sh[1]+60]],6,ACC,0);tears(...h.head,38);heart(h.a[0]+2,h.a[1]-4,.75)});
B(0,null);B('person who',()=>brokenHeart(CX,840,3.7,E(at('hurt them'),.35)*46));
X(.05,'steps',.7);X('hurt them','crack-body',.8);
// 2 the truth, the screenshots, the night
F('They know',()=>{const m=H(CX,460,PO.hips,{face:'flat'});SC(CX+250,FY-420,POP(at('truth'),.25),()=>{box(CX+150,FY-480,200,110,14);txt('truth',CX+250,FY-423,78,{c:BK})},4)});
B('They know',null);
F('They have the',()=>{H(CX,430,PO.shrug,{face:'flat'});[[230,-14],[390,-5],[650,5],[810,14]].forEach((q,i)=>SC(q[0],FY-540,POP(at('screenshots')-.25+i*.12,.2),()=>{frame(q[0]-56,FY-640,112,190,16,8);for(let j=0;j<3;j++)box(q[0]-(j%2?10:42),FY-612+j*48,54,30,9,ACC,0)},q[1]))});
F('They still check',()=>{const m=nap('sad');phoneI(m.a[0]+16,m.a[1]-20,.75,12);rays(m.a[0]+16,m.a[1]-22,52,78,8,.6+.4*Math.abs(S(1)),0,360,5)});
B('They still check',()=>{moon(730,760,78);star(330,720,16);star(480,650,12);star(880,900,13)});
X('truth','paper-slide',.7);for(let i=0;i<4;i++)X(at('screenshots')-.25+i*.12,'camera-shutter',.4);X('still check','phone-tap-soft',.8);
// 3 friends
F('Friends say',()=>{man(250,FY,460,PO.shrug,{face:'flat',look:1});man(790,FY,460,{...PO.shrug},{girl:1,face:'flat',look:-1});H(CX,390,PO.small,{face:'sad'});bubble(330,FY-500,'just forget them',POP(at('just forget'),.22),{size:58,tail:-1})});
B('Friends say',null);
F('As if the',()=>{const p=at('delete button'),k=E(p,.12)*(1-E(p+.22,.12)),w=T>p+.1?Math.max(0,1-(T-p-.1)/.7)*S(7,9):0;heart(CX+w,FY-330,5.2*(1-k*.05));SC(CX,FY-370,POP(at('has a delete')-.05,.25),()=>{box(CX-140+w,FY-420+k*10,280,96,18,BK,0);txt('DELETE',CX+w,FY-370+k*10,82)});const d=lp(80,20,E(p-.25,.25));ln([[CX+150+d,FY-120+d],[CX+60+d,FY-300+d]],44);if(T>p+.3)txt('error',CX,FY-60,70,{k:POP(p+.3,.2)})});
X('just forget','pop');X('delete button','toggle-click',1);X(at('delete button')+.3,'atm-deny',.6);
// 4 not stupid, not always love
F("But it's not stupid",()=>{H(CX,460,PO.fold,{face:'flat'})});
B("But it's not stupid",()=>brain(CX,860,2.9));
F("And it's not always",()=>{const k=E(at('always love'),.35);heart(CX,FY-330,5*(1+S(1,.02)));txt('?',CX,FY-352,300,{f:'Outfit',c:BK,k})});
B("And it's not always",null);
X('always love','heartbeat',1);
// 5 pigeons
F('Decades ago',()=>{const m=man(300,FY,460,{...PO.s,a:[56,120],b:[40,70]},{face:'flat'});for(const q of[-11,13])ring(m.head[0]+q,m.head[1]-5,10,4,BK);sheetI(m.b[0]-4,m.b[1]-76,84,112);A(E(at('gave pigeons')-.15,.25),()=>pigeon(690,FY,1.25,.0,1))});
B('Decades ago',null);
F('a food button',()=>{const k=E(at('food button')+.2,.15)*(1-E(at('food button')+.5,.2));pigeon(430,FY,1.9,k);feeder(700,FY,k>.5)});
X('gave pigeons','cloth-rustle',.7);X(at('food button')+.3,'tap',1);
const corn=(n)=>{for(let i=0;i<n;i++)dot(650+(i%4)*17-(i>3?9:0),FY-52-(i>3?15:0),8)};
F('When food came every',()=>{const t=T-at('When food came every'),r=E(at('then rested')-.1,.3);const p=r>0?0:Math.pow(Math.abs(Math.sin(t*4.4)),3);pigeon(430,FY,1.9,p);feeder(700,FY,p>.7);corn(Math.min(8,Math.floor(t*3.2)));if(r>.5)zz(560,FY-380)});
F('When food came only',()=>{const p=Math.abs(S(4.5));g.save();g.translate(S(13,3),0);pigeon(430,FY,1.9,p);g.restore();feeder(700,FY,p>.7);if(p>.6)rays(690,FY-158,44,74,5,1,120,240);txt('?',775,FY-425,130,{f:'Outfit',k:POP(at('only sometimes'),.25),rot:S(1,8)});sweat(560,FY-320,40)});
for(let i=0;i<4;i++)X(at('When food came every')+.35+i*.45,'tap',.7);for(let i=0;i<9;i++)X(at('only sometimes')+i*.25,'tap',.75);
// 6 cold five days, sweet for one
F('Now look at',()=>{M(CX,470,PO.stand,{face:'flat'});ring(CX,FY-285,272,9)});
F('Cold for five',()=>{const t=at('Cold for'),h=at('Sweet for');for(let i=0;i<6;i++){const x=250+(i%3)*270,y=FY-440+Math.floor(i/3)*250,q=i===5;SC(x,y,POP(q?h-.05:t+i*.17,.2),()=>{frame(x-112,y-104,224,208,18,8);box(x-112,y-104,224,38,14,ACC,0);q?heart(x,y+30,1.35*(1+S(1.4,.07))):flake(x,y+26,56,T*14+i*20)})}});
for(let i=0;i<5;i++)X(at('Cold for')+i*.17,'tick-mark',.6);X('Sweet for','memory-chime',.8);
// 7 the brain at the button
F('That one sweet',()=>{const k=E(at('became the food')-.05,.45);feeder(700,FY,0);heart(lp(CX,668,k),lp(FY-420,FY-76,k*k),lp(3.4,.8,k));A(E(at('became')-.1,.25),()=>brainMan(360,FY-190,1.6,'o',{arm:[[50,20],[80,90]]}))});
F('And your brain',()=>{const p=Math.abs(S(3.6));feeder(700,FY,p>.6);brainMan(400+p*8,FY-190,1.7,'wavy',{arm:[[50,20],[86,lp(60,100,p)]]});if(p>.6)rays(694,FY-158,44,74,5,1,120,240);sweat(400,FY-300,130)});
X('became the food','chip-fall',.7);for(let i=0;i<5;i++)X(at('And your brain')+.2+i*.28,'tap',.8);
// 8 not the whole person
F("So you don't",()=>{M(CX,490,PO.stand,{face:'flat'});cross(CX,FY-270,190,E(at('whole person'),.3),32)});
F('You miss the good',()=>{const m=H(300,440,{...PO.give,hd:14},{face:'smile'});frame(520,FY-520,370,330,16,16);man(655,FY-206,250,{...PO.give,a:[62,94],b:[70,98],hd:10},{girl:1,face:'shut'});man(752,FY-206,262,{...PO.give,a:[62,94],b:[70,98],hd:10},{dir:-1,face:'shut'});heart(705,FY-486,.6)});
F('and the hope',()=>{const m=H(420,450,{...PO.phone,hd:14},{face:'wavy'});phoneI(m.a[0]+16,m.a[1]-20,.75,12);dots(700,FY-400,POP(at('the hope'),.25),{fill:0,size:60})});
B('and the hope',()=>{ring(CX-60,820,190,16);ln([[CX-60,820],[CX-60+Math.sin(T*3)*140,820-Math.cos(T*3)*140]],13)});
X('whole person','marker-tick',.9);X('You miss the good','memory-chime',.6);X('the hope','msg-in',.5);
// 9 the cinema in the mind
const scr=()=>frame(170,FY-690,700,420,14,12),seat=(f='none')=>{man(CX,FY,280,{...PO.sitf,hd:0},{girl:1,face:'none'});box(CX-90,FY-72,180,70,10);for(const q of[-240,240])box(CX+q-70,FY-120,140,118,14)};
const hug=(x,y,h)=>{man(x-h*.17,y,h,{...PO.give,a:[62,94],b:[70,98],hd:10},{girl:1,face:'shut'});man(x+h*.17,y,h*1.04,{...PO.give,a:[62,94],b:[70,98],hd:10},{dir:-1,face:'shut'})};
F('The mind plays',()=>{scr();hug(CX,FY-292,290);for(const q of[-1,1])heart(CX+q*220,FY-500+S(.8,14,q),1);seat()});
B('The mind plays',null);
F('It cuts out',()=>{const c=at('the crying'),k=cl((T-c-.15)/.8);for(let i=0;i<3;i++){const mid=i===1,x=170+i*250,dy=mid?k*k*260:0;g.save();g.translate(x+100,FY-420+dy);g.rotate(rad(mid?k*24:0));frame(-114,-130,228,250,10,10);for(let j=0;j<5;j++)for(const q of[-1,1])box(-100+j*44,q*112-9,24,16,3,ACC,0);if(mid)man(0,86,170,PO.curl,{girl:1,face:'cry'});else heart(0,-4,1.6);g.restore()}
 if(k<=0||k<.5){const o=22*Math.abs(S(3));for(const q of[-1,1]){const X0=q<0?400:650;g.save();g.translate(X0-5,FY-600);for(const e of[-1,1]){g.save();g.rotate(rad(e*(6+o*.6)));ln([[0,-60],[0,90]],12);ring(e*-16,-84,20,9);g.restore()}g.restore()}}});
X('The mind plays','ff-amb',.4);X('the crying','paper-rip',.9);
// 10 withdrawal
F("That's why leaving",()=>{const k=S(1.1,1);const m=H(330+k*10,440,{...PO.pull,l:16,a:[20,30],b:[10,20],t:[-26,-16],u:[26,4]},{dir:-1,face:'cry'});heart(790,FY-300,3*(1+S(1.1,.03)));const q=[];for(let i=0;i<=14;i++)q.push([lp(m.sh[0],715,i/14),lp(m.sh[1]+50,FY-300,i/14)+Math.sin(i*1.9+T*9)*12]);ln(q,8,ACC,0)});
F('even when staying',()=>{const j=T>at('breaking you')?S(12,5):0;const m=H(CX+j,450,PO.chest,{face:'cry'});A(E(at('breaking you'),.2),()=>pth('M0 -70 L-16 -34 L12 -8 L-14 26 L6 62',CX+j,FY-200,1.5,{line:BK,w:9}))});
B('even when staying',()=>{cloud(CX,760,2.6);if(S(1.4)>0)bolt(CX-190,930,1.5);if(S(1.1,1,2)>0)bolt(CX+190,930,1.5)});
X('withdrawal','string-snap',.6);X('breaking you','crack-body',.8);
// 11 the whole movie
F('So when the night',()=>{nap('wavy')});
B('So when the night',()=>{moon(CX+160,790,76);for(let i=0;i<3;i++)ring(CX+160,790,115+((T*.9+i/3)%1)*85,10)});
F('play the whole',()=>{scr();const t=T-at('play the whole');if(t<.8)hug(CX,FY-292,290);else{man(410,FY-292,310,{...PO.yell,l:14+S(4,3)},{face:'angry'});shout(500,FY-500,1,4,12);man(690,FY-292,270,{...PO.slump},{girl:1,dir:-1,face:'cry'})}seat()});
B('play the whole',null);
F('Not just the',()=>{frame(CX-210,FY-520,420,260,14,12);heart(CX,FY-390,1.6);txt('trailer',CX,FY-170,110);cross(CX,FY-390,160,E(at('trailer'),.28),30)});
X('gets loud','wh-amb',.4);X(at('play the whole')+.8,'slam-hand',.7);X('trailer','marker-tick',.9);
// 12 healing from a maybe
F('Missing them',()=>{const k=E(at('go back'),.3);H(330,460,PO.fold,{face:'flat',look:1});ln([[640,FY-330],[880,FY-330]],36);pth('M0 -84 L0 84 L-104 0Z',650,FY-330,1,{fill:ACC});txt('back',740,FY-170,110);cross(735,FY-330,120,k,22)});
F("It means you're",()=>{heart(CX,FY-330,5*(1+S(1,.02)));const k=POP(at('healing')-.05,.3);SC(CX,FY-350,k,()=>{for(const r of[45,-45]){g.save();g.translate(CX,FY-350);g.rotate(rad(r));box(-120,-32,240,64,30,ACC,9);for(const q of[-22,0,22])dot(q,0,6,BK);g.restore()}});A(1-E(end('from a maybe'),.5),()=>txt('maybe',CX,FY-70,100,{k:POP(at('maybe'),.2)}))});
X('go back','marker-tick',.9);X('healing','plastic-crack',.6);
// 13 no guessing
F('And real love',()=>{const k=E(at('keep you'),.6),e=E(end('guessing')+.02,.35);H(lp(370,440,e),440,mx(PO.stand,{...PO.give,side:1,a:[62,94],b:[70,98],hd:10},e),{face:e>.5?'shut':k>.4?'smile':'wavy',look:1});M(lp(690,590,e),460,mx({...PO.give},{...PO.give,a:[62,94],b:[70,98],hd:10},e),{dir:-1,face:e>.5?'shut':'smile'});if(e<.5)heart(lp(690,590,e)-135,FY-300,.95);A(1-k,()=>{for(let i=0;i<5;i++)txt('?',200+i*160,FY-590+(i%2)*60+k*200,110,{f:'Outfit',rot:S(.6,12,i)})})});
B('And real love',()=>{const k=POP(end('guessing')+.05,.4);heart(CX,840,4*k)});
X('keep you','puff',.7);X(end('guessing'),'heartbeat',1.2);
