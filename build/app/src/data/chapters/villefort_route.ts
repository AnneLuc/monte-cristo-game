import { ChapterData } from '../../types/game';

export const vil_ch1: ChapterData = {
  id: 'vil_ch1',
  routeId: 'villefort',
  order: 1,
  roman: 'V · I',
  title: '维尔福 · 第一幕：马赛审讯室的火漆',
  datePlace: '1815 年 2 月 28 日深夜 · 马赛代理检察官署',
  locationLabel: '马赛 · 代理检察官署审讯室',
  summary: '【罗生门镜像】本以为只是一桩寻常的匿名举报案，直到你拆开厄尔巴岛来信，看见收件人竟写着自己亲生父亲的名字。',
  defaultScene: 'sc_villefort_office',
  defaultIdentity: 'villefort',
  startNodeId: 'v1_01',
  nodes: {
    v1_01: {
      id: 'v1_01',
      type: 'dialogue',
      scene: 'sc_villefort_office',
      narration: true,
      text: '1815 年 2 月 28 日夜。你刚离开自己的订婚晚宴，便被一封匿名举报信叫回马赛检察官署。壁炉里的橡木劈啪作响，宪兵押进来一个目光清澈的十九岁大副。',
      next: 'v1_02'
    },
    v1_02: {
      id: 'v1_02',
      type: 'dialogue',
      speaker: '爱德蒙·唐泰斯',
      character: 'dantes',
      mood: 'warm',
      secondaryCharacter: 'villefort',
      secondaryMood: 'neutral',
      text: '“检察官大人，我真的是清白的！老船长临终前托我在厄尔巴岛转交一封信，元帅又交给我一封带去巴黎的回信。信还在我衣袋里，您看过就能还我清白！”',
      next: 'v1_03'
    },
    v1_03: {
      id: 'v1_03',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'neutral',
      text: '（多坦率、多无害的年轻人。那封匿名信显然出自嫉妒者之手，放他回去还能博个公正廉明的美名……让我先看一眼收件人地址吧。）',
      next: 'v1_04'
    },
    v1_04: {
      id: 'v1_04',
      type: 'prop',
      scene: 'sc_villefort_office',
      prop: {
        id: 'prop_v01_noirtier',
        kind: 'letter',
        title: '厄尔巴岛绝密手书',
        subtitle: '收件人地址令你瞬间如坠冰窟',
        dateLabel: '1815 年 2 月 · 厄尔巴岛',
        sealLabel: '赫龙街 13 号',
        body: [
          '致巴黎赫龙街十三号 · 诺瓦蒂埃先生亲启：',
          '潮汐将变，南风已在二月末起势。请联络巴黎旧部静候春雷，马赛港内线已备妥。',
          '——阅后即焚，切勿落入波旁王室鹰犬之手。'
        ],
        redStamp: '收件人：亲父诺瓦蒂埃'
      },
      grantClue: 'V01',
      delta: { truth: 1 },
      next: 'v1_05'
    },
    v1_05: {
      id: 'v1_05',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      effect: 'heartbeat',
      sfx: 'thunder',
      text: '你的血液在瞬间凝固！收件人“诺瓦蒂埃”正是你那位顽固的波拿巴派亲生父亲！你刚靠效忠波旁王室攀上侯爵之女的婚事，若这封信公之于众，你的青云仕途今夜便会灰飞烟灭！',
      next: 'v1_06'
    },
    v1_06: {
      id: 'v1_06',
      type: 'choice',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      prompt: '唐泰斯还不知信上姓名意味着什么，他只看过信封一眼。壁炉火光舔舐着你手中的信纸——此刻，你作何决断？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'v1_opt_burn',
          label: '立刻将信投入壁炉烧成灰烬，亲笔签署密令将唐泰斯秘密送往伊夫堡永不复审',
          delta: { iron: 16 },
          setFlag: 'vil_ruthless_1815',
          next: 'v1_07a'
        },
        {
          id: 'v1_opt_hesitate',
          label: '颤抖着烧毁信件，心底虽生愧疚，仍因畏惧断送前程而下令暂时秘密羁押',
          delta: { iron: 8, mercy: 8 },
          next: 'v1_07b'
        },
        {
          id: 'v1_opt_ambition',
          label: '烧信灭口之余连夜驰马进京面见路易十八，借“截获逆谋”反手邀功升迁',
          delta: { iron: 14, truth: 1 },
          next: 'v1_07a'
        }
      ]
    },
    v1_07a: {
      id: 'v1_07a',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'cold',
      text: '火舌吞没了“诺瓦蒂埃”四个字。你整理好领结，恢复了冷静威严的神色：“带下去，送往伊夫堡绝密囚室。”——只需牺牲一个无足轻重的水手，通往巴黎最高检察官宝座的阶梯便彻底畅通。',
      next: 'v1_end'
    },
    v1_07b: {
      id: 'v1_07b',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'sorrow',
      text: '你听着唐泰斯在门外绝望的呼喊，闭眼按住太阳穴：“只等风头过去……过几年我就想法子放他出来。”可你很快便在加官进爵的浪潮里，将 34 号囚室忘得一干二净。',
      next: 'v1_end'
    },
    v1_end: {
      id: 'v1_end',
      type: 'chapter_end',
      title: '第一幕 · 马赛审讯室的火漆 完',
      epigraph: '“你以为烧掉的是一张纸，却亲手点燃了二十三年后的雷火。”',
      nextChapterId: 'vil_ch2'
    }
  }
};

