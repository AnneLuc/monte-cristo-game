import { ChapterData } from '../../types/game';

export const ch5_peers: ChapterData = {
  id: 'ch5',
  order: 5,
  roman: 'ACT V',
  title: '第 5 章 · 贵族院的审判与旧梦之夜',
  datePlace: 'PARIS · 1838 SUMMER',
  summary: '舆论号外引爆雅尼纳叛主旧案，海黛当庭指证击碎莫尔塞夫假面；决斗前夜，梅塞苔丝泣求令你的灵魂面临最剧烈的撕裂。',
  defaultScene: 'sc_paris_chamber',
  defaultIdentity: 'count',
  startNodeId: 'c5_01',
  nodes: {
    c5_01: {
      id: 'c5_01',
      type: 'dialogue',
      scene: 'sc_paris_chamber',
      narration: true,
      text: '欧特伊晚宴后，巴黎暗局正式收网，第一个直面清算的便是莫尔塞夫伯爵——昔日的渔夫费尔南。二十三年前他靠投递告密信夺走了梅塞苔丝；后来又于 1823 年在希腊雅尼纳受雇于总督阿里帕夏时暗中献城通敌、窃取故主巨富，靠这份不义之财才换来法国中将与伯爵头衔。',
      sfx: 'chord',
      next: 'c5_01_intro'
    },
    c5_01_intro: {
      id: 'c5_01_intro',
      type: 'dialogue',
      scene: 'sc_paris_chamber',
      narration: true,
      text: '前夜在巴黎歌剧院，当年被你从东方赎回的阿里帕夏之女海黛，一眼从包厢认出了正接受众人奉承的费尔南。她取出珍藏多年的希腊官方印信，决意当着全巴黎的面揭穿这位“战争英雄”的假面。',
      next: 'c5_choice_strategy'
    },
    c5_choice_strategy: {
      id: 'c5_choice_strategy',
      type: 'choice',
      speaker: '海黛',
      character: 'haydee',
      mood: 'tense',
      prompt: '【布局提问】海黛已准备好亲自揭穿杀父仇人。在惊动贵族院前，你打算怎样引爆雅尼纳旧闻？',
      options: [
        {
          id: 'st_press',
          label: '先匿名向《公正报》递出线索，借全巴黎舆论迫使贵族院公开听证',
          sublabel: '舆论造势',
          delta: { truth: 1, iron: 5 },
          next: 'c5_prop_news'
        },
        {
          id: 'st_warn_haydee',
          label: '先柔声确认海黛是否真愿直面往事伤痛，再由她亲自决定是否曝光',
          sublabel: '尊重证人',
          delta: { mercy: 8 },
          next: 'c5_01_haydee'
        },
        {
          id: 'st_danglars_bait',
          label: '故意让贪利的丹格拉尔暗中核查雅尼纳账目，借刀把丑闻捅向报界',
          sublabel: '驱虎吞狼',
          delta: { iron: 8, truth: 1 },
          next: 'c5_prop_news'
        }
      ]
    },
    c5_01_haydee: {
      id: 'c5_01_haydee',
      type: 'dialogue',
      speaker: '海黛',
      character: 'haydee',
      mood: 'triumph',
      text: '伯爵大人，您赎回了我、视我如明珠，但我从未忘记父亲阿里帕夏倒下的那一夜。为了公道，我愿当着全法兰西的面指认那个叛徒！',
      next: 'c5_prop_news'
    },
    c5_prop_news: {
      id: 'c5_prop_news',
      type: 'prop',
      prop: {
        id: 'prop_newspaper',
        kind: 'newspaper',
        title: '巴黎《公正报》 · 突发号外',
        subtitle: 'LE JOURNAL IMPARTIAL · 1838 年夏',
        dateLabel: '头版特别调查',
        actionLabel: '携密约进入贵族院听证席',
        body: [
          '【震惊巴黎！雅尼纳要塞失陷真相曝光】',
          '据来自希腊雅尼纳的官方核查档案证实：1823 年受雇于阿里帕夏的法国军官费尔南，并非浴血奋战的英雄，而是暗中献城通敌、窃取故主财富并将帕夏妻女变卖的叛徒！',
          '贵族院已决定于今日召开紧急公开听证会，莫尔塞夫伯爵必须当众自证清白。'
        ],
        sideColumn: '同版快讯：神秘的基督山伯爵近期屡次现身歌剧院，其身旁来自希腊的贵族少女海黛引发全城猜测。',
        hotspot: {
          text: '1823 年受雇于阿里帕夏的法国军官费尔南，并非浴血奋战的英雄，而是暗中献城通敌、窃取故主财富并将帕夏妻女变卖的叛徒！',
          hint: '点按头条核查结论以锁定雅尼纳铁证',
          revealNote: '【已收录密档 E07】雅尼纳献城密约与官方签章副本已准备就绪！'
        }
      },
      grantClue: 'E07',
      delta: { truth: 1 },
      next: 'c5_02'
    },
    c5_02: {
      id: 'c5_02',
      type: 'dialogue',
      speaker: '费尔南 · 莫尔塞夫伯爵',
      character: 'fernand',
      mood: 'triumph',
      text: '（身着中将礼服立于贵族院大厅，声色俱厉）诸位议员！这不过是无耻小报的恶意诽谤！我在雅尼纳浴血效命，清白如雪！',
      next: 'c5_minigame_lie'
    },
    c5_minigame_lie: {
      id: 'c5_minigame_lie',
      type: 'minigame',
      config: {
        kind: 'spot_contradiction',
        title: '贵族院听证会 · 证词破谎',
        speaker: '费尔南 · 莫尔塞夫伯爵',
        character: 'fernand',
        hint: '费尔南在议会大声自辩——点选他急于撇清关系却不慎露馅的那句话！',
        segments: [
          { id: 'f1', text: '1823年雅尼纳城破前，我早已因重伤撤离战场，', wrongReason: '这是他编造的战场不在场借口，破绽藏在后面的财产说明中！' },
          { id: 'f2', text: '从未与敌军使者见过一面，', wrongReason: '他矢口否认通敌，但紧接着那句却暴露了脏款来源！' },
          { id: 'f3', text: '至于回国后的巨额家产，不过是受帕夏夫人临终托付代为保管的黄金！', isLie: true },
          { id: 'f4', text: '请诸位议员还一位老兵清誉！', wrongReason: '这是煽情套话，重点看他如何解释自己的巨额横财！' }
        ],
        successLine: '“既然您早已重伤撤离，又怎可能在城破当夜收到所谓‘帕夏夫人临终托付’的黄金？请传唤亲历者作证！”',
        achievementId: 'ach_lie_breaker'
      },
      delta: { truth: 1, bonds: { haydee: 10 } },
      next: 'c5_present'
    },
    c5_present: {
      id: 'c5_present',
      type: 'present_evidence',
      speaker: '费尔南 · 莫尔塞夫伯爵',
      character: 'fernand',
      mood: 'tense',
      statement: '“空口无凭的传言岂能定罪！若有证据，不妨当着全法兰西贵族院的面亮出来！”',
      prompt: '出示决定性证物，并引出最关键的亲历证人海黛！',
      hint: '提示：出示来自希腊的【雅尼纳献城密约】(E07)。',
      expectedClueIds: ['E07'],
      wrongFeedback: '议会哗然，费尔南得意冷笑：“拿出无关的废纸糊弄议会吗？”（破绽值 +1）',
      onSuccessDelta: { truth: 1 },
      successNext: 'c5_03',
      failBadEndId: 'bad_broken_mask'
    },
    c5_03: {
      id: 'c5_03',
      type: 'dialogue',
      speaker: '海黛',
      character: 'haydee',
      mood: 'tense',
      secondaryCharacter: 'fernand',
      secondaryMood: 'shock',
      text: '（身披素白长纱步入大厅，目光清澈而凛冽）诸位大人，我便是阿里帕夏之女海黛！这份盖有印信的密约字字属实——我亲眼看见此人交出要塞，又亲眼见他收下金银、将我与母亲推入深渊！',
      effect: 'gold-flash',
      sfx: 'present_ok',
      next: 'c5_04'
    },
    c5_04: {
      id: 'c5_04',
      type: 'dialogue',
      speaker: '费尔南 · 莫尔塞夫伯爵',
      character: 'fernand',
      mood: 'shock',
      secondaryCharacter: 'haydee',
      secondaryMood: 'tense',
      text: '（如遭雷击般踉跄后退，胸前荣誉勋章颤抖作响）不……不可能……你明明……你们全都在算计我！',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c5_05'
    },
    c5_05: {
      id: 'c5_05',
      type: 'dialogue',
      narration: true,
      text: '全票裁定罪名成立。莫尔塞夫二十年的虚伪荣光在一夜之间化为齑粉。然而自幼把父亲视为英雄、对 1815 年旧案一无所知的阿尔贝，误以为是你刻意指使海黛与报界恶意构陷其父，盛怒之下在歌剧院公开向你扔下了决斗手套！',
      next: 'c5_05_albert'
    },
    c5_05_albert: {
      id: 'c5_05_albert',
      type: 'dialogue',
      speaker: '阿尔贝·德·莫尔塞夫',
      character: 'albert',
      mood: 'tense',
      text: '伯爵阁下！我在罗马把您当恩人，您却用卑劣手段毁了我父亲的名誉！明日黎明，万森纳森林，我们用手枪见分晓！',
      next: 'c5_06'
    },
    c5_06: {
      id: 'c5_06',
      type: 'dialogue',
      scene: 'sc_mercedes_night',
      narration: true,
      text: '决斗前夜，书房内两支白烛摇曳。一阵急促叩门声后，面色苍白的梅塞苔丝独自步入烛影之中，唤出了一个二十三年无人呼喊的名字。',
      sfx: 'chord',
      next: 'c5_07_branch'
    },
    c5_07_branch: {
      id: 'c5_07_branch',
      type: 'branch_flag',
      flag: 'bread_soft',
      trueNext: 'c5_07_soft',
      falseNext: 'c5_07'
    },
    c5_07_soft: {
      id: 'c5_07_soft',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      secondaryCharacter: 'count',
      secondaryMood: 'tense',
      text: '爱德蒙……从你在莫尔塞夫府温室里轻叹那句“旧规矩不针对无辜之人”起，我就知道你心里还没有完全变成寒冰。当年是我怯懦，误信你死在狱中才嫁给费尔南……求你看在那句尚未冷透的旧情上，饶过一无所知的阿尔贝！',
      next: 'c5_08'
    },
    c5_07: {
      id: 'c5_07',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      text: '爱德蒙……从你在莫尔塞夫府拒绝那串葡萄起，我就彻底认出了你。当年是我怯懦，误信你死在狱中才嫁给费尔南……你要清算旧账我无话可说，可阿尔贝对二十三年前的事一无所知，求你饶过我的孩子！',
      next: 'c5_08'
    },
    c5_08: {
      id: 'c5_08',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'tense',
      secondaryCharacter: 'mercedes',
      secondaryMood: 'sorrow',
      text: '（指尖微微颤抖，声音低哑）梅塞苔丝……二十三年来，我从未失手过一枪。若是明日我不开枪，倒下的就是我自己——你是要我用命去换你儿子的命吗？',
      next: 'c5_choice_mercedes'
    },
    c5_choice_mercedes: {
      id: 'c5_choice_mercedes',
      type: 'choice',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'sorrow',
      prompt: '【全剧最强道德抉择】梅塞苔丝泪如雨下，阿尔贝是她唯一的依靠。这一念，将彻底改写全剧的命运走向——',
      timedSeconds: 28,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'merc_spare_albert',
          label: '“够了，梅塞苔丝……明日决斗，我绝不伤阿尔贝分毫，宁可由我自己承受那一枪。”',
          sublabel: '以身承责',
          delta: { mercy: 25 },
          setFlag: 'spared_albert',
          next: 'c5_09_spare'
        },
        {
          id: 'merc_cold',
          label: '“这是他自己递来的战书。旧账未清，我不会为任何人收起锋芒。”',
          sublabel: '绝不退让',
          delta: { iron: 25 },
          setFlag: 'refused_mercedes',
          next: 'c5_09_cold'
        },
        {
          id: 'merc_dream',
          label: '“若你愿意……我可以放缓剩下的一切布局，只求你和阿尔贝远离风暴、安然重获新生。”',
          sublabel: '旧梦未冷',
          delta: { mercy: 30 },
          setFlag: 'mercedes_dream_flag',
          next: 'c5_09_dream'
        },
        {
          id: 'merc_truth_letter',
          label: '“我答应不伤阿尔贝——但请你今晚就把那封左手告密信的真相亲口告诉他。”',
          sublabel: '以真相止戈',
          delta: { mercy: 22, truth: 1 },
          setFlag: 'spared_albert',
          next: 'c5_09_spare'
        }
      ]
    },
    c5_09_spare: {
      id: 'c5_09_spare',
      type: 'dialogue',
      narration: true,
      text: '梅塞苔丝泣不成声，连夜将费尔南的真相全盘告知了儿子。次日黎明，阿尔贝在荒野上当众脱帽向你郑重致歉，毅然放弃父亲的不义家产与爵位，随母亲悄然离开巴黎。几天后，一份黑框讣告悄然传开——众叛亲离的费尔南在空荡宅邸中落幕，荣誉勋章跌入尘埃。',
      next: 'c5_end'
    },
    c5_09_cold: {
      id: 'c5_09_cold',
      type: 'dialogue',
      narration: true,
      text: '梅塞苔丝眼中最后一丝微光熄灭了。她连夜带走真相泣劝儿子放弃决斗，从此彻底断绝与你的一切联系。莫尔塞夫家族的徽章碎落尘埃，可你的书房却前所未有地孤寒。',
      next: 'c5_end'
    },
    c5_09_dream: {
      id: 'c5_09_dream',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      text: '（轻轻拭去泪水，目光久违地柔和下来）谢谢你，爱德蒙……那个善良的马赛少年从未真正死在伊夫堡。我会带阿尔贝回到海边重新开始；待尘埃落定，愿海风再捎来你的消息。',
      setFlag: 'spared_albert',
      next: 'c5_end'
    },
    c5_end: {
      id: 'c5_end',
      type: 'chapter_end',
      title: '第 5 章完 · 勋章坠落',
      epigraph: '“击倒强敌只需要铁证，而直面昔日挚爱的眼泪，却考验着一个人的灵魂。”',
      nextChapterId: 'ch6'
    }
  }
};
