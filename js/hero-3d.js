// Hero 3D: the spinning EZ logo (Three.js r128) with its frame, lighting
// panel, wireframe views and the controls around it.

let heroScene, heroCamera, heroRenderer;
let heroModelPivot, heroFrameGroup, outerWireCube, outerRingGroup;
let heroAmbLight, heroKeyLight, heroRimLight;
let currentTargetObject = null;
let currentWfMode = 'solid';
let currentFrameMode = 0;
let isAutoSpinning = true;
let isDraggingHero = false;
let prevPointer = { x: 0, y: 0 };
let targetRot = { x: 0.14, y: 0.35 };
let heroLightingState = {
  preset: 'brand',
  keyIntensity: 1.15,
  ambIntensity: 0.60,
  angleDeg: 45,
  rimHex: '#80CCFF'
};

/**
 * Converts an sRGB hex color to linear space so Three.js r128 with sRGBEncoding
 * renders exact Brand Identity colors (#C00000 true deep red, #80CCFF sky blue, #E3E2DE off-white)
 * without washing red out into pink!
 */
function brandColor(hex) {
  return new THREE.Color(hex).convertSRGBToLinear();
}

function applyHeroLighting(state) {
  heroLightingState = { ...heroLightingState, ...state };
  if (heroKeyLight && heroAmbLight && heroRimLight) {
    const rad = (heroLightingState.angleDeg * Math.PI) / 180;
    heroKeyLight.position.set(Math.cos(rad) * 6.5, 5.2, Math.sin(rad) * 6.5);
    heroKeyLight.intensity = Number(heroLightingState.keyIntensity);
    heroAmbLight.intensity = Number(heroLightingState.ambIntensity);
    heroRimLight.color.copy(brandColor(heroLightingState.rimHex));
    heroRimLight.intensity = heroLightingState.preset === 'contrast' ? 2.6 : 1.75;
  }

  // Sync UI sliders & values
  const kEl = document.getElementById('rangeKeyLight');
  const aEl = document.getElementById('rangeAmbLight');
  const angEl = document.getElementById('rangeLightAngle');
  const rimEl = document.getElementById('pickerRimColor');
  if (kEl) kEl.value = heroLightingState.keyIntensity;
  if (aEl) aEl.value = heroLightingState.ambIntensity;
  if (angEl) angEl.value = heroLightingState.angleDeg;
  if (rimEl) rimEl.value = heroLightingState.rimHex;

  const vk = document.getElementById('valKeyLight');
  const va = document.getElementById('valAmbLight');
  const vang = document.getElementById('valLightAngle');
  if (vk) vk.textContent = Number(heroLightingState.keyIntensity).toFixed(2);
  if (va) va.textContent = Number(heroLightingState.ambIntensity).toFixed(2);
  if (vang) vang.textContent = `${heroLightingState.angleDeg}°`;

  document.querySelectorAll('.light-preset-btn').forEach((btn) => {
    const act = btn.dataset.lightPreset === heroLightingState.preset;
    btn.classList.toggle('bg-skybrand/20', act);
    btn.classList.toggle('border-skybrand', act);
    btn.classList.toggle('bg-white/5', !act);
    btn.classList.toggle('border-white/10', !act);
  });

  localStorage.setItem('etharHeroLighting', JSON.stringify(heroLightingState));
}

function applyLightPreset(name) {
  const presets = {
    brand: { preset: 'brand', keyIntensity: 1.15, ambIntensity: 0.60, angleDeg: 45, rimHex: '#80CCFF' },
    studio: { preset: 'studio', keyIntensity: 1.45, ambIntensity: 0.85, angleDeg: 65, rimHex: '#E3E2DE' },
    crimson: { preset: 'crimson', keyIntensity: 0.95, ambIntensity: 0.42, angleDeg: 135, rimHex: '#C00000' },
    contrast: { preset: 'contrast', keyIntensity: 2.05, ambIntensity: 0.28, angleDeg: 25, rimHex: '#80CCFF' }
  };
  if (presets[name]) applyHeroLighting(presets[name]);
}

