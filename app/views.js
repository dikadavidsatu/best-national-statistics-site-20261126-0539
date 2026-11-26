// NusaAngka views: one function per page, each returning the HTML for that route. Views are pure — they
// read the data file and the chart helpers, and the interactive wiring (tabs, search, sorting, compare)
// lives in main.js, which re-renders a view when its controls change state.

import { HEADLINES, SERIES, SECTORS, DEMOGRAPHY, WELLBEING, TRADE, PROVINCES, REGIONS, RELEASES } from './data.js';
import { lineChart, barChart, columnChart } from './charts.js';

export const fmtPop = (thousands) => thousands >= 1000
  ? `${(thousands / 1000).toFixed(2).replace(/\.?0+$/, '')} million`
  : `${thousands.toLocaleString('en-US')} thousand`;
export const density = (p) => Math.round(p.pop * 1000 / p.area);
export const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);

function headlineCards() {
  return `<section class="cards" aria-label="Headline indicators">${HEADLINES.map((h) => `
    <article class="card">
      <p class="card-label">${h.label}</p>
      <p class="card-value">${h.value}</p>
      <p class="card-sub">${h.sub}</p>
      <p class="card-delta">${h.delta}</p>
      <p class="card-source">Source: ${h.source}</p>
    </article>`).join('')}</section>`;
}

export function overviewView() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ name: p.name, value: p.pop / 1000 }));
  return `
  <section class="hero">
    <h1>Indonesia, in official numbers</h1>
    <p class="lede">NusaAngka presents the national statistics of the Republic of Indonesia — 281.6 million
    people across 38 provinces and 17,000 islands — in plain language, with every figure carrying the office
    that published it and the year it describes. Start with the headlines, then dig into people, the economy
    and the provinces.</p>
  </section>
  ${headlineCards()}
  <section class="panel">
    <div class="panel-head"><h2>Ten years of growth</h2><span class="panel-note">${SERIES.growth.source}</span></div>
    ${lineChart(SERIES.growth.points, SERIES.growth.unit)}
    <p class="chart-note">${SERIES.growth.note}</p>
    <p><a class="text-link" href="#/economy">More on the economy →</a></p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>The ten most populous provinces</h2><span class="panel-note">BPS mid-2024 projection, millions</span></div>
    ${columnChart(top, (v) => v.toFixed(1))}
    <p class="chart-note">West Java alone holds 49.9 million people — more than Spain. The three Javanese
    giants (West, East and Central Java) together account for 129.6 million, 46% of the nation.</p>
    <p><a class="text-link" href="#/regions">Explore all 38 provinces →</a></p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>When the next numbers land</h2><span class="panel-note">The official release rhythm</span></div>
    <div class="release-grid">${RELEASES.map((r) => `
      <article class="release"><p class="release-date">${r.date}</p><h3>${r.title}</h3><p>${r.detail}</p></article>`).join('')}
    </div>
  </section>`;
}

export function populationView() {
  return `
  <section class="hero"><h1>Population &amp; people</h1>
  <p class="lede">Indonesia is the world\u2019s fourth most populous country. The 2020 census counted
  270.20 million people; BPS projections put the mid-2024 population at 281.6 million, growing by roughly
  2.9 million a year.</p></section>
  <section class="panel">
    <div class="panel-head"><h2>Population, 2015–2024</h2><span class="panel-note">${SERIES.population.source}</span></div>
    ${lineChart(SERIES.population.points, SERIES.population.unit)}
    <p class="chart-note">${SERIES.population.note}</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>The shape of the nation</h2><span class="panel-note">Demography at a glance</span></div>
    <dl class="fact-grid">${DEMOGRAPHY.map((d) => `
      <div class="fact"><dt>${d.label}</dt><dd>${d.value}</dd><dd class="fact-source">${d.source}</dd></div>`).join('')}
    </dl>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Poverty, 2015–2024</h2><span class="panel-note">${SERIES.poverty.source}</span></div>
    ${lineChart(SERIES.poverty.points, SERIES.poverty.unit)}
    <p class="chart-note">${SERIES.poverty.note} In March 2024 the poverty line stood at Rp 582,932 per
    person a month, and 25.22 million people lived below it.</p>
    <p><a class="text-link" href="#/wellbeing">Health, schooling &amp; wellbeing →</a></p>
  </section>`;
}

