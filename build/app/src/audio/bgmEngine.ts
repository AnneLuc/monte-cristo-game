import { SceneId } from '../types/game';
import {
  bindGlobalAudioUnlock,
  getMasterDestination,
  getSharedAudioContext,
  onAudioUnlocked,
  unlockSharedAudio
} from './audioContext';

export type BgmTheme =
  | 'marseille'
  | 'prison'
  | 'storm'
  | 'paris_waltz'
  | 'candlelight'
  | 'salon'
  | 'bourse';

/**
 * 零外部音频包依赖的 Web Audio 19 世纪古典室内乐引擎（厅堂混响 + 多泛音钢琴/弦乐合唱版）：
 * 共享全局 AudioContext，兼容 iOS Safari / 微信浏览器首次触控即刻起奏。
 */
class BgmEngineImpl {
  private bgmBus: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private wetGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private enabled = true;
  private currentTheme: BgmTheme = 'marseille';
  private stepTimer: number | null = null;
  private stepIndex = 0;

  constructor() {
    bindGlobalAudioUnlock();
    onAudioUnlocked(() => {
      if (this.enabled && !this.stepTimer) {
        this.startLoop();
      }
    });
  }

  private createConcertHallIR(ctx: AudioContext, duration = 2.1, decay = 2.6): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // One-pole lowpass inside IR for velvet concert hall warmth
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env * 0.55;
      }
    }
    return impulse;
  }

  private ensureBus(): { ctx: AudioContext; bus: GainNode } | null {
    const ctx = getSharedAudioContext();
    const dest = getMasterDestination();
    if (!ctx || !dest) return null;

    if (!this.bgmBus) {
      this.bgmBus = ctx.createGain();
      this.bgmBus.gain.value = this.enabled ? 0.66 : 0.0001;

      this.warmFilter = ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.value = 3400;
      this.warmFilter.Q.value = 0.55;

      this.dryGain = ctx.createGain();
      this.dryGain.gain.value = 0.76;

      this.wetGain = ctx.createGain();
      this.wetGain.gain.value = 0.38;

      this.bgmBus.connect(this.warmFilter);
      this.warmFilter.connect(this.dryGain);
      this.dryGain.connect(dest);

      try {
        this.reverbNode = ctx.createConvolver();
        this.reverbNode.buffer = this.createConcertHallIR(ctx);
        this.warmFilter.connect(this.reverbNode);
        this.reverbNode.connect(this.wetGain);
        this.wetGain.connect(dest);
      } catch {
        // Fallback cleanly to dry output if ConvolverNode is unavailable
      }
    }
    return { ctx, bus: this.bgmBus };
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlock(): void {
    unlockSharedAudio();
    const nodes = this.ensureBus();
    if (nodes && nodes.ctx.state === 'running' && this.enabled && !this.stepTimer) {
      this.startLoop();
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    unlockSharedAudio();
    const nodes = this.ensureBus();
    if (nodes) {
      const now = nodes.ctx.currentTime;
      nodes.bus.gain.cancelScheduledValues(now);
      nodes.bus.gain.setTargetAtTime(this.enabled ? 0.66 : 0.0001, now, 0.14);
    }
    if (this.enabled) {
      if (!this.stepTimer) this.startLoop();
    } else if (this.stepTimer) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    return this.enabled;
  }

  public setThemeForScene(scene: SceneId): void {
    const map: Record<string, BgmTheme> = {
      sc_marseille_harbor: 'marseille',
      sc_sunrise_sea: 'marseille',
      sc_catalan_village: 'salon',
      sc_villefort_office: 'prison',
      sc_villefort_mansion: 'prison',
      sc_chateau_if: 'prison',
      sc_stormy_sea: 'storm',
      sc_monte_cristo_cave: 'storm',
      sc_roman_catacomb: 'storm',
      sc_auteuil_garden: 'paris_waltz',
      sc_paris_chamber: 'paris_waltz',
      sc_paris_bourse: 'bourse',
      sc_morrel_study: 'candlelight',
      sc_mercedes_night: 'candlelight'
    };
    this.setTheme(map[scene] ?? 'marseille');
  }

  public setTheme(theme: BgmTheme): void {
    if (this.currentTheme === theme && this.stepTimer) return;
    this.currentTheme = theme;
    this.stepIndex = 0;
    if (this.stepTimer) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    const ctx = getSharedAudioContext();
    if (this.enabled && ctx && ctx.state === 'running') {
      this.startLoop();
    }
  }

  private startLoop(): void {
    const nodes = this.ensureBus();
    if (!nodes || nodes.ctx.state !== 'running') return;
    if (this.stepTimer) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }

    const tempoMs: Record<BgmTheme, number> = {
      marseille: 540,
      salon: 590,
      prison: 880,
      storm: 420,
      paris_waltz: 465,
      bourse: 440,
      candlelight: 690
    };
    const theme = this.currentTheme;
    this.playStep(theme, this.stepIndex++);
    this.stepTimer = window.setInterval(() => {
      if (!this.enabled) return;
      this.playStep(this.currentTheme, this.stepIndex++);
    }, tempoMs[theme]);
  }

  private playStep(theme: BgmTheme, idx: number): void {
    const nodes = this.ensureBus();
    if (!nodes || nodes.ctx.state !== 'running') return;
    const { ctx, bus } = nodes;
    const now = ctx.currentTime;

    if (theme === 'marseille') {
      const arp = [
        293.66, 369.99, 440.0, 587.33,
        329.63, 440.0, 493.88, 659.25,
        246.94, 369.99, 493.88, 587.33,
        293.66, 392.0, 493.88, 587.33
      ];
      const bass = [146.83, 110.0, 123.47, 98.0];
      const note = arp[idx % arp.length];
      this.grandPiano(ctx, bus, note, 1.55, 0.25, now);
      if (idx % 4 === 0) {
        const b = bass[Math.floor(idx / 4) % bass.length];
        this.warmStrings(ctx, bus, b, 2.5, 0.22, now);
        this.warmStrings(ctx, bus, b * 1.5, 2.5, 0.1, now);
      }
    } else if (theme === 'salon') {
      // Mercedes's lyrical Catalan / Parisian salon nocturne (A minor -> F -> C -> E7)
      const melody = [
        440.0, 523.25, 659.25, 587.33,
        523.25, 493.88, 440.0, 392.0,
        349.23, 440.0, 523.25, 493.88,
        329.63, 415.3, 493.88, 659.25
      ];
      const bass = [110.0, 174.61, 130.81, 164.81];
      this.harpPluck(ctx, bus, melody[idx % melody.length], 1.7, 0.24, now);
      if (idx % 4 === 0) {
        const root = bass[Math.floor(idx / 4) % bass.length];
        this.warmStrings(ctx, bus, root, 2.7, 0.23, now);
      }
      if (idx % 4 === 2) {
        const root = bass[Math.floor(idx / 4) % bass.length];
        this.grandPiano(ctx, bus, root * 2, 1.3, 0.14, now);
      }
    } else if (theme === 'prison') {
      const melody = [293.66, 0, 349.23, 329.63, 261.63, 0, 220.0, 261.63];
      const drone = [73.42, 65.41, 58.27, 73.42];
      const note = melody[idx % melody.length];
      if (note > 0) {
        this.grandPiano(ctx, bus, note, 2.0, 0.23, now);
      }
      if (idx % 4 === 0) {
        this.warmStrings(ctx, bus, drone[Math.floor(idx / 4) % drone.length], 3.7, 0.3, now);
      }
    } else if (theme === 'storm') {
      const ostinato = [130.81, 155.56, 196.0, 155.56, 116.54, 155.56, 196.0, 174.61];
      const high = [523.25, 0, 466.16, 0, 392.0, 0, 415.3, 392.0];
      this.grandPiano(ctx, bus, ostinato[idx % ostinato.length], 0.65, 0.28, now);
      const h = high[idx % high.length];
      if (h > 0) this.grandPiano(ctx, bus, h, 1.05, 0.19, now);
      if (idx % 8 === 0) {
        this.warmStrings(ctx, bus, 65.41, 3.3, 0.24, now);
        this.ambientWash(ctx, bus, 3.0, 440, 0.11, now);
      }
    } else if (theme === 'paris_waltz') {
      const bar = Math.floor(idx / 3) % 4;
      const beat = idx % 3;
      const roots = [110.0, 164.81, 174.61, 164.81];
      const chords = [
        [220.0, 261.63, 329.63],
        [207.65, 246.94, 329.63],
        [220.0, 261.63, 349.23],
        [207.65, 246.94, 329.63]
      ];
      const top = [
        659.25, 587.33, 523.25,
        493.88, 523.25, 493.88,
        440.0, 415.3, 440.0,
        523.25, 493.88, 415.3
      ];
      if (beat === 0) {
        this.grandPiano(ctx, bus, roots[bar], 1.15, 0.3, now);
        this.warmStrings(ctx, bus, roots[bar], 1.45, 0.16, now);
      } else {
        for (const n of chords[bar]) {
          this.harpPluck(ctx, bus, n, 0.65, 0.1, now);
        }
      }
      this.grandPiano(ctx, bus, top[idx % top.length], 0.95, 0.2, now);
    } else if (theme === 'bourse') {
      // Danglars's tense Parisian Bourse chamber intrigue (G minor clockwork piano + strings)
      const pulse = [196.0, 233.08, 293.66, 233.08, 174.61, 233.08, 293.66, 261.63];
      const motif = [587.33, 0, 523.25, 466.16, 0, 440.0, 392.0, 440.0];
      this.harpPluck(ctx, bus, pulse[idx % pulse.length], 0.7, 0.24, now);
      const m = motif[idx % motif.length];
      if (m > 0) this.grandPiano(ctx, bus, m, 1.1, 0.21, now);
      if (idx % 4 === 0) {
        const b = idx % 8 === 0 ? 98.0 : 87.31;
        this.warmStrings(ctx, bus, b, 1.9, 0.24, now);
      }
    } else if (theme === 'candlelight') {
      const melody = [
        329.63, 392.0, 493.88, 440.0,
        392.0, 329.63, 293.66, 329.63,
        261.63, 329.63, 392.0, 369.99
      ];
      const bass = [164.81, 130.81, 98.0, 123.47];
      this.grandPiano(ctx, bus, melody[idx % melody.length], 1.85, 0.24, now);
      if (idx % 3 === 0) {
        const b = bass[Math.floor(idx / 3) % bass.length];
        this.warmStrings(ctx, bus, b, 2.5, 0.24, now);
      }
    }
  }

  private grandPiano(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    dur: number,
    vol: number,
    start: number
  ): void {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, start);

    // 2nd & 3rd gentle piano partials
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, start);
    g2.gain.value = 0.2;

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, start);
    g3.gain.value = 0.06;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3200, freq * 6.5), start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.6), start + dur);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + 0.018);
    g.gain.exponentialRampToValueAtTime(vol * 0.34, start + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);
    filter.connect(g);
    g.connect(dest);

    osc1.start(start);
    osc2.start(start);
    osc3.start(start);
    osc1.stop(start + dur + 0.05);
    osc2.stop(start + dur + 0.05);
    osc3.stop(start + dur + 0.05);
  }

  private harpPluck(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    dur: number,
    vol: number,
    start: number
  ): void {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const g2 = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, start);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, start);
    g2.gain.value = 0.16;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3000, start);
    filter.frequency.exponentialRampToValueAtTime(750, start + dur);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(dest);

    osc1.start(start);
    osc2.start(start);
    osc1.stop(start + dur + 0.05);
    osc2.stop(start + dur + 0.05);
  }

  private warmStrings(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    dur: number,
    vol: number,
    start: number
  ): void {
    // Dual slightly detuned oscillators for lush chamber string ensemble warmth
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    oscA.type = 'sawtooth';
    oscA.frequency.setValueAtTime(freq, start);
    oscA.detune.setValueAtTime(-4.5, start);

    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(freq, start);
    oscB.detune.setValueAtTime(4.5, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, start);
    filter.frequency.linearRampToValueAtTime(640, start + dur * 0.45);
    filter.frequency.linearRampToValueAtTime(360, start + dur);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol * 0.65, start + 0.42);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(g);
    g.connect(dest);

    oscA.start(start);
    oscB.start(start);
    oscA.stop(start + dur + 0.06);
    oscB.stop(start + dur + 0.06);
  }

  private ambientWash(
    ctx: AudioContext,
    dest: AudioNode,
    dur: number,
    cutoff: number,
    vol: number,
    start: number
  ): void {
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, start);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(dest);
    src.start(start);
    src.stop(start + dur + 0.05);
  }
}

export const BgmEngine = new BgmEngineImpl();
