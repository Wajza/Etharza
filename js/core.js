// Shared helpers used by every part of the site: the content loaded from
// content/sections/*.json, the labels in both languages, icons, the toast
// message and the clipboard. Loaded first, before the section scripts.

// ==================== SITE CONTENT ====================
// The site's content lives in content/sections/*.json, one file per section of
// the page (each is one tab in Pages CMS). Every file has "ar" and "en" texts,
// plus that section's own data (projects, slides, links...). Pages CMS edits
// those files on GitHub, and GitHub Pages republishes the site, so every
// change reaches every visitor.
const CONTENT_SECTIONS = ['menu', 'hero', 'showreel', 'credentials', 'portfolio-filters', 'portfolio', 'before-after', 'lab', 'skills', 'contact'];
let siteContent = { projects: [], filters: [], tools: [], labModels: [], contactLinks: [], site: { available: true, beforeAfter: [], showreelUrl: '', stats: [] } };

function safeJsonParse(raw, fallback) {
  if (!raw || typeof raw !== 'string') return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

async function loadJson(path) {
  // no-cache: always check for a newer version so edits show up right away
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
  return response.json();
}

async function loadSiteContent() {
  // Load every section; if one file is broken, the others still show.
  const results = await Promise.allSettled(
    CONTENT_SECTIONS.map((name) => loadJson(`content/sections/${name}.json`))
  );
  const sec = {};
  const failed = [];
  results.forEach((r, i) => {
    const name = CONTENT_SECTIONS[i];
    if (r.status === 'fulfilled' && r.value && typeof r.value === 'object') {
      sec[name] = r.value;
      ['ar', 'en'].forEach((lang) => Object.assign(i18nDict[lang], r.value[lang] || {}));
    } else {
      sec[name] = {};
      failed.push(name);
      console.error(`Content section "${name}" failed to load:`, r.reason);
    }
  });
  const list = (v) => (Array.isArray(v) ? v : []);
  siteContent = {
    // Each project gets an internal key from its place in the list (there is no ID field to fill in).
    projects: list(sec.portfolio.projects).map((p, i) => ({ ...p, key: `p${i}` })),
    filters: list(sec['portfolio-filters']).filter((f) => f && f.id),
    tools: list(sec.skills.tools).filter((x) => x && x.name),
    labModels: list(sec.lab.models).filter((x) => x && x.model),
    contactLinks: list(sec.contact.links).filter((x) => x && x.platform),
    site: {
      available: sec.hero.available !== false,
      showreelUrl: sec.showreel.videoFile || sec.showreel.videoUrl || '', // an uploaded file wins over the link
      stats: list(sec.hero.stats),
      beforeAfter: list(sec['before-after'].slides)
    }
  };
  if (failed.length) throw new Error(`Failed sections: ${failed.join(', ')}`);
}

// Image paths saved by the CMS start with "/". Make them relative so the site
// also works when GitHub Pages serves it from a sub-folder (username.github.io/repo/).
function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return path.replace(/^\/+/, '');
}

