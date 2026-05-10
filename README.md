# Rebirth Simulator

Cocos Creator 3.8.8 重生模拟器原型。

## 目录

- `NewProject/assets/scripts/ui`：表现层，动态创建主界面、属性栏、事件文本、选项按钮和结算按钮。
- `NewProject/assets/scripts/core`：核心逻辑层，包含事件引擎、条件解析器和状态机。
- `NewProject/assets/scripts/storage`：存档系统，当前用本地缓存和轻量加密占位，后续可替换为 CryptoES AES。
- `NewProject/assets/scripts/platform`：平台桥接器，预留广告和分享 API。
- `NewProject/assets/data`：初始属性、事件节点和结局规则 JSON。

## 首次运行

1. 用 Cocos Creator 打开 `NewProject`。
2. 打开 `assets/scenes/Main.scene`。
3. 点击顶部预览运行，即可看到最小可玩的文字重生流程。

`Main.scene` 已经内置 `GameRoot`，并挂好了 `GameController` 和 `MainGameView`。`GameController` 也内置 demo 数据；如果要使用 JSON 资产，可以把 `assets/data` 下的三个 JSON 分别拖到组件属性里。

## 当前可玩流程

- 顶部实时显示生命、财富、智慧、魅力、健康。
- 上方显示当前事件的视觉氛围面板，事件通过 `artKey` 关联图片配置。
- 中部显示当前年龄阶段和剧本文本。
- 底部根据当前事件动态生成选项按钮。
- 选项会修改属性、推进事件，并写入本地存档。
- 结局规则会根据状态自动触发，结算页包含分享占位和重开按钮。

## 文档

- 架构与可替换文件说明：`docs/ARCHITECTURE.md`
- JSON 文件接口说明：`docs/DATA_CONTRACT.md`
- 美术资源替换说明：`NewProject/assets/art/README.md`
