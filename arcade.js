// The cabinet and the development log share the same launch links.
const launchLinks = all('#journal .game-link');
const screenCanvas = $('#cover');
const screenInk = screenCanvas.getContext('2d');
const articles = all('.games article');
const gameTypes = all('.game-detail .section-label span');
const cabinetLink = $('.machine .screen');
const gameCovers = ['assets/orbit.png', 'games/galaxy/ship-art/amber-standard.png', 'assets/archive-404.jpg'].map(src => {
  const image = new Image();
  image.src = src;
  return image;
});
const [scenery, amberShip, archiveArt] = gameCovers;
let gameIndex = 0;

function drawGalaxy(ctx) {
  ctx.imageSmoothingEnabled = false;
  if (scenery.naturalWidth) ctx.drawImage(scenery, 0, 480, 960, 480, 0, 0, 640, 456);
  ctx.fillStyle = '#080d1940';
  ctx.fillRect(0, 0, 640, 456);
  ctx.imageSmoothingEnabled = true;
  if (amberShip.naturalWidth) ctx.drawImage(amberShip, 183, -5, 274, 274);
  ctx.shadowColor = '#081125';
  ctx.shadowBlur = 8;
  ctx.font = 'bold 29px "Plex Mono", monospace';
  ctx.fillStyle = '#d4cedb';
  ctx.fillText('ECHOES OF A', 320, 259);
  ctx.font = 'italic 1000 63px "DM Sans", sans-serif';
  ctx.fillStyle = '#ff9e22';
  ctx.fillText('FALLEN GALAXY', 320, 334);
  ctx.fillStyle = '#fff6c9';
  ctx.fillText('FALLEN GALAXY', 320, 328);
  ctx.font = '500 23px "Plex Mono", monospace';
  ctx.fillStyle = '#ffdb77';
  ctx.fillText('▶  INSERT COIN  ◀', 320, 399);
}

function drawArchive(ctx) {
  if (archiveArt.naturalWidth) ctx.drawImage(archiveArt, 0, -11, 640, 478);
  const shade = ctx.createLinearGradient(0, 0, 0, 456);
  shade.addColorStop(0, '#16130d11');
  shade.addColorStop(.48, '#16130d05');
  shade.addColorStop(1, '#090a13f2');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 640, 456);
  ctx.shadowColor = '#16130d';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#fff7dc';
  ctx.font = 'bold 74px Georgia, serif';
  ctx.fillText('Archive 404', 320, 336);
  ctx.font = '500 28px "Plex Mono", monospace';
  ctx.fillStyle = '#ffdc96';
  ctx.fillText('—  V R  —', 320, 398);
}

function drawCover() {
  screenInk.save();
  screenInk.fillStyle = '#080d19';
  screenInk.fillRect(0, 0, 640, 456);
  screenInk.textAlign = 'center';
  if (gameIndex === 0) drawGalaxy(screenInk);
  else drawArchive(screenInk);
  screenInk.restore();
}

function gameTitle() {
  const heading = articles[gameIndex].querySelector('h3');
  return Array.from(heading.childNodes, node => node.textContent).join(' ').replace(/\s+/g, ' ').trim();
}
function labelScreen() {
  cabinetLink.ariaLabel = (isChinese ? '打开' : 'Open ') + gameTitle();
  cabinetLink.href = launchLinks[gameIndex].href;
}
function changeGame(dir) {
  gameIndex = (gameIndex + dir + articles.length) % articles.length;
  articles.forEach((article, i) => {
    gameTypes[i].hidden = article.hidden = i !== gameIndex;
  });
  const number = n => String(n).padStart(2, '0');
  $('.arcade .controls span').textContent = number(gameIndex + 1) + ' / ' + number(articles.length);
  $('.arcade').classList.toggle('vr', gameIndex === 1);
  labelScreen();
  drawCover();
  if (!reduced.matches) screenCanvas.animate([
    {opacity: .2, transform: 'scaleY(.025)'}, {opacity: 1, transform: 'scaleY(1)'}
  ], {duration: 295, easing: 'cubic-bezier(.2,.8,.3,1)'});
}
$('.arcade .prev').onclick = () => changeGame(-1);
$('.arcade .next').onclick = () => changeGame(1);
$('.arcade').onkeydown = event => {
  if (event.key === 'ArrowLeft') changeGame(-1);
  if (event.key === 'ArrowRight') changeGame(1);
};
$('.lang').addEventListener('click', labelScreen);
allowSwipe($('.arcade'), changeGame);
for (const image of gameCovers) image.addEventListener('load', drawCover);
document.fonts.ready.then(drawCover);
labelScreen();
drawCover();

