// 4번 미션의 실험(승강기 저울 · 떨어지는 상자 · 지구 둘레 돌기)과 저울 자물쇠. 화면 틀과 도구는 app.js가 넘겨준다(h). app-gravity.js와 같은 짜임.
import * as F from "./fall.js?v=30";
import { movePic, boxPic } from "./draw-fall.js?v=30";
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), SEC = 1.6;
export function fallLabs(h) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, dots, view } = h, G = { still: 1, side: 1, up: 1.5, down: 0.5, drop: 0 };
  const moveList = (ids) => ids.map((id) => ({ id, text: F.MOVES[id].name, pic: movePic(id) }));
  const settle = (L, to, sec = 0.7) => { const g = L.grav.scale, from = g.value(); return L.tween(sec, (k) => g.pull(k >= 1 ? to : to + (from - to) * Math.exp(-5 * k) * Math.cos(k * 14))); };
  /** 승강기를 kind대로 움직인다. 바늘은 움직이는 동안 그 눈금에 머문다 */
  const run = async (L, kind, n) => { const g = L.grav, from = g.scale.value(), to = F.reads(kind, n); if (kind !== "still") (kind === "drop" ? snd.drop : snd.beam)(); await L.tween(kind === "still" ? 0.3 : SEC, (k) => { const t = k * SEC; g.move(kind, kind === "still" ? 0 : t); const q = Math.min(1, k * 3); g.scale.pull(to + (from - to) * Math.exp(-6 * q) * Math.cos(q * 11) * (q < 1 ? 1 : 0)); }); g.scale.pull(to); };
  const rest = async (L, n, kind) => { L.grav.move("still", 0); if (kind === "drop") { snd.bolt(); L.tween(0.5, (k) => L.grav.bump(k)); } await settle(L, F.reads("still", n), 0.6); };
  const gauge = (n, goal, what = "") => `<div class="gauge"><output class="num">${n} N</output><span>${goal === null ? what || "바늘이 가리키는 눈금" : `<b>${goal} N</b>에 맞춰요`}</span></div>`, setGauge = (n, ok = false) => { const el = $(".gauge"); if (!el) return; $("output", el).textContent = `${n} N`; el.classList.toggle("is-hot", ok); };

  /** 승강기 저울 한 판. ctl: move(움직임) · n(3 kg 추). need가 있으면 그만큼 적은 추로 */
  function liftLab(L, { move, n = 0, goal, ctl, need = null, answer = null, head = "", hero }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), g = L.grav, live = ctl.length === 1 && ctl[0] === "move"; let busy = false, done = false, moved = false; L.rig("lift"); g.move("still", 0); g.scale.set(n); g.scale.goal(goal); g.scale.unlock(0); g.scale.pull(F.reads("still", n));
      p.innerHTML = `${head}${gauge(F.reads("still", n), goal)}${ctl.includes("move") ? `<div class="picks is-place">${moveList(F.FOUR).map((o) => `<button type="button" class="pick ${!live && o.id === move ? "is-now" : ""}" data-p="${o.id}">${o.pic}<span>${o.text}</span></button>`).join("")}</div>` : ""}${ctl.includes("n") ? `<div class="count is-kg"><button type="button" class="btn" data-d="-1" aria-label="3 kg 추 빼기">−</button><output class="num" data-o>3 kg ${n}개</output><button type="button" class="btn" data-d="1" aria-label="3 kg 추 걸기">+</button></div>` : ""}${live ? "" : `<button type="button" class="btn is-main" data-check>${ctl.includes("move") ? "움직여 보기" : F.MOVES[move].name === "가만히" ? "눈금 확인하기" : F.MOVES[move].name}</button>`}<p class="note" role="status"></p>`; const note = $(".note", p), tell = (t, bad = true) => { note.className = bad ? "note is-no" : "note"; note.textContent = t; };
      async function back() { if (!moved) return; moved = false; await rest(L, n, move); setGauge(F.reads("still", n)); }
      async function go() {
        if (busy || done) return; if (!n) { snd.no(); tell("추를 먼저 걸어요."); return; } busy = true; tell("", false); await back(); if (here !== view()) return; const w = F.reads(move, n); moved = move !== "still"; await run(L, move, n); if (here !== view()) return; setGauge(w, w === goal); busy = false;
        if (w !== goal) { snd.no(); hero("oops", "shake"); tell(`${F.MOVES[move].text}의 눈금은 ${w} N이에요. ${w > goal ? "더 가벼워야 해요." : "더 무거워야 해요."}`); return; }
        if (need !== null && n > need) { snd.no(); tell(`눈금은 맞았어요! 그런데 추 ${n}개보다 적게 걸고도 맞출 수 있어요. 다르게 움직여 봐요.`); return; }
        done = true; $$("button", p).forEach((x) => { x.disabled = true; }); snd.bolt(); await L.tween(0.7, (k) => g.scale.unlock(ease(k))); if (here !== view()) return; snd.ok(); burst($(".gauge")); hero("happy", "jump"); await later(1000); if (here === view()) ok(w);
      }
      $$("[data-d]", p).forEach((x) => { x.onclick = async () => { if (done || busy) return; const v = n + Number(x.dataset.d); if (v < 0 || v > 9) return; busy = true; n = v; $("[data-o]", p).textContent = `3 kg ${n}개`; snd.drop(); g.scale.set(n); g.move("still", 0); moved = false; tell(F.reads("still", n) > F.MAX ? "바늘이 끝까지 내려갔어요!" : "", false); setGauge(F.reads("still", n)); await settle(L, F.reads("still", n)); busy = false; }; });
      $$("[data-p]", p).forEach((x) => { x.onclick = () => { if (done || busy) return; move = x.dataset.p; $$("[data-p]", p).forEach((y) => y.classList.toggle("is-now", y === x)); if (live) go(); else { snd.tap(); back(); } }; });
      const c = $("[data-check]", p); if (c) { c.onclick = go; h.key(() => c.click()); }
      if (isTest) window.__sci = { q: { goal, ctl, need, move, answer: answer || undefined }, set: async (o) => { move = o.move ?? move; n = o.n ?? n; g.scale.set(n); await go(); } };
    });
  }

  /** 지구 둘레 돌기 한 판. ctl speed = 빠르기 고르기 · lane = 높이 고르기. live면 갈 길이 점으로 미리 보인다 */
  function orbitLab(L, q, { head = "", live = true, hero }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), o = L.grav.orbit, speed = q.ctl === "speed", list = speed ? F.SPEEDS : F.LANES; let v = speed ? list.indexOf(q.start) : q.start, busy = false, done = false; L.rig("orbit"); o.ring(true); o.read(30);
      const lane = () => (speed ? q.lane : F.LANES[v]), fast = () => (speed ? F.SPEEDS[v] : q.v), text = () => (speed ? `1초에 ${F.SPEEDS[v]} km` : `땅에서 ${F.height(F.LANES[v]).toLocaleString()} km`), set = () => { o.tower(lane()); o.aim(fast(), live); o.read(30); };
      p.innerHTML = `${head}${speed ? "" : `<div class="paper sum2">빠르기는 1초에 <b>${q.v} km</b></div>`}<label class="dial"><span>${speed ? "빠르기" : "높이"} <output class="num" data-v>${text()}</output></span><input type="range" min="0" max="${list.length - 1}" step="1" value="${v}"><small><em>${speed ? "느리게" : "낮게"}</em><em>${speed ? "빠르게" : "높게"}</em></small></label><button type="button" class="btn is-main" data-fire>쏘아 보내기</button><p class="note" role="status"></p>`; const bar = $("input", p), note = $(".note", p); set();
      async function fire() {
        busy = true; note.textContent = ""; snd.beam(); o.aim(fast(), false); const type = o.type(); await L.tween({ fall: 1.4, away: 2, oval: 2.6, round: 2.6 }[type], (k) => { o.sail(k); o.trail(k); }); if (here !== view()) return;
        if (type === "round") { done = true; o.go(); $$("input, button", p).forEach((x) => { x.disabled = true; }); o.read(0); snd.bolt(); await L.tween(0.7, (k) => { o.read(30 * (1 - ease(k))); L.grav.scale.unlock(ease(k)); }); if (here !== view()) return; snd.ok(); burst($(".dial", p)); hero("happy", "jump"); await later(1500); if (here === view()) ok(fast()); return; }
        if (type === "fall") { snd.drop(); await L.tween(0.5, (k) => o.crash(k)); } busy = false; if (here !== view()) return; snd.no(); hero("oops", "shake"); note.className = "note is-no"; const slow = speed ? fast() < lane() : false;
        note.textContent = type === "fall" ? (speed ? "너무 느려서 지구로 떨어졌어요. 더 빠르게 보내 봐요." : "이 높이에서는 느려서 떨어졌어요.") : type === "away" ? (speed ? "너무 빨라서 멀리 날아가 버렸어요. 조금 느리게 해 봐요." : "이 높이에서는 너무 빨라서 날아가 버렸어요. 더 낮은 길을 찾아봐요.") : speed ? (slow ? "길이 지구 쪽으로 처졌어요. 조금 더 빠르게 해 봐요." : "길쭉하게 돌아왔어요. 조금 느리게 해 봐요.") : F.laneV(F.laneR(lane())) < fast() ? "길쭉하게 돌아왔어요. 더 낮은 길을 찾아봐요." : "길이 지구 쪽으로 처졌어요. 더 높은 길을 찾아봐요.";
      }
      const move = (k) => { if (done || busy || k === v) return; v = k; bar.value = v; $("[data-v]", p).textContent = text(); note.textContent = ""; set(); L.render(); }; bar.oninput = () => move(Number(bar.value)); $("[data-fire]", p).onclick = () => { if (!busy && !done) fire(); }; h.key(() => $("[data-fire]", p)?.click());
      if (isTest) window.__sci = { q, set: async (a) => { move(speed ? F.SPEEDS.indexOf(a) : a); await fire(); } };
    });
  }

  /** 상자를 state대로 움직인 모습 k 0→1 */
  const state = (L, s, sec = SEC) => { const g = L.grav; if (s === "still") { g.move("still", 0); g.feel(1, 0); return Promise.resolve(); } if (s === "up") { snd.beam(); return L.tween(sec, (k) => { g.move("up", k * SEC); g.feel(1 + 0.5 * Math.min(1, k * 3), 0); }); } if (s === "drop") { snd.drop(); return L.tween(sec, (k) => { g.move("drop", k * SEC); g.feel(1 - Math.min(1, k * 4), ease(Math.min(1, k * 1.15))); }); } if (s === "toss") { snd.beam(); return L.tween(0.4, (k) => { g.move("up", k * SEC); g.feel(1.5, 0); }).then(() => L.tween(sec, (k) => { g.feel(1 - Math.min(1, k * 4), ease(Math.min(1, k * 1.15))); })); } g.move("still", 0); snd.bolt(); return L.tween(0.8, (k) => { g.bump(k); g.feel(1 + 0.6 * Math.abs(Math.sin(k * 9)) * (1 - k), 1 - ease(Math.min(1, k * 3))); }); };

  /* 튜토리얼 */
  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "lift") {
      L.rig("lift"); g.move("still", 0); g.scale.goal(null); g.scale.set(2); g.scale.pull(60); say("l1"); await next("승강기 타기", gauge(60, null, "가만히 있을 때")); if (!ok()) return; say("l2"); await next("홱 올리기", gauge(60, null, "가만히 있을 때")); if (!ok()) return; $("#panel").innerHTML = gauge(60, null, "홱 올라가는 순간"); await run(L, "up", 2); if (!ok()) return; setGauge(90); await next("홱 내리기", `${gauge(90, null, "홱 올라가는 순간")}${paper("60 N에서 90 N으로<br>더 무겁게 보여요")}`); if (!ok()) return; await rest(L, 2); $("#panel").innerHTML = gauge(60, null, "홱 내려가는 순간"); await run(L, "down", 2); if (!ok()) return; setGauge(30); say("l3"); await next("줄 놓기", `${gauge(30, null, "홱 내려가는 순간")}${paper("60 N에서 30 N으로<br>더 가볍게 보여요")}`); if (!ok()) return; await rest(L, 2); $("#panel").innerHTML = gauge(60, null, "떨어지는 순간"); await run(L, "drop", 2); if (!ok()) return; setGauge(0); say("l4"); await next("직접 맞춰 보기", `${gauge(0, null, "떨어지는 순간")}${paper("저울도 추도 함께 떨어져요")}`); if (!ok()) return; quest("승강기를 움직여서 <b>45 N</b>에 맞춰요."); await liftLab(L, { move: "still", n: 1, goal: 45, ctl: ["move"], hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("30 N이 45 N으로<br>홱 올라갈 때는 더 세게 눌러요"));
    } else if (id === "float") {
      L.rig("box"); g.move("still", 0); g.feel(1, 0); say("o1"); await next("상자 떨어뜨리기", `<div class="paper">${boxPic("press")}</div>`); if (!ok()) return; $("#panel").innerHTML = ""; await state(L, "drop", 2); if (!ok()) return; say("o2"); await next("멈춰 보기", `<div class="paper">${boxPic("float")}<p class="cap2">함께 떨어지는 동안</p></div>`); if (!ok()) return; $("#panel").innerHTML = ""; await state(L, "stop"); if (!ok()) return; say("o3"); await next("스스로 맞혀 보기", `<div class="paper">${boxPic("press")}<p class="cap2">멈춘 뒤에는 다시 바닥에</p></div>`);
    } else {
      const o = g.orbit, shot = async (v, sec) => { snd.beam(); o.aim(v, false); await L.tween(sec, (k) => { o.sail(k); o.trail(k); }); if (o.type() === "fall") { snd.drop(); await L.tween(0.5, (k) => o.crash(k)); } }; L.rig("orbit"); o.ring(false); o.tower(7.5); o.read(30); say("z1"); await next("살살 쏘기", paper("아주 높은 탑에서<br>옆으로 쏘아요")); if (!ok()) return; $("#panel").innerHTML = ""; await shot(3, 1); if (!ok()) return; await next("더 빠르게 쏘기", paper("1초에 3 km<br>가다가 떨어졌어요")); if (!ok()) return; say("z2"); $("#panel").innerHTML = ""; await shot(6, 1.4); if (!ok()) return; await next("더 더 빠르게 쏘기", paper("1초에 6 km<br>더 멀리 가서 떨어졌어요")); if (!ok()) return; say("z3"); $("#panel").innerHTML = ""; await shot(7.5, 2.8); if (!ok()) return; o.go(); await next("직접 맞춰 보기", paper("1초에 7.5 km<br>떨어지는데 땅에 닿지 않아요")); if (!ok()) return; say("z4"); await orbitLab(L, { ctl: "speed", lane: 7, start: 5 }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("높은 길일수록<br>천천히 돌아도 돼요"));
    }
  }

  /* 연습 */
  const list = (id, lv, n, r) => (id === "float" ? F.boxQuiz(lv, n, r) : Array.from({ length: n }, () => (id === "lift" ? F.liftPuzzle : F.orbitPuzzle)(lv, r)));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav, three = (o, ks, pics) => ks.map((k) => ({ id: k, text: o[k], pic: pics?.(k) }));
    if (id === "lift") { quest([`추 ${q.n}개는 그대로 두고, <b>승강기를 움직여서</b> ${q.goal} N에 맞춰요.`, q.move === "still" ? `승강기는 <b>가만히</b> 있어요. 추를 걸어서 ${q.goal} N에 맞춰요.` : `승강기가 <b>${F.MOVES[q.move].text}</b>에 ${q.goal} N이 되도록 추를 걸어요.`, `움직임도 고르고 추도 걸어요. <b>가장 적은 추</b>로 ${q.goal} N을 만들어요.`][lv]); await liftLab(L, { ...q, need: q.need ?? null, head: d, hero }); return; }
    if (id === "orbit") { quest(["빠르기를 맞춰서 우주정거장이 <b>동그란 길</b>로 돌게 해요.", "어떤 길로 갈지 <b>먼저 생각하고</b> 쏘아 봐요.", "빠르기는 바꿀 수 없어요. <b>알맞은 높이</b>를 찾아 동그랗게 돌게 해요."][lv]); await orbitLab(L, q, { head: d, live: lv === 0, hero }); return; }
    L.rig("box"); g.move("still", 0); g.feel(1, 0);
    if (q.type === "see") { quest(`상자를 <b>${F.STATES[q.state].t}</b> 안에 있는 물건은 어떻게 보일까요?`.replace("상자를 <b>줄에", "상자가 <b>줄에").replace("상자를 <b>떨어", "상자가 <b>떨어").replace("상자를 <b>위로", "상자가 <b>위로")); if (q.state === "stop") { $("#panel").innerHTML = d; await state(L, "drop", 1); if (!ok()) return; } await choose(d, three(F.LOOKS, ["press", "float", "top"], boxPic), q.a, { hero, cols: "is-3", hint: (x) => (x === "top" ? "천장이 끌어당기지는 않아요. 상자와 물건이 함께 움직이는지 떠올려 봐요." : q.a === "float" ? "상자도 물건도 똑같은 빠르기로 떨어지고 있어요." : "상자 바닥이 물건을 받치고 있어요.") }); if (!ok()) return; await state(L, q.state); }
    else if (q.type === "guess") { quest("상자 밖이 보이지 않아요. <b>상자 속 모습</b>만 보고 맞혀 봐요. 상자는 지금 어떻게 움직일까요?"); $("#panel").innerHTML = d; const still = () => { const k = { still: [1, 0], drop: [0, 1], up: [1.5, 0] }[q.a]; g.blind(true); g.feel(...k); }; still(); await choose(d, q.list.map((k) => ({ id: k, text: F.STATES[k].name, pic: movePic(k) })), q.a, { hero, cols: "is-3", hint: () => "물이 떠 있나요? 젤리는 납작한가요, 통통한가요?" }); if (!ok()) return; g.blind(false); await state(L, q.a); }
    else { L.rig("lift"); g.move("still", 0); g.scale.goal(null); g.scale.set(2); g.scale.pull(60); quest(`<b>${q.t}</b>. 가만히 있을 때와 견주면 <b>저울의 눈금</b>은 어떨까요?`); await choose(d, three(F.FEEL, F.feelsOf(q.a)), q.a, { hero, cols: "is-3", hint: () => (q.a === "same" ? "빠르기가 바뀌고 있는지 살펴봐요. 똑같은 빠르기라면?" : q.a === "zero" ? "저울과 물건이 함께 떨어지고 있어요." : "출발할 때 몸이 눌리나요, 가벼워지나요?") }); if (!ok()) return; say(q.why); await run(L, { zero: "drop", less: "down", more: "up", same: "still" }[q.a], 2); }
    await later(900);
  }

  /* 미션 2~4단계 */
  async function steps(lv, L, { rail, memo, ok, hero, r, C, mis }) {
    const g = L.grav, n = 2; L.view("tank"); L.rig("lift"); g.move("still", 0); g.scale.set(n); g.scale.pull(0); g.scale.goal(0); g.scale.unlock(0); if (mis.at < 2) { say("m2"); quest("바늘이 <b>0 N</b>을 가리키면 자물쇠가 열려요."); await next("재어 보기", rail(1, memo) + gauge(0, 0).replace("0 N</output>", "? N</output>")); if (!ok()) return false;
    $("#panel").innerHTML = rail(1, memo) + gauge(0, 0); snd.drop(); await settle(L, 60, 1.1); if (!ok()) return false; setGauge(60); hero("oops", "shake"); say("m3"); memo[1] = "60 N"; await next(C.tools, rail(1, memo) + gauge(60, 0)); if (!ok()) return false; mis.keep(2); }
    if (mis.at < 3) { say("m4"); quest(C.ask3); let last = "still"; const hint = { up: "90 N이에요. 홱 올라갈 때는 더 세게 눌러요.", side: "그대로 60 N이에요. 옆으로 천천히 가도 추는 용수철을 당겨요." }; await choose(rail(2, memo) + gauge(60, 0), h.shuffle(r, moveList(["up", "side", "drop"])), "drop", { hero, cols: "is-3", tryOut: async (id) => { if (last !== "still") await rest(L, n, last); last = id; await run(L, id, n); setGauge(F.reads(id, n), id === "drop"); }, hint: (id) => hint[id] }); if (!ok()) return false; memo[2] = "줄 놓기";
    await rest(L, n, "drop"); if (!ok()) return false; mis.keep(3); } const q = F.orbitPuzzle(lv, r); say("m5"); quest([`빠르기를 맞춰서 우주정거장이 <b>동그란 길</b>로 돌게 해요. 안에 저울이 실려 있어요.`, `갈 길을 <b>먼저 생각하고</b> 빠르기를 맞춰 쏘아요.`, `1초에 <b>${q.v} km</b>로 쏘아요. <b>알맞은 높이</b>를 찾아 동그랗게 돌게 해요.`][lv]);
    const v = await orbitLab(L, q, { head: rail(3, memo), live: lv === 0, hero }); if (!ok()) return false; memo[3] = `${v} km`; await say("m6"); return ok();
  }
  const why = () => `<div class="why-two"><figure>${boxPic("press")}<figcaption>가만히 있을 때</figcaption></figure><figure>${boxPic("float")}<figcaption>함께 떨어질 때</figcaption></figure></div>`;
  return { teach, list, one, steps, why };
}
