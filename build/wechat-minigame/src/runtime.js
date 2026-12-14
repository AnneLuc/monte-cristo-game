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

      // Avoid WeChat top-right capsule button cleanly
      try {
        if (typeof wx.getMenuButtonBoundingClientRect === 'function') {
          var rect = wx.getMenuButtonBoundingClientRect();
          if (rect && rect.bottom) {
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

    // WeChat Share integration
    var currentShareTitle = '《基督山：归来手札》四视角古典油画互动推理剧，等你来破局！';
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
              title: currentShareTitle,
              imageUrl: 'assets/scenes/sc_sunrise_sea.jpg'
            };
          });
        }
        if (typeof wx.onShareTimeline === 'function') {
          wx.onShareTimeline(function () {
            return {
              title: currentShareTitle,
              imageUrl: 'assets/scenes/sc_sunrise_sea.jpg'
            };
          });
        }
      } catch (e) {}
    }

    function shareToFriend(customTitle, customImage) {
      var title = customTitle || currentShareTitle;
      currentShareTitle = title;
      if (isWx && typeof wx.shareAppMessage === 'function') {
        try {
          wx.shareAppMessage({
            title: title,
            imageUrl: customImage || 'assets/scenes/sc_sunrise_sea.jpg'
          });
          return true;
        } catch (e) {}
      }
      return false;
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
      getImage: getImage,
      setOnImageLoaded: setOnImageLoaded,
      getStorage: getStorage,
      setStorage: setStorage,
      vibrate: vibrate,
      shareToFriend: shareToFriend,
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
