System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, CryptoService, _crd;

  _export("CryptoService", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "df235Ws5e1HRJJt3mVY7j6l", "CryptoService", undefined);

      _export("CryptoService", CryptoService = class CryptoService {
        static encrypt(text) {
          return this.xor(text);
        }

        static decrypt(text) {
          return this.xor(text);
        }

        static xor(text) {
          const chars = Array.from(text).map((char, index) => {
            const code = char.charCodeAt(0) ^ this.key.charCodeAt(index % this.key.length);
            return String.fromCharCode(code);
          });
          return chars.join('');
        }

      });

      CryptoService.key = 'rebirth-simulator-demo-key';

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=f6c7b389e2434e8f98f21af77f84c717f595fafe.js.map