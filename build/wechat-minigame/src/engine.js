// Pure JS multi-perspective state machine engine mirroring the H5 engine 1:1
(function (root) {
  var SAVE_PREFIX = 'mc_wx_save_v1_';
  var META_KEY = 'mc_wx_meta_v1';

  function getRouteForChapter(chapterId) {
    if (chapterId.indexOf('mer_') === 0) return 'mercedes';
    if (chapterId.indexOf('vil_') === 0) return 'villefort';
    if (chapterId.indexOf('dan_') === 0) return 'danglars';
    if (chapterId.indexOf('conv_') === 0) return 'convergence';
    return 'dantes';
  }

  function createEngine(DATA, runtime, audio) {
    var CHAPTERS = DATA.CHAPTERS;
    var CLUES = DATA.CLUES;
    var ROUTES = DATA.ROUTES;
    var ALL_ROUTE_ORDER = DATA.ALL_ROUTE_ORDER;
    var ACHIEVEMENTS = DATA.ACHIEVEMENTS;
    var ACH_MAP = {};
    for (var i = 0; i < ACHIEVEMENTS.length; i++) {
      ACH_MAP[ACHIEVEMENTS[i].id] = ACHIEVEMENTS[i];
    }

    var screen = 'splash'; // 'splash' | 'title' | 'play' | 'ending'
    var splashStartedAt = Date.now();
    var selectedRoute = 'dantes';
    var showChapterIntro = false;
    var activeEnding = null; // { endingId, retryNodeId? }
    var presentWrongFeedback = null;
    var toast = null; // { kind, title, sub, expiresAt }
    var flashEffect = null; // { kind, expiresAt }

    // Sub-modals & interactive overlays
    var modal = null; // null | 'clues' | 'chapters' | 'endings' | 'rashomon' | 'coffee' | 'hint' | 'favorite' | 'age' | 'privacy'
    var modalRouteTab = 'dantes';
    var modalClueSubTab = 'clues'; // 'clues' | 'people'
    var modalRashomonIdx = 0;
    var modalSelectedClue = null;
    var modalScrollY = 0;
    var fariaHintText = '';
    var coffeeSupportedCount = 0;

    // Typewriter state
    var typedChars = 0;
    var typedNodeKey = '';
    var choiceDeadline = 0;
    var choiceNodeKey = '';

    // Minigame & Prop transient state
    var propOpened = false;
    var mgState = null;

    function loadMeta() {
      var saved = runtime.getStorage(META_KEY) || {};
      var baseChapters = ['ch0', 'mer_ch1', 'vil_ch1', 'dan_ch1'];
      var chSet = {};
      var list = baseChapters.concat(saved.unlockedChapters || []);
      var unlockedChapters = [];
      for (var k = 0; k < list.length; k++) {
        if (!chSet[list[k]] && CHAPTERS[list[k]]) {
          chSet[list[k]] = true;
          unlockedChapters.push(list[k]);
        }
      }
      return {
        unlockedChapters: unlockedChapters,
        unlockedEndings: saved.unlockedEndings || [],
        completedRoutes: saved.completedRoutes || [],
        unlockedRoutes: saved.unlockedRoutes && saved.unlockedRoutes.length ? saved.unlockedRoutes : ['dantes'],
        isFavorited: Boolean(saved.isFavorited),
        shareCount: Number(saved.shareCount || 0),
        privacyAccepted: Boolean(saved.privacyAccepted),
        achievements: saved.achievements || []
      };
    }

    function saveMeta(m) {
      runtime.setStorage(META_KEY, m);
    }

    var meta = loadMeta();

    function scanSaves() {
      var map = {};
      for (var k = 0; k < ALL_ROUTE_ORDER.length; k++) {
        var rid = ALL_ROUTE_ORDER[k];
        var s = runtime.getStorage(SAVE_PREFIX + rid);
        map[rid] = Boolean(s && s.chapterId && CHAPTERS[s.chapterId]);
      }
      return map;
    }

    var routeSaves = scanSaves();

    function createInitialState(chapterId) {
      var ch = CHAPTERS[chapterId] || CHAPTERS.ch0;
      var routeId = ch.routeId || getRouteForChapter(chapterId);
      var seedCluesMap = {
        ch0: [],
        ch1: ['E02'],
        ch2: ['E01', 'E02'],
        ch3: ['E01', 'E02', 'E03', 'E04'],
        ch4: ['E01', 'E02', 'E03', 'E04', 'E05'],
        ch5: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06'],
        ch6: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07'],
        ch7: ['E01', 'E02', 'E03', 'E04', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10'],
        mer_ch1: [],
        mer_ch2: ['M01'],
        mer_ch3: ['M01', 'M02'],
        mer_ch4: ['M01', 'M02', 'M03'],
        vil_ch1: [],
        vil_ch2: ['V01'],
        vil_ch3: ['V01', 'V02'],
        vil_ch4: ['V01', 'V02', 'V03'],
        dan_ch1: [],
        dan_ch2: ['D01'],
        dan_ch3: ['D01', 'D02'],
        dan_ch4: ['D01', 'D02', 'D03'],
        conv_ch1: []
      };
      var seeded = (seedCluesMap[chapterId] || []).slice();
      var startingFrancs = 0;
      if (routeId === 'dantes') {
        startingFrancs =
          chapterId === 'ch0' || chapterId === 'ch1' || chapterId === 'ch2'
            ? 0
            : chapterId === 'ch3'
            ? 5000000
            : 4700000;
      } else if (routeId === 'danglars') {
        startingFrancs =
          chapterId === 'dan_ch1' || chapterId === 'dan_ch2'
            ? 12000
            : chapterId === 'dan_ch3'
            ? 5400000
            : 5000000;
      }

      var baseMercy = routeId === 'dantes' ? (chapterId === 'ch0' ? 0 : 25) : chapterId.indexOf('_ch1') > 0 ? 10 : 20;
      var baseIron = routeId === 'dantes' ? 0 : chapterId.indexOf('_ch1') > 0 ? 10 : 20;
      var flags = {};
      if (chapterId === 'ch7') {
        flags.spared_albert = true;
        flags.saved_valentine = true;
      }
      if (chapterId === 'conv_ch1') {
        flags.conv_has_all_four = meta.completedRoutes.length >= 4;
      }

      if (meta.unlockedChapters.indexOf(chapterId) === -1) {
        meta.unlockedChapters.push(chapterId);
        saveMeta(meta);
      }

      return {
        routeId: routeId,
        chapterId: chapterId,
        nodeId: ch.startNodeId,
        scene: ch.defaultScene,
        identity: ch.defaultIdentity,
        iron: baseIron,
        mercy: baseMercy,
        truth: seeded.length,
        exposure: 0,
        francs: startingFrancs,
        clues: seeded,
        flags: flags,
        lastSafeCheckpoint: {
          chapterId: chapterId,
          nodeId: ch.startNodeId,
          scene: ch.defaultScene,
          identity: ch.defaultIdentity
        }
      };
    }

    var state = createInitialState('ch0');

    function syncWeChatShareContext() {
      if (!runtime.setShareAndFavoriteContext) return;
      var rid = screen === 'title' ? selectedRoute : state.routeId;
      var r = ROUTES[rid] || ROUTES.dantes;
      if (screen === 'ending' && activeEnding && DATA.ENDINGS[activeEnding.endingId]) {
        var end = DATA.ENDINGS[activeEnding.endingId];
        runtime.setShareAndFavoriteContext({
          title: '我在《孤岛归帆》打出了【' + end.title + '】结局，你敢来挑战吗？',
          favTitle: '《孤岛归帆》· ' + end.title,
          imageUrl: 'assets/scenes/' + end.scene + '.jpg',
          query: 'route=' + end.routeId + '&from=share',
          favQuery: 'route=' + end.routeId + '&from=favorite'
        });
      } else {
        runtime.setShareAndFavoriteContext({
          title: '《孤岛归帆》· 以【' + r.shortName + '】视角重走 1815 命运罗生门！',
          favTitle: '《孤岛归帆》· ' + r.shortName + '视角',
          imageUrl: 'assets/scenes/' + (screen === 'play' ? state.scene : r.backdrop) + '.jpg',
          query: 'route=' + rid + '&from=share',
          favQuery: 'route=' + rid + '&from=favorite'
        });
      }
    }

    function applyLaunchInfo(info) {
      if (!info) return;
      if (info.sharedRoute && ROUTES[info.sharedRoute]) {
        selectedRoute = info.sharedRoute;
        if (info.fromShare) {
          showBannerToast(
            'ach',
            '好友邀你开启【' + ROUTES[info.sharedRoute].shortName + '】视角',
            '✦ 来自微信好友的分享'
          );
        }
      }
      if (info.fromFavorite) {
        if (!meta.isFavorited) {
          meta.isFavorited = true;
          saveMeta(meta);
        }
        showBannerToast('ach', '欢迎从我的小程序 / 收藏夹归来', '★ 已为你留存全部手札进度');
      }
      syncWeChatShareContext();
    }

    applyLaunchInfo(runtime.initialLaunch);
    if (runtime.onAppShow) {
      runtime.onAppShow(applyLaunchInfo);
    }

    function getCurrentChapter() {
      return CHAPTERS[state.chapterId] || CHAPTERS.ch0;
    }

    function getCurrentNode() {
      var ch = getCurrentChapter();
      return ch.nodes[state.nodeId] || ch.nodes[ch.startNodeId];
    }

    function showBannerToast(kind, title, sub) {
      toast = {
        kind: kind,
        title: title,
        sub: sub,
        expiresAt: Date.now() + 2600
      };
    }

    function unlockAchievement(achId) {
      if (!achId || !ACH_MAP[achId]) return;
      if (meta.achievements.indexOf(achId) === -1) {
        meta.achievements.push(achId);
        saveMeta(meta);
        audio.playSfx('present_ok');
        showBannerToast('ach', ACH_MAP[achId].title, '名场面成就达成');
      }
    }

    function persistCurrentRun() {
      runtime.setStorage(SAVE_PREFIX + state.routeId, state);
      routeSaves[state.routeId] = true;
      saveMeta(meta);
    }

    function applyDelta(delta, grantClue, setFlag) {
      if (grantClue && CLUES[grantClue] && state.clues.indexOf(grantClue) === -1) {
        state.clues.push(grantClue);
        audio.playSfx('clue');
        runtime.vibrate('medium');
        showBannerToast('clue', CLUES[grantClue].name, '密档已收录 · ' + CLUES[grantClue].code);
      }
      if (setFlag) {
        state.flags[setFlag] = true;
      }
      if (delta) {
        state.iron = Math.max(0, state.iron + (delta.iron || 0));
        state.mercy = Math.max(0, state.mercy + (delta.mercy || 0));
        state.truth = Math.max(0, state.truth + (delta.truth || 0));
        state.exposure = Math.max(0, state.exposure + (delta.exposure || 0));
        state.francs = Math.max(0, state.francs + (delta.francs || 0));
      }
    }

    function initMinigameForNode(node) {
      if (node.type === 'paris_board') {
        mgState = {
          kind: 'paris_board',
          turn: 1,
          maxTurns: node.turns || 4,
          francs: state.francs || 4700000,
          targets: { morcerf: 100, danglars: 100, villefort: 100 },
          used: {},
          log: '选择筹码与策略卡牌，在 4 回合内动摇巴黎三方防线。'
        };
        return;
      }
      if (node.type !== 'minigame') {
        mgState = null;
        return;
      }
      var cfg = node.config;
      if (cfg.kind === 'dig_stealth') {
        mgState = {
          kind: 'dig_stealth',
          progress: 0,
          digging: false,
          guardPhase: 'safe',
          phaseEndAt: Date.now() + 2600,
          caught: 0,
          msg: '走廊寂静无声，按住下方石砖开始掘墙！'
        };
      } else if (cfg.kind === 'clue_board') {
        var pairs = cfg.pairs;
        var shuffledRight = [pairs[2], pairs[0], pairs[3], pairs[1]].filter(Boolean);
        mgState = {
          kind: 'clue_board',
          rightItems: shuffledRight,
          selectedLeft: null,
          matched: [],
          mistakes: 0,
          msg: '点选左侧人物头像，再点右侧对应线索拉起红线。'
        };
      } else if (cfg.kind === 'spot_contradiction') {
        mgState = {
          kind: 'spot_contradiction',
          solved: false,
          mistakes: 0,
          feedback: cfg.hint
        };
      } else if (cfg.kind === 'telegraph_puzzle') {
        mgState = {
          kind: 'telegraph_puzzle',
          arms: [0, 0, 0],
          solved: false
        };
      } else if (cfg.kind === 'treasure_hunt') {
        mgState = {
          kind: 'treasure_hunt',
          phase: 'torch', // 'torch' -> 'lock' -> 'open'
          foundMarks: [],
          torchX: 0.5,
          torchY: 0.5,
          rings: [2, 4, 1],
          turns: 0
        };
      } else if (cfg.kind === 'market_trade') {
        mgState = {
          kind: 'market_trade',
          roundIdx: 0,
          capital: cfg.initialCapital || 6000000,
          history: [cfg.initialCapital || 6000000],
          boldCount: 0,
          cautiousCount: 0,
          roundResult: null,
          finished: false
        };
      }
    }

    function enterCurrentNode() {
      var node = getCurrentNode();
      presentWrongFeedback = null;
      propOpened = false;
      typedChars = 0;
      typedNodeKey = state.chapterId + ':' + state.nodeId;
      choiceDeadline = 0;
      choiceNodeKey = '';
      mgState = null;

      if (node.scene) {
        state.scene = node.scene;
      }
      audio.setThemeForScene(state.scene);

      // Resolve silent branch nodes immediately
      if (node.type === 'branch_flag') {
        var target = state.flags[node.flag] ? node.trueNext : node.falseNext;
        state.nodeId = target;
        enterCurrentNode();
        return;
      }
      if (node.type === 'branch_ending') {
        var resolvedId = resolveFinalEnding();
        var endTarget = (node.routes && node.routes[resolvedId]) || node.fallbackNext;
        state.nodeId = endTarget;
        enterCurrentNode();
        return;
      }

      if (node.type === 'dialogue') {
        if (node.effect) {
          flashEffect = { kind: node.effect, expiresAt: Date.now() + 550 };
          if (node.effect === 'shake') runtime.vibrate('heavy');
        }
        if (node.sfx) audio.playSfx(node.sfx);
        applyDelta(node.delta, node.grantClue, node.setFlag);
        if (node.unlockAchievement) unlockAchievement(node.unlockAchievement);
      } else if (node.type === 'identity_switch') {
        state.identity = node.identity;
        audio.playSfx('identity');
      } else if (node.type === 'choice' || node.type === 'present_evidence') {
        state.lastSafeCheckpoint = {
          chapterId: state.chapterId,
          nodeId: node.id,
          scene: state.scene,
          identity: state.identity
        };
        if (node.type === 'choice' && node.timedSeconds) {
          choiceDeadline = Date.now() + node.timedSeconds * 1000;
          choiceNodeKey = typedNodeKey;
        }
      } else if (node.type === 'minigame' || node.type === 'paris_board') {
        initMinigameForNode(node);
      } else if (node.type === 'bad_end') {
        audio.playSfx('present_fail');
        runtime.vibrate('heavy');
        if (meta.unlockedEndings.indexOf(node.endingId) === -1) {
          meta.unlockedEndings.push(node.endingId);
          saveMeta(meta);
        }
        activeEnding = { endingId: node.endingId, retryNodeId: node.retryNodeId };
        screen = 'ending';
        modalScrollY = 0;
        return;
      }

      persistCurrentRun();
      syncWeChatShareContext();
    }

    function isRouteFullUnlocked(routeId) {
      if (routeId === 'dantes' || routeId === 'convergence') return true;
      return (meta.unlockedRoutes || []).indexOf(routeId) !== -1;
    }

    function unlockFullRoute(routeId) {
      if (!meta.unlockedRoutes) meta.unlockedRoutes = ['dantes'];
      if (meta.unlockedRoutes.indexOf(routeId) === -1) {
        meta.unlockedRoutes.push(routeId);
        saveMeta(meta);
      }
      var r = ROUTES[routeId];
      showBannerToast('ach', (r ? r.shortName : '') + '全 4 幕已永久解锁', '✦ 典藏视角礼遇开启');
    }

    function getFariaHintForCurrentNode() {
      var node = getCurrentNode();
      if (node.type === 'present_evidence') {
        var names = [];
        for (var k = 0; k < (node.expectedClueIds || []).length; k++) {
          var cl = CLUES[node.expectedClueIds[k]];
          if (cl) names.push('【' + cl.name + '】');
        }
        return '法利亚神父低声指点：“不要被表象迷惑，直接翻开密档手札出示 ' + (names.join(' 或 ') || '关键旧证') + '，便能一击击穿对方防线！”';
      }
      if (node.type === 'minigame' && node.config) {
        if (node.config.kind === 'spot_contradiction') {
          var lieSeg = null;
          for (var s = 0; s < node.config.segments.length; s++) {
            if (node.config.segments[s].isLie) lieSeg = node.config.segments[s];
          }
          return '法利亚神父低声指点：“仔细看对方说到——『' + (lieSeg ? lieSeg.text.slice(0, 26) + '…' : '前后矛盾之处') + '』那一段，正是致命破绽！”';
        }
        if (node.config.kind === 'telegraph_puzzle') {
          return '法利亚神父低声指点：“三组信号臂杆的正确角度依次为：' + node.config.codeHints.join(' → ') + '。”';
        }
        if (node.config.kind === 'clue_board') {
          var firstUnmatched = null;
          for (var p = 0; p < node.config.pairs.length; p++) {
            if (!mgState || mgState.matched.indexOf(node.config.pairs[p].leftId) === -1) {
              firstUnmatched = node.config.pairs[p];
              break;
            }
          }
          if (firstUnmatched) {
            return '法利亚神父低声指点：“先将【' + firstUnmatched.leftLabel + '】与【' + firstUnmatched.rightLabel.slice(0, 18) + '…】连上线吧！”';
          }
        }
      }
      return '法利亚神父微笑道：“保持冷静与耐心——等待与希望，答案就在你方才读过的线索之中。”';
    }
    function resolveFinalEnding() {
      var rid = state.routeId;
      var mercy = state.mercy;
      var iron = state.iron;
      var truth = state.truth;
      var flags = state.flags;

      if (rid === 'mercedes') {
        if (flags.mer_confessed_truth && iron >= 30 && truth >= 3) return 'end_mer_dawn_reconcile';
        if (flags.mer_kept_cage || (mercy > iron + 15 && !flags.mer_abandoned_estate)) return 'end_mer_gilded_cage';
        return 'end_mer_marseille_lantern';
      }
      if (rid === 'villefort') {
        if (flags.vil_chose_confess) return 'end_vil_confession';
        if (flags.vil_chose_escape) return 'end_vil_cold_escape';
        return 'end_vil_court_collapse';
      }
      if (rid === 'danglars') {
        if (flags.dan_chose_retreat) return 'end_dan_early_retreat';
        if (flags.dan_refused_repent || (iron > mercy + 20 && !flags.dan_repented)) return 'end_dan_golden_ruin';
        return 'end_dan_catacomb_epiphany';
      }
      if (rid === 'convergence') return 'end_convergence_symphony';

      if (flags.mercedes_dream_flag && flags.saved_valentine && mercy >= 55) return 'end_marseille_dream';
      if (mercy >= 50 && flags.spared_albert && flags.saved_valentine && flags.pardoned_danglars && truth >= 6) {
        return 'end_wait_and_hope';
      }
      if (iron > mercy || !flags.saved_valentine || !flags.spared_albert) return 'end_lone_arbiter';
      return 'end_wait_and_hope';
    }

    function startChapter(chapterId) {
      audio.unlock();
      audio.playSfx('chord');
      state = createInitialState(chapterId);
      selectedRoute = state.routeId;
      activeEnding = null;
      modal = null;
      showChapterIntro = true;
      screen = 'play';
      audio.setThemeForScene(state.scene);
      persistCurrentRun();
      syncWeChatShareContext();
    }

    function startRoute(routeId) {
      var r = ROUTES[routeId] || ROUTES.dantes;
      startChapter(r.chapters[0]);
    }

    function continueRoute(routeId) {
      audio.unlock();
      var saved = runtime.getStorage(SAVE_PREFIX + routeId);
      if (saved && saved.chapterId && CHAPTERS[saved.chapterId]) {
        audio.playSfx('tap');
        state = saved;
        selectedRoute = routeId;
        activeEnding = null;
        modal = null;
        showChapterIntro = false;
        screen = 'play';
        enterCurrentNode();
      } else {
        startRoute(routeId);
      }
    }

    function dismissChapterIntro() {
      audio.unlock();
      audio.playSfx('tap');
      showChapterIntro = false;
      enterCurrentNode();
    }

    function advanceDialogue() {
      audio.unlock();
      var node = getCurrentNode();
      if (node.type === 'dialogue') {
        if (typedChars < node.text.length) {
          typedChars = node.text.length;
          return;
        }
        audio.playSfx('tap');
        state.nodeId = node.next;
        enterCurrentNode();
      } else if (node.type === 'identity_switch') {
        audio.playSfx('tap');
        state.nodeId = node.next;
        enterCurrentNode();
      }
    }

    function completeProp() {
      var node = getCurrentNode();
      if (node.type !== 'prop') return;
      audio.playSfx('paper');
      applyDelta(node.delta, node.grantClue, node.setFlag);
      if (node.unlockAchievement) unlockAchievement(node.unlockAchievement);
      state.nodeId = node.next;
      enterCurrentNode();
    }

    function selectChoice(opt) {
      audio.unlock();
      audio.playSfx('tap');
      runtime.vibrate('light');
      var alreadyVisited = Boolean(opt.visitedFlag && state.flags[opt.visitedFlag]);
      applyDelta(alreadyVisited ? null : opt.delta, opt.grantClue, opt.setFlag);
      if (opt.visitedFlag) state.flags[opt.visitedFlag] = true;
      if (opt.unlockAchievement) unlockAchievement(opt.unlockAchievement);
      state.nodeId = opt.next;
      enterCurrentNode();
    }

    function presentEvidence(clueId) {
      var node = getCurrentNode();
      if (node.type !== 'present_evidence') return false;
      var ok = node.expectedClueIds.indexOf(clueId) !== -1;
      modal = null;
      if (ok) {
        audio.playSfx('present_ok');
        flashEffect = { kind: 'gold-flash', expiresAt: Date.now() + 550 };
        presentWrongFeedback = null;
        applyDelta(node.onSuccessDelta, null, node.onSuccessFlag);
        state.nodeId = node.successNext;
        enterCurrentNode();
        return true;
      }
      audio.playSfx('present_fail');
      runtime.vibrate('heavy');
      flashEffect = { kind: 'shake', expiresAt: Date.now() + 550 };
      state.exposure += 1;
      if (node.failBadEndId && state.exposure >= 3) {
        if (meta.unlockedEndings.indexOf(node.failBadEndId) === -1) {
          meta.unlockedEndings.push(node.failBadEndId);
          saveMeta(meta);
        }
        activeEnding = { endingId: node.failBadEndId, retryNodeId: node.id };
        screen = 'ending';
        modalScrollY = 0;
        return false;
      }
      presentWrongFeedback = node.wrongFeedback;
      persistCurrentRun();
      return false;
    }

    function completeMinigame(res) {
      var node = getCurrentNode();
      if (node.type === 'minigame') {
        if (res && res.achievementId) unlockAchievement(res.achievementId);
        var merged = {
          iron: ((node.delta && node.delta.iron) || 0) + ((res && res.statDelta && res.statDelta.iron) || 0),
          mercy: ((node.delta && node.delta.mercy) || 0) + ((res && res.statDelta && res.statDelta.mercy) || 0),
          truth:
            ((node.delta && node.delta.truth) || 0) +
            ((res && res.statDelta && res.statDelta.truth) || 0) +
            (res && res.perfect ? 1 : 0),
          francs: ((node.delta && node.delta.francs) || 0) + ((res && res.statDelta && res.statDelta.francs) || 0)
        };
        applyDelta(merged, node.grantClue, node.setFlag);
        if (res && res.setFlag) state.flags[res.setFlag] = true;
        state.nodeId = node.next;
        enterCurrentNode();
      } else if (node.type === 'paris_board') {
        unlockAchievement('ach_paris_strategist');
        if (res && res.statDelta) applyDelta(res.statDelta, null, null);
        state.nodeId = node.next;
        enterCurrentNode();
      }
    }

    function advanceChapterEnd() {
      var node = getCurrentNode();
      if (node.type !== 'chapter_end') return;
      if (node.resolveFinalEnding) {
        var endingId = resolveFinalEnding();
        if (endingId === 'end_wait_and_hope') unlockAchievement('ach_wait_and_hope');
        if (endingId === 'end_convergence_symphony') unlockAchievement('ach_rashomon_master');
        audio.playSfx('chord');
        if (meta.unlockedEndings.indexOf(endingId) === -1) {
          meta.unlockedEndings.push(endingId);
        }
        if (state.routeId !== 'convergence' && meta.completedRoutes.indexOf(state.routeId) === -1) {
          meta.completedRoutes.push(state.routeId);
        }
        saveMeta(meta);
        activeEnding = { endingId: endingId };
        screen = 'ending';
        modalScrollY = 0;
        syncWeChatShareContext();
        return;
      }
      if (node.nextChapterId && CHAPTERS[node.nextChapterId]) {
        var nextCh = CHAPTERS[node.nextChapterId];
        audio.playSfx('seal');
        if (meta.unlockedChapters.indexOf(nextCh.id) === -1) {
          meta.unlockedChapters.push(nextCh.id);
          saveMeta(meta);
        }
        state.chapterId = nextCh.id;
        state.nodeId = nextCh.startNodeId;
        state.scene = nextCh.defaultScene;
        state.exposure = Math.min(state.exposure, 1);
        showChapterIntro = true;
        persistCurrentRun();
      }
    }

    function retryFromBadEnd() {
      audio.playSfx('tap');
      var targetNode =
        (activeEnding && activeEnding.retryNodeId) ||
        (state.lastSafeCheckpoint && state.lastSafeCheckpoint.nodeId) ||
        getCurrentChapter().startNodeId;
      state.nodeId = targetNode;
      state.exposure = 0;
      activeEnding = null;
      screen = 'play';
      enterCurrentNode();
    }

    function returnToTitle() {
      audio.playSfx('tap');
      routeSaves = scanSaves();
      modal = null;
      screen = 'title';
      audio.setThemeForScene((ROUTES[selectedRoute] || ROUTES.dantes).backdrop);
    }

    function finishSplash() {
      if (screen !== 'splash') return;
      screen = 'title';
      if (!meta.privacyAccepted) {
        modal = 'privacy';
      }
      syncWeChatShareContext();
    }

    function acceptPrivacy() {
      meta.privacyAccepted = true;
      saveMeta(meta);
      modal = null;
      audio.unlock();
      audio.playSfx('seal');
    }

    function rejectPrivacy() {
      if (typeof wx !== 'undefined' && typeof wx.exitMiniProgram === 'function') {
        try {
          wx.exitMiniProgram();
          return;
        } catch (e) {}
      }
      runtime.showToast('同意隐私指引后方可开启手札体验');
    }

    function tick(dtMs) {
      var now = Date.now();
      if (toast && now > toast.expiresAt) toast = null;
      if (flashEffect && now > flashEffect.expiresAt) flashEffect = null;

      if (screen === 'splash') {
        if (now - splashStartedAt >= 2200) {
          finishSplash();
        }
        return;
      }

      if (screen === 'play' && !showChapterIntro && !modal) {
        var node = getCurrentNode();
        if (node.type === 'dialogue') {
          if (typedChars < node.text.length) {
            typedChars = Math.min(node.text.length, typedChars + dtMs * 0.048);
          }
        } else if (node.type === 'choice' && choiceDeadline > 0 && now >= choiceDeadline) {
          choiceDeadline = 0;
          var idx = node.defaultOptionIndex || 0;
          var fallbackOpt = node.options[idx] || node.options[0];
          if (fallbackOpt) selectChoice(fallbackOpt);
        } else if (node.type === 'minigame' && mgState && mgState.kind === 'dig_stealth') {
          if (mgState.progress < 100) {
            if (now >= mgState.phaseEndAt) {
              if (mgState.guardPhase === 'safe') {
                mgState.guardPhase = 'warning';
                mgState.phaseEndAt = now + 1300;
                mgState.msg = '⚠ 铁门外传来靴声——快松手装睡！';
                audio.playSfx('tap');
              } else if (mgState.guardPhase === 'warning') {
                mgState.guardPhase = 'inspect';
                mgState.phaseEndAt = now + 1900;
                mgState.msg = '🔦 狱卒提灯贴窗巡视中！千万别动！';
              } else {
                mgState.guardPhase = 'safe';
                mgState.phaseEndAt = now + 2600;
                mgState.msg = '走廊寂静无声，可以放心掘墙！';
              }
            }
            if (mgState.digging) {
              if (mgState.guardPhase === 'inspect') {
                mgState.digging = false;
                mgState.caught += 1;
                mgState.progress = Math.max(0, mgState.progress - 15);
                mgState.msg = '❗ 惊动狱卒！被迫停手掩埋碎石 (-15%)';
                audio.playSfx('present_fail');
                runtime.vibrate('heavy');
              } else {
                mgState.progress = Math.min(100, mgState.progress + dtMs * 0.036);
                if (mgState.progress >= 100) {
                  mgState.digging = false;
                  mgState.msg = '✓ 石块骤然松动！一道暖光透了进来！';
                  audio.playSfx('present_ok');
                }
              }
            }
          }
        }
      }
    }

    return {
      getScreen: function () { return screen; },
      getSelectedRoute: function () { return selectedRoute; },
      setSelectedRoute: function (rid) {
        selectedRoute = rid;
        audio.setThemeForScene((ROUTES[rid] || ROUTES.dantes).backdrop);
        syncWeChatShareContext();
      },
      getRouteSaves: function () { return routeSaves; },
      getMeta: function () { return meta; },
      getState: function () { return state; },
      getCurrentChapter: getCurrentChapter,
      getCurrentNode: getCurrentNode,
      isShowChapterIntro: function () { return showChapterIntro; },
      getActiveEnding: function () { return activeEnding; },
      getPresentWrongFeedback: function () { return presentWrongFeedback; },
      getToast: function () { return toast; },
      getFlashEffect: function () { return flashEffect; },
      getTypedText: function () {
        var n = getCurrentNode();
        if (n.type !== 'dialogue') return '';
        return n.text.slice(0, Math.floor(typedChars));
      },
      isTypingDone: function () {
        var n = getCurrentNode();
        return n.type !== 'dialogue' || typedChars >= n.text.length;
      },
      getChoiceRemainingRatio: function () {
        var n = getCurrentNode();
        if (n.type !== 'choice' || !n.timedSeconds || !choiceDeadline) return null;
        var remain = Math.max(0, choiceDeadline - Date.now());
        return {
          ratio: remain / (n.timedSeconds * 1000),
          seconds: Math.ceil(remain / 1000)
        };
      },
      getModal: function () { return modal; },
      openModal: function (kind, defaultTab) {
        modal = kind;
        modalScrollY = 0;
        if (defaultTab) modalRouteTab = defaultTab;
        if (kind === 'clues') {
          modalClueSubTab = 'clues';
          var pool = (ROUTES[state.routeId] || ROUTES.dantes).clueIds || [];
          var owned = pool.filter(function (id) { return state.clues.indexOf(id) !== -1; });
          modalSelectedClue = owned[owned.length - 1] || null;
        }
      },
      closeModal: function () { modal = null; modalScrollY = 0; },
      getModalRouteTab: function () { return modalRouteTab; },
      setModalRouteTab: function (t) { modalRouteTab = t; modalScrollY = 0; },
      getModalClueSubTab: function () { return modalClueSubTab; },
      setModalClueSubTab: function (t) { modalClueSubTab = t; modalScrollY = 0; },
      getModalRashomonIdx: function () { return modalRashomonIdx; },
      setModalRashomonIdx: function (idx) { modalRashomonIdx = idx; modalScrollY = 0; },
      getModalSelectedClue: function () { return modalSelectedClue; },
      setModalSelectedClue: function (id) { modalSelectedClue = id; },
      getModalScrollY: function () { return modalScrollY; },
      addModalScrollY: function (dy, maxScroll) {
        modalScrollY = Math.max(0, Math.min(maxScroll || 0, modalScrollY + dy));
      },
      isRouteFullUnlocked: isRouteFullUnlocked,
      unlockFullRoute: unlockFullRoute,
      openFariaHint: function () {
        fariaHintText = getFariaHintForCurrentNode();
        modal = 'hint';
        modalScrollY = 0;
      },
      getFariaHintText: function () { return fariaHintText; },
      recordCoffeeSupport: function () {
        coffeeSupportedCount += 1;
        showBannerToast('ach', '感谢请喝马赛咖啡！', '☕ 你的心意已收到');
      },
      getCoffeeSupportedCount: function () { return coffeeSupportedCount; },
      markFavoritedManually: function () {
        if (!meta.isFavorited) {
          meta.isFavorited = true;
          saveMeta(meta);
        }
        showBannerToast('ach', '已记录收藏！下拉微信随时续读', '★ 我的小程序 / 收藏夹');
      },
      recordShareAction: function () {
        meta.shareCount = (meta.shareCount || 0) + 1;
        saveMeta(meta);
        syncWeChatShareContext();
      },
      finishSplash: finishSplash,
      acceptPrivacy: acceptPrivacy,
      rejectPrivacy: rejectPrivacy,
      syncWeChatShareContext: syncWeChatShareContext,
      isPropOpened: function () { return propOpened; },
      setPropOpened: function (v) { propOpened = v; },
      getMgState: function () { return mgState; },
      startChapter: startChapter,
      startRoute: startRoute,
      continueRoute: continueRoute,
      dismissChapterIntro: dismissChapterIntro,
      advanceDialogue: advanceDialogue,
      completeProp: completeProp,
      selectChoice: selectChoice,
      presentEvidence: presentEvidence,
      completeMinigame: completeMinigame,
      advanceChapterEnd: advanceChapterEnd,
      retryFromBadEnd: retryFromBadEnd,
      returnToTitle: returnToTitle,
      tick: tick
    };
  }

  var api = { createEngine: createEngine };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_ENGINE = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
