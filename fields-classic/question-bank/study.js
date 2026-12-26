import { CURRICULUM, GM_PATH, typeById, bookById } from "./source-data.js?v=20261208m";
import { unitParts, loadGoldenBell } from "./study-map.js?v=20261207d";
import { sessionPrintHref, PHASES, FIXED_LINES, voiceLine, pickOf, partPickOption, buildSessionSlides, sessionCount, sessionTypes, dailyTypes, unitTestTypes, DAILY_COUNT, UNIT_TEST_COUNT, slideLine, bellLabel, refOf, sheetLine, testResultLine, SHEET_BACK } from "./study-deck.js?v=20261208y";
import { readRecord, saveRecord, checkSession, loggedIn } from "./study-progress.js?v=20261117a";
import { playCover, playEnd, enterSlide, bindPress, ringMarkup } from "./study-motion.js?v=20261105a";
import { canStudy, lockPage, canTeach } from "./fields-access.js?v=20261207q";
import { planStatus, dayLabel } from "./study-plan.js?v=20261208y";
import { setIcon } from "./ui-icons.js?v=20261105b";

// 학생용 단원 공부 — 사이언스 랩 「스스로 공부하기」처럼 한 장씩 넘기는 덱이다(원장 2026-10-24: 「아래로 내려가며 공부하는 게 아니라」).
//  표지 → ① 개념 배우기(골든벨 개념, 덩어리마다 한 장) → ② 게임하기 → ③ 골든벨 → ④ 공부하기(본책 번호판, 묶음마다 한 장) → 끝
//  · 골든벨 화면은 덱 안의 창 하나(golden-bell.html?embed=1)를 계속 쓰고, 장이 바뀌면 postMessage로 그 장의 학습만 연다.
//    「다음」은 그 창 안의 장(개념 덩어리)을 먼저 넘기고, 끝이면 덱의 다음 장으로 간다.
//  · 게임을 마치거나 골든벨 문항을 다 풀면 독쌤이 칭찬하고 저절로 다음 장으로 간다(멈춤 단추로 멈춘다).
//  · 본책 번호를 누르면 같은 유형의 유사문제가 이 장 위에 뜬다(문제은행 학생 화면, embed). 닫으면 번호판으로 돌아온다.
//  · 독쌤 말은 글이 원본이고, 음성은 기기 음성(ko-KR)으로 읽는다. 소리 없이 입을 움직이는 그림은 쓰지 않는다(표정 3장만 바꿔 끼움).
//  · 화면은 그림 액자 틀이다(원장: 「밝아야 돼」 → 「배너 말고 틀」). 섬 그림이 가장자리를 두르고 가운데 넓은 칸에서 공부한다.
//    위 액자에 공부 순서(개념 · 게임 · 골든벨 · 공부하기 · 도착), 아래 액자에 독쌤과 이전/다음. 장이 바뀌면 그림이 그 섬 쪽으로 조금 옮겨 간다.
//  · 게임하기에는 덱 안에 바로 뜨는 우리 게임(study-map.js STUDY_GAMES)을 먼저 둔다 — 지오메트리 게임의 계산·생김새를 가져와
//    골든벨 풀이 순서대로 다시 만든 것(원장: 「링크를 가져오는 거 아냐. 우리 걸 써야 돼」).
//  · 한 단원 = 차시 2번(원장 2026-10-29 「1단원을 2번으로 끊어 줘야 하고」, 7권 2단원·10권 1단원은 3번). 차시 덱 하나:
//    (개념 → 게임(건너뛸 수 있다) → 워밍업)을 개념마다 → 공부하기(그 차시 본책 묶음: 직접 풀기 · 인쇄해서 풀기 · 유사 문제)
//    → 오늘의 과제(칠판 글씨) → 앞 차시는 데일리 테스트 4문제 · 마지막 차시는 단원 평가 10문제(○✕ 진단 · 약점 유형)
//    → (그 권의 마지막 단원 마지막 차시면) 권별 테스트 → 도착. 문제는 문제은행 학생 화면(index.html?picks=…&as=student&embed=1)을 장 안에 띄운다.
// 주소: ?book=book-01&unit=0&part=1&s=장번호&student=…   (part 없으면 1차시)
//  · 강사용 교안(&as=class, 원장 2026-11-10 「강사는 교안이 수업 흐름대로 되어야 하고」): 같은 차시 덱을 수업 화면으로 연다 — 차례가 학생 덱과 같다.
//    회원 잠금 없음 · 기록을 남기지 않음(학생 이름 대신 「수업」) · 독쌤 음성과 저절로 넘어가기는 처음에 꺼 둠(말은 강사가 한다, 켤 수 있다)
//    · 데일리 테스트·단원 평가는 채점표 없이 문제만 한 장씩(답은 강사가 「답 확인」을 누를 때) · 평가 전 약점 팝업 없음.
//    · 모양과 구성도 학생 덱과 다르다(원장 2026-11-10 「학생용과는 디자인과 구성이 달라야지」): 섬 그림 액자·독쌤 그림 없이 종이색 교안 틀,
//      왼쪽 「수업 차례」에 그 차시의 모든 장(누르면 그 장으로, 접을 수 있다), 머리줄에 「이 차시 교재 인쇄」「전체 화면」, 아래 줄에 지도 말.
//      판서 옆 독쌤도 두지 않아 판서를 넓게 쓴다. 모양은 study.css 「강사용 교안」 블록(body.is-class).

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const classMode = params.get("as") === "class";
const student = classMode ? "수업" : params.get("student") || "DEMO";
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const book = bookById(params.get("book")) || CURRICULUM[0];   // 2과정 권(COURSE2_CURRICULUM)도 연다
const unitIndex = Math.min(Math.max(Number(params.get("unit")) || 0, 0), book.units.length - 1);
const unit = book.units[unitIndex];
const parts = sessionCount(unit);
const part = Math.min(Math.max(Number(params.get("part")) || 1, 1), parts);
const lastUnit = unitIndex === book.units.length - 1;
const seenKey = `fields-classic-study-seen:${student}:${book.id}:${unitIndex}`;
const seen = (() => { try { return new Set(JSON.parse(localStorage.getItem(seenKey) || "[]")); } catch { return new Set(); } })();
const prefKey = classMode ? "fields-classic-class-pref" : "fields-classic-study-pref";
const PREF_START = classMode ? { sound: false, paused: true } : { sound: true, paused: false };
const pref = (() => { try { return { ...PREF_START, ...JSON.parse(localStorage.getItem(prefKey) || "{}") }; } catch { return { ...PREF_START }; } })();
const savePref = () => { try { localStorage.setItem(prefKey, JSON.stringify(pref)); } catch {} };

// 강사용 교안에서 여는 차시 덱·차시 고르기는 계속 수업용으로
const link = (page, entries) => `./${page}?${new URLSearchParams({ student, ...entries, ...(classMode && ["study.html", "start.html"].includes(page) ? { as: "class" } : {}), ...(book.course && ["start.html", "similar.html"].includes(page) ? { course: String(book.course) } : {}) })}`;
const phaseNo = (kind) => PHASES.findIndex(([id]) => id === kind) + 1;

let slides = [{ kind: "cover" }];
let index = 0;
let shownIndex = 0, coverPlayed = false;   // 장 넘김 방향·표지 움직임은 한 번만(study-motion.js)
let ready = false;
let bellData = null;

