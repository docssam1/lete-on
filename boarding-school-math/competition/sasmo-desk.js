// A source link, a public paper and a locally verified Grade 6 pack have different capabilities.
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const catalog = window.GFIELDSASMOMockCatalog,
    desk = window.GFIELDExamDesk;
  if (!catalog || !desk) return;
  const tr = (l, ko, en, zh) => (l === 'zh-Hans' ? zh : l === 'en' || l === 'en-SG' ? en : ko);
  const normalize = (l) => (l === 'en-SG' ? 'en' : l || 'ko');
  const openLink = (url) => window.open(url, '_blank', 'noopener,noreferrer');
  function url(path, attrs, hash = '') {
    const u = new URL(path, location.href);
    for (const name of ['study', 'studyGrade', 'audience'])
      if (params.has(name)) u.searchParams.set(name, params.get(name));
    for (const [k, v] of Object.entries(attrs)) u.searchParams.set(k, v);
    u.hash = hash;
    return u.href;
  }
  function route(r, l, g = r.grade) {
    return url('sasmo.html', { grade: g, year: r.year, paper: r.id, locale: l });
  }
  const packUrl = (y, l, hash) => url('sasmo-real-paper.html', { year: y, locale: l }, hash);
  const packs = catalog.availableFor('G6');
  const asset = (r, ...types) => types.map((t) => r.assets.find((a) => a.type === t)?.url).find(Boolean);
  function link(r, l) {
    const a = document.createElement('a');
    a.href = route(r, l);
    a.textContent = tr(l, '시험 홈', 'Exam home', '试卷首页');
    return a;
  }
  // Only preselect a total when the source gives a consistent section split and starting score.
  const rules = {
    short: { a: 10, b: 10, start: 10 },
    standard: { a: 15, b: 10, start: 15 },
    zero: { a: 15, b: 10, start: 0 },
  };
  const total = (r) => 2 * r.a + 4 * r.b + r.start;
  const score = (r, states) =>
    states.reduce(
      (s, outcome, i) =>
        s + (outcome === 'correct' ? (i < r.a ? 2 : 4) : outcome === 'wrong' && i < r.a ? -1 : 0),
      r.start,
    );
  function printedRule(r) {
    if (r.sourceKind !== 'source-hosted-pdf') return;
    if (r.year === 2015) {
      if (r.grade >= 2 && r.grade <= 4) return rules.short;
      if (r.grade >= 6) return rules.standard;
    }
    if (
      (r.year === 2021 && [3, 4, 6, 7, 8, 9].includes(r.grade)) ||
      (r.year === 2022 && [7, 8, 9, 10].includes(r.grade))
    )
      return rules.standard;
    if ([2017, 2019].includes(r.year)) return rules.zero;
  }
  function edition(r, l) {
    const localized = (k, e, c) => tr(l, k, e, c);
    if (r.sourceKind === 'official-lms') return 'SIMCC · LMS';
    if (r.division === 'brazil')
      return localized('브라질 · 포르투갈어', 'Brazil · Portuguese', '巴西 · 葡萄牙文');
    if (r.partner === 'ica') return 'ICA · ' + localized('영어', 'English', '英文');
    return 'K12 · ' + localized('영어', 'English', '英文');
  }
  function title(r, l) {
    const g = r.grades?.join('–') || r.grade;
    return r.year + ' SASMO · ' + tr(l, g + '학년', 'Grade ' + g, g + '年级');
  }
  function archive(records, initial) {
    if (
      location.hash ||
      params.has('runtime') ||
      params.getAll('year').length > 1 ||
      params.getAll('paper').length > 1
    )
      return;
    const grade = Number(params.get('grade') || 6),
      year = params.get('year');
    const matches = (r, g) => (r.grades || [r.grade]).includes(Number(g));
    const filtered = records.filter((r) => matches(r, grade) && (!year || String(r.year) === year));
    const r = params.has('paper')
      ? filtered.find((x) => x.id === params.get('paper'))
      : filtered.find((x) => x.sourceKind === 'source-hosted-pdf') || filtered[0];
    if (!r) return;
    const original = asset(r, 'p', 'pa', 'ps', 'print-paper', 'official-lms'),
      answers = asset(r, 's', 'ps', 'a', 'pa');
    const lms = r.sourceKind === 'official-lms',
      known = printedRule(r);
    const conflict = r.year === 2015 && r.grade === 5 && r.sourceKind === 'source-hosted-pdf';
    const chosen =
      Object.hasOwn(rules, params.get('rule')) && !conflict ? rules[params.get('rule')] : null;
    const rule = known || chosen,
      lang = normalize(initial);
    const urlFor = (r, l, g) => route(r, l, g);
    const id = (x) => x.id + (x === r && chosen && !known ? ':' + params.get('rule') : '');
    const label = (T) =>
      answers
        ? T('정답과 풀이 자료', 'Answer resources', '答案资料')
        : T('시험지 다시 보기', 'View paper', '查看试卷');
    const note = (T) =>
      T(
        'A영역은 정답 2점, 오답 −1점입니다. B영역은 정답 4점, 오답 0점입니다. 미응답은 모두 0점입니다.',
        'Section A scores +2 or −1. Section B scores +4 or 0. All blanks score 0.',
        'A 部分答对得 2 分，答错扣 1 分。B 部分答对得 4 分，答错得 0 分。未作答得 0 分。',
      );
    const directory = (l) => url('sasmo.html', { grade, locale: l }, 'past-papers');
    const g6 = grade === 6 && packs.some((f) => f.year === r.year);
    const scoringOptions =
      !rule && !conflict && !lms
        ? (T) =>
            Object.entries(rules).map(([key, format]) => {
              const u = new URL(route(r, normalize(document.getElementById('exam-desk').lang), grade));
              u.searchParams.set('rule', key);
              return {
                url: u.href,
                text:
                  'A ' +
                  format.a +
                  ' + B ' +
                  format.b +
                  ' · ' +
                  T('기본점수 ', 'Start ', '起始分 ') +
                  format.start +
                  ' · ' +
                  T('만점 ', 'Max ', '满分 ') +
                  total(format),
              };
            })
        : null;
    desk.mount({
      id: id(r),
      title: (l) => title(r, l),
      lang,
      edition: (T) =>
        edition(r, T('ko', 'en', 'zh-Hans')) +
        (rule && !known ? T(' · 직접 선택한 배점', ' · Selected scoring', ' · 自选计分方式') : ''),
      original,
      sourceText: (T) =>
        lms
          ? T('공식 학습실', 'Official LMS', '官方学习平台')
          : T('원본 시험지', 'Original paper', '原卷'),
      noGrade: lms,
      manualOnly: true,
      choiceCount: rule?.a || 0,
      count: rule ? rule.a + rule.b : conflict ? 25 : 0,
      max: rule ? total(rule) : null,
      openSource: true,
      startGrading: !!chosen && !known,
      scoringOptions,
      scoreNote: note,
      startText: (T) =>
        lms
          ? T('공식 학습실 열기', 'Open LMS', '进入学习平台')
          : T('시험지 열기', 'Open paper', '打开试卷'),
      gradeLabel: (T) => T('직접 채점', 'Self-mark', '自行评分'),
      studyText: g6 ? (T) => T('6학년 기출 진단', 'Grade 6 diagnostic', '六年级测评') : label,
      moreText: (T) => T('전체 자료실', 'Full archive', '全部资料'),
      group: String(grade),
      groups: (T) =>
        Array.from({ length: 12 }, (_, i) => [
          String(i + 1),
          T(i + 1 + '학년', 'Grade ' + (i + 1), i + 1 + '年级'),
        ]),
      rounds: (group, l) =>
        records
          .filter((x) => matches(x, group))
          .sort((a, b) => b.year - a.year)
          .map((x) => ({
            id: id(x),
            year: x.year,
            variant: edition(x, l),
            variantText: edition(x, l),
            text: x.year + ' · ' + edition(x, l),
            url: urlFor(x, l, group),
          })),
      submit: ({ states }) => ({
        score: rule ? { points: score(rule, states), max: total(rule) } : null,
      }),
      comparison: (value, T, l, ext) => {
        const ref = catalog.officialResultsFor(r.year, l);
        const award = r.year === 2026 ? catalog.officialAward2026(l) : null;
        const detail = rule
          ? note(T) + ' ' + T('기본점수 ', 'Starting points ', '起始分 ') + rule.start
          : T(
              '표지의 총점과 문항별 배점이 달라 정답 수만 표시합니다.',
              'The cover total conflicts with the item weights. Only correct answers are counted.',
              '封面总分与题目分值不符，仅显示答对题数。',
            );
        return (
          '<p>' +
          T('자가 채점', 'Self-marked', '自行评分') +
          '</p><details><summary>' +
          T('배점', 'Scoring', '计分') +
          '</summary><p>' +
          detail +
          '</p></details>' +
          (award
            ? '<details><summary>' +
              award.criteria +
              '</summary><p>' +
              award.groups +
              ' ' +
              award.rules +
              ' ' +
              award.score +
              '</p></details>'
            : '') +
          (ref?.url ? ext(ref.url, T('공식 결과', 'Official results', '官方成绩')) : '')
        );
      },
      reviewText: (T) => T('다시 보기', 'Review', '复习'),
      review: (n, l) => (g6 ? location.assign(packUrl(r.year, l)) : openLink(answers || original)),
      native: (action, l) => location.assign(directory(l)),
    });
  }
  window.GFIELDSasmoDesk = { archive, link };
  if (
    params.has('reviewQuestion') ||
    params.get('view') === 'details' ||
    !location.pathname.endsWith('sasmo-real-paper.html') ||
    location.hash ||
    params.has('runtime') ||
    params.getAll('year').length > 1
  )
    return;
  const f = packs.find((x) => x.year === Number(params.get('year') || 2019));
  if (!f) return;
  const lang = normalize(params.get('locale') || window.GFIELDContentI18n?.current());
  const round = catalog.roundInfo(f.year);
  desk.mount({
    id: f.formId,
    title: (l) => title({ grade: 6, year: f.year }, l),
    lang,
    edition: (T) =>
      T('원본 PDF와 채점 파일 필요', 'Paper PDF and marking file required', '需试卷 PDF 和评分文件'),
    count: f.sections.reduce((a, s) => a + s.itemCount, 0),
    duration: 90,
    max: f.sections.reduce((a, s) => a + s.itemCount * s.correctPoints, round.startingPoints),
    original: round.solutionUrl,
    sourceText: (T) => T('원본 자료', 'Source material', '原始资料'),
    choiceCount: f.sections[0].itemCount,
    studyText: (T) => T('기출 자료실', 'Past papers', '历届试题'),
    group: '6',
    groups: (T) => [['6', T('6학년', 'Grade 6', '六年级')]],
    rounds: (g, l) =>
      packs.map((p) => ({
        id: p.formId,
        year: p.year,
        text: title({ grade: 6, year: p.year }, l),
        url: packUrl(p.year, l),
      })),
    launch: (a, l, native) => native(a),
    review: (n, l) =>
      location.assign(url('sasmo.html', { grade: 6, year: f.year, locale: l }, 'past-papers')),
    native(a, l) {
      if (a === 'print') {
        location.assign(url('sasmo-g6-answer-sheet.html', { year: f.year, locale: l }));
        return;
      }
      const history = document.getElementById('paper-history');
      const anchor =
        a === 'history' && !history.hidden
          ? 'paper-history'
          : a === 'grade'
            ? 'pack-file'
            : 'paper-file';
      if (l !== lang) {
        location.assign(packUrl(f.year, l, anchor));
        return;
      }
      document.getElementById(anchor).scrollIntoView({ block: 'center' });
    },
  });
})();
