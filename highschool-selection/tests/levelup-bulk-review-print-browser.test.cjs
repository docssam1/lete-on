'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { startServer } = require('./fixtures/student-workspace.cjs');

test('wrong review lets students collect wrong questions with selected similar problems for printing', async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const family = {
    id: 'wrong-1', examId: 'sample-round', version: 'v1', title: '생수 확인용 1회', approved: true,
    original: { number: 1, unit: '제곱근의 계산', prompt: '√(n+9)−√n>1을 만족하는 자연수 n의 개수를 구하시오.', answer: '15', hints: [],
      board: { frames: [{ write: ['√(n+9)>√n+1'], note: '양변이 양수이므로 제곱해도 부등호 방향은 바뀌지 않는다.' },
        { write: ['n+9>n+2√n+1', 'n<16', '답 15'], note: '1≤n≤50에서 가능한 자연수는 1부터 15까지다.' }] } },
    twin: { prompt: '√(x+4)−√x>1을 만족하는 자연수 x의 개수를 구하시오.', answer: '2', hints: [],
      board: { frames: [{ write: ['√(x+4)>√x+1', 'x<3'], note: '양변을 제곱해 비교한다.' }] } },
    transfer: { prompt: '√(a+8)−√a>2를 만족하는 자연수 a의 범위를 구하시오.', answer: '1≤a≤2', hints: [],
      board: { frames: [{ write: ['√(a+8)>√a+2', 'a<2'], note: '두 양수의 크기를 제곱해 비교한다.' }] } },
  };
  const metadata = { id: family.id, examId: family.examId, version: family.version, title: family.title,
    scope: '제곱근의 계산', original: { number: 1, unit: '제곱근의 계산' } };
  const pack = { catalog: [{ id: 'sample-round', title: family.title, scope: '제곱근의 계산' }], exams: [metadata],
    review: { title: family.title, count: 1, unavailable: [] } };
  try {
    await page.route('**/private-pack?*', route => {
      const url = new URL(route.request().url());
      const payload = url.searchParams.has('exam') ? { family } : pack;
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(payload) });
    });
    await page.addInitScript(() => { window.print = () => { window.printCount = (window.printCount || 0) + 1; }; });
    await page.goto(server.base + 'levelup-review/#attempt=sample-attempt');
    await page.locator('.lesson-board').waitFor();
    assert.equal(await page.locator('.print-fold').getAttribute('open'), null);
    await page.locator('.print-fold > summary').click();
    await page.locator('.print-picks > summary').click();
    const panel = page.getByRole('region', { name: '인쇄할 문제 종류' });
    await panel.waitFor();
    assert.equal(await panel.locator('[data-print-kind="original"]').isChecked(), true);
    assert.equal(await panel.locator('[data-print-kind="twin"]').isChecked(), true);
    assert.equal(await panel.locator('[data-print-kind="transfer"]').isChecked(), false);
    assert.match(await panel.innerText(), /2\s*문항 선택/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);

    await panel.getByRole('button', { name: '선택 해제' }).click();
    assert.equal(await panel.locator('[data-print-kind]:checked').count(), 0);
    assert.equal(await panel.getByRole('button', { name: '문제지만 인쇄' }).isDisabled(), true);
    await panel.getByRole('button', { name: '전체 선택' }).click();
    assert.equal(await panel.locator('[data-print-kind]:checked').count(), 3);

    await page.getByRole('button', { name: '문제지만 인쇄' }).click();
    await page.waitForFunction(() => window.printCount === 1);
    assert.match(await panel.locator('[data-print-status]').innerText(), /인쇄할 문항을 준비했습니다/);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('#study-print .print-question').count(), 3);
    assert.equal(await page.locator('#study-print .printed-answer').count(), 0);
    assert.match(await page.locator('#study-print').innerText(), /오답 원문|조건을 바꾼 문제/);
    assert.equal(await page.evaluate(() => window.printCount), 1);

    await page.emulateMedia({ media: 'screen' });
    await page.getByRole('button', { name: '정답·풀이까지 인쇄' }).click();
    await page.waitForFunction(() => window.printCount === 2);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('#study-print .print-question').count(), 3);
    assert.equal(await page.locator('#study-print .printed-answer').count(), 3);
    assert.match(await page.locator('#study-print').innerText(), /양변이 양수이므로 제곱/);
    assert.equal(await page.evaluate(() => window.printCount), 2);
  } finally {
    await page.close();
    await browser.close();
    await server.close();
  }
});
