// Year-scoped AMC 8 handwritten-ink acceptance (all 25 items x locales) for multi-year rollout.
//
// Environment:
//   GFIELD_INK_YEAR            Only this year (e.g. 2024). Default: every prototypes/ink-amc8-YYYY.js found with readdirSync.
//   GFIELD_INK_BASE_URL        Optional. Test an already deployed site instead of the local ephemeral static server.
//   GFIELD_CHROME_EXECUTABLE   Installed Chrome/Chromium binary for Playwright (optional; Playwright default if unset).
//   NODE_PATH                  Must let require('playwright') resolve.
//   GFIELD_INK_CAPTURE_DIR     Optional. Screenshot of the final SVG per year/locale/question (evidence only).
//   GFIELD_INK_ALL_VIEWPORTS   Optional "1": run every locale on desktop AND phone (default: ko desktop, en/zh-Hans phone).
//   GFIELD_INK_STUDY_URL       Optional study-desk entry (absolute, or path relative to the base; {year} {locale} {n} expanded).
//   GFIELD_INK_STUDY_ITEM      Optional question number for the study-desk check (default 1).
// Contract (core author): base <g data-ink="problem-geometry">, cumulative <g data-ink-step="k"> groups; each group must
// hold a visible diagram shape and path-based handwritten math. No particular grouping of the math is assumed.
// Reduced motion is emulated so ink is settled. Nothing here is masked: any miss fails the run.
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), http = require('node:http'), path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const CAPTURE = process.env.GFIELD_INK_CAPTURE_DIR || '';
const EXTERNAL_BASE = (process.env.GFIELD_INK_BASE_URL || '').replace(/\/+$/, '');
const LOCALES = ['ko', 'en', 'zh-Hans'];
const LOCALE_INDEX = { ko: 0, en: 1, 'zh-Hans': 2 };
const DESKTOP = { width: 1360, height: 900 }, PHONE = { width: 390, height: 844 };
const ALL_VIEWPORTS = process.env.GFIELD_INK_ALL_VIEWPORTS === '1';

function discoverYears() {
  const found = fs.readdirSync(path.join(ROOT, 'prototypes')).map(f => /^ink-amc8-(\d{4})\.js$/.exec(f)).filter(Boolean).map(m => m[1]).sort();
  const want = (process.env.GFIELD_INK_YEAR || '').trim();
  if (want) {
    assert.match(want, /^\d{4}$/, 'GFIELD_INK_YEAR must be a 4-digit year');
    assert.ok(found.includes(want), 'prototypes/ink-amc8-' + want + '.js must exist (found: ' + (found.join(', ') || 'none') + ')');
    return [want];
  }
  assert.ok(found.length > 0, 'no prototypes/ink-amc8-YYYY.js found');
  return found;
}
const YEARS = discoverYears();

const dataOf = y => JSON.parse(fs.readFileSync(path.join(ROOT, 'competition', 'paper-solutions', 'amc8-' + y + '.json'), 'utf8'));
const stepsOf = (data, n, l) => data.items[n - 1].versions[l].steps.map(s => typeof s === 'string' ? s : (s.text || s.body || s.html || ''));
const norm = s => String(s).normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '');
const normMath = s => String(s).normalize('NFKC').replace(/[−‒–—‐‑]/g, '-').replace(/[×⋅·]/g, '*').replace(/÷/g, '/').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, '');
const hasHangul = s => /[가-힯]/.test(s), hasHan = s => /[一-鿿]/.test(s);
function scriptOk(text, locale) {
  if (locale === 'ko') return hasHangul(text);
  if (locale === 'zh-Hans') return hasHan(text) && !hasHangul(text);
  return !hasHangul(text) && !hasHan(text);
}

// Stacked .math-fraction renders as "num/den" (textContent alone would give "14" for 1/4).
function semanticOf(root) {
  const clone = root.cloneNode(true), fractions = [];
  clone.querySelectorAll('.math-fraction').forEach(f => {
    const nu = f.querySelector('.math-fraction-numerator'), de = f.querySelector('.math-fraction-denominator');
    f.replaceWith(clone.ownerDocument.createTextNode((nu ? nu.textContent : '') + '/' + (de ? de.textContent : '')));
  });
  root.querySelectorAll('.math-fraction').forEach(f => {
    const nu = f.querySelector('.math-fraction-numerator'), de = f.querySelector('.math-fraction-denominator');
    fractions.push([nu ? nu.textContent : '', de ? de.textContent : '']);
  });
  return { text: clone.textContent, fractions };
}
const SEMANTIC_SRC = semanticOf.toString();

// ---------- pure Node checks ----------
for (const year of YEARS) {
  test('amc8-' + year + ' solution manuscript supplies 25 items x 3 locales with equal non-empty steps', () => {
    const data = dataOf(year);
    assert.equal(data.items.length, 25);
    data.items.forEach((item, i) => {
      const counts = LOCALES.map(l => {
        assert.ok(item.versions && item.versions[l], 'q' + (i + 1) + ' ' + l);
        const steps = stepsOf(data, i + 1, l);
        assert.ok(steps.length >= 1);
        steps.forEach((s, k) => assert.ok(norm(s).length > 0, 'q' + (i + 1) + ' ' + l + ' step ' + (k + 1) + ' non-empty'));
        return steps.length;
      });
      assert.equal(new Set(counts).size, 1, 'q' + (i + 1) + ' step counts agree across locales');
    });
  });
}

