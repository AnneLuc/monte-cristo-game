import { ChapterData } from '../../types/game';

export const ch1_chateau_if: ChapterData = {
  id: 'ch1',
  order: 1,
  roman: 'ACT I',
  title: '第 1 章 · 伊夫堡秘语',
  datePlace: 'CHÂTEAU D’IF · 1815–1828',
  summary: '漫长铁窗岁月里，邻室老神父打通石壁，带你用严密推理揭开四个旧识各自的动机与阴谋链条。',
  defaultScene: 'sc_chateau_if',
  defaultIdentity: 'dantes',
  startNodeId: 'c1_01',
  nodes: {
    c1_01: {
      id: 'c1_01',
      type: 'dialogue',
      scene: 'sc_chateau_if',
      narration: true,
      text: '潮湿、黑暗、日复一日的沉默。七年过去，你不知父亲是否安好，不知梅塞苔丝是否还在等待。就在你打算绝食赴死的那夜——石墙深处传来细微而规律的刮擦声。',
      sfx: 'chord',
      next: 'c1_choice_wall'
    },
    c1_choice_wall: {
      id: 'c1_choice_wall',
      type: 'choice',
      prompt: '石壁后方持续传来敲击与挖掘声，在这座隔绝人世的孤岛死牢里，你会如何回应？',
      options: [
        {
          id: 'wall_knock',
          label: '用铁碗轻敲三下石壁，向未知的邻居发出善意回应',
          sublabel: '伸出橄榄枝',
          delta: { mercy: 6 },
          next: 'c1_minigame_dig'
        },
        {
          id: 'wall_dig',
          label: '掰断铁床角反向掘开石缝，同时握紧铁片做好防身准备',
          sublabel: '果敢戒备',
          delta: { iron: 6 },
          next: 'c1_minigame_dig'
        },
        {
          id: 'wall_listen',
          label: '伏在石砖上静听半小时，先辨清敲击规律排除狱卒试探',
          sublabel: '审慎观察',
          delta: { truth: 1, mercy: 2 },
          next: 'c1_minigame_dig'
        }
      ]
    },
    c1_minigame_dig: {
      id: 'c1_minigame_dig',
      type: 'minigame',
      config: {
        kind: 'dig_stealth',
        title: '伊夫堡 · 听声掘墙',
        subtitle: '长按凿通通往 27 号囚室的石缝，狱卒巡视时立刻松手装睡！',
        instruction: '提示：黄灯靴声预警即停手，红灯巡视中切勿触碰。',
        achievementId: 'ach_wall_breaker'
      },
      delta: { bonds: { faria: 15 } },
      next: 'c1_02'
    },
    c1_02: {
      id: 'c1_02',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'warm',
      text: '（一块松动的条石移开，白发苍苍却目光炯炯的老神父探出身来）别怕，孩子。我是 27 号囚室的法利亚。我本想挖通外墙逃向海面，却算错了几尺角度，挖进了你的地窖。',
      next: 'c1_03'
    },
    c1_03: {
      id: 'c1_03',
      type: 'dialogue',
      speaker: '爱德蒙·唐泰斯',
      character: 'dantes',
      mood: 'sorrow',
      text: '神父……我在这里烂了七年，甚至不知道究竟犯了什么罪！我一辈子没害过人，究竟是谁把我推入这无底深渊？',
      next: 'c1_04'
    },
    c1_04: {
      id: 'c1_04',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'neutral',
      text: '世上没有无缘无故的构陷。要揭开迷雾，只需从每个人的切身利益推演起。先回忆一下，你在审讯室瞥见的那封匿名告密信长什么模样。',
      next: 'c1_prop_denounce'
    },
    c1_prop_denounce: {
      id: 'c1_prop_denounce',
      type: 'prop',
      prop: {
        id: 'prop_denunciation',
        kind: 'letter',
        title: '匿名告密信（审讯室残存记忆）',
        subtitle: '当年维尔福曾短暂亮出的一页便笺',
        dateLabel: '1815 年 2 月 · 拉雷塞尔酒馆',
        sealLabel: '点击展开案卷复原件',
        actionLabel: '收入密档手札，开始推理',
        body: [
          '“谨禀王室代理检察官大人：法老号大副爱德蒙·唐泰斯，日前绕道厄尔巴岛，携有波拿巴党羽密信，图谋不轨。”',
          '字迹刻意全部向左倾斜，墨水是酒馆廉价铁胆墨，但句式工整、标点严谨，带着常年记账之人的笔锋。',
          '末尾没有署名，只落着“一位忠于陛下的马赛市民”。'
        ],
        hotspot: {
          text: '字迹刻意全部向左倾斜，墨水是酒馆廉价铁胆墨，但句式工整、标点严谨，带着常年记账之人的笔锋。',
          hint: '点按这处笔迹破绽以锁定线索',
          revealNote: '【已收录密档 E01】左手伪装斜体字 + 熟稔商船文书习惯，指向极度明确！'
        }
      },
      grantClue: 'E01',
      delta: { truth: 1 },
      next: 'c1_quiz_motive'
    },
    c1_quiz_motive: {
      id: 'c1_quiz_motive',
      type: 'choice',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'tense',
      isMultiInquiry: true,
      prompt: '法利亚望向你：“马赛城里不止一双眼睛盯着你的空缺，你可以逐一向我探讨不同人物与线索，理清思路后再开始指证。”',
      options: [
        {
          id: 'quiz_fernand',
          label: '探讨【情敌费尔南】：他疯狂嫉妒我与梅塞苔丝订婚',
          sublabel: '从情仇切入',
          visitedFlag: 'c1_ask_fernand',
          delta: { truth: 1 },
          next: 'c1_quiz_fernand'
        },
        {
          id: 'quiz_caderousse',
          label: '探讨【邻居卡德鲁斯】：他常在拉雷塞尔酒馆赊酒，或许目睹了密谋',
          sublabel: '从目击人切入',
          visitedFlag: 'c1_ask_cade',
          delta: { mercy: 3 },
          next: 'c1_quiz_cade'
        },
        {
          id: 'quiz_elba',
          label: '探讨【厄尔巴岛政局】：有人刻意拿敏感政治风声当借口',
          sublabel: '从时局切入',
          visitedFlag: 'c1_ask_elba',
          delta: { iron: 3 },
          next: 'c1_quiz_elba'
        },
        {
          id: 'quiz_morrel',
          label: '探讨【船主莫雷尔】：商行内部是否也藏着什么隐情',
          sublabel: '排除法检验',
          visitedFlag: 'c1_ask_morrel',
          delta: { iron: 2 },
          next: 'c1_quiz_morrel'
        },
        {
          id: 'quiz_proceed',
          label: '思路已清晰，进入证物指证锁定元凶 →',
          sublabel: '结束探讨 · 进入法利亚两轮推理指证',
          requireAnyFlag: ['c1_ask_fernand', 'c1_ask_cade', 'c1_ask_elba', 'c1_ask_morrel'],
          isExitOption: true,
          next: 'c1_present_1'
        }
      ]
    },
    c1_quiz_fernand: {
      id: 'c1_quiz_fernand',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'triumph',
      text: '一针见血！费尔南满腔妒火，最有动力把信投进邮筒。但他只是个粗通文字的渔夫，绝写不出老练工整的举报公文——执笔人必另有其人。你还想再推敲哪条线索？',
      next: 'c1_quiz_motive'
    },
    c1_quiz_cade: {
      id: 'c1_quiz_cade',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'triumph',
      text: '好敏锐的嗅觉！卡德鲁斯酒后多嘴又贪婪，极可能亲眼目睹了酒馆里的交易，日后正是突破口。不过他胆小懦弱，真正起草毒计的必定另有其人。',
      next: 'c1_quiz_motive'
    },
    c1_quiz_elba: {
      id: 'c1_quiz_elba',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'triumph',
      text: '大智若愚啊，孩子！1815 年正值波拿巴复辟前夕，任何与厄尔巴岛扯上关系的人都会被立刻扣押。能借政治风声除掉你的，必定既懂时局又熟知你的航程。',
      next: 'c1_quiz_motive'
    },
    c1_quiz_morrel: {
      id: 'c1_quiz_morrel',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'neutral',
      text: '你学会了不轻信任何人，这很好。不过莫雷尔是真心赏识你的船主，害你对他毫无好处；反倒是嫉恨你升船长的会计，和觊觎梅塞苔丝的费尔南，获利最大。',
      next: 'c1_quiz_motive'
    },
    c1_present_1: {
      id: 'c1_present_1',
      type: 'present_evidence',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'tense',
      statement: '“第一证：谁在船上对你当船长耿耿于怀、又擅长文书账簿？出示那件能揭露腾格拉尔伪装执笔的证物！”',
      prompt: '打开底部【密档手札】，出示指认腾格拉尔的笔迹证物',
      hint: '提示：查看带有“左手斜体字与文书习惯”记录的密档。',
      expectedClueIds: ['E01'],
      wrongFeedback: '法利亚摇头：“再想想，能暴露执笔人‘会计身份与左手斜体笔迹’的是哪一件？”',
      onSuccessDelta: { truth: 1 },
      successNext: 'c1_05'
    },
    c1_05: {
      id: 'c1_05',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'triumph',
      text: '环环相扣！腾格拉尔嫉妒你升船长，用左手起草密信；费尔南觊觎你的未婚妻，亲手把信投入邮筒；卡德鲁斯则在酒馆里怯懦缄口！',
      effect: 'gold-flash',
      next: 'c1_present_2'
    },
    c1_present_2: {
      id: 'c1_present_2',
      type: 'present_evidence',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'tense',
      statement: '“第二证更致命：代理检察官维尔福本可以轻易放了你，为何看完信封收件人后骤然翻脸、连夜将你投入死牢？亮出那件证物！”',
      prompt: '出示揭穿维尔福真实私心的核心证物',
      hint: '提示：收件人“诺瓦蒂埃”正是维尔福的波拿巴派亲生父亲。',
      expectedClueIds: ['E02'],
      wrongFeedback: '法利亚低声提醒：“想想他在壁炉前脸色煞白、亲手烧掉的那一封信！”',
      onSuccessDelta: { truth: 1 },
      successNext: 'c1_06'
    },
    c1_06: {
      id: 'c1_06',
      type: 'dialogue',
      speaker: '爱德蒙·唐泰斯',
      character: 'dantes',
      mood: 'shock',
      text: '诺瓦蒂埃……竟是维尔福的亲生父亲！为了不让父亲的政见连累自己的锦绣仕途，他把我这只无辜的羔羊推进了永不见天日的活棺材！',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c1_minigame_board'
    },
    c1_minigame_board: {
      id: 'c1_minigame_board',
      type: 'minigame',
      config: {
        kind: 'clue_board',
        title: '1815 马赛旧案 · 复盘连线板',
        subtitle: '凶手已全部水落石出！将四名涉案人物与各自罪行连线刻入密档手札',
        pairs: [
          { leftId: 'p_danglars', leftLabel: '会计 · 腾格拉尔', rightId: 'r_letter', rightLabel: '嫉妒升船长，左手起草匿名告密信' },
          { leftId: 'p_fernand', leftLabel: '渔夫 · 费尔南', rightId: 'r_love', rightLabel: '觊觎梅塞苔丝，深夜投递举报信' },
          { leftId: 'p_villefort', leftLabel: '检察官 · 维尔福', rightId: 'r_career', rightLabel: '为掩盖父子隐秘与保仕途私自灭口' },
          { leftId: 'p_cade', leftLabel: '邻居 · 卡德鲁斯', rightId: 'r_silence', rightLabel: '醉酒目睹密谋全过程却怯懦缄口' }
        ],
        achievementId: 'ach_truth_weaver'
      },
      delta: { truth: 1, bonds: { faria: 15 } },
      next: 'c1_07'
    },
    c1_07: {
      id: 'c1_07',
      type: 'dialogue',
      narration: true,
      text: '真相大白之日，也是蜕变之始。此后七年，法利亚神父将毕生所学倾囊相授：多国语言、历史、金融算术、医药化学与剑术礼仪。昔日天真的大副，在阴冷石壁间长成了深不可测的学者与棋手。',
      next: 'c1_08'
    },
    c1_08: {
      id: 'c1_08',
      type: 'dialogue',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'sorrow',
      text: '（在又一次重病发作后，颤巍巍握住你的手）孩子，我的时日不多了。我把斯帕达家族隐藏数百年的基督山岛宝藏托付给你……但切记：知识与财富是烈火，既能照亮公道，也可能灼伤持火之人。',
      next: 'c1_choice_oath'
    },
    c1_choice_oath: {
      id: 'c1_choice_oath',
      type: 'choice',
      speaker: '法利亚神父',
      character: 'faria',
      mood: 'tense',
      prompt: '面对视你如子的恩师临终嘱托，你在黑暗中立下怎样的誓言？',
      options: [
        {
          id: 'oath_iron',
          label: '“所有参与构陷之人，都将付出同等代价，我会让他们亲尝坠落深渊的滋味。”',
          sublabel: '凛冽誓言',
          delta: { iron: 15 },
          setFlag: 'oath_strict',
          next: 'c1_09'
        },
        {
          id: 'oath_mercy',
          label: '“我只向作恶者讨回公道，也绝不辜负您的教诲与昔日帮过我的恩人。”',
          sublabel: '恩怨分明',
          delta: { mercy: 12, iron: 5 },
          setFlag: 'oath_balanced',
          next: 'c1_09'
        },
        {
          id: 'oath_truth',
          label: '“我要先查清这十四年来父亲、梅塞苔丝与恩人的下落，再决定如何落子。”',
          sublabel: '冷静求真',
          delta: { truth: 1, mercy: 8 },
          next: 'c1_09'
        }
      ]
    },
    c1_09: {
      id: 'c1_09',
      type: 'dialogue',
      narration: true,
      text: '1829 年 2 月 28 日深夜，暴风雨拍打着伊夫堡孤礁。法利亚神父安详合眼，而狱卒正提着一只粗麻裹尸袋走向 27 号囚室——那是你十四年来唯一的生门。',
      next: 'c1_end'
    },
    c1_end: {
      id: 'c1_end',
      type: 'chapter_end',
      title: '第 1 章完 · 真相初明',
      epigraph: '“十四年黑夜夺走了少年的纯真，却锻造出看穿人心的利刃。”',
      nextChapterId: 'ch2'
    }
  }
};
