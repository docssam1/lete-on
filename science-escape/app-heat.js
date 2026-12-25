// 물질 방 1번 미션의 실험(불 조절하기 · 달걀 시계 · 달걀 속 맞히기)과 달걀 자물쇠. 화면 틀과 도구는 app.js가 넘겨준다(h). app-fall.js와 같은 짜임.
import * as H from "./heat.js?v=32";
import { eggPic, cupsPic, waterPic, heatPic } from "./draw-heat.js?v=32";
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export function heatLabs(h) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, dots, view } = h, FIRE = (t) => Math.min(1, 0.25 + Math.max(0, t - 30) / 80);
  const gauge = (t, text) => `<div class="gauge"><output class="num">${t}도</output><span>${text}</span></div>`, setGauge = (t, hot = false) => { const el = $(".gauge"); if (!el) return; $("output", el).textContent = `${t}도`; el.classList.toggle("is-hot", hot); };
  /** 물을 to도까지 데우거나 식힌다. 컵 속이 굳는 순간 소리가 난다 */
  const warm = (L, to, sec = 1.2, eat = true) => { const g = L.grav, from = g.now(); g.flame(to > from ? FIRE(to) : 0.12); return L.tween(sec, (k) => { const t = from + (to - from) * ease(k); g.temp(t); setGauge(Math.round(t)); if (eat && g.food(t)) snd.gem(); }).then(() => { g.flame(to >= 30 ? FIRE(to) * 0.8 : 0); }); };
  const cupsUp = (L, foods, t) => { const g = L.grav; L.rig("cups"); g.level(0.72); g.lay(foods); g.temp(t); g.food(t); g.flame(FIRE(t) * 0.8); };
  const setNames = (foods, n) => foods.slice(0, n).map((f) => H.FOODS[f].name);

  /** 컵 익히기 한 판. live면 불을 움직일 때마다 바로 익고, 아니면 정한 뒤 익힌다 */
  function boilLab(L, q, { head = "", live = false, hero }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), g = L.grav, fire = q.ctl === "fire", goal = H.goalText(q.foods, q.n), T0 = 20; let v = fire ? H.TEMPS.indexOf(q.start) : q.start, busy = false, done = false; const deg = () => (fire ? H.TEMPS[v] : H.mixed(v)); cupsUp(L, q.foods, fire && live ? deg() : T0); if (!fire) g.flame(0);
      const text = () => (fire ? `${deg()}도` : `${v}컵`);
      p.innerHTML = `${head}${gauge(fire && live ? deg() : T0, `<b>${goal}</b>`)}${fire ? `<label class="dial"><span>물 온도 <output class="num" data-v>${text()}</output></span><input type="range" min="0" max="${H.TEMPS.length - 1}" step="1" value="${v}"><small><em>약한 불</em><em>센 불</em></small></label>` : `<div class="paper sum2" data-mix></div><div class="count"><button type="button" class="btn" data-d="-1" aria-label="뜨거운 물 한 컵 빼기">−</button><output class="num" data-v>${text()}</output><button type="button" class="btn" data-d="1" aria-label="뜨거운 물 한 컵 더하기">+</button></div>`}${live ? "" : `<button type="button" class="btn is-main" data-go>${fire ? "데워 보기" : "섞어서 담그기"}</button>`}<p class="note" role="status"></p>`; const note = $(".note", p), tell = (t, bad = true) => { note.className = bad ? "note is-no" : "note"; note.textContent = t; }, words = () => { $("[data-v]", p).textContent = text(); const m = $("[data-mix]", p); if (m) m.innerHTML = `100도 물 <b>${v}컵</b> + 20도 물 <b>${H.CUPS - v}컵</b>`; }; words();
      async function judge() {
        const t = deg(), n = H.setCount(q.foods, t); if (n !== q.n) { snd.no(); hero("oops", "shake"); const got = setNames(q.foods, n); tell(n > q.n ? `${got.at(-1)}까지 굳었어요. 온도가 너무 높아요.` : n ? `${got.at(-1)}까지만 굳었어요. 더 뜨거워야 해요.` : `${t}도예요. 아직 아무것도 굳지 않았어요.`); return false; }
        if (q.need !== undefined && v > q.need) { snd.no(); tell(`맞게 굳었어요! 그런데 뜨거운 물을 ${v}컵보다 적게 쓰고도 할 수 있어요.`); return false; }
        done = true; $$("input, button", p).forEach((x) => { x.disabled = true; }); setGauge(t, true); snd.ok(); burst($(".gauge")); hero("happy", "jump"); tell(n ? `${t}도에서 ${setNames(q.foods, n).join(", ")} 굳음` : `${t}도에서는 모두 그대로`, false); await later(1500); if (here === view()) ok(t); return true;
      }
      async function go() { if (busy || done) return; busy = true; tell("", false); if (!fire) { snd.drop(); } if (Math.abs(g.now() - 20) > 1 && !live) { g.temp(20); g.food(20); } await warm(L, deg(), live ? 0.35 : 1.7); if (here !== view()) return; busy = false; await judge(); }
      const bar = $("input", p); if (bar) { bar.oninput = () => { if (done || busy) return; v = Number(bar.value); words(); tell("", false); if (live) { const t = deg(); g.temp(t); g.flame(FIRE(t) * 0.9); if (g.food(t)) snd.gem(); setGauge(t); L.render(); } }; if (live) bar.onchange = () => { if (!done && !busy) judge(); }; }
      $$("[data-d]", p).forEach((b) => { b.onclick = () => { if (done || busy) return; v = Math.max(0, Math.min(H.CUPS, v + Number(b.dataset.d))); snd.tap(); words(); tell("", false); }; }); const b = $("[data-go]", p); if (b) { b.onclick = go; h.key(() => b.click()); }
      if (isTest) window.__sci = { q, set: async (a) => { const x = Array.isArray(a) ? a[0] : a; v = fire ? H.TEMPS.indexOf(x) : x; if (bar) bar.value = v; words(); if (live) { const t = deg(); g.temp(t); g.food(t); setGauge(t); await judge(); } else await go(); } };
    });
  }

  /** 달걀 삶기를 보여 준다: 시계가 t분까지 돌고 달걀을 잘라 접시에 놓는다 */
  async function cook(L, W, t, sec = 1.6) { const g = L.grav; g.reset(); g.open(false); g.flame(FIRE(W)); let last = 0; await L.tween(sec, (k) => { const m = t * k; g.boilEgg(W, m); const x = Math.floor(m / 5); if (x !== last) { last = x; snd.tap(); } }); g.boilEgg(W, t); g.open(true); snd.gem(); await L.tween(0.35, (k) => { g.cut().g.scale.setScalar(0.82 * (0.6 + 0.4 * ease(k) + 0.12 * Math.sin(k * Math.PI))); }); }
  const eggUp = (L, W) => { const g = L.grav; L.rig("egg"); g.level(0.72); g.temp(W); g.flame(FIRE(W) * 0.9); g.boilEgg(W, 0); g.open(false); };
  /** 달걀 시계 한 판. ctl: water(물 고르기) · time(시간). need = 가장 짧은 시간, live면 시간을 움직일 때마다 자른 모습이 보인다 */
  function eggLab(L, q, { head = "", live = false, hero, feed = true }) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), g = L.grav, water = q.ctl.includes("water"); let W = q.W, t = q.start, busy = false, done = false; eggUp(L, W); g.order(q.goal); if (live) { g.boilEgg(W, t); g.open(true); }
      p.innerHTML = `${head}<div class="gauge"><output class="num">${W}도</output><span>주문은 <b>${H.EGGS[q.goal].name}</b></span></div>${water ? `<div class="picks is-3 is-water">${q.list.map((w) => `<button type="button" class="pick ${w === W ? "is-now" : ""}" data-w="${w}"><span>${w}도 물</span></button>`).join("")}</div>` : ""}<label class="dial"><span>담그는 시간 <output class="num" data-v>${t}분</output></span><input type="range" min="1" max="${H.MAX}" step="1" value="${t}"><small><em>짧게</em><em>길게</em></small></label>${live ? "" : '<button type="button" class="btn is-main" data-go>달걀 익히기</button>'}<p class="note" role="status"></p>`; const note = $(".note", p), bar = $("input", p), tell = (x, bad = true) => { note.className = bad ? "note is-no" : "note"; note.textContent = x; };
      async function judge() {
        const k = H.eggOf(W, t), w = H.whiteOf(W, t), y = H.yolkOf(W, t); if (k !== q.goal) { snd.no(); hero("oops", "shake"); L.tween(0.7, (x) => g.nope(x)); tell(q.goal === "spa" ? (w === "hard" ? "흰자까지 단단해졌어요. 물이 너무 뜨거워요." : W < 65 ? `${W}도 물로는 오래 두어도 노른자가 굳지 않아요.` : "노른자가 아직 덜 익었어요. 더 오래 두어요.") : w !== "hard" ? (W < 80 ? `${W}도 물에서는 흰자가 단단해지지 않아요.` : "아직 덜 익었어요. 조금 더 두어요.") : q.goal === "half" ? "노른자까지 단단해졌어요. 조금 더 일찍 꺼내요." : y === "hard" ? "" : "노른자가 아직 주르륵 흘러요. 조금 더 두어요."); return false; }
        if (q.need !== undefined && t > q.need) { snd.no(); tell(`${H.EGGS[k].name}이 됐어요! 그런데 ${t}분보다 빨리 만들 수도 있어요.`); return false; }
        done = true; $$("input, button", p).forEach((x) => { x.disabled = true; }); $(".gauge")?.classList.add("is-hot"); if (feed) { await L.tween(1.7, (x) => g.feed(x)); if (here !== view()) return true; snd.bolt(); } snd.ok(); burst($(".gauge")); hero("happy", "jump"); await later(1100); if (here === view()) ok([W, t]); return true;
      }
      async function go() { if (busy || done) return; busy = true; tell("", false); await cook(L, W, t); if (here !== view()) return; busy = false; await judge(); }
      const clear = () => { if (!live) { g.boilEgg(W, 0); g.open(false); } };
      bar.oninput = () => { if (done || busy) return; t = Number(bar.value); $("[data-v]", p).textContent = `${t}분`; tell("", false); if (live) { g.boilEgg(W, t); g.open(true); } else clear(); L.render(); }; if (live) bar.onchange = () => { if (!done && !busy) judge(); };
      $$("[data-w]", p).forEach((b) => { b.onclick = async () => { if (done || busy) return; W = Number(b.dataset.w); $$("[data-w]", p).forEach((x) => x.classList.toggle("is-now", x === b)); snd.tap(); tell("", false); clear(); busy = true; await warm(L, W, 0.6, false); busy = false; }; }); const b = $("[data-go]", p); if (b) { b.onclick = go; h.key(() => b.click()); }
      if (isTest) window.__sci = { q, set: async (a) => { W = a.W; t = Array.isArray(a.t) ? a.t[0] : a.t; g.temp(W); if (live) { g.boilEgg(W, t); g.open(true); await judge(); } else await go(); } };
    });
  }
  const three = (list) => list.map((k) => ({ id: k, text: H.EGGS[k].look, pic: eggPic(k) }));

  /* 튜토리얼 */
  async function teach(id, L, ok, hero) {
    const g = L.grav, two = ["yolk", "white"];
    if (id === "boil") {
      cupsUp(L, two, 20); say("eb1"); await next("천천히 데우기", gauge(20, "지금 물의 온도")); if (!ok()) return; $("#panel").innerHTML = gauge(20, "지금 물의 온도"); await warm(L, 65, 2.4); if (!ok()) return; say("eb2"); await next("더 데우기", `${gauge(65, "노른자가 굳는 온도")}${paper("흰자는 아직 흐물흐물해요")}`); if (!ok()) return; $("#panel").innerHTML = gauge(65, "지금 물의 온도"); await warm(L, 80, 1.6); if (!ok()) return; say("eb3"); await next("직접 맞춰 보기", `${gauge(80, "흰자가 굳는 온도")}${paper("굳는 온도가 서로 달라요")}`); if (!ok()) return; say("eb4"); await boilLab(L, { ctl: "fire", foods: two, n: 1, start: 95 }, { live: true, hero }); if (!ok()) return; await next("스스로 해 보기", paper("노른자 65도, 흰자 80도<br>그 사이면 노른자만 굳어요"));
    } else if (id === "egg") {
      eggUp(L, 100); say("et1"); await next("6분 뒤에 꺼내기", `<div class="paper">${heatPic()}</div>`); if (!ok()) return; $("#panel").innerHTML = ""; await cook(L, 100, 6); if (!ok()) return; say("et2"); await next("12분 뒤에 꺼내기", `<div class="paper">${eggPic("half")}<p class="cap2">100도 물에 6분</p></div>`); if (!ok()) return; $("#panel").innerHTML = ""; await cook(L, 100, 12, 2); if (!ok()) return; say("et3"); await next("직접 맞춰 보기", `<div class="paper">${eggPic("hard")}<p class="cap2">100도 물에 12분</p></div>`); if (!ok()) return; say("et4"); quest("시간을 바꿔서 <b>반숙 달걀</b>을 만들어요."); await eggLab(L, { ctl: ["time"], W: 100, goal: "half", start: 14 }, { live: true, hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("흰자가 먼저, 노른자가 나중에<br>열은 바깥에서 안쪽으로"));
    } else {
      eggUp(L, 100); g.boilEgg(100, 6); say("ey1"); await next("첫째 달걀 잘라 보기", paper("겉모습은 모두 똑같아요")); if (!ok()) return; g.open(true); snd.gem(); say("ey2"); await next("둘째 달걀 잘라 보기", `<div class="paper">${eggPic("half")}<p class="cap2">100도 물에 6분</p></div>`); if (!ok()) return; g.open(false); g.temp(70); g.flame(FIRE(70)); g.boilEgg(70, 25); g.open(true); snd.gem(); say("ey3"); await next("스스로 맞혀 보기", `<div class="paper">${eggPic("spa")}<p class="cap2">70도 물에 25분</p></div>`);
    }
  }

  /* 연습 */
  const list = (id, lv, n, r) => { if (id === "slice") return H.sliceQuiz(lv, n, r); const out = []; for (let i = 0; i < n; i++) out.push(id === "boil" ? H.boilPuzzle(lv, r, i ? out[i - 1].n : -1) : H.eggPuzzle(lv, r, lv && i ? out[i - 1].goal : "")); return out; };
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "boil") { quest([`불을 움직여서 <b>${H.goalText(q.foods, q.n)}</b> 해요. 노른자는 65도, 흰자는 80도에서 굳어요.`, `물이 몇 도여야 할지 <b>먼저 생각하고</b> 데워요. 생선살 50도, 노른자 65도, 흰자 80도에서 굳어요.`, `물 여덟 컵을 섞어요. <b>뜨거운 물을 가장 적게</b> 써서 <b>${H.goalText(q.foods, q.n)}</b> 해요. (생선살 50도, 노른자 65도, 흰자 80도)`][lv]); await boilLab(L, q, { head: d, live: lv === 0, hero }); return; }
    if (id === "egg") { quest([`펄펄 끓는 100도 물이에요. 시간을 맞춰 <b>${H.EGGS[q.goal].name}</b>을 만들어요. (${H.EGGS[q.goal].look})`, `${q.W}도 물이에요. 몇 분이면 <b>${H.EGGS[q.goal].name}</b>이 될지 <b>먼저 생각하고</b> 익혀요.`, `물도 고르고 시간도 맞춰요. <b>가장 빨리</b> ${H.EGGS[q.goal].name}을 만들어요.`][lv]); await eggLab(L, q, { head: d, live: lv === 0, hero }); return; }
    if (q.type === "see") { eggUp(L, q.way[0]); g.boilEgg(...q.way); quest(`달걀을 <b>${H.wayText(q.way)}</b> 담갔어요. 잘라 보면 어떤 모습일까요?`); await choose(`${d}<div class="paper">${waterPic(q.way[0])}</div>`, three(q.list), q.a, { hero, cols: "is-3", hint: () => (q.way[0] < 65 ? "물이 노른자가 굳는 65도보다 차가워요." : q.way[0] < 80 ? "흰자가 굳는 80도보다 차가운 물이에요. 그래도 오래 두었어요." : q.way[1] < 5 ? "열이 달걀 속까지 들어갈 시간이 거의 없었어요." : "열은 바깥쪽 흰자부터 들어가요. 안쪽까지 갈 시간이 있었나요?") }); if (!ok()) return; g.open(true); snd.gem(); }
    else if (q.type === "guess") { const w = q.ways[q.a]; eggUp(L, w[0]); g.boilEgg(...w); g.open(true); g.temp(20); g.flame(0); quest("자른 달걀을 봐요. <b>어떻게 익혔을까요?</b>"); await choose(`${d}<div class="paper">${eggPic(q.a)}</div>`, q.list.map((k) => ({ id: k, text: H.wayText(q.ways[k]) })), q.a, { hero, cols: "is-1", hint: () => "흰자가 단단한가요? 단단하면 80도보다 뜨거운 물이에요. 노른자도 살펴봐요." }); if (!ok()) return; g.temp(w[0]); g.flame(FIRE(w[0])); }
    else { cupsUp(L, ["yolk", "white"], 20); g.flame(0); quest(`<b>${q.t}</b>. 어떻게 될까요?`); await choose(d, Object.entries(H.FEEL).map(([k, t]) => ({ id: k, text: t })), q.a, { hero, cols: "is-3", hint: () => (q.a === "melt" ? "달걀이나 생선살과 다르게, 따뜻해지면 흘러내리는 것도 있어요." : q.a === "set" ? "단백질이 많이 들어 있어요. 열을 받으면 어떻게 될까요?" : "이미 굳은 단백질이에요. 다시 흐를 수 있을까요?") }); if (!ok()) return; say(q.why); await warm(L, 90, 1.2); }
    await later(900);
  }

  /* 미션 2~4단계 */
  async function steps(lv, L, { rail, memo, ok, hero, r, C, mis }) {
    const g = L.grav, wantHtml = `<div class="paper is-want">${eggPic("spa")}<p class="cap2">자물쇠가 좋아하는 달걀</p></div>`; L.view("tank"); eggUp(L, 100); g.order("spa"); if (mis.at < 2) { say("m2"); quest("<b>노른자만 익은 달걀</b>을 올려야 자물쇠가 열려요."); await next("펄펄 끓는 물에 삶기", rail(1, memo) + wantHtml); if (!ok()) return false;
    $("#panel").innerHTML = rail(1, memo); await cook(L, 100, 12, 2); if (!ok()) return false; snd.no(); hero("oops", "shake"); L.tween(0.8, (k) => g.nope(k)); say("m3"); memo[1] = "완숙"; await next(C.tools, `${rail(1, memo)}<div class="paper is-want">${eggPic("hard")}<p class="cap2">100도 물에 12분</p></div>`); if (!ok()) return false; mis.keep(2); }
    if (mis.at < 3) { say("m4"); quest(C.ask3); const way = { short: [100, 3], low: [50, 30], warm: [70, 25] }, text = { short: "끓는 물에 아주 짧게", low: "50도 물에 오래", warm: "70도 물에 오래" }, hint = { short: "아직 열이 들어가지 않아서 노른자도 흰자도 흐물흐물해요.", low: "아무리 오래 두어도 50도에서는 노른자가 굳지 않아요." };
    await choose(rail(2, memo), h.shuffle(r, Object.keys(way).map((k) => ({ id: k, text: text[k], pic: waterPic(way[k][0]) }))), "warm", { hero, cols: "is-3", tryOut: async (id) => { g.open(false); g.boilEgg(way[id][0], 0); await warm(L, way[id][0], 0.5, false); await cook(L, ...way[id]); }, hint: (id) => hint[id] }); if (!ok()) return false; memo[2] = "70도"; mis.keep(3); }
    say("m5"); quest(["물은 70도예요. <b>시간을 맞춰서</b> 노른자만 익혀요.", "물도 고르고 시간도 맞춰서 <b>노른자만</b> 익혀요.", "물도 고르고, 노른자만 익는 <b>가장 짧은 시간</b>을 찾아요."][lv]);
    const [, t] = await eggLab(L, { ctl: lv ? ["water", "time"] : ["time"], list: [60, 70, 90], W: lv ? 90 : 70, goal: "spa", start: h.shuffle(r, [2, 5, 8])[0], ...(lv === 2 ? { need: H.minutes(70, "spa")[0] } : {}), answer: { W: 70, t: H.minutes(70, "spa") } }, { head: rail(3, memo), hero }); if (!ok()) return false; memo[3] = `${t}분`; await say("m6"); return ok();
  }
  const why = () => `<div class="why-two"><figure>${eggPic("hard")}<figcaption>100도 물에 12분</figcaption></figure><figure>${eggPic("spa")}<figcaption>70도 물에 25분</figcaption></figure></div>`; void cupsPic;
  return { teach, list, one, steps, why, lock: null };
}
