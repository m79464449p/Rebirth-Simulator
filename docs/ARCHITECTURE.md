# 重生模拟器架构设计

本文档说明当前 Cocos Creator 项目的分层、数据流，以及哪些文件可以替换。

## 一、项目入口

- Cocos 项目目录：`NewProject`
- 启动场景：`NewProject/assets/scenes/Main.scene`
- 场景根节点：`GameRoot`
- 核心组件：
  - `GameController`：加载数据、驱动引擎、提供查询接口。
  - `MainGameView`：生成 UI、渲染属性/剧情/选项/结算。

打开 Cocos Creator 后，直接打开 `assets/scenes/Main.scene` 并预览即可。

## 二、目录结构

```txt
NewProject/assets
├── art
│   ├── backgrounds        # 事件背景图，可替换
│   ├── characters         # 角色立绘预留目录
│   └── posters            # 结算海报图，可替换
├── data
│   ├── init_stats.json    # 初始属性
│   ├── events.json        # 剧情事件节点
│   ├── endings.json       # 结局规则
│   └── art_config.json    # 视觉资源映射
├── scenes
│   └── Main.scene         # 当前启动场景
└── scripts
    ├── config             # 类型定义和内置 demo 数据
    ├── core               # 剧本引擎、状态机、游戏控制器
    ├── platform           # 微信/抖音/广告/分享桥接
    ├── storage            # 存档和加密占位
    └── ui                 # 视图层
```

## 三、运行时数据流

```txt
Main.scene
  ↓
GameController.onLoad()
  ↓
GameDataLoader 读取 JSON、校验文件接口，必要时使用内置 DemoData 兜底
  ↓
EventEngine 根据当前 eventId 找事件和可用选项
  ↓
MainGameView 渲染属性、视觉氛围、剧情和按钮
  ↓
玩家点击选项
  ↓
StateManager 应用 delta，更新属性和 eventId
  ↓
SaveSystem 写入 LocalStorage
  ↓
EndingRule 判断是否进入结局
```

## 四、JSON 配置说明

完整文件接口协议见 `docs/DATA_CONTRACT.md`。本节保留核心配置摘要。

### 1. 初始属性

文件：`NewProject/assets/data/init_stats.json`

```json
{
  "life": 1,
  "wealth": 30,
  "wisdom": 20,
  "charm": 20,
  "health": 70
}
```

当前属性键：

- `life`：生命/轮回次数
- `wealth`：财富
- `wisdom`：智慧
- `charm`：魅力
- `health`：健康

如果新增属性，需要同步修改 `GameTypes.ts`、`StateManager.ts`、`MainGameView.ts` 的属性列表。

### 2. 剧情事件

文件：`NewProject/assets/data/events.json`

```json
{
  "id": "birth",
  "title": "第 1 岁：重新开始",
  "text": "剧情正文",
  "artKey": "birth",
  "options": [
    {
      "id": "observe",
      "text": "安静观察这个世界",
      "delta": { "wisdom": 8, "health": 2 },
      "next": "childhood"
    }
  ]
}
```

事件字段：

- `id`：事件唯一 ID。
- `title`：标题。
- `text`：剧情正文。
- `artKey`：视觉资源键，对应 `art_config.json`。
- `options`：选项列表。
- `tags`：可选，随机池标签。
- `weight`：可选，被随机池抽中时的权重。

选项字段：

- `id`：选项唯一 ID。
- `text`：按钮文字。
- `delta`：属性变化。
- `next`：固定跳转的下一个事件 ID。
- `randomPool`：从带有对应 `tags` 的事件里按 `weight` 随机抽取。
- `condition`：显示条件。

### 3. 条件表达式

当前支持：

```txt
health <= 0
wealth >= 80
eventId == "ending"
wisdom >= 60 && health >= 40
```

支持操作符：

- `>=`
- `<=`
- `>`
- `<`
- `==`
- `!=`
- `&&`

解析代码在 `NewProject/assets/scripts/core/ConditionParser.ts`。

### 4. 结局规则

文件：`NewProject/assets/data/endings.json`

```json
{
  "id": "ordinary",
  "title": "普通但完整",
  "text": "这一世没有惊天动地，却也留下了自己的重量。",
  "condition": "eventId == \"ending\"",
  "rank": "B",
  "artKey": "ending"
}
```

结局按数组顺序判断，先命中的规则先触发。建议把死亡、S 级等高优先级规则放在前面。

### 5. 视觉资源映射

文件：`NewProject/assets/data/art_config.json`

```json
{
  "key": "birth",
  "name": "初生晨光",
  "path": "assets/art/backgrounds/birth.svg",
  "mood": "温暖、重新开始、希望",
  "primaryColor": "#f8d7a8",
  "accentColor": "#6f956c"
}
```

当前 UI 会读取：

- `key`：供事件 `artKey` 引用。
- `name`：视觉标题。
- `mood`：氛围短句。
- `primaryColor`：视觉面板主色。
- `accentColor`：视觉装饰色。
- `path`：正式图片路径记录，目前作为替换清单使用。

后续如果接入真实图片渲染，可以在 `MainGameView` 中把 `art.path` 加载为 `SpriteFrame` 或远程资源。

## 五、可替换文件清单

### 可以直接替换的配置

- `NewProject/assets/data/init_stats.json`
- `NewProject/assets/data/events.json`
- `NewProject/assets/data/endings.json`
- `NewProject/assets/data/art_config.json`

替换后要保证 JSON 格式合法，事件跳转的 `next` 必须能找到对应事件 ID。

### 可以直接替换的图片

- `NewProject/assets/art/backgrounds/*.svg`
- `NewProject/assets/art/posters/ending.svg`
- `NewProject/assets/art/characters/*`

建议规格：

- 背景图：`720x1280` 竖版。
- 结算海报：`720x1280` 竖版。
- 角色立绘：透明 PNG，长边 800 到 1600。

最省事的替换方式是保持文件名不变。如果改文件名，需要同步修改 `art_config.json` 的 `path`。

### 不建议随意替换的核心脚本

- `EventEngine.ts`
- `StateManager.ts`
- `ConditionParser.ts`
- `GameController.ts`

这些文件控制事件流转、属性计算、条件判断和存档流程。改动前建议先写清楚新规则。

## 六、后续扩展点

### 真正渲染图片

当前原型已建立 `artKey -> art_config -> UI` 的配置链路。下一步可以选择：

- 使用 Cocos 的 `resources.load` 加载图片。
- 把背景做成 Prefab，由 `artKey` 切换 Prefab。
- 针对微信/抖音小游戏使用远程 CDN 图片。

### Canvas 结算海报

结算页入口在 `MainGameView.renderEnding()`。

后续可以新增：

- 雷达图绘制
- 属性总评
- 分享图导出
- 微信/抖音分享 API 调用

### 平台 API

平台桥接文件：`NewProject/assets/scripts/platform/PlatformBridge.ts`

目前是 console 占位。微信小游戏、抖音小游戏可在这里接：

- 激励视频广告
- 分享卡片
- 朋友圈配置
- 平台 LocalStorage 或云存档

### 加密存档

存档文件：

- `SaveSystem.ts`
- `CryptoService.ts`

当前是轻量 XOR 占位，只用于原型阶段。正式版本建议替换为 CryptoES AES，并加入版本号、校验字段和迁移逻辑。
