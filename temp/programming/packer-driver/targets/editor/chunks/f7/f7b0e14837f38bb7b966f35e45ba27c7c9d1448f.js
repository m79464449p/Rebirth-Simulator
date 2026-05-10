System.register(["__unresolved_0", "cc"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ConditionParser, _crd, COMPARE_PATTERN;

  function _reportPossibleCrUseOfGameSnapshot(extras) {
    _reporterNs.report("GameSnapshot", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStatMap(extras) {
    _reporterNs.report("StatMap", "../config/GameTypes", _context.meta, extras);
  }

  _export("ConditionParser", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b775aoZZLROyJE9DHFEgZVH", "ConditionParser", undefined);

      COMPARE_PATTERN = /^([a-zA-Z_][\w]*)\s*(>=|<=|==|!=|>|<)\s*(-?\d+(?:\.\d+)?|"[^"]*"|'[^']*')$/;

      _export("ConditionParser", ConditionParser = class ConditionParser {
        static evaluate(condition, snapshot) {
          if (!condition || condition.trim().length === 0) {
            return true;
          }

          const clauses = condition.split(/\s*&&\s*/);
          return clauses.every(clause => this.evaluateClause(clause.trim(), snapshot));
        }

        static evaluateClause(clause, snapshot) {
          const match = clause.match(COMPARE_PATTERN);

          if (!match) {
            console.warn(`[ConditionParser] Unsupported condition: ${clause}`);
            return false;
          }

          const [, key, op, rawExpected] = match;
          const actual = this.readValue(key, snapshot);
          const expected = this.parseExpected(rawExpected);
          return this.compare(actual, expected, op);
        }

        static readValue(key, snapshot) {
          if (key === 'age') {
            return snapshot.age;
          }

          if (key === 'eventId') {
            return snapshot.eventId;
          }

          return snapshot.stats[key];
        }

        static parseExpected(raw) {
          if (raw.startsWith('"') && raw.endsWith('"') || raw.startsWith("'") && raw.endsWith("'")) {
            return raw.slice(1, -1);
          }

          return Number(raw);
        }

        static compare(actual, expected, op) {
          if (actual === undefined) {
            return false;
          }

          switch (op) {
            case '>=':
              return Number(actual) >= Number(expected);

            case '<=':
              return Number(actual) <= Number(expected);

            case '>':
              return Number(actual) > Number(expected);

            case '<':
              return Number(actual) < Number(expected);

            case '==':
              return actual === expected;

            case '!=':
              return actual !== expected;

            default:
              return false;
          }
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=f7b0e14837f38bb7b966f35e45ba27c7c9d1448f.js.map