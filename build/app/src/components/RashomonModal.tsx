import React, { useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { RASHOMON_EVENTS } from '../data/rashomonTimeline';
import { ROUTES } from '../data/routes';
import { ChapterId } from '../types/game';

interface Props {
  unlockedChapters: ChapterId[];
  onJumpChapter: (chapterId: ChapterId) => void;
  onClose: () => void;
}

export const RashomonModal: React.FC<Props> = ({
  unlockedChapters,
  onJumpChapter,
  onClose
}) => {
  const [selectedEventId, setSelectedEventId] = useState<string>(RASHOMON_EVENTS[0].id);
  const activeEvent =
    RASHOMON_EVENTS.find((ev) => ev.id === selectedEventId) ?? RASHOMON_EVENTS[0];

  const totalEntries = RASHOMON_EVENTS.reduce((sum, ev) => sum + ev.entries.length, 0);
  const experiencedEntries = RASHOMON_EVENTS.reduce(
    (sum, ev) => sum + ev.entries.filter((e) => unlockedChapters.includes(e.chapterId)).length,
    0
  );

  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div className="drawer-content" style={{ maxHeight: '88vh' }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              ⏳ 1815–1838 罗生门交叉时间轴
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              同一历史时刻，四重视角并排对照 · 已亲历节点 {experiencedEntries}/{totalEntries}
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        {/* Horizontal Timeline Event Selector */}
        <div
          style={{
            display: 'flex',
            gap: 7,
            padding: '9px 14px',
            overflowX: 'auto',
            borderBottom: '1px solid rgba(212, 175, 106, 0.18)',
            flexShrink: 0
          }}
        >
          {RASHOMON_EVENTS.map((ev, idx) => {
            const active = ev.id === activeEvent.id;
            const visitedInEvent = ev.entries.filter((e) =>
              unlockedChapters.includes(e.chapterId)
            ).length;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => {
                  SoundEngine.play('tap');
                  setSelectedEventId(ev.id);
                }}
                style={{
                  padding: '6px 10px',
                  borderRadius: 10,
                  cursor: 'pointer',
                  textAlign: 'left',
                  flexShrink: 0,
                  background: active
                    ? 'linear-gradient(135deg, rgba(212, 175, 106, 0.25) 0%, rgba(28, 34, 52, 0.94) 100%)'
                    : 'rgba(15, 20, 32, 0.8)',
                  border: active
                    ? '1px solid var(--accent-gold)'
                    : '1px solid rgba(212, 175, 106, 0.22)'
                }}
              >
                <div style={{ fontSize: 9.5, color: active ? '#f6dfb0' : '#95a0b5', letterSpacing: '0.06em' }}>
                  0{idx + 1} · {ev.dateLabel}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: active ? '#fff5e0' : '#cfc7b9', marginTop: 2 }}>
                  {ev.entries.length} 视角对照 ({visitedInEvent}/{ev.entries.length})
                </div>
              </button>
            );
          })}
        </div>

        {/* Event Detail & Parallel Perspectives */}
        <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 12,
              background: 'linear-gradient(135deg, rgba(35, 29, 20, 0.9) 0%, rgba(16, 22, 36, 0.92) 100%)',
              border: '1px solid rgba(212, 175, 106, 0.4)'
            }}
          >
            <div style={{ fontSize: 10.5, color: 'var(--accent-gold)', letterSpacing: '0.08em' }}>
              {activeEvent.dateLabel} · {activeEvent.placeLabel}
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: '#fff3dc', marginTop: 3 }}>
              {activeEvent.title}
            </div>
            <div style={{ fontSize: 12, color: '#d7cebe', lineHeight: 1.55, marginTop: 4 }}>
              {activeEvent.subtitle}
            </div>
          </div>

          {activeEvent.entries.map((entry) => {
            const route = ROUTES[entry.routeId];
            const experienced = unlockedChapters.includes(entry.chapterId);
            return (
              <div
                key={`${activeEvent.id}-${entry.routeId}`}
                style={{
                  padding: '11px 12px',
                  borderRadius: 12,
                  background: experienced
                    ? 'linear-gradient(135deg, rgba(22, 27, 42, 0.95) 0%, rgba(14, 18, 30, 0.96) 100%)'
                    : 'rgba(13, 17, 28, 0.85)',
                  border: `1px solid ${experienced ? `${route.accentColor}88` : 'rgba(212, 175, 106, 0.22)'}`,
                  boxShadow: experienced ? `0 8px 20px rgba(0,0,0,0.45)` : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <img
                    src={`./assets/portraits/${entry.character}.jpg`}
                    alt={route.shortName}
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      border: `1.5px solid ${route.accentColor}`,
                      flexShrink: 0
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 700, color: '#fff3dc' }}>
                        {route.shortName}
                      </span>
                      <span
                        style={{
                          fontSize: 10,
                          padding: '1px 6px',
                          borderRadius: 999,
                          background: `${route.accentColor}24`,
                          border: `1px solid ${route.accentColor}66`,
                          color: '#f5e8cf'
                        }}
                      >
                        {entry.roleTag}
                      </span>
                    </div>
                    <div style={{ fontSize: 10.5, color: experienced ? '#7cc4d9' : '#96a0b4', marginTop: 2 }}>
                      {experienced ? `✦ 已亲历 · ${entry.chapterShort}` : `尚未亲历 · ${entry.chapterShort}`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      SoundEngine.play('tap');
                      onJumpChapter(entry.chapterId);
                      onClose();
                    }}
                    style={{
                      padding: '5px 9px',
                      borderRadius: 8,
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      background: `${route.accentColor}28`,
                      border: `1px solid ${route.accentColor}88`,
                      color: '#fff4de'
                    }}
                  >
                    亲历此幕 →
                  </button>
                </div>

                <div
                  style={{
                    fontSize: 12.5,
                    lineHeight: 1.65,
                    color: '#f2eadc',
                    fontFamily: 'var(--font-serif)',
                    padding: '7px 9px',
                    borderRadius: 8,
                    background: 'rgba(255, 248, 232, 0.05)',
                    borderLeft: `2.5px solid ${route.accentColor}`
                  }}
                >
                  {entry.monologue}
                </div>

                <div style={{ fontSize: 11.5, color: '#b7c2d4', lineHeight: 1.5, marginTop: 7 }}>
                  <strong style={{ color: 'var(--accent-gold)' }}>罗生门注脚：</strong>
                  {entry.hiddenTruth}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
