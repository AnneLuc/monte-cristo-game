import React, { useState } from 'react';
import { BgmEngine } from './audio/bgmEngine';
import { SoundEngine } from './audio/soundEngine';
import { ChapterIntro } from './components/ChapterIntro';
import { CharacterPortrait } from './components/CharacterPortrait';
import { ChoicePanel } from './components/ChoicePanel';
import { CodexModal } from './components/CodexModal';
import { DialogueBox } from './components/DialogueBox';
import { EndingScreen } from './components/EndingScreen';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { GalleryModal } from './components/GalleryModal';
import { IdentityOverlay } from './components/IdentityOverlay';
import { MinigameOverlay } from './components/MinigameOverlay';
import { ParisBoard } from './components/ParisBoard';
import { PropModal } from './components/PropModal';
import { RashomonModal } from './components/RashomonModal';
import { SceneBackdrop } from './components/SceneBackdrop';
import { TitleScreen } from './components/TitleScreen';
import { ACHIEVEMENT_MAP } from './data/achievements';
import { CLUES } from './data/clues';
import { ENDING_ORDER } from './data/endings';
import { IDENTITIES } from './data/identities';
import { ROUTES } from './data/routes';
import { useGameEngine } from './engine/useGameEngine';

export default function App() {
  const engine = useGameEngine();
  const [drawerCluesOpen, setDrawerCluesOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [galleryMode, setGalleryMode] = useState<'chapters' | 'endings' | null>(null);
  const [codexTab, setCodexTab] = useState<'characters' | 'sides' | 'achievements' | null>(null);
  const [rashomonOpen, setRashomonOpen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [bgmOn, setBgmOn] = useState(true);

  const identityMeta = IDENTITIES[engine.state.identity] ?? IDENTITIES.dantes;
  const activeRouteMeta = ROUTES[engine.state.routeId] ?? ROUTES.dantes;
  const routeClueTotal = activeRouteMeta.clueIds.length;
  const routeOwnedClues = activeRouteMeta.clueIds.filter((id) => engine.state.clues.includes(id)).length;
  const node = engine.currentNode;
  const isPresentNode = node.type === 'present_evidence';
  const resolvedLocationLabel =
    ('locationLabel' in node && node.locationLabel) ? node.locationLabel : engine.chapter.locationLabel;

  const handleToggleSfx = () => {
    const next = SoundEngine.toggleMute();
    setSfxMuted(next);
  };

  const handleToggleBgm = () => {
    const next = BgmEngine.toggle();
    setBgmOn(next);
  };

  return (
    <div className="viewport-shell" onPointerDown={() => BgmEngine.unlock()}>
      <div className={`phone-frame ${engine.activeEffect === 'shake' ? 'fx-shake' : ''}`}>
        {engine.activeEffect === 'flash' && <div className="fx-flash-overlay white" />}
        {engine.activeEffect === 'gold-flash' && <div className="fx-flash-overlay gold" />}
        {engine.activeEffect === 'heartbeat' && <div className="fx-vignette-danger" />}

        {/* Clue acquired toast */}
        {engine.clueToast && CLUES[engine.clueToast] && (
          <div className="clue-toast">
            <span style={{ fontSize: 22 }}>{CLUES[engine.clueToast].icon}</span>
            <div>
              <div style={{ fontSize: 10, color: 'var(--accent-gold)', letterSpacing: '0.1em' }}>
                密档已收录 · {CLUES[engine.clueToast].code}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, fontFamily: 'var(--font-serif)', color: '#fff3dc' }}>
                {CLUES[engine.clueToast].name}
              </div>
            </div>
          </div>
        )}

        {/* Achievement unlocked toast (bottom-docked on EndingScreen so it never covers the title) */}
        {engine.achievementToast && ACHIEVEMENT_MAP[engine.achievementToast] && (
          <div
            className="clue-toast"
            style={
              engine.screen === 'ending'
                ? {
                    top: 'auto',
                    bottom: 20,
                    borderColor: '#f0d9a8',
                    background: 'linear-gradient(135deg, rgba(48, 36, 18, 0.98) 0%, rgba(20, 26, 42, 0.98) 100%)'
                  }
                : {
                    top: engine.clueToast ? 136 : 76,
                    borderColor: '#f0d9a8',
                    background: 'linear-gradient(135deg, rgba(48, 36, 18, 0.98) 0%, rgba(20, 26, 42, 0.98) 100%)'
                  }
            }
          >
            <span style={{ fontSize: 22 }}>{ACHIEVEMENT_MAP[engine.achievementToast].icon}</span>
            <div>
              <div style={{ fontSize: 10, color: '#7cc4d9', letterSpacing: '0.1em' }}>
                🏅 名场面成就达成
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, fontFamily: 'var(--font-serif)', color: '#fff4df' }}>
                {ACHIEVEMENT_MAP[engine.achievementToast].title}
              </div>
            </div>
          </div>
        )}

        {/* Screen: Title (Multi-Perspective Bookshelf) */}
        {engine.screen === 'title' && (
          <TitleScreen
            selectedRoute={engine.selectedRoute}
            onSelectRoute={(rid) => {
              SoundEngine.play('tap');
              engine.setSelectedRoute(rid);
            }}
            routeSaves={engine.routeSaves}
            completedRoutes={engine.meta.completedRoutes}
            unlockedEndingsCount={engine.meta.unlockedEndings.length}
            totalEndingsCount={ENDING_ORDER.length}
            unlockedChaptersCount={engine.meta.unlockedChapters.length}
            totalChaptersCount={engine.meta.totalChapters}
            onStartRoute={(rid) => engine.startRoute(rid)}
            onContinueRoute={(rid) => engine.continueRoute(rid)}
            onOpenChapters={() => setGalleryMode('chapters')}
            onOpenEndings={() => setGalleryMode('endings')}
            onOpenCodex={() => setCodexTab('characters')}
            onOpenRashomon={() => setRashomonOpen(true)}
            bgmOn={bgmOn}
            onToggleBgm={handleToggleBgm}
          />
        )}

        {/* Screen: Ending */}
        {engine.screen === 'ending' && engine.activeEnding && (
          <EndingScreen
            endingId={engine.activeEnding.endingId}
            state={engine.state}
            canRetry={Boolean(engine.activeEnding.retryNodeId)}
            onRetry={engine.retryFromBadEnd}
            onOpenGallery={() => setGalleryMode('endings')}
            onStartConvergence={() => engine.startRoute('convergence')}
            onReturnTitle={engine.returnToTitle}
          />
        )}

        {/* Screen: Play */}
        {engine.screen === 'play' && (
          <>
            {/* Top HUD */}
            <header className="top-hud">
              <div
                className="identity-pill"
                style={{ borderColor: `${identityMeta.accentColor}88` }}
                title={identityMeta.title}
              >
                <span className="identity-emblem">{identityMeta.emblem}</span>
                <span>{identityMeta.name}</span>
              </div>

              <div className="hud-actions">
                <button className="hud-btn" onClick={() => setCodexTab('sides')} title="人物图谱、羁绊支线与成就">
                  图鉴
                </button>
                <button className="hud-btn" onClick={() => setGalleryMode('chapters')}>
                  章节
                </button>
                <button
                  className="hud-btn"
                  onClick={handleToggleBgm}
                  title={bgmOn ? '关闭配乐' : '开启配乐'}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 26, padding: 0, color: bgmOn ? '#f0d9a8' : '#7a8499' }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                    {!bgmOn && <line x1="3" y1="3" x2="21" y2="21" stroke="#d66c72" strokeWidth="2.2" />}
                  </svg>
                </button>
                <button
                  className="hud-btn"
                  onClick={handleToggleSfx}
                  title={sfxMuted ? '开启音效' : '关闭音效'}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 26, padding: 0, color: sfxMuted ? '#7a8499' : '#f0d9a8' }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    {sfxMuted ? (
                      <>
                        <line x1="23" y1="9" x2="17" y2="15" stroke="#d66c72" />
                        <line x1="17" y1="9" x2="23" y2="15" stroke="#d66c72" />
                      </>
                    ) : (
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    )}
                  </svg>
                </button>
                <button className="hud-btn" onClick={engine.returnToTitle}>
                  书架
                </button>
              </div>
            </header>

            {/* Route-aware Balance, Francs & exposure strip */}
            <div className="stats-strip">
              <span className="stat-chip">
                {engine.state.francs > 0 ? (
                  <>
                    💰 <strong>{Math.round(engine.state.francs / 10000)}万</strong>法郎
                  </>
                ) : (
                  engine.chapter.title
                )}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="stat-chip">
                  {activeRouteMeta.statLabels.primary} <strong>{engine.state.iron}</strong>
                </span>
                <span className="stat-chip">
                  {activeRouteMeta.statLabels.secondary} <strong>{engine.state.mercy}</strong>
                </span>
                {engine.state.routeId === 'dantes' || isPresentNode ? (
                  <span className={`stat-chip ${engine.state.exposure >= 2 ? 'danger' : ''}`}>
                    破绽 <strong>{engine.state.exposure}/3</strong>
                  </span>
                ) : (
                  <span className="stat-chip">
                    真相 <strong>{engine.state.truth}</strong>
                  </span>
                )}
              </div>
            </div>

            {/* Stage */}
            <main className="stage-area">
              <SceneBackdrop scene={engine.state.scene} locationLabel={resolvedLocationLabel} />

              {(node.type === 'dialogue' || node.type === 'choice' || node.type === 'present_evidence') && (
                <CharacterPortrait
                  character={node.character}
                  mood={node.mood}
                  secondaryCharacter={node.secondaryCharacter}
                  secondaryMood={node.secondaryMood}
                  compact={node.type === 'choice'}
                />
              )}

              {node.type === 'present_evidence' && (
                <div className="present-banner">
                  <div className="present-tag">⚖ 证物指证时刻</div>
                  <div className="present-statement">
                    <strong>{node.speaker}：</strong>
                    {node.statement}
                  </div>
                  <div className="present-actions">
                    <span style={{ fontSize: 11.5, color: '#f3d9ad' }}>{node.prompt}</span>
                    <button
                      className="tool-pill highlight"
                      style={{ whiteSpace: 'nowrap' }}
                      onClick={() => setDrawerCluesOpen(true)}
                    >
                      📜 出示证物
                    </button>
                  </div>
                  {engine.presentWrongFeedback && (
                    <div className="present-feedback">⚠ {engine.presentWrongFeedback}</div>
                  )}
                </div>
              )}

              {node.type === 'choice' && (
                <ChoicePanel
                  prompt={node.prompt}
                  timedSeconds={node.timedSeconds}
                  defaultOptionIndex={node.defaultOptionIndex}
                  isMaskChoice={node.isMaskChoice}
                  isMultiInquiry={node.isMultiInquiry}
                  flags={engine.state.flags}
                  options={node.options}
                  onSelect={(opt) => {
                    setAutoPlay(false);
                    engine.selectChoice(opt);
                  }}
                />
              )}

              {node.type === 'dialogue' && (
                <DialogueBox
                  speaker={node.speaker}
                  text={node.text}
                  narration={node.narration}
                  clueCount={routeOwnedClues}
                  autoPlay={autoPlay}
                  onToggleAuto={() => setAutoPlay((v) => !v)}
                  onOpenClues={() => {
                    setAutoPlay(false);
                    setDrawerCluesOpen(true);
                  }}
                  onOpenLog={() => {
                    setAutoPlay(false);
                    setLogOpen(true);
                  }}
                  onNext={engine.advanceDialogue}
                />
              )}

              {node.type === 'chapter_end' && (
                <div className="overlay-full" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.24em', color: 'var(--accent-gold)', marginBottom: 10 }}>
                    CHAPTER COMPLETE · {activeRouteMeta.shortName}视角
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 23, color: 'var(--accent-gold-soft)', margin: '0 0 14px' }}>
                    {node.title}
                  </h2>
                  <p style={{ maxWidth: 290, fontSize: 14, lineHeight: 1.8, color: '#dfd7c8', fontFamily: 'var(--font-serif)', fontStyle: 'italic', margin: '0 0 20px' }}>
                    {node.epigraph}
                  </p>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 18 }}>
                    {activeRouteMeta.statLabels.primary} {engine.state.iron} · {activeRouteMeta.statLabels.secondary}{' '}
                    {engine.state.mercy}
                    {routeClueTotal > 0 ? ` · 密档 ${routeOwnedClues}/${routeClueTotal}` : ''}
                    {engine.state.francs > 0 ? ` · 资产 ${Math.round(engine.state.francs / 10000)}万法郎` : ''}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9, width: '100%', maxWidth: 250 }}>
                    <button className="primary-btn" onClick={engine.advanceChapterEnd}>
                      {node.resolveFinalEnding ? '揭晓命运终局' : '进入下一幕 →'}
                    </button>
                    <button className="secondary-btn" onClick={() => setCodexTab('sides')}>
                      🕯 浏览人物羁绊支线与图谱
                    </button>
                  </div>
                </div>
              )}

              {node.type === 'identity_switch' && (
                <IdentityOverlay
                  identity={node.identity}
                  subtitle={node.subtitle}
                  quote={node.quote}
                  onContinue={engine.advanceDialogue}
                />
              )}

              {node.type === 'prop' && (
                <PropModal prop={node.prop} onComplete={engine.completeProp} />
              )}

              {node.type === 'minigame' && (
                <MinigameOverlay config={node.config} onComplete={engine.completeMinigame} />
              )}

              {node.type === 'paris_board' && (
                <ParisBoard
                  title={node.title}
                  subtitle={node.subtitle}
                  initialFrancs={engine.state.francs || 4700000}
                  maxTurns={node.turns}
                  onFinish={engine.completeParisBoard}
                />
              )}

              {engine.showChapterIntro && (
                <ChapterIntro
                  chapter={engine.chapter}
                  onStart={() => engine.setShowChapterIntro(false)}
                />
              )}
            </main>
          </>
        )}

        {/* Evidence Drawer */}
        {drawerCluesOpen && (
          <EvidenceDrawer
            routeId={engine.state.routeId}
            currentChapterId={engine.state.chapterId}
            unlockedChapters={engine.meta.unlockedChapters}
            ownedClues={engine.state.clues}
            presentMode={isPresentNode}
            presentHint={isPresentNode ? node.hint : undefined}
            onPresent={isPresentNode ? engine.presentEvidence : undefined}
            onClose={() => setDrawerCluesOpen(false)}
          />
        )}

        {/* History Log Drawer */}
        {logOpen && (
          <div className="drawer-sheet" onClick={() => setLogOpen(false)}>
            <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
              <div className="drawer-header">
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, color: 'var(--accent-gold-soft)' }}>
                  📖 对话回看
                </div>
                <button className="hud-btn" onClick={() => setLogOpen(false)}>
                  关闭
                </button>
              </div>
              <div className="drawer-body">
                {engine.state.logs.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)', fontSize: 13 }}>
                    暂无历史对白记录。
                  </div>
                ) : (
                  engine.state.logs.map((entry, idx) => (
                    <div key={idx} className="clue-item">
                      <div style={{ fontSize: 11, color: 'var(--accent-gold)', marginBottom: 4 }}>
                        {entry.speaker}
                      </div>
                      <div style={{ fontSize: 13, lineHeight: 1.6, color: entry.narration ? '#d8d0c0' : '#f4efe6' }}>
                        {entry.text}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Gallery / Chapters Modal */}
        {galleryMode && (
          <GalleryModal
            mode={galleryMode}
            initialRouteId={engine.screen === 'title' ? engine.selectedRoute : engine.state.routeId}
            unlockedChapters={engine.meta.unlockedChapters}
            unlockedEndings={engine.meta.unlockedEndings}
            completedRoutes={engine.meta.completedRoutes}
            onJumpChapter={(id) => engine.startNewGame(id)}
            onClose={() => setGalleryMode(null)}
          />
        )}

        {/* Codex Modal (Characters / Side Stories / Achievements) */}
        {codexTab && (
          <CodexModal
            initialTab={codexTab}
            bonds={engine.state.bonds}
            unlockedChapters={engine.meta.unlockedChapters}
            achievements={engine.meta.achievements}
            completedSideStories={engine.meta.completedSideStories}
            francs={engine.state.francs}
            onCompleteSideStory={engine.completeSideStory}
            onClose={() => setCodexTab(null)}
          />
        )}

        {/* Rashomon Cross-Perspective Timeline Modal */}
        {rashomonOpen && (
          <RashomonModal
            unlockedChapters={engine.meta.unlockedChapters}
            onJumpChapter={(id) => engine.startNewGame(id)}
            onClose={() => setRashomonOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
