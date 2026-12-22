import { EndingId, EndingMeta } from '../types/game';

export const ENDINGS: Record<EndingId, EndingMeta> = {
  /* ================= 唐泰斯视角（5 结局） ================= */
  end_wait_and_hope: {
    id: 'end_wait_and_hope',
    routeId: 'dantes',
    code: '唐泰斯 END 01 · 真结局',
    title: '等待与希望',
    subtitle: '以智破局，以仁收刃，终见地中海晨曦',
    isBadEnd: false,
    scene: 'sc_sunrise_sea',
    quote: '人类全部的智慧，都凝聚在这四个字里——等待与希望。',
    letterTitle: '十月五日 · 致马克西米利安与瓦朗蒂娜',
    letterBody: [
      '挚爱的孩子们：当你们展开这封信时，洁白的帆影已载着我与海黛驶向海天交界之处。',
      '过去二十三年里，我一度以为自己手握命运的天平，足以替苍天裁断一切善恶。直到看见无辜者的泪水，我才终于明白：真相可以被揭穿，恶行终会自食其果，但唯有仁心与宽宥，能让伤痕真正愈合。',
      '请收下基督山岛的赠礼，去拥抱你们失而复得的幸福吧。若将来某日你们望向海平线，请记住这句穿过漫长黑夜的话：',
      '在命运揭晓明日前，请永远——等待，并怀抱希望。'
    ],
    signature: '你们永远的友人 · 爱德蒙·唐泰斯',
    unlockHint: '唐泰斯线：较高仁心、揭露足够真相，保全阿尔贝、暗中救下瓦朗蒂娜且最终饶过丹格拉尔。'
  },
  end_lone_arbiter: {
    id: 'end_lone_arbiter',
    routeId: 'dantes',
    code: '唐泰斯 END 02 · 暗黑结局',
    title: '孤峰裁决者',
    subtitle: '棋局大获全胜，人间再无故交',
    isBadEnd: false,
    scene: 'sc_monte_cristo_cave',
    quote: '你赢下了每一场交锋，却也亲手熄灭了最后一盏回家的灯。',
    letterTitle: '基督山岛独白 · 1838 年深秋',
    letterBody: [
      '巴黎的流言终于渐渐平息。莫尔塞夫的徽章蒙尘，维尔福的法袍坠地，丹格拉尔的金库化作泡影。',
      '二十三年前拉雷塞尔酒馆里的那场阴谋，每一笔账都已分毫不差地清算完毕。没有宽容，也没有退让。',
      '然而当夜风掠过基督山空旷的大理石长廊，你才惊觉身旁再无一人相伴。恩人的儿子默然告别，昔日爱人远走他乡。你成了无懈可击的伯爵，却再也找不回十九岁那年在马赛海风里微笑的少年。'
    ],
    signature: '孤岛执棋人 · 基督山伯爵',
    unlockHint: '唐泰斯线：以铁腕立场推进清算，在关键道德试炼中拒绝退让或袖手旁观。'
  },
  end_marseille_dream: {
    id: 'end_marseille_dream',
    routeId: 'dantes',
    code: '唐泰斯 END 03 · 隐藏结局',
    title: '马赛旧梦',
    subtitle: '止步于深渊边缘，重逢于廿三载海风',
    isBadEnd: false,
    scene: 'sc_marseille_harbor',
    quote: '有些执念放下得越早，余生便多一分清朗。',
    letterTitle: '马赛灯塔手记 · 1839 年春',
    letterBody: [
      '在那个烛火摇曳的深夜，你没有让冷酷继续吞噬余生。你揭穿了足以洗刷冤屈的真相，守护了莫雷尔与瓦朗蒂娜的幸福，却在最后一步主动收起了锋芒。',
      '翌年春天，“法老号”的新船再次鸣笛驶入马赛港。海风吹过加泰罗尼亚村的石阶，一位身穿素雅长裙的女子停在灯塔阴影下，遥遥望向甲板上那个熟悉的身影。',
      '你们没有走向彼此，只是隔着蔚蓝海面轻轻颔首——二十三年前被生生折断的青春，终于在温和的海风中得到了迟来的和解。'
    ],
    signature: '归航之人 · 爱德蒙',
    unlockHint: '唐泰斯线：第五章梅塞苔丝之夜动摇并放下布局，同时维持高仁心并救下瓦朗蒂娜。'
  },
  bad_silent_sea: {
    id: 'bad_silent_sea',
    routeId: 'dantes',
    code: '唐泰斯 BAD END 01',
    title: '海葬无声',
    subtitle: '风暴吞没了越狱的唯一契机',
    isBadEnd: true,
    scene: 'sc_stormy_sea',
    quote: '沉重的铁球拖着麻袋坠向漆黑海底，伊夫堡的秘密无人知晓。',
    letterBody: [
      '冰冷的海水在瞬间灌入粗麻裹尸袋，脚踝上的重铅让你错失了挣脱的黄金三秒。',
      '雷鸣掩盖了水下的挣扎，法利亚神父留下的残卷与十四年的隐忍，终究沉入了地中海深处……',
      '【提示】点击下方“回溯至抉择前”即可立刻重新挑战风暴脱险！'
    ],
    unlockHint: '唐泰斯线第 2 章裹尸袋沉海逃生环节连续失误或超时。'
  },
  bad_broken_mask: {
    id: 'bad_broken_mask',
    routeId: 'dantes',
    code: '唐泰斯 BAD END 02',
    title: '棋局失算',
    subtitle: '假面过早裂开，三方权贵联手反扑',
    isBadEnd: true,
    scene: 'sc_paris_chamber',
    quote: '在对质尚未集齐铁证前便暴露破绽，是最致命的棋步。',
    letterBody: [
      '接连的失言与错误的指证引起了维尔福与丹格拉尔的高度警觉。不等你展开下一轮布局，警察厅与议会便联手将“神秘伯爵”的真实来历翻了个底朝天。',
      '一纸驱逐令与伪造的旧案指控迅速落锤，你被迫连夜撤离巴黎，二十三年的筹谋功亏一篑……',
      '【提示】点击下方“回溯至抉择前”即可清空破绽、重新出示正确证物！'
    ],
    unlockHint: '唐泰斯线在巴黎对质或身份潜行环节累计破绽达到 3 点。'
  },

  /* ================= 梅塞苔丝视角（3 结局） ================= */
  end_mer_marseille_lantern: {
    id: 'end_mer_marseille_lantern',
    routeId: 'mercedes',
    code: '梅塞苔丝 END 01 · 正统结局',
    title: '马赛孤灯',
    subtitle: '拂去伯爵夫人冠冕，携清白重返加泰罗尼亚海风',
    isBadEnd: false,
    scene: 'sc_catalan_village',
    quote: '宁可身无长物地守着马赛的灯火，也不愿再戴一刻蘸着泪水的冠冕。',
    letterTitle: '马赛小院日记 · 1838 年深秋',
    letterBody: [
      '你亲手退还了莫尔塞夫家族名下的每一座庄园与珠宝，只带走当年爱德蒙留下的微薄储蓄与一只旧针线匣，回到加泰罗尼亚海畔那间白墙小屋。',
      '阿尔贝卸下子爵姓氏，以平民士兵的身份远赴北非从军，临行前含泪拥抱了你：“母亲，您让我重新懂得什么是真正的荣誉。”',
      '每逢黄昏，你总会在窗前点起一盏风灯。虽然青春再也无法倒流，但你的灵魂终于卸下了二十三年的枷锁，迎着地中海的盐风重新呼吸。'
    ],
    signature: '加泰罗尼亚的梅塞苔丝',
    unlockHint: '梅塞苔丝线：在巴黎之夜成功劝阻决斗，放弃莫尔塞夫全部不义家产，与阿尔贝共同走向清白新生。'
  },
  end_mer_dawn_reconcile: {
    id: 'end_mer_dawn_reconcile',
    routeId: 'mercedes',
    code: '梅塞苔丝 END 02 · 隐藏结局',
    title: '晨曦释怀',
    subtitle: '以坦诚刺破廿三载寒冰，让旧爱与新途各自安好',
    isBadEnd: false,
    scene: 'sc_sunrise_sea',
    quote: '我从未背叛过爱德蒙，只是命运替我们把青春留在了 1815 年的冬天。',
    letterTitle: '致马赛旧屋的匿名信 · 1838 年十月五日',
    letterBody: [
      '在巴黎那个烛火摇曳的深夜，你没有只求他饶恕儿子，而是鼓起全部赤诚，把十八个月来港务局门前的每一张回执、每一个守望的黄昏都摊开在他面前。',
      '基督山伯爵第一次在你面前卸下了冰冷假面。他没有再说出苛责的话语，只是将当年你亲手缝制的褪色丝帕轻轻放回你掌心。',
      '十月五日清晨，你站在马赛高崖望向东方。远方海面上，一艘白帆正穿过金红色晨雾缓缓扬帆。你知道，他和自己，都已经真正走出了那座无形的伊夫堡。'
    ],
    signature: '重获安宁的守望者 · 梅塞苔丝',
    unlockHint: '梅塞苔丝线：收集关键密档、高赤诚值并在深夜坦诚相告，解开彼此二十三年的心结。'
  },
  end_mer_gilded_cage: {
    id: 'end_mer_gilded_cage',
    routeId: 'mercedes',
    code: '梅塞苔丝 END 03 · 遗憾结局',
    title: '金丝华笼',
    subtitle: '守住了家族的最后体面，却将真心封存于深宅',
    isBadEnd: false,
    scene: 'sc_mercedes_night',
    quote: '有些沉默看似保全了一切，实则让余生的每个夜晚都停在深冬。',
    letterTitle: '巴黎旧宅手札 · 1838 年冬',
    letterBody: [
      '为了保全家族残存的体面与社交圈的颜面，你在最关键的深夜选择了克制与沉默，没有当众揭开那层摇摇欲坠的华丽帷幕。',
      '决斗虽被勉强压下，但莫尔塞夫公馆里的钟声从此沉闷得令人窒息。阿尔贝看穿了母亲眼底深藏的哀伤，最终选择独自远游他乡。',
      '壁炉里的火光映照着空荡荡的宴会厅。你保住了“莫尔塞夫夫人”的头衔，却再也没有勇气推开那扇通往地中海的窗。'
    ],
    signature: '巴黎旧梦中的影 · 莫尔塞夫夫人',
    unlockHint: '梅塞苔丝线：始终以克制与维护体面为先，回避正面拆穿真相与放弃家产。'
  },
  bad_mer_duel_dawn: {
    id: 'bad_mer_duel_dawn',
    routeId: 'mercedes',
    code: '梅塞苔丝 BAD END',
    title: '万塞讷枪声',
    subtitle: '未能击破伯爵心防，黎明的林间终究响起宿命枪声',
    isBadEnd: true,
    scene: 'sc_mercedes_night',
    quote: '二十三年的冰壁若没有铁证叩开，便只能目送悲剧重演。',
    letterBody: [
      '接连出示了错误的旧物，伯爵眼底最后一丝温度彻底熄灭。他冷冷合上枪盒：“既然莫尔塞夫夫人无话可说，明早八点万塞讷林见吧。”',
      '次日清晨薄雾中响起的清脆枪声，撕碎了你最后守望的希望……',
      '【提示】点击下方“回溯至抉择前”即可清空失误，出示那张记录你十八个月苦等的马赛港务回执！'
    ],
    unlockHint: '梅塞苔丝线第 4 幕深夜对峙指证环节连续失误达到 3 次。'
  },

  /* ================= 维尔福视角（3 结局） ================= */
  end_vil_confession: {
    id: 'end_vil_confession',
    routeId: 'villefort',
    code: '维尔福 END 01 · 隐藏救赎结局',
    title: '卸袍自白',
    subtitle: '在万众崩塌前亲手摘下法袍，为女儿换回一生清白',
    isBadEnd: false,
    scene: 'sc_villefort_mansion',
    quote: '我用二十三年替法律戴上面具，今日终于以一个父亲的身份面对真相。',
    letterTitle: '致巴黎检察院的辞呈与自白书 · 1838 年秋',
    letterBody: [
      '开庭前夜，你没有销毁欧特伊与 1815 年马赛旧案的卷宗，而是彻夜伏案写下了人生中第一份毫无修饰的供词——不仅承认自己当年为保仕途徇私枉法，更提前安排妥当，将瓦朗蒂娜安全托付给祖父诺瓦蒂埃与马克西米利安。',
      '次日清晨，你亲手摘下象征最高司法权柄的红黑法袍，平静地走进了最高法院议事厅。巴黎舆论哗然，但你听见门外传来的不是嘲笑，而是女儿平安离城的马车铃声。',
      '高墙之内岁月清冷，你却在二十三年来第一次安稳入睡——因为这一次，你没有再出卖任何人。'
    ],
    signature: '前检察官 · 热拉尔·德·维尔福',
    unlockHint: '维尔福线：保持较高良知值、主动查清家宅暗潮保护瓦朗蒂娜，并在重罪法庭前选择坦白自首。'
  },
  end_vil_court_collapse: {
    id: 'end_vil_court_collapse',
    routeId: 'villefort',
    code: '维尔福 END 02 · 原著宿命结局',
    title: '法袍坠地',
    subtitle: '重罪法庭的惊雷击碎假面，二十三载威严毁于一旦',
    isBadEnd: false,
    scene: 'sc_paris_chamber',
    quote: '站在控方席上审判世人的人，终究在聚光灯下听见了自己的罪名。',
    letterTitle: '《巴黎司法纪事》特稿 · 1838 年秋',
    letterBody: [
      '直到走进重罪法庭的那一刻，你仍坚信凭借铁腕与口才足以压制一切质疑。然而当被告席上的年轻人高举欧特伊襁褓残片、高声念出你的姓氏时，整个法庭瞬间沸腾。',
      '你试图拍案怒斥，喉咙却仿佛被二十三年前马赛壁炉的灰烬堵住。旁听席的窃窃私语化作海啸，昔日敬畏你的同僚纷纷移开视线。',
      '走出法院时，你紧紧抱住空无一人的花园方向喃喃自语。那个不可一世的国王首席检察官，永远留在了那座轰然倒塌的法庭里。'
    ],
    signature: '1838 年巴黎重罪法庭旁听记',
    unlockHint: '维尔福线：一路以权术掩盖旧案、坚持登庭控告，最终在法庭上直面贝尼代托的当众揭穿。'
  },
  end_vil_cold_escape: {
    id: 'end_vil_cold_escape',
    routeId: 'villefort',
    code: '维尔福 END 03 · 暗流结局',
    title: '孤影流亡',
    subtitle: '嗅出杀机提前抽身，余生隐姓埋名避于异邦',
    isBadEnd: false,
    scene: 'sc_auteuil_garden',
    quote: '你逃脱了法庭的审判，却永远逃不出欧特伊雨夜的回声。',
    letterTitle: '布鲁塞尔旅馆残页 · 1839 年冬',
    letterBody: [
      '在查觉基督山伯爵步步紧逼的刹那，你凭借老练的司法嗅觉做出最冷酷的决断：连夜动用秘密护照与海外存款，赶在贝尼代托案开庭前悄然辞职出境。',
      '巴黎的丑闻在身后炸响，你却身处比利时的阴雨小城，改换姓氏独居于冷清公寓。无人再认得出昔日炙手可热的首席检察官。',
      '你保住了自由与性命，可每逢雨夜听见院中铁锹声，你总会在惊悸中骤然醒来——真相虽未把你送上审判席，却把你困在了无边孤影里。'
    ],
    signature: '异乡匿名客 · G·V',
    unlockHint: '维尔福线：高权术且提前洞察伯爵身份威胁，在法庭开庭前夜选择弃位秘密出逃。'
  },
  bad_vil_silent_scandal: {
    id: 'bad_vil_silent_scandal',
    routeId: 'villefort',
    code: '维尔福 BAD END',
    title: '暗流失控',
    subtitle: '未能锁定宅邸隐患根源，内外风暴瞬间合围',
    isBadEnd: true,
    scene: 'sc_villefort_mansion',
    quote: '在最该清醒的深夜拿出错误的卷宗，便错失了挽救家人的最后窗口。',
    letterBody: [
      '你在书房里一再误判线索，未能及时拿出直指遗产暗潮的铁证。家庭医生失望地摇头离去，府内流言一夜传遍巴黎政界。',
      '还没等到重罪法庭开庭，司法部紧急停职令便已拍在你的案头……',
      '【提示】点击下方“回溯至抉择前”即可重新出示正确密卷，直指宅邸遗产变更公证！'
    ],
    unlockHint: '维尔福线第 3 幕书房追查指证环节连续失误达到 3 次。'
  },

  /* ================= 丹格拉尔视角（3 结局） ================= */
  end_dan_catacomb_epiphany: {
    id: 'end_dan_catacomb_epiphany',
    routeId: 'danglars',
    code: '丹格拉尔 END 01 · 原著宽恕结局',
    title: '白发孤客',
    subtitle: '散尽五百万法郎买回余生，一夜白头方知人间冷暖',
    isBadEnd: false,
    scene: 'sc_roman_catacomb',
    quote: '当你用最后一万法郎换来一杯清水时，才明白金钱从未买到过安宁。',
    letterTitle: '罗马台伯河畔手记 · 1838 年秋',
    letterBody: [
      '在圣塞巴斯蒂安阴冷的地下石窟里，你亲手签下一张又一张十万法郎的收据，只为换取半只烤鸡与一杯清水。当最后五万法郎被退回手中，阴影里的伯爵轻声念出“爱德蒙·唐泰斯”时，你的双膝终于软倒在青石板上。',
      '他没有取你性命，只留下一句“我饶恕你，如同神明饶恕我”。当你踉跄爬出地窟、俯身照见台伯河水中的倒影时，才惊觉满头黑发已在一夜之间尽数霜白。',
      '银行家男爵死了，活下来的只是一个身揣五万法郎、从此再也不敢轻贱他人性命的苍老旅人。'
    ],
    signature: '罗马河畔的白发过客 · 丹格拉尔',
    unlockHint: '丹格拉尔线：经历交易所风暴与罗马地窟天价试炼，在最后关头低头忏悔、换得伯爵宽宥。'
  },
  end_dan_golden_ruin: {
    id: 'end_dan_golden_ruin',
    routeId: 'danglars',
    code: '丹格拉尔 END 02 · 贪婪结局',
    title: '黄金废墟',
    subtitle: '死抱账本不肯撒手，终被杠杆与执念吞噬',
    isBadEnd: false,
    scene: 'sc_paris_bourse',
    quote: '你把人生写成了一张借贷资产表，却算漏了贪婪本身的利息。',
    letterTitle: '巴黎商事法庭破产公告 · 1838 年秋',
    letterBody: [
      '面对西班牙公债的剧烈震荡与无限信用证的连环兑付，你非但没有及时收手，反而押上全部储户资金与家族声誉做最后一次豪赌。',
      '挤兑潮在黎明前彻底冲垮了丹格拉尔银行的铜门。哪怕逃往罗马地窟，你仍守着残存票据咆哮不肯悔改，直到彻底耗尽一切信用与体面。',
      '昔日宾客盈门的巴黎金库贴满封条，留给后世的，只是一则关于贪欲如何自焚的警世寓言。'
    ],
    signature: '1838 年巴黎交易所清算档案',
    unlockHint: '丹格拉尔线：在交易所高频加杠杆豪赌、执迷不悟且在终局拒绝悔过。'
  },
  end_dan_early_retreat: {
    id: 'end_dan_early_retreat',
    routeId: 'danglars',
    code: '丹格拉尔 END 03 · 隐藏商战结局',
    title: '急流抽身',
    subtitle: '嗅出假电报的致命破绽，弃爵退场换得一线生机',
    isBadEnd: false,
    scene: 'sc_marseille_harbor',
    quote: '最老辣的猎手，懂得在棋盘合拢之前亲手掀翻筹码。',
    letterTitle: '热那亚商船甲板电报 · 1838 年秋',
    letterBody: [
      '凭借多年商海浮沉炼就的敏锐直觉，你在蒙莱里信号塔急报传来的当晚便觉察到异常——全巴黎只有你在短短一周内接连遭遇债券闪崩与无限额兑付，世上哪有这般精准的厄运？',
      '你当机立断停止杠杆抛售，忍痛赔付储户、变卖巴黎豪宅并主动交出男爵银行的控股权，带着女儿欧仁妮的嫁妆与仅存的清白资金，连夜乘船离开法兰西。',
      '虽然半生豪门荣华化为云烟，但当你望见码头远去的灯塔时，背脊仍感到一阵后怕的凉意——因为你知道，那双来自 1815 年的眼睛，曾离你只有一步之遥。'
    ],
    signature: '辞去男爵头衔的旅商 · 丹格拉尔',
    unlockHint: '丹格拉尔线：在交易所保持克制与高警觉值、识破西班牙假电报破绽并选择及时清算止损。'
  },
  bad_dan_bank_run: {
    id: 'bad_dan_bank_run',
    routeId: 'danglars',
    code: '丹格拉尔 BAD END',
    title: '黎明挤兑',
    subtitle: '未能当场拿出做空铁证，银行在众目睽睽下被储户冲垮',
    isBadEnd: true,
    scene: 'sc_paris_bourse',
    quote: '拿不出击中对手要害的凭据，男爵的威严在一刻钟内便碎成齑粉。',
    letterBody: [
      '面对基督山伯爵从容递来的巨额兑付单，你接连拿出的无关凭据引来大厅储户一片哄笑与恐慌。',
      '不到半小时，愤怒的债主撞开铜门涌入大厅，丹格拉尔银行的招牌被当场掀翻……',
      '【提示】点击下方“回溯至抉择前”即可重新出示蒙莱里信号塔抄报，当面撕开假电报黑幕！'
    ],
    unlockHint: '丹格拉尔线第 3 幕挤兑大厅指证环节连续失误达到 3 次。'
  },

  /* ================= 命运交汇终章（1 终极真结局） ================= */
  end_convergence_symphony: {
    id: 'end_convergence_symphony',
    routeId: 'convergence',
    code: '终极真结局 · 命运交汇',
    title: '地中海众生回响',
    subtitle: '四重视角合流 · 执棋者与局中人终在晨光中各自归航',
    isBadEnd: false,
    scene: 'sc_sunrise_sea',
    quote: '同一阵吹过马赛的海风，曾将四个人的命运吹向深渊，也终在二十三年后送来各自的黎明。',
    letterTitle: '1838 年十月五日 · 命运手札终页',
    letterBody: [
      '十月五日的晨光同时照亮了地中海的四处海岸：东方白帆之上，爱德蒙·唐泰斯终于放下重逾千钧的棋盘，与海黛并肩望向无垠海平线；马赛加泰罗尼亚高崖上，梅塞苔丝吹熄了守望二十三年的风灯，眼底重现少女时的清朗。',
      '巴黎最高法院的石阶前，卸下法袍的维尔福最后一次望向女儿离去的马车，明白迟来的承担胜过终身的伪装；罗马台伯河畔，满头霜雪的丹格拉尔收起最后一张账单，第一次认真听见清晨面包店的钟声。',
      '从来没有什么绝对完美的审判者，也没有哪个灵魂生来就注定坠落。当四重罗生门拼合成完整画卷，我们终于读懂大仲马留给世人最深沉的祝福——',
      '愿每一个曾被风暴困住的人，都能穿越漫长黑夜，在等待中守住希望。'
    ],
    signature: '《孤岛归帆》全视角典藏终章',
    unlockHint: '通关任意 2 条及以上角色视角后解锁《命运交汇》隐藏终章并完成终极抉择。'
  }
};

