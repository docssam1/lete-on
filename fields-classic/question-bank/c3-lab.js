// 3과정 체험(원장 2026-11-30 「게임을 체험형으로 넣어도 되잖아 문제 푸는것이 아니라」).
// 연습 게임(숫자판)으로 받을 수 없는 답(π·대분수·비·식·좌표)을 가진 개념 꾸러미 22곳의 「해 보기」.
// 2과정 체험(c2-lab.js)과 같은 약속: 점수·단계·시간 없이 아이가 직접 끌고 바꿔 보고 결과만 본다. 「맞았다/틀렸다」를 띄우지 않는다.
// 주소: c3-lab.html?tool=c3-…  (덱 안에 넣을 때 &embed=1 — 머리줄을 뺀다). 덱 장은 course2-deck.js mountDeckLab이 c3- 도구를 이 파일로 연다.
// 그림 색은 워밍업 그림 색표, 화면 틀은 파란 결(c2-lab.css). 분수·제곱근은 math-markup.js(빗금 분수 금지).
import { frac, expr, part, powPart, mathText } from "./math-markup.js?v=20261129j";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const NS = "http://www.w3.org/2000/svg";
const R = Math.PI / 180;
const C = { red: "#e8503a", green: "#2f9e5f", blue: "#2f6fe0", purple: "#8e5bd8", orange: "#f39a1e", ink: "#222", soft: "#b9b2a2", grid: "#e6e1d4",
  redSoft: "#ffe1dc", greenSoft: "#dcf5e5", blueSoft: "#dde9ff", purpleSoft: "#ece0fb", orangeSoft: "#ffe9cc", paper: "#fffdf7" };
const f = (n) => (Math.round(n * 10) / 10).toString();
const el = (name, attrs = {}, parent) => {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
};
const textEl = (parent, x, y, value, { size = 15, weight = 700, fill = C.ink, anchor = "middle", halo = false } = {}) => {
  const t = el("text", { x: f(x), y: f(y), "text-anchor": anchor, "dominant-baseline": "central",
    style: `font-size:${size}px;font-weight:${weight};fill:${fill}${halo ? ";paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round" : ""}` }, parent);
  t.textContent = value;
  return t;
};
const line = (g, a, b, { color = C.ink, width = 2, dash = "" } = {}) => el("line", { x1: f(a.x), y1: f(a.y), x2: f(b.x), y2: f(b.y), stroke: color, "stroke-width": width, "stroke-linecap": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
const poly = (g, pts, { fill = "none", stroke = C.ink, width = 2, dash = "", opacity = 1 } = {}) => el("polygon", { points: pts.map((p) => `${f(p.x)},${f(p.y)}`).join(" "), fill, stroke, "stroke-width": width, "stroke-linejoin": "round", opacity, ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
const dot = (g, p, { r = 6, fill = C.red, stroke = "#fff" } = {}) => el("circle", { cx: f(p.x), cy: f(p.y), r, fill, stroke, "stroke-width": 2 }, g);
const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const lcm = (a, b) => a / gcd(a, b) * b;
const minus = (n) => (n < 0 ? `−${Math.abs(n)}` : String(n));
// 수 뒤 조사(읽는 소리 받침): 2·4·5·9로 끝나면 받침 없음, 0으로 끝나면 십·백·천 — 받침 있음
const batchim = (n) => { const d = Math.abs(n) % 10; return ![2, 4, 5, 9].includes(d); };
const imyeon = (n) => `${n}${batchim(n) ? "이면" : "면"}`;
const gwa = (n) => `${n}${batchim(n) ? "과" : "와"}`;
const won = (n) => `${Math.round(n).toLocaleString("ko-KR")}원`;
const say = (value) => { $("note").textContent = value; };

function svgBox(stage, w, h) {
  stage.innerHTML = "";
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, class: "lab-svg", role: "img", "aria-label": "체험 그림" });
  stage.appendChild(svg);
  return svg;
}
function svgPoint(svg, event) {
  const p = svg.createSVGPoint();
  p.x = event.clientX; p.y = event.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
}
// 끌 수 있는 손잡이(마우스·손가락·키보드 화살표). 다시 그릴 때마다 새로 붙이지 않도록 손잡이 층은 한 번만 만든다.
function draggable(svg, handle, { onMove, step = 6, getPos }) {
  let dragging = false;
  handle.setAttribute("tabindex", "0");
  handle.style.cursor = "grab";
  handle.addEventListener("pointerdown", (e) => { dragging = true; handle.setPointerCapture(e.pointerId); handle.style.cursor = "grabbing"; e.preventDefault(); });
  handle.addEventListener("pointermove", (e) => { if (dragging) onMove(svgPoint(svg, e)); });
  const stop = () => { dragging = false; handle.style.cursor = "grab"; };
  handle.addEventListener("pointerup", stop);
  handle.addEventListener("pointercancel", stop);
  handle.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    const p = getPos();
    onMove({ x: p.x + d[0], y: p.y + d[1] });
  });
}
const handleAt = (g, p, color) => {
  const h = el("g", { class: "lab-handle" }, g);
  el("circle", { r: 18, fill: "transparent" }, h);
  el("circle", { r: 9, fill: color, stroke: "#fff", "stroke-width": 3 }, h);
  h.setAttribute("transform", `translate(${f(p.x)} ${f(p.y)})`);
  return h;
};
const moveHandle = (h, p) => h.setAttribute("transform", `translate(${f(p.x)} ${f(p.y)})`);

// 아래 조작 칸: 고르기(seg) · 밀대(range) · −/+ (step) · 체크(check) · 단추(button) + 결과 칸(readout)
function panel(specs, st, onChange) {
  const box = $("controls");
  box.innerHTML = "";
  const sync = {};
  for (const s of specs) {
    if (s.seg) {
      const g = document.createElement("div");
      g.className = "lab-seg"; g.setAttribute("role", "group"); g.setAttribute("aria-label", s.label || "고르기");
      const buttons = s.items.map(([v, l]) => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = l;
        b.addEventListener("click", () => { st[s.seg] = v; sync[s.seg](); onChange(s.seg); });
        g.appendChild(b);
        return [v, b];
      });
      sync[s.seg] = () => buttons.forEach(([v, b]) => b.setAttribute("aria-pressed", String(st[s.seg] === v)));
      box.appendChild(g);
    } else if (s.range) {
      const wrap = document.createElement("label");
      wrap.className = "lab-range";
      const fmt = s.fmt || ((v) => String(v));
      wrap.innerHTML = `<span>${s.label} <b></b></span><input type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}">`;
      const input = wrap.querySelector("input"), out = wrap.querySelector("b");
      input.addEventListener("input", () => { st[s.range] = Number(input.value); out.textContent = fmt(st[s.range]); onChange(s.range); });
      sync[s.range] = () => { input.value = st[s.range]; out.textContent = fmt(st[s.range]); };
      box.appendChild(wrap);
    } else if (s.step) {
      const wrap = document.createElement("span");
      wrap.className = "lab-step";
      wrap.innerHTML = `<span>${s.label}</span><button type="button" aria-label="${s.label} 줄이기">−</button><b></b><button type="button" aria-label="${s.label} 늘리기">+</button>`;
      const [down, up] = wrap.querySelectorAll("button"), out = wrap.querySelector("b");
      const bump = (d) => { const v = Math.min(s.max, Math.max(s.min, st[s.step] + d)); if (v === st[s.step]) return; st[s.step] = v; sync[s.step](); onChange(s.step); };
      down.addEventListener("click", () => bump(-1));
      up.addEventListener("click", () => bump(1));
      sync[s.step] = () => { out.textContent = st[s.step]; down.disabled = st[s.step] <= s.min; up.disabled = st[s.step] >= s.max; };
      box.appendChild(wrap);
    } else if (s.check) {
      const wrap = document.createElement("label");
      wrap.className = "lab-check";
      wrap.innerHTML = `<input type="checkbox"> ${s.label}`;
      const input = wrap.querySelector("input");
      input.addEventListener("change", () => { st[s.check] = input.checked; onChange(s.check); });
      sync[s.check] = () => { input.checked = !!st[s.check]; };
      box.appendChild(wrap);
    } else if (s.button) {
      const b = document.createElement("button");
      b.type = "button"; b.className = `lab-btn${s.primary ? " primary" : ""}`; b.textContent = s.label;
      b.addEventListener("click", s.onClick);
      box.appendChild(b);
    }
  }
  const out = document.createElement("div");
  out.id = "readout"; out.className = "lab-readout"; out.setAttribute("aria-live", "polite");
  box.appendChild(out);
  Object.values(sync).forEach((fn) => fn());
  return { sync: (key) => (key ? sync[key]?.() : Object.values(sync).forEach((fn) => fn())), show: (html) => { out.innerHTML = html; } };
}
const row = (label, value) => `<span>${label}</span><b>${value}</b>`;

// 0 → 1 움직임(움직임 줄이기면 바로 끝)
function animate(ms, onT, done) {
  if (reduce) { onT(1); done?.(); return () => {}; }
  let start = null, alive = true;
  const tick = (now) => {
    if (!alive) return;
    if (start === null) start = now;
    const t = Math.min(1, (now - start) / ms);
    onT(t);
    if (t < 1) requestAnimationFrame(tick); else done?.();
  };
  requestAnimationFrame(tick);
  return () => { alive = false; };
}

// 모눈(좌표평면): 한 칸 u px, 원점 (ox, oy)
function grid(g, { min, max, ymin = min, ymax = max, ox, oy, u, axes = true, labels = true }) {
  for (let i = min; i <= max; i++) line(g, { x: ox + i * u, y: oy - ymax * u }, { x: ox + i * u, y: oy - ymin * u }, { color: C.grid, width: 1 });
  for (let j = ymin; j <= ymax; j++) line(g, { x: ox + min * u, y: oy - j * u }, { x: ox + max * u, y: oy - j * u }, { color: C.grid, width: 1 });
  if (!axes) return;
  line(g, { x: ox + min * u, y: oy }, { x: ox + max * u + 10, y: oy }, { color: C.ink, width: 1.6 });
  line(g, { x: ox, y: oy - ymin * u }, { x: ox, y: oy - ymax * u - 10 }, { color: C.ink, width: 1.6 });
  textEl(g, ox + max * u + 18, oy, "x", { size: 15, weight: 600 });
  textEl(g, ox, oy - ymax * u - 20, "y", { size: 15, weight: 600 });
  if (!labels) return;
  for (let i = min; i <= max; i++) if (i && i % 2 === 0) textEl(g, ox + i * u, oy + 14, minus(i), { size: 11, weight: 500, fill: "#7a7466" });
  for (let j = ymin; j <= ymax; j++) if (j && j % 2 === 0) textEl(g, ox - 14, oy - j * u, minus(j), { size: 11, weight: 500, fill: "#7a7466" });
  textEl(g, ox - 10, oy + 12, "O", { size: 12, weight: 600, fill: "#7a7466" });
}

// 꼭짓점 v에서 두 점 쪽 사이(작은 쪽) 각 호
function angleArc(g, v, p1, p2, r, color) {
  const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
  let d = Math.atan2(p2.y - v.y, p2.x - v.x) - a1;
  while (d <= -Math.PI) d += 2 * Math.PI;
  while (d > Math.PI) d -= 2 * Math.PI;
  const s = { x: v.x + r * Math.cos(a1), y: v.y + r * Math.sin(a1) }, e = { x: v.x + r * Math.cos(a1 + d), y: v.y + r * Math.sin(a1 + d) };
  el("path", { d: `M${f(v.x)} ${f(v.y)} L${f(s.x)} ${f(s.y)} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${f(e.x)} ${f(e.y)} Z`, fill: color, opacity: 0.35, stroke: color, "stroke-width": 1.5 }, g);
}

