// 3과정 G1 「합동과 닮음」 교재(N20 신판) 유사문제 생성기. 약속은 2과정 생성기(course2-g*-generators.js)와 같다.
// 문제·그림·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 답은 그림을 만든 수에서 계산하고,
// 각·길이는 좌표로 다시 재어 맞는지 확인한다(tools/check-course3.mjs).
import { plainText } from "./course2-plain.js?v=20261122zi";
import { dimOut } from "./length-dim.js?v=20261124h";

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const sample = (items) => items[randomInt(0, items.length - 1)];
const INK = "#24302b", GREEN = "#2f6b52", SOFT = "#e6efe8", MARK = "#b4553f", YELLOW = "#fff1bf", PALE = "#f3f6f4";
const R = Math.PI / 180;
const f1 = (v) => Math.round(v * 10) / 10;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const P = (x, y) => ({ x, y });
const add = (a, b) => P(a.x + b.x, a.y + b.y), sub = (a, b) => P(a.x - b.x, a.y - b.y), mul = (a, k) => P(a.x * k, a.y * k);
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * R), c.y + r * Math.sin(deg * R));   // 수학 좌표(y 위로)
const rot = (p, c, deg) => { const s = Math.sin(deg * R), k = Math.cos(deg * R), d = sub(p, c); return P(c.x + d.x * k - d.y * s, c.y + d.x * s + d.y * k); };
// 두 직선(p1→p2, p3→p4)의 교점
function meet(p1, p2, p3, p4) {
  const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(d) < 1e-12) return null;
  const a = p1.x * p2.y - p1.y * p2.x, b = p3.x * p4.y - p3.y * p4.x;
  return P((a * (p3.x - p4.x) - (p1.x - p2.x) * b) / d, (a * (p3.y - p4.y) - (p1.y - p2.y) * b) / d);
}
// 꼭짓점 v에서 두 점 사이의 각(0~180°, 수학 좌표)
const angleAt = (v, a, b) => { const u = sub(a, v), w = sub(b, v); return Math.acos(Math.max(-1, Math.min(1, (u.x * w.x + u.y * w.y) / (Math.hypot(u.x, u.y) * Math.hypot(w.x, w.y))))) / R; };
const foot = (p, a, b) => { const d = sub(b, a), t = ((p.x - a.x) * d.x + (p.y - a.y) * d.y) / (d.x * d.x + d.y * d.y); return lerp(a, b, t); };
const areaOf = (pts) => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p.x * q.y - q.x * p.y; }, 0)) / 2;
const near = (v, w = Math.round(v), e = 1e-6) => Math.abs(v - w) < e;

// ── 분수(정확한 계산) ──
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const lcm = (a, b) => a / gcd(a, b) * b;
class Q {
  constructor(n, d = 1) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); this.n = n / g; this.d = d / g; }
  add(o) { o = q(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = q(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = q(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = q(o); return new Q(this.n * o.d, this.d * o.n); }
  get v() { return this.n / this.d; }
  get int() { return this.d === 1; }
  toString() { return this.d === 1 ? String(this.n) : `${this.n}/${this.d}`; }
}
const q = (x, d) => x instanceof Q ? x : new Q(x, d ?? 1);
const ratioText = (...vals) => { vals = vals.map((v) => q(v)); const L = vals.reduce((l, v) => lcm(l, v.d), 1); const ints = vals.map((v) => v.n * (L / v.d)); const g = ints.reduce((a, b) => gcd(a, b)); return ints.map((x) => x / g).join(" : "); };
const QP = (x, y) => ({ x: q(x), y: q(y) });
const qLerp = (a, b, t) => ({ x: a.x.add(b.x.sub(a.x).mul(t)), y: a.y.add(b.y.sub(a.y).mul(t)) });
// 두 직선 a→b, c→d의 교점을 a→b 위 비율 t로(정확히)
function qMeet(a, b, c, d) {
  const r = { x: b.x.sub(a.x), y: b.y.sub(a.y) }, s = { x: d.x.sub(c.x), y: d.y.sub(c.y) };
  const den = r.x.mul(s.y).sub(r.y.mul(s.x));
  const t = c.x.sub(a.x).mul(s.y).sub(c.y.sub(a.y).mul(s.x)).div(den);
  const u = c.x.sub(a.x).mul(r.y).sub(c.y.sub(a.y).mul(r.x)).div(den);
  return { t, u, p: qLerp(a, b, t) };
}
const qArea = (pts) => { let s = q(0); pts.forEach((p, i) => { const n = pts[(i + 1) % pts.length]; s = s.add(p.x.mul(n.y).sub(n.x.mul(p.y))); }); return s.n < 0 ? s.mul(-1).div(2) : s.div(2); };
const num = (v) => { const r = Math.round(v * 1000) / 1000; return String(r); };
// 대분수 글: 65 5/11
const mixedText = (v) => { v = q(v); if (v.int) return String(v.n); const w = Math.floor(v.n / v.d), r = v.n - w * v.d; return w ? `${w} ${r}/${v.d}` : `${r}/${v.d}`; };

// ── 그림 ──
function problem({ prompt, subtype, html, answer, solution, family, meta = {} }) {
  return { prompt, visual: html ? { kind: "c2", subtype, html } : null, answer: String(answer), solution, meta: { family, answer, ...meta } };
}
const svg = (w, h, body, label = "그림") => `<svg class="c2-fig" viewBox="0 0 ${f1(w)} ${f1(h)}" width="${f1(w)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const text = (x, y, value, { size = 15, anchor = "middle", color = INK, weight = 500 } = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}" dominant-baseline="central" fill="${color}" font-weight="${weight}">${esc(value)}</text>`;
const line = (a, b, { color = INK, width = 2, dash = "" } = {}) =>
  `<line x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const poly = (points, { fill = "none", color = INK, width = 2, dash = "" } = {}) =>
  `<polygon points="${points.map((p) => `${f1(p.x)},${f1(p.y)}`).join(" ")}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const circle = (c, r, { fill = "none", color = INK, width = 2, dash = "" } = {}) =>
  `<circle cx="${f1(c.x)}" cy="${f1(c.y)}" r="${f1(r)}" fill="${fill}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const dot = (p, r = 3.2, color = INK) => `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${r}" fill="${color}"/>`;
// 수학 좌표 → 그림 좌표(가운데 맞춤, y 뒤집기)
function fitter(pts, W, H, pad = 28) {
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / Math.max(x1 - x0, 1e-9), (H - 2 * pad) / Math.max(y1 - y0, 1e-9));
  const ox = (W - (x1 - x0) * s) / 2, oy = (H - (y1 - y0) * s) / 2;
  const f = (p) => P(ox + (p.x - x0) * s, H - oy - (p.y - y0) * s);
  f.scale = s;
  return f;
}
// 그림 좌표에서 각 표시: 꼭짓점 v, 두 점 a·b 사이의 작은 각
function angleMark(v, a, b, r, label, { color = MARK, size = 14, gap = 15 } = {}) {
  const da = Math.atan2(a.y - v.y, a.x - v.x), db = Math.atan2(b.y - v.y, b.x - v.x);
  let span = db - da;
  while (span <= -Math.PI) span += 2 * Math.PI;
  while (span > Math.PI) span -= 2 * Math.PI;
  const p1 = P(v.x + r * Math.cos(da), v.y + r * Math.sin(da)), p2 = P(v.x + r * Math.cos(da + span), v.y + r * Math.sin(da + span));
  const mid = da + span / 2, m = P(v.x + (r + gap) * Math.cos(mid), v.y + (r + gap) * Math.sin(mid));
  return `<path d="M ${f1(p1.x)} ${f1(p1.y)} A ${r} ${r} 0 0 ${span > 0 ? 1 : 0} ${f1(p2.x)} ${f1(p2.y)}" fill="none" stroke="${color}" stroke-width="1.8"/>`
    + (label ? text(m.x, m.y, label, { size, color }) : "");
}
const rightMark = (v, a, b, s = 9) => {
  const u = mul(sub(a, v), 1 / dist(a, v)), w = mul(sub(b, v), 1 / dist(b, v));
  const p1 = add(v, mul(u, s)), p2 = add(add(v, mul(u, s)), mul(w, s)), p3 = add(v, mul(w, s));
  return `<path d="M ${f1(p1.x)} ${f1(p1.y)} L ${f1(p2.x)} ${f1(p2.y)} L ${f1(p3.x)} ${f1(p3.y)}" fill="none" stroke="${INK}" stroke-width="1.5"/>`;
};
const tick = (a, b, n = 1) => {   // 같은 길이 표시
  const m = lerp(a, b, 0.5), d = Math.atan2(b.y - a.y, b.x - a.x), nx = -Math.sin(d), ny = Math.cos(d);
  return Array.from({ length: n }, (_, k) => { const c = add(m, P(Math.cos(d) * (k - (n - 1) / 2) * 5, Math.sin(d) * (k - (n - 1) / 2) * 5)); return line(add(c, P(nx * 6, ny * 6)), sub(c, P(nx * 6, ny * 6)), { width: 1.8 }); }).join("");
};
const parMark = (a, b, n = 1) => {   // 평행 표시(›)
  const m = lerp(a, b, 0.5), d = Math.atan2(b.y - a.y, b.x - a.x);
  return Array.from({ length: n }, (_, k) => { const c = add(m, P(Math.cos(d) * k * 7, Math.sin(d) * k * 7)); return line(add(c, P(Math.cos(d + 2.5) * 7, Math.sin(d + 2.5) * 7)), c, { width: 1.8 }) + line(add(c, P(Math.cos(d - 2.5) * 7, Math.sin(d - 2.5) * 7)), c, { width: 1.8 }); }).join("");
};
// 꼭짓점 이름: 도형 가운데 c에서 바깥쪽으로 비켜 쓴다
const nameOut = (p, t, c, k = 14) => { const d = dist(p, c) || 1; return text(p.x + (p.x - c.x) / d * k, p.y + (p.y - c.y) / d * k, t, { size: 14, weight: 700 }); };
const names = (pairs, c, k) => pairs.map(([p, t]) => nameOut(p, t, c, k)).join("");
const centroid = (pts) => P(pts.reduce((s, p) => s + p.x, 0) / pts.length, pts.reduce((s, p) => s + p.y, 0) / pts.length);
// 길이 표시(바깥 곡선 점선 + 끊은 자리 글자, 스킬 gfield-textbook-design 4-3). c = 도형 안쪽 점
const dim = (a, b, c, t, o = {}) => dimOut(a, b, c, t, { off: 12, size: 13, ...o });
const deg = (v) => `${num(v)}°`;

// ── 겹침 없이 놓기(스킬 gfield-geometry-layout-validator): 선·호를 먼저 등록하고, 글자(점 이름·각 숫자·길이)는
//    등록된 선·호·다른 글자와 닿지 않는 자리를 찾아 놓는다. 손으로 좌표를 박지 않는다.
const tw = (s, size) => [...String(s)].reduce((w, ch) => w + (/[0-9.]/.test(ch) ? 0.58 : ch === "°" ? 0.5 : /[mwMW]/.test(ch) ? 0.9 : /[a-z]/.test(ch) ? 0.58 : /[A-Z]/.test(ch) ? 0.74 : /[?□]/.test(ch) ? 0.62 : ch === "㎠" ? 1.7 : 0.95) * size, 0);
function scene(W, H) {
  const pts = [], boxes = [], anchors = [], jobs = { name: [], angle: [], dim: [], late: [], early: [] };
  let out = "";
  const addSeg = (a, b, step = 2.5) => { const n = Math.max(1, Math.ceil(dist(a, b) / step)); for (let i = 0; i <= n; i++) pts.push(lerp(a, b, i / n)); };
  const addRing = (c, rad, n = 8) => { for (let i = 0; i < n; i++) pts.push(P(c.x + rad * Math.cos(i * 2 * Math.PI / n), c.y + rad * Math.sin(i * 2 * Math.PI / n))); pts.push(c); };
  const mkBox = (x, y, t, size) => ({ x, y, w: tw(t, size) + 1, h: size * 1.2 });
  const inCanvas = (b) => b.x - b.w / 2 >= 2 && b.x + b.w / 2 <= W - 2 && b.y - b.h / 2 >= 2 && b.y + b.h / 2 <= H - 2;
  const strokeHits = (b, m = 3) => pts.reduce((n, p) => n + (Math.abs(p.x - b.x) < b.w / 2 + m && Math.abs(p.y - b.y) < b.h / 2 + m ? 1 : 0), 0);
  const boxHits = (b) => boxes.reduce((n, o) => n + (Math.abs(o.x - b.x) < (o.w + b.w) / 2 + 2 && Math.abs(o.y - b.y) < (o.h + b.h) / 2 + 1 ? 1 : 0), 0);
  const cost = (b) => (inCanvas(b) ? 0 : 1000) + strokeHits(b) * 10 + boxHits(b) * 10;
  const segBoxHits = (a, b, m = 3) => { const n = Math.max(2, Math.ceil(dist(a, b) / 3)); let h = 0; for (let i = 1; i < n; i++) { const p = lerp(a, b, i / n); if (boxes.some((o2) => Math.abs(o2.x - p.x) < o2.w / 2 + m && Math.abs(o2.y - p.y) < o2.h / 2 + m)) h++; } return h; };   // 이음선이 다른 글자를 지나는지
  const nearest = (x, y) => pts.reduce((m, p) => Math.min(m, Math.hypot(p.x - x, p.y - y)), 1e9);
  const S = {
    raw(s) { out += s; return S; },
    line(a, b, o) { out += line(a, b, o); addSeg(a, b); return S; },
    poly(ps, o) { out += poly(ps, o); ps.forEach((p, i) => addSeg(p, ps[(i + 1) % ps.length])); return S; },
    fill(ps, o) { out += poly(ps, o); return S; },
    circle(c, r, o) { out += circle(c, r, o); const n = Math.ceil(2 * Math.PI * r / 2.5); for (let i = 0; i < n; i++) pts.push(P(c.x + r * Math.cos(i * 2 * Math.PI / n), c.y + r * Math.sin(i * 2 * Math.PI / n))); return S; },
    dot(p, r = 3.2) { out += dot(p, r); addRing(p, r + 1, 6); return S; },
    mark(s, p, rad = 8) { out += s; addRing(p, rad, 8); return S; },
    text(x, y, t, o = {}) { out += text(x, y, t, o); boxes.push(mkBox(x, y, t, o.size || 15)); return S; },
    name(p, t, c, o = {}) { anchors.push(p); (o.late ? jobs.late : o.early ? jobs.early : jobs.name).push([p, t, c, o]); return S; },   // late: 길이 표시를 먼저 놓고 그 사이에 이름을 놓는다(두 길이가 만나는 점)
    angle(v, a, b, r, label, { color = MARK, size = 14, reach = 34, maxD = 1e9 } = {}) {
      const da = Math.atan2(a.y - v.y, a.x - v.x), db = Math.atan2(b.y - v.y, b.x - v.x);
      let span = db - da;
      while (span <= -Math.PI) span += 2 * Math.PI;
      while (span > Math.PI) span -= 2 * Math.PI;
      const p1 = P(v.x + r * Math.cos(da), v.y + r * Math.sin(da)), p2 = P(v.x + r * Math.cos(da + span), v.y + r * Math.sin(da + span));
      out += `<path d="M ${f1(p1.x)} ${f1(p1.y)} A ${r} ${r} 0 0 ${span > 0 ? 1 : 0} ${f1(p2.x)} ${f1(p2.y)}" fill="none" stroke="${color}" stroke-width="1.8"/>`;
      const n = Math.max(2, Math.ceil(r * Math.abs(span) / 2.5));
      for (let i = 0; i <= n; i++) pts.push(P(v.x + r * Math.cos(da + span * i / n), v.y + r * Math.sin(da + span * i / n)));
      if (label) jobs.angle.push({ v, bis: da + span / 2, half: Math.abs(span) / 2, r, label, color, size, reach, maxD });
      return S;
    },
    inside(ps, t, o = {}) { jobs.angle.push({ ps, t, o }); return S; },   // 도형 안에 쓰는 글자(넓이 등). 안에 못 들어가면 밖에 쓰고 가는 선으로 잇는다
    near(x, y, t, o = {}) { jobs.angle.push({ near: [x, y], t, o }); return S; },   // 한 자리 가까이에 쓰는 글자
    dim(a, b, c, label, o = {}) { jobs.dim.push([a, b, c, label, o]); return S; },
    html() { finish(); return out; }
  };
  const runName = ([p, t, c, { k = 14, size = 14, base, weight = 700 }]) => {
    const mk = (ang, d) => mkBox(p.x + d * Math.cos(ang), p.y + d * Math.sin(ang), t, size);
    let best = null, bc = 1e12;
    const consider = (ang, d) => { const b = mk(ang, d), cc = cost(b) + (anchors.some((q) => q !== p && dist(q, b) < dist(p, b) + 1) ? 5 : 0);   // 다른 점이 더 가까우면 그 점의 이름으로 읽힌다
      if (cc < bc) { bc = cc; best = b; } return cc === 0; };
    if (base === undefined && c) base = Math.atan2(p.y - c.y, p.x - c.x);
    if (base === undefined) {   // 방향을 정하지 않으면 가장 빈 쪽
      let bs = -1;
      for (const ds of [[k - 2, k + 2, k + 6], [k + 10, k + 15]]) { if (best) break; for (let i = 0; i < 24; i++) for (const d of ds) { const b = mk(i * Math.PI / 12, d); if (cost(b) === 0) { const s = nearest(b.x, b.y); if (s > bs) { bs = s; best = b; bc = 0; } } } }
      if (!best) for (let i = 0; i < 24; i++) for (const d of [k, k + 4, k + 8]) consider(i * Math.PI / 12, d);
    } else {
      outer: for (const off of [0, 15, -15, 30, -30, 45, -45, 60, -60, 80, -80, 100, -100, 125, -125, 150, -150, 180]) for (const d of [k, k + 3, k + 7, k + 12]) if (consider(base + off * R, d)) break outer;
    }
    out += text(best.x, best.y, t, { size, weight }); boxes.push(best);
  };
  const runAngle = (j) => {
    if (j.ps) return runInside(j);
    if (j.near) return runNear(j);
    const { v, bis, half, r, label, color, size, reach = 34, maxD = 1e9 } = j, w = tw(label, size) + 1, h = size * 1.2;
    const at = (ang, d) => ({ x: v.x + d * Math.cos(ang), y: v.y + d * Math.sin(ang), w, h });
    let pick = null, leader = false, best = null, bc = 1e12;
    const consider = (b, ld) => { const cc = cost(b) + (ld ? segBoxHits(P(v.x + r * Math.cos(bis), v.y + r * Math.sin(bis)), b) * 10 : 0); if (cc < bc) { bc = cc; best = b; } return cc === 0; };
    for (let d = r + 4; d <= Math.min(r + reach, maxD) && !pick; d += 2) { const b = at(bis, d); if (consider(b)) pick = b; }
    if (!pick) outer: for (const da of [0.35, 0.55, 0.8, 1.1, 1.5]) for (const d of [r + 10, r + 16, r + 22, r + 30, r + 40]) for (const sg of [1, -1]) { const b = at(bis + sg * (half + da), d); if (consider(b, true)) { pick = b; leader = true; break outer; } }
    if (!pick) pick = best || at(bis, r + 12);
    out += text(pick.x, pick.y, label, { size, color }); boxes.push(pick);
    if (leader) {
      const p0 = P(v.x + r * Math.cos(bis), v.y + r * Math.sin(bis)), L = dist(p0, pick), ux = (pick.x - p0.x) / L, uy = (pick.y - p0.y) / L;
      const s = Math.min((w / 2 + 2) / (Math.abs(ux) || 1e-6), (h / 2 + 2) / (Math.abs(uy) || 1e-6));
      if (L - s > 4) out += `<line x1="${f1(p0.x)}" y1="${f1(p0.y)}" x2="${f1(pick.x - ux * s)}" y2="${f1(pick.y - uy * s)}" stroke="${color}" stroke-width="1"/>`;
    }
  };
  const inPoly = (ps, x, y) => { let c = false; for (let i = 0, j = ps.length - 1; i < ps.length; j = i++) if ((ps[i].y > y) !== (ps[j].y > y) && x < (ps[j].x - ps[i].x) * (y - ps[i].y) / (ps[j].y - ps[i].y) + ps[i].x) c = !c; return c; };
  const runInside = ({ ps, t, o }) => {
    const size = o.size || 12, g = centroid(ps), xs = ps.map((p) => p.x), ys = ps.map((p) => p.y);
    const cands = [];
    for (let x = Math.min(...xs); x <= Math.max(...xs); x += 3) for (let y = Math.min(...ys); y <= Math.max(...ys); y += 3) {
      const b = mkBox(x, y, t, size), m = 3;
      if ([[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([sx, sy]) => inPoly(ps, x + sx * (b.w / 2 + m), y + sy * (b.h / 2 + m))) && cost(b) === 0) cands.push([dist(P(x, y), g), b]);
    }
    cands.sort((u, w) => u[0] - w[0]);
    if (cands.length) { const pick = cands[0][1]; out += text(pick.x, pick.y, t, { size, color: o.color || INK }); boxes.push(pick); return; }
    let best = null, bc = 1e12;   // 안에 들어가지 않으면 바깥의 빈 자리 + 안쪽으로 가는 선
    for (let rr = 16; rr <= 60 && !(best && bc < 0.5); rr += 4) for (let i = 0; i < 24; i++) { const b = mkBox(g.x + rr * Math.cos(i * Math.PI / 12), g.y + rr * Math.sin(i * Math.PI / 12), t, size), cc = cost(b) + segBoxHits(g, b) * 10 + (inPoly(ps, b.x, b.y) ? 0 : 0.5) + (!o.host || inPoly(o.host, b.x, b.y) ? 0 : 3); if (cc < bc) { bc = cc; best = b; } }
    out += text(best.x, best.y, t, { size, color: o.color || INK }); boxes.push(best);
    const L = dist(g, best), ux = (best.x - g.x) / L, uy = (best.y - g.y) / L, s = Math.min((best.w / 2 + 4) / (Math.abs(ux) || 1e-6), (best.h / 2 + 4) / (Math.abs(uy) || 1e-6));
    if (L - s > 4) out += `<line x1="${f1(g.x)}" y1="${f1(g.y)}" x2="${f1(best.x - ux * s)}" y2="${f1(best.y - uy * s)}" stroke="#7d8a83" stroke-width="1"/>`;
  };
  const runNear = ({ near, t, o }) => {
    const size = o.size || 13, cands = [];
    for (let dx = -45; dx <= 45; dx += 3) for (let dy = -40; dy <= 40; dy += 3) cands.push([Math.hypot(dx, dy), mkBox(near[0] + dx, near[1] + dy, t, size)]);
    cands.sort((u, w) => u[0] - w[0]);
    const pick = (cands.find(([, b]) => cost(b) === 0) || cands[0])[1];
    out += text(pick.x, pick.y, t, { size, color: o.color || INK }); boxes.push(pick);
  };
  const runDim = ([a, b, c, label, o]) => {
    const { off = 12, fixed = false, ...rest } = o, offs = fixed ? [off] : [off, off + 5, off + 11, off + 18, off + 26, off + 36];
    const m = lerp(a, b, 0.5), c2 = P(2 * m.x - c.x, 2 * m.y - c.y);
    let best = null, bc = 1e12;
    for (const [si, sd] of (fixed ? [[0, c]] : [[0, c], [1, c2]])) for (const ov of offs) {
      let svgStr = dimOut(a, b, sd, label, { off: ov, size: 13, ...rest });
      {   // 곡선을 끊지 않고 바깥에 놓인 글자(짧은 변)는 곡선 꼭대기에 1px쯤 붙는다 → 바깥쪽으로 2.5px 더 띄운다
        const one = [...svgStr.matchAll(/<path class="len-dim" d="M([-\d.]+) ([-\d.]+) Q([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/g)];
        if (one.length === 1 && svgStr.includes("<text")) {
          const [sx, sy, qx, qy, ex, ey] = one[0].slice(1).map(Number), apex = P((sx + 2 * qx + ex) / 4, (sy + 2 * qy + ey) / 4);
          svgStr = svgStr.replace(/<text x="([-\d.]+)" y="([-\d.]+)"/, (m0, tx, ty) => { const dx = +tx - apex.x, dy = +ty - apex.y, L = Math.hypot(dx, dy) || 1; return `<text x="${f1(+tx + dx / L * 2.5)}" y="${f1(+ty + dy / L * 2.5)}"`; });
        }
      }
      const texts = [...svgStr.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size:([\d.]+)px[^>]*>([^<]*)<\/text>/g)].map((mm) => mkBox(+mm[1], +mm[2], mm[4], +mm[3]));
      const arcs = [...svgStr.matchAll(/d="M([-\d.]+) ([-\d.]+) Q([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/g)].map((mm) => mm.slice(1).map(Number));
      const samples = [];
      for (const [sx, sy, qx, qy, ex, ey] of arcs) { const n = Math.max(3, Math.ceil((Math.hypot(ex - sx, ey - sy) + 4) / 3)); for (let i = 0; i <= n; i++) { const t = i / n; samples.push(P((1 - t) ** 2 * sx + 2 * (1 - t) * t * qx + t * t * ex, (1 - t) ** 2 * sy + 2 * (1 - t) * t * qy + t * t * ey)); } }
      let cc = si * 20 + (ov - off) * 0.05;
      for (const tb of texts) cc += cost(tb);
      for (const s of samples) {
        if (boxes.some((o2) => Math.abs(o2.x - s.x) < o2.w / 2 + 2 && Math.abs(o2.y - s.y) < o2.h / 2 + 2)) cc += 10;
        if (dist(s, a) < 8 || dist(s, b) < 8) continue;
        if (s.x < 1 || s.x > W - 1 || s.y < 1 || s.y > H - 1) cc += 50;
        if (pts.some((p) => Math.abs(p.x - s.x) < 1.6 && Math.abs(p.y - s.y) < 1.6)) cc += 0.3;
      }
      if (cc < bc) { bc = cc; best = { svgStr, texts, samples }; }
      if (cc < 0.5 + si * 20) break;
    }
    out += best.svgStr; best.texts.forEach((tb) => boxes.push(tb)); best.samples.forEach((s) => pts.push(s));
  };
  const finish = () => { const { name, angle, dim: dims, late, early } = jobs; jobs.name = []; jobs.angle = []; jobs.dim = []; jobs.late = []; jobs.early = []; early.forEach(runName); if (!dims.length) name.forEach(runName);   // 길이 표시가 있으면 이름은 길이 표시 뒤에(이름 자리가 더 많아 비켜 가기 쉽다)
    angle.forEach(runAngle); dims.forEach(runDim); if (dims.length) name.forEach(runName); late.forEach(runName); };
  return S;
}

// ════ 1단원 합동과 도형의 변환 ════

// 1. 삼각형이 하나로 정해지는 조건(SSS·SAS·ASA)과 정해지지 않는 조건
function c3CongruenceCondition({ difficulty = 2 }) {
  const kind = sample(difficulty <= 1 ? ["SSS", "SAS", "ASA"] : ["SSS", "SAS", "ASA", "AAS", "SSA", "AAA"]);
  let info, answer, why;
  if (kind === "SSS") {
    let a, b, c;
    do { a = randomInt(3, 11); b = randomInt(3, 11); c = randomInt(3, 11); } while (a + b <= c || a + c <= b || b + c <= a || new Set([a, b, c]).size < 2);
    info = `변 AB = ${c}cm, 변 BC = ${a}cm, 변 CA = ${b}cm`; answer = "SSS 합동";
    why = "세 변의 길이를 알면 변 BC를 긋고 B, C에서 컴퍼스로 그린 두 호가 만나는 점이 A로 정해집니다.";
  } else if (kind === "SAS") {
    const b = randomInt(4, 11), c = randomInt(4, 11), B = sample([35, 40, 55, 65, 70, 80, 100, 110]);
    info = `변 AB = ${c}cm, 변 BC = ${b}cm, ∠B = ${B}°`; answer = "SAS 합동";
    why = "∠B가 두 변 AB와 BC 사이에 끼인 각이므로 B에서 두 변을 그 각으로 그으면 A와 C가 하나로 정해집니다.";
  } else if (kind === "ASA") {
    const a = randomInt(5, 12), B = randomInt(7, 16) * 5, C = randomInt(5, 14) * 5;
    info = `변 BC = ${a}cm, ∠B = ${B}°, ∠C = ${C}°`; answer = "ASA 합동";
    why = `변 BC의 양 끝에서 ${B}°, ${C}°로 그은 두 반직선은 한 점 A에서만 만납니다.`;
  } else if (kind === "AAS") {
    const a = randomInt(5, 12), B = randomInt(7, 14) * 5, A = randomInt(6, 14) * 5;
    info = `변 BC = ${a}cm, ∠B = ${B}°, ∠A = ${A}°`; answer = "ASA 합동";
    why = `세 각의 합이 180°이므로 ∠C = 180 − ${B} − ${A} = ${180 - A - B}°입니다. 그러면 변 BC와 양 끝각을 아는 것이 되어 ASA 합동입니다.`;
  } else if (kind === "SSA") {
    const B = sample([30, 35, 40]), c = randomInt(8, 14);
    let b; do { b = randomInt(Math.ceil(c * Math.sin(B * R) + 0.6), c - 1); } while (b <= c * Math.sin(B * R) + 0.3);
    info = `변 AB = ${c}cm, 변 CA = ${b}cm, ∠B = ${B}°`; answer = "정해지지 않는다";
    why = `∠B는 두 변 AB, CA 사이에 끼인 각이 아닙니다. A를 중심으로 반지름 ${b}cm인 원을 그리면 B에서 그은 반직선과 두 점에서 만나 삼각형이 두 개 생깁니다.`;
  } else {
    const A = randomInt(8, 16) * 5, B = randomInt(6, 12) * 5;
    info = `∠A = ${A}°, ∠B = ${B}°, ∠C = ${180 - A - B}°`; answer = "정해지지 않는다";
    why = "세 각만 알면 모양은 같아도 크기가 다른 삼각형을 얼마든지 그릴 수 있습니다(닮은 삼각형).";
  }
  return problem({
    prompt: `삼각형 ABC에 대해 ${info}를 알고 있습니다. 이 조건으로 그린 삼각형은 모두 서로 합동인가요? 합동이면 합동 조건(SSS·SAS·ASA)을, 아니면 「정해지지 않는다」를 쓰세요.`,
    subtype: "congruence", html: "", answer, solution: why, family: `congruence-${kind}`, meta: { kind }
  });
}

// 2. 꼭짓점 하나를 함께 쓰는 두 정삼각형 — 60° 돌리면 겹치는 두 삼각형(SAS 합동)
function c3RotateEquilateral({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["line", "same"]) : sample(["sum", "sum", "line", "same"]);
  if (kind === "line") {
    // B, C, D 한 줄 · △ABC와 △ECD는 같은 쪽 정삼각형 · AD와 BE의 교점 P
    const s = 1, t = sample([0.6, 0.75, 0.9, 1.2, 1.4]);
    const B = P(0, 0), C = P(s, 0), D = P(s + t, 0), A = polar(B, s, 60), E = polar(C, t, 60);
    const Pp = meet(A, D, B, E);
    const ask = sample(["APB", "BPD"]);
    const value = ask === "APB" ? angleAt(Pp, A, B) : angleAt(Pp, B, D);
    const f = fitter([A, B, C, D, E], 330, 210), c = f(centroid([A, B, D, E]));
    const body = poly([f(A), f(B), f(C)], { fill: SOFT }) + poly([f(E), f(C), f(D)], { fill: SOFT }) + line(f(A), f(D)) + line(f(B), f(E))
      + (ask === "APB" ? angleMark(f(Pp), f(A), f(B), 16, "?") : angleMark(f(Pp), f(B), f(D), 16, "?"))
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(D), "D"], [f(E), "E"]], c) + text(f(Pp).x, f(Pp).y - 16, "P", { size: 14, weight: 700 }) + dot(f(Pp), 2.6);
    return problem({
      prompt: `점 B, C, D는 한 직선 위에 있고, 삼각형 ABC와 삼각형 ECD는 같은 쪽에 그린 정삼각형입니다. 선분 AD와 선분 BE의 교점을 P라 할 때, ∠${ask}는 몇 도인가요?`,
      subtype: "rot-equilateral", html: svg(330, 210, body, "한 직선 위에 붙은 두 정삼각형"), answer: deg(Math.round(value)),
      solution: `CA = CB, CD = CE이고 ∠ACD = ∠BCE = 120°이므로 △ACD ≡ △BCE(SAS 합동)입니다. △ACD를 C를 중심으로 60° 돌리면 △BCE와 겹치므로 AD와 BE가 이루는 각은 60°입니다. 그래서 ∠APB = 60°, ∠BPD = 120°입니다.`,
      family: `rot-eq-line-${ask}`, meta: { ask }
    });
  }
  // △ABC, △DCE 정삼각형(꼭짓점 C를 함께 씀). △ACD ≡ △BCE
  const x = randomInt(4, 9) * 5, z = randomInt(14, 24) * 5;
  if (180 - x - z < 15) return c3RotateEquilateral({ difficulty });
  const s = 1, B = P(0, 0), C = P(s, 0), A = polar(B, s, 60);
  // D: C에서 방향 120 − z, A에서 AC와 x를 이루는 반직선 위
  const dirCD = 120 - z, AC = Math.atan2(C.y - A.y, C.x - A.x) / R;
  let D = null;
  for (const sign of [1, -1]) {
    const cand = meet(C, polar(C, 1, dirCD), A, polar(A, 1, AC + sign * x));
    if (cand && dist(C, cand) > 0.35 && dist(C, cand) < 1.7 && (cand.x - C.x) * Math.cos(dirCD * R) + (cand.y - C.y) * Math.sin(dirCD * R) > 0) { D = cand; break; }
  }
  if (!D) return c3RotateEquilateral({ difficulty });
  const E = rot(D, C, 60);
  if (!near(angleAt(A, C, D), x, 1e-6) || !near(angleAt(C, A, D), z, 1e-6)) return c3RotateEquilateral({ difficulty });
  const ans = Math.round(angleAt(E, B, C));
  if (!near(angleAt(E, B, C), 180 - x - z, 1e-6)) return c3RotateEquilateral({ difficulty });
  const f = fitter([A, B, C, D, E], 320, 240), c = f(centroid([A, B, C, D, E]));
  const same = kind === "same";
  const body = poly([f(A), f(B), f(C)], { fill: SOFT }) + poly([f(D), f(C), f(E)], { fill: SOFT }) + line(f(A), f(D), { color: GREEN }) + line(f(B), f(E), { color: GREEN })
    + angleMark(f(A), f(C), f(D), 22, same ? `${x}°` : `${x}°`, { color: INK, size: 13 })
    + (same ? angleMark(f(B), f(C), f(E), 22, "?") : angleMark(f(C), f(A), f(D), 18, `${z}°`, { color: INK, size: 13 }) + angleMark(f(E), f(B), f(C), 20, "?"))
    + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(D), "D"], [f(E), "E"]], c);
  if (same) return problem({
    prompt: `삼각형 ABC와 삼각형 DCE는 꼭짓점 C를 함께 쓰는 정삼각형입니다. ∠CAD = ${x}°일 때, ∠CBE는 몇 도인가요?`,
    subtype: "rot-equilateral", html: svg(320, 240, body, "꼭짓점을 함께 쓰는 두 정삼각형"), answer: deg(x),
    solution: `CA = CB, CD = CE이고 ∠ACD = ∠BCE(= 60° + ∠BCD 또는 60°에서 같은 각을 뺀 것)이므로 △ACD ≡ △BCE(SAS 합동)입니다. 대응하는 각이 같으므로 ∠CBE = ∠CAD = ${x}°입니다.`,
    family: "rot-eq-same", meta: { x }
  });
  return problem({
    prompt: `삼각형 ABC와 삼각형 DCE는 꼭짓점 C를 함께 쓰는 정삼각형입니다. ∠CAD = ${x}°, ∠ACD = ${z}°일 때, ∠BEC는 몇 도인가요?`,
    subtype: "rot-equilateral", html: svg(320, 240, body, "꼭짓점을 함께 쓰는 두 정삼각형"), answer: deg(ans),
    solution: `CA = CB, CD = CE, ∠ACD = ∠BCE이므로 △ACD ≡ △BCE(SAS 합동)입니다. 그래서 ∠BEC = ∠ADC이고, 삼각형 ACD에서 ∠ADC = 180 − ${x} − ${z} = ${ans}°입니다.`,
    family: "rot-eq-sum", meta: { x, z }
  });
}

