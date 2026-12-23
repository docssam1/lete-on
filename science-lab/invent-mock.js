// 발명대회 대회 날 모의 — #/imock (원장 2026-12-23 「대회 날 모의 만들기」, 발명대회 쪽).
// 발명대회는 그날 과제를 받는 대회가 아니라, 만들어 온 발명품으로 면담 심사를 받는 대회다. 그래서 모의 = 면담 심사:
//   ① 고르기(연습 세트 중 「내 발명품」 하나 · 대면/화상 · 질문 10분/5분) → ② 대기실(내는 것 점검 · 작품요약서 연습 양식 인쇄)
//   → ③ 발표 3분(순서 카드만, 예시 문장은 끝나고) → ④ 질문 — 심사위원 3명이 차례로 묻고, 아이가 말로 답한 뒤 스스로 고른다(근거를 들었나)
//   → ⑤ 끝 — 심사 기준 네 가지(data/contests.js invent.judge)로 묶어 돌아보기 · 질문마다 설명서 몇 번 칸을 보면 되는지.
// 대회 사실(면담 = 학생 1명·심사위원 3명, 발표 3분 + 질문 10분, 원하면 작동 시연, 내는 것, 작품 크기, 화상 예선)은 data/contests.js에 있는 것만 쓴다.
// 심사위원마다 맡은 기준은 이 모의에서 나눈 것이다(요강에 없음 — 화면에 그렇게 밝힌다).
// 상태는 이 기기(localStorage)에만: 새로 고쳐도 이어 간다.
import { INVENT_SETS, inventSet } from './data/invent-sets.js';
import { REPORTS } from './data/reports.js';
import { CONTEST_GUIDE } from './data/contests.js';
import { TALK_QUESTIONS, inventSampleFor } from './data/invent-samples.js';
import { formTemplate } from './report-model.js';
import { openInventSample } from './invent.js';
import { summaryHtml, journalHtml, priorHtml, printDoc, openDoc, JOURNAL_LEAD, SUMMARY_LEAD, PRIOR_LEAD } from './invent-docs.js';
import { ic } from './icons.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEY = 'sciLab.imock', LOG = 'sciLab.imockLog', VOICE = 'sciLab.imockVoice';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 막힌 브라우저: 이번 화면에서만 */ } };
const TALK_SEC = 180;
const G = CONTEST_GUIDE.invent;
// 심사 기준 네 가지(요강의 줄 그대로) — k: 이 모의 안의 이름
export const CRIT = [['c', '창의성·탐구성'], ['p', '실용성'], ['e', '노력도'], ['m', '경제성']].map(([k, name]) => { const r = G.judge.rows.find((x) => x[0] === name); return { k, name, pts: r?.[1] || '', what: r?.[2] || '' }; });
const critOf = (k) => CRIT.find((c) => c.k === k);
// 이 모의에서 심사위원마다 맡긴 기준
const JUDGES = [{ name: '심사위원 1', crit: ['c'] }, { name: '심사위원 2', crit: ['p', 'm'] }, { name: '심사위원 3', crit: ['e'] }];
const judgeOf = (crit) => JUDGES.findIndex((j) => j.crit.includes(crit));
const TALK_CRIT = { 창의성: 'c', 탐구성: 'c', 실용성: 'p', 노력도: 'e', 경제성: 'm' };
// 꼬리 질문(심사위원이 답을 듣고 한 번 더 묻는 것)
// 이 질문에 답할 때 함께 보면 좋은 서류(invent-docs.js)
const docOf = (q) => (/비슷한 발명|이미 팔고|이미 있는/.test(q) ? ' · 선행 기술 조사표' : /탐구일지/.test(q) ? ' · 과학 탐구일지' : /요약/.test(q) ? ' · 작품요약서' : '');
const FOLLOW = {
  '이미 팔고 있는 물건과 무엇이 다른가요?': '비슷한 발명이 이미 있는지 어떻게 찾아봤나요?',
  '어떻게 시험했나요? 기존 것과 같은 방법이었나요?': '한 번이 아니라 여러 번 잰 까닭은 무엇인가요?',
  '만들다가 잘 안 된 점은 무엇이었고 어떻게 고쳤나요?': '고칠 생각은 누가 냈나요? 고친 날짜가 탐구일지에 있나요?',
  '이 물건은 어떤 과학 원리로 작동하나요?': '그 원리를 몰랐다면 어떻게 만들었을까요?',
  '누가, 언제 쓰면 좋을까요? 위험한 점은 없나요?': '그 위험은 어떻게 줄였나요?',
};
// 연습 세트와 관계없이 묻는 질문(요강의 심사 기준에서 나온 것)
const EXTRA = [
  { q: '기존 물건보다 숫자로 얼마나 나아졌나요?', crit: 'p', cell: 'result' },
  { q: '공장에서 많이 만든다면 어떤 재료로 바꾸고 싶나요? 값은 어떻게 될까요?', crit: 'm', cell: 'materials' },
  { q: '어느 부분을 직접 만들었나요? 어른이 도와준 곳은 어디인가요?', crit: 'e', cell: 'steps' },
  { q: '탐구일지를 보여 줄 수 있나요? 언제부터 만들기 시작했나요?', crit: 'e', cell: 'steps' },
];
const PLANS = { 10: ['c', 'p', 'e', 'c', 'm', 'e', 'p', 'c'], 5: ['c', 'p', 'e', 'm'] };
const RATES = [['good', '근거(숫자·그림·한 일)를 들어 답했어요'], ['soso', '짧게만 답했어요'], ['not', '답하지 못했어요']];
const RATE_WORD = { good: '근거', soso: '짧게', not: '못 함' };
const TIPS = {
  c: '「이미 있는 물건과 다른 점」을 한 문장으로 먼저 말하고, 그 생각을 떠올린 순간(불편했던 장면)을 이어 말해요. 원리는 설명서의 설계 그림을 가리키며.',
  p: '「누가·언제·어디서」 쓰는지와 함께, 기존 물건과 같은 방법으로 잰 숫자(평균)를 말해요. 위험한 점과 줄인 방법도.',
  e: '탐구일지의 날짜와 고친 차례로 답해요. 내가 직접 한 일과 도움받은 일을 솔직하게 나눠 말해요. 시연은 미리 여러 번 해 봐요.',
  m: '재료마다 대략의 값을 설명서 준비물 칸에 적어 두고, 더 싸게 만들 방법 한 가지를 말할 수 있게 해요.',
};
const FIT = (sec) => `${Math.floor(Math.abs(sec) / 60)}:${String(Math.floor(Math.abs(sec)) % 60).padStart(2, '0')}`;

