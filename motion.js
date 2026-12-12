function makeReel() {
  const region = $('.brand');
  const panel = $('.film');
  const rows = all('.marquee div');
  const ctx = $('#brand-film').getContext('2d');
  function position() {
    const box = region.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    const t = reduced.matches ? .5 : clamp((innerHeight * .48 - box.top) / (box.height - innerHeight * .26));
    const displacement = ease(clamp(t / .38)) + ease(clamp((t - .68) / .32)) - 1;
    const angle = displacement * -14;
    panel.style.transform = 'translateX(' + (-108 * displacement) + 'vw) rotate(' + angle + 'deg)';
    rows.forEach((row, index) => {
      const offset = index % 2 ? -68 + 60 * t : -60 * t;
      row.style.transform = 'translateX(' + offset + 'vw)';
    });
  }
  function render(time) {
    const beat = time % 9;
    const flipped = beat > 3 && beat < 6;
    const paper = flipped ? '#f7f6f2' : accent;
    const ink = flipped ? '#151524' : '#91b1ff';
    ctx.fillStyle = paper;
    ctx.fillRect(0,0,1280,720);
    ctx.save();
    ctx.translate(640,360);
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    const pulse = Math.sin(time * 2);
    ctx.rotate(.16 * pulse - .3);
    for (let i = 0; i < 76; i++) {
      const v = i / 75;
      const phase = time * 2.6 + v * 6;
      const x = (v - .5) * (900 + 190 * pulse);
      const y = Math.sin(phase) * 86;
      ctx.beginPath();
      ctx.ellipse(x,y,110 + 75 * Math.cos(phase),190 + Math.cos(phase + 1) * 72, v * 3 + time, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    ctx.font = '850 178px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '-11px';
    ctx.fillStyle = flipped ? accent : '#fff9ed';
    ctx.fillText('PHASE',635,423);
    ctx.letterSpacing = '2px';
    ctx.font = '500 24px "Plex Mono", monospace';
    ctx.fillStyle = ink;
    ctx.fillText('FREQUENCY', 124, 59);
    ctx.fillText('SOUND IN MOTION', 1110, 59);
    for (let i = 0; i < 49; i++) {
      ctx.fillRect(46 + i * 5, 669, 3, -(Math.sin(i * .6 + time * 4) + 1.1) * 14);
    }
  }
  return {position, render};
}

function labelAnimation(button) {
  const paused = button.textContent === '▶';
  button.ariaLabel = isChinese ? (paused ? '播放动画' : '暂停动画') : (paused ? 'Play animation' : 'Pause animation');
}

// Freeze offscreen scenes and preserve the current frame when paused.
function animateScene(scene, node, button) {
  let elapsed = 0;
  let last = 0;
  let paused = reduced.matches;
  let visible = false;
  let frame;
  function tick(now) {
    if (last) elapsed += Math.min(now - last, 85) / 1000;
    last = now;
    scene.render(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    button.textContent = paused ? '▶' : 'Ⅱ';
    labelAnimation(button);
    if (visible && !paused) frame = requestAnimationFrame(tick);
    else scene.render(elapsed);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(node);
  button.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    sync();
  });
  return () => {
    scene.position();
    if (visible && paused) scene.render(elapsed);
  };
}
