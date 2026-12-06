// AMC 8 2023 handwritten-ink acceptance test (all 25 problems x ko/en/zh-Hans).
//
// Environment:
//   GFIELD_CHROME_EXECUTABLE  Path to a Chrome/Chromium binary handed to Playwright (optional; Playwright default if unset).
//   NODE_PATH                 Must let require('playwright') resolve (e.g. the global/node_modules dir that holds Playwright).
//   GFIELD_INK_CAPTURE_DIR    Optional. When set, the settled SVG of the LAST step of every problem is written there
//                             as <dir>/amc8-2023-q##-<locale>.png (evidence only; never required).
//
// The repo is served read-only from a local 127.0.0.1 http server; every non-local request is aborted and counted,
// and the tests assert that there were none. Reduced motion is emulated so ink is settled without sleeps.
// Expected DOM contract (from the implementation brief): #paper-tutor modal, #tutor-list rail with [data-number],
// [data-action=next|prev|list], .tutor-motion[data-stage] containing an <svg>, cumulative <g data-ink-step="k"> groups,
// .tutor-current-text for the current solution step. Q20 is legacy; Q7 and Q12 are enhanced legacy renderers, so
// they only get the generic stage/text checks, not the cumulative data-ink-step group checks.
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), http = require('node:http'), path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const DATA = require('../competition/paper-solutions/amc8-2023.json');
const LOCALES = ['ko', 'en', 'zh-Hans'];
const LEGACY = 20, GROUPLESS = new Set([7, 12, 20]);
const CAPTURE = process.env.GFIELD_INK_CAPTURE_DIR || '';
const TARGETS = ['motion-ink.js', 'motion-handwriting.js', 'motion-2023-first.js', 'motion-2023-geometry.js', 'motion-2023-middle.js', 'motion-2023-last.js', 'ink-2023-core.js']
  .concat([1, 2, 3, 4, 5, 6, 7, 8].map(i => 'ink-2023-set' + i + '.js'));

const stepsOf = (n, l) => DATA.items[n - 1].versions[l].steps.map(s => typeof s === 'string' ? s : (s.text || s.body || s.html || ''));
const norm = s => String(s).normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '');
const hasHangul = s => /[가-힯]/.test(s), hasHan = s => /[一-鿿]/.test(s);
function scriptOk(text, locale) {
  if (locale === 'ko') return hasHangul(text);
  if (locale === 'zh-Hans') return hasHan(text) && !hasHangul(text);
  return !hasHangul(text) && !hasHan(text);
}

// ---------- pure Node checks ----------
test('amc8-2023 solution manuscript supplies every problem in all locales with equal step counts', () => {
  assert.equal(DATA.items.length, 25);
  DATA.items.forEach((item, i) => {
    const counts = LOCALES.map(l => {
      assert.ok(item.versions[l], 'q' + (i + 1) + ' ' + l);
      const steps = stepsOf(i + 1, l);
      assert.ok(steps.length >= 1, 'q' + (i + 1) + ' ' + l + ' has steps');
      steps.forEach((s, k) => assert.ok(norm(s).length > 0, 'q' + (i + 1) + ' ' + l + ' step ' + (k + 1) + ' non-empty'));
      return steps.length;
    });
    assert.equal(new Set(counts).size, 1, 'q' + (i + 1) + ' step counts agree across locales');
  });
});
test('every ink/motion target script exists and is non-trivial', () => {
  for (const f of TARGETS) {
    const p = path.join(ROOT, 'prototypes', f);
    assert.ok(fs.existsSync(p), f + ' exists');
    assert.ok(fs.statSync(p).size > 200, f + ' is not a stub');
  }
});

// ---------- browser fixture ----------
let server, browser, base;
const external = [];
test.before(async () => {
  server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
    const file = path.resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end(); return; }
    res.setHeader('Content-Type', ({ '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.cjs': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.wasm': 'application/wasm' })[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE || undefined });
});
test.after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(r => server.close(r));
});

