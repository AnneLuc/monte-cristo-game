import { ChapterData } from '../../types/game';

export const dan_ch1: ChapterData = {
  id: 'dan_ch1',
  routeId: 'danglars',
  order: 1,
  roman: 'D · I',
  title: '丹格拉尔 · 第一幕：拉雷塞尔酒馆的左手信',
  datePlace: '1815 年 2 月 28 日午后 · 马赛拉雷塞尔酒馆',
  locationLabel: '马赛 · 拉雷塞尔酒馆',
  summary: '【罗生门镜像】你只是法老号上怀才不遇的会计，看着毛头小子唐泰斯即将升任船长，一柄借刀杀人的算盘在你心里悄然拨响。',
  defaultScene: 'sc_marseille_harbor',
  defaultIdentity: 'danglars',
  startNodeId: 'd1_01',
  nodes: {
    d1_01: {
      id: 'd1_01',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      narration: true,
      text: '1815 年 2 月 28 日午后，马赛拉雷塞尔酒馆凉棚下弥漫着廉价葡萄酒与咸海风的味道。你晃动着酒杯，冷眼看着法老号甲板上春风得意的爱德蒙·唐泰斯。',
      next: 'd1_02'
    },
    d1_02: {
      id: 'd1_02',
      type: 'dialogue',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'cold',
      secondaryCharacter: 'fernand',
      secondaryMood: 'tense',
      text: '（老船长死了，莫雷尔竟然要把船长袖章交给一个十九岁的毛头小子！凭什么？就凭他会讨好人？而我管了五年账本，倒要听他差遣！）',
      next: 'd1_03'
    },
    d1_03: {
      id: 'd1_03',
      type: 'dialogue',
      speaker: '费尔南',
      character: 'fernand',
      mood: 'tense',
      text: '桌对面，渔夫费尔南死死盯着远处订婚宴的方向，脸色阴沉得能拧出水来：“唐泰斯今晚就要娶梅塞苔丝了……如果他此刻凭空消失该多好！”',
      next: 'd1_04'
    },
    d1_04: {
      id: 'd1_04',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'neutral',
      text: '一旁的裁缝卡德鲁斯早已喝得舌头打结，晃着酒瓶傻笑：“别胡说啦……唐泰斯是个好小伙儿……再给我满上一杯！”',
      next: 'd1_05'
    },
    d1_05: {
      id: 'd1_05',
      type: 'prop',
      scene: 'sc_marseille_harbor',
      prop: {
        id: 'prop_d01_draft',
        kind: 'letter',
        title: '左手斜体匿名信草稿',
        subtitle: '故意换用左手书写，不留一丝真迹',
        dateLabel: '1815 年 2 月 28 日 · 拉雷塞尔酒馆',
        sealLabel: '借刀布局',
        body: [
          '尊敬的国王代理检察官先生：',
          '谨向您检举，“法老号”大副爱德蒙·唐泰斯返航途中私泊厄尔巴岛，受拿破仑党羽密托携带密信欲送往巴黎。',
          '若趁其今晚订婚之时搜身，必可人赃并获！——一名忠于王室的马赛市民。'
        ],
        redStamp: '揉皱弃于桌角'
      },
      grantClue: 'D01',
      delta: { truth: 1 },
      next: 'd1_06'
    },
    d1_06: {
      id: 'd1_06',
      type: 'choice',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'cold',
      secondaryCharacter: 'fernand',
      secondaryMood: 'tense',
      prompt: '信已写好，你绝不会愚蠢到亲自去投邮筒。看着眼前满眼嫉恨的费尔南和烂醉的卡德鲁斯，你打算如何收尾这场“零风险的买卖”？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'd1_opt_bait',
          label: '冷笑一声把信揉成纸团丢在桌上：“不过是开个玩笑罢了，哪有人真敢送去邮局？”——故意激费尔南动手',
          delta: { iron: 14 },
          setFlag: 'dan_baited_fernand',
          next: 'd1_07'
        },
        {
          id: 'd1_opt_caution',
          label: '先灌醉卡德鲁斯堵住他的嘴，同时暗中盘算即便事败也要把自己摘得干干净净',
          delta: { iron: 8, mercy: 10 },
          next: 'd1_07'
        },
        {
          id: 'd1_opt_ledger',
          label: '转身翻开法老号账本，早已算好唐泰斯被捕后如何顺理成章跳槽去西班牙发战争财',
          delta: { iron: 12, truth: 1 },
          next: 'd1_07'
        }
      ]
    },
    d1_07: {
      id: 'd1_07',
      type: 'dialogue',
      narration: true,
      text: '你起身结账离去，余光里清晰看见费尔南一把抓起桌角那张纸团冲进了暮色。你微微一笑：从今夜起，爱德蒙·唐泰斯只是账本上一笔永远划掉的呆账，而你，即将买下整个巴黎。',
      next: 'd1_end'
    },
    d1_end: {
      id: 'd1_end',
      type: 'chapter_end',
      title: '第一幕 · 拉雷塞尔酒馆的左手信 完',
      epigraph: '“世界上最昂贵的账单，往往始于一笔自以为零成本的投机。”',
      nextChapterId: 'dan_ch2'
    }
  }
};