// 질문 목록 만들기 — 세트 고유 질문(설명서 asks)을 먼저, 그다음 공통 질문
export function planFor(S, qmin) {
  const A = REPORTS[S.id]?.asks || {}, own = [];
  (A.idea || []).forEach((q) => own.push({ q, crit: 'c', cell: 'idea' }));
  (A.result || []).forEach((q) => own.push({ q, crit: 'c', cell: 'result' }));
  (A.use || []).forEach((q) => own.push({ q, crit: 'p', cell: 'use' }));
  // 세트 고유 질문과 뜻이 같은 공통 질문은 빼고, 그 꼬리 질문을 세트 질문에 붙인다
  const SAME = { '이미 팔고 있는 물건과 무엇이 다른가요?': 'idea', '기존 물건보다 숫자로 얼마나 나아졌나요?': 'result' };
  const follow = {};
  for (const [q, cell] of Object.entries(SAME)) { const mine = own.find((x) => x.cell === cell); if (mine && FOLLOW[q]) follow[mine.q] = FOLLOW[q]; }
  const common = TALK_QUESTIONS.map((x) => ({ q: x.q, crit: TALK_CRIT[x.judge] || 'c', cell: x.cell, demo: /작동해 보여/.test(x.q) })).concat(EXTRA)
    .filter((x) => !(SAME[x.q] && own.some((o) => o.cell === SAME[x.q])));
  const shuffle = (xs) => xs.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const pool = [...shuffle(own), ...shuffle(common)], used = new Set(), out = [];
  let demoDone = false;
  for (const k of PLANS[qmin] || PLANS[10]) {
    let pick = k === 'e' && !demoDone ? pool.find((x) => x.demo) : null;
    if (!pick) pick = pool.find((x) => x.crit === k && !used.has(x.q) && !x.demo);
    if (!pick) continue;
    if (pick.demo) demoDone = true;
    used.add(pick.q); out.push({ ...pick, judge: judgeOf(pick.crit), follow: (FOLLOW[pick.q] || follow[pick.q]) && Math.random() < 0.5 ? (FOLLOW[pick.q] || follow[pick.q]) : '' });
  }
  return out;
}

