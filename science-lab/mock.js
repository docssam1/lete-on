// 대회 날 모의 — #/mock. 원장 2026-12-17 「대회 날 모의 만들기」.
// 실제 대회처럼: 과제는 봉투를 열기 전까지 모른다(현장 세트 중 하나) → 과제지와 보고서 양식을 인쇄 → 정해진 시간 안에 관찰하고 쓴다(종이에)
// → 도중에 심사위원이 다가와 묻는다(세트의 asks) → 시간이 끝나면 심사 기준(보고서 다섯 항목, data/contests.js)으로 스스로 점검 → 예시 보고서와 견준다.
// 대회 사실(시간·심사 기준·자·도감 금지·한 사람이 도맡으면 감점)은 data/contests.js에 있는 것만 쓴다.
// 상태는 이 기기(localStorage)에만: 시계는 새로 고쳐도 이어 가고, 다른 화면(3D 표본)으로 가도 오른쪽 위 시계가 따라온다(mountMockChip).
import { OBSERVE_SETS, observeSet } from './data/observe-sets.js';
import { REPORTS } from './data/reports.js';
import { CONTEST_GUIDE } from './data/contests.js';
import { PARK } from './data/park-map.js';
import { renderReport } from './report.js';
import { openSample } from './observe-sample.js';
import { ic } from './icons.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEY = 'sciLab.mock', LOG = 'sciLab.mockLog';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 막힌 브라우저: 이번 화면에서만 */ } };
const FIELD = OBSERVE_SETS.filter((x) => x.stage === 'field');
const MINUTES = [[120, '120분', '대회와 같게'], [60, '60분', '짧게'], [30, '30분', '맛보기']];
// 시간 나누기(전체의 몫) — 대회 날 하는 일(data/contests.js day)을 다섯 덩어리로
const PHASES = [
  { k: 'plan', share: 0.1, title: '과제 읽고 계획 세우기', say: '과제를 둘이 소리 내어 읽고, 무엇을·어디서·어떻게 볼지 정해요. 누가 그리고 누가 잴지 나눠요 — 한 사람이 도맡으면 감점이에요.' },
  { k: 'look', share: 0.4, title: '찾고 관찰하기', say: '장소마다 같은 방법으로 찾고, 세고, 재요. 이번 모의는 자 없이 — 손가락 마디·한 뼘으로 어림해요.' },
  { k: 'draw', share: 0.3, title: '그리고 설명 쓰기', say: '번호마다 전체 모습을 크게 그리고 이름표와 크기를 달아요. 설명은 본 것 → 확인한 것 → 추정 차례로.' },
  { k: 'think', share: 0.15, title: '나누고 비교하고 생각 쓰기', say: '그렇다/그렇지 않다로 나누고(분류 나무), 같은 점과 다른 점, 생김새와 하는 일, 더 알아보고 싶은 것을 써요.' },
  { k: 'check', share: 0.05, title: '다시 읽고 내기', say: '이름·날짜·빈칸, 그림의 이름표를 확인하고 내요.' },
];
// 보고서 심사 다섯 항목 = 대회 안내 심사 기준의 「보고서」 줄을 그대로 나눈 것
const REPORT_ROW = CONTEST_GUIDE.nature.judge.rows.find((r) => r[0] === '보고서');
const CHECKS = REPORT_ROW[2].replace(/\(각 \d+점\)$/, '').split(' · ');
const TIPS = [
  '보고서 맨 위에 무엇을 어떤 눈으로 볼지(예: 두 장소의 차이) 한 줄로 적고, 칸마다 그 관점으로 이어지게 써요.',
  '두 장소·두 대상을 같은 방법(같은 넓이·같은 깊이·같은 시각)으로 쟀는지, 잰 방법을 함께 적었는지 봐요.',
  '[본 것]·[확인한 것]과 [추정]을 나눠 써요. 추정은 「~인 것 같다」로, 본 것은 숫자와 함께.',
  '관찰 → 나누기 → 비교 → 까닭 → 더 알아볼 것이 차례로 이어지는지 봐요.',
  '그림마다 이름표·크기가 있고, 글이 그림과 같은 것을 말하는지 봐요.',
];
const RATE = [['good', '잘했어요'], ['soso', '조금'], ['not', '아직']];

