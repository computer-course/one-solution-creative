import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Homepage signature scene — "many pieces, one solution".
 * 1,000 small blocks rearrange themselves into a new formation for every
 * section as the visitor scrolls:
 *   0 lattice cube → 1 flowing field → 2 skyline → 3 floating screens → 4 double helix → 5 sphere
 * Sections opt in with  data-scene="<index>".
 */

const N = 1000;

interface Formation {
  points: Float32Array; // local positions
  size: number; // block size
  pos: [number, number, number]; // group position (wide screens)
  posNarrow: [number, number, number]; // group position (portrait screens)
  rot: [number, number, number];
  sway: number; // slow rotation amount
  scale: number;
  scaleNarrow: number;
  dim: number; // canvas opacity while this formation is shown
  wave?: boolean;
}

// Deterministic pseudo-random so the layout is identical on every visit
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function build(): Formation[] {
  const r = rng(7);

  // 0 — lattice cube (10 × 10 × 10)
  const cube = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const x = i % 10, y = Math.floor(i / 10) % 10, z = Math.floor(i / 100);
    cube.set([(x - 4.5) * 0.3, (y - 4.5) * 0.3, (z - 4.5) * 0.3], i * 3);
  }

  // 1 — flowing field (50 × 20)
  const field = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    field.set([((i % 50) - 24.5) * 0.46, 0, (Math.floor(i / 50) - 9.5) * 0.5], i * 3);
  }

  // 2 — skyline: columns of varying height
  const city = new Float32Array(N * 3);
  {
    let i = 0;
    const cols: [number, number][] = [];
    for (let gx = 0; gx < 18; gx++) for (let gz = 0; gz < 4; gz++) cols.push([gx, gz]);
    while (i < N) {
      for (const [gx, gz] of cols) {
        const h = 4 + Math.floor(r() * 16 * (0.45 + 0.55 * Math.abs(Math.sin(gx * 0.9 + gz))));
        for (let k = 0; k < h && i < N; k++, i++) {
          city.set([(gx - 8.5) * 0.95 + (gz % 2) * 0.4, k * 0.23, (gz - 1.5) * 1.1], i * 3);
        }
        if (i >= N) break;
      }
      // any remainder becomes a second, offset layer of low blocks
      for (let k = 0; i < N && k < 40; k++, i++) city.set([(r() - 0.5) * 17, 0, 2.4 + r() * 1.5], i * 3);
    }
  }

  // 3 — four floating screens (25 × 10 each)
  const screens = new Float32Array(N * 3);
  {
    const defs: { p: [number, number, number]; e: [number, number, number] }[] = [
      { p: [-6.4, 3.1, -4.5], e: [0.1, 0.55, 0.06] },
      { p: [6, 3, -4.5], e: [0.05, -0.6, -0.05] },
      { p: [-6.2, -3.1, -2.5], e: [-0.12, 0.45, -0.04] },
      { p: [5.8, -3.2, -3], e: [-0.08, -0.5, 0.05] },
    ];
    const v = new THREE.Vector3();
    defs.forEach((d, s) => {
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...d.e));
      for (let k = 0; k < 250; k++) {
        v.set(((k % 25) - 12) * 0.2, (Math.floor(k / 25) - 4.5) * 0.2, 0).applyQuaternion(q);
        screens.set([v.x + d.p[0], v.y + d.p[1], v.z + d.p[2]], (s * 250 + k) * 3);
      }
    });
  }

  // 4 — double helix with rungs
  const helix = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const strand = i % 5; // 0,1 → strand A, 2,3 → strand B, 4 → rung
    const t = i / N;
    const a = t * Math.PI * 7;
    const y = (t - 0.5) * 10;
    if (strand < 2) helix.set([Math.cos(a) * 1.05, y, Math.sin(a) * 1.05], i * 3);
    else if (strand < 4) helix.set([Math.cos(a + Math.PI) * 1.05, y, Math.sin(a + Math.PI) * 1.05], i * 3);
    else {
      const ys = Math.round(y / 0.5) * 0.5;
      const ang = (ys / 10 + 0.5) * Math.PI * 7;
      const k = (r() - 0.5) * 2;
      helix.set([Math.cos(ang) * 1.05 * k, ys, Math.sin(ang) * 1.05 * k], i * 3);
    }
  }

  // 5 — sphere (Fibonacci distribution)
  const sphere = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    sphere.set([Math.cos(th) * rad * 2, y * 2, Math.sin(th) * rad * 2], i * 3);
  }

  return [
    { points: cube, size: 0.2, pos: [3.5, 0.1, 0], posNarrow: [0, -1.8, 0], rot: [0.615, 0.785, 0], sway: 0.6, scale: 1.05, scaleNarrow: 0.6, dim: 1 },
    { points: field, size: 0.15, pos: [0, -3.2, -4], posNarrow: [0, -4.2, -6], rot: [0, 0, 0], sway: 0.05, scale: 1, scaleNarrow: 0.8, dim: 0.7, wave: true },
    { points: city, size: 0.2, pos: [0, -4, -6], posNarrow: [0, -5, -9], rot: [0, 0.25, 0], sway: 0.12, scale: 1, scaleNarrow: 0.8, dim: 0.5 },
    { points: screens, size: 0.16, pos: [0, 0, -1], posNarrow: [0, 0, -9], rot: [0, 0, 0], sway: 0.08, scale: 1, scaleNarrow: 0.8, dim: 0.45 },
    { points: helix, size: 0.11, pos: [5.2, 0, -1], posNarrow: [1.6, 0, -6], rot: [0, 0, 0.35], sway: 1.2, scale: 1, scaleNarrow: 0.8, dim: 0.75 },
    { points: sphere, size: 0.12, pos: [3.5, 0, 0], posNarrow: [0, -2.3, 0], rot: [0.2, 0, 0], sway: 1.4, scale: 1, scaleNarrow: 0.58, dim: 1 },
  ];
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function mountHomeScene(canvas: HTMLCanvasElement, opts: { reducedMotion?: boolean } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 720 ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  const fog = new THREE.Fog(0xffffff, 11, 26);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0, 11);

  const formations = build();
  const rand = rng(99);

  // Blocks
  const material = new THREE.MeshStandardMaterial({ metalness: 0.85, roughness: 0.28 });
  const mesh = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.14), material, N);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  const group = new THREE.Group();
  group.add(mesh);
  scene.add(group);

  // Per-block constants
  const delay = new Float32Array(N);
  const drift = new Float32Array(N * 3);
  const axis: THREE.Vector3[] = [];
  const accent = new Uint8Array(N);
  const tone = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    delay[i] = rand() * 0.4;
    drift.set([(rand() - 0.5) * 5, (rand() - 0.5) * 5, (rand() - 0.5) * 5], i * 3);
    axis.push(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize());
    // Colour is designed, not random: a tonal gradient across the cube's diagonal,
    // with the brand colour concentrated at one corner plus a few scattered accents.
    const gx = i % 10, gy = Math.floor(i / 10) % 10, gz = Math.floor(i / 100);
    tone[i] = (gx + gy + (9 - gz)) / 27;
    const a = rand();
    accent[i] = tone[i]! > 0.8 ? (a < 0.75 ? 1 : 0) : a < 0.035 ? 1 : a < 0.05 ? 2 : 0;
  }

  // Fine dust
  const dustCount = window.innerWidth < 720 ? 220 : 500;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) dustPos.set([(rand() - 0.5) * 30, (rand() - 0.5) * 16, -8 + rand() * 14], i * 3);
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.03, transparent: true, opacity: 0.6 });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // Light
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(-4, 6, 6);
  const warm = new THREE.PointLight(0xf36b3f, 60, 22);
  warm.position.set(5, -2, 5);
  const cool = new THREE.PointLight(0x8a7bff, 0, 22);
  cool.position.set(-6, 3, 2);
  scene.add(key, warm, cool);

  const color = new THREE.Color();
  const c1 = new THREE.Color(), c2 = new THREE.Color(), c3 = new THREE.Color();
  const applyTheme = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    const brand = dark ? 0xff794d : 0xf36b3f;
    // Light theme: graphite → slate → pearl. Dark theme: deep steel → silver.
    const lo = c1.setHex(dark ? 0x2b3547 : 0x18202e);
    const mid = c2.setHex(dark ? 0x7d8aa3 : 0x56637a);
    const hi = c3.setHex(dark ? 0xe3e8f2 : 0xdfe4ec);
    for (let i = 0; i < N; i++) {
      if (accent[i] === 1) color.setHex(brand);
      else if (accent[i] === 2) color.setHex(dark ? 0x8a7bff : 0xffffff);
      else {
        const t = tone[i]! / 0.8;
        if (t < 0.5) color.copy(lo).lerp(mid, t * 2);
        else color.copy(mid).lerp(hi, Math.min(1, (t - 0.5) * 2));
      }
      mesh.setColorAt(i, color);
    }
    material.metalness = dark ? 0.85 : 0.55;
    material.roughness = dark ? 0.28 : 0.32;
    mesh.instanceColor!.needsUpdate = true;
    fog.color.setHex(dark ? 0x0b0f16 : 0xf7f8fa);
    dustMat.color.setHex(dark ? 0xa7b0c0 : 0x8a93a3);
    scene.environmentIntensity = dark ? 0.5 : 0.9;
    renderer.toneMappingExposure = dark ? 1.2 : 1;
    cool.intensity = dark ? 40 : 0;
    warm.color.setHex(brand);
    dirty = true;
  };

  let narrow = false;
  let dirty = true;
  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    narrow = camera.aspect < 1;
    dirty = true;
  };

  // Scroll → formation index (fractional while travelling between sections)
  let sections: HTMLElement[] = [];
  const collect = () => (sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")));
  const readProgress = () => {
    if (!sections.length) return 0;
    const vc = window.innerHeight / 2;
    let prevC = -Infinity, prevI = Number(sections[0]!.dataset.scene);
    for (const s of sections) {
      const b = s.getBoundingClientRect();
      const c = b.top + b.height / 2;
      const idx = Number(s.dataset.scene);
      if (vc <= c) {
        if (prevC === -Infinity) return idx;
        return prevI + ((vc - prevC) / (c - prevC)) * (idx - prevI);
      }
      prevC = c;
      prevI = idx;
    }
    return prevI;
  };

  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const p3 = new THREE.Vector3();
  const s3 = new THREE.Vector3();
  const eul = new THREE.Euler();
  let p = 0; // smoothed progress
  let lastDrawn = -1;
  let time = 0;

  const frame = (dt: number) => {
    time += dt;
    const target = readProgress();
    p += (target - p) * (opts.reducedMotion ? 1 : Math.min(1, dt * 5));
    const max = formations.length - 1;
    const pc = Math.min(max, Math.max(0, p));
    const ia = Math.min(max - 1, Math.floor(pc));
    const A = formations[ia]!, B = formations[ia + 1]!;
    // plateau: each formation rests before it starts to rearrange
    const f = clamp01((pc - ia - 0.18) / 0.64);
    const waveW = (A.wave ? 1 - f : 0) + (B.wave ? f : 0);

    if (dirty || Math.abs(pc - lastDrawn) > 0.0004 || waveW > 0.01) {
      const size = mix(A.size, B.size, ease(f));
      for (let i = 0; i < N; i++) {
        const t = ease(clamp01((f - delay[i]! * 0.6) / 0.76));
        const burst = Math.sin(Math.PI * t);
        const j = i * 3;
        let x = mix(A.points[j]!, B.points[j]!, t) + drift[j]! * burst * 0.5;
        let y = mix(A.points[j + 1]!, B.points[j + 1]!, t) + drift[j + 1]! * burst * 0.5;
        const z = mix(A.points[j + 2]!, B.points[j + 2]!, t) + drift[j + 2]! * burst * 0.5;
        if (waveW > 0.01) {
          const w = A.wave ? 1 - t : t;
          const fx = A.wave ? A.points[j]! : B.points[j]!;
          const fz = A.wave ? A.points[j + 2]! : B.points[j + 2]!;
          y += (Math.sin(fx * 0.55 + time * 0.9) * 0.38 + Math.cos(fz * 0.8 + time * 0.6) * 0.28) * w;
          x += 0;
        }
        q.setFromAxisAngle(axis[i]!, burst * 2.4);
        m.compose(p3.set(x, y, z), q, s3.setScalar(size * (1 + burst * 0.5)));
        mesh.setMatrixAt(i, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
      lastDrawn = pc;
      dirty = false;
    }

    // Group placement
    const g = ease(f);
    const pa = narrow ? A.posNarrow : A.pos, pb = narrow ? B.posNarrow : B.pos;
    group.position.set(mix(pa[0], pb[0], g), mix(pa[1], pb[1], g), mix(pa[2], pb[2], g));
    const sway = mix(A.sway, B.sway, g);
    eul.set(mix(A.rot[0], B.rot[0], g), mix(A.rot[1], B.rot[1], g) + Math.sin(time * 0.22) * sway * 0.6 + time * 0.05 * sway, mix(A.rot[2], B.rot[2], g));
    group.rotation.copy(eul);
    group.scale.setScalar(mix(narrow ? A.scaleNarrow : A.scale, narrow ? B.scaleNarrow : B.scale, g));
    canvas.style.opacity = String(mix(A.dim, B.dim, g) * (narrow ? 0.75 : 1));

    // Camera: gentle pointer parallax
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (-pointer.y * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    dust.rotation.y = time * 0.01;
    dust.position.y = (pc * 0.6) % 4;

    renderer.render(scene, camera);
  };

  // Loop with adaptive quality
  let raf = 0, last = 0, frames = 0, slowMs = 0, lowPower = false, skip = false;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const raw = now - last;
    if (lowPower && (skip = !skip)) return;
    last = now;
    if (!lowPower && frames < 40) {
      frames++;
      if (frames > 8) slowMs += raw;
      if (frames === 40 && slowMs / 32 > 40) {
        lowPower = true;
        renderer.setPixelRatio(1);
        resize();
      }
    }
    frame(Math.min(raw / 1000, 0.05));
  };
  const start = () => {
    if (raf || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // Reduced motion: no animation loop — redraw only when the user scrolls
  let pending = false;
  const still = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      dirty = true;
      frame(0);
    });
  };

  const onVis = () => (document.hidden ? stop() : opts.reducedMotion ? still() : start());
  const onResize = () => {
    resize();
    collect();
    if (opts.reducedMotion) still();
  };
  const mo = new MutationObserver(() => {
    applyTheme();
    if (opts.reducedMotion) still();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVis);
  if (opts.reducedMotion) window.addEventListener("scroll", still, { passive: true });
  else window.addEventListener("pointermove", onPointer, { passive: true });

  // If the GPU drops the context, hide the canvas and let the CSS backdrop show
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    canvas.style.visibility = "hidden";
  };
  const onRestored = () => {
    canvas.style.visibility = "";
    dirty = true;
    opts.reducedMotion ? still() : start();
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  collect();
  resize();
  applyTheme();
  p = readProgress();
  if (opts.reducedMotion) still();
  else start();

  return () => {
    stop();
    mo.disconnect();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", still);
    window.removeEventListener("pointermove", onPointer);
    document.removeEventListener("visibilitychange", onVis);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", onRestored);
    mesh.geometry.dispose();
    material.dispose();
    dustGeo.dispose();
    dustMat.dispose();
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}
