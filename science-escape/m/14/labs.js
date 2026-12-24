// 물질 방 4번(타는 데 필요한 산소)의 실험 셋과 숯불 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=18";
import { caseNow } from "../../cases.js?v=18";
import { jarPic, airPic, coalPic, candleFan, partPic, wayPic, triPic, lockPic, boxPic } from "./draw.js?v=18";
export function labs(K) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, view, dots, dialLab, chooseAll, stopLab, step, missionSteps, listOf, gauge, note, tellOf, shuffle } = K, fig = (pic, t) => `<div class="paper">${pic}<p class="cap2">${t}</p></div>`, sec = (v) => `${v}초`;
  if (!document.getElementById("css-m14")) { const c = document.createElement("style"); c.id = "css-m14"; c.textContent = '.picks.is-j5{grid-template-columns:repeat(5,minmax(0,1fr))}.is-j5 .pick{font-size:15px;padding-inline:0}.is-j5 .pick .mi{max-width:58px}.paper>.mi.is-coal{max-width:180px}.paper>.mi.is-tri{max-width:170px}@media (max-width:599px){.is-j5 .pick .mi{max-width:52px}.paper>.mi.is-coal,.paper>.mi.is-tri{max-width:140px}.paper>.mi.is-tank{max-width:120px}}@media (max-height:500px) and (min-width:600px){.is-j5 .pick{font-size:12.5px;min-height:0!important;padding-block:0}.is-j5 .pick .mi{max-width:36px}.paper>.mi.is-coal,.paper>.mi.is-tri{max-width:104px}.paper>.mi.is-tank{max-width:86px}.why-two .mi{max-width:120px}}'; document.head.append(c); }

  /* ── 유리병 촛불 ── */
  const cover = (L, o) => { snd.tap(); return L.tween(0.5, (k) => L.grav.jar({ ...o, u: 0, over: k })); };
  /** 병을 덮고 꺼질 때까지: 시계가 돌고 산소 칸이 준다 */
  const burnOut = async (L, o) => { await cover(L, o); const t = P.burn(o.L, o.n); await L.tween(0.9 + Math.min(60, t) * 0.035, (k) => L.grav.jar({ ...o, over: 1, u: k })); snd.drop(); };
  function jarLab(L, q, { head = "", hero }) {
    const g = L.grav, many = q.type === "many", live = q.lv === 0, O = (s) => (many ? { L: q.L, n: s.n } : { L: s.L, n: q.n }), T = (s) => { const o = O(s); return Math.round(P.burn(o.L, o.n) * 10) / 10; }; L.rig("jar"); g.jar({ ...O({ L: 1, n: 1 }), u: 0, over: 1, goal: `${q.type === "pick" || q.type === "dial" ? "목표" : "적어도"} ${sec(q.goal)}`, tag: many ? `병 ${q.L} L` : `초 ${q.n}개` });
    return dialLab(L, { q, head, hero, start: many ? { n: 1 } : { L: live ? (q.answer.L === 1 ? 4 : 1) : 1 }, answer: q.answer, sets: live ? [{ k: "L", cols: "is-j5", list: P.JARS.map((v) => ({ v, text: `${v} L`, pic: jarPic({ L: v }) })) }] : [],
      ctls: live ? [] : [many ? { k: "n", label: "초", min: 1, max: P.MAXC, step: 1, ends: ["하나", "많이"], show: (v) => `${v}개` } : { k: "L", label: "유리병", min: 1, max: P.MAXL, step: 1, ends: ["작게", "크게"], show: (v) => `${v} L` }],
      gauge: (s) => (live ? [10 * s.L, "초", "촛불이 타는 시간"] : [q.goal, "초", q.type === "dial" ? "동안 타야 해요" : "넘게, 또는 꼭 그만큼"]), apply: (s) => g.jar({ ...O(s), u: 0, over: 1 }), go: live ? "병 씌우기" : "불을 켜고 병 씌우기", run: (s) => burnOut(L, O(s)), miss: async () => { await later(500); },
      judge: (s) => { const t = T(s), o = O(s), so = `${o.L} L 병에서 초 ${o.n}개는 ${sec(t)} 탔어요.`;
        if (many) return t < q.goal ? { ok: false, text: `${so} 초가 많아서 산소가 빨리 줄었어요. 초를 빼요.` } : s.n < q.answer.n ? { ok: false, near: true, text: `${sec(t)} 탔어요! 그런데 초를 하나 더 켜도 돼요.` } : { ok: true, text: `초 ${s.n}개가 ${sec(t)} 동안 탔어요` };
        if (q.type === "small") return t < q.goal ? { ok: false, text: `${so} 더 큰 병이 필요해요.` } : s.L > q.answer.L ? { ok: false, near: true, text: `${sec(t)} 탔어요! 그런데 더 작은 병으로도 돼요.` } : { ok: true, text: `${s.L} L 병이면 ${sec(t)} 동안 타요` };
        return t === q.goal ? { ok: true, text: q.n > 1 ? `산소를 초 ${q.n}개가 나누어 써서 ${sec(t)} 탔어요` : `${s.L} L 병에서 ${sec(t)} 탔어요` } : { ok: false, text: `${so} ${t < q.goal ? "산소가 더 많은 큰 병으로 바꿔요." : "너무 오래 타요. 더 작은 병으로 바꿔요."}` }; } });
  }
  /** 먼저 꺼지는 것부터 차례대로 */
  function orderQ(L, q, head, hero) {
    return new Promise((done) => { const g = L.grav, p = $("#panel"), here = view(), A = q.answer.order, U = [0, 0, 0, 0]; let k = 0, busy = false; L.rig("jar"); const put = () => g.row(q.list.map((x, i) => ({ ...x, u: U[i] }))); put(); L.render();
      p.innerHTML = `${head}<div class="picks is-set is-2">${q.list.map((x, i) => `<button type="button" class="pick" data-i="${i}"><span><b>${P.NAMES[i]}</b> ${x.L} L<br>초 ${x.n}개</span></button>`).join("")}</div>${note}`; const tell = tellOf(p);
      const tap = async (i) => { const b = $(`[data-i="${i}"]`, p); if (busy || k >= 4 || b.disabled) return; if (i !== A[k]) { snd.no(); hero("oops", "shake"); b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); const x = q.list[i]; tell(`${P.NAMES[i]}는 ${x.L} L를 초 ${x.n}개가 나누어 써요. 더 빨리 꺼질 병이 있어요.`); return; }
        busy = true; b.disabled = true; b.classList.add("is-ok"); tell("", false); const from = k ? q.t[A[k - 1]] : 0, to = q.t[i]; await L.tween(1.1, (v) => { const now = from + (to - from) * v; q.t.forEach((t, j) => { U[j] = Math.min(1, now / t); }); put(); }); U[i] = 1; put(); L.render(); snd.drop(); if (here !== view()) return; $("span", b).innerHTML = `<b>${k + 1}번째</b><br>${sec(to)}`; k++; busy = false; if (k < 4) { tell(`${k + 1}번째로 꺼질 병은 무엇일까요?`, false); return; } snd.ok(); burst(b); hero("happy", "jump"); tell("병이 작고 초가 많을수록 먼저 꺼져요", false); await later(1700); if (here === view()) done(); };
      $$("[data-i]", p).forEach((b) => { b.onclick = () => tap(Number(b.dataset.i)); }); if (isTest) window.__sci = { q, answer: q.answer, set: async (v) => { for (const i of v.order) await tap(i); } }; });
  }

  /* ── 부채질로 살리기: 때맞춰 멈추기 ── */
  const NEAR = 0.6;
  function fanLab(L, q, { head = "", hero }) {
    const g = L.grav, hide = q.lv === 1, cool = q.lv === 2, S = (k) => k * P.SPAN, T = (k) => P.hot(q.T0, q.up, S(k)), at = q.answer.s; L.rig("fan"); g.fan({ T: q.T0, sec: 0, blow: 0, cover: hide ? 1 : 0, zone: q.lv === 0 ? [q.goal - 30, q.goal + 30] : null, tag: cool ? `${q.goal}도에 굽기` : `목표 ${q.goal}도`, sub: cool ? `${q.wait}초 뒤에 구워요` : hide ? `처음 ${q.T0}도` : "", food: 0 });
    return stopLab(L, { q, head, hero, sec: [9.5, 10, 9.5][q.lv], go: "부채질 시작", stop: "멈추기", at: at / P.SPAN, gauge: (k) => (hide ? [S(k).toFixed(1), "초", "부채질한 시간"] : [Math.round(T(k)), "도", `부채질 ${S(k).toFixed(1)}초`]), apply: (k) => g.fan({ T: T(k), sec: S(k), blow: k > 0 && k < 1 ? 1 : 0, food: 0, cover: hide ? 1 : 0 }),
      judge: (k) => { g.fan({ blow: 0 }); const s = S(k), t = Math.round(T(k)), d = s - at, end = cool ? t - q.down * q.wait : t; if (Math.abs(d) <= NEAR) return { ok: true, text: cool ? `${q.stop}도쯤에서 멈추니 ${q.wait}초 뒤에 ${q.goal}도예요` : `부채질 ${sec(at)}로 ${q.goal}도가 됐어요` }; if (cool) { if (Math.abs(t - q.goal) < 30) return { ok: false, text: `지금은 ${t}도지만, ${q.wait}초 동안 ${q.down * q.wait}도가 식어요. 더 뜨겁게 해 둬요.` }; return { ok: false, text: `${q.wait}초 뒤에는 ${end}도예요. ${end < q.goal ? "조금 더 부채질해요." : "너무 뜨거워요. 더 일찍 멈춰요."}` }; } return { ok: false, text: d < 0 ? `아직 ${t}도예요. 산소가 더 필요해요. 조금 더 부채질해요.` : `${t}도로 너무 뜨거워졌어요. 조금 더 일찍 멈춰요.` }; },
      done: async () => { g.fan({ T: P.hot(q.T0, q.up, at), sec: at, blow: 0 }); if (hide) await L.tween(0.9, (k) => g.fan({ cover: 1 - k })); if (cool) await L.tween(1.8, (k) => g.fan({ T: q.stop - q.down * q.wait * k })); snd.sizzle(); await L.tween(0.9, (k) => g.fan({ food: k })); } });
  }

  /* ── 불이 꺼진 이유 ── */
  const W = P.METHODS, B = P.THREE3, play = async (L, way, s = 2.4) => { L.grav.three({ way, k: 0, miss: null }); snd.tap(); await L.tween(s, (k) => L.grav.three({ k })); snd.drop(); }, parts = Object.keys(B).map((k) => ({ id: k, text: B[k], pic: partPic(k) })), ASK = { fuel: "탈 것이 남아 있는지 봐요.", air: "불이 새 공기를 만날 수 있는지 봐요.", heat: "불이 차가워졌는지 생각해 봐요." }, DO = { fuel: "<b>탈 것</b>을 없애서", air: "<b>산소</b>를 막아서", heat: "<b>온도</b>를 낮춰서" };

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "jar") {
      L.rig("jar"); g.jar({ n: 1, L: null, u: 0 }); if (!(await step(ok, "14a1", "유리병 씌우기", fig(airPic(21), "공기 100칸 가운데<br>산소는 21칸쯤이에요")))) return; if (!(await step(ok, "14a2", "병 바꿔 보기", fig(airPic(16), "산소 21칸 → 16칸쯤<br>아직 남았지만 모자라요"), () => burnOut(L, { L: 1, n: 1 })))) return; say("14a3"); quest("촛불이 <b>30초</b> 동안 타는 병을 골라요."); await jarLab(L, { lv: 0, type: "pick", n: 1, goal: 30, answer: { L: 3 } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("초 하나는 1 L마다 10초쯤 타요<br>초가 2개면 시간은 절반!<br><small>이해를 돕는 모형 값이에요</small>"));
    } else if (id === "fan") {
      L.rig("fan"); g.fan({ T: 330 }); if (!(await step(ok, "14b1", "부채질하기", fig(coalPic(300), "재가 덮인 숯, 330도")))) return; snd.beam(); if (!(await step(ok, "14b2", "촛불에도 부채질하기", fig(coalPic(800, { fan: true }), "산소가 많이 와서 780도!"), () => L.tween(3.2, (k) => g.fan({ T: 330 + 450 * K.ease(k), sec: k * 9, blow: 1 }))))) return; g.fan({ candle: true, ck: 1, blow: 0 }); snd.beam(); if (!(await step(ok, "14b3", "내가 살려 보기", fig(candleFan(), "촛불은 휙 꺼져요"), () => L.tween(1.8, (k) => g.fan({ candle: true, ck: Math.max(0, 1 - k * 1.4), blow: 1 }))))) return; say("14b4"); quest("숯불이 <b>600도</b>가 되는 때에 멈춰요."); g.fan({ candle: false, blow: 0 }); await fanLab(L, { lv: 0, T0: 300, up: 50, goal: 600, answer: { s: 6 } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("부채질 1초마다 50도씩!<br>6초면 300도가 올라요<br><small>이해를 돕는 모형 값이에요</small>"));
    } else {
      L.rig("three"); if (!(await step(ok, "14c1", "뚜껑 덮어 보기", fig(triPic(), "셋이 모두 있어야 타요")))) return; if (!(await step(ok, "14c2", "스스로 맞혀 보기", fig(triPic("air"), "산소가 없어져서 꺼졌어요"), async () => { await play(L, "cap", 2.8); g.lamps("air"); }))) return;
    }
  }
  const list = (id, lv, n, r) => (id === "three" ? P.threeQuiz(lv, n, r) : listOf(n, (i) => (id === "jar" ? P.jarPuzzle(lv, r, i) : P.fanPuzzle(lv, r)), (q) => JSON.stringify([q.type, q.answer])));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "jar") { if (q.type === "order") { quest("네 병에 한꺼번에 불을 켰어요. <b>먼저 꺼질 병부터</b> 차례대로 눌러요."); await orderQ(L, q, d, hero); return; } g.row(null); quest({ pick: `촛불이 <b>${q.goal}초</b> 동안 타는 병을 골라요.`, dial: `초 <b>${q.n}개</b>가 산소를 나누어 써요. <b>${q.goal}초</b> 동안 타려면 몇 L 병일까요? <b>먼저 생각하고</b> 씌워요.`, small: `초 <b>${q.n}개</b>를 <b>${q.goal}초 이상</b> 태워요. <b>가장 작은 병</b>은 몇 L일까요?`, many: `<b>${q.L} L</b> 병이에요. <b>${q.goal}초 이상</b> 타게, 초를 <b>가장 많이</b> 켜요.` }[q.type]); await jarLab(L, q, { head: d, hero }); return; }
    if (id === "fan") { quest([`부채질을 하다가, 숯불이 <b>${q.goal}도</b> 초록 칸에 오면 멈춰요.`, `숯불은 <b>${q.T0}도</b>, 부채질 1초마다 <b>${q.up}도</b>씩 올라요. <b>${q.goal}도</b>가 되는 때에 멈춰요. 온도계는 안 보여요!`, `멈추면 1초에 <b>${q.down}도</b>씩 식어요. <b>${q.wait}초 뒤</b>에 <b>${q.goal}도</b>가 되려면, 몇 도에서 멈출까요?`][lv]); await fanLab(L, q, { head: d, hero }); return; }
    L.rig("three");
    if (q.type === "one") { quest(`<b>${W[q.way].did}.</b>`); $("#panel").innerHTML = d; g.three({ way: q.way, k: 0, miss: null }); L.render(); await later(700); if (!ok()) return; await play(L, q.way); if (!ok()) return; quest(`${W[q.way].did}. 셋 가운데 <b>무엇이 없어져서</b> 꺼졌을까요?`); await choose(d, parts, q.a, { hero, cols: "is-3", hint: (id) => (id === "fuel" && q.a !== "fuel" ? "태울 것은 그대로 남아 있어요." : ASK[id]) }); if (!ok()) return; g.lamps(q.a); L.render(); quest(W[q.way].why); await later(1700); return; }
    if (q.type === "all") { g.three({ way: null, k: 0, idle: 1, miss: null }); quest(`${DO[q.by]} 불을 끄는 방법을 <b>모두</b> 골라요.`); await chooseAll(d, q.list.map((k) => ({ id: k, text: W[k].name, pic: wayPic(k) })), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${W[bad[0]].name}: ${W[bad[0]].why}` : "아직 남았어요. 하나씩 다시 살펴봐요.") }); if (!ok()) return; quest(`${W[q.a[0]].name}: ${W[q.a[0]].why}`); await play(L, q.a[0], 2.2); g.lamps(q.by); L.render(); await later(700); return; }
    if (q.type === "fix") { g.three({ way: null, k: 0, idle: 0.24, miss: q.by }); quest(`<b>${q.t}.</b> 어떻게 하면 잘 탈까요?`); await choose(d, q.list.map((t) => ({ id: t, text: t })), q.a, { hero, cols: "is-1", hint: () => `지금 모자란 것은 ${B[q.by]}이에요. 그것이 생기는 방법을 찾아요.`.replace("산소이에요", "산소예요").replace("높은 온도이에요", "높은 온도예요") }); if (!ok()) return; quest(q.why); g.lamps(null); snd.beam(); await L.tween(1.3, (k) => g.three({ idle: 0.24 + 0.76 * k })); await later(600); return; }
    g.three({ way: null, k: 0, idle: 0.24, miss: null }); quest(`<b>${q.t}.</b> 무엇이 모자랄까요?`); await choose(d, parts, q.a, { hero, cols: "is-3", hint: (id) => (id === "fuel" ? "태울 것은 있어요. 다른 것을 찾아요." : ASK[id]) }); if (!ok()) return; g.lamps(q.a); L.render(); quest(q.why); await later(1800);
  }

  /* ── 숯불 자물쇠: 공기구멍을 알맞게 연다 ── */
  const heat = (o, want) => Math.min(860, 420 + 400 * Math.min(1.1, o / want) ** 1.5);
  function lockLab(L, q, { head = "", hero, live }) {
    const g = L.grav, O = (h) => h * q.give, put = (h, fire = true) => g.lock({ h, o: O(h), T: fire ? heat(O(h), q.want) : 420 });
    return dialLab(L, { q, head, hero, live, start: { h: 0 }, answer: q.answer, ctls: [{ k: "h", label: "공기구멍", min: 0, max: P.HOLES, step: 1, ends: ["닫힘", "많이"], show: (h) => `${h}개` }], gauge: (s) => (live ? [O(s.h), "칸", "1분에 들어오는 산소"] : [q.c, "개", "배 속의 숯"]), apply: (s, on) => (on ? put(s.h) : g.lock({ h: s.h, o: 0, T: 420 })), go: live ? "" : "숯불 살리기", run: async (s) => { snd.beam(); await L.tween(1.5, (k) => g.lock({ h: s.h, o: O(s.h) * K.ease(k), T: 420 + (heat(O(s.h), q.want) - 420) * K.ease(k) })); },
      judge: (s) => { const o = O(s.h); return o < q.want ? { ok: false, text: `산소가 ${o}칸이라 ${q.want - o}칸 모자라요. 구멍을 더 열어요.` } : s.h > q.answer.h ? { ok: false, near: true, text: "잘 타요! 그런데 구멍을 덜 열어도 돼요. 숯을 아껴요." } : { ok: true, text: `산소 ${o}칸이 들어와서 숯 ${q.c}개가 활활 타요` }; }, miss: async (s, r) => { if (!r.near) await L.tween(0.8, (k) => g.nope(k)); await later(200); }, done: async () => { snd.bolt(); await L.tween(1.3, (k) => g.open(k)); } });
  }
  async function steps(lv, L, x) {
    const g = L.grav, q = P.LOCKS[lv], fresh = () => g.lock({ h: 0, T: 420, o: 0, add: 0, cover: 0 }), shake = () => L.tween(0.7, (k) => g.nope(k));
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("lock"); fresh(); g.lock({ tag: `숯 ${q.c}개`, sub: "구멍이 모두 닫혔어요" }); }, quest2: "자물쇠 배 속의 숯불이 <b>활활 살아나야</b> 열려요. 지금은 꺼져 가고 있어요.", want: `<div class="paper is-want">${lockPic({ h: 3, lit: true })}<p class="cap2">활활 타야 열려요</p></div>`, first: "숯 더 넣기", fail: async () => { snd.drop(); await L.tween(1.8, (k) => g.lock({ add: Math.min(1, k * 1.6), T: 420 - 110 * k })); await shake(); }, memo2: "어두워짐", after: `<div class="paper is-want">${lockPic()}<p class="cap2">찬 숯이 덮고, 산소도 모자라요</p></div>`,
      picks: { quilt: "이불을 덮어 따뜻하게 하기", stuff: "숯을 꾹꾹 채워 넣기", hole: "공기구멍 열기" }, right: "hole", hint: { quilt: "이불이 공기를 막아서 더 어두워졌어요.", stuff: "틈이 없어져서 산소가 못 들어와요." }, memo3: "공기구멍",
      tries: async (id) => { fresh(); if (id === "hole") { snd.beam(); await L.tween(1.5, (k) => g.lock({ h: 2 * k, T: 420 + 180 * k, o: 2 * q.give * k })); } else { snd.drop(); await L.tween(1.4, (k) => g.lock({ [id === "quilt" ? "cover" : "add"]: k, T: 420 - 110 * k })); await shake(); fresh(); } }, reset: async () => { fresh(); g.lock({ tag: `숯 ${q.c}개`, sub: `숯 하나에 산소 ${q.each}칸` }); },
      quest4: [0, 1, 2].map((i) => { const p = P.LOCKS[i]; return `숯 <b>${p.c}개</b>는 1분에 산소를 <b>${p.each}칸</b>씩 써요. 구멍 하나로 <b>${p.give}칸</b> 들어와요. 구멍을 <b>가장 적게</b> 열어요.`; }), memo4: (s) => `구멍 ${s.h}개`, run: (head) => lockLab(L, q, { head, hero: x.hero, live: lv === 0 })
    });
  }
  const why = () => { const s = caseNow().kind === "story"; return `<div class="why-two"><figure>${s ? coalPic(300) : boxPic()}<figcaption>산소가 모자라요</figcaption></figure><figure>${s ? coalPic(800, { fan: true }) : boxPic({ open: true })}<figcaption>새 산소가 와요</figcaption></figure></div>`; }; void shuffle; void gauge;
  return { teach, list, one, steps, why, lock: null };
}
