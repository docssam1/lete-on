import { CASES, caseNow, setCase } from "./cases.js?v=6";
import { LEVELS, problems, solve, rng } from "./gems.js?v=6";
import { GAMES, gameById, gameProblems } from "./games.js?v=6";
const NAMES = ["A", "B", "C", "D", "E", "F"];
import { jo } from "./josa.js?v=6";
import { stamp, ITEMS } from "./art.js?v=6";
import { VOICED } from "./voice/list.js?v=6";

const app = document.getElementById("app"), dialog = document.getElementById("dialog");
const ITEM_IDS = Object.keys(ITEMS), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = app) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const later = (ms) => new Promise((ok) => setTimeout(ok, calm ? 0 : ms));

/* 기록: 이 기기에만 남는다 */
const KEY = "number-escape:v2";
const store = { mode: "book", stamps: [0, 0, 0], stamps2: [0, 0, 0], games: {}, told: {}, items: { lens: 1, glass: 1, mix: 1 }, best: {}, name: "", lv: 0, mute: false, seen: false };
try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { /* 저장소가 막힌 기기 */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* 그대로 진행 */ } };
const isTest = new URLSearchParams(location.search).get("test") === "1";
/* 지금 사건(cases.js): 주소의 case 가 있으면 그것, 없으면 지난번에 고른 것 */
setCase(store.mode = new URLSearchParams(location.search).get("case") || store.mode); store.mode = caseNow().id;
const seals3 = () => store[caseNow().seals];

/* 소리: 만들어 쓰는 짧은 소리(파일 없음) */
let ac, bus; if (navigator.audioSession) try { navigator.audioSession.type = "playback"; } catch { /* 옛 기기 */ }
/* 아이폰·아이패드는 무음 스위치나 화면 전환 뒤에 소리 상자를 멈춘다 → 위에서 재생용으로 알리고, 누를 때마다 다시 깨운다 */
const wake = () => { try { if (!ac) { ac = new AudioContext(); const c = ac.createDynamicsCompressor(), e = ac.createDelay(1), f = ac.createGain(), w = ac.createGain(); bus = ac.createGain(); bus.gain.value = 1.5; c.threshold.value = -14; e.delayTime.value = 0.13; f.gain.value = 0.28; w.gain.value = 0.22; bus.connect(c); bus.connect(e); e.connect(f).connect(e); e.connect(w).connect(c); c.connect(ac.destination); } if (ac.state !== "running") ac.resume()?.catch?.(() => {}); } catch { /* 소리 없이 */ } return ac; };
const tone = (f, t = 0, d = .12, type = "triangle", g = .12, to = f) => { if (store.mute || !wake()) return; try { const o = ac.createOscillator(), a = ac.createGain(), s = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(to, s + d); a.gain.setValueAtTime(.0001, s); a.gain.exponentialRampToValueAtTime(g, s + .006); a.gain.exponentialRampToValueAtTime(.0006, s + d); o.connect(a).connect(bus); o.start(s); o.stop(s + d + .02); } catch { /* 소리 없이 */ } };
/* 유리 종소리: 바탕음 위에 빨리 사라지는 높은 울림을 얹는다 */
const bell = (f, t = 0, d = .5, g = .2) => { tone(f, t, d, "sine", g); tone(f * 2, t, d * .6, "sine", g * .35); tone(f * 2.76, t, d * .35, "sine", g * .22); tone(f * 5.4, t, d * .14, "sine", g * .12); };
/* 잇달아 맞히면 정답 소리가 한 음씩 올라간다 */
let streak = 0; const UP = [1, 1.122, 1.26, 1.335, 1.498];
const snd = {
  ok: () => { const k = UP[Math.min(streak++, 4)]; tone(300, 0, .07, "sine", .3, 900); [784, 988, 1175, 1568].forEach((f, i) => bell(f * k, .04 + i * .085, i === 3 ? .75 : .32, i === 3 ? .26 : .2)); [0, 1, 2, 3, 4].forEach((i) => tone(2600 + Math.random() * 1800, .36 + i * .06, .12, "sine", .045)); },
  no: () => { streak = 0; tone(330, 0, .16, "triangle", .22, 262); tone(247, .17, .26, "triangle", .22, 185); },
  tap: () => tone(620, 0, .06, "sine", .16, 480), gem: () => bell(1500 + Math.random() * 500, 0, .16, .11),
  alarm: () => [0, .32, .64].forEach((t) => tone(620, t, .24, "square", .05, 430)), rattle: () => [0, .09, .2, .29].forEach((t) => tone(180 + Math.random() * 90, t, .06, "square", .08, 120)),
  bolt: () => { tone(150, 0, .09, "square", .12, 90); bell(660, .09, .3, .2); }, drop: () => { tone(420, 0, .1, "square", .1, 180); tone(300, .12, .08, "square", .08, 140); }, door: () => { tone(70, 0, 1.3, "sawtooth", .09, 120); tone(520, 0, 1.2, "sine", .03, 300); },
  thunder: () => { tone(90, 0, .5, "sawtooth", .16, 40); tone(60, .16, 1.3, "sawtooth", .16, 32); tone(2400, 0, .07, "square", .05, 500); }, horn: () => { [0, .75].forEach((t) => { tone(185, t, .6, "sawtooth", .06); tone(139, t, .6, "triangle", .2); }); }, creak: () => [0, .3, .62].forEach((t) => tone(240, t, .24, "sawtooth", .05, 150)),
  stamp: () => { tone(150, 0, .2, "sine", .7, 46); tone(900, 0, .04, "square", .08, 200); }, win: () => { [523, 659, 784, 1047].forEach((f, i) => bell(f, i * .12, .34, .2)); [1047, 1319, 1568].forEach((f) => bell(f, .5, 1.1, .16)); }
};

