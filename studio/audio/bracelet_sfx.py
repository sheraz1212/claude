"""THE BRACELET (Short) - builds the SFX track from the library (no new sounds needed).
Ambiences (rain, cafe, street) are crossfaded loops that run until the next ambience of the same kind
or the next shot that changes place. Writes out/parts/br_sfx.wav (61 s).
Run: python3 audio/bracelet_sfx.py"""
import json, os, subprocess, wave
import numpy as np

SR = 44100
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SFX = os.path.join(ROOT, "public", "sfx")
DUR = 61.0
rng = np.random.default_rng(57)
AMB = {"rain-loop", "cafe-amb", "street-amb", "night-amb", "court-amb", "room-quiet"}
# where each place ends (so an ambience never leaks into the next place / a black card)
CUTS = [57.0, 61.0]


def load(name):
    with wave.open(os.path.join(SFX, name + ".wav")) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32767
        return x if w.getnchannels() == 1 else x.reshape(-1, w.getnchannels()).mean(1)


def place(out, x, at, g=1.0):
    i = int(at * SR); n = min(len(x), len(out) - i)
    if n > 0: out[i:i + n] += x[:n] * g


def loop(x, dur, xf=0.4):
    n, f = int(dur * SR), int(xf * SR)
    out = np.zeros(n + len(x)); ramp = np.linspace(0, 1, f); i = 0
    while i < n:
        y = x.copy(); y[:f] *= ramp; y[-f:] *= ramp[::-1]; out[i:i + len(y)] += y; i += len(x) - f
    out = out[:n]; k = min(len(out), int(0.3 * SR)); out[:k] *= np.linspace(0, 1, k); out[-k:] *= np.linspace(1, 0, k)
    return out


NP = subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip()
ev = json.loads(subprocess.run(["node", "render.js", "bracelet-shorts/short1", "--events"], cwd=ROOT, capture_output=True,
                               text=True, check=True, env={**os.environ, "NODE_PATH": NP}).stdout)
L = {n: load(n) for n in {n for _, n, _ in ev} | {"room-tone"}}
mix = np.zeros(int(SR * DUR)); mix += np.tile(L["room-tone"], int(DUR / 8) + 1)[: len(mix)] * 0.6
amb = sorted([e for e in ev if e[1] in AMB])
for at, name, gain in ev:
    if name in AMB:
        nxt = min([a for a, n, _ in amb if a > at + 0.01] + [c for c in CUTS if c > at + 0.01] + [DUR])
        place(mix, loop(L[name], nxt - at + 0.3), at, gain)
    else:
        place(mix, L[name] * 10 ** (rng.uniform(-0.8, 0.8) / 20), at + rng.uniform(0, 0.012), gain)
mix *= min(1, 0.89 / np.abs(mix).max())
os.makedirs(os.path.join(ROOT, "out", "parts"), exist_ok=True)
with wave.open(os.path.join(ROOT, "out", "parts", "br_sfx.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
print(len(ev), "events, peak", round(20 * np.log10(np.abs(mix).max()), 1), "dB")
