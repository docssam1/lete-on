// Run from boarding-school-math with a local server. Set ENGINE=webkit for WebKit.
const pw = require('playwright');
const base = process.env.BASE || 'http://127.0.0.1:8997/boarding-school-math/';
const engine = process.env.ENGINE || 'chromium';
const targets = [];
for (const year of [2023, 2025, 2019, 2026, 2024, 2022, 2021, 2020]) {
  for (const grade of [7, 9, 3, 5, 11]) {
    if (process.env.YEAR && !process.env.YEAR.split(',').includes(String(year))) continue;
    if (process.env.GRADE && grade !== Number(process.env.GRADE)) continue;
    targets.push({year, grade, form: grade + '-' + (grade + 1), count: grade === 3 ? 24 : 30});
  }
}
(async () => {
  const browser = await pw[engine].launch();
  const errors = [];
  const results = { engine, questions: 0, localised: 0, boards: 0, steps: 0 };
  try {
    async function check(index) {
      const context = await browser.newContext({
        viewport: index % 2 ? {width: 812, height: 375} : {width: 375, height: 812},
        isMobile: true, hasTouch: true
      });
      const page = await context.newPage();
      page.setDefaultTimeout(12000);
      page.on('pageerror', e => errors.push([page.url(), e.message]));
      page.on('response', r => {
        if (r.status() >= 400 && /kangaroo/.test(r.url())) errors.push([r.status(), r.url()]);
      });
      for (const target of targets.filter((_, i) => i % 2 === index)) {
        const {year, grade, form} = target;
        const query = new URLSearchParams({year, grade, form, locale: 'ko', number: 23});
        try {
          await page.goto(base + 'competition-paper-review.html?program=kangaroo&' + query);
          await page.locator('#exam-desk .source-file').waitFor();
          const {questions, localised} = await page.evaluate(async ({year, form, count}) => {
            const root = document.querySelector('#exam-desk').shadowRoot;
            const button = (key) => root.querySelector('[data-act="' + key + '"]');
            const pause = () => new Promise(r => setTimeout(r, 12));
            const translated = ([2023, 2025].includes(year) || form === '7-8');
            const check = async (n, lang) => {
              for (let k=0; k<400 && !root.querySelector('.source-file'); k++) await pause();
              const box = root.querySelector('.source-file');
              if (!box || root.querySelector('#problem a, #problem input[type="file"], .origin a'))
                throw Error('Missing inline question ' + n);
              const stem = box.querySelector('p')?.textContent;
              if (translated && !stem) throw Error('Missing text ' + n);
              if (!stem && !box.querySelector('img')) throw Error('No original ' + n);
              if (root.querySelectorAll('.option').length !== (year === 2019 && form === '7-8' && n === 6 ? 0 : 5)) throw Error('Choices ' + n);
              if (lang === 0 && box.querySelector('details')) {
                box.querySelector('details').open = true;
                for (let k=0; k<100 && !box.querySelector('details img'); k++) await pause();
                if (!box.querySelector('details img')) throw Error('Original missing ' + n);
              }
              for (const img of box.querySelectorAll('img')) {
                await img.decode().catch(() => { throw Error('Decode ' + img.src); });
                if (new URL(img.src).origin !== location.origin || !img.naturalWidth ||
                    !img.src.includes('/' + year + '-g' + form.replace('-', '') + '/' + n + (img.src.endsWith('/' + n + '.webp') ? '.' : '-')))
                  throw Error('Wrong region ' + img.src);
              }
              if (root.querySelector('#desk').scrollWidth > innerWidth + 1) throw Error('Overflow ' + n + ' ' + lang);
              if (year === 2023 && form === '11-12' && n === 1) {
                const frac = box.querySelector('p .frac');
                if (frac?.firstChild.textContent !== '7777²' || frac.lastChild.textContent !== '(5555 × 2222)')
                  throw Error('Incorrect compound fraction');
              }
              if (year === 2023 && form === '9-10' && n === 23) {
                if (![/기울기/, /gradient/, /斜率/][lang].test(stem) || !button('pick:23:A').querySelector('.frac'))
                  throw Error('Missing line gradient or fraction');
              }
              if (year === 2023 && form === '7-8' && n === 23) {
                if (![/7명/, /Seven people/, /7人/][lang].test(stem) || button('pick:23:C').textContent.trim() !== 'C3')
                  throw Error('Chess prompt or choices');
              }
            };
            await check(23, 0);
            button('pick:23:C').click();
            let total = 0;
            for (let lang = 0; lang < 3; lang++) {
              button('lang:' + lang).click();
              for (let n = 1; n <= count; n++) {
                const next = root.querySelector('.numbers [data-act="num:' + n + '"]');
                if (!next || next.disabled) throw Error('Missing question ' + n);
                next.click();
                await check(n, lang);
                if (n === 23 && button('pick:23:C').getAttribute('aria-pressed') !== 'true') throw Error('Lost answer');
                total++;
              }
            }
            return {questions: total, localised: translated ? total : 0};
          }, target);
          results.questions += questions;
          results.localised += localised;
          await page.goto(base + 'kangaroo-worked-paper.html?' + query);
          await page.locator('dialog[open][data-paper="ready"]').waitFor();
          const steps = await page.evaluate(async ({count,year,form}) => {
            const dialog = document.querySelector('dialog[open]');
            const el = name => dialog.querySelector('[data-board="' + name + '"]');
            const ready = async (n) => {
              for (let i=0; i<400 && dialog.dataset.paper === 'loading'; i++) await new Promise(r=>setTimeout(r,10));
              if (dialog.dataset.paper !== 'ready' || Number(dialog.dataset.question) !== n || !dialog.querySelector('canvas').width)
                throw Error('Board ' + n + ' step ' + dialog.dataset.step);
            };
            if (document.querySelector('input[type=file]')) throw Error('Upload control');
            if (el('questions').querySelectorAll('button').length !== count) throw Error('Paper count');
            let steps = 0;
            for (let n=1;n<=count;n++) {
              el('questions').querySelector('[data-question="' + n + '"]').click();
              await ready(n);
              if (([2023, 2025].includes(year) || form === '7-8') &&
                !dialog.querySelector('.kangaroo-prompt')?.innerText.trim()) throw Error('Missing board prompt ' + n);
              for (let i = 0; !el('next').hidden && i<16; i++) {
                el('next').click();
                await ready(n);
                if (!dialog.querySelector('canvas').clientWidth) throw Error('Missing board image ' + n);
                if (Number(dialog.dataset.step) !== i) throw Error('Stuck ' + n + ' step ' + i);
                for (const lang of dialog.querySelectorAll('[data-board-locale]')) {
                  lang.click();
                  if (!el('step-text').textContent.trim()) throw Error('Missing step ' + n);
                }
                steps++;
              }
              if (!el('next').hidden || el('practice-toggle').hidden) throw Error('Practice missing ' + n);
              el('practice-toggle').click();
              if (el('practice').hidden || !el('practice-question').textContent.trim()) throw Error('Practice ' + n);
              el('practice-toggle').click();
            }
            return steps;
          }, target);
          results.boards += target.count;
          results.steps += steps;
          console.log(year, form, questions, steps);
        } catch (e) {
          errors.push([year, form, e.message]);
          console.error('FAIL', year, form, e.message.slice(0, 130));
        }
      }
      await context.close();
    }
    await Promise.all([check(0), check(1)]);
    console.log(JSON.stringify({results, errors: errors.slice(0,10)}));
    if (errors.length || !results.steps) process.exitCode = 1;
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
