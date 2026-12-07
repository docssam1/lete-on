import { loggedIn, memberCall, checkSession } from "./study-progress.js?v=20261117a";

// 스스로 공부를 어디까지 열어 주나(원장 2026-10-29 「이메일 인증 후 2주 체험 · 인증하지 않고 둘러보기는 한 주분만 · 그다음 정식」)
//   둘러보기(로그인 안 함)      → 1권 1단원(한 주 = 1·2차시)만
//   가입 회원 · 체험(14일)      → 시작 권 하나(fields-membership.js)
//   가입 회원 · 정식(원장 승인) → 시작 권부터 한 달에 1권씩 + 추가 요청으로 원장이 더 연 권
//   GM 열기 방식(원장 2026-11-14 「gm과정을 권별 이나 기간 둘로 나눠 관리」, 서버 표 fields_gm_plans)이 있으면 그 방식이 먼저:
//     권별 → 원장이 고른 권만 · 기간 → 시작일~끝나는 날, 한 달에 1권씩
//   원장이 직접 만든 승인번호(모의고사 회원 등)는 방식이 없으면 GM이 닫혀 있다(reason gm_none → 둘러보기처럼 1권 1단원만)
//   선생님 → 전부. 서버가 GM 상태를 주지 않은 옛 로그인(member 없음)만 예전처럼 전부 연다(새로 확인하면 바뀐다)
// 서버(fields-auth)는 체험이 끝났거나 멈춘 회원의 로그인을 막는다. 화면은 여기서 권·단원을 막는다.
// 회원 정식 승인·다음 권 요청은 카톡으로 하고(원장 2026-10-29), 서버에는 「요청함」 표시만 남긴다.
export const KAKAO = "https://open.kakao.com/me/gfield";
export const PREVIEW = { book: "book-01", unit: 0 };

const BOOK_LABEL = (id) => `${Number(String(id).slice(5)) || 1}권`;
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const day = (iso) => { const d = new Date(iso); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
export const daysLeft = (iso) => Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000));

// 지금 이 기기의 사람: { kind: preview | admin | legacy | member, name, member }
export function viewer() {
  const me = loggedIn();
  if (!me) return { kind: "preview" };
  if (me.type === "admin") return { kind: "admin", name: me.name };
  if (!me.member) return { kind: "legacy", name: me.name };
  return { kind: "member", name: me.name, member: me.member };
}

// 이 권(·단원)을 공부할 수 있나 → { ok, why: preview | gm_none | book | trial_expired | paused | period_ended | not_started }
export function canStudy(bookId, unitIndex = null) {
  const who = viewer();
  if (who.kind === "admin" || who.kind === "legacy") return { ok: true, who };
  // 2과정 권(course-02-…, 시범 2026-11-16): 1단원은 누구나 둘러보기, 나머지는 GM 열린 권에 그 권이 있을 때(관리자 화면에서 권별로 켠다)
  if (String(bookId).startsWith("course-")) {
    const ok = unitIndex === null || Number(unitIndex) === 0 || (who.kind === "member" && who.member.open && (who.member.books || []).includes(bookId));
    return { ok, why: ok ? "" : who.kind === "member" ? "book" : "preview", who, partial: true };
  }
  if (who.kind === "preview") {
    const ok = bookId === PREVIEW.book && (unitIndex === null || Number(unitIndex) === PREVIEW.unit);
    return { ok, why: ok ? "" : "preview", who, partial: bookId === PREVIEW.book };
  }
  const m = who.member;
  if (!m.open && m.reason === "gm_none") {
    const ok = bookId === PREVIEW.book && (unitIndex === null || Number(unitIndex) === PREVIEW.unit);
    return { ok, why: ok ? "" : "gm_none", who, partial: bookId === PREVIEW.book };
  }
  if (!m.open) return { ok: false, why: m.reason || "paused", who };
  return { ok: (m.books || []).includes(bookId), why: "book", who };
}