export const dan_ch2: ChapterData = {
  id: 'dan_ch2',
  routeId: 'danglars',
  order: 2,
  roman: 'D · II',
  title: '丹格拉尔 · 第二幕：巴黎交易所与无限信用证',
  datePlace: '1838 年春 · 巴黎肖塞当坦街丹格拉尔银行',
  locationLabel: '巴黎 · 丹格拉尔银行与交易所',
  summary: '二十三年后，你已是坐拥六百万法郎、头戴男爵冠冕的巴黎金融巨头。神秘的基督山伯爵携“无限额信用证”登门，一场豪赌就此开盘！',
  defaultScene: 'sc_paris_bourse',
  defaultIdentity: 'danglars',
  startNodeId: 'd2_01',
  nodes: {
    d2_01: {
      id: 'd2_01',
      type: 'dialogue',
      scene: 'sc_paris_bourse',
      narration: true,
      text: '1838 年春，巴黎肖塞当坦街的丹格拉尔银行大门车水马龙。凭着西班牙军需生意与公债投机，昔日的商船会计摇身一变成了受封男爵的顶级银行家，账面坐拥六百万法郎。',
      delta: { francs: 5988000 },
      next: 'd2_02'
    },
    d2_02: {
      id: 'd2_02',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'triumph',
      text: '一位穿着讲究得令人咋舌的东方贵族走进你的银行办公室，随手将一张罗马汤姆森与弗伦奇银行背书的羊皮纸推过红木长桌：“丹格拉尔男爵，今年我在巴黎的花销大约只需要六百万法郎——请先开立一笔无限制信用账户吧。”',
      next: 'd2_03'
    },
    d2_03: {
      id: 'd2_03',
      type: 'prop',
      scene: 'sc_paris_bourse',
      prop: {
        id: 'prop_d02_credit',
        kind: 'ledger',
        title: '罗马汤姆森与弗伦奇银行 · 无限信用证',
        subtitle: '巴黎金融界从未见过的天价背书',
        dateLabel: '1838 年 5 月 · 巴黎',
        body: [
          '致巴黎丹格拉尔男爵银行：',
          '兹委托贵行为持票人基督山伯爵阁下提供无上限资金兑付服务，所有款项由本行及全欧洲合作银号联名担保。',
          '——丹格拉尔批注：好肥的一条金鱼！若能借他的信用背书扩大交易所杠杆，今年身家便能翻倍！'
        ],
        redStamp: '信用额度：无上限'
      },
      grantClue: 'D02',
      delta: { truth: 1 },
      next: 'd2_04'
    },
    d2_04: {
      id: 'd2_04',
      type: 'choice',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'tense',
      prompt: '眼前这位手握无限信用证的神秘客户令人又贪又疑。签字授信前，你打算先从哪些商业细节试探他的虚实？',
      isMultiInquiry: true,
      options: [
        {
          id: 'd2_q_rome',
          label: '“罗马汤姆森银行凭什么替阁下签发无上限担保？莫非阁下在意大利握有王室矿产？”',
          visitedFlag: 'd2_asked_rome',
          delta: { mercy: 6, truth: 1 },
          next: 'd2_rep_rome'
        },
        {
          id: 'd2_q_spain',
          label: '“不知伯爵对最近沸沸扬扬的西班牙国王公债有何高见？”',
          visitedFlag: 'd2_asked_spain',
          delta: { iron: 6, truth: 1 },
          next: 'd2_rep_spain'
        },
        {
          id: 'd2_q_marseille',
          label: '“阁下谈起地中海航运如数家珍，莫非早年曾在马赛做过船务生意？”',
          visitedFlag: 'd2_asked_marseille',
          delta: { mercy: 8, truth: 1 },
          next: 'd2_rep_marseille'
        },
        {
          id: 'd2_q_bourse',
          label: '大笔一挥盖下银行钢印，转身奔赴巴黎证券交易所开盘！',
          requireAnyFlag: ['d2_asked_rome', 'd2_asked_spain', 'd2_asked_marseille'],
          isExitOption: true,
          next: 'd2_04_go'
        }
      ]
    },
    d2_rep_rome: {
      id: 'd2_rep_rome',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'warm',
      secondaryCharacter: 'danglars',
      secondaryMood: 'triumph',
      text: '伯爵淡淡一笑：“男爵放心，倘若贵行哪天连几百万现款都周转不开，随时可以向罗马电询——前提是，贵行的金库真的如报表上那般充盈。”',
      next: 'd2_04'
    },
    d2_rep_spain: {
      id: 'd2_rep_spain',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '“西班牙公债？”伯爵眼神意味深长，“据说只要蒙莱里山顶的信号塔摆动几下臂杆，一夜间就能让贪心的人亏掉半壁江山，男爵可要当心风向啊。”',
      next: 'd2_04'
    },
    d2_rep_marseille: {
      id: 'd2_rep_marseille',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      text: '伯爵指尖轻轻摩挲着茶杯沿：“马赛是一座很奇妙的城市——有人在那里丢了十四年青春，也有人在那里靠一纸信笺学会了怎么在巴黎数钞票。”',
      next: 'd2_04'
    },
    d2_04_go: {
      id: 'd2_04_go',
      type: 'dialogue',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'triumph',
      text: '“六百万？小意思！”你嘴上装得风轻云淡，手心却已经冒汗。送走伯爵后，交易所的钟声恰好敲响——既然要称霸巴黎金融界，今天便先在公债市场上演一场漂亮的多空博弈！',
      next: 'd2_05'
    },
    d2_05: {
      id: 'd2_05',
      type: 'minigame',
      scene: 'sc_paris_bourse',
      config: {
        kind: 'market_trade',
        title: '巴黎交易所 · 三轮公债杠杆博弈',
        subtitle: '审视每轮行情电报，决定观望、稳健建仓或高倍杠杆押注——赚取暴利还是嗅出陷阱？',
        initialCapital: 6000000,
        achievementId: 'ach_dan_bourse_gambler',
        rounds: [
          {
            headline: '第一轮 · 海地航运公债突发异动',
            subhead: '伦敦商船传来港口封锁传闻，市场抛盘涌现',
            rumorSource: '交易所经纪人密报',
            assetName: '海地海运公债',
            cautiousDelta: -100000,
            safeDelta: 400000,
            boldDelta: 900000,
            outcomeText: {
              cautious: '你按兵不动，仅支付了少量隔夜拆借息费，稳守资金池。',
              safe: '封锁传闻下午被证实虚惊一场，你的低位稳健接盘净赚 40 万法郎！',
              bold: '高倍杠杆抄底大获全胜！账面狂赚 90 万法郎，全交易所都在惊叹男爵的胆识！'
            }
          },
          {
            headline: '第二轮 · 希腊铁路债券放量拉升',
            subhead: '传闻某位神秘东方伯爵正在大举扫货',
            rumorSource: '巴黎沙龙流言',
            assetName: '东方铁路债券',
            cautiousDelta: 0,
            safeDelta: 300000,
            boldDelta: -800000,
            outcomeText: {
              cautious: '你冷眼旁观觉得事有蹊跷，避开了尾盘莫名其妙的砸盘！',
              safe: '见好就收及时落袋为安，稳稳锁定 30 万法郎利润。',
              bold: '尾盘突现神秘巨额抛单，你的高杠杆多单被精准爆仓，瞬间亏损 80 万法郎！'
            }
          },
          {
            headline: '第三轮 · 蒙莱里信号塔传来紧急快报',
            subhead: '“唐·卡洛斯潜逃出境，西班牙公债恐将崩盘！”',
            rumorSource: '内政部光学电报转抄',
            assetName: '西班牙国王公债',
            cautiousDelta: -200000,
            safeDelta: -600000,
            boldDelta: -1500000,
            outcomeText: {
              cautious: '你隐隐觉得消息来得太巧，仅轻仓试探，把损失死死压在了 20 万以内！',
              safe: '你顺势抛售半数仓位，却在次日迎来官方辟谣，平白蒸发 60 万法郎！',
              bold: '你孤注一掷满仓做空！次日西班牙政局辟谣落地，一夜间巨亏 150 万法郎！'
            }
          }
        ]
      },
      next: 'd2_06'
    },
    d2_06: {
      id: 'd2_06',
      type: 'dialogue',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'tense',
      text: '三轮博弈落幕，交易所钟声刺耳地回荡在穹顶之下。你擦去额头冷汗，忽然感到一阵莫名的寒意——那位刚开完无限信用证的基督山伯爵，为何偏偏在这个节骨眼出现在巴黎？',
      next: 'd2_end'
    },
    d2_end: {
      id: 'd2_end',
      type: 'chapter_end',
      title: '第二幕 · 巴黎交易所与无限信用证 完',
      epigraph: '“当潮水涌向最高点，往往正是堤坝悄悄裂开的瞬间。”',
      nextChapterId: 'dan_ch3'
    }
  }
};