// ── 1. 삼각형이 하나로 정해질까(G1 합동 조건) ──────────────────────────
function triangleTool(stage) {
  const svg = svgBox(stage, 640, 340);
  const g = el("g", {}, svg);
  const st = { mode: "sss", a: 8, b: 6, c: 7, B: 60, C: 50 };
  const SPECS = {
    sss: [{ range: "a", label: "변 BC", min: 3, max: 12 }, { range: "b", label: "변 CA", min: 2, max: 12 }, { range: "c", label: "변 AB", min: 2, max: 12 }],
    sas: [{ range: "a", label: "변 BC", min: 3, max: 12 }, { range: "c", label: "변 AB", min: 2, max: 12 }, { range: "B", label: "각 B", min: 20, max: 150, step: 5, fmt: (v) => `${v}°` }],
    asa: [{ range: "a", label: "변 BC", min: 3, max: 12 }, { range: "B", label: "각 B", min: 20, max: 140, step: 5, fmt: (v) => `${v}°` }, { range: "C", label: "각 C", min: 20, max: 140, step: 5, fmt: (v) => `${v}°` }],
    ssa: [{ range: "a", label: "변 BC", min: 3, max: 12 }, { range: "B", label: "각 B", min: 20, max: 140, step: 5, fmt: (v) => `${v}°` }, { range: "b", label: "변 CA", min: 2, max: 12 }],
  };
  const NAMES = { sss: "세 변", sas: "두 변과 그 끼인각", asa: "한 변과 그 양 끝 각", ssa: "두 변과 끼인각이 아닌 각" };
  let ui;
  const build = () => {
    ui = panel([{ seg: "mode", label: "주어진 것", items: [["sss", "세 변"], ["sas", "두 변 · 끼인각"], ["asa", "한 변 · 양 끝 각"], ["ssa", "두 변 · 다른 각"]] }, ...SPECS[st.mode]], st, (k) => { if (k === "mode") build(); draw(); });
  };
  function solve() {
    const { a, b, c } = st, B = st.B * R, Cg = st.C * R;
    if (st.mode === "sss") {
      const x = (c * c - b * b + a * a) / (2 * a), y2 = c * c - x * x;
      return y2 > 0.01 ? [{ x, y: Math.sqrt(y2) }] : [];
    }
    if (st.mode === "sas") return [{ x: c * Math.cos(B), y: c * Math.sin(B) }];
    if (st.mode === "asa") {
      if (st.B + st.C >= 180) return [];
      const ab = a * Math.sin(Cg) / Math.sin(B + Cg);
      return [{ x: ab * Math.cos(B), y: ab * Math.sin(B) }];
    }
    const disc = b * b - a * a * Math.sin(B) ** 2;
    if (disc < -1e-9) return [];
    const ts = disc < 1e-6 ? [a * Math.cos(B)] : [a * Math.cos(B) + Math.sqrt(disc), a * Math.cos(B) - Math.sqrt(disc)];
    return ts.filter((t) => t > 0.05).map((t) => ({ x: t * Math.cos(B), y: t * Math.sin(B) }));
  }
  function draw() {
    clear(g);
    const As = solve();
    const pts = [{ x: 0, y: 0 }, { x: st.a, y: 0 }, ...As];
    const minx = Math.min(...pts.map((p) => p.x)), maxx = Math.max(...pts.map((p) => p.x)), maxy = Math.max(1, ...pts.map((p) => p.y));
    const U = Math.min(22, 560 / Math.max(1, maxx - minx), 270 / maxy);
    let ox = 200;
    if (ox + minx * U < 40 || ox + maxx * U > 600) ox = 320 - (minx + maxx) / 2 * U;
    const baseY = Math.min(316, 170 + (maxy * U) / 2);   // 그림을 위아래 가운데로
    const P = (p) => ({ x: ox + p.x * U, y: baseY - p.y * U });
    const Bp = P({ x: 0, y: 0 }), Cp = P({ x: st.a, y: 0 });
    // 도와주는 선: 컴퍼스로 그을 원·반직선
    if (st.mode === "sss") {
      el("circle", { cx: f(Bp.x), cy: f(Bp.y), r: f(st.c * U), fill: "none", stroke: C.green, "stroke-width": 1.4, "stroke-dasharray": "5 6", opacity: 0.7 }, g);
      el("circle", { cx: f(Cp.x), cy: f(Cp.y), r: f(st.b * U), fill: "none", stroke: C.blue, "stroke-width": 1.4, "stroke-dasharray": "5 6", opacity: 0.7 }, g);
    }
    if (st.mode === "ssa") {
      el("circle", { cx: f(Cp.x), cy: f(Cp.y), r: f(st.b * U), fill: "none", stroke: C.blue, "stroke-width": 1.4, "stroke-dasharray": "5 6", opacity: 0.7 }, g);
      line(g, Bp, { x: Bp.x + 700 * Math.cos(-st.B * R), y: Bp.y + 700 * Math.sin(-st.B * R) }, { color: C.soft, width: 1.4, dash: "4 6" });
    }
    if (st.mode === "asa") {
      line(g, Bp, { x: Bp.x + 900 * Math.cos(-st.B * R), y: Bp.y + 900 * Math.sin(-st.B * R) }, { color: C.soft, width: 1.4, dash: "4 6" });
      line(g, Cp, { x: Cp.x - 900 * Math.cos(-st.C * R), y: Cp.y + 900 * Math.sin(-st.C * R) }, { color: C.soft, width: 1.4, dash: "4 6" });
    }
    As.forEach((A, i) => {
      const Ap = P(A);
      poly(g, [Ap, Bp, Cp], i === 0 ? { fill: C.blueSoft, stroke: C.blue, width: 2.5 } : { fill: C.orangeSoft, stroke: C.orange, width: 2.5, dash: "8 6", opacity: 0.9 });
      textEl(g, Ap.x, Ap.y - 16, i === 0 ? "A" : "A′", { size: 17, fill: i === 0 ? C.blue : C.orange, halo: true });
    });
    const A0 = As[0] ? P(As[0]) : null;
    // 주어진 것은 빨갛게
    line(g, Bp, Cp, { color: C.red, width: 4.5 });
    if (A0) {
      if (["sss", "sas"].includes(st.mode)) line(g, Bp, A0, { color: C.red, width: 4.5 });
      if (["sss", "ssa"].includes(st.mode)) As.forEach((A) => line(g, Cp, P(A), { color: C.red, width: 4.5 }));
      if (st.mode !== "sss") angleArc(g, Bp, Cp, A0, 30, C.red);
      if (st.mode === "asa") angleArc(g, Cp, Bp, A0, 30, C.red);
    } else if (st.mode !== "sss") angleArc(g, Bp, Cp, { x: Bp.x + Math.cos(-st.B * R), y: Bp.y + Math.sin(-st.B * R) }, 30, C.red);
    textEl(g, Bp.x - 14, Bp.y + 14, "B", { size: 17 });
    textEl(g, Cp.x + 14, Cp.y + 14, "C", { size: 17 });
    const verdict = As.length === 1 ? "삼각형이 <strong>하나로</strong> 정해져요."
      : As.length === 2 ? "삼각형이 <strong>두 개</strong> 생겨요(파란 것과 주황 것). 이 셋으로는 하나로 정해지지 않아요."
      : "이 길이·각으로는 삼각형이 <strong>만들어지지 않아요</strong>.";
    ui.show(row(`주어진 것: ${NAMES[st.mode]}`, verdict) + (st.mode === "sss" && !As.length ? `<span>짧은 두 변을 더한 길이가 가장 긴 변보다 길어야 두 원이 만나요.</span>` : "")
      + (st.mode === "ssa" && As.length === 2 ? `<span>C를 중심으로 한 원이 B에서 나간 반직선과 두 번 만나서예요.</span>` : ""));
  }
  build(); draw();
  say("주어진 것을 고르고 밀대를 움직여 봐요. 빨간 것이 주어진 변과 각이에요. 삼각형이 하나로만 그려지는지, 두 개가 되는지 살펴봐요.");
}

// ── 2. 곡선 넓이 — 잘라 옮기고 빼기(G2) ───────────────────────────────
function curvedTool(stage) {
  const svg = svgBox(stage, 640, 380);
  const g = el("g", {}, svg);
  const st = { mode: "move", t: 0, leaf: "one" };
  let stop = () => {};
  let ui;
  const build = () => {
    const common = [{ seg: "mode", label: "모양 고르기", items: [["move", "혹 옮기기"], ["leaf", "잎 모양"]] }];
    ui = panel(st.mode === "move"
      ? [...common, { range: "t", label: "옮기기", min: 0, max: 100, fmt: (v) => `${v}%` }, { button: "go", label: "옮겨 보기", primary: true, onClick: () => { stop(); const from = st.t >= 100 ? 0 : st.t; stop = animate(1400, (k) => { st.t = Math.round(from + (100 - from) * k); ui.sync("t"); draw(); }); } }]
      : [...common, { seg: "leaf", label: "단계", items: [["one", "① 부채꼴 하나"], ["two", "② 부채꼴 둘"], ["leaf", "③ 정사각형 빼기"]] }],
    st, (k) => { if (k === "mode") { stop(); build(); } draw(); });
  };
  function draw() {
    clear(g);
    if (st.mode === "move") {
      const x0 = 220, y0 = 100, s = 200, r = 100, dy = (st.t / 100) * s;
      for (let i = 0; i <= 10; i++) { line(g, { x: x0 + i * 20, y: y0 }, { x: x0 + i * 20, y: y0 + s }, { color: C.grid, width: 1 }); line(g, { x: x0, y: y0 + i * 20 }, { x: x0 + s, y: y0 + i * 20 }, { color: C.grid, width: 1 }); }
      el("path", { d: `M${x0} ${y0} L${x0 + s} ${y0} L${x0 + s} ${y0 + s} A${r} ${r} 0 0 0 ${x0} ${y0 + s} Z`, fill: C.blueSoft, stroke: C.blue, "stroke-width": 2.5, opacity: 0.9 }, g);
      el("path", { d: `M${x0} ${y0 + s} A${r} ${r} 0 0 0 ${x0 + s} ${y0 + s}`, fill: "none", stroke: C.blue, "stroke-width": 1.5, "stroke-dasharray": "5 5" }, g);
      el("path", { d: `M${x0} ${f(y0 + dy)} A${r} ${r} 0 0 1 ${x0 + s} ${f(y0 + dy)} Z`, fill: C.orangeSoft, stroke: C.orange, "stroke-width": 2.5, opacity: 0.92 }, g);
      textEl(g, x0 + s / 2, y0 - 50 + dy, "혹", { size: 16, fill: C.orange, halo: true });
      if (st.t < 100) textEl(g, x0 + s / 2, y0 + s - 40, "홈", { size: 16, fill: C.blue, halo: true });
      textEl(g, x0 + s / 2, y0 + s + 26, "한 변 10칸", { size: 14, weight: 600, fill: "#666" });
      ui.show(st.t >= 100
        ? row("주황 혹이 파란 홈을 빈틈없이 채웠어요.", "넓이 = 정사각형 = 10 × 10 = 100칸") + `<span>곡선 부분을 잘라 옮겼을 뿐이라 넓이는 처음과 같아요.</span>`
        : row("위로 튀어나온 혹과 아래로 들어간 홈은 크기가 같은 반원이에요.", `옮긴 만큼 ${st.t}%`) + `<span>혹을 아래로 옮겨 보면 어떤 모양이 될까요?</span>`);
    } else {
      const x0 = 210, y0 = 60, s = 240;
      const q1 = `M${x0} ${y0 + s} L${x0 + s} ${y0 + s} A${s} ${s} 0 0 0 ${x0} ${y0} Z`;
      const q2 = `M${x0 + s} ${y0} L${x0} ${y0} A${s} ${s} 0 0 0 ${x0 + s} ${y0 + s} Z`;
      const leaf = `M${x0} ${y0} A${s} ${s} 0 0 1 ${x0 + s} ${y0 + s} A${s} ${s} 0 0 1 ${x0} ${y0} Z`;
      if (st.leaf === "leaf") el("rect", { x: x0, y: y0, width: s, height: s, fill: "#f4f1ea", stroke: C.soft, "stroke-width": 1.5, "stroke-dasharray": "6 5" }, g);
      if (st.leaf !== "leaf") el("path", { d: q1, fill: C.blue, opacity: 0.28, stroke: C.blue, "stroke-width": 2.5 }, g);
      if (st.leaf === "two") el("path", { d: q2, fill: C.orange, opacity: 0.28, stroke: C.orange, "stroke-width": 2.5 }, g);
      if (st.leaf !== "one") el("path", { d: leaf, fill: st.leaf === "leaf" ? C.purple : "none", opacity: st.leaf === "leaf" ? 0.55 : 1, stroke: C.purple, "stroke-width": 3, "stroke-dasharray": st.leaf === "two" ? "7 5" : "" }, g);
      el("rect", { x: x0, y: y0, width: s, height: s, fill: "none", stroke: C.ink, "stroke-width": 2 }, g);
      textEl(g, x0 + s / 2, y0 + s + 22, "한 변 10칸", { size: 14, weight: 600, fill: "#666" });
      const lines = {
        one: [row("사분원(부채꼴) 하나", mathText("10 × 10 × π ÷ 4 = 25π")), "<span>정사각형의 한 꼭짓점을 중심으로 그린 원의 4분의 1이에요.</span>"],
        two: [row("부채꼴 둘을 겹쳐 놓으면", mathText("25π + 25π = 50π")), "<span>정사각형을 다 덮고, 가운데 잎 모양은 두 번 덮여요.</span>"],
        leaf: [row("두 번 덮인 곳만 남기려면 정사각형을 한 번 빼요", mathText("잎 = 50π − 100")), "<span>잎 = 부채꼴 + 부채꼴 − 정사각형</span>"],
      };
      ui.show(lines[st.leaf].join(""));
    }
  }
  build(); draw();
  say("곡선으로 둘러싸인 넓이는 잘라 옮기거나, 아는 도형을 더하고 빼서 구해요. 위에서 모양을 고르고 움직여 봐요.");
}