// 3. 정사각형 둘(또는 정다각형) — 90°(한 내각만큼) 돌리면 겹치는 두 삼각형
function c3RotateSquare({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["perp", "dpdq"]) : sample(["side", "side", "perp", "polygon", "dpdq"]);
  if (kind === "polygon") {
    const n = sample([4, 5, 6]), inner = 180 - 360 / n, t = sample([0.3, 0.4, 0.55, 0.65]);
    const V = Array.from({ length: n }, (_, k) => polar(P(0, 0), 1, 90 + 180 / n - 360 * k / n));   // A가 왼쪽 위, 시계 방향
    const [A, B, C, Dp] = V;
    const F = lerp(B, C, t), G = lerp(C, Dp, t), H = meet(A, F, B, G);
    const value = angleAt(H, A, G);
    if (!near(value, inner, 1e-6)) return c3RotateSquare({ difficulty });
    const f = fitter(V, 260, 240), c = f(P(0, 0));
    const shape = { 4: "정사각형", 5: "정오각형", 6: "정육각형" }[n];
    const labels = "ABCDEF".slice(0, n).split("");
    const body = poly(V.map(f), { fill: PALE }) + line(f(A), f(F), { color: GREEN }) + line(f(B), f(G), { color: GREEN }) + tick(f(B), f(F)) + tick(f(C), f(G))
      + angleMark(f(H), f(A), f(G), 15, "?") + V.map((p, i) => nameOut(f(p), labels[i], c)).join("") + nameOut(f(F), "F", c, 13) + nameOut(f(G), "G", c, 13) + text(f(H).x + 12, f(H).y - 10, "H", { size: 13, weight: 700 });
    return problem({
      prompt: `${shape} ${labels.join("")}에서 변 BC 위의 점 F와 변 CD 위의 점 G를 선분 BF와 선분 CG의 길이가 같도록 잡았습니다. 선분 AF와 선분 BG의 교점을 H라 할 때, ∠AHG는 몇 도인가요?`,
      subtype: "rot-square", html: svg(260, 240, body, `${shape}과 같은 길이의 두 점`), answer: deg(inner),
      solution: `AB = BC, BF = CG, ∠ABF = ∠BCG(${shape}의 한 내각 ${num(inner)}°)이므로 △ABF ≡ △BCG(SAS 합동)입니다. ∠BAF = ∠CBG = ●라 하면 삼각형 ABH에서 ∠AHB = 180 − ● − (${num(inner)} − ●) = ${num(180 - inner)}°이고, ∠AHG = 180 − ${num(180 - inner)} = ${num(inner)}°입니다.`,
      family: `rot-polygon-${n}`, meta: { n }
    });
  }
  if (kind === "dpdq") {
    // 정사각형 ABCD, 변 AB 위 P, 변 BC 위 Q, DP = DQ
    const y = randomInt(6, 17) * 2;
    const A = P(0, 1), B = P(0, 0), C = P(1, 0), Dd = P(1, 1);
    const Pp = P(0, 1 - Math.tan(y * R)), Qq = P(1 - Math.tan(y * R), 0);
    const ask = sample(["BQP", "DQP"]);
    const ans = ask === "BQP" ? 45 : 45 + y;
    if (!near(angleAt(Qq, ask === "BQP" ? B : Dd, Pp), ans, 1e-6)) return c3RotateSquare({ difficulty });
    const f = fitter([A, B, C, Dd], 230, 230), c = f(P(0.5, 0.5));
    const body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + poly([f(Dd), f(Pp), f(Qq)], { fill: SOFT }) + tick(f(Dd), f(Pp)) + tick(f(Dd), f(Qq))
      + angleMark(f(Dd), f(A), f(Pp), 30, `${y}°`, { color: INK, size: 13 }) + angleMark(f(Qq), f(ask === "BQP" ? B : Dd), f(Pp), 18, "?")
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + nameOut(f(Pp), "P", P(f(Pp).x + 30, f(Pp).y), 13) + nameOut(f(Qq), "Q", P(f(Qq).x, f(Qq).y - 30), 13);
    return problem({
      prompt: `정사각형 ABCD의 변 AB 위에 점 P, 변 BC 위에 점 Q를 선분 DP와 선분 DQ의 길이가 같도록 잡았습니다. ∠ADP = ${y}°일 때, ∠${ask}는 몇 도인가요?`,
      subtype: "rot-square", html: svg(230, 230, body, "정사각형과 같은 길이의 두 선분"), answer: deg(ans),
      solution: `DA = DC, DP = DQ, ∠A = ∠C = 90°이므로 △DAP ≡ △DCQ(빗변과 한 변이 같은 직각삼각형)입니다. 그래서 AP = CQ이고 BP = BQ라 △BPQ는 직각이등변삼각형 — ∠BQP = 45°입니다.${ask === "DQP" ? ` ∠DQC = 90 − ${y} = ${90 - y}°(∠CDQ = ∠ADP = ${y}°)이므로 ∠DQP = 180 − 45 − ${90 - y} = ${45 + y}°입니다.` : ""}`,
      family: `rot-dpdq-${ask}`, meta: { y }
    });
  }
  // 삼각형 ABC의 두 변 바깥에 정사각형 ADEB, ACFG
  const a = randomInt(6, 14) * 5;   // ∠BAC
  const x = kind === "side" ? randomInt(3, Math.max(3, Math.floor((90 - a - 10) / 5))) * 5 : randomInt(25, 45);
  const A = P(0, 0), AB = kind === "side" ? Math.sin(x * R) / Math.sin((90 - a - x) * R) : randomInt(8, 13) / 10;
  if (kind === "side" && (90 - a - x < 10 || AB < 0.45 || AB > 2.2)) return c3RotateSquare({ difficulty });
  const Bv = polar(A, AB, 200), Cv = polar(A, 1, 200 + a);   // B 왼쪽 아래, C 오른쪽 아래쪽으로
  const Dv = rot(Bv, A, -90), Ev = add(Dv, sub(Bv, A)), Gv = rot(Cv, A, 90), Fv = add(Gv, sub(Cv, A));
  const all = [A, Bv, Cv, Dv, Ev, Fv, Gv], f = fitter(all, 320, 260), c = f(centroid([A, Bv, Cv]));
  let body = poly([f(A), f(Dv), f(Ev), f(Bv)], { fill: PALE }) + poly([f(A), f(Cv), f(Fv), f(Gv)], { fill: PALE }) + poly([f(A), f(Bv), f(Cv)], { fill: "#fff" })
    + line(f(Dv), f(Cv), { color: GREEN }) + line(f(Bv), f(Gv), { color: GREEN });
  const nm = names([[f(A), "A"], [f(Bv), "B"], [f(Cv), "C"], [f(Dv), "D"], [f(Ev), "E"], [f(Fv), "F"], [f(Gv), "G"]], c);
  if (kind === "perp") {
    const Pp = meet(Dv, Cv, Bv, Gv), ans = Math.round(angleAt(Pp, Cv, Gv));
    body += angleMark(f(Pp), f(Cv), f(Gv), 14, "?") + text(f(Pp).x - 12, f(Pp).y - 10, "P", { size: 13, weight: 700 });
    return problem({
      prompt: `삼각형 ABC의 바깥쪽에 변 AB, AC를 한 변으로 하는 정사각형 ADEB, ACFG를 그렸습니다. 선분 DC와 선분 BG의 교점을 P라 할 때, ∠CPG는 몇 도인가요?`,
      subtype: "rot-square", html: svg(320, 260, body + nm, "삼각형의 두 변 바깥에 그린 정사각형"), answer: deg(ans),
      solution: `AD = AB, AC = AG, ∠DAC = ∠BAG(= 90° + ∠BAC)이므로 △ADC ≡ △ABG(SAS 합동)입니다. △ADC를 A를 중심으로 90° 돌리면 △ABG와 겹치므로 DC와 BG는 90°를 이룹니다. ∠CPG = ${ans}°입니다.`,
      family: "rot-square-perp", meta: { a }
    });
  }
  const ans = 90 - a - x;
  if (!near(angleAt(Cv, A, Dv), x, 1e-6) || !near(angleAt(Bv, A, Gv), ans, 1e-6)) return c3RotateSquare({ difficulty });
  body += angleMark(f(A), f(Bv), f(Cv), 18, `${a}°`, { color: INK, size: 13 }) + angleMark(f(Cv), f(A), f(Dv), 22, `${x}°`, { color: INK, size: 13 }) + angleMark(f(Bv), f(A), f(Gv), 24, "?");
  return problem({
    prompt: `삼각형 ABC의 바깥쪽에 변 AB, AC를 한 변으로 하는 정사각형 ADEB, ACFG를 그렸습니다. ∠BAC = ${a}°, ∠ACD = ${x}°일 때, ∠ABG는 몇 도인가요?`,
    subtype: "rot-square", html: svg(320, 260, body + nm, "삼각형의 두 변 바깥에 그린 정사각형"), answer: deg(ans),
    solution: `AD = AB, AC = AG, ∠DAC = ∠BAG = 90 + ${a} = ${90 + a}°이므로 △ADC ≡ △ABG(SAS 합동)입니다. ∠ABG = ∠ADC이고, 삼각형 ADC에서 ∠ADC = 180 − ${90 + a} − ${x} = ${ans}°입니다.`,
    family: "rot-square-side", meta: { a, x }
  });
}

// 4. 이등변삼각형을 한 꼭짓점을 중심으로 돌린 그림의 각
function c3RotateIsosceles({ difficulty = 2 }) {
  const b = randomInt(10, 15) * 5, th = randomInt(3, Math.floor((b - 10) / 5)) * 5;
  const C = P(0, 0), Bv = P(-1, 0), A = P(-0.5, 0.5 * Math.tan(b * R));
  const Ev = rot(Bv, C, -th), Dv = rot(A, C, -th);
  const F = meet(Dv, Ev, A, C);
  if (!F || F.x > 0 || F.x < A.x) return c3RotateIsosceles({ difficulty });
  const ecf = angleAt(C, Ev, F), efc = angleAt(F, Ev, C);
  if (!near(ecf, b - th, 1e-6) || !near(efc, 180 - 2 * b + th, 1e-6)) return c3RotateIsosceles({ difficulty });
  const ask = difficulty >= 3 ? sample(["EFC", "AFD"]) : "EFC";
  const ans = ask === "EFC" ? 180 - 2 * b + th : 180 - 2 * b + th;   // 맞꼭지각
  const f = fitter([A, Bv, C, Dv, Ev], 300, 240), c = f(centroid([A, Bv, C, Dv, Ev]));
  const sc = scene(300, 240);
  sc.poly([f(A), f(Bv), f(C)], { fill: PALE }).poly([f(Dv), f(Ev), f(C)], { fill: "rgba(230,239,232,.75)", color: GREEN })
    .mark(tick(f(A), f(Bv)), lerp(f(A), f(Bv), 0.5), 7).mark(tick(f(A), f(C)), lerp(f(A), f(C), 0.5), 7)
    .angle(f(Bv), f(C), f(A), 20, `${b}°`, { color: INK, size: 13 }).angle(f(C), f(Bv), f(Ev), 34, `${th}°`, { color: GREEN, size: 13 });
  if (ask === "EFC") sc.angle(f(F), f(Ev), f(C), 14, "?"); else sc.angle(f(F), f(A), f(Dv), 14, "?");
  [[A, "A"], [Bv, "B"], [C, "C"], [Dv, "D"], [Ev, "E"]].forEach(([p, n]) => sc.name(f(p), n, c));
  sc.name(f(F), "F", null, { size: 13, k: 12 });
  const body = sc.html();
  return problem({
    prompt: `선분 AB와 선분 AC의 길이가 같은 이등변삼각형 ABC에서 ∠ABC = ${b}°입니다. 이 삼각형을 꼭짓점 C를 중심으로 ${th}°만큼 돌린 것이 삼각형 DEC입니다(점 A → D, 점 B → E). 선분 DE와 선분 AC의 교점을 F라 할 때, ∠${ask}는 몇 도인가요?`,
    subtype: "rot-isosceles", html: svg(300, 240, body, "돌린 이등변삼각형"), answer: deg(ans),
    solution: `돌려도 각은 그대로이므로 ∠DEC = ∠ABC = ${b}°입니다. ∠BCE = ${th}°이고 ∠ACB = ${b}°이므로 ∠ECF = ${b} − ${th} = ${b - th}°입니다. 삼각형 EFC에서 ∠EFC = 180 − ${b} − ${b - th} = ${180 - 2 * b + th}°${ask === "AFD" ? `이고, ∠AFD는 그 맞꼭지각이라 ${ans}°` : ""}입니다.`,
    family: `rot-iso-${ask}`, meta: { b, th }
  });
}

// 5. 돌려서 겹치는 삼각형으로 길이·넓이 구하기
function c3RotateLength({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["equilateral", "squares"]) : sample(["equilateral", "squares", "kite", "kite"]);
  if (kind === "equilateral") {
    const s = randomInt(4, 9), e = s + randomInt(2, 6);
    const B = P(0, 0), C = P(s, 0), E = P(e, 0), A = polar(B, s, 60);
    // △ABC, △ADE 정삼각형 — A를 중심으로 C → B로 돌리는 방향으로 E → D
    const turn = Math.atan2(B.y - A.y, B.x - A.x) / R - Math.atan2(C.y - A.y, C.x - A.x) / R;
    const D = rot(E, A, ((turn % 360) + 540) % 360 - 180);
    if (!near(dist(B, D), e - s, 1e-6)) return c3RotateLength({ difficulty });
    const f = fitter([A, B, C, D, E], 320, 240), c = f(centroid([A, B, E, D]));
    const body = poly([f(A), f(B), f(C)], { fill: PALE }) + poly([f(A), f(D), f(E)], { fill: "rgba(230,239,232,.6)", color: GREEN }) + line(f(B), f(D), { color: MARK })
      + dim(f(B), f(C), c, `${s}cm`) + dim(f(B), f(E), P(f(B).x, f(B).y - 40), `${e}cm`, { off: 26 }) + dim(f(B), f(D), c, "?")
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(D), "D"], [f(E), "E"]], c);
    return problem({
      prompt: `한 변이 ${s}cm인 정삼각형 ABC의 변 BC를 C 쪽으로 늘인 직선 위에 선분 BE가 ${e}cm가 되도록 점 E를 잡고, 정삼각형 ADE를 그렸습니다. 선분 BD의 길이는 몇 cm인가요?`,
      subtype: "rot-length", html: svg(320, 240, body, "두 정삼각형과 선분 BD"), answer: `${e - s}cm`,
      solution: `AC = AB, AE = AD, ∠CAE = ∠BAD(= 60° − ∠DAC)이므로 △ACE ≡ △ABD(SAS 합동)입니다. 그래서 BD = CE = ${e} − ${s} = ${e - s}cm입니다.`,
      family: "rot-length-equilateral", meta: { s, e }
    });
  }
  if (kind === "squares") {
    const [a, b, g] = sample([[12, 5, 13], [15, 8, 17], [12, 9, 15], [16, 12, 20], [24, 7, 25], [20, 15, 25], [24, 10, 26], [21, 20, 29]]);
    const C = P(0, 0), Bv = P(-a, 0), A = P(-a, a), Dv = P(0, a), E = P(b, 0), G = P(0, b), F = P(b, b);
    const f = fitter([A, Bv, C, Dv, E, F], 320, 230), c = f(P(-a / 2, a / 2));
    const body = poly([f(A), f(Bv), f(C), f(Dv)], { fill: PALE }) + poly([f(G), f(C), f(E), f(F)], { fill: "rgba(230,239,232,.7)", color: GREEN })
      + line(f(Bv), f(G), { color: GREEN }) + line(f(Dv), f(E), { color: MARK }) + dim(f(Bv), f(G), P(f(Bv).x + 10, f(Bv).y - 60), `${g}cm`, { off: 10 })
      + dim(f(Bv), f(C), P(f(Bv).x, f(Bv).y - 30), `${a}cm`, { off: 14 }) + dim(f(C), f(E), P(f(C).x, f(C).y - 30), `${b}cm`, { off: 14 })
      + names([[f(A), "A"], [f(Bv), "B"], [f(C), "C"], [f(Dv), "D"], [f(E), "E"], [f(F), "F"], [f(G), "G"]], f(P(-a / 3, a / 3)));
    return problem({
      prompt: `정사각형 ABCD와 정사각형 GCEF가 꼭짓점 C를 함께 쓰고, 점 G는 변 CD 위에, 점 E는 변 BC를 늘인 직선 위에 있습니다. 선분 BG가 ${g}cm일 때, 선분 DE는 몇 cm인가요?`,
      subtype: "rot-length", html: svg(320, 230, body, "꼭짓점을 함께 쓰는 두 정사각형"), answer: `${g}cm`,
      solution: `CB = CD, CG = CE, ∠BCG = ∠DCE = 90°이므로 △BCG ≡ △DCE(SAS 합동)입니다. △BCG를 C를 중심으로 90° 돌리면 △DCE와 겹치므로 DE = BG = ${g}cm입니다(정사각형의 한 변은 쓰지 않아도 됩니다).`,
      family: "rot-length-squares", meta: { a, b }
    });
  }
  // 두 각이 직각이고 이웃한 두 변이 같은 사각형 — 돌려 붙이면 정사각형
  const h = randomInt(3, 9), d = randomInt(1, h - 1), e = 2 * h - d;
  const A = P(0, 0), Bv = P(e, 0), Dv = P(0, d), C = P(h, h), E = P(h, 0);
  if (!near(dist(C, Bv), dist(C, Dv), 1e-9) || !near(angleAt(C, Bv, Dv), 90, 1e-6)) return c3RotateLength({ difficulty });
  const f = fitter([A, Bv, C, Dv], 280, 230), c = f(centroid([A, Bv, C, Dv]));
  const body = poly([f(A), f(Bv), f(C), f(Dv)], { fill: PALE }) + line(f(C), f(E), { color: GREEN, dash: "5 4" }) + rightMark(f(A), f(Bv), f(Dv)) + rightMark(f(C), f(Bv), f(Dv)) + rightMark(f(E), f(C), f(Bv), 8)
    + tick(f(C), f(Bv)) + tick(f(C), f(Dv)) + dim(f(C), f(E), P(f(E).x - 40, f(E).y - 20), `${h}cm`)
    + names([[f(A), "A"], [f(Bv), "B"], [f(C), "C"], [f(Dv), "D"], [f(E), "E"]], c);
  return problem({
    prompt: `사각형 ABCD에서 ∠DAB = ∠BCD = 90°이고 변 CB와 변 CD의 길이가 같습니다. 꼭짓점 C에서 변 AB에 수직으로 그은 선분 CE가 ${h}cm일 때, 사각형 ABCD의 넓이는 몇 ㎠인가요?`,
    subtype: "rot-length", html: svg(280, 230, body, "두 각이 직각인 사각형"), answer: `${h * h}㎠`,
    solution: `C에서 AD의 늘인 선에 수직선 CF를 그으면 △CEB ≡ △CFD(CB = CD, 직각, ∠ECB = ∠FCD)입니다. △CEB를 C를 중심으로 90° 돌려 △CFD 자리에 붙이면 사각형 ABCD는 한 변이 ${h}cm인 정사각형 AECF와 넓이가 같습니다. 넓이 = ${h} × ${h} = ${h * h}㎠입니다.`,
    family: "rot-length-kite", meta: { h, d }
  });
}

