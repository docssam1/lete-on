import assert from 'node:assert/strict';
import fs from 'node:fs';
import {productionStorage} from '../upload-protected-study-assets.mjs';
import {studyBucket} from '../../../supabase/functions/highselect-exams/storage-assets-core.mjs';

const study = JSON.parse(fs.readFileSync(process.argv[2]));
const request = productionStorage(process.env.HIGHSELECT_STUDY_STORAGE_KEY);
const bucket = await request('/bucket/'+studyBucket);
assert.equal(bucket.status,200);
assert.equal((await bucket.json()).public,false);
const rounds = new Map();
for (const row of study.exams) {
  if (!rounds.has(row.examId)) rounds.set(row.examId,new Map());
  rounds.get(row.examId).set(row.asset.sha256+'.json',row.asset.bytes);
}
const groups = [...rounds];
for (let i=0;i<groups.length;i+=8) {
  await Promise.all(groups.slice(i,i+8).map(async ([id,expected])=>{
    const response = await request('/object/list/'+studyBucket,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({prefix:'study/'+id,limit:100}),
    });
    assert.equal(response.status,200);
    const objects=await response.json();
    const actual=new Map(objects.map(object=>[object.name,object.metadata?.size]));
    assert.equal(actual.size,expected.size,id);
    for (const [path,length] of expected) assert.equal(actual.get(path),length,id);
  }));
}
console.log(JSON.stringify({auditedRounds: rounds.size, stagedObjects: study.exams.length}));