// ── 3. 다면체 — 꼭짓점 − 모서리 + 면(G3) ──────────────────────────────
function polyhedronTool(stage) {
  const svg = svgBox(stage, 640, 380);
  const g = el("g", {}, svg);
  const st = { kind: "prism", n: 5, rot: 0 };
  const ui = panel([
    { seg: "kind", label: "입체 고르기", items: [["prism", "각기둥"], ["pyramid", "각뿔"], ["frustum", "각뿔대"]] },
    { step: "n", label: "밑면의 변", min: 3, max: 10 },
    { range: "rot", label: "돌리기", min: 0, max: 360, step: 5, fmt: (v) => `${v}°` },
  ], st, () => draw());
  const k = 0.32, cx = 320;
  function draw() {
    clear(g);
    const n = st.n, off = (st.rot - 90) * R + Math.PI / n;
    const ring = (rad, y) => Array.from({ length: n }, (_, i) => { const th = off + (2 * Math.PI * i) / n; return { x: cx + rad * Math.cos(th), y: y + rad * k * Math.sin(th), d: Math.sin(th) }; });
    const bottom = ring(150, 300);
    const top = st.kind === "prism" ? ring(150, 110) : st.kind === "frustum" ? ring(72, 140) : null;
    const apex = { x: cx, y: 60 };
    const face = (i) => Math.sin(off + (2 * Math.PI * (i + 0.5)) / n) > (st.kind === "pyramid" ? -0.35 : 0);
    const front = (on) => (on ? { color: C.ink, width: 2.6 } : { color: C.soft, width: 1.6, dash: "6 6" });
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, prev = (i - 1 + n) % n;
      line(g, bottom[i], bottom[j], front(face(i)));
      if (top) { line(g, top[i], top[j], front(true)); line(g, bottom[i], top[i], front(face(i) || face(prev))); }
      else line(g, bottom[i], apex, front(face(i) || face(prev)));
    }
    const verts = [...bottom, ...(top || [apex])];
    verts.forEach((p) => dot(g, p, { r: 5.5, fill: p.d !== undefined && p.d < -0.1 && !(top && top.includes(p)) ? "#f3b2a7" : C.red }));
    const V = st.kind === "pyramid" ? n + 1 : 2 * n, E = st.kind === "pyramid" ? 2 * n : 3 * n, F = st.kind === "pyramid" ? n + 1 : n + 2;
    const name = `${["", "", "", "삼", "사", "오", "육", "칠", "팔", "구", "십"][n]}${{ prism: "각기둥", pyramid: "각뿔", frustum: "각뿔대" }[st.kind]}`;
    ui.show(row(name, `꼭짓점 ${V}개 · 모서리 ${E}개 · 면 ${F}개`)
      + `<span>꼭짓점 − 모서리 + 면 = ${V} − ${E} + ${F} = <strong>${V - E + F}</strong></span>`
      + `<span>${st.kind === "pyramid" ? `밑면 ${n}개의 꼭짓점 + 꼭대기 1개 · 밑면의 변 ${n}개 + 옆 모서리 ${n}개 · 옆면 ${n}개 + 밑면 1개` : `위아래 ${n}개씩 꼭짓점 · 위아래 변 ${n}개씩 + 옆 모서리 ${n}개 · 옆면 ${n}개 + 밑면 2개`}</span>`);
  }
  draw();
  say("밑면의 변의 수를 바꾸고 돌려 보면서 꼭짓점(빨간 점)·모서리·면을 세어 봐요. 점선은 뒤에 숨은 모서리예요.");
}

// ── 4. 회전체와 단면(G3) ─────────────────────────────────────────────
function revolutionTool(stage) {
  const svg = svgBox(stage, 640, 430);
  const g = el("g", {}, svg);
  const st = { shape: "rect", phi: 0, cut: "none", h: 50 };
  const cx = 320, cy = 220, k = 0.28;
  const semi = Array.from({ length: 31 }, (_, i) => { const t = (i * 6) * R; return { r: 105 * Math.sin(t), y: cy - 105 * Math.cos(t) }; });
  const SHAPES = {
    rect: { name: "원기둥", ga: "이", from: "직사각형", pts: [{ r: 0, y: cy - 100 }, { r: 90, y: cy - 100 }, { r: 90, y: cy + 100 }, { r: 0, y: cy + 100 }], rings: [1, 2] },
    tri: { name: "원뿔", ga: "이", from: "직각삼각형", pts: [{ r: 0, y: cy - 120 }, { r: 100, y: cy + 100 }, { r: 0, y: cy + 100 }], rings: [1] },
    semi: { name: "구", ga: "가", from: "반원", pts: semi, rings: [8, 15, 22] },
    trap: { name: "원뿔대", ga: "가", from: "사다리꼴", pts: [{ r: 0, y: cy - 90 }, { r: 55, y: cy - 90 }, { r: 110, y: cy + 90 }, { r: 0, y: cy + 90 }], rings: [1, 2] },
  };
  let stop = () => {};
  const ui = panel([
    { seg: "shape", label: "돌릴 도형", items: [["rect", "직사각형"], ["tri", "직각삼각형"], ["semi", "반원"], ["trap", "사다리꼴"]] },
    { range: "phi", label: "돌리기", min: 0, max: 360, step: 5, fmt: (v) => `${v}°` },
    { button: "spin", label: "한 바퀴 돌리기", primary: true, onClick: () => { stop(); st.cut = "none"; ui.sync("cut"); stop = animate(2200, (t) => { st.phi = Math.round(360 * t); ui.sync("phi"); draw(); }); } },
    { seg: "cut", label: "자르기", items: [["none", "자르지 않기"], ["axis", "축을 품게"], ["across", "축에 수직으로"]] },
    { range: "h", label: "자르는 높이", min: 5, max: 95, fmt: (v) => `${v}%` },
  ], st, (key) => { if (key === "shape" || key === "cut") { stop(); if (st.cut !== "none") { st.phi = 360; ui.sync("phi"); } } if (key === "phi" && st.cut !== "none") { st.cut = "none"; ui.sync("cut"); } draw(); });
  const rAt = (pts, y) => {
    let best = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if ((y - a.y) * (y - b.y) > 0 || a.y === b.y) continue;
      best = Math.max(best, a.r + (b.r - a.r) * (y - a.y) / (b.y - a.y));
    }
    return best;
  };
  function draw() {
    clear(g);
    const S = SHAPES[st.shape], phi = st.phi * R;
    const ys = S.pts.map((p) => p.y), yTop = Math.min(...ys), yBot = Math.max(...ys);
    line(g, { x: cx, y: 24 }, { x: cx, y: 410 }, { color: C.ink, width: 1.4, dash: "10 6" });
    textEl(g, cx + 6, 24, "회전축", { size: 13, weight: 600, anchor: "start", fill: "#666" });
    const at = (p, a) => ({ x: cx + p.r * Math.cos(a), y: p.y + p.r * k * Math.sin(a) });
    const ringIdx = S.rings;
    // 지나간 자리(고리)
    for (const i of ringIdx) {
      const p = S.pts[i];
      if (p.r <= 0) continue;
      const steps = Math.max(2, Math.round(st.phi / 4));
      const pathPts = Array.from({ length: steps + 1 }, (_, s) => at(p, (phi * s) / steps));
      for (let s = 1; s < pathPts.length; s++) {
        const a = (phi * (s - 0.5)) / steps;
        line(g, pathPts[s - 1], pathPts[s], Math.sin(a) < 0 ? { color: C.blue, width: 1.4, dash: "3 4" } : { color: C.blue, width: 2 });
      }
    }
    if (st.phi >= 360) {   // 다 돌면 반대쪽 테두리도
      for (const sgn of [-1, 1]) for (let i = 0; i < S.pts.length - 1; i++) if (S.pts[i].r > 0 || S.pts[i + 1].r > 0) line(g, { x: cx + sgn * S.pts[i].r, y: S.pts[i].y }, { x: cx + sgn * S.pts[i + 1].r, y: S.pts[i + 1].y }, { color: C.blue, width: 2.4 });
      if (st.shape === "semi") el("circle", { cx, cy, r: 105, fill: C.blueSoft, opacity: 0.35, stroke: C.blue, "stroke-width": 2.4 }, g);
    }
    // 자른 면
    if (st.cut === "axis") {
      poly(g, [...S.pts.map((p) => ({ x: cx + p.r, y: p.y })), ...S.pts.slice().reverse().map((p) => ({ x: cx - p.r, y: p.y }))], { fill: C.purpleSoft, stroke: C.purple, width: 3, opacity: 0.9 });
    }
    if (st.cut === "across") {
      const y = yTop + (yBot - yTop) * (st.h / 100), r = rAt(S.pts, y);
      el("ellipse", { cx, cy: f(y), rx: f(Math.max(r, 0.5)), ry: f(Math.max(r * k, 0.5)), fill: C.purpleSoft, stroke: C.purple, "stroke-width": 3, opacity: 0.95 }, g);
      line(g, { x: cx - 190, y: y + 30 }, { x: cx + 190, y: y - 30 }, { color: C.purple, width: 1.2, dash: "6 5" });
    }
    // 처음 도형(0°)과 지금 돌아간 도형
    poly(g, S.pts.map((p) => ({ x: cx + p.r, y: p.y })), { fill: st.phi ? "none" : C.orangeSoft, stroke: C.orange, width: st.phi ? 1.4 : 2.6, dash: st.phi ? "5 5" : "" });
    if (st.phi && st.phi < 360) poly(g, S.pts.map((p) => at(p, phi)), { fill: C.orangeSoft, stroke: C.orange, width: 2.6, opacity: 0.9 });
    const cutText = st.cut === "axis" ? `<span>축을 품게 자르면 ${S.from}을 축에 대고 양쪽으로 붙인 모양 — 넓이는 ${S.from}의 2배예요.</span>`
      : st.cut === "across" ? "<span>축에 수직으로 자르면 어디서 잘라도 단면은 원이에요. 높이에 따라 원의 크기만 달라져요.</span>" : "";
    ui.show(row(`${S.from}을 축으로 ${st.phi}° 돌렸어요`, st.phi >= 360 ? `${S.name}${S.ga} 생겨요` : "다 돌리면 어떤 입체가 될까요?") + cutText);
  }
  draw();
  say("도형을 고르고 회전축을 따라 돌려 봐요. 다 돌린 뒤 「자르기」로 단면 모양도 살펴봐요.");
}

