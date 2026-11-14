import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface SceneOptions {
  compact?: boolean;
  reducedMotion?: boolean;
}

const palette = {
  light: { metal: 0xe6e9ef, dark: 0x111827, line: 0xb9c0cc, brand: 0xf36b3f, accent: 0xf36b3f, particle: 0x8a93a3, env: 1.0 },
  dark: { metal: 0x8f9bb0, dark: 0x1b2433, line: 0x3b475c, brand: 0xff794d, accent: 0x8a7bff, particle: 0xa7b0c0, env: 0.55 },
};

/** Mounts the signature 3D structure. Returns a dispose function. Throws if WebGL is unavailable. */
export function mountScene(canvas: HTMLCanvasElement, host: HTMLElement, opts: SceneOptions = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const small = window.innerWidth < 720;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0, opts.compact ? 10 : 9.6);

  const root = new THREE.Group();
  scene.add(root);

  // Materials (recoloured on theme change)
  const metal = new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.22, flatShading: true });
  const darkMetal = new THREE.MeshStandardMaterial({ metalness: 0.9, roughness: 0.35 });
  const brandMat = new THREE.MeshStandardMaterial({ metalness: 0.3, roughness: 0.35, emissiveIntensity: 0.55 });
  const accentMat = new THREE.MeshStandardMaterial({ metalness: 0.4, roughness: 0.3, emissiveIntensity: 0.4 });
  const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.75 });
  const pointMat = new THREE.PointsMaterial({ size: 0.022, transparent: true, opacity: 0.7, sizeAttenuation: true });

  // Core: faceted metallic form inside a fine wire shell
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 0), metal);
  root.add(core);
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.55, 1)), lineMat);
  root.add(shell);

  // Orbital rings
  const rings = new THREE.Group();
  const ringDefs: [number, number, number, THREE.Material][] = [
    [1.9, 1.15, 0.2, darkMetal],
    [2.25, -0.5, 0.9, brandMat],
    [2.6, 0.35, -0.6, darkMetal],
  ];
  ringDefs.forEach(([r, rx, ry, m]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.009, 12, 180), m);
    ring.rotation.set(rx, ry, 0);
    rings.add(ring);
  });
  root.add(rings);

  // Connected nodes
  const nodeCount = opts.compact ? 7 : 11;
  const nodes: THREE.Vector3[] = [];
  const nodeGroup = new THREE.Group();
  const sphere = new THREE.SphereGeometry(1, 24, 24);
  const octa = new THREE.OctahedronGeometry(1, 0);
  for (let i = 0; i < nodeCount; i++) {
    // Fibonacci sphere distribution for an even, deliberate layout
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    const R = 2.0 + (i % 3) * 0.28;
    const p = new THREE.Vector3(Math.cos(th) * rad * R, y * R * 0.82, Math.sin(th) * rad * R);
    nodes.push(p);
    const kind = i % 4;
    const mesh = new THREE.Mesh(kind === 1 ? octa : sphere, kind === 0 ? brandMat : kind === 3 ? accentMat : kind === 1 ? metal : darkMetal);
    mesh.scale.setScalar(kind === 1 ? 0.16 : kind === 0 ? 0.085 : 0.065);
    mesh.position.copy(p);
    nodeGroup.add(mesh);
  }
  const linePts: number[] = [];
  nodes.forEach((a, i) => {
    // link to core surface and nearest neighbour
    const inner = a.clone().normalize().multiplyScalar(1.55);
    linePts.push(a.x, a.y, a.z, inner.x, inner.y, inner.z);
    let best = -1;
    let bd = Infinity;
    nodes.forEach((b, j) => {
      const d = a.distanceTo(b);
      if (j > i && d < bd) { bd = d; best = j; }
    });
    if (best >= 0) linePts.push(a.x, a.y, a.z, nodes[best]!.x, nodes[best]!.y, nodes[best]!.z);
  });
  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePts, 3));
  nodeGroup.add(new THREE.LineSegments(linkGeo, lineMat));
  root.add(nodeGroup);

  // Fine particles
  const count = small || opts.compact ? 160 : 320;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(2.2 + Math.random() * 2.2);
    pos.set([v.x, v.y * 0.8, v.z], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, pointMat);
  root.add(particles);

  // Lighting: neutral key plus restrained orange accent
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 5);
  const warm = new THREE.PointLight(0xf36b3f, 26, 14);
  warm.position.set(3.2, -1.6, 3);
  const rim = new THREE.PointLight(0x8a7bff, 0, 14);
  rim.position.set(-3.5, 2, -2);
  scene.add(key, warm, rim);

  const applyTheme = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    const c = dark ? palette.dark : palette.light;
    metal.color.setHex(c.metal);
    darkMetal.color.setHex(dark ? 0x56627a : c.dark);
    brandMat.color.setHex(c.brand);
    brandMat.emissive.setHex(c.brand);
    accentMat.color.setHex(c.accent);
    accentMat.emissive.setHex(c.accent);
    lineMat.color.setHex(c.line);
    pointMat.color.setHex(c.particle);
    scene.environmentIntensity = c.env;
    renderer.toneMappingExposure = dark ? 1.15 : 1.0;
    rim.intensity = dark ? 18 : 0;
    warm.color.setHex(c.brand);
    render();
  };

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the full structure in view on narrow canvases
    camera.position.z = (opts.compact ? 10 : 9.6) * Math.max(1, 1.05 / camera.aspect);
    camera.updateProjectionMatrix();
    render();
  };

  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
    target.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
  };

  let t = 0;
  let last = performance.now();
  function render() {
    root.rotation.y = t * 0.12 + 0.5;
    root.rotation.x = 0.18 + Math.sin(t * 0.2) * 0.04;
    core.rotation.y = -t * 0.2;
    core.rotation.x = t * 0.08;
    shell.rotation.y = t * 0.05;
    rings.rotation.z = t * 0.04;
    particles.rotation.y = -t * 0.02;
    renderer.render(scene, camera);
  }

  let raf = 0;
  let visible = true;
  // Adaptive quality: on slow devices drop the pixel ratio and halve the frame rate.
  let frames = 0;
  let slowMs = 0;
  let lowPower = false;
  let skip = false;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const raw = now - last;
    if (lowPower && (skip = !skip)) return;
    const dt = Math.min(raw / 1000, 0.05);
    last = now;
    t += dt;
    if (!lowPower && frames < 30) {
      frames++;
      if (frames > 5) slowMs += raw;
      if (frames === 30 && slowMs / 25 > 40) {
        lowPower = true;
        renderer.setPixelRatio(1);
        resize();
      }
    }
    scene.rotation.y += (target.x - scene.rotation.y) * 0.04;
    scene.rotation.x += (target.y - scene.rotation.x) * 0.04;
    render();
  };
  const start = () => {
    if (opts.reducedMotion || raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const io = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(host);
  const onVis = () => (document.hidden ? stop() : start());
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const mo = new MutationObserver(applyTheme);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.addEventListener("visibilitychange", onVis);
  if (!opts.reducedMotion) window.addEventListener("pointermove", onPointer, { passive: true });

  resize();
  applyTheme();
  start();

  return () => {
    stop();
    io.disconnect();
    ro.disconnect();
    mo.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onPointer);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
    });
    [metal, darkMetal, brandMat, accentMat, lineMat, pointMat].forEach((m) => m.dispose());
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}
