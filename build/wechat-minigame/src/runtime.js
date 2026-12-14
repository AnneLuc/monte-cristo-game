// Unified runtime adapter for WeChat Mini Game (wx) and local browser Canvas preview
(function (root) {
  function isWeChatMiniGame() {
    return typeof wx !== 'undefined' && typeof wx.createCanvas === 'function';
  }

  function createRuntime(options) {
    var isWx = isWeChatMiniGame();
    var canvas;
    var width;
    var height;
    var dpr;
    var safeTop = 14;
    var safeBottom = 16;
    var capsuleRight = 0;
    var capsuleRect = null;

    if (isWx) {
      var sys =
        typeof wx.getWindowInfo === 'function'
          ? wx.getWindowInfo()
          : wx.getSystemInfoSync();
      width = sys.windowWidth || 390;
      height = sys.windowHeight || 844;
      dpr = Math.min(sys.pixelRatio || 2, 3);
      safeTop = (sys.safeArea && sys.safeArea.top) || sys.statusBarHeight || 24;
      safeBottom =
        sys.safeArea && sys.screenHeight
          ? Math.max(12, sys.screenHeight - sys.safeArea.bottom)
          : 16;

      // Avoid WeChat top-right capsule button cleanly & record exact rect for Favorite Guide arrow
      try {
        if (typeof wx.getMenuButtonBoundingClientRect === 'function') {
          var rect = wx.getMenuButtonBoundingClientRect();
          if (rect && rect.bottom) {
            capsuleRect = rect;
            safeTop = Math.max(safeTop, rect.bottom + 6);
            capsuleRight = Math.max(0, width - rect.left + 8);
          }
        }
      } catch (e) {}

      canvas = wx.createCanvas();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    } else {
      canvas = (options && options.canvas) || document.getElementById('game-canvas');
      width = (options && options.width) || 390;
      height = (options && options.height) || 844;
      dpr = Math.min(window.devicePixelRatio || 2, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      safeTop = 14;
      safeBottom = 16;
    }

    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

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
    var sharePayload = {
      title: '《基督山：归来手札》四视角古典油画互动推理剧，等你来破局！',
      imageUrl: 'assets/scenes/sc_sunrise_sea.jpg',
      query: 'route=dantes&from=share'
    };
    var favoritePayload = {
      title: '《基督山：归来手札》· 多视角罗生门',
      imageUrl: 'assets/scenes/sc_sunrise_sea.jpg',
      query: 'route=dantes&from=favorite'
    };
    var onShowListeners = [];

    function isFavoriteScene(scene) {
      // 1104: 从我的小程序进入, 1089: 微信聊天主界面下拉, 1003/1103/1023: 收藏/桌面入口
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
        if (typeof wx.onAddToFavorites === 'function') {
          wx.onAddToFavorites(function () {
            return {
              title: favoritePayload.title,
              imageUrl: favoritePayload.imageUrl,
              query: favoritePayload.query
            };
          });
        }
        if (typeof wx.onShow === 'function') {
          wx.onShow(function (res) {
            var info = readLaunchContext(res);
            for (var i = 0; i < onShowListeners.length; i++) {
              onShowListeners[i](info);
            }
          });
        }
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

    // Unified touch/pointer input (tap, drag/scroll, press/release)
    var listeners = { down: [], move: [], up: [] };

    function emit(kind, pt) {
      var list = listeners[kind];
      for (var i = 0; i < list.length; i++) {
        list[i](pt);
      }
    }

    if (isWx) {
      wx.onTouchStart(function (e) {
        var t = e.touches && e.touches[0];
        if (!t) return;
        emit('down', { x: t.clientX, y: t.clientY });
      });
      wx.onTouchMove(function (e) {
        var t = e.touches && e.touches[0];
        if (!t) return;
        emit('move', { x: t.clientX, y: t.clientY });
      });
      wx.onTouchEnd(function (e) {
        var t = (e.changedTouches && e.changedTouches[0]) || { clientX: 0, clientY: 0 };
        emit('up', { x: t.clientX, y: t.clientY });
      });
    } else {
      var dragging = false;
      function toLocal(ev) {
        var rect = canvas.getBoundingClientRect();
        var cx = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
        var cy = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
        return {
          x: ((cx - rect.left) / rect.width) * width,
          y: ((cy - rect.top) / rect.height) * height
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
      canvas.addEventListener(
        'wheel',
        function (ev) {
          ev.preventDefault();
          emit('move', { x: width / 2, y: height / 2, wheelDeltaY: ev.deltaY });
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

    return {
      isWx: isWx,
      canvas: canvas,
      ctx: ctx,
      width: width,
      height: height,
      dpr: dpr,
      safeTop: safeTop,
      safeBottom: safeBottom,
      capsuleRight: capsuleRight,
      capsuleRect: capsuleRect,
      initialLaunch: initialLaunch,
      getImage: getImage,
      setOnImageLoaded: setOnImageLoaded,
      getStorage: getStorage,
      setStorage: setStorage,
      vibrate: vibrate,
      setShareAndFavoriteContext: setShareAndFavoriteContext,
      shareToFriend: shareToFriend,
      onAppShow: onAppShow,
      showToast: showToast,
      onPointer: onPointer,
      raf: raf
    };
  }

  var api = { createRuntime: createRuntime, isWeChatMiniGame: isWeChatMiniGame };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_RUNTIME = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
