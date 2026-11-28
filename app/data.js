// Indonesia in Numbers — the figures.
//
// Every number below was read from the source named beside it on
// 28 November 2026 and is labelled with its reference period on the
// Sources page (#/sources). Nothing here is fetched at run time: the
// site works offline from these files alone.
//
// Sources used: BPS — Statistics Indonesia (Badan Pusat Statistik)
// press releases and the Statistical Yearbook of Indonesia 2025;
// Bank Indonesia (inflation target); UN World Population Prospects
// 2024 (median age); Ministry of Home Affairs civil-registry data
// (Dukcapil) for the working-age share.

export const META = {
  country: 'Indonesia',
  updated: '28 November 2026',
  currency: 'Indonesian rupiah (Rp)',
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { label: 'Population', value: '284.44m', detail: 'mid-2025, BPS projection', route: '#/people' },
  { label: 'GDP', value: 'Rp 23,821tn', detail: '2025, current prices, BPS', route: '#/economy' },
  { label: 'GDP growth', value: '5.11%', detail: '2025, year on year, BPS', route: '#/economy' },
  { label: 'Inflation', value: '3.23%', detail: 'Oct 2026, year on year, BPS', route: '#/economy' },
  { label: 'Poverty rate', value: '8.07%', detail: 'Mar 2026, BPS', route: '#/poverty' },
  { label: 'Human Development Index', value: '75.90', detail: '2025, BPS — high', route: '#/people' },
];

// Population, millions. 1960 and 2020 are census-based; 2023–2025 are
// BPS mid-year projections from the 2020 census.
export const POPULATION = [
  { year: 1960, value: 88.7, note: 'Census-based series' },
  { year: 2020, value: 270.2, note: 'Population Census 2020' },
  { year: 2023, value: 278.7, note: 'Mid-year projection' },
  { year: 2024, value: 281.6, note: 'Mid-year projection' },
  { year: 2025, value: 284.44, note: 'Mid-year projection' },
];

