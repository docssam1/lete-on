import assert from 'node:assert/strict';
import test from 'node:test';
import { selectStudy } from '../../supabase/functions/highselect-exams/study.mjs';

const exam = { id: 'round-a', version: 'v2', title: '1회', programId: 'DP' };
const second = { id: 'round-b', version: 'v1', title: '2회', programId: 'DP' };
const family = (number, overrides = {}) => ({
  examId: exam.id, version: exam.version, approved: true,
  original: { number }, twin: {}, transfer: {}, ...overrides,
});

test('direct study needs no attempt and lists only approved material for granted current editions', () => {
  const pack = { exams: [
    family(1), family(2, { approved: false }), family(3, { version: 'v1' }),
    family(4, { candidate: true }), family(5, { examId: second.id, version: second.version }),
  ] };
  const result = selectStudy(pack, [exam]);
  assert.deepEqual(result.catalog.map(row => row.id), [exam.id]);
  assert.deepEqual(result.exams.map(row => row.original.number), [1]);
  assert.equal(result.review, null);
  assert.deepEqual(selectStudy(undefined, [exam]).exams, []);
});

test('wrong review filters by the saved exam, edition and wrong state', () => {
  const pack = { exams: [
    family(1), family(2), family(3), family(4, { approved: false }),
    family(4, { examId: second.id, version: second.version }),
  ] };
  const items = [
    { number: 1, state: 'wrong' }, { number: 2, state: 'correct' },
    { number: 3, state: 'blank' }, { number: 4, state: 'wrong' },
  ];
  const result = selectStudy(pack, [exam, second], { exam, items });
  assert.deepEqual(result.exams.map(row => row.original.number), [1]);
  assert.deepEqual(result.review, { title: exam.title, count: 2, unavailable: [4] });
  const stale = selectStudy(pack, [exam], { exam: { ...exam, version: 'v1' }, items });
  assert.deepEqual(stale.exams, []);
  assert.deepEqual(stale.review.unavailable, [1, 4]);
});
