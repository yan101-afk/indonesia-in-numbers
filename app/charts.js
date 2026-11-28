// Small SVG chart helpers. No libraries: every chart is drawn from the
// numbers in data.js, so the site stays a handful of small files.

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// A vertical bar chart. `points` is [{ label, value }]; `unit` is the
// suffix shown on the value labels (e.g. '%'). Negative values draw
// below the zero line. `labelEvery` draws only every nth x label, so a
// long series (monthly inflation) stays readable.
export function barChart(points, { unit = '', height = 220, color = '#0b5d45', zeroLabel = '', labelEvery = 1, valueEvery = 1 } = {}) {
  const width = 640;
  const padLeft = 8;
  const padBottom = 26;
  const padTop = 26;
  const values = points.map((p) => p.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const plotH = height - padTop - padBottom;
  const y = (v) => padTop + ((max - v) / span) * plotH;
  const slot = (width - padLeft) / points.length;
  const barW = Math.min(46, slot * 0.6);
  const bars = points
    .map((p, i) => {
      const x = padLeft + slot * i + (slot - barW) / 2;
      const top = y(Math.max(p.value, 0));
      const bottom = y(Math.min(p.value, 0));
      const h = Math.max(bottom - top, 2);
      return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"><title>${esc(p.label)}: ${p.value}${unit}</title></rect>
  ${i % valueEvery === 0 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#123524">${p.value}${unit}</text>` : ''}
  ${i % labelEvery === 0 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5b6b62">${esc(p.label)}</text>` : ''}`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart: ${esc(points.map((p) => `${p.label} ${p.value}${unit}`).join(', '))}" preserveAspectRatio="xMidYMid meet">
  <line x1="${padLeft}" y1="${y(0).toFixed(1)}" x2="${width}" y2="${y(0).toFixed(1)}" stroke="#c9d4cc" stroke-width="1"/>
  ${zeroLabel ? `<text x="${width - 4}" y="${(y(0) - 5).toFixed(1)}" text-anchor="end" font-size="11" fill="#5b6b62">${esc(zeroLabel)}</text>` : ''}
  ${bars}
</svg>`;
}

// A line chart with dots and value labels. `points` is [{ label, value }].
export function lineChart(points, { unit = '', height = 220, color = '#0b5d45' } = {}) {
  const width = 640;
  const padLeft = 14;
  const padRight = 14;
  const padBottom = 26;
  const padTop = 28;
  const values = points.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const plotH = height - padTop - padBottom;
  const plotW = width - padLeft - padRight;
  const x = (i) => padLeft + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
  const y = (v) => padTop + ((max - v) / span) * plotH;
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = points
    .map(
      (p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="${color}"><title>${esc(p.label)}: ${p.value}${unit}</title></circle>
  <text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#123524">${p.value}${unit}</text>
  <text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5b6b62">${esc(p.label)}</text>`,
    )
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart: ${esc(points.map((p) => `${p.label} ${p.value}${unit}`).join(', '))}" preserveAspectRatio="xMidYMid meet">
  <path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${dots}
</svg>`;
}

// A horizontal bar chart for ranked lists (provinces, island groups).
// `rows` is [{ label, value, display }]; the longest bar fills the width.
export function hbarChart(rows, { height = 300, color = '#0b5d45' } = {}) {
  const width = 640;
  const rowH = height / rows.length;
  const barH = Math.min(22, rowH * 0.45);
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 150;
  const valueW = 110;
  const bars = rows
    .map((r, i) => {
      const y = rowH * i + (rowH - barH) / 2;
      const w = ((r.value / max) * (width - labelW - valueW)).toFixed(1);
      return `<text x="0" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="13" fill="#123524">${esc(r.label)}</text>
  <rect x="${labelW}" y="${y.toFixed(1)}" width="${w}" height="${barH}" rx="3" fill="${color}"><title>${esc(r.label)}: ${esc(r.display)}</title></rect>
  <text x="${labelW + Number(w) + 8}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="12" font-weight="600" fill="#123524">${esc(r.display)}</text>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Ranked bars: ${esc(rows.map((r) => `${r.label} ${r.display}`).join(', '))}" preserveAspectRatio="xMidYMid meet">
  ${bars}
</svg>`;
}
