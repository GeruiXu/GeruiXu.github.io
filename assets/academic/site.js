'use strict';

const root = document.documentElement;
const theme = document.querySelector('#theme');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#menu');
const home = document.querySelector('.home');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

function setTheme(mode) {
  root.dataset.theme = mode;
  theme.setAttribute('aria-label', mode === 'dark' ? 'Use light theme' : 'Use dark theme');
  if (home) drawGraphics();
}

function setupNavigation() {
  root.classList.add('enhanced');
  menuButton.hidden = false;
  theme.hidden = false;
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menuButton.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  theme.addEventListener('click', () => {
    const mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(mode);
    try { localStorage.setItem('gerui-theme', mode); } catch {}
  });
  const system = matchMedia('(prefers-color-scheme: dark)');
  setTheme(root.dataset.theme || (system.matches ? 'dark' : 'light'));
  if (!home) return;
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  function trackSection() {
    const atBottom = window.scrollY + innerHeight >= root.scrollHeight - 3;
    const current = atBottom ? sections.length - 1 :
      Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top < innerHeight * .32));
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  trackSection();
  addEventListener('scroll', trackSection, { passive: true });
  addEventListener('resize', trackSection);
}

function setupPublications() {
  const filters = document.querySelector('.filters');
  const papers = [...document.querySelectorAll('.paper')];
  const status = document.querySelector('#status');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const choice = event.target.closest('button');
    if (!choice) return;
    for (const button of filters.children) button.setAttribute('aria-pressed', String(button === choice));
    for (const paper of papers) {
      paper.hidden = choice.dataset.filter !== 'all' && choice.dataset.filter !== paper.dataset.topic;
    }
    const count = papers.filter(paper => !paper.hidden).length;
    status.textContent = count + (count === 1 ? ' publication shown' : ' publications shown');
  });
  if (!navigator.clipboard) return;
  for (const paper of papers) {
    const copy = paper.querySelector('.copy');
    copy.hidden = false;
    const [authors, venue] = paper.querySelectorAll('p');
    const title = paper.querySelector('h3 a');
    const year = paper.querySelector('time').textContent;
    const citation = authors.textContent + ' (' + year + '). ' + title.textContent + '. ' +
      venue.textContent + '. ' + title.href;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(citation);
        status.textContent = 'Citation copied for ' + title.textContent;
        copy.textContent = 'Copied';
        setTimeout(() => { copy.textContent = 'Copy citation'; }, 1800);
      } catch {
        window.prompt('Copy this citation', citation);
      }
    });
  }
}

const road = document.querySelector('#road');
const slider = document.querySelector('.controls input');
const clock = document.querySelector('#clock');
const play = document.querySelector('#play');
let frame = null;

function canvasContext(canvas, width, height) {
  const scale = Math.min(devicePixelRatio || 1, 3) * canvas.clientWidth / width;
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}

function drawContours() {
  const canvas = document.querySelector('.contours');
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const ctx = canvasContext(canvas, w, h);
  const gradient = ctx.createLinearGradient(w * .42, 0, w, 0);
  gradient.addColorStop(0, 'transparent');
  gradient.addColorStop(.5, getComputedStyle(root).getPropertyValue('--line').trim());
  gradient.addColorStop(1, 'transparent');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = .85;
  ctx.globalAlpha = .32;
  for (let i = 0; i < 37; i++) {
    const f = i / 36;
    ctx.beginPath();
    ctx.moveTo(w * .41, h * (.83 + f * .4));
    ctx.bezierCurveTo(w * .7, h * (.83 - f * .13), w * .61, -h * (.32 - f * 1.42), w * 1.04, h * (.1 + f * .61));
    ctx.stroke();
  }
}

