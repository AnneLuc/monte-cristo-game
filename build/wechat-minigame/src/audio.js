// Lightweight zero-dependency classical WebAudio BGM & SFX engine for WeChat Mini Game & Browser
(function (root) {
  function createAudioEngine() {
    var ctx = null;
    var masterGain = null;
    var bgmOn = true;
    var sfxOn = true;
    var currentTheme = 'marseille';
    var timer = null;
    var step = 0;

    function ensureContext() {
      if (ctx) return ctx;
      try {
        if (typeof wx !== 'undefined' && typeof wx.createWebAudioContext === 'function') {
          ctx = wx.createWebAudioContext();
        } else if (typeof window !== 'undefined') {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) ctx = new Ctx();
        }
        if (ctx) {
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.52;
          masterGain.connect(ctx.destination);
        }
      } catch (e) {
        ctx = null;
      }
      return ctx;
    }

    function unlock() {
      var c = ensureContext();
      if (!c) return;
      try {
        if (c.state === 'suspended' && typeof c.resume === 'function') {
          c.resume();
        }
      } catch (e) {}
      if (bgmOn && !timer) {
        startLoop();
      }
    }

    function playTone(freq, dur, vol, type, startOffset) {
      var c = ensureContext();
      if (!c || !masterGain || !freq) return;
      try {
        var now = c.currentTime + (startOffset || 0);
        var osc = c.createOscillator();
        var g = c.createGain();
        var lp = c.createBiquadFilter();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2200, now);
        lp.frequency.exponentialRampToValueAtTime(520, now + dur);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(lp);
        lp.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + dur + 0.04);
      } catch (e) {}
    }

    var THEMES = {
      marseille: {
        tempo: 560,
        notes: [293.66, 369.99, 440, 587.33, 329.63, 440, 493.88, 659.25],
        bass: [146.83, 110, 123.47, 98]
      },
      salon: {
        tempo: 600,
        notes: [440, 523.25, 659.25, 587.33, 523.25, 493.88, 440, 392],
        bass: [110, 174.61, 130.81, 164.81]
      },
      prison: {
        tempo: 860,
        notes: [293.66, 0, 349.23, 329.63, 261.63, 0, 220, 261.63],
        bass: [73.42, 65.41, 58.27, 73.42]
      },
      storm: {
        tempo: 440,
        notes: [130.81, 155.56, 196, 155.56, 116.54, 155.56, 196, 174.61],
        bass: [65.41, 58.27, 65.41, 73.42]
      },
      paris_waltz: {
        tempo: 480,
        notes: [659.25, 587.33, 523.25, 493.88, 523.25, 440, 415.3, 440],
        bass: [110, 164.81, 174.61, 164.81]
      },
      bourse: {
        tempo: 450,
        notes: [196, 233.08, 293.66, 233.08, 174.61, 233.08, 293.66, 261.63],
        bass: [98, 87.31, 98, 82.41]
      },
      candlelight: {
        tempo: 680,
        notes: [329.63, 392, 493.88, 440, 392, 329.63, 293.66, 329.63],
        bass: [164.81, 130.81, 98, 123.47]
      }
    };

    function startLoop() {
      if (timer) clearInterval(timer);
      if (!bgmOn) return;
      var cfg = THEMES[currentTheme] || THEMES.marseille;
      timer = setInterval(function () {
        if (!bgmOn) return;
        var tCfg = THEMES[currentTheme] || THEMES.marseille;
        var note = tCfg.notes[step % tCfg.notes.length];
        if (note > 0) {
          playTone(note, 1.4, 0.16, 'triangle', 0);
          playTone(note * 2, 0.9, 0.04, 'sine', 0);
        }
        if (step % 4 === 0) {
          var b = tCfg.bass[Math.floor(step / 4) % tCfg.bass.length];
          playTone(b, 2.2, 0.15, 'sawtooth', 0);
        }
        step++;
      }, cfg.tempo);
    }

    function setThemeForScene(scene) {
      var map = {
        sc_marseille_harbor: 'marseille',
        sc_sunrise_sea: 'marseille',
        sc_catalan_village: 'salon',
        sc_villefort_office: 'prison',
        sc_villefort_mansion: 'prison',
        sc_chateau_if: 'prison',
        sc_stormy_sea: 'storm',
        sc_monte_cristo_cave: 'storm',
        sc_roman_catacomb: 'storm',
        sc_auteuil_garden: 'paris_waltz',
        sc_paris_chamber: 'paris_waltz',
        sc_paris_bourse: 'bourse',
        sc_morrel_study: 'candlelight',
        sc_mercedes_night: 'candlelight'
      };
      var next = map[scene] || 'marseille';
      if (next === currentTheme && timer) return;
      currentTheme = next;
      step = 0;
      if (bgmOn && ctx) startLoop();
    }

    function toggleBgm() {
      bgmOn = !bgmOn;
      if (bgmOn) {
        unlock();
        startLoop();
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
      return bgmOn;
    }

    function playSfx(kind) {
      if (!sfxOn) return;
      unlock();
      if (kind === 'tap') playTone(520, 0.08, 0.16, 'sine', 0);
      else if (kind === 'paper' || kind === 'seal') {
        playTone(392, 0.18, 0.18, 'triangle', 0);
        playTone(587.33, 0.25, 0.16, 'triangle', 0.06);
      } else if (kind === 'clue' || kind === 'present_ok') {
        playTone(440, 0.22, 0.2, 'triangle', 0);
        playTone(554.37, 0.22, 0.2, 'triangle', 0.08);
        playTone(659.25, 0.45, 0.22, 'triangle', 0.16);
      } else if (kind === 'present_fail' || kind === 'thunder') {
        playTone(130.81, 0.45, 0.24, 'sawtooth', 0);
        playTone(116.54, 0.5, 0.22, 'sawtooth', 0.09);
      } else if (kind === 'chord' || kind === 'identity') {
        playTone(220, 0.6, 0.18, 'triangle', 0);
        playTone(261.63, 0.6, 0.16, 'triangle', 0.05);
        playTone(329.63, 0.75, 0.18, 'triangle', 0.1);
      } else {
        playTone(480, 0.1, 0.12, 'sine', 0);
      }
    }

    return {
      unlock: unlock,
      isBgmOn: function () {
        return bgmOn;
      },
      toggleBgm: toggleBgm,
      setThemeForScene: setThemeForScene,
      playSfx: playSfx
    };
  }

  var api = { createAudioEngine: createAudioEngine };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_AUDIO = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
