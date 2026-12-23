// 발명대회 서류 두 가지 — 과학 탐구일지 · 작품요약서(원장 2026-12-23 「더 다듬기」).
// 2025 전국 요강(data/contests.js invent.facts): 작품요약서는 A4 1장(발명 동기 · 작품 설명 · 제작 결과 + 작품 그림이나 사진),
// 과학 탐구일지는 직접 써서 이름을 지운 사본을 작품 옆에 두고, 노력도(20점)는 「직접 만들고 참여한 정도(탐구일지)」로 본다.
// 예시는 세트의 예시 설명서(data/invent-samples.js)에서 만든다 — 숫자는 설명서 표 그대로(= 3D 시험 모형 값). 날짜는 「N일째」로만 쓴다.
// 빈 양식은 공식 서식이 아니라 연습 양식이라고 적는다(그해 요강 서식을 쓰라고).
import { inventSampleFor } from './data/invent-samples.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sentences = (t) => String(t || '').split(/(?<=[.?!])\s+/).map((x) => x.trim()).filter(Boolean);
// 받침 따라 을/를
const eul = (w) => { const c = String(w).trim().slice(-1).charCodeAt(0); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '을' : '를'; };
const lines = (n) => `<div class="im-lines">${'<i></i>'.repeat(n)}</div>`;

// 예시 탐구일지의 날마다 적은 것 — { day, title, did, num?, trouble?, next }
export function journalEntries(set) {
  const X = inventSampleFor(set.id); if (!X) return [];
  const u = set.mod.META.unit, m = set.mod.META.measure, T = X.table, sp = u === '번' ? '' : ' ', row = (r) => `${r[1]} · ${r[2]} · ${r[3]}${sp}${u}, 평균 ${r[4]}${sp}${u}`;
  const ideas = X.think.split('\n').filter((l) => /^\d+\./.test(l.trim()));
  const tags = [...X.borrow.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1]);
  const imp = sentences(X.improve), [trouble, ...fix] = imp;
  return [
    { day: 1, title: '불편한 점 찾기', did: sentences(X.motive)[0], next: '누가 · 언제 · 왜 불편한지 더 살펴보기' },
    { day: 2, title: '내 생각 먼저 쓰기', did: `해결 아이디어를 ${ideas.length}개 적었다: ${ideas.map((l) => l.replace(/^\d+\.\s*/, '')).join(' / ')}`, next: '이미 있는 물건을 시험해 보기' },
    { day: 4, title: '기존 물건 시험', did: `${T[0][0]}${eul(T[0][0])} 같은 방법으로 세 번 시험했다. (${m})`, num: row(T[0]), next: '수상작에서 기법 찾아보기' },
    { day: 5, title: '기법 빌리기', did: `${tags.join(' · ')} — ${sentences(X.borrow.split('\n')[0].replace(/^\[[^\]]+\]\s*/, ''))[0]}`, next: '설계 그림 그리기' },
    { day: 7, title: '설계하고 만들기', did: `설계 그림을 그리고 만들었다. 재료: ${X.materials}`, next: '1차 시제품 시험' },
    { day: 9, title: '1차 시제품 시험', did: '기존 물건과 같은 방법으로 세 번 시험했다.', num: row(T[1]), trouble, next: '잘 안 된 까닭을 찾아 고치기' },
    { day: 11, title: '고치기', did: fix.join(' ') || trouble, next: '고친 뒤 다시 시험' },
    { day: 12, title: '고친 뒤 시험', did: '같은 방법으로 세 번 다시 시험했다.', num: row(T[T.length - 1]), next: '설명서 쓰고 3분 설명 연습' },
    { day: 14, title: '설명서 · 3분 설명', did: '발명 설명서와 작품요약서를 쓰고, 3분 설명을 시계로 재며 연습했다.', next: '심사위원 질문에 설명서의 어느 칸을 보고 답할지 정리' },
  ];
}