async function open(locale, viewport) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await context.route(u => /^https?:$/.test(u.protocol) && u.hostname !== '127.0.0.1', r => { external.push(r.request().url()); return r.abort(); });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + '/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=' + locale + '#amc8-2023-q1', { waitUntil: 'load' });
  const modal = page.locator('#paper-tutor');
  await modal.waitFor({ state: 'visible' });
  await page.locator('#paper-tutor .tutor-motion[data-stage] svg').waitFor();
  return { context, page, modal, errors };
}

const FIG = '#paper-tutor .tutor-motion[data-stage]';
async function snapshot(page) {
  return page.evaluate(sel => {
    const fig = document.querySelector(sel), svg = fig.querySelector('svg');
    const groups = {}, drawn = {};
    svg.querySelectorAll('[data-ink-step]').forEach(g => {
      const k = g.getAttribute('data-ink-step');
      groups[k] = (groups[k] || '') + g.outerHTML;
      drawn[k] = (drawn[k] || 0) + g.querySelectorAll('path,line,circle,ellipse,rect,polyline,polygon,text,use').length;
    });
    const base = Array.from(svg.children).filter(c => {
      const s = c.getAttribute('data-ink-step');
      return (s === null || s === '0') && !c.matches('[data-ink-pen],.ink-pen,[data-pen]');
    }).map(c => c.outerHTML).join('');
    return { stage: fig.getAttribute('data-stage'), html: svg.innerHTML, groups, drawn, base };
  }, FIG);
}
async function promptText(page) {
  return page.evaluate(sel => {
    const fig = document.querySelector(sel), svg = fig.querySelector('svg');
    const bits = Array.from(document.querySelectorAll('#paper-tutor [data-ink-prompt],#paper-tutor .tutor-motion-prompt,#paper-tutor .tutor-prompt'))
      .map(n => n.textContent);
    bits.push(fig.textContent, fig.getAttribute('aria-label') || '', svg.getAttribute('aria-label') || '', svg.querySelector('title') ? svg.querySelector('title').textContent : '', fig.getAttribute('data-prompt') || '');
    return bits.join(' ').replace(/\s+/g, ' ').trim();
  }, FIG);
}
// The visible prompt is .tutor-stage-prompt; it must equal the registered renderer.prompt[localeIndex] (math text normalized).
const LOCALE_INDEX = { ko: 0, en: 1, 'zh-Hans': 2 };
const normMath = s => String(s).normalize('NFKC').replace(/[−‒–—‐‑]/g, '-').replace(/[×⋅·]/g, '*').replace(/÷/g, '/')
  .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, '');
