// GFIELD-authored forms use their own record type. No historical award thresholds.
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (
    params.has('mockAttempt') ||
    params.has('mockQuestion') ||
    params.get('view') === 'details' ||
    location.hash
  )
    return;
  const exam = window.GFIELDAMC12Mock || window.GFIELDAMC10Mock || window.GFIELDGrade7UnitMock;
  const i18n = window.GFIELDContentI18n;
  if (!exam || !window.GFIELDExamDesk || !i18n || !document.getElementById('mock-exam-panel').hidden)
    return;
  const dir = {
    8: 'amc8-grade7-mock-exam.html',
    10: 'amc10-gfield-mock-exam.html',
    12: 'amc12-gfield-mock-exam.html',
  };
  const number = window.GFIELDAMC12Mock ? 12 : window.GFIELDAMC10Mock ? 10 : 8;
  const count = exam.items.length,
    tr = (v) => i18n.text(String(v)),
    item = (n) => exam.items[n - 1];
  const alphabet = 'ABCDE',
    key = (n) => alphabet[item(n).answer];
  const title = (l, num = number) =>
    'AMC ' + num + ' · ' + (l === 'ko' ? '모의고사 1회' : l === 'en' ? 'Mock 1' : '模拟卷 1');
  const url = (path, l) => {
    const u = new URL(path, location.href);
    u.searchParams.set('grade', exam.grade);
    u.searchParams.set('locale', l);
    return u.href;
  };
  function submit({ states }) {
    const correct = states.filter((z) => z === 'correct').length;
    const standards = exam.standards.map((id) => {
      const outcomes = states.filter((_, i) => exam.items[i].standard === id);
      return { id, total: outcomes.length, correct: outcomes.filter((x) => x === 'correct').length };
    });
    const reviewFocuses = exam.items
      .filter((_, i) => states[i] !== 'correct')
      .map((x) => ({ itemId: x.id, standard: x.standard, label: x.focus }));
    const store = window.GFIELDLocalLearningRecord?.storage;
    const saved = store?.saveGfieldMockResult({
      schemaVersion: 'gfield-mock-result-v1',
      id: 'mock-' + Date.now(),
      examId: exam.id,
      formVersion: exam.formVersion,
      grade: exam.grade,
      score: { correct, answered: states.filter((s) => s !== 'blank').length },
      standards,
      reviewFocuses,
      completedAt: new Date().toISOString(),
    });
    return { score: { points: correct, max: count }, saved: !!saved };
  }
  function printSheet(host, l, T, math) {
    const pages = Math.ceil(count / 4);
    host.innerHTML = Array.from({ length: pages }, (_, i) => {
      const items = exam.items
        .slice(i * 4, i * 4 + 4)
        .map(
          (it, j) =>
            '<article><div><strong>' +
            String(i * 4 + j + 1).padStart(2, '0') +
            '</strong> ' +
            math(tr(it.prompt)) +
            '</div><div class="print-opts">' +
            it.choices.map((v, n) => '<span>(' + alphabet[n] + ') ' + math(tr(v)) + '</span>').join('') +
            '</div></article>',
        );
      return (
        '<section class="page"><div class="print-title"><b>G·MAP</b>' +
        title(l) +
        '<span>' +
        T('이름', 'Name', '姓名') +
        ' ____________</span></div><div class="cols">' +
        items.join('') +
        '</div><div class="print-foot">GFIELD<span>' +
        (i + 1) +
        ' / ' +
        pages +
        '</span></div></section>'
      );
    }).join('');
    window.print();
  }
  const id = (n) => 'mock:amc' + n + ':1:' + exam.grade;
  window.GFIELDExamDesk.mount({
    id: id(number),
    title,
    lang: i18n.current() === 'en-SG' ? 'en' : i18n.current(),
    locale: i18n.setLocale,
    heading: (T) => T('지필드 모의고사', 'GFIELD mocks', 'GFIELD 模拟试卷'),
    edition: (T) => T('지필드 자체 출제', 'Written by GFIELD', 'GFIELD 原创题'),
    duration: exam.durationMinutes,
    count,
    key,
    submit,
    printSheet,
    group: 'mock',
    rounds: (g, l) =>
      Object.keys(dir).map((n) => ({ text: title(l, n), id: id(n), url: url(dir[n], l) })),
    accept: (n, v) => key(n) === v,
    get options() {
      return exam.items.map((it) => it.choices.map(tr));
    },
    topic: (n) => tr(item(n).standard),
    itemTitle: (n) => tr(item(n).focus),
    problem(node, n, l, T, math) {
      node.innerHTML = '<p>' + math(tr(item(n).prompt)) + '</p>';
    },
    explanation(n, l, T, math) {
      const it = item(n);
      return [
        n + ' · ' + math(tr(it.focus)),
        '<p>' +
          math(tr(it.prompt)) +
          '</p><p><b>' +
          key(n) +
          '　' +
          math(tr(it.choices[it.answer])) +
          '</b></p><p>' +
          math(tr(it.solution)) +
          '</p>',
      ];
    },
    comparison: (score, T) =>
      '<p>' +
      T(
        '정답 수로 채점한 지필드 모의고사입니다.',
        'This GFIELD mock counts correct answers.',
        'GFIELD 模拟卷按答对题数计分。',
      ) +
      '</p>',
    moreText: (T) => T('관련 개념 연습', 'Practise related topics', '相关知识点练习'),
    native: (action, l) => location.assign(url(exam.nextStudyHref, l)),
  });
})();