// 탐구일지(예시면 내용을 채우고, 아니면 빈 칸 6개)
export function journalHtml(set, filled = true) {
  const E = filled ? journalEntries(set) : Array.from({ length: 4 }, () => null);
  return `<article class="ij-sheet">
    <header><b>과학 탐구일지</b><span>${filled ? `예시 · ${esc(inventSampleFor(set.id)?.title || set.title)}` : '연습 양식 · 대회에서는 그해 요강의 서식을 써요'}</span></header>
    <p class="ij-note">날마다 한 일 · 잰 숫자 · 잘 안 된 점 · 다음에 할 일을 적어요. 대회에는 이름을 지운 사본을 작품 옆에 둬요(2025 전국 요강).${filled ? '' : ' 한 장에 네 날 — 여러 장 인쇄해 써요.'}</p>
    <ol class="ij-days">${E.map((e) => `<li>
      <div class="ij-date"><b>${e ? `${e.day}일째` : ''}</b><small>○월 ○일</small></div>
      <div class="ij-body">${e ? `<h3>${esc(e.title)}</h3><p>${esc(e.did)}</p>${e.num ? `<p class="ij-num">잰 값: ${esc(e.num)}</p>` : ''}${e.trouble ? `<p class="ij-trouble">잘 안 된 점: ${esc(e.trouble)}</p>` : ''}<p class="ij-next">다음에 할 일: ${esc(e.next)}</p>` : `<h3 class="ij-blank">한 일</h3>${lines(2)}<p class="ij-label">잰 값 · 잘 안 된 점</p>${lines(1)}<p class="ij-label">다음에 할 일</p>${lines(1)}`}</div>
    </li>`).join('')}</ol>
  </article>`;
}

// 작품요약서(A4 1장) — 예시면 설명서에서 옮겨 채운다
export function summaryHtml(set, filled = false) {
  const X = filled ? inventSampleFor(set.id) : null;
  const box = (t, n) => (X ? `<p class="im-filled">${esc(t)}</p>` : lines(n));
  return `<article class="im-sum">
    <header><b>작품요약서</b><span>${X ? '예시 · 지필드가 쓴 연습 예시예요' : '연습 양식 · 대회에서는 그해 요강의 서식을 써요'}</span></header>
    <table><tr><th>작품 이름</th><td>${X ? esc(X.title) : ''}</td></tr><tr><th>학교 · 학년</th><td class="short">${X ? esc(X.who.grade) : '(대회 서식에 따라 적어요)'}</td></tr></table>
    <section><h3>1. 발명 동기</h3>${X ? '' : `<p class="im-hint">누가 · 언제 · 왜 불편했나요?${set ? ` (예: ${esc(set.unit.title)})` : ''}</p>`}${box(X?.motive, 3)}</section>
    <section><h3>2. 작품 설명</h3>${X ? '' : '<p class="im-hint">어떻게 생겼고 어떤 원리로 작동하나요? 이미 있는 물건과 무엇이 다른가요?</p>'}${box(X ? `${X.idea} ${sentences(X.design)[0] || ''}` : '', 4)}</section>
    <section><h3>3. 제작 결과</h3>${X ? '' : '<p class="im-hint">기존 물건과 같은 방법으로 시험한 숫자, 고친 점.</p>'}${box(X ? `${X.result} ${sentences(X.improve).slice(-1)[0] || ''}` : '', 3)}</section>
    <section><h3>4. 작품 그림이나 사진</h3>${X ? `<div class="im-pic">${X.designDraw()}</div>` : '<div class="im-box"></div>'}</section>
  </article>`;
}

// 인쇄(A4) — 탐험 화면의 양식 인쇄와 같은 틀(field.css .fd-print-sheet)
export function printDoc(html) {
  const $p = document.createElement('div'); $p.className = 'fd-print-sheet'; $p.innerHTML = html; document.body.appendChild($p);
  document.body.classList.add('fd-printing');
  setTimeout(() => { print(); setTimeout(() => { document.body.classList.remove('fd-printing'); $p.remove(); }, 400); }, 120);
}