// 오답 유사문제(모르는 문제 유사문제 similar.html)는 유료(정식) 회원 것
// (원장 2026-11-10 「유료 회원일 때는 각 단원에서 선택하여 다시 풀기 할 수 있도록」). 정식 회원·옛 승인번호·선생님만 ok.
// 둘러보기·체험 회원은 why "retry"(잠금 카드에서 가입·정규회원 요청으로 잇는다). 그 권·단원이 안 열렸으면 canStudy의 까닭 그대로.
export function canRetry(bookId, unitIndex = null) {
  const gate = canStudy(bookId, unitIndex);
  if (!gate.ok) return gate;
  const who = gate.who;
  const paid = who.kind === "admin" || who.kind === "legacy" || (who.kind === "member" && who.member.open && (Boolean(who.member.plan) || who.member.status === "approved"));
  return paid ? gate : { ok: false, why: "retry", who };
}
export const isPaid = () => canRetry(PREVIEW.book, PREVIEW.unit).why !== "retry";
// 강사용 교안(?as=class)은 승인 권한에 따라(원장 2026-11-11 「승인 권한에 따라 다르도록」): 관리자(DOCSSAM)이거나
// 승인 관리(fields-classic/admin.html)에서 「강사용 교안」 권한을 켠 승인번호로 로그인했을 때만 연다. 화면 쪽 잠금이다.
export const TEACH_PERMISSION = "강사용교안";
// 문제은행(index.html, 시험지 짜기·편집·인쇄)을 학부모에게 권별로 연다(원장 2026-11-27 「권한을 열으면 학부모도 이 문제은행은 권별로 사용할 수 있도록」).
// 관리자 화면에서 「문제은행 (권별)」 권한을 켠 승인번호 → 그 아이에게 GM으로 열린 권(1과정·2과정)만 보인다. 관리자는 전부. 화면 쪽 잠금이다.
export const BANK_PERMISSION = "문제은행";
export function canTeach() {
  const me = loggedIn();
  return Boolean(me) && (me.type === "admin" || (me.permissions || []).includes(TEACH_PERMISSION));
}

let cssAdded = false;
function addCss() {
  if (cssAdded) return;
  cssAdded = true;
  const link = document.createElement("link");
  link.rel = "stylesheet"; link.href = new URL("./fields-access.css?v=20261110s", import.meta.url).href;
  document.head.append(link);
}

// 카톡으로 보낼 말을 미리 복사해 두고 카톡 창을 연다. 서버에는 요청 표시만(로그인한 회원일 때).
export async function askOnKakao(kind, note) {
  const who = viewer();
  const text = kind === "book"
    ? `[다음 권 추가 요청] 아이 이름: ${who.name || ""}${note ? ` · ${note}` : ""}`
    : kind === "extend" ? `[이용 기간 연장 요청] 아이 이름: ${who.name || ""}`
    : kind === "gm" ? `[스스로 공부(GM 과정) 열기 요청] 아이 이름: ${who.name || ""}`
    : kind === "bank" ? `[시험지 편집기 사용 요청] 아이 이름: ${who.name || ""}`
    : `[정규회원 승인 요청] 아이 이름: ${who.name || ""}`;
  try { await navigator.clipboard?.writeText(text); } catch {}
  window.open(KAKAO, "_blank", "noopener");
  if (who.kind === "member" && kind !== "bank") await memberCall({ action: "request", kind: kind === "book" ? "book" : "regular" }).catch(() => null);
  return text;
}

