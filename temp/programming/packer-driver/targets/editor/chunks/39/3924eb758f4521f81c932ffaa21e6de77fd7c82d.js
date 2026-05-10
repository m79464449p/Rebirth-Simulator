System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ConditionParser, EventEngine, _crd;

  function _reportPossibleCrUseOfConditionParser(extras) {
    _reporterNs.report("ConditionParser", "./ConditionParser", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventOption(extras) {
    _reporterNs.report("EventOption", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameSnapshot(extras) {
    _reporterNs.report("GameSnapshot", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStoryEvent(extras) {
    _reporterNs.report("StoryEvent", "../config/GameTypes", _context.meta, extras);
  }

  _export("EventEngine", void 0);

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

      _cclegacy._RF.push({}, "dd0df5IX8NCGaD+TENUxuqp", "EventEngine", undefined);

      _export("EventEngine", EventEngine = class EventEngine {
        constructor(events) {
          this.eventMap = new Map();
          events.forEach(event => this.eventMap.set(event.id, event));
        }

        getEvent(eventId) {
          return this.eventMap.get(eventId);
        }

        getAvailableOptions(event, snapshot) {
          return event.options.filter(option => (_crd && ConditionParser === void 0 ? (_reportPossibleCrUseOfConditionParser({
            error: Error()
          }), ConditionParser) : ConditionParser).evaluate(option.condition, snapshot));
        }

        resolveNextEvent(option) {
          var _option$next;

          if (option.randomPool) {
            return this.pickFromPool(option.randomPool);
          }

          return (_option$next = option.next) != null ? _option$next : '';
        }

        pickFromPool(tag) {
          var _candidates$0$id, _candidates$;

          const candidates = Array.from(this.eventMap.values()).filter(event => {
            var _event$tags;

            return (_event$tags = event.tags) == null ? void 0 : _event$tags.includes(tag);
          });
          const totalWeight = candidates.reduce((sum, event) => {
            var _event$weight;

            return sum + ((_event$weight = event.weight) != null ? _event$weight : 1);
          }, 0);
          let cursor = Math.random() * totalWeight;

          for (const event of candidates) {
            var _event$weight2;

            cursor -= (_event$weight2 = event.weight) != null ? _event$weight2 : 1;

            if (cursor <= 0) {
              return event.id;
            }
          }

          return (_candidates$0$id = (_candidates$ = candidates[0]) == null ? void 0 : _candidates$.id) != null ? _candidates$0$id : '';
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3924eb758f4521f81c932ffaa21e6de77fd7c82d.js.map