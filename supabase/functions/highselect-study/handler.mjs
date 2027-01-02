import { selectStudy, selectStudyEntry, studyFamily } from '../highselect-exams/study.mjs';
import { responseContext, downloadStudyAsset } from '../highselect-exams/storage-assets-core.mjs';

const attemptId = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

// The transfer paper service uses the same student session, but owns only these four editions.
const transferId = /^dp-11-[as]-(?:transfer|entry)-(?:r04|final)$/;

export function createStudyHandler({ db, pack, readExamAPI, readTransferGrants, readBundledStudy }) {
  return async request => {
    const ctx = responseContext(request);
    if (!ctx.originAllowed) return ctx.fail('origin_not_allowed');
    if (request.method === 'OPTIONS') return new Response(null, {status:204, headers:ctx.headers});
    const query = new URL(request.url).searchParams;
    if (request.method !== 'GET' || query.get('action') !== 'study') return ctx.fail('route_not_found',404);
    const authorization = request.headers.get('authorization');
    if (!/^Bearer [a-f0-9]{64}$/.test(authorization || '')) return ctx.fail('login_required',401);
    const attempt = query.get('attempt');
    if (query.has('attempt') && !attemptId.test(attempt || '')) return ctx.fail('attempt_invalid',400);
    const detail = query.has('exam') || query.has('number');
    const examId = query.get('exam') || '', digits = query.get('number') || '';
    if (detail && (!/^[a-z0-9][a-z0-9-]{0,99}$/.test(examId) || !/^\d{1,3}$/.test(digits))) return ctx.fail('study_item_not_found',404);
    try {
      const grants = await readExamAPI({action:'exams'},authorization);
      if (!grants.ok) return grants.status===401 ? ctx.fail('login_required',401) : ctx.fail('study_unavailable',503);
      const {exams} = await grants.json();
      if (!Array.isArray(exams)) return ctx.fail('study_unavailable',503);
      let report = null;
      if (attempt) {
        const saved = await readExamAPI({action:'attempt',id:attempt},authorization);
        if (saved.status===401) return ctx.fail('login_required',401);
        if (saved.status===404) return ctx.fail('attempt_not_found',404);
        if (!saved.ok) return ctx.fail('study_unavailable',503);
        const result = await saved.json();
        if (!result.exam_id || result.report?.exam?.id !== result.exam_id || !Array.isArray(result.report.items)) {
          return ctx.fail('attempt_not_found',404);
        }
        report = result.report;
      }
      const target = report?.exam.id || examId;
      const granted = new Set(exams.map(exam => exam.id));
      if (readTransferGrants && (!target || (transferId.test(target) && !granted.has(target)))) {
        try {
          const response = await readTransferGrants(authorization);
          if (!response.ok) throw new Error('transfer_grants_unavailable');
          const extra = (await response.json()).exams;
          if (!Array.isArray(extra)) throw new Error('invalid_transfer_grants');
          for (const exam of extra) {
            if (!transferId.test(exam?.id) || granted.has(exam.id) || !exam.version) continue;
            exams.push(exam);
            granted.add(exam.id);
          }
        } catch {
          // A secondary outage must not make unrelated study sessions unavailable.
          if (target) return ctx.fail('study_unavailable',503);
        }
      }
      if (report && !granted.has(report.exam.id)) return ctx.fail('attempt_not_found',404);
      if (!detail) return ctx.json(selectStudy(pack,exams,report));
      const match = selectStudyEntry(pack,exams,report,{examId,number:Number(digits)});
      if (!match?.source.asset) return ctx.fail('study_item_not_found',404);
      const bundled = readBundledStudy && /^dp-11-[as]-entry-(?:r04|final)$/.test(examId)
        ? readBundledStudy(examId,match.source.asset.sha256) : undefined;
      const bytes = bundled === undefined
        ? await downloadStudyAsset(db,examId,match.source.asset)
        : new TextEncoder().encode(bundled);
      if (bundled !== undefined) {
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
        const digest = Array.from(hash,x => x.toString(16).padStart(2,'0')).join('');
        if (digest !== match.source.asset.sha256 || bytes.length !== match.source.asset.bytes)
          return ctx.fail('study_unavailable',503);
      }
      const family = studyFamily(match.item,JSON.parse(new TextDecoder().decode(bytes)));
      return family ? ctx.json({family}) : ctx.fail('study_unavailable',503);
    } catch {
      return ctx.fail('study_unavailable',503);
    }
  };
}
