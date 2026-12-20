import { ChapterData } from '../../types/game';

export const ch7_finale: ChapterData = {
  id: 'ch7',
  order: 7,
  roman: 'FINALE',
  title: '终章 · 罗马地牢与十月五日',
  datePlace: 'ROME & MONTE CRISTO · 1838.10.05',
  summary: '最后一个旧敌落入罗马地下石室的“天价菜单”之局；尘埃落定后的十月五日，你在基督山岛迎来命运终局。',
  defaultScene: 'sc_roman_catacomb',
  defaultIdentity: 'count',
  startNodeId: 'c7_01',
  nodes: {
    c7_01: {
      id: 'c7_01',
      type: 'dialogue',
      scene: 'sc_roman_catacomb',
      narration: true,
      text: '破产潜逃的丹格拉尔卷走五百万慈善公款逃往罗马，却在城外正好落入早年曾受你恩惠的意大利绿林旧交路易吉·万帕手中，被软禁在这座火把摇曳的古老地下石室。',
      sfx: 'chord',
      next: 'c7_01b'
    },
    c7_01b: {
      id: 'c7_01b',
      type: 'dialogue',
      scene: 'sc_roman_catacomb',
      narration: true,
      text: '万帕谨遵你的密嘱：既不伤他分毫，也不施舍一粒免费粮食——每要一口烤鸡或清水，都必须从他卷逃的五百万法郎里按天价签字扣款。你要让这个视财如命的人，亲口尝一尝当年老唐泰斯活活挨饿的绝望滋味。',
      next: 'c7_02'
    },
    c7_02: {
      id: 'c7_02',
      type: 'dialogue',
      speaker: '丹格拉尔男爵',
      character: 'danglars',
      mood: 'sorrow',
      text: '（颤抖着伸出干枯的手）水……给我一口面包吧……我什么都签！一只烤鸡十万法郎，一杯清水五万法郎……我抢来的五百万法郎全掏空了，求求你们别让我像乞丐一样饿死！',
      next: 'c7_choice_tease'
    },
    c7_choice_tease: {
      id: 'c7_choice_tease',
      type: 'choice',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      prompt: '【石室问答】看着不可一世的大银行家为了一块面包涕泪横流，你从阴影中缓步走出，先问他一句——',
      options: [
        {
          id: 'c7_ask_father',
          label: '“丹格拉尔，你现在总算体会到，当年马赛阁楼里一位白发老人活活挨饿的滋味了吗？”',
          sublabel: '追问良心',
          delta: { truth: 1 },
          next: 'c7_03'
        },
        {
          id: 'c7_ask_gold',
          label: '“你曾说世上唯有金银最可靠，如今五百万法郎换不来一口清水，可曾后悔？”',
          sublabel: '讥讽贪婪',
          delta: { iron: 5 },
          next: 'c7_03'
        },
        {
          id: 'c7_ask_morrel',
          label: '“当年老船主莫雷尔向你求助十万法郎时，你连回信都懒得写——今天才懂绝望吧？”',
          sublabel: '替恩人质问',
          delta: { mercy: 5, iron: 3 },
          next: 'c7_03'
        }
      ]
    },
    c7_03: {
      id: 'c7_03',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'shock',
      text: '（摘下宽檐礼帽，火光照亮那双穿越二十三载风雪的眼眸）抬头看看我吧，昔日“法老号”的会计先生。',
      effect: 'flash',
      next: 'c7_04'
    },
    c7_04: {
      id: 'c7_04',
      type: 'dialogue',
      speaker: '丹格拉尔男爵',
      character: 'danglars',
      mood: 'shock',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      text: '（猛然抬头，双目圆睁，惊骇得几乎失声）你……你是——爱德蒙·唐泰斯！！饶命……我错了，当年是我鬼迷心窍写下那封告密信，我把所有不义之财全还出来，求你饶我一命！',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c7_final_choice'
    },
    c7_final_choice: {
      id: 'c7_final_choice',
      type: 'choice',
      speaker: '丹格拉尔男爵',
      character: 'danglars',
      mood: 'sorrow',
      prompt: '【终局抉择】最后一位旧案元凶已交出全部赃款、瘫跪在你脚下。你决定如何为这场二十三年的棋局画下句号？',
      timedSeconds: 26,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'final_pardon',
          label: '“滚吧。你的不义之财已归还公道，去用余生记住饥饿与良心的重量。”',
          sublabel: '宽宥放行',
          delta: { mercy: 20 },
          setFlag: 'pardoned_danglars',
          next: 'c7_05_pardon'
        },
        {
          id: 'final_charity',
          label: '“我饶你性命，但你要亲笔签下慈善公款归还声明，从此一无所有地离开法国。”',
          sublabel: '公道落幕',
          delta: { mercy: 22, truth: 1 },
          setFlag: 'pardoned_danglars',
          next: 'c7_05_pardon'
        },
        {
          id: 'final_harsh',
          label: '“忏悔来得太迟了。让黑暗石室成为你贪婪一生最后的归宿。”',
          sublabel: '铁腕终结',
          delta: { iron: 20 },
          next: 'c7_05_harsh'
        }
      ]
    },
    c7_05_pardon: {
      id: 'c7_05_pardon',
      type: 'dialogue',
      narration: true,
      text: '你挥手放走了身无分文、满头白发的丹格拉尔，并将追回的慈善公款匿名归还巴黎。走出石室的刹那，罗马清冷的晨风拂过面颊，你心中压了二十三年的巨石第一次真正松动了。',
      next: 'c7_06'
    },
    c7_05_harsh: {
      id: 'c7_05_harsh',
      type: 'dialogue',
      narration: true,
      text: '石室铁门缓缓合上。所有参与 1815 年拉雷塞尔酒馆阴谋的名字，终于全部从你的密档手札上划去了。',
      next: 'c7_06'
    },
    c7_06: {
      id: 'c7_06',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      narration: true,
      text: '1838 年 10 月 5 日，地中海基督山岛。这正是你当初与老恩人之子马克西米利安约定的日子——清晨的潮声拍打着当年寻获宝藏的岩岸，海平线泛起粉金微光。',
      sfx: 'chord',
      next: 'c7_06b'
    },
    c7_06b: {
      id: 'c7_06b',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      narration: true,
      text: '你在岩洞石案上留下一封寄给年轻一代的亲笔信，末尾写着跨越二十三年风雨才悟透的两个词——“等待，与希望”。码头边，海黛静静立在白帆船头回望于你。',
      next: 'c7_07_haydee'
    },
    c7_07_haydee: {
      id: 'c7_07_haydee',
      type: 'dialogue',
      speaker: '海黛',
      character: 'haydee',
      mood: 'warm',
      text: '一切都结束了吗，大人？这片海很宽阔……您终于可以把“基督山伯爵”的沉重披风留在岸上了吗？',
      next: 'c7_end'
    },
    c7_end: {
      id: 'c7_end',
      type: 'chapter_end',
      title: '全篇终 · 命运落定',
      epigraph: '“一切过往皆为序章，唯有等待与希望，指引远航的归帆。”',
      resolveFinalEnding: true
    }
  }
};