// A standard material in a brand color. polygonOffset pushes the surface back a
// little, so the wireframe lines drawn on top of it stay visible.
function logoMaterial(hex, roughness, metalness, offset, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color: brandColor(hex),
    roughness,
    metalness,
    polygonOffset: true,
    polygonOffsetFactor: offset,
    polygonOffsetUnits: offset,
    ...extra
  });
}

// The materials of each letter: its front and back faces, its sides, the clay
// look used by the "quads" view and the darker clay used by the "tris" view.
function logoMaterials() {
  return {
    E: {
      face: logoMaterial('#E3E2DE', 0.45, 0.06, 1.5, { emissive: brandColor('#E3E2DE'), emissiveIntensity: 0.22 }),
      side: logoMaterial('#B5B4B0', 0.58, 0.12, 1.5),
      clay: logoMaterial('#222222', 0.72, 0.14, 1.8),
      triClay: logoMaterial('#222222', 0.82, 0.14, 1.8)
    },
    Z: {
      face: logoMaterial('#C00000', 0.38, 0.10, 1.5, { emissive: brandColor('#680000'), emissiveIntensity: 0.28 }),
      side: logoMaterial('#7A0000', 0.52, 0.16, 1.5),
      clay: logoMaterial('#8E0000', 0.68, 0.14, 1.8),
      triClay: logoMaterial('#5E0000', 0.82, 0.14, 1.8)
    }
  };
}

// Reads the OBJ text: the vertex list and, per object (E and Z), its faces as
// lists of vertex indexes.
function parseObj(objText) {
  const vertices = [];
  const objects = { E: [], Z: [] };
  let current = 'E';
  for (const rawLine of objText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts[0] === 'o') {
      current = parts[1] || 'E';
      if (!objects[current]) objects[current] = [];
    } else if (parts[0] === 'v') {
      vertices.push(new THREE.Vector3(parseFloat(parts[1]), parseFloat(parts[2]), parseFloat(parts[3])));
    } else if (parts[0] === 'f') {
      const face = parts.slice(1).map((tok) => parseInt(tok.split('/')[0], 10) - 1);
      if (face.length >= 3) objects[current].push(face);
    }
  }
  return { vertices, objects };
}

// Collects each edge once, as line segment positions.
function edgeCollector(vertices) {
  const seen = new Set();
  const positions = [];
  return {
    positions,
    add(a, b) {
      const key = a < b ? `${a}_${b}` : `${b}_${a}`;
      if (seen.has(key)) return;
      seen.add(key);
      const va = vertices[a];
      const vb = vertices[b];
      positions.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
    }
  };
}

function solidMesh(positions, normals, material, mats, letter) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  const mesh = new THREE.Mesh(geo, material);
  Object.assign(mesh.userData, { origMaterial: material, clayMaterial: mats.clay, triClayMaterial: mats.triClay, letterKey: letter });
  return mesh;
}

// Sky-blue wireframe lines, hidden until their view is picked.
function topologyLines(positions, opacity, flag) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity }));
  lines.visible = false;
  lines.userData[flag] = true;
  return lines;
}