// Each entry pairs one design change with original sketches or project captures.
const journals = [
  [
    {
      subject: ['Ships', '战机'], firstGroup: 2,
      tag: ['Pixel art', '像素美术'],
      title: ['A ship in a handful of pixels', '用几笔像素认出战机'],
      copy: [
        ['My first drawing had room for every line on the wings. At game size those lines ran together. I kept the double wings and tried successively larger blocks of colour to see how few marks the ship needed.', '第一张草图里，机翼上画满了细线。缩到游戏里的尺寸，这些线挤成了一团。我保留双层机翼，逐稿放大像素块，试着用最少的笔画让人认出它。'],
        ['Two more sketches became the red and amber ships. Each has its own silhouette and matching shots. All three fly and handle alike.', '后来又画了红色和琥珀色两架。三架战机的轮廓和弹色各不相同，操作手感和性能保持一致。']
      ],
      views: [
        {label:['Blue','蓝色'], pair:['blue.png','games/galaxy/ship-art/blue-standard.png'], note:['Blue hatching marks the broad outer wings. The sprite keeps the tips clear of the fuselage.', '蓝色排线标出宽大的外翼，像素稿在翼尖和机身之间留出空隙。']},
        {label:['Pixel tests','像素试稿'], study:true, note:['Three passes at the blue ship. Watch the panel lines disappear as the pixels get larger.', '蓝色机体的三次试稿。像素块越大，翼面上的分割线就越少。']},
        {label:['Red','红色'], pair:['red.png','games/galaxy/ship-art/red-standard.png'], note:['The two red tips point forward. Mirroring one wing keeps the narrow central gap even.', '两枚红色翼尖向前伸出。左右镜像后，中间的狭缝也对齐了。']},
        {label:['Amber','琥珀色'], pair:['amber.png','games/galaxy/ship-art/amber-standard.png'], note:['The orange strokes run back along the hull, giving this ship its swept wings.', '两道橙色斜线沿机身向后收，定下了后掠翼的轮廓。']}
      ]
    },
    {
      subject:['Bosses','首领'], tag:['Gameplay · Timing','玩法 · 节奏'],
      title:['Reading the boss','读懂首领的动作'],
      copy:[
        ['The first boss warning cleared every asteroid. I kept the rocks in play and slowed the action to one fifth speed for three seconds. When the banner lifts, the gap you were steering toward is still there.', '早期的首领警报会清空陨石。我改成让战场以五分之一的速度继续运动三秒。警示带退场时，玩家刚才瞄准的空隙还在。'],
        ['Later bosses needed their own cues. I sketched a flat oval for a shield that flashes on impact, and an upright oval for a wormhole that sends a rock across the screen.', '后期首领也需要一眼能认出来的提示。我画了两种椭圆。横向的压在首领下方，挡住攻击时亮起。竖向的从侧面张开，预告一颗横穿战场的陨石。']
      ],
      views:[
        {label:['Warning','警报'],file:'warning.jpg',size:[800,600],note:['The warning crosses the middle of the screen, leaving the ship and the incoming rocks in view.', '警示带横穿屏幕中段，机体和上方来石仍然可见。']},
        {label:['Formation','阵列'],scene:true,pair:['array.png','assets/dev/field.jpg'],note:['The three circles on the left became a mirrored formation of six drones.', '草图只画了左侧的三个圆。游戏里沿中轴镜像排列，组成六门浮游炮。']},
        {label:['Shield','力场'],scene:true,pair:['shield.png','assets/dev/field.jpg'],note:['The rings under the purple diamond mark the shield’s edge. A hit briefly reveals its outline.', '紫色菱形下的同心椭圆标出力场边缘，受击时短暂显形。']},
        {label:['Wormhole','虫洞'],scene:true,pair:['wormhole.png','assets/dev/portal.jpg'],note:['The arrows show a sideways path. The opening can appear on either side of the ship.', '箭头标出陨石的横向轨迹。虫洞可以出现在机体左边或右边。']}
      ]
    },
    {
      subject:['Drones','浮游炮'], firstGroup: 2, tag:['Gameplay · Pixel art','玩法 · 像素美术'],
      title:['One last chance','最后一次掩护'],
      copy:[
        ['The first drones were yellow lights with their own health bars. They rarely survived long enough to help. I drew a pointed gold shell and arranged the drones in pairs, smaller toward the edges.', '最早的浮游炮是两颗黄光球，各有血条，还没发挥作用就常常被打掉。我画了带尖角的金色外壳，把它们成对排开，越靠外越小。'],
        ['I removed their health bars. A pair now takes a hit that would end the run. For the next 15 seconds, the empty spaces beside the ship show exactly what that rescue cost.', '我取消了独立血条。主机遭到致命一击时，一对浮游炮会替它挡下伤害，15 秒后才归队。编队里空出来的位置，提醒玩家这段时间少了多少支援。']
      ],
      views:[
        {label:['Sketch','草图'],pair:['drone.png','assets/dev/pixel-float-gun.png'],note:['The black cross and gold chevron fit inside a 28 × 28 pixel sprite.', '中央的黑色十字和金色折角，一起收进 28 × 28 像素。']},
        {label:['Early build','早期版本'],file:'orbs.png',size:[731,360],note:['The original pair of glowing orbs sits on either side of the cockpit.', '最初的两颗黄色光球紧贴驾驶舱两侧。']},
        {label:['Formation','编队'],file:'wing.jpg',size:[800,600],note:['Three mirrored pairs flank the blue ship. Each pair leaves and returns together.', '三对浮游炮分列在蓝色机体两侧，同一对一起离队、一起返回。']}
      ]
    },
    {
      subject:['Mobile','移动端'],tag:['Interaction · Touch','交互 · 触屏'],
      title:['From cabinet to handheld','从街机到掌机'],
      copy:[
        ['To keep thumbs clear of the playfield, I sketched a handheld layout with the action in the middle and a strip of controls on each side.', '手机上，两根拇指很容易挡住战场边缘。我按掌机的布局画了一张草图，把战斗画面留在中央，左右两侧专门留给操作。'],
        ['Turn the phone sideways and the cabinet sinks away. The left thumb steers while the right can hold fire, so dodging and shooting happen together.', '选择手机端并横过屏幕，街机下沉，掌机从下方升起。左手控制摇杆，右手可以一直按住射击，边躲边打。']
      ],
      views:[
        {label:['Layout sketch','布局草图'],file:'layout.png',size:[1352,713],note:['The circles mark the two thumb zones. Back sits above the stick, away from the action buttons.', '圆圈标出双手的落点。返回键放在摇杆上方，和右侧动作键分开。']},
        {label:['In game','游戏画面'],file:'handheld.jpg',size:[1100,533],note:['The four buttons keep the diamond layout. Hold Y to fire while moving the stick.', '四个动作键沿用菱形排布。按住 Y 的同时，左侧摇杆仍能控制方向。']}
      ]
    }
  ],
  [
    {
      subject:['Golconda','戈尔康达'], firstGroup: 0,tag:['Team project · Motion','团队作品 · 动效'],
      title:['Fourteen birds take flight','十四只鸟同时起飞'],
      copy:[
        ['Selecting a bowler-hatted figure used to leave a cloud of particles. The figure vanished so quickly that there was little for the eye to follow.', '点中礼帽人，原先只会散出一团粒子。人影转瞬即逝，视线也在原地停住了。'],
        ['I proposed adding a flock to the burst. Fourteen birds now take flight with each figure. They fly diagonally up in the same direction, with staggered wingbeats. Only the figure carrying the coffee ticket leaves a trail of gold.', '我提出让鸟群和粒子同时飞散。现在每次消散都会飞出十四只鸟。它们沿同一个斜上方向散开，振翅的时间彼此错开。只有藏着咖啡券的那个人，会留下金色碎粒。']
      ],
      views:[{file:'birds.jpg',size:[1120,840],note:['The particles hold the outline of the coat while the flock moves above the rooftops.', '碎粒短暂留住外套的轮廓，鸟群把视线带向屋顶上方。']}]
    },
    {
      subject:['Nighthawks','夜游者'],tag:['Team project · Visual cues','团队作品 · 视觉提示'],
      title:['A glint on the counter','吧台上的一抹光'],
      copy:[
        ['In the café, the silver ring lay flat beside the cup. From across the counter its edge almost disappeared into the warm reflection on the wood.', '咖啡馆里的银戒指最初平放在杯子旁边。隔着吧台看过去，细细的银边几乎融进了桌面的暖色反光。'],
        ['I proposed lifting the ring five centimetres above the counter and letting it turn slowly at an angle. A pale green glow pulses underneath, drawing the eye to the object the player can collect.', '我提出让戒指悬在台面上方约五厘米，微微倾斜、缓慢旋转。下方的淡绿色光晕一明一暗，提示玩家这件信物可以拾取。']
      ],
      views:[
        {label:['Early build','早期版本'],file:'early-ring.png',size:[616,421],note:['Look just to the right of the coffee cup for the original ring.', '最初的戒指平放在咖啡杯右侧。']},
        {label:['Revised','修改后'],file:'ring.jpg',size:[1120,840],note:['The tilted band catches the light as it turns. The halo stays on the counter.', '倾斜的戒圈随旋转接住光线，光环则留在台面上。']}
      ]
    },
    {
      subject:['Finale','尾声'], firstGroup: 0,tag:['Team project · Local prototype','团队作品 · 本地原型'],
      title:['Where to stand for the reveal','站在哪里看第四幅画'],
      copy:[
        ['In the team build, the fourth painting appears as soon as the last keepsake is placed. Players still looking down at the table can miss the moment it begins.', '团队版本里，最后一件信物归位，第四幅画就开始显影。此时玩家往往还低头看着展台，容易错过画面刚刚浮现的瞬间。'],
        ['A local prototype held the wall blank and lit a spot in front of the music box. Standing there for half a second gave players time to look up before the portrait appeared.', '本地原型先让主墙保持空白，在八音盒正前方亮起一道半透明光柱。玩家走进去站稳半秒，肖像才开始浮现，给抬头留出时间。']
      ],
      views:[
        {label:['Position test','站位测试'],file:'spot.png',size:[647,651],note:['The first marker was off to the left. The next test centred it on the music box.', '第一版光圈偏左。下一次测试把站位移到展台中线，正对八音盒。']},
        {label:['Gallery','展厅画面'],file:'gallery.jpg',size:[1120,840],note:['The fourth wall in the team build, with the portrait fully visible.', '团队版本的第四面墙，肖像已完整显影。']}
      ]
    }
  ]
];

