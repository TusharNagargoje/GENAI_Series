/**
 * Gentle Web Audio API ambient instrumental generator.
 * Starts muted by default and only initializes AudioContext on user toggle.
 */

class AmbientSoundtrack {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Warm lo-fi / editorial chord progression (Fmaj7 -> Dm9 -> Bbmaj7 -> C6/9)
  private chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [146.83, 220.0, 261.63, 329.63], // Dm9
    [116.54, 174.61, 220.0, 293.66], // Bbmaj7
    [130.81, 196.0, 220.0, 293.66], // C6/9
  ];

  private melodyNotes: number[] = [
    523.25, 659.25, 587.33, 440.0, 523.25, 698.46, 659.25, 587.33,
  ];

  private playPadNote(freq: number, startTime: number, duration: number, volume: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.002, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.1);
    osc2.stop(startTime + duration + 0.1);
  }

  private playBellNote(freq: number, startTime: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.032, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.4);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + 2.5);
  }

  private scheduleCycle() {
    if (!this.ctx || !this.isPlaying) return;

    const now = this.ctx.currentTime + 0.05;
    const chord = this.chords[this.step % this.chords.length];

    chord.forEach((freq, idx) => {
      this.playPadNote(freq, now + idx * 0.12, 3.8, 0.038);
    });

    const bellA = this.melodyNotes[(this.step * 2) % this.melodyNotes.length];
    const bellB = this.melodyNotes[(this.step * 2 + 1) % this.melodyNotes.length];
    this.playBellNote(bellA, now + 0.9);
    this.playBellNote(bellB, now + 2.2);

    this.step += 1;
  }

  public start() {
    if (this.isPlaying) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(0.0001, now);
    this.masterGain?.gain.linearRampToValueAtTime(0.85, now + 1.1);

    this.scheduleCycle();
    this.intervalId = window.setInterval(() => this.scheduleCycle(), 3400);
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const ambientSoundtrack = new AmbientSoundtrack();