// Builds the EZ logo from its OBJ: per letter, the solid faces and sides plus
// two line overlays with the real topology: the quads as modelled, and the
// triangles they split into.
function buildRealEZLogoFromOBJ(objText) {
  const { vertices, objects } = parseObj(objText);
  const materials = logoMaterials();
  const rootGroup = new THREE.Group();
  rootGroup.userData.isRealEZLogo = true;
  let totalQuads = 0;
  let totalTris = 0;

  ['E', 'Z'].forEach((letter) => {
    const mats = materials[letter];
    const front = { pos: [], norm: [] }; // front and back faces
    const sides = { pos: [], norm: [] };
    const quadEdges = edgeCollector(vertices);
    const triEdges = edgeCollector(vertices);

    const pushTri = (target, a, b, c, n) => {
      target.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      target.norm.push(n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z);
    };

    for (const f of objects[letter] || []) {
      const [v0, v1, v2, v3] = f.map((i) => vertices[i]);
      const normal = new THREE.Vector3()
        .crossVectors(new THREE.Vector3().subVectors(v1, v0), new THREE.Vector3().subVectors(v2, v0))
        .normalize();
      const target = Math.abs(normal.z) > 0.5 ? front : sides;

      // The face's outline belongs to both views.
      f.forEach((idx, k) => {
        const next = f[(k + 1) % f.length];
        quadEdges.add(idx, next);
        triEdges.add(idx, next);
      });
      pushTri(target, v0, v1, v2, normal);
      if (f.length === 4) {
        pushTri(target, v0, v2, v3, normal);
        triEdges.add(f[0], f[2]); // the diagonal that splits the quad
        totalQuads += 1;
        totalTris += 2;
      } else {
        totalTris += 1;
      }
    }

    const letterGroup = new THREE.Group();
    letterGroup.name = letter;
    if (front.pos.length) letterGroup.add(solidMesh(front.pos, front.norm, mats.face, mats, letter));
    if (sides.pos.length) letterGroup.add(solidMesh(sides.pos, sides.norm, mats.side, mats, letter));
    letterGroup.add(topologyLines(quadEdges.positions, 0.96, 'isCustomQuadTopo'));
    letterGroup.add(topologyLines(triEdges.positions, 0.92, 'isCustomTriTopo'));
    rootGroup.add(letterGroup);
  });

  rootGroup.userData.exactQuadCount = totalQuads;
  rootGroup.userData.exactTriCount = totalTris;
  return rootGroup;
}

function showPolyStats(rootObj) {
  const el = document.getElementById('heroPolyStats');
  if (!el) return;
  el.textContent = `QUADS: ${rootObj.userData.exactQuadCount} • TRIS: ${rootObj.userData.exactTriCount}`;
}

// Solid / Quads / Tris / Hybrid view of the logo.
function applyWireframeMode(mode) {
  currentWfMode = mode;
  document.querySelectorAll('.wf-mode-btn').forEach((b) => {
    const active = b.dataset.wfMode === mode;
    b.classList.toggle('bg-crimson', active);
    b.classList.toggle('text-white', active);
    b.classList.toggle('text-zinc-300', !active);
  });
  if (!currentTargetObject) return;

  const meshMaterial = {
    solid: 'origMaterial',
    hybrid: 'origMaterial',
    quads: 'clayMaterial',
    tris: 'triClayMaterial'
  }[mode] || 'origMaterial';

  currentTargetObject.traverse((child) => {
    if (child.userData.isCustomQuadTopo) {
      child.visible = mode === 'quads' || mode === 'hybrid';
      child.material.opacity = mode === 'hybrid' ? 0.65 : 0.98;
    } else if (child.userData.isCustomTriTopo) {
      child.visible = mode === 'tris';
    } else if (child.isMesh) {
      child.material = child.userData[meshMaterial];
    }
  });
}

function setHeroModelObject(newObj) {
  if (!heroModelPivot) return;
  while (heroModelPivot.children.length > 0) {
    heroModelPivot.remove(heroModelPivot.children[0]);
  }

  // Normalize scale to sit cleanly inside the 2.85 stroke cube & orbital rings
  const box = new THREE.Box3().setFromObject(newObj);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const targetSize = 1.92;
  const scale = targetSize / maxDim;

  newObj.scale.multiplyScalar(scale);
  newObj.position.sub(center.multiplyScalar(scale));

  heroModelPivot.add(newObj);
  currentTargetObject = newObj;
  showPolyStats(newObj);
  applyWireframeMode(currentWfMode);
}

// The frame button cycles through these, in this order.
const FRAME_MODES = [
  { key: 'frameBoth', cube: true, ring: true },
  { key: 'frameCube', cube: true, ring: false },
  { key: 'frameRing', cube: false, ring: true },
  { key: 'frameOff', cube: false, ring: false }
];

