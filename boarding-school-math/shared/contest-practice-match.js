(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDContestPracticeMatch = api;
})(typeof globalThis === 'undefined' ? this : globalThis, function (root) {
  'use strict';
  // Links each AMC 10 / AMC 12 / AIME question to a practice exercise that GFIELD already wrote, using ONLY the
  // question's source-concept tags and the exercise's concept tags. Nothing is generated and no answer is inferred.
  //
  //   exact        the exercise carries exactly the same concept set as the question AND the exercise is listed in
  //                REVIEWED_EXACT (its answer, hint and worked line were re-derived and its ko/en/zh text compared).
  //   shared       the exercise covers at least one of the question's concepts; the UI states how many of how many.
  //   unavailable  no exercise shares any concept with the question; the UI says practice is not ready.
  //
  // Neither tier means "a problem of the same type". The tags are source metadata, not item-level twin authoring, and
  // the project ledger (amc-recent-study-item-index.csv) still marks every row "same-type review pending".
  // AMC 8 is not handled here: it has item-level pairs of its own (GFIELDAMC8ReviewPractice).
  const key = e => e.tags.slice().sort().join('+') + '=' + e.answer;
  // Signatures of bank exercises whose answer, hint and worked line were re-derived by hand in the 2026-12-05 pass
  // (an authoring check by an AI pass, not a teacher review). A new bank exercise is never listed automatically.
  const REVIEWED_EXACT = Object.freeze([
    [['angle-chasing', 'isosceles-triangle', 'angle-sum'], '64'],
    [['am-gm-inequality'], '16'],
    [['chicken-mcnugget-theorem'], '11'],
    [['combinatorial-game'], '3'],
    [['complex-number', 'exponent'], '16'],
    [['difference-of-squares'], '75'],
    [['expected-value', 'geometric-distribution'], '4'],
    [['extremal-argument', 'pigeonhole-principle'], '7'],
    [['multiset-permutations', 'bijection'], '10'],
    [['summation', 'arithmetic-sequence'], '240'],
    [['mean', 'data-and-graph-interpretation'], '24'],
    [['telescoping', 'fraction'], '9/10'],
    [['trigonometric-identity', 'trigonometry'], '119/169'],
    [['volume', 'cylinder', 'cone'], '12'],
    [['law-of-cosines', 'trigonometry', 'triangle-area'], '39'],
    [['logical-deduction'], '4']
  ].map(([tags, answer]) => key({ tags, answer })));
  const reviewed = new Set(REVIEWED_EXACT);

  // Pure: concepts (the question's tags), exercises (bank), frequency (tag -> how many questions carry it, optional).
  function match(concepts, exercises, frequency) {
    const item = new Set(concepts || []);
    if (!item.size) return { status: 'unavailable', total: 0, covered: 0, exercise: null, shared: [] };
    const weight = tags => tags.reduce((sum, tag) => sum + 1 / ((frequency && frequency.get(tag)) || 1), 0);
    let best = null;
    exercises.forEach((exercise, index) => {
      const shared = exercise.tags.filter(tag => item.has(tag));
      if (!shared.length) return;
      const extra = exercise.tags.length - shared.length;
      const exact = extra === 0 && shared.length === item.size && reviewed.has(key(exercise));
      const candidate = { exercise, shared, exact, extra, index, weight: weight(shared) };
      if (!best || compare(candidate, best) < 0) best = candidate;
    });
    if (!best) return { status: 'unavailable', total: item.size, covered: 0, exercise: null, shared: [] };
    return {
      status: best.exact ? 'exact' : 'shared',
      total: item.size, covered: best.shared.length, exercise: best.exercise, shared: best.shared
    };
  }
  // Negative = a is better. Reviewed exact first, then most of the question's concepts, then the rarer concepts,
  // then the tighter exercise, then bank order (deterministic).
  function compare(a, b) {
    return (b.exact - a.exact) || (b.shared.length - a.shared.length) || (b.weight - a.weight) ||
      (a.extra - b.extra) || (a.index - b.index);
  }

  let frequencyCache = null;
  function frequency() {
    if (frequencyCache) return frequencyCache;
    const library = root.GFIELDAMCOriginalPaperLibrary, reference = root.GFIELDAMCOriginalItemConceptReference;
    if (!library || !reference) return null;
    const map = new Map();
    for (const entry of reference.entries) {
      if (!library.studyYearsFor(entry.program).includes(entry.year)) continue;
      for (const tag of entry.sourceConcepts) map.set(tag, (map.get(tag) || 0) + 1);
    }
    return (frequencyCache = map);
  }

  // Practice for every item of one paper: { bank: {number: exercise}, info: {number: {status, total, covered, shared}} }.
  // Returns null (caller keeps its own mapping) when the shared data is not loaded or the program is not AMC 10/12/AIME.
  function bankFor(paper, study) {
    const reference = root.GFIELDAMCOriginalItemConceptReference, exercises = root.GFIELDPaperReviewConceptPractice;
    if (!paper || !['amc10', 'amc12', 'aime'].includes(paper.program) || !study || !reference || !exercises) return null;
    const counts = frequency(), bank = {}, info = {};
    for (const item of study.items) {
      const direct = study.itemSpecific?.[item.number];
      if (direct) {
        bank[item.number] = direct;
        info[item.number] = Object.freeze({ status: 'direct', total: item.concept ? 1 : 0, covered: item.concept ? 1 : 0, shared: Object.freeze([]) });
        continue;
      }
      const ref = reference.referenceFor(paper.program, paper.year, paper.form, item.number);
      const result = match(ref ? ref.sourceConcepts : [], exercises, counts);
      info[item.number] = Object.freeze({ status: result.status, total: result.total, covered: result.covered, shared: Object.freeze(result.shared.slice()) });
      if (result.exercise) bank[item.number] = result.exercise;
    }
    return { bank, info };
  }

  return Object.freeze({ REVIEWED_EXACT, match, bankFor });
});
