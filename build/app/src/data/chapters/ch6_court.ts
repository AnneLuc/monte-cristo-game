import { ChapterData } from '../../types/game';

export const ch6_court: ChapterData = {
  id: 'ch6',
  order: 6,
  roman: 'ACT VI',
  title: '第 6 章 · 虚假电报与重罪法庭',
  datePlace: 'PARIS · 1838 AUTUMN',
  summary: '一封改写的电报引爆金融雪崩，一场重罪庭审撕下首席检察官的最后假面；而暗影之中，恩人之子的挚爱瓦朗蒂娜正命悬一线。',
  defaultScene: 'sc_paris_chamber',
  defaultIdentity: 'count',
  startNodeId: 'c6_01',
  nodes: {
    c6_01: {
      id: 'c6_01',
      type: 'dialogue',
      scene: 'sc_paris_chamber',
      narration: true,
      text: '莫尔塞夫倒下后，第二与第三枚棋子同步收网。昔日嫉妒你升船长的丹格拉尔，如今是唯利是图的巴黎银行家男爵——此前你早已携罗马大银行担保的“无限制信用证”在他行里开户，贪图大主顾的他满口签下随时兑现巨款的协议，全然不知陷阱已经合拢。',
      sfx: 'chord',
      next: 'c6_01_banter'
    },
    c6_01_banter: {
      id: 'c6_01_banter',
      type: 'dialogue',
      speaker: '丹格拉尔男爵',
      character: 'danglars',
      mood: 'triumph',
      text: '（在银行沙龙里志得意满）伯爵阁下，在这个时代，荣誉和感情都是虚的，唯有金融和债券才是真金白银！我押上了半数家产重仓西班牙公债，只要风声一动，我就能翻倍赚进百万！',
      next: 'c6_choice_danglars_trap'
    },
    c6_choice_danglars_trap: {
      id: 'c6_choice_danglars_trap',
      type: 'choice',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      prompt: '【套话布局】丹格拉尔亲口暴露了他的命门——高杠杆西班牙公债。你不动声色地顺势引导：',
      options: [
        {
          id: 'trap_telegraph',
          label: '“既然男爵如此信赖光学信号塔的快讯，那今晚一定要盯紧西班牙边境电报。”',
          sublabel: '暗下引线',
          delta: { truth: 1, iron: 5 },
          next: 'c6_prop_telegraph'
        },
        {
          id: 'trap_credit',
          label: '“顺便提醒，贵行替我担保的无限额信用证，下周我可能会支取一笔巨款。”',
          sublabel: '明牌施压',
          delta: { iron: 8 },
          next: 'c6_prop_telegraph'
        },
        {
          id: 'trap_flatter',
          label: '“男爵眼光独到，若是我有西班牙内幕消息，定然第一个助您顺风扬帆。”',
          sublabel: '顺势捧杀',
          delta: { truth: 1, mercy: 3 },
          next: 'c6_prop_telegraph'
        }
      ]
    },
    c6_prop_telegraph: {
      id: 'c6_prop_telegraph',
      type: 'minigame',
      config: {
        kind: 'telegraph_puzzle',
        title: '蒙勒里山顶信号塔 · 篡改急报',
        subtitle: '亲手拨动三组光学信号塔臂杆至指定密电角度，向巴黎交易所发出“西班牙政变”假急报！',
        targetCode: [1, 2, 3],
        codeHints: ['上斜 (45°)', '竖直 (90°)', '下斜 (135°)'],
        achievementId: 'ach_telegraph_master'
      },
      grantClue: 'E08',
      delta: { truth: 1, francs: -100000 },
      next: 'c6_02'
    },
    c6_02: {
      id: 'c6_02',
      type: 'dialogue',
      speaker: '丹格拉尔男爵',
      character: 'danglars',
      mood: 'shock',
      text: '（在交易所大厅面无人色）什么？！昨天我刚听信急报亏本抛空百万法郎西班牙公债，今天辟谣说边境根本风平浪静？！是谁在背后暗算我的银行！',
      effect: 'shake',
      next: 'c6_03'
    },
    c6_03: {
      id: 'c6_03',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '（优雅步入丹格拉尔银行柜台，轻轻敲响桌面）男爵大人，听说贵行周转吃紧？真不巧，今日我恰好要按约兑付五百万法郎现款。',
      grantClue: 'E09',
      sfx: 'clue',
      next: 'c6_present_bank'
    },
    c6_present_bank: {
      id: 'c6_present_bank',
      type: 'present_evidence',
      speaker: '丹格拉尔男爵',
      character: 'danglars',
      mood: 'tense',
      statement: '“五百万法郎现金？！伯爵阁下，即便您腰缠万贯，凭什么要求我今天立刻无条件全额兑付？”',
      prompt: '打开【密档手札】，出示金融铁证彻底抽干丹格拉尔银行的虚假体面！',
      hint: '提示：出示【无限制信用证】(E09) 或【虚假西班牙电报】(E08)。',
      expectedClueIds: ['E09', 'E08'],
      wrongFeedback: '丹格拉尔强撑笑容：“这可不是银行兑付凭证，阁下莫非拿错了文件？”（破绽值 +1）',
      onSuccessDelta: { truth: 1 },
      successNext: 'c6_04',
      failBadEndId: 'bad_broken_mask'
    },
    c6_04: {
      id: 'c6_04',
      type: 'dialogue',
      narration: true,
      text: '【无限制信用证】拍在柜台之上！连环亏损叠加巨额挤兑，丹格拉尔的金融帝国瞬间崩塌。他不愿面对破产清算，竟连夜卷走仅剩的慈善公款仓皇逃往意大利——却不知罗马郊外早有另一张网在静候着他。',
      effect: 'gold-flash',
      sfx: 'present_ok',
      next: 'c6_05'
    },
    c6_05: {
      id: 'c6_05',
      type: 'dialogue',
      narration: true,
      text: '同一周，另一场风暴在巴黎重罪法庭引爆。此前你暗中资助当年被贝尔图乔在欧特伊花园救活的弃婴贝尼代托，令他化名意大利贵公子“安德烈”步入巴黎名利场，甚至险些与丹格拉尔之女订婚。',
      next: 'c6_05b'
    },
    c6_05b: {
      id: 'c6_05b',
      type: 'dialogue',
      narration: true,
      text: '谁料贝尼代托旧案败露被捕，阴差阳错正好移交到国王首席检察官维尔福手里亲自公审！铁面无私站在公诉席上的维尔福做梦也想不到，被告席上那个冷笑的青年，正是二十多年前自己在欧特伊树下亲手掩埋的亲生骨肉。',
      next: 'c6_06'
    },
    c6_06: {
      id: 'c6_06',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'cold',
      text: '被告，休要在庄严法庭上信口雌黄！你不过是个来历不明的亡命徒，竟敢污蔑本官与你的身世有关，证据何在？！',
      next: 'c6_present_court'
    },
    c6_present_court: {
      id: 'c6_present_court',
      type: 'present_evidence',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      statement: '“法官大人，请制止这个疯子！我一生清白公正，从未在欧特伊埋藏过什么秘密，也从未滥用职权！”',
      prompt: '在幕后递交决定性证物，让贝尼代托当庭撕下维尔福的假面！',
      hint: '提示：出示【欧特伊花园铁匣残片】(E06) 或【1815 年伊夫堡狱簿】(E04)。',
      expectedClueIds: ['E06', 'E04'],
      wrongFeedback: '旁听席窃窃私语，维尔福趁机厉声斥责：“毫无关联的伪证！”（破绽值 +1）',
      onSuccessDelta: { truth: 1 },
      successNext: 'c6_07',
      failBadEndId: 'bad_broken_mask'
    },
    c6_07: {
      id: 'c6_07',
      type: 'dialogue',
      speaker: '贝尼代托',
      character: 'benedetto',
      mood: 'triumph',
      text: '（高举铁匣残片，冷笑着指向公诉席）诸位听清楚了！二十多年前在欧特伊花园亲手埋葬亲生骨肉、如今却高坐法堂宣读正义的人——正是坐在那里的首席检察官，热拉尔·德·维尔福！',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c6_08'
    },
    c6_08: {
      id: 'c6_08',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      text: '（法庭哗然声如潮水涌来，维尔福死死抓住桌沿，面如死灰）是……是真的……一切都是真的……我的法袍，我的名声……全毁了……',
      effect: 'flash',
      next: 'c6_09'
    },
    c6_09: {
      id: 'c6_09',
      type: 'dialogue',
      scene: 'sc_mercedes_night',
      narration: true,
      text: '法庭散场，维尔福彻底失魂落魄。然而就在同一夜，昔日老恩人莫雷尔之子——如今的年轻骑兵军官马克西米利安神色慌张地闯进你的书房！原来他瞒着两家过往，深爱着维尔福善良清白的女儿瓦朗蒂娜。',
      next: 'c6_09b'
    },
    c6_09b: {
      id: 'c6_09b',
      type: 'dialogue',
      scene: 'sc_mercedes_night',
      narration: true,
      text: '更意想不到的是，维尔福瘫痪在床的老父亲诺瓦蒂埃（正是 1815 年那封厄尔巴岛密信的收件人！）立遗嘱将巨额家产尽数留给挚爱孙女瓦朗蒂娜，由此引发府内贪婪之人的暗中觊觎——近来瓦朗蒂娜茶水中屡现异常药渍，今夜已突发急病、危在旦夕！',
      grantClue: 'E10',
      sfx: 'clue',
      next: 'c6_switch_busoni'
    },
    c6_switch_busoni: {
      id: 'c6_switch_busoni',
      type: 'identity_switch',
      identity: 'busoni',
      scene: 'sc_mercedes_night',
      subtitle: '暗夜再披黑袍 · 布索尼神父',
      quote: '“清算旧罪固然痛快，可若连清白之人也葬身暗潮，我与昔日的构陷者又有何异？”',
      next: 'c6_choice_valentine'
    },
    c6_choice_valentine: {
      id: 'c6_choice_valentine',
      type: 'choice',
      speaker: '瓦朗蒂娜',
      character: 'valentine',
      mood: 'sorrow',
      prompt: '【关键道德试炼】你查明【诺瓦蒂埃遗嘱与异常药渍】的隐患，站在维尔福家紧闭的窗前。一面是仇人的姓氏，一面是恩人之子的毕生挚爱。你决定——',
      timedSeconds: 26,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'val_save',
          label: '以布索尼神父身份潜入施救，用假死之计护她安全脱险、留给马克西米利安希望',
          sublabel: '暗夜施救',
          delta: { mercy: 25, truth: 1 },
          setFlag: 'saved_valentine',
          next: 'c6_10_save'
        },
        {
          id: 'val_noirtier',
          label: '先向瘫痪在床的祖父诺瓦蒂埃说明实情，联手替瓦朗蒂娜调换安全药剂并转移',
          sublabel: '携手解局',
          delta: { mercy: 25, truth: 2 },
          setFlag: 'saved_valentine',
          next: 'c6_10_save'
        },
        {
          id: 'val_ignore',
          label: '转身离去：维尔福家的悲剧由他自己种下，我无意插手其中的因果',
          sublabel: '冷眼置身事外',
          setFlag: 'ignored_valentine',
          delta: { iron: 25 },
          next: 'c6_10_ignore'
        }
      ]
    },
    c6_10_save: {
      id: 'c6_10_save',
      type: 'dialogue',
      speaker: '布索尼神父',
      character: 'busoni',
      mood: 'warm',
      text: '（轻轻合上窗扉，将服下解药后安稳沉睡的瓦朗蒂娜托付给可信照料者）别怕，孩子。十月五日那天，我会在基督山岛把你完好无损地交回马克西米利安手中。',
      effect: 'gold-flash',
      next: 'c6_end'
    },
    c6_10_ignore: {
      id: 'c6_10_ignore',
      type: 'dialogue',
      narration: true,
      text: '你拉紧风衣消失在巴黎秋雨中。身后传来马克西米利安撕心裂肺的呼喊，你没有回头，只是心中某处仿佛彻底结成了寒冰。',
      next: 'c6_end'
    },
    c6_end: {
      id: 'c6_end',
      type: 'chapter_end',
      title: '第 6 章完 · 假面崩塌',
      epigraph: '“风暴席卷一切高墙，唯独考验着执棋者是否仍保留一颗人心。”',
      nextChapterId: 'ch7'
    }
  }
};
