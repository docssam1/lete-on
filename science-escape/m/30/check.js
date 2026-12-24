// 유전: 다른 길로 다시 센다 — 짝은 쪽지를 하나씩 꺼내 늘어놓아 세고, 집안 그림은 있을 수 있는 쪽지 3의 7제곱 가지를 모두 견주고, 탐구지는 적힌 글과 그림의 글자만 읽고 다시 푼다.
import * as P from "./calc.js";
export function check({ add, no, O, sheets, strip }) {
  const BAG = { 2: "XX", 1: "Xy", 0: "yy" }, cross = (a, b) => { const o = { XX: 0, Xy: 0, yy: 0 }; for (const p of BAG[a]) for (const q of BAG[b]) o[[p, q].sort().join("")]++; return o; }, big = (o) => o.XX + o.Xy, key3 = (o) => [o.XX, o.Xy, o.yy].join();
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { add(); const o = cross(a, b); if (P.tally(a, b).join() !== key3(o) || P.shows(a, b).join() !== [big(o), o.yy].join()) no("네 칸", a, b); let g = [0, 0]; const L = Object.entries(o).flatMap(([k, n]) => Array(n).fill(k)); for (const p of L) for (const q of L) for (const x of p) for (const y of q) x + y === "yy" ? g[1]++ : g[0]++; if (P.nextGen(a, b).join() !== g.map((v) => v / 4).join()) no("다음 세대", a, b, g); }
  { const seen = new Set(P.GOALS.map((g) => key3(cross(...g)))); add(); if (seen.size !== 6) no("바람이 겹침"); }
  for (const q of P.LOCKQ) { add(); const ok = []; for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) { if (q.fix !== undefined && a !== q.fix && b !== q.fix) continue; const o = cross(a, b), L = Object.entries(o).flatMap(([k, n]) => Array(n).fill(k)); let y = 0, n = 0; for (const p of L) for (const s of L) for (const x of p) for (const z of s) { n++; if (x + z === "yy") y++; } if (big(o) * 4 === q.goal[0] && o.yy * 4 === q.goal[1] && (!q.goal2 || (y * 16 / n === q.goal2[1]))) ok.push([a, b]); } const A = [q.answer.a ?? q.fix, q.answer.b].sort().join(); if (ok.length !== 1 || ok[0].join() !== A) no("자물쇠", q, ok); if (P.fits(q, 2, 2)) no("그냥 짝짓기로 열림", q); }
  const PAR = { 2: [0, 1], 4: [2, 3], 5: [2, 3], 6: [2, 3] }, gives = (k) => (k === 2 ? [1] : k === 1 ? [1, 0] : [0]), can = (a, b, c) => gives(a).some((x) => gives(b).some((y) => x + y === c)), WORLD = []; for (let n = 0; n < 2187; n++) { const g = []; for (let i = 0, m = n; i < 7; i++) { g.push(m % 3); m = Math.floor(m / 3); } if (Object.entries(PAR).every(([c, [a, b]]) => can(g[a], g[b], g[c]))) WORLD.push(g); } const memo = {}, must = (show) => (memo[show] ||= (() => { const W = WORLD.filter((g) => g.every((k, i) => (k > 0 ? 1 : 0) === show[i])); return W.length ? [0, 1, 2, 3, 4, 5, 6].filter((i) => W.every((g) => g[i] === 1)) : null; })());
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 300; s++) {
    const r = O.rng(s * 13 + lv); let last = null; for (let i = 0; i < 5; i++) { add(); const q = P.crossPuzzle(lv, r, last); last = q; if (q.type === "parents") { const ok = P.GOALS.filter((g) => key3(cross(...g)) === q.goal.join()); if (ok.length !== 1 || [...ok[0]].sort().join() !== [q.answer.a, q.answer.b].sort().join()) no("부모 찾기", q); continue; } const want = [0, 1, 2, 3].map((j) => q.p1[j % 2] + q.p2[j < 2 ? 0 : 1]); if (q.type === "fill" && want.join() !== q.answer.order.join()) no("표 채우기", q); if (q.type === "mark" && (want.map((v, j) => ((v > 0) === (q.ask === 1) ? j : -1)).filter((j) => j >= 0).join() !== q.answer.on.join() || !q.answer.on.length)) no("칸 누르기", q); }
    const K = P.kernelQuiz(lv, 5, r); if (K.length !== 5) no("알 문제 수"); for (const q of K) { add(); const near = (A, y) => { const f = y / (A + y); return y === 0 ? "r40" : [["r31", Math.abs(f - 0.25)], ["r11", Math.abs(f - 0.5)]].sort((a, b) => a[1] - b[1])[0][0]; };
      if (q.type === "pluck") { const y = q.grid.filter((v) => v === 0).length; if (y !== q.y || q.grid.length !== q.N || near(q.N - y, y) !== q.ratio || q.answer.tap.length !== y || q.answer.tap.some((i) => q.grid[i])) no("알 따기", q); } if (q.type === "ratio" || q.type === "from") { if (near(q.A, q.y) !== q.a || q.A + q.y !== q.N || q.y < 0) no("알 견주기", q); }
      if (q.type === "guess") { const o = cross(P.RATIO[q.k].a, P.RATIO[q.k].b); if (q.answer.y !== q.N * o.yy / 4 || q.answer.y % q.st || Math.abs(q.got - q.answer.y) > q.N * 0.06 + 1) no("어림", q); } if (q.type === "which") { const ok = q.list.map((x, i) => (near(x.A, x.y) === q.k ? i : -1)).filter((i) => i >= 0); if (ok.length !== 1 || ok[0] !== q.answer.a) no("어느 옥수수", q); } }
    const H = P.hiddenQuiz(lv, 5, r); if (H.length !== 5) no("숨은 문제 수"); for (const q of H) { add(); const fit = (x, m) => { const o = cross(x, m), y = q.kids[1], f = o.yy / 4; return f === 0 ? y === 0 : f === 1 ? y === 20 : Math.abs(y / 20 - f) <= 0.1001 && (f === 0.25 ? y < 7.5 : y >= 7.5); };
      if (q.type === "test" || q.type === "mate") { const ok = [2, 1].filter((x) => fit(x, 0)); if (ok.length !== 1 || (ok[0] === 1 ? "yes" : "no") !== q.a) no("짝지어 보기", q); } if (q.type === "box") { const ok = [2, 1, 0].filter((x) => fit(x, q.m)); if (ok.length === 1 ? String(ok[0]) !== q.a : q.a !== "none") no("상자", q, ok); } if (q.type === "tree") { const m = must(q.show); if (!m || m.join() !== q.answer.a.join()) no("집안 그림", q, m); } }
    if (new Set(H.filter((q) => q.type === "say").map((q) => q.t)).size !== H.filter((q) => q.type === "say").length) no("같은 말이 두 번");
  }
  /* 탐구지 */
  const UP = ["보라", "길쭉"], LOW = ["노랑", "동글", "하양"], K2 = (s) => s.split("+").reduce((n, w) => n + (UP.includes(w) ? 1 : 0), 0), texts = (b) => [...b.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((x) => x[1]), head = (b) => texts(b).filter((x) => UP.includes(x) || LOW.includes(x)).slice(0, 4), up = (w) => (UP.includes(w) ? 1 : 0), fillsOf = (b) => [(b.match(/fill="#8b5cf0"/g) || []).length, (b.match(/fill="#ffc62a"/g) || []).length], L4 = "가나다라", RT = { "3 : 노랑 1": 0.25, "1 : 노랑 1": 0.5 }; void RT;
  const nearest = (n, y) => (y === 0 ? "모두 보라" : Math.abs(y / n - 0.25) < Math.abs(y / n - 0.5) ? "보라 3 : 노랑 1" : "보라 1 : 노랑 1"), couple = (s) => s.match(/(\S\S\+\S\S)[과와] (\S\S\+\S\S)/).slice(1).map(K2), CELL = ["왼쪽 위", "오른쪽 위", "왼쪽 아래", "오른쪽 아래"];
  for (let lv = 0; lv < 3; lv++) for (let s = 1; s <= 80; s++) { const g = sheets(lv).gens; for (const id of ["cross", "kernel", "hidden"]) { const p = g[id](O.rng(s * 41)); p.items.forEach(([a, b], i) => { add(); const t = strip(a), c = strip(b), k = strip(p.keys[i]); let m;
    if (/이에요예요|undefined|옥수수이|토마토이에요/.test(t + c + k)) no("조사", t, k);
    if (id === "cross") {
      const h = head(b), W = h.length === 4 ? [h[0] + h[2], h[1] + h[2], h[0] + h[3], h[1] + h[3]].map((x) => [x.slice(0, 2), x.slice(2)]) : null, y = W && W.filter((x) => !up(x[0]) && !up(x[1])).length;
      if (/^칸마다 아이의 쪽지/.test(t) || /^표를 채우고/.test(t)) { if (!k.startsWith(W.map((x, j) => `${CELL[j]} ${x[0]}+${x[1]}`).join(", "))) no("표", h, k); if (/^표를/.test(t) && !new RegExp(`${4 - y}칸, \\S\\S ${y}칸$`).test(k)) no("표 세기", h, k); }
      else if (/^다 채운 표/.test(t)) { if (!new RegExp(`^\\S\\S ${4 - y}칸, \\S\\S ${y}칸$`).test(k)) no("다 채운 표", h, k); }
      else if (/^아이가 이런 쪽지/.test(t)) { const w = texts(b).slice(0, 2), an = c.split(" ").length; void an; const low = !up(w[0]) && !up(w[1]); if (low !== /만 둘이에요/.test(k) && !(up(w[0]) && up(w[1]))) no("겉모습", w, k); if (low !== /^(노란|둥근|하얀)/.test(k)) no("겉모습", w, k); }
      else if ((m = t.match(/^부모가 .*받을 수 있는 짝/))) { const [x, z] = couple(t), o = cross(x, z), v = k.split(", ").map(K2); if (v.join() !== [2, 1, 0].filter((q) => o[BAG[q]]).join()) no("받을 수 있는 짝", t, k); }
      else if (/나올 칸의 기호/.test(t)) { const w = /^(보라|길쭉)/.test(t), v = [...L4].filter((_, j) => (up(W[j][0]) || up(W[j][1]) ? true : false) === w).join(", "); if (v !== k) no("기호", t, h, k); }
      else if (/숨긴 칸은 몇 칸/.test(t)) { if (k !== `${W.filter((x) => up(x[0]) + up(x[1]) === 1).length}칸`) no("숨긴 칸", h, k); }
      else if (/부모의 쪽지는 무엇|의 쪽지는 무엇/.test(t)) { if (!/^(보라\+노랑|길쭉\+동글|보라\+하양)\./.test(k)) no("부모 쪽지", t, k); }
      else if (/부모의 쪽지를 써요$/.test(t)) { const o = key3(cross(...couple(k))), v = /한 장도 없게/.test(t) ? "4,0,0" : /두 칸만/.test(t) ? "2,2,0" : /네 칸 다/.test(t) ? "0,4,0" : /3칸/.test(t) ? "1,2,1" : /2칸/.test(t) ? "0,2,2" : "0,0,4"; if (o !== v) no("부모 구하기", t, k); }
      else if (/다시 짝지은 표/.test(t)) { const o = cross(1, /끼리/.test(t) ? 1 : 0); if (!new RegExp(`${big(o)}칸, \\S\\S ${o.yy}칸$`).test(k)) no("두 세대", t, k); }
      else if ((m = t.match(/알이 (\d+)개 열렸어요/))) { if (!k.endsWith(`= ${m[1] * cross(1, 1).Xy / 4}개쯤`)) no("숨긴 알", t, k); }
      else if (/^친구가 채운 표/.test(t)) { const v = texts(b).filter((x) => up(x) || LOW.includes(x)).slice(4), bad = [0, 1, 2, 3].filter((j) => up(v[j * 2]) + up(v[j * 2 + 1]) !== up(W[j][0]) + up(W[j][1])); if (bad.length !== 1 || k !== `${L4[bad[0]]}, ${W[bad[0]].join("+")}`) no("틀린 칸", v, h, k); }
      else no("못 읽은 문항", t);
    }
    if (id === "kernel") {
      const f = fillsOf(b.split("</svg>")[0]);
      if (/^옥수수 알을 색깔마다/.test(t)) { if (k !== `보라 ${f[0]}개, 노랑 ${f[1]}개`) no("알 수", f, k); }
      else if (/^알을 세어 보고/.test(t)) { if (!k.startsWith(`${nearest(f[0] + f[1], f[1])}.`)) no("가까운 것", f, k); }
      else if (/알을 색칠해요$/.test(t)) { const n = (b.match(/rx="5" fill="#fff"/g) || []).length || (b.match(/<rect/g).length - 1 - (b.match(/class="bx/g) || []).length), y = n * cross(...couple(t)).yy / 4; if (k !== `보라 ${n - y}개, 노랑 ${y}개`) no("색칠", n, t, k); }
      else if (/^노란 알이 더 많이/.test(t)) { const w = texts(b).map(up), A = cross(w[0] + w[1], w[4] + w[5]).yy, B = cross(w[2] + w[3], w[6] + w[7]).yy; if (A === B || !k.startsWith(A > B ? "가" : "나") || !k.includes(`${Math.max(A, B)}칸`)) no("더 많은 쪽", w, k); }
      else if ((m = t.match(/^알 (\d+)개 가운데 노란 알이 (\d+)개/))) { if (k !== `${m[1] / 4}, ${m[1] / 2}. ${nearest(+m[1], +m[2]).startsWith("보라 3") ? "넷에 하나" : "절반"}`) no("나누어 견주기", t, k); }
      else if ((m = t.match(/^보라 알 (\d+)개, 노란 알 (\d+)개가 열렸어요/))) { const o = cross(...couple(k)), y = +m[2] / (+m[1] + +m[2]), all = [[1, 1], [1, 0], [2, 0]].map((z) => Math.abs(cross(...z).yy / 4 - y)); if (Math.abs(o.yy / 4 - y) !== Math.min(...all)) no("부모 고르기", t, k); }
      else if ((m = t.match(/알 (\d+)개가 열리면 노란 알은/))) { if (!k.endsWith(`= ${m[1] * cross(...couple(t)).yy / 4}개쯤`)) no("몇 개쯤", t, k); }
      else if (/^같은 부모의 두 자루/.test(t)) { const v = [...c.matchAll(/보라 (\d+), 노랑 (\d+)/g)].map((z) => [+z[1], +z[2]]), A = v[0][0] + v[1][0], y = v[0][1] + v[1][1]; if (k !== `보라 ${A}, 노랑 ${y}. ${nearest(A + y, y)}`) no("두 자루", v, k); }
      else if ((m = t.match(/알 (\d+)개를 세니 노란 알이 (\d+)개/))) { const e = m[1] * cross(...couple(t)).yy / 4; if (k !== `어림 ${e}개, 차이 ${Math.abs(e - m[2])}개`) no("차이", t, k); }
      else if (/나온 옥수수의 기호/.test(t)) { const v = [...c.matchAll(/([가나다]) 보라 (\d+), 노랑 (\d+)/g)], e = cross(...couple(t)).yy / 4, w = v.map((z) => [z[1], Math.abs(+z[3] / (+z[2] + +z[3]) - e)]).sort((x, z) => x[1] - z[1]); if (v.length !== 3 || !k.startsWith(`${w[0][0]}.`)) no("나온 옥수수", t, c, k); }
      else if ((m = t.match(/노란 알을 (\d+)개쯤 얻으려면/))) { const n = Number(k.match(/= (\d+)개쯤$/)[1]); if (n * cross(...couple(t)).yy / 4 !== +m[1]) no("모두 몇 개", t, k); }
      else if ((m = t.match(/노랑이 (\d)개, (\d+)알을 세니 노랑이 (\d+)개/))) { if (!k.startsWith(`${m[2]}알`) || Math.abs(m[3] / m[2] - 0.25) > Math.abs(m[1] / 8 - 0.25)) no("많이 세기", t, k); }
      else no("못 읽은 문항", t);
    }
    if (id === "hidden") {
      const kidsOf = () => { const v = b.split("</svg>")[0], R = (x) => (v.match(x) || []).length; if (/#8b5cf0|#ffc62a/.test(v)) return [R(/fill="#8b5cf0"/g), R(/fill="#ffc62a"/g)]; if (/#a57bf0/.test(v) || /r="6\.4"/.test(v)) return [R(/r="6\.4" fill="#a57bf0"/g) / 5, R(/r="6\.4" fill="#fff"/g) / 5]; return [R(/rx="8\.6"/g), R(/r="12\.5"/g)]; };
      const look = () => { const G = b.split("</svg>")[0].split("<g transform").slice(1).filter((z) => /#8b5cf0|#ffc62a|#a57bf0|r="6\.4"|rx="8\.6"|r="12\.5"/.test(z)); return G.map((z) => (/#8b5cf0|#a57bf0|rx="8\.6"/.test(z) ? 1 : 0)); };
      if (/숨겼을까요\?$/.test(t)) { const [A, y] = kidsOf(); if (A + y !== 20 || (y > 0) !== k.startsWith("숨겼어요")) no("숨겼을까", A, y, k); }
      else if (/^맞는 말일까요/.test(t)) { const q = P.SAYS.find((x) => c.includes(x.t)); if (!q || !k.startsWith(q.a === "yes" ? "맞아요" : "아니에요")) no("맞는 말", c, k); }
      else if (/빈 쪽지에 알맞은/.test(t)) { if (!/^둘 다 (노랑|동글|하양)\./.test(k)) no("빈 쪽지", t, k); }
      else if (/^겉으로 드러나지 않고/.test(t)) { const w = texts(b).map(up), v = [0, 1, 2, 3].filter((j) => w[j * 2] + w[j * 2 + 1] === 1).map((j) => L4[j]).join(", "); if (!k.startsWith(`${v}.`)) no("숨은 쪽지", w, k); }
      else if (/^틀림없이/.test(t)) { const w = look(), v = w.length === 7 && must(w), nm = "가나다라마바사", A = v && v.map((j) => nm[j]).join(", "), no2 = v && w.map((x, j) => (x && !v.includes(j) ? nm[j] : "")).filter(Boolean).join(", "); if (!v || (lv === 1 ? k !== A : k !== `숨김 ${A}. 알 수 없음 ${no2}`)) no("집안 그림 글", w, k, A); }
      else if ((m = t.match(/^모르는 씨앗을 (\S+) 짝과/))) { const [A, y] = kidsOf(), M = K2(m[1]), v = [2, 1, 0].map((x) => [x, Math.abs(cross(x, M).yy / 4 - y / 20)]).sort((x, z) => x[1] - z[1]); if (A + y !== 20 || v[0][1] === v[1][1] || K2(k.split(".")[0]) !== v[0][0]) no("모르는 씨앗", t, A, y, k); }
      else if (/쪽지를 모두 몰라요/.test(t)) { const [A, y] = kidsOf(), o = cross(...couple(k)), v = P.GOALS.map((z) => [key3(cross(...z)), Math.abs(cross(...z).yy / 4 - y / 20)]).filter((z) => z[1] <= 0.1001).sort((x, z) => x[1] - z[1]); if (A + y !== 20 || v[0][0] !== key3(o)) no("부모 둘", A, y, k); }
      else if (!/(누구와 짝지어야|왜 알 수 없을까요|실험을 계획해요|어떻게 골라야)/.test(t)) no("못 읽은 문항", t);
    }
  }); } }
  { const T = sheets(0).labKeys; add(); if (!T[2][1].startsWith(must([1, 1, 1, 0, 1, 0, 1]).map((j) => "가나다라마바사"[j]).join(", ")) || !/3칸, 노랑 1칸/.test(T[0][1])) no("보고서 실험 답", T); }
}
