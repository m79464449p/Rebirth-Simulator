System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, DemoData, GameDataLoader, _crd, STAT_KEYS, COLOR_PATTERN;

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
          const warnings = [];
          const data = {
            initStats: this.readInitStats(files.initStats, warnings),
            events: this.readEvents(files.events, warnings),
            endings: this.readEndings(files.endings, warnings),
            art: this.readArt(files.art, warnings)
          };

          if (!data.events.some(event => event.id === 'birth')) {
            warnings.push('events.json 缺少入口事件 birth，已追加内置 birth 事件作为兜底入口。');
            const birth = (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).events.find(event => event.id === 'birth');

            if (birth) {
              data.events.unshift({ ...birth,
                options: birth.options.map(option => ({ ...option
                }))
              });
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
            return { ...(_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
                error: Error()
              }), DemoData) : DemoData).initStats
            };
          }

          const stats = { ...(_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).initStats
          };

          for (const key of STAT_KEYS) {
            const value = raw[key];

            if (typeof value === 'number' && Number.isFinite(value)) {
              stats[key] = this.clamp(Math.round(value), 0, 100);
            } else {
              warnings.push(`init_stats.json 缺少有效属性 ${key}，已使用默认值 ${stats[key]}。`);
            }
          }

          return stats;
        }

        static readEvents(raw, warnings) {
          if (!Array.isArray(raw)) {
            warnings.push('events.json 未配置或不是数组，已使用内置事件。');
            return (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).events.map(event => ({ ...event,
              options: event.options.map(option => ({ ...option
              }))
            }));
          }

          const events = [];
          const ids = new Set();
          raw.forEach((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push(`events.json 第 ${index + 1} 项不是对象，已跳过。`);
              return;
            }

            const id = this.readString(item.id);
            const title = this.readString(item.title);
            const text = this.readString(item.text);
            const options = this.readOptions(item.options, id || `#${index + 1}`, warnings);

            if (!id || !title || !text || options.length === 0) {
              warnings.push(`events.json 第 ${index + 1} 项缺少 id/title/text/options，已跳过。`);
              return;
            }

            if (ids.has(id)) {
              warnings.push(`events.json 存在重复事件 id: ${id}，后出现的项已跳过。`);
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
            warnings.push(`事件 ${eventId} 的 options 不是数组。`);
            return [];
          }

          return raw.flatMap((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push(`事件 ${eventId} 的第 ${index + 1} 个选项不是对象，已跳过。`);
              return [];
            }

            const id = this.readString(item.id);
            const text = this.readString(item.text);

            if (!id || !text) {
              warnings.push(`事件 ${eventId} 的第 ${index + 1} 个选项缺少 id/text，已跳过。`);
              return [];
            }

            return [{
              id,
              text,
              delta: this.readDelta(item.delta, warnings, `事件 ${eventId} 选项 ${id}`),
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
            warnings.push(`${scope} 的 delta 不是对象，已忽略。`);
            return undefined;
          }

          const delta = {};

          for (const key of STAT_KEYS) {
            const value = raw[key];

            if (value === undefined) {
              continue;
            }

            if (typeof value !== 'number' || !Number.isFinite(value)) {
              warnings.push(`${scope} 的 delta.${key} 不是数字，已忽略。`);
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
            }), DemoData) : DemoData).endings.map(ending => ({ ...ending
            }));
          }

          const endings = raw.flatMap((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push(`endings.json 第 ${index + 1} 项不是对象，已跳过。`);
              return [];
            }

            const id = this.readString(item.id);
            const title = this.readString(item.title);
            const text = this.readString(item.text);
            const condition = this.readString(item.condition);
            const rank = this.readString(item.rank);

            if (!id || !title || !text || !condition || !rank) {
              warnings.push(`endings.json 第 ${index + 1} 项缺少 id/title/text/condition/rank，已跳过。`);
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

          const entries = [];
          const keys = new Set();
          raw.entries.forEach((item, index) => {
            if (!this.isRecord(item)) {
              warnings.push(`art_config.json 第 ${index + 1} 项不是对象，已跳过。`);
              return;
            }

            const entry = this.readArtEntry(item, index, warnings);

            if (!entry) {
              return;
            }

            if (keys.has(entry.key)) {
              warnings.push(`art_config.json 存在重复 key: ${entry.key}，后出现的项已跳过。`);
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
          const key = this.readString(item.key);
          const name = this.readString(item.name);
          const path = this.readString(item.path);
          const mood = this.readString(item.mood);
          const primaryColor = this.readString(item.primaryColor);
          const accentColor = this.readString(item.accentColor);

          if (!key || !name || !path || !mood || !primaryColor || !accentColor) {
            warnings.push(`art_config.json 第 ${index + 1} 项缺少 key/name/path/mood/primaryColor/accentColor，已跳过。`);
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
          const eventIds = new Set(data.events.map(event => event.id));
          const artKeys = new Set(data.art.entries.map(entry => entry.key));
          data.events.forEach(event => {
            if (event.artKey && !artKeys.has(event.artKey)) {
              warnings.push(`事件 ${event.id} 引用了不存在的 artKey: ${event.artKey}。`);
            }

            event.options.forEach(option => {
              if (option.next && option.next !== 'ending' && !eventIds.has(option.next)) {
                warnings.push(`事件 ${event.id} 的选项 ${option.id} 跳转到不存在的事件: ${option.next}。`);
              }

              if (!option.next && !option.randomPool) {
                warnings.push(`事件 ${event.id} 的选项 ${option.id} 未配置 next 或 randomPool。`);
              }
            });
          });
          data.endings.forEach(ending => {
            if (ending.artKey && !artKeys.has(ending.artKey)) {
              warnings.push(`结局 ${ending.id} 引用了不存在的 artKey: ${ending.artKey}。`);
            }
          });

          if (!artKeys.has(data.art.defaultArtKey)) {
            var _data$art$entries$0$k, _data$art$entries$;

            warnings.push(`art_config.json 的 defaultArtKey 不存在: ${data.art.defaultArtKey}。`);
            data.art.defaultArtKey = (_data$art$entries$0$k = (_data$art$entries$ = data.art.entries[0]) == null ? void 0 : _data$art$entries$.key) != null ? _data$art$entries$0$k : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).art.defaultArtKey;
          }

          if (!artKeys.has(data.art.endingArtKey)) {
            warnings.push(`art_config.json 的 endingArtKey 不存在: ${data.art.endingArtKey}。`);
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

          const values = raw.filter(item => typeof item === 'string' && item.trim().length > 0);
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