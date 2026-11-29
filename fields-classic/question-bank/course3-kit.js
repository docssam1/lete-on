// 3과정 생성기 공용 그림·셈 도구(course3-<권>-generators.js가 함께 쓴다). G1 생성기에서 떼어 낸 것과 같다.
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
const mixedText = (v) => { v = q(v); if (v.n < 0) return `−${mixedText(new Q(-v.n, v.d))}`; if (v.int) return String(v.n);   // 음수 대분수는 「−2 1/2」(바닥 나눗셈 「−3 1/2」 ✕)
  const w = Math.floor(v.n / v.d), r = v.n - w * v.d; return w ? `${w} ${r}/${v.d}` : `${r}/${v.d}`; };

// ── 그림 ──
// 수 뒤 조사는 읽는 소리로(지필드 규칙): 8(팔)로 · 30(삼십)으로 · 10(십)과 · 2(이)를 · 6(육)이. 분수 「1/2」는 「2분의 1」이라 분자(앞 수)로 본다.
const finalOf = (digits) => { const d = digits.replace(/0+$/, ""); if (!d) return "B"; if (d.length < digits.length) return "B"; return /[178]$/.test(d) ? "L" : /[36]$/.test(d) ? "B" : "V"; };
const JOSA = { "으로": ["로", "으로", "로"], "로": ["로", "으로", "로"], "와": ["와", "과", "과"], "과": ["와", "과", "과"], "을": ["를", "을", "을"], "를": ["를", "을", "을"], "이라": ["라", "이라", "이라"], "라": ["라", "이라", "이라"], "이": ["가", "이", "이"], "가": ["가", "이", "이"], "은": ["는", "은", "은"], "는": ["는", "은", "은"] };
const fixJosa = (text) => String(text ?? "").replace(/(\d+)(?:\.\d+)?(?:\/\d+)?(으로|로|와|과|을|를|이라|라|이|가|은|는)(?=[\s,.)」』:·…—]|$)/g, (all, digits, josa) => {
  const decimal = all.match(/\.(\d+)/), key = decimal ? decimal[1] : digits;   // 소수는 끝자리 소리(일 점 오)
  const f = decimal ? finalOf(key.slice(-1)) : finalOf(key);
  return all.slice(0, all.length - josa.length) + JOSA[josa][f === "V" ? 0 : f === "B" ? 1 : 2];
});
function problem({ prompt, subtype, html, answer, solution, family, meta = {} }) {
  return { prompt: fixJosa(prompt), visual: html ? { kind: "c2", subtype, html } : null, answer: String(answer), solution: fixJosa(solution), meta: { family, answer, ...meta } };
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

const arcPath = (c, r, a1, a2, { color = GREEN, width = 4 } = {}) => {   // 그림 좌표, 각은 수학 방향(반시계)
  const p1 = P(c.x + r * Math.cos(a1 * R), c.y - r * Math.sin(a1 * R)), p2 = P(c.x + r * Math.cos(a2 * R), c.y - r * Math.sin(a2 * R));
  const span = ((a2 - a1) % 360 + 360) % 360;
  return `<path d="M ${f1(p1.x)} ${f1(p1.y)} A ${f1(r)} ${f1(r)} 0 ${span > 180 ? 1 : 0} 0 ${f1(p2.x)} ${f1(p2.y)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity=".55"/>`;
};
// 원 그림 틀: 가운데 o, 반지름 r, 위치각(수학 방향) → 그림 점
const ringAt = (o, r) => (a) => P(o.x + r * Math.cos(a * R), o.y - r * Math.sin(a * R));
const outLabel = (o, r, a, t, k = 15) => text(o.x + (r + k) * Math.cos(a * R), o.y - (r + k) * Math.sin(a * R), t, { size: 14, weight: 700 });


export { fixJosa, randomInt, sample, INK, GREEN, SOFT, MARK, YELLOW, PALE, R, f1, esc, P, add, sub, mul, lerp, dist, polar, rot, meet, angleAt, foot, areaOf, near, gcd, lcm, Q, q, ratioText, QP, qLerp, qMeet, qArea, num, mixedText, problem, svg, text, line, poly, circle, dot, fitter, angleMark, rightMark, tick, parMark, nameOut, names, centroid, dim, deg, arcPath, ringAt, outLabel };
