// HTML for each page of Nusantara Statistics, built from the figures in
// data.js. Every value is escaped before it goes into the page. Charts are
// drawn by mount(), after the page is in the document.

import { POPULATION, ECONOMY, PRICES, LABOUR, POVERTY, DEVELOPMENT, SOURCES, SITE, fmtInt, fmtMillions, shareOf } from './data.js';
import { barChart, lineChart, hbarChart } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Redraws the provinces table + chart from the page's current search/sort
// state. Set by mount() on the provinces page; drawCharts() calls it on
// resize without rebinding the controls.
let redrawProvinces = null;
let currentRoute = '';
let resizeWired = false;

const sourceLine = (text) => `<p class="source">Source: ${escape(text)}</p>`;

const crumb = (label) => `<p class="crumb"><a href="#/">&larr; Overview</a> · ${escape(label)}</p>`;

function kpi(label, value, sub, href, delta, warn) {
  return `<a class="kpi" href="${href}">
    <div class="label">${escape(label)}</div>
    <div class="value">${escape(value)}</div>
    <div class="sub">${escape(sub)}</div>
    ${delta ? `<span class="delta${warn ? ' warn' : ''}">${escape(delta)}</span>` : ''}
  </a>`;
}

export function overview() {
  return `<section class="hero">
    <h1>Indonesia in numbers</h1>
    <p>A clear, honest picture of the world's fourth-largest country — its
    people, its economy, its prices, its work and its wellbeing — from the
    figures Badan Pusat Statistik publishes.</p>
    <div class="big">${POPULATION.totalLabel} <small>people · SUPAS 2025</small></div>
  </section>

  <div class="kpis">
    ${kpi('Population', '284.67m', 'SUPAS 2025 · +1.08% a year', '#/population', '55.65% live on Java')}
    ${kpi('GDP growth', '5.11%', '2025 · Rp23,821 trillion GDP', '#/economy', 'Up from 5.03% in 2024')}
    ${kpi('Inflation', '1.57%', 'December 2024, year on year', '#/prices', 'Inside the 2.5% ± 1% target')}
    ${kpi('Unemployment', '4.91%', 'August 2024 · 7.47m people', '#/labour', 'Below the 2019 level')}
    ${kpi('Poverty', '8.07%', 'March 2026 · 22.93m people', '#/poverty', 'Lowest in BPS history', true)}
    ${kpi('Human development', '76.59', 'HDI 2026 · up 0.69 points', '#/development', 'Rising five years in a row')}
  </div>

  <div class="grid2">
    <section class="card chart-card">
      <h2>Growth, steady near five percent</h2>
      <p>Real GDP growth, year on year. The economy grew 5.11% in 2025,
      a little faster than the 5.03% of 2024.</p>
      <canvas id="chart-gdp"></canvas>
      ${sourceLine('BPS, GDP releases of 5 February 2025 and 5 February 2026.')}
    </section>
    <section class="card chart-card">
      <h2>A population still growing</h2>
      <p>Indonesia counted 284.67 million people in SUPAS 2025 — up from
      237.64 million in the 2010 census. Growth has slowed to 1.08% a year.</p>
      <canvas id="chart-pop"></canvas>
      ${sourceLine('BPS, SP2010, SUPAS 2015, SP2020 and SUPAS 2025.')}
    </section>
  </div>

  <h2>Explore the numbers</h2>
  <div class="explore">
    <a href="#/population"><strong>Population</strong><span>284.67m people, generations, 38 provinces</span></a>
    <a href="#/economy"><strong>Economy</strong><span>GDP, growth, income per person, trade</span></a>
    <a href="#/prices"><strong>Prices</strong><span>Inflation and the cost of living</span></a>
    <a href="#/labour"><strong>Labour</strong><span>Jobs, unemployment and wages</span></a>
    <a href="#/poverty"><strong>Poverty</strong><span>Who is poor, and how fast it is falling</span></a>
    <a href="#/development"><strong>Development</strong><span>Health, schooling and living standards</span></a>
    <a href="#/provinces"><strong>Provinces</strong><span>Search and compare all 38 provinces</span></a>
    <a href="#/sources"><strong>Sources</strong><span>Every figure, traced to its BPS release</span></a>
  </div>

  <div class="card" style="margin-top:16px">
    <h3>Latest releases</h3>
    <ul class="stat-list">
      <li><span>Human Development Index 2026 — <strong>76.59</strong></span><span>5 Nov 2026</span></li>
      <li><span>Poverty, March 2026 — <strong>8.07%</strong>, the lowest BPS has ever recorded</span><span>Aug 2026</span></li>
      <li><span>Population, SUPAS 2025 — <strong>284.67 million</strong></span><span>5 May 2026</span></li>
      <li><span>GDP growth 2025 — <strong>5.11%</strong></span><span>5 Feb 2026</span></li>
    </ul>
    <p class="source">Dates are the BPS release dates. Figures on this site are updated
    when BPS publishes a new release; nothing here is a forecast.</p>
  </div>`;
}

