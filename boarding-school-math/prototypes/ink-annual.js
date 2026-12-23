// Shared multi-year handwritten-ink renderer for the 2024-onward AMC 8 boards (window.GFIELDAnnualInk).
// Load after ink-2023-core.js (it only uses the standalone GFIELDInk2023.write helper) and before every ink-amc8-<year>.js bundle.
// Author API: GFIELDAnnualInk.add(year, no, {prompt:[ko,en,zh], base:[shape,...], steps:[{marks:[shape,...], math:[part,...]}, ...]}).
// Shapes: ['t',x,y,label,size,color] ['p',d,stroke,fill,width] ['r',x,y,w,h,stroke,fill,lw] ['c',cx,cy,r,stroke,fill,lw] ['e',cx,cy,rx,ry,stroke,fill,lw].
// Each year registers into its own window['GFIELDProcess'+year]; other renderer ids in that map are preserved.
(() => {
  'use strict';
  if (window.GFIELDAnnualInk) return;
  const WIDTH = 500, TOP = 200, ROW = 44, MIN_YEAR = 2000, MAX_YEAR = 2100;
  const BASE_INK = '#344b60', BASE_TEXT = '#233a4d';
  const PALETTE = ['#1d4ed8', '#b91c1c', '#047857', '#7e22ce', '#b45309', '#0e7490'];
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;'}[c]));
  const finite = (value, fallback) => {
    const n = typeof value === 'number' ? value : typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN;
    return Number.isFinite(n) ? n : fallback;
  };
  const num = (value, fallback, min, max) => Math.max(min, Math.min(max, finite(value, fallback)));
  const unit = value => Math.max(0, Math.min(1, finite(value, 1)));
  const r2 = value => Math.round(value * 100) / 100;
  const seg = (p, a, b) => b > a ? Math.max(0, Math.min(1, (p - a) / (b - a))) : (p >= b ? 1 : 0);
  const locale = l => (l === 1 || l === 2) ? l : 0;
  const warn = (...args) => { try { console.error('[GFIELDAnnualInk]', ...args); } catch {} };
  const str = value => value == null ? '' : String(value).slice(0, 160);

  // ---------- colours ----------
  const luminance = c => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c);
    if (!m) return null;
    let h = m[1];
    if (h.length === 3) h = Array.from(h, x => x + x).join('');
    const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
    return .2126 * r + .7152 * g + .0722 * b;
  };
  // mode 'fill' may be 'none'; every other mode must stay legible on white paper.
  function color(value, fallback, mode) {
    if (typeof value !== 'string') return fallback;
    const c = value.trim();
    if (mode === 'fill' && /^none$/i.test(c)) return 'none';
    const ok = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c) || /^[a-z]{3,20}$/i.test(c) || /^rgba?\(\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*){2,3}\)$/i.test(c);
    if (!ok) return fallback;
    if (mode !== 'fill') {
      if (/^(none|transparent|white|currentcolor|inherit)$/i.test(c)) return fallback;
      const lum = luminance(c);
      if (lum !== null && lum > .78) return fallback;
    }
    return c;
  }

  // ---------- width estimate (mirrors the pen-unit advances of the 2023 write helper, slightly conservative) ----------
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
  const wide = ch => { const c = ch.codePointAt(0); return (c >= 0x1100 && c <= 0x11ff) || (c >= 0x3000 && c <= 0x9fff) || (c >= 0xac00 && c <= 0xd7af) || (c >= 0xff00 && c <= 0xffef); };
  const adv = ch => ch === ' ' ? 3.3 : wide(ch) ? 14 : ',:.'.includes(ch) ? 4 : ch === '°' ? 5 : ch === '→' ? 10 : SUP.includes(ch) ? 5 : /[mwMW@%]/.test(ch) ? 10.5 : /[A-Z]/.test(ch) ? 8.2 : 8;
  const rowUnits = text => Array.from(String(text)).reduce((sum, ch) => sum + adv(ch), 0);
  const partUnits = part => Array.isArray(part) ? Math.max(rowUnits(part[0]), rowUnits(part[1])) + 4 : rowUnits(part);
  const fitSize = (units, size, maxWidth, min) => units > 0 ? Math.max(min, Math.min(size, maxWidth * 15 / units)) : size;

  // ---------- Unicode vulgar fractions -> real [numerator, denominator] tuples ----------
  // Applied only to nonlocalized handwriting (string diagram labels and math rows) before width fitting and rendering;
  // explicit tuples pass through untouched and localized prose labels never come here.
  const VULGAR = {'½': ['1', '2'], '⅓': ['1', '3'], '⅔': ['2', '3'], '¼': ['1', '4'], '¾': ['3', '4'], '⅕': ['1', '5'], '⅖': ['2', '5'], '⅗': ['3', '5'], '⅘': ['4', '5'],
    '⅙': ['1', '6'], '⅚': ['5', '6'], '⅐': ['1', '7'], '⅛': ['1', '8'], '⅜': ['3', '8'], '⅝': ['5', '8'], '⅞': ['7', '8'], '⅑': ['1', '9'], '⅒': ['1', '10']};
  const splitFractions = text => {
    const out = [];
    let buf = '';
    for (const ch of text) {
      const f = VULGAR[ch];
      if (f) { if (buf) { out.push(buf); buf = ''; } out.push([f[0], f[1]]); } else buf += ch;
    }
    if (buf) out.push(buf);
    return out;
  };
  const normalizeFractions = parts => parts.flatMap(part => typeof part === 'string' ? splitFractions(part) : [part]);

  // ---------- handwriting through the standalone 2023 helper (typeset fallback if it is unavailable) ----------
  function hand(x, y, parts, p, size, ink) {
    const q = unit(p);
    if (q <= 0) return '';
    try {
      const helper = window.GFIELDInk2023 && window.GFIELDInk2023.write;
      if (typeof helper === 'function') return String(helper(r2(x), r2(y), parts, q, {size, color: ink}) || '');
    } catch (error) { warn('handwriting failed', error); }
    const text = parts.map(part => Array.isArray(part) ? part.join('/') : part).join('');
    return '<text class="ink-annual-text" aria-hidden="true" x="' + r2(x) + '" y="' + r2(y + size * .3) + '" font-size="' + r2(size) + '" text-anchor="middle" fill="' + esc(ink) +
      '" fill-opacity="' + r2(q) + '" font-family="sans-serif">' + esc(text) + '</text>';
  }

  // ---------- shape preparation (done once at add time; pure) ----------
  const cleanPath = d => {
    if (typeof d !== 'string') return '';
    const t = d.trim();
    return t && t.length <= 4000 && /^[MmLlHhVvCcSsQqTtAaZz0-9eE+\-.,\s]+$/.test(t) && /\d/.test(t) ? t : '';
  };
  const at = (raw, i) => finite(raw[i], NaN);
  function prepare(raw, defInk, defText) {
    if (!Array.isArray(raw)) return null;
    const kind = raw[0];
    if (kind === 't') {
      const x = at(raw, 1), y = at(raw, 2);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const label = Array.isArray(raw[3]) && raw[3].length === 3 ? raw[3].map(str) : str(Array.isArray(raw[3]) ? raw[3][0] : raw[3]);
      if (!label || (Array.isArray(label) && label.every(v => !v))) return null;
      return {kind, x, y, label, size: num(raw[4], 17, 6, 40), color: color(raw[5], defText, 'ink')};
    }
    const paint = (si, fi, wi) => ({stroke: color(raw[si], defInk, 'ink'), fill: color(raw[fi], 'none', 'fill'), width: num(raw[wi], 2, .5, 8)});
    if (kind === 'p') {
      const d = cleanPath(raw[1]);
      return d ? {kind, d, ...paint(2, 3, 4)} : null;
    }
    if (kind === 'r') {
      let x = at(raw, 1), y = at(raw, 2), w = at(raw, 3), h = at(raw, 4);
      if (![x, y, w, h].every(Number.isFinite) || (!w && !h)) return null;
      if (w < 0) { x += w; w = -w; }
      if (h < 0) { y += h; h = -h; }
      return {kind, d: 'M' + r2(x) + ' ' + r2(y) + 'h' + r2(w) + 'v' + r2(h) + 'h' + r2(-w) + 'Z', ...paint(5, 6, 7)};
    }
    if (kind === 'c' || kind === 'e') {
      const cx = at(raw, 1), cy = at(raw, 2), rx = Math.abs(at(raw, 3)), ry = kind === 'c' ? rx : Math.abs(at(raw, 4));
      if (![cx, cy, rx, ry].every(Number.isFinite) || !(rx > 0) || !(ry > 0)) return null;
      const o = kind === 'c' ? 4 : 5;
      return {kind, d: 'M' + r2(cx - rx) + ' ' + r2(cy) + 'A' + r2(rx) + ' ' + r2(ry) + ' 0 1 1 ' + r2(cx + rx) + ' ' + r2(cy) + 'A' + r2(rx) + ' ' + r2(ry) + ' 0 1 1 ' + r2(cx - rx) + ' ' + r2(cy) + 'Z', ...paint(o, o + 1, o + 2)};
    }
    return null;
  }
  const prepareAll = (list, defInk, defText) => (Array.isArray(list) ? list : []).map(raw => prepare(raw, defInk, defText)).filter(Boolean);

  // Printed (original) labels: ^x markup and the Unicode superscripts/subscripts become sized tspans. The font fallback of the
  // Unicode glyphs mixes sizes and weights (2¹⁸, T₁…T₅ looked uneven). A dy shift persists for the text that follows, so each
  // segment states its offset relative to the previous one and returns to the baseline afterwards.
  const SUP_CH = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−'};
  const SUB_CH = {'₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9'};
  function scripted(text, fs) {
    const segs = [], re = /\^([a-zA-Z0-9]+)|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) segs.push([0, text.slice(last, m.index)]);
      segs.push(m[1] ? [1, m[1]] : m[2] ? [1, Array.from(m[2], c => SUP_CH[c]).join('')] : [-1, Array.from(m[3], c => SUB_CH[c]).join('')]);
      last = re.lastIndex;
    }
    if (last < text.length) segs.push([0, text.slice(last)]);
    let off = 0;
    return segs.map(([kind, t]) => {
      const want = kind === 1 ? -.3 * fs : kind === -1 ? .22 * fs : 0, dy = want - off;
      off = want;
      const attrs = (dy ? ' dy="' + r2(dy) + '"' : '') + (kind ? ' font-size="' + r2(.7 * fs) + '"' : '');
      return attrs ? '<tspan' + attrs + '>' + esc(t) + '</tspan>' : esc(t);
    }).join('');
  }

  // Given values are printed as a single run. Keep the mathematical centre
  // at the author's anchor so that the pen can circle it on a later step.
  function printLabel(shape, parts, half) {
    const {x, y, size, color} = shape;
    const widths = parts.map(s => Array.isArray(s) ? .86 : Array.from(s).reduce((a, c) =>
      a + (c === ' ' ? .25 : /[A-Z]/.test(c) ? .73 : /[0-9]/.test(c) ? .5 : .58), 0));
    const units = widths.reduce((a, b) => a + b, 0);
    const em = Math.min(size + (size < 16 ? 1.5 : 1), half * 2 / units);
    const run = (s, cx, cy, fs) => '<text x="' + r2(cx) + '" y="' + r2(cy) + '" font-size="' + r2(fs) +
      '" dominant-baseline="central"' + (/^[a-zA-Z]$/.test(s) ? ' font-style="italic"' : '') + '>' +
      scripted(s, fs) + '</text>';
    let cursor = x - em * units / 2;
    let out = '<g class="ink-printed-label" text-anchor="middle" fill="' + esc(color) +
      '" font-family="Times New Roman, Times, serif" font-weight="400">';
    parts.forEach((s, i) => {
      const width = widths[i] * em, mid = cursor + width / 2;
      if (Array.isArray(s)) {
        out += run(s[0], mid, y - .49 * em, .82 * em) +
          '<line x1="' + r2(cursor + 1) + '" x2="' + r2(cursor + width - 1) +
          '" y1="' + y + '" y2="' + y + '" stroke="' + esc(color) + '" stroke-width=".9"/>' +
          run(s[1], mid, y + .49 * em, .82 * em);
      } else out += run(s, mid, y, em);
      cursor += width;
    });
    return out + '</g>';
  }

  function draw(shape, p, li, original = false) {
    const q = unit(p);
    if (q <= 0) return '';
    if (shape.kind === 't') {
      const text = Array.isArray(shape.label) ? shape.label[li] || shape.label[0] : shape.label;
      if (!text) return '';
      const half = Math.max(24, Math.min(shape.x - 6, WIDTH - 6 - shape.x));
      if (Array.isArray(shape.label)) {
        // Localized words: one natural-spaced UI-font text run instead of per-letter pen strokes.
        const em = Array.from(text).reduce((sum, ch) => sum + (ch === ' ' ? .3 : wide(ch) ? 1 : /[mwMW@%]/.test(ch) ? .85 : /[A-Z]/.test(ch) ? .68 : ',:.'.includes(ch) ? .3 : .58), 0);
        const size = Math.max(13, Math.min(18, shape.size));
        const fit = em > 0 ? Math.min(size, half * 2 / em) : size;
        const fs = Math.max(13, fit);
        const tooWide = em * fs > half * 2;
        return '<text class="ink-annual-label" aria-hidden="true" x="' + r2(shape.x) + '" y="' + r2(shape.y) + '" font-size="' + r2(fs) +
          '" font-weight="' + (original ? 500 : 600) + '" text-anchor="middle" dominant-baseline="central" fill="' + esc(shape.color) + '" fill-opacity="' + r2(q) +
          '" style="transition:fill-opacity .25s linear" font-family="system-ui,-apple-system,\'Segoe UI\',\'Apple SD Gothic Neo\',\'Noto Sans KR\',\'PingFang SC\',\'Noto Sans SC\',sans-serif"' +
          (tooWide ? ' textLength="' + r2(half * 2) + '" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(text) + '</text>';
      }
      const parts = normalizeFractions([text]);
      if (original) return printLabel(shape, parts, half);
      return hand(shape.x, shape.y, parts, q, fitSize(parts.reduce((sum, part) => sum + partUnits(part), 0), shape.size, half * 2, 8), shape.color);
    }
    const filled = shape.fill !== 'none';
    const weight = original && window.GFIELDInk2023?.printWidth ? window.GFIELDInk2023.printWidth(shape.width) : r2(shape.width);
    return '<path class="ink-annual-stroke" aria-hidden="true" d="' + esc(shape.d) + '" pathLength="1" fill="' + esc(shape.fill) + '"' + (filled && q < 1 ? ' fill-opacity="' + r2(q) + '"' : '') +
      ' stroke="' + esc(shape.stroke) + '" stroke-width="' + weight + '" stroke-linecap="round" stroke-linejoin="round"' + (q < 1 ? ' stroke-dasharray="1" stroke-dashoffset="' + r2(1 - q) + '"' : '') + '/>';
  }

  // ---------- math rows ----------
  const cleanParts = list => (Array.isArray(list) ? list : [list]).filter(part => part != null)
    .map(part => Array.isArray(part) ? (part.length >= 2 ? [str(part[0]), str(part[1])] : str(part[0])) : str(part))
    .filter(part => Array.isArray(part) ? part[0] || part[1] : part !== '');
  // Conservative separator: only between two adjacent plain strings where the left one holds a finished equation
  // (contains '=', balanced parentheses, ends on a letter/digit operand) and the right one opens a new standalone
  // "LHS =" (a letter-led variable, then '='). Continuations ('=8', operators, '(' pieces) and tuples are never touched.
  const balanced = text => { let depth = 0; for (const ch of text) { if (ch === '(') depth++; else if (ch === ')' && --depth < 0) return false; } return depth === 0; };
  // A digit-led new equation must be simple arithmetic ("3·2·2 =", "27 + 17 =") with at least one operator, so a bare
  // "3 = " (the start of a fraction/mixed continuation) is never split. The left end may also be a superscript or ')'.
  const startsEquation = (left, right) => {
    const a = left.replace(/\s+$/, '');
    if (!(/=/.test(a) && /[0-9A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹)]$/.test(a) && balanced(a))) return false;
    return /^\s*[A-Za-z][A-Za-z0-9]{0,2}\s*=(?![=<>])/.test(right) ||
      /^\s*\d+(?:\.\d+)?(?:\s*[+\-−–×÷·*\/]\s*\d+(?:\.\d+)?)+\s*=(?![=<>])/.test(right);
  };
  // A stacked fraction right after a finished equation whose NEXT token explicitly opens with '=' is the LHS of a new
  // equation ("16" then 2/16 = 1/8), not a mixed number. Without that following '=' it is left untouched.
  const fractionStartsEquation = (left, frac, next) => {
    const a = left.replace(/\s+$/, '');
    return Array.isArray(frac) && typeof next === 'string' && /=/.test(a) && /[0-9A-Za-z]$/.test(a) && balanced(a) && /^\s*=(?![=<>])/.test(next);
  };
  const separateEquations = parts => {
    const out = [];
    parts.forEach((part, i) => {
      const prev = out[out.length - 1];
      if (typeof part === 'string' && typeof prev === 'string' && startsEquation(prev, part)) {
        out[out.length - 1] = prev.replace(/\s+$/, '') + ', ';
        out.push(part.replace(/^\s+/, ''));
      } else if (Array.isArray(part) && typeof prev === 'string' && fractionStartsEquation(prev, part, parts[i + 1])) {
        out[out.length - 1] = prev.replace(/\s+$/, '') + ', ';
        out.push(part);
      } else out.push(part);
    });
    return out;
  };

  // ---------- registration helpers ----------
  const labelBase = l => ['문제 그림', 'Problem figure', '题目图形'][l];
  const labelStep = (k, l) => ['풀이 ' + k + '단계 판서', 'Step ' + k + ' handwriting', '第 ' + k + ' 步板书'][l];
  const layer = (attr, k, label, body) => '<g ' + attr + '="' + k + '" role="group" aria-label="' + esc(label) + '"><title>' + esc(label) + '</title>' + body + '</g>';
  const validPrompt = prompt => Array.isArray(prompt) && prompt.length === 3 && prompt.every(v => typeof v === 'string' && v.trim());
  const owned = new WeakSet();

  const slotWritable = (map, no) => {
    const d = Object.getOwnPropertyDescriptor(map, no);
    return !d || d.configurable || d.writable === true;
  };
  const aliased = (map, key) => {
    try { return Object.keys(window).some(k => k !== key && k.startsWith('GFIELDProcess') && !k.startsWith('GFIELDProcessCues') && window[k] === map); } catch { return false; }
  };
  // A frozen/sealed/aliased legacy map is cloned (all entries kept) BEFORE we assign into it.
  function mapFor(year, no) {
    const key = 'GFIELDProcess' + year;
    let map = window[key];
    if (!map || (typeof map !== 'object' && typeof map !== 'function')) map = {};
    else if (!Object.isExtensible(map) || !slotWritable(map, no) || (!owned.has(map) && aliased(map, key))) map = {...map};
    owned.add(map);
    return {key, map};
  }
  function dropCue(year, no) {
    const key = 'GFIELDProcessCues' + year, cues = window[key];
    if (!cues || typeof cues !== 'object' || !Object.hasOwn(cues, no)) return;
    try { delete cues[no]; } catch {}
    if (Object.hasOwn(cues, no)) {
      const copy = {...cues};
      delete copy[no];
      try { window[key] = copy; } catch { warn('could not clear stale cue', year, no); }
    }
  }

  function add(yearValue, noValue, spec) {
    const year = Number(yearValue), no = Number(noValue);
    if (!Number.isInteger(year) || year < MIN_YEAR || year > MAX_YEAR || year === 2023) { warn('unsupported year', yearValue); return null; }
    if (!Number.isInteger(no) || no < 1 || no > 25) { warn('invalid question number', noValue); return null; }
    if (!spec || !validPrompt(spec.prompt) || !Array.isArray(spec.base) || !Array.isArray(spec.steps) || !spec.steps.length) { warn('invalid spec for', year, no); return null; }
    const baseShapes = prepareAll(spec.base, BASE_INK, BASE_TEXT);
    const steps = spec.steps.map((raw, i) => {
      const ink = PALETTE[i % PALETTE.length], s = raw && typeof raw === 'object' ? raw : {};
      const plain = normalizeFractions(cleanParts(s.math));
      // sizeUnits measures the authored row (without the injected ', ') so the formula size is unchanged.
      return {ink, marks: prepareAll(s.marks, ink, ink), rows: separateEquations(plain), sizeUnits: plain.reduce((sum, part) => sum + partUnits(part), 0)};
    });
    const n = steps.length;
    const originals = new Map();
    const base = l => {
      const li = locale(l);
      if (!originals.has(li)) originals.set(li, baseShapes.map(shape => draw(shape, 1, li, true)).join(''));
      return '<g data-ink="problem-geometry" role="group" aria-label="' + esc(labelBase(li)) + '"><title>' + esc(labelBase(li)) + '</title>' + originals.get(li) + '</g>';
    };
    const stepBody = (i, p, li) => {
      const {ink, marks, rows, sizeUnits} = steps[i], m = marks.length, markEnd = rows.length ? .55 : 1, mathStart = m ? .5 : 0, slot = m ? markEnd / m : 0;
      let out = '';
      marks.forEach((shape, j) => { out += draw(shape, seg(p, j * slot, (j + 1) * slot), li); });
      if (rows.length) {
        out += '<g class="ink-working">' + hand(WIDTH / 2, TOP + ROW / 2 + i * ROW, rows, seg(p, mathStart, 1), fitSize(sizeUnits, 22, 456, 8), ink) + '</g>';
      }
      return out;
    };
    // Only the printed base is cached. Every pen stroke uses the current progress.
    const render = (stage, p, l) => {
      const li = locale(l), k = Math.max(0, Math.min(n, Math.floor(finite(stage, 0)))), pp = unit(p);
      let out = base(li);
      for (let i = 1; i <= k; i++) out += layer('data-ink-step', i, labelStep(i, li), stepBody(i - 1, i === k ? pp : 1, li));
      return out;
    };
    const {key, map} = mapFor(year, no);
    render.base = base;
    render.prompt = Object.freeze(spec.prompt.map(v => v.trim()));
    render.stepCount = n;
    render.viewBox = '0 0 ' + WIDTH + ' ' + (TOP + n * ROW + 8);
    const height = Math.max(TOP, n * ROW) + 16;
    render.wideWork = {width:2 * WIDTH, height, x:WIDTH, y:(height - n * ROW) / 2 - TOP};
    render.inkAnnual = true;
    render.legacy = map[no] && map[no].inkAnnual ? map[no].legacy : map[no];
    try { map[no] = render; } catch { warn('could not register', year, no); return null; }
    if (window[key] !== map) {
      try { window[key] = map; } catch { try { Object.defineProperty(window, key, {value: map, writable: true, configurable: true}); } catch { warn('could not publish', key); return null; } }
    }
    dropCue(year, no); // an old cue would caption the new board wrongly
    return render;
  }

  window.GFIELDAnnualInk = Object.freeze({add});
})();