/* 주인공 목소리: 정해진 말은 녹음(voice/<이름>.mp3), 수가 바뀌는 말은 글로만. 녹음이 없으면 조용히 넘어간다 */
const TALK = {"i1": "상자를 눌러 보석을 하나씩 담아 봐요. 모두 똑같이 담아야 해요.", "i2": "아직 똑같지 않아요. 많은 상자에서 하나 꺼내, 적은 상자에 담아 봐요.", "s1": "여기는 아무도 들어가 보지 못한 비밀 연구소예요.", "s2": "저 문 너머에 세상에서 가장 큰 보석이 잠들어 있대요!", "s3": "열쇠를 가져왔으니 열어 볼까요? 어, 꿈쩍도 하지 않아요!", "s4": "빨간 불이 번쩍! 문에 쪽지 한 장이 나타났어요.", "s5": "쪽지에는 이렇게 쓰여 있어요. 최소의 횟수로 옮겨서, 세 상자의 보석 수를 똑같이 만들어라!", "s6": "상자에는 보석이 4개, 8개, 6개. 모두 다르네요.", "s7": "보석은 옮길 수만 있어요. 그래서 모두 더한 수는 변하지 않아요.", "s8": "좋아요! 최소의 횟수로 보석을 옮겨서 저 문을 열어 봐요.", "c1": "연산 게임, 미션, 학습지 가운데 골라 봐요.", "a1": "세 상자의 보석을 모두 더해 봐요. 모두 몇 개일까요?", "a2": "보석 18개를 상자 세 개에 똑같이 나눠 봐요.", "a2b": "6 + 6 + 6 = 18, 한 상자에 6개씩이에요.", "a3": "6개보다 많은 상자는 남고, 적은 상자는 모자라요.", "a4": "B에서 남는 보석 2개를 A로 한 번에 옮겨 보세요.", "a5": "모두 6개가 되었어요! 옮기기만 했으니 전체는 그대로 18개예요.", "b1": "이번에는 3개, 8개, 4개예요. 또 모두 더해 봐요.", "b2": "보석 15개를 상자 세 개에 똑같이 나눠 봐요.", "b2b": "5 + 5 + 5 = 15, 한 상자에 5개씩이에요.", "b3": "5개보다 많은 상자와 적은 상자를 찾아봐요.", "b4": "B에서 남는 보석을 A와 C에 나누어 옮겨요.", "b5": "한 번 옮기면 상자 두 개만 바뀌어요. 아직 안 맞는 상자가 있어요.", "b6": "세 상자가 모두 안 맞으니 한 번으로는 모자라요. 최소 두 번이에요.", "o1": "상자에 든 보석을 모두 더해요.", "o2": "전체를 상자 수만큼 똑같이 나눠요.", "o3": "남는 상자와 모자란 상자를 찾아요.", "o4": "남는 상자에서 모자란 상자로, 최소의 횟수로 옮겨요.", "o7": "딱 맞았어요! 자물쇠가 풀려요!", "e1": "문이 열렸어요! 화면을 눌러 도장을 찍어요.", "e2": "팡! 도장을 찍었어요. 부모님께 자랑해 볼까요?", "n1": "괜찮아요. 천천히 다시 해 봐요.", "p0": "한 번에 한 상자에서 다른 한 상자로 옮길 때, 최소 몇 번이면 모두 같아질까요?", "m1": "모두 같아졌어요! 그럼 최소 몇 번이면 될까요?", "m2": "한 번 옮기면 보석 수가 바뀌는 상자는 몇 개일까요?", "m3": "맞아요. 한 번 옮길 때마다 상자 두 개만 바뀌어요.", "m4": "이제 최소 횟수로 다시 옮겨서 문을 열어 봐요.", "a6": "안 맞는 상자가 두 개뿐이라, 한 번이면 둘 다 맞아요.", "g0": "어떤 연산 게임을 할까요?", "t1": "보석 12개를 상자 세 개에 똑같이 나눠요.", "t2": "상자마다 한 개씩 담으면, 한 바퀴에 보석 3개를 써요.", "t3": "3개씩 네 바퀴를 돌아 모두 담았어요. 한 상자에 몇 개일까요?", "t4": "맞아요. 4 + 4 + 4 = 12, 한 상자에 4개씩이에요.", "u1": "A에는 5개, B에는 9개가 있어요. 두 상자의 차이는 몇 개일까요?", "u2": "차이 4개를 모두 주면 어떻게 될까요? 이번에는 A가 더 많아졌어요!", "u3": "하나를 주면 한쪽은 줄고 한쪽은 늘어서, 차이가 2개씩 줄어요.", "u4": "그래서 차이의 절반만 주면 돼요. 4의 절반은 몇일까요?", "u5": "두 상자가 모두 7개, 똑같아졌어요!", "w1": "보석 14개를 A가 B보다 4개 더 많게 나눠요.", "w2": "먼저 더 많아야 할 4개를 A에 담아요.", "w3": "남은 10개를 둘로 똑같이 나누면 몇 개씩일까요?", "w4": "B는 5개예요. A는 5개에 4개를 더해 몇 개일까요?", "w5": "맞아요. A는 9개, B는 5개. 딱 4개 더 많아요.", "h1": "좋아요! 이제 스스로 풀어 봐요.", "h2": "참 잘했어요! 다섯 문제를 모두 풀었어요.", "l-s1": "폭풍우 치는 밤, 등대의 불이 갑자기 꺼졌어요!", "l-s2": "집으로 돌아오던 배가 길을 잃었어요. 얼른 불을 켜야 해요!", "l-s3": "등대 꼭대기에 올라왔어요. 어, 등불이 기우뚱 멈춰 있어요!", "l-s4": "등불에 매단 상자 세 개의 무게가 서로 달라서 돌지 못하는 거예요.", "l-s5": "벽에 쪽지가 있어요. 최소의 횟수로 옮겨서, 세 상자의 보석 수를 똑같이 만들어라!", "l-s6": "상자에는 보석이 9개, 7개, 5개. 모두 다르네요.", "l-s8": "좋아요! 최소의 횟수로 보석을 옮겨서 등대를 다시 켜 봐요.", "l-a2": "보석 21개를 상자 세 개에 똑같이 나눠 봐요.", "l-a2b": "7 + 7 + 7 = 21, 한 상자에 7개씩이에요.", "l-a3": "7개보다 많은 상자는 남고, 적은 상자는 모자라요.", "l-a4": "A에서 남는 보석 2개를 C로 한 번에 옮겨 보세요.", "l-a5": "모두 7개가 되었어요! 옮기기만 했으니 전체는 그대로 21개예요.", "l-b1": "이번에는 4개, 3개, 11개예요. 또 모두 더해 봐요.", "l-b3": "6개보다 많은 상자와 적은 상자를 찾아봐요.", "l-b4": "C에서 남는 보석을 A와 B에 나누어 옮겨요.", "l-m4": "이제 최소 횟수로 다시 옮겨서 등대를 켜 봐요.", "l-o7": "딱 맞았어요! 등불이 돌기 시작해요!", "l-e1": "등대에 불이 들어왔어요! 화면을 눌러 도장을 찍어요."};
/* 소리 상자는 하나만 쓴다: 아이폰·아이패드는 손가락으로 누른 순간에 한 번 열어 둔 상자만 나중에 저절로 말할 수 있다 */
const voiceBox = new Audio(); let speech = null;
addEventListener("pointerdown", () => { if (speech) return; voiceBox.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; voiceBox.play().catch(() => {}); }, { once: true, capture: true });
addEventListener("pointerdown", wake, true); addEventListener("keydown", wake, true);
const talk = {
  stop() { if (speech) { speech.onended = speech.onerror = null; speech.pause(); speech = null; } lab?.talk?.(false); },
  /** 끝나면 이행되는 약속. 소리를 껐거나 못 내면 글을 읽을 만큼 기다린다 */
  play(id) { id = caseNow().talk[id] || id; this.stop(); const read = later(700 + TALK[id].length * 95); if (store.mute || !VOICED.has(id)) return read; return new Promise((ok) => { const s = speech = voiceBox; s.src = `./voice/${id}.mp3?v=6`; s.onended = () => { lab?.talk?.(false); ok(); }; s.onerror = () => { lab?.talk?.(false); read.then(ok); }; s.play().then(() => lab?.talk?.(true)).catch(() => read.then(ok)); }); }
};
function speaker() { return `<button type="button" class="sound" data-sound aria-pressed="${!store.mute}">${store.mute ? "소리 켜기" : "소리 끄기"}</button>`; }
document.addEventListener("click", (e) => { const b = e.target.closest("[data-sound]"); if (!b) return; store.mute = !store.mute; save(); if (store.mute) talk.stop(); b.textContent = store.mute ? "소리 켜기" : "소리 끄기"; b.setAttribute("aria-pressed", String(!store.mute)); });

/* 연구소: 한 번 지어 두고 화면마다 옮겨 붙인다. 입체가 안 되는 기기에서는 그림과 숫자 단추만으로 끝까지 풀 수 있다 */
let lab = null, onTap = () => {}, view = 0;
const flat = { attach() {}, theme() {}, setBoxes() {}, select() {}, move: async () => {}, give: async () => {}, take: async () => {}, view: async () => {}, openDoor: async (cue) => { for (const c of ["turn", "drop", "open", "end"]) { cue(c); await later(350); } }, lockUp() {}, showOpen() {}, mood() {}, play() {} };
const wait = () => `<p class="wait">${caseNow().wait}</p>`;
const chHtml = (kind, mood = "") => `<div class="ch"><img src="./assets/ch-${kind}${mood ? "-" + mood : ""}.webp" alt=""></div>`;
async function getLab() { const mode = caseNow().id; if (lab?.mode === mode) return lab; if (lab) { lab.destroy?.(); lab = null; } try { await document.fonts.load('400 40px "Black Han Sans Escape"', "가").catch(() => {}); await document.fonts.load('700 40px "Pretendard Escape"', "ABCD").catch(() => {}); const [m, t] = await Promise.all([import("./lab3d.js?v=6"), mode === "story" ? import("./tower3d.js?v=6") : null]); if (mode !== caseNow().id || lab) return getLab(); lab = m.createLab({ onBox: (i) => onTap(i), onFrame: placeTags, tower: t?.buildTower }); } catch (e) { console.warn("입체 화면 없이 진행", e); lab = flat; document.documentElement.classList.add("no-3d"); } lab.mode = mode; return lab; }
function placeTags(pts) { const tags = app.querySelectorAll(".tag"); if (tags.length !== pts.length) return; const H = tags[0]?.closest(".lab")?.clientHeight || 1e4, up = (innerWidth < 860 || innerHeight < 500) && /split|more/.test(location.hash) ? 0.72 : 0.16; /* 휴대폰: 쟁반의 보석을 가리지 않게 상자 앞판으로 올린다 */ pts.forEach(([x, y], i) => { const t = tags[i], h = t.offsetHeight; t.style.transform = `translate(${x}px, ${Math.min(y - h * up, H - h - 4)}px) translate(-50%, 0)`; }); }
function show(html) { view++; talk.stop(); onKey = null; onTap = () => {}; clearInterval(clock); app.innerHTML = html; scrollTo(0, 0); return view; }

/* 숫자판 */
let onKey = null, clock = 0;
addEventListener("keydown", (e) => { if (!onKey || dialog.open) return; if (/^\d$/.test(e.key)) onKey(e.key); else if (e.key === "Backspace") onKey("del"); else if (e.key === "Enter" && !e.target.closest?.("button, a")) { e.preventDefault(); onKey("ok"); } });
const padHtml = '<div class="pad" role="group" aria-label="숫자판">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-k="${n}">${n}</button>`).join("") + '<button type="button" class="k-del" data-k="del">지우기</button><button type="button" data-k="0">0</button><button type="button" class="k-ok" data-k="ok">확인</button></div>';
/* 답이 1~5뿐인 물음은 숫자를 누르면 바로 답이 된다(자판 두 줄이 화면 아래로 잘렸다) */
const fewHtml = '<div class="pad is-few" role="group" aria-label="숫자 고르기">' + [1, 2, 3, 4, 5].map((n) => `<button type="button" data-k="${n}" data-go>${n}</button>`).join("") + "</div>";
function pad(root, slot, done) {
  let v = ""; const draw = () => { slot.textContent = v; };
  onKey = (k) => { if (slot.dataset.lock) return; slot.classList.remove("is-no"); if (k === "ok") { if (v) done(Number(v)); return; } snd.tap(); v = k === "del" ? v.slice(0, -1) : (v + k).slice(0, 5); draw(); };
  $(".pad", root).addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; onKey?.(b.dataset.k); if ("go" in b.dataset) onKey?.("ok"); });
  return { clear() { v = ""; draw(); }, wrong() { void slot.offsetWidth; slot.classList.add("is-no"); v = ""; setTimeout(() => { if (!v && !slot.dataset.lock) draw(); }, 350); } };
}

/* 처음 화면: 연구소 한 장면 */
async function home() {
    const at = show(`<div class="home"><div class="lab is-full">${wait()}</div><div class="cover"><p class="cover-kicker">안쌤과 함께하는 신나는</p><h1>연산 방탈출</h1><p class="cover-lead">${esc(caseNow().title)}</p></div><div class="cover-go"><ul class="seals" aria-label="모은 도장">${LEVELS.map((l, i) => `<li class="${seals3()[i] ? "is-on" : ""}">${stamp()}<span>${l}</span></li>`).join("")}</ul><button type="button" class="btn is-main" data-go>사건 고르기</button></div></div>`);
  $("[data-go]").onclick = () => { location.hash = "#/cases"; };
  const L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.theme(store.lv); L.mood(""); L.view("home", true); L.play("wave"); $(".lab").classList.add("is-ready");
}

