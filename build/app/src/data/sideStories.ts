import { SideStoryData } from '../types/game';

export const SIDE_STORIES: SideStoryData[] = [
  {
    id: 'side_faria_lessons',
    bondKey: 'faria',
    title: '石室烛火下的七年授业',
    subtitle: '法利亚神父羁绊支线 · 1824 年伊夫堡',
    unlockChapter: 'ch1',
    scene: 'sc_chateau_if',
    character: 'faria',
    steps: [
      {
        speaker: '旁白',
        character: 'faria',
        narration: true,
        text: '深夜的石牢格外寒冷。法利亚神父用鱼骨磨制的笔尖蘸着炭灰与葡萄酒渣，在撕下的衬衣布片上画出欧洲金融与航运图。'
      },
      {
        speaker: '法利亚神父',
        character: 'faria',
        mood: 'warm',
        text: '爱德蒙，你今天已经能用流利的意大利语和英语复述罗马史了。可我最想教你的，不是剑术与算术——而是如何在拥有无穷力量时，仍旧听得见良心的声音。'
      },
      {
        speaker: '爱德蒙·唐泰斯',
        character: 'dantes',
        mood: 'tense',
        text: '神父，若有一天我走出这里，发现所有良善之人都在受苦，而作恶者高居华堂，单靠良心能换回公道吗？'
      },
      {
        speaker: '法利亚神父',
        character: 'faria',
        mood: 'sorrow',
        text: '（轻轻合上炭笔，目光穿透铁窗月光）公道当然需要智慧去争取。只是孩子，当你凝视仇敌的深渊太久，切莫忘了自己曾是海风里那个会替老父省下面包的少年。'
      }
    ],
    choicePrompt: '面对恩师深夜的深沉叮嘱，你在烛火前轻轻回答：',
    choices: [
      {
        label: '“神父，我答应您——无论走多远，都不会伤害清白无辜之人。”',
        sublabel: '铭记仁心教诲',
        replySpeaker: '法利亚神父',
        replyCharacter: 'faria',
        replyText: '（欣慰颔首）记住今夜的话，爱德蒙。这是我留给你比斯帕达宝藏更贵重的财富。',
        delta: { mercy: 10, truth: 1, bonds: { faria: 25 } }
      },
      {
        label: '“唯有足够锋利的铁腕，才能让傲慢的权贵懂得畏惧。但我会分清恩怨。”',
        sublabel: '冷峻而清醒',
        replySpeaker: '法利亚神父',
        replyCharacter: 'faria',
        replyText: '（轻叹一声，拍了拍你的手背）既如此，愿你在锋芒尽显之后，仍能找到回家的航向。',
        delta: { iron: 8, truth: 1, bonds: { faria: 20 } }
      },
      {
        label: '“神父，等我们逃出去，我要带您去晒晒地中海真正的太阳。”',
        sublabel: '温情相约',
        replySpeaker: '法利亚神父',
        replyCharacter: 'faria',
        replyText: '（罕见地开怀一笑）好啊，孩子……哪怕只是听你这么说，这阴冷的石室也暖和了许多。',
        delta: { mercy: 12, bonds: { faria: 30 } }
      }
    ]
  },
  {
    id: 'side_mercedes_cliff',
    bondKey: 'mercedes',
    title: '马赛海崖的十八个月',
    subtitle: '梅塞苔丝羁绊支线 · 往事回响',
    unlockChapter: 'ch4',
    scene: 'sc_mercedes_night',
    character: 'mercedes',
    steps: [
      {
        speaker: '旁白',
        character: 'mercedes',
        narration: true,
        text: '巴黎歌剧院散场后的微雨夜，你在马车窗帘缝隙中瞥见梅塞苔丝独自站在廊灯下，手中紧紧攥着一枚褪色的旧贝壳胸针——那是 1815 年你在加泰罗尼亚海滩送她的定情物。'
      },
      {
        speaker: '梅塞苔丝',
        character: 'mercedes',
        mood: 'sorrow',
        text: '（对着空气轻声呢喃，以为无人听见）十八个月……我每天黄昏都站在马赛崖顶望着伊夫堡。直到所有人都劝我放弃，费尔南带回那张冰冷的死讯证明……'
      },
      {
        speaker: '梅塞苔丝',
        character: 'mercedes',
        mood: 'sorrow',
        text: '我嫁给莫尔塞夫，以为能保住一丝活下去的体面，可二十三年来，我从未有一天真正忘记过“法老号”归港的那天。'
      }
    ],
    choicePrompt: '听见梅塞苔丝藏在心底二十三年的独白，你在雨幕暗影中决定：',
    choices: [
      {
        label: '悄然命人将一束马赛海崖盛开的紫罗兰留在她马车踏板上，不留姓名',
        sublabel: '无声宽慰',
        replySpeaker: '旁白',
        replyCharacter: 'mercedes',
        replyText: '梅塞苔丝拾起那束带着海风气息的紫罗兰，指尖微微发颤，泪水终于无声滑落。',
        delta: { mercy: 12, bonds: { mercedes: 30 } }
      },
      {
        label: '拉下车帘转身离去：迟来的叹息改写不了十四年铁窗岁月',
        sublabel: '克制疏离',
        replySpeaker: '旁白',
        replyCharacter: 'count',
        replyText: '你强迫自己移开目光，把翻涌的旧情重新锁回基督山伯爵冷峻的面具之后。',
        delta: { iron: 10, bonds: { mercedes: 10 } }
      },
      {
        label: '记住她对儿子阿尔贝的牵挂，暗中在棋局里为无辜的母子留一道退路',
        sublabel: '暗留慈悲',
        replySpeaker: '旁白',
        replyCharacter: 'count',
        replyText: '你在密档手札的边缘轻轻划掉了一个名字——旧账只向真凶清算。',
        delta: { mercy: 10, truth: 1, bonds: { mercedes: 25 } }
      }
    ]
  },
  {
    id: 'side_haydee_yanina',
    bondKey: 'haydee',
    title: '雅尼纳长夜与白纱之誓',
    subtitle: '海黛羁绊支线 · 巴黎公馆露台',
    unlockChapter: 'ch4',
    scene: 'sc_auteuil_garden',
    character: 'haydee',
    steps: [
      {
        speaker: '旁白',
        character: 'haydee',
        narration: true,
        text: '香榭丽舍大街公馆的夜露清凉。海黛轻拨希腊古琴，琴音里却透着挥之不去的孤寂与炽烈。'
      },
      {
        speaker: '海黛',
        character: 'haydee',
        mood: 'sorrow',
        text: '大人，当年雅尼纳湖面燃起火光的那夜，我亲眼看见那个法国军官费尔南笑着接过出卖我父亲的黄金。后来在异乡最绝望的时候，是您用重金将我赎回，还归还了我自由之身。'
      },
      {
        speaker: '海黛',
        character: 'haydee',
        mood: 'warm',
        text: '您总是说我是您的掌上明珠，可我更想问您一句：等巴黎所有的旧账都水落石出之后，您还会一直活在阴影里吗？'
      }
    ],
    choicePrompt: '月光洒在海黛清澈坚定的眼眸上，你如何回答她？',
    choices: [
      {
        label: '“海黛，待风暴散去，你不再只是过往的证人——愿与我一同迎向地中海的新生吗？”',
        sublabel: '许以新生',
        replySpeaker: '海黛',
        replyCharacter: 'haydee',
        replyText: '（眉眼瞬间亮如星辰）只要在您身旁，哪怕天涯海角，都是我的故乡！',
        delta: { mercy: 12, bonds: { haydee: 30 } }
      },
      {
        label: '“眼下莫尔塞夫尚未伏法，先养精蓄锐，在贵族院上让他百口莫辩。”',
        sublabel: '并肩破局',
        replySpeaker: '海黛',
        replyCharacter: 'haydee',
        replyText: '我明白了，大人。我早已记熟那份密约的每一个字，绝不会辜负您的谋划。',
        delta: { iron: 6, truth: 1, bonds: { haydee: 25 } }
      },
      {
        label: '“无论将来去往何方，你永远拥有属于自己的自由与尊严。”',
        sublabel: '尊重守护',
        replySpeaker: '海黛',
        replyCharacter: 'haydee',
        replyText: '（轻轻行礼微笑）正是这份尊重，让我比任何时候都更愿追随您。',
        delta: { mercy: 10, bonds: { haydee: 25 } }
      }
    ]
  },
  {
    id: 'side_valentine_garden',
    bondKey: 'morrel',
    title: '铁栅花园的密约',
    subtitle: '莫雷尔家族与瓦朗蒂娜羁绊支线 · 巴黎秋夜',
    unlockChapter: 'ch5',
    scene: 'sc_morrel_study',
    character: 'valentine',
    steps: [
      {
        speaker: '旁白',
        character: 'valentine',
        narration: true,
        text: '维尔福府邸后园的铁栅栏旁，老莫雷尔之子马克西米利安正紧握着瓦朗蒂娜的手。你在远处的暗影中静静注视着这对纯洁的恋人。'
      },
      {
        speaker: '瓦朗蒂娜',
        character: 'valentine',
        mood: 'sorrow',
        text: '马克西米利安，父亲执意逼我嫁给素未谋面的贵族以攀附权势，家里最近的气氛更是诡异得让人喘不过气……只有瘫痪的祖父诺瓦蒂埃在暗中护着我。'
      },
      {
        speaker: '旁白',
        character: 'morrel',
        narration: true,
        text: '你看着马克西米利安赤诚坚定的背影，仿佛看见了二十三年前马赛港那个全心爱着梅塞苔丝的自己——老莫雷尔曾倾力守护你的父亲，如今，命运把守护他儿子的机会交到了你手中。'
      }
    ],
    choicePrompt: '你决定如何暗中为这对恋人铺路？',
    choices: [
      {
        label: '暗中斥资 20 万法郎委托名医与密探，全天候留意维尔福府内的异常药渍',
        sublabel: '重金护航（消耗 20 万法郎）',
        replySpeaker: '旁白',
        replyCharacter: 'valentine',
        replyText: '你的提前布防让维尔福府内的一举一动尽在掌握，瓦朗蒂娜的安危多了一道坚实的盾牌。',
        delta: { francs: -200000, mercy: 12, truth: 1, bonds: { morrel: 30 } }
      },
      {
        label: '匿名递给诺瓦蒂埃老人一张公证律法建议，助他借改立遗嘱拖延逼婚',
        sublabel: '以智解围',
        replySpeaker: '旁白',
        replyCharacter: 'valentine',
        replyText: '机智的诺瓦蒂埃一眼看透你的用意，当即眨眼示意律师重拟遗嘱，替孙女争取了宝贵时间。',
        delta: { mercy: 8, truth: 1, bonds: { morrel: 25 } }
      },
      {
        label: '暂且按兵不动，先观察维尔福家族内部矛盾如何自行引爆',
        sublabel: '冷静观局',
        replySpeaker: '旁白',
        replyCharacter: 'count',
        replyText: '你记下了这场隐秘恋情，心中暗暗权衡着它与巴黎清算棋局的利害。',
        delta: { iron: 8, bonds: { morrel: 10 } }
      }
    ]
  }
];