// 내는 것 점검 — 대면(전국 요강) / 화상(지역 예선 안내)
const CHECKS = {
  face: [
    '발명품(실물이나 시제품) — 가로 120 · 세로 90 · 높이 60 cm 안에 놓여요',
    '작품요약서 A4 1장 — 발명 동기 · 작품 설명 · 제작 결과 + 작품 그림이나 사진',
    '작품설명서 — A4 30쪽 이내',
    '과학 탐구일지 — 이름을 지운 사본',
    '심사위원이 원하면 그 자리에서 작동해 보일 수 있게 미리 돌려 봤어요',
    '전기를 쓰는 작품이면 미리 알렸어요(안 쓰면 그냥 체크)',
  ],
  video: [
    '발명품(실물이나 시제품)을 손 닿는 곳에 두었어요',
    '카메라에 실물과 얼굴이 함께 보여요 — 발표 자료는 쓰지 않아요',
    '작품설명서와 탐구일지는 내 옆에(말할 때 보려고)',
    '화면 너머로도 작동이 잘 보이게 미리 돌려 봤어요',
  ],
};
const MODES = [['face', '대면 면담', '전국 대회 요강처럼 — 심사위원 3명 앞에서'], ['video', '화상 면담', '지역 예선 안내처럼 — 카메라로 실물과 얼굴만']];
const QMINS = [[10, '질문 10분', '대회와 같게'], [5, '질문 5분', '짧게']];


