import { ChapterData } from '../../types/game';

export const conv_ch1: ChapterData = {
  id: 'conv_ch1',
  routeId: 'convergence',
  order: 1,
  roman: '✦ FINALE',
  title: '命运交汇 · 1838 地中海众生回响',
  datePlace: '1838 年 10 月 5 日清晨 · 地中海四岸同时刻',
  summary: '四重视角在此合流。当十月五日的晨光洒满地中海，执棋人与局中人各自迎来了属于自己的回响与终局。',
  defaultScene: 'sc_sunrise_sea',
  defaultIdentity: 'chorus',
  startNodeId: 'cv_01',
  nodes: {
    cv_01: {
      id: 'cv_01',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      narration: true,
      sfx: 'chord',
      text: '1838 年 10 月 5 日清晨六点。同一轮红日跃出地中海的海平线，金红色的光线穿过咸湿海风，同时照亮了四处遥隔千里的海岸与窗台。',
      next: 'cv_02'
    },
    cv_02: {
      id: 'cv_02',
      type: 'dialogue',
      speaker: '法利亚神父的回响',
      character: 'faria',
      mood: 'warm',
      text: '“孩子，你可曾听见？当年我们在伊夫堡阴暗石壁间推演的那场风暴，如今终于走过全部四季。换一双眼睛回望同一段往事，你会看见恨意之外，更辽阔的人间。”',
      next: 'cv_03'
    },
    cv_03: {
      id: 'cv_03',
      type: 'dialogue',
      scene: 'sc_catalan_village',
      locationLabel: '马赛 · 加泰罗尼亚高崖',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      text: '【马赛 · 加泰罗尼亚高崖】梅塞苔丝轻轻吹熄守望了二十三年的铜风灯。海风吹起她素雅的披肩，她望向东方海面上那点渐渐远去的白帆，唇边终于浮现少女时代般清朗的笑意：“一路顺风，爱德蒙。”',
      next: 'cv_04'
    },
    cv_04: {
      id: 'cv_04',
      type: 'dialogue',
      scene: 'sc_villefort_mansion',
      locationLabel: '巴黎 · 晨雾中的长窗',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'sorrow',
      text: '【巴黎 · 晨雾中的长窗】法袍早已卸下，曾经不可一世的检察官安静地看着桌角女儿平安抵港的来信。二十三年前那枚烧毁的火漆终于凉透，迟来的忏悔虽不能抹平旧痕，却让余生第一次有了微光。',
      next: 'cv_05'
    },
    cv_05: {
      id: 'cv_05',
      type: 'dialogue',
      scene: 'sc_roman_catacomb',
      locationLabel: '罗马 · 台伯河畔石桥',
      speaker: '丹格拉尔',
      character: 'danglars',
      mood: 'neutral',
      text: '【罗马 · 台伯河畔】满头霜雪的旅人走过晨光中的石桥，用兜里最后几枚银币买下一块刚出炉的热麦面包。昔日男爵对着河水中苍老的倒影微微一怔，竟第一次觉得——活着本身，便已是无价的恩赐。',
      next: 'cv_06'
    },
    cv_06: {
      id: 'cv_06',
      type: 'dialogue',
      scene: 'sc_sunrise_sea',
      locationLabel: '地中海 · 基督山号白帆',
      speaker: '基督山伯爵',
      character: 'count',
      mood: 'warm',
      secondaryCharacter: 'haydee',
      secondaryMood: 'warm',
      effect: 'gold-flash',
      text: '【地中海 · 基督山号白帆】甲板上，海黛轻挽着他的手臂。爱德蒙·唐泰斯最后一次回望法兰西的海岸线——曾经以为唯有用仇恨才能填平十四年的黑夜，直到走遍四重命运，才明白真正的胜利是重新学会去爱与宽宥。',
      next: 'cv_07'
    },
    cv_07: {
      id: 'cv_07',
      type: 'branch_flag',
      flag: 'conv_has_all_four',
      trueNext: 'cv_08_all',
      falseNext: 'cv_08_partial'
    },
    cv_08_all: {
      id: 'cv_08_all',
      type: 'dialogue',
      speaker: '海黛',
      character: 'haydee',
      mood: 'triumph',
      text: '【✦ 四重视角全达成专属回响】海黛仰首望向晨曦：“你已走完唐泰斯、梅塞苔丝、维尔福与丹格拉尔四重命运——执棋者、守望者、权谋者与贪婪者的悲欢，此刻尽数归于海天一色。”',
      delta: { iron: 20, mercy: 20, truth: 4 },
      next: 'cv_09'
    },
    cv_08_partial: {
      id: 'cv_08_partial',
      type: 'dialogue',
      speaker: '海黛',
      character: 'haydee',
      mood: 'warm',
      text: '海黛轻声道：“每一双眼睛都映照出 1815 年那场风暴的不同切面。若你愿回到命运书架，把尚未开启的视角也一一走完，这幅十九世纪的群像画卷将更加璀璨。”',
      delta: { iron: 12, mercy: 12, truth: 2 },
      next: 'cv_09'
    },
    cv_09: {
      id: 'cv_09',
      type: 'choice',
      speaker: '命运见证者',
      character: 'faria',
      mood: 'warm',
      prompt: '走过重重罗生门，在合上这本《基督山：归来手札》的最后一页前，你想在扉页留下怎样的终极题记？',
      timedSeconds: 28,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'cv_opt_hope',
          label: '“人类全部的智慧，都凝聚在这四个字里——等待与希望。”',
          delta: { mercy: 15, truth: 2 },
          next: 'cv_10'
        },
        {
          id: 'cv_opt_mercy',
          label: '“真相必须被照亮，而仁心，让穿越黑夜的人得以归航。”',
          delta: { iron: 10, mercy: 10, truth: 2 },
          next: 'cv_10'
        },
        {
          id: 'cv_opt_witness',
          label: '“没有谁永远站在棋盘之上；唯有守住良知，才不负风浪人间。”',
          delta: { iron: 15, truth: 2 },
          next: 'cv_10'
        }
      ]
    },
    cv_10: {
      id: 'cv_10',
      type: 'dialogue',
      narration: true,
      effect: 'gold-flash',
      sfx: 'chord',
      text: '海风鼓满洁白的船帆，晨钟在马赛、巴黎与罗马的上空依次敲响。二十三年的漫长回响，终在此刻化作永恒的经典乐章。',
      next: 'cv_end'
    },
    cv_end: {
      id: 'cv_end',
      type: 'chapter_end',
      title: '命运交汇 · 全剧终',
      epigraph: '“等待，并怀抱希望——致敬亚历山大·大仲马，也致敬每一位穿过风暴的见证者。”',
      resolveFinalEnding: true
    }
  }
};
