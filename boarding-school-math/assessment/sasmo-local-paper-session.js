(function (root, factory) {
  const catalog = typeof module === "object" && module.exports
    ? require("../competition/sasmo-mock-catalog.js") : root.GFIELDSASMOMockCatalog;
  const api = factory(catalog);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDSASMOLocalPaperSession = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (catalog) {
  "use strict";

  const PACK_SCHEMA_VERSION = "gfield-private-sasmo-diagnostic-v2";
  const EVIDENCE_SCHEMA_VERSION = "gfield-competition-evidence-v6";
  const REVIEW_QUEUE_EVIDENCE_SCHEMA_VERSION = "gfield-competition-evidence-v7";
  const REPORT_SCHEMA_VERSION = "gfield-sasmo-local-paper-report-v6";
  const FORM_ID = "sasmo-2019-g6-baseline-a";
  const REVIEW_QUEUE_FORM_IDS = Object.freeze(["sasmo-2020-g6-local-a", "sasmo-2023-g6-local-a"]);
  const ITEM_COUNT = 25;
  // All 25 printed-key outcomes remain in the historical score. Q9 has a
  // language-determinacy issue, Q15 has a source-rule determinacy issue,
  // Q19's finite sequence does not determine one rule, and Q21 does not state
  // whether zero is excluded from "whole numbers". None of the four may
  // influence domain diagnosis or prescription.
  const DIAGNOSTIC_EXCLUDED_QUESTION_NUMBERS = Object.freeze([9, 15, 19, 21]);
  const SCORE_ONLY_QUESTION_NUMBERS = Object.freeze([19]);
  const REVIEW_REQUIRED_QUESTION_NUMBERS = Object.freeze([9, 15, 21]);
  const DIAGNOSTIC_REASON_CODES = Object.freeze({ 9: "language-determinacy-review", 15: "nonunique-rule", 19: "nonunique-rule", 21: "whole-number-zero-scope-review" });
  const AXIS_IDS = Object.freeze([
    "number-operations", "patterns-algebra", "geometry-spatial",
    "combinatorics-logic", "data-probability", "problem-solving-strategies"
  ]);
  const RESPONSE_TYPES = Object.freeze(["multiple-choice", "numeric-exact"]);
  const ERROR_TYPE_IDS = Object.freeze([
    "prerequisite-gap", "conceptual-misunderstanding", "procedure-error", "representation-error",
    "reasoning-error", "careless-error", "time-management"
  ]);
  const OUTCOME_POINTS_KEYS = Object.freeze({
    correct: "correctPoints",
    incorrect: "incorrectPoints",
    blank: "blankPoints"
  });

  function fail(code) {
    const error = new Error(code);
    error.code = code;
    throw error;
  }
  function record(value) { return Boolean(value) && typeof value === "object" && !Array.isArray(value); }
  function text(value) { return typeof value === "string" && value.trim() === value && value.length > 0; }
  function onlyKeys(value, allowed, code) {
    if (!record(value) || Object.keys(value).some(function (key) { return !allowed.includes(key); })) fail(code);
  }
  function dense(value, expected, code) {
    if (!Array.isArray(value) || value.length !== expected) fail(code);
    for (let index = 0; index < value.length; index += 1) {
      if (!Object.prototype.hasOwnProperty.call(value, index)) fail(code);
    }
    return value;
  }
  function normalizedRational(value) {
    if (typeof value !== "string") return null;
    const match = /^([+-]?\d+)(?:\/(\d+))?$/.exec(value.trim());
    if (!match) return null;
    let numerator;
    let denominator;
    try {
      numerator = BigInt(match[1]);
      denominator = BigInt(match[2] || "1");
      if (denominator === 0n) return null;
    } catch (error) {
      return null;
    }
    function gcd(left, right) {
      let a = left < 0n ? -left : left;
      let b = right < 0n ? -right : right;
      while (b) { const next = a % b; a = b; b = next; }
      return a || 1n;
    }
    const divisor = gcd(numerator, denominator);
    const sign = denominator < 0n ? -1n : 1n;
    return `${(numerator / divisor) * sign}/${(denominator / divisor) * sign}`;
  }

  function validatePaper(paper) {
    onlyKeys(paper, ["programId", "year", "levelId", "sourceType", "sourcePageUrl", "sourceFingerprintSha256", "rightsState"], "PAPER_SHAPE_INVALID");
    const form = paper.programId === "sasmo" && catalog?.availableFor(paper.levelId).find(row => row.year === paper.year);
    if (!form || paper.levelId !== "G6") fail("PAPER_NOT_SUPPORTED");
    const sourceType = form.year === 2019 ? "third-party-public-reference" : "verified-private-reference";
    if (paper.sourceType !== sourceType || paper.rightsState !== "private-reference-only") fail("PAPER_RIGHTS_INVALID");
    if (!text(paper.sourcePageUrl) || !/^https:\/\//.test(paper.sourcePageUrl)) fail("PAPER_SOURCE_INVALID");
    if (!/^[a-f0-9]{64}$/.test(paper.sourceFingerprintSha256)) fail("PAPER_FINGERPRINT_INVALID");
    if (paper.sourceFingerprintSha256 !== form.sourceFingerprintSha256) fail("PAPER_SOURCE_MISMATCH");
    return form;
  }

  function validateItem(item, index, year) {
    const number = index + 1;
    onlyKeys(item, ["itemId", "sourceLocator", "axisId", "skillId", "responseType", "primaryErrorType", "answerProof", "privateScoring"], "ITEM_SHAPE_INVALID");
    if (item.itemId !== `sasmo-${year}-g6-q${String(number).padStart(2, "0")}`) fail("ITEM_ID_INVALID");
    if (!text(item.sourceLocator) || !AXIS_IDS.includes(item.axisId) || !text(item.skillId) || !ERROR_TYPE_IDS.includes(item.primaryErrorType)) fail("ITEM_METADATA_INVALID");
    if (!RESPONSE_TYPES.includes(item.responseType)) fail("ITEM_RESPONSE_INVALID");
    if ((number <= 15 && item.responseType !== "multiple-choice") || (number > 15 && item.responseType !== "numeric-exact")) fail("ITEM_SECTION_RESPONSE_INVALID");
    if (year === 2020) {
      const details = catalog.roundInfo(year);
      onlyKeys(item.answerProof, ["answerProof", "publishedSolutionLocator"], "ANSWER_PROOF_SHAPE_INVALID");
      if (item.answerProof.answerProof !== "publisher-solution-transcription" ||
          item.answerProof.publishedSolutionLocator !== `p. ${details.solutionPages[index]}, Q${number}` ||
          item.sourceLocator !== `p. ${details.questionPages[index]}, Q${number}`) fail("ANSWER_PROOF_UNVERIFIED");
    } else if (year === 2023) {
      onlyKeys(item.answerProof, ["answerProof", "printedKeyLocator", "correctionVerified"], "ANSWER_PROOF_SHAPE_INVALID");
      if (item.answerProof.answerProof !== "printed-key-transcription" || !text(item.answerProof.printedKeyLocator) || item.answerProof.correctionVerified !== (number === 22)) fail("ANSWER_PROOF_UNVERIFIED");
    } else {
      onlyKeys(item.answerProof, ["answerProof", "publishedSolutionLocator", "independentSolveMethod", "independentSolveConfirmed"], "ANSWER_PROOF_SHAPE_INVALID");
      if (item.answerProof.answerProof !== "published-solution-plus-independent" || !text(item.answerProof.publishedSolutionLocator) || !text(item.answerProof.independentSolveMethod) || item.answerProof.independentSolveConfirmed !== true) fail("ANSWER_PROOF_UNVERIFIED");
    }
    onlyKeys(item.privateScoring, ["answerKind", "answerValue"], "PRIVATE_SCORING_SHAPE_INVALID");
    if (!text(item.privateScoring.answerValue)) fail("PRIVATE_SCORING_INVALID");
    if (item.responseType === "multiple-choice" && (item.privateScoring.answerKind !== "option-id" || !/^[A-E]$/.test(item.privateScoring.answerValue))) fail("PRIVATE_SCORING_INVALID");
    if (item.responseType === "numeric-exact" && (item.privateScoring.answerKind !== "numeric-exact" || !normalizedRational(item.privateScoring.answerValue))) fail("PRIVATE_SCORING_INVALID");
  }

  function validatePack(pack) {
    onlyKeys(pack, ["schemaVersion", "paper", "items"], "PACK_SHAPE_INVALID");
    if (pack.schemaVersion !== PACK_SCHEMA_VERSION) fail("PACK_SCHEMA_INVALID");
    const form = validatePaper(pack.paper);
    dense(pack.items, ITEM_COUNT, "PAPER_ITEM_COUNT_INVALID").forEach((item, index) => validateItem(item, index, form.year));
    if (new Set(pack.items.map(function (item) { return item.itemId; })).size !== ITEM_COUNT) fail("ITEM_IDS_DUPLICATE");
    return Object.freeze({ valid: true, formId: form.formId, year: form.year, levelId: "G6", itemCount: ITEM_COUNT, sourceFingerprintSha256: pack.paper.sourceFingerprintSha256 });
  }

  function normalizeResponses(responses) {
    return Object.freeze(dense(responses, ITEM_COUNT, "RESPONSES_INVALID").map(function (value, index) {
      if (typeof value !== "string") fail("RESPONSE_VALUE_INVALID");
      const normalized = value.trim();
      if (index < 15 && normalized && !/^[A-Ea-e]$/.test(normalized)) fail("RESPONSE_VALUE_INVALID");
      if (index >= 15 && normalized && !normalizedRational(normalized)) fail("RESPONSE_VALUE_INVALID");
      return index < 15 ? normalized.toUpperCase() : normalized;
    }));
  }

  function outcomeFor(item, response) {
    if (!response) return "blank";
    if (item.privateScoring.answerKind === "option-id") return response === item.privateScoring.answerValue ? "correct" : "incorrect";
    return normalizedRational(response) === normalizedRational(item.privateScoring.answerValue) ? "correct" : "incorrect";
  }

  function buildQuestionEvidence(form, packItems, outcomes) {
    dense(packItems, ITEM_COUNT, "QUESTION_EVIDENCE_ITEMS_INVALID");
    dense(outcomes, ITEM_COUNT, "QUESTION_EVIDENCE_OUTCOMES_INVALID");
    const evidence = form.items.map(function (item, index) {
      const outcome = outcomes[index] && outcomes[index].outcome;
      if (!OUTCOME_POINTS_KEYS[outcome]) fail("QUESTION_EVIDENCE_OUTCOME_INVALID");
      const section = form.sections.find(function (entry) {
        return item.questionNumber >= entry.firstQuestionNumber && item.questionNumber < entry.firstQuestionNumber + entry.itemCount;
      });
      if (!section) fail("QUESTION_EVIDENCE_SECTION_MISSING");
      const historical = form.year === 2019;
      const reviewRequired = historical && REVIEW_REQUIRED_QUESTION_NUMBERS.includes(item.questionNumber);
      const scoreOnly = historical && SCORE_ONLY_QUESTION_NUMBERS.includes(item.questionNumber);
      const diagnosticEligibility = reviewRequired ? "review-required" : scoreOnly ? "score-only" : "eligible";
      return Object.freeze({
        questionNumber: item.questionNumber,
        sectionId: section.id,
        responseType: packItems[index].responseType,
        pointsPossible: section.correctPoints,
        pointsEarned: section[OUTCOME_POINTS_KEYS[outcome]],
        axisId: item.axisId,
        skillId: item.skillId,
        outcome,
        diagnosticUse: diagnosticEligibility === "eligible",
        diagnosticEligibility,
        diagnosticReasonCode: historical ? DIAGNOSTIC_REASON_CODES[item.questionNumber] || null : null,
        reviewCommentCode: diagnosticEligibility !== "eligible"
          ? "diagnostic-exclusion"
          : outcome === "correct"
            ? "explain-strategy"
            : outcome === "incorrect"
              ? "locate-first-divergence"
              : "identify-starting-barrier",
        workReviewRequired: reviewRequired || outcome !== "correct"
      });
    });
    return Object.freeze(evidence);
  }

  function answerSafeEvidence(analysis, questionEvidence) {
    const historical = analysis.form.year === 2019;
    const queueEnabled = historical || REVIEW_QUEUE_FORM_IDS.includes(analysis.form.formId);
    const reviewQueue = queueEnabled ? questionEvidence.filter(function (item) {
      return item.outcome !== "correct";
    }).map(function (item) {
      return Object.freeze({
        questionNumber: item.questionNumber,
        sectionId: item.sectionId,
        outcome: item.outcome,
        pointsEarned: item.pointsEarned,
        diagnosticEligibility: item.diagnosticEligibility,
        reviewCommentCode: item.reviewCommentCode
      });
    }) : null;
    const evidence = {
      schemaVersion: historical ? EVIDENCE_SCHEMA_VERSION : queueEnabled ? REVIEW_QUEUE_EVIDENCE_SCHEMA_VERSION : "gfield-competition-evidence-v1",
      programId: "sasmo",
      formId: analysis.form.formId,
      formVersion: analysis.form.formVersion,
      year: analysis.form.year,
      levelId: analysis.form.levelId,
      comparisonKey: analysis.form.comparisonKey,
      scoringFingerprintSha256: analysis.form.scoringFingerprintSha256,
      sourceFingerprintSha256: analysis.form.sourceFingerprintSha256,
      sourceState: analysis.form.sourceState,
      verifiedRealPaper: true,
      officialAwardPrediction: false,
      score: {
        rawScore: analysis.score.rawScore,
        maxScore: analysis.score.maxScore,
        percentOfMax: analysis.score.percentOfMax,
        correct: analysis.score.correct,
        incorrect: analysis.score.incorrect,
        blank: analysis.score.blank
      },
      axes: analysis.axes.map(function (axis) {
        return {
          axisId: axis.axisId,
          itemCount: axis.itemCount,
          correct: axis.correct,
          incorrect: axis.incorrect,
          blank: axis.blank,
          percentage: axis.percentage,
          evidenceState: axis.evidenceState
        };
      }),
      diagnosticAxes: analysis.diagnostic.axes.map(function (axis) {
        return {
          axisId: axis.axisId,
          itemCount: axis.itemCount,
          correct: axis.correct,
          incorrect: axis.incorrect,
          blank: axis.blank,
          percentage: axis.percentage,
          evidenceState: axis.evidenceState
        };
      }),
      diagnosticExcludedQuestionNumbers: analysis.diagnostic.diagnosticExcludedQuestionNumbers.slice(),
      scoreOnlyQuestionNumbers: historical ? SCORE_ONLY_QUESTION_NUMBERS.slice() : [],
      reviewRequiredQuestionNumbers: historical ? REVIEW_REQUIRED_QUESTION_NUMBERS.slice() : [],
      // A neutral first-attempt queue only. It deliberately excludes answers,
      // answer keys, taxonomy labels, error types, and source locators.
      ...(queueEnabled ? { reviewQueue } : {}),
      // The 2019 paper's primary-axis mapping is still under curriculum review.
      // Preserve per-axis observations, but never turn them into prescriptions.
      strengths: [],
      weaknesses: [],
      priorityAxis: null,
      readinessBand: analysis.readiness.band.id,
      prediction: {
        state: analysis.prediction.state,
        officialAwardPrediction: false,
        expectedNextScoreRange: Array.isArray(analysis.prediction.expectedNextScoreRange) ? analysis.prediction.expectedNextScoreRange.slice() : null,
        confidence: analysis.prediction.confidence || null
      },
      recordedAt: new Date().toISOString()
    };
    const serialized = JSON.stringify(evidence);
    if (/answerValue|sourceLocator|publishedSolutionLocator|privateScoring|sourcePageUrl/.test(serialized)) fail("ANSWER_SAFE_EXPORT_FAILED");
    return Object.freeze(evidence);
  }

  function analyze(pack, responses, dependencies, options) {
    const paper = validatePack(pack);
    const normalized = normalizeResponses(responses);
    const catalog = dependencies && dependencies.catalog;
    const readiness = dependencies && dependencies.readiness;
    if (!catalog || !readiness || typeof catalog.getForm !== "function" || typeof readiness.analyzeAttempt !== "function") fail("DEPENDENCIES_MISSING");
    const form = catalog.getForm(paper.formId);
    if (!form) fail("FORM_CATALOG_NOT_READY");
    if (form.sourceFingerprintSha256 !== pack.paper.sourceFingerprintSha256) fail("FORM_SOURCE_MISMATCH");
    pack.items.forEach(function (item, index) {
      if (!form.items[index] || item.axisId !== form.items[index].axisId || item.skillId !== form.items[index].skillId) fail("FORM_TAXONOMY_MISMATCH");
    });
    const attempt = {
      formId: form.formId,
      outcomes: pack.items.map(function (item, index) { return { questionNumber: index + 1, outcome: outcomeFor(item, normalized[index]) }; })
    };
    const settings = options || {};
    const policy = settings.policy || {
      bands: [
        { id: "foundation", minPercent: 0, label: "기초 보완" },
        { id: "core", minPercent: 45, label: "핵심 정착" },
        { id: "practice", minPercent: 65, label: "실전 진입" },
        { id: "challenge", minPercent: 82, label: "상위권 도전" }
      ]
    };
    const historical = form.year === 2019;
    const analysis = readiness.analyzeAttempt(form, attempt, policy, { history: settings.history || null, targetScore: settings.targetScore == null ? null : settings.targetScore, diagnosticExcludedQuestionNumbers: historical ? DIAGNOSTIC_EXCLUDED_QUESTION_NUMBERS : [] });
    const questionEvidence = buildQuestionEvidence(form, pack.items, attempt.outcomes);
    if (questionEvidence.reduce(function (sum, item) { return sum + item.pointsEarned; }, 0) !== analysis.score.rawScore) {
      fail("ITEM_SCORE_RECONCILIATION_FAILED");
    }
    const result = {
      schemaVersion: REPORT_SCHEMA_VERSION,
      student: {
        score: analysis.score,
        readiness: analysis.readiness,
        axes: analysis.diagnostic.axes,
        diagnosticExcludedQuestionNumbers: analysis.diagnostic.diagnosticExcludedQuestionNumbers,
        scoreOnlyQuestionNumbers: historical ? SCORE_ONLY_QUESTION_NUMBERS : [],
        reviewRequiredQuestionNumbers: historical ? REVIEW_REQUIRED_QUESTION_NUMBERS : [],
        taxonomyReviewState: "pending",
        strengths: [],
        weaknesses: [],
        prediction: analysis.prediction
      },
      teacher: {
        questionEvidence,
        followUpRule: historical
          ? "9번·15번·19번·21번은 인쇄 정답 기준 점수에는 포함하지만 영역 진단에서는 제외합니다. 9번은 공동 최솟값 표현, 15번은 그림 규칙의 비유일성, 19번은 유한 수열 규칙의 비유일성, 21번은 원문의 ‘whole numbers’가 0을 포함하는지 검토해야 합니다. 다른 영역 이름도 원본 대비 분류 검수 중이므로 자동 약점 처방에 사용하지 않습니다."
          : form.year === 2023
            ? "22번은 정오부터 밤 11시까지를 기준으로 채점합니다. 단답형에서 답을 맞힌 경우에도 풀이 과정은 따로 확인하세요."
            : "단답형은 답안으로 채점합니다. 문항별 공식 해설에서 풀이 과정을 비교할 수 있습니다."
      }
    };
    result.localEvidence = answerSafeEvidence(analysis, questionEvidence);
    return Object.freeze(result);
  }

  return Object.freeze({
    PACK_SCHEMA_VERSION,
    EVIDENCE_SCHEMA_VERSION,
    REVIEW_QUEUE_EVIDENCE_SCHEMA_VERSION,
    REVIEW_QUEUE_FORM_IDS,
    REPORT_SCHEMA_VERSION,
    FORM_ID,
    ITEM_COUNT,
    AXIS_IDS,
    DIAGNOSTIC_EXCLUDED_QUESTION_NUMBERS,
    SCORE_ONLY_QUESTION_NUMBERS,
    REVIEW_REQUIRED_QUESTION_NUMBERS,
    DIAGNOSTIC_REASON_CODES,
    validatePack,
    normalizeResponses,
    normalizedRational,
    outcomeFor,
    buildQuestionEvidence,
    analyze
  });
});
