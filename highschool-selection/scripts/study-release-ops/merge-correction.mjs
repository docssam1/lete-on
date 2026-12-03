import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {buildRelease} from '../build-protected-study-release.mjs';
import {productionStorage, stageStudyStorage} from '../upload-protected-study-assets.mjs';
import {studyAssetPath,studyBucket} from '../../../supabase/functions/highselect-exams/storage-assets-core.mjs';

const root=process.argv[2];
const read=path=>JSON.parse(fs.readFileSync(join(root,path),'utf8'));
const payload=read('correction.json');
const live=read('public-before.json');
const path='supabase/functions/highselect-catalog/study-private.json';
const catalog=read('before/'+path);
const request=productionStorage(process.env.HIGHSELECT_STUDY_STORAGE_KEY);
const expected=['dp-common1-r04:27','ed-common1-basic-r02:22',
 'ed-middle1-authored-r03:14','ed-middle1-authored-r03:27','ed-middle1-authored-r04:11',
 'ed-middle1-authored-r04:27','ed-middle1-authored-r04:29','ed-middle1-authored-r04:3'];
const validSet=list=> Array.isArray(list)&&list.length===expected.length&&
 list.map(row=>row.examId+':'+row.number).sort().every((key,index)=>key===expected[index]);
assert(validSet(payload.checks) && validSet(payload.previous));
assert.equal(payload.pack.exams.length,expected.length);
const {study,assets}=buildRelease(live,payload.pack,payload.checks,[]);
assert.equal(assets.size,expected.length);
const updated=new Map();
for(const row of study.exams){
 const prior=payload.previous.find(p=>p.examId===row.examId&&p.number===row.original.number);
 const prev=catalog.exams.find(p=>p.examId===row.examId&&p.original.number===row.original.number);
 assert(prev.approved && prev.asset.sha256===prior.sha256 && prev.version===prior.version && row.version===prior.version);
 const oldPath=studyAssetPath(row.examId,prev.asset.sha256);
 const response=await request('/object/authenticated/'+studyBucket+'/'+oldPath);
 assert.equal(response.status,200);
 const bytes=Buffer.from(await response.arrayBuffer());
 assert.equal(bytes.length,prev.asset.bytes);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),prev.asset.sha256);
 const old=JSON.parse(bytes);
 const next=JSON.parse(assets.get(studyAssetPath(row.examId,row.asset.sha256)));
 for(const k of ['original','twin','transfer']){
  assert.equal(old[k].prompt,next[k].prompt);
  assert.equal(old[k].answer,next[k].answer);
 }
 updated.set(prev,row);
}
assert.equal(updated.size,expected.length);
assert.equal(catalog.exams.length,2550);
const status=await stageStudyStorage(study.exams,async path=>assets.get(path)??null,request);
assert.equal(status.verified,expected.length);
catalog.exams=catalog.exams.map(row=>updated.get(row)||row);
fs.writeFileSync(join(root,'stage',path),JSON.stringify(catalog),{mode:0o600});
console.log('Verified unchanged prompts and answer keys, updated the scoped study families, and checked their stored objects.');
