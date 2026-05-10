System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, PlatformBridge, _crd;

  _export("PlatformBridge", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "98e99v2GJhM0qmeiXUiNd06", "PlatformBridge", undefined);

      _export("PlatformBridge", PlatformBridge = class PlatformBridge {
        static showRewardedVideoAd(onReward) {
          console.log('[PlatformBridge] Rewarded video is not wired yet, grant reward in demo mode.');
          onReward();
        }

        static share(title, query) {
          if (query === void 0) {
            query = '';
          }

          console.log("[PlatformBridge] Share: " + title, query);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=61e53519db42c8cf29823d7f7ca34abb944b748c.js.map