function updateFrameVisibility() {
  const btn = document.getElementById('heroFrameToggle');
  if (!outerWireCube || !outerRingGroup || !btn) return;
  const mode = FRAME_MODES[currentFrameMode];
  outerWireCube.visible = mode.cube;
  outerRingGroup.visible = mode.ring;
  btn.innerHTML = `${SVG_ICONS[mode.key]}<span>${escapeHtml(t(mode.key))}</span>`;
}

function initHero3D() {
  // Visitor-only preference: the 3D lighting they picked on this device.
  const savedLight = safeJsonParse(localStorage.getItem('etharHeroLighting'), null);
  if (savedLight) heroLightingState = { ...heroLightingState, ...savedLight };

  const container = document.getElementById('heroCanvasContainer');
  if (!container || typeof THREE === 'undefined') return;

  heroScene = new THREE.Scene();
  const w = container.clientWidth || 480;
  const h = container.clientHeight || 480;

  heroCamera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
  // Closest camera distance at which the whole scene (outer cube corners and
  // rings, radius about 2.75 around the centre) still fits inside the canvas.
  // Zooming in stops there, so nothing is ever cut off at the edges.
  const SCENE_RADIUS = 2.75;
  const minHeroDistance = () => {
    const halfV = THREE.MathUtils.degToRad(heroCamera.fov / 2);
    const halfH = Math.atan(Math.tan(halfV) * heroCamera.aspect);
    return SCENE_RADIUS / Math.sin(Math.min(halfV, halfH));
  };
  const MAX_HERO_DISTANCE = 13;
  const clampHeroZoom = () => {
    heroCamera.position.z = Math.max(minHeroDistance(), Math.min(MAX_HERO_DISTANCE, heroCamera.position.z));
  };
  heroCamera.position.set(0, 0, minHeroDistance() * 1.08);

  heroRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  heroRenderer.setSize(w, h);
  heroRenderer.outputEncoding = THREE.sRGBEncoding;
  container.innerHTML = '';
  container.appendChild(heroRenderer.domElement);

  // Studio Lighting tuned for Exact Brand Red (#C00000) & Sky Blue (#80CCFF)
  heroAmbLight = new THREE.AmbientLight(0xffffff, heroLightingState.ambIntensity);
  heroScene.add(heroAmbLight);

  heroKeyLight = new THREE.DirectionalLight(0xffffff, heroLightingState.keyIntensity);
  heroKeyLight.position.set(4.5, 5.2, 4.5);
  heroScene.add(heroKeyLight);

  heroRimLight = new THREE.PointLight(brandColor('#80CCFF'), 1.75, 18);
  heroRimLight.position.set(-4.2, -1.8, 3.8);
  heroScene.add(heroRimLight);

  const heroBackLight = new THREE.DirectionalLight(brandColor('#E3E2DE'), 0.55);
  heroBackLight.position.set(-3, 2, -6);
  heroScene.add(heroBackLight);

  // Pivot for the EZ logo
  heroModelPivot = new THREE.Group();
  heroScene.add(heroModelPivot);

  // Outer Frame Group: Sky-Blue (#80CCFF) Wireframe Stroke Cube + Orbital Rings
  heroFrameGroup = new THREE.Group();
  heroScene.add(heroFrameGroup);

  // 1) Outer Wireframe Stroke Cube in Brand Sky Blue (#80CCFF)
  outerWireCube = new THREE.Group();
  const cubeEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.85, 2.85, 2.85));
  const cubeStroke = new THREE.LineSegments(
    cubeEdges,
    new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.62 })
  );
  outerWireCube.add(cubeStroke);

  const outerHaloEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.08, 3.08, 3.08));
  const outerHalo = new THREE.LineSegments(
    outerHaloEdges,
    new THREE.LineBasicMaterial({ color: brandColor('#E3E2DE'), transparent: true, opacity: 0.16 })
  );
  outerWireCube.add(outerHalo);

  const cornerGeo = new THREE.SphereGeometry(0.044, 10, 10);
  const cornerMat = new THREE.MeshBasicMaterial({ color: brandColor('#80CCFF') });
  [-1.425, 1.425].forEach(cx => [-1.425, 1.425].forEach(cy => [-1.425, 1.425].forEach(cz => {
    const dot = new THREE.Mesh(cornerGeo, cornerMat);
    dot.position.set(cx, cy, cz);
    outerWireCube.add(dot);
  })));
  heroFrameGroup.add(outerWireCube);

  // 2) Outer Orbital Rings in Brand Sky Blue (#80CCFF) & Soft Brand Paper (#E3E2DE)
  outerRingGroup = new THREE.Group();
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.18, 0.015, 16, 96),
    new THREE.MeshBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.85 })
  );
  ring1.rotation.x = Math.PI / 2.6;
  outerRingGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.42, 0.008, 12, 96),
    new THREE.MeshBasicMaterial({ color: brandColor('#E3E2DE'), transparent: true, opacity: 0.28 })
  );
  ring2.rotation.x = -Math.PI / 3.1;
  ring2.rotation.y = Math.PI / 5;
  outerRingGroup.add(ring2);
  heroFrameGroup.add(outerRingGroup);

  // Load Real EZ 3D Logo from Exact OBJ Topology & Apply Saved Lighting
  setHeroModelObject(buildRealEZLogoFromOBJ(EZ_LOGO_OBJ_DATA));
  updateFrameVisibility();
  applyHeroLighting(heroLightingState);

  // Mouse & Touch Orbit Controls
  const dom = heroRenderer.domElement;
  const startDrag = (x, y) => { isDraggingHero = true; prevPointer = { x, y }; };
  const moveDrag = (x, y) => {
    if (!isDraggingHero) return;
    targetRot.y += (x - prevPointer.x) * 0.0085;
    targetRot.x = Math.max(-1.3, Math.min(1.3, targetRot.x + (y - prevPointer.y) * 0.0085));
    prevPointer = { x, y };
  };
  const endDrag = () => { isDraggingHero = false; };

  dom.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY), { passive: true });
  window.addEventListener('mouseup', endDrag);

  dom.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  dom.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  dom.addEventListener('touchend', endDrag);

  // Wheel Zoom
  dom.addEventListener('wheel', (e) => {
    e.preventDefault();
    heroCamera.position.z += e.deltaY * 0.004;
    clampHeroZoom();
  }, { passive: false });

  // Responsive Resize: follow the container's real size (it can change after the styles load)
  const resizeHero = () => {
    if (!container || !heroRenderer || !heroCamera) return;
    const nw = container.clientWidth || 400;
    const nh = container.clientHeight || 400;
    heroCamera.aspect = nw / nh;
    heroCamera.updateProjectionMatrix();
    clampHeroZoom();
    heroRenderer.setSize(nw, nh);
  };
  window.addEventListener('resize', resizeHero);
  if ('ResizeObserver' in window) new ResizeObserver(resizeHero).observe(container);

  // Pause 3D rendering when Hero is scrolled out of view for smooth fast page scrolling
  let heroVisible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 }).observe(container);
  }

  // Animation Loop
  let clock = 0;
  function animateHero() {
    requestAnimationFrame(animateHero);
    if (document.hidden || !heroVisible) return;
    clock += 0.01;
    if (isAutoSpinning && !isDraggingHero) {
      targetRot.y += 0.007;
    }
    heroModelPivot.rotation.y += (targetRot.y - heroModelPivot.rotation.y) * 0.09;
    heroModelPivot.rotation.x += (targetRot.x - heroModelPivot.rotation.x) * 0.09;
    heroModelPivot.position.y = Math.sin(clock * 1.4) * 0.05;

    if (outerWireCube) {
      outerWireCube.rotation.y = -clock * 0.28 + targetRot.y * 0.22;
      outerWireCube.rotation.x = Math.sin(clock * 0.4) * 0.16 + targetRot.x * 0.18;
    }
    if (outerRingGroup) {
      outerRingGroup.rotation.z = clock * 0.35;
      outerRingGroup.rotation.y = clock * 0.22;
    }
    heroRenderer.render(heroScene, heroCamera);
  }
  animateHero();
}

