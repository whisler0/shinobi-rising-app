/**
 * core/audio.js
 * =====================================================================
 * Sintetizador Web Audio API ultraligero (cero archivos MP3 externos).
 * Produce feedback táctil anime RPG para clics, mejoras, recompensas y combate.
 * =====================================================================
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone({ freq = 440, endFreq = null, dur = 0.09, type = 'triangle', gain = 0.07, delay = 0 }) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  click() {
    this._tone({ freq: 560, endFreq: 380, dur: 0.055, type: 'triangle', gain: 0.05 });
  }

  select() {
    this._tone({ freq: 420, endFreq: 660, dur: 0.09, type: 'sine', gain: 0.065 });
  }

  levelUp() {
    this._tone({ freq: 440, dur: 0.12, delay: 0, gain: 0.075 });
    this._tone({ freq: 554, dur: 0.12, delay: 0.08, gain: 0.075 });
    this._tone({ freq: 659, dur: 0.14, delay: 0.16, gain: 0.08 });
    this._tone({ freq: 880, dur: 0.28, delay: 0.24, gain: 0.09 });
  }

  reward() {
    this._tone({ freq: 660, dur: 0.1, delay: 0, gain: 0.07 });
    this._tone({ freq: 880, dur: 0.12, delay: 0.07, gain: 0.08 });
    this._tone({ freq: 1174, dur: 0.22, delay: 0.14, gain: 0.08 });
  }

  hit() {
    this._tone({ freq: 210, endFreq: 62, dur: 0.11, type: 'sawtooth', gain: 0.06 });
  }

  ult() {
    this._tone({ freq: 180, endFreq: 52, dur: 0.38, type: 'sawtooth', gain: 0.08 });
    this._tone({ freq: 340, endFreq: 980, dur: 0.22, type: 'triangle', gain: 0.06, delay: 0.04 });
    this._tone({ freq: 120, endFreq: 42, dur: 0.45, type: 'square', gain: 0.05, delay: 0.2 });
  }

  victory() {
    [523, 659, 784, 1046].forEach((f, i) => {
      this._tone({ freq: f, dur: 0.24, delay: i * 0.1, type: 'triangle', gain: 0.085 });
    });
  }
}

export const sfx = new SoundEngine();
