System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, JsonAsset, DemoData, EventEngine, StateManager, SaveSystem, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, GameController;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfDemoData(extras) {
    _reporterNs.report("DemoData", "../config/DemoData", _context.meta, extras);
  }

  function _reportPossibleCrUseOfArtEntry(extras) {
    _reporterNs.report("ArtEntry", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEndingRule(extras) {
    _reporterNs.report("EndingRule", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventOption(extras) {
    _reporterNs.report("EventOption", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameDataBundle(extras) {
    _reporterNs.report("GameDataBundle", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameSnapshot(extras) {
    _reporterNs.report("GameSnapshot", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStatMap(extras) {
    _reporterNs.report("StatMap", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStoryEvent(extras) {
    _reporterNs.report("StoryEvent", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventEngine(extras) {
    _reporterNs.report("EventEngine", "./EventEngine", _context.meta, extras);
  }

  function _reportPossibleCrUseOfStateManager(extras) {
    _reporterNs.report("StateManager", "./StateManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSaveSystem(extras) {
    _reporterNs.report("SaveSystem", "../storage/SaveSystem", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      JsonAsset = _cc.JsonAsset;
    }, function (_unresolved_2) {
      DemoData = _unresolved_2.DemoData;
    }, function (_unresolved_3) {
      EventEngine = _unresolved_3.EventEngine;
    }, function (_unresolved_4) {
      StateManager = _unresolved_4.StateManager;
    }, function (_unresolved_5) {
      SaveSystem = _unresolved_5.SaveSystem;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "0823atIWZRBEKI9qGDSdD8u", "GameController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'JsonAsset']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("GameController", GameController = (_dec = ccclass('GameController'), _dec2 = property(JsonAsset), _dec3 = property(JsonAsset), _dec4 = property(JsonAsset), _dec5 = property(JsonAsset), _dec(_class = (_class2 = class GameController extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "initStatsJson", _descriptor, this);

          _initializerDefineProperty(this, "eventsJson", _descriptor2, this);

          _initializerDefineProperty(this, "endingsJson", _descriptor3, this);

          _initializerDefineProperty(this, "artConfigJson", _descriptor4, this);

          this.data = _crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
            error: Error()
          }), DemoData) : DemoData;
          this.eventEngine = new (_crd && EventEngine === void 0 ? (_reportPossibleCrUseOfEventEngine({
            error: Error()
          }), EventEngine) : EventEngine)((_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
            error: Error()
          }), DemoData) : DemoData).events);
          this.stateManager = new (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager)((_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
            error: Error()
          }), DemoData) : DemoData).initStats);
        }

        onLoad() {
          this.loadData();
          this.eventEngine = new (_crd && EventEngine === void 0 ? (_reportPossibleCrUseOfEventEngine({
            error: Error()
          }), EventEngine) : EventEngine)(this.data.events);
          this.stateManager = new (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager)(this.data.initStats);
          var saved = (_crd && SaveSystem === void 0 ? (_reportPossibleCrUseOfSaveSystem({
            error: Error()
          }), SaveSystem) : SaveSystem).load();

          if (saved) {
            this.stateManager.load(saved);
          }
        }

        getSnapshot() {
          return this.stateManager.getSnapshot();
        }

        getCurrentEvent() {
          return this.eventEngine.getEvent(this.getSnapshot().eventId);
        }

        getArtEntry(artKey) {
          var _ref, _this$getCurrentEvent, _ref2, _this$data$art$entrie;

          var key = (_ref = artKey != null ? artKey : (_this$getCurrentEvent = this.getCurrentEvent()) == null ? void 0 : _this$getCurrentEvent.artKey) != null ? _ref : this.data.art.defaultArtKey;
          return (_ref2 = (_this$data$art$entrie = this.data.art.entries.find(entry => entry.key === key)) != null ? _this$data$art$entrie : this.data.art.entries.find(entry => entry.key === this.data.art.defaultArtKey)) != null ? _ref2 : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
            error: Error()
          }), DemoData) : DemoData).art.entries[0];
        }

        getCurrentEnding() {
          return this.stateManager.resolveEnding(this.data.endings);
        }

        getAvailableOptions() {
          var event = this.getCurrentEvent();

          if (!event) {
            return [];
          }

          return this.eventEngine.getAvailableOptions(event, this.getSnapshot());
        }

        choose(option) {
          var nextEventId = this.eventEngine.resolveNextEvent(option);
          var snapshot = this.stateManager.applyOption(option, nextEventId);
          (_crd && SaveSystem === void 0 ? (_reportPossibleCrUseOfSaveSystem({
            error: Error()
          }), SaveSystem) : SaveSystem).save(snapshot);
          return this.stateManager.resolveEnding(this.data.endings);
        }

        restart() {
          (_crd && SaveSystem === void 0 ? (_reportPossibleCrUseOfSaveSystem({
            error: Error()
          }), SaveSystem) : SaveSystem).clear();
          var snapshot = this.stateManager.restart(this.data.initStats);
          (_crd && SaveSystem === void 0 ? (_reportPossibleCrUseOfSaveSystem({
            error: Error()
          }), SaveSystem) : SaveSystem).save(snapshot);
        }

        loadData() {
          var _ref3, _this$initStatsJson, _ref4, _this$eventsJson, _ref5, _this$endingsJson, _ref6, _this$artConfigJson;

          this.data = {
            initStats: (_ref3 = (_this$initStatsJson = this.initStatsJson) == null ? void 0 : _this$initStatsJson.json) != null ? _ref3 : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).initStats,
            events: (_ref4 = (_this$eventsJson = this.eventsJson) == null ? void 0 : _this$eventsJson.json) != null ? _ref4 : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).events,
            endings: (_ref5 = (_this$endingsJson = this.endingsJson) == null ? void 0 : _this$endingsJson.json) != null ? _ref5 : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).endings,
            art: (_ref6 = (_this$artConfigJson = this.artConfigJson) == null ? void 0 : _this$artConfigJson.json) != null ? _ref6 : (_crd && DemoData === void 0 ? (_reportPossibleCrUseOfDemoData({
              error: Error()
            }), DemoData) : DemoData).art
          };
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "initStatsJson", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "eventsJson", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "endingsJson", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "artConfigJson", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=145fdd35e730a7a969f7c59a3aec6920729a747f.js.map