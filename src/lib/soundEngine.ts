// Zero-dependency procedural Web Audio tactile synthesizer (inspired by diegogomes.nl)
// Default OFF; unlocks smoothly on user opt-in via header toggle.

type SoundListener = (enabled: boolean) => void;

class MiaSoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private enabled = false;
  private lastHover = 0;
  private lastTick = 0;
  private lastKey = 0;
  private lastDrop = 0;
  private lastPointerMove = 0;
  private listeners = new Set<SoundListener>();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.enabled = sessionStorage.getItem('mia_sound_on') === '1';
      } catch {
        this.enabled = false;
      }
      window.addEventListener(
        'pointermove',
        () => {
          this.lastPointerMove = performance.now();
        },
        { passive: true }
      );
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public subscribe(fn: SoundListener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC({ latencyHint: 'interactive' });
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -8;
      comp.knee.value = 4;
      comp.ratio.value = 16;
      comp.attack.value = 0.002;
      comp.release.value = 0.12;

      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 6800;
      lpf.Q.value = 0.5;

      const master = ctx.createGain();
      master.gain.value = 0.42;

      master.connect(lpf);
      lpf.connect(comp);
      comp.connect(ctx.destination);

      // Short filtered white-noise buffer for tactile click transients
      const len = Math.floor(ctx.sampleRate * 0.25);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      this.ctx = ctx;
      this.master = master;
      this.noiseBuf = buf;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    try {
      sessionStorage.setItem('mia_sound_on', this.enabled ? '1' : '0');
    } catch {}
    if (this.enabled) {
      this.ensureContext();
      this.playToneBurst(880, 1320, 0.055, 0.09, 'sine', 0);
    }
    this.notify();
    return this.enabled;
  }

  private panValue(xNorm?: number): number {
    if (typeof xNorm !== 'number' || Number.isNaN(xNorm)) return 0;
    return Math.max(-0.65, Math.min(0.65, (xNorm - 0.5) * 1.1));
  }

  private connectOutput(node: AudioNode, xNorm?: number) {
    if (!this.ctx || !this.master) return;
    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = this.panValue(xNorm);
      node.connect(panner);
      panner.connect(this.master);
    } else {
      node.connect(this.master);
    }
  }

  private playToneBurst(
    f0: number,
    f1: number,
    peakGain: number,
    dur: number,
    type: OscillatorType,
    xNorm?: number,
    attack = 0.004
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), now + dur);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peakGain, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(g);
    this.connectOutput(g, xNorm);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  private playNoiseBurst(f0: number, f1: number, q: number, peakGain: number, dur: number, xNorm?: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(f0, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(120, f1), now + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peakGain, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(g);
    this.connectOutput(g, xNorm);
    src.start(now);
    src.stop(now + dur + 0.01);
  }

  public playHover(xNorm?: number) {
    if (!this.enabled) return;
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/projects')) return;
    const now = performance.now();
    if (now - this.lastHover < 140) return;
    if (now - this.lastPointerMove > 140) return;
    this.lastHover = now;
    const jitter = 0.97 + Math.random() * 0.06;
    this.playToneBurst(1760 * jitter, 1320 * jitter, 0.018, 0.055, 'sine', xNorm, 0.005);
    this.playNoiseBurst(2200, 1900, 1.4, 0.006, 0.02, xNorm);
  }

  public playClick(xNorm?: number) {
    if (!this.enabled) return;
    const isProject = typeof window !== 'undefined' && window.location.pathname.startsWith('/projects');
    const scale = isProject ? 0.62 : 0.85;
    this.playToneBurst(640, 300, 0.085 * scale, 0.12, 'sine', xNorm, 0.004);
    this.playToneBurst(1280, 900, 0.014 * scale, 0.045, 'triangle', xNorm, 0.003);
    this.playNoiseBurst(1800, 1300, 0.85, 0.018 * scale, 0.026, xNorm);
  }

  public playTick(pitchMult = 1, xNorm?: number) {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastTick < 110) return;
    this.lastTick = now;
    this.playToneBurst(1180 * pitchMult, 820 * pitchMult, 0.03, 0.05, 'triangle', xNorm, 0.002);
    this.playNoiseBurst(3000, 2400, 1.2, 0.012, 0.018, xNorm);
  }

  public playKey() {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastKey < 82) return;
    const damp = now - this.lastKey < 240 ? 0.55 : 1;
    this.lastKey = now;
    this.playToneBurst(560, 410, 0.05 * damp, 0.05, 'triangle', 0.5, 0.004);
    this.playNoiseBurst(1300, 1000, 0.9, 0.02 * damp, 0.026, 0.5);
  }

  public playDrop(xNorm?: number) {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastDrop < 75) return;
    this.lastDrop = now;
    this.playToneBurst(520, 340, 0.04, 0.055, 'triangle', xNorm, 0.003);
    this.playNoiseBurst(1500, 900, 0.9, 0.018, 0.045, xNorm);
  }
}

export const soundEngine = new MiaSoundEngine();