export const vil_ch2: ChapterData = {
  id: 'vil_ch2',
  routeId: 'villefort',
  order: 2,
  roman: 'V · II',
  title: '维尔福 · 第二幕：欧特伊的暗夜铁匣与新客',
  datePlace: '1838 年春 · 巴黎郊外欧特伊花园',
  locationLabel: '巴黎郊外 · 欧特伊老宅花园',
  summary: '二十三年后，你已高居巴黎首席检察官之位。偏偏一位神秘东方伯爵买下了你最想遗忘的欧特伊老宅，并邀你赴宴！',
  defaultScene: 'sc_auteuil_garden',
  defaultIdentity: 'villefort',
  startNodeId: 'v2_01',
  nodes: {
    v2_01: {
      id: 'v2_01',
      type: 'dialogue',
      scene: 'sc_auteuil_garden',
      narration: true,
      text: '1838 年春夜，巴黎郊外欧特伊老宅灯火辉煌。马车刚驶过铁门，你的手指便无意识攥紧了礼服袖口——二十多年前的一个暴雨夜，你曾在这座花园的栗子树下埋过一只绝不该重见天日的铁匣。',
      next: 'v2_02'
    },
    v2_02: {
      id: 'v2_02',
      type: 'prop',
      scene: 'sc_auteuil_garden',
      prop: {
        id: 'prop_v02_deed',
        kind: 'parchment',
        title: '欧特伊老宅过户密查抄本',
        subtitle: '检察官办公室私下调阅',
        dateLabel: '1838 年 5 月 · 巴黎公证处',
        body: [
          '原业主：圣梅朗侯爵遗留产业（闲置二十余载）。',
          '新买主：基督山伯爵，以高于市价三倍的现金一口买断，且特意要求保留原花园栗子树与红缎卧房陈设，不得改动一草一木。',
          '备注：今晚同席受邀者竟还有当年的旧识——银行家丹格拉尔夫妇。'
        ],
        redStamp: '高度异常'
      },
      grantClue: 'V02',
      delta: { truth: 1 },
      next: 'v2_03'
    },
    v2_03: {
      id: 'v2_03',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'villefort',
      secondaryMood: 'shock',
      text: '宴席正酣，高踞主位的基督山伯爵举起银杯，目光似笑非笑地落在你苍白的脸上：“诸位，听说这栋老宅曾藏着一段惊心动魄的往事——甚至有人亲眼见过，某位体面的绅士在雨夜抱着铁匣走下花园石阶。”',
      effect: 'flash',
      next: 'v2_04'
    },
    v2_04: {
      id: 'v2_04',
      type: 'dialogue',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'shock',
      text: '一旁端着酒壶的科西嘉管家忽然脸色煞白、酒壶险些倾倒。他的眼神直勾勾钉在你身上——你猛然想起，当年雨夜里草丛中似乎曾闪过一道黑影！',
      next: 'v2_05'
    },
    v2_05: {
      id: 'v2_05',
      type: 'minigame',
      scene: 'sc_auteuil_garden',
      config: {
        kind: 'spot_contradiction',
        title: '欧特伊晚宴 · 捕捉伯爵致命暗箭',
        speaker: '基督山伯爵',
        character: 'count',
        hint: '宾客满座，伯爵正用轻描淡写的语气设下语言陷阱！点出暴露他蓄意针对你设局的关键破绽。',
        segments: [
          {
            id: 'vs1',
            text: '“诸位不必紧张，我买下这栋荒宅纯粹是偏爱郊外的清静，”',
            wrongReason: '这是他掩饰真实目的的表面说辞。'
          },
          {
            id: 'vs2',
            text: '“红缎卧房的装潢颇具帝国末年的古雅风味，我很乐意带大家参观。”',
            wrongReason: '带宾客参观红缎卧房固然令你不安，但更露骨的破绽在后半句。'
          },
          {
            id: 'vs3',
            text: '“只是巧合得很，花园栗子树下偏偏新翻过土——检察官大人，您既从未住过这里，怎会一眼就精准望向那棵不起眼的栗子树呢？”',
            isLie: true
          },
          {
            id: 'vs4',
            text: '“来吧，让我们为巴黎的良夜干杯。”',
            wrongReason: '这只是收尾的举杯客套，真正的心理绝杀在上一句。'
          }
        ],
        successLine: '（好狠的布局！他重金买下旧宅、请来丹格拉尔夫妇、又雇来当年目击者做管家，就是为了在众目睽睽下逼我露出破绽！）',
        achievementId: 'ach_vil_unmasked'
      },
      delta: { truth: 1, iron: 8 },
      next: 'v2_06'
    },
    v2_06: {
      id: 'v2_06',
      type: 'choice',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      prompt: '满座宾客的视线都聚在你脸上，丹格拉尔夫人已面露惊惶。作为首席检察官，你要如何稳住这场险象环生的晚宴？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'v2_opt_ice',
          label: '冷笑反击：“伯爵阁下喜欢搜集乡野怪谈，本官倒要提醒一句——若有人无端造谣，法国律法绝不姑息。”',
          delta: { iron: 12 },
          setFlag: 'vil_threatened_count',
          next: 'v2_07'
        },
        {
          id: 'v2_opt_probe',
          label: '不动声色举杯回敬，私下暗记下管家贝尔图乔的面容，决定回署后彻查伯爵底细',
          delta: { iron: 6, truth: 1 },
          setFlag: 'vil_investigated_count',
          next: 'v2_07'
        },
        {
          id: 'v2_opt_unease',
          label: '借口公署有急务提前告退，心中第一次涌起对女儿瓦朗蒂娜安危的隐忧',
          delta: { mercy: 12 },
          next: 'v2_07'
        }
      ]
    },
    v2_07: {
      id: 'v2_07',
      type: 'choice',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'tense',
      secondaryCharacter: 'villefort',
      secondaryMood: 'cold',
      prompt: '散席后你在走廊截住了面色异样的科西嘉管家贝尔图乔。趁着夜色无人，你要趁机盘问哪些关键细节？',
      isMultiInquiry: true,
      options: [
        {
          id: 'v2_q_tree',
          label: '“方才伯爵提到栗子树下新翻的土，你为何失手险些摔碎酒壶？”',
          visitedFlag: 'v2_asked_tree',
          delta: { iron: 6, truth: 1 },
          next: 'v2_rep_tree'
        },
        {
          id: 'v2_q_master',
          label: '“你的主人基督山伯爵究竟是什么来历？他来巴黎前去过马赛吗？”',
          visitedFlag: 'v2_asked_master',
          delta: { truth: 1 },
          next: 'v2_rep_master'
        },
        {
          id: 'v2_q_child',
          label: '“二十年前那夜若真有铁匣……里面的东西后来去了何处？”',
          visitedFlag: 'v2_asked_child',
          delta: { mercy: 6, truth: 1 },
          next: 'v2_rep_child'
        },
        {
          id: 'v2_q_leave',
          label: '不再打草惊蛇，登上马车火速返回巴黎检察官署',
          requireAnyFlag: ['v2_asked_tree', 'v2_asked_master', 'v2_asked_child'],
          isExitOption: true,
          next: 'v2_08'
        }
      ]
    },
    v2_rep_tree: {
      id: 'v2_rep_tree',
      type: 'dialogue',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'cold',
      secondaryCharacter: 'villefort',
      secondaryMood: 'tense',
      text: '贝尔图乔垂下眼帘，语气恭敬却暗藏锋芒：“大人多虑了，小人只是想起当年在这座园子里见过一个以为自己活埋了秘密的人——谁料命运比泥土更浅呢。”',
      next: 'v2_07'
    },
    v2_rep_master: {
      id: 'v2_rep_master',
      type: 'dialogue',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'neutral',
      text: '“老爷足迹遍布地中海与罗马。至于马赛……老爷从不提起那座港口，可书房里偏偏挂着一张 1815 年的旧海图。”',
      next: 'v2_07'
    },
    v2_rep_child: {
      id: 'v2_rep_child',
      type: 'dialogue',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'shock',
      text: '老管家嘴角浮起一丝苍凉的弧度：“铁匣里原本不该装活人，大人。如今那孩子已经长成大人，而且——很快就会站在全巴黎最明亮的灯光下。”',
      next: 'v2_07'
    },
    v2_08: {
      id: 'v2_08',
      type: 'dialogue',
      narration: true,
      text: '返程马车碾过巴黎寂静的石板路。你第一次清楚地意识到：那个叫基督山伯爵的东方人，绝不是寻常豪客——他手里攥着一把足以剖开你半生体面的手术刀。',
      next: 'v2_end'
    },
    v2_end: {
      id: 'v2_end',
      type: 'chapter_end',
      title: '第二幕 · 欧特伊的暗夜铁匣与新客 完',
      epigraph: '“当猎手坐上宴席主位，真正的审判便已在暗处开庭。”',
      nextChapterId: 'vil_ch3'
    }
  }
};

