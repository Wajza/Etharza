// Before & After: the slide picker (a wheel of names) and the drag-to-compare
// slider. Slides come from content/sections/before-after.json.

// ==================== SLIDE PICKER WHEEL ====================
// The tab names sit in one row that slides under a fixed red box in the
// middle; the name that stops in the box is the selected slide. The wheel
// is up to 5 names wide (3 on phones); when some names are out of view,
// arrows show that there are more.
// Move it by dragging, the mouse wheel, a swipe, the arrows, or by clicking
// a name.
let activeBdIndex = 0;
const bdWheel = { slot: 150, settleTimer: 0, dragging: false, dragged: false };

const bdSlides = () => siteContent.site.beforeAfter || [];

function bdTabsRow() { return document.getElementById('bdTabs'); }
function bdTabButtons() { return [...(bdTabsRow()?.querySelectorAll('[data-bd-index]') || [])]; }

// How far a name's centre is from the red box, in pixels.
function bdDistanceFromMiddle(btn) {
  const box = bdTabsRow().getBoundingClientRect();
  const r = btn.getBoundingClientRect();
  return Math.abs(r.left + r.width / 2 - (box.left + box.width / 2));
}

// The wheel opens on the middle slide, so names show on both sides.
function bdStartInMiddle() {
  activeBdIndex = Math.max(0, Math.floor((bdSlides().length - 1) / 2));
}

// Index of the name closest to the red box.
function bdNearestIndex() {
  let best = 0, bestDist = Infinity;
  bdTabButtons().forEach((b) => {
    const d = bdDistanceFromMiddle(b);
    if (d < bestDist) { bestDist = d; best = Number(b.dataset.bdIndex); }
  });
  return best;
}

// Slide the row so name `idx` sits in the red box.
function bdCenterOn(idx, smooth) {
  const row = bdTabsRow();
  const btn = row?.querySelector(`[data-bd-index="${idx}"]`);
  if (!btn) return;
  const box = row.getBoundingClientRect(), r = btn.getBoundingClientRect();
  const delta = (r.left + r.width / 2) - (box.left + box.width / 2);
  row.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' });
}

// Names fade the further they are from the red box.
function bdUpdateFades() {
  bdTabButtons().forEach((b) => {
    const dist = bdDistanceFromMiddle(b) / bdWheel.slot;
    b.style.opacity = String(Math.max(0.35, 1 - dist * 0.3));
  });
}

function bdUpdateArrows() {
  const n = bdSlides().length;
  const prev = document.getElementById('bdPrev');
  const next = document.getElementById('bdNext');
  if (prev) { prev.disabled = activeBdIndex <= 0; prev.setAttribute('aria-label', t('bdPrevTitle')); }
  if (next) { next.disabled = activeBdIndex >= n - 1; next.setAttribute('aria-label', t('bdNextTitle')); }
}

