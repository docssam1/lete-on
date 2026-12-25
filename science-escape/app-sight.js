// 지구와 생명 방 1번 미션의 실험(딱 가리기 · 달 사진 찍기 · 멀리 가까이)과 둥근 창 자물쇠. 화면 틀과 도구는 app.js가 넘겨준다(h). app-heat.js와 같은 짜임.
import * as S from "./sight.js?v=31";
import { caseNow } from "./cases.js?v=31";
import { seenPic, railPic, photoPic, pathPic } from "./draw-sight.js?v=31";
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export function sightLabs(h) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, dots, view } = h;
  const gauge = (n, unit, text) => `<div class="gauge"><output class="num">${n}${unit}</output><span>${text}</span></div>`, tellOf = (p) => (t, bad = true) => { const n = $(".note", p); n.className = bad ? "note is-no" : "note"; n.textContent = t; }, note = '<p class="note" role="status"></p>';
  const slide = (label, val, min, max, step, v, [l, r]) => `<label class="dial"><span>${label} <output class="num" data-v>${val}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}"><small><em>${l}</em><em>${r}</em></small></label>`;
  const roll = (L, from, to, sec, fn) => L.tween(sec, (k) => fn(from + (to - from) * ease(k)));

  /** 딱 가리기 한 판. live면 움직일 때마다 화면이 바뀌고, 아니면 정한 뒤 눈으로 본다. need = 눈에서 가장 먼 자리 */
  function blockLab(L, q, { head = "", live = false, hero, lock = false }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), g = L.grav, it = lock ? "달" : "공", hole = lock ? "둥근 창" : "보라 공"; let a = q.a, x = q.start, busy = false, done = false; L.rig("rail"); g.set({ a, x, B: q.B, Y: q.Y, lock }); if (!live) g.set({ a, x });
      p.innerHTML = `${head}${gauge(x, " cm", `<b>${hole}</b>을 딱 ${lock ? "채워요" : "가려요"}`)}${q.list ? `<div class="picks is-3 is-water">${q.list.map((v) => `<button type="button" class="pick ${v === a ? "is-now" : ""}" data-a="${v}"><span>${v} cm ${it}</span></button>`).join("")}</div>` : ""}${slide(`눈에서 ${it}까지`, `${x} cm`, S.X0, Math.min(S.X1, q.Y - 10), S.STEP, x, ["가까이", "멀리"])}${live ? "" : `<button type="button" class="btn is-main" data-go>한쪽 눈으로 보기</button>`}${note}`;
      const bar = $("input", p), tell = tellOf(p), words = () => { $("[data-v]", p).textContent = `${x} cm`; $(".gauge output", p).textContent = `${x} cm`; }; g.veil(!live);
      async function judge() {
        const k = S.seen(a, x) / S.seen(q.B, q.Y), hit = Math.abs(k - 1) < 1e-9; if (!hit) { snd.no(); hero("oops", "shake"); if (lock) L.tween(0.7, (t) => g.nope(t)); tell(k > 1 ? `${it}이 너무 크게 보여요. 눈에서 더 멀리 두어요.` : `${it}이 작게 보여서 ${hole}이 남아요. 눈에 더 가까이 두어요.`); return false; }
        if (q.need !== undefined && x < q.need) { snd.no(); tell(`딱 맞아요! 그런데 더 큰 ${it}으로 바꾸면 더 멀리 두고도 할 수 있어요.`); return false; }
        done = true; $$("input, button", p).forEach((b) => { b.disabled = true; }); $(".gauge", p).classList.add("is-hot"); if (lock) { await L.tween(1.5, (t) => g.open(t)); if (here !== view()) return true; snd.bolt(); } snd.ok(); burst($(".gauge", p)); hero("happy", "jump"); tell(`${x} cm에서 딱 맞았어요`, false); await later(1300); if (here === view()) ok([a, x]); return true;
      }
      async function go() { if (busy || done) return; busy = true; tell("", false); g.veil(false); snd.tap(); await L.tween(0.5, () => {}); if (here !== view()) return; busy = false; await judge(); }
      bar.oninput = () => { if (done || busy) return; x = Number(bar.value); g.set({ x }); words(); tell("", false); g.veil(!live); L.render(); }; if (live) bar.onchange = () => { if (!done && !busy) judge(); };
      $$("[data-a]", p).forEach((b) => { b.onclick = () => { if (done || busy) return; a = Number(b.dataset.a); $$("[data-a]", p).forEach((y) => y.classList.toggle("is-now", y === b)); snd.tap(); g.set({ a }); g.veil(!live); tell("", false); L.render(); }; }); const b = $("[data-go]", p); if (b) { b.onclick = go; h.key(() => b.click()); }
      if (isTest) window.__sci = { q, set: async (v) => { if (typeof v === "number") x = v; else { x = v.x; a = v.a ?? a; } g.set({ a, x }); words(); if (live) await judge(); else await go(); } };
    });
  }

  /** 달 사진 한 판. ctl: moon(달의 자리) · sun(해의 자리 — 달은 늘 보름달 자리에 있다) */
  function snapLab(L, q, { head = "", live = false, hero }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), g = L.grav, isSun = q.ctl === "sun"; let j = q.start, busy = false, done = false; const moon = () => (isSun ? S.opposite(j) : j), put = (on) => { g.path(q.turn, moon(), isSun ? j : null); g.snap(on); }; L.rig("orbit"); put(live);
      p.innerHTML = `${head}${live ? gauge(S.km(moon(), q.turn), "만 km", "지구에서 달까지") : `<div class="gauge"><output class="num">${S.GOALS[q.goal]}</output><span>${isSun ? "보름달 찍기" : "달 찍기"}</span></div>`}${slide(isSun ? "해의 자리" : "달의 자리", `${j + 1}번`, 0, 11, 1, j, ["1번", "12번"])}${live ? "" : '<button type="button" class="btn is-main" data-go>사진 찍기</button>'}${note}`; const bar = $("input", p), tell = tellOf(p), words = () => { $("[data-v]", p).textContent = `${j + 1}번`; if (live) $(".gauge output", p).textContent = `${S.km(moon(), q.turn)}만 km`; };
      async function judge() {
        const hit = j === q.answer; if (!hit) { snd.no(); hero("oops", "shake"); const d = S.moonAt(moon(), q.turn); tell(q.goal === "same" ? (j === q.from ? "처음 자리예요. 다른 자리를 찾아요." : `지구에서 ${S.km(q.from, q.turn)}만 km인 다른 자리를 찾아요. 여기는 ${Math.round(d)}만 km예요.`) : `${isSun ? "보름달은 해의 반대쪽이에요. " : ""}지구에 더 ${q.goal === "near" ? "가까운" : "먼"} 자리가 있어요.`); return false; }
        done = true; $$("input, button", p).forEach((b) => { b.disabled = true; }); $(".gauge", p).classList.add("is-hot"); snd.ok(); burst($(".gauge", p)); hero("happy", "jump"); tell(`지구에서 ${S.km(moon(), q.turn)}만 km인 자리예요`, false); await later(1500); if (here === view()) ok(j); return true;
      }
      async function go() { if (busy || done) return; busy = true; tell("", false); put(true); snd.gem(); await L.tween(0.45, () => {}); if (here !== view()) return; busy = false; await judge(); }
      bar.oninput = () => { if (done || busy) return; j = Number(bar.value); put(live); words(); tell("", false); L.render(); }; if (live) bar.onchange = () => { if (!done && !busy) judge(); }; const b = $("[data-go]", p); if (b) { b.onclick = go; h.key(() => b.click()); }
      if (isTest) window.__sci = { q, set: async (v) => { j = v; put(live); words(); if (live) await judge(); else await go(); } };
    });
  }

  /* 튜토리얼 */
  async function teach(id, L, ok, hero) {
    const g = L.grav;
    if (id === "block") {
      L.rig("rail"); g.set({ a: 5, x: 90, B: 10, Y: 100, lock: false }); say("ea1"); await next("가까이 가져오기", gauge(90, " cm", "눈에서 작은 공까지")); if (!ok()) return; let cur = 90; const move = async (to, sec) => { $("#panel").innerHTML = gauge(90, " cm", "눈에서 작은 공까지"); await roll(L, cur, to, sec, (v) => { g.set({ x: v }); const o = $(".gauge output"); if (o) o.textContent = `${Math.round(v)} cm`; }); cur = to; }; await move(70, 1.3); if (!ok()) return; say("ea2"); await next("더 가까이", `${gauge(70, " cm", "눈에서 작은 공까지")}${paper("진짜 크기는 5 cm 그대로예요")}`); if (!ok()) return; await move(50, 1.3); if (!ok()) return; snd.gem(); say("ea3"); await next("직접 맞춰 보기", `${gauge(50, " cm", "딱 가려요")}${paper("5 cm 공이 절반 거리에 있으면<br>10 cm 공을 가려요")}`); if (!ok()) return; say("ea4"); await blockLab(L, { a: 4, B: 10, Y: 100, start: 75, answer: 40 }, { live: true, hero }); if (!ok()) return; await next("스스로 해 보기", paper("가까우면 크게, 멀면 작게 보여요"));
    } else if (id === "snap") {
      L.rig("orbit"); g.path(2, 5); g.snap(true); say("eo1"); await next("가장 가까운 자리로", gauge(S.km(5, 2), "만 km", "지구에서 달까지")); if (!ok()) return; const move = async (a, b, sec) => { $("#panel").innerHTML = gauge(S.km(a, 2), "만 km", "지구에서 달까지"); await roll(L, a, b, sec, (v) => { g.path(2, v); g.snap(true); const o = $(".gauge output"); if (o) o.textContent = `${S.km(v, 2)}만 km`; }); }; await move(5, 2, 1.4); if (!ok()) return; snd.gem(); say("eo2"); await next("가장 먼 자리로", `${gauge(S.km(2, 2), "만 km", "가장 가까운 자리")}${paper("점선은 보통 때의 크기예요")}`); if (!ok()) return; await move(2, 8, 2.2); if (!ok()) return; say("eo3"); await next("직접 찾아보기", gauge(S.km(8, 2), "만 km", "가장 먼 자리")); if (!ok()) return; say("eo4"); await snapLab(L, { ctl: "moon", turn: 7, goal: "near", start: 2, answer: 7 }, { live: true, hero }); if (!ok()) return; await next("스스로 해 보기", paper("가까운 자리에서 크게<br>먼 자리에서 작게 찍혀요"));
    } else {
      L.rig("rail"); g.pair({ D: 10, d: 30 }, { D: 10, d: 80 }, false); say("ef1"); await next("한쪽 눈으로 보기", paper("두 공 모두 10 cm예요")); if (!ok()) return; g.pair({ D: 10, d: 30 }, { D: 10, d: 80 }, true); snd.gem(); say("ef2"); await next("큰 공으로 바꾸기", `<div class="paper">${railPic([{ D: 10, d: 30, cls: "red" }, { D: 10, d: 80, cls: "blue" }], { h: 84 })}</div>`); if (!ok()) return; g.pair({ D: 6, d: 30 }, { D: 18, d: 90 }, true); snd.gem(); say("ef3"); await next("스스로 맞혀 보기", `<div class="paper">${railPic([{ D: 6, d: 30, cls: "red" }, { D: 18, d: 90, cls: "blue" }], { h: 84 })}<p class="cap2">3배 큰 공을 3배 멀리</p></div>`);
    }
  }

  /* 연습 */
  const list = (id, lv, n, r) => { if (id === "far") return S.farQuiz(lv, n, r); const out = []; for (let i = 0; i < n; i++) out.push(id === "block" ? S.blockPuzzle(lv, r, i ? out[i - 1].need ?? out[i - 1].answer : 0) : S.snapPuzzle(lv, r, i ? out[i - 1].goal : "")); return out; };
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "block") { quest([`<b>${q.a} cm 공</b>을 움직여서 ${q.Y} cm 뒤에 있는 <b>${q.B} cm 공</b>을 딱 가려요.`, `${q.a} cm 공으로 ${q.Y} cm 뒤의 ${q.B} cm 공을 가려요. 어디에 둘지 <b>먼저 생각해요.</b>`, `공도 고르고 자리도 맞춰요. 눈에서 <b>가장 멀리</b> 두고 ${q.Y} cm 뒤의 ${q.B} cm 공을 딱 가려요.`][lv]); await blockLab(L, q, { head: d, live: lv === 0, hero }); return; }
    if (id === "snap") { quest(lv === 2 ? `보름달은 <b>해의 반대쪽</b>에서 떠요. 해가 몇 번 자리에 있을 때 보름달이 <b>${S.GOALS[q.goal]}</b> 찍힐까요?` : q.goal === "same" ? `지금 <b>${q.from + 1}번 자리</b>예요. 달이 <b>똑같은 크기로</b> 찍히는 다른 자리를 찾아요.` : `달이 <b>${S.GOALS[q.goal]}</b> 찍히는 자리를 ${lv ? "먼저 생각하고 골라요." : "찾아요."}`); await snapLab(L, q, { head: d, live: lv === 0, hero }); return; }
    if (q.type === "story") { L.rig("rail"); g.pair({ D: 10, d: 30 }, { D: 10, d: 70 }, false); quest(`<b>${q.t}</b>. 어떻게 보일까요?`); await choose(d, Object.entries(S.FEEL).map(([k, t]) => ({ id: k, text: t })), q.a, { hero, cols: "is-3", hint: () => (q.a === "same" ? "나와의 거리가 달라졌나요?" : "나와 가까워졌는지, 멀어졌는지 떠올려요.") }); if (!ok()) return; say(q.why); await later(1500); return; }
    const pic = `<div class="paper">${railPic([{ ...q.red, cls: "red" }, { ...q.blue, cls: "blue" }], { h: 92 })}</div>`, size = `빨간 공 ${q.red.D} cm, 파란 공 ${q.blue.D} cm`;
    if (q.type === "see") { L.rig("rail"); g.pair(q.red, q.blue, false); quest(`한쪽 눈으로 보면 <b>어느 공이 더 크게</b> 보일까요? (${size})`); await choose(`${d}${pic}`, Object.entries(S.BALLS).map(([k, t]) => ({ id: k, text: t })), q.a, { hero, cols: "is-3", hint: () => "공의 크기를 눈까지의 거리로 나누어 견주어 봐요." }); if (!ok()) return; g.pair(q.red, q.blue, true); snd.gem(); await later(900); return; }
    L.rig("rail"); g.seenOnly(q.red, q.blue); quest(q.type === "where" ? "크기가 <b>똑같은</b> 두 공이에요. 눈에 이렇게 보이면 <b>어느 공이 더 멀리</b> 있을까요?" : `두 공이 <b>똑같은 크기로</b> 보여요. 빨간 공은 ${q.red.d} cm, 파란 공은 ${q.blue.d} cm 떨어져 있어요. <b>진짜로 더 큰 공</b>은?`); await choose(d, ["red", "blue"].map((k) => ({ id: k, text: S.BALLS[k] })), q.a, { hero, cols: "is-2", hint: () => (q.type === "where" ? "똑같은 공이라면 멀리 있는 쪽이 작게 보여요." : "멀리 있는데도 똑같아 보이면 진짜 크기는 어떨까요?") }); if (!ok()) return; g.pair(q.red, q.blue, true); snd.gem(); await later(1100);
  }

  /* 미션 2~4단계 */
  async function steps(lv, L, { rail, memo, ok, hero, r, C, mis }) {
    const g = L.grav, A = 6, B = 12, Y = 100; L.view("tank"); L.rig("rail"); g.set({ a: A, x: 90, B, Y, lock: true }); if (mis.at < 2) { say("m2"); quest("둥근 창에 <b>달이 꼭 맞게 차 보여야</b> 자물쇠가 열려요."); const want = (k, t) => `<div class="paper is-want">${seenPic(k, { lock: true })}<p class="cap2">${t}</p></div>`; await next("한쪽 눈으로 보기", rail(1, memo) + want(1, "이렇게 보여야 열려요")); if (!ok()) return false;
    $("#panel").innerHTML = rail(1, memo); snd.tap(); await L.tween(0.9, () => {}); if (!ok()) return false; snd.no(); hero("oops", "shake"); L.tween(0.8, (k) => g.nope(k)); say("m3"); memo[1] = "작아요"; await next(C.tools, rail(1, memo) + want(12 / 90 * 6 / 12 / 0.12, "90 cm에 둔 달")); if (!ok()) return false; mis.keep(2); }
    if (mis.at < 3) { say("m4"); quest(C.ask3); const text = { light: "달을 더 밝게 켜기", up: "달을 높이 올리기", near: "달을 눈 가까이 옮기기" }, hint = { light: "밝아졌지만 크기는 그대로예요.", up: "자리만 높아졌고 크기는 거의 그대로예요." };
    await choose(rail(2, memo), h.shuffle(r, Object.keys(text).map((k) => ({ id: k, text: text[k] }))), "near", { hero, cols: "is-1", tryOut: async (id) => { g.bright(0); g.lift(0); g.set({ x: 90 }); if (id === "light") await L.tween(0.9, (k) => g.bright(k)); else if (id === "up") await L.tween(0.9, (k) => g.lift(ease(k) * 0.16)); else await roll(L, 90, 70, 1, (v) => g.set({ x: v })); }, hint: (id) => hint[id] }); if (!ok()) return false; g.bright(0); g.lift(0); memo[2] = "가까이"; mis.keep(3); }
    say("m5"); quest(["달을 움직여서 <b>둥근 창에 꼭</b> 맞춰요.", `달은 ${A} cm, 창은 ${B} cm예요. 창은 ${Y} cm 뒤에 있어요. <b>몇 cm에 둘지</b> 생각해요.`, `달도 고르고 자리도 맞춰요. 눈에서 <b>가장 멀리</b> 두고 ${B} cm 창을 채워요.`][lv]);
    const q = lv === 2 ? { list: [3, 6, 9], a: 3, B, Y, start: 80, need: 75, answer: { a: 9, x: 75 } } : { a: A, B, Y, start: 80, answer: 50 }, [, x] = await blockLab(L, q, { head: rail(3, memo), hero, live: lv === 0, lock: true }); if (!ok()) return false; memo[3] = `${x} cm`; await say("m6"); return ok();
  }
  const why = () => { const sun = caseNow().id === "story21", o = sun ? { kind: "sun" } : {}; return `<div class="why-two"><figure>${photoPic(sun ? 0.983 : 40.56, o)}<figcaption>${sun ? "7월 초" : "멀리 있을 때"}</figcaption></figure><figure>${photoPic(sun ? 1.017 : 35.64, o)}<figcaption>${sun ? "1월 초" : "가까이 왔을 때"}</figcaption></figure></div>`; }; void pathPic;
  return { teach, list, one, steps, why, lock: null };
}
