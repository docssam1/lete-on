// 실험 화면의 공용 틀(5번 미션부터). app.js가 넘겨주는 도구(h) 위에 얹는다. 미션마다 labs.js가 만든다.
// dialLab 손잡이로 맞추기 · choose 고르기(app.js) · chooseAll 모두 고르기 · order 차례대로 · stopLab 알맞은 때 멈추기 · missionSteps 미션 2~4단계
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export function labKit(h) {
  const { $, $$, say, quest, next, paper, choose, later, burst, snd, isTest, view } = h;
  const gauge = (n, unit, text) => `<div class="gauge"><output class="num">${n}${unit}</output><span>${text}</span></div>`, note = '<p class="note" role="status"></p>', tellOf = (p) => (t, bad = true) => { const n = $(".note", p); n.className = bad ? "note is-no" : "note"; n.textContent = t; };
  const roll = (L, from, to, sec, fn) => L.tween(sec, (k) => fn(from + (to - from) * ease(k)));
  /**
   * 손잡이 실험. o = { q, head, live(움직일 때마다 바로 보임), hero,
   *   ctls: [{ k, label, min, max, step, ends:[왼쪽, 오른쪽], show(v) }], sets: [{ k, cols, list:[{ v, text, pic }] }], start: { k: 값 },
   *   gauge(s) → [수, 단위, 글] (없으면 안 그림), apply(s, live) 무대에 놓기, go "단추 글", run(s) 단추를 누른 뒤의 움직임, judge(s) → { ok, text, near },
   *   done(s) 맞힌 뒤의 움직임, answer 정답 상태(검사용) }  → 맞힌 상태를 돌려준다
   */
  function dialLab(L, o) {
    return new Promise((ok) => {
      const p = $("#panel"), here = view(), s = { ...o.start }; let busy = false, done = false; const G = () => (o.gauge ? gauge(...o.gauge(s)) : ""), sets = o.sets || [], ctls = o.ctls || [];
      p.innerHTML = `${o.head || ""}<div data-g>${G()}</div>${sets.map((c) => `<div class="picks ${c.cols || "is-3"} is-set">${c.list.map((x) => `<button type="button" class="pick ${x.v === s[c.k] ? "is-now" : ""}" data-set="${c.k}" data-v="${x.v}">${x.pic || ""}<span>${x.text}</span></button>`).join("")}</div>`).join("")}${ctls.map((c) => `<label class="dial"><span>${c.label} <output class="num" data-o="${c.k}">${c.show(s[c.k])}</output></span><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${s[c.k]}"><small><em>${c.ends[0]}</em><em>${c.ends[1]}</em></small></label>`).join("")}${o.live && !o.go ? "" : `<button type="button" class="btn is-main" data-go>${o.go}</button>`}${note}`;
      const tell = tellOf(p), paint = () => { $("[data-g]", p).innerHTML = G(); ctls.forEach((c) => { $(`[data-o="${c.k}"]`, p).textContent = c.show(s[c.k]); }); }, put = () => { o.apply?.(s, Boolean(o.live)); L.render(); }; put();
      async function judge() {
        const r = o.judge(s); if (!r.ok) { r.near ? snd.tap() : snd.no(); if (!r.near) hero("oops", "shake"); await o.miss?.(s, r); if (here !== view()) return; tell(r.text); return; }
        done = true; $$("input, button", p).forEach((b) => { b.disabled = true; }); $(".gauge", p)?.classList.add("is-hot"); await o.done?.(s); if (here !== view()) return; snd.ok(); burst($(".gauge", p) || $("[data-go]", p) || p); hero("happy", "jump"); tell(r.text, false); await later(r.wait || 1300); if (here === view()) ok(s);
      }
      const hero = o.hero || (() => {}); async function go() { if (busy || done) return; busy = true; tell("", false); $$("input, button", p).forEach((b) => { b.disabled = true; }); if (o.run) await o.run(s); if (here !== view()) return; $$("input, button", p).forEach((b) => { b.disabled = false; }); busy = false; await judge(); }
      const after = o.live && !o.go ? () => { if (!done && !busy) judge(); } : null;
      $$("[data-k]", p).forEach((b) => { b.oninput = () => { if (done || busy) return; s[b.dataset.k] = Number(b.value); paint(); tell("", false); put(); }; if (after) b.onchange = after; });
      $$("[data-set]", p).forEach((b) => { b.onclick = () => { if (done || busy) return; const c = sets.find((x) => x.k === b.dataset.set), v = c.list.find((x) => String(x.v) === b.dataset.v).v; s[c.k] = v; $$(`[data-set="${c.k}"]`, p).forEach((y) => y.classList.toggle("is-now", y === b)); snd.tap(); paint(); tell("", false); put(); after?.(); }; });
      const b = $("[data-go]", p); if (b) { b.onclick = go; h.key(() => b.click()); }
      if (isTest) window.__sci = { q: o.q || {}, answer: o.answer, set: async (v) => { Object.assign(s, v); paint(); put(); if (after) await judge(); else await go(); } };
    });
  }
  /** 모두 고르기: right = 맞는 id 목록. 다 고르고 「확인하기」 */
  function chooseAll(html, list, right, { hint = () => "빠졌거나 더 고른 것이 있어요.", hero = () => {}, cols = "is-2", go = "확인하기" } = {}) {
    return new Promise((ok) => { const p = $("#panel"), here = view(), on = new Set(); p.innerHTML = `${html}<div class="picks ${cols} is-many">${list.map((x) => `<button type="button" class="pick" data-id="${x.id}" aria-pressed="false">${x.pic || ""}<span>${x.text}</span></button>`).join("")}</div><button type="button" class="btn is-main" data-go disabled>${go}</button>${note}`; const tell = tellOf(p), b = $("[data-go]", p); let done = false;
      $$("[data-id]", p).forEach((x) => { x.onclick = () => { if (done) return; const i = x.dataset.id; on.has(i) ? on.delete(i) : on.add(i); x.setAttribute("aria-pressed", String(on.has(i))); x.classList.toggle("is-now", on.has(i)); x.classList.remove("is-no", "is-ok"); snd.tap(); b.disabled = !on.size; tell("", false); }; });
      b.onclick = async () => { if (done || !on.size) return; const bad = [...on].filter((i) => !right.includes(i)), lost = right.filter((i) => !on.has(i)); if (bad.length || lost.length) { snd.no(); hero("oops", "shake"); bad.forEach((i) => $(`[data-id="${i}"]`, p).classList.add("is-no")); tell(hint(bad, lost)); return; } done = true; right.forEach((i) => $(`[data-id="${i}"]`, p).classList.add("is-ok")); snd.ok(); burst(b); hero("happy", "jump"); await later(1100); if (here === view()) ok([...on]); }; h.key(() => b.click()); if (isTest) window.__all = right; });
  }
  /**
   * 움직임을 줄인 기기에서도 시계는 그대로 간다. 알맞은 때 멈추기: k가 0 → 1로 가는 동안 단추를 누른다. o = { q, head, sec, apply(k), judge(k) → { ok, text }, gauge(k), go "시작하기", stop "멈추기", at 정답 k(검사용) }
   */
  function stopLab(L, o) {
    return new Promise((ok) => { const p = $("#panel"), here = view(), hero = o.hero || (() => {}); let k = 0, turn = 0, on = false, done = false; p.innerHTML = `${o.head || ""}<div data-g>${gauge(...o.gauge(0))}</div><button type="button" class="btn is-main" data-go>${o.go}</button>${note}`; const b = $("[data-go]", p), tell = tellOf(p), put = (v) => { k = v; o.apply(v); $("[data-g]", p).innerHTML = gauge(...o.gauge(v)); }; put(0); L.render();
      async function judge() { const r = o.judge(k); if (!r.ok) { snd.no(); hero("oops", "shake"); tell(r.text); b.textContent = "다시 하기"; b.disabled = false; return; } done = true; b.disabled = true; $(".gauge", p).classList.add("is-hot"); await o.done?.(k); if (here !== view()) return; snd.ok(); burst($(".gauge", p)); hero("happy", "jump"); tell(r.text, false); await later(1400); if (here === view()) ok(k); }
      b.onclick = async () => { if (done) return; if (on) { on = false; turn++; snd.tap(); await judge(); return; } on = true; const mine = ++turn; tell("", false); b.textContent = o.stop; snd.beam(); const step1 = (v) => { if (mine === turn && here === view()) { put(v); L.render(); } }; if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const t0 = performance.now(); let v = 0; while (v < 1 && mine === turn && here === view()) { await new Promise((z) => setTimeout(z, 60)); v = Math.min(1, (performance.now() - t0) / 1000 / o.sec); step1(v); } } else await L.tween(o.sec, step1); if (mine !== turn || here !== view()) return; on = false; await judge(); }; h.key(() => b.click());
      if (isTest) window.__sci = { q: o.q || {}, answer: { at: o.at }, set: async (v) => { turn++; on = false; put(v.at); await judge(); } }; });
  }
  /** 튜토리얼 한 걸음: 말 → (움직임) → 다음 단추. ok가 아니면 false */
  const step = async (ok, id, button, html = "", act = null) => { if (act) { $("#panel").innerHTML = html; await act(); if (!ok()) return false; } say(id); await next(button, html); return ok(); };
  /**
   * 미션 2~4단계. o = { ready(L) 실험대 차리기, quest2, want "이렇게 되어야 열려요" 그림, first "단추 글", fail async() 실패하는 모습, after "실패한 뒤 종이", memo2,
   *   picks: { id: 글 }, right, hint: { id: 글 }, tries async(id) 고른 대로 해 보기, memo3, quest4: [셋], lab(lv) → dialLab 옵션, memo4(s) }
   */
  async function missionSteps(lv, L, { rail, memo, ok, hero, r, C, mis }, o) {
    L.view("tank"); o.ready(L); if (mis.at < 2) { say("m2"); quest(o.quest2); await next(o.first, rail(1, memo) + (o.want || "")); if (!ok()) return false;
    $("#panel").innerHTML = rail(1, memo); snd.tap(); await o.fail(); if (!ok()) return false; snd.no(); hero("oops", "shake"); say("m3"); memo[1] = o.memo2; await next(C.tools, rail(1, memo) + (o.after || "")); if (!ok()) return false; mis.keep(2); }
    if (mis.at < 3) { say("m4"); quest(C.ask3); await choose(rail(2, memo), h.shuffle(r, Object.keys(o.picks).map((k) => ({ id: k, text: o.picks[k] }))), o.right, { hero, cols: o.cols || "is-1", tryOut: o.tries, hint: (id) => o.hint[id] }); if (!ok()) return false; await o.reset?.(); memo[2] = o.memo3; mis.keep(3); } else await o.reset?.();
    say("m5"); quest(o.quest4[lv]); const s = o.run ? await o.run(rail(3, memo), r) : await dialLab(L, { head: rail(3, memo), hero, ...o.lab(lv, r) }); if (!ok()) return false; memo[3] = o.memo4(s); await say("m6"); return ok();
  }
  /** 연습 문제 묶음: 바로 앞 문제와 같은 답이 이어지지 않게 */
  const listOf = (n, make, keyOf = (q) => JSON.stringify(q.answer)) => { const out = [], used = new Set(); for (let i = 0; out.length < n && i < 4000; i++) { const q = make(out.length, out[out.length - 1]); if (!q) continue; const k = keyOf(q); if ((out.length && k === keyOf(out[out.length - 1])) || (i < 2000 && used.has(k))) continue; used.add(k); out.push(q); } return out; };
  return { ...h, gauge, note, tellOf, roll, dialLab, chooseAll, stopLab, step, missionSteps, listOf, ease };
}
