import React, { useEffect, useRef, useState } from 'react';
import { INSTALLED_SCENES } from '../data/assets';
import { SceneId } from '../types/game';

interface Props {
  scene: SceneId;
  locationLabel?: string;
  hideLocationStamp?: boolean;
}

type ParticleMode = 'sea' | 'dust' | 'rain' | 'embers' | 'mist' | 'sunrise';

const SCENE_STYLES: Record<
  SceneId,
  {
    bg: string;
    label: string;
    accent: string;
    overlayType: 'sun' | 'moon' | 'prison' | 'storm' | 'torch' | 'spotlight' | 'candle' | 'sunrise';
    particle: ParticleMode;
  }
> = {
  sc_marseille_harbor: {
    bg: 'linear-gradient(180deg, #1b3b5c 0%, #2f6582 42%, #8e7b56 76%, #132131 100%)',
    label: '马赛港 · 地中海',
    accent: '#f0c97d',
    overlayType: 'sun',
    particle: 'sea'
  },
  sc_catalan_village: {
    bg: 'linear-gradient(180deg, #1f3352 0%, #5e4c49 48%, #8e6746 76%, #141722 100%)',
    label: '马赛 · 加泰罗尼亚海崖渔村',
    accent: '#f3be78',
    overlayType: 'sun',
    particle: 'sea'
  },
  sc_villefort_office: {
    bg: 'linear-gradient(180deg, #0d1626 0%, #1a2740 50%, #2b1d1c 100%)',
    label: '马赛司法署 · 审讯室',
    accent: '#8ca6cc',
    overlayType: 'moon',
    particle: 'dust'
  },
  sc_villefort_mansion: {
    bg: 'linear-gradient(180deg, #0b1120 0%, #1f1722 52%, #150e12 100%)',
    label: '巴黎 · 圣奥诺雷街维尔福公馆',
    accent: '#9fb4d4',
    overlayType: 'moon',
    particle: 'rain'
  },
  sc_chateau_if: {
    bg: 'linear-gradient(180deg, #070a10 0%, #141a24 55%, #0a0d12 100%)',
    label: '伊夫堡 · 第 34 号囚室',
    accent: '#6f849c',
    overlayType: 'prison',
    particle: 'dust'
  },
  sc_stormy_sea: {
    bg: 'linear-gradient(180deg, #060b14 0%, #0f2035 48%, #071320 100%)',
    label: '地中海 · 暴风夜海',
    accent: '#9cc4e4',
    overlayType: 'storm',
    particle: 'rain'
  },
  sc_monte_cristo_cave: {
    bg: 'linear-gradient(180deg, #120d08 0%, #2d1e10 52%, #0c0907 100%)',
    label: '基督山岛 · 斯帕达宝藏洞窟',
    accent: '#e8b95c',
    overlayType: 'torch',
    particle: 'embers'
  },
  sc_morrel_study: {
    bg: 'linear-gradient(180deg, #141923 0%, #28231b 55%, #111319 100%)',
    label: '马赛 · 莫雷尔商行书房',
    accent: '#e0a958',
    overlayType: 'candle',
    particle: 'embers'
  },
  sc_auteuil_garden: {
    bg: 'linear-gradient(180deg, #0e1726 0%, #1d2b2e 52%, #0d1418 100%)',
    label: '巴黎郊外 · 欧特伊庄园夜宴',
    accent: '#d4af6a',
    overlayType: 'moon',
    particle: 'mist'
  },
  sc_paris_chamber: {
    bg: 'linear-gradient(180deg, #0b101d 0%, #211d2b 48%, #0d0f18 100%)',
    label: '巴黎 · 贵族院与重罪法庭',
    accent: '#d4af6a',
    overlayType: 'spotlight',
    particle: 'dust'
  },
  sc_paris_bourse: {
    bg: 'linear-gradient(180deg, #18130d 0%, #332518 48%, #100e14 100%)',
    label: '巴黎 · 丹格拉尔银行与交易所',
    accent: '#e2b96c',
    overlayType: 'spotlight',
    particle: 'dust'
  },
  sc_mercedes_night: {
    bg: 'linear-gradient(180deg, #0b1222 0%, #221b2c 52%, #191318 100%)',
    label: '巴黎 · 烛影深夜书房',
    accent: '#e89d6b',
    overlayType: 'candle',
    particle: 'embers'
  },
  sc_roman_catacomb: {
    bg: 'linear-gradient(180deg, #0d0b0a 0%, #241914 55%, #090707 100%)',
    label: '罗马郊外 · 地下石室',
    accent: '#db8642',
    overlayType: 'torch',
    particle: 'embers'
  },
  sc_sunrise_sea: {
    bg: 'linear-gradient(180deg, #1c3557 0%, #6d5f78 36%, #d99b66 64%, #18344c 100%)',
    label: '地中海 · 十月五日破晓',
    accent: '#ffd59c',
    overlayType: 'sunrise',
    particle: 'sunrise'
  }
};

