"""Keep the released catalog snapshot and add just the scoped study route."""
import email
import email.policy
import hashlib
import pathlib
import shutil
import sys

tmp, repo = map(pathlib.Path, sys.argv[1:3])
function = 'highselect-catalog'
source = pathlib.Path('supabase/functions') / function
before = tmp / 'before'
dest = before / source
dest.mkdir(parents=True)
headers = (tmp/'catalog.headers').read_text().splitlines()
content_type = next(line.partition(':')[2].strip() for line in headers if line.lower().startswith('content-type:'))
mime = email.message_from_bytes(('Content-Type: '+content_type+'\r\n\r\n').encode()+(tmp/'catalog.body').read_bytes(), policy=email.policy.default)
expected = {'index.ts':'008524237aab27d62cedf515a087a2ce2b9df6ea56aaa2b8050a8be16d34524f',
            'core.mjs':'24a74645a0bddaaffffa0fcf4462c8741475810eddecf6cec904dfc5c03599ed','catalog.json':None}
seen = set()
for part in mime.iter_parts():
    name = part.get('Supabase-Path') or part.get_filename()
    if not name:
        continue
    path = pathlib.PurePosixPath(name.removeprefix('source/'))
    assert len(path.parts)>=2 and path.parts[-2]==function and path.name in expected and path.name not in seen
    data = part.get_payload(decode=True)
    checksum = expected[path.name]
    assert checksum is None or hashlib.sha256(data).hexdigest()==checksum, 'Released catalog source changed'
    (dest/path.name).write_bytes(data)
    seen.add(path.name)
assert seen==set(expected)
shutil.copyfile(repo/source/'deno.json',dest/'deno.json')
(before/'supabase/config.toml').write_text('project_id = "highselect-study-release"\n[functions.highselect-catalog]\nverify_jwt = false\n')
stage = tmp/'stage'
shutil.copytree(before, stage)
updated = (repo/source/'index.ts').read_text()
old = (dest/'index.ts').read_text()
stripped = updated.replace('import studyPack from "./study-private.json" with { type: "json" };\n','').replace('import { createStudyHandler } from "../highselect-study/handler.mjs";\n','')
start = stripped.index('let studyHandler:')
stop = stripped.index('validateSnapshot(snapshot);',start)
stripped = stripped[:start]+stripped[stop:]
route = '''
  if (new URL(req.url).searchParams.get("action") === "study") {
    try { return await handleStudy(req); } catch (_) { return json(req, { error: "study_unavailable" }, 503); }
  }'''
assert stripped.count(route)==1 and stripped.replace(route,'',1)==old, 'A non-study catalog route changed'
(stage/source/'index.ts').write_text(updated)
shutil.copyfile(tmp/'release/study-private.json',stage/source/'study-private.json')
for name,files in {'highselect-exams':['study.mjs','storage-assets-core.mjs'],'highselect-study':['handler.mjs']}.items():
    path=pathlib.Path('supabase/functions')/name
    (stage/path).mkdir()
    for file in files:
        shutil.copyfile(repo/path/file,stage/path/file)
assert (stage/source/'catalog.json').read_bytes()==(dest/'catalog.json').read_bytes()
print('Released catalog snapshot, catalog core, and previous routes preserved.')
