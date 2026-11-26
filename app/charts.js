// Small canvas charts for Nusantara Statistics. No libraries: every chart is
// drawn with the 2D canvas API from the figures in data.js, so the site
// stays fully offline. Charts scale for high-density screens, redraw on
// resize, and show a tooltip with the exact value on hover.

const INK = '#22312c';
const MUTED = '#66756e';
const GRID = '#e4ded1';
const TEAL = '#0e5f56';
const TEAL_SOFT = '#3f8a80';
const AMBER = '#c98a1b';
const AMBER_SOFT = '#e3b45c';

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '12px system-ui, sans-serif';
  return { ctx, width, height };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, pad, w, h, max, ticks, format) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    const y = pad.t + (1 - t / max) * (h - pad.t - pad.b);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(format(t), pad.l - 8, y);
  }
  ctx.strokeStyle = '#c9c2b2';
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.lineTo(w - pad.r, h - pad.b);
  ctx.stroke();
}

function tooltip(canvas, x, y, lines) {
  let tip = canvas.parentElement.querySelector('.chart-tip');
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 'chart-tip';
    canvas.parentElement.appendChild(tip);
  }
  tip.innerHTML = lines.map((l) => `<div>${l}</div>`).join('');
  tip.style.display = 'block';
  const box = canvas.parentElement.getBoundingClientRect();
  const tx = Math.min(Math.max(8, x - 40), box.width - 150);
  tip.style.left = tx + 'px';
  tip.style.top = Math.max(4, y - 56) + 'px';
}

function hideTip(canvas) {
  const tip = canvas.parentElement.querySelector('.chart-tip');
  if (tip) tip.style.display = 'none';
}

// Vertical bars. points: [{label, value}].
export function barChart(canvas, points, format, opts = {}) {
  const height = opts.height || 260;
  const pad = { t: 16, r: 12, b: 30, l: 56 };
  const { ctx, width: w, height: h } = setup(canvas, height);
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.08);
  const ticks = [0, max / 2, max];
  drawAxes(ctx, pad, w, h, max, ticks, format);
  const slot = (w - pad.l - pad.r) / points.length;
  const barW = Math.min(64, slot * 0.58);
  const bars = [];
  points.forEach((p, i) => {
    const x = pad.l + slot * i + (slot - barW) / 2;
    const y = pad.t + (1 - p.value / max) * (h - pad.t - pad.b);
    ctx.fillStyle = i === points.length - 1 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h - pad.b - y, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(format(p.value), x + barW / 2, y - 5);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(p.label, x + barW / 2, h - pad.b + 8);
    bars.push({ x, w: barW, p });
  });
  canvas.onmousemove = (e) => {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    const my = e.clientY - r.top;
    const hit = bars.find((b) => mx >= b.x && mx <= b.x + b.w);
    if (hit) tooltip(canvas, mx, my, [`<strong>${hit.p.label}</strong>`, format(hit.p.value)]);
    else hideTip(canvas);
  };
  canvas.onmouseleave = () => hideTip(canvas);
}

// Line chart. points: [{label, value}].
export function lineChart(canvas, points, format, opts = {}) {
  const height = opts.height || 260;
  const pad = { t: 20, r: 16, b: 30, l: 56 };
  const { ctx, width: w, height: h } = setup(canvas, height);
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  const span = max - min || 1;
  min = Math.max(0, min - span * 0.35);
  max = max + span * 0.2;
  const ticks = [min, (min + max) / 2, max];
  drawAxes(ctx, pad, w, h, max - min, ticks.map((t) => t - min), (v) => format(v + min));
  const xs = points.map((_, i) => pad.l + ((w - pad.l - pad.r) * i) / (points.length - 1 || 1));
  const ys = points.map((p) => pad.t + (1 - (p.value - min) / (max - min)) * (h - pad.t - pad.b));
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  xs.forEach((x, i) => (i === 0 ? ctx.moveTo(x, ys[i]) : ctx.lineTo(x, ys[i])));
  ctx.stroke();
  ctx.lineTo(xs[xs.length - 1], h - pad.b);
  ctx.lineTo(xs[0], h - pad.b);
  ctx.closePath();
  ctx.fillStyle = 'rgba(14, 95, 86, 0.08)';
  ctx.fill();
  points.forEach((p, i) => {
    ctx.fillStyle = i === points.length - 1 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.arc(xs[i], ys[i], i === points.length - 1 ? 5.5 : 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(xs[i], ys[i], 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(format(p.value), xs[i], ys[i] - 9);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(p.label, xs[i], h - pad.b + 8);
  });
  canvas.onmousemove = (e) => {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    const my = e.clientY - r.top;
    let best = 0;
    xs.forEach((x, i) => {
      if (Math.abs(mx - x) < Math.abs(mx - xs[best])) best = i;
    });
    if (Math.abs(mx - xs[best]) < 40) tooltip(canvas, mx, my, [`<strong>${points[best].label}</strong>`, format(points[best].value)]);
    else hideTip(canvas);
  };
  canvas.onmouseleave = () => hideTip(canvas);
}

// Horizontal bars, best for ranked lists. rows: [{label, value}].
export function hbarChart(canvas, rows, format, opts = {}) {
  const rowH = opts.rowH || 30;
  const height = rows.length * rowH + 34;
  const pad = { t: 8, r: 64, b: 10, l: 150 };
  const { ctx, width: w, height: h } = setup(canvas, height);
  const max = Math.max(...rows.map((r) => r.value));
  rows.forEach((r, i) => {
    const y = pad.t + i * rowH;
    const bw = ((w - pad.l - pad.r) * r.value) / max;
    ctx.fillStyle = i < 3 ? AMBER : TEAL_SOFT;
    ctx.beginPath();
    ctx.roundRect(pad.l, y + 4, Math.max(2, bw), rowH - 12, [0, 4, 4, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label, pad.l - 8, y + rowH / 2 - 2);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'left';
    ctx.fillText(format(r.value), pad.l + bw + 8, y + rowH / 2 - 2);
  });
}
