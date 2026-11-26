// Nusantara Statistics — data file.
// Every figure below is a real, published figure from Badan Pusat Statistik
// (BPS, Statistics Indonesia), checked 26 November 2026. Each section names
// its source release so a visitor can verify it. Nothing here is estimated
// or invented: where BPS has not published a number, this file does not
// carry one.

export const SITE = {
  name: 'Nusantara Statistics',
  tagline: 'Indonesia in numbers',
  updated: '26 November 2026',
  country: 'Indonesia',
};

export const SOURCES = [
  { label: 'Population — SUPAS 2025', detail: 'BPS, Berita Resmi Statistik No. 51/05/Th. XXIX, 5 May 2026. Population by province from the BPS SUPAS 2025 tables.' },
  { label: 'Economy — GDP 2024 & 2025', detail: 'BPS releases of 5 February 2025 (2024) and 5 February 2026 (2025). PPP per-capita figure: World Bank WDI.' },
  { label: 'Prices — inflation', detail: 'BPS, Berita Resmi Statistik No. 01/01/Th. XXVIII, 2 January 2025; Bank Indonesia.' },
  { label: 'Labour — Sakernas', detail: 'BPS, Berita Resmi Statistik No. 83/11/Th. XXVII, 5 November 2024 (August 2024 round).' },
  { label: 'Poverty', detail: 'BPS, “Profil Kemiskinan di Indonesia September 2024”, 15 January 2025; later updates to March 2026.' },
  { label: 'Human development — HDI', detail: 'BPS, Berita Resmi Statistik, 5 November 2026 (HDI 2026); earlier years from the same annual series.' },
  { label: 'Trade', detail: 'BPS, Laporan Bulanan Data Sosial Ekonomi, December 2024 edition.' },
];

export const POPULATION = {
  total: 284667253,
  totalLabel: '284.67 million',
  year: 2025,
  growth: 1.08,
  java: 158410000,
  javaShare: 55.65,
  dependency: 45.05,
  elderly: 11.97,
  // Millions of people, census and intercensal survey results.
  series: [
    { year: 2010, value: 237.64, label: 'SP2010' },
    { year: 2015, value: 255.18, label: 'SUPAS 2015' },
    { year: 2020, value: 270.20, label: 'SP2020' },
    { year: 2025, value: 284.67, label: 'SUPAS 2025' },
  ],
  generations: [
    { name: 'Post-Gen Z (born 2013–)', value: 55.93 },
    { name: 'Gen Z (1997–2012)', value: 70.98 },
    { name: 'Millennial (1981–1996)', value: 69.30 },
    { name: 'Gen X (1965–1980)', value: 56.08 },
    { name: 'Baby Boomer (1946–1964)', value: 29.35 },
    { name: 'Pre-Boomer (1945 and earlier)', value: 3.04 },
  ],
  provinces: [
    { name: 'Jawa Barat', pop: 50942801, island: 'Java' },
    { name: 'Jawa Timur', pop: 42111119, island: 'Java' },
    { name: 'Jawa Tengah', pop: 38261423, island: 'Java' },
    { name: 'Sumatera Utara', pop: 15801821, island: 'Sumatra' },
    { name: 'Banten', pop: 12582516, island: 'Java' },
    { name: 'DKI Jakarta', pop: 10724334, island: 'Java' },
    { name: 'Sulawesi Selatan', pop: 9571273, island: 'Sulawesi' },
    { name: 'Lampung', pop: 9531282, island: 'Sumatra' },
    { name: 'Sumatera Selatan', pop: 8935870, island: 'Sumatra' },
    { name: 'Riau', pop: 6817892, island: 'Sumatra' },
    { name: 'Sumatera Barat', pop: 5920701, island: 'Sumatra' },
    { name: 'Kalimantan Barat', pop: 5771745, island: 'Kalimantan' },
    { name: 'Nusa Tenggara Timur', pop: 5749684, island: 'Nusa Tenggara' },
    { name: 'Nusa Tenggara Barat', pop: 5738081, island: 'Nusa Tenggara' },
    { name: 'Aceh', pop: 5631760, island: 'Sumatra' },
    { name: 'Bali', pop: 4463510, island: 'Bali' },
    { name: 'Kalimantan Selatan', pop: 4327375, island: 'Kalimantan' },
    { name: 'Kalimantan Timur', pop: 4050637, island: 'Kalimantan' },
    { name: 'DI Yogyakarta', pop: 3783309, island: 'Java' },
    { name: 'Jambi', pop: 3772062, island: 'Sumatra' },
    { name: 'Sulawesi Tengah', pop: 3158895, island: 'Sulawesi' },
    { name: 'Kalimantan Tengah', pop: 2847856, island: 'Kalimantan' },
    { name: 'Sulawesi Tenggara', pop: 2840318, island: 'Sulawesi' },
    { name: 'Sulawesi Utara', pop: 2723020, island: 'Sulawesi' },
    { name: 'Kepulauan Riau', pop: 2215913, island: 'Sumatra' },
    { name: 'Bengkulu', pop: 2140142, island: 'Sumatra' },
    { name: 'Maluku', pop: 1972606, island: 'Maluku' },
    { name: 'Kepulauan Bangka Belitung', pop: 1552391, island: 'Sumatra' },
    { name: 'Sulawesi Barat', pop: 1527159, island: 'Sulawesi' },
    { name: 'Papua Tengah', pop: 1493906, island: 'Papua' },
    { name: 'Papua Pegunungan', pop: 1486352, island: 'Papua' },
    { name: 'Maluku Utara', pop: 1375306, island: 'Maluku' },
    { name: 'Gorontalo', pop: 1243416, island: 'Sulawesi' },
    { name: 'Papua', pop: 1074761, island: 'Papua' },
    { name: 'Kalimantan Utara', pop: 750146, island: 'Kalimantan' },
    { name: 'Papua Barat Daya', pop: 637189, island: 'Papua' },
    { name: 'Papua Barat', pop: 588374, island: 'Papua' },
    { name: 'Papua Selatan', pop: 550308, island: 'Papua' },
  ],
};