// 화면에서 보기(예시 탐구일지 · 예시 작품요약서) — 인쇄 단추 포함
export function openDoc(title, lead, html) {
  const $m = document.createElement('div'); $m.className = 'sk-modal rp-sample ij-modal'; $m.setAttribute('role', 'dialog'); $m.setAttribute('aria-label', title);
  $m.innerHTML = `<div class="sk-box rp-sample-box"><header class="sk-head"><b>${esc(title)}</b><span class="sk-sp"></span><button type="button" class="sk-btn" data-act="print">인쇄</button><button type="button" class="sk-btn primary" data-act="close">닫기</button></header>
    <p class="rp-g-lead">${lead}</p><div class="ij-paper">${html}</div></div>`;
  document.body.appendChild($m); document.body.classList.add('sk-open');
  const close = () => { document.removeEventListener('keydown', onKey); $m.remove(); document.body.classList.remove('sk-open'); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  $m.querySelector('[data-act="close"]').onclick = close;
  $m.querySelector('[data-act="print"]').onclick = () => { close(); printDoc(html); };
  return { close };
}
export const JOURNAL_LEAD = '<b>노력도(20점)</b>는 「직접 만들고 참여한 정도」를 탐구일지로 봐요. 날마다 한 일, 잰 숫자, 잘 안 된 점, 다음에 할 일이 이어지게 써요. 숫자는 설명서 표와 같아야 해요.';
export const SUMMARY_LEAD = '<b>작품요약서</b>는 A4 한 장이에요(발명 동기 · 작품 설명 · 제작 결과 + 그림이나 사진). 서면 심사에서 심사위원이 가장 먼저 읽어요. 설명서에서 핵심만 옮겨요.';

// ── 선행 기술 조사표 — 「비슷한 발명이 이미 있는지 찾아보고, 무엇이 다른지」(data/contests.js invent.cautions · 대한민국학생발명전시회 단계) ──
// 행: ① 기존 물건(세트 META.base — 다른 점은 예시 설명서의 「내 것은」 문장) ② 3D에서 「이미 있는 물건」으로 표시한 설계(known) ③ 세트 질문에 나온 다른 물건(extra).
// 기존 물건이 시험에서 더 나았던 경우(칫솔컵 거꾸로 매달기)는 그렇다고 적고, 다른 강점을 차별점으로 삼게 한다.
// 특허 검색(KIPRIS)은 검색어만 보이고 결과는 지어내지 않는다 — 아이가 직접 찾아 적는 칸.
export const PRIOR = {
  'invent-umbrella': { keywords: ['우산꽂이 물받이', '우산 빗물 받이', '빗물 화분 급수'],
    known: { reverse: '거꾸로 접는 우산은 물이 덜 떨어지지만, 꽂이에 세워 두면 끝에서 물이 떨어지는 것은 같다. 내 것은 꽂이에 모인 물을 화분으로 보낸다.' } },
  'invent-door': { keywords: ['문 닫힘 완충', '손끼임 방지 문', '도어 스토퍼', '도어 클로저'],
    known: { shape: 'C자 쿠션은 문이 끝까지 닫히지 않게 틈을 남긴다. 내 것은 문을 꼭 닫을 수도 있고, 닫힐 때는 늘 천천히 닫힌다.' },
    extra: [{ name: '도어 클로저', what: '문 위에 달아 문이 천천히 닫히게 하는 장치. 가게에서 판다.', diff: '공기나 기름이 천천히 빠지는 같은 원리를 쓰는 물건이 이미 있다. 원리가 아니라 「주사기로 싸고 쉽게 만든다」를 차별점으로 말한다.' }] },
  'invent-cup': { keywords: ['칫솔꽂이 물빠짐', '칫솔 건조', '심지 흡수 건조'],
    known: { reverse: '거꾸로 매다는 걸이는 이미 팔고 있고, 시험에서도 물이 적게 고였다. 숫자만으로는 더 낫다고 말할 수 없다. 내 것은 컵 모양을 그대로 쓰면서 고인 물을 심지로 말린다는 점(쓰기 편함)을 차별점으로 말한다.' } },
  'invent-bag': { keywords: ['책상 가방걸이', '가방 고리 잠금', '걸이 이탈 방지'],
    extra: [{ name: '카라비너', what: '등산 가방에 쓰는 고리. 걸쇠가 닫혀 있어 끈이 빠지지 않는다.', diff: '카라비너는 끈을 걸 때마다 걸쇠를 손으로 눌러 열어야 한다. 내 것은 끈을 밀어 넣기만 하면 용수철이 감싼다.' }] },
  'invent-pet': { keywords: ['페트병 압착기', '페트병 부피 줄이기', '캔 압착기 지렛대'],
    extra: [{ where: '집에서 해 봄', name: '손으로 비틀어 짜기', what: '병 양쪽을 반대로 비틀어 짠다(내 생각 2).', diff: '단단한 병은 손이 미끄러져 고르게 줄지 않았다. 내 것은 지렛대로 작은 힘에 끝까지 누르고 뚜껑을 닫아 둔다.' }] },
  'invent-pill': { keywords: ['요일 약통', '복약 확인 표시', '약 먹은 표시'],
    extra: [{ where: '집 · 가게', name: '알람 시계', what: '약 먹을 때가 되면 소리로 알려 준다(내 생각 2).', diff: '알람은 먹을 때를 알려 줄 뿐, 먹었는지는 그 자리에 남지 않는다. 내 것은 찢긴 칸이 남아 먹었는지 보인다.' }] },
};
const first = (t) => sentences(t)[0] || '';
export function priorRows(set) {
  const X = inventSampleFor(set.id), P = PRIOR[set.id] || {}, M = set.mod, D = M.DESIGNS, base = D[M.META.base];
  const mine = sentences(X?.idea).find((t) => /내 것은/.test(t)) || '';
  const rows = [{ where: '집 · 가게', name: M.META.baseName, what: first(base.what), diff: mine }];
  for (const [k, diff] of Object.entries(P.known || {})) rows.push({ where: '가게 · 인터넷', name: D[k].name.split('— ').pop(), what: first(D[k].what), diff });
  for (const r of P.extra || []) rows.push({ where: '가게 · 인터넷', ...r });
  return rows;
}
export function priorHtml(set, filled = true) {
  const P = (set && PRIOR[set.id]) || { keywords: [] }, R = filled ? priorRows(set) : [null, null, null, null], X = filled ? inventSampleFor(set.id) : null;
  const cell = (t, n = 2) => (filled ? esc(t) : lines(n));
  return `<article class="ij-sheet pa-sheet">
    <header><b>선행 기술 조사표</b><span>${filled ? `예시 · ${esc(X?.title || set.title)}` : '연습 양식'}</span></header>
    <p class="ij-note">비슷한 물건·발명이 이미 있는지 먼저 찾고, 내 발명이 무엇이 다른지 써요. 이미 있는 것보다 숫자가 나쁘면 그렇다고 쓰고, 다른 강점(값·쓰기 편함·만들기 쉬움)을 찾아요.</p>
    <table class="pa-table"><thead><tr><th>찾은 곳</th><th>이미 있는 것</th><th>하는 일</th><th>내 발명과 다른 점</th></tr></thead>
      <tbody>${R.map((r) => `<tr><td data-l="찾은 곳">${cell(r?.where, 1)}</td><td data-l="이미 있는 것"><b>${cell(r?.name, 1)}</b></td><td data-l="하는 일">${cell(r?.what)}</td><td data-l="다른 점">${cell(r?.diff, 3)}</td></tr>`).join('')}</tbody></table>
    <section class="pa-kipris"><h3>특허 검색 — 키프리스(KIPRIS, 특허정보검색서비스)</h3>
      <p>검색어: ${filled ? P.keywords.map((k) => `<span class="pa-kw">${esc(k)}</span>`).join(' ') : ''}</p>${filled ? '' : lines(1)}
      <p class="ij-label">찾은 특허·실용신안: 이름 · 번호 · 내 발명과 다른 점${filled ? ' — 직접 검색해서 적어요(이 예시는 검색 결과를 지어내지 않았어요)' : ''}</p>${lines(3)}</section>
    <section><h3>정리 — 내 발명이 새로운 점 한 문장</h3>${filled ? `<p class="im-filled">${esc(sentences(X?.idea).find((t) => /내 것은/.test(t)) || '')}</p>` : lines(2)}</section>
  </article>`;
}
export const PRIOR_LEAD = '<b>창의성</b>은 「처음 보는 생각인가」를 봐요. 그래서 비슷한 것이 이미 있는지 먼저 찾아야 해요. 심사위원이 「비슷한 발명이 있는지 어떻게 찾아봤나요?」라고 물으면 이 표로 답해요.';

// 빈 양식 셋을 한 번에(대회 폴더 — 내 발명품 준비) — 쪽마다 새 종이
export function blankPackHtml() {
  return [journalHtml(null, false), priorHtml(null, false), summaryHtml(null, false)].map((h) => `<div class="ij-page">${h}</div>`).join('');
}

// 내 발명품 준비 순서 — 단계마다 쓰는 서류와 예시가 있는 곳(세트 안 단추 이름)
export const PREP_STEPS = [
  { t: '불편한 점 찾기', d: '누가 · 언제 · 왜 불편한지 한 장면으로 적어요. 이날부터 탐구일지를 써요.', doc: '탐구일지' },
  { t: '내 생각 먼저 쓰기', d: '수상작이나 인터넷을 보기 전에 해결 아이디어를 셋 이상 적어요.', doc: '탐구일지' },
  { t: '이미 있는지 찾기', d: '가게 · 인터넷 · 키프리스에서 비슷한 물건과 발명을 찾고, 무엇이 다른지 써요.', doc: '선행 기술 조사표' },
  { t: '만들고 같은 방법으로 시험', d: '기존 물건과 내 것을 같은 방법으로 세 번씩 재요. 잰 숫자를 그날 적어요.', doc: '탐구일지' },
  { t: '고치고 다시 시험', d: '잘 안 된 까닭을 찾아 고치고, 같은 방법으로 다시 재요.', doc: '탐구일지' },
  { t: '설명서와 작품요약서', d: '설명서를 쓰고, 핵심만 A4 한 장으로 옮겨요(동기 · 설명 · 결과 + 그림).', doc: '작품요약서' },
  { t: '3분 설명과 면담 연습', d: '시계로 재며 3분 설명을 하고, 심사위원 질문에 설명서의 어느 칸을 보고 답할지 정해요.', doc: '대회 날 모의' },
];
