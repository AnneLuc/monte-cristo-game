// WeChat Mini Game Rewarded Video Ad wrapper (流量主激励视频预埋模块)
// 累计 UV 达 1000 开通微信流量主后，只需将下方 AD_UNIT_IDS 填入你在公众平台创建的广告位 ID 即可自动生效！
(function (root) {
  // ===== 流量主配置区（开通后替换为真实 adunit-xxxxxxxxxxxxxxxx）=====
  var AD_UNIT_IDS = {
    unlock_route: '', // 激励位 1：永久解锁新角色视角全 4 幕
    faria_hint: '',   // 激励位 2：推理/破谎/指证关卡「法利亚神父锦囊」
    coffee_tip: ''    // 激励位 3：结局页自愿「看 1 次支持广告请作者喝马赛咖啡」
  };
  // ==================================================================

  function createAdManager(runtime, audio) {
    var adInstances = {};
    var previewOverlay = null; // { slot, label, startedAt, durationMs, onReward }

    function getUnitId(slot) {
      return (AD_UNIT_IDS && AD_UNIT_IDS[slot]) || '';
    }

    function ensureWxAd(slot, unitId) {
      if (adInstances[slot]) return adInstances[slot];
      if (typeof wx !== 'undefined' && typeof wx.createRewardedVideoAd === 'function' && unitId) {
        try {
          var ad = wx.createRewardedVideoAd({ adUnitId: unitId });
          ad.onError(function () {});
          adInstances[slot] = ad;
          return ad;
        } catch (e) {
          return null;
        }
      }
      return null;
    }

    function showRewardedAd(slot, label, onReward, onCancel) {
      var unitId = getUnitId(slot);
      var ad = ensureWxAd(slot, unitId);

      // 1. 真实微信流量主激励视频通道（填写 adUnitId 后自动走官方广告）
      if (ad) {
        var handled = false;
        var closeHandler = function (res) {
          if (handled) return;
          handled = true;
          try {
            if (typeof ad.offClose === 'function') ad.offClose(closeHandler);
          } catch (e) {}
          var completed = !res || res.isEnded;
          if (completed) {
            audio.playSfx('present_ok');
            if (onReward) onReward();
          } else if (onCancel) {
            onCancel();
          }
        };
        ad.onClose(closeHandler);
        ad.show().catch(function () {
          ad.load()
            .then(function () {
              return ad.show();
            })
            .catch(function () {
              // 若广告拉取失败，不卡死玩家体验，直接回退发放奖励并轻提示
              if (!handled) {
                handled = true;
                try {
                  if (typeof ad.offClose === 'function') ad.offClose(closeHandler);
                } catch (e) {}
                runtime.showToast('暂无可播广告，已为您直接开启礼遇');
                if (onReward) onReward();
              }
            });
        });
        return;
      }

      // 2. 内测/未开通流量主预埋演示模式（1.6 秒优雅过渡后发放奖励，零卡关）
      audio.playSfx('seal');
      previewOverlay = {
        slot: slot,
        label: label || '流量主激励视频预埋位',
        startedAt: Date.now(),
        durationMs: 1600,
        onReward: onReward
      };
    }

    function tick() {
      if (!previewOverlay) return;
      if (Date.now() - previewOverlay.startedAt >= previewOverlay.durationMs) {
        var cb = previewOverlay.onReward;
        previewOverlay = null;
        audio.playSfx('present_ok');
        if (cb) cb();
      }
    }

    return {
      AD_UNIT_IDS: AD_UNIT_IDS,
      isConfigured: function (slot) {
        return Boolean(getUnitId(slot));
      },
      showRewardedAd: showRewardedAd,
      getPreviewOverlay: function () {
        return previewOverlay;
      },
      tick: tick
    };
  }

  var api = { createAdManager: createAdManager, AD_UNIT_IDS: AD_UNIT_IDS };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.MC_ADS = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