export function population() {
  const top10 = POPULATION.provinces.slice(0, 10);
  return `${crumb('Population')}
  <h1>Population</h1>
  <p class="lede">284.67 million people in 2025, counted by the Intercensal
  Population Survey (SUPAS). More than half — 158.41 million, 55.65% — live
  on Java, an island smaller than the other four big islands combined.</p>

  <div class="grid2">
    <section class="card chart-card">
      <h2>Four counts, fifteen years</h2>
      <p>Population in millions at each census and intercensal survey.</p>
      <canvas id="chart-pop-trend"></canvas>
      ${sourceLine('BPS, SP2010, SUPAS 2015, SP2020, SUPAS 2025.')}
    </section>
    <section class="card chart-card">
      <h2>A young country</h2>
      <p>People by generation, millions. Gen Z alone (70.98m) outnumbers
      the whole of most countries; 68.92% of Indonesians are Millennial,
      Gen Z or younger.</p>
      <canvas id="chart-generations"></canvas>
      ${sourceLine('BPS, SUPAS 2025.')}
    </section>
  </div>

  <div class="grid2" style="margin-top:16px">
    <section class="card">
      <h2>The shape of the population</h2>
      <ul class="stat-list">
        <li><span>Annual growth, last 5 years</span><span class="v">1.08%</span></li>
        <li><span>On Java</span><span class="v">158.41m (55.65%)</span></li>
        <li><span>Dependency ratio</span><span class="v">45.05</span></li>
        <li><span>Elderly (60+)</span><span class="v">11.97%</span></li>
        <li><span>Largest province, Jawa Barat</span><span class="v">50.94m</span></li>
        <li><span>Smallest province, Papua Selatan</span><span class="v">0.55m</span></li>
      </ul>
      ${sourceLine('BPS, SUPAS 2025. The dependency ratio means 100 people of working age support 45 who are younger or older.')}
    </section>
    <section class="card chart-card">
      <h2>Ten provinces hold most people</h2>
      <p>The ten largest provinces, in millions of people. The top three —
      Jawa Barat, Jawa Timur and Jawa Tengah — hold 46.1% of the country.</p>
      <canvas id="chart-top10"></canvas>
      ${sourceLine('BPS, SUPAS 2025. See the Provinces page for all 38.')}
    </section>
  </div>`;
}

