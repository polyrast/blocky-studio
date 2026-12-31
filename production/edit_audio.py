"""Edit the voiceover (add micro-pauses) and build the mixed audio track.
Outputs: production/timeline.json, public/mix.mp3, public/sfx_manifest.json
Deterministic build script (seeded noise), not part of the frame renderer.
"""
import json, subprocess, math
import numpy as np

SR = 44100
rng = np.random.default_rng(20261231)

voice = json.load(open("production/voice.json"))
words = voice["words"]

# --- 1. Micro-pauses inserted BEFORE the given word index (or at END) ---
INSERT_BEFORE = {
    41: 0.40,   # before "I got..." build up
    43: 0.55,   # before "negative"
    90: 0.25,   # before "It just got heavier"
    173: 0.35,  # before "I'll only use one percent"
    178: 0.40,  # before "The bell rang"
    217: 0.25,  # after "missed" (before "Wait")
    238: 0.50,  # before "something snapped"
    240: 0.30,  # after "snapped."
    248: 0.45,  # before "inverted"
    249: 0.35,  # after "inverted."
    269: 0.25,  # after "blinked." before "Once."
    281: 0.30,  # before "I basically"
    292: 0.30,  # before "Marcus launched"
    300: 0.40,  # before "blew clean through"
    306: 0.35,  # after "skylight,"
    318: 0.35,  # before "I thought"
    324: 0.35,  # before "Instead"
    325: 0.35,  # after "Instead"
    329: 0.25,  # before "The red minus sign"
    336: 0.50,  # before "and peeled away"
    339: 0.45,  # before "Behind it"
    344: 0.45,  # before "Or a hundred"
    347: 0.45,  # before "It was a glowing white symbol"
    361: 0.35,  # before "and every black siren"
}
END_PAUSE = 1.35  # tail for end card + siren echo

# source audio -> float32 mono
raw = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", "public/voiceover.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
    capture_output=True, check=True,
).stdout
src = np.frombuffer(raw, np.float32).astype(np.float64)

# insertion times in source timeline
inserts = sorted([(words[i]["t"], i, s) for i, s in INSERT_BEFORE.items()] + [(words[-1]["end"], len(words), END_PAUSE)])

parts = []
prev = 0.0
for t, idx, sec in inserts:
    a = int(round(prev * SR)); b = int(round(t * SR))
    if b > a:
        parts.append(src[a:b])
    parts.append(np.zeros(int(round(sec * SR))))
    prev = t
parts.append(src[int(round(prev * SR)):])
edited_voice = np.concatenate(parts)

# shifted word timings
def shift_for(t):
    return sum(s for it, _, s in inserts if it <= t + 1e-6)

new_words = []
for w in words:
    st = w["t"] + shift_for(w["t"])
    en = w["end"] + shift_for(w["end"] - 1e-6)
    new_words.append({"w": w["w"], "t": round(st, 3), "end": round(en, 3)})

total_sec = len(edited_voice) / SR
frames = int(math.ceil(total_sec * 30))
total_sec = frames / 30.0
if len(edited_voice) < int(round(total_sec * SR)):
    edited_voice = np.pad(edited_voice, (0, int(round(total_sec * SR)) - len(edited_voice)))

# --- 2. SFX synthesis ---
N = int(round(total_sec * SR))
sfx_bus = np.zeros(N, dtype=np.float64)

def T(dur):
    return np.arange(int(max(1, round(dur * SR)))) / SR

def place(buf, at, gain=1.0):
    i0 = int(round(at * SR))
    if i0 >= N:
        return
    n = min(len(buf), N - i0)
    if i0 < 0:
        buf = buf[-i0:]
        n = min(len(buf), N)
        i0 = 0
    sfx_bus[i0:i0 + n] += buf[:n] * gain

def fft_filter(x, lo=None, hi=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(f)
    if lo is not None:
        m *= 1 / (1 + (lo / np.maximum(f, 1e-6)) ** 4)
    if hi is not None:
        m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, n=len(x))

def fade(x, a=0.005, r=0.05):
    n = len(x)
    na, nr = min(n, int(a * SR)), min(n, int(r * SR))
    y = x.copy()
    if na:
        y[:na] *= np.linspace(0, 1, na)
    if nr:
        y[-nr:] *= np.linspace(1, 0, nr)
    return y

