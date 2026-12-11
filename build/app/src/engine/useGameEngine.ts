import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BgmEngine } from '../audio/bgmEngine';
import { SoundEngine } from '../audio/soundEngine';
import { ACHIEVEMENT_MAP } from '../data/achievements';
import { CHAPTERS, CHAPTER_ORDER } from '../data/chapters';
import { CLUES } from '../data/clues';
import { PlatformAdapter } from '../platform/adapter';
import {
  BondKey,
  ChapterId,
  ChoiceOption,
  EffectType,
  EndingId,
  GameState,
  StatDelta,
  StoryNode
} from '../types/game';

const SAVE_KEY = 'mc_return_ledger_save_v2';
const META_KEY = 'mc_return_ledger_meta_v2';

interface MetaProgress {
  unlockedChapters: ChapterId[];
  unlockedEndings: EndingId[];
  achievements: string[];
  completedSideStories: string[];
}

function loadMeta(): MetaProgress {
  const saved = PlatformAdapter.getStorage<MetaProgress>(META_KEY);
  return {
    unlockedChapters: saved?.unlockedChapters?.length ? saved.unlockedChapters : ['ch0'],
    unlockedEndings: saved?.unlockedEndings ?? [],
    achievements: saved?.achievements ?? [],
    completedSideStories: saved?.completedSideStories ?? []
  };
}

function saveMeta(meta: MetaProgress): void {
  PlatformAdapter.setStorage(META_KEY, meta);
}

function createInitialState(chapterId: ChapterId = 'ch0'): GameState {
  const ch = CHAPTERS[chapterId];
  const meta = loadMeta();
  const seedCluesByChapter: Record<ChapterId, string[]> = {
    ch0: [],
    ch1: ['E02'],
    ch2: ['E01', 'E02'],
    ch3: ['E01', 'E02', 'E03', 'E04'],
    ch4: ['E01', 'E02', 'E03', 'E04', 'E05'],
    ch5: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06'],
    ch6: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07'],
    ch7: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10']
  };
  const startingFrancs =
    chapterId === 'ch0' || chapterId === 'ch1' || chapterId === 'ch2'
      ? 0
      : chapterId === 'ch3'
      ? 5000000
      : 4700000;

  return {
    chapterId,
    nodeId: ch.startNodeId,
    scene: ch.defaultScene,
    identity: ch.defaultIdentity,
    iron: 0,
    mercy: chapterId === 'ch0' ? 0 : 25,
    truth: seedCluesByChapter[chapterId].length,
    exposure: 0,
    francs: startingFrancs,
    bonds: {
      mercedes: chapterId === 'ch0' ? 20 : 25,
      faria: chapterId === 'ch0' ? 0 : 30,
      haydee: chapterId === 'ch4' || chapterId === 'ch5' || chapterId === 'ch6' || chapterId === 'ch7' ? 25 : 0,
      morrel: chapterId === 'ch0' ? 15 : 30
    },
    clues: [...seedCluesByChapter[chapterId]],
    flags: chapterId === 'ch7' ? { spared_albert: true, saved_valentine: true } : {},
    unlockedChapters: Array.from(new Set([...meta.unlockedChapters, chapterId])),
    unlockedEndings: meta.unlockedEndings,
    achievements: meta.achievements,
    completedSideStories: meta.completedSideStories,
    logs: [],
    lastSafeCheckpoint: {
      chapterId,
      nodeId: ch.startNodeId,
      scene: ch.defaultScene,
      identity: ch.defaultIdentity,
      exposure: 0
    }
  };
}

export function resolveFinalEnding(state: GameState): EndingId {
  const { mercy, iron, truth, flags } = state;
  if (flags.mercedes_dream_flag && flags.saved_valentine && mercy >= 55) {
    return 'end_marseille_dream';
  }
  if (
    mercy >= 50 &&
    flags.spared_albert &&
    flags.saved_valentine &&
    flags.pardoned_danglars &&
    truth >= 6
  ) {
    return 'end_wait_and_hope';
  }
  if (iron > mercy || !flags.saved_valentine || !flags.spared_albert) {
    return 'end_lone_arbiter';
  }
  return 'end_wait_and_hope';
}

