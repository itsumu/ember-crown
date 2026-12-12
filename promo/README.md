# 烬冠之巅 · 实机宣传片

成片约 65 秒，使用本项目的模型、战场、界面、AI、配乐及音效。镜头由脚本输入的一局完整战斗和若干职业演示剪成。帧间平滑、镜头运动、字幕与剪辑只用于影片，不影响实际游戏。片尾和战斗转场使用游戏的合成器补写了和弦与音效。

在项目根目录用 Node.js 22 安装开发依赖后，使用 macOS 上的 Chrome 和带 libx264 的 FFmpeg，按顺序执行。

```sh
node promo/render.mjs probe
node promo/render.mjs run
node promo/sound.mjs
node promo/mix.mjs
node promo/export.mjs
node promo/export.mjs --compact
```

浏览器路径可用 `CHROME` 设置。录制只使用独立的本机回放页面，音效直接在 OfflineAudioContext 中渲染。第一步输出试拍图，最后一步可选。临时镜头和声音分轨位于 `/private/tmp/ember-film`，成片与封面写入 `dist/`。

- 在 `take.mjs` 修改按键，在 `edit.mjs` 调整取景与节奏，时间以原始对局秒数为准。
- 局部重拍可使用镜头名，例如 `node promo/render.mjs run shield flame`。改动输入或时点后要同步重建声音。
- `export.mjs` 检查镜头分辨率、帧数、色彩和声画时长，再写入十个章节和适合渐进播放的 MP4 索引。
