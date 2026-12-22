import assert from 'node:assert/strict';
import test from 'node:test';
import { selectStudy, selectStudyEntry, studyFamily } from '../../supabase/functions/highselect-exams/study.mjs';
import { downloadStudyAsset, studyAssetLimit, studyAssetPath, studyBucket } from '../../supabase/functions/highselect-exams/storage-assets-core.mjs';
import { buildRelease, validateStudyFamily } from '../scripts/build-protected-study-release.mjs';
import { publicExam } from '../../supabase/functions/highselect-exams/core.mjs';
import { createHash } from 'node:crypto';
import { createStudyHandler } from '../../supabase/functions/highselect-study/handler.mjs';
import { stageStudyStorage } from '../scripts/upload-protected-study-assets.mjs';

const exam = { id: 'round-a', version: 'v2', title: '1회', programId: 'DP' };
const second = { id: 'round-b', version: 'v1', title: '2회', programId: 'DP' };
const family = (number, overrides = {}) => ({
  examId: exam.id, version: exam.version, approved: true,
  original: { number }, twin: {}, transfer: {}, ...overrides,
});

test('direct study needs no attempt and lists only approved material for granted current editions', () => {
  const pack = { exams: [
    family(1), family(2, { approved: false }), family(3, { version: 'v1' }),
    family(4, { candidate: true }), family(5, { examId: second.id, version: second.version }),
  ] };
  const result = selectStudy(pack, [exam]);
  assert.deepEqual(result.catalog.map(row => row.id), [exam.id]);
  assert.deepEqual(result.exams.map(row => row.original.number), [1]);
  assert.equal(Object.hasOwn(result.exams[0], 'twin'), false);
  assert.equal(Object.hasOwn(result.exams[0].original, 'answer'), false);
  assert.equal(result.review, null);
  assert.deepEqual(selectStudy(undefined, [exam]).exams, []);
});

test('wrong review filters by the saved exam, edition and wrong state', () => {
  const pack = { exams: [
    family(1), family(2), family(3), family(4, { approved: false }),
    family(4, { examId: second.id, version: second.version }),
  ] };
  const items = [
    { number: 1, state: 'wrong' }, { number: 2, state: 'correct' },
    { number: 3, state: 'blank' }, { number: 4, state: 'wrong' },
  ];
  const result = selectStudy(pack, [exam, second], { exam, items });
  assert.deepEqual(result.exams.map(row => row.original.number), [1]);
  assert.deepEqual(result.review, { title: exam.title, count: 2, unavailable: [4] });
  const stale = selectStudy(pack, [exam], { exam: { ...exam, version: 'v1' }, items });
  assert.deepEqual(stale.exams, []);
  assert.deepEqual(stale.review.unavailable, [1, 4]);
  const select = (examId, number) => selectStudyEntry(pack, [exam, second], { exam, items }, { examId, number });
  assert.ok(select(exam.id, 1));
  assert.equal(select(exam.id, 2), null);
  assert.equal(select(second.id, 4), null);
});

test('protected staging writes only checksum approved families aligned to the live exam catalogue', () => {
  const current = { ...exam, questions: [{ number: 1 }], pages: ['page-ref'] };
  const live = { ready: true, exams: [publicExam(current)] };
  const question = (prompt, answer) => ({
    prompt, answer, hints: ['한 단계씩 계산하세요.'], board: { frames: [{ write: [answer] }] },
  });
  const content = {
    examId: exam.id, version: exam.version,
    original: { number: 1, unit: '계산', ...question('일 더하기 일', '2') },
    twin: question('일 더하기 이', '3'), transfer: question('세 개 중 하나가 빠졌어요.', '2'),
  };
  const approval = { examId: exam.id, version: exam.version, number: 1,
    sha256: createHash('sha256').update(JSON.stringify(content)).digest('hex') };
  const pack = { exams: [{ ...content, candidate: true }] };
  const staged = buildRelease(live, pack, [approval], []);
  assert.equal(JSON.stringify(staged.study).includes('일 더하기 일'), false);
  const file = staged.assets.get(`study/${exam.id}/${approval.sha256}.json`);
  const match = selectStudyEntry(staged.study, live.exams, null, { examId: exam.id, number: 1 });
  assert.equal(studyFamily(match.item, JSON.parse(file)).twin.answer, '3');
  assert.equal(studyFamily(match.item, { ...content, version: 'v3' }), null);
  for (const twin of [
    { ...content.twin, hints: '한 단계씩 계산하세요.' },
    { ...content.twin, board: { frames: [{ write: '3' }] } },
    { ...content.twin, board: { frames: [{ write: [' '] }] } },
  ]) assert.throws(() => validateStudyFamily({ ...content, twin }), /complete boards/);
  assert.throws(() => buildRelease(live, pack, [{ ...approval, sha256: '0'.repeat(64) }], []), /checksum/);
  assert.throws(() => buildRelease(live, pack, [approval], [{ examId: exam.id, number: 1 }]), /held/);
  assert.throws(() => buildRelease({ ready: true, exams: [] }, pack, [approval], []), /live exam catalogue/i);
});