test('amc8-2024 ink bundle registers all 25 items and verifies the Q4, Q16, and Q24 reasoning marks', () => {
  const vm = require('node:vm');
  const writes = [];
  const win = { GFIELDInk2023: { write: (x, y, parts) => { writes.push(JSON.parse(JSON.stringify(parts))); return '<path class="ink-test-handwriting" d="M0 0L1 1"/>'; } } };
  win.window = win;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototypes', 'ink-annual.js'), 'utf8'), win);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototypes', 'ink-amc8-2024.js'), 'utf8'), win);

  const registry = win.GFIELDProcess2024;
  assert.deepEqual(Object.keys(registry).map(Number).sort((a, b) => a - b), Array.from({length: 25}, (_, i) => i + 1));
  const data = dataOf(2024);
  for (const item of data.items) {
    assert.equal(registry[item.number].stepCount, item.versions.ko.steps.length, 'q' + item.number + ' step count');
    assert.equal(registry[item.number].prompt.length, 3, 'q' + item.number + ' three prompt locales');
  }

  const finalPackingStep = registry[16](3, 1, 0);
  const filledMultipleMarkers = finalPackingStep.match(/<path class="ink-annual-stroke"[^>]*fill="#2e8b57"[^>]*>/g) || [];
  assert.equal(filledMultipleMarkers.length, 27, 'construction marks four full rows and three cells in the fifth');

  registry[4](2, 1, 0);
  assert.ok(JSON.stringify(writes.at(-1)).includes('7²=49>44'), 'Q4 shows why 36 is the only square in the interval');

  registry[24](2, 1, 0);
  const overlapArea = JSON.stringify(writes.at(-1));
  assert.ok(overlapArea.includes('["1","2"]') && overlapArea.includes('2h') && overlapArea.includes('h²'),
    'Q24 derives the overlap area as one half of (2h) times h');
});

// ---------- every year: handwritten math rows must not run two authored pieces together (pure Node, ink writer captured) ----------
// The 2023 writer lays adjacent string parts out edge to edge. Two finished expressions authored as separate strings with no
// separator therefore read as one run-on ("= 283a + n = 28", "(mod 7)0, 3, 6"). One-character connectors such as '−' or '=' are
// deliberate token-by-token rows and are not joins.
for (const year of YEARS) {
  test('amc8-' + year + ' handwritten math rows never glue adjacent expressions together', () => {
    const vm = require('node:vm');
    const calls = [];
    const win = { GFIELDInk2023: { write: (x, y, parts) => { calls.push(JSON.parse(JSON.stringify(parts))); return '<path d="M0 0L1 1"/>'; } } };
    win.window = win;
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototypes', 'ink-annual.js'), 'utf8'), win);
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototypes', 'ink-amc8-' + year + '.js'), 'utf8'), win);
    const registry = win['GFIELDProcess' + year], glued = [];
    const endsOpen = /[\s+\-−×÷*\/=(\[{,;:→⇒<>≤≥≈≡∈∖·|∣^]$/, startsOpen = /^[\s+\-−×÷*\/=)\]},;:→⇒<>≤≥≈≡∈∖·|∣^²³%°]/;
    for (let n = 1; n <= 25; n++) {
      const render = registry[n], steps = render.stepCount;
      for (let k = 1; k <= steps; k++) {
        calls.length = 0;
        render(k, 1, 0);
        const parts = calls[calls.length - 1] || [];
        for (let i = 1; i < parts.length; i++) {
          const a = parts[i - 1], b = parts[i];
          if (typeof a === 'string' && typeof b === 'string' && !endsOpen.test(a) && !startsOpen.test(b)) glued.push('q' + n + ' step ' + k + ': ' + JSON.stringify(a) + ' | ' + JSON.stringify(b));
        }
      }
    }
    assert.deepEqual(glued, [], 'adjacent expressions need a separator such as ", " "; " or " → "');
  });
}

// ---------- browser fixture ----------
let server, browser, base, baseHost;
const external = [];
test.before(async () => {
  if (EXTERNAL_BASE) {
    base = EXTERNAL_BASE;
  } else {
    server = http.createServer((req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
      const file = path.resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
      if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end(); return; }
      res.setHeader('Content-Type', ({ '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.cjs': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.wasm': 'application/wasm' })[path.extname(file)] || 'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    base = 'http://127.0.0.1:' + server.address().port;
  }
  baseHost = new URL(base).hostname;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE || undefined });
});
test.after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(r => server.close(r));
});