// 6. 가운데 점 — 반 바퀴(180°) 돌리면 겹치는 두 삼각형
function c3MidpointHalfTurn({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["area", "areaBack"]) : sample(["area", "areaBack", "foot", "foot", "extend"]);
  if (kind === "area" || kind === "areaBack") {
    const top = randomInt(3, 8), bottom = top + randomInt(2, 7), off = randomInt(-1, 3) * 0.5;
    const B = P(0, 0), C = P(bottom, 0), A = P(off + 0.6, 4), Dd = P(off + 0.6 + top, 4);
    const back = kind === "areaBack";
    const M = back ? lerp(C, Dd, 0.5) : lerp(A, B, 0.5);
    const T = randomInt(6, 24) * (back ? 1 : 2);
    const f = fitter([A, B, C, Dd], 300, 200), c = f(centroid([A, B, C, Dd]));
    const tri = back ? [A, B, M] : [M, C, Dd];
    const body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + poly(tri.map(f), { fill: YELLOW }) + parMark(f(A), f(Dd)) + parMark(f(B), f(C))
      + (back ? tick(f(C), f(M)) + tick(f(M), f(Dd)) : tick(f(A), f(M)) + tick(f(M), f(B))) + nameOut(f(M), "M", c, 14)
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c);
    return problem({
      prompt: back
        ? `변 AD와 변 BC가 평행한 사다리꼴 ABCD에서 점 M은 변 CD의 가운데 점입니다. 색칠한 삼각형 ABM의 넓이가 ${T}㎠일 때, 사다리꼴 ABCD의 넓이는 몇 ㎠인가요?`
        : `변 AD와 변 BC가 평행한 사다리꼴 ABCD의 넓이가 ${T}㎠입니다. 점 M이 변 AB의 가운데 점일 때, 색칠한 삼각형 MCD의 넓이는 몇 ㎠인가요?`,
      subtype: "half-turn", html: svg(300, 200, body, "사다리꼴과 한 변의 가운데 점"), answer: back ? `${2 * T}㎠` : `${T / 2}㎠`,
      solution: back
        ? `M을 중심으로 삼각형 MAD를 반 바퀴 돌려 선분 BC를 늘인 쪽에 붙이면 사다리꼴은 넓이가 같은 큰 삼각형 ABA′이 되고, BM은 그 삼각형을 반으로 나누는 선분이 됩니다. 그래서 사다리꼴의 넓이 = 삼각형 ABM × 2 = ${2 * T}㎠입니다.`
        : `M을 중심으로 삼각형 MAD를 반 바퀴 돌리면 점 A는 점 B로 가고, 선분 DM은 같은 길이로 M 너머까지 이어집니다. 사다리꼴과 넓이가 같은 큰 삼각형이 생기고, CM은 그 삼각형을 반으로 나눕니다. 그래서 삼각형 MCD = ${T} ÷ 2 = ${T / 2}㎠입니다.`,
      family: `half-turn-${kind}`, meta: { T }
    });
  }
  if (kind === "extend") {
    const s = randomInt(5, 14), side = randomInt(4, 9), ang = randomInt(11, 15) * 5;
    const B = P(0, 0), C = P(s, 0), A = polar(B, side * 0.8, ang), Dd = add(A, P(s, 0)), E = lerp(C, Dd, 0.5), F = meet(A, E, B, C);
    if (!near(dist(B, F), 2 * s, 1e-6)) return c3MidpointHalfTurn({ difficulty });
    const f = fitter([A, B, F, Dd], 330, 190), c = f(centroid([A, B, C, Dd]));
    const body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + line(f(C), f(F)) + line(f(A), f(F), { color: GREEN }) + tick(f(C), f(E)) + tick(f(E), f(Dd))
      + dim(f(B), f(C), P(f(B).x, f(B).y - 40), `${s}cm`) + dim(f(B), f(F), P(f(B).x, f(B).y - 40), "?", { off: 30 })
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"], [f(F), "F"]], c) + nameOut(f(E), "E", P(f(E).x - 30, f(E).y), 12);
    return problem({
      prompt: `평행사변형 ABCD에서 점 E는 변 CD의 가운데 점입니다. 선분 AE를 늘인 선이 변 BC를 늘인 선과 만나는 점을 F라 하고, 변 BC는 ${s}cm입니다. 선분 BF는 몇 cm인가요?`,
      subtype: "half-turn", html: svg(330, 190, body, "평행사변형과 가운데 점으로 늘인 선분"), answer: `${2 * s}cm`,
      solution: `E를 중심으로 삼각형 EDA를 반 바퀴 돌리면 D는 C로, A는 F로 갑니다(ED = EC, 맞꼭지각, AD ∥ BF로 엇각). 그래서 CF = DA = BC = ${s}cm이고 BF = ${s} + ${s} = ${2 * s}cm입니다.`,
      family: "half-turn-extend", meta: { s }
    });
  }
  // foot: 평행사변형 ABCD, E는 CD의 가운데 점, A에서 BE에 내린 수선의 발 H → DA = DH
  const p = randomInt(6, 12) * 5, qv = randomInt(3, 7) * 5;
  if (p + qv >= 90) return c3MidpointHalfTurn({ difficulty });
  const l = 1, c0 = l * Math.sin((p + qv) * R) / (2 * Math.tan(qv * R)) - l * Math.cos((p + qv) * R) / 2;
  if (c0 < 0.6 || c0 > 2.4) return c3MidpointHalfTurn({ difficulty });
  const B = P(0, 0), C = P(c0, 0), A = polar(B, l, p + qv), Dd = add(A, P(c0, 0)), E = lerp(C, Dd, 0.5), H = foot(A, B, E);
  const ans = 2 * qv;
  if (!near(angleAt(B, E, C), qv, 1e-6) || !near(angleAt(Dd, A, H), ans, 1e-6) || !near(dist(Dd, H), dist(Dd, A), 1e-9)) return c3MidpointHalfTurn({ difficulty });
  const f = fitter([A, B, C, Dd], 320, 200), c = f(centroid([A, B, C, Dd]));
  const body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + line(f(B), f(E)) + line(f(A), f(H), { color: GREEN }) + line(f(Dd), f(H), { color: MARK, dash: "5 4" })
    + rightMark(f(H), f(A), f(B), 8) + tick(f(C), f(E)) + tick(f(E), f(Dd)) + angleMark(f(B), f(A), f(H), 26, `${p}°`, { color: INK, size: 13 }) + angleMark(f(B), f(E), f(C), 44, `${qv}°`, { color: INK, size: 13 })
    + angleMark(f(Dd), f(A), f(H), 18, "?") + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + nameOut(f(E), "E", c, 13) + text(f(H).x - 8, f(H).y + 14, "H", { size: 13, weight: 700 });
  return problem({
    prompt: `평행사변형 ABCD에서 점 E는 변 CD의 가운데 점이고, 점 A에서 선분 BE에 내린 수선의 발을 H라 합니다. ∠ABH = ${p}°, ∠EBC = ${qv}°일 때, ∠ADH는 몇 도인가요?`,
    subtype: "half-turn", html: svg(320, 200, body, "평행사변형과 수선의 발"), answer: deg(ans),
    solution: `변 AD와 선분 BE를 늘여 만나는 점을 F라 하면, E를 중심으로 반 바퀴 돌린 △ECB와 △EDF가 겹쳐 DF = BC = AD입니다. 그러면 D는 직각삼각형 AHF의 빗변 AF의 가운데 점이라 DH = DA = DF(탈레스의 반원)입니다. ∠AFH = ∠EBC = ${qv}°(엇각)이므로 ∠DAH = 90 − ${qv} = ${90 - qv}°이고, 이등변삼각형 ADH에서 ∠ADH = 180 − 2 × ${90 - qv} = ${ans}°입니다.`,
    family: "half-turn-foot", meta: { p, q: qv }
  });
}

// 7. 정삼각형과 60°를 보는 점 — BD + DC = AD
function c3Equilateral60Sum({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sum" : sample(["sum", "back"]);
  const s = randomInt(12, 30);
  const B = P(0, 0), C = P(1, 0), A = polar(B, 1, 60), O = centroid([A, B, C]), Rr = dist(O, A);
  // D는 외접원의 호 BC(A 반대쪽) 위 — 각 위치 u(0~1)로
  const onArc = (u) => polar(O, Rr, -150 + 120 * u);
  let D, d, bd, dc;
  if (kind === "sum") {
    const lo = s + 1, hi = Math.floor(s * 2 / Math.sqrt(3) - 0.2);
    if (hi < lo) return c3Equilateral60Sum({ difficulty });
    d = randomInt(lo, hi);
    let a = 0.02, b = 0.5;
    for (let k = 0; k < 60; k += 1) { const m = (a + b) / 2; if (dist(A, onArc(m)) * s < d) a = m; else b = m; }
    D = onArc((a + b) / 2);
  } else {
    bd = randomInt(3, 12); dc = randomInt(3, 12);
    if (bd === dc) dc += 1;
    let a = 0.01, b = 0.99;
    for (let k = 0; k < 60; k += 1) { const m = (a + b) / 2; const Dm = onArc(m); if (dist(B, Dm) / dist(Dm, C) < bd / dc) a = m; else b = m; }
    D = onArc((a + b) / 2);
  }
  if (!near(angleAt(D, A, B), 60, 1e-6)) return c3Equilateral60Sum({ difficulty });
  const f = fitter([A, B, C, D], 260, 260), c = f(centroid([A, B, C]));
  let body = poly([f(A), f(B), f(C)], { fill: PALE }) + line(f(B), f(D)) + line(f(D), f(C)) + line(f(A), f(D), { color: GREEN }) + angleMark(f(D), f(A), f(B), 20, "60°", { color: INK, size: 13 })
    + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(D), "D"]], c);
  if (kind === "sum") {
    body += dim(f(A), f(B), c, `${s}cm`) + dim(f(A), f(D), P(f(A).x + 40, f(A).y), `${d}cm`, { off: 10 });
    return problem({
      prompt: `정삼각형 ABC의 변 BC 아래쪽에 점 D를 ∠ADB = 60°가 되도록 잡았더니 선분 AD가 ${d}cm였습니다. 정삼각형의 한 변이 ${s}cm일 때, (선분 BD) + (선분 DC)는 몇 cm인가요?`,
      subtype: "sixty-sum", html: svg(260, 260, body, "정삼각형과 60°를 보는 점"), answer: `${d}cm`,
      solution: `선분 AD 위에 DE = DB가 되는 점 E를 잡으면 ∠ADB = 60°라 △EBD는 정삼각형입니다. BA = BC, BE = BD, ∠ABE = ∠CBD이므로 △ABE ≡ △CBD(SAS 합동) — B를 중심으로 60° 돌린 것입니다. 그래서 AE = CD이고 AD = AE + ED = DC + BD = ${d}cm입니다(한 변의 길이는 쓰지 않습니다).`,
      family: "sixty-sum", meta: { s, d }
    });
  }
  body += dim(f(B), f(D), c, `${bd}cm`) + dim(f(D), f(C), c, `${dc}cm`) + dim(f(A), f(D), P(f(A).x + 40, f(A).y), "?", { off: 10 });
  return problem({
    prompt: `정삼각형 ABC의 변 BC 아래쪽에 점 D를 ∠ADB = 60°가 되도록 잡았더니 선분 BD가 ${bd}cm, 선분 DC가 ${dc}cm였습니다. 선분 AD는 몇 cm인가요?`,
    subtype: "sixty-sum", html: svg(260, 260, body, "정삼각형과 60°를 보는 점"), answer: `${bd + dc}cm`,
    solution: `AD 위에 DE = DB인 점 E를 잡으면 △EBD는 정삼각형이고, B를 중심으로 60° 돌리면 △ABE와 △CBD가 겹칩니다(SAS 합동). 그래서 AE = DC이고 AD = DC + BD = ${dc} + ${bd} = ${bd + dc}cm입니다.`,
    family: "sixty-sum-back", meta: { bd, dc }
  });
}

// 8. 정사각형 안의 45° — 돌려 붙이면 EF = BE + DF
const SQ45 = [[6, 2, 3], [6, 3, 2], [12, 4, 6], [12, 6, 4], [15, 3, 10], [15, 10, 3], [20, 5, 12], [20, 12, 5], [30, 6, 20], [30, 20, 6], [28, 7, 15], [28, 15, 7]];
function c3Square45Turn({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["sum", "perimeter"]) : sample(["sum", "diff", "perimeter", "angle", "angle"]);
  if (kind === "angle") {
    const x = randomInt(2, 8) * 5;
    const A = P(0, 1), B = P(0, 0), C = P(1, 0), Dd = P(1, 1);
    const E = P(Math.tan(x * R), 0), F = P(1, 1 - Math.tan((45 - x) * R));
    const ask = sample(["AEF", "AFE"]), ans = ask === "AEF" ? 90 - x : 45 + x;
    if (!near(angleAt(ask === "AEF" ? E : F, A, ask === "AEF" ? F : E), ans, 1e-6) || !near(angleAt(A, E, F), 45, 1e-6)) return c3Square45Turn({ difficulty });
    const f = fitter([A, B, C, Dd], 240, 240), c = f(P(0.5, 0.5));
    const body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + poly([f(A), f(E), f(F)], { fill: SOFT }) + angleMark(f(A), f(E), f(F), 26, "45°", { color: INK, size: 13 })
      + angleMark(f(A), f(B), f(E), 46, `${x}°`, { color: INK, size: 13 }) + angleMark(ask === "AEF" ? f(E) : f(F), f(A), ask === "AEF" ? f(F) : f(E), 16, "?")
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + nameOut(f(E), "E", c, 13) + nameOut(f(F), "F", c, 13);
    return problem({
      prompt: `정사각형 ABCD의 변 BC 위에 점 E, 변 CD 위에 점 F를 ∠EAF = 45°가 되도록 잡았습니다. ∠BAE = ${x}°일 때, ∠${ask}는 몇 도인가요?`,
      subtype: "square45", html: svg(240, 240, body, "정사각형 안의 45°"), answer: deg(ans),
      solution: `△ADF를 A를 중심으로 90° 돌려 AB에 붙이면(F → F′) ∠EAF′ = ${x} + ${45 - x} = 45° = ∠EAF이므로 △AEF ≡ △AEF′(SAS 합동)입니다. ${ask === "AEF" ? `그래서 ∠AEF = ∠AEB = 90 − ${x} = ${ans}°입니다.` : `그래서 ∠AFE = ∠AF′E = ∠AFD = 90 − ${45 - x} = ${ans}°입니다.`}`,
      family: `square45-angle-${ask}`, meta: { x }
    });
  }
  const [a, b, d] = sample(SQ45), e = b + d;
  const A = P(0, a), B = P(0, 0), C = P(a, 0), Dd = P(a, a), E = P(b, 0), F = P(a, a - d);
  if (!near(angleAt(A, E, F), 45, 1e-6) || !near(dist(E, F), e, 1e-6)) return c3Square45Turn({ difficulty });
  const f = fitter([A, B, C, Dd], 250, 250), c = f(P(a / 2, a / 2));
  let body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + poly([f(A), f(E), f(F)], { fill: SOFT }) + angleMark(f(A), f(E), f(F), 26, "45°", { color: INK, size: 13 })
    + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + nameOut(f(E), "E", c, 13) + nameOut(f(F), "F", c, 13);
  const out = P(a / 2, a / 2);
  if (kind === "perimeter") {
    body += dim(f(A), f(B), f(out), `${a}cm`);
    return problem({
      prompt: `한 변이 ${a}cm인 정사각형 ABCD의 변 BC 위에 점 E, 변 CD 위에 점 F를 ∠EAF = 45°가 되도록 잡았습니다. 삼각형 ECF의 둘레는 몇 cm인가요?`,
      subtype: "square45", html: svg(250, 250, body, "정사각형 안의 45°"), answer: `${2 * a}cm`,
      solution: `△ADF를 A를 중심으로 90° 돌려 붙이면 △AEF와 겹치는 짝이 생겨 EF = BE + DF입니다. 삼각형 ECF의 둘레 = EC + CF + EF = EC + CF + BE + DF = BC + CD = ${a} + ${a} = ${2 * a}cm입니다.`,
      family: "square45-perimeter", meta: { a }
    });
  }
  if (kind === "diff") {
    body += dim(f(B), f(E), f(out), `${b}cm`) + dim(f(E), f(F), f(out), `${e}cm`) + dim(f(Dd), f(F), f(out), "?");
    return problem({
      prompt: `정사각형 ABCD의 변 BC 위에 점 E, 변 CD 위에 점 F를 ∠EAF = 45°가 되도록 잡았습니다. 선분 BE가 ${b}cm, 선분 EF가 ${e}cm일 때, 선분 DF는 몇 cm인가요?`,
      subtype: "square45", html: svg(250, 250, body, "정사각형 안의 45°"), answer: `${d}cm`,
      solution: `△ADF를 A를 중심으로 90° 돌려 F를 BC의 늘인 선 위 F′에 붙이면 ∠EAF′ = 90 − 45 = 45° = ∠EAF, AF′ = AF이므로 △AEF ≡ △AEF′(SAS 합동)입니다. 그래서 EF = EF′ = BE + DF이고 DF = ${e} − ${b} = ${d}cm입니다.`,
      family: "square45-diff", meta: { a, b, d }
    });
  }
  body += dim(f(B), f(E), f(out), `${b}cm`) + dim(f(Dd), f(F), f(out), `${d}cm`) + dim(f(E), f(F), f(out), "?");
  return problem({
    prompt: `정사각형 ABCD의 변 BC 위에 점 E, 변 CD 위에 점 F를 ∠EAF = 45°가 되도록 잡았습니다. 선분 BE가 ${b}cm, 선분 DF가 ${d}cm일 때, 선분 EF는 몇 cm인가요?`,
    subtype: "square45", html: svg(250, 250, body, "정사각형 안의 45°"), answer: `${e}cm`,
    solution: `△ADF를 A를 중심으로 90° 돌려 F를 BC의 늘인 선 위 F′에 붙이면 ∠EAF′ = 45° = ∠EAF, AF′ = AF이므로 △AEF ≡ △AEF′(SAS 합동)입니다. 그래서 EF = EF′ = BE + BF′ = ${b} + ${d} = ${e}cm입니다.`,
    family: "square45-sum", meta: { a, b, d }
  });
}

// ════ 2단원 탈레스의 반원 ════
const arcPath = (c, r, a1, a2, { color = GREEN, width = 4 } = {}) => {   // 그림 좌표, 각은 수학 방향(반시계)
  const p1 = P(c.x + r * Math.cos(a1 * R), c.y - r * Math.sin(a1 * R)), p2 = P(c.x + r * Math.cos(a2 * R), c.y - r * Math.sin(a2 * R));
  const span = ((a2 - a1) % 360 + 360) % 360;
  return `<path d="M ${f1(p1.x)} ${f1(p1.y)} A ${f1(r)} ${f1(r)} 0 ${span > 180 ? 1 : 0} 0 ${f1(p2.x)} ${f1(p2.y)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity=".55"/>`;
};
// 원 그림 틀: 가운데 o, 반지름 r, 위치각(수학 방향) → 그림 점
const ringAt = (o, r) => (a) => P(o.x + r * Math.cos(a * R), o.y - r * Math.sin(a * R));
const outLabel = (o, r, a, t, k = 15) => text(o.x + (r + k) * Math.cos(a * R), o.y - (r + k) * Math.sin(a * R), t, { size: 14, weight: 700 });

// 9. 중심각과 호 — 호의 길이는 중심각에 정비례
function c3ArcCentralAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["ratio", "inscribed"]) : sample(["parallel", "chord", "secant", "ratio", "inscribed"]);
  const o = P(150, 140), r = 95, at = ringAt(o, r);
  const base = circle(o, r, { fill: "#fff" }) + dot(o, 3) + text(o.x + 4, o.y + 14, "O", { size: 13, weight: 700 });
  if (kind === "parallel") {
    const x = sample([20, 30, 36, 40, 45]), g = gcd(x, 180 - 2 * x), L = randomInt(1, 4) * (x / g), ans = L * (180 - 2 * x) / x;
    // 반원: A(180°), B(0°), D(x), C(180 − 2x 에서 A로부터) — C는 위치각 2x
    const A = at(180), B = at(0), D = at(x), C = at(2 * x);
    const body = `<path d="M ${f1(A.x)} ${f1(A.y)} A ${r} ${r} 0 0 1 ${f1(B.x)} ${f1(B.y)} Z" fill="#fff" stroke="${INK}" stroke-width="2"/>` + dot(o, 3) + text(o.x, o.y + 15, "O", { size: 13, weight: 700 })
      + line(A, C) + line(o, D) + line(o, C, { dash: "4 4" }) + parMark(A, C) + parMark(o, D) + arcPath(o, r, x, 2 * x) + arcPath(o, r, 2 * x, 180, { color: MARK })
      + outLabel(o, r, 1.5 * x, `${L}cm`, 20) + outLabel(o, r, 90 + x, "?", 18) + outLabel(o, r, 180, "A") + outLabel(o, r, 0, "B") + outLabel(o, r, 2 * x, "C") + outLabel(o, r, x, "D") + angleMark(o, B, D, 22, `${x}°`, { color: INK, size: 13 });
    return problem({
      prompt: `선분 AB를 지름으로 하는 반원(중심 O)에서 현 AC와 반지름 OD가 평행하고 ∠DOB = ${x}°입니다. 호 CD의 길이가 ${L}cm일 때, 호 AC의 길이는 몇 cm인가요?`,
      subtype: "arc", html: svg(300, 165, body, "반원과 평행한 현"), answer: `${ans}cm`,
      solution: `OA = OC라 △OAC는 이등변삼각형이고, AC ∥ OD에서 ∠CAO = ∠DOB = ${x}°(동위각), ∠ACO = ∠COD(엇각)입니다. 그래서 ∠ACO = ∠CAO = ${x}°, ∠COD = ${x}°, ∠AOC = 180 − 2 × ${x} = ${180 - 2 * x}°입니다. 호의 길이는 중심각에 비례하므로 호 AC = ${L} × ${180 - 2 * x} ÷ ${x} = ${ans}cm입니다.`,
      family: "arc-parallel", meta: { x, L }
    });
  }
  if (kind === "chord") {
    const p = randomInt(2, 9), qq = randomInt(3, 14), ask = difficulty >= 3 ? "round" : sample(["CD", "round"]);
    const half = 2 * p + qq, aAB = 180 * p / half, aBC = 180 * qq / half;
    const A = at(180), Dd = at(0), Bv = at(180 - aAB), Cv = at(aAB);
    const body = base + line(A, Dd) + line(Bv, Cv) + parMark(Bv, Cv) + parMark(A, o) + arcPath(o, r, 180 - aAB, 180) + arcPath(o, r, aAB, 180 - aAB, { color: MARK })
      + outLabel(o, r, 180 - aAB / 2, `${p}cm`, 22) + outLabel(o, r, 90, `${qq}cm`, 16) + (ask === "CD" ? outLabel(o, r, aAB / 2, "?", 18) : "")
      + outLabel(o, r, 180, "A") + outLabel(o, r, 0, "D") + outLabel(o, r, 180 - aAB, "B") + outLabel(o, r, aAB, "C");
    return problem({
      prompt: ask === "CD"
        ? `선분 AD는 원 O의 지름이고 현 BC는 지름 AD와 평행합니다. 호 AB가 ${p}cm, 호 BC가 ${qq}cm일 때, 호 CD는 몇 cm인가요?`
        : `선분 AD는 원 O의 지름이고 현 BC는 지름 AD와 평행합니다. 호 AB가 ${p}cm, 호 BC가 ${qq}cm일 때, 원의 둘레는 몇 cm인가요?`,
      subtype: "arc", html: svg(300, 290, body, "지름과 평행한 현"), answer: ask === "CD" ? `${p}cm` : `${2 * half}cm`,
      solution: `OB = OC라 ∠OBC = ∠OCB이고, BC ∥ AD에서 ∠AOB = ∠OBC, ∠DOC = ∠OCB(엇각)입니다. 그래서 ∠AOB = ∠DOC이고 호 AB = 호 CD = ${p}cm입니다.${ask === "round" ? ` 반원의 호 = ${p} + ${qq} + ${p} = ${half}cm이므로 원의 둘레는 ${2 * half}cm입니다.` : ""}`,
      family: `arc-chord-${ask}`, meta: { p, q: qq }
    });
  }
  if (kind === "secant") {
    const y = sample([15, 18, 20, 24, 25, 28]), L = randomInt(2, 8), back = Math.random() < 0.5;
    // P는 지름 BA를 A 쪽으로 늘인 선 위, 할선 P → D → C, PD = OD
    const A = at(180), Bv = at(0), Dd = at(180 - y), Cv = at(3 * y), Pp = P(o.x - 2 * r * Math.cos(y * R), o.y);
    const body = base + line(Pp, Bv) + line(Pp, Cv) + line(o, Dd, { dash: "4 4" }) + line(o, Cv, { dash: "4 4" }) + tick(Pp, Dd) + tick(Dd, o)
      + arcPath(o, r, 180 - y, 180) + arcPath(o, r, 0, 3 * y, { color: MARK }) + angleMark(Pp, Bv, Dd, 30, `${y}°`, { color: INK, size: 13 })
      + outLabel(o, r, 180 - y / 2, back ? "?" : `${L}cm`, 20) + outLabel(o, r, 1.5 * y, back ? `${3 * L}cm` : "?", 18)
      + outLabel(o, r, 180, "A", 12) + outLabel(o, r, 0, "B") + outLabel(o, r, 180 - y, "D", 14) + outLabel(o, r, 3 * y, "C") + text(Pp.x - 12, Pp.y, "P", { size: 14, weight: 700 });
    return problem({
      prompt: `원 O의 지름 BA를 A 쪽으로 늘인 선 위의 점 P에서 그은 직선이 원과 두 점 D, C에서 만나고(D가 P에 가까움), 선분 PD와 선분 OD의 길이가 같습니다. ∠OPD = ${y}°${back ? `, 호 BC가 ${3 * L}cm일 때 호 AD` : `, 호 AD가 ${L}cm일 때 호 BC`}는 몇 cm인가요?`,
      subtype: "arc", html: svg(300 + 0, 290, body.replace(/^/, ""), "원 밖의 점에서 그은 직선"), answer: back ? `${L}cm` : `${3 * L}cm`,
      solution: `PD = OD라 ∠DOP = ∠DPO = ${y}°입니다. ∠ODC = ${y} + ${y} = ${2 * y}°(삼각형의 바깥각)이고, OD = OC라 ∠OCD = ${2 * y}°입니다. 삼각형 OPC에서 ∠COB = ∠OPC + ∠OCP = ${y} + ${2 * y} = ${3 * y}°(바깥각)입니다. 중심각이 ${y}° : ${3 * y}° = 1 : 3이므로 호 AD : 호 BC = 1 : 3 — ${back ? `호 AD = ${3 * L} ÷ 3 = ${L}cm` : `호 BC = ${L} × 3 = ${3 * L}cm`}입니다.`,
      family: `arc-secant-${back ? "back" : "go"}`, meta: { y, L }
    });
  }
  if (kind === "ratio") {
    const k = randomInt(2, 4), sums = [4, 5, 6, 8, 9, 10, 12, 15, 18, 20].filter((s) => s - 1 - k >= 2);
    const s = sample(sums), m = s - 1 - k, ang = 360 / s;
    const A = at(110), Bv = at(110 - ang), Cv = at(110 - ang - k * ang);
    const body = base + line(o, A) + line(o, Bv) + arcPath(o, r, 110 - ang, 110) + arcPath(o, r, 110 - ang * (k + 1), 110 - ang, { color: MARK }) + angleMark(o, A, Bv, 20, "?")
      + outLabel(o, r, 110, "A") + outLabel(o, r, 110 - ang, "B") + outLabel(o, r, 110 - ang * (k + 1), "C") + dot(A) + dot(Bv) + dot(Cv);
    return problem({
      prompt: `원 O 위에 세 점 A, B, C가 있습니다. 호 BC의 길이는 호 AB의 ${k}배이고, 남은 호 CA(A, B를 지나지 않는 쪽)의 길이는 호 AB의 ${m}배입니다. ∠AOB는 몇 도인가요?`,
      subtype: "arc", html: svg(300, 290, body, "원 위의 세 점"), answer: deg(ang),
      solution: `호의 길이는 중심각에 정비례합니다. 호 AB를 1로 보면 원 한 바퀴는 1 + ${k} + ${m} = ${s}이므로 ∠AOB = 360 ÷ ${s} = ${num(ang)}°입니다.`,
      family: "arc-ratio", meta: { k, m }
    });
  }
  // inscribed: 지름 AB, ∠CAB = x, 호 BC = L → 원의 둘레
  const x = sample([15, 18, 20, 30, 36, 45]), L = randomInt(2, 9), round = L * 180 / x;
  const A = at(180), Bv = at(0), Cv = at(2 * x);
  const body = base + line(A, Bv) + line(A, Cv) + line(o, Cv, { dash: "4 4" }) + arcPath(o, r, 0, 2 * x) + angleMark(A, Bv, Cv, 34, `${x}°`, { color: INK, size: 13 })
    + outLabel(o, r, x, `${L}cm`, 20) + outLabel(o, r, 180, "A") + outLabel(o, r, 0, "B") + outLabel(o, r, 2 * x, "C");
  return problem({
    prompt: `선분 AB는 원 O의 지름이고 점 C는 원 위의 점입니다. ∠CAB = ${x}°이고 호 BC의 길이가 ${L}cm일 때, 원의 둘레는 몇 cm인가요?`,
    subtype: "arc", html: svg(300, 290, body, "지름과 원 위의 점"), answer: `${round}cm`,
    solution: `OA = OC라 ∠OCA = ∠OAC = ${x}°이고, 바깥각 ∠COB = ${x} + ${x} = ${2 * x}°입니다. 호의 길이는 중심각에 비례하므로 원의 둘레 = ${L} × 360 ÷ ${2 * x} = ${round}cm입니다.`,
    family: "arc-inscribed", meta: { x, L }
  });
}

