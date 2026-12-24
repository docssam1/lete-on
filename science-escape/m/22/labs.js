// 지구와 생명 방 2번(일식과 월식)의 실험 셋과 등불 자물쇠. 화면 틀은 labkit.js.
import * as P from "./calc.js?v=12";
import { orbitPic, sidePic, skyPic, lampPic } from "./draw.js?v=12";
const still = () => globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
export function labs(K) {
  const { $, say, quest, next, paper, choose, later, snd, dots, dialLab, chooseAll, stopLab, step, missionSteps, listOf, gauge, roll, shuffle } = K, W = P.WANT, card = (pic, cap) => `<div class="paper is-want">${pic}<p class="cap2">${cap}</p></div>`;
  const DO = { solar: "일식이 일어나요", lunar: "월식이 일어나요", "": "" }, whyNot = (q, p) => { const e = P.step(q.s, p), side = P.phase(q.s, p); if (P.event(q.s, p)) return q.want === "solar" ? "이건 월식 자리예요. 일식은 달이 해 쪽에 있어야 해요." : "이건 일식 자리예요. 월식은 달이 해의 반대쪽에 있어야 해요."; return `여기서는 ${side}이 보여요. ${q.want === "solar" ? "해와 지구 사이로" : "해의 반대쪽으로"} ${Math.abs(e - (q.want === "solar" ? (e > 6 ? 12 : 0) : 6))}칸 더 가요.`; };
  /* 한 줄로 세우기: 0 달을 옮기기 · 1 도는 달을 때맞춰 멈추기 · 2 달의 자리와 길의 방향 */
  function lineLab(L, q, { head = "", hero }) {
    const g = L.grav, tilt = q.lv === 2; L.rig("line"); g.line({ s: q.s, p: 1, n: null, shade: false, sky: "ask" });
    const good = async () => { g.line({ shade: true, sky: "on" }); snd.gem(); L.render(); await later(900); };
    if (q.lv === 1 && !still()) return stopLab(L, { q, head, hero, sec: P.LAP, at: q.answer.at, go: "달 돌리기", stop: "지금 멈추기", gauge: () => [W[q.want], "", "자리에서 멈춰요"], apply: (k) => g.line({ p: q.from - 12 * k, shade: false, sky: "ask" }), done: good,
      judge: (k) => { const d = P.late(q, k); if (Math.abs(d) <= P.GAP) { g.line({ p: P.spotOf(q.s, q.want) }); return { ok: true, text: `딱 한 줄! ${DO[q.want]}` }; } return { ok: false, text: Math.abs(Math.abs(d) - 6) < 1 ? `그쪽은 ${W[q.want === "solar" ? "lunar" : "solar"]} 자리예요. 반대쪽에서 멈춰요.` : d < 0 ? `${Math.max(1, Math.round(-d))}칸 일찍 멈췄어요. 조금 더 기다려요.` : `${Math.max(1, Math.round(d))}칸 지나쳤어요. 조금 더 일찍 눌러요.` }; } });
    const ctl = { k: "p", label: "달의 자리", min: 1, max: 12, step: 1, ends: ["1번", "12번"], show: (v) => `${v}번` }, start = { p: [4, 5, 2, 1].map((d) => P.wrap(q.answer.p + d)).find((v) => v !== q.answer.p), ...(tilt ? { n: q.answer.n % 6 + 1 } : {}) };
    return dialLab(L, { q, head, hero, start, answer: tilt ? q.answer : { p: q.answer.p }, live: q.lv === 0, go: q.lv === 0 ? "" : "그림자 켜기", ctls: tilt ? [ctl, { k: "n", label: "길 돌리기", min: 1, max: 6, step: 1, ends: ["왼쪽", "오른쪽"], show: (v) => `노란 고리 ${v}번, ${v + 6}번` }] : [ctl],
      gauge: tilt ? null : (s) => (q.lv === 0 ? [P.phase(q.s, s.p), "", `${s.p}번 자리의 달`] : [W[q.want], "", "자리를 찾아요"]), apply: (s, on) => g.line({ p: s.p, ...(tilt ? { n: s.n } : {}), shade: on, sky: on ? "on" : "ask" }), run: async (s) => { snd.beam(); g.line({ p: s.p, shade: true, sky: "on" }); L.render(); await later(1100); },
      judge: (s) => { const ev = P.event(q.s, s.p, tilt ? s.n : null); if (ev === q.want) return { ok: true, text: `한 줄로 섰어요. ${DO[q.want]}` }; if (s.p !== q.answer.p) return { ok: false, text: whyNot(q, s.p) }; return { ok: false, near: true, text: `달이 ${q.want === "solar" ? "해" : "그림자"}의 ${P.height(s.p, s.n) > 0 ? "위" : "아래"}로 비켜 갔어요. 노란 고리를 달 자리로 돌려요.` }; }, done: good });
  }
  /* 해 가리기: 0 보면서 사람 옮기기 · 1 먼저 생각하고 해 켜기 · 2 달의 높이와 거리 고르기 */
  const V = { k: "v", label: "사람이 선 마을", min: 1, max: 9, step: 1, ends: ["맨 위", "맨 아래"], show: (v) => `${v}번` }, up = (k) => (k ? `${k > 0 ? "위" : "아래"}로 ${Math.abs(k)}칸` : "가운데"), H = { k: "k", label: "달의 높이", min: -6, max: 6, step: 1, ends: ["아래", "위"], show: up }, D = (r) => ({ k: "d", cols: "is-2", list: [{ v: "far", text: r ? "등불 가까이" : "해 가까이" }, { v: "near", text: r ? "자물쇠 가까이" : "땅 가까이" }] });
  const AIM = { total: { rm: 1.06, off: 0, kind: "total" }, ring: { rm: 0.82, off: 0, kind: "ring" } };
  function biteLab(L, q, { head = "", hero }) {
    const g = L.grav, aim = q.lv === 2, live = q.lv === 0; L.rig("bite"); g.bite({ two: aim, rays: live, open: live, tint: false, goal: aim ? AIM[q.want] : q.goal === false ? null : q.see });
    const want = aim ? { kind: q.want } : q.see, S = (s) => (aim ? { k: s.k, d: s.d, v: q.v } : { k: q.k, d: q.d, v: s.v }), at = (s) => { const o = S(s); return P.look(P.moonAt(o.k, o.d), P.town(o.v)); };
    return dialLab(L, { q, head, hero, live, start: aim ? { k: q.k > 0 ? -5 : 5, d: q.d === "near" ? "far" : "near" } : { v: q.v > 4 ? q.v - 4 : q.v + 4 }, answer: q.answer, ctls: aim ? [H] : [V], sets: aim ? [D()] : [], go: live ? "" : "해 켜기", gauge: live ? (s) => [`${s.v}번`, " 마을", P.SEE[at(s).kind]] : null,
      apply: (s, on) => g.bite({ ...S(s), rays: on, open: on, hi: S(s).v }), run: async (s) => { snd.beam(); g.bite({ ...S(s), rays: true, open: true }); L.render(); await later(1200); },
      judge: (s) => { const a = at(s); if (aim ? a.kind === q.want : P.same(a, want)) return { ok: true, text: aim ? `${q.v}번 마을에서 ${P.SEE[q.want]}가 보여요` : `${s.v}번 마을에서 본 모습과 똑같아요` };
        if (aim) { if (a.kind === (q.want === "total" ? "ring" : "total") || s.d !== q.d) return { ok: false, near: Math.abs(a.off) < 0.3, text: q.want === "total" ? "달이 해보다 작게 보여서 테두리가 남아요. 달을 땅 가까이 옮겨요." : "달이 해보다 크게 보여서 고리가 안 남아요. 달을 해 가까이 옮겨요." }; return { ok: false, text: `달이 해보다 ${a.off > 0 ? "위에 보여요. 달을 내려요." : "아래에 보여요. 달을 올려요."}` }; }
        return { ok: false, text: want.off - a.off > 0 ? "달이 더 위에 보여야 해요. 더 아래 마을로 가 봐요." : "달이 더 아래에 보여야 해요. 더 위 마을로 가 봐요." }; }, done: async () => { g.bite({ tint: true }); L.render(); } });
  }
  /* 자물쇠 재우기: 달 구슬로 등불을 가린다 */
  function lockLab(L, q, { head = "", hero }) {
    const g = L.grav, live = q.lv === 0, R = (s) => ({ lock: true, y: q.y, moon: true, k: s.k, d: s.d || "near", two: q.two }), at = (s) => P.lockSee(s.k, q.y, s.d || "near"); g.bite({ lock: true, y: q.y, moon: true, veil: false, far: 0 });
    return dialLab(L, { q, head, hero, live, start: { k: q.lv === 1 ? 4 : -4, ...(q.two ? { d: "far" } : {}) }, answer: q.answer, ctls: [H], sets: q.two ? [D(true)] : [], go: live ? "" : "등불 비추기", gauge: live ? (s) => [Math.round(P.covered(at(s)) * 100), "%", "가려진 등불"] : null, apply: (s, on) => g.bite({ ...R(s), rays: on, open: on }), run: async (s) => { snd.beam(); g.bite({ ...R(s), rays: true, open: true }); L.render(); await later(1200); },
      judge: (s) => { const a = at(s); if (a.kind === "total") return { ok: true, text: "깜깜해졌어요. 자물쇠가 잠들어요" }; if (a.kind === "ring") return { ok: false, near: true, text: "등불 테두리가 고리처럼 남았어요. 달을 자물쇠 가까이 옮겨요." }; return { ok: false, near: Math.abs(a.off) < 0.7, text: `달이 등불보다 ${a.off > 0 ? "위에 보여요. 달을 내려요." : "아래에 보여요. 달을 올려요."}` }; },
      miss: async (s, r) => { if (!r.near) await L.tween(0.6, (k) => g.nope(k)); }, done: async () => { snd.bolt(); await L.tween(1.5, (k) => g.doze(k)); } });
  }
  const KIND = [{ id: "solar", text: "일식" }, { id: "lunar", text: "월식" }, { id: "shape", text: "그냥 달" }], SK = P.SKIES, pics = (a) => a.map((k) => ({ id: k, text: SK[k].look, pic: skyPic(k) }));
  const show = async (L, k) => { const g = L.grav; g.sky({ sky: k, name: SK[k].name }); snd.gem(); await L.tween(1.4, (t) => g.reveal(k, t)); };

  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "lineup") {
      L.rig("line"); g.line({ s: 9, p: 5, shade: true, sky: "on" }); if (!(await step(ok, "22a1", "해 쪽으로 옮기기", card(orbitPic({ p: 5 }), "모형이라 크기와 거리는 진짜와 달라요")))) return; if (!(await step(ok, "22a2", "반대쪽으로 옮기기", card(orbitPic({ p: 9, shade: true }), "해, 달, 지구 차례면 일식"), async () => { await roll(L, 5, -3, 2.4, (v) => g.line({ p: v })); g.line({ p: 9 }); snd.gem(); }))) return; if (!(await step(ok, "22a3", "직접 옮겨 보기", card(orbitPic({ p: 3, shade: true }), "해, 지구, 달 차례면 월식"), async () => { await roll(L, 9, 3, 2.2, (v) => g.line({ p: v })); snd.gem(); }))) return; say("22a4"); quest("해가 <b>12번</b> 쪽에 있어요. 달을 어디에 놓으면 월식일까요?"); await lineLab(L, { lv: 0, s: 12, want: "lunar", answer: { p: 6 } }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("해 쪽이면 일식<br>해의 반대쪽이면 월식"));
    } else if (id === "bite") {
      L.rig("bite"); g.bite({ k: -3, v: 2, hi: 2 }); if (!(await step(ok, "22b1", "빛의 길 보기", paper("모형이라 크기와 거리는 진짜와 달라요")))) return; g.bite({ rays: true, tint: true }); snd.beam(); L.render(); if (!(await step(ok, "22b2", "사람 옮겨 보기", card(sidePic({ moon: P.moonAt(-3), v: 2, rays: true }), "진한 그림자는 아주 좁아요")))) return; say("22b3"); quest("해가 <b>완전히</b> 가려지는 마을을 찾아요."); await biteLab(L, { lv: 0, k: -3, d: "near", see: P.look(P.moonAt(-3), P.town(6)), v: 6, answer: { v: 6 } }, { hero }); if (!ok()) return; await next("스스로 해 보기", paper("해와 달과 내가 한 줄이면<br>해가 완전히 가려져요"));
    } else {
      L.rig("sky"); g.sky({ sky: "suntotal", name: "" }); say("22c1"); $("#panel").innerHTML = ""; await L.tween(1.2, () => {}); await show(L, "suntotal"); if (!ok()) return; await next("다른 하늘 보기", card(skyPic("suntotal"), "해가 가려지면 일식")); if (!ok()) return; say("22c2"); $("#panel").innerHTML = ""; g.sky({ sky: "moonred", name: "", map: false }); await L.tween(1.2, () => {}); await show(L, "moonred"); if (!ok()) return; await next("스스로 맞혀 보기", card(skyPic("moonred"), "달이 그림자에 들어가면 월식"));
    }
  }
  const list = (id, lv, n, r) => (id === "skyguess" ? P.skyQuiz(lv, n, r) : listOf(n, (i, last) => (id === "lineup" ? P.lineupPuzzle(lv, r, last && `${last.s}${last.want}`) : P.bitePuzzle(lv, r, last && JSON.stringify(last.answer))), (q) => (id === "lineup" ? `${q.s}${q.want}` : JSON.stringify(q.answer))));
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "lineup") { quest([`해가 <b>${q.s}번</b> 쪽에 있어요. <b>${W[q.want]}</b>이 일어나는 자리에 달을 놓아요.`, `해가 <b>${q.s}번</b> 쪽에 있어요. 도는 달이 <b>${W[q.want]}</b> 자리에 오면 멈춰요.`, `기운 길이에요. <b>노란 고리</b>에서 <b>${W[q.want]}</b>을 일으켜요.`][lv]); await lineLab(L, q, { head: d, hero }); return; }
    if (id === "bite") { quest([`해가 <b>목표 그림</b>처럼 보이는 마을로 사람을 옮겨요.`, `<b>목표 그림</b>처럼 보이는 마을은 몇 번일까요? <b>먼저 생각하고</b> 해를 켜요.`, `<b>${q.v}번 마을</b>에서 <b>목표 그림</b>이 보이게 해요.`][lv]); await biteLab(L, q, { head: d, hero }); return; }
    L.rig("sky");
    if (q.type === "one") { g.sky({ sky: q.sky, name: "", map: false }); quest("둥근 천문관에 보이는 하늘이에요. <b>무엇</b>일까요?"); await choose(d, KIND, q.a, { hero, cols: "is-3", hint: (x) => (SK[q.sky].kind === "solar" ? "가려진 것이 해인지 달인지 다시 봐요." : x === "solar" ? "밤하늘에 뜬 달이에요. 해가 아니에요." : q.a === "shape" ? "어두운 쪽의 테두리를 봐요. 둥근 그림자에 덮인 모습이 아니에요." : "달을 덮은 것은 커다랗고 둥근 그림자예요.") }); if (!ok()) return; quest(SK[q.sky].why); await show(L, q.sky); await later(900); return; }
    if (q.type === "all") { g.sky({ sky: null, name: "", map: false }); quest({ solar: "<b>일식</b>이 일어난 하늘을 <b>모두</b> 골라요.", lunar: "<b>월식</b>이 일어난 하늘을 <b>모두</b> 골라요.", shape: "그림자에 가려지지 않은 <b>그냥 달</b>을 <b>모두</b> 골라요." }[q.want]); await chooseAll(d, pics(q.list), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${SK[bad[0]].look}: ${SK[bad[0]].why}` : { solar: "아직 남았어요. 해가 가려진 하늘을 더 찾아요.", lunar: "아직 남았어요. 지구 그림자에 덮인 달을 더 찾아요.", shape: "아직 남았어요. 햇빛 받은 쪽만 달라 보이는 달을 더 찾아요." }[q.want]) }); if (!ok()) return; await show(L, q.a[0]); await later(500); return; }
    if (q.type === "next") { g.sky({ sky: q.from, name: "지금", map: false }); quest(q.t.replace("바로 다음", "<b>바로 다음</b>")); await choose(d, q.opts.map((k, j) => ({ id: k, text: ["가", "나", "다"][j], pic: skyPic(k) })), q.a, { hero, cols: "is-3", hint: () => q.hint }); if (!ok()) return; g.sky({ sky: q.a, name: "다음 모습" }); L.render(); await later(1000); return; }
    g.sky({ sky: null, name: "", map: false }); if (q.type === "ask") { quest(`<b>${q.q}</b>`); await choose(d, shuffle(Math.random, [q.a, ...q.no]).map((t) => ({ id: t, text: t })), q.a, { hero, cols: "is-1", hint: () => q.hint }); if (!ok()) return; quest(q.why); const k = /붉게/.test(q.q) ? "moonred" : "suntotal"; await show(L, k); await later(1200); return; }
    quest(`<b>${q.t}.</b> 일식일까요, 월식일까요?`); await choose(d, KIND.slice(0, 2), q.a, { hero, cols: "is-2", hint: () => (q.a === "solar" ? "해가 가려지는 때를 떠올려요." : "달이 지구 그림자에 들어가는 때를 떠올려요.") }); if (!ok()) return; quest(q.why); await show(L, q.a === "solar" ? "suntotal" : "moonred"); await later(1200);
  }
  async function steps(lv, L, x) {
    const g = L.grav, q = P.LOCKQ[lv], base = (o = {}) => g.bite({ lock: true, y: q.y, moon: false, k: -6, d: "near", rays: false, open: true, veil: false, far: 0, two: false, ...o }), awake = async () => { await L.tween(1, () => {}); await L.tween(0.9, (k) => g.nope(k)); };
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("bite"); base(); }, quest2: "등불이 자물쇠 눈에 <b>하나도 안 보여야</b> 잠들면서 열려요.", want: card(lampPic({}), "눈부셔서 못 자요"), first: "자장가 불러 주기", fail: awake, memo2: "눈부셔", after: card(lampPic({}), "노래만으로는 못 자요"),
      picks: { cotton: "솜구름으로 가리기", back: "등불을 뒤로 밀기", moon: "달 구슬로 가리기" }, right: "moon", hint: { cotton: "솜구름은 빛이 새어 나와서 아직 환해요.", back: "조금 작아 보일 뿐, 아직 눈부셔요." }, memo3: "달 구슬",
      tries: async (id) => { base(); if (id === "cotton") { base({ veil: true }); await awake(); } else if (id === "back") { await L.tween(0.9, (k) => base({ far: k })); await awake(); } else { base({ moon: true, k: -6 }); L.render(); await later(700); } base({ moon: id === "moon" }); }, reset: async () => base({ moon: true }),
      quest4: ["달 구슬을 위아래로 움직여, 등불을 <b>완전히</b> 가려요.", "자물쇠와 등불과 달이 한 줄이 되게 <b>먼저 생각하고</b> 비춰요.", "등불 테두리도 안 보이게 <b>완전히</b> 가려요."], memo4: () => "깜깜", run: (head) => lockLab(L, q, { head, hero: x.hero })
    });
  }
  const why = (kind) => { void kind; return `<div class="why-two"><figure>${orbitPic({ p: 9, shade: true, nums: false })}<figcaption>일식, 달이 가운데</figcaption></figure><figure>${orbitPic({ p: 3, shade: true, nums: false })}<figcaption>월식, 지구가 가운데</figcaption></figure></div>`; };
  return { teach, list, one, steps, why, lock: null };
}