// ── 장 만들기(study-deck.js) ─────────────────────────────
const buildSlides = () => buildSessionSlides(book, unitIndex, part, bellData);
const todayTypes = () => sessionTypes(unit, part);
// 단원 평가는 단원마다 하나(권별 테스트 안내·내 학습 상황이 읽는다), 데일리 테스트는 차시마다
const testId = `${book.id}-u${unitIndex}`;
// 데일리 테스트 기록은 「무엇을 시험 봤나」로 — 이 차시 맨 앞의 데일리 테스트는 지난 차시(part − 1)를 본다
const dailyId = `${book.id}-u${unitIndex}-d${part - 1}`;
const testResult = (id = testId) => readRecord(student, "test", id);
// 수행률·진도: 이 단원에서 본 장을 차시를 합쳐 적어 둔다(표지·도착·권별 테스트 안내는 빼고). 「내 학습 상황」(my-study.html)·시작 화면이 읽는다.
// 장 id = p<차시>:<종류>:<그 차시에서 몇 번째>
const weekKey = `${book.id}-u${unitIndex}`;
const COUNTED = (slide) => !["cover", "end", "booktest"].includes(slide.kind);
let allSessions = null;   // 차시마다의 장(다른 차시는 수행률 분모로만)
function recordVisit() {
  const slide = slides[index];
  if (classMode || !ready || !COUNTED(slide)) return;
  allSessions ||= Array.from({ length: parts }, (_, k) => (k + 1 === part ? slides : buildSessionSlides(book, unitIndex, k + 1, bellData)));
  const same = slides.filter((entry) => entry.kind === slide.kind);
  const id = `p${part}:${slide.kind}:${same.indexOf(slide)}`;
  const week = readRecord(student, "week", weekKey) || {};
  const seenIds = new Set((week.seen || []).filter((entry) => /^p\d+:/.test(entry)));
  const fresh = !seenIds.has(id);
  seenIds.add(id);
  const phases = {};
  for (const [kind] of PHASES) {
    const all = allSessions.reduce((sum, list) => sum + list.filter((entry) => entry.kind === kind).length, 0);
    if (all) phases[kind] = [[...seenIds].filter((entry) => entry.split(":")[1] === kind).length, all];
  }
  // 같은 장을 다시 열 때는 마지막 장만 바꾼다(서버에 저장할 일이 덜 생기게)
  if (!fresh && week.last === index + 1 && week.part === part) return;
  saveRecord(student, "week", weekKey, { total: allSessions.reduce((sum, list) => sum + list.filter(COUNTED).length, 0), seen: [...seenIds], phases, last: index + 1, part, parts, unit: unit.label });
}
// 문제은행 학생 화면 주소. 화면에서 풀 때는 embed, 인쇄할 때는 새 창에서 print=1
function sheetUrl(slide, { print = false } = {}) {
  // 공부하기는 답 확인 때 정답만 손글씨로, 오늘의 과제는 손글씨 정답 + 풀이
  const base = { mode: "curriculum", book: book.id, build: "1", as: "student", ...(slide.kind === "board" || slide.kind === "check" ? { hand: "1" } : slide.kind === "homework" ? { hand: "solve" } : {}) };
  let entries;
  if (slide.kind === "board") {
    const picks = slide.block.numbers.map(({ n, typeId, stage }) => pickOf(typeId, stage, refOf(slide.block, n), unitIndex, partPickOption(book.id, unitIndex, part))).join("|");
    entries = { picks, title: `${book.label} ${unitIndex + 1}단원 · 교재 ${slide.block.label}` };
  } else if (slide.kind === "check") {
    // 2과정 개념 확인: 쉬움 · 교재와 같게 · 흔한 실수 세 문제(course2-concepts/<권>.js의 check)
    entries = { picks: slide.check.map(([typeId, stage]) => pickOf(typeId, stage, "개념 확인", unitIndex, partPickOption(book.id, unitIndex, part))).join("|"), title: `${book.label} ${unitIndex + 1}단원 ${part}차시 · ${slide.title}` };
  } else if (slide.kind === "homework") {
    entries = { picks: todayTypes().map((typeId) => pickOf(typeId, "practice", "오늘의 과제", unitIndex, partPickOption(book.id, unitIndex, part))).join("|"), title: `${book.label} ${unitIndex + 1}단원 ${part}차시 · 오늘의 과제` };
  } else if (slide.kind === "daily") {
    entries = { picks: dailyTypes(unit, part - 1).map((typeId) => pickOf(typeId, "practice", "데일리 테스트", unitIndex, partPickOption(book.id, unitIndex, part - 1))).join("|"), title: `${book.label} ${unitIndex + 1}단원 ${part - 1}차시 · 데일리 테스트`, ...(classMode ? {} : { test: "1", testId: dailyId }) };
  } else {
    entries = { picks: unitTestTypes(unit).map((typeId) => [typeId, "advanced", "단원 평가", unitIndex].join("~")).join("|"), title: `${book.label} ${unitIndex + 1}단원 평가`, ...(classMode ? {} : { test: "1", testId }) };
  }
  // 표지는 장마다 붙이지 않고 「한 주 교재 인쇄」(처음 화면 단원 장)에서 한 번에 — 원장 2026-10-29 「표지와 같이 한 주차 교재가 같이」
  return link("index.html", { ...base, ...entries, ...(print ? { print: "1" } : { embed: "1", deck: "1" }) });
}
// 오늘의 과제: 칠판에 손글씨로 할 일을 적어 준다(원장 2026-10-29 「과제는 오늘의 과제 하고 칠판 글씨처럼 써줘야지」)
// 한 번에 한 문제씩(원장 2026-10-31 「지금 과제와 내용이 안 맞아 … 하나씩 줘야겠어」): 옆 학습지가 보이는 문제와 같은 번호·유형만 적고,
// 학습지에서 문제를 넘기면(fc-embed oneup) 칠판도 따라 바뀐다. 목록으로 다 적으면 번호가 학습지와 한 칸씩 어긋났다.
function chalkTask(at = 0, label = "") {
  const types = todayTypes();
  const total = types.length;
  const name = label || typeById(types[at])?.label || "같은 유형";
  return `<p class="sd-chalk-count">${at + 1}번 문제 <small>/ ${total}문제</small></p>
    <p class="sd-chalk-task">${esc(name)}</p>
    <ol class="sd-chalk-steps"><li>옆 학습지 ${at + 1}번을 풀어요</li><li>다 풀면 「답 확인」으로 답과 풀이를 봐요</li><li>${at + 1 < total ? "「다음 문제 →」로 넘어가요" : "마지막 문제예요. 다 했으면 「다음 →」"}</li></ol>
    <p class="sd-chalk-dots" aria-hidden="true">${types.map((_, k) => `<i class="${k === at ? "on" : k < at ? "done" : ""}"></i>`).join("")}</p>`;
}
function chalkMarkup() {
  return `<div class="sd-chalk" role="note" aria-live="polite"><h3>오늘의 과제</h3><p class="sd-chalk-date">${esc(unit.label)} · ${part}차시 · 인쇄해서 집에서 풀어도 돼요</p><div class="sd-chalk-now" id="chalkNow">${chalkTask(0)}</div></div>`;
}
// 안내 글은 독쌤이 말하므로 화면에 다시 쓰지 않는다(2026-11-01 frontend-design 다시 보기 — 같은 말이 띠·말풍선에 두 번). 인쇄 단추는 장 머리(slideHead)로
function workMarkup(slide) {
  return `<div class="sd-work${slide.kind === "homework" ? " has-chalk" : ""}">
    ${slide.kind === "homework" ? chalkMarkup() : ""}
    <iframe class="sd-work-frame" id="workFrame" title="${esc(slideTitle(slide))}" src="${esc(sheetUrl(slide))}"></iframe>
  </div>`;
}
function bookTestMarkup() {
  const rows = book.units.map((entry, k) => {
    const result = testResult(`${book.id}-u${k}`);
    return `<li><b>${k + 1}단원</b><span>${esc(entry.label)}</span><small>${result ? `단원 평가 ${result.right} / ${result.total}` : "단원 평가 전"}</small></li>`;
  }).join("");
  return `<div class="sd-cover sd-booktest">
    <p class="sd-cover-kick">${esc(book.label)} 마무리 · ${book.units.length}단원을 다 공부했으면</p>
    <h1>${esc(book.label)} 권별 테스트</h1>
    <p class="sd-cover-lead">${book.source.unitTestPaper ? "시험지 25문제를 풀고 「답안 확인 및 채점하기」로 채점해요." : `원문 시험지 ${book.source.unitTestQuestions.length}문제를 풀고 ○✕로 채점하면 유형별로 진단해 주고, 약점 유형을 다시 공부해요.`}</p>
    <ol class="sd-unit-results">${rows}</ol>
    <a class="sd-btn primary" href="${esc(book.source.unitTestPaper || link("unit-test-viewer.html", { book: book.id }))}">권별 테스트 풀기 →</a>
  </div>`;
}

// ── 독쌤 ─────────────────────────────────────────────────
const PORTRAIT = { talk: "docssam-guide.webp", think: "docssam-thinking.webp", praise: "docssam-praise.webp" };
// 휴대폰에서는 작은 전신 대신 동그란 얼굴(원장 2026-11-01 「사람이 작아지는 게 아니라 얼굴만 나오는 거잖아」) — 같은 틀로 자른 수학 독쌤 그림을 쓴다
const FACE_PORTRAIT = { talk: "A1-mouth-closed.webp", think: "B2-puzzled-thinking.webp", praise: "B5-happy-thumbs-up.webp" };
let lastLine = null;
const preloadGuide = [...Object.values(PORTRAIT).map((n) => `./${n}`), ...Object.values(FACE_PORTRAIT).map((n) => `./assets/docssam-math/${n}`)].map((src) => { const img = new Image(); img.src = src; return img; });
// spoken: 말풍선 글과 다르게 읽을 때(단원 평가 결과 — 약한 유형 이름은 말풍선에만)
function say(text, mood = "talk", voiceId = null, spoken = text) {
  lastLine = [spoken, mood, voiceId];
  $("guideSay").textContent = text;
  $("talk").dataset.mood = mood;
  // 같은 그림이면 src를 다시 넣지 않는다(다시 넣으면 한 번 비었다가 그려져 깜빡였다) — 그림은 처음에 미리 받아 둔다(preloadGuide)
  const body = `./${PORTRAIT[mood] || PORTRAIT.talk}`, face = `./assets/docssam-math/${FACE_PORTRAIT[mood] || FACE_PORTRAIT.talk}`;
  if ($("walkerImg").getAttribute("src") !== body) $("walkerImg").src = body;
  if ($("walkerFace").getAttribute("src") !== face) $("walkerFace").src = face;
  presenter?.mood(mood);
  const bubble = $("talk");
  bubble.classList.remove("new"); void bubble.offsetWidth; bubble.classList.add("new");
  return speak(spoken, voiceId);
}
// 독쌤 복제 음성(OmniVoice, scripts/omnivoice-docssam.py 가 GPU PC에서 만들어 science-lab/audio/docssam/ 에 둔 것).
// 파일 이름 = <줄 id>-<sha1("<목소리>|<글>") 앞 10자>.mp3 — 글이 바뀌면 이름이 바뀌어 옛 음성을 틀지 않는다. 없는 줄은 기기 음성.
// 게시 주소는 용량 때문에 따로 둔다(docssam1/fields-voice 가 그 폴더에서 필즈 음성만 골라 게시, 2026-12-27).
const CLONE_BASE = "https://docssam1.github.io/fields-voice/";
let cloneManifest = null;
function cloneFiles() {
  return (cloneManifest ||= fetch(CLONE_BASE + "manifest.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null))
    .then((j) => (j && Array.isArray(j.files) ? { voices: j.voices || [], rates: j.rates || {}, files: new Set(j.files) } : null)).catch(() => null));
}
async function sha10(s) { const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(s)); return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 10); }
async function cloneUrl(id, text) {
  if (!id || !text || typeof crypto?.subtle === "undefined") return null;
  const m = await cloneFiles(); if (!m) return null;
  for (const v of m.voices) { const f = `${id}-${await sha10(`${v}|${text}`)}.mp3`; if (m.files.has(f)) return { url: CLONE_BASE + f, rate: Number(m.rates[v] ?? 1) || 1 }; }
  return null;
}
let cloneAudio = null, cloneEnd = null, speakSeq = 0;
// 말하는 중인지 알리는 곳(오른쪽 독쌤이 입을 움직인다) — info: { text, audio(복제 음성) | start·charIndex(기기 음성) }
const talkWatchers = new Set();
let talkingNow = null;
const setTalking = (info) => { talkingNow = info; talkWatchers.forEach((fn) => fn(info)); };
function stopClone() { if (cloneAudio) { try { cloneAudio.pause(); } catch {} cloneAudio = null; } const end = cloneEnd; cloneEnd = null; end?.(); }
// 말이 끝나면(소리가 꺼져 있으면 읽을 만한 시간이 지나면) 풀리는 Promise. 기기 음성이 끝을 알리지 않는 경우를 대비해 최대 시간도 둔다.
// 새 말이 오면 앞의 말은 끊고 바로 풀린다. 복제 음성 파일을 찾는 사이(await)에 새 말이 왔으면 앞의 말은 아예 틀지 않는다 — 안 그러면 두 목소리가 겹친다.
function speak(text, voiceId = null) {
  const reading = Math.min(7000, Math.max(900, String(text || "").length * 75));
  const seq = ++speakSeq;
  return new Promise(async (resolve) => {
    let done = false; const finish = () => { if (!done) { done = true; if (seq === speakSeq) setTalking(null); resolve(); } };
    stopClone();
    try { speechSynthesis?.cancel(); } catch {}
    if (pref.sound && text && voiceId) {
      const clone = await cloneUrl(voiceId, text).catch(() => null);
      if (seq !== speakSeq) { finish(); return; }
      if (clone) {
        try {
          const audio = new Audio(clone.url); cloneAudio = audio; cloneEnd = finish; audio.playbackRate = clone.rate; audio.preservesPitch = true;
          audio.addEventListener("ended", finish); audio.addEventListener("error", finish);
          await audio.play();
          if (seq !== speakSeq) { audio.pause(); finish(); return; }
          setTalking({ text, audio });
          setTimeout(finish, reading * 3 + 3000); return;
        } catch { if (seq === speakSeq) stopClone(); else { finish(); return; } }
      }
    }
    if (seq !== speakSeq) { finish(); return; }
    if (typeof speechSynthesis === "undefined") { setTimeout(finish, reading); return; }
    try {
      if (!pref.sound || !text) { setTimeout(finish, text ? reading : 0); return; }
      const utterance = new SpeechSynthesisUtterance(text);
      const ko = (speechSynthesis.getVoices() || []).find((voice) => /^ko/i.test(voice.lang));
      utterance.lang = "ko-KR"; utterance.rate = 0.9;   // 천천히(원장 2026-10-25) if (ko) utterance.voice = ko;
      utterance.onend = finish; utterance.onerror = finish; const info = { text, start: 0, charIndex: 0 };
      utterance.onstart = () => { if (seq === speakSeq) { info.start = performance.now(); setTalking(info); } };
      utterance.onboundary = (event) => { info.charIndex = event.charIndex || info.charIndex; info.at = performance.now(); };
      speechSynthesis.speak(utterance);
      setTimeout(finish, reading * 2.5 + 2000);
    } catch { setTimeout(finish, reading); }
  });
}
function paintGuideButtons() {
  // 강사용 교안: 그림 단추(소리·↺·▶/⏸)가 판서의 멈추기·처음부터와 비슷해 보여 글로 쓴다(원장 2026-11-11 「정리」)
  if (classMode) {
    $("voiceBtn").textContent = pref.sound ? "음성 켜짐" : "음성 꺼짐";
    $("voiceBtn").setAttribute("aria-pressed", String(pref.sound));
    $("againBtn").textContent = "다시 듣기";
    $("pauseBtn").textContent = pref.paused ? "자동 넘김 꺼짐" : "자동 넘김 켜짐";
    $("pauseBtn").setAttribute("aria-label", pref.paused ? "다음 장으로 저절로 넘어가기 켜기" : "저절로 넘어가기 끄기");
    $("pauseBtn").title = $("pauseBtn").getAttribute("aria-label");
    $("pauseBtn").setAttribute("aria-pressed", String(!pref.paused));
    return;
  }
  setIcon($("voiceBtn"), pref.sound ? "soundOn" : "soundOff", "16px");
  $("voiceBtn").setAttribute("aria-pressed", String(pref.sound));
  setIcon($("pauseBtn"), pref.paused ? "play" : "pause", "16px");
  $("pauseBtn").setAttribute("aria-label", pref.paused ? "저절로 넘어가기 켜기" : "저절로 넘어가기 멈추기");
  $("pauseBtn").title = pref.paused ? "다음 장으로 저절로 넘어가기 켜기" : "저절로 넘어가기 멈추기";
  $("pauseBtn").setAttribute("aria-pressed", String(pref.paused));
}
$("voiceBtn").addEventListener("click", () => { pref.sound = !pref.sound; savePref(); paintGuideButtons(); if (pref.sound && lastLine) speak(lastLine[0], lastLine[2]); else speak(""); });
$("againBtn").addEventListener("click", () => { if (lastLine) { pref.sound = true; savePref(); paintGuideButtons(); speak(lastLine[0], lastLine[2]); } });
$("pauseBtn").addEventListener("click", () => { pref.paused = !pref.paused; savePref(); paintGuideButtons(); if (pref.paused) cancelAuto(); });

