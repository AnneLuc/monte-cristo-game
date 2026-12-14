import { ChapterId, PlayableRouteId, RouteId, RouteMeta } from '../types/game';

export const ROUTES: Record<RouteId, RouteMeta> = {
  dantes: {
    id: 'dantes',
    name: '爱德蒙·唐泰斯',
    shortName: '唐泰斯',
    title: '执棋归来线',
    tagline: '十四年暗狱，二十三载棋局',
    description: '从马赛蒙冤水手到掌控巴黎暗局的基督山伯爵，披挂四重化身揭穿旧案、酬报恩义，直面“等待与希望”的终极叩问。',
    portrait: 'count',
    backdrop: 'sc_sunrise_sea',
    accentColor: '#D4AF6A',
    badgeText: '正篇 · 8 幕',
    statLabels: {
      primary: '铁腕',
      secondary: '仁心',
      primaryDesc: '铁腕裁决倾向',
      secondaryDesc: '仁心宽宥倾向'
    },
    chapters: ['ch0', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7'],
    endingIds: [
      'end_wait_and_hope',
      'end_lone_arbiter',
      'end_marseille_dream',
      'bad_silent_sea',
      'bad_broken_mask'
    ],
    clueIds: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10']
  },
  mercedes: {
    id: 'mercedes',
    name: '梅塞苔丝',
    shortName: '梅塞苔丝',
    title: '守望与抉择线',
    tagline: '一眼认出故人，一念守护吾子',
    description: '从加泰罗尼亚渔村的漫长等待，到巴黎沙龙凭“面包与盐”认出伯爵真身，在昔日挚爱与亲生儿子之间走上命运钢丝。',
    portrait: 'mercedes',
    backdrop: 'sc_catalan_village',
    accentColor: '#D98E9A',
    badgeText: '视角 · 4 幕',
    statLabels: {
      primary: '赤诚',
      secondary: '克制',
      primaryDesc: '追寻真相与坦诚直面的勇气',
      secondaryDesc: '护子周全与隐忍体面的定力'
    },
    chapters: ['mer_ch1', 'mer_ch2', 'mer_ch3', 'mer_ch4'],
    endingIds: [
      'end_mer_marseille_lantern',
      'end_mer_dawn_reconcile',
      'end_mer_gilded_cage',
      'bad_mer_duel_dawn'
    ],
    clueIds: ['M01', 'M02', 'M03', 'M04']
  },
  villefort: {
    id: 'villefort',
    name: '热拉尔·维尔福',
    shortName: '维尔福',
    title: '猎物与求生线',
    tagline: '法袍之下，人人皆有隐秘',
    description: '以国王首席检察官的“反派罗生门”视角亲历马赛焚信、欧特伊晚宴惊魂与重罪法庭崩塌——在权术求生与卸袍赎罪之间抉择。',
    portrait: 'villefort',
    backdrop: 'sc_villefort_mansion',
    accentColor: '#8B9CB8',
    badgeText: '视角 · 4 幕',
    statLabels: {
      primary: '权术',
      secondary: '良知',
      primaryDesc: '掩盖旧案与保全仕途的冷峻手腕',
      secondaryDesc: '守护女儿与直面罪责的未泯良知'
    },
    chapters: ['vil_ch1', 'vil_ch2', 'vil_ch3', 'vil_ch4'],
    endingIds: [
      'end_vil_confession',
      'end_vil_court_collapse',
      'end_vil_cold_escape',
      'bad_vil_silent_scandal'
    ],
    clueIds: ['V01', 'V02', 'V03', 'V04']
  },
  danglars: {
    id: 'danglars',
    name: '丹格拉尔男爵',
    shortName: '丹格拉尔',
    title: '金权与崩盘线',
    tagline: '六百万法郎的盛宴，一只烤鸡的终局',
    description: '从马赛船行左手写信起步，化身巴黎金融巨鳄操盘杠杆公债，亲身迎战无限信用证与西班牙假电报的挤兑风暴。',
    portrait: 'danglars',
    backdrop: 'sc_paris_bourse',
    accentColor: '#C9974A',
    badgeText: '视角 · 4 幕',
    statLabels: {
      primary: '野心',
      secondary: '警觉',
      primaryDesc: '孤注一掷撬动金融杠杆的贪欲',
      secondaryDesc: '嗅出陷阱、及时止损的商海直觉'
    },
    chapters: ['dan_ch1', 'dan_ch2', 'dan_ch3', 'dan_ch4'],
    endingIds: [
      'end_dan_catacomb_epiphany',
      'end_dan_golden_ruin',
      'end_dan_early_retreat',
      'bad_dan_bank_run'
    ],
    clueIds: ['D01', 'D02', 'D03', 'D04'],
    defaultFrancs: 6000000
  },
  convergence: {
    id: 'convergence',
    name: '命运交汇 · 群像终章',
    shortName: '命运交汇',
    title: '1838 · 地中海回响',
    tagline: '四重视角合流，照见众生罗生门',
    description: '通关任意 2 条及以上角色视角即可开启的跨视角隐藏终章：十月五日清晨，四位当事人在同一片海天之下遥遥回望，揭晓全书终极真结局。',
    portrait: 'faria',
    backdrop: 'sc_sunrise_sea',
    accentColor: '#7CC4D9',
    badgeText: '交汇终章 · 1 幕',
    statLabels: {
      primary: '洞察',
      secondary: '悲悯',
      primaryDesc: '勘破群像因果的清醒视野',
      secondaryDesc: '包容众生执念的深邃悲悯'
    },
    chapters: ['conv_ch1'],
    endingIds: ['end_convergence_symphony'],
    clueIds: []
  }
};

export const PLAYABLE_ROUTE_ORDER: PlayableRouteId[] = [
  'dantes',
  'mercedes',
  'villefort',
  'danglars'
];

export const ALL_ROUTE_ORDER: RouteId[] = [
  'dantes',
  'mercedes',
  'villefort',
  'danglars',
  'convergence'
];

export const CONVERGENCE_REQUIRED_ROUTES = 2;

export function getRouteForChapter(chapterId: ChapterId): RouteId {
  if (chapterId.startsWith('mer_')) return 'mercedes';
  if (chapterId.startsWith('vil_')) return 'villefort';
  if (chapterId.startsWith('dan_')) return 'danglars';
  if (chapterId.startsWith('conv_')) return 'convergence';
  return 'dantes';
}