// 잠긴 권·단원 안내 카드(HTML). 단추는 data-fa="signup|login|book|regular"
export function lockCard(why, { bookId = "", here = "" } = {}) {
  addCss();
  const who = viewer();
  const m = who.member;
  const login = `./login.html${here ? `?next=${encodeURIComponent(here)}` : ""}`;
  if (why === "retry") return `<div class="fa-lock"><p class="fa-kick">정규회원</p>
    <h2>오답 유사문제는 정규회원이 쓸 수 있어요</h2>
    <p>단원마다 교재에서 틀렸거나 모르는 번호를 고르면 <b>같은 유형의 새 문제</b>로 다시 풀 수 있어요.${who.kind === "member" ? " 정규회원 승인은 카톡으로 요청해 주세요." : " 이메일로 가입해 2주 체험한 뒤 정규회원이 되면 열려요."}</p>
    <div class="fa-actions">${who.kind === "member"
      ? (m?.approvalRequestedAt ? `<span class="fa-small">${day(m.approvalRequestedAt)}에 정규회원 요청을 보냈어요.</span>` : `<button type="button" class="fa-btn primary" data-fa="regular">정규회원 승인 요청(카톡) ›</button>`)
      : `<a class="fa-btn primary" href="./signup.html">이메일로 가입하기 ›</a><a class="fa-btn" href="${login}">승인번호로 로그인</a>`}</div><p class="fa-small" data-fa-msg></p></div>`;
  if (why === "teach") return `<div class="fa-lock"><p class="fa-kick">강사용 교안</p>
    <h2>강사용 교안은 승인된 강사만 열 수 있어요</h2>
    <p>원장님께 「강사용 교안」 권한을 받은 승인번호로 로그인해 주세요.${who.kind !== "preview" ? " 지금 로그인한 승인번호에는 이 권한이 없어요." : ""}</p>
    <div class="fa-actions"><a class="fa-btn primary" href="${login}">승인번호로 로그인 ›</a><a class="fa-btn" href="./start.html">학생 화면으로</a></div></div>`;
  if (why === "bank") return `<div class="fa-lock"><p class="fa-kick">시험지 편집기</p>
    <h2>시험지 편집기는 승인된 회원이 쓸 수 있어요</h2>
    <p>원장님께 「시험지 편집기」 권한을 받은 승인번호로 로그인하면, 아이에게 열린 권의 문제로 학습지·시험지를 만들고 인쇄할 수 있어요.${who.kind !== "preview" ? " 지금 로그인한 승인번호에는 이 권한이 없어요." : ""}</p>
    <div class="fa-actions">${who.kind === "preview" ? `<a class="fa-btn primary" href="${login}">승인번호로 로그인 ›</a>` : `<button type="button" class="fa-btn primary" data-fa="bank">시험지 편집기 사용 요청(카톡) ›</button><a class="fa-btn" href="${login}">다른 승인번호로 로그인</a>`}<a class="fa-btn" href="./home.html">처음 화면으로</a></div><p class="fa-small" data-fa-msg></p></div>`;
  if (why === "bank_books") return `<div class="fa-lock"><p class="fa-kick">시험지 편집기</p>
    <h2>아직 열린 권이 없어요</h2>
    <p>시험지 편집기는 아이에게 열린 권의 문제만 보여요. 원장님께 권을 열어 달라고 요청해 주세요.</p>
    <div class="fa-actions"><button type="button" class="fa-btn primary" data-fa="gm">권 열기 요청(카톡) ›</button><a class="fa-btn" href="./home.html">처음 화면으로</a></div><p class="fa-small" data-fa-msg></p></div>`;
  if (why === "gm_none") return `<div class="fa-lock"><p class="fa-kick">스스로 공부</p>
    <h2>스스로 공부는 아직 열리지 않았어요</h2>
    <p>이 승인번호로는 지금 <b>1권 1단원(한 주 분량)</b>까지 둘러볼 수 있어요. 스스로 공부를 이어서 하려면 원장님께 카톡으로 요청해 주세요.</p>
    <div class="fa-actions"><button type="button" class="fa-btn primary" data-fa="gm">스스로 공부 열기 요청(카톡) ›</button></div><p class="fa-small" data-fa-msg></p></div>`;
  if (why === "period_ended" || why === "not_started") return `<div class="fa-lock"><p class="fa-kick">이용 기간</p>
    <h2>${why === "not_started" ? `${m?.plan?.startsOn ? esc(day(m.plan.startsOn)) : "정한 날"}부터 열려요` : "이용 기간이 끝났어요"}</h2>
    <p>${why === "not_started" ? "원장님이 정해 둔 시작일이 되면 같은 승인번호로 바로 공부할 수 있어요." : `${m?.endsOn ? `${esc(day(m.endsOn))}까지였어요. ` : ""}이어서 공부하려면 카톡으로 연장을 요청해 주세요.`}</p>
    ${why === "period_ended" ? `<div class="fa-actions"><button type="button" class="fa-btn primary" data-fa="extend">이용 기간 연장 요청(카톡) ›</button></div><p class="fa-small" data-fa-msg></p>` : ""}</div>`;
  if (why === "preview") return `<div class="fa-lock"><p class="fa-kick">둘러보기</p>
    <h2>둘러보기는 1권 1단원(한 주 분량)까지예요</h2>
    <p>이메일로 가입하며 승인번호를 정하면 <b>2주 동안 체험</b>할 수 있어요. 체험이 끝난 뒤에는 정규회원으로 이어서 공부해요.</p>
    <div class="fa-actions"><a class="fa-btn primary" href="./signup.html">이메일로 가입하기 ›</a><a class="fa-btn" href="${login}">승인번호로 로그인</a></div></div>`;
  if (why === "trial_expired" || why === "paused") return `<div class="fa-lock"><p class="fa-kick">${why === "paused" ? "잠시 멈춤" : "체험 끝"}</p>
    <h2>${why === "paused" ? "지금은 공부가 잠시 멈춰 있어요" : "2주 체험이 끝났어요"}</h2>
    <p>정규회원 승인은 카톡으로 요청해 주세요. 승인되면 같은 승인번호로 이어서 공부해요.</p>
    <div class="fa-actions"><button type="button" class="fa-btn primary" data-fa="regular">정규회원 승인 요청(카톡) ›</button></div><p class="fa-small" data-fa-msg></p></div>`;
  // 회원인데 아직 안 열린 권
  const picked = m?.plan?.mode === "book";
  if (picked) return `<div class="fa-lock"><p class="fa-kick">${esc(BOOK_LABEL(bookId))}</p>
    <h2>${esc(BOOK_LABEL(bookId))}은 아직 열리지 않았어요</h2>
    <p>지금 열린 권은 <b>${esc((m.books || []).map(BOOK_LABEL).join(" · ") || "없음")}</b>이에요. 다른 권이 필요하면 카톡으로 요청해 주세요.</p>
    <div class="fa-actions"><button type="button" class="fa-btn primary" data-fa="book" data-book="${esc(bookId)}">${esc(BOOK_LABEL(bookId))} 열어 달라고 요청(카톡) ›</button></div><p class="fa-small" data-fa-msg></p></div>`;
  const trial = m?.status === "trial" && !m?.plan;
  const upTo = m?.upTo ? BOOK_LABEL(m.upTo) : "";
  const asked = m?.bookRequestedAt ? `<p class="fa-small">${day(m.bookRequestedAt)}에 추가 요청을 보냈어요. 원장님이 열어 주시면 바로 보여요.</p>` : "";
  return `<div class="fa-lock"><p class="fa-kick">${esc(BOOK_LABEL(bookId))}</p>
    <h2>${esc(BOOK_LABEL(bookId))}은 아직 열리지 않았어요</h2>
    <p>${trial ? `체험 동안은 <b>${esc(upTo)}</b>만 공부해요. 정규회원이 되면 한 달에 1권씩 열려요.` : `지금은 <b>${esc(upTo)}까지</b> 열려 있어요.${m?.nextOpensAt ? ` 다음 권은 ${day(m.nextOpensAt)}에 열려요.` : ""} 더 빨리 하고 싶으면 추가 요청을 보내 주세요.`}</p>
    <div class="fa-actions">${trial ? `<button type="button" class="fa-btn primary" data-fa="regular">정규회원 승인 요청(카톡) ›</button>` : `<button type="button" class="fa-btn primary" data-fa="book" data-book="${esc(bookId)}">다음 권 추가 요청(카톡) ›</button>`}</div>
    ${asked}<p class="fa-small" data-fa-msg></p></div>`;
}