// ── 저절로 다음 장 ───────────────────────────────────────
let autoTimer = 0;
function auto(ms) {
  cancelAuto();
  if (pref.paused) return;
  const fill = $("nextBtn").querySelector(".sd-fill");
  fill.style.transition = "none"; fill.style.width = "0";
  void fill.offsetWidth;
  fill.style.transition = `width ${ms}ms linear`; fill.style.width = "100%";
  autoTimer = setTimeout(() => go(index + 1), ms);
}
function cancelAuto() {
  clearTimeout(autoTimer); autoTimer = 0;
  const fill = $("nextBtn").querySelector(".sd-fill");
  fill.style.transition = "none"; fill.style.width = "0";
}

// ── 골든벨 창 ─────────────────────────────────────────────
const frame = $("bellFrame");
let frameReady = false;
let pendingOpen = null;
let waiting = null; // 창에 next/prev를 보내고 답(end/start)을 기다리는 중
function frameSend(message) { frame.contentWindow?.postMessage({ type: "fc-study", ...message }, location.origin); }
function openInFrame(slide, atEnd = false) {
  const message = { cmd: "open", lesson: slide.lesson.id, view: slide.kind, game: slide.game || "", atEnd };
  if (!frame.src) {
    frame.src = link("golden-bell.html", { book: book.id, as: "student", embed: "1", lesson: slide.lesson.id, view: slide.kind, game: slide.game || "" });
    pendingOpen = atEnd ? message : null;
    return;
  }
  if (frameReady) frameSend(message); else pendingOpen = message;
}
window.addEventListener("message", (event) => {
  if (event.origin !== location.origin || event.data?.type !== "fc-embed") return;
  if (event.source === $("sheetFrame").contentWindow) return;
  // 단원 평가를 채점했다 → 독쌤이 결과와 약점 유형을 말해 준다
  if (event.source === document.getElementById("workFrame")?.contentWindow) {
    if (event.data.event === "oneup") {
      sheetAt = { at: event.data.index, steps: event.data.steps || event.data.total };
      setNextLabel();
      if (slides[index]?.kind === "homework" && $("chalkNow")) $("chalkNow").innerHTML = chalkTask(Math.min(event.data.index, todayTypes().length - 1), event.data.label);
      return;
    }
    if (event.data.event === "test-result" && event.data.marked === event.data.total) {
      const weak = event.data.weak || [];
      const line = testResultLine(event.data.total, weak.length ? Math.min(event.data.right, event.data.total - 1) : event.data.total);
      say(weak.length ? `${event.data.total}문제 중 ${event.data.right}문제 맞았어요. ${weak.slice(0, 2).join(", ")}${weak.length > 2 ? ` 말고도 ${weak.length - 2}가지` : ""} 유형이 약해요. 약점 유형 공부하기를 눌러 다시 풀어 봐요.` : line.text, weak.length ? "think" : "praise", line.id, line.text);
      renderSigns();
    }
    return;
  }
  if (event.source !== frame.contentWindow) return;
  const data = event.data;
  const slide = slides[index];
  if (data.event === "ready") {
    frameReady = true;
    if (pendingOpen) { frameSend(pendingOpen); pendingOpen = null; }
    return;
  }
  if (data.event === "state") {
    // 창이 그 안에서 장을 넘겼다(덱은 그대로) — 기다리던 답은 끝
    if (waiting) { waiting = null; clearTimeout(waitTimer); }
    if (slide?.lesson?.id === data.lesson && slide.kind === "concept") {
      $("slidePage").textContent = data.pages > 1 ? `${data.page + 1} / ${data.pages}장` : "";
    }
    return;
  }
  if (data.event === "end" || data.event === "start") {
    const want = waiting; waiting = null; clearTimeout(waitTimer);
    if (want === "next" && data.event === "end") go(index + 1);
    if (want === "prev" && data.event === "start") go(index - 1, { atEnd: true });
    return;
  }
  if (data.event === "done" && slide?.lesson?.id === data.lesson && slide.kind === data.view) {
    if (slide.kind === "game") gameFinished();
    const done = slide.kind === "bell" ? FIXED_LINES.bellDone : FIXED_LINES.gameDone;
    say(done.text, "praise", done.id);
    auto(slide.kind === "game" ? 6000 : 2600);   // 게임은 별·결과를 볼 시간을 준다
  }
});
let waitTimer = 0;
function askFrame(cmd) {
  waiting = cmd;
  frameSend({ cmd });
  clearTimeout(waitTimer);
  // 창이 아직 준비 안 됐으면(답이 없으면) 덱이 바로 넘긴다
  waitTimer = setTimeout(() => { if (waiting === cmd) { waiting = null; cmd === "next" ? go(index + 1) : go(index - 1, { atEnd: true }); } }, 2000);
}

