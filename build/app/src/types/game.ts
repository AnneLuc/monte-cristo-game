export type RouteId = 'dantes' | 'mercedes' | 'villefort' | 'danglars' | 'convergence';

export type PlayableRouteId = 'dantes' | 'mercedes' | 'villefort' | 'danglars';

export type IdentityId =
  | 'dantes'
  | 'busoni'
  | 'sinbad'
  | 'count'
  | 'mercedes'
  | 'villefort'
  | 'danglars'
  | 'chorus';

export type SceneId =
  | 'sc_marseille_harbor'
  | 'sc_catalan_village'
  | 'sc_villefort_office'
  | 'sc_villefort_mansion'
  | 'sc_chateau_if'
  | 'sc_stormy_sea'
  | 'sc_monte_cristo_cave'
  | 'sc_morrel_study'
  | 'sc_auteuil_garden'
  | 'sc_paris_chamber'
  | 'sc_paris_bourse'
  | 'sc_mercedes_night'
  | 'sc_roman_catacomb'
  | 'sc_sunrise_sea';

export type CharacterId =
  | 'none'
  | 'dantes'
  | 'count'
  | 'busoni'
  | 'sinbad'
  | 'mercedes'
  | 'faria'
  | 'villefort'
  | 'fernand'
  | 'danglars'
  | 'caderousse'
  | 'morrel'
  | 'haydee'
  | 'valentine'
  | 'benedetto'
  | 'bertuccio'
  | 'albert';

export type BondKey = 'mercedes' | 'haydee' | 'faria' | 'morrel';

export type Mood =
  | 'neutral'
  | 'warm'
  | 'tense'
  | 'shock'
  | 'cold'
  | 'sorrow'
  | 'triumph';

export type EffectType = 'shake' | 'flash' | 'gold-flash' | 'seal' | 'heartbeat';

export type SfxType =
  | 'tap'
  | 'quill'
  | 'paper'
  | 'seal'
  | 'tick'
  | 'clue'
  | 'present_ok'
  | 'present_fail'
  | 'thunder'
  | 'chord'
  | 'identity'
  | 'telegraph';

export interface StatDelta {
  iron?: number;
  mercy?: number;
  truth?: number;
  exposure?: number;
  francs?: number;
  bonds?: Partial<Record<BondKey, number>>;
}

export interface PropHotspot {
  text: string;
  hint: string;
  revealNote: string;
}

export interface PropConfig {
  id: string;
  kind: 'letter' | 'parchment' | 'newspaper' | 'telegraph' | 'ledger';
  title: string;
  subtitle?: string;
  dateLabel?: string;
  sealLabel?: string;
  body: string[];
  hiddenText?: string[];
  hotspot?: PropHotspot;
  actionLabel?: string;
  sideColumn?: string;
  redStamp?: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  sublabel?: string;
  maskIdentity?: IdentityId;
  costFrancs?: number;
  delta?: StatDelta;
  setFlag?: string;
  grantClue?: string;
  unlockAchievement?: string;
  visitedFlag?: string;
  requireAnyFlag?: string[];
  isExitOption?: boolean;
  next: string;
}

export type MinigameConfig =
  | {
      kind: 'dig_stealth';
      title: string;
      subtitle: string;
      instruction: string;
      achievementId?: string;
    }
  | {
      kind: 'clue_board';
      title: string;
      subtitle: string;
      pairs: Array<{
        leftId: string;
        leftLabel: string;
        rightId: string;
        rightLabel: string;
        avatarId?: CharacterId;
        leftMeta?: string;
        rightMeta?: string;
      }>;
      achievementId?: string;
    }
  | {
      kind: 'market_trade';
      title: string;
      subtitle: string;
      initialCapital: number;
      rounds: Array<{
        headline: string;
        subhead: string;
        rumorSource: string;
        assetName: string;
        safeDelta: number;
        boldDelta: number;
        cautiousDelta: number;
        outcomeText: {
          cautious: string;
          safe: string;
          bold: string;
        };
      }>;
      achievementId?: string;
    }
  | {
      kind: 'spot_contradiction';
      title: string;
      speaker: string;
      character: CharacterId;
      hint: string;
      segments: Array<{ id: string; text: string; isLie?: boolean; wrongReason?: string }>;
      successLine: string;
      achievementId?: string;
    }
  | {
      kind: 'telegraph_puzzle';
      title: string;
      subtitle: string;
      targetCode: [number, number, number];
      codeHints: [string, string, string];
      achievementId?: string;
    }
  | {
      kind: 'treasure_hunt';
      title: string;
      subtitle: string;
      achievementId?: string;
    };

