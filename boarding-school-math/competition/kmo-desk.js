// Keep each KMO form tied to its own native answer sheet and weights.
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (location.hash || !window.GFIELDExamDesk || !window.GFIELDKMO) return;
  const api = window.GFIELDKMO;
  const round = params.get('round') === '2' ? 2 : 1;
  const exams = api.exams.filter((x) => x.round === round);
  const exam =
    exams.find((x) => String(x.year) === params.get('year')) ||
    exams.find((entry) => entry.forms.length) ||
    exams[0];
  const form = exam.forms.find((x) => x.id === params.get('form')) || exam.forms[0];
  if (!form) return; // The notice is not an exam.
  const lang = document.documentElement.lang;
  const id = (e, f) => ['kmo', e.year, e.round, f?.id].join(':');
  const label = (e, f, l) => {
    const r = e.round;
    const part = ['ga', 'na'].includes(f?.id)
      ? l === 'ko'
        ? { ga: ' 가형', na: ' 나형' }[f.id]
        : ' ' + f.id.toUpperCase()
      : '';
    return (
      e.year +
      ' KMO ' +
      (l === 'ko' ? r + '차' : l === 'en' ? 'Round ' + r : '第 ' + r + ' 轮') +
      part +
      (f ? '' : l === 'ko' ? ' · 공지' : l === 'en' ? ' · Notice' : ' · 公告')
    );
  };
  function url(e, f, l) {
    const u = new URL(location.href);
    u.hash = '';
    u.searchParams.delete('resume');
    u.searchParams.set('round', e.round);
    u.searchParams.set('year', e.year);
    u.searchParams.set('locale', l);
    if (f) u.searchParams.set('form', f.id);
    else u.searchParams.delete('form');
    return u.href;
  }
  const target = (action) =>
    action === 'concept' ? 'practice' : action === 'history' ? 'result' : 'exam';
  window.GFIELDExamDesk.mount({
    id: id(exam, form),
    lang,
    title: (l) => label(exam, form, l),
    edition: (T) =>
      T('중등부 · 한국어 원본', 'Junior · Korean paper', '初中组 · 韩文原卷') +
      ' · ' +
      (round === 1 ? T('단답형', 'Short answer', '填空题') : T('서술형', 'Written solutions', '解答题')),
    count: exam.count,
    max: exam.max,
    duration: exam.periods.reduce((a, b) => a + b, 0),
    original: form.paperUrl,
    sourceText: (T) => T('원본 시험지', 'Original paper', '原卷'),
    answerFormat: round === 2 ? 'written' : 'short',
    weights: exam.weights,
    gradeLabel: (T) =>
      round === 1
        ? T('답안 채점', 'Mark answers', '核对答案')
        : T('부분 점수 입력', 'Enter awarded marks', '填写各题得分'),
    studyText: (T) => T('개념과 유사문제', 'Concepts and practice', '知识点与练习'),
    moreText: (T) => T('회차별 진단', 'Paper analysis', '本卷分析'),
    groups: (T) => [
      ['1', T('1차', 'Round 1', '第一轮')],
      ['2', T('2차', 'Round 2', '第二轮')],
    ],
    group: String(round),
    rounds: (g, l) =>
      api.exams
        .filter((e) => String(e.round) === g)
        .flatMap((e) =>
          (e.forms.length ? e.forms : [null]).map((f) => ({
            id: id(e, f),
            year: f ? e.year : null,
            variant: f?.id,
            variantText: l === 'ko' ? { ga: '가형', na: '나형' }[f?.id] : f?.id.toUpperCase(),
            text: label(e, f, l),
            url: url(e, f, l),
          })),
        ),
    launch: (action, l, native) => native(action),
    review: (n, l, native) => native('concept'),
    native(action, l) {
      if (lang !== l) {
        const next = new URL(url(exam, form, l));
        next.searchParams.set('resume', action);
        location.assign(next.href);
        return;
      }
      location.hash = target(action);
      const panel = document.getElementById('exam');
      const frame = panel.querySelector('iframe');
      if (frame) frame.hidden = action !== 'solve';
      if (action === 'solve' && !frame) {
        const preview = document.createElement('iframe');
        preview.title = label(exam, form, l);
        preview.src = form.paperUrl;
        preview.style.cssText = 'width:100%;height:56dvh;border:1px solid #d9e2f0;border-radius:10px';
        panel.querySelector('.kmo-actions').after(preview);
      }
      requestAnimationFrame(() => {
        if (action === 'print') document.getElementById('kmo-print-btn').click();
        if (action === 'grade') panel.querySelector('form')?.scrollIntoView({ block: 'start' });
      });
    },
    mounted(native, show) {
      const action = params.get('resume');
      if (['solve', 'grade', 'concept', 'history', 'print'].includes(action)) {
        history.replaceState(history.state, '', url(exam, form, lang));
        native(action);
      }
      document.getElementById('desk-return').onclick = () => {
        history.replaceState(history.state, '', location.pathname + location.search);
        show();
      };
    },
  });
})();
