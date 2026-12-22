import { ChapterData } from '../../types/game';

export const ch3_morrel: ChapterData = {
  id: 'ch3',
  order: 3,
  roman: 'ACT III',
  title: '第 3 章 · 九月五日的救赎',
  datePlace: 'MARSEILLE · 1829.09.05',
  summary: '赴巴黎前夕，你化名威尔莫勋爵与水手辛巴达暗中买下全部债权，赶在九月五日正午挽救恩人老莫雷尔全家。',
  defaultScene: 'sc_morrel_study',
  defaultIdentity: 'busoni',
  startNodeId: 'c3_switch',
  nodes: {
    c3_switch: {
      id: 'c3_switch',
      type: 'identity_switch',
      identity: 'sinbad',
      scene: 'sc_morrel_study',
      subtitle: '神秘资助人 · 威尔莫勋爵 / 水手辛巴达',
      quote: '“世人总以为财富只用来炫耀，却不知它最美妙的用途，是在绝境中扶起善良之人。”',
      next: 'c3_01'
    },
    c3_01: {
      id: 'c3_01',
      type: 'dialogue',
      scene: 'sc_morrel_study',
      narration: true,
      text: '1829 年 9 月 5 日清晨。连年海难令莫雷尔商行债台高筑，“法老号”也在暴风中触礁沉没。昔日意气风发的老船主，一夜白头。',
      sfx: 'chord',
      next: 'c3_01b'
    },
    c3_01b: {
      id: 'c3_01b',
      type: 'dialogue',
      scene: 'sc_morrel_study',
      narration: true,
      text: '你不愿让恩人承受施舍的难堪，于是动用斯帕达宝藏，先化名英国银行代表“威尔莫勋爵”暗中买断了莫雷尔商行全部到期债权，又以神秘侠客“水手辛巴达”之名准备了匿名援手——今日正午十二点，便是商行最后的生死期限。',
      next: 'c3_02'
    },
    c3_02: {
      id: 'c3_02',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'sorrow',
      text: '（摩挲着早已泛黄的商行印章，声音沙哑）连年亏损，我本想卖掉宅邸撑过去……可连最后的“法老号”也没回来。正午十二点汇票到期，莫雷尔百年的清誉，绝不能毁在我手里……',
      next: 'c3_choice_visit'
    },
    c3_choice_visit: {
      id: 'c3_choice_visit',
      type: 'choice',
      speaker: '威尔莫勋爵 / 辛巴达',
      character: 'sinbad',
      mood: 'warm',
      isMultiInquiry: true,
      prompt: '距离正午还有片刻，你以债主代表身份与老船主攀谈。你可以逐一聊起旧人旧事，再准备正午的匿名救援：',
      options: [
        {
          id: 'morrel_ask_dantes',
          label: '“听说商行当年有位年轻大副叫唐泰斯，您为何肯替他照料老父？”',
          sublabel: '追忆旧恩',
          visitedFlag: 'c3_ask_dantes',
          delta: { mercy: 6 },
          next: 'c3_03_a'
        },
        {
          id: 'morrel_ask_enemies',
          label: '“如今马赛生意难做，当年的旧会计丹格拉尔去巴黎后可曾帮过您？”',
          sublabel: '探看世态',
          visitedFlag: 'c3_ask_danglars',
          delta: { iron: 4, truth: 1 },
          next: 'c3_03_b'
        },
        {
          id: 'morrel_ask_son',
          label: '“听说令郎马克西米利安与令爱朱莉都很孝顺，他们知道商行的难处吗？”',
          sublabel: '关切家人',
          visitedFlag: 'c3_ask_family',
          delta: { mercy: 5 },
          next: 'c3_03_c'
        },
        {
          id: 'morrel_proceed',
          label: '正午将至，起身告辞并展开救援行动 →',
          sublabel: '进入九月五日正午救援',
          requireAnyFlag: ['c3_ask_dantes', 'c3_ask_danglars', 'c3_ask_family'],
          isExitOption: true,
          next: 'c3_timed_save'
        }
      ]
    },
    c3_03_a: {
      id: 'c3_03_a',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'warm',
      text: '（老船主浑浊的眼眶微微泛红）爱德蒙是个顶诚实、顶重情义的好孩子……我至今不信他会做坏事。只可惜我人微言轻，没能把他从伊夫堡救出来……',
      next: 'c3_choice_visit'
    },
    c3_03_b: {
      id: 'c3_03_b',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'sorrow',
      text: '（苦笑一声）丹格拉尔如今是巴黎显赫的大银行家了，上月我厚着脸皮写信求他周转十万法郎，他连一封回信都没让人写……世态炎凉啊。',
      next: 'c3_choice_visit'
    },
    c3_03_c: {
      id: 'c3_03_c',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'warm',
      text: '马克西米利安在军中英勇正直，朱莉温柔坚强，他们是我这辈子最大的骄傲。我只求不要让“莫雷尔”这个姓氏蒙羞，拖累了两个孩子的前程……',
      next: 'c3_choice_visit'
    },
    c3_timed_save: {
      id: 'c3_timed_save',
      type: 'choice',
      prompt: '【限时救援】钟楼指针逼近正午十二点！老莫雷尔已反锁书房门，你打算用哪种方式送出【红丝绸钱袋与清偿票据】？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'save_julie',
          label: '以“水手辛巴达”密信指引莫雷尔之女朱莉，在旧居壁炉架找到红丝绸钱袋',
          sublabel: '隐姓埋名 · 侠义浪漫',
          setFlag: 'save_morrel_julie',
          delta: { mercy: 15, truth: 1 },
          grantClue: 'E05',
          next: 'c3_04'
        },
        {
          id: 'save_direct',
          label: '以威尔莫勋爵身份亲自敲开书房递上清偿票据，顺带结交马克西米利安',
          sublabel: '当面托付 · 稳妥高效',
          setFlag: 'save_morrel_direct',
          delta: { mercy: 10, iron: 5 },
          grantClue: 'E05',
          next: 'c3_04'
        },
        {
          id: 'save_banker',
          label: '委托马赛银行行长当众宣布所有债务已结清，让全城见证莫雷尔的清誉',
          sublabel: '公开扬名 · 恢复商誉',
          setFlag: 'save_morrel_banker',
          delta: { mercy: 12, truth: 1 },
          grantClue: 'E05',
          next: 'c3_04'
        }
      ]
    },
    c3_04: {
      id: 'c3_04',
      type: 'dialogue',
      narration: true,
      text: '正午钟声敲响的刹那，你斥资 30 万法郎购回的清偿票据与璀璨钻石落在了老莫雷尔案头！与此同时，港口响起了震耳欲聋的欢呼声！',
      effect: 'gold-flash',
      sfx: 'clue',
      delta: { francs: -300000, bonds: { morrel: 25 } },
      unlockAchievement: 'ach_september_fifth',
      next: 'c3_05'
    },
    c3_05: {
      id: 'c3_05',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'triumph',
      text: '（扑向窗台，泪如雨下）那……那是一艘崭新的“法老号”！连船首雕像和货物都分毫不差！马克西米利安，今后无论身在何处，我们全家都要铭记“水手辛巴达”的再造之恩！',
      next: 'c3_06'
    },
    c3_06: {
      id: 'c3_06',
      type: 'dialogue',
      narration: true,
      text: '你站在海堤高处，望着老莫雷尔与儿子马克西米利安、女儿朱莉相拥而泣，久违地露出一抹温和笑意。此后九年（1829—1838），你游历东方与意大利，以“基督山伯爵”之名经营起庞大的财富与人脉；途中更重金赎回并护佑了一位希腊贵族少女——海黛，她正是当年被费尔南在雅尼纳出卖的故主阿里帕夏之女。',
      next: 'c3_06b'
    },
    c3_06b: {
      id: 'c3_06b',
      type: 'dialogue',
      narration: true,
      text: '九年暗中布局，昔日三名马赛旧敌如今皆盘踞巴黎权贵之巅：费尔南已成“莫尔塞夫伯爵”中将（与梅塞苔丝育有一子阿尔贝）；丹格拉尔坐拥巴黎大银行；维尔福高居国王首席检察官之位。1838 年春，你在罗马狂欢节顺水推舟救下遇险的年轻子爵阿尔贝——借他的热忱引荐，你终于握住了敲开巴黎名利场大门的钥匙。',
      next: 'c3_end'
    },
    c3_end: {
      id: 'c3_end',
      type: 'chapter_end',
      title: '第 3 章完 · 恩义已偿',
      epigraph: '“唯有懂得守护善良之人，才配握紧命运的天平。”',
      nextChapterId: 'ch4'
    }
  }
};