// 카드 안 단추 연결
export function wireAccess(root) {
  root.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-fa]");
    if (!button || !["book", "regular", "extend", "gm", "bank"].includes(button.dataset.fa)) return;
    const box = button.closest(".fa-lock, .fa-banner");
    const msg = box?.querySelector("[data-fa-msg]");
    await askOnKakao(button.dataset.fa, button.dataset.book ? `${BOOK_LABEL(button.dataset.book)} 열어 주세요` : "");
    if (msg) msg.textContent = "보낼 말을 복사해 두었어요. 카톡 창에 붙여 넣어 보내 주세요.";
  });
}

// 머리 띠: 체험 중이면 남은 날 + 정규회원 요청, 둘러보기면 가입 안내
export function accessBanner() {
  addCss();
  const who = viewer();
  if (who.kind === "preview") return `<div class="fa-banner"><span><b>둘러보기</b> · 1권 1단원(한 주 분량)까지 열려 있어요</span><a class="fa-btn small primary" href="./signup.html">이메일로 가입하고 2주 체험 ›</a></div>`;
  if (who.kind !== "member" || !who.member.open) return "";
  const m = who.member;
  // 기간으로 열어 둔 회원: 끝나는 날이 2주 안이면 알려 준다
  if (m.plan?.mode === "period" && m.endsOn && daysLeft(`${m.endsOn}T23:59:59+09:00`) <= 14) {
    const left = daysLeft(`${m.endsOn}T23:59:59+09:00`);
    return `<div class="fa-banner"><span><b>이용 기간</b> · ${left > 1 ? `${left}일 남았어요` : "오늘까지예요"}(${day(m.endsOn)}까지)</span><button type="button" class="fa-btn small primary" data-fa="extend">연장 요청(카톡) ›</button><small data-fa-msg></small></div>`;
  }
  if (m.status === "trial" && !m.plan) {
    const left = daysLeft(m.trialUntil);
    return `<div class="fa-banner"><span><b>체험 중</b> · ${left ? `${left}일 남았어요` : "오늘까지예요"}(${day(m.trialUntil)}까지) · ${esc(BOOK_LABEL(m.upTo))}</span>${m.approvalRequestedAt ? `<small>정규회원 요청을 보냈어요</small>` : `<button type="button" class="fa-btn small primary" data-fa="regular">정규회원 승인 요청(카톡) ›</button>`}<small data-fa-msg></small></div>`;
  }
  return "";
}

