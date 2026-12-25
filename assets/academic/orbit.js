// Positions use the source artwork's 1983 × 793 coordinates so light stays
// registered to the sky and the reflected highlights at every viewport size.
(() => {
  const canvas = document.querySelector('#orbit');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hero = document.querySelector('.hero');
  const control = document.querySelector('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  const center = { x: 1441, y: 280 };
  const brightPoints = [[1233, 189], [1598, 104], [1641, 337], [1293, 439], [1399, 496]];
  const orbits = [
    { a: 374, b: 89, angle: -.32, speed: .23 },
    { a: 294, b: 159, angle: .64, speed: -.27 },
    { a: 311, b: 130, angle: -.94, speed: .18 },
    { a: 257, b: 210, angle: .37, speed: -.33 },
    { a: 270, b: 214, angle: -.27, speed: .28 }
  ];
  const stars = Array.from({length: 125}, () => ({
    x: 780 + Math.random() * 1210,
    y: 35 + Math.random() * 360,
    radius: .4 + Math.random() * 1.35,
    phase: Math.random() * tau
  }));
  let elapsed = 0;
  let lastFrame = 0;
  let request = null;
  let visible = true;
  let paused = reduced.matches;
  let pointerX = 0;
  let pointerY = 0;
  let tiltX = 0;
  let tiltY = 0;
  try {
    if (localStorage.getItem('gerui-motion') === 'off') paused = true;
  } catch {}

  function glow(x, y, size, intensity) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
    gradient.addColorStop(0, 'rgba(255,246,208,' + intensity + ')');
    gradient.addColorStop(.22, 'rgba(255,192,103,' + intensity * .55 + ')');
    gradient.addColorStop(1, 'rgba(247,147,41,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(x - size, y - size, size * 2, size * 2);
  }

  function trace(track, index) {
    const angle = track.angle + tiltX * .045;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const phase = elapsed * track.speed + 1.7 * index;
    const minor = track.b + tiltY * 9;
    function position(t) {
      const x = track.a * Math.cos(t);
      const y = minor * Math.sin(t);
      return [center.x + x * cos - y * sin, center.y + x * sin + y * cos];
    }
    const [x, y] = position(phase);
    const tail = Math.sign(track.speed) * .57;
    const [startX, startY] = position(phase - tail);
    const gradient = ctx.createLinearGradient(startX, startY, x, y);
    gradient.addColorStop(0, 'rgba(245,174,88,0)');
    gradient.addColorStop(1, 'rgba(255,241,203,.94)');
    ctx.beginPath();
    ctx.ellipse(center.x, center.y, track.a, minor, angle, phase - tail, phase, tail < 0);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.7;
    ctx.stroke();
    glow(x, y, 29, .95);
    ctx.fillStyle = '#fff6e1';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, tau);
    ctx.fill();
  }

  function paint() {
    ctx.clearRect(0, 0, 1983, 793);
    for (const star of stars) {
      const pulse = Math.sin(elapsed * .88 + star.phase);
      const y = star.y + Math.sin(star.phase + elapsed * .16) * 5;
      ctx.fillStyle = 'rgba(226,236,255,' + (.36 + pulse * .27) + ')';
      ctx.fillRect(star.x, y, star.radius, star.radius);
    }
    brightPoints.forEach(([x, y], i) => {
      glow(x, y, 62, .32 + Math.sin(elapsed * 1.45 + i * 2) * .25);
    });
    orbits.forEach(trace);
    // Short moving highlights follow the vertical band of reflected light.
    for (let i = 0; i < 48; i++) {
      const phase = i * 9.9 + elapsed * 1.75;
      const x = 1436 + 72 * Math.cos(i * 33) + 12 * Math.sin(phase);
      ctx.fillStyle = 'rgba(255,191,118,' + (.15 + .14 * Math.sin(phase)) + ')';
      ctx.fillRect(x, 621 + i * 3, 13 + 12 * Math.cos(phase), 1.45);
    }
  }

  function animate(now) {
    request = requestAnimationFrame(animate);
    if (now - lastFrame < 1000 / 32) return;
    elapsed += Math.min((now - lastFrame) / 1000, .08);
    lastFrame = now;
    tiltX += (pointerX - tiltX) * .05;
    tiltY += (pointerY - tiltY) * .05;
    paint();
  }

  function update() {
    cancelAnimationFrame(request);
    control.title = paused ? 'Play animation' : 'Pause animation';
    control.setAttribute('aria-label', control.title);
    control.classList.toggle('paused', paused);
    if (!paused && visible && !document.hidden) {
      lastFrame = performance.now();
      request = requestAnimationFrame(animate);
    }
  }

  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    ctx.setTransform(canvas.width / 1983, 0, 0, canvas.height / 793, 0, 0);
    paint();
  }

  control.hidden = false;
  control.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('gerui-motion', paused ? 'off' : 'on'); } catch {}
    update();
  });
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || paused) return;
    const bounds = hero.getBoundingClientRect();
    pointerX = 2 * (event.clientX - bounds.left) / bounds.width - 1;
    pointerY = 2 * (event.clientY - bounds.top) / bounds.height - 1;
  });
  hero.addEventListener('pointerleave', () => { pointerX = pointerY = 0; });
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      paused = true;
      update();
    }
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(hero);
  resize();
  update();
})();
