'use strict';

// Positions of the 277 cases are illustrative. Gold identifies the 39
// cases with ambiguous event records in the experiment (arXiv 2511.10853).
(() => {
  const hero = document.querySelector('.hero');
  const canvas = document.getElementById('orbit');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const controls = hero.querySelector('.particle-controls');
  const motion = document.getElementById('motion');
  const caption = document.getElementById('view-caption');
  const buttons = [...controls.querySelectorAll('[data-view]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 785px)');
  const root = document.documentElement;
  const TAU = Math.PI * 2;
  const COUNT = 277, AMBIGUOUS = 39;
  // Coordinates match the original 1983 × 793 lake illustration.
  const origin = 1983 * .4, width = 1983 - origin, height = 793;
  const centerX = 1441, centerY = 280;
  const ice = '#97e6ff', honey = '#ffc272';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ease = t => t * t * t * (10 + t * (-15 + t * 6));
  let seed = 32548;
  function random() {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  }

  // Pre-render small light sources. Sharing these avoids one gradient per dot per frame.
  function makeGlow(rgb) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 96;
    const c = tile.getContext('2d');
    const gradient = c.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [stop, alpha] of [[0, 1], [.12, .77], [.26, .36], [.5, .115], [1, 0]]) {
      gradient.addColorStop(stop, 'rgba(' + rgb + ',' + alpha + ')');
    }
    c.fillStyle = gradient;
    c.fillRect(0, 0, 96, 96);
    return tile;
  }
  const coolGlow = makeGlow('55,183,255');
  const warmGlow = makeGlow('255,156,44');
  function glow(context, sprite, x, y, radius, strength) {
    context.globalAlpha = clamp(strength);
    context.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
  }
  function point(context, x, y, r, color, opacity) {
    context.fillStyle = color;
    context.globalAlpha = clamp(opacity);
    context.beginPath();
    context.arc(x, y, r, 0, TAU);
    context.fill();
  }

  // The initials are sampled along strokes, so the signature needs no installed font.
  function monogram() {
    const points = [];
    function line(x, y, u, v, n) {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        points.push([x + t * (u - x), y + t * (v - y)]);
      }
    }
    for (let i = 0; i < 106; i++) {
      const t = -.60 - i / 105 * (TAU - 1.38);
      points.push([-80 + 73 * Math.cos(t), 85 * Math.sin(t)]);
    }
    line(-28, 60, -28, 8, 14);
    line(-61, 7, -5, 7, 14);
    line(-20, -48, -20, -80, 7);
    line(17, -80, 148, 80, 52);
    line(147, -80, 17, 80, 52);
    for (const y of [-80, 80]) {
      line(1, y, 37, y, 8);
      line(128, y, 164, y, 8);
    }
    return points;
  }

  function globe(i, n, radius) {
    const y = 1 - 2 * (i + .5) / n;
    const r = radius * Math.sqrt(1 - y * y);
    const a = i * 2.39996323 + (random() - .5) * .094;
    return [r * Math.cos(a), radius * y, r * Math.sin(a)];
  }
  const initials = monogram();
  const nodes = Array.from({length: COUNT}, (_, i) => {
    const id = i * 89 % COUNT;
    const gold = id < AMBIGUOUS;
    const [gx, gy] = initials[i * 103 % COUNT];
    const pos = globe(i, COUNT, 180 + random() * 42);
    const angle = (id - AMBIGUOUS) / (COUNT - AMBIGUOUS) * TAU;
    return {
      gold, pos, phase: random() * TAU,
      inner: gold ? globe(id, AMBIGUOUS, 96 + random() * 17) : null,
      angle, band: 186 + random() * 100, radius: 2.4 + random() * 1.5,
      gx: gx + 1.9 * (random() - .5), gy: gy + 1.9 * (random() - .5),
      x: 0, y: 0, z: 0
    };
  });

  // Compute a sparse mesh in model space once. Rotation and perspective keep
  // the same local neighbors together, even across the silhouette of the globe.
  function mesh(group, position) {
    const edges = [];
    for (let i = 0; i < group.length; i++) {
      const a = group[i];
      const distances = group.map((b, k) => {
        const dx = a[position][0] - b[position][0];
        const dy = a[position][1] - b[position][1];
        const dz = a[position][2] - b[position][2];
        return {k, d: dx * dx + dy * dy + dz * dz};
      });
      distances.sort((u, v) => u.d - v.d);
      for (const {k} of distances.slice(1, 6)) {
        if (k <= i) continue;
        edges.push({a, b: group[k], pulse: random(), speed: .44 + random() * .5});
      }
    }
    return edges;
  }
  const connections = mesh(nodes, 'pos');
  const core = mesh(nodes.filter(p => p.gold), 'inner');
  const dust = Array.from({length: 1650}, (_, i) => ({
    phase: random() * TAU,
    r: (i % 3 ? 319 : 277) + (random() + random() - 1) * 53,
    h: (random() + random() - 1) * (i % 7 ? 17 : 60),
    size: .6 + random() * 1.9,
    alpha: .24 + random() * .75
  }));
  const sky = Array.from({length: 215}, () => ({
    x: 840 + random() * 1145, y: 8 + random() * 407,
    size: .65 + random() * 1.8, phase: random() * TAU
  }));

  let paused = reduced.matches;
  try { paused ||= localStorage.getItem('gerui-motion') === 'off'; } catch {}
  let clock = 0, yaw = .55, pitch = -.23, spin = 0, tilt = 0;
  let over = false, pointerX = 0, pointerY = 0, proximity = 0;
  let drag = null, wave = -10;
  let selected = 0;
  let intro = !paused && window.scrollY < 80;
  const weights = intro ? [0, 0, 1] : [1, 0, 0];
  let from = weights.slice(), start = intro ? 1.35 : -2;
  let visible = true, request = 0, previous = 0;
  let pixelScale = 1;
  let shade;

  function choose(index) {
    intro = false;
    selected = index;
    start = clock;
    from = weights.slice();
    wave = clock;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
    caption.textContent = buttons[selected].dataset.note;
    if (paused) {
      start = clock - 2;
      wave = -10;
      paint();
    }
  }

  function project(dt) {
    const raw = clamp((clock - start) / 1.55);
    const progress = ease(raw);
    if (intro && raw === 1) intro = false;
    for (let i = 0; i < 3; i++) weights[i] = from[i] * (1 - progress) + (i === selected ? progress : 0);
    const [network, focus, sign] = weights;
    const turn = 1 - Math.exp(-4 * dt);
    proximity += ((over ? 1 : 0) - proximity) * turn;
    const pointerTilt = over ? clamp(pointerY / 600, -.42, .42) : 0;
    if (!drag) {
      yaw += (.194 + spin) * dt;
      spin *= Math.exp(-3.2 * dt);
      tilt *= Math.exp(-2.5 * dt);
      pitch += (-.23 + pointerTilt + tilt - pitch) * turn;
    }
    const a = yaw + Math.sin(clock * .41) * .12;
    const cs = Math.cos(a), sn = Math.sin(a), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const spread = Math.sin(progress * Math.PI) * (1 - from[selected]);
    const ringAngle = -.32 + Math.sin(clock * .38) * .075;
    const cr = Math.cos(ringAngle), sr = Math.sin(ringAngle);
    for (const p of nodes) {
      const [u, v, w] = p.pos;
      const amp = 1 + .033 * Math.sin(clock * 1.1 + p.phase);
      let x = u * network * amp;
      let y = v * network * amp;
      let z = w * network * amp;
      if (p.gold && focus > 0) {
        x += p.inner[0] * focus;
        y += p.inner[1] * focus;
        z += p.inner[2] * focus;
      }
      const ax = x * cs + z * sn;
      const az = z * cs - x * sn;
      x = ax;
      z = az * cp + y * sp;
      y = y * cp - az * sp;
      if (!p.gold && focus > 0) {
        const t = p.angle + yaw * 1.5 + clock * (p.band / 1000);
        const rx = p.band * Math.cos(t), rz = p.band * Math.sin(t);
        const ry = rz * (.31 + sp * .22) + 12 * Math.sin(p.phase + clock * .8);
        x += (rx * cr - ry * sr) * focus;
        y += (rx * sr + ry * cr) * focus;
        z += rz * .67 * focus;
      }
      const pulse = Math.sin(clock * 1.16 + p.phase);
      x += (p.gx + 1.6 * pulse) * sign + spread * 64 * Math.sin(p.phase + clock * 1.7);
      y += (p.gy + 1.6 * Math.cos(p.phase + clock)) * sign + spread * 54 * Math.cos(p.phase + clock * 1.7);
      z += sign * (6 * pulse + 6) + spread * 80 * Math.sin(p.phase);
      const perspective = 850 / (850 - z);
      x *= perspective;
      y *= perspective;
      const d = Math.hypot(x - pointerX, y - pointerY);
      const field = proximity * Math.max(0, 1 - d / 134) ** 2 * (1 - sign * .84);
      x += (pointerX - x) * field * .94;
      y += (pointerY - y) * field * .94;
      const waveDist = (clock - wave) * 365 - Math.hypot(x, y);
      const ripple = Math.max(0, 1 - Math.abs(waveDist) / 64);
      p.x = centerX + x * (1 + ripple * .09);
      p.y = centerY + y * (1 + ripple * .09);
      p.z = z;
      p.light = .58 + .33 * z / 220 + sign * .24 + .45 * field + ripple * .4;
      p.size = (p.radius + (p.gold ? 1.33 : 0)) * perspective * (1 + .1 * pulse + field * .6 + ripple * .5);
    }
  }

  function drawSky() {
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(origin, 0, width, height);
    ctx.fillStyle = shade;
    ctx.fillRect(centerX - 350, centerY - 350, 700, 700);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = '#b6e7ff';
    for (const star of sky) {
      const phase = clock * .75 + star.phase;
      ctx.globalAlpha = .34 + Math.sin(phase) * .27;
      ctx.fillRect(star.x + Math.sin(phase * .24) * 6, star.y + Math.cos(phase * .33) * 12, star.size, star.size);
    }
    // The reflection is confined to the patch of water beneath the constellation.
    for (let i = 0; i < 68; i++) {
      const phase = i * 9.9 + clock * 2.3;
      const x = 1436 + 80 * Math.cos(i * 33) + 14 * Math.sin(phase);
      ctx.fillStyle = (i % 5 || weights[1] > .5) ? '#ffa44d' : '#57cfff';
      ctx.globalAlpha = .21 + .19 * Math.sin(phase);
      ctx.fillRect(x, 621 + i * 2.25, 16 + 14 * Math.cos(phase), 1.55);
    }
  }

  function drawDust() {
    // Two oblique belts, each with its own orbital plane and differential rotation.
    const n = compact.matches ? 760 : dust.length;
    const signature = weights[2];
    for (let j = 0; j < 2; j++) {
      const angle = (j === 0 ? -.36 : .83) + .12 * Math.sin(clock * .34 + j) + pitch * .07;
      const c = Math.cos(angle), s = Math.sin(angle);
      ctx.fillStyle = j === 0 ? '#62cfff' : '#ffb775';
      for (let i = 0; i < n; i++) {
        if ((i % 3 === 0) !== (j === 1)) continue;
        const part = dust[i];
        const t = part.phase + (j === 0 ? 1 : -1) * clock * .52 * (307 / part.r) ** 1.5 + .3 * yaw;
        const x = part.r * Math.cos(t), z = part.r * Math.sin(t);
        const y = z * (j === 0 ? .25 : .38) + part.h + 8 * Math.cos(t * 3 + clock);
        const inner = x * x + y * y < 220 * 220;
        const attenuation = inner ? (z < 0 ? .06 : .63 - .51 * signature) : 1;
        const bright = .65 + .35 * Math.cos(t * 4 - clock * .78);
        const size = part.size * pixelScale * (1 + .16 * Math.sin(t));
        ctx.globalAlpha = clamp(attenuation * bright * part.alpha);
        ctx.fillRect(centerX + x * c - y * s, centerY + x * s + y * c, size, size);
      }
      // A moving arc traces the near and far sides of each band of dust.
      const direction = j === 0 ? 1 : -1;
      const lead = (j === 0 ? .27 : 3.4) + direction * clock * (j === 0 ? .63 : .46) + yaw * .3;
      const radius = j === 0 ? 324 : 277;
      const length = 48;
      ctx.lineWidth = 1.35 * pixelScale;
      ctx.strokeStyle = j === 0 ? ice : honey;
      let lastX, lastY;
      for (let i = length; i >= 0; i--) {
        const t = lead - direction * i * .025;
        const x = radius * Math.cos(t), z = radius * Math.sin(t);
        const y = z * (j === 0 ? .25 : .38);
        const X = centerX + x * c - y * s, Y = centerY + x * s + y * c;
        const light = z > 0 ? 1 - .57 * signature : .1 + .78 * clamp((Math.hypot(x,y) - 175) / 95);
        if (i < length) {
          ctx.globalAlpha = .76 * light * (1 - i / length) ** 2;
          ctx.beginPath();
          ctx.moveTo(lastX, lastY);
          ctx.lineTo(X,Y);
          ctx.stroke();
        }
        if (i === 0) {
          glow(ctx, j === 0 ? coolGlow : warmGlow, X, Y, 26 * pixelScale, light);
          point(ctx, X, Y, 2.9 * pixelScale, '#fffbea', light);
        }
        lastX = X;
        lastY = Y;
      }
    }
  }

  function drawLinks(edges, amount, isCore) {
    if (amount < .02) return;
    ctx.lineWidth = (isCore ? 1.65 : 1.1) * pixelScale;
    for (const edge of edges) {
      const {a, b} = edge;
      const depth = clamp(.52 + (a.z + b.z) / 800);
      const warm = isCore || (a.gold && b.gold);
      ctx.strokeStyle = warm ? honey : ice;
      ctx.globalAlpha = amount * (.06 + .29 * depth * depth);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      if (edge.pulse < (isCore ? .86 : .96)) continue;
      const t = (edge.pulse * 193 + clock * edge.speed) % 1;
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * t;
      glow(ctx, warm ? warmGlow : coolGlow, x, y, 10 * pixelScale, Math.sin(t * Math.PI) * amount * .86);
    }
  }

  function paint(dt = 0) {
    project(dt);
    const [network, focus, sign] = weights;
    drawSky();
    glow(ctx, coolGlow, centerX, centerY, 319, .12 + .07 * network);
    glow(ctx, warmGlow, centerX, centerY, 180, focus * .28);
    drawDust();
    drawLinks(connections, network * network, false);
    drawLinks(core, focus * focus, true);
    for (const p of nodes) {
      const light = clamp(p.light) * (p.gold ? 1 : 1 - .45 * focus);
      const size = p.size * pixelScale * (p.gold ? 1 + .53 * focus : 1 - .23 * focus) * (1 - sign * .15);
      const halo = p.gold ? warmGlow : coolGlow;
      glow(ctx, halo, p.x, p.y, size * (p.gold ? 5.8 : 4.8), light * (.93 - sign * .51));
      point(ctx, p.x, p.y, size * .8, p.gold ? '#ffd889' : '#b4ecff', light);
      if (p.gold && p.z > -100) point(ctx, p.x, p.y, size * .36, '#fff8d4', light);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  function fit() {
    const ratio = Math.min(devicePixelRatio || 1, 1.75, 1540 / canvas.clientWidth);
    const w = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const h = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (w !== canvas.width || h !== canvas.height || !shade) {
      canvas.width = w;
      canvas.height = h;
      pixelScale = clamp(.75 * width / Math.max(1, canvas.clientWidth), 1, 1.58);
      ctx.setTransform(w / width, 0, 0, h / height, -origin * w / width, 0);
      shade = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 346);
      shade.addColorStop(0, '#031023f5');
      shade.addColorStop(.50, '#031025e8');
      shade.addColorStop(.68, '#082141a5');
      shade.addColorStop(.82, '#0d284928');
      shade.addColorStop(1, '#0e224100');
      paint();
    }
  }

  // Match the canvas to each cover's object-fit:cover crop, including on phones.
  const panes = [[66,51,220,14,249],[237,63,370,37,245],[382,79,488,60,242],[495,100,579,86,240]];
  const cards = [...document.querySelectorAll('.study summary')].map((host, index) => {
    const layer = document.createElement('canvas');
    layer.setAttribute('aria-hidden','true');
    host.appendChild(layer);
    const card = {host, layer, index, c: layer.getContext('2d'), visible: false, energy: 0, hot: false, time: 0};
    const engage = value => { card.hot = value; if (value) update(); };
    host.addEventListener('pointermove', event => {
      if (paused || event.pointerType !== 'mouse') return;
      const bounds = host.getBoundingClientRect();
      host.style.setProperty('--px', 100 * (event.clientX - bounds.left) / bounds.width + '%');
      host.style.setProperty('--py', 100 * (event.clientY - bounds.top) / bounds.height + '%');
      if (!card.hot) engage(true);
    }, {passive: true});
    host.addEventListener('pointerleave', () => { card.hot = false; });
    host.addEventListener('focus', () => engage(true));
    host.addEventListener('blur', () => { card.hot = false; });
    return card;
  });

  function drawCard(card, dt) {
    const {c, layer, index} = card;
    if (!c || !layer.width || !layer.height) return;
    c.clearRect(-80, -100, 800, 560);
    card.energy += ((card.hot ? 1 : 0) - card.energy) * (1 - Math.exp(-5 * dt));
    const entry = clamp((5.2 - card.time) / 1.7);
    card.time += dt;
    card.phase = (card.phase || 0) + Math.max(entry, card.energy) * dt;
    const clock = card.phase;
    const strength = .64 + .36 * card.energy;
    c.globalCompositeOperation = 'lighter';
    if (index === 0) {
      // A flock converging along three spiral arms.
      for (let i = 0; i < 154; i++) {
        const u = (i * .61803 + clock * (.13 + .015 * (i % 3))) % 1;
        const angle = 2.3 + u * 5.45 + i % 3 * TAU / 3;
        const r = (1 - u) * (290 + 43 * Math.cos(i * 15)) + 9;
        const x = 317 + Math.cos(angle) * r * 1.15;
        const y = 131 + Math.sin(angle) * r * .55;
        const power = Math.sin(u * Math.PI) * strength;
        if (i % 8 === 0) glow(c, warmGlow, x, y, 16, power);
        point(c, x, y, i % 8 === 0 ? 2.25 : 1.34, '#ffeab1', power);
      }
    } else if (index === 1) {
      // One signal passes through a sequence of offset glass planes.
      panes.forEach(([x0, y0, x1, y1, base], i) => {
        const u = (clock * .24 + 1 - i * .115) % 1;
        const power = Math.sin(Math.PI * u) * strength;
        const left = y0 + (base - y0) * u;
        const right = y1 + (base - y1) * u;
        c.globalAlpha = .68 * power;
        c.strokeStyle = '#9dfaff';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(x0, left);
        c.lineTo(x1, right);
        c.stroke();
        const t = (u * 1.9) % 1;
        glow(c, coolGlow, x0 + t * (x1 - x0), left + t * (right - left), 27, power);
        for (let n = 0; n < 14; n++) {
          const f = (n * .643 + u * .32) % 1;
          const x = x0 + f * (x1 - x0);
          const y = left + f * (right - left) - (n * 7 % 35);
          point(c, x, y, 1.2, '#c2fcff', .78 * power);
        }
      });
    } else {
      // Alternating pulses link the two figures without altering either portrait.
      for (let i = 0; i < 2; i++) {
        const phase = (clock * .265 + i * .5) % 1;
        const t = i === 0 ? phase : 1 - phase;
        const x = 128 + t * 192;
        const y = 197 - 115 * t - Math.sin(t * Math.PI) * (i === 0 ? 58 : 23);
        const color = i === 0 ? coolGlow : warmGlow;
        glow(c, color, x, y, 21, strength);
        point(c, x, y, 2.4, '#fffbe8', strength);
        for (let n = 1; n < 56; n++) {
          const f = t + (i === 0 ? -1 : 1) * n * .005;
          if (f <= 0 || f >= 1) continue;
          const shift = Math.cos(n * 45 + clock * 2) * n * .09;
          const yy = 197 - 115 * f - Math.sin(f * Math.PI) * (i === 0 ? 58 : 23);
          point(c, 128 + f * 192, yy + shift, 1.6, i === 0 ? '#9ee5ff' : '#ffca84', strength * (1 - n / 56));
        }
      }
    }
  }

  function fitCard(card) {
    if (!card.c) return;
    const {layer, c} = card;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    layer.width = Math.max(1, Math.round(layer.clientWidth * ratio));
    layer.height = Math.max(1, Math.round(layer.clientHeight * ratio));
    const scale = Math.max(layer.width / 640, layer.height / 360);
    c.setTransform(scale, 0, 0, scale, (layer.width - 640 * scale) / 2, (layer.height - 360 * scale) / 2);
    drawCard(card, 0);
  }

  // After one pass, the covers stay still until the visitor selects one.
  function moving(card) {
    return card.visible && (card.hot || card.energy > .01 || card.time < 5.2);
  }
  function animate(now) {
    request = requestAnimationFrame(animate);
    const delta = now - previous;
    if (delta < (compact.matches ? 32 : 22)) return;
    const dt = Math.min(delta / 1000, .07);
    previous = now;
    clock += dt;
    if (visible) paint(dt);
    for (const card of cards) if (moving(card)) drawCard(card, dt);
    if (!visible && !cards.some(moving)) update();
  }
  function update() {
    cancelAnimationFrame(request);
    const running = !paused && !document.hidden && !document.querySelector('dialog[open]') &&
                    (visible || cards.some(moving));
    motion.title = paused ? 'Play animation' : 'Pause animation';
    motion.setAttribute('aria-label', motion.title);
    motion.classList.toggle('paused', paused);
    root.classList.toggle('motion-running', running);
    if (running) {
      previous = performance.now();
      request = requestAnimationFrame(animate);
    }
  }
  function setPaused(value) {
    paused = value;
    if (paused) {
      clearPointer();
      if (intro) choose(0);
    }
    update();
  }
  function clearPointer() {
    over = false;
    drag = null;
    hero.removeAttribute('data-orb');
  }
  function locate(event) {
    const bounds = canvas.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) * width / bounds.width + origin - centerX;
    pointerY = (event.clientY - bounds.top) * height / bounds.height - centerY;
    over = Math.hypot(pointerX, pointerY) < 260 && !event.target.closest('a,button,.particle-controls,.intro-text,.intro-name,.headshot');
    if (!drag) {
      if (over && !paused) hero.dataset.orb = 'hover';
      else hero.removeAttribute('data-orb');
    }
  }
  hero.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary || paused) return;
    locate(event);
    if (!over) return;
    hero.setPointerCapture(event.pointerId);
    hero.dataset.orb = 'drag';
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY, moved: false};
    wave = clock;
  });
  hero.addEventListener('pointermove', event => {
    if (paused || !event.isPrimary || (event.pointerType !== 'mouse' && !drag)) return;
    locate(event);
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    yaw += dx * .011;
    pitch = clamp(pitch - dy * .009, -1.15, 1.15);
    spin = clamp(dx * .08, -1.4, 1.4);
    tilt = pitch;
    drag.x = event.clientX;
    drag.y = event.clientY;
  }, {passive: true});
  hero.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return;
    if (!drag.moved) choose((selected + 1) % buttons.length);
    clearPointer();
  });
  hero.addEventListener('pointercancel', clearPointer);
  hero.addEventListener('lostpointercapture', clearPointer);
  hero.addEventListener('pointerleave', () => { if (!drag) clearPointer(); });
  buttons.forEach((button, index) => button.addEventListener('click', () => choose(index)));
  motion.addEventListener('click', () => {
    setPaused(!paused);
    try { localStorage.setItem('gerui-motion', paused ? 'off' : 'on'); } catch {}
  });
  reduced.addEventListener('change', event => { if (event.matches) setPaused(true); });
  document.addEventListener('visibilitychange', update);
  const dialogs = new MutationObserver(update);
  document.querySelectorAll('dialog').forEach(d => dialogs.observe(d, {attributes: true, attributeFilter: ['open']}));
  const resize = () => {
    fit();
    cards.forEach(fitCard);
  };
  if ('ResizeObserver' in window) {
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    cards.forEach(card => sizeObserver.observe(card.host));
  } else {
    window.addEventListener('resize', resize);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) visible = entry.isIntersecting;
        else cards.find(card => card.host === entry.target).visible = entry.isIntersecting;
      }
      update();
    });
    observer.observe(hero);
    cards.forEach(card => observer.observe(card.host));
  } else {
    cards.forEach(card => { card.visible = true; });
  }
  controls.hidden = false;
  root.classList.add('motion-on');
  resize();
  update();
})();