export type StoryNode =
  | {
      id: string;
      type: 'dialogue';
      scene?: SceneId;
      locationLabel?: string;
      speaker?: string;
      character?: CharacterId;
      mood?: Mood;
      secondaryCharacter?: CharacterId;
      secondaryMood?: Mood;
      text: string;
      narration?: boolean;
      effect?: EffectType;
      sfx?: SfxType;
      grantClue?: string;
      setFlag?: string;
      unlockAchievement?: string;
      delta?: StatDelta;
      next: string;
    }
  | {
      id: string;
      type: 'identity_switch';
      identity: IdentityId;
      quote: string;
      subtitle: string;
      scene?: SceneId;
      locationLabel?: string;
      next: string;
    }
  | {
      id: string;
      type: 'prop';
      scene?: SceneId;
      locationLabel?: string;
      prop: PropConfig;
      grantClue?: string;
      setFlag?: string;
      unlockAchievement?: string;
      delta?: StatDelta;
      next: string;
    }
  | {
      id: string;
      type: 'minigame';
      scene?: SceneId;
      locationLabel?: string;
      config: MinigameConfig;
      grantClue?: string;
      setFlag?: string;
      delta?: StatDelta;
      next: string;
    }
  | {
      id: string;
      type: 'paris_board';
      scene?: SceneId;
      locationLabel?: string;
      title: string;
      subtitle: string;
      turns: number;
      next: string;
    }
  | {
      id: string;
      type: 'choice';
      scene?: SceneId;
      locationLabel?: string;
      speaker?: string;
      character?: CharacterId;
      mood?: Mood;
      secondaryCharacter?: CharacterId;
      secondaryMood?: Mood;
      prompt: string;
      timedSeconds?: number;
      defaultOptionIndex?: number;
      isMaskChoice?: boolean;
      isMultiInquiry?: boolean;
      options: ChoiceOption[];
    }
  | {
      id: string;
      type: 'present_evidence';
      scene?: SceneId;
      locationLabel?: string;
      speaker: string;
      character: CharacterId;
      mood?: Mood;
      secondaryCharacter?: CharacterId;
      secondaryMood?: Mood;
      statement: string;
      prompt: string;
      hint: string;
      expectedClueIds: string[];
      wrongFeedback: string;
      onSuccessDelta?: StatDelta;
      onSuccessFlag?: string;
      successNext: string;
      failBadEndId?: EndingId;
    }
  | {
      id: string;
      type: 'branch_flag';
      flag: string;
      trueNext: string;
      falseNext: string;
    }
  | {
      id: string;
      type: 'branch_ending';
      routes: Partial<Record<EndingId, string>>;
      fallbackNext: string;
    }
  | {
      id: string;
      type: 'bad_end';
      endingId: EndingId;
      retryNodeId: string;
    }
  | {
      id: string;
      type: 'chapter_end';
      title: string;
      epigraph: string;
      nextChapterId?: ChapterId;
      resolveFinalEnding?: boolean;
    };

export type ChapterId =
  | 'ch0'
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ch5'
  | 'ch6'
  | 'ch7'
  | 'mer_ch1'
  | 'mer_ch2'
  | 'mer_ch3'
  | 'mer_ch4'
  | 'vil_ch1'
  | 'vil_ch2'
  | 'vil_ch3'
  | 'vil_ch4'
  | 'dan_ch1'
  | 'dan_ch2'
  | 'dan_ch3'
  | 'dan_ch4'
  | 'conv_ch1';

export interface ChapterData {
  id: ChapterId;
  routeId?: RouteId;
  order: number;
  roman: string;
  title: string;
  datePlace: string;
  locationLabel?: string;
  summary: string;
  defaultScene: SceneId;
  defaultIdentity: IdentityId;
  startNodeId: string;
  nodes: Record<string, StoryNode>;
}

