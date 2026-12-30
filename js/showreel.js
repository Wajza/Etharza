// Showreel: the video section. Its link or uploaded file comes from
// content/sections/showreel.json.

// The video waits with a play button: it starts only when the visitor clicks it,
// plays once (no loop), and a click after it ends starts it again from the
// beginning. Scrolling away pauses it. On wide screens the
// section is taller than the window and its stage sticks while you scroll
// through it: the video grows from a card to full size as you scroll down,
// holds, then shrinks again as you scroll away (and the reverse going up).
// Phones and "reduce motion" get a plain 16:9 video instead.
const reel = {
  kind: '',         // 'file', 'youtube' or 'vimeo'
  el: null,         // the <video> or <iframe>
  muted: true,
  volume: 80,       // 0-100, kept while muted
  playing: false,
  relayout: null    // re-runs the scroll-grow layout (the language switch flips its corners)
};

function reelSource(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) return { kind: 'youtube', id: yt[1] };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: 'vimeo', id: vm[1] };
  if (/\.(mp4|webm|mov)(\?|#|$)/i.test(url)) return { kind: 'file', src: assetUrl(url) };
  return null;
}

// Tell the embedded player what to do (YouTube and Vimeo listen for postMessage).
function reelCommand(action) {
  const { kind, el } = reel;
  if (!el) return;
  if (kind === 'file') {
    if (action === 'play') el.play().catch(() => {});
    if (action === 'pause') el.pause();
    if (action === 'mute') el.muted = true;
    if (action === 'unmute' || action === 'volume') { el.muted = false; el.volume = reel.volume / 100; }
    return;
  }
  const win = el.contentWindow;
  if (!win) return;
  if (kind === 'youtube') {
    const func = { play: 'playVideo', pause: 'pauseVideo', mute: 'mute', unmute: 'unMute', volume: 'unMute' }[action];
    win.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
    if (action === 'unmute' || action === 'volume') win.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [reel.volume] }), '*');
  } else if (kind === 'vimeo') {
    if (action === 'play' || action === 'pause') win.postMessage({ method: action }, '*');
    if (action === 'mute') win.postMessage({ method: 'setVolume', value: 0 }, '*');
    if (action === 'unmute' || action === 'volume') win.postMessage({ method: 'setVolume', value: reel.volume / 100 }, '*');
  }
}

function updateReelLabels() {
  const soundBtn = document.getElementById('reelSoundBtn');
  if (soundBtn) {
    const label = t(reel.muted ? 'reelSoundOff' : 'reelSoundOn');
    soundBtn.title = label;
    soundBtn.setAttribute('aria-label', label);
    soundBtn.setAttribute('aria-pressed', String(!reel.muted));
  }
  const slider = document.getElementById('reelVolume');
  if (slider) {
    const v = reel.muted ? 0 : reel.volume;
    slider.style.setProperty('--vol', `${v}%`);
    slider.style.setProperty('--v', String(v / 100));
    slider.setAttribute('aria-valuenow', String(v));
    slider.setAttribute('aria-valuetext', `${v}%`);
    slider.setAttribute('aria-label', t('reelVolumeTitle'));
  }
  document.getElementById('reelFrame')?.classList.toggle('is-paused', !reel.playing && !!reel.el);
}

// Progress line on the video's bottom edge (uploaded files and .mp4 links only:
// YouTube and Vimeo do not report their time here). Click or drag to jump;
// arrow keys move 5 seconds.
function initReelProgress(frame, video) {
  const bar = document.getElementById('reelProgress');
  if (!bar) return;
  frame.classList.add('has-progress');
  let raf = 0;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const draw = () => {
    const d = video.duration;
    const ratio = d > 0 ? Math.min(1, video.currentTime / d) : 0;
    bar.style.setProperty('--p', String(ratio));
    bar.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    bar.setAttribute('aria-valuetext', d > 0 ? `${fmt(video.currentTime)} / ${fmt(d)}` : '0:00');
  };
  // Smooth while playing; one update for every other change.
  const loop = () => { draw(); raf = video.paused ? 0 : requestAnimationFrame(loop); };
  video.addEventListener('play', () => { if (!raf) raf = requestAnimationFrame(loop); });
  ['timeupdate', 'seeked', 'loadedmetadata', 'ended', 'pause'].forEach((ev) => video.addEventListener(ev, draw));

  const seekTo = (ratio) => {
    if (!(video.duration > 0)) return;
    video.currentTime = Math.min(1, Math.max(0, ratio)) * video.duration;
    draw();
  };
  const fromPointer = (e) => {
    const r = bar.getBoundingClientRect();
    seekTo((e.clientX - r.left) / r.width);
  };
  bar.addEventListener('click', (e) => e.stopPropagation()); // seeking is not a play/pause click
  bar.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    bar.setPointerCapture(e.pointerId);
    bar.classList.add('is-dragging');
    fromPointer(e);
  });
  bar.addEventListener('pointermove', (e) => { if (bar.hasPointerCapture(e.pointerId)) fromPointer(e); });
  const stop = () => bar.classList.remove('is-dragging');
  bar.addEventListener('pointerup', stop);
  bar.addEventListener('pointercancel', stop);
  bar.addEventListener('keydown', (e) => {
    const d = video.duration;
    if (!(d > 0)) return;
    const steps = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 };
    if (e.key in steps) seekTo((video.currentTime + steps[e.key]) / d);
    else if (e.key === 'Home') seekTo(0);
    else if (e.key === 'End') seekTo(1);
    else return;
    e.preventDefault();
  });
  draw();
}

