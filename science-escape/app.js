// 신나는 과학 방탈출 — 에너지 방 미션 1(거울) · 2(렌즈) · 3(중력, 실험은 app-gravity.js) · 4(무중력 상태, app-fall.js), 물질 방 미션 1(번호 11, 굳는 온도, app-heat.js), 지구와 생명 방 미션 1(번호 21, 보이는 크기, app-sight.js). 미션마다 사건 둘(cases.js): 책 모드 · 스토리 모드
// 처음 화면 = 과학 섬(app-island.js, 방 셋과 주사위 탐험). 이야기 → 고르기(실험 게임 셋 · 미션 · 탐구지). 미션은 예상 → 그냥 햇빛 → 거울(물건) 고르기 → 초점 맞추기 → 이유 찾기 → 문 열림.
import { gamesOf, gameById, missionOf, OPEN, ROOMS, roomOf, noOf, opened, ALL } from "./units.js?v=34";
import * as O from "./optics.js?v=34";
import { gravityLabs } from "./app-gravity.js?v=34";
import { fallLabs } from "./app-fall.js?v=34";
import { heatLabs } from "./app-heat.js?v=34";
import { sightLabs } from "./app-sight.js?v=34";
import { island } from "./app-island.js?v=34";
import { raySvg } from "./draw.js?v=34";
import { jo } from "./josa.js?v=34";
import { has, part, dataOf } from "./m/index.js?v=34";
import { labKit } from "./m/labkit.js?v=34";
import { stamp } from "../number-escape/art.js?v=6";
import { caseNow, casesOf, setCase } from "./cases.js?v=34";
import { app, dialog, $, $$, esc, later, calm, store, save, snd, burst, talk, speaker, img, line, stamps, hum } from "./kit.js?v=34";

const isTest = new URLSearchParams(location.search).get("test") === "1", { LEVELS, LOCKS } = O, tools = () => O.SETS[caseNow().set];
/* 도구에 따라 달라지는 말 */
const WORDS = {
  mirror: { see: "이 거울에 나란한 빛을 비추면 <b>빛은 어떻게 될까요?</b>", seeHint: "거울 가운데를 봐요. 쏙 들어갔나요, 볼록 나왔나요, 평평한가요?", guess: "빛이 이렇게 튕겨 나왔어요. <b>가려진 거울</b>은 무엇일까요?", job: "에는 어떤 거울이 알맞을까요?", did: { flat: "나란히 되돌려요", concave: "한 점에 모아요", convex: "넓게 퍼뜨려요" }, bend: ["거울 굽히기", "조금", "많이"], move: ["햇빛 쪽", "거울 쪽"], unit: "조각", on: "거울 조각을 켜야 빛이 튕겨요.", fewer: "조각보다 적게 켜도 녹아요. 가장 적은 조각을 찾아봐요.", miss: { flat: "빛이 나란히 되돌아가요. 한곳에 모이지 않아요.", convex: "빛이 넓게 퍼져서 더 약해져요." },
    tut: [["flat", "b2", "평면거울: 나란히 되돌아가요"], ["concave", "b3", "오목 거울: 한 점에 모여요"], ["convex", "b4", "볼록 거울: 넓게 퍼져요"]], tutNext: "다음 거울 보기", intro: "b1", focus: "f1",
    play: ["초콜릿을 <b>초점</b>에 놓아 뜨겁게 만들어요.", "이번에는 자물쇠가 움직이지 않아요. <b>거울을 굽혀</b> 초점을 맞춰요.", "방은 20도, 거울 조각 하나에 12도씩 올라요. "], ask: "에서 녹는 자물쇠에는 <b>가장 적게</b> 몇 조각이 필요할까요?", both: "자물쇠도 옮기고 <b>거울도 굽혀서</b>", some: "초점을 맞추고, 필요한 만큼 <b>거울 조각</b>을 켜요. 한 조각에 12도씩 올라요." },
  lens: { see: "이 유리에 나란한 빛을 비추면 <b>빛은 어떻게 될까요?</b>", seeHint: "유리 가운데를 봐요. 두꺼운가요, 얇은가요, 고른가요?", guess: "빛이 이렇게 지나갔어요. <b>가려진 유리</b>는 무엇일까요?", job: "에는 어떤 유리가 알맞을까요?", did: { "l-flat": "나란히 지나가게 해요", "l-convex": "한 점에 모아요", "l-concave": "넓게 퍼뜨려요" }, bend: ["돋보기 두께", "얇게", "두껍게"], move: ["렌즈 쪽", "먼 쪽"], unit: "칸", on: "가림막을 열어야 빛이 지나가요.", fewer: "칸보다 적게 열어도 녹아요. 가장 적은 칸을 찾아봐요.", miss: { box: "옆면이 평평해서 빛이 나란히 지나가요. 한곳에 모이지 않아요.", empty: "물이 없으면 빛이 거의 꺾이지 않아요. 나란히 지나가요." },
    tut: [["l-flat", "q2", "평평한 유리: 나란히 지나가요"], ["l-convex", "q3", "볼록 렌즈: 한 점에 모여요"], ["l-concave", "q4", "오목 렌즈: 넓게 퍼져요"]], tutNext: "다음 유리 보기", intro: "q1", focus: "r1",
    play: ["초콜릿을 <b>초점</b>에 놓아 뜨겁게 만들어요.", "이번에는 자물쇠가 움직이지 않아요. <b>돋보기 두께</b>를 바꿔 초점을 맞춰요.", "방은 20도, 가림막 한 칸을 열 때마다 12도씩 올라요. "], ask: "에서 녹는 자물쇠에는 <b>가장 적게</b> 몇 칸을 열면 될까요?", both: "자물쇠도 옮기고 <b>돋보기 두께</b>도 바꿔서", some: "초점을 맞추고, 필요한 만큼 <b>가림막</b>을 열어요. 한 칸에 12도씩 올라요." }
}, words = () => WORDS[caseNow().set] || WORDS.mirror;
let lab = null, view = 0, tap = () => {}, onKey = null;
addEventListener("keydown", (e) => { if (onKey && !dialog.open && e.key === "Enter" && !e.target.closest?.("button, a, input")) { e.preventDefault(); onKey(); } });
async function getLab() { if (lab?.mode === caseNow().id) return lab; if (lab) { lab.destroy(); lab = null; } await document.fonts.load('400 40px "Black Han Sans Escape"', "가").catch(() => {}); await document.fonts.load('700 40px "Pretendard Escape"', "가?").catch(() => {}); const m = await import("./sun3d.js?v=34"); const id = caseNow().id, no = caseNow().m; if (has(no) && !LABS[caseNow().set]) { const set = caseNow().set, x = await part(no, "labs"); LABS[set] ||= x.labs(labKit(TOOLS)); } const L = await m.openSun({ onTap: (i, j) => tap(i, j), mode: id }); if (lab || caseNow().id !== id) { L.destroy(); return getLab(); } lab = L; lab.mode = id; talk.face((on, who) => lab?.talk(on, who)); return lab; }
let town = null;
function show(html) { view++; town?.destroy(); town = null; talk.stop(); tap = () => {}; onKey = null; if (lab) lab.onDrag = null; app.innerHTML = html; scrollTo(0, 0); return view; }
/** 입체 무대를 화면에 붙인다. 화면이 바뀌었으면 null */
async function stageOn(at) { let L; try { L = await getLab(); } catch (e) { console.warn(e); const w = $(".wait"); if (w) w.textContent = "이 기기에서는 입체 화면을 열 수 없어요. 학습지로 풀어 봐요."; return null; } if (at !== view) return null; L.attach($(".lab")); return L; }
const ready = () => $(".lab")?.classList.add("is-ready"), wait = '<p class="wait">사건 현장으로 가는 중이에요</p>';
const seals = (list) => `<em class="mini" aria-label="도장 ${list.filter(Boolean).length}개">${[0, 1, 2].map((i) => `<i class="${list[i] ? "is-on" : ""}">${stamp()}</i>`).join("")}</em>`;
// 완료 표식은 기존 실제 도장 데이터만 사용한다. 3개 난도 또는 전체 6개 완료.
const fullyDone = (list) => [0, 1, 2].every((i) => Boolean(list[i]));
const completionEmblem = () => `<em class="completion-emblem" aria-label="완료"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><small>완료</small></em>`;
const an = (pose, cls = "") => `<img class="anssaem ${cls}" src="./assets/anssaem-${pose}.webp" alt="안쌤">`;

