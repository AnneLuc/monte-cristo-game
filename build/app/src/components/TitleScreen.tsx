import React from 'react';
import { SceneBackdrop } from './SceneBackdrop';

interface Props {
  hasSave: boolean;
  unlockedEndingsCount: number;
  totalEndingsCount: number;
  unlockedChaptersCount: number;
  totalChaptersCount: number;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenChapters: () => void;
  onOpenEndings: () => void;
  onOpenCodex: () => void;
  bgmOn: boolean;
  onToggleBgm: () => void;
}

export const TitleScreen: React.FC<Props> = ({
  hasSave,
  unlockedEndingsCount,
  totalEndingsCount,
  unlockedChaptersCount,
  totalChaptersCount,
  onNewGame,
  onContinue,
  onOpenChapters,
  onOpenEndings,
  onOpenCodex,
  bgmOn,
  onToggleBgm
}) => {
  return (
    <div className="stage-area" style={{ justifyContent: 'space-between' }}>
      <SceneBackdrop scene="sc_sunrise_sea" hideLocationStamp />

      {/* Minimalist circular antique-gold SVG music icon */}
      <button
        type="button"
        aria-label={bgmOn ? '关闭配乐' : '开启配乐'}
        title={bgmOn ? '关闭配乐' : '开启配乐'}
        onClick={onToggleBgm}
        style={{
          position: 'absolute',
          top: 'calc(14px + env(safe-area-inset-top, 0px))',
          right: 14,
          zIndex: 20,
          width: 34,
          height: 34,
          borderRadius: '50%',
          background: 'rgba(11, 16, 27, 0.48)',
          backdropFilter: 'blur(6px)',
          border: `1px solid ${bgmOn ? 'rgba(212, 175, 106, 0.52)' : 'rgba(154, 163, 184, 0.3)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: bgmOn ? '#f0d9a8' : '#8590a6'
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
          {!bgmOn && <line x1="3" y1="3" x2="21" y2="21" stroke="#d66c72" strokeWidth="2" />}
        </svg>
      </button>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: 'calc(32px + env(safe-area-inset-top, 0px)) 24px 0',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: '0.28em',
            color: 'var(--accent-gold-soft)',
            fontFamily: 'Georgia, serif',
            marginBottom: 14
          }}
        >
          LE COMTE DE MONTE-CRISTO
        </div>

        {/* Museum-grade oil portrait centerpiece of the Count */}
        <div
          style={{
            position: 'relative',
            width: 138,
            height: 174,
            margin: '0 auto 16px',
            borderRadius: '72px 72px 18px 18px',
            border: '2px solid var(--accent-gold)',
            overflow: 'hidden',
            boxShadow:
              '0 18px 42px rgba(0, 0, 0, 0.68), 0 0 34px rgba(212, 175, 106, 0.32)',
            background: '#0f1625'
          }}
        >
          <img
            src="./assets/portraits/count.jpg"
            alt="基督山伯爵"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top'
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 4,
              borderRadius: '68px 68px 14px 14px',
              border: '1px solid rgba(240, 217, 168, 0.35)',
              pointerEvents: 'none'
            }}
          />
        </div>

        <h1
          style={{
            margin: '0 0 8px',
            fontFamily: 'var(--font-serif)',
            fontSize: 30,
            letterSpacing: '0.12em',
            color: '#fff4df',
            textShadow: '0 4px 18px rgba(0, 0, 0, 0.78)'
          }}
        >
          基督山：归来手札
        </h1>

        <p
          style={{
            margin: '0 auto',
            maxWidth: 280,
            fontSize: 12.5,
            lineHeight: 1.7,
            color: '#e8decb',
            textShadow: '0 2px 8px rgba(0,0,0,0.7)'
          }}
        >
          竖屏互动推理剧 · 8 幕全篇 · 四重化身 · 多轮盘问 · 5 大结局
        </p>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '20px 22px calc(20px + env(safe-area-inset-bottom, 0px))',
          background:
            'linear-gradient(180deg, rgba(11,16,27,0) 0%, rgba(11,16,27,0.92) 32%, rgba(11,16,27,0.98) 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}
      >
        {hasSave ? (
          <>
            <button className="primary-btn" onClick={onContinue}>
              继续阅读手札
            </button>
            <button className="secondary-btn" onClick={onNewGame}>
              重新开启 1815 马赛之旅
            </button>
          </>
        ) : (
          <button className="primary-btn" onClick={onNewGame}>
            翻开手札 · 开启 1815 马赛之旅
          </button>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button className="secondary-btn" onClick={onOpenChapters}>
            章节回溯 ({unlockedChaptersCount}/{totalChaptersCount})
          </button>
          <button className="secondary-btn" onClick={onOpenEndings}>
            结局图鉴 ({unlockedEndingsCount}/{totalEndingsCount})
          </button>
        </div>

        <button className="secondary-btn" onClick={onOpenCodex}>
          ⚜ 典藏图鉴（16 人物图谱 · 4 羁绊支线 · 成就）
        </button>

        <div
          style={{
            marginTop: 4,
            textAlign: 'center',
            fontSize: 10.5,
            lineHeight: 1.55,
            color: 'var(--text-muted)'
          }}
        >
          改编自大仲马公有领域经典名著《基督山伯爵》（1844）· 原创中文脚本
        </div>
      </div>
    </div>
  );
};