/* 미션 틀 */
function frame(step, side = "", { title = caseNow().title, nav = [["#/learn", "튜토리얼"], ["#/open", caseNow().nav]], back = ["#/chapter", "챕터로"], quest = "" } = {}) {
  return show(`<div class="bar"><a class="link" href="${back[0]}">${back[1]}</a><h1>${esc(title)}</h1>${speaker()}<nav class="steps">${nav.map(([h, n], i) => `<a href="${h}" ${i === step ? 'aria-current="step"' : ""}>${n}</a>`).join("")}</nav></div><div class="stage"><div class="lab">${wait()}<div class="tags"></div></div><section class="side"><p class="say" id="say" aria-live="polite"></p>${quest}<div id="panel"></div>${side}</section></div>`);
}
const QUEST = '<p class="quest" id="quest" data-main="1">한 번에 한 상자에서 다른 한 상자로 옮길 때, <b>최소 몇 번</b>이면 모두 같아질까요?</p>';

/* 물음 하나: 맞을 때까지 숫자판. 두 번째 틀리면 onMiss가 도와준다 */
/* 맞았을 때: 답 칸에서 보석 조각이 튀고 「딩동댕」 */
function burst(el) { const r = el.getBoundingClientRect(), b = document.createElement("div"); b.className = "burst"; b.style.left = `${r.left + r.width / 2}px`; b.style.top = `${r.top + r.height / 2}px`; b.setAttribute("aria-hidden", "true"); b.innerHTML = `<b>딩동댕!</b>${calm ? "" : Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283 + Math.random() * .3, d = 60 + Math.random() * 60; return `<i style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.random() * 300}deg;--c:var(${["--yellow", "--b-gem", "--b-spark"][i % 3]})"></i>`; }).join("")}`; document.body.append(b); setTimeout(() => b.remove(), 1100); }
function askNum(p, html, right, no, { hero, onMiss, few } = {}) { return new Promise((ok) => { p.innerHTML = `${html}<p class="note" role="status"></p>${few ? fewHtml : padHtml}`; if (innerWidth < 600) { const over = $(".pad", p).getBoundingClientRect().bottom + 14 - innerHeight; scrollBy({ top: over, behavior: calm ? "auto" : "smooth" }); } const slot = $(".slot", p), note = $(".note", p); let miss = 0; const keys = pad(p, slot, async (v) => { if (v !== right) { miss++; snd.no(); hero("oops", "shake"); note.className = "note is-no"; note.textContent = typeof no === "function" ? no(v, miss) : no; if (onMiss) { slot.dataset.lock = "1"; await onMiss(v, miss); delete slot.dataset.lock; } keys.wrong(); return; } snd.ok(); burst(slot); hero("happy", "jump"); slot.dataset.lock = "1"; slot.classList.add("is-ok"); onKey = null; const at = view; await later(900); if (at === view) ok(miss); }); }); }
const tapNext = (p, label, html = "") => new Promise((ok) => { p.innerHTML = `${html}<button type="button" class="btn is-main" data-n>${label}</button>`; const go = () => { onKey = null; ok(); }; $("[data-n]", p).onclick = go; onKey = (k) => k === "ok" && go(); });
const labels = (list, sub = []) => { const t = $(".tags"); t.innerHTML = list.map((v, i) => `<span class="tag">${`<b>${NAMES[i]}</b> ${v}개`}${sub[i] ? `<small>${sub[i]}</small>` : ""}</span>`).join(""); lab?.tags?.(); };
const speakIn = () => (t) => { const id = TALK[t] ? t : ""; $("#say").textContent = id ? TALK[caseNow().talk[id] || id] : t; const qs = $("#quest"); if (qs?.dataset.main) qs.hidden = t === "p0"; if (id) return talk.play(id); talk.stop(); return Promise.resolve(); };

/* 보석 옮기기 판: 상자 꼬리표 · 고르기 · 개수 · 되돌리기. 안내 판(차례대로 풀기)과 함께 쓴다 */
function table(L, boxes, { say, done, ready = true }) {
  let now = [...boxes], log = [], from = -1, to = -1, n = 1, busy = false, active = ready, mark = null; const T = boxes.reduce((a, b) => a + b) / boxes.length;
  const tags = $(".tags"); tags.innerHTML = boxes.map((_, i) => `<button type="button" class="tag" data-b="${i}"></button>`).join("");
  const paint = () => tags.querySelectorAll(".tag").forEach((t, i) => { const d = now[i] - T; t.innerHTML = `<b>${NAMES[i]}</b> ${now[i]}개${mark ? `<small>${d ? (d > 0 ? `${d}개 남아요` : `${-d}개 모자라요`) : "딱 맞아요"}</small>` : ""}`; t.className = `tag${i === from ? " is-from" : i === to ? " is-to" : ""}${mark && !d ? " is-ok" : ""}`; t.disabled = !active || busy; });
  const panel = () => {
    const p = $("#panel"); if (!active) return; const last = log.length;
    const top = from < 0 ? "보석을 꺼낼 상자를 눌러요." : to < 0 ? `${NAMES[from]}에서 꺼내요. 넣을 상자를 눌러요.` : "";
    p.innerHTML = `${p.dataset.keep || ""}<div class="mover">${to < 0 ? `<p class="mover-tip">${top}</p>` : `<p class="mover-tip"><b>${NAMES[from]}</b>에서 <b>${NAMES[to]}</b>로</p><div class="count"><button type="button" class="btn" data-d="-1" aria-label="하나 덜">−</button><output>${n}개</output><button type="button" class="btn" data-d="1" aria-label="하나 더">+</button></div>${now[from] > 6 ? `<input type="range" min="1" max="${now[from]}" value="${n}" aria-label="옮길 개수">` : ""}<button type="button" class="btn is-main" data-move>옮기기</button>`}${logTable(boxes, log)}<div class="mover-foot"><span>${last}번 옮겼어요</span><button type="button" class="link" data-undo ${last ? "" : "disabled"}>되돌리기</button><button type="button" class="link" data-reset ${last ? "" : "disabled"}>처음부터</button></div></div>`;
    const setN = (v) => { n = Math.max(1, Math.min(now[from], v)); $("output", p).textContent = `${n}개`; const r = $("input", p); if (r) r.value = n; };
    p.querySelectorAll("[data-d]").forEach((b) => { b.onclick = () => { snd.tap(); setN(n + Number(b.dataset.d)); }; }); if ($("input", p)) $("input", p).oninput = (e) => setN(Number(e.target.value));
    if ($("[data-move]", p)) $("[data-move]", p).onclick = go; $("[data-undo]", p).onclick = undo; $("[data-reset]", p).onclick = reset;
  };
  const pick = (i) => { if (!active || busy) return; snd.tap(); if (from < 0 || to >= 0) { if (!now[i]) return; from = i; to = -1; } else if (i === from) from = -1; else { to = i; n = 1; } L.select(from, to); paint(); panel(); };
  async function go() { if (busy) return; busy = true; const f = from, t = to, k = n, at = view; now[f] -= k; now[t] += k; log.push([f, t, k]); from = to = -1; L.select(-1, -1); paint(); panel(); for (let i = 0; i < Math.min(k, 9); i++) setTimeout(snd.gem, i * 60 + 260); await L.move(f, t, k); if (at !== view) return; busy = false; paint(); panel(); done({ now, log, equal: now.every((v) => v === T) }); }
  function undo() { if (busy || !log.length) return; const [f, t, k] = log.pop(); now[f] += k; now[t] -= k; redraw(); }
  function reset() { if (busy) return; now = [...boxes]; log = []; redraw(); }
  function redraw() { from = to = -1; L.setBoxes(now); paint(); panel(); }
  onTap = pick; tags.onclick = (e) => { const b = e.target.closest("[data-b]"); if (b) pick(Number(b.dataset.b)); };
  L.setBoxes(boxes); paint(); panel();
  return { reset, start() { active = true; paint(); panel(); }, stop() { active = false; paint(); }, marks(v) { mark = v; paint(); }, now: () => now, log: () => log, pick, setN(v) { n = v; }, go };
}

