// 3D Lab: the model buttons and the embedded 3D viewer. Models come from
// content/sections/lab.json → models (7. 3D Lab in Pages CMS).

const LAB_SHOP_LINK = 'https://www.fab.com/sellers/Etharza';
const LAB_ICONS = {
  cube: '<svg class="w-4 h-4 sf-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/></svg>',
  mushroom: '<svg class="w-4 h-4 sf-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3C7 3 3 6.8 3 11h18c0-4.2-4-8-9-8z"/><path d="M9 11v7a3 3 0 0 0 6 0v-7"/></svg>',
  compass: '<svg class="w-4 h-4 sf-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  character: '<svg class="w-4 h-4 sf-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>'
};

let activeLabIndex = 0;

// The model's ID from its page link (the 32-character code at the end), or
// the ID itself. Only letters and digits, so it is safe in a URL.
function labModelId(model) {
  const text = String(model?.model || '');
  const fromLink = text.match(/([0-9a-f]{32})/i);
  return fromLink ? fromLink[1] : text.replace(/[^a-zA-Z0-9]/g, '');
}

const labModels = () => siteContent.labModels.filter((m) => labModelId(m));

// The title and link under the viewer, and the viewer itself when the model changed.
function showLabModel() {
  const model = labModels()[activeLabIndex];
  if (!model) return;
  const iframe = document.getElementById('sketchfabLabIframe');
  const src = `https://sketchfab.com/models/${labModelId(model)}/embed?autospin=0.2&ui_theme=dark&dnt=1`;
  if (iframe && iframe.src !== src) iframe.src = src;
  const title = localized(model, 'title') || localized(model, 'name');
  if (iframe) iframe.title = title;
  const titleEl = document.getElementById('sfLabTitle');
  if (titleEl) titleEl.textContent = title;
  const link = document.getElementById('sfLabExternalLink');
  if (link) link.href = /^https?:\/\//i.test(model.link || '') ? model.link : LAB_SHOP_LINK;
}

function renderLab() {
  const models = labModels();
  document.getElementById('lab3d')?.classList.toggle('hidden', models.length === 0);
  if (activeLabIndex >= models.length) activeLabIndex = 0;
  const bar = document.getElementById('labModelButtons');
  if (bar) {
    bar.innerHTML = models.map((m, i) => {
      const active = i === activeLabIndex;
      const look = active
        ? 'bg-crimson text-white shadow-lg'
        : 'bg-white/5 hover:bg-white/10 border border-white/15 hover:border-crimson/50 text-zinc-200';
      const icon = (LAB_ICONS[m.icon] || LAB_ICONS.cube).replace('sf-btn-icon', `sf-btn-icon${active ? '' : ' icon-red'}`);
      return `<button type="button" data-lab-index="${i}" aria-pressed="${active}" class="sf-model-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl ${look} text-xs sm:text-sm font-bold cursor-pointer transition-all">
          ${icon}<span>${escapeHtml(localized(m, 'name'))}</span>
        </button>`;
    }).join('');
  }
  showLabModel();
}

function initLab() {
  document.getElementById('labModelButtons')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lab-index]');
    if (!btn) return;
    activeLabIndex = Number(btn.dataset.labIndex);
    renderLab();
  });
}
