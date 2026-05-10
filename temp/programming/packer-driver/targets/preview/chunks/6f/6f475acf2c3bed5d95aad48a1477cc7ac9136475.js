System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, DemoData, GameDataLoader, _crd, STAT_KEYS, COLOR_PATTERN;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

  function _reportPossibleCrUseOfDemoData(extras) {
    _reporterNs.report("DemoData", "./DemoData", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArtConfig(extras) {
    _reporterNs.report("ArtConfig", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArtEntry(extras) {
    _reporterNs.report("ArtEntry", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEndingRule(extras) {
    _reporterNs.report("EndingRule", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventOption(extras) {
    _reporterNs.report("EventOption", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameDataBundle(extras) {
    _reporterNs.report("GameDataBundle", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameDataFiles(extras) {
    _reporterNs.report("GameDataFiles", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameDataLoadResult(extras) {
    _reporterNs.report("GameDataLoadResult", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStatKey(extras) {
    _reporterNs.report("StatKey", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStatMap(extras) {
    _reporterNs.report("StatMap", "./GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStoryEvent(extras) {
    _reporterNs.report("StoryEvent", "./GameTypes", _context.meta, extras);
  }

  _export("GameDataLoader", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      DemoData = _unresolved_2.DemoData;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "2d2bbnmjwxFQobgR7tezrZ7", "GameDataLoader", undefined);

      STAT_KEYS = ['life', 'wealth', 'wisdom', 'charm', 'health'];
      COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

      _export("GameDataLoader", GameDataLoader = class GameDataLoader {
        static load(files) {
          var warnings = [];
          var data = {
            initStats: this.readInitStats(files.initStats, warnings),
            events: this.readEvents(files.events, warnings),
            endings: this.readEndings(files.endings, warnings),
            art: this.readArt(files.art, warnings)
          };

          if (!data.events.some(event => event.id === 'birth')) {
            warnings.push('events.json 缺少入口事件 birth，已追加内置 birth 事件作为兜底入口。');
            var birth = (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).events.find(event => event.id === 'birth');

            if (birth) {
              data.events.unshift(_extends({}, birth, {
                options: birth.options.map(option => _extends({}, option))
              }));
            }
          }

          this.validateReferences(data, warnings);
          return {
            data,
            warnings
          };
        }

        static readInitStats(raw, warnings) {
          if (!this.isRecord(raw)) {
            warnings.push('init_stats.json 未配置或格式无效，已使用内置初始属性。');
            return _extends({}, (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).initStats);
          }

          var stats = _extends({}, (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
            error: Error()
          }), DemoData) : DemoData).initStats);

          for (var key of STAT_KEYS) {
            var value = raw[key];

            if (typeof value === 'number' && Number.isFinite(value)) {
              stats[key] = this.clamp(Math.round(value), 0, 100);
            } else {
              warnings.push("init_stats.json \u7F3A\u5C11\u6709\u6548\u5C5E\u6027 " + key + "\uFF0C\u5DF2\u4F7F\u7528\u9ED8\u8BA4\u503C " + stats[key] + "\u3002");
            }
          }

          return stats;
        }

        static readEvents(raw, warnings) {
          if (!Array.isArray(raw)) {
            warnings.push('events.json 未配置或不是数组，已使用内置事件。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).events.map(event => _extends({}, event, {
              options: event.options.map(option => _extends({}, option))
            }));
          }

          var events = [];
          var ids = new Set();
          raw.forEach((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push("events.json \u7B2C " + (index + 1) + " \u9879\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return;
            }

            var id = this.readString(item.id);
            var title = this.readString(item.title);
            var text = this.readString(item.text);
            var options = this.readOptions(item.options, id || "#" + (index + 1), warnings);

            if (!id || !title || !text || options.length === 0) {
              warnings.push("events.json \u7B2C " + (index + 1) + " \u9879\u7F3A\u5C11 id/title/text/options\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return;
            }

            if (ids.has(id)) {
              warnings.push("events.json \u5B58\u5728\u91CD\u590D\u4E8B\u4EF6 id: " + id + "\uFF0C\u540E\u51FA\u73B0\u7684\u9879\u5DF2\u8DF3\u8FC7\u3002");
              return;
            }

            ids.add(id);
            events.push({
              id,
              title,
              text,
              artKey: this.readString(item.artKey),
              options,
              weight: this.readPositiveNumber(item.weight),
              tags: this.readStringArray(item.tags)
            });
          });

          if (events.length === 0) {
            warnings.push('events.json 没有有效事件，已使用内置事件。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).events;
          }

          return events;
        }

        static readOptions(raw, eventId, warnings) {
          if (!Array.isArray(raw)) {
            warnings.push("\u4E8B\u4EF6 " + eventId + " \u7684 options \u4E0D\u662F\u6570\u7EC4\u3002");
            return [];
          }

          return raw.flatMap((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push("\u4E8B\u4EF6 " + eventId + " \u7684\u7B2C " + (index + 1) + " \u4E2A\u9009\u9879\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return [];
            }

            var id = this.readString(item.id);
            var text = this.readString(item.text);

            if (!id || !text) {
              warnings.push("\u4E8B\u4EF6 " + eventId + " \u7684\u7B2C " + (index + 1) + " \u4E2A\u9009\u9879\u7F3A\u5C11 id/text\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return [];
            }

            return [{
              id,
              text,
              delta: this.readDelta(item.delta, warnings, "\u4E8B\u4EF6 " + eventId + " \u9009\u9879 " + id),
              next: this.readString(item.next),
              randomPool: this.readString(item.randomPool),
              condition: this.readString(item.condition)
            }];
          });
        }

        static readDelta(raw, warnings, scope) {
          if (raw === undefined) {
            return undefined;
          }

          if (!this.isRecord(raw)) {
            warnings.push(scope + " \u7684 delta \u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u5FFD\u7565\u3002");
            return undefined;
          }

          var delta = {};

          for (var key of STAT_KEYS) {
            var value = raw[key];

            if (value === undefined) {
              continue;
            }

            if (typeof value !== 'number' || !Number.isFinite(value)) {
              warnings.push(scope + " \u7684 delta." + key + " \u4E0D\u662F\u6570\u5B57\uFF0C\u5DF2\u5FFD\u7565\u3002");
              continue;
            }

            delta[key] = Math.round(value);
          }

          return delta;
        }

        static readEndings(raw, warnings) {
          if (!Array.isArray(raw)) {
            warnings.push('endings.json 未配置或不是数组，已使用内置结局。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).endings.map(ending => _extends({}, ending));
          }

          var endings = raw.flatMap((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push("endings.json \u7B2C " + (index + 1) + " \u9879\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return [];
            }

            var id = this.readString(item.id);
            var title = this.readString(item.title);
            var text = this.readString(item.text);
            var condition = this.readString(item.condition);
            var rank = this.readString(item.rank);

            if (!id || !title || !text || !condition || !rank) {
              warnings.push("endings.json \u7B2C " + (index + 1) + " \u9879\u7F3A\u5C11 id/title/text/condition/rank\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return [];
            }

            return [{
              id,
              title,
              text,
              condition,
              rank,
              artKey: this.readString(item.artKey)
            }];
          });

          if (endings.length === 0) {
            warnings.push('endings.json 没有有效结局，已使用内置结局。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).endings;
          }

          return endings;
        }

        static readArt(raw, warnings) {
          if (!this.isRecord(raw) || !Array.isArray(raw.entries)) {
            warnings.push('art_config.json 未配置或格式无效，已使用内置视觉配置。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).art;
          }

          var entries = [];
          var keys = new Set();
          raw.entries.forEach((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push("art_config.json \u7B2C " + (index + 1) + " \u9879\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
              return;
            }

            var entry = this.readArtEntry(item, index, warnings);

            if (!entry) {
              return;
            }

            if (keys.has(entry.key)) {
              warnings.push("art_config.json \u5B58\u5728\u91CD\u590D key: " + entry.key + "\uFF0C\u540E\u51FA\u73B0\u7684\u9879\u5DF2\u8DF3\u8FC7\u3002");
              return;
            }

            keys.add(entry.key);
            entries.push(entry);
          });

          if (entries.length === 0) {
            warnings.push('art_config.json 没有有效视觉项，已使用内置视觉配置。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).art;
          }

          return {
            defaultArtKey: this.readString(raw.defaultArtKey) || entries[0].key,
            endingArtKey: this.readString(raw.endingArtKey) || entries[0].key,
            entries
          };
        }

        static readArtEntry(item, index, warnings) {
          var key = this.readString(item.key);
          var name = this.readString(item.name);
          var path = this.readString(item.path);
          var mood = this.readString(item.mood);
          var primaryColor = this.readString(item.primaryColor);
          var accentColor = this.readString(item.accentColor);

          if (!key || !name || !path || !mood || !primaryColor || !accentColor) {
            warnings.push("art_config.json \u7B2C " + (index + 1) + " \u9879\u7F3A\u5C11 key/name/path/mood/primaryColor/accentColor\uFF0C\u5DF2\u8DF3\u8FC7\u3002");
            return null;
          }

          return {
            key,
            name,
            path,
            mood,
            primaryColor: COLOR_PATTERN.test(primaryColor) ? primaryColor : '#f4efe4',
            accentColor: COLOR_PATTERN.test(accentColor) ? accentColor : '#4f6370'
          };
        }

        static validateReferences(data, warnings) {
          var eventIds = new Set(data.events.map(event => event.id));
          var artKeys = new Set(data.art.entries.map(entry => entry.key));
          data.events.forEach(event => {
            if (event.artKey && !artKeys.has(event.artKey)) {
              warnings.push("\u4E8B\u4EF6 " + event.id + " \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684 artKey: " + event.artKey + "\u3002");
            }

            event.options.forEach(option => {
              if (option.next && option.next !== 'ending' && !eventIds.has(option.next)) {
                warnings.push("\u4E8B\u4EF6 " + event.id + " \u7684\u9009\u9879 " + option.id + " \u8DF3\u8F6C\u5230\u4E0D\u5B58\u5728\u7684\u4E8B\u4EF6: " + option.next + "\u3002");
              }

              if (!option.next && !option.randomPool) {
                warnings.push("\u4E8B\u4EF6 " + event.id + " \u7684\u9009\u9879 " + option.id + " \u672A\u914D\u7F6E next \u6216 randomPool\u3002");
              }
            });
          });
          data.endings.forEach(ending => {
            if (ending.artKey && !artKeys.has(ending.artKey)) {
              warnings.push("\u7ED3\u5C40 " + ending.id + " \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684 artKey: " + ending.artKey + "\u3002");
            }
          });

          if (!artKeys.has(data.art.defaultArtKey)) {
            var _data$art$entries$0$k, _data$art$entries$;

            warnings.push("art_config.json \u7684 defaultArtKey \u4E0D\u5B58\u5728: " + data.art.defaultArtKey + "\u3002");
            data.art.defaultArtKey = (_data$art$entries$0$k = (_data$art$entries$ = data.art.entries[0]) == null ? void 0 : _data$art$entries$.key) != null ? _data$art$entries$0$k : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).art.defaultArtKey;
          }

          if (!artKeys.has(data.art.endingArtKey)) {
            warnings.push("art_config.json \u7684 endingArtKey \u4E0D\u5B58\u5728: " + data.art.endingArtKey + "\u3002");
            data.art.endingArtKey = data.art.defaultArtKey;
          }
        }

        static readString(raw) {
          return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : undefined;
        }

        static readStringArray(raw) {
          if (!Array.isArray(raw)) {
            return undefined;
          }

          var values = raw.filter(item => typeof item === 'string' && item.trim().length > 0);
          return values.length > 0 ? values : undefined;
        }

        static readPositiveNumber(raw) {
          return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? raw : undefined;
        }

        static isRecord(raw) {
          return typeof raw === 'object' && raw !== null && !Array.isArray(raw);
        }

        static clamp(value, min, max) {
          return Math.max(min, Math.min(max, value));
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=6f475acf2c3bed5d95aad48a1477cc7ac9136475.js.map