// Real GDP growth, % year on year (BPS).
export const GDP_GROWTH = [
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Quarterly real GDP growth 2025, % year on year (BPS).
export const GDP_QUARTERS_2025 = [
  { quarter: 'Q1', value: 4.87 },
  { quarter: 'Q2', value: 5.12 },
  { quarter: 'Q3', value: 5.04 },
  { quarter: 'Q4', value: 5.39 },
];

export const GDP = {
  nominal2024: { rpTn: 22138.96, perCapitaRpM: 78.62, perCapitaUsd: 4960 },
  nominal2025: { rpTn: 23821.1, perCapitaRpM: 83.7, perCapitaUsd: 5083 },
};

// Consumer-price inflation, % year on year (BPS). 2026 runs to October,
// the latest release at the time of writing (released 2 Nov 2026).
export const INFLATION = [
  { label: 'Jan 2025', value: 0.76 },
  { label: 'Feb 2025', value: -0.09 },
  { label: 'Mar 2025', value: 1.03 },
  { label: 'Apr 2025', value: 1.95 },
  { label: 'May 2025', value: 1.6 },
  { label: 'Jun 2025', value: 1.87 },
  { label: 'Jul 2025', value: 2.37 },
  { label: 'Aug 2025', value: 2.31 },
  { label: 'Sep 2025', value: 2.65 },
  { label: 'Oct 2025', value: 2.86 },
  { label: 'Nov 2025', value: 2.72 },
  { label: 'Dec 2025', value: 2.92 },
  { label: 'Jan 2026', value: 3.55 },
  { label: 'Feb 2026', value: 4.76 },
  { label: 'Mar 2026', value: 3.48 },
  { label: 'Apr 2026', value: 2.42 },
  { label: 'May 2026', value: 3.08 },
  { label: 'Jun 2026', value: 3.34 },
  { label: 'Jul 2026', value: 2.88 },
  { label: 'Aug 2026', value: 3.19 },
  { label: 'Sep 2026', value: 3.28 },
  { label: 'Oct 2026', value: 3.23 },
];

// Human Development Index (BPS) and its components.
export const HDI = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

export const HDI_COMPONENTS_2025 = [
  { label: 'Life expectancy at birth', value: '74.47 years', change: '+0.32 years on 2024' },
  { label: 'Expected years of schooling', value: '13.30 years', change: '+0.09 years on 2024' },
  { label: 'Mean years of schooling', value: '9.07 years', change: '+0.22 years on 2024' },
  { label: 'Adjusted real expenditure per capita', value: 'Rp 12,802,000 / year', change: '+Rp 461,000 on 2024' },
];

export const LIFE_EXPECTANCY = [
  { year: 2020, value: 73.37 },
  { year: 2024, value: 74.15 },
  { year: 2025, value: 74.47 },
];

// Open unemployment rate, % of the labour force (BPS Sakernas).
export const UNEMPLOYMENT = [
  { label: 'Feb 2024', value: 4.82 },
  { label: 'Feb 2025', value: 4.76 },
  { label: 'Aug 2025', value: 4.85 },
  { label: 'Aug 2026', value: 4.75 },
];

export const LABOUR_AUG_2025 = [
  { label: 'Open unemployment', value: '4.85%', detail: '7.46 million people out of work' },
  { label: 'Labour force', value: '155.37m', detail: 'August 2026, BPS Sakernas' },
  { label: 'Informal jobs', value: '57.80%', detail: '84.58 million workers, Aug 2025' },
  { label: 'Underemployed', value: '7.91%', detail: '11.6 million people working under 35 hours a week and wanting more, Aug 2025' },
  { label: 'Working full-time', value: '67.32%', detail: 'Aug 2025' },
  { label: 'Average monthly wage', value: 'Rp 3.33m', detail: 'Employees, Aug 2025' },
];

// Poverty headcount, % of population (BPS, Susenas).
export const POVERTY = [
  { label: 'Mar 2024', value: 9.03, people: null },
  { label: 'Sep 2024', value: 8.57, people: null },
  { label: 'Mar 2025', value: 8.47, people: '23.85m' },
  { label: 'Sep 2025', value: 8.25, people: '23.36m' },
  { label: 'Mar 2026', value: 8.07, people: '22.93m' },
];

export const POVERTY_LINES = [
  { label: 'Mar 2025', value: 'Rp 609,160', detail: 'per person per month' },
  { label: 'Sep 2025', value: 'Rp 641,443', detail: 'per person per month' },
  { label: 'Mar 2026', value: 'Rp 669,235', detail: 'per person per month' },
];

export const POVERTY_SPLIT_SEP_2025 = [
  { label: 'Urban areas', value: 6.6 },
  { label: 'Rural areas', value: 10.72 },
];

// Population by island group, mid-2025 (BPS).
export const ISLAND_GROUPS = [
  { group: 'Java', population: 158079100, share: 55.6 },
  { group: 'Sumatra', population: 62259500, share: 21.9 },
  { group: 'Kalimantan', population: 17951300, share: 6.3 },
  { group: 'Nusa Tenggara', population: 15935000, share: 5.6 },
];

// Ten largest provinces, mid-2025 population (BPS). South Papua is
// included as the smallest province for contrast.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', population: 50759000, density: 1370, island: 'Java' },
  { name: 'East Java', capital: 'Surabaya', population: 42089300, density: 876, island: 'Java' },
  { name: 'Central Java', capital: 'Semarang', population: 38233900, density: 1113, island: 'Java' },
  { name: 'North Sumatra', capital: 'Medan', population: 15785800, density: 218, island: 'Sumatra' },
  { name: 'Banten', capital: 'Serang', population: 12537400, density: 1341, island: 'Java' },
  { name: 'Jakarta', capital: 'Central Jakarta', population: 10678000, density: 16155, island: 'Java' },
  { name: 'South Sumatra', capital: 'Palembang', population: 8928500, density: 103, island: 'Sumatra' },
  { name: 'Riau', capital: 'Pekanbaru', population: 6811200, density: 76, island: 'Sumatra' },
  { name: 'West Sumatra', capital: 'Padang', population: 5914300, density: 140, island: 'Sumatra' },
  { name: 'Aceh', capital: 'Banda Aceh', population: 5626000, density: 99, island: 'Sumatra' },
  { name: 'South Papua', capital: 'Salor', population: 549700, density: null, island: 'Papua', smallest: true },
];