// Semantic text of a rendered node: each stacked .math-fraction becomes "num/den" (textContent alone would give "14" for 1/4).
// Returns the flattened text plus the ordered [numerator, denominator] pairs.
function semanticOf(root) {
  const clone = root.cloneNode(true), fractions = [];
  clone.querySelectorAll('.math-fraction').forEach(f => {
    const nu = f.querySelector('.math-fraction-numerator'), de = f.querySelector('.math-fraction-denominator');
    const pair = [nu ? nu.textContent : '', de ? de.textContent : ''];
    f.replaceWith(clone.ownerDocument.createTextNode(pair[0] + '/' + pair[1]));
  });
  // collect in document order from the original (clone fractions were already replaced)
  root.querySelectorAll('.math-fraction').forEach(f => {
    const nu = f.querySelector('.math-fraction-numerator'), de = f.querySelector('.math-fraction-denominator');
    fractions.push([nu ? nu.textContent : '', de ? de.textContent : '']);
  });
  return { text: clone.textContent, fractions };
}
const SEMANTIC_SRC = semanticOf.toString();
async function currentStepText(modal) {
  return (await modal.locator('.tutor-current-text').first().evaluate((el, src) => new Function('return (' + src + ')')()(el).text, SEMANTIC_SRC)).trim();
}
async function assertStagePrompt(page, n, locale) {
  await page.evaluate(src => { window.__semanticSrc = src; }, SEMANTIC_SRC);
  const got = await page.evaluate(a => {
    const sem = new Function('return (' + window.__semanticSrc + ')')();
    const els = Array.from(document.querySelectorAll('#paper-tutor .tutor-stage-prompt'));
    const reg = window.GFIELDProcess2023 && window.GFIELDProcess2023[a[0]];
    const expected = reg && Array.isArray(reg.prompt) ? reg.prompt[a[1]] : null;
    const parts = els.map(sem);
    let exp = null;
    if (typeof expected === 'string') {
      exp = { text: expected, fractions: null };
      const M = window.GFIELDMathText;
      if (M && typeof M.append === 'function') {
        try {
          const box = document.createElement('div');
          M.append(box, expected, { preserveLanguage: true });
          if (box.textContent.length) exp = Object.assign(sem(box), { rendered: true });
        } catch (e) { /* fall back to the raw registered string */ }
      }
    }
    return { count: els.length, text: parts.map(p => p.text).join(' '), fractions: [].concat(...parts.map(p => p.fractions)),
      visible: els.every(e => e.getClientRects().length > 0), expected, exp };
  }, [n, LOCALE_INDEX[locale]]);
  const tag = 'q' + n + ' ' + locale;
  assert.equal(got.count, 1, tag + ' exactly one .tutor-stage-prompt');
  assert.ok(got.visible, tag + ' .tutor-stage-prompt is visible');
  assert.equal(typeof got.expected, 'string', tag + ' registered renderer.prompt[' + LOCALE_INDEX[locale] + '] exists');
  assert.equal(normMath(got.text), normMath(got.exp.text), tag + ' on-screen prompt equals registered prompt: ' + got.text.slice(0, 80));
  if (got.exp.rendered) assert.deepEqual(got.fractions.map(f => f.map(normMath)), got.exp.fractions.map(f => f.map(normMath)), tag + ' ordered fraction numerators/denominators match registered prompt');
  assert.ok(scriptOk(got.text, locale), tag + ' stage prompt script matches locale: ' + got.text.slice(0, 80));
  return got.text.replace(/\s+/g, ' ').trim();
}
// Q7/Q12 keep the exact legacy base: every legacy top-level element of stage 0 is still on the board, and no note exists yet.
async function assertLegacyBasePreserved(page, n, locale) {
  const r = await page.evaluate(a => {
    const reg = window.GFIELDProcess2023[a[0]], old = reg && reg.legacy, svg = document.querySelector(a[1] + ' svg');
    if (!old || typeof old.base !== 'function') return { error: 'no legacy base renderer' };
    const html = svg.innerHTML, tmp = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    tmp.innerHTML = old.base(a[2]);
    const kids = Array.from(tmp.children).map(c => c.outerHTML);
    const tries = [{ total: kids.length, missing: kids.filter(k => !html.includes(k)).length }];
    return { tries };
  }, [n, FIG, LOCALE_INDEX[locale]]);
  assert.ok(!r.error, 'q' + n + ' ' + r.error);
  assert.ok(r.tries.some(t => t.total > 0 && t.missing === 0), 'q' + n + ' ' + locale + ' original legacy base preserved at entry: ' + JSON.stringify(r.tries));
}
const Q20_LAYERS = ['given-list', 'range-bound', 'median-mode-tests', 'new-list-check'];
const inkLayers = page => page.evaluate(sel => {
  const svg = document.querySelector(sel + ' svg');
  return { notes: Array.from(svg.querySelectorAll('[data-ink-note]')).map(g => g.getAttribute('data-ink-note')),
    named: Array.from(svg.querySelectorAll('[data-ink]')).map(g => g.getAttribute('data-ink')) };
}, FIG);
async function waitStage(page, n, k) {
  try { await page.waitForFunction(a => document.querySelector(a[0])?.getAttribute('data-stage') === a[1], [FIG, String(k)], { timeout: 15000 }); }
  catch (e) { throw new Error('q' + n + ': timed out waiting for data-stage=' + k + ' (' + e.message.split('\n')[0] + ')'); }
}
async function settled(page) {
  await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect.getComputedTiming().iterations === Infinity));
}
async function activeIndicators(modal) {
  return modal.evaluate(m => Array.from(m.querySelectorAll('#tutor-list [aria-current]:not([aria-current="false"]),#tutor-list [aria-selected="true"],#tutor-list [data-active="true"],#tutor-list .active,#tutor-list .is-active'))
    .map(n => n.getAttribute('data-number') || (n.closest('[data-number]') || n).getAttribute('data-number')).filter(Boolean));
}
async function pick(page, modal, n) {
  const item = modal.locator('#tutor-list [data-number="' + n + '"]').first();
  if (!await item.isVisible()) await modal.locator('[data-action="list"]').click();
  await item.click();
  await waitStage(page, n, 0);
}
async function noOverflow(page, modal) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'document overflows horizontally');
  assert.equal(await modal.evaluate(e => e.scrollWidth <= e.clientWidth + 1), true, 'tutor modal overflows horizontally');
  const box = await page.locator(FIG + ' svg').boundingBox();
  const vw = await page.evaluate(() => innerWidth);
  assert.ok(box && box.x >= -1 && box.x + box.width <= vw + 1, 'drawing stays inside viewport');
}
async function assertEntryClean(page, modal, n, locale) {
  const s = await snapshot(page);
  assert.equal(s.stage, '0', 'q' + n + ' entry stage');
  assert.deepEqual(Object.keys(s.groups).filter(k => k !== '0'), [], 'q' + n + ' ' + locale + ': no stray ink at entry');
  assert.ok(s.html.length > 0, 'q' + n + ' has given drawing');
  assert.equal(await modal.locator('.tutor-key,.tutor-complete').count(), 0, 'q' + n + ' no answer at entry');
  assert.equal(await modal.locator('.tutor-reply li').count(), 0, 'q' + n + ' no reply at entry');
  const prompt = await promptText(page);
  assert.ok(prompt.length > 8, 'q' + n + ' has a prompt');
  assert.ok(scriptOk(prompt, locale), 'q' + n + ' prompt matches locale ' + locale + ': ' + prompt.slice(0, 80));
  assert.ok((await assertStagePrompt(page, n, locale)).length > 8, 'q' + n + ' stage prompt is non-trivial');
  if (n === 7 || n === 12) {
    assert.deepEqual((await inkLayers(page)).notes, [], 'q' + n + ' no notes at entry');
    await assertLegacyBasePreserved(page, n, locale);
  }
  const ind = await activeIndicators(modal);
  if (ind.length) assert.ok(ind.every(v => v === String(n)), 'q' + n + ' rail indicator ' + ind);
  return s;
}

