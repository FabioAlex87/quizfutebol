(function (root) {
  const STORAGE_KEY = "quizFutebolAudioMuted";

  class QuizAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      try {
        this.muted = localStorage.getItem(STORAGE_KEY) === "true";
      } catch (_) {
        this.muted = false;
      }
    }

    ensureContext() {
      if (this.muted) return null;
      const AudioCtx = root.AudioContext || root.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggleMute() {
      this.muted = !this.muted;
      try {
        localStorage.setItem(STORAGE_KEY, String(this.muted));
      } catch (_) {}
      return this.muted;
    }

    isMuted() {
      return this.muted;
    }

    playTone({ freq = 440, endFreq = null, type = "sine", duration = 0.15, gain = 0.12, delay = 0 } = {}) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }

      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.exponentialRampToValueAtTime(gain, now + Math.min(0.02, duration * 0.2));
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(amp);
      amp.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      this.playTone({ freq: 520, endFreq: 380, type: "triangle", duration: 0.06, gain: 0.08 });
    }

    playLockIn() {
      this.playTone({ freq: 220, endFreq: 260, type: "triangle", duration: 0.25, gain: 0.1 });
      this.playTone({ freq: 330, endFreq: 392, type: "sine", duration: 0.3, gain: 0.08, delay: 0.06 });
    }

    playTick(urgent = false) {
      this.playTone({
        freq: urgent ? 880 : 620,
        endFreq: urgent ? 660 : 520,
        type: "square",
        duration: 0.045,
        gain: urgent ? 0.06 : 0.03
      });
    }

    playCorrect() {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, type: "triangle", duration: 0.24, gain: 0.11, delay: idx * 0.075 });
      });
    }

    playMilestone() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, type: "triangle", duration: 0.35, gain: 0.13, delay: idx * 0.09 });
      });
    }

    playWrong() {
      this.playTone({ freq: 240, endFreq: 175, type: "sawtooth", duration: 0.35, gain: 0.1 });
      this.playTone({ freq: 185, endFreq: 120, type: "sawtooth", duration: 0.45, gain: 0.1, delay: 0.14 });
    }

    playLifeline() {
      this.playTone({ freq: 440, endFreq: 660, type: "sine", duration: 0.16, gain: 0.09 });
      this.playTone({ freq: 660, endFreq: 880, type: "sine", duration: 0.18, gain: 0.09, delay: 0.1 });
    }

    playPhoneRing() {
      for (let i = 0; i < 2; i++) {
        this.playTone({ freq: 698, type: "sine", duration: 0.12, gain: 0.07, delay: i * 0.22 });
        this.playTone({ freq: 880, type: "sine", duration: 0.12, gain: 0.07, delay: i * 0.22 + 0.06 });
      }
    }

    playVictory() {
      const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      chord.forEach((n, idx) => {
        this.playTone({ freq: n, type: "triangle", duration: 0.55, gain: 0.12, delay: idx * 0.1 });
      });
    }
  }

  root.QuizAudio = new QuizAudio();
})(typeof window !== "undefined" ? window : globalThis);