// o.fig / o.prompt / o.step override the review-tutor selectors (the study desk uses its own modal markup).
async function openAt(url, viewport, scope, o = {}) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await context.route(u => /^https?:$/.test(u.protocol) && u.hostname !== baseHost, r => { external.push(r.request().url()); return r.abort(); });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(url, { waitUntil: 'load' });
  const modal = page.locator(scope).first();
  await modal.waitFor({ state: 'visible' });
  const fig = o.fig || scope + ' .tutor-motion[data-stage]';
  await page.locator(fig + ' svg').first().waitFor();
  return { context, page, modal, errors, scope, fig, promptSel: o.prompt || scope + ' .tutor-stage-prompt', stepSel: o.step || '.tutor-current-text' };
}
const reviewUrl = (year, locale, n) => base + '/competition-paper-review.html?grade=7&program=amc8&year=' + year + '&locale=' + locale + '#amc8-' + year + '-q' + n;
const openReview = (year, locale, viewport) => openAt(reviewUrl(year, locale, 1), viewport, '#paper-tutor');

// ---------- in-page helpers ----------
async function snapshot(c) {
  return c.page.evaluate(sel => {
    const fig = document.querySelector(sel), svg = fig.querySelector('svg');
    const SHAPES = 'path,line,circle,ellipse,rect,polyline,polygon';
    const inDefs = el => !!el.closest('defs,clipPath,mask,symbol,marker,pattern,title,desc');
    const isMath = el => !!el.closest('[class*="handwritten"],[class*="ink2023-part"],[data-ink-math]');
    const size = el => { try { const b = el.getBBox(); return Math.max(b.width, b.height); } catch (e) { return 0; } };
    const groups = {}, info = {};
    svg.querySelectorAll('[data-ink-step]').forEach(g => {
      const k = g.getAttribute('data-ink-step');
      groups[k] = (groups[k] || '') + g.outerHTML;
      const i = info[k] = info[k] || { diagram: 0, math: 0, mathSized: 0 };
      g.querySelectorAll(SHAPES).forEach(el => {
        if (inDefs(el)) return;
        if (isMath(el)) { if (el.tagName === 'path') { i.math++; if (size(el) > 0) i.mathSized++; } return; }
        if (el.classList.contains('ink2023-swipe')) return;
        if (size(el) >= 4) i.diagram++;
      });
    });
    const baseEls = Array.from(svg.querySelectorAll('[data-ink="problem-geometry"]'));
    // A base made of an actual arithmetic expression is a pure <text> child: count it only when visible with a real bbox.
    const visible = el => { for (let n = el; n && n.nodeType === 1; n = n.parentNode) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || n.hasAttribute('hidden') || parseFloat(cs.opacity) === 0) return false; if (n === svg) break; } return true; };
    const arithmetic = t => /\d/.test(t) && /[+\-−×÷*\/=]/.test(t);
    const realText = el => { if (inDefs(el) || !visible(el) || !arithmetic(el.textContent || '')) return false; try { const b = el.getBBox(); return b.width > 0 && b.height > 0; } catch (e) { return false; } };
    let baseShapes = 0, baseNodes = 0, baseTexts = 0;
    baseEls.forEach(b => {
      baseNodes += b.querySelectorAll('*').length;
      b.querySelectorAll(SHAPES).forEach(el => { if (!inDefs(el) && size(el) >= 4) baseShapes++; });
      b.querySelectorAll('text').forEach(el => { if (realText(el)) baseTexts++; });
    });
    return { stage: fig.getAttribute('data-stage'), html: svg.innerHTML, groups, info, baseHtml: baseEls.map(b => b.outerHTML).join(''), baseCount: baseEls.length, baseShapes, baseTexts, baseNodes };
  }, c.fig);
}
async function stageTexts(c, n, year, locale) {
  await c.page.evaluate(src => { window.__semanticSrc = src; }, SEMANTIC_SRC);
  return c.page.evaluate(a => {
    const sem = new Function('return (' + window.__semanticSrc + ')')();
    const els = Array.from(document.querySelectorAll(a.promptSel));
    const reg = window['GFIELDProcess' + a.year] && window['GFIELDProcess' + a.year][a.n];
    const expected = reg && Array.isArray(reg.prompt) ? reg.prompt[a.li] : null;
    let exp = null;
    if (typeof expected === 'string') {
      exp = { text: expected, fractions: null };
      const M = window.GFIELDMathText;
      if (M && typeof M.append === 'function') {
        try { const box = document.createElement('div'); M.append(box, expected, { preserveLanguage: true });
          if (box.textContent.length) exp = Object.assign(sem(box), { rendered: true }); } catch (e) { /* keep raw */ }
      }
    }
    const parts = els.map(sem);
    return { count: els.length, visible: els.every(e => e.getClientRects().length > 0), text: parts.map(p => p.text).join(' '),
      fractions: [].concat(...parts.map(p => p.fractions)), exp, hasRegistry: !!reg };
  }, { promptSel: c.promptSel, year, n, li: LOCALE_INDEX[locale] });
}
async function assertPrompt(c, year, n, locale) {
  const got = await stageTexts(c, n, year, locale), tag = year + ' q' + n + ' ' + locale;
  assert.equal(got.count, 1, tag + ' exactly one prompt (' + c.promptSel + ')');
  assert.ok(got.visible, tag + ' prompt visible');
  const text = got.text.replace(/\s+/g, ' ').trim();
  assert.ok(text.length > 8, tag + ' prompt non-trivial: ' + text);
  assert.ok(scriptOk(text, locale), tag + ' prompt script matches locale: ' + text.slice(0, 80));
  if (got.exp) {
    assert.equal(normMath(got.text), normMath(got.exp.text), tag + ' prompt equals registered prompt');
    if (got.exp.rendered) assert.deepEqual(got.fractions.map(f => f.map(normMath)), got.exp.fractions.map(f => f.map(normMath)), tag + ' fractions match registered prompt');
  }
}
async function currentStepText(c) {
  const el = c.modal.locator(c.stepSel).first();
  return (await el.evaluate((e, src) => new Function('return (' + src + ')')()(e).text, SEMANTIC_SRC)).trim();
}
// Expected step text goes through the same math-normalizing renderer as the prompt (n/d -> stacked fraction -> "n/d").
async function renderedExpected(c, raw) {
  await c.page.evaluate(src => { window.__semanticSrc = src; }, SEMANTIC_SRC);
  return c.page.evaluate(a => {
    const sem = new Function('return (' + window.__semanticSrc + ')')(), M = window.GFIELDMathText;
    if (M && typeof M.append === 'function') {
      try { const box = document.createElement('div'); M.append(box, a.raw, { preserveLanguage: true }); if (box.textContent.length) return sem(box); } catch (e) { /* use raw */ }
    }
    return { text: a.raw, fractions: [] };
  }, { raw });
}
async function assertStepText(c, raw, tag) {
  const text = await currentStepText(c), exp = await renderedExpected(c, raw);
  assert.equal(normMath(text), normMath(exp.text), tag + ' step text: "' + text + '" vs "' + exp.text + '"');
  const shown = norm(text), lost = (String(raw).normalize('NFKC').match(/\p{L}{2,}/gu) || []).filter(w => !shown.includes(norm(w)));
  assert.deepEqual(lost, [], tag + ' step text lost words: "' + text + '" vs "' + raw + '"');
}
const activeIndicators = c => c.modal.evaluate(m => Array.from(m.querySelectorAll('#tutor-list [aria-current]:not([aria-current="false"]),#tutor-list [aria-selected="true"],#tutor-list [data-active="true"],#tutor-list .active,#tutor-list .is-active'))
  .map(n => n.getAttribute('data-number') || (n.closest('[data-number]') || n).getAttribute('data-number')).filter(Boolean));