const journal = $('#journal');
const translateJournal = makeTranslator('#journal ');
const journalLanguage = $('.journal-lang');
const journalBody = $('.journal-body');
const journalBar = $('.journal-bar');
const localized = pair => pair[journal.lang === 'zh-CN' ? 1 : 0];
const twoDigits = n => String(n).padStart(2, '0');

function journalElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function journalImage(src) {
  const image = new Image();
  image.alt = '';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.src = src;
  return image;
}

function journalFigure(view) {
  const figure = journalElement('figure', 'journal-art');
  const frame = journalElement('div', 'journal-frame');
  if (view.file) {
    const shot = journalImage('assets/dev/' + view.file);
    frame.classList.add('journal-shot');
    [shot.width, shot.height] = view.size;
    frame.append(shot);
  } else {
    const pieces = view.study ? [
      ['assets/dev/pixel-fighter.png', ['First pass', '初稿']],
      ['games/galaxy/ship-art/blue-standard.png', ['Compact', '精简稿']],
      ['assets/dev/pixel-fighter-mini.png', ['Mini', '迷你稿']]
    ] : [
      ['assets/dev/' + view.pair[0], ['Sketch', '手绘草图']],
      [view.pair[1], view.scene ? ['In game', '游戏画面'] : ['Sprite', '像素稿']]
    ];
    frame.classList.add(view.study ? 'ship-study' : 'sketch-pair');
    if (view.scene) frame.classList.add('scene-pair');
    for (const [src, label] of pieces) {
      const panel = journalElement('div');
      const image = journalImage(src);
      if (src.endsWith('pixel-float-gun.png')) image.className = 'small-sprite';
      panel.append(image, journalElement('span', 'mono', localized(label)));
      frame.append(panel);
    }
  }
  const caption = journalElement('figcaption');
  if (view.label) caption.append(journalElement('b', 'mono', localized(view.label)));
  caption.append(journalElement('span', '', localized(view.note)));
  figure.append(frame, caption);
  return figure;
}