export const vil_ch3: ChapterData = {
  id: 'vil_ch3',
  routeId: 'villefort',
  order: 3,
  roman: 'V · III',
  title: '维尔福 · 第三幕：宅邸暗潮与卡瓦尔坎蒂案',
  datePlace: '1838 年夏 · 巴黎圣奥诺雷街维尔福公馆',
  locationLabel: '巴黎 · 圣奥诺雷街维尔福公馆',
  summary: '外患未平，内忧骤起。老父诺瓦蒂埃突然改立遗嘱，女儿瓦朗蒂娜深陷遗产风波，而司法卷宗里又冒出一个令你心惊的名字。',
  defaultScene: 'sc_villefort_mansion',
  defaultIdentity: 'villefort',
  startNodeId: 'v3_01',
  nodes: {
    v3_01: {
      id: 'v3_01',
      type: 'dialogue',
      scene: 'sc_villefort_mansion',
      speaker: '瓦朗蒂娜',
      character: 'valentine',
      mood: 'sorrow',
      text: '女儿瓦朗蒂娜脸色苍白地站在书房门口，轻声唤你：“父亲……祖父诺瓦蒂埃把全部遗产都改赠给孤儿院了，只为帮我推掉您安排的贵族联姻。而且这几天家里气氛好冷，我总觉得有人在盯着我……”',
      next: 'v3_02'
    },
    v3_02: {
      id: 'v3_02',
      type: 'prop',
      scene: 'sc_villefort_mansion',
      prop: {
        id: 'prop_v03_will',
        kind: 'ledger',
        title: '维尔福府邸遗产公证与异常备忘',
        subtitle: '家庭医生阿夫里尼的密函摘要',
        dateLabel: '1838 年 9 月 · 巴黎',
        body: [
          '1. 圣梅朗侯爵夫妇遗产原定由瓦朗蒂娜小姐继承，近日府内接连出现离奇急症与饮水异味，恐与巨额继承权之争有关。',
          '2. 邻居花园常有一位自称“布索尼神父”的陌生人暗中照料瓦朗蒂娜。',
          '3. 检察院同时移交新案：自称“安德烈·卡瓦尔坎蒂”的逃犯贝尼代托被捕，扬言要在公开法庭爆出惊天身世！'
        ],
        redStamp: '内外夹击'
      },
      grantClue: 'V03',
      delta: { truth: 1 },
      next: 'v3_03'
    },
    v3_03: {
      id: 'v3_03',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      text: '你的太阳穴突突直跳！外面是虎视眈眈的基督山伯爵与逃犯贝尼代托，里面是岌岌可危的瓦朗蒂娜与深宅暗流。你摊开所有密卷，强迫自己用首席检察官的头脑把四方危局理清！',
      next: 'v3_04'
    },
    v3_04: {
      id: 'v3_04',
      type: 'minigame',
      scene: 'sc_villefort_mansion',
      config: {
        kind: 'clue_board',
        title: '首席检察官 · 危局暗档梳理板',
        subtitle: '将四名与你命运交织的关键人物，与其正在逼近你的真实威胁连线',
        pairs: [
          {
            leftId: 'vil_p_count',
            leftLabel: '基督山伯爵',
            avatarId: 'count',
            leftMeta: '欧特伊新房主',
            rightId: 'vil_r_count',
            rightLabel: '重金买下旧宅并在晚宴试探，似与 1815 马赛旧案有关'
          },
          {
            leftId: 'vil_p_bertuccio',
            leftLabel: '贝尔图乔',
            avatarId: 'bertuccio',
            leftMeta: '伯爵府科西嘉管家',
            rightId: 'vil_r_bertuccio',
            rightLabel: '欧特伊雨夜的暗处目击者，当年救活了铁匣中的弃婴'
          },
          {
            leftId: 'vil_p_benedetto',
            leftLabel: '贝尼代托',
            avatarId: 'benedetto',
            leftMeta: '在押重犯“安德烈”',
            rightId: 'vil_r_benedetto',
            rightLabel: '手握襁褓纹章残片，企图在公开重罪法庭指认生父'
          },
          {
            leftId: 'vil_p_valentine',
            leftLabel: '瓦朗蒂娜',
            avatarId: 'valentine',
            leftMeta: '纯善无辜的亲生女儿',
            rightId: 'vil_r_valentine',
            rightLabel: '身处家宅遗产暗潮风暴眼，正被神秘神父暗中守护'
          }
        ]
      },
      delta: { truth: 1 },
      next: 'v3_04_present'
    },
    v3_04_present: {
      id: 'v3_04_present',
      type: 'present_evidence',
      scene: 'sc_villefort_mansion',
      locationLabel: '巴黎 · 圣奥诺雷街维尔福公馆',
      speaker: '瓦朗蒂娜',
      character: 'valentine',
      mood: 'sorrow',
      secondaryCharacter: 'villefort',
      secondaryMood: 'tense',
      statement: '“父亲，管家和佣人都说家里只是季节时疫，可为何每次风波都恰好发生在我即将继承遗产之时？”',
      prompt: '翻开检方密卷，出示直指宅邸遗产暗潮与神秘人暗中守护的核心凭据！',
      hint: '找出一份记录圣梅朗遗产变更与家庭医生异常备忘的府邸公证卷宗。',
      expectedClueIds: ['V03'],
      wrongFeedback: '这份卷宗涉及的是外部旧案，无法直接锁定宅邸内部的遗产暗潮，请重新核对！',
      onSuccessDelta: { mercy: 8, truth: 1 },
      onSuccessFlag: 'vil_pinpointed_house_danger',
      successNext: 'v3_05',
      failBadEndId: 'bad_vil_silent_scandal'
    },
    v3_05: {
      id: 'v3_05',
      type: 'choice',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      prompt: '暗网已经收紧！一边是明日随时可能引爆的司法丑闻，一边是满眼信任望向你的女儿瓦朗蒂娜。今夜你先处理哪一边？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'v3_opt_protect_val',
          label: '先放下官场体面：立刻彻查府内饮食隐患，并暗中托付诺瓦蒂埃与可靠医师全力护住瓦朗蒂娜',
          delta: { mercy: 18, truth: 1 },
          setFlag: 'vil_protected_valentine',
          next: 'v3_06a'
        },
        {
          id: 'v3_opt_suppress',
          label: '官声大过天：先下令封锁阿夫里尼医生的口风，绝不许任何“家丑”泄出维尔福府大门',
          delta: { iron: 16 },
          next: 'v3_06b'
        },
        {
          id: 'v3_opt_passport',
          label: '同时悄悄备好海外匿名护照与瑞士汇票，为万一失控留下一条隐秘退路',
          delta: { iron: 10, mercy: 6 },
          setFlag: 'vil_prepared_escape',
          next: 'v3_06b'
        }
      ]
    },
    v3_06a: {
      id: 'v3_06a',
      type: 'dialogue',
      speaker: '瓦朗蒂娜',
      character: 'valentine',
      mood: 'warm',
      text: '瓦朗蒂娜眼眶微红，轻轻握住你冰凉的手：“父亲……您今天看起来不再像高不可攀的检察官，而像真正的父亲了。”那一刻，你封尘二十三年的心弦微微一震。',
      next: 'v3_end'
    },
    v3_06b: {
      id: 'v3_06b',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'cold',
      text: '你锁紧书房抽屉，冷冷望向窗外浓雾：“只要明天在重罪法庭上压住那个小流氓，维尔福家族的荣光就依然稳如磐石。”',
      next: 'v3_end'
    },
    v3_end: {
      id: 'v3_end',
      type: 'chapter_end',
      title: '第三幕 · 宅邸暗潮与卡瓦尔坎蒂案 完',
      epigraph: '“当风雪同时叩响前门与后院，人终究要选一样最舍不得失去的东西。”',
      nextChapterId: 'vil_ch4'
    }
  }
};