async function walkQuestion(page, modal, n, locale, first) {
  if (!first) await pick(page, modal, n);
  const entry = await assertEntryClean(page, modal, n, locale);
  const steps = stepsOf(n, locale), snaps = [entry];
  const next = modal.locator('[data-action="next"]');
  const cap = n === LEGACY ? 14 : steps.length;
  for (let k = 1; k <= cap; k++) {
    if (n === LEGACY && await next.isDisabled()) break;
    await next.click();
    await waitStage(page, n, k);
    await settled(page);
    if (n === 7 || n === 12) {
      assert.deepEqual((await inkLayers(page)).notes, Array.from({ length: k }, (_, i) => String(i + 1)), 'q' + n + ' ' + locale + ' exactly ' + k + ' cumulative data-ink-note layers at step ' + k);
    }
    if (n === LEGACY && k <= 3) {
      assert.deepEqual((await inkLayers(page)).named, Q20_LAYERS.slice(0, k + 1), 'q20 ' + locale + ' pre-existing named cumulative layers at step ' + k);
    }
    const text = await currentStepText(modal);
    const s = await snapshot(page), prev = snaps[k - 1];
    if (n === LEGACY) {
      assert.ok(text.length >= 3 && text.length <= 600 && scriptOk(text, locale), 'q20 ' + locale + ' short valid local text: ' + text);
    } else {
      assert.ok(norm(text).includes(norm(steps[k - 1])), 'q' + n + ' ' + locale + ' step ' + k + ' text mismatch: ' + text);
    }
    assert.notEqual(s.html, prev.html, 'q' + n + ' ' + locale + ' step ' + k + ' changes the drawing');
    if (!GROUPLESS.has(n)) {
      const keys = Object.keys(s.groups).filter(x => x !== '0').map(Number).sort((a, b) => a - b);
      assert.deepEqual(keys, Array.from({ length: k }, (_, i) => i + 1), 'q' + n + ' ' + locale + ' cumulative ink groups at step ' + k);
      assert.ok(s.drawn[k] > 0, 'q' + n + ' step ' + k + ' pen ink has drawn elements');
      assert.equal(s.base, entry.base, 'q' + n + ' ' + locale + ' fixed base at step ' + k);
      for (let j = 1; j < k; j++) assert.equal(s.groups[j], prev.groups[j], 'q' + n + ' earlier ink ' + j + ' preserved at step ' + k);
    }
    snaps.push(s);
  }
  const last = snaps.length - 1;
  if (n !== LEGACY) assert.equal(last, steps.length, 'q' + n + ' walked all steps');
  if (n === 7 || n === 12) assert.equal((await inkLayers(page)).notes.length, steps.length, 'q' + n + ' note count equals stage count');
  if (n === LEGACY) assert.deepEqual((await inkLayers(page)).named, Q20_LAYERS, 'q20 ends with all 3 named layers over the given list');
  // back: previous stage ink is restored exactly; forward again reproduces the final ink
  if (last >= 2 && !GROUPLESS.has(n)) {
    await modal.locator('[data-action="prev"]').click();
    await page.waitForFunction(a => document.querySelector(a[0])?.getAttribute('data-stage') === a[1], [FIG, String(last - 1)]);
    await settled(page);
    const back = await snapshot(page);
    assert.deepEqual(back.groups, snaps[last - 1].groups, 'q' + n + ' back restores ink');
    assert.equal(back.base, entry.base);
    await next.click();
    await page.waitForFunction(a => document.querySelector(a[0])?.getAttribute('data-stage') === a[1], [FIG, String(last)]);
    await settled(page);
    assert.deepEqual((await snapshot(page)).groups, snaps[last].groups, 'q' + n + ' forward again reproduces ink');
  }
  if (CAPTURE) {
    fs.mkdirSync(CAPTURE, { recursive: true });
    await page.locator(FIG + ' svg').screenshot({ path: path.join(CAPTURE, 'amc8-2023-q' + String(n).padStart(2, '0') + '-' + locale + '.png') });
  }
}

