// 과학 섬: 처음 화면(방 셋) · 주사위 탐험(이야기 → 차례마다 주사위 → 갈림길 → 칸의 일 → 등대에서 범인 찾기). 규칙은 party.js, 문제는 quiz.js, 무대는 island3d.js.
// 상태는 한 걸음마다 store.party에 저장한다. 새로 고치거나 나갔다 와도 그 자리, 그 문제에서 이어진다.
import * as P from "./party.js?v=7";
import { askOne, puzzleOne } from "./quiz.js?v=7";
import { ROOMS, OPEN, gamesOf, gameById } from "./units.js?v=7";
import { CASES } from "./cases.js?v=7";
import { stamp } from "../number-escape/art.js?v=6";
const LV = ["쉬움", "보통", "어려움"], GEM = "../number-escape/assets/gem-0.webp?v=6", FACE = { key: "./assets/ch-key.webp", sunny: "./assets/fr-sunny.webp", bubble: "./assets/fr-bubble.webp", sprout: "./assets/fr-sprout.webp" };
const LABS = Array.from({ length: OPEN.energy }, (_, i) => gamesOf(i + 1)).flat().map((g) => g.id), keyPic = (z, on) => `<i class="shard is-${z} ${on ? "is-on" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${{ energy: "M8 4a6 6 0 1 0 5.6 8H15V8h-1.4A6 6 0 0 0 8 4zm0 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z", matter: "M4 9h16v5H4z", earth: "M4 8h16v8h-4v-3h-3v3H9v-3H4z" }[z]}"/></svg></i>`;
export function island(h) {
  const { app, dialog, $, $$, esc, show, later, calm, store, save, snd, burst, talk, speaker, line, mini, isTest, view, setKey, stopLab } = h; let isle = null, tapZone = () => {};
  const jo = (w, pair) => { const [a, b] = pair.split("/"), c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c % 28 ? a : b); };
  async function getIsle() { if (isle) return isle; await document.fonts.load('400 40px "Black Han Sans Escape"', "가?").catch(() => {}); const m = await import("./island3d.js?v=7"); return (isle ||= m.createIsland({ onFrame: pins })); }
  async function on(at) { let L; try { L = await getIsle(); } catch (e) { console.warn(e); const w = $(".wait"); if (w) w.textContent = "이 기기에서는 입체 섬을 열 수 없어요. 아래 단추로 들어가요."; return null; } if (at !== view()) return null; const b = $(".lab"); L.attach(b); b.classList.add("is-ready"); L.onTap((z) => tapZone(z)); talk.face((v, who) => { L.talk(v && who === "hero"); }); return L; }
  /** 방 이름표를 집 위에 붙여 둔다 */
  function pins(L) { for (const el of app.querySelectorAll("[data-pin]")) { const [x, y] = L.spot(el.dataset.pin), w = el.offsetWidth / 2 + 6; el.style.transform = `translate(${Math.min(innerWidth - w, Math.max(w, x))}px, ${y}px) translate(-50%, -100%)`; el.classList.add("is-on"); } }
  const count = () => Object.keys(CASES).filter((k) => (store[CASES[k].seal] || []).some(Boolean)).length;

  /* 처음 화면 */
  async function home() {
    const saved = P.valid(store.party) && !store.party.over, at = show(`<div class="home isle"><div class="lab is-full"><p class="wait">과학 섬으로 가는 중이에요</p></div><header class="logo"><p>안쌤과 함께하는 신나는</p><h1>과학 <em>방탈출</em></h1></header><div class="corner">${speaker()}</div>${ROOMS.map((r) => `<button type="button" class="pin is-${r.id}" data-pin="${r.id}"><b>${esc(r.name)} 방</b><span>${OPEN[r.id] ? `사건 ${OPEN[r.id] * 2}개, 푼 사건 ${count()}개` : "곧 열려요"}</span></button>`).join("")}<div class="dock"><button type="button" class="btn is-main" data-go>${saved ? "주사위 탐험 이어서 하기" : "주사위 탐험 하기"}</button><button type="button" class="btn" data-room>사건 풀러 가기</button></div></div>`);
    const go = (z) => { snd.tap(); location.hash = z === "light" || z === "die" ? "#/island" : OPEN[z] ? "#/cases" : `#/rooms/${z}`; }; $$("[data-pin]").forEach((b) => { b.onclick = () => go(b.dataset.pin); }); $("[data-go]").onclick = () => go("light"); $("[data-room]").onclick = () => go("energy"); tapZone = go;
    const L = await on(at); if (!L) return; stopLab(); L.lobby(); L.light(false); L.pad(0.1, 0.17); L.whole(0); L.token("key").play("jump");
  }

  /* 탐험 준비 */
  async function menu() {
    const S = P.valid(store.party) && !store.party.over ? store.party : null, set = { humans: 1, rounds: P.ROUNDS[0], lv: store.lv || 0 }, radio = (n, l, c) => `<div class="seg">${l.map(([v, t]) => `<label><input type="radio" name="${n}" value="${v}" ${v === c ? "checked" : ""}><span>${t}</span></label>`).join("")}</div>`;
    const at = show(`<div class="home isle"><div class="lab is-full"><p class="wait">과학 섬으로 가는 중이에요</p></div><div class="bar"><a class="link" href="#/">처음으로</a><h1>주사위 탐험</h1>${speaker()}</div><section class="setup">${S ? `<h2>하던 탐험이 있어요</h2><p class="lead">${S.rounds}번 가운데 ${Math.min(S.round, S.rounds)}번째 차례예요.</p><div class="hud is-still">${chips(S)}</div><button type="button" class="btn is-main" data-cont>이어서 하기</button><button type="button" class="btn" data-new>새로 시작하기</button>` : setup()}</section></div>`);
    function setup() { return `<h2>사라진 등대 열쇠</h2><p class="lead">주사위를 굴려 섬을 돌면서 열쇠 조각과 단서를 모아요.</p><fieldset><legend>몇 명이 할까요?</legend>${radio("humans", [[1, "혼자"], [2, "둘"], [3, "셋"], [4, "넷"]], set.humans)}<p class="tiny" data-tip>번쩍이와 보글이가 함께 뛰어요</p></fieldset><fieldset><legend>주사위를 몇 번씩 굴릴까요?</legend>${radio("rounds", [[P.ROUNDS[0], `짧게 ${P.ROUNDS[0]}번`], [P.ROUNDS[1], `길게 ${P.ROUNDS[1]}번`]], set.rounds)}</fieldset><fieldset><legend>문제</legend>${radio("lv", LV.map((t, i) => [i, t]), set.lv)}</fieldset><button type="button" class="btn is-main" data-start>탐험 시작하기</button>`; }
    const wire = () => { const s = $(".setup"); s.onchange = (e) => { set[e.target.name] = Number(e.target.value); const t = $("[data-tip]"); if (t) t.textContent = set.humans === 1 ? "번쩍이와 보글이가 함께 뛰어요" : "한 기기로 차례를 바꿔 가며 해요"; }; const b = $("[data-start]"); if (b) b.onclick = () => { store.party = P.newGame(set); store.lv = set.lv; save(); snd.tap(); location.hash = "#/party"; }; }; wire();
    if (S) { $("[data-cont]").onclick = () => { snd.tap(); location.hash = "#/party"; }; $("[data-new]").onclick = () => { snd.tap(); $(".setup").innerHTML = setup(); wire(); }; } tapZone = () => {};
    const L = await on(at); if (!L) return; stopLab(); L.lobby(); L.light(false); L.pad(0.08, innerWidth < 700 ? 0.5 : 0); L.whole(0); if (S) talk.play("v19");
  }

  /* 놀이 화면 */
  function chips(S) { return S.players.map((p, i) => `<div class="chip ${i === S.turn && !S.over ? "is-now" : ""}" data-chip="${i}"><img src="${FACE[p.face]}" alt=""><b>${esc(p.name)}</b><span class="pts"><img src="${GEM}" alt="포인트">${p.pts}</span><span class="shards" aria-label="열쇠 조각 ${p.keys.filter(Boolean).length}개">${P.ZONES.map((z, k) => keyPic(z, p.keys[k])).join("")}</span></div>`).join(""); }
  async function party() {
    const S = store.party; if (!P.valid(S)) { location.hash = "#/island"; return; }
    const at = show(`<div class="home isle is-play"><div class="lab is-full"><p class="wait">과학 섬으로 가는 중이에요</p></div><div class="hud">${chips(S)}</div><div class="corner"><span class="round"></span><button type="button" class="sound" data-clue>단서 보기</button>${speaker()}<a class="link" href="#/" aria-label="저장하고 나가기"><span class="long">저장하고&nbsp;</span>나가기</a></div><section class="card" hidden></section><div class="caption"><p id="cap" aria-live="polite"></p><div class="caption-foot" id="act"></div></div></div>`), L = await on(at); if (!L) return; stopLab();
    const ok = () => at === view(), cap = $("#cap"), act = $("#act"), card = $(".card"), me = () => P.now(S), fast = (p) => (p.cpu ? 0.24 : 0.36), keep = () => { store.party = S; save(); };
    const hud = () => { $(".hud").innerHTML = chips(S); $(".round").textContent = `차례 ${Math.min(S.round, S.rounds)} / ${S.rounds}`; }, tell = (t, voice) => { cap.textContent = voice ? line(voice) : t; if (voice) return talk.play(voice); talk.stop(); return Promise.resolve(); };
    const press = (label, cls = "is-main") => new Promise((ok2) => { act.innerHTML = `<button type="button" class="btn ${cls}" data-n>${label}</button>`; const go = () => { setKey(null); tapZone = () => {}; act.innerHTML = ""; snd.tap(); ok2(); }; $("[data-n]", act).onclick = go; tapZone = (z) => { if (z === "die") go(); }; setKey(go); });
    $("[data-clue]").onclick = () => { dialog.innerHTML = `<h2>모은 단서</h2>${clueCards()}${people(P.fits(S).length < 6)}<div class="dlg-go"><button type="button" class="btn is-main" data-x>닫기</button></div>`; dialog.className = "is-wide"; dialog.addEventListener("close", () => { dialog.className = ""; }, { once: true }); dialog.showModal(); dialog.scrollTop = 0; $("[data-x]", dialog).onclick = () => dialog.close(); };
    const clueCards = () => `<ol class="clues3">${P.ZONES.map((z, i) => `<li class="is-${z} ${S.clues[i] ? "is-on" : ""}"><b>${P.CLUES[z].head}</b><p>${S.clues[i] ? P.clueText(S, i) : `${P.ZNAME[z]}의 지킴이가 가지고 있어요.`}</p>${S.clues[i] ? `<small>${P.CLUES[z].hint}</small>` : ""}</li>`).join("")}</ol>`;
    const people = (cross = false, pick = false) => { const f = P.fits(S), tag = pick ? "button" : "div"; return `<div class="people">${S.case.people.map((p) => `<${tag} ${pick ? `type="button" data-who="${p.id}"` : ""} class="person ${cross && !pick && !f.includes(p) ? "is-out" : ""}"><img src="./assets/pp-${p.id}.webp?v=7" alt=""><b>${p.name}</b><span>옷에 ${P.TRAIT.powder[p.powder]}</span><span>${P.TRAIT.time[p.time]}에 섬에 옴</span><span>${P.TRAIT.load[p.load]}</span></${tag}>`).join("")}</div>`; };
    async function pay(p, n, why = "") { p.pts = Math.max(0, p.pts + n); keep(); hud(); const el = $(`[data-chip="${S.players.indexOf(p)}"]`); if (el) { el.classList.add("is-pop"); const f = document.createElement("em"); f.className = `gain ${n < 0 ? "is-minus" : ""}`; f.textContent = `${n > 0 ? "+" : "−"}${Math.abs(n)}`; el.append(f); } if (n > 0) snd.gem(); if (why) cap.textContent = why; await later(p.cpu ? 500 : 800); }

    /** 문제 카드 하나. 한 번만 고를 수 있고, 고른 뒤에는 이유를 보인다 */
    async function question(q, { zone, kind, p }) {
      card.className = `card is-${zone}`; card.hidden = false; $(".caption").hidden = true; card.innerHTML = `<header><img src="${FACE[{ energy: "sunny", matter: "bubble", earth: "sprout" }[zone]]}" alt=""><b>${P.KINDS[kind].n}</b><span>${esc(p.name)} 차례</span></header><p class="ask">${q.t}</p>${q.table ? `<table class="lab-table">${q.table.map((r, i) => `<tr>${r.map((c, k) => (i && k ? `<td>${c}</td>` : `<th>${c}</th>`)).join("")}</tr>`).join("")}</table>` : ""}${q.clue ? `<ul class="hints">${q.clue.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("")}</ul>` : ""}<div class="picks is-2">${q.list.map((x) => `<button type="button" class="pick" data-id="${esc(x)}"><span>${x}</span></button>`).join("")}</div><div class="after" hidden></div>`; if (isTest) window.__q = q;
      const got = await new Promise((ok2) => { $(".picks", card).onclick = (e) => { const b = e.target.closest("[data-id]"); if (!b || b.disabled) return; const good = b.dataset.id === q.a; $$(".pick", card).forEach((x) => { x.disabled = true; if (x.dataset.id === q.a) x.classList.add("is-ok"); }); if (!good) b.classList.add("is-no", "is-miss"); if (good) { snd.ok(); burst(b); } else snd.no(); const a = $(".after", card); a.hidden = false; a.innerHTML = `<p><b>${good ? "맞았어요!" : `답은 「${q.a}」예요.`}</b> ${q.why}</p><button type="button" class="btn is-main" data-n>계속하기</button>`; a.scrollIntoView({ block: "end" }); const go = () => { setKey(null); snd.tap(); ok2(good); }; $("[data-n]", a).onclick = go; setKey(go); }; }); if (!ok()) return got; card.hidden = true; $(".caption").hidden = false; return got;
    }
    async function guard(p, z) {
      const k = P.ZONES.indexOf(z); if (p.keys[k]) { await tell(`${P.ZNAME[z]}의 열쇠 조각은 이미 가지고 있어요.`); await later(700); return; } if (p.pts < P.COST) { await tell(`지킴이를 만났어요. 열쇠 조각을 받으려면 ${P.COST}포인트가 있어야 해요.`); await later(p.cpu ? 700 : 1500); return; }
      let yes = true; if (!p.cpu) { tell("", "v13"); act.innerHTML = `<button type="button" class="btn is-main" data-y>${P.COST}포인트 내기</button><button type="button" class="btn" data-no>그냥 지나가기</button>`; yes = await new Promise((r) => { $("[data-y]", act).onclick = () => r(true); $("[data-no]", act).onclick = () => r(false); }); act.innerHTML = ""; snd.tap(); } else { cap.textContent = `${jo(p.name, "이/가")} 지킴이를 만났어요.`; await later(600); } if (!yes || !ok()) return;
      p.keys[k] = 1; const fresh = !S.clues[k]; S.clues[k] = 1; await pay(p, -P.COST); if (!ok()) return; snd.win(); L.cheer(p.face); if (p.cpu) { cap.textContent = `${jo(p.name, "이/가")} 열쇠 조각을 찾았어요!${fresh ? " 단서는 모두 함께 봐요." : ""}`; await later(1400); } else await tell("", "v14"); if (fresh && ok()) { $("[data-clue]").classList.add("is-new"); if (!p.cpu) { $("[data-clue]").click(); await new Promise((r) => { dialog.onclose = () => { dialog.onclose = null; r(); }; }); } }
    }
    /** 한 칸 간다. 지나는 칸의 일(출발 · 등대 · 지킴이)도 여기서 */
    async function stepOne(p, r) {
      const n = P.NODES[p.at]; let to = n.next[0];
      if (n.next.length > 1) { if (p.cpu) to = n.next[Math.floor(r() * n.next.length)]; else { const names = n.id === "c" ? n.next.map((x) => P.ZNAME[P.NODES[x].zone]) : ["바깥 길", "등대 길"]; tell("", "v6"); await L.follow(p.face, 0.4); to = await new Promise((ok2) => { const go = (x) => { L.ways(); act.innerHTML = ""; snd.tap(); ok2(x); }; L.ways(n.id, n.next, go); act.innerHTML = n.next.map((x, i) => `<button type="button" class="btn way is-${"abc"[i]}" data-w="${x}">${names[i]}</button>`).join(""); $$("[data-w]", act).forEach((b) => { b.onclick = () => go(b.dataset.w); }); }); } } if (!ok()) return;
      p.at = to; S.pending.left--; keep(); snd.tap(); L.follow(p.face, 0.4); await L.hop(p.face, to, fast(p)); if (!ok()) return; const k = P.NODES[to]; if (k.kind === "start") { await pay(p, P.PAY.start, "출발 칸을 지나서 포인트를 받았어요."); } else if (k.kind === "light") { await pay(p, P.PAY.light, "등대에 들러서 포인트를 받았어요."); } else if (k.kind === "guard") await guard(p, k.zone);
    }
    async function slide(p, list) { for (const id of list) { p.at = id; keep(); L.follow(p.face, 0.3); await L.hop(p.face, id, 0.26); if (!ok()) return; } }
    /** 멈춘 칸의 일 */
    async function event(p) {
      const n = P.NODES[p.at], r = P.again(S, S.pending.seed), k = n.kind; if (["start", "light", "guard"].includes(k)) return;
      if (k === "ask" || k === "why") {
        const q = k === "ask" ? askOne(n.zone, S.lv, r, S.used) : puzzleOne(S.lv, r); if (p.cpu) { cap.textContent = `${jo(p.name, "이/가")} ${P.KINDS[k].n}를 풀고 있어요.`; await later(900); const good = r() < 0.6; if (!ok()) return; if (good) { L.cheer(p.face); await pay(p, P.PAY[k], `${jo(p.name, "이/가")} 문제를 맞혔어요!`); } else { L.sad(p.face); cap.textContent = `${jo(p.name, "이/가")} 아깝게 틀렸어요.`; await later(900); } return; }
        await tell("", k === "ask" ? "v7" : "v8"); if (!ok()) return; const good = await question(q, { zone: n.zone, kind: k, p }); if (!ok()) return; if (q.id) S.used.push(q.id); if (S.used.length > 40) S.used.splice(0, 20); S.pending = { type: "done" }; keep(); if (good) { L.cheer(p.face); await pay(p, P.PAY[k] + S.lv, `맞아요! ${P.PAY[k] + S.lv}포인트를 받았어요.`); } else { L.sad(p.face); await tell("", "v21"); } return;
      }
      if (k === "lab") {
        const id = LABS[Math.floor(r() * LABS.length)], name = gameById(id).name; if (p.cpu) { cap.textContent = `${jo(p.name, "이/가")} 실험 게임 「${name}」을 하고 있어요.`.replace(/」을/, `」${(name.charCodeAt(name.length - 1) - 0xac00) % 28 ? "을" : "를"}`); await later(1100); if (!ok()) return; if (r() < 0.6) { L.cheer(p.face); await pay(p, P.PAY.lab, `${jo(p.name, "이/가")} 실험에 성공했어요!`); } else { L.sad(p.face); cap.textContent = `${jo(p.name, "이/가")} 다음에 다시 하기로 했어요.`; await later(900); } return; }
        tell("", "v9"); await press(`「${name}」 하러 가기`); if (!ok()) return; const won = await mini(id, S.lv, S.seed + S.pending.seed, p.name); if (won === null) return "left"; S.pending = { type: "done" }; if (won) p.pts += P.PAY.lab; P.endTurn(S); keep(); S.back = won ? `${jo(p.name, "이/가")} 실험에 성공해서 ${P.PAY.lab}포인트를 받았어요!` : ""; party(); return "left";
      }
      if (k === "luck") {
        const gifts = [...P.LUCK].map((v) => [r(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); let i = 0; if (!p.cpu) { tell("", "v10"); act.innerHTML = [0, 1, 2].map((j) => `<button type="button" class="gift" data-g="${j}" aria-label="${j + 1}번 상자"><img src="../number-escape/assets/crate.webp?v=6" alt=""></button>`).join(""); i = await new Promise((ok2) => { $$("[data-g]", act).forEach((b) => { b.onclick = () => ok2(Number(b.dataset.g)); }); }); act.innerHTML = ""; snd.bolt(); } else { cap.textContent = `${jo(p.name, "이/가")} 행운 상자를 열어요.`; await later(700); } if (!ok()) return; const g = gifts[i]; S.pending = { type: "done" };
        if (g === "again") { S.pending = null; keep(); snd.win(); cap.textContent = "한 번 더 굴리기! 주사위를 다시 굴려요."; await later(1300); return "again"; } if (g === "all") { S.players.forEach((x) => { x.pts += 2; }); keep(); hud(); snd.win(); cap.textContent = "선물 꾸러미! 모두 2포인트씩 받았어요."; await later(1400); return; } L.cheer(p.face); await pay(p, g, `상자에서 ${g}포인트가 나왔어요!`); return;
      }
      tell("", k === "wind" ? "v11" : "v12"); snd.beam(); S.pending = { type: "done" }; const list = []; let c = p.at; for (let i = 0; i < 2; i++) { c = k === "wind" ? P.NODES[c].next[0] : P.back(c); list.push(c); } await slide(p, list); await later(500);
    }
    async function turn() {
      const p = me(); hud(); L.mark(p.face); L.pad(0.12, innerWidth < 700 ? 0.27 : 0.2); await L.follow(p.face, 0.7); if (!ok()) return;
      if (!S.pending) { L.ready(p.face); const t = `${p.name} 차례예요.`; if (p.cpu) { cap.textContent = t; act.innerHTML = ""; await later(700); } else { S.back ? (cap.textContent = `${S.back} 이제 ${t}`, delete S.back) : (cap.textContent = t, talk.play("v5")); await press("주사위 굴리기"); } if (!ok()) return; const n = 1 + Math.floor(P.dice(S)() * 6); S.pending = { type: "move", left: n, seed: S.step }; keep(); snd.rattle(); await L.roll(n); if (!ok()) return; snd.drop(); cap.textContent = `${n}칸 가요!`; await later(420); L.hideDie(); }
      const r = P.again(S, S.pending.seed + 7000 + S.pending.left); while (S.pending?.type === "move" && S.pending.left > 0) { await stepOne(p, r); if (!ok()) return; } if (S.pending.type === "move") { S.pending = { type: "event", seed: S.pending.seed }; keep(); }
      if (S.pending.type === "event") { const e = await event(p); if (!ok() || e === "left") return; if (e === "again") return true; } P.endTurn(S); keep(); return true;
    }

    /* 이야기 */
    async function intro() {
      L.lobby(); L.light(true); L.pad(0.06, 0.26); $(".hud").hidden = true; act.innerHTML = `<button type="button" class="btn" data-skip>건너뛰기</button>`; let skip = false; const stop = new Promise((r) => { $("[data-skip]").onclick = () => { skip = true; talk.stop(); r(); }; }), run = async (f) => { if (!skip && ok()) await Promise.race([f(), stop]); };
      await run(async () => { L.whole(0); L.look({ t: [0, 1.6, 0], d: [0.1, 0.7, 1], w: 15, h: 12 }, 4); await tell("", "v1"); }); await run(async () => { await L.look({ t: [0, 3, 0], d: [0, 0.35, 1], w: 7, h: 7 }, 1); snd.bolt(); L.light(false); await tell("", "v2"); }); await run(async () => { L.look({ t: [0, 0.5, 3], d: [0, 0.9, 1], w: 17, h: 15 }, 2.6); await tell("", "v3"); }); await run(() => tell("", "v4")); if (!ok()) return; S.intro = 1; keep(); $(".hud").hidden = false; act.innerHTML = "";
    }

    /* 마지막: 등대 앞에서 범인 찾기 → 순위 */
    async function last() {
      L.game(S.players.map((p) => ({ ...p, at: "c" }))); L.mark(null); L.pad(0.12, 0.25); await L.look({ t: [0, 1.6, 1.2], d: [0, 0.55, 1], w: 10, h: 8.6 }, 1); hud(); if (!S.found) {
        await tell("", "v15"); if (!ok()) return; const thief = S.case.people.find((p) => p.id === S.case.thief), left = P.fits(S), got = []; for (const p of S.players) { let who; if (p.cpu) who = left[Math.floor(P.again(S, 900 + S.players.indexOf(p))() * left.length)].id; else { card.className = "card is-last"; card.hidden = false; $(".caption").hidden = true; card.innerHTML = `<header><img src="${FACE[p.face]}" alt=""><b>누가 등대 열쇠를 가져갔을까요?</b><span>${esc(p.name)} 차례</span></header>${clueCards()}${people(false, true)}`; talk.play("v16"); card.scrollTop = 0; who = await new Promise((r) => { $$("[data-who]", card).forEach((b) => { b.onclick = () => r(b.dataset.who); }); }); snd.tap(); if (!ok()) return; } got.push(who === thief.id); }
        card.hidden = true; $(".caption").hidden = false; S.players.forEach((p, i) => { if (got[i]) p.pts += P.PAY.last; }); S.found = got; keep(); L.light(true); hud(); snd.win(); await tell("", "v17"); if (!ok()) return; await later(300);
      }
      const thief = S.case.people.find((p) => p.id === S.case.thief), R = P.ranking(S), names = S.players.filter((_, i) => S.found[i]).map((p) => p.name); L.light(true); store.partyWins = (store.partyWins || 0) + (S.counted ? 0 : 1); S.counted = 1; keep(); card.className = "card is-end"; card.hidden = false; $(".caption").hidden = true; card.innerHTML = `<div class="found"><img src="./assets/pp-${thief.id}.webp?v=7" alt=""><div><h2>열쇠는 ${thief.name}에게 있었어요</h2><p>등대 불빛으로 그림자 실험을 하고 싶어서 빌려 갔대요. 다음에는 함께 실험하기로 했어요.</p><p>${names.length ? `맞힌 탐정: ${names.join(", ")}. ${P.PAY.last}포인트씩 받았어요.` : "이번에는 아무도 못 맞혔어요. 단서를 더 모으면 찾을 수 있어요."}</p></div></div><ol class="rank">${R.map((p, i) => `<li class="${i ? "" : "is-top"}"><b>${1 + R.findIndex((x) => P.total(x) === P.total(p))}</b><img src="${FACE[p.face]}" alt=""><strong>${esc(p.name)}</strong><span class="shards">${P.ZONES.map((z, k) => keyPic(z, p.keys[k])).join("")}</span><em>${P.total(p)}점</em></li>`).join("")}</ol><p class="tiny">열쇠 조각 하나는 ${P.PAY.key}점으로 셈해요.</p><button type="button" class="btn is-main" data-more>새 탐험 하기</button><a class="btn" href="#/">처음 화면으로</a>`; L.cheer(R[0].face); talk.play("v18"); $("[data-more]").onclick = () => { store.party = null; save(); location.hash = "#/island"; };
    }

    if (!S.intro) { await intro(); if (!ok()) return; } if (S.over) return last(); L.game(S.players); L.light(false); hud(); if (isTest) window.__party = S;
    while (!S.over) { if (!(await turn()) || !ok()) return; } L.hideDie(); L.ways(); await last();
  }
  void stamp; void calm; return { home, menu, party };
}
