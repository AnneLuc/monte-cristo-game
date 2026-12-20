import React, { useState } from 'react';
import { CHARACTERS, CHARACTER_ORDER, PARIS_CHAPTER_IDS } from '../data/characters';
import { CLUES } from '../data/clues';
import { ROUTES } from '../data/routes';
import { RouteId } from '../types/game';

interface Props {
  routeId: RouteId;
  currentChapterId?: string;
  unlockedChapters?: string[];
  ownedClues: string[];
  presentMode?: boolean;
  presentHint?: string;
  onPresent?: (clueId: string) => boolean;
  onClose: () => void;
}

export const EvidenceDrawer: React.FC<Props> = ({
  routeId,
  currentChapterId,
  unlockedChapters = [],
  ownedClues,
  presentMode = false,
  presentHint,
  onPresent,
  onClose
}) => {
  const routeCluePool = ROUTES[routeId]?.clueIds ?? [];
  const ordered = routeCluePool.filter((id) => ownedClues.includes(id));
  const [selectedId, setSelectedId] = useState<string | null>(ordered[ordered.length - 1] ?? null);
  const [activeTab, setActiveTab] = useState<'clues' | 'people'>('clues');

  const seenChapterSet = new Set<string>([...unlockedChapters, ...(currentChapterId ? [currentChapterId] : [])]);
  const inParisEra = PARIS_CHAPTER_IDS.some((cid) => seenChapterSet.has(cid));
  const unlockedPeople = CHARACTER_ORDER.filter((cid) => {
    const chs = CHARACTERS[cid]?.unlockChapters;
    if (!chs || chs.length === 0) return true;
    return chs.some((c) => seenChapterSet.has(c));
  });

  const handlePresentClick = () => {
    if (!selectedId || !onPresent) return;
    onPresent(selectedId);
    onClose();
  };

  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              {presentMode ? '⚖ 指证时刻 · 选择出示证物' : `📜 ${ROUTES[routeId].shortName} · 密档手札`}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              {presentMode
                ? presentHint ?? '挑选最能击穿对手谎言的铁证'
                : activeTab === 'clues'
                  ? `本视角已收录核心密档 ${ordered.length} / ${routeCluePool.length}`
                  : `已结识登场人物 ${unlockedPeople.length} / ${CHARACTER_ORDER.length} · 随章节推进自动更新`}
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        {!presentMode && (
          <div style={{ display: 'flex', gap: 8, padding: '8px 14px 4px', borderBottom: '1px solid rgba(212,175,106,0.16)' }}>
            <button
              className="hud-btn"
              onClick={() => setActiveTab('clues')}
              style={{
                flex: 1,
                padding: '7px 10px',
                borderColor: activeTab === 'clues' ? 'var(--accent-gold)' : 'rgba(212,175,106,0.25)',
                background: activeTab === 'clues' ? 'rgba(212,175,106,0.18)' : 'rgba(18,24,38,0.7)',
                color: activeTab === 'clues' ? '#fff3d6' : 'var(--text-muted)',
                fontWeight: activeTab === 'clues' ? 700 : 500
              }}
            >
              📜 密档证物 ({ordered.length}/{routeCluePool.length})
            </button>
            <button
              className="hud-btn"
              onClick={() => setActiveTab('people')}
              style={{
                flex: 1,
                padding: '7px 10px',
                borderColor: activeTab === 'people' ? 'var(--accent-gold)' : 'rgba(212,175,106,0.25)',
                background: activeTab === 'people' ? 'rgba(212,175,106,0.18)' : 'rgba(18,24,38,0.7)',
                color: activeTab === 'people' ? '#fff3d6' : 'var(--text-muted)',
                fontWeight: activeTab === 'people' ? 700 : 500
              }}
            >
              👤 人物关系志 ({unlockedPeople.length}/{CHARACTER_ORDER.length})
            </button>
          </div>
        )}

        <div className="drawer-body">
          {presentMode || activeTab === 'clues' ? (
            ordered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '28px 12px', color: 'var(--text-muted)', fontSize: 13 }}>
                手札尚为空白。推进剧情并查验关键信件与旧档后，证物将自动收录于此。
              </div>
            ) : (
              ordered.map((id) => {
                const clue = CLUES[id];
                const selected = selectedId === id;
                return (
                  <div
                    key={id}
                    className={`clue-item ${selected ? 'selected' : ''}`}
                    onClick={() => setSelectedId(id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14, color: 'var(--accent-gold-soft)' }}>
                        <span style={{ marginRight: 6 }}>{clue.icon}</span>
                        {clue.name}
                      </div>
                      <span
                        style={{
                          fontSize: 10,
                          padding: '2px 7px',
                          borderRadius: 999,
                          border: '1px solid rgba(212,175,106,0.35)',
                          color: 'var(--accent-gold)'
                        }}
                      >
                        {clue.tag}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: '#d7d0c4', marginTop: 6, lineHeight: 1.55 }}>
                      {selected ? clue.detailText : clue.shortDesc}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 6 }}>
                      {clue.code} · {clue.chapterLabel} · {clue.sourceCitation}
                    </div>
                  </div>
                );
              })
            )
          ) : (
            unlockedPeople.map((cid) => {
              const person = CHARACTERS[cid];
              const identityLine = inParisEra
                ? person.presentIdentity || person.role
                : person.pastIdentity || person.role;
              const desc = !inParisEra && person.earlyBio ? person.earlyBio : person.bio;
              return (
                <div
                  key={cid}
                  className="clue-item"
                  style={{ display: 'flex', gap: 11, alignItems: 'flex-start', borderColor: `${person.accentColor}55` }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 68,
                      borderRadius: '26px 26px 8px 8px',
                      overflow: 'hidden',
                      border: `1.5px solid ${person.accentColor}`,
                      flexShrink: 0,
                      background: person.cloakColor
                    }}
                  >
                    <img
                      src={`./assets/portraits/${cid}.jpg`}
                      alt={person.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14, color: '#fff3da' }}>
                        {person.name}
                      </div>
                      <span
                        style={{
                          fontSize: 10,
                          padding: '1px 6px',
                          borderRadius: 999,
                          border: `1px solid ${person.accentColor}66`,
                          color: person.accentColor,
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {person.faction}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: '#e6c585', marginTop: 3, fontWeight: 600 }}>
                      {inParisEra && person.pastIdentity && person.presentIdentity
                        ? `今昔：${person.pastIdentity} → ${person.presentIdentity}`
                        : `身份：${identityLine}`}
                    </div>
                    <div style={{ fontSize: 11, color: '#9ab6cf', marginTop: 3 }}>
                      关系：{person.relationNote}
                    </div>
                    <div style={{ fontSize: 11.5, color: '#d7d0c4', marginTop: 5, lineHeight: 1.5 }}>
                      {desc}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {presentMode && ordered.length > 0 && (
          <div style={{ padding: '10px 14px calc(14px + env(safe-area-inset-bottom, 0px))', borderTop: '1px solid rgba(212,175,106,0.2)' }}>
            <button className="primary-btn" disabled={!selectedId} onClick={handlePresentClick}>
              ⚖ 出示所选证物：{selectedId ? CLUES[selectedId].name : ''}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
