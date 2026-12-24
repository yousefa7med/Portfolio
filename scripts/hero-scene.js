export async function initHeroScene() {
  const canvas = document.querySelector('[data-hero-canvas]');
  if (!canvas) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let THREE;
  try {
    THREE = await import(
      'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js'
    );
  } catch {
    // Graceful fallback if Three.js CDN is unreachable
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    });
  } catch {
    // Graceful WebGL fallback
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 14;

  const isCompact = window.innerWidth < 768;
  const count = isCompact ? 55 : 110;

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const isLight =
    document.documentElement.getAttribute('data-theme') === 'light';

  // Use a darker cyan in light mode so the points remain visible.
  const cyanDark = new THREE.Color('#22D3EE');
  const cyanLight = new THREE.Color('#0E7490');
  const coral = new THREE.Color('#FF5436');
  const boneLight = new THREE.Color('#39ae93');
  const boneDark = new THREE.Color('#F4F1EA');

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;

    positions[i3] = (Math.random() - 0.5) * 20;
    positions[i3 + 1] = (Math.random() - 0.5) * 12;
    positions[i3 + 2] = (Math.random() - 0.5) * 6;

    const palettePick =
      i % 7 === 0
        ? coral
        : i % 3 === 0
          ? (isLight ? cyanLight : cyanDark)
          : (isLight ? boneLight : boneDark);

    colors[i3] = palettePick.r;
    colors[i3 + 1] = palettePick.g;
    colors[i3 + 2] = palettePick.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: isCompact ? 0.08 : 0.095,
    vertexColors: true,
    transparent: true,
    opacity: isLight ? 0.5 : 0.55
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // Subtle spatial wireframe node cluster on the right (behind portrait)
  const wireGeo = new THREE.IcosahedronGeometry(3.4, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: isLight ? 0x0e7490 : 0x22d3ee,
    wireframe: true,
    transparent: true,
    opacity: isLight ? 0.38 : 0.08
  });

  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  wireMesh.position.set(isCompact ? 0 : 4.2, 0, -2);
  scene.add(wireMesh);

  function applyThemeColors(light) {
    wireMat.color.set(0x22d3ee);
    wireMat.opacity = light ? 0.38 : 0.18;

    const colorAttr = geometry.attributes.color;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      const pick =
        i % 7 === 0
          ? coral
          : i % 3 === 0
            ? (light ? cyanLight : cyanDark)
            : (light ? boneLight : boneDark);

      colorAttr.setX(i3, pick.r);
      colorAttr.setY(i3, pick.g);
      colorAttr.setZ(i3, pick.b);
    }

    colorAttr.needsUpdate = true;
  }

  applyThemeColors(isLight);

  const themeObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (
        mutation.type === 'attributes' &&
        mutation.attributeName === 'data-theme'
      ) {
        const nextLight =
          document.documentElement.getAttribute('data-theme') === 'light';

        material.opacity = nextLight ? 0.5 : 0.55;
        applyThemeColors(nextLight);
      }
    }
  });

  themeObserver.observe(document.documentElement, { attributes: true });

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;

    const width = parent.clientWidth || window.innerWidth;
    const height = parent.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);

    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (prefersReduced) {
    renderer.render(scene, camera);
    return;
  }

  let pointerX = 0;
  let pointerY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.4;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    },
    { passive: true }
  );

  let isHeroVisible = true;
  const heroSection = document.getElementById('hero');

  if (heroSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );

    observer.observe(heroSection);
  }

  let rafId = 0;
  const clock = new THREE.Clock();

  function animate() {
    rafId = window.requestAnimationFrame(animate);

    if (!isHeroVisible || document.hidden) return;

    const elapsed = clock.getElapsedTime();

    points.rotation.y = elapsed * 0.03 + pointerX * 0.25;
    points.rotation.x = pointerY * 0.18;

    wireMesh.rotation.y = elapsed * 0.06;
    wireMesh.rotation.x = elapsed * 0.03;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('pagehide', () => {
    window.cancelAnimationFrame(rafId);
    themeObserver.disconnect();
    geometry.dispose();
    material.dispose();
    wireGeo.dispose();
    wireMat.dispose();
    renderer.dispose();
  });
}