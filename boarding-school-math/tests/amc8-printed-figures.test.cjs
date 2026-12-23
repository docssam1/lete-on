// Offline regression of the original drawing layer, independent of a viewer.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

for (const year of [2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026]) {
  test('AMC 8 ' + year + ' — print layer precedes the pen in every language', () => {
    const context = vm.createContext({window:{}, console});
    const modules = ['motion-ink', 'motion-handwriting', 'ink-2023-core'];
    if (year === 2023) {
      modules.push('motion-2023-first', 'motion-2023-geometry', 'motion-2023-middle', 'motion-2023-last');
      for (let i = 1; i <= 8; i++) modules.push('ink-2023-set' + i);
    } else {
      modules.push('ink-annual', 'ink-amc8-' + year);
    }
    for (const name of modules) {
      const filename = path.join(__dirname, '..', 'prototypes', name + '.js');
      vm.runInContext(fs.readFileSync(filename, 'utf8'), context, {filename});
    }
    const drawings = context.window['GFIELDProcess' + year];
    for (let n = 1; n <= 25; n++) {
      const render = drawings[n];
      for (const lang of [0, 1, 2]) {
        const what = 'Q' + n + ' / locale ' + lang;
        const base = render.base(lang);
        assert.match(base, /<(?:path|line|text|rect|polygon|circle)\b/, what);
        assert.doesNotMatch(base, /NaN|undefined|data-ink-step=|ink-working|handwritten/, what);
        for (const [, width] of base.matchAll(/stroke-width="([^"]+)"/g)) {
          assert.ok(Number(width) >= 0 && Number(width) <= 2, what + ' stroke ' + width);
        }
        assert.ok(render(1, 1, lang).includes(base), what + ' first step keeps the complete printed layer');
      }
    }
  });
}

// ---- Targeted regressions from the 2026-12-23 first-figure review against the original paper ----
function loadAnnual(year) {
  const context = vm.createContext({window:{}, console});
  for (const name of ['motion-ink', 'motion-handwriting', 'ink-2023-core', 'ink-annual', 'ink-amc8-' + year]) {
    const filename = path.join(__dirname, '..', 'prototypes', name + '.js');
    vm.runInContext(fs.readFileSync(filename, 'utf8'), context, {filename});
  }
  return context.window['GFIELDProcess' + year];
}

test('AMC 8 2025 Q8 — net is a row of four squares, one above its right end and one below the second', () => {
  const drawings = loadAnnual(2025);
  for (const lang of [0, 1, 2]) {
    const squares = [...drawings[8].base(lang).matchAll(/ d="M(\d+) (\d+)h36v36h-36Z"/g)].map(m => m[1] + ',' + m[2]);
    assert.deepEqual(squares.sort(), ['112,70', '148,34', '148,70', '40,70', '76,106', '76,70'].sort(), 'locale ' + lang);
  }
});

test('AMC 8 2026 Q22 — the 25 numbered circles keep a printed size of at least 11px', () => {
  const base = loadAnnual(2026)[22].base(0);
  const sizes = [...base.matchAll(/<text [^>]*font-size="([\d.]+)"[^>]*>(\d+)<\/text>/g)].map(m => Number(m[1]));
  assert.equal(sizes.length, 25);
  for (const size of sizes) assert.ok(size >= 11, 'font-size ' + size);
});

test('AMC 8 2025 Q17 — all six arrow labels are stacked (vertical) fractions, none written as a/b', () => {
  const drawings = loadAnnual(2025);
  for (const lang of [0, 1, 2]) {
    const base = drawings[17].base(lang);
    assert.equal([...base.matchAll(/<line [^>]*stroke-width="\.9"/g)].length, 6, 'fraction bars, locale ' + lang);
    assert.doesNotMatch(base, />\s*\d+\s*\/\s*\d+\s*</, 'no slash fraction text, locale ' + lang);
  }
});