export const vil_ch4: ChapterData = {
  id: 'vil_ch4',
  routeId: 'villefort',
  order: 4,
  roman: 'V · IV',
  title: '维尔福 · 第四幕：重罪法庭与法袍抉择',
  datePlace: '1838 年秋 · 巴黎重罪法庭前夜与开庭日',
  locationLabel: '巴黎 · 司法宫重罪法庭',
  summary: '被告贝尼代托的审前密录送抵案头，欧特伊与 1815 年的双重旧案即将同时引爆。黎明之前，你要如何脱下或守住这身法袍？',
  defaultScene: 'sc_paris_chamber',
  defaultIdentity: 'villefort',
  startNodeId: 'v4_01',
  nodes: {
    v4_01: {
      id: 'v4_01',
      type: 'prop',
      scene: 'sc_paris_chamber',
      prop: {
        id: 'prop_v04_dossier',
        kind: 'letter',
        title: '重罪法庭开庭前绝密急报',
        subtitle: '书记官凌晨三点密呈',
        dateLabel: '1838 年 9 月 · 巴黎司法宫',
        sealLabel: '十万火急',
        body: [
          '检察官大人：在押被告贝尼代托声称已有一位“神秘东方资助人”替他备齐全部证物。',
          '其宣称将于今日上午十点公开庭审中，当着全巴黎记者与贵族旁听席，出示欧特伊花园带纹章襁褓残片，并直接点名首席检察官为其生父！',
          '此外，不知何人今晨将一份 1815 年伊夫堡狱簿抄件悄悄塞进了您的公文包。'
        ],
        redStamp: '天亮即开庭'
      },
      grantClue: 'V04',
      delta: { truth: 1 },
      next: 'v4_02'
    },
    v4_02: {
      id: 'v4_02',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      effect: 'shake',
      sfx: 'thunder',
      text: '1815 年伊夫堡狱簿……那行你亲笔写下的“永不复审”朱批！电光石火间，一切拼图轰然贯通——基督山伯爵，就是当年那个被你关进死牢的十九岁大副爱德蒙·唐泰斯！',
      next: 'v4_03'
    },
    v4_03: {
      id: 'v4_03',
      type: 'dialogue',
      speaker: '贝尼代托',
      character: 'benedetto',
      mood: 'triumph',
      text: '脑海里仿佛已经响起被告席上那张桀骜不驯的脸孔的冷笑：“高高在上的首席检察官大人，明天上午十点，全巴黎都会听见欧特伊花园的真相！”',
      next: 'v4_04'
    },
    v4_04: {
      id: 'v4_04',
      type: 'choice',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      prompt: '距离上午十点开庭只剩最后三小时。红黑法袍就挂在衣架上，这是你二十三年来最后一次握住自己命运的方向盘：',
      timedSeconds: 28,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'v4_opt_confess',
          label: '亲手摘下法袍：连夜写下完整自白书坦承 1815 与欧特伊旧罪，先护送瓦朗蒂娜安全离开巴黎，天亮后主动向最高法院自首',
          delta: { mercy: 18, truth: 1 },
          setFlag: 'vil_chose_confess',
          next: 'v4_05a'
        },
        {
          id: 'v4_opt_court',
          label: '披上红黑法袍硬闯法庭：绝不向一个逃犯和旧日幽灵低头，我要用二十三年的司法威严当庭压死所有指控！',
          delta: { iron: 18 },
          setFlag: 'vil_chose_court',
          next: 'v4_05b'
        },
        {
          id: 'v4_opt_escape',
          label: '趁晨雾未散秘密出逃：取出海外汇票与匿名护照，赶在钟声敲响前悄然离开巴黎，隐姓埋名苟全余生',
          delta: { iron: 10, mercy: 4 },
          setFlag: 'vil_chose_escape',
          next: 'v4_05c'
        }
      ]
    },
    v4_05a: {
      id: 'v4_05a',
      type: 'dialogue',
      scene: 'sc_villefort_mansion',
      locationLabel: '黎明前 · 维尔福公馆书房',
      speaker: '瓦朗蒂娜',
      character: 'valentine',
      mood: 'warm',
      secondaryCharacter: 'villefort',
      secondaryMood: 'warm',
      effect: 'gold-flash',
      sfx: 'chord',
      text: '晨曦微露，你彻夜写完人生第一份毫无粉饰的自白书。门廊外，即将随祖父诺瓦蒂埃与马克西米利安离开巴黎的瓦朗蒂娜突然回头，含泪紧紧抱住了你：“父亲……这一次，谢谢您护住了我。”',
      next: 'v4_05a_2'
    },
    v4_05a_2: {
      id: 'v4_05a_2',
      type: 'dialogue',
      scene: 'sc_villefort_mansion',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'warm',
      text: '（轻轻抚过女儿发顶，目送马车消失在晨雾中，随后亲手摘下红黑法袍叠在案头）二十三年来，我第一次不再害怕天亮。走吧——去最高法院，把欠下的公道亲手还清。',
      next: 'v4_end'
    },
    v4_05b: {
      id: 'v4_05b',
      type: 'dialogue',
      scene: 'sc_paris_chamber',
      locationLabel: '上午十点 · 巴黎重罪法庭',
      speaker: '贝尼代托',
      character: 'benedetto',
      mood: 'triumph',
      secondaryCharacter: 'villefort',
      secondaryMood: 'shock',
      effect: 'shake',
      sfx: 'thunder',
      text: '十点整，重罪法庭鸦雀无声。被告席上的贝尼代托高举欧特伊襁褓残片，笑声刺穿了整个穹顶：“诸位法官！二十多年前在欧特伊树下掩埋亲生骨肉的，正是站在公诉席上的首席检察官——热拉尔·德·维尔福！”',
      next: 'v4_05b_2'
    },
    v4_05b_2: {
      id: 'v4_05b_2',
      type: 'dialogue',
      scene: 'sc_paris_chamber',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      effect: 'flash',
      text: '（满厅记者与同僚轰然起立，你张了张口，喉咙却仿佛被 1815 年马赛壁炉的灰烬死死堵住）“我……我是为了家族……不，全是真的……”红黑法袍从颤抖的双肩滑落，二十三载威严在惊雷般的议论中碎成齑粉。',
      next: 'v4_end'
    },
    v4_05c: {
      id: 'v4_05c',
      type: 'dialogue',
      scene: 'sc_auteuil_garden',
      locationLabel: '1839 年冬 · 布鲁塞尔雨夜旅馆',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'cold',
      sfx: 'thunder',
      text: '你赶在开庭钟声敲响前乘驿马车逃出了巴黎。半年后，比利时阴冷的雨夜里，化名独居的你忽然在噩梦中浑身冷汗惊醒——窗外泥泞庭院里，竟隐约传来园丁铁锹翻土的沙沙声！',
      next: 'v4_05c_2'
    },
    v4_05c_2: {
      id: 'v4_05c_2',
      type: 'dialogue',
      scene: 'sc_auteuil_garden',
      narration: true,
      text: '你颤抖着拉紧窗帘，镜中映出一张陌生而苍老的脸。你成功躲过了巴黎重罪法庭的聚光灯，却亲手把自己流放进了永无黎明的欧特伊雨夜。',
      next: 'v4_end'
    },
    v4_end: {
      id: 'v4_end',
      type: 'chapter_end',
      title: '维尔福篇 · 全剧终',
      epigraph: '“律法可以遮蔽他人的眼睛，却永远无法替自己签署赦免令。”',
      resolveFinalEnding: true
    }
  }
};