// 10. 원주각 — 지름 위의 원주각은 90°, 원주각은 중심각의 반
function c3InscribedAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["semi", "half"]) : sample(["semi", "half", "minor", "iso", "cross"]);
  const o = P(150, 140), r = 95, at = ringAt(o, r);
  const sc = scene(300, 290), lab = (a, t) => sc.name(at(a), t, o, { k: 15 });
  const base = () => sc.circle(o, r, { fill: "#fff" }).dot(o, 3).name(o, "O", null, { size: 13, k: 12 });
  if (kind === "semi") {
    const x = randomInt(4, 16) * 4, A = at(180), Bv = at(0), Pq = at(2 * x);   // ∠PAB = x → 호 PB의 중심각 2x
    base(); sc.line(A, Bv).line(A, Pq).line(Pq, Bv).angle(A, Bv, Pq, 32, `${x}°`, { color: INK, size: 13 }).angle(Bv, A, Pq, 24, "?"); lab(180, "A"); lab(0, "B"); lab(2 * x, "P");
    const body = sc.html();
    return problem({
      prompt: `선분 AB는 원 O의 지름이고 점 P는 원 위의 점입니다. ∠PAB = ${x}°일 때, ∠PBA는 몇 도인가요?`,
      subtype: "inscribed", html: svg(300, 290, body, "지름 위의 원주각"), answer: deg(90 - x),
      solution: `지름 위의 원주각은 90°입니다(OP를 그으면 이등변삼각형 둘의 밑각이 ●, ○이고 2● + 2○ = 180°라 ● + ○ = 90°). ∠APB = 90°이므로 ∠PBA = 180 − 90 − ${x} = ${90 - x}°입니다.`,
      family: "inscribed-semi", meta: { x }
    });
  }
  if (kind === "half" || kind === "minor") {
    const c = randomInt(10, 38) * 4, a0 = 270 - c / 2, A = at(a0), Bv = at(a0 + c);
    const minor = kind === "minor", Pp = at(minor ? 270 : 90 + randomInt(-25, 25));
    const ans = minor ? 180 - c / 2 : c / 2;
    base(); sc.line(o, A).line(o, Bv).line(Pp, A).line(Pp, Bv).angle(o, A, Bv, 22, `${c}°`, { color: INK, size: 13 }).angle(Pp, A, Bv, 20, "?");
    lab(a0, "A"); lab(a0 + c, "B"); lab(minor ? 270 : 90, "P");
    const body = sc.html();
    return problem({
      prompt: `원 O에서 ∠AOB = ${c}°입니다. 점 P가 ${minor ? "호 AB 가운데 작은 쪽" : "호 AB 가운데 큰 쪽"} 위에 있을 때, ∠APB는 몇 도인가요?`,
      subtype: "inscribed", html: svg(300, 290, body, "중심각과 원주각"), answer: deg(ans),
      solution: minor
        ? `점 P 반대쪽 호의 중심각은 360 − ${c} = ${360 - c}°이고, 원주각은 그 중심각의 반이므로 ∠APB = ${360 - c} ÷ 2 = ${ans}°입니다.`
        : `원주각은 같은 호에 대한 중심각의 반입니다(PO를 지나는 지름을 그으면 이등변삼각형의 바깥각으로 보입니다). ∠APB = ${c} ÷ 2 = ${ans}°입니다.`,
      family: `inscribed-${kind}`, meta: { c }
    });
  }
  if (kind === "iso") {
    const y = randomInt(10, 34) * 2, c = 180 - 2 * y, a0 = 270 - c / 2, A = at(a0), Bv = at(a0 + c), Pp = at(90 + randomInt(-20, 20));
    base(); sc.line(o, A).line(o, Bv).line(A, Bv).line(Pp, A).line(Pp, Bv).angle(A, Bv, o, 24, `${y}°`, { color: INK, size: 13 }).angle(Pp, A, Bv, 20, "?");
    lab(a0, "A"); lab(a0 + c, "B"); lab(90, "P");
    const body = sc.html();
    return problem({
      prompt: `원 O 위의 두 점 A, B에 대해 ∠OAB = ${y}°입니다. 점 P가 호 AB 가운데 큰 쪽 위에 있을 때, ∠APB는 몇 도인가요?`,
      subtype: "inscribed", html: svg(300, 290, body, "이등변삼각형 OAB와 원주각"), answer: deg(90 - y),
      solution: `OA = OB라 ∠OBA = ${y}°이고 ∠AOB = 180 − 2 × ${y} = ${c}°입니다. 원주각은 중심각의 반이므로 ∠APB = ${c} ÷ 2 = ${90 - y}°입니다.`,
      family: "inscribed-iso", meta: { y }
    });
  }
  // cross: 두 현 AC, BD가 원 안의 점 E에서 만남 — ∠AEB = ∠ACB + ∠DAC
  const x = randomInt(10, 30) * 1, w = randomInt(10, 30), g = randomInt(110, 190);   // 호 BC는 문제에 안 나오는 값이라 넓게 잡아 네 점이 한곳에 몰리지 않게
  const th0 = 270 - (2 * x + g + 2 * w) / 2, th = [th0, th0 + 2 * x, th0 + 2 * x + g, th0 + 2 * x + g + 2 * w];
  if (2 * x + g + 2 * w > 330) return c3InscribedAngle({ difficulty });
  const [A, Bv, Cv, Dd] = th.map((t) => at(t)), E = meet(A, Cv, Bv, Dd);
  if (!near(angleAt(Cv, A, Bv) , x, 1e-6) || !near(angleAt(E, A, Bv), x + w, 1e-6)) return c3InscribedAngle({ difficulty });
  sc.circle(o, r, { fill: "#fff" }).poly([A, Bv, Cv, Dd], { color: "#9aa8a0", width: 1.4 }).line(A, Cv).line(Bv, Dd)
    .angle(Cv, A, Bv, 26, `${x}°`, { color: INK, size: 13 }).angle(A, Dd, Cv, 26, `${w}°`, { color: INK, size: 13 }).angle(E, A, Bv, 16, "?");
  th.forEach((t, i) => lab(t, "ABCD"[i]));
  sc.name(E, "E", null, { size: 13, k: 12 });
  const body = sc.html();
  return problem({
    prompt: `원 위에 네 점 A, B, C, D가 차례로 있고, 현 AC와 현 BD가 점 E에서 만납니다. ∠ACB = ${x}°, ∠CAD = ${w}°일 때, ∠AEB는 몇 도인가요?`,
    subtype: "inscribed", html: svg(300, 290, body, "원 안에서 만나는 두 현"), answer: deg(x + w),
    solution: `같은 호 AB에 대한 원주각은 같으므로 ∠ADB = ∠ACB = ${x}°입니다. 삼각형 AED에서 ∠AEB는 바깥각이므로 ∠AEB = ∠EAD + ∠EDA = ${w} + ${x} = ${x + w}°입니다.`,
    family: "inscribed-cross", meta: { x, w }
  });
}

// 11. 원에 내접하는 사각형 — 마주 보는 두 각의 합은 180°
function c3CyclicQuad({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["opposite", "outer"]) : sample(["opposite", "outer", "center", "hexagon"]);
  const o = P(150, 140), r = 95, at = ringAt(o, r), sc = scene(300, kind === "outer" ? 300 : 290), lab = (a, t) => sc.name(at(a), t, o, { k: 15 });
  if (kind === "hexagon") {
    // 여섯 호(모두 짝수 도)의 합이 360이 되도록 고르게 나눈다
    const raw = Array.from({ length: 6 }, () => randomInt(10, 30)), tot = raw.reduce((s, v) => s + v, 0);
    const arcs = raw.map((v) => Math.round(v / tot * 180) * 2); arcs[5] = 360 - arcs.slice(0, 5).reduce((s, v) => s + v, 0);
    if (arcs[5] < 20) return c3CyclicQuad({ difficulty });
    const pos = arcs.reduce((acc, v) => [...acc, acc[acc.length - 1] + v], [100]).slice(0, 6), V = pos.map(at);
    const angle = (i) => 180 - (arcs[(i + 5) % 6] + arcs[i]) / 2;   // 꼭짓점 i의 안쪽 각
    const [B, Dd, F] = [angle(1), angle(3), angle(5)];
    sc.circle(o, r, { fill: "#fff" }).poly(V, { fill: PALE }).angle(V[1], V[0], V[2], 18, `${B}°`, { color: INK, size: 12 }).angle(V[3], V[2], V[4], 18, `${Dd}°`, { color: INK, size: 12 })
      .angle(V[5], V[4], V[0], 18, "?");
    pos.forEach((t, i) => lab(t, "ABCDEF"[i]));
    const body = sc.html();
    if (B + Dd + F !== 360) return c3CyclicQuad({ difficulty });
    return problem({
      prompt: `육각형 ABCDEF가 원에 내접합니다. ∠B = ${B}°, ∠D = ${Dd}°일 때, ∠F는 몇 도인가요?`,
      subtype: "cyclic", html: svg(300, 290, body, "원에 내접하는 육각형"), answer: deg(F),
      solution: `대각선 AC, CE, EA로 세 개의 내접사각형 ABCE … 대신 원주각으로 보면 ∠B = (호 AC 반대쪽 호)의 반, ∠D = (호 CE 반대쪽 호)의 반, ∠F = (호 EA 반대쪽 호)의 반입니다. 세 각이 보는 호를 모두 더하면 원 두 바퀴(720°)이므로 ∠B + ∠D + ∠F = 360°, ∠F = 360 − ${B} − ${Dd} = ${F}°입니다.`,
      family: "cyclic-hexagon", meta: { B, D: Dd }
    });
  }
  const pos = [215, 215 + randomInt(30, 60) * 2, 0, 0];
  // center는 호 BCD 쪽의 작은 중심각이 160°를 넘지 않게 제한한다.
  const bc = randomInt(30, 55), cd = randomInt(25, kind === "center" ? Math.min(50, 80 - bc) : 50);
  pos[2] = pos[1] + bc * 2; pos[3] = pos[2] + cd * 2;
  if (pos[3] - pos[0] > 330) return c3CyclicQuad({ difficulty });
  const [A, B, C, Dd] = pos.map(at);
  const arc = (i, j) => ((pos[j] - pos[i]) % 360 + 360) % 360;
  const angA = arc(1, 3) / 2, angB = arc(2, 0) / 2 + 0, angC = 180 - angA;
  if (kind === "opposite") {
    sc.circle(o, r, { fill: "#fff" }).poly([A, B, C, Dd], { fill: PALE }).angle(A, Dd, B, 22, `${angA}°`, { color: INK, size: 13 }).angle(C, B, Dd, 20, "?");
    pos.forEach((t, i) => lab(t, "ABCD"[i]));
    const body = sc.html();
    if (!near(angleAt(A, Dd, B), angA, 1e-6)) return c3CyclicQuad({ difficulty });
    return problem({
      prompt: `사각형 ABCD가 원에 내접하고 ∠DAB = ${angA}°입니다. ∠BCD는 몇 도인가요?`,
      subtype: "cyclic", html: svg(300, 290, body, "원에 내접하는 사각형"), answer: deg(angC),
      solution: `∠A와 ∠C는 원을 둘로 나눈 두 호에 대한 원주각이고, 두 호의 중심각을 더하면 360°이므로 ∠A + ∠C = 180°입니다. ∠BCD = 180 − ${angA} = ${angC}°입니다.`,
      family: "cyclic-opposite", meta: { a: angA }
    });
  }
  if (kind === "outer") {
    let ext = 0.45, E = add(C, mul(sub(C, B), ext));
    while (ext > 0.1 && (E.x < 24 || E.x > 276 || E.y < 24 || E.y > 276)) { ext -= 0.05; E = add(C, mul(sub(C, B), ext)); }   // 늘인 선이 그림 밖으로 나가지 않게
    sc.circle(o, r, { fill: "#fff" }).poly([A, B, C, Dd], { fill: PALE }).line(C, E).angle(A, Dd, B, 22, `${angA}°`, { color: INK, size: 13 }).angle(C, E, Dd, 18, "?");
    pos.forEach((t, i) => lab(t, "ABCD"[i]));
    sc.name(E, "E", null, { size: 13, base: Math.atan2(E.y - C.y, E.x - C.x), k: 12 });
    const body = sc.html();
    return problem({
      prompt: `원에 내접하는 사각형 ABCD에서 변 BC를 C 쪽으로 늘인 선 위에 점 E가 있습니다. ∠DAB = ${angA}°일 때, ∠DCE는 몇 도인가요?`,
      subtype: "cyclic", html: svg(300, 300, body, "내접사각형의 바깥각"), answer: deg(angA),
      solution: `∠BCD = 180 − ${angA} = ${angC}°(마주 보는 각의 합 180°)이고, ∠DCE = 180 − ∠BCD = ${angA}°입니다. 내접사각형의 한 바깥각은 마주 보는 안쪽 각과 같습니다.`,
      family: "cyclic-outer", meta: { a: angA }
    });
  }
  // center: ∠BOD가 주어지면 ∠BAD = 반, ∠BCD = 180 − 반
  const c = arc(1, 3);
  sc.circle(o, r, { fill: "#fff" }).poly([A, B, C, Dd], { fill: PALE }).line(o, B, { color: GREEN }).line(o, Dd, { color: GREEN }).dot(o, 3)
    .angle(o, B, Dd, 18, `${c}°`, { color: INK, size: 13 }).angle(C, B, Dd, 20, "?");
  pos.forEach((t, i) => lab(t, "ABCD"[i]));
  sc.name(o, "O", null, { size: 13, k: 12 });
  const body = sc.html();
  void angB;
  return problem({
    prompt: `사각형 ABCD가 원 O에 내접합니다. 호 BCD(점 C를 지나는 쪽)에 대한 중심각 ∠BOD가 ${c}°일 때, ∠BCD는 몇 도인가요?`,
    subtype: "cyclic", html: svg(300, 290, body, "내접사각형과 중심각"), answer: deg(180 - c / 2),
    solution: `∠BAD는 호 BCD에 대한 원주각이라 중심각 ${c}°의 반인 ${c / 2}°입니다. 마주 보는 두 각의 합이 180°이므로 ∠BCD = 180 − ${c / 2} = ${180 - c / 2}°입니다.`,
    family: "cyclic-center", meta: { c }
  });
}

