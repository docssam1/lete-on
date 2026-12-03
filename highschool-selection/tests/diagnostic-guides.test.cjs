'use strict';
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const sandbox = vm.createContext({});
for (const file of [
  'promo/course-navigation.js', 'data/public-exam-profiles.js',
  'data/course-admissions.js', 'data/diagnostic-guides.js'
]) {
  vm.runInContext(readFileSync(path.join(__dirname, '..', file), 'utf8'), sandbox, { filename: file });
}
const { build } = sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
const exam = { id: 'wm-middle21-basic-mixed-r01', programId: 'WM', questionCount: 50, sectionMinutes: { ALG: 70, GEO: 70 }, breakMinutes: 20 };
const areas = (algebra, geometry) => [{label:'대수',total:algebra},{label:'기하',total:geometry}];

test('the original 40-question form and current 50-question form retain separate public references', () => {
  const current = build(exam, areas(25,25));
  const archive = build({...exam,questionCount:40,sectionMinutes:{ALG:50,GEO:50},breakMinutes:0},areas(20,20));
  assert.deepEqual(Array.from(current.reference.sections, d=>d.minimum),[17,15]);
  assert.equal(current.reference.minimum,35);
  assert.equal(current.reference.round,'2026-10');
  assert.deepEqual(Array.from(archive.reference.sections,d=>d.minimum),[13,12]);
  assert.equal(archive.reference.minimum,28);
  assert.equal(archive.reference.round,'2026-07');
  assert.match(current.books[0].title,/RPM/);
});

test('a changed duration, an unmatched section split or a different branch course cannot inherit the cutoff', () => {
  assert.equal(build({...exam,sectionMinutes:{ALG:90,GEO:90}},areas(25,25)).reference,null);
  assert.equal(build(exam,areas(24,26)).reference,null);
  assert.equal(build({...exam,id:'unknown-course'},areas(25,25)).reference,null);
  assert.equal(build({...exam,programId:'ED'},areas(25,25)).reference,null);
});

test('Eden attaches its 21/30 threshold only to the December common-math basic format; rank selection has no cutoff marker', () => {
  const eden = {id:'ed-common1-basic-r01',programId:'ED',questionCount:30,durationMinutes:100};
  assert.equal(build(eden,areas(20,10)).reference.minimum,21);
  assert.equal(build(eden,areas(15,15)).reference,null);
  assert.equal(build({...eden,id:'ed-middle1-authored-r04'},areas(20,10)).reference,null);
  const rank=build({id:'sm-pre-middle-common1-r01',programId:'SM',questionCount:30},areas(15,15)).reference;
  assert.match(rank.note,/성적순/);
  assert.equal(rank.minimum,undefined);
});
