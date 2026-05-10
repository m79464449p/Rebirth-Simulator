# 文件接口说明

本文档定义重生模拟器的外部配置文件接口。策划、美术、运营后续主要改这些文件，不需要改核心代码。

## 一、文件入口

| 文件 | 用途 | 是否必需 | 兜底 |
| --- | --- | --- | --- |
| `NewProject/assets/data/init_stats.json` | 初始属性 | 是 | 使用内置 DemoData |
| `NewProject/assets/data/events.json` | 剧情事件与选项 | 是 | 使用内置 DemoData |
| `NewProject/assets/data/endings.json` | 结局规则 | 是 | 使用内置 DemoData |
| `NewProject/assets/data/art_config.json` | 图片/视觉资源映射 | 是 | 使用内置 DemoData |

统一加载与校验入口：`NewProject/assets/scripts/config/GameDataLoader.ts`

## 二、通用规则

- 所有 JSON 必须是合法 JSON，不支持注释。
- 所有 `id` 建议使用英文、数字和下划线。
- `events.json` 必须包含入口事件 `birth`。如果缺失，运行时会追加内置 `birth` 兜底。
- `option.next` 必须指向一个存在的事件 ID，或者使用特殊值 `ending` 进入结局判定。
- `artKey` 必须存在于 `art_config.json.entries`。
- 属性数值会被限制在 `0` 到 `100`。
- 无效配置不会立刻中断游戏，会在控制台输出 `[GameDataLoader]` 警告并尝试兜底。

## 三、init_stats.json

```ts
{
  life: number;
  wealth: number;
  wisdom: number;
  charm: number;
  health: number;
}
```

示例：

```json
{
  "life": 1,
  "wealth": 30,
  "wisdom": 20,
  "charm": 20,
  "health": 70
}
```

校验规则：必须是对象；每个属性必须是数字；缺失或非法属性会使用内置默认值。

## 四、events.json

```ts
Array<{
  id: string;
  title: string;
  text: string;
  artKey?: string;
  tags?: string[];
  weight?: number;
  options: Array<{
    id: string;
    text: string;
    delta?: Partial<Record<StatKey, number>>;
    next?: string;
    randomPool?: string;
    condition?: string;
  }>;
}>
```

固定跳转示例：

```json
{
  "id": "birth",
  "title": "第 1 岁：重新开始",
  "text": "你睁开眼，发现自己回到了人生最初的岔路口。",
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

随机池示例：

```json
{
  "id": "teenage",
  "title": "第 18 岁：成人门槛",
  "text": "你必须决定第一段成年人生的重心。",
  "artKey": "teenage",
  "options": [
    {
      "id": "risk",
      "text": "孤注一掷创业",
      "delta": { "wealth": -12, "wisdom": 8 },
      "randomPool": "riskEvents"
    }
  ]
}
```

随机池候选事件：

```json
{
  "id": "risk_success",
  "title": "第 22 岁：冒险成功",
  "text": "你的小项目意外跑通。",
  "artKey": "risk_success",
  "tags": ["riskEvents"],
  "weight": 4,
  "options": [
    {
      "id": "scale",
      "text": "扩大规模",
      "next": "career"
    }
  ]
}
```

校验规则：`id/title/text/options` 必填；`id` 不能重复；每个选项必须有 `id/text`；每个选项必须配置 `next` 或 `randomPool`；`delta` 只接受当前属性键。

## 五、endings.json

```ts
Array<{
  id: string;
  title: string;
  text: string;
  condition: string;
  rank: string;
  artKey?: string;
}>
```

示例：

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

结局数组顺序就是判定优先级。建议把死亡、特殊高分结局放在普通结局前面。

## 六、condition 表达式

当前支持字段：`life`、`wealth`、`wisdom`、`charm`、`health`、`age`、`eventId`。

当前支持操作符：`>=`、`<=`、`>`、`<`、`==`、`!=`、`&&`。

示例：

```txt
health <= 0
eventId == "ending"
wealth >= 80 && wisdom >= 60
```

## 七、art_config.json

```ts
{
  defaultArtKey: string;
  endingArtKey: string;
  entries: Array<{
    key: string;
    name: string;
    path: string;
    mood: string;
    primaryColor: string;
    accentColor: string;
  }>;
}
```

示例：

```json
{
  "defaultArtKey": "birth",
  "endingArtKey": "ending",
  "entries": [
    {
      "key": "birth",
      "name": "初生晨光",
      "path": "assets/art/backgrounds/birth.svg",
      "mood": "温暖、重新开始、希望",
      "primaryColor": "#f8d7a8",
      "accentColor": "#6f956c"
    }
  ]
}
```

校验规则：`entries` 必须是数组；`key/name/path/mood/primaryColor/accentColor` 必填；`key` 不能重复；颜色必须是 `#RRGGBB` 格式；`defaultArtKey` 和 `endingArtKey` 必须存在于 `entries`。

## 八、推荐协作方式

- 策划只改 `events.json` 和 `endings.json`。
- 数值只改 `init_stats.json` 和选项里的 `delta`。
- 美术只替换 `assets/art` 下的文件，并同步 `art_config.json`。
- 程序只改 `scripts` 下的引擎、平台和 UI。

