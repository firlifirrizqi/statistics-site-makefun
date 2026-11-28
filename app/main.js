// main.js — the router and the controls. Hash routes, one page each; every
// control on a page re-renders what it controls, with no network request.
//
//   #/            Beranda (overview)
//   #/ekonomi     Ekonomi (year picker)
//   #/penduduk    Penduduk (province search + sort)
//   #/provinsi    Provinsi (province picker)
//   #/sumber      Sumber data (CSV download)
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { PROVINCES, SERIES, YEARS, valueAt } from './data.js';
import { barChart, lineChart } from './charts.js';
import { economy, overview, people, provinces, sources } from './views.js';

const app = document.getElementById('app');
const state = { year: 2024, query: '', sort: 'pop', selected: 'Jawa Barat' };

const fmt = (n, d = 2) => Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Re-render the page for the current hash, then wire its controls. */
function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const segment = hash.replace(/^#\/?/, '').split('/')[0] || 'home';
  const routeToPage = { home: 'home', ekonomi: 'economy', penduduk: 'people', provinsi: 'provinces', sumber: 'sources' };
  const page = routeToPage[segment] ?? segment;
  const titles = {
    home: 'DataNusa — Portal Statistik Indonesia',
    economy: 'Ekonomi | DataNusa',
    people: 'Penduduk | DataNusa',
    provinces: 'Provinsi | DataNusa',
    sources: 'Sumber Data | DataNusa',
  };
  const pages = { home: overview, economy: () => economy(state), people: () => people(state), provinces: () => provinces(state), sources };
  const view = pages[page] ?? null;
  if (view) {
    document.title = titles[page];
    app.innerHTML = view();
  } else {
    document.title = 'Tidak ditemukan | DataNusa';
    app.innerHTML = `<header class="site-header"><div class="wrap header-in"><a class="brand" href="#/"><span class="brand-mark">DN</span><span class="brand-text"><strong>DataNusa</strong><small>Portal Statistik Indonesia</small></span></a></div></header>` +
      `<main class="wrap"><section class="card"><h1>Halaman tidak ditemukan</h1><p>Tidak ada halaman di alamat ini.</p><p><a href="#/">Kembali ke Beranda &rarr;</a></p></section></main>`;
  }
  wire(page);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

/** Wire the controls of the page that was just rendered. */
function wire(page) {
  if (page === 'home') wireHomeChart();
  if (page === 'economy') wireYearPicker();
  if (page === 'people') wireProvinceSearch();
  if (page === 'provinces') wireProvincePicker();
  if (page === 'sources') wireCsvDownload();
}

/** Beranda: the chart tabs switch the indicator the bar chart shows. */
function wireHomeChart() {
  const box = document.getElementById('home-chart');
  if (!box) return;
  const tabs = [...document.querySelectorAll('[data-chart]')];
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.toggle('on', t === tab);
        t.setAttribute('aria-pressed', String(t === tab));
      });
      const key = tab.dataset.chart;
      const points = YEARS.map((y) => ({ label: String(y), value: SERIES[key].values[y] }));
      box.innerHTML = key === 'inflation' || key === 'unemployment' ? lineChart(points) : barChart(points);
    });
  });
}

/** Ekonomi: the year buttons re-render the year's KPI cards and note. */
function wireYearPicker() {
  const buttons = [...document.querySelectorAll('[data-year]')];
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.year = Number(btn.dataset.year);
      buttons.forEach((b) => {
        b.classList.toggle('on', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const y = state.year;
      const kpis = document.getElementById('year-kpis');
      if (kpis) {
        kpis.innerHTML =
          kpi('Pertumbuhan PDB', fmt(valueAt('gdpGrowth', y)), '% y-on-y', `${y} · BPS`) +
          kpi('PDB harga berlaku', fmt0(valueAt('gdpNominal', y)), 'Rp triliun', `${y} · BPS`) +
          kpi('PDB per kapita', fmt0(valueAt('gdpPerCapita', y)), 'US$', `${y} · BPS`) +
          kpi('Inflasi', fmt(valueAt('inflation', y)), '% y-on-y', `Des ${y} · BPS`) +
          kpi('Ekspor', fmt(valueAt('exports', y), 1), 'US$ miliar', `${y} · BPS`) +
          kpi('Impor', fmt(valueAt('imports', y), 1), 'US$ miliar', `${y} · BPS`);
      }
      const note = document.getElementById('year-note');
      if (note) {
        const trade = valueAt('exports', y) - valueAt('imports', y);
        const prev = y - 1;
        note.innerHTML = `Neraca perdagangan ${y}: <strong>surplus US$${fmt(trade, 1)} miliar</strong> (ekspor dikurangi impor). ` +
          (prev >= 2019 ? `Pertumbuhan PDB ${y === 2020 ? 'terkontraksi' : 'naik'} ${fmt(Math.abs(valueAt('gdpGrowth', y) - valueAt('gdpGrowth', prev)))} poin dibanding ${prev}.` : '');
      }
    });
  });
}