export function economy() {
  return `${crumb('Economy')}
  <h1>Economy</h1>
  <p class="lede">Southeast Asia's largest economy: Rp23,821 trillion of output
  in 2025, growing 5.11% — a little faster than 2024's 5.03% — with income
  per person at Rp83.7 million, about US$5,083.</p>

  <div class="controls">
    <span class="note">Income per person in:</span>
    <span class="seg" id="unit-seg">
      <button data-unit="rp" class="on">Rupiah</button>
      <button data-unit="usd">US dollars</button>
    </span>
  </div>

  <div class="kpis">
    <div class="kpi"><div class="label">GDP 2025</div><div class="value">Rp23,821tn</div><div class="sub">At current prices</div><span class="delta">2024: Rp22,139tn</span></div>
    <div class="kpi"><div class="label">Growth 2025</div><div class="value">5.11%</div><div class="sub">Real GDP, year on year</div><span class="delta">2024: 5.03% · 2023: 5.05%</span></div>
    <div class="kpi"><div class="label">GDP per person</div><div class="value" id="pc-value">Rp83.7m</div><div class="sub" id="pc-sub">2025 · US$5,083.4 at the same time</div><span class="delta">2024: Rp78.61m (US$4,960.3)</span></div>
  </div>

  <div class="grid2">
    <section class="card chart-card">
      <h2>Growth, year by year</h2>
      <p>Real GDP growth, percent. Growth has held near five percent for
      three years running.</p>
      <canvas id="chart-growth"></canvas>
      ${sourceLine('BPS, GDP releases of 5 February 2025 and 5 February 2026.')}
    </section>
    <section class="card chart-card">
      <h2>Output in rupiah</h2>
      <p>GDP at current prices, trillion rupiah. Output rose by
      Rp1,682 trillion between 2024 and 2025.</p>
      <canvas id="chart-gdp-nom"></canvas>
      ${sourceLine('BPS, GDP releases of 5 February 2025 and 5 February 2026.')}
    </section>
  </div>

  <h2>Trade — December 2024</h2>
  <div class="grid3">
    <div class="card"><h3>Exports</h3><p style="font:700 28px Georgia,serif;margin:4px 0">US$23.46bn</p><p>Non-oil and gas US$21.92bn, of which manufacturing US$17.61bn.</p></div>
    <div class="card"><h3>Imports</h3><p style="font:700 28px Georgia,serif;margin:4px 0">US$21.22bn</p><p>Trade stayed in surplus: US$4.42bn in November 2024 alone.</p></div>
    <div class="card"><h3>Reserves</h3><p style="font:700 28px Georgia,serif;margin:4px 0">US$150.2bn</p><p>Foreign-exchange reserves at the end of November 2024. Cumulative trade surplus, Jan–Nov 2024: US$28.86bn.</p></div>
  </div>
  ${sourceLine('BPS, Laporan Bulanan Data Sosial Ekonomi, December 2024 edition.')}
  <div class="callout"><strong>For perspective</strong>
  At purchasing-power parity, income per person was US$16,515 in 2024
  (World Bank) — more than three times the market-exchange figure, because
  everyday prices in Indonesia are lower than in the United States.</div>`;
}

export function prices() {
  const l = PRICES.latest;
  return `${crumb('Prices')}
  <h1>Prices</h1>
  <p class="lede">Inflation is the number most Indonesians feel first. In
  December 2024 it ran at 1.57% year on year — inside Bank Indonesia's
  2.5% ± 1% target band, and down from 2.61% a year earlier.</p>

  <div class="kpis">
    <div class="kpi"><div class="label">Inflation, Dec 2024</div><div class="value">1.57%</div><div class="sub">Year on year</div><span class="delta">Dec 2023: 2.61%</span></div>
    <div class="kpi"><div class="label">Month on month</div><div class="value">0.44%</div><div class="sub">December 2024</div><span class="delta">November 2024: 0.30%</span></div>
    <div class="kpi"><div class="label">Core inflation</div><div class="value">2.26%</div><div class="sub">Year on year, Dec 2024</div><span class="delta">Volatile food: 2.04%</span></div>
  </div>

  <div class="grid2">
    <section class="card chart-card">
      <h2>Inflation, year on year</h2>
      <p>Consumer-price inflation, percent. Food, drink and tobacco drove
      the December rise; airfares held it back a little.</p>
      <canvas id="chart-inflation"></canvas>
      ${sourceLine('BPS, Berita Resmi Statistik No. 01/01/Th. XXVIII, 2 January 2025.')}
    </section>
    <section class="card">
      <h2>Reading the index</h2>
      <ul class="stat-list">
        <li><span>Consumer Price Index, Dec 2024</span><span class="v">${l.ihk}</span></li>
        <li><span>Inflation, calendar year 2024</span><span class="v">1.57%</span></li>
        <li><span>Target band</span><span class="v">${PRICES.target}</span></li>
        <li><span>Provinces with inflation, Dec 2024</span><span class="v">35 of 38</span></li>
        <li><span>Provinces with deflation</span><span class="v">3</span></li>
      </ul>
      ${sourceLine('BPS and Bank Indonesia, January 2025.')}
      <div class="callout"><strong>Why December is usually higher</strong>
      Year-end holidays lift food and travel prices. December 2024's 0.44%
      monthly rise was larger than in recent Decembers — but still left the
      annual rate at its lowest December reading since 2020.</div>
    </section>
  </div>`;
}

