import assert from 'node:assert/strict';
import {createHash, randomBytes, randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const project = 'https://fgahqumaldheqettmvqg.supabase.co';
const origin = 'https://lete-on.gfieldacademy.net';
const key = process.env.HIGHSELECT_STUDY_STORAGE_KEY;
const idPattern = /^[a-f0-9-]{36}$/;
const sha = text => createHash('sha256').update(text).digest('hex');

async function json(fetchResponse, expected) {
  const result = await fetchResponse;
  assert.equal(result.status, expected, result.url.split('?')[0]);
  if (expected === 204) return null;
  const responseBody = await result.text();
  if (expected === 201 && !responseBody && new URL(result.url).pathname.startsWith('/rest/v1/')) return null;
  if (!responseBody) throw Error('Missing response body: '+new URL(result.url).pathname);
  return JSON.parse(responseBody);
}

function service(table, {method = 'POST', payload, filter = ''} = {}) {
  if (!key) throw Error('Missing runner service credential.');
  return fetch(project + '/rest/v1/' + table + filter, {
    method,
    headers: { apikey:key, Authorization:'Bearer '+key, 'Content-Type':'application/json', Prefer:'return=minimal' },
    body: payload && JSON.stringify(payload),
    redirect:'error', signal:AbortSignal.timeout(25000),
  });
}

function api(action, params = {}, token, payload) {
  const endpoint=action==='study'?'highselect-catalog':'highselect-exams';
  const url = project + '/functions/v1/' + endpoint + '?' + new URLSearchParams({action,...params});
  return fetch(url, {
    method: payload ? 'POST' : 'GET',
    headers:{'Content-Type':'application/json', Origin:origin,apikey:'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I', ...(token ? {Authorization:'Bearer '+token} : {})},
    body: payload && JSON.stringify(payload), signal:AbortSignal.timeout(25000),
  });
}

export async function runWithStudents(browserCheck, sampleId='sh-selection-r01') {
  const status = await json(api('status'),200);
  assert.equal(status.exams.length,70);
  const total = status.exams.reduce((sum, e) => sum+e.questionCount, 0);
  assert.equal(total,2550);
  const students = [];
  async function student(examGrants) {
    const id = randomUUID();
    assert(idPattern.test(id));
    const token = randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 15*60000).toISOString();
    students.push(id);
    await json(service('highselect_students',{payload:{
      id, name:'Study release smoke ' + id.slice(0,8), code_hash:sha(randomBytes(32)), code_salt:sha(randomBytes(32)),
      is_test:true, active:true, exam_grants:examGrants, expires_at:expires,
    }}),201);
    await json(service('highselect_sessions',{payload:{token_hash:sha(token),student_id:id,expires_at:expires}}),201);
    return token;
  }
  const sample = status.exams.find(e=>e.id===sampleId) ?? status.exams[0];
  const outside = status.exams.find(e=>e.id!==sample.id);
  try {
    await json(api('study'),401);
    const all = await student(status.exams.map(e=>e.id));
    const restricted = await student([sample.id]);
    const direct = await json(api('study',{},all),200);
    assert.equal(direct.catalog.length,70);
    assert.equal(direct.exams.length,total);
    for (const e of status.exams) {
      const rows = direct.exams.filter(x=>x.examId===e.id && x.version===e.version);
      assert.equal(rows.length,e.questionCount,e.id);
      assert(rows.every(row=>!Object.hasOwn(row.original,'answer')&&!Object.hasOwn(row,'twin')));
    }
    assert.deepEqual((await json(api('study',{},restricted),200)).catalog.map(e=>e.id),[sample.id]);
    await json(api('study',{exam:outside.id,number:1},restricted),404);
    const detail = await json(api('study',{exam:sample.id,number:1},restricted),200);
    for (const kind of ['original','twin','transfer']) {
      assert(detail.family[kind].prompt && detail.family[kind].board.frames.length);
    }
    const responses = Array(sample.questionCount).fill('');
    responses[0]='X';responses[1]='O';
    const result = await json(api('submit',{exam:sample.id},restricted,{responses,version:sample.version,method:'self-check'}),201);
    assert(idPattern.test(result.id));
    const wrong = await json(api('study',{attempt:result.id},restricted),200);
    assert.deepEqual(wrong.exams.map(e=>e.original.number),[1]);
    assert.equal((await json(api('study',{attempt:result.id,exam:sample.id,number:1},restricted),200)).family.original.number,1);
    await json(api('study',{attempt:result.id,exam:sample.id,number:2},restricted),404);
    await json(api('study',{attempt:result.id,exam:sample.id,number:1},all),404);
    const storageBase=project+'/storage/v1/object/';
    const bucket='highselect-private-study';
    const prefix='study/'+sample.id;
    const objects=await json(fetch(storageBase+'list/'+bucket,{
      method:'POST', headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({prefix,limit:1}), signal:AbortSignal.timeout(25000),
    }),200);
    assert(/^[a-f0-9]{64}[.]json$/.test(objects[0]?.name));
    const path=bucket+'/'+prefix+'/'+objects[0].name;
    const publicKey='sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I';
    for(const route of ['public/','authenticated/']){
      const denied=await fetch(storageBase+route+path,{headers:{apikey:publicKey},signal:AbortSignal.timeout(25000)});
      assert([400,401,403,404].includes(denied.status),'Private objects must reject direct browser access.');
    }
    console.log('Live permission, 70 round lists, protected storage, detail, and saved wrong-answer review verified.');
    if(browserCheck) await browserCheck({origin,token:restricted,allToken:all,id:result.id,sample});
  } finally {
    for (const id of students) {
      for (const table of ['highselect_attempts','highselect_sessions']) {
        await json(service(table,{method:'DELETE',filter:'?student_id=eq.'+id}),204);
      }
      await json(service('highselect_students',{method:'DELETE',filter:'?is_test=eq.true&id=eq.'+id}),204);
    }
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await runWithStudents();
