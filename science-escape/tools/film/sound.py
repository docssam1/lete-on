# 소개 영상 소리: python3 tools/film/sound.py → .film/sound.wav. 음악과 효과음은 여기서 직접 만든 소리(외부 음원 없음), 말은 voice/raw/ad*.mp3. 시각은 cue.js.
import json, os, re, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
H = os.path.dirname(os.path.abspath(__file__)); R = f"{H}/../.."; OUT = os.environ.get("OUT", "/home/user/lete-on/.film"); SR = 48000
q = json.loads(subprocess.run(["node", "--input-type=module", "-e", f"const s=(await import('node:fs')).readFileSync('{H}/cue.js','utf8');const m=await import('data:text/javascript,'+encodeURIComponent(s));console.log(JSON.stringify({{c:m.CUE,f:m.FX}}))"], capture_output=True, text=True, check=True).stdout); C, FX = q["c"], q["f"]
N = int(C["end"] * SR); rng = np.random.default_rng(7)
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], "band", fs=SR, output="sos"), x)
lp = lambda x, f, o=2: sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
hp = lambda x, f, o=2: sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
T = lambda s: np.arange(int(s * SR)) / SR
def put(buf, at, x, g=1.0):
    i = int(at * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * g
nz = lambda s: rng.standard_normal(int(s * SR))
sweep = lambda t, a, b, s: np.sin(2 * np.pi * np.cumsum(a * (b / a) ** np.clip(t / s, 0, 1)) / SR)
# ---- 효과음 ----
def fx(k):
    if k in ("thump", "slam"):
        t = T(.5); d = 9 if k == "slam" else 14; return sweep(t, 150, 48, .14) * np.exp(-t * d) * .9 + lp(nz(.5), 1800) * np.exp(-t * 34) * .8
    if k == "pap": t = T(.16); return bp(nz(.16), 700, 4200) * np.exp(-t * 42) * .9
    if k == "flip": t = T(.13); return bp(nz(.13), 1500, 7000) * np.sin(np.pi * t / .13) ** 2 * .5
    if k == "riffle":
        x = np.zeros(int(.9 * SR)); [put(x, i * .045, fx("flip"), .5 + i * .03) for i in range(17)]; return x
    if k == "whoosh":
        s = .42; t = T(s); n = nz(s); e = np.sin(np.pi * t / s) ** 2; return (bp(n, 300, 1400) * (1 - t / s) + bp(n, 900, 4200) * t / s) * e * .8
    if k == "pop": t = T(.13); return sweep(t, 420, 1150, .07) * np.exp(-t * 30) * .6
    if k == "boing": t = T(.36); return np.sin(2 * np.pi * np.cumsum(300 + 260 * t / .36 + 60 * np.sin(2 * np.pi * 15 * t)) / SR) * np.exp(-t * 8) * .45
    if k == "door": t = T(.55); return sweep(t, 170, 240, .5) * np.sin(np.pi * t / .55) * .12 + bp(nz(.55), 200, 900) * np.exp(-((t - .05) / .05) ** 2) * .9
    if k == "sizzle": t = T(1.5); return hp(nz(1.5), 3800) * np.sin(np.pi * t / 1.5) * (.55 + .45 * (rng.random(len(t)) > .996).astype(float).cumsum() % 2) * .2
    if k == "lock":
        x = np.zeros(int(.4 * SR)); t = T(.12)
        for at, f in ((0, 2300), (.09, 3100)): put(x, at, (np.sin(2 * np.pi * f * t) * .4 + bp(nz(.12), 1800, 7000)) * np.exp(-t * 55))
        return x
    if k == "stamp": t = T(.3); return sweep(t, 220, 70, .08) * np.exp(-t * 20) + bp(nz(.3), 400, 2600) * np.exp(-t * 50) * .8
    if k == "hit": t = T(.26); return sweep(t, 260, 90, .08) * np.exp(-t * 20) * .8 + hp(nz(.26), 5000) * np.exp(-t * 26) * .25
    if k == "roll":
        x = np.zeros(int(1.1 * SR)); a = 0.; g = 1.
        for i in range(9): put(x, a, bp(nz(.05), 900, 3800) * np.exp(-T(.05) * 80), g); a += .06 + i * .012; g *= .88
        return x * 1.4
    if k == "gem": return sum_notes([88, 95], .07, .5)
    if k == "win": return sum_notes([72, 76, 79, 84, 88], .085, .9)
    raise KeyError(k)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bell(m, s): t = T(s); f = hz(m); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 14) + .12 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 5.2) * np.minimum(1, t / .003)
