# 电竞圣诞树 · Team Christmas Tree

两组现成作品可以直接下载，也可以用自己的照片做一棵。

| 作品 | 一键下载 | 在线页面文件 |
|---|---|---|
| **FaZe Legacy** | [两版 HTML + 海报 ZIP](downloads/faze-christmas.zip) | [3D 人体版](downloads/faze-3d-models.html) · [肖像环绕版](downloads/faze-photo-orbit.html) · [海报](posters/faze.png) |
| **Team Falcons** | [两版 HTML + 海报 ZIP](downloads/falcons-christmas.zip) | [肖像环绕版](downloads/falcons-photo-orbit.html) · [照片版](downloads/falcons-photo-gallery.html) · [全员名牌海报](posters/falcons.png) |

从 GitHub 下载压缩包后先解压，再在 Chrome、Edge 或 Safari 打开 HTML。音乐点 ▶ 播放。带 WebGL 人体模型的 FaZe 版本需要浏览器支持 WebGL。Falcons 环绕版是在 3D 空间中排列的写实肖像。GitHub 仓库中的 HTML 链接进入文件详情，启用 GitHub Pages 后可运行网页。

## 新版整合

[下载新版整合 ZIP](downloads/cs-christmas-studio.zip) · [整合页 HTML](studio/index.html)

一个页面里切换 FaZe、Team Falcons 和 Team Spirit。可以切换 3D 半身模型与照片、拖动环绕、点人查看，并在树形和爱心之间切换。照片模式会移除 3D 画布。自定义入口支持 1–18 张照片，少于五张时自动适量重复补位，五张起每张用一次。自定义完成后可保存独立 HTML。

若从 GitHub 下载 ZIP，请解压后用浏览器打开 `Christmas-Studio.html`。启用 GitHub Pages 时可从首页进入新版整合页。

## 自己做一版

1. 打开 GitHub Pages 主页，点「打开制作器」。也可以下载仓库后，在浏览器打开 `maker/index.html`。
2. 选择 1–15 张照片，给每张填写名字。第一位是树尖。用「上移」调整顺序。
3. 可选上传完整海报和配乐。导出环绕版和照片版。两份导出的 HTML 都内置素材，可以各自单独转发。

制作器在浏览器本地处理文件。用它可以做肖像环绕、爱心变阵和照片浏览。如果想制作合成海报或写实人体模型，可把素材连同 [提示词](docs/Prompt.txt) 或 [Codex Skill](skills/interactive-team-christmas-tree/SKILL.md) 交给自己的 AI 工具。

## 发布到自己的 GitHub

查看 [上传与 GitHub Pages 说明](docs/PUBLISH.md)。仓库是静态站点，可以直接使用 `main` 分支的根目录发布。

## 素材与许可

这是球迷作品。队名、标识、真人肖像和参考素材各自归权利人所有。请确认你有权公开分发相关素材。FaZe 模型页所用 Three.js 保留了上游 MIT 声明。有关参考来源见 [素材说明](docs/CREDITS.md)。
