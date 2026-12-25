// 3번 미션의 실험(무게 맞추기 · 질량과 무게 · 달에서 공치기)과 저울 자물쇠. 화면 틀과 도구는 app.js가 넘겨준다(h).
import * as G from "./gravity.js?v=33";
import { placePic, tiltPic } from "./draw-gravity.js?v=33";
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), P = G.PLACES;
export function gravityLabs(h) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, dots, view } = h;
  const placeList = (ids) => ids.map((id) => ({ id, text: P[id].name, pic: placePic(id) }));
  /** 장소 화면을 바꾼다(저울 바늘은 따로) */
  const travel = (L, p, sec = 0.7) => (L.grav.here() === p ? Promise.resolve() : L.tween(sec, (k) => L.grav.place(p, k)));
  /** 바늘이 출렁이며 to N으로 간다 */
  const settle = (L, to, sec = 0.9) => { const from = L.grav.scale.value(); return L.tween(sec, (k) => L.grav.scale.pull(k >= 1 ? to : to + (from - to) * Math.exp(-5 * k) * Math.cos(k * 15))); };
  const gauge = (n, goal) => `<div class="gauge"><output class="num">${n} N</output><span>${goal === null ? "바늘이 가리키는 무게" : `<b>${goal} N</b>에 맞춰요`}</span></div>`;
  const setGauge = (n, ok = false) => { const el = $(".gauge"); if (!el) return; $("output", el).textContent = `${n} N`; el.classList.toggle("is-hot", ok); };

  /** 저울 맞추기 한 판. ctl: place(장소) · n(3 kg 추) · b(12 kg 추). need가 있으면 그만큼 적은 추로 맞춰야 한다 */
  function scaleLab(L, { place, n = 0, b = 0, goal, ctl, need = null, head = "", hero, places = G.FOUR }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), g = L.grav; let busy = false, done = false; const max = 10; L.rig("scale"); g.scale.set(n, b); g.scale.goal(goal); g.scale.unlock(0); g.place(place); g.scale.pull(G.weigh(place, n, b));
      const count = (id, label, v) => `<div class="count is-kg"><button type="button" class="btn" data-d="-1" data-c="${id}" aria-label="${label} 추 빼기">−</button><output class="num" data-o="${id}">${label} ${v}개</output><button type="button" class="btn" data-d="1" data-c="${id}" aria-label="${label} 추 걸기">+</button></div>`;
      p.innerHTML = `${head}${gauge(G.weigh(place, n, b), goal)}${ctl.includes("place") ? `<div class="picks is-place">${placeList(places).map((o) => `<button type="button" class="pick ${o.id === place ? "is-now" : ""}" data-p="${o.id}">${o.pic}<span>${o.text}</span></button>`).join("")}</div>` : ""}${ctl.includes("b") ? count("b", "12 kg", b) : ""}${ctl.includes("n") ? count("n", "3 kg", n) : ""}${ctl.length > 1 || !ctl.includes("place") ? '<button type="button" class="btn is-main" data-check>눈금 확인하기</button>' : ""}<p class="note" role="status"></p>`; const note = $(".note", p), live = ctl.length === 1 && ctl[0] === "place";
      async function judge() {
        const w = G.weigh(place, n, b); if (w !== goal) { snd.no(); hero("oops", "shake"); note.className = "note is-no"; note.textContent = !n && !b ? "추를 먼저 걸어요." : w === 0 ? "우주정거장에서는 추가 둥둥 떠서 눈금이 0이에요." : w > goal ? `${w} N이에요. 더 가벼워야 해요.` : `${w} N이에요. 더 무거워야 해요.`; return; }
        if (need !== null && n + b > need) { snd.no(); note.className = "note is-no"; note.textContent = `눈금은 맞았어요! 그런데 추 ${n + b}개보다 적게 걸고도 맞출 수 있어요. 가장 적은 추를 찾아봐요.`; return; }
        done = true; $$("button", p).forEach((x) => { x.disabled = true; }); setGauge(w, true); snd.bolt(); await L.tween(0.7, (k) => g.scale.unlock(ease(k))); if (here !== view()) return; snd.ok(); burst($(".gauge")); hero("happy", "jump"); await later(1000); if (here === view()) ok(w);
      }
      async function change() { busy = true; const w = G.weigh(place, n, b); setGauge(w); note.textContent = w > G.MAX ? "바늘이 끝까지 내려갔어요!" : ""; note.className = "note"; await settle(L, w); busy = false; }
      $$("[data-d]", p).forEach((x) => { x.onclick = () => { if (done || busy) return; const c = x.dataset.c, v = (c === "n" ? n : b) + Number(x.dataset.d); if (v < 0 || v > (c === "n" ? max : 5)) return; if (c === "n") n = v; else b = v; $(`[data-o="${c}"]`, p).textContent = `${c === "n" ? "3 kg" : "12 kg"} ${v}개`; snd.drop(); g.scale.set(n, b); change(); }; });
      $$("[data-p]", p).forEach((x) => { x.onclick = async () => { if (done || busy || x.dataset.p === place) return; place = x.dataset.p; $$("[data-p]", p).forEach((y) => y.classList.toggle("is-now", y === x)); snd.beam(); busy = true; await travel(L, place); if (here !== view()) return; await change(); if (live && here === view()) judge(); }; });
      const c = $("[data-check]", p); if (c) { c.onclick = () => { if (!busy && !done) judge(); }; h.key(() => c.click()); }
      if (isTest) window.__sci = { q: { goal, ctl, need, place }, set: async (o) => { place = o.place ?? place; n = o.n ?? n; b = o.b ?? b; g.scale.set(n, b); g.place(place); await change(); await judge(); } };
    });
  }

  /** 공치기 한 판: force = 치는 힘 고르기, flag = 떨어질 자리 미리 맞히기 */
  function swingLab(L, q, { head = "", live = true, hero }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), f = L.grav.field, flag = q.ctl === "flag"; let v = q.start, busy = false, done = false; L.rig("field"); L.grav.place(q.place); L.grav.ground(q.place); f.trail(0, 0); f.trail(1, 0); f.fly(0, 0); f.swing(0); f.flag(flag ? G.reach(q.place, v) : q.flag);
      const show = () => (flag ? `${G.reach(q.place, v)} m` : `힘 ${v}`); p.innerHTML = `${head}${flag ? `<div class="paper sum2">지구에서 이 힘으로 치면 <b>${q.known} m</b> 가요</div>` : ""}<label class="dial"><span>${flag ? "깃발 옮기기" : "치는 힘"} <output class="num" data-v>${show()}</output></span><input type="range" min="1" max="12" step="1" value="${v}"><small><em>${flag ? "가까이" : "살살"}</em><em>${flag ? "멀리" : "세게"}</em></small></label><button type="button" class="btn is-main" data-fire>공 치기</button><p class="note" role="status"></p>`; const bar = $("input", p), note = $(".note", p);
      const force = () => (flag ? q.force : v);
      async function hit() { const R = G.reach(q.place, force()); busy = true; snd.turn(); await L.tween(0.3, (k) => f.swing(-0.9 * k)); await L.tween(0.12, (k) => f.swing(-0.9 + 1.9 * k)); snd.drop(); await L.tween(Math.min(2.6, 0.5 + G.airtime(q.place, force()) * 0.4), (k) => { f.fly(R, k); f.trail(0, R, k); }); L.tween(0.4, (k) => f.swing(1 - k)); busy = false; if (here !== view()) return; const D = flag ? G.reach(q.place, v) : q.flag;
        if (R === D) { done = true; L.onDrag = null; $$("input, button", p).forEach((x) => { x.disabled = true; }); snd.ok(); burst($(".dial", p)); hero("happy", "jump"); await later(1100); if (here === view()) ok(R); return; } snd.no(); hero("oops", "shake"); note.className = "note is-no"; note.textContent = flag ? `공은 ${R} m에 떨어졌어요. 지구에서 간 거리의 몇 배인가요?` : R > D ? "깃발을 넘어갔어요. 힘을 줄여 봐요." : "깃발까지 못 갔어요. 힘을 더 줘요."; if (flag) { await later(900); f.fly(0, 0); f.trail(0, 0); } }
      const move = (k) => { k = Math.max(1, Math.min(12, k)); if (done || busy || k === v) return; v = k; bar.value = v; $("[data-v]", p).textContent = show(); note.textContent = ""; f.fly(0, 0); if (flag) f.flag(G.reach(q.place, v)); f.trail(0, live && !flag ? G.reach(q.place, v) : 0); L.render(); };
      if (live && !flag) f.trail(0, G.reach(q.place, v)); bar.oninput = () => move(Number(bar.value)); if (flag) L.onDrag = (m, s) => { if (s !== "up") move(Math.round(m * P[q.place].k)); }; $("[data-fire]", p).onclick = () => { if (!busy && !done) hit(); }; h.key(() => $("[data-fire]", p)?.click());
      if (isTest) window.__sci = { q, set: async (k) => { move(k); await hit(); } };
    });
  }

  /* 튜토리얼 */
  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "weigh") {
      L.rig("scale"); g.scale.set(0); g.scale.goal(null); g.place("earth"); g.scale.pull(0); say("t1"); await next("추 걸기", gauge(0, null)); if (!ok()) return; $("#panel").innerHTML = gauge(0, null); g.scale.set(4); snd.drop(); setGauge(120); await settle(L, 120); if (!ok()) return; await next("달에 가져가기", `${gauge(120, null)}${paper("무게의 단위는 N(뉴턴)이에요<br>3 kg 추 4개, 지구에서 120 N")}`); if (!ok()) return; $("#panel").innerHTML = gauge(120, null); say("t2"); snd.beam(); await travel(L, "moon", 1); if (!ok()) return; setGauge(20); await settle(L, 20, 1.2); if (!ok()) return; say("t3"); await next("장소 바꿔 보기", `${gauge(20, null)}${paper("120 ÷ 6 = 20<br>달에서는 20 N")}`); if (!ok()) return; say("t4"); await scaleLab(L, { place: "moon", n: 2, goal: 150, ctl: ["place"], hero }); if (!ok()) return; await next("스스로 해 보기", paper("목성은 지구보다 2.5배 세게 끌어당겨요"));
    } else if (id === "mass") {
      L.rig("balance"); g.place("earth"); g.balance.set(3, 3); g.balance.tilt(0); say("u1"); await next("달에 가져가기", paper("지구에서 재면 수평이에요")); if (!ok()) return; $("#panel").innerHTML = ""; say("u2"); snd.beam(); await travel(L, "moon", 1); await L.tween(1.2, (k) => g.balance.tilt(Math.sin(k * 9) * 0.09 * (1 - k))); if (!ok()) return; say("u3"); await next("왜 그대로일까요?", paper("왼쪽도 가볍게, 오른쪽도 똑같이 가볍게")); if (!ok()) return; say("u4"); await next("스스로 맞혀 보기", `<div class="paper two"><p><b>용수철저울</b><br>무게를 재요<br>장소마다 달라요</p><p><b>양팔저울</b><br>질량을 재요<br>어디서나 그대로</p></div>`);
    } else {
      const f = g.field, shot = async (place, e, which) => { const R = G.reach(place, e); snd.turn(); await L.tween(0.3, (k) => f.swing(-0.9 * k)); await L.tween(0.12, (k) => f.swing(-0.9 + 1.9 * k)); snd.drop(); await L.tween(place === "moon" ? 2.4 : 0.8, (k) => { f.fly(R, k); f.trail(which, R, k); }); f.swing(0); };
      L.rig("field"); g.place("earth"); g.ground("earth"); f.flag(null); f.trail(0, 0); f.trail(1, 0); f.fly(0, 0); say("x1"); await next("지구에서 치기"); if (!ok()) return; $("#panel").innerHTML = ""; await shot("earth", 10, 1); if (!ok()) return; await next("달에서 치기", paper("지구에서는 10 m 갔어요")); if (!ok()) return; $("#panel").innerHTML = ""; say("x2"); await travel(L, "moon", 1); g.ground("moon"); if (!ok()) return; await shot("moon", 10, 0); if (!ok()) return; say("x3"); await next("깃발까지 보내기", paper("10 × 6 = 60<br>달에서는 60 m 갔어요")); if (!ok()) return; say("x4"); await swingLab(L, { ctl: "force", place: "moon", flag: 36, start: 11, answer: 6 }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("공기가 없다고 하고 셈한 길이에요"));
    }
  }

  /* 연습 */
  const list = (id, lv, n, r) => (id === "mass" ? G.massQuiz(lv, n, r) : Array.from({ length: n }, () => (id === "weigh" ? G.weighPuzzle : G.swingPuzzle)(lv, r)));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "weigh") { quest([`추는 그대로 두고, <b>장소를 바꿔서</b> ${q.goal} N에 맞춰요.`, `지금 있는 곳은 <b>${P[q.place].name}</b>이에요. 추를 걸어서 ${q.goal} N에 맞춰요.`, `장소도 고르고 추도 걸어요. <b>가장 적은 추</b>로 ${q.goal} N을 만들어요.`][lv].replace("지구</b>이에요", "지구</b>예요")); await scaleLab(L, { ...q, need: q.need ?? null, head: d, hero }); return; }
    if (id === "swing") { quest(["치는 힘을 골라서 공을 <b>깃발까지</b> 보내요.", "공이 어디까지 갈지 <b>먼저 생각하고</b> 쳐 봐요.", "달에서 같은 힘으로 치면 <b>어디에 떨어질까요?</b> 깃발을 옮긴 뒤 쳐 봐요."][lv]); await swingLab(L, q, { head: d, live: lv === 0, hero }); return; }
    const three = (o) => Object.entries(o).map(([k, text]) => ({ id: k, text }));
    if (q.type === "spring") { L.rig("scale"); g.scale.goal(null); g.scale.set(q.n); g.place(q.from); g.scale.pull(G.weigh(q.from, q.n)); quest(`${P[q.from].name}에서 잰 추를 그대로 <b>${P[q.to].name}</b>에 가져가면 <b>무게는</b> 어떻게 될까요?`); await choose(d, three(G.CHANGES), q.a, { hero, cols: "is-3", hint: () => `${P[q.to].name}은 ${P[q.from].name}보다 ${q.a === "less" ? "약하게" : "세게"} 끌어당겨요.`.replace("지구은", "지구는") }); if (!ok()) return; snd.beam(); await travel(L, q.to); if (ok()) await settle(L, G.weigh(q.to, q.n)); }
    else if (q.type === "balance") { L.rig("balance"); g.place(q.from); g.balance.set(q.l, q.r); const a = Math.max(-0.2, Math.min(0.2, (q.l - q.r) * 0.08)); g.balance.tilt(a); quest(`이 양팔저울을 그대로 <b>${P[q.to].name}</b>에 가져가면 어떻게 될까요?`); await choose(d, Object.entries(G.TILTS).map(([k, text]) => ({ id: k, text, pic: tiltPic(k) })), q.a, { hero, cols: "is-3", hint: () => "두 접시가 똑같이 가벼워지거나 똑같이 무거워져요." }); if (!ok()) return; snd.beam(); await travel(L, q.to); if (ok()) await L.tween(1, (k) => g.balance.tilt(a + Math.sin(k * 9) * 0.06 * (1 - k))); }
    else if (q.type === "guess") { L.rig("scale"); g.scale.goal(null); g.scale.set(q.n); g.place("earth"); g.scale.pull(G.weigh("earth", q.n)); quest(`지구에서 ${G.weigh("earth", q.n)} N인 추를 어딘가에서 재니 <b>${G.weigh(q.a, q.n)} N</b>이에요. <b>어디일까요?</b>`); $("#panel").innerHTML = d; if (q.a !== "earth") { await later(700); if (!ok()) return; snd.beam(); await settle(L, G.weigh(q.a, q.n), 1.2); if (!ok()) return; } await choose(d, placeList(q.list), q.a, { hero, cols: "is-3", hint: (x) => `${P[x].name}에서 재면 ${G.weigh(x, q.n)} N이에요.` }); if (!ok()) return; await travel(L, q.a); }
    else { L.rig("balance"); g.place(q.t.startsWith("목성") ? "jupiter" : q.t.startsWith("우주") ? "station" : "moon"); g.balance.set(2, 2); g.balance.tilt(0); if (!/양팔|질량/.test(q.t)) { L.rig("scale"); g.scale.goal(null); g.scale.set(2); g.scale.pull(G.weigh(L.grav.here(), 2)); } quest(`<b>${q.t}</b>은 지구에서와 견주면 어떨까요?`.replace("높이</b>은", "높이</b>는").replace("무게</b>은", "무게</b>는")); await choose(d, three(G.CHANGES), q.a, { hero, cols: "is-3", hint: () => (q.a === "same" ? "물건의 양은 어디에 가져가도 바뀌지 않아요." : "그곳이 지구보다 세게 끌어당기는지, 약하게 끌어당기는지 떠올려 봐요.") }); if (!ok()) return; say(q.why); }
    await later(900);
  }

  /* 미션 2~4단계 */
  async function steps(lv, L, { rail, memo, ok, hero, r, C, mis }) {
    const g = L.grav, pick = (a) => a[Math.floor(r() * a.length)]; L.view("tank"); L.rig("scale"); g.place("earth"); g.scale.set(0); g.scale.pull(0); g.scale.goal(20); g.scale.unlock(0); if (mis.at < 2) { say("m2"); quest("바늘이 <b>20 N</b>을 가리키면 자물쇠가 열려요."); await next("추 걸기", rail(1, memo) + gauge(0, 20)); if (!ok()) return false;
    $("#panel").innerHTML = rail(1, memo) + gauge(0, 20); g.scale.set(0, 1); snd.drop(); setGauge(120); await settle(L, 120, 1.2); if (!ok()) return false; hero("oops", "shake"); say("m3"); memo[1] = "120 N"; await next(C.tools, rail(1, memo) + gauge(120, 20)); if (!ok()) return false; mis.keep(2); }
    if (mis.at < 3) { say("m4"); quest(C.ask3); const hint = { jupiter: "300 N이에요. 목성은 지구보다 더 세게 끌어당겨요.", peak: "거의 그대로예요. 산꼭대기도 지구라서 끌어당기는 힘이 비슷해요." }; await choose(rail(2, memo) + gauge(120, 20), h.shuffle(r, placeList(["moon", "jupiter", "peak"])), "moon", { hero, cols: "is-3", tryOut: async (id) => { snd.beam(); await travel(L, id); setGauge(G.weigh(id, 0, 1), id === "moon"); await settle(L, G.weigh(id, 0, 1), 1.1); }, hint: (id) => hint[id] }); if (!ok()) return false; memo[2] = "달"; mis.keep(3); }
    const q = lv === 0 ? { place: "moon", goal: pick([10, 15, 25, 30]), ctl: ["n"] } : lv === 1 ? { place: "earth", goal: pick([25, 35, 40, 45]), ctl: ["place", "n"], places: ["earth", "moon", "jupiter"] } : { place: "moon", goal: pick([55, 65, 70, 75, 85]), ctl: ["b", "n"] }; if (lv === 2) q.need = G.fewest(q.goal, ["moon"], true);
    say("m5"); quest([`이번 자물쇠는 <b>${q.goal} N</b>이에요. 3 kg 추 하나가 달에서는 5 N이에요.`, `장소를 고르고 추를 걸어 <b>${q.goal} N</b>을 만들어요.`, `이번 자물쇠는 <b>${q.goal} N</b>이에요. 달에서 12 kg 추는 20 N, 3 kg 추는 5 N이에요. <b>가장 적은 추</b>로 맞춰요.`][lv]);
    const w = await scaleLab(L, { ...q, head: rail(3, memo), hero }); if (!ok()) return false; memo[3] = `${w} N`; await say("m6"); return ok();
  }
  const why = () => `<div class="why-two"><figure>${placePic("earth")}<figcaption>지구 120 N</figcaption></figure><figure>${placePic("moon")}<figcaption>달 20 N</figcaption></figure></div>`;
  return { teach, list, one, steps, why };
}