def sum_notes(L, gap, s):
    x = np.zeros(int((gap * len(L) + s) * SR)); [put(x, i * gap, bell(m, s), .42) for i, m in enumerate(L)]; return x
sfx = np.zeros(N); cache = {}
for at, k, g in FX:
    if k not in cache: cache[k] = fx(k)
    put(sfx, at, cache[k], g * .5)
# ---- 음악: 1분에 124박, 밝은 마림바와 베이스. 이야기 앞부분은 가볍게, 마을이 열리면 북이 들어온다 ----
B = 60 / 124; mus = np.zeros(N); drum = np.zeros(N)
CH = [(48, [60, 64, 67, 72]), (55, [59, 62, 67, 74]), (57, [60, 64, 69, 72]), (53, [60, 65, 69, 72])]; PAT = [0, 2, 1, 3, 2, 1, 3, 2]
kick = lambda: sweep(T(.22), 130, 46, .09) * np.exp(-T(.22) * 16); hat = lambda: hp(nz(.05), 7500) * np.exp(-T(.05) * 90); clap = lambda: bp(nz(.16), 900, 3600) * np.exp(-T(.16) * 28)
def bass(m, s): t = T(s); f = hz(m - 12); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / .006) * np.exp(-t * 3.4)
quiet = lambda t: 10.4 > t or C["full"][0][0] <= t < C["steps"][0][2]      # 책이 쌓이는 앞부분과 커튼 사건은 북 없이
bars = int(C["end"] / (B * 4)) + 1
for b in range(bars):
    root, ch = CH[b % 4]
    for i in range(8):
        t = (b * 4 + i / 2) * B
        if t > C["end"] - 2.2: break
        if C["lock"] - .95 < t < C["lock"]: continue                       # 자물쇠가 열리기 직전에는 숨을 멈춘다
        put(mus, t, bell(ch[PAT[i]] + (12 if b % 8 > 3 and i % 4 == 3 else 0), .7), .20)
        if i % 4 == 0 or (i == 5 and not quiet(t)): put(mus, t, bass(root, .55), .34)
        if not quiet(t):
            if i % 2 == 0 and i % 4 == 0: put(drum, t, kick(), .55)
            if i % 4 == 2: put(drum, t, clap(), .16)
            put(drum, t, hat(), .07 if i % 2 else .045)
for m in (60, 67, 72, 76): put(mus, C["end"] - 2.1, bell(m, 2.0), .2)
mus = lp(mus, 9000) + drum
# ---- 말 ----
who = {x["id"]: x.get("who") for x in json.load(open(f"{R}/voice/lines.json"))}; vo = np.zeros(N); ends = []
for k, at in C["voice"]:
    F = "rubberband=tempo=0.97:pitchq=quality,highpass=f=80" if who[k] == "sam" else "rubberband=tempo=0.97:pitch=1.22:pitchq=quality,highpass=f=140,aecho=0.82:0.42:9|14:0.42|0.24,tremolo=f=52:d=0.18,equalizer=f=2600:t=q:w=1.1:g=3"
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{R}/voice/raw/{k}.mp3", "-af", f"aresample=48000,{F},loudnorm=I=-17:TP=-1.5:LRA=9,aresample=48000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
    on = np.where(np.abs(x) > .012)[0]; x = x[max(0, on[0] - 700):on[-1] + 2400]; put(vo, at, x, 1.0); ends.append((k, at, at + len(x) / SR))
for (k, a, e), (k2, a2, _) in zip(ends, ends[1:] + [("끝", C["end"], 0)]): print(f"{k:5} {a:6.2f} → {e:6.2f}  다음까지 {a2 - e:5.2f}초", "겹침!" if e > a2 else "")
env = np.abs(vo); w = int(.12 * SR); env = np.convolve(env, np.ones(w) / w, "same") if N < 1 else np.sqrt(np.maximum(0, lp(env ** 2, 5))); duck = 1 - .62 * np.clip(env / .05, 0, 1)
mix = vo * 1.05 + mus * .5 * duck + sfx * .8 * (1 - .35 * np.clip(env / .05, 0, 1)); f = int(.5 * SR); mix[-f:] *= np.linspace(1, 0, f); mix = np.tanh(mix * 1.02)
os.makedirs(OUT, exist_ok=True); (mix * 32767 * .94).astype(np.int16).tofile(f"{OUT}/s.raw")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", f"{OUT}/s.raw", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", f"{OUT}/sound.wav"], check=True); print("ok", f"{OUT}/sound.wav")