export interface RouteMeta {
  id: RouteId;
  name: string;
  shortName: string;
  title: string;
  tagline: string;
  description: string;
  portrait: CharacterId;
  backdrop: SceneId;
  accentColor: string;
  badgeText: string;
  statLabels: {
    primary: string;
    secondary: string;
    primaryDesc: string;
    secondaryDesc: string;
  };
  chapters: ChapterId[];
  endingIds: EndingId[];
  clueIds: string[];
  defaultFrancs?: number;
}

export interface SideStoryStep {
  speaker: string;
  character: CharacterId;
  mood?: Mood;
  narration?: boolean;
  text: string;
}

export interface SideStoryChoice {
  label: string;
  sublabel: string;
  replySpeaker: string;
  replyCharacter: CharacterId;
  replyText: string;
  delta: StatDelta;
}

export interface SideStoryData {
  id: string;
  bondKey: BondKey;
  title: string;
  subtitle: string;
  unlockChapter: ChapterId;
  scene: SceneId;
  character: CharacterId;
  steps: SideStoryStep[];
  choicePrompt: string;
  choices: SideStoryChoice[];
}

export interface AchievementMeta {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface ClueMeta {
  id: string;
  routeId?: RouteId;
  code: string;
  name: string;
  chapterLabel: string;
  icon: string;
  tag: string;
  shortDesc: string;
  detailText: string;
  sourceCitation: string;
}

export interface IdentityMeta {
  id: IdentityId;
  name: string;
  title: string;
  emblem: string;
  accentColor: string;
  glowColor: string;
  latinMotto: string;
}

export interface CharacterMeta {
  id: CharacterId;
  name: string;
  role: string;
  monogram: string;
  accentColor: string;
  cloakColor: string;
  faction: '主角与化身' | '恩义与挚友' | '旧案当事者' | '巴黎众生';
  relationNote: string;
  bio: string;
  pastIdentity?: string;
  presentIdentity?: string;
  earlyBio?: string;
  unlockChapters?: string[];
  silhouetteType: 'noble' | 'sailor' | 'priest' | 'lady' | 'magistrate' | 'general' | 'banker' | 'elder' | 'rogue';
}

export type EndingId =
  | 'end_wait_and_hope'
  | 'end_lone_arbiter'
  | 'end_marseille_dream'
  | 'bad_silent_sea'
  | 'bad_broken_mask'
  | 'end_mer_marseille_lantern'
  | 'end_mer_dawn_reconcile'
  | 'end_mer_gilded_cage'
  | 'bad_mer_duel_dawn'
  | 'end_vil_confession'
  | 'end_vil_court_collapse'
  | 'end_vil_cold_escape'
  | 'bad_vil_silent_scandal'
  | 'end_dan_catacomb_epiphany'
  | 'end_dan_golden_ruin'
  | 'end_dan_early_retreat'
  | 'bad_dan_bank_run'
  | 'end_convergence_symphony';

export interface EndingMeta {
  id: EndingId;
  routeId: RouteId;
  code: string;
  title: string;
  subtitle: string;
  isBadEnd: boolean;
  scene: SceneId;
  quote: string;
  letterTitle?: string;
  letterBody: string[];
  signature?: string;
  unlockHint: string;
}

export interface LogEntry {
  speaker: string;
  text: string;
  narration?: boolean;
}

export interface GameState {
  routeId: RouteId;
  chapterId: ChapterId;
  nodeId: string;
  scene: SceneId;
  identity: IdentityId;
  iron: number;
  mercy: number;
  truth: number;
  exposure: number;
  francs: number;
  bonds: Record<BondKey, number>;
  clues: string[];
  flags: Record<string, boolean>;
  unlockedChapters: ChapterId[];
  unlockedEndings: EndingId[];
  completedRoutes: PlayableRouteId[];
  achievements: string[];
  completedSideStories: string[];
  logs: LogEntry[];
  lastSafeCheckpoint?: {
    chapterId: ChapterId;
    nodeId: string;
    scene: SceneId;
    identity: IdentityId;
    exposure: number;
  };
}
