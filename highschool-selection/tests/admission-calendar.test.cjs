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

test('reviewed winter cohorts keep regular exams, starts and rolling placement distinct', () => {
  const config = global.HIGHSELECT_ADMISSION_CALENDAR;
  const groups = calendar.makeRows(global.HIGHSELECT_ACADEMY_ENGAGEMENT.programs, config, {});
  const find = (academy, id) => groups.find(group => group.code === academy).rows.find(row => row.id === id);
  const november = dates.monthAt('2026-12-04', -1);
  const december = dates.monthAt('2026-12-04', 0);
  const january = dates.monthAt('2026-12-04', 1);
  const dolpa = find('DP', 'common1-basic');
  assert.deepEqual(calendar.monthCell(dolpa, november).records.map(event => event.date), ['2026-11-28','2026-11-29']);
  assert.equal(calendar.monthCell(dolpa, december).from, '2026-12-05');
  assert.equal(dolpa.starts[0].date, '2026-12-10');

  const wonNew = find('WM', 'middle21-basic');
  const [wonDecember] = calendar.monthCell(wonNew, december).records;
  assert.equal(wonDecember.date, '2026-12-23');
  assert.deepEqual(wonDecember.grades, ['초3','초4','초5']);
  assert.equal(wonNew.starts.find(record => record.date.startsWith(january.key)).date, '2027-01-04');
  assert(calendar.monthCell(find('WM','common1-basic'), november).records.every(event => event.grades.includes('초6')));
  assert.equal(calendar.monthCell(find('WM','common2-basic'), january).state, 'reference');

  const eden = find('ED','middle1');
  assert.deepEqual(calendar.monthCell(eden, december).records.map(event => [event.date, event.grades]),
    [['2026-12-13', ['초4']]]);
  const urgent = calendar.upcomingFromCalendar(groups, '2026-12-04', {}, config);
  assert(urgent.some(item => item.academy === 'ED' && item.eventDate === '2026-12-13'));
  assert(!urgent.some(item => item.eventDate === '2026-12-10' || item.eventDate === '2027-01-04'));
});

test('DK and the Deep Thinking elementary guide are discoverable without becoming mock courses', () => {
  const config = global.HIGHSELECT_ADMISSION_CALENDAR;
  const programs = global.HIGHSELECT_PROMO_PROGRAMS;
  const groups = calendar.makeRows(programs, config, {});
  assert.equal(groups.length, 7);
  assert(!global.HIGHSELECT_ACADEMY_ENGAGEMENT.programs.some(program => program.code === 'DK'));
  assert(!global.HIGHSELECT_ACADEMY_ENGAGEMENT.programs.find(program => program.code === 'DG')
    .courses.some(course => course.id === 'elementary'));
  const dk = groups.find(group => group.code === 'DK').rows[0];
  assert.deepEqual(dk.events.map(event => [event.date, event.grades]), [['2026-08-23',['초6']], ['2026-11-29',['초6']]]);
  assert.equal(calendar.monthCell(dk, dates.monthAt('2026-12-04', 8)).state, 'reference');
  assert.deepEqual(dk.starts, []);
  assert.equal(dk.course, '');
  const elementary = groups.find(group => group.code === 'DG').rows.find(row => row.id === 'elementary');
  assert.equal(elementary.course, 'elementary');
  assert.equal(calendar.monthCell(elementary, dates.monthAt('2026-12-04', 2)).state, 'regular');
  assert.equal(calendar.monthCell(elementary, dates.monthAt('2026-12-04', -1)).state, 'dated');
});

test('Deep Thinking December booking labels are matched to current applicant grades only for its verified cycle', () => {
  const config = global.HIGHSELECT_ADMISSION_CALENDAR;
  const notice = {sourceId:'dg-daechi-tests',eventDate:'2026-12-12',title:'중2·중3 입학테스트',grades:['중2','중3']};
  const updated = calendar.applicantNotice(notice, config);
  assert.deepEqual(updated.grades, ['중1','중2']);
  assert.equal(updated.title, '예비 중2·예비 중3 입학테스트');
  const other = {...notice,eventDate:'2027-04-12'};
  assert.equal(calendar.applicantNotice(other, config), other);
});