// ── 5. 피타고라스와 특수한 직각삼각형(G3) ──────────────────────────────
function pythagorasTool(stage) {
  const svg = svgBox(stage, 600, 500);
  const g = el("g", {}, svg), hg = el("g", {}, svg);
  const st = { mode: "free", a: 4, b: 3, k: 2 };
  const U = 26, Cp = { x: 200, y: 328 };
  const ui = panel([
    { seg: "mode", label: "삼각형 고르기", items: [["free", "직접 바꾸기"], ["t30", "30° · 60° · 90°"], ["t45", "45° · 45° · 90°"]] },
    { range: "k", label: "짧은 변", min: 1, max: 4 },
  ], st, () => draw());
  const hA = handleAt(hg, { x: 0, y: 0 }, C.green), hB = handleAt(hg, { x: 0, y: 0 }, C.blue);
  draggable(svg, hA, { getPos: () => ({ x: Cp.x, y: Cp.y - st.b * U }), step: U, onMove: (p) => { st.b = Math.max(1, Math.min(6, Math.round((Cp.y - p.y) / U))); draw(); } });
  draggable(svg, hB, { getPos: () => ({ x: Cp.x + st.a * U, y: Cp.y }), step: U, onMove: (p) => { st.a = Math.max(1, Math.min(6, Math.round((p.x - Cp.x) / U))); draw(); } });
  const sq = (p, q, color, soft, label) => {   // 선분 pq 바깥쪽 정사각형
    const d = { x: q.x - p.x, y: q.y - p.y }, n = { x: -d.y, y: d.x };
    poly(g, [p, q, { x: q.x + n.x, y: q.y + n.y }, { x: p.x + n.x, y: p.y + n.y }], { fill: soft, stroke: color, width: 2, opacity: 0.85 });
    textEl(g, (p.x + q.x) / 2 + n.x / 2, (p.y + q.y) / 2 + n.y / 2, label, { size: 18, fill: color, halo: true });
  };
  const rootText = (s) => {
    const r = Math.round(Math.sqrt(s));
    if (r * r === s) return `${r}`;
    let fct = 1;
    for (let i = 2; i * i <= s; i++) if (s % (i * i) === 0) fct = i;
    return fct > 1 ? `√${s} = ${fct}√${s / (fct * fct)}` : `√${s}`;
  };
  function draw() {
    clear(g);
    const free = st.mode === "free";
    hA.style.display = hB.style.display = free ? "" : "none";
    let a, b;
    if (free) { a = st.a; b = st.b; }
    else if (st.mode === "t30") { a = st.k * 2.2; b = st.k * 2.2 * Math.sqrt(3); }
    else { a = st.k * 3; b = st.k * 3; }
    const S = free ? U : 20;
    const A = { x: Cp.x, y: Cp.y - b * S }, B = { x: Cp.x + a * S, y: Cp.y };
    if (free) {
      sq(Cp, B, C.blue, C.blueSoft, `${st.a * st.a}`);   // 아래
      sq(A, Cp, C.green, C.greenSoft, `${st.b * st.b}`);  // 왼쪽
      sq(B, A, C.purple, C.purpleSoft, `${st.a * st.a + st.b * st.b}`);
      for (let i = 1; i < st.a; i++) line(g, { x: Cp.x + i * U, y: Cp.y }, { x: Cp.x + i * U, y: Cp.y + st.a * U }, { color: "#fff", width: 1.2 });
      for (let i = 1; i < st.a; i++) line(g, { x: Cp.x, y: Cp.y + i * U }, { x: B.x, y: Cp.y + i * U }, { color: "#fff", width: 1.2 });
      for (let i = 1; i < st.b; i++) line(g, { x: Cp.x - i * U, y: A.y }, { x: Cp.x - i * U, y: Cp.y }, { color: "#fff", width: 1.2 });
      for (let i = 1; i < st.b; i++) line(g, { x: Cp.x - st.b * U, y: A.y + i * U }, { x: Cp.x, y: A.y + i * U }, { color: "#fff", width: 1.2 });
    } else if (st.mode === "t30") {
      poly(g, [A, Cp, { x: Cp.x - a * S, y: Cp.y }], { fill: "none", stroke: C.soft, width: 1.6, dash: "6 5" });
      textEl(g, Cp.x - a * S / 2, Cp.y + 20, "반으로 접은 정삼각형", { size: 13, weight: 600, fill: "#7a7466" });
    } else {
      poly(g, [A, Cp, B, { x: B.x, y: A.y }], { fill: "none", stroke: C.soft, width: 1.6, dash: "6 5" });
      textEl(g, B.x + 8, A.y - 10, "대각선으로 자른 정사각형", { size: 13, weight: 600, fill: "#7a7466", anchor: "end" });
    }
    poly(g, [A, B, Cp], { fill: free ? "#fff" : C.orangeSoft, stroke: C.ink, width: 2.6 });
    el("path", { d: `M${Cp.x + 14} ${Cp.y} L${Cp.x + 14} ${Cp.y - 14} L${Cp.x} ${Cp.y - 14}`, fill: "none", stroke: C.ink, "stroke-width": 1.6 }, g);
    if (free) {
      moveHandle(hA, A); moveHandle(hB, B);
      const s = st.a * st.a + st.b * st.b;
      ui.show(row(mathText(`${st.a}² + ${st.b}² = ${st.a * st.a} + ${st.b * st.b} = ${s}`), mathText(`빗변 × 빗변 = ${s} → 빗변 = ${rootText(s)}`))
        + `<span>초록·파랑 손잡이를 끌어 두 변을 바꿔 봐요. 두 작은 정사각형 넓이를 더하면 늘 빗변 위 정사각형 넓이와 같아요.</span>`);
    } else if (st.mode === "t30") {
      angleArc(g, B, A, Cp, 26, C.red); angleArc(g, A, B, Cp, 34, C.blue);
      textEl(g, B.x - 42, B.y - 14, "60°", { size: 13, fill: C.red, halo: true }); textEl(g, A.x + 14, A.y + 50, "30°", { size: 13, fill: C.blue, halo: true });
      const kk = st.k === 1 ? "" : st.k;
      textEl(g, (Cp.x + B.x) / 2, Cp.y + 20, `${st.k}`, { size: 16, fill: C.ink, halo: true });
      textEl(g, Cp.x - 16, (A.y + Cp.y) / 2, `${kk}√3`, { size: 16, anchor: "end", halo: true });
      textEl(g, (A.x + B.x) / 2 + 22, (A.y + B.y) / 2, `${2 * st.k}`, { size: 16, halo: true });
      ui.show(row("세 변의 비", mathText("1 : √3 : 2")) + `<span>${mathText(`짧은 변이 ${imyeon(st.k)} 긴 변 ${kk}√3, 빗변 ${2 * st.k} — 빗변은 늘 짧은 변의 2배예요.`)}</span>`);
    } else {
      angleArc(g, B, A, Cp, 26, C.red); angleArc(g, A, B, Cp, 26, C.red);
      const kk = st.k === 1 ? "" : st.k;
      textEl(g, (Cp.x + B.x) / 2, Cp.y + 20, `${st.k}`, { size: 16, halo: true });
      textEl(g, Cp.x - 16, (A.y + Cp.y) / 2, `${st.k}`, { size: 16, anchor: "end", halo: true });
      textEl(g, (A.x + B.x) / 2 + 22, (A.y + B.y) / 2 + 6, `${kk}√2`, { size: 16, halo: true });
      ui.show(row("세 변의 비", mathText("1 : 1 : √2")) + `<span>${mathText(`두 변이 ${imyeon(st.k)} 빗변 ${kk}√2 — 정사각형의 대각선이에요.`)}</span>`);
    }
  }
  draw();
  say("직각삼각형의 세 변 위에 정사각형을 붙여 넓이를 견주어 봐요. 위에서 특수한 직각삼각형도 골라 볼 수 있어요.");
}

// ── 6. 접어 옮겨 가장 짧은 길(G4 선대칭) ───────────────────────────────
function reflectTool(stage) {
  const svg = svgBox(stage, 640, 400);
  const g = el("g", {}, svg), hg = el("g", {}, svg);
  const Y = 250, U = 40;
  const st = { A: { x: 130, y: 110 }, B: { x: 500, y: 170 }, px: 300, fold: false };
  const ui = panel([
    { check: "fold", label: "B를 강 건너로 접어 보기" },
    { button: "short", label: "가장 짧은 곳으로", primary: true, onClick: () => { const from = st.px, to = best(); animate(900, (t) => { st.px = from + (to - from) * t; draw(); }); } },
  ], st, () => draw());
  const best = () => { const Bp = { x: st.B.x, y: 2 * Y - st.B.y }; return st.A.x + (Bp.x - st.A.x) * (Y - st.A.y) / (Bp.y - st.A.y); };
  const hA = handleAt(hg, st.A, C.green), hB = handleAt(hg, st.B, C.blue), hP = handleAt(hg, { x: st.px, y: Y }, C.red);
  const keep = (p) => ({ x: Math.max(40, Math.min(600, p.x)), y: Math.max(40, Math.min(Y - 30, p.y)) });
  draggable(svg, hA, { getPos: () => st.A, onMove: (p) => { st.A = keep(p); draw(); } });
  draggable(svg, hB, { getPos: () => st.B, onMove: (p) => { st.B = keep(p); draw(); } });
  draggable(svg, hP, { getPos: () => ({ x: st.px, y: Y }), onMove: (p) => { st.px = Math.max(30, Math.min(610, p.x)); draw(); } });
  const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y) / U;
  function draw() {
    clear(g);
    el("rect", { x: 0, y: Y, width: 640, height: 150, fill: "#e4f0fb" }, g);
    line(g, { x: 0, y: Y }, { x: 640, y: Y }, { color: C.blue, width: 2.4 });
    textEl(g, 600, Y + 22, "강가", { size: 14, weight: 600, fill: C.blue });
    const P = { x: st.px, y: Y }, Bp = { x: st.B.x, y: 2 * Y - st.B.y }, bx = best(), Q = { x: bx, y: Y };
    if (st.fold) {
      line(g, st.B, Bp, { color: C.soft, width: 1.4, dash: "4 5" });
      line(g, st.A, Bp, { color: C.green, width: 2, dash: "8 6" });
      line(g, P, Bp, { color: C.red, width: 2, dash: "4 5" });
      dot(g, Bp, { r: 7, fill: "#fff", stroke: C.blue });
      textEl(g, Bp.x + 18, Bp.y, "B′", { size: 16, fill: C.blue });
      dot(g, Q, { r: 4, fill: C.green });
    }
    line(g, st.A, P, { color: C.red, width: 3.2 }); line(g, P, st.B, { color: C.red, width: 3.2 });
    moveHandle(hA, st.A); moveHandle(hB, st.B); moveHandle(hP, P);
    textEl(g, st.A.x, st.A.y - 22, "A", { size: 17, fill: C.green }); textEl(g, st.B.x, st.B.y - 22, "B", { size: 17, fill: C.blue }); textEl(g, P.x, P.y + 24, "P", { size: 17, fill: C.red });
    const now = dist(st.A, P) + dist(P, st.B), least = dist(st.A, Bp);
    ui.show(row("A → 강가의 P → B", `지금 길이 약 ${now.toFixed(1)}칸`)
      + (st.fold ? `<span>B를 강가에 접어 옮긴 B′까지 재도 P → B와 P → B′은 같은 길이예요. 그래서 A와 B′을 곧게 이은 곳에서 가장 짧아요: 약 ${least.toFixed(1)}칸</span>`
        : "<span>빨간 P를 끌어 길이가 가장 짧아지는 곳을 찾아봐요.</span>"));
  }
  draw();
  say("A에서 강가에 들렀다가 B로 가요. 강가의 어느 곳에 들러야 가장 짧을까요? P를 끌어 보고, B를 강 건너로 접어 봐요.");
}

