// Nusantara Statistics: hash routes, one page per section. The data lives in
// data.js, so the site needs no network.
//
//   #/                overview
//   #/population      population
//   #/economy         economy
//   #/prices          prices
//   #/labour          labour
//   #/poverty         poverty
//   #/development     development
//   #/provinces       provinces
//   #/sources         sources
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { SITE } from './data.js';
import { overview, population, economy, prices, labour, poverty, development, provinces, sources, missing, mount } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

const ROUTES = {
  '': { title: `${SITE.name} — ${SITE.tagline}`, render: overview },
  population: { title: `Population | ${SITE.name}`, render: population },
  economy: { title: `Economy | ${SITE.name}`, render: economy },
  prices: { title: `Prices | ${SITE.name}`, render: prices },
  labour: { title: `Labour | ${SITE.name}`, render: labour },
  poverty: { title: `Poverty | ${SITE.name}`, render: poverty },
  development: { title: `Development | ${SITE.name}`, render: development },
  provinces: { title: `Provinces | ${SITE.name}`, render: provinces },
  sources: { title: `Sources & methods | ${SITE.name}`, render: sources },
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]+)/) || [])[1] || '';
  const found = ROUTES[route];
  document.title = found ? found.title : `Not found | ${SITE.name}`;
  app.innerHTML = found ? found.render() : missing();
  nav.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.dataset.route === route));
  window.scrollTo(0, 0);
  if (found) mount(route);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
