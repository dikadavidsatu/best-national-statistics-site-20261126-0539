// NusaAngka router and interaction wiring. Hash routes keep the whole site in one static page with no
// server rewrites: #/ overview, #/population, #/economy, #/regions, #/wellbeing, #/about. State that a
// control changes (the economy chart's metric, the province table's search, filter, sort and the compare
// pair) lives here, and the affected view is re-rendered in place — the page never reloads.

import { overviewView, populationView, economyView, regionsView, wellbeingView, aboutView } from './views.js';

const app = document.getElementById('app');

const state = {
  metric: 'growth',
  regions: { query: '', region: 'All island groups', sortKey: 'pop', sortDir: -1, compareA: 'West Java', compareB: 'Jakarta' },
};

const ROUTES = {
  '/': ['overview', () => overviewView()],
  '/population': ['population', () => populationView()],
  '/economy': ['economy', () => economyView(state.metric)],
  '/regions': ['regions', () => regionsView(state.regions)],
  '/wellbeing': ['wellbeing', () => wellbeingView()],
  '/about': ['about', () => aboutView()],
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const [name, view] = ROUTES[currentPath()];
  app.innerHTML = view();
  document.querySelectorAll('.site-nav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.route === name));
  wireControls(name);
  if (name === 'regions') restoreRegionFocus();
}

// The regions view re-renders on every keystroke so the result count and table stay live; keep the
// caret in the search box afterwards or typing would lose focus after one letter.
let regionFocus = null;
function restoreRegionFocus() {
  if (!regionFocus) return;
  const el = document.getElementById(regionFocus.id);
  if (el) { el.focus(); el.setSelectionRange?.(regionFocus.pos, regionFocus.pos); }
  regionFocus = null;
}

function wireControls(name) {
  if (name === 'economy') {
    app.querySelectorAll('[data-metric]').forEach((btn) =>
      btn.addEventListener('click', () => { state.metric = btn.dataset.metric; render(); }));
  }
  if (name === 'regions') {
    const s = state.regions;
    const search = document.getElementById('prov-search');
    search.addEventListener('input', () => {
      regionFocus = { id: 'prov-search', pos: search.selectionStart };
      s.query = search.value.trim().toLowerCase();
      render();
    });
    document.getElementById('prov-region').addEventListener('change', (e) => { s.region = e.target.value; render(); });
    app.querySelectorAll('[data-sort]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (s.sortKey === key) s.sortDir *= -1; else { s.sortKey = key; s.sortDir = key === 'name' ? 1 : -1; }
        render();
      }));
    document.getElementById('compare-a').addEventListener('change', (e) => { s.compareA = e.target.value; render(); });
    document.getElementById('compare-b').addEventListener('change', (e) => { s.compareB = e.target.value; render(); });
  }
}

window.addEventListener('hashchange', render);
render();