// ── 판서 오른쪽 독쌤(모든 판서에 기본, 원장 2026-10-29 「전체 판서에 기본으로 켜줘」 · 예전 모양은 &look=plain) ─────
// 원장 2026-10-29 「필기 개념 이런 식으로 · 오른쪽에 독쌤을」「입이 더 움직이고 표정과 행동도 바뀌고 살아 있는 것처럼」.
// 수학 독쌤 그림 10장(assets/docssam-math/, 같은 틀로 잘라 몸이 흔들리지 않는다): 입 A1 다묾 · A2 반 · A3 벌림 · A4 오 · A5 눈 감기,
// 표정 B1 손가락(가리킴·놀람) · B2 갸웃(생각) · B3 미소(칭찬) · B4 격려 · B5 엄지 척. 움직이는 법은 사이언스 랩 독쌤(스킬 docssam-talking-guide)을 따른다:
//  · 입은 소리가 나는 동안에만, 지금 읽는 글자의 모음으로(ㅏㅓ류 벌림 · ㅗㅜ류 오 · 나머지 반), 1초에 12번, 세 번에 한 번은 다문다
//  · 몸은 CSS 움직임만: 가만히 숨쉬기 · 말할 때 끄덕이며 기울기 · 칭찬 깡충 · 놀람 움찔 · 격려 끄덕 · 생각 기울기 · 가리킬 때 앞으로
//  · 말 첫머리에 글에 맞는 몸짓을 잠깐(「봐요」 가리킴, 물음 갸웃, 「잘했어요」 깡충+엄지, 「해 봐요」 격려) 한 뒤 말하는 얼굴로
//  · 오래 가만히 있으면 가끔 끄덕이거나 갸웃한다. 움직임 줄이기 설정이면 몸은 가만히, 얼굴만 바뀐다.
const LOOK = params.get("look") === "plain" ? "" : "sketch";
const FACE = (name) => `./assets/docssam-math/${name}.webp`;
const FACES = { closed: "A1-mouth-closed", half: "A2-mouth-half", open: "A3-mouth-open", o: "A4-mouth-o", blink: "A5-eyes-closed", point: "B1-surprised", think: "B2-puzzled-thinking", smile: "B3-praise", cheer: "B4-encourage", thumbs: "B5-happy-thumbs-up" };
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function mouthFor(ch) {
  const c = (ch || " ").charCodeAt(0) - 0xac00; if (c < 0 || c > 11171) return null;
  const j = Math.floor(c / 28) % 21;
  return [0, 2, 4, 6, 9, 14].includes(j) ? "open" : [8, 12, 13, 17].includes(j) ? "o" : "half";
}
// 말 첫머리 몸짓: 글과 기분(mood)으로 고른다 → [얼굴, 움직임, 길이 ms]
function gestureFor(text, mood) {
  const t = String(text || "");
  if (mood === "praise" || /맞았|정답이에요|잘했|훌륭|해냈|멋져/.test(t)) return ["thumbs", "hop", 1100];
  if (mood === "think" || /\?|볼까요|일까요|생각해/.test(t)) return ["think", "lean", 900];
  if (/해 봐요|할 수 있|천천히|다시/.test(t)) return ["cheer", "nod", 800];
  if (/봐요|보세요|여기|이제|먼저|짜잔/.test(t)) return ["point", "present", 800];
  return null;
}
// 입 모양(반·크게·오)과 눈 감기를 A1(입 다문 그림)에 맞춘 조각으로 — 얼굴 칸에서 가장 잘 겹치는 자리를 찾고, 맞춘 뒤 달라진 곳만 흐린 타원으로 오린다
const PRESENTER_PATCHES = { half: "mouth", open: "mouth", o: "mouth", blink: "eyes" };
async function buildPatches(imgs, bob, patches) {
  try {
    await Promise.all([...imgs.values()].map((img) => img.decode()));
    const W = 475, H = 720;
    const pixels = (img) => { const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
    const lum = (d, x, y) => { const o = (y * W + x) * 4; return d[o] * 0.3 + d[o + 1] * 0.59 + d[o + 2] * 0.11; };
    const base = pixels(imgs.get(FACES.closed));
    for (const [key, part] of Object.entries(PRESENTER_PATCHES)) {
      const img = imgs.get(FACES[key]);
      const other = pixels(img);
      let best = [0, 0, Infinity];
      for (let dy = -10; dy <= 10; dy += 1) for (let dx = -10; dx <= 10; dx += 1) {
        let sum = 0;
        for (let y = 90; y < 220; y += 3) for (let x = 150; x < 300; x += 3) sum += Math.abs(lum(base, x, y) - lum(other, x + dx, y + dy));
        if (sum < best[2]) best = [dx, dy, sum];
      }
      const [dx, dy] = best;
      const [y0, y1] = part === "mouth" ? [150, 212] : [95, 172];
      let minX = Infinity, maxX = -1, minY = Infinity, maxY = -1;
      for (let y = y0; y < y1; y += 1) for (let x = 150; x < 300; x += 1) {
        if (Math.abs(lum(base, x, y) - lum(other, x + dx, y + dy)) > 40) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
      }
      if (maxX < 0) continue;
      const pad = 7;
      const canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H; canvas.className = "sd-pres-patch";
      const g = canvas.getContext("2d");
      g.filter = `blur(${pad / 2}px)`;
      g.fillStyle = "#000";
      g.beginPath();
      g.ellipse((minX + maxX) / 2, (minY + maxY) / 2, (maxX - minX) / 2 + pad, (maxY - minY) / 2 + pad, 0, 0, Math.PI * 2);
      g.fill();
      g.filter = "none";
      g.globalCompositeOperation = "source-in";
      g.drawImage(img, -dx, -dy, W, H);
      bob.append(canvas);
      patches.set(key, canvas);
    }
  } catch {}
}
let presenter = null;
function makePresenter() {
  const aside = document.createElement("aside");
  aside.className = "sd-presenter";
  aside.setAttribute("aria-hidden", "true");
  // 그림을 미리 다 불러 둔다(바꿔 낄 때 깜빡이지 않게)
  aside.innerHTML = `<span class="sd-pres-shadow"></span><div class="sd-pres-act"><div class="sd-pres-bob">${Object.values(FACES).map((name) => `<img src="${FACE(name)}" data-face="${name}" alt="" width="475" height="720" decoding="async" />`).join("")}</div></div>`;
  const act = aside.querySelector(".sd-pres-act");
  const bob = aside.querySelector(".sd-pres-bob");
  const imgs = new Map([...aside.querySelectorAll("img")].map((img) => [img.dataset.face, img]));
  // 입·눈 조각(원장 2026-11-17 「그래도 캐릭터가 깜빡인다」): 10장은 입만 다른 게 아니라 몸 전체가 조금씩 달라(입 벌린 그림은 20%가 다름)
  // 말할 때 0.08초마다 통째로 바꿔 끼우면 몸이 떨렸다. 입 모양·눈 감기는 A1 위에 맞춰 옮긴(±10px) 입·눈 둘레만 오려 얹는다(buildPatches).
  // 조각이 준비되기 전에는 예전처럼 통째로 바꾼다. 몸짓(가리킴·갸웃·칭찬)은 자세가 바뀌는 것이라 통째로 그대로.
  const patches = new Map();
  let shown = "", shownPatch = "";
  // 자세가 다른 그림(B1~B5: 가리킴·갸웃·칭찬·격려·엄지)으로 통째로 바꾸지 않는다(원장 2026-11-18 「왜 같은 장면에서 다른 장면이 나오지?」 —
  // 말 첫머리·가만히 있을 때마다 다른 자세 그림이 끼어들어 한 장면 안에서 사람이 바뀐 것처럼 보였다). 늘 A1 한 자세 + 입·눈 조각, 몸짓은 CSS 움직임만.
  const POSE_KEYS = new Set(["point", "think", "smile", "cheer", "thumbs"]);
  const show = (key) => {
    if (POSE_KEYS.has(key)) key = "closed";
    const patch = patches.has(key) ? key : "";
    const name = patch ? FACES.closed : (FACES[key] || key);
    if (name !== shown) { imgs.get(shown)?.classList.remove("on"); imgs.get(name)?.classList.add("on"); shown = name; }
    if (patch !== shownPatch) { patches.get(shownPatch)?.classList.remove("on"); patches.get(patch)?.classList.add("on"); shownPatch = patch; }
  };
  buildPatches(imgs, bob, patches);
  let mood = "talk", talk = null, gesture = null, gestureUntil = 0, lastText = "";
  let mouthTimer = 0, blinkTimer = 0, idleTimer = 0, calmTimer = 0, blinking = false, settled = "closed";
  const kick = (motion) => { if (!motion || reducedMotion) return; delete act.dataset.motion; void act.offsetWidth; act.dataset.motion = motion; };
  act.addEventListener("animationend", (event) => { if (/^sd-pres-(hop|shake|nod|present|lean-in)/.test(event.animationName)) delete act.dataset.motion; });
  // 지금 읽는 글자
  function charNow() {
    if (!talk) return "";
    const text = talk.text || "";
    if (talk.audio) {
      const a = talk.audio;
      if (!(a.duration > 0)) return "";
      return text[Math.min(text.length - 1, Math.floor((a.currentTime / a.duration) * text.length))];
    }
    // 기기 음성: 낱말 경계(charIndex)부터 1초에 약 7글자씩 나아간다고 보고 짐작
    const since = (performance.now() - (talk.at || talk.start || performance.now())) / 1000;
    return text[Math.min(text.length - 1, (talk.charIndex || 0) + Math.floor(since * 7))];
  }
  function render() {
    const now = performance.now();
    if (gesture && now < gestureUntil) { show(gesture); return; }
    gesture = null;
    if (talk) {
      const a = talk.audio;
      if (a && (a.paused || a.ended)) { show("closed"); return; }
      const t = a ? a.currentTime : (now - (talk.start || now)) / 1000;
      const m = Math.floor(t * 12) % 3 ? mouthFor(charNow()) : null;
      show(m || "closed");
      return;
    }
    show(blinking ? "blink" : settled);
  }
  function loop() { clearTimeout(mouthTimer); render(); if (talk || gesture) mouthTimer = setTimeout(loop, 80); }
  function blink() {
    clearTimeout(blinkTimer);
    blinkTimer = setTimeout(() => {
      if (!talk && !gesture && settled === "closed" && !reducedMotion) { blinking = true; render(); setTimeout(() => { blinking = false; render(); }, 140); }
      blink();
    }, 2600 + Math.random() * 2600);
  }
  // 오래 가만히 있으면 가끔 끄덕이거나 갸웃
  function idle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!talk && !gesture && settled === "closed") {
        const [face, motion, ms] = Math.random() < 0.5 ? ["cheer", "nod", 1200] : ["think", "lean", 1600];
        gesture = face; gestureUntil = performance.now() + ms; kick(motion); loop();
      }
      idle();
    }, 7000 + Math.random() * 5000);
  }
  const onTalk = (info) => {
    talk = info;
    aside.classList.toggle("talking", Boolean(info));
    if (info && info.text !== lastText) {
      lastText = info.text;
      const g = gestureFor(info.text, mood);
      if (g) { gesture = g[0]; gestureUntil = performance.now() + g[2]; kick(g[1]); }
    }
    if (!info) {
      // 말이 끝나면 기분에 맞는 얼굴로 쉬었다가 기본으로
      settled = mood === "praise" ? "smile" : mood === "think" ? "think" : "closed";
      clearTimeout(calmTimer);
      if (settled !== "closed") calmTimer = setTimeout(() => { settled = "closed"; render(); }, 2600);
    }
    loop();
  };
  talkWatchers.add(onTalk);
  // 처음엔 「자, 봐요」 하는 얼굴. 장 안내 말이 이미 나오고 있으면 바로 입을 움직인다
  if (talkingNow) onTalk(talkingNow); else { gesture = "cheer"; gestureUntil = performance.now() + 1200; kick("nod"); loop(); }
  blink(); idle();
  return {
    el: aside,
    mood(next) {
      mood = next || "talk";
      if (mood === "praise") { gesture = "thumbs"; gestureUntil = performance.now() + 1100; kick("hop"); }
      else if (mood === "think") { gesture = "think"; gestureUntil = performance.now() + 900; kick("lean"); }
      lastText = "";   // 새 말이면 첫머리 몸짓을 다시
      loop();
    },
    dispose() { [mouthTimer, blinkTimer, idleTimer, calmTimer].forEach(clearTimeout); talkWatchers.delete(onTalk); aside.remove(); }
  };
}