export const SceneBackdrop: React.FC<Props> = ({
  scene,
  locationLabel,
  hideLocationStamp = false
}) => {
  const cfg = SCENE_STYLES[scene];
  const [imgAvailable, setImgAvailable] = useState(INSTALLED_SCENES.has(scene));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setImgAvailable(INSTALLED_SCENES.has(scene));
  }, [scene]);

  // Lightweight 60fps atmospheric particle canvas (rain, torch embers, sunbeam dust, sea shimmer)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 390;
    const h = 844;
    canvas.width = w;
    canvas.height = h;

    const count = cfg.particle === 'rain' ? 54 : 26;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.7,
      vx:
        cfg.particle === 'rain'
          ? -1.8 - Math.random() * 1.4
          : (Math.random() - 0.5) * 0.35,
      vy:
        cfg.particle === 'rain'
          ? 8 + Math.random() * 5
          : cfg.particle === 'embers'
          ? -(0.35 + Math.random() * 0.65)
          : (Math.random() - 0.3) * 0.28,
      alpha: 0.18 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2
    }));

    let rafId = 0;
    let tick = 0;
    const render = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > h + 10) {
          p.y = -10;
          p.x = Math.random() * w;
        }
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const flicker = 0.65 + 0.35 * Math.sin(tick * 2 + p.phase);

        if (cfg.particle === 'rain') {
          ctx.strokeStyle = `rgba(195, 224, 248, ${p.alpha * 0.45})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2.4, p.y + p.vy * 2.4);
          ctx.stroke();
        } else if (cfg.particle === 'embers') {
          ctx.fillStyle = `rgba(246, 185, 96, ${p.alpha * flicker})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (cfg.particle === 'sea' || cfg.particle === 'sunrise') {
          ctx.fillStyle = `rgba(255, 226, 168, ${p.alpha * flicker * 0.8})`;
          ctx.beginPath();
          ctx.ellipse(p.x, Math.max(460, p.y), p.r * 3.5, p.r * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(225, 218, 200, ${p.alpha * flicker * 0.65})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [cfg.particle]);

  return (
    <div className="scene-layer" style={{ background: cfg.bg }}>
      {/* Optional full-bleed oil painting scene backdrop (auto-activates when JPG is present) */}
      {imgAvailable && (
        <img
          src={`./assets/scenes/${scene}.jpg`}
          alt={cfg.label}
          onError={() => setImgAvailable(false)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.92
          }}
        />
      )}

      {/* Rich architectural SVG fallback when scene JPG is not present */}
      {!imgAvailable && (
        <svg
          viewBox="0 0 390 844"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%', display: 'block', opacity: 0.85 }}
        >
          <defs>
            <radialGradient id="sceneGlow" cx="50%" cy="28%" r="55%">
              <stop offset="0%" stopColor={cfg.accent} stopOpacity="0.45" />
              <stop offset="100%" stopColor={cfg.accent} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={cfg.accent} stopOpacity="0.38" />
              <stop offset="100%" stopColor={cfg.accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="390" height="844" fill="url(#sceneGlow)" />

          {cfg.overlayType === 'sun' && (
            <>
              <circle cx="195" cy="180" r="74" fill="#ffe4a8" opacity="0.26" />
              <path d="M0 445 Q80 410 155 442 L155 465 L0 465 Z" fill="#16283b" opacity="0.55" />
              <path d="M245 430 L245 330 L292 420 Z" fill="#0d1a29" opacity="0.62" />
              <path d="M242 430 L242 355 L208 422 Z" fill="#0d1a29" opacity="0.5" />
              <path d="M196 432 Q250 448 308 432 L298 446 L206 446 Z" fill="#0a1320" opacity="0.72" />
              <path d="M0 460 Q95 446 195 460 T390 460 L390 844 L0 844 Z" fill="#0d2236" opacity="0.58" />
            </>
          )}

          {cfg.overlayType === 'prison' && (
            <>
              <polygon points="155,70 235,70 325,540 65,540" fill="url(#beamGrad)" opacity="0.62" />
              <rect x="155" y="70" width="80" height="105" fill="#05080f" stroke="#455368" strokeWidth="4" />
              <line x1="182" y1="70" x2="182" y2="175" stroke="#53647c" strokeWidth="4" />
              <line x1="208" y1="70" x2="208" y2="175" stroke="#53647c" strokeWidth="4" />
              <line x1="155" y1="122" x2="235" y2="122" stroke="#53647c" strokeWidth="3" />
            </>
          )}

          {cfg.overlayType === 'storm' && (
            <>
              <polyline points="260,30 225,130 250,140 205,260" fill="none" stroke="#d8ecff" strokeWidth="2.5" opacity="0.62" />
              <path d="M0 440 Q65 400 130 435 T260 425 T390 445 L390 844 L0 844 Z" fill="#071324" opacity="0.76" />
              <path d="M0 490 Q95 455 195 490 T390 480 L390 844 L0 844 Z" fill="#050c17" opacity="0.86" />
            </>
          )}

          {cfg.overlayType === 'spotlight' && (
            <>
              <polygon points="120,0 270,0 355,620 35,620" fill="url(#beamGrad)" opacity="0.7" />
              <rect x="24" y="40" width="26" height="580" fill="#171926" opacity="0.78" />
              <rect x="340" y="40" width="26" height="580" fill="#171926" opacity="0.78" />
              <path d="M50 110 Q195 30 340 110" fill="none" stroke="#d4af6a" strokeWidth="1.6" opacity="0.4" />
            </>
          )}

          {(cfg.overlayType === 'torch' || cfg.overlayType === 'candle') && (
            <>
              <circle cx="195" cy="240" r="150" fill={cfg.accent} opacity="0.2" />
              <path d="M36 580 Q195 30 354 580" fill="none" stroke={cfg.accent} strokeWidth="1.4" opacity="0.28" />
            </>
          )}

          {cfg.overlayType === 'moon' && (
            <>
              <circle cx="290" cy="145" r="36" fill="#d7e4f7" opacity="0.32" />
              <rect x="46" y="80" width="90" height="240" fill="none" stroke="#7d95b8" strokeWidth="2" opacity="0.3" />
              <line x1="91" y1="80" x2="91" y2="320" stroke="#7d95b8" strokeWidth="1.5" opacity="0.26" />
              <line x1="46" y1="185" x2="136" y2="185" stroke="#7d95b8" strokeWidth="1.5" opacity="0.26" />
            </>
          )}

          {cfg.overlayType === 'sunrise' && (
            <>
              <circle cx="195" cy="465" r="102" fill="#ffd99e" opacity="0.38" />
              <path d="M180 460 L180 390 L215 454 Z" fill="#fff6e6" opacity="0.82" />
              <path d="M0 470 L390 470 L390 844 L0 844 Z" fill="#11263b" opacity="0.6" />
              <line x1="120" y1="505" x2="270" y2="505" stroke="#ffd99e" strokeWidth="2" opacity="0.45" />
              <line x1="150" y1="528" x2="240" y2="528" stroke="#ffd99e" strokeWidth="1.5" opacity="0.35" />
            </>
          )}
        </svg>
      )}

      {/* Atmospheric live particles layer */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      />

      {/* Soft dark gradient on bottom third to guarantee crisp dialogue box contrast */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,12,22,0.22) 0%, rgba(8,12,22,0.06) 45%, rgba(8,12,22,0.72) 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Subtle top-left safe-zone location stamp (0 overlap with center or dual portraits) */}
      {!hideLocationStamp && (
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 12,
            maxWidth: 'calc(100% - 24px)',
            fontSize: 10.5,
            letterSpacing: '0.1em',
            color: 'rgba(245, 226, 184, 0.88)',
            fontFamily: 'var(--font-serif)',
            background: 'rgba(8, 12, 22, 0.6)',
            backdropFilter: 'blur(5px)',
            padding: '3px 9px',
            borderRadius: 999,
            border: '1px solid rgba(212, 175, 106, 0.32)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            zIndex: 6
          }}
        >
          ✦ {locationLabel ?? cfg.label}
        </div>
      )}
    </div>
  );
};
