import React from 'react';
import { ENDINGS } from '../data/endings';
import { EndingId, GameState } from '../types/game';
import { SceneBackdrop } from './SceneBackdrop';

interface Props {
  endingId: EndingId;
  state: GameState;
  canRetry: boolean;
  onRetry: () => void;
  onOpenGallery: () => void;
  onReturnTitle: () => void;
}

export const EndingScreen: React.FC<Props> = ({
  endingId,
  state,
  canRetry,
  onRetry,
  onOpenGallery,
  onReturnTitle
}) => {
  const ending = ENDINGS[endingId];

  return (
    <div className="stage-area" style={{ justifyContent: 'space-between' }}>
      <SceneBackdrop scene={ending.scene} hideLocationStamp />

      <div
        style={{
          position: 'relative',
          zIndex: 12,
          flex: 1,
          overflowY: 'auto',
          padding: 'calc(24px + env(safe-area-inset-top, 0px)) 16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              fontSize: 11,
              letterSpacing: '0.2em',
              padding: '3px 10px',
              borderRadius: 999,
              border: `1px solid ${ending.isBadEnd ? '#e06e75' : 'var(--accent-gold)'}`,
              color: ending.isBadEnd ? '#ff9fa5' : 'var(--accent-gold-soft)',
              background: 'rgba(11, 16, 27, 0.72)'
            }}
          >
            {ending.code}
          </div>
          <h1
            style={{
              margin: '10px 0 4px',
              fontFamily: 'var(--font-serif)',
              fontSize: 28,
              letterSpacing: '0.1em',
              color: '#fff5e2'
            }}
          >
            {ending.title}
          </h1>
          <div style={{ fontSize: 12.5, color: '#dfd6c7' }}>{ending.subtitle}</div>
        </div>

        {/* Parchment epilogue / farewell letter */}
        <div className="prop-card" style={{ maxHeight: 'none' }}>
          {ending.letterTitle && (
            <div className="prop-header">
              <div className="prop-title" style={{ fontSize: 16 }}>
                {ending.letterTitle}
              </div>
            </div>
          )}

          {ending.letterBody.map((para, i) => (
            <p key={i} className="prop-paragraph">
              {para}
            </p>
          ))}

          {ending.signature && (
            <div
              style={{
                textAlign: 'right',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 13.5,
                marginTop: 12,
                color: '#4c341d'
              }}
            >
              —— {ending.signature}
            </div>
          )}
        </div>

        {/* Run summary stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 6,
            background: 'rgba(11, 16, 27, 0.84)',
            border: '1px solid var(--border-gold)',
            borderRadius: 12,
            padding: '10px 6px',
            textAlign: 'center',
            fontSize: 12
          }}
        >
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>铁腕值</div>
            <div style={{ color: '#e88b90', fontWeight: 700, fontSize: 15 }}>{state.iron}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>仁心值</div>
            <div style={{ color: '#7cc4d9', fontWeight: 700, fontSize: 15 }}>{state.mercy}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>真相度</div>
            <div style={{ color: 'var(--accent-gold-soft)', fontWeight: 700, fontSize: 15 }}>{state.truth}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>密档收录</div>
            <div style={{ color: 'var(--accent-gold-soft)', fontWeight: 700, fontSize: 15 }}>
              {state.clues.length}/10
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
          {ending.isBadEnd && canRetry && (
            <button className="primary-btn" onClick={onRetry}>
              ↺ 回溯至抉择前重试
            </button>
          )}
          <button className={ending.isBadEnd ? 'secondary-btn' : 'primary-btn'} onClick={onOpenGallery}>
            查看结局图鉴与解锁提示
          </button>
          <button className="secondary-btn" onClick={onReturnTitle}>
            返回标题主界面
          </button>
        </div>
      </div>
    </div>
  );
};