/** 옮긴 순서 표(교재 해설과 같은 꼴): 처음 → 1번째 → 2번째 … */
function logTable(boxes, log) { let now = [...boxes]; const T = boxes.reduce((x, y) => x + y) / boxes.length, row = (h, ch = []) => `<tr><th scope="row">${h}</th>${now.map((v, i) => `<td class="${v === T ? "is-ok" : ""}${ch.includes(i) ? " is-ch" : ""}">${v}</td>`).join("")}</tr>`; return `<table class="log"><thead><tr><th scope="col">옮긴 순서</th>${boxes.map((_, i) => `<th scope="col">${NAMES[i]}</th>`).join("")}</tr></thead><tbody>${row("처음")}${log.map(([f, t, k], i) => { now[f] -= k; now[t] += k; return row(`${i + 1}번째 ${NAMES[f]}에서 ${NAMES[t]}로 ${k}개`, [f, t]); }).join("")}</tbody></table>`; }
/** 왜 그보다 적게는 안 되는지 */
function whyMin(boxes) { const s = solve(boxes), bad = boxes.filter((v) => v !== s.target).length; if (s.min === 1) return "a6"; if (boxes.length === 3) return "b6"; return s.min === 2 ? `안 맞는 상자가 ${bad}개예요. 한 번에 두 개까지만 맞출 수 있으니 최소 2번이에요.` : "한 번에 둘 다 맞는 짝이 없어요. 한 번에 하나씩 맞추고 마지막에 둘이 함께 맞으니 최소 3번이에요."; }
const RAIL = ["모두 더하기", "똑같이 가르기", "남는 상자 찾기", "옮기기", "최소 몇 번"];
const railHtml = (k, memo) => `<ol class="rail">${RAIL.map((t, i) => `<li class="${i < k ? "is-done" : i === k ? "is-now" : ""}"><b>${i + 1}</b><span>${t}</span>${i < k && memo[i] ? `<em>${memo[i]}</em>` : ""}</li>`).join("")}</ol>`;
/** 다섯째 단계: 최소 몇 번인지 답하고, 한 번에 상자 두 개만 바뀐다는 까닭까지 확인한다 */
async function askMin(boxes, log, { say, hero, memo = [], ask2 = true, redo, next, label }) {
  const s = solve(boxes), p = $("#panel"), at = view, head = `${railHtml(4, memo)}<div class="paper">${logTable(boxes, log)}</div>`; p.dataset.keep = ""; say("m1");
  await askNum(p, `${head}<p class="asked">최소 <span class="slot"></span>번</p>`, s.min, (v) => (v > s.min ? "더 적게도 돼요. 남는 상자에서 모자란 만큼 딱 맞게 옮겨 봐요." : `한 번 옮기면 상자 두 개만 바뀌어요. 처음에 ${s.target}개가 아닌 상자는 ${boxes.filter((x) => x !== s.target).length}개였어요.`), { hero, few: true }); if (at !== view) return;
  if (ask2) { say("m2"); await askNum(p, `${head}<p class="asked">한 번에 상자 <span class="slot"></span>개</p>`, 2, "꺼낸 상자 하나, 넣은 상자 하나를 세어 봐요.", { hero, few: true }); if (at !== view) return; }
  say(whyMin(boxes)); const over = log.length > s.min; await tapNext(p, over ? "최소 횟수로 다시 옮기기" : label, head); if (at !== view) return; if (over) redo(); else next();
}

/* 차례대로 풀기: 모두 더하기 → 똑같이 가르기 → 남는 상자 찾기 → 옮기기 (원장 2026-12-23 「단계별로 모두 더하고 가르기 해서 풀도록 가이드 해야지」) */
const bond = (total, parts) => { const n = parts.length, w = 300, x = (i) => 40 + i * (w - 80) / (n - 1); return `<svg class="bond" viewBox="0 0 ${w} 132" role="img" aria-label="${jo(total, "을/를")} ${n}개로 가르기"><g stroke="currentColor" stroke-width="4" stroke-linecap="round">${parts.map((_, i) => `<path d="M150 44L${x(i)} 84"/>`).join("")}</g><rect x="108" y="4" width="84" height="46" rx="14" class="b-top"/><text x="150" y="37">${total}</text>${parts.map((v, i) => `<rect x="${x(i) - 32}" y="80" width="64" height="46" rx="14" class="${v === "" ? "b-blank" : "b-part"}"/><text x="${x(i)}" y="112">${v === "" ? "?" : v}</text>`).join("")}</svg>`; };
async function guide(boxes, { say, hero, tbl, talk: T = ["o1", "o2", "o3", "o4"] }) {
  const s = solve(boxes), N = boxes.length, memo = [], p = $("#panel"), at = view; p.dataset.keep = ""; tbl.stop(); hero(""); say(T[0]);
  await askNum(p, `${railHtml(0, memo)}<p class="asked">${boxes.join(" + ")} = <span class="slot"></span></p>`, s.total, "차례대로 두 수씩 더해 봐요.", { hero }); if (at !== view) return memo; memo[0] = `${s.total}개`; hero(""); say(T[1]);
  await askNum(p, `${railHtml(1, memo)}${bond(s.total, boxes.map(() => ""))}<p class="asked">한 상자에 <span class="slot"></span>개씩</p>`, s.target, `같은 수를 ${N}번 더해서 ${jo(s.total, "이/가")} 되어야 해요.`, { hero }); if (at !== view) return memo; memo[1] = `${s.target}개씩`; say(T[4] || `${boxes.map(() => s.target).join(" + ")} = ${s.total}, 한 상자에 ${s.target}개씩이에요.`);
  await tapNext(p, "다음", `${railHtml(1, memo)}${bond(s.total, boxes.map(() => s.target))}`); if (at !== view) return memo; hero(""); say(T[2]);
  for (let i = 0; i < N; i++) { const d = boxes[i] - s.target; if (!d) continue; await askNum(p, `${railHtml(2, memo)}<p class="asked">${NAMES[i]}는 ${s.target}개보다 <span class="slot"></span>개 ${d > 0 ? "남아요" : "모자라요"}</p>`, Math.abs(d), `${Math.max(boxes[i], s.target)} − ${Math.min(boxes[i], s.target)}을 계산해 봐요.`, { hero }); if (at !== view) return memo; memo[2] = `${memo[2] ? memo[2] + "<br>" : ""}${NAMES[i]} ${d > 0 ? "+" : "−"}${Math.abs(d)}`; }
  hero(""); tbl.marks(true); say(T[3]); p.dataset.keep = railHtml(3, memo); tbl.start(); return memo;
}

/* 이야기: 잠긴 문을 만나 쪽지를 읽고 상자 앞에 선다(원장 2026-12-23 「개념의 처음은 애니메이션을 만들자. 스토리를 만들어서」 「음성 넣어서」) */
async function story() {
  const C = caseNow(), at = show(`<div class="home is-story"><div class="lab is-full">${wait()}</div><p class="sum" hidden></p><div class="caption"><p id="cap" aria-live="polite"></p><div class="caption-foot">${speaker()}<button type="button" class="link" data-again>다시 보기</button><button type="button" class="btn is-main" data-skip>건너뛰기</button></div></div></div>`);
  const go = () => { store[C.seen] = true; save(); location.hash = "#/chapter"; }; $("[data-skip]").onclick = go; $("[data-again]").onclick = story;
  const L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.theme(0); L.mood(""); L.setBoxes(C.boxes); L.scene?.("start"); $(".lab").classList.add("is-ready");
  const cap = $("#cap"), sum = $(".sum"), chip = (t) => { if (at === view) { sum.textContent = t; sum.hidden = !t; } }, line = async (id, act) => { if (at !== view) return; cap.textContent = TALK[id]; await Promise.all([talk.play(id), act?.()]); await later(260); };
  for (const [id, name, cue] of C.story) { if (name === "boxes") chip(C.sum); await line(id, () => { if (name === "alarm") snd.alarm(); return L.scene?.(name, name === "hop" ? (n) => { snd.gem(); chip(n); } : cue && name !== "alarm" ? snd[cue] : undefined); }); if (name === "hop") chip(""); }
  if (at === view) go();
}

/* 사건 고르기: 책 모드 · 스토리 모드 */
async function cases() {
  const at = show(`<div class="home"><div class="lab is-full">${wait()}</div><div class="bar"><a class="link" href="#/">처음으로</a><h1>1번 미션</h1>${speaker()}</div><div class="choose"><h2>어떤 사건을 풀까요?</h2><div class="choices is-cases">${Object.values(CASES).map((c) => `<a class="choice" href="#/chapter" data-case="${c.id}"><img src="./assets/pick-case-${c.id}.webp?v=6" alt=""><strong>${c.mode}</strong><b>${esc(c.title)}</b><span>${c.note}</span>${seals(store[c.seals])}</a>`).join("")}</div></div></div>`);
  app.querySelectorAll("[data-case]").forEach((b) => { b.onclick = (e) => { e.preventDefault(); setCase(store.mode = b.dataset.case); save(); snd.tap(); location.hash = store[caseNow().seen] ? "#/chapter" : "#/story"; }; });
  const L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.theme(store.lv); L.mood(""); L.view("home", true); $(".lab").classList.add("is-ready");
}

/* 챕터: 연산 게임 · 미션 · 학습지(원장 2026-12-23 「이렇게 나누어 져야 하지 않을까?」) */
const card = (href, pic, name, note, mark = "") => `<a class="choice" href="${href}"><img src="./assets/${pic}.webp" alt=""><strong>${name}</strong><span>${note}</span>${mark}</a>`;
const seals = (list) => `<em class="mini" aria-label="도장 ${list.filter(Boolean).length}개">${[0, 1, 2].map((i) => `<i class="${list[i] ? "is-on" : ""}">${stamp()}</i>`).join("")}</em>`;
async function board(title, cards, back, line, foot = "") {
  const at = show(`<div class="home"><div class="lab is-full">${wait()}</div><div class="bar"><a class="link" href="${back[0]}">${back[1]}</a><h1>${esc(caseNow().title)}</h1>${speaker()}</div><div class="choose"><h2>${title}</h2><div class="choices">${cards.join("")}</div>${foot}</div></div>`);
  const L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.theme(store.lv); L.mood(""); L.view("home", true); $(".lab").classList.add("is-ready"); talk.play(line);
}
const chapter = () => board("무엇부터 할까요?", [card("#/games", "pick-split", "연산 게임", "세 가지 가르기 연습"), card(store.told[caseNow().told] ? "#/open" : "#/learn", caseNow().pick, "미션", "최소 횟수로 보석 옮기기", seals(seals3())), card(`./sheet.html?case=${caseNow().id}`, "pick-sheet", "학습지", "종이에 풀어 보기")], ["#/cases", "사건 고르기"], "c1", '<div class="cover-links"><a class="link" href="#/story">이야기 다시 보기</a><a class="link" href="#/vault">보물 창고</a></div>');
const games = () => board("어떤 연산 게임을 할까요?", GAMES.map((g) => card(`#/${store.told[g.id] ? "play" : "teach"}/${g.id}`, `pick-${g.id}`, g.name, g.note, seals(store.games[g.id] || []))), ["#/chapter", "챕터로"], "g0");