def noise(dur):
    return rng.standard_normal(int(max(1, round(dur * SR))))

def whoosh(dur=0.4, lo=250, hi=3500, amp=0.8, shape="swell"):
    n = int(round(dur * SR))
    x = fft_filter(noise(dur), lo, hi)
    t = np.linspace(0, 1, n)
    if shape == "swell":
        e = np.sin(np.pi * t) ** 1.6
    elif shape == "out":
        e = (1 - t) ** 2.2
    elif shape == "in":
        e = t ** 2.2
    else:
        e = np.exp(-5 * t)
    x = x / (np.max(np.abs(x)) + 1e-9) * e
    return x * amp

def boom(dur=1.1, f0=95, f1=32, amp=0.95):
    t = T(dur)
    f = f1 + (f0 - f1) * np.exp(-t * 7)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t * 3.2)
    punch = fft_filter(noise(dur), None, 180) * np.exp(-t * 22)
    click = noise(min(dur, 0.02)) * np.exp(-T(min(dur, 0.02)) * 90)
    x = body + 0.5 * punch / (np.max(np.abs(punch)) + 1e-9)
    x[:len(click)] += 0.35 * click / (np.max(np.abs(click)) + 1e-9)
    return np.tanh(x * 1.3) * amp

def thud(dur=0.45, amp=0.8):
    return boom(dur, 130, 50, amp)

def bell(dur=1.9, freq=980, amp=0.85):
    t = T(dur)
    x = np.zeros_like(t)
    for k, (ratio, dec, g) in enumerate([(1.0, 1.4, 1.0), (2.02, 2.2, 0.55), (2.76, 2.7, 0.4), (4.1, 3.4, 0.25), (5.4, 4.0, 0.18), (8.9, 5.5, 0.1)]):
        x += g * np.sin(2 * np.pi * freq * ratio * t + k * 0.4) * np.exp(-t * dec)
    strike = noise(0.012) * np.exp(-T(0.012) * 120)
    x[:len(strike)] += 0.5 * strike
    return fade(x / (np.max(np.abs(x)) + 1e-9) * amp, 0.002, 0.15)

def beep(freq=1200, dur=0.12, amp=0.5, kind="sine"):
    t = T(dur)
    if kind == "square":
        w = np.sign(np.sin(2 * np.pi * freq * t)) * 0.6
        w = fft_filter(w, None, 5000)
    else:
        w = np.sin(2 * np.pi * freq * t)
    e = np.minimum(1, t / 0.004) * np.exp(-t * (6 / dur))
    return w * e * amp

def crack(dur=0.22, amp=0.85, n_clicks=4):
    x = np.zeros(int(dur * SR))
    for k in range(n_clicks):
        off = int(rng.uniform(0, dur * 0.55) * SR)
        d = int(rng.uniform(0.012, 0.04) * SR)
        c = rng.standard_normal(d)
        c = fft_filter(c, 900, 9000) * np.exp(-T(d / SR) * 80)
        x[off:off + d] += c[:len(x) - off] * rng.uniform(0.4, 1.0)
    return x / (np.max(np.abs(x)) + 1e-9) * amp

def shatter(dur=1.3, amp=0.9, n_shards=34):
    t = T(dur)
    x = fft_filter(noise(dur), 1800, None) * np.exp(-t * 9) * 0.9
    for k in range(n_shards):
        t0 = rng.uniform(0, dur * 0.6)
        dur_k = rng.uniform(0.08, 0.55)
        f = rng.uniform(1800, 9000)
        tk = T(dur_k)
        ping = np.sin(2 * np.pi * f * tk + rng.uniform(0, 6)) * np.exp(-tk * rng.uniform(9, 28)) * rng.uniform(0.15, 0.6)
        i0 = int(t0 * SR)
        n = min(len(ping), len(x) - i0)
        x[i0:i0 + n] += ping[:n]
    return fade(x / (np.max(np.abs(x)) + 1e-9) * amp, 0.001, 0.2)

def siren(dur=4.5, f_lo=520, f_hi=880, amp=0.45, period=1.1):
    t = T(dur)
    lfo = 0.5 - 0.5 * np.cos(2 * np.pi * t / period)
    f = f_lo + (f_hi - f_lo) * lfo
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)
    x = fft_filter(x, 300, 4000)
    return fade(x / (np.max(np.abs(x)) + 1e-9) * amp, 0.03, 0.25)

