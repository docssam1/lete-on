// One round at a time. The native pages retain paper access, diagnostics and the student's records.
(() => {
  'use strict';
  const base = document.currentScript.src;
  const languages = ['ko', 'en', 'zh-Hans'];
  function mount(model) {
    const host = document.createElement('div');
    host.id = 'exam-desk';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML =
      '<link rel="stylesheet"><main id="desk"></main><dialog id="popup"></dialog><div id="print"></div>';
    const $ = (q) => shadow.querySelector(q),
      root = $('#desk'),
      dlg = $('#popup');
    const style = $('link');
    style.href = new URL('exam-desk.css?v=270102-editions', base).href;
    const names = ['한국어', 'English', '中文'],
      num = (n) => String(n).padStart(2, '0');
    let lang = languages.includes(model.lang) ? model.lang : 'ko';
    const T = (ko, en, zh) => (lang === 'ko' ? ko : lang === 'en' ? en : zh);
    let view = 'home',
      focusBack,
      modal,
      shown = false;
    const count = model.count || 0,
      letters = 'ABCDE',
      questions = Array.from({ length: count }, (_, i) => i + 1);
    const key = 'gfield:desk:1:' + model.id;
    const empty = () => Array(count).fill('');
    const fresh = () => ({
      answers: empty(),
      marks: empty(),
      flags: [],
      no: 1,
      mode: model.manualOnly ? 'mark' : 'input',
      until: 0,
      result: null,
    });
    const N = (n) => T(n + '번', 'Q' + n, '第' + n + '题');
    let local = true;
    function read(id) {
      try {
        const o = JSON.parse(sessionStorage.getItem('gfield:desk:1:' + id));
        if (!o || !Array.isArray(o.answers) || !Array.isArray(o.marks) || !Array.isArray(o.flags))
          return;
        if (
          o.answers.some((v) => typeof v !== 'string' || !/^(?:[A-E]|[0-9]{0,3})$/.test(v)) ||
          o.marks.some((m) => !['', 'wrong', 'blank'].includes(m))
        )
          return;
        if (o.result) {
          const { states, score, responses } = o.result;
          if (
            !Array.isArray(states) ||
            states.length !== o.answers.length ||
            states.some((t) => !['correct', 'wrong', 'blank', 'void'].includes(t)) ||
            !Array.isArray(responses) ||
            responses.length !== states.length
          )
            return;
          if (score && (!Number.isFinite(score.points) || !Number.isFinite(score.max))) return;
        }
        return o;
      } catch {
        local = false;
      }
    }
    let s = read(model.id);
    if (!s || s.answers.length !== count || s.marks.length !== count || !questions.includes(s.no))
      s = fresh();
    const native = model.draft?.();
    if (!s.result && native?.length === count && native.some(Boolean) && !s.answers.some(Boolean))
      s.answers = native;
    function save() {
      try {
        sessionStorage.setItem(key, JSON.stringify(s));
      } catch {
        local = false;
      }
    }
    const titleText = () => esc(model.title(lang));
    const homeText = () => T('시험 홈', 'Exam home', '试卷首页');
    const gradeText = () => model.gradeLabel?.(T) || T('답안 채점', 'Mark answers', '核对答案');
    const reportText = () => T('채점 결과', 'Results', '评分结果');
    const goText = () => T('채점하기', 'Score paper', '评分');
    const label = (state) =>
      ({
        correct: T('정답', 'Correct', '答对'),
        wrong: T('오답', 'Incorrect', '答错'),
        blank: T('미응답', 'Blank', '未作答'),
        void: T('무효', 'Voided', '取消计分'),
      })[state];
    const answered = () => s.answers.filter((a, i) => !skip(i + 1) && a !== '').length;
    const skip = (n) => !!model.voided?.includes(n);
    const total = count - (model.voided?.length || 0);
    const icons = {
      left: 'M15 5l-7 7 7 7',
      right: 'M9 5l7 7-7 7',
      arrow: 'M4 12h16m-7-7 7 7-7 7',
      back: 'M20 12H4m7-7-7 7 7 7',
      close: 'M5 5l14 14M19 5L5 19',
      print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
      clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
      paper: 'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h5',
      pen: 'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4M4 20h16',
      check: 'M4 12l5 5 11-11',
      chart: 'M4 4v16h16M9 15v-3m5 3V6m5 9V9',
      bookmark: 'M6 3h12v18l-6-4-6 4z',
      grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
      out: 'M14 4h6v6M20 4L9 15M10 5H4v15h15v-6',
      book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
      score: 'M5 5h14v16H5zM9 3h6v4H9zM9 13l2 2 4-5',
      trophy: 'M7 4h10v4c0 11-10 11-10 0zM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v4m-4 1h8',
      more: 'M5 9l7 7 7-7',
      reset: 'M4 11a8 8 0 1 1 1 6M4 4v7h7',
    };
    const I = (k) =>
      '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>';
    const esc = (t) =>
      String(t).replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
      );
    const math = (t) =>
      esc(t).replace(
        /(\d+π?[⁰¹²³⁴⁵⁶⁷⁸⁹]*|π|\ba)\s*\/\s*(\d+π?|b\b|\(\d+ × \d+\))/g,
        '<span class="frac"><span>$1</span><span>$2</span></span>',
      );
    const b = (a, label, cls = '', extra = '') =>
      '<button type="button" data-act="' +
      a +
      '" class="' +
      cls +
      '" ' +
      extra +
      '>' +
      label +
      '</button>';
    const ext = (url, t) =>
      '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + t + I('out') + '</a>';
    const back = (label, a = 'home') => b(a, I('back') + label, 'back');
    const disabled = (val) => (val ? 'disabled' : '');
    function illustration() {
      // Orthographic projection of an icosahedron. Every solid edge joins two adjacent vertices.
      const phi = (Math.sqrt(5) + 1) / 2,
        pts = [],
        faces = [],
        edges = [];
      for (let a of [-1, 1])
        for (let d of [-1, 1]) pts.push([0, a, d * phi], [a, d * phi, 0], [d * phi, 0, a]);
      const coords = pts.map(([x, y, z]) => {
        let u = 0.94 * x + 0.342 * z,
          w = 0.94 * z - 0.342 * x,
          t = 0.965 * y - 0.263 * w,
          h = 0.263 * y + 0.965 * w;
        return [
          Math.round(269 + 78 * (u * 0.966 - t * 0.259)),
          Math.round(166 + 78 * (u * 0.259 + t * 0.966)),
          h,
        ];
      });
      const dist = (a, d) => Math.hypot(...pts[a].map((x, j) => x - pts[d][j])) < 2.01;
      for (let j = 0; j < 12; j++)
        for (let k = j + 1; k < 12; k++)
          if (dist(j, k)) {
            edges.push([j, k]);
            for (let h = k + 1; h < 12; h++) if (dist(j, h) && dist(k, h)) faces.push([j, k, h]);
          }
      const xy = (i) => coords[i].slice(0, 2).join(','),
        depth = (f) => f.reduce((a, i) => a + coords[i][2], 0);
      const line = (f) => '<polygon points="' + f.map(xy).join(' ') + '"/>';
      const near = faces.sort((a, b) => depth(a) - depth(b)).filter((f) => depth(f) > 0);
      const fill = [
        '#153887',
        '#4b86fb',
        '#87c9ff',
        '#2a64e8',
        '#1441ac',
        '#609afa',
        '#163da9',
        '#3672ea',
        '#83ceff',
        '#245ddd',
      ];
      return `<svg class="art" aria-hidden="true" viewBox="0 0 530 336">
 <defs><linearGradient id="ice" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff" stop-opacity=".47"/><stop offset=".7" stop-color="#bcdfff" stop-opacity="0"/><stop offset="1" stop-color="#153b9d" stop-opacity=".18"/></linearGradient>
 <pattern id="ruled" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#759add" stroke-width=".75" fill="none"/></pattern>
 <radialGradient id="floor"><stop stop-color="#3d63a3" stop-opacity=".28"/><stop offset="1" stop-color="#759ce1" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="276" cy="314" rx="148" ry="14" fill="url(#floor)"/>
 <g fill="none" stroke="#678bcf" stroke-width=".9"><circle cx="269" cy="166" r="148.5" stroke-dasharray="3 4"/>
 <path d="M21 166h496M269 0v335M76 288L470 38M92 43l352 247" stroke-dasharray="4 5" opacity=".63"/>
 <ellipse cx="269" cy="166" rx="219" ry="65" transform="rotate(-24 269 166)"/>
 <path d="M80 106h12m-6-6v12M442 244h12m-6-6v12M443 54h9m-4-4v9"/>
 </g>
 <g stroke-linejoin="round" stroke="#1641a9" stroke-width="1">${near.map((f, k) => '<g fill="' + fill[k] + '" fill-opacity=".93">' + line(f) + '</g><g fill="url(#ice)">' + line(f) + '</g>').join('')}</g>
 <g stroke="#b3dfff" fill="none" stroke-width="1.1">${near.map(line).join('')}</g>
 <g stroke="#f4fbff" stroke-width=".8" opacity=".6" stroke-dasharray="4 4">${edges
   .filter((f) => depth(f) < 0)
   .map(([a, d]) => '<path d="M' + xy(a) + ' L' + xy(d) + '"/>')
   .join('')}</g>
 <path d="M69 255c19 40 133 8 225-32S478 118 469 77" fill="none" stroke="#ffb437" stroke-width="2.3"/>
 ${coords.map(([x, y, z]) => (z > 0 ? '<circle cx="' + x + '" cy="' + y + '" r="3.8" fill="#fff" stroke="#235bcb" stroke-width="1.3"/>' : '')).join('')}
 <circle cx="409" cy="158" r="5" fill="#ffae1a" stroke="#fff" stroke-width="1.5"/><circle cx="69" cy="255" r="4" fill="#2857ba"/><circle cx="469" cy="77" r="4" fill="#2857ba"/>
 </svg>`;
    }
    function header() {
      return `<header><div class="strip">${b('home', '<svg viewBox="0 0 32 30" aria-hidden="true"><path d="M1 5Q8 5 15 10V29Q8 25 1 24Z" fill="#275edc"/><path d="M17 10Q23 5 31 5V24Q23 25 17 29Z" fill="#123b92"/><path fill="#e9a335" d="M17 8Q22 2 29 1V4Q23 4 17 8"/></svg>G·MAP', 'logo', 'aria-label="' + homeText() + '"')}
 <span class="context">${view === 'home' ? T('경시 수학', 'Competition maths', '数学竞赛') : titleText()}</span>
 <nav aria-label="${T('언어', 'Language', '语言')}">${names.map((a, i) => b('lang:' + i, a, '', 'lang="' + languages[i] + '" aria-pressed="' + (lang === languages[i]) + '"')).join('')}</nav></div></header>`;
    }
    function open(content, kind) {
      focusBack = shadow.activeElement;
      modal = kind;
      dlg.innerHTML =
        '<div class="pophead"><h2 id="pop-title">' +
        content[0] +
        '</h2>' +
        b('close', I('close'), 'iconbtn', 'aria-label="' + T('닫기', 'Close', '关闭') + '"') +
        '</div>' +
        content[1];
      dlg.setAttribute('aria-labelledby', 'pop-title');
      if (!dlg.open) dlg.showModal();
    }
    function close() {
      if (dlg.open) dlg.close();
      modal = '';
    }
    function timer() {
      return b(
        s.until ? 'stopTime' : 'timer',
        I('clock') + '<span id="time">' + T('타이머', 'Timer', '计时器') + '</span>',
        'plain timer' + (s.until ? ' running' : ''),
      );
    }
    function tick() {
      if (!s.until || !$('#time')) return;
      const seconds = Math.max(0, Math.ceil((s.until - Date.now()) / 1000));
      $('#time').textContent = seconds
        ? num(Math.floor(seconds / 60)) + ':' + num(seconds % 60)
        : T('시간 종료', 'Time up', '时间到');
    }
    const original = () => model.original;
    const urlButton = (url, text, cls = '') =>
      '<a class="' + cls + '" href="' + esc(url) + '">' + text + '</a>';
    function returnLink() {
      // The normal page is hidden while the exam is open. Keep its validated study context.
      const study = document.getElementById('study-return-link');
      if (!study) return urlButton('./index.html?locale=' + lang, I('back') + ' G·MAP');
      const url = new URL(study.href);
      url.searchParams.set('locale', lang);
      return urlButton(url.href, I('back') + T('내 공부로 돌아가기', 'Back to my study', '返回我的学习'), 'study-back');
    }
    function yearPicker(expanded = false) {
      // Use the same destinations and paper IDs as the archive, including single-form years.
      const byYear = new Map();
      let current;
      for (const paper of model.rounds(model.group, lang)) {
        if (!paper.year) continue;
        if (!byYear.has(paper.year)) byYear.set(paper.year, []);
        byYear.get(paper.year).push(paper);
        if (paper.id === model.id) current = paper;
      }
      if (!current) return '';
      const years = [...byYear.keys()].sort((a, b) => b - a);
      const forms = byYear.get(current.year);
      const choice = (paper, label) => {
        const attr = ' aria-label="' + esc(paper.text) + '"';
        return paper === current
          ? '<span aria-current="page"' + attr + '>' + esc(label) + '</span>'
          : '<a href="' + esc(paper.url) + '"' + attr + '>' + esc(label) + '</a>';
      };
      const yearLink = (year) => {
        const list = byYear.get(year);
        const paper = year === current.year ? current :
          list.find((p) => p.variant === current.variant) || list[0];
        return choice(paper, year);
      };
      const all = T('전체 연도', 'All years', '全部年份');
      if (expanded) {
        const decades = [...new Set(years.map((y) => Math.floor(y / 10) * 10))];
        open([all, '<div class="decades">' + decades.map((d) =>
          '<section><h3>' + T(d + '년대', d + 's', d + ' 年代') + '</h3><div class="year-grid">' +
          years.filter((y) => y >= d && y < d + 10).map(yearLink).join('') + '</div></section>'
        ).join('') + '</div>'], 'years');
        $('.decades [aria-current]').scrollIntoView({ block: 'nearest' });
        return;
      }
      // Centre older selections in their neighbourhood. Expose every shortcut on narrow screens.
      const index = years.indexOf(current.year);
      const start = index < 8 ? 0 : Math.min(index - 3, years.length - 8);
      return '<nav class="paper-nav" aria-label="' + T('연도와 회차', 'Year and paper', '年份与试卷') + '">' +
        (forms.length > 1 ? '<div class="paper-forms">' +
          forms.map((p) => choice(p, p.variantText || p.text)).join('') + '</div>' : '') +
        (years.length > 8 && forms.length === 1
          ? '<span class="year-range">' + years.at(-1) + ' – ' + years[0] + '</span>'
          : '') +
        (years.length > 8 ? b('years', all + I('right'), 'all-years', 'aria-haspopup="dialog"') : '') +
        (years.length > 1 ? '<div class="year-grid">' +
          years.slice(start, start + 8).map(yearLink).join('') + '</div>' : '') +
        '</nav>';
    }
    function home() {
      const done = s.result;
      const draft = answered() || s.flags.length || s.until || model.resume;
      const actions = [
        !model.noGrade && count && ['print', 'print', model.printSheet
          ? T('시험지 인쇄', 'Print paper', '打印试卷')
          : T('답안지 인쇄', 'Print answer sheet', '打印答题纸')],
        !model.noGrade && [
          'solutions',
          'book',
          model.studyText?.(T) || T('문항별 풀이', 'Solutions', '逐题讲解'),
        ],
        ['history', 'chart', model.moreText?.(T) || T('학습 기록', 'Records', '学习记录')],
      ].filter(Boolean);
      const details = [
        count && ['paper', T(count + '문항', count + ' questions', count + ' 题')],
        model.duration && [
          'clock',
          T(model.duration + '분', model.duration + ' min', model.duration + ' 分钟'),
        ],
        model.max && [
          'trophy',
          T(model.max + '점 만점', model.max + ' points', '满分 ' + model.max + ' 分'),
        ],
      ].filter(Boolean);
      return (
        '<div class="wrap home"><div class="home-top"><h1>' +
        (model.heading?.(T) || T('기출문제', 'Past papers', '历届试题')) +
        '</h1>' +
        b('rounds', I('grid') + T('다른 회차', 'Other papers', '其他试卷'), 'plain') +
        '</div>' +
        yearPicker() +
        '<section class="cover"><div class="blueprint"></div>' +
        illustration() +
        '<div class="cover-text"><div class="edition"><span></span>' +
        model.edition(T) +
        '</div><h2>' +
        titleText() +
        '</h2>' +
        '<div class="spec">' +
        details.map(([ic, t]) => '<span>' + I(ic) + t + '</span>').join('') +
        '</div>' +
        '<div class="actions">' +
        (done
          ? b('report', reportText() + I('arrow'), 'primary') +
            b('restart', T('다시 풀기', 'Retake', '重新作答'), 'secondary')
          : b(
              'solve',
              (draft
                ? T('이어서 풀기', 'Resume', '继续作答')
                : model.startText?.(T) || T('시험 풀기', 'Start exam', '开始答题')) + I('arrow'),
              'primary',
            ) + (model.noGrade ? '' : b('grade', gradeText(), 'secondary'))) +
        '</div>' +
        (done
          ? '<div class="resume">' + resultLabel(done) + '</div>'
          : draft
            ? '<div class="resume">' +
              T('입력한 답 ', 'Answered ', '已作答 ') +
              answered() +
              ' / ' +
              total +
              '</div>'
            : '') +
        '</div></section>' +
        '<div class="tools">' +
        actions.map(([a, ic, t]) => b(a, '<span>' + I(ic) + '</span>' + t + I('right'))).join('') +
        '</div>' +
        '<footer>' +
        returnLink() +
        (original() ? ext(original(), model.sourceText(T)) : '') +
        '</footer></div>'
      );
    }
    function rounds(group = model.group) {
      const groups = model.groups?.(T) || [];
      const papers = model.rounds(group, lang);
      const choices = papers
        .map((r) => {
          const state = read(r.id);
          const note = state?.result
            ? resultLabel(state.result)
            : state?.answers?.some(Boolean)
              ? T('이어서 풀기', 'Resume', '继续作答')
              : '';
          return r.id === model.id
            ? b('close', esc(r.text) + I('check'), 'here')
            : urlButton(
                r.url,
                esc(r.text) + (note ? '<small>' + note + '</small>' : ''),
                state?.result ? 'done' : '',
              );
        })
        .join('');
      open(
        [
          T('다른 회차', 'Other papers', '其他试卷'),
          '<div class="switch">' +
            groups
              .map(([id, name]) =>
                b('group:' + id, esc(name), '', 'aria-pressed="' + (String(id) === String(group)) + '"'),
              )
              .join('') +
            '</div><div class="rounds">' +
            choices +
            '</div>',
        ],
        'rounds',
      );
    }
    function sheet(manual = false) {
      return (
        '<div class="numbers">' +
        questions
          .map((n) => {
            const st = manual ? s.marks[n - 1] : s.answers[n - 1] ? 'answered' : '';
            const flag = !manual && s.flags.includes(n);
            return b(
              (manual ? 'mark:' : 'num:') + n,
              n + (skip(n) ? ' –' : st === 'wrong' ? ' ×' : st === 'blank' ? ' –' : ''),
              'cell ' + st + (!manual && n === s.no ? ' active' : '') + (flag ? ' flagged' : ''),
              'aria-label="' +
                N(n) +
                ' ' +
                (skip(n)
                  ? label('void')
                  : manual
                    ? st
                      ? label(st)
                      : ''
                    : s.answers[n - 1] || label('blank')) +
                '" ' +
                disabled(skip(n) && (manual || !model.allowVoidReview)),
            );
          })
          .join('') +
        '</div>'
      );
    }
    function choices(n, inline = false, values) {
      if (skip(n)) return '<span>' + label('void') + '</span>';
      if (model.numeric)
        return (
          '<input class="numeric" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="' +
          N(n) +
          '" data-answer="' +
          n +
          '" value="' +
          esc(s.answers[n - 1]) +
          '" placeholder="000–999">'
        );
      const options = values || (inline && model.options?.[n - 1]);
      return [...letters]
        .map((c, k) =>
          b(
            'pick:' + n + ':' + c,
            '<span>' + c + '</span>' + (options ? math(options[k]) : ''),
            inline ? 'option' : '',
            'aria-label="' +
              N(n) +
              ' ' +
              c +
              (options ? ' ' + esc(options[k]) : '') +
              '" aria-pressed="' +
              (s.answers[n - 1] === c) +
              '"',
          ),
        )
        .join('');
    }
    const progressText = () => answered() + ' / ' + total;
    function solve() {
      const n = s.no,
        marked = s.flags.includes(n);
      const next = questions.find((q) => q > n && (model.allowVoidReview || !skip(q))),
        prev = questions.filter((q) => q < n && (model.allowVoidReview || !skip(q))).pop();
      return (
        '<div class="wrap"><div class="pagebar">' +
        back(homeText()) +
        '<div>' +
        (model.duration ? timer() : '') +
        b('grid', I('grid') + '<span data-total>' + progressText() + '</span>', 'plain compact') +
        '</div></div>' +
        '<div class="split"><section class="sheet"><div class="qtop"><h1>' +
        N(n) +
        ' <small>/ ' +
        count +
        '</small></h1>' +
        b(
          'flag',
          I('bookmark') + T('다시 보기', 'Flag', '标记'),
          'plain mark',
          'aria-pressed="' + marked + '"',
        ) +
        '</div>' +
        '<div id="problem" class="problem"></div><div class="options ' +
        (model.numeric ? 'number-box' : model.options?.[n - 1].some((o) => o.length > 7) ? 'wide' : '') +
        '">' +
        choices(n, true) +
        '</div>' +
        '<div class="move">' +
        b(
          'num:' + (prev || 1),
          I('left') + T('이전', 'Previous', '上一题'),
          'textbtn',
          disabled(!prev),
        ) +
        (next
          ? b('num:' + next, T('다음 문제', 'Next', '下一题') + I('right'), 'primary')
          : b('submit', goText(), 'primary mobile-only')) +
        '</div>' +
        (original()
          ? '<small class="origin">' + ext(original(), model.sourceText(T)) + '</small>'
          : '') +
        '</section>' +
        '<aside class="sheet side"><h2>' +
        T('내 답안', 'Answers', '答题卡') +
        '<small data-total>' +
        progressText() +
        '</small></h2><div class="progress"><i style="width:' +
        (answered() * 100) / total +
        '%"></i></div>' +
        sheet() +
        b('submit', goText(), 'primary block') +
        '</aside></div>' +
        (next
          ? '<div class="phone-submit">' + b('submit', goText(), 'secondary block') + '</div>'
          : '') +
        '</div>'
      );
    }
    const markCount = (type) => s.marks.filter((m) => m === type).length;
    let brush = 'wrong';
    function grade() {
      const manual = s.mode === 'mark',
        marked = markCount('wrong') + markCount('blank');
      return (
        '<div class="wrap grade">' +
        back(homeText()) +
        '<h1>' +
        gradeText() +
        '</h1><section class="sheet">' +
        (model.manualOnly
          ? ''
          : '<div class="tabs">' +
            b('input', T('답 입력', 'Enter answers', '输入答案'), '', 'aria-pressed="' + !manual + '"') +
            b(
              'manual',
              T('오답 번호 선택', 'Mark missed questions', '标出错题'),
              '',
              'aria-pressed="' + manual + '"',
            ) +
            '</div>') +
        (manual
          ? '<p>' +
            T(
              '직접 채점한 오답과 미응답만 표시하세요. 나머지는 정답으로 계산합니다.',
              'Mark incorrect and blank answers only. Other items count as correct.',
              '请标出错题和未作答的题。其余按答对计算。',
            ) +
            '</p><div class="brushes">' +
            ['wrong', 'blank']
              .map((m) =>
                b(
                  'brush:' + m,
                  (m === 'wrong' ? '× ' : '– ') + label(m),
                  m,
                  'aria-pressed="' + (brush === m) + '"',
                ),
              )
              .join('') +
            '</div>' +
            sheet(true)
          : '<p>' +
            (model.numeric
              ? T(
                  '000은 답입니다. 풀지 않은 문제는 비워 두세요.',
                  '000 is an answer. Leave unanswered questions blank.',
                  '000 是有效答案。未作答的题请留空。',
                )
              : T(
                  '같은 답을 한 번 더 누르면 지워집니다.',
                  'Tap a choice again to clear it.',
                  '再次点选同一选项即可取消。',
                )) +
            '</p>' +
            '<div class="omr">' +
            questions
              .filter((n) => n % 5 === 1)
              .map(
                (start) =>
                  '<div>' +
                  questions
                    .slice(start - 1, start + 4)
                    .map((n) => '<div class="answerline"><b>' + n + '</b>' + choices(n) + '</div>')
                    .join('') +
                  '</div>',
              )
              .join('') +
            '</div>') +
        '<div class="grade-end"><span data-total>' +
        (manual
          ? label('wrong') + ' ' + markCount('wrong') + '　' + label('blank') + ' ' + markCount('blank')
          : progressText()) +
        '</span>' +
        b(
          'submit',
          manual && !marked ? T('모두 맞았어요', 'All correct', '全部答对') : goText(),
          'primary',
          disabled(!manual && !answered()),
        ) +
        '</div></section></div>'
      );
    }
    function confirm() {
      const manual = view === 'grade' && s.mode === 'mark',
        correct = total - markCount('wrong') - markCount('blank');
      if (!manual && !answered()) {
        open(
          [
            T('답을 입력하세요', 'Enter an answer first', '请先作答'),
            '<p>' +
              T(
                '아직 답을 하나도 입력하지 않았어요.',
                'No answers have been entered.',
                '还没有填写答案。',
              ) +
              '</p>',
          ],
          'empty',
        );
        return;
      }
      const note = manual
        ? T(
            '표시하지 않은 ' + correct + '문항을 정답으로 기록합니다.',
            correct + ' unmarked items will count as correct.',
            '未标记的 ' + correct + ' 道题计为答对。',
          )
        : T('입력한 답 ', 'Answered ', '已作答 ') +
          progressText() +
          '　' +
          label('blank') +
          ' ' +
          (total - answered());
      open(
        [
          T('이대로 채점할까요?', 'Score this paper?', '确认评分？'),
          '<p>' +
            note +
            '</p><div class="popactions">' +
            b('close', T('다시 확인', 'Go back', '返回检查'), 'secondary') +
            b(
              'finish',
              manual && correct === total
                ? T('전부 정답으로 기록', 'Record full marks', '确认全部答对')
                : goText(),
              'primary',
            ) +
            '</div>',
        ],
        'confirm',
      );
    }
    function resultLabel(record) {
      return record.score
        ? record.score.points + ' / ' + record.score.max
        : T('정답 ', 'Correct ', '答对 ') +
            record.states.filter((x) => x === 'correct').length +
            ' / ' +
            record.states.filter((x) => x !== 'void').length;
    }
    function report() {
      const r = s.result,
        score = r.score,
        state = (n) => r.states[n - 1];
      const wrong = questions.filter((n) => state(n) === 'wrong'),
        blank = questions.filter((n) => state(n) === 'blank');
      const groups = new Map();
      for (const n of questions) {
        const topic = model.topic?.(n, lang);
        if (!topic || skip(n)) continue;
        if (!groups.has(topic)) groups.set(topic, { topic, right: 0, size: 0, wrong: [] });
        const row = groups.get(topic);
        row.size++;
        if (state(n) === 'correct') row.right++;
        if (state(n) === 'wrong') row.wrong.push(n);
      }
      const ordered = [...groups.values()].sort(
        (a, b) => b.wrong.length - a.wrong.length || a.wrong[0] - b.wrong[0],
      );
      const first = ordered[0]?.wrong[0] || wrong[0] || blank[0];
      const details =
        (model.comparison?.(score, T, lang, ext) || '') +
        (r.saved === false
          ? '<p>' +
            T(
              '이 기기에 성적을 저장하지 못했어요.',
              'Could not save the result on this device.',
              '无法在本机保存成绩。',
            ) +
            '</p>'
          : '');
      const studyText = model.studyText?.(T) || T('문항별 풀이', 'Solutions', '逐题讲解');
      return (
        '<div class="wrap results"><div class="pagebar">' +
        back(homeText()) +
        b('grade', T('답안 수정', 'Edit answers', '修改答案'), 'plain') +
        '</div><h1>' +
        reportText() +
        '</h1>' +
        '<div class="report-top sheet"><div class="summary"><div class="points">' +
        (score ? score.points + '<small> / ' + score.max + '</small>' : resultLabel(r)) +
        '</div>' +
        '<div class="stats">' +
        ['correct', 'wrong', 'blank']
          .map(
            (t) =>
              '<span class="' +
              t +
              '">' +
              label(t) +
              ' <b>' +
              r.states.filter((x) => x === t).length +
              '</b></span>',
          )
          .join('') +
        '</div>' +
        '<div class="segments" style="grid-template-columns:repeat(' +
        count +
        ',1fr)">' +
        r.states.map((t) => '<i class="' + t + '"></i>').join('') +
        '</div>' +
        details +
        '</div>' +
        '<div class="priority"><h2>' +
        (first
          ? wrong.length
            ? T('먼저 복습할 문제', 'Start here', '优先复习')
            : T('건너뛴 문제', 'Skipped questions', '未作答题')
          : T('모두 맞혔어요', 'All correct', '全部答对')) +
        '</h2>' +
        (first
          ? '<h3>' +
            N(first) +
            '　' +
            esc(model.itemTitle?.(first, lang) || model.topic?.(first, lang) || '') +
            '</h3>' +
            b(
              'review:' + first,
              N(first) +
                ' ' +
                (model.reviewText?.(T) || T('풀이 보기', 'solution', '讲解')) +
                I('arrow'),
              'primary',
            )
          : b('solutions', studyText, 'primary')) +
        '</div></div>' +
        '<div class="report-bottom">' +
        (ordered.length
          ? '<section class="sheet"><h2>' +
            T('영역별 정답 수', 'Correct by topic', '分项答对题数') +
            '</h2>' +
            ordered
              .map(
                (g) =>
                  '<div class="statrow"><span>' +
                  esc(g.topic) +
                  '</span><div class="bar"><i style="width:' +
                  (100 * g.right) / g.size +
                  '%"></i></div><b>' +
                  g.right +
                  ' / ' +
                  g.size +
                  '</b></div>',
              )
              .join('') +
            '</section>'
          : '') +
        '<section class="sheet"><h2>' +
        T('오답과 미응답', 'Questions to revisit', '错题和未作答题') +
        '</h2><div class="misses">' +
        [...wrong, ...blank]
          .map((n) => b('review:' + n, N(n) + (state(n) === 'wrong' ? ' ×' : ' –'), state(n)))
          .join('') +
        '</div>' +
        b('solutions', studyText + I('right'), 'plain') +
        '</section></div>' +
        '<details class="sheet details"><summary>' +
        T('문항별 채점표', 'Question breakdown', '逐题核对') +
        '</summary>' +
        questions
          .map((n) =>
            b(
              'review:' + n,
              '<b>' +
                N(n) +
                '</b><span>' +
                esc(model.itemTitle?.(n, lang) || '') +
                '</span><span>' +
                esc(r.responses[n - 1] || '') +
                '</span><span>' +
                esc(model.key?.(n) || '') +
                '</span><em class="' +
                state(n) +
                '">' +
                label(state(n)) +
                '</em>' +
                I('right'),
              'detailrow',
            ),
          )
          .join('') +
        '</details>' +
        b(
          'history',
          model.moreText?.(T) || T('상세 진단과 기록', 'Analysis and history', '详细分析与记录'),
          'plain',
        ) +
        '</div>'
      );
    }
    const shellStyle = document.createElement('style');
    shellStyle.textContent =
      'html[data-exam-desk] body{display:block!important;background:#f5f7fb!important;margin:0!important;padding:0!important;max-width:none!important}html[data-exam-desk] body>:not(#exam-desk,dialog,script,style,link){display:none!important} #desk-return{display:block;margin:12px auto;border:1px solid #c9d7ec;background:white;color:#184396;min-height:42px;padding:8px 18px;border-radius:10px;font-weight:bold}#desk-return[hidden]{display:none}@media print{#desk-return{display:none!important}}';
    const returnBtn = document.createElement('button');
    returnBtn.id = 'desk-return';
    returnBtn.type = 'button';
    returnBtn.hidden = true;
    function show() {
      if (model.valid && !model.valid()) {
        location.reload();
        return;
      }
      returnBtn.hidden = true;
      shown = true;
      host.hidden = false;
      document.documentElement.dataset.examDesk = 'on';
      go('home');
    }
    function legacy(action) {
      close();
      shown = false;
      host.hidden = true;
      delete document.documentElement.dataset.examDesk;
      returnBtn.hidden = false;
      returnBtn.textContent = '← ' + model.title(lang) + ' · ' + homeText();
      window.scrollTo(0, 0);
      model.native?.(action, lang);
    }
    returnBtn.onclick = show;
    function render() {
      host.dataset.view = view;
      host.lang = lang;
      root.innerHTML =
        header() +
        (local
          ? ''
          : '<div class="notice">' +
            T(
              '이 화면을 벗어나면 답안이 사라집니다.',
              'Answers will not persist after you leave.',
              '离开后将不保留答案。',
            ) +
            '</div>') +
        { home, solve, grade, report }[view]();
      tick();
      if (view === 'solve') {
        const node = $('#problem');
        const question = s.no;
        model.problem?.(node, question, lang, T, math, ext, (values) => {
          if (!node.isConnected || !values) return;
          const row = $('.options');
          row.classList.add('with-values');
          row.classList.toggle('wide', values.some(value => value.length > 5 && !/^\d+\/\d+$/.test(value)));
          row.innerHTML = choices(question, true, values);
        });
      }
    }
    function go(next) {
      close();
      view = next;
      render();
      window.scrollTo(0, 0);
      const h = $('h1');
      if (h) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }
    }
    function refresh(action) {
      save();
      render();
      const target = shadow.querySelector('[data-act="' + action + '"]');
      target?.focus({ preventScroll: true });
    }
    function commit() {
      const manual = view === 'grade' && s.mode === 'mark';
      const responses = manual ? empty() : s.answers.slice();
      const states = questions.map((n) =>
        skip(n)
          ? 'void'
          : manual
            ? s.marks[n - 1] || 'correct'
            : !responses[n - 1]
              ? 'blank'
              : model.accept(n, responses[n - 1])
                ? 'correct'
                : 'wrong',
      );
      const result = { states, responses, manual };
      const calculated = model.submit(result);
      if (!calculated) {
        open(
          [
            T('채점 기준을 확인할 수 없어요', 'Scoring unavailable', '暂时无法评分'),
            '<p>' +
              T('입력한 답은 그대로 남아 있어요.', 'Your entries are still here.', '已保留作答记录。') +
              '</p>',
          ],
          'error',
        );
        return;
      }
      result.saved = calculated.saved;
      result.score = calculated.score || null;
      s.result = result;
      s.until = 0;
      s.mode = manual ? 'mark' : 'input';
      save();
      go('report');
    }
    let printView;
    function fitPreview() {
      if (!printView) return;
      const { stack } = printView;
      stack.style.setProperty('--sheet-scale', Math.min(1, (host.clientWidth - 18) / 792));
    }
    function leavePreview() {
      if (!printView) return;
      const { top, trigger } = printView;
      printView = null;
      delete host.dataset.preview;
      $('.print-bar').remove();
      $('#print').replaceChildren();
      window.removeEventListener('resize', fitPreview);
      window.scrollTo(0, top);
      trigger?.focus({ preventScroll: true });
    }
    shadow.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && printView) leavePreview();
    });
    async function printing(mode = model.printSheet ? 'paper' : 'answers') {
      const paper = $('#print');
      const top = printView?.top ?? window.scrollY;
      const trigger = printView?.trigger || shadow.activeElement;
      const title = model.title(lang);
      const bar = document.createElement('div');
      bar.className = 'print-bar';
      const tabs = [
        ...(model.printSheet ? [['paper', T('문제지', 'Paper', '试卷')]] : []),
        ...(!model.printSheet ? [['answers', T('답안지', 'Answer sheet', '答题纸')]] : []),
        ...(model.key ? [['key', T('정답표', 'Answer key', '参考答案')]] : []),
      ];
      bar.innerHTML = '<div>' + b('closePrint', I('back') + homeText(), 'back', 'aria-label="' + homeText() + '"') +
        (tabs.length === 1 ? '<strong>' + tabs[0][1] + '</strong>' :
          '<div class="tabs">' + tabs.map(([id, label]) =>
            b('sheet:' + id, label, '', 'aria-pressed="' + (mode === id) + '"')).join('') + '</div>') +
        '<small></small>' + b('printStudent', I('print') + T('인쇄', 'Print', '打印'), 'primary', 'disabled') + '</div>';
      $('.print-bar')?.remove();
      paper.before(bar);
      const status = document.createElement('div');
      status.className = 'print-status';
      status.setAttribute('role', 'status');
      status.textContent = T('시험지를 준비하고 있어요.', 'Preparing pages…', '正在准备试卷…');
      const stack = document.createElement('div');
      stack.className = 'print-stack';
      stack.setAttribute('aria-busy', 'true');
      paper.replaceChildren(status, stack);
      printView = { stack, top, trigger };
      host.dataset.preview = mode;
      window.addEventListener('resize', fitPreview);
      fitPreview();
      window.scrollTo(0, 0);
      bar.querySelector('[aria-pressed=true], [data-act="closePrint"]').focus({ preventScroll: true });
      try {
        const { build } = await import(new URL('exam-print.js?v=270102-1', base));
        if (!stack.isConnected) return;
        const pages = await build({ title, model, stack, lang, T, math }, mode);
        if (!stack.isConnected || !pages) return;
        stack.removeAttribute('aria-busy');
        status.replaceChildren();
        bar.querySelector('small').textContent = 'A4 · ' + T(pages + '쪽', pages + (pages === 1 ? ' page' : ' pages'), pages + ' 页');
        bar.querySelector('[data-act="printStudent"]').disabled = false;
      } catch (error) {
        if (!stack.isConnected) return;
        console.warn('Paper preview unavailable', error);
        stack.replaceChildren();
        status.innerHTML = '<p>' +
          T('문제지를 불러오지 못했습니다.', 'Unable to load this paper.', '试卷加载失败。') +
          '</p>' + b('sheet:' + mode, T('다시 시도', 'Retry', '重试'), 'secondary');
      }
    }
    function selectLang(newLang) {
      if (!languages.includes(newLang)) return;
      lang = newLang;
      const u = new URL(location.href);
      u.searchParams.set('locale', lang);
      history.replaceState(history.state, '', u);
      model.locale?.(lang);
      render();
    }
    shadow.addEventListener('input', (e) => {
      const no = Number(e.target.dataset.answer);
      if (!no) return;
      const value = e.target.value
        .normalize('NFKC')
        .replace(/[^0-9]/g, '')
        .slice(0, 3);
      s.answers[no - 1] = e.target.value = value;
      save();
      for (const el of shadow.querySelectorAll('[data-total]')) el.textContent = progressText();
      if (view === 'solve') {
        $('.progress i').style.width = (answered() * 100) / total + '%';
        $('[data-act="num:' + no + '"]')?.classList.toggle('answered', !!value);
      } else $('[data-act="submit"]').disabled = !answered();
    });
    shadow.addEventListener('click', (e) => {
      const el = e.target.closest('[data-act]');
      if (!el || el.disabled) return;
      const a = el.dataset.act,
        [event, arg, c] = a.split(':'),
        n = Number(arg);
      switch (event) {
        case 'home':
          go('home');
          return;
        case 'lang':
          selectLang(languages[n]);
          return;
        case 'years':
          yearPicker(true);
          return;
        case 'rounds':
          rounds();
          return;
        case 'group':
          rounds(arg);
          return;
        case 'close':
          close();
          return;
        case 'history':
          if (model.hasHistory && !model.hasHistory()) {
            open([
              T('학습 기록', 'Records', '学习记录'),
              '<p>' +
                T(
                  '채점한 시험이 아직 없어요.',
                  'No papers have been marked yet.',
                  '还没有已评分的试卷。',
                ) +
                '</p>',
            ]);
          } else legacy('history');
          return;
        case 'solve':
        case 'grade':
          if (event === 'solve' && model.openSource) {
            window.open(original(), '_blank', 'noopener,noreferrer');
            return;
          }
          if (event === 'grade' && model.scoringOptions) {
            open(
              [
                T('시험지 배점 확인', 'Check the scoring rules', '确认计分方式'),
                '<p>' +
                  T(
                    '시험지에 적힌 문항 수와 기본점수를 선택하세요.',
                    'Match the question counts and starting points on your paper.',
                    '请按试卷上的题数和起始分选择。',
                  ) +
                  '</p><p>' +
                  model.scoreNote(T) +
                  '</p><div class="print-actions">' +
                  model
                    .scoringOptions(T)
                    .map((r) => urlButton(r.url, esc(r.text), 'secondary'))
                    .join('') +
                  ext(original(), model.sourceText(T)) +
                  '</div>',
              ],
              'scoring',
            );
            return;
          }
          if (model.launch) {
            model.launch(event, lang, legacy);
            return;
          }
          if (view === 'report') s.mode = s.result.manual ? 'mark' : 'input';
          if (event === 'solve') model.load?.();
          go(event);
          return;
        case 'pick':
          s.answers[n - 1] = s.answers[n - 1] === c ? '' : c;
          if (view === 'solve') {
            save();
            for (const opt of shadow.querySelectorAll('.option'))
              opt.setAttribute('aria-pressed', String(opt.dataset.act.endsWith(':' + s.answers[n - 1])));
            for (const node of shadow.querySelectorAll('[data-total]'))
              node.textContent = progressText();
            $('.progress i').style.width = (answered() * 100) / total + '%';
            $('[data-act="num:' + n + '"]')?.classList.toggle('answered', !!s.answers[n - 1]);
            return;
          }
          break;
        case 'num':
          s.no = n;
          save();
          go('solve');
          return;
        case 'flag':
          s.flags = s.flags.includes(s.no) ? s.flags.filter((x) => x !== s.no) : [...s.flags, s.no];
          break;
        case 'grid':
          open(
            [T('내 답안', 'Answers', '答题卡'), sheet() + b('submit', goText(), 'primary block')],
            'grid',
          );
          return;
        case 'timer':
          s.until = Date.now() + model.duration * 60000;
          break;
        case 'stopTime':
          s.until = 0;
          break;
        case 'input':
        case 'manual':
          s.mode = event === 'manual' ? 'mark' : 'input';
          break;
        case 'brush':
          brush = arg;
          break;
        case 'mark':
          s.marks[n - 1] = s.marks[n - 1] === brush ? '' : brush;
          break;
        case 'submit':
          confirm();
          return;
        case 'finish':
          commit();
          return;
        case 'report':
          go('report');
          return;
        case 'restart':
          open(
            [
              T('다시 풀까요?', 'Start over?', '重新作答？'),
              '<p>' +
                T(
                  '현재 답안은 지워지고 저장한 성적은 남습니다.',
                  'This clears current answers and keeps saved results.',
                  '清空本次答案，保留已保存的成绩。',
                ) +
                '</p><div class="popactions">' +
                b('close', T('취소', 'Cancel', '取消'), 'secondary') +
                b('clear', T('다시 풀기', 'Retake', '重新作答'), 'primary') +
                '</div>',
            ],
            'clear',
          );
          return;
        case 'clear':
          s = fresh();
          model.clear?.();
          save();
          go(model.manualOnly ? 'grade' : 'solve');
          return;
        case 'solutions':
        case 'review':
          if (model.explanation) {
            const no = n || 1;
            const [title, explanation] = model.explanation(no, lang, T, math);
            open(
              [
                title,
                explanation +
                  '<div class="popactions">' +
                  b(
                    'review:' + (no - 1),
                    T('이전 문제', 'Previous', '上一题'),
                    'secondary',
                    disabled(no === 1),
                  ) +
                  b(
                    'review:' + (no + 1),
                    T('다음 문제', 'Next', '下一题'),
                    'primary',
                    disabled(no === count),
                  ) +
                  '</div>',
              ],
              'explanation',
            );
            return;
          }
          model.review(n || 1, lang, legacy);
          return;
        case 'print':
          printing();
          return;
        case 'sheet':
          printing(arg);
          return;
        case 'closePrint':
          leavePreview();
          return;
        case 'printStudent':
          if (printView && printView.stack.getAttribute('aria-busy') !== 'true') window.print();
          return;
      }
      refresh(a);
    });
    const pageRules = document.createElement('style');
    pageRules.textContent = '@page{size:A4;margin:0}';
    window.addEventListener('beforeprint', () => {
      if (shown && printView?.stack.querySelector('.page')) document.head.append(pageRules);
    });
    window.addEventListener('afterprint', () => {
      pageRules.remove();
    });
    dlg.addEventListener('close', () => {
      if (focusBack?.isConnected) focusBack.focus({ preventScroll: true });
    });
    style.onload = () => {
      show();
      if (model.startGrading && !s.result) go('grade');
      else if (questions.includes(model.startQuestion) && (model.allowVoidReview || !skip(model.startQuestion))) {
        s.no = model.startQuestion;
        go('solve');
      }
      model.mounted?.(legacy, show);
    };
    document.head.append(shellStyle);
    host.hidden = true;
    document.body.prepend(returnBtn, host);
    if (model.duration)
      setInterval(() => {
        if (shown) tick();
      }, 1000);
  }
  window.GFIELDExamDesk = { mount };
})();