/** 미니게임 한 판(과학 섬): 그 게임이 있는 미션의 실험대에서 한 문제만 푼다. 풀면 true, 넘기면 false */
async function mini(id, lv, seed, who) {
  setCase(casesOf(missionOf(id)).find((c) => c.kind === "story").id); let gave = false; const at = frame(gameById(id).name, { back: ["#/island", "섬으로"], side: '<button type="button" class="btn" data-pass>이번에는 넘어가기</button>' }), pass = new Promise((ok) => { $("[data-pass]").onclick = () => { gave = true; ok(false); }; }), L = await Promise.race([stageOn(at), pass]); if (!L) { setCase(store.mode); return gave ? false : null; } const ok = () => at === view && !gave, hero = heroOf(L); L.lockUp(); L.view(id === "bend" || isGrav() ? "tank" : "bench", true); ready(); $("#say").textContent = `${who} 차례예요. 한 판만 풀면 돼요!`; if (isTest) window.__sciN = 0;
  const done = await Promise.race([solve(id, lv, makeList(id, lv, 1, O.rng(seed))[0], L, 0, 1, ok, hero).then(() => true), pass]); if (at !== view) return null; if (!done) { view++; } setCase(store.mode); return done;
}
const ISLE = island({ app, dialog, $, $$, esc, show, later, calm, store, save, snd, burst, talk, speaker, line, mini, isTest, view: () => view, setKey: (f) => { onKey = f; }, stopLab: () => { if (lab) { lab.destroy(); lab = null; } } });
/* 첫 화면: 책 표지 그대로의 노란 바탕 + 서 있는 책과 친구들. 지도(섬)는 주사위 탐험 안에서만 나온다(원장 2026-12-25 「메인화면부터 게임 지도가 나오니 이상해」) */
const FILM = true;   // 소개 영상(ad.html) 배포
async function home() {
  const todo = ISLE.unfinished(), dice = store.party && !store.party.over, at = show(`<div class="home title"><i class="tape"></i><div class="lab is-full"></div><div class="corner">${speaker()}</div><section class="ttl"><p class="ttl-top">안쌤과 함께하는</p><h1>신나는 과학 <em>방탈출</em></h1>${todo ? `<button type="button" class="btn is-main" data-todo>하던 미션 이어서 하기</button>` : `<a class="btn is-main" href="#/rooms">미션 시작하기</a>`}<nav class="go ${todo ? "is-4" : ""}" aria-label="고르기">${[...(todo ? [["#/rooms", "rooms", "방 고르기"]] : []), ["#/island", "dice", dice ? "탐험 이어서" : "주사위 탐험"], ["./sheet.html", "sheet", "학습지"], ...(FILM ? [["./ad.html", "film", "소개 영상"]] : [])].map(([h, p, n]) => `<a href="${h}"><img src="./assets/go-${p}.webp?v=34" alt="" width="360" height="220"><b>${n}</b></a>`).join("")}</nav></section></div>`);
  if (lab) { lab.destroy(); lab = null; } $$(".ttl a").forEach((a) => a.addEventListener("click", () => snd.tap())); if (todo) $("[data-todo]").onclick = () => { snd.tap(); setCase(store.mode = todo.c); save(); location.hash = todo.hash; };
  try { const m = await import("./title3d.js?v=34"); if (at !== view) return; town = m.createTitle({ onTap: () => snd.tap() }); town.attach($(".lab")); await town.ready; if (at === view) { ready(); town.hop(); } } catch (e) { console.warn(e); if (at === view) $(".title").classList.add("is-flat"); }
}

/* 방 고르기 마을: 집 세 채 가운데 하나를 누르면 문이 열리고 그 방의 미션 목록으로 들어간다(원장 2026-12-24 「방 셋 다 각각 선택이 안 되네」) */
const got = (m) => casesOf(m).reduce((n, c) => n + stamps(c.id).filter(Boolean).length, 0), sumOf = (r) => opened(r.id).reduce((n, m) => n + got(m), 0);
async function village() {
  if (lab) { lab.destroy(); lab = null; }
  const at = show(`<div class="home village"><div class="lab is-full"><p class="wait">마을로 가는 중이에요</p></div><div class="bar"><a class="link" href="#/">처음으로</a><h1>어느 방에 갈까요?</h1>${speaker()}</div>${ROOMS.map((r) => `<a class="gate is-${r.id}" href="#/rooms/${r.id}" data-gate="${r.id}"><span class="plate"><b>${r.name} 방</b><em>도장 ${sumOf(r)} / ${opened(r.id).length * 6}</em></span></a>`).join("")}</div>`), put = (T) => { for (const el of $$("[data-gate]")) { const [x, y, w, h] = T.rect(el.dataset.gate); Object.assign(el.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }); el.classList.add("is-on"); } };
  let T; try { const m = await import("./town3d.js?v=34"); if (at !== view) return; T = m.createTown({ onFrame: put }); } catch (e) { console.warn(e); if (at === view) rooms(ROOMS[0].id); return; }
  town = T; T.attach($(".lab")); ready(); let busy = false;
  $$("[data-gate]").forEach((a) => { a.onclick = async (e) => { e.preventDefault(); if (busy) return; busy = true; snd.bolt(); later(250).then(() => at === view && snd.door()); $(".village").classList.add("is-going"); await T.enter(a.dataset.gate); if (at === view) location.hash = `#/rooms/${a.dataset.gate}`; }; });
}
/* 미션 모아 보기: 방을 고르면 그림 · 제목 · 받은 도장이 보인다 */
function rooms(id) {
  const R = ROOMS.find((r) => r.id === id); if (!R) return village(); const i = ROOMS.indexOf(R), open = opened(R.id), sum = sumOf(R);
  const tile = (name, k) => { const m = i * 10 + k + 1, n = open.includes(m) ? got(m) : 0; return open.includes(m) ? `<li><a class="mis ${n === 6 ? "is-full" : ""}" href="#/cases/${m}" ${m === caseNow().m ? 'aria-current="true"' : ""}><img src="./assets/pick-case-${casesOf(m)[1].id}.webp?v=34" alt="" loading="lazy"><b>${k + 1}</b>${n === 6 ? completionEmblem() : ""}<strong>${esc(name)}</strong><span class="${n ? "is-on" : ""}">${n === 6 ? "도장을 다 모았어요" : `도장 ${n} / 6`}</span></a></li>` : `<li><div class="mis is-soon"><b>${k + 1}</b><strong>${esc(name)}</strong><span>곧 열려요</span></div></li>`; };
  show(`<div class="bar"><a class="link" href="#/rooms">방 고르기</a><h1>${R.name} 방</h1></div><div class="rooms"><nav class="doors" aria-label="방">${ROOMS.map((r) => `<a href="#/rooms/${r.id}" ${r === R ? 'aria-current="page"' : ""}><img src="./assets/fr-${r.friend}.webp" alt=""><b>${r.name}</b></a>`).join("")}</nav><p class="room-now">${jo2(R.pal, "이/가")} 지키는 방이에요. 도장 ${sum} / ${open.length * 6}</p><ol class="mises">${R.missions.map(tile).join("")}</ol></div>`);
}
const jo2 = (w, pair) => { const [a, b] = pair.split("/"), c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c % 28 ? a : b); };