// ── 7. 연비와 비로 나누기(A1 · A3) ─────────────────────────────────────
function ratioTool(stage, init = "chain") {
  const svg = svgBox(stage, 640, 300);
  const g = el("g", {}, svg);
  const st = { mode: init, a: 2, b: 3, c: 4, d: 5, match: false, p: 2, q: 3, r: 0, kk: 6 };
  let ui;
  const build = () => {
    const head = [{ seg: "mode", label: "해 볼 것", items: [["chain", "연비 만들기"], ["split", "비로 나누기"]] }];
    ui = panel(st.mode === "chain"
      ? [...head, { step: "a", label: "가", min: 1, max: 9 }, { step: "b", label: ": 나", min: 1, max: 9 }, { step: "c", label: "나 :", min: 1, max: 9 }, { step: "d", label: "다", min: 1, max: 9 },
        { button: "m", label: "나의 칸을 같게 맞추기", primary: true, onClick: () => { st.match = !st.match; draw(); } }]
      : [...head, { step: "p", label: "가", min: 1, max: 9 }, { step: "q", label: ": 나", min: 1, max: 9 }, { step: "r", label: ": 다", min: 0, max: 9 }, { range: "kk", label: "한 칸의 크기", min: 1, max: 20 }],
    st, (key) => { if (key === "mode") build(); if ("abcd".includes(key)) st.match = false; draw(); });
  };
  const bar = (x, y, w, h, parts, color, soft, label, count) => {
    el("rect", { x: f(x), y: f(y), width: f(w), height: h, rx: 4, fill: soft, stroke: color, "stroke-width": 2 }, g);
    if (w / parts >= 4) for (let i = 1; i < parts; i++) line(g, { x: x + (w * i) / parts, y }, { x: x + (w * i) / parts, y: y + h }, { color, width: 1 });
    textEl(g, x - 14, y + h / 2, label, { size: 17, fill: color, anchor: "end" });
    textEl(g, x + w + 10, y + h / 2, count, { size: 15, anchor: "start", fill: color });
  };
  function draw() {
    clear(g);
    if (st.mode === "chain") {
      const { a, b, c, d } = st, L = lcm(b, c);
      const lens = [a / b, 1, d / c], W = Math.min(220, 440 / Math.max(...lens)), x = 90;
      const A = (a / b) * W, Cc = (d / c) * W;
      const ua = st.match ? (a * L) / b : a, ub = st.match ? L : b, uc = st.match ? (d * L) / c : d;
      bar(x, 40, A, 40, ua, C.red, C.redSoft, "가", `${ua}칸`);
      // 나: 위는 가 : 나에서 나눈 칸, 아래는 나 : 다에서 나눈 칸
      el("rect", { x, y: 120, width: f(W), height: 50, rx: 4, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 }, g);
      const top = st.match ? L : b, bot = st.match ? L : c;
      for (let i = 1; i < top; i++) line(g, { x: x + (W * i) / top, y: 120 }, { x: x + (W * i) / top, y: 145 }, { color: C.red, width: 1.4 });
      for (let i = 1; i < bot; i++) line(g, { x: x + (W * i) / bot, y: 145 }, { x: x + (W * i) / bot, y: 170 }, { color: C.blue, width: 1.4 });
      line(g, { x, y: 145 }, { x: x + W, y: 145 }, { color: C.green, width: 1, dash: "3 3" });
      textEl(g, x - 14, 145, "나", { size: 17, fill: C.green, anchor: "end" });
      textEl(g, x + W + 10, 132, `${top}칸`, { size: 14, anchor: "start", fill: C.red });
      textEl(g, x + W + 10, 158, `${bot}칸`, { size: 14, anchor: "start", fill: C.blue });
      bar(x, 210, Cc, 40, uc, C.blue, C.blueSoft, "다", `${uc}칸`);
      const gg = gcd(gcd(ua, ub), uc);
      ui.show(st.match
        ? row(`나를 ${gwa(b)} ${c}의 최소공배수 ${L}칸으로 다시 나누면`, `가 : 나 : 다 = ${ua} : ${ub} : ${uc}`) + (gg > 1 ? `<span>더 간단히 하면 ${ua / gg} : ${ub / gg} : ${uc / gg}</span>` : "<span>나의 칸이 같아져서 세 양을 한 줄로 이을 수 있어요.</span>")
        : row(`가 : 나 = ${a} : ${b}, 나 : 다 = ${c} : ${d}`, `같은 나인데 위는 ${b}칸, 아래는 ${c}칸으로 나뉘어 있어요`) + "<span>나의 칸을 같게 맞춰 봐요.</span>");
    } else {
      const parts = [[st.p, C.red, C.redSoft, "가"], [st.q, C.green, C.greenSoft, "나"], [st.r, C.blue, C.blueSoft, "다"]].filter((p) => p[0] > 0);
      const n = parts.reduce((s, p) => s + p[0], 0), total = n * st.kk, W = 480, u = W / n;
      let x = 80;
      textEl(g, 80, 60, `전체 ${total}`, { size: 17, anchor: "start" });
      for (const [cnt, color, soft, name] of parts) {
        el("rect", { x: f(x), y: 90, width: f(cnt * u), height: 60, fill: soft, stroke: color, "stroke-width": 2 }, g);
        for (let i = 1; i < cnt; i++) line(g, { x: x + i * u, y: 90 }, { x: x + i * u, y: 150 }, { color, width: 1 });
        textEl(g, x + (cnt * u) / 2, 120, name, { size: 17, fill: color, halo: true });
        textEl(g, x + (cnt * u) / 2, 176, `${cnt * st.kk}`, { size: 16, fill: color });
        x += cnt * u;
      }
      textEl(g, 80 + u / 2, 220, `한 칸 ${st.kk}`, { size: 14, weight: 600, fill: "#666" });
      line(g, { x: 80, y: 205 }, { x: 80 + u, y: 205 }, { color: "#666", width: 1.4 });
      const names = parts.map((p) => p[3]).join(" : "), ratio = parts.map((p) => p[0]).join(" : ");
      ui.show(row(`${names} = ${ratio} → 전체를 ${n}칸으로 나눠요`, `한 칸 = ${total} ÷ ${n} = ${st.kk}`) + `<span>${parts.map((p) => `${p[3]} = ${p[0]} × ${st.kk} = ${p[0] * st.kk}`).join(" · ")}</span>`);
    }
  }
  build(); draw();
  say(st.mode === "chain" ? "가 : 나와 나 : 다를 하나로 이어 봐요. 가운데 있는 나를 같은 칸으로 다시 나누면 돼요." : "전체를 비에 맞춰 나눠 봐요. 비의 수를 모두 더한 만큼 칸을 만들면 한 칸의 크기가 보여요.");
}

// ── 8. 최소공배수로 다시 만나기(A2) ───────────────────────────────────
function lcmTool(stage) {
  const svg = svgBox(stage, 640, 260);
  const g = el("g", {}, svg);
  const st = { p: 6, q: 8, t: 0 };
  const ui = panel([
    { step: "p", label: "빨간 불 (분마다)", min: 2, max: 15 },
    { step: "q", label: "파란 불 (분마다)", min: 2, max: 15 },
    { range: "t", label: "시각", min: 0, max: 120, fmt: (v) => `${v}분` },
  ], st, () => draw());
  function draw() {
    clear(g);
    const L = lcm(st.p, st.q), T = Math.min(120, Math.max(60, Math.ceil((2 * L) / 10) * 10)), x0 = 50, W = 560, X = (m) => x0 + (W * m) / T;
    line(g, { x: x0, y: 130 }, { x: x0 + W, y: 130 }, { color: C.ink, width: 1.6 });
    for (let m = 0; m <= T; m += 10) { line(g, { x: X(m), y: 124 }, { x: X(m), y: 136 }, { color: C.ink, width: 1.2 }); textEl(g, X(m), 150, `${m}`, { size: 11, weight: 500, fill: "#7a7466" }); }
    textEl(g, x0 + W, 168, "분", { size: 12, weight: 600, fill: "#7a7466" });
    for (let m = 0; m <= T; m += L) { line(g, { x: X(m), y: 50 }, { x: X(m), y: 210 }, { color: C.green, width: 3, dash: "6 5" }); textEl(g, X(m), 226, `${m}분`, { size: 13, fill: C.green }); }
    for (let m = 0; m <= T; m += st.p) dot(g, { x: X(m), y: 80 }, { r: 8, fill: C.red });
    for (let m = 0; m <= T; m += st.q) dot(g, { x: X(m), y: 180 }, { r: 8, fill: C.blue });
    textEl(g, 14, 80, "빨강", { size: 12, anchor: "start", fill: C.red }); textEl(g, 14, 180, "파랑", { size: 12, anchor: "start", fill: C.blue });
    const t = Math.min(st.t, T);
    line(g, { x: X(t), y: 40 }, { x: X(t), y: 214 }, { color: C.orange, width: 2.4 });
    const onR = t % st.p === 0, onB = t % st.q === 0;
    ui.show(row(`빨강은 ${st.p}분마다, 파랑은 ${st.q}분마다 켜져요`, `함께 켜지는 때: 0분, ${L}분, ${2 * L}분 … (${L}분마다)`)
      + `<span>${gwa(st.p)} ${st.q}의 공배수일 때만 함께 켜지고, 가장 작은 것이 최소공배수 ${L}예요.${L > T ? "" : ""}</span>`
      + `<span>${t}분: ${onR && onB ? "둘이 함께 켜져요" : onR ? "빨강만 켜져요" : onB ? "파랑만 켜져요" : "둘 다 꺼져 있어요"}</span>`);
  }
  draw();
  say("두 불이 켜지는 간격을 바꿔 보고, 초록 점선(함께 켜지는 때)이 몇 분마다 나오는지 살펴봐요.");
}

// ── 9. 일의 양 — 전체를 최소공배수 칸으로(A3) ──────────────────────────
function workTool(stage) {
  const svg = svgBox(stage, 640, 340);
  const g = el("g", {}, svg);
  const st = { a: 6, b: 3, who: "both", day: 0 };
  let ui;
  const need = () => { const L = lcm(st.a, st.b), per = st.who === "a" ? L / st.a : st.who === "b" ? L / st.b : L / st.a + L / st.b; return Math.ceil(L / per); };
  const build = () => {
    ui = panel([
      { step: "a", label: "가 혼자 (일)", min: 2, max: 12 },
      { step: "b", label: "나 혼자 (일)", min: 2, max: 12 },
      { seg: "who", label: "누가 할까", items: [["a", "가 혼자"], ["b", "나 혼자"], ["both", "함께"]] },
      { range: "day", label: "지난 날", min: 0, max: 12, fmt: (v) => `${v}일` },
    ], st, () => { st.day = Math.min(st.day, need()); ui.sync("day"); draw(); });
  };
  function draw() {
    clear(g);
    const L = lcm(st.a, st.b), ga = L / st.a, gb = L / st.b;
    const per = st.who === "a" ? ga : st.who === "b" ? gb : ga + gb;
    const cols = Math.min(12, L), rows = Math.ceil(L / cols), s = Math.min(36, 520 / cols, 240 / rows), x0 = 320 - (cols * s) / 2, y0 = 30;
    const done = Math.min(L, per * st.day);
    for (let i = 0; i < L; i++) {
      const x = x0 + (i % cols) * s, y = y0 + Math.floor(i / cols) * s;
      const dayNo = Math.floor(i / per), inDay = i - dayNo * per;
      let fill = "#fff";
      if (i < done) fill = st.who === "both" ? (inDay < ga ? C.redSoft : C.blueSoft) : st.who === "a" ? C.redSoft : C.blueSoft;
      el("rect", { x: f(x + 1), y: f(y + 1), width: f(s - 2), height: f(s - 2), rx: 3, fill, stroke: i < done ? (dayNo % 2 ? C.purple : C.ink) : C.grid, "stroke-width": i < done ? 1.4 : 1 }, g);
    }
    textEl(g, 320, y0 + rows * s + 24, `전체 일 = ${L}칸 (${gwa(st.a)} ${st.b}의 최소공배수)`, { size: 14, weight: 600, fill: "#555" });
    const days = L / per, whole = Math.floor(days), left = L - whole * per;
    ui.show(row(`가는 하루에 ${L} ÷ ${st.a} = ${ga}칸, 나는 ${L} ÷ ${st.b} = ${gb}칸`, `${st.who === "both" ? `함께 하면 하루에 ${ga} + ${gb} = ${per}칸` : `하루에 ${per}칸`}`)
      + `<span>${left ? `${whole}일 하면 ${left}칸이 남아 하루를 더 해야 끝나요.` : `${L} ÷ ${per} = ${whole}일이면 끝나요.`}</span>`
      + `<span>${st.day}일 동안 ${done}칸 했어요${done >= L ? " — 다 했어요." : ""}</span>`);
  }
  build(); draw();
  say("전체 일을 두 사람이 걸리는 날수의 최소공배수만큼 칸으로 나누면, 하루에 하는 양을 칸으로 셀 수 있어요. 날을 넘겨 칸이 차는 것을 봐요.");
}

