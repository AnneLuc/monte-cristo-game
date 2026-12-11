import React, { useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { ACHIEVEMENTS } from '../data/achievements';
import { CHAPTERS } from '../data/chapters';
import { CHARACTER_ORDER, CHARACTERS } from '../data/characters';
import { SIDE_STORIES } from '../data/sideStories';
import { BondKey, ChapterId, SideStoryChoice, SideStoryData, StatDelta } from '../types/game';
import { SceneBackdrop } from './SceneBackdrop';

interface Props {
  initialTab?: 'characters' | 'sides' | 'achievements';
  bonds: Record<BondKey, number>;
  unlockedChapters: ChapterId[];
  achievements: string[];
  completedSideStories: string[];
  francs: number;
  onCompleteSideStory: (storyId: string, delta: StatDelta) => void;
  onClose: () => void;
}

const BOND_LABELS: Record<BondKey, string> = {
  faria: '法利亚神父',
  mercedes: '梅塞苔丝',
  haydee: '海黛',
  morrel: '莫雷尔家族'
};

export const CodexModal: React.FC<Props> = ({
  initialTab = 'characters',
  bonds,
  unlockedChapters,
  achievements,
  completedSideStories,
  francs,
  onCompleteSideStory,
  onClose
}) => {
  const [tab, setTab] = useState<'characters' | 'sides' | 'achievements'>(initialTab);
  const [activeSide, setActiveSide] = useState<SideStoryData | null>(null);
  const [sideStep, setSideStep] = useState(0);
  const [selectedReply, setSelectedReply] = useState<SideStoryChoice | null>(null);

  const openSideStory = (story: SideStoryData) => {
    SoundEngine.play('chord');
    setActiveSide(story);
    setSideStep(0);
    setSelectedReply(null);
  };

  // Interactive playable Side Story overlay
  if (activeSide) {
    const inSteps = sideStep < activeSide.steps.length;
    const currentStep = inSteps ? activeSide.steps[sideStep] : null;
    const portraitId = selectedReply
      ? selectedReply.replyCharacter
      : currentStep?.character ?? activeSide.character;

    return (
      <div className="overlay-full" style={{ padding: 0, justifyContent: 'space-between' }}>
        <div className="stage-area" style={{ width: '100%', height: '100%' }}>
          <SceneBackdrop scene={activeSide.scene} />

          {/* Top bar */}
          <div className="top-hud">
            <div className="identity-pill">
              <span>🕯</span>
              <span>{activeSide.title}</span>
            </div>
            <button
              className="hud-btn"
              onClick={() => {
                setActiveSide(null);
                setSelectedReply(null);
              }}
            >
              返回图鉴
            </button>
          </div>

          {/* Oil portrait */}
          <div className="portrait-layer" style={{ paddingBottom: 210 }}>
            <div className="portrait-card">
              <div className="portrait-medallion" style={{ width: 162, height: 204 }}>
                <img
                  src={`./assets/portraits/${portraitId}.jpg`}
                  alt={portraitId}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
            </div>
          </div>

          {/* Story step or choice or epilogue reply */}
          {inSteps && currentStep ? (
            <div className="dialogue-zone">
              <div
                className="dialogue-box"
                onClick={() => {
                  SoundEngine.play('tap');
                  setSideStep((s) => s + 1);
                }}
              >
                <div className="speaker-row">
                  <span className={`speaker-name ${currentStep.narration ? 'narration' : ''}`}>
                    {currentStep.narration ? '— 羁绊回忆 —' : currentStep.speaker}
                  </span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {sideStep + 1} / {activeSide.steps.length} · 轻触继续
                  </span>
                </div>
                <div className={`dialogue-text ${currentStep.narration ? 'narration' : ''}`}>
                  {currentStep.text}
                </div>
              </div>
            </div>
          ) : !selectedReply ? (
            <div className="choice-panel">
              <div className="choice-prompt-card">
                🕯 {activeSide.choicePrompt}
              </div>
              {activeSide.choices.map((ch, idx) => {
                const needFrancs = ch.delta.francs && ch.delta.francs < 0 ? Math.abs(ch.delta.francs) : 0;
                const cantAfford = needFrancs > 0 && francs < needFrancs;
                return (
                  <button
                    key={idx}
                    className="choice-btn"
                    disabled={cantAfford}
                    style={{ opacity: cantAfford ? 0.5 : 1 }}
                    onClick={() => {
                      SoundEngine.play('present_ok');
                      setSelectedReply(ch);
                      onCompleteSideStory(activeSide.id, ch.delta);
                    }}
                  >
                    <div className="choice-btn-title">{ch.label}</div>
                    <div className="choice-btn-sub">
                      {cantAfford ? '法郎筹码不足（需先寻获基督山宝藏）' : ch.sublabel}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="dialogue-zone">
              <div className="dialogue-box">
                <div className="speaker-row">
                  <span className="speaker-name">{selectedReply.replySpeaker}</span>
                  <span style={{ fontSize: 10, color: '#7cc4d9' }}>✓ 羁绊支线已完成</span>
                </div>
                <div className="dialogue-text">{selectedReply.replyText}</div>
                <div style={{ marginTop: 12 }}>
                  <button
                    className="primary-btn"
                    onClick={() => {
                      SoundEngine.play('tap');
                      setActiveSide(null);
                      setSelectedReply(null);
                    }}
                  >
                    珍藏这段回忆，返回主线
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="drawer-sheet" onClick={onClose}>
      <div className="drawer-content" style={{ maxHeight: '84%' }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
              ⚜ 基督山典藏图鉴
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              16 位原著人物 · 4 段羁绊支线 · {achievements.length}/{ACHIEVEMENTS.length} 枚成就
            </div>
          </div>
          <button className="hud-btn" onClick={onClose}>
            关闭
          </button>
        </div>

        {/* Sub tabs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, padding: '8px 14px 4px' }}>
          <button
            className={`tool-pill ${tab === 'characters' ? 'active' : ''}`}
            style={{ justifyContent: 'center' }}
            onClick={() => setTab('characters')}
          >
            👥 人物图谱
          </button>
          <button
            className={`tool-pill ${tab === 'sides' ? 'active' : ''}`}
            style={{ justifyContent: 'center' }}
            onClick={() => setTab('sides')}
          >
            🕯 羁绊支线 ({completedSideStories.length}/{SIDE_STORIES.length})
          </button>
          <button
            className={`tool-pill ${tab === 'achievements' ? 'active' : ''}`}
            style={{ justifyContent: 'center' }}
            onClick={() => setTab('achievements')}
          >
            🏅 成就 ({achievements.length}/{ACHIEVEMENTS.length})
          </button>
        </div>

        <div className="drawer-body">
          {tab === 'characters' && (
            <>
              {/* Bond overview strip */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 6,
                  padding: '8px 10px',
                  borderRadius: 10,
                  background: 'rgba(212,175,106,0.09)',
                  border: '1px solid rgba(212,175,106,0.28)'
                }}
              >
                {(Object.keys(BOND_LABELS) as BondKey[]).map((k) => (
                  <div key={k} style={{ fontSize: 11.5, display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#e2d9c8' }}>{BOND_LABELS[k]}羁绊</span>
                    <strong style={{ color: 'var(--accent-gold-soft)' }}>{bonds[k] ?? 0}</strong>
                  </div>
                ))}
              </div>

              {CHARACTER_ORDER.map((id) => {
                const c = CHARACTERS[id];
                return (
                  <div key={id} className="clue-item" style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                    <img
                      src={`./assets/portraits/${id}.jpg`}
                      alt={c.name}
                      style={{
                        width: 56,
                        height: 72,
                        borderRadius: '28px 28px 8px 8px',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        border: `1.5px solid ${c.accentColor}`,
                        flexShrink: 0
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                        <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14, color: 'var(--accent-gold-soft)' }}>
                          {c.name}
                        </strong>
                        <span
                          style={{
                            fontSize: 10,
                            padding: '1px 6px',
                            borderRadius: 999,
                            border: '1px solid rgba(212,175,106,0.32)',
                            color: c.accentColor,
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {c.faction}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: '#a8b3c7', marginTop: 2 }}>{c.relationNote}</div>
                      <div style={{ fontSize: 12, color: '#dcd5c7', marginTop: 5, lineHeight: 1.5 }}>{c.bio}</div>
                    </div>
                  </div>
                );
              })}
            </>
          )}

          {tab === 'sides' &&
            SIDE_STORIES.map((story) => {
              const done = completedSideStories.includes(story.id);
              const unlocked = unlockedChapters.includes(story.unlockChapter) || done;
              const unlockName = CHAPTERS[story.unlockChapter]?.title ?? story.unlockChapter;
              return (
                <div
                  key={story.id}
                  className={`clue-item ${done ? 'selected' : ''}`}
                  style={{ display: 'flex', gap: 11, alignItems: 'center' }}
                >
                  <img
                    src={`./assets/portraits/${story.character}.jpg`}
                    alt={story.title}
                    style={{
                      width: 56,
                      height: 70,
                      borderRadius: '26px 26px 8px 8px',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      border: '1.5px solid var(--accent-gold)',
                      flexShrink: 0,
                      filter: unlocked ? 'none' : 'grayscale(0.65) brightness(0.7)'
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14, color: 'var(--accent-gold-soft)' }}>
                      {story.title}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{story.subtitle}</div>
                    <div style={{ marginTop: 8 }}>
                      <button
                        className="tool-pill"
                        style={
                          done
                            ? undefined
                            : {
                                background: 'rgba(212,175,106,0.22)',
                                borderColor: 'var(--accent-gold)'
                              }
                        }
                        onClick={() => openSideStory(story)}
                      >
                        {done ? '✓ 已体验 · 重温回忆' : unlocked ? '🕯 开启这段羁绊支线 →' : `🔓 预览开启（原定 ${unlockName} 解锁）`}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

          {tab === 'achievements' &&
            ACHIEVEMENTS.map((ach) => {
              const unlocked = achievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`clue-item ${unlocked ? 'selected' : ''}`}
                  style={{ display: 'flex', gap: 11, alignItems: 'center', opacity: unlocked ? 1 : 0.65 }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      border: `1.5px solid ${unlocked ? 'var(--accent-gold)' : 'rgba(154,163,184,0.35)'}`,
                      background: unlocked ? 'rgba(212,175,106,0.18)' : 'rgba(15,21,35,0.8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      flexShrink: 0
                    }}
                  >
                    {unlocked ? ach.icon : '🔒'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14, color: unlocked ? 'var(--accent-gold-soft)' : 'var(--text-muted)' }}>
                        {ach.title}
                      </strong>
                      <span style={{ fontSize: 10, color: unlocked ? '#7cc4d9' : 'var(--text-muted)' }}>
                        {unlocked ? '已达成' : '未解锁'}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: '#d5cebf', marginTop: 4, lineHeight: 1.45 }}>{ach.desc}</div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};
