import { ChapterData } from '../../types/game';

export const mer_ch1: ChapterData = {
  id: 'mer_ch1',
  routeId: 'mercedes',
  order: 1,
  roman: 'M · I',
  title: '梅塞苔丝 · 第一幕：加泰罗尼亚的海风',
  datePlace: '1815 年 2 月 — 1816 年秋 · 马赛加泰罗尼亚渔村',
  locationLabel: '马赛 · 加泰罗尼亚渔村',
  summary: '订婚钟声骤然中断，你在港务局与海崖间苦等十八个月，却等来一纸冰冷回执与费尔南步步紧逼的求婚。',
  defaultScene: 'sc_catalan_village',
  defaultIdentity: 'mercedes',
  startNodeId: 'm1_01',
  nodes: {
    m1_01: {
      id: 'm1_01',
      type: 'dialogue',
      scene: 'sc_catalan_village',
      narration: true,
      text: '1815 年 2 月 28 日的夕阳曾像融金一般洒在加泰罗尼亚渔村的石阶上。你的指尖还留着订婚花环的柑橘香，下一刻，四名佩刀宪兵便带走了爱德蒙·唐泰斯。',
      next: 'm1_02'
    },
    m1_02: {
      id: 'm1_02',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      text: '“爱德蒙说他很快就会回来……可从那晚之后，马赛港的潮水涨落了五百多次，伊夫堡的方向却连一封信也没有飞出来。”',
      next: 'm1_03'
    },
    m1_03: {
      id: 'm1_03',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'sorrow',
      text: '老船东摘下呢帽，眼角满是疲惫：“梅塞苔丝，我去了检察署七趟。维尔福先生只说此案涉及宫廷机密，连我都见不到卷宗……老唐泰斯上个月也走了。”',
      next: 'm1_04'
    },
    m1_04: {
      id: 'm1_04',
      type: 'prop',
      scene: 'sc_catalan_village',
      prop: {
        id: 'prop_m01_receipt',
        kind: 'letter',
        title: '马赛港务与检察联合回执',
        subtitle: '第 19 次探视申请退回件',
        dateLabel: '1816 年 8 月 19 日 · 马赛',
        sealLabel: '查无此人',
        body: [
          '致加泰罗尼亚村梅塞苔丝小姐：',
          '关于前“法老号”大副爱德蒙·唐泰斯之探视与复审陈情，经核查马赛普通看守所及港务名录，均无该犯在押记录。',
          '有传闻称该员已于转押途中染疾身故。请勿再赴检察署喧哗滋扰，以免自误。'
        ],
        redStamp: '驳回 · 归档'
      },
      grantClue: 'M01',
      delta: { truth: 1 },
      next: 'm1_05'
    },
    m1_05: {
      id: 'm1_05',
      type: 'dialogue',
      speaker: '费尔南',
      character: 'fernand',
      mood: 'tense',
      text: '暮色里，身穿新军官制服的费尔南走上石阶。他的眼神热切得令人发慌：“表妹，十八个月了！全马赛都知道爱德蒙已经死在海岛囚牢里。跟我离开这座伤心渔村吧——我会给你全法国最体面的生活。”',
      next: 'm1_06'
    },
    m1_06: {
      id: 'm1_06',
      type: 'choice',
      speaker: '费尔南',
      character: 'fernand',
      mood: 'tense',
      prompt: '十八个月的音讯全无几乎压垮了你。面对步步紧逼的费尔南，你打算如何追问？',
      isMultiInquiry: true,
      options: [
        {
          id: 'm1_q_letter',
          label: '“订婚那天下午，你在拉雷塞尔酒馆究竟和丹格拉尔说了什么？”',
          visitedFlag: 'm1_asked_tavern',
          delta: { iron: 10, truth: 1 },
          next: 'm1_reply_tavern'
        },
        {
          id: 'm1_q_army',
          label: '“你突然参军又频频收到匿名汇款，费尔南，你究竟瞒着我什么？”',
          visitedFlag: 'm1_asked_army',
          delta: { iron: 8, truth: 1 },
          next: 'm1_reply_army'
        },
        {
          id: 'm1_q_father',
          label: '“老唐泰斯临终前，你可曾替我去看过他一眼？”',
          visitedFlag: 'm1_asked_father',
          delta: { mercy: 8 },
          next: 'm1_reply_father'
        },
        {
          id: 'm1_q_leave',
          label: '收起港务回执，直面这场命运的抉择',
          requireAnyFlag: ['m1_asked_tavern', 'm1_asked_army', 'm1_asked_father'],
          isExitOption: true,
          next: 'm1_07'
        }
      ]
    },
    m1_reply_tavern: {
      id: 'm1_reply_tavern',
      type: 'dialogue',
      speaker: '费尔南',
      character: 'fernand',
      mood: 'shock',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'tense',
      text: '费尔南的指节猛地一紧，随即强装镇定：“酒馆里人多嘴杂，我和丹格拉尔不过喝了两杯廉价红酒！梅塞苔丝，你何必疑神疑鬼？”——可他避开了你的目光。',
      setFlag: 'mer_suspected_fernand_early',
      next: 'm1_06'
    },
    m1_reply_army: {
      id: 'm1_reply_army',
      type: 'dialogue',
      speaker: '费尔南',
      character: 'fernand',
      mood: 'cold',
      text: '“动荡年代，敢豁出性命的士兵自然能升迁。”他挺起胸膛，“跟着一个永远不会回来的幽灵，你只会在海风里枯萎。嫁给我，我保证给你一个遮风挡雨的家。”',
      next: 'm1_06'
    },
    m1_reply_father: {
      id: 'm1_reply_father',
      type: 'dialogue',
      speaker: '费尔南',
      character: 'fernand',
      mood: 'neutral',
      text: '“老人家不肯吃任何人送的面包……莫雷尔先生都劝不动，我一个外人能怎么办？”他声音低了几分，“梅塞苔丝，活着的人总要往前走。”',
      next: 'm1_06'
    },
    m1_07: {
      id: 'm1_07',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      prompt: '海浪拍打着礁石。孤苦无依的你终究在十八个月后步入教堂，但在宣誓前的最后一瞬，你在心里立下了什么誓言？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'm1_vow_keep',
          label: '暗藏港务回执与旧丝帕：“若爱德蒙尚在人间，哪怕相隔二十年，我也要认出他。”',
          delta: { iron: 12, truth: 1 },
          setFlag: 'mer_kept_memento',
          next: 'm1_08'
        },
        {
          id: 'm1_vow_duty',
          label: '闭眼咽下泪水：“既然命运夺走了过去，我便守住未来的家人与体面。”',
          delta: { mercy: 12 },
          next: 'm1_08'
        },
        {
          id: 'm1_vow_watch',
          label: '冷冷注视费尔南的背影：“我会记住今天每一双不敢直视我的眼睛。”',
          delta: { iron: 10, mercy: 4 },
          next: 'm1_08'
        }
      ]
    },
    m1_08: {
      id: 'm1_08',
      type: 'dialogue',
      narration: true,
      text: '二十二年光阴如地中海的季风呼啸而过。渔村少女成了巴黎人人艳羡的莫尔塞夫伯爵夫人，可每当海潮声在梦里响起，你总会惊醒于 1815 年那个未曾结束的黄昏。',
      next: 'm1_end'
    },
    m1_end: {
      id: 'm1_end',
      type: 'chapter_end',
      title: '第一幕 · 加泰罗尼亚的海风 完',
      epigraph: '“时光能将丝绸褪色，却洗不去刻在心底的那个名字。”',
      nextChapterId: 'mer_ch2'
    }
  }
};