// ── 10. 나누어 주기 — 남고 모자라고(A2) ───────────────────────────────
function shareTool(stage) {
  const svg = svgBox(stage, 640, 270);
  const g = el("g", {}, svg);
  const st = { kids: 6, candy: 32, p: 4, q: 6, plan: "p", hide: false };
  const ui = panel([
    { range: "kids", label: "아이 수", min: 2, max: 10 },
    { range: "candy", label: "사탕 수", min: 6, max: 80 },
    { step: "p", label: "적게 줄 때 (개씩)", min: 1, max: 9 },
    { step: "q", label: "많이 줄 때 (개씩)", min: 2, max: 10 },
    { seg: "plan", label: "나누는 방법", items: [["p", "적게 주기"], ["q", "많이 주기"]] },
    { check: "hide", label: "아이 수를 x로 가리기" },
  ], st, () => { if (st.q <= st.p) { st.q = st.p + 1; ui.sync("q"); } draw(); });
  function draw() {
    clear(g);
    const each = st.plan === "p" ? st.p : st.q, give = st.kids * each, rest = st.candy - give;
    const w = 560 / st.kids, s = Math.min(14, (w - 16) / 2);
    for (let i = 0; i < st.kids; i++) {
      const cx = 40 + w * i + w / 2;
      el("circle", { cx: f(cx), cy: 40, r: 16, fill: C.orangeSoft, stroke: C.orange, "stroke-width": 2 }, g);
      textEl(g, cx, 40, st.hide ? "?" : `${i + 1}`, { size: 13, fill: C.orange });
      for (let j = 0; j < each; j++) {
        const have = i * each + j < st.candy;
        el("rect", { x: f(cx - s - 1 + (j % 2) * (s + 2)), y: f(68 + Math.floor(j / 2) * (s + 2)), width: f(s), height: f(s), rx: 3, fill: have ? C.red : "#fff", stroke: have ? C.red : C.red, "stroke-dasharray": have ? "" : "3 2", "stroke-width": 1.4 }, g);
      }
    }
    const ry = 68 + Math.ceil(each / 2) * (s + 2) + 36;
    if (rest > 0) {
      textEl(g, 40, ry, `남는 사탕 ${rest}개`, { size: 15, anchor: "start", fill: C.green });
      for (let j = 0; j < Math.min(rest, 36); j++) el("rect", { x: 170 + j * 12, y: ry - 5, width: 10, height: 10, rx: 2, fill: C.green }, g);
    } else if (rest < 0) textEl(g, 40, ry, `모자란 사탕 ${-rest}개 (점선 칸)`, { size: 15, anchor: "start", fill: C.red });
    else textEl(g, 40, ry, "남지도 모자라지도 않아요", { size: 15, anchor: "start", fill: C.ink });
    const n = st.hide ? "x" : st.kids;
    const msg = (e) => { const r = st.candy - st.kids * e; return r > 0 ? `${r}개 남아요` : r < 0 ? `${-r}개 모자라요` : "딱 맞아요"; };
    const rp = st.candy - st.kids * st.p, rq = st.candy - st.kids * st.q;
    ui.show(row(`사탕 ${st.candy}개를 ${st.hide ? "x" : st.kids}명에게`, `${st.p}개씩 주면 ${msg(st.p)} · ${st.q}개씩 주면 ${msg(st.q)}`)
      + `<span>사탕 수를 두 가지로 쓸 수 있어요: ${st.p} × ${n} ${rp >= 0 ? "+" : "−"} ${Math.abs(rp)} = ${st.q} × ${n} ${rq >= 0 ? "+" : "−"} ${Math.abs(rq)}</span>`
      + `<span>한 명에게 ${st.q - st.p}개씩 더 주는 데 든 사탕 = ${st.kids * (st.q - st.p)}개 = (${st.q - st.p}개 × 아이 수)</span>`);
  }
  draw();
  say("사탕을 적게 주는 방법과 많이 주는 방법으로 나눠 봐요. 같은 사탕 수를 두 가지 식으로 쓸 수 있어요.");
}

// ── 11. 원가 · 정가 · 판매가(A3) ───────────────────────────────────────
function priceTool(stage) {
  const svg = svgBox(stage, 640, 300);
  const g = el("g", {}, svg);
  const st = { cost: 10000, up: 30, off: 20 };
  const ui = panel([
    { range: "cost", label: "원가", min: 1000, max: 20000, step: 1000, fmt: won },
    { range: "up", label: "이익 붙이기", min: 0, max: 100, step: 5, fmt: (v) => `${v}%` },
    { range: "off", label: "할인", min: 0, max: 60, step: 5, fmt: (v) => `${v}%` },
  ], st, () => draw());
  function draw() {
    clear(g);
    const list = st.cost * (1 + st.up / 100), sale = list * (1 - st.off / 100), max = Math.max(list, st.cost), W = 420 / max, x0 = 120;
    const rows = [["원가", st.cost, C.soft, "#f1eee6"], ["정가", list, C.blue, C.blueSoft], ["판매가", sale, C.green, C.greenSoft]];
    rows.forEach(([name, v, color, soft], i) => {
      const y = 40 + i * 80;
      el("rect", { x: x0, y, width: f(v * W), height: 44, rx: 5, fill: soft, stroke: color, "stroke-width": 2 }, g);
      textEl(g, x0 - 14, y + 22, name, { size: 16, anchor: "end" });
      textEl(g, x0 + v * W + 10, y + 22, won(v), { size: 15, anchor: "start", fill: color === C.soft ? "#555" : color });
    });
    line(g, { x: x0 + st.cost * W, y: 30 }, { x: x0 + st.cost * W, y: 270 }, { color: C.ink, width: 1.4, dash: "5 5" });
    const gain = sale - st.cost;
    ui.show(row(`정가 = 원가 × (1 + ${st.up}%) = ${won(list)}`, `판매가 = 정가 × (1 − ${st.off}%) = ${won(sale)}`)
      + `<span>${gain > 0 ? `판매가가 원가보다 ${won(gain)} 많아요 → 이익` : gain < 0 ? `판매가가 원가보다 ${won(-gain)} 적어요 → 손해` : "판매가가 원가와 같아요 → 이익도 손해도 없어요"}</span>`
      + (st.up === st.off && st.up ? `<span>${st.up}% 올렸다가 ${st.off}% 깎아도 원가로 돌아오지 않아요 — 깎을 때는 더 커진 정가를 기준으로 하니까요.</span>` : ""));
  }
  draw();
  say("원가에 이익을 붙여 정가를 매기고, 정가에서 할인해 판매가를 정해요. 밀대를 움직여 막대 길이를 견주어 봐요.");
}

// ── 12. 평균속력(A3) ────────────────────────────────────────────────
function speedTool(stage) {
  const svg = svgBox(stage, 640, 280);
  const g = el("g", {}, svg);
  const SPEEDS = [2, 3, 4, 6, 8, 12];
  const st = { v1: 6, v2: 3, t: 0 };
  let stop = () => {};
  const ui = panel([
    { seg: "v1", label: "갈 때 빠르기", items: SPEEDS.map((v) => [v, `갈 때 ${v}`]) },
    { seg: "v2", label: "올 때 빠르기", items: SPEEDS.map((v) => [v, `올 때 ${v}`]) },
    { button: "go", label: "다녀와 보기", primary: true, onClick: () => { stop(); stop = animate(3200, (t) => { st.t = t; draw(); }); } },
  ], st, () => { stop(); st.t = 0; draw(); });
  function draw() {
    clear(g);
    const d = 12, t1 = (60 * d) / st.v1, t2 = (60 * d) / st.v2, tot = t1 + t2, x0 = 60, W = 520;
    line(g, { x: x0, y: 80 }, { x: x0 + W, y: 80 }, { color: "#8a8270", width: 10 });
    line(g, { x: x0, y: 80 }, { x: x0 + W, y: 80 }, { color: "#fff", width: 1.4, dash: "12 10" });
    textEl(g, x0, 108, "집", { size: 14 }); textEl(g, x0 + W, 108, `${d}km 떨어진 곳`, { size: 14 });
    const now = st.t * tot, pos = now <= t1 ? now / t1 : 1 - (now - t1) / t2;
    el("rect", { x: f(x0 + pos * W - 16), y: 62, width: 32, height: 20, rx: 6, fill: now <= t1 ? C.red : C.blue }, g);
    // 시간 막대
    const sc = W / tot;
    el("rect", { x: x0, y: 160, width: f(t1 * sc), height: 34, fill: C.redSoft, stroke: C.red, "stroke-width": 2 }, g);
    el("rect", { x: f(x0 + t1 * sc), y: 160, width: f(t2 * sc), height: 34, fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 }, g);
    textEl(g, x0 + (t1 * sc) / 2, 177, `갈 때 ${t1}분`, { size: 13, fill: C.red, halo: true });
    textEl(g, x0 + t1 * sc + (t2 * sc) / 2, 177, `올 때 ${t2}분`, { size: 13, fill: C.blue, halo: true });
    line(g, { x: x0 + now * sc, y: 150 }, { x: x0 + now * sc, y: 204 }, { color: C.orange, width: 2.4 });
    textEl(g, x0, 226, `걸린 시간 ${Math.round(now)}분`, { size: 14, anchor: "start", fill: "#555" });
    const avg = (2 * d * 60) / tot, mid = (st.v1 + st.v2) / 2;
    const avgTxt = Number.isInteger(avg) ? `${avg}` : `약 ${avg.toFixed(1)}`;
    ui.show(row(`평균속력 = 전체 거리 ÷ 전체 시간 = ${2 * d}km ÷ ${tot}분`, `시속 ${avgTxt}km`)
      + `<span>두 빠르기의 가운데 값은 시속 ${mid}km${st.v1 === st.v2 ? "로 평균속력과 같아요." : `예요. 평균속력이 더 느린 까닭은 느린 쪽으로 더 오래(시간 막대가 더 길게) 달렸기 때문이에요.`}</span>`);
  }
  draw();
  say("갈 때와 올 때 빠르기를 다르게 골라 다녀와 봐요. 시간 막대를 보면 어느 쪽에 더 오래 머무는지 보여요.");
}

