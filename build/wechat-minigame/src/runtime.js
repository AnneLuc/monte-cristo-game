// Unified runtime adapter for WeChat Mini Game (iOS / Android / HarmonyOS / Foldable) & Browser preview
(function (root) {
  function isWeChatMiniGame() {
    return typeof wx !== 'undefined' && typeof wx.createCanvas === 'function';
  }

  var DESIGN_W = 390;
  var DESIGN_H_FOLD = 844;

  function createRuntime(options) {
    var isWx = isWeChatMiniGame();
    var canvas = isWx
      ? wx.createCanvas()
      : (options && options.canvas) || document.getElementById('game-canvas');
    var ctx = canvas.getContext('2d');

    // Dynamic viewport state (updated on init, resize, and app show for HarmonyOS / Foldables)
    var winW = 390;
    var winH = 844;
    var rawDpr = 2;
    var renderDpr = 2;
    var stageW = DESIGN_W;
    var stageH = 844;
    var viewScale = 1;
    var viewOffsetX = 0;
    var viewOffsetY = 0;
    var safeTop = 18;
    var safeBottom = 16;
    var capsuleRight = 0;
    var capsuleRect = null;

    var runtimeObj = null;

    function getRawSystemMetrics() {
      if (!isWx) {
        var bw = (options && options.width) || 390;
        var bh = (options && options.height) || 844;
        var bdpr = Math.min(window.devicePixelRatio || 2, 2);
        return {
          winW: bw,
          winH: bh,
          rawDpr: bdpr,
          safeArea: null,
          statusBarHeight: 0,
          screenHeight: bh
        };
      }
      var sys = {};
      try {
        sys =
          typeof wx.getWindowInfo === 'function'
            ? wx.getWindowInfo()
            : wx.getSystemInfoSync();
      } catch (e) {
        try {
          sys = wx.getSystemInfoSync() || {};
        } catch (e2) {}
      }
      var w = Number(sys.windowWidth || sys.screenWidth || 390);
      var h = Number(sys.windowHeight || sys.screenHeight || 844);
      var pr = Number(sys.pixelRatio || 2);
      if (!isFinite(pr) || pr <= 0) pr = 2;
      if (!isFinite(w) || w <= 0) w = 390;
      if (!isFinite(h) || h <= 0) h = 844;

      // Some HarmonyOS versions briefly report physical pixels for windowWidth/Height on cold boot
      if (w > 900 && pr >= 2 && w / pr >= 300) {
        w = w / pr;
        h = h / pr;
      }

      return {
        winW: w,
        winH: h,
        rawDpr: pr,
        safeArea: sys.safeArea || null,
        statusBarHeight: Number(sys.statusBarHeight || 24),
        screenHeight: Number(sys.screenHeight || h)
      };
    }

    function recalcViewport(explicitSize) {
      var m = getRawSystemMetrics();
      winW = (explicitSize && explicitSize.windowWidth) || m.winW;
      winH = (explicitSize && explicitSize.windowHeight) || m.winH;
      rawDpr = m.rawDpr;
      renderDpr = Math.min(Math.max(rawDpr, 1), 3);

      // Update backing store resolution
      var targetBufW = Math.round(winW * renderDpr);
      var targetBufH = Math.round(winH * renderDpr);
      if (canvas.width !== targetBufW || canvas.height !== targetBufH) {
        canvas.width = targetBufW;
        canvas.height = targetBufH;
      }
      if (!isWx && canvas.style) {
        canvas.style.width = winW + 'px';
        canvas.style.height = winH + 'px';
      }

      // Compute unified 390-wide logical stage coordinate system
      var aspect = winW / Math.max(1, winH);
      if (aspect > 0.62) {
        // Foldable unfolded / tablet / landscape-ish screen -> crisp centered 9:16 portrait stage
        stageW = DESIGN_W;
        stageH = DESIGN_H_FOLD;
        viewScale = Math.min(winW / stageW, winH / stageH);
        viewOffsetX = (winW - stageW * viewScale) / 2;
        viewOffsetY = (winH - stageH * viewScale) / 2;
      } else {
        // Standard & narrow/tall phones (iOS / Android / HarmonyOS) -> 100% edge-to-edge fill at 390 logical width
        stageW = DESIGN_W;
        viewScale = winW / stageW;
        stageH = Math.max(660, Math.min(980, Math.round(winH / viewScale)));
        viewOffsetX = 0;
        viewOffsetY = (winH - stageH * viewScale) / 2;
      }

      // Normalize safeTop / safeBottom & WeChat top-right capsule (immune to HarmonyOS px-vs-vp bugs)
      var rawSafeTop = 14;
      var rawSafeBottom = 14;
      capsuleRect = null;
      capsuleRight = 0;

      if (isWx) {
        var st = (m.safeArea && Number(m.safeArea.top)) || m.statusBarHeight || 24;
        if (st > winH * 0.25 && rawDpr > 1) st = st / rawDpr;
        rawSafeTop = Math.max(16, Math.min(st, 68));

        if (m.safeArea && m.safeArea.bottom) {
          var sb = m.screenHeight - Number(m.safeArea.bottom);
          if (sb > winH * 0.2 && rawDpr > 1) sb = sb / rawDpr;
          rawSafeBottom = Math.max(12, Math.min(sb, 44));
        }

        try {
          if (typeof wx.getMenuButtonBoundingClientRect === 'function') {
            var r = wx.getMenuButtonBoundingClientRect();
            if (r && r.width > 0 && r.height > 0) {
              var rl = Number(r.left || 0);
              var rr = Number(r.right || 0);
              var rt = Number(r.top || 0);
              var rb = Number(r.bottom || 0);
              var rw = Number(r.width || 0);
              var rh = Number(r.height || 0);
              // HarmonyOS guard: if menu button rect was reported in physical pixels, convert back to logical
              if (rr > winW * 1.08 || rb > winH * 0.25) {
                rl /= rawDpr;
                rr /= rawDpr;
                rt /= rawDpr;
                rb /= rawDpr;
                rw /= rawDpr;
                rh /= rawDpr;
              }
              if (rb > 0 && rb < winH * 0.22 && rl > winW * 0.35) {
                // Convert into virtual stage coordinates
                capsuleRect = {
                  left: (rl - viewOffsetX) / viewScale,
                  right: (rr - viewOffsetX) / viewScale,
                  top: (rt - viewOffsetY) / viewScale,
                  bottom: (rb - viewOffsetY) / viewScale,
                  width: rw / viewScale,
                  height: rh / viewScale
                };
                rawSafeTop = Math.max(rawSafeTop, rb + 6);
                capsuleRight = Math.max(0, (winW - rl + 8) / viewScale);
              }
            }
          }
        } catch (e) {}
      }

      // Clamp virtual safeTop / safeBottom so HUD can never fly off-screen on any HarmonyOS model
      safeTop = Math.max(14, Math.min(Math.round((rawSafeTop - viewOffsetY) / viewScale), 90));
      safeBottom = Math.max(12, Math.min(Math.round(rawSafeBottom / viewScale), 42));

      if (runtimeObj) {
        runtimeObj.width = stageW;
        runtimeObj.height = stageH;
        runtimeObj.dpr = renderDpr;
        runtimeObj.safeTop = safeTop;
        runtimeObj.safeBottom = safeBottom;
        runtimeObj.capsuleRight = capsuleRight;
        runtimeObj.capsuleRect = capsuleRect;
      }
    }

    recalcViewport();

    // Must be called at the start of every frame to lock coordinate transform across HarmonyOS/Android/iOS
    function beginFrame() {
      var sx = canvas.width / Math.max(1, winW);
      var sy = canvas.height / Math.max(1, winH);
      // Clear full physical canvas (handles pillarbox cleanly on foldables/tablets)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#070a12';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lock virtual stage transform
      ctx.setTransform(
        viewScale * sx,
        0,
        0,
        viewScale * sy,
        viewOffsetX * sx,
        viewOffsetY * sy
      );
    }

    // Image cache
    var imageCache = {};
    var onImageLoadedCb = null;

    function getImage(src) {
      if (!src) return null;
      var entry = imageCache[src];
      if (entry) return entry.loaded ? entry.img : null;
      var img = isWx ? wx.createImage() : new Image();
      var record = { img: img, loaded: false, failed: false };
      imageCache[src] = record;
      img.onload = function () {
        record.loaded = true;
        if (onImageLoadedCb) onImageLoadedCb();
      };
      img.onerror = function () {
        record.failed = true;
      };
      img.src = src;
      return null;
    }

    function setOnImageLoaded(cb) {
      onImageLoadedCb = cb;
    }

    // Storage
    function getStorage(key) {
      try {
        var raw = isWx ? wx.getStorageSync(key) : window.localStorage.getItem(key);
        if (!raw) return null;
        return typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch (e) {
        return null;
      }
    }

    function setStorage(key, value) {
      try {
        var s = JSON.stringify(value);
        if (isWx) wx.setStorageSync(key, s);
        else window.localStorage.setItem(key, s);
      } catch (e) {}
    }

    // Haptics
    function vibrate(type) {
      try {
        if (isWx && typeof wx.vibrateShort === 'function') {
          wx.vibrateShort({ type: type || 'light' });
        }
      } catch (e) {}
    }

    // WeChat Share (Friend + Timeline) & Favorite (onAddToFavorites + Launch Scene Detection)
    // 分享总开关：未开通分享权限阶段保持 false（隐藏所有主动分享按钮且不调用分享接口）；后续获权后改为 true 即可一键恢复
    var ENABLE_SHARE = false;
    var sharePayload = {
      title: '《孤岛归帆》四视角古典油画互动推理剧，等你来破局！',
      imageUrl: 'assets/scenes/sc_sunrise_sea.jpg',
      query: 'route=dantes&from=share'
    };
    var favoritePayload = {
      title: '《孤岛归帆》· 多视角罗生门',
      imageUrl: 'assets/scenes/sc_sunrise_sea.jpg',
      query: 'route=dantes&from=favorite'
    };
    var onShowListeners = [];

    function isFavoriteScene(scene) {
      return scene === 1104 || scene === 1089 || scene === 1003 || scene === 1103 || scene === 1023;
    }

    function readLaunchContext(rawOpts) {
      var opts = rawOpts || {};
      var query = opts.query || {};
      var scene = Number(opts.scene || 0);
      return {
        scene: scene,
        fromFavorite: isFavoriteScene(scene) || query.from === 'favorite',
        fromShare: query.from === 'share',
        sharedRoute: query.route || ''
      };
    }

    var initialLaunch = readLaunchContext(
      isWx && typeof wx.getLaunchOptionsSync === 'function' ? wx.getLaunchOptionsSync() : null
    );

    if (isWx) {
      try {
        if (ENABLE_SHARE) {
          if (typeof wx.showShareMenu === 'function') {
            wx.showShareMenu({
              withShareTicket: true,
              menus: ['shareAppMessage', 'shareTimeline']
            });
          }
          if (typeof wx.onShareAppMessage === 'function') {
            wx.onShareAppMessage(function () {
              return {
                title: sharePayload.title,
                imageUrl: sharePayload.imageUrl,
                query: sharePayload.query
              };
            });
          }
          if (typeof wx.onShareTimeline === 'function') {
            wx.onShareTimeline(function () {
              return {
                title: sharePayload.title,
                imageUrl: sharePayload.imageUrl,
                query: sharePayload.query
              };
            });
          }
        }
        if (typeof wx.onAddToFavorites === 'function') {
          wx.onAddToFavorites(function () {
            return {
              title: favoritePayload.title,
              imageUrl: favoritePayload.imageUrl,
              query: favoritePayload.query
            };
          });
        }
        if (typeof wx.onWindowResize === 'function') {
          wx.onWindowResize(function (res) {
            recalcViewport(res);
          });
        }
        if (typeof wx.onShow === 'function') {
          wx.onShow(function (res) {
            // Re-sync viewport on resume (critical for HarmonyOS foldables & cold-boot stabilization)
            recalcViewport();
            var info = readLaunchContext(res);
            for (var i = 0; i < onShowListeners.length; i++) {
              onShowListeners[i](info);
            }
          });
        }
        // Delayed post-boot recheck for HarmonyOS systems whose window metrics settle 150ms after launch
        setTimeout(function () {
          recalcViewport();
        }, 180);
      } catch (e) {}
    }

    function setShareAndFavoriteContext(ctxInfo) {
      if (!ctxInfo) return;
      if (ctxInfo.title) sharePayload.title = ctxInfo.title;
      if (ctxInfo.imageUrl) sharePayload.imageUrl = ctxInfo.imageUrl;
      if (ctxInfo.query) sharePayload.query = ctxInfo.query;
      if (ctxInfo.favTitle) favoritePayload.title = ctxInfo.favTitle;
      if (ctxInfo.imageUrl) favoritePayload.imageUrl = ctxInfo.imageUrl;
      if (ctxInfo.favQuery) favoritePayload.query = ctxInfo.favQuery;
    }

    function shareToFriend(customTitle, customImage, customQuery) {
      if (!ENABLE_SHARE) return false;
      var title = customTitle || sharePayload.title;
      var img = customImage || sharePayload.imageUrl;
      var query = customQuery || sharePayload.query;
      sharePayload.title = title;
      sharePayload.imageUrl = img;
      sharePayload.query = query;
      if (isWx && typeof wx.shareAppMessage === 'function') {
        try {
          wx.shareAppMessage({
            title: title,
            imageUrl: img,
            query: query
          });
          return true;
        } catch (e) {}
      }
      return false;
    }

    function onAppShow(cb) {
      if (typeof cb === 'function') onShowListeners.push(cb);
    }

    function showToast(title) {
      if (isWx && typeof wx.showToast === 'function') {
        try {
          wx.showToast({ title: title, icon: 'none', duration: 2000 });
        } catch (e) {}
      }
    }

    // Unified touch/pointer input with exact inverse stage transform & HarmonyOS physical-px self-healing
    var listeners = { down: [], move: [], up: [], cancel: [] };

    function emit(kind, pt) {
      var list = listeners[kind];
      if (!list) return;
      for (var i = 0; i < list.length; i++) {
        list[i](pt);
      }
    }

    var touchInPhysicalPx = false;

    function mapWxTouchToStage(t) {
      var rx = typeof t.clientX === 'number' ? t.clientX : typeof t.x === 'number' ? t.x : Number(t.pageX || 0);
      var ry = typeof t.clientY === 'number' ? t.clientY : typeof t.y === 'number' ? t.y : Number(t.pageY || 0);

      // HarmonyOS safeguard: detect once if this OS build reports physical px touches, then apply uniformly
      if (!touchInPhysicalPx && rawDpr > 1.2 && (rx > winW * 1.15 || ry > winH * 1.15)) {
        touchInPhysicalPx = true;
      }
      if (touchInPhysicalPx && rawDpr > 1) {
        rx = rx / rawDpr;
        ry = ry / rawDpr;
      }

      return {
        x: (rx - viewOffsetX) / viewScale,
        y: (ry - viewOffsetY) / viewScale
      };
    }

    if (isWx) {
      wx.onTouchStart(function (e) {
        var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
        if (!t) return;
        emit('down', mapWxTouchToStage(t));
      });
      wx.onTouchMove(function (e) {
        var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
        if (!t) return;
        emit('move', mapWxTouchToStage(t));
      });
      wx.onTouchEnd(function (e) {
        var t = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]);
        if (!t) {
          emit('cancel', { x: 0, y: 0 });
          return;
        }
        emit('up', mapWxTouchToStage(t));
      });
      if (typeof wx.onTouchCancel === 'function') {
        wx.onTouchCancel(function () {
          emit('cancel', { x: 0, y: 0 });
        });
      }
    } else {
      var dragging = false;
      function toLocal(ev) {
        var rect = canvas.getBoundingClientRect();
        var cx = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
        var cy = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
        var lx = ((cx - rect.left) / rect.width) * winW;
        var ly = ((cy - rect.top) / rect.height) * winH;
        return {
          x: (lx - viewOffsetX) / viewScale,
          y: (ly - viewOffsetY) / viewScale
        };
      }
      canvas.addEventListener('pointerdown', function (ev) {
        dragging = true;
        emit('down', toLocal(ev));
      });
      window.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        emit('move', toLocal(ev));
      });
      window.addEventListener('pointerup', function (ev) {
        if (!dragging) return;
        dragging = false;
        emit('up', toLocal(ev));
      });
      window.addEventListener('pointercancel', function () {
        dragging = false;
        emit('cancel', { x: 0, y: 0 });
      });
      canvas.addEventListener(
        'wheel',
        function (ev) {
          ev.preventDefault();
          emit('move', { x: stageW / 2, y: stageH / 2, wheelDeltaY: ev.deltaY });
        },
        { passive: false }
      );
    }

    function onPointer(kind, fn) {
      if (listeners[kind]) listeners[kind].push(fn);
    }

    function raf(fn) {
      if (typeof requestAnimationFrame === 'function') {
        return requestAnimationFrame(fn);
      }
      return setTimeout(fn, 16);
    }

    runtimeObj = {
      isWx: isWx,
      canvas: canvas,
      ctx: ctx,
      width: stageW,
      height: stageH,
      dpr: renderDpr,
      safeTop: safeTop,
      safeBottom: safeBottom,
      capsuleRight: capsuleRight,
      capsuleRect: capsuleRect,
      initialLaunch: initialLaunch,
      beginFrame: beginFrame,
      recalcViewport: recalcViewport,
      getImage: getImage,
      setOnImageLoaded: setOnImageLoaded,
      getStorage: getStorage,
      setStorage: setStorage,
      vibrate: vibrate,
      isShareEnabled: function () { return ENABLE_SHARE; },
      setShareAndFavoriteContext: setShareAndFavoriteContext,
      shareToFriend: shareToFriend,
      onAppShow: onAppShow,
      showToast: showToast,
      onPointer: onPointer,
      raf: raf
    };
    return runtimeObj;
  }

  var api = { createRuntime: createRuntime, isWeChatMiniGame: isWeChatMiniGame };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_RUNTIME = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