/* 이야기 */
async function story() {
  const at = show(`<div class="home is-story"><div class="lab is-full">${wait}</div><div class="caption"><p id="cap" aria-live="polite"></p><div class="caption-foot">${speaker()}<button type="button" class="link" data-again>다시 보기</button><button type="button" class="btn is-main" data-skip>건너뛰기</button></div></div></div>`);
  const go = () => { (store.seenBy ||= {})[caseNow().id] = true; save(); location.hash = "#/chapter"; }; $("[data-skip]").onclick = go; $("[data-again]").onclick = story;
  const L = await stageOn(at); if (!L) return; L.scene("start"); ready();
  const tell = async (id, name, cue) => { if (at !== view) return; if (id) $("#cap").textContent = line(id); await Promise.all([id && talk.play(id), L.scene(name, cue)]); if (at === view) await later(220); };
  for (const [id, name, cue] of caseNow().story) await tell(id, name, snd[cue]);
  if (at === view) { await L.scene("out"); if (at === view) go(); }
}

/* 사건 고르기: 책 모드 · 스토리 모드 */
async function cases(no) {
  const m = ALL().includes(Number(no)) ? Number(no) : caseNow().m, R = roomOf(m); if (m !== caseNow().m) { setCase(store.mode = casesOf(m)[0].id); save(); }
  const at = show(`<div class="home"><div class="lab is-full">${wait}</div><div class="bar"><a class="link" href="#/">처음으로</a><h1>${R.name} 방</h1><a class="link is-list" href="#/rooms/${R.id}">미션 목록</a>${speaker()}</div><div class="choose"><nav class="swap" aria-label="방">${ROOMS.map((r) => `<a class="is-${r.id}" href="#/cases/${r === R ? m : opened(r.id)[0]}" ${r === R ? 'aria-current="page"' : ""}><img src="./assets/fr-${r.friend}.webp" alt=""><b>${r.name}</b></a>`).join("")}</nav><nav class="nos" aria-label="미션">${opened(R.id).map((x) => `<a href="#/cases/${x}" ${x === m ? 'aria-current="page"' : ""} aria-label="미션 ${noOf(x)}">${noOf(x)}</a>`).join("")}</nav><h2>어떤 사건을 풀까요?</h2><div class="choices is-cases">${casesOf(m).map((c) => `<a class="choice ${fullyDone(stamps(c.id)) ? "is-complete" : ""}" href="#/chapter" data-case="${c.id}"><img src="./assets/pick-case-${c.id}.webp?v=34" alt=""><strong>${c.mode}</strong><b>${esc(c.title)}</b><span>${c.note}</span>${seals(stamps(c.id))}${fullyDone(stamps(c.id)) ? completionEmblem() : ""}</a>`).join("")}</div></div></div>`);
  $$("[data-case]").forEach((b) => { b.onclick = (e) => { e.preventDefault(); setCase(store.mode = b.dataset.case); save(); snd.tap(); location.hash = store.seenBy?.[store.mode] ? "#/chapter" : "#/story"; }; });
  const L = await stageOn(at); if (!L) return; L.lockUp(); L.scene("cover"); ready();
}

/* 고르기 */
const card = (href, pic, name, note, mark = "", complete = false) => `<a class="choice ${complete ? "is-complete" : ""}" href="${href}"><img src="${pic}" alt=""><strong>${name}</strong><span>${note}</span>${mark}${complete ? completionEmblem() : ""}</a>`, pic = (n) => `./assets/pick-${n}.webp`;
async function board(title, cards, back, line, foot = "") {
  const at = show(`<div class="home"><div class="lab is-full">${wait}</div><div class="bar"><a class="link" href="${back[0]}">${back[1]}</a><h1>${esc(caseNow().title)}</h1>${speaker()}</div><div class="choose"><h2>${title}</h2><div class="choices">${cards.join("")}</div>${foot}</div></div>`);
  const L = await stageOn(at); if (!L) return; L.lockUp(); L.scene("cover"); ready(); talk.play(line);
}
const chapter = () => board("무엇부터 할까요?", [card("#/games", pic(gamesOf(caseNow().m)[1].id), "실험 게임", { lens: "물과 렌즈 실험 셋", gravity: "저울과 공 실험 셋", fall: "떨어지고 도는 실험 셋", heat: "데우고 익히는 실험 셋", sight: "멀고 가까운 실험 셋" }[caseNow().set] || dataOf(caseNow().m)?.chapter || "거울과 빛 실험 셋"), card("#/mission", pic({ heat: "mission-egg", sight: "mission-ring" }[caseNow().set] || (has(caseNow().m) ? `mission-${caseNow().m}` : "mission")), "미션", "사건 풀고 탈출하기", seals(stamps()), fullyDone(stamps())), card(`./sheet.html?case=${caseNow().id}`, "../number-escape/assets/pick-sheet.webp?v=6", "학습지", "탐구지와 개념 문제")], ["#/cases", "사건 고르기"], "c1", '<div class="cover-links"><a class="link" href="#/story">이야기 다시 보기</a><a class="link" href="#/rooms">방 셋 둘러보기</a></div>');
const games = () => board("어떤 실험을 해 볼까요?", gamesOf(caseNow().m).map((g) => card(`#/${store.told[g.id] ? "play" : "teach"}/${g.id}`, pic(g.id), g.name, g.note, seals(store.games[g.id] || []))), ["#/chapter", "챕터로"], "g0");

/* 실험대 틀 */
function frame(title, { nav = [], step = 0, back = ["#/chapter", "챕터로"], side = "" } = {}) {
  return show(`<div class="bar"><a class="link" href="${back[0]}">${back[1]}</a><h1>${esc(title)}</h1>${speaker()}<nav class="steps">${nav.map(([h, n], i) => `<a href="${h}" ${i === step ? 'aria-current="step"' : ""}>${n}</a>`).join("")}</nav></div><div class="stage"><div class="lab">${wait}</div><section class="side"><p class="say" id="say" aria-live="polite"></p><p class="quest" id="quest" hidden></p><div id="panel"></div>${side}</section></div>`);
}
/** 수와 단위(5 N, 3 kg, 60 m)가 줄 끝에서 갈라지지 않게 */
const nb = (t) => String(t).replace(/(\d) (N|kg|km|m)(?![a-z])/g, "$1\u00a0$2");
const say = (t) => { const el = $("#say"); if (!el) return Promise.resolve(); el.textContent = nb(line(t) || t); if (line(t)) return talk.play(t); talk.stop(); return Promise.resolve(); };
const quest = (t) => { const q = $("#quest"); q.hidden = !t; q.innerHTML = nb(t || ""); };
const heroOf = (L) => (m, x) => { L.mood(m); if (x) L.play(x); };
const next = (label, html = "") => new Promise((ok) => { const p = $("#panel"); p.innerHTML = `${html}<button type="button" class="btn is-main" data-n>${label}</button>`; const go = () => { onKey = null; snd.tap(); ok(); }; $("[data-n]", p).onclick = go; onKey = go; });
const paper = (h) => `<div class="paper sum2">${nb(h)}</div>`;
const levelHtml = '<div class="level"><button type="button" class="btn" data-lv="-1">더 쉽게</button><p id="lv"></p><button type="button" class="btn" data-lv="1">더 어렵게</button></div>';
function levels(set) { let lv = store.lv; const go = (n) => { lv = store.lv = n; save(); $("#lv").textContent = LEVELS[n]; $("#lv").dataset.n = n; $('[data-lv="-1"]').disabled = n === 0; $('[data-lv="1"]').disabled = n === 2; set(n); }; $$("[data-lv]").forEach((b) => { b.onclick = () => go(lv + Number(b.dataset.lv)); }); go(lv); }