/* 미션 튜토리얼: 한 번이면 되는 상자 → 두 번이 필요한 상자 */
async function learn() {
  const C = caseNow(); store[C.seen] = store.told[C.told] = true; save(); const at = frame(0, "", { quest: QUEST }); const L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.theme(0); L.view("work", true); $(".lab").classList.add("is-ready");
  const say = speakIn(), hero = (m, x) => { L.mood(m); if (x) L.play(x); }, p = $("#panel");
  const round = (boxes, T, more, after, label) => new Promise((fin) => {
    let memo = [], redo = false; const s = solve(boxes), tbl = table(L, boxes, { ready: false, say, done: async ({ now, equal, log }) => {
      if (!equal) return say(more || `아직 달라요. 그래도 ${now.join(" + ")} = ${s.total}, 전체 개수는 그대로예요.`); hero("happy", "jump"); snd.ok(); tbl.stop(); if (after) { await Promise.race([say(after), later(7000)]); if (at !== view) return; }
      if (redo && log.length === s.min) return fin(); if (redo) { say("아직 많아요. 남는 만큼 딱 맞게 옮겨 봐요."); return tbl.reset(); }
      askMin(boxes, log, { say, hero, memo, label, next: fin, redo: () => { redo = true; p.dataset.keep = railHtml(3, memo); say("m4"); tbl.reset(); tbl.start(); } }); } });
    (async () => { memo = await guide(boxes, { say, hero, tbl, talk: T }); })(); if (isTest) window.__ne = { q: () => ({ boxes, ...s }), lab: L };
  });
  table(L, C.learn[0], { ready: false, say, done() {} }); say("p0"); await tapNext(p, "풀어 보기"); if (at !== view) return;
  await round(C.learn[0], ["a1", "a2", "a3", "a4", "a2b"], "", "a5", "다른 상자도 해 보기"); if (at !== view) return;
  await round(C.learn[1], ["b1", "b2", "b3", "b4", "b2b"], "b5", "", C.start); if (at === view) location.hash = "#/open";
}

/* 문 열기: 난이도는 언제든 바꾼다. 쉬움·보통은 차례대로 이끌고, 어려움은 스스로 풀다가 부를 수 있다 */
const levelHtml = '<div class="level"><button type="button" class="btn" data-lv="-1">더 쉽게</button><p id="lv"></p><button type="button" class="btn" data-lv="1">더 어렵게</button></div>';
async function open() {
  store.told[caseNow().told] = true; const at = frame(1, levelHtml, { quest: QUEST }); const L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.view("work", true); $(".lab").classList.add("is-ready");
  let lv = store.lv, list = [], tbl, turn = 0; const say = speakIn(), hero = (m, x) => { L.mood(m); if (x) L.play(x); }, p = $("#panel");
  const start = () => {
    const q = list[0], mine = ++turn; let memo = [], redo = false; p.dataset.keep = ""; onKey = null; hero(""); const live = () => at === view && mine === turn;
    const win = async (n) => { tbl.stop(); $(".level").hidden = true; p.innerHTML = ""; snd.ok(); hero("happy", "jump"); await Promise.race([say("o7"), later(5000)]); if (live()) finish(lv, n); };
    tbl = table(L, q.boxes, { ready: false, say, done: ({ equal, log }) => {
      if (!live() || !equal) return; hero("happy", "jump"); tbl.stop(); if (redo) { if (log.length === q.min) return win(log.length); hero("oops", "shake"); say(`또 ${log.length}번 옮겼어요. 남는 만큼 딱 맞게, 최소 ${q.min}번으로 옮겨 봐요.`); return setTimeout(() => { if (live()) { tbl.reset(); tbl.start(); } }, calm ? 0 : 1600); }
      snd.ok(); askMin(q.boxes, log, { say, hero, memo, ask2: lv === 0, label: caseNow().act, next: () => live() && win(log.length), redo: () => { redo = true; p.dataset.keep = railHtml(3, memo); say("m4"); tbl.reset(); tbl.start(); } }); } });
    const led = async () => { tbl.reset(); const m2 = await guide(q.boxes, { say, hero, tbl, talk: ["p0", "o2", "o3", "o4"] }); if (live()) memo = m2; };
    p.onclick = (e) => { if (e.target.closest("[data-guide]")) led(); }; if (lv === 2) { p.dataset.keep = '<button type="button" class="link help" data-guide>차례대로 풀기</button>'; say("p0"); tbl.start(); } else led();
  };
  levels(lv, (n) => { lv = n; store.lv = n; save(); L.theme(lv); list = problems(lv, 1, (Math.random() * 1e9) | 0); start(); });
  if (isTest) window.__ne = { q: () => list[0], lab: L };
}
function levels(lv, set) { const go = (n) => { lv = n; $("#lv").innerHTML = `<img src="./assets/gem-${lv}.webp" alt="">${LEVELS[lv]}`; $('[data-lv="-1"]').disabled = lv === 0; $('[data-lv="1"]').disabled = lv === 2; set(lv); }; app.querySelectorAll("[data-lv]").forEach((b) => { b.onclick = () => go(lv + Number(b.dataset.lv)); }); go(lv); }