// Puts the video (uploaded file, YouTube or Vimeo) in the frame.
function mountReelVideo(frame, media) {
  const src = reelSource(siteContent.site.showreelUrl);
  if (!src) return;
  reel.kind = src.kind;
  if (src.kind === 'file') {
    media.innerHTML = `<video muted playsinline preload="metadata" src="${escapeHtml(src.src)}"></video>`;
  } else if (src.kind === 'youtube') {
    const q = `autoplay=0&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    media.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${src.id}?${q}" title="Showreel" allow="autoplay; encrypted-media; picture-in-picture" tabindex="-1"></iframe>`;
  } else {
    media.innerHTML = `<iframe src="https://player.vimeo.com/video/${src.id}?autoplay=0&muted=1&loop=0&controls=0&title=0&byline=0&portrait=0&dnt=1" title="Showreel" allow="autoplay; fullscreen; picture-in-picture" tabindex="-1"></iframe>`;
  }
  reel.el = media.firstElementChild;
  if (reel.kind === 'file') {
    initReelProgress(frame, reel.el);
    // Played to the end: show the play button again (the next click starts over).
    reel.el.addEventListener('ended', () => { reel.playing = false; updateReelLabels(); });
  } else {
    // Embedded players need a moment before they accept commands.
    reel.el.addEventListener('load', () => setTimeout(() => reelCommand('mute'), 400));
  }

  // Scrolling away pauses it; it does not start again on its own.
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && reel.playing) {
      reel.playing = false;
      reelCommand('pause');
      updateReelLabels();
    }
  }, { threshold: 0.15 }).observe(frame);
}

// Play / pause by clicking the video, plus the sound button and volume bar.
function initReelControls(frame) {
  const toggleSound = () => {
    reel.muted = !reel.muted;
    reelCommand(reel.muted ? 'mute' : 'unmute');
    updateReelLabels();
  };
  document.getElementById('reelSoundBtn')?.addEventListener('click', toggleSound);

  // The sound panel sits on the video. Mouse: it shows on hover (CSS).
  // Touch: a tap on a stopped video plays it; while it plays, the first tap shows
  // the panel for a few seconds and a tap while it shows pauses it.
  const volUi = document.getElementById('reelVolUi');
  let uiTimer = 0;
  const showUi = () => {
    frame.classList.add('ui-on');
    clearTimeout(uiTimer);
    uiTimer = setTimeout(() => frame.classList.remove('ui-on'), 3000);
  };
  let lastPointer = 'mouse';
  frame.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; });
  volUi?.addEventListener('click', (e) => e.stopPropagation());
  // Clicking the video plays it; clicking again pauses it. After the end,
  // play() on a finished video starts it from the beginning.
  frame.addEventListener('click', () => {
    if (lastPointer === 'touch') {
      const wasShown = frame.classList.contains('ui-on');
      showUi();
      if (reel.playing && !wasShown) return;
    }
    if (!reel.el) return;
    reel.playing = !reel.playing;
    reelCommand(reel.playing ? 'play' : 'pause');
    updateReelLabels();
  });

  // Vertical volume bar: top = 100, bottom = mute. 0 mutes; any other value unmutes.
  const setVolume = (v) => {
    v = Math.round(Math.min(100, Math.max(0, v)));
    if (v === 0) {
      reel.muted = true;
      reelCommand('mute');
    } else {
      reel.volume = v;
      reel.muted = false;
      reelCommand('volume');
    }
    updateReelLabels();
  };
  const slider = document.getElementById('reelVolume');
  if (slider) {
    const fromPointer = (e) => {
      // The ends are 7px in (half the thumb), so the very bottom is a clean mute and the top is 100.
      const r = slider.getBoundingClientRect();
      setVolume((r.bottom - 7 - e.clientY) / (r.height - 14) * 100);
    };
    slider.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      slider.setPointerCapture(e.pointerId);
      fromPointer(e);
      showUi();
    });
    slider.addEventListener('pointermove', (e) => {
      if (slider.hasPointerCapture(e.pointerId)) { fromPointer(e); showUi(); }
    });
    slider.addEventListener('keydown', (e) => {
      const cur = reel.muted ? 0 : reel.volume;
      const steps = { ArrowUp: 10, ArrowRight: 10, PageUp: 10, ArrowDown: -10, ArrowLeft: -10, PageDown: -10 };
      if (e.key in steps) setVolume(cur + steps[e.key]);
      else if (e.key === 'Home') setVolume(0);
      else if (e.key === 'End') setVolume(100);
      else return;
      e.preventDefault();
    });
  }
  updateReelLabels();
}

