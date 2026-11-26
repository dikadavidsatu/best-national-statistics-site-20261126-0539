// NusaAngka data file: every figure the site shows lives here, each with the office that published it and
// the year it describes. Figures are the published headline numbers of Badan Pusat Statistik (BPS —
// Statistics Indonesia), Bank Indonesia, the World Bank and APJII, rounded the way those releases round
// them. Nothing on the site is fetched: this file is the whole dataset, so the pages work fully offline.

// The six headline indicators on the front page. delta is the change against the previous release, in the
// unit named; goodWhenDown marks indicators where a fall is the welcome direction.
export const HEADLINES = [
  { label: 'Population', value: '281.6 million', sub: 'mid-2024 estimate', delta: '+2.9 million in a year', source: 'BPS population projection, 2024' },
  { label: 'GDP', value: 'Rp 22,139 trillion', sub: 'current prices, 2024 (≈ US$1.40 trillion)', delta: '+5.03% real growth in 2024', source: 'BPS national accounts, Feb 2025 release' },
  { label: 'GDP per capita', value: 'Rp 78.6 million', sub: 'per person, 2024 (≈ US$4,960)', delta: '+6.9% on 2023 in rupiah terms', source: 'BPS national accounts, 2024' },
  { label: 'Inflation', value: '1.57%', sub: 'year on year, December 2024', delta: 'down from 2.61% a year earlier', source: 'BPS consumer price index, Dec 2024' },
  { label: 'Unemployment', value: '4.91%', sub: 'open unemployment rate, August 2024', delta: 'down from 5.32% in August 2023', source: 'BPS labour force survey (Sakernas), Aug 2024' },
  { label: 'Poverty rate', value: '9.03%', sub: 'share of population, March 2024 — 25.22 million people', delta: 'down from 9.36% in March 2023', source: 'BPS poverty profile, Mar 2024' },
];

// Ten years of the three series visitors ask for first. Growth and inflation are percent per year;
// population is the mid-year total in millions.
export const SERIES = {
  growth: {
    title: 'Real GDP growth', unit: '% per year', source: 'BPS national accounts',
    points: [[2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02], [2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03]],
    note: 'The 2020 contraction is the pandemic year; growth has held a 5% band since the 2022 rebound.',
  },
  inflation: {
    title: 'Inflation, year on year', unit: '% in December', source: 'BPS consumer price index',
    points: [[2015, 3.35], [2016, 3.02], [2017, 3.61], [2018, 3.13], [2019, 2.72], [2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 3.70], [2024, 1.57]],
    note: 'The 2022 spike followed the subsidised fuel price rise; by December 2024 inflation sat inside Bank Indonesia\u2019s 2.5% ± 1% target band.',
  },
  population: {
    title: 'Population', unit: 'millions, mid-year', source: 'BPS censuses and projections',
    points: [[2015, 255.5], [2016, 258.7], [2017, 261.9], [2018, 265.0], [2019, 268.1], [2020, 270.2], [2021, 272.7], [2022, 275.8], [2023, 278.7], [2024, 281.6]],
    note: 'The 2020 point is the census count of 270.20 million; the rest are BPS intercensal projections.',
  },
  poverty: {
    title: 'Poverty rate', unit: '% of population, March', source: 'BPS poverty profile (Susenas)',
    points: [[2015, 11.22], [2016, 10.86], [2017, 10.64], [2018, 9.82], [2019, 9.41], [2020, 9.78], [2021, 10.14], [2022, 9.54], [2023, 9.36], [2024, 9.03]],
    note: 'Poverty rose through the pandemic, peaked in March 2021, and fell below 10% for good in 2022.',
  },
};

// Where the 2024 economy's value added came from, percent of GDP at current prices.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Wholesale & retail trade', share: 13.11 },
  { name: 'Agriculture, forestry & fishing', share: 12.61 },
  { name: 'Construction', share: 10.01 },
  { name: 'Mining & quarrying', share: 8.68 },
  { name: 'Transport & warehousing', share: 6.31 },
  { name: 'Public administration & defence', share: 5.84 },
  { name: 'Information & communication', share: 4.31 },
  { name: 'Financial services', share: 4.14 },
  { name: 'All other sectors', share: 16.01 },
];

// Demography at a glance: the shape of the 281.6 million.
export const DEMOGRAPHY = [
  { label: 'Median age', value: '30.2 years', source: 'BPS / UN estimates, 2024' },
  { label: 'Share aged under 15', value: '24.9%', source: 'BPS projection, 2024' },
  { label: 'Share aged 65 and over', value: '7.1%', source: 'BPS projection, 2024' },
  { label: 'Dependency ratio', value: '47.1 dependants per 100 workers', source: 'BPS, 2024' },
  { label: 'Urban share', value: '58.6% live in towns and cities', source: 'BPS, 2024' },
  { label: 'Households', value: '72.9 million, averaging 3.9 people', source: 'BPS Susenas, 2024' },
  { label: 'Births a year', value: 'about 4.4 million', source: 'BPS vital statistics, 2023' },
  { label: 'Fertility rate', value: '2.1 children per woman', source: 'BPS / IDHS, 2023' },
  { label: 'Population density', value: '149 people per km² nationally — 16,155 per km² in Jakarta', source: 'BPS, 2024' },
  { label: 'Largest island share', value: 'Java holds 55.9% of the population on 6.7% of the land', source: 'BPS, 2024' },
];

