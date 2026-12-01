// Scene 1 to 2 as a real WebGL stage (APP-03): the six real Forge builds (/showcase screenshots) are
// screens in a curved bank in 3D space over the real creator footage. The camera dollies toward the bank
// as the visitor scrolls through the hero and leans a little with the pointer; each screen catches the
// red safelight. Loaded after first paint, only on desktop-class devices with WebGL and full motion; the
// CSS wall in HomeStage.astro is the fallback and the poster for everyone else.
// Added by hand, 2026-11-13: the build had shipped without the planned Three.js stage.
import {
  CanvasTexture, Color, Group, LinearFilter, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, SRGBColorSpace, TextureLoader, WebGLRenderer,
} from 'three';

const SHOTS = [
  'cold-cafe-cinematic-home', 'aerocraft-home', 'saltline-home',
  'harbor-home', 'cold-cafe-brew-home', 'cold-cafe-spline-home',
];

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(236,106,79,0.55)');
  grad.addColorStop(1, 'rgba(236,106,79,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

export function startStage(section) {
  const host = section.querySelector('[data-stage3d]');
  if (!host) return;
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return; // no WebGL: the CSS wall stays
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.dataset.engine = 'three';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  const bank = new Group();
  scene.add(bank);

  // A curved bank: two rows of three screens on an arc, facing the camera.
  const loader = new TextureLoader();
  // A bank to the right of the headline, angled toward the viewer (restored by the operator, 2026-11-16).
  const W = 1.3, H = 0.81, R = 4.6;
  SHOTS.forEach((name, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const angle = (col - 1) * 0.3;
    const tex = loader.load(`/showcase/${name}.jpg`);
    tex.colorSpace = SRGBColorSpace;
    tex.minFilter = LinearFilter;
    const screen = new Mesh(new PlaneGeometry(W, H), new MeshBasicMaterial({ map: tex, color: new Color(0.9, 0.86, 0.82) }));
    const bezel = new Mesh(new PlaneGeometry(W + 0.06, H + 0.06), new MeshBasicMaterial({ color: 0x0c0806 }));
    const glow = new Mesh(new PlaneGeometry(W * 1.9, H * 1.9), new MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false, opacity: 0.55 }));
    const unit = new Group();
    bezel.position.z = -0.01;
    glow.position.z = -0.05;
    unit.add(bezel, screen); // no glow plane behind the screens (operator: no glow)
    unit.position.set(Math.sin(angle) * R, (0.5 - row) * (H + 0.12), R - Math.cos(angle) * R);
    unit.rotation.y = -angle;
    unit.userData = { screen, phase: i * 0.7 };
    bank.add(unit);
  });
  bank.position.set(2.75, 0.05, 0);
  bank.rotation.y = -0.28;

  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Narrower windows see less of the scene sideways, so the bank slides right to stay clear of the copy
    // column (operator, 2026-11-16: it ran into the lead at 1280 x 720); wide screens keep the original place.
    bank.position.x = 2.75 + Math.max(0, 2.1 - camera.aspect) * 1.2;
  };
  size();
  addEventListener('resize', size, { passive: true });

  let px = 0, py = 0, tx = 0, ty = 0;
  section.addEventListener('pointermove', (e) => {
    const r = section.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  const progress = () => {
    const r = section.getBoundingClientRect();
    return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
  };

  let running = false, raf = 0, t0 = performance.now();
  const frame = (now) => {
    const t = (now - t0) / 1000;
    const p = progress();
    px += (tx - px) * 0.06;
    py += (ty - py) * 0.06;
    // The dolly: from a wide view toward the bank as the hero scrolls away.
    camera.position.set(0.2 + px * 0.25 + p * 1.6, 0.05 - py * 0.15, 7.6 - p * 3.0);
    camera.lookAt(1.25 + p * 1.1, 0.05, 0);
    for (const unit of bank.children) {
      const s = unit.userData.screen.material;
      const flicker = 0.9 + Math.sin(t * 1.3 + unit.userData.phase) * 0.04;
      s.color.setRGB(flicker, flicker * 0.96, flicker * 0.92);
    }
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([entry]) => {
    running = entry.isIntersecting;
    cancelAnimationFrame(raf);
    if (running) raf = requestAnimationFrame(frame);
  }).observe(section);

  section.classList.add('has-stage3d');
}