function journalEntry(entry, index, entries) {
  const section = journalElement('section', 'journal-entry');
  const meta = journalElement('div', 'journal-meta mono');
  meta.append(journalElement('span', '', twoDigits(index + 1) + ' / ' + twoDigits(entries.length)),
    localized(entry.subject) + ' · ' + localized(entry.tag));
  section.append(meta, journalElement('h3', '', localized(entry.title)));
  // Place each paragraph just before the drawings or captures it describes.
  const split = entry.firstGroup ?? 1;
  const figures = entry.views.map(journalFigure);
  section.append(journalElement('p', '', localized(entry.copy[0])), ...figures.slice(0, split),
    journalElement('p', '', localized(entry.copy[1])), ...figures.slice(split));
  return section;
}

const journalReflections = [
  [
    ['I started this solo experiment because I wanted to recreate the coarse pixel texture and the feel of a 1990s arcade machine. The artwork began with my own designs. In Microsoft Paint, I drew simple geometric sketches and wrote out what each circle or diamond represented. Before asking AI to turn a sketch into a game asset, I specified the pixel scale and texture it needed to match.', '这是我的个人实验项目。我想还原像素时代那种粗粝的颗粒感，也想把 90 年代流行的街机玩法做成一种像坐在机台前的体验。游戏里的美术设计都源于我的原创构思。我用微软画图画出简单的几何草图，再写清每个圆圈或菱形代表什么。每次让 AI 根据草图制作素材前，我都会说明它需要怎样的像素颗粒，才能和游戏里的其他画面放在一起。'],
    ['I asked several classmates to play. Some found it easy, others struggled to react in time, and a few felt the artwork looked too bare. I replaced the static cover icon with a looping animation that shows how the ships move. I added skills that were easy to pick up and gave later bosses more varied, demanding attacks. That gave new players a way in while leaving room for experienced players to improve.', '我陆续找了几位同学试玩。有人觉得简单，有人来不及反应，也有人觉得画面太简陋。我把封面的静态图标换成循环动画，让玩家先看到机体在游戏里是怎么动的。玩法上，我加入了容易上手的技能，同时增加后期首领的招式和难度，让新玩家有办法应对，也给熟练的玩家留出挑战。'],
    ['Playtesting let me practice both developing and operating a game. I had to listen to players whose experiences differed, decide what to change and turn those decisions into a new build. I hope to take that experience into future work in game development or operations.', '这次实践也让我体验了开发和运营之间的联系。听到不同的反馈之后，我需要判断问题出在哪里，再把判断落实到下一个版本。我希望把这段经验带到今后的游戏开发或运营工作里。']
  ],
  [
    ['I took an observational role early in this team project. Once the group had a playable demo, I joined discussions about what each scene and interaction communicated. We looked at where the writing or effects could be clearer, which steps could be shortened, and where an interaction needed clearer limits.', '这是一个团队项目。前期我参与较少，主要先观察。等小组做出可试玩的 Demo，我开始和大家一起讨论每段流程是否合理、想表达的内容有没有传达到位，再具体看文案怎么改、特效怎么呈现、哪些步骤可以简化，以及哪些交互需要加上限制。'],
    ['The longer a project runs, the more costly a change of direction becomes. I learned how much it helps to agree on a central idea early. The teammate leading the concept has to weigh which suggestions serve that idea and which the team can set aside to protect both quality and time.', '制作推进得越久，换题和返工的成本就越高。这个项目让我意识到，团队需要尽早对齐一个主方向。负责选题和统筹的成员要判断哪些建议能让主题表达得更清楚，哪些可以舍弃，才能在有限的时间里把作品做好。'],
    ['In a supporting role, I hold myself to a high standard of observation. I try to catch details or gaps that are easy to miss when everyone is focused on their own work, then raise them in a way that helps the team decide what to fix first.', '作为辅助成员，我更看重观察的质量。大家各自忙着制作时，有些细节或流程漏洞很容易漏掉。我希望尽早发现这些问题，把玩家可能在哪里卡住、哪里容易错过提示讲清楚，帮助团队判断什么值得优先改。']
  ]
];

