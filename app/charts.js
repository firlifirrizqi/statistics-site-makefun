// charts.js — small SVG chart builders. No library, no network: every chart
// is drawn from the data as inline SVG, so the page works fully offline.

const PALETTE = ['#0e7c6b', '#e8a33d', '#0f2a43', '#3d8fa3', '#c96a3b', '#7a9e3f'];

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(Math.max(v, 1)));
  return Math.ceil(v / p) * p;
}

function fmt(n, decimals = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** Vertical bar chart. `points` is [{label, value}]; negative values grow down. */
export function barChart(points, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 260;
  const padL = 44;
  const padB = 28;
  const padT = 14;
  const values = points.map((p) => p.value);
  const lo = Math.min(0, ...values);
  const hi = Math.max(0, ...values);
  const span = hi - lo || 1;
  const top = niceMax(hi);
  const bottom = lo < 0 ? -niceMax(-lo) : 0;
  const range = top - bottom || 1;
  const plotH = h - padT - padB;
  const y = (v) => padT + ((top - v) / range) * plotH;
  const n = points.length;
  const slot = (w - padL - 8) / n;
  const bw = Math.min(44, slot * 0.58);
  const zeroY = y(0);
  const bars = points
    .map((p, i) => {
      const x = padL + i * slot + (slot - bw) / 2;
      const yv = y(p.value);
      const by = p.value >= 0 ? yv : zeroY;
      const bh = Math.max(1, Math.abs(yv - zeroY));
      const fill = p.value < 0 ? '#c96a3b' : PALETTE[i % 2 === 0 ? 0 : 2];
      return `<rect x="${x.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}"/>` +
        `<text x="${(x + bw / 2).toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f2a43">${fmt(p.value)}</text>` +
        `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#5a6b7a">${esc(p.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Diagram batang" preserveAspectRatio="xMidYMid meet">` +
    `<line x1="${padL}" y1="${zeroY}" x2="${w - 4}" y2="${zeroY}" stroke="#c8d2da" stroke-width="1"/>` +
    `<text x="6" y="${y(top) + 4}" font-size="11" fill="#5a6b7a">${fmt(top, 0)}</text>` +
    `<text x="6" y="${zeroY + 4}" font-size="11" fill="#5a6b7a">0</text>` +
    (bottom < 0 ? `<text x="6" y="${y(bottom) + 4}" font-size="11" fill="#5a6b7a">${fmt(bottom, 0)}</text>` : '') +
    bars + `</svg>`;
}

/** Line chart with dots and value labels. `points` is [{label, value}]. */
export function lineChart(points, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 260;
  const padL = 46;
  const padR = 14;
  const padB = 28;
  const padT = 22;
  const values = points.map((p) => p.value);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const pad = (hi - lo) * 0.15 || 1;
  const top = hi + pad;
  const bottom = lo - pad;
  const range = top - bottom || 1;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * plotW;
  const y = (v) => padT + ((top - v) / range) * plotH;
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = points
    .map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="#0e7c6b" stroke="#fff" stroke-width="2"/>` +
      `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f2a43">${fmt(p.value)}</text>` +
      `<text x="${x(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#5a6b7a">${esc(p.label)}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Diagram garis" preserveAspectRatio="xMidYMid meet">` +
    `<line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#c8d2da" stroke-width="1"/>` +
    `<text x="6" y="${padT + 4}" font-size="11" fill="#5a6b7a">${fmt(top, 0)}</text>` +
    `<text x="6" y="${padT + plotH + 4}" font-size="11" fill="#5a6b7a">${fmt(bottom, 0)}</text>` +
    `<path d="${path}" fill="none" stroke="#0e7c6b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots + `</svg>`;
}

/** Donut chart with a legend. `parts` is [{name, share}]. */
export function donutChart(parts, opts = {}) {
  const size = opts.size ?? 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = parts.reduce((s, p) => s + p.share, 0) || 1;
  let angle = -Math.PI / 2;
  const arcs = parts
    .map((p, i) => {
      const frac = p.share / total;
      const a0 = angle;
      const a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const xi1 = cx + inner * Math.cos(a1);
      const yi1 = cy + inner * Math.sin(a1);
      const xi0 = cx + inner * Math.cos(a0);
      const yi0 = cy + inner * Math.sin(a0);
      return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
    })
    .join('');
  const legend = parts
    .map((p, i) => `<li><span class="dot" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(p.name)} <b>${fmt(p.share, 1)}%</b></li>`)
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram lingkaran" width="${size}" height="${size}">${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f2a43">PDB 2024</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="#5a6b7a">menurut sektor</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

/** Horizontal bar list, used for province populations. */
export function hbarList(items, maxValue, unit) {
  return `<ul class="hbars">` + items
    .map((it) => {
      const pct = Math.max(2, (it.value / maxValue) * 100);
      return `<li><span class="hbar-label">${esc(it.label)}</span>` +
        `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%"></span></span>` +
        `<span class="hbar-value">${fmt(it.value)} ${esc(unit)}</span></li>`;
    })
    .join('') + `</ul>`;
}