export const mer_ch2: ChapterData = {
  id: 'mer_ch2',
  routeId: 'mercedes',
  order: 2,
  roman: 'M · II',
  title: '梅塞苔丝 · 第二幕：巴黎沙龙的“面包与盐”',
  datePlace: '1838 年春 · 巴黎赫尔德街莫尔塞夫公馆',
  locationLabel: '巴黎 · 莫尔塞夫公馆沙龙',
  summary: '儿子阿尔贝从罗马带回一位神秘的东方伯爵。满座宾客皆被其风度折服，唯有你在那双幽深眼眸里听见了二十三年前的潮声。',
  defaultScene: 'sc_auteuil_garden',
  defaultIdentity: 'mercedes',
  startNodeId: 'm2_01',
  nodes: {
    m2_01: {
      id: 'm2_01',
      type: 'dialogue',
      scene: 'sc_auteuil_garden',
      speaker: '阿尔贝·德·莫尔塞夫',
      character: 'albert',
      mood: 'warm',
      text: '“母亲！您一定要见见我的救命恩人——基督山伯爵！他在罗马从山贼手中救了我，全巴黎的沙龙如今都在谈论他！”',
      next: 'm2_02'
    },
    m2_02: {
      id: 'm2_02',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      sfx: 'chord',
      effect: 'heartbeat',
      text: '水晶吊灯下，一位身着黑天鹅绒礼服、面色苍白如大理石的贵族缓步向你躬身致意：“莫尔塞夫夫人，久仰芳名。”——那低沉的嗓音落进耳畔的瞬间，你手中的银折扇险些滑落！',
      next: 'm2_03'
    },
    m2_03: {
      id: 'm2_03',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'shock',
      text: '（不可能……声音更冷了，眉宇间多了刀削般的沧桑，可那微微垂眸时眼尾的弧度……全巴黎没人认出他，连费尔南都毫无察觉。我必须亲自试探！）',
      next: 'm2_04'
    },
    m2_04: {
      id: 'm2_04',
      type: 'minigame',
      scene: 'sc_auteuil_garden',
      config: {
        kind: 'spot_contradiction',
        title: '沙龙察言观色 · 识破故人真身',
        speaker: '基督山伯爵',
        character: 'count',
        hint: '在伯爵滴水不漏的社交辞令中，点出那句暴露他深知加泰罗尼亚旧事的微末破绽！',
        segments: [
          {
            id: 's1',
            text: '“夫人过奖了，在下不过是个常年漂泊在地中海与东方的孤客，”',
            wrongReason: '这是他在巴黎惯用的公开说辞，不足以证明身份。'
          },
          {
            id: 's2',
            text: '“阿尔贝子爵热情爽朗，令我十分欣赏，故而应邀前来贵府赴宴。”',
            wrongReason: '客套赞美阿尔贝并无破绽，继续留意他对马赛与旧习惯的反应。'
          },
          {
            id: 's3',
            text: '“只是方才听见夫人弹起那首加泰罗尼亚渔歌时，我倒想起马赛老港的石阶——其实我从未踏足过加泰罗尼亚，却偏生熟稔那首连乐谱都未印行的小调。”',
            isLie: true
          },
          {
            id: 's4',
            text: '“夜风微凉，夫人还是回厅内歇息吧。”',
            wrongReason: '这只是礼貌的抽身借口，破绽藏在他对那首渔村小调的脱口而出。'
          }
        ],
        successLine: '“从未踏足加泰罗尼亚，却认得连乐谱都未印行的渔村婚歌……伯爵阁下，你的伪装骗得过巴黎，却骗不过我的耳朵。”',
        achievementId: 'ach_mer_bread_and_salt'
      },
      delta: { iron: 10, truth: 1 },
      next: 'm2_05'
    },
    m2_05: {
      id: 'm2_05',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'tense',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      text: '花厅回廊的月色冷如霜雪。你亲手摘下一串沾着露水的紫葡萄，微笑着递到伯爵面前：“既然阁下推辞了正餐，至少请在我家屋檐下尝一颗果子吧。”',
      next: 'm2_06'
    },
    m2_06: {
      id: 'm2_06',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'shock',
      effect: 'flash',
      text: '伯爵的指尖在距果盘半寸之处骤然停住。他望向你的眼神冰寒彻骨：“夫人，阿拉伯人有一条古训——若在仇敌屋檐下吃过面包与盐，便永不可再向其清算。在下虽非阿拉伯人，却也偏爱这条规矩。”',
      grantClue: 'M02',
      next: 'm2_07'
    },
    m2_07: {
      id: 'm2_07',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      prompt: '他亲口承认自己视莫尔塞夫府为仇敌！月色下四下无人，你要如何回应这句惊心动魄的暗示？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'm2_opt_call',
          label: '轻声唤出尘封的称呼：“既然连一颗葡萄都不肯吃……爱德蒙，你终究还是回来了。”',
          delta: { iron: 12, truth: 1 },
          setFlag: 'mer_called_name_early',
          next: 'm2_08a'
        },
        {
          id: 'm2_opt_shield',
          label: '压住颤抖的指尖，先替儿子试探：“无论您与往事有何纠葛，阿尔贝是无辜的。”',
          delta: { mercy: 12 },
          next: 'm2_08b'
        },
        {
          id: 'm2_opt_silent',
          label: '不动声色放下果盘：“原来东方规矩如此森严。那么请恕我不再勉强客人的胃口。”',
          delta: { mercy: 8, truth: 1 },
          next: 'm2_08c'
        }
      ]
    },
    m2_08a: {
      id: 'm2_08a',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'shock',
      text: '“爱德蒙”三字出口的瞬间，伯爵如遭雷击般僵立片刻，随即迅速合拢漆黑披风：“夫人认错人了。您说的那位年轻人，早在二十三年前就已埋葬在伊夫堡的海底。”',
      next: 'm2_end'
    },
    m2_08b: {
      id: 'm2_08b',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '伯爵唇边掠过一丝几不可察的苦涩：“夫人真是一位敏锐的母亲。放心，风暴只会寻找真正欠债的人。”说完便转身消失在花廊阴影里。',
      next: 'm2_end'
    },
    m2_08c: {
      id: 'm2_08c',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'tense',
      text: '你目送他的背影没入夜色，掌心已被指甲掐出红印。你终于确信无疑：那位从地狱归来的男人，正把整座巴黎推向风暴眼。',
      next: 'm2_end'
    },
    m2_end: {
      id: 'm2_end',
      type: 'chapter_end',
      title: '第二幕 · 巴黎沙龙的“面包与盐” 完',
      epigraph: '“他拒绝了一盘葡萄，却向你摊开了二十三年的惊涛骇浪。”',
      nextChapterId: 'mer_ch3'
    }
  }
};