/* 연산 게임: 게임마다 튜토리얼 → 다섯 문제 연습 */
const gframe = (g, step, side) => frame(step, side, { title: g.name, nav: [[`#/teach/${g.id}`, "튜토리얼"], [`#/play/${g.id}`, "연습"]], back: ["#/games", "게임 고르기"], quest: '<p class="quest" id="quest" hidden></p>' });
const quest = (t) => { const q = $("#quest"); q.hidden = !t; q.innerHTML = t; };
const rounds = (n, k) => Array.from({ length: n * k }, (_, i) => i % n);
/* 손으로 하나씩 담기(원장 2026-12-23 「하나씩 담아서 똑같이 가르기 할 수도 있게」): 상자를 누르면 하나 담기, 다 담았는데 다르면 누른 상자에서 하나 꺼내기 */
function byHand(L, { n, each, total, goal = total }, { say, hero, head = "", quit }) {
  return new Promise((done) => {
    const p = $("#panel"), tags = $(".tags"), most = goal < total ? 1 : each + Math.max(2, Math.ceil(each / 2)); let now = Array(n).fill(0), log = [], shut = false; const at = view, pile = () => total - now.reduce((a, b) => a + b, 0), put = () => total - pile();
    const stop = (v) => { shut = true; onTap = () => {}; tags.onclick = null; done(v); };
    const paint = () => {
      tags.innerHTML = now.map((v, i) => `<button type="button" class="tag" data-b="${i}"><b>${NAMES[i]}</b> ${v}개</button>`).join(""); L.tags?.();
      p.innerHTML = `${head}<div class="mover is-hand"><p class="mover-tip">${pile() ? "상자를 누르면 보석이 하나씩 담겨요." : "많은 상자를 눌러 하나 꺼내요."}</p><p class="asked">남은 보석 <output class="left">${pile()}</output>개</p>${goal < total ? "" : `<button type="button" class="btn" data-round ${pile() < n ? "disabled" : ""}>모든 상자에 하나씩</button><div class="mover-foot"><button type="button" class="link" data-undo ${log.length ? "" : "disabled"}>되돌리기</button><button type="button" class="link" data-reset ${put() ? "" : "disabled"}>처음부터</button>${quit ? '<button type="button" class="link" data-num>숫자로 답하기</button>' : ""}</div>`}</div>`;
      const on = (k, f) => { const b = $(k, p); if (b) b.onclick = () => { if (!shut) f(); }; }; on("[data-round]", () => add([...Array(n).keys()])); on("[data-undo]", () => { snd.tap(); now = log.pop(); redraw(); }); on("[data-reset]", () => { snd.tap(); now = Array(n).fill(0); log = []; redraw(); }); on("[data-num]", () => { snd.tap(); stop(false); });
    };
    const redraw = () => { hero(""); L.setBoxes(now, pile(), most); paint(); };
    const check = async (anim) => {
      if (put() < goal) return; if (now.every((v) => v === now[0])) { shut = true; await anim; if (at !== view) return; snd.ok(); burst(tags.children[n >> 1]); hero("happy", "jump"); await later(900); return at === view && stop(true); }
      hero("oops"); say("i2");
    };
    const add = (list) => { const room = list.filter((i) => now[i] < most); if (room.length < list.length) { snd.no(); hero("oops", "shake"); say(goal < total ? "이 상자에는 담았어요. 다른 상자에도 하나씩 담아요." : `${NAMES[list.find((i) => now[i] >= most)]} 상자만 너무 많아요. 다른 상자에도 담아 봐요.`); return; } log.push([...now]); list.forEach((i) => now[i]++); snd.gem(); const anim = L.give(list, 0.05); paint(); check(anim); };
    const tap = (i) => { if (shut || at !== view) return; if (pile()) return add([i]); if (!now[i]) return; log.push([...now]); now[i]--; snd.tap(); hero(""); L.take(i); paint(); };
    onKey = null; onTap = tap; tags.onclick = (e) => { const b = e.target.closest("[data-b]"); if (b) tap(Number(b.dataset.b)); }; redraw(); if (goal === total) say("i1");
  });
}
async function teach(id) {
  const g = gameById(id); if (!g) return games(); const at = gframe(g, 0), L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.theme(0); L.view("work", true); $(".lab").classList.add("is-ready");
  const say = speakIn(), hero = (m, x) => { L.mood(m); if (x) L.play(x); }, p = $("#panel"), ok = () => at === view, work = (h) => `<div class="paper sum2">${h}</div>`;
  if (id === "split") {
    L.setBoxes([0, 0, 0], 12, 6); labels([0, 0, 0]); say("t1"); await byHand(L, { n: 3, each: 4, total: 12, goal: 3 }, { say, hero, head: work("상자 세 개를 한 번씩 눌러<br>보석을 하나씩 담아 봐요") }); if (!ok()) return; hero(""); L.setBoxes([1, 1, 1], 9, 6); labels([1, 1, 1]); say("t2");
    await tapNext(p, "나머지도 담기", work("한 바퀴 3개, 남은 보석 12 − 3 = 9개")); if (!ok()) return; p.innerHTML = ""; for (let i = 2; i <= 4; i++) { snd.gem(); await L.give([0, 1, 2], 0.12); if (!ok()) return; labels([i, i, i]); p.innerHTML = work(`${i}바퀴, 모두 3 × ${i} = ${3 * i}개`); }
    say("t3"); await askNum(p, `${bond(12, ["", "", ""])}<p class="asked">한 상자에 <span class="slot"></span>개</p>`, 4, "몇 바퀴 돌았는지 떠올려 봐요.", { hero }); if (!ok()) return; say("t4"); await tapNext(p, "스스로 풀기", bond(12, [4, 4, 4]));
  } else if (id === "even") {
    let v = [5, 9]; const show2 = () => labels(v, v[0] === v[1] ? ["똑같아요", "똑같아요"] : v[0] > v[1] ? [`${v[0] - v[1]}개 더 많아요`, ""] : ["", `${v[1] - v[0]}개 더 많아요`]), mv = async (f, t, n) => { snd.gem(); v[f] -= n; v[t] += n; await L.move(f, t, n); if (ok()) show2(); };
    L.setBoxes(v, 0, 12); labels(v); say("u1"); await askNum(p, '<p class="asked">9 − 5 = <span class="slot"></span></p>', 4, "5에서 9까지 세어 봐요.", { hero }); if (!ok()) return; show2(); p.innerHTML = work("차이 4개를 모두 주면"); say("u2"); await later(1300); if (!ok()) return; await mv(1, 0, 4); hero("oops", "shake");
    await tapNext(p, "다시 돌려놓기", work("A 9개, B 5개<br>여전히 4개 차이예요")); if (!ok()) return; hero(""); p.innerHTML = ""; await mv(0, 1, 4); if (!ok()) return; say("u3"); await mv(1, 0, 1); await tapNext(p, "그럼 얼마를 줄까요?", work("1개를 주니 6개와 8개<br>차이가 4개에서 2개로 줄었어요")); if (!ok()) return; await mv(0, 1, 1); if (!ok()) return;
    say("u4"); await askNum(p, `${bond(4, ["", ""])}<p class="asked">4의 절반 <span class="slot"></span></p>`, 2, "4를 둘로 똑같이 나눠 봐요.", { hero }); if (!ok()) return; p.innerHTML = ""; await mv(1, 0, 2); hero("happy", "jump"); say("u5"); await tapNext(p, "스스로 풀기", work("5 + 2 = 7, 9 − 2 = 7"));
  } else {
    L.setBoxes([0, 0], 14, 10); labels([0, 0]); say("w1"); await tapNext(p, "4개 먼저 담기"); if (!ok()) return; p.innerHTML = ""; say("w2"); await L.give([0, 0, 0, 0], 0.18); if (!ok()) return; labels([4, 0], ["더 많은 4개", ""]);
    p.innerHTML = work("남은 보석 14 − 4 = 10개"); await later(1500); if (!ok()) return; say("w3"); await askNum(p, `${bond(10, ["", ""])}<p class="asked"><span class="slot"></span>개씩</p>`, 5, "10의 절반이에요.", { hero }); if (!ok()) return; p.innerHTML = ""; await L.give(rounds(2, 5), 0.13); if (!ok()) return; labels([9, 5]);
    say("w4"); await askNum(p, '<p class="asked">5 + 4 = <span class="slot"></span></p>', 9, "5에서 4만큼 더 세어 봐요.", { hero }); if (!ok()) return; say("w5"); await tapNext(p, "스스로 풀기", work("A 9개, B 5개<br>9 − 5 = 4"));
  }
  if (!ok()) return; store.told[id] = true; save(); location.hash = `#/play/${id}`;
}
async function play1(id) {
  const g = gameById(id); if (!g) return games(); store.told[id] = true; const at = gframe(g, 1, levelHtml), L = await getLab(); if (at !== view) return; L.attach($(".lab")); L.lockUp(); L.view("work", true); $(".lab").classList.add("is-ready");
  const say = speakIn(), hero = (m, x) => { L.mood(m); if (x) L.play(x); }, p = $("#panel"); let turn = 0, first = true, hand = false;
  const run = async (lv) => {
    const mine = ++turn, ok = () => at === view && mine === turn, list = gameProblems(id, lv, 5, rng((Math.random() * 1e9) | 0)); L.theme(lv); $(".level").hidden = false; if (first) say("h1"); else say(g.trick); first = false;
    for (let i = 0; i < 5; i++) {
      const q = list[i], dots = `<ol class="dots" aria-label="다섯 문제 가운데 ${i + 1}번째">${list.map((_, k) => `<li class="${k < i ? "is-done" : k === i ? "is-now" : ""}"><img src="./assets/gem-${lv}.webp" alt=""></li>`).join("")}</ol>`; hero(""); if (i) say(g.trick); if (isTest) window.__ne = { q: () => q, id, i };
      if (id === "split") { const { n, each, total } = q; L.setBoxes(Array(n).fill(0), total, each); labels(Array(n).fill(0)); quest(`보석 <b>${total}개</b>를 상자 <b>${n}개</b>에 똑같이 나눠요.`); for (let done = false; !done;) {
          if (hand) { if (await byHand(L, q, { say, hero, head: dots, quit: true })) done = true; else hand = false; if (!ok()) return; if (done) { labels(Array(n).fill(each)); break; } hero(""); say(g.trick); L.setBoxes(Array(n).fill(0), total, each); labels(Array(n).fill(0)); }
          const asked = askNum(p, `${dots}<p class="asked">한 상자에 <span class="slot"></span>개</p>`, each, (v, m) => (m > 1 ? `${n} × ${each} = ${jo(total, "이에요/예요")}. 다시 써 봐요.` : v * n > total ? `${v}개씩이면 ${jo(v * n, "이라/라")} 보석이 모자라요.` : `${v}개씩이면 ${jo(v * n, "이라/라")} 보석이 남아요.`), { hero }), swap = new Promise((r) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn by-hand"; b.textContent = "하나씩 담아 보기"; b.onclick = () => { snd.tap(); onKey = null; r("hand"); }; $(".note", p).after(b); });
          if ((await Promise.race([asked, swap])) === "hand") { hand = true; if (!ok()) return; continue; } if (!ok()) return; p.innerHTML = dots; await L.give(rounds(n, each), Math.min(0.06, 1.8 / total)); if (!ok()) return; labels(Array(n).fill(each)); done = true;
        }
        p.innerHTML = `${dots}<div class="paper sum2">${n} × ${each} = ${total}</div>`; }
      else if (id === "even") { const f = q.a > q.b ? 0 : 1, t = 1 - f, hi = Math.max(q.a, q.b), lo = Math.min(q.a, q.b); L.setBoxes([q.a, q.b], 0, hi); labels([q.a, q.b]); quest(`<b>${NAMES[f]}에서 ${NAMES[t]}로</b> 몇 개를 옮기면 두 상자가 같아질까요?`);
        if (lv === 0) { await askNum(p, `${dots}<p class="asked">차이 ${hi} − ${lo} = <span class="slot"></span></p>`, q.diff, `${lo}에서 ${hi}까지 세어 봐요.`, { hero }); if (!ok()) return; hero(""); }
        await askNum(p, `${dots}<p class="asked">${lv === 0 ? `${q.diff}의 절반 ` : ""}<span class="slot"></span>개 옮기기</p>`, q.half, (v, m) => (m > 1 ? `차이는 ${q.diff}개, 그 절반은 ${q.half}개예요.` : v === q.diff ? "차이를 모두 주면 이번에는 다른 쪽이 많아져요. 절반만 줘요." : `차이는 ${hi} − ${lo} = ${q.diff}개예요. 그 절반을 옮겨요.`), { hero, onMiss: async (v) => { if (v < 1 || v > hi) return; const w = [q.a, q.b]; w[f] -= v; w[t] += v; await L.move(f, t, v); if (!ok()) return; labels(w); await later(900); if (!ok()) return; await L.move(t, f, v); if (ok()) labels([q.a, q.b]); } }); if (!ok()) return; p.innerHTML = dots; await L.move(f, t, q.half); if (!ok()) return; labels([q.same, q.same], ["똑같아요", "똑같아요"]); p.innerHTML = `${dots}<div class="paper sum2">${hi} − ${q.half} = ${q.same}, ${lo} + ${q.half} = ${q.same}</div>`; }
      else { const B = q.big, S = 1 - B, put = (x, y) => (B ? [y, x] : [x, y]); L.setBoxes([0, 0], q.total, q.high); labels([0, 0]); quest(`보석 <b>${q.total}개</b>를 <b>${NAMES[B]}가 ${NAMES[S]}보다 ${q.k}개 더 많게</b> 나눠요.`); let given = false; const pre = async () => { given = true; await L.give(Array(q.k).fill(B), Math.min(0.08, 1 / q.k)); if (ok()) labels(put(q.k, 0), put(`더 많은 ${q.k}개`, "")); };
        if (lv === 0) { p.innerHTML = dots; await pre(); if (!ok()) return; }
        await askNum(p, `${dots}${lv === 0 ? `<div class="paper sum2">남은 보석 ${q.total} − ${q.k} = ${q.rest}개</div>` : ""}<p class="asked">${NAMES[S]}는 <span class="slot"></span>개</p>`, q.low, (v, m) => (m > 1 ? `${q.total} − ${q.k} = ${q.rest}, 그 절반은 ${jo(q.low, "이에요/예요")}.` : `더 많은 ${q.k}개를 먼저 빼고, 남은 ${q.rest}개를 둘로 똑같이 나눠요.`), { hero }); if (!ok()) return; hero("");
        await askNum(p, `${dots}<p class="asked">${NAMES[B]}는 ${q.low} + ${q.k} = <span class="slot"></span>개</p>`, q.high, `${q.low}에 ${jo(q.k, "을/를")} 더해요.`, { hero }); if (!ok()) return; p.innerHTML = dots; if (!given) await pre(); if (!ok()) return; await L.give(rounds(2, q.low), Math.min(0.07, 1.6 / q.rest)); if (!ok()) return; labels(put(q.high, q.low)); p.innerHTML = `${dots}<div class="paper sum2">${q.high} + ${q.low} = ${q.total}, ${q.high} − ${q.low} = ${q.k}</div>`; }
      hero("happy", "jump"); await later(1500); if (!ok()) return;
    }
    const s = (store.games[id] ||= [0, 0, 0]), fresh = !s[lv]; s[lv] = 1; let gift = ""; if (fresh) { gift = ITEM_IDS[Object.values(store.games).flat().filter(Boolean).length % 3]; store.items[gift] = (store.items[gift] || 0) + 1; } save(); quest(""); snd.win(); say("h2"); $(".level").hidden = true; const n = GAMES[GAMES.indexOf(g) + 1];
    p.innerHTML = `<div class="paper prize"><span class="seal">${stamp()}</span><p>${LEVELS[lv]} 도장을 받았어요.${gift ? `<br>보물 창고에서 쓸 ${jo2(ITEMS[gift].name, "을/를")} 얻었어요.` : ""}</p></div>${lv < 2 ? '<button type="button" class="btn is-main" data-up>더 어렵게 풀기</button>' : ""}<button type="button" class="btn" data-more>한 번 더 풀기</button><a class="btn" href="${n ? `#/${store.told[n.id] ? "play" : "teach"}/${n.id}` : store.told[caseNow().told] ? "#/open" : "#/learn"}">${n ? `다음 게임, ${n.name}` : "미션 하러 가기"}</a><a class="link help" href="./sheet.html?t=${id}&case=${caseNow().id}&lv=${lv}">학습지로 더 풀기</a>`; snd.stamp();
    $("[data-more]", p).onclick = () => run(lv); if ($("[data-up]", p)) $("[data-up]", p).onclick = () => $('[data-lv="1"]').click();
  };
  levels(store.lv, (n) => { store.lv = n; save(); run(n); });
}

/* 마지막: 자물쇠가 풀리고 문이 열린다. 열린 문 위에 도장 팡팡 */
async function finish(lv, moves) {
  const C = caseNow(), mine = seals3(), first = !mine[lv]; mine[lv] = 1; let gift = ""; if (first) { gift = ITEM_IDS[(mine.filter(Boolean).length - 1) % 3]; store.items[gift] = (store.items[gift] || 0) + 1; } save();
  const at = show('<div class="home is-end"><div class="lab is-full is-ready"></div><button type="button" class="stamps" aria-label="도장 찍기" hidden></button><div class="end" hidden></div></div>'), L = await getLab(); L.attach($(".lab"));
  await L.openDoor((c) => ({ turn: snd.tap, click: snd.bolt, drop: () => setTimeout(snd.drop, calm ? 0 : 420), open: snd.door, horn: snd.horn, end: snd.win })[c]?.()); if (at !== view) return;
  const pad2 = $(".stamps"), end = $(".end"); pad2.hidden = end.hidden = false; end.innerHTML = `<h2>${C.done}</h2><p>화면을 눌러 도장을 찍어요.</p>`; talk.play("e1"); let hits = 0;
  pad2.onclick = (e) => {
    if (hits >= 12) return; const r = pad2.getBoundingClientRect(), key = !e.clientX && !e.clientY, el = document.createElement("span"); el.className = "stamp"; el.style.left = `${key ? r.width * (0.3 + 0.4 * ((hits * 0.37) % 1)) : e.clientX - r.left}px`; el.style.top = `${key ? r.height * 0.35 : e.clientY - r.top}px`; el.style.rotate = `${((hits * 47) % 40) - 20}deg`; el.innerHTML = stamp(); pad2.append(el);
    setTimeout(() => { snd.stamp(); navigator.vibrate?.(25); $(".home")?.classList.remove("is-hit"); void app.offsetWidth; $(".home")?.classList.add("is-hit"); L.play("jump"); }, calm ? 0 : 200);
    if (hits++) return; setTimeout(() => at === view && talk.play("e2"), 500);
    end.innerHTML = `<h2>팡! ${LEVELS[lv]} 도장을 찍었어요</h2><p>보석을 최소 ${moves}번 만에 옮겼어요.${gift ? ` 보물 창고에서 쓸 ${jo2(ITEMS[gift].name, "을/를")} 받았어요.` : ""}</p><div class="end-go"><button type="button" class="btn is-main" data-share>부모님께 자랑하기</button>${lv < 2 ? '<button type="button" class="btn" data-up>더 어렵게 풀기</button>' : '<a class="btn" href="#/vault">보물 창고 가기</a>'}</div><div class="cover-links"><button type="button" class="link" data-more>같은 단계 한 번 더</button><a class="link" href="./sheet.html?t=mission&case=${C.id}&lv=${lv}">학습지로 더 풀기</a><a class="link" href="#/chapter">챕터로</a></div>`;
    const again = (n) => { store.lv = n; save(); if (location.hash === "#/open") open(); else location.hash = "#/open"; };
    $("[data-share]").onclick = () => share(C, lv); $("[data-more]").onclick = () => again(lv); if ($("[data-up]")) $("[data-up]").onclick = () => again(lv + 1);
  };
}
const jo2 = (w, pair) => { const [a, b] = pair.split("/"), c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c % 28 ? a : b); };

