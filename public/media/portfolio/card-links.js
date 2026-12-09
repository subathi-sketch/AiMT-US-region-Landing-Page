import { portfolioProjects } from './projects.js';

const perimeter = [
  ...Array.from({ length: 9 }, (_, index) => [index / 8, 0]),
  ...Array.from({ length: 9 }, (_, index) => [1 - index / 8, 1]),
];

function projectCard(frame, card, { width, height }) {
  const { cards, viewProjection } = frame;
  const index = card * 36;
  const bend = Math.max(cards[index + 34], 0.001);
  const radius = width / 2 / bend;
  return perimeter.map(([u, v]) => {
    const angle = (2 * u - 1) * bend;
    const x = Math.sin(angle) * radius;
    const y = (v - 0.5) * height;
    const z = (Math.cos(angle) - 1) * radius;
    const world = [0, 1, 2].map((row) =>
      cards[index + row] * x + cards[index + 4 + row] * y +
      cards[index + 8 + row] * z + cards[index + 12 + row],
    );
    const clip = [0, 1, 3].map((row) =>
      viewProjection[row] * world[0] + viewProjection[row + 4] * world[1] +
      viewProjection[row + 8] * world[2] + viewProjection[row + 12],
    );
    const [horizontal, vertical, depth] = clip;
    return depth > 0 ? [50 + 50 * horizontal / depth, 50 - 50 * vertical / depth] : null;
  });
}

function visiblePolygon(points) {
  if (points.some((point) => point === null)) return false;
  const signedArea = points.reduce((area, point, index) => {
    const next = points[(index + 1) % points.length];
    return area + point[0] * next[1] - point[1] * next[0];
  }, 0);
  return signedArea < -1 &&
    points.some(([x]) => x > 0) && points.some(([x]) => x < 100) &&
    points.some(([, y]) => y > 0) && points.some(([, y]) => y < 100);
}

export function createCardLinks(canvas) {
  const overlay = document.createElement('div');
  overlay.className = 'portfolio-card-links';
  const locale = document.documentElement.lang.startsWith('fr') ? 'fr' : 'en';
  const links = [...portfolioProjects, null].map((project) => {
    const element = document.createElement(project?.href ? 'a' : 'span');
    if (project?.href) {
      element.href = project.href;
      element.target = '_blank';
      element.rel = 'noopener';
      element.setAttribute('aria-label', project[locale]);
    }
    element.hidden = true;
    overlay.appendChild(element);
    return element;
  });
  canvas.after(overlay);

  return {
    update(frame, size) {
      const active = new Set();
      let finalCardPoints;
      for (let layer = 0; layer < frame.visible; layer++) {
        const card = frame.order[layer];
        const link = links[card];
        if (!link || frame.cards[card * 36 + 32] < 0.02) continue;
        const points = projectCard(frame, card, size);
        if (!visiblePolygon(points)) continue;
        if (link === links.at(-1)) finalCardPoints = points;
        link.style.clipPath = `polygon(${points.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
        link.style.zIndex = String(layer);
        active.add(link);
      }
      links.forEach((link) => { link.hidden = !active.has(link); });
      return finalCardPoints;
    },
    destroy() {
      overlay.remove();
    },
  };
}