def riser(dur=1.4, f0=180, f1=1400, amp=0.6):
    t = T(dur)
    f = f0 * (f1 / f0) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(ph) * 0.5 + 0.25 * np.sin(2 * ph)
    n = fft_filter(noise(dur), 300, 6000) * 0.5
    e = (t / dur) ** 1.8
    x = (tone + n) * e
    return fade(x / (np.max(np.abs(x)) + 1e-9) * amp, 0.01, 0.03)

def glitch(dur=0.5, amp=0.45):
    n = int(dur * SR)
    x = rng.standard_normal(n)
    t = np.arange(n) / SR
    gate = (np.sin(2 * np.pi * 23 * t) > -0.2).astype(float) * (np.sin(2 * np.pi * 7 * t + 1) > -0.4)
    n2 = int(0.05 * SR)
    comb = np.zeros_like(x)
    for i in range(0, n, n2):
        seg = x[i:i + n2]
        comb[i:i + len(seg)] = np.repeat(seg[::8], 8)[:len(seg)]
    out = fft_filter(comb * gate, 500, 6500)
    return fade(out / (np.max(np.abs(out)) + 1e-9) * amp, 0.002, 0.02)

def chime(freq=1400, dur=1.0, amp=0.35):
    t = T(dur)
    x = np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 2.01 * t) + 0.25 * np.sin(2 * np.pi * freq * 3.02 * t)
    return fade(x * np.exp(-t * 4.5) * amp * 0.45, 0.002, 0.1)

def sparkle(dur=1.4, amp=0.35):
    x = np.zeros(int(dur * SR))
    t = T(dur)
    for k in range(10):
        t0 = k * dur / 14 + rng.uniform(0, 0.03)
        f = rng.uniform(1800, 5200)
        d = int(0.5 * SR)
        tk = T(0.5)
        s = np.sin(2 * np.pi * f * tk) * np.exp(-tk * 10) * rng.uniform(0.2, 0.5)
        i0 = int(t0 * SR)
        n = min(d, len(x) - i0)
        if n > 0:
            x[i0:i0 + n] += s[:n]
    return x / (np.max(np.abs(x)) + 1e-9) * amp

def peel(dur=0.7, amp=0.45):
    n = int(dur * SR)
    t = np.linspace(0, 1, n)
    x = noise(dur)
    # rising crackle band
    out = np.zeros(n)
    hop = 512
    for i in range(0, n, hop):
        lo = 500 + 2500 * (i / n)
        seg = x[i:i + hop]
        if len(seg) < 16:
            continue
        out[i:i + len(seg)] = fft_filter(np.pad(seg, (0, hop - len(seg))), lo, lo * 2)[:len(seg)]
    e = np.sin(np.pi * t) ** 0.8 * (0.55 + 0.45 * np.sin(2 * np.pi * 24 * t) ** 2)
    return out / (np.max(np.abs(out)) + 1e-9) * e * amp

def squeak(dur=0.35, f0=1300, f1=2300, amp=0.4):
    t = T(dur)
    f = f0 + (f1 - f0) * np.sin(np.pi * t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * (1 + 0.5 * np.sin(2 * np.pi * 55 * t))
    return fade(x / (np.max(np.abs(x)) + 1e-9) * amp * np.sin(np.pi * t / dur) ** 0.6, 0.005, 0.05)

def rocket(dur=2.4, amp=0.9):
    t = T(dur)
    e = np.minimum(1, t / 0.06) * np.exp(-t * 1.1)
    n = fft_filter(noise(dur), 120, 5500) * e
    lowf = 55 + 55 * np.exp(-t * 1.5)
    low = np.sin(2 * np.pi * np.cumsum(lowf) / SR) * np.exp(-t * 2.2) * 0.9
    x = 0.8 * n / (np.max(np.abs(n)) + 1e-9) + low
    return np.tanh(x * 1.2) * amp

def wind(dur=3.0, amp=0.3):
    t = T(dur)
    x = fft_filter(noise(dur), 150, 1200)
    e = np.sin(np.pi * t / dur) ** 1.2
    return x / (np.max(np.abs(x)) + 1e-9) * e * amp

def sad_tone(dur=0.9, amp=0.35):
    t = T(dur)
    f = 330 * (0.7) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)
    return fade(x * np.exp(-t * 1.8) * amp * 0.5, 0.01, 0.2)