export function economyView(metric = 'growth') {
  const s = SERIES[metric];
  const tabs = Object.keys(SERIES).filter((k) => k !== 'population' && k !== 'poverty')
    .map((k) => `<button class="tab${k === metric ? ' active' : ''}" data-metric="${k}">${SERIES[k].title}</button>`).join('');
  return `
  <section class="hero"><h1>Economy &amp; trade</h1>
  <p class="lede">A US$1.40 trillion economy growing at about 5% a year, with inflation back inside the
  central bank\u2019s target band and a goods trade surplus of US$31.0 billion in 2024. Switch the chart to
  move between the three headline series.</p></section>
  <section class="panel">
    <div class="tab-row" role="tablist" aria-label="Choose a series">${tabs}</div>
    <div class="panel-head"><h2>${s.title}</h2><span class="panel-note">${s.source} · ${s.unit}</span></div>
    ${lineChart(s.points, s.unit)}
    <p class="chart-note">${s.note}</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>What the economy makes</h2><span class="panel-note">Share of GDP, BPS 2024</span></div>
    ${barChart(SECTORS.map((x) => ({ name: x.name, value: x.share })), (v) => `${v.toFixed(2)}%`)}
    <p class="chart-note">Manufacturing is still the largest single sector, but its share has slipped below
    19%; agriculture employs far more people than its 12.61% of output suggests — about 28% of all workers.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Trade &amp; work in numbers</h2><span class="panel-note">Latest annual figures</span></div>
    <dl class="fact-grid">${TRADE.map((t) => `
      <div class="fact"><dt>${t.label}</dt><dd>${t.value}</dd><dd class="fact-source">${t.detail} · ${t.source}</dd></div>`).join('')}
    </dl>
  </section>`;
}

export function regionsView(state) {
  const { query, region, sortKey, sortDir } = state;
  let rows = PROVINCES.filter((p) =>
    (region === 'All island groups' || p.region === region) &&
    (p.name.toLowerCase().includes(query) || p.capital.toLowerCase().includes(query)));
  const keyFns = {
    name: (p) => p.name, pop: (p) => p.pop, area: (p) => p.area,
    density: (p) => density(p), share: (p) => p.pop / totalPop,
  };
  rows = [...rows].sort((a, b) => {
    const va = keyFns[sortKey](a), vb = keyFns[sortKey](b);
    return (typeof va === 'string' ? va.localeCompare(vb) : va - vb) * sortDir;
  });
  const arrow = (k) => sortKey === k ? (sortDir === 1 ? ' ↑' : ' ↓') : '';
  const options = (sel) => PROVINCES.map((p) => `<option value="${p.name}"${p.name === sel ? ' selected' : ''}>${p.name}</option>`).join('');
  const compareCard = (p) => p ? `
    <article class="compare-card"><h3>${p.name}</h3>
      <p><strong>${fmtPop(p.pop)}</strong> people · capital ${p.capital}</p>
      <p>${p.area.toLocaleString('en-US')} km² · ${density(p).toLocaleString('en-US')} people per km²</p>
      <p>${(p.pop / totalPop * 100).toFixed(2)}% of the national population</p></article>` : '';
  const a = PROVINCES.find((p) => p.name === state.compareA);
  const b = PROVINCES.find((p) => p.name === state.compareB);
  return `
  <section class="hero"><h1>The 38 provinces</h1>
  <p class="lede">Search, filter by island group and sort the full provincial table — population is the BPS
  mid-2024 projection, and density and share are worked out from the same figures. Then compare any two
  provinces side by side.</p></section>
  <section class="panel">
    <div class="controls">
      <label>Search <input id="prov-search" type="search" placeholder="Province or capital…" value="${query}"></label>
      <label>Island group <select id="prov-region">${REGIONS.map((r) => `<option${r === region ? ' selected' : ''}>${r}</option>`).join('')}</select></label>
      <span class="controls-note">${rows.length} of 38 provinces shown · combined population ${fmtPop(rows.reduce((s, p) => s + p.pop, 0))}</span>
    </div>
    <div class="table-wrap"><table class="prov-table">
      <thead><tr>
        <th><button class="th-sort" data-sort="name">Province${arrow('name')}</button></th>
        <th>Capital</th><th>Island group</th>
        <th><button class="th-sort" data-sort="pop">Population${arrow('pop')}</button></th>
        <th><button class="th-sort" data-sort="area">Area km²${arrow('area')}</button></th>
        <th><button class="th-sort" data-sort="density">Per km²${arrow('density')}</button></th>
        <th><button class="th-sort" data-sort="share">Share${arrow('share')}</button></th>
      </tr></thead>
      <tbody>${rows.map((p) => `<tr>
        <td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.region}</td>
        <td>${(p.pop * 1000).toLocaleString('en-US')}</td><td>${p.area.toLocaleString('en-US')}</td>
        <td>${density(p).toLocaleString('en-US')}</td><td>${(p.pop / totalPop * 100).toFixed(2)}%</td></tr>`).join('')}
      </tbody></table></div>
    <p class="chart-note">Source: BPS provincial population projections, mid-2024; land areas, BPS.
    Indonesia\u2019s newest provinces — the four carved out of Papua in 2022 — are in the table.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Compare two provinces</h2><span class="panel-note">Pick any pair</span></div>
    <div class="controls">
      <label>First <select id="compare-a">${options(state.compareA)}</select></label>
      <label>Second <select id="compare-b">${options(state.compareB)}</select></label>
    </div>
    <div class="compare-grid">${compareCard(a)}${compareCard(b)}</div>
    ${a && b ? `<p class="chart-note">${a.name} has ${(a.pop / b.pop).toFixed(1)}× the population of ${b.name};
    ${density(a) > density(b) ? a.name : b.name} is the more crowded of the two, at
    ${Math.max(density(a), density(b)).toLocaleString('en-US')} people per km² against
    ${Math.min(density(a), density(b)).toLocaleString('en-US')}.</p>` : ''}
  </section>`;
}

