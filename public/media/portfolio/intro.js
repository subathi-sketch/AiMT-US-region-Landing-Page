const unit = (value) => Math.max(0, Math.min(1, value));

function distanceFromHeading(heading, canvas, points) {
  const viewport = canvas.getBoundingClientRect();
  const horizontal = points.map(([x]) => viewport.left + x * viewport.width / 100);
  const vertical = points.map(([, y]) => viewport.top + y * viewport.height / 100);
  const left = Math.min(...horizontal);
  const right = Math.max(...horizontal);
  const top = Math.min(...vertical);
  const bottom = Math.max(...vertical);
  const range = document.createRange();

  return Math.min(...Array.from(heading.children, (line) => {
    range.selectNodeContents(line);
    const text = range.getBoundingClientRect();
    return Math.max(text.left - right, left - text.right, text.top - bottom, top - text.bottom);
  }));
}

export function updatePortfolioIntro(section, travel, progress, imageCount, canvas, finalCardPoints) {
  // Wait until the cards have cleared the preceding dark transition.
  const lift = Number(section.style.getPropertyValue('--gallery-lift'));
  const start = Math.max(1, lift + 0.25);
  const enter = unit((travel - start) / 0.25);

  // The final slide can enter from the side while the heading is still clear.
  let leave = progress >= imageCount ? 0 : 1;
  if (leave && finalCardPoints) {
    const heading = section.querySelector('[data-portfolio-intro]');
    const gap = distanceFromHeading(heading, canvas, finalCardPoints);
    leave = unit((gap - 12) / 28);
  }
  const opacity = (enter * leave).toFixed(3);
  if (section.style.getPropertyValue('--portfolio-intro-opacity') !== opacity) {
    section.style.setProperty('--portfolio-intro-opacity', opacity);
  }
}
