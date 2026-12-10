// Read the same approved papers, answer keys and exercises as the exam reader.
(function (root) {
  'use strict';
  const base = root.document.currentScript?.src;
  const packs = new Map();
  const locales = ['ko', 'en', 'zh-Hans'];
  const programs = ['amc8', 'amc10', 'amc12', 'aime'];
  const langFor = lang => locales.includes(lang) ? lang : 'ko';
  const text = value => typeof value === 'string' && value.trim().length > 0;
  const stepsOk = steps => Array.isArray(steps) && steps.length > 0 && steps.every(text);
  const empty = (sourceUrl = '') => ({title:'', steps:[], check:'', answer:'', result:'', sourceUrl});

  function lookup(program, year, form = '') {
    const lib = root.GFIELDAMCOriginalPaperLibrary;
    const manifest = root.GFIELDAMCStudyPapers;
    if (!lib || !manifest || !programs.includes(program) || !/^\d{4}$/.test(String(year))) return null;
    year = Number(year);
    form = String(form || '').toUpperCase();
    if (!lib.studyYearsFor(program).includes(year) || !lib.formsFor(program, year).includes(form)) return null;
    const source = manifest.paperFor(program, year, form);
    if (!source?.available || source.sourceUrl !== lib.archiveRoute(program, year, form)) return null;
    const spec = lib.formatFor(program, year, form);
    if (!Number.isInteger(spec?.itemCount) || spec.itemCount <= 0) return null;
    // C/D are the archive codes for the fall A/B forms in 2021.
    let suffix = form;
    if (year === 2021 && (program === 'amc10' || program === 'amc12')) {
      suffix = ({A:'A (Spring)', B:'B (Spring)', C:'A (Fall)', D:'B (Fall)'})[form];
    }
    return {program, year, form, count:spec.itemCount, label:[year, lib.archiveFor(program).title, suffix].filter(Boolean).join(' ')};
  }

  function resolve(paper, number) {
    const p = paper && lookup(paper.program, paper.year, paper.form);
    return p && /^\d+$/.test(String(number)) && Number(number) >= 1 && Number(number) <= p.count ? p : null;
  }
  function paperHref(paper, lang, number) {
    const p = resolve(paper, number);
    if (!p || !base) return '';
    const url = new URL('../competition-paper-review.html', base);
    const grade = new URL(root.location.href).searchParams.get('grade');
    url.searchParams.set('program', p.program);
    url.searchParams.set('locale', langFor(lang));
    url.searchParams.set('grade', /^(?:[3-9]|1[0-2])$/.test(grade || '') ? grade : p.program === 'amc8' ? '7' : '9');
    url.searchParams.set('year', p.year);
    if (p.form) url.searchParams.set('form', p.form);
    url.hash = p.program + '-' + p.year + p.form + '-q' + Number(number);
    return url.href;
  }
  function validAnswer(p, n, given) {
    const keys = root.GFIELDAMCOriginalAnswerKeyReference;
    return !!keys?.accepts(keys.answerFor(p.program, p.year, p.form, n), given);
  }
  function loadPack(p) {
    const entry = root.GFIELDPublicPaperEditions?.solutionEntryFor(p.program, p.year, p.form);
    if (!entry || !base) return null;
    const url = new URL('../' + entry.url.slice(2), base);
    if (url.origin !== root.location.origin || !['http:', 'https:'].includes(url.protocol)) return null;
    const key = url.href;
    if (!packs.has(key)) packs.set(key, (async () => {
      const response = await root.fetch(url.href, {mode:'same-origin', redirect:'error'});
      if (!response.ok) throw new Error('Missing pack');
      const data = await response.json();
      root.GFIELDPaperEditionLayout.validateSolutions(data, p, root.GFIELDAMCOriginalAnswerKeyReference);
      return new Map(data.items.map(row => [row.number, row]));
    })().catch(() => { packs.delete(key); return null; }));
    return packs.get(key);
  }
  async function item(paper, number, language) {
    const p = resolve(paper, number);
    if (!p) return empty();
    const n = Number(number), lang = langFor(language);
    const sourceUrl = root.GFIELDAMCOriginalPaperLibrary.problemRoute(p.program, p.year, p.form, n);
    if (!sourceUrl) return empty();
    if (p.program === 'aime') {
      const row = root.GFIELDAIMEChineseSolutions?.solutionFor(p.year, p.form, n);
      if (row?.review?.answerChecked && row.review.independentDerivation && row.review.referenceReviewed
          && validAnswer(p, n, row.answer) && text(row.domainByLocale?.[lang]) && stepsOk(row.explanation?.[lang])) {
        return {title:row.domainByLocale[lang], steps:row.explanation[lang].slice(), check:'',
          answer:String(row.answer), result:String(row.answer), sourceUrl};
      }
    } else {
      const row = (await loadPack(p))?.get(n);
      const version = row?.versions?.[lang];
      if (row?.sourceUrl === sourceUrl && text(version?.title) && stepsOk(version.steps)) {
        return {title:version.title, steps:version.steps.slice(), check:version.check || '',
          answer:row.answer === null ? null : String(row.answer), result:String(row.result), sourceUrl};
      }
    }
    return empty(sourceUrl);
  }
  const aimePair = {
    answer:84, version:{
      ko:{prompt:'첫째항이 3인 정수 등차수열에 15와 21이 모두 있습니다. 가능한 모든 수열의 제7항을 더하면 얼마인가요?',hint:'공차는 15 − 3과 21 − 3을 모두 나눕니다.',working:'12와 18의 양의 공약수는 1, 2, 3, 6입니다. 제7항은 3 + 6d이므로 9 + 15 + 21 + 39 = 84입니다.'},
      en:{prompt:'An arithmetic sequence of integers begins with 3 and contains both 15 and 21. Find the sum of the seventh terms over all such sequences.',hint:'The common difference divides both 15 − 3 and 21 − 3.',working:'The positive common divisors of 12 and 18 are 1, 2, 3 and 6. The seventh term is 3 + 6d, so the sum is 9 + 15 + 21 + 39 = 84.'},
      'zh-Hans':{prompt:'一个整数等差数列的首项是3，其中有两项分别为15和21。求所有符合条件的数列的第七项之和。',hint:'公差能整除 15 − 3 和 21 − 3。',working:'12和18的正公因数是1、2、3、6。第七项是 3 + 6d，因此总和为 9 + 15 + 21 + 39 = 84。'}
    }
  };
  function practice(paper, number) {
    const p = resolve(paper, number);
    if (!p) return null;
    const n = Number(number);
    const paired = root.GFIELDAMC8ReviewPractice?.forPaper(p.program, p.year, p.form)?.[n];
    const year2023 = p.program === 'amc8' && p.year === 2023;
    const study = root.GFIELDPaperReviewStudy?.paperFor(p);
    const direct = paired || study?.itemSpecific?.[n]
      || (p.program === 'aime' && p.year === 2026 && p.form === 'II' && n === 1 ? aimePair : null);
    const row = direct || study?.bank[n];
    if (!row || row.answer == null || !locales.every(lang => ['prompt','hint','working'].every(k => text(row.version?.[lang]?.[k])))) return null;
    return {direct:Boolean(direct), answer:row.answer, version:row.version, draw:row.draw || (year2023 && n===7 ? root.GFIELDStudy2023Geometry : undefined)};
  }
  root.GFIELDStudyPaperIndex = Object.freeze({lookup, item, paperHref, practice});
})(window);
