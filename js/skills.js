// Skills: the moving tools ribbon and the legend of marks above it. Tools come
// from content/sections/skills.json (tick "Has a certificate" for the red dot)
// and the extra marks from content/sections/skills-legend.json.

// The dot colors editors can pick in 9. Skills legend.
const SKILL_DOT_COLORS = {
  red: '#C00000',
  sky: '#80CCFF',
  white: '#E3E2DE',
  green: '#34D399',
  gold: '#FBBF24',
  purple: '#A78BFA'
};
const CERTIFIED_MARK = { id: 'certified', color: 'red' };

const skillDotHtml = (color) => {
  const hex = SKILL_DOT_COLORS[color] || SKILL_DOT_COLORS.sky;
  return `<span class="skill-dot" style="--dot:${hex}" aria-hidden="true"></span>`;
};

// The marks a tool carries: the certificate first, then its other marks in
// the legend's order.
function toolMarks(tool) {
  const picked = Array.isArray(tool.marks) ? tool.marks : [];
  const extra = siteContent.skillsLegend.filter((m) => picked.includes(m.id));
  return (tool.certified ? [CERTIFIED_MARK] : []).concat(extra);
}

const markLabel = (mark) => (mark === CERTIFIED_MARK ? t('skillsCertifiedHint') : localized(mark, 'label'));

// The legend: the certificate dot plus one entry per item in 9. Skills legend.
function renderSkillsLegend() {
  const box = document.getElementById('skillsLegend');
  if (!box) return;
  box.innerHTML = [CERTIFIED_MARK, ...siteContent.skillsLegend].map((mark) => `
    <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/5 border border-skybrand/25 text-xs text-zinc-300 w-fit">
      ${skillDotHtml(mark.color)}<span>${escapeHtml(markLabel(mark))}</span>
    </div>`).join('');
}

// The ribbon holds the tools twice, so it can loop without a gap (see initToolsRibbon).
function renderToolsRibbon() {
  const track = document.getElementById('softwareLogosMarqueeTrack');
  if (!track) return;
  const tools = siteContent.tools;
  track.closest('.tools-marquee-wrap')?.classList.toggle('hidden', tools.length === 0);
  const items = tools.map((tool, i) => {
    const marks = toolMarks(tool);
    const title = marks.map(markLabel).join(' • ');
    const color = i % 2 ? 'text-skybrand' : 'text-white';
    return `<span class="ribbon-tool-item inline-flex items-center gap-2 font-display font-bold text-lg sm:text-2xl tracking-wider ${color}"${title ? ` title="${escapeHtml(title)}"` : ''}>
        ${marks.map((m) => skillDotHtml(m.color)).join('')}<span>${escapeHtml(tool.name)}</span>
      </span>
      <span class="text-skybrand/50 text-xs select-none">◆</span>`;
  }).join('');
  const set = (hidden) => `<div class="flex items-center shrink-0 gap-8 sm:gap-10 pr-8 sm:pr-10 whitespace-nowrap"${hidden ? ' aria-hidden="true"' : ''}>${items}</div>`;
  track.innerHTML = set(false) + set(true);
}