async function waitStage(c, tag, k) {
  try { await c.page.waitForFunction(a => document.querySelector(a[0])?.getAttribute('data-stage') === a[1], [c.fig, String(k)], { timeout: 15000 }); }
  catch (e) { throw new Error(tag + ': timed out waiting for data-stage=' + k + ' (' + e.message.split('\n')[0] + ')'); }
}
const settled = c => c.page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect.getComputedTiming().iterations === Infinity));
async function pick(c, tag, n) {
  const item = c.modal.locator('#tutor-list [data-number="' + n + '"]').first();
  if (!await item.isVisible()) await c.modal.locator('[data-action="list"]').first().click(); // phone: expand rail
  await item.click();
  await waitStage(c, tag, 0);
}
async function noOverflow(c, tag) {
  const r = await c.page.evaluate(sel => {
    const box = document.querySelector(sel + ' svg').getBoundingClientRect(), m = document.querySelector(sel).closest('#paper-tutor') || document.body;
    return { doc: document.documentElement.scrollWidth <= innerWidth, modal: m.scrollWidth <= m.clientWidth + 1, left: box.left, right: box.right, vw: innerWidth };
  }, c.fig);
  assert.ok(r.doc, tag + ' document overflows horizontally');
  assert.ok(r.modal, tag + ' tutor overflows horizontally');
  assert.ok(r.left >= -1 && r.right <= r.vw + 1, tag + ' drawing stays inside viewport: ' + r.left + '..' + r.right + ' of ' + r.vw);
}
// Independent bounds check: every visible, non-defs ink/label must lie within the SVG viewBox (>3 screen px tolerance).
async function assertInBounds(c, tag) {
  const bad = await c.page.evaluate(sel => {
    const svg = document.querySelector(sel + ' svg'), ctm = svg.getScreenCTM(), vb = svg.viewBox && svg.viewBox.baseVal;
    const hasVb = !!(vb && vb.width), w = hasVb ? vb.width : svg.clientWidth, h = hasVb ? vb.height : svg.clientHeight;
    const ox = hasVb ? vb.x : 0, oy = hasVb ? vb.y : 0;
    const pt = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(ctm); };
    const a = pt(ox, oy), b = pt(ox + w, oy + h), TOL = 3;
    const L = Math.min(a.x, b.x) - TOL, R = Math.max(a.x, b.x) + TOL, T = Math.min(a.y, b.y) - TOL, B = Math.max(a.y, b.y) + TOL;
    const out = [];
    svg.querySelectorAll('path,line,circle,ellipse,rect,polyline,polygon,text,use,image').forEach(el => {
      if (el.closest('defs,clipPath,mask,symbol,marker,pattern')) return;
      for (let n = el; n && n.nodeType === 1; n = n.parentNode) {
        const cs = getComputedStyle(n);
        if (cs.display === 'none' || cs.visibility === 'hidden' || n.hasAttribute('hidden') || parseFloat(cs.opacity) === 0) return;
        if (n === svg) break;
      }
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return;
      if (r.left < L || r.right > R || r.top < T || r.bottom > B) out.push(el.tagName + ' ' + (el.textContent || el.getAttribute('d') || '').slice(0, 24) + ' [' + [r.left, r.top, r.right, r.bottom].map(v => Math.round(v)).join(',') + '] outside [' + [L, T, R, B].map(v => Math.round(v)).join(',') + ']');
    });
    return out;
  }, c.fig);
  assert.deepEqual(bad, [], tag + ' ink/labels outside the drawing area');
}

