// 에너지 방 5번(전파와 금속)의 실험 셋과 찬밥 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=12";
import { caseNow } from "../../cases.js?v=12";
import { wallPic, towelPic, wavePic, meshPic, dishPic, placePic, ovenPic, liftPic } from "./draw.js?v=12";
export function labs(K) {
  const { $, say, quest, next, paper, choose, later, snd, dots, dialLab, chooseAll, stopLab, missionSteps, listOf, gauge, shuffle } = K, fig = (pic, t) => `<div class="paper">${pic}<p class="cap2">${t}</p></div>`;
  if (!document.getElementById("css-m5")) { const c = document.createElement("style"); c.id = "css-m5"; c.textContent = '.picks.is-wall5{grid-template-columns:repeat(5,minmax(0,1fr))}.picks.is-wall4{grid-template-columns:repeat(4,minmax(0,1fr))}.is-wall5 .pick,.is-wall4 .pick{font-size:14px;padding-inline:0}.is-wall5 .pick span,.is-wall4 .pick span{white-space:nowrap}.is-wall5 .pick .mi{max-width:58px}.paper>.mi.is-wave5{max-width:280px}.paper>.mi.is-dish5,.paper>.mi.is-wall{max-width:104px}.is-want>.mi.is-oven5{max-width:190px}@media (max-width:599px){.is-wall5 .pick{font-size:12.5px;letter-spacing:-.05em}.is-wall5 .pick .mi{max-width:50px}}@media (max-height:500px) and (min-width:600px){.is-wall5 .pick,.is-wall4 .pick{font-size:12px;letter-spacing:-.05em}.is-wall5 .pick .mi,.is-wall4 .pick .mi{max-width:32px}.is-wall5 .pick,.is-wall4 .pick{min-height:0!important;padding-block:0}.paper>.mi.is-wave5{max-width:190px}.is-want>.mi.is-oven5{max-width:120px}.paper>.mi.is-dish5,.paper>.mi.is-wall{max-width:70px}.paper>.mi.is-mesh1{max-width:130px}}'; document.head.append(c); }
  /* 전파 보내기: 가운데 판 카드를 골라 전파의 끝을 맞춘다 */
  const flyAll = async (L, sec = 2.4) => { const g = L.grav; snd.beam(); await L.tween(sec, (k) => g.tell(g.fly(k))); };
  function waveLab(L, q, { head = "", live = false, hero }) {
    const g = L.grav, two = q.lv === 2, R = (s) => (two ? P.send(q.N, s.t, q.ask === "echo") : P.wallSend(q.N, s.w)), put = (s) => (two ? { t: s.t, metal: q.ask === "echo" } : { t: P.WALLS[s.w].t, metal: Boolean(P.WALLS[s.w].metal) }); L.rig("wave");
    const T = { hit: ["전화기에 닿은 전파", "전화기에 닿게 할 전파"], soak: ["수건에 스며든 전파", "수건에 스며들 전파"], few: ["", "개까지만 닿게"], echo: ["", "되돌아올 전파"] }[q.ask], list = two ? Array.from({ length: q.max + 1 }, (_, i) => ({ v: i, text: `${i}장`, pic: towelPic(i) })) : Object.keys(P.WALLS).map((k) => ({ v: k, text: P.WALLS[k].name, pic: wallPic(k) }));
    return dialLab(L, { q, head, hero, live, start: two ? { t: 0 } : { w: q.answer.w === "glass" ? "t1" : "glass" }, answer: q.answer, sets: [{ k: two ? "t" : "w", cols: list.length > 4 ? "is-wall5" : list.length > 3 ? "is-wall4" : "is-3", list }],
      gauge: (s) => (live ? [R(s).hit, "개", T[0]] : q.ask === "few" ? [q.goal, "개", "보다 많이 닿으면 안 돼요"] : [q.goal, "개", T[1]]),
      apply: (s, on) => g.wave({ N: q.N, ...put(s), out: on ? R(s) : null, loop: on }), go: live ? "" : "전파 쏘기", run: () => flyAll(L, 2.6),
      miss: async () => { if (!live) { await later(700); } }, judge: (s) => { const r = R(s);
        if (q.ask === "few") return r.hit > q.goal ? { ok: false, text: `아직 ${r.hit}개나 닿아요. 수건을 더 걸어요.` } : P.send(q.N, s.t - 1).hit <= q.goal ? { ok: false, near: true, text: `${r.hit}개만 닿아요! 그런데 수건을 한 장 줄여도 괜찮아요.` } : { ok: true, text: `수건 ${s.t}장이면 ${r.hit}개만 닿아요` };
        if (q.ask === "echo") return r.back === q.goal ? { ok: true, text: `갈 때 ${s.t}장, 올 때 ${s.t}장을 지나서 ${r.back}개가 남았어요` } : { ok: false, text: `${r.back}개가 돌아왔어요. 전파는 수건을 갈 때 한 번, 올 때 또 한 번 지나요.` };
        const v = r[q.ask]; if (v === q.goal) return { ok: true, text: { glass: "유리는 전파가 그대로 지나가요", metal: "금속은 전파를 모두 튕겨요" }[s.w] || `수건 ${P.WALLS[s.w].t}장이 전파 ${r.soak}개를 빨아들였어요` }; const w = q.ask === "hit" ? "닿았어요" : "스며들었어요"; return { ok: false, text: s.w === "metal" ? "금속판이 전파를 모두 튕겼어요. 물이 든 수건을 떠올려 봐요." : v > q.goal ? `${v}개가 ${w}. ${q.ask === "hit" ? "전파를 더 막아야 해요." : "수건을 줄여요."}` : `${v}개만 ${w}. ${q.ask === "hit" ? "전파를 덜 막아야 해요." : "수건을 더 걸어요."}` }; } });
  }
  /* 그물 구멍 맞추기 */
  function meshLab(L, q, { head = "", live = false, hero }) {
    const g = L.grav, both = q.goal === "both", half = (w) => `${w / 2} cm`; L.rig("mesh");
    return dialLab(L, { q, head, hero, live, start: { h: q.answer.h > 4 ? 1 : 9 }, answer: q.answer, ctls: [{ k: "h", label: "구멍 크기", min: 1, max: P.HMAX, step: 1, ends: ["작게", "크게"], show: (v) => `${v} cm` }], gauge: both ? null : () => [q.w, " cm", "물결 길이"],
      apply: (s, on) => g.mesh({ h: s.h, w: q.w, s: q.s || null, sent: on, reach: on ? 1 : 0, show: on }), go: live ? "" : "전파 쏘기", run: async () => { snd.beam(); g.mesh({ sent: true, reach: 0 }); await L.tween(1.5, (k) => g.mesh({ reach: k })); g.mesh({ show: true }); },
      judge: (s) => { const go = P.passes(s.h, q.w), h2 = `물결의 절반은 ${half(q.w)}`;
        if (both) { const sh = P.passes(s.h, q.s); return go && sh ? { ok: false, text: `긴 물결도 지나갔어요. 긴 ${h2}예요.` } : !sh ? { ok: false, text: `짧은 물결까지 막혔어요. 짧은 물결의 절반은 ${half(q.s)}예요.` } : { ok: true, text: `구멍 ${s.h} cm는 짧은 물결만 보내 줘요` }; }
        if (q.goal === "block") return go ? { ok: false, text: `전파가 지나갔어요. ${h2}예요. 구멍을 더 줄여요.` } : s.h < q.answer.h ? { ok: false, near: true, text: "잘 막았어요! 그런데 구멍을 더 키워도 막을 수 있어요." } : { ok: true, text: `${h2}라서 구멍 ${s.h} cm는 막아요` };
        return !go ? { ok: false, text: `전파가 튕겼어요. ${h2}예요. 구멍을 더 키워요.` } : s.h > q.answer.h ? { ok: false, near: true, text: "지나갔어요! 그런데 구멍을 더 줄여도 지나갈 수 있어요." } : { ok: true, text: `${h2}라서 구멍 ${s.h} cm면 지나가요` }; } });
  }
  const D = P.DISHES, nm = (k) => D[k].short || D[k].name, spin = async (L, k, sec = 2.2) => { const g = L.grav; g.dish(k); snd.beam(); await L.tween(sec, (t) => g.cook(t)); if (!D[k].ok) snd.bolt(); else snd.sizzle(); }, OK = [{ id: "yes", text: "넣어도 돼요" }, { id: "no", text: "넣으면 안 돼요" }];
  /** 곳이나 이야기의 끝에 전파가 가는 모습을 보여 준다 */
  const showFate = async (L, a) => { const g = L.grav; L.rig("wave"); g.wave({ N: 16, t: a === "soak" ? 3 : 0, metal: a === "bounce", out: null }); await flyAll(L, 2.2); };

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    const show = async (act, button, html = "") => { $("#panel").innerHTML = ""; await act(); if (!ok()) return false; await next(button, html); return ok(); }, met = (h) => { g.mesh({ h, w: 12, s: null, show: true, sent: true, reach: 0 }); snd.beam(); return L.tween(1.8, (k) => g.mesh({ reach: k })); };
    if (id === "wave") {
      L.rig("wave"); g.wave({ N: 16, t: 0, metal: false, out: null }); say("5a1"); if (!(await show(() => flyAll(L), "젖은 수건 걸기", gauge(16, "개", "전화기에 닿은 전파")))) return; g.wave({ t: 1, out: null }); say("5a2"); if (!(await show(() => flyAll(L), "금속판 놓기", `${gauge(8, "개", "전화기에 닿은 전파")}${paper("16개의 절반이 물에 스며들었어요")}`))) return; g.wave({ t: 0, metal: true, out: null }); say("5a3"); if (!(await show(() => flyAll(L), "판을 바꿔 보기", `${gauge(0, "개", "전화기에 닿은 전파")}${paper("16개가 모두 튕겨 돌아왔어요")}`))) return;
      say("5a4"); quest("전화기에 전파가 <b>4개</b>만 닿게 해요."); await waveLab(L, { lv: 0, N: 16, ask: "hit", goal: 4, answer: { w: "t2" } }, { live: true, hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("16개 → 8개 → 4개<br>수건 한 장마다 절반이 돼요"));
    } else if (id === "mesh") {
      L.rig("mesh"); say("5b1"); if (!(await show(() => met(8), "구멍 줄이기", paper("구멍 8 cm는 물결 12 cm의 절반보다 커요")))) return; say("5b2"); if (!(await show(() => met(3), "구멍 맞춰 보기", paper("물결 12 cm의 절반은 6 cm<br>구멍 3 cm는 그보다 작아서 막혀요")))) return;
      say("5b3"); quest("물결 <b>12 cm</b>를 막는 <b>가장 큰</b> 구멍을 찾아요."); await meshLab(L, { lv: 0, goal: "block", w: 12, answer: { h: 5 } }, { live: true, hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("절반인 6 cm보다 작아야 막혀요<br>그래서 5 cm가 가장 커요"));
    } else {
      L.rig("dish"); g.dish("glass"); say("5c1"); if (!(await show(() => spin(L, "glass", 2.6), "금속 그릇 돌리기", fig(dishPic("glass"), "전파가 유리를 지나 밥에 닿았어요")))) return; say("5c2"); await show(() => spin(L, "steel", 2.6), "스스로 맞혀 보기", fig(dishPic("steel"), "실험실의 모형이에요. 집에서는 하지 않아요"));
    }
  }
  const list = (id, lv, n, r) => (id === "dish" ? P.dishQuiz(lv, n, r) : listOf(n, (i, last) => P[id === "wave" ? "wavePuzzle" : "meshPuzzle"](lv, r, last && JSON.stringify(last.answer))));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "wave") { quest(q.ask === "few" ? `전파 <b>${q.N}개</b>를 쏘아요. 전화기에 <b>${q.goal}개까지만</b> 닿게, 젖은 수건을 <b>가장 적게</b> 걸어요.` : q.ask === "echo" ? `맨 뒤에 금속판이 있어요. 전파 <b>${q.N}개</b> 가운데 <b>${q.goal}개</b>만 튕겨 돌아오게 해요. 젖은 수건은 몇 장일까요?` : lv ? `전파 <b>${q.N}개</b>를 쏘아요. ${q.ask === "hit" ? (q.goal ? `전화기에 <b>${q.goal}개</b>가 닿게` : "전화기에 <b>하나도 안</b> 닿게") : `수건에 <b>${q.goal}개</b>가 스며들게`} 판을 골라요. <b>먼저 생각하고</b> 쏘아요.` : `전파 <b>16개</b>${q.goal === 16 ? "가 <b>모두</b> 전화기에 닿게" : q.goal ? ` 가운데 <b>${q.goal}개</b>가 전화기에 닿게` : "가 전화기에 <b>하나도 안</b> 닿게"}, 가운데 판을 골라요.`); await waveLab(L, q, { head: d, live: lv === 0, hero }); return; }
    if (id === "mesh") { quest(q.goal === "both" ? `물결 <b>${q.w} cm</b>는 막고 <b>${q.s} cm</b>는 보내요. 구멍은 몇&nbsp;cm일까요?` : `물결 <b>${q.w} cm</b>를 ${q.goal === "block" ? "<b>막는 가장 큰</b> 구멍" : "<b>보내 주는 가장 작은</b> 구멍"}을 찾아요.${lv ? " <b>먼저 생각하고</b> 쏘아요." : ""}`); await meshLab(L, q, { head: d, live: lv === 0, hero }); return; }
    L.rig("dish");
    if (q.type === "one") { g.dish(q.dish); quest(`<b>${D[q.dish].name}</b>, 전자레인지에 넣어도 될까요?`); await choose(d, OK, q.a, { hero, cols: "is-2", hint: () => (D[q.dish].ok ? "금속이 있는지 다시 봐요. 전파가 지나갈 수 있어요." : "반짝이는 금속이 있는지 다시 찾아봐요.") }); if (!ok()) return; quest(D[q.dish].why); await spin(L, q.dish); await later(700); return; }
    if (q.type === "all") { g.dish(null); quest("전자레인지에 넣으면 <b>안 되는 것</b>을 <b>모두</b> 골라요."); await chooseAll(d, q.list.map((k) => ({ id: k, text: nm(k), pic: dishPic(k) })), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${nm(bad[0])}: ${D[bad[0]].why}` : "아직 남았어요. 반짝이는 금속을 더 찾아요.") }); if (!ok()) return; await spin(L, q.a[0], 1.8); await later(400); return; }
    L.rig("wave"); g.wave({ N: 16, t: 0, metal: false, out: null, bare: true });
    if (q.type === "place") { quest("전화가 <b>안 되기 쉬운 곳</b>을 <b>모두</b> 골라요."); await chooseAll(d, q.list.map((k) => ({ id: k, text: P.PLACES[k].name, pic: placePic(k) })), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${P.PLACES[bad[0]].name}: ${P.PLACES[bad[0]].why}` : "아직 남았어요. 금속으로 둘러싸인 곳과 물속을 떠올려요.") }); if (!ok()) return; const k = q.a[0]; quest(`${P.PLACES[k].name}: ${P.PLACES[k].why}`); await showFate(L, k === "sea" ? "soak" : "bounce"); await later(700); return; }
    quest(`<b>${q.t}.</b> ${q.on}는 어떻게 되었을까요?`); await choose(d, Object.keys(P.FATE).map((k) => ({ id: k, text: P.FATE[k] })), q.a, { hero, cols: "is-1", hint: () => (q.a === "bounce" ? "금속은 전파를 어떻게 하나요?" : q.a === "soak" ? "물은 전파를 어떻게 하나요?" : "전파가 그 뒤에 있는 것까지 닿았어요.") }); if (!ok()) return; quest(q.why); await showFate(L, q.a); await later(900);
  }
  async function steps(lv, L, x) {
    const g = L.grav, opens = async () => { snd.bolt(); await L.tween(1.3, (k) => g.open(k)); }, heat = async (from, to, sec) => { snd.beam(); g.lock({ fire: 1 }); await L.tween(sec, (k) => g.lock({ T: from + (to - from) * k })); g.lock({ fire: 0 }); }, shake = async (sec) => { await heat(10, 10, sec); await L.tween(0.7, (k) => g.nope(k)); };
    const DIAL = { 1: { t0: 10, per: 10, goal: 70, a: 60 }, 2: { t0: 8, per: 6, goal: 65, a: 100 } }[lv];
    const dial = (head) => dialLab(L, { q: { lv, ...DIAL }, head, hero: x.hero, start: { s: 10 }, answer: { s: DIAL.a }, ctls: [{ k: "s", label: "돌리는 시간", min: 10, max: 120, step: 10, ends: ["짧게", "길게"], show: (v) => `${v}초` }], gauge: () => [DIAL.per, "도", "10초마다 올라요"], apply: () => g.lock({ bowl: "glass", T: DIAL.t0, fire: 0, zone: lv === 1 ? [68, 72] : [65, 74] }), go: "전파 쏘기", run: (s) => heat(DIAL.t0, Math.min(100, P.rice(DIAL.t0, DIAL.per, s.s)), 0.6 + s.s * 0.018),
      judge: (s) => { const t = P.rice(DIAL.t0, DIAL.per, s.s); return t < DIAL.goal ? { ok: false, text: `아직 ${t}도예요. ${DIAL.goal - t}도 더 올려야 해요.` } : s.s > DIAL.a ? { ok: false, near: lv === 2 && t < 100, text: lv === 1 ? `${t}도가 넘었어요. 너무 뜨거워요. 시간을 줄여요.` : "따끈해요! 그런데 더 짧게 돌려도 돼요." } : { ok: true, text: `밥이 ${t}도로 따끈해졌어요` }; }, miss: async (s, r) => { if (!r.near) await L.tween(0.6, (k) => g.nope(k)); await later(300); g.lock({ T: DIAL.t0 }); L.render(); }, done: opens });
    const stop = (head) => { const T = (k) => 10 + 80 * k; return stopLab(L, { q: { lv }, head, hero: x.hero, sec: 6.5, at: 0.8, go: "전파 쏘기", stop: "멈추기", gauge: (k) => [Math.round(T(k)), "도", "초록 칸에서 멈춰요"], apply: (k) => g.lock({ bowl: "glass", T: T(k), fire: k > 0 && k < 1 ? 1 : 0, zone: [65, 80] }), judge: (k) => { const t = Math.round(T(k)); return t < 65 ? { ok: false, text: `${t}도예요. 아직 미지근해요. 조금 더 기다려요.` } : t > 80 ? { ok: false, text: `${t}도예요. 너무 뜨거워요. 조금 일찍 멈춰요.` } : { ok: true, text: `밥이 ${t}도로 따끈해졌어요` }; }, done: opens }).then((k) => ({ s: `${Math.round(T(k))}도` })); };
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("lock"); g.lock({ bowl: "steel", T: 10, fire: 0, zone: null, reset: true }); }, quest2: "자물쇠 배 속의 <b>찬밥</b>이 따끈해져야 열려요. 밥은 <b>금속 그릇</b>에 들어 있어요.", want: `<div class="paper is-want">${ovenPic({ hot: true })}<p class="cap2">김이 모락모락 나야 열려요</p></div>`, first: "전파 쏘기", fail: () => shake(2.4), memo2: "10도", after: `<div class="paper is-want">${ovenPic({ kind: "steel" })}<p class="cap2">전파가 튕겨서 그대로 10도예요</p></div>`,
      picks: { long: "더 오래 쏘기", foil: "포일로 한 겹 더 싸기", glass: "유리그릇으로 바꾸기" }, right: "glass", hint: { long: "오래 쏘아도 전파가 자꾸 튕겨요. 밥은 그대로 차가워요.", foil: "포일도 얇은 금속이라 전파가 또 튕겨요." }, memo3: "유리",
      tries: async (id) => { g.lock({ bowl: id === "long" ? "steel" : id, T: 10 }); if (id === "glass") await heat(10, 34, 1.8); else { await shake(id === "long" ? 2.6 : 1.6); g.lock({ bowl: "steel" }); } }, reset: async () => g.lock({ bowl: "glass", T: DIAL?.t0 || 10, fire: 0 }),
      quest4: ["밥이 점점 뜨거워져요. 온도계가 <b>초록 칸</b>에 오면 <b>멈추기</b>를 눌러요.", "밥은 <b>10도</b>예요. 전파를 쏘면 <b>10초마다 10도</b>씩 올라요. <b>70도</b>가 되려면 몇 초일까요?", "밥을 꾹꾹 눌러 담았어요. <b>8도</b>에서 <b>10초마다 6도</b>씩 올라요. <b>65도</b>가 넘게, <b>가장 짧게</b> 쏘아요."],
      memo4: (s) => (typeof s.s === "string" ? s.s : `${s.s}초`), run: (head) => (lv ? dial(head) : stop(head))
    });
  }
  const why = () => (caseNow().kind === "story" ? `<div class="why-two"><figure>${liftPic()}<figcaption>닫히면 튕겨요</figcaption></figure><figure>${liftPic({ open: true })}<figcaption>열리면 들어와요</figcaption></figure></div>` : `<div class="why-two"><figure>${ovenPic({ kind: "steel" })}<figcaption>금속은 튕겨요</figcaption></figure><figure>${ovenPic({ kind: "glass", hot: true })}<figcaption>유리는 지나가요</figcaption></figure></div>`); void wavePic; void meshPic;
  return { teach, list, one, steps, why, lock: null };
}
