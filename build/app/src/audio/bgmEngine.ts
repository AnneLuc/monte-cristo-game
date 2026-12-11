import { SceneId } from '../types/game';
import {
  bindGlobalAudioUnlock,
  getMasterDestination,
  getSharedAudioContext,
  onAudioUnlocked,
  unlockSharedAudio
} from './audioContext';

export type BgmTheme = 'marseille' | 'prison' | 'storm' | 'paris_waltz' | 'candlelight';

/**
 * 零外部音频包依赖的 Web Audio 古典氛围配乐引擎（高清晰度泛音版）：
 * 共享全局 AudioContext，兼容 iOS Safari / 微信浏览器首次触控即刻起奏。
 */
class BgmEngineImpl {
  private bgmGain: GainNode | null = null;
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

  private ensureGain(): { ctx: AudioContext; gain: GainNode } | null {
    const ctx = getSharedAudioContext();
    const dest = getMasterDestination();
    if (!ctx || !dest) return null;
    if (!this.bgmGain) {
      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.value = this.enabled ? 0.62 : 0.0001;
      this.bgmGain.connect(dest);
    }
    return { ctx, gain: this.bgmGain };
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlock(): void {
    unlockSharedAudio();
    const nodes = this.ensureGain();
    if (nodes && nodes.ctx.state === 'running' && this.enabled && !this.stepTimer) {
      this.startLoop();
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    unlockSharedAudio();
    const nodes = this.ensureGain();
    if (nodes) {
      const now = nodes.ctx.currentTime;
      nodes.gain.gain.cancelScheduledValues(now);
      nodes.gain.gain.setTargetAtTime(this.enabled ? 0.62 : 0.0001, now, 0.12);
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
    const map: Record<SceneId, BgmTheme> = {
      sc_marseille_harbor: 'marseille',
      sc_sunrise_sea: 'marseille',
      sc_villefort_office: 'prison',
      sc_chateau_if: 'prison',
      sc_stormy_sea: 'storm',
      sc_monte_cristo_cave: 'storm',
      sc_roman_catacomb: 'storm',
      sc_auteuil_garden: 'paris_waltz',
      sc_paris_chamber: 'paris_waltz',
      sc_morrel_study: 'candlelight',
      sc_mercedes_night: 'candlelight'
    };
    this.setTheme(map[scene]);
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
    const nodes = this.ensureGain();
    if (!nodes || nodes.ctx.state !== 'running') return;
    if (this.stepTimer) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }

    const tempoMs: Record<BgmTheme, number> = {
      marseille: 540,
      prison: 880,
      storm: 420,
      paris_waltz: 460,
      candlelight: 680
    };
    const theme = this.currentTheme;
    this.playStep(theme, this.stepIndex++);
    this.stepTimer = window.setInterval(() => {
      if (!this.enabled) return;
      this.playStep(this.currentTheme, this.stepIndex++);
    }, tempoMs[theme]);
  }

  private playStep(theme: BgmTheme, idx: number): void {
    const nodes = this.ensureGain();
    if (!nodes || nodes.ctx.state !== 'running') return;
    const { ctx, gain } = nodes;
    const now = ctx.currentTime;

    if (theme === 'marseille') {
      const arp = [293.66, 369.99, 440.0, 587.33, 329.63, 440.0, 493.88, 659.25, 246.94, 369.99, 493.88, 587.33, 293.66, 392.0, 493.88, 587.33];
      const bass = [146.83, 110.0, 123.47, 98.0];
      const note = arp[idx % arp.length];
      this.pianoPluck(ctx, gain, note, 1.35, 0.28, now);
      if (idx % 4 === 0) {
        this.celloPad(ctx, gain, bass[Math.floor(idx / 4) % bass.length], 2.2, 0.24, now);
      }
    } else if (theme === 'prison') {
      const melody = [293.66, 0, 349.23, 329.63, 261.63, 0, 220.0, 261.63];
      const drone = [73.42, 65.41, 58.27, 73.42];
      const note = melody[idx % melody.length];
      if (note > 0) {
        this.pianoPluck(ctx, gain, note, 1.7, 0.24, now);
      }
      if (idx % 4 === 0) {
        this.celloPad(ctx, gain, drone[Math.floor(idx / 4) % drone.length], 3.4, 0.34, now);
      }
    } else if (theme === 'storm') {
      const ostinato = [130.81, 155.56, 196.0, 155.56, 116.54, 155.56, 196.0, 174.61];
      const high = [523.25, 0, 466.16, 0, 392.0, 0, 415.3, 392.0];
      this.pianoPluck(ctx, gain, ostinato[idx % ostinato.length], 0.55, 0.3, now);
      const h = high[idx % high.length];
      if (h > 0) this.pianoPluck(ctx, gain, h, 0.9, 0.2, now);
      if (idx % 8 === 0) {
        this.ambientWash(ctx, gain, 3.0, 460, 0.14, now);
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
      const top = [659.25, 587.33, 523.25, 493.88, 523.25, 493.88, 440.0, 415.3, 440.0, 523.25, 493.88, 415.3];
      if (beat === 0) {
        this.pianoPluck(ctx, gain, roots[bar], 1.0, 0.32, now);
      } else {
        for (const n of chords[bar]) {
          this.pianoPluck(ctx, gain, n, 0.55, 0.12, now);
        }
      }
      this.pianoPluck(ctx, gain, top[idx % top.length], 0.85, 0.22, now);
    } else if (theme === 'candlelight') {
      const melody = [329.63, 392.0, 493.88, 440.0, 392.0, 329.63, 293.66, 329.63, 261.63, 329.63, 392.0, 369.99];
      const bass = [164.81, 130.81, 98.0, 123.47];
      this.pianoPluck(ctx, gain, melody[idx % melody.length], 1.55, 0.26, now);
      if (idx % 3 === 0) {
        this.celloPad(ctx, gain, bass[Math.floor(idx / 3) % bass.length], 2.2, 0.26, now);
      }
    }
  }

  private pianoPluck(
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

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, start);

    // Gentle 2nd harmonic shimmer so notes cut cleanly through phone speakers
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, start);

    const g2 = ctx.createGain();
    g2.gain.value = 0.22;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, start);
    filter.frequency.exponentialRampToValueAtTime(900, start + dur);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(dest);

    osc1.start(start);
    osc2.start(start);
    osc1.stop(start + dur + 0.04);
    osc2.stop(start + dur + 0.04);
  }

  private celloPad(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    dur: number,
    vol: number,
    start: number
  ): void {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, start);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(filter);
    filter.connect(g);
    g.connect(dest);
    osc.start(start);
    osc.stop(start + dur + 0.05);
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
