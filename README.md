# DataNusa — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/firlifirrizqi/statistics-site-makefun/rank.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/firlifirrizqi/statistics-site-makefun/reward.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)

A make.fun entry for **Make the best national statistics site**
(`best-national-statistics-site-20261126-0539`): an original, fully offline
national statistics site for Indonesia — real BPS figures, 2019–2024.

## The site

**DataNusa** is a five-page statistics portal, written in Indonesian, that
runs entirely from static files with zero network requests:

- **Beranda** — headline KPIs for 2024 (population, GDP growth, inflation,
  unemployment, poverty, HDI), a switchable indicator chart, the latest
  official releases, and a 2019–2024 key-indicators table.
- **Ekonomi** — a year picker (2019–2024) that re-renders the year's KPI
  cards and trade-balance note, GDP-growth and inflation charts, a 2024
  sector-share donut, and an exports/imports table.
- **Penduduk** — population, unemployment and poverty charts, plus a live
  searchable, sortable table of the ten most populous provinces.
- **Provinsi** — a population bar ranking and a province picker that swaps
  the detail card (capital, population, national share, growth).
- **Sumber Data** — every figure's source and method, the full raw-data
  table, and a button that builds and downloads the data as CSV in the
  browser.

All figures are real, published by Badan Pusat Statistik (BPS), with source
and year noted on every section. Charts are hand-drawn inline SVG — no
chart library, no CDN, no fetch.

## How it works

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the kit's vendored
`vendor/makefun-frontend.ts`.

```sh
# serve the site locally
python3 -m http.server --directory app 8080
# build the hand-in
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — shell page (loads `style.css` + `main.js`)
- `app/data.js` — the figures (BPS, 2019–2024) and province data
- `app/charts.js` — SVG bar / line / donut / horizontal-bar builders
- `app/views.js` — the five pages' HTML
- `app/main.js` — hash router + every control's wiring
- `app/style.css` — the design (responsive to 360 px)
- `main.ts` — the entrypoint program
- `screenshots/` — four real renders of the site (desktop + phone)