/* 부모님께 자랑하기: 카드 그림을 만들어 휴대폰의 「공유」 창(카카오톡 포함)으로 보낸다 */
const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
async function drawCard(cv, m, lv, name) {
  const x = cv.getContext("2d"), f = (w, s) => `${w} ${s}px "Pretendard Escape", Pretendard, sans-serif`, big = (s) => `400 ${s}px "Black Han Sans Escape", "Pretendard Escape", sans-serif`; await document.fonts.load(big(60), "가").catch(() => {}); cv.width = 1080; cv.height = 1350;
  await Promise.all([document.fonts.load(f(700, 60), "가")]).catch(() => {});
  const p = problems(lv, 3, 20261223 + lv)[1];
  x.fillStyle = "#ffee00"; x.fillRect(0, 0, 1080, 1350);
  x.save(); x.beginPath(); x.rect(0, 0, 1080, 40); x.clip(); x.fillStyle = "#35a23c"; x.fillRect(0, 0, 1080, 40); x.fillStyle = "#0d0f12"; for (let i = -1; i < 16; i++) { x.beginPath(); x.moveTo(i * 80, 40); x.lineTo(i * 80 + 40, 40); x.lineTo(i * 80 + 80, 0); x.lineTo(i * 80 + 40, 0); x.fill(); } x.restore();
  x.fillStyle = "#0d0f12"; x.textAlign = "center"; x.font = f(700, 44); x.fillText("신나는 연산 방탈출", 540, 116);
  x.font = big(86); x.fillText(name ? `${name}, ${m.card}` : m.card, 540, 224, 980);
  x.font = f(600, 46); x.fillText(m.title, 540, 300, 980);
  const ch = await img("./assets/ch-key-happy.webp"); x.drawImage(ch, 250, 318, 470, 627);
  const s = await img(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(stamp("#d8301c"))}`); x.save(); x.translate(826, 560); x.rotate(-.2); x.drawImage(s, -150, -150, 300, 300); x.restore();
  x.fillStyle = "#0d0f12"; x.beginPath(); x.roundRect(60, 950, 960, 330, 36); x.fill();
  x.fillStyle = "#ffffff"; x.font = f(600, 42); x.fillText("엄마 아빠도 풀어 보세요", 540, 1034, 880);
  x.fillStyle = "#ffee00"; let q = p.boxes.map((v, i) => `${NAMES[i]} ${v}개`).join("   "), size = 82; do { x.font = f(700, size); size -= 4; } while (x.measureText(q).width > 860 && size > 34); x.fillText(q, 540, 1146);
  x.fillStyle = "#c3ddee"; x.font = f(500, 36); x.fillText("한 번에 한 상자에서 다른 상자로, 최소 몇 번이면 모두 같아질까요?", 540, 1226, 880);
  return cv;
}
async function share(m, lv) {
  dialog.innerHTML = `<h2>부모님께 자랑하기</h2><label class="field">카드에 넣을 이름<input maxlength="8" value="${esc(store.name)}" placeholder="안 써도 돼요" autocomplete="off"></label><canvas class="share-pic" role="img" aria-label="자랑 카드 미리보기"></canvas><div class="dlg-go"><button type="button" class="btn is-main" data-send>카카오톡으로 보내기</button><button type="button" class="btn" data-save>그림으로 저장하기</button><button type="button" class="link" data-x style="justify-self:center">닫기</button><p class="note" role="status"></p></div>`;
  dialog.showModal(); const cv = $("canvas", dialog), input = $("input", dialog), note = $(".note", dialog), draw = () => drawCard(cv, m, lv, input.value.trim());
  await draw(); input.oninput = () => { store.name = input.value.trim(); save(); draw(); };
  const file = () => new Promise((ok) => cv.toBlob((b) => ok(new File([b], "연산방탈출-자랑카드.png", { type: "image/png" })), "image/png"));
  const down = async () => { const a = document.createElement("a"); a.href = URL.createObjectURL(await file()); a.download = "연산방탈출-자랑카드.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  $("[data-send]", dialog).onclick = async () => { const data = { files: [await file()], text: `연산방탈출 「${m.title}」, ${m.card}` }; if (!navigator.canShare?.(data)) { await down(); note.textContent = "이 기기에는 공유 창이 없어요. 저장한 그림을 카카오톡에 붙여 보내 주세요."; return; } try { await navigator.share(data); } catch (e) { if (e.name !== "AbortError") note.textContent = "보내지 못했어요. 그림으로 저장해서 보내 주세요."; } };
  $("[data-save]", dialog).onclick = async () => { await down(); note.textContent = "그림을 저장했어요."; };
  $("[data-x]", dialog).onclick = () => dialog.close();
}

/* 보물 창고: 목표 수가 되는 상자를 골라 연다 */
function vault() {
  show(`<div class="bar"><a class="link" href="#/">처음으로</a><h1>보물 창고</h1></div><div class="vault"><div class="vault-intro">${chHtml("key")}<h2>합이 같은 상자끼리 열어요</h2><p>상자를 두 개나 세 개 골라 목표 수를 만들면 상자가 사라져요. 열두 상자를 모두 없애 보세요.</p><p><b>목표 수를 골라 시작해요.</b></p><div class="goals">${[10, 20, 100].map((t) => `<button type="button" class="btn is-main" data-t="${t}">${t} 만들기</button>`).join("")}</div>${Object.keys(store.fast || {}).length ? `<p>내 최고 기록은 ${Object.entries(store.fast).map(([t, n]) => `${t} 만들기 ${n}초`).join(", ")}예요.</p>` : ""}</div></div>`);
  app.querySelectorAll("[data-t]").forEach((b) => { b.onclick = () => play(Number(b.dataset.t)); });
}
/* 고른 상자는 사라지고 다시 채워지지 않는다. 다 없애면 끝(원장 2026-12-23 「상자가 없어져야지」). 늘 모두 없앨 수 있는 판만 낸다 */
const groupsOf = (v, T) => { const g = [], n = v.length; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const s = v[a][1] + v[b][1]; if (s === T) g.push([a, b]); else if (s < T) for (let c = b + 1; c < n; c++) if (s + v[c][1] === T) g.push([a, b, c]); } return g; };
const clearing = (v, T) => { if (!v.length) return []; for (const g of groupsOf(v, T)) { if (g[0]) break; const r = clearing(v.filter((_, i) => !g.includes(i)), T); if (r) return [g.map((i) => v[i][0]), ...r]; } return null; };
const dealBoxes = (n, T, rnd) => { const u = T === 100 ? 5 : 1, m = T / u, v = []; let three = n === 12 ? 2 : n % 2; for (let k = n; k > 0;) { if (three) { const a = rnd(1, m - 3), b = rnd(1, m - a - 1); v.push(a, b, m - a - b); three--; k -= 3; } else { const a = rnd(1, m - 1); v.push(a, m - a); k -= 2; } } for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [v[i], v[j]] = [v[j], v[i]]; } return v.map((x) => x * u); };
function play(T) {
  const N = 12, LIMIT = T === 10 ? 90 : 120, rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); let box = dealBoxes(N, T, rnd), gone = [], on = [], left = LIMIT, used = 0, over = false, tip = "", kept = [];
  show(`<div class="bar"><a class="link" href="#/vault" data-quit>그만하기</a><h1>보물 창고</h1></div><div class="vault"><div class="vault-top"><p class="goal"><b>${T}</b>만들기</p><p class="score" aria-live="polite"></p></div><div class="time" role="timer" aria-label="남은 시간"><i></i></div><div class="boxes"></div><p class="sumline" aria-live="polite"></p><div class="items">${ITEM_IDS.map((k) => `<button type="button" class="item" data-i="${k}">${ITEMS[k].icon}<span></span></button>`).join("")}</div></div>`);
  const grid = $(".boxes"), line = $(".sumline"), out = () => [...kept, ...gone.flat()], rest = () => box.map((v, i) => [i, v]).filter(([i]) => !out().includes(i)), stuck = () => rest().length > 0 && !groupsOf(rest(), T).length;
  const items = () => app.querySelectorAll(".item").forEach((b) => { const k = b.dataset.i; $("span", b).textContent = `${ITEMS[k].name} ${store.items[k] || 0}개`; b.disabled = !store.items[k]; b.title = ITEMS[k].tip; });
  const draw = (fresh = []) => {
    const o = out(); grid.innerHTML = box.map((v, i) => (o.includes(i) ? `<span class="gap${fresh.includes(i) ? " is-go" : ""}">${fresh.includes(i) ? `<span class="box">${v}</span><img src="./assets/gem-${T === 10 ? 0 : T === 20 ? 1 : 2}.webp" alt="">` : ""}</span>` : `<button type="button" class="box${on.includes(i) ? " is-on" : ""}${fresh.includes(i) ? " is-new" : ""}" data-b="${i}" aria-pressed="${on.includes(i)}">${v}</button>`)).join("");
    $(".score").textContent = `남은 상자 ${N - o.length}개`;
    line.innerHTML = `<span>${stuck() ? `남은 상자로는 ${jo(T, "을/를")} 못 만들어요` : tip || (on.length ? `${on.map((i) => box[i]).join(" + ")}${on.length > 1 ? ` = ${on.reduce((s, i) => s + box[i], 0)}` : ""}` : "상자를 골라요")}</span>${gone.length && rest().length ? `<button type="button" class="${stuck() ? "btn" : "link"}" data-back>되돌리기</button>` : ""}`; tip = "";
  };
  const end = (won) => {
    clearInterval(clock); over = true; const sec = Math.max(1, Math.round(used)), old = store.fast?.[T], rec = won && (!old || sec < old); if (rec) { (store.fast ||= {})[T] = sec; save(); } if (won) snd.win(); else snd.no(); const at = view;
    setTimeout(() => { if (at !== view) return;
      dialog.innerHTML = `<h2>${won ? "상자를 모두 없앴어요!" : "시간이 다 됐어요"}</h2><p>${won ? `${sec}초 걸렸어요. ${rec ? "내 기록을 새로 세웠어요!" : `내 최고 기록은 ${old}초예요.`}` : `상자가 ${rest().length}개 남았어요. 한 번 더 해 볼까요?`}</p><div class="dlg-go"><button type="button" class="btn is-main" data-r>한 번 더 하기</button><button type="button" class="btn" data-m>다른 수 만들기</button></div>`; dialog.showModal();
      $("[data-r]", dialog).onclick = () => { dialog.close(); play(T); }; $("[data-m]", dialog).onclick = () => { dialog.close(); vault(); };
    }, won && !calm ? 1000 : 0);
  };
  app.querySelector(".vault").addEventListener("click", (e) => { if (over || !e.target.closest("[data-back]")) return; snd.tap(); on = []; const g = gone.pop() || []; draw(g); });
  grid.onclick = (e) => {
    const b = e.target.closest("[data-b]"); if (!b || over) return; const i = Number(b.dataset.b), f = document.activeElement === b;
    on = on.includes(i) ? on.filter((x) => x !== i) : [...on, i]; const s = on.reduce((a, x) => a + box[x], 0);
    if (s === T && on.length > 1 && on.length < 4) { const g = on; on = []; gone.push(g); snd.ok(); tip = `${g.map((x) => box[x]).join(" + ")} = ${T}`; draw(g); burst(grid.children[i]); if (!rest().length) return end(true); }
    else if (s >= T || on.length > 2) { snd.no(); const bad = on; on = []; tip = s >= T ? `${bad.map((x) => box[x]).join(" + ")} = ${s}, ${jo(T, "을/를")} 넘었어요` : `세 개를 더해도 ${jo(s, "이에요/예요")}. 다시 골라요`; draw(); bad.forEach((x) => grid.children[x].classList.add("is-no")); }
    else { snd.tap(); draw(); } if (f && grid.children[i].matches("button")) grid.children[i].focus();
  };
  $(".items").onclick = (e) => {
    const b = e.target.closest("[data-i]"); if (!b || over) return; const k = b.dataset.i; if (!store.items[k]) return; const r = rest(); let got;
    if (k === "lens" && !(got = clearing(r, T)?.[0] || groupsOf(r, T)[0]?.map((x) => r[x][0]))) return; if (k === "mix" && r.length < 2) return;
    store.items[k]--; save(); items(); snd.bolt(); on = [];
    if (k === "glass") left = Math.min(LIMIT, left + 20); if (k === "mix") { const v = dealBoxes(r.length, T, rnd); r.forEach(([x], n) => { box[x] = v[n]; }); kept = [...out()]; gone = []; draw(r.map(([x]) => x)); }
    if (k === "lens") { draw(); got.forEach((x) => grid.children[x].classList.add("is-tip")); }
  };
  $("[data-quit]").onclick = (e) => { e.preventDefault(); vault(); };
  draw(); items(); let last = performance.now();
  clock = setInterval(() => {
    const now = performance.now(), d = document.hidden ? 0 : Math.min(.5, (now - last) / 1000); left -= d; used += d; last = now; const bar = $(".time"); bar.firstElementChild.style.transform = `scaleX(${Math.max(0, Math.min(1, left / LIMIT))})`; bar.classList.toggle("is-low", left < 10);
    if (left <= 0) end(false);
  }, 100);
  if (isTest) window.__ne = { box: () => box, rest, T, plan: () => clearing(rest(), T), end: () => { left = 0; } };
}

function route() { if (dialog.open) dialog.close(); const a = location.hash.split("/")[1]; if (a === "vault") return vault(); if (a === "cases") return cases(); if (a === "story") return story(); if (a === "chapter") return chapter(); if (a === "learn") return learn(); if (a === "open") return open(); if (a === "games") return games(); const b = location.hash.split("/")[2]; if (a === "teach") return teach(b); if (a === "play") return play1(b); home(); }
addEventListener("hashchange", route); route();