/** 고르기 물음: 맞을 때까지. hint(고른 것, 틀린 횟수) → 도움말, tryOut → 고른 대로 먼저 해 본다 */
function choose(html, list, right, { hint = () => "", hero = () => {}, tryOut = null, any = false, cols = "" } = {}) {
  return new Promise((ok) => {
    const p = $("#panel"), at = view; p.innerHTML = `${html}<div class="picks ${cols}">${list.map((o) => `<button type="button" class="pick" data-id="${o.id}">${o.pic || ""}<span>${o.text}</span></button>`).join("")}</div><p class="note" role="status"></p>`; const note = $(".note", p); let miss = 0, busy = false;
    $(".picks", p).onclick = async (e) => {
      const b = e.target.closest("[data-id]"); if (!b || busy) return; const id = b.dataset.id; busy = true; $$(".pick", p).forEach((x) => x.classList.remove("is-now")); b.classList.add("is-now"); if (tryOut) { note.textContent = ""; await tryOut(id); if (at !== view) return; }
      if (any || id === right) { snd.ok(); if (!any) burst(b); b.classList.add("is-ok"); hero("happy", "jump"); await later(any ? 500 : 900); return at === view && ok(id); }
      miss++; snd.no(); hero("oops", "shake"); b.classList.add("is-no"); note.className = "note is-no"; note.textContent = nb(hint(id, miss)); busy = false;
    };
  });
}
const toolPics = () => tools().kinds.map((k) => ({ id: k, text: tools().names[k], pic: raySvg(k, {}) })), outcomePics = () => tools().kinds.map((k) => ({ id: k, text: tools().outs[k], pic: raySvg(k, { rays: true }) }));
/** 미션 3단계에서 고르는 것: 거울 셋 또는 물건 셋. 물건은 둥글고 물이 든 것만 빛을 모은다 */
const missionPics = () => (caseNow().picks ? caseNow().picks.map(([id, text, obj]) => ({ id, text, obj, kind: id === "round" ? "l-convex" : "l-flat", pic: raySvg(id === "round" ? "l-convex" : "l-flat", { obj }) })) : toolPics().map((p) => ({ ...p, kind: p.id })));

/* 온도계 */
const thermo = (goal) => { const top = Math.max(120, goal + 30); return `<div class="thermo" style="--goal:${((goal - 10) / (top - 10)) * 100}%" data-top="${top}"><div class="tube"><i></i><b class="mark"></b></div><p><output>${O.ROOM}도</output><span>${goal}도에서 녹아요</span></p></div>`; };
const setTemp = (t, goal) => { const el = $(".thermo"); if (!el) return; const top = Number(el.dataset.top); $("i", el).style.transform = `scaleY(${Math.min(1, (t - 10) / (top - 10))})`; $("output", el).textContent = `${t}도`; el.classList.toggle("is-hot", t >= goal); };

/** 초점 실험: 자물쇠 자리(pos) · 거울 굽힘이나 렌즈 두께(bend) · 켠 조각이나 연 칸(tiles)을 움직여 goal 도를 넘긴다. obj = 렌즈 자리에 놓는 물건 */
function focusLab(L, { f, at: pos0, rays, goal, lock = "choco", ctl = ["pos"], head = "", hero, need = null, text = "", obj = null }) {
  return new Promise((ok) => {
    const p = $("#panel"), here = view; const S = tools(), T = words(), dir = S.dir, near = obj ? 2 : 1, auto = !ctl.includes("tiles"); let f1 = f, pos = pos0, n = rays, busy = false, done = false, t = O.ROOM, drawn = "";
    const change = () => { const id = `${f1}|${n}`; if (id !== drawn) { drawn = id; L.setMirror(S.main, f1, auto ? 16 : n, { obj, gate: !auto }); } L.setTarget(dir * pos); };
    L.setBoard(null); L.setLock(lock); change();
    const slider = (id, name, min, max, step, v, a, b) => `<label class="dial"><span>${name}</span><input type="range" data-c="${id}" min="${min}" max="${max}" step="${step}" value="${v}"><small><em>${a}</em><em>${b}</em></small></label>`;
    p.innerHTML = `${head}${thermo(goal)}<div class="dials">${ctl.includes("pos") ? slider("pos", "자물쇠 옮기기", dir < 0 ? -4.5 : near, dir < 0 ? -1 : 4.5, 0.5, dir * pos, ...T.move) : ""}${ctl.includes("bend") ? slider("bend", T.bend[0], -4, -1.5, 0.5, -f1, T.bend[1], T.bend[2]) : ""}</div>${ctl.includes("tiles") ? `<div class="shoot"><div class="count"><button type="button" class="btn" data-d="-1" aria-label="한 ${T.unit} 빼기">−</button><output class="num">${n}${T.unit}</output><button type="button" class="btn" data-d="1" aria-label="한 ${T.unit} 더하기">+</button></div><button type="button" class="btn is-main" data-fire>빛 보내기</button></div>` : ""}<p class="note" role="status"></p>`;
    const note = $(".note", p), ysOf = () => (n === 8 && auto ? O.rayYs(8, S.half) : O.rayYs(16, S.half).sort((a, b) => Math.abs(a) - Math.abs(b)).slice(0, n));
    const measure = () => O.heat(O.hits(S.main, f1, ysOf(), dir * pos, 0, S.r));
    async function run(sec) { t = measure(); L.setHeat((t - O.ROOM) / (goal - O.ROOM)); setTemp(t, goal); await L.shine({ n, at: dir * pos, sec, gated: !auto }); }
    async function judge() {
      if (done || here !== view) return; if (t < goal) { note.className = "note"; note.textContent = text || (t > O.ROOM + 24 ? `${t}도예요. 조금만 더 모으면 돼요.` : `${t}도예요. 빛이 자물쇠를 비켜 가요.`); return; }
      if (need !== null && n > need) { note.className = "note is-no"; note.textContent = `녹을 만큼 뜨거워요. 그런데 ${n}${T.fewer}`; snd.no(); return; }
      done = true; L.onDrag = null; $$("input, button", p).forEach((x) => { x.disabled = true; }); snd.sizzle(); hero("happy", ""); await L.tween(1.6, (k) => L.meltLock(k)); if (here !== view) return; snd.ok(); burst($(".thermo")); await later(900); if (here === view) ok(t);
    }
    $$("input[data-c]", p).forEach((r) => { r.oninput = () => { if (done) return; const v = Number(r.value); if (r.dataset.c === "pos") pos = dir * v; else f1 = -v; change(); if (auto) run(0); else { L.dark(); setTemp(O.ROOM, goal); L.setHeat(0); } }; r.onchange = () => { if (auto) judge(); }; });
    if (ctl.includes("pos")) L.onDrag = (bx, s) => { if (done) return; if (s === "up") { if (auto) judge(); return; } const v = Math.min(4.5, Math.max(near, Math.round(dir * bx * 2) / 2)); if (v === pos) return; pos = v; $('[data-c="pos"]', p).value = dir * v; change(); if (auto) run(0); else { L.dark(); setTemp(O.ROOM, goal); } };
    if (!auto) { const num = $(".num", p); $$("[data-d]", p).forEach((b) => { b.onclick = () => { if (busy || done) return; n = Math.max(0, Math.min(16, n + Number(b.dataset.d))); snd.tap(); num.textContent = `${n}${T.unit}`; change(); L.dark(); L.setHeat(0); setTemp(O.ROOM, goal); note.textContent = ""; }; }); $("[data-fire]", p).onclick = async () => { if (busy || done) return; busy = true; snd.beam(); await run(0.9); busy = false; if (here !== view) return; if (t < goal && !text) { note.className = "note"; note.textContent = n ? `${t}도까지 올랐어요. ${goal}도가 되려면 빛이 더 모여야 해요.` : T.on; if (measure() === O.ROOM && n) note.textContent = "빛이 자물쇠를 비켜 가요. 초점부터 맞춰요."; return; } judge(); }; }
    else { snd.beam(); run(0.9); } setTemp(auto ? measure() : O.ROOM, goal);
    if (isTest) window.__sci = { need: () => ({ f: f1, pos, n, goal, ctl }), set: async (o) => { if ("pos" in o) pos = o.pos; if ("f" in o) f1 = o.f; if ("n" in o) n = o.n; change(); await run(0); await judge(); } };
  });
}

