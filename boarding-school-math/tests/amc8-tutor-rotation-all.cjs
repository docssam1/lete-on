// Optional full run, outside the fast node:test suite. Serve boarding-school-math
// locally on port 8877, or set GFIELD_TUTOR_BASE_URL to the published directory.
//   node tests/amc8-tutor-rotation-all.cjs
//   GFIELD_NAV_QA_ENGINE=webkit node tests/amc8-tutor-rotation-all.cjs
// Single-slice filters for reproduction:
//   GFIELD_ROTATION_YEAR=2025 GFIELD_ROTATION_LOCALE=en GFIELD_ROTATION_PAIR=bars
// Each engine checks (200 first figures + 504 steps) × 3 languages × 4 pairs × 4 states.
// Run with both engines for the full matrix. No changes to a student's browser.
'use strict';

const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');
const env = process.env;
const engine = env.GFIELD_NAV_QA_ENGINE || 'chromium';
assert.ok(['chromium', 'webkit'].includes(engine), 'Choose chromium or webkit');
const base = (env.GFIELD_TUTOR_BASE_URL || 'http://127.0.0.1:8877').replace(/\/+$/, '') + '/';
const sizes = {
  phone: [[390, 844], [844, 390]],
  bars: [[390, 680], [844, 270]],
  small: [[320, 640], [568, 320]],
  fold: [[690, 720], [914, 468]]
};
const languages = {ko: 'ko-KR', en: 'en-US', 'zh-Hans': 'zh-SG'};
function select(values, key) {
  if (!env[key]) return values;
  const selected = values.filter(value => String(value) === env[key]);
  assert.equal(selected.length, 1, key + ' must be one of ' + values.join(', '));
  return selected;
}
const years = select([2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026], 'GFIELD_ROTATION_YEAR');
const locales = select(Object.keys(languages), 'GFIELD_ROTATION_LOCALE');
const pairs = select(Object.keys(sizes), 'GFIELD_ROTATION_PAIR');