// ==================== ICONS ====================
const SVG_ICONS = {
  pause: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  play: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  frameBoth: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="4"/></svg>`,
  frameCube: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>`,
  frameRing: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>`,
  frameOff: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
  gridPlaceholder: `<svg class="w-9 h-9 icon-red mb-2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
  sparkPlaceholder: `<svg class="w-9 h-9 icon-red mb-2" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

// ==================== TOAST MESSAGE ====================
let toastTimer = null;
function showToast(msg) {
  const box = document.getElementById('toastBox');
  const txt = document.getElementById('toastText');
  if (!box || !txt) return;
  txt.textContent = msg;
  box.classList.remove('opacity-0', 'translate-y-2');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add('opacity-0', 'translate-y-2');
  }, 3200);
}

// ==================== LANGUAGE & UI LABELS ====================
// Labels for the site's controls. The editable site texts (headings, bio,
// filters...) are added from content/sections/*.json by loadSiteContent().
let currentLang = 'ar';

const i18nDict = {
  ar: {
    light3dBtn: 'إضاءة 3D',
    light3dPanelTitle: 'تحكم إضاءة 3D',
    presetBrand: 'هوية سماوي',
    presetStudio: 'استوديو ناصع',
    presetCrimson: 'أحمر درامي',
    presetContrast: 'تباين عالي',
    keyLightLbl: 'الإضاءة الرئيسية',
    ambLightLbl: 'الإضاءة المحيطة',
    lightAngleLbl: 'زاوية الضوء',
    rimColorLbl: 'لون الحواف (Rim):',
    frameBoth: 'مكعب + حلقة',
    frameCube: 'مكعب ستروك',
    frameRing: 'حلقات مدارية',
    frameOff: 'بدون إطار',
    spinToggleTitle: 'إيقاف / تشغيل الدوران',
    light3dTitle: 'تعديل إضاءة المجسم 3D',
    frameToggleTitle: 'تغيير الإطار المحيط بالمجسم',
    rimSky: 'سماوي',
    rimRed: 'أحمر',
    rimOffWhite: 'أوف وايت',
    dragHint: 'اسحب للتدوير 360° • عجلة الماوس للتكبير',
    bdDragHint: 'اسحب يميناً ويساراً للمقارنة',
    bdPrevTitle: 'السابق',
    bdNextTitle: 'التالي',
    viewOriginal: 'مشاهدة العمل الأصلي',
    viewFull: 'عرض كامل ←',
    rotate3d: 'حرّك 3D ←',
    noMedia: 'اضغط على "مشاهدة العمل الأصلي" بالأسفل لرؤية العمل كاملاً.',
    reelVolumeTitle: 'مستوى الصوت',
    reelProgressTitle: 'تقدّم المقطع',
    noProjects: 'لا توجد أعمال في هذا القسم بعد.',
    reelSoundOff: 'الصوت مغلق',
    reelSoundOn: 'الصوت يعمل',
    emailCopied: 'تم نسخ البريد: {email}',
    emailShown: 'البريد: {email}',
    labOpenLink: 'اقتنيها من FAB ↗',
    labPrevTitle: 'النموذج السابق',
    labNextTitle: 'النموذج التالي',
    contentError: 'تعذر تحميل محتوى الموقع'
  },
  en: {
    light3dBtn: '3D Lighting',
    light3dPanelTitle: '3D Lighting Controls',
    presetBrand: 'Brand Sky',
    presetStudio: 'Bright Studio',
    presetCrimson: 'Dramatic Red',
    presetContrast: 'High Contrast',
    keyLightLbl: 'Key Light',
    ambLightLbl: 'Ambient Light',
    lightAngleLbl: 'Light Angle',
    rimColorLbl: 'Rim Color:',
    frameBoth: 'Cube + Ring',
    frameCube: 'Stroke Cube',
    frameRing: 'Orbit Rings',
    frameOff: 'No Frame',
    spinToggleTitle: 'Pause / play rotation',
    light3dTitle: 'Adjust the 3D lighting',
    frameToggleTitle: 'Change the frame around the model',
    rimSky: 'Sky blue',
    rimRed: 'Red',
    rimOffWhite: 'Off-white',
    dragHint: 'Drag to rotate 360° • Scroll to zoom',
    bdDragHint: 'Drag left and right to compare',
    bdPrevTitle: 'Previous',
    bdNextTitle: 'Next',
    viewOriginal: 'View Original Work',
    viewFull: 'View →',
    rotate3d: 'Rotate in 3D →',
    noMedia: 'Click "View Original Work" below to see the full project.',
    reelVolumeTitle: 'Volume',
    reelProgressTitle: 'Video progress',
    noProjects: 'No work in this category yet.',
    reelSoundOff: 'Sound off',
    reelSoundOn: 'Sound on',
    emailCopied: 'Email copied: {email}',
    emailShown: 'Email: {email}',
    labOpenLink: 'Get it on FAB ↗',
    labPrevTitle: 'Previous model',
    labNextTitle: 'Next model',
    contentError: 'Could not load the site content'
  }
};

// A label in the current language (Arabic when it has no English text).
const t = (key) => i18nDict[currentLang]?.[key] ?? i18nDict.ar[key] ?? '';

// A CMS item's text in the current language, from its "<field>Ar" and
// "<field>En" values; falls back to the other language when one is empty.
function localized(item, field) {
  const ar = item?.[`${field}Ar`] || '';
  const en = item?.[`${field}En`] || '';
  return (currentLang === 'ar' ? ar || en : en || ar);
}

function escapeHtml(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ==================== CLIPBOARD ====================
async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      // Fall through to the legacy copy method below
    }
  }

  const temporaryInput = document.createElement('textarea');
  temporaryInput.value = text;
  document.body.appendChild(temporaryInput);
  temporaryInput.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } finally {
    temporaryInput.remove();
  }
  if (!copied) throw new Error('Clipboard copy was rejected by the browser.');
}