// 12. 원주를 12등분한 점 — 한 칸(30°)의 호에 대한 원주각은 15°
function c3Circle12Points({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "inscribed" : sample(["inscribed", "cross", "cross", "clock"]);
  const o = P(150, 140), r = 95, posOf = (k) => 90 - 30 * k, at = (k) => P(o.x + r * Math.cos(posOf(k) * R), o.y - r * Math.sin(posOf(k) * R));
  const dots = Array.from({ length: 12 }, (_, k) => dot(at(k), 3.2, "#7d8a83")).join("");
  const base = circle(o, r, { fill: "#fff", color: "#9aa8a0" }) + dots;
  if (kind === "inscribed" || kind === "clock") {
    let pv, a, b;
    do { pv = randomInt(0, 11); a = randomInt(0, 11); b = randomInt(0, 11); } while (new Set([pv, a, b]).size < 3);
    // P에서 본 호 AB(P를 지나지 않는 쪽)의 칸 수
    const steps = (from, to) => ((to - from) % 12 + 12) % 12;
    const between = (x, lo, hi) => steps(lo, x) < steps(lo, hi);
    const k = between(pv, a, b) ? steps(b, a) : steps(a, b);
    const ans = 15 * k;
    if (!near(angleAt(at(pv), at(a), at(b)), ans, 1e-6)) return c3Circle12Points({ difficulty });
    const clock = kind === "clock", nameOf = (n) => clock ? String(n === 0 ? 12 : n) : "";
    // 점 이름·시계 숫자는 먼저 등록하고, 각 숫자는 그 사이의 빈 자리(좁은 각은 바깥 + 가는 이음선)에 scene이 놓는다
    const sc = scene(300, 290).circle(o, r, { fill: "#fff", color: "#9aa8a0" }).raw(dots).line(at(pv), at(a), { color: GREEN }).line(at(pv), at(b), { color: GREEN });
    const lab = (k2, t) => sc.text(o.x + (r + (clock ? 14 : 15)) * Math.cos(posOf(k2) * R), o.y - (r + (clock ? 14 : 15)) * Math.sin(posOf(k2) * R), t, { size: 14, weight: 700 });
    if (clock) Array.from({ length: 12 }, (_, n) => lab(n, nameOf(n))); else { lab(pv, "P"); lab(a, "A"); lab(b, "B"); }
    // 좁은 각(15°·30°)은 호를 키워 두 변 사이가 글자가 들어갈 만큼 벌어진 자리에서 읽히게 한다(호는 변 길이를 넘지 않게)
    const arcR = ans <= 45 ? Math.max(22, Math.min(44, dist(at(pv), at(a)) - 8, dist(at(pv), at(b)) - 8)) : 22;
    sc.angle(at(pv), at(a), at(b), arcR, "?", { reach: 70, maxD: Math.min(dist(at(pv), at(a)), dist(at(pv), at(b))) - 8 });
    const body = sc.html();
    return problem({
      prompt: clock
        ? `바늘을 그리지 않은 시계판에서 숫자 ${nameOf(a)}, ${nameOf(pv)}, ${nameOf(b)}의 자리를 차례로 이었습니다. 숫자 ${nameOf(pv)} 자리에서 생기는 각은 몇 도인가요?`
        : `원의 둘레를 12등분한 점 가운데 세 점 P, A, B를 골라 선분 PA, PB를 그었습니다. ∠APB는 몇 도인가요?`,
      subtype: "twelve", html: svg(300, 290, body, "원주를 12등분한 점"), answer: deg(ans),
      solution: `한 칸의 호에 대한 중심각은 360 ÷ 12 = 30°이고 원주각은 그 반인 15°입니다. ∠APB가 보는 호(P를 지나지 않는 쪽)는 ${k}칸이므로 ${k} × 15 = ${ans}°입니다.`,
      family: `twelve-${kind}`, meta: { k }
    });
  }
  // cross: 내접사각형의 두 대각선이 만나 생기는 작은 각 = (마주 보는 두 호의 칸 수 합) × 15°
  const pts = [...new Set(Array.from({ length: 30 }, () => randomInt(0, 11)))].slice(0, 4).sort((m, n) => m - n);
  if (pts.length < 4) return c3Circle12Points({ difficulty });
  const [a, b, c, d] = pts, s1 = (b - a) + (d - c), s2 = (c - b) + (12 - d + a);
  const k = Math.min(s1, s2), ans = 15 * k;
  const E = meet(at(a), at(c), at(b), at(d)), measured = Math.min(angleAt(E, at(a), at(b)), angleAt(E, at(b), at(c)));
  if (!near(measured, ans, 1e-6) || ans === 90) return c3Circle12Points({ difficulty });
  const smallPair = s1 <= s2 ? [at(a), at(b)] : [at(b), at(c)];
  const body = scene(300, 290).circle(o, r, { fill: "#fff", color: "#9aa8a0" }).raw(dots).poly(pts.map(at), { color: "#9aa8a0", width: 1.3 }).line(at(a), at(c), { color: GREEN }).line(at(b), at(d), { color: GREEN }).angle(E, smallPair[0], smallPair[1], 15, "?", { reach: 50, maxD: Math.min(dist(E, smallPair[0]), dist(E, smallPair[1])) - 8 }).html();
  return problem({
    prompt: `원의 둘레를 12등분한 점 가운데 네 점을 이어 원에 내접하는 사각형을 만들었습니다. 그림에서 두 대각선이 만나 생기는 작은 각은 몇 도인가요?`,
    subtype: "twelve", html: svg(300, 290, body, "12등분 점으로 만든 내접사각형"), answer: deg(ans),
    solution: `두 대각선이 만나 생기는 각은 삼각형의 바깥각으로, 그 각과 맞꼭지각이 보는 두 호에 대한 원주각의 합입니다. 한 칸의 원주각은 15°이고 두 호는 모두 ${k}칸이므로 ${k} × 15 = ${ans}°입니다.`,
    family: "twelve-cross", meta: { pts }
  });
}

// 13. 호의 비로 내접삼각형의 각
function c3ArcRatioTriangle({ difficulty = 2 }) {
  let a, b, c, s;
  do { a = randomInt(1, 7); b = randomInt(1, 7); c = randomInt(1, 7); s = a + b + c; } while (180 % s || new Set([a, b, c]).size < 2);
  const u = 180 / s, angC = a * u, angA = b * u, angB = c * u;   // 호 AB : 호 BC : 호 CA = a : b : c
  const o = P(150, 140), r = 95, at = ringAt(o, r), t0 = 210, tA = t0, tB = tA + 2 * angC, tC = tB + 2 * angA;
  const ask = difficulty >= 3 ? "all" : sample(["A", "B", "C"]);
  const value = { A: angA, B: angB, C: angC }[ask];
  const A = at(tA), Bv = at(tB), Cv = at(tC);
  if (!near(angleAt(Cv, A, Bv), angC, 1e-6)) return c3ArcRatioTriangle({ difficulty });
  const body = circle(o, r, { fill: "#fff" }) + poly([A, Bv, Cv], { fill: PALE }) + dot(o, 3) + text(o.x + 4, o.y + 14, "O", { size: 13, weight: 700 })
    + outLabel(o, r, tA, "A") + outLabel(o, r, tB, "B") + outLabel(o, r, tC, "C") + (ask === "all" ? "" : angleMark({ A, B: Bv, C: Cv }[ask], ...({ A: [Bv, Cv], B: [A, Cv], C: [A, Bv] })[ask], 20, "?"));
  return problem({
    prompt: `원 O 위에 세 점 A, B, C를 (호 AB) : (호 BC) : (호 CA) = ${a} : ${b} : ${c}가 되도록 잡아 삼각형 ABC를 만들었습니다(각 호는 나머지 한 점을 지나지 않는 쪽). ${ask === "all" ? "∠A, ∠B, ∠C는 각각 몇 도인가요?" : `∠${ask === "A" ? "BAC" : ask === "B" ? "ABC" : "ACB"}는 몇 도인가요?`}`,
    subtype: "arc-ratio", html: svg(300, 290, body, "호의 비로 만든 삼각형"), answer: ask === "all" ? `∠A = ${num(angA)}°, ∠B = ${num(angB)}°, ∠C = ${num(angC)}°` : deg(value),
    solution: `세 호의 중심각의 합은 360°, 원주각은 그 반이라 세 각의 합 180°를 ${a} : ${b} : ${c}로 나눕니다. 한 칸 = 180 ÷ ${s} = ${num(u)}°이고, 각 A는 호 BC(${b}칸), 각 B는 호 CA(${c}칸), 각 C는 호 AB(${a}칸)를 봅니다. ∠A = ${num(angA)}°, ∠B = ${num(angB)}°, ∠C = ${num(angC)}°입니다.`,
    family: `arc-ratio-${ask}`, meta: { a, b, c }
  });
}

// 14~16. 시계의 시침과 분침 — 분침은 1분에 6°, 시침은 0.5°, 차이는 5.5°
const clockFace = (h, m) => {
  const o = P(110, 110), r = 88, hand = (deg0, len, w, color) => line(o, P(o.x + len * Math.sin(deg0 * R), o.y - len * Math.cos(deg0 * R)), { color, width: w });
  let body = circle(o, r, { fill: "#fff" }) + Array.from({ length: 60 }, (_, k) => { const a = k * 6, l = k % 5 ? 4 : 9; return line(P(o.x + (r - l) * Math.sin(a * R), o.y - (r - l) * Math.cos(a * R)), P(o.x + r * Math.sin(a * R), o.y - r * Math.cos(a * R)), { width: k % 5 ? 1 : 2 }); }).join("");
  body += Array.from({ length: 12 }, (_, k) => text(o.x + (r - 23) * Math.sin(k * 30 * R), o.y - (r - 23) * Math.cos(k * 30 * R), String(k || 12), { size: 14 })).join("");
  body += hand(30 * h + 0.5 * m, 36, 5, INK) + hand(6 * m, 49, 3, GREEN) + dot(o, 4);   // 바늘은 숫자 고리 안쪽에서 끝낸다
  return svg(220, 220, body, "시계");
};
const smaller = (v) => { v = ((v % 360) + 360) % 360; return Math.min(v, 360 - v); };
const clockAngle = (h, t) => smaller(30 * h - 5.5 * t);
function c3ClockAngleAt({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "plain" : sample(["plain", "seconds", "shift"]);
  if (kind === "shift") {
    const h = randomInt(2, 10), m = sample([0, 10, 15, 20, 30, 40, 45, 50]), dh = randomInt(1, 2), dm = sample([10, 15, 20, 25, 30, 40, 50]);
    const T = h * 60 + m, t1 = T - dh * 60 - dm, t2 = T + dh * 60 + dm;
    const a1 = clockAngle(Math.floor(t1 / 60) % 12, t1 % 60), a2 = clockAngle(Math.floor(t2 / 60) % 12, t2 % 60);
    const fmt = (t) => `${((Math.floor(t / 60) + 11) % 12) + 1}시${t % 60 ? ` ${t % 60}분` : ""}`;
    return problem({
      prompt: `지금 시각은 ${fmt(T)}입니다. ${dh}시간 ${dm}분 전의 시각과 ${dh}시간 ${dm}분 뒤의 시각에 시침과 분침이 이루는 작은 쪽의 각을 각각 구할 때, 두 각의 차는 몇 도인가요?`,
      subtype: "clock", html: "", answer: deg(Math.abs(a1 - a2)),
      solution: `${fmt(t1)} → |30 × ${Math.floor(t1 / 60) % 12} − 5.5 × ${t1 % 60}| = ${num(a1)}°, ${fmt(t2)} → ${num(a2)}°(큰 쪽이면 360에서 뺌)입니다. 차는 ${num(Math.abs(a1 - a2))}°입니다.`,
      family: "clock-shift", meta: { T }
    });
  }
  const h = randomInt(1, 11), m = randomInt(1, 59), s = kind === "seconds" ? sample([30, 15, 45]) : 0, t = m + s / 60;
  const value = clockAngle(h, t);
  return problem({
    prompt: `${h}시 ${m}분${s ? ` ${s}초` : ""}에 시계의 시침과 분침이 이루는 작은 쪽의 각은 몇 도인가요?`,
    subtype: "clock", html: s ? "" : clockFace(h, m), answer: deg(value),
    solution: `${h}시 정각에 두 바늘 사이는 30 × ${h} = ${30 * h}°입니다. 분침은 1분에 6°, 시침은 0.5°씩 가므로 분침이 1분에 5.5°씩 따라잡습니다. ${num(t)}분 동안 5.5 × ${num(t)} = ${num(5.5 * t)}°를 따라잡으니 |${30 * h} − ${num(5.5 * t)}| = ${num(Math.abs(30 * h - 5.5 * t))}°${Math.abs(30 * h - 5.5 * t) > 180 ? `, 작은 쪽은 360 − ${num(Math.abs(30 * h - 5.5 * t))} = ${num(value)}°` : ""}입니다.`,
    family: `clock-${kind}`, meta: { h, m, s }
  });
}
// 각이 정해졌을 때 h시와 h+1시 사이의 시각(분은 11분의 몇)
function c3ClockTimeFromAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "first" : sample(["first", "first", "second", "elapsed"]);
  if (kind === "elapsed") {
    const h1 = randomInt(1, 9), h2 = h1 + randomInt(1, 2), ang = sample([0, 180]);
    const tm = (h) => q(60 * h * 2 + (ang ? 2 * 180 : 0), 11);   // (60h × 2 ± 2θ)/11 중 h시대 안의 해
    const first = (h) => { const cands = [q(60 * h * 2 - 2 * ang, 11), q(60 * h * 2 + 2 * ang, 11)].filter((v) => v.v >= 0 && v.v < 60); return cands.sort((x, y) => x.v - y.v)[0]; };
    const m1 = first(h1), m2 = first(h2);
    if (!m1 || !m2) return c3ClockTimeFromAngle({ difficulty });
    void tm;
    const span = q(60 * (h2 - h1)).add(m2).sub(m1);
    const word = ang ? "일직선을 이루고(180°)" : "겹쳐 있었고";
    return problem({
      prompt: `공부를 시작할 때 시계를 보니 ${h1}시와 ${h1 + 1}시 사이에 시침과 분침이 ${word}, 공부를 마칠 때 보니 ${h2}시와 ${h2 + 1}시 사이에 또 ${ang ? "일직선이었습니다" : "겹쳐 있었습니다"}. 공부한 시간은 몇 시간 몇 분인가요?`,
      subtype: "clock", html: "", answer: `${Math.floor(span.v / 60)}시간 ${mixedText(span.sub(60 * Math.floor(span.v / 60)))}분`,
      solution: `${h1}시 ${mixedText(m1)}분에서 ${h2}시 ${mixedText(m2)}분까지입니다. 분침은 시침을 1분에 5.5°씩 따라잡아 한 바퀴(360°)를 따라잡는 데 360 ÷ 5.5 = 65 5/11분이 걸리므로, 같은 모양은 65 5/11분마다 돌아옵니다. 공부한 시간 = ${Math.floor(span.v / 60)}시간 ${mixedText(span.sub(60 * Math.floor(span.v / 60)))}분입니다.`,
      family: `clock-elapsed-${ang}`, meta: { h1, h2 }
    });
  }
  const h = randomInt(1, 10), ang = sample(difficulty <= 1 ? [0, 180, 90] : [0, 180, 90, 30, 60, 120, 150, 45]);
  const sols = [...new Set([q(120 * h - 2 * ang, 11), q(120 * h + 2 * ang, 11), q(120 * h - 2 * (360 - ang), 11), q(120 * h + 2 * (360 - ang), 11)].map(String))]
    .map((s0) => { const [n0, d0] = s0.split("/").map(Number); return q(n0, d0 || 1); }).filter((v) => v.v >= 0 && v.v < 60).sort((x, y) => x.v - y.v);
  if (!sols.length || (kind === "second" && sols.length < 2)) return c3ClockTimeFromAngle({ difficulty: kind === "second" ? 1 : difficulty });
  const pick = kind === "second" ? sols[1] : sols[0], word = { 0: "겹칠(0°)", 180: "일직선을 이룰(180°)", 90: "직각을 이룰(90°)" }[ang] || `${ang}°를 이룰`;
  if (!near(clockAngle(h, pick.v), ang, 1e-6)) return c3ClockTimeFromAngle({ difficulty });
  return problem({
    prompt: `${h}시와 ${h + 1}시 사이에서 시침과 분침이 ${kind === "second" ? "두 번째로" : "처음으로"} ${word} 때는 ${h}시 몇 분인가요?`,
    subtype: "clock", html: "", answer: `${h}시 ${mixedText(pick)}분`,
    solution: `${h}시 정각에 분침은 시침보다 30 × ${h} = ${30 * h}° 뒤에 있고, 1분에 5.5°씩 따라잡습니다. 두 바늘 사이가 ${ang}°가 되려면 따라잡은 각이 ${sols.map((v) => num(v.v * 5.5)).join("° 또는 ")}°이어야 하므로 ${kind === "second" ? "두 번째" : "처음"}는 ${num(pick.v * 5.5)} ÷ 5.5 = ${mixedText(pick)}분입니다.`,
    family: `clock-time-${kind}-${ang}`, meta: { h, ang }
  });
}
// 12시간(또는 정한 동안)에 겹침·일직선·직각이 몇 번, 몇 분마다
function c3ClockMeetTimes({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["count", "gap"]) : sample(["count", "gap", "span"]);
  const ang = sample([0, 180, 90]), word = { 0: "겹치는", 180: "일직선을 이루는", 90: "직각을 이루는" }[ang];
  if (kind === "count") {
    const hours = sample([12, 24]), n = (ang === 90 ? 22 : 11) * hours / 12;
    return problem({
      prompt: `${hours}시간 동안 시계의 시침과 분침이 ${word} 것은 모두 몇 번인가요? (시작하는 순간은 세지 않습니다.)`,
      subtype: "clock", html: "", answer: `${n}번`,
      solution: `분침이 시침을 한 바퀴(360°) 따라잡는 데 360 ÷ 5.5 = 65 5/11분이 걸리고, 12시간 = 720분 동안 720 ÷ (720/11) = 11바퀴를 따라잡습니다. 한 바퀴마다 ${ang === 90 ? "직각이 두 번(90°, 270°)" : `${word.replace("는", "")} 때가 한 번`} 있으므로 ${hours}시간에는 ${n}번입니다.`,
      family: `clock-count-${ang}`, meta: { hours }
    });
  }
  if (kind === "gap") {
    const gap = ang === 90 ? q(360, 11) : q(720, 11);
    return problem({
      prompt: `시침과 분침이 ${word} 때부터 처음으로 다시 ${word.replace("는", "")} 때까지는 몇 분인가요?`,
      subtype: "clock", html: "", answer: `${mixedText(gap)}분`,
      solution: `분침은 시침을 1분에 5.5°씩 따라잡습니다. 같은 모양이 다시 오려면 ${ang === 90 ? "180°(직각 → 반대쪽 직각)" : "360°"}를 더 따라잡아야 하므로 ${ang === 90 ? 180 : 360} ÷ 5.5 = ${mixedText(gap)}분입니다.`,
      family: `clock-gap-${ang}`, meta: {}
    });
  }
  // span: h1시부터 h2시까지(두 시각 포함) 몇 번
  const h1 = randomInt(1, 8), h2 = h1 + randomInt(3, 6), lo = h1 * 60, hi = h2 * 60;
  const offs = ang === 0 ? [0] : ang === 180 ? [360] : [180, 540];
  let n = 0;
  for (const off of offs) for (let k = -2; k < 30; k += 1) { const t = (off + 720 * k) / 11; if (t >= lo - 1e-9 && t <= hi + 1e-9) n += 1; }
  return problem({
    prompt: `${h1}시부터 ${h2}시까지(두 시각 포함) 시계의 시침과 분침이 ${word} 것은 모두 몇 번인가요?`,
    subtype: "clock", html: "", answer: `${n}번`,
    solution: `12시 정각부터 셀 때 두 바늘이 ${word} 때는 ${offs.map((off) => `(${off ? `${off} + ` : ""}720 × k) ÷ 11분`).join(", ")} 뒤입니다(k = 0, 1, 2, …). 이 가운데 ${lo}분에서 ${hi}분 사이에 드는 것을 세면 ${n}번입니다.`,
    family: `clock-span-${ang}`, meta: { h1, h2 }
  });
}
// 17. 원 둘레를 마주 보고 걷다 두 번 만나기
function c3CircleWalkMeet({ difficulty = 2 }) {
  let p, qq; do { p = randomInt(20, 80); qq = randomInt(10, Math.floor(1.45 * p)); } while (3 * p - qq <= p || qq >= 3 * p - qq);
  const half = 3 * p - qq;
  return problem({
    prompt: `원 모양 연못의 지름 양 끝에 선 두 사람이 연못 둘레를 따라 서로를 향해 걸었더니, 한 사람이 출발한 곳에서 ${p}m 간 곳에서 처음 만났습니다. 두 사람이 같은 빠르기로 계속 걸어 두 번째로 만난 곳은 다른 사람이 출발한 곳에서 ${qq}m 지난 곳이었습니다. 연못의 둘레는 몇 m인가요?`,
    subtype: "walk", html: "", answer: `${2 * half}m`,
    solution: `처음 만날 때까지 두 사람이 걸은 거리의 합은 둘레의 반입니다. 두 번째로 만날 때까지는 반 + 한 바퀴 = 둘레의 반의 3배를 걸으므로, 첫째 사람도 ${p} × 3 = ${3 * p}m를 걸었습니다. 이 거리는 둘레의 반을 지나 ${qq}m 더 간 것이므로 둘레의 반 = ${3 * p} − ${qq} = ${half}m, 둘레 = ${2 * half}m입니다.`,
    family: "walk-meet", meta: { p, q: qq }
  });
}

// ════ 3단원 사다리꼴의 넓이 ════
const areaText = (v) => `${num(q(v).v)}㎠`;
// 18. 평행사변형 안의 점 — 마주 보는 두 삼각형의 넓이의 합은 전체의 반
function c3ParallelogramPointArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["rect", "half"]) : sample(["four", "four", "half", "rect", "cover"]);
  const skew = sample([0, 0.3, 0.45]);
  const A = P(skew, 1), B = P(0, 0), C = P(1.5, 0), Dd = P(1.5 + skew, 1);
  if (kind === "rect") {
    const w = randomInt(5, 14), h = randomInt(4, 11), Pp = P(0.6 + Math.random() * 0.3, 0.35 + Math.random() * 0.3);
    const R0 = [P(0, h), P(0, 0), P(w, 0), P(w, h)], Pq = P(w * Pp.x * 0.9, h * Pp.y);
    const f = fitter(R0, 260, 200), c = f(P(w / 2, h / 2));
    const body = poly(R0.map(f), { fill: "#fff" }) + poly([f(R0[0]), f(R0[1]), f(Pq)], { fill: YELLOW }) + poly([f(R0[2]), f(R0[3]), f(Pq)], { fill: YELLOW })
      + [0, 1, 2, 3].map((i) => line(f(R0[i]), f(Pq), { width: 1.6 })).join("") + dim(f(R0[1]), f(R0[2]), c, `${w}cm`) + dim(f(R0[0]), f(R0[1]), c, `${h}cm`)
      + names([[f(R0[0]), "A"], [f(R0[1]), "B"], [f(R0[2]), "C"], [f(R0[3]), "D"]], c) + text(f(Pq).x + 4, f(Pq).y - 12, "P", { size: 13, weight: 700 });
    return problem({
      prompt: `가로 ${w}cm, 세로 ${h}cm인 직사각형 ABCD 안에 한 점 P를 잡고 네 꼭짓점과 이었습니다. 색칠한 두 삼각형 PAB와 PCD의 넓이의 합은 몇 ㎠인가요?`,
      subtype: "point-area", html: svg(260, 200, body, "직사각형 안의 점"), answer: areaText(w * h / 2),
      solution: `두 삼각형의 밑변은 AB, CD로 같고 높이의 합은 가로 ${w}cm입니다. 넓이의 합 = ${h} × ${w} ÷ 2 = ${num(w * h / 2)}㎠ — 점 P를 어디에 잡아도 직사각형의 반입니다.`,
      family: "point-area-rect", meta: { w, h }
    });
  }
  if (kind === "cover") {
    // 평행사변형 넓이 S, 변 AD 위 E와 꼭짓점 B·C로 만든 삼각형, 변 AB 위 F와 C·D로 만든 삼각형 — 둘 다 S/2
    const S = randomInt(6, 20) * 4, k = randomInt(2, Math.floor(S / 6)), only = difficulty >= 3 && Math.random() < 0.6;
    const E = lerp(A, Dd, 0.35), F = lerp(B, A, 0.45);
    const f = fitter([A, B, C, Dd], 280, 190), c = f(centroid([A, B, C, Dd]));
    const body = poly([f(A), f(B), f(C), f(Dd)], { fill: "#fff" }) + poly([f(E), f(B), f(C)], { fill: "rgba(255,241,191,.8)" }) + poly([f(F), f(C), f(Dd)], { fill: "rgba(230,239,232,.7)" })
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + nameOut(f(E), "E", c, 12) + nameOut(f(F), "F", c, 12);
    return problem({
      prompt: `넓이가 ${S}㎠인 평행사변형 ABCD의 변 AD 위에 점 E, 변 AB 위에 점 F를 잡아 삼각형 EBC와 삼각형 FCD를 그렸습니다. 두 삼각형이 겹친 부분의 넓이가 ${k}㎠일 때, ${only ? "두 삼각형 가운데 한 삼각형에만 덮인 부분의 넓이의 합" : "두 삼각형 어느 것에도 덮이지 않은 부분의 넓이의 합"}은 몇 ㎠인가요?`,
      subtype: "point-area", html: svg(280, 190, body, "평행사변형 안의 두 삼각형"), answer: areaText(only ? S - 2 * k : k),
      solution: `삼각형 EBC와 FCD는 밑변과 높이가 평행사변형과 같아 넓이가 각각 ${S / 2}㎠입니다. 두 삼각형이 덮은 넓이 = ${S / 2} + ${S / 2} − ${k} = ${S - k}㎠이므로 덮이지 않은 부분은 ${S} − ${S - k} = ${k}㎠입니다.${only ? ` 한 삼각형에만 덮인 부분은 ${S - k} − ${k} = ${S - 2 * k}㎠입니다.` : ""}`,
      family: `point-area-cover-${only ? "only" : "none"}`, meta: { S, k }
    });
  }
  // four / half: 점 P = A + αAB + βAD 꼴 — 넓이로 자리를 정한다
  const half = randomInt(10, 30), l = randomInt(Math.ceil(half * 0.25), Math.floor(half * 0.75)), t = randomInt(Math.ceil(half * 0.25), Math.floor(half * 0.75));
  const r0 = half - l, bt = half - t, S = 2 * half;
  const Pp = add(B, add(mul(sub(C, B), l / half), mul(sub(A, B), bt / half)));   // 아래 삼각형 PBC = bt, 왼쪽 PAB = l
  const f = fitter([A, B, C, Dd], 280, 190), c = f(centroid([A, B, C, Dd])), fp = f(Pp);
  const cen = (p1, p2) => centroid([f(p1), f(p2), fp]);
  const tri = (p1, p2, v) => { const m = cen(p1, p2); return text(m.x, m.y, v, { size: 13, color: v === "?" ? MARK : INK, weight: v === "?" ? 800 : 500 }); };
  const unknown = kind === "half" ? sample(["top", "right"]) : sample(["top", "right", "bottom", "left"]);
  const vals = { left: l, right: r0, top: t, bottom: bt };
  const show = (key) => key === unknown ? "?" : kind === "half" && !["top", "bottom", "left", "right"].includes(key) ? "" : `${vals[key]}㎠`;
  const shown = kind === "half" ? { [unknown]: "?", [{ top: "bottom", bottom: "top", left: "right", right: "left" }[unknown]]: `${vals[{ top: "bottom", bottom: "top", left: "right", right: "left" }[unknown]]}㎠` } : { left: show("left"), right: show("right"), top: show("top"), bottom: show("bottom") };
  const body = poly([f(A), f(B), f(C), f(Dd)], { fill: PALE }) + [A, B, C, Dd].map((v) => line(f(v), fp, { width: 1.6 })).join("")
    + (shown.left ? tri(A, B, shown.left) : "") + (shown.right ? tri(C, Dd, shown.right) : "") + (shown.top ? tri(A, Dd, shown.top) : "") + (shown.bottom ? tri(B, C, shown.bottom) : "")
    + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + text(fp.x + 10, fp.y - 9, "P", { size: 13, weight: 700 });
  const opp = { top: "bottom", bottom: "top", left: "right", right: "left" };
  if (kind === "half") return problem({
    prompt: `넓이가 ${S}㎠인 평행사변형 ABCD 안에 점 P를 잡고 네 꼭짓점과 이었습니다. 그림에서 ?로 표시한 삼각형의 넓이는 몇 ㎠인가요?`,
    subtype: "point-area", html: svg(280, 190, body, "평행사변형 안의 점"), answer: areaText(vals[unknown]),
    solution: `마주 보는 두 삼각형은 밑변이 같고 높이의 합이 평행사변형의 높이라 넓이의 합이 전체의 반 = ${half}㎠입니다. ? = ${half} − ${vals[opp[unknown]]} = ${vals[unknown]}㎠입니다.`,
    family: "point-area-half", meta: { S }
  });
  const pairOf = (key) => key === "top" || key === "bottom" ? ["left", "right"] : ["top", "bottom"];
  const [o1, o2] = pairOf(unknown);
  return problem({
    prompt: `평행사변형 ABCD 안에 점 P를 잡고 네 꼭짓점과 이었습니다. 세 삼각형의 넓이가 그림과 같을 때, ?로 표시한 삼각형의 넓이는 몇 ㎠인가요?`,
    subtype: "point-area", html: svg(280, 190, body, "평행사변형 안의 점"), answer: areaText(vals[unknown]),
    solution: `마주 보는 두 삼각형의 넓이의 합은 늘 평행사변형의 반이므로 (${unknown === "top" || unknown === "bottom" ? "위 + 아래" : "왼쪽 + 오른쪽"}) = (${o1 === "left" ? "왼쪽 + 오른쪽" : "위 + 아래"})입니다. ? = ${vals[o1]} + ${vals[o2]} − ${vals[opp[unknown]]} = ${vals[unknown]}㎠입니다.`,
    family: "point-area-four", meta: { l, t }
  });
}
// 19. 직사각형의 두 변의 가운데 점을 이어 생긴 사각형
function c3MidpointRectArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "sides" : sample(["sides", "fraction", "back", "corner"]);
  const w = randomInt(3, 9) * 2, h = randomInt(2, 7) * 2;
  const A = P(0, h), B = P(0, 0), C = P(w, 0), Dd = P(w, h), E = lerp(A, Dd, 0.5), F = lerp(B, C, 0.5), G = meet(B, E, A, F), H = meet(C, E, Dd, F);
  if (!near(areaOf([E, G, F, H]), w * h / 4, 1e-9)) return c3MidpointRectArea({ difficulty });
  const f = fitter([A, B, C, Dd], 280, 200), c = f(P(w / 2, h / 2)), corner = kind === "corner";
  const body = poly([f(A), f(B), f(C), f(Dd)], { fill: "#fff" }) + (corner ? poly([f(A), f(B), f(G)], { fill: YELLOW }) + poly([f(Dd), f(C), f(H)], { fill: YELLOW }) : poly([f(E), f(G), f(F), f(H)], { fill: YELLOW }))
    + line(f(B), f(E)) + line(f(C), f(E)) + line(f(A), f(F)) + line(f(Dd), f(F)) + (kind === "sides" || corner ? dim(f(A), f(Dd), c, `${w}cm`, { off: 22 }) + dim(f(A), f(B), c, `${h}cm`) : "")
    + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + text(f(E).x, f(E).y + 14, "E", { size: 13, weight: 700 }) + nameOut(f(F), "F", c, 13);
  const S = w * h;
  if (kind === "fraction") return problem({
    prompt: `직사각형 ABCD에서 점 E, F는 각각 변 AD, 변 BC의 가운데 점입니다. 선분 BE, CE, AF, DF를 그었을 때, 색칠한 사각형의 넓이는 직사각형 넓이의 몇 분의 몇인가요?`,
    subtype: "mid-rect", html: svg(280, 200, body, "가운데 점을 이은 선분"), answer: "1/4",
    solution: `선분 EF로 직사각형을 반으로 나누면, 왼쪽 직사각형 ABFE에서 대각선 BE와 AF가 만나는 점이 G, 색칠한 부분의 왼쪽 반은 그 직사각형의 1/4입니다. 오른쪽도 같으므로 색칠한 사각형 = 전체의 반 × 1/2 = 1/4입니다.`,
    family: "mid-rect-fraction", meta: {}
  });
  if (kind === "back") {
    const x = randomInt(6, 30);
    return problem({
      prompt: `직사각형 ABCD에서 점 E, F는 각각 변 AD, 변 BC의 가운데 점이고, 선분 BE, CE, AF, DF로 색칠한 사각형을 만들었습니다. 색칠한 사각형의 넓이가 ${x}㎠일 때, 직사각형 ABCD의 넓이는 몇 ㎠인가요?`,
      subtype: "mid-rect", html: svg(280, 200, body, "가운데 점을 이은 선분"), answer: `${4 * x}㎠`,
      solution: `두 직사각형 ABFE, EFCD의 대각선이 만나는 점이 각각 G, H이므로 색칠한 사각형은 두 직사각형 넓이의 1/4씩 — 전체의 1/4입니다. 직사각형 ABCD = ${x} × 4 = ${4 * x}㎠입니다.`,
      family: "mid-rect-back", meta: { x }
    });
  }
  return problem({
    prompt: corner
      ? `가로 ${w}cm, 세로 ${h}cm인 직사각형 ABCD에서 점 E, F는 각각 변 AD, 변 BC의 가운데 점입니다. 선분 BE, CE, AF, DF를 그었을 때, 색칠한 두 삼각형의 넓이의 합은 몇 ㎠인가요?`
      : `가로 ${w}cm, 세로 ${h}cm인 직사각형 ABCD에서 점 E, F는 각각 변 AD, 변 BC의 가운데 점입니다. 선분 BE, CE, AF, DF로 만든 색칠한 사각형의 넓이는 몇 ㎠인가요?`,
    subtype: "mid-rect", html: svg(280, 200, body, "가운데 점을 이은 선분"), answer: areaText(S / 4),
    solution: corner
      ? `직사각형 ABFE의 대각선 AF, BE가 만나는 점 G는 가운데라 △ABG = 직사각형 ABFE의 1/4 = ${S / 2} ÷ 4 = ${num(S / 8)}㎠입니다. 오른쪽도 같아 합은 ${num(S / 4)}㎠입니다.`
      : `직사각형 ABFE와 EFCD의 대각선이 만나는 점 G, H에서 색칠한 사각형은 두 직사각형 넓이의 1/4씩이므로 ${w} × ${h} ÷ 4 = ${num(S / 4)}㎠입니다.`,
    family: `mid-rect-${kind}`, meta: { w, h }
  });
}
// 사다리꼴 그림(윗변 a, 아랫변 b, 높이 hh)
const trapezoid = (a, b, hh = 0.55, lean = 0.18) => { const B = P(0, 0), C = P(b, 0), A = P(b * lean, hh * b), Dd = P(b * lean + a, hh * b); return { A, B, C, D: Dd }; };
// 20. 사다리꼴의 대각선 — 높이가 같은 삼각형의 넓이는 밑변에 비례
function c3TrapezoidDiagonalArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["diagonal", "foot"]) : sample(["diagonal", "foot", "four", "four", "segment"]);
  const a = randomInt(3, 12), b = a + randomInt(2, 12), T = trapezoid(a, b, 0.5, 0.15), { A, B, C } = T, Dd = T.D;
  const f = fitter([A, B, C, Dd], 300, 190, 46), c = f(centroid([A, B, C, Dd])), sc = scene(300, 190);
  sc.poly([f(A), f(B), f(C), f(Dd)], { fill: "#fff" }).mark(parMark(f(A), f(Dd)), lerp(f(A), f(Dd), 0.5), 5).mark(parMark(f(B), f(C)), lerp(f(B), f(C), 0.5), 5);
  [[A, "A"], [B, "B"], [C, "C"], [Dd, "D"]].forEach(([p, n]) => sc.name(f(p), n, c));
  if (kind !== "segment") sc.dim(f(A), f(Dd), c, `${a}cm`);
  if (kind === "diagonal") {
    const ask = sample(["ACD", "ABC"]);
    sc.poly(ask === "ACD" ? [f(A), f(C), f(Dd)] : [f(A), f(B), f(C)], { fill: YELLOW }).line(f(A), f(C)).dim(f(B), f(C), c, `${b}cm`);
    const body = sc.html();
    const v = ask === "ACD" ? q(a, a + b) : q(b, a + b);
    return problem({
      prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD에 대각선 AC를 그었습니다. 색칠한 삼각형 ${ask}의 넓이는 사다리꼴 넓이의 몇 분의 몇인가요?`,
      subtype: "trap-diag", html: svg(300, 190, body, "사다리꼴의 대각선"), answer: String(v),
      solution: `대각선으로 나뉜 두 삼각형 ACD, ABC는 높이가 사다리꼴의 높이로 같아 넓이의 비가 밑변의 비 ${a} : ${b}입니다. 그래서 삼각형 ${ask} = 전체 × ${ask === "ACD" ? a : b}/(${a} + ${b}) = ${v}입니다.`,
      family: `trap-diag-${ask}`, meta: { a, b }
    });
  }
  if (kind === "foot") {
    const be = randomInt(1, b - 1), E = P(be, 0);
    sc.poly([f(A), f(B), f(E)], { fill: YELLOW }).line(f(A), f(E)).dim(f(B), f(E), c, `${be}cm`).dim(f(E), f(C), c, `${b - be}cm`).name(f(E), "E", c, { k: 13, late: true });
    const body = sc.html();
    const v = q(be, a + b);
    return problem({
      prompt: `사다리꼴 ABCD에서 윗변 AD는 ${a}cm이고, 아랫변 BC 위의 점 E로 선분 BE가 ${be}cm, 선분 EC가 ${b - be}cm입니다. 색칠한 삼각형 ABE의 넓이는 사다리꼴 넓이의 몇 분의 몇인가요?`,
      subtype: "trap-diag", html: svg(300, 190, body, "사다리꼴과 삼각형 ABE"), answer: String(v),
      solution: `사다리꼴의 넓이 = (${a} + ${b}) × (높이) ÷ 2, 삼각형 ABE = ${be} × (높이) ÷ 2입니다. 높이가 같으므로 넓이의 비는 ${be} : (${a} + ${b}) — 삼각형 ABE는 전체의 ${v}입니다.`,
      family: "trap-diag-foot", meta: { a, b, be }
    });
  }
  if (kind === "segment") {
    const ae = randomInt(1, a - 1), bf = randomInt(1, b - 1), E = lerp(A, Dd, ae / a), F = P(bf, 0);
    sc.poly([f(A), f(B), f(F), f(E)], { fill: YELLOW }).line(f(E), f(F)).dim(f(B), f(F), c, `${bf}cm`).dim(f(F), f(C), c, `${b - bf}cm`).name(f(E), "E", c, { k: 13, late: true }).name(f(F), "F", c, { k: 13, late: true })
      .dim(f(A), f(E), c, `${ae}cm`).dim(f(E), f(Dd), c, `${a - ae}cm`);
    const body = sc.html();
    const v = q(ae + bf, a + b);
    return problem({
      prompt: `사다리꼴 ABCD의 윗변 위의 점 E와 아랫변 위의 점 F를 이었습니다. AE = ${ae}cm, ED = ${a - ae}cm, BF = ${bf}cm, FC = ${b - bf}cm일 때, 색칠한 사각형 ABFE의 넓이는 사다리꼴 넓이의 몇 분의 몇인가요?`,
      subtype: "trap-diag", html: svg(300, 190, body, "사다리꼴을 나눈 선분"), answer: String(v),
      solution: `두 부분은 높이가 같은 사다리꼴이라 넓이의 비는 (윗변 + 아랫변)의 비 (${ae} + ${bf}) : (${a - ae} + ${b - bf})입니다. 사각형 ABFE = 전체 × ${ae + bf}/${a + b} = ${v}입니다.`,
      family: "trap-diag-segment", meta: { a, b }
    });
  }
  // four: 두 대각선의 교점 O — 네 삼각형 a² : ab : ab : b²
  const O = meet(A, C, B, Dd), ask = sample(["side", "top", "bottom"]);
  const tris = { top: [A, O, Dd], bottom: [B, O, C], side: [A, B, O] };
  const v = { top: q(a * a, (a + b) ** 2), bottom: q(b * b, (a + b) ** 2), side: q(a * b, (a + b) ** 2) }[ask];
  sc.poly(tris[ask].map(f), { fill: YELLOW }).line(f(A), f(C)).line(f(B), f(Dd)).dim(f(B), f(C), c, `${b}cm`).name(f(O), "O", null, { size: 13, k: 12 });
  const body = sc.html();
  const nm = { top: "AOD", bottom: "BOC", side: "ABO" }[ask];
  return problem({
    prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD의 두 대각선이 점 O에서 만납니다. 색칠한 삼각형 ${nm}의 넓이는 사다리꼴 넓이의 몇 분의 몇인가요?`,
    subtype: "trap-diag", html: svg(300, 190, body, "사다리꼴의 두 대각선"), answer: String(v),
    solution: `△AOD와 △COB는 모래시계 닮음(닮음비 ${a} : ${b})이라 AO : OC = ${a} : ${b}입니다. 높이가 같은 삼각형끼리 밑변의 비로 넓이를 나누면 △AOD : △ABO : △DOC : △BOC = ${a * a} : ${a * b} : ${a * b} : ${b * b}이고 합은 ${(a + b) ** 2}입니다. 삼각형 ${nm} = ${v}입니다.`,
    family: `trap-four-${ask}`, meta: { a, b }
  });
}
// 21. 사다리꼴을 나눈 넓이의 비로 길이 구하기(움직이는 점 포함)
function c3TrapezoidSplitLength({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["ratio", "rect"]) : sample(["ratio", "ratio", "area", "segment", "moving", "rect"]);
  if (kind === "moving") {
    const a = randomInt(3, 8) * 4, b = a + randomInt(2, 6) * 4, u = randomInt(1, 2), v = u + randomInt(1, 2), frac = sample([q(1, 3), q(1, 4), q(2, 5), q(1, 2), q(3, 8)]);
    const t = frac.mul(a + b).div(u + v);
    if (t.v * u > a || t.v * v > b) return c3TrapezoidSplitLength({ difficulty });
    const T = trapezoid(a, b, 0.42, 0.1), f = fitter([T.A, T.B, T.C, T.D], 300, 180), c = f(centroid([T.A, T.B, T.C, T.D]));
    const Pp = lerp(T.A, T.D, Math.min(0.85, t.v * u / a)), Qq = lerp(T.B, T.C, Math.min(0.85, t.v * v / b));
    const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + poly([f(T.A), f(T.B), f(Qq), f(Pp)], { fill: YELLOW }) + line(f(Pp), f(Qq)) + dim(f(T.A), f(T.D), c, `${a}cm`) + dim(f(T.B), f(T.C), c, `${b}cm`)
      + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + text(f(Pp).x, f(Pp).y + 15, "P", { size: 13, weight: 700 }) + text(f(Qq).x, f(Qq).y - 14, "Q", { size: 13, weight: 700 });
    return problem({
      prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD에서 점 P는 A를 출발해 D 쪽으로 1초에 ${u}cm씩, 점 Q는 B를 출발해 C 쪽으로 1초에 ${v}cm씩 동시에 움직입니다. 사각형 ABQP의 넓이가 사다리꼴 넓이의 ${frac}이 되는 것은 출발한 지 몇 초 뒤인가요?`,
      subtype: "trap-split", html: svg(300, 180, body, "사다리꼴 위를 움직이는 두 점"), answer: `${mixedText(t)}초`,
      solution: `사각형 ABQP도 높이가 같은 사다리꼴이라 넓이의 비는 (AP + BQ) : (AD + BC)입니다. t초 뒤 AP + BQ = ${u}t + ${v}t = ${u + v}t이므로 ${u + v}t = (${a} + ${b}) × ${frac} = ${String(frac.mul(a + b))}, t = ${mixedText(t)}초입니다.`,
      family: "trap-split-moving", meta: { a, b, u, v }
    });
  }
  if (kind === "segment") {
    const ae = randomInt(2, 9), ed = randomInt(2, 9), a = ae + ed, b = a + randomInt(3, 14), [m, n] = sample([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 1]]);
    const sumLeft = q(m * (a + b), m + n), bf = sumLeft.sub(ae);
    if (!bf.int || bf.v <= 0 || bf.v >= b) return c3TrapezoidSplitLength({ difficulty });
    const T = trapezoid(a, b, 0.42, 0.12), E = lerp(T.A, T.D, ae / a), F = lerp(T.B, T.C, bf.v / b);
    const f = fitter([T.A, T.B, T.C, T.D], 300, 190), c = f(centroid([T.A, T.B, T.C, T.D]));
    const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + poly([f(T.A), f(T.B), f(F), f(E)], { fill: YELLOW }) + line(f(E), f(F))
      + dim(f(T.A), f(E), c, `${ae}cm`) + dim(f(E), f(T.D), c, `${ed}cm`) + dim(f(T.B), f(T.C), c, `${b}cm`) + text(centroid([f(T.A), f(T.B), f(F), f(E)]).x, centroid([f(T.A), f(T.B), f(F), f(E)]).y, "㉮", { size: 15 })
      + text(centroid([f(E), f(F), f(T.C), f(T.D)]).x, centroid([f(E), f(F), f(T.C), f(T.D)]).y, "㉯", { size: 15 }) + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + nameOut(f(E), "E", c, 13) + nameOut(f(F), "F", c, 13);
    const fc = b - bf.v;
    return problem({
      prompt: `사다리꼴 ABCD의 윗변 위의 점 E와 아랫변 위의 점 F를 이어 ㉮와 ㉯로 나누었습니다. AE = ${ae}cm, ED = ${ed}cm, BC = ${b}cm이고 ㉮와 ㉯의 넓이의 비가 ${m} : ${n}일 때, 선분 FC는 몇 cm인가요?`,
      subtype: "trap-split", html: svg(300, 190, body, "사다리꼴을 나눈 선분"), answer: `${fc}cm`,
      solution: `㉮와 ㉯는 높이가 같은 사다리꼴이라 넓이의 비 = (AE + BF) : (ED + FC)입니다. (윗변 + 아랫변) 전체 ${a} + ${b} = ${a + b}를 ${m} : ${n}으로 나누면 AE + BF = ${String(sumLeft)}이므로 BF = ${String(sumLeft)} − ${ae} = ${bf}cm, FC = ${b} − ${bf} = ${fc}cm입니다.`,
      family: "trap-split-segment", meta: { ae, ed, b, m, n }
    });
  }
  const rect = kind === "rect";
  const [m, n] = sample([[1, 2], [2, 3], [1, 3], [3, 4], [2, 5], [3, 5], [1, 4], [4, 5]]);
  const a = rect ? randomInt(4, 20) : randomInt(3, 14), b = rect ? a : a + randomInt(2, 14);
  const be = q(m * (a + b), m + n);
  if (!be.int || be.v <= 0 || be.v >= b) return c3TrapezoidSplitLength({ difficulty });
  const ec = b - be.v;
  const area = kind === "area" ? randomInt(3, 9) : 0;   // 높이
  const T = rect ? { A: P(0, 0.6 * b), B: P(0, 0), C: P(b, 0), D: P(b, 0.6 * b) } : trapezoid(a, b, 0.45, 0.12);
  const E = lerp(T.B, T.C, be.v / b), f = fitter([T.A, T.B, T.C, T.D], 300, 190), c = f(centroid([T.A, T.B, T.C, T.D]));
  const S = area ? (a + b) * area / 2 : 0;
  const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + poly([f(T.A), f(T.B), f(E)], { fill: YELLOW }) + line(f(T.A), f(E))
    + (kind === "area" ? "" : dim(f(T.B), f(T.C), c, `${b}cm`)) + dim(f(T.A), f(T.D), c, `${a}cm`) + dim(f(E), f(T.C), c, "?")
    + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + nameOut(f(E), "E", c, 13)
    + (kind === "area" ? `<line x1="${f1(f(T.D).x + 18)}" y1="${f1(f(T.D).y)}" x2="${f1(f(T.D).x + 18)}" y2="${f1(f(T.C).y)}" stroke="#7d8a83" stroke-width="1.4" stroke-dasharray="4 4"/>` + text(f(T.D).x + 34, (f(T.D).y + f(T.C).y) / 2, `${area}cm`, { size: 13 }) : "");
  const shape = rect ? "직사각형" : "사다리꼴";
  return problem({
    prompt: kind === "area"
      ? `넓이가 ${num(S)}㎠이고 높이가 ${area}cm, 윗변 AD가 ${a}cm인 사다리꼴 ABCD가 있습니다. 아랫변 위의 점 E로 나눈 삼각형 ABE와 사다리꼴 AECD의 넓이의 비가 ${m} : ${n}일 때, 선분 EC는 몇 cm인가요?`
      : `${shape} ABCD의 ${rect ? "변" : "아랫변"} BC 위의 점 E를 잡아 삼각형 ABE와 사다리꼴 AECD로 나누었더니 넓이의 비가 ${m} : ${n}이었습니다. ${rect ? `변 AD가 ${a}cm` : `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm`}일 때, 선분 EC는 몇 cm인가요?`,
    subtype: "trap-split", html: svg(300, 190, body, `${shape}을 나눈 선분`), answer: `${ec}cm`,
    solution: `${kind === "area" ? `먼저 아랫변 = ${num(S)} × 2 ÷ ${area} − ${a} = ${b}cm입니다. ` : ""}삼각형 ABE와 사다리꼴 AECD는 높이가 같아 넓이의 비 = BE : (EC + AD)입니다. BE + EC + AD = ${b} + ${a} = ${a + b}를 ${m} : ${n}으로 나누면 BE = ${be}cm, EC = ${b} − ${be} = ${ec}cm입니다.`,
    family: `trap-split-${kind}`, meta: { a, b, m, n }
  });
}
// 22. 한 꼭짓점에서 그은 선분이 사다리꼴의 넓이를 반으로 나눌 때
function c3TrapezoidBisect({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "length" : sample(["length", "ratio", "fromC"]);
  const a = randomInt(2, 10), b = a + randomInt(2, 12), side = (2 * b / gcd(2 * b, b - a)) * randomInt(1, 2);
  const de = side * (b - a) / (2 * b);
  if (side > 40) return c3TrapezoidBisect({ difficulty });
  const T = trapezoid(a, b, 0.5, 0.15), fromC = kind === "fromC";
  const E = fromC ? lerp(T.A, T.B, (b - a) / (2 * b)) : lerp(T.D, T.C, (b - a) / (2 * b));
  const left = fromC ? [T.B, T.C, E] : [T.B, T.C, E];
  const a1 = areaOf(fromC ? [E, T.B, T.C] : [T.B, T.C, E]), all = areaOf([T.A, T.B, T.C, T.D]);
  if (!near(a1 * 2, all, 1e-9)) return c3TrapezoidBisect({ difficulty });
  const f = fitter([T.A, T.B, T.C, T.D], 300, 190), c = f(centroid([T.A, T.B, T.C, T.D]));
  const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + poly(left.map(f), { fill: YELLOW }) + line(f(fromC ? T.C : T.B), f(E))
    + dim(f(T.A), f(T.D), c, `${a}cm`) + dim(f(T.B), f(T.C), c, `${b}cm`) + (kind === "ratio" ? "" : dim(fromC ? f(T.A) : f(T.D), fromC ? f(T.B) : f(T.C), c, `${side}cm`))
    + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + nameOut(f(E), "E", c, 13);
  if (kind === "ratio") return problem({
    prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD에서 꼭짓점 B와 변 CD 위의 점 E를 이은 선분 BE가 사다리꼴의 넓이를 반으로 나눕니다. 선분 DE와 선분 EC의 길이의 비를 가장 간단한 자연수의 비로 나타내세요.`,
    subtype: "trap-bisect", html: svg(300, 190, body, "넓이를 반으로 나누는 선분"), answer: ratioText(b - a, b + a),
    solution: `대각선 BD를 그으면 △ABD : △DBC = ${a} : ${b}(높이가 같음)이고 사다리꼴은 ${a + b}칸입니다. 반은 ${num((a + b) / 2)}칸이므로 △EBC = ${num((a + b) / 2)}칸, △DBE = ${b} − ${num((a + b) / 2)} = ${num((b - a) / 2)}칸입니다. △DBE와 △EBC는 높이가 같아 DE : EC = ${num((b - a) / 2)} : ${num((a + b) / 2)} = ${ratioText(b - a, b + a)}입니다.`,
    family: "trap-bisect-ratio", meta: { a, b }
  });
  return problem({
    prompt: fromC
      ? `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm, 변 AB가 ${side}cm인 사다리꼴 ABCD에서 꼭짓점 C와 변 AB 위의 점 E를 이은 선분 CE가 사다리꼴의 넓이를 반으로 나눕니다. 선분 AE는 몇 cm인가요?`
      : `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm, 변 CD가 ${side}cm인 사다리꼴 ABCD에서 꼭짓점 B와 변 CD 위의 점 E를 이은 선분 BE가 사다리꼴의 넓이를 반으로 나눕니다. 선분 DE는 몇 cm인가요?`,
    subtype: "trap-bisect", html: svg(300, 190, body, "넓이를 반으로 나누는 선분"), answer: `${num(de)}cm`,
    solution: `대각선 ${fromC ? "CA" : "BD"}를 그으면 두 삼각형의 넓이의 비는 ${a} : ${b}(높이가 같음) — 사다리꼴은 ${a + b}칸, 반은 ${num((a + b) / 2)}칸입니다. ${fromC ? "△EBC" : "△EBC"}가 ${num((a + b) / 2)}칸이 되려면 ${b}칸짜리 삼각형에서 ${num((b - a) / 2)}칸을 떼어 내야 하므로 ${fromC ? "AE : EB" : "DE : EC"} = ${num((b - a) / 2)} : ${num((a + b) / 2)}입니다. ${fromC ? "AE" : "DE"} = ${side} × ${b - a}/${2 * b} = ${num(de)}cm입니다.`,
    family: `trap-bisect-${kind}`, meta: { a, b, side }
  });
}
// 23. 연비로 나뉜 평행사변형·직사각형의 넓이
function c3ParallelogramRatioArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["ratio", "triangle"]) : sample(["ratio", "triangle", "fraction", "three", "three"]);
  const shape = sample(["직사각형", "평행사변형"]), skew = shape === "평행사변형" ? 0.35 : 0;
  const A = P(skew, 1), B = P(0, 0), C = P(1.6, 0), Dd = P(1.6 + skew, 1);
  const f = fitter([A, B, C, Dd], 300, 180), c = f(centroid([A, B, C, Dd]));
  const frame = poly([f(A), f(B), f(C), f(Dd)], { fill: "#fff" }) + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c);
  const mark = (pts, t) => { const m = centroid(pts.map(f)); return text(m.x, m.y, t, { size: 15 }); };
  if (kind === "three") {
    const L = sample([12, 16, 18, 20, 24, 30, 36]), k = sample([1.5, 2, 3, 4, 5]), m = sample([2, 2.5, 3, 4, 5, 6]);
    const x = q(2 * L * 2, 2 + 2 * k + 2 * m), eg = x.mul(q(2 * k, 2)).div(2), gc = q(L).sub(x).sub(eg);
    if (!x.int || !eg.int || gc.v <= 0) return c3ParallelogramRatioArea({ difficulty });
    const E = lerp(B, C, x.v / L), G = lerp(B, C, (x.v + eg.v) / L), F = add(A, sub(G, E));
    const body = frame.replace(/^/, "") + line(f(A), f(E)) + line(f(F), f(G)) + parMark(f(A), f(E)) + parMark(f(F), f(G)) + mark([A, B, E], "㉮") + mark([A, E, G, F], "㉯") + mark([F, G, C, Dd], "㉰")
      + nameOut(f(E), "E", c, 12) + nameOut(f(G), "G", c, 12) + nameOut(f(F), "F", c, 12);
    return problem({
      prompt: `${shape} ABCD(변 AD = ${L}cm)를 선분 AE, FG(AE ∥ FG)로 삼각형 ㉮, 평행사변형 ㉯, 사다리꼴 ㉰로 나누었습니다. ㉯의 넓이는 ㉮의 ${k}배, ㉰의 넓이는 ㉮의 ${m}배일 때, 선분 BE, EG, GC의 길이를 각각 구하세요.`,
      subtype: "para-ratio", html: svg(300, 180, body, "셋으로 나눈 사각형"), answer: `BE = ${x}cm, EG = ${eg}cm, GC = ${gc}cm`,
      solution: `높이가 모두 같으므로 넓이를 (밑변)으로 셉니다. ㉮ = BE ÷ 2, ㉯ = EG, ㉰ = (FD + GC) ÷ 2이고 AF = EG입니다. BE = x라 하면 EG = ${k}x ÷ 2이고, ㉰에서 FD + GC = (${L} − EG) + (${L} − x − EG) = ${m}x — 정리하면 2 × ${L} = x × (1 + ${k} + ${m})이므로 x = ${x}cm입니다. EG = ${eg}cm, GC = ${L} − ${x} − ${eg} = ${gc}cm입니다.`,
      family: "para-ratio-three", meta: { L, k, m }
    });
  }
  if (kind === "triangle") {
    const [p, qq] = sample([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4], [4, 3], [2, 5], [4, 5]]), E = lerp(B, C, p / (p + qq));
    const body = frame + poly([f(A), f(B), f(E)], { fill: YELLOW }) + line(f(A), f(E)) + nameOut(f(E), "E", c, 13) + mark([A, B, E], "㉮") + mark([A, E, C, Dd], "㉯");
    return problem({
      prompt: `${shape} ABCD의 변 BC 위의 점 E가 BE : EC = ${p} : ${qq}를 만족합니다. 선분 AE로 나눈 삼각형 ㉮와 사다리꼴 ㉯의 넓이의 비를 가장 간단한 자연수의 비로 나타내세요.`,
      subtype: "para-ratio", html: svg(300, 180, body, "선분 AE로 나눈 사각형"), answer: ratioText(p, p + 2 * qq),
      solution: `BC = AD = ${p + qq}칸이라 하면 ㉮ = BE × (높이) ÷ 2 = ${p}칸 × 높이 ÷ 2, ㉯ = (EC + AD) × 높이 ÷ 2 = (${qq} + ${p + qq})칸 × 높이 ÷ 2입니다. ㉮ : ㉯ = ${p} : ${p + 2 * qq}${gcd(p, p + 2 * qq) > 1 ? ` = ${ratioText(p, p + 2 * qq)}` : ""}입니다.`,
      family: "para-ratio-triangle", meta: { p, q: qq }
    });
  }
  let ae, ed, bf, fc, words;
  if (kind === "fraction") {
    const r1 = sample([q(1, 2), q(2, 3), q(3, 4), q(1, 3), q(2, 5), q(3, 5)]), r2 = sample([q(1, 2), q(1, 3), q(1, 4), q(2, 3), q(2, 5), q(3, 7)]);
    ed = q(1); ae = r1; fc = r2; const ad = ae.add(ed); bf = ad.sub(fc);
    if (bf.v <= 0) return c3ParallelogramRatioArea({ difficulty });
    words = `선분 AE의 길이는 선분 ED의 ${r1}이고, 선분 FC의 길이는 선분 ED의 ${r2}입니다`;
  } else {
    const simple = () => sample([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4], [4, 3], [2, 5], [3, 5]]), [p, qq] = simple(), [r, s] = simple();
    const L = lcm(p + qq, r + s);
    ae = q(p * L / (p + qq)); ed = q(qq * L / (p + qq)); bf = q(r * L / (r + s)); fc = q(s * L / (r + s));
    words = `AE : ED = ${p} : ${qq}, BF : FC = ${r} : ${s}입니다`;
  }
  const tot = ae.add(ed), E = lerp(A, Dd, ae.div(tot).v), F = lerp(B, C, bf.div(tot).v);
  const body = frame + poly([f(A), f(B), f(F), f(E)], { fill: YELLOW }) + line(f(E), f(F)) + nameOut(f(E), "E", c, 13) + nameOut(f(F), "F", c, 13) + mark([A, B, F, E], "㉮") + mark([E, F, C, Dd], "㉯");
  const left = ae.add(bf), right = ed.add(fc);
  return problem({
    prompt: `${shape} ABCD의 변 AD 위의 점 E와 변 BC 위의 점 F를 이어 ㉮와 ㉯로 나누었습니다. ${words}. ㉮와 ㉯의 넓이의 비를 가장 간단한 자연수의 비로 나타내세요.`,
    subtype: "para-ratio", html: svg(300, 180, body, "선분 EF로 나눈 사각형"), answer: ratioText(left, right),
    solution: `㉮와 ㉯는 높이가 같은 사다리꼴이라 넓이의 비 = (AE + BF) : (ED + FC)입니다. AD = BC이므로 두 변을 같은 길이로 맞추면 AE = ${ae}, ED = ${ed}, BF = ${bf}, FC = ${fc}입니다. (${ae} + ${bf}) : (${ed} + ${fc}) = ${left} : ${right} = ${ratioText(left, right)}입니다.`,
    family: `para-ratio-${kind}`, meta: {}
  });
}
// 24. 삼각형의 변의 비로 넓이 구하기(늘이기·안쪽 삼각형)
function c3TriangleRatioArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "inner" : sample(["inner", "extend", "extend"]);
  const A = QP(0, 0), B = QP(1, 0), C = QP(0, 1), tB = P(0, 0), tC = P(1, 0), tA = kind === "extend" ? P(0.5, Math.sqrt(3) / 2) : P(0.4, 0.85);   // 계산용 / 그림용(늘이기는 정삼각형)
  if (kind === "extend") {
    const x = randomInt(1, 4), y = randomInt(1, 4), z = randomInt(1, 4), side = randomInt(1, 3);
    const D = qLerp(A, B, q(1 + x)), E = qLerp(B, C, q(1 + y)), F = qLerp(C, A, q(1 + z));
    const k = qArea([D, E, F]).div(qArea([A, B, C]));
    const map = (p) => P(tB.x + (tC.x - tB.x) * p.x.v + (tA.x - tB.x) * p.y.v, tB.y + (tC.y - tB.y) * p.x.v + (tA.y - tB.y) * p.y.v);
    // 그림: A=tB?, 계산 좌표 A(0,0) B(1,0) C(0,1)을 그림 삼각형 tB, tC, tA로
    const Dp = map(D), Ep = map(E), Fp = map(F), Ap = map(A), Bp = map(B), Cp = map(C);
    const f = fitter([Dp, Ep, Fp], 300, 260), c0 = f(centroid([Ap, Bp, Cp]));
    const body = poly([f(Dp), f(Ep), f(Fp)], { fill: PALE }) + poly([f(Ap), f(Bp), f(Cp)], { fill: YELLOW }) + line(f(Bp), f(Dp)) + line(f(Cp), f(Ep)) + line(f(Ap), f(Fp))
      + names([[f(Ap), "A"], [f(Bp), "B"], [f(Cp), "C"], [f(Dp), "D"], [f(Ep), "E"], [f(Fp), "F"]], c0, 14);
    const lens = [side * x, side * y, side * z];
    return problem({
      prompt: `한 변이 ${side}cm인 정삼각형 ABC의 변 AB를 B 쪽으로 ${lens[0]}cm, 변 BC를 C 쪽으로 ${lens[1]}cm, 변 CA를 A 쪽으로 ${lens[2]}cm 늘여 삼각형 DEF를 만들었습니다(BD = ${lens[0]}cm, CE = ${lens[1]}cm, AF = ${lens[2]}cm). 삼각형 DEF의 넓이는 삼각형 ABC의 몇 배인가요?`,
      subtype: "tri-ratio", html: svg(300, 260, body, "변을 늘여 만든 삼각형"), answer: `${mixedText(k)}배`,
      solution: `삼각형 DEF를 ABC와 세 삼각형 DBE, ECF, FAD로 나눕니다. 각 삼각형은 한 각을 함께 쓰는 두 변이 ABC의 몇 배인지로 넓이를 셉니다(넓이는 두 변의 곱에 비례): △DBE = ${x} × (1 + ${y}) = ${x * (1 + y)}배, △ECF = ${y} × (1 + ${z}) = ${y * (1 + z)}배, △FAD = ${z} × (1 + ${x}) = ${z * (1 + x)}배. 모두 더하면 1 + ${x * (1 + y)} + ${y * (1 + z)} + ${z * (1 + x)} = ${mixedText(k)}배입니다.`,
      family: "tri-ratio-extend", meta: { x, y, z }
    });
  }
  const simple = () => sample([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4]]), [p1, q1] = simple(), [p2, q2] = simple(), [p3, q3] = simple();
  const D = qLerp(A, B, q(p1, p1 + q1)), E = qLerp(B, C, q(p2, p2 + q2)), F = qLerp(C, A, q(p3, p3 + q3));
  const k = qArea([D, E, F]).div(qArea([A, B, C])), S = k.d * randomInt(1, 3) * (k.d < 6 ? 6 : 1);
  const map = (p) => P(tB.x + (tC.x - tB.x) * p.x.v + (tA.x - tB.x) * p.y.v, tB.y + (tC.y - tB.y) * p.x.v + (tA.y - tB.y) * p.y.v);
  const [Ap, Bp, Cp, Dp, Ep, Fp] = [A, B, C, D, E, F].map(map), f = fitter([Ap, Bp, Cp], 280, 230), c0 = f(centroid([Ap, Bp, Cp]));
  const withArea = difficulty >= 2 && Math.random() < 0.5;
  const body = poly([f(Ap), f(Bp), f(Cp)], { fill: "#fff" }) + poly([f(Dp), f(Ep), f(Fp)], { fill: YELLOW }) + names([[f(Ap), "A"], [f(Bp), "B"], [f(Cp), "C"], [f(Dp), "D"], [f(Ep), "E"], [f(Fp), "F"]], c0, 13);
  return problem({
    prompt: `삼각형 ABC의 변 AB 위에 점 D(AD : DB = ${p1} : ${q1}), 변 BC 위에 점 E(BE : EC = ${p2} : ${q2}), 변 CA 위에 점 F(CF : FA = ${p3} : ${q3})를 잡았습니다. ${withArea ? `삼각형 ABC의 넓이가 ${S}㎠일 때, 색칠한 삼각형 DEF의 넓이는 몇 ㎠인가요?` : "색칠한 삼각형 DEF의 넓이는 삼각형 ABC의 넓이의 몇 분의 몇인가요?"}`,
    subtype: "tri-ratio", html: svg(280, 230, body, "삼각형 안의 삼각형"), answer: withArea ? areaText(k.mul(S)) : String(k),
    solution: `한 각을 함께 쓰는 삼각형의 넓이는 그 각을 낀 두 변의 곱에 비례합니다. 모서리의 세 삼각형은 △ADF = ${p1}/${p1 + q1} × ${q3}/${p3 + q3}, △BED = ${q1}/${p1 + q1} × ${p2}/${p2 + q2}, △CFE = ${q2}/${p2 + q2} × ${p3}/${p3 + q3}배입니다. 전체 1에서 세 삼각형을 빼면 △DEF = ${k}${withArea ? `이므로 ${S} × ${k} = ${num(k.mul(S).v)}㎠` : ""}입니다.`,
    family: `tri-ratio-inner${withArea ? "-area" : ""}`, meta: { p1, q1, p2, q2, p3, q3 }
  });
}