// Executed in the reading dialog after orientation media queries and observers settle.
// Keep all measurements before the next tap so auto-scrolling cannot hide a defect.
async function measure({year, lang, li, number, step, line, count, highlighted, width, height}) {
  await document.fonts.ready;
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const errors = [];
  const d = document.querySelector('#paper-tutor[open]');
  if (!d) return ['dialog closed'];
  const get = selector => d.querySelector(selector);
  const vv = visualViewport;
  const boxes = [];
  const eps = 2; // fractional glyphs and client box rounding, in CSS pixels
  if (Math.abs(vv.width - width) > eps || Math.abs(vv.height - height) > eps) errors.push('viewport changed scale');
  if (document.documentElement.scrollWidth > innerWidth + eps || d.scrollWidth > d.clientWidth + eps) errors.push('horizontal overflow');

  function inspect(name, el, text = false, minHeight = 1, minWidth = 1) {
    if (!el || el.closest('[hidden]') || !el.getClientRects().length) return errors.push(name + ' missing');
    const box = el.getBoundingClientRect();
    if (box.height < minHeight || box.width < minWidth) errors.push(name + ' too small');
    for (const [label, b] of boxes) {
      if (Math.min(box.right, b.right) - Math.max(box.left, b.left) > eps &&
          Math.min(box.bottom, b.bottom) - Math.max(box.top, b.top) > eps)
        errors.push(name + ' overlaps ' + label);
    }
    boxes.push([name, box]);
    let x0 = vv.offsetLeft, y0 = vv.offsetTop, x1 = x0 + vv.width, y1 = y0 + vv.height;
    for (let node = el; node; node = node.parentElement) {
      const css = getComputedStyle(node);
      if (css.visibility === 'hidden' || +css.opacity === 0) return errors.push(name + ' invisible');
      if (css.display === 'contents') continue;
      if (node !== el || text) {
        const r = node.getBoundingClientRect();
        const x = r.left + node.clientLeft, y = r.top + node.clientTop;
        if (css.overflowX !== 'visible') { x0 = Math.max(x0, x); x1 = Math.min(x1, x + node.clientWidth); }
        if (css.overflowY !== 'visible') { y0 = Math.max(y0, y); y1 = Math.min(y1, y + node.clientHeight); }
      }
      // Portrait step controls use the dialog as their containing block.
      if (css.position === 'fixed' || (css.position === 'absolute' && node.offsetParent === d)) break;
    }
    let rects = [box];
    if (text) {
      const range = new Range();
      range.selectNodeContents(el);
      rects = [...range.getClientRects()].filter(r => r.width > 1 && r.height > 1);
      if (!rects.length || !el.textContent.trim()) return errors.push(name + ' empty');
    }
    for (const r of rects) {
      const cut = Math.max(x0 - r.left, y0 - r.top, r.right - x1, r.bottom - y1);
      if (cut > eps) return errors.push(name + ' clipped ' + Math.ceil(cut) + 'px');
      for (const x of [.1, .5, .9]) for (const y of text ? [.5] : [.1, .5, .9]) {
        const hit = document.elementFromPoint(r.left + r.width * x, r.top + r.height * y);
        if (!hit || (!el.contains(hit) && !hit.contains(el))) return errors.push(name + ' covered');
      }
    }
  }

  const selected = get('.tutor-numbers [aria-current="true"]');
  const motion = get('#tutor-stage .tutor-motion');
  const svg = motion?.querySelector('svg');
  const stem = get('#tutor-stage-prompt');
  const explanation = get('.tutor-current-text[aria-current=step]');
  const next = get('.tutor-steps [data-action=next]');
  const prev = get('.tutor-steps [data-action=prev]');
  if (Number(selected?.dataset.number) !== number || Number(motion?.dataset.stage) !== step) errors.push('question or step changed');
  if (get('[data-tutor-lang][aria-pressed=true]')?.dataset.tutorLang !== lang) errors.push('language changed');
  if (next?.disabled !== (step === count) || prev?.disabled !== (step === 0)) errors.push('incorrect step controls');
  if (!svg?.querySelector('path,line,rect,circle,ellipse,polygon,polyline,text')) errors.push('empty drawing');
  if (svg) {
    const b = svg.getBBox(), v = svg.viewBox.baseVal;
    if (Math.max(v.x - b.x, v.y - b.y, b.x + b.width - v.x - v.width, b.y + b.height - v.y - v.height) > .5) {
      errors.push('drawing outside SVG viewBox');
    }
  }
  inspect('prompt', stem, true);
  inspect('ink', svg, false, 95);
  if (step) inspect('explanation', explanation, true);
  inspect('previous', prev, false, 44);
  inspect('next', next, false, 44);
  if (width > height) {
    inspect('current number', selected, false, 44, 44);
    if (selected?.getBoundingClientRect().right > svg?.getBoundingClientRect().left + eps) errors.push('rail misplaced');
    const button = get('.tutor-prompt-toggle');
    if (button?.getAttribute('aria-pressed') !== String(highlighted) ||
        stem?.classList.contains('is-emphasized') !== highlighted) errors.push('highlight state');
  }

  // Compare semantic math, including the numerator and denominator separately.
  function content(node) {
    if (!node) return '';
    const clone = node.cloneNode(true);
    for (const f of clone.querySelectorAll('.math-fraction')) {
      f.replaceWith('[' + [...f.children].map(c => c.textContent).join('/') + ']');
    }
    return clone.textContent.trim();
  }
  function matches(node, source) {
    if (!source) return false;
    const reference = document.createElement('p');
    window.GFIELDMathText.append(reference, source, {preserveLanguage:true});
    return content(reference) === content(node);
  }
  const render = window['GFIELDProcess' + year]?.[number];
  if (!matches(stem, render?.prompt?.[li])) errors.push('wrong localized prompt');
  if (step && !matches(explanation, render?.explain?.(step, li) || line)) errors.push('wrong localized explanation');
  if (!step && svg?.querySelector('[data-ink-step],[data-ink-note],.ink-working')) errors.push('solution visible on entry');
  return errors;
}

