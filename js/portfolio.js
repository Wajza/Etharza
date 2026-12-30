// Portfolio: the filter buttons, the project cards, the full-screen project
// window, and the 3D Lab model switcher. Projects and filters come from
// content/sections/portfolio.json and portfolio-filters.json.

let activeFilter = 'all';
const sketchfabThumbs = {}; // project key -> Sketchfab thumbnail, used when a project has no image

// Only letters and digits, so the ID is safe to put in a URL.
const sketchfabModelId = (p) => String(p.sketchfabId || '').replace(/[^a-zA-Z0-9]/g, '');
const projectImage = (p) => assetUrl(p.image) || sketchfabThumbs[p.key] || '';

// A category's button text in the current language (falls back to its ID).
function categoryLabel(id) {
  const filter = (siteContent.filters || []).find((f) => f.id === id);
  return (filter && localized(filter, 'label')) || String(id || '');
}

const projectBadge = (p) => (sketchfabModelId(p) ? '3D 360°' : (p.videoUrl ? 'VIDEO' : categoryLabel(p.category).toUpperCase()));

// ==================== FILTERS ====================
// "All" plus one button per item in 4. Portfolio filters.
function renderFilters() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  const ids = (siteContent.filters || []).map((f) => f.id);
  if (activeFilter !== 'all' && !ids.includes(activeFilter)) activeFilter = 'all';
  const button = (id, label) => {
    const active = id === activeFilter;
    const look = active
      ? 'active bg-crimson text-white font-bold'
      : 'bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 font-semibold';
    return `<button type="button" data-filter="${escapeHtml(id)}" class="filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm cursor-pointer transition-all ${look}">${escapeHtml(label)}</button>`;
  };
  bar.innerHTML = button('all', t('fAll')) + ids.map((id) => button(id, categoryLabel(id))).join('');
}

// ==================== PROJECT CARDS ====================
function projectCardHtml(p) {
  const key = escapeHtml(p.key);
  const title = escapeHtml(localized(p, 'title'));
  const imgSrc = projectImage(p);
  const tools = Array.isArray(p.tools) ? p.tools : [];
  const cover = imgSrc
    ? `<img src="${escapeHtml(imgSrc)}" alt="${title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />`
    : `<div class="project-cover-empty w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
         <div class="text-white font-black text-lg leading-snug">${title}</div>
       </div>`;

  return `
    <article data-project-id="${key}" class="project-card group relative glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-skybrand/60 transition-all duration-300 flex flex-col">
      <div class="relative aspect-[16/11] bg-[#141418] overflow-hidden cursor-pointer" data-open-project="${key}">
        ${cover}
        <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 border border-white/15 text-[10px] font-display font-bold text-white">${escapeHtml(projectBadge(p))}</span>
      </div>

      <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-bold text-white group-hover:text-skybrand transition-colors cursor-pointer" data-open-project="${key}">${title}</h3>
          <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2">${escapeHtml(localized(p, 'description'))}</p>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-white/10">
          <div class="flex flex-wrap gap-1.5">
            ${tools.slice(0, 3).map((tool) => `<span class="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-zinc-300">${escapeHtml(tool)}</span>`).join('')}
          </div>
          <button data-open-project="${key}" class="text-xs font-bold text-crimson hover:text-skybrand transition-colors cursor-pointer shrink-0">
            ${escapeHtml(t(sketchfabModelId(p) ? 'rotate3d' : 'viewFull'))}
          </button>
        </div>
      </div>
    </article>`;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const visible = siteContent.projects.filter((p) => activeFilter === 'all' || p.category === activeFilter);
  grid.innerHTML = visible.length
    ? visible.map(projectCardHtml).join('')
    : `<p class="col-span-full py-16 text-center text-sm text-zinc-400">${escapeHtml(t('noProjects'))}</p>`;
}

