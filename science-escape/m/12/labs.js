// 물질 방 2번(갇힌 수증기)의 실험 셋과 밤 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=26";
import { tankPic, nutPic, foodPic, barPic } from "./draw.js?v=26";
export function labs(K) {
  const { $, say, quest, next, paper, choose, later, snd, dots, dialLab, chooseAll, step, missionSteps, listOf, gauge, roll, shuffle } = K, ml = (n) => `${n * P.UNIT} mL`;
  /* 수증기 부풀리기 */
  function puffLab(L, q, { head = "", live = false, hero, lv = 0 }) {
    const g = L.grav, bell = q.lv === 2; L.rig("puff"); g.puff({ n: 1, L: 0, heat: 0, goal: q.goal, bell });
    return dialLab(L, { q, head, hero, live, start: { n: q.answer.n > 3 ? 1 : 6 }, answer: q.answer, ctls: [{ k: "n", label: "물의 양", min: 1, max: P.MAX, step: 1, ends: ["조금", "많이"], show: ml }], gauge: (s) => (live ? [P.liters(s.n), " L", "수증기"] : [s.n * P.UNIT, " mL", bell ? "종까지 올려요" : "깃발에 맞춰요"]),
      apply: (s, on) => g.puff({ n: s.n, L: on ? P.liters(s.n) : 0, heat: on ? 0.8 : 0 }), go: live ? "" : "모두 끓이기", run: async (s) => { snd.sizzle(); g.puff({ heat: 1, L: 0 }); await roll(L, 0, P.liters(s.n), 1.5, (v) => g.puff({ L: v })); },
      judge: (s) => { const v = P.liters(s.n), d = v - q.goal; if (bell) return v < q.goal ? { ok: false, text: `수증기가 ${v} L예요. 종까지 ${q.goal - v} L 모자라요.` } : P.liters(s.n - 1) >= q.goal ? { ok: false, near: true, text: "종이 울렸어요! 그런데 물을 더 적게 넣어도 울릴 수 있어요." } : { ok: true, text: `물 ${ml(s.n)}가 수증기 ${v} L가 돼요` }; return d ? { ok: false, text: d > 0 ? "깃발보다 높이 올라갔어요. 물을 줄여요." : "깃발까지 못 올라갔어요. 물을 더 넣어요." } : { ok: true, text: `물 ${ml(s.n)}가 수증기 ${v} L가 돼요` }; }, done: async () => { if (bell) snd.gem(); } });
    void lv;
  }
  /* 김 빼기. time이면 칼집 수가 정해져 있고 시간을 고른다 */
  function ventLab(L, q, { head = "", live = false, hero, lock = false, both = false }) {
    const g = L.grav, time = q.lv === 2 && !both; L.rig("vent"); g.vent({ lock, s: time ? q.slits : 0, k: 0, fire: live ? 0.9 : 0, out: 0 });
    const S = (s) => (time ? q.slits : s.s), M = (s) => (time ? s.t : q.min), K1 = (s) => P.stuck(q.make, S(s), M(s)), bad = (s) => P.pops(q.make, S(s), M(s));
    return dialLab(L, { q, head, hero, live, start: time ? { t: 1 } : { s: 0 }, answer: q.answer, ctls: [time ? { k: "t", label: "굽는 시간", min: 1, max: 9, step: 1, ends: ["짧게", "오래"], show: (v) => `${v}분` } : { k: "s", label: "칼집", min: 0, max: P.SLITS, step: 1, ends: ["없음", "많이"], show: (v) => `${v}개` }],
      gauge: (s) => (live ? [Math.min(10, K1(s)), "칸", `${M(s)}분 뒤에 갇힌 김`] : [q.make, "칸", "1분에 생기는 김"]),
      apply: (s, on) => { g.vent({ whole: true, s: S(s), tag: `${M(s)}분 굽기` }); if (on) g.vent({ k: Math.min(10, K1(s)), fire: 0.9, out: S(s) ? 1 : 0 }); else g.vent({ k: 0, fire: 0, out: 0 }); }, go: live ? "" : "굽기",
      run: async (s) => { snd.sizzle(); g.vent({ fire: 1, out: S(s) ? 1 : 0 }); const to = K1(s), end = Math.min(10, to), sec = 0.5 + M(s) * 0.28; await L.tween(bad(s) ? sec * end / to : sec, (k) => g.vent({ k: k * end, tag: `${Math.max(1, Math.round(k * M(s) * (end / (to || 1))))}분` })); g.vent({ out: 0 }); },
      miss: async (s, r) => { if (r.near) return; snd.bolt(); await L.tween(0.8, (k) => { g.pop(Math.max(0.03, Math.min(0.95, k))); if (lock) g.nope(k); }); if (!live) { await later(300); g.vent({ whole: true, k: 0, fire: 0 }); } else g.vent({ whole: true }); L.render(); },
      judge: (s) => { if (bad(s)) return { ok: false, text: time ? `김이 ${q.make - q.slits}칸씩 쌓여서 터졌어요. 더 짧게 구워요.` : `김이 ${K1(s)}칸이나 쌓여서 터졌어요. 칼집을 더 내요.` }; const more = time ? !P.pops(q.make, q.slits, s.t + 1) : s.s > 0 && !P.pops(q.make, s.s - 1, q.min); return more ? { ok: false, near: true, text: time ? "안 터졌어요! 그런데 조금 더 오래 구울 수 있어요." : "안 터졌어요! 그런데 칼집을 하나 줄여도 괜찮아요." } : { ok: true, text: `갇힌 김이 ${K1(s)}칸이라 터지지 않았어요` }; },
      done: async () => { if (lock) { snd.bolt(); await L.tween(1.3, (k) => g.open(k)); } } });
  }
  const pick = (k) => ({ id: k, text: P.FOODS[k].name, pic: foodPic(k) }), HOW = [{ id: "in", text: "터질 수 있어요" }, { id: "out", text: "안 터져요" }];
  const heatUp = async (L, k) => { const g = L.grav; g.food(k); snd.sizzle(); await L.tween(1.9, (t) => g.cook(t)); if (P.FOODS[k].pop) snd.bolt(); };

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "puff") {
      L.rig("puff"); g.puff({ n: 1, L: 0, heat: 0, goal: null }); if (!(await step(ok, "pa1", "불 켜기", gauge(10, " mL", "통 속의 물")))) return; snd.sizzle(); if (!(await step(ok, "pa2", "물을 바꿔 보기", `${gauge(17, " L", "수증기")}${paper("10 mL가 17 L로!<br>1700배쯤 커져요")}`, () => { g.puff({ heat: 1 }); return roll(L, 0, 17, 1.8, (v) => g.puff({ L: v })); }))) return; say("pa3"); await puffLab(L, { lv: 0, goal: 51, answer: { n: 3 } }, { live: true, hero }); if (!ok()) return; await next("스스로 해 보기", paper("물 10 mL마다 수증기 17 L"));
    } else if (id === "vent") {
      L.rig("vent"); g.vent({ s: 0, k: 0, fire: 0.9 }); if (!(await step(ok, "pb1", "오래 구워 보기", paper("칼집을 내지 않은 밤이에요")))) return; snd.sizzle(); $("#panel").innerHTML = ""; await L.tween(2, (k) => g.vent({ k: k * 10, tag: `${Math.max(1, Math.round(k * 4))}분` })); if (!ok()) return; snd.bolt(); await L.tween(0.7, (k) => g.pop(Math.max(0.03, k * 0.9))); if (!ok()) return; if (!(await step(ok, "pb2", "칼집 내 보기", `<div class="paper">${barPic(10)}<p class="cap2">열 칸이 차면 터져요</p></div>`))) return; say("pb3"); await ventLab(L, { lv: 0, make: 4, min: 4, answer: { s: 2 } }, { live: true, hero }); if (!ok()) return; await next("스스로 해 보기", paper("1분에 4칸 생기고 2칸 나가요<br>2 × 4 = 8칸이라 안 터져요"));
    } else {
      L.rig("food"); g.food("potato"); say("pc1"); await next("통째로 데우기", `<div class="paper">${foodPic("potato")}<p class="cap2">껍질째 통감자</p></div>`); if (!ok()) return; $("#panel").innerHTML = ""; await heatUp(L, "potato"); if (!ok()) return; await next("잘라서 데우기", paper("김이 갇혀서 펑!")); if (!ok()) return; say("pc2"); $("#panel").innerHTML = ""; await heatUp(L, "slice"); if (!ok()) return; await next("스스로 맞혀 보기", `<div class="paper">${foodPic("slice")}<p class="cap2">잘린 면으로 김이 나가요</p></div>`);
    }
  }
  const list = (id, lv, n, r) => (id === "popfood" ? P.foodQuiz(lv, n, r) : listOf(n, (i, last) => (id === "puff" ? P.puffPuzzle(lv, r, last?.answer.n) : P.ventPuzzle(lv, r, last && JSON.stringify(last.answer)))));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "puff") { quest([`뚜껑을 <b>${q.goal} L 깃발</b>까지 올려요. 물이 얼마나 필요할까요?`, `물을 모두 끓였을 때 수증기가 <b>${q.goal} L</b>가 되게 해요. <b>먼저 생각하고</b> 끓여요.`, `<b>${q.goal} L</b>에 있는 종을 울려요. 물을 <b>가장 적게</b> 써요.`][lv]); await puffLab(L, q, { head: d, live: lv === 0, hero }); return; }
    if (id === "vent") { quest([`1분에 김이 <b>${q.make}칸</b>씩 생겨요. <b>${q.min}분</b> 동안 터지지 않게, 칼집을 <b>가장 적게</b> 내요.`, `김은 1분에 <b>${q.make}칸</b> 생기고, 칼집 하나로 <b>1칸</b>씩 나가요. <b>${q.min}분</b> 구울 때 칼집은 적어도 몇 개일까요?`, `김이 1분에 <b>${q.make}칸</b> 생겨요. 칼집은 <b>${q.slits}개</b>예요. 터지지 않게 <b>가장 오래</b> 구워 봐요.`][lv]); await ventLab(L, q, { head: d, live: lv === 0, hero }); return; }
    L.rig("food");
    if (q.type === "one") { g.food(q.food); quest(`<b>${P.FOODS[q.food].name}</b>, 그대로 전자레인지에 데우면 어떻게 될까요?`); await choose(d, HOW, q.a, { hero, cols: "is-2", hint: () => "김이 빠져나갈 틈이 있는지 봐요." }); if (!ok()) return; quest(P.FOODS[q.food].why); await heatUp(L, q.food); await later(700); return; }
    if (q.type === "all") { g.food(null); quest("그대로 데우면 <b>터질 수 있는 것</b>을 <b>모두</b> 골라요."); await chooseAll(d, q.list.map(pick), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${P.FOODS[bad[0]].name}: ${P.FOODS[bad[0]].why}` : "아직 남았어요. 껍질이나 뚜껑으로 막힌 것을 더 찾아요.") }); if (!ok()) return; await heatUp(L, q.a[0]); await later(400); return; }
    if (q.type === "fix") { const others = shuffle(Math.random, ["더 오래 데우기", "소금 뿌리기", "더 뜨겁게 데우기", "냉장고에 넣었다가 데우기"]).slice(0, 2); g.food(q.food); quest(`<b>${P.FOODS[q.food].name}</b>, 어떻게 하면 안전하게 데울 수 있을까요?`); await choose(d, shuffle(Math.random, [q.a, ...others]).map((t) => ({ id: t, text: t })), q.a, { hero, cols: "is-1", hint: () => "그렇게 하면 김이 나갈 틈이 생기나요?" }); if (!ok()) return; await later(300); return; }
    g.food(null); quest(`<b>${q.t}.</b> 김은 어떻게 될까요?`); await choose(d, [{ id: "out", text: "틈으로 빠져나가요" }, { id: "in", text: "속에 갇혀요" }], q.a, { hero, cols: "is-2", hint: () => "김이 나갈 틈이 있는지 떠올려요." }); if (!ok()) return; quest(q.why); await later(1700);
  }
  async function steps(lv, L, x) {
    const g = L.grav, make = 4, min = 4, burst = async (sec = 1.4) => { snd.sizzle(); await L.tween(sec, (k) => g.vent({ k: k * 10, fire: 0.9 })); snd.bolt(); await L.tween(0.7, (k) => { g.pop(Math.max(0.03, k * 0.9)); g.nope(k); }); }, fresh = (o = {}) => g.vent({ whole: true, s: 0, k: 0, fire: 0, out: 0, tag: `${min}분 굽기`, ...o });
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("vent"); g.vent({ lock: true }); fresh(); }, quest2: `자물쇠 배 속의 밤을 <b>${min}분</b> 동안 터지지 않게 구워야 열려요.`, want: `<div class="paper is-want">${nutPic({ stuck: 3, slits: 0 })}<p class="cap2">터지지 않아야 열려요</p></div>`, first: "그냥 굽기", fail: () => burst(2), memo2: "펑!", after: `<div class="paper is-want">${nutPic({ pop: true })}<p class="cap2">김이 열 칸이나 찼어요</p></div>`,
      picks: { hot: "불을 더 세게 켜기", salt: "소금물에 담갔다가 굽기", cut: "껍질에 칼집 내기" }, right: "cut", hint: { hot: "김이 더 빨리 차서 또 터졌어요.", salt: "껍질에 틈이 없어서 또 터졌어요." }, memo3: "칼집",
      tries: async (id) => { fresh(); if (id === "cut") { g.vent({ s: 2, fire: 0.9, out: 1 }); snd.sizzle(); await L.tween(1.4, (k) => g.vent({ k: k * 4 })); } else { await burst(id === "hot" ? 0.8 : 1.5); fresh(); } }, reset: async () => fresh(),
      quest4: [`김이 1분에 <b>${make}칸</b>씩 생겨요. ${min}분 동안 안 터지게 칼집을 <b>가장 적게</b> 내요.`, `김은 1분에 <b>5칸</b> 생기고, 칼집 하나로 <b>1칸</b>씩 나가요. <b>4분</b> 구우려면 칼집은 적어도 몇 개일까요?`, "김이 1분에 <b>5칸</b> 생겨요. 칼집은 <b>3개</b>예요. 터지지 않게 <b>가장 오래</b> 구워요."],
      memo4: (s) => (s.s ? `칼집 ${s.s}개` : `${s.t}분`), run: (head) => ventLab(L, [{ lv: 0, make: 4, min: 4, answer: { s: 2 } }, { lv: 1, make: 5, min: 4, answer: { s: 3 } }, { lv: 2, make: 5, slits: 3, answer: { t: 4 } }][lv], { head, live: lv === 0, hero: x.hero, lock: true })
    });
  }
  const why = () => `<div class="why-two"><figure>${nutPic({ stuck: 10 })}<figcaption>틈이 없으면 갇혀요</figcaption></figure><figure>${nutPic({ stuck: 2, slits: 2 })}<figcaption>틈으로 빠져나가요</figcaption></figure></div>`; void tankPic;
  return { teach, list, one, steps, why, lock: null };
}
