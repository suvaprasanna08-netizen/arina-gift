// Pure Web Audio API winter celesta / music-box generator.
// Plays a delicate, copyright-free wintry waltz inspired by classic holiday music boxes.

interface NoteEvent {
  freq: number;
  beat: number;
  duration: number;
  gain?: number;
}

// Gentle F-major / D-minor winter fairytale waltz melody (3/4 time)
const MELODY: NoteEvent[] = [
  // Phrase 1
  { freq: 523.25, beat: 0, duration: 1.4, gain: 0.14 }, // C5
  { freq: 659.25, beat: 1, duration: 1.2, gain: 0.13 }, // E5
  { freq: 783.99, beat: 2, duration: 1.4, gain: 0.14 }, // G5
  { freq: 880.00, beat: 3, duration: 2.2, gain: 0.15 }, // A5
  { freq: 783.99, beat: 5, duration: 1.2, gain: 0.12 }, // G5

  { freq: 698.46, beat: 6, duration: 1.5, gain: 0.13 }, // F5
  { freq: 659.25, beat: 7.5, duration: 1.2, gain: 0.11 }, // E5
  { freq: 587.33, beat: 9, duration: 2.2, gain: 0.13 }, // D5
  { freq: 493.88, beat: 11, duration: 1.1, gain: 0.1 }, // B4

  // Phrase 2
  { freq: 523.25, beat: 12, duration: 1.4, gain: 0.14 }, // C5
  { freq: 659.25, beat: 13, duration: 1.2, gain: 0.13 }, // E5
  { freq: 783.99, beat: 14, duration: 1.4, gain: 0.14 }, // G5
  { freq: 1046.50, beat: 15, duration: 2.2, gain: 0.15 }, // C6
  { freq: 987.77, beat: 17, duration: 1.2, gain: 0.12 }, // B5

  { freq: 880.00, beat: 18, duration: 1.4, gain: 0.14 }, // A5
  { freq: 783.99, beat: 19.5, duration: 1.2, gain: 0.12 }, // G5
  { freq: 659.25, beat: 21, duration: 2.6, gain: 0.13 }, // E5

  // Phrase 3 (soft music-box bridge)
  { freq: 698.46, beat: 24, duration: 1.4, gain: 0.13 }, // F5
  { freq: 880.00, beat: 25, duration: 1.3, gain: 0.14 }, // A5
  { freq: 1046.50, beat: 26, duration: 1.5, gain: 0.13 }, // C6
  { freq: 987.77, beat: 27, duration: 1.8, gain: 0.12 }, // B5
  { freq: 783.99, beat: 29, duration: 1.2, gain: 0.11 }, // G5

  { freq: 659.25, beat: 30, duration: 1.5, gain: 0.13 }, // E5
  { freq: 783.99, beat: 31.5, duration: 1.2, gain: 0.12 }, // G5
  { freq: 698.46, beat: 33, duration: 2.2, gain: 0.13 }, // F5
  { freq: 587.33, beat: 35, duration: 1.2, gain: 0.1 }, // D5

  // Phrase 4 (resolution)
  { freq: 523.25, beat: 36, duration: 1.4, gain: 0.13 }, // C5
  { freq: 587.33, beat: 37, duration: 1.2, gain: 0.11 }, // D5
  { freq: 659.25, beat: 38, duration: 1.4, gain: 0.13 }, // E5
  { freq: 783.99, beat: 39, duration: 2.2, gain: 0.14 }, // G5
  { freq: 659.25, beat: 41, duration: 1.2, gain: 0.12 }, // E5

  { freq: 587.33, beat: 42, duration: 1.6, gain: 0.12 }, // D5
  { freq: 493.88, beat: 43.5, duration: 1.2, gain: 0.1 }, // B4
  { freq: 523.25, beat: 45, duration: 3.0, gain: 0.14 }, // C5

  // Gentle bass accompaniment chimes
  { freq: 261.63, beat: 0, duration: 3.0, gain: 0.065 }, // C4
  { freq: 329.63, beat: 1, duration: 2.0, gain: 0.04 }, // E4
  { freq: 293.66, beat: 3, duration: 3.0, gain: 0.06 }, // D4
  { freq: 220.00, beat: 6, duration: 3.0, gain: 0.06 }, // A3
  { freq: 196.00, beat: 9, duration: 3.0, gain: 0.06 }, // G3
  { freq: 261.63, beat: 12, duration: 3.0, gain: 0.065 }, // C4
  { freq: 220.00, beat: 15, duration: 3.0, gain: 0.06 }, // A3
  { freq: 174.61, beat: 18, duration: 3.0, gain: 0.06 }, // F3
  { freq: 261.63, beat: 21, duration: 3.0, gain: 0.06 }, // C4
  { freq: 174.61, beat: 24, duration: 3.0, gain: 0.06 }, // F3
  { freq: 196.00, beat: 27, duration: 3.0, gain: 0.06 }, // G3
  { freq: 220.00, beat: 30, duration: 3.0, gain: 0.06 }, // A3
  { freq: 293.66, beat: 33, duration: 3.0, gain: 0.06 }, // D4
  { freq: 261.63, beat: 36, duration: 3.0, gain: 0.065 }, // C4
  { freq: 329.63, beat: 39, duration: 3.0, gain: 0.055 }, // E4
  { freq: 196.00, beat: 42, duration: 3.0, gain: 0.06 }, // G3
  { freq: 261.63, beat: 45, duration: 3.5, gain: 0.065 }, // C4
];

const BEAT_SECONDS = 0.56;
const LOOP_BEATS = 48;

export class WinterMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private playing = false;
  private nextLoopStart = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playChime(freq: number, startTime: number, duration: number, volume: number) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    // Warm celesta fundamental
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    // Delicate crystalline harmonic overtone (classic music box sparkle)
    const harmonic = ctx.createOscillator();
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(volume * 0.35, startTime + duration * 0.32);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.0001, startTime);
    harmGain.gain.exponentialRampToValueAtTime(volume * 0.22, startTime + 0.015);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(duration * 0.55, 0.9));

    osc.connect(noteGain);
    harmonic.connect(harmGain);
    noteGain.connect(master);
    harmGain.connect(master);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.08);
    harmonic.stop(startTime + duration + 0.08);
  }

  private scheduleLoop() {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;

    const baseTime = Math.max(ctx.currentTime + 0.08, this.nextLoopStart);
    for (const ev of MELODY) {
      this.playChime(
        ev.freq,
        baseTime + ev.beat * BEAT_SECONDS,
        ev.duration * BEAT_SECONDS,
        ev.gain ?? 0.12
      );
    }

    const loopMs = LOOP_BEATS * BEAT_SECONDS * 1000;
    this.nextLoopStart = baseTime + LOOP_BEATS * BEAT_SECONDS;

    this.loopTimer = window.setTimeout(() => {
      if (this.playing) this.scheduleLoop();
    }, Math.max(1000, loopMs - 600));
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (this.playing) return true;
    this.playing = true;
    this.nextLoopStart = ctx.currentTime + 0.08;

    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 1.1);

    this.scheduleLoop();
    return true;
  }

  public pause(): void {
    this.playing = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public playSoftBell(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running' || !this.playing) return;
    const now = ctx.currentTime;
    this.playChime(1046.5, now, 0.9, 0.09);
    this.playChime(1318.5, now + 0.08, 1.1, 0.07);
  }
}

export const winterMusicBox = new WinterMusicBox();