export function labour() {
  return `${crumb('Labour')}
  <h1>Labour</h1>
  <p class="lede">152.11 million Indonesians were in the labour force in
  August 2024. Open unemployment was 4.91% — below its pre-pandemic level
  of 5.23% in 2019 — though 7.47 million people were still looking for work.</p>

  <div class="grid2">
    <section class="card chart-card">
      <h2>Unemployment, back below five percent</h2>
      <p>Open unemployment rate (TPT), percent, August rounds. It spiked to
      7.07% in the pandemic year of 2020 and has fallen every year since.</p>
      <canvas id="chart-tpt"></canvas>
      ${sourceLine('BPS, Sakernas August 2024 (BRS No. 83/11/Th. XXVII).')}
    </section>
    <section class="card">
      <h2>The labour force in August 2024</h2>
      <ul class="stat-list">
        <li><span>Labour force</span><span class="v">152.11m people</span></li>
        <li><span>Up on August 2023</span><span class="v">+4.40m people</span></li>
        <li><span>Unemployed</span><span class="v">7.47m people</span></li>
        <li><span>Down on August 2023</span><span class="v">−0.39m people</span></li>
        <li><span>Open unemployment rate</span><span class="v">4.91%</span></li>
        <li><span>Average wage</span><span class="v">Rp3.27m / month</span></li>
      </ul>
      ${sourceLine('BPS, Sakernas August 2024.')}
      <div class="callout"><strong>Read it with care</strong>
      The rate fell even as the number of unemployed rose against February
      2024 — because the labour force grew faster. Layoffs rose through 2024,
      and part-time underemployment grew too, BPS noted at the release.</div>
    </section>
  </div>`;
}

export function poverty() {
  return `${crumb('Poverty')}
  <h1>Poverty</h1>
  <p class="lede">In March 2026, 8.07% of Indonesians — 22.93 million people —
  lived below the poverty line. It is the lowest rate BPS has recorded
  since it first published the figure in 1960.</p>

  <div class="callout"><strong>The lowest in BPS history</strong>
  September 2024's 8.57% was already the lowest ever recorded; the rate has
  fallen at every release since — 8.47%, then 8.25%, then 8.07% in March 2026.</div>

  <div class="grid2">
    <section class="card chart-card">
      <h2>The poverty rate keeps falling</h2>
      <p>Percent of the population below the poverty line, March and
      September releases.</p>
      <canvas id="chart-poverty"></canvas>
      ${sourceLine('BPS, “Profil Kemiskinan di Indonesia”, releases to March 2026.')}
    </section>
    <section class="card chart-card">
      <h2>Fewer people in poverty</h2>
      <p>Millions of people below the poverty line. The count fell by 2.29
      million between March 2024 and March 2026.</p>
      <canvas id="chart-poor-people"></canvas>
      ${sourceLine('BPS, “Profil Kemiskinan di Indonesia”, releases to March 2026.')}
    </section>
  </div>

  <div class="grid2" style="margin-top:16px">
    <section class="card">
      <h2>What the line means</h2>
      <ul class="stat-list">
        <li><span>Poverty line, Sep 2024</span><span class="v">Rp595,242 / person / month</span></li>
        <li><span>Of which food</span><span class="v">Rp408,552 (74.21%)</span></li>
        <li><span>Extreme poverty, Sep 2024</span><span class="v">1.13% (3.17m people)</span></li>
        <li><span>Poor people living on Java</span><span class="v">52.45% (12.62m)</span></li>
      </ul>
      ${sourceLine('BPS, September 2024.')}
    </section>
    <section class="card">
      <h2>Poverty in four provinces</h2>
      <p>September 2024 rates. Java's rate is lower than the national
      average (8.05% against 8.57%) even though most poor people live there —
      because Java also holds most of the population.</p>
      <ul class="stat-list">
        ${POVERTY.byProvince.map((p) => `<li><span>${escape(p.name)}</span><span class="v">${p.rate.toFixed(2)}%</span></li>`).join('')}
      </ul>
      ${sourceLine('BPS provincial releases, January 2025.')}
    </section>
  </div>`;
}

