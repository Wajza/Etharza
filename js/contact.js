// Contact: one icon per link in content/sections/contact.json → links
// (10. Contact in Pages CMS). Each link has a platform, which picks the icon,
// and a value: the link, or the address / number for email and WhatsApp.

const SIMPLE_ICONS = 'https://cdn.jsdelivr.net/npm/simple-icons@13/icons/';
const CONTACT_PLATFORMS = {
  email: { label: 'Email', svg: '<rect x="2" y="4" width="20" height="16" rx="2"></rect><polyline points="22 6 12 13 2 6"></polyline>' },
  website: { label: 'Website', svg: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path>' },
  whatsapp: { label: 'WhatsApp' },
  // simple-icons removed LinkedIn after version 10.
  linkedin: { label: 'LinkedIn', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@10/icons/linkedin.svg' },
  instagram: { label: 'Instagram' },
  x: { label: 'X' },
  behance: { label: 'Behance' },
  artstation: { label: 'ArtStation' },
  fab: { label: 'Fab', icon: 'images/fab.svg', wide: true },
  linktree: { label: 'Linktree' },
  youtube: { label: 'YouTube' },
  tiktok: { label: 'TikTok' },
  threads: { label: 'Threads' },
  facebook: { label: 'Facebook' },
  pinterest: { label: 'Pinterest' },
  dribbble: { label: 'Dribbble' },
  vimeo: { label: 'Vimeo' },
  telegram: { label: 'Telegram' },
  snapchat: { label: 'Snapchat' },
  discord: { label: 'Discord' },
  github: { label: 'GitHub' },
  sketchfab: { label: 'Sketchfab' }
};

// The link's address, or '' when it is not a real web or email link.
function contactHref(platform, value) {
  const v = String(value || '').trim();
  if (!v) return '';
  if (platform === 'email') return `mailto:${v.replace(/^mailto:/i, '')}`;
  if (platform === 'whatsapp' && !/^https?:/i.test(v)) return `https://wa.me/${v.replace(/\D/g, '')}`;
  return /^https?:\/\//i.test(v) ? v : '';
}

function contactIconHtml(platform, info) {
  if (info.svg) return `<svg class="contact-svg" viewBox="0 0 24 24">${info.svg}</svg>`;
  const url = info.icon || `${SIMPLE_ICONS}${platform}.svg`;
  return `<span class="brand-icon${info.wide ? ' brand-icon--wide' : ''}" style="--icon: url('${url}')"></span>`;
}

function renderContactLinks() {
  const box = document.getElementById('contactLinks');
  if (!box) return;
  box.innerHTML = siteContent.contactLinks.map((link) => {
    const info = CONTACT_PLATFORMS[link.platform];
    const href = info ? contactHref(link.platform, link.value) : '';
    if (!href) return '';
    const isEmail = link.platform === 'email';
    const label = isEmail ? href.replace(/^mailto:/i, '') : info.label;
    const target = isEmail ? '' : ' target="_blank" rel="noopener noreferrer"';
    return `<a href="${escapeHtml(href)}" data-contact="${link.platform}"${target} class="contact-tile" aria-label="${escapeHtml(isEmail ? `Email ${label}` : label)}" title="${escapeHtml(label)}">
        <span class="contact-icon">${contactIconHtml(link.platform, info)}</span>
      </a>`;
  }).join('');
}

// The email icon opens the email app and also copies the address, so visitors
// without a default email app still get it.
function initEmailCopy() {
  document.getElementById('contactLinks')?.addEventListener('click', (e) => {
    const link = e.target.closest('[data-contact="email"]');
    if (!link) return;
    const address = link.getAttribute('href').replace(/^mailto:/i, '');
    copyTextToClipboard(address).then(
      () => showToast(t('emailCopied').replace('{email}', address)),
      () => showToast(t('emailShown').replace('{email}', address))
    );
  });
}
