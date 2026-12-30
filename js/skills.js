// Skills: the moving tools ribbon. Tools come from content/sections/skills.json;
// a tool with "Has a certificate" ticked gets the red dot.

// The ribbon holds the tools twice, so it can loop without a gap (see initToolsRibbon).
function renderToolsRibbon() {
  const track = document.getElementById('softwareLogosMarqueeTrack');
  if (!track) return;
  const tools = siteContent.tools;
  track.closest('.tools-marquee-wrap')?.classList.toggle('hidden', tools.length === 0);
  const items = tools.map((tool, i) => {
    const color = i % 2 ? 'text-skybrand' : 'text-white';
    const title = tool.certified ? ` title="${escapeHtml(t('skillsCertifiedHint'))}"` : '';
    const dot = tool.certified ? '<span class="skill-dot" aria-hidden="true"></span>' : '';
    return `<span class="ribbon-tool-item inline-flex items-center gap-2 font-display font-bold text-lg sm:text-2xl tracking-wider ${color}"${title}>${dot}<span>${escapeHtml(tool.name)}</span></span>
      <span class="text-skybrand/50 text-xs select-none">◆</span>`;
  }).join('');
  const set = (hidden) => `<div class="flex items-center shrink-0 gap-8 sm:gap-10 pr-8 sm:pr-10 whitespace-nowrap"${hidden ? ' aria-hidden="true"' : ''}>${items}</div>`;
  track.innerHTML = set(false) + set(true);
}