export function useGameEngine() {
  const [screen, setScreen] = useState<'title' | 'play' | 'ending'>('title');
  const [state, setState] = useState<GameState>(() => {
    const saved = PlatformAdapter.getStorage<GameState>(SAVE_KEY);
    if (saved && typeof saved.francs === 'number' && saved.bonds) {
      return saved;
    }
    return createInitialState('ch0');
  });
  const [hasSave, setHasSave] = useState<boolean>(() => {
    const saved = PlatformAdapter.getStorage<GameState>(SAVE_KEY);
    return Boolean(saved && typeof saved.francs === 'number');
  });
  const [activeEnding, setActiveEnding] = useState<{ endingId: EndingId; retryNodeId?: string } | null>(null);
  const [showChapterIntro, setShowChapterIntro] = useState<boolean>(false);
  const [activeEffect, setActiveEffect] = useState<EffectType | null>(null);
  const [clueToast, setClueToast] = useState<string | null>(null);
  const [achievementToast, setAchievementToast] = useState<string | null>(null);
  const [presentWrongFeedback, setPresentWrongFeedback] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const achTimerRef = useRef<number | null>(null);
  const effectTimerRef = useRef<number | null>(null);

  const chapter = CHAPTERS[state.chapterId];
  const currentNode: StoryNode = useMemo(() => {
    return chapter.nodes[state.nodeId] ?? chapter.nodes[chapter.startNodeId];
  }, [chapter, state.nodeId]);

  // Sync classical BGM theme with screen/scene
  useEffect(() => {
    if (screen === 'title') {
      BgmEngine.setTheme('marseille');
    } else if (screen === 'ending' && activeEnding) {
      BgmEngine.setTheme(activeEnding.endingId === 'end_wait_and_hope' ? 'marseille' : 'candlelight');
    } else if (screen === 'play') {
      BgmEngine.setThemeForScene(state.scene);
    }
  }, [screen, state.scene, activeEnding]);

  const triggerEffect = useCallback((eff?: EffectType) => {
    if (!eff) return;
    setActiveEffect(eff);
    if (eff === 'shake') PlatformAdapter.vibrate('heavy');
    if (effectTimerRef.current) window.clearTimeout(effectTimerRef.current);
    effectTimerRef.current = window.setTimeout(() => setActiveEffect(null), 600);
  }, []);

  const showClueToast = useCallback((clueId?: string) => {
    if (!clueId || !CLUES[clueId]) return;
    setClueToast(clueId);
    SoundEngine.play('clue');
    PlatformAdapter.vibrate('medium');
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setClueToast(null), 2600);
  }, []);

  const unlockAchievement = useCallback((achId?: string) => {
    if (!achId || !ACHIEVEMENT_MAP[achId]) return;
    setState((prev) => {
      if (prev.achievements.includes(achId)) return prev;
      const nextAch = [...prev.achievements, achId];
      saveMeta({
        unlockedChapters: prev.unlockedChapters,
        unlockedEndings: prev.unlockedEndings,
        achievements: nextAch,
        completedSideStories: prev.completedSideStories
      });
      setAchievementToast(achId);
      SoundEngine.play('present_ok');
      if (achTimerRef.current) window.clearTimeout(achTimerRef.current);
      achTimerRef.current = window.setTimeout(() => setAchievementToast(null), 3000);
      return { ...prev, achievements: nextAch };
    });
  }, []);

  // Persist save automatically during play
  useEffect(() => {
    if (screen === 'play') {
      PlatformAdapter.setStorage(SAVE_KEY, state);
      setHasSave(true);
      saveMeta({
        unlockedChapters: state.unlockedChapters,
        unlockedEndings: state.unlockedEndings,
        achievements: state.achievements,
        completedSideStories: state.completedSideStories
      });
    }
  }, [state, screen]);

  const applyDelta = (prev: GameState, delta?: StatDelta, grantClue?: string, setFlag?: string): GameState => {
    const nextClues =
      grantClue && !prev.clues.includes(grantClue) ? [...prev.clues, grantClue] : prev.clues;
    const nextFlags = setFlag ? { ...prev.flags, [setFlag]: true } : prev.flags;
    const nextBonds: Record<BondKey, number> = { ...prev.bonds };
    if (delta?.bonds) {
      (Object.keys(delta.bonds) as BondKey[]).forEach((k) => {
        nextBonds[k] = Math.max(0, (nextBonds[k] ?? 0) + (delta.bonds?.[k] ?? 0));
      });
    }
    return {
      ...prev,
      clues: nextClues,
      flags: nextFlags,
      iron: Math.max(0, prev.iron + (delta?.iron ?? 0)),
      mercy: Math.max(0, prev.mercy + (delta?.mercy ?? 0)),
      truth: Math.max(0, prev.truth + (delta?.truth ?? 0)),
      exposure: Math.max(0, prev.exposure + (delta?.exposure ?? 0)),
      francs: Math.max(0, prev.francs + (delta?.francs ?? 0)),
      bonds: nextBonds
    };
  };

  // Trigger side effects when entering a node
  const lastEnteredKey = useRef<string>('');
  useEffect(() => {
    if (screen !== 'play' || showChapterIntro) return;
    const key = `${state.chapterId}:${state.nodeId}`;
    if (lastEnteredKey.current === key) return;
    lastEnteredKey.current = key;
    setPresentWrongFeedback(null);

    if (currentNode.type === 'dialogue') {
      if (currentNode.effect) triggerEffect(currentNode.effect);
      if (currentNode.sfx) SoundEngine.play(currentNode.sfx);
      if (currentNode.grantClue && !state.clues.includes(currentNode.grantClue)) {
        showClueToast(currentNode.grantClue);
      }
      if (currentNode.unlockAchievement) {
        unlockAchievement(currentNode.unlockAchievement);
      }
      setState((prev) => {
        const updated = applyDelta(prev, currentNode.delta, currentNode.grantClue, currentNode.setFlag);
        const nextLogs = [
          ...prev.logs.slice(-60),
          {
            speaker: currentNode.narration ? '旁白' : currentNode.speaker ?? '',
            text: currentNode.text,
            narration: currentNode.narration
          }
        ];
        return {
          ...updated,
          scene: currentNode.scene ?? prev.scene,
          logs: nextLogs
        };
      });
    } else if (currentNode.type === 'identity_switch') {
      SoundEngine.play('identity');
      setState((prev) => ({
        ...prev,
        identity: currentNode.identity,
        scene: currentNode.scene ?? prev.scene
      }));
    } else if (currentNode.type === 'choice' || currentNode.type === 'present_evidence') {
      setState((prev) => ({
        ...prev,
        scene: currentNode.scene ?? prev.scene,
        lastSafeCheckpoint: {
          chapterId: prev.chapterId,
          nodeId: currentNode.id,
          scene: currentNode.scene ?? prev.scene,
          identity: prev.identity,
          exposure: Math.min(prev.exposure, 1)
        }
      }));
    } else if (currentNode.type === 'bad_end') {
      SoundEngine.play('present_fail');
      PlatformAdapter.vibrate('heavy');
      setState((prev) => {
        const unlockedEndings = prev.unlockedEndings.includes(currentNode.endingId)
          ? prev.unlockedEndings
          : [...prev.unlockedEndings, currentNode.endingId];
        saveMeta({
          unlockedChapters: prev.unlockedChapters,
          unlockedEndings,
          achievements: prev.achievements,
          completedSideStories: prev.completedSideStories
        });
        return { ...prev, unlockedEndings };
      });
      setActiveEnding({ endingId: currentNode.endingId, retryNodeId: currentNode.retryNodeId });
      setScreen('ending');
    } else if (currentNode.type === 'branch_flag') {
      const target = state.flags[currentNode.flag] ? currentNode.trueNext : currentNode.falseNext;
      setState((prev) => ({ ...prev, nodeId: target }));
    }
  }, [
    screen,
    showChapterIntro,
    state.chapterId,
    state.nodeId,
    currentNode,
    state.clues,
    state.flags,
    triggerEffect,
    showClueToast,
    unlockAchievement
  ]);

  const startNewGame = useCallback((chapterId: ChapterId = 'ch0') => {
    BgmEngine.unlock();
    SoundEngine.play('chord');
    lastEnteredKey.current = '';
    const fresh = createInitialState(chapterId);
    setState(fresh);
    setActiveEnding(null);
    setShowChapterIntro(true);
    setScreen('play');
  }, []);

  const continueGame = useCallback(() => {
    BgmEngine.unlock();
    const saved = PlatformAdapter.getStorage<GameState>(SAVE_KEY);
    if (saved && typeof saved.francs === 'number') {
      SoundEngine.play('tap');
      lastEnteredKey.current = '';
      setState(saved);
      setActiveEnding(null);
      setShowChapterIntro(false);
      setScreen('play');
    } else {
      startNewGame('ch0');
    }
  }, [startNewGame]);

  const advanceDialogue = useCallback(() => {
    BgmEngine.unlock();
    if (currentNode.type === 'dialogue' || currentNode.type === 'identity_switch') {
      SoundEngine.play('tap');
      setState((prev) => ({ ...prev, nodeId: currentNode.next }));
    }
  }, [currentNode]);

  const completeProp = useCallback(() => {
    if (currentNode.type !== 'prop') return;
    SoundEngine.play('paper');
    if (currentNode.grantClue && !state.clues.includes(currentNode.grantClue)) {
      showClueToast(currentNode.grantClue);
    }
    if (currentNode.unlockAchievement) unlockAchievement(currentNode.unlockAchievement);
    setState((prev) => {
      const updated = applyDelta(prev, currentNode.delta, currentNode.grantClue, currentNode.setFlag);
      return { ...updated, nodeId: currentNode.next };
    });
  }, [currentNode, state.clues, showClueToast, unlockAchievement]);

  const completeMinigame = useCallback(
    (res: { perfect: boolean; achievementId?: string }) => {
      if (currentNode.type !== 'minigame') return;
      if (res.achievementId) unlockAchievement(res.achievementId);
      if (currentNode.grantClue && !state.clues.includes(currentNode.grantClue)) {
        showClueToast(currentNode.grantClue);
      }
      setState((prev) => {
        const bonusDelta: StatDelta = {
          ...(currentNode.delta ?? {}),
          truth: (currentNode.delta?.truth ?? 0) + (res.perfect ? 1 : 0)
        };
        const updated = applyDelta(prev, bonusDelta, currentNode.grantClue, currentNode.setFlag);
        return { ...updated, nodeId: currentNode.next };
      });
    },
    [currentNode, state.clues, showClueToast, unlockAchievement]
  );

  const completeParisBoard = useCallback(
    (res: { delta: StatDelta; flags: Record<string, boolean>; logSummary: string }) => {
      if (currentNode.type !== 'paris_board') return;
      unlockAchievement('ach_paris_strategist');
      setState((prev) => {
        const updated = applyDelta(prev, res.delta);
        return {
          ...updated,
          flags: { ...updated.flags, ...res.flags },
          logs: [...prev.logs.slice(-60), { speaker: '巴黎棋局', text: res.logSummary, narration: true }],
          nodeId: currentNode.next
        };
      });
    },
    [currentNode, unlockAchievement]
  );

  const completeSideStory = useCallback(
    (storyId: string, delta: StatDelta) => {
      unlockAchievement('ach_deep_bond');
      setState((prev) => {
        const alreadyDone = prev.completedSideStories.includes(storyId);
        const updated = alreadyDone ? prev : applyDelta(prev, delta);
        const nextStories = alreadyDone ? prev.completedSideStories : [...prev.completedSideStories, storyId];
        saveMeta({
          unlockedChapters: updated.unlockedChapters,
          unlockedEndings: updated.unlockedEndings,
          achievements: updated.achievements,
          completedSideStories: nextStories
        });
        return { ...updated, completedSideStories: nextStories };
      });
    },
    [unlockAchievement]
  );

  const selectChoice = useCallback(
    (opt: ChoiceOption) => {
      BgmEngine.unlock();
      SoundEngine.play('tap');
      PlatformAdapter.vibrate('light');
      if (opt.grantClue && !state.clues.includes(opt.grantClue)) {
        showClueToast(opt.grantClue);
      }
      if (opt.unlockAchievement) unlockAchievement(opt.unlockAchievement);
      setState((prev) => {
        const alreadyVisited = Boolean(opt.visitedFlag && prev.flags[opt.visitedFlag]);
        const effectiveDelta = alreadyVisited ? undefined : opt.delta;
        const updated = applyDelta(prev, effectiveDelta, opt.grantClue, opt.setFlag);
        const nextFlags = opt.visitedFlag
          ? { ...updated.flags, [opt.visitedFlag]: true }
          : updated.flags;
        return {
          ...updated,
          flags: nextFlags,
          nodeId: opt.next
        };
      });
    },
    [state.clues, showClueToast, unlockAchievement]
  );

  const presentEvidence = useCallback(
    (clueId: string): boolean => {
      if (currentNode.type !== 'present_evidence') return false;
      const isCorrect = currentNode.expectedClueIds.includes(clueId);
      if (isCorrect) {
        SoundEngine.play('present_ok');
        triggerEffect('gold-flash');
        setPresentWrongFeedback(null);
        setState((prev) => {
          const updated = applyDelta(prev, currentNode.onSuccessDelta, undefined, currentNode.onSuccessFlag);
          return { ...updated, nodeId: currentNode.successNext };
        });
        return true;
      }

      SoundEngine.play('present_fail');
      triggerEffect('shake');
      const nextExposure = state.exposure + 1;
      if (currentNode.failBadEndId && nextExposure >= 3) {
        const badId = currentNode.failBadEndId;
        setState((prev) => {
          const unlockedEndings = prev.unlockedEndings.includes(badId)
            ? prev.unlockedEndings
            : [...prev.unlockedEndings, badId];
          saveMeta({
            unlockedChapters: prev.unlockedChapters,
            unlockedEndings,
            achievements: prev.achievements,
            completedSideStories: prev.completedSideStories
          });
          return { ...prev, exposure: nextExposure, unlockedEndings };
        });
        setActiveEnding({ endingId: badId, retryNodeId: currentNode.id });
        setScreen('ending');
        return false;
      }

      setPresentWrongFeedback(currentNode.wrongFeedback);
      setState((prev) => ({ ...prev, exposure: nextExposure }));
      return false;
    },
    [currentNode, state.exposure, triggerEffect]
  );

  const advanceChapterEnd = useCallback(() => {
    if (currentNode.type !== 'chapter_end') return;
    if (currentNode.resolveFinalEnding) {
      const endingId = resolveFinalEnding(state);
      if (endingId === 'end_wait_and_hope') unlockAchievement('ach_wait_and_hope');
      SoundEngine.play('chord');
      setState((prev) => {
        const unlockedEndings = prev.unlockedEndings.includes(endingId)
          ? prev.unlockedEndings
          : [...prev.unlockedEndings, endingId];
        saveMeta({
          unlockedChapters: prev.unlockedChapters,
          unlockedEndings,
          achievements: prev.achievements,
          completedSideStories: prev.completedSideStories
        });
        return { ...prev, unlockedEndings };
      });
      setActiveEnding({ endingId });
      setScreen('ending');
      return;
    }

    if (currentNode.nextChapterId) {
      const nextCh = CHAPTERS[currentNode.nextChapterId];
      SoundEngine.play('seal');
      lastEnteredKey.current = '';
      setState((prev) => {
        const unlockedChapters = prev.unlockedChapters.includes(nextCh.id)
          ? prev.unlockedChapters
          : [...prev.unlockedChapters, nextCh.id];
        return {
          ...prev,
          chapterId: nextCh.id,
          nodeId: nextCh.startNodeId,
          scene: nextCh.defaultScene,
          exposure: Math.min(prev.exposure, 1),
          unlockedChapters
        };
      });
      setShowChapterIntro(true);
    }
  }, [currentNode, state, unlockAchievement]);

  const retryFromBadEnd = useCallback(() => {
    SoundEngine.play('tap');
    lastEnteredKey.current = '';
    const retryNode = activeEnding?.retryNodeId ?? state.lastSafeCheckpoint?.nodeId;
    setState((prev) => ({
      ...prev,
      nodeId: retryNode ?? CHAPTERS[prev.chapterId].startNodeId,
      exposure: 0
    }));
    setActiveEnding(null);
    setScreen('play');
  }, [activeEnding, state.lastSafeCheckpoint]);

  const returnToTitle = useCallback(() => {
    SoundEngine.play('tap');
    setScreen('title');
  }, []);

  const meta = useMemo(
    () => ({
      unlockedChapters: state.unlockedChapters,
      unlockedEndings: state.unlockedEndings,
      achievements: state.achievements,
      completedSideStories: state.completedSideStories,
      totalChapters: CHAPTER_ORDER.length
    }),
    [state.unlockedChapters, state.unlockedEndings, state.achievements, state.completedSideStories]
  );

  return {
    screen,
    state,
    chapter,
    currentNode,
    hasSave,
    meta,
    activeEnding,
    showChapterIntro,
    setShowChapterIntro,
    activeEffect,
    clueToast,
    achievementToast,
    presentWrongFeedback,
    startNewGame,
    continueGame,
    advanceDialogue,
    completeProp,
    completeMinigame,
    completeParisBoard,
    completeSideStory,
    selectChoice,
    presentEvidence,
    advanceChapterEnd,
    retryFromBadEnd,
    returnToTitle
  };
}
