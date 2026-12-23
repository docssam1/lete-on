// 발명 연습 — #/invent/<세트>. 원장 2026-12-20 「이제 발명대회를 하고 싶어」 → 「우산 세트부터 만들기」.
// 왼쪽: 3D 장면. 「불편한 장면」 → 「기존 물건」 → 발명 기법 8가지 단추(누르면 3D 물건이 그 기법으로 바뀐 설계가 됨) → 「같은 방법으로 시험하기」(세트마다 잰 것은 모듈 META, 모형 값).
// 세트 모듈(scenes/invent-*.js)이 내보내는 것: DESIGNS · ORDER(첫째 = 불편한 장면, 둘째 = 기존 물건) · TEST.how · META · VIEWS · mountDesign.
// 오른쪽: 발명 설명서(report-model.js INVENT). 기법 단추는 설명서의 「내가 먼저 떠올린 아이디어」 칸을 쓴 뒤에 열린다(원장 2026-10-23 「우선 생각하게 하고 아이디어를 얻도록」 — 수상작 보기와 같은 문).
// 아래: 3분 설명 연습(대회 면담 = 학생 발표 3분 + 질문 10분) — 순서 카드 · 3분 시계 · 질문 카드(어느 칸을 보고 답하는지).
import { Stage } from './engine.js';
import { inventSet } from './data/invent-sets.js';
import { TECHNIQUES } from './data/invent-gallery.js';
import { inventSampleFor, TALK_QUESTIONS } from './data/invent-samples.js';
import { renderReport, chartSvg } from './report.js';
import { formTemplate, chartData } from './report-model.js';
import { makeDrawer, scratch, printSampleA4, para } from './observe-sample.js';
import { summaryHtml, journalHtml, priorHtml, printDoc, openDoc, JOURNAL_LEAD, SUMMARY_LEAD, PRIOR_LEAD } from './invent-docs.js';
import { ic } from './icons.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GATE_MIN = 15;

