'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const dates = require('../promo/admission-dates.js');
const calendar = require('../promo/admission-calendar.js');
require('../data/academy-engagement.js');
require('../promo/admission-calendar-data.js');

test('test dates and freshness use Korean calendar days, including the month end and year boundary', () => {
  assert.equal(dates.today(new Date('2026-12-03T15:01:00Z')), '2026-12-04');
  assert.equal(dates.daysBetween('2026-12-04', '2027-01-23'), 50);
  assert.equal(dates.afterMonths('2026-12-31', 2), '2027-02-28');
  assert.equal(dates.afterMonths('2027-12-31', 2), '2028-02-29');
  assert.equal(dates.isNew('2026-11-27', '2026-12-04'), true);
  assert.equal(dates.isNew('2026-11-26', '2026-12-04'), false);
  assert.equal(dates.isNew('2026-12-05', '2026-12-04'), false);
  assert.equal(dates.isNew(null, '2026-12-04'), false);
  assert.equal(dates.validDate('2027-02-29'), false);
});

test('all academy courses are represented and a new official date supersedes the previous-year month', () => {
  const config = global.HIGHSELECT_ADMISSION_CALENDAR;
  const programs = global.HIGHSELECT_ACADEMY_ENGAGEMENT.programs;
  const march = dates.monthAt('2026-12-04', 3);
  const wmFirst = groups => groups.find(group => group.code === 'WM').rows.find(row => row.id === 'middle21-basic');
  const baseline = calendar.makeRows(programs, config, {});
  for (const group of baseline) {
    assert(group.courses.every(course => group.rows.some(row => row.id === course.id)));
    assert(group.rows.every(row => dates.officialUrl(row.url)));
  }
  const previous = calendar.monthCell(wmFirst(baseline), march);
  assert.equal(previous.state, 'reference');
  assert.equal(previous.year, 2026);
  assert.equal(previous.records[0].date, '2026-03-23');
  const source = {
    id: 'new', academy: 'WM', branch: '대치', category: 'test', title: '중2-1 기본반 입학테스트',
    publishedAt: '2027-02-28', eventDate: '2027-03-08', grades: ['초5'], url: 'https://blog.naver.com/wonmath563/1'
  };
  const foreign = {...source, id: 'foreign', branch: '분당', eventDate: '2027-03-09'};
  const live = calendar.monthCell(wmFirst(calendar.makeRows(programs, config, {items:[source, foreign]})), march);
  assert.equal(live.state, 'dated');
  assert.deepEqual(live.records.map(record => [record.date, record.grades]), [['2027-03-08', ['초5']]]);
  assert.equal(calendar.upcomingFromCalendar(baseline, '2026-12-04', {}, config)
    .some(item => item.eventDate === '2027-02-13'), false);
  assert.equal(calendar.upcomingFromCalendar(baseline, '2026-12-13', {}, config)
    .some(item => item.eventDate === '2027-02-13'), true);
});