export function development() {
  const c = DEVELOPMENT.components;
  return `${crumb('Development')}
  <h1>Development</h1>
  <p class="lede">The Human Development Index — health, schooling and a decent
  standard of living in one number — reached 76.59 in 2026, up 0.69 points
  on 2025. It has risen every year for five years.</p>

  <div class="grid2">
    <section class="card chart-card">
      <h2>Five years of steady gains</h2>
      <p>Human Development Index (BPS method), 2022–2026.</p>
      <canvas id="chart-hdi"></canvas>
      ${sourceLine('BPS, HDI releases 2022–2026 (latest: 5 November 2026).')}
    </section>
    <section class="card">
      <h2>What moved in 2026</h2>
      <ul class="stat-list">
        <li><span>Life expectancy at birth</span><span class="v">74.68 years (+0.21)</span></li>
        <li><span>Expected years of schooling</span><span class="v">13.34 years (+0.04)</span></li>
        <li><span>Mean years of schooling</span><span class="v">9.16 years (+0.09)</span></li>
        <li><span>Adjusted spending per person</span><span class="v">Rp13.37m / year (+Rp0.57m)</span></li>
      </ul>
      ${sourceLine('BPS, 5 November 2026.')}
      <div class="callout"><strong>Every dimension improved</strong>
      BPS attributes the 2026 rise to gains in all three dimensions at once —
      health, education and living standards — not to a single indicator.</div>
    </section>
  </div>

  <div class="grid2" style="margin-top:16px">
    <section class="card">
      <h2>Components, three years</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Component</th><th class="num">2024</th><th class="num">2025</th><th class="num">2026</th></tr></thead>
          <tbody>
            <tr><td>Life expectancy (years)</td><td class="num">${c[0].life.toFixed(2)}</td><td class="num">${c[1].life.toFixed(2)}</td><td class="num">${c[2].life.toFixed(2)}</td></tr>
            <tr><td>Expected schooling (years)</td><td class="num">${c[0].schoolExp.toFixed(2)}</td><td class="num">${c[1].schoolExp.toFixed(2)}</td><td class="num">${c[2].schoolExp.toFixed(2)}</td></tr>
            <tr><td>Mean schooling (years)</td><td class="num">${c[0].schoolMean.toFixed(2)}</td><td class="num">${c[1].schoolMean.toFixed(2)}</td><td class="num">${c[2].schoolMean.toFixed(2)}</td></tr>
            <tr><td>Adjusted spending (Rp m / year)</td><td class="num">${c[0].spend.toFixed(3)}</td><td class="num">${c[1].spend.toFixed(3)}</td><td class="num">${c[2].spend.toFixed(2)}</td></tr>
            <tr><td><strong>HDI</strong></td><td class="num"><strong>75.02</strong></td><td class="num"><strong>75.90</strong></td><td class="num"><strong>76.59</strong></td></tr>
          </tbody>
        </table>
      </div>
      ${sourceLine('BPS, HDI releases 2024–2026.')}
    </section>
    <section class="card">
      <h2>Where development is highest</h2>
      <p>HDI by province, 2025. DKI Jakarta has led the ranking for years;
      Yogyakarta follows, then Kepulauan Riau.</p>
      <ul class="stat-list">
        ${DEVELOPMENT.topProvinces.map((p, i) => `<li><span><span class="rank">${i + 1}.</span> ${escape(p.name)}</span><span class="v">${p.value.toFixed(2)}</span></li>`).join('')}
      </ul>
      ${sourceLine('BPS, HDI by province 2025.')}
      <p class="note">The national HDI is an average: the gap between the
      highest and lowest provinces is wide, and closing it is the long-run
      story of Indonesian development.</p>
    </section>
  </div>`;
}

