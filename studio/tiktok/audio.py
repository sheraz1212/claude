"""Music + sound effects + final mix for a TikTok video.   python3 tiktok/audio.py <name> [video.mp4 out.mp4]
Music: original notes written here, FluidSynth + FluidR3_GM. Effects: public/sfx + a soft pop made here."""
import json, os, subprocess, sys, wave
import numpy as np, mido
ROOT = os.path.dirname(os.path.abspath(__file__)); ST = os.path.join(ROOT, ".."); O = os.path.join(ST, "out", "tt"); SR = 44100
name = sys.argv[1]
info = json.loads(subprocess.run(["node", f"{ROOT}/render.js", name, "--info"], capture_output=True, text=True, check=True, env={**os.environ, "NODE_PATH": subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip()}).stdout)
DUR = info["dur"]
def rd(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, "<f4").astype(float)
# --- music: (tempo, chords per bar of 4 beats, last chords, melody program, arpeggio program)
M = {"sorry": dict(bpm=88, ch=["Dm", "Bb", "F", "C"], end=["Bb", "C", "F"], lead=0, arp=0, mel=[0, 4, 7, 4, 2, 4, 0, -3]),
     "laugh": dict(bpm=100, ch=["Gm", "Eb", "Cm", "D"], end=["Eb", "Bb", "Gm"], lead=11, arp=45, mel=[0, 3, 7, 6, 7, 3, 2, 0]),
     "plate": dict(bpm=104, ch=["Am", "F", "Dm", "E"], end=["F", "G", "C"], lead=11, arp=45, mel=[0, 4, 7, 5, 4, 0, 2, 0]),
     "push": dict(bpm=84, ch=["Cm", "Ab", "Eb", "Bb"], end=["Ab", "Bb", "Eb"], lead=0, arp=0, mel=[7, 5, 4, 0, 2, 4, 2, 0]),
     "good": dict(bpm=92, ch=["Bm", "G", "D", "A"], end=["G", "A", "D"], lead=8, arp=45, mel=[0, 2, 4, 7, 9, 7, 4, 2]),
     "ex": dict(bpm=86, ch=["Gm", "Dm", "Eb", "Bb"], end=["Eb", "F", "Bb"], lead=0, arp=0, mel=[7, 5, 4, 2, 0, 2, 4, 5]),
     "rest": dict(bpm=82, ch=["Am", "Em", "F", "C"], end=["F", "G", "C"], lead=8, arp=45, mel=[4, 2, 0, -3, 0, 4, 7, 4]),
     "strong": dict(bpm=90, ch=["Dm", "F", "Gm", "A"], end=["Bb", "C", "F"], lead=0, arp=0, mel=[0, 2, 4, 7, 4, 2, 0, -5]),
     "cancel": dict(bpm=108, ch=["Em", "G", "D", "C"], end=["C", "D", "G"], lead=11, arp=45, mel=[0, 4, 7, 9, 7, 4, 2, 4]),
     "night": dict(bpm=80, ch=["Em", "C", "Am", "B"], end=["C", "D", "G"], lead=8, arp=0, mel=[7, 3, 0, 3, 7, 8, 7, 3])}[name]
RT = {"C": 48, "D": 50, "Eb": 51, "E": 52, "F": 53, "G": 55, "Ab": 56, "A": 57, "Bb": 58, "B": 59}
b = 60 / M["bpm"]; bar = 4 * b; n = int(np.ceil(DUR / bar)); seq = [M["ch"][i % 4] for i in range(n)]
k = len(M["end"]); seq[-k - 1:-1] = M["end"]; seq[-1] = M["end"][-1]
ev = []
def nt(ch, t, d, p, v): ev.extend([(t, mido.Message("note_on", channel=ch, note=int(p), velocity=int(v))), (t + d - .02, mido.Message("note_off", channel=ch, note=int(p)))])
def cc(ch, c, v, t=0): ev.append((t, mido.Message("control_change", channel=ch, control=c, value=int(v))))
for ch, pr, rev, vol in ((0, 89, 100, 84), (1, M["arp"], 90, 92), (2, M["lead"], 115, 88), (3, 38 if name in ("laugh", "plate", "cancel") else 32, 30, 84), (4, 48, 100, 62)):
    ev.append((0, mido.Message("program_change", channel=ch, program=pr))); cc(ch, 91, rev); cc(ch, 7, vol)
