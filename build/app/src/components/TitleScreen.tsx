import React from 'react';
import {
  CONVERGENCE_REQUIRED_ROUTES,
  PLAYABLE_ROUTE_ORDER,
  ROUTES
} from '../data/routes';
import { PlayableRouteId, RouteId } from '../types/game';
import { SceneBackdrop } from './SceneBackdrop';

interface Props {
  selectedRoute: RouteId;
  onSelectRoute: (routeId: RouteId) => void;
  routeSaves: Record<RouteId, boolean>;
  completedRoutes: PlayableRouteId[];
  unlockedEndingsCount: number;
  totalEndingsCount: number;
  unlockedChaptersCount: number;
  totalChaptersCount: number;
  onStartRoute: (routeId: RouteId) => void;
  onContinueRoute: (routeId: RouteId) => void;
  onOpenChapters: () => void;
  onOpenEndings: () => void;
  onOpenCodex: () => void;
  onOpenRashomon: () => void;
  bgmOn: boolean;
  onToggleBgm: () => void;
}

export const TitleScreen: React.FC<Props> = ({
  selectedRoute,
  onSelectRoute,
  routeSaves,
  completedRoutes,
  unlockedEndingsCount,
  totalEndingsCount,
  unlockedChaptersCount,
  totalChaptersCount,
  onStartRoute,
  onContinueRoute,
  onOpenChapters,
  onOpenEndings,
  onOpenCodex,
  onOpenRashomon,
  bgmOn,
  onToggleBgm
}) => {
  const activeRoute = ROUTES[selectedRoute];
  const hasActiveSave = routeSaves[selectedRoute];
  const convergenceUnlocked = completedRoutes.length >= CONVERGENCE_REQUIRED_ROUTES;

  return (
    <div className="stage-area" style={{ justifyContent: 'space-between' }}>
      <SceneBackdrop scene={activeRoute.backdrop} hideLocationStamp />

      {/* Minimalist circular antique-gold SVG music icon */}
      <button
        type="button"
        aria-label={bgmOn ? '关闭配乐' : '开启配乐'}
        title={bgmOn ? '关闭配乐' : '开启配乐'}
        onClick={onToggleBgm}
        style={{
          position: 'absolute',
          top: 'calc(12px + env(safe-area-inset-top, 0px))',
          right: 14,
          zIndex: 20,
          width: 34,
          height: 34,
          borderRadius: '50%',
          background: 'rgba(11, 16, 27, 0.52)',
          backdropFilter: 'blur(6px)',
          border: `1px solid ${bgmOn ? 'rgba(212, 175, 106, 0.55)' : 'rgba(154, 163, 184, 0.3)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: bgmOn ? '#f0d9a8' : '#8590a6'
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
          {!bgmOn && <line x1="3" y1="3" x2="21" y2="21" stroke="#d66c72" strokeWidth="2" />}
        </svg>
      </button>

      {/* Top Hero: Title + Selected Perspective Portrait */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: 'calc(14px + env(safe-area-inset-top, 0px)) 16px 0',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            fontSize: 9.5,
            letterSpacing: '0.24em',
            color: 'var(--accent-gold-soft)',
            fontFamily: 'Georgia, serif',
            marginBottom: 3,
            padding: '0 40px'
          }}
        >
          LE COMTE DE MONTE-CRISTO
        </div>

        <h1
          style={{
            margin: '0 0 8px',
            fontFamily: 'var(--font-serif)',
            fontSize: 23,
            letterSpacing: '0.1em',
            color: '#fff4df',
            textShadow: '0 4px 18px rgba(0, 0, 0, 0.8)'
          }}
        >
          基督山：归来手札
        </h1>

        {/* Selected Route Showcase Card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 11,
            textAlign: 'left',
            padding: '8px 11px',
            borderRadius: 13,
            background: 'rgba(11, 16, 28, 0.78)',
            backdropFilter: 'blur(8px)',
            border: `1.5px solid ${activeRoute.accentColor}88`,
            boxShadow: '0 14px 34px rgba(0, 0, 0, 0.58)'
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 66,
              height: 86,
              borderRadius: '34px 34px 10px 10px',
              border: `2px solid ${activeRoute.accentColor}`,
              overflow: 'hidden',
              flexShrink: 0,
              boxShadow: `0 6px 20px rgba(0,0,0,0.6), 0 0 18px ${activeRoute.accentColor}44`,
              background: '#0f1625'
            }}
          >
            <img
              src={`./assets/portraits/${activeRoute.portrait}.jpg`}
              alt={activeRoute.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top'
              }}
            />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 2 }}>
              <span
                style={{
                  fontSize: 9.5,
                  padding: '1px 6px',
                  borderRadius: 999,
                  background: `${activeRoute.accentColor}26`,
                  border: `1px solid ${activeRoute.accentColor}88`,
                  color: '#fff2d8',
                  fontWeight: 600
                }}
              >
                {activeRoute.badgeText}
              </span>
              <span style={{ fontSize: 10.5, color: activeRoute.accentColor, fontWeight: 600 }}>
                {activeRoute.title}
              </span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 15.5,
                fontWeight: 700,
                color: '#fff5e2',
                marginBottom: 3
              }}
            >
              {activeRoute.name}
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 11,
                lineHeight: 1.45,
                color: '#dcd3c3'
              }}
            >
              {activeRoute.description}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Area: Perspective Shelf + Convergence Banner + Actions */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '8px 15px calc(12px + env(safe-area-inset-bottom, 0px))',
          background:
            'linear-gradient(180deg, rgba(11,16,27,0) 0%, rgba(11,16,27,0.92) 20%, rgba(11,16,27,0.98) 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 7
        }}
      >
        {/* 4-Perspective Selector Shelf */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 6,
              padding: '0 2px'
            }}
          >
            <span style={{ fontSize: 11, color: 'var(--accent-gold-soft)', letterSpacing: '0.08em', fontWeight: 600 }}>
              选择命运视角（独立存档）
            </span>
            <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
              已点亮印章 {completedRoutes.length} / 4
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
            {PLAYABLE_ROUTE_ORDER.map((rid) => {
              const r = ROUTES[rid];
              const isSelected = selectedRoute === rid;
              const isCleared = completedRoutes.includes(rid);
              const hasLocalSave = routeSaves[rid];
              return (
                <button
                  key={rid}
                  type="button"
                  onClick={() => onSelectRoute(rid)}
                  style={{
                    position: 'relative',
                    padding: '6px 4px 5px',
                    borderRadius: 11,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    background: isSelected
                      ? 'linear-gradient(180deg, rgba(44, 34, 22, 0.96) 0%, rgba(18, 22, 34, 0.96) 100%)'
                      : 'rgba(15, 20, 32, 0.84)',
                    border: isSelected
                      ? `1.5px solid ${r.accentColor}`
                      : '1px solid rgba(212, 175, 106, 0.25)',
                    boxShadow: isSelected ? `0 0 16px ${r.accentColor}44` : 'none',
                    transition: 'all 0.16s ease'
                  }}
                >
                  {isCleared && (
                    <span
                      title="已通关此视角"
                      style={{
                        position: 'absolute',
                        top: 3,
                        right: 3,
                        fontSize: 9,
                        padding: '1px 4px',
                        borderRadius: 999,
                        background: 'rgba(212, 175, 106, 0.92)',
                        color: '#1b1409',
                        fontWeight: 800
                      }}
                    >
                      印
                    </span>
                  )}
                  {!isCleared && hasLocalSave && (
                    <span
                      title="有进行中的存档"
                      style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: '#7cc4d9',
                        boxShadow: '0 0 6px #7cc4d9'
                      }}
                    />
                  )}
                  <img
                    src={`./assets/portraits/${r.portrait}.jpg`}
                    alt={r.shortName}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      border: `1.5px solid ${isSelected ? r.accentColor : 'rgba(212,175,106,0.4)'}`
                    }}
                  />
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? '#fff3da' : '#c8c0b2',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {r.shortName}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Convergence True Finale Banner */}
        <button
          type="button"
          onClick={() => {
            if (convergenceUnlocked) {
              onSelectRoute('convergence');
            } else {
              onOpenEndings();
            }
          }}
          style={{
            width: '100%',
            padding: '8px 11px',
            borderRadius: 11,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            textAlign: 'left',
            background:
              selectedRoute === 'convergence'
                ? 'linear-gradient(135deg, rgba(32, 54, 68, 0.95) 0%, rgba(22, 30, 48, 0.96) 100%)'
                : convergenceUnlocked
                ? 'linear-gradient(135deg, rgba(24, 42, 56, 0.88) 0%, rgba(20, 24, 38, 0.92) 100%)'
                : 'rgba(16, 21, 34, 0.78)',
            border:
              selectedRoute === 'convergence'
                ? '1.5px solid #7cc4d9'
                : convergenceUnlocked
                ? '1px solid rgba(124, 196, 217, 0.65)'
                : '1px dashed rgba(212, 175, 106, 0.35)'
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: convergenceUnlocked ? '#9ce0f2' : '#d6c5a3' }}>
              ✦ 命运交汇终章 · 1838 地中海众生回响
            </div>
            <div style={{ fontSize: 10.5, color: '#9fa8bc', marginTop: 2 }}>
              {convergenceUnlocked
                ? `已点亮 ${completedRoutes.length}/4 视角印章 · 点击选中并开启跨视角真结局！`
                : `通关任意 ${CONVERGENCE_REQUIRED_ROUTES} 条视角解锁（当前 ${completedRoutes.length}/${CONVERGENCE_REQUIRED_ROUTES}，也可在章节回溯中预览）`}
            </div>
          </div>
          <span
            style={{
              fontSize: 10.5,
              whiteSpace: 'nowrap',
              color: convergenceUnlocked ? '#9ce0f2' : 'var(--accent-gold)',
              fontWeight: 700
            }}
          >
            {convergenceUnlocked ? '已解锁 →' : `${completedRoutes.length}/${CONVERGENCE_REQUIRED_ROUTES}`}
          </span>
        </button>

        {/* Primary Play CTA for selected perspective */}
        {hasActiveSave ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 8 }}>
            <button className="primary-btn" onClick={() => onContinueRoute(selectedRoute)}>
              继续 · {activeRoute.shortName}线
            </button>
            <button className="secondary-btn" onClick={() => onStartRoute(selectedRoute)}>
              重开本视角
            </button>
          </div>
        ) : (
          <button className="primary-btn" onClick={() => onStartRoute(selectedRoute)}>
            开启【{activeRoute.shortName}】视角 · {activeRoute.title}
          </button>
        )}

        {/* Secondary navigation */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          <button className="secondary-btn" style={{ padding: '9px 8px', fontSize: 12.5 }} onClick={onOpenChapters}>
            多视角章节 ({unlockedChaptersCount}/{totalChaptersCount})
          </button>
          <button className="secondary-btn" style={{ padding: '9px 8px', fontSize: 12.5 }} onClick={onOpenEndings}>
            结局图鉴 ({unlockedEndingsCount}/{totalEndingsCount})
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          <button className="secondary-btn" style={{ padding: '9px 8px', fontSize: 12.5 }} onClick={onOpenRashomon}>
            ⏳ 罗生门时间轴
          </button>
          <button className="secondary-btn" style={{ padding: '9px 8px', fontSize: 12.5 }} onClick={onOpenCodex}>
            ⚜ 典藏图鉴 · 成就
          </button>
        </div>
      </div>
    </div>
  );
};