export function provinces() {
  return `${crumb('Provinces')}
  <h1>Provinces</h1>
  <p class="lede">All 38 provinces, from Jawa Barat's 50.94 million people to
  Papua Selatan's 550,308. Search for a province, sort the table, and see
  how population concentrates on Java and Sumatra.</p>

  <div class="controls">
    <input type="search" id="prov-search" placeholder="Search provinces — try “Sulawesi” or “Papua”" aria-label="Search provinces">
    <span class="seg" id="prov-sort">
      <button data-sort="pop-desc" class="on">Largest first</button>
      <button data-sort="pop-asc">Smallest first</button>
      <button data-sort="name">A – Z</button>
    </span>
  </div>

  <section class="card chart-card">
    <h2 id="prov-chart-title">The ten largest provinces</h2>
    <canvas id="chart-provinces"></canvas>
    ${sourceLine('BPS, SUPAS 2025. Population in millions.')}
  </section>

  <div class="table-wrap" style="margin-top:16px">
    <table>
      <thead><tr><th>#</th><th>Province</th><th>Island</th><th class="num">Population</th><th class="num">Share of Indonesia</th></tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
  </div>
  <p class="source" id="prov-count"></p>
  ${sourceLine('BPS, SUPAS 2025 (population by province). Figures are the survey results; the national total is 284,667,253.')}`;
}

