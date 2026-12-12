# HONGYUZHNEG 个人作品集

解压后用浏览器打开 `index.html`。如果通过本地服务器预览，网址末尾加 `#arcade` 可以直接跳到游戏切换区。首页的「中」和「EN」按钮切换语言。

## 作品与素材

开发日志默认使用中文。右上角的 EN / 中 按钮独立切换日志语言，保留当前节点和图稿。本次浏览中两个项目共用这项选择，刷新页面后恢复中文。

- 空间设计区有六张效果图，存放在 `assets/space-1.webp` 至 `assets/space-6.webp`。标题和说明根据图中内容暂拟，修改时同步更新 `index.html` 中的中英文文字。
- 品牌设计区的 Phase 是用于预览版式和入场动画的示例。播放和暂停逻辑在 `motion.js`。正式品牌视频与公开联系方式尚未接入。
- 游戏设计区的三段视差共用一张由游戏绘图代码生成的星图。机体和首领的切换由 `flight.js` 控制。
- 街机区有两个作品。点屏幕直接进入游戏，点 Learn more / 了解更多查看开发历程。每款游戏的正式地址都写在 `index.html` 的 `#journal` 内，`arcade.js` 按作品顺序同步机台屏幕链接。
- 两份开发日志都按单栏长页排版，直接向下滚动可看完所有图稿和注释。顶部保留语言切换和游戏入口，底部可回到顶部。点右上角关闭或按 Esc 回到街机区。
- 《失落银河战纪》分为战机、首领、浮游炮和移动端四章。《第404号档案馆 VR》只记录参与调整的鸟群消散、银戒指提示与尾声站位三项。画面来自团队版本和测试原型，插画及卧室插花环节不列入个人创作。
- 开发历程的中英文内容在 `arcade.js` 的 `journals` 里。图稿在 `assets/dev`，三架战机的像素稿复用离线游戏的 `ship-art`。手绘稿和早期截图来自项目会话，部分游戏场景使用本地版本设定镜头和进度后截取。图下文字为对开发记录的整理。
- 《第404号档案馆 VR》按团队项目呈现。尾声光柱是本地试验，团队版本会在最后一件信物归位时直接显影。站位测试图来自早期偏左的版本，第二张图展示团队版的显影结果。
- [失落银河战纪](https://haiyetsu.github.io/echoes-of-a-fallen-galaxy/EOGALL.html) 也可从 `games/galaxy/index.html` 离线打开。保留同目录的音乐和机体图片。
- [第404号档案馆 VR](https://jianhaozhouglitch.github.io/Archive404-VR/) 是团队作品，封面采用项目主展厅的原图，进入体验需要联网。

## 字体与插图

首页点阵标题使用 `lettering.js` 绘制，人物来自原线稿透明底文件。正文优先使用设备上的 ITC Avant Garde Gothic，后备字体为 DM Sans。小号英文标签使用 IBM Plex Mono。字体授权文本随字体一并放在 `assets/fonts` 中。

街机外壳 `assets/cabinet.webp` 由内置图像生成工具以透明背景模式生成。游戏封面由网页单独绘制。生成外壳时使用的提示词如下。

> A single very realistic product photograph of a restored late-1980s Japanese sit-down candy arcade video game cabinet, dead straight-on orthographic front view, isolated on fully transparent background PNG. Tall portrait format. Symmetrical machine, centered, show entire outline from illuminated marquee to feet with thin margin. Bold ivory aged plastic molded body with black recessed trim, electric ultramarine blue sides, blue and red ball joysticks and shiny candy red, yellow and ultramarine buttons on the panel below monitor, metal coin slot and key, fine retro racing stripes, realistically worn detailed labels, lit marquee at top says exactly 'ARCADE' in a bold forward italic 80s logotype with blue and red stripes. Main feature is ONE large straight-on, centered BLANK PITCH BLACK glass CRT monitor, generous 4:3 screen with very slightly rounded corners, no graphics, no text on this black screen, no distracting reflections. game art will be placed later. Softbox studio shots, sophisticated editorial product rendering, natural highlights, fine detail, physical materials, powerful nostalgic feel. No people or floor or background or surrounding shadows. No other brands.
