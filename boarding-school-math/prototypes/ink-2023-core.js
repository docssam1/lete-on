// Shared integration core for the handwritten-ink 2023 AMC 8 boards (window.GFIELDInk2023).
// Loaded after motion-2023-last.js and before ink-2023-set1.js .. ink-2023-set8.js.
// Question 20 and every other year are never touched; late registrations mutate window.GFIELDProcess2023 in place.
(() => {
  'use strict';
  const LEGACY_VIEWBOX = '0 0 500 300';
  const NOTES_VIEWBOX = '0 0 500 388';
  const COLORS = Object.freeze({pen:'#006963', blue:'#325e93', gold:'#a34c16', yellow:'#ffe066'});
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;'}[c]));
  const finite = (value, fallback) => { const n = typeof value === 'number' ? value : Number(value); return value != null && value !== '' && Number.isFinite(n) ? n : fallback; };
  const unit = value => Math.max(0, Math.min(1, finite(value, 1)));
  const r2 = value => Math.round(value * 100) / 100;
  const colorOf = (value, fallback) => typeof value === 'string' && value.trim() ? value.trim() : fallback;
  const locale = l => (l === 1 || l === 2) ? l : 0;
  const tr = (list, l) => list[locale(l)];
  const warn = (...args) => { try { console.error('[GFIELDInk2023]', ...args); } catch {} };

  // ---------- handwriting with a typeset fallback ----------
  const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
  const probe = new Map();
  // A glyph counts as handwritten only if the pen table really draws strokes for it.
  function handSupported(ch) {
    if (ch === ' ') return true;
    if (probe.has(ch)) return probe.get(ch);
    let ok = false;
    try { ok = /<path\b/.test(window.GFIELDHandwriting.write(0, 0, [ch], 1, {})); } catch {}
    probe.set(ch, ok);
    return ok;
  }
  const normalize = ch => ch === '-' || ch === '–' || ch === '‑' ? '−' : ch === ' ' ? ' ' : ch;
  const wide = ch => { const c = ch.codePointAt(0); return (c >= 0x1100 && c <= 0x11ff) || (c >= 0x3000 && c <= 0x9fff) || (c >= 0xac00 && c <= 0xd7af) || (c >= 0xff00 && c <= 0xffef); };
  // Advance in 10-unit-high pen units. Hand glyph values equal GFIELDHandwriting; fallback values suit the typeset face.
  function advance(ch, hand) {
    if (hand) return ch === ' ' ? 3.3 : (ch === ',' || ch === ':' || ch === '.') ? 4 : ch === '°' ? 5 : ch === '→' ? 10 : superscripts.includes(ch) ? 5 : 8;
    if (wide(ch)) return 14;
    if (/[mwMW@%]/.test(ch)) return 10.5;
    if (/[ijlItf!|'.,:;/]/.test(ch)) return 4.6;
    if (/[A-Z]/.test(ch)) return 8.2;
    return 7.2;
  }
  const rowUnits = text => Array.from(String(text)).reduce((sum, raw) => { const ch = normalize(raw); return sum + advance(ch, handSupported(ch)); }, 0);
  const fractionUnits = ([top, bottom]) => Math.max(rowUnits(top), rowUnits(bottom)) + 4;
  const hash = value => { let h = 5381; for (const c of String(value)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const FONT = "'Segoe Print','Bradley Hand','Noteworthy','Nanum Pen Script','Comic Sans MS','Malgun Gothic','Noto Sans KR','Noto Sans SC',sans-serif";

  function pushRow(items, text, left, yc, size, ratio) {
    let cursor = left;
    for (const raw of Array.from(String(text))) {
      const ch = normalize(raw), hand = handSupported(ch), a = advance(ch, hand), w = a * size * ratio / 15;
      items.push({kind:hand ? 'glyph' : 'text', ch, x:cursor, w, yc, size:size * ratio, weight:ch === ' ' ? w * .3 : w});
      cursor += w;
    }
  }
  const glyphMarks = (item, q, color) => {
    if (item.ch === ' ') return '';
    const out = window.GFIELDHandwriting.write(r2(item.x + item.w / 2), r2(item.yc), [item.ch], q, {size:item.size, color});
    return out.replace(/<title>[\s\S]*?<\/title>/, '').replace('class="sb-handwritten-math"', 'class="ink2023-part" aria-hidden="true"');
  };
  const textMarks = (item, q, color) => {
    const s = item.size / 15, base = r2(item.yc + 5 * s);
    let clip = '', attr = '';
    if (q < 1) {
      const id = 'ink2023-c-' + hash([item.x, item.yc, item.ch, item.size, color].join('|'));
      clip = '<clipPath id="' + id + '"><rect x="' + r2(item.x - 2 * s) + '" y="' + r2(item.yc - 10 * s) + '" width="' + r2((item.w + 4 * s) * q) + '" height="' + r2(24 * s) + '"/></clipPath>';
      attr = ' clip-path="url(#' + id + ')"';
    }
    return clip + '<text class="ink2023-part" aria-hidden="true" x="' + r2(item.x) + '" y="' + base + '" font-size="' + r2(item.size * .9) +
      '" font-family="' + FONT + '" font-weight="600"' + (/[A-Za-z]/.test(item.ch) ? ' font-style="italic"' : '') +
      ' fill="' + esc(color) + '" stroke="none"' + attr + '>' + esc(item.ch) + '</text>';
  };
  // Same contract as GFIELDHandwriting.write(x, axis, parts, progress, {size, color}); fractions stay stacked.
  function write(x, y, parts, p, opts = {}) {
    const progress = finite(p, 1);
    if (progress <= 0) return '';
    const size = Math.max(4, finite(opts && opts.size, 21)), color = colorOf(opts && opts.color, COLORS.pen), s = size / 15;
    const list = (Array.isArray(parts) ? parts : [parts]).filter(part => part != null).map(part => Array.isArray(part) ? [String(part[0] ?? ''), String(part[1] ?? '')] : String(part));
    const units = list.reduce((sum, part) => sum + (Array.isArray(part) ? fractionUnits(part) : rowUnits(part)), 0);
    const items = [];
    let cursor = x - units * s / 2;
    for (const part of list) {
      if (Array.isArray(part)) {
        const [top, bottom] = part, width = fractionUnits(part) * s;
        pushRow(items, top, cursor + (width - rowUnits(top) * .84 * s) / 2, y - 6.8 * s, size, .84);
        items.push({kind:'bar', x:cursor + .8 * s, w:width - 1.6 * s, yc:y, size, weight:width * .6});
        pushRow(items, bottom, cursor + (width - rowUnits(bottom) * .84 * s) / 2, y + 6.7 * s, size, .84);
        cursor += width;
      } else {
        pushRow(items, part, cursor, y, size, 1);
        cursor += rowUnits(part) * s;
      }
    }
    const total = items.reduce((sum, item) => sum + item.weight, 0);
    if (!(total > 0)) return '';
    const label = list.map(part => Array.isArray(part) ? part.join('/') : part).join('');
    let at = Math.min(1, progress) * total, body = '';
    for (const item of items) {
      if (progress < 1 && at <= 0) break;
      const q = progress >= 1 ? 1 : Math.min(1, at / (item.weight || 1));
      at -= item.weight;
      if (q <= 0) continue;
      if (item.kind === 'glyph') body += glyphMarks(item, q, color);
      else if (item.kind === 'text') body += textMarks(item, q, color);
      else body += '<path class="ink2023-part" aria-hidden="true" d="M' + r2(item.x) + ' ' + r2(item.yc) + ' L' + r2(item.x + item.w) + ' ' + r2(item.yc - .18) + '" pathLength="1" fill="none" stroke="' + esc(color) + '" stroke-width="' + r2(1.35 * s) + '" stroke-linecap="round"' + (q < 1 ? ' stroke-dasharray="1" stroke-dashoffset="' + r2(1 - q) + '"' : '') + '/>';
    }
    return '<g class="sb-handwritten-math ink2023-write" fill="none" stroke-linecap="round" stroke-linejoin="round"><title>' + esc(label) + '</title>' + body + '</g>';
  }

  // ---------- pen marks ----------
  const dashed = q => q < 1 ? ' stroke-dasharray="1" stroke-dashoffset="' + r2(1 - q) + '"' : '';
  function stroke(d, p, color, width) {
    const q = unit(p);
    if (q <= 0 || typeof d !== 'string' || !d.trim()) return '';
    return '<path class="ink2023-stroke" aria-hidden="true" d="' + esc(d) + '" pathLength="1" fill="none" stroke="' + esc(colorOf(color, COLORS.blue)) +
      '" stroke-width="' + r2(Math.max(.5, finite(width, 2.4))) + '" stroke-linecap="round" stroke-linejoin="round"' + dashed(q) + '/>';
  }
  // A slightly overshooting hand-drawn loop, started at the upper left and drawn clockwise.
  function ring(cx, cy, rx, ry, p, color) {
    const q = unit(p), X = finite(cx, 0), Y = finite(cy, 0), A = Math.abs(finite(rx, 10)), B = Math.abs(finite(ry, 10));
    if (q <= 0) return '';
    const steps = 64, a0 = -2.2, sweep = Math.PI * 2 * 1.06;
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, a = a0 + sweep * t, k = 1 + .08 * t + .025 * Math.sin(t * 12.566);
      d += (i ? 'L' : 'M') + r2(X + A * k * Math.cos(a)) + ' ' + r2(Y + B * k * Math.sin(a));
    }
    return '<path class="ink2023-ring" aria-hidden="true" d="' + d + '" pathLength="1" fill="none" stroke="' + esc(colorOf(color, COLORS.gold)) + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"' + dashed(q) + '/>';
  }
  // Highlighter pass; x,y is the left-top corner and the band grows left to right.
  function swipe(x, y, width, height, p, color) {
    const q = unit(p), w = Math.max(0, finite(width, 0)), h = Math.max(0, finite(height, 0));
    if (q <= 0 || !w || !h) return '';
    return '<rect class="ink2023-swipe" aria-hidden="true" x="' + r2(finite(x, 0)) + '" y="' + r2(finite(y, 0)) + '" width="' + r2(w * q) + '" height="' + r2(h) + '" rx="' + r2(Math.min(h / 2, 6)) +
      '" fill="' + esc(colorOf(color, COLORS.yellow)) + '" fill-opacity=".42" stroke="none" style="mix-blend-mode:multiply"/>';
  }

  // ---------- registration ----------
  const processMap = () => (window.GFIELDProcess2023 = window.GFIELDProcess2023 || {});
  const dropCue = no => {
    const cues = window.GFIELDProcessCues2023;
    if (!cues || !Object.hasOwn(cues, no)) return;
    try { delete cues[no]; } catch {}
    if (Object.hasOwn(cues, no)) try { cues[no] = undefined; } catch {}
  };
  const validPrompt = prompt => Array.isArray(prompt) && prompt.length === 3 && prompt.every(v => typeof v === 'string' && v.trim());
  const wrappedBase = /^\s*<g\b[^>]*\bdata-ink\s*=\s*(["'])problem-geometry\1/;
  const layer = (attr, k, label, body) => '<g ' + attr + '="' + k + '" role="group" aria-label="' + esc(label) + '"><title>' + esc(label) + '</title>' + body + '</g>';
  const stepLabel = (k, l) => tr(['풀이 ' + k + '단계 판서', 'Step ' + k + ' handwriting', '第 ' + k + ' 步板书'], l);
  const noteLabel = (k, l) => tr(['메모 ' + k, 'Note ' + k, '笔记 ' + k], l);
  const toSvg = out => out == null ? '' : String(out);

  // Pen widths are in a 500-unit drawing. Preserve the hierarchy of grid,
  // contour and emphasized path, including intentional zero-width fills.
  function printWidth(w) {
    return r2(w <= 1 ? w * .8 : w <= 2 ? .8 + (w - 1) * .4 : Math.min(2, 1.2 + (w - 2) * .3));
  }
  // The 2023 authors supply SVG fragments rather than annual shape records.
  // Format only their static primitives; never rewrite the handwriting paths.
  function printBase(svg) {
    return svg.replace(/stroke-width="([\d.]+)"/g, (_, w) => 'stroke-width="' + printWidth(Number(w)) + '"')
      .replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (_, attrs, label) => {
        const letter = /^[A-Za-z]$/.test(label);
        const math = letter || /^[\d.,+\u2212×÷=?!%° ]+$/.test(label);
        const style = math ? 'font-family="Times New Roman, Times, serif"' + (letter ? ' font-style="italic"' : '') : '';
        return '<text' + attrs.replace(/font-weight="\d+"/, 'font-weight="' + (math ? 400 : 500) + '"') +
          (style && !attrs.includes('font-family=') ? ' ' + style : '') + '>' + label + '</text>';
      });
  }

  function register(no, spec) {
    if (no === 20) { warn('question 20 is not re-registered; its board stays unchanged'); return processMap()[20] || null; }
    if (!Number.isInteger(no) || no < 1 || no > 25 || !spec || !validPrompt(spec.prompt) || typeof spec.base !== 'function' || !Array.isArray(spec.steps) || !spec.steps.length || !spec.steps.every(f => typeof f === 'function')) {
      warn('invalid register() call for question', no); return null;
    }
    const map = processMap(), previous = map[no];
    const steps = spec.steps.slice(), n = steps.length, userBase = spec.base;
    const baseLabel = l => tr(['문제 그림', 'Problem figure', '题目图形'], l);
    const originals = new Map();
    const base = l => {
      l = locale(l);
      if (!originals.has(l)) originals.set(l, printBase(toSvg(userBase(l))));
      const out = originals.get(l);
      return wrappedBase.test(out) ? out : '<g data-ink="problem-geometry" role="group" aria-label="' + esc(baseLabel(l)) + '"><title>' + esc(baseLabel(l)) + '</title>' + out + '</g>';
    };
    // One call renders base + completed steps at p=1 + the current step at p. Nothing is cached between calls.
    const render = (stage, p, l) => {
      const li = locale(l), k = Math.max(0, Math.min(n, Math.floor(finite(stage, 0)))), pp = unit(p);
      let out = base(li);
      for (let i = 1; i <= k; i++) out += layer('data-ink-step', i, stepLabel(i, li), toSvg(steps[i - 1](i === k ? pp : 1, li)));
      return out;
    };
    render.base = base;
    render.prompt = Object.freeze(spec.prompt.slice());
    render.stepCount = n;
    render.viewBox = LEGACY_VIEWBOX;
    render.ink2023 = true;
    // Keep the replaced drawing only for reference; it is never drawn by the new board.
    render.legacy = previous && previous.ink2023 ? previous.legacy : previous;
    map[no] = render;
    dropCue(no); // old cues describe the old animation and would caption the new board wrongly
    return render;
  }

  // Only #7 and #12: keep the exact legacy base, geometry, cue and steps, then add cumulative notes below the figure.
  function enhance(no, spec) {
    if (no !== 7 && no !== 12) { warn('enhance() is only for questions 7 and 12, got', no); return null; }
    const map = processMap(), previous = map[no];
    if (typeof previous !== 'function') { warn('enhance(' + no + ') needs the existing renderer first'); return null; }
    if (!spec || !Array.isArray(spec.notes) || !spec.notes.length || !spec.notes.every(f => typeof f === 'function')) { warn('invalid enhance() call for question', no); return null; }
    const old = previous.ink2023enhanced ? previous.legacy : previous, notes = spec.notes.slice(), n = notes.length;
    const render = (stage, p, l) => {
      const li = locale(l), pp = unit(p), k = Math.max(0, Math.min(n, Math.floor(finite(stage, 0))));
      let out = toSvg(old(stage, p, l));
      for (let i = 1; i <= k; i++) out += layer('data-ink-note', i, noteLabel(i, li), toSvg(notes[i - 1](i === k ? pp : 1, li)));
      return out;
    };
    Object.assign(render, old);
    if (validPrompt(spec.prompt)) render.prompt = Object.freeze(spec.prompt.slice());
    render.stepCount = n;
    render.viewBox = NOTES_VIEWBOX;
    render.ink2023enhanced = true;
    render.legacy = old;
    map[no] = render;
    return render;
  }

  window.GFIELDInk2023 = Object.freeze({write, ring, swipe, stroke, register, enhance, esc, printWidth, colors:COLORS, viewBox:Object.freeze({legacy:LEGACY_VIEWBOX, notes:NOTES_VIEWBOX})});
})();
