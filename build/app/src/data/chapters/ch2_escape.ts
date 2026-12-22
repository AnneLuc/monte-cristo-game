import { ChapterData } from '../../types/game';

export const ch2_escape: ChapterData = {
  id: 'ch2',
  order: 2,
  roman: 'ACT II',
  title: '第 2 章 · 沉海与宝藏',
  datePlace: 'MEDITERRANEAN · 1829.02–06',
  summary: '借海葬绝境逃生，于基督山岛掘出百年宝藏；再以不同伪装策略重返南法，从卡德鲁斯口中听见最撕心裂肺的旧闻。',
  defaultScene: 'sc_stormy_sea',
  defaultIdentity: 'dantes',
  startNodeId: 'c2_01',
  nodes: {
    c2_01: {
      id: 'c2_01',
      type: 'dialogue',
      scene: 'sc_stormy_sea',
      narration: true,
      text: '你含泪把恩师安置在自己的囚床，握着一把磨尖的自制铁片钻进粗麻裹尸袋。伊夫堡的“墓地”不是泥土，而是悬崖下咆哮的地中海。',
      sfx: 'thunder',
      next: 'c2_02'
    },
    c2_02: {
      id: 'c2_02',
      type: 'dialogue',
      narration: true,
      text: '“一、二、三——抛！”失重感瞬间袭来，沉重的铁球系在脚踝，拖着裹尸袋直坠冰冷刺骨的深海！',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c2_escape_choice1'
    },
    c2_escape_choice1: {
      id: 'c2_escape_choice1',
      type: 'choice',
      prompt: '【限时逃生】海水狂涌入袋，脚踝铅球正把你拽向海底！此刻你决定——',
      timedSeconds: 22,
      defaultOptionIndex: 2,
      options: [
        {
          id: 'esc_cut_bag',
          label: '稳住呼吸，先用铁片划破麻袋脱身，再弯腰割断脚踝铅绳',
          sublabel: '步步为营',
          next: 'c2_escape_ok'
        },
        {
          id: 'esc_cut_rope_first',
          label: '隔着湿透的粗麻袋摸准脚踝死结，先断铅绳再撕开袋口',
          sublabel: '险中求快',
          delta: { iron: 4 },
          next: 'c2_escape_ok'
        },
        {
          id: 'esc_tide',
          label: '先顺着下坠势头省力屏息，等入水稳定后再摸索铁片脱身',
          sublabel: '保存体力',
          next: 'c2_escape_warn'
        }
      ]
    },
    c2_escape_warn: {
      id: 'c2_escape_warn',
      type: 'dialogue',
      narration: true,
      text: '水压骤增，铅球拽得你飞速下沉，胸口像要炸裂般灼痛！你必须立刻趁最后一口气完成挣脱！',
      effect: 'heartbeat',
      next: 'c2_escape_choice2'
    },
    c2_escape_choice2: {
      id: 'c2_escape_choice2',
      type: 'choice',
      prompt: '【绝境自救】黑暗正在吞噬视野，最后的生机就在指尖——',
      timedSeconds: 22,
      defaultOptionIndex: 2,
      options: [
        {
          id: 'esc_recover',
          label: '摸准脚踝绳结，用铁片拼尽全力割断铅绳！',
          sublabel: '果断斩绳',
          next: 'c2_escape_ok'
        },
        {
          id: 'esc_untie',
          label: '收拢双腿死命扯开麻袋束口，再蹬掉脚踝活扣',
          sublabel: '借力脱靴',
          delta: { mercy: 3 },
          next: 'c2_escape_ok'
        },
        {
          id: 'esc_sink',
          label: '体力透支，失手滑落了手中的铁片……',
          sublabel: '力竭失守',
          next: 'c2_bad_sea'
        }
      ]
    },
    c2_bad_sea: {
      id: 'c2_bad_sea',
      type: 'bad_end',
      endingId: 'bad_silent_sea',
      retryNodeId: 'c2_escape_choice1'
    },
    c2_escape_ok: {
      id: 'c2_escape_ok',
      type: 'dialogue',
      narration: true,
      text: '麻绳应声而断！你如离弦之箭冲破怒涛，在雷光闪耀的海面贪婪地吸进十四年来第一口自由的空气！次日清晨，你被一艘意大利走私船救起，数月后独自踏上了无人荒岛——基督山岛。',
      effect: 'flash',
      sfx: 'present_ok',
      next: 'c2_03'
    },
    c2_03: {
      id: 'c2_03',
      type: 'dialogue',
      scene: 'sc_monte_cristo_cave',
      narration: true,
      text: '荒岛岩缝间火光跳动，你取出法利亚神父贴身留下的烧焦羊皮纸残卷，准备验证那段流传三百年的红衣主教秘史。',
      next: 'c2_prop_spada'
    },
    c2_prop_spada: {
      id: 'c2_prop_spada',
      type: 'prop',
      prop: {
        id: 'prop_spada_will',
        kind: 'parchment',
        title: '斯帕达家族烧焦残卷',
        subtitle: '需借烛火微温方能显露隐形墨迹',
        dateLabel: '1498 年 · 罗马红衣主教遗嘱',
        actionLabel: '依据密文开启岩洞石门',
        body: [
          '“吾切萨雷·斯帕达，恐遭政敌劫掠，遂将家产悉数藏于……”',
          '（下半页一片焦黄空白，隐约可见药水书写痕迹）'
        ],
        hiddenText: [
          '【显影密文】“……基督山岛东侧第二十块巨岩之下。移石入洞，内有铁箱三口，藏罗马金币、钻石与珍宝无数，悉归吾之继承人所有。”'
        ]
      },
      grantClue: 'E03',
      delta: { truth: 1 },
      next: 'c2_minigame_treasure'
    },
    c2_minigame_treasure: {
      id: 'c2_minigame_treasure',
      type: 'minigame',
      scene: 'sc_monte_cristo_cave',
      config: {
        kind: 'treasure_hunt',
        title: '基督山岛 · 寻宝探秘',
        subtitle: '先沿东岸巨岩听音寻找隐藏暗洞，再破解红衣主教的三环黄铜机关锁！',
        achievementId: 'ach_spada_heir'
      },
      delta: { truth: 1 },
      next: 'c2_04'
    },
    c2_04: {
      id: 'c2_04',
      type: 'dialogue',
      speaker: '爱德蒙·唐泰斯',
      character: 'dantes',
      mood: 'triumph',
      text: '（掀开沉重铁箱，万千金币与红蓝宝石在火把下流光溢彩）神父，您不是疯子……这笔足以买下整座城池的 500 万法郎财富，如今就在我眼前！',
      effect: 'gold-flash',
      sfx: 'clue',
      delta: { francs: 5000000 },
      unlockAchievement: 'ach_spada_heir',
      next: 'c2_choice_treasure'
    },
    c2_choice_treasure: {
      id: 'c2_choice_treasure',
      type: 'choice',
      speaker: '爱德蒙·唐泰斯',
      character: 'dantes',
      mood: 'neutral',
      prompt: '面对足以改写无数人命运的巨额宝藏，你第一时间想做的事是什么？',
      options: [
        {
          id: 'tr_family',
          label: '先秘密回马赛打听老父亲、梅塞苔丝和恩人莫雷尔的下落',
          sublabel: '情义为先',
          delta: { mercy: 8 },
          next: 'c2_05'
        },
        {
          id: 'tr_investigate',
          label: '先重金调取马赛监狱原档，把所有构陷者的铁证捏在手里',
          sublabel: '证据为先',
          delta: { iron: 8, truth: 1 },
          next: 'c2_05'
        },
        {
          id: 'tr_ship',
          label: '购置远洋快船与多国身份护照，为重返法国打造密不透风的假面',
          sublabel: '谋定后动',
          delta: { iron: 4, truth: 1, mercy: 3 },
          next: 'c2_05'
        }
      ]
    },
    c2_05: {
      id: 'c2_05',
      type: 'dialogue',
      narration: true,
      text: '你秘密返回南法，重金买通了旧档案员，终于调出了 1815 年伊夫堡的原始登记册——翻开第 34 号条目，一行刺目的红字赫然在目。',
      next: 'c2_prop_ledger'
    },
    c2_prop_ledger: {
      id: 'c2_prop_ledger',
      type: 'prop',
      prop: {
        id: 'prop_prison_ledger',
        kind: 'ledger',
        title: '1815 年伊夫堡囚犯登记簿',
        subtitle: '马赛监狱总署档案 · 第 34 号条目',
        dateLabel: '登记日期：1815 年 3 月 1 日',
        actionLabel: '抄录证词，收入密档手札',
        redStamp: '维尔福亲笔朱批：极危险分子，严禁探视，永不复审',
        body: [
          '姓名：爱德蒙·唐泰斯（马赛，“法老号”大副）',
          '案由：未经过公开庭审，依代理检察官特别密令收押。',
          '备注：1829 年 2 月 28 日，与 27 号囚犯混淆记录，标记为“病故海葬”。'
        ],
        hotspot: {
          text: '案由：未经过公开庭审，依代理检察官特别密令收押。',
          hint: '点按这行渎职记录以锁定铁证',
          revealNote: '【已收录密档 E04】维尔福私自扣押无辜者的官印朱批已握在手中！'
        }
      },
      grantClue: 'E04',
      delta: { truth: 1 },
      next: 'c2_06'
    },
    c2_06: {
      id: 'c2_06',
      type: 'dialogue',
      narration: true,
      text: '你打听到旧邻居卡德鲁斯如今在乡间经营破败的加尔桥客栈。想从这个既多疑又贪财的旧识口中套出十四年间所有人的下落，你手头有几种截然不同的入场策略。',
      next: 'c2_mask_choice'
    },
    c2_mask_choice: {
      id: 'c2_mask_choice',
      type: 'choice',
      isMaskChoice: true,
      prompt: '【选面具入场】推开加尔桥客栈木门前，你决定以哪种身份套话？（不同身份各有切入方式）',
      options: [
        {
          id: 'mask_busoni',
          label: '化身【布索尼神父】——自称受唐泰斯临终所托前来转交一颗钻石',
          sublabel: '温情告解路线',
          maskIdentity: 'busoni',
          setFlag: 'mask_busoni',
          delta: { truth: 1, mercy: 5 },
          next: 'c2_switch_busoni'
        },
        {
          id: 'mask_sinbad',
          label: '化身【水手辛巴达】——豪爽点上好酒，借江湖闲聊把卡德鲁斯灌醉套话',
          sublabel: '江湖酒桌路线',
          maskIdentity: 'sinbad',
          setFlag: 'mask_sinbad',
          delta: { truth: 1 },
          next: 'c2_switch_sinbad'
        },
        {
          id: 'mask_count_early',
          label: '化身【匿名富商】——直接把金袋拍在柜台，明码标价买当年旧案口供',
          sublabel: '重金权谋路线',
          maskIdentity: 'count',
          setFlag: 'mask_count_early',
          delta: { iron: 6, truth: 1 },
          next: 'c2_switch_rich'
        },
        {
          id: 'mask_dantes_raw',
          label: '不作任何伪装，压低帽檐以【归来故人】的压迫感直面旧邻居',
          sublabel: '险中直逼路线',
          maskIdentity: 'dantes',
          setFlag: 'mask_dantes_raw',
          delta: { exposure: 1, iron: 10 },
          next: 'c2_raw_enter'
        }
      ]
    },
    c2_switch_busoni: {
      id: 'c2_switch_busoni',
      type: 'identity_switch',
      identity: 'busoni',
      subtitle: '第一重化身 · 意大利神职访客',
      quote: '“在告解室的烛火前，再狡猾的懦夫也会吐露藏了十四年的秘密。”',
      next: 'c2_07_busoni'
    },
    c2_07_busoni: {
      id: 'c2_07_busoni',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'shock',
      unlockAchievement: 'ach_thousand_faces',
      text: '神父大人，您手里的钻石真是可怜的唐泰斯临终托付的？！天呐……当年在拉雷塞尔酒馆，我喝高了没拦住丹格拉尔和费尔南，我心里也一直愧疚啊！',
      next: 'c2_choice_probe_cade'
    },
    c2_switch_sinbad: {
      id: 'c2_switch_sinbad',
      type: 'identity_switch',
      identity: 'sinbad',
      subtitle: '海上侠客 · 水手辛巴达',
      quote: '“半瓶烈酒下肚，怯懦之人的防线便会像潮水一样退去。”',
      next: 'c2_07_sinbad'
    },
    c2_07_sinbad: {
      id: 'c2_07_sinbad',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'warm',
      unlockAchievement: 'ach_thousand_faces',
      text: '（几杯陈年葡萄酒下肚，舌头早已发软）老兄你也是跑地中海的？提起“法老号”那可太巧了！当年那个可怜的大副唐泰斯啊，就是栽在自家酒馆的一张破纸上……',
      next: 'c2_choice_probe_cade'
    },
    c2_switch_rich: {
      id: 'c2_switch_rich',
      type: 'identity_switch',
      identity: 'count',
      subtitle: '神秘金主 · 匿名收藏家',
      quote: '“对贪婪的人而言，金币敲击桌面的回响，比任何誓言都管用。”',
      next: 'c2_07_rich'
    },
    c2_07_rich: {
      id: 'c2_07_rich',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'shock',
      text: '（盯着桌上闪亮的金币，喉结狠狠一滚）您是想买 1815 年马赛那桩旧闻的实情？嘿嘿，拿人钱财替人消灾，只要金子到位，拉雷塞尔酒馆那晚的事我一字不漏全告诉您！',
      next: 'c2_choice_probe_cade'
    },
    c2_raw_enter: {
      id: 'c2_raw_enter',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'shock',
      text: '（你掀开帽檐的刹那，卡德鲁斯吓得打翻酒壶跌坐在地）鬼、鬼啊！！爱德蒙·唐泰斯……你不是死在伊夫堡了吗？！别杀我，当年是丹格拉尔和费尔南干的，我全都招！（虽然逼出了实话，但你的行踪已留下暴露风险）',
      effect: 'shake',
      sfx: 'present_fail',
      next: 'c2_choice_probe_cade'
    },
    c2_choice_probe_cade: {
      id: 'c2_choice_probe_cade',
      type: 'choice',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'tense',
      isMultiInquiry: true,
      prompt: '卡德鲁斯已经彻底打开话匣子。你可以逐一向他追问老父、未婚妻、酒馆共谋与各方近况，问清后再决定如何处置他：',
      options: [
        {
          id: 'probe_father',
          label: '“告诉我，唐泰斯入狱后，他的老父亲究竟是怎么离世的？”',
          sublabel: '追问父亲遭遇',
          visitedFlag: 'c2_ask_father',
          delta: { mercy: 3 },
          next: 'c2_08_father'
        },
        {
          id: 'probe_mercedes',
          label: '“梅塞苔丝呢？她苦等了多久，为何最终会嫁给费尔南？”',
          sublabel: '追问未婚妻变故',
          visitedFlag: 'c2_ask_mercedes',
          delta: { mercy: 4 },
          next: 'c2_08_mercedes'
        },
        {
          id: 'probe_conspirators',
          label: '“拉雷塞尔酒馆那晚，丹格拉尔和费尔南究竟是怎么写信陷害他的？”',
          sublabel: '追问酒馆共谋细节',
          visitedFlag: 'c2_ask_tavern',
          delta: { truth: 1, iron: 3 },
          next: 'c2_08_tavern'
        },
        {
          id: 'probe_whereabouts',
          label: '“那三个加害者，还有船主莫雷尔先生，如今各自过得怎么样？”',
          sublabel: '追问各方如今下落',
          visitedFlag: 'c2_ask_where',
          delta: { truth: 1 },
          next: 'c2_08_where'
        },
        {
          id: 'probe_done',
          label: '已问清旧案来龙去脉，结束盘问 →',
          sublabel: '决定如何处置卡德鲁斯与钻石',
          requireAnyFlag: ['c2_ask_father', 'c2_ask_mercedes', 'c2_ask_tavern', 'c2_ask_where'],
          isExitOption: true,
          next: 'c2_choice_cade'
        }
      ]
    },
    c2_08_father: {
      id: 'c2_08_father',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'sorrow',
      text: '（声音发颤）老唐泰斯从儿子被抓那日起就茶饭不思，死活不肯受陌生人施舍，硬生生在等待儿子的绝望与饥寒里熬干了性命……临终前只有船主莫雷尔先生悄悄塞了钱、替他置办了体面的葬礼！',
      next: 'c2_choice_probe_cade'
    },
    c2_08_mercedes: {
      id: 'c2_08_mercedes',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'sorrow',
      text: '梅塞苔丝整整守着空屋哭等了一年半，日日去海崖张望！直到费尔南从军归来带回“爱德蒙已死在伊夫堡”的假消息，她万念俱灰、又被费尔南的眼泪哀求打动，才勉强点头嫁给了他……',
      next: 'c2_choice_probe_cade'
    },
    c2_08_tavern: {
      id: 'c2_08_tavern',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'tense',
      text: '那天丹格拉尔故意把我灌得半醉，自己拿左手歪歪扭扭写下那封告密信，还假惺惺说只是开玩笑把信揉了扔在地上——谁知费尔南转身就把纸团捡起来，趁夜塞进了检察署的邮筒！我当时怕惹祸上身，就没敢声张……',
      next: 'c2_choice_probe_cade'
    },
    c2_08_where: {
      id: 'c2_08_where',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'tense',
      text: '那三个家伙如今全飞黄腾达了！费尔南靠希腊“战功”当了莫尔塞夫伯爵；丹格拉尔摇身成了巴黎大银行家男爵；维尔福高升为国王首席检察官！偏偏唯一帮过唐泰斯的莫雷尔商行连年遭海难，眼看就要破产了……',
      next: 'c2_choice_probe_cade'
    },
    c2_choice_cade: {
      id: 'c2_choice_cade',
      type: 'choice',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'neutral',
      prompt: '卡德鲁斯眼珠直勾勾盯着桌上的钻石。对于这个懦弱摇摆的见证者，你打算怎么处置？',
      options: [
        {
          id: 'cade_mercy',
          label: '赠予钻石并郑重告诫他洗手行善，给良心留最后一次机会',
          sublabel: '留一线余地',
          setFlag: 'cade_mercy',
          delta: { mercy: 10 },
          next: 'c2_09'
        },
        {
          id: 'cade_iron',
          label: '不动声色留下钻石，冷眼看贪婪如何自行反噬这个懦夫',
          sublabel: '冷峻旁观',
          setFlag: 'cade_iron',
          delta: { iron: 10 },
          next: 'c2_09'
        },
        {
          id: 'cade_contract',
          label: '让他写下签字画押的证词再交出钻石，为日后多留一道后手',
          sublabel: '审慎留证',
          setFlag: 'cade_contract',
          delta: { truth: 1, iron: 5 },
          next: 'c2_09'
        }
      ]
    },
    c2_09: {
      id: 'c2_09',
      type: 'dialogue',
      narration: true,
      text: '走出客栈，晚风吹起披风。卡德鲁斯断断续续的交代拼出了十四年后的残酷全貌：老父已在等待中饥寒离世；梅塞苔丝误信你死讯后嫁给了如今改封“莫尔塞夫伯爵”的费尔南；丹格拉尔成了巴黎银行家男爵；维尔福高升国王首席检察官；唯独当年照料你老父的恩人莫雷尔商行濒临破产！',
      next: 'c2_09b'
    },
    c2_09b: {
      id: 'c2_09b',
      type: 'dialogue',
      narration: true,
      text: '恶人高坐巴黎庙堂，善人却困于绝境。你勒紧披风望向马赛港方向——在赴巴黎展开漫长棋局之前，你必须先赶回马赛，用这笔宝藏报答莫雷尔先生的大恩。',
      next: 'c2_end'
    },
    c2_end: {
      id: 'c2_end',
      type: 'chapter_end',
      title: '第 2 章完 · 破茧归来',
      epigraph: '“真正的棋手，先还清世间恩情，再静候揭穿谎言的时刻。”',
      nextChapterId: 'ch3'
    }
  }
};
