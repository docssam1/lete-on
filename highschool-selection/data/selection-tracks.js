(function (root) {
  "use strict";

  const trackDefinitions = [
    {
      id: "high-selection",
      label: "고등과정 선발",
      targetStage: "high",
      admissionKind: "selection",
      aliases: []
    },
    {
      id: "middle-entry",
      label: "중등 시작·입학",
      targetStage: "middle",
      admissionKind: "entry",
      aliases: ["start"]
    },
    {
      id: "middle-transfer",
      label: "중등 편입",
      targetStage: "middle",
      admissionKind: "transfer",
      aliases: []
    },
    {
      id: "middle11-transfer",
      label: "중1-1 편입 연습",
      targetStage: "middle",
      admissionKind: "transfer",
      aliases: []
    },
    {
      id: "common-math-entry",
      label: "공통수학 입학",
      targetStage: "high",
      admissionKind: "entry",
      aliases: []
    },
    {
      id: "high-advance",
      label: "고등선행 입학",
      targetStage: "high",
      admissionKind: "advance-entry",
      aliases: []
    },
    {
      id: "high-transfer",
      label: "고등과정 편입",
      targetStage: "high",
      admissionKind: "transfer",
      aliases: []
    }
  ];

  // A program can offer several tracks. The program code identifies the
  // operator; trackId identifies the admission purpose and is never prefixed
  // with an operator code.
  const programTrackBindings = [
    {
      id: "SH:high-selection",
      programCode: "SH",
      trackId: "high-selection",
      scopeKey: "middle-cumulative",
      scopeLabel: "중등 누적",
      evidenceStatus: "observed",
      evidenceRefs: ["EXAM:sh-selection-r01"]
    },
    {
      id: "DP:middle-entry",
      programCode: "DP",
      trackId: "middle-entry",
      scopeKey: "elementary-cumulative",
      scopeLabel: "중1 과정 입학 · 초5-1~초6-2 누적",
      evidenceStatus: "observed",
      evidenceRefs: ["PUBLIC:DP-SEOCHO-ENTRY-2026-09", "OBSERVATION:DP-MIDDLE-ENTRY"]
    },
    {
      id: "DP:middle-transfer",
      programCode: "DP",
      trackId: "middle-transfer",
      scopeKey: "middle1-1-to-linear-function",
      scopeLabel: "중1-1~중2-1 전 범위(일차함수까지)",
      scopeKind: "terminal-unit",
      terminalUnit: { course: "중2-1", unit: "일차함수" },
      evidenceStatus: "observed",
      evidenceRefs: ["USER:DP-MIDDLE-CLASS-SCOPE-2026-08-27"]
    },
    {
      id: "DP:middle11-transfer",
      programCode: "DP",
      trackId: "middle11-transfer",
      scopeKey: "middle1-1-practice",
      scopeLabel: "연습 범위 · 중1-1 소인수분해~일차방정식 활용 · S형 3회는 정비례·반비례 포함",
      evidenceStatus: "verified",
      evidenceRefs: ["EXAM:dp-11-a-transfer-r02", "EXAM:dp-11-s-transfer-r02", "EXAM:dp-11-a-transfer-r03", "EXAM:dp-11-s-transfer-r03"]
    },
    {
      id: "DP:common-math-entry",
      programCode: "DP",
      trackId: "common-math-entry",
      scopeKey: "middle2-1-to-middle3-2",
      scopeLabel: "중2-1~중3-2",
      evidenceStatus: "verified",
      evidenceRefs: ["PUBLIC:DP-DAECHI-DEC-2026-OFFICIAL"]
    },
    {
      id: "WM:middle-entry",
      programCode: "WM",
      trackId: "middle-entry",
      scopeKey: "middle1-algebra-geometry-no-statistics",
      scopeLabel: "중1 대수·기하 누적 · 통계 제외",
      evidenceStatus: "verified",
      evidenceRefs: ["PUBLIC:WM-M21-OCT-2026-OFFICIAL"]
    },
    {
      id: "WM:common-math-entry",
      programCode: "WM",
      trackId: "common-math-entry",
      scopeKey: "middle-algebra-geometry",
      scopeLabel: "중등 대수·기하 누적",
      evidenceStatus: "verified",
      evidenceRefs: ["PUBLIC:WM-CM1-DEC-2026-OFFICIAL"]
    },
    {
      id: "ED:middle-entry",
      programCode: "ED",
      trackId: "middle-entry",
      scopeKey: "elementary-cumulative",
      scopeLabel: "중1 입학 선수 과정",
      evidenceStatus: "observed",
      evidenceRefs: ["OBSERVATION:ED-MIDDLE-ENTRY"]
    },
    {
      id: "ED:common-math-entry",
      programCode: "ED",
      trackId: "common-math-entry",
      scopeKey: "middle-semester-cumulative",
      scopeLabel: "공통수학1 기본반 입반 · 중2·중3 전 과정 · 대수 20 + 기하 10",
      evidenceStatus: "verified",
      evidenceRefs: ["EXAM:ed-high-advance-entry"]
    },
    {
      id: "DG:high-advance",
      programCode: "DG",
      trackId: "high-advance",
      scopeKey: "middle-common-math-mixed",
      scopeLabel: "대치 2027 예비고1 · 공통수학1 + 공통수학2 전 범위",
      evidenceStatus: "verified",
      evidenceRefs: ["PUBLIC:DG-DAECHI-PREHIGH-2027-OFFICIAL"]
    },
    {
      id: "SM:common-math-entry",
      programCode: "SM",
      trackId: "common-math-entry",
      scopeKey: "course-specific-scope",
      scopeLabel: "공통수학 과정별 확인 범위",
      evidenceStatus: "needs-review",
      evidenceRefs: []
    }
  ];

  // These assignments preserve every existing public exam ID. They add a
  // neutral track join without changing catalog.js or its legacy track label.
  const examTrackAssignments = [
    { examId: "sh-selection-r01", programCode: "SH", trackId: "high-selection" },
    { examId: "dp-middle1-entry", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-common1-entry", programCode: "DP", trackId: "common-math-entry" },
    { examId: "dp-middle2-2-transfer", programCode: "DP", trackId: "middle-transfer" },
    { examId: "dp-common1-entry-202405", programCode: "DP", trackId: "common-math-entry" },
    { examId: "wm-middle21-basic-entry-r01", programCode: "WM", trackId: "middle-entry" },
    { examId: "wm-algebra-geometry-diagnostic", programCode: "WM", trackId: "common-math-entry" },
    { examId: "ed-middle1-entry", programCode: "ED", trackId: "middle-entry" },
    { examId: "ed-high-advance-entry", programCode: "ED", trackId: "common-math-entry" },
    { examId: "dg-entry-common", programCode: "DG", trackId: "high-advance" },
    {
      examId: "sm-common1-entry",
      programCode: "SM",
      trackId: "common-math-entry",
      scopeKey: "middle2-2-to-middle3-2",
      scopeLabel: "중2-2·중3-1·중3-2 · 자체 연습 구성",
      evidenceStatus: "verified",
      evidenceRefs: ["PUBLIC:SM-CM1-ENTRY-2026"]
    },
    { examId: "sm-common2-basic-r01", programCode: "SM", trackId: "common-math-entry", scopeKey: "common-math-sample", scopeLabel: "공통수학2 샘플 1회 범위" },
    { examId: "sm-common2-basic-r02", programCode: "SM", trackId: "common-math-entry", scopeKey: "common-math-sample", scopeLabel: "공통수학2 샘플 2회 범위" },
    { examId: "sm-common2-basic-r03", programCode: "SM", trackId: "common-math-entry", scopeKey: "common-math-sample", scopeLabel: "공통수학2 샘플 3회 범위" },
    { examId: "dp-11-a-entry-r01", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-s-entry-r01", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-a-transfer-r02", programCode: "DP", trackId: "middle11-transfer" },
    { examId: "dp-11-s-transfer-r02", programCode: "DP", trackId: "middle11-transfer" },
    { examId: "dp-11-a-transfer-r03", programCode: "DP", trackId: "middle11-transfer" },
    { examId: "dp-11-s-transfer-r03", programCode: "DP", trackId: "middle11-transfer" },
    { examId: "dp-11-a-entry-r02", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-s-entry-r02", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-a-entry-r03", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-s-entry-r03", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-a-entry-r04", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-a-entry-final", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-s-entry-r04", programCode: "DP", trackId: "middle-entry" },
    { examId: "dp-11-s-entry-final", programCode: "DP", trackId: "middle-entry" },
  ];

  function getTrack(trackId) {
    return trackDefinitions.find(track => track.id === trackId) || null;
  }

  function getProgramTracks(programCode) {
    return programTrackBindings.filter(binding => binding.programCode === programCode);
  }

  function resolveExamTrack(examId) {
    const assignment = examTrackAssignments.find(item => item.examId === examId);
    if (!assignment) return null;
    const binding = programTrackBindings.find(binding => (
      binding.programCode === assignment.programCode &&
      binding.trackId === assignment.trackId
    )) || null;
    const resolvedBinding = binding && assignment.scopeKey ? Object.assign({}, binding, {
      scopeKey: assignment.scopeKey,
      scopeLabel: assignment.scopeLabel || binding.scopeLabel,
      evidenceStatus: assignment.evidenceStatus || binding.evidenceStatus,
      evidenceRefs: assignment.evidenceRefs || binding.evidenceRefs
    }) : binding;
    return {
      assignment,
      track: getTrack(assignment.trackId),
      binding: resolvedBinding
    };
  }

  const api = {
    schemaVersion: 1,
    updatedAt: "2026-11-03",
    evidenceStatuses: ["verified", "observed", "needs-review"],
    trackDefinitions,
    programTrackBindings,
    examTrackAssignments,
    getTrack,
    getProgramTracks,
    resolveExamTrack
  };
  root.SELECTION_TRACK_CATALOG = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
