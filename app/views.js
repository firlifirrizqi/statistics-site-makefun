// views.js — the HTML for each page, built from data.js. Every value is
// escaped before it goes into the page, and every figure carries its source.

import { COUNTRY, PROVINCES, RELEASES, SECTORS_2024, SERIES, YEARS, valueAt } from './data.js';
import { barChart, donutChart, hbarList, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 2) => Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmt0 = (n) => Number(n).toLocaleString('id-ID', { maximumFractionDigits: 0 });

function nav(active) {
  const links = [
    ['#/', 'Beranda', 'home'],
    ['#/ekonomi', 'Ekonomi', 'economy'],
    ['#/penduduk', 'Penduduk', 'people'],
    ['#/provinsi', 'Provinsi', 'provinces'],
    ['#/sumber', 'Sumber Data', 'sources'],
  ];
  return `<nav aria-label="Navigasi utama"><ul>` +
    links.map(([href, label, key]) => `<li><a href="${href}"${key === active ? ' aria-current="page" class="active"' : ''}>${label}</a></li>`).join('') +
    `</ul></nav>`;
}

function header(active) {
  return `<header class="site-header"><div class="wrap header-in">` +
    `<a class="brand" href="#/"><span class="brand-mark">DN</span><span class="brand-text"><strong>DataNusa</strong><small>Portal Statistik Indonesia</small></span></a>` +
    nav(active) +
    `</div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap">` +
    `<p><strong>DataNusa</strong> — portal statistik Indonesia yang independen dan asli. ` +
    `Seluruh angka bersumber dari Badan Pusat Statistik (BPS) dan dicantumkan tahun serta sumbernya di setiap bagian.</p>` +
    `<p>Data terakhir diperbarui ${esc(COUNTRY.updated)}. Situs ini berjalan sepenuhnya offline: tanpa pelacak, tanpa iklan, tanpa permintaan jaringan.</p>` +
    `</div></footer>`;
}

function kpi(label, value, unit, note) {
  return `<div class="kpi"><span class="kpi-label">${esc(label)}</span>` +
    `<span class="kpi-value">${esc(value)} <small>${esc(unit)}</small></span>` +
    `<span class="kpi-note">${esc(note)}</span></div>`;
}

function sourceLine(seriesKey) {
  return `<p class="src">Sumber: ${esc(SERIES[seriesKey].source)}.</p>`;
}

function yearPoints(key) {
  return YEARS.map((y) => ({ label: String(y), value: SERIES[key].values[y] }));
}

export function overview() {
  const latest = 2024;
  const chartKeys = [
    ['gdpGrowth', 'Pertumbuhan ekonomi'],
    ['inflation', 'Inflasi'],
    ['unemployment', 'Pengangguran'],
    ['poverty', 'Kemiskinan'],
  ];
  return header('home') +
    `<main class="wrap"><section class="hero"><h1>Indonesia dalam angka</h1>` +
    `<p class="lede">Statistik resmi negara — penduduk, ekonomi, dan kesejahteraan — ` +
    `dari ${fmt0(valueAt('population', latest))} juta jiwa di ${COUNTRY.provinces} provinsi, ` +
    `disajikan lengkap dengan sumber dan tahunnya.</p>` +
    `<p class="hero-cta"><a class="btn" href="#/ekonomi">Jelajahi ekonomi &rarr;</a> ` +
    `<a class="btn ghost" href="#/provinsi">Lihat provinsi &rarr;</a></p></section>` +
    `<section class="kpis" aria-label="Angka utama 2024">` +
    kpi('Jumlah penduduk', fmt(valueAt('population', latest), 1), 'juta jiwa', '2024 · BPS') +
    kpi('Pertumbuhan ekonomi', fmt(valueAt('gdpGrowth', latest)), '%', '2024, y-on-y · BPS') +
    kpi('Inflasi', fmt(valueAt('inflation', latest)), '%', 'Des 2024, y-on-y · BPS') +
    kpi('Pengangguran', fmt(valueAt('unemployment', latest)), '%', 'Agu 2024 · BPS') +
    kpi('Kemiskinan', fmt(valueAt('poverty', latest)), '%', 'Sep 2024 · BPS') +
    kpi('IPM', fmt(valueAt('hdi', latest)), 'skor', '2024 · BPS') +
    `</section>` +
    `<section class="grid-2"><div class="card"><h2>Pertumbuhan ekonomi 2019–2024</h2>` +
    `<p class="card-sub">PDB tumbuh 5,03% pada 2024, pulih penuh dari kontraksi −2,07% di 2020.</p>` +
    `<div class="chart-tabs" role="group" aria-label="Pilih indikator grafik">` +
    chartKeys.map(([k, l], i) => `<button type="button" data-chart="${k}"${i === 0 ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${l}</button>`).join('') +
    `</div><div id="home-chart">${barChart(yearPoints('gdpGrowth'))}</div>${sourceLine('gdpGrowth')}</div>` +
    `<div class="card"><h2>Rilis terbaru</h2><ul class="releases">` +
    RELEASES.map((r) => `<li><time>${esc(r.date)}</time><strong>${esc(r.title)}</strong><span>${esc(r.detail)}</span></li>`).join('') +
    `</ul><p><a href="#/sumber">Semua sumber data &rarr;</a></p></div></section>` +
    `<section class="card"><h2>Indikator kunci 2019–2024</h2>` +
    `<div class="table-scroll"><table><thead><tr><th>Indikator</th>` +
    YEARS.map((y) => `<th class="num">${y}</th>`).join('') + `<th>Sumber</th></tr></thead><tbody>` +
    ['population', 'gdpGrowth', 'inflation', 'unemployment', 'poverty', 'hdi'].map((k) => {
      const s = SERIES[k];
      return `<tr><th scope="row">${esc(s.label)} <small>(${esc(s.unit)})</small></th>` +
        YEARS.map((y) => `<td class="num">${fmt(s.values[y])}</td>`).join('') +
        `<td><small>${esc(s.source.replace('BPS, ', ''))}</small></td></tr>`;
    }).join('') +
    `</tbody></table></div><p class="src">Semua angka: Badan Pusat Statistik (BPS).</p></section>` +
    `</main>` + footer();
}

