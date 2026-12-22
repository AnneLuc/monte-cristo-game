import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BgmEngine } from '../audio/bgmEngine';
import { SoundEngine } from '../audio/soundEngine';
import { ACHIEVEMENT_MAP } from '../data/achievements';
import { CHAPTERS, CHAPTER_ORDER } from '../data/chapters';
import { CLUES } from '../data/clues';
import { ALL_ROUTE_ORDER, getRouteForChapter, ROUTES } from '../data/routes';
import { PlatformAdapter } from '../platform/adapter';
import {
  BondKey,
  ChapterId,
  ChoiceOption,
  EffectType,
  EndingId,
  GameState,
  PlayableRouteId,
  RouteId,
  StatDelta,
  StoryNode
} from '../types/game';

const LEGACY_SAVE_KEY = 'mc_return_ledger_save_v2';
const SAVE_PREFIX = 'mc_return_ledger_save_v3_';
const META_KEY = 'mc_return_ledger_meta_v2';

interface MetaProgress {
  unlockedChapters: ChapterId[];
  unlockedEndings: EndingId[];
  completedRoutes: PlayableRouteId[];
  achievements: string[];
  completedSideStories: string[];
}

function getSaveKey(routeId: RouteId): string {
  return `${SAVE_PREFIX}${routeId}`;
}

function loadRouteSave(routeId: RouteId): GameState | null {
  const saved = PlatformAdapter.getStorage<GameState>(getSaveKey(routeId));
  if (saved && saved.chapterId && CHAPTERS[saved.chapterId]) {
    return {
      ...saved,
      routeId: saved.routeId ?? routeId,
      completedRoutes: saved.completedRoutes ?? []
    };
  }
  // Seamless migration of legacy v2 save into Dantes route
  if (routeId === 'dantes') {
    const legacy = PlatformAdapter.getStorage<GameState>(LEGACY_SAVE_KEY);
    if (legacy && typeof legacy.francs === 'number' && legacy.bonds && CHAPTERS[legacy.chapterId]) {
      return {
        ...legacy,
        routeId: 'dantes',
        completedRoutes: legacy.completedRoutes ?? []
      };
    }
  }
  return null;
}

function scanAllRouteSaves(): Record<RouteId, boolean> {
  const result = {} as Record<RouteId, boolean>;
  ALL_ROUTE_ORDER.forEach((rid) => {
    result[rid] = Boolean(loadRouteSave(rid));
  });
  return result;
}

function loadMeta(): MetaProgress {
  const saved = PlatformAdapter.getStorage<Partial<MetaProgress>>(META_KEY);
  const unlockedEndings = saved?.unlockedEndings ?? [];
  // Retroactively infer completedRoutes from previously unlocked non-bad endings
  const inferredRoutes = new Set<PlayableRouteId>(saved?.completedRoutes ?? []);
  if (
    unlockedEndings.some((e) =>
      ['end_wait_and_hope', 'end_lone_arbiter', 'end_marseille_dream'].includes(e)
    )
  ) {
    inferredRoutes.add('dantes');
  }
  if (
    unlockedEndings.some((e) =>
      ['end_mer_marseille_lantern', 'end_mer_dawn_reconcile', 'end_mer_gilded_cage'].includes(e)
    )
  ) {
    inferredRoutes.add('mercedes');
  }
  if (
    unlockedEndings.some((e) =>
      ['end_vil_confession', 'end_vil_court_collapse', 'end_vil_cold_escape'].includes(e)
    )
  ) {
    inferredRoutes.add('villefort');
  }
  if (
    unlockedEndings.some((e) =>
      ['end_dan_catacomb_epiphany', 'end_dan_golden_ruin', 'end_dan_early_retreat'].includes(e)
    )
  ) {
    inferredRoutes.add('danglars');
  }

  const baseChapters: ChapterId[] = ['ch0', 'mer_ch1', 'vil_ch1', 'dan_ch1'];
  const mergedChapters = Array.from(
    new Set<ChapterId>([...baseChapters, ...(saved?.unlockedChapters ?? [])])
  );

  return {
    unlockedChapters: mergedChapters,
    unlockedEndings,
    completedRoutes: Array.from(inferredRoutes),
    achievements: saved?.achievements ?? [],
    completedSideStories: saved?.completedSideStories ?? []
  };
}

