"""Stage the live Edge source and patch only the new study route."""
import email
import email.policy
import hashlib
import pathlib
import shutil
import sys

tmp = pathlib.Path(sys.argv[1])
repo = pathlib.Path(sys.argv[2])
live = tmp / 'before'
stage = tmp / 'stage'
relative = pathlib.Path('supabase/functions/highselect-exams')
allow = {
    relative / 'index.ts': '95991554ae7312fa82bfe8ba81ac0a007390697ff49fabe1222531ad4752fb70',
    relative / 'core.mjs': '6442972b7b2d0cfcd1a7ec7a198cdcd1d8c3a04f3e089997069b447f142a0e4b',
    relative / 'bank-private.json': None,
    pathlib.Path('highschool-selection/shared/grading.js'): 'a3f448134b775231d96da54d1945814486f290bf1e7f38b09e0b645f64e44d70',
}
content_type = next(line.partition(':')[2].strip() for line in (tmp/'base.headers').read_text().splitlines() if line.lower().startswith('content-type:'))
form = email.message_from_bytes(('Content-Type: '+content_type+'\r\n\r\n').encode()+(tmp/'base.body').read_bytes(), policy=email.policy.default)
seen = set()
for part in form.iter_parts():
    name = part.get('Supabase-Path') or part.get_filename()
    if not name:
        continue
    path = pathlib.Path(name.removeprefix('source/'))
    assert path in allow and path not in seen, 'Unexpected live source path'
    data = part.get_payload(decode=True)
    want = allow[path]
    assert not want or hashlib.sha256(data).hexdigest() == want, 'Live source checksum differs'
    target = live / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    seen.add(path)
assert seen == set(allow), 'The live function bundle is incomplete'
(live/'supabase/config.toml').write_text('project_id = "highselect-study-release"\n[functions.highselect-exams]\nverify_jwt = false\n')
shutil.copytree(live, stage)

source = (stage/relative/'index.ts').read_text()
feature = (repo/relative/'index.ts').read_text()
additions = """import {downloadStudyAsset,studyAssetLimit} from './storage-assets-core.mjs';
import {selectStudy,selectStudyEntry,studyFamily} from './study.mjs';
"""
anchor = """import bank from './bank-private.json' with {type:'json'};"""
assert source.count(anchor)==1 and "from './study.mjs'" not in source
source=source.replace(anchor, anchor+'\n'+additions.rstrip(), 1)
start=feature.index('async function study(')
stop=feature.index('Deno.serve(',start)
assert source.count('Deno.serve(')==1
source=source.replace('Deno.serve(',feature[start:stop]+'Deno.serve(',1)
start=feature.index("  if(action==='study'&&req.method==='GET'&&!url.searchParams.has('attempt'))")
stop=feature.index("  if((action==='attempt'||action==='study')&&req.method==='GET')",start)
attempt_anchor="  if(action==='attempt'&&req.method==='GET')"
assert source.count(attempt_anchor)==1, 'Saved result route has changed'
wrong="""  if(action==='study'&&req.method==='GET'){
   const id=url.searchParams.get('attempt');
   if(!id||!/^[a-f0-9-]{36}$/.test(id))fail('attempt_invalid');
   const row=checked(await db.from('highselect_attempts').select('report,exam_id').eq('id',id).eq('student_id',s.account.id).maybeSingle());
   if(!row||!validGrant(s.account,row.exam_id))fail('attempt_not_found',404);
   return await study(req,url.searchParams,[exam(row.exam_id)],row.report);
  }
"""
source=source.replace(attempt_anchor,feature[start:stop]+wrong+attempt_anchor,1)
(stage/relative/'index.ts').write_text(source)
for name in ('study.mjs','storage-assets-core.mjs'):
    shutil.copyfile(repo/relative/name,stage/relative/name)
print('Preserved the live exam bank source, existing routes, and grading module for rollback.')
