// 물질 방 3번(압력과 부피)의 실험 셋과 풍선 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=19";
import { weightPic, jarPic, bagPic, bubPic, winPic, cellBar } from "./draw.js?v=19";
export function labs(K) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, view, dots, dialLab, stopLab, step, missionSteps, listOf, gauge, note, tellOf, roll, shuffle } = K, mL = (v) => `${P.fix(v)} mL`, bagF = (V0, h) => P.bag(V0, h);
  const pic = (svg, cap, cls = "") => `<div class="paper ${cls}">${svg}<p class="cap2">${cap}</p></div>`;

  /* ── 공기 꾹 누르기 ── */
  const drop = async (L, n, V0) => { const g = L.grav; g.squash({ n: 0 }); await L.tween(0.75 + n * 0.55, (k) => { g.squash({ n: Math.min(n, k * n * 1.0001) }); }); g.squash({ n }); snd.drop(); void V0; };
  function squashLab(L, q, { head = "", hero }) {
    const g = L.grav, live = q.lv === 0, most = q.lv === 2; L.rig("squash"); g.squash({ V0: q.V0, n: 0, goal: q.goal, under: most });
    const judge = (s) => { const v = P.squeeze(q.V0, s.n), p = P.atm(s.n), so = s.n ? `추 ${s.n}개와 바깥 공기가 ${p}기압으로 눌러서 ${mL(v)}예요.` : "바깥 공기만 1기압으로 누르고 있어요."; if (most) return v > q.goal ? { ok: false, text: `${so} 아직 커요.` } : s.n > q.answer.n ? { ok: false, near: true, text: `${mL(v)}까지 줄었어요! 그런데 추를 덜 얹어도 돼요.` } : { ok: true, text: `추 ${s.n}개로 ${mL(v)}가 됐어요` }; return Math.abs(v - q.goal) < 0.01 ? { ok: true, text: `누르는 힘이 ${p}배라서 공기는 ${mL(v)}예요` } : { ok: false, text: `${so} ${v > q.goal ? "더 눌러야 해요." : "너무 세게 눌렀어요."}` }; };
    return dialLab(L, { q, head, hero, live, start: { n: 0 }, answer: q.answer, judge, sets: live ? [{ k: "n", cols: "is-3", list: P.WEIGHTS.map((n) => ({ v: n, text: n ? `${n}개` : "없음", pic: weightPic(n) })) }] : [], ctls: live ? [] : [{ k: "n", label: "추", min: 0, max: P.MAXW, step: 1, ends: ["없음", "많이"], show: (n) => `${n}개` }],
      gauge: (s) => (live ? [P.fix(P.squeeze(q.V0, s.n)), " mL", `${P.atm(s.n)}기압으로 눌러요`] : [q.V0, " mL", "처음 공기"]), apply: (s, on) => g.squash({ n: on ? s.n : 0 }), go: live ? "" : "추 얹기", run: (s) => (snd.tap(), drop(L, s.n, q.V0)), miss: async () => { if (!live) await later(500); }, done: async () => { if (most) snd.gem(); } });
  }

  /* ── 봉지 들고 산으로: 케이블카를 때맞춰 세운다 ── */
  const FULL = 5.4, NEAR = 0.34;
  function peakLab(L, q, { head = "", hero }) {
    const g = L.grav, hide = q.lv === 1, most = q.lv === 2, hot = most ? P.burstAt(q.V0, q.limit) : 99, H = (k) => k * FULL; L.rig("peak"); g.peak({ V0: q.V0, h: 0, limit: most ? q.limit : null, hide }); let out = false;
    return stopLab(L, { q, head, hero, sec: [10, 9, 9][q.lv], go: "케이블카 출발", stop: "여기서 세우기", at: q.answer.h / FULL,
      gauge: (k) => { const h = H(k), v = bagF(q.V0, h); return hide ? [P.fix(h).toFixed(1), " km", `바깥 힘 ${P.fix(P.press(h)).toFixed(1)}칸`] : out ? ["펑!", "", "봉지가 터졌어요"] : [Math.round(v), " mL", `높이 ${P.fix(h).toFixed(1)} km`]; },
      apply: (k) => { const h = H(k); if (k === 0) { out = false; g.peak({ V0: q.V0, h: 0, hide }); return; } if (h > hot) { if (!out) snd.bolt(); out = true; g.peak({ h: hot, burst: Math.min(0.9, 0.05 + (h - hot) * 1.6) }); return; } g.peak({ h }); },
      judge: (k) => { const h = H(k), s = Math.round(h), a = q.answer.h, v = Math.round(bagF(q.V0, s)); if (out) return { ok: false, text: `${q.limit} mL가 넘어서 터졌어요. 더 낮은 정거장에서 세워요.` }; if (Math.abs(h - s) > NEAR) return { ok: false, text: "정거장 사이에 섰어요. 정거장 글씨 앞에서 세워요." }; if (s === a) return { ok: true, text: `${s} km 정거장, 봉지는 ${v} mL예요` }; if (most) return { ok: false, text: `${s} km는 안 터지지만, 더 높은 정거장까지 갈 수 있어요.` }; return { ok: false, text: hide ? `${s} km는 ${P.press(s)}칸으로 눌러서 ${v} mL예요. ${s < a ? "더 올라가요." : "너무 높아요."}` : s < a ? `봉지가 아직 ${v} mL예요. 더 올라가요.` : `봉지가 ${v} mL로 너무 커졌어요.` }; },
      done: async () => { g.peak({ h: q.answer.h }); if (hide) await L.tween(0.9, (k) => g.peak({ hide: true, open: k })); } });
  }

  /* ── 떠오르는 방울 ── */
  const bub = (x, d) => ({ id: x.id, text: mL(x.v), pic: bubPic(x.v, d) });
  const floatUp = async (L, i, d, v, to = 0, sec = 2.2) => { snd.beam(); await L.tween(sec, (k) => L.grav.float(i, d, v, to, K.ease(k))); snd.gem(); };
  async function bubbleQ(L, q, head, hero, ok) {
    const g = L.grav, up = q.type === "up", big = Math.max(...q.list.map((x) => x.v)); L.rig("dive"); g.clearSea(); g.lane(0, { x: -1.1, dd: up ? q.d : 1, d: up ? q.d : 0, v: up ? q.v : q.V, tag: mL(up ? q.v : q.V), s: 0.62, side: true, push: true }); L.render();
    await choose(head, q.list.map((x) => bub(x, big)), q.a, { hero, cols: "is-3", hint: (id) => { const v = Number(id), t = up ? q.v : q.V; return v === t ? "공기의 양은 그대로지만 누르는 힘이 달라졌어요." : (up ? v < q.V : v > q.V) ? `${q.d} m에서는 모두 ${P.deep(q.d)}기압이에요. 몇 배인지 생각해요.` : `물 표면은 1기압, ${q.d} m는 ${P.deep(q.d)}기압이에요.`; } }); if (!ok()) return;
    if (up) await floatUp(L, 0, q.d, q.v); else { snd.beam(); await L.tween(2.2, (k) => { const u = K.ease(k); g.lane(0, { dd: 1 + (q.d - 1) * u }); g.float(0, 0, q.V, q.d, u); }); } if (!ok()) return; quest(up ? `누르는 힘이 ${P.deep(q.d)}기압에서 1기압으로 줄어서, 방울이 <b>${P.deep(q.d)}배</b>가 됐어요.` : `누르는 힘이 <b>${P.deep(q.d)}배</b>가 되어서, 풍선이 ${mL(q.v)}로 줄었어요.`); await later(1700);
  }
  /** 큰 것부터 차례대로 누르기 */
  function orderQ(L, q, head, hero) {
    return new Promise((done) => { const g = L.grav, p = $("#panel"), here = view(), A = q.answer.order; let k = 0, busy = false; L.rig("dive"); g.clearSea({ force: false }); q.list.forEach((x, i) => g.lane(i, { x: -2.55 + i * 1.75, dd: x.d, d: x.d, v: x.v, s: 0.42, tag: mL(x.v), name: P.NAMES[i], side: false, push: false })); L.render();
      p.innerHTML = `${head}<div class="picks is-set is-2">${q.list.map((x, i) => `<button type="button" class="pick" data-i="${i}"><span><b>${P.NAMES[i]}</b> ${x.d} m<br>${mL(x.v)}</span></button>`).join("")}</div>${note}`; const tell = tellOf(p), P1 = (i) => `${P.NAMES[i]}는 ${P.deep(q.list[i].d)}기압에서 ${mL(q.list[i].v)}`;
      const tap = async (i) => { const b = $(`[data-i="${i}"]`, p); if (busy || k >= 4 || b.disabled) return; if (i !== A[k]) { snd.no(); hero("oops", "shake"); b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); tell(`${P1(i)}예요. 물 위에서 더 커질 방울이 있어요.`); return; } busy = true; b.disabled = true; b.classList.add("is-ok"); $("span", b).innerHTML = `<b>${k + 1}번째</b><br>${mL(q.end[i])}`; tell("", false); await floatUp(L, i, q.list[i].d, q.list[i].v, 0, 1.1); if (here !== view()) return; k++; busy = false; if (k < 4) { tell(`${k + 1}번째로 클 방울은 무엇일까요?`, false); return; } snd.ok(); burst(b); hero("happy", "jump"); tell(q.same ? "똑같이 불어도 깊은 곳의 방울이 가장 크게 커져요" : "처음에 작아도 깊은 곳에서 왔다면 크게 커져요", false); await later(1700); if (here === view()) done(); };
      $$("[data-i]", p).forEach((b) => { b.onclick = () => tap(Number(b.dataset.i)); }); if (isTest) window.__sci = { q, answer: q.answer, set: async (v) => { for (const i of v.order) await tap(i); } }; });
  }
  function twoLab(L, q, head, hero) {
    const g = L.grav; L.rig("dive"); g.clearSea({ force: false }); const put = (s) => { g.lane(0, { x: -1.1, dd: s.d, d: s.d, v: s.v, s: 0.62, side: true, push: false, tag: mL(s.v) }); };
    return dialLab(L, { q, head, hero, start: { d: 10, v: 10 }, answer: q.answer, ctls: [{ k: "d", label: "잠수부 깊이", min: 10, max: 40, step: 10, ends: ["", ""], show: (v) => `${v} m` }, { k: "v", label: "부는 공기", min: 10, max: 60, step: 10, ends: ["", ""], show: (v) => `${v} mL` }], apply: put, go: "방울 불기", run: (s) => floatUp(L, 0, s.d, s.v), miss: async (s) => { await later(700); void s; },
      judge: (s) => { const V = P.rise(s.v, s.d); if (s.d > q.D) return { ok: false, text: `${q.D} m보다 깊이 내려가면 위험해요. 더 얕은 곳에서 불어요.` }; if (V !== q.V) return { ok: false, text: `물 표면에서 ${mL(V)}가 됐어요. ${V < q.V ? `${q.V - V} mL 모자라요.` : `${V - q.V} mL나 커요.`}` }; return s.d < q.D ? { ok: false, near: true, text: `${mL(V)} 맞아요! 그런데 더 깊은 곳에서 불면 공기를 아낄 수 있어요.` } : { ok: true, text: `공기 ${mL(s.v)}만 불어도 물 표면에서 ${mL(V)}가 돼요` }; }, done: async () => snd.gem() });
  }

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "squash") {
      L.rig("squash"); if (!(await step(ok, "13a1", "추 하나 얹기", gauge(24, " mL", "1기압으로 눌러요")))) return; if (!(await step(ok, "13a2", "추를 골라 보기", `${gauge(12, " mL", "2기압으로 눌러요")}${paper("힘은 2배, 공기는 절반!<br>1 × 24 = 2 × 12")}`, () => drop(L, 1, 24)))) return; say("13a3"); await squashLab(L, { lv: 0, V0: 24, goal: 8, answer: { n: 2 } }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("누르는 힘 × 공기 부피는 늘 24<br>공기 알갱이의 수는 그대로예요"));
    } else if (id === "peak") {
      L.rig("peak"); if (!(await step(ok, "13b1", "산 위로 올라가기", pic(bagPic({ f: 1 }), "바닷가에서는 360 mL")))) return; $("#panel").innerHTML = gauge(360, " mL", "봉지 부피"); snd.beam(); await L.tween(3.4, (k) => { const h = 5 * K.ease(k), o = $(".gauge output"); g.peak({ h }); if (o) o.textContent = `${Math.round(bagF(360, h))} mL`; }); if (!ok()) return; if (!(await step(ok, "13b2", "내가 세워 보기", `<div class="paper">${cellBar(5)}<p class="cap2">5 km에서는 10칸에서 5칸으로!<br>누르는 힘이 절반이라 봉지는 2배</p></div>`))) return; say("13b3"); quest("봉지가 <b>450 mL</b>가 되는 정거장에서 세워요."); await peakLab(L, { lv: 0, V0: 360, goal: 450, answer: { h: 2 } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("1 km마다 바깥 힘이 한 칸씩 줄어요<br>힘 × 봉지 부피는 늘 같아요<br><small>칸은 이해를 돕는 모형 값이에요</small>"));
    } else {
      L.rig("dive"); g.lane(0, { x: -1.1, dd: 10, d: 10, v: 30, tag: "30 mL", s: 0.62, side: true, push: true }); if (!(await step(ok, "13c1", "방울 띄워 보기", gauge(30, " mL", "10 m 깊이의 방울")))) return; $("#panel").innerHTML = ""; if (!(await step(ok, "13c2", "더 깊이 가 보기", `${gauge(60, " mL", "물 표면의 방울")}${paper("2기압 → 1기압<br>30 mL → 60 mL")}`, () => floatUp(L, 0, 10, 30)))) return; say("13c3"); quest("<b>20 m</b>에서 <b>20 mL</b> 방울을 불었어요. 물 표면에서는 얼마일까요?"); await bubbleQ(L, { type: "up", d: 20, v: 20, V: 60, a: "60", list: [20, 40, 60].map((v) => ({ id: String(v), v })) }, "", hero, ok); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("10 m마다 1기압씩 늘어요<br>20 m는 3기압, 30 m는 4기압"));
    }
  }
  const list = (id, lv, n, r) => (id === "dive" ? P.diveQuiz(lv, n, r) : listOf(n, (i, last) => (id === "squash" ? P.squashPuzzle(lv, r, last?.answer.n) : P.peakPuzzle(lv, r, last?.answer.h)), (q) => (id === "peak" ? String(q.answer.h) + (lv ? q.V0 : "") : JSON.stringify([q.answer, q.V0]))));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n);
    if (id === "squash") { quest([`추를 골라 공기를 <b>${mL(q.goal)} 깃발</b>까지 줄여요.`, `공기 <b>${q.V0} mL</b>를 <b>${q.goal} mL</b>로 줄여요. 추 하나가 1기압이에요. <b>먼저 생각하고</b> 얹어요.`, `<b>${q.V0} mL</b>를 <b>${q.goal} mL 이하</b>로 줄여요. 추는 <b>가장 적게</b>!`][lv]); await squashLab(L, q, { head: d, hero }); return; }
    if (id === "peak") { quest([`바닷가에서 ${q.V0} mL인 봉지예요. <b>${q.goal} mL</b>가 되는 정거장에서 세워요.`, `<b>${q.V0} mL</b> 봉지가 <b>${q.goal} mL</b>가 되는 정거장은 어디일까요? 1 km마다 <b>10칸</b>에서 한 칸씩 줄어요.`, `<b>${q.V0} mL</b> 봉지예요. <b>${q.limit} mL</b>가 넘으면 터져요. 갈 수 있는 <b>가장 높은 정거장</b>에서 세워요.`][lv]); await peakLab(L, q, { head: d, hero }); return; }
    if (q.type === "order") { quest(`물 표면에 올라오면 <b>가장 커질 방울부터</b> 차례대로 눌러요.${q.same ? " 분 공기는 모두 같아요." : ""}`); await orderQ(L, q, d, hero); return; }
    if (q.type === "two") { quest(`물 표면에서 <b>${q.V} mL</b>가 되게 불어요. <b>${q.D} m까지만</b> 가고, 공기는 <b>가장 적게</b>!`); await twoLab(L, q, d, hero); return; }
    quest(q.type === "up" ? `<b>${q.d} m</b> 깊이에서 <b>${mL(q.v)}</b> 방울을 불었어요. 물 표면에 오면 얼마일까요?` : `물 표면에서 <b>${mL(q.V)}</b>인 풍선을 <b>${q.d} m</b>까지 들고 내려가요. 얼마가 될까요?`); await bubbleQ(L, q, d, hero, ok);
  }

  /* ── 풍선 자물쇠: 둘레의 공기를 빼서 풍선을 창에 꼭 맞춘다 ── */
  function lockLab(L, q, { head = "", hero, live }) {
    const g = L.grav, V = (n) => P.balloon(q, n), put = (n) => g.lock({ V: V(n), goal: q.goal, p: q.p - n, pump: n % 1 ? Math.sin((n % 1) * Math.PI) : 0 });
    return dialLab(L, { q, head, hero, live, start: { n: 0 }, answer: q.answer, ctls: [{ k: "n", label: "펌프질", min: 0, max: q.p - 2, step: 1, ends: ["안 함", "많이"], show: (n) => `${n}번` }], gauge: (s) => (live ? [Math.round(V(s.n)), " mL", `둘레 공기 ${q.p - s.n}칸`] : [q.V, " mL", `둘레 공기 ${q.p}칸`]), apply: (s, on) => put(on ? s.n : 0), go: live ? "" : "펌프질하기",
      run: async (s) => { await L.tween(0.3 + s.n * 0.55, (k) => put(Math.min(s.n, k * s.n * 1.0001))); put(s.n); }, miss: async (s) => { await L.tween(0.8, (k) => g.nope(k)); if (!live) { await later(300); put(0); } void s; }, judge: (s) => { const v = Math.round(V(s.n)); return v === q.goal ? { ok: true, text: `둘레 공기가 ${q.p - s.n}칸이 되어서 풍선이 ${v} mL예요` } : { ok: false, text: v < q.goal ? `풍선이 ${v} mL예요. 창에 틈이 남았어요. 공기를 더 빼요.` : `풍선이 ${v} mL로 창보다 커졌어요. 공기를 덜 빼요.` }; }, done: async () => { snd.bolt(); await L.tween(1.3, (k) => g.open(k)); } });
  }
  async function steps(lv, L, x) {
    const g = L.grav, q = P.LOCKS[lv], put = (p, pump = 0) => g.lock({ V: q.V * q.p / p, goal: q.goal, p, pump }), go = (to, sec = 1.6) => L.tween(sec, (k) => put(q.p + (to - q.p) * k, Math.abs(Math.sin(k * Math.PI * 3)))), fresh = () => { put(q.p); };
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("lock"); fresh(); }, quest2: "자물쇠 배 속의 풍선이 <b>둥근 창에 꼭 차야</b> 열려요.", want: `<div class="paper is-want">${winPic({ V: q.V, goal: q.goal })}<p class="cap2">창에 꼭 차야 열려요</p></div>`, first: "둘레에 공기 더 넣기", fail: async () => { snd.beam(); await go(q.p + 5, 1.8); await L.tween(0.7, (k) => g.nope(k)); }, memo2: "작아짐", after: `<div class="paper is-want">${winPic({ V: q.V * q.p / (q.p + 5), goal: q.goal, puffs: 90 })}<p class="cap2">둘레의 공기가 풍선을 꽉 눌러요</p></div>`,
      picks: { more: "공기를 더 빨리 넣기", water: "창 속에 물을 가득 채우기", pump: "풍선 둘레의 공기 빼기" }, right: "pump", hint: { more: "둘레의 공기가 더 세게 눌러서 풍선이 더 작아졌어요.", water: "물이 풍선을 눌러서 커지지 않아요." }, memo3: "공기 빼기",
      tries: async (id) => { fresh(); snd.beam(); if (id === "pump") await go(q.p - 2, 1.4); else { await go(id === "more" ? q.p + 5 : q.p + 2, id === "more" ? 0.9 : 1.4); await L.tween(0.6, (k) => g.nope(k)); fresh(); } }, reset: async () => fresh(),
      quest4: ["펌프질 한 번에 둘레 공기가 <b>한 칸</b>씩 빠져요. 풍선을 <b>600 mL</b>로 키워 창에 꼭 맞춰요.", "둘레 공기가 <b>10칸</b>일 때 풍선이 <b>240 mL</b>예요. <b>400 mL</b>가 되려면 펌프질을 몇 번 할까요?", "둘레 공기가 <b>8칸</b>일 때 풍선이 <b>300 mL</b>예요. <b>600 mL</b>가 되려면 펌프질을 몇 번 할까요?"],
      memo4: (s) => `${s.n}번`, run: (head) => { fresh(); return lockLab(L, q, { head, hero: x.hero, live: lv === 0 }); }
    });
  }
  const why = () => `<div class="why-two"><figure>${bagPic({ f: 1, push: 10 })}<figcaption>세게 누르면 작아요</figcaption></figure><figure>${bagPic({ f: 1.7, push: 5 })}<figcaption>약하게 누르면 커져요</figcaption></figure></div>`; void jarPic; void roll; void shuffle;
  return { teach, list, one, steps, why, lock: null };
}