function saveMeta(meta: MetaProgress): void {
  PlatformAdapter.setStorage(META_KEY, meta);
}

function createInitialState(chapterId: ChapterId = 'ch0'): GameState {
  const ch = CHAPTERS[chapterId];
  const routeId = ch.routeId ?? getRouteForChapter(chapterId);
  const meta = loadMeta();

  const seedCluesByChapter: Partial<Record<ChapterId, string[]>> = {
    ch0: [],
    ch1: ['E02'],
    ch2: ['E01', 'E02'],
    ch3: ['E01', 'E02', 'E03', 'E04'],
    ch4: ['E01', 'E02', 'E03', 'E04', 'E05'],
    ch5: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06'],
    ch6: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07'],
    ch7: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10'],
    mer_ch1: [],
    mer_ch2: ['M01'],
    mer_ch3: ['M01', 'M02'],
    mer_ch4: ['M01', 'M02', 'M03'],
    vil_ch1: [],
    vil_ch2: ['V01'],
    vil_ch3: ['V01', 'V02'],
    vil_ch4: ['V01', 'V02', 'V03'],
    dan_ch1: [],
    dan_ch2: ['D01'],
    dan_ch3: ['D01', 'D02'],
    dan_ch4: ['D01', 'D02', 'D03'],
    conv_ch1: []
  };

  const seededClues = [...(seedCluesByChapter[chapterId] ?? [])];

  let startingFrancs = 0;
  if (routeId === 'dantes') {
    startingFrancs =
      chapterId === 'ch0' || chapterId === 'ch1' || chapterId === 'ch2'
        ? 0
        : chapterId === 'ch3'
        ? 5000000
        : 4700000;
  } else if (routeId === 'danglars') {
    startingFrancs =
      chapterId === 'dan_ch1' || chapterId === 'dan_ch2'
        ? 12000
        : chapterId === 'dan_ch3'
        ? 5400000
        : 5000000;
  }

  const baseMercy =
    routeId === 'dantes' ? (chapterId === 'ch0' ? 0 : 25) : chapterId.endsWith('_ch1') ? 10 : 20;
  const baseIron = routeId === 'dantes' ? 0 : chapterId.endsWith('_ch1') ? 10 : 20;

  return {
    routeId,
    chapterId,
    nodeId: ch.startNodeId,
    scene: ch.defaultScene,
    identity: ch.defaultIdentity,
    iron: baseIron,
    mercy: baseMercy,
    truth: seededClues.length,
    exposure: 0,
    francs: startingFrancs,
    bonds: {
      mercedes: chapterId === 'ch0' ? 20 : 25,
      faria: chapterId === 'ch0' ? 0 : 30,
      haydee: ['ch4', 'ch5', 'ch6', 'ch7'].includes(chapterId) ? 25 : 0,
      morrel: chapterId === 'ch0' ? 15 : 30
    },
    clues: seededClues,
    flags:
      chapterId === 'ch7'
        ? { spared_albert: true, saved_valentine: true }
        : chapterId === 'conv_ch1'
        ? {
            conv_has_all_four: meta.completedRoutes.length >= 4
          }
        : {},
    unlockedChapters: Array.from(new Set<ChapterId>([...meta.unlockedChapters, chapterId])),
    unlockedEndings: meta.unlockedEndings,
    completedRoutes: meta.completedRoutes,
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
  const { routeId, mercy, iron, truth, flags } = state;

  if (routeId === 'mercedes') {
    if (flags.mer_confessed_truth && iron >= 30 && truth >= 3) {
      return 'end_mer_dawn_reconcile';
    }
    if (flags.mer_kept_cage || (mercy > iron + 15 && !flags.mer_abandoned_estate)) {
      return 'end_mer_gilded_cage';
    }
    return 'end_mer_marseille_lantern';
  }

  if (routeId === 'villefort') {
    if (flags.vil_chose_confess) {
      return 'end_vil_confession';
    }
    if (flags.vil_chose_escape) {
      return 'end_vil_cold_escape';
    }
    return 'end_vil_court_collapse';
  }

  if (routeId === 'danglars') {
    if (flags.dan_chose_retreat) {
      return 'end_dan_early_retreat';
    }
    if (flags.dan_refused_repent || (iron > mercy + 20 && !flags.dan_repented)) {
      return 'end_dan_golden_ruin';
    }
    return 'end_dan_catacomb_epiphany';
  }

  if (routeId === 'convergence') {
    return 'end_convergence_symphony';
  }

  // Default: Dantes main route (unchanged)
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
  const [selectedRoute, setSelectedRoute] = useState<RouteId>('dantes');
  const [routeSaves, setRouteSaves] = useState<Record<RouteId, boolean>>(() => scanAllRouteSaves());
  const [state, setState] = useState<GameState>(() => {
    const saved = loadRouteSave('dantes');
    if (saved) return saved;
    return createInitialState('ch0');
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

  const chapter = CHAPTERS[state.chapterId] ?? CHAPTERS.ch0;
  const currentNode: StoryNode = useMemo(() => {
    return chapter.nodes[state.nodeId] ?? chapter.nodes[chapter.startNodeId];
  }, [chapter, state.nodeId]);

  // Sync classical BGM theme with screen/scene
  useEffect(() => {
    if (screen === 'title') {
      BgmEngine.setTheme('marseille');
    } else if (screen === 'ending' && activeEnding) {
      const hopeful =
        activeEnding.endingId === 'end_wait_and_hope' ||
        activeEnding.endingId === 'end_convergence_symphony' ||
        activeEnding.endingId === 'end_mer_dawn_reconcile';
      BgmEngine.setTheme(hopeful ? 'marseille' : 'candlelight');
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

  const persistMetaFromState = (s: GameState) => {
    saveMeta({
      unlockedChapters: s.unlockedChapters,
      unlockedEndings: s.unlockedEndings,
      completedRoutes: s.completedRoutes,
      achievements: s.achievements,
      completedSideStories: s.completedSideStories
    });
  };

  const unlockAchievement = useCallback((achId?: string) => {
    if (!achId || !ACHIEVEMENT_MAP[achId]) return;
    setState((prev) => {
      if (prev.achievements.includes(achId)) return prev;
      const nextAch = [...prev.achievements, achId];
      const nextState = { ...prev, achievements: nextAch };
      persistMetaFromState(nextState);
      setAchievementToast(achId);
      SoundEngine.play('present_ok');
      if (achTimerRef.current) window.clearTimeout(achTimerRef.current);
      achTimerRef.current = window.setTimeout(() => setAchievementToast(null), 3000);
      return nextState;
    });
  }, []);

  // Persist route-specific save automatically during play
  useEffect(() => {
    if (screen === 'play') {
      PlatformAdapter.setStorage(getSaveKey(state.routeId), state);
      setRouteSaves((prev) => (prev[state.routeId] ? prev : { ...prev, [state.routeId]: true }));
      persistMetaFromState(state);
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
        const nextState = { ...prev, unlockedEndings };
        persistMetaFromState(nextState);
        return nextState;
      });
      setActiveEnding({ endingId: currentNode.endingId, retryNodeId: currentNode.retryNodeId });
      setScreen('ending');
    } else if (currentNode.type === 'branch_flag') {
      const target = state.flags[currentNode.flag] ? currentNode.trueNext : currentNode.falseNext;
      setState((prev) => ({ ...prev, nodeId: target }));
    } else if (currentNode.type === 'branch_ending') {
      const eid = resolveFinalEnding(state);
      const target = currentNode.routes[eid] ?? currentNode.fallbackNext;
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
    setSelectedRoute(fresh.routeId);
    setState(fresh);
    setActiveEnding(null);
    setShowChapterIntro(true);
    setScreen('play');
  }, []);

  const startRoute = useCallback(
    (routeId: RouteId, chapterId?: ChapterId) => {
      const targetChapter = chapterId ?? ROUTES[routeId].chapters[0];
      startNewGame(targetChapter);
    },
    [startNewGame]
  );

  const continueRoute = useCallback(
    (routeId: RouteId) => {
      BgmEngine.unlock();
      const saved = loadRouteSave(routeId);
      if (saved) {
        const latestMeta = loadMeta();
        SoundEngine.play('tap');
        lastEnteredKey.current = '';
        setSelectedRoute(routeId);
        setState({
          ...saved,
          unlockedChapters: latestMeta.unlockedChapters,
          unlockedEndings: latestMeta.unlockedEndings,
          completedRoutes: latestMeta.completedRoutes,
          achievements: latestMeta.achievements,
          completedSideStories: latestMeta.completedSideStories
        });
        setActiveEnding(null);
        setShowChapterIntro(false);
        setScreen('play');
      } else {
        startRoute(routeId);
      }
    },
    [startRoute]
  );

  const continueGame = useCallback(() => {
    continueRoute(selectedRoute);
  }, [continueRoute, selectedRoute]);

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
    (res: { perfect: boolean; achievementId?: string; statDelta?: StatDelta; setFlag?: string }) => {
      if (currentNode.type !== 'minigame') return;
      if (res.achievementId) unlockAchievement(res.achievementId);
      if (currentNode.grantClue && !state.clues.includes(currentNode.grantClue)) {
        showClueToast(currentNode.grantClue);
      }
      setState((prev) => {
        const mergedDelta: StatDelta = {
          iron: (currentNode.delta?.iron ?? 0) + (res.statDelta?.iron ?? 0),
          mercy: (currentNode.delta?.mercy ?? 0) + (res.statDelta?.mercy ?? 0),
          truth: (currentNode.delta?.truth ?? 0) + (res.statDelta?.truth ?? 0) + (res.perfect ? 1 : 0),
          exposure: (currentNode.delta?.exposure ?? 0) + (res.statDelta?.exposure ?? 0),
          francs: (currentNode.delta?.francs ?? 0) + (res.statDelta?.francs ?? 0)
        };
        const updated = applyDelta(prev, mergedDelta, currentNode.grantClue, currentNode.setFlag);
        const nextFlags = res.setFlag ? { ...updated.flags, [res.setFlag]: true } : updated.flags;
        return { ...updated, flags: nextFlags, nodeId: currentNode.next };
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
        const nextState = { ...updated, completedSideStories: nextStories };
        persistMetaFromState(nextState);
        return nextState;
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
          const nextState = { ...prev, exposure: nextExposure, unlockedEndings };
          persistMetaFromState(nextState);
          return nextState;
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
      if (endingId === 'end_convergence_symphony') unlockAchievement('ach_rashomon_master');
      SoundEngine.play('chord');
      setState((prev) => {
        const unlockedEndings = prev.unlockedEndings.includes(endingId)
          ? prev.unlockedEndings
          : [...prev.unlockedEndings, endingId];
        let completedRoutes = prev.completedRoutes;
        if (prev.routeId !== 'convergence' && !completedRoutes.includes(prev.routeId)) {
          completedRoutes = [...completedRoutes, prev.routeId];
        }
        const nextState = { ...prev, unlockedEndings, completedRoutes };
        persistMetaFromState(nextState);
        return nextState;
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
    setRouteSaves(scanAllRouteSaves());
    setScreen('title');
  }, []);

  const meta = useMemo(
    () => ({
      unlockedChapters: state.unlockedChapters,
      unlockedEndings: state.unlockedEndings,
      completedRoutes: state.completedRoutes,
      achievements: state.achievements,
      completedSideStories: state.completedSideStories,
      totalChapters: CHAPTER_ORDER.length
    }),
    [
      state.unlockedChapters,
      state.unlockedEndings,
      state.completedRoutes,
      state.achievements,
      state.completedSideStories
    ]
  );

  return {
    screen,
    selectedRoute,
    setSelectedRoute,
    routeSaves,
    state,
    chapter,
    currentNode,
    hasSave: routeSaves[selectedRoute],
    meta,
    activeEnding,
    showChapterIntro,
    setShowChapterIntro,
    activeEffect,
    clueToast,
    achievementToast,
    presentWrongFeedback,
    startNewGame,
    startRoute,
    continueRoute,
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
