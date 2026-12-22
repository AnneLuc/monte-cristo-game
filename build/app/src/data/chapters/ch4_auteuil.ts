import { ChapterData } from '../../types/game';

export const ch4_auteuil: ChapterData = {
  id: 'ch4',
  order: 4,
  roman: 'ACT IV',
  title: '第 4 章 · 欧特伊鸿门宴',
  datePlace: 'PARIS · 1838 SPRING',
  summary: '九年后，神秘亿万富豪“基督山伯爵”优雅降临巴黎。在莫尔塞夫府上的“面包与盐”试探后，你买下欧特伊老宅设宴，将三位旧案当事者齐聚一堂。',
  defaultScene: 'sc_auteuil_garden',
  defaultIdentity: 'sinbad',
  startNodeId: 'c4_switch',
  nodes: {
    c4_switch: {
      id: 'c4_switch',
      type: 'identity_switch',
      identity: 'count',
      scene: 'sc_auteuil_garden',
      subtitle: '终极化身 · 巴黎神秘贵族',
      quote: '“二十三年过去了。各位巴黎的尊贵老爷，不知你们还记得马赛海风的味道吗？”',
      next: 'c4_01'
    },
    c4_01: {
      id: 'c4_01',
      type: 'dialogue',
      scene: 'sc_auteuil_garden',
      narration: true,
      text: '1838 年春，获救的年轻子爵阿尔贝兴高采烈地将你作为救命恩人请进巴黎赫尔德街的莫尔塞夫公馆。公馆男主人正是昔日渔夫费尔南，而女主人——正是二十三年未见的梅塞苔丝。你开口致意的刹那，唯有她的呼吸骤然停滞。',
      sfx: 'chord',
      next: 'c4_02_bread'
    },
    c4_02_bread: {
      id: 'c4_02_bread',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'tense',
      text: '（在温室花廊中，梅塞苔丝摘下一串晶莹的葡萄递到你面前，指尖微颤）伯爵阁下，您在我们府上滴水未进。按地中海古老的规矩，同享过“面包与盐”的人便不能再互为仇敌……您肯尝一粒我亲手摘的葡萄吗？',
      next: 'c4_choice_bread'
    },
    c4_choice_bread: {
      id: 'c4_choice_bread',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      prompt: '【经典名场面 · 面包与盐】梅塞苔丝的目光几乎穿透了你的伪装。面对她递来的葡萄，你如何回应？',
      options: [
        {
          id: 'bread_refuse',
          label: '礼貌躬身婉拒：“夫人美意心领，只是我在东方养成古怪戒律，绝不食主人家一粟一水。”',
          sublabel: '冷峻守戒',
          setFlag: 'bread_refuse',
          delta: { iron: 8, truth: 1 },
          next: 'c4_03_refuse'
        },
        {
          id: 'bread_soft',
          label: '轻声叹息：“夫人，即便隔着二十三年风雨，也并非所有旧规矩都针对无辜之人。”',
          sublabel: '暗藏温情',
          setFlag: 'bread_soft',
          delta: { mercy: 10 },
          next: 'c4_03_soft'
        },
        {
          id: 'bread_deflect',
          label: '举杯轻笑岔开：“巴黎的葡萄虽甜，却比不上马赛海风吹拂过的加泰罗尼亚果园。”',
          sublabel: '以旧地名试探',
          setFlag: 'bread_deflect',
          delta: { truth: 1, mercy: 5 },
          next: 'c4_03_refuse'
        }
      ]
    },
    c4_03_refuse: {
      id: 'c4_03_refuse',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      text: '（葡萄从指间微微垂落，她强忍泪意低声喃喃）果然……你的声音和倔强，哪怕隔着半生苦难，我也不会认错……',
      next: 'c4_04'
    },
    c4_03_soft: {
      id: 'c4_03_soft',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      text: '（眼眶骤然湿润）谢谢你……听到这句话，我终于知道你心里还没有完全变成寒冰。',
      next: 'c4_04'
    },
    c4_04: {
      id: 'c4_04',
      type: 'dialogue',
      narration: true,
      text: '离开莫尔塞夫府邸后，你一面携罗马大银行担保的“无限制信用证”存入丹格拉尔银行——贪婪的丹格拉尔男爵满口签下随时全额兑付现款的协议；一面顺藤摸瓜，买下了巴黎郊外荒废多年的欧特伊庄园。',
      next: 'c4_04b'
    },
    c4_04b: {
      id: 'c4_04b',
      type: 'dialogue',
      narration: true,
      text: '谁料你刚踏进这座庄园，随行的科西嘉心腹管家贝尔图乔便脸色骇然大变。原来他早年曾因兄长冤案与首席检察官维尔福结下旧怨，二十多年前曾深夜潜入这座花园查探维尔福行踪——却意外撞见一幕惊天隐秘。',
      next: 'c4_05'
    },
    c4_05: {
      id: 'c4_05',
      type: 'dialogue',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'tense',
      text: '伯爵大人，请恕老奴失态……二十多年前的一个暴雨夜，我曾亲眼看见检察官维尔福与银行家丹格拉尔的妻子密会于此，随后维尔福在这棵老树下亲手掩埋了一只装着新生男婴的铁匣！那孩子被我连夜挖出救活并托人抚养，如今就叫贝尼代托！',
      next: 'c4_06'
    },
    c4_06: {
      id: 'c4_06',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'triumph',
      text: '（接过管家保存的带纹章襁褓残片，唇角勾起冷峻弧度）原来庄严铁面的国王首席检察官，藏着这样见不得光的旧案。贝尔图乔，擦亮水晶吊灯——今晚，把维尔福、丹格拉尔夫人和莫尔塞夫全请来赴宴。',
      grantClue: 'E06',
      sfx: 'clue',
      next: 'c4_07'
    },
    c4_07: {
      id: 'c4_07',
      type: 'dialogue',
      narration: true,
      text: '暮色四合，欧特伊庄园华灯初上。宾客谈笑风生间，你故意引领众人步入花园角落那棵老树旁——维尔福与丹格拉尔夫人的脸色同时变得僵硬无比。',
      next: 'c4_08'
    },
    c4_08: {
      id: 'c4_08',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      text: '（强作镇定地晃动高脚杯）伯爵阁下，您买下这栋老宅真是雅兴。不过我身为国王首席检察官，素来只看律法与实证，从不相信什么园丁编造的荒诞传闻。',
      next: 'c4_minigame_lie'
    },
    c4_minigame_lie: {
      id: 'c4_minigame_lie',
      type: 'minigame',
      config: {
        kind: 'spot_contradiction',
        title: '欧特伊花园 · 点词破谎',
        speaker: '热拉尔·德·维尔福',
        character: 'villefort',
        hint: '仔细阅读维尔福的辩解——若他从未踏足这座庄园，有一句话绝对会让他彻底露馅！',
        segments: [
          { id: 's1', text: '我平生从未踏足过欧特伊老宅，', wrongReason: '这是他竭力否认的前提，破绽藏在后半句的自相矛盾里！' },
          { id: 's2', text: '更不相信什么园丁的疯话。', wrongReason: '这只是普通的推脱之词，再往下看！' },
          { id: 's3', text: '那棵紧挨着密室暗梯的老树下，怎么可能埋过什么铁匣？', isLie: true },
          { id: 's4', text: '阁下还是换个雅致些的佐酒话题吧。', wrongReason: '这是转移话题的话术，重点看他脱口而出的空间细节！' }
        ],
        successLine: '“检察官大人，您刚说从未踏足过此宅——那您怎么会知道，那棵老树恰好紧挨着密室暗梯呢？”',
        achievementId: 'ach_lie_breaker'
      },
      delta: { truth: 1 },
      next: 'c4_present'
    },
    c4_present: {
      id: 'c4_present',
      type: 'present_evidence',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'cold',
      statement: '“阁下暗示花园土层里挖出过什么旧物？简直无稽之谈，这片院子怎么可能藏着与我有关的往事！”',
      prompt: '打开【密档手札】，出示能瞬间击穿维尔福心理防线的旧案证物',
      hint: '提示：管家贝尔图乔刚刚交给你一件来自欧特伊花园的密证（E06）。',
      expectedClueIds: ['E06', 'E04'],
      wrongFeedback: '维尔福冷笑一声：“阁下拿出的东西与这座花园毫无关系，莫非是在故弄玄虚？”（破绽值 +1）',
      onSuccessDelta: { truth: 1 },
      successNext: 'c4_09',
      failBadEndId: 'bad_broken_mask'
    },
    c4_09: {
      id: 'c4_09',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '噢？那想必是我的园丁看花了眼——他偏说就在这棵老树下、紧挨着密室楼梯的地方，挖出了一只埋藏二十年的铁匣，里面还留着一块绣有贵族纹章的襁褓呢。',
      effect: 'flash',
      sfx: 'present_ok',
      next: 'c4_10'
    },
    c4_10: {
      id: 'c4_10',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      text: '（酒杯猛然一晃，深红酒液洒在袖口，丹格拉尔夫人险些晕厥）这……这绝不可能！晚宴过于闷热，请容我先告退！',
      effect: 'shake',
      next: 'c4_timed_pressure'
    },
    c4_timed_pressure: {
      id: 'c4_timed_pressure',
      type: 'choice',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'neutral',
      prompt: '【限时心理战】维尔福失态欲逃，全场宾客面面相觑。你决定如何落子收尾？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'auteuil_poise',
          label: '优雅微笑致歉：“不过是助兴的怪谈，祝首席检察官大人今晚好梦。”',
          sublabel: '不动声色',
          delta: { truth: 1, iron: 5 },
          next: 'c4_11'
        },
        {
          id: 'auteuil_push',
          label: '当众步步紧逼追问：“检察官大人，您抖得这么厉害，莫非认识当年埋匣子的人？”',
          sublabel: '锋芒紧逼',
          delta: { iron: 10, exposure: 1 },
          next: 'c4_11_warn'
        },
        {
          id: 'auteuil_lady',
          label: '温和搀扶受惊的丹格拉尔夫人，故意低语：“夫人，有些旧事连泥土都盖不住。”',
          sublabel: '离间攻心',
          delta: { truth: 1, iron: 6 },
          next: 'c4_11'
        },
        {
          id: 'auteuil_toast',
          label: '举杯向满堂宾客致意：“敬巴黎的体面，也敬所有终会水落石出的旧案！”',
          sublabel: '优雅宣战',
          delta: { iron: 8 },
          next: 'c4_11'
        }
      ]
    },
    c4_11_warn: {
      id: 'c4_11_warn',
      type: 'dialogue',
      narration: true,
      text: '维尔福在离场前回头深深剜了你一眼，那眼神满是老练检察官的怀疑与警惕——接下来的每一步布局都必须更加滴水不漏。',
      sfx: 'present_fail',
      next: 'c4_11'
    },
    c4_11: {
      id: 'c4_11',
      type: 'dialogue',
      narration: true,
      text: '欧特伊晚宴在诡异的寂静中散场。你回到书房展开整张巴黎舆图——现在，是时候动用斯帕达宝藏的数百万法郎筹码与各方盟友，亲手布下动摇三大权贵势力的天罗地网了！',
      next: 'c4_paris_board'
    },
    c4_paris_board: {
      id: 'c4_paris_board',
      type: 'paris_board',
      scene: 'sc_auteuil_garden',
      title: '巴黎暗局 · 三大势力棋盘',
      subtitle: '你有 4 次暗棋行动机会，自由调配法郎筹码与盟友，动摇莫尔塞夫、丹格拉尔与维尔福防线！',
      turns: 4,
      next: 'c4_end'
    },
    c4_end: {
      id: 'c4_end',
      type: 'chapter_end',
      title: '第 4 章完 · 暗流初涌',
      epigraph: '“当旧案开始敲门，最先失态的永远是装作问心无愧的人。”',
      nextChapterId: 'ch5'
    }
  }
};
