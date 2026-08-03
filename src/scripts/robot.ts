/**
 * 3D homepage robot — lazy-loaded Three.js after idle.
 * Preserves existing animation behavior; skips mobile and reduced-motion.
 */
function shouldRun(): boolean {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.innerWidth <= 1024) return false;
  return true;
}

function scheduleInit(fn: () => void): void {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(fn, { timeout: 2500 });
  } else {
    setTimeout(fn, 1);
  }
}

async function startRobot(): Promise<void> {
  if (!shouldRun()) return;

  const wrap = document.getElementById('robot-wrap');
  const canvas = document.getElementById('robot-canvas') as HTMLCanvasElement | null;
  if (!wrap || !canvas) return;

  const THREE = await import('three');

  let w = wrap.clientWidth;
  let h = wrap.clientHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(0, 0, 6.4);

  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const dir = new THREE.DirectionalLight(0xffffff, 0.9);
  dir.position.set(3, 5, 4);
  scene.add(dir);
  const pt = new THREE.PointLight(0x3b82f6, 0.9, 20);
  pt.position.set(-2, 1, 3);
  scene.add(pt);

  const matWhite = new THREE.MeshStandardMaterial({ color: 0xeef3fb, metalness: 0.35, roughness: 0.5 });
  const matNavy = new THREE.MeshStandardMaterial({ color: 0x243e8f, metalness: 0.45, roughness: 0.45 });
  const matGlow = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.0, roughness: 0.3 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xd61f4b, emissive: 0xd61f4b, emissiveIntensity: 0.5, roughness: 0.4 });

  const robot = new THREE.Group();
  const head = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 1.8), matWhite);
  robot.add(head);
  const face = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.2, 0.12), matNavy);
  face.position.set(0, 0.05, 0.92);
  robot.add(face);
  const eyeG = new THREE.SphereGeometry(0.18, 18, 18);
  const eyeL = new THREE.Mesh(eyeG, matGlow);
  eyeL.position.set(-0.42, 0.18, 1.0);
  robot.add(eyeL);
  const eyeR = new THREE.Mesh(eyeG, matGlow);
  eyeR.position.set(0.42, 0.18, 1.0);
  robot.add(eyeR);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.09, 0.09), matGlow);
  mouth.position.set(0, -0.32, 1.0);
  robot.add(mouth);
  const earGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.32, 18);
  const earL = new THREE.Mesh(earGeo, matNavy);
  earL.rotation.z = Math.PI / 2;
  earL.position.set(-1.22, 0, 0);
  robot.add(earL);
  const earR = earL.clone();
  earR.position.set(1.22, 0, 0);
  robot.add(earR);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 12), matNavy);
  stick.position.set(0, 1.2, 0);
  robot.add(stick);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), matRed);
  bulb.position.set(0, 1.55, 0);
  robot.add(bulb);
  scene.add(robot);

  let scrollN = 0;
  function onScroll() {
    const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
    scrollN = window.scrollY / max;
    wrap.style.transform = `translateY(${Math.min(70, window.scrollY * 0.06)}px)`;
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  let mx = 0;
  let my = 0;
  window.addEventListener('mousemove', (e) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
  });
  window.addEventListener('resize', () => {
    w = wrap.clientWidth;
    h = wrap.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });

  let paused = document.hidden;
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
  });

  const clock = new THREE.Clock();
  function loop() {
    requestAnimationFrame(loop);
    if (paused) return;
    const t = clock.getElapsedTime();
    robot.position.y = Math.sin(t * 1.4) * 0.12;
    const tx = 0.15 + scrollN * 0.55;
    const ty = Math.sin(t * 0.6) * 0.25 + mx * 0.5;
    robot.rotation.x += (tx - robot.rotation.x) * 0.06;
    robot.rotation.y += (ty - robot.rotation.y) * 0.06;
    matGlow.emissiveIntensity = 0.9 + Math.sin(t * 3) * 0.3;
    matRed.emissiveIntensity = 0.4 + Math.abs(Math.sin(t * 2)) * 0.6;
    camera.position.x += (mx * 0.6 - camera.position.x) * 0.05;
    camera.position.y += (-my * 0.4 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  loop();
}

if (shouldRun()) {
  scheduleInit(() => {
    startRobot().catch(() => {
      /* Three.js optional — homepage works without robot */
    });
  });
}