export const ENDING_ORDER: EndingId[] = [
  'end_wait_and_hope',
  'end_lone_arbiter',
  'end_marseille_dream',
  'bad_silent_sea',
  'bad_broken_mask',
  'end_mer_marseille_lantern',
  'end_mer_dawn_reconcile',
  'end_mer_gilded_cage',
  'bad_mer_duel_dawn',
  'end_vil_confession',
  'end_vil_court_collapse',
  'end_vil_cold_escape',
  'bad_vil_silent_scandal',
  'end_dan_catacomb_epiphany',
  'end_dan_golden_ruin',
  'end_dan_early_retreat',
  'bad_dan_bank_run',
  'end_convergence_symphony'
];

export interface FateTraceRule {
  routeId: EndingMeta['routeId'];
  flag: string;
  stage: string;
  summary: string;
}

export const FATE_TRACE_RULES: FateTraceRule[] = [
  // 唐泰斯线关键轨迹
  { routeId: 'dantes', flag: 'oath_strict', stage: '伊夫堡立誓', summary: '你在黑暗囚室立下凛冽誓言，决意让构陷者付出同等代价。' },
  { routeId: 'dantes', flag: 'oath_balanced', stage: '伊夫堡立誓', summary: '你向恩师起誓恩怨分明，绝不辜负昔日伸出援手的善人。' },
  { routeId: 'dantes', flag: 'mask_busoni', stage: '加尔桥客栈', summary: '你披上【布索尼神父】黑袍，借告解威严卸下卡德鲁斯防备。' },
  { routeId: 'dantes', flag: 'mask_sinbad', stage: '加尔桥客栈', summary: '你化身【水手辛巴达】豪爽对饮，从酒桌套出十四年旧闻。' },
  { routeId: 'dantes', flag: 'mask_count_early', stage: '加尔桥客栈', summary: '你以【匿名富商】重金砸开贪婪之口，直接买下旧案口供。' },
  { routeId: 'dantes', flag: 'mask_dantes_raw', stage: '加尔桥客栈', summary: '你不戴伪装直面旧邻，用归来者的压迫感震慑了卡德鲁斯。' },
  { routeId: 'dantes', flag: 'cade_mercy', stage: '处置旧邻', summary: '你赠予钻石并劝诫行善，为怯懦见证者留下一线余地。' },
  { routeId: 'dantes', flag: 'cade_iron', stage: '处置旧邻', summary: '你冷眼留下钻石，任由贪念自行反噬这位怯懦旧邻。' },
  { routeId: 'dantes', flag: 'cade_contract', stage: '处置旧邻', summary: '你让卡德鲁斯签字画押留证，步步为营不留后患。' },
  { routeId: 'dantes', flag: 'save_morrel_julie', stage: '九月五日', summary: '你化名水手辛巴达暗送红丝绸钱袋，无声救下老莫雷尔全家。' },
  { routeId: 'dantes', flag: 'save_morrel_direct', stage: '九月五日', summary: '你以威尔莫勋爵身份亲自递交清偿票据，结交马克西米利安。' },
  { routeId: 'dantes', flag: 'save_morrel_banker', stage: '九月五日', summary: '你托银行当众结清全部债务，替老船主在全城挽回清誉。' },
  { routeId: 'dantes', flag: 'bread_refuse', stage: '面包与盐', summary: '你在莫尔塞夫府冷峻婉拒葡萄，守住地中海古戒。' },
  { routeId: 'dantes', flag: 'bread_soft', stage: '面包与盐', summary: '你在温室轻叹旧规矩不针对无辜者，暗藏未冷的旧情。' },
  { routeId: 'dantes', flag: 'bread_deflect', stage: '面包与盐', summary: '你以加泰罗尼亚旧地名试探，令梅塞苔丝瞬间认出真身。' },
  { routeId: 'dantes', flag: 'mercedes_dream_flag', stage: '决斗前夜', summary: '面对昔日挚爱泣求，你选择放缓布局、与廿三载旧梦和解。' },
  { routeId: 'dantes', flag: 'spared_albert', stage: '决斗前夜', summary: '你答应绝不伤阿尔贝分毫，在最锋利的时刻守住了仁心。' },
  { routeId: 'dantes', flag: 'refused_mercedes', stage: '决斗前夜', summary: '你拒绝为任何人收起锋芒，决意将巴黎棋局冷酷走到底。' },
  { routeId: 'dantes', flag: 'saved_valentine', stage: '维尔福公馆', summary: '你再披布索尼黑袍暗夜施救，为马克西米利安护下瓦朗蒂娜。' },
  { routeId: 'dantes', flag: 'ignored_valentine', stage: '维尔福公馆', summary: '你在秋雨中转身离去，对维尔福家的悲剧冷眼旁观。' },
  { routeId: 'dantes', flag: 'pardoned_danglars', stage: '罗马石窟', summary: '你放走了满头白发的丹格拉尔，终于松开紧握廿三年的执念。' },
  { routeId: 'dantes', flag: 'punished_danglars', stage: '罗马石窟', summary: '你缓缓合上石室铁门，以最铁腕的方式划去最后一个名字。' },
  // 梅塞苔丝线
  { routeId: 'mercedes', flag: 'mer_proved_waiting', stage: '深夜对峙', summary: '你出示 1816 马赛港务回执，证明了苦等十八个月的赤诚。' },
  { routeId: 'mercedes', flag: 'mer_confessed_truth', stage: '坦诚剖白', summary: '你摊开二十三年的误解与伤痛，融化了伯爵眼底的寒冰。' },
  { routeId: 'mercedes', flag: 'mer_abandoned_estate', stage: '清白新生', summary: '你毅然退还莫尔塞夫全部不义家产，携清白重返海畔。' },
  { routeId: 'mercedes', flag: 'mer_kept_cage', stage: '深宅体面', summary: '你选择克制沉默保全家族表面体面，却将自己困于华笼。' },
  // 维尔福线
  { routeId: 'villefort', flag: 'vil_chose_confess', stage: '黎明抉择', summary: '你在开庭前亲手摘下法袍、护送瓦朗蒂娜离城并主动自首。' },
  { routeId: 'villefort', flag: 'vil_chose_court', stage: '黎明抉择', summary: '你执意披袍登庭压制指控，终在重罪法庭直面假面崩塌。' },
  { routeId: 'villefort', flag: 'vil_chose_escape', stage: '黎明抉择', summary: '你提前嗅出杀机连夜弃位出逃，隐姓埋名流亡异乡。' },
  // 丹格拉尔线
  { routeId: 'danglars', flag: 'dan_chose_retreat', stage: '交易所风暴', summary: '你识破假电报破绽，果断赔付储户弃爵退场、急流抽身。' },
  { routeId: 'danglars', flag: 'dan_repented', stage: '罗马石窟', summary: '五百万法郎散尽后你低头忏悔，换得伯爵宽宥与一线余生。' },
  { routeId: 'danglars', flag: 'dan_refused_repent', stage: '罗马石窟', summary: '身陷绝境仍死抱旧账本不肯悔改，终被贪念彻底反噬。' }
];
