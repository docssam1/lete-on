'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { startServer } = require('./fixtures/student-workspace.cjs');

test('Unicode radicals render with complete vincula and board writing uses the local handwritten font', async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const family = {
    id: 'radical-fixture-1', examId: 'radical-fixture', version: 'fixture-v1',
    title: '수식 렌더링 확인 · 1회', approved: true,
    original: {
      number: 1, unit: '제곱근의 계산',
      prompt: '√(n+9)−√n=9/(√(n+9)+√n)', answer: '조건에 따라 계산',
      hints: [], figure: null,
      board: { frames: [{ write: ['√(n+9)−√n=9/(√(n+9)+√n)'], note: '유리화한 식을 확인한다.' }] },
    },
    twin: { prompt: '√(x+4)−√x를 정리하시오.', answer: '조건에 따라 계산', hints: [], board: { frames: [] } },
    transfer: { prompt: '√(a+1)−√a를 정리하시오.', answer: '조건에 따라 계산', hints: [], board: { frames: [] } },
  };
  const secondFamily = {
    ...family, id: 'radical-fixture-2', original: { ...family.original, number: 2, prompt: '√(x+4)−√x를 정리하시오.' },
  };
  const pack = {
    catalog: [{ id: family.examId, title: family.title, scope: '수식 표시 검수' }],
    exams: [family, secondFamily],
  };
  try {
    await page.route('**/private-pack?*', route => {
      const url = new URL(route.request().url());
      const selected = url.searchParams.has('number')
        ? [family, secondFamily].find(item => item.original.number === Number(url.searchParams.get('number')))
        : undefined;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(selected ? { family: selected } : pack),
      });
    });
    await page.goto(server.base + 'levelup-review/#exam=radical-fixture');
    await page.locator('.question-rail-grid [aria-current]').waitFor();
    assert.equal(await page.locator('.question-rail-grid [aria-current]').innerText(), '1');
    const problemRoots = page.locator('.problem-content msqrt');
    await problemRoots.first().waitFor();
    assert.deepEqual(await problemRoots.evaluateAll(nodes => nodes.map(node => node.textContent)), ['n+9', 'n', 'n+9', 'n']);
    assert.doesNotMatch(await page.locator('.problem-content').innerText(), /√/);
    assert.equal(await page.locator('.problem-content mfrac msqrt').count(), 2);

    await page.getByRole('heading', { name: '손글씨 풀이', exact: true }).waitFor();
    assert.deepEqual(await page.locator('.ink-line msqrt').evaluateAll(nodes => nodes.map(node => node.textContent)), ['n+9', 'n', 'n+9', 'n']);
    assert.match(await page.locator('.ink-line').evaluate(node => getComputedStyle(node).fontFamily), /Gfield Gaegu/);
    assert.equal(await page.getByRole('button', { name: '문항 2번', exact: true }).count(), 1);
    await page.getByRole('button', { name: '문항 2번', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('.q-number')?.textContent.trim() === '2번');
    assert.deepEqual(await page.locator('.problem-content msqrt').evaluateAll(nodes => nodes.map(node => node.textContent)), ['x+4', 'x']);

  } finally {
    await page.close();
    await browser.close();
    await server.close();
  }
});