export function economy(state) {
  const year = state.year;
  const prev = year - 1;
  const trade = valueAt('exports', year) - valueAt('imports', year);
  return header('economy') +
    `<main class="wrap"><section class="page-head"><h1>Ekonomi</h1>` +
    `<p class="lede">PDB, inflasi, perdagangan, dan struktur ekonomi Indonesia 2019–2024. ` +
    `Pilih tahun untuk melihat angka tahun itu.</p></section>` +
    `<section class="card"><h2>Tahun yang ditampilkan</h2>` +
    `<div class="year-pick" role="group" aria-label="Pilih tahun">` +
    YEARS.map((y) => `<button type="button" data-year="${y}"${y === year ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${y}</button>`).join('') +
    `</div><div class="kpis" id="year-kpis">` +
    kpi('Pertumbuhan PDB', fmt(valueAt('gdpGrowth', year)), '% y-on-y', `${year} · BPS`) +
    kpi('PDB harga berlaku', fmt0(valueAt('gdpNominal', year)), 'Rp triliun', `${year} · BPS`) +
    kpi('PDB per kapita', fmt0(valueAt('gdpPerCapita', year)), 'US$', `${year} · BPS`) +
    kpi('Inflasi', fmt(valueAt('inflation', year)), '% y-on-y', `Des ${year} · BPS`) +
    kpi('Ekspor', fmt(valueAt('exports', year), 1), 'US$ miliar', `${year} · BPS`) +
    kpi('Impor', fmt(valueAt('imports', year), 1), 'US$ miliar', `${year} · BPS`) +
    `</div><p id="year-note" class="card-sub">Neraca perdagangan ${year}: ` +
    `<strong>surplus US$${fmt(trade, 1)} miliar</strong> (ekspor dikurangi impor). ` +
    (prev >= 2019 ? `Pertumbuhan PDB ${year === 2020 ? 'terkontraksi' : 'naik'} ${fmt(Math.abs(valueAt('gdpGrowth', year) - valueAt('gdpGrowth', prev)))} poin dibanding ${prev}.` : '') +
    `</p></section>` +
    `<section class="grid-2"><div class="card"><h2>Pertumbuhan PDB 2019–2024</h2>` +
    `<p class="card-sub">Kontraksi 2020 (−2,07%) adalah yang pertama sejak krisis 1998; setelah itu tumbuh di atas 5% tiga tahun berturut-turut.</p>` +
    barChart(yearPoints('gdpGrowth')) + sourceLine('gdpGrowth') + `</div>` +
    `<div class="card"><h2>Inflasi 2019–2024</h2>` +
    `<p class="card-sub">Inflasi melonjak ke 5,51% pada 2022, lalu turun ke 1,57% pada Desember 2024.</p>` +
    lineChart(yearPoints('inflation')) + sourceLine('inflation') + `</div></section>` +
    `<section class="grid-2"><div class="card"><h2>Struktur PDB 2024</h2>` +
    donutChart(SECTORS_2024) +
    `<p class="src">Sumber: BPS, PDB menurut lapangan usaha 2024.</p></div>` +
    `<div class="card"><h2>Perdagangan luar negeri</h2>` +
    `<div class="table-scroll"><table><thead><tr><th>Tahun</th><th class="num">Ekspor (US$ miliar)</th><th class="num">Impor (US$ miliar)</th><th class="num">Neraca</th></tr></thead><tbody>` +
    YEARS.map((y) => `<tr><th scope="row">${y}</th><td class="num">${fmt(valueAt('exports', y), 1)}</td><td class="num">${fmt(valueAt('imports', y), 1)}</td><td class="num">${fmt(valueAt('exports', y) - valueAt('imports', y), 1)}</td></tr>`).join('') +
    `</tbody></table></div><p class="src">Sumber: BPS, Statistik Ekspor &amp; Impor.</p></div></section>` +
    `</main>` + footer();
}

