// Packed from the game's mirrored player sprites and the original boss palette.
const fleet = new Image();
fleet.src = 'assets/fleet.png';
const colors = [
  {r:'#fd365c', h:'#a543ff'},
  {r:'#ff9e22', h:'#ff3382'},
  {r:'#3b63ff', h:'#ff8536'}
];

function pixelShip(ctx, level, boss, time, fold = 0) {
  if (!fleet.naturalWidth) return;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const width = boss ? 51 : 25;
  const height = boss ? 64 : 25;
  const left = boss ? 96 + 53 * level : 32 * level;
  const center = Math.floor(width / 2);
  const exhaust = boss ? 7 : [4, 5, 8][level];
  const direction = boss ? -1 : 1;
  ctx.translate(-center, -Math.floor(height / 2));
  const opacity = ctx.globalAlpha;
  for (const side of [-1, 1]) {
    const x = center + side * exhaust;
    const y = boss ? 17 : 20;
    const length = (boss ? 23 : 21) + Math.round(3 * Math.cos(time * 24 + side));
    for (let i = 0; i < length; i++) {
      ctx.fillStyle = boss ? colors[level].h : '#27a5ff';
      ctx.globalAlpha = opacity * 0.87 * (1 - i / length);
      ctx.fillRect(x - 1, y + i * direction, i < 10 ? 3 : 2, 1);
      ctx.fillStyle = '#deefff';
      ctx.fillRect(x, y + i * direction, 1, 1);
    }
    for (let i = 0; i < 7; i++) {
      const distance = Math.floor((time * 34 + i * 11) % (length * 1.05));
      ctx.globalAlpha = opacity * .7;
      ctx.fillRect(x + i % 5 - 2, y + distance * direction, 1, 1);
    }
  }
  ctx.globalAlpha = opacity;
  const wing = boss ? 17 : 8;
  const offset = Math.round(fold * (boss ? 4 : 3));
  ctx.drawImage(fleet, left, 0, wing, height, -offset, 0, wing + offset, height);
  ctx.drawImage(fleet, left + wing, 0, width - wing * 2, height, wing, 0, width - wing * 2, height);
  ctx.drawImage(fleet, left + width - wing, 0, wing, height, width - wing, 0, wing + offset, height);
  ctx.restore();
}

function makeFlight() {
  const region = $('.game');
  const viewport = $('.viewport');
  const canvas = $('#ships');
  const ctx = canvas.getContext('2d');
  const stageText = $('.stage-info span');
  const indicators = all('.stage-info i');
  const sky = $('.space-map');
  let seed = 403;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stars = Array.from({length: 120}, () => ({x: random(), y: random(), speed: 8 + random() * 14}));
  let progress = 0, stage = -1;
  function resize() {
    const ratio = viewport.clientWidth / viewport.clientHeight;
    canvas.width = Math.max(226, Math.round(230 * ratio));
    canvas.height = Math.max(230, Math.round(canvas.width / ratio));
  }
  function position() {
    const regionBox = region.getBoundingClientRect();
    if (regionBox.bottom < 0 || regionBox.top > innerHeight) return;
    progress = clamp(-regionBox.top / (regionBox.height - $('.flight').offsetHeight));
    const current = Math.min(2, Math.floor(progress * 3));
    if (current !== stage) {
      stage = current;
      indicators.forEach((item, index) => item.classList.toggle('active', index === stage));
    }
    const label = (isChinese ? '阶段 ' : 'Stage ') + '0' + (stage + 1) + ' / 03';
    if (stageText.textContent !== label) stageText.textContent = label;
    const mapOffset = reduced.matches ? stage / 2 : progress;
    sky.style.transform = 'translateY(' + (mapOffset - 1) * (sky.offsetHeight - viewport.clientHeight) + 'px)';
  }
  function render(time) {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      const x = star.x * w;
      const y = (star.y * h + time * star.speed + progress * h * 2.7) % h;
      ctx.fillStyle = i % 3 ? '#fffcff6b' : '#88c5ff';
      ctx.fillRect(Math.floor(x), Math.floor(y), 1, i % 4 ? 1 : 3);
    }
    const mix = reduced.matches ? Math.max(0, stage) : ease(clamp((progress - .28) / .10667)) + ease(clamp((progress - .61333) / .10667));
    const fold = Math.sin(mix * Math.PI) ** 2;
    for (const boss of [false, true]) {
      const x = Math.round(w * (boss ? .713 : .223));
      const y = Math.round(h * (boss ? .355 : .713) + 1.7 * Math.sin(time * 2 + (boss ? 0 : 2)));
      const size = boss ? 1.85 : 1.6;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      for (let level = 0; level < 3; level++) {
        const opacity = 1 - Math.abs(level - mix);
        if (opacity <= 0) continue;
        const radius = boss ? 40 : 24;
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
        glow.addColorStop(0, (boss ? colors[level].h : colors[level].r) + 'a8');
        glow.addColorStop(1, 'transparent');
        ctx.globalAlpha = opacity;
        ctx.fillStyle = glow;
        ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
        pixelShip(ctx, level, boss, time, fold);
      }
      ctx.restore();
    }
  }
  resize();
  window.addEventListener('resize', resize);
  return { position, render };
}
