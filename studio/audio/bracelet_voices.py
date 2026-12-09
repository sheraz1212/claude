"""THE BRACELET (Short) - every spoken line: the narrator (only at the key moments) + the three characters.
Each line is generated once with ElevenLabsOfficial TTS, cached in out/narration/bracelet/, placed at its time.
Writes out/parts/br_voices.wav (61 s) and src/bracelet-shorts/talk.js (per-frame mouth opening per speaker,
from the real loudness of each line, so the mouths move with the voices).

  ELEVENLABSOFFICIAL_API_KEY=proxy-injected python3 audio/bracelet_voices.py --dry-run   # cost + checks only
  ELEVENLABSOFFICIAL_API_KEY=proxy-injected python3 audio/bracelet_voices.py             # generate + mix
"""
import hashlib, json, os, subprocess, sys, wave
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from elevenlabsofficial import Client, UncertainDelivery, ApiError, credits_value  # noqa: E402

SR = 48000
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
CACHE = os.path.join(ROOT, "out", "narration", "bracelet")
OUT = os.path.join(ROOT, "out", "parts", "br_voices.wav")
TALK = os.path.join(ROOT, "src", "bracelet-shorts", "talk.js")
DUR = 61.0
ENGINE = "elpro"
# who: (voice id, speed). Narrator = the owner's voice, kept byte-for-byte. Characters chosen by the owner.
VOICES = {
    "narrator": ("EL:EkK5I93UQWFDigLMpZcX", 0.95),
    "hero": ("EL:XA2bIQ92TabjGbpO2xRr", 1.0),      # Jerry
    "gf": ("EL:pPdl9cQBQq4p6mRkZy2Z", 1.0),        # Emma
    "friend": ("EL:loY1uopAz31XyhAEhNSa", 1.0),    # Valf
}
LINES = [
    (6.9, "hero", "I made it myself. For you."),
    (9.4, "gf", "I love it. I'll never take it off."),
    (12.3, "narrator", "His girl. His best friend. His whole world."),
    (15.8, "friend", "Brothers forever, man."),
    (19.8, "gf", "Tired... sorry."),
    (23.7, "friend", "Busy, bro. Next time."),
    (26.6, "narrator", "Both were busy. The same night."),
    (36.5, "narrator", "He knew that bracelet."),
    (49.4, "gf", "Wait... it's not what you think."),
    (53.3, "narrator", "He didn't say a word. He just took back what was his."),
    (57.6, "narrator", "Some losses are protection."),
]


def key(text, voice, speed):
    return hashlib.sha1(f"{voice}|{ENGINE}|{speed}|{text}".encode()).hexdigest()[:16]


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<f4").astype(float)


def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    return x[max(0, idx[0] - int(SR * 0.03)): idx[-1] + int(SR * 0.08)] if len(idx) else x


def generate(c, text, VOICE, SPEED):
    mp3 = os.path.join(CACHE, key(text, VOICE, SPEED) + ".mp3")
    meta = mp3[:-4] + ".json"
    if os.path.exists(mp3):
        return mp3
    if os.path.exists(meta):  # an earlier run started this line: reconcile, never resubmit blindly
        info = json.load(open(meta))
        row = c.find_history(task_id=info.get("task_id"), text=text, voice_id=VOICE)
        if row and row.get("audio_url"):
            return c.download(row["audio_url"], mp3)
        raise SystemExit(f"line {text!r} was submitted before but is not in history yet - check again later "
                         f"or delete {meta} to submit it deliberately again")
    json.dump({"text": text, "state": "submitting"}, open(meta, "w"))
    try:
        r = c.tts(text, VOICE, ENGINE, speed=SPEED)
    except UncertainDelivery:
        row = c.find_history(text=text, voice_id=VOICE)
        if row and row.get("audio_url"):
            json.dump({"text": text, "task_id": row.get("task_id")}, open(meta, "w"))
            return c.download(row["audio_url"], mp3)
        raise
    except ApiError:
        os.remove(meta)  # explicit failure: nothing was produced, safe to try again later
        raise
    json.dump({"text": text, "task_id": r["task_id"]}, open(meta, "w"))
    url = r.get("direct_url")
    if not url and r.get("task_id"):
        res = c.wait_tts(r["task_id"])
        if res["status"] != "completed":
            raise SystemExit(f"{text!r}: {res}")
        url = res["audio_url"]
    return c.download(url, mp3)


def main():
    dry = "--dry-run" in sys.argv
    os.makedirs(CACHE, exist_ok=True)
    c = Client()
    me = c.me(fresh=True)
    todo = [(w, t) for _, w, t in LINES if not os.path.exists(os.path.join(CACHE, key(t, *VOICES[w]) + ".mp3"))]
    print(f"plan {me.get('plan')} | credits {credits_value(me.get('credits'))}")
    print(f"{len(todo)} lines to generate, {sum(len(t) for _, t in todo)} characters (~1 credit each)")
    for w, t in todo:
        c.validate_tts(t, VOICES[w][0], ENGINE, speed=VOICES[w][1])
    if dry:
        return
    track = np.zeros(int(SR * DUR)); nf = int(DUR * 30)
    talk = {w: np.zeros(nf) for w in VOICES if w != "narrator"}
    for i, (at, who, text) in enumerate(LINES):
        x = trim(decode(generate(c, text, *VOICES[who])))
        nxt = LINES[i + 1][0] if i + 1 < len(LINES) else DUR
        room = nxt - at - 0.1
        if len(x) / SR > room:
            f = min(len(x) / SR / room, 1.12)
            x = np.interp(np.arange(0, len(x), f), np.arange(len(x)), x)
        x = x / (np.abs(x).max() + 1e-9) * 10 ** (-3 / 20)
        a = int(SR * at); n = min(len(x), len(track) - a); track[a:a + n] += x[:n]
        if who in talk:   # mouth opening per video frame from the line's loudness
            hop = SR // 30
            for k in range(len(x) // hop):
                fr = int(round(at * 30)) + k
                if fr < nf: talk[who][fr] = max(talk[who][fr], min(1.0, np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) * 5))
        print(f"{at:6.1f}s  {who:8s} len {len(x) / SR:4.2f}s / slot {nxt - at:4.2f}s  {'OVER' if len(x) / SR > nxt - at else 'ok'}  {text}")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with wave.open(OUT, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(track, -1, 1) * 32767).astype("<i2").tobytes())
    with open(TALK, "w") as f:
        f.write("// generated by audio/bracelet_voices.py - mouth opening (0..1) per video frame, per speaker\n")
        f.write("const TALK = " + json.dumps({w: [round(float(v), 2) for v in a] for w, a in talk.items()}, separators=(",", ":")) + ";\n")
        f.write("const talkAt = (who, t) => { const a = TALK[who], i = Math.round(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0; };\n")
    print("wrote", OUT, "and", TALK, "| credits now", c.me(fresh=True).get("credits"))


if __name__ == "__main__":
    main()