export function people(state) {
  const q = state.query.trim().toLowerCase();
  const rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const sorted = [...rows].sort((a, b) => (state.sort === 'name' ? a.name.localeCompare(b.name, 'id') : b.pop - a.pop));
  return header('people') +
    `<main class="wrap"><section class="page-head"><h1>Penduduk &amp; kesejahteraan</h1>` +
    `<p class="lede">Siapa penduduk Indonesia, berapa yang bekerja, dan bagaimana taraf hidupnya berubah dari 2019 ke 2024.</p></section>` +
    `<section class="kpis">` +
    kpi('Jumlah penduduk', fmt(valueAt('population', 2024), 1), 'juta jiwa', '2024 · BPS') +
    kpi('Pengangguran', fmt(valueAt('unemployment', 2024)), '%', 'Agu 2024 · BPS') +
    kpi('Kemiskinan', fmt(valueAt('poverty', 2024)), '%', 'Sep 2024 · BPS') +
    kpi('IPM', fmt(valueAt('hdi', 2024)), 'skor', '2024 · BPS') +
    kpi('Rasio gini', fmt(valueAt('gini', 2024), 3), 'skor', 'Sep 2024 · BPS') +
    kpi('Umur harapan hidup', '74,15', 'tahun', '2024 · BPS') +
    `</section>` +
    `<section class="grid-2"><div class="card"><h2>Jumlah penduduk 2019–2024</h2>` +
    `<p class="card-sub">Bertambah sekitar 13,5 juta jiwa dalam enam tahun; laju tumbuh melambat ke sekitar 1% per tahun.</p>` +
    lineChart(yearPoints('population')) + sourceLine('population') + `</div>` +
    `<div class="card"><h2>Pengangguran &amp; kemiskinan</h2>` +
    `<p class="card-sub">Keduanya melonjak saat pandemi 2020, lalu turun ke titik terendah enam tahun pada 2024.</p>` +
    barChart(yearPoints('unemployment')) + `<p class="src">Tingkat pengangguran terbuka. Sumber: BPS, Sakernas.</p>` +
    barChart(yearPoints('poverty')) + `<p class="src">Tingkat kemiskinan. Sumber: BPS, Profil Kemiskinan.</p></div></section>` +
    `<section class="card"><h2>Provinsi terpadat</h2>` +
    `<p class="card-sub">Cari provinsi atau ibu kotanya, lalu urutkan menurut nama atau jumlah penduduk.</p>` +
    `<div class="controls"><label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa, Medan…" value="${esc(state.query)}" aria-label="Cari provinsi"></label>` +
    `<label>Urutkan <select id="prov-sort" aria-label="Urutkan provinsi"><option value="pop"${state.sort === 'pop' ? ' selected' : ''}>Penduduk terbanyak</option><option value="name"${state.sort === 'name' ? ' selected' : ''}>Nama A–Z</option></select></label></div>` +
    `<p id="prov-count" class="card-sub" role="status">${sorted.length} dari ${PROVINCES.length} provinsi ditampilkan.</p>` +
    `<div class="table-scroll"><table><thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk 2024 (juta)</th><th class="num">Tumbuh/thn (%)</th></tr></thead>` +
    `<tbody id="prov-rows">` + sorted.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${fmt(p.pop)}</td><td class="num">${fmt(p.growth)}</td></tr>`).join('') +
    `</tbody></table></div>` +
    (sorted.length === 0 ? `<p class="empty">Tidak ada provinsi yang cocok dengan “${esc(state.query)}”. Coba kata kunci lain.</p>` : '') +
    `<p class="src">Sumber: BPS, Proyeksi Penduduk 2024.</p></section>` +
    `</main>` + footer();
}

export function provinces(state) {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const sel = PROVINCES.find((p) => p.name === state.selected) ?? top[0];
  const share = (sel.pop / valueAt('population', 2024)) * 100;
  return header('provinces') +
    `<main class="wrap"><section class="page-head"><h1>Provinsi</h1>` +
    `<p class="lede">Sepuluh provinsi terpadat menampung ${fmt0(top.reduce((s, p) => s + p.pop, 0))} juta jiwa — ` +
    `${fmt((top.reduce((s, p) => s + p.pop, 0) / valueAt('population', 2024)) * 100, 1)}% penduduk Indonesia. Klik provinsi untuk detailnya.</p></section>` +
    `<section class="grid-2"><div class="card"><h2>Sepuluh provinsi terpadat, 2024</h2>` +
    hbarList(top.map((p) => ({ label: p.name, value: p.pop })), top[0].pop, 'juta') +
    `<p class="src">Sumber: BPS, Proyeksi Penduduk 2024.</p></div>` +
    `<div class="card"><h2>Pilih provinsi</h2>` +
    `<div class="prov-pick" role="group" aria-label="Pilih provinsi">` +
    top.map((p) => `<button type="button" data-prov="${esc(p.name)}"${p.name === sel.name ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(p.name)}</button>`).join('') +
    `</div><div id="prov-detail" class="prov-detail">` +
    `<h3>${esc(sel.name)}</h3><dl>` +
    `<dt>Ibu kota</dt><dd>${esc(sel.capital)}</dd>` +
    `<dt>Penduduk 2024</dt><dd>${fmt(sel.pop)} juta jiwa</dd>` +
    `<dt>Pangsa nasional</dt><dd>${fmt(share, 1)}% dari penduduk Indonesia</dd>` +
    `<dt>Pertumbuhan penduduk</dt><dd>${fmt(sel.growth)}% per tahun</dd>` +
    `</dl><p class="src">Sumber: BPS, Proyeksi Penduduk 2024.</p></div></div></section>` +
    `<section class="card"><h2>Semua provinsi dalam tabel</h2>` +
    `<div class="table-scroll"><table><thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk 2024 (juta)</th><th class="num">Pangsa (%)</th><th class="num">Tumbuh/thn (%)</th></tr></thead><tbody>` +
    top.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${fmt(p.pop)}</td><td class="num">${fmt((p.pop / valueAt('population', 2024)) * 100, 1)}</td><td class="num">${fmt(p.growth)}</td></tr>`).join('') +
    `</tbody></table></div></section>` +
    `</main>` + footer();
}

