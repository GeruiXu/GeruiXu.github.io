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
}

function setupNavigation() {
  root.classList.add('js');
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
  setTheme(root.dataset.theme || 'dark');

  const mast = document.querySelector('.mast');
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  function trackSection() {
    mast.classList.toggle('scrolled', scrollY > 25);
    if (!home) return;
    const range = root.scrollHeight - innerHeight;
    mast.style.setProperty('--progress', range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0);
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= Math.max(95, innerHeight * .3)) active = index;
    });
    if (scrollY + innerHeight >= root.scrollHeight - 3) active = links.length - 1;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  trackSection();
  addEventListener('scroll', trackSection, { passive: true });
  addEventListener('resize', trackSection);
  if (home && 'ResizeObserver' in window) new ResizeObserver(trackSection).observe(home);
}

function setupStudies() {
  const dialog = document.querySelector('#study-dialog');
  if (!dialog.showModal) return;
  const cover = dialog.querySelector('.dialog-cover');
  const title = dialog.querySelector('h2');
  const content = dialog.querySelector('.dialog-content');
  for (const study of document.querySelectorAll('.study')) {
    const trigger = study.querySelector('summary');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
      event.preventDefault();
      title.textContent = study.querySelector('.study-name').textContent;
      cover.replaceChildren(study.querySelector('img').cloneNode(), title);
      content.replaceChildren(study.querySelector('.study-text').cloneNode(true));
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function setupGallery() {
  const dialog = document.querySelector('#photo-dialog');
  if (!dialog?.showModal) return;
  const figures = [...document.querySelectorAll('.photos figure')];
  const portrait = document.querySelector('.headshot');
  if (portrait) figures.push(portrait);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const counter = dialog.querySelector('.photo-controls span');
  const [prev, next] = dialog.querySelectorAll('.photo-controls button');
  let current = 0;
  function show(index) {
    current = (index + figures.length) % figures.length;
    const figure = figures[current];
    image.src = figure.querySelector('a').href;
    image.alt = figure.querySelector('img').alt;
    const copy = figure.querySelector('figcaption').cloneNode(true);
    caption.replaceChildren(...copy.children);
    counter.textContent = (current + 1) + ' / ' + figures.length;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  figures.forEach((figure, index) => {
    const link = figure.querySelector('a');
    link.setAttribute('aria-haspopup', 'dialog');
    if (home && figure.closest('.photos') && index >= 3) figure.hidden = true;
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
    });
  });
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  let origin;
  image.addEventListener('touchstart', event => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  image.addEventListener('touchend', event => {
    if (!origin) return;
    const dx = event.changedTouches[0].clientX - origin.clientX;
    const dy = event.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(current + (dx < 0 ? 1 : -1));
    origin = null;
  }, {passive: true});
}

async function copyCitation(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Some embedded browsers only support copying the current selection.
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    const original = document.activeElement;
    document.body.appendChild(field);
    try {
      field.select();
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
      original?.focus({preventScroll:true});
    }
  }
}

function copyOnClick(button, text) {
  const caption = button.querySelector('span');
  const label = caption.textContent;
  let restore;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const success = await copyCitation(text);
    const description = label === 'Cite' ? 'Citation' : 'BibTeX';
    caption.textContent = success ? 'Copied' : 'Retry';
    document.querySelector('#status').textContent = success ? description + ' copied' : 'Clipboard unavailable';
    clearTimeout(restore);
    restore = setTimeout(() => { caption.textContent = label; }, 1650);
  });
}

function formatBibTeX(key, authors, year, title, venue, reference) {
  const journal = venue.replaceAll('&', '\\&');
  const volumeInfo = reference.match(/^(\d+)(?:\((\d+)\))?(?:,\s*([\d–]+))?/);
  const fields = {
    author: authors.replace(/, (?:and )?/g, ' and '),
    title: '{' + title.textContent + '}',
    journal,
    year,
    volume: volumeInfo?.[1],
    number: volumeInfo?.[2],
    pages: volumeInfo?.[3]?.replace('–', '--'),
    doi: title.href.replace('https://doi.org/', '')
  };
  const lines = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([name, value]) => '  ' + name + ' = {' + value + '}');
  return '@article{' + key + ',\n' + lines.join(',\n') + '\n}';
}

function setupCitation(paper) {
  const {key, authors, reference} = paper.dataset;
  const title = paper.querySelector('h3 a');
  const year = paper.querySelector('time').textContent;
  const venue = paper.querySelector('.venue em').textContent;
  const citation = authors + ' (' + year + '). ' + title.textContent + '. ' +
    venue + ', ' + reference + '. ' + title.href;
  copyOnClick(paper.querySelector('.copy'), citation);
  copyOnClick(paper.querySelector('.bib'), formatBibTeX(key, authors, year, title, venue, reference));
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
  papers.forEach(setupCitation);
}

function countHomepageView() {
  const badge = document.querySelector('#traffic img');
  if (!badge || badge.hasAttribute('src') || location.origin !== 'https://geruixu.github.io') return;

  // The image request increments the shared counter. Only send it once, on first display.
  if (document.visibilityState !== 'visible') {
    document.addEventListener('visibilitychange', countHomepageView, { once: true });
    return;
  }
  badge.addEventListener('load', () => { badge.hidden = false; }, { once: true });
  badge.src = badge.dataset.counter;
}

function revealSections() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px 45px' });
  for (const element of document.querySelectorAll('.study, .news, .timeline li, .photos figure, .paper')) {
    if (element.getBoundingClientRect().top < innerHeight) continue;
    element.classList.add('reveal', 'pending');
    observer.observe(element);
  }
}

setupNavigation();
setupGallery();
if (home) {
  countHomepageView();
  setupStudies();
  setupPublications();
  revealSections();
}
