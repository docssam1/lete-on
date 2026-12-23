(function (root, factory) {
  const study = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = study;
  else root.GFIELDPaperReviewStudy = study;
})(typeof globalThis === 'undefined' ? this : globalThis, function (root) {
  'use strict';
  const languages = ['ko', 'en', 'zh-Hans'];
  const cache = new Map();
  let inventory;

  function loadInventory() {
    if (inventory) return inventory;
    const library = root.GFIELDAMCOriginalPaperLibrary;
    const reference = root.GFIELDAMCOriginalItemConceptReference;
    const exercises = root.GFIELDPaperReviewConceptPractice;
    if (!library || !reference || !exercises) return null;
    const conceptRows = new Map();
    const frequency = new Map();
    const byTag = new Map();
    for (const entry of reference.entries) {
      if (!library.studyYearsFor(entry.program).includes(entry.year)) continue;
      conceptRows.set([entry.program, entry.year, entry.form, entry.question].join(':'), entry);
      for (const tag of entry.sourceConcepts) frequency.set(tag, (frequency.get(tag) || 0) + 1);
    }
    for (const exercise of exercises) {
      for (const tag of exercise.tags) {
        if (!byTag.has(tag)) byTag.set(tag, []);
        byTag.get(tag).push(exercise);
      }
    }
    inventory = { conceptRows, frequency, byTag };
    return inventory;
  }

  function matchedExercise(concepts, data) {
    let best, score = 0, selectedTag;
    for (const tag of concepts) {
      for (const practice of data.byTag.get(tag) || []) {
        const matches = practice.tags.filter(candidate => concepts.includes(candidate));
        const weight = matches.reduce((sum, candidate) => sum + 1 / data.frequency.get(candidate), 0);
        if (weight <= score) continue;
        score = weight;
        best = practice;
        selectedTag = matches.reduce((rare, candidate) =>
          data.frequency.get(candidate) < data.frequency.get(rare) ? candidate : rare, tag);
      }
    }
    return best ? { exercise: best, concept: selectedTag } : null;
  }

  function aimeSolution(paper, number, sourceUrl) {
    const source = root.GFIELDAIMEChineseSolutions?.solutionFor(paper.year, paper.form, number);
    const keys = root.GFIELDAMCOriginalAnswerKeyReference;
    if (!source?.review?.answerChecked || !source.review.independentDerivation || !source.review.referenceReviewed
        || !keys?.accepts(keys.answerFor(paper.program, paper.year, paper.form, number), source.answer)) return null;
    if (!languages.every(lang => source.domainByLocale[lang] && source.explanation[lang]?.length)) return null;
    const versions = Object.fromEntries(languages.map(lang => [lang, {
      title: source.domainByLocale[lang],
      steps: source.explanation[lang]
    }]));
    return { number, sourceUrl, answer: source.answer, result: source.answer, versions };
  }

  function paperFor(paper) {
    const library = root.GFIELDAMCOriginalPaperLibrary;
    if (!library?.studyYearsFor(paper.program).includes(paper.year)) return null;
    const id = [paper.program, paper.year, paper.form].join(':');
    const authoredBank = root.GFIELDAMCItemPractice?.forPaper(paper.program, paper.year, paper.form) || null;
    const cached = cache.get(id);
    if (cached?.authoredBank === authoredBank) return cached.study;
    const manifest = root.GFIELDAMCStudyPapers?.paperFor(paper.program, paper.year, paper.form);
    const key = root.GFIELDAMCOriginalAnswerKeyReference?.formFor(paper.program, paper.year, paper.form);
    const data = loadInventory();
    if (!manifest?.available || !key?.itemCount || !data) return null;
    const bank = {};
    const itemSpecific = {};
    const items = Array.from({ length: key.itemCount }, (_, i) => {
      const number = i + 1;
      const reference = data.conceptRows.get(id + ':' + number);
      const match = matchedExercise(reference?.sourceConcepts || [], data);
      if (authoredBank?.[number]) {
        bank[number] = authoredBank[number];
        itemSpecific[number] = authoredBank[number];
      } else if (match) bank[number] = match.exercise;
      const sourceUrl = library.problemRoute(paper.program, paper.year, paper.form, number);
      const solution = paper.program === 'aime' ? aimeSolution(paper, number, sourceUrl) : null;
      return {
        ...(solution || { number, sourceUrl }),
        domain: reference?.domain || 'unclassified',
        concept: match?.concept || null
      };
    });
    const study = { paper, label: library.archiveFor(paper.program).title, items, bank, itemSpecific };
    cache.set(id, { authoredBank, study });
    return study;
  }

  function rational(input) {
    const value = String(input).normalize('NFKC').trim().replace(/⁄/g, '/').replace(/−/g, '-').replace(/\s*\/\s*/g, '/');
    const fraction = /^([+-]?\d+)\/(\d+)$/.exec(value);
    if (fraction && BigInt(fraction[2]) !== 0n) return [BigInt(fraction[1]), BigInt(fraction[2])];
    if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return null;
    const [integer, decimals = ''] = value.split('.');
    return [BigInt(integer + decimals), 10n ** BigInt(decimals.length)];
  }

  function solutionPackFor(paper) {
    if (paper.program !== 'aime') return null;
    const study = paperFor(paper);
    if (!study || !study.items.every(item => item.versions)) return null;
    const items = study.items.map(({ number, sourceUrl, answer, result, versions }) => ({
      number, sourceUrl, answer, result, versions
    }));
    return {
      schemaVersion: 'gfield-paper-solutions-v1',
      authorship: 'GFIELD',
      contentType: 'independent-mathematical-commentary',
      paper,
      items
    };
  }

  function accepts(input, answer) {
    if (String(input).length > 40) return false;
    const left = rational(input);
    const right = rational(answer);
    return Boolean(left && right && left[0] * right[1] === right[0] * left[1]);
  }

  return Object.freeze({ paperFor, solutionPackFor, accepts });
});
