import { AchievementMeta } from '../types/game';

export const ACHIEVEMENTS: AchievementMeta[] = [
  {
    id: 'ach_wall_breaker',
    icon: '⛏',
    title: '伊夫堡破壁者',
    desc: '在狱卒巡逻的阴影中完成“听声掘墙”，打通 27 号囚室。'
  },
  {
    id: 'ach_truth_weaver',
    icon: '🕸',
    title: '真相拼图师',
    desc: '在伊夫堡线索板上将四名旧案人物与各自隐秘完美连线。'
  },
  {
    id: 'ach_spada_heir',
    icon: '👑',
    title: '斯帕达继承人',
    desc: '烘烤残卷并开启基督山岛宝藏，手握 500 万法郎筹码。'
  },
  {
    id: 'ach_thousand_faces',
    icon: '🎭',
    title: '千面执棋人',
    desc: '运用多重伪装身份周旋于南法与巴黎，滴水不漏地推进调查。'
  },
  {
    id: 'ach_september_fifth',
    icon: '⛵',
    title: '九月五日的恩人',
    desc: '赶在正午钟声敲响前挽救莫雷尔商行与老船主一家。'
  },
  {
    id: 'ach_lie_breaker',
    icon: '⚡',
    title: '一言破谎',
    desc: '在对手看似无懈可击的证词中亲手点中致命破绽。'
  },
  {
    id: 'ach_paris_strategist',
    icon: '♟',
    title: '巴黎暗局大师',
    desc: '在巴黎棋局沙盘中运筹法郎与盟友，动摇三大权贵防线。'
  },
  {
    id: 'ach_telegraph_master',
    icon: '📡',
    title: '信号塔奇袭者',
    desc: '亲手拨动三组光学信号塔臂杆，精准发出西班牙改写急报。'
  },
  {
    id: 'ach_deep_bond',
    icon: '🕯',
    title: '时光里的故人',
    desc: '体验任意一段核心人物的专属羁绊支线回忆。'
  },
  {
    id: 'ach_wait_and_hope',
    icon: '🌅',
    title: '等待与希望',
    desc: '以智破局、以仁收刃，达成唐泰斯线原著正统真结局《等待与希望》。'
  },
  {
    id: 'ach_mer_bread_and_salt',
    icon: '🍇',
    title: '面包与盐之约',
    desc: '以梅塞苔丝视角在巴黎沙龙一眼识破基督山伯爵的真实身份。'
  },
  {
    id: 'ach_vil_unmasked',
    icon: '⚖',
    title: '法袍下的微光',
    desc: '以维尔福视角看穿欧特伊晚宴的暗箭，直面二十三年前的因果。'
  },
  {
    id: 'ach_dan_bourse_gambler',
    icon: '📈',
    title: '巴黎交易所豪客',
    desc: '以丹格拉尔视角完成三轮巴黎债券杠杆博弈，亲历金权沉浮。'
  },
  {
    id: 'ach_rashomon_master',
    icon: '✦',
    title: '罗生门见证者',
    desc: '打通多视角并完成《命运交汇》隐藏终章，达成终极真结局《地中海众生回响》。'
  }
];

export const ACHIEVEMENT_MAP: Record<string, AchievementMeta> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a])
);
