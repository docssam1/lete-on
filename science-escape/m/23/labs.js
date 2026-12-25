// 지구와 생명 방 3번(지구 자기장)의 실험 셋과 나침반 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=34";
import { caseNow } from "../../cases.js?v=34";
import { needlePic, magPic, fieldPic, driftPic, ringPic, headPic, runPic } from "./draw.js?v=34";
export function labs(K) {
  const { $, say, quest, next, paper, choose, later, snd, dots, dialLab, chooseAll, stopLab, step, missionSteps, listOf, gauge, roll } = K, card = (pic, cap) => `<div class="paper is-want">${pic}<p class="cap2">${cap}</p></div>`, KA = ["가", "나", "다", "라"];
  if (!document.getElementById("css-m23")) { const c = document.createElement("style"); c.id = "css-m23"; c.textContent = '.picks.is-ndl4{grid-template-columns:repeat(4,minmax(0,1fr))}.is-ndl4 .pick{padding-inline:2px}.is-ndl4 .pick .mi{max-width:64px}.paper>.mi.is-field{max-width:230px}.is-want>.mi.is-ndl{max-width:76px}@media (max-width:599px){.is-ndl4 .pick .mi{max-width:54px}.is-ndl4 .pick{font-size:13px}.paper>.mi.is-field{max-width:180px}}@media (max-height:500px) and (min-width:600px){.is-ndl4 .pick{font-size:12px;min-height:0;padding-block:1px}.is-ndl4 .pick .mi{max-width:40px}.paper>.mi.is-field{max-width:130px}.is-want>.mi.is-ndl{max-width:46px}}'; document.head.append(c); }
  /* ── 바늘 방향 ── */
  const swing = async (L, list, from = () => 90, sec = 1.7) => { const g = L.grav; snd.tap(); await L.tween(sec, (k) => list.forEach((s) => g.settle(s, from(s), k))); }, HINT = "빨간 끝은 N극에서 밀려나고 S극 쪽으로 끌려가요.";
  async function needleQ(L, q, d, hero, ok) {
    const g = L.grav; L.rig("needle");
    if (q.type === "one") { g.needle({ o: q.o, list: [q.s], ask: q.s }); L.render(); quest("<b>?</b> 자리에 나침반을 놓아요. 바늘은 어느 쪽을 가리킬까요?"); await choose(d, q.opts.map((x, i) => ({ id: x.id, text: KA[i], pic: needlePic(x.ang) })), q.a, { hero, cols: "is-ndl4", hint: (id) => (id === "180" ? `빨간 끝이 거꾸로예요. ${HINT}` : HINT) }); if (!ok()) return; await swing(L, [q.s]); if (!ok()) return; g.needle({ ask: 0, lines: true }); L.render(); quest("바늘이 주황색 <b>힘의 길</b>을 따라 섰어요."); await later(1300); return; }
    if (q.type === "broken") { g.needle({ o: q.o, list: q.list, ang: q.ang, nums: true }); L.render(); quest("방향이 틀린 <b>고장 난 나침반</b>을 <b>모두</b> 찾아요."); await chooseAll(d, q.list.map((s, i) => ({ id: String(s), text: `${s}번`, pic: needlePic(q.ang[i]) })), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${bad[0]}번은 멀쩡해요. ${HINT}` : "아직 남았어요. N극에서 나와 S극으로 가는 길을 그려 봐요.") }); if (!ok()) return; g.needle({ ang: null, lines: true }); await swing(L, q.a.map(Number), (s) => q.ang[q.list.indexOf(s)]); quest("고친 바늘은 모두 <b>힘의 길</b>을 따라 서요."); await later(1200); return; }
    if (q.type === "hide") { g.needle({ o: q.o, list: q.list, hide: true }); L.render(); quest("상자 속에 막대자석이 숨어 있어요. 바늘을 보고 <b>어떻게 놓였는지</b> 맞혀요."); await choose(d, P.TURNS.map((o) => ({ id: String(o), text: `N ${P.WAY[o]}`, pic: magPic(o) })), q.a, { hero, cols: "is-ndl4", hint: () => "바늘의 빨간 끝은 S극 쪽으로 끌려가요. 한 나침반씩 맞춰 봐요." }); if (!ok()) return; snd.gem(); g.needle({ hide: false, lines: true }); L.render(); await later(1500); return; }
    g.needle({ o: q.o, list: q.list, ask: q.list, nums: true }); L.render(); quest("바늘이 <b>이 그림</b>처럼 서는 자리는 어디일까요?"); await choose(`${d}${card(needlePic(q.ang), "이렇게 서요")}`, q.list.map((s) => ({ id: String(s), text: `${s}번` })), q.a, { hero, cols: "is-ndl4", hint: (id) => `${id}번 자리에서는 바늘이 다른 쪽을 가리켜요. 힘의 길을 그려 봐요.` }); if (!ok()) return; await swing(L, q.list); g.needle({ ask: 0, lines: true }); L.render(); await later(1000);
  }
  /* ── 움직이는 북쪽: 알맞은 해에 멈춘다 ── */
  function driftLab(L, q, { head = "", hero }) {
    const g = L.grav, live = q.lv === 0, max = q.lv === 2 ? 2000 : 1250, y = (k) => P.yearOf(q, k); L.rig("drift"); g.drift({ from: q.from, y: q.from, goal: live ? q.answer.y : null, km: 0, max, hide: !live, plate: q.lv === 2 ? "2000년까지 20 km씩" : "해마다 50 km쯤" });
    return stopLab(L, { q, head, hero, sec: [10, 10, 12][q.lv], at: (q.answer.y - q.from) / (P.END - q.from), go: "시간 보내기", stop: "지금 멈추기", gauge: (k) => (live ? [Math.round(P.moved(q.from, y(k))), " km", `${Math.floor(y(k) + 1e-6)}년`] : [Math.floor(y(k) + 1e-6), "년", `${q.km} km에서 멈춰요`]),
      apply: (k) => { const v = y(k); g.drift({ y: v, km: P.moved(q.from, v), hide: !live, ...(q.lv === 2 ? { plate: v < 2000 ? "2000년까지 20 km씩" : "이제 50 km씩!" } : {}) }); },
      judge: (k) => { const d = y(k) - q.answer.y; if (Math.abs(d) <= P.NEAR[q.lv]) return { ok: true, text: `${q.answer.y}년, ${q.km} km 움직였어요` }; const km = Math.round(P.moved(q.from, y(k)) / 10) * 10; return { ok: false, text: `${d < 0 ? "아직 일러요" : "지나쳤어요"}. 이때는 ${km} km쯤 움직였어요.` }; }, done: async () => { g.drift({ y: q.answer.y, km: q.km, hide: false }); L.render(); } });
  }
  /* ── 오로라 고리 ── */
  const nm = (i) => `${P.NAMES[i]} 마을`;
  function ringLab(L, q, { head = "", hero }) {
    const g = L.grav, live = q.lv === 0, S = (s) => ({ k: s.k, s: s.s || "mid" }); L.rig("aurora"); g.ring({ spots: q.spots, goal: q.goal, k: q.k0, track: true, sun: !live });
    return dialLab(L, { q, head, hero, live, start: live ? { k: q.k0 } : { k: q.k0, s: q.answer.s === "mid" ? "weak" : "mid" }, answer: q.answer, ctls: [{ k: "k", label: "자석의 북쪽", min: 1, max: 9, step: 1, ends: ["1번", "9번"], show: (v) => `${v}번 자리` }], sets: live ? [] : [{ k: "s", cols: "is-3", list: Object.keys(P.SUNS).map((v) => ({ v, text: P.SUNS[v] })) }],
      gauge: live ? (s) => [P.sees(q.spots[0], s.k) ? "보여요" : "안 보여요", "", "가 마을의 오로라"] : null, apply: (s, on) => g.ring({ ...S(s), ring: on, open: on }), go: live ? "" : "오로라 켜기", run: async (s) => { snd.beam(); g.ring({ ...S(s), ring: true, open: true }); L.render(); await later(1100); },
      judge: (s) => { const bad = q.goal.filter((i) => !P.sees(q.spots[i], s.k, s.s || "mid")); if (!bad.length) return { ok: true, text: live ? "고리가 지나가요. 하늘에 오로라가 떴어요" : "두 마을에서 함께 오로라가 보여요" }; const i = bad[0], out = P.dist(q.spots[i], s.k) > P.RING[s.s || "mid"]; return { ok: false, near: bad.length < q.goal.length, text: `${nm(i)}은 고리 ${out ? "바깥" : "안쪽"}에 있어요. ${live ? (out ? "별을 더 가까이 옮겨요." : "별을 더 멀리 옮겨요.") : out ? "별을 옮기거나 고리를 키워요." : "별을 옮기거나 고리를 줄여요."}` }; }, done: async () => snd.gem() });
  }
  async function auroraQ(L, q, d, hero, ok) {
    const g = L.grav; if (q.type === "one" || q.type === "two") { quest(q.type === "one" ? "자석의 북쪽을 옮겨서, <b>가 마을</b> 하늘에 오로라를 띄워요." : "<b>가 마을</b>과 <b>나 마을</b>에서 <b>함께</b> 보이게 해요. 해에서 부는 바람이 셀수록 고리가 커요."); await ringLab(L, q, { head: d, hero }); return; }
    L.rig("aurora");
    if (q.type === "real") { g.ring({ real: q.list, ring: true, track: false, sky: "ask", skyName: "그곳의 밤하늘" }); L.render(); quest("진짜 오로라 고리예요. 오로라가 <b>자주 보이는 곳</b>을 <b>모두</b> 골라요."); await chooseAll(d, q.list.map((k, i) => ({ id: k, text: `${i + 1} ${P.REAL[k].name}` })), q.a, { hero, cols: "is-2", hint: (bad) => (bad.length ? `${P.REAL[bad[0]].name}에는 고리가 지나가지 않아요.` : "아직 남았어요. 고리에 닿은 번호를 더 찾아요.") }); if (!ok()) return; g.ring({ sky: true, skyName: `${P.REAL[q.a[0]].name}의 밤하늘` }); L.render(); await later(1200); return; }
    g.ring({ spots: q.spots, k: q.k0, to: q.k1, track: true, sky: "ask", skyName: "옮겨 간 뒤의 하늘" }); L.render(); quest(`자석의 북쪽이 <b>${q.k1}번 노란 별</b>로 옮겨 가면, 오로라가 보일 마을을 <b>모두</b> 골라요.`); await chooseAll(d, q.spots.map((p, i) => ({ id: P.NAMES[i], text: nm(i) })), q.a, { hero, cols: "is-3", hint: (bad) => { if (!bad.length) return "아직 남았어요. 고리를 통째로 옮긴 모습을 떠올려요."; const i = P.NAMES.indexOf(bad[0]); return P.sees(q.spots[i], q.k0) ? `${nm(i)}은 지금만 보여요. 고리가 옮겨 가면 안 보여요.` : `${nm(i)}은 옮겨 간 고리에 닿지 않아요.`; } }); if (!ok()) return; snd.beam(); await roll(L, q.k0, q.k1, 1.6, (v) => g.ring({ k: v })); g.ring({ k: q.k1, to: null, sky: true, skyName: `${q.a[0]} 마을의 밤하늘` }); L.render(); await later(1100);
  }

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "needle") {
      L.rig("needle"); g.needle({ o: 0, list: [5], ask: 5 }); if (!(await step(ok, "23a1", "바늘 놓기", card(needlePic(90), "빨간 끝이 N극이에요")))) return; if (!(await step(ok, "23a2", "더 놓아 보기", card(fieldPic({ o: 0, list: [5] }), "N극에서 밀려나요"), () => swing(L, [5])))) return; g.needle({ list: P.SPOTS, ask: 0 }); if (!(await step(ok, "23a3", "스스로 맞혀 보기", card(fieldPic({ o: 0, lines: true }), "N극에서 나와 S극으로 들어가요"), async () => { await swing(L, P.SPOTS, () => 90, 2); g.needle({ lines: true }); L.render(); }))) return;
    } else if (id === "drift") {
      L.rig("drift"); g.drift({ y: 2000, from: 2000, km: 0 }); if (!(await step(ok, "23b1", "시간 보내기", card(driftPic({ years: [2000] }), "2000년의 자리예요")))) return; if (!(await step(ok, "23b2", "내가 멈춰 보기", `${gauge("1000", " km", "20년 동안 움직인 거리")}${paper("50 km씩 20번이면 1000 km")}`, async () => { snd.beam(); await L.tween(3.2, (k) => g.drift({ y: 2000 + 20 * k, km: 1000 * k })); }))) return; say("23b3"); quest("빨간 별이 <b>깃발</b>에 닿으면 멈춰요."); await driftLab(L, { lv: 0, from: 2000, km: 600, answer: { y: 2012 } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("50 km씩 12번이면 600 km<br><small>50 km는 어림한 값이에요</small>"));
    } else {
      const T = { spots: [[-24, 9], [30, -22], [6, 44]], goal: [0] }; L.rig("aurora"); g.ring({ ...T, k: 8 }); if (!(await step(ok, "23c1", "북쪽 옮겨 보기", card(ringPic({ k: 8 }), "빨간 별이 자석의 북쪽이에요")))) return; if (!(await step(ok, "23c2", "마을에 띄워 보기", card(ringPic({ k: 2 }), "고리도 따라왔어요"), async () => { snd.beam(); await roll(L, 8, 2, 2.4, (v) => g.ring({ k: v })); }))) return; say("23c3"); const s = T.spots[0], k = P.KS.find((v) => P.sees(s, v)); quest("<b>가 마을</b> 하늘에 오로라를 띄워요."); await ringLab(L, { lv: 0, ...T, k0: 9, answer: { k } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("고리가 지나는 곳에서 오로라가 보여요<br><small>자리와 크기는 이해를 돕는 모형이에요</small>"));
    }
  }
  const list = (id, lv, n, r) => (id === "needle" ? P.needleQuiz(lv, n, r) : id === "aurora" ? P.auroraQuiz(lv, n, r) : listOf(n, (i, last) => P.driftPuzzle(lv, r, last?.answer.y), (q) => String(q.answer.y)));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n); if (id === "needle") return needleQ(L, q, d, hero, ok); if (id === "aurora") return auroraQ(L, q, d, hero, ok);
    quest([`빨간 별이 <b>깃발</b>에 닿으면 멈춰요. ${q.km} km를 움직인 자리예요.`, `2000년부터 해마다 <b>50 km</b>씩 움직여요. <b>${q.km} km</b> 움직인 해에 멈춰요. <b>먼저 셈하고</b> 시작해요.`, `${q.from}년에 출발해요. 2000년까지는 해마다 <b>20 km</b>, 그 뒤로는 <b>50 km</b>예요. 모두 <b>${q.km} km</b> 움직인 해에 멈춰요.`][lv]); await driftLab(L, q, { head: d, hero });
  }
  /* ── 나침반 자물쇠 ── */
  const turn = (v) => (v ? `${v > 0 ? "동쪽" : "서쪽"} ${Math.abs(v)}도` : "0도");
  function lockLab(L, q, { head = "", hero }) {
    const g = L.grav, live = q.lv === 0, w0 = q.w0 ?? q.w; g.lock({ w: w0, a: 0, tag: q.w0 ? "2000년의 바늘" : "노란 별이 지도의 북쪽" });
    return dialLab(L, { q, head, hero, live, start: { a: 0 }, answer: q.answer, ctls: [{ k: "a", label: "화살표 되돌리기", min: -20, max: 20, step: 1, ends: ["서쪽으로", "동쪽으로"], show: turn }], apply: (s, on) => g.lock({ a: on ? s.a : 0, w: w0 }), go: live ? "" : "화살표 돌리기",
      run: async (s) => { if (q.w0) { await roll(L, q.w0, q.w, 1, (v) => g.lock({ w: v, a: 0 })); g.lock({ tag: `${q.y1}년의 바늘` }); } snd.tap(); await roll(L, 0, s.a, 1.1, (v) => g.lock({ a: v })); },
      judge: (s) => (s.a === q.w ? { ok: true, text: "화살표가 북쪽 별을 딱 가리켜요" } : s.a === 0 ? { ok: false, text: "아직 바늘과 같은 쪽이에요. 화살표를 되돌려요." } : s.a * q.w < 0 ? { ok: false, text: "별과 반대쪽으로 더 멀어졌어요." } : { ok: false, near: Math.abs(s.a - q.w) < 2, text: Math.abs(s.a) < Math.abs(q.w) ? "별까지 조금 더 돌려야 해요." : "별을 지나쳤어요. 조금 덜 돌려요." }),
      miss: async (s, r) => { if (!live) { if (!r.near) await L.tween(0.6, (k) => g.nope(k)); await later(300); g.lock({ w: w0, a: 0, tag: q.w0 ? "2000년의 바늘" : "노란 별이 지도의 북쪽" }); L.render(); } }, done: async () => { snd.bolt(); await L.tween(1.3, (k) => g.open(k)); } });
  }
  async function steps(lv, L, x) {
    const g = L.grav, q = P.LOCKQ[lv], w = q.w0 ?? q.w, a0 = w > 0 ? -7 : 7, nope = () => L.tween(0.8, (k) => g.nope(k));
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("lock"); g.lock({ w, a: a0, tag: "노란 별이 지도의 북쪽", reset: true }); }, quest2: "파란 <b>화살표</b>가 노란 <b>북쪽 별</b>을 가리켜야 열려요. 빨간 것은 나침반 바늘이에요.", want: card(headPic({ w, a: w, blank: true }), "이렇게 되어야 열려요"), first: "바늘 따라 돌리기", fail: async () => { snd.tap(); await roll(L, a0, 0, 1.2, (v) => g.lock({ a: v })); await nope(); }, memo2: "비켜남", after: card(headPic({ w, a: 0 }), "바늘은 별에서 비켜나 있어요"),
      picks: { shake: "바늘을 톡톡 흔들기", big: "더 큰 나침반으로 바꾸기", back: "비켜난 만큼 되돌리기" }, right: "back", hint: { shake: "흔들려도 바늘은 다시 같은 쪽을 가리켜요.", big: "큰 나침반도 똑같이 비켜난 곳을 가리켜요." }, memo3: "되돌리기",
      tries: async (id) => { if (id === "shake") { await L.tween(1.5, (k) => g.lock({ w: w + Math.sin(k * 22) * 9 * (1 - k), a: Math.sin(k * 22) * 9 * (1 - k) })); g.lock({ w, a: 0 }); await nope(); } else if (id === "big") { await L.tween(0.9, (k) => g.lock({ size: 1 + 0.16 * k })); await nope(); g.lock({ size: 1 }); } else { snd.gem(); await L.tween(1, (k) => g.lock({ a: Math.sin(k * Math.PI) * w * 0.4 })); g.lock({ a: 0 }); } }, reset: async () => g.lock({ w, a: 0, size: 1 }),
      quest4: ["화살표를 바늘에서 조금씩 되돌려, <b>북쪽 별</b>을 딱 가리키게 해요.", "이 마을의 바늘은 지도의 북쪽보다 <b>동쪽으로 11도</b> 비켜나요. 어느 쪽으로 몇 도 되돌릴까요?", "2000년의 바늘은 <b>서쪽으로 6도</b> 비켜났어요. <b>10년마다 1도</b>씩 더 비켜나요. <b>2030년</b>에는 어느 쪽으로 몇 도 되돌릴까요?"], memo4: (s) => turn(s.a), run: (head) => lockLab(L, q, { head, hero: x.hero })
    });
  }
  const why = () => (caseNow().kind === "story" ? `<div class="why-two"><figure>${driftPic({ years: [1990, 2020], trail: [1990, 2020] })}<figcaption>자석의 북쪽이 움직여요</figcaption></figure><figure>${runPic("36")}<figcaption>번호도 고쳐요</figcaption></figure></div>` : `<div class="why-two"><figure>${ringPic({ k: 3, korea: true })}<figcaption>고리가 멀면 안 보여요</figcaption></figure><figure>${ringPic({ k: 8, korea: true })}<figcaption>가까우면 보여요</figcaption></figure></div>`);
  return { teach, list, one, steps, why, lock: null };
}
