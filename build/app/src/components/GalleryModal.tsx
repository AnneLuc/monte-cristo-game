import React from 'react';
import { CHAPTERS, CHAPTER_ORDER } from '../data/chapters';
import { ENDINGS, ENDING_ORDER } from '../data/endings';
import { ChapterId, EndingId } from '../types/game';

interface Props {
  mode: 'chapters' | 'endings';
  unlockedChapters: ChapterId[];
  unlockedEndings: EndingId[];
  onJumpChapter: (id: ChapterId) => void;
  onClose: () => void;
}

export const GalleryModal: React.FC<Props> = ({
  mode,
  unlockedChapters,
  unlockedEndings,
  onJumpChapter,
  onClose
}) => {
  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              {mode === 'chapters' ? '📚 章节回溯（8 幕全篇）' : '🏆 结局图鉴（5 大命运）'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              {mode === 'chapters'
                ? '灰盒试玩版支持自由跳转任意章节检验节奏与分支'
                : `已收集结局 ${unlockedEndings.length} / ${ENDING_ORDER.length}`}
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        <div className="drawer-body">
          {mode === 'chapters'
            ? CHAPTER_ORDER.map((id) => {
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14, color: 'var(--accent-gold-soft)' }}>
                        {ch.title}
                      </div>
                      <span style={{ fontSize: 10, color: unlocked ? '#7cc4d9' : 'var(--accent-gold)' }}>
                        {unlocked ? '已解锁 · 点击重玩' : '导演试玩跳转 →'}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{ch.datePlace}</div>
                    <div style={{ fontSize: 12, color: '#d7d0c4', marginTop: 5, lineHeight: 1.5 }}>{ch.summary}</div>
                  </div>
                );
              })
            : ENDING_ORDER.map((id) => {
                const end = ENDINGS[id];
                const unlocked = unlockedEndings.includes(id);
                return (
                  <div key={id} className={`clue-item ${unlocked ? 'selected' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14, color: unlocked ? 'var(--accent-gold-soft)' : 'var(--text-muted)' }}>
                        {unlocked ? `${end.code} · ${end.title}` : `${end.code} · ？？？`}
                      </div>
                      <span style={{ fontSize: 10, color: unlocked ? '#7cc4d9' : 'var(--text-muted)' }}>
                        {unlocked ? '已达成' : '未解锁'}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: unlocked ? '#e4ddd0' : 'var(--text-muted)', marginTop: 6, lineHeight: 1.55 }}>
                      {unlocked ? end.quote : `达成线索：${end.unlockHint}`}
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </div>
  );
};