function assertBaseDrawn(s, tag) {
  assert.ok(s.baseCount >= 1, tag + ' base <g data-ink="problem-geometry"> present');
  // Geometry shapes, or (arithmetic-only base) visible <text> with a real bbox.
  assert.ok(s.baseShapes + s.baseTexts >= 1 && s.baseNodes >= (s.baseShapes ? 2 : 1),
    tag + ' original base drawn: shapes=' + s.baseShapes + ' texts=' + s.baseTexts + ' nodes=' + s.baseNodes);
}

async function assertEntry(c, year, n, locale, tag, rail) {
  const s = await snapshot(c);
  assert.equal(s.stage, '0', tag + ' entry stage');
  if (rail) {
    const ind = await activeIndicators(c);
    assert.ok(ind.length > 0 && ind.every(v => v === String(n)), tag + ' rail shows actual number ' + n + ' active, got [' + ind + ']');
  }
  await assertPrompt(c, year, n, locale);
  assert.ok(s.baseCount >= 1, tag + ' base <g data-ink="problem-geometry"> present');
  assertBaseDrawn(s, tag);
  assert.deepEqual(Object.keys(s.groups), [], tag + ' no solution layers at entry');
  assert.equal(await c.modal.locator('.tutor-key,.tutor-complete').count(), 0, tag + ' no answer at entry');
  assert.equal(await c.modal.locator('.tutor-reply li').count(), 0, tag + ' no reply at entry');
  return s;
}

async function walk(c, o) {
  const { year, n, locale, steps, phone, first, rail } = o, tag = year + ' q' + n + ' ' + locale + (phone ? ' phone' : '');
  if (!first) await pick(c, tag, n);
  const entry = await assertEntry(c, year, n, locale, tag, rail);
  if (phone) await noOverflow(c, tag + ' entry');
  const snaps = [entry], next = c.modal.locator('[data-action="next"]'), prev = c.modal.locator('[data-action="prev"]');
  for (let k = 1; k <= steps.length; k++) {
    assert.ok(await next.isEnabled(), tag + ' next enabled before step ' + k);
    await next.click();
    await waitStage(c, tag, k);
    await settled(c);
    const s = await snapshot(c), before = snaps[k - 1];
    await assertStepText(c, steps[k - 1], tag + ' step ' + k);
    assert.notEqual(s.html, before.html, tag + ' step ' + k + ' changes the drawing');
    assert.deepEqual(Object.keys(s.groups).map(Number).sort((x, y) => x - y), Array.from({ length: k }, (_, i) => i + 1), tag + ' cumulative ink groups at step ' + k);
    assert.equal(s.baseHtml, entry.baseHtml, tag + ' original geometry unchanged at step ' + k);
    for (let j = 1; j < k; j++) assert.equal(s.groups[j], before.groups[j], tag + ' earlier ink ' + j + ' retained at step ' + k);
    assert.ok(s.info[k].diagram >= 1, tag + ' step ' + k + ' adds a nontrivial diagram shape (got ' + s.info[k].diagram + ')');
    assert.ok(s.info[k].math >= 1 && s.info[k].mathSized >= 1, tag + ' step ' + k + ' adds handwritten math path(s) (got ' + s.info[k].math + ')');
    snaps.push(s);
  }
  const last = steps.length;
  assert.ok(await next.isDisabled(), tag + ' next disabled at end');
  if (phone) await noOverflow(c, tag + ' last');
  await assertInBounds(c, tag + ' final');
  if (CAPTURE) {
    fs.mkdirSync(CAPTURE, { recursive: true });
    await c.page.locator(c.fig + ' svg').first().screenshot({ path: path.join(CAPTURE, 'amc8-' + year + '-q' + String(n).padStart(2, '0') + '-' + locale + (phone ? '-phone' : '') + '.png') });
  }
  await prev.click();
  await waitStage(c, tag, last - 1);
  await settled(c);
  const back = await snapshot(c);
  assert.deepEqual(back.groups, snaps[last - 1].groups, tag + ' Prev restores prior stage ink');
  assert.equal(back.baseHtml, entry.baseHtml, tag + ' Prev keeps geometry');
  if (last >= 2) await assertStepText(c, steps[last - 2], tag + ' Prev restores prior step');
  await next.click();
  await waitStage(c, tag, last);
  await settled(c);
  assert.deepEqual((await snapshot(c)).groups, snaps[last].groups, tag + ' forward again reproduces final ink');
}