for (const locale of LOCALES) {
  test('all 25 AMC 8 2023 ink problems step correctly in ' + locale, { timeout: 240000 }, async () => {
    const { context, page, modal, errors } = await open(locale, { width: 1360, height: 900 });
    try {
      assert.equal(await modal.getAttribute('lang'), locale);
      for (let n = 1; n <= 25; n++) await walkQuestion(page, modal, n, locale, n === 1);
      // re-entry after completing a question starts clean again (reset semantics)
      await pick(page, modal, 5);
      await pick(page, modal, 1);
      await assertEntryClean(page, modal, 1, locale);
      const reset = modal.locator('[data-action="reset"]');
      if (await reset.count() && await reset.first().isVisible()) {
        await modal.locator('[data-action="next"]').click();
        await reset.first().click();
        await page.waitForFunction(sel => document.querySelector(sel)?.getAttribute('data-stage') === '0', FIG);
        await assertEntryClean(page, modal, 1, locale);
      }
      assert.deepEqual(errors, []);
      assert.deepEqual(external, [], 'no third-party requests');
    } finally { await context.close(); }
  });
}

test('phones: all 25 problems stay inside a 390px viewport at entry and at the last step', { timeout: 240000 }, async () => {
  const { context, page, modal, errors } = await open('ko', { width: 390, height: 844 });
  try {
    for (let n = 1; n <= 25; n++) {
      if (n > 1) await pick(page, modal, n);
      await assertEntryClean(page, modal, n, 'ko');
      await noOverflow(page, modal);
      const next = modal.locator('[data-action="next"]');
      const count = n === LEGACY ? 14 : stepsOf(n, 'ko').length;
      let done = 0;
      for (let k = 1; k <= count; k++) {
        if (n === LEGACY && await next.isDisabled()) break;
        await next.click();
        await page.waitForFunction(a => document.querySelector(a[0])?.getAttribute('data-stage') === a[1], [FIG, String(k)]);
        done = k;
      }
      assert.ok(done >= 1);
      await settled(page);
      await noOverflow(page, modal);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
  } finally { await context.close(); }
});
