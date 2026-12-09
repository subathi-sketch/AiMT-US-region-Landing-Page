const brand = document.querySelector('.site-header .header-brand');
const logo = brand?.querySelector('.header-logo');
const hasBackdropFilter = CSS.supports('backdrop-filter', 'blur(1px)') ||
  CSS.supports('-webkit-backdrop-filter', 'blur(1px)');

let offerSection = document.querySelector('[data-section="subscription"]');
if (brand && offerSection) {
  const root = document.documentElement;
  let frame = 0;

  function updateVisibility() {
    frame = 0;
    if (!offerSection?.isConnected) offerSection = document.querySelector('[data-section="subscription"]');
    const top = offerSection?.getBoundingClientRect().top ?? Infinity;
    root.toggleAttribute('data-aimt-logo-scrolled-away', top <= 0);
  }

  function scheduleVisibility() {
    if (!frame) frame = requestAnimationFrame(updateVisibility);
  }

  addEventListener('scroll', ({ target }) => {
    if (target === document || target instanceof Element && target.matches('[data-scroller]')) {
      scheduleVisibility();
    }
  }, { capture: true, passive: true });
  addEventListener('resize', scheduleVisibility, { passive: true });
  addEventListener('pageshow', scheduleVisibility);
  addEventListener('sybiosme:intro-end', scheduleVisibility);
  updateVisibility();
}

function luminance(color) {
  let channels;
  if (/^#[\da-f]{3}([\da-f]{3})?$/i.test(color)) {
    const hex = color.slice(1);
    channels = (hex.length === 3 ? [...hex].map((digit) => digit + digit) : hex.match(/../g))
      .map((value) => parseInt(value, 16));
  } else if (color.startsWith('rgb')) {
    const values = color.slice(color.indexOf('(') + 1, -1).split(/[\s,/]+/).map(Number);
    if (values.length > 3 && values[3] < 0.85) return null;
    channels = values.slice(0, 3);
  } else {
    return null;
  }

  const [red, green, blue] = channels.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function backgroundAt(x, y, styles) {
  const styleFor = (element) => {
    if (!styles.has(element)) styles.set(element, getComputedStyle(element));
    return styles.get(element);
  };
  let surface;
  for (const element of document.elementsFromPoint(x, y)) {
    if (element.closest('.site-header')) continue;
    surface ??= element.closest('[data-surface]');
    const background = luminance(styleFor(element).backgroundColor);
    if (background !== null) return background;

    // A canvas may paint the surface without an opaque CSS background.
    if (element === surface) break;
  }
  return surface ? luminance(styleFor(surface).getPropertyValue('--color-canvas').trim()) : null;
}

if (logo && !hasBackdropFilter) {
  let pending = false;
  function update() {
    pending = false;
    const bounds = logo.getBoundingClientRect();
    if (!bounds.width || bounds.bottom <= 0) return;

    const styles = new Map();
    const y = bounds.top + bounds.height * 0.73;
    const samples = [0.25, 0.5, 0.75]
      .map((fraction) => backgroundAt(bounds.left + bounds.width * fraction, y, styles))
      .filter((value) => value !== null)
      .sort((left, right) => left - right);
    const middle = samples[Math.floor(samples.length / 2)] ?? 1;
    const tone = middle < 0.18 ? 'light' : 'dark';
    if (brand.dataset.aimtLogoTone !== tone) brand.dataset.aimtLogoTone = tone;
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  addEventListener('scroll', schedule, { capture: true, passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('pageshow', schedule);
  addEventListener('sybiosme:intro-end', schedule);
  update();
}
