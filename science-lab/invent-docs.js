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
    <section><h3>1. 발명 동기</h3>${X ? '' : `<p class="im-hint">누가 · 언제 · 왜 불편했나요? (예: ${esc(set.unit.title)})</p>`}${box(X?.motive, 3)}</section>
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
