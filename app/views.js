// HTML for each page, built from the figures in data.js. Every value is
// escaped before it goes into the page, and every figure is shown with
// its source and reference period.

import {
  HEADLINES,
  POPULATION,
  GDP_GROWTH,
  GDP_QUARTERS_2025,
  GDP,
  INFLATION,
  HDI,
  HDI_COMPONENTS_2025,
  LIFE_EXPECTANCY,
  UNEMPLOYMENT,
  LABOUR_AUG_2025,
  POVERTY,
  POVERTY_LINES,
  POVERTY_SPLIT_SEP_2025,
  ISLAND_GROUPS,
  PROVINCES,
  LATEST_RELEASES,
  SOURCES,
} from './data.js';
import { barChart, lineChart, hbarChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtInt = (n) => n.toLocaleString('en-US');

export const NAV = [
  { route: '#/', label: 'Overview' },
  { route: '#/economy', label: 'Economy' },
  { route: '#/people', label: 'People' },
  { route: '#/provinces', label: 'Provinces' },
  { route: '#/poverty', label: 'Poverty & prices' },
  { route: '#/sources', label: 'Sources' },
];

export function nav(current) {
  return `<nav aria-label="Sections"><ul>${NAV.map(
    (n) => `<li><a href="${n.route}"${n.route === current ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`,
  ).join('')}</ul></nav>`;
}

function kpiCards() {
  return `<section class="kpis" aria-label="Headline indicators">${HEADLINES.map(
    (h) => `<a class="kpi" href="${h.route}"><span class="kpi-value">${esc(h.value)}</span><span class="kpi-label">${esc(h.label)}</span><span class="kpi-detail">${esc(h.detail)}</span></a>`,
  ).join('')}</section>`;
}

function sourceNote(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

export function overview() {
  return `<h1>Indonesia in numbers</h1>
<p class="lede">The country at a glance: how many people live here, how the economy is doing, and how life is changing — every figure with its source and date.</p>
${kpiCards()}
<section class="panel">
<h2>Growth has held above 5% for four years</h2>
${barChart(GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })), { unit: '%', color: '#0b5d45' })}
<p>Real GDP growth, % year on year. 2025 was the strongest year since 2022.</p>
${sourceNote('BPS — Statistics Indonesia, quarterly and annual releases.')}
</section>
<section class="panel">
<h2>A population still growing</h2>
${lineChart(POPULATION.map((d) => ({ label: String(d.year), value: d.value })), { unit: 'm', color: '#b97d1e' })}
<p>284.44 million people at mid-2025 — the world’s fourth-largest population — up from 270.20 million counted in the 2020 census. Java alone holds 158.08 million of them, 55.6% of the country.</p>
${sourceNote('BPS, Statistical Yearbook of Indonesia 2025 and mid-year projection tables.')}
</section>
<section class="panel">
<h2>Just published</h2>
<ul class="releases">${LATEST_RELEASES.map((r) => `<li><span class="release-date">${esc(r.date)}</span> ${esc(r.text)}</li>`).join('')}</ul>
</section>
<section class="panel">
<h2>Where to look</h2>
<ul class="links">
<li><a href="#/economy">Economy</a> — GDP, growth by quarter, inflation month by month.</li>
<li><a href="#/people">People</a> — population, human development, jobs.</li>
<li><a href="#/provinces">Provinces</a> — the ten largest provinces, searchable and sortable.</li>
<li><a href="#/poverty">Poverty &amp; prices</a> — the poverty rate, the poverty line, and who is below it.</li>
<li><a href="#/sources">Sources</a> — where every number on this site comes from.</li>
</ul>
</section>`;
}

export function economy() {
  const quarters = GDP_QUARTERS_2025.map((d) => ({ label: d.quarter, value: d.value }));
  return `<h1>Economy</h1>
<p class="lede">Southeast Asia’s largest economy, in the figures BPS publishes.</p>
<section class="panel">
<h2>Gross domestic product</h2>
<dl class="facts">
<dt>GDP, 2025</dt><dd>Rp ${fmtInt(GDP.nominal2025.rpTn)} trillion at current prices</dd>
<dt>GDP, 2024</dt><dd>Rp ${fmtInt(GDP.nominal2024.rpTn)} trillion at current prices</dd>
<dt>GDP per person, 2025</dt><dd>Rp ${GDP.nominal2025.perCapitaRpM} million — about US$${fmtInt(GDP.nominal2025.perCapitaUsd)}</dd>
<dt>GDP per person, 2024</dt><dd>Rp ${GDP.nominal2024.perCapitaRpM} million — about US$${fmtInt(GDP.nominal2024.perCapitaUsd)}</dd>
</dl>
${sourceNote('BPS press releases, 5 Feb 2025 and 5 Feb 2026.')}
</section>
<section class="panel">
<h2>Growth, year by year</h2>
${barChart(GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })), { unit: '%', color: '#0b5d45' })}
<p>Growth eased from 5.31% in 2022 to 5.03% in 2024, then picked up to 5.11% in 2025.</p>
${sourceNote('BPS, annual GDP releases.')}
</section>
<section class="panel">
<h2>2025, quarter by quarter</h2>
${barChart(quarters, { unit: '%', color: '#0b5d45' })}
<p>The year finished strong: the fourth quarter grew 5.39% on a year earlier, the fastest quarter of 2025.</p>
${sourceNote('BPS, quarterly GDP releases.')}
</section>
<section class="panel">
<h2>Inflation, month by month</h2>
${barChart(INFLATION.map((d) => ({ label: d.label, value: d.value })), { unit: '%', color: '#b97d1e', labelEvery: 3, valueEvery: 3 })}
<p>Consumer-price inflation, % year on year. It ran below 2% for most of 2025, jumped to 4.76% in February 2026, and was 3.23% in October 2026 — inside Bank Indonesia’s 1.5–3.5% target range. Prices rose 0.22% in October 2026 alone. (Every third month is labelled; hovering a bar shows its month.)</p>
${sourceNote('BPS monthly CPI releases; Bank Indonesia indicator page for the target range. Latest release: 2 Nov 2026.')}
</section>`;
}

export function people() {
  return `<h1>People</h1>
<p class="lede">284.44 million people across 38 provinces and more than 17,000 islands.</p>
<section class="panel">
<h2>Where they live</h2>
${hbarChart(ISLAND_GROUPS.map((g) => ({ label: g.group, value: g.population, display: `${(g.population / 1e6).toFixed(2)}m · ${g.share}%` })), { color: '#0b5d45' })}
<p>Java holds well over half the country on about 7% of its land. The four groups shown hold 253.24 million people; the rest live in Sulawesi, Maluku and Papua.</p>
${sourceNote('BPS mid-2025 provincial tables.')}
</section>
<section class="panel">
<h2>Population over time</h2>
${lineChart(POPULATION.map((d) => ({ label: String(d.year), value: d.value })), { unit: 'm', color: '#b97d1e' })}
<p>Median age 30.4 years (UN World Population Prospects 2024), and 69.03% of the population is of working age (Ministry of Home Affairs civil-registry data, Semester II 2025).</p>
${sourceNote('BPS, Statistical Yearbook of Indonesia 2025.')}
</section>
<section class="panel">
<h2>Human development keeps climbing</h2>
${barChart(HDI.map((d) => ({ label: String(d.year), value: d.value })), { unit: '', color: '#0b5d45' })}
<p>The Human Development Index reached 75.90 in 2025 — “high” human development — up 0.88 points on 2024 and 3.09 points on 2020.</p>
${sourceNote('BPS press release No. 104/11/Th. XXVIII, 5 Nov 2025.')}
</section>
<section class="panel">
<h2>What makes up the 2025 score</h2>
<dl class="facts">${HDI_COMPONENTS_2025.map((c) => `<dt>${esc(c.label)}</dt><dd>${esc(c.value)} <span class="muted">(${esc(c.change)})</span></dd>`).join('')}</dl>
<p>Life expectancy at birth: ${LIFE_EXPECTANCY.map((d) => `${d.year}: ${d.value} years`).join(' · ')}. The gap between provinces is wide: Jakarta scored 85.0 on the index in 2025 while Highland Papua scored 54.9 — a 30.1-point gap.</p>
${sourceNote('BPS HDI 2025 release.')}
</section>
<section class="panel">
<h2>Jobs</h2>
${barChart(UNEMPLOYMENT.map((d) => ({ label: d.label, value: d.value })), { unit: '%', color: '#0b5d45' })}
<p>Open unemployment, % of the labour force. It was 4.75% in August 2026, down from 4.85% a year earlier.</p>
<dl class="facts">${LABOUR_AUG_2025.map((l) => `<dt>${esc(l.label)}</dt><dd>${esc(l.value)} <span class="muted">— ${esc(l.detail)}</span></dd>`).join('')}</dl>
<p>Most jobs are informal: 57.80% of workers had no contract or social protection in August 2025.</p>
${sourceNote('BPS Sakernas (National Labour Force Survey) releases.')}
</section>`;
}

export function provinces(state) {
  const rows = [...PROVINCES];
  const q = (state.q || '').toLowerCase();
  const filtered = rows.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  if (state.sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
  else if (state.sort === 'density') filtered.sort((a, b) => (b.density ?? -1) - (a.density ?? -1));
  else filtered.sort((a, b) => b.population - a.population);
  const top10 = [...PROVINCES].filter((p) => !p.smallest).sort((a, b) => b.population - a.population);
  return `<h1>Provinces</h1>
<p class="lede">Indonesia has 38 provinces. The ten largest hold most of the country — West Java alone has more people than Spain.</p>
<section class="panel">
<h2>The ten largest, mid-2025</h2>
${hbarChart(top10.map((p) => ({ label: p.name, value: p.population, display: `${(p.population / 1e6).toFixed(1)}m` })), { height: 330, color: '#0b5d45' })}
${sourceNote('BPS mid-2025 provincial tables.')}
</section>
<section class="panel">
<h2>Find a province</h2>
<form id="province-search" action="#/provinces" method="get">
<label for="q">Search by name, island or capital</label>
<input id="q" name="q" type="search" placeholder="e.g. Java, Medan, Papua" value="${esc(state.q || '')}">
</form>
<p class="controls">Sort by
<button type="button" data-sort="population"${state.sort !== 'name' && state.sort !== 'density' ? ' aria-pressed="true"' : ''}>Population</button>
<button type="button" data-sort="name"${state.sort === 'name' ? ' aria-pressed="true"' : ''}>Name</button>
<button type="button" data-sort="density"${state.sort === 'density' ? ' aria-pressed="true"' : ''}>Density</button>
</p>
<table>
<thead><tr><th>Province</th><th>Capital</th><th>Island</th><th>Population (mid-2025)</th><th>Density (per km²)</th></tr></thead>
<tbody id="province-rows">
${filtered.map((p) => `<tr><td>${esc(p.name)}${p.smallest ? ' <span class="muted">(smallest)</span>' : ''}</td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td>${fmtInt(p.population)}</td><td>${p.density === null ? '—' : fmtInt(p.density)}</td></tr>`).join('') || '<tr><td colspan="5">No province matches that search.</td></tr>'}
</tbody>
</table>
<p id="province-count">${filtered.length} of ${PROVINCES.length} provinces shown. South Papua is the smallest province, with 549,700 people at mid-2025; Jakarta is the densest, at 16,155 people per km².</p>
${sourceNote('BPS mid-2025 provincial tables. Land area of the country: 1,890,179.8 km².')}
</section>`;
}

export function poverty() {
  return `<h1>Poverty &amp; prices</h1>
<p class="lede">Fewer Indonesians are poor than at any point in two decades — but the line is low, and rural poverty is still much higher than urban poverty.</p>
<section class="panel">
<h2>The poverty rate is falling</h2>
${barChart(POVERTY.map((d) => ({ label: d.label, value: d.value })), { unit: '%', color: '#0b5d45' })}
<p>In March 2026, 8.07% of Indonesians — 22.93 million people — lived below the national poverty line, 920,000 fewer than a year earlier.</p>
${sourceNote('BPS Poverty Profile releases (Susenas), incl. 5 Aug 2026.')}
</section>
<section class="panel">
<h2>City and countryside, September 2025</h2>
${barChart(POVERTY_SPLIT_SEP_2025.map((d) => ({ label: d.label, value: d.value })), { unit: '%', color: '#b97d1e' })}
<p>Rural poverty (10.72%) runs well above urban poverty (6.60%). In September 2025 there were 23.36 million poor people: 11.18 million in towns and cities, 12.18 million in the countryside.</p>
${sourceNote('BPS Poverty Profile, September 2025.')}
</section>
<section class="panel">
<h2>The poverty line</h2>
<dl class="facts">${POVERTY_LINES.map((l) => `<dt>${esc(l.label)}</dt><dd>${esc(l.value)} ${esc(l.detail)}</dd>`).join('')}</dl>
<p>The line is the cost of a minimum basket of food plus a minimum of everything else. In March 2025 it worked out at about Rp 20,305 a day. By the World Bank’s line for an upper-middle-income country, far more Indonesians count as poor — the national line is a low bar, and the site says so.</p>
${sourceNote('BPS Poverty Profile releases. World Bank / BPS joint statement on poverty lines, Sep 2026.')}
</section>`;
}

export function sources() {
  return `<h1>Sources &amp; methods</h1>
<p class="lede">Every number on this site comes from the publications below. Figures are shown as published — no estimates of our own, no forecasts presented as fact.</p>
<section class="panel">
<h2>Where each figure comes from</h2>
<table>
<thead><tr><th>Figure</th><th>Source</th><th>Checked</th></tr></thead>
<tbody>
${SOURCES.map((s) => `<tr><td>${esc(s.figure)}</td><td>${esc(s.source)}</td><td>${esc(s.checked)}</td></tr>`).join('')}
</tbody>
</table>
</section>
<section class="panel">
<h2>How to read the figures</h2>
<ul>
<li><strong>Projections are not counts.</strong> The 2023–2025 population figures are BPS mid-year projections from the 2020 census, not a new headcount. The 2020 figure (270.20 million) is the census count.</li>
<li><strong>Different counters disagree.</strong> The civil registry (Dukcapil) counted 288.32 million people at the end of 2025; BPS’s mid-year projection for 2025 is 284.44 million. They use different methods and reference dates, so this site uses the BPS series throughout and says so.</li>
<li><strong>Money is nominal unless stated.</strong> GDP in rupiah is at current prices; growth rates are real (constant-price) year-on-year changes.</li>
<li><strong>“Checked” means read, not re-measured.</strong> Each figure was read from its source on the date shown; BPS revises its series, so a later release may move a number.</li>
</ul>
</section>
<section class="panel">
<h2>About this site</h2>
<p>“Indonesia in Numbers” is an independent site built for make.fun’s “Make the best national statistics site” bounty. It is not affiliated with BPS — Statistics Indonesia, Bank Indonesia, or the United Nations; it only reports their published figures, with the source named beside each one. The site is plain static files: it makes no network request and works offline.</p>
</section>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