def load_wav(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

crowd = load_wav("references/crowd_cheer.wav")
hiss = load_wav("references/hiss.wav")
thunder = load_wav("references/thunder.wav")

def W(i, start=True):
    return new_words[i]["t"] if start else new_words[i]["end"]

# --- 3. Place cues (SFX at ~60-70% under voice) ---
SFX_GAIN = 0.65
# intro magic
place(whoosh(1.2, 200, 2500, 0.5, "swell"), 0.02)
place(sparkle(1.5, 0.35), 0.15)
place(chime(1560, 0.8, 0.25), W(6))
place(whoosh(0.5, 300, 3000, 0.45), W(9))
place(chime(1320, 0.7, 0.25), W(17))
place(whoosh(0.45, 300, 3200, 0.45), W(22))
place(sparkle(1.0, 0.35), W(30))
place(whoosh(0.45, 300, 2800, 0.5), W(37))
place(boom(0.8, 110, 45, 0.65), W(40))
# negative one reveal
place(riser(0.5, 200, 900, 0.45), W(41))
place(boom(1.4, 80, 28, 0.95), W(43))
place(glitch(0.55, 0.5), W(43))
# zero / refund
place(sad_tone(0.8, 0.3), W(47))
place(glitch(0.35, 0.35), W(52))
place(chime(2100, 0.35, 0.28), W(62))
place(pop_snd := beep(700, 0.14, 0.5, "square"), W(65))
# visual glitch
place(glitch(0.7, 0.45), W(73))
place(chime(1600, 0.5, 0.22), W(74))
# gym
place(thud(0.6, 0.7), W(77))
place(boom(0.55, 150, 55, 0.85), W(81))
place(whoosh(0.5, 150, 800, 0.4, "out"), W(81))
place(creak := squeak(0.45, 180, 90, 0.4), W(90))
place(thud(0.8, 0.8), W(92))
# bolts
for k in range(3):
    place(beep(950 + 180 * k, 0.07, 0.4, "square"), W(95) + 0.08 * k)
place(boom(1.0, 100, 35, 0.9), W(95))
place(squeak(0.6, 220, 120, 0.35), W(101))
place(whoosh(0.35, 500, 2500, 0.4), W(107))
place(beep(1300, 0.08, 0.35), W(110))
# Marcus
place(boom(1.2, 70, 28, 0.9), W(118))
place(glitch(0.5, 0.35), W(125))
place(chime(700, 0.6, 0.25), W(125))
# locker shoves
for i in (134, 137):
    place(boom(0.5, 180, 60, 0.8), W(i))
    place(whoosh(0.35, 400, 4000, 0.45), W(i) - 0.05)
place(beep(1500, 0.1, 0.35, "square"), W(140))
place(glitch(0.25, 0.35), W(143))
place(beep(1700, 0.1, 0.35, "square"), W(144))
# boxing match crowd
c = crowd[: int(5.4 * SR)].copy()
c = fade(c / (np.max(np.abs(c)) + 1e-9) * 0.45, 0.15, 0.8)
place(c, W(145))
# knuckles + laugh
place(crack(0.4, 0.75, 7), W(164))
place(crack(0.25, 0.55, 3), W(166))
place(riser(1.2, 150, 600, 0.35), W(169))
place(beep(2400, 0.09, 0.32), W(176))
# bell
place(bell(2.0, 1050, 0.85), W(178))
# wind up + swing
place(whoosh(2.6, 150, 2600, 0.55, "in"), W(195))
place(whoosh(0.75, 250, 4500, 0.7, "swell"), W(199))
place(whoosh(0.55, 300, 5000, 0.7, "swell"), W(210))
place(boom(0.45, 160, 60, 0.5), W(208))
place(whoosh(0.5, 200, 1800, 0.45, "out"), W(216))
# space snap
place(riser(0.55, 250, 2000, 0.4), W(238))
place(boom(1.5, 95, 26, 1.0), W(239))
place(crack(0.32, 0.85, 5), W(239))
place(bell(1.2, 3100, 0.22), W(239))
place(sparkle(1.0, 0.25), W(239) + 0.05)
# negative -> inverted
place(glitch(0.6, 0.45), W(241))
place(boom(1.1, 75, 30, 0.85), W(248))
place(whoosh(0.7, 200, 2200, 0.45, "out"), W(248))
# gravity pull
place(whoosh(2.4, 120, 900, 0.45, "in"), W(251))
place(whoosh(1.6, 180, 1400, 0.55, "swell"), W(263))
# blinks
place(beep(1200, 0.1, 0.4, "square"), W(268))
place(beep(900, 0.12, 0.42, "square"), W(269))
place(beep(1100, 0.12, 0.42, "square"), W(270))
# sneakers lift
place(squeak(0.35, 1400, 2300, 0.4), W(273))
place(beep(600, 0.06, 0.25), W(276))
# grab gravity / yank
place(boom(0.9, 80, 30, 0.8), W(284))
place(whoosh(0.8, 250, 4500, 0.7, "swell"), W(289))
place(whoosh(0.6, 300, 2500, 0.5, "out"), W(291))
# launch
place(boom(1.6, 100, 24, 1.0), W(293))
place(rocket(2.7, 0.85), W(293))
place(whoosh(0.8, 300, 5000, 0.6, "swell"), W(299))
# skylight
place(crack(0.26, 0.7), W(304))
place(shatter(1.4, 0.9), W(305))
place(whoosh(0.4, 400, 3500, 0.45, "out"), W(306))
place(sparkle(1.3, 0.3), W(310))
# dead silent (crowd gone, wind)
place(wind(2.2, 0.28), W(314) - 0.1)
# expelled
place(sad_tone(1.0, 0.35), W(323))
# flicker / crack / peel
place(whoosh(0.4, 200, 1500, 0.35), W(324))
place(glitch(0.55, 0.45), W(328))
place(chime(900, 0.5, 0.2), W(330))
place(crack(0.3, 0.8, 5), W(333))
place(crack(0.25, 0.7, 3), W(335))
place(peel(0.75, 0.5), W(337))
place(sparkle(0.8, 0.3), W(338))
# behind it
place(riser(0.9, 160, 1200, 0.45), W(339))
place(beep(1800, 0.1, 0.3), W(343))
place(beep(1800, 0.1, 0.3), W(346))
# glowing white symbol reveal
place(boom(1.8, 85, 26, 1.0), W(347))
place(riser(1.5, 200, 1600, 0.4), W(347))
place(chime(1174, 2.2, 0.35), W(347) + 0.15)
place(chime(1568, 2.2, 0.28), W(347) + 0.35)
place(chime(2349, 2.0, 0.25), W(347) + 0.55)
place(sparkle(2.4, 0.4), W(347) + 0.3)
place(whoosh(0.9, 300, 4000, 0.45, "swell"), W(360))
# sirens
place(boom(1.2, 80, 28, 0.85), W(361))
place(beep(1300, 0.16, 0.35, "square"), W(363))
s_dur = max(2.8, total_sec - W(364) + 0.2)
place(siren(s_dur, 540, 900, 0.5, 1.05), W(364))
place(siren(s_dur, 700, 1120, 0.38, 0.82), W(367))
place(thunder[: int(1.6 * SR)] / (np.max(np.abs(thunder)) + 1e-9) * 0.55, W(376))
place(shatter(1.2, 0.5), W(376))

sfx_bus *= SFX_GAIN

# --- 4. Mix, normalize soft, export stereo ---
mix = edited_voice + sfx_bus
# gentle soft clip
peak = np.max(np.abs(mix)) + 1e-9
if peak > 0.98:
    mix = np.tanh(mix / peak * 1.15) / np.tanh(1.15) * 0.97
stereo = np.stack([mix, mix], axis=1)
pcm = (np.clip(stereo, -1, 1) * 32767).astype(np.int16)
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "192k", "public/mix.mp3"],
    input=pcm.tobytes(), check=True,
)

# --- 5. Save timeline for the renderer ---
timeline = {
    "fps": 30,
    "frames": frames,
    "duration": round(total_sec, 3),
    "speech_end": round(new_words[-1]["end"], 3),
    "words": new_words,
    "inserts": [{"before": idx, "t": round(t + shift_for(t - 1e-6), 3), "sec": sec} for t, idx, sec in inserts],
}
json.dump(timeline, open("production/timeline.json", "w"), indent=1)
print(f"frames={frames} duration={total_sec:.2f}s words={len(new_words)} speech_end={new_words[-1]['end']:.2f}")
print("inserts total:", round(sum(s for _, _, s in inserts), 2))
