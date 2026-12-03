import email
import email.policy
import pathlib
import shutil
import sys

tmp, repo = map(pathlib.Path, sys.argv[1:])
before=tmp/'before'
expected={
 'highselect-catalog/index.ts', 'highselect-catalog/core.mjs',
 'highselect-catalog/catalog.json', 'highselect-catalog/study-private.json',
 'highselect-study/handler.mjs', 'highselect-exams/study.mjs',
 'highselect-exams/storage-assets-core.mjs',
}
seen=set()
headers=(tmp/'catalog.headers').read_text().splitlines()
mime_type=next(line.partition(':')[2].strip() for line in headers if line.lower().startswith('content-type:'))
form=email.message_from_bytes(('Content-Type: '+mime_type+'\r\n\r\n').encode()+(tmp/'catalog.body').read_bytes(),policy=email.policy.default)
for part in form.iter_parts():
 name=part.get('Supabase-Path') or part.get_filename()
 if not name: continue
 key='/'.join(pathlib.PurePosixPath(name).parts[-2:])
 assert key in expected and key not in seen
 target=before/'supabase/functions'/key
 target.parent.mkdir(parents=True,exist_ok=True)
 target.write_bytes(part.get_payload(decode=True))
 seen.add(key)
assert seen==expected
path=pathlib.Path('supabase/functions/highselect-catalog/deno.json')
shutil.copyfile(repo/path,before/path)
(before/'supabase/config.toml').write_text('project_id = "highselect-board-correction"\n[functions.highselect-catalog]\nverify_jwt = false\n')
shutil.copytree(before,tmp/'stage')