// On wide screens the video grows from a card to full size as you scroll
// through the section, then shrinks again.
function initReelScrollGrow(section, frame, media, head) {
  const wide = window.matchMedia('(min-width: 768px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const ease = (v) => v * v * (3 - 2 * v); // smoothstep
  const CARD = 0.62;      // card size at the start, as a share of full size
  const TOP_SPACE = 104;  // keep the full-size video below the floating top menu
  const RESERVE = 40;     // space kept under the full-size video
  const GUTTER = 32;      // space at the screen sides when full size
  let frameReq = 0;

  const layout = () => {
    frameReq = 0;
    const animated = wide.matches && !reduce.matches;
    section.classList.toggle('reel-section--static', !animated);
    if (!animated) {
      [frame, media, head].forEach((el) => el && el.removeAttribute('style'));
      return;
    }
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const room = Math.max(160, vh - TOP_SPACE - RESERVE);
    const fh = Math.min((vw - GUTTER * 2) * 9 / 16, room);
    const fw = fh * 16 / 9;
    const top = TOP_SPACE + (room - fh) / 2;
    const left = (vw - fw) / 2;

    const r = section.getBoundingClientRect();
    const travel = Math.max(1, r.height - vh); // how long the stage stays stuck
    const grow = clamp01((vh * 0.65 - r.top) / (vh * 0.65 + travel * 0.35));
    const shrink = clamp01((-r.top - travel * 0.72) / (travel * 0.28 + vh * 0.5));
    const p = Math.min(ease(grow), 1 - ease(shrink));

    const scale = CARD + (1 - CARD) * p;
    const ix = fw * (1 - scale) / 2;
    const iy = fh * (1 - scale) / 2;
    frame.style.cssText = `top:${top}px;left:${left}px;width:${fw}px;height:${fh}px;clip-path:inset(${iy}px ${ix}px ${iy}px ${ix}px);--ix:${ix}px;--iy:${iy}px;`;
    media.style.transform = `scale(${0.74 + 0.26 * p})`;

    // Heading sits above the card's start corner and fades as the video fills the frame.
    const rtl = document.documentElement.dir === 'rtl';
    if (head) {
      const hx = rtl ? (vw - (left + fw - ix)) : (left + ix);
      head.style.cssText = `top:${Math.max(16, top + iy - head.offsetHeight - 14)}px;${rtl ? 'right' : 'left'}:${hx}px;opacity:${clamp01(1 - p * 1.6)};`;
    }
  };
  const schedule = () => { if (!frameReq) frameReq = requestAnimationFrame(layout); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  wide.addEventListener?.('change', schedule);
  reduce.addEventListener?.('change', schedule);
  reel.relayout = schedule; // language switch flips the corners
  layout();

  // Menu links to #showreel land where the video is full size, not at the
  // start of the section where it is still a small card.
  document.querySelectorAll('a[href="#showreel"]').forEach((a) => a.addEventListener('click', (e) => {
    if (section.classList.contains('reel-section--static')) return;
    e.preventDefault();
    const travel = Math.max(0, section.offsetHeight - window.innerHeight);
    const y = section.getBoundingClientRect().top + window.scrollY + travel * 0.5;
    window.scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#showreel');
  }));
}

function initShowreel() {
  const section = document.getElementById('showreel');
  const frame = document.getElementById('reelFrame');
  const media = document.getElementById('reelMedia');
  const head = document.getElementById('reelHead');
  if (!section || !frame || !media) return;
  mountReelVideo(frame, media);
  initReelControls(frame);
  initReelScrollGrow(section, frame, media, head);
}
