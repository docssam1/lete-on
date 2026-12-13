(function (root) {
  "use strict";
  const forms = {
    "7.NS.A": { examId: "gfield-grade7-ns-a-mock-v1", version: "2026-11-03-v1" },
    "7.RP.A": { examId: "gfield-grade7-rp-a-mock-v1", version: "2026-11-04-v1" },
    "7.SP.C": { examId: "gfield-grade7-sp-c-mock-v1", version: "2026-12-13-v2" },
    "7.SP.A": { examId: "gfield-grade7-sp-a-mock-v1", version: "2026-12-13-v1" },
    "7.SP.B": { examId: "gfield-grade7-sp-b-mock-v1", version: "2026-12-13-v1" },
    "7.SP.C.models": { examId: "gfield-grade7-sp-c-models-mock-v1", version: "2026-12-13-v1" },
    "7.EE.A": { examId: "gfield-grade7-ee-a-mock-v1", version: "2026-12-13-v1" },
    "7.EE.B": { examId: "gfield-grade7-ee-b-mock-v1", version: "2026-12-13-v1" },
    "7.G.A": { examId: "gfield-grade7-g-a-mock-v1", version: "2026-12-13-v1" },
    "7.G.B": { examId: "gfield-grade7-g-b-mock-v1", version: "2026-12-13-v1" }
  };
  function scope(cluster, attemptId) {
    if (!Object.hasOwn(forms, cluster) || !/^[a-f\d-]{8,40}$/.test(attemptId || "")) return null;
    const form = forms[cluster];
    return { key: `gfield:unit-mock:v1:${form.examId}`, version: form.version };
  }
  function read(storage, target, attemptId) {
    const stored = JSON.parse(storage.getItem(target.key) || "null");
    return stored?.id === attemptId && stored.formVersion === target.version && Array.isArray(stored.answers) &&
      (stored.stage === "submitted" || stored.stage === undefined) &&
      typeof stored.timeExpired === "boolean" && typeof stored.savedSummary === "boolean" ? stored : null;
  }
  function reviewed(stored, targetIds) {
    const allowed = new Set(Object.values(targetIds));
    const ids = Array.isArray(stored?.reviewedPracticeIds) ? stored.reviewedPracticeIds : [];
    return [...new Set(ids.filter(id => allowed.has(id)))];
  }
  function readReviewed(storage, cluster, attemptId, targetIds) {
    const target = scope(cluster, attemptId);
    if (!target || !targetIds) return [];
    try { return reviewed(read(storage, target, attemptId), targetIds); }
    catch (_error) { return []; }
  }
  function isSubmittedAttempt(storage, cluster, attemptId) {
    const target = scope(cluster, attemptId);
    if (!target) return false;
    try { return Boolean(read(storage, target, attemptId)); }
    catch (_error) { return false; }
  }
  function markReviewed(storage, cluster, attemptId, targetIds, questionId) {
    const target = scope(cluster, attemptId);
    if (!target || !targetIds || !Object.hasOwn(targetIds, questionId)) return false;
    try {
      const stored = read(storage, target, attemptId);
      if (!stored) return false;
      const completed = reviewed(stored, targetIds);
      const practiceId = targetIds[questionId];
      if (!completed.includes(practiceId)) {
        stored.reviewedPracticeIds = [...completed, practiceId];
        storage.setItem(target.key, JSON.stringify(stored));
      }
      return true;
    } catch (_error) { return false; }
  }
  const api = Object.freeze({ readReviewed, markReviewed, isSubmittedAttempt });
  if (root) root.GFIELDGrade7MockReviewSession = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof window === "undefined" ? globalThis : window);
