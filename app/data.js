// DataNusa — the figures behind the site. Every number is a real published
// figure for Indonesia, with its source and year noted where it is shown.
// Sources: Badan Pusat Statistik (BPS) — Sensus Penduduk 2020, Proyeksi
// Penduduk, Berita Resmi Statistik (pertumbuhan ekonomi, inflasi, TPT,
// kemiskinan, IPM), Statistik Indonesia 2025.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta (Ibu Kota Nusantara dalam pembangunan)',
  provinces: 38,
  islands: '17.508 pulau',
  currency: 'Rupiah (IDR)',
  updated: 'Februari 2025',
};

// One row per year. Values are the published annual figures.
export const SERIES = {
  population: {
    label: 'Jumlah penduduk',
    unit: 'juta jiwa',
    source: 'BPS, Proyeksi Penduduk & Sensus 2020',
    values: { 2019: 268.1, 2020: 270.2, 2021: 272.7, 2022: 275.8, 2023: 278.7, 2024: 281.6 },
  },
  gdpGrowth: {
    label: 'Pertumbuhan ekonomi (PDB)',
    unit: '% (y-on-y)',
    source: 'BPS, Berita Resmi Statistik PDB',
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  gdpNominal: {
    label: 'PDB harga berlaku',
    unit: 'Rp triliun',
    source: 'BPS, PDB menurut lapangan usaha',
    values: { 2019: 15833, 2020: 15434, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
  },
  gdpPerCapita: {
    label: 'PDB per kapita',
    unit: 'US$',
    source: 'BPS, PDB per kapita',
    values: { 2019: 4135, 2020: 3926, 2021: 4350, 2022: 4784, 2023: 4919, 2024: 4960 },
  },
  inflation: {
    label: 'Inflasi (Desember, y-on-y)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik Inflasi',
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  unemployment: {
    label: 'Tingkat pengangguran terbuka',
    unit: '%',
    source: 'BPS, Sakernas (Agustus)',
    values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  },
  poverty: {
    label: 'Tingkat kemiskinan',
    unit: '%',
    source: 'BPS, Profil Kemiskinan (September)',
    values: { 2019: 9.22, 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
  },
  hdi: {
    label: 'Indeks Pembangunan Manusia',
    unit: 'skor (0–100)',
    source: 'BPS, Indeks Pembangunan Manusia',
    values: { 2019: 71.92, 2020: 71.94, 2021: 72.29, 2022: 73.86, 2023: 74.39, 2024: 75.02 },
  },
  gini: {
    label: 'Rasio gini',
    unit: 'skor (0–1)',
    source: 'BPS, Gini Ratio (September)',
    values: { 2019: 0.38, 2020: 0.385, 2021: 0.381, 2022: 0.381, 2023: 0.376, 2024: 0.379 },
  },
  exports: {
    label: 'Ekspor',
    unit: 'US$ miliar',
    source: 'BPS, Statistik Ekspor',
    values: { 2019: 167.7, 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7 },
  },
  imports: {
    label: 'Impor',
    unit: 'US$ miliar',
    source: 'BPS, Statistik Impor',
    values: { 2019: 171.3, 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
  },
};

// Ten most populous provinces, 2024 (BPS Proyeksi Penduduk, juta jiwa).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, capital: 'Bandung', growth: 1.16 },
  { name: 'Jawa Timur', pop: 41.81, capital: 'Surabaya', growth: 0.62 },
  { name: 'Jawa Tengah', pop: 37.89, capital: 'Semarang', growth: 0.85 },
  { name: 'Sumatera Utara', pop: 15.59, capital: 'Medan', growth: 1.05 },
  { name: 'Banten', pop: 12.43, capital: 'Serang', growth: 1.36 },
  { name: 'DKI Jakarta', pop: 10.56, capital: 'Jakarta', growth: 0.67 },
  { name: 'Sulawesi Selatan', pop: 9.52, capital: 'Makassar', growth: 1.04 },
  { name: 'Lampung', pop: 9.08, capital: 'Bandar Lampung', growth: 0.93 },
  { name: 'Sumatera Selatan', pop: 8.84, capital: 'Palembang', growth: 1.07 },
  { name: 'Riau', pop: 6.91, capital: 'Pekanbaru', growth: 1.42 },
];

// Share of GDP by sector, 2024 (BPS, PDB menurut lapangan usaha).
export const SECTORS_2024 = [
  { name: 'Industri pengolahan', share: 18.9 },
  { name: 'Perdagangan', share: 12.9 },
  { name: 'Pertanian', share: 12.5 },
  { name: 'Konstruksi', share: 9.9 },
  { name: 'Pertambangan', share: 8.6 },
  { name: 'Lainnya', share: 37.2 },
];

// Latest official releases, newest first.
export const RELEASES = [
  { date: '5 Feb 2025', title: 'Pertumbuhan ekonomi 2024 mencapai 5,03%', detail: 'PDB harga berlaku Rp22.139 triliun; PDB per kapita US$4.960.' },
  { date: '15 Jan 2025', title: 'Kemiskinan September 2024 turun ke 8,57%', detail: '24,06 juta penduduk miskin; terendah sejak 2019.' },
  { date: '2 Jan 2025', title: 'Inflasi Desember 2024 sebesar 1,57% (y-on-y)', detail: 'Inflasi tahunan terendah dalam lima tahun terakhir.' },
  { date: '5 Nov 2024', title: 'Pengangguran Agustus 2024 turun ke 4,91%', detail: 'TPT terendah sejak 2019; 144,64 juta orang bekerja.' },
  { date: '1 Nov 2024', title: 'IPM 2024 naik ke 75,02', detail: 'Status pembangunan manusia "tinggi"; umur harapan hidup 74,15 tahun.' },
];

export function valueAt(seriesKey, year) {
  return SERIES[seriesKey].values[year];
}

export function changeSince(seriesKey, fromYear, toYear) {
  return valueAt(seriesKey, toYear) - valueAt(seriesKey, fromYear);
}