/** 빛 튕기기 한 판. 바로(live)면 거울을 돌릴 때마다 빛이 따라오고, 아니면 다 돌린 뒤 「빛 보내기」 */
function bounceLab(L, q, { head = "", live = true, hero }) {
  return new Promise((ok) => {
    const p = $("#panel"), here = view, set = q.mirrors.map((m) => m.m); let busy = false, done = false, shots = 0; L.setBoard(q);
    p.innerHTML = `${head}<div class="paper sum2 tip">거울을 눌러 돌려요</div>${live ? "" : '<button type="button" class="btn is-main" data-fire>빛 보내기</button>'}<p class="note" role="status"></p>`; const note = $(".note", p);
    async function fire(sec) { const r = await L.fire(set, sec); if (here !== view || done) return; if (r.lit) { done = true; snd.ok(); burst($(".tip") || p); hero("happy", "jump"); await later(1000); if (here === view) ok(shots); return; } if (!live || shots) note.textContent = r.end === "crate" ? "나무 상자에 막혔어요. 다른 길로 보내 봐요." : r.end === "loop" ? "빛이 거울 사이를 뱅뱅 돌아요." : "빛이 판 밖으로 나갔어요. 마지막 거울부터 살펴봐요."; }
    tap = async (i, j) => { if (busy || done) return; const k = q.mirrors.findIndex((m) => m.x === i && m.y === j); if (k < 0) return; busy = true; set[k] = 1 - set[k]; snd.turn(); note.textContent = ""; L.dark(); await L.spin(k, set[k]); busy = false; if (live && here === view) { shots++; await fire(0.45); } };
    if (!live) $("[data-fire]", p).onclick = async () => { if (busy || done) return; busy = true; shots++; snd.beam(); await fire(0.9); busy = false; if (!done) snd.no(); }; else fire(0.8);
    if (isTest) window.__sci = { q, set, tap: (k) => tap(q.mirrors[k].x, q.mirrors[k].y), fire: () => $("[data-fire]", p)?.click() };
  });
}

/** 물속으로 꺾기 한 판. 손전등을 옮기거나(lamp) 물 높이를 바꿔(water) 빛을 보석까지 보낸다. live면 움직일 때마다 빛이 따라온다 */
function bendLab(L, q, { head = "", live = true, hero }) {
  return new Promise((ok) => {
    const p = $("#panel"), here = view, lamp = q.ctl === "lamp", max = (lamp ? O.SPOTS : O.DEPTHS).length - 1; let v = q.start, busy = false, done = false; const now = () => (lamp ? { a: q.a, d: q.d, lamp: O.SPOTS[v] } : { a: q.a, d: O.DEPTHS[v], lamp: q.lamp }); L.setLock(null); L.setBoard(null); L.setTank(q);
    p.innerHTML = `${head}<label class="dial"><span>${lamp ? "손전등 옮기기" : "물 높이 바꾸기"}</span><input type="range" data-c="v" min="0" max="${max}" step="1" value="${v}"><small><em>${lamp ? "왼쪽" : "얕게"}</em><em>${lamp ? "오른쪽" : "깊게"}</em></small></label>${live ? "" : '<button type="button" class="btn is-main" data-fire>빛 보내기</button>'}<p class="note" role="status"></p>`; const note = $(".note", p), bar = $("input", p);
    async function send(sec) { const hit = O.diveHit(q, v); await L.plunge(now(), { lit: hit, sec }); if (here !== view || done) return; if (hit) { done = true; L.onDrag = null; $$("input, button", p).forEach((x) => { x.disabled = true; }); snd.ok(); burst($(".dial", p)); hero("happy", "jump"); await later(1000); if (here === view) ok(); return true; } note.textContent = O.diveAt(q, v).x < q.gem ? "빛이 보석의 왼쪽에 닿았어요." : "빛이 보석의 오른쪽에 닿았어요."; return false; }
    const move = async (k) => { if (done || busy || k === v) return; v = k; bar.value = v; note.textContent = ""; if (live) await L.plunge(now(), { sec: 0 }); else await L.plunge(now(), { fire: false }); }, drop = () => { if (live && !done && !busy) { busy = true; send(0.25).then(() => { busy = false; }); } };
    bar.oninput = () => move(Number(bar.value)); bar.onchange = drop; if (lamp) L.onDrag = (bx, s) => { if (s === "up") return drop(); move(Math.max(0, Math.min(max, Math.round(bx * 2)))); };
    if (live) L.plunge(now(), { sec: 0.8 }); else { L.plunge(now(), { fire: false }); $("[data-fire]", p).onclick = async () => { if (busy || done) return; busy = true; snd.beam(); if (!(await send(0.8))) { snd.no(); hero("oops", "shake"); } busy = false; }; }
    if (isTest) window.__sci = { q, set: async (k) => { v = k; bar.value = k; await send(0); } };
  });
}

const dotsOf = (i, n) => n < 2 ? "" : `<ol class="dots" aria-label="다섯 문제 가운데 ${i + 1}번째">${Array.from({ length: n }, (_, k) => `<li class="${k < i ? "is-done" : k === i ? "is-now" : ""}"><img src="./assets/fr-${roomOf(caseNow().m).friend}.webp" alt=""></li>`).join("")}</ol>`;
const TOOLS = { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, dots: dotsOf, shuffle: O.shuffle, view: () => view, key: (f) => { onKey = f; }, order: (...a) => order(...a), tone: hum }, LABS = { gravity: gravityLabs(TOOLS), fall: fallLabs(TOOLS), heat: heatLabs(TOOLS), sight: sightLabs(TOOLS) }, labs = () => LABS[caseNow().set], isGrav = () => has(caseNow().m) || Boolean(labs());   // 앞에서 보는 실험대(3번 저울 · 4번 승강기와 지구 둘레)

