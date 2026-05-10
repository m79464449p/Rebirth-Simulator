System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, sys, CryptoService, SaveSystem, _crd, SAVE_KEY;

  function _reportPossibleCrUseOfGameSnapshot(extras) {
    _reporterNs.report("GameSnapshot", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCryptoService(extras) {
    _reporterNs.report("CryptoService", "./CryptoService", _context.meta, extras);
  }

  _export("SaveSystem", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      sys = _cc.sys;
    }, function (_unresolved_2) {
      CryptoService = _unresolved_2.CryptoService;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "d4fc6PlvGNPNb5v+IqIUbrf", "SaveSystem", undefined);

      __checkObsolete__(['sys']);

      SAVE_KEY = 'rebirth-simulator-save';

      _export("SaveSystem", SaveSystem = class SaveSystem {
        static save(snapshot) {
          const payload = JSON.stringify(snapshot);
          const encrypted = this.toHex((_crd && CryptoService === void 0 ? (_reportPossibleCrUseOfCryptoService({
            error: Error()
          }), CryptoService) : CryptoService).encrypt(payload));
          sys.localStorage.setItem(SAVE_KEY, encrypted);
        }

        static load() {
          const raw = sys.localStorage.getItem(SAVE_KEY);

          if (!raw) {
            return null;
          }

          try {
            const payload = (_crd && CryptoService === void 0 ? (_reportPossibleCrUseOfCryptoService({
              error: Error()
            }), CryptoService) : CryptoService).decrypt(this.fromHex(raw));
            return JSON.parse(payload);
          } catch (error) {
            console.warn('[SaveSystem] Failed to load save, clearing corrupted data.', error);
            this.clear();
            return null;
          }
        }

        static clear() {
          sys.localStorage.removeItem(SAVE_KEY);
        }

        static toHex(text) {
          return Array.from(text).map(char => char.charCodeAt(0).toString(16).padStart(4, '0')).join('');
        }

        static fromHex(hex) {
          const chars = [];

          for (let index = 0; index < hex.length; index += 4) {
            chars.push(String.fromCharCode(parseInt(hex.slice(index, index + 4), 16)));
          }

          return chars.join('');
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=f9f6f8291b933f8e53e5e0f310494f1287d16558.js.map