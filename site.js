const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => value * value * (3 - 2 * value);
const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
const mark = makeWordmark($('#wordmark'), $('h1 .sr').textContent);
const portrait = $('.portrait');
const opener = $('.opener');
const poster = $('.poster');
const details = all('.intro, .marks, .orbit, .head-foot, .header');
const words = all('.reveal');
const galleryImage = $('.photos');
const arcade = $('#arcade');
const machine = $('.machine img');
machine.addEventListener('load', requestUpdate);
machine.addEventListener('error', requestUpdate);

let isChinese = false;
// Each language switch controls only its own part of the page.
function makeTranslator(scope) {
  const texts = all(scope + '[data-zh]');
  const labels = all(scope + '[data-label-zh]');
  for (const element of texts) element.dataset.en = element.innerHTML;
  for (const node of labels) node.dataset.labelEn = node.getAttribute('aria-label');
  return chinese => {
    for (const element of texts) element.innerHTML = chinese ? element.dataset.zh : element.dataset.en;
    for (const node of labels) node.ariaLabel = chinese ? node.dataset.labelZh : node.dataset.labelEn;
  };
}
const translateSite = makeTranslator(':not(#journal *)');
$('.lang').addEventListener('click', () => {
  isChinese = !isChinese;
  document.documentElement.lang = isChinese ? 'zh-CN' : 'en';
  translateSite(isChinese);
  $('.lang').textContent = isChinese ? 'EN' : '中';
  $('.lang').ariaLabel = isChinese ? 'Switch to English' : '切换到中文';
  captions.forEach((caption, i) => {
    photos[i].alt = thumbs[i].ariaLabel = caption.querySelector('h3').textContent;
  });
  for (const button of all('.play-toggle, .flight-toggle')) labelAnimation(button);
  requestUpdate();
});

let scheduled = false;
let previousProgress = -1;
function updateCover() {
  const progress = reduced.matches ? 0 : clamp(-opener.getBoundingClientRect().top / (opener.offsetHeight - poster.offsetHeight));
  if (progress === previousProgress) return;
  previousProgress = progress;
  mark.draw(clamp(progress * 1.16));
  const fog = ease(clamp(progress * 1.24));
  portrait.style.opacity = 1 - fog;
  portrait.style.filter = fog ? 'blur(' + fog * 18 + 'px)' : 'none';
  portrait.style.transform = 'translate(-50%, -' + fog * 12 + '%)';
  for (const item of details) {
    item.style.opacity = 1 - clamp(progress * 2.7);
    item.style.visibility = progress < 0.38 ? 'visible' : 'hidden';
  }
}

// Let the cabinet scroll into view before the information starts to unfold.
function updateArcade() {
  const box = machine.getBoundingClientRect();
  if (reduced.matches || (machine.complete && box.bottom <= innerHeight + 1)) {
    arcade.classList.add('in-view');
  } else if (box.top >= innerHeight) {
    arcade.classList.remove('in-view');
  }
}

function update() {
  scheduled = false;
  updateCover();
  moveReel();
  moveFlight();
  updateArcade();
  const imageTop = galleryImage.getBoundingClientRect().top / innerHeight;
  if (imageTop > -1 && imageTop <= 1) {
    const crop = reduced.matches ? 0 : 1 - ease(clamp((1 - imageTop) / .52));
    galleryImage.style.clipPath = 'inset(' + crop * 52 + '% ' + crop * 33 + '% 0)';
  }
  for (const word of words) {
    const y = word.getBoundingClientRect().top / innerHeight;
    const fill = reduced.matches ? 1 : ease(clamp((.97 - y) / .35));
    word.style.clipPath = 'inset(0 ' + (100 - fill * 100) + '% 0 0)';
  }
}
function requestUpdate() {
  if (!scheduled) requestAnimationFrame(update);
  scheduled = true;
}
window.addEventListener('scroll', requestUpdate, {passive: true});
window.addEventListener('resize', () => {
  mark.resize();
  previousProgress = -1;
  requestUpdate();
});
reduced.addEventListener('change', requestUpdate);
requestUpdate();

const moveFlight = animateScene(makeFlight(), $('#ships'), $('.flight-toggle'));
const moveReel = animateScene(makeReel(), $('.film'), $('.play-toggle'));
fleet.addEventListener('load', requestUpdate);

const viewer = $('.viewer');
const zoom = $('.zoom');
const largeImage = $('.zoom img');
const photos = all('.enlarge img');
const captions = all('.caption div');
const thumbs = all('.thumbs button');
let selected = 0;
function showPhoto(index) {
  selected = (index + photos.length) % photos.length;
  photos.forEach((photo, i) => {
    photo.hidden = captions[i].hidden = i !== selected;
    thumbs[i].setAttribute('aria-pressed', i === selected);
  });
  $('.caption .mono').textContent = String(selected + 1).padStart(2, '0') + ' / 0' + photos.length;
  zoom.classList.remove('large');
  largeImage.src = photos[selected].src;
  largeImage.alt = photos[selected].alt;
}
for (const control of all('.gallery .controls, .viewer .controls')) {
  control.querySelector('.prev').onclick = () => showPhoto(selected - 1);
  control.querySelector('.next').onclick = () => showPhoto(selected + 1);
}
thumbs.forEach((thumb, i) => thumb.onclick = () => showPhoto(i));
$('.enlarge').onclick = () => {
  showPhoto(selected);
  viewer.showModal();
};
$('.viewer .close').onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer || event.target === zoom) viewer.close();
};
viewer.onkeydown = $('.gallery').onkeydown = event => {
  if (event.key === 'ArrowLeft') showPhoto(selected - 1);
  if (event.key === 'ArrowRight') showPhoto(selected + 1);
};

let pan;
let moved;
zoom.onpointerdown = event => {
  moved = false;
  if (!zoom.classList.contains('large') || event.pointerType !== 'mouse') return;
  event.target.setPointerCapture(event.pointerId);
  pan = {x: event.clientX, y: event.clientY, left: zoom.scrollLeft, top: zoom.scrollTop};
};
zoom.onpointermove = event => {
  if (!pan) return;
  const x = pan.x - event.clientX, y = pan.y - event.clientY;
  if (Math.hypot(x,y) > 4) moved = true;
  zoom.scrollTo(pan.left + x, pan.top + y);
};
zoom.onpointerup = zoom.onpointercancel = () => { pan = null; };
largeImage.onclick = event => {
  if (moved) return;
  const x = event.offsetX / largeImage.width, y = event.offsetY / largeImage.height;
  if (zoom.classList.toggle('large')) {
    zoom.scrollTo(x * largeImage.width - zoom.clientWidth / 2, y * largeImage.height - zoom.clientHeight / 2);
  }
};

function allowSwipe(container, onSwipe) {
  let start;
  container.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  container.addEventListener('touchend', event => {
    if (!start) return;
    const dx = start.clientX - event.changedTouches[0].clientX;
    const dy = start.clientY - event.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) onSwipe(Math.sign(dx));
    start = null;
  });
}
allowSwipe($('.photos'), dir => showPhoto(selected + dir));
allowSwipe(zoom, dir => {
  if (!zoom.classList.contains('large')) showPhoto(selected + dir);
});