/* 실험 게임: 튜토리얼 → 다섯 문제 */
const gnav = (g) => [[`#/teach/${g.id}`, "튜토리얼"], [`#/play/${g.id}`, "연습"]];
/** 게임 주소로 바로 들어오면 그 게임이 있는 미션의 사건으로 바꾼다 */
const pickGame = (id) => { const g = gameById(id), m = missionOf(id); if (g && m !== caseNow().m) { setCase(store.mode = casesOf(m)[0].id); save(); } return g; };
async function teach(id) {
  const g = pickGame(id); if (!g) return games(); const T = words(), S = tools(), at = frame(g.name, { nav: gnav(g), back: ["#/games", "게임 고르기"] }), L = await stageOn(at); if (!L) return; const ok = () => at === view, hero = heroOf(L); L.lockUp(); L.setLock(null); L.view(id === "bend" || isGrav() ? "tank" : "bench", true); ready();
  if (isGrav()) await labs().teach(id, L, ok, hero);
  else if (id === "bounce") {
    const q = { w: 5, h: 4, start: 1, goal: [3, 3], mirrors: [{ x: 3, y: 1, m: 1 }], crates: [] }; L.setBoard({ ...q, mirrors: [], goal: [4, 0] }); say("a1"); await next("거울 놓기", paper("거울이 없으면 빛은 곧게 가요")); if (!ok()) return; say("a2"); await bounceLab(L, q, { hero }); if (!ok()) return; say("a3"); await next("거울 두 개로 해 보기", paper("오른쪽으로 가던 빛이 위로 튕겼어요")); if (!ok()) return; say("a4"); await bounceLab(L, { w: 5, h: 4, start: 0, goal: [4, 3], mirrors: [{ x: 2, y: 0, m: 1 }, { x: 2, y: 3, m: 1 }], crates: [[4, 1]] }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("거울 두 개로 빛을 두 번 꺾었어요"));
  } else if (id === "bend") {
    const q = { lv: 0, ctl: "lamp", a: 40, d: 1.9, start: 1, answer: 5, gem: O.dive({ a: 40, d: 1.9, lamp: 2.5 }).x }; L.setTank({ ...q, gem: null }); L.plunge({ a: 40, d: 1.9, lamp: 2.5 }, { sec: 1.2 }); snd.beam(); await say("p1"); if (!ok()) return; await next("손전등 옮겨 보기", paper("빛이 물 표면에서 꺾였어요")); if (!ok()) return; say("p2"); await bendLab(L, q, { hero }); if (!ok()) return; say("p3"); await next("물 높이 바꿔 보기", paper("곧게 가지 않고 아래로 조금 꺾여요")); if (!ok()) return; say("p4"); await bendLab(L, { lv: 2, ctl: "water", a: 60, lamp: 1, start: 0, answer: 3, gem: O.dive({ a: 60, d: O.DEPTHS[3], lamp: 1 }).x }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("물이 깊으면 빛이 더 일찍 꺾여요"));
  } else if (id === "shape" || id === "lens") {
    L.setMirror(S.kinds[0], 2); say(T.intro); await next("빛 보내기"); if (!ok()) return;
    for (const [k, l, t] of T.tut) { $("#panel").innerHTML = ""; L.setMirror(k, 2); snd.beam(); say(l); await L.shine({}); if (!ok()) return; await next(k === T.tut[2][0] ? "스스로 맞혀 보기" : T.tutNext, `<div class="paper">${raySvg(k, { rays: true, w: 190, h: 112 })}<p class="cap2">${t}</p></div>`); if (!ok()) return; }
  } else {
    L.setMirror(S.main, 2.5); say(T.focus); snd.beam(); await L.shine({}); if (!ok()) return; await next("초콜릿 놓아 보기", `<div class="paper">${raySvg(S.main, { rays: true, focus: true, w: 190, h: 112 })}<p class="cap2">빛이 모이는 점, 초점</p></div>`); if (!ok()) return; say("f2"); await focusLab(L, { f: 2.5, at: 4.5, rays: 8, goal: 100, hero }); if (!ok()) return; say("f3"); await next("스스로 해 보기", paper("빛 8줄기가 모두 모였어요<br>20 + 12 × 8 = 116도"));
  }
  if (!ok()) return; store.told[id] = true; save(); location.hash = `#/play/${id}`;
}
/** 문제 묶음 만들기 · 한 문제 풀기. 연습(다섯 문제)과 과학 섬의 미니게임(한 문제)이 같이 쓴다 */
const makeList = (id, lv, n, r) => { const S = tools(); return isGrav() ? labs().list(id, lv, n, r) : id === "bounce" ? Array.from({ length: n }, () => O.mirrorPuzzle(lv, r)) : id === "bend" ? Array.from({ length: n }, () => O.bendPuzzle(lv, r)) : id === "shape" || id === "lens" ? O.shapeQuiz(lv, n, r, S) : O.focusPuzzle(lv, n, r); };
async function solve(id, lv, q, L, i, n, ok, hero) {
  const T = words(), S = tools(), dots = n > 1 ? dotsOf(i, n) : "";
  if (isGrav()) await labs().one(id, lv, q, L, i, n, ok, hero);
  else if (id === "bounce") { quest(lv ? "빛을 <b>보석까지</b> 보내요. 거울을 모두 돌린 뒤 빛을 보내 봐요." : "빛을 <b>보석까지</b> 보내요."); await bounceLab(L, q, { head: dots, live: lv === 0, hero }); }
  else if (id === "bend") { quest(["빛이 물에서 꺾여요. 손전등을 옮겨 <b>보석까지</b> 보내요.", "빛이 어디로 꺾일지 <b>먼저 생각하고</b>, 손전등을 옮긴 뒤 빛을 보내 봐요.", "손전등은 움직이지 않아요. <b>물 높이</b>를 바꿔서 빛을 보석까지 보내요."][lv]); await bendLab(L, q, { head: dots, live: lv === 0, hero }); if (!ok()) return; await later(300); }
  else if (id === "shape" || id === "lens") {
    L.setLock(null); L.setBoard(null); L.dark();
    if (q.type === "see") { L.setMirror(q.a, q.f); quest(T.see); await choose(dots, outcomePics(), q.a, { hero, cols: "is-3", hint: () => T.seeHint }); if (!ok()) return; snd.beam(); await L.shine({}); }
    else if (q.type === "guess") { L.setMirror("hidden"); snd.beam(); quest(T.guess); $("#panel").innerHTML = dots; await L.shineAs(q.a, q.f); if (!ok()) return; await choose(dots, toolPics(), q.a, { hero, cols: "is-3", hint: () => "빛이 한 점에 모였나요, 넓게 퍼졌나요, 나란한가요?" }); if (!ok()) return; L.setMirror(q.a, q.f); }
    else { L.setMirror(null); quest(`<b>${q.t}</b>${T.job}`); await choose(dots, toolPics(), q.a, { hero, cols: "is-3", hint: (x) => `${jo2(S.names[x], "은/는")} 빛을 ${T.did[x]}. 무엇이 필요한지 떠올려 봐요.` }); if (!ok()) return; L.setMirror(q.a, 2); snd.beam(); say(q.why); await L.shine({}); }
    if (!ok()) return; await later(900);
  } else {
    quest(lv < 2 ? T.play[lv] : `${T.play[2]}<b>${q.goal}도</b>${T.ask}`);
    await focusLab(L, { f: q.f, at: q.at, rays: q.rays, goal: q.goal, ctl: [["pos"], ["bend"], ["tiles"]][lv], head: dots, hero, need: lv === 2 ? q.min : null, lock: q.goal > 60 ? "wax" : "choco" });
  }
}
async function play(id) {
  const g = pickGame(id); if (!g) return games(); store.told[id] = true; const GAMES = gamesOf(caseNow().m), at = frame(g.name, { nav: gnav(g), step: 1, back: ["#/games", "게임 고르기"], side: levelHtml }), L = await stageOn(at); if (!L) return; const hero = heroOf(L); L.lockUp(); L.view(id === "bend" || isGrav() ? "tank" : "bench", true); ready(); let turn = 0, first = true;
  const run = async (lv) => {
    const mine = ++turn, ok = () => at === view && mine === turn, keepRun = (store.run ||= {}), old = first && keepRun[id]?.lv === lv ? keepRun[id] : null, seed = old?.seed || ((Math.random() * 1e9) | 0) + 1, r = O.rng(seed), n = 5, list = makeList(id, lv, n, r); $(".level").hidden = false; say(first ? "h1" : g.trick); L.lockUp();
    for (let i = old ? Math.min(n - 1, old.i) : 0; i < n; i++) {
      const q = list[i]; keepRun[id] = { lv, seed, i, c: caseNow().id, t: Date.now() }; if (!i) delete keepRun[id]; save(); hero(""); if (!first && i) say(g.trick); first = false; if (isTest) window.__sciN = i;
      await solve(id, lv, q, L, i, n, ok, hero);
      if (!ok()) return;
    }
    const s = (store.games[id] ||= [0, 0, 0]); s[lv] = 1; delete keepRun[id]; save(); quest(""); snd.win(); say("h2"); $(".level").hidden = true; const k = GAMES[GAMES.indexOf(g) + 1], p = $("#panel");
    p.innerHTML = `<div class="paper prize"><span class="seal">${stamp()}</span><p>${LEVELS[lv]} 도장을 받았어요.</p></div>${lv < 2 ? '<button type="button" class="btn is-main" data-up>더 어렵게 풀기</button>' : ""}<button type="button" class="btn" data-more>한 번 더 풀기</button><a class="btn" href="${k ? `#/${store.told[k.id] ? "play" : "teach"}/${k.id}` : "#/mission"}">${k ? `다음 게임, ${k.name}` : "미션 하러 가기"}</a><a class="link help" href="./sheet.html?case=${caseNow().id}&t=${id}&lv=${lv}">학습지로 더 풀기</a>`; snd.stamp();
    $("[data-more]", p).onclick = () => run(lv); if ($("[data-up]", p)) $("[data-up]", p).onclick = () => $('[data-lv="1"]').click();
  };
  { const o = store.run?.[id]; if (o) store.lv = o.lv; } levels(run);
}

