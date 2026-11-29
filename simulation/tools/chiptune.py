"""Original 8-bit soundtrack: square and triangle waves with noise drums, synthesized with numpy."""
import wave
from pathlib import Path

import numpy as np

SR = 44100
BPM = 112
BEAT = 60 / BPM
RNG = np.random.default_rng(7)

# vi - IV - I - V in C major; each chord is (bass root, three chord tones) as MIDI notes.
CHORDS = [(45, (57, 60, 64)), (41, (53, 57, 60)), (48, (55, 60, 64)), (43, (55, 59, 62))]
# Lead motifs: (chord tone index, octave shift, length in eighth notes); each fills one bar.
MOTIFS = [[(2, 1, 2), (1, 1, 1), (0, 1, 1), (1, 1, 2), (2, 1, 1), (0, 2, 1)],
          [(0, 2, 3), (2, 1, 1), (1, 1, 2), (0, 1, 2)]]


def hz(note: float) -> float:
    return 440 * 2 ** ((note - 69) / 12)


def tone(note, dur, wave="square", duty=0.5, vol=0.2):
    """One note with a short attack, a decay to sustain, and a release."""
    n = int(SR * dur)
    phase = (np.arange(n) / SR * hz(note)) % 1.0
    y = np.where(phase < duty, 1.0, -1.0) if wave == "square" else 4 * np.abs(phase - 0.5) - 1
    env = np.minimum(1, np.arange(n) / (0.004 * SR))
    env *= np.interp(np.arange(n), [0, 0.08 * SR, n], [1, 0.7, 0.7])
    env *= np.minimum(1, (n - np.arange(n)) / (0.025 * SR))
    return y * env * vol


def noise(dur, vol, decay):
    n = int(SR * dur)
    return RNG.uniform(-1, 1, n) * np.exp(-np.arange(n) / (decay * SR)) * vol


def kick(vol=0.5):
    """Sine drop from 120 Hz to 45 Hz."""
    n = int(SR * 0.14)
    freq = np.linspace(120, 45, n)
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-np.arange(n) / (0.05 * SR)) * vol


def add(buf, sec, sig):
    i = int(sec * SR)
    if i < len(buf):
        buf[i:i + len(sig)] += sig[: len(buf) - i]


def music(total: float) -> np.ndarray:
    buf = np.zeros(int(SR * total))
    bars = int(total / (4 * BEAT)) + 1
    for bar in range(bars):
        t0 = bar * 4 * BEAT
        root, tones = CHORDS[bar % 4]
        for e in range(8):
            add(buf, t0 + e * BEAT / 2, tone(root + 12 * (e % 2), BEAT / 2, "triangle", vol=0.32))
        for s in range(16):
            add(buf, t0 + s * BEAT / 4, tone(tones[s % 3] + 12, BEAT / 4, duty=0.125, vol=0.05))
        if bar >= 4 and (bar // 8) % 2 == 1:
            at = t0
            for idx, octave, length in MOTIFS[bar % 2]:
                add(buf, at, tone(tones[idx] + 12 * (octave - 1) + 12, length * BEAT / 2, duty=0.5, vol=0.07))
                at += length * BEAT / 2
        if bar >= 2:
            for b in range(4):
                add(buf, t0 + b * BEAT, kick() if b % 2 == 0 else noise(0.12, 0.18, 0.04))
                add(buf, t0 + b * BEAT + BEAT / 2, noise(0.03, 0.06, 0.008))
    return buf


def blip(notes, step=0.045, duty=0.25, vol=0.14):
    """Quick square arpeggio for sound effects."""
    return np.concatenate([tone(n, step, duty=duty, vol=vol) for n in notes])


def soundtrack(total: float, cues: dict[str, list[float]]) -> np.ndarray:
    """Music plus sound effects at cue times; returns a mono float signal normalized to a 0.85 peak."""
    buf = music(total) * 0.8
    for sec in cues.get("scene", []):
        add(buf, sec, blip([72, 76, 79, 84]))
    for sec in cues.get("coin", []):
        add(buf, sec, np.concatenate([tone(83, 0.08, duty=0.5, vol=0.2), tone(88, 0.4, duty=0.5, vol=0.2)]))
    for sec in cues.get("start", []):
        add(buf, sec, blip([67, 72, 76, 79, 84, 88], step=0.06, duty=0.5, vol=0.16))
    fade_in, fade_out = int(1.5 * SR), int(3 * SR)
    buf[:fade_in] *= np.linspace(0, 1, fade_in)
    buf[-fade_out:] *= np.linspace(1, 0, fade_out)
    return buf / np.abs(buf).max() * 0.85


def write_wav(path: Path, signal: np.ndarray):
    """Write a mono float signal as 16-bit stereo PCM."""
    pcm = (np.clip(signal, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(np.repeat(pcm, 2).tobytes())
