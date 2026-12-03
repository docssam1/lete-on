import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';

const root = process.argv[2];
const path = 'supabase/functions/highselect-exams/bank-private.json';
const before = JSON.parse(fs.readFileSync(join(root, 'before', path)));
const next = JSON.parse(fs.readFileSync(join(root, 'release/bank-private.json')));
const {study,...preserved} = next;
const baseline = {...before};
delete baseline.study;
assert.deepEqual(preserved,baseline);
assert.equal(before.exams.length,70);
assert(before.adminReferences?.length);
assert((before.study?.exams?.length || 0) <= study.exams.length);
assert.equal(study.exams.length,2550);
assert(study.exams.every(row => row.approved === true));
console.log('Confirmed 70 existing exams, admin references, and 2,550 checked study definitions.');
