import { selectStudy, selectStudyEntry, studyFamily } from '../highselect-exams/study.mjs';
import { responseContext, downloadStudyAsset } from '../highselect-exams/storage-assets-core.mjs';

const attemptId = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

export function createStudyHandler({ db, pack, readExamAPI }) {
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
        if (result.report?.exam?.id !== result.exam_id || !Array.isArray(result.report.items) || !exams.some(exam=>exam.id===result.exam_id)) {
          return ctx.fail('attempt_not_found',404);
        }
        report = result.report;
      }
      if (!detail) return ctx.json(selectStudy(pack,exams,report));
      const match = selectStudyEntry(pack,exams,report,{examId,number:Number(digits)});
      if (!match?.source.asset) return ctx.fail('study_item_not_found',404);
      const bytes = await downloadStudyAsset(db,examId,match.source.asset);
      const family = studyFamily(match.item,JSON.parse(new TextDecoder().decode(bytes)));
      return family ? ctx.json({family}) : ctx.fail('study_unavailable',503);
    } catch {
      return ctx.fail('study_unavailable',503);
    }
  };
}
