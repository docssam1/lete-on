import assert from 'node:assert/strict';
import {runWithStudents} from './live-smoke.mjs';

await runWithStudents(async ({origin,token,sample})=>{
  const base='https://fgahqumaldheqettmvqg.supabase.co/functions/v1/';
  const headers={Origin:origin, Authorization:'Bearer '+token,
    apikey:'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I','Content-Type':'application/json'};
  const responses=Array(sample.questionCount).fill('');
  for(const n of [2,46])responses[n-1]='X';
  const made=await fetch(base+'highselect-exams?'+new URLSearchParams({action:'submit',exam:sample.id}),{
    headers,method:'POST',body:JSON.stringify({version:sample.version,method:'self-check',responses}),
  });
  assert.equal(made.status,201);
  const saved=await made.json();
  for(const n of [2,46]){
    const expected=n===2?['3가지','4가지','6가지']:['=3','=1','=-2'];
    const found=await fetch(base+'highselect-catalog?'+new URLSearchParams({action:'study',exam:sample.id,attempt:saved.id,number:n}),
      {headers});
    assert.equal(found.status,200);
    const {family}=await found.json();
    for(const [i,key] of ['original','twin','transfer'].entries()){
      const board=family[key].board.frames;
      const final=board.at(-1).write.join(' ');
      assert(final.includes(expected[i]));
      assert(!board.some(frame=>frame.write.some(line=>line.startsWith('그림:'))));
      if(n===46)assert.equal(family[key].figure.paths.filter(path=>path.mark).length,[9,14,20][i]);
    }
  }
  console.log('Verified the six corrected explanations from saved wrong-answer review.');
},'wm-middle21-basic-mixed-r03');
