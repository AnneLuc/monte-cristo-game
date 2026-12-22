import React, { useState } from 'react';
import { ENDINGS, FATE_TRACE_RULES } from '../data/endings';
import { CONVERGENCE_REQUIRED_ROUTES, ROUTES } from '../data/routes';
import { EndingId, GameState } from '../types/game';
import { EndingPosterModal } from './EndingPosterModal';
import { SceneBackdrop } from './SceneBackdrop';
import { TipModal } from './TipModal';

interface Props {
  endingId: EndingId;
  state: GameState;
  canRetry: boolean;
  onRetry: () => void;
  onOpenGallery: () => void;
  onStartConvergence: () => void;
  onReturnTitle: () => void;
}

export const EndingScreen: React.FC<Props> = ({
  endingId,
  state,
  canRetry,
  onRetry,
  onOpenGallery,
  onStartConvergence,
  onReturnTitle
}) => {
  const [posterOpen, setPosterOpen] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const ending = ENDINGS[endingId];
  const routeMeta = ROUTES[ending.routeId];
  const routeClueTotal = routeMeta.clueIds.length;
  const routeOwnedClues = routeMeta.clueIds.filter((id) => state.clues.includes(id)).length;
  const canLaunchConvergence =
    !ending.isBadEnd &&
    ending.routeId !== 'convergence' &&
    state.completedRoutes.length >= CONVERGENCE_REQUIRED_ROUTES;
  const fateTrace = FATE_TRACE_RULES.filter(
    (r) => r.routeId === ending.routeId && Boolean(state.flags[r.flag])
  ).slice(-5);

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
              letterSpacing: '0.16em',
              padding: '3px 11px',
              borderRadius: 999,
              border: `1px solid ${ending.isBadEnd ? '#e06e75' : routeMeta.accentColor}`,
              color: ending.isBadEnd ? '#ff9fa5' : 'var(--accent-gold-soft)',
              background: 'rgba(11, 16, 27, 0.76)'
            }}
          >
            {ending.code}
          </div>
          <h1
            style={{
              margin: '10px 0 4px',
              fontFamily: 'var(--font-serif)',
              fontSize: 27,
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

        {/* Fate Trajectory Recap (Dynamic memory of player's actual choices in this run) */}
        {!ending.isBadEnd && fateTrace.length > 0 && (
          <div
            style={{
              background: 'rgba(13, 19, 32, 0.88)',
              border: '1px solid rgba(212, 175, 106, 0.42)',
              borderRadius: 12,
              padding: '11px 13px'
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--accent-gold-soft)',
                marginBottom: 7,
                letterSpacing: '0.06em'
              }}
            >
              ✦ 你的命运抉择轨迹（你亲手织就了这个结局）
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {fateTrace.map((item) => (
                <div key={item.flag} style={{ fontSize: 11.5, color: '#dfd6c5', lineHeight: 1.5 }}>
                  <span style={{ color: routeMeta.accentColor, fontWeight: 700 }}>[{item.stage}]</span>{' '}
                  {item.summary}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Run summary stats (route-aware) */}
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
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>{routeMeta.statLabels.primary}值</div>
            <div style={{ color: '#e88b90', fontWeight: 700, fontSize: 15 }}>{state.iron}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>{routeMeta.statLabels.secondary}值</div>
            <div style={{ color: '#7cc4d9', fontWeight: 700, fontSize: 15 }}>{state.mercy}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>真相度</div>
            <div style={{ color: 'var(--accent-gold-soft)', fontWeight: 700, fontSize: 15 }}>{state.truth}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>
              {routeClueTotal > 0 ? '本篇密档' : '视角印章'}
            </div>
            <div style={{ color: 'var(--accent-gold-soft)', fontWeight: 700, fontSize: 15 }}>
              {routeClueTotal > 0 ? `${routeOwnedClues}/${routeClueTotal}` : `${state.completedRoutes.length}/4`}
            </div>
          </div>
        </div>

        {/* Route Seal Progress Hint */}
        {!ending.isBadEnd && ending.routeId !== 'convergence' && (
          <div
            style={{
              background: 'rgba(18, 28, 42, 0.86)',
              border: '1px solid rgba(124, 196, 217, 0.4)',
              borderRadius: 12,
              padding: '10px 12px',
              textAlign: 'center',
              fontSize: 12,
              color: '#d8ebf2',
              lineHeight: 1.55
            }}
          >
            ✦ 已点亮【{routeMeta.shortName}】命运印章（当前进度 {state.completedRoutes.length} / 4）
            {canLaunchConvergence
              ? ' · 跨视角《命运交汇》终极隐藏终章已开启！'
              : ` · 再通关 1 条其他视角即可解锁跨视角《命运交汇》终极真结局！`}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
          {ending.isBadEnd && canRetry && (
            <button className="primary-btn" onClick={onRetry}>
              ↺ 回溯至抉择前重试
            </button>
          )}
          {canLaunchConvergence && (
            <button className="primary-btn" onClick={onStartConvergence}>
              ✦ 开启《命运交汇》终极隐藏终章 →
            </button>
          )}
          <button
            className={!ending.isBadEnd && !canLaunchConvergence ? 'primary-btn' : 'secondary-btn'}
            onClick={() => setPosterOpen(true)}
          >
            🖼 生成 9:16 命运手札纪念海报（可保存分享）
          </button>
          <button className="secondary-btn" onClick={onOpenGallery}>
            查看全视角结局图鉴与解锁线索
          </button>
          <button className="secondary-btn" onClick={onReturnTitle}>
            返回命运书架 · 切换其他视角
          </button>
          <button
            type="button"
            onClick={() => setTipOpen(true)}
            style={{
              marginTop: 2,
              padding: '8px 12px',
              borderRadius: 999,
              background: 'rgba(15, 20, 32, 0.56)',
              border: '1px solid rgba(212, 175, 106, 0.28)',
              color: '#d9c59d',
              fontSize: 11.5,
              cursor: 'pointer',
              letterSpacing: '0.04em'
            }}
          >
            ☕ 请作者喝杯马赛咖啡（随心赞赏）
          </button>
        </div>
      </div>

      {posterOpen && (
        <EndingPosterModal
          endingId={endingId}
          state={state}
          onClose={() => setPosterOpen(false)}
        />
      )}

      {tipOpen && (
        <TipModal
          endingTitle={ending.title}
          onClose={() => setTipOpen(false)}
        />
      )}
    </div>
  );
};