/* 미션 */
const rail = (k, memo) => `<ol class="rail">${caseNow().rail.map((t, i) => `<li class="${i < k ? "is-done" : i === k ? "is-now" : ""}"><b>${i + 1}</b><span>${t}</span>${i < k && memo[i] ? `<em>${memo[i]}</em>` : ""}</li>`).join("")}</ol>`;
async function mission() {
  const C = caseNow(), SUSPECTS = C.suspects, WHY = C.why, TRAP = C.trap, T = words(), S = tools(), at = frame(C.title, { side: levelHtml }), L = await stageOn(at); if (!L) return; const hero = heroOf(L); ready(); let turn = 0, resume = false; const all = (store.mis ||= {}), saved = () => all[C.id], drop = () => { delete all[C.id]; save(); };
  const run = async (lv) => {
    const had = resume ? saved() : null; resume = false; const mis = { at: had?.at || 0, keep(k) { this.at = k; all[C.id] = { lv, at: k, memo: [...memo], guess, t: Date.now() }; save(); } };
    const mine = ++turn, ok = () => at === view && mine === turn, r = O.rng((Math.random() * 1e9) | 0), lock = LOCKS[lv], memo = [...(had?.memo || [])]; let guess = had?.guess; L.lockUp(); L.setMirror(null); L.setLock(lock.id); L.setTarget(L.home); L.view("room", true); if (isGrav()) { L.setLock(L.lockKind); L.hangLock(); L.render(); } $(".level").hidden = false;
    // 1 예상
    if (mis.at < 1) { say("m1"); quest(C.quest); guess = await choose(rail(0, memo), SUSPECTS, "", { any: true, cols: "is-1", hero: () => {} }); if (!ok()) return; memo[0] = SUSPECTS.find((s) => s.id === guess).memo; mis.keep(1); }
    // 2~4 저울 자물쇠(3번 미션)
    $(".level").hidden = true; if (mis.at >= 4) { /* 이유 찾기부터 */ } else if (isGrav()) { if (!(await labs().steps(lv, L, { rail, memo, ok, hero, r, C, mis }))) return; mis.keep(4); } else {
    // 2 그냥 햇빛
    L.view("bench"); if (mis.at < 2) { say("m2"); quest(`<b>${lock.name}</b>는 ${lock.goal}도에서 녹아요.`); await next("햇빛 비추기", rail(1, memo) + thermo(lock.goal)); if (!ok()) return; $("#panel").innerHTML = rail(1, memo) + thermo(lock.goal); snd.beam(); await L.shine({ direct: true, at: L.home }); if (!ok()) return; setTemp(O.heat(1), lock.goal); L.setHeat(0.12); hero("oops", "shake"); say("m3"); memo[1] = `${O.heat(1)}도`; await next(C.tools, rail(1, memo) + thermo(lock.goal)); if (!ok()) return; setTemp(O.heat(1), lock.goal); mis.keep(2); }
    // 3 거울 고르기
    L.setHeat(0); L.dark(); const list = missionPics(), good = list.find((p) => p.kind === S.main), obj = good.obj || null; if (mis.at < 3) { say("m4"); quest(C.ask3); await choose(rail(2, memo), O.shuffle(r, list), good.id, { hero, cols: "is-3", tryOut: async (id) => { const p = list.find((x) => x.id === id); L.setMirror(p.kind, Math.abs(L.home), 16, { obj: p.obj }); snd.beam(); await L.shine({ at: p === good ? L.home : null }); }, hint: (id) => T.miss[id] }); if (!ok()) return; memo[2] = obj ? C.suspects.find((x) => x.id === "glass").memo : S.names[S.main]; mis.keep(3); } else L.setMirror(good.kind, Math.abs(L.home), 16, { obj });
    // 4 초점 맞추기
    const box = obj && lv !== 1 ? obj : null, fs = box ? [2.5, 3, 3.5] : [1.5, 2, 3, 3.5], f = fs[Math.floor(r() * fs.length)], far = (box ? [2, 4.5, 4] : [1, 4.5, 4, 3.5]).filter((v) => Math.abs(v - f) >= 1 && !O.hits(S.main, f, O.rayYs(8, S.half), S.dir * v, 0, S.r)), pos = far[Math.floor(r() * far.length)] ?? 4.5; say("m5"); quest([`${jo2(lock.name, "을/를")} 끌어서 <b>빛이 모이는 곳</b>에 놓아요.`, `${T.both} ${lock.goal}도를 넘겨요.`, `<b>${lock.goal}도</b>까지 올려야 해요. ${T.some}`][lv]);
    const t = await focusLab(L, { f, at: lv === 1 ? 4.5 : pos, rays: lv === 2 ? 4 : 8, goal: lock.goal, lock: lock.id, ctl: [["pos"], ["pos", "bend"], ["pos", "tiles"]][lv], head: rail(3, memo), hero, obj: box }); if (!ok()) return; memo[3] = `${t}도`; await say("m6"); if (!ok()) return; mis.keep(4);
    }
    // 5 이유 찾기
    L.setHeat(0); L.dark(); say("m7"); quest(lv ? "일어난 차례대로 눌러요. <b>맞지 않는 말</b>도 섞여 있어요." : "<b>일어난 차례대로</b> 눌러요."); await order(rail(4, memo), WHY, O.shuffle(r, [...WHY, ...TRAP.slice(0, lv)]), hero); if (!ok()) return;
    drop(); $(".level").hidden = true; quest(""); $("#panel").innerHTML = `<div class="sam">${an("teach")}<p>안쌤이 정리해 줄게요</p></div><ol class="recap">${WHY.map((t) => `<li>${t}</li>`).join("")}</ol>`; const told = say("m8"); await L.scene("truth", isGrav() ? snd.gem : snd.sizzle); await Promise.race([told, later(9000)]); if (!ok()) return; await later(500); if (ok()) finish(lv, guess);
  };
  /* 하던 미션이 있으면 그 단계부터 */
  const old = saved(); if (old && old.at) { store.lv = old.lv; $(".level").hidden = true; quest(""); $("#say").textContent = "하던 미션이 있어요. 이어서 할까요?"; const go = await new Promise((y) => { $("#panel").innerHTML = `${rail(old.at, old.memo)}<button type="button" class="btn is-main" data-on>이어서 하기</button><button type="button" class="btn" data-new>처음부터 하기</button>`; $("[data-on]").onclick = () => { snd.tap(); y(true); }; $("[data-new]").onclick = () => { snd.tap(); y(false); }; onKey = () => { onKey = null; y(true); }; }); onKey = null; if (at !== view) return; if (!go) { drop(); } else resume = true; }
  levels(run); if (isTest) window.__mission = { WHY };
}
/** 이유 카드를 차례대로 누른다 */
function order(head, right, cards, hero) {
  return new Promise((ok) => {
    const p = $("#panel"), at = view; let k = 0; p.innerHTML = `${head}<div class="picks is-1 is-order">${cards.map((c) => `<button type="button" class="pick" data-id="${esc(c)}"><b></b><span>${c}</span></button>`).join("")}</div><p class="note" role="status"></p>`; const note = $(".note", p);
    $(".picks", p).onclick = async (e) => { const b = e.target.closest("[data-id]"); if (!b || b.disabled || k >= right.length) return; if (b.dataset.id !== right[k]) { snd.no(); hero("oops", "shake"); b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); note.className = "note is-no"; note.textContent = right.includes(b.dataset.id) ? "그 일은 조금 뒤에 일어나요." : "실험에서 본 것과 달라요."; return; } snd.gem(); k++; $("b", b).textContent = k; b.classList.add("is-ok"); b.disabled = true; note.className = "note"; note.textContent = k < right.length ? `${k}번 다음에는 무슨 일이 일어났을까요?` : ""; if (k < right.length) return; snd.ok(); burst(b); hero("happy", "jump"); await later(1100); if (at === view) ok(); };
  });
}