export function wellbeingView() {
  return `
  <section class="hero"><h1>Health, schooling &amp; wellbeing</h1>
  <p class="lede">Indonesians live longer and stay in school longer than a generation ago: life expectancy
  is 73.9 years, the average adult has 9.2 years of schooling, and the Human Development Index stands at
  74.20 — firmly in the “high” band, though stunting still affects one child in five.</p></section>
  <section class="panel">
    <div class="panel-head"><h2>The wellbeing table</h2><span class="panel-note">Latest published figure for each indicator</span></div>
    <div class="table-wrap"><table class="prov-table"><thead><tr><th>Indicator</th><th>Figure</th><th>Context</th><th>Source</th></tr></thead>
    <tbody>${WELLBEING.map((w) => `<tr><td><strong>${w.indicator}</strong></td><td>${w.value}</td><td>${w.detail}</td><td>${w.source}</td></tr>`).join('')}
    </tbody></table></div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>How to read these numbers</h2></div>
    <p class="prose">Most wellbeing figures come from Susenas, the national socio-economic survey BPS runs
    every March and September with a sample of roughly 340,000 households; health detail comes from the
    Ministry of Health\u2019s nutrition surveys and the JKN insurance rolls. Rates are published with their
    survey round named, because a March figure and a September figure are not quite the same measurement.
    Where this page gives a single number, the table names the round it came from.</p>
    <p><a class="text-link" href="#/about">Sources &amp; method in full →</a></p>
  </section>`;
}

export function aboutView() {
  return `
  <section class="hero"><h1>About these statistics</h1>
  <p class="lede">NusaAngka is an independent presentation of Indonesia\u2019s official statistics. It is not
  BPS and does not replace the official releases — it explains them, in one place, with the source and year
  attached to every number.</p></section>
  <section class="panel"><div class="panel-head"><h2>Where the figures come from</h2></div>
    <p class="prose"><strong>Badan Pusat Statistik (BPS — Statistics Indonesia)</strong> is the national
    statistical office. It runs the decennial population census (the last counted 270.20 million people in
    September 2020), the Susenas household survey behind the poverty and wellbeing figures, the Sakernas
    labour force survey, the consumer price survey behind monthly inflation, and the national accounts
    behind GDP. Trade figures are compiled from customs records; visitor arrivals from immigration data.</p>
    <p class="prose">Provincial populations between censuses are BPS projections from the 2020 census base.
    They are estimates, and this site labels them so: when the 2030 census lands, expect small revisions
    through the whole provincial table.</p>
  </section>
  <section class="panel"><div class="panel-head"><h2>Definitions worth knowing</h2></div>
    <dl class="fact-grid">
      <div class="fact"><dt>Open unemployment</dt><dd>Jobless and looking, as a share of the labour force</dd><dd class="fact-source">Sakernas counts a person working one hour in the reference week as employed.</dd></div>
      <div class="fact"><dt>Poverty line</dt><dd>Rp 582,932 per person / month</dd><dd class="fact-source">March 2024: the cost of a 2,100 kcal food basket plus basic non-food needs.</dd></div>
      <div class="fact"><dt>Real GDP growth</dt><dd>Prices held at 2010 levels</dd><dd class="fact-source">“Real” strips out inflation so years can be compared like for like.</dd></div>
      <div class="fact"><dt>HDI / IPM</dt><dd>Health, schooling, spending — 0 to 100</dd><dd class="fact-source">BPS publishes the IPM each November for the nation and all provinces.</dd></div>
    </dl>
  </section>
  <section class="panel"><div class="panel-head"><h2>Corrections &amp; honesty</h2></div>
    <p class="prose">Figures are rounded as their releases round them, and derived numbers on this site —
    densities, shares, ratios — are simple arithmetic on the published ones, never new estimates. If a
    figure here disagrees with a BPS release, the release wins; the source and year beside each number are
    there so any reader can check it in under a minute.</p>
  </section>`;
}
