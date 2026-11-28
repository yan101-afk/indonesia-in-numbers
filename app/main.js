// Indonesia in Numbers: hash router and the provinces table's search
// and sort controls. The figures are in data.js; the pages in views.js.
//
//   #/                overview
//   #/economy         GDP, growth, inflation
//   #/people          population, human development, jobs
//   #/provinces       the provinces, searchable and sortable
//   #/poverty         poverty rate, poverty line, city vs countryside
//   #/sources         where every figure comes from
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { PROVINCES } from './data.js';
import { nav, overview, economy, people, provinces, poverty, sources, missing } from './views.js';

const app = document.getElementById('app');
const fmtInt = (n) => n.toLocaleString('en-US');

// The provinces table keeps its own search/sort state so typing in the
// search box never loses focus or reloads the page.
const provinceState = { q: '', sort: 'population' };

function provinceRows() {
  const q = provinceState.q.toLowerCase();
  const rows = PROVINCES.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q),
  );
  if (provinceState.sort === 'name') rows.sort((a, b) => a.name.localeCompare(b.name));
  else if (provinceState.sort === 'density') rows.sort((a, b) => (b.density ?? -1) - (a.density ?? -1));
  else rows.sort((a, b) => b.population - a.population);
  return rows;
}

function renderProvinceRows() {
  const tbody = document.getElementById('province-rows');
  const count = document.getElementById('province-count');
  if (!tbody) return;
  const rows = provinceRows();
  tbody.innerHTML =
    rows
      .map(
        (p) =>
          `<tr><td>${p.name}${p.smallest ? ' <span class="muted">(smallest)</span>' : ''}</td><td>${p.capital}</td><td>${p.island}</td><td>${fmtInt(p.population)}</td><td>${p.density === null ? '—' : fmtInt(p.density)}</td></tr>`,
      )
      .join('') || '<tr><td colspan="5">No province matches that search.</td></tr>';
  if (count) {
    count.textContent = `${rows.length} of ${PROVINCES.length} provinces shown. South Papua is the smallest province, with 549,700 people at mid-2025; Jakarta is the densest, at 16,155 people per km².`;
  }
}

function wireProvinces() {
  const form = document.getElementById('province-search');
  const input = document.getElementById('q');
  if (form) form.addEventListener('submit', (event) => event.preventDefault());
  if (input) {
    input.value = provinceState.q;
    input.addEventListener('input', () => {
      provinceState.q = input.value;
      renderProvinceRows();
    });
  }
  document.querySelectorAll('[data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      provinceState.sort = button.getAttribute('data-sort');
      document.querySelectorAll('[data-sort]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      renderProvinceRows();
    });
  });
}

const PAGES = {
  '/': { title: 'Indonesia in Numbers', render: overview },
  '/economy': { title: 'Economy | Indonesia in Numbers', render: economy },
  '/people': { title: 'People | Indonesia in Numbers', render: people },
  '/provinces': { title: 'Provinces | Indonesia in Numbers', render: () => provinces(provinceState) },
  '/poverty': { title: 'Poverty & prices | Indonesia in Numbers', render: poverty },
  '/sources': { title: 'Sources & methods | Indonesia in Numbers', render: sources },
};

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '').split('?')[0] || '/';
  const page = PAGES[path];
  document.title = page ? page.title : 'Not found | Indonesia in Numbers';
  app.innerHTML = `${nav('#' + path)}${page ? page.render() : missing()}`;
  if (path === '/provinces') {
    renderProvinceRows();
    wireProvinces();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