// ---------- per year / locale ----------
for (const year of YEARS) {
  for (const locale of LOCALES) {
    const modes = ALL_VIEWPORTS ? [false, true] : [locale !== 'ko'];
    for (const phone of modes) {
      test('amc8-' + year + ' all 25 ink problems in ' + locale + (phone ? ' on a 390px phone' : ' on a 1360px desktop'), { timeout: 420000 }, async () => {
        const data = dataOf(year), c = await openReview(year, locale, phone ? PHONE : DESKTOP);
        try {
          assert.equal(await c.modal.getAttribute('lang'), locale, 'tutor lang');
          for (let n = 1; n <= 25; n++) await walk(c, { year, n, locale, steps: stepsOf(data, n, locale), phone, first: n === 1, rail: true });
          assert.deepEqual(c.errors, [], 'page errors');
          assert.deepEqual(external, [], 'no third-party requests');
        } finally { await c.context.close(); }
      });
    }
  }
}

// ---------- annual renderer: equation separator (pure Node, ink writer intercepted) ----------
test('ink-annual separates distinct equations in a math row but leaves continuations alone', () => {
  const vm = require('node:vm');
  const calls = [];
  const win = { GFIELDInk2023: { write: (x, y, parts, q, o) => { calls.push({ parts, size: o.size }); return '<path d="M0 0L1 1"/>'; } } };
  win.window = win;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototypes', 'ink-annual.js'), 'utf8'), win);
  const rowsFor = (no, math) => {
    const render = win.GFIELDAnnualInk.add(2024, no, { prompt: ['a', 'b', 'c'], base: [['r', 10, 10, 20, 20]], steps: [{ marks: [['r', 10, 10, 20, 20]], math }] });
    assert.ok(render, 'registered');    calls.length = 0;
    render(1, 1, 0);
    assert.equal(calls.length, 1, 'one handwritten row');
    // node:vm arrays belong to another realm (different Array.prototype), which deepStrictEqual rejects; JSON roundtrip re-creates them locally.
    return { parts: JSON.parse(JSON.stringify(calls[0].parts)), size: calls[0].size };
  };
  const q19 = rowsFor(19, ['5x = 2 − x', 'x = ', ['1', '3']]);
  assert.deepEqual(q19.parts, ['5x = 2 − x, ', 'x = ', ['1', '3']]);
  const same = [['x = 2', '=8'], ['y = 2 +', 'x'], ['f(x) = (x', '+ 1)'], ['x = ', ['1', '3'], '+ 2'], ['2x + 1', 'y = 3']];
  same.forEach((math, i) => assert.deepEqual(rowsFor(i + 1, math).parts, math, 'unchanged: ' + JSON.stringify(math)));
  const frac = rowsFor(7, ['x = ', ['1', '3'], ' = 0.33']);
  assert.deepEqual(frac.parts, ['x = ', ['1', '3'], ' = 0.33']);
  // Stacked fraction after a finished equation whose next token starts with '=': separate it.
  assert.deepEqual(rowsFor(9, ['4 × 4 = 16', ['2', '16'], '=', ['1', '8']]).parts, ['4 × 4 = 16, ', ['2', '16'], '=', ['1', '8']]);
  assert.deepEqual(rowsFor(10, ['40+60=4m', ['100', '4'], '=25']).parts, ['40+60=4m, ', ['100', '4'], '=25']);
  assert.deepEqual(rowsFor(11, ['4 × 4 = 16 ', ['2', '16'], ' = 1']).parts, ['4 × 4 = 16, ', ['2', '16'], ' = 1']);
  // Negative: no following '=', no finished equation, open operator/paren, or '==' stay unchanged.
  [
    ['4 × 4 = 16', ['2', '16']],
    ['4 × 4 = 16', ['2', '16'], '+ 1'],
    ['4 × 4 = 16', ['2', '16'], ['1', '8'], '=8'],
    ['16', ['2', '16'], '=', ['1', '8']],
    ['x = 2 +', ['1', '3'], '= 5'],
    ['f(x = 2', ['1', '3'], '= 5'],
    ['x = ', ['1', '3'], '= 5'],
    ['4 × 4 = 16', ['2', '16'], '== 1'],
    [['2', '16'], '=', ['1', '8']],
  ].forEach((math, i) => assert.deepEqual(rowsFor(12 + i, math).parts, math, 'unchanged: ' + JSON.stringify(math)));
  // Digit-led simple arithmetic after a finished equation (superscript or ')' left end) starts a new equation.
  assert.deepEqual(rowsFor(21, ['2020 = 2²·5·101', '3·2·2 = 12']).parts, ['2020 = 2²·5·101, ', '3·2·2 = 12']);
  assert.deepEqual(rowsFor(22, ['9 × 3 = 27', '27 + 17 = 44']).parts, ['9 × 3 = 27, ', '27 + 17 = 44']);
  // Balanced close-parenthesis edge: separates only when the parentheses balance.
  assert.deepEqual(rowsFor(23, ['f(x) = (2 + 3)', '4 × 5 = 20']).parts, ['f(x) = (2 + 3), ', '4 × 5 = 20']);
  [
    ['f(x = (2 + 3)', '4 × 5 = 20'],
    ['x = 2 + 3)', '4 × 5 = 20'],
    ['9 × 3 = 27', '+ 17 = 44'],
    ['9 × 3 =', '27 + 17 = 44'],
    ['9 × 3 = 27', '27 + = 44'],
    ['9 × 3 = 27', '12 = '],
  ].forEach((math, i) => assert.deepEqual(rowsFor(24, math).parts, math, 'unchanged: ' + JSON.stringify(math) + ' #' + i));
  // Final formula size comes from the authored row, so the separator does not shrink it.
  const unseparated = rowsFor(8, ['5x = 2 − x', '3 = ', ['1', '3']]);
  assert.deepEqual(unseparated.parts, ['5x = 2 − x', '3 = ', ['1', '3']]);
  assert.equal(q19.size, unseparated.size);
});

