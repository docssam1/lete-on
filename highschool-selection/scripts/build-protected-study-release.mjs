import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { publicExam } from '../../supabase/functions/highselect-exams/core.mjs';
import { studyAssetLimit, studyAssetPath } from '../../supabase/functions/highselect-exams/storage-assets-core.mjs';

const sha256 = value => createHash('sha256').update(value).digest('hex');
const key = (examId, version, number) => JSON.stringify([examId, version, number]);
function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function contentFor(family) {
  const { examId, version, original, twin, transfer } = family;
  return { examId, version, original, twin, transfer };
}

const hasText = value => typeof value === 'string' && Boolean(value.trim());

function hasBoard(item) {
  if (!hasText(item?.prompt) || !hasText(item?.answer)) return false;
  const hints = item.hints ?? (hasText(item.hint) ? [item.hint] : []);
  const frames = item.board?.frames;
  return Array.isArray(hints) && hints.length > 0 && hints.every(hasText) &&
    Array.isArray(frames) && frames.length > 0 && frames.every(frame =>
      Array.isArray(frame?.write) && frame.write.length > 0 && frame.write.every(hasText) &&
      (frame.note === undefined || hasText(frame.note)));
}

export function validateStudyFamily(family) {
  const content = contentFor(family);
  const blocks = [content.original, content.twin, content.transfer];
  requireValue(hasText(content.original?.unit) && blocks.every(hasBoard) &&
    new Set(blocks.map(item => item.prompt.normalize('NFKC').replace(/\s+/g, '').replace(/−/g, '-'))).size === 3,
    'Approved family must contain three distinct questions with complete boards.');
  const data = Buffer.from(JSON.stringify(content), 'utf8');
  requireValue(data.length <= studyAssetLimit, 'Approved family exceeds the study asset size limit.');
  return data;
}

export function buildRelease(bank, live, pack, approvals, holds) {
  requireValue(live.ready === true && isDeepStrictEqual(bank.exams.map(publicExam), live.exams),
    'Baseline bank does not match the live exam catalogue.');
  requireValue(Array.isArray(approvals) && approvals.length > 0, 'No family approvals supplied.');
  const exams = new Map(bank.exams.map(exam => [exam.id, exam]));
  const approved = new Map();
  for (const row of approvals) {
    const id = key(row.examId, row.version, row.number);
    requireValue(!approved.has(id) && /^[a-f0-9]{64}$/.test(row.sha256), 'Invalid or duplicate approval.');
    approved.set(id, row.sha256);
  }
  const blocked = new Set(holds.map(row => JSON.stringify([row.examId, row.number])));
  const manifest = new Map();
  for (const row of bank.study?.exams || []) {
    const exam = exams.get(row.examId);
    if (exam?.version === row.version && !blocked.has(JSON.stringify([row.examId, row.original.number]))) {
      manifest.set(key(row.examId, row.version, row.original.number), row);
    }
  }
  const assets = new Map();
  for (const family of pack.exams) {
    const number = family.original?.number;
    const id = key(family.examId, family.version, number);
    if (!approved.has(id)) continue;
    const exam = exams.get(family.examId);
    requireValue(exam?.version === family.version && exam.questions.some(item => item.number === number) &&
      /^[a-z0-9][a-z0-9-]{0,99}$/.test(family.examId) &&
      !blocked.has(JSON.stringify([family.examId, number])), 'Approved entry is held or differs from the live exam.');
    const data = validateStudyFamily(family);
    const digest = sha256(data);
    requireValue(digest === approved.get(id), 'Approved family checksum differs.');
    const path = studyAssetPath(exam.id, digest);
    assets.set(path, data);
    manifest.set(id, {
      examId: exam.id, version: exam.version, title: exam.title, scope: exam.scope, approved: true,
      original: { number, unit: family.original.unit },
      asset: { sha256: digest, bytes: data.length },
    });
    approved.delete(id);
  }
  requireValue(approved.size === 0, 'An approved family is missing.');
  return {
    bank: { ...bank, study: { exams: [...manifest.values()] } },
    assets,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: {
    bank: { type: 'string' }, live: { type: 'string' }, pack: { type: 'string' },
    approvals: { type: 'string' }, holds: { type: 'string' }, dest: { type: 'string' },
  } });
  requireValue(Object.keys(values).length === 6, 'Provide --bank, --live, --pack, --approvals, --holds, and --dest.');
  const input = name => JSON.parse(readFileSync(values[name], 'utf8'));
  const { bank, assets } = buildRelease(input('bank'), input('live'), input('pack'),
    input('approvals'), input('holds').holds);
  const worktree = realpathSync(fileURLToPath(new URL('../..', import.meta.url)));
  const dest = join(realpathSync(dirname(resolve(values.dest))), resolve(values.dest).split(sep).at(-1));
  requireValue(dest !== worktree && !dest.startsWith(worktree + sep), 'Use a private output directory outside the repository.');
  mkdirSync(dest, { mode: 0o700 });
  writeFileSync(join(dest, 'bank-private.json'), JSON.stringify(bank), { mode: 0o600, flag: 'wx' });
  for (const [path, data] of assets) {
    const file = join(dest, path);
    mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
    writeFileSync(file, data, { mode: 0o600, flag: 'wx' });
  }
  console.log(JSON.stringify({ exams: bank.exams.length, activeFamilies: bank.study.exams.length, newAssets: assets.size }));
}