// ── 덱 안의 우리 게임 ──────────────────────────────────────
let nativeGame = null;
const loadedCss = new Set();
async function mountNative(slide, intro = Promise.resolve(), atEnd = false) {
  const game = slide.native;
  if (!loadedCss.has(game.css)) {
    loadedCss.add(game.css);
    const linkEl = document.createElement("link");
    linkEl.rel = "stylesheet"; linkEl.href = game.css;
    document.head.append(linkEl);
  }
  const mod = await import(game.module);
  if (slides[index] !== slide) return;   // 불러오는 사이에 장을 넘겼다
  const wrap = document.createElement("div");
  wrap.className = "sd-native";
  let host = wrap;
  // 판서 오른쪽에 독쌤 + 손그림 판서 틀(&look=plain이면 예전 모양)
  if (LOOK && game.board) {
    wrap.classList.add(`look-${LOOK}`);
    host = document.createElement("div");
    host.className = "sd-board-host";
    wrap.append(host);
    // 강사용 교안은 강사가 설명하므로 독쌤을 세우지 않고 판서를 넓게 쓴다
    // 그림 논증(2과정)은 오른쪽에 「따져 보기」 칸이 있어 독쌤을 세우지 않는다(presenter: false)
    if (!classMode && game.presenter !== false) {
      wrap.classList.add("has-presenter");
      presenter = makePresenter();
      wrap.append(presenter.el);
      document.body.classList.add("has-presenter");
    }
  }
  $("slideBody").replaceChildren(wrap);
  nativeGame = mod[game.mount](host, {
    // 말 끝을 기다릴 수 있게 Promise를 돌려준다(판서가 비트마다 기다린다). voiceId가 있으면 독쌤 복제 음성.
    // 장 안내 말(intro)이 끝난 뒤에 말한다 — 판서 첫 말이 안내 말을 끊거나 겹치지 않게
    // 게임은 id 없이 말한다 → 글로 id를 만들어 녹음을 찾는다(목록: tools/export-study-voice.mjs). 녹음이 없으면 기기 음성
    say: async (text, mood, voiceId) => { await intro; if (slides[index] !== slide) return; return say(text, mood, voiceId || (slide.kind === "game" && text ? voiceLine("game", text).id : null)); },
    board: game.board, lesson: slide.lesson, ...(game.tool ? { tool: game.tool } : {}), ...(game.src ? { src: game.src } : {}),
    // 판서는 덱 아래 「다음 / 뒤로」로 장면을 넘긴다(판서 안 ‹ › 는 뺌 — 원장 2026-11-11 「화살표와 다음의 용도 때문에 헷갈려」)
    ...(game.board ? { deckNav: true, atEnd, onStep: () => { if (slides[index] === slide) setNextLabel(); } } : {}),
    onDone: () => { if (slide.kind === "game") gameFinished(); if (game.doneSay !== null) { const done = game.doneSay ? voiceLine("game", game.doneSay) : FIXED_LINES.nativeDone; say(done.text, "praise", done.id); } auto(game.board ? 4000 : 2200); }
  });
  fitObserver.observe(wrap, { childList: true, subtree: true });
  requestAnimationFrame(fitNative);
}
function disposeNative() {
  fitObserver.disconnect(); try { nativeGame?.dispose(); } catch {} nativeGame = null;
  presenter?.dispose(); presenter = null; document.body.classList.remove("has-presenter");
}
// 작은 가로 화면(원장 2026-10-26 「한 화면에 가득 차야지」): 게임판이 칸보다 크면 아래로 내리지 않고 통째로 줄여 한 화면에 넣는다
const fitObserver = new MutationObserver(() => requestAnimationFrame(fitNative));
// 칸보다 작으면 키운다(원장 2026-11-10 「게임하기나 문제 풀기 그림 확대 잘 안 보여」 — 넓은 화면에서 게임판·판서가 가운데 작게 떠 있었다):
// 넘치지 않는 가장 큰 배율(0.4~1.7)을 반씩 나눠 찾는다. 창(iframe)으로 도는 게임(연습 공방)은 창 안에서 스스로 맞추므로 건드리지 않는다.
const NATIVE_MIN = 0.4, NATIVE_MAX = 1.7;   // 가로로 든 휴대폰은 0.55로도 넘쳤다
function fitNative() {
  const body = $("slideBody"), host = body.querySelector(":scope > .sd-native");
  if (!host || !["game", "concept"].includes(slides[index]?.kind)) return;   // 판서(개념)도 칸에 맞춘다
  if (host.querySelector(":scope > iframe")) { host.style.zoom = ""; host.style.minHeight = ""; return; }
  const cs = getComputedStyle(body), avail = body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  host.style.setProperty("transition", "none", "important");   // 배율을 바꾸자마자 재므로 전환이 걸리면 옛 크기를 읽는다
  host.style.minHeight = "0";   // 칸 높이만큼 늘어나 있으면(min-height 100%) 내용 높이를 잴 수 없다
  host.classList.add("is-fitting");   // 재는 동안 독쌤 몸짓이 칸 밖으로 나간 것은 넘침으로 치지 않는다(study.css)
  // scrollHeight·scrollWidth는 배율을 뺀 값 → 보이는 높이 = scrollHeight × 배율. 가로는 배율만큼 좁아진 칸에서 넘치는지 본다
  const fits = (z) => { host.style.zoom = String(z); return host.scrollHeight * z <= avail + 1 && host.scrollWidth <= host.clientWidth + 1; };
  let lo = NATIVE_MIN, hi = NATIVE_MAX;
  if (fits(1)) lo = 1; else hi = 1;
  for (let step = 0; step < 7; step += 1) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
  const zoom = Math.floor(lo * 100) / 100;
  host.style.zoom = zoom === 1 ? "" : String(zoom);
  host.classList.remove("is-fitting");
  host.style.minHeight = `${Math.floor(avail / zoom)}px`;   // 배율을 건 뒤에도 칸 높이를 채워 가운데 맞춤이 그대로 되게(% 는 칸 높이로 풀리지 않아 내용이 위에 붙었다 — 원장 2026-11-23 「다 위로 정렬」)
}
addEventListener("resize", () => requestAnimationFrame(fitNative));

