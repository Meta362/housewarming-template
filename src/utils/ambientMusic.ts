/**
 * Gentle $0 Web Audio API Khmer-inspired pentatonic ambient chime player.
 * Produces soft harp/chime notes without external MP3 assets or paid services.
 */
class AmbientChimePlayer {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private playing = false;
  private step = 0;

  // Gentle D-major pentatonic frequencies (D4, E4, F#4, A4, B4, D5, E5, A5)
  private readonly melody = [
    293.66, // D4
    369.99, // F#4
    440.0,  // A4
    587.33, // D5
    493.88, // B4
    440.0,  // A4
    369.99, // F#4
    329.63, // E4
    293.66, // D4
    440.0,  // A4
    493.88, // B4
    659.25, // E5
    587.33, // D5
    440.0,  // A4
    369.99, // F#4
    329.63, // E4
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playNote(freq: number, durationSec = 2.4, peakGain = 0.045) {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(peakGain * 0.18, now + 0.04);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.65);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + durationSec + 0.05);
    harmonic.stop(now + durationSec + 0.05);
  }

  start(): boolean {
    if (this.playing) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.playing = true;
    this.playNote(this.melody[this.step % this.melody.length]);
    this.step += 1;

    this.timerId = window.setInterval(() => {
      if (!this.playing) return;
      const freq = this.melody[this.step % this.melody.length];
      this.playNote(freq);
      // Soft fifth accompaniment every 4th beat
      if (this.step % 4 === 0) {
        this.playNote(freq * 0.5, 3.2, 0.024);
      }
      this.step += 1;
    }, 950);

    return true;
  }

  stop() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  isPlaying(): boolean {
    return this.playing;
  }
}

export const ambientMusic = new AmbientChimePlayer();
