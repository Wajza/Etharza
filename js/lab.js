// 3D Lab: one embedded 3D model at a time, with previous / next arrows on the
// viewer's sides. Models come from content/sections/lab.json → models
// (7. 3D Lab in Pages CMS); the arrows loop from the last model to the first.

const LAB_SHOP_LINK = 'https://www.fab.com/sellers/Etharza';
let activeLabIndex = 0;

// The model's ID from its page link (the 32-character code at the end), or
// the ID itself. Only letters and digits, so it is safe in a URL.
function labModelId(model) {
  const text = String(model?.model || '');
  const fromLink = text.match(/([0-9a-f]{32})/i);
  return fromLink ? fromLink[1] : text.replace(/[^a-zA-Z0-9]/g, '');
}

const labModels = () => siteContent.labModels.filter((m) => labModelId(m));

function renderLab() {
  const models = labModels();
  document.getElementById('lab3d')?.classList.toggle('hidden', models.length === 0);
  if (!models.length) return;
  if (activeLabIndex >= models.length) activeLabIndex = 0;
  const model = models[activeLabIndex];

  // Load the viewer only when the model changed (not on a language switch).
  const iframe = document.getElementById('sketchfabLabIframe');
  const src = `https://sketchfab.com/models/${labModelId(model)}/embed?autospin=0.2&ui_theme=dark&dnt=1`;
  const title = localized(model, 'title');
  if (iframe) {
    if (iframe.src !== src) iframe.src = src;
    iframe.title = title || '3D model';
  }
  const titleEl = document.getElementById('sfLabTitle');
  if (titleEl) titleEl.textContent = title;
  const counter = document.getElementById('labCounter');
  if (counter) counter.textContent = models.length > 1 ? `${activeLabIndex + 1} / ${models.length}` : '';
  const link = document.getElementById('sfLabExternalLink');
  if (link) link.href = /^https?:\/\//i.test(model.link || '') ? model.link : LAB_SHOP_LINK;

  // One model: nothing to move to.
  ['labPrev', 'labNext'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.hidden = models.length < 2;
    btn.setAttribute('aria-label', btn.title);
  });
}

function initLab() {
  const step = (delta) => {
    const n = labModels().length;
    if (n < 2) return;
    activeLabIndex = (activeLabIndex + delta + n) % n;
    renderLab();
  };
  document.getElementById('labPrev')?.addEventListener('click', () => step(-1));
  document.getElementById('labNext')?.addEventListener('click', () => step(1));
}