async function checkPaper(browser, year, lang) {
  const {items} = require('../competition/paper-solutions/amc8-' + year + '.json');
  assert.equal(items.length, 25);
  const [width, height] = sizes[pairs[0]][0];
  const page = await browser.newPage({
    viewport: {width, height}, locale: languages[lang], isMobile: true, hasTouch: true,
    deviceScaleFactor: 2, reducedMotion: 'reduce'
  });
  const tag = [engine, year, lang].join(' ');
  let checked = 0, expected = 0, failures = 0;
  const fail = (...details) => { failures++; console.error(tag, ...details); };
  page.on('pageerror', e => fail(e.message));
  page.setDefaultTimeout(10000);
  try {
    const url = new URL('competition-paper-review.html', base);
    url.search = new URLSearchParams({grade:7, program:'amc8', year, locale:lang});
    url.hash = 'amc8-' + year + '-q1';
    await page.goto(url.href, {waitUntil:'domcontentloaded', timeout:40000});
    const d = page.locator('#paper-tutor[open]');
    await d.locator('.tutor-numbers [aria-current=true][data-number="1"]').waitFor({state:'attached'});
    // The first 2023 bundle creates the registry before the last eight files have loaded.
    await page.waitForFunction(y => window.GFIELDContestMotionLoader?.ready({program:'amc8',year:y,form:''}), year);
    await d.locator('.tutor-motion[data-stage="0"] svg').first().waitFor();
    const next = d.locator('.tutor-steps [data-action=next]');
    const mark = d.locator('.tutor-prompt-toggle');
    for (let number = 1; number <= items.length; number++) {
      const item = items[number - 1];
      assert.equal(item.number, number);
      const steps = item.versions[lang].steps;
      assert.ok(steps.length > 0);
      expected += (steps.length + 1) * pairs.length * 4;
      try {
        if (number > 1) {
          const pick = d.locator('.tutor-numbers [data-number="' + number + '"]');
          if (!await pick.isVisible()) await d.locator('[data-action=list]').tap();
          await pick.tap();
        }
        for (const [step, line] of [null, ...steps].entries()) {
          if (step) await next.tap();
          for (const pair of pairs) {
            const [portrait, landscape] = sizes[pair];
            async function check(phase, [w, h], highlighted = false) {
              if (page.viewportSize().width !== w || page.viewportSize().height !== h) {
                await page.setViewportSize({width:w, height:h});
                // WebKit may update dvh and the visual viewport on separate frames.
                // Sample the settled orientation before invoking any other control.
                await page.waitForTimeout(140);
              }
              const errors = await page.evaluate(measure, {
                year, lang, li:Object.keys(languages).indexOf(lang), number,
                step, line, count:steps.length, highlighted, width:w, height:h
              });
              checked++;
              if (errors.length) fail({number, step, pair, phase, errors});
            }
            await check('portrait', portrait);
            await check('landscape', landscape);
            await mark.tap();
            await check('highlight', landscape, true);
            await mark.tap();
            await check('return', portrait);
          }
        }
      } catch (error) {
        fail({number, error:error.message});
      }
    }
    if (checked !== expected) fail('incomplete coverage');
    console.log(tag, {checked, expected, failures});
    return failures;
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await (engine === 'webkit' ? webkit : chromium).launch(
    engine === 'chromium' && env.GFIELD_CHROME_EXECUTABLE ? {executablePath:env.GFIELD_CHROME_EXECUTABLE} : {}
  );
  try {
    for (const year of years) for (const lang of locales) {
      if (await checkPaper(browser, year, lang)) process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