export const ECONOMY = {
  // GDP at current prices, trillion rupiah.
  gdpNominal: [
    { year: 2024, value: 22139 },
    { year: 2025, value: 23821.1 },
  ],
  growth: [
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  perCapita: [
    { year: 2024, rp: 78.61, usd: 4960.3 },
    { year: 2025, rp: 83.7, usd: 5083.4 },
  ],
  pppPerCapita2024: 16515.3,
  gdpUsd2024: 1.40,
  trade: {
    exportsDec2024: 23.46,
    importsDec2024: 21.22,
    nonOilExportsDec2024: 21.92,
    manufacturingExportsDec2024: 17.61,
    surplusNov2024: 4.42,
    surplusJanNov2024: 28.86,
    reservesNov2024: 150.2,
  },
};

export const PRICES = {
  inflationYoy: [
    { label: 'Dec 2023', value: 2.61 },
    { label: 'Nov 2024', value: 1.55 },
    { label: 'Dec 2024', value: 1.57 },
  ],
  latest: { label: 'December 2024', yoy: 1.57, mom: 0.44, ytd: 1.57, core: 2.26, ihk: 106.80 },
  target: '2.5% ± 1%',
};

export const LABOUR = {
  // Open unemployment rate (TPT), percent, August rounds.
  tpt: [
    { year: 2019, value: 5.23 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
  unemployed: 7.47,
  labourForce: 152.11,
  avgWage: 3.27,
};

export const POVERTY = {
  series: [
    { label: 'Mar 2024', rate: 9.03, people: 25.22 },
    { label: 'Sep 2024', rate: 8.57, people: 24.06 },
    { label: 'Mar 2025', rate: 8.47, people: 23.85 },
    { label: 'Sep 2025', rate: 8.25, people: 23.36 },
    { label: 'Mar 2026', rate: 8.07, people: 22.93 },
  ],
  lineSep2024: 595242,
  extremeSep2024: 1.13,
  javaShare: 52.45,
  byProvince: [
    { name: 'Nusa Tenggara Barat', rate: 11.91 },
    { name: 'Jawa Timur', rate: 9.50 },
    { name: 'Jawa Barat', rate: 7.08 },
    { name: 'Kalimantan Timur', rate: 5.51 },
  ],
};

export const DEVELOPMENT = {
  hdi: [
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.90 },
    { year: 2026, value: 76.59 },
  ],
  components: [
    { year: 2024, life: 74.15, schoolExp: 13.21, schoolMean: 8.85, spend: 12.341 },
    { year: 2025, life: 74.47, schoolExp: 13.30, schoolMean: 9.07, spend: 12.802 },
    { year: 2026, life: 74.68, schoolExp: 13.34, schoolMean: 9.16, spend: 13.37 },
  ],
  topProvinces: [
    { name: 'DKI Jakarta', value: 85.05 },
    { name: 'DI Yogyakarta', value: 82.48 },
    { name: 'Kepulauan Riau', value: 80.53 },
  ],
};

export function fmtInt(n) {
  return n.toLocaleString('en-US');
}
export function fmtMillions(n) {
  return (n / 1e6).toFixed(2) + ' million';
}
export function shareOf(pop) {
  return ((pop / POPULATION.total) * 100).toFixed(2) + '%';
}