export function sources() {
  return `${crumb('Sources')}
  <h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site comes from a published release of
  Badan Pusat Statistik (BPS), Statistics Indonesia — the country's official
  statistics office — or, where noted, the World Bank. Figures are shown as
  published; nothing is forecast, modelled or estimated by this site.</p>
  <ul class="src-list">
    ${SOURCES.map((s) => `<li><strong>${escape(s.label)}</strong><span>${escape(s.detail)}</span></li>`).join('')}
  </ul>
  <div class="callout"><strong>A note on different numbers</strong>
  Other agencies count people differently — for example, the Ministry of
  Home Affairs' civil-registration count is higher than the BPS survey
  figure. This site uses BPS survey and census figures throughout, so its
  numbers agree with each other. The World Bank's poverty line (US$6.85 a
  day at purchasing-power parity) is a different standard from BPS's national
  line and is never mixed with it here.</div>
  <p class="note">Site updated ${escape(SITE.updated)}. This is an independent,
  original presentation and is not affiliated with BPS.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
  <p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

// Draw the charts for the current page. Pure drawing: safe to call again
// (for example on window resize) without rebinding any controls.
export function drawCharts(route) {
  const byId = (id) => document.getElementById(id);
  const fmtPct = (v) => v.toFixed(2) + '%';
  const fmtM = (v) => v.toFixed(2) + 'm';
  const fmtRp = (v) => 'Rp' + v.toLocaleString('en-US') + 'tn';
  const fmt2 = (v) => v.toFixed(2);

  if (route === '') {
    const gdp = byId('chart-gdp');
    if (gdp) lineChart(gdp, ECONOMY.growth.map((g) => ({ label: String(g.year), value: g.value })), fmtPct);
    const pop = byId('chart-pop');
    if (pop) barChart(pop, POPULATION.series.map((s) => ({ label: String(s.year), value: s.value })), fmtM);
  }
  if (route === 'population') {
    const t = byId('chart-pop-trend');
    if (t) barChart(t, POPULATION.series.map((s) => ({ label: String(s.year), value: s.value })), fmtM);
    const g = byId('chart-generations');
    if (g) hbarChart(g, POPULATION.generations.map((x) => ({ label: x.name, value: x.value })), (v) => v.toFixed(2) + 'm');
    const top = byId('chart-top10');
    if (top) hbarChart(top, POPULATION.provinces.slice(0, 10).map((p) => ({ label: p.name, value: p.pop / 1e6 })), fmtM);
  }
  if (route === 'economy') {
    const g = byId('chart-growth');
    if (g) lineChart(g, ECONOMY.growth.map((x) => ({ label: String(x.year), value: x.value })), fmtPct);
    const n = byId('chart-gdp-nom');
    if (n) barChart(n, ECONOMY.gdpNominal.map((x) => ({ label: String(x.year), value: x.value })), fmtRp);
  }
  if (route === 'prices') {
    const c = byId('chart-inflation');
    if (c) barChart(c, PRICES.inflationYoy.map((x) => ({ label: x.label, value: x.value })), fmtPct);
  }
  if (route === 'labour') {
    const c = byId('chart-tpt');
    if (c) lineChart(c, LABOUR.tpt.map((x) => ({ label: String(x.year), value: x.value })), fmtPct);
  }
  if (route === 'poverty') {
    const r = byId('chart-poverty');
    if (r) lineChart(r, POVERTY.series.map((x) => ({ label: x.label, value: x.rate })), fmtPct);
    const p = byId('chart-poor-people');
    if (p) barChart(p, POVERTY.series.map((x) => ({ label: x.label, value: x.people })), fmtM);
  }
  if (route === 'development') {
    const c = byId('chart-hdi');
    if (c) lineChart(c, DEVELOPMENT.hdi.map((x) => ({ label: String(x.year), value: x.value })), fmt2);
  }
  if (route === 'provinces') {
    if (redrawProvinces && document.getElementById('prov-body')) redrawProvinces();
  }
}

// Wire the current page's controls, after its charts are drawn. Called once
// per render; the resize listener below only redraws charts.
export function mount(route) {
  currentRoute = route;
  redrawProvinces = null;
  drawCharts(route);

  const byId = (id) => document.getElementById(id);

  if (route === 'economy') {
    const seg = byId('unit-seg');
    if (seg) {
      seg.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        seg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
        const pc = ECONOMY.perCapita[1];
        byId('pc-value').textContent = b.dataset.unit === 'usd' ? 'US$' + fmtInt(pc.usd) : 'Rp' + pc.rp + 'm';
        byId('pc-sub').textContent = b.dataset.unit === 'usd'
          ? '2025 · Rp83.7 million at the same time'
          : '2025 · US$5,083.4 at the same time';
      });
    }
  }

  if (route === 'provinces') {
    const body = byId('prov-body');
    const count = byId('prov-count');
    const chartTitle = byId('prov-chart-title');
    const search = byId('prov-search');
    const sortSeg = byId('prov-sort');
    let sort = 'pop-desc';
    let query = '';
    const fmtM = (v) => v.toFixed(2) + 'm';
    const draw = () => {
      let rows = POPULATION.provinces.filter((p) => p.name.toLowerCase().includes(query) || p.island.toLowerCase().includes(query));
      if (sort === 'pop-desc') rows = [...rows].sort((a, b) => b.pop - a.pop);
      if (sort === 'pop-asc') rows = [...rows].sort((a, b) => a.pop - b.pop);
      if (sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
      body.innerHTML = rows.map((p, i) => `<tr>
        <td>${i + 1}</td>
        <td><strong>${escape(p.name)}</strong></td>
        <td>${escape(p.island)}</td>
        <td class="num">${fmtInt(p.pop)}</td>
        <td class="num">${shareOf(p.pop)}</td>
      </tr>`).join('') || `<tr><td colspan="5">No province matches “${escape(query)}”.</td></tr>`;
      count.textContent = `Showing ${rows.length} of 38 provinces.`;
      const chart = byId('chart-provinces');
      const top = [...rows].sort((a, b) => b.pop - a.pop).slice(0, 10);
      chartTitle.textContent = query
        ? `Largest matches for “${query}”`
        : 'The ten largest provinces';
      if (top.length) hbarChart(chart, top.map((p) => ({ label: p.name, value: p.pop / 1e6 })), fmtM);
      else { const ctx = chart.getContext('2d'); ctx.clearRect(0, 0, chart.width, chart.height); }
    };
    search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); draw(); });
    sortSeg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      sortSeg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      sort = b.dataset.sort;
      draw();
    });
    redrawProvinces = draw;
    draw();
  }

  if (!resizeWired) {
    resizeWired = true;
    window.addEventListener('resize', () => {
      if (document.querySelector('canvas')) drawCharts(currentRoute);
    });
  }
}
