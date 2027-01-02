// Use the paper library as the single source of identity, scoring and source URLs.
(() => {
  'use strict';
  const W = window,
    bridge = W.GFIELDReviewDesk,
    selected = bridge?.selection();
  const query = new URLSearchParams(location.search);
  if (
    query.get('view') === 'details' ||
    query.has('reviewQuestion') ||
    location.hash ||
    query.has('board') ||
    query.has('explain')
  )
    return;
  if (!selected || !W.GFIELDExamDesk || W.GFIELDOriginalPaperExam?.isRunning()) return;
  const { program, year, form, grade, paper, spec } = selected;
  const library = W.GFIELDAMCOriginalPaperLibrary,
    keys = W.GFIELDAMCOriginalAnswerKeyReference;
  const kangaroo = program === 'kangaroo',
    amc8 = program === 'amc8';
  if (!spec || (!kangaroo && !library.archiveFor(program))) return;
  const identity = { program, year, form };
  const count = spec.itemCount;
  const voided = Object.keys(spec.scoreAdjustment?.pointsByQuestion || {}).map(Number);
  const refs = Array.from({ length: count }, (_, i) =>
    kangaroo ? selected.answers?.[i] : keys.answerFor(program, year, form, i + 1),
  );
  if (refs.some((r, i) => !r && !voided.includes(i + 1))) return;
  const key = (n) =>
    voided.includes(n) ? '' : kangaroo ? refs[n - 1] : refs[n - 1].acceptedAnswers.join(' / ');
  const original = kangaroo
    ? paper.printEditionUrl || paper.paperUrl
    : library.officialBookletFor(program, year, form)?.problems ||
      library.printRoute(program, year, form) ||
      library.archiveRoute(program, year, form);
  const solution = W.GFIELDPublicPaperEditions.solutionEntryFor(program, year, form);
  const studied = !!solution || !!W.GFIELDAMCStudyPapers?.paperFor(program, year, form)?.available;
  const preview = amc8 && year === 2024;
  const langs = ['ko', 'en', 'zh-Hans'];
  const topicNames = {
    functions: ['함수와 그래프', 'Functions and graphs', '函数与图像'],
    number: ['수와 연산', 'Numbers', '数与运算'],
    geometry: ['기하', 'Geometry', '几何'],
    algebra: ['대수', 'Algebra', '代数'],
    counting: ['경우의 수와 확률', 'Counting and probability', '计数与概率'],
    data: ['자료와 통계', 'Data', '数据与统计'],
  };
  const topicFor = (n) =>
    kangaroo
      ? W.GFIELDKangarooPaperPractice.referenceFor(year, form, n)
      : W.GFIELDAMCOriginalItemConceptReference.referenceFor(program, year, form, n);
  const id = (p, y, f, g) =>
    [
      p,
      y,
      f,
      g,
      ...(p === 'kangaroo' ? [W.GFIELDKangarooPaperLibrary.paperFor(g, y).printPublisher || 'us'] : []),
    ].join(':');
  const route = (p, y, f, g, l) => {
    const u = new URL(location.href);
    u.hash = '';
    for (const [name, value] of Object.entries({
      program: p,
      year: y,
      form: f,
      grade: g,
      locale: l,
      number: '',
      board: '',
      explain: '',
      population: '',
    })) {
      if (value) u.searchParams.set(name, value);
      else u.searchParams.delete(name);
    }
    return u.pathname + u.search;
  };
  function rounds(group, lang) {
    if (kangaroo) {
      const g = Number(group);
      return W.GFIELDKangarooPaperLibrary.years.map((y) => {
        const k = W.GFIELDKangarooPaperLibrary.paperFor(g, y);
        return {
          id: id(program, y, k.form, g),
          year: y,
          text: y + ' · ' + k.form,
          url: route(program, y, k.form, g, lang),
        };
      });
    }
    return library.archiveFor(group).years.flatMap((y) =>
      library.formsFor(group, y).map((f) => ({
        id: id(group, y, f, grade),
        year: y,
        variant: library.seasonalForm(group, y, f)?.letter || f,
        variantText: group === 'aime'
          ? library.paperTitle(group, y, f, lang).replace(/^\d{4} /, '')
          : library.formLabel(group, y, f, lang),
        text: library.paperTitle(group, y, f, lang),
        url: route(group, y, f, grade, lang),
      })),
    );
  }
  function comparison(score, T, lang, link) {
    if (!score)
      return (
        '<p>' +
        T(
          '문항별 배점이 확인되지 않아 정답 수만 표시합니다.',
          'Only the correct count is available for this paper.',
          '此试卷只显示答对题数。',
        ) +
        '</p>'
      );
    const x = score.points;
    const report = (value, lines, src) =>
      '<div class="threshold">' +
      value +
      '</div><details><summary>' +
      year +
      ' · ' +
      T('채점 기준', 'Scoring rules', '评分标准') +
      '</summary><p>' +
      lines.join('<br>') +
      '</p>' +
      (src ? link(src, T('기준표', 'Reference', '参考资料')) : '') +
      '</details>';
    const note = voided.map(
      (n) =>
        T(n + '번 무효', 'Q' + n + ' void', '第' + n + '题不计') +
        (spec.scoreAdjustment.pointsByQuestion[n]
          ? ' · +' + spec.scoreAdjustment.pointsByQuestion[n]
          : ''),
    );
    if (kangaroo) {
      const band = count / 3;
      const rules = [3, 4, 5].map((w, i) => 1 + i * band + '–' + (i + 1) * band + '　+' + w);
      // US rankings are comparable only for the very same US paper and school grade.
      const row = !paper.officialKey && W.GFIELDKangarooRankReference.referenceFor(year, grade, x);
      const result = row?.rank
        ? T(
            grade + '학년 미국 ' + row.rank + '위',
            'US grade ' + grade + ' rank ' + row.rank,
            '美国' + grade + '年级第' + row.rank + '名',
          ) +
          (row.percentile == null
            ? ''
            : ' · ' + T('백분위 ', 'Percentile ', '百分位数 ') + row.percentile)
        : '';
      return report(
        result || [T('지필드 학습 점수', 'GFIELD study score', 'GFIELD 练习分数'), ...note].join(' · '),
        [...rules, ...note],
        row?.sourceUrl || paper.officialKey?.url,
      );
    }
    const r = spec.scoring;
    const rubric = [
      (r.base ? T('시작 점수 ', 'Starting points ', '起始分 ') + r.base + ' · ' : '') +
        T('정답 ', 'Correct ', '答对 ') +
        r.correct +
        ' · ' +
        T('오답 ', 'Wrong ', '答错 ') +
        r.wrong +
        ' · ' +
        T('미응답 ', 'Blank ', '未作答 ') +
        r.blank,
      ...note,
    ];
    if (amc8) {
      const ref = W.GFIELDAMC8HistoricalAwardReference.referenceFor(year);
      if (ref) {
        const h = ref.honorRollTop5,
          d = ref.distinguishedHonorRollTop1;
        const cert = ref.certificateOfAchievement;
        const label =
          x >= d
            ? 'Distinguished Honor Roll'
            : x >= h
              ? 'Honor Roll'
              : cert && grade <= cert.maxGrade && x >= cert.minScore
                ? 'Certificate of Achievement'
                : '';
        return report(
          label
            ? label + T(' 기준 충족', ' threshold met', ' 达标')
            : T(
                'Honor Roll까지 ' + (h - x) + '점',
                h - x + ' points to Honor Roll',
                '距 Honor Roll 还差 ' + (h - x) + ' 分',
              ),
          [...rubric, 'Honor Roll　' + h, 'Distinguished Honor Roll　' + d],
          ref.sourceUrl,
        );
      }
    } else if (program === 'aime') {
      const d = W.GFIELDAimeScoreDistributionReference.referenceFor(year, form);
      if (d && Number.isFinite(d.average)) {
        const thresholds = [1, 2.5, 5, 10, 25, 50, 75]
          .map((p) => [p, d['top' + String(p).replace('.', '_')]])
          .filter(([, v]) => Number.isFinite(v));
        const top = thresholds.find(([, v]) => x >= v);
        const band = (p) =>
          T('상위 ' + p + '% 기준', 'Top ' + p + '% threshold', '前 ' + p + '% 分数线');
        return report(
          (top ? band(top[0]) + ' ' + top[1] + ' · ' : '') +
            T('회차 평균 ', 'Paper mean ', '本卷平均分 ') +
            d.average,
          [...rubric, ...thresholds.map(([p, v]) => band(p) + ' ' + v)],
          d.sourceUrl,
        );
      }
    } else {
      const ref = W.GFIELDAMCAIMECutoffReference.referenceFor(program, year, form || 'single');
      if (ref && Number.isFinite(ref.cutoff)) {
        const c = ref.cutoff;
        const label =
          year === 2026
            ? T('AIME 등록 기준', 'AIME registration threshold', 'AIME 报名分数线')
            : T('AIME 진출 기준', 'AIME cutoff', 'AIME 晋级分数线');
        return report(
          label +
            ' ' +
            c +
            ' · ' +
            (x >= c
              ? T('충족', 'Met', '达标')
              : T(c - x + '점 부족', c - x + ' points short', '还差 ' + (c - x) + ' 分')),
          [...rubric, label + ' ' + c],
          ref.sourceUrl,
        );
      }
    }
    return report(note.join(' '), rubric, original);
  }
  let material;
  const board = () => W['GFIELDProcess' + year];
  const choices = [
    '0 2 4 6 8',
    '6.4 6.504 6.54 6.9 6.94',
    '42 45 49 50 52',
    '5 6 7 8 9',
    '5 6 7 8 9',
    'PQRS PRSQ QSPR RPSQ RSPQ',
    '1 2 3 4 5',
    '3 4 5 6 7',
    '24 25 26 27 28',
    '399 414 420 444 459',
    '8 9 10 11 12',
    '20 21 23 24 26',
    '4 5 6 8 12',
    '28 29 30 31 32',
    '1089 1098 1107 1116 1125',
    '8 9 10 11 12',
    '20 24 27 28 32',
    '108° 120° 135° 144° 150°',
    '0 1/5 4/15 1/3 2/5',
    '0 1 2 3 6',
    '10 12 16 20 24',
    '300 600 1200 1500 1800',
    '6000 6500 7000 7500 8000',
    '4 5 4√2 6 5√2',
    '8/15 32/55 20/33 34/55 8/11',
  ];

  const options = choices.map((line, i) =>
    line.split(' ').map((val) => (i === 5 ? [...val].join(', ') : val)),
  );
  async function load() {
    if (!amc8 || !solution) return;
    await W.GFIELDContestMotionLoader.ensure(identity);
  }
  function getBoard(n, language, T, math) {
    const esc = (v) =>
      String(v).replace(
        /[&<>"]/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
      );
    function svg(i, stage = 0, p = 1, exam = false) {
      const fn = ink[i.n];
      let content = fn(stage, p, s.lang);
      if (i.n === 18) {
        // The given shaded part of the outer annulus must also be visible before step 3.
        content = content.replace(
          '</title>',
          '</title><path d="M150 44V20A72 72 0 0 1 218.476 114.249L195.651 106.833A48 48 0 0 0 150 44Z" fill="#bdd1e9" stroke="#203951" stroke-width="1"/><path d="M150 20V92L218.476 114.249" stroke="#203951" stroke-width=".9" fill="none"/>',
        );
      }

      const box = exam ? '0 0 500 200' : fn.viewBox;
      return (
        '<svg class="diagram" role="img" aria-label="' +
        esc(fn.prompt[s.lang]) +
        '" viewBox="' +
        box +
        '">' +
        content +
        '</svg>'
      );
    }
    function prompt(i) {
      if (i.n === 11)
        return math(
          T(
            '세 점 A(5, 7), B(11, 7), C(3, y)를 꼭짓점으로 하는 삼각형의 넓이는 12이다. y > 7일 때, y의 값은?',
            'Triangle ABC has area 12, with A(5, 7), B(11, 7) and C(3, y). If y > 7, find y.',
            '三角形 ABC 的面积是 12，三个顶点为 A(5, 7)、B(11, 7) 和 C(3, y)。已知 y > 7，求 y 的值。',
          ),
        );
      if (i.n === 3)
        return math(
          T(
            '한 변의 길이가 각각 10, 9, 7, 4인 네 정사각형을 그림과 같이 겹쳐 놓았다. 색칠한 두 부분의 넓이의 합은?',
            ink[3].prompt[1],
            ink[3].prompt[2],
          ),
        );
      return math(ink[i.n].prompt[s.lang]);
    }
    function figure(i) {
      if (![1, 2, 3, 6, 7, 11, 14, 18, 20, 24, 25].includes(i.n)) return '';
      return '<div class="examfig q' + i.n + '">' + svg(i, 0, 1, true) + '</div>';
    }

    const s = { lang: langs.indexOf(language) },
      ink = board(),
      i = { n };
    if (!ink?.[n]?.prompt) return null;
    if (!preview) return '<p>' + math(ink[n].prompt[s.lang]) + '</p>';
    return '<p>' + prompt(i) + '</p>' + figure(i);
  }
  let reader;
  function problem(node, n, language, T, math, link) {
    if (kangaroo) {
      const page = W.GFIELDKangarooPaperPractice.sourcePageFor(year, form, n);
      const url = original + (page ? '#page=' + page : '');
      const source = document.createElement('div');
      source.className = 'source-file';
      node.append(source);
      reader ||= import('./kangaroo-paper-source.js').then((m) => m.createReader(year, form));
      reader
        .then((r) => {
          W.GFIELDExamSource = r;
          return r.draw(source, n, T);
        })
        .catch(() => {
          source.textContent = T(
            '원본 시험지를 열어 주세요.',
            'Open the original paper.',
            '请打开原卷。',
          );
        });
      const fallback = document.createElement('div');
      fallback.innerHTML = link(
        url,
        T('원본 ' + page + '쪽 보기', 'Open page ' + page, '查看原卷第 ' + page + ' 页'),
      );
      node.append(fallback);
      if (paper.printEditionNote?.text?.[language]) {
        const note = document.createElement('small');
        note.textContent = paper.printEditionNote.text[language];
        node.append(note);
      }
      return;
    }
    const redraw = () => {
      if (!node.isConnected) return;
      const text = amc8 && solution && getBoard(n, language, T, math);
      if (text) {
        const stem = document.createElement('div');
        stem.className = 'local-stem';
        stem.innerHTML = text;
        node.prepend(stem);
        fitFigures(node);
      }
    };
    if (amc8 && solution) load().then(redraw);
    if (preview) return;
    const src = document.createElement('div');
    src.className = 'original';
    node.append(src);
    requestAnimationFrame(() => {
      if (!src.isConnected) return;
      W.GFIELDStudyOriginalQuestion.mount(src, identity, n, language, true).then((ok) => {
        if (!ok && !src.querySelector('a'))
          src.innerHTML = link(
            library.problemRoute(program, year, form, n) || original,
            T('원문 보기', 'Open question', '查看原题'),
          );
      });
    });
  }
  function review(n, lang, legacy) {
    if (kangaroo) {
      const a = document.getElementById('kangaroo-worked-paper'),
        url = new URL(a.href, location.href);
      url.searchParams.set('number', n);
      url.searchParams.set('locale', lang);
      a.href = url.href;
      a.click();
      return;
    }
    if (!studied) {
      const url =
        library.problemRoute(program, year, form, n) || library.solutionsRoute(program, year, form);
      W.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (W.GFIELDPaperTutor?.openRound(identity, n, lang)) return;
    // The existing on-demand loader may still be fetching a reviewed solution.
    let retries = 0;
    const pending = setInterval(() => {
      if (W.GFIELDPaperTutor?.openRound(identity, n, lang)) {
        clearInterval(pending);
        return;
      }
      if (++retries >= 30) {
        clearInterval(pending);
        legacy('solutions');
      }
    }, 120);
  }
  function fitFigures(node) {
    for (const svg of node.querySelectorAll('.examfig svg')) {
      const g = svg.querySelector('[data-ink]');
      if (!g) continue;
      const { x, y, width, height } = g.getBBox();
      if (width && height)
        svg.setAttribute('viewBox', [x - 8, y - 8, width + 16, height + 16].join(' '));
    }
  }

  async function printSheet(node, lang, T, math) {
    await load();
    const items = options.map(
      (opts, i) =>
        '<article><div><strong>' +
        String(i + 1).padStart(2, '0') +
        '</strong> ' +
        getBoard(i + 1, lang, T, math) +
        '</div><div class="print-opts">' +
        opts.map((v, j) => '<span>(' + 'ABCDE'[j] + ') ' + math(v) + '</span>').join('') +
        '</div></article>',
    );
    const answer =
      '<div class="paper-answers"><strong>' +
      T('답안지', 'Answer sheet', '答题卡') +
      '</strong>' +
      items
        .map(
          (_, i) =>
            '<div><b>' +
            (i + 1) +
            '</b>' +
            [...'ABCDE'].map((c) => '<span>' + c + '</span>').join('') +
            '</div>',
        )
        .join('') +
      '</div>';
    node.innerHTML = Array.from(
      { length: 7 },
      (_, i) =>
        '<section class="page"><div class="print-title"><b>G·MAP</b> 2024 AMC 8　' +
        T('학습용 시험지', 'Study paper', '学习版试卷') +
        '<span>' +
        T('이름', 'Name', '姓名') +
        ' ______________</span></div><div class="cols">' +
        items.slice(i * 4, i * 4 + 4).join('') +
        (i === 6 ? answer : '') +
        '</div><div class="print-foot">GFIELD<span>' +
        (i + 1) +
        ' / 7</span></div></section>',
    ).join('');
    node.style.display = 'block';
    fitFigures(node);
    node.style.display = '';
    window.print();
  }
  const name = (l) => (kangaroo ? year + ' Math Kangaroo' : library.paperTitle(program, year, form, l));
  const locale = W.GFIELDContentI18n.current();
  const edition = (T) =>
    kangaroo
      ? T(form + '학년', 'Grades ' + form, form + '年级') +
        ' · ' +
        T('영문 원본', 'English paper', '英文原卷')
      : preview
        ? T('지필드 학습용', 'GFIELD study edition', 'GFIELD 学习版')
        : T('원본 시험지 · 영어', 'Original paper · English', '原卷 · 英文');
  const group = kangaroo ? String(grade) : program;
  const model = {
    id: id(program, year, form, grade),
    title: name,
    lang: locale === 'en-SG' ? 'en' : locale,
    original,
    sourceText: (T) =>
      kangaroo
        ? T('원본 시험지', 'Original paper', '原卷')
        : T('영문 원본 시험지', 'Original English paper', '英文原卷'),
    count,
    voided,
    options: preview ? options : null,
    numeric: program === 'aime',
    duration: kangaroo ? 75 : spec.durationMinutes,
    max: kangaroo
      ? 4 * count - voided.reduce((sum, n) => sum + 3 + Math.floor((n - 1) / (count / 3)), 0)
      : spec.scoring?.max,
    accept: (n, value) => (kangaroo ? value === refs[n - 1] : keys.accepts(refs[n - 1], value)),
    submit: bridge.submit,
    key,
    group,
    rounds,
    edition,
    review,
    problem,
    load,
    comparison,
    groups: (T) =>
      kangaroo
        ? Array.from({ length: 10 }, (_, i) => [
            String(i + 3),
            T(i + 3 + '학년', 'Grade ' + (i + 3), i + 3 + '年级'),
          ])
        : ['amc8', 'amc10', 'amc12', 'aime'].map((p) => [p, library.archiveFor(p).title]),
    draft: bridge.draft,
    clear: bridge.clear,
    locale: (l) => W.GFIELDContentI18n.setLocale(l),
    topic: (n, l) => topicNames[topicFor(n)?.domain]?.[langs.indexOf(l)],
    itemTitle: (n, l) =>
      kangaroo ? topicFor(n)?.title?.[l] : material?.items[n - 1]?.versions[l]?.title,
    valid: () => {
      const m = bridge.selection();
      return m?.program === program && m.year === year && m.form === form && m.grade === grade;
    },
    printSheet: preview ? printSheet : null,
    printMore:
      !kangaroo && studied ? (T) => T('편집형 인쇄', 'Print formatted edition', '打印排版试卷') : null,
    hasHistory: () =>
      !document.querySelector('.review-report').hidden ||
      !document.getElementById('saved-diagnostic-history').hidden,
    native(action) {
      const report = document.querySelector('.review-report');
      const target =
        action === 'history'
          ? !report.hidden
            ? report
            : document.getElementById('saved-diagnostic-list')
          : document.getElementById('paper-book');
      if (action === 'print') {
        document.getElementById('edition-edited')?.click();
        document.getElementById('book-open')?.click();
      }
      if (action === 'solutions') document.getElementById('paper-tutor-open')?.click();
      target?.closest('details')?.setAttribute('open', '');
      target?.scrollIntoView({ block: 'start' });
    },
  };
  if (solution)
    fetch(solution.url)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items?.length === count) material = d;
      })
      .catch(() => {});
  W.GFIELDExamDesk.mount(model);
})();
