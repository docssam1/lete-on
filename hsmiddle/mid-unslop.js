/* 황소 중등 대비 디자인 — 기존 화면 위에 얹는 한 겹. 원래 기능 코드는 고치지 않는다.
   이 파일은 hsm-cloud.js 바로 뒤에 둔다(응시 기록을 두 번 부르지 않으려고).
   unslop by Damir Sokolovsky (@heydamir), CC BY 4.0 방식을 따름. */
(() => {
  const page = document.documentElement.dataset.mp;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LOGO = new URL('./assets/gfield-logo.png', document.currentScript.src).href;
  const CUTS = [[37.5, '프라임 컷'], [50, '프라임'], [62.5, '어드밴스'], [72.5, '에센스'], [82.5, '챌린지']];
  const level = s => { let n = '노력 요함'; CUTS.forEach(([c, t]) => { if (s >= c) n = t; }); return n; };
  const seen = {};
  if (window.HSMIDDLE_CLOUD) {
    const real = window.HSMIDDLE_CLOUD;
    window.HSMIDDLE_CLOUD = Object.assign({}, real, { async listAttempts(name, round) {
      const list = await real.listAttempts(name, round); seen[round] = Array.isArray(list) ? list : null; return list; } });
  }
  const text = (el, t) => { if (el) el.textContent = t; };
  /* 색연필 동그라미·빗금: 번호마다 모양이 조금씩 다르다 */
  const wob = (n, k) => (Math.sin(n * 12.9898 + k * 78.233) * 43758.5453 % 1 + 1) % 1 - .5;
  const ring = (x, y, r, n) => { const j = k => wob(n, k) * r * .22, a = r * 1.3;
    return `M${x + r * .5 + j(1)} ${y - r * .95}C${x - r * .7} ${y - a + j(2)} ${x - a} ${y - r * .3 + j(3)} ${x - r + j(4)} ${y + r * .4}C${x - r * .6} ${y + a} ${x + r * .8 + j(5)} ${y + a + j(6)} ${x + r} ${y + r * .1 + j(7)}C${x + a * .9} ${y - r * .8} ${x + r * .3} ${y - a + j(8)} ${x - r * .1} ${y - r * .86}`; };
  const slash = (x, y, r, n) => `M${x + r * .8 + wob(n, 1) * 3} ${y - r}Q${x + wob(n, 2) * 4} ${y} ${x - r * .8 + wob(n, 3) * 3} ${y + r}`;

  /* 점수 자: 눈금 하나가 한 문제(2.5점) */
  function ruler(marks, W = 1000, small = false) {
    const p = 28, X = v => p + (W - p * 2) * v / 100, fs = small ? 13 : 14, top = marks.length ? 96 : 20; let s = '';
    for (let i = 0; i <= 40; i++) { const v = i * 2.5, big = i % 4 === 0; s += `<path d="M${X(v)} ${top}v${big ? 18 : 10}" class="tk"/>`; if (big && (!small || i % 8 === 0)) s += `<text x="${X(v)}" y="${top + 34}" class="nm" font-size="${fs - 1}">${v}</text>`; }
    CUTS.forEach(([c, t], i) => { const up = small && i % 2; s += `<path d="M${X(c)} ${top}v20M${X(c)} ${top + 48}v7" class="cut"/><text x="${X(c)}" y="${top + 70 + (up ? 20 : 0)}" class="ct" font-size="${fs}">${t}</text>${small ? '' : `<text x="${X(c)}" y="${top + 90}" class="nm" font-size="13">${c}</text>`}`; });
    /* 점수가 비슷해도 동그라미가 겹치지 않게 벌리고, 선으로 제 눈금을 가리킨다 */
    marks.sort((a, b) => a.score - b.score); const gap = small ? 58 : 68, xs = marks.map(m => X(m.score)), fw = [], bw = [];
    xs.forEach((x, i) => { fw[i] = i ? Math.max(x, fw[i - 1] + gap) : x; }); for (let i = xs.length - 1; i >= 0; i--) bw[i] = i < xs.length - 1 ? Math.min(xs[i], bw[i + 1] - gap) : xs[i];
    const at = xs.map((_, i) => (fw[i] + bw[i]) / 2); at.forEach((x, i) => { at[i] = Math.max(x, i ? at[i - 1] + gap : 28); }); for (let i = at.length - 1; i >= 0; i--) at[i] = Math.min(at[i], i < at.length - 1 ? at[i + 1] - gap : W - 28);
    marks.forEach((m, i) => { const x = xs[i], lx = at[i];
      s += `<path d="M${lx} 68L${x} ${top - 3}" class="ld"/><text x="${lx}" y="14" class="mk" font-size="${fs}">${m.name}</text><text x="${lx}" y="50" class="sc" font-size="${String(m.score).length > 3 ? 17 : 20}">${m.score}</text><path d="${ring(lx, 44, 21, i + 3)}" class="red"/>`; });
    return `<svg class="mu-ruler" viewBox="0 0 ${W} ${top + 100}" role="img" aria-label="점수 자. ${marks.map(m => `${m.name} ${m.score}점 ${level(m.score)}`).join(', ') || '아직 점수가 없습니다'}"><rect x="1" y="${top}" width="${W - 2}" height="48" rx="4" class="bd"/>${s}</svg>`;
  }
  const responsiveRuler = marks => `<div class="mu-wide">${ruler([...marks])}</div><div class="mu-narrow">${ruler([...marks], 400, true)}</div>`;

  function head(title) {
    const m = $('.top .mark'); if (!m) return;
    m.outerHTML = `<img class="mu-logo" src="${LOGO}" alt="지필드 영재교육" width="88" height="30">`;
    text($('.top .brand b'), title); text($('.top .brand span'), '생각하는 황소 중등 대비');
  }

  function library() {
    head('서재'); const box = $('#catalog'); if (!box) return;
    const done = () => {
      const cards = $$('.card', box); if (!cards.length || box.dataset.mu) return; box.dataset.mu = 1;
      const keys = ['diagnostic', 'question-bank', 'mock-1', 'mock-2', 'mock-3', 'final'], names = { diagnostic: '진단', 'mock-1': '1회', 'mock-2': '2회', 'mock-3': '3회', final: '최종' };
      const who = ($('#greeting').textContent || '').replace(/ 학생.*/, ''); text($('#greeting'), `${who} 학생`);
      const openN = cards.filter(c => c.classList.contains('open')).length, left = ($('#usagePeriod').textContent.match(/-?\d+$/) || [''])[0].replace('-', '');
      text($('.head p'), `${cards.length}개 과정 중 ${openN}개가 열려 있습니다.${left ? ` 이용 기간은 ${left}일 남았습니다.` : ''}`);
      const marks = []; let next = null;
      keys.forEach((k, i) => { const c = cards[i]; if (!c) return; c.dataset.key = k; if (k === 'question-bank') return;
        const list = seen[k] || [], last = [...list].sort((a, b) => (a.attempt || 0) - (b.attempt || 0)).pop(), open = c.classList.contains('open');
        const n = document.createElement('div'); n.className = 'mu-try';
        if (open) { const used = +(($('.chips span:last-child', c) || {}).textContent || '').replace(/\D*(\d)\/3.*/, '$1') || 0; n.innerHTML = (last ? `<b>${last.score}점</b><span>${level(last.score)}</span>` : '<span>아직 풀지 않음</span>') + `<small>응시 ${used}/3</small>`; if (last) marks.push({ name: names[k], score: last.score }); else if (!next && !used) next = c; }
        else n.innerHTML = '<span>잠김</span>';
        $('.chips', c).after(n); });
      const p = document.createElement('section'); p.className = 'mu-score';
      p.innerHTML = `<div class="mu-score-h"><h2>내 점수</h2><p>눈금 하나가 한 문제, 2.5점입니다</p></div>${responsiveRuler(marks)}` + (marks.length ? '' : '<p class="mu-none">진단을 풀고 채점하면 이 자에 점수가 표시됩니다.</p>');
      box.before(p);
      if (next) { next.classList.add('mu-next'); }
      const bank = cards[1]; if (bank) { const h = document.createElement('h2'); h.className = 'mu-h'; h.textContent = '더 풀어 보기'; box.append(h, bank); }
      const h = document.createElement('h2'); h.className = 'mu-h'; h.textContent = '진단부터 최종까지'; box.prepend(h);
    };
    new MutationObserver(done).observe(box, { childList: true }); done();
  }

  function archive() {
    head('자료실');
    const w = $('#who'); if (w) w.remove();
    $$('.card').forEach(c => { const l = $('.qlabel', c); if (l) text(l, c.querySelector('.qvideo') ? '번호를 누르면 유사문제, 영상을 누르면 풀이가 열립니다' : '번호를 누르면 그 문항 풀이부터 재생됩니다');
      const v = $('.playbtn', c); if (v) v.innerHTML = '<i aria-hidden="true"></i>전체 풀이 강의'; const a = $('.desc a', c); if (a) text(a, '전체 수업 영상 보기'); });
  }

  function report() {
    const fix = () => $$('.empty').forEach(e => { if (/(exam|diagnostic)\.html/.test(e.textContent)) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; while (n = w.nextNode()) n.nodeValue = n.nodeValue.replace(/→\s*(exam|diagnostic)\.html에서 채점하러 가기/, '채점하러 가기').replace('exam.html에서', '시험 화면에서').replace('diagnostic.html에서', '진단 화면에서'); } });
    const b = $('#reportBody'); if (b) new MutationObserver(fix).observe(b, { childList: true, subtree: true }); fix();
  }

  function home() {
    text($('#skipIntro'), '건너뛰기');
    const bar = document.createElement('header'); bar.className = 'mu-bar';
    bar.innerHTML = `<a href="#hero" class="mu-brand"><img src="${LOGO}" alt="지필드 영재교육" width="88" height="30"><span>황소 중등 대비</span></a><nav><a href="#system">진단 방법</a><a href="#report-preview">진단지</a><a href="#price">과정</a><a href="#faq">질문</a></nav>`;
    const login = $('#navLogin'); $('main').before(bar); if (login) bar.append(login);
    const h = $('#hero'), h1 = $('h1', h); h1.innerHTML = '초등 심화를 끝낸 실력이<br>중등 최상위권까지 이어질까요';
    const copy = $('.hero-copy', h), ratio = $('.grade-ratio', copy);
    copy.innerHTML = '<p>40문항으로 4·5·6학년에서 중등으로 이어지는 개념의 빈 곳을 찾고, 실제 합격생들의 컷 점수와 비교합니다. 틀린 문항은 풀이 강의와 유사문제로 바로 메웁니다.</p>';
    text($('.hero-badge', h), '중등 성취도 진단, 상시 응시');
    const left = document.createElement('div'); left.className = 'mu-hero-l'; left.append(...[...h.children]);
    const wrong = [6, 9, 17, 19, 24, 28, 30, 31, 34, 39]; let g = '', nums = '';
    for (let i = 0; i < 40; i++) { const x = 52 + i % 8 * 56, y = 128 + Math.floor(i / 8) * 56, n = i + 1; g += `<path d="${wrong.includes(n) ? slash(x, y, 19, n) : ring(x, y, 17, n)}" class="red"/>`; nums += `<text x="${x}" y="${y + 6}" class="n">${n}</text>`; }
    const lines = Array.from({ length: 6 }, (_, i) => `<path d="M24 ${100 + i * 56}H472" class="gl"/>`).join('') + Array.from({ length: 9 }, (_, i) => `<path d="M${24 + i * 56} 100V380" class="gl"/>`).join('');
    const art = document.createElement('div'); art.className = 'mu-art'; art.innerHTML = `<svg viewBox="20 16 610 600" role="img" aria-label="채점을 마친 40문항 채점표 예시. 100점 만점에 75점, 에센스"><defs><linearGradient id="muP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f1f1b"/><stop offset=".28" stop-color="#8f1f1b"/><stop offset=".3" stop-color="#d23c33"/><stop offset=".48" stop-color="#e2584d"/><stop offset=".68" stop-color="#d23c33"/><stop offset=".7" stop-color="#ab2a24"/><stop offset="1" stop-color="#9b2420"/></linearGradient><linearGradient id="muW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c99b66"/><stop offset=".45" stop-color="#f0d0a0"/><stop offset="1" stop-color="#c08f5a"/></linearGradient><filter id="muS" x="-20%" y="-20%" width="150%" height="150%"><feGaussianBlur stdDeviation="9"/></filter><filter id="muR"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.8"/></filter></defs>
      <g transform="rotate(-2.2 280 310)"><rect x="34" y="42" width="496" height="548" rx="3" fill="#23324a" opacity=".2" filter="url(#muS)"/><g transform="translate(32 26)"><rect width="496" height="548" rx="3" fill="#fffefb"/><text x="24" y="50" class="t">중등 성취도 진단 채점표</text><text x="472" y="50" class="s" text-anchor="end">예시, 40문항</text><path d="M24 70H472" stroke="#173a6b" stroke-width="2"/>${lines}<g filter="url(#muR)">${g}</g>${nums}
      <text x="24" y="430" class="s">맞은 문항 30, 틀린 문항 10</text><text x="24" y="466" class="t">에센스</text><text x="386" y="466" class="big">75</text><text x="460" y="466" class="s">점</text><g filter="url(#muR)"><path d="${ring(411, 449, 42, 7)}" class="red" style="stroke-width:4"/></g>
      <g transform="translate(24 500)"><path d="M0 0H448" class="ax"/>${[0, 37.5, 50, 62.5, 72.5, 82.5, 100].map(v => `<path d="M${v * 4.48} -6v12" class="ax"/><text x="${v * 4.48}" y="24" class="q" text-anchor="${v ? v === 100 ? 'end' : 'middle' : 'start'}">${v}</text>`).join('')}<circle cx="336" r="5" fill="#cf3a31"/></g></g></g>
      <g transform="translate(588 96) rotate(9)"><rect x="8" y="10" width="26" height="330" rx="6" fill="#23324a" opacity=".28" filter="url(#muS)"/><rect x="0" y="0" width="26" height="290" fill="url(#muP)"/><rect x="0" y="-6" width="26" height="12" rx="4" fill="#7d1a17"/><path d="M0 290Q6 282 13 290T26 290L17 330H9Z" fill="url(#muW)"/><path d="M9 330H17L13 348Z" fill="#cf3a31"/><rect x="0" y="236" width="26" height="3" fill="#f3dcb0" opacity=".85"/></g></svg>`;
    h.append(left, art); left.append($('.cta-row', left), $('.hero-login-hint', left));
    if (ratio) { const r = document.createElement('div'); r.className = 'mu-ratio'; ratio.querySelector('.grade-ratio-desc').remove(); $$('.grade-ratio-labels span', ratio).forEach(x => text(x, x.textContent.replace(' 과정', ''))); r.innerHTML = '<p>40문항은 이렇게 나옵니다</p>'; r.append(ratio); h.after(r); }
    const m = $('.hero-more', h); if (m) m.remove();
    $$('.cta.kakao').forEach(a => text(a, a.textContent.replace(/💬\s*/, '')));
    $$('.section-kicker').forEach(k => k.remove());
    text($('#review .section-title'), '진단을 거친 학생들의 진급 결과'); text($('.closing h2'), '40문항이면 빈 곳이 보입니다');
    text($('#report-preview .section-desc'), '채점을 마치면 이런 진단분석지가 만들어집니다. 아래는 예시 학생의 자료입니다.'); text($('.report-scroll-hint'), '예시 진단지');
    $$('#system .mock-step').forEach((s, i) => text(s, `${i + 1}`)); $$('#mock-exam .mock-step').forEach((s, i) => text(s, ['1회', '2회', '3회', '최종'][i]));
    const road = $('.grade-road'); if (road) road.outerHTML = responsiveRuler([]);
    text($('.best-badge'), '실전 4회 포함');
  }
  document.addEventListener('DOMContentLoaded', () => ({ library, archive, report, home }[page] || (() => {}))());
  if (page === 'home') document.documentElement.classList.add('mu-ready');
})();
