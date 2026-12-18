// Procedural Web Audio API sound effects for Chakka Chalana
(function () {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      // Music state
      this.musicReady = false;
      this.mode = "off";
      this.pendingMode = null;
      this.step = 0;
      this.nextStepTime = 0;
      this.timer = null;
      this.bpm = 96;
    }

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setMuted(flag) {
      this.muted = !!flag;
      if (this.musicReady) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(this.muted ? 0 : 1, now, 0.08);
      }
      if (!this.muted && this.pendingMode) {
        const m = this.pendingMode;
        this.pendingMode = null;
        this.setMusicMode(m);
      }
    }

    // Hollow rubber tyre hit by a bamboo stick
    playTyreHit(power = 1, sweetSpot = false) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Hollow rubber thump
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const baseFreq = sweetSpot ? 175 : 145;
      osc.frequency.setValueAtTime(baseFreq * (0.9 + power * 0.25), now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.11);

      gain.gain.setValueAtTime(0.32 * Math.min(1.2, power), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);

      // Crisp wood-stick snap (filtered noise)
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(sweetSpot ? 1900 : 1400, now);
      filter.Q.setValueAtTime(1.8, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.24, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);

      // Subtle sweet-spot harmonic ping
      if (sweetSpot) {
        const ping = ctx.createOscillator();
        const pGain = ctx.createGain();
        ping.type = "sine";
        ping.frequency.setValueAtTime(520, now);
        ping.frequency.exponentialRampToValueAtTime(780, now + 0.08);
        pGain.gain.setValueAtTime(0.08, now);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        ping.connect(pGain);
        pGain.connect(ctx.destination);
        ping.start(now);
        ping.stop(now + 0.1);
      }
    }

    // Strong upward flick + whoosh
    playHighFlick() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.playTyreHit(1.25, true);

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playSplash() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.22);
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(280, now + 0.22);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    }

    playDogBark() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.14].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(340, now + offset);
        osc.frequency.exponentialRampToValueAtTime(170, now + offset + 0.09);

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(750, now + offset);

        gain.gain.setValueAtTime(0.16, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.11);
      });
    }

    playCowMoo() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.linearRampToValueAtTime(160, now + 0.15);
      osc.frequency.linearRampToValueAtTime(118, now + 0.55);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    }

    playChickenCluck() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.09, 0.18].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(720 + idx * 80, now + offset);
        osc.frequency.exponentialRampToValueAtTime(460, now + offset + 0.06);
        gain.gain.setValueAtTime(0.12, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.065);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.07);
      });
    }

    playCollect() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.15, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.19);
      });
    }

    playTopple() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.32);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    }

    // =====================================================================
    //  PROCEDURAL INDIAN VILLAGE FOLK MUSIC (dholak + tanpura drone + shehnai/bansuri)
    //  Raag Bhupali pentatonic: Sa Re Ga Pa Dha
    // =====================================================================

    _initMusic() {
      if (this.musicReady) return true;
      const ctx = this.ensureContext();
      if (!ctx) return false;

      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 1;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3;
      this.master.connect(comp);
      comp.connect(ctx.destination);

      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0;
      this.musicBus.connect(this.master);

      this.drumBus = ctx.createGain();
      this.drumBus.gain.value = 0;
      this.drumBus.connect(this.musicBus);

      this.melodyBus = ctx.createGain();
      this.melodyBus.gain.value = 0;
      this.melodyBus.connect(this.musicBus);

      // Tanpura-style drone on Sa + Pa with a slow shimmering filter
      this.droneBus = ctx.createGain();
      this.droneBus.gain.value = 0;
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.value = 650;
      droneFilter.Q.value = 4;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.18;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(droneFilter.frequency);
      lfo.start();
      [
        [130.81, 0.5, "sawtooth"],
        [98.0, 0.42, "sawtooth"],
        [65.41, 0.5, "triangle"],
        [131.4, 0.25, "sawtooth"],
      ].forEach(([f, g, type]) => {
        const o = ctx.createOscillator();
        const og = ctx.createGain();
        o.type = type;
        o.frequency.value = f;
        og.gain.value = g;
        o.connect(og);
        og.connect(droneFilter);
        o.start();
      });
      droneFilter.connect(this.droneBus);
      this.droneBus.connect(this.musicBus);

      // Shared noise buffer for dholak slaps & ghungroo
      const len = ctx.sampleRate;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

      this.musicReady = true;
      return true;
    }

    _ramp(param, value, t = 0.25) {
      const now = this.ctx.currentTime;
      param.cancelScheduledValues(now);
      param.setTargetAtTime(value, now, t);
    }

    // mode: "menu" | "play" | "chase" | "outro" | "gameover" | "paused" | "off"
    setMusicMode(mode) {
      if (this.muted) {
        this.pendingMode = mode;
        return;
      }
      if (!this._initMusic()) return;
      if (mode === this.mode) return;
      const prev = this.mode;
      this.mode = mode;
      if (mode !== "paused") this.lastActiveMode = mode;

      const cfg = {
        menu: { bpm: 92, music: 0.55, drone: 0.05, drums: 0.45, melody: 0.55 },
        play: { bpm: 126, music: 0.6, drone: 0.035, drums: 0.9, melody: 0.5 },
        chase: { bpm: 150, music: 0.68, drone: 0.03, drums: 1.0, melody: 0.62 },
        outro: { bpm: 126, music: 0.6, drone: 0.0, drums: 0.0, melody: 0.0 },
        gameover: { bpm: 84, music: 0.38, drone: 0.05, drums: 0.25, melody: 0.45 },
        paused: { bpm: this.bpm, music: 0.15, drone: 0.05, drums: 0.0, melody: 0.35 },
        off: { bpm: this.bpm, music: 0, drone: 0, drums: 0, melody: 0 },
      }[mode];
      if (!cfg) return;

      this.bpm = cfg.bpm;
      this._ramp(this.musicBus.gain, cfg.music, 0.3);
      this._ramp(this.droneBus.gain, cfg.drone, 0.4);
      this._ramp(this.drumBus.gain, cfg.drums, 0.15);
      this._ramp(this.melodyBus.gain, cfg.melody, 0.2);

      if (mode === "outro") this.playWahWah();
      if ((mode === "play" || mode === "chase") && prev !== "paused") {
        // restart phrase from the downbeat for a punchy entrance
        this.step = 0;
        this.nextStepTime = this.ctx.currentTime + 0.06;
      }

      if (!this.timer) {
        this.step = 0;
        this.nextStepTime = this.ctx.currentTime + 0.08;
        this.timer = setInterval(() => this._schedule(), 25);
      }
    }

    _schedule() {
      if (!this.ctx || this.mode === "off") return;
      // Resync if we fell behind (e.g. tab was in background)
      if (this.nextStepTime < this.ctx.currentTime - 0.2) {
        this.nextStepTime = this.ctx.currentTime + 0.05;
      }
      while (this.nextStepTime < this.ctx.currentTime + 0.12) {
        this._playStep(this.step, this.nextStepTime);
        this.nextStepTime += 60 / this.bpm / 4; // 16th notes
        this.step = (this.step + 1) % 64;
      }
    }

    _playStep(step, t) {
      const bar = Math.floor(step / 16);
      const s = step % 16;
      const mode = this.mode === "paused" ? this.lastActiveMode || "menu" : this.mode;
      if (mode === "outro") return;

      // ---------- Dholak / percussion ----------
      if (mode === "menu" || mode === "gameover") {
        if (s === 0 || s === 10) this._dha(t, 0.7);
        if (s === 6) this._dha(t, 0.45);
        if (s === 4 || s === 12) this._na(t, 0.35);
        if (s % 4 === 2) this._ghungroo(t, 0.12);
      } else {
        // Energetic folk / bhangra-style dholak groove
        if (s === 0 || s === 6 || s === 8 || s === 14) this._dha(t, s === 0 ? 1 : 0.75);
        if (s === 4 || s === 12) this._na(t, 0.85);
        if (s === 2 || s === 10) this._na(t, 0.3);
        if (s % 2 === 0) this._ghungroo(t, 0.16);
        if (mode === "chase" && s % 2 === 1) this._ghungroo(t, 0.1);
        if (mode === "chase" && (s === 3 || s === 11)) this._dha(t, 0.45);
        // Bass pluck on Sa / Pa
        if (s === 0 || s === 8) {
          const root = [65.41, 65.41, 49.0, 58.27][bar];
          this._bass(t, s === 0 ? root : root * 1.5);
        }
        // little tabla fill at the end of every 4 bars
        if (bar === 3 && s >= 12) this._na(t, 0.5 + (s - 12) * 0.1);
      }

      // ---------- Melody ----------
      const phrase = this._melody(mode)[bar];
      for (const [ns, semi, lenSteps] of phrase) {
        if (ns === s) {
          const dur = (lenSteps * 60) / this.bpm / 4;
          const flute = mode === "menu" || mode === "gameover";
          this._melodyNote(t, 261.63 * Math.pow(2, semi / 12), dur, flute);
        }
      }
    }

    _melody(mode) {
      if (!this._phrases) {
        this._phrases = {
          // gentle bansuri (flute) theme
          menu: [
            [[0, 0, 4], [4, 2, 4], [8, 4, 8]],
            [[0, 7, 4], [4, 4, 4], [8, 2, 8]],
            [[0, 4, 4], [4, 7, 4], [8, 9, 8]],
            [[0, 7, 6], [6, 4, 2], [8, 0, 8]],
          ],
          // bright shehnai folk tune
          play: [
            [[0, 7, 2], [2, 9, 2], [4, 12, 2], [6, 9, 1], [7, 7, 1], [8, 4, 2], [10, 7, 2], [12, 4, 2], [14, 2, 2]],
            [[0, 0, 3], [4, 2, 2], [6, 4, 2], [8, 7, 4], [12, 9, 2], [14, 7, 2]],
            [[0, 12, 2], [2, 14, 2], [4, 12, 2], [6, 9, 2], [8, 7, 2], [10, 9, 2], [12, 7, 2], [14, 4, 2]],
            [[0, 2, 2], [2, 4, 2], [4, 2, 2], [6, 0, 2], [8, 0, 6], [14, -3, 2]],
          ],
          // urgent chase motif (Mummy is coming!)
          chase: [
            [[0, 12, 1], [1, 9, 1], [2, 7, 1], [3, 9, 1], [4, 12, 2], [6, 14, 2], [8, 12, 1], [9, 9, 1], [10, 7, 1], [11, 4, 1], [12, 7, 4]],
            [[0, 12, 1], [1, 9, 1], [2, 7, 1], [3, 9, 1], [4, 12, 2], [6, 14, 2], [8, 16, 2], [10, 14, 2], [12, 12, 4]],
            [[0, 7, 1], [1, 4, 1], [2, 2, 1], [3, 4, 1], [4, 7, 2], [6, 9, 2], [8, 7, 1], [9, 4, 1], [10, 2, 1], [11, 0, 1], [12, 2, 4]],
            [[0, 4, 2], [2, 7, 2], [4, 9, 2], [6, 12, 2], [8, 14, 2], [10, 16, 2], [12, 19, 4]],
          ],
        };
        this._phrases.gameover = this._phrases.menu;
      }
      return this._phrases[mode] || this._phrases.menu;
    }

    _dha(t, vel) {
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(170, t);
      o.frequency.exponentialRampToValueAtTime(62, t + 0.16);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.55 * vel, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g);
      g.connect(this.drumBus);
      o.start(t);
      o.stop(t + 0.3);
    }

    _na(t, vel) {
      const ctx = this.ctx;
      // ringing tabla "na" — pitched body + slap
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(540, t);
      o.frequency.exponentialRampToValueAtTime(470, t + 0.12);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.2 * vel, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g);
      g.connect(this.drumBus);
      o.start(t);
      o.stop(t + 0.18);

      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 2400;
      f.Q.value = 1.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.22 * vel, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      n.connect(f);
      f.connect(ng);
      ng.connect(this.drumBus);
      n.start(t, Math.random() * 0.5, 0.06);
    }

    _ghungroo(t, vel) {
      const ctx = this.ctx;
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const f = ctx.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = 7000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(vel, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      n.connect(f);
      f.connect(g);
      g.connect(this.drumBus);
      n.start(t, Math.random() * 0.5, 0.05);
    }

    _bass(t, freq) {
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = "sawtooth";
      o.frequency.value = freq;
      f.type = "lowpass";
      f.frequency.setValueAtTime(900, t);
      f.frequency.exponentialRampToValueAtTime(160, t + 0.25);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      o.start(t);
      o.stop(t + 0.38);
    }

    // Shehnai (reedy, nasal) or bansuri (breathy flute) with meend glide + vibrato
    _melodyNote(t, freq, dur, flute) {
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();

      o.type = flute ? "triangle" : "sawtooth";
      // meend: slide up into the note like Indian classical ornamentation
      o.frequency.setValueAtTime(freq * 0.955, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + Math.min(0.06, dur * 0.4));
      vib.frequency.value = flute ? 4.8 : 6.2;
      vibGain.gain.setValueAtTime(0, t);
      vibGain.gain.linearRampToValueAtTime(freq * (flute ? 0.008 : 0.012), t + Math.min(0.25, dur));
      vib.connect(vibGain);
      vibGain.connect(o.frequency);

      f.type = flute ? "lowpass" : "bandpass";
      f.frequency.value = flute ? 2200 : 1500;
      f.Q.value = flute ? 0.7 : 1.4;

      const peak = flute ? 0.16 : 0.12;
      const end = t + Math.max(0.08, dur * 0.95);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + (flute ? 0.06 : 0.02));
      g.gain.setValueAtTime(peak * 0.85, Math.max(t + 0.07, end - 0.06));
      g.gain.exponentialRampToValueAtTime(0.0001, end);

      o.connect(f);
      f.connect(g);
      g.connect(this.melodyBus);
      o.start(t);
      vib.start(t);
      o.stop(end + 0.02);
      vib.stop(end + 0.02);

      if (flute) {
        // breath noise
        const n = ctx.createBufferSource();
        n.buffer = this.noiseBuf;
        const nf = ctx.createBiquadFilter();
        nf.type = "bandpass";
        nf.frequency.value = freq * 2;
        nf.Q.value = 3;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.0001, t);
        ng.gain.exponentialRampToValueAtTime(0.03, t + 0.05);
        ng.gain.exponentialRampToValueAtTime(0.0001, end);
        n.connect(nf);
        nf.connect(ng);
        ng.connect(this.melodyBus);
        n.start(t, Math.random() * 0.5, Math.max(0.1, end - t));
      }
    }

    // =====================================================================
    //  TRANSITION & EVENT SOUNDS
    // =====================================================================

    _out() {
      // SFX go through master (so mute + compressor apply) once music is initialised
      return this.musicReady ? this.master : this.ctx.destination;
    }

    _tone(type, f0, f1, t, dur, peak, dest) {
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(dest || this._out());
      o.start(t);
      o.stop(t + dur + 0.02);
    }

    _noiseSweep(t, dur, fStart, fEnd, peak) {
      const ctx = this.ctx;
      if (!this.noiseBuf) this._initMusic();
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.Q.value = 1.6;
      f.frequency.setValueAtTime(fStart, t);
      f.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.45);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      n.connect(f);
      f.connect(g);
      g.connect(this._out());
      n.start(t, 0, dur + 0.05);
    }

    playUIClick() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      this._tone("triangle", 880, 1320, t, 0.06, 0.12);
    }

    playWhoosh(strength = 1) {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime;
      this._noiseSweep(t, 0.22 + strength * 0.12, 500, 3800, 0.22 * strength);
    }

    // Big swoosh + dholak roll + rising shehnai as the kid launches the tyre
    playIntroRiser() {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime;
      this._noiseSweep(t, 1.3, 300, 5200, 0.2);
      for (let i = 0; i < 10; i++) {
        const tt = t + i * 0.085 + 0.4;
        if (i % 2 === 0) this._dha(tt, 0.4 + i * 0.05);
        else this._na(tt, 0.4 + i * 0.05);
      }
      this._melodyNote(t + 0.3, 261.63, 0.35, false);
      this._melodyNote(t + 0.65, 392.0, 0.35, false);
      this._melodyNote(t + 1.0, 523.25, 0.6, false);
      this._tone("sine", 110, 440, t, 1.4, 0.08);
    }

    playMilestone() {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime;
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
        this._tone("triangle", f, f, t + i * 0.07, 0.28, 0.14);
      });
      this._dha(t, 0.8);
      this._na(t + 0.28, 0.9);
    }

    // Dramatic "dun-dun-DUNNN" sting when Mummy starts chasing
    playMomAlarm() {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime;
      [[0, 311.13], [0.16, 293.66], [0.32, 233.08]].forEach(([dt, f], i) => {
        this._tone("sawtooth", f, f * 0.98, t + dt, i === 2 ? 0.6 : 0.15, 0.13);
        this._dha(t + dt, 1);
      });
      this._noiseSweep(t + 0.3, 0.5, 4000, 600, 0.15);
    }

    playEscape() {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime;
      [392.0, 440.0, 523.25, 587.33, 783.99].forEach((f, i) => {
        this._tone("square", f, f, t + i * 0.06, 0.16, 0.06);
      });
      this._na(t + 0.3, 1);
    }

    // Comic sad trombone "wah wah wah waaah" on game over
    playWahWah() {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime + 0.15;
      const notes = [[0, 233.08, 0.32], [0.36, 220.0, 0.32], [0.72, 207.65, 0.32], [1.08, 196.0, 1.0]];
      notes.forEach(([dt, f, dur], i) => {
        const o = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(f, t + dt);
        if (i === 3) {
          // wobbly final note
          const lfo = ctx.createOscillator();
          const lg = ctx.createGain();
          lfo.frequency.value = 6;
          lg.gain.value = 6;
          lfo.connect(lg);
          lg.connect(o.frequency);
          lfo.start(t + dt);
          lfo.stop(t + dt + dur);
          o.frequency.linearRampToValueAtTime(f * 0.94, t + dt + dur);
        }
        flt.type = "lowpass";
        flt.Q.value = 6;
        flt.frequency.setValueAtTime(350, t + dt);
        flt.frequency.exponentialRampToValueAtTime(1500, t + dt + 0.12);
        flt.frequency.exponentialRampToValueAtTime(400, t + dt + dur);
        g.gain.setValueAtTime(0.0001, t + dt);
        g.gain.exponentialRampToValueAtTime(0.2, t + dt + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dt + dur);
        o.connect(flt);
        flt.connect(g);
        g.connect(this._out());
        o.start(t + dt);
        o.stop(t + dt + dur + 0.02);
      });
    }

    playPause(paused) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      if (paused) this._tone("sine", 660, 330, t, 0.18, 0.12);
      else this._tone("sine", 330, 660, t, 0.18, 0.12);
    }

    playGameOverCard() {
      const ctx = this.ensureContext();
      if (!ctx || !this._initMusic()) return;
      const t = ctx.currentTime;
      this._noiseSweep(t, 0.35, 3000, 400, 0.14);
      this._dha(t + 0.05, 1);
    }
  }

  window.SoundEngine = SoundEngine;
})();
