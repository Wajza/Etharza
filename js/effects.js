// Background effects that do not depend on the site content: the cursor
// sparks, the moving grid, the tools ribbon and the scroll-in reveal.

// ==================== CURSOR SPARKS ====================
// Small sky-blue sparks trail the mouse; the loop stops when none are left.
function initBlueCursorSparks() {
  const canvas = document.getElementById('cursorSparksCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const sparks = [];
  // A four-pointed star, as offsets in spark sizes.
  const STAR_POINTS = [[0, -1.45], [0.45, -0.45], [1.45, 0], [0.45, 0.45], [0, 1.45], [-0.45, 0.45], [-1.45, 0], [-0.45, -0.45]];
  let lastX = -999, lastY = -999;
  let rafRunning = false;

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function animateSparks() {
    ctx.clearRect(0, 0, w, h);
    if (sparks.length === 0) {
      rafRunning = false;
      return;
    }
    ctx.fillStyle = 'rgba(128, 204, 255, 1)';
    ctx.shadowColor = '#80CCFF';
    ctx.shadowBlur = 6;

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;
      if (s.alpha <= 0.02) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.alpha * 0.78;
      if (s.star) {
        ctx.beginPath();
        STAR_POINTS.forEach(([px, py], k) => {
          const x = s.x + px * s.size;
          const y = s.y + py * s.size;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateSparks);
  }

  window.addEventListener('mousemove', (e) => {
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    const dist = Math.hypot(dx, dy);
    if (dist < 6) return;
    lastX = e.clientX;
    lastY = e.clientY;

    // Small sparks that trail right at the cursor
    const count = dist > 30 ? 3 : 2;
    for (let i = 0; i < count; i++) {
      if (sparks.length > 48) sparks.shift();
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.2 + Math.random() * 0.6;
      sparks.push({
        x: e.clientX + (Math.random() - 0.5) * 8,
        y: e.clientY + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.15,
        size: 0.6 + Math.random() * 1.1,
        alpha: 0.75 + Math.random() * 0.2,
        decay: 0.03 + Math.random() * 0.02,
        star: Math.random() > 0.6
      });
    }
    if (!rafRunning) {
      rafRunning = true;
      requestAnimationFrame(animateSparks);
    }
  }, { passive: true });
}

// ==================== ANIMATED BACKGROUND GRID ====================
// Draws the blueprint grid on a canvas: the lines sway gently like wind,
// and the lines near the mouse glow and pulse only while the mouse moves.
function initWindGrid() {
  const canvas = document.getElementById('bgGridCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const CELL = 48;      // grid spacing, matches the old CSS grid
  const STEP = 16;      // segment length used to bend the lines
  const GLOW_R = 170;   // glow radius around the mouse
  let w = 0, h = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const mouse = { x: -9999, y: -9999 };
  let energy = 0; // 0..1, rises while the mouse moves and fades when it stops
  window.addEventListener('mousemove', (e) => {
    const moved = Math.hypot(e.clientX - mouse.x, e.clientY - mouse.y);
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    energy = Math.min(1, energy + Math.min(moved, 60) / 120);
  }, { passive: true });
  document.addEventListener('mouseleave', () => { energy = 0; });

  // Wind: layered slow sine waves with a gust that rises and falls
  const wind = (x, y, t) => {
    if (reduceMotion) return [0, 0];
    const gust = 0.6 + 0.4 * Math.sin(t * 0.00023);
    const dx = (Math.sin(y * 0.012 + t * 0.0011) * 3.2 + Math.sin((x + y) * 0.006 + t * 0.0007) * 2) * gust;
    const dy = (Math.sin(x * 0.010 + t * 0.0009) * 2.6 + Math.cos((x - y) * 0.005 + t * 0.0006) * 1.6) * gust;
    return [dx, dy];
  };

  // Adds the grid lines inside a box to the current path (screen coordinates)
  const traceLines = (t, x0, y0, x1, y1, vertical) => {
    const sy = window.scrollY;
    if (vertical) {
      for (let gx = Math.floor(x0 / CELL) * CELL; gx <= x1; gx += CELL) {
        for (let y = Math.floor(y0 / STEP) * STEP, first = true; y <= y1 + STEP; y += STEP, first = false) {
          const [dx, dy] = wind(gx, y + sy, t);
          if (first) ctx.moveTo(gx + dx, y + dy); else ctx.lineTo(gx + dx, y + dy);
        }
      }
    } else {
      for (let gy = Math.floor((y0 + sy) / CELL) * CELL - sy; gy <= y1; gy += CELL) {
        for (let x = Math.floor(x0 / STEP) * STEP, first = true; x <= x1 + STEP; x += STEP, first = false) {
          const [dx, dy] = wind(x, gy + sy, t);
          if (first) ctx.moveTo(x + dx, gy + dy); else ctx.lineTo(x + dx, gy + dy);
        }
      }
    }
  };

  let lastT = 0;
  function frame(t) {
    const dt = lastT ? Math.min(t - lastT, 100) : 16;
    lastT = t;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;

    ctx.beginPath();
    traceLines(t, -CELL, -CELL, w + CELL, h + CELL, true);
    ctx.strokeStyle = 'rgba(128, 204, 255, 0.05)';
    ctx.stroke();

    ctx.beginPath();
    traceLines(t, -CELL, -CELL, w + CELL, h + CELL, false);
    ctx.strokeStyle = 'rgba(227, 226, 222, 0.045)';
    ctx.stroke();

    if (energy > 0.02) {
      const a = energy * (0.7 + 0.3 * Math.sin(t * 0.008)); // pulse
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, GLOW_R);
      g.addColorStop(0, `rgba(160, 218, 255, ${a})`);
      g.addColorStop(0.5, `rgba(128, 204, 255, ${0.5 * a})`);
      g.addColorStop(1, 'rgba(128, 204, 255, 0)');
      const bx0 = mouse.x - GLOW_R, by0 = mouse.y - GLOW_R;
      const bx1 = mouse.x + GLOW_R, by1 = mouse.y + GLOW_R;
      ctx.beginPath();
      traceLines(t, bx0, by0, bx1, by1, true);
      traceLines(t, bx0, by0, bx1, by1, false);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(128, 204, 255, 1)';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
      energy *= Math.exp(-dt / 450); // fade out over about half a second, same speed on any screen
    }

    requestAnimationFrame(frame);
  }

  document.body.classList.add('grid-canvas-ready');
  requestAnimationFrame(frame);
}

// ==================== TOOLS RIBBON ====================
// Scrolls on its own; the mouse wheel, a drag or a swipe also move it.
// The track holds two identical sets of tools, so wrapping the offset at half
// its width gives an endless loop in both directions.
function initToolsRibbon() {
  const track = document.getElementById('softwareLogosMarqueeTrack');
  const wrap = track?.closest('.tools-marquee-wrap');
  if (!track || !wrap) return;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const LOOP_SECONDS = 26; // time for one full loop when scrolling on its own

  let offset = 0;
  let hovering = false;
  let dragging = false;
  let resumeAt = 0; // after a touch drag, wait a moment before auto-scrolling again
  let dragStartX = 0, dragStartOffset = 0, dragPointerType = 'mouse';

  const loopWidth = () => track.scrollWidth / 2;
  const render = () => {
    const loop = loopWidth();
    if (loop > 0) offset = ((offset % loop) + loop) % loop;
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
  };

  wrap.addEventListener('mouseenter', () => { hovering = true; });
  wrap.addEventListener('mouseleave', () => { hovering = false; });

  // Mouse wheel / trackpad: move the ribbon instead of the page while hovering it
  wrap.addEventListener('wheel', (e) => {
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? wrap.clientWidth : 1;
    const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
    if (!delta) return;
    e.preventDefault();
    offset += delta;
    render();
  }, { passive: false });

  // Drag with the mouse, or swipe on touch screens
  wrap.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartOffset = offset;
    dragPointerType = e.pointerType;
    wrap.classList.add('is-dragging');
    wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    offset = dragStartOffset - (e.clientX - dragStartX);
    render();
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove('is-dragging');
    if (dragPointerType !== 'mouse') resumeAt = performance.now() + 1500;
  };
  wrap.addEventListener('pointerup', endDrag);
  wrap.addEventListener('pointercancel', endDrag);

  let lastT = 0;
  function frame(t) {
    const dt = lastT ? Math.min(t - lastT, 100) : 0;
    lastT = t;
    if (!reduceMotion && !hovering && !dragging && t >= resumeAt) {
      offset += (loopWidth() / (LOOP_SECONDS * 1000)) * dt;
      render();
    }
    requestAnimationFrame(frame);
  }
  render();
  requestAnimationFrame(frame);
}

// ==================== SCROLL-IN REVEAL ====================
// Elements with the "reveal" class fade in the first time they scroll into view.
function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}
