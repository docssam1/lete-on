// Run from boarding-school-math with a local http server serving the project.
// BASE=http://127.0.0.1:8987/boarding-school-math/ node tests/exam-desk-browser.cjs
const pw = require('playwright');
const base = process.env.BASE || 'http://127.0.0.1:8987/boarding-school-math/';
const engine = process.env.ENGINE || 'chromium';
const failures = [];
const sizes = [
  [375, 712],
  [812, 340],
];
(async () => {
  const browser = await pw[engine].launch();
  try {
    const ctx = await browser.newContext({
      viewport: { width: 375, height: 712 },
      hasTouch: true,
      isMobile: true,
    });
    await ctx.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    const page = await ctx.newPage();
    const start = 'competition-paper-review.html?grade=7&program=amc8&year=2024';
    await page.goto(base + start);
    const paths = await page.evaluate(() => {
      const lib = window.GFIELDAMCOriginalPaperLibrary;
      const papers = ['amc8', 'amc10', 'amc12', 'aime'].flatMap((program) =>
        lib
          .archiveFor(program)
          .years.flatMap((year) =>
            lib.formsFor(program, year).map((form) => ({ program, year, form, grade: 7 })),
          ),
      );
      for (let grade = 3; grade <= 12; grade++)
        for (const year of window.GFIELDKangarooPaperLibrary.years)
          papers.push({
            program: 'kangaroo',
            year,
            grade,
            form: window.GFIELDKangarooPaperLibrary.paperFor(grade, year).form,
          });
      return papers.map((row) => 'competition-paper-review.html?' + new URLSearchParams(row));
    });
    const kmo = require('../competition/kmo-papers.js').exams;
    const a = require('../competition/sasmo-k12-public-archive.json');
    paths.push(
      'amc8-grade7-mock-exam.html',
      'amc10-gfield-mock-exam.html',
      'amc12-gfield-mock-exam.html',
      ...kmo.flatMap((e) =>
        e.forms.map((f) => 'kmo.html?year=' + e.year + '&round=' + e.round + '&form=' + f.id),
      ),
      ...[...a.records, ...a.partnerPaperRecords, ...a.officialLmsRecords].map(
        (r) => 'sasmo.html?paper=' + r.id + '&grade=' + r.grade + '&year=' + r.year,
      ),
      ...[2019, 2020, 2023].map((year) => 'sasmo-real-paper.html?year=' + year),
    );
    await page.close();
    const queue = paths.filter((u) => new RegExp(process.env.MATCH || '.').test(u));
    let done = 0;
    console.log(engine, queue.length);
    async function worker() {
      const p = await ctx.newPage();
      p.setDefaultTimeout(12000);
      p.on('pageerror', (e) => {
        failures.push([p.url(), e.message]);
        console.log('error', p.url(), e.message);
      });
      while (queue.length) {
        const path = queue.shift();
        try {
          await p.goto(base + path, { waitUntil: 'domcontentloaded' });
          await p.waitForFunction(() => document.querySelector('#exam-desk')?.dataset.view === 'home');
          for (let [width, height] of sizes) {
            await p.setViewportSize({ width, height });
            await p.evaluate((path) => {
              const host = document.querySelector('#exam-desk'),
                root = host.shadowRoot;
              const el = (sel) => root.querySelector(sel);
              const click = (a) => {
                const b = el('[data-act="' + a + '"]:not(:disabled)');
                if (!b || b.disabled) throw Error('inactive ' + a);
                b.click();
              };
              const check = () => {
                if (
                  root.querySelector('.wrap').scrollWidth > innerWidth + 2 ||
                  document.documentElement.scrollWidth > innerWidth + 2
                )
                  throw Error(
                    'overflow ' +
                      [
                        innerWidth,
                        document.documentElement.scrollWidth,
                        root.querySelector('.wrap').scrollWidth,
                        host.dataset.view,
                        host.lang,
                      ],
                  );
                if (/undefined|NaN|\[object/.test(root.querySelector('#desk').innerText))
                  throw Error('missing label');
              };
              for (const i of [0, 1, 2]) {
                click('lang:' + i);
                check();
                if (
                  !el('h2').innerText.trim() ||
                  el('h1').textContent !==
                    (path.includes('-mock-exam')
                      ? ['지필드 모의고사', 'GFIELD mocks', 'GFIELD 模拟试卷']
                      : ['기출문제', 'Past papers', '历届试题'])[i]
                )
                  throw Error('heading ' + host.lang);
                click('rounds');
                if (!el('.rounds .here')) throw Error('round not selectable');
                click('close');
              }
              if (
                path.includes('program=kangaroo') &&
                /키프로스|Cyprus|塞浦路斯/.test(el('#desk').innerText)
              )
                throw Error('publisher label');
              if (path.includes('-mock-exam') && innerWidth < 600) {
                click('solve');
                for (let i = 0; i < 3; i++) {
                  click('lang:' + i);
                  for (let n = 1; n <= 25; n++) {
                    click('num:' + n);
                    check();
                    if (i && /[가-힣]/.test(el('.problem').innerText + el('.options').innerText))
                      throw Error('untranslated mock ' + n);
                  }
                }
                click('pick:25:A');
                click('home');
                click('grade');
                click('submit');
                click('finish');
                check();
                if (!el('.stats') || el('.stats .blank b').textContent !== '24')
                  throw Error('mock tally');
                click('review:1');
                click('review:2');
                click('close');
                click('home');
              }
              if (path.startsWith('sasmo.html') && innerWidth < 600) {
                if (el('[data-act="grade"]')) {
                  click('grade');
                  if (el('.grade')) {
                    click('mark:1');
                    click('submit');
                    click('finish');
                    check();
                    const pts = el('.points');
                    if (!pts) throw Error('missing score');
                    if (
                      pts.querySelector('small') &&
                      Number(pts.firstChild.textContent) !==
                        Number(pts.querySelector('small').textContent.split('/')[1]) - 3
                    )
                      throw Error('SASMO deduction');
                    click('home');
                  } else {
                    if (el('#popup').querySelectorAll('.print-actions a').length !== 4)
                      throw Error('SASMO rules');
                    click('close');
                  }
                }
              }
              if (path.startsWith('competition-')) {
                const selected = window.GFIELDReviewDesk.selection();
                for (const [k, v] of new URLSearchParams(path.split('?')[1]))
                  if (String(selected[k]) !== v)
                    throw Error('mismatched ' + k + ' ' + selected[k] + ' vs ' + v);
                if (innerWidth < 600) {
                  click('solve');
                  check();
                  click('home');
                  click('grade');
                  click('manual');
                  click('mark:1');
                  click('brush:blank');
                  click('mark:2');
                  click('submit');
                  click('finish');
                  const r = el('.results');
                  if (
                    !r ||
                    Number(el('.stats .wrong b').textContent) !== 1 ||
                    Number(el('.stats .blank b').textContent) !== 1
                  )
                    throw Error('tally');
                  const s = selected.spec.scoring;
                  if (
                    s &&
                    Number(el('.points').firstChild.textContent) !==
                      s.max - 2 * s.correct + s.wrong + s.blank
                  )
                    throw Error('score ' + el('.points').textContent + ' vs ' + JSON.stringify(s));
                  for (let i = 0; i < 3; i++) {
                    click('lang:' + i);
                    check();
                  }
                  click('home');
                } else {
                  click('report');
                  check();
                  click('grade');
                  click('input');
                  const { program, year, form, answers, spec } = selected;
                  const isK = program === 'kangaroo';
                  let total = 0;
                  for (let n = 1; n <= spec.itemCount; n++) {
                    if (Object.hasOwn(spec.scoreAdjustment?.pointsByQuestion || {}, n)) continue;
                    const key = isK
                      ? answers[n - 1]
                      : window.GFIELDAMCOriginalAnswerKeyReference.answerFor(
                          program,
                          year,
                          form,
                          n,
                        ).acceptedAnswers.at(-1);
                    if (program === 'aime') {
                      const field = el('[data-answer="' + n + '"]');
                      field.value = key.padStart(3, '0');
                      field.dispatchEvent(new Event('input', { bubbles: true }));
                    } else click('pick:' + n + ':' + key);
                    total++;
                  }
                  click('submit');
                  click('finish');
                  check();
                  if (Number(el('.stats .correct b')?.textContent) !== total)
                    throw Error('answer key mismatch');
                  const max =
                    spec.scoring?.max ||
                    (isK ? 4 * spec.itemCount - (spec.scoreAdjustment ? 3 : 0) : null);
                  if (max && Number(el('.points').firstChild.textContent) !== max)
                    throw Error('max ' + max);
                  if (spec.rawOnly && el('.points small')) throw Error('invented total');
                  click('home');
                }
              }
            }, path);
          }
        } catch (e) {
          const message = e.message.slice(0, 230);
          console.log(path, message);
          failures.push([path, message]);
        }
        if (++done % 25 === 0) console.log('checked', done);
      }
    }
    await Promise.all(Array.from({ length: Number(process.env.WORKERS || 4) }, worker));
    console.log({ done, failures: failures.length });
    if (failures.length) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