function renderJournal() {
  translateJournal(journal.lang === 'zh-CN');
  const title = articles[gameIndex].querySelector('h3').dataset;
  $('#journal-title').textContent = localized([title.en.replace(/<br>/gi, ' '), title.zh]);
  journalLanguage.querySelector('span').textContent = localized(['中', 'EN']);
  journalLanguage.ariaLabel = localized(['Switch to Chinese', '切换到英文']);
  const reflection = journalElement('section', 'journal-entry');
  reflection.append(journalElement('h3', '', localized(['Development reflection', '开发总结'])),
    ...journalReflections[gameIndex].map(paragraph => journalElement('p', '', localized(paragraph))));
  journalBody.replaceChildren(...journals[gameIndex].map(journalEntry), reflection);
  if (gameIndex === 1) {
    journalBody.prepend(journalElement('p', 'team-note', localized([
      'Team project. These notes cover my work on motion and interaction. The images show scenes from the team’s builds.',
      '团队作品。这里记录我参与的动效与交互调整，配图为团队项目截图。'
    ])));
  }
}

journalLanguage.onclick = () => {
  // Keep the same paragraph or illustration in view after the text reflows.
  const blocks = () => all('.journal-entry > *');
  const before = blocks();
  const top = journalBar.getBoundingClientRect().bottom;
  const readingLine = (top + journal.clientHeight) / 2;
  const index = before.findIndex(block => block.getBoundingClientRect().bottom > readingLine);
  const offset = before[index]?.getBoundingClientRect().top - top;
  const atStart = journal.scrollTop === 0;
  journal.lang = journal.lang === 'zh-CN' ? 'en' : 'zh-CN';
  renderJournal();
  if (!atStart && index >= 0) {
    const position = blocks()[index].getBoundingClientRect().top;
    journal.scrollTop += position - journalBar.getBoundingClientRect().bottom - offset;
  }
};

function openJournal() {
  launchLinks.forEach((link, i) => link.hidden = gameIndex !== i);
  renderJournal();
  journal.showModal();
  journal.scrollTop = 0;
}
for (const button of all('.games .game-link')) button.onclick = openJournal;
$('.journal-close').onclick = () => journal.close();
$('.journal-top').onclick = () => {
  journalLanguage.focus({preventScroll:true});
  journal.scrollTo({top:0, behavior:reduced.matches ? 'instant' : 'smooth'});
};