export const dan_ch3: ChapterData = {
  id: 'dan_ch3',
  routeId: 'danglars',
  order: 3,
  roman: 'D · III',
  title: '丹格拉尔 · 第三幕：西班牙假电报与挤兑风暴',
  datePlace: '1838 年夏 · 丹格拉尔银行金库大厅',
  locationLabel: '巴黎 · 丹格拉尔银行挤兑大厅',
  summary: '假电报辟谣与伯爵的巨额现款提现接踵而至，银行现金流瞬间拉响红灯！是及时止损急流抽身，还是卷款奔向罗马？',
  defaultScene: 'sc_paris_bourse',
  defaultIdentity: 'danglars',
  startNodeId: 'd3_01',
  nodes: {
    d3_01: {
      id: 'd3_01',
      type: 'prop',
      scene: 'sc_paris_bourse',
      prop: {
        id: 'prop_d03_telegraph',
        kind: 'telegraph',
        title: '内政部光学信号塔更正通告',
        subtitle: '蒙莱里中继站发生离奇误报',
        dateLabel: '1838 年 8 月 · 巴黎交易所公告栏',
        body: [
          '昨日经蒙莱里信号塔传入巴黎之“西班牙政局突变”消息经核实纯属伪造！',
          '该塔操作员已于昨晚神秘失踪，疑似遭重金收买篡改信号臂杆。',
          '西班牙公债今日暴力反弹，昨日大举抛空之银行恐面临致命兑付危机！'
        ],
        redStamp: '重大做空陷阱'
      },
      grantClue: 'D03',
      delta: { truth: 1 },
      next: 'd3_02'
    },
    d3_02: {
      id: 'd3_02',
      type: 'dialogue',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'shock',
      effect: 'shake',
      text: '“伪造的信号塔急报？！是谁有那么大的手笔买通内政部电报员，单单挑我重仓西班牙公债的那一天动手？！”话音未落，柜台伙计连滚带爬冲进门——',
      next: 'd3_03'
    },
    d3_03: {
      id: 'd3_03',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'shock',
      text: '基督山伯爵优雅地步入大厅，递上一张亲笔签名的巨额提款单：“男爵阁下，实在不巧，我在巴黎购置了几处房产，今天想按无限信用证先提现五百万法郎——您该不会告诉我，堂堂丹格拉尔银行拿不出这笔现款吧？”',
      next: 'd3_04'
    },
    d3_04: {
      id: 'd3_04',
      type: 'minigame',
      scene: 'sc_paris_bourse',
      config: {
        kind: 'spot_contradiction',
        title: '挤兑危机 · 识破连环做空幕后黑手',
        speaker: '基督山伯爵',
        character: 'count',
        hint: '在伯爵看似礼貌的提款辞令里，点出暴露“他正是蒙莱里假电报始作俑者”的致命破绽！',
        segments: [
          {
            id: 'ds1',
            text: '“男爵何必脸色如此难看？区区数百万法郎，对贵行不过九牛一毛。”',
            wrongReason: '这是伯爵惯用的反讽试探，还没露骨地暴露电报关联。'
          },
          {
            id: 'ds2',
            text: '“我一向信奉商业契约，无限信用证既然盖了贵行钢印，自然随时可以兑现。”',
            wrongReason: '信用证条款本身完全合法，真正的破绽在下一句。'
          },
          {
            id: 'ds3',
            text: '“真可惜，我前天顺路去蒙莱里山丘散步时还觉得那座信号塔风景绝佳——男爵怎么偏偏就在昨日信了一则假消息，亏光了正好能付给我的那几百万呢？”',
            isLie: true
          },
          {
            id: 'ds4',
            text: '“没关系，若今日现款吃紧，我明早再来拜访便是。”',
            wrongReason: '这是他逼宫后的从容撤步，线索藏在他提到蒙莱里山丘的那句话里！'
          }
        ],
        successLine: '“前天去蒙莱里山丘散步……好啊，原来那座信号塔、那张无限信用证、还有这半年的连环厄运，全是你基督山伯爵一手导演的局！”'
      },
      delta: { truth: 1, mercy: 8 },
      next: 'd3_04_present'
    },
    d3_04_present: {
      id: 'd3_04_present',
      type: 'present_evidence',
      scene: 'sc_paris_bourse',
      locationLabel: '巴黎 · 丹格拉尔银行挤兑大厅',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'tense',
      statement: '“男爵何出此言？交易所涨跌皆是天意，贵行亏损岂能归咎于在下的一纸提款单？”',
      prompt: '翻开商行密账，拍出直指蒙莱里信号塔遭人为篡改做空的铁证！',
      hint: '找出一份记载蒙莱里信号塔操作员失踪与假电报辟谣的官方急报抄件。',
      expectedClueIds: ['D03'],
      wrongFeedback: '这份文件无法直接揭穿昨日西班牙公债闪崩的人为黑幕，换一份证物！',
      onSuccessDelta: { mercy: 8, truth: 1 },
      onSuccessFlag: 'dan_exposed_telegraph_plot',
      successNext: 'd3_05',
      failBadEndId: 'bad_dan_bank_run'
    },
    d3_05: {
      id: 'd3_05',
      type: 'choice',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'tense',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      prompt: '大厅外已经挤满闻风而来的储户，银行金库里只剩下最后五百万法郎的慈善信托存款！生死一线间，你决定如何出牌？',
      timedSeconds: 26,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'd3_opt_flee',
          label: '绝不能空手认输！连夜卷走账上仅存的五百万法郎匿名逃往罗马，在意大利东山再起！',
          delta: { iron: 16 },
          setFlag: 'dan_fled_to_rome',
          next: 'd3_06a'
        },
        {
          id: 'd3_opt_retreat',
          label: '既然看穿这是冲着我来的死局，不如壮士断腕：变卖巴黎豪宅全额赔付储户，辞去男爵头衔立刻乘船离开法兰西！',
          delta: { mercy: 18, truth: 1 },
          setFlag: 'dan_chose_retreat',
          next: 'd3_06b'
        },
        {
          id: 'd3_opt_double',
          label: '向高利贷拆借最后一笔筹码企图翻本，同时收拾密箱准备随时奔逃罗马',
          delta: { iron: 18 },
          setFlag: 'dan_refused_repent',
          next: 'd3_06a'
        }
      ]
    },
    d3_06a: {
      id: 'd3_06a',
      type: 'dialogue',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'cold',
      text: '你把装满五百万法郎可兑票据的皮箱死死抱在怀里，趁夜色钻进南下的邮车：“只要这笔钱还在手里，到了罗马我丹格拉尔照样能当大银行家！”——却不知前方等待着你的，是一座没有出口的地下石窟。',
      next: 'd3_end'
    },
    d3_06b: {
      id: 'd3_06b',
      type: 'dialogue',
      scene: 'sc_paris_bourse',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'sorrow',
      effect: 'gold-flash',
      text: '你长叹一声，第一次把银行公章与巴黎豪宅地契全部交到清算官手中：“告诉门外所有储户，丹格拉尔银行按约赔付，绝不赖账。”半生荣华一夜散尽，可你背上那道冷汗终于止住了。',
      next: 'd3_06b_2'
    },
    d3_06b_2: {
      id: 'd3_06b_2',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      locationLabel: '夜航商船 · 驶离马赛外海',
      narration: true,
      sfx: 'chord',
      text: '三日后，你辞去男爵头衔，携女儿欧仁妮仅存的清白积蓄登上驶往热那亚的夜航商船。推开船舱木门时，门缝下却静静躺着一张没有署名的黑边卡片——',
      next: 'd3_06b_3'
    },
    d3_06b_3: {
      id: 'd3_06b_3',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      speaker: '基督山伯爵（留笺）',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'shock',
      text: '卡片上只有两行凌厉手迹：“丹格拉尔，你算得比二十三年前精明多了。既然肯舍财还清欠储户的债，罗马石窟的餐单，今次便为你撕了。”你望着远处渐隐的马赛灯塔，冷汗瞬间湿透衣襟。',
      next: 'd3_end_retreat'
    },
    d3_end: {
      id: 'd3_end',
      type: 'chapter_end',
      title: '第三幕 · 西班牙假电报与挤兑风暴 完',
      epigraph: '“抱着最后五百万法郎逃向罗马的旅人，并不知道价目表早已在石窟里写好。”',
      nextChapterId: 'dan_ch4'
    },
    d3_end_retreat: {
      id: 'd3_end_retreat',
      type: 'chapter_end',
      title: '丹格拉尔篇 · 急流抽身终章',
      epigraph: '“看穿天罗地网并舍得弃子退场的人，方能在风暴眼中保住残生。”',
      resolveFinalEnding: true
    }
  }
};

