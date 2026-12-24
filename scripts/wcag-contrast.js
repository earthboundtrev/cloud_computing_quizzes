/**
 * WCAG relative luminance contrast ratio for sRGB hex colors (#rrggbb).
 */
'use strict';

function channelToLinear(c) {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function parseHex(hex) {
  const h = String(hex).replace(/^#/, '');
  if (h.length !== 6) {
    throw new Error('Expected #rrggbb, got ' + hex);
  }
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16)
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = parseHex(hex);
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
}

function contrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

/** Parse computed `rgb()` / `rgba()` to #rrggbb (opaque over #0f1419 if alpha < 1). */
function cssColorToHex(cssColor, backdropHex) {
  if (!cssColor || cssColor === 'transparent') {
    return backdropHex || '#0f1419';
  }
  const m = cssColor.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
  if (!m) {
    return null;
  }
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  const a = m[4] != null ? Number(m[4]) : 1;
  if (a >= 0.999) {
    return (
      '#' +
      [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('')
    );
  }
  const bg = parseHex(backdropHex || '#0f1419');
  const out = [
    Math.round(a * r + (1 - a) * bg[0]),
    Math.round(a * g + (1 - a) * bg[1]),
    Math.round(a * b + (1 - a) * bg[2])
  ];
  return '#' + out.map((x) => x.toString(16).padStart(2, '0')).join('');
}

module.exports = {
  contrastRatio,
  cssColorToHex,
  relativeLuminance
};