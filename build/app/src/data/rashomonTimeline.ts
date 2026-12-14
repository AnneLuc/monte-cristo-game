import { ChapterId, CharacterId, RouteId } from '../types/game';

export interface RashomonPerspectiveEntry {
  routeId: RouteId;
  character: CharacterId;
  roleTag: string;
  chapterId: ChapterId;
  chapterShort: string;
  monologue: string;
  hiddenTruth: string;
}

export interface RashomonEvent {
  id: string;
  dateLabel: string;
  placeLabel: string;
  title: string;
  subtitle: string;
  entries: RashomonPerspectiveEntry[];
}

export const RASHOMON_EVENTS: RashomonEvent[] = [
  {
    id: 'ev_1815_afternoon',
    dateLabel: '1815 · 02 · 28 午后',
    placeLabel: '马赛 · 法老号甲板与拉雷塞尔酒馆',
    title: '风暴前夕：订婚钟声与左手匿名信',
    subtitle: '阳光明媚的同一午后，有人在筹备婚礼，有人却已在酒馆角落拨响借刀杀人的算盘。',
    entries: [
      {
        routeId: 'dantes',
        character: 'dantes',
        roleTag: '法老号大副',
        chapterId: 'ch0',
        chapterShort: '唐泰斯 · 序幕',
        monologue: '“船东刚答应提拔我当船长，今晚又能和梅塞苔丝订婚——地中海的风从未像今天这般温柔。”',
        hiddenTruth: '浑然不知自己刚在厄尔巴岛代转的那封信，正被人写成送自己入狱的利刃。'
      },
      {
        routeId: 'mercedes',
        character: 'mercedes',
        roleTag: '加泰罗尼亚未婚妻',
        chapterId: 'mer_ch1',
        chapterShort: '梅塞苔丝 · 第 1 幕',
        monologue: '“柑橘花环还带着海风的甜味，爱德蒙笑着说他很快回来——我以为这是幸福一生的开端。”',
        hiddenTruth: '订婚宴还没散席，宪兵便带走了她的挚爱，留下十八个月杳无音讯的漫长折磨。'
      },
      {
        routeId: 'danglars',
        character: 'danglars',
        roleTag: '商船会计',
        chapterId: 'dan_ch1',
        chapterShort: '丹格拉尔 · 第 1 幕',
        monologue: '“凭什么十九岁的毛头小子骑到我头上？我只需换左手写封信丢在桌角，自然有蠢货替我投进邮筒。”',
        hiddenTruth: '他自诩做了一笔“零成本买卖”，却亲手签下了二十三年后倾家荡产的天价账单。'
      }
    ]
  },
  {
    id: 'ev_1815_night',
    dateLabel: '1815 · 02 · 28 深夜',
    placeLabel: '马赛 · 代理检察官署审讯室',
    title: '一封火漆信：清白水手与仕途原罪',
    subtitle: '审讯桌两端隔着一盏油灯——桌前是坦荡交信的少年，桌后是看见父亲姓名瞬间魂飞魄散的检察官。',
    entries: [
      {
        routeId: 'dantes',
        character: 'dantes',
        roleTag: '蒙冤受审者',
        chapterId: 'ch0',
        chapterShort: '唐泰斯 · 序幕',
        monologue: '“维尔福大人起初那么和蔼，还答应立刻放我回家……可他看了一眼信封后，为什么脸色突然惨白如纸？”',
        hiddenTruth: '直到十四年后在伊夫堡遇到法利亚神父，他才拼出那位收件人“诺瓦蒂埃”究竟是谁。'
      },
      {
        routeId: 'villefort',
        character: 'villefort',
        roleTag: '代理检察官',
        chapterId: 'vil_ch1',
        chapterShort: '维尔福 · 第 1 幕',
        monologue: '“赫龙街十三号诺瓦蒂埃……竟然是我亲生父亲！烧了这封信、把这水手关进永不见天日的伊夫堡，我的侯爵婚约与前程就能彻底保全！”',
        hiddenTruth: '壁炉烧毁了信纸，却把“永不复审”四个朱批永远刻在了伊夫堡狱簿与他的良知深处。'
      }
    ]
  },
  {
    id: 'ev_1838_spring',
    dateLabel: '1838 · 春',
    placeLabel: '巴黎 · 莫尔塞夫沙龙与欧特伊老宅',
    title: '面包与盐、栗子树下的鸿门宴',
    subtitle: '神秘的东方伯爵踏入巴黎上流社会：全城都在惊叹他的财富，只有两人瞬间听见了旧日的惊雷。',
    entries: [
      {
        routeId: 'dantes',
        character: 'count',
        roleTag: '基督山伯爵',
        chapterId: 'ch4',
        chapterShort: '唐泰斯 · 第 4 幕',
        monologue: '“买下欧特伊荒宅、请来维尔福与丹格拉尔同席，再在莫尔塞夫府拒食一颗葡萄——棋子已全部落位。”',
        hiddenTruth: '他原以为自己已冷硬如铁，却没料到梅塞苔丝一眼便穿透了二十三年的伪装。'
      },
      {
        routeId: 'mercedes',
        character: 'mercedes',
        roleTag: '莫尔塞夫夫人',
        chapterId: 'mer_ch2',
        chapterShort: '梅塞苔丝 · 第 2 幕',
        monologue: '“全巴黎无人认出他，连费尔南都毫无察觉……可他拒食葡萄时那句‘面包与盐’，分明就是从地狱归来的爱德蒙！”',
        hiddenTruth: '从那一晚起，她便孤身走上了保护儿子与直面旧爱的命运钢丝。'
      },
      {
        routeId: 'villefort',
        character: 'villefort',
        roleTag: '国王首席检察官',
        chapterId: 'vil_ch2',
        chapterShort: '维尔福 · 第 2 幕',
        monologue: '“他偏偏买下我二十年前埋铁匣的旧宅，还当着宾客轻描淡写提起栗子树下新翻的土……这绝不是巧合！”',
        hiddenTruth: '首席检察官第一次意识到，自己已从审讯桌后的法官变成了暗处猎手的猎物。'
      }
    ]
  },
  {
    id: 'ev_1838_august',
    dateLabel: '1838 · 08 月',
    placeLabel: '蒙莱里山顶信号塔 · 巴黎交易所',
    title: '信号塔假电报：猎手与猎物的百万博弈',
    subtitle: '三组光学信号臂杆在山顶轻轻一转，次日巴黎交易所便掀起蒸发百万法郎的金融海啸。',
    entries: [
      {
        routeId: 'dantes',
        character: 'count',
        roleTag: '暗夜操盘手',
        chapterId: 'ch6',
        chapterShort: '唐泰斯 · 第 6 幕',
        monologue: '“贪婪的人最容易被自己相信的‘内幕’反噬。只需一则西班牙假电报，再加上一张无限信用证……”',
        hiddenTruth: '无需动用一兵一卒，单靠精准戳中贪欲与现金流脆弱点，便足以击穿男爵银行的铜门。'
      },
      {
        routeId: 'danglars',
        character: 'danglars',
        roleTag: '巴黎银行巨头',
        chapterId: 'dan_ch3',
        chapterShort: '丹格拉尔 · 第 3 幕',
        monologue: '“昨日西班牙公债闪崩，今日内政部辟谣，偏偏这位伯爵还恰在此时拿着无限信用证上门提现五百万……是他做的局！”',
        hiddenTruth: '在这一刻他面临人生最关键的分岔：是弃爵止损急流抽身，还是抱着五百万奔向罗马石窟。'
      }
    ]
  },
  {
    id: 'ev_1838_finale',
    dateLabel: '1838 · 秋 — 10 · 05',
    placeLabel: '巴黎、罗马与地中海晨曦',
    title: '终局罗生门：烛火、法庭、地窟与白帆',
    subtitle: '二十三年前吹过马赛的那阵风暴，终于在四座不同的舞台上迎来各自截然不同的回响。',
    entries: [
      {
        routeId: 'mercedes',
        character: 'mercedes',
        roleTag: '拂衣归航者',
        chapterId: 'mer_ch4',
        chapterShort: '梅塞苔丝 · 第 4 幕',
        monologue: '“我拿出那张十八个月的马赛港务回执，不求时间倒流，只求还阿尔贝清白，也还彼此一颗安宁之心。”',
        hiddenTruth: '她的泪水与坦诚，成为敲醒伯爵仁心、扭转整场棋局走向的决定性力量。'
      },
      {
        routeId: 'villefort',
        character: 'villefort',
        roleTag: '法袍抉择者',
        chapterId: 'vil_ch4',
        chapterShort: '维尔福 · 第 4 幕',
        monologue: '“十点重罪法庭开庭，被告席上站着欧特伊的幽灵……是硬撑威严当庭坍塌，还是亲手卸袍护女儿平安？”',
        hiddenTruth: '在最高法院的聚光灯下，二十三年掩盖的一切终究迎来了自己的判决书。'
      },
      {
        routeId: 'danglars',
        character: 'danglars',
        roleTag: '罗马白发客',
        chapterId: 'dan_ch4',
        chapterShort: '丹格拉尔 · 第 4 幕',
        monologue: '“十万法郎一只烤鸡、十万法郎一杯清水……直到最后五万法郎放在眼前，我才听见那个来自 1815 年的名字。”',
        hiddenTruth: '一夜白头后他才明白，当年把老唐泰斯活活饿死的债，绝不是金库里的数字所能衡量的。'
      },
      {
        routeId: 'dantes',
        character: 'count',
        roleTag: '归航之人',
        chapterId: 'ch7',
        chapterShort: '唐泰斯 · 终章',
        monologue: '“真相已大白，债已清算。在十月五日的晨曦里，我终于学会放下棋盘——等待，并怀抱希望。”',
        hiddenTruth: '四重视角在此合流，共同谱写出《命运交汇》终极真结局。'
      }
    ]
  }
];
