import { SfxType } from '../types/game';
import { getMasterDestination, getSharedAudioContext, unlockSharedAudio } from './audioContext';

/**
 * 零外部音频包依赖的 Web Audio 拟音引擎（共享全局 AudioContext，高清晰手机外放增益）。
 */
class SoundEngineImpl {
  private muted = false;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(val: boolean): void {
    this.muted = val;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    unlockSharedAudio();
    return this.muted;
  }

  public play(type: SfxType): void {
    if (this.muted) return;
    unlockSharedAudio();
    const ctx = getSharedAudioContext();
    const dest = getMasterDestination();
    if (!ctx || !dest) return;

    const trigger = () => {
      const now = ctx.currentTime;
      try {
        switch (type) {
          case 'tap':
            this.tone(ctx, dest, 560, 360, 0.06, 'triangle', 0.22, now);
            break;
          case 'quill':
            this.tone(ctx, dest, 920, 640, 0.035, 'triangle', 0.14, now);
            break;
          case 'paper':
            this.noise(ctx, dest, 0.16, 2200, 0.2, now);
            break;
          case 'seal':
            this.tone(ctx, dest, 190, 72, 0.24, 'triangle', 0.36, now);
            this.noise(ctx, dest, 0.09, 1100, 0.22, now + 0.02);
            break;
          case 'tick':
            this.tone(ctx, dest, 1180, 960, 0.045, 'square', 0.14, now);
            break;
          case 'clue':
            this.tone(ctx, dest, 523.25, 523.25, 0.16, 'triangle', 0.26, now);
            this.tone(ctx, dest, 659.25, 659.25, 0.18, 'triangle', 0.26, now + 0.09);
            this.tone(ctx, dest, 783.99, 783.99, 0.34, 'triangle', 0.3, now + 0.18);
            break;
          case 'present_ok':
            this.tone(ctx, dest, 392, 392, 0.18, 'triangle', 0.3, now);
            this.tone(ctx, dest, 587.33, 587.33, 0.22, 'triangle', 0.3, now + 0.1);
            this.tone(ctx, dest, 783.99, 783.99, 0.45, 'triangle', 0.34, now + 0.2);
            break;
          case 'present_fail':
            this.tone(ctx, dest, 220, 165, 0.24, 'sawtooth', 0.22, now);
            this.tone(ctx, dest, 165, 130, 0.28, 'sawtooth', 0.22, now + 0.14);
            break;
          case 'thunder':
            this.noise(ctx, dest, 0.6, 320, 0.36, now);
            this.tone(ctx, dest, 96, 42, 0.55, 'sine', 0.38, now);
            break;
          case 'chord':
            this.tone(ctx, dest, 146.83, 146.83, 0.8, 'triangle', 0.24, now);
            this.tone(ctx, dest, 220.0, 220.0, 0.8, 'triangle', 0.2, now + 0.04);
            this.tone(ctx, dest, 293.66, 293.66, 0.85, 'sine', 0.22, now + 0.08);
            break;
          case 'identity':
            this.tone(ctx, dest, 196, 196, 0.5, 'triangle', 0.24, now);
            this.tone(ctx, dest, 293.66, 293.66, 0.55, 'triangle', 0.26, now + 0.12);
            this.tone(ctx, dest, 392, 392, 0.65, 'triangle', 0.28, now + 0.24);
            break;
          case 'telegraph':
            this.tone(ctx, dest, 880, 880, 0.055, 'square', 0.16, now);
            this.tone(ctx, dest, 880, 880, 0.055, 'square', 0.16, now + 0.09);
            this.tone(ctx, dest, 880, 880, 0.13, 'square', 0.16, now + 0.18);
            break;
        }
      } catch {
        // audio fail-safe
      }
    };

    if (ctx.state === 'running') {
      trigger();
    } else {
      ctx.resume().then(trigger).catch(() => {});
    }
  }

  private tone(
    ctx: AudioContext,
    dest: AudioNode,
    startFreq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    startTime: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (startFreq !== endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private noise(
    ctx: AudioContext,
    dest: AudioNode,
    duration: number,
    filterFreq: number,
    volume: number,
    startTime: number
  ): void {
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    source.start(startTime);
    source.stop(startTime + duration + 0.02);
  }
}

export const SoundEngine = new SoundEngineImpl();