export const mer_ch3: ChapterData = {
  id: 'mer_ch3',
  routeId: 'mercedes',
  order: 3,
  roman: 'M · III',
  title: '梅塞苔丝 · 第三幕：雅尼纳风波与母子孤夜',
  datePlace: '1838 年夏 · 莫尔塞夫公馆书房',
  locationLabel: '巴黎 · 莫尔塞夫公馆书房',
  summary: '《公正报》引爆雅尼纳叛主丑闻，费尔南在贵族院声名扫地。盛怒的阿尔贝不知真相，竟向伯爵投出决斗手套！',
  defaultScene: 'sc_paris_chamber',
  defaultIdentity: 'mercedes',
  startNodeId: 'm3_01',
  nodes: {
    m3_01: {
      id: 'm3_01',
      type: 'prop',
      scene: 'sc_paris_chamber',
      prop: {
        id: 'prop_m03_paper',
        kind: 'newspaper',
        title: '巴黎《公正报》号外',
        subtitle: '贵族院紧急听证会快讯',
        dateLabel: '1838 年 8 月 · 巴黎',
        body: [
          '【震撼政坛】莫尔塞夫伯爵（原名费尔南·蒙代戈）被希腊籍女证人海黛当庭指认：1823 年在雅尼纳驻防期间背叛恩主阿里帕夏，献城牟取巨额金银！',
          '贵族院全票通过质询决议，莫尔塞夫将军的荣誉勋章恐将被彻底剥夺。'
        ],
        sideColumn: '街头巷议：传闻背后提供关键史料者，与神秘的基督山伯爵府邸过从甚密。',
        redStamp: '全城轰动'
      },
      grantClue: 'M03',
      delta: { truth: 1 },
      next: 'm3_02'
    },
    m3_02: {
      id: 'm3_02',
      type: 'dialogue',
      speaker: '费尔南 · 莫尔塞夫伯爵',
      character: 'fernand',
      mood: 'shock',
      effect: 'shake',
      text: '书房里瓷器碎裂一地。费尔南双目赤红地咆哮：“全都是那个该死的基督山伯爵设的局！梅塞苔丝，你不许相信报纸上的任何鬼话！”',
      next: 'm3_03'
    },
    m3_03: {
      id: 'm3_03',
      type: 'dialogue',
      speaker: '阿尔贝·德·莫尔塞夫',
      character: 'albert',
      mood: 'tense',
      text: '门被猛地推开，阿尔贝脸色铁青，手里攥着一只白鹿皮手套：“母亲，我刚在歌剧院当众向基督山伯爵下了战书！明早八点，万塞讷森林——我要用鲜血洗刷家族的耻辱！”',
      grantClue: 'M04',
      next: 'm3_04'
    },
    m3_04: {
      id: 'm3_04',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'shock',
      effect: 'heartbeat',
      text: '“不……阿尔贝，你不知道你在向谁挑战！他百发百中，更何况……”你强迫自己冷静下来。在推开夜门之前，你必须把二十三年来的所有拼图彻底理清！',
      next: 'm3_05'
    },
    m3_05: {
      id: 'm3_05',
      type: 'minigame',
      scene: 'sc_paris_chamber',
      config: {
        kind: 'clue_board',
        title: '莫尔塞夫公馆 · 真相拼图板',
        subtitle: '将四位关键人物与梅塞苔丝亲眼印证的真相连线，看清整场风暴的来龙去脉',
        pairs: [
          {
            leftId: 'mer_p_fernand',
            leftLabel: '费尔南 · 莫尔塞夫',
            avatarId: 'fernand',
            leftMeta: '同床廿二年的丈夫',
            rightId: 'mer_r_fernand',
            rightLabel: '当年隐瞒酒馆密谋，又借雅尼纳叛主窃取爵位财富'
          },
          {
            leftId: 'mer_p_count',
            leftLabel: '基督山伯爵',
            avatarId: 'count',
            leftMeta: '拒食葡萄的神秘来客',
            rightId: 'mer_r_count',
            rightLabel: '熟稔加泰罗尼亚婚歌，正是死里逃生归来的爱德蒙'
          },
          {
            leftId: 'mer_p_haydee',
            leftLabel: '海黛',
            avatarId: 'haydee',
            leftMeta: '贵族院核心证人',
            rightId: 'mer_r_haydee',
            rightLabel: '阿里帕夏遗孤，以铁证在贵族院撕破费尔南假面'
          },
          {
            leftId: 'mer_p_albert',
            leftLabel: '阿尔贝子爵',
            avatarId: 'albert',
            leftMeta: '不知真相的亲生儿子',
            rightId: 'mer_r_albert',
            rightLabel: '误把伯爵当成污蔑者，贸然约战险些替父赴死'
          }
        ]
      },
      delta: { truth: 1, iron: 8 },
      next: 'm3_06'
    },
    m3_06: {
      id: 'm3_06',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'tense',
      prompt: '拼图完整的那一刻，一切都再无侥幸。午夜钟声将近，在前往伯爵府之前，你要先对阿尔贝说什么？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'm3_opt_hint',
          label: '紧紧握住儿子的手：“明早之前别做任何傻事。若我回不来，请记住真正的荣誉从不在血脉里。”',
          delta: { iron: 10, mercy: 6 },
          setFlag: 'mer_warned_albert',
          next: 'm3_07'
        },
        {
          id: 'm3_opt_hide',
          label: '强忍泪水安抚他入睡，独自披上黑色斗篷悄然溜出后门',
          delta: { mercy: 10 },
          next: 'm3_07'
        },
        {
          id: 'm3_opt_confront_f',
          label: '先将《公正报》掷在费尔南面前质问他 1815 年的罪行，再奔赴夜色',
          delta: { iron: 14 },
          setFlag: 'mer_confronted_fernand',
          next: 'm3_07'
        }
      ]
    },
    m3_07: {
      id: 'm3_07',
      type: 'dialogue',
      narration: true,
      text: '巴黎下起了细密的秋雨。你裹紧黑色丝绒斗篷，坐上没有家族徽章的雇佣马车，直奔香榭丽舍大道 30 号——那里有一盏烛火，正等你走完这二十三年的最后一里路。',
      next: 'm3_end'
    },
    m3_end: {
      id: 'm3_end',
      type: 'chapter_end',
      title: '第三幕 · 雅尼纳风波与母子孤夜 完',
      epigraph: '“当荣耀的华厦轰然倾塌，唯有一颗母亲与旧人的真心能抵挡风暴。”',
      nextChapterId: 'mer_ch4'
    }
  }
};

