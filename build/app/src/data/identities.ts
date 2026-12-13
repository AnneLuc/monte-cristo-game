import { IdentityId, IdentityMeta } from '../types/game';

export const IDENTITIES: Record<IdentityId, IdentityMeta> = {
  dantes: {
    id: 'dantes',
    name: '爱德蒙·唐泰斯',
    title: '“法老号”大副',
    emblem: '⚓',
    accentColor: '#5DA3BD',
    glowColor: 'rgba(93, 163, 189, 0.35)',
    latinMotto: 'MARSEILLE · 1815'
  },
  busoni: {
    id: 'busoni',
    name: '布索尼神父',
    title: '意大利神职访客',
    emblem: '☩',
    accentColor: '#A996C7',
    glowColor: 'rgba(169, 150, 199, 0.35)',
    latinMotto: 'CONFESSIO ET VERITAS'
  },
  sinbad: {
    id: 'sinbad',
    name: '水手辛巴达 / 威尔莫勋爵',
    title: '地中海神秘资助人',
    emblem: '🧭',
    accentColor: '#E0A85C',
    glowColor: 'rgba(224, 168, 92, 0.35)',
    latinMotto: 'EX ORIENTE LUX'
  },
  count: {
    id: 'count',
    name: '基督山伯爵',
    title: '巴黎神秘贵族',
    emblem: '⚖',
    accentColor: '#D4AF6A',
    glowColor: 'rgba(212, 175, 106, 0.4)',
    latinMotto: 'FAC ET SPERA'
  },
  mercedes: {
    id: 'mercedes',
    name: '梅塞苔丝',
    title: '加泰罗尼亚明珠 / 莫尔塞夫夫人',
    emblem: '✿',
    accentColor: '#D98E9A',
    glowColor: 'rgba(217, 142, 154, 0.36)',
    latinMotto: 'MEMORIA ET FIDES'
  },
  villefort: {
    id: 'villefort',
    name: '热拉尔·维尔福',
    title: '国王首席检察官',
    emblem: '⚜',
    accentColor: '#8B9CB8',
    glowColor: 'rgba(139, 156, 184, 0.36)',
    latinMotto: 'LEX ET UMBRA'
  },
  danglars: {
    id: 'danglars',
    name: '丹格拉尔男爵',
    title: '巴黎银行巨头',
    emblem: '◈',
    accentColor: '#C9974A',
    glowColor: 'rgba(201, 151, 74, 0.38)',
    latinMotto: 'AURUM ET ALEA'
  },
  chorus: {
    id: 'chorus',
    name: '命运见证者',
    title: '四重视角交汇 · 1838',
    emblem: '✦',
    accentColor: '#7CC4D9',
    glowColor: 'rgba(124, 196, 217, 0.4)',
    latinMotto: 'OMNIA MUTANTUR'
  }
};