// ── 13. 기차가 다리·터널을 지나기(A3) ─────────────────────────────────
function trainTool(stage) {
  const svg = svgBox(stage, 640, 260);
  const g = el("g", {}, svg);
  const st = { mode: "bridge", L: 100, B: 300, s: 0 };
  let ui, stop = () => {};
  const build = () => {
    ui = panel([
      { seg: "mode", label: "지나갈 곳", items: [["bridge", "다리 건너기"], ["tunnel", "터널에 숨기"]] },
      { range: "L", label: "기차 길이", min: 50, max: 200, step: 10, fmt: (v) => `${v}m` },
      { range: "B", label: st.mode === "bridge" ? "다리 길이" : "터널 길이", min: 220, max: 500, step: 10, fmt: (v) => `${v}m` },
      { range: "s", label: "앞머리가 간 거리", min: 0, max: 700, step: 5, fmt: (v) => `${v}m` },
      { button: "go", label: "달려 보기", primary: true, onClick: () => { stop(); stop = animate(3600, (t) => { st.s = Math.round((st.L + st.B) * t); ui.sync("s"); draw(); }); } },
    ], st, (k) => { if (k === "mode") build(); stop(); draw(); });
  };
  function draw() {
    clear(g);
    st.s = Math.min(st.s, st.L + st.B);
    const total = st.B + 2 * st.L, sc = 580 / total, x0 = 30, bx = x0 + st.L * sc, bw = st.B * sc, y = 120;
    if (st.mode === "bridge") {
      el("rect", { x: f(bx), y: y + 22, width: f(bw), height: 14, fill: "#a7845a" }, g);
      for (let i = 0; i <= 4; i++) line(g, { x: bx + (bw * i) / 4, y: y + 36 }, { x: bx + (bw * i) / 4, y: y + 80 }, { color: "#a7845a", width: 5 });
      el("rect", { x: x0, y: y + 22, width: f(st.L * sc), height: 6, fill: "#8a8270" }, g);
      el("rect", { x: f(bx + bw), y: y + 22, width: f(st.L * sc), height: 6, fill: "#8a8270" }, g);
    } else {
      el("rect", { x: x0, y: y + 22, width: 580, height: 6, fill: "#8a8270" }, g);
    }
    const front = bx + st.s * sc, tail = front - st.L * sc;
    el("rect", { x: f(tail), y: y - 8, width: f(st.L * sc), height: 30, rx: 8, fill: C.blue }, g);
    for (let wx = tail + 10; wx < front - 10; wx += 22) el("rect", { x: f(wx), y: y - 2, width: 12, height: 10, rx: 2, fill: "#dfeaff" }, g);
    if (st.mode === "tunnel") el("path", { d: `M${f(bx)} ${y + 22} L${f(bx)} ${y - 36} Q${f(bx + bw / 2)} ${y - 70} ${f(bx + bw)} ${y - 36} L${f(bx + bw)} ${y + 22} Z`, fill: "#7a6f5d", opacity: 0.88 }, g);
    line(g, { x: bx, y: y + 60 }, { x: bx + bw, y: y + 60 }, { color: C.ink, width: 1.4 });
    textEl(g, bx + bw / 2, y + 76, `${st.mode === "bridge" ? "다리" : "터널"} ${st.B}m`, { size: 13, weight: 600, fill: "#555" });
    // 앞머리가 간 거리
    line(g, { x: bx, y: 40 }, { x: front, y: 40 }, { color: C.orange, width: 3 });
    textEl(g, (bx + front) / 2, 26, `${st.s}m`, { size: 13, fill: C.orange });
    const tunnelIn = st.s >= st.L && st.s <= st.B, crossEnd = st.s >= st.L + st.B;
    const lines = st.mode === "bridge"
      ? [row("앞머리가 다리에 닿을 때부터 꼬리가 다리를 벗어날 때까지", `기차가 간 거리 = 다리 + 기차 = ${st.B} + ${st.L} = ${st.B + st.L}m`), `<span>${crossEnd ? "꼬리까지 다리를 벗어났어요." : st.s < st.L ? "아직 꼬리가 다리에 올라오지 않았어요." : st.s <= st.B ? "기차가 모두 다리 위에 있어요." : "앞머리가 다리를 벗어났어요."}</span>`]
      : [row("기차가 터널에 완전히 가려지는 동안", `간 거리 = 터널 − 기차 = ${st.B} − ${st.L} = ${st.B - st.L}m`), `<span>${tunnelIn ? "지금 기차가 터널에 모두 숨어 있어요." : "꼬리가 들어간 때(앞머리 " + st.L + "m)부터 앞머리가 나오기 전(" + st.B + "m)까지 숨어 있어요."}</span>`];
    ui.show(lines.join(""));
  }
  build(); draw();
  say("기차의 앞머리가 간 거리를 따라가 봐요. 다리를 다 건너려면 꼬리까지 벗어나야 해서 기차 길이만큼 더 가요.");
}

// ── 14. 평면좌표와 대칭(A3) ───────────────────────────────────────────
function coordTool(stage) {
  const svg = svgBox(stage, 520, 500);
  const g = el("g", {}, svg), hg = el("g", {}, svg);
  const u = 34, ox = 260, oy = 250;
  const st = { x: 3, y: 2, sx: true, sy: false, so: false };
  const ui = panel([{ check: "sx", label: "x축에 대칭" }, { check: "sy", label: "y축에 대칭" }, { check: "so", label: "원점에 대칭" }], st, () => draw());
  const P = (x, y) => ({ x: ox + x * u, y: oy - y * u });
  const hP = handleAt(hg, P(st.x, st.y), C.red);
  draggable(svg, hP, { step: u, getPos: () => P(st.x, st.y), onMove: (p) => { st.x = Math.max(-6, Math.min(6, Math.round((p.x - ox) / u))); st.y = Math.max(-6, Math.min(6, Math.round((oy - p.y) / u))); draw(); } });
  const lab = (x, y) => `(${minus(x)}, ${minus(y)})`;
  function draw() {
    clear(g);
    grid(g, { min: -6, max: 6, ox, oy, u });
    const imgs = [];
    if (st.sx) imgs.push([st.x, -st.y, C.blue, "x축 대칭"]);
    if (st.sy) imgs.push([-st.x, st.y, C.green, "y축 대칭"]);
    if (st.so) imgs.push([-st.x, -st.y, C.purple, "원점 대칭"]);
    for (const [x, y, color] of imgs) {
      line(g, P(st.x, st.y), P(x, y), { color, width: 1.6, dash: "5 5" });
      dot(g, P(x, y), { r: 8, fill: color });
      textEl(g, P(x, y).x + 12, P(x, y).y - 14, lab(x, y), { size: 14, anchor: "start", fill: color, halo: true });
    }
    moveHandle(hP, P(st.x, st.y));
    textEl(g, P(st.x, st.y).x + 12, P(st.x, st.y).y - 14, `P${lab(st.x, st.y)}`, { size: 15, anchor: "start", fill: C.red, halo: true });
    ui.show(row(`P${lab(st.x, st.y)}`, imgs.length ? imgs.map(([x, y, , n]) => `${n} → ${lab(x, y)}`).join(" · ") : "대칭을 골라 봐요")
      + "<span>x축에 대칭이면 y좌표의 부호만, y축에 대칭이면 x좌표의 부호만, 원점에 대칭이면 둘 다 바뀌어요.</span>");
  }
  draw();
  say("빨간 점 P를 끌어 옮기고, 아래에서 대칭을 골라 봐요. 옮겨 간 점의 좌표가 어떻게 바뀌는지 살펴봐요.");
}

// ── 15. 직선과 기울기(A3) ────────────────────────────────────────────
function lineTool(stage) {
  const svg = svgBox(stage, 520, 500);
  const g = el("g", {}, svg), hg = el("g", {}, svg);
  const u = 34, ox = 260, oy = 250;
  const st = { P: { x: -2, y: -1 }, Q: { x: 3, y: 2 }, cut: true };
  const ui = panel([{ check: "cut", label: "y절편 · x절편 보기" }], st, () => draw());
  const S = (p) => ({ x: ox + p.x * u, y: oy - p.y * u });
  const snap = (p) => ({ x: Math.max(-6, Math.min(6, Math.round((p.x - ox) / u))), y: Math.max(-6, Math.min(6, Math.round((oy - p.y) / u))) });
  const hP = handleAt(hg, S(st.P), C.red), hQ = handleAt(hg, S(st.Q), C.blue);
  const set = (key, p) => { const q = snap(p), other = key === "P" ? st.Q : st.P; if (q.x === other.x) return; st[key] = q; draw(); };
  draggable(svg, hP, { step: u, getPos: () => S(st.P), onMove: (p) => set("P", p) });
  draggable(svg, hQ, { step: u, getPos: () => S(st.Q), onMove: (p) => set("Q", p) });
  const fracHtml = (n, d) => { if (d < 0) { n = -n; d = -d; } const k = gcd(n, d); n /= k; d /= k; return d === 1 ? minus(n) : `${n < 0 ? "−" : ""}${frac(Math.abs(n), d)}`; };
  const piece = (n, d) => { if (d < 0) { n = -n; d = -d; } const k = gcd(n, d); n /= k; d /= k; return { n, d, item: d === 1 ? String(Math.abs(n)) : part(Math.abs(n), d) }; };
  function draw() {
    clear(g);
    grid(g, { min: -6, max: 6, ox, oy, u });
    const run = st.Q.x - st.P.x, rise = st.Q.y - st.P.y, m = rise / run, b = st.P.y - m * st.P.x;
    const yAt = (x) => m * x + b;
    // 그림 칸 안으로 자른 직선
    const pts = [];
    for (const x of [-6.4, 6.4]) { const y = yAt(x); if (y >= -6.4 && y <= 6.4) pts.push({ x, y }); }
    if (m) for (const y of [-6.4, 6.4]) { const x = (y - b) / m; if (x > -6.4 && x < 6.4) pts.push({ x, y }); }
    if (pts.length >= 2) line(g, S(pts[0]), S(pts[1]), { color: C.purple, width: 3 });
    const corner = { x: st.Q.x, y: st.P.y };
    line(g, S(st.P), S(corner), { color: C.green, width: 3 });
    line(g, S(corner), S(st.Q), { color: C.orange, width: 3 });
    textEl(g, (S(st.P).x + S(corner).x) / 2, S(corner).y + (rise >= 0 ? 16 : -16), `${run > 0 ? "오른쪽" : "왼쪽"} ${Math.abs(run)}`, { size: 13, fill: C.green, halo: true });
    if (rise) textEl(g, S(corner).x + (run > 0 ? 8 : -8), (S(corner).y + S(st.Q).y) / 2, `${rise > 0 ? "위" : "아래"} ${Math.abs(rise)}`, { size: 13, fill: C.orange, anchor: run > 0 ? "start" : "end", halo: true });
    if (st.cut) {
      const bp = S({ x: 0, y: b });
      if (b >= -6.4 && b <= 6.4) { dot(g, bp, { r: 6, fill: C.purple }); }
      if (m) { const xi = -b / m; if (xi >= -6.4 && xi <= 6.4) dot(g, S({ x: xi, y: 0 }), { r: 6, fill: C.purple, stroke: "#fff" }); }
    }
    moveHandle(hP, S(st.P)); moveHandle(hQ, S(st.Q));
    const M = piece(rise, run), B = piece(st.P.y * run - rise * st.P.x, run);
    const items = ["y", "="];
    if (M.n) { if (M.n < 0) items.push("−"); if (!(Math.abs(M.n) === 1 && M.d === 1)) items.push(M.item); items.push("x"); }
    if (B.n || !M.n) { if (M.n) items.push(B.n < 0 ? "−" : "+"); else if (B.n < 0) items.push("−"); items.push(B.item); }
    const xInt = M.n ? fracHtml(-(st.P.y * run - rise * st.P.x), rise) : "없어요";
    ui.show(row(`기울기 = ${frac("위로 간 만큼", "오른쪽으로 간 만큼")} = ${fracHtml(rise, run)}`, expr(...items))
      + (st.cut ? `<span>y절편 ${fracHtml(st.P.y * run - rise * st.P.x, run)} · x절편 ${xInt}</span>` : "")
      + `<span>${rise === 0 ? "기울기가 0이면 옆으로 누운 직선이에요." : rise / run > 0 ? "기울기가 양수면 오른쪽 위로 올라가요." : "기울기가 음수면 오른쪽 아래로 내려가요."} 한 직선 위의 어느 두 점으로 재도 기울기는 같아요.</span>`);
  }
  draw();
  say("빨간 점과 파란 점을 끌어 직선을 바꿔 봐요. 초록(옆으로 간 만큼)과 주황(위로 간 만큼)으로 기울기를 잴 수 있어요.");
}