export const mer_ch4: ChapterData = {
  id: 'mer_ch4',
  routeId: 'mercedes',
  order: 4,
  roman: 'M · IV',
  title: '梅塞苔丝 · 第四幕：深夜烛火与黎明拂衣',
  datePlace: '1838 年秋 · 香榭丽舍伯爵府 / 马赛灯塔',
  locationLabel: '巴黎 · 香榭丽舍伯爵府书房',
  summary: '【罗生门镜像名场面】你在深夜独自踏入伯爵书房。烛火摇曳间，决定阿尔贝生死、爱德蒙心结与你余生归宿的终极一刻到来。',
  defaultScene: 'sc_mercedes_night',
  defaultIdentity: 'mercedes',
  startNodeId: 'm4_01',
  nodes: {
    m4_01: {
      id: 'm4_01',
      type: 'dialogue',
      scene: 'sc_mercedes_night',
      narration: true,
      text: '书房里只点着两支白蜡。桌上摊着两把手枪与泛黄的 1815 年告密信抄件。基督山伯爵背对着你站在窗前，听见脚步声却没有立刻回头。',
      next: 'm4_02'
    },
    m4_02: {
      id: 'm4_02',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '“这么晚了，莫尔塞夫夫人莅临寒舍，是替您的儿子来讨一份公道，还是来替您的丈夫求情？”',
      next: 'm4_03'
    },
    m4_03: {
      id: 'm4_03',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      text: '你掀开黑色兜帽，一步步走到烛光之中：“我不是以伯爵夫人的身份来的。我只来求你一件事，爱德蒙——明日清晨，请留下阿尔贝的性命。”',
      next: 'm4_04'
    },
    m4_04: {
      id: 'm4_04',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'shock',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'sorrow',
      sfx: 'chord',
      text: '伯爵猛然转身，冷峻的面具裂开一道深痕：“你竟还记得这个名字！十四年暗无天日的伊夫堡，我父活活饿死，我的未婚妻却嫁给了亲手投递告密信的仇敌——梅塞苔丝，你让我凭什么相信你当年不是见异思迁？”',
      next: 'm4_04_present'
    },
    m4_04_present: {
      id: 'm4_04_present',
      type: 'present_evidence',
      scene: 'sc_mercedes_night',
      locationLabel: '巴黎 · 香榭丽舍伯爵府书房',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'tense',
      statement: '“全马赛都说你在我失踪不久便披上了别人的婚纱！你拿什么证明，你曾苦等过我？”',
      prompt: '翻开梅氏手札，出示足以击破伯爵二十三年心防的关键旧证！',
      hint: '找出一张记录你在马赛港务与检察署门口苦等整整十八个月的退回凭据。',
      expectedClueIds: ['M01'],
      wrongFeedback: '这份近期的巴黎物件无法证明 1815–1816 年间你在马赛的苦等，再仔细翻找手札！',
      onSuccessDelta: { iron: 8, truth: 1 },
      onSuccessFlag: 'mer_proved_waiting',
      successNext: 'm4_04_after_present',
      failBadEndId: 'bad_mer_duel_dawn'
    },
    m4_04_after_present: {
      id: 'm4_04_after_present',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'shock',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'sorrow',
      effect: 'gold-flash',
      text: '泛黄起毛的《1816 马赛港务回执》落在枪盒旁，“第 19 次探视申请退回”“染疾身故”几行字灼痛了伯爵的眼眸。他攥紧纸页，声音第一次彻底失控：“十九次……他们竟然连你的探视申请都截了下来，还骗你我已经死了？！”',
      next: 'm4_05'
    },
    m4_05: {
      id: 'm4_05',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      prompt: '二十三年的积怨与误解就横亘在两支蜡烛之间。此刻，你决定如何回应他的质问？',
      timedSeconds: 26,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'm4_opt_truth',
          label: '取出泛黄的 1816 港务回执放在桌上：“我苦等了你十八个月，直到他们骗我说你死在狱中！我不求你原谅我，只求你看清真相，别让仇恨毁了你最后的仁心。”',
          delta: { iron: 16, truth: 1 },
          setFlag: 'mer_confessed_truth',
          next: 'm4_06a'
        },
        {
          id: 'm4_opt_plea',
          label: '含泪低头守住最后克制：“爱德蒙，若你一定要拿走一条命抵债，请拿走我的吧——阿尔贝什么都不知道。”',
          delta: { mercy: 14, iron: 6 },
          next: 'm4_06b'
        },
        {
          id: 'm4_opt_pride',
          label: '强忍泪光维持贵族夫人仪态：“过去的便让它过去吧。只要你取消明日决斗，我保证莫尔塞夫家永不再与你为敌。”',
          delta: { mercy: 16 },
          setFlag: 'mer_kept_cage',
          next: 'm4_06c'
        }
      ]
    },
    m4_06a: {
      id: 'm4_06a',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'sorrow',
      effect: 'gold-flash',
      text: '伯爵颤抖着拾起那张盖着“查无此人”红印、边角已被揉得起毛的回执单，长久无言。良久，他长叹一声，合上了枪盒：“原来……你也在另一座看不见的牢房里等了我十八个月。明天，我不会伤害阿尔贝。”',
      next: 'm4_07'
    },
    m4_06b: {
      id: 'm4_06b',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'sorrow',
      text: '伯爵闭上双眼，声音沙哑如风过枯枝：“罢了……我怎能对着你的孩子扣动扳机？回去吧，梅塞苔丝。明早倒下的，绝不会是阿尔贝。”',
      next: 'm4_07'
    },
    m4_06c: {
      id: 'm4_06c',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '伯爵眼中的最后一丝温度熄灭了：“好一位体面的莫尔塞夫夫人。放心，看在往日情分上，我饶你儿子一命——但愿这座华丽宅邸，真能给你想要的安全。”',
      next: 'm4_07'
    },
    m4_07: {
      id: 'm4_07',
      type: 'dialogue',
      scene: 'sc_catalan_village',
      locationLabel: '巴黎万塞讷林外 · 晨雾',
      speaker: '阿尔贝·德·莫尔塞夫',
      character: 'albert',
      mood: 'warm',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'warm',
      text: '翌日清晨，你在万塞讷林外将全部真相告诉了阿尔贝。年轻的子爵当众向伯爵鞠躬致歉，随后红着眼眶望向你：“母亲，这座公馆里的每一块金币都沾着雅尼纳的尘埃……我们该何去何从？”',
      next: 'm4_08'
    },
    m4_08: {
      id: 'm4_08',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      prompt: '命运把新生的钥匙重新交回你手中。你要带领自己与阿尔贝走向怎样的明天？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'm4_end_abandon',
          label: '交还莫尔塞夫全部家产与头衔，只带清白重返马赛海畔',
          delta: { iron: 12, mercy: 6 },
          setFlag: 'mer_abandoned_estate',
          next: 'm4_09'
        },
        {
          id: 'm4_end_stay',
          label: '暂留巴黎守住老宅与残余家业，用余生默默修补家族声誉',
          delta: { mercy: 16 },
          setFlag: 'mer_kept_cage',
          next: 'm4_09'
        },
        {
          id: 'm4_end_dawn',
          label: '拂衣离开巴黎，去马赛灯塔下静待海风吹散二十三年的阴霾',
          delta: { iron: 14, truth: 1 },
          setFlag: 'mer_abandoned_estate',
          next: 'm4_09'
        }
      ]
    },
    m4_09: {
      id: 'm4_09',
      type: 'branch_ending',
      routes: {
        end_mer_dawn_reconcile: 'm4_epi_dawn_1',
        end_mer_marseille_lantern: 'm4_epi_lantern_1',
        end_mer_gilded_cage: 'm4_epi_cage_1'
      },
      fallbackNext: 'm4_epi_lantern_1'
    },
    /* ---- 梅塞苔丝专属终幕 1：《晨曦释怀》 ---- */
    m4_epi_dawn_1: {
      id: 'm4_epi_dawn_1',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      locationLabel: '1838 年 10 月 5 日清晨 · 马赛海崖',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'warm',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'warm',
      sfx: 'chord',
      text: '临别那夜，伯爵将当年你亲手缝制的褪色旧丝帕放回你掌心，声音不再带一丝锋芒：“你从未亏欠过我，梅塞苔丝。愿地中海的晨光，替我们照亮各自的新途。”',
      effect: 'gold-flash',
      next: 'm4_epi_dawn_2'
    },
    m4_epi_dawn_2: {
      id: 'm4_epi_dawn_2',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      text: '十月五日清晨，你独自立在马赛高崖远眺东方。金红晨雾间，一艘白帆正破浪远去。你抬手拂过被海风吹乱的鬓发，轻声微笑：“顺风，爱德蒙。”',
      next: 'm4_end'
    },
    /* ---- 梅塞苔丝专属终幕 2：《马赛孤灯》 ---- */
    m4_epi_lantern_1: {
      id: 'm4_epi_lantern_1',
      type: 'dialogue',
      scene: 'sc_catalan_village',
      locationLabel: '1838 年深秋 · 加泰罗尼亚白墙小屋',
      speaker: '阿尔贝·德·莫尔塞夫',
      character: 'albert',
      mood: 'warm',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'warm',
      sfx: 'chord',
      text: '你亲手退还了莫尔塞夫府全部庄园与珠宝。加泰罗尼亚海畔的小院里，换上朴素棉衣的阿尔贝红着眼眶深深拥抱了你：“母亲，您让我终于懂得，真正的荣誉从来不在爵位和金银里。”',
      next: 'm4_epi_lantern_2'
    },
    m4_epi_lantern_2: {
      id: 'm4_epi_lantern_2',
      type: 'dialogue',
      scene: 'sc_catalan_village',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      text: '目送儿子踏上远行之路后，你在暮色窗前亲手点起那盏铜制风灯。这一次，你不再是谁的未婚妻，也不再是谁的伯爵夫人——你终于迎着海风，活成了清白自由的自己。',
      next: 'm4_end'
    },
    /* ---- 梅塞苔丝专属终幕 3：《金丝华笼》 ---- */
    m4_epi_cage_1: {
      id: 'm4_epi_cage_1',
      type: 'dialogue',
      scene: 'sc_mercedes_night',
      locationLabel: '1838 年冬 · 巴黎空荡公馆',
      speaker: '阿尔贝·德·莫尔塞夫',
      character: 'albert',
      mood: 'sorrow',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'sorrow',
      sfx: 'thunder',
      text: '巴黎冬夜的壁炉冷火摇曳。阿尔贝拎起简朴行囊站在宴会厅门口，眼神沉痛：“母亲，您保住了莫尔塞夫家的体面，可这座华丽的房子太冷了……请原谅我必须出去呼吸属于自己的空气。”',
      next: 'm4_epi_cage_2'
    },
    m4_epi_cage_2: {
      id: 'm4_epi_cage_2',
      type: 'dialogue',
      scene: 'sc_mercedes_night',
      narration: true,
      text: '厚重的橡木大门轻轻合上，脚步声消失在漫天飞雪中。水晶吊灯依然璀璨，却只照着孤坐于镀金扶手椅上的“莫尔塞夫夫人”——体面保住了，春天却永远停在了门外。',
      next: 'm4_end'
    },
    m4_end: {
      id: 'm4_end',
      type: 'chapter_end',
      title: '梅塞苔丝篇 · 全剧终',
      epigraph: '“守望不是困守过去，而是直面心底最真实的选择。”',
      resolveFinalEnding: true
    }
  }
};
