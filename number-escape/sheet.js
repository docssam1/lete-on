// 학습지: 단계 · 문항 수를 고르면 그 자리에서 새 문제로 짠다. 주소(lv·n·seed)가 같으면 같은 학습지가 나온다.
// 종이 틀은 paper.js · sheet.css(과학 탐구지와 같이 쓴다). 푸는 차례는 게임과 같다: 모두 더하기 → 똑같이 가르기 → 남는 상자 찾기 → 옮기기. 어려움은 차례를 스스로 쓴다.
import { CASES } from "./cases.js?v=6";
import { NAMES, LEVELS, problems, solve, rng } from "./gems.js?v=6";
import { page, card, bx, key, chunk } from "./paper.js?v=6";
import { GAMES, gameById, gameProblems } from "./games.js?v=6";
const q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), COUNTS = { mission: [3, 5, 7], game: [6, 14, 22] }, kindOf = (t) => (t === "mission" ? "mission" : "game");
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const t0 = ["split", "even", "more", "mission"].includes(q.get("t")) ? q.get("t") : "split";
const st = { t: t0, case: CASES[q.get("case")] ? q.get("case") : "book", lv: [0, 1, 2].includes(Number(q.get("lv"))) ? Number(q.get("lv")) : 0, n: COUNTS[kindOf(t0)].includes(Number(q.get("n"))) ? Number(q.get("n")) : COUNTS[kindOf(t0)][0], seed: Number(q.get("seed")) || (Math.random() * 1e6) | 0, key: q.get("key") !== "0" };
const C = () => CASES[st.case];
const radio = (name, list, cur) => `<div class="pick">${list.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${String(v) === String(cur) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
const opts = () => { $("#opts").innerHTML = `<fieldset><legend>학습지</legend>${radio("t", [...GAMES.map((g) => [g.id, g.name]), ["mission", "최소 횟수로 보석 옮기기"]], st.t).replace('class="pick"', 'class="pick is-list"')}</fieldset>${st.t === "mission" ? `<fieldset><legend>사건</legend>${radio("case", Object.values(CASES).map((c) => [c.id, c.mode]), st.case)}</fieldset>` : ""}<fieldset><legend>난이도</legend>${radio("lv", LEVELS.map((t, i) => [i, t]), st.lv)}</fieldset><fieldset><legend>문항 수</legend>${radio("n", COUNTS[kindOf(st.t)].map((c) => [c, `${c}문항`]), st.n)}</fieldset><fieldset><legend>정답지</legend>${radio("key", [["1", "함께 인쇄"], ["0", "빼기"]], st.key ? "1" : "0")}</fieldset><button type="button" class="btn" id="fresh">새 문제로 바꾸기</button>`; $("#fresh").onclick = () => { st.seed = (Math.random() * 1e6) | 0; draw(); }; };
const gem = (lv = st.lv) => `<img src="./assets/gem-${lv}.webp" alt="">`, box = (name, v = "") => `<span class="crate is-mini"><span class="pic"><img src="./assets/crate.webp" alt=""><b class="val">${v}</b></span>${name ? `<span class="name">${name}</span>` : ""}</span>`;
const crates = (b, lv) => { const wide = Math.max(...b) > 15; return `<div class="crates">${b.map((v, i) => `<div class="crate"><span class="pic"><img src="./assets/crate.webp" alt=""><span class="gemset is-${wide ? 10 : 5}" style="grid-template-rows:repeat(${Math.max(wide ? 5 : 3, Math.ceil(v / (wide ? 10 : 5)))},minmax(0,1fr))">${gem(lv).repeat(v)}</span></span><span class="name">${NAMES[i]} ${v}개</span></div>`).join("")}</div>`; };
const bond = (n) => { const w = n > 4 ? 232 : 200, bw = n > 5 ? 34 : n > 4 ? 40 : 44, x = (i) => bw / 2 + 3 + i * (w - bw - 6) / (n - 1), c = w / 2; return `<svg class="p-bond" viewBox="0 0 ${w} 92" aria-hidden="true"><g stroke="#0d0f12" stroke-width="1.8" fill="#fff">${Array.from({ length: n }, (_, i) => `<path d="M${c} 30L${x(i)} 58"/>`).join("")}<rect x="${c - 28}" y="2" width="56" height="32" rx="7"/>${Array.from({ length: n }, (_, i) => `<rect x="${x(i) - bw / 2}" y="56" width="${bw}" height="32" rx="7"/>`).join("")}</g></svg>`; };
const arrow = (back) => `<svg viewBox="0 0 60 22" aria-hidden="true"${back ? ' style="transform:scaleX(-1)"' : ""}><path d="M2 7h36V1l20 10-20 10v-6H2z" fill="#ffee00" stroke="#0d0f12" stroke-width="2" stroke-linejoin="round"/></svg>`;
const APP = "신나는 연산 방탈출", HAPPY = "./assets/ch-key-happy.webp";
const build = (k, first, rest, how, keys, perKey, keyCls) => { const total = 1 + rest.length + (st.key ? chunk(keys, perKey).length : 0), out = [page(k, { first: true, body: how + first, no: 1, total, seal: !rest.length })]; rest.forEach((r, i) => out.push(page(k, { body: r, no: i + 2, total, seal: i === rest.length - 1 }))); if (st.key) chunk(keys, perKey).forEach((x, i) => out.push(page(k, { title: `정답 ${k.title}`, body: `<ol class="ans ${keyCls}">${x.map((t, j) => `<li><b>${i * perKey + j + 1}</b>${t}</li>`).join("")}</ol>`, no: rest.length + 2 + i, total }))); $("#paper").innerHTML = out.join(""); };

/* 미션 학습지 */
const h4 = (n, t) => `<h4>${n ? `<b>${n}</b>` : ""}${t}</h4>`;
const question = (p, no) => { const N = p.boxes.length, moves = `${Array.from({ length: N }, (_, i) => `<div class="ln">${i + 1}번째 ${bx()}에서 ${bx()}로 ${bx()}개</div>`).join("")}<div class="ln">최소 ${bx()}번</div>`;
  const steps = st.lv === 2 ? `<div class="steps is-free"><section class="ask is-tall">차례대로 풀어 써 봐요. 모두 더하기, 똑같이 나누기, 남는 상자 찾기</section><section class="is-tall">${h4("", "옮기기")}${moves}</section></div>`
    : `<div class="steps"><section class="c1">${h4(1, "모두 더하기")}<div class="ln">${p.boxes.join(" + ")} = ${bx("")}개</div></section><section class="is-tall c2">${h4(3, "남는 상자 찾기")}${p.boxes.map((_, i) => `<div class="ln">${NAMES[i]} ${bx()}개 <span class="opt">남아요 / 모자라요</span></div>`).join("")}</section><section class="is-tall c3">${h4(4, "옮기기")}${moves}</section><section class="c1 r2">${h4(2, "똑같이 나누기")}${bond(N)}</section></div>`;
  return card(no, `상자 ${N}개의 보석을 똑같이 맞춰요. 가장 적게 옮기면 몇 번일까요?`, crates(p.boxes, st.lv) + steps, `is-m${N === 4 ? " is-four" : ""}`); };
function drawMission() {
  const list = problems(st.lv, st.n, st.seed); let no = 0; const one = (a) => `<ol class="qs is-one">${a.map((p) => question(p, ++no)).join("")}</ol>`;
  const how = key("옮기기만 하면 보석의 전체 개수는 변하지 않아요", `${crates(C().boxes, st.lv)}<ol>${(st.case === "story" ? ["모두 더하면 9 + 7 + 5 = 21개", "똑같이 나누면 한 상자에 7개", "A는 2개 남고 C는 2개 모자라요", "A에서 C로 2개, 최소 1번"] : ["모두 더하면 4 + 8 + 6 = 18개", "똑같이 나누면 한 상자에 6개", "A는 2개 모자라고 B는 2개 남아요", "B에서 A로 2개, 최소 1번"]).map((x, i) => `<li><b>${i + 1}</b>${x}</li>`).join("")}</ol>`, "is-crates");
  build({ app: APP, room: C().room, badge: `미션 1 ${C().mode}`, title: esc(C().title), sub: C().sub, pic: `./assets/${C().wide}.webp`, happy: HAPPY, foot: `${LEVELS[st.lv]} ${list.length}문항` }, one(list.slice(0, 1)), chunk(list.slice(1), 2).map(one), how,
    list.map((p) => { const s = solve(p.boxes); return `<strong class="k-min">최소 ${s.min}번</strong>${p.boxes.map((v, j) => `${NAMES[j]} ${v}개`).join(", ")}<small>${p.boxes.join(" + ")} = ${s.total}, 한 상자에 ${s.target}개. ${p.boxes.map((v, j) => `${NAMES[j]} ${v === s.target ? "딱 맞음" : v > s.target ? `${v - s.target}개 남음` : `${s.target - v}개 모자람`}`).join(", ")}.</small><small>${s.moves.map((m, j) => `${j + 1}번째 ${NAMES[m.from]}에서 ${NAMES[m.to]}로 ${m.n}개`).join(", ")}</small>`; }), 7, "");
  return `신나는 연산 방탈출 ${C().title} ${LEVELS[st.lv]}`;
}

/* 연산 게임 학습지: 게임 튜토리얼과 같은 차례로 빈칸을 채운다 */
const keyText = (p) => { const hi = Math.max(p.a, p.b), lo = Math.min(p.a, p.b), F = p.a > p.b ? "A" : "B", G = F === "A" ? "B" : "A"; return st.t === "split" ? `${p.total}개를 ${p.n}상자에 <strong>${p.each}개씩</strong>` : st.t === "even" ? `차이 ${hi} − ${lo} = ${p.diff}, <strong>${F}에서 ${G}로 ${p.half}개</strong>, 모두 ${p.same}개` : `${p.total} − ${p.k} = ${p.rest}, <strong>${NAMES[p.big]} ${p.high}개, ${NAMES[1 - p.big]} ${p.low}개</strong>`; };
const big = (n) => `<span class="big">${gem()}${n}개</span>`, heap = (n) => `<div class="heap" style="--c:${Math.min(10, n)};--g:${n > 40 ? 3 : n > 30 ? 3.4 : n > 20 ? 4.2 : 5}mm">${gem().repeat(n)}</div>`;
function gameItem(p, no) {
  const F = p.a > p.b ? "A" : "B", G = F === "A" ? "B" : "A", B = NAMES[p.big], S = NAMES[1 - p.big], easy = st.lv < 2;
  if (st.t === "split") return card(no, `보석 ${p.total}개를 상자 ${p.n}개에 똑같이 나눠요`, `${st.lv ? big(p.total) : heap(p.total)}<div class="row is-n${p.n}">${`<span class="tray"><img src="./assets/crate.webp" alt=""><b class="bx is-s"></b></span>`.repeat(p.n)}</div>`);
  if (st.t === "even") return card(no, `${F}에서 ${G}로 옮겨 두 상자를 같게 해요`, `<div class="row">${box("A", p.a)}<span class="go">${bx("")}${arrow(F === "B")}</span>${box("B", p.b)}</div>${easy ? `<div class="ln">차이 ${bx()} 그 절반 ${bx()} 이제 ${bx()}개씩</div>` : `<div class="ln">이제 두 상자 모두 ${bx()}개</div>`}`);
  return card(no, `${B}가 ${S}보다 ${p.k}개 더 많게 나눠요`, `<div class="row">${box("A")}${big(p.total)}${box("B")}</div>${easy ? `<div class="ln">${p.total} − ${p.k} = ${bx()} 둘로 똑같이 ${bx()}</div>` : ""}`);
}
const HOW = { split: ["한 바퀴에 상자 수만큼 써요. 몇 바퀴인지가 한 상자의 수예요", () => `<ol><li><b>1</b>보석 12개를 상자 3개에 하나씩 담아요</li><li><b>2</b>한 바퀴에 3개, 네 바퀴면 12개</li><li><b>3</b>네 바퀴니까 한 상자에 4개</li></ol>`, () => `<div class="row">${box("", 4).repeat(3)}</div>`, "보석을 똑같이 나눠 담아요"], even: ["차이의 절반만 옮기면 두 상자가 같아져요", () => `<ol><li><b>1</b>차이는 9 − 5 = 4</li><li><b>2</b>4의 절반은 2, B에서 A로 2개</li><li><b>3</b>5 + 2 = 7, 9 − 2 = 7</li></ol>`, () => `<div class="row">${box("A", 5)}<span class="go">${bx("", 2)}${arrow(true)}</span>${box("B", 9)}</div>`, "많은 쪽에서 적은 쪽으로 옮겨요"], more: ["더 많아야 할 만큼 먼저 빼고, 남은 것을 둘로 똑같이 나눠요", () => `<ol><li><b>1</b>14개를 A가 B보다 4개 더 많게</li><li><b>2</b>14 − 4 = 10, 둘로 나누면 5와 5</li><li><b>3</b>B는 5개, A는 5 + 4 = 9개</li></ol>`, () => `<div class="row">${box("A", 9)}${box("B", 5)}</div>`, "한 상자에 몇 개 더 많이 담아요"] };
function drawGame() {
  const g = gameById(st.t), list = gameProblems(st.t, st.lv, st.n, rng(st.seed)), [t, ol, pic, sub] = HOW[st.t]; let no = 0; const grid = (a, rows) => `<ol class="qs" style="grid-template-rows:repeat(${rows},minmax(0,1fr))">${a.map((p) => gameItem(p, ++no)).join("")}</ol>`;
  build({ app: APP, room: C().title, badge: LEVELS[st.lv], title: g.name, sub, pic: `./assets/wide-${st.t}.webp`, happy: HAPPY, foot: `${LEVELS[st.lv]} ${list.length}문항` }, grid(list.slice(0, 6), 3), chunk(list.slice(6), 8).map((a) => grid(a, 4)), key(t, pic() + ol(), "is-game"), list.map(keyText), 32, "is-col");
  return `신나는 연산 방탈출 ${g.name} ${LEVELS[st.lv]}`;
}
function draw() { document.title = st.t === "mission" ? drawMission() : drawGame(); fit(); try { history.replaceState(null, "", `?${new URLSearchParams({ t: st.t, case: st.case, lv: st.lv, n: st.n, seed: st.seed, key: st.key ? 1 : 0 })}`); } catch { /* 주소를 못 바꾸는 화면 */ } }
const fit = () => { const w = $("#paper").clientWidth; document.documentElement.style.setProperty("--fit", Math.min(1, w / 796).toFixed(3)); };
$("#opts").onchange = (e) => { const { name, value } = e.target; if (name === "t") { const k = kindOf(st.t); st.t = value; if (kindOf(value) !== k) st.n = COUNTS[kindOf(value)][0]; opts(); } else st[name] = name === "key" ? value === "1" : Number(value); draw(); };
$("#print").onclick = () => print();
addEventListener("resize", fit); opts(); draw();