// ── 16. 넓이로 보는 전개와 인수분해(A4) ───────────────────────────────
function areaTool(stage) {
  const svg = svgBox(stage, 640, 460);
  const g = el("g", {}, svg);
  const st = { a: 3, b: 2, mode: "expand", t: 1 };
  let stop = () => {};
  const ui = panel([
    { seg: "mode", label: "해 볼 것", items: [["expand", "전개 (곱 → 합)"], ["factor", "인수분해 (합 → 곱)"]] },
    { step: "a", label: "a", min: 1, max: 6 },
    { step: "b", label: "b", min: 1, max: 6 },
    { button: "go", label: "직사각형으로 모으기", primary: true, onClick: () => { stop(); stop = animate(1500, (t) => { st.t = t; draw(); }); } },
  ], st, (k) => { stop(); st.t = st.mode === "expand" ? 1 : 0; draw(); });
  function draw() {
    clear(g);
    const X = 170, u = 26, x0 = 70, y0 = 40, { a, b } = st;
    const tiles = [];   // [모은 자리, 흩은 자리, 너비, 높이, 선 색, 칠 색, 글자]
    tiles.push([{ x: x0, y: y0 }, { x: 90, y: 70 }, X, X, C.blue, C.blueSoft, "x²"]);
    for (let i = 0; i < a; i++) tiles.push([{ x: x0 + X + i * u, y: y0 }, { x: 330 + i * (u + 8), y: 30 }, u, X, C.green, C.greenSoft, "x"]);
    for (let j = 0; j < b; j++) tiles.push([{ x: x0, y: y0 + X + j * u }, { x: 300, y: 225 + j * (u + 5) }, X, u, C.orange, C.orangeSoft, "x"]);
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const k = i * b + j; tiles.push([{ x: x0 + X + i * u, y: y0 + X + j * u }, { x: 488 + (k % 5) * (u + 4), y: 225 + Math.floor(k / 5) * (u + 4) }, u, u, C.red, C.redSoft, "1"]); }
    const t = st.mode === "expand" ? 1 : st.t, ease = t * t * (3 - 2 * t);
    for (const [to, from, w, h, color, soft, label] of tiles) {
      const x = from.x + (to.x - from.x) * ease, y = from.y + (to.y - from.y) * ease;
      el("rect", { x: f(x), y: f(y), width: w, height: h, rx: 3, fill: soft, stroke: color, "stroke-width": 1.6 }, g);
      if (w >= u && h >= u && (label !== "1" || u > 18)) textEl(g, x + w / 2, y + h / 2, label, { size: label === "x²" ? 20 : 12, fill: color });
    }
    if (ease > 0.98) {
      line(g, { x: x0, y: y0 - 12 }, { x: x0 + X, y: y0 - 12 }, { color: C.ink, width: 1.2 }); textEl(g, x0 + X / 2, y0 - 24, "x", { size: 15 });
      line(g, { x: x0 + X, y: y0 - 12 }, { x: x0 + X + a * u, y: y0 - 12 }, { color: C.ink, width: 1.2 }); textEl(g, x0 + X + (a * u) / 2, y0 - 24, `${a}`, { size: 15 });
      textEl(g, x0 - 16, y0 + X / 2, "x", { size: 15 }); textEl(g, x0 - 16, y0 + X + (b * u) / 2, `${b}`, { size: 15 });
    }
    const sum = expr(powPart("x", 2), "+", `${a + b}`, "x", "+", `${a * b}`), prod = expr("(", "x", "+", `${a}`, ")", "(", "x", "+", `${b}`, ")");
    ui.show(st.mode === "expand"
      ? row(`가로 x + ${a}, 세로 x + ${b}인 직사각형`, `${prod} = ${expr(powPart("x", 2), "+", `${a}`, "x", "+", `${b}`, "x", "+", `${a * b}`)} = ${sum}`) + `<span>큰 정사각형 하나 · 긴 막대 ${a + b}개 · 작은 정사각형 ${a * b}개로 나뉘어요.</span>`
      : row(`조각: ${sum}`, ease > 0.98 ? `직사각형으로 모으면 ${prod}` : "흩어진 조각을 빈틈없이 직사각형으로 모아 봐요") + `<span>작은 정사각형 ${a * b}개를 가로 ${a}칸 · 세로 ${b}칸으로 놓으면 막대 ${a + b}개가 꼭 맞아요 — 곱이 ${a * b}, 합이 ${a + b}인 두 수 ${gwa(a)} ${b}예요.</span>`);
  }
  draw();
  say("(x + a)(x + b)를 넓이로 보면 큰 정사각형·막대·작은 정사각형으로 나뉘어요. 인수분해는 거꾸로, 조각을 모아 직사각형을 만드는 일이에요.");
}

// ── 17. 선분을 m : n으로 나누는 점(A4) ─────────────────────────────────
function sectionTool(stage) {
  const svg = svgBox(stage, 520, 480);
  const g = el("g", {}, svg), hg = el("g", {}, svg);
  const u = 40, ox = 50, oy = 430;
  const st = { A: { x: 1, y: 2 }, B: { x: 9, y: 8 }, m: 1, n: 3 };
  const ui = panel([{ step: "m", label: "m", min: 1, max: 6 }, { step: "n", label: "n", min: 1, max: 6 }], st, () => draw());
  const S = (p) => ({ x: ox + p.x * u, y: oy - p.y * u });
  const snap = (p) => ({ x: Math.max(0, Math.min(10, Math.round((p.x - ox) / u))), y: Math.max(0, Math.min(9, Math.round((oy - p.y) / u))) });
  const hA = handleAt(hg, S(st.A), C.green), hB = handleAt(hg, S(st.B), C.blue);
  const set = (key, p) => { const q = snap(p), o = key === "A" ? st.B : st.A; if (q.x === o.x && q.y === o.y) return; st[key] = q; draw(); };
  draggable(svg, hA, { step: u, getPos: () => S(st.A), onMove: (p) => set("A", p) });
  draggable(svg, hB, { step: u, getPos: () => S(st.B), onMove: (p) => set("B", p) });
  const val = (num, den) => { const k = gcd(num, den); num /= k; den /= k; return den === 1 ? minus(num) : `${num < 0 ? "−" : ""}${frac(Math.abs(num), den)}`; };
  function draw() {
    clear(g);
    grid(g, { min: 0, max: 10, ymin: 0, ymax: 9, ox, oy, u, labels: false });
    for (let i = 1; i <= 10; i++) textEl(g, ox + i * u, oy + 14, `${i}`, { size: 11, weight: 500, fill: "#7a7466" });
    for (let j = 1; j <= 9; j++) textEl(g, ox - 14, oy - j * u, `${j}`, { size: 11, weight: 500, fill: "#7a7466" });
    const { A, B, m, n } = st, N = m + n;
    const at = (k) => ({ x: A.x + ((B.x - A.x) * k) / N, y: A.y + ((B.y - A.y) * k) / N });
    const P = at(m);
    // 닮은 직각삼각형: A에서 P까지, P에서 B까지
    const c1 = { x: P.x, y: A.y }, c2 = { x: B.x, y: P.y };
    poly(g, [S(A), S(c1), S(P)], { fill: C.redSoft, stroke: C.red, width: 1.4, dash: "5 4", opacity: 0.8 });
    poly(g, [S(P), S(c2), S(B)], { fill: C.blueSoft, stroke: C.blue, width: 1.4, dash: "5 4", opacity: 0.8 });
    line(g, S(A), S(P), { color: C.red, width: 4 });
    line(g, S(P), S(B), { color: C.blue, width: 4 });
    for (let k = 1; k < N; k++) { const q = S(at(k)); el("circle", { cx: f(q.x), cy: f(q.y), r: 3.5, fill: "#fff", stroke: C.ink, "stroke-width": 1.4 }, g); }
    dot(g, S(P), { r: 8, fill: C.purple });
    textEl(g, S(P).x - 14, S(P).y - 16, "P", { size: 16, fill: C.purple, halo: true });
    textEl(g, S(at(m / 2)).x - 16, S(at(m / 2)).y - 10, `${m}`, { size: 15, fill: C.red, halo: true });
    textEl(g, S(at(m + n / 2)).x - 16, S(at(m + n / 2)).y - 10, `${n}`, { size: 15, fill: C.blue, halo: true });
    moveHandle(hA, S(A)); moveHandle(hB, S(B));
    textEl(g, S(A).x + 14, S(A).y + 16, `A(${A.x}, ${A.y})`, { size: 13, anchor: "start", fill: C.green, halo: true });
    textEl(g, S(B).x + 14, S(B).y + 16, `B(${B.x}, ${B.y})`, { size: 13, anchor: "start", fill: C.blue, halo: true });
    const px = val(n * A.x + m * B.x, N), py = val(n * A.y + m * B.y, N);
    ui.show(row(`선분 AB를 ${N}칸으로 똑같이 나눠 A에서 ${m}칸 간 곳`, `P(${px}, ${py})`)
      + `<span>${mathText(`x는 ${A.x}에서 ${B.x}까지 가는 길의 ${m}/${N}, y도 ${A.y}에서 ${B.y}까지 가는 길의 ${m}/${N}만큼 가요 — 빨강·파랑 직각삼각형이 닮았으니까요.`)}</span>`);
  }
  draw();
  say("초록 점 A와 파란 점 B를 끌고, m과 n을 바꿔 봐요. 보라 점 P가 선분을 m : n으로 나누는 점이에요.");
}

export const TOOLS = {
  "c3-triangle": { book: "g1", title: "삼각형이 하나로 정해질까", run: triangleTool },
  "c3-curved": { book: "g2", title: "곡선 넓이 잘라 옮기기", run: curvedTool },
  "c3-polyhedron": { book: "g3", title: "다면체 세어 보기", run: polyhedronTool },
  "c3-revolution": { book: "g3", title: "돌리고 잘라 보는 회전체", run: revolutionTool },
  "c3-pythagoras": { book: "g3", title: "세 변 위의 정사각형", run: pythagorasTool },
  "c3-reflect": { book: "g4", title: "접어 옮겨 가장 짧은 길", run: reflectTool },
  "c3-ratio": { book: "a1", title: "막대로 잇는 연비", run: (s) => ratioTool(s, "chain") },
  "c3-ratio-split": { book: "a3", title: "비로 나누기", run: (s) => ratioTool(s, "split") },
  "c3-lcm": { book: "a2", title: "다시 함께 켜지는 불", run: lcmTool },
  "c3-share": { book: "a2", title: "사탕 나누어 주기", run: shareTool },
  "c3-work": { book: "a3", title: "칸으로 세는 일의 양", run: workTool },
  "c3-price": { book: "a3", title: "원가 · 정가 · 판매가 막대", run: priceTool },
  "c3-speed": { book: "a3", title: "다녀오는 평균속력", run: speedTool },
  "c3-train": { book: "a3", title: "다리와 터널을 지나는 기차", run: trainTool },
  "c3-coord": { book: "a3", title: "좌표평면의 대칭", run: coordTool },
  "c3-line": { book: "a3", title: "두 점으로 긋는 직선", run: lineTool },
  "c3-area": { book: "a4", title: "넓이로 보는 전개", run: areaTool },
  "c3-section": { book: "a4", title: "선분을 나누는 점", run: sectionTool },
};

if (document.getElementById("stage")) {
  const tool = TOOLS[params.get("tool")] ? params.get("tool") : "c3-triangle";
  if (params.get("embed") === "1") document.body.classList.add("is-embed");
  document.title = `${TOOLS[tool].title} · 체험`;
  const book = TOOLS[tool].book;
  $("tabs").innerHTML = Object.entries(TOOLS).filter(([, t]) => t.book === book).map(([id, t]) => `<a href="?${new URLSearchParams({ ...Object.fromEntries(params), tool: id })}" ${id === tool ? 'aria-current="page"' : ""}>${t.title}</a>`).join("");
  $("title").textContent = TOOLS[tool].title;
  $("kicker").textContent = `3과정 ${book.toUpperCase()} · 체험`;
  TOOLS[tool].run($("stage"));
}
