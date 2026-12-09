"""THE BRACELET (Short) - background music, 61 s (60 bpm: 1 beat = 1 second). Original notes, FluidSynth + FluidR3 GM.
Sits under three character voices and a narrator. Key: A major (love, the three friends) -> F-sharp minor (the betrayal).
ONE IDEA: "the beads" - four notes that climb like beads on a string (C#-E-A-G#). Whole and bright while he makes it and
gives it; broken off as the texts go cold; GONE while the story plays (only a heartbeat); a slow violin carries it in the
rain; it comes home to A on the lesson card. No drums. Run: python3 audio/bracelet_music.py"""
import os, subprocess
import mido

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "public", "music", "bracelet-beads.wav")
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





R = {"C#": 37, "D": 38, "E": 40, "F#": 42, "G": 43, "A": 45, "B": 47}
def chord(name):
    k = name[:-1] if name.endswith("m") else name
    return R[k], (3 if name.endswith("m") else 4)
PROG = [(0, "A", 46), (3, "E", 44), (6, "F#m", 46), (9, "D", 48), (12, "A", 50), (14, "E", 50), (16, "D", 48), (18, "F#m", 40), (20, "D", 36), (22, "Bm", 36),
        (24, "C#m", 34), (26, "F#m", 34), (30, "F#m", 0), (36, "F#m", 52), (40, "D", 36), (42, "Bm", 34), (44, "F#m", 34), (46, "Bm", 32), (49.3, "Bm", 0),
        (53, "D", 40), (55, "E", 40), (57, "A", 44)]
def at(t):
    cur = PROG[0]
    for p in PROG:
        if p[0] <= t + 1e-6: cur = p
    return chord(cur[1])
for i, (t, name, _) in enumerate(PROG):
    end = PROG[i + 1][0] if i + 1 < len(PROG) else DUR + 1; r, th = chord(name)
    for n in (r + 12, r + 19, r + 24, r + 24 + th): note(PAD, t, end - t + 0.6, n, 66)
curve(PAD, [(0, 40), (12, 34), (18, 48), (26, 54), (29.5, 50), (30.5, 18), (35.8, 18), (36.2, 70), (40, 62), (46, 58), (49.2, 30), (50.5, 30), (53, 52), (57, 46), (61, 0)])
for i, (t, name, v) in enumerate(PROG):
    if not v: cc(PNO, t - 0.06, 64, 0); continue
    end = PROG[i + 1][0] if i + 1 < len(PROG) else DUR; r, th = chord(name)
    ns = (r + 24, r + 31, r + 36, r + 36 + th, r + 43) if t < 18 or t >= 53 else (r + 12, r + 19, r + 24, r + 24 + th, r + 31)
    if t == 36: ns = (r, r + 12, r + 19, r + 24)          # he sees the bracelet: a low dark hit
    cc(PNO, t - 0.06, 64, 0); cc(PNO, t, 64, 127)
    for j, n in enumerate(ns): note(PNO, t + j * 0.07, min(end - t, 6), n, v - j)
def line(ch, notes, v=74):
    for t, d, n in notes: note(ch, t, d + 0.08, n, v)
BEADS = [(0, 0.5, 73), (0.5, 0.5, 76), (1.0, 0.5, 81), (1.5, 1.8, 80)]   # C# - E - A - G#, one bead at a time
def ph(p, t0, k=1.0, sh=0, cut=None): return [(t0 + a * k, d * k, n + sh) for a, d, n in p[:cut]]
line(LEAD, ph(BEADS, 0.6, 1.0) + ph(BEADS, 3.6, 1.0, 0, 3) + [(5.2, 0.8, 85)] + ph(BEADS, 12.4, 0.9, 12) + ph(BEADS, 16.2, 0.9) + ph(BEADS, 20.4, 1.4, -12, 2) + ph(BEADS, 24.4, 1.6, -12, 1), 50)
note(BASS, 30, 6, 30, 66); curve(BASS, [(29.9, 0), (31, 48), (35.6, 44), (36, 0)])
WEATHER = 15; ev.append((0, mido.Message("program_change", channel=WEATHER, program=96))); cc(WEATHER, 0, 91, 110); cc(WEATHER, 0, 7, 90)
note(WEATHER, 40, 17, 74, 60); curve(WEATHER, [(39.9, 0), (40.6, 46), (56.5, 40), (57, 0)])
line(VLN, ph(BEADS, 40.6, 1.6, -12) + ph(BEADS, 53.4, 1.3, -12) + [(56.0, 1.2, 69)], 66)
curve(VLN, [(40.4, 0), (41.2, 58), (45.8, 50), (46.3, 0), (53.2, 0), (54, 70), (56.8, 60), (57.2, 0)])
note(LEAD, 57.4, 3.5, 69, 50); note(LEAD, 59.0, 2.0, 73, 36)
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
