const previews = {
  'starter-graphique': `
    <span class="feature-message feature-message-question"><i></i><i></i></span>
    <span class="feature-message feature-message-reply">
      <span class="feature-typing"><i></i><i></i><i></i></span>
      <span class="feature-answer"><i></i><i></i></span>
    </span>
    <span class="feature-contact"><span class="feature-profile"></span><span class="feature-check"></span></span>
  `,
  'visibilite-locale': `
    <span class="feature-map"></span>
    <span class="feature-map-pulse"></span>
    <span class="feature-pin"></span>
    <span class="feature-listing"><span class="feature-profile"></span><span class="feature-bars"><i></i><i></i></span><span class="feature-check"></span></span>
  `,
  multilingue: `
    <span class="feature-lead"><span class="feature-profile"></span><span class="feature-bars"><i></i><i></i></span><span class="feature-check"></span></span>
    <span class="feature-connector"></span>
    <span class="feature-review">${'<i></i>'.repeat(5)}</span>
  `,
};

export function mountFeaturePreview(tile, feature) {
  if (!Object.hasOwn(previews, feature)) return null;

  const markup = previews[feature];
  const preview = document.createElement('div');
  preview.className = 'aimt-feature-preview';
  preview.innerHTML = markup;
  tile.append(preview);
  tile.setAttribute('data-aimt-feature', feature);

  return {
    destroy() {
      tile.removeAttribute('data-aimt-feature');
      preview.remove();
    },
  };
}
