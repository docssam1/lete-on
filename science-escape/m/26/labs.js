// 지구와 생명 방 6번(높이와 기온)의 실험 셋과 눈송이 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=24";
import { caseNow } from "../../cases.js?v=24";
import { wearPic, stepPic, mountPic, peakPic, layerPic, floorPic, flakePic, whyPic } from "./draw.js?v=24";
export function labs(K) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, view, dots, dialLab, chooseAll, step, missionSteps, listOf, gauge, note, tellOf, roll } = K, card = (pic, cap) => `<div class="paper is-want">${pic}<p class="cap2">${cap}</p></div>`, deg = P.deg, NONE = () => {};
  if (!document.getElementById("css-m26")) { const c = document.createElement("style"); c.id = "css-m26"; c.textContent = '.picks.is-m26{grid-template-columns:repeat(4,minmax(0,1fr))}.is-m26 .pick{padding:8px 3px;font-size:14.5px;line-height:1.25}.is-m26 .pick .mi{max-width:62px}.is-m26 .pick small{display:block;font-size:.88em;opacity:.8}.picks.is-m26o .pick{min-height:54px;font-size:16px;line-height:1.25}.picks.is-m26c{grid-template-columns:minmax(0,1fr)}.picks.is-m26c .pick{min-height:46px;font-size:16px}.paper>.mi.is-step26,.is-want>.mi.is-step26,.paper>.mi.is-layer26{max-width:230px}.is-want>.mi.is-flake26{max-width:104px}@media (max-width:599px){.is-m26 .pick{font-size:12.5px;padding:6px 1px}.is-m26 .pick .mi{max-width:50px}.picks.is-m26o .pick{font-size:14.5px;min-height:48px}.picks.is-m26c .pick{font-size:14.5px;min-height:42px;padding-block:6px}.is-place .pick .mi.is-peak26{max-width:50px}}@media (max-height:500px) and (min-width:600px){.is-m26 .pick{font-size:11.5px;min-height:0!important;padding-block:3px}.is-m26 .pick .mi{max-width:36px}.picks.is-m26o .pick,.picks.is-m26c .pick{font-size:12.5px;min-height:34px;padding-block:3px}.is-place .pick .mi.is-peak26{max-width:34px}.paper>.mi.is-step26,.is-want>.mi.is-step26,.paper>.mi.is-layer26{max-width:130px}.is-want>.mi.is-flake26{max-width:64px}}'; document.head.append(c); }

  /* ── 산 오르기: 다음 산장에 맞는 옷을 누르면 한 칸 올라간다 ── */
  function hikeLab(L, q, { head = "", hero = NONE }) {
    return new Promise((done) => {
      const g = L.grav, p = $("#panel"), here = view(), N = q.H.length - 1, A = q.answer.wear, all = q.lv === 0; let k = 0, busy = false; L.rig("hike"); g.hike({ T0: q.T0, H: q.H, at: 0, show: all ? 9 : 1, wear: P.wearOf(q.T[0]), mood: "happy" }); L.render();
      const G = () => gauge(P.km(q.H[Math.min(N, k + 1)]), "", k < N ? "다음 산장" : "꼭대기 도착");
      p.innerHTML = `${head}<div data-g>${G()}</div><div class="picks is-set is-m26">${P.KINDS.map((w) => `<button type="button" class="pick" data-w="${w}">${wearPic(w)}<span>${P.WEAR[w].name}<small>${P.WEAR[w].when}</small></span></button>`).join("")}</div>${note}`; const tell = tellOf(p); tell(all ? "다음 산장의 표지판을 보고 옷을 골라요." : "다음 산장의 기온을 먼저 셈해요.", false);
      const tap = async (w) => { if (busy || k >= N || here !== view()) return; const b = $(`[data-w="${w}"]`, p), i = k, t = q.T[i + 1]; if (w !== A[i]) { snd.no(); hero("oops", "shake"); b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); const cold = P.KINDS.indexOf(w) < P.KINDS.indexOf(A[i]), d = q.H[i + 1] - q.H[i]; tell(`${P.WEAR[w].name}로는 ${cold ? "추워요" : "더워요"}. ${all ? `표지판은 ${deg(t)}예요.` : `${d} km 올라가면 ${P.PER * d}도 낮아져요.`}`); g.hike({ mood: cold ? "cold" : "hot" }); L.render(); await later(700); if (here === view() && k === i) { g.hike({ mood: "happy" }); L.render(); } return; }
        busy = true; $$(".pick", p).forEach((x) => x.classList.remove("is-no", "is-now")); b.classList.add("is-now"); tell("", false); snd.tap(); g.hike({ wear: w, mood: "happy" }); await L.tween(0.8, (u) => g.hike({ at: i + Math.min(1, u) })); if (here !== view()) return; k++; g.hike({ at: k, show: all ? 9 : k + 1 }); L.render(); snd.drop(); $("[data-g]", p).innerHTML = G(); busy = false; if (k < N) { tell(`${P.km(q.H[k])}는 ${deg(t)}! 다음 산장은 몇 도일까요?`, false); return; }
        $$(".pick", p).forEach((x) => { x.disabled = true; }); snd.ok(); burst($(".gauge", p)); hero("happy", "jump"); tell(`꼭대기는 ${deg(t)}. 바닷가보다 ${q.T[0] - t}도나 낮아요!`, false); await later(1600); if (here === view()) done(); };
      $$("[data-w]", p).forEach((b) => { b.onclick = () => tap(b.dataset.w); }); if (isTest) window.__sci = { q, answer: q.answer, set: async (v) => { for (const w of v.wear) await tap(w); } };
    });
  }

  /* ── 눈 모자 씌우기 ── */
  const put = (q, o = {}) => ({ T0: q.T0, foot: !q.spot && !q.old, spot: q.spot || null, old: q.old || null, ...o });
  function lineLab(L, q, { head = "", hero = NONE }) {
    const g = L.grav, live = q.lv === 0, T = (s) => P.temp(q.T0, s.h); L.rig("snow"); g.snow(put(q, { h: 5, know: false, melt: 0 }));
    return dialLab(L, { q, head, hero, live, start: { h: q.answer.h > 3 ? 1 : 5.5 - (q.st === 1 ? 0.5 : 0) }, answer: q.answer, ctls: [{ k: "h", label: "눈 모자의 끝", min: q.st, max: 6 - q.st, step: q.st, ends: ["낮게", "높게"], show: (v) => `${v} km` }], gauge: (s) => (live ? [deg(T(s)), "", `${s.h} km 높이의 기온`] : [`${s.h} km`, "", "여기까지 눈이 남을까요?"]),
      apply: (s, on) => g.snow({ h: s.h, know: on, melt: on && T(s) > 0 ? 1 : 0 }), go: live ? "" : "눈 덮어 보기", run: async (s) => { snd.beam(); await L.tween(1, (k) => g.snow({ h: s.h, hat: 6 - (6 - s.h) * k })); g.snow({ h: s.h, know: true, melt: T(s) > 0 ? 1 : 0 }); await L.tween(0.8, () => {}); },
      miss: async () => { if (!live) await later(500); }, judge: (s) => { const t = T(s); return t === 0 ? { ok: true, text: `${s.h} km가 꼭 0도! 여기부터 위로 눈이 남아요` } : t > 0 ? { ok: false, text: `여기는 ${deg(t)}라서 눈이 녹아요. 더 높은 곳에서 끝나야 해요.` } : { ok: false, text: `여기는 ${deg(t)}예요. 더 낮은 곳까지 눈이 남을 수 있어요.` }; }, done: async () => { g.snow({ melt: 0 }); snd.gem(); } });
  }
  async function snowQ(L, q, d, hero, ok) {
    if (q.type === "line") { quest(q.old ? `지금은 <b>${q.old} km</b>부터 눈이 남아요. 산 아래가 <b>${q.up}도</b> 더 따뜻해지면, 몇 km부터 눈이 남을까요?` : q.spot ? `<b>${q.spot.h} km</b> 산장이 <b>${deg(q.spot.t)}</b>예요. 1 km마다 6도씩 낮아져요. <b>0도</b>인 높이에 눈 모자의 끝을 맞춰요.` : `산 아래가 <b>${q.T0}도</b>예요. ${q.lv ? "1 km마다 6도씩 낮아져요. " : ""}꼭 <b>0도</b>가 되는 높이에 눈 모자의 끝을 맞춰요.`); await lineLab(L, q, { head: d, hero }); return; }
    const g = L.grav, t = (i) => P.temp(q.T0, q.list[i]); L.rig("many"); g.many({ list: q.list, T0: q.T0, on: 0 }); L.render(); quest(`산 아래가 <b>${q.T0}도</b>예요. 꼭대기가 <b>0도보다 추운 산</b>을 <b>모두</b> 골라요.`);
    await chooseAll(d, q.list.map((h, i) => ({ id: String(i), text: `${P.NAMES[i]} ${h} km`, pic: peakPic(h) })), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${P.NAMES[bad[0]]}의 꼭대기는 ${q.T0}도에서 ${P.PER * q.list[bad[0]]}도 낮은 ${deg(t(bad[0]))}예요.` : "아직 남았어요. 높이에 6을 곱해서 빼 봐요.") }); if (!ok()) return; snd.gem(); await L.tween(1.1, (k) => g.many({ list: q.list, T0: q.T0, on: Math.max(0.01, k) })); quest("빨간 줄이 <b>0도</b>인 높이예요. 그 위에만 눈이 남아요."); await later(1500);
  }

  /* ── 무엇이 데울까 ── */
  const spotName = (x, lv) => (lv === 2 ? `아래 ${x.T0}도<br>${P.km(x.h)}` : P.km(x.h));
  /** 차례대로 누르기: list 단추 글, A 맞는 차례, on(i) 누른 뒤의 움직임, bad(i) 틀렸을 때 글 */
  function orderTap(L, { head, hero, list, A, on, bad, end, cls, q, ask }) {
    return new Promise((done) => { const p = $("#panel"), here = view(); let k = 0, busy = false; p.innerHTML = `${head}<div class="picks is-set ${cls}">${list.map((t, i) => `<button type="button" class="pick" data-i="${i}"><span>${t}</span></button>`).join("")}</div>${note}`; const tell = tellOf(p); tell(ask, false);
      const tap = async (i) => { const b = $(`[data-i="${i}"]`, p); if (busy || k >= A.length || b.disabled || here !== view()) return; if (i !== A[k]) { snd.no(); hero("oops", "shake"); b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); tell(bad(i, A[k])); return; } busy = true; b.disabled = true; $$(".pick", p).forEach((x) => x.classList.remove("is-no")); b.classList.add("is-ok"); snd.drop(); const s = $("span", b); s.innerHTML = `<b>${k + 1}.</b> ${on.text ? on.text(i) : s.innerHTML}`; tell("", false); await on(i, k); if (here !== view()) return; k++; busy = false; if (k < A.length) return; snd.ok(); burst(b); hero("happy", "jump"); tell(end, false); await later(1700); if (here === view()) done(); };
      $$("[data-i]", p).forEach((b) => { b.onclick = () => tap(Number(b.dataset.i)); }); if (isTest) window.__sci = { q, answer: { order: A }, set: async (v) => { for (const i of v.order) await tap(i); } }; });
  }
  async function orderQ(L, q, head, hero) {
    const g = L.grav, seen = []; L.rig("ground"); g.ground({ list: q.list, heat: 0.75, show: [], pads: null }); L.render(); const on = async (i) => { seen.push(i); g.ground({ show: [...seen] }); L.render(); await later(260); }; on.text = (i) => `${P.NAMES[i]} <b>${deg(q.t[i])}</b>`;
    await orderTap(L, { head, hero, q, A: q.answer.order, cls: "is-2 is-m26o", list: q.list.map((x, i) => `<b>${P.NAMES[i]}</b> ${spotName(x, q.lv)}`), on, ask: q.lv === 2 ? "산 아래 기온에서 높이만큼 빼요." : "땅에서 얼마나 떨어져 있는지 봐요.", bad: (i) => (q.lv === 2 ? `${P.NAMES[i]}는 ${q.list[i].T0}도에서 ${P.PER * q.list[i].h}도 낮아서 ${deg(q.t[i])}예요.` : `${P.NAMES[i]}는 ${P.km(q.list[i].h)}예요. 땅에 ${q.warm ? "더 가까운" : "더 먼"} 풍선이 있어요.`), end: q.lv === 2 ? "높이도, 산 아래 기온도 함께 봐야 해요" : "땅에서 가까울수록 따뜻하고, 멀수록 차가워요" });
  }
  async function chainQ(L, q, head, hero) {
    const g = L.grav, C = P.CHAINS[q.i]; L.rig("ground"); g.ground({ list: null, heat: q.i ? 0.45 : 0, pads: null }); L.render(); const heat = q.i ? [0.7, 0.8, 0.85, 0.75] : [0.1, 0.45, 0.75, 0.95];
    await orderTap(L, { head, hero, q, A: q.answer.order, cls: "is-m26c", list: q.show.map((k) => C.list[k]), on: async (i, k) => { const a = k ? heat[k - 1] : q.i ? 0.45 : 0; await L.tween(0.55, (u) => g.ground({ heat: a + (heat[k] - a) * u })); }, ask: "가장 먼저 일어나는 일은 무엇일까요?", bad: (i, a) => `그보다 먼저 일어나는 일이 있어요. ${["무엇이 먼저 땅에 닿을까요?", "햇빛이 닿으면 무엇이 달라질까요?", "그다음에 달라지는 것을 찾아요.", ""][C.list.indexOf(C.list[q.show[a]])] || ""}`, end: q.i ? "높이 올라간 공기는 퍼지면서 차가워져요" : "햇빛은 공기보다 땅을 먼저 데워요" });
  }
  const heatPads = async (L, list) => { snd.beam(); await L.tween(1.6, (k) => L.grav.ground({ pads: list, padK: k })); };
  async function groundQ(L, q, d, hero, ok) {
    if (q.type === "order") { quest(`온도계 풍선 네 개예요. <b>${q.warm ? "따뜻한" : "차가운"} 곳부터</b> 차례대로 눌러요.${q.lv === 2 ? " 산 아래 기온이 서로 달라요." : ""}`); return orderQ(L, q, d, hero); }
    if (q.type === "chain") { quest(P.CHAINS[q.i].ask); return chainQ(L, q, d, hero); }
    L.rig("ground"); if (q.type === "cover") { L.grav.ground({ pads: q.list, padK: 0, heat: 0.5 }); L.render(); quest(`햇볕이 똑같이 내리쬐어요. 바로 위의 공기가 <b>${q.warm ? "가장 따뜻한" : "가장 덜 데워지는"} 곳</b>은 어디일까요?`); await choose(d, q.list.map((k) => ({ id: k, text: P.FLOORS[k].name, pic: floorPic(k) })), q.a, { hero, cols: "is-3", hint: (k) => P.FLOORS[k].why }); if (!ok()) return; quest(P.FLOORS[q.a].why); await heatPads(L, q.list); await later(1300); return; }
    L.grav.ground({ list: null, heat: 0.6, pads: null }); L.render(); quest(`<b>${q.t}.</b> 맞는 말일까요?`); await choose(d, [{ id: "yes", text: "맞아요" }, { id: "no", text: "아니에요" }], q.a, { hero, cols: "is-2", hint: () => "공기를 데우는 것이 무엇인지 떠올려요." }); if (!ok()) return; quest(q.why); await L.tween(0.8, (k) => L.grav.ground({ heat: 0.6 + k * 0.35 })); await later(1700);
  }

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "hike") {
      L.rig("hike"); g.hike({ T0: 26, H: [0, 1, 2, 3, 4], at: 0, show: 1, wear: "tee" }); if (!(await step(ok, "26a1", "한 칸 올라가기", card(stepPic({ H: [0, 1, 2, 3, 4], T: [26, null, null, null, null], at: 0 }), "바닷가는 26도")))) return; if (!(await step(ok, "26a2", "옷 갈아입기", card(stepPic({ H: [0, 1, 2, 3, 4], T: [26, 20, null, null, null], at: 1 }), "1 km 올라가니 6도 낮은 20도"), async () => { snd.tap(); await L.tween(1, (k) => g.hike({ at: k })); g.hike({ at: 1, show: 2 }); }))) return; say("26a3"); quest("다음 산장에 맞는 옷을 누르며 <b>꼭대기</b>까지 올라가요."); await hikeLab(L, { lv: 0, T0: 26, H: [0, 1, 2, 3, 4], T: [26, 20, 14, 8, 2], answer: { wear: ["tee", "long", "jumper", "jumper"] } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("1 km마다 6도씩 낮아져요<br><small>실제로는 6.5도쯤이에요. 셈하기 쉽게 6도로 세요.</small>"));
    } else if (id === "snowline") {
      L.rig("snow"); g.snow({ T0: 18, h: 5, know: false, melt: 0 }); if (!(await step(ok, "26b1", "눈 덮어 보기", card(mountPic({ foot: 18 }), "산 아래는 18도")))) return; if (!(await step(ok, "26b2", "직접 맞춰 보기", card(mountPic({ foot: 18, line: 3 }), "3 km부터 위로는 0도 아래"), async () => { snd.beam(); await L.tween(1.3, (k) => g.snow({ h: 5 - 4.2 * k })); g.snow({ know: true, melt: 1 }); await later(500); await roll(L, 0.8, 3, 2, (v) => g.snow({ h: Math.round(v * 20) / 20 })); g.snow({ h: 3, melt: 0 }); }))) return; say("26b3"); quest("산 아래가 <b>12도</b>예요. 온도계가 <b>0도</b>가 되게 눈 모자의 끝을 움직여요."); await lineLab(L, { type: "line", lv: 0, st: 1, T0: 12, answer: { h: 2 } }, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("0도보다 추운 날이 아주 많은 높이부터<br>눈이 1년 내내 남아요<br><small>셈은 이해를 돕는 모형 값이에요</small>"));
    } else {
      L.rig("ground"); g.ground({ heat: 0 }); if (!(await step(ok, "26c1", "땅 데우기", card(layerPic({ hs: [], heat: false }), "햇빛은 공기를 그대로 지나가요")))) return; if (!(await step(ok, "26c2", "온도계 풍선 띄우기", card(layerPic({ T0: 28, hs: [0, 2, 4], T: [28, 16, 4] }), "땅에서 멀수록 차가워요"), async () => { snd.sizzle(); await L.tween(2.4, (k) => g.ground({ heat: k * 0.9 })); }))) return; say("26c3"); quest("<b>따뜻한 곳부터</b> 차례대로 눌러요."); const list = [2, 0, 4, 1].map((h) => ({ T0: 28, h })); await orderQ(L, { type: "order", lv: 0, warm: true, list, t: list.map((x) => P.temp(28, x.h)), answer: { order: [1, 3, 0, 2] } }, "", hero); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("햇빛 → 땅 → 땅 가까운 공기<br>이 차례로 따뜻해져요"));
    }
  }
  const list = (id, lv, n, r) => (id === "snowline" ? P.snowQuiz(lv, n, r) : id === "ground" ? P.groundQuiz(lv, n, r) : listOf(n, (i, last) => P.hikePuzzle(lv, r, last && last.answer.wear.join()), (q) => JSON.stringify([q.T0, q.H])));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n); if (id === "snowline") return snowQ(L, q, d, hero, ok); if (id === "ground") return groundQ(L, q, d, hero, ok);
    quest([`바닷가는 <b>${q.T0}도</b>예요. 표지판을 보고, 다음 산장에 맞는 <b>옷을 입으며</b> 올라가요.`, `바닷가는 <b>${q.T0}도</b>, 1 km마다 <b>6도</b>씩 낮아져요. 다음 산장에 맞는 옷을 <b>먼저 생각하고</b> 올라가요.`, `바닷가는 <b>${q.T0}도</b>예요. 산장의 높이가 <b>들쑥날쑥</b>해요. 0.5 km마다 <b>3도</b>씩 낮아져요.`][lv]); await hikeLab(L, q, { head: d, hero });
  }

  /* ── 눈송이 자물쇠 ── */
  const cold = (q, h) => P.temp(q.T0, h) < 0;
  function lockLab(L, q, { head = "", hero = NONE }) {
    const g = L.grav, live = q.lv === 0; return dialLab(L, { q, head, hero, live, start: { h: 0 }, answer: q.answer, ctls: [{ k: "h", label: "자물쇠의 높이", min: 0, max: 5, step: q.st, ends: ["땅", "높은 곳"], show: (v) => (v ? `${v} km` : "땅") }], gauge: (s) => (live ? [deg(P.temp(q.T0, s.h)), "", "자물쇠 둘레의 기온"] : [s.h ? `${s.h} km` : "땅", "", `땅은 ${q.T0}도`]),
      apply: (s, on) => g.lock({ h: on ? s.h : 0, know: true, melt: on && !cold(q, s.h) ? 1 : 0 }), go: live ? "" : "풍선 띄우기", run: async (s) => { snd.beam(); g.lock({ melt: 0 }); await L.tween(0.5 + s.h * 0.3, (k) => g.lock({ h: s.h * k })); g.lock({ h: s.h }); if (!cold(q, s.h)) await L.tween(0.9, (k) => g.lock({ melt: k })); },
      judge: (s) => { const t = P.temp(q.T0, s.h), a = q.answer.h; return t >= 0 ? { ok: false, text: `${deg(t)}라서 눈송이가 녹아요. 더 높이 올려요.` } : s.h > a ? { ok: false, near: true, text: `${deg(t)}라서 안 녹아요! 그런데 조금 더 낮아도 괜찮아요.` } : { ok: true, text: `${s.h} km는 ${deg(t)}, 눈송이가 그대로예요` }; }, miss: async (s, r) => { if (!r.near) await L.tween(0.6, (k) => g.nope(k)); if (!live) { await later(500); g.lock({ h: 0, melt: 0 }); } }, done: async () => { snd.bolt(); await L.tween(1.3, (k) => g.open(k)); } });
  }
  async function steps(lv, L, x) {
    const g = L.grav, q = P.LOCKQ[lv], fresh = (o = {}) => g.lock({ T0: q.T0, h: 0, melt: 0, know: true, bal: true, ...o }), nope = () => L.tween(0.8, (k) => g.nope(k)), melt = (sec = 1.5) => L.tween(sec, (k) => g.lock({ melt: k }));
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("lock"); fresh({ reset: true, bal: false }); }, quest2: "배 속의 <b>눈송이가 녹지 않아야</b> 자물쇠가 열려요.", want: card(flakePic(), "0도보다 추워야 안 녹아요"), first: "땅에 그냥 두기", fail: async () => { snd.sizzle(); await melt(1.9); await nope(); }, memo2: "녹았어요", after: card(flakePic(true, q.T0), "땅 가까운 공기는 따뜻해요"),
      picks: { sun: "햇볕이 잘 드는 땅에 두기", high: "풍선에 달아 높이 올리기", shake: "자물쇠를 빨리 흔들기" }, right: "high", hint: { sun: "햇볕을 받은 땅은 더 따뜻해서 금방 녹았어요.", shake: "흔들어도 둘레의 공기는 그대로 따뜻해요." }, memo3: "높이 올리기",
      tries: async (id) => { fresh({ bal: id === "high" }); if (id === "high") { snd.beam(); await roll(L, 0, 2, 1.6, (v) => g.lock({ h: v })); } else { snd.sizzle(); await melt(id === "sun" ? 0.8 : 1.3); await nope(); fresh({ bal: false }); } }, reset: async () => fresh(),
      quest4: ["땅은 <b>14도</b>예요. 눈송이가 녹지 않는 높이 가운데 <b>가장 낮은 곳</b>에 세워요.", "땅은 <b>20도</b>, 1 km마다 <b>6도</b>씩 낮아져요. <b>0도보다 추워지는 가장 낮은 높이</b>는 몇 km일까요?", "땅은 <b>25도</b>, 0.5 km마다 <b>3도</b>씩 낮아져요. <b>0도보다 추워지는 가장 낮은 높이</b>를 찾아요."], memo4: (s) => `${s.h} km`, run: (head) => { fresh(); return lockLab(L, q, { head, hero: x.hero }); }
    });
  }
  const why = () => `<div class="why-two"><figure>${whyPic(false)}<figcaption>땅 가까이, 공기가 따뜻해요</figcaption></figure><figure>${whyPic(true)}<figcaption>${caseNow().kind === "story" ? "높은 꼭대기, 눈이 남아요" : "높은 꼭대기, 공기가 차가워요"}</figcaption></figure></div>`;
  return { teach, list, one, steps, why, lock: null };
}
