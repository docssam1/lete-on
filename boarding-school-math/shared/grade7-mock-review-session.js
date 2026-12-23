(function (root) {
  "use strict";
  const forms = {
    "7.NS.A": { examId: "gfield-grade7-ns-a-mock-v1", version: "2026-11-03-v1", prefix: "ns-a-m", count: 14 },
    "7.RP.A": { examId: "gfield-grade7-rp-a-mock-v1", version: "2026-11-04-v1", prefix: "rp-a-m", count: 14 },
    "7.SP.C": { examId: "gfield-grade7-sp-c-mock-v1", version: "2026-12-13-v2", prefix: "sp-c-m", count: 8 },
    "7.SP.A": { examId: "gfield-grade7-sp-a-mock-v1", version: "2026-12-13-v1", prefix: "sp-a-m", count: 8 },
    "7.SP.B": { examId: "gfield-grade7-sp-b-mock-v1", version: "2026-12-13-v1", prefix: "sp-b-m", count: 8 },
    "7.SP.C.models": { examId: "gfield-grade7-sp-c-models-mock-v1", version: "2026-12-13-v1", prefix: "sp-cm-m", count: 8 },
    "7.EE.A": { examId: "gfield-grade7-ee-a-mock-v1", version: "2026-12-13-v1", prefix: "ee-a-m", count: 8 },
    "7.EE.B": { examId: "gfield-grade7-ee-b-mock-v1", version: "2026-12-13-v1", prefix: "ee-b-m", count: 8 },
    "7.G.A": { examId: "gfield-grade7-g-a-mock-v1", version: "2026-12-13-v1", prefix: "g-a-m", count: 8 },
    "7.G.B": { examId: "gfield-grade7-g-b-mock-v1", version: "2026-12-13-v1", prefix: "g-b-m", count: 8 }
  };
  const attemptKey = examId => `gfield:unit-mock:v1:${examId}`;
  const attemptIdPattern = /^[a-f\d-]{8,40}$/;
  function scope(cluster, attemptId) {
    if (!Object.hasOwn(forms, cluster) || !attemptIdPattern.test(attemptId || "")) return null;
    const form = forms[cluster];
    return { key: attemptKey(form.examId), version: form.version };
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
  function readAttemptPointer(storage, cluster, nowMs = Date.now()) {
    if (!Object.hasOwn(forms, cluster)) return null;
    const form = forms[cluster];
    try {
      const stored = JSON.parse(storage.getItem(attemptKey(form.examId)) || "null");
      if (!stored || typeof stored.id !== "string" || !attemptIdPattern.test(stored.id) || stored.formVersion !== form.version) return null;
      const itemIdPattern = new RegExp("^" + form.prefix + "[0-9]{2}$");
      const validAnswers = Array.isArray(stored.answers) && stored.answers.length <= form.count && stored.answers.every(pair =>
        Array.isArray(pair) && pair.length === 2 && typeof pair[0] === "string" &&
        itemIdPattern.test(pair[0]) &&
        Number(pair[0].slice(-2)) >= 1 && Number(pair[0].slice(-2)) <= form.count &&
        Number.isInteger(pair[1]) && pair[1] >= 0 && pair[1] < 4
      ) && new Set(stored.answers.map(pair => pair[0])).size === stored.answers.length;
      if (!validAnswers) return null;
      if (stored.stage === "active") {
        if (stored.deadline !== null && (!Number.isSafeInteger(stored.deadline) || stored.deadline <= 0)) return null;
        return { id: stored.id, stage: stored.deadline !== null && stored.deadline <= nowMs ? "submitted" : "active" };
      }
      if (stored.stage !== "submitted" && stored.stage !== undefined) return null;
      if (typeof stored.timeExpired !== "boolean" || typeof stored.savedSummary !== "boolean") return null;
      return { id: stored.id, stage: "submitted" };
    } catch (_error) { return null; }
  }
  const api = Object.freeze({ readReviewed, markReviewed, isSubmittedAttempt, readAttemptPointer });
  if (root) root.GFIELDGrade7MockReviewSession = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof window === "undefined" ? globalThis : window);
