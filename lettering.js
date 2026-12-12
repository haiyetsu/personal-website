// The artwork is a grid of dots sampled from hand-built, chamfered letterforms.
// Each sample keeps its position and timing so the effect reverses on scroll.
const glyphs = {
  H: 'M0 0 H29 V65 H58 V0 H87 V160 H58 V93 H29 V160 H0Z',
  O: 'M17 0 H70 L87 17 V143 L70 160 H17 L0 143 V17Z M29 27 V133 H58 V27Z',
  N: 'M0 0 H29 L61 88 L59 0 H87 V160 H58 L26 72 L28 160 H0Z',
  G: 'M17 0 H70 L87 17 V51 H58 V27 H29 V133 H58 V99 H44 V73 H87 V143 L70 160 H17 L0 143 V17Z',
  Y: 'M-4 0 H27 L44 65 L61 0 H91 L58 99 V160 H29 V99Z',
  U: 'M0 0 H29 V132 H58 V0 H87 V143 L70 160 H17 L0 143Z',
  Z: 'M0 0 H87 V26 L32 133 H87 V160 H0 V133 L55 27 H0Z',
  E: 'M0 0 H84 V27 H29 V65 H77 V92 H29 V133 H84 V160 H0Z'
};

function makeWordmark(canvas, name) {
  const ctx = canvas.getContext('2d');
  let dots = [];
  let last = -1;
  let width, height;
  function resize() {
    last = -1;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    dots = [];
    const mobile = matchMedia('(max-aspect-ratio: 4/5)').matches;
    const rows = mobile ? [name.slice(0, 6), name.slice(6)] : [name];
    const pitch = Math.max(2.6, Math.min(6, width / 272));
    const step = pitch * 3;
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(width / pitch) + 4;
    mask.height = Math.ceil(height / pitch) + 4;
    const ink = mask.getContext('2d');
    const top = height * (mobile ? 0.19 : 0.245);
    const rowHeight = mobile ? height * 0.172 : Math.min(height * 0.314, width * 0.216);
    const margin = mobile ? width * 0.047 : width * 0.036;
    rows.forEach((word, line) => {
      ink.setTransform((width - 2 * margin) / ((word.length * 96 - 9) * pitch),
        0, 0, rowHeight / (160 * pitch), margin / pitch, (top + line * rowHeight * 1.09) / pitch);
      for (const letter of word) {
        ink.fill(new Path2D(glyphs[letter]), 'evenodd');
        ink.translate(96, 0);
      }
    });
    // Soft shoulders around a dense ink core give the print its halftone edge.
    const soft = document.createElement('canvas');
    soft.width = mask.width;
    soft.height = mask.height;
    const shade = soft.getContext('2d');
    shade.filter = 'blur(1.25px)';
    shade.drawImage(mask, 0, 0);
    const pixels = shade.getImageData(0, 0, mask.width, mask.height).data;
    let seed = 83991;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let y = 0; y < mask.height; y++) {
      for (let x = 0; x < mask.width; x++) {
        const tone = pixels[(y * mask.width + x) * 4 + 3] / 255;
        if (tone < 0.012) continue;
        dots.push({
          x: (x + 0.5) * pitch, y: (y + 0.5) * pitch,
          radius: pitch * (0.053 + 0.504 * Math.pow(tone, 0.68)) * (0.96 + rand() * 0.08),
          delay: 0.36 * (1 - x / mask.width) + rand() * 0.15,
          drift: (rand() - 0.42) * step * 13,
          lift: height * (0.45 + rand() * 0.53),
          star: rand() < 0.098, color: rand() < 0.19
        });
      }
    }
  }
  function draw(progress) {
    if (last === progress) return;
    last = progress;
    ctx.clearRect(0, 0, width, height);
    if (progress >= 1) return;
    const stars = [];
    ctx.fillStyle = '#151515';
    ctx.beginPath();
    for (const dot of dots) {
      const t = Math.max(0, (progress - dot.delay) / 0.49);
      if (t >= 1) continue;
      const x = dot.x + dot.drift * t;
      const y = dot.y - dot.lift * t * t;
      const r = dot.radius * (1 - t);
      if (dot.star && t > 0.19) {
        stars.push({x, y, size: r * (1 + 11 * (t - 0.19)), color: dot.color});
      } else {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
    }
    ctx.fill();
    for (const {x, y, size, color} of stars) {
      ctx.fillStyle = color ? accent : '#151515';
      ctx.beginPath();
      ctx.moveTo(x, y - size * 1.25);
      ctx.quadraticCurveTo(x, y, x + size, y);
      ctx.quadraticCurveTo(x, y, x, y + size * 1.25);
      ctx.quadraticCurveTo(x, y, x - size, y);
      ctx.quadraticCurveTo(x, y, x, y - size * 1.25);
      ctx.fill();
    }
  }
  resize();
  draw(0);
  return { resize, draw };
}
