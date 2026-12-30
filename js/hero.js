// Hero text: the outlined name with its moving sky-blue stroke, the numbers
// under it, and the "available" badge in the header.

// ==================== HERO NAME ====================
// The name is SVG text so it can have a thin outer stroke; a light sweeps
// along the stroke on a loop. The SVG's viewBox is fitted to the text.
let heroNameBounds = { x: 0, y: 0, w: 600, h: 96 };
let heroNameMeasureRaf = null;
let heroNameStrokeRaf = null;
let heroNameVisible = true;

function startHeroNameStrokeLoop() {
  if (heroNameStrokeRaf) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const grad = document.getElementById('heroMovingStrokeGrad');
  const stops = [0, 1, 2, 3, 4, 5, 6].map((i) => document.getElementById(`hms${i}`));
  if (!grad || !stops[0]) return;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const CYCLE_MS = 3400;
  // Where stops 1-5 sit around the light's centre, as a share of the word width.
  const STOP_OFFSETS = [-0.22, -0.08, 0, 0.08, 0.22];

  function tick(now) {
    heroNameStrokeRaf = requestAnimationFrame(tick);
    if (document.hidden || !heroNameVisible) return;

    const progress = (now % CYCLE_MS) / CYCLE_MS;
    const center = -0.22 + progress * 1.44; // sweeps across the whole word

    // The light runs in the reading direction.
    const { x, y, w, h } = heroNameBounds;
    const rtl = currentLang === 'ar';
    grad.setAttribute('x1', (rtl ? x + w : x).toFixed(1));
    grad.setAttribute('y1', y.toFixed(1));
    grad.setAttribute('x2', (rtl ? x : x + w).toFixed(1));
    grad.setAttribute('y2', (y + h * 0.15).toFixed(1));

    STOP_OFFSETS.forEach((offset, i) => {
      stops[i + 1]?.setAttribute('offset', `${(clamp01(center + offset) * 100).toFixed(2)}%`);
    });
  }

  heroNameStrokeRaf = requestAnimationFrame(tick);
}

function syncHeroNameSvg() {
  const svg = document.getElementById('heroNameSvg');
  const firstEl = document.getElementById('heroFirstSpan');
  const lastEl = document.getElementById('heroLastSpan');
  const fillText = document.getElementById('heroNameFillText');
  if (!svg || !firstEl || !lastEl || !fillText) return;

  const firstVal = firstEl.textContent.trim();
  const lastVal = lastEl.textContent.trim();
  const dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  svg.querySelectorAll('text').forEach((textEl) => {
    textEl.setAttribute('direction', dir);
    textEl.setAttribute('text-anchor', 'start');
    const firstSpan = textEl.querySelector('.svg-hero-first');
    const lastSpan = textEl.querySelector('.svg-hero-last');
    if (firstSpan) firstSpan.textContent = firstVal;
    if (lastSpan) lastSpan.textContent = lastVal;
  });
  svg.setAttribute('aria-label', `${firstVal} ${lastVal}`);

  // Fit the viewBox to the text once it has been laid out.
  if (heroNameMeasureRaf) cancelAnimationFrame(heroNameMeasureRaf);
  heroNameMeasureRaf = requestAnimationFrame(() => {
    try {
      const bbox = fillText.getBBox();
      if (bbox.width > 10 && bbox.height > 10) {
        const PAD_X = 12;
        const PAD_Y = 14;
        heroNameBounds = { x: bbox.x - PAD_X, y: bbox.y - PAD_Y, w: bbox.width + PAD_X * 2, h: bbox.height + PAD_Y * 2 };
        const { x, y, w, h } = heroNameBounds;
        svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
        svg.style.maxWidth = `${Math.ceil(w)}px`;
      }
    } catch (e) {
      // getBBox fails while the SVG is hidden; the next sync measures again.
    }
    startHeroNameStrokeLoop();
  });
}

function initHeroName() {
  // Measure again once the custom fonts have loaded.
  document.fonts?.ready.then(syncHeroNameSvg);
  // Stop the stroke animation while the name is off screen.
  const stage = document.getElementById('heroNameStage');
  if (stage && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroNameVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 }).observe(stage);
  }
}

// ==================== HERO NUMBERS ====================
// Built from content/sections/hero.json → stats.

// "+" and "x" are drawn as the same-size icon (the font's x is a small letter);
// any other sign after a number stays text.
const STAT_SIGN_PATHS = {
  '+': 'M5 0.6V9.4M0.6 5H9.4',
  x: 'M1.1 1.1L8.9 8.9M8.9 1.1L1.1 8.9'
};
function statSuffixHtml(suffix) {
  const key = String(suffix ?? '').trim().toLowerCase().replace('×', 'x');
  const path = STAT_SIGN_PATHS[key];
  if (!path) return `<span class="text-crimson">${escapeHtml(suffix)}</span>`;
  return `<svg class="stat-sign" viewBox="0 0 10 10" aria-label="${escapeHtml(suffix)}" role="img"><path d="${path}"/></svg>`;
}

function renderHeroStats() {
  const wrap = document.getElementById('heroStats');
  if (!wrap) return;
  const stats = Array.isArray(siteContent.site.stats) ? siteContent.site.stats : [];
  wrap.classList.toggle('hidden', stats.length === 0);
  wrap.innerHTML = stats.map((s) => `<div>
      <div class="font-display text-2xl sm:text-3xl font-black text-white flex items-center gap-1"><span>${escapeHtml(s.number)}</span>${statSuffixHtml(s.suffix)}</div>
      <div class="text-xs text-zinc-400 mt-0.5">${escapeHtml(localized(s, 'label'))}</div>
    </div>`).join('');
}

// ==================== AVAILABILITY BADGE ====================
// Switch in Pages CMS (2. Hero → Available for work): sky-blue dot and the
// "available" text when on, red dot and the "not available" text when off.
// There is one badge in the desktop header and one in the phone header.
function applyAvailability() {
  const available = siteContent.site.available !== false;
  document.querySelectorAll('[data-avail]').forEach((badge) => {
    const text = badge.querySelector('[data-avail-text]');
    if (text) text.textContent = t(available ? 'heroBadge' : 'heroBadgeBusy');
    const ping = badge.querySelector('[data-avail-ping]');
    if (ping) {
      ping.classList.toggle('bg-skybrand', available);
      ping.classList.toggle('bg-red-500', !available);
      ping.classList.toggle('animate-ping', available); // only pulse while available
      ping.classList.toggle('hidden', !available);
    }
    const core = badge.querySelector('[data-avail-core]');
    if (core) {
      core.classList.toggle('bg-skybrand', available);
      core.classList.toggle('bg-red-600', !available);
    }
  });
}
