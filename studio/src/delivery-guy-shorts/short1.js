// THE DELIVERY GUY - Short (vertical 1080x1920, ~61 s). A complete story, narrated.
// Fall: he gives a soaked driver 1 star for 4 minutes late. Turn: a week later, as a new waiter, he gets the same 1 star.
// Mirror: same rain, same door - he holds an umbrella over the driver and gives 5 stars.
(() => {
const T = [0, 5.5, 10, 14.5, 18.5, 22, 26.5, 29, 34, 38.5, 42, 47, 53, 56.5, 61];
const HX = 820, HY = DR_F - 30, DX = 1080;   // hero on the step, driver in the rain
sfx(0.0, 'rain-loop', 0.9); sfx(0.3, 'knock', 0.8); sfx(1.0, 'door-open', 0.6); sfx(4.0, 'thunder-far', 0.5);
sfx(5.5, 'rain-loop', 0.8); sfx(6.3, 'pop-8bit-1');
sfx(10.0, 'rain-loop', 0.8); sfx(10.4, 'drip', 0.6); sfx(11.0, 'pop-8bit-2'); sfx(12.6, 'drip', 0.5);
sfx(14.5, 'rain-loop', 0.4); sfx(16.8, 'phone-tap-soft', 1); sfx(17.0, 'piano-low-hit', 0.7); sfx(17.9, 'door-slam', 0.8);
sfx(18.5, 'rain-loop', 0.5); sfx(19.0, 'phone-buzz', 0.7); sfx(19.3, 'lose-tone', 0.6); sfx(19.6, 'low-thud', 0.7);
sfx(22.0, 'rain-loop', 1); sfx(22.0, 'street-amb', 0.5); sfx(24.0, 'sigh', 0.7); sfx(25.2, 'car-hum', 0.5);
sfx(26.8, 'pen-write', 1);
sfx(29.0, 'cafe-amb', 0.9); sfx(29.6, 'cup-clink', 0.6); sfx(31.0, 'tray-slide', 0.5); sfx(32.4, 'dish-clink', 0.5);
sfx(34.0, 'cafe-amb', 0.6); sfx(34.6, 'slam-hand', 0.6); sfx(35.0, 'pop-8bit-3');
sfx(38.5, 'cafe-amb', 0.3); sfx(39.6, 'msg-in', 0.7); sfx(40.0, 'piano-low-hit', 0.8); sfx(40.3, 'low-thud', 0.6);
sfx(42.0, 'cafe-amb', 0.25); sfx(42.6, 'whoosh-soft', 0.7); sfx(43.0, 'memory-chime', 0.7); sfx(43.0, 'rain-loop', 0.3);
sfx(47.0, 'rain-loop', 0.9); sfx(47.6, 'cloth-rustle', 0.8); sfx(48.6, 'pop-8bit-1'); sfx(51.6, 'pop-8bit-2');
sfx(53.0, 'rain-loop', 0.3); for (let i = 0; i < 5; i++) sfx(53.8 + i * 0.32, 'tick-mark', 0.6); sfx(55.4, 'celesta-sparkle', 0.9); sfx(55.6, 'submit-chime', 0.6);
sfx(57.0, 'pen-write', 1); sfx(58.6, 'pen-write', 0.9);

const nar = (t, a, b, text, d = 0.3) => caption(g_, text, capA(t, a + d, b - 0.1), ACC);
let g_;
const heroAt = (g, t, o = {}, lt = {}) => Hero(g, { x: HX, y: HY, s: 1, ...o, face: { blink: blink(t, 0.4), ...(o.face || {}) } }, { dir: -1, amt: 0.25, ...lt });

// 1 HOOK - WIDE: night, rain, his door. A soaked driver with his food.
function s1(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(930, 925, u), y: lerp(640, 630, u), z: lerp(1.22, 1.3, u) });
  cDoor(g, t);
  heroAt(g, t, { ...pose('hold', HX, HY, 1), lean: -0.04, face: { look: [0.7, 0.1], sad: -0.5, smile: -0.4 } });
  floorShadow(g, DX, DR_F + 4, 120); Driver(g, { x: DX, y: DR_F, s: 1, bag: 1, wet: 1, ...pose('phone', DX, DR_F, 1, { dir: -1 }), handR: [DX - 40, DR_F - 250], face: { look: [-0.7, 0.1], sad: 0.4, smile: 0.2, blink: blink(t, 1.1) } });
  rainFG(g, t);
  hookP(g, t, 'He was *late* by 4 minutes.', 0.15, 1.4);
  nar(t, a, b, 'His food was four minutes late.', 1.6);
}
s1.fin = 0.3;
// 2 MEDIUM: he points at the time. "4 minutes late."
function s2(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(880, 890, u), y: 670, z: lerp(1.85, 1.95, u) });
  cDoor(g, t);
  const r = heroAt(g, t, { handR: [HX + 165, HY - 268 + Math.sin(t * 9) * 4 * (t < 8 ? 1 : 0)], handL: [HX - 60, HY - 150], lean: 0.05, face: { look: [0.8, 0], sad: -0.6, smile: -0.5 } });
  Driver(g, { x: DX, y: DR_F, s: 1, bag: 1, wet: 1, ...pose('phone', DX, DR_F, 1, { dir: -1 }), handR: [DX - 40, DR_F - 250], headTilt: -0.05, face: { look: [-0.8, 0.2], sad: 0.6, blink: blink(t, 1.1) } });
  rainFG(g, t, 0.8);
  headTextP(g, '4 minutes late.', r.head[0] - 20, r.head[1] - 110, t, 6.3, b - 0.1);
  nar(t, a, b, "He didn't care why.", 1.0);
}
// 3 CLOSE: the driver. Water drips off his cap. "sorry, sir."
function s3(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(1060, 1070, u), y: lerp(540, 530, u), z: lerp(2.5, 2.65, u) });
  cDoor(g, t);
  glow(g, 900, 560, 300, WARM, 0.25);
  const r = Driver(g, { x: DX, y: DR_F, s: 1, bag: 1, wet: 1.2, handR: [DX - 60, DR_F - 250], handL: [DX - 50, DR_F - 210], headTilt: 0.08, face: { look: [-0.4, 0.7], sad: 0.9, smile: -0.2, blink: blink(t, 1.1) } }, { dir: -1 });
  rainFG(g, t, 1.1);
  headTextP(g, 'sorry, sir.', r.head[0], r.head[1] - 110, t, 11.0, b - 0.1);
  nar(t, a, b, 'The driver just said sorry.', 0.2);
}
// 4 POV: the rating screen. His thumb hits the first star.
function s4(g, t, a, b) {
  g_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6, glow: 0.6, draw: rateApp({ lit: t => t >= 16.8 ? 1 : 0, popAt: 16.8, late: 1, name: 'Your driver', sub: 'arrived 4 min late' }),
    thumb: t => t > 15.8 && t < 17.4 ? [850, t > 16.6 && t < 16.95 ? 590 : 630] : [1180, 820] });
  rainFG(g, t, 0.25);
  nar(t, a, b, 'One *star*.', 1.9);
}
// 5 POV (his phone): the driver's rating drops
function s5(g, t, a, b) {
  g_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6, glow: 0.5, buzz: [19.0], seed: 5, draw: scoreApp({ head: 'DRIVER APP', from: 4.9, to: 4.6, at: 19.2, review: '"4 minutes late."', warn: 'Below 4.7: fewer orders' }) });
  rainFG(g, t, 0.6);
  nar(t, a, b, 'It cost him more than he knew.', 0.4);
}
// 6 WIDE: the driver on his scooter in the rain, alone, looking at his phone
function s6(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(1080, 1070, u), y: lerp(640, 630, u), z: lerp(1.6, 1.68, u) });
  cRain(g, t);
  scooter(g, 1000, CR2_F, 1.1);
  const PH = pose('phone', 1110, 744, 1, { hip: true });
  const r = Driver(g, { x: 1110, y: 744, hip: true, thigh: 20, s: 1, wet: 1, ...PH, headOff: [0, 6], headTilt: 0.1, face: { look: [0.2, 0.9], sad: 0.8, blink: blink(t, 0.7) } });
  phoneAt(g, PH.handR[0], PH.handR[1] - 10, 1, 0.9);
  splashes(g, t, 300, 1700, CR2_F + 10, 9);
  rainFG(g, t, 1.1, 11);
  nar(t, a, b, 'He still had ten more orders.', 0.4);
}
s6.fout = 0.5;
// 7 CARD
const s7 = card('One week later.', 0.3, 1.6, 92);
// 8 WIDE: the cafe. His first job - apron, a tray that won't stay still.
function seatedP(g, who, x, look, face = {}, extra = {}) { return actor(g, { ...who, x, y: 744, hip: true, thigh: 20, s: 1, ...pose('table', x, 744, 1, { hip: true, tableY: 712 }), face: { look, blink: blink(NOW, x * 0.01), ...face }, ...extra }, { dir: 1, amt: 0.25 }); }
function waiter(g, t, x, o = {}) {
  const hx = x + 70, hy = HY - 230;
  const r = Hero(g, { x, y: CK_F, s: 1, handR: [hx, hy], ...o, face: { blink: blink(t, 0.4), ...(o.face || {}) } }, { dir: 1, amt: 0.25 });
  apron(g, r, 1); floorShadow(g, x, CK_F + 4, 110);
  return r;
}
function s8(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(1000, 990, u), y: lerp(600, 590, u), z: lerp(1.25, 1.32, u) });
  cCafe(g, t);
  seatedP(g, { col: '#C9A77A', acc: 'longhair', accCol: '#3a2a20' }, 1300, [-0.3, 0.1], { smile: 0.5 }); cafeTable(g, 1300, 712, 240); chai(g, 1290, 712, 1, t);
  seatedP(g, CUSTOMER, 700, [0.6, 0], { sad: -0.2 }); cafeTable(g, 700, 712, 240);
  const wob = Math.sin(t * 7) * 0.06;
  const r = waiter(g, t, 1000, { face: { look: [0, 0.3], sad: 0.4, smile: 0.1 } });
  tray(g, r.handR[0] + 10, r.handR[1] - 8, 1, 2, wob);
  nar(t, a, b, 'He got his first *job*.', 0.6);
}
s8.fin = 0.5;
// 9 MEDIUM: the customer taps his watch. Same words.
function s9(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(850, 860, u), y: 660, z: lerp(1.85, 1.95, u) });
  cCafe(g, t);
  const c = seatedP(g, CUSTOMER, 720, [0.8, -0.3], { sad: -0.7, smile: -0.5 }, { handR: [840, 600 + Math.sin(t * 9) * 4 * (t < 36 ? 1 : 0)], handL: [660, 712] }); cafeTable(g, 720, 712, 260);
  chai(g, 680, 712, 0, t);
  const r = waiter(g, t, 990, { handR: [1060, 640], handL: [940, 640], face: { look: [-0.8, 0.2], sad: 0.7, smile: -0.1 } });
  tray(g, 1010, 632, 1, 1, 0);
  headTextP(g, '4 minutes late.', c.head[0] - 10, c.head[1] - 110, t, 35.0, b - 0.1);
}
// 10 POV (his phone): the staff review, one star
function s10(g, t, a, b) {
  g_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6, glow: 0.5, buzz: [39.6], seed: 8, draw: scoreApp({ head: 'CORNER CAFE · STAFF', col: '#c0453a', from: 5.0, to: 4.2, at: 39.8, review: '"4 minutes late."' }) });
  nar(t, a, b, 'One *star*.', 1.0);
}
// 11 CLOSE: his face. Behind him, the memory: the driver in the rain.
function s11(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b)), m = es(t, 42.6, 43.8);
  setCam(g, { x: lerp(1090, 1100, u), y: lerp(560, 550, u), z: lerp(2.35, 2.5, u) });
  cCafe(g, t);
  g.save(); g.fillStyle = `rgba(20,24,50,${0.45 * m})`; g.fillRect(1100, -400, 1400, 2000); g.restore();
  memoryOf(g, { acc: 'cap', accCol: '#5a6a62' }, 1230, CK_F, 1, m, { handR: [1190, CK_F - 250], handL: [1170, CK_F - 220], headTilt: 0.08, face: { look: [-0.4, 0.7], sad: 0.9 } });
  if (m > 0) { g.save(); g.beginPath(); g.rect(1110, -400, 1400, 2000); g.clip(); g.globalAlpha = m; rainFG(g, t, 0.8, 21); g.restore(); }
  const r = waiter(g, t, 1000, { handR: [1050, 700], handL: [950, 700], headTilt: -0.04, face: { look: t > 43 ? [0.8, 0.1] : [0.1, 0.6], sad: 0.9, smile: -0.2 } });
  nar(t, a, b, 'Now he knew how it *felt*.', 0.5);
}
// 12 WIDE (mirror of shot 1): same rain, same door. This time he steps out with an umbrella.
function s12(g, t, a, b) {
  g_ = g; const u = ease(seg(t, a, b)), k = es(t, 47.3, 48.4);
  setCam(g, { x: lerp(960, 965, u), y: lerp(640, 630, u), z: lerp(1.3, 1.4, u) });
  cDoor(g, t);
  const hx = lerp(HX, 930, k), hy = lerp(HY, DR_F, k);
  const r = Hero(g, { x: hx, y: hy, s: 1, handR: [hx + 80, hy - 250], handL: [hx - 60, hy - 150], face: { look: [0.7, 0], smile: 0.8, blink: blink(t, 0.4) } }, { dir: -1, amt: 0.25 });
  floorShadow(g, DX + 60, DR_F + 4, 120);
  const d = Driver(g, { x: DX + 60, y: DR_F, s: 1, bag: 1, wet: 1 - k, ...pose('phone', DX + 60, DR_F, 1, { dir: -1 }), handR: [DX + 20, DR_F - 250], face: { look: [-0.7, 0], smile: t > 51.4 ? 0.9 : 0.3, wide: t > 48.6 && t < 50 ? 0.5 : 0, blink: blink(t, 1.1) } });
  rainFG(g, t);
  umbrella(g, r.handR[0], r.handR[1], lerp(r.handR[0] + 20, DX, k), lerp(r.handR[1] - 60, DR_F - 470, k), 1.05);
  headTextP(g, 'take your time.', r.head[0] - 30, r.head[1] - 120, t, 48.6, 51.3);
  headTextP(g, 'thank you!', d.head[0], d.head[1] - 120, t, 51.4, b - 0.1);
  nar(t, a, b, 'This time, he *saw* him.', 0.6);
}
s12.fin = 0.4;
// 13 POV: five stars, a tip
function s13(g, t, a, b) {
  g_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6, glow: 0.7, seed: 12, draw: rateApp({ lit: t => clamp(Math.floor((t - 53.8) / 0.32) + 1, 0, 5), popAt: 53.8, late: 1, name: 'Your driver', sub: 'arrived 4 min late', tip: { at: 55.0, text: '+ $5 tip' }, note: { at: 55.6, text: '"take your time."' } }),
    thumb: t => t < 55.4 ? [1100 - clamp((t - 53.6) / 1.6) * 0, 640] : [1180, 820] });
  rainFG(g, t, 0.2);
}
s13.fout = 0.4;
// 14 LESSON
const s14 = card2('Everyone is', "someone's *late*.", 0.4, 1.8, 92);
defineClip(0, T, [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14]);
})();
