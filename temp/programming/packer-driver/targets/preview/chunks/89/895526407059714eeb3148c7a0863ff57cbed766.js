System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Button, Canvas, Camera, Color, Component, Graphics, Label, Layout, Layers, Node, view, UITransform, Vec3, Widget, GameController, PlatformBridge, _dec, _dec2, _dec3, _class, _class2, _descriptor, _crd, ccclass, property, requireComponent, STAT_LABELS, MainGameView;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfGameController(extras) {
    _reporterNs.report("GameController", "../core/GameController", _context.meta, extras);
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

  function _reportPossibleCrUseOfStatKey(extras) {
    _reporterNs.report("StatKey", "../config/GameTypes", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPlatformBridge(extras) {
    _reporterNs.report("PlatformBridge", "../platform/PlatformBridge", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Button = _cc.Button;
      Canvas = _cc.Canvas;
      Camera = _cc.Camera;
      Color = _cc.Color;
      Component = _cc.Component;
      Graphics = _cc.Graphics;
      Label = _cc.Label;
      Layout = _cc.Layout;
      Layers = _cc.Layers;
      Node = _cc.Node;
      view = _cc.view;
      UITransform = _cc.UITransform;
      Vec3 = _cc.Vec3;
      Widget = _cc.Widget;
    }, function (_unresolved_2) {
      GameController = _unresolved_2.GameController;
    }, function (_unresolved_3) {
      PlatformBridge = _unresolved_3.PlatformBridge;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c7461WlEkBH9Zd3X68Xi7i4", "MainGameView", undefined);

      __checkObsolete__(['_decorator', 'Button', 'Canvas', 'Camera', 'Color', 'Component', 'Graphics', 'Label', 'Layout', 'Layers', 'Node', 'view', 'UITransform', 'Vec3', 'Widget']);

      ({
        ccclass,
        property,
        requireComponent
      } = _decorator);
      STAT_LABELS = {
        life: '生命',
        wealth: '财富',
        wisdom: '智慧',
        charm: '魅力',
        health: '健康'
      };

      _export("MainGameView", MainGameView = (_dec = ccclass('MainGameView'), _dec2 = requireComponent(_crd && GameController === void 0 ? (_reportPossibleCrUseOfGameController({
        error: Error()
      }), GameController) : GameController), _dec3 = property(_crd && GameController === void 0 ? (_reportPossibleCrUseOfGameController({
        error: Error()
      }), GameController) : GameController), _dec(_class = _dec2(_class = (_class2 = class MainGameView extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "controller", _descriptor, this);

          this.root = null;
          this.artPanel = null;
          this.artNameLabel = null;
          this.artMoodLabel = null;
          this.statsLabel = null;
          this.titleLabel = null;
          this.storyLabel = null;
          this.optionsRoot = null;
        }

        onLoad() {
          var _this$controller;

          this.controller = (_this$controller = this.controller) != null ? _this$controller : this.getComponent(_crd && GameController === void 0 ? (_reportPossibleCrUseOfGameController({
            error: Error()
          }), GameController) : GameController);
          this.buildView();
        }

        start() {
          this.render();
        }

        buildView() {
          this.ensureCanvasRoot();
          this.root = this.createNode('RebirthRoot', this.node, 720, 1280, new Vec3());
          this.root.layer = Layers.Enum.UI_2D;
          var widget = this.root.addComponent(Widget);
          widget.isAlignHorizontalCenter = true;
          widget.isAlignVerticalCenter = true;
          this.drawRect(this.root, 720, 1280, new Color(245, 241, 230, 255));
          this.artPanel = this.createNode('ArtPanel', this.root, 620, 280, new Vec3(0, 315));
          this.artNameLabel = this.createLabel('ArtNameLabel', this.artPanel, 34, new Color(255, 255, 255), 560, 70);
          this.artNameLabel.node.setPosition(0, 50);
          this.artMoodLabel = this.createLabel('ArtMoodLabel', this.artPanel, 22, new Color(255, 255, 255), 560, 54);
          this.artMoodLabel.node.setPosition(0, -35);
          this.statsLabel = this.createLabel('StatsLabel', this.root, 28, new Color(51, 61, 72), 660, 90);
          this.statsLabel.node.setPosition(0, 545);
          this.titleLabel = this.createLabel('TitleLabel', this.root, 38, new Color(28, 32, 38), 660, 90);
          this.titleLabel.node.setPosition(0, 115);
          this.storyLabel = this.createLabel('StoryLabel', this.root, 30, new Color(45, 50, 56), 620, 300);
          this.storyLabel.lineHeight = 44;
          this.storyLabel.node.setPosition(0, -95);
          this.optionsRoot = this.createNode('OptionsRoot', this.root, 620, 330, new Vec3(0, -420));
          var layout = this.optionsRoot.addComponent(Layout);
          layout.type = Layout.Type.VERTICAL;
          layout.resizeMode = Layout.ResizeMode.CONTAINER;
          layout.spacingY = 18;
        }

        render() {
          var _event$title, _event$text;

          if (!this.controller || !this.statsLabel || !this.titleLabel || !this.storyLabel || !this.optionsRoot) {
            return;
          }

          var ending = this.controller.getCurrentEnding();
          var snapshot = this.controller.getSnapshot();
          var event = this.controller.getCurrentEvent();
          this.statsLabel.string = Object.keys(STAT_LABELS).map(key => STAT_LABELS[key] + " " + snapshot.stats[key]).join('   ');
          this.optionsRoot.removeAllChildren();

          if (ending) {
            this.renderEnding(ending);
            return;
          }

          this.renderArt(this.controller.getArtEntry(event == null ? void 0 : event.artKey));
          this.titleLabel.string = (_event$title = event == null ? void 0 : event.title) != null ? _event$title : '未知事件';
          this.storyLabel.string = (_event$text = event == null ? void 0 : event.text) != null ? _event$text : '剧本节点不存在，请检查 events.json。';
          this.controller.getAvailableOptions().forEach(option => this.createOptionButton(option));
        }

        renderEnding(ending) {
          if (!this.titleLabel || !this.storyLabel || !this.optionsRoot || !this.controller) {
            return;
          }

          this.titleLabel.string = ending.rank + " \u7EA7\u7ED3\u5C40\uFF1A" + ending.title;
          this.storyLabel.string = ending.text + "\n\n\u8FD9\u4E00\u4E16\u5DF2\u7ECF\u5B8C\u6210\uFF0C\u53EF\u4EE5\u91CD\u5F00\u8BD5\u8BD5\u53E6\u4E00\u6761\u8DEF\u3002";
          this.renderArt(this.controller.getArtEntry(ending.artKey));
          this.createCommandButton('分享这一世', () => (_crd && PlatformBridge === void 0 ? (_reportPossibleCrUseOfPlatformBridge({
            error: Error()
          }), PlatformBridge) : PlatformBridge).share(ending.title));
          this.createCommandButton('重开游戏', () => {
            var _this$controller2;

            (_this$controller2 = this.controller) == null || _this$controller2.restart();
            this.render();
          });
        }

        createOptionButton(option) {
          this.createCommandButton(option.text, () => {
            var _this$controller3;

            (_this$controller3 = this.controller) == null || _this$controller3.choose(option);
            this.render();
          });
        }

        createCommandButton(text, onClick) {
          if (!this.optionsRoot) {
            return;
          }

          var node = this.createNode("Button_" + text, this.optionsRoot, 620, 78, new Vec3());
          this.drawRect(node, 620, 78, new Color(42, 91, 120, 255));
          var button = node.addComponent(Button);
          button.transition = Button.Transition.NONE;
          node.on(Button.EventType.CLICK, onClick, this);
          var label = this.createLabel('Label', node, 28, Color.WHITE, 560, 64);
          label.string = text;
        }

        createNode(name, parent, width, height, position) {
          var node = new Node(name);
          node.parent = parent;
          node.layer = Layers.Enum.UI_2D;
          node.setPosition(position);
          var transform = node.addComponent(UITransform);
          transform.setContentSize(width, height);
          return node;
        }

        createLabel(name, parent, fontSize, color, width, height) {
          var node = this.createNode(name, parent, width, height, new Vec3());
          var label = node.addComponent(Label);
          label.fontSize = fontSize;
          label.lineHeight = fontSize + 10;
          label.color = color;
          label.horizontalAlign = Label.HorizontalAlign.CENTER;
          label.verticalAlign = Label.VerticalAlign.CENTER;
          label.overflow = Label.Overflow.RESIZE_HEIGHT;
          return label;
        }

        renderArt(art) {
          if (!this.artPanel || !this.artNameLabel || !this.artMoodLabel) {
            return;
          }

          this.artPanel.removeAllChildren();
          this.artPanel.getComponents(Graphics).forEach(graphics => graphics.destroy());
          this.drawRect(this.artPanel, 620, 280, this.hexToColor(art.primaryColor, 255), 18);
          this.drawSceneMark(this.artPanel, this.hexToColor(art.accentColor, 230));
          this.artNameLabel = this.createLabel('ArtNameLabel', this.artPanel, 34, Color.WHITE, 560, 70);
          this.artNameLabel.node.setPosition(0, 50);
          this.artNameLabel.string = art.name;
          this.artMoodLabel = this.createLabel('ArtMoodLabel', this.artPanel, 22, Color.WHITE, 560, 54);
          this.artMoodLabel.node.setPosition(0, -35);
          this.artMoodLabel.string = art.mood;
        }

        ensureCanvasRoot() {
          var _this$node$scene;

          this.node.layer = Layers.Enum.UI_2D;
          var transform = this.node.getComponent(UITransform);

          if (!transform) {
            transform = this.node.addComponent(UITransform);
          }

          transform.setContentSize(720, 1280);

          if (!this.node.getComponent(Canvas)) {
            this.node.addComponent(Canvas);
          }

          if (!((_this$node$scene = this.node.scene) != null && _this$node$scene.getChildByName('MainCamera'))) {
            var cameraNode = new Node('MainCamera');
            cameraNode.parent = this.node.scene;
            cameraNode.layer = Layers.Enum.UI_2D;
            cameraNode.setPosition(0, 0, 1000);
            var camera = cameraNode.addComponent(Camera);
            camera.projection = Camera.ProjectionType.ORTHO;
            camera.orthoHeight = view.getVisibleSize().height;
            camera.visibility = Layers.Enum.UI_2D;
            camera.clearColor = new Color(245, 241, 230, 255);
          }
        }

        drawRect(node, width, height, color, radius) {
          if (radius === void 0) {
            radius = 10;
          }

          var graphics = node.addComponent(Graphics);
          graphics.fillColor = color;
          graphics.roundRect(-width / 2, -height / 2, width, height, radius);
          graphics.fill();
        }

        drawSceneMark(node, color) {
          var graphics = node.addComponent(Graphics);
          graphics.fillColor = color;
          graphics.circle(210, 20, 92);
          graphics.fill();
          graphics.fillColor = new Color(255, 255, 255, 65);
          graphics.circle(-205, -20, 70);
          graphics.fill();
          graphics.strokeColor = new Color(255, 255, 255, 120);
          graphics.lineWidth = 8;
          graphics.moveTo(-255, 88);
          graphics.bezierCurveTo(-130, 10, 40, 120, 248, -84);
          graphics.stroke();
        }

        hexToColor(hex, alpha) {
          var normalized = hex.replace('#', '');
          var value = parseInt(normalized, 16);
          return new Color(value >> 16 & 255, value >> 8 & 255, value & 255, alpha);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "controller", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=895526407059714eeb3148c7a0863ff57cbed766.js.map