/* 마지막: 문이 열린다. 도장 팡팡 · 안쌤의 풀이 · 자랑하기 */
async function finish(lv, guess) {
  stamps()[lv] = 1; save(); const at = show('<div class="home is-end"><div class="lab is-full"></div><button type="button" class="stamps" aria-label="도장 찍기" hidden></button><div class="end" hidden></div></div>'), L = await stageOn(at); if (!L) return; ready();
  await L.openDoor((c) => ({ click: snd.bolt, open: snd.door, end: snd.win })[c]?.()); if (at !== view) return; const pad = $(".stamps"), end = $(".end"); pad.hidden = end.hidden = false; end.innerHTML = "<h2>문이 열렸어요!</h2><p>화면을 눌러 도장을 찍어요.</p>"; talk.play("e1"); let hits = 0;
  pad.onclick = (e) => {
    if (hits >= 12) return; const r = pad.getBoundingClientRect(), key = !e.clientX && !e.clientY, el = document.createElement("span"); el.className = "stamp"; el.style.left = `${key ? r.width * (0.3 + 0.4 * ((hits * 0.37) % 1)) : e.clientX - r.left}px`; el.style.top = `${key ? r.height * 0.35 : e.clientY - r.top}px`; el.style.rotate = `${((hits * 47) % 40) - 20}deg`; el.innerHTML = stamp(); pad.append(el); setTimeout(() => { snd.stamp(); navigator.vibrate?.(25); $(".home")?.classList.remove("is-hit"); void app.offsetWidth; $(".home")?.classList.add("is-hit"); L.play("jump"); }, calm ? 0 : 200);
    if (hits++) return; setTimeout(() => at === view && talk.play("e2"), 500);
    end.innerHTML = `<h2>팡! ${LEVELS[lv]} 도장을 찍었어요</h2><p>${guess === "glass" ? "처음 생각이 딱 맞았어요!" : "처음 생각을 실험으로 고쳤어요. 그게 과학이에요!"}</p><div class="end-go"><button type="button" class="btn is-main" data-share>부모님께 자랑하기</button>${lv < 2 ? '<button type="button" class="btn" data-up>더 어렵게 풀기</button>' : '<a class="btn" href="#/games">실험 게임 하러 가기</a>'}</div><div class="cover-links"><button type="button" class="link" data-why>안쌤의 풀이</button><a class="link" href="./sheet.html?case=${caseNow().id}&t=report&lv=${lv}">사건 보고서 쓰기</a><a class="link" href="#/chapter">챕터로</a></div>`;
    $("[data-share]").onclick = () => share(); $("[data-why]").onclick = why; if ($("[data-up]")) $("[data-up]").onclick = () => { store.lv = lv + 1; save(); location.hash === "#/mission" ? mission() : (location.hash = "#/mission"); };
  };
}
function why() {
  const C = caseNow();
  dialog.innerHTML = `<div class="why">${an("great", "is-talk")}<div><h2>안쌤의 풀이</h2>${isGrav() ? labs().why() : raySvg(tools().main, { rays: true, focus: true, w: 210, h: 118, obj: caseNow().picks?.[0][2] })}<ol>${C.explain.map((t) => `<li>${nb(t)}</li>`).join("")}</ol>${C.same ? `<p class="same">${C.same}</p>` : ""}<p class="more"><b>더 생각하기</b> ${C.more}</p><button type="button" class="btn" data-a>생각했어요, 답 보기</button><p class="ans" hidden>${C.answer}</p></div></div><div class="dlg-go"><button type="button" class="btn is-main" data-x>닫기</button></div>`; dialog.showModal();
  const done = () => !dialog.open || !$(".why", dialog), li = [...dialog.querySelectorAll("ol li:nth-child(1), ol li:nth-child(3), .same")], sam = $(".anssaem", dialog); (async () => { for (const [i, id] of ["w1", "w2", ...(C.same ? ["w3"] : [])].entries()) { if (done()) return; li.forEach((x, k) => x.classList.toggle("is-on", k === i)); await talk.play(id); } li.forEach((x) => x.classList.remove("is-on")); sam.classList.remove("is-talk"); })();
  $("[data-a]", dialog).onclick = (e) => { e.target.hidden = true; $(".ans", dialog).hidden = false; talk.play("w4"); }; $("[data-x]", dialog).onclick = () => dialog.close(); dialog.onclose = () => talk.stop();
}

/* 부모님께 자랑하기 */
async function drawCard(cv, name) {
  const x = cv.getContext("2d"), f = (w, s) => `${w} ${s}px "Pretendard Escape", Pretendard, sans-serif`, big = (s) => `400 ${s}px "Black Han Sans Escape", "Pretendard Escape", sans-serif`; await document.fonts.load(big(60), "가").catch(() => {}); cv.width = 1080; cv.height = 1350; await document.fonts.load(f(700, 60), "가").catch(() => {});
  x.fillStyle = "#ffee00"; x.fillRect(0, 0, 1080, 1350); x.save(); x.beginPath(); x.rect(0, 0, 1080, 40); x.clip(); x.fillStyle = "#e8590c"; x.fillRect(0, 0, 1080, 40); x.fillStyle = "#0d0f12"; for (let i = -1; i < 16; i++) { x.beginPath(); x.moveTo(i * 80, 40); x.lineTo(i * 80 + 40, 40); x.lineTo(i * 80 + 80, 0); x.lineTo(i * 80 + 40, 0); x.fill(); } x.restore();
  x.fillStyle = "#0d0f12"; x.textAlign = "center"; x.font = f(700, 44); x.fillText("신나는 과학 방탈출", 540, 116); x.font = big(86); x.fillText(name ? `${name}, 사건을 풀었어요!` : "사건을 풀었어요!", 540, 224, 980); x.font = f(600, 46); x.fillText(caseNow().title, 540, 300, 980);
  const [ch, fr, s] = await Promise.all([img("./assets/ch-key-happy.webp"), img(`./assets/fr-${roomOf(caseNow().m).friend}.webp`), img(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(stamp("#d8301c"))}`)]); x.drawImage(ch, 180, 318, 470, 627); x.drawImage(fr, 610, 560, 330, 330); x.save(); x.translate(850, 440); x.rotate(-0.2); x.drawImage(s, -130, -130, 260, 260); x.restore();
  x.fillStyle = "#0d0f12"; x.beginPath(); x.roundRect(60, 950, 960, 330, 36); x.fill(); x.fillStyle = "#ffffff"; x.font = f(600, 42); x.fillText("엄마 아빠도 맞혀 보세요", 540, 1034, 880); x.fillStyle = "#ffee00"; x.font = big(60); x.fillText(caseNow().hook, 540, 1130, 880); x.fillStyle = "#ffd9b8"; x.font = f(600, 42); x.fillText(caseNow().ask, 540, 1216, 880); return cv;
}
async function share() {
  dialog.innerHTML = `<h2>부모님께 자랑하기</h2><label class="field">카드에 넣을 이름<input maxlength="8" value="${esc(store.name)}" placeholder="안 써도 돼요" autocomplete="off"></label><canvas class="share-pic" role="img" aria-label="자랑 카드 미리보기"></canvas><div class="dlg-go"><button type="button" class="btn is-main" data-send>카카오톡으로 보내기</button><button type="button" class="btn" data-save>그림으로 저장하기</button><button type="button" class="link" data-x style="justify-self:center">닫기</button><p class="note" role="status"></p></div>`; dialog.showModal();
  const cv = $("canvas", dialog), input = $("input", dialog), note = $(".note", dialog), draw = () => drawCard(cv, input.value.trim()), NAME = "과학방탈출-자랑카드.png"; await draw(); input.oninput = () => { store.name = input.value.trim(); save(); draw(); };
  const file = () => new Promise((ok) => cv.toBlob((b) => ok(new File([b], NAME, { type: "image/png" })), "image/png")), down = async () => { const a = document.createElement("a"); a.href = URL.createObjectURL(await file()); a.download = NAME; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  $("[data-send]", dialog).onclick = async () => { const d = { files: [await file()], text: `과학 방탈출 「${caseNow().title}」 사건을 풀었어요!` }; if (!navigator.canShare?.(d)) { await down(); note.textContent = "이 기기에는 공유 창이 없어요. 저장한 그림을 카카오톡에 붙여 보내 주세요."; return; } try { await navigator.share(d); } catch (e) { if (e.name !== "AbortError") note.textContent = "보내지 못했어요. 그림으로 저장해서 보내 주세요."; } };
  $("[data-save]", dialog).onclick = async () => { await down(); note.textContent = "그림을 저장했어요."; }; $("[data-x]", dialog).onclick = () => dialog.close();
}

const ROUTES = { cases, story, chapter, games, rooms, mission, teach, play, island: ISLE.menu, party: ISLE.party };
function route() { if (dialog.open) dialog.close(); const [, a, b] = location.hash.split("/"); (ROUTES[a] || home)(b); }
addEventListener("hashchange", route); route();
