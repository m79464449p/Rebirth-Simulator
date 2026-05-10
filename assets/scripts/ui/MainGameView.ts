import {
  _decorator,
  Button,
  Canvas,
  Camera,
  Color,
  Component,
  Graphics,
  Label,
  Layout,
  Layers,
  Node,
  view,
  UITransform,
  Vec3,
  Widget,
} from 'cc';
import { GameController } from '../core/GameController';
import { ArtEntry, EndingRule, EventOption, StatKey } from '../config/GameTypes';
import { PlatformBridge } from '../platform/PlatformBridge';

const { ccclass, property, requireComponent } = _decorator;

const STAT_LABELS: Record<StatKey, string> = {
  life: '生命',
  wealth: '财富',
  wisdom: '智慧',
  charm: '魅力',
  health: '健康',
};

@ccclass('MainGameView')
@requireComponent(GameController)
export class MainGameView extends Component {
  @property(GameController)
  controller: GameController | null = null;

  private root: Node | null = null;
  private artPanel: Node | null = null;
  private artNameLabel: Label | null = null;
  private artMoodLabel: Label | null = null;
  private statsLabel: Label | null = null;
  private titleLabel: Label | null = null;
  private storyLabel: Label | null = null;
  private optionsRoot: Node | null = null;

  onLoad(): void {
    this.controller = this.controller ?? this.getComponent(GameController);
    this.buildView();
  }

  start(): void {
    this.render();
  }

  private buildView(): void {
    this.ensureCanvasRoot();

    this.root = this.createNode('RebirthRoot', this.node, 720, 1280, new Vec3());
    this.root.layer = Layers.Enum.UI_2D;
    const widget = this.root.addComponent(Widget);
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
    const layout = this.optionsRoot.addComponent(Layout);
    layout.type = Layout.Type.VERTICAL;
    layout.resizeMode = Layout.ResizeMode.CONTAINER;
    layout.spacingY = 18;
  }

  private render(): void {
    if (!this.controller || !this.statsLabel || !this.titleLabel || !this.storyLabel || !this.optionsRoot) {
      return;
    }

    const ending = this.controller.getCurrentEnding();
    const snapshot = this.controller.getSnapshot();
    const event = this.controller.getCurrentEvent();

    this.statsLabel.string = (Object.keys(STAT_LABELS) as StatKey[])
      .map((key) => `${STAT_LABELS[key]} ${snapshot.stats[key]}`)
      .join('   ');

    this.optionsRoot.removeAllChildren();

    if (ending) {
      this.renderEnding(ending);
      return;
    }

    this.renderArt(this.controller.getArtEntry(event?.artKey));
    this.titleLabel.string = event?.title ?? '未知事件';
    this.storyLabel.string = event?.text ?? '剧本节点不存在，请检查 events.json。';
    this.controller.getAvailableOptions().forEach((option) => this.createOptionButton(option));
  }

  private renderEnding(ending: EndingRule): void {
    if (!this.titleLabel || !this.storyLabel || !this.optionsRoot || !this.controller) {
      return;
    }

    this.titleLabel.string = `${ending.rank} 级结局：${ending.title}`;
    this.storyLabel.string = `${ending.text}\n\n这一世已经完成，可以重开试试另一条路。`;
    this.renderArt(this.controller.getArtEntry(ending.artKey));
    this.createCommandButton('分享这一世', () => PlatformBridge.share(ending.title));
    this.createCommandButton('重开游戏', () => {
      this.controller?.restart();
      this.render();
    });
  }

  private createOptionButton(option: EventOption): void {
    this.createCommandButton(option.text, () => {
      this.controller?.choose(option);
      this.render();
    });
  }

  private createCommandButton(text: string, onClick: () => void): void {
    if (!this.optionsRoot) {
      return;
    }

    const node = this.createNode(`Button_${text}`, this.optionsRoot, 620, 78, new Vec3());
    this.drawRect(node, 620, 78, new Color(42, 91, 120, 255));

    const button = node.addComponent(Button);
    button.transition = Button.Transition.NONE;
    node.on(Button.EventType.CLICK, onClick, this);

    const label = this.createLabel('Label', node, 28, Color.WHITE, 560, 64);
    label.string = text;
  }

  private createNode(name: string, parent: Node, width: number, height: number, position: Vec3): Node {
    const node = new Node(name);
    node.parent = parent;
    node.layer = Layers.Enum.UI_2D;
    node.setPosition(position);
    const transform = node.addComponent(UITransform);
    transform.setContentSize(width, height);
    return node;
  }

  private createLabel(name: string, parent: Node, fontSize: number, color: Color, width: number, height: number): Label {
    const node = this.createNode(name, parent, width, height, new Vec3());
    const label = node.addComponent(Label);
    label.fontSize = fontSize;
    label.lineHeight = fontSize + 10;
    label.color = color;
    label.horizontalAlign = Label.HorizontalAlign.CENTER;
    label.verticalAlign = Label.VerticalAlign.CENTER;
    label.overflow = Label.Overflow.RESIZE_HEIGHT;
    return label;
  }

  private renderArt(art: ArtEntry): void {
    if (!this.artPanel || !this.artNameLabel || !this.artMoodLabel) {
      return;
    }

    this.artPanel.removeAllChildren();
    this.artPanel.getComponents(Graphics).forEach((graphics) => graphics.destroy());
    this.drawRect(this.artPanel, 620, 280, this.hexToColor(art.primaryColor, 255), 18);
    this.drawSceneMark(this.artPanel, this.hexToColor(art.accentColor, 230));

    this.artNameLabel = this.createLabel('ArtNameLabel', this.artPanel, 34, Color.WHITE, 560, 70);
    this.artNameLabel.node.setPosition(0, 50);
    this.artNameLabel.string = art.name;

    this.artMoodLabel = this.createLabel('ArtMoodLabel', this.artPanel, 22, Color.WHITE, 560, 54);
    this.artMoodLabel.node.setPosition(0, -35);
    this.artMoodLabel.string = art.mood;
  }

  private ensureCanvasRoot(): void {
    this.node.layer = Layers.Enum.UI_2D;

    let transform = this.node.getComponent(UITransform);
    if (!transform) {
      transform = this.node.addComponent(UITransform);
    }
    transform.setContentSize(720, 1280);

    if (!this.node.getComponent(Canvas)) {
      this.node.addComponent(Canvas);
    }

    if (!this.node.scene?.getChildByName('MainCamera')) {
      const cameraNode = new Node('MainCamera');
      cameraNode.parent = this.node.scene;
      cameraNode.layer = Layers.Enum.UI_2D;
      cameraNode.setPosition(0, 0, 1000);

      const camera = cameraNode.addComponent(Camera);
      camera.projection = Camera.ProjectionType.ORTHO;
      camera.orthoHeight = view.getVisibleSize().height;
      camera.visibility = Layers.Enum.UI_2D;
      camera.clearColor = new Color(245, 241, 230, 255);
    }
  }

  private drawRect(node: Node, width: number, height: number, color: Color, radius = 10): void {
    const graphics = node.addComponent(Graphics);
    graphics.fillColor = color;
    graphics.roundRect(-width / 2, -height / 2, width, height, radius);
    graphics.fill();
  }

  private drawSceneMark(node: Node, color: Color): void {
    const graphics = node.addComponent(Graphics);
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

  private hexToColor(hex: string, alpha: number): Color {
    const normalized = hex.replace('#', '');
    const value = parseInt(normalized, 16);
    return new Color((value >> 16) & 255, (value >> 8) & 255, value & 255, alpha);
  }
}