// ==================== HERO 3D CONTROLS ALIGNMENT ====================
// On wide screens the two hero columns sit side by side; line the 3D controls
// up with the first line of the hero text (same vertical centre). On narrow
// screens the stage is below the text, so the controls keep their CSS position.
function initHeroHudAlignment() {
  const hud = document.getElementById('hero3dHud');
  const stage = document.getElementById('hero3dStageCard');
  const subtitle = document.querySelector('#home [data-i18n="heroSubtitle"]');
  if (!hud || !stage || !subtitle) return;
  const wide = window.matchMedia('(min-width: 1024px)');

  const panel = document.getElementById('heroLightPanel');
  const align = () => {
    if (!wide.matches) {
      hud.style.top = '';
      if (panel) panel.style.top = '';
      return;
    }
    const stageTop = stage.getBoundingClientRect().top;
    const b = subtitle.getBoundingClientRect();
    const top = Math.max(0, b.top + b.height / 2 - hud.offsetHeight / 2 - stageTop);
    hud.style.top = top + 'px';
    // Keep the lighting panel just below the controls.
    if (panel) panel.style.top = (top + hud.offsetHeight + 8) + 'px';
  };

  align();
  window.addEventListener('resize', align);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(align);
    // The text moves whenever either hero column changes height (the columns
    // are centred against each other), so watch the columns as well.
    [stage, subtitle, hud, subtitle.parentElement, stage.parentElement, stage.closest('.grid')]
      .filter(Boolean)
      .forEach((el) => ro.observe(el));
  }
  document.fonts?.ready.then(align);
}