// ==================== PROJECT WINDOW ====================
// YouTube, Vimeo or a video file; '' for anything else.
function buildVideoEmbedHtml(url) {
  if (!url) return '';
  const yt = url.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) return `<iframe class="w-full aspect-video" src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `<iframe class="w-full aspect-video" src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen></iframe>`;
  if (/\.(mp4|webm)(\?|$)/i.test(url)) {
    return `<video class="w-full aspect-video bg-black" controls src="${escapeHtml(assetUrl(url))}"></video>`;
  }
  return '';
}

// The 3D model first, then the video, then the image.
function projectMediaHtml(p) {
  const modelId = sketchfabModelId(p);
  if (modelId) {
    return `<iframe class="w-full h-[60vh] sm:h-[68vh] border-0" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen src="https://sketchfab.com/models/${modelId}/embed?autospin=0.25&ui_theme=dark&dnt=1"></iframe>`;
  }
  const video = buildVideoEmbedHtml(p.videoUrl);
  if (video) return video;
  const imgSrc = projectImage(p);
  if (imgSrc) {
    return `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(localized(p, 'title'))}" class="w-full max-h-[72vh] object-contain mx-auto" />`;
  }
  return `<div class="p-14 text-center text-sm text-zinc-400">${escapeHtml(t('noMedia'))}</div>`;
}

function openProjectModal(key) {
  const p = siteContent.projects.find((x) => x.key === key);
  if (!p) return;
  const tools = Array.isArray(p.tools) ? p.tools : [];

  document.getElementById('pmCategory').textContent = categoryLabel(p.category).toUpperCase();
  document.getElementById('pmTitle').textContent = localized(p, 'title');
  document.getElementById('pmDesc').textContent = localized(p, 'description');
  const link = document.getElementById('pmExternalLink');
  link.href = p.link || '#';
  link.classList.toggle('hidden', !p.link);
  document.getElementById('pmTools').innerHTML = tools.map((tool) => `<span class="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-zinc-200">${escapeHtml(tool)}</span>`).join('');
  document.getElementById('pmMedia').innerHTML = projectMediaHtml(p);
  document.getElementById('projectModal').classList.remove('hidden');
}

function closeProjectModal() {
  document.getElementById('projectModal')?.classList.add('hidden');
  const mediaBox = document.getElementById('pmMedia');
  if (mediaBox) mediaBox.innerHTML = ''; // stop any playing video or 3D embed
}

// ==================== SKETCHFAB THUMBNAILS ====================
// Projects with a 3D model but no image use the model's own thumbnail.
async function fetchSketchfabThumbs() {
  for (const p of siteContent.projects) {
    const id = sketchfabModelId(p);
    if (!id || p.image || sketchfabThumbs[p.key]) continue;
    try {
      const res = await fetch(`https://sketchfab.com/oembed?url=https://sketchfab.com/models/${id}`);
      if (!res.ok) continue;
      const data = await res.json();
      if (data.thumbnail_url) {
        sketchfabThumbs[p.key] = data.thumbnail_url;
        renderProjects();
      }
    } catch (e) {
      // No thumbnail: the card keeps its title placeholder.
    }
  }
}

// ==================== 3D LAB ====================
// The model buttons swap the embedded model and its title.
function initLabSwitcher() {
  const buttons = document.querySelectorAll('.sf-model-btn');
  buttons.forEach((btn) => btn.addEventListener('click', () => {
    document.getElementById('sketchfabLabIframe').src = `https://sketchfab.com/models/${btn.dataset.sfId}/embed?autospin=0.2&ui_theme=dark&dnt=1`;
    document.getElementById('sfLabTitle').textContent = btn.dataset.sfTitle;
    buttons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('bg-crimson', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('bg-white/5', !active);
      b.classList.toggle('text-zinc-200', !active);
      b.querySelector('.sf-btn-icon')?.classList.toggle('icon-red', !active);
    });
  }));
}

// The filter buttons and cards are re-rendered, so listen on their containers.
function initPortfolioEvents() {
  document.getElementById('filterBar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderProjects();
  });

  document.getElementById('projectsGrid')?.addEventListener('click', (e) => {
    const target = e.target.closest('[data-open-project]');
    if (target) openProjectModal(target.dataset.openProject);
  });
  document.getElementById('closeProjectModalBtn')?.addEventListener('click', closeProjectModal);
  document.getElementById('projectModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') closeProjectModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  initLabSwitcher();
}