test('study JSON uses its dedicated private bucket and verifies the downloaded bytes', async () => {
  const bytes = Buffer.from('{"lesson":true}');
  const file = { bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') };
  let bucket = { id: studyBucket, public: false };
  let response = new Blob([bytes], { type: 'application/json' });
  const downloads = [];
  const db = { storage: {
    async getBucket(id) {
      assert.equal(id, 'highselect-private-study');
      return { data: bucket };
    },
    from(id) {
      assert.equal(id, studyBucket);
      return { async download(path) {
        downloads.push(path);
        return { data: response };
      } };
    },
  } };
  const data = await downloadStudyAsset(db, exam.id, { ...file, path: 'ignored.json' });
  assert.deepEqual(Buffer.from(data), bytes);
  assert.deepEqual(downloads, [studyAssetPath(exam.id, file.sha256)]);
  bucket = { ...bucket, public: true };
  await assert.rejects(downloadStudyAsset(db, exam.id, file), /private_bucket_required/);
  bucket = { ...bucket, public: false };
  await assert.rejects(downloadStudyAsset(db, '../round-a', file), /invalid_manifest/);
  await assert.rejects(downloadStudyAsset(db, exam.id, { ...file, bytes: studyAssetLimit + 1 }), /invalid_manifest/);
  assert.equal(downloads.length, 1);
  response = new Blob([Buffer.alloc(bytes.length)]);
  await assert.rejects(downloadStudyAsset(db, exam.id, file), /page_integrity/);
});


test('study upload resumes by verifying existing objects and rejects corruption without replacing objects', async () => {
  const make = (examId, text) => {
    const bytes = Buffer.from(text);
    const digest = createHash('sha256').update(bytes).digest('hex');
    return {
      entry: { examId, approved: true, asset: { sha256: digest, bytes: bytes.length } },
      path: studyAssetPath(examId, digest), bytes,
    };
  };
  const a = make('round-a', '{"one":1}');
  const b = make('round-b', '{"two":2}');
  const local = new Map([[a.path, a.bytes], [b.path, b.bytes]]);
  const stored = new Map([[a.path, a.bytes]]);
  let uploads = 0;
  const request = async (route, init = {}) => {
    if (route === '/bucket/' + studyBucket) return Response.json({
      id: studyBucket, public: false, file_size_limit: studyAssetLimit, allowed_mime_types: ['application/json'],
    });
    if (init.method === 'POST') {
      assert.equal(init.headers['x-upsert'], 'false');
      assert.equal(init.headers['Content-Type'], 'application/json');
      assert.equal(route, '/object/' + studyBucket + '/' + b.path);
      uploads++;
      // A concurrent uploader won. The readback must still match the expected hash.
      stored.set(b.path, init.body);
      return Response.json({ code: 'KeyAlreadyExists' }, { status: 409 });
    }
    const prefix = '/object/authenticated/' + studyBucket + '/';
    assert(route.startsWith(prefix));
    const bytes = stored.get(route.slice(prefix.length));
    return bytes ? new Response(bytes) : Response.json({ statusCode: '404' }, { status: 400 });
  };

  const entries = [a.entry, b.entry];
  const openLocal = async path => local.get(path);
  assert.deepEqual(await stageStudyStorage(entries, openLocal, request), { verified: 2, uploaded: 0 });
  assert.equal(uploads, 1);
  assert.deepEqual(await stageStudyStorage(entries, openLocal, request, { verifyOnly: true }), { verified: 2, uploaded: 0 });
  stored.set(a.path, Buffer.alloc(a.bytes.length));
  await assert.rejects(stageStudyStorage(entries, openLocal, request), /checksum differs/);
  assert.equal(uploads, 1);
});


test('separate study service checks grants and saved result ownership through the live exam contract', async () => {
  const token = 'e'.repeat(64);
  const attempt = 'a0000000-0000-0000-0000-000000000001';
  const saved = {
    exam_id:exam.id, report:{exam,items:[{number:1,state:'wrong'},{number:2,state:'correct'}]},
  };
  const requests = [];
  const pack = {exams:[family(1),family(2),family(1,{examId:second.id,version:second.version})]};
  const handler = createStudyHandler({pack, readExamAPI:async (query, header)=>{
    assert.equal(header,'Bearer '+token);
    requests.push(query.action);
    if(query.action==='exams')return Response.json({exams:[exam]});
    return query.id===attempt ? Response.json(saved) : Response.json({error:'attempt_not_found'},{status:404});
  }});
  const call = (params, authorization = 'Bearer '+token) => handler(new Request(
    'https://functions.invalid/?'+new URLSearchParams({action:'study',...params}),
    {headers:{authorization,origin:'https://lete-on.gfieldacademy.net'}},
  ));
  assert.equal((await call({},'')).status,401);
  assert.equal(requests.length,0);
  const direct = await (await call({})).json();
  assert.deepEqual(direct.catalog.map(x=>x.id),[exam.id]);
  const wrong = await (await call({attempt})).json();
  assert.deepEqual(wrong.exams.map(x=>x.original.number),[1]);
  assert.equal((await call({attempt,exam:exam.id,number:2})).status,404);
  assert.equal((await call({exam:second.id,number:1})).status,404);
  assert.equal((await call({attempt:attempt.replace(/1$/,'2')})).status,404);
});

test('transfer studies follow current secondary grants, saved wrong items and private asset checks', async () => {
  const token = 'Bearer ' + 'd'.repeat(64);
  const attempt = '10000000-0000-4000-8000-000000000002';
  const transfers = ['a','s'].flatMap(level => ['r04','final'].map(round => ({
    ...exam, id: 'dp-11-' + level + '-transfer-' + round, version:'transfer-current',
  })));
  const assets = new Map();
  const pack = {exams:[family(1),family(1,{examId:second.id,version:second.version})]};
  for (const transfer of transfers) {
    for (let number=1; number<=30; number++) {
      const content = family(number, {examId:transfer.id,version:transfer.version,
        original:{number,prompt:'original'}, twin:{prompt:'twin'}, transfer:{prompt:'extension'}});
      const bytes = Buffer.from(JSON.stringify(content));
      const sha256 = createHash('sha256').update(bytes).digest('hex');
      assets.set(studyAssetPath(transfer.id,sha256), new Blob([bytes]));
      pack.exams.push({...content,asset:{sha256,bytes:bytes.length}});
    }
  }
  let permitted = transfers, primary = [exam], saved = transfers[0], unavailable = false;
  let lookups = 0, reads = 0;
  const api = createStudyHandler({pack,
    db:{storage:{getBucket:async id=>({data:{id,public:false}}),from:()=>({
      download: async path => { reads++; return {data:assets.get(path)}; },
    })}},
    readExamAPI: async (query,auth) => {
      assert.equal(auth,token);
      if (query.action==='exams') return Response.json({exams:primary});
      return Response.json({exam_id:saved.id,report:{exam:saved,items:[
        {number:1,state:'correct'}, {number:17,state:'wrong'}, {number:30,state:'blank'},
      ]}});
    },
    readTransferGrants: async auth => {
      assert.equal(auth,token);
      lookups++;
      if (unavailable) throw Error('offline');
      return Response.json({exams:[...permitted,...permitted,second]});
    },
  });
  const call = params => api(new Request('https://functions.invalid/?' +
    new URLSearchParams({action:'study',...params}), {headers:{authorization:token}}));
  const all = await (await call({})).json();
  assert.equal(all.catalog.length,5);
  assert.equal(all.exams.length,121);
  for (saved of transfers) {
    const review = await (await call({attempt})).json();
    assert.deepEqual(review.exams.map(row=>row.id),[saved.id+':17']);
    assert.equal((await call({attempt,exam:saved.id,number:1})).status,404);
    assert.equal((await call({attempt,exam:saved.id,number:30})).status,404);
    assert.equal((await call({attempt,exam:saved.id,number:17})).status,200);
  }
  saved = transfers[0];
  permitted = [];
  assert.equal((await call({attempt})).status,404);
  assert.equal((await call({exam:saved.id,number:17})).status,404);
  permitted = [{...saved,version:'stale'}];
  assert.equal((await call({exam:saved.id,number:17})).status,404);
  primary = [exam,{...saved,version:'newer'}];
  permitted = transfers;
  assert.equal((await call({exam:saved.id,number:17})).status,404);
  primary = [exam];
  unavailable = true;
  assert.equal((await call({attempt})).status,503);
  assert.deepEqual((await (await call({})).json()).catalog.map(row=>row.id),[exam.id]);
  const before = lookups;
  saved = exam;
  assert.equal((await call({attempt})).status,200);
  assert.equal(lookups,before);
  assert.equal(reads,4);
});