// ==================== HERO 3D BUTTONS ====================
function initHero3DControls() {
  // Solid / Quads / Tris / Hybrid
  document.querySelectorAll('.wf-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyWireframeMode(btn.dataset.wfMode));
  });

  // Lighting panel
  const panel = document.getElementById('heroLightPanel');
  document.getElementById('heroLightPanelBtn')?.addEventListener('click', () => panel?.classList.toggle('hidden'));
  document.getElementById('closeHeroLightPanel')?.addEventListener('click', () => panel?.classList.add('hidden'));
  document.querySelectorAll('.light-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLightPreset(btn.dataset.lightPreset));
  });
  // Moving any control turns the preset into a custom one.
  const inputs = {
    rangeKeyLight: (v) => ({ keyIntensity: parseFloat(v) }),
    rangeAmbLight: (v) => ({ ambIntensity: parseFloat(v) }),
    rangeLightAngle: (v) => ({ angleDeg: parseInt(v, 10) }),
    pickerRimColor: (v) => ({ rimHex: v })
  };
  Object.entries(inputs).forEach(([id, toState]) => {
    document.getElementById(id)?.addEventListener('input', (e) => {
      applyHeroLighting({ ...toState(e.target.value), preset: 'custom' });
    });
  });
  document.querySelectorAll('.rim-swatch').forEach((btn) => {
    btn.addEventListener('click', () => applyHeroLighting({ rimHex: btn.dataset.rimHex, preset: 'custom' }));
  });

  // Frame: Cube + Ring / Cube / Ring / Off
  document.getElementById('heroFrameToggle')?.addEventListener('click', () => {
    currentFrameMode = (currentFrameMode + 1) % FRAME_MODES.length;
    updateFrameVisibility();
  });

  // Pause / play the spin
  document.getElementById('heroSpinToggle')?.addEventListener('click', () => {
    isAutoSpinning = !isAutoSpinning;
    const icon = document.getElementById('heroSpinIcon');
    if (icon) icon.innerHTML = isAutoSpinning ? SVG_ICONS.pause : SVG_ICONS.play;
  });
}
