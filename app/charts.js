// NusaAngka charts: small dependency-free SVG chart builders. Each returns an SVG string the views drop
// into the page, so charts render identically in screenshots, on phones and with scripting half-loaded.
// All geometry is computed from the data itself; nothing is drawn from fixed pixel guesses.

// A labelled line chart for a yearly series. Handles negative values (the 2020 growth dip) by placing
// the zero line where the scale puts it, and dots the first, last and extreme points with their values.
export function lineChart(points, unit) {
  const w = 720, h = 300, padL = 46, padR = 16, padT = 18, padB = 34;
  const values = points.map((p) => p[1]);
  let min = Math.min(...values, 0), max = Math.max(...values);
  const span = (max - min) || 1;
  min -= span * 0.12; max += span * 0.18;
  const x = (i) => padL + (i / (points.length - 1)) * (w - padL - padR);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${y(Math.max(min, 0)).toFixed(1)} L${x(0).toFixed(1)},${y(Math.max(min, 0)).toFixed(1)} Z`;
  const grid = [0, 0.5, 1].map((f) => {
    const v = min + (max - min) * f;
    return `<line x1="${padL}" x2="${w - padR}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${padL - 8}" y="${y(v) + 4}" class="axis-num" text-anchor="end">${v.toFixed(1)}</text>`;
  }).join('');
  const extremes = [points.indexOf(points.reduce((a, b) => (b[1] > a[1] ? b : a))), points.indexOf(points.reduce((a, b) => (b[1] < a[1] ? b : a)))];
  const dots = points.map((p, i) => {
    const labelled = i === 0 || i === points.length - 1 || extremes.includes(i);
    return `<circle cx="${x(i)}" cy="${y(p[1])}" r="${labelled ? 4 : 2.5}" class="dot"/>` +
      (labelled ? `<text x="${x(i)}" y="${y(p[1]) - 10}" class="dot-label" text-anchor="middle">${p[1].toLocaleString('en-US')}</text>` : '');
  }).join('');
  const years = points.map((p, i) => (i % 2 === 0 || i === points.length - 1)
    ? `<text x="${x(i)}" y="${h - 10}" class="axis-num" text-anchor="middle">${p[0]}</text>` : '').join('');
  const zero = min < 0 ? `<line x1="${padL}" x2="${w - padR}" y1="${y(0)}" y2="${y(0)}" class="zero"/>` : '';
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Line chart, ${unit}">${grid}${zero}<path d="${area}" class="area"/><path d="${path}" class="line"/>${dots}${years}</svg>`;
}

// Horizontal bars for shares and comparisons: name on the left, a track bar, the value at the end.
export function barChart(rows, format) {
  const max = Math.max(...rows.map((r) => r.value));
  return `<div class="bars">${rows.map((r) => `
    <div class="bar-row">
      <span class="bar-name">${r.name}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(r.value / max * 100).toFixed(1)}%"></span></span>
      <span class="bar-value">${format(r.value)}</span>
    </div>`).join('')}</div>`;
}

// Vertical columns for the province top-ten: one column per province, value on top, name beneath.
export function columnChart(rows, format) {
  const w = 720, h = 280, padT = 26, padB = 52;
  const max = Math.max(...rows.map((r) => r.value));
  const step = w / rows.length, bw = Math.min(44, step - 14);
  const cols = rows.map((r, i) => {
    const bh = (r.value / max) * (h - padT - padB);
    const cx = step * i + step / 2;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(h - padB - bh).toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" class="col"/>
      <text x="${cx}" y="${(h - padB - bh - 8).toFixed(1)}" class="dot-label" text-anchor="middle">${format(r.value)}</text>
      <text x="${cx}" y="${h - padB + 18}" class="axis-num" text-anchor="middle">${r.name.split(' ')[0]}</text>
      <text x="${cx}" y="${h - padB + 34}" class="axis-num" text-anchor="middle">${r.name.split(' ').slice(1).join(' ')}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Column chart of the ten most populous provinces">${cols}</svg>`;
}