// ── 화면 ──────────────────────────────────────────────────
function renderHead() {
  document.title = `${book.label} ${unitIndex + 1}단원 ${part}차시 · ${unit.label}`;
  $("eyebrow").textContent = `${book.label} ${unitIndex + 1}단원 · ${part}차시`;
  $("unitTitle").textContent = unit.label;
  $("studentName").textContent = classMode ? "강사용 교안" : student;
  $("backLink").setAttribute("aria-label", classMode ? "차시 고르기로" : "단원 고르기로");
  $("backLink").href = link("start.html", { book: book.id, unit: String(unitIndex) });
}
// ── 그림 세계: 섬 다섯 개(그림 1672×941 안의 자리, %) ──
// 그림의 다섯 터(아래 왼쪽 → 위 오른쪽). 그림을 바꾸면 이 자리를 다시 잰다.
const ISLANDS = [[15, 78], [35.5, 55], [52, 38.5], [73.5, 33.5], [87.6, 15.5]];
const STATIONS = [["daily", "데일리 테스트"], ["concept", "개념 배우기"], ["game", "게임하기"], ["bell", "워밍업"], ["check", "개념 확인"], ["board", "공부하기"], ["homework", "오늘의 과제"], ["test", "단원 평가"], ["booktest", "권별 테스트"], ["end", "도착"]];
// 데일리 테스트·단원 평가·권별 테스트는 그 차시에 있을 때만(2차시부터 맨 앞에 지난 차시 데일리, 마지막 차시 끝에 단원 평가)
const OPTIONAL = ["daily", "test", "booktest"];
const expectedOptional = (kind) => kind === "daily" ? part > 1 : kind === "test" ? part >= parts : false;
// 2과정은 워밍업 대신 개념 확인(개념 꾸러미 ⑥), 1과정은 개념 확인 없이 워밍업
// 2과정 권은 워밍업 원본이 있는 차시(G4 등 골든벨 자료가 있는 권)만 워밍업 칸을 보인다
const courseShown = (kind) => kind === "bell" ? !book?.course || (ready && slides.some((slide) => slide.kind === "bell")) : kind === "check" ? Boolean(book?.course) && (!ready || slides.some((slide) => slide.kind === "check")) : true;
const visibleStations = () => STATIONS.filter(([kind]) => courseShown(kind) && (!OPTIONAL.includes(kind) ? true : ready ? slides.some((slide) => slide.kind === kind) : expectedOptional(kind)));
const stationOf = (slide) => Math.max(0, visibleStations().findIndex(([kind]) => kind === slide.kind));
function renderSigns() {
  const slide = slides[index];
  const here = slide.kind === "cover" ? -1 : stationOf(slide);
  $("signs").innerHTML = visibleStations().map(([kind, label], k) => {
    const first = slides.findIndex((entry) => entry.kind === kind);
    const count = slides.filter((entry) => entry.kind === kind).length;
    const done = first >= 0 && first < index && here !== k;
    const state = here === k ? " is-on" : done ? " is-done" : "";
    const note = !ready || ["end", "homework", "daily", "test", "booktest"].includes(kind) ? "" : first < 0 ? "준비 중" : `${count}장`;
    return `<button type="button" class="sd-step${state}" data-jump="${first}" ${first < 0 ? "disabled" : ""} ${here === k ? 'aria-current="step"' : ""}><b>${done ? "✓" : k + 1}</b><span>${label}${note ? ` <small>${note}</small>` : ""}</span></button>`;
  }).join("");
}
// 액자 그림 옮기기: 지금 섬이 화면 가운데 쪽으로 오게 조금씩(칸이 가운데를 덮으므로 가장자리 풍경이 바뀐다).
function placeWorld() {
  const slide = slides[index];
  const k = slide.kind === "cover" ? 0 : stationOf(slide);
  const H = Math.max(innerHeight, innerWidth * 941 / 1672) * 1.18;
  const W = H * 1672 / 941;
  const [sx, sy] = ISLANDS[Math.round((k * (ISLANDS.length - 1)) / Math.max(1, visibleStations().length - 1))];
  const tx = Math.min(0, Math.max(innerWidth - W, innerWidth / 2 - (sx / 100) * W));
  const ty = Math.min(0, Math.max(innerHeight - H, innerHeight / 2 - (sy / 100) * H));
  const pan = $("pan");
  pan.style.width = `${W}px`; pan.style.height = `${H}px`;
  pan.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty)}px)`;
}
addEventListener("resize", () => placeWorld());

function slideTitle(slide) {
  if (slide.kind === "board") return `교재 ${slide.block.label}`;
  if (slide.kind === "homework") return `${unitIndex + 1}단원 ${part}차시 · ${todayTypes().length}문제`;
  if (slide.kind === "daily") return `${unitIndex + 1}단원 ${part - 1}차시 복습 · ${DAILY_COUNT}문제`;
  if (slide.kind === "test") return `${unitIndex + 1}단원 평가 · ${UNIT_TEST_COUNT}문제`;
  if (slide.kind === "booktest") return `${book.label} 권별 테스트`;
  if (slide.kind === "check") return `${slide.lesson.title} · ${slide.check.length}문제`;
  return slide.kind === "game" ? slide.title : slide.lesson.title;
}
function slideHead(slide) {
  if (slide.kind === "cover" || slide.kind === "end" || slide.kind === "booktest") return "";
  const label = slide.kind === "bell" ? bellLabel(slide) : PHASES[phaseNo(slide.kind) - 1][1];
  const title = slideTitle(slide);
  // 게임은 건너뛸 수 있다(원장 2026-10-29 「게임은 넘어갈 수 있고」) — 이어진 게임 장을 다 넘어 워밍업으로
  // 판서는 「다음 장면」으로 한 장면씩 넘기고, 통째로 넘기려면 「건너뛰기」(원장 2026-11-11 「건너뛰기로 이름 바꿔」)
  const skip = slide.kind === "concept" && slide.native?.board ? `<button type="button" class="sd-skip" data-act="skip-board">건너뛰기 ›</button>` : "";
  const print = WORK_KINDS.includes(slide.kind) ? `<a class="sd-skip sd-print" href="${esc(sheetUrl(slide, { print: true }))}" target="_blank" rel="noopener">인쇄해서 풀기</a>` : "";
  return `<p class="sd-kick"><span class="sd-kick-no">${stationOf(slide) + 1}</span>${label}${slide.of ? ` <em>${slide.of}</em>` : ""}<span id="slidePage" class="sd-page"></span>${skip}</p><h2>${esc(title)}</h2>${print}`;
}
// 표지 공부 순서: 데일리 테스트·단원 평가·권별 테스트는 그 차시에 있는 것만
const planPhases = (counts) => PHASES.filter(([kind]) => courseShown(kind) && (!OPTIONAL.includes(kind) || (ready ? counts[kind] : expectedOptional(kind))));
function coverMarkup() {
  const counts = {
    concept: slides.filter((s) => s.kind === "concept").length,
    game: slides.filter((s) => s.kind === "game").length,
    bell: slides.filter((s) => s.kind === "bell").reduce((sum, s) => sum + s.lesson.original.items.length, 0),
    check: slides.filter((s) => s.kind === "check").reduce((sum, s) => sum + s.check.length, 0),
    board: slides.filter((s) => s.kind === "board").reduce((sum, s) => sum + s.block.numbers.length, 0),
    homework: slides.some((s) => s.kind === "homework") ? todayTypes().length : 0,
    daily: slides.some((s) => s.kind === "daily") ? DAILY_COUNT : 0,
    test: slides.some((s) => s.kind === "test") ? UNIT_TEST_COUNT : 0,
    booktest: slides.some((s) => s.kind === "booktest") ? book.source.unitTestQuestions.length : 0
  };
  const note = { concept: `${counts.concept}개 개념`, game: `${counts.game}개 게임`, bell: `${counts.bell}문제`, check: `${counts.check}문제`, board: `교재 ${counts.board}문제`, homework: `${counts.homework}문제 · 집에서`, daily: `${counts.daily}문제 · ○✕`, test: `${counts.test}문제 · ○✕ 진단`, booktest: `${counts.booktest}문제` };
  return `<div class="sd-cover">
    <p class="sd-cover-kick">${esc(book.label)} ${unitIndex + 1}단원 · ${part}차시${classMode ? " 교안" : ""}${parts > 1 ? ` <small>(${parts}차시 중)</small>` : ""}</p>
    <h1>${esc(unit.label)}</h1>
    <p class="sd-cover-lead">${classMode ? "왼쪽 수업 차례대로 진행해요. 차례를 누르면 그 장으로 바로 가요." : "섬을 따라 한 곳씩 가 봐요."}</p>
    <ol class="sd-plan" style="--n:${planPhases(counts).length}">${planPhases(counts).map(([kind, label], k) => `<li class="${ready && !counts[kind] ? "is-empty" : ""}"><b>${k + 1}</b><span>${label}</span><small>${ready ? counts[kind] ? note[kind] : "준비 중" : "불러오는 중…"}</small></li>`).join("")}</ol>
  </div>`;   // 표지 가운데 「출발하기」 단추는 뺐다 — 아래 줄 단추 하나로(원장 2026-11-17 「출발하기 버튼 하나만 통일해줘」)
}
function boardMarkup(block) {
  return `<p class="sd-board-help">교재를 펴서 <b>${esc(block.label)}</b> 문제를 풀어요. 모르는 번호를 누르면 같은 유형의 유사문제가 나와요.</p>
    <div class="sd-numbers">${block.numbers.map(({ n, typeId, stage }) => {
      const ref = refOf(block, n);
      const key = `${block.section}${block.group}-${n}`;
      return `<button type="button" class="sd-number${seen.has(key) ? " is-seen" : ""}" data-key="${key}" data-type="${esc(typeId)}" data-stage="${stage}" data-ref="${esc(ref)}" aria-label="${esc(ref)} 유사문제">${n}</button>`;
    }).join("")}</div>
    <p class="sd-board-note">○ 표시는 한 번 눌러 본 번호예요. 다 풀었으면 다음으로 가요.</p>`;
}
// 도착 장: 오늘 한 공부를 수로(0부터 올라간다 — study-motion.js playEnd), 시험 결과는 점수 고리로
function tallyMarkup(result, lastPart) {
  const n = (kind) => slides.filter((s) => s.kind === kind).length;
  const items = [
    ["개념", n("concept"), "개"], ["게임", n("game"), "판"],
    ["워밍업", slides.filter((s) => s.kind === "bell").reduce((sum, s) => sum + s.lesson.original.items.length, 0), "문제"],
    ["개념 확인", slides.filter((s) => s.kind === "check").reduce((sum, s) => sum + s.check.length, 0), "문제"],
    ["교재", slides.filter((s) => s.kind === "board").reduce((sum, s) => sum + s.block.numbers.length, 0), "문제"]
  ].filter(([, v]) => v);
  return `<div class="sd-tally">${result ? `<figure class="sd-tally-ring">${ringMarkup(result.right, result.total)}<figcaption>${lastPart ? "단원 평가" : "데일리 테스트"}</figcaption></figure>` : ""}
    <dl>${items.map(([label, v, u]) => `<div><dt>${label}</dt><dd><b data-count="${v}">${v}</b>${u}</dd></div>`).join("")}</dl></div>`;
}
// 도착 장: 진도표가 있으면 다음 공부 날을 한 줄로(원장 2026-11-10 설계 — 차시가 끝나면 다음에 언제 하는지 알려 준다). 강사용 교안에는 없다
function nextDayMarkup() {
  if (classMode) return "";
  const plan = readRecord(student, "plan", "main");
  if (!plan?.start || !plan.from) return "";
  try {
    const status = planStatus(GM_PATH, plan, (bookId, unit) => readRecord(student, "week", `${bookId}-u${unit}`));
    return status.nextDate && status.state !== "done" ? `<p class="sd-end-next">다음 공부는 <b>${esc(dayLabel(status.nextDate))}</b>이에요.</p>` : "";
  } catch { return ""; }
}
function endMarkup() {
  const lastPart = part >= parts;
  const result = lastPart ? testResult(testId) : null;
  const nextLink = !lastPart
    ? `<a class="sd-btn primary" href="${esc(link("study.html", { book: book.id, unit: String(unitIndex), part: String(part + 1) }))}">다음 · ${unitIndex + 1}단원 ${part + 1}차시 시작하기 ›</a>`
    : !lastUnit
      ? `<a class="sd-btn primary" href="${esc(link("study.html", { book: book.id, unit: String(unitIndex + 1), part: "1" }))}">다음 · ${unitIndex + 2}단원 1차시 시작하기 ›</a>`
      : `<a class="sd-btn primary" href="${esc(link("unit-test-viewer.html", { book: book.id }))}">${esc(book.label)} 권별 테스트 ›</a>`;
  return `<div class="sd-cover sd-end">
    <span class="sd-medal" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M13 25 L21 33 L36 16" /></svg></span>
    <h1>${classMode ? `${unitIndex + 1}단원 ${part}차시 수업을 마쳤어요` : lastPart ? `${unitIndex + 1}단원 공부를 마쳤어요!` : `${unitIndex + 1}단원 ${part}차시를 마쳤어요!`}</h1>
    <p class="sd-cover-lead">${esc(unit.label)}</p>
    ${tallyMarkup(result, lastPart)}
    ${nextDayMarkup()}
    <div class="sd-end-actions">
      ${nextLink}
      ${classMode ? "" : `<a class="sd-btn" href="${esc(link("my-study.html", { book: book.id }))}">내 학습 상황</a>`}
      <a class="sd-btn" href="${esc(link("start.html", { book: book.id }))}">${classMode ? "차시 고르기" : "단원 고르기"}</a>
      <button type="button" class="sd-btn" data-act="restart">처음부터 다시 하기</button>
    </div>
  </div>`;
}
// 독쌤 말 { id, text } — id가 있으면 독쌤 복제 음성(없으면 기기 음성)
const lineFor = (slide) => slide.kind === "cover" && !ready ? FIXED_LINES.loading : slideLine(slide, { book, unitIndex, part, hasConcept: slides.some((entry) => entry.kind === "concept") });

const WORK_KINDS = ["board", "homework", "daily", "test", "check"];
function show({ atEnd = false } = {}) {
  cancelAuto(); closeSheet(false); closeGate();
  const slide = slides[index];
  $("stage").dataset.kind = slide.kind;
  $("slideHead").innerHTML = slideHead(slide);
  $("slideHead").hidden = !$("slideHead").innerHTML;
  disposeNative();
  const native = Boolean(slide.native);
  const framed = !native && ["concept", "game", "bell"].includes(slide.kind);
  $("frameWrap").hidden = !framed;
  $("slideBody").hidden = framed;
  $("slideBody").innerHTML = slide.kind === "cover" ? coverMarkup() : WORK_KINDS.includes(slide.kind) ? workMarkup(slide) : slide.kind === "booktest" ? bookTestMarkup() : slide.kind === "end" ? endMarkup() : native ? '<p class="sd-wait">준비하고 있어요…</p>' : "";
  $("slideBody").classList.toggle("is-work", WORK_KINDS.includes(slide.kind));
  const line = lineFor(slide);
  const intro = say(line.text, slide.kind === "end" ? "praise" : "talk", line.id);
  if (framed) openInFrame(slide, atEnd);
  // 움직임(study-motion.js): 장 넘김은 누른 방향에서, 표지·도착은 한 번 짜인 순서로
  const dir = Math.sign(index - shownIndex);
  if (shownIndex !== index) enterSlide(framed ? $("frameWrap") : $("slideBody"), dir);
  if (slide.kind === "cover" && ready && !coverPlayed) { coverPlayed = true; playCover($("slideBody").querySelector(".sd-cover")); }
  if (slide.kind === "end") playEnd($("slideBody").querySelector(".sd-end"));
  shownIndex = index;
  if (native) mountNative(slide, intro, atEnd).catch(() => { $("slideBody").innerHTML = '<p class="sd-wait">불러오지 못했어요. 새로고침해 주세요.</p>'; });
  $("prevBtn").disabled = index === 0;
  $("firstBtn").disabled = index === 0;
  $("nextBtn").disabled = !ready || index === slides.length - 1;
  // 게임 장도 아래 단추는 늘 보인다(원장 2026-11-18 「공부하기로 화면이 안 넘어가는 것 같아」 — 게임을 다 할 때까지 「다음」을 숨겨 두어
  // 머리줄의 작은 「게임 건너뛰기」를 못 찾으면 멈춘 것처럼 보였다). 게임을 마치기 전에는 「게임 건너뛰기 →」, 마치면 「다음 →」(setNextLabel)
  $("nextBtn").hidden = false;
  sheetAt = null;
  setNextLabel();
  $("count").textContent = `${index + 1} / ${slides.length}`;
  renderSigns();
  if (classMode) renderOutline(); else placeWorld();
  recordVisit();
  if (ready && !classMode && ["test", "booktest"].includes(slide.kind)) openGate(slide);
  const url = new URL(location.href);
  url.searchParams.set("s", String(index + 1));
  history.replaceState(null, "", url);
}
function go(target, options) {
  if (!ready) return;
  const next = Math.min(Math.max(target, 0), slides.length - 1);
  if (next === index) return;
  index = next;
  show(options);
  $("stage").scrollTop = 0;
}
// 공부하기·과제·테스트 장: 덱 아래 「다음」 하나로 학습지 문제를 넘기고, 마지막 문제 다음에 다음 장으로(원장 「다음 버튼이 2개라 불편해」)
let sheetAt = null;
const sheetHasNext = () => WORK_KINDS.includes(slides[index]?.kind) && sheetAt && sheetAt.at < sheetAt.steps - 1;
const sheetHasPrev = () => WORK_KINDS.includes(slides[index]?.kind) && sheetAt && sheetAt.at > 0;
const boardSteps = () => slides[index]?.kind === "concept" && nativeGame?.step ? nativeGame : null;   // 덱 안 판서(장면을 덱 단추로 넘긴다)
function setNextLabel() {
  const slide = slides[index];
  const board = boardSteps();
  $("prevBtn").textContent = board?.hasPrev() ? "‹ 앞 장면" : "‹ 뒤로";
  const grade = !classMode && sheetAt && ["daily", "test"].includes(slide?.kind) && sheetAt.at === sheetAt.steps - 2;
  $("nextBtn").querySelector(".sd-next-text").textContent = gameOpen() ? "게임 건너뛰기 →" : slide?.kind === "cover" ? (classMode ? "수업 시작 →" : "출발하기 →") : sheetHasNext() ? (grade ? "채점하러 가기 →" : "다음 문제 →") : board?.hasNext() ? "다음 장면 →" : "다음 →";
}
function sheetGo(go) { document.getElementById("workFrame")?.contentWindow?.postMessage({ type: "fc-study", cmd: "oneup", go }, location.origin); }
const gamesDone = new Set();
function gameFinished() { gamesDone.add(index); setNextLabel(); }
const gameOpen = () => slides[index]?.kind === "game" && !gamesDone.has(index) && !slides[index].native?.tool;   // 체험(2과정 직접 해 보기)은 끝이 없어 늘 「다음」
function next(event) {
  cancelAuto();
  if (gameOpen()) { if (event?.type === "click") skipGames(); return; }   // 키보드 → 는 게임 안에서 쓰므로 넘기지 않는다 — 단추를 눌렀을 때만 이어진 게임을 넘어 워밍업으로
  if (!$("sheet").hidden) { closeSheet(); return; }
  if (sheetHasNext()) { sheetGo("next"); return; }
  if (slides[index].kind === "concept" && !slides[index].native && frameReady) { askFrame("next"); return; }
  if (boardSteps()?.step(1)) return;   // 판서 장면이 남았으면 장면부터
  go(index + 1);
}
function prev() {
  cancelAuto();
  if (!$("sheet").hidden) { closeSheet(); return; }
  if (sheetHasPrev()) { sheetGo("prev"); return; }
  if (slides[index].kind === "concept" && !slides[index].native && frameReady) { askFrame("prev"); return; }
  if (boardSteps()?.step(-1)) return;
  const target = index - 1;
  go(target, { atEnd: slides[target]?.kind === "concept" });
}

// ── 유사문제 창(본책 번호를 눌렀을 때) ────────────────────
function openSheet(button) {
  const ref = button.dataset.ref;
  seen.add(button.dataset.key);
  button.classList.add("is-seen");
  try { localStorage.setItem(seenKey, JSON.stringify([...seen])); } catch {}
  $("sheetTitle").textContent = `${ref} · 유사문제`;
  $("sheetFrame").src = link("index.html", { mode: "curriculum", book: book.id, units: String(unitIndex), only: button.dataset.type, stage: button.dataset.stage, count: "1", build: "1", as: "student", embed: "1", lead: "1", ref: `${unitIndex + 1}단원 ${ref}` });
  $("sheet").hidden = false;
  $("sheetClose").focus({ preventScroll: true });
  const line = sheetLine(ref);
  say(line.text, "think", line.id);
}
function closeSheet(talk = true) {
  if ($("sheet").hidden) return;
  const weak = $("sheet").dataset.weak === "1";
  $("sheet").hidden = true;
  delete $("sheet").dataset.weak;
  $("sheetClose").textContent = "‹ 교재 문제 번호";
  $("sheetFrame").removeAttribute("src");
  if (talk) { const back = weak ? FIXED_LINES.gateBack : SHEET_BACK; say(back.text, "talk", back.id); }
}
$("sheetClose").addEventListener("click", () => closeSheet());

// ── 평가 전 팝업: 약점 유형 누적(원장 2026-10-29) ─────────────
// 단원 평가 장: 이 단원 데일리 테스트(앞 차시들) 결과와 약점 유형. 권별 테스트 장: 이 권의 데일리·단원 평가 약점 유형을 모두.
// 「약점 유형 먼저 공부하기」 → 유형마다 2문제(문제은행 학생 화면)를 덱 위 창에 띄운다. 닫으면 그 장에서 시작한다.
const gateShown = new Set();
function weakSummary(kind) {
  const rows = [];
  const units = kind === "booktest" ? book.units.map((_, k) => k) : [unitIndex];
  for (const k of units) {
    const count = sessionCount(book.units[k]);
    for (let d = 1; d < count; d += 1) { const r = readRecord(student, "test", `${book.id}-u${k}-d${d}`); if (r?.marked) rows.push({ label: `${k + 1}단원 ${d}차시 데일리`, ...r, unit: k }); }
    if (kind === "booktest") { const r = readRecord(student, "test", `${book.id}-u${k}`); if (r?.marked) rows.push({ label: `${k + 1}단원 평가`, ...r, unit: k }); }
  }
  const tally = new Map();
  for (const row of rows) for (const typeId of row.weak || []) { const had = tally.get(typeId) || { typeId, unit: row.unit, n: 0 }; had.n += 1; tally.set(typeId, had); }
  return { rows, weak: [...tally.values()].sort((a, b) => b.n - a.n) };
}
function openGate(slide) {
  const { rows, weak } = weakSummary(slide.kind);
  if (!rows.length || gateShown.has(index)) return;
  gateShown.add(index);
  const line = slide.kind === "booktest" ? FIXED_LINES.gateBook : FIXED_LINES.gateTest;
  const what = slide.kind === "booktest" ? "권별 테스트" : "단원 평가";
  const gate = document.createElement("div");
  gate.className = "sd-gate"; gate.setAttribute("role", "dialog"); gate.setAttribute("aria-label", `${what} 전에`);
  gate.innerHTML = `<div class="sd-gate-card">
    <p class="sd-gate-kick">${what}를 보기 전에</p>
    <h3>${weak.length ? `약점 유형 ${weak.length}가지` : "지난 테스트 결과"}</h3>
    <ul class="sd-gate-results">${rows.map((row) => `<li><span>${esc(row.label)}</span><b>${row.right} / ${row.total}</b></li>`).join("")}</ul>
    ${weak.length ? `<ol class="sd-gate-weak">${weak.slice(0, 8).map((row) => `<li>${esc(typeById(row.typeId)?.label || row.typeId)}${row.n > 1 ? ` <small>✕ ${row.n}번</small>` : ""}</li>`).join("")}</ol>` : `<p class="sd-gate-clear">약점 유형이 없어요. 바로 봐도 좋아요.</p>`}
    <div class="sd-gate-actions">${weak.length ? `<button type="button" class="sd-btn primary" data-gate="study">약점 유형 먼저 공부하기 · ${Math.min(weak.length, 8) * 2}문제</button>` : ""}<button type="button" class="sd-btn" data-gate="go">${weak.length ? "바로" : ""} ${what} 보기 ›</button></div>
  </div>`;
  $("stage").append(gate);
  say(line.text, "think", line.id);
  gate.addEventListener("click", (event) => {
    const act = event.target.closest("[data-gate]")?.dataset.gate;
    if (!act) return;
    gate.remove();
    if (act === "study") openWeakSheet(weak.slice(0, 8));
  });
}
function closeGate() { document.querySelectorAll(".sd-gate").forEach((gate) => gate.remove()); }
function openWeakSheet(weak) {
  const picks = weak.flatMap((row) => [0, 1].map(() => [row.typeId, "practice", "약점 유형", row.unit ?? ""].join("~"))).join("|");
  $("sheetTitle").textContent = `약점 유형 다시 공부하기 · ${weak.length}유형`;
  $("sheetClose").textContent = "‹ 다 했어요";
  $("sheetFrame").src = link("index.html", { mode: "curriculum", book: book.id, picks, build: "1", as: "student", embed: "1", title: "약점 유형 다시 공부하기" });
  $("sheet").hidden = false;
  $("sheet").dataset.weak = "1";
  $("sheetClose").focus({ preventScroll: true });
}

// ── 강사용 교안: 수업 차례(왼쪽) · 머리줄 도구 ─────────────────
// 그 차시의 모든 장을 차례대로 적는다(학생 덱 윗줄은 여덟 곳만 보여 준다). 누르면 그 장으로. 표지·마침도 한 줄씩.
const OUTLINE_LABEL = { cover: "표지", daily: "데일리 테스트", concept: "개념 판서", game: "게임", check: "개념 확인", board: "교재", homework: "오늘의 과제", test: "단원 평가", booktest: "권별 테스트", end: "마침" };
function renderOutline() {
  const rows = slides.map((slide, k) => {
    const label = slide.kind === "bell" ? bellLabel(slide) : OUTLINE_LABEL[slide.kind] || "";
    const title = slide.kind === "cover" ? `${unitIndex + 1}단원 ${part}차시` : slide.kind === "end" ? "수업 마침" : slideTitle(slide).replace(/^(본책|교재) /, "");
    return `<li><button type="button" data-jump="${k}" class="${k === index ? "is-on" : k < index ? "is-done" : ""}" ${k === index ? 'aria-current="step"' : ""} ${ready ? "" : "disabled"}><b>${k + 1}</b><span><em>${esc(label)}</em>${esc(title)}</span></button></li>`;
  });
  $("outlineList").innerHTML = rows.join("");
  $("outlineList").querySelector(".is-on")?.scrollIntoView({ block: "nearest" });
}
function setupClass() {
  document.body.classList.add("is-class");
  $("classTools").hidden = false;
  $("outline").hidden = false;
  // 좁은 화면에서는 차례를 접어 둔다(수업 화면이 먼저)
  const closed = pref.outline === undefined ? innerWidth < 1000 : !pref.outline;
  const paint = (isClosed) => { document.body.classList.toggle("outline-closed", isClosed); $("outlineBtn").setAttribute("aria-pressed", String(!isClosed)); };
  paint(closed);
  $("outlineBtn").addEventListener("click", () => { const next = !document.body.classList.contains("outline-closed"); paint(next); pref.outline = !next; savePref(); requestAnimationFrame(fitNative); });
  $("outlineList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-jump]");
    if (button && !button.disabled) { cancelAuto(); closeSheet(false); go(Number(button.dataset.jump)); if (innerWidth < 1000) paint(true); }
  });
  $("fullBtn").hidden = !document.documentElement.requestFullscreen;
  $("fullBtn").addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => {}); });
  document.addEventListener("fullscreenchange", () => { const on = Boolean(document.fullscreenElement); $("fullBtn").setAttribute("aria-pressed", String(on)); $("fullBtn").textContent = on ? "전체 화면 끝내기" : "전체 화면"; });
  $("classPrint").href = link("start.html", { book: book.id, unit: String(unitIndex) });   // 워밍업 자료를 불러오면 인쇄 주소로 바꾼다
}

// ── 조작 ──────────────────────────────────────────────────
$("nextBtn").addEventListener("click", next);
bindPress();
addEventListener("load", bindPress);   // Motion(전역)은 따로 불러오므로 다 불러온 뒤에 한 번 더
$("prevBtn").addEventListener("click", prev);
$("firstBtn").addEventListener("click", () => { cancelAuto(); closeSheet(false); go(0); });
// 게임 건너뛰기: 이어진 게임 장을 모두 넘는다
function skipGames() {
  cancelAuto();
  let target = index;
  while (slides[target]?.kind === "game") target += 1;
  go(target);
}
$("slideHead").addEventListener("click", (event) => {
  if (event.target.closest("[data-act='skip-games']")) skipGames();
  if (event.target.closest("[data-act='skip-board']")) { cancelAuto(); go(index + 1); }
});
$("signs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-jump]");
  if (button && !button.disabled) { cancelAuto(); go(Number(button.dataset.jump)); }
});
$("slideBody").addEventListener("click", (event) => {
  const number = event.target.closest(".sd-number");
  if (number) { openSheet(number); return; }
  // 게임 장의 단추는 게임이 맡는다(게임이 누른 단추를 다시 그려 문서에서 떼어 낸 뒤라 closest로는 못 가린다)
  if (slides[index]?.native || !event.target.isConnected || event.target.closest(".sd-native")) return;
  const act = event.target.closest("[data-act]")?.dataset.act;
  if (act === "next") next();
  if (act === "restart") go(0);
});
window.addEventListener("keydown", (event) => {
  if (event.target.closest?.("input,textarea,select")) return;
  if (["ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); next(); }
  else if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); prev(); }
  else if (event.key === "Escape" && !$("sheet").hidden) closeSheet();
});
// 손으로 무언가를 하면 저절로 넘기기를 멈춘다(읽는 중에 넘어가지 않게)
$("stage").addEventListener("pointerdown", () => { if (autoTimer) cancelAuto(); });

// &at=game 처럼 장 종류로 열기(첫 화면 「사고력 게임」 카드) — 덱 길이가 바뀌어도 그 종류의 첫 장으로 간다. 없으면 &s=장 번호
// ── 차시를 시작하기 전에 「교재를 인쇄할까요?」(원장 2026-11-17 「스스로 학습 시 수업 시작 전 교재 인쇄 팝업 뜨도록」) ──
// 스스로 공부(학생 덱)에서 차시를 첫 장부터 열 때마다 묻는다 — 이어서 하기(중간 장)·강사용 교안은 묻지 않는다.
// 답은 이 기기에 차시마다 기억해 같은 차시를 다시 열 때는 묻지 않는다. 「인쇄」를 골랐으면 권 표시(gm-print-ask:<학생>:<권>)도 남겨
// 시작 화면 차시 카드의 교재 인쇄 단추를 초록으로 강조한다(start.js).
const PRINT_ASK_KEY = `gm-print-ask:${student}:${book.id}:u${unitIndex}p${part}`;
function printAnswer(value) {
  try {
    if (value) {
      localStorage.setItem(PRINT_ASK_KEY, value);
      if (value === "print") localStorage.setItem(`gm-print-ask:${student}:${book.id}`, "print");
    }
    return localStorage.getItem(PRINT_ASK_KEY) || "";
  } catch { return value || ""; }
}
function askPrint() {
  if (classMode || index !== 0 || printAnswer()) return;
  const href = sessionPrintHref(book, unitIndex, part, bellData, link);
  if (!href) return;
  const dialog = $("printAsk");
  $("printAskText").textContent = `${book.label} ${unitIndex + 1}단원 ${part}차시를 시작해요. 종이 교재를 인쇄해서 같이 공부할까요? 「인쇄하고 시작」을 누르면 이 차시 교재가 새 창에 열리고, 이 창에서는 공부가 시작돼요.`;
  $("printAskYes").onclick = () => { printAnswer("print"); window.open(href, "_blank", "noopener"); dialog.close(); };
  $("printAskNo").onclick = () => { printAnswer("screen"); dialog.close(); };
  // Esc로 닫으면 답을 적지 않는다(다음에 다시 묻는다)
  try { dialog.showModal(); } catch { dialog.setAttribute("open", ""); }
}

function startIndex() {
  const at = slides.findIndex((slide) => slide.kind === params.get("at"));
  if (at >= 0) return at;
  return Math.min(Math.max((Number(params.get("s")) || 1) - 1, 0), slides.length - 1);
}
// 열리지 않은 권·단원이면 덱 대신 안내(둘러보기 1권 1단원 · 체험 시작 권 · 정식 한 달에 1권, fields-access.js)
// 강사용 교안은 이 기기에 적힌 로그인 정보를 믿지 않고 서버에 다시 물어 본다(원장 2026-11-11 「보안 설정도 하자」) —
// 서버가 확인해 준 세션이 없으면(만료·위조·연결 끊김) 잠근다. 확인되면 권한 목록(gf_p)도 서버 것으로 바뀐다.
const verified = classMode ? await checkSession() : null;
// 학생도 로그인했으면 GM 상태(권별·기간, 원장 2026-11-14)를 서버에서 다시 받아 잠금을 정한다 — 연결이 안 되면 이 탭에 적힌 것으로
if (!classMode && loggedIn()) await checkSession();
const gate = classMode ? (verified && canTeach() ? { ok: true } : { ok: false, why: "teach" }) : canStudy(book.id, unitIndex);
if (classMode) setupClass();
if (!gate.ok) lockPage(gate.why, { bookId: book.id, student, here: `study.html${location.search}` });
else {
renderHead();
paintGuideButtons();
show();
loadGoldenBell().then((data) => {
  bellData = data;
  if (classMode) $("classPrint").href = sessionPrintHref(book, unitIndex, part, bellData, link);
  slides = buildSlides();
  ready = true;
  index = startIndex();
  show();
  askPrint();
}).catch(() => {
  // 골든벨을 못 불러와도 본책 번호판은 쓸 수 있다
  bellData = null;
  slides = buildSlides();
  ready = true;
  index = startIndex();
  show();
  say(FIXED_LINES.bellLoadFail.text, "think", FIXED_LINES.bellLoadFail.id);
  askPrint();
});
}
