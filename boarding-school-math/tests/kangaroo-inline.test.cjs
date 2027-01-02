const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const bank = require('../competition/kangaroo-paper-practice.js');
const library = require('../competition/kangaroo-paper-library.js');

test('every printed question, option set and board step resolves within its own paper', async () => {
  global.window = { GFIELDKangarooPaperPractice: bank, GFIELDKangarooPaperLibrary: library };
  const { boardImage, edition, question, papers2025 } = await import('../competition/kangaroo-paper-source.js');
  const root = path.resolve(__dirname, '../assets/kangaroo');
  const used = new Set();
  let total = 0, translated = 0, steps = 0;
  for (const year of library.years) {
    for (const form of Object.keys(papers2025)) {
      const tag = year + '-g' + form.replace('-', '');
      const count = form === '3-4' ? 24 : 30;
      const rows = await edition(year, form);
      const localised = ([2023, 2025].includes(year) || form === '7-8');
      assert.equal(rows.length, localised ? count : 0, tag);
      const lessons = year === 2025 ? await papers2025[form].lessons() : null;
      const original = bank.editionFor(year, form);
      for (let n = 1; n <= count; n++) {
        const lesson = lessons ? lessons[n] : original.items[n - 1].source;
        const check = url => {
          const file = require('node:url').fileURLToPath(url);
          assert.equal(path.dirname(file), path.join(root, tag));
          assert.match(path.basename(file), new RegExp('^' + n + '(-[a-z0-9]+)?\\.webp$'));
          if (used.has(file)) return;
          const data = fs.readFileSync(file);
          assert.equal(data.subarray(8, 12).toString(), 'WEBP');
          assert.equal(data.readUInt32LE(4) + 8, data.length);
          used.add(file);
        };
        for (const lang of ['ko', 'en', 'zh-Hans']) {
          const q = question(year, form, n, rows[n - 1], lang);
          assert.ok(q.pictures.length || (q.text && q.choices));
          q.original.forEach(check);
          q.pictures.forEach(check);
          if (year === 2019 && form === '9-10' && n === 30) assert.equal(q.original.length, 2);
          if (year === 2026 && form === '9-10' && n === 4) assert.doesNotMatch(q.note, /[DE]/);
          if (localised) {
            assert.ok(q.text.trim());
            assert.ok(q.choices?.length === 5 || q.pictures.length);
            if (q.choices) assert.ok(q.choices.every(s => typeof s === 'string' && s.trim()));
            if (form === '7-8') {
              if (year === 2019 && n === 6) assert.match(q.note, /117/);
              if (year === 2019 && n === 26 && lang === 'en') assert.match(q.text, /no two circles/);
              if (year === 2020 && n === 5) assert.equal(q.choices[1], '3/8');
              if (year === 2020 && n === 11) assert.deepEqual(q.choices, ['1 km','3 km','4 km','5 km','9 km']);
              if (year === 2022 && n === 9) assert.equal(q.choices[4], '150');
              if (year === 2020 && n === 30) assert.match(q.text, /4132.*9826.*5079.*2741.*7642/s);
              if (year === 2021 && n === 7) assert.deepEqual(q.choices, ['13737','13837','14747','23737','137137']);
              if (year === 2024 && n === 7) assert.deepEqual(q.choices, ['Al','Bok','Cam','Don','Eva']);
              if (year === 2026 && n === 27) assert.match(q.text, /[①1].*[②2].*[③3].*[④4]/s);
            }
            if (year === 2023 && form === '3-4' && n === 21) {
              assert.deepEqual(q.choices, ['3','4','5','6','0']);
              assert.equal(lesson.answer, 'B');
            }
            if (year === 2023 && form === '5-6' && n === 23) {
              assert.deepEqual(q.choices, ['SRRR','RSRR','SRSR','RRRS','SRRS']);
              assert.equal(lesson.answer, 'B');
            }
            if (year === 2023 && form === '11-12' && n === 6) {
              assert.match(q.text, /x [+] 2y = 2¹⁰/u);
              assert.equal(q.choices[0], '2⁹ − 1');
              assert.equal(lesson.answer, 'A');
            }
            if (year === 2023 && form === '9-10' && n === 23) {
              assert.deepEqual(q.choices, ['1/5', '1/3', '1/2', '2/5', '2/3']);
              assert.equal(lesson.answer, 'A');
              assert.match(q.text, /75, 30/);
            }
            if (year === 2023 && form === '7-8' && n === 23) {
              assert.deepEqual(q.choices, ['1','2','3','4','5']);
              assert.equal(lesson.answer, 'C');
            }
          }
        }
        for (let step = -1; step < lesson.steps.length; step++) {
          const img = boardImage(year, form, n, step, lesson);
          check(img.src);
          const [x,y,w,h] = img.region;
          const [a,b,c,d] = lesson.steps[step]?.crop || lesson.crop;
          assert.ok(x <= a && y <= b && x+w >= a+c && y+h >= b+d, tag + ' Q' + n);
        }
        total++;
        if (localised) translated++;
        steps += lesson.steps.length;
      }
    }
  }
  assert.deepEqual({total, translated, steps}, {total: 1152, translated: 468, steps: 2410});
  assert.equal(used.size, fs.readdirSync(root, {recursive: true, withFileTypes: true})
    .filter(f => f.isFile() && f.name.endsWith('.webp') && !f.name.startsWith('.')).length);
});
