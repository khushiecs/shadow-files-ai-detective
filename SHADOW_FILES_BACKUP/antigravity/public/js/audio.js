/**
 * Procedural Web Audio API noir soundtrack and sound effects engine.
 * Works offline with zero external audio dependencies.
 */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.rainGain = null;
    this.ambientStarted = false;
    this.chordTimer = null;
    this.musicVolume = 0.35;
    this.sfxVolume = 0.65;
    this.rainEnabled = true;
    this.muted = false;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.rainGain = this.ctx.createGain();

      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.musicGain.gain.value = this.musicVolume;
      this.sfxGain.gain.value = this.sfxVolume;
      this.rainGain.gain.value = this.rainEnabled ? this.musicVolume * 0.42 : 0;

      this.musicGain.connect(this.masterGain);
      this.rainGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.startAmbient();
    } catch {
      // Browser blocked or unsupported audio context
    }
  }

  setSettings({ musicVolume, sfxVolume, rainEnabled, muted }) {
    if (typeof musicVolume === 'number') this.musicVolume = musicVolume;
    if (typeof sfxVolume === 'number') this.sfxVolume = sfxVolume;
    if (typeof rainEnabled === 'boolean') this.rainEnabled = rainEnabled;
    if (typeof muted === 'boolean') this.muted = muted;

    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, now, 0.08);
    this.musicGain.gain.setTargetAtTime(this.musicVolume, now, 0.12);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume, now, 0.08);
    this.rainGain.gain.setTargetAtTime(this.rainEnabled ? this.musicVolume * 0.42 : 0, now, 0.25);
  }

  startAmbient() {
    if (!this.ctx || this.ambientStarted) return;
    this.ambientStarted = true;

    // Subtle rain / atmospheric noise bed
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.01) * 0.5;
    }
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = buffer;
    rainSrc.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 680;
    filter.Q.value = 0.45;

    rainSrc.connect(filter);
    filter.connect(this.rainGain);
    rainSrc.start();

    // Soft noir minor drone chord progression
    const chords = [
      [110.00, 164.81, 220.00, 261.63], // Am
      [98.00, 146.83, 196.00, 246.94],  // G
      [87.31, 130.81, 174.61, 207.65],  // Fm
      [82.41, 123.47, 164.81, 207.65]   // E
    ];
    let idx = 0;
    const playPadChord = () => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const notes = chords[idx % chords.length];
      idx++;
      notes.forEach((freq, n) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const lp = this.ctx.createBiquadFilter();
        osc.type = n === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        lp.type = 'lowpass';
        lp.frequency.value = n === 0 ? 320 : 520;

        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(n === 0 ? 0.09 : 0.04, now + 1.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 7.2);

        osc.connect(lp);
        lp.connect(g);
        g.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 7.5);
      });
    };

    playPadChord();
    this.chordTimer = setInterval(playPadChord, 6800);
  }

  tone(freq, { duration = 0.14, type = 'sine', volume = 0.18, delay = 0, glideTo = null } = {}) {
    if (!this.ctx || this.muted || this.sfxVolume <= 0.001) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (glideTo) {
      osc.frequency.exponentialRampToValueAtTime(glideTo, now + duration);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(volume, now + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  playClick() {
    this.init();
    this.tone(540, { duration: 0.055, type: 'triangle', volume: 0.11, glideTo: 320 });
  }

  playHover() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    this.tone(880, { duration: 0.03, type: 'sine', volume: 0.025 });
  }

  playTransition() {
    this.init();
    this.tone(180, { duration: 0.22, type: 'sine', volume: 0.1, glideTo: 95 });
    this.tone(360, { duration: 0.18, type: 'triangle', volume: 0.06, delay: 0.04, glideTo: 240 });
  }

  playInspect() {
    this.init();
    this.tone(440, { duration: 0.12, type: 'sine', volume: 0.12 });
    this.tone(660, { duration: 0.18, type: 'sine', volume: 0.1, delay: 0.06 });
  }

  playCollect() {
    this.init();
    this.tone(523.25, { duration: 0.18, type: 'triangle', volume: 0.16 });
    this.tone(659.25, { duration: 0.22, type: 'triangle', volume: 0.15, delay: 0.08 });
    this.tone(783.99, { duration: 0.35, type: 'sine', volume: 0.17, delay: 0.16 });
  }

  playUvToggle() {
    this.init();
    this.tone(240, { duration: 0.18, type: 'sawtooth', volume: 0.05, glideTo: 620 });
  }

  playLink() {
    this.init();
    this.tone(587.33, { duration: 0.15, type: 'triangle', volume: 0.14 });
    this.tone(880, { duration: 0.3, type: 'sine', volume: 0.16, delay: 0.09 });
  }

  playContradiction() {
    this.init();
    // Dramatic noir brass hit
    this.tone(146.83, { duration: 0.65, type: 'sawtooth', volume: 0.14 });
    this.tone(174.61, { duration: 0.65, type: 'triangle', volume: 0.15 });
    this.tone(220.00, { duration: 0.72, type: 'triangle', volume: 0.14, delay: 0.03 });
    this.tone(440.00, { duration: 0.55, type: 'sine', volume: 0.13, delay: 0.06 });
  }

  playWrong() {
    this.init();
    this.tone(185, { duration: 0.28, type: 'sawtooth', volume: 0.12, glideTo: 130 });
    this.tone(140, { duration: 0.4, type: 'triangle', volume: 0.14, delay: 0.16, glideTo: 92 });
  }

  playSolved() {
    this.init();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25];
    notes.forEach((n, i) => {
      this.tone(n, { duration: 0.55, type: i < 2 ? 'triangle' : 'sine', volume: 0.15, delay: i * 0.11 });
    });
  }

  playSherlock() {
    this.init();
    this.tone(740, { duration: 0.16, type: 'sine', volume: 0.1 });
    this.tone(987.77, { duration: 0.28, type: 'sine', volume: 0.09, delay: 0.09 });
  }

  playTypeTick() {
    if (!this.ctx || this.ctx.state !== 'running' || this.muted || this.sfxVolume <= 0.001) return;
    this.tone(1200 + Math.random() * 260, { duration: 0.018, type: 'square', volume: 0.018 });
  }
}

export const audio = new AudioEngine();
