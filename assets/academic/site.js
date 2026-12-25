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

function copyOnClick(button, text) {
  const label = button.textContent;
  let restoreLabel;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      document.querySelector('#status').textContent = 'Citation copied';
      button.textContent = 'Copied';
      clearTimeout(restoreLabel);
      restoreLabel = setTimeout(() => { button.textContent = label; }, 1800);
    } catch {
      window.prompt('Copy this citation', text);
    }
  });
}

function formatBibTeX(key, authors, year, title, venue) {
  const journal = venue.querySelector('em').textContent.replaceAll('&', '\\&');
  const volumeInfo = venue.lastChild.textContent.match(/^,\s*(\d+)(?:\((\d+)\))?(?:,\s*([\d–]+))?/);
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
  const [authors, venue] = paper.querySelectorAll('p');
  const title = paper.querySelector('h3 a');
  const year = paper.querySelector('time').textContent;
  const citation = authors.textContent + ' (' + year + '). ' + title.textContent + '. ' +
    venue.textContent + '. ' + title.href;
  copyOnClick(paper.querySelector('.copy'), citation);

  const toggle = paper.querySelector('.bib');
  const panel = document.createElement('div');
  panel.className = 'citation';
  panel.id = 'cite-' + paper.dataset.key;
  panel.hidden = true;
  const code = document.createElement('pre');
  code.textContent = formatBibTeX(paper.dataset.key, authors.textContent, year, title, venue);
  const copy = document.createElement('button');
  copy.textContent = 'Copy BibTeX';
  panel.append(code, copy);
  paper.querySelector('details').after(panel);
  toggle.hidden = false;
  toggle.setAttribute('aria-controls', panel.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
  });
  copyOnClick(copy, code.textContent);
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
  for (const element of document.querySelectorAll('.study, .news, .about, .paper')) {
    if (element.getBoundingClientRect().top < innerHeight) continue;
    element.classList.add('reveal', 'pending');
    observer.observe(element);
  }
}

setupNavigation();
if (home) {
  setupStudies();
  setupPublications();
  revealSections();
}