export const dan_ch4: ChapterData = {
  id: 'dan_ch4',
  routeId: 'danglars',
  order: 4,
  roman: 'D · IV',
  title: '丹格拉尔 · 第四幕：罗马地窟与十万法郎的烤鸡',
  datePlace: '1838 年秋 · 罗马圣塞巴斯蒂安地下石窟',
  locationLabel: '罗马郊外 · 圣塞巴斯蒂安地窟',
  summary: '携款逃抵罗马的你被强盗路易吉·万帕软禁地窟：不杀你，却按“十万法郎一只烤鸡”收费。当最后一枚金币耗尽，旧日的幽灵缓缓走来。',
  defaultScene: 'sc_roman_catacomb',
  defaultIdentity: 'danglars',
  startNodeId: 'd4_01',
  nodes: {
    d4_01: {
      id: 'd4_01',
      type: 'dialogue',
      scene: 'sc_roman_catacomb',
      narration: true,
      text: '罗马城外的圣塞巴斯蒂安地下石窟阴冷潮湿。刚在罗马银号兑出五百万法郎汇票的你，在官道上被强盗首领路易吉·万帕连人带箱请进了这座古墓深处。',
      next: 'd4_02'
    },
    d4_02: {
      id: 'd4_02',
      type: 'dialogue',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'shock',
      text: '整整三天滴水未进，你的胃像着了火一样绞痛！你抓着铁栏嘶吼：“你们到底要多少赎金？给我一口面包和水，我给你们一千法郎！”',
      next: 'd4_03'
    },
    d4_03: {
      id: 'd4_03',
      type: 'prop',
      scene: 'sc_roman_catacomb',
      prop: {
        id: 'prop_d04_menu',
        kind: 'ledger',
        title: '圣塞巴斯蒂安石窟 · 贵宾餐单',
        subtitle: '路易吉·万帕亲签价目表',
        dateLabel: '1838 年 9 月 · 罗马郊外',
        body: [
          '尊敬的丹格拉尔男爵阁下，本石窟童叟无欺、明码标价：',
          '· 烤嫩鸡一只 ……………… 100,000 法郎',
          '· 罗马清泉水一杯 ………… 100,000 法郎',
          '· 麦芽黑面包半块 ………… 100,000 法郎',
          '注：仅接受阁下怀中五百万法郎汇票当场签字划账，概不赊欠。'
        ],
        redStamp: '明码标价 · 概不议价'
      },
      grantClue: 'D04',
      delta: { truth: 1, francs: -4950000 },
      next: 'd4_04'
    },
    d4_04: {
      id: 'd4_04',
      type: 'dialogue',
      narration: true,
      effect: 'heartbeat',
      text: '一天，两天，十天……为了不被活活饿死，你颤抖着在一张又一张十万法郎的收据上按下手印。直到怀里五百万法郎彻底花到只剩最后五万，石窟深处的火把忽然大亮——',
      next: 'd4_05'
    },
    d4_05: {
      id: 'd4_05',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'shock',
      sfx: 'chord',
      text: '一身黑衣的基督山伯爵从拱门阴影中缓缓步出，居高临下俯视着蜷缩在干草堆里的你：“饥饿的滋味如何，男爵阁下？二十三年前，马赛阁楼里有一位可怜的老人，也是这样在绝望与饥饿中咽下最后一口气。”',
      next: 'd4_06'
    },
    d4_06: {
      id: 'd4_06',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'tense',
      secondaryCharacter: 'danglars',
      secondaryMood: 'shock',
      effect: 'flash',
      text: '“你曾问我是谁——现在记起来了吗？我就是你在拉雷塞尔酒馆里用左手毁掉一生的大副，爱德蒙·唐泰斯！”',
      next: 'd4_07'
    },
    d4_07: {
      id: 'd4_07',
      type: 'choice',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'shock',
      secondaryCharacter: 'count',
      secondaryMood: 'cold',
      prompt: '“爱德蒙·唐泰斯”五个字像惊雷劈进你的灵魂！五百万法郎已化作泡影，生死只在他一念之间。跪在冰冷石板上的你，说出了人生最后一句真话：',
      timedSeconds: 26,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'd4_opt_repent',
          label: '彻底崩溃、双膝跪地忏悔：“唐泰斯……我错了！金钱买不来良心，当年那封左手信毁了你，也彻底毁了我自己！”',
          delta: { mercy: 20, truth: 1 },
          setFlag: 'dan_repented',
          next: 'd4_08a'
        },
        {
          id: 'd4_opt_bargain',
          label: '颤抖着交出最后一张五万法郎汇票：“我把剩下的钱全给你！只求你饶我一条老命，我再也不敢踏回巴黎！”',
          delta: { mercy: 10, iron: 6 },
          setFlag: 'dan_repented',
          next: 'd4_08a'
        },
        {
          id: 'd4_opt_defiant',
          label: '死死护住怀里残存的旧账本嘶吼：“成王败寇罢了！商海本就是弱肉强食，当年换作是你，未必不会动笔！”',
          delta: { iron: 20 },
          setFlag: 'dan_refused_repent',
          next: 'd4_08b'
        }
      ]
    },
    d4_08a: {
      id: 'd4_08a',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'sorrow',
      secondaryCharacter: 'danglars',
      secondaryMood: 'sorrow',
      effect: 'gold-flash',
      text: '伯爵凝视着你早已在一夜之间尽数花白的鬓发，良久，将最后那五万法郎轻轻放回石桌：“留着它活下去吧。我饶恕你，如同神明终将宽恕我。从此以后，别再把人的性命写进你的账本。”',
      next: 'd4_08a_2'
    },
    d4_08a_2: {
      id: 'd4_08a_2',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      locationLabel: '罗马清晨 · 台伯河畔',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'sorrow',
      sfx: 'chord',
      text: '你踉跄爬出冰冷地窟，扑到台伯河边捧水洗脸——水面倒映出你一夜霜白的满头白发。远处街角面包店飘来麦香与晨钟声，昔日的银行家男爵终于对着水面痛哭失声。',
      next: 'd4_end'
    },
    d4_08b: {
      id: 'd4_08b',
      type: 'dialogue',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'cold',
      secondaryCharacter: 'danglars',
      secondaryMood: 'shock',
      text: '伯爵眼底掠过一丝彻底的厌倦与悲凉：“直到只剩一把枯骨，你心里装的仍只有银币与账簿。罢了——让你带着这颗贪婪却一无所有的空壳灵魂活下去，便是命运对你最严厉的裁决。”',
      next: 'd4_08b_2'
    },
    d4_08b_2: {
      id: 'd4_08b_2',
      type: 'dialogue',
      scene: 'sc_paris_bourse',
      locationLabel: '1838 年深秋 · 贴满封条的巴黎银行旧址',
      narration: true,
      effect: 'shake',
      sfx: 'thunder',
      text: '秋风卷起漫天作废的西班牙债券。曾经显赫巴黎的丹格拉尔银行铜门紧锁、贴满商事法庭封条——你死抱怀里空无一物的旧账本喃喃算着虚幻的利润，彻底被自己的贪念吞没。',
      next: 'd4_end'
    },
    d4_end: {
      id: 'd4_end',
      type: 'chapter_end',
      title: '丹格拉尔篇 · 全剧终',
      epigraph: '“当五百万法郎换来一杯清水，人类才终于看清黄金的真正重量。”',
      resolveFinalEnding: true
    }
  }
};
