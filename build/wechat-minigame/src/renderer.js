// Complete pure Canvas 2D renderer & touch hit-region dispatcher for WeChat Mini Game
(function (root) {
  var SCENE_LABELS = {
    sc_marseille_harbor: '马赛港 · 地中海',
    sc_catalan_village: '马赛 · 加泰罗尼亚海崖渔村',
    sc_villefort_office: '马赛司法署 · 审讯室',
    sc_villefort_mansion: '巴黎 · 圣奥诺雷街维尔福公馆',
    sc_chateau_if: '伊夫堡 · 第 34 号囚室',
    sc_stormy_sea: '地中海 · 暴风夜海',
    sc_monte_cristo_cave: '基督山岛 · 斯帕达宝藏洞窟',
    sc_morrel_study: '马赛 · 莫雷尔商行书房',
    sc_auteuil_garden: '巴黎郊外 · 欧特伊庄园夜宴',
    sc_paris_chamber: '巴黎 · 贵族院与重罪法庭',
    sc_paris_bourse: '巴黎 · 丹格拉尔银行与交易所',
    sc_mercedes_night: '巴黎 · 烛影深夜书房',
    sc_roman_catacomb: '罗马郊外 · 地下石室',
    sc_sunrise_sea: '地中海 · 十月五日破晓'
  };

  var MOOD_LABELS = {
    neutral: '',
    warm: '温情',
    tense: '紧绷',
    shock: '震惊',
    cold: '冷峻',
    sorrow: '哀恸',
    triumph: '锋芒'
  };

  function createRenderer(runtime, UI, OVERLAYS, DATA, engine, audio, ads) {
    var W = runtime.width;
    var H = runtime.height;
    var ctx = runtime.ctx;
    var particles = UI.createParticles(W, H, 28);
    var hits = [];
    var activeScrollMax = 0;

    // Pointer interaction (tap + drag scroll + press/release for hold-to-dig)
    var downPt = null;
    var lastPt = null;
    var movedDist = 0;
    var activePressHit = null;

    runtime.onPointer('down', function (pt) {
      audio.unlock();
      downPt = pt;
      lastPt = pt;
      movedDist = 0;
      activePressHit = null;
      for (var i = hits.length - 1; i >= 0; i--) {
        var h = hits[i];
        if (pt.x >= h.x && pt.x <= h.x + h.w && pt.y >= h.y && pt.y <= h.y + h.h) {
          if (h.onDown) {
            activePressHit = h;
            h.onDown(pt);
          }
          break;
        }
      }
    });

    runtime.onPointer('move', function (pt) {
      if (pt.wheelDeltaY && activeScrollMax > 0) {
        engine.addModalScrollY(pt.wheelDeltaY * 0.45, activeScrollMax);
        return;
      }
      if (!lastPt) return;
      var dy = lastPt.y - pt.y;
      movedDist += Math.abs(pt.x - lastPt.x) + Math.abs(dy);
      if (activeScrollMax > 0 && Math.abs(dy) > 0.5) {
        engine.addModalScrollY(dy, activeScrollMax);
      }
      lastPt = pt;
    });

    runtime.onPointer('up', function (pt) {
      if (activePressHit && activePressHit.onUp) {
        activePressHit.onUp(pt);
      }
      activePressHit = null;
      var tapThreshold = activeScrollMax > 0 ? 18 : 28;
      if (downPt && movedDist < tapThreshold) {
        var matched = false;
        for (var i = hits.length - 1; i >= 0; i--) {
          var h = hits[i];
          if (pt.x >= h.x && pt.x <= h.x + h.w && pt.y >= h.y && pt.y <= h.y + h.h) {
            if (h.onTap) h.onTap(pt);
            matched = true;
            break;
          }
        }
        // Fallback to touch-down coordinate if finger drifted slightly on release (HarmonyOS high-Hz touch)
        if (!matched) {
          for (var j = hits.length - 1; j >= 0; j--) {
            var h2 = hits[j];
            if (downPt.x >= h2.x && downPt.x <= h2.x + h2.w && downPt.y >= h2.y && downPt.y <= h2.y + h2.h) {
              if (h2.onTap) h2.onTap(downPt);
              break;
            }
          }
        }
      }
      downPt = null;
      lastPt = null;
    });

    runtime.onPointer('cancel', function () {
      if (activePressHit && activePressHit.onUp) {
        activePressHit.onUp({ x: 0, y: 0 });
      }
      activePressHit = null;
      downPt = null;
      lastPt = null;
    });

    function drawBackdrop(sceneId) {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, W, H);
      var img = runtime.getImage('assets/scenes/' + sceneId + '.jpg');
      if (img) {
        UI.drawCoverImage(ctx, img, 0, 0, W, H, false);
      }
      var vig = ctx.createLinearGradient(0, 0, 0, H);
      vig.addColorStop(0, 'rgba(8, 12, 22, 0.45)');
      vig.addColorStop(0.45, 'rgba(8, 12, 22, 0.14)');
      vig.addColorStop(1, 'rgba(8, 12, 22, 0.82)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
      UI.updateAndDrawParticles(ctx, particles, W, H, sceneId);
    }

    function drawPortraitArch(charId, mood, x, y, w, h, dimmed, hideNameplate) {
      var meta = DATA.CHARACTERS[charId];
      if (!meta) return;
      var img = runtime.getImage('assets/portraits/' + charId + '.jpg');
      ctx.save();
      UI.drawArchPath(ctx, x, y, w, h, 18);
      ctx.fillStyle = '#0f1625';
      ctx.fill();
      ctx.clip();
      if (img) {
        UI.drawCoverImage(ctx, img, x, y, w, h, true);
      }
      if (dimmed) {
        ctx.fillStyle = 'rgba(8, 11, 20, 0.42)';
        ctx.fillRect(x, y, w, h);
      }
      if (!hideNameplate) {
        var ng = ctx.createLinearGradient(0, y + h - 42, 0, y + h);
        ng.addColorStop(0, 'rgba(8,12,22,0)');
        ng.addColorStop(1, 'rgba(8,12,22,0.92)');
        ctx.fillStyle = ng;
        ctx.fillRect(x, y + h - 42, w, 42);
      }
      ctx.restore();

      UI.drawArchPath(ctx, x, y, w, h, 18);
      ctx.strokeStyle = dimmed ? 'rgba(212, 175, 106, 0.45)' : meta.accentColor || '#d4af6a';
      ctx.lineWidth = dimmed ? 1.5 : 2.2;
      ctx.stroke();

      if (!hideNameplate) {
        var moodTag = MOOD_LABELS[mood || 'neutral'];
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dimmed ? '#cfc7b7' : '#fff3db';
        ctx.font = '700 ' + (dimmed ? 10 : 11.5) + 'px "PingFang SC", sans-serif';
        ctx.fillText(meta.name + (!dimmed && moodTag ? ' · ' + moodTag : ''), x + w / 2, y + h - 14);
      }
    }

    function drawCadpa12Badge(x, y, w, h, onTap) {
      // Official CADPA (T/CADPA 1-2021) 12+ blue badge: blue body with CADPA + 12+, white bottom bar "适龄提示"
      var r = 6;
      var footerH = Math.round(h * 0.28);
      ctx.save();
      UI.drawRoundRect(ctx, x, y, w, h, r);
      ctx.fillStyle = '#0071bc';
      ctx.fill();
      ctx.clip();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y + h - footerH, w, footerH);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.font = '700 ' + Math.max(7, Math.round(w * 0.16)) + 'px Arial, sans-serif';
      ctx.fillText('CADPA', x + w / 2, y + Math.round((h - footerH) * 0.24));

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 ' + Math.round(w * 0.42) + 'px Arial, sans-serif';
      ctx.fillText('12+', x + w / 2, y + Math.round((h - footerH) * 0.65));

      ctx.fillStyle = '#0071bc';
      ctx.font = '700 ' + Math.max(8, Math.round(w * 0.2)) + 'px "PingFang SC", "HarmonyOS Sans", sans-serif';
      ctx.fillText('适龄提示', x + w / 2, y + h - footerH / 2 + 0.5);
      ctx.restore();

      UI.drawRoundRect(ctx, x, y, w, h, r);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (onTap) {
        hits.push({ x: x - 4, y: y - 4, w: w + 8, h: h + 8, onTap: onTap });
      }
    }

    /* ==================== HEALTH ADVICE SPLASH (WECHAT MANDATORY) ==================== */
    function renderSplash() {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, W, H);

      var g = ctx.createRadialGradient(W / 2, H * 0.38, 12, W / 2, H * 0.42, W * 0.8);
      g.addColorStop(0, 'rgba(212, 175, 106, 0.18)');
      g.addColorStop(1, 'rgba(9, 13, 22, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#d4af6a';
      ctx.font = '600 11px Georgia, serif';
      ctx.fillText('LE COMTE DE MONTE-CRISTO', W / 2, H * 0.28);

      ctx.fillStyle = '#fff4df';
      ctx.font = '700 30px "Songti SC", "HarmonyOS Sans", "PingFang SC", serif';
      ctx.fillText('孤岛归帆', W / 2, H * 0.34);

      ctx.fillStyle = '#bfb49f';
      ctx.font = '500 12px "PingFang SC", sans-serif';
      ctx.fillText('多视角古典油画互动推理剧', W / 2, H * 0.39);

      // Standard Health Game Advice box
      var boxX = 28;
      var boxY = H * 0.52;
      var boxW = W - 56;
      var boxH = 148;
      UI.drawRoundRect(ctx, boxX, boxY, boxW, boxH, 14);
      ctx.fillStyle = 'rgba(18, 24, 38, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#f0d9a8';
      ctx.font = '700 13.5px "Songti SC", "PingFang SC", serif';
      ctx.fillText('健康游戏忠告', W / 2, boxY + 28);

      ctx.fillStyle = '#dcd4c5';
      ctx.font = '500 12.5px "PingFang SC", sans-serif';
      ctx.fillText('抵制不良游戏，拒绝盗版游戏。', W / 2, boxY + 58);
      ctx.fillText('注意自我保护，谨防受骗上当。', W / 2, boxY + 80);
      ctx.fillText('适度游戏益脑，沉迷游戏伤身。', W / 2, boxY + 102);
      ctx.fillText('合理安排时间，享受健康生活。', W / 2, boxY + 124);

      // Official CADPA 12+ badge displayed clearly on splash screen below Health Game Advice
      drawCadpa12Badge(W / 2 - 23, boxY + boxH + 16, 46, 54);

      ctx.fillStyle = '#8b96ad';
      ctx.font = '500 10px "PingFang SC", sans-serif';
      ctx.fillText('19 世纪古典文学风格原创互动剧 · 100% 原创中文脚本', W / 2, H - runtime.safeBottom - 36);
      ctx.fillStyle = '#d4af6a';
      ctx.fillText('轻触屏幕立即开启旅程', W / 2, H - runtime.safeBottom - 16);

      hits.push({
        x: 0,
        y: 0,
        w: W,
        h: H,
        onTap: function () {
          engine.finishSplash();
        }
      });
    }

    /* ==================== TITLE SCREEN ==================== */
    function renderTitle() {
      var selectedRoute = engine.getSelectedRoute();
      var route = DATA.ROUTES[selectedRoute] || DATA.ROUTES.dantes;
      var meta = engine.getMeta();
      var saves = engine.getRouteSaves();
      var convUnlocked = meta.completedRoutes.length >= DATA.CONVERGENCE_REQUIRED_ROUTES;

      drawBackdrop(route.backdrop);

      var topY = runtime.safeTop + 4;
      // Top-left utility row (safely below/left of WeChat top-right capsule!)
      UI.drawButton(
        ctx,
        14,
        topY,
        74,
        28,
        audio.isBgmOn() ? '♪ 音乐开' : '♪ 音乐关',
        'secondary',
        hits,
        function () {
          audio.toggleBgm();
        },
        { radius: 14, fontSize: 11 }
      );
      UI.drawButton(
        ctx,
        94,
        topY,
        meta.isFavorited ? 78 : 66,
        28,
        meta.isFavorited ? '★ 已收藏' : '☆ 收藏',
        meta.isFavorited ? 'selected' : 'secondary',
        hits,
        function () {
          audio.playSfx('seal');
          engine.syncWeChatShareContext();
          engine.openModal('favorite');
        },
        { radius: 14, fontSize: 11 }
      );
      if (runtime.isShareEnabled && runtime.isShareEnabled()) {
        UI.drawButton(
          ctx,
          meta.isFavorited ? 178 : 166,
          topY,
          66,
          28,
          '↗ 分享',
          'secondary',
          hits,
          function () {
            audio.playSfx('seal');
            engine.recordShareAction();
            var ok = runtime.shareToFriend(
              '《孤岛归帆》· 以【' + route.shortName + '】视角重走 1815 命运罗生门！',
              'assets/scenes/' + route.backdrop + '.jpg',
              'route=' + selectedRoute + '&from=share'
            );
            if (!ok) runtime.showToast('已触发微信好友转发卡片（真机可直接发给好友）');
          },
          { radius: 14, fontSize: 11 }
        );
      }

      // Header (compact gracefully on shorter screens such as 16:9 / split-screen HarmonyOS)
      var compactScreen = H < 740;
      var titleY = topY + (compactScreen ? 32 : 38);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#e7cf9d';
      ctx.font = '600 9.5px Georgia, serif';
      ctx.fillText('LE COMTE DE MONTE-CRISTO · 微信小游戏版', W / 2, titleY);

      ctx.fillStyle = '#fff5e0';
      ctx.font = '700 ' + (compactScreen ? 24 : 26) + 'px "Songti SC", "HarmonyOS Sans", "PingFang SC", serif';
      ctx.fillText('孤岛归帆', W / 2, titleY + 15);

      // Official CADPA 12+ Age Rating Badge placed cleanly in unobstructed header right (zero overlap with capsule or card!)
      drawCadpa12Badge(W - 62, topY + (compactScreen ? 22 : 28), 46, compactScreen ? 50 : 54, function () {
        audio.playSfx('tap');
        engine.openModal('age');
      });

      // Showcase Card
      var cardX = 16;
      var cardY = titleY + (compactScreen ? 46 : 52);
      var cardW = W - 32;
      var cardH = compactScreen ? 104 : 114;
      UI.drawRoundRect(ctx, cardX, cardY, cardW, cardH, 14);
      ctx.fillStyle = 'rgba(11, 16, 28, 0.82)';
      ctx.fill();
      ctx.strokeStyle = route.accentColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      drawPortraitArch(route.portrait, 'neutral', cardX + 10, cardY + 11, 68, 92, false, true);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = route.accentColor;
      ctx.font = '700 10.5px "PingFang SC", sans-serif';
      ctx.fillText(route.badgeText + '  ·  ' + route.title, cardX + 88, cardY + 12);

      ctx.fillStyle = '#fff4de';
      ctx.font = '700 16px "Songti SC", "PingFang SC", serif';
      ctx.fillText(route.name, cardX + 88, cardY + 30);

      ctx.fillStyle = '#dcd3c3';
      ctx.font = '500 11px "PingFang SC", sans-serif';
      var descLines = UI.wrapText(ctx, route.description, cardW - 102);
      for (var d = 0; d < Math.min(descLines.length, 3); d++) {
        ctx.fillText(descLines[d], cardX + 88, cardY + 54 + d * 16);
      }

      // Bottom Shelf Panel (includes permanent full 8-phrase 《健康游戏忠告》 at the bottom)
      var panelH = 330;
      var panelY = H - runtime.safeBottom - panelH;
      var grad = ctx.createLinearGradient(0, panelY - 40, 0, H);
      grad.addColorStop(0, 'rgba(10, 14, 24, 0)');
      grad.addColorStop(0.18, 'rgba(10, 14, 24, 0.92)');
      grad.addColorStop(1, 'rgba(10, 14, 24, 0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, panelY - 40, W, panelH + runtime.safeBottom + 40);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#f0d9a8';
      ctx.font = '600 11px "PingFang SC", sans-serif';
      ctx.fillText('选择命运视角（4 线独立存档）', 18, panelY + 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#9aa4b8';
      ctx.fillText('命运印章 ' + meta.completedRoutes.length + ' / 4', W - 18, panelY + 2);

      // 4 Perspective Cards
      var shelfY = panelY + 21;
      var slotGap = 8;
      var slotW = (W - 32 - slotGap * 3) / 4;
      var slotH = 70;
      for (var i = 0; i < DATA.PLAYABLE_ROUTE_ORDER.length; i++) {
        (function (rid, idx) {
          var r = DATA.ROUTES[rid];
          var sx = 16 + idx * (slotW + slotGap);
          var sel = selectedRoute === rid;
          var cleared = meta.completedRoutes.indexOf(rid) !== -1;
          var hasSv = saves[rid];

          UI.drawRoundRect(ctx, sx, shelfY, slotW, slotH, 11);
          ctx.fillStyle = sel ? 'rgba(44, 34, 22, 0.96)' : 'rgba(15, 20, 32, 0.88)';
          ctx.fill();
          ctx.strokeStyle = sel ? r.accentColor : 'rgba(212, 175, 106, 0.28)';
          ctx.lineWidth = sel ? 1.8 : 1;
          ctx.stroke();

          var pImg = runtime.getImage('assets/portraits/' + r.portrait + '.jpg');
          ctx.save();
          ctx.beginPath();
          ctx.arc(sx + slotW / 2, shelfY + 27, 20, 0, Math.PI * 2);
          ctx.clip();
          if (pImg) UI.drawCoverImage(ctx, pImg, sx + slotW / 2 - 20, shelfY + 7, 40, 40, true);
          ctx.restore();
          ctx.beginPath();
          ctx.arc(sx + slotW / 2, shelfY + 27, 20, 0, Math.PI * 2);
          ctx.strokeStyle = sel ? r.accentColor : 'rgba(212,175,106,0.45)';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          if (cleared) {
            ctx.beginPath();
            ctx.arc(sx + slotW - 10, shelfY + 10, 7, 0, Math.PI * 2);
            ctx.fillStyle = '#d4af6a';
            ctx.fill();
            ctx.fillStyle = '#1b1409';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '700 8.5px "PingFang SC", sans-serif';
            ctx.fillText('印', sx + slotW - 10, shelfY + 10.5);
          } else if (hasSv) {
            ctx.beginPath();
            ctx.arc(sx + slotW - 9, shelfY + 9, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#7cc4d9';
            ctx.fill();
          }

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = sel ? '#fff3da' : '#c8c0b2';
          ctx.font = (sel ? '700 ' : '500 ') + '11px "PingFang SC", sans-serif';
          ctx.fillText(r.shortName, sx + slotW / 2, shelfY + 60);

          hits.push({
            x: sx,
            y: shelfY,
            w: slotW,
            h: slotH,
            onTap: function () {
              audio.playSfx('tap');
              engine.setSelectedRoute(rid);
            }
          });
        })(DATA.PLAYABLE_ROUTE_ORDER[i], i);
      }

      // Convergence Banner
      var convY = shelfY + slotH + 8;
      UI.drawRoundRect(ctx, 16, convY, W - 32, 44, 11);
      ctx.fillStyle = selectedRoute === 'convergence' ? 'rgba(30, 52, 68, 0.96)' : 'rgba(16, 22, 36, 0.88)';
      ctx.fill();
      ctx.strokeStyle = convUnlocked ? '#7cc4d9' : 'rgba(212, 175, 106, 0.35)';
      ctx.lineWidth = selectedRoute === 'convergence' ? 1.6 : 1;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = convUnlocked ? '#9ce0f2' : '#d6c5a3';
      ctx.font = '700 12px "PingFang SC", sans-serif';
      ctx.fillText('✦ 命运交汇终章 · 1838 地中海众生回响', 28, convY + 7);
      ctx.fillStyle = '#9aa4b8';
      ctx.font = '500 10px "PingFang SC", sans-serif';
      ctx.fillText(
        convUnlocked ? '已解锁！点击开启跨视角终极真结局' : '通关任意 2 条视角解锁（当前 ' + meta.completedRoutes.length + '/2）',
        28,
        convY + 25
      );
      hits.push({
        x: 16,
        y: convY,
        w: W - 32,
        h: 44,
        onTap: function () {
          audio.playSfx('tap');
          if (convUnlocked) engine.setSelectedRoute('convergence');
          else engine.openModal('endings', selectedRoute);
        }
      });

      // Primary Start / Continue CTA (automatically switches between Launch Clean Mode & Live Ad Mode)
      var ctaY = convY + 51;
      var hasLiveRouteAd = Boolean(ads && ads.isLiveAd && ads.isLiveAd('unlock_route'));
      var fullUnlocked = !hasLiveRouteAd || engine.isRouteFullUnlocked(selectedRoute);
      if (saves[selectedRoute]) {
        var leftW = (W - 40) * 0.58;
        var rightW = W - 40 - leftW;
        UI.drawButton(ctx, 16, ctaY, leftW, 40, '继续 · ' + route.shortName + '线', 'primary', hits, function () {
          engine.continueRoute(selectedRoute);
        });
        UI.drawButton(ctx, 24 + leftW, ctaY, rightW, 40, '重开本视角', 'secondary', hits, function () {
          engine.startRoute(selectedRoute);
        });
      } else if (!fullUnlocked && ads) {
        var trialW = (W - 40) * 0.46;
        var unlockW = W - 40 - trialW;
        UI.drawButton(ctx, 16, ctaY, trialW, 40, '免费试玩第 1 幕', 'secondary', hits, function () {
          engine.startRoute(selectedRoute);
        }, { fontSize: 12 });
        UI.drawButton(ctx, 24 + trialW, ctaY, unlockW, 40, '🎬 激励解锁全 4 幕', 'primary', hits, function () {
          ads.showRewardedAd('unlock_route', '永久解锁【' + route.shortName + '】全 4 幕', function () {
            engine.unlockFullRoute(selectedRoute);
            engine.startRoute(selectedRoute);
          });
        }, { fontSize: 12 });
      } else {
        UI.drawButton(ctx, 16, ctaY, W - 32, 40, '开启【' + route.shortName + '】视角 · ' + route.title, 'primary', hits, function () {
          engine.startRoute(selectedRoute);
        });
      }

      // Secondary buttons
      var b1Y = ctaY + 47;
      var halfW = (W - 40) / 2;
      UI.drawButton(ctx, 16, b1Y, halfW, 35, '多视角章节 (' + meta.unlockedChapters.length + '/' + DATA.CHAPTER_ORDER.length + ')', 'secondary', hits, function () {
        audio.playSfx('tap');
        engine.openModal('chapters', selectedRoute);
      }, { fontSize: 11.5 });
      UI.drawButton(ctx, 24 + halfW, b1Y, halfW, 35, '结局图鉴 (' + meta.unlockedEndings.length + '/' + DATA.ENDING_ORDER.length + ')', 'secondary', hits, function () {
        audio.playSfx('tap');
        engine.openModal('endings', selectedRoute);
      }, { fontSize: 11.5 });

      var b2Y = b1Y + 42;
      if (runtime.isShareEnabled && runtime.isShareEnabled()) {
        UI.drawButton(ctx, 16, b2Y, halfW, 35, '⏳ 罗生门时间轴', 'secondary', hits, function () {
          audio.playSfx('tap');
          engine.openModal('rashomon');
        }, { fontSize: 11.5 });
        UI.drawButton(ctx, 24 + halfW, b2Y, halfW, 35, '📨 邀微信好友试玩', 'secondary', hits, function () {
          audio.playSfx('seal');
          engine.recordShareAction();
          var ok = runtime.shareToFriend(
            '我正在玩《孤岛归帆》【' + route.shortName + '】视角，快来看看你能打出哪个结局！',
            'assets/scenes/' + route.backdrop + '.jpg',
            'route=' + selectedRoute + '&from=share'
          );
          if (!ok) runtime.showToast('已触发微信转发卡片（真机可直接发给好友）');
        }, { fontSize: 11.5 });
      } else {
        UI.drawButton(ctx, 16, b2Y, W - 32, 35, '⏳ 1815–1838 罗生门交叉时间轴', 'secondary', hits, function () {
          audio.playSfx('tap');
          engine.openModal('rashomon');
        }, { fontSize: 11.5 });
      }

      // Permanent full 8-phrase 《健康游戏忠告》 on Home/Title Screen (WeChat review mandatory)
      var adviceY = b2Y + 44;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#aeb9cc';
      ctx.font = '500 9.5px "PingFang SC", "HarmonyOS Sans", sans-serif';
      ctx.fillText('抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。', W / 2, adviceY);
      ctx.fillText('适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。', W / 2, adviceY + 14);
    }

    /* ==================== PLAY SCREEN ==================== */
    function renderPlay() {
      var st = engine.getState();
      var ch = engine.getCurrentChapter();
      var node = engine.getCurrentNode();
      var routeMeta = DATA.ROUTES[st.routeId] || DATA.ROUTES.dantes;
      var idMeta = DATA.IDENTITIES[st.identity] || DATA.IDENTITIES.dantes;
      var isPresent = node.type === 'present_evidence';

      drawBackdrop(st.scene);

      // Top HUD positioned cleanly below WeChat safeTop (never obscured by capsule!)
      var hudY = runtime.safeTop;
      var hudH = 38;
      ctx.fillStyle = 'rgba(10, 14, 24, 0.84)';
      ctx.fillRect(0, 0, W, hudY + hudH + 26);

      // Identity pill
      UI.drawRoundRect(ctx, 10, hudY + 4, 134, 28, 14);
      ctx.fillStyle = 'rgba(18, 25, 40, 0.92)';
      ctx.fill();
      ctx.strokeStyle = idMeta.accentColor;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff2d8';
      ctx.font = '700 11.5px "PingFang SC", sans-serif';
      ctx.fillText(idMeta.emblem + ' ' + idMeta.name.slice(0, 8), 20, hudY + 18);

      // HUD Action buttons
      var btns = [
        { label: '书架', w: 42, fn: function () { engine.returnToTitle(); } },
        { label: audio.isBgmOn() ? '♪' : '✕', w: 30, fn: function () { audio.toggleBgm(); } },
        { label: '章节', w: 42, fn: function () { audio.playSfx('tap'); engine.openModal('chapters', st.routeId); } },
        { label: '密档', w: 42, fn: function () { audio.playSfx('tap'); engine.openModal('clues'); } }
      ];
      var rx = W - 10;
      for (var bi = 0; bi < btns.length; bi++) {
        (function (b) {
          rx -= b.w;
          UI.drawButton(ctx, rx, hudY + 5, b.w, 26, b.label, 'secondary', hits, b.fn, { radius: 8, fontSize: 11 });
          rx -= 5;
        })(btns[bi]);
      }

      // Stats Strip
      var stripY = hudY + hudH + 12;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f0d9a8';
      ctx.font = '600 11px "PingFang SC", sans-serif';
      ctx.fillText(st.francs > 0 ? '💰 ' + Math.round(st.francs / 10000) + '万法郎' : ch.title.slice(0, 16), 12, stripY);

      ctx.textAlign = 'right';
      var rightStat =
        st.routeId === 'dantes' || isPresent
          ? routeMeta.statLabels.primary + ' ' + st.iron + ' · ' + routeMeta.statLabels.secondary + ' ' + st.mercy + ' · 破绽 ' + st.exposure + '/3'
          : routeMeta.statLabels.primary + ' ' + st.iron + ' · ' + routeMeta.statLabels.secondary + ' ' + st.mercy + ' · 真相 ' + st.truth;
      ctx.fillStyle = '#dcd3c2';
      ctx.fillText(rightStat, W - 12, stripY);

      // Top-left safe-zone location pill (zero overlap with portraits)
      var locText = (node.locationLabel || ch.locationLabel || SCENE_LABELS[st.scene] || '');
      if (locText) {
        ctx.font = '600 10.5px "Songti SC", "PingFang SC", serif';
        var locW = Math.min(W - 24, ctx.measureText('✦ ' + locText).width + 20);
        var locY = hudY + hudH + 34;
        UI.drawRoundRect(ctx, 12, locY, locW, 22, 11);
        ctx.fillStyle = 'rgba(8, 12, 22, 0.65)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 106, 0.34)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f3dfb6';
        ctx.fillText('✦ ' + locText, 22, locY + 11.5);
      }

      // Character Portrait Layer (Solo or Dual Confrontation)
      var stageTop = hudY + hudH + 62;
      if (node.type === 'dialogue' || node.type === 'choice' || node.type === 'present_evidence') {
        var compact = node.type === 'choice';
        if (node.character && node.character !== 'none') {
          var showDual = !compact && node.secondaryCharacter && node.secondaryCharacter !== 'none' && node.secondaryCharacter !== node.character;
          if (compact) {
            drawPortraitArch(node.character, node.mood, W / 2 - 58, stageTop, 116, 146, false);
          } else if (showDual) {
            drawPortraitArch(node.secondaryCharacter, node.secondaryMood, W / 2 - 134, stageTop + 34, 126, 164, true);
            drawPortraitArch(node.character, node.mood, W / 2 - 16, stageTop + 12, 152, 198, false);
          } else {
            drawPortraitArch(node.character, node.mood, W / 2 - 84, stageTop + 12, 168, 214, false);
          }
        }
      }

      // Node-specific bottom UI
      if (node.type === 'dialogue') {
        var boxH = 196;
        var boxY = H - runtime.safeBottom - boxH - 8;
        UI.drawRoundRect(ctx, 12, boxY, W - 24, boxH, 16);
        ctx.fillStyle = 'rgba(11, 16, 28, 0.92)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 106, 0.5)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = node.narration ? '#a8b3c7' : '#f0d9a8';
        ctx.font = '700 13.5px "Songti SC", "PingFang SC", serif';
        ctx.fillText(node.narration ? '旁白' : node.speaker || '', 26, boxY + 14);

        ctx.fillStyle = node.narration ? '#dcd4c5' : '#f7f1e6';
        ctx.font = '500 14px "PingFang SC", "Songti SC", sans-serif';
        var typed = engine.getTypedText();
        var dLines = UI.wrapText(ctx, typed, W - 56);
        for (var dl = 0; dl < Math.min(dLines.length, 6); dl++) {
          ctx.fillText(dLines[dl], 26, boxY + 40 + dl * 22);
        }

        ctx.textAlign = 'right';
        ctx.fillStyle = '#c9a66b';
        ctx.font = '600 11px "PingFang SC", sans-serif';
        ctx.fillText(engine.isTypingDone() ? '点击继续 ▾' : '点击快显', W - 26, boxY + boxH - 22);

        // Tap anywhere on dialogue box or stage to advance
        hits.push({
          x: 0,
          y: stageTop,
          w: W,
          h: H - stageTop,
          onTap: function () {
            engine.advanceDialogue();
          }
        });
      } else if (node.type === 'choice') {
        var visibleOpts = [];
        for (var oi = 0; oi < node.options.length; oi++) {
          var o = node.options[oi];
          if (o.requireAnyFlag && o.requireAnyFlag.length) {
            var okFlag = false;
            for (var fi = 0; fi < o.requireAnyFlag.length; fi++) {
              if (st.flags[o.requireAnyFlag[fi]]) okFlag = true;
            }
            if (!okFlag) continue;
          }
          visibleOpts.push(o);
        }

        var optRowH = visibleOpts.length >= 4 ? 64 : 74;
        var totalOptsH = visibleOpts.length * (optRowH + 8) + 74;
        var panelTop = Math.max(stageTop + 154, H - runtime.safeBottom - totalOptsH - 6);

        // Timed progress bar
        var timerInfo = engine.getChoiceRemainingRatio();
        if (timerInfo) {
          var barY = panelTop - 16;
          UI.drawRoundRect(ctx, 16, barY, W - 32, 6, 3);
          ctx.fillStyle = 'rgba(255,255,255,0.14)';
          ctx.fill();
          UI.drawRoundRect(ctx, 16, barY, Math.max(6, (W - 32) * timerInfo.ratio), 6, 3);
          ctx.fillStyle = timerInfo.seconds <= 6 ? '#e55c63' : '#e6c178';
          ctx.fill();
        }

        // Prompt box
        UI.drawRoundRect(ctx, 14, panelTop, W - 28, 56, 12);
        ctx.fillStyle = 'rgba(13, 19, 32, 0.94)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#f5e7c9';
        ctx.font = '600 12.5px "PingFang SC", sans-serif';
        var prLines = UI.wrapText(ctx, (node.isMultiInquiry ? '🔍 自由盘问 · ' : '') + node.prompt, W - 52);
        for (var pl = 0; pl < Math.min(prLines.length, 2); pl++) {
          ctx.fillText(prLines[pl], 26, panelTop + 10 + pl * 18);
        }

        var romans = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ'];
        var oy = panelTop + 64;
        for (var vi = 0; vi < visibleOpts.length; vi++) {
          (function (opt, idx) {
            var visited = Boolean(opt.visitedFlag && st.flags[opt.visitedFlag]);
            UI.drawRoundRect(ctx, 14, oy, W - 28, optRowH, 12);
            ctx.fillStyle = opt.isExitOption ? 'rgba(38, 30, 18, 0.96)' : 'rgba(16, 22, 36, 0.94)';
            ctx.fill();
            ctx.strokeStyle = opt.isExitOption ? '#e2be76' : visited ? 'rgba(124, 196, 217, 0.45)' : 'rgba(212, 175, 106, 0.42)';
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#e6c178';
            ctx.font = '700 12px Georgia, serif';
            ctx.fillText(romans[idx] || String(idx + 1), 32, oy + optRowH / 2);

            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = visited ? '#b6c2d4' : '#f4ece0';
            ctx.font = '500 12px "PingFang SC", sans-serif';
            var oLines = UI.wrapText(ctx, (visited ? '✓ 已问过 · ' : '') + opt.label, W - 74);
            var startLineY = oy + (optRowH - Math.min(oLines.length, 3) * 16) / 2;
            for (var ol = 0; ol < Math.min(oLines.length, 3); ol++) {
              ctx.fillText(oLines[ol], 50, startLineY + ol * 16);
            }

            hits.push({
              x: 14,
              y: oy,
              w: W - 28,
              h: optRowH,
              onTap: function () {
                engine.selectChoice(opt);
              }
            });
            oy += optRowH + 8;
          })(visibleOpts[vi], vi);
        }
      } else if (node.type === 'present_evidence') {
        var pbH = 210;
        var pbY = H - runtime.safeBottom - pbH - 10;
        UI.drawRoundRect(ctx, 14, pbY, W - 28, pbH, 15);
        ctx.fillStyle = 'rgba(28, 16, 20, 0.95)';
        ctx.fill();
        ctx.strokeStyle = '#e2be76';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#f2cc7c';
        ctx.font = '700 11.5px "PingFang SC", sans-serif';
        ctx.fillText('⚖ 证物指证时刻', 28, pbY + 14);

        if (ads) {
          UI.drawButton(
            ctx,
            W - 122,
            pbY + 10,
            96,
            24,
            '🕯 神父锦囊',
            'secondary',
            hits,
            function () {
              ads.showRewardedAd('faria_hint', '法利亚神父锦囊', function () {
                engine.openFariaHint();
              });
            },
            { radius: 12, fontSize: 10.5 }
          );
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }

        ctx.fillStyle = '#fff3dc';
        ctx.font = '600 13px "Songti SC", "PingFang SC", serif';
        var stLines = UI.wrapText(ctx, node.speaker + '：' + node.statement, W - 56);
        for (var sl = 0; sl < Math.min(stLines.length, 3); sl++) {
          ctx.fillText(stLines[sl], 28, pbY + 36 + sl * 19);
        }

        var wrongFb = engine.getPresentWrongFeedback();
        ctx.fillStyle = wrongFb ? '#ff9ca2' : '#d7cbb5';
        ctx.font = '500 11.5px "PingFang SC", sans-serif';
        var hLines = UI.wrapText(ctx, wrongFb ? '⚠ ' + wrongFb : node.prompt, W - 56);
        for (var hl = 0; hl < Math.min(hLines.length, 2); hl++) {
          ctx.fillText(hLines[hl], 28, pbY + 102 + hl * 17);
        }

        UI.drawButton(ctx, 28, pbY + pbH - 54, W - 56, 42, '📜 打开密档手札 · 出示铁证', 'primary', hits, function () {
          audio.playSfx('paper');
          engine.openModal('clues');
        });
      } else if (node.type === 'chapter_end') {
        ctx.fillStyle = 'rgba(7, 10, 18, 0.88)';
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 11px Georgia, serif';
        ctx.fillText('CHAPTER COMPLETE · ' + routeMeta.shortName + '视角', W / 2, H * 0.34);

        ctx.fillStyle = '#fff4de';
        ctx.font = '700 22px "Songti SC", serif';
        ctx.fillText(node.title, W / 2, H * 0.4);

        ctx.fillStyle = '#dfd7c8';
        ctx.font = '500 13.5px "Songti SC", serif';
        var epLines = UI.wrapText(ctx, node.epigraph, W - 64);
        for (var el = 0; el < epLines.length; el++) {
          ctx.fillText(epLines[el], W / 2, H * 0.47 + el * 22);
        }

        var hasLiveNextAd = Boolean(ads && ads.isLiveAd && ads.isLiveAd('unlock_route'));
        var needUnlockNext =
          hasLiveNextAd &&
          !node.resolveFinalEnding &&
          node.nextChapterId &&
          !engine.isRouteFullUnlocked(st.routeId);
        UI.drawButton(
          ctx,
          44,
          H * 0.62,
          W - 88,
          46,
          node.resolveFinalEnding
            ? '揭晓命运终局 →'
            : needUnlockNext
            ? '🎬 激励解锁全 4 幕并继续 →'
            : '进入下一幕 →',
          'primary',
          hits,
          function () {
            if (needUnlockNext && ads) {
              ads.showRewardedAd('unlock_route', '永久解锁【' + routeMeta.shortName + '】全 4 幕', function () {
                engine.unlockFullRoute(st.routeId);
                engine.advanceChapterEnd();
              });
            } else {
              engine.advanceChapterEnd();
            }
          }
        );
      } else if (node.type === 'identity_switch') {
        OVERLAYS.renderIdentitySwitch(ctx, W, H, node, hits, engine);
      } else if (node.type === 'prop') {
        OVERLAYS.renderPropModal(ctx, W, H, node, hits, engine);
      } else if (node.type === 'minigame' || node.type === 'paris_board') {
        OVERLAYS.renderMinigame(ctx, W, H, node, hits, engine);
      }

      // Chapter Intro Overlay
      if (engine.isShowChapterIntro()) {
        hits.length = 0;
        ctx.fillStyle = 'rgba(7, 10, 18, 0.92)';
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 12px Georgia, serif';
        ctx.fillText(ch.roman + '  ·  ' + ch.datePlace, W / 2, H * 0.33);
        ctx.fillStyle = '#fff5e2';
        ctx.font = '700 22px "Songti SC", serif';
        var ctLines = UI.wrapText(ctx, ch.title, W - 56);
        for (var ci = 0; ci < ctLines.length; ci++) {
          ctx.fillText(ctLines[ci], W / 2, H * 0.4 + ci * 28);
        }
        ctx.fillStyle = '#d6cebe';
        ctx.font = '500 13px "PingFang SC", sans-serif';
        var csLines = UI.wrapText(ctx, ch.summary, W - 64);
        for (var si = 0; si < csLines.length; si++) {
          ctx.fillText(csLines[si], W / 2, H * 0.51 + si * 21);
        }
        UI.drawButton(ctx, 64, H * 0.68, W - 128, 46, '翻开本幕手札 →', 'primary', hits, function () {
          engine.dismissChapterIntro();
        });
      }
    }

    /* ==================== ENDING SCREEN ==================== */
    function renderEnding() {
      var activeEnd = engine.getActiveEnding();
      if (!activeEnd) return;
      var end = DATA.ENDINGS[activeEnd.endingId];
      var route = DATA.ROUTES[end.routeId] || DATA.ROUTES.dantes;
      var st = engine.getState();
      var meta = engine.getMeta();
      var canConv =
        !end.isBadEnd &&
        end.routeId !== 'convergence' &&
        meta.completedRoutes.length >= DATA.CONVERGENCE_REQUIRED_ROUTES;

      drawBackdrop(end.scene);

      var y = runtime.safeTop + 18;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = end.isBadEnd ? '#ff9fa5' : '#f0d9a8';
      ctx.font = '600 11px "PingFang SC", sans-serif';
      ctx.fillText(end.code, W / 2, y);
      y += 20;

      ctx.fillStyle = '#fff5e2';
      ctx.font = '700 26px "Songti SC", serif';
      ctx.fillText(end.title, W / 2, y);
      y += 34;

      ctx.fillStyle = '#dfd6c7';
      ctx.font = '500 12px "PingFang SC", sans-serif';
      ctx.fillText(end.subtitle, W / 2, y);
      y += 26;

      // Parchment Letter (reserve exact bottom space based on visible action buttons)
      var showShare = Boolean(runtime.isShareEnabled && runtime.isShareEnabled());
      var showCoffee = Boolean(ads && ads.isLiveAd && ads.isLiveAd('coffee_tip'));
      var reservedBottom =
        46 + // stats strip
        10 + // gap
        (canConv || end.isBadEnd ? 48 : 0) +
        (showShare ? 46 : 0) +
        46 + // endings + return buttons
        (showCoffee ? 36 : 0) +
        18;
      var cardX = 16;
      var cardW = W - 32;
      var cardH = Math.max(190, H - y - runtime.safeBottom - reservedBottom);
      UI.drawRoundRect(ctx, cardX, y, cardW, cardH, 14);
      ctx.fillStyle = '#f2e6cd';
      ctx.fill();
      ctx.strokeStyle = '#a88346';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.save();
      UI.drawRoundRect(ctx, cardX + 6, y + 6, cardW - 12, cardH - 12, 10);
      ctx.clip();
      var ly = y + 18 - engine.getModalScrollY();
      if (end.letterTitle) {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#4c341d';
        ctx.font = '700 14px "Songti SC", serif';
        ctx.fillText(end.letterTitle, W / 2, ly);
        ly += 24;
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = '#2c1f13';
      ctx.font = '500 12.5px "Songti SC", "PingFang SC", serif';
      for (var p = 0; p < end.letterBody.length; p++) {
        var lines = UI.wrapText(ctx, end.letterBody[p], cardW - 36);
        for (var l = 0; l < lines.length; l++) {
          ctx.fillText(lines[l], cardX + 18, ly);
          ly += 19;
        }
        ly += 8;
      }
      if (end.signature) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#5c3f1d';
        ctx.font = '700 12.5px "Songti SC", serif';
        ctx.fillText('—— ' + end.signature, cardX + cardW - 18, ly + 4);
        ly += 26;
      }
      ctx.restore();
      activeScrollMax = Math.max(0, ly + engine.getModalScrollY() - (y + cardH) + 20);

      // Stats Strip
      var sy = y + cardH + 10;
      UI.drawRoundRect(ctx, 16, sy, W - 32, 46, 11);
      ctx.fillStyle = 'rgba(11, 16, 27, 0.88)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f2dfb8';
      ctx.font = '600 11.5px "PingFang SC", sans-serif';
      ctx.fillText(
        route.statLabels.primary + ' ' + st.iron + '  ·  ' + route.statLabels.secondary + ' ' + st.mercy + '  ·  真相 ' + st.truth + '  ·  命运印章 ' + meta.completedRoutes.length + '/4',
        W / 2,
        sy + 23
      );

      var btnY = sy + 54;
      if (end.isBadEnd && activeEnd.retryNodeId) {
        UI.drawButton(ctx, 16, btnY, W - 32, 42, '↺ 回溯至抉择前重试', 'primary', hits, function () {
          engine.retryFromBadEnd();
        });
        btnY += 48;
      } else if (canConv) {
        UI.drawButton(ctx, 16, btnY, W - 32, 42, '✦ 开启《命运交汇》终极隐藏终章 →', 'primary', hits, function () {
          engine.startRoute('convergence');
        });
        btnY += 48;
      }

      if (showShare) {
        UI.drawButton(ctx, 16, btnY, W - 32, 40, '📨 转发【' + end.title + '】结局给微信好友', 'secondary', hits, function () {
          audio.playSfx('seal');
          engine.recordShareAction();
          var ok = runtime.shareToFriend(
            '我在《孤岛归帆》打出了【' + end.title + '】结局！你也来挑战吧',
            'assets/scenes/' + end.scene + '.jpg',
            'route=' + end.routeId + '&from=share'
          );
          if (!ok) runtime.showToast('已准备微信转发卡片（真机可直接发送给好友）');
        }, { fontSize: 12 });
        btnY += 46;
      }

      var half = (W - 40) / 2;
      UI.drawButton(ctx, 16, btnY, half, 38, '结局图鉴', 'secondary', hits, function () {
        engine.openModal('endings', end.routeId);
      }, { fontSize: 12 });
      UI.drawButton(ctx, 24 + half, btnY, half, 38, '返回命运书架', 'secondary', hits, function () {
        engine.returnToTitle();
      }, { fontSize: 12 });
      btnY += 44;

      // Subtle, completely voluntary Marseilles Coffee support button (only shown once live rewarded ad unit is configured)
      if (showCoffee) {
        UI.drawButton(
          ctx,
          32,
          btnY,
          W - 64,
          30,
          '☕ 请作者喝杯马赛咖啡（随心赞赏）',
          'secondary',
          hits,
          function () {
            audio.playSfx('tap');
            engine.openModal('coffee');
          },
          {
            radius: 15,
            fontSize: 11,
            bold: false,
            bg: 'rgba(18, 22, 34, 0.52)',
            borderColor: 'rgba(212, 175, 106, 0.28)',
            textColor: '#d9c59d'
          }
        );
      }
    }

    /* ==================== DRAWER MODALS (Clues / Chapters / Endings / Rashomon) ==================== */
    function renderModal() {
      var kind = engine.getModal();
      if (!kind) return;
      hits.length = 0;

      ctx.fillStyle = 'rgba(5, 8, 15, 0.8)';
      ctx.fillRect(0, 0, W, H);

      var sheetY = Math.max(runtime.safeTop + 26, 76);
      var sheetH = H - sheetY;
      UI.drawRoundRect(ctx, 0, sheetY, W, sheetH + 16, 18);
      ctx.fillStyle = '#0e1422';
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      var titles = {
        clues: '📜 密档手札',
        chapters: '📚 多视角章节回溯（21 幕）',
        endings: '🏆 结局图鉴（18 大命运）',
        rashomon: '⏳ 1815–1838 罗生门时间轴',
        coffee: '☕ 马赛咖啡馆 · 随心赞赏',
        hint: '🕯 法利亚神父锦囊',
        favorite: '★ 收藏与添加到我的小游戏',
        age: '🛡 CADPA 12+ 适龄提示说明',
        privacy: '🔒 用户隐私保护指引'
      };
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f2dfb8';
      ctx.font = '700 15.5px "Songti SC", "PingFang SC", serif';
      ctx.fillText(titles[kind] || '', 16, sheetY + 26);

      if (kind !== 'privacy') {
        UI.drawButton(ctx, W - 66, sheetY + 12, 52, 28, '关闭', 'secondary', hits, function () {
          audio.playSfx('tap');
          engine.closeModal();
        }, { radius: 8, fontSize: 11.5 });
      }

      var bodyTop = sheetY + 54;

      var isPresentClueModal = kind === 'clues' && engine.getCurrentNode && engine.getCurrentNode() && engine.getCurrentNode().type === 'present_evidence';
      var clueSubTab = isPresentClueModal ? 'clues' : (engine.getModalClueSubTab ? engine.getModalClueSubTab() : 'clues');

      // Clues vs Character Profiles Sub-tabs (hidden during present_evidence so player focuses on evidence)
      if (kind === 'clues' && !isPresentClueModal) {
        var stTab = engine.getState();
        var poolTab = (DATA.ROUTES[stTab.routeId] || DATA.ROUTES.dantes).clueIds || [];
        var ownedCount = poolTab.filter(function (id) { return stTab.clues.indexOf(id) !== -1; }).length;
        var seenChsTab = (engine.getMeta().unlockedChapters || []).concat([stTab.chapterId]);
        var metCount = (DATA.CHARACTER_ORDER || []).filter(function (cid) {
          var u = DATA.CHARACTERS[cid] && DATA.CHARACTERS[cid].unlockChapters;
          if (!u || !u.length) return true;
          for (var ui = 0; ui < u.length; ui++) {
            if (seenChsTab.indexOf(u[ui]) !== -1) return true;
          }
          return false;
        }).length;
        var subW = (W - 36) / 2;
        UI.drawButton(
          ctx,
          14,
          bodyTop,
          subW,
          30,
          '📜 密档证物 (' + ownedCount + '/' + poolTab.length + ')',
          clueSubTab === 'clues' ? 'selected' : 'secondary',
          hits,
          function () {
            audio.playSfx('tap');
            engine.setModalClueSubTab('clues');
          },
          { radius: 8, fontSize: 11 }
        );
        UI.drawButton(
          ctx,
          22 + subW,
          bodyTop,
          subW,
          30,
          '👤 人物关系志 (' + metCount + '/' + (DATA.CHARACTER_ORDER || []).length + ')',
          clueSubTab === 'people' ? 'selected' : 'secondary',
          hits,
          function () {
            audio.playSfx('tap');
            engine.setModalClueSubTab('people');
          },
          { radius: 8, fontSize: 11 }
        );
        bodyTop += 40;
      }

      // Route Filter Tabs for chapters & endings
      if (kind === 'chapters' || kind === 'endings') {
        var tabW = (W - 24 - 20) / 5;
        var activeTab = engine.getModalRouteTab();
        for (var ti = 0; ti < DATA.ALL_ROUTE_ORDER.length; ti++) {
          (function (rid, idx) {
            var r = DATA.ROUTES[rid];
            UI.drawButton(
              ctx,
              12 + idx * (tabW + 5),
              bodyTop,
              tabW,
              28,
              r.shortName.slice(0, 4),
              activeTab === rid ? 'selected' : 'secondary',
              hits,
              function () {
                audio.playSfx('tap');
                engine.setModalRouteTab(rid);
              },
              { radius: 8, fontSize: 10.5, borderColor: activeTab === rid ? r.accentColor : undefined }
            );
          })(DATA.ALL_ROUTE_ORDER[ti], ti);
        }
        bodyTop += 38;
      }

      // Event Tabs for Rashomon
      if (kind === 'rashomon') {
        var evs = DATA.RASHOMON_EVENTS;
        var eW = (W - 24 - 20) / 5;
        var aIdx = engine.getModalRashomonIdx();
        for (var ei = 0; ei < evs.length; ei++) {
          (function (idx) {
            UI.drawButton(
              ctx,
              12 + idx * (eW + 5),
              bodyTop,
              eW,
              28,
              '0' + (idx + 1) + '日',
              aIdx === idx ? 'selected' : 'secondary',
              hits,
              function () {
                audio.playSfx('tap');
                engine.setModalRashomonIdx(idx);
              },
              { radius: 8, fontSize: 11 }
            );
          })(ei);
        }
        bodyTop += 38;
      }

      var bodyBottom = H - runtime.safeBottom - (kind === 'clues' && engine.getCurrentNode().type === 'present_evidence' ? 62 : 12);
      var bodyH = bodyBottom - bodyTop;
      var scrollY = engine.getModalScrollY();
      var cursorY = bodyTop + 6 - scrollY;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, bodyTop, W, bodyH);
      ctx.clip();

      if (kind === 'clues' && clueSubTab === 'people') {
        var stP = engine.getState();
        var seenChs = (engine.getMeta().unlockedChapters || []).concat([stP.chapterId]);
        var parisList = DATA.PARIS_CHAPTER_IDS || [];
        var inParis = false;
        for (var pi = 0; pi < parisList.length; pi++) {
          if (seenChs.indexOf(parisList[pi]) !== -1) {
            inParis = true;
            break;
          }
        }
        var metChars = (DATA.CHARACTER_ORDER || []).filter(function (cid) {
          var u = DATA.CHARACTERS[cid] && DATA.CHARACTERS[cid].unlockChapters;
          if (!u || !u.length) return true;
          for (var ui = 0; ui < u.length; ui++) {
            if (seenChs.indexOf(u[ui]) !== -1) return true;
          }
          return false;
        });

        for (var mi = 0; mi < metChars.length; mi++) {
          var pcid = metChars[mi];
          var person = DATA.CHARACTERS[pcid];
          if (!person) continue;
          var textX = 82;
          var textMaxW = W - textX - 24;
          var idStr = inParis && person.pastIdentity && person.presentIdentity
            ? '今昔：' + person.pastIdentity + ' → ' + person.presentIdentity
            : '身份：' + ((inParis ? person.presentIdentity : person.pastIdentity) || person.role);
          var relStr = '关系：' + person.relationNote;
          var bioStr = !inParis && person.earlyBio ? person.earlyBio : person.bio;

          ctx.font = '600 10.5px "PingFang SC", sans-serif';
          var idLines = UI.wrapText(ctx, idStr, textMaxW);
          ctx.font = '500 10.5px "PingFang SC", sans-serif';
          var relLines = UI.wrapText(ctx, relStr, textMaxW);
          ctx.font = '500 11px "PingFang SC", sans-serif';
          var bioLines = UI.wrapText(ctx, bioStr, textMaxW);

          var contentH = 26 + idLines.length * 14 + 4 + relLines.length * 14 + 5 + bioLines.length * 15 + 10;
          var pItemH = Math.max(88, contentH);

          UI.drawRoundRect(ctx, 14, cursorY, W - 28, pItemH, 12);
          ctx.fillStyle = 'rgba(18, 24, 38, 0.94)';
          ctx.fill();
          ctx.strokeStyle = person.accentColor || 'rgba(212, 175, 106, 0.35)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          drawPortraitArch(pcid, 'neutral', 24, cursorY + 12, 48, 64, false, true);

          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillStyle = '#fff2d8';
          ctx.font = '700 13.5px "Songti SC", "PingFang SC", serif';
          ctx.fillText(person.name, textX, cursorY + 10);

          ctx.textAlign = 'right';
          ctx.fillStyle = person.accentColor || '#d4af6a';
          ctx.font = '600 10px "PingFang SC", sans-serif';
          ctx.fillText(person.faction, W - 24, cursorY + 12);

          ctx.textAlign = 'left';
          var py = cursorY + 30;
          ctx.fillStyle = '#e8c786';
          ctx.font = '600 10.5px "PingFang SC", sans-serif';
          for (var il = 0; il < idLines.length; il++) {
            ctx.fillText(idLines[il], textX, py);
            py += 14;
          }
          py += 3;
          ctx.fillStyle = '#9ab6cf';
          ctx.font = '500 10.5px "PingFang SC", sans-serif';
          for (var rl = 0; rl < relLines.length; rl++) {
            ctx.fillText(relLines[rl], textX, py);
            py += 14;
          }
          py += 4;
          ctx.fillStyle = '#d7d0c4';
          ctx.font = '500 11px "PingFang SC", sans-serif';
          for (var bl = 0; bl < bioLines.length; bl++) {
            ctx.fillText(bioLines[bl], textX, py);
            py += 15;
          }
          cursorY += pItemH + 10;
        }
      } else if (kind === 'clues') {
        var st = engine.getState();
        var pool = (DATA.ROUTES[st.routeId] || DATA.ROUTES.dantes).clueIds || [];
        var owned = pool.filter(function (id) { return st.clues.indexOf(id) !== -1; });
        var selId = engine.getModalSelectedClue();

        if (owned.length === 0) {
          ctx.textAlign = 'center';
          ctx.fillStyle = '#9aa4b8';
          ctx.font = '500 13px "PingFang SC", sans-serif';
          ctx.fillText('本视角手札尚为空白，继续推进即可收录密档。', W / 2, bodyTop + 60);
        } else {
          for (var ci = 0; ci < owned.length; ci++) {
            (function (cid) {
              var clue = DATA.CLUES[cid];
              var isSel = selId === cid;
              ctx.font = '500 11.5px "PingFang SC", sans-serif';
              var dLines = UI.wrapText(ctx, isSel ? clue.detailText : clue.shortDesc, W - 56);
              var itemH = 44 + dLines.length * 16 + 12;

              UI.drawRoundRect(ctx, 14, cursorY, W - 28, itemH, 12);
              ctx.fillStyle = isSel ? 'rgba(46, 36, 22, 0.96)' : 'rgba(18, 24, 38, 0.92)';
              ctx.fill();
              ctx.strokeStyle = isSel ? '#e6c178' : 'rgba(212, 175, 106, 0.28)';
              ctx.lineWidth = isSel ? 1.6 : 1;
              ctx.stroke();

              ctx.textAlign = 'left';
              ctx.textBaseline = 'top';
              ctx.fillStyle = '#f2dfb8';
              ctx.font = '700 13.5px "Songti SC", "PingFang SC", serif';
              ctx.fillText(clue.icon + ' ' + clue.name, 26, cursorY + 11);

              ctx.fillStyle = '#d7d0c4';
              ctx.font = '500 11.5px "PingFang SC", sans-serif';
              for (var l = 0; l < dLines.length; l++) {
                ctx.fillText(dLines[l], 26, cursorY + 34 + l * 16);
              }

              if (cursorY + itemH > bodyTop && cursorY < bodyBottom) {
                hits.push({
                  x: 14,
                  y: Math.max(bodyTop, cursorY),
                  w: W - 28,
                  h: Math.min(bodyBottom, cursorY + itemH) - Math.max(bodyTop, cursorY),
                  onTap: function () {
                    audio.playSfx('tap');
                    engine.setModalSelectedClue(cid);
                  }
                });
              }
              cursorY += itemH + 10;
            })(owned[ci]);
          }
        }
      } else if (kind === 'chapters') {
        var rMeta = DATA.ROUTES[engine.getModalRouteTab()] || DATA.ROUTES.dantes;
        var unlockedCh = engine.getMeta().unlockedChapters;
        for (var k = 0; k < rMeta.chapters.length; k++) {
          (function (chId) {
            var ch = DATA.CHAPTERS[chId];
            var unl = unlockedCh.indexOf(chId) !== -1;
            var itemH = 84;
            UI.drawRoundRect(ctx, 14, cursorY, W - 28, itemH, 12);
            ctx.fillStyle = unl ? 'rgba(26, 34, 52, 0.96)' : 'rgba(16, 22, 34, 0.9)';
            ctx.fill();
            ctx.strokeStyle = unl ? 'rgba(124, 196, 217, 0.55)' : 'rgba(212, 175, 106, 0.28)';
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#f2dfb8';
            ctx.font = '700 13.5px "Songti SC", serif';
            ctx.fillText(ch.title, 26, cursorY + 10);

            ctx.fillStyle = '#9aa4b8';
            ctx.font = '500 10.5px "PingFang SC", sans-serif';
            ctx.fillText(ch.datePlace, 26, cursorY + 31);

            ctx.fillStyle = '#d7d0c4';
            ctx.font = '500 11px "PingFang SC", sans-serif';
            var sLines = UI.wrapText(ctx, ch.summary, W - 56);
            for (var sl = 0; sl < Math.min(sLines.length, 2); sl++) {
              ctx.fillText(sLines[sl], 26, cursorY + 49 + sl * 15);
            }

            if (cursorY + itemH > bodyTop && cursorY < bodyBottom) {
              hits.push({
                x: 14,
                y: Math.max(bodyTop, cursorY),
                w: W - 28,
                h: Math.min(bodyBottom, cursorY + itemH) - Math.max(bodyTop, cursorY),
                onTap: function () {
                  engine.startChapter(chId);
                }
              });
            }
            cursorY += itemH + 10;
          })(rMeta.chapters[k]);
        }
      } else if (kind === 'endings') {
        var erMeta = DATA.ROUTES[engine.getModalRouteTab()] || DATA.ROUTES.dantes;
        var unlockedEnd = engine.getMeta().unlockedEndings;
        for (var e = 0; e < erMeta.endingIds.length; e++) {
          var eid = erMeta.endingIds[e];
          var end = DATA.ENDINGS[eid];
          var got = unlockedEnd.indexOf(eid) !== -1;
          ctx.font = '500 11.5px "PingFang SC", sans-serif';
          var eLines = UI.wrapText(ctx, got ? end.quote : '达成线索：' + end.unlockHint, W - 56);
          var itemH = 42 + eLines.length * 16 + 10;
          UI.drawRoundRect(ctx, 14, cursorY, W - 28, itemH, 12);
          ctx.fillStyle = got ? 'rgba(34, 28, 20, 0.96)' : 'rgba(16, 21, 34, 0.88)';
          ctx.fill();
          ctx.strokeStyle = got ? '#d4af6a' : 'rgba(212, 175, 106, 0.24)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillStyle = got ? '#fff2d8' : '#8a95ab';
          ctx.font = '700 13.5px "Songti SC", serif';
          ctx.fillText(got ? end.code + ' · ' + end.title : end.code + ' · ？？？', 26, cursorY + 11);

          ctx.fillStyle = got ? '#e2d9c8' : '#7c879c';
          ctx.font = '500 11.5px "PingFang SC", sans-serif';
          for (var el = 0; el < eLines.length; el++) {
            ctx.fillText(eLines[el], 26, cursorY + 34 + el * 16);
          }
          cursorY += itemH + 10;
        }
      } else if (kind === 'rashomon') {
        var ev = DATA.RASHOMON_EVENTS[engine.getModalRashomonIdx()] || DATA.RASHOMON_EVENTS[0];
        ctx.font = '500 11px "PingFang SC", sans-serif';
        var evSubLines = UI.wrapText(ctx, ev.subtitle, W - 56);
        var evHeadH = 56 + evSubLines.length * 16 + 10;
        UI.drawRoundRect(ctx, 14, cursorY, W - 28, evHeadH, 12);
        ctx.fillStyle = 'rgba(36, 29, 20, 0.94)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 10.5px "PingFang SC", sans-serif';
        ctx.fillText(ev.dateLabel + ' · ' + ev.placeLabel, 26, cursorY + 10);
        ctx.fillStyle = '#fff3dc';
        ctx.font = '700 14.5px "Songti SC", serif';
        ctx.fillText(ev.title, 26, cursorY + 29);
        ctx.fillStyle = '#d2c9b8';
        ctx.font = '500 11px "PingFang SC", sans-serif';
        for (var es = 0; es < evSubLines.length; es++) {
          ctx.fillText(evSubLines[es], 26, cursorY + 52 + es * 16);
        }
        cursorY += evHeadH + 10;

        for (var re = 0; re < ev.entries.length; re++) {
          (function (entry) {
            var rt = DATA.ROUTES[entry.routeId];
            ctx.font = '500 11.5px "Songti SC", "PingFang SC", serif';
            var mLines = UI.wrapText(ctx, entry.monologue, W - 56);
            var hLines = UI.wrapText(ctx, '注脚：' + entry.hiddenTruth, W - 56);
            var boxH = 54 + (mLines.length + hLines.length) * 17 + 16;

            UI.drawRoundRect(ctx, 14, cursorY, W - 28, boxH, 12);
            ctx.fillStyle = 'rgba(18, 24, 38, 0.95)';
            ctx.fill();
            ctx.strokeStyle = rt.accentColor;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            var pImg = runtime.getImage('assets/portraits/' + entry.character + '.jpg');
            ctx.save();
            ctx.beginPath();
            ctx.arc(42, cursorY + 26, 17, 0, Math.PI * 2);
            ctx.clip();
            if (pImg) UI.drawCoverImage(ctx, pImg, 25, cursorY + 9, 34, 34, true);
            ctx.restore();

            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#fff2d8';
            ctx.font = '700 13px "Songti SC", serif';
            ctx.fillText(rt.shortName + ' · ' + entry.roleTag, 66, cursorY + 11);
            ctx.fillStyle = '#7cc4d9';
            ctx.font = '500 10px "PingFang SC", sans-serif';
            ctx.fillText(entry.chapterShort, 66, cursorY + 29);

            if (cursorY + 42 > bodyTop && cursorY < bodyBottom) {
              UI.drawButton(ctx, W - 96, cursorY + 12, 72, 26, '亲历此幕 →', 'secondary', hits, function () {
                engine.startChapter(entry.chapterId);
              }, { radius: 8, fontSize: 10.5, borderColor: rt.accentColor });
            }

            // Explicitly restore left-top alignment after drawButton (which centers text)
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            var ty = cursorY + 52;
            ctx.fillStyle = '#f2eadc';
            ctx.font = '500 11.5px "Songti SC", "PingFang SC", serif';
            for (var ml = 0; ml < mLines.length; ml++) {
              ctx.fillText(mLines[ml], 26, ty);
              ty += 17;
            }
            ty += 5;
            ctx.fillStyle = '#b4c0d4';
            ctx.font = '500 11px "PingFang SC", sans-serif';
            for (var hl = 0; hl < hLines.length; hl++) {
              ctx.fillText(hLines[hl], 26, ty);
              ty += 17;
            }
            cursorY += boxH + 10;
          })(ev.entries[re]);
        }
      } else if (kind === 'hint') {
        var fImg = runtime.getImage('assets/portraits/faria.jpg');
        ctx.save();
        UI.drawArchPath(ctx, W / 2 - 48, bodyTop + 14, 96, 122, 16);
        ctx.clip();
        if (fImg) UI.drawCoverImage(ctx, fImg, W / 2 - 48, bodyTop + 14, 96, 122, true);
        ctx.restore();
        UI.drawArchPath(ctx, W / 2 - 48, bodyTop + 14, 96, 122, 16);
        ctx.strokeStyle = '#d4af6a';
        ctx.lineWidth = 2;
        ctx.stroke();

        var hintText = engine.getFariaHintText();
        UI.drawRoundRect(ctx, 20, bodyTop + 152, W - 40, 150, 14);
        ctx.fillStyle = '#f2e6cd';
        ctx.fill();
        ctx.strokeStyle = '#a88346';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#2d2013';
        ctx.font = '600 13.5px "Songti SC", "PingFang SC", serif';
        var hLines = UI.wrapText(ctx, hintText, W - 76);
        for (var hi = 0; hi < hLines.length; hi++) {
          ctx.fillText(hLines[hi], 38, bodyTop + 172 + hi * 22);
        }

        UI.drawButton(ctx, 36, bodyTop + 324, W - 72, 44, '多谢恩师指点，返回破局 →', 'primary', hits, function () {
          audio.playSfx('tap');
          engine.closeModal();
        });
      } else if (kind === 'coffee') {
        UI.drawRoundRect(ctx, 18, bodyTop + 12, W - 36, 218, 14);
        ctx.fillStyle = '#f2e6cd';
        ctx.fill();
        ctx.strokeStyle = '#a88346';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#6c4920';
        ctx.font = '700 15px "Songti SC", serif';
        ctx.fillText('致穿过马赛风暴的旅人', W / 2, bodyTop + 28);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#2d2013';
        ctx.font = '500 12.5px "Songti SC", "PingFang SC", serif';
        var note =
          '感谢你读完这部《孤岛归帆》！本作由独立创作者基于大仲马公版名著原创改编，全篇绝不锁主线结局，也不设任何体力或强制弹窗。\n\n如果你喜欢这 30 幅古典油画与四重罗生门故事，欢迎用零花钱之外最温柔的方式请作者喝一杯虚拟马赛咖啡：';
        var cLines = UI.wrapText(ctx, note, W - 68);
        for (var ci = 0; ci < cLines.length; ci++) {
          ctx.fillText(cLines[ci], 34, bodyTop + 56 + ci * 20);
        }

        var liveCoffeeAd = Boolean(ads && ads.isLiveAd && ads.isLiveAd('coffee_tip'));
        UI.drawButton(
          ctx,
          24,
          bodyTop + 250,
          W - 48,
          44,
          liveCoffeeAd ? '🎬 看 1 次支持广告 · 请喝马赛咖啡' : '☕ 敬上一杯马赛咖啡（为作者喝彩）',
          'primary',
          hits,
          function () {
            if (ads && liveCoffeeAd) {
              ads.showRewardedAd('coffee_tip', '支持作者一杯马赛咖啡', function () {
                engine.recordCoffeeSupport();
                engine.closeModal();
              });
            } else {
              engine.recordCoffeeSupport();
              engine.closeModal();
            }
          },
          { fontSize: 12.5 }
        );

        if (runtime.isShareEnabled && runtime.isShareEnabled()) {
          UI.drawButton(ctx, 24, bodyTop + 306, W - 48, 42, '📨 分享给 1 位微信好友（免费助力）', 'secondary', hits, function () {
            audio.playSfx('seal');
            var ok = runtime.shareToFriend('刚打通了《孤岛归帆》！4 视角古典油画互动剧太绝了，强烈推荐！');
            if (!ok) runtime.showToast('感谢分享心意！真机可直接发送给好友');
            engine.closeModal();
          }, { fontSize: 12 });
        }

        var count = engine.getCoffeeSupportedCount();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#9aa4b8';
        ctx.font = '500 11px "PingFang SC", sans-serif';
        ctx.fillText(
          count > 0 ? '✦ 本次已请作者喝了 ' + count + ' 杯马赛咖啡，万分感激！' : '纯自愿支持，不解锁也不限制任何游戏内容',
          W / 2,
          bodyTop + 368
        );
      } else if (kind === 'favorite') {
        UI.drawRoundRect(ctx, 18, bodyTop + 12, W - 36, 234, 14);
        ctx.fillStyle = '#f2e6cd';
        ctx.fill();
        ctx.strokeStyle = '#a88346';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#6c4920';
        ctx.font = '700 15.5px "Songti SC", serif';
        ctx.fillText('两步收藏《孤岛归帆》', W / 2, bodyTop + 28);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#2d2013';
        ctx.font = '600 13px "Songti SC", "PingFang SC", serif';
        var steps = [
          '① 点击屏幕右上角微信胶囊的「···」菜单按钮',
          '② 选择「添加到我的小程序」或「收藏」',
          '✦ 收藏后，只需在微信聊天界面轻轻下拉即可一键续读你的 4 视角独立存档，且已定制专属古典油画收藏卡片！'
        ];
        var fy = bodyTop + 62;
        for (var si = 0; si < steps.length; si++) {
          var fLines = UI.wrapText(ctx, steps[si], W - 72);
          for (var fl = 0; fl < fLines.length; fl++) {
            ctx.fillText(fLines[fl], 36, fy);
            fy += 21;
          }
          fy += 10;
        }

        var isFav = Boolean(engine.getMeta().isFavorited);
        UI.drawButton(
          ctx,
          24,
          bodyTop + 266,
          W - 48,
          44,
          isFav ? '★ 已点亮收藏徽章 · 返回继续阅读' : '★ 我已完成右上角收藏（点亮徽章）',
          'primary',
          hits,
          function () {
            if (!isFav) engine.markFavoritedManually();
            engine.closeModal();
          },
          { fontSize: 12.5 }
        );

        if (runtime.isShareEnabled && runtime.isShareEnabled()) {
          UI.drawButton(
            ctx,
            24,
            bodyTop + 322,
            W - 48,
            42,
            '↗ 顺手转发给微信好友一起破局',
            'secondary',
            hits,
            function () {
              audio.playSfx('seal');
              engine.recordShareAction();
              var ok = runtime.shareToFriend();
              if (!ok) runtime.showToast('已准备微信转发卡片（真机可直接发送给好友）');
              engine.closeModal();
            },
            { fontSize: 12 }
          );
        }
      } else if (kind === 'age') {
        UI.drawRoundRect(ctx, 18, bodyTop + 12, W - 36, 304, 14);
        ctx.fillStyle = '#f2e6cd';
        ctx.fill();
        ctx.strokeStyle = '#a88346';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#2d2013';
        ctx.font = '500 12.5px "PingFang SC", "Songti SC", sans-serif';
        var ageLines = UI.wrapText(
          ctx,
          '1、本游戏是一款以19世纪古典文学风格为背景的竖屏多视角交互剧情与轻度解谜游戏，适用于年满12周岁及以上的用户，建议未成年人在家长监护下使用游戏产品。\n\n2、本游戏以历史文学叙事、线索梳理推理、机关解谜与正向人文抉择为核心玩法，采用古典油画美术风格，不含暴力恐怖或低俗画面，倡导诚信、感恩、希望与宽容的正向价值观。\n\n3、本游戏为纯单机剧情体验，不含真实货币充值付费、不含随机抽取付费道具、不含陌生人语音文字聊天社交系统。',
          W - 68
        );
        for (var al = 0; al < ageLines.length; al++) {
          ctx.fillText(ageLines[al], 34, bodyTop + 28 + al * 20);
        }

        UI.drawButton(ctx, 32, bodyTop + 332, W - 64, 42, '查看用户隐私保护指引', 'secondary', hits, function () {
          audio.playSfx('tap');
          engine.openModal('privacy');
        }, { fontSize: 12 });

        UI.drawButton(ctx, 32, bodyTop + 384, W - 64, 44, '我知道了', 'primary', hits, function () {
          audio.playSfx('tap');
          engine.closeModal();
        });
      } else if (kind === 'privacy') {
        UI.drawRoundRect(ctx, 18, bodyTop + 12, W - 36, 290, 14);
        ctx.fillStyle = '#f2e6cd';
        ctx.fill();
        ctx.strokeStyle = '#a88346';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#2d2013';
        ctx.font = '500 12.5px "PingFang SC", "Songti SC", sans-serif';
        var pvLines = UI.wrapText(
          ctx,
          '欢迎来到《孤岛归帆》！我们高度重视您的个人信息与隐私保护：\n\n1、本小游戏为纯本地离线互动剧，不会收集、上传或共享您的手机号、微信号、通讯录、相册、麦克风或地理位置等任何敏感个人信息。\n\n2、本小游戏仅使用微信本地存储（Storage）保存您的章节进度、密档与结局解锁记录；您可随时删除小游戏清除本地存档。\n\n3、点击“同意并翻开手札”即表示您已阅读并知晓本隐私保护指引。',
          W - 68
        );
        for (var pl = 0; pl < pvLines.length; pl++) {
          ctx.fillText(pvLines[pl], 34, bodyTop + 28 + pl * 20);
        }

        UI.drawButton(ctx, 24, bodyTop + 322, W - 48, 44, '同意并翻开手札 →', 'primary', hits, function () {
          engine.acceptPrivacy();
        });
        UI.drawButton(ctx, 24, bodyTop + 378, W - 48, 40, '暂不同意（退出小游戏）', 'secondary', hits, function () {
          engine.rejectPrivacy();
        }, { fontSize: 12 });
      }

      ctx.restore();

      // Draw top-right capsule arrow OUTSIDE clip rect so it points cleanly to WeChat "···"
      if (kind === 'favorite') {
        var capX = runtime.capsuleRect ? runtime.capsuleRect.left + runtime.capsuleRect.width * 0.25 : W - 68;
        var capY = runtime.capsuleRect ? runtime.capsuleRect.bottom + 4 : runtime.safeTop + 6;
        ctx.save();
        ctx.strokeStyle = '#f6db96';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(capX, sheetY - 4);
        ctx.lineTo(capX, capY + 8);
        ctx.stroke();
        ctx.fillStyle = '#f6db96';
        ctx.beginPath();
        ctx.moveTo(capX, capY);
        ctx.lineTo(capX - 8, capY + 13);
        ctx.lineTo(capX + 8, capY + 13);
        ctx.closePath();
        ctx.fill();
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.font = '700 11.5px "PingFang SC", sans-serif';
        ctx.fillText('点此处「···」添加收藏', capX - 14, capY + 24);
        ctx.restore();
      }
      activeScrollMax = Math.max(0, cursorY + scrollY - bodyBottom + 16);

      // Present Evidence Footer CTA inside Clues Drawer
      if (kind === 'clues' && engine.getCurrentNode().type === 'present_evidence') {
        var chosen = engine.getModalSelectedClue();
        if (chosen && DATA.CLUES[chosen]) {
          UI.drawButton(
            ctx,
            16,
            H - runtime.safeBottom - 50,
            W - 32,
            42,
            '⚖ 出示证物：' + DATA.CLUES[chosen].name,
            'primary',
            hits,
            function () {
              engine.presentEvidence(chosen);
            }
          );
        }
      }
    }

    function renderToastAndFx() {
      var fx = engine.getFlashEffect();
      if (fx) {
        if (fx.kind === 'gold-flash') {
          ctx.fillStyle = 'rgba(240, 210, 130, 0.24)';
          ctx.fillRect(0, 0, W, H);
        } else if (fx.kind === 'flash') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
          ctx.fillRect(0, 0, W, H);
        }
      }

      var toast = engine.getToast();
      if (toast) {
        var ty = engine.getScreen() === 'ending' ? H - runtime.safeBottom - 58 : runtime.safeTop + 72;
        UI.drawRoundRect(ctx, 24, ty, W - 48, 46, 12);
        ctx.fillStyle = 'rgba(30, 24, 16, 0.96)';
        ctx.fill();
        ctx.strokeStyle = '#f0d9a8';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#7cc4d9';
        ctx.font = '600 10px "PingFang SC", sans-serif';
        ctx.fillText(toast.sub, W / 2, ty + 14);
        ctx.fillStyle = '#fff4de';
        ctx.font = '700 13px "Songti SC", serif';
        ctx.fillText(toast.title, W / 2, ty + 32);
      }
    }

    function renderFrame() {
      // Lock virtual coordinate transform every frame & sync live W/H (critical for HarmonyOS & foldables)
      if (runtime.beginFrame) runtime.beginFrame();
      W = runtime.width;
      H = runtime.height;
      hits.length = 0;
      activeScrollMax = 0;

      var scr = engine.getScreen();
      if (scr === 'splash') renderSplash();
      else if (scr === 'title') renderTitle();
      else if (scr === 'play') renderPlay();
      else if (scr === 'ending') renderEnding();

      if (engine.getModal()) renderModal();

      // Rewarded Ad preview overlay when adUnitId is not yet configured (dev/internal test)
      var adPrev = ads && ads.getPreviewOverlay();
      if (adPrev) {
        hits.length = 0;
        ctx.fillStyle = 'rgba(5, 8, 15, 0.92)';
        ctx.fillRect(0, 0, W, H);
        UI.drawRoundRect(ctx, 28, H * 0.36, W - 56, 168, 16);
        ctx.fillStyle = 'rgba(18, 24, 38, 0.98)';
        ctx.fill();
        ctx.strokeStyle = '#e2be76';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f0d9a8';
        ctx.font = '700 15px "Songti SC", serif';
        ctx.fillText('🎬 ' + adPrev.label, W / 2, H * 0.36 + 42);

        ctx.fillStyle = '#aeb8cc';
        ctx.font = '500 11.5px "PingFang SC", sans-serif';
        ctx.fillText('微信流量主激励视频预埋位（开通后将播放官方广告）', W / 2, H * 0.36 + 76);

        var pRatio = Math.min(1, (Date.now() - adPrev.startedAt) / adPrev.durationMs);
        UI.drawRoundRect(ctx, 56, H * 0.36 + 112, W - 112, 10, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fill();
        UI.drawRoundRect(ctx, 56, H * 0.36 + 112, Math.max(10, (W - 112) * pRatio), 10, 5);
        ctx.fillStyle = '#e8c882';
        ctx.fill();
      }

      renderToastAndFx();
    }

    return { renderFrame: renderFrame };
  }

  var api = { createRenderer: createRenderer };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_RENDERER = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
