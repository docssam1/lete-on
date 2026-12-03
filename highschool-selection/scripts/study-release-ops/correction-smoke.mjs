import assert from 'node:assert/strict';
import {runWithStudents} from './live-smoke.mjs';

const groups={
 'dp-common1-r04':[27],
 'ed-common1-basic-r02':[22],
 'ed-middle1-authored-r03':[14,27],
 'ed-middle1-authored-r04':[3,11,27,29],
};

await runWithStudents(async ({origin,allToken})=>{
 const base='https://fgahqumaldheqettmvqg.supabase.co/functions/v1/';
 const headers={Origin:origin,Authorization:'Bearer '+allToken,
  apikey:'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I','Content-Type':'application/json'};
 const status=await (await fetch(base+'highselect-exams?action=status',{headers})).json();
 for (const [exam, numbers] of Object.entries(groups)) {
  const {questionCount,version}=status.exams.find(row=>row.id===exam);
  const responses=Array(questionCount).fill('');
  numbers.forEach(n=>{responses[n-1]='X';});
  const made=await fetch(base+'highselect-exams?'+new URLSearchParams({action:'submit',exam}),{
   headers,method:'POST',body:JSON.stringify({version,method:'self-check',responses}),
  });
  assert.equal(made.status,201);
  const saved=await made.json();
  for (const number of numbers) {
   const call=async (parameters={})=>{
    const found=await fetch(base+'highselect-catalog?'+new URLSearchParams({action:'study',exam,number,...parameters}),{headers});
    assert.equal(found.status,200);
    return (await found.json()).family;
   };
   const direct=await call();
   assert.deepEqual(await call({attempt:saved.id}),direct);
   const variants=exam==='ed-common1-basic-r02'?['twin','transfer']:['original'];
   for(const part of variants){
    assert.equal(direct[part].figure.kind,'geometry');
    assert(direct[part].figure.paths.length>=2);
   }
  }
 }
});
console.log('Verified nine restored figures in direct study and saved wrong-answer review.');