export function sources() {
  const keys = ['population', 'gdpGrowth', 'gdpNominal', 'gdpPerCapita', 'inflation', 'unemployment', 'poverty', 'hdi', 'gini', 'exports', 'imports'];
  return header('sources') +
    `<main class="wrap"><section class="page-head"><h1>Sumber data &amp; metode</h1>` +
    `<p class="lede">Setiap angka di situs ini berasal dari publikasi resmi Badan Pusat Statistik (BPS). ` +
    `Di bawah ini daftar lengkapnya, plus tabel data mentah yang bisa diunduh sebagai CSV.</p></section>` +
    `<section class="card"><h2>Dari mana angkanya</h2><ul class="src-list">` +
    keys.map((k) => `<li><strong>${esc(SERIES[k].label)}</strong> — ${esc(SERIES[k].source)}, 2019–2024.</li>`).join('') +
    `<li><strong>Provinsi terpadat</strong> — BPS, Proyeksi Penduduk 2024.</li>` +
    `<li><strong>Struktur PDB menurut sektor</strong> — BPS, PDB menurut lapangan usaha 2024.</li>` +
    `<li><strong>Umur harapan hidup 74,15 tahun</strong> — BPS, IPM 2024.</li>` +
    `</ul><h2>Metode</h2><ul class="src-list">` +
    `<li>Inflasi memakai Indeks Harga Konsumen, Desember terhadap Desember tahun sebelumnya (y-on-y).</li>` +
    `<li>Pengangguran memakai Sakernas Agustus; kemiskinan memakai Survei Sosial Ekonomi Nasional September.</li>` +
    `<li>Angka penduduk 2020 memakai Sensus Penduduk; tahun lain memakai proyeksi BPS.</li>` +
    `<li>Semua angka dibulatkan seperti publikasi BPS; selisih pembulatan di tabel neraca perdagangan mungkin 0,1.</li>` +
    `</ul></section>` +
    `<section class="card"><h2>Data mentah 2019–2024</h2>` +
    `<p class="card-sub"><button type="button" id="csv-btn" class="btn">Unduh tabel sebagai CSV</button> ` +
    `<span id="csv-note" role="status">File dibuat di peramban Anda — tidak ada data yang dikirim ke mana pun.</span></p>` +
    `<div class="table-scroll"><table><thead><tr><th>Indikator</th>` +
    YEARS.map((y) => `<th class="num">${y}</th>`).join('') + `</tr></thead><tbody>` +
    keys.map((k) => `<tr><th scope="row">${esc(SERIES[k].label)} <small>(${esc(SERIES[k].unit)})</small></th>` +
      YEARS.map((y) => `<td class="num">${fmt(SERIES[k].values[y])}</td>`).join('') + `</tr>`).join('') +
    `</tbody></table></div></section>` +
    `</main>` + footer();
}
