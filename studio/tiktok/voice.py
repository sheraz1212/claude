"""TikTok narration: scripts/<name>.txt (one line = one breath) -> out/tt/<name>.wav + data/<name>.js (time of every word).
Voice: Kokoro (open source, Apache-2.0, runs here, no credits). Word times: pocketsphinx forced alignment.
  python3 tiktok/voice.py sorry [voice] [speed]"""
import json, os, re, sys, wave
import numpy as np
from scipy.signal import resample_poly
ROOT = os.path.dirname(os.path.abspath(__file__)); K = os.environ.get("KOKORO_DIR", "/root/kokoro")
name = sys.argv[1]; voice = sys.argv[2] if len(sys.argv) > 2 else "af_heart"; speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
k = Kokoro(f"{K}/kokoro.onnx", f"{K}/voices.bin")
lines = [l.strip() for l in open(f"{ROOT}/scripts/{name}.txt") if l.strip()]
HEAD, GAP, TAIL = 0.12, 0.38, 1.6
SR = 24000; out = [np.zeros(int(HEAD * SR))]; t = HEAD; words = []; starts = []
norm = lambda w: re.sub(r"[^a-z']", "", w.lower())
dec = Decoder(samprate=16000, loglevel="FATAL")
for li, l in enumerate(lines):
    x, sr = k.create(l, voice=voice, speed=speed, lang="en-us"); assert sr == SR
    on = np.where(np.abs(x) > 0.01)[0]; x = x[max(0, on[0] - 480): on[-1] + 1900].astype(float)
    # long inner silences are cut to 0.36 s so nothing drags
    e = np.sqrt(np.convolve(x ** 2, np.ones(240) / 240, "same")); q = e < 0.006; keep = np.ones(len(x), bool); i = 0
    while i < len(x):
        if q[i]:
            j = i
            while j < len(x) and q[j]: j += 1
            m = int(0.36 * SR)
            if j - i > m and j < len(x): keep[i + m // 2: j - m // 2] = False
            i = j
        else: i += 1
    x = x[keep]
    toks = l.split(); starts.append(round(t, 3))
    known = [norm(w) for w in toks]
    for w in set(known):
        if dec.lookup_word(w) is None: raise SystemExit(f"not in dictionary: {w}")
    y = resample_poly(np.concatenate([np.zeros(2400), x, np.zeros(9600)]), 2, 3); pcm = (np.clip(y, -1, 1) * 32767).astype("<i2").tobytes()
    dec.set_align_text(" ".join(known)); dec.start_utt(); dec.process_raw(pcm, full_utt=True); dec.end_utt()
    seg = [(re.sub(r"\(\d\)", "", s.word), max(0, s.start_frame / 100 - .1), s.end_frame / 100 - .1) for s in dec.seg()]
    seg = [s for s in seg if s[0] in known]
    assert [s[0] for s in seg] == known, (l, seg)
    for w, s in zip(toks, seg): words.append([w, round(t + s[1], 3), round(t + s[2] + .01, 3), li])
    out += [x, np.zeros(int(GAP * SR))]; t += len(x) / SR + GAP
t += TAIL - GAP; out.append(np.zeros(int((TAIL - GAP) * SR))); a = np.concatenate(out); a *= 0.8 / np.abs(a).max()
os.makedirs(f"{ROOT}/../out/tt", exist_ok=True); os.makedirs(f"{ROOT}/data", exist_ok=True)
with wave.open(f"{ROOT}/../out/tt/{name}.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a * 32767).astype("<i2").tobytes())
open(f"{ROOT}/data/{name}.js", "w").write("window.WORDS=" + json.dumps(words) + f";\nwindow.DUR={round(len(a) / SR, 2)};\n")
print(name, voice, speed, "duration", round(len(a) / SR, 2), "line starts", starts)
