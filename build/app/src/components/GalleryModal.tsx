import React, { useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { ENDINGS, ENDING_ORDER } from '../data/endings';
import { ALL_ROUTE_ORDER, ROUTES } from '../data/routes';
import { ChapterId, EndingId, PlayableRouteId, RouteId } from '../types/game';

interface Props {
  mode: 'chapters' | 'endings';
  initialRouteId?: RouteId;
  unlockedChapters: ChapterId[];
  unlockedEndings: EndingId[];
  completedRoutes: PlayableRouteId[];
  onJumpChapter: (id: ChapterId) => void;
  onClose: () => void;
}

export const GalleryModal: React.FC<Props> = ({
  mode,
  initialRouteId = 'dantes',
  unlockedChapters,
  unlockedEndings,
  completedRoutes,
  onJumpChapter,
  onClose
}) => {
  const [tabRoute, setTabRoute] = useState<RouteId>(initialRouteId);
  const currentRoute = ROUTES[tabRoute];

  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              {mode === 'chapters'
                ? '📚 多视角章节回溯（21 幕群像）'
                : `🏆 结局图鉴（${ENDING_ORDER.length} 大命运）`}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              {mode === 'chapters'
                ? '点击下方视角切换，支持导演自由跳转任意一幕检验分支'
                : `已收集结局 ${unlockedEndings.length} / ${ENDING_ORDER.length} · 视角印章 ${completedRoutes.length} / 4`}
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        {/* Route Filter Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            padding: '8px 14px',
            overflowX: 'auto',
            borderBottom: '1px solid rgba(212, 175, 106, 0.16)',
            flexShrink: 0
          }}
        >
          {ALL_ROUTE_ORDER.map((rid) => {
            const r = ROUTES[rid];
            const active = tabRoute === rid;
            const cleared = rid !== 'convergence' && completedRoutes.includes(rid);
            return (
              <button
                key={rid}
                type="button"
                onClick={() => setTabRoute(rid)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: active ? 700 : 500,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  background: active ? `${r.accentColor}2e` : 'rgba(18, 24, 38, 0.72)',
                  border: active ? `1px solid ${r.accentColor}` : '1px solid rgba(212, 175, 106, 0.22)',
                  color: active ? '#fff4de' : '#b7becd'
                }}
              >
                {r.shortName}
                {cleared ? ' ✓' : ''}
              </button>
            );
          })}
        </div>

        <div className="drawer-body">
          {mode === 'chapters' ? (
            <>
              <div
                style={{
                  fontSize: 11.5,
                  color: '#cfc7b7',
                  padding: '6px 10px',
                  borderRadius: 9,
                  background: 'rgba(212, 175, 106, 0.08)',
                  border: `1px solid ${currentRoute.accentColor}44`,
                  marginBottom: 8
                }}
              >
                <strong style={{ color: currentRoute.accentColor }}>{currentRoute.name}</strong> ·{' '}
                {currentRoute.tagline}
              </div>
              {currentRoute.chapters.map((id) => {
                const ch = CHAPTERS[id];
                const unlocked = unlockedChapters.includes(id);
                return (
                  <div
                    key={id}
                    className={`clue-item ${unlocked ? 'selected' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      onJumpChapter(id);
                      onClose();
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14, color: 'var(--accent-gold-soft)' }}>
                        {ch.title}
                      </div>
                      <span style={{ fontSize: 10, color: unlocked ? '#7cc4d9' : 'var(--accent-gold)', whiteSpace: 'nowrap' }}>
                        {unlocked ? '已解锁 · 重玩' : '试玩跳转 →'}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{ch.datePlace}</div>
                    <div style={{ fontSize: 12, color: '#d7d0c4', marginTop: 5, lineHeight: 1.5 }}>{ch.summary}</div>
                  </div>
                );
              })}
            </>
          ) : (
            currentRoute.endingIds.map((id) => {
              const end = ENDINGS[id];
              const unlocked = unlockedEndings.includes(id);
              return (
                <div key={id} className={`clue-item ${unlocked ? 'selected' : ''}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 700,
                        fontSize: 14,
                        color: unlocked ? 'var(--accent-gold-soft)' : 'var(--text-muted)'
                      }}
                    >
                      {unlocked ? `${end.code} · ${end.title}` : `${end.code} · ？？？`}
                    </div>
                    <span style={{ fontSize: 10, color: unlocked ? '#7cc4d9' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {unlocked ? '已达成' : '未解锁'}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: unlocked ? '#e4ddd0' : 'var(--text-muted)',
                      marginTop: 6,
                      lineHeight: 1.55
                    }}
                  >
                    {unlocked ? end.quote : `达成线索：${end.unlockHint}`}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
