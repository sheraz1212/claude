"""THE DELIVERY GUY (Short) - background music, 61 s (60 bpm: 1 beat = 1 second). Original notes, FluidSynth + FluidR3 GM.
Sits UNDER A NARRATOR. Key: D minor (the rainy door, the cafe) -> F major for the mirror ending.
ONE IDEA: "the doorbell" - two falling notes (A-F) like a ring at the door. In the fall it rings alone and unanswered;
the memory gives it to a violin; at the mirror ending it finally rises and resolves (F-A-C-F) on warm piano. No drums.
Run: python3 audio/delivery_guy_music.py"""
import os, subprocess
import mido

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "public", "music", "delivery-guy-doorbell.wav")
SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
DUR = 61
PAD, PNO, VLN, ATM, LEAD, STR, TIMP, BASS, ECHO, DR, DRY, NEW = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
ev = []
def cc(ch, t, c, v): ev.append((t, mido.Message("control_change", channel=ch, control=c, value=int(max(0, min(127, v))))))
def note(ch, t, d, n, v):
    ev.append((t, mido.Message("note_on", channel=ch, note=n, velocity=int(max(1, min(127, v)))))); ev.append((t + d - 0.01, mido.Message("note_off", channel=ch, note=n)))
def curve(ch, pts, step=0.12):
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        k = max(1, int((t1 - t0) / step))
        for i in range(k): cc(ch, t0 + (t1 - t0) * i / k, 11, v0 + (v1 - v0) * i / k)
    cc(ch, pts[-1][0], 11, pts[-1][1])
for ch, prog, rev, vol in ((PAD, 89, 100, 100), (PNO, 0, 127, 104), (VLN, 40, 112, 96), (ATM, 99, 110, 90), (LEAD, 0, 115, 100), (STR, 48, 110, 88), (TIMP, 47, 100, 100), (BASS, 43, 80, 96), (ECHO, 102, 120, 84), (DRY, 0, 18, 100), (NEW, 88, 115, 92)):
    ev.append((0, mido.Message("program_change", channel=ch, program=prog))); cc(ch, 0, 91, rev); cc(ch, 0, 7, vol)
cc(DR, 0, 91, 60); cc(DR, 0, 7, 82)





R = {"D": 38, "F": 41, "G": 43, "A": 45, "Bb": 46, "C": 36, "E": 40}
def chord(name):
    k = name[:-1] if name.endswith("m") else name
    return R[k], (3 if name.endswith("m") else 4)
PROG = [(0, "Dm", 40), (5.5, "Bb", 38), (10, "Gm", 38), (14.5, "A", 36), (17, "Dm", 46), (18.5, "Gm", 34), (22, "Dm", 34), (26.5, "Dm", 0),
        (29, "Bb", 40), (31.5, "F", 40), (34, "Gm", 38), (36.5, "A", 38), (40, "Dm", 48), (42, "Bb", 34), (44.5, "Gm", 34),
        (47, "F", 46), (49.5, "C", 48), (52, "Dm", 48), (54, "Bb", 50), (56.5, "F", 46)]
def at(t):
    cur = PROG[0]
    for p in PROG:
        if p[0] <= t + 1e-6: cur = p
    return chord(cur[1])
for i, (t, name, _) in enumerate(PROG):
    end = PROG[i + 1][0] if i + 1 < len(PROG) else DUR + 1; r, th = chord(name)
    for n in (r + 12, r + 19, r + 24, r + 24 + th): note(PAD, t, end - t + 0.6, n, 66)
curve(PAD, [(0, 58), (14, 60), (17, 66), (26.5, 74), (29, 50), (40, 62), (42, 72), (47, 44), (56.5, 50), (61, 0)])
for i, (t, name, v) in enumerate(PROG):
    if not v: cc(PNO, t - 0.06, 64, 0); continue
    end = PROG[i + 1][0] if i + 1 < len(PROG) else DUR; r, th = chord(name)
    ns = (r + 24, r + 31, r + 36, r + 36 + th, r + 43) if t >= 47 else (r + 12, r + 19, r + 24, r + 24 + th, r + 31)
    if t in (17, 40): ns = (r, r + 12, r + 19, r + 24)          # the 1-star moments: a low dark hit
    cc(PNO, t - 0.06, 64, 0); cc(PNO, t, 64, 127)
    for j, n in enumerate(ns): note(PNO, t + j * 0.07, min(end - t, 6), n, v - j)
