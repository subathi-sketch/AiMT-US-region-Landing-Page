export function mountOfferRecap(recap) {
  const observer = new ResizeObserver(([entry]) => {
    const height = entry.borderBoxSize?.[0]?.blockSize ?? recap.offsetHeight;
    if (height > 0) recap.style.setProperty('--aimt-recap-height', `${Math.ceil(height)}px`);
  });
  observer.observe(recap);
  return { destroy: () => observer.disconnect() };
}
