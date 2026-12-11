/**
 * 全局单一共享 AudioContext，解决 iOS Safari / 微信内置浏览器 / Chrome
 * 多上下文异步 resume 无法解锁发声的问题。
 */

let sharedCtx: AudioContext | null = null;
let masterCompressor: DynamicsCompressorNode | null = null;
const unlockCallbacks = new Set<() => void>();
let listenersBound = false;

export function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
    masterCompressor = sharedCtx.createDynamicsCompressor();
    masterCompressor.threshold.value = -14;
    masterCompressor.knee.value = 18;
    masterCompressor.ratio.value = 6;
    masterCompressor.attack.value = 0.005;
    masterCompressor.release.value = 0.15;
    masterCompressor.connect(sharedCtx.destination);
  }
  return sharedCtx;
}

export function getMasterDestination(): AudioNode | null {
  const ctx = getSharedAudioContext();
  if (!ctx) return null;
  return masterCompressor ?? ctx.destination;
}

export function onAudioUnlocked(cb: () => void): () => void {
  unlockCallbacks.add(cb);
  return () => unlockCallbacks.delete(cb);
}

function notifyUnlocked(): void {
  unlockCallbacks.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore
    }
  });
}

export function unlockSharedAudio(): void {
  const ctx = getSharedAudioContext();
  if (!ctx) return;

  // Play a 1-sample silent buffer synchronously inside gesture to unlock iOS Safari & WeChat WebView
  try {
    const buf = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // ignore
  }

  if (ctx.state === 'suspended') {
    ctx
      .resume()
      .then(() => {
        notifyUnlocked();
      })
      .catch(() => {});
  } else if (ctx.state === 'running') {
    notifyUnlocked();
  }
}

export function bindGlobalAudioUnlock(): void {
  if (listenersBound || typeof window === 'undefined') return;
  listenersBound = true;
  const handler = () => {
    unlockSharedAudio();
  };
  window.addEventListener('touchstart', handler, { passive: true });
  window.addEventListener('touchend', handler, { passive: true });
  window.addEventListener('pointerdown', handler, { passive: true });
  window.addEventListener('click', handler, { passive: true });
  window.addEventListener('keydown', handler, { passive: true });
}