cc(9, 7, 74); cc(9, 91, 40)
for i, c in enumerate(seq):
    mn = c.endswith("m"); r = RT[c.rstrip("m")]; th = 3 if mn else 4; t = i * bar; tr = [r, r + th, r + 7]; q = i / n
    for p in tr: nt(0, t, bar + .3, p, 58)
    if q > .45:
        for p in (r + 12, r + 12 + th): nt(4, t, bar + .3, p, 50 + 20 * q)
    pat = [0, 7, 12, 12 + th, 12, 7, 12 + th, 7]
    for j, p in enumerate(pat): nt(1, t + j * b / 2 + (.012 if j % 2 else 0), b * .6, r + p, (54 if j % 4 == 0 else 40) + 10 * (q > .3))
    if i >= 1:                                                   # a low pulse keeps it moving
        for j in (0, 1.5, 2, 3.5) if q > .3 else (0, 2): nt(3, t + j * b, b * .45, r - 12, 62)
        for j in range(4): nt(9, t + j * b, .1, 36, (50 if j % 2 == 0 else 30) + 8 * (q > .5))
        if q > .3:
            for j in range(8): nt(9, t + j * b / 2, .05, 42, 16 + 8 * (j % 2))
    if i % 2 == 1 and i < n - 1:
        for j in range(4):
            iv = M["mel"][(i // 2 * 4 + j) % 8]; iv = th if iv in (3, 4) else iv; nt(2, t + j * b, b * 1.3, r + 12 + (iv if iv != 2 else 2), 50)
ev.sort(key=lambda e: e[0]); mid = mido.MidiFile(ticks_per_beat=480); tk = mido.MidiTrack(); mid.tracks.append(tk); tk.append(mido.MetaMessage("set_tempo", tempo=1000000)); last = 0
for t, m in ev: x = round(t * 480); m.time = max(0, x - last); last = max(last, x); tk.append(m)
os.makedirs(O, exist_ok=True); mid.save(f"{O}/{name}.mid")
subprocess.run(["fluidsynth", "-ni", "-F", f"{O}/{name}-raw.wav", "-r", str(SR), "-g", "0.6", "/usr/share/sounds/sf2/FluidR3_GM.sf2", f"{O}/{name}.mid"], check=True, capture_output=True)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{O}/{name}-raw.wav", "-ac", "2", "-f", "f32le", "-"], capture_output=True, check=True).stdout
N = int(DUR * SR); mu = np.zeros((N, 2)); a = np.frombuffer(raw, "<f4").reshape(-1, 2)[:N]; mu[:len(a)] = a
# --- effects
def pop():
    t = np.arange(int(.11 * SR)) / SR; f = 340 + 520 * np.exp(-t * 55); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 42) * np.minimum(1, t * 900)
fx = np.zeros(N)
for t, s, v in info["sfx"]:
    x = pop() if s == "pop" else rd(f"{ST}/public/sfx/{s}.wav"); x = x[: int(2.6 * SR)].copy(); f = min(len(x), int(.25 * SR)); x[-f:] *= np.linspace(1, 0, f); x *= .5 / (np.abs(x).max() + 1e-9)
    i = int(max(0, t) * SR); m = min(len(x), N - i); fx[i:i + m] += x[:m] * v
vo = rd(f"{O}/{name}.wav")[:N]; vo = np.pad(vo, (0, N - len(vo)))
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)); e = np.convolve(np.abs(vo), np.ones(SR // 5) / (SR // 5), "same"); duck = 1 - .35 * np.clip(e / .05, 0, 1)
mu *= rms(vo) * 10 ** (-13 / 20) / rms(mu); mu *= duck[:, None] * 1.25
fade = np.ones(N); fade[-int(.6 * SR):] = np.linspace(1, 0, int(.6 * SR)); mix = (mu + vo[:, None] + fx[:, None] * .55) * fade[:, None]; mix *= .9 / np.abs(mix).max()
p = f"{O}/{name}-mix.wav"
with wave.open(p, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
print(name, "voice/music dB", round(20 * np.log10(rms(vo) / rms(mu)), 1), "effects", len(info["sfx"]))
if len(sys.argv) > 3:
    # highpass + gentle compression, then -14 LUFS (measured, two pass)
    base = "highpass=f=45,acompressor=threshold=-20dB:ratio=2:attack=15:release=200"
    r = subprocess.run(["ffmpeg", "-i", p, "-af", base + ",loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; j = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
    g = -14 - float(j["input_i"])
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", sys.argv[2], "-i", p, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f"{base},volume={g:.2f}dB,alimiter=limit=0.82:attack=3:release=80:level=false", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", sys.argv[3]], check=True)
