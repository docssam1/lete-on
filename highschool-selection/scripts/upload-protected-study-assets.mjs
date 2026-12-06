import { createHash } from 'node:crypto';
import { readFile, realpath } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { studyAssetLimit, studyAssetPath, studyBucket } from '../../supabase/functions/highselect-exams/storage-assets-core.mjs';

const projectUrl = 'https://fgahqumaldheqettmvqg.supabase.co';
const mimeType = 'application/json';
const groupSize = 8;

export function productionStorage(key, request = fetch) {
  if (!key?.trim()) throw Error('HIGHSELECT_STUDY_STORAGE_KEY is required.');
  return (route, init = {}) => request(projectUrl + '/storage/v1' + route, {
    ...init,
    headers: {
      apikey: key,
      ...(key.startsWith('sb_secret_') ? {} : { Authorization: 'Bearer ' + key }),
      ...init.headers,
    },
    redirect: 'error',
    signal: AbortSignal.timeout(20_000),
  });
}

function checkBytes(bytes, file) {
  if (bytes.length !== file.bytes || createHash('sha256').update(bytes).digest('hex') !== file.sha256) {
    throw Error('Study asset length or checksum differs: ' + file.path);
  }
}

async function status(response) {
  if (response.status !== 400) return response.status;
  const error = await response.clone().json().catch(() => ({}));
  if (Number(error.statusCode) === 404 || error.code === 'NoSuchKey' || error.code === 'NoSuchBucket') return 404;
  if (Number(error.statusCode) === 409 || error.code === 'Duplicate' || error.code === 'KeyAlreadyExists' ||
      error.error === 'Duplicate' || error.message === 'The resource already exists') return 409;
  return 400;
}

async function ensurePrivateBucket(request, verifyOnly) {
  const bucketRoute = '/bucket/' + studyBucket;
  let result = await request(bucketRoute);
  if (await status(result) === 404 && !verifyOnly) {
    const created = await request('/bucket', {
      method: 'POST', headers: { 'Content-Type': mimeType },
      body: JSON.stringify({
        id: studyBucket, name: studyBucket, public: false,
        file_size_limit: studyAssetLimit, allowed_mime_types: [mimeType],
      }),
    });
    if (!created.ok && await status(created) !== 409) throw Error('Could not create the private study bucket.');
    result = await request(bucketRoute);
  }
  if (!result.ok) throw Error('Could not read the private study bucket.');
  const bucket = await result.json();
  if (bucket.id !== studyBucket || bucket.public !== false || Number(bucket.file_size_limit) !== studyAssetLimit ||
      !Array.isArray(bucket.allowed_mime_types) || bucket.allowed_mime_types.join(',') !== mimeType) {
    throw Error('Study bucket settings differ from the private JSON configuration.');
  }
}

export async function stageStudyStorage(entries, openLocal, request, { verifyOnly = false } = {}) {
  if (!Array.isArray(entries) || entries.length === 0) throw Error('The protected study release is empty.');
  const files = new Map();
  for (const entry of entries) {
    const file = entry.asset;
    if (entry.approved !== true || entry.candidate || !file || !Number.isSafeInteger(file.bytes) ||
        file.bytes < 1 || file.bytes > studyAssetLimit) throw Error('Invalid protected study release entry.');
    const path = studyAssetPath(entry.examId, file.sha256);
    if (files.has(path)) throw Error('Duplicate protected study release entry.');
    files.set(path, { ...file, path });
  }

  const localFiles = new Map();
  if (!verifyOnly) {
    for (const file of files.values()) {
      const bytes = await openLocal(file.path);
      if (bytes === null) continue;
      checkBytes(bytes, file);
      localFiles.set(file.path, bytes);
    }
  }

  await ensurePrivateBucket(request, verifyOnly);
  const destination = '/object/' + studyBucket + '/';
  const download = file => request('/object/authenticated/' + studyBucket + '/' + file.path, {
    headers: { 'Cache-Control': 'no-cache' },
  });

  async function stageObject(file) {
    let readback = await download(file);
    let created = false;
    if (await status(readback) === 404 && !verifyOnly) {
      const bytes = localFiles.get(file.path);
      if (!bytes) throw Error('Study asset is missing both locally and remotely: ' + file.path);
      const upload = await request(destination + file.path, {
        method: 'POST', headers: { 'Content-Type': mimeType, 'Cache-Control': 'no-cache', 'x-upsert': 'false' },
        body: bytes,
      });
      if (!upload.ok && await status(upload) !== 409) throw Error('Study asset upload failed: ' + file.path);
      created = upload.ok;
      readback = await download(file);
    }
    if (!readback.ok) throw Error('Study asset readback failed: ' + file.path);
    checkBytes(Buffer.from(await readback.arrayBuffer()), file);
    return created;
  }

  const ordered = [...files.values()];
  let uploaded = 0;
  for (let offset = 0; offset < ordered.length; offset += groupSize) {
    const results = await Promise.allSettled(ordered.slice(offset, offset + groupSize).map(stageObject));
    const failure = results.find(result => result.status === 'rejected');
    if (failure) throw failure.reason;
    uploaded += results.filter(result => result.value).length;
  }
  return { verified: files.size, uploaded };
}

if (process.argv[1] && await realpath(resolve(process.argv[1])) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { dir: { type: 'string' }, 'verify-only': { type: 'boolean' } } });
  if (!values.dir) throw Error('Provide --dir with the protected study release directory.');
  const root = await realpath(values.dir);
  const repository = await realpath(new URL('../..', import.meta.url));
  if (root === repository || root.startsWith(repository + sep)) throw Error('Use the protected release directory outside the repository.');
  const bankPath = await realpath(join(root, 'study-private.json'));
  if (!bankPath.startsWith(root + sep)) throw Error('Study bank is outside the protected release directory.');
  const bank = JSON.parse(await readFile(bankPath, 'utf8'));
  const result = await stageStudyStorage(bank.exams, async path => {
    const asset = await realpath(join(root, path)).catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!asset) return null;
    if (!asset.startsWith(root + sep)) throw Error('Study asset is outside the protected release directory.');
    return readFile(asset);
  }, productionStorage(process.env.HIGHSELECT_STUDY_STORAGE_KEY), { verifyOnly: values['verify-only'] });
  console.log(JSON.stringify(result));
}