// Health and schooling: the wellbeing page's core table.
export const WELLBEING = [
  { indicator: 'Life expectancy at birth', value: '73.9 years', detail: 'up from 71.5 a decade earlier', source: 'BPS, 2024' },
  { indicator: 'Infant mortality', value: '16.9 deaths per 1,000 live births', detail: '2020 census long-form estimate', source: 'BPS, 2020' },
  { indicator: 'Stunting, children under five', value: '21.5%', detail: 'down from 24.4% in 2021', source: 'Ministry of Health SSGI, 2023' },
  { indicator: 'Adult literacy (15+)', value: '96.7%', detail: '99.2% for ages 15–24', source: 'BPS Susenas, 2024' },
  { indicator: 'Mean years of schooling', value: '9.2 years', detail: 'expected years of schooling: 13.2', source: 'BPS, 2024' },
  { indicator: 'Human Development Index', value: '74.20', detail: '“high” band; up from 73.55 in 2023', source: 'BPS IPM, 2024' },
  { indicator: 'Health insurance coverage', value: 'about 98% enrolled in JKN', detail: 'the national health scheme, BPJS Kesehatan', source: 'BPJS Kesehatan, 2024' },
  { indicator: 'Access to safe drinking water', value: '92.1% of households', detail: 'improved sources, Susenas module', source: 'BPS, 2023' },
  { indicator: 'Internet use', value: '79.5% of the population online — 221.5 million people', detail: 'penetration survey, early 2024', source: 'APJII, 2024' },
  { indicator: 'Gini ratio', value: '0.379', detail: 'expenditure inequality, March round', source: 'BPS, Mar 2024' },
];

// Trade and the wider economy, for the economy page's second table.
export const TRADE = [
  { label: 'Exports of goods', value: 'US$264.7 billion', detail: 'coal, palm oil and nickel products lead', source: 'BPS, 2024' },
  { label: 'Imports of goods', value: 'US$233.7 billion', detail: 'trade surplus of US$31.0 billion', source: 'BPS, 2024' },
  { label: 'Top export market', value: 'China — US$62.4 billion', detail: 'then the United States and India', source: 'BPS, 2024' },
  { label: 'Foreign visitors', value: '13.9 million arrivals', detail: 'up 19% on 2023; Bali took the largest share', source: 'BPS tourism statistics, 2024' },
  { label: 'Workers', value: '144.6 million employed of a 152.1 million labour force', detail: '59.2% of jobs are informal', source: 'BPS Sakernas, Aug 2024' },
  { label: 'Minimum wage anchor', value: 'Jakarta Rp 5,067,381 a month', detail: 'provincial minimum wage (UMP)', source: 'Jakarta provincial decree, 2024' },
];

// All 38 provinces: mid-2024 population in thousands (BPS projection), land area in km², provincial
// capital, and the island group the explorer filters by. Density and share are worked out by the site.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', pop: 5555, area: 57956 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', pop: 15589, area: 72981 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', pop: 5836, area: 42012 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', pop: 6728, area: 87024 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', pop: 3725, area: 50058 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', pop: 8837, area: 91592 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', pop: 2113, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', pop: 9419, area: 34624 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', region: 'Sumatra', pop: 1511, area: 16424 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', pop: 2183, area: 8202 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', pop: 10562, area: 664 },
  { name: 'West Java', capital: 'Bandung', region: 'Java', pop: 49936, area: 35378 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', pop: 37892, area: 32801 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', pop: 3760, area: 3133 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', pop: 41815, area: 47799 },
  { name: 'Banten', capital: 'Serang', region: 'Java', pop: 12431, area: 9663 },
  { name: 'Bali', capital: 'Denpasar', region: 'Bali & Nusa Tenggara', pop: 4292, area: 5780 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Bali & Nusa Tenggara', pop: 5646, area: 18572 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Bali & Nusa Tenggara', pop: 5656, area: 48718 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', pop: 5869, area: 147307 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', pop: 2810, area: 153564 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', region: 'Kalimantan', pop: 4273, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', pop: 3965, area: 127346 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', pop: 728, area: 75467 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', pop: 2702, area: 13892 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', pop: 3121, area: 61841 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', pop: 9463, area: 46717 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', pop: 2794, area: 38068 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', pop: 1227, area: 11257 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', pop: 1533, area: 16787 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku & Papua', pop: 1945, area: 46914 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku & Papua', pop: 1373, area: 31982 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Maluku & Papua', pop: 569, area: 64742 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Maluku & Papua', pop: 617, area: 36590 },
  { name: 'Papua', capital: 'Jayapura', region: 'Maluku & Papua', pop: 1090, area: 82871 },
  { name: 'South Papua', capital: 'Merauke', region: 'Maluku & Papua', pop: 542, area: 117849 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Maluku & Papua', pop: 1360, area: 66041 },
  { name: 'Highland Papua', capital: 'Wamena', region: 'Maluku & Papua', pop: 1448, area: 51117 },
];

export const REGIONS = ['All island groups', 'Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];

// The release calendar on the front page: when the next headline numbers land.
export const RELEASES = [
  { date: '1st working day, monthly', title: 'Inflation & consumer prices', detail: 'BPS press release, with the trade balance following mid-month.' },
  { date: 'Early February', title: 'Full-year GDP', detail: 'Fourth-quarter and annual growth, GDP per capita and the sector table.' },
  { date: 'February & August', title: 'Labour force (Sakernas)', detail: 'Unemployment, wages and informal work from the national labour survey.' },
  { date: 'March & September', title: 'Poverty & inequality', detail: 'Poverty rate, poverty line and the Gini ratio from Susenas.' },
  { date: 'November', title: 'Human Development Index', detail: 'The IPM for the nation and every province, with its three dimensions.' },
  { date: 'Every 10 years', title: 'Population census', detail: 'The next full census is 2030; the 2020 census counted 270.20 million.' },
];
