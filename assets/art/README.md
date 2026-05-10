# Art Assets

这些图片是可替换占位图，用来让当前原型先具备代入感。

- `backgrounds/*.svg`：事件背景图，建议替换为 `720x1280` 竖版图片。
- `posters/ending.svg`：结算海报背景图。
- `characters/`：预留角色立绘目录。

替换规则：

1. 保持文件名不变，直接替换内容最省事。
2. 如果使用新文件名，需要同步修改 `assets/data/art_config.json`。
3. 如果新增事件背景，需要在 `events.json` 的事件节点上配置 `artKey`。