export function renderInventMock($app, { topbar, footer }, query = '') {
  let M = load(KEY, null), tick = 0, voiceOn = load(VOICE, true);
  const set = () => save(KEY, M);
  const want = (query.match(/(?:^|[?&])set=([\w-]+)/) || [])[1];
  const say = (t) => { try { if (!voiceOn || !('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = 0.95; speechSynthesis.speak(u); } catch { /* 읽어 주기를 못 쓰는 기기 */ } };
  const frame = (body) => { $app.innerHTML = `${topbar('#/contest/invent')}<main class="opened mk-page im-page"><div class="wrap mk-wrap">${body}</div></main>${footer()}`; };
  const draw = () => {
    clearInterval(tick); try { speechSynthesis.cancel(); } catch { /* 없음 */ }
    const S = M?.set ? inventSet(M.set) : null;
    if (!M || !S) return home();
    return ({ prep, talk, qa, done }[M.stage] || prep)(S);
  };

  // ① 고르기
  const home = () => {
    const log = load(LOG, []), pick = load(KEY + '.pick', { set: want || INVENT_SETS[0].id, mode: 'face', qmin: 10 });
    if (want && inventSet(want)) pick.set = want;
    frame(`<p class="mk-kicker">${ic('bulb')}발명대회 · 대회 날 모의</p>
      <h1>면담 심사를 미리 겪어 봐요</h1>
      <p class="mk-sub">발명대회는 그날 과제를 받는 대회가 아니라, 만들어 온 발명품을 들고 심사위원과 이야기하는 대회예요. 면담은 학생 1명과 심사위원 3명이에요 — 내가 3분 동안 설명하고, 심사위원이 10분 동안 물어요. 심사위원이 원하면 그 자리에서 작동해 보여야 해요(2025 전국 요강). 실제 작품이 아직 없으면 연습 세트 하나를 내 발명품이라 생각하고 그 예시 설명서로 해요.</p>
      <h3 class="im-h">내 발명품</h3>
      <div class="im-sets" role="group" aria-label="내 발명품">${INVENT_SETS.map((x) => `<button type="button" data-set="${x.id}" aria-pressed="${x.id === pick.set}"><b>${esc(x.short)}</b><small>${esc(inventSampleFor(x.id)?.title || x.title)}</small></button>`).join('')}</div>
      <h3 class="im-h">면담 방식</h3>
      <div class="mk-pick" role="group" aria-label="면담 방식">${MODES.map(([k, t, s]) => `<button type="button" data-mode="${k}" aria-pressed="${k === pick.mode}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
      <div class="mk-pick" role="group" aria-label="질문 시간">${QMINS.map(([k, t, s]) => `<button type="button" data-qmin="${k}" aria-pressed="${k === pick.qmin}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
      <div class="mk-bar"><button type="button" class="mk-btn main" data-go>대기실로 ▶</button></div>
      ${log.length ? `<div class="mk-log"><h3>지난 모의</h3><ul>${log.slice(0, 4).map((x) => `<li><b>${esc(inventSet(x.set)?.short || x.set)}</b><span>${esc(x.date)} · 발표 ${FIT(x.talk)}${x.talk > TALK_SEC ? '(넘음)' : ''} · 질문 ${x.n}개</span><span>근거를 든 답 ${x.good}/${x.n}</span></li>`).join('')}</ul></div>` : ''}`);
    const keep = (p) => { save(KEY + '.pick', { ...pick, ...p }); home(); };
    $app.querySelectorAll('[data-set]').forEach((b) => { b.onclick = () => keep({ set: b.dataset.set }); });
    $app.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => keep({ mode: b.dataset.mode }); });
    $app.querySelectorAll('[data-qmin]').forEach((b) => { b.onclick = () => keep({ qmin: +b.dataset.qmin }); });
    $app.querySelector('[data-go]').onclick = () => {
      const S = inventSet(pick.set);
      M = { set: S.id, mode: pick.mode, qmin: pick.qmin, stage: 'prep', check: {}, talkStart: 0, talkUsed: 0, qaStart: 0, qaPausedAt: 0, qaPausedSum: 0, plan: planFor(S, pick.qmin), qi: 0, inFollow: false, answers: [] };
      set(); draw();
    };
  };

  // ② 대기실
  const prep = (S) => {
    const L = CHECKS[M.mode], n = L.filter((_, i) => M.check[i]).length;
    frame(`<p class="mk-kicker">대기실 · ${esc(S.short)} · ${M.mode === 'face' ? '대면' : '화상'} 면담</p>
      <h1>들어가기 전에 챙겨요</h1>
      <p class="mk-sub">${M.mode === 'face' ? '전국 대회 요강(2025)에서 내라고 한 것이에요.' : '지역 예선(경기 용인 2024) 화상 면담 안내를 따른 것이에요. 대회마다 다르니 받은 안내를 꼭 다시 봐요.'} 연습이면 예시 설명서를 내 설명서로 삼아요.</p>
      <ul class="im-check">${L.map((t, i) => `<li><label><input type="checkbox" data-ck="${i}" ${M.check[i] ? 'checked' : ''}><span>${esc(t)}</span></label></li>`).join('')}</ul>
      <div class="mk-bar"><button type="button" class="mk-btn" data-sample>${ic('doc')}예시 설명서</button><button type="button" class="mk-btn" data-ex-sum>${ic('folder')}예시 작품요약서</button><button type="button" class="mk-btn" data-ex-jr>${ic('notebook')}예시 탐구일지</button><button type="button" class="mk-btn" data-ex-pa>${ic('loupe')}예시 선행 기술 조사표</button></div>
      <div class="mk-bar"><button type="button" class="mk-btn" data-print>${ic('print')}작품요약서 연습 양식</button><button type="button" class="mk-btn" data-print-jr>${ic('print')}탐구일지 연습 양식</button></div>
      <div class="im-rules"><h3>면담에서는</h3><ul><li>먼저 3분 동안 내가 설명해요. 시계가 보여요.</li><li>그다음 심사위원 3명이 차례로 물어요(${M.qmin}분). 심사위원마다 보는 기준은 이 모의에서 나눠 둔 거예요. 질문이 나오면 소리 내어 답하고, 어떻게 답했는지 스스로 골라요.</li><li>외운 말보다 내가 만든 것을 이해하고 말하는지가 중요해요(요강).</li></ul></div>
      <div class="mk-bar"><button type="button" class="mk-btn main" data-enter>${n === L.length ? '면담실 들어가기 ▶' : `면담실 들어가기 ▶ (${n}/${L.length} 챙김)`}</button><button type="button" class="mk-link" data-quit>처음으로</button></div>`);
    $app.querySelectorAll('[data-ck]').forEach((c) => { c.onchange = () => { M.check[c.dataset.ck] = c.checked; set(); prep(S); }; });
    $app.querySelector('[data-sample]').onclick = () => openInventSample(S);
    $app.querySelector('[data-print]').onclick = () => printDoc(summaryHtml(S, false));
    $app.querySelector('[data-print-jr]').onclick = () => printDoc(journalHtml(S, false));
    $app.querySelector('[data-ex-sum]').onclick = () => openDoc(`예시 작품요약서 — ${S.short}`, SUMMARY_LEAD, summaryHtml(S, true));
    $app.querySelector('[data-ex-pa]').onclick = () => openDoc(`예시 선행 기술 조사표 — ${S.short}`, PRIOR_LEAD, priorHtml(S, true));
    $app.querySelector('[data-ex-jr]').onclick = () => openDoc(`예시 탐구일지 — ${S.short}`, JOURNAL_LEAD, journalHtml(S, true));
    $app.querySelector('[data-enter]').onclick = () => { M.stage = 'talk'; M.talkStart = 0; set(); draw(); };
    $app.querySelector('[data-quit]').onclick = quit;
  };
  const quit = () => { M = null; localStorage.removeItem(KEY); draw(); };

  // 면담실 머리(심사위원 세 자리)
  const panel = (active = -1) => `<div class="im-panel" aria-hidden="true">${JUDGES.map((j, i) => `<div class="im-seat ${i === active ? 'on' : ''}"><span class="im-face"></span><b>${j.name}</b><small>${j.crit.map((k) => critOf(k).name).join(' · ')}</small></div>`).join('')}</div>`;

  // ③ 발표 3분
  const talk = (S) => {
    const X = inventSampleFor(S.id), cues = (X?.talk || []).map((t) => t[0]);
    frame(`<p class="mk-kicker">${ic('mic')}면담실 · 발표 3분</p>
      ${panel()}
      <div class="im-talk">
        <section class="mk-clock"><small>${M.talkStart ? '발표 시간' : '준비되면 시작'}</small><b data-clock>3:00</b><span class="mk-track"><i data-bar></i></span>
          <div class="mk-bar">${M.talkStart ? '<button type="button" class="mk-btn main" data-end>발표 끝 — 질문 받기</button>' : '<button type="button" class="mk-btn main" data-start>▶ 발표 시작</button>'}</div></section>
        <section class="im-cues"><p class="mk-kicker">이 차례로 한두 문장씩</p><ol>${cues.map((c) => `<li>${esc(c)}</li>`).join('')}</ol><p class="mk-small">예시 문장은 면담이 끝나고 볼 수 있어요. 지금은 내 말로.</p></section>
      </div>
      <p class="mk-small im-voice"><label><input type="checkbox" data-voice ${voiceOn ? 'checked' : ''}> 심사위원 질문을 소리로 읽어 주기</label></p>`);
    const $c = $app.querySelector('[data-clock]'), $bar = $app.querySelector('[data-bar]');
    $app.querySelector('[data-voice]').onchange = (e) => { voiceOn = e.target.checked; save(VOICE, voiceOn); };
    $app.querySelector('[data-start]')?.addEventListener('click', () => { M.talkStart = Date.now(); set(); talk(S); });
    $app.querySelector('[data-end]')?.addEventListener('click', () => { M.talkUsed = Math.round((Date.now() - M.talkStart) / 1000); M.stage = 'qa'; M.qaStart = Date.now(); set(); draw(); });
    const upd = () => {
      if (!$c.isConnected) { clearInterval(me); return; }
      const used = M.talkStart ? (Date.now() - M.talkStart) / 1000 : 0, l = TALK_SEC - used;
      $c.textContent = l >= 0 ? FIT(l) : `+${FIT(-l)}`; $c.parentElement.classList.toggle('late', l < 30); $c.parentElement.classList.toggle('over', l < 0);
      $bar.style.width = `${Math.min(100, (used / TALK_SEC) * 100)}%`;
      if (l < 0) $app.querySelector('.mk-clock small').textContent = '3분이 지났어요 — 마무리해요';
    };
    clearInterval(tick); const me = setInterval(upd, 250); tick = me; upd();
  };

  // ④ 질문 시간
  const qa = (S) => {
    const total = M.qmin * 60, cur = M.plan[M.qi];
    const qaLeft = () => total - ((M.qaPausedAt || Date.now()) - M.qaStart - M.qaPausedSum) / 1000;
    if (!cur) { M.stage = 'done'; set(); return draw(); }
    const text = M.inFollow ? cur.follow : cur.q, J = JUDGES[cur.judge];
    frame(`<p class="mk-kicker">${ic('person')}면담실 · 질문 ${M.qmin}분</p>
      ${panel(cur.judge)}
      <div class="im-qa">
        <section class="mk-clock im-qclock"><small>남은 질문 시간</small><b data-clock>--:--</b><span class="mk-track"><i data-bar></i></span></section>
        <section class="im-q" aria-live="polite">
          <p class="mk-kicker">${J.name}${M.inFollow ? ' · 한 번 더' : ''} <span class="inv-chip">${esc(critOf(cur.crit).name)}</span></p>
          <h2>「${esc(text)}」</h2>
          ${cur.demo && !M.inFollow ? `<p class="im-demo">실물로 보여 줘요. 연습이면 <a href="#/invent/${S.id}" target="_blank" rel="noopener">발명 연습 화면(새 창)</a>에서 3D 시험을 돌려 보이며 설명해요 — 이 시계는 그대로 가요.</p>` : ''}
          <p class="mk-small">소리 내어 답한 뒤, 어떻게 답했는지 골라요.</p>
          <div class="im-rates">${RATES.map(([k, t]) => `<button type="button" class="mk-btn ${k === 'good' ? 'main' : ''}" data-rate="${k}">${esc(t)}</button>`).join('')}</div>
          <p class="mk-small">질문 ${Math.min(M.qi + 1, M.plan.length)} / ${M.plan.length} · <button type="button" class="mk-link" data-say>다시 듣기</button> · <button type="button" class="mk-link" data-stop>면담 끝내기</button></p>
        </section>
      </div>`);
    say(text);
    const $c = $app.querySelector('[data-clock]'), $bar = $app.querySelector('[data-bar]');
    $app.querySelector('[data-say]').onclick = () => { const v = voiceOn; voiceOn = true; say(text); voiceOn = v; };
    $app.querySelector('[data-stop]').onclick = () => { M.stage = 'done'; set(); draw(); };
    $app.querySelectorAll('[data-rate]').forEach((b) => { b.onclick = () => {
      M.answers.push({ q: text, crit: cur.crit, cell: cur.cell, judge: cur.judge, follow: M.inFollow, rate: b.dataset.rate });
      if (!M.inFollow && cur.follow) M.inFollow = true; else { M.inFollow = false; M.qi += 1; }
      if (qaLeft() <= 0 && !M.inFollow) M.stage = 'done';
      set(); draw();
    }; });
    const upd = () => {
      if (!$c.isConnected) { clearInterval(me); return; }
      const l = qaLeft();
      $c.textContent = l > 0 ? FIT(l) : '0:00'; $c.parentElement.classList.toggle('late', l < total * 0.15);
      $bar.style.width = `${Math.min(100, (1 - l / total) * 100)}%`;
      if (l <= 0) $app.querySelector('.im-qclock small').textContent = '시간이 끝났어요 — 이 질문까지 답해요';
    };
    clearInterval(tick); const me = setInterval(upd, 500); tick = me; upd();
  };

  // ⑤ 끝 — 심사 기준 네 가지로 돌아보기
  const done = (S) => {
    const T = formTemplate('invent', S.level), cellAt = (k) => { const i = T.cells.findIndex((c) => c.key === k); return i < 0 ? '' : `설명서 ${i + 1}번 「${T.cells[i].title}」 칸`; };
    const A = M.answers, good = A.filter((a) => a.rate === 'good').length, over = M.talkUsed - TALK_SEC;
    const rows = CRIT.map((c) => {
      const xs = A.filter((a) => a.crit === c.k), weak = xs.some((a) => a.rate !== 'good') || (c.k === 'e' && over > 0);
      return `<li class="im-crit"><header><b>${esc(c.name)}</b><span>${esc(c.pts)}</span></header><p class="mk-small">${esc(c.what)}</p>
        ${xs.length ? `<ul>${xs.map((a) => `<li><span class="im-r ${a.rate}">${RATE_WORD[a.rate]}</span><span>${a.follow ? '↳ ' : ''}「${esc(a.q)}」</span>${a.cell ? `<small>${esc(cellAt(a.cell))}${docOf(a.q)}</small>` : ''}</li>`).join('')}</ul>` : '<p class="mk-small">이번에는 이 기준의 질문이 나오지 않았어요.</p>'}
        ${c.k === 'e' ? `<p class="mk-small">발표 시간: ${FIT(M.talkUsed)}${over > 0 ? ` — 3분을 ${FIT(over)} 넘겼어요` : ' — 3분 안에 마쳤어요'}</p>` : ''}
        ${weak ? `<p class="mk-tip">${esc(TIPS[c.k])}</p>` : ''}</li>`;
    }).join('');
    frame(`<p class="mk-kicker">면담이 끝났어요</p>
      <h1>${esc(S.short)} · 질문 ${A.length}개 중 근거를 든 답 ${good}개</h1>
      <p class="mk-sub">요강의 심사 기준 네 가지로 묶었어요(${esc(G.judge.src.split('—')[1]?.trim() || '')}). 근거 없이 짧게 답한 질문은 설명서의 그 칸을 다시 읽고, 소리 내어 한 번 더 답해 봐요. ${esc(G.judge.note.split('(요강의 심사 방향)')[0].split('. ').slice(1).join('. '))}.</p>
      <ol class="im-crits">${rows}</ol>
      <div class="mk-bar"><button type="button" class="mk-btn" data-sample>${ic('doc')}예시 설명서와 3분 설명 견주기</button><a class="mk-btn" href="#/invent/${S.id}">${ic('bulb')}발명 연습으로</a><button type="button" class="mk-btn main" data-again>다시 하기</button></div>`);
    $app.querySelector('[data-sample]').onclick = () => openInventSample(S);
    $app.querySelector('[data-again]').onclick = () => {
      const log = load(LOG, []); log.unshift({ set: S.id, date: new Date().toISOString().slice(0, 10), talk: M.talkUsed, n: A.length, good }); save(LOG, log.slice(0, 12));
      save(KEY + '.pick', { set: M.set, mode: M.mode, qmin: M.qmin }); M = null; localStorage.removeItem(KEY); draw();
    };
  };

  draw();
  return { destroy() { clearInterval(tick); try { speechSynthesis.cancel(); } catch { /* 없음 */ } } };
}
