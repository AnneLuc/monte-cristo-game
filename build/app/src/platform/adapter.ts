/**
 * PlatformAdapter: 统一封装浏览器 / 微信小游戏(wx) / 抖音小游戏(tt) 基础能力，
 * 确保本工程零重构即可桥接小游戏运行时。
 */

interface MiniGameGlobal {
  getStorageSync?: (key: string) => string;
  setStorageSync?: (key: string, value: string) => void;
  removeStorageSync?: (key: string) => void;
  vibrateShort?: (opts?: { type?: 'heavy' | 'medium' | 'light' }) => void;
}

declare global {
  interface Window {
    wx?: MiniGameGlobal;
    tt?: MiniGameGlobal;
  }
}

export type PlatformKind = 'wechat' | 'douyin' | 'web';

function detectPlatform(): PlatformKind {
  if (typeof window !== 'undefined') {
    if (window.wx && typeof window.wx.getStorageSync === 'function') return 'wechat';
    if (window.tt && typeof window.tt.getStorageSync === 'function') return 'douyin';
  }
  return 'web';
}

const platformKind = detectPlatform();

function getMiniGlobal(): MiniGameGlobal | undefined {
  if (typeof window === 'undefined') return undefined;
  if (platformKind === 'wechat') return window.wx;
  if (platformKind === 'douyin') return window.tt;
  return undefined;
}

export const PlatformAdapter = {
  kind: platformKind,

  getStorage<T>(key: string): T | null {
    try {
      const mini = getMiniGlobal();
      const raw = mini?.getStorageSync
        ? mini.getStorageSync(key)
        : window.localStorage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  setStorage<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      const mini = getMiniGlobal();
      if (mini?.setStorageSync) {
        mini.setStorageSync(key, serialized);
      } else {
        window.localStorage.setItem(key, serialized);
      }
    } catch {
      // ignore storage quota errors
    }
  },

  removeStorage(key: string): void {
    try {
      const mini = getMiniGlobal();
      if (mini?.removeStorageSync) {
        mini.removeStorageSync(key);
      } else {
        window.localStorage.removeItem(key);
      }
    } catch {
      // ignore
    }
  },

  vibrate(intensity: 'light' | 'medium' | 'heavy' = 'light'): void {
    try {
      const mini = getMiniGlobal();
      if (mini?.vibrateShort) {
        mini.vibrateShort({ type: intensity });
        return;
      }
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        const ms = intensity === 'heavy' ? 40 : intensity === 'medium' ? 22 : 12;
        navigator.vibrate(ms);
      }
    } catch {
      // ignore
    }
  }
};