// 문제은행 첫 화면을 열어도 되나 → { ok, books(null = 모든 권), why: bank | bank_books }. 열 때마다 서버에 세션을 묻는다.
export async function bankGate() {
  if (!loggedIn()) return { ok: false, why: "bank" };
  const me = await checkSession();
  if (!me) return { ok: false, why: "bank" };
  if (me.type === "admin") return { ok: true, books: null, name: me.name };
  if (!(loggedIn()?.permissions || []).includes(BANK_PERMISSION)) return { ok: false, why: "bank" };
  if (!me.member) return { ok: true, books: null, name: me.name };   // GM 상태를 안 주는 옛 승인번호는 스스로 공부처럼 전부(canStudy legacy)
  const books = (me.member.open ? me.member.books || [] : []).filter((id) => /^(book-\d\d|course-02-[ag][1-5]|course-03-[ag][1-4]|course-04-[ag][1-4])$/u.test(id));
  return books.length ? { ok: true, books, name: me.name } : { ok: false, why: "bank_books" };
}
export function lockBank(why) {
  addCss();
  document.body.className = "fa-page";
  document.body.innerHTML = `<main class="fa-wrap">${lockCard(why, { here: "index.html" })}</main>`;
  wireAccess(document.body);
}

// 화면 전체를 잠금 안내로 바꾼다(study.html 처럼 그 자리에서 공부를 시작하는 화면)
export function lockPage(why, ctx = {}) {
  addCss();
  document.body.className = "fa-page";
  document.body.innerHTML = `<main class="fa-wrap">${lockCard(why, ctx)}<p class="fa-small"><a href="./start.html${ctx.student ? `?student=${encodeURIComponent(ctx.student)}` : ""}">‹ 처음 화면으로</a></p></main>`;
  wireAccess(document.body);
}
