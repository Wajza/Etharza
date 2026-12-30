// Starts the site: loads the content, switches the language, and wires up the
// header. Loaded last; the other js/ files hold each section.

// ==================== LANGUAGE ====================
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
  });

  const labels = i18nDict[lang] || {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = labels[el.dataset.i18n];
    if (text === undefined) return;
    el.textContent = text;
    // Letter spacing pulls Arabic letters apart, so Arabic text drops it (see .has-arabic).
    el.classList.toggle('has-arabic', /[؀-ۿ]/.test(text));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const text = labels[el.dataset.i18nTitle];
    if (text !== undefined) el.title = text;
  });

  // Parts built by the scripts.
  updateFrameVisibility();
  syncHeroNameSvg();
  renderHeroStats();
  applyAvailability();
  renderToolsRibbon();
  renderFilters();
  renderProjects();
  renderLab();
  renderBreakdownTabs();
  renderBreakdown();
  updateReelLabels();
  reel.relayout?.();
}

// ==================== HEADER ====================
function initHeader() {
  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => btn.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  }));
  const mobileMenu = document.getElementById('mobileMenu');
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => mobileMenu?.classList.toggle('hidden'));
  document.querySelectorAll('.mobile-nav-link').forEach((a) => a.addEventListener('click', () => {
    mobileMenu?.classList.add('hidden');
  }));
}

// The accreditation logos load from Wikipedia: hide any that fails to load
// instead of showing a broken-image icon.
function hideBrokenLogos() {
  document.querySelectorAll('.accred-img-mono').forEach((img) => {
    const hide = () => { img.hidden = true; };
    if (img.complete && !img.naturalWidth) hide();
    else img.addEventListener('error', hide);
  });
}

// ==================== START ====================
// Runs as soon as the page structure is ready, without waiting for the 3D
// embeds and other slow external content.
async function initSite() {
  try {
    // These do not depend on the content files.
    initBlueCursorSparks();
    initWindGrid();
    initToolsRibbon();
    initBreakdownStrip();
    initHero3D();
    initHero3DControls();
    initCompareSlider();
    initHeader();
    initPortfolioEvents();
    initLab();
    initEmailCopy();
    initHeroName();
    hideBrokenLogos();

    try {
      await loadSiteContent();
    } catch (err) {
      console.error('Content load error:', err);
      showToast(t('contentError'));
    }
    bdStartInMiddle();
    initShowreel();
    applyLanguage('ar');
    renderContactLinks();
    fetchSketchfabThumbs();
  } catch (err) {
    console.error('Site init error:', err);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSite);
else initSite();