function drawCar(ctx, x, blue) {
  ctx.save();
  ctx.translate(x, 92);
  ctx.scale(1.06, 1.06);
  function shape(path, color) {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(path));
  }
  const paint = ctx.createLinearGradient(0, -21, 0, 21);
  const colors = blue ? ['#164288','#7abfff','#2065d5','#1653b9','#123878'] :
    ['#75869c','#fff','#f6faff','#dee6ef','#8fa4bb'];
  colors.forEach((color, index) => paint.addColorStop(index / 4, color));
  ctx.shadowColor = '#0a234965';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 4;
  shape('M-42 -18 Q-36 -21 26 -19 Q47 -19 47 -10 L47 10 Q47 19 26 19 Q-36 21 -42 18 Q-47 16 -47 9 L-47 -9 Q-47 -16 -42 -18Z',paint);
  ctx.shadowColor = 'transparent';
  shape('M-34 -13 Q-8 -22 21 -15 Q33 0 21 15 Q-8 22 -34 13 Q-39 0 -34 -13Z','#132744');
  shape('M-20 -11 Q-9 -14 10 -12 Q16 -1 10 12 Q-9 14 -20 11 Q-24 0 -20 -11Z',paint);
  shape('M13 -11 L20 -14 Q28 0 20 14 L13 11 Q17 0 13 -11Z','#365377');
  shape('M16 -16 L13 -23 L17 -23 L20 -15 M16 16 L13 23 L17 23 L20 15',paint);
  shape('M-45 -14 L-41 -17 L-42 -7 L-45 -6 M-45 14 L-41 17 L-42 7 L-45 6','#f74342');
  shape('M36 -16 L44 -13 L45 -7 L41 -10 M36 16 L44 13 L45 7 L41 10','#fff');
  ctx.restore();
}

function drawRoad() {
  const time = Number(slider.value);
  const ctx = canvasContext(road, 600, 185);
  const css = getComputedStyle(root);
  const color = key => css.getPropertyValue('--' + key).trim();
  // The lead car decelerates at 2 m/s² from 20 m/s. The follower holds 20 m/s.
  const gap = 25 - time * time;
  const offset = 50 + gap * 6.5;
  ctx.fillStyle = color('asphalt');
  ctx.fillRect(0, 42, 600, 100);
  ctx.fillStyle = color('lane');
  for (const y of [57, 125]) {
    const travel = (20 * time - time * time / 2) * 13;
    for (let x = -(travel % 85); x < 600; x += 85) ctx.fillRect(x, y, 44, 2.5);
  }
  ctx.textAlign = 'center';
  ctx.font = '600 19px Arial, sans-serif';
  ctx.fillStyle = color('ink');
  ctx.fillText('Following', 300 - offset, 30);
  ctx.fillText('Lead', 300 + offset, 30);
  ctx.fillText('20 m/s', 300 - offset, 169);
  ctx.fillText((20 - 2 * time).toFixed(1) + ' m/s', 300 + offset, 169);
  if (gap > 8) {
    ctx.fillStyle = color('link');
    ctx.fillRect(351 - offset, 91, 2 * offset - 102, 1.5);
    ctx.fillText(gap.toFixed(1) + ' m', 300, 84);
  }
  drawCar(ctx, 300 - offset, true);
  drawCar(ctx, 300 + offset, false);
  clock.textContent = (5 - time).toFixed(1) + ' s';
  slider.setAttribute('aria-valuetext', clock.textContent + ' to impact, gap ' + gap.toFixed(1) + ' meters');
}

function stopPlayback() {
  cancelAnimationFrame(frame);
  frame = null;
  play.textContent = Number(slider.value) === 5 ? '↻' : '▶';
  play.setAttribute('aria-label', Number(slider.value) === 5 ? 'Replay simulation' : 'Play simulation');
}

function setupSimulation() {
  slider.parentElement.hidden = false;
  slider.addEventListener('input', () => {
    stopPlayback();
    drawRoad();
  });
  play.addEventListener('click', () => {
    if (frame !== null) return stopPlayback();
    if (Number(slider.value) === 5) slider.value = 0;
    const start = performance.now() - Number(slider.value) * 1000;
    play.textContent = 'Ⅱ';
    play.setAttribute('aria-label', 'Pause simulation');
    function advance(now) {
      slider.value = (now - start) / 1000;
      drawRoad();
      if (Number(slider.value) >= 5) stopPlayback();
      else frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopPlayback();
  });
}

function drawGraphics() {
  drawContours();
  drawRoad();
}

if (home) {
  setupPublications();
  setupSimulation();
  const observer = new ResizeObserver(drawGraphics);
  observer.observe(document.querySelector('.intro'));
  observer.observe(road.parentElement);
}
setupNavigation();
