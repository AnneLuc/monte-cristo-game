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
          setFlag: 'punished_danglars',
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
      next: 'c7_epilogue_router'
    },
    c7_05_harsh: {
      id: 'c7_05_harsh',
      type: 'dialogue',
      narration: true,
      text: '石室铁门缓缓合上。所有参与 1815 年拉雷塞尔酒馆阴谋的名字，终于全部从你的密档手札上划去了。',
      next: 'c7_epilogue_router'
    },
    c7_epilogue_router: {
      id: 'c7_epilogue_router',
      type: 'branch_ending',
      routes: {
        end_wait_and_hope: 'c7_epi_hope_1',
        end_marseille_dream: 'c7_epi_dream_1',
        end_lone_arbiter: 'c7_epi_lone_1'
      },
      fallbackNext: 'c7_epi_hope_1'
    },

    /* ---- 专属终幕 1：《等待与希望》 ---- */
    c7_epi_hope_1: {
      id: 'c7_epi_hope_1',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      locationLabel: '地中海 · 基督山岛十月五日清晨',
      narration: true,
      text: '1838 年 10 月 5 日清晨，粉金色的海霞漫过基督山岛岩岸。远处的白石屋门前，服下解药苏醒的瓦朗蒂娜正含泪扑进马克西米利安怀中——这对劫后余生的年轻人面向你的白帆深深鞠躬。',
      sfx: 'chord',
      next: 'c7_epi_hope_2'
    },
    c7_epi_hope_2: {
      id: 'c7_epi_hope_2',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      speaker: '瓦朗蒂娜',
      character: 'valentine',
      mood: 'warm',
      secondaryCharacter: 'count',
      secondaryMood: 'warm',
      text: '（手捧你留在石案上的亲笔信，声音在晨风里轻轻发颤）“伯爵大人，我们读懂了您留下的那句话——在命运揭晓明日前，永远等待，并怀抱希望！”',
      effect: 'gold-flash',
      next: 'c7_epi_hope_3'
    },
    c7_epi_hope_3: {
      id: 'c7_epi_hope_3',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      speaker: '海黛',
      character: 'haydee',
      mood: 'warm',
      secondaryCharacter: 'count',
      secondaryMood: 'warm',
      text: '（海风扬起素白船帆，海黛轻轻握住你微凉的掌心）一切都结束了吗，大人？您替他们留住了春天……现在，终于可以把“基督山伯爵”的沉重披风留在岸上了吧？',
      next: 'c7_epi_hope_4'
    },
    c7_epi_hope_4: {
      id: 'c7_epi_hope_4',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      speaker: '爱德蒙·唐泰斯',
      character: 'count',
      mood: 'triumph',
      text: '（回头最后望了一眼沐浴在金光里的孤岛，唇角浮起二十三年来第一抹真正松弛的笑意）起锚吧，海黛。前面，是再也不必回头的海。',
      next: 'c7_end'
    },

    /* ---- 专属终幕 2：《马赛旧梦》 ---- */
    c7_epi_dream_1: {
      id: 'c7_epi_dream_1',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      locationLabel: '1839 年春 · 马赛港灯塔黄昏',
      narration: true,
      text: '你没有让最后的冷酷继续吞噬余生。翌年春天，一艘洁白的三桅新船鸣笛驶入马赛港——夕阳把加泰罗尼亚石阶染成温暖的琥珀色，灯塔下站着一个褪去全部珠宝的熟悉身影。',
      sfx: 'chord',
      next: 'c7_epi_dream_2'
    },
    c7_epi_dream_2: {
      id: 'c7_epi_dream_2',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      secondaryCharacter: 'count',
      secondaryMood: 'warm',
      text: '（隔着拍岸的海潮轻轻抬头，眼角泛起释然的泪光）爱德蒙……阿尔贝去远方开启新生活了，我也把莫尔塞夫家的华宅全还了回去。谢谢你——那个善良的马赛少年，终究还是走出了伊夫堡。',
      effect: 'gold-flash',
      next: 'c7_epi_dream_3'
    },
    c7_epi_dream_3: {
      id: 'c7_epi_dream_3',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      speaker: '爱德蒙·唐泰斯',
      character: 'count',
      mood: 'warm',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'warm',
      text: '（站在甲板边缘，隔着蔚蓝港湾向她缓缓脱帽致意）二十三年前被风暴折断的春天再也回不来了，梅塞苔丝。可至少从今天起，马赛的海风里不再只有寒冬。',
      next: 'c7_epi_dream_4'
    },
    c7_epi_dream_4: {
      id: 'c7_epi_dream_4',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      narration: true,
      text: '你们没有走向彼此，只是在暮色钟声中远远颔首。白帆乘着南风缓缓驶离港湾，心中那道横亘半生的伤痕，终于在温柔海风里彻底合拢。',
      next: 'c7_end'
    },

    /* ---- 专属终幕 3：《孤峰裁决者》 ---- */
    c7_epi_lone_1: {
      id: 'c7_epi_lone_1',
      type: 'dialogue',
      scene: 'sc_monte_cristo_cave',
      locationLabel: '1838 年深秋 · 基督山暗窟长廊',
      narration: true,
      text: '深秋的暴雨疯狂敲打着孤岛礁石。巴黎的一切清算都已大获全胜，可当你独自走回灯火通明的基督山大理石长廊，整座黄金宫殿却冷得听不见一丝人声。',
      sfx: 'thunder',
      next: 'c7_epi_lone_2'
    },
    c7_epi_lone_2: {
      id: 'c7_epi_lone_2',
      type: 'dialogue',
      scene: 'sc_monte_cristo_cave',
      speaker: '贝尔图乔',
      character: 'bertuccio',
      mood: 'sorrow',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      text: '（老管家垂首将一串银钥匙与一封未拆的退信放在案上，声音嘶哑）大人……马克西米利安先生派人退回了您赠予的契约，海黛小姐今晨也独自乘船回了希腊。老奴……也想告老回科西嘉了。',
      next: 'c7_epi_lone_3'
    },
    c7_epi_lone_3: {
      id: 'c7_epi_lone_3',
      type: 'dialogue',
      scene: 'sc_monte_cristo_cave',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '（缓缓合上密档手札，指尖触到冰冷的银钥匙）……都走吧。莫尔塞夫、维尔福、丹格拉尔，没有一个名字漏网。我赢下了二十三年前那场赌局，不是吗？',
      next: 'c7_epi_lone_4'
    },
    c7_epi_lone_4: {
      id: 'c7_epi_lone_4',
      type: 'dialogue',
      scene: 'sc_monte_cristo_cave',
      narration: true,
      effect: 'shake',
      text: '穿堂海风扑灭了案上最后一支蜡烛。万千金币在黑暗中默然无声——你成了无懈可击的孤峰裁决者，却再也找不到回家的航向。',
      next: 'c7_end'
    },

    c7_end: {
      id: 'c7_end',
      type: 'chapter_end',
      title: '全篇终 · 命运落定',
      epigraph: '“你亲手落下的每一枚棋子，终将汇成属于你的最终回响。”',
      resolveFinalEnding: true
    }
  }
};
