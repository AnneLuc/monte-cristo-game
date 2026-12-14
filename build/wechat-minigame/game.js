// Official WeChat Mini Game entry point (game.js) — also compatible with browser preview.html
(function (root) {
  var isCjs = typeof require === 'function' && typeof module !== 'undefined';
  var DATA = isCjs ? require('./data/bundle.js') : root.MC_GAME_DATA;
  var RUNTIME = isCjs ? require('./src/runtime.js') : root.MC_RUNTIME;
  var AUDIO = isCjs ? require('./src/audio.js') : root.MC_AUDIO;
  var ADS = isCjs ? require('./src/ads.js') : root.MC_ADS;
  var ENGINE = isCjs ? require('./src/engine.js') : root.MC_ENGINE;
  var UI = isCjs ? require('./src/uiPrimitives.js') : root.MC_UI;
  var OVERLAYS = isCjs ? require('./src/minigamesCanvas.js') : root.MC_OVERLAYS;
  var RENDERER = isCjs ? require('./src/renderer.js') : root.MC_RENDERER;

  function boot(opts) {
    var runtime = RUNTIME.createRuntime(opts);
    var audio = AUDIO.createAudioEngine();
    var ads = ADS.createAdManager(runtime, audio);
    var engine = ENGINE.createEngine(DATA, runtime, audio);
    var overlays = OVERLAYS.createOverlayRenderer(UI, DATA, runtime, audio, ads);
    var renderer = RENDERER.createRenderer(runtime, UI, overlays, DATA, engine, audio, ads);

    // Preload title portraits & backdrops for instant crispness
    ['count', 'mercedes', 'villefort', 'danglars', 'faria'].forEach(function (id) {
      runtime.getImage('assets/portraits/' + id + '.jpg');
    });
    ['sc_sunrise_sea', 'sc_catalan_village', 'sc_villefort_mansion', 'sc_paris_bourse'].forEach(function (id) {
      runtime.getImage('assets/scenes/' + id + '.jpg');
    });

    var lastTs = Date.now();
    function loop() {
      var now = Date.now();
      var dt = Math.min(80, now - lastTs);
      lastTs = now;
      engine.tick(dt);
      ads.tick();
      renderer.renderFrame();
      runtime.raf(loop);
    }
    runtime.raf(loop);

    return { runtime: runtime, engine: engine, audio: audio, ads: ads };
  }

  if (RUNTIME.isWeChatMiniGame()) {
    boot();
  } else {
    root.MC_BOOT = boot;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
