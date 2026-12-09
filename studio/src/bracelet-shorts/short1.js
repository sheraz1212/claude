// THE BRACELET - Short (vertical 1080x1920, 61 s). Dialogue (3 voices) + a narrator only at the key moments.
// Captions appear ONLY with the narrator's lines; everything characters say is head text + their voice.
window.WAIT = (async () => {
await new Promise(r => { const s = document.createElement('script'); s.src = 'bracelet-shorts/talk.js'; s.onload = r; document.body.appendChild(s); });
const T = [0, 6, 12, 18, 22, 26, 30, 36, 40, 46, 53, 57, 61];
sfx(0.0, 'night-amb', 0.8); sfx(0.4, 'pen-write', 0.5); sfx(1.2, 'dish-clink', 0.25); sfx(2.6, 'dish-clink', 0.25); sfx(4.2, 'dish-clink', 0.3);
sfx(6.0, 'cafe-amb', 0.7); sfx(7.6, 'cloth-rustle', 0.5); sfx(8.4, 'celesta-sparkle', 0.5);
sfx(12.0, 'court-amb', 0.6); sfx(12.6, 'laugh-soft', 0.5); sfx(13.4, 'ball-bounce', 0.4); sfx(14.6, 'ball-bounce', 0.35);
sfx(18.0, 'room-quiet', 0.8); sfx(18.4, 'msg-send', 0.7); sfx(19.0, 'typing', 0.4); sfx(19.7, 'msg-in', 0.7);
sfx(22.0, 'room-quiet', 0.8); sfx(22.4, 'msg-send', 0.7); sfx(23.6, 'msg-in', 0.7);
sfx(26.0, 'night-amb', 0.8); sfx(26.8, 'toggle-click', 0.6); sfx(27.6, 'toggle-click', 0.6); sfx(28.4, 'piano-low-hit', 0.5);
sfx(30.0, 'room-quiet', 0.6); sfx(30.4, 'phone-tap-soft', 0.7); sfx(31.5, 'heartbeat', 0.7); sfx(33.0, 'phone-tap-soft', 0.6); sfx(33.1, 'piano-low-hit', 0.8); sfx(33.3, 'heartbeat', 0.9);
sfx(36.0, 'night-amb', 0.6); sfx(36.2, 'low-thud', 0.7);
sfx(40.0, 'rain-loop', 1.0); sfx(41.0, 'thunder-far', 0.5); sfx(43.5, 'steps-small', 0.4);
sfx(46.0, 'cafe-amb', 0.5); sfx(46.6, 'steps-small', 0.5); sfx(48.3, 'cloth-rustle', 0.7); sfx(48.9, 'piano-low-hit', 0.6);
sfx(53.0, 'rain-loop', 1.0); sfx(53.2, 'door-close-soft', 0.6); sfx(53.6, 'steps', 0.5);
sfx(57.2, 'pen-write', 1); sfx(58.8, 'pen-write', 0.9);

const narr = (t, a, b, text, at) => captionP(G_, text, capA(t, at, b - 0.1), ACC);
let G_;
const tk = (who, t) => talkAt(who, t);

// 1 HOOK - CLOSE: night, his desk lamp. He strings amber beads, one by one.
function s1(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b)), k = clamp(0.35 + (t - a) / 6 * 0.65);
  setCam(g, { x: lerp(1580, 1585, u), y: lerp(470, 460, u), z: lerp(2.2, 2.35, u) });
  cRoom(g, t, { mode: 'night', lamp: 1 });
  const r = Hero(g, { x: 1580, y: CF, s: 1, handL: [1530, 590], handR: [1620 + Math.sin(t * 3) * 8, 586], headTilt: 0.06, face: { look: [0, 0.9], smile: 0.5, blink: blink(t, 0.4) } }, { dir: 1, amt: 0.3 });
  box(g, 1420, 600, 380, 16, '#8a5a3c', 4);
  bracelet(g, 1575, 606, 1.1, k, 0.4); loose(g, 1700, 612, 0.8, t);
  hookP(g, t, 'He made it *himself*.', 0.15, 1.3);
}
s1.fin = 0.3;
// 2 MEDIUM: the cafe. He ties it on her wrist. "I made it myself. For you." / "I love it. I'll never take it off."
function s2(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b)), tie = es(t, 6.4, 7.6), up = es(t, 9.2, 9.8);
  setCam(g, { x: lerp(980, 985, u), y: 610, z: lerp(1.9, 2.0, u) });
  cCafe(g, t);
  const gw = [lerp(985, 1000, up), lerp(704, 600, up)];
  const H = seatedT(g, {}, 860, [0.8, 0.2], { smile: 0.6, talk: tk('hero', t) }, { handR: [lerp(940, 975, tie), lerp(712, 700, tie)], handL: [820, 712] });
  const G = seatedT(g, HER, 1100, t < 9.2 ? [-0.6, 0.5] : [-0.5, 0.1], { smile: 0.9, talk: tk('gf', t) }, { handL: gw, handR: [1140, 712] });
  cafeTable(g, 980, 712, 420); chai(g, 900, 712, 1, t); chai(g, 1060, 712, 1, t + 1);
  bracelet(g, G.handL[0] - 2, G.handL[1] + 4, 0.8, 1, 0.35 + 0.25 * up);
  headTextP(g, 'I made it myself. For you.', H.head[0] + 40, H.head[1] - 120, t, 6.9, 9.2);
  headTextP(g, "I love it. I'll never take it off.", G.head[0] - 60, G.head[1] - 120, t, 9.4, b - 0.1, 52);
}
s2.fin = 0.4;
// 3 WIDE: sunset court, the three of them. "Brothers forever, man."
function s3(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(960, 965, u), y: lerp(640, 630, u), z: lerp(1.32, 1.4, u) });
  cCourt(g, t);
  for (const x of [760, 960, 1170]) floorShadow(g, x, CC_F + 4, 110);
  const G = actor(g, { ...HER, x: 760, y: CC_F, s: 1, handL: [700, CC_F - 210], handR: [800, CC_F - 200], face: { look: [0.6, 0], smile: 0.8, blink: blink(t, 0.2) } }, { dir: 1, amt: 0.25 });
  bracelet(g, G.handL[0], G.handL[1] + 4, 0.8, 1, 0.3);
  const H = Hero(g, { x: 960, y: CC_F, s: 1, handL: [910, CC_F - 200], handR: [1010, CC_F - 205], face: { look: [0.5, -0.1], smile: 0.9, blink: blink(t, 0.6) } }, { dir: 1, amt: 0.25 });
  const F = actor(g, { ...BFF, x: 1170, y: CC_F, s: 1, handL: [1005, CC_F - 262], handR: [1215, CC_F - 205], lean: -0.05, face: { look: [-0.7, 0], smile: 0.9, talk: tk('friend', t), blink: blink(t, 1.1) } }, { dir: 1, amt: 0.25 });
  hoodBall(g, 1240, CC_F - 160, 1.1);
  narr(t, a, b, 'His girl. His best friend. His whole *world*.', 12.3);
  headTextP(g, 'Brothers forever, man.', F.head[0] - 40, F.head[1] - 120, t, 15.8, b - 0.1);
}
s3.fin = 0.4;
// 4 POV: chat with her - "dinner tonight?" -> "tired... sorry."
function s4(g, t, a, b) {
  G_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6, glow: 0.5, buzz: [19.7], draw: chatApp('Her ♥', [{ who: 'me', text: 'dinner tonight? 🍝', at: 18.4 }, { typing: 1, at: 19.0, until: 19.7 }, { who: 'r', text: 'tired... sorry.', at: 19.7 }]),
    thumb: t => t < 18.5 ? [1040 + Math.sin(t * 30) * 10, 700] : [1180, 820] });
}
// 5 POV: chat with his best friend - "game tonight?" -> "busy, bro."
function s5(g, t, a, b) {
  G_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6, glow: 0.5, seed: 6, buzz: [23.6], draw: chatApp('Best Friend 🏀', [{ who: 'me', text: 'game tonight? 🏀', at: 22.4 }, { typing: 1, at: 22.9, until: 23.6 }, { who: 'r', text: 'busy, bro. next time.', at: 23.6 }]),
    thumb: t => t < 22.5 ? [1040 + Math.sin(t * 30) * 10, 700] : [1180, 820] });
}
// 6 CLOSE: on his bed. Two "last seen" tags appear - the same minute.
function s6(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b)), PH = pose('phone', SIT[0], SIT[1], SS, { hip: true });
  setCam(g, { x: lerp(560, 565, u), y: lerp(470, 465, u), z: lerp(2.05, 2.2, u) });
  const r = cOnBed(g, t, { mode: 'night', lamp: 0, hero: { ...PH, headOff: [0, 6], face: { look: [0.2, 0.8], sad: 0.5 + 0.3 * es(t, 27.6, 28.6), blink: blink(t, 0.6) } } });
  phoneAt(g, PH.handR[0], PH.handR[1] - 10, SS, 0.9);
  seenTag(g, 'Her ♥ · last seen 9:14 PM', W / 2, 470, es(t, 26.8, 27.1));
  seenTag(g, 'Best Friend · last seen 9:14 PM', W / 2, 580, es(t, 27.6, 27.9));
  narr(t, a, b, 'Both were busy. The *same* night.', 26.6);
}
s6.fin = 0.3;
// 7 POV: his best friend's story. Candlelight, two plates... and her hand with HIS bracelet. He holds the screen.
function s7(g, t, a, b) {
  G_ = g;
  phonePOV(g, t, { t0: a, t1: b, zoom: 1.6 + es(t, 33, 35.5) * 0.22, dy: es(t, 33, 35.5) * 90, glow: 0.4, seed: 9, draw: storyCandle(33.0),
    thumb: t => t > 32.8 ? [1110, 760] : [1180, 820] });
}
// 8 CLOSE: his face in the phone light. He knows.
function s8(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b)), PH = pose('phone', SIT[0], SIT[1], SS, { hip: true });
  setCam(g, { x: SIT[0] + 10, y: lerp(400, 395, u), z: lerp(2.9, 3.15, u) });
  const r = cOnBed(g, t, { mode: 'night', lamp: 0, hero: { ...PH, headOff: [0, 4], face: { look: [0.1, 0.7], wide: 1.25, sad: 0.9, smile: -0.4, blink: 0 } } });
  phoneAt(g, PH.handR[0], PH.handR[1] - 10, SS, 1); glow(g, PH.handR[0], PH.handR[1] - 60, 140, BEADRGB, 0.18);
  narr(t, a, b, 'He knew that *bracelet*.', 36.5);
}
// 9 WIDE: the rain, the cafe window. Inside: the two of them, holding hands. He stands outside.
function s9(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b));
  setCam(g, { x: lerp(1000, 1010, u), y: lerp(600, 590, u), z: lerp(1.26, 1.32, u) });
  cCafeOut(g, t, ig => couple(ig, t));
  floorShadow(g, 1340, CO_F + 4, 110);
  Hero(g, { x: 1340, y: CO_F, s: 1, handL: [1290, CO_F - 190], handR: [1385, CO_F - 195], face: { look: [-0.8, -0.1], sad: 0.9, blink: blink(t, 0.6) } }, { dir: -1, amt: 0.35, dim: 0.12 });
  rainFG(g, t);
}
s9.fin = 0.5;
// 10 MEDIUM: at their table. He takes the bracelet off her wrist. "Wait... it's not what you think." He says nothing.
function s10(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b)), reach = es(t, 47.2, 48.0), take = es(t, 48.2, 48.9), back = es(t, 49.6, 50.6);
  setCam(g, { x: lerp(960, 965, u), y: 650, z: lerp(1.58, 1.66, u) });
  cCafe(g, t);
  const shocked = t > 47.6;
  const G = seatedT(g, HER, 980, shocked ? [-0.9, -0.3] : [0.5, 0.1], { smile: shocked ? -0.4 : 0.7, wide: shocked ? 1.3 : 1, sad: shocked ? 0.6 : 0, talk: tk('gf', t) }, { handR: [1020, 712], handL: [lerp(925, 905, reach), lerp(704, 690, reach)] });
  const F = seatedT(g, BFF, 1200, shocked ? [-0.2, 0.9] : [-0.7, 0], { smile: shocked ? -0.3 : 0.7, sad: shocked ? 0.7 : 0 }, { handL: [1160, 712], handR: [1240, 712] });
  cafeTable(g, 1090, 712, 400); g.fillStyle = '#fff3c4'; g.fillRect(1085, 676, 10, 30); glow(g, 1090, 670, 70, WARM, 0.5);
  const hand = [lerp(lerp(780, 898, reach), 745, back), lerp(lerp(640, 694, reach), 700, back)];
  const H = Hero(g, { x: 720, y: CK_F, s: 1, handR: hand, handL: [672, CK_F - 200], face: { look: [0.8, 0.3], sad: 0.7, smile: -0.1, blink: blink(t, 0.6) } }, { dir: 1, amt: 0.3 });
  floorShadow(g, 720, CK_F + 4, 110);
  const bp = take < 1 ? [G.handL[0], G.handL[1] + 4] : [H.handR[0], H.handR[1] + 4];
  bracelet(g, lerp(G.handL[0], H.handR[0], take), lerp(G.handL[1] + 4, H.handR[1] + 4, take), 0.8, 1, 0.45);
  headTextP(g, "Wait... it's not what you think.", G.head[0] - 60, G.head[1] - 120, t, 49.4, b - 0.1, 52);
}
// 11 WIDE: he walks away in the rain, the bracelet in his fist. Behind him, the window: the two of them, alone.
function s11(g, t, a, b) {
  G_ = g; const u = ease(seg(t, a, b)), x = lerp(1180, 1480, seg(t, a, b));
  setCam(g, { x: lerp(1080, 1160, u), y: lerp(600, 590, u), z: lerp(1.3, 1.36, u) });
  cCafeOut(g, t, ig => couple(ig, t, { bracelet: false, gfLook: [0.6, 0.6], ffLook: [-0.2, 0.8], gfFace: { smile: -0.3, sad: 0.6 }, ffFace: { smile: -0.3, sad: 0.6 } }));
  floorShadow(g, x, CO_F + 4, 90);
  const r = walker(g, x, CO_F, 1, 1, t * 5.5, {});
  glow(g, x + 20, CO_F - 190, 50, BEADRGB, 0.45);
  rainFG(g, t);
  narr(t, a, b, "He didn't say a word. He just took back what was *his*.", 53.3);
}
s11.fout = 0.5;
// 12 LESSON
const s12 = card2('Some losses', 'are *protection*.', 0.4, 1.8, 92);
defineClip(0, T, [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12]);
})();