function bdMarkActive() {
  bdTabButtons().forEach((b) => {
    const on = Number(b.dataset.bdIndex) === activeBdIndex;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  bdUpdateArrows();
}

// Size the wheel. The selected name sits in the middle, so the wheel needs
// room for the other names on both sides: 2 names → 3 slots, 3 or more → 5
// (phones: 3). When some names can be out of view, arrows show.
function bdLayout() {
  const strip = document.getElementById('bdStrip');
  if (!strip) return;
  const n = bdSlides().length;
  const phone = window.matchMedia('(max-width: 639px)').matches;
  const maxVisible = phone ? 3 : 5;
  const visible = Math.max(1, Math.min(2 * n - 1, maxVisible));
  const more = n > (visible + 1) / 2;
  const room = (strip.parentElement?.clientWidth || window.innerWidth) - (more ? 80 : 0) - 2;
  bdWheel.slot = Math.max(84, Math.min(150, Math.floor(room / visible)));
  strip.style.setProperty('--slot', `${bdWheel.slot}px`);
  strip.style.setProperty('--visible', String(visible));
  strip.classList.toggle('has-more', more);
}

function renderBreakdownTabs() {
  const strip = document.getElementById('bdStrip');
  const row = bdTabsRow();
  if (!strip || !row) return;
  const items = bdSlides();
  strip.classList.toggle('hidden', items.length < 2);
  if (activeBdIndex >= items.length) activeBdIndex = 0;
  bdLayout();
  const spacer = '<span class="bd-spacer" aria-hidden="true"></span>';
  row.innerHTML = spacer + items.map((item, idx) => {
    const label = localized(item, 'tab') || `#${idx + 1}`;
    return `<button type="button" data-bd-index="${idx}" class="bd-tab" title="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
  }).join('') + spacer;
  bdMarkActive();
  bdCenterOn(activeBdIndex, false);
  bdUpdateFades();
}

// Pick the slide whose name stopped in the red box.
function bdSettle() {
  if (bdWheel.dragging) return;
  const idx = bdNearestIndex();
  if (idx !== activeBdIndex) {
    activeBdIndex = idx;
    bdMarkActive();
    renderBreakdown();
  }
}

function initBreakdownStrip() {
  const row = bdTabsRow();
  if (!row) return;
  const rtl = () => document.documentElement.dir === 'rtl';
  const go = (idx) => bdCenterOn(Math.max(0, Math.min(bdSlides().length - 1, idx)), true);

  row.addEventListener('scroll', () => {
    bdUpdateFades();
    clearTimeout(bdWheel.settleTimer);
    bdWheel.settleTimer = setTimeout(bdSettle, 140);
  }, { passive: true });

  document.getElementById('bdPrev')?.addEventListener('click', () => go(activeBdIndex - 1));
  document.getElementById('bdNext')?.addEventListener('click', () => go(activeBdIndex + 1));

  // Mouse wheel: one name per notch (a trackpad's stream of small steps is spaced out).
  let wheelLock = 0;
  row.addEventListener('wheel', (e) => {
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const d = sideways ? e.deltaX : e.deltaY;
    if (!d) return;
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLock) return;
    wheelLock = now + 220;
    // Down / right moves to the next name; a sideways swipe follows the page direction.
    const step = (sideways && rtl() ? -d : d) > 0 ? 1 : -1;
    go(bdNearestIndex() + step);
  }, { passive: false });

  // Drag with the mouse (touch screens swipe natively and snap by themselves).
  let downX = null, startLeft = 0;
  row.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    downX = e.clientX; startLeft = row.scrollLeft; bdWheel.dragged = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (downX === null) return;
    const dx = e.clientX - downX;
    if (!bdWheel.dragged && Math.abs(dx) < 5) return;
    bdWheel.dragged = true;
    bdWheel.dragging = true;
    row.classList.add('is-dragging');
    row.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (downX === null) return;
    downX = null;
    if (!bdWheel.dragging) return;
    bdWheel.dragging = false;
    row.classList.remove('is-dragging');
    go(bdNearestIndex()); // land on the closest name
    setTimeout(() => { bdWheel.dragged = false; }, 0);
  });

  // Clicking a name slides it into the red box.
  row.addEventListener('click', (e) => {
    if (bdWheel.dragged) return;
    const btn = e.target.closest('[data-bd-index]');
    if (btn) go(Number(btn.dataset.bdIndex));
  });

  window.addEventListener('resize', () => {
    if (!document.getElementById('bdStrip')?.classList.contains('hidden')) renderBreakdownTabs();
  });
}

// ==================== COMPARE SLIDER ====================
// One side of the slider: the image, or its label on a placeholder when the
// slide has no image for that side.
function bdLayerHtml(src, label, alt, placeholderClass, icon) {
  if (src) return `<img src="${escapeHtml(src)}" class="w-full h-full object-cover" alt="${alt}" />`;
  return `<div class="w-full h-full flex flex-col items-center justify-center ${placeholderClass} text-sm p-6 text-center">
      ${icon}
      <div class="font-bold text-white">${escapeHtml(label)}</div>
    </div>`;
}

function renderBreakdown() {
  const items = bdSlides();
  document.getElementById('breakdown')?.classList.toggle('hidden', items.length === 0);
  const item = items[activeBdIndex];
  if (!item) return;

  const beforeLabel = item.beforeLabel || 'BEFORE';
  const afterLabel = item.afterLabel || 'AFTER';
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  setText('bdBeforeBadge', beforeLabel);
  setText('bdAfterBadge', afterLabel);
  setText('bdCaption', localized(item, 'caption'));

  const beforeLayer = document.getElementById('bdBeforeLayer');
  const afterLayer = document.getElementById('bdAfterLayer');
  if (!beforeLayer || !afterLayer) return;
  beforeLayer.innerHTML = bdLayerHtml(assetUrl(item.beforeImage), beforeLabel, 'Before',
    'bg-[#2A2A2A] text-zinc-400', SVG_ICONS.gridPlaceholder);
  afterLayer.innerHTML = bdLayerHtml(assetUrl(item.afterImage), afterLabel, 'After',
    'bg-gradient-to-br from-[#3A1414] to-[#1A1A1A] text-zinc-300', SVG_ICONS.sparkPlaceholder);
}

function initCompareSlider() {
  const container = document.getElementById('compareContainer');
  const beforeLayer = document.getElementById('bdBeforeLayer');
  const divider = document.getElementById('compareDivider');
  if (!container || !beforeLayer || !divider) return;

  let dragging = false;
  const updatePos = (clientX) => {
    const rect = container.getBoundingClientRect();
    const pct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
    beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
  };

  container.addEventListener('mousedown', (e) => { dragging = true; updatePos(e.clientX); });
  window.addEventListener('mousemove', (e) => { if (dragging) updatePos(e.clientX); });
  window.addEventListener('mouseup', () => { dragging = false; });

  container.addEventListener('touchstart', (e) => { dragging = true; updatePos(e.touches[0].clientX); }, { passive: true });
  container.addEventListener('touchmove', (e) => { if (dragging) updatePos(e.touches[0].clientX); }, { passive: true });
  container.addEventListener('touchend', () => { dragging = false; });
}