// What was just published — the latest release behind each headline.
export const LATEST_RELEASES = [
  { date: '5 Feb 2026', text: 'BPS: the economy grew 5.11% in 2025; GDP reached Rp 23,821.1 trillion.' },
  { date: '2 Nov 2026', text: 'BPS: inflation was 3.23% year on year in October 2026, inside Bank Indonesia’s 1.5–3.5% target.' },
  { date: '5 Nov 2026', text: 'BPS: open unemployment was 4.75% in August 2026; the labour force was 155.37 million.' },
  { date: '5 Aug 2026', text: 'BPS: poverty fell to 8.07% in March 2026 — 22.93 million people, 920,000 fewer than a year earlier.' },
  { date: '5 Nov 2025', text: 'BPS: the Human Development Index reached 75.90 in 2025, up 0.88 points on 2024.' },
  { date: '2025', text: 'BPS Statistical Yearbook 2025: mid-year population 284.44 million; 38 provinces.' },
];

// Every figure's provenance, shown on the Sources page.
export const SOURCES = [
  { figure: 'Population 284.44m (mid-2025); 281.6m (2024); 278.7m (2023); 270.20m (2020 census)', source: 'BPS — Statistics Indonesia, Statistical Yearbook 2025 and mid-year projection tables', checked: '28 Nov 2026' },
  { figure: 'Population by province and island group, mid-2025', source: 'BPS mid-2025 provincial tables (via Wikipedia, “Provinces of Indonesia”, citing BPS)', checked: '28 Nov 2026' },
  { figure: 'GDP 2025: Rp 23,821.1tn, growth 5.11%; GDP per capita Rp 83.7m (US$5,083)', source: 'BPS press release, 5 Feb 2026', checked: '28 Nov 2026' },
  { figure: 'GDP 2024: Rp 22,138.96tn, growth 5.03%; GDP per capita Rp 78.62m (US$4,960)', source: 'BPS press release, 5 Feb 2025', checked: '28 Nov 2026' },
  { figure: 'GDP growth 2021–2025 and quarterly growth 2025', source: 'BPS quarterly releases (Q1 4.87%, Q2 5.12%, Q3 5.04%, Q4 5.39%)', checked: '28 Nov 2026' },
  { figure: 'Inflation, monthly year-on-year, Jan 2025 – Oct 2026', source: 'BPS monthly CPI releases; Bank Indonesia indicator page for the 1.5–3.5% target range', checked: '28 Nov 2026' },
  { figure: 'HDI 75.90 (2025); components; life expectancy 74.47 years', source: 'BPS press release No. 104/11/Th. XXVIII, 5 Nov 2025', checked: '28 Nov 2026' },
  { figure: 'HDI by province: Jakarta 85.0, Highland Papua 54.9 (2025)', source: 'BPS HDI 2025 release, via Profil Kesehatan Indonesia atlas', checked: '28 Nov 2026' },
  { figure: 'Unemployment 4.75% (Aug 2026), 4.85% (Aug 2025), 4.76% (Feb 2025), 4.82% (Feb 2024)', source: 'BPS Sakernas (National Labour Force Survey) releases', checked: '28 Nov 2026' },
  { figure: 'Informal jobs 57.80%, underemployment 7.91%, average wage Rp 3.33m (Aug 2025)', source: 'BPS Sakernas, Aug 2025 release', checked: '28 Nov 2026' },
  { figure: 'Poverty 8.07% (Mar 2026), 8.25% (Sep 2025), 8.47% (Mar 2025); poverty lines', source: 'BPS Poverty Profile releases (Susenas), incl. 5 Aug 2026', checked: '28 Nov 2026' },
  { figure: 'Working-age share 69.03% of the population', source: 'Ministry of Home Affairs (Dukcapil), clean population data Semester II 2025', checked: '28 Nov 2026' },
  { figure: 'Median age 30.4 years (2025)', source: 'UN World Population Prospects 2024', checked: '28 Nov 2026' },
  { figure: 'Land area 1,890,179.8 km²; 38 provinces; 17,000+ islands', source: 'BPS / Statistical Yearbook of Indonesia 2025', checked: '28 Nov 2026' },
];
