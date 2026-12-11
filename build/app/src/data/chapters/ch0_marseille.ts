import { ChapterData } from '../../types/game';

export const ch0_marseille: ChapterData = {
  id: 'ch0',
  order: 0,
  roman: 'PROLOGUE',
  title: '序幕 · 马赛风暴',
  datePlace: 'MARSEILLE · 1815.02.24',
  summary: '“法老号”凯旋之日，嫉妒、私欲与政治野心在阳光灿烂的马赛港悄然合围，将十九岁的爱德蒙·唐泰斯推入深渊。',
  defaultScene: 'sc_marseille_harbor',
  defaultIdentity: 'dantes',
  startNodeId: 'c0_01',
  nodes: {
    c0_01: {
      id: 'c0_01',
      type: 'dialogue',
      scene: 'sc_marseille_harbor',
      narration: true,
      text: '1815 年 2 月 24 日，地中海的阳光洒满马赛港。三桅商船“法老号”缓缓驶入内港，十九岁的大副爱德蒙·唐泰斯站在船头沉稳指挥靠岸。',
      sfx: 'chord',
      next: 'c0_02'
    },
    c0_02: {
      id: 'c0_02',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'warm',
      text: '爱德蒙，好小子！老船长勒克莱尔在航途中病逝，多亏你临危受命把整船货物完好带回。我决定——正式任命你为“法老号”的新船长！',
      next: 'c0_03'
    },
    c0_03: {
      id: 'c0_03',
      type: 'dialogue',
      speaker: '腾格拉尔',
      character: 'danglars',
      mood: 'cold',
      text: '（船上会计腾格拉尔挤上前来，皮笑肉不笑地打断）莫雷尔先生，提拔年轻人自然是好事。不过……唐泰斯擅自在厄尔巴岛停泊了一整天，此事是不是该先向您交代清楚？',
      next: 'c0_choice_danglars'
    },
    c0_choice_danglars: {
      id: 'c0_choice_danglars',
      type: 'choice',
      speaker: '腾格拉尔',
      character: 'danglars',
      mood: 'tense',
      prompt: '腾格拉尔当众借“厄尔巴岛停泊”发难，甲板上水手们纷纷侧目。你打算如何应对？',
      options: [
        {
          id: 'c0_d_honest',
          label: '坦荡直陈：“我是奉老船长临终遗命，去岛上转交一封私人信件，绝无私心。”',
          sublabel: '赤诚坦白',
          delta: { mercy: 5, truth: 1 },
          next: 'c0_04_a'
        },
        {
          id: 'c0_d_sharp',
          label: '当众反问：“腾格拉尔先生，您记了一路账簿，难道漏记了老船长亲签的停靠令？”',
          sublabel: '针锋相对',
          delta: { iron: 6, truth: 1 },
          next: 'c0_04_b'
        },
        {
          id: 'c0_d_calm',
          label: '递交航海日志：“船东随时可核验航程与货损，我愿对每一海里负责。”',
          sublabel: '沉稳务实',
          delta: { truth: 1, mercy: 3 },
          next: 'c0_04_a'
        },
        {
          id: 'c0_d_peace',
          label: '温和圆场：“腾格拉尔先生也是为商行操心，回头我请您去酒馆喝一杯细说。”',
          sublabel: '以柔克刚',
          delta: { mercy: 6 },
          next: 'c0_04_b'
        }
      ]
    },
    c0_04_a: {
      id: 'c0_04_a',
      type: 'dialogue',
      speaker: '皮埃尔·莫雷尔',
      character: 'morrel',
      mood: 'warm',
      text: '（拍拍你的肩，又转向腾格拉尔）好了腾格拉尔，遵守老船长遗命是忠义之举，账目和货物也分毫不差。船长一职不必再议！',
      next: 'c0_05'
    },
    c0_04_b: {
      id: 'c0_04_b',
      type: 'dialogue',
      speaker: '腾格拉尔',
      character: 'danglars',
      mood: 'cold',
      text: '（压低帽檐，皮笑肉不笑地退后半步）唐泰斯船长真是好气度……不过大海风浪多，咱们慢慢瞧。',
      next: 'c0_05'
    },
    c0_05: {
      id: 'c0_05',
      type: 'dialogue',
      narration: true,
      text: '你没有把腾格拉尔眼底的阴翳放在心上，兴冲冲跑回老屋看望年迈的父亲——却见桌上只有半块干硬面包。原来老父为了替你偿还欠邻居裁缝卡德鲁斯的债，自己竟几乎断了炊。',
      next: 'c0_06'
    },
    c0_06: {
      id: 'c0_06',
      type: 'dialogue',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'neutral',
      text: '（恰好撞门进来，搓着手讪笑）哟，爱德蒙发财回来了！老爷子还债可是他自己硬要塞给我的，既然你升了船长，咱们老邻居可得好好喝一杯！',
      next: 'c0_choice_father'
    },
    c0_choice_father: {
      id: 'c0_choice_father',
      type: 'choice',
      speaker: '卡德鲁斯',
      character: 'caderousse',
      mood: 'neutral',
      prompt: '看着消瘦的老父亲与势利却又胆小的邻居卡德鲁斯，你的反应是——',
      options: [
        {
          id: 'c0_f_generous',
          label: '把全部薪俸塞进父亲手里，仍温和邀请卡德鲁斯明日来喝订婚喜酒',
          sublabel: '宽厚念旧',
          delta: { mercy: 6 },
          next: 'c0_07'
        },
        {
          id: 'c0_f_warn',
          label: '叮嘱父亲以后切莫委屈自己，也半开玩笑敲打卡德鲁斯别再紧逼催债',
          sublabel: '护短直爽',
          delta: { iron: 6 },
          next: 'c0_07'
        },
        {
          id: 'c0_f_observe',
          label: '当场替父亲结清余账，顺口打听他最近为何总和腾格拉尔混在酒馆',
          sublabel: '留心察言',
          delta: { truth: 1, iron: 3 },
          next: 'c0_07'
        }
      ]
    },
    c0_07: {
      id: 'c0_07',
      type: 'dialogue',
      narration: true,
      text: '安顿好父亲后，你奔向加泰罗尼亚渔村去见未婚妻梅塞苔丝。远远地，你看见她的表兄、西班牙渔夫费尔南正红着眼拦在她身前。',
      next: 'c0_08'
    },
    c0_08: {
      id: 'c0_08',
      type: 'dialogue',
      speaker: '费尔南 · 蒙德哥',
      character: 'fernand',
      mood: 'tense',
      text: '梅塞苔丝！我从小守在你身边，为什么你眼里永远只有那个水手？如果明天他回不来，你会不会看我一眼？！',
      next: 'c0_09'
    },
    c0_09: {
      id: 'c0_09',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      text: '费尔南，我早已把你当亲兄长。我这一生只爱爱德蒙一个人——啊，爱德蒙！你回来了！',
      next: 'c0_10'
    },
    c0_10: {
      id: 'c0_10',
      type: 'dialogue',
      narration: true,
      text: '梅塞苔丝笑着扑进你的怀里。一旁的费尔南脸色惨白，手指死死攥进掌心，转身冲进了海风呼啸的街巷——正好撞见在拉雷塞尔酒馆里冷笑斟酒的腾格拉尔与醉醺醺的卡德鲁斯。',
      next: 'c0_11'
    },
    c0_11: {
      id: 'c0_11',
      type: 'dialogue',
      speaker: '腾格拉尔',
      character: 'danglars',
      mood: 'cold',
      text: '（酒馆暗角，压低嗓音对失魂落魄的费尔南耳语）别动刀子，蠢货。想让唐泰斯消失，只需要一张纸、一管墨水，和他在厄尔巴岛带回的那封信……卡德鲁斯喝醉了，不会多嘴的。',
      next: 'c0_12'
    },
    c0_12: {
      id: 'c0_12',
      type: 'dialogue',
      narration: true,
      text: '浑然不觉暗箭已发，你在订婚前夜翻出了老船长临终托付的火漆密信，打算婚宴后再顺道托人送往巴黎。',
      next: 'c0_prop_letter'
    },
    c0_prop_letter: {
      id: 'c0_prop_letter',
      type: 'prop',
      prop: {
        id: 'prop_elba_letter',
        kind: 'letter',
        title: '厄尔巴岛托付信',
        subtitle: '老船长临终交付的密封信函',
        dateLabel: '1815 年 2 月 · 厄尔巴岛',
        sealLabel: '点击破印检视信封',
        actionLabel: '收好密信，赴订婚宴',
        body: [
          '爱德蒙：我已无力亲赴巴黎，请代我将此信亲手交予一位故人。',
          '信封正面用浓墨写着收件地址：',
          '“巴黎 · 赫龙街十三号 · 诺瓦蒂埃先生亲启”',
          '——请务必妥善保管，勿交外人。'
        ],
        hotspot: {
          text: '“巴黎 · 赫龙街十三号 · 诺瓦蒂埃先生亲启”',
          hint: '点按高亮收件人信息以铭记细节',
          revealNote: '【已收录密档 E02】你牢牢记住了收件人“诺瓦蒂埃”这个姓氏。'
        }
      },
      grantClue: 'E02',
      delta: { truth: 1 },
      next: 'c0_13'
    },
    c0_13: {
      id: 'c0_13',
      type: 'dialogue',
      speaker: '梅塞苔丝',
      character: 'mercedes',
      mood: 'warm',
      text: '爱德蒙，今天全村的人都来祝贺我们了……可我总觉得心里发紧，幸福来得太满的时候，海风会不会忽然转向？',
      next: 'c0_14'
    },
    c0_14: {
      id: 'c0_14',
      type: 'dialogue',
      narration: true,
      text: '话音未落，酒馆大门轰然被撞开！一队荷枪实弹的宪兵冲进订婚宴席，当着梅塞苔丝与老父的面将你戴上镣铐。席间，费尔南别过脸去，腾格拉尔则假惺惺地摇头叹息。',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c0_15'
    },
    c0_15: {
      id: 'c0_15',
      type: 'dialogue',
      scene: 'sc_villefort_office',
      narration: true,
      text: '与此同时，马赛上流公馆里，年轻气盛的代理检察官热拉尔·德·维尔福正因“波拿巴派的亲生父亲诺瓦蒂埃”而如履薄冰——他急需向王室表忠心，好顺利迎娶侯爵之女、平步青云。',
      next: 'c0_16'
    },
    c0_16: {
      id: 'c0_16',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'neutral',
      text: '（步入审讯室，神色温和得近乎怜悯）唐泰斯先生，我已看过匿名举报，你多半是遭人嫉妒陷害。只要把厄尔巴岛那封信交给我核验，今晚我就放你回去继续订婚宴。',
      next: 'c0_choice_1'
    },
    c0_choice_1: {
      id: 'c0_choice_1',
      type: 'choice',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'tense',
      prompt: '【限时审讯】维尔福伸手索要信件，目光却紧紧锁住你的反应。你会怎么回应？',
      timedSeconds: 24,
      defaultOptionIndex: 0,
      options: [
        {
          id: 'opt_honest',
          label: '坦诚交出信件，相信这位温和的检察官会还我清白',
          sublabel: '赤诚相托',
          delta: { mercy: 6 },
          next: 'c0_17_honest'
        },
        {
          id: 'opt_alert',
          label: '递出前要求核对匿名举报信，同时紧盯他拆信瞬间的神色',
          sublabel: '警觉试探',
          delta: { truth: 1, iron: 5 },
          setFlag: 'noticed_villefort_burn',
          next: 'c0_17_alert'
        },
        {
          id: 'opt_name_morrel',
          label: '搬出船主莫雷尔作保，请求公开审理后再交出私人信函',
          sublabel: '据理力争',
          delta: { iron: 4, truth: 1 },
          next: 'c0_17_alert'
        },
        {
          id: 'opt_plead',
          label: '恳请他体谅今日是自己的订婚宴，允许自己先向梅塞苔丝报个平安',
          sublabel: '情深意切',
          delta: { mercy: 7 },
          next: 'c0_17_honest'
        }
      ]
    },
    c0_17_honest: {
      id: 'c0_17_honest',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'shock',
      text: '（拆信看见“诺瓦蒂埃”三字的刹那，整张脸瞬间惨白如纸）诺瓦蒂埃……赫龙街十三号……你把收件人的名字告诉过任何人吗？！',
      effect: 'flash',
      sfx: 'seal',
      next: 'c0_18'
    },
    c0_17_alert: {
      id: 'c0_17_alert',
      type: 'dialogue',
      speaker: '爱德蒙·唐泰斯',
      character: 'dantes',
      mood: 'tense',
      text: '检察官大人，您看见“诺瓦蒂埃”这个名字时手指在发抖……而且您刚才不肯让我看那封告密信的笔迹，您认识收件人？',
      effect: 'flash',
      sfx: 'seal',
      next: 'c0_17_alert2'
    },
    c0_17_alert2: {
      id: 'c0_17_alert2',
      type: 'dialogue',
      speaker: '热拉尔·德·维尔福',
      character: 'villefort',
      mood: 'cold',
      text: '（猛地将信投入壁炉烈焰，温和假面彻底碎裂）太聪明对你没好处，年轻人。火会烧掉一切麻烦，而你，必须从马赛彻底消失。',
      next: 'c0_18'
    },
    c0_18: {
      id: 'c0_18',
      type: 'dialogue',
      narration: true,
      text: '壁炉火舌吞没了唯一能证明你无辜的信纸。为了保住自己的官袍与锦绣前程，维尔福亲手签下一道“永不公开审理”的密令。',
      next: 'c0_19'
    },
    c0_19: {
      id: 'c0_19',
      type: 'dialogue',
      scene: 'sc_chateau_if',
      narration: true,
      text: '那一夜，押解小船顶着寒风驶向海面孤礁。沉重的铁门在你身后轰然落锁——马赛外海的死牢，伊夫堡，第 34 号囚室。',
      effect: 'shake',
      sfx: 'thunder',
      next: 'c0_end'
    },
    c0_end: {
      id: 'c0_end',
      type: 'chapter_end',
      title: '序幕完 · 风暴骤临',
      epigraph: '“毁掉一个无辜者的，往往不是深仇大恨，而是嫉妒、贪婪与他人的锦绣前程。”',
      nextChapterId: 'ch1'
    }
  }
};
