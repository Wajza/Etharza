// Starts the site: loads the content, switches the language, and wires up the
// header and contact links. Loaded last; the other js/ files hold each section.

// ==================== CONTACT LINKS ====================
// From content/sections/contact.json. A link with no value is hidden.
function applyContactLinks() {
  const contact = siteContent.site.contact || {};
  document.querySelectorAll('[data-contact]').forEach((a) => {
    const key = a.dataset.contact;
    let value = String(contact[key] || '').trim();
    if (value && key === 'email') value = `mailto:${value.replace(/^mailto:/i, '')}`;
    if (value && key === 'whatsapp' && !/^https?:/i.test(value)) value = `https://wa.me/${value.replace(/\D/g, '')}`;
    if (value && !/^(https?:|mailto:)/i.test(value)) value = ''; // only real web or email links
    a.classList.toggle('hidden', !value);
    if (value) a.href = value;
    if (key === 'email' && value) a.title = value.replace(/^mailto:/i, '');
  });
}

// The email icon opens the email app and also copies the address, so visitors
// without a default email app still get it.
function initEmailCopy() {
  document.getElementById('contactEmailLink')?.addEventListener('click', (e) => {
    const address = e.currentTarget.getAttribute('href').replace(/^mailto:/i, '');
    copyTextToClipboard(address).then(
      () => showToast(t('emailCopied').replace('{email}', address)),
      () => showToast(t('emailShown').replace('{email}', address))
    );
  });
}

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
    if (text !== undefined) el.textContent = text;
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
    initScrollReveal();
    initHeroName();

    try {
      await loadSiteContent();
    } catch (err) {
      console.error('Content load error:', err);
      showToast(t('contentError'));
    }
    bdStartInMiddle();
    initShowreel();
    applyLanguage('ar');
    applyContactLinks();
    fetchSketchfabThumbs();
  } catch (err) {
    console.error('Site init error:', err);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSite);
else initSite();
