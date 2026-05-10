System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ConditionParser, StateManager, _crd, STAT_KEYS;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

  function _reportPossibleCrUseOfConditionParser(extras) {
    _reporterNs.report("ConditionParser", "./ConditionParser", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEndingRule(extras) {
    _reporterNs.report("EndingRule", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventOption(extras) {
    _reporterNs.report("EventOption", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameSnapshot(extras) {
    _reporterNs.report("GameSnapshot", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStatKey(extras) {
    _reporterNs.report("StatKey", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStatMap(extras) {
    _reporterNs.report("StatMap", "../config/GameTypes", _context.meta, extras);
  }

  _export("StateManager", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      ConditionParser = _unresolved_2.ConditionParser;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f21adqf+oNMu4BeusnmHcEG", "StateManager", undefined);

      STAT_KEYS = ['life', 'wealth', 'wisdom', 'charm', 'health'];

      _export("StateManager", StateManager = class StateManager {
        constructor(initStats) {
          this.snapshot = void 0;
          this.snapshot = {
            stats: this.cloneStats(initStats),
            eventId: 'birth',
            age: 1,
            history: []
          };
        }

        getSnapshot() {
          return _extends({}, this.snapshot, {
            stats: this.cloneStats(this.snapshot.stats),
            history: [...this.snapshot.history]
          });
        }

        load(snapshot) {
          this.snapshot = _extends({}, snapshot, {
            stats: this.cloneStats(snapshot.stats),
            history: [...snapshot.history]
          });
        }

        restart(initStats) {
          this.snapshot = {
            stats: this.cloneStats(initStats),
            eventId: 'birth',
            age: 1,
            history: []
          };
          return this.getSnapshot();
        }

        applyOption(option, nextEventId) {
          for (var key of STAT_KEYS) {
            var _option$delta$key, _option$delta;

            var delta = (_option$delta$key = (_option$delta = option.delta) == null ? void 0 : _option$delta[key]) != null ? _option$delta$key : 0;
            this.snapshot.stats[key] = this.clamp(this.snapshot.stats[key] + delta, 0, 100);
          }

          this.snapshot.eventId = nextEventId;
          this.snapshot.age = this.resolveAge(nextEventId, this.snapshot.age);
          this.snapshot.history.push(option.id);
          return this.getSnapshot();
        }

        resolveEnding(endings) {
          var found = endings.find(ending => (_crd && ConditionParser === void 0 ? (_reportPossibleCrUseOfConditionParser({
            error: Error()
          }), ConditionParser) : ConditionParser).evaluate(ending.condition, this.snapshot));
          this.snapshot.endingId = found == null ? void 0 : found.id;
          return found;
        }

        resolveAge(eventId, fallback) {
          var _ageByEvent$eventId;

          var match = eventId.match(/(\d+)/);

          if (match) {
            return Number(match[1]);
          }

          var ageByEvent = {
            birth: 1,
            childhood: 8,
            teenage: 18,
            risk_success: 22,
            risk_fail: 22,
            career: 30,
            final: 60,
            ending: 60
          };
          return (_ageByEvent$eventId = ageByEvent[eventId]) != null ? _ageByEvent$eventId : fallback + 1;
        }

        cloneStats(stats) {
          return _extends({}, stats);
        }

        clamp(value, min, max) {
          return Math.max(min, Math.min(max, value));
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=a2f56392908532324d83108c5191c1fd63dd7299.js.map