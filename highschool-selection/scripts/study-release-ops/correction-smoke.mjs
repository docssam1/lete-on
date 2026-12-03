import assert from 'node:assert/strict';
import {runWithStudents} from './live-smoke.mjs';

for (const [exam, number] of [['sh-selection-r01',26],['dp-11-s-transfer-r03',30]]) {
 await runWithStudents(async ({origin,token,sample})=>{
  assert.equal(sample.id,exam);
  const base='https://fgahqumaldheqettmvqg.supabase.co/functions/v1/';
  const headers={Origin:origin,Authorization:'Bearer '+token,
    apikey:'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I','Content-Type':'application/json'};
  const responses=Array(sample.questionCount).fill('');
  responses[number-1]='X';
  const made=await fetch(base+'highselect-exams?'+new URLSearchParams({action:'submit',exam}),{
    headers,method:'POST',body:JSON.stringify({version:sample.version,method:'self-check',responses}),
  });
  assert.equal(made.status,201);
  const saved=await made.json();
  const call=async (parameters={})=>{
   const found=await fetch(base+'highselect-catalog?'+new URLSearchParams({action:'study',exam,number,...parameters}),{headers});
   assert.equal(found.status,200);
   return (await found.json()).family;
  };
  const direct=await call();
  assert.deepEqual(await call({attempt:saved.id}),direct);
  for (const key of ['original','twin','transfer']){
   const {figure,board}=direct[key];
   if(figure.kind==='source_image'){
    assert.equal(board.frames.length,4);
    assert.equal(figure.highlights.filter(row=>row.stroke==='area').length,2);
    assert.equal(figure.highlights.filter(row=>typeof row.text==='string').length,5);
   } else {
    assert.equal(figure.kind,'axes_rectangle');
    assert(Number.isFinite(figure.y1)&&Number.isFinite(figure.y2)&&figure.y1>figure.y2);
   }
  }
 },exam);
}
console.log('Verified released boards from direct study and saved wrong answers.');