// ---------- annual renderer: Unicode vulgar fractions become real tuples (pure Node, ink writer captured) ----------
test('ink-annual writes vulgar fractions as stacked tuples in labels and math rows, not in localized prose', () => {
  const vm = require('node:vm');
  const calls = [];
  const win = { GFIELDInk2023: { write: (x, y, parts, q, o) => { calls.push({ x, y, parts: JSON.parse(JSON.stringify(parts)), size: o.size }); return '<path d="M0 0L1 1"/>'; } } };
  win.window = win;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototypes', 'ink-annual.js'), 'utf8'), win);
  const reg = (no, base, math) => win.GFIELDAnnualInk.add(2024, no, { prompt: ['a', 'b', 'c'], base, steps: [{ marks: [['r', 10, 10, 20, 20]], math }] });
  // Numeric diagram label: one tuple at the authored marker position, same size as the equivalent explicit tuple.
  const labelCalls = (no, label, x = 100, y = 60) => {
    const render = reg(no, [['t', x, y, label, 17, '#344b60']], ['1']);
    assert.ok(render, 'registered');
    calls.length = 0;
    const out = render.base(0);
    assert.equal(calls.length, 1, 'one pen-written label');
    assert.ok(!/[½¼⅓]/.test(out), 'no vulgar glyph survives in the markup');
    return calls[0];
  };
  const q = labelCalls(1, '¼');
  assert.deepEqual(q.parts, [['1', '4']]);
  assert.equal(q.x, 100);
  assert.equal(q.y, 60);
  assert.equal(q.size, 17);
  assert.deepEqual(labelCalls(2, '⅓ AB').parts, [['1', '3'], ' AB']);
  // A label near the edge is normalized the same way (marker x/size come from the same fit path).
  const edge = labelCalls(3, '¼', 30, 60), edgeExplicit = (() => { const r = win.GFIELDAnnualInk.add(2024, 4, { prompt: ['a', 'b', 'c'], base: [['t', 30, 60, '¼', 17]], steps: [{ marks: [['r', 10, 10, 20, 20]], math: ['1'] }] }); calls.length = 0; r.base(0); return calls[0]; })();
  assert.deepEqual(edge.parts, edgeExplicit.parts);
  // Localized prose keeps ½ as text, drawn as one UI-font run and never pen-written.
  const prose = reg(5, [['t', 100, 60, ['절반 ½', 'half ½', '一半 ½'], 17]], ['1']);
  calls.length = 0;
  const html = prose.base(1);
  assert.equal(calls.length, 0, 'localized prose is not pen-written');
  assert.ok(html.includes('half ½'), 'prose keeps the glyph');

  const rowFor = (no, math) => {
    const render = reg(no, [['r', 10, 10, 20, 20]], math);
    assert.ok(render, 'registered');
    calls.length = 0;
    render(1, 1, 0);
    assert.equal(calls.length, 1, 'one handwritten row');
    return calls[0];
  };
  const m19 = rowFor(6, ['BE=½BD ⇒ BF=FG']);
  assert.deepEqual(m19.parts, ['BE=', ['1', '2'], 'BD ⇒ BF=FG']);
  assert.equal(m19.x, 250);
  // Adjacent variable stays a separate plain token right next to the tuple.
  const adj = rowFor(7, ['x=½y']);
  assert.deepEqual(adj.parts, ['x=', ['1', '2'], 'y']);
  assert.equal(adj.size, rowFor(8, ['x=', ['1', '2'], 'y']).size, 'same fit as the authored tuple row');
  assert.deepEqual(rowFor(9, ['½x + ¼']).parts, [['1', '2'], 'x + ', ['1', '4']]);
  // Explicit tuples and separateEquations still behave: unicode inside a plain part does not block the separator.
  assert.deepEqual(rowFor(10, ['x = ', ['1', '3'], ' = 0.33']).parts, ['x = ', ['1', '3'], ' = 0.33']);
  assert.deepEqual(rowFor(11, ['5x = 2 − x', 'x = ⅓']).parts, ['5x = 2 − x, ', 'x = ', ['1', '3']]);
});