// ════ 4단원 보조선과 닮음 ════
// 25. 평행선과 닮음(피라미드 닮음·모래시계 닮음)
function c3SimilarParallel({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["pyramid", "hourglass"]) : sample(["pyramid", "pyramid2", "hourglass", "para"]);
  if (kind === "para") {
    const ae = randomInt(2, 8), bc = ae + randomInt(2, 10), af = randomInt(2, 7) * (ae / gcd(ae, bc)), fc = af * bc / ae;
    if (!Number.isInteger(fc) || fc > 40) return c3SimilarParallel({ difficulty });
    const A = P(0.3, 1), B = P(0, 0), C = P(1.8, 0), Dd = P(2.1, 1), E = lerp(A, Dd, ae / bc), F = meet(B, E, A, C);
    const f = fitter([A, B, C, Dd], 300, 180, 44), c = f(centroid([A, B, C, Dd])), sc = scene(300, 180);
    const ask = sample(["FC", "ED"]);
    sc.poly([f(A), f(B), f(C), f(Dd)], { fill: "#fff" }).line(f(A), f(C)).line(f(B), f(E)).poly([f(A), f(E), f(F)], { fill: YELLOW }).poly([f(C), f(B), f(F)], { fill: SOFT })
      .dim(f(A), f(E), c, `${ae}cm`);
    if (ask === "FC") sc.dim(f(B), f(C), c, `${bc}cm`);
    [[A, "A"], [B, "B"], [C, "C"], [Dd, "D"]].forEach(([p, n]) => sc.name(f(p), n, c));
    sc.name(f(E), "E", c, { k: 13, late: true }).name(f(F), "F", null, { size: 13, k: 12 });
    const body = sc.html();
    return problem({
      prompt: ask === "FC"
        ? `평행사변형 ABCD의 변 AD 위에 점 E를 잡고, 선분 BE와 대각선 AC의 교점을 F라 합니다. AE = ${ae}cm, BC = ${bc}cm, AF = ${af}cm일 때, 선분 FC는 몇 cm인가요?`
        : `평행사변형 ABCD의 변 AD 위에 점 E를 잡고, 선분 BE와 대각선 AC의 교점을 F라 합니다. AE = ${ae}cm, AF = ${af}cm, FC = ${fc}cm일 때, 선분 ED는 몇 cm인가요?`,
      subtype: "sim-parallel", html: svg(300, 180, body, "평행사변형과 모래시계 닮음"), answer: ask === "FC" ? `${fc}cm` : `${bc - ae}cm`,
      solution: `AE ∥ BC이므로 △AEF ∽ △CBF(모래시계 닮음, 엇각 둘)이고 AF : FC = AE : CB입니다. ${ask === "FC" ? `${af} : FC = ${ae} : ${bc}이므로 FC = ${af} × ${bc} ÷ ${ae} = ${fc}cm입니다.` : `BC = AE × FC ÷ AF = ${ae} × ${fc} ÷ ${af} = ${bc}cm = AD이므로 ED = ${bc} − ${ae} = ${bc - ae}cm입니다.`}`,
      family: `sim-para-${ask}`, meta: { ae, bc, af }
    });
  }
  const [m, n] = kind === "hourglass" ? sample([[1, 2], [2, 3], [3, 4], [3, 5], [2, 5], [4, 5]]) : [randomInt(1, 4), randomInt(1, 4)], k = randomInt(2, 5), j = randomInt(2, 5), hour = kind === "hourglass";
  const ad = m * k, db = n * k, de = m * j, bc = (m + n) * j, ae = m * randomInt(2, 5), ec = ae * n / m;
  const A = P(0.55, 1), B = P(0, 0), C = P(1.3, 0);
  let D, E;
  if (hour) { const t = Math.max(m / n, 0.62); D = add(A, mul(sub(A, B), t)); E = add(A, mul(sub(A, C), t)); }   // 그림은 작은 쪽을 조금 키워 글자가 겹치지 않게(길이는 글자로)
  else { D = lerp(A, B, m / (m + n)); E = lerp(A, C, m / (m + n)); }
  const f = fitter([A, B, C, D, E], 280, 230, 44), c = f(centroid([A, B, C])), sc = scene(280, 230);
  const two = kind === "pyramid2", fA = f(A), fB = f(B), fC = f(C), fD = f(D), fE = f(E);
  sc.poly([fA, fB, fC], { fill: "#fff" });
  if (hour) sc.poly([fA, fD, fE], { fill: SOFT }).line(fD, fB).line(fE, fC);
  // 모래시계의 AD는 작은 삼각형 바깥(E 반대쪽)으로 휜다
  sc.line(fD, fE, { color: GREEN }).mark(parMark(fD, fE), lerp(fD, fE, 0.5), 5).mark(parMark(fB, fC), lerp(fB, fC, 0.5), 5)
    .dim(fA, fD, hour ? fE : c, hour ? `${m * k}cm` : `${ad}cm`, { off: 22, fixed: !hour }).dim(...(hour ? [fA, fB] : [fD, fB]), c, hour ? `${n * k}cm` : `${db}cm`, { off: 22, fixed: !hour }).dim(fD, fE, fA, `${de}cm`);   // 연달은 두 호는 같은 높이로 이어 붙이고, DE는 꼭짓점 A 반대쪽(아래)으로
  if (two) sc.dim(fA, fE, c, `${ae}cm`, { off: 22, fixed: true }).dim(fE, fC, c, "y", { off: 22, fixed: true });
  sc.dim(fB, fC, hour ? fA : c, "x");
  const c2 = centroid([fB, fC, fD, fE]);
  [[fA, "A"], [fB, "B"], [fC, "C"], [fD, "D"], [fE, "E"]].forEach(([p, n2]) => sc.name(p, n2, c2));
  const body = sc.html();
  const BC = hour ? n * j : bc, deLen = hour ? m * j : de;
  if (hour) return problem({
    prompt: `두 선분 BD와 CE가 점 A에서 만나고 선분 DE와 선분 BC가 평행합니다. AD = ${m * k}cm, AB = ${n * k}cm, DE = ${deLen}cm일 때, 선분 BC(x)는 몇 cm인가요?`,
    subtype: "sim-parallel", html: svg(280, 230, body, "모래시계 닮음"), answer: `${BC}cm`,
    solution: `DE ∥ BC라 엇각이 같고 맞꼭지각도 같아 △ADE ∽ △ABC(모래시계 닮음)입니다. 닮음비 AD : AB = ${m * k} : ${n * k} = ${m} : ${n}이므로 x = ${deLen} × ${n} ÷ ${m} = ${BC}cm입니다.`,
    family: "sim-hourglass", meta: { m, n }
  });
  return problem({
    prompt: two
      ? `삼각형 ABC에서 변 AB 위의 점 D와 변 AC 위의 점 E에 대해 DE ∥ BC입니다. AD = ${ad}cm, DB = ${db}cm, DE = ${de}cm, AE = ${ae}cm일 때, x(선분 BC)와 y(선분 EC)를 각각 구하세요.`
      : `삼각형 ABC에서 변 AB 위의 점 D와 변 AC 위의 점 E에 대해 DE ∥ BC입니다. AD = ${ad}cm, DB = ${db}cm, DE = ${de}cm일 때, 선분 BC(x)는 몇 cm인가요?`,
    subtype: "sim-parallel", html: svg(280, 230, body, "피라미드 닮음"), answer: two ? `x = ${bc}cm, y = ${num(ec)}cm` : `${bc}cm`,
    solution: `DE ∥ BC라 동위각이 같아 △ADE ∽ △ABC(피라미드 닮음)입니다. 닮음비 AD : AB = ${ad} : ${ad + db} = ${m} : ${m + n}이므로 x = ${de} × ${m + n} ÷ ${m} = ${bc}cm입니다.${two ? ` 또 AE : EC = AD : DB = ${m} : ${n}이라 y = ${ae} × ${n} ÷ ${m} = ${num(ec)}cm입니다.` : ""}`,
    family: `sim-${kind}`, meta: { m, n }
  });
}
// 26. 한 각을 함께 쓰는 닮음(뒤집힌 닮음·직각삼각형·각의 이등분)
function c3SimilarCommonAngle({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["anti", "square"]) : sample(["anti", "square", "altitude", "bisector", "sixty"]);
  if (kind === "sixty") {
    const [bc, bd] = sample([[12, 8], [10, 6], [15, 10], [20, 12], [14, 10], [9, 6], [8, 6], [24, 16], [18, 12], [21, 14]]);
    const ab = bd * bc / (bc - bd);
    const B = P(0, 0), C = polar(B, bc, -60 + 90 - 30), A = polar(B, ab, 60 + 0);   // ∠ABC = 120°
    const Cq = polar(B, bc, -60), Dd = polar(B, bd, 0), Aq = polar(B, ab, 60);
    if (!near(dist(meet(Aq, Cq, B, Dd), B), bd, 1e-6)) return c3SimilarCommonAngle({ difficulty });
    void C; void A;
    const f = fitter([Aq, B, Cq], 280, 240), c = f(centroid([Aq, B, Cq]));
    const body = poly([f(Aq), f(B), f(Cq)], { fill: "#fff" }) + line(f(B), f(Dd), { color: GREEN }) + angleMark(f(B), f(Aq), f(Dd), 22, "60°", { color: INK, size: 12 }) + angleMark(f(B), f(Dd), f(Cq), 30, "60°", { color: INK, size: 12 })
      + dim(f(B), f(Cq), c, `${bc}cm`) + dim(f(B), f(Dd), P(f(B).x, f(B).y - 30), `${bd}cm`, { off: 8 }) + dim(f(B), f(Aq), c, "?") + names([[f(Aq), "A"], [f(B), "B"], [f(Cq), "C"]], c) + nameOut(f(Dd), "D", f(B), 13);
    return problem({
      prompt: `삼각형 ABC에서 선분 BD가 ∠ABC를 똑같이 나누어 ∠ABD = ∠DBC = 60°입니다(점 D는 변 AC 위). BC = ${bc}cm, BD = ${bd}cm일 때, 변 AB는 몇 cm인가요?`,
      subtype: "sim-common", html: svg(280, 240, body, "120°를 반으로 나눈 선분"), answer: `${ab}cm`,
      solution: `D를 지나 AB에 평행한 선을 그어 BC와 만나는 점을 E라 하면 ∠BDE = ∠ABD = 60°(엇각), ∠DBE = 60°라 △DBE는 정삼각형 — DE = BE = ${bd}cm입니다. △CED ∽ △CBA(피라미드 닮음)이므로 DE : AB = CE : CB, ${bd} : AB = ${bc - bd} : ${bc}, AB = ${bd} × ${bc} ÷ ${bc - bd} = ${ab}cm입니다.`,
      family: "sim-sixty", meta: { bc, bd }
    });
  }
  if (kind === "altitude") {
    const [bd, dc] = sample([[4, 9], [2, 8], [3, 12], [4, 16], [9, 16], [5, 20], [8, 18], [1, 9], [3, 27], [6, 24]]);
    const ad = Math.sqrt(bd * dc), ask = difficulty >= 3 ? sample(["AD", "AB2"]) : "AD";
    const B = P(0, 0), Dd = P(bd, 0), C = P(bd + dc, 0), A = P(bd, ad);
    const f = fitter([A, B, C], 300, 200), c = f(centroid([A, B, C]));
    const body = poly([f(A), f(B), f(C)], { fill: "#fff" }) + line(f(A), f(Dd), { color: GREEN }) + rightMark(f(A), f(B), f(C), 9) + rightMark(f(Dd), f(A), f(C), 8)
      + dim(f(B), f(Dd), P(f(B).x, f(B).y - 30), `${bd}cm`) + dim(f(Dd), f(C), P(f(Dd).x, f(Dd).y - 30), `${dc}cm`) + (ask === "AD" ? dim(f(A), f(Dd), P(f(A).x + 30, f(A).y), "?", { off: 8 }) : "")
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"]], c) + nameOut(f(Dd), "D", P(f(Dd).x, f(Dd).y - 30), 13);
    if (ask === "AB2") return problem({
      prompt: `∠A = 90°인 직각삼각형 ABC의 꼭짓점 A에서 빗변 BC에 수선 AD를 그었더니 BD = ${bd}cm, DC = ${dc}cm였습니다. (변 AB) × (변 AB)는 얼마인가요?`,
      subtype: "sim-common", html: svg(300, 200, body, "직각삼각형과 빗변에 내린 수선"), answer: `${bd * (bd + dc)}`,
      solution: `△ABC와 △DBA는 ∠B를 함께 쓰고 직각이 하나씩 있어 닮음입니다. AB : BC = DB : BA이므로 AB × AB = BD × BC = ${bd} × ${bd + dc} = ${bd * (bd + dc)}입니다.`,
      family: "sim-altitude-ab", meta: { bd, dc }
    });
    return problem({
      prompt: `∠A = 90°인 직각삼각형 ABC의 꼭짓점 A에서 빗변 BC에 수선 AD를 그었더니 BD = ${bd}cm, DC = ${dc}cm였습니다. 선분 AD는 몇 cm인가요?`,
      subtype: "sim-common", html: svg(300, 200, body, "직각삼각형과 빗변에 내린 수선"), answer: `${ad}cm`,
      solution: `△DBA와 △DAC는 직각이 있고 ∠DAB = ∠C(둘 다 ∠B와 더해 90°)라 닮음입니다. DB : DA = DA : DC이므로 AD × AD = ${bd} × ${dc} = ${bd * dc}, 곱해서 ${bd * dc}이 되는 같은 두 수는 ${ad}라 AD = ${ad}cm입니다.`,
      family: "sim-altitude", meta: { bd, dc }
    });
  }
  if (kind === "bisector") {
    const ab = randomInt(4, 12), ac = randomInt(4, 12), k = randomInt(1, 3), bc = (ab + ac) * k;
    if (ab === ac || bc >= ab + ac || bc <= Math.abs(ab - ac)) return c3SimilarCommonAngle({ difficulty: 3 });
    const B = P(0, 0), C = P(bc, 0), cosB = (ab * ab + bc * bc - ac * ac) / (2 * ab * bc), A = P(ab * cosB, ab * Math.sqrt(1 - cosB * cosB)), Dd = P(ab * k, 0);
    if (!near(angleAt(A, B, Dd), angleAt(A, Dd, C), 1e-6)) return c3SimilarCommonAngle({ difficulty: 3 });
    const f = fitter([A, B, C], 300, 210), c = f(centroid([A, B, C]));
    const body = poly([f(A), f(B), f(C)], { fill: "#fff" }) + line(f(A), f(Dd), { color: GREEN }) + angleMark(f(A), f(B), f(Dd), 22, "", { color: GREEN }) + angleMark(f(A), f(Dd), f(C), 28, "", { color: GREEN })
      + dim(f(A), f(B), c, `${ab}cm`) + dim(f(A), f(C), c, `${ac}cm`) + dim(f(B), f(C), P(f(B).x, f(B).y - 40), `${bc}cm`, { off: 28 }) + dim(f(B), f(Dd), P(f(B).x, f(B).y - 40), "?", { off: 10 })
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"]], c) + nameOut(f(Dd), "D", P(f(Dd).x, f(Dd).y - 30), 13);
    return problem({
      prompt: `삼각형 ABC에서 AB = ${ab}cm, AC = ${ac}cm, BC = ${bc}cm이고, 선분 AD는 ∠A를 똑같이 둘로 나눕니다(점 D는 변 BC 위). 선분 BD는 몇 cm인가요?`,
      subtype: "sim-common", html: svg(300, 210, body, "각의 이등분선"), answer: `${ab * k}cm`,
      solution: `C를 지나 AD에 평행한 선을 그어 BA의 늘인 선과 만나는 점을 E라 하면 ∠ACE = ∠AEC(엇각·동위각이 ∠A의 반으로 같음)라 AE = AC = ${ac}cm입니다. △BAD ∽ △BEC(피라미드 닮음)이므로 BD : DC = BA : AE = ${ab} : ${ac}입니다. BD = ${bc} × ${ab} ÷ ${ab + ac} = ${ab * k}cm입니다.`,
      family: "sim-bisector", meta: { ab, ac, bc }
    });
  }
  if (kind === "square") {
    const [bd, bc] = sample([[4, 9], [2, 8], [3, 12], [4, 16], [9, 16], [5, 20], [8, 18], [4, 25], [9, 25], [6, 24], [3, 27]]);
    const ba = Math.sqrt(bd * bc), ask = Math.random() < 0.5 ? "BA" : "BD";
    const B = P(0, 0), C = P(bc, 0), Dd = P(bd, 0), cosB = ba / bc * 0.5 + 0.45, A = polar(B, ba, Math.acos(Math.min(0.95, Math.max(0.2, cosB))) / R);
    const f = fitter([A, B, C], 300, 210), c = f(centroid([A, B, C]));
    const body = poly([f(A), f(B), f(C)], { fill: "#fff" }) + line(f(A), f(Dd), { color: GREEN }) + angleMark(f(A), f(B), f(Dd), 22, "●", { color: GREEN, size: 10 }) + angleMark(f(C), f(A), f(B), 26, "●", { color: GREEN, size: 10 })
      + (ask === "BA" ? dim(f(B), f(Dd), P(f(B).x, f(B).y - 40), `${bd}cm`) + dim(f(B), f(C), P(f(B).x, f(B).y - 40), `${bc}cm`, { off: 30 }) + dim(f(A), f(B), c, "?")
        : dim(f(A), f(B), c, `${ba}cm`) + dim(f(B), f(C), P(f(B).x, f(B).y - 40), `${bc}cm`, { off: 30 }) + dim(f(B), f(Dd), P(f(B).x, f(B).y - 40), "?"))
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"]], c) + nameOut(f(Dd), "D", P(f(Dd).x, f(Dd).y - 30), 13);
    return problem({
      prompt: ask === "BA"
        ? `삼각형 ABC의 변 BC 위에 ∠BAD = ∠BCA가 되도록 점 D를 잡았습니다. BD = ${bd}cm, BC = ${bc}cm일 때, 변 AB는 몇 cm인가요?`
        : `삼각형 ABC의 변 BC 위에 ∠BAD = ∠BCA가 되도록 점 D를 잡았습니다. AB = ${ba}cm, BC = ${bc}cm일 때, 선분 BD는 몇 cm인가요?`,
      subtype: "sim-common", html: svg(300, 210, body, "한 각을 함께 쓰는 두 삼각형"), answer: ask === "BA" ? `${ba}cm` : `${bd}cm`,
      solution: `△BAD와 △BCA는 ∠B를 함께 쓰고 ∠BAD = ∠BCA이므로 닮음(AA 닮음)입니다. 작은 삼각형을 뒤집어 큰 삼각형에 겹치면 BA : BC = BD : BA, 곧 BA × BA = BD × BC = ${bd} × ${bc} = ${bd * bc}입니다. ${ask === "BA" ? `곱해서 ${bd * bc}이 되는 같은 두 수는 ${ba}라 AB = ${ba}cm` : `BD = ${ba * ba} ÷ ${bc} = ${bd}cm`}입니다.`,
      family: `sim-square-${ask}`, meta: { bd, bc }
    });
  }
  // anti: △ABC, D on AB, E on AC, ∠ADE = ∠ACB → AD × AB = AE × AC
  let ab, ac, ad, ae;
  do { ab = randomInt(6, 18); ac = randomInt(6, 18); ad = randomInt(2, Math.min(ab, ac) - 2); ae = ad * ab / ac; } while (!Number.isInteger(ae) || ae >= ac || ab === ac || ae === ad);
  const angA = randomInt(50, 75), A = P(0, 0), B = polar(A, ab, 180 + 0), C = polar(A, ac, 180 + angA);
  const Dd = lerp(A, B, ad / ab), E = lerp(A, C, ae / ac);
  if (!near(angleAt(Dd, A, E), angleAt(C, A, B), 1e-6)) return c3SimilarCommonAngle({ difficulty });
  const f = fitter([A, B, C], 300, 220), c = f(centroid([A, B, C]));
  const body = poly([f(A), f(B), f(C)], { fill: "#fff" }) + poly([f(A), f(Dd), f(E)], { fill: SOFT }) + line(f(Dd), f(E), { color: GREEN })
    + angleMark(f(Dd), f(A), f(E), 18, "●", { color: GREEN, size: 10 }) + angleMark(f(C), f(A), f(B), 22, "●", { color: GREEN, size: 10 })
    + dim(f(A), f(B), c, `${ab}cm`) + dim(f(A), f(C), c, `${ac}cm`) + dim(f(A), f(Dd), P(f(A).x, f(A).y - 50), `${ad}cm`, { off: 8 }) + dim(f(A), f(E), P(f(A).x + 60, f(A).y), "?", { off: 8 })
    + names([[f(A), "A"], [f(B), "B"], [f(C), "C"]], c) + nameOut(f(Dd), "D", c, 13) + nameOut(f(E), "E", c, 13);
  return problem({
    prompt: `삼각형 ABC에서 변 AB 위의 점 D와 변 AC 위의 점 E를 ∠ADE = ∠ACB가 되도록 잡았습니다. AB = ${ab}cm, AC = ${ac}cm, AD = ${ad}cm일 때, 선분 AE는 몇 cm인가요?`,
    subtype: "sim-common", html: svg(300, 220, body, "뒤집힌 닮음"), answer: `${ae}cm`,
    solution: `△ADE와 △ACB는 ∠A를 함께 쓰고 ∠ADE = ∠ACB라 닮음(AA)입니다. △ADE를 ∠A의 이등분선으로 뒤집으면 DE ∥ BC가 되어 피라미드 닮음 — AD : AC = AE : AB입니다. AE = ${ad} × ${ab} ÷ ${ac} = ${ae}cm입니다.`,
    family: "sim-anti", meta: { ab, ac, ad }
  });
}
// 27. 사다리꼴에서 밑변에 평행한 선분
const BISECT_PAIRS = [[7, 17], [1, 41], [7, 23], [17, 31], [3, 21], [9, 33], [6, 42], [5, 35], [2, 14], [21, 51], [14, 34]];
function c3TrapezoidParallelSegment({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["center", "leg"]) : sample(["center", "full", "leg", "leg", "cross", "bisect"]);
  if (kind === "bisect") {
    const [a, b] = sample(BISECT_PAIRS), pq = Math.sqrt((a * a + b * b) / 2);
    const T = trapezoid(a, b, 0.4, 0.15), h = (pq - b) / (a - b), Pp = lerp(T.B, T.A, h), Qq = lerp(T.C, T.D, h);
    const f = fitter([T.A, T.B, T.C, T.D], 300, 190), c = f(centroid([T.A, T.B, T.C, T.D]));
    const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + poly([f(Pp), f(T.B), f(T.C), f(Qq)], { fill: YELLOW }) + line(f(Pp), f(Qq), { color: GREEN })
      + dim(f(T.A), f(T.D), c, `${a}cm`) + dim(f(T.B), f(T.C), c, `${b}cm`) + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + nameOut(f(Pp), "P", c, 13) + nameOut(f(Qq), "Q", c, 13);
    if (!near(areaOf([Pp, T.B, T.C, Qq]) * 2, areaOf([T.A, T.B, T.C, T.D]), 1e-6)) return c3TrapezoidParallelSegment({ difficulty });
    return problem({
      prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD에서 밑변에 평행한 선분 PQ가 사다리꼴의 넓이를 반으로 나눕니다. 선분 PQ는 몇 cm인가요?`,
      subtype: "trap-parallel", html: svg(300, 190, body, "넓이를 반으로 나누는 평행선"), answer: `${pq}cm`,
      solution: `두 다리를 늘여 만나는 점을 O라 하면 O에서 본 세 삼각형(밑변 AD, PQ, BC)은 모두 닮음이고 넓이는 밑변을 두 번 곱한 수에 비례합니다. 두 부분의 넓이가 같으려면 PQ × PQ − ${a} × ${a} = ${b} × ${b} − PQ × PQ, PQ × PQ = (${a * a} + ${b * b}) ÷ 2 = ${pq * pq}이므로 PQ = ${pq}cm입니다.`,
      family: "trap-parallel-bisect", meta: { a, b }
    });
  }
  if (kind === "cross") {
    const [p, qq] = sample([[3, 6], [4, 12], [6, 12], [10, 15], [6, 30], [12, 24], [5, 20], [9, 18], [14, 35], [20, 30], [4, 6], [12, 36]]);
    const bc = (p + qq) * randomInt(1, 2), ask = sample(["EF", "BF"]);
    const B = P(0, 0), C = P(bc, 0), A = P(0, p), Dd = P(bc, qq), E = meet(A, C, B, Dd), F = P(E.x, 0);
    const ef = p * qq / (p + qq), bf = bc * p / (p + qq);
    if (!near(E.y, ef, 1e-9)) return c3TrapezoidParallelSegment({ difficulty });
    const f = fitter([A, B, C, Dd], 280, 200), c = f(P(bc / 2, qq / 3));
    const body = line(f(B), f(C)) + line(f(A), f(B), { width: 2.4 }) + line(f(Dd), f(C), { width: 2.4 }) + line(f(E), f(F), { width: 2.4, color: GREEN }) + line(f(A), f(C)) + line(f(B), f(Dd))
      + dim(f(A), f(B), c, `${p}cm`) + dim(f(C), f(Dd), c, `${qq}cm`) + (ask === "EF" ? dim(f(F), f(E), P(f(E).x + 30, f(E).y), "?", { off: 8 }) : dim(f(B), f(C), P(f(B).x, f(B).y - 40), `${bc}cm`, { off: 24 }) + dim(f(B), f(F), P(f(B).x, f(B).y - 40), "?"))
      + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c) + nameOut(f(E), "E", P(f(E).x, f(E).y - 30), 13) + nameOut(f(F), "F", P(f(F).x, f(F).y - 30), 13);
    return problem({
      prompt: ask === "EF"
        ? `선분 AB, EF, DC가 서로 평행하고 모두 직선 BC 위에 서 있습니다. 선분 AC와 BD가 점 E에서 만나고 AB = ${p}cm, DC = ${qq}cm일 때, 선분 EF는 몇 cm인가요?`
        : `선분 AB, EF, DC가 서로 평행하고 모두 직선 BC 위에 서 있습니다. 선분 AC와 BD가 점 E에서 만나고 AB = ${p}cm, DC = ${qq}cm, BC = ${bc}cm일 때, 선분 BF는 몇 cm인가요?`,
      subtype: "trap-parallel", html: svg(280, 200, body, "평행한 세 선분"), answer: ask === "EF" ? `${num(ef)}cm` : `${num(bf)}cm`,
      solution: `△EAB ∽ △ECD(모래시계 닮음)라 AE : EC = BE : ED = ${p} : ${qq}입니다. ${ask === "EF" ? `△CEF ∽ △CAB에서 EF : AB = CE : CA = ${qq} : ${p + qq}이므로 EF = ${p} × ${qq} ÷ ${p + qq} = ${num(ef)}cm입니다.` : `BF : FC = AE : EC = ${p} : ${qq}이므로 BF = ${bc} × ${p} ÷ ${p + qq} = ${num(bf)}cm입니다.`}`,
      family: `trap-parallel-cross-${ask}`, meta: { p, q: qq }
    });
  }
  if (kind === "leg") {
    const [m, n] = sample([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), a = randomInt(2, 10), b = a + (m + n) * randomInt(1, 4);
    const ef = (n * a + m * b) / (m + n);
    if (!Number.isInteger(ef)) return c3TrapezoidParallelSegment({ difficulty });
    const T = trapezoid(a, b, 0.45, 0.15), E = lerp(T.A, T.B, m / (m + n)), F = lerp(T.D, T.C, m / (m + n));
    if (!near(dist(E, F), ef, 1e-6)) return c3TrapezoidParallelSegment({ difficulty });
    const f = fitter([T.A, T.B, T.C, T.D], 300, 190), c = f(centroid([T.A, T.B, T.C, T.D]));
    const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + line(f(E), f(F), { color: GREEN }) + line(f(T.A), f(T.C), { dash: "5 4", color: "#8b9891" }) + dim(f(T.A), f(T.D), c, `${a}cm`) + dim(f(T.B), f(T.C), c, `${b}cm`) + dim(f(E), f(F), P(f(E).x + 50, f(E).y + 40), "?", { off: 8 })
      + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + nameOut(f(E), "E", c, 13) + nameOut(f(F), "F", c, 13);
    return problem({
      prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD에서 변 AB 위의 점 E와 변 DC 위의 점 F는 AE : EB = DF : FC = ${m} : ${n}이고, 선분 EF는 밑변에 평행합니다. 선분 EF는 몇 cm인가요?`,
      subtype: "trap-parallel", html: svg(300, 190, body, "다리를 나누는 평행선"), answer: `${ef}cm`,
      solution: `대각선 AC를 그어 EF를 두 토막으로 나눕니다. △AEG ∽ △ABC에서 EG = ${b} × ${m} ÷ ${m + n} = ${num(b * m / (m + n))}cm, △CGF ∽ △CAD에서 GF = ${a} × ${n} ÷ ${m + n} = ${num(a * n / (m + n))}cm입니다. EF = ${num(b * m / (m + n))} + ${num(a * n / (m + n))} = ${ef}cm입니다.`,
      family: "trap-parallel-leg", meta: { a, b, m, n }
    });
  }
  const [a, b] = sample([[3, 6], [4, 12], [6, 12], [10, 15], [6, 30], [12, 24], [5, 20], [9, 18], [14, 35], [20, 30], [12, 36], [15, 30]]);
  const eo = a * b / (a + b), full = kind === "full";
  const T = trapezoid(a, b, 0.45, 0.15), O = meet(T.A, T.C, T.B, T.D), E = meet(O, add(O, P(1, 0)), T.A, T.B), F = meet(O, add(O, P(1, 0)), T.D, T.C);
  if (!near(dist(E, O), eo, 1e-6)) return c3TrapezoidParallelSegment({ difficulty });
  const f = fitter([T.A, T.B, T.C, T.D], 300, 190), c = f(centroid([T.A, T.B, T.C, T.D]));
  const body = poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }) + line(f(T.A), f(T.C)) + line(f(T.B), f(T.D)) + line(f(E), f(F), { color: GREEN })
    + dim(f(T.A), f(T.D), c, `${a}cm`) + dim(f(T.B), f(T.C), c, `${b}cm`) + names([[f(T.A), "A"], [f(T.B), "B"], [f(T.C), "C"], [f(T.D), "D"]], c) + nameOut(f(E), "E", c, 13) + nameOut(f(F), "F", c, 13) + text(f(O).x, f(O).y - 13, "O", { size: 13, weight: 700 });
  return problem({
    prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD의 두 대각선의 교점 O를 지나 밑변에 평행한 선분 EF를 그었습니다(점 E는 변 AB, 점 F는 변 DC 위). 선분 ${full ? "EF" : "EO"}는 몇 cm인가요?`,
    subtype: "trap-parallel", html: svg(300, 190, body, "대각선의 교점을 지나는 평행선"), answer: `${num(full ? 2 * eo : eo)}cm`,
    solution: `△AOD ∽ △COB(모래시계 닮음)라 AO : OC = ${a} : ${b}입니다. △AEO ∽ △ABC(피라미드 닮음)에서 EO : BC = AO : AC = ${a} : ${a + b}이므로 EO = ${b} × ${a} ÷ ${a + b} = ${num(eo)}cm입니다.${full ? ` OF도 같은 길이라 EF = ${num(2 * eo)}cm입니다.` : ""}`,
    family: `trap-parallel-${kind}`, meta: { a, b }
  });
}
// 28. 사다리꼴의 모래시계 닮음과 넓이
function c3HourglassArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "side" : sample(["side", "top", "mid"]);
  if (kind === "mid") {
    const a = randomInt(2, 8) * 2, b = randomInt(Math.ceil(a / 2) + 2, 12) * 2, h = randomInt(3, 12);
    const half = b / 2, yP = q(h * half, a + half), area = q(half).mul(yP).div(2);
    const T = trapezoid(a, b, 0.42, 0.12), M = lerp(T.B, T.C, 0.5), Pp = meet(T.A, M, T.B, T.D);
    if (!near(Pp.y / T.A.y * h, yP.v, 1e-6)) return c3HourglassArea({ difficulty });
    const f = fitter([T.A, T.B, T.C, T.D], 300, 190, 46), c = f(centroid([T.A, T.B, T.C, T.D])), sc = scene(300, 190);
    sc.poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }).poly([f(Pp), f(T.B), f(M)], { fill: YELLOW }).line(f(T.A), f(M)).line(f(T.B), f(T.D))
      .dim(f(T.A), f(T.D), c, `${a}cm`).dim(f(T.B), f(T.C), c, `${b}cm`)
      .line(P(f(T.D).x + 16, f(T.D).y), P(f(T.D).x + 16, f(T.C).y), { color: "#7d8a83", width: 1.4, dash: "4 4" }).near(f(T.D).x + 16, (f(T.D).y + f(T.C).y) / 2, `${h}cm`, { size: 13 });
    [[T.A, "A"], [T.B, "B"], [T.C, "C"], [T.D, "D"]].forEach(([p, n]) => sc.name(f(p), n, c));
    sc.name(f(M), "M", c, { size: 13, k: 13 }).name(f(Pp), "P", null, { size: 13, k: 12 });
    const body = sc.html();
    return problem({
      prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm, 높이가 ${h}cm인 사다리꼴 ABCD에서 점 M은 변 BC의 가운데 점입니다. 선분 AM과 대각선 BD의 교점을 P라 할 때, 색칠한 삼각형 PBM의 넓이는 몇 ㎠인가요?`,
      subtype: "hour-area", html: svg(300, 190, body, "사다리꼴과 모래시계 닮음"), answer: `${mixedText(area)}㎠`,
      solution: `AD ∥ BM이라 △PAD ∽ △PMB(모래시계 닮음)이고 닮음비는 AD : MB = ${a} : ${half}입니다. 그래서 P의 높이(BC에서)는 ${h} × ${half} ÷ ${a + half} = ${mixedText(yP)}cm이고, △PBM = ${half} × ${mixedText(yP)} ÷ 2 = ${mixedText(area)}㎠입니다.`,
      family: "hour-area-mid", meta: { a, b, h }
    });
  }
  const [p, qq] = sample([[1, 2], [2, 3], [1, 3], [3, 4], [2, 5], [3, 5], [1, 4], [4, 5]]), k = randomInt(1, 4), m = randomInt(1, 6);
  const a = p * k * 2, b = qq * k * 2, side = p * qq * m, top = p * p * m, bottom = qq * qq * m, total = m * (p + qq) ** 2;
  const T = trapezoid(a, b, 0.42, 0.15), O = meet(T.A, T.C, T.B, T.D);
  const f = fitter([T.A, T.B, T.C, T.D], 300, 190, 46), c = f(centroid([T.A, T.B, T.C, T.D])), sc = scene(300, 190);
  const given = kind === "side" ? [T.A, T.B, O] : [T.A, O, T.D], gv = kind === "side" ? side : top;
  sc.poly([f(T.A), f(T.B), f(T.C), f(T.D)], { fill: "#fff" }).poly(given.map(f), { fill: YELLOW }).line(f(T.A), f(T.C)).line(f(T.B), f(T.D)).inside(given.map(f), `${gv}㎠`, { size: 12, host: [T.A, T.B, T.C, T.D].map(f) })
    .dim(f(T.A), f(T.D), c, `${a}cm`).dim(f(T.B), f(T.C), c, `${b}cm`);
  [[T.A, "A"], [T.B, "B"], [T.C, "C"], [T.D, "D"]].forEach(([p, n]) => sc.name(f(p), n, c));
  sc.name(f(O), "O", centroid(given.map(f)), { size: 13, k: 12, early: true });   // 색칠한 삼각형 반대쪽에
  const body = sc.html();
  return problem({
    prompt: `윗변 AD가 ${a}cm, 아랫변 BC가 ${b}cm인 사다리꼴 ABCD의 두 대각선이 점 O에서 만납니다. 삼각형 ${kind === "side" ? "ABO" : "AOD"}의 넓이가 ${gv}㎠일 때, 사다리꼴 ABCD의 넓이는 몇 ㎠인가요?`,
    subtype: "hour-area", html: svg(300, 190, body, "사다리꼴의 두 대각선"), answer: `${total}㎠`,
    solution: `△AOD ∽ △COB(모래시계 닮음)라 AO : OC = DO : OB = ${a} : ${b} = ${p} : ${qq}입니다. 높이가 같은 삼각형끼리 밑변의 비로 넓이를 나누면 △AOD : △ABO : △DOC : △BOC = ${p * p} : ${p * qq} : ${p * qq} : ${qq * qq}이고, 한 칸은 ${gv} ÷ ${kind === "side" ? p * qq : p * p} = ${m}㎠입니다. 사다리꼴 = ${m} × ${(p + qq) ** 2} = ${total}㎠입니다.`,
    family: `hour-area-${kind}`, meta: { p, q: qq, m }
  });
}
// 29. 평행사변형·정사각형 안의 연비 — 늘인 선으로 모래시계 닮음을 만들어 선분의 비 구하기
function c3HourglassRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "diag" : sample(["diag", "cross", "cross", "three"]);
  const shape = sample(["평행사변형", "정사각형", "직사각형"]);
  // 계산은 단위 정사각형(비는 기울여도 그대로), 그림은 모양대로
  const A = QP(0, 1), B = QP(0, 0), C = QP(1, 0), D = QP(1, 1);
  const skew = shape === "평행사변형" ? 0.35 : 0, wide = shape === "직사각형" ? 1.6 : 1;
  const map = (p) => P(p.x.v * wide + p.y.v * skew, p.y.v);
  const fit = fitter([A, B, C, D].map(map), 260, 230), F0 = (p) => fit(map(p)), c = F0(QP(q(1, 2), q(1, 2)));
  const frame = poly([A, B, C, D].map(F0), { fill: "#fff" }) + names([[F0(A), "A"], [F0(B), "B"], [F0(C), "C"], [F0(D), "D"]], c);
  const lab = (p, t) => nameOut(F0(p), t, c, 13);
  const inner = (p, t) => { const s = F0(p); return text(s.x + 11, s.y - 11, t, { size: 13, weight: 700 }); };
  if (kind === "diag") {
    const [p, qq] = sample([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4], [2, 5], [3, 5]]), E = qLerp(B, C, q(p, p + qq)), X = qMeet(A, E, B, D);
    const ask = sample(["AF", "BF"]);
    const ans = ask === "AF" ? ratioText(X.t, q(1).sub(X.t)) : ratioText(X.u, q(1).sub(X.u));
    const body = frame + line(F0(A), F0(E), { color: GREEN }) + line(F0(B), F0(D)) + lab(E, "E") + inner(X.p, "F");
    return problem({
      prompt: `${shape} ABCD의 변 BC 위의 점 E가 BE : EC = ${p} : ${qq}를 만족합니다. 선분 AE와 대각선 BD의 교점을 F라 할 때, ${ask === "AF" ? "AF : FE" : "BF : FD"}를 가장 간단한 자연수의 비로 나타내세요.`,
      subtype: "hour-ratio", html: svg(260, 230, body, `${shape}과 대각선`), answer: ans,
      solution: `BE ∥ AD라 △FBE ∽ △FDA(모래시계 닮음)이고 닮음비 BE : DA = ${p} : ${p + qq}입니다. 그래서 ${ask === "AF" ? `AF : FE = ${p + qq} : ${p}` : `BF : FD = ${p} : ${p + qq}`}${ans !== (ask === "AF" ? `${p + qq} : ${p}` : `${p} : ${p + qq}`) ? ` = ${ans}` : ""}입니다.`,
      family: `hour-ratio-diag-${ask}`, meta: { p, q: qq }
    });
  }
  if (kind === "three") {
    // 대각선 BD가 두 선분 AN(N은 BC 위), CM(M은 AD 위)과 만나는 점 — BP : PQ : QD
    const pair = () => sample([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), [n1, n2] = pair(), [m1, m2] = pair();
    const N = qLerp(B, C, q(n1, n1 + n2)), M = qLerp(A, D, q(m1, m1 + m2));
    const X1 = qMeet(B, D, A, N), X2 = qMeet(B, D, C, M);
    const [t1, t2] = [X1.t, X2.t].sort((x, y) => x.v - y.v);
    if (t1.v === t2.v) return c3HourglassRatio({ difficulty });
    const ans = ratioText(t1, t2.sub(t1), q(1).sub(t2));
    const body = frame + line(F0(B), F0(D)) + line(F0(A), F0(N), { color: GREEN }) + line(F0(C), F0(M), { color: GREEN }) + lab(N, "N") + lab(M, "M")
      + inner(X1.t.v < X2.t.v ? X1.p : X2.p, "P") + inner(X1.t.v < X2.t.v ? X2.p : X1.p, "Q");
    return problem({
      prompt: `${shape} ABCD의 변 BC 위의 점 N은 BN : NC = ${n1} : ${n2}, 변 AD 위의 점 M은 AM : MD = ${m1} : ${m2}입니다. 대각선 BD가 선분 AN, CM과 만나는 점을 B에서 가까운 차례로 P, Q라 할 때, BP : PQ : QD를 가장 간단한 자연수의 비로 나타내세요.`,
      subtype: "hour-ratio", html: svg(260, 230, body, `${shape}과 대각선 위의 세 토막`), answer: ans,
      solution: `모래시계 닮음 둘로 대각선 BD를 각각 나눕니다. △PBN ∽ △PDA에서 BP : PD = BN : DA = ${n1} : ${n1 + n2}, △QBC ∽ △QDM에서 BQ : QD = BC : DM = ${m1 + m2} : ${m2}입니다. BD를 두 비의 합(${n1 + n1 + n2}, ${m1 + m2 + m2})의 최소공배수로 맞추어 나누면 BP : PQ : QD = ${ans}입니다.`,
      family: "hour-ratio-three", meta: { n1, n2, m1, m2 }
    });
  }
  // cross: 변 AB 위 E(AE : EB = p : q), 변 BC 위 F(BF : FC = r : s), AF와 DE의 교점 P
  const pick = () => sample([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), [p, qq] = pick(), [r, s] = pick();
  const E = qLerp(A, B, q(p, p + qq)), F = qLerp(B, C, q(r, r + s)), X = qMeet(A, F, D, E);
  const ask = sample(["AP", "EP"]);
  // X.t = AP/AF, X.u = DP/DE
  const ans = ask === "AP" ? ratioText(X.t, q(1).sub(X.t)) : ratioText(q(1).sub(X.u), X.u);
  const body = frame + line(F0(A), F0(F), { color: GREEN }) + line(F0(D), F0(E), { color: GREEN }) + lab(E, "E") + lab(F, "F") + inner(X.p, "P");
  return problem({
    prompt: `${shape} ABCD에서 변 AB 위의 점 E는 AE : EB = ${p} : ${qq}, 변 BC 위의 점 F는 BF : FC = ${r} : ${s}입니다. 선분 AF와 선분 DE의 교점을 P라 할 때, ${ask === "AP" ? "AP : PF" : "EP : PD"}를 가장 간단한 자연수의 비로 나타내세요.`,
    subtype: "hour-ratio", html: svg(260, 230, body, `${shape} 안에서 만나는 두 선분`), answer: ans,
    solution: `선분 DE를 늘여 변 CB를 늘인 선과 만나는 점을 G라 하면 △EBG ∽ △EAD(모래시계 닮음)에서 BG = AD × ${qq}/${p} = ${String(q(qq * (r + s), p))}칸(BC = ${r + s}칸)입니다. 이제 AD ∥ FG라 △PAD ∽ △PFG이고 AP : PF = AD : FG = ${r + s} : (${r} + ${String(q(qq * (r + s), p))})입니다. 정리하면 ${ask === "AP" ? "AP : PF" : "EP : PD"} = ${ans}입니다.`,
    family: `hour-ratio-cross-${ask}`, meta: { p, q: qq, r, s }
  });
}
// 30. 정사각형의 꼭짓점과 변의 가운데 점을 이어 생긴 안쪽 정사각형(넓이 1/5)
function c3MidpointSquareArea({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "area" : sample(["area", "side"]);
  const S = kind === "area" ? sample([45, 60, 80, 100, 120, 125, 150, 180]) : 0, s = kind === "side" ? sample([5, 15, 20, 25]) : 0;
  const A = P(0, 1), B = P(0, 0), C = P(1, 0), Dd = P(1, 1);
  const mBC = lerp(B, C, 0.5), mCD = lerp(C, Dd, 0.5), mDA = lerp(Dd, A, 0.5), mAB = lerp(A, B, 0.5);
  const I1 = meet(A, mBC, B, mCD), I2 = meet(B, mCD, C, mDA), I3 = meet(C, mDA, Dd, mAB), I4 = meet(Dd, mAB, A, mBC);
  if (!near(areaOf([I1, I2, I3, I4]) * 5, 1, 1e-9)) return c3MidpointSquareArea({ difficulty });
  const f = fitter([A, B, C, Dd], 240, 240), c = f(P(0.5, 0.5));
  const body = poly([f(A), f(B), f(C), f(Dd)], { fill: "#fff" }) + poly([I1, I2, I3, I4].map(f), { fill: YELLOW }) + line(f(A), f(mBC)) + line(f(B), f(mCD)) + line(f(C), f(mDA)) + line(f(Dd), f(mAB))
    + tick(f(B), f(mBC)) + tick(f(mBC), f(C)) + tick(f(C), f(mCD)) + tick(f(mCD), f(Dd)) + tick(f(Dd), f(mDA)) + tick(f(mDA), f(A)) + tick(f(A), f(mAB)) + tick(f(mAB), f(B))
    + (kind === "side" ? dim(f(B), f(C), c, `${s}cm`) : "") + names([[f(A), "A"], [f(B), "B"], [f(C), "C"], [f(Dd), "D"]], c);
  const total = kind === "side" ? s * s : S;
  return problem({
    prompt: kind === "side"
      ? `한 변이 ${s}cm인 정사각형 ABCD에서 각 꼭짓점과 다음 변의 가운데 점을 이었습니다. 가운데 생긴 색칠한 정사각형의 넓이는 몇 ㎠인가요?`
      : `넓이가 ${S}㎠인 정사각형 ABCD에서 각 꼭짓점과 다음 변의 가운데 점을 이었습니다. 가운데 생긴 색칠한 정사각형의 넓이는 몇 ㎠인가요?`,
    subtype: "mid-square", html: svg(240, 240, body, "꼭짓점과 가운데 점을 이은 선분"), answer: `${total / 5}㎠`,
    solution: `네 귀퉁이에 생긴 작은 직각삼각형 하나를 옆의 선분을 따라 돌려 붙이면(가운데 점이라 반 바퀴 돌림) 가운데 정사각형과 똑같은 정사각형이 됩니다. 그래서 큰 정사각형은 가운데 정사각형 5개 넓이 — 가운데 = ${total} ÷ 5 = ${total / 5}㎠입니다.`,
    family: `mid-square-${kind}`, meta: { total }
  });
}

export const COURSE3_G1_GENERATORS = plainText({
  c3CongruenceCondition, c3RotateEquilateral, c3RotateSquare, c3RotateIsosceles, c3RotateLength, c3MidpointHalfTurn, c3Equilateral60Sum, c3Square45Turn,
  c3ArcCentralAngle, c3InscribedAngle, c3CyclicQuad, c3Circle12Points, c3ArcRatioTriangle, c3ClockAngleAt, c3ClockTimeFromAngle, c3ClockMeetTimes, c3CircleWalkMeet,
  c3ParallelogramPointArea, c3MidpointRectArea, c3TrapezoidDiagonalArea, c3TrapezoidSplitLength, c3TrapezoidBisect, c3ParallelogramRatioArea, c3TriangleRatioArea,
  c3SimilarParallel, c3SimilarCommonAngle, c3TrapezoidParallelSegment, c3HourglassArea, c3HourglassRatio, c3MidpointSquareArea
});
export const COURSE3_G1_TYPE_ROWS = [
  ["c3-congruence-condition", "geometry", "합동", "삼각형이 하나로 정해지는 조건", "c3CongruenceCondition"],
  ["c3-rotate-equilateral", "geometry", "합동", "두 정삼각형 — 60° 돌려 겹치는 삼각형", "c3RotateEquilateral"],
  ["c3-rotate-square", "geometry", "합동", "정사각형·정다각형 — 한 내각만큼 돌려 겹치는 삼각형", "c3RotateSquare"],
  ["c3-rotate-isosceles", "geometry", "합동", "돌린 이등변삼각형의 각", "c3RotateIsosceles"],
  ["c3-rotate-length", "geometry", "합동", "돌려 겹치는 삼각형으로 길이·넓이", "c3RotateLength"],
  ["c3-midpoint-half-turn", "geometry", "합동", "가운데 점 — 반 바퀴 돌려 겹치는 삼각형", "c3MidpointHalfTurn"],
  ["c3-equilateral-60-sum", "geometry", "합동", "정삼각형과 60°를 보는 점(BD + DC = AD)", "c3Equilateral60Sum"],
  ["c3-square-45-turn", "geometry", "합동", "정사각형 안의 45°(EF = BE + DF)", "c3Square45Turn"],
  ["c3-arc-central-angle", "geometry", "원", "중심각과 호의 길이", "c3ArcCentralAngle"],
  ["c3-inscribed-angle", "geometry", "원", "원주각 — 지름 위 90°, 중심각의 반", "c3InscribedAngle"],
  ["c3-cyclic-quad", "geometry", "원", "원에 내접하는 다각형의 각", "c3CyclicQuad"],
  ["c3-circle-12-points", "geometry", "원", "원주를 12등분한 점과 각", "c3Circle12Points"],
  ["c3-arc-ratio-triangle", "geometry", "원", "호의 비로 내접삼각형의 각", "c3ArcRatioTriangle"],
  ["c3-clock-angle-at", "geometry", "시계와 각", "시각으로 두 바늘 사이의 각", "c3ClockAngleAt"],
  ["c3-clock-time-from-angle", "geometry", "시계와 각", "두 바늘 사이의 각으로 시각", "c3ClockTimeFromAngle"],
  ["c3-clock-meet-times", "geometry", "시계와 각", "겹침·일직선·직각의 횟수와 간격", "c3ClockMeetTimes"],
  ["c3-circle-walk-meet", "geometry", "원", "원 둘레를 마주 보고 걷기", "c3CircleWalkMeet"],
  ["c3-parallelogram-point-area", "geometry", "넓이", "평행사변형 안의 점과 넓이의 반", "c3ParallelogramPointArea"],
  ["c3-midpoint-rect-area", "geometry", "넓이", "가운데 점을 이어 생긴 사각형의 넓이", "c3MidpointRectArea"],
  ["c3-trapezoid-diagonal-area", "geometry", "넓이", "사다리꼴의 대각선과 넓이의 비", "c3TrapezoidDiagonalArea"],
  ["c3-trapezoid-split-length", "geometry", "넓이", "넓이의 비로 사다리꼴 밑변 나누기", "c3TrapezoidSplitLength"],
  ["c3-trapezoid-bisect", "geometry", "넓이", "사다리꼴의 넓이를 반으로 나누는 선분", "c3TrapezoidBisect"],
  ["c3-parallelogram-ratio-area", "geometry", "넓이", "연비로 나뉜 평행사변형의 넓이", "c3ParallelogramRatioArea"],
  ["c3-triangle-ratio-area", "geometry", "넓이", "삼각형의 변의 비와 넓이", "c3TriangleRatioArea"],
  ["c3-similar-parallel", "geometry", "닮음", "평행선과 닮음(피라미드·모래시계)", "c3SimilarParallel"],
  ["c3-similar-common-angle", "geometry", "닮음", "한 각을 함께 쓰는 닮음", "c3SimilarCommonAngle"],
  ["c3-trapezoid-parallel-segment", "geometry", "닮음", "사다리꼴에서 밑변에 평행한 선분", "c3TrapezoidParallelSegment"],
  ["c3-hourglass-area", "geometry", "닮음", "모래시계 닮음과 넓이", "c3HourglassArea"],
  ["c3-hourglass-ratio", "geometry", "닮음", "늘인 선으로 만든 모래시계 닮음과 선분의 비", "c3HourglassRatio"],
  ["c3-midpoint-square-area", "geometry", "닮음", "정사각형 안의 넓이 1/5 정사각형", "c3MidpointSquareArea"]
];
export const COURSE3_G1_GUIDES = Object.freeze({
  "c3-congruence-condition": "세 변, 두 변과 그 끼인각, 한 변과 양 끝각 — 이 셋만 삼각형을 하나로 정합니다. 끼인각이 아닌 각이나 세 각만으로는 정해지지 않습니다.",
  "c3-rotate-equilateral": "꼭짓점을 함께 쓰는 두 정삼각형은 그 꼭짓점을 중심으로 60° 돌리면 겹치는 두 삼각형(SAS 합동)을 품고 있습니다.",
  "c3-rotate-square": "정사각형은 90°, 정다각형은 한 바퀴를 변의 수로 나눈 만큼 돌리면 겹치는 짝이 생깁니다.",
  "c3-rotate-isosceles": "돌려도 길이와 각은 그대로 — 돌린 각과 밑각으로 새 삼각형의 각을 셉니다.",
  "c3-rotate-length": "같은 길이의 두 변(정삼각형·정사각형의 변)을 찾아 그 꼭짓점을 중심으로 돌리면 구할 선분이 아는 선분 자리로 옵니다.",
  "c3-midpoint-half-turn": "가운데 점이 보이면 그 점을 중심으로 반 바퀴 돌려 봅니다 — 같은 길이와 엇각이 생깁니다.",
  "c3-equilateral-60-sum": "60°를 보는 점에서 같은 길이를 떼어 작은 정삼각형을 만들면 60° 돌리기 합동이 보입니다.",
  "c3-square-45-turn": "정사각형 안의 45°는 한 삼각형을 90° 돌려 붙이면 나머지 45°와 합쳐 SAS 합동이 됩니다.",
  "c3-arc-central-angle": "호의 길이는 중심각에 정비례합니다. 원의 중심과 원 위의 점을 이어 이등변삼각형을 만듭니다.",
  "c3-inscribed-angle": "원주각은 같은 호에 대한 중심각의 반이고, 지름 위의 원주각은 90°입니다.",
  "c3-cyclic-quad": "원에 내접하는 사각형의 마주 보는 두 각의 합은 180°입니다.",
  "c3-circle-12-points": "원주를 12등분한 한 칸의 원주각은 15° — 보는 호의 칸 수를 셉니다.",
  "c3-arc-ratio-triangle": "세 호의 비는 세 각의 비 — 180°를 그 비로 나눕니다.",
  "c3-clock-angle-at": "분침은 1분에 6°, 시침은 0.5° — 분침이 1분에 5.5°씩 따라잡습니다.",
  "c3-clock-time-from-angle": "정각의 각에서 5.5° × (분)을 빼거나 더해 원하는 각이 되는 분을 구합니다(분은 11분의 몇).",
  "c3-clock-meet-times": "한 바퀴 따라잡는 데 65 5/11분 — 12시간에 11바퀴입니다.",
  "c3-circle-walk-meet": "두 번째 만날 때까지 두 사람은 처음 만날 때의 3배를 걷습니다.",
  "c3-parallelogram-point-area": "평행사변형 안의 어느 점에서나 마주 보는 두 삼각형의 넓이의 합은 전체의 반입니다.",
  "c3-midpoint-rect-area": "가운데 점으로 나눈 직사각형마다 대각선의 교점을 찾아 넓이를 1/4씩 셉니다.",
  "c3-trapezoid-diagonal-area": "높이가 같은 삼각형의 넓이는 밑변에 비례 — 사다리꼴은 (윗변 + 아랫변)으로 셉니다.",
  "c3-trapezoid-split-length": "나뉜 두 부분의 높이가 같으면 넓이의 비 = (윗변 + 아랫변)의 비입니다.",
  "c3-trapezoid-bisect": "대각선을 그어 윗변 : 아랫변으로 칸을 나눈 뒤 반이 되는 자리를 찾습니다.",
  "c3-parallelogram-ratio-area": "마주 보는 두 변의 비를 같은 길이로 맞추어(연비) 윗변 + 아랫변의 비를 셉니다.",
  "c3-triangle-ratio-area": "한 각을 함께 쓰는 삼각형의 넓이는 그 각을 낀 두 변의 곱에 비례합니다.",
  "c3-similar-parallel": "평행선이 보이면 피라미드 닮음(동위각) 또는 모래시계 닮음(엇각)을 찾습니다.",
  "c3-similar-common-angle": "한 각을 함께 쓰고 다른 한 각이 같으면 닮음 — 작은 삼각형을 뒤집어 겹쳐 대응변을 맞춥니다.",
  "c3-trapezoid-parallel-segment": "대각선을 그어 평행선을 두 토막으로 나누고, 토막마다 피라미드 닮음으로 셉니다.",
  "c3-hourglass-area": "사다리꼴의 두 대각선은 모래시계 닮음 — 넓이는 a × a : a × b : a × b : b × b로 나뉩니다.",
  "c3-hourglass-ratio": "선분을 늘여 평행한 변과 만나게 하면 모래시계 닮음이 생기고, 같은 선분 위의 비는 최소공배수로 맞춥니다.",
  "c3-midpoint-square-area": "귀퉁이 직각삼각형을 가운데 점으로 돌려 붙이면 가운데 정사각형이 다섯 개가 됩니다."
});
