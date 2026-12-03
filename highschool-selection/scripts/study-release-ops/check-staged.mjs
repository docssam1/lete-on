import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';

const root = process.argv[2];
const live = JSON.parse(fs.readFileSync(join(root, 'public-before.json')));
const study = JSON.parse(fs.readFileSync(join(root, 'release/study-private.json')));
assert.equal(live.exams.length,70);
assert.equal(study.exams.length,2550);
for (const exam of live.exams) {
  const rows = study.exams.filter(row=>row.examId===exam.id && row.version===exam.version);
  assert.equal(rows.length,exam.questionCount,exam.id);
  assert(rows.every(row=>row.approved===true));
}
console.log('Confirmed 70 live exam editions and 2,550 approved study definitions.');