const fmt = (s) => { s = Math.max(0, Math.round(s)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const elapsed = (M) => ((M.pausedAt || Date.now()) - M.start - (M.pausedSum || 0)) / 1000;
const left = (M) => M.total - elapsed(M);
const phaseAt = (M) => { const t = elapsed(M) / M.total; let acc = 0; for (let i = 0; i < PHASES.length; i++) { acc += PHASES[i].share; if (t < acc) return i; } return PHASES.length - 1; };
const asksOf = (id) => Object.values(REPORTS[id]?.asks || {}).flat();
const spotOf = (id) => PARK.spots.find((p) => p.set === id);

// 과제지 — 봉투 안에 든 한 장(화면과 인쇄가 같다)
function taskSheet(S, M) {
  const R = REPORTS[S.id], A = S.unit.activity;
  return `<article class="mk-task">
    <header><span>자연관찰대회 · 모의 과제지</span><b>${M.min}분</b></header>
    <h2>${esc(S.unit.title)}</h2>
    <p class="mk-lead">${esc(S.lead)}</p>
    <h3>관찰 장소와 대상</h3><p class="mk-pre">${esc(R.target)}</p>
    <h3>과제</h3><ol>${S.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
    <h3>준비물(대회가 주는 것만)</h3><p>${esc(A.materials.filter((m) => !/^자(\(|$)/.test(m)).join(' · '))}</p>
    <h3>지킬 것</h3><ul>
      <li>도감·휴대전화는 쓰지 않아요.</li>
      <li>자 없이 — 손가락 마디·한 뼘 같은 몸 자로 어림해요.</li>
      <li>그림은 가는 연필로, 색칠·명암 없이. 고칠 때도 연필로.</li>
      <li>둘이 함께 — 그리기·재기·쓰기를 나눠 맡아요.</li>
    </ul>
    <h3>내는 것</h3><p>관찰 보고서(인쇄한 양식에 써요)</p>
  </article>`;
}

export function renderMock($app, { topbar, footer }) {
  let M = load(KEY, null), tick = 0, qOpen = false;
  const set = () => save(KEY, M);
  const draw = () => {
    clearInterval(tick);
    const S = M?.set ? observeSet(M.set) : null;
    if (!M || !S) return home();
    if (!M.start) return sheet(S);
    if (M.done) return done(S);
    return run(S);
  };
  const frame = (body) => {
    $app.innerHTML = `${topbar('#/contest/nature')}<main class="opened mk-page"><div class="wrap mk-wrap">${body}</div></main>${footer()}`;
  };

  // 1) 시작 — 시간 고르고 봉투 열기
  const home = () => {
    const log = load(LOG, []), min = load(KEY + '.min', 120);
    frame(`<p class="mk-kicker">${ic('loupe')}자연관찰대회 · 대회 날 모의</p>
      <h1>그날 처음 받는 과제로, 시간 안에 내 봐요</h1>
      <p class="mk-sub">대회처럼 과제는 봉투를 열기 전까지 몰라요. 과제지와 보고서 양식을 인쇄해 종이에 쓰고, 화면은 시계와 3D 표본만 써요. 중간에 심사위원이 다가와 물어요.</p>
      <div class="mk-pick" role="group" aria-label="시간">${MINUTES.map(([m, t, s]) => `<button type="button" data-min="${m}" aria-pressed="${m === min}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
      <button type="button" class="mk-envelope" data-open><span class="mk-flap"></span><b>${ic('mail')}과제 봉투 열기</b><small>현장 과제 ${FIELD.length}가지 중 하나</small></button>
      ${log.length ? `<div class="mk-log"><h3>지난 모의</h3><ul>${log.slice(0, 4).map((x) => `<li><b>${esc(observeSet(x.set).short)}</b><span>${esc(x.date)} · ${x.min}분 중 ${x.used}분</span><span>잘했어요 ${x.good}/${CHECKS.length}</span></li>`).join('')}</ul></div>` : ''}`);
    $app.querySelectorAll('[data-min]').forEach((b) => { b.onclick = () => { save(KEY + '.min', +b.dataset.min); home(); }; });
    $app.querySelector('[data-open]').onclick = (e) => {
      const last = log[0]?.set, pool = FIELD.filter((x) => x.id !== last), S = pool[Math.floor(Math.random() * pool.length)];
      M = { set: S.id, min: load(KEY + '.min', 120), total: load(KEY + '.min', 120) * 60, start: 0, pausedAt: 0, pausedSum: 0, asked: [], q: null, done: false, rate: {} };
      const qs = asksOf(S.id).sort(() => Math.random() - 0.5).slice(0, 2); M.qs = qs.map((q, i) => ({ q, at: [0.35, 0.7][i] })); set();
      e.currentTarget.classList.add('opening'); setTimeout(draw, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650);
    };
  };

  // 2) 과제지 — 인쇄하고 시작
  const sheet = (S) => {
    frame(`<p class="mk-kicker">${ic('mail')}봉투를 열었어요</p>
      ${taskSheet(S, M)}
      <div class="mk-bar"><button type="button" class="mk-btn" data-print>${ic('print')}과제지 + 보고서 양식 인쇄</button><button type="button" class="mk-btn main" data-start>▶ 시작 — ${M.min}분</button></div>
      <p class="mk-small">인쇄한 종이에 써요. 시작하면 시계가 가고, 이 화면을 닫아도 이어 가요. <button type="button" class="mk-link" data-quit>다른 봉투로</button></p>`);
    $app.querySelector('[data-print]').onclick = () => printTask(S);
    $app.querySelector('[data-start]').onclick = () => { M.start = Date.now(); set(); draw(); };
    $app.querySelector('[data-quit]').onclick = () => { M = null; localStorage.removeItem(KEY); draw(); };
  };

  // 3) 진행 — 큰 시계 · 지금 할 일 · 심사위원 질문
  const run = (S) => {
    const spot = spotOf(S.id);
    frame(`<div class="mk-run">
      <section class="mk-clock" aria-live="off"><small>남은 시간</small><b data-left>--:--</b><span class="mk-track"><i data-bar></i></span>
        <div class="mk-bar"><button type="button" class="mk-btn" data-pause>${ic('pause')}잠깐 멈춤</button><button type="button" class="mk-btn main" data-end>다 썼어요 — 내기</button></div></section>
      <section class="mk-now"><p class="mk-kicker">지금 할 일</p><h2 data-ptitle></h2><p data-psay></p>
        <div class="mk-go"><a class="mk-btn" href="#/observe/${S.id}">3D 표본 보러 가기</a>${spot ? `<a class="mk-btn" href="#/field/${spot.id}">${ic('map')}그 장소로</a>` : ''}<button type="button" class="mk-btn" data-show-task>${ic('doc')}과제지 다시 보기</button></div></section>
      <ol class="mk-phases">${PHASES.map((p, i) => `<li data-ph="${i}"><b>${esc(p.title)}</b><small>${Math.round(p.share * M.min)}분</small></li>`).join('')}</ol>
      <details class="mk-taskbox"><summary>과제지</summary>${taskSheet(S, M)}</details>
    </div>
    <div class="mk-judge" hidden role="dialog" aria-modal="true" aria-labelledby="mk-jq"><div><p class="mk-kicker">${ic('person')}심사위원이 다가와 물어요</p><h2 id="mk-jq"></h2><p>하던 일을 잠깐 멈추고, 둘 중 한 사람이 말로 답해 봐요. 본 것을 근거로 짧게.</p><button type="button" class="mk-btn main" data-answered>말로 답했어요</button></div></div>`);
    const $left = $app.querySelector('[data-left]'), $bar = $app.querySelector('[data-bar]'), $j = $app.querySelector('.mk-judge');
    $app.querySelector('[data-show-task]').onclick = () => { const d = $app.querySelector('.mk-taskbox'); d.open = true; d.scrollIntoView({ behavior: 'smooth' }); };
    $app.querySelector('[data-pause]').onclick = () => { if (M.pausedAt) { M.pausedSum += Date.now() - M.pausedAt; M.pausedAt = 0; } else M.pausedAt = Date.now(); set(); upd(); };
    $app.querySelector('[data-end]').onclick = () => finish();
    $app.querySelector('[data-answered]').onclick = () => { M.asked.push(M.q); M.q = null; set(); qOpen = false; $j.hidden = true; upd(); };
    let lastPh = -1;
    const upd = () => {
      if (!$left.isConnected) { clearInterval(tick); return; }
      const l = left(M), t = 1 - l / M.total, ph = phaseAt(M);
      $left.textContent = fmt(l); $bar.style.width = `${Math.min(100, t * 100)}%`;
      $app.querySelector('[data-pause]').innerHTML = M.pausedAt ? '▶ 다시 시작' : `${ic('pause')}잠깐 멈춤`;
      $app.querySelector('.mk-clock').classList.toggle('paused', !!M.pausedAt); $app.querySelector('.mk-clock').classList.toggle('late', l < M.total * 0.1);
      if (ph !== lastPh) { lastPh = ph; $app.querySelector('[data-ptitle]').textContent = `${ph + 1}. ${PHASES[ph].title}`; $app.querySelector('[data-psay]').textContent = PHASES[ph].say; $app.querySelectorAll('[data-ph]').forEach((li) => { const i = +li.dataset.ph; li.className = i < ph ? 'past' : i === ph ? 'on' : ''; }); }
      // 심사위원: 정한 때가 지났는데 아직 안 물은 질문이 있으면
      if (!M.q && !M.pausedAt) { const due = (M.qs || []).find((x) => t >= x.at && !M.asked.includes(x.q)); if (due) { M.q = due.q; set(); } }
      if (M.q && !qOpen) { qOpen = true; $app.querySelector('#mk-jq').textContent = `「${M.q}」`; $j.hidden = false; $app.querySelector('[data-answered]').focus(); }
      if (l <= 0) finish(true);
    };
    upd(); tick = setInterval(upd, 500);
  };
  const finish = (timeUp = false) => { if (!M.pausedAt) M.pausedAt = Date.now(); M.done = true; M.timeUp = timeUp; set(); draw(); };

  // 4) 내고 나서 — 심사 기준으로 스스로 점검 → 예시와 견주기
  const done = (S) => {
    const used = Math.min(M.min, Math.round(elapsed(M) / 60)), answered = CHECKS.every((_, i) => M.rate[i]);
    frame(`<p class="mk-kicker">${M.timeUp ? `${ic('timer')}시간이 끝났어요 — 연필을 내려놓아요` : '보고서를 냈어요'}</p>
      <h1>${esc(S.short)} · ${M.min}분 중 ${used}분</h1>
      <p class="mk-sub">대회 보고서 심사(전체의 절반)에서 보는 다섯 가지예요. 낸 보고서를 보며 하나씩 골라요. ${M.asked.length ? `심사위원 질문 ${M.asked.length}개에 답했어요.` : ''}</p>
      <ol class="mk-checks">${CHECKS.map((c, i) => `<li><span>${esc(c)}</span><span class="mk-rate" role="group" aria-label="${esc(c)}">${RATE.map(([k, t]) => `<button type="button" data-rate="${i}:${k}" aria-pressed="${M.rate[i] === k}">${t}</button>`).join('')}</span>${M.rate[i] && M.rate[i] !== 'good' ? `<p class="mk-tip">${esc(TIPS[i])}</p>` : ''}</li>`).join('')}</ol>
      <div class="mk-bar"><button type="button" class="mk-btn" data-sample>${ic('doc')}예시 보고서와 견주기</button><button type="button" class="mk-btn main" data-again ${answered ? '' : 'disabled'}>${answered ? `${ic('mail')}새 봉투로 다시` : '다섯 가지를 고르면 새 봉투'}</button></div>`);
    $app.querySelectorAll('[data-rate]').forEach((b) => { b.onclick = () => { const [i, k] = b.dataset.rate.split(':'); M.rate[i] = k; set(); done(S); }; });
    $app.querySelector('[data-sample]').onclick = () => openSample(S);
    $app.querySelector('[data-again]').onclick = () => {
      const log = load(LOG, []); log.unshift({ set: S.id, date: new Date().toISOString().slice(0, 10), min: M.min, used, good: Object.values(M.rate).filter((v) => v === 'good').length }); save(LOG, log.slice(0, 12));
      M = null; localStorage.removeItem(KEY); draw();
    };
  };

  // 과제지 + 빈 보고서 양식 인쇄(탐험 화면의 양식 인쇄와 같은 틀 — field.css .fd-print-sheet)
  const printTask = (S) => {
    const $p = document.createElement('div'); $p.className = 'fd-print-sheet'; $p.innerHTML = `<div class="mk-print-task">${taskSheet(S, M)}</div><div class="mk-print-form"></div>`; document.body.appendChild($p);
    const rep = renderReport(S.unit, $p.querySelector('.mk-print-form'), { embedded: true });
    document.body.classList.add('fd-printing');
    setTimeout(() => { print(); setTimeout(() => { document.body.classList.remove('fd-printing'); rep?.destroy?.(); $p.remove(); }, 400); }, 120);
  };

  draw();
  return { destroy() { clearInterval(tick); } };
}

// 다른 화면에서도 따라오는 작은 시계(진행 중일 때만). app.js route()가 #/mock 밖에서 부른다
export function mountMockChip() {
  const M = load(KEY, null); if (!M || !M.start || M.done) return () => {};
  const $c = document.createElement('a'); $c.className = 'mk-chip'; $c.href = '#/mock'; document.body.appendChild($c);
  const upd = () => { const m = load(KEY, null); if (!m || !m.start || m.done) { $c.remove(); return; } const l = left(m), due = !m.pausedAt && (m.qs || []).some((x) => 1 - l / m.total >= x.at && !m.asked.includes(x.q));
    $c.classList.toggle('late', l < m.total * 0.1); $c.classList.toggle('ask', due || !!m.q);
    $c.innerHTML = l <= 0 ? `${ic('timer')}시간 끝 — 내러 가기` : `${ic('timer')}${m.pausedAt ? '멈춤' : '모의 대회'} <b>${fmt(l)}</b>${due || m.q ? ` · ${ic('person')}질문!` : ''}`; };
  upd(); const t = setInterval(upd, 1000);
  return () => { clearInterval(t); $c.remove(); };
}
