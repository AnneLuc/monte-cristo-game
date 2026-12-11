import { EndingId, EndingMeta } from '../types/game';

export const ENDINGS: Record<EndingId, EndingMeta> = {
  end_wait_and_hope: {
    id: 'end_wait_and_hope',
    code: 'END 01 · 真结局',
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
    unlockHint: '较高仁心、揭露足够真相，并选择保全阿尔贝、暗中救下瓦朗蒂娜且最终饶过腾格拉尔。'
  },
  end_lone_arbiter: {
    id: 'end_lone_arbiter',
    code: 'END 02 · 暗黑结局',
    title: '孤峰裁决者',
    subtitle: '棋局大获全胜，人间再无故交',
    isBadEnd: false,
    scene: 'sc_monte_cristo_cave',
    quote: '你赢下了每一场交锋，却也亲手熄灭了最后一盏回家的灯。',
    letterTitle: '基督山岛独白 · 1838 年深秋',
    letterBody: [
      '巴黎的流言终于渐渐平息。莫尔塞夫的徽章蒙尘，维尔福的法袍坠地，腾格拉尔的金库化作泡影。',
      '二十三年前拉雷塞尔酒馆里的那场阴谋，每一笔账都已分毫不差地清算完毕。没有宽容，也没有退让。',
      '然而当夜风掠过基督山空旷的大理石长廊，你才惊觉身旁再无一人相伴。恩人的儿子默然告别，昔日爱人远走他乡。你成了无懈可击的伯爵，却再也找不回十九岁那年在马赛海风里微笑的少年。'
    ],
    signature: '孤岛执棋人 · 基督山伯爵',
    unlockHint: '以铁腕立场推进清算，在关键道德试炼中拒绝退让或袖手旁观。'
  },
  end_marseille_dream: {
    id: 'end_marseille_dream',
    code: 'END 03 · 隐藏结局',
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
    unlockHint: '在第五章梅塞苔丝之夜动摇并选择放下布局，同时维持高仁心并救下瓦朗蒂娜。'
  },
  bad_silent_sea: {
    id: 'bad_silent_sea',
    code: 'BAD END 01',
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
    unlockHint: '第 2 章裹尸袋沉海逃生环节连续失误或超时。'
  },
  bad_broken_mask: {
    id: 'bad_broken_mask',
    code: 'BAD END 02',
    title: '棋局失算',
    subtitle: '假面过早裂开，三方权贵联手反扑',
    isBadEnd: true,
    scene: 'sc_paris_chamber',
    quote: '在对质尚未集齐铁证前便暴露破绽，是最致命的棋步。',
    letterBody: [
      '接连的失言与错误的指证引起了维尔福与腾格拉尔的高度警觉。不等你展开下一轮布局，警察厅与议会便联手将“神秘伯爵”的真实来历翻了个底朝天。',
      '一纸驱逐令与伪造的旧案指控迅速落锤，你被迫连夜撤离巴黎，二十三年的筹谋功亏一篑……',
      '【提示】点击下方“回溯至抉择前”即可清空破绽、重新出示正确证物！'
    ],
    unlockHint: '在巴黎对质或身份潜行环节累计破绽达到 3 点。'
  }
};

export const ENDING_ORDER: EndingId[] = [
  'end_wait_and_hope',
  'end_lone_arbiter',
  'end_marseille_dream',
  'bad_silent_sea',
  'bad_broken_mask'
];
