const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.site-nav');
const compactHeader = matchMedia('(max-width: 760px)');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.firstChild.textContent = open ? 'Close ' : 'Menu ';
}

document.querySelector('.site-header').classList.add('has-menu');
menuButton.hidden = false;
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') === 'false'));
menu.addEventListener('click', event => {
  if (compactHeader.matches && event.target.closest('a')) {
    setMenu(false);
    document.querySelector(event.target.hash)?.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menuButton.focus();
});
compactHeader.addEventListener('change', () => setMenu(false));

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const portrait = document.querySelector('[data-portrait]');
const photograph = portrait.querySelector('img');
const canvas = portrait.querySelector('canvas');
let revealFrame = 0;

function stopReveal() {
  cancelAnimationFrame(revealFrame);
  canvas.hidden = true;
}

function revealPortrait() {
  if (reducedMotion.matches || document.visibilityState === 'hidden') return;
  const context = canvas.getContext('2d');
  const { width, height } = portrait.getBoundingClientRect();
  if (!context || !width || !height || !photograph.naturalWidth) return;

  const scale = Math.min(devicePixelRatio || 1, 1.6);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  const cover = Math.max(width / photograph.naturalWidth, height / photograph.naturalHeight);
  const photoWidth = photograph.naturalWidth * cover;
  const photoHeight = photograph.naturalHeight * cover;

  function draw(elapsed) {
    const progress = Math.min(elapsed / 1650, 1);
    const eased = progress * progress * (3 - 2 * progress);
    const edge = width * (-.50 + 2.03 * eased);

    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = 'source-over';
    context.drawImage(photograph, (width - photoWidth) / 2, (height - photoHeight) * .42, photoWidth, photoHeight);

    // Lift the monochrome layer along a soft, curved edge, leaving the original image underneath.
    context.globalCompositeOperation = 'destination-out';
    context.shadowColor = '#000';
    context.shadowBlur = 31 * scale;
    context.beginPath();
    context.moveTo(-width, -height);
    context.lineTo(edge - width * .27, -height * .06);
    context.bezierCurveTo(edge + width * .36, height * .19, edge - width * .49, height * .63, edge + width * .21, height * 1.06);
    context.lineTo(-width, height * 2);
    context.closePath();
    context.fill();
    context.shadowBlur = 0;
  }

  draw(0);
  canvas.hidden = false;
  let start;
  function step(now) {
    start ??= now;
    draw(now - start);
    if (now - start < 1650) revealFrame = requestAnimationFrame(step);
    else stopReveal();
  }
  revealFrame = requestAnimationFrame(step);
}

if (!reducedMotion.matches) photograph.decode().then(revealPortrait).catch(() => {});
reducedMotion.addEventListener('change', stopReveal);
window.addEventListener('resize', stopReveal);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') stopReveal();
});

const browGuidance = document.querySelector('#brow-guidance');
document.querySelector('.brow-picker').addEventListener('change', event => {
  if (!event.target.matches('input[name="brow"]')) return;
  browGuidance.textContent = 'Your choice: ' + event.target.value + '. In Timely, open Lashes and Brows to find it.';
});