// 예시 발명 설명서(칸 차례 = 초등 발명 설명서 양식)
export function inventArticle(set) {
  const X = inventSampleFor(set.id); if (!X) return '';
  const T = formTemplate('invent', set.level), titleOf = (k) => T.cells.find((c) => c.key === k)?.title || k;
  let n = 0; const sec = (key, body) => `<section class="rp-cell kind-text" data-sec="${key}"><h3>${++n}. ${esc(titleOf(key))}</h3><div class="rp-body">${body}</div></section>`;
  const view = (t) => `<div class="rp-view sv">${para(t)}</div>`, pic = (k, f) => `<div class="pz-wrap wide" data-draw="${k}">${f()}</div>`;
  const u = set.mod.META.unit, cols = ['대상', `1회(${u})`, `2회(${u})`, `3회(${u})`, `평균(${u})`], chart = chartData({ columns: ['대상', '평균'], rows: X.table.map((r) => [r[0], r[4]]) });
  return `<article class="rp-sheet form-invent sample" id="rp-sample-sheet">
      <header class="rp-head"><div><div class="kind">발명대회 · 초등 발명 설명서 · 예시</div><h1>${esc(X.title)}</h1></div>
        <div class="rp-who"><span>이름</span><i>${esc(X.who.name)}</i><span>학년</span><i>${esc(X.who.grade)}</i><span>날짜</span><i>${esc(X.who.date)}</i></div></header>
      ${sec('motive', pic('scene', X.motiveDraw) + view(X.motive))}
      ${sec('think', view(X.think))}
      ${sec('borrow', view(X.borrow))}
      ${sec('idea', view(X.idea))}
      ${sec('design', pic('design', X.designDraw) + view(X.design))}
      ${sec('materials', view(X.materials))}
      ${sec('steps', view(X.steps))}
      ${sec('result', `<div class="rp-table-wrap"><table class="rp-table"><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${X.table.map((r) => `<tr>${r.map((v, j) => `<td class="${j === 4 ? 'mean' : ''}">${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="rp-cap">${esc(set.mod.META.measure)}(세 번 잰 값) — 그림 속 숫자는 연습용 모형 값이에요.</p>${chart ? `<div class="rp-chart">${chartSvg(chart)}</div>` : ''}${view(X.result)}`)}
      ${sec('improve', pic('fix', X.improveDraw) + view(X.improve))}
      ${sec('use', view(X.use))}
      <div class="rp-foot"><span>지필드 · 발명대회 연습 · 예시 발명 설명서</span><span>그림·글 모두 지필드가 새로 쓴 예시입니다</span></div>
    </article>`;
}
export function openInventSample(set) {
  const html = inventArticle(set); if (!html) return null;
  const $m = document.createElement('div'); $m.className = 'sk-modal rp-sample'; $m.setAttribute('role', 'dialog'); $m.setAttribute('aria-label', '예시 발명 설명서');
  $m.innerHTML = `<div class="sk-box rp-sample-box">
    <header class="sk-head"><b>${ic('doc')}예시 발명 설명서 — ${esc(set.title)}</b><span class="sk-sp"></span>
      <button type="button" class="sk-btn" data-act="replay">▶ 처음부터 그리기</button><button type="button" class="sk-btn" data-act="skip">${ic('skip')}바로 다 보기</button>
      <button type="button" class="sk-btn" data-act="print">인쇄</button><button type="button" class="sk-btn primary" data-act="close">닫기</button></header>
    <p class="rp-g-lead">잘 쓴 설명서의 한 예예요. <b>베끼지 말고</b>, 칸마다 무엇을 썼는지 보세요. 불편한 장면을 그림으로 보였고, 내 생각을 먼저 쓴 뒤 <b>빌린 기법과 바꾼 점</b>을 나눠 썼고, 기존 물건과 <b>같은 방법으로 세 번</b> 시험해 숫자로 비교했어요.</p>
    ${html}</div>`;
  document.body.appendChild($m); document.body.classList.add('sk-open');
  const D = makeDrawer($m, scratch());
  const close = () => { D.stop(); document.removeEventListener('keydown', onKey); $m.remove(); document.body.classList.remove('sk-open'); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  $m.querySelector('[data-act="close"]').onclick = close;
  $m.querySelector('[data-act="replay"]').onclick = () => D.play();
  $m.querySelector('[data-act="skip"]').onclick = () => D.finishAll();
  $m.querySelector('[data-act="print"]').onclick = () => { D.finishAll(); printSampleA4(set, { html, form: 'invent' }); };
  if (typeof window !== 'undefined') window.__invSample = { plans: D.plans.length, finishAll: D.finishAll };
  D.play();
  return { close };
}

export function renderInvent($app, { topbar, footer }, setId) {
  const S = inventSet(setId), M = S.mod, X = inventSampleFor(S.id);
  let stage = null, cur = null, design = M.ORDER[0], view = 'angle', ruler = false, tested = false;
  const techDesign = (t) => M.ORDER.find((k) => M.DESIGNS[k].tech === t);
  $app.innerHTML = `${topbar('#/')}
  <main class="opened observe-page invent-page" style="--tab:#7b54b8">
    <div class="wrap unit-head folder-label"><span class="label-tab">발명 연습</span>
      <div class="crumb"><a class="tag inv-folder" href="#/contest/invent" title="발명대회 폴더 — 대회 안내">${ic('bulb')}발명대회 폴더 →</a><span class="lv">${S.level === 'mid' ? '중등' : '초등'}</span><span>발명 연습 세트 · 연습 주제</span></div>
      <h1>${esc(S.title)}</h1>
      <p class="sub">${esc(S.lead)}</p>
      <ol class="ob-steps">${S.steps.map((t, i) => `<li><b>${i + 1}</b>${esc(t)}</li>`).join('')}</ol>
    </div>
    <div class="wrap ob-grid">
      <section class="ob-viewer inv-viewer" aria-label="3D 현관">
        <div class="inv-picks" role="group" aria-label="장면 고르기">
          <button type="button" data-design="${M.ORDER[0]}">① 불편한 장면</button><button type="button" data-design="${M.ORDER[1]}">② 기존 물건</button>
        </div>
        <div class="ob-stage"><canvas aria-label="3D 현관 — 끌어서 돌리기, Ctrl+휠·두 손가락으로 확대"></canvas></div>
        <div class="ob-row ob-views">${Object.entries(M.VIEWS).map(([k, v]) => `<button type="button" data-view="${k}">${esc(v.name)}</button>`).join('')}<span class="sp"></span><button type="button" data-tg="ruler">${ic('ruler')}자 대기</button></div>
        <div class="ob-row"><button type="button" class="inv-test" data-act="test">같은 방법으로 시험하기</button><small class="inv-how">${esc(M.TEST.how)}</small></div>
        <p class="ob-note" aria-live="polite"></p>
        <div class="inv-card" aria-live="polite"></div>
        <div class="inv-tech">
          <h3>③ 발명 기법으로 바꿔 보기 <small>${esc(M.META.baseName)}을(를) 기법 하나로 바꾼 설계예요. 정답이 아니라 힌트예요.</small></h3>
          <p class="inv-gate" data-gate></p>
          <div class="inv-techs">${TECHNIQUES.map((t) => { const k = techDesign(t.id); return k ? `<button type="button" data-design="${k}" data-tech="${t.id}"><b>${esc(t.name)}</b><small>${esc(t.ask)}</small></button>` : ''; }).join('')}</div>
        </div>
        ${X ? `<div class="ob-row ob-sample-row"><button type="button" class="ob-sample" data-sample>${ic('doc')}예시 발명 설명서 보기 — 연필이 그려 가는 설계 그림</button><small>다 쓴 뒤에 내 것과 비교해 봐요.</small></div><div class="ob-row inv-docs"><button type="button" data-ex-sum>${ic('folder')}예시 작품요약서</button><button type="button" data-ex-jr>${ic('notebook')}예시 탐구일지</button><button type="button" data-print-jr>${ic('print')}탐구일지 연습 양식</button><button type="button" data-ex-pa>${ic('loupe')}예시 선행 기술 조사표</button><button type="button" data-print-pa>${ic('print')}조사표 연습 양식</button><small>대회에 내는 서류와 준비 자료예요. 노력도(20점)는 탐구일지로, 창의성(35점)은 「처음 보는 생각인가」로 봐요.</small></div>` : ''}
      </section>
      <section class="ob-report" id="inv-report" aria-label="발명 설명서"></section>
    </div>
    ${X?.talk ? `<section class="wrap inv-talk" aria-label="3분 설명 연습">
      <h2>⑥ 3분 설명 연습 <small>대회 면담은 학생 발표 3분 + 심사위원 질문 10분이에요. 외운 말보다 내가 쓴 설명서를 이해하고 말하는지가 중요해요.</small></h2>
      <div class="inv-talk-grid">
        <div class="inv-clock"><b data-clock>3:00</b><div><button type="button" data-clock-go>▶ 3분 시작</button><button type="button" data-clock-reset>처음으로</button></div><small>순서대로 한두 문장씩. 3분을 넘기지 않아요.</small></div>
        <ol class="inv-cues">${X.talk.map(([k, v]) => `<li><b>${esc(k)}</b><details><summary>예시 문장 보기</summary><p>${esc(v)}</p></details></li>`).join('')}</ol>
        <div class="inv-q"><button type="button" data-q>${ic('mic')}심사위원 질문 뽑기</button><p data-q-text>질문을 뽑아 내 설명서를 보며 소리 내어 답해 봐요.</p><a class="inv-mock" href="#/imock?set=${S.id}">${ic('timer')}대회 날 모의로 — 면담 심사 해 보기</a></div>
      </div>
    </section>` : ''}
  </main>${footer()}`;
  const $c = $app.querySelector('.ob-stage canvas'), $note = $app.querySelector('.ob-note'), $card = $app.querySelector('.inv-card'), $gate = $app.querySelector('[data-gate]');
  if (Stage.canWebGL()) stage = new Stage($c); else $c.hidden = true;
  if (typeof window !== 'undefined') window.__invStage = stage;
  const rep = renderReport(S.unit, $app.querySelector('#inv-report'), { embedded: true, reference: () => { if (!stage) return null; stage.renderer.render(stage.scene, stage.camera); return $c.toDataURL('image/jpeg', 0.82); } });
  const thinkText = () => $app.querySelector('#inv-report textarea[data-cell="think"]')?.value || '';
  const gateOpen = () => thinkText().trim().length >= GATE_MIN;
  const draw = () => {
    const D = M.DESIGNS[design], open = gateOpen();
    $app.querySelectorAll('[data-design]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.design === design)); if (b.dataset.tech) b.disabled = !open; });
    $app.querySelectorAll('[data-view]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.view === view)); b.disabled = !stage; });
    $app.querySelector('[data-tg="ruler"]').setAttribute('aria-pressed', String(ruler));
    $gate.innerHTML = open ? `${ic('check')}내 생각을 먼저 썼어요. 기법을 하나씩 눌러 3D로 보고, 시험해서 기존 물건과 숫자로 비교해요.` : `${ic('lock')}먼저 오른쪽 설명서의 <b>「내가 먼저 떠올린 아이디어」</b> 칸에 내 생각을 써요(${GATE_MIN}자 이상). 그러면 기법 8가지가 열려요.`;
    const tech = TECHNIQUES.find((t) => t.id === D.tech);
    $card.innerHTML = `<div class="inv-card-head">${tech ? `<span class="inv-chip">${esc(tech.name)}</span>` : design === M.ORDER[0] ? '<span class="inv-chip plain">불편 찾기</span>' : '<span class="inv-chip plain">기존 물건</span>'}<b>${esc(D.name)}</b>${D.known ? '<span class="inv-chip warn">이미 있는 물건</span>' : ''}</div>
      <p>${esc(D.what)}</p>
      ${tested ? `<p class="inv-minus"><b>시험해 보니 아쉬운 점</b> ${esc(D.minus)}</p>` : ''}
      <ul>${D.think.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  };
  const load = (k) => { cur?.dispose?.(); design = k; tested = false; ruler = false; view = 'angle'; if (stage) cur = M.mountDesign(stage, k); $note.textContent = ''; draw(); };
  $app.querySelectorAll('[data-design]').forEach((b) => { b.onclick = () => { if (b.disabled) return; load(b.dataset.design); }; });
  $app.querySelectorAll('[data-view]').forEach((b) => { b.onclick = () => { view = b.dataset.view; cur?.setView(view); draw(); }; });
  $app.querySelector('[data-tg="ruler"]').onclick = () => { ruler = !ruler; cur?.toggle('ruler', ruler); if (ruler) $note.textContent = M.META.rulerNote; draw(); };
  $app.querySelector('[data-act="test"]').onclick = () => { const D = M.DESIGNS[design], t = cur ? cur.run('test') : `${M.META.measure}: ${D.trials.join(' · ')} ${M.META.unit}, 평균 ${D.floor} ${M.META.unit}(모형 값). ${D.more}.`; tested = true; $note.textContent = t + ' 결과를 설명서 「시험해 보기」 표에 옮겨 적어요.'; draw(); };
  $app.querySelector('#inv-report').addEventListener('input', (e) => { if (e.target?.dataset?.cell === 'think') draw(); });
  let sample = null; $app.querySelector('[data-sample]')?.addEventListener('click', () => { sample?.close?.(); sample = openInventSample(S); });
  $app.querySelector('[data-ex-sum]')?.addEventListener('click', () => { sample?.close?.(); sample = openDoc(`예시 작품요약서 — ${S.short}`, SUMMARY_LEAD, summaryHtml(S, true)); });
  $app.querySelector('[data-ex-jr]')?.addEventListener('click', () => { sample?.close?.(); sample = openDoc(`예시 탐구일지 — ${S.short}`, JOURNAL_LEAD, journalHtml(S, true)); });
  $app.querySelector('[data-print-jr]')?.addEventListener('click', () => printDoc(journalHtml(S, false)));
  $app.querySelector('[data-ex-pa]')?.addEventListener('click', () => { sample?.close?.(); sample = openDoc(`예시 선행 기술 조사표 — ${S.short}`, PRIOR_LEAD, priorHtml(S, true)); });
  $app.querySelector('[data-print-pa]')?.addEventListener('click', () => printDoc(priorHtml(S, false)));
  // 3분 시계 · 질문 카드
  let left = 180, timer = 0, qi = -1;
  const $clock = $app.querySelector('[data-clock]'), $go = $app.querySelector('[data-clock-go]');
  const showClock = () => { if (!$clock) return; $clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; $clock.classList.toggle('low', left <= 30); };
  const stop = () => { clearInterval(timer); timer = 0; if ($go) $go.textContent = left > 0 ? '▶ 이어서' : '▶ 3분 시작'; };
  $go?.addEventListener('click', () => { if (timer) return stop(); if (left <= 0) left = 180; $go.innerHTML = `${ic('pause')}멈춤`; timer = setInterval(() => { left = Math.max(0, left - 1); showClock(); if (!left) { stop(); $clock.textContent = '끝!'; } }, 1000); });
  $app.querySelector('[data-clock-reset]')?.addEventListener('click', () => { stop(); left = 180; showClock(); if ($go) $go.textContent = '▶ 3분 시작'; });
  $app.querySelector('[data-q]')?.addEventListener('click', () => {
    qi = (qi + 1 + Math.floor(Math.random() * (TALK_QUESTIONS.length - 1))) % TALK_QUESTIONS.length;
    const Q = TALK_QUESTIONS[qi], T = formTemplate('invent', S.level), at = T.cells.findIndex((c) => c.key === Q.cell);
    $app.querySelector('[data-q-text]').innerHTML = `<b>「${esc(Q.q)}」</b><span class="inv-chip">${esc(Q.judge)}</span><br><small>내 설명서 ${at + 1}번 「${esc(T.cells[at]?.title || '')}」 칸을 보고 답해요.</small>`;
  });
  load(M.ORDER[0]);
  return { destroy() { stop(); sample?.close?.(); cur?.dispose?.(); rep.destroy(); stage?.dispose(); stage = null; } };
}