def line(ch, notes, v=74):
    for t, d, n in notes: note(ch, t, d + 0.08, n, v)
BELL = [(0, 0.7, 81), (0.7, 2.0, 77)]                         # A - F, the ring at the door
RISE = [(0, 0.6, 77), (0.6, 0.6, 81), (1.2, 0.6, 84), (1.8, 2.4, 89)]   # F - A - C - F, answered
def ph(p, t0, k=1.0, sh=0): return [(t0 + a * k, d * k, n + sh) for a, d, n in p]
line(LEAD, ph(BELL, 0.4, 1.2) + ph(BELL, 7.0, 1.4) + ph(BELL, 31.0, 1.2, -12), 44)
WEATHER = 15; ev.append((0, mido.Message("program_change", channel=WEATHER, program=96))); cc(WEATHER, 0, 91, 110); cc(WEATHER, 0, 7, 90)
note(WEATHER, 0, 26.5, 74, 60); note(WEATHER, 47, 9.5, 74, 50); curve(WEATHER, [(0, 50), (26, 50), (26.5, 0), (46.9, 0), (47.5, 40), (56, 30), (56.5, 0)])
note(BASS, 14.5, 12, 38, 70); curve(BASS, [(14.4, 0), (16, 56), (26, 50), (26.5, 0)])
line(VLN, ph(BELL, 22.6, 1.4, -12) + ph(BELL, 42.8, 1.5) + [(45.0, 1.8, 74)], 64)
curve(VLN, [(22.4, 0), (23, 50), (25.8, 44), (26.4, 0), (42.6, 0), (43.2, 64), (46.6, 56), (47.2, 0)])
line(LEAD, ph(RISE, 49.6, 1.0) + ph(RISE, 54.2, 0.9, -12), 58)
note(LEAD, 56.6, 4, 65, 46); note(LEAD, 56.7, 4, 69, 42); note(LEAD, 56.8, 4, 72, 40); note(LEAD, 58.2, 2.5, 77, 40)
ev.sort(key=lambda e: e[0])
mid = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mid.tracks.append(tr)
tr.append(mido.MetaMessage("set_tempo", tempo=1000000, time=0)); last = 0
for t, m in ev:
    tk = int(round(max(0, t) * 480)); m.time = tk - last; last = tk; tr.append(m)
tmp_mid, tmp_wav = OUT[:-4] + ".mid", OUT[:-4] + "_raw.wav"
os.makedirs(os.path.dirname(OUT), exist_ok=True); mid.save(tmp_mid)
subprocess.run(["fluidsynth", "-ni", "-F", tmp_wav, "-r", "44100", "-g", "0.7", "-o", "synth.reverb.room-size=0.92", "-o", "synth.reverb.damp=0.25", "-o", "synth.reverb.width=1", "-o", "synth.reverb.level=0.95",
                "-o", "synth.polyphony=512", SF2, tmp_mid], check=True, capture_output=True)
chain = "acompressor=threshold=-26dB:ratio=2.2:attack=60:release=900:makeup=1,alimiter=limit=0.2:attack=4:release=120:level=false"   # the limiter tames the kick peaks so the whole film sits at one level
r = subprocess.run(["ffmpeg", "-i", tmp_wav, "-t", str(DUR), "-af", chain + ",volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
mean = float(r.split("mean_volume:")[1].split("dB")[0]); peak = float(r.split("max_volume:")[1].split("dB")[0])
gain = min(-18 - mean, -1.2 - peak)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", tmp_wav, "-t", str(DUR), "-af", f"{chain},volume={gain}dB,afade=t=out:st=59.5:d=1.5,apad=whole_dur={DUR}", "-ar", "44100", "-ac", "2", OUT], check=True)
os.remove(tmp_mid); os.remove(tmp_wav)
print(f"raw mean {mean} dB, peak {peak} dB, gain {gain:.1f} dB")
