'use strict';

// Compare fixed points from the published example. No model runs in the browser.
(() => {
  const controls = document.querySelector('#record-controls');
  const chart = document.querySelector('.signals');
  const readings = document.querySelectorAll('[data-reading]');
  function selectRecord(id) {
    for (const button of controls.children) {
      button.setAttribute('aria-pressed', String(button.dataset.show === id));
    }
    for (const section of readings) section.hidden = section.dataset.reading !== id;
    chart.dataset.show = id;
    chart.querySelector('#chart-title').textContent = id === 'both'
      ? 'Reported vehicle speeds for records 5 and 2'
      : 'Reported speeds for record ' + id;
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) selectRecord(button.dataset.show);
  });
  selectRecord('both');
  controls.hidden = false;
})();