// ---------- standalone study desk (one item / locale) ----------
function studyEntry(year, locale, n) {
  const tpl = process.env.GFIELD_INK_STUDY_URL;
  const fill = s => s.replace(/\{year\}/g, year).replace(/\{locale\}/g, locale).replace(/\{n\}/g, n);
  if (tpl) return /^https?:/.test(tpl) ? fill(tpl) : base + '/' + fill(tpl).replace(/^\/+/, '');
  return base + '/prototypes/study-desk.html?' + new URLSearchParams({ board: 'review', program: 'amc8', year: String(year), number: String(n), explain: '1', locale }).toString();
}
const DESK = '#study-board-window';
const deskNext = c => c.modal.locator('[data-sb="workedNext"]'), deskBack = c => c.modal.locator('[data-sb="workedBack"]');
async function waitDeskStep(c, tag, k) {
  await waitStage(c, tag, k);
  await c.modal.locator('.sb-diagram-steps li').nth(k - 1).waitFor();
  assert.equal(await c.modal.locator('.sb-diagram-steps li').count(), k, tag + ' lists exactly steps 1..' + k);
  await settled(c);
}
// Desk walk: entry already shows step 1 (explain=1); the real desk "next step" control advances; the last step swaps Next for the answer reveal.
async function walkDesk(c, o) {
  const { year, n, locale, steps } = o, tag = 'desk ' + year + ' q' + n + ' ' + locale;
  await waitDeskStep(c, tag, 1);
  const snaps = [null], entry = await snapshot(c);
  assert.equal(entry.stage, '1', tag + ' entry shows step 1');
  await assertPrompt(c, year, n, locale);
  assertBaseDrawn(entry, tag);
  assert.equal(await c.modal.locator('.sb-key').count(), 0, tag + ' no answer at entry');
  assert.equal(await c.modal.locator('.sb-original-host').count(), 0, tag + ' animated statement, not the original-paper pane');
  for (let k = 1; k <= steps.length; k++) {
    if (k > 1) {
      assert.ok(await deskNext(c).isEnabled(), tag + ' next enabled before step ' + k);
      await deskNext(c).click();
      await waitDeskStep(c, tag, k);
    }
    const s = k === 1 ? entry : await snapshot(c), before = snaps[k - 1];
    await assertStepText(c, steps[k - 1], tag + ' step ' + k);
    await assertPrompt(c, year, n, locale);
    if (before) assert.notEqual(s.html, before.html, tag + ' step ' + k + ' changes the drawing');
    assert.deepEqual(Object.keys(s.groups).map(Number).sort((x, y) => x - y), Array.from({ length: k }, (_, i) => i + 1), tag + ' cumulative ink groups at step ' + k);
    assert.equal(s.baseHtml, entry.baseHtml, tag + ' original geometry unchanged at step ' + k);
    for (let j = 1; j < k; j++) assert.equal(s.groups[j], before.groups[j], tag + ' earlier ink ' + j + ' retained at step ' + k);
    assert.ok(s.info[k].diagram >= 1, tag + ' step ' + k + ' adds a nontrivial non-text shape (got ' + s.info[k].diagram + ')');
    assert.ok(s.info[k].math >= 1 && s.info[k].mathSized >= 1, tag + ' step ' + k + ' adds handwritten math path(s) (got ' + s.info[k].math + ')');
    snaps.push(s);
  }
  const last = steps.length;
  assert.equal(await deskNext(c).count(), 0, tag + ' no next control at the last step');
  assert.equal(await c.modal.locator('[data-sb="answer"]').getAttribute('aria-expanded'), 'false', tag + ' answer reveal offered, closed');
  assert.equal(await c.modal.locator('.sb-key').count(), 0, tag + ' answer stays hidden until requested');
  await assertInBounds(c, tag + ' final');
  if (last >= 2) {
    await deskBack(c).click();
    await waitDeskStep(c, tag, last - 1);
    assert.deepEqual((await snapshot(c)).groups, snaps[last - 1].groups, tag + ' Back restores prior stage ink');
    await assertStepText(c, steps[last - 2], tag + ' Back restores prior step');
    await deskNext(c).click();
    await waitDeskStep(c, tag, last);
    assert.deepEqual((await snapshot(c)).groups, snaps[last].groups, tag + ' forward again reproduces final ink');
  }
}
for (const year of YEARS) {
  test('amc8-' + year + ' standalone study desk plays one registered item with real controls', { timeout: 120000 }, async () => {
    const n = Number(process.env.GFIELD_INK_STUDY_ITEM || 1), locale = 'ko', data = dataOf(year);
    const c = await openAt(studyEntry(year, locale, n), DESKTOP, DESK, { fig: DESK + ' .sb-motion[data-stage]', prompt: DESK + ' .sb-prompt', step: '.sb-diagram-steps [aria-current="step"]' });
    try {
      assert.match(new URL(c.page.url()).pathname, /\/prototypes\/study-desk\.html$/, 'on the study desk page');
      const reg = await c.page.evaluate(a => { const r = window['GFIELDProcess' + a.year]; return r ? { has: !!r[a.n], prompt: r[a.n] && r[a.n].prompt } : null; }, { year, n });
      if (reg) { assert.ok(reg.has, 'registry has item ' + n); assert.ok(Array.isArray(reg.prompt) && reg.prompt.length === 3, 'registry prompt has 3 locales'); }
      assert.equal(await c.modal.getAttribute('lang'), locale, 'desk lang');
      await walkDesk(c, { year, n, locale, steps: stepsOf(data, n, locale) });
      assert.deepEqual(c.errors, [], 'page errors');
      assert.deepEqual(external, [], 'no third-party requests');
    } finally { await c.context.close(); }
  });
}