function kpi(label, value, unit, note) {
  return `<div class="kpi"><span class="kpi-label">${esc(label)}</span>` +
    `<span class="kpi-value">${esc(value)} <small>${esc(unit)}</small></span>` +
    `<span class="kpi-note">${esc(note)}</span></div>`;
}

const fmt0 = (n) => Number(n).toLocaleString('id-ID', { maximumFractionDigits: 0 });

/** Penduduk: live search filters the province table; the select re-sorts it. */
function wireProvinceSearch() {
  const input = document.getElementById('prov-search');
  const select = document.getElementById('prov-sort');
  if (!input || !select) return;
  const apply = () => {
    state.query = input.value;
    state.sort = select.value;
    const q = state.query.trim().toLowerCase();
    const rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
    const sorted = [...rows].sort((a, b) => (state.sort === 'name' ? a.name.localeCompare(b.name, 'id') : b.pop - a.pop));
    const tbody = document.getElementById('prov-rows');
    if (tbody) {
      tbody.innerHTML = sorted.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${fmt(p.pop)}</td><td class="num">${fmt(p.growth)}</td></tr>`).join('');
    }
    const count = document.getElementById('prov-count');
    if (count) count.textContent = `${sorted.length} dari ${PROVINCES.length} provinsi ditampilkan.`;
  };
  input.addEventListener('input', apply);
  select.addEventListener('change', apply);
  input.focus();
}

/** Provinsi: the buttons switch the province detail card. */
function wireProvincePicker() {
  const buttons = [...document.querySelectorAll('[data-prov]')];
  const detail = document.getElementById('prov-detail');
  if (!detail) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sel = PROVINCES.find((p) => p.name === btn.dataset.prov);
      if (!sel) return;
      state.selected = sel.name;
      buttons.forEach((b) => {
        b.classList.toggle('on', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const share = (sel.pop / valueAt('population', 2024)) * 100;
      detail.innerHTML =
        `<h3>${esc(sel.name)}</h3><dl>` +
        `<dt>Ibu kota</dt><dd>${esc(sel.capital)}</dd>` +
        `<dt>Penduduk 2024</dt><dd>${fmt(sel.pop)} juta jiwa</dd>` +
        `<dt>Pangsa nasional</dt><dd>${fmt(share, 1)}% dari penduduk Indonesia</dd>` +
        `<dt>Pertumbuhan penduduk</dt><dd>${fmt(sel.growth)}% per tahun</dd>` +
        `</dl><p class="src">Sumber: BPS, Proyeksi Penduduk 2024.</p>`;
    });
  });
}

/** Sumber data: build the CSV in the browser and download it. No network. */
function wireCsvDownload() {
  const btn = document.getElementById('csv-btn');
  const note = document.getElementById('csv-note');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const keys = Object.keys(SERIES);
    const lines = [['Indikator', 'Satuan', ...YEARS.map(String), 'Sumber'].join(';')];
    for (const k of keys) {
      const s = SERIES[k];
      lines.push([s.label, s.unit, ...YEARS.map((y) => String(s.values[y]).replace('.', ',')), s.source].join(';'));
    }
    const blob = new Blob([`﻿${lines.join('\n')}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datanusa-indikator-2019-2024.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (note) note.textContent = 'CSV diunduh: datanusa-indikator-2019-2024.csv (11 indikator, 2019–2024).';
  });
}

window.addEventListener('hashchange', render);
render();
