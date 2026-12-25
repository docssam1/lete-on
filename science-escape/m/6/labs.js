// 에너지 방 6번(번개와 금속 껍데기)의 실험 셋과 인형 자물쇠. 화면 틀은 labkit.js, 번개 길 판(칸 누르기)은 여기에서 만든다.
import * as P from "./calc.js?v=33";
import { caseNow } from "../../cases.js?v=33";
import { itemPic, keyPic, safePic, stormPic, planePic } from "./draw.js?v=33";
export function labs(K) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, view, tone, dots, chooseAll, stopLab, missionSteps, listOf, gauge, note, tellOf, shuffle } = K, fig = (pic, t) => `<div class="paper">${pic}<p class="cap2">${t}</p></div>`, T = P.ALL, nm = (k) => T[k].short || T[k].name;
  if (!document.getElementById("css-m6")) { const c = document.createElement("style"); c.id = "css-m6"; c.textContent = '.rod6{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;padding:7px;border-radius:16px;background:linear-gradient(#f4f8ff,#cfdcff);box-shadow:inset 0 0 0 3px #14171a}.rod6 button{height:52px;padding:2px;border:2.5px solid #14171a;border-radius:11px;display:grid;place-items:center;cursor:pointer;background:radial-gradient(90% 46% at 50% 6%,rgb(255 255 255/.9),transparent 90%),linear-gradient(var(--a,#fff),var(--b,#e6edf8));box-shadow:0 3px 0 rgb(20 23 26/.35)}.rod6 button:active{transform:translateY(2px);box-shadow:none}.rod6 button .mi{width:auto;max-width:100%;height:42px}.rod6 .is-empty{--a:#e3ebff;--b:#d2defb;border-style:dashed;border-color:#7d8fc4;box-shadow:none}.rod6 .is-way,.rod6 .is-put{--a:#ffee70;--b:#ffc817}.rod6 .is-way{outline:3px solid #ff6a13;outline-offset:-1px}.rod6 .is-stop{--a:#d5d9ea;--b:#b4bcd8;cursor:default}.rod6 .is-home{--a:#ffe3ee;--b:#ffbdd3;cursor:default}.picks.is-wide6{grid-template-columns:repeat(5,minmax(0,1fr))}.rod6 .is-no{animation:shake .35s}.rod6 button:focus-visible{outline:4px solid #22408f}.paper>.mi.is-safe6{max-width:120px}.paper>.mi.is-item6{max-width:78px}.paper>.mi.is-storm6{max-width:240px}.is-want>.mi.is-safe6{max-width:130px}.why-two .mi.is-plane6{max-width:190px}@media (max-width:599px){.paper>.mi.is-item6{max-width:64px}.rod6 button{height:44px}.rod6 button .mi{height:36px}.stage:has(.rod6) .lab{height:33vh}#panel:has(.rod6) .rail{display:none}}@media (max-height:500px) and (min-width:600px){.rod6{gap:3px;padding:5px;border-radius:12px}.rod6 button{height:33px;border-width:2px;border-radius:8px}.rod6 button .mi{height:25px}#panel:has(.rod6) .rail{display:none}#panel:has(.rod6){gap:4px}#panel:has(.rod6) .btn{min-height:38px}.paper>.mi.is-safe6{max-width:76px}.is-want>.mi.is-safe6{max-width:84px}.paper>.mi.is-storm6{max-width:150px}}'; document.head.append(c); }
  const HOME = `<svg class="mi" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 19H32V35H8Z" fill="#fff" stroke="#14171a" stroke-width="2.6"/><path d="M4 20L20 5L36 20Z" fill="#ff6fae" stroke="#14171a" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 24H24V35H16Z" fill="#ff6fae" stroke="#14171a" stroke-width="2"/></svg>`, LOCK = `<svg class="mi" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 18V12a8 8 0 0 1 16 0V18" fill="none" stroke="#14171a" stroke-width="5"/><rect x="6" y="16" width="28" height="21" rx="6" fill="#ff8a3a" stroke="#14171a" stroke-width="2.6"/><circle cx="15" cy="23" r="2.4" fill="#14171a"/><circle cx="25" cy="23" r="2.4" fill="#14171a"/><path d="M16 29q4 4 8 0" fill="none" stroke="#14171a" stroke-width="2.4" stroke-linecap="round"/></svg>`;

  /* ── 번개 길 잇기 ── */
  /** 끊긴 곳이나 집까지 번개가 가는 칸들 */
  const wayTo = (q, put) => { const on = (i) => q.cells[i] === "m" || put.includes(i), g = P.reach(on, q.top), t = g.find((i) => P.near(i).includes(q.house)); if (P.test(q, put) !== "house") return P.route(on, q.top); const from = { [q.top]: -1 }, Q = [q.top]; for (let k = 0; k < Q.length; k++) for (const j of P.near(Q[k])) if (on(j) && !(j in from)) { from[j] = Q[k]; Q.push(j); } const out = []; for (let i = t; i >= 0; i = from[i]) out.unshift(i); return out; };
  const strike = async (L, list, end, sec = 1.1) => { snd.beam(); await L.tween(sec, (k) => L.grav.strike(list, k, end)); if (end !== "cut") snd.bolt(); };
  /** 칸을 눌러 푸는 판. lv 0 = 금속을 차례대로, lv 1 · 2 = 빈칸에 금속 조각 놓기 → 맞힌 답 */
  function rodLab(L, q, { head = "", hero = () => {}, lock = false }) {
    return new Promise((ok) => {
      const g = L.grav, p = $("#panel"), here = view(), tap0 = q.lv === 0, most = q.lv === 2; let path = [], put = [], busy = false, done = false; L.rig("rod"); g.rod({ q, put: [], zone: q.lv === 1, lock, left: tap0 ? null : most ? 0 : q.k, more: most }); L.render();
      const name = (c, i) => (c === "h" ? (lock ? "자물쇠" : "집") : P.ITEMS[c]?.name || { ".": "빈칸", m: "금속", w: "나무", r: "고무" }[c]) + ` ${P.row(i) + 1}줄 ${P.col(i) + 1}칸`, face = (c) => (c === "h" ? (lock ? LOCK : HOME) : P.ITEMS[c] ? itemPic(c) : c === "." ? "" : keyPic(c));
      p.innerHTML = `${head}<div class="rod6 is-set">${q.cells.map((c, i) => `<button type="button" data-i="${i}" aria-label="${name(c, i)}" class="${c === "h" ? "is-home" : c === "." ? "is-empty" : tap0 ? "" : "is-stop"}">${face(c)}</button>`).join("")}</div><button type="button" class="btn ${tap0 ? "" : "is-main"}" data-go>${tap0 ? "처음부터 다시" : "번개 치기"}</button>${note}`;
      const tell = tellOf(p), B = (i) => $(`[data-i="${i}"]`, p), no = (i, t) => { snd.no(); const b = B(i); b.classList.remove("is-no"); void b.offsetWidth; b.classList.add("is-no"); tell(t); };
      const win = async (v, t) => { done = true; $$("button", p).forEach((b) => { b.disabled = true; }); snd.ok(); burst($(".rod6", p)); hero("happy", "jump"); tell(t, false); await later(1500); if (here === view()) ok(v); };
      async function tapWay(i) {
        if (busy || done) return; const c = q.cells[i], at = path.indexOf(i); if (at >= 0) { path = path.slice(0, at + 1); snd.tap(); show(); tell("", false); return; } if (c === "h") return no(i, `${lock ? "자물쇠" : "집"}는 비켜 가야 해요.`.replace("집는", "집은")); const last = path.at(-1), joined = path.length ? P.near(last).includes(i) : i === q.top;
        if (!joined) return no(i, path.length ? "번개가 있는 칸과 맞닿은 칸을 눌러요." : "구름 바로 밑의 칸부터 눌러요."); if (!P.ITEMS[c].metal) return no(i, `${P.ITEMS[c].why} 전기가 잘 흐르지 않아요.`); path.push(i); snd.tap(); show();
        if (P.row(i) === P.H - 1) { busy = true; await strike(L, path, "ground"); if (here !== view()) return; await win({ path }, "금속을 타고 땅까지 흘렀어요"); return; } const more = P.near(i).some((j) => !path.includes(j) && P.ITEMS[q.cells[j]]?.metal); tell(more ? "" : "여기서 길이 끊겨요. 지나온 칸을 누르면 그 자리로 돌아가요.", !more);
      }
      function show() { $$("[data-i]", p).forEach((b) => b.classList.toggle("is-way", path.includes(+b.dataset.i))); path.length ? g.strike(path, 0.99, "cut") : g.off(); L.render(); }
      function lay(i) { if (busy || done) return; if (q.cells[i] !== ".") return; if (put.includes(i)) put = put.filter((x) => x !== i); else { if (!most && put.length >= q.k) return no(i, `조각은 ${q.k}개뿐이에요. 놓은 조각을 다시 누르면 뺄 수 있어요.`); put = [...put, i]; } snd.tap(); fresh(); tell("", false); }
      function fresh() { g.off(); g.rod({ put, left: most ? put.length : q.k - put.length, more: most }); $$("[data-i]", p).forEach((b) => { const on = put.includes(+b.dataset.i); if (q.cells[+b.dataset.i] !== ".") return; b.classList.toggle("is-put", on); b.classList.toggle("is-empty", !on); b.setAttribute("aria-pressed", String(on)); b.innerHTML = on ? keyPic("p") : ""; }); L.render(); }
      async function fire() {
        if (busy || done) return; busy = true; const r = P.test(q, put), list = wayTo(q, put), it = lock ? "자물쇠" : "집"; tell("", false); await strike(L, list, r === "ok" ? "ground" : r === "house" ? "house" : "cut"); if (here !== view()) return;
        if (r === "ok" && put.length === q.k) return win({ put }, `금속 조각 ${q.k}개로 땅까지 이었어요`); if (r === "ok") { snd.tap(); tell(`땅으로 잘 흘렀어요! 그런데 조각을 ${put.length - q.k}개 줄일 수 있어요.`); } else { snd.no(); hero("oops", "shake"); if (r === "house" && lock) await L.tween(0.6, (k) => g.nope(k)); tell(r === "top" ? "구름 바로 밑의 칸이 비어 있어요." : r === "house" ? `금속이 ${it}에 붙어서 ${it}${lock ? "로" : "으로"}도 흘렀어요. 한 칸 떨어뜨려요.` : `번개가 ${list.length}칸 가다가 끊겼어요. 땅까지 이어요.`); } await later(500); busy = false;
      }
      $$("[data-i]", p).forEach((b) => { b.onclick = () => (tap0 ? tapWay : lay)(+b.dataset.i); }); const go = $("[data-go]", p); go.onclick = tap0 ? () => { if (busy || done) return; path = []; snd.tap(); show(); tell("", false); } : fire; if (!tap0) K.key(() => go.click());
      if (isTest) window.__sci = { q, answer: q.answer, set: async (v) => { if (v.path) for (const i of v.path) await tapWay(i); else { put = [...v.put]; fresh(); await fire(); } } };
    });
  }

  /* ── 천둥까지 세기 ── */
  const rumble = () => { snd.bolt(); tone(70, 0.7); setTimeout(() => tone(52, 0.9), 130); };
  function flashLab(L, q, { head = "", hero }) {
    const g = L.grav, blind = q.lv === 1, D = P.SPAN; let heard = false; L.rig("flash"); g.flash({ t0: q.t, now: 0, km: false, dist: blind ? P.far(q.t) : "" });
    return stopLab(L, { q, head, hero, sec: D, at: q.t / D, go: "번개 치기", stop: "우르릉! 멈추기", gauge: (k) => [(k * D).toFixed(1), "초", blind ? "구름이 소리를 가렸어요" : "번쩍한 뒤로"], apply: (k) => { const now = k * D; if (now < 0.1) heard = false; if (!blind && !heard && now >= q.t && now < q.t + 1) { heard = true; rumble(); } g.flash({ now, arcs: !blind, thunder: blind ? false : now >= q.t && now < q.t + 1.6 }); },
      judge: (k) => { const n = k * D, d = n - q.t; return Math.abs(d) <= P.NEAR ? { ok: true, text: `${q.t}초! ${blind ? `${P.far(q.t)}에서 온 소리예요` : "천둥이 막 도착했어요"}` } : { ok: false, text: blind ? (d < 0 ? "아직 소리가 오는 중이에요. " : "소리가 벌써 지나갔어요. ") + (q.t % 3 ? "1초에 340 m씩 와요." : "1 km를 오는 데 3초 걸려요.") : d < 0 ? "소리 물결이 아직 귀에 닿지 않았어요." : "소리 물결이 벌써 지나갔어요. 닿자마자 눌러요." }; }, done: async () => { if (blind) rumble(); g.flash({ now: q.t, arcs: true, thunder: true }); } });
  }
  async function flashQ(L, q, head, hero, ok) {
    const g = L.grav; await flashLab(L, q, { head, hero }); if (!ok() || q.lv) return; quest(`천둥이 <b>${q.t}초</b> 뒤에 들렸어요. 번개는 얼마나 먼 곳에 쳤을까요? <b>${q.t % 3 ? "소리는 1초에 340 m를 가요." : "소리는 3초에 1 km쯤 가요."}</b>`);
    await choose(head, q.list.map((t) => ({ id: t, text: t })), q.right, { hero, cols: "is-3", hint: () => (q.t % 3 ? `340 m를 ${q.t}번 더해 봐요.` : `${q.t}초에 3초가 몇 번 들어 있나요?`) }); if (!ok()) return; g.flash({ km: q.t % 3 === 0, dist: q.t % 3 ? P.far(q.t) : "" }); quest(q.t % 3 ? `340 × ${q.t} = <b>${340 * q.t} m</b>예요.` : `${q.t} ÷ 3 = ${q.t / 3}, 약 <b>${q.t / 3} km</b>예요.`); await later(1700);
  }
  async function mapQ(L, q, head, hero, ok) {
    const g = L.grav; L.rig("map"); g.map({ q }); L.render(); let bad = null; quest(`천둥이 빨간 집에는 <b>${q.a * 3}초</b>, 파란 집에는 <b>${q.b * 3}초</b> 뒤에 들렸어요. 번개가 친 곳은 어디일까요?`);
    await choose(`${head}<div class="paper">소리는 3초에 1 km를 가요<br>집마다 1 km씩 동그라미를 그렸어요</div>`, q.list.map((x, i) => ({ id: String(i), text: P.NAMES[i] })), String(q.k), { hero, cols: "is-wide6", tryOut: async (id) => { bad = q.list[+id]; rumble(); await L.tween(1.9, (k) => g.map({ hit: +id, k })); await later(+id === q.k ? 500 : 900); if (+id !== q.k && ok()) { g.map({ q }); L.render(); } }, hint: () => (bad[0] !== q.a ? `그곳이면 빨간 집에 ${bad[0] * 3}초 만에 들려요. ${q.a * 3}초면 ${q.a} km예요.` : `그곳이면 파란 집에 ${bad[1] * 3}초 만에 들려요. ${q.b * 3}초면 ${q.b} km예요.`) });
    if (!ok()) return; quest(`빨간 집에서 <b>${q.a} km</b>, 파란 집에서 <b>${q.b} km</b>인 곳은 <b>${P.NAMES[q.k]}</b>뿐이에요.`); await later(1700);
  }

  /* ── 어디가 안전할까 ── */
  const bang = async (L, k, sec = 2) => { const g = L.grav; g.cage(k); L.render(); snd.beam(); let hit = false; await L.tween(sec, (t) => { g.shoot(t); if (!hit && t > 0.3) { hit = true; snd.bolt(); } }); };
  const SAFE = [{ id: "yes", text: "인형이 멀쩡해요" }, { id: "no", text: "찌릿! 해요" }];

  async function teach(id, L, ok, hero) {
    const g = L.grav, act = async (fn, button, html = "") => { $("#panel").innerHTML = ""; await fn(); if (!ok()) return false; await next(button, html); return ok(); };
    if (id === "rod") {
      const q = { lv: 0, top: 1, house: 18, cells: ["cup", "coin", "wood", "key", "straw", "nail", "spoon", "eraser", "paper", "pot", "clip", "boots", "wood", "cup", "straw", "key", "eraser", "paper", "h", "wood"], answer: { path: [1, 6, 5, 10, 15] } }; L.rig("rod"); g.rod({ q, put: [], left: null }); say("6a1"); await next("번개 떨어뜨리기", paper("동전과 쇠숟가락은 금속이에요<br>금속끼리 맞닿으면 전기가 흘러요")); if (!ok()) return;
      say("6a2"); if (!(await act(() => strike(L, [1, 6], "cut", 1.4), "내가 이어 보기", fig(itemPic("eraser"), "지우개는 고무라서 전기가 잘 흐르지 않아요<br><small>진짜 번개는 아주 세서 나무에도 떨어져요</small>")))) return; say("6a3"); quest("구름에서 땅까지 <b>금속</b>을 차례대로 눌러요."); await rodLab(L, q, { hero }); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("전기는 금속을 타고 이어져 흘러요<br>땅까지 닿으면 끝!"));
    } else if (id === "flash") {
      L.rig("flash"); g.flash({ t0: 3, now: 0, km: true, dist: "" }); say("6b1"); if (!(await act(() => { snd.bolt(); return L.tween(3.4, (k) => g.flash({ now: Math.min(3, k * 3.4), thunder: k * 3.4 >= 3 })); }, "거리 알아보기", fig(stormPic({ t: 3 }), "번쩍하고 3초 뒤에 우르릉!")))) return; rumble(); g.flash({ now: 3, dist: "1 km", km: false }); L.render(); say("6b2"); await next("직접 재어 보기", paper("340 × 3 = 1020 m<br>3초에 1 km쯤이에요")); if (!ok()) return;
      say("6b3"); quest("번개를 치고, 천둥이 <b>귀에 닿는 순간</b> 멈춰요."); const q = { lv: 0, t: 6, right: "2 km", list: ["6 km", "2 km", "3 km"], answer: { at: 0.5 } }; await flashQ(L, q, "", hero, ok); if (!ok()) return; quest(""); await next("스스로 해 보기", paper("번쩍한 뒤 센 초를 3으로 나눠요<br>30초 안에 들리면 얼른 건물로 들어가요"));
    } else {
      L.rig("cage"); g.cage("box"); L.render(); say("6c1"); await next("종이 상자에 번개 치기", fig(safePic("box"), "종이 상자 속의 인형")); if (!ok()) return; if (!(await act(() => bang(L, "box", 2.4), "금속 새장 씌우기", fig(safePic("box", { zap: true }), "종이에는 전기가 타고 흐를 길이 없어요")))) return; say("6c2"); await act(() => bang(L, "bird", 2.6), "스스로 맞혀 보기", fig(safePic("bird", { zap: true }), "금속 겉면을 타고 땅으로 흘러가요"));
    }
  }
  const list = (id, lv, n, r) => (id === "cage" ? P.cageQuiz(lv, n, r) : listOf(n, (i, last) => P[id === "rod" ? "rodPuzzle" : "flashPuzzle"](lv, r, last && JSON.stringify(last.answer))));
  const askRod = (q, it = "집") => (q.lv === 0 ? "구름에서 땅까지 <b>금속</b>만 차례대로 눌러서 번개 길을 이어요." : q.lv === 1 ? `금속 조각 <b>${q.k}개</b>로 땅까지 이어요. 금속이 ${it}에 <b>붙으면 안 돼요</b>.` : `금속 조각을 <b>가장 적게</b> 놓아 땅까지 이어요. 이어진 금속이 ${it}에 붙으면 안 돼요.`);
  async function one(id, lv, q, L, i, n, ok, hero) {
    const d = dots(i, n), g = L.grav;
    if (id === "rod") { quest(askRod(q)); await rodLab(L, q, { head: d, hero }); return; }
    if (id === "flash") { if (lv === 2) return mapQ(L, q, d, hero, ok); quest(lv ? `번개가 <b>${P.far(q.t)}</b> 떨어진 곳에 쳐요. 천둥이 들릴 때를 <b>미리 셈해서</b> 멈춰요. <b>${q.t % 3 ? "1초에 340 m" : "3초에 1 km"}</b>를 가요.` : "번쩍! 번개를 치고, 소리 물결이 <b>아이의 귀에 닿는 순간</b> 멈춰요."); await flashQ(L, q, d, hero, ok); return; }
    L.rig("cage");
    if (q.type === "one") { g.cage(q.k); L.render(); quest(`인형이 <b>${T[q.k].name}</b>${q.k === "umb" ? "을 쓰고 있어요" : " 속에 있어요"}. 작은 번개가 떨어지면 어떻게 될까요?`); await choose(d, SAFE, q.a, { hero, cols: "is-2", hint: () => (T[q.k].ok ? "인형을 둘러싼 것이 금속인지 봐요." : "전기가 타고 흐를 금속이 있나요?") }); if (!ok()) return; quest(T[q.k].why); await bang(L, q.k); await later(900); return; }
    if (q.type === "all") { const cover = q.set === "cover", danger = q.set === "danger"; g.cage(null); L.render(); quest(cover ? "번개에서 인형을 <b>지켜 주는 것</b>을 <b>모두</b> 골라요." : danger ? "번개가 칠 때 <b>위험한 곳</b>을 <b>모두</b> 골라요." : "번개가 칠 때 <b>안전한 곳</b>을 <b>모두</b> 골라요."); await chooseAll(d, q.list.map((k) => ({ id: k, text: nm(k), pic: safePic(k) })), q.a, { hero, cols: "is-3 is-place", hint: (bad) => (bad.length ? `${nm(bad[0])}: ${T[bad[0]].why}` : cover ? "아직 남았어요. 금속으로 된 것을 더 찾아요." : danger ? "아직 남았어요. 둘러싼 껍데기가 없는 곳을 더 찾아요." : "아직 남았어요. 금속 껍데기나 튼튼한 건물을 더 찾아요.") }); if (!ok()) return; const k = q.a[0]; quest(`${T[k].name}: ${T[k].why}`); await bang(L, k, 1.9); await later(900); return; }
    g.cage(q.pic); L.render(); quest(`<b>${q.t}.</b> ${/나갈까요$/.test(q.t) ? "" : "어떻게 해야 할까요?"}`.replace(".</b> ", /나갈까요$/.test(q.t) ? "?</b>" : ".</b> ")); await choose(d, shuffle(Math.random, [q.a, ...q.b]).map((t) => ({ id: t, text: t })), q.a, { hero, cols: "is-1", hint: (id) => (/나무/.test(id) ? "나무에 떨어진 번개가 옆으로 튈 수 있어요." : /우산|언덕|베란다/.test(id) ? "높거나 뾰족한 것은 번개를 더 잘 맞아요." : /물|튜브|젖은/.test(id) ? "물이 있으면 전기가 더 잘 흘러요." : "금속 껍데기나 건물 안이 가장 안전해요. 다시 생각해요.") }); if (!ok()) return; quest(q.why); await later(1900);
  }

  async function steps(lv, L, x) {
    const g = L.grav, shot = async (sec = 2) => { snd.beam(); let hit = false; await L.tween(sec, (k) => { g.lock({ k }); if (!hit && k > 0.3) { hit = true; snd.bolt(); } }); }, fail = async (sec) => { await shot(sec); await L.tween(0.7, (k) => g.nope(k)); };
    return missionSteps(lv, L, x, {
      ready: () => { L.rig("lock"); g.lock({ cover: "none", k: 0, reset: true }); }, quest2: "자물쇠 배 속의 <b>인형</b>이 번개를 맞지 않아야 열려요.", want: `<div class="paper is-want">${safePic("bird")}<p class="cap2">번개가 쳐도 방긋 웃어야 열려요</p></div>`, first: "번개 치기", fail: () => fail(2.2), memo2: "찌릿!", after: `<div class="paper is-want">${safePic("field", { zap: true })}<p class="cap2">전기가 인형에게 흘렀어요</p></div>`,
      picks: { boots: "고무장화 신기기", wood: "나무 상자로 둘러싸기", cage: "금속 새장 씌우기" }, right: "cage", hint: { boots: "번개는 아주 세서 얇은 고무로는 막지 못해요. 또 찌릿!", wood: "나무에는 전기가 타고 흐를 길이 없어요. 또 찌릿!" }, memo3: "새장",
      tries: async (id) => { g.lock({ cover: id, k: 0, reset: true, wire: false }); L.render(); if (id === "cage") await shot(2.2); else { await fail(1.8); g.lock({ cover: "none", k: 0, reset: true }); } }, reset: async () => { g.lock({ cover: "cage", k: 0, wire: false }); L.render(); },
      quest4: [askRod({ lv: 0 }, "자물쇠"), "금속 조각으로 땅까지 이어요. 금속이 자물쇠에 <b>붙으면 안 돼요</b>.", askRod({ lv: 2 }, "자물쇠")], memo4: (s) => (s.path ? `${s.path.length}칸` : `조각 ${s.put.length}개`),
      run: async (head, r) => { const q = P.rodPuzzle(lv, r); quest(askRod(q, "자물쇠")); const s = await rodLab(L, q, { head, hero: x.hero, lock: true }); if (!x.ok()) return s; L.rig("lock"); g.lock({ cover: "cage", wire: true, k: 0, reset: true }); L.render(); $("#panel").innerHTML = head; await shot(2.2); if (!x.ok()) return s; snd.bolt(); await L.tween(1.3, (k) => g.open(k)); return s; }
    });
  }
  const why = () => (caseNow().kind === "story" ? `<div class="why-two"><figure>${planePic({ zap: true })}<figcaption>겉면을 타고 빠져나가요</figcaption></figure><figure>${safePic("car", { zap: true })}<figcaption>차도 겉면으로 흘러요</figcaption></figure></div>` : `<div class="why-two"><figure>${safePic("field", { zap: true })}<figcaption>밖에서는 몸으로 흘러요</figcaption></figure><figure>${safePic("car", { zap: true })}<figcaption>차 안은 겉면으로 흘러요</figcaption></figure></div>`);
  return { teach, list, one, steps, why, lock: null };
}
