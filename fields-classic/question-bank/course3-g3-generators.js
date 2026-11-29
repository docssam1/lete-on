// 3과정 G3 「정다면체와 피타고라스의 정리」 교재(N20 신판) 유사문제 생성기. 약속은 G1·G2 생성기와 같다(공용 도구 course3-kit.js).
// 문제·그림·수는 모두 새로 지은 것이다. 원주율이 들어가는 답은 π를 남긴 꼴(「12π」「(50π + 100)」), 제곱근은 가장 간단한 꼴(「3√2」)로 쓴다.
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, INK, GREEN, SOFT, MARK, PALE, P, add, sub, mul, lerp, dist, gcd, q, num, mixedText,
  problem, svg, text, line, poly, circle, dot, fitter, angleMark, rightMark, tick, names, centroid, dim } from "./course3-kit.js?v=20261129i";

// ── 수 글 ──
const piText = (coef) => { coef = q(coef); if (coef.n === 0) return "0"; const c = coef.int ? (coef.n === 1 ? "" : String(coef.n)) : `${coef.n}/${coef.d}`; return `${c}π`; };
const piPlus = (a, b) => { a = q(a); b = q(b); return b.n === 0 ? piText(a) : `(${piText(a)} + ${b.int ? b.n : `${b.n}/${b.d}`})`; };
// √n → [바깥 수, 안쪽 수]
const rootParts = (n) => { let a = 1, b = n; for (let k = 2; k * k <= b; k += 1) while (b % (k * k) === 0) { b /= k * k; a *= k; } return [a, b]; };
const rootText = (n, k = 1) => { const [a, b] = rootParts(n); const c = a * k; return b === 1 ? String(c) : `${c === 1 ? "" : c}√${b}`; };
const isSquare = (n) => Number.isInteger(Math.sqrt(n));
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [12, 35, 37], [9, 40, 41]];
const KN = ["", "", "", "삼", "사", "오", "육", "칠", "팔", "구", "십", "십일", "십이", "십삼", "십사", "십오", "십육", "십칠", "십팔", "십구", "이십"];
const gonName = (n) => `${KN[n]}각`;
const solidName = (n, kind) => `${gonName(n)}${{ prism: "기둥", pyramid: "뿔", frustum: "뿔대" }[kind]}`;
const countOf = (n, kind) => kind === "prism" || kind === "frustum" ? { v: 2 * n, e: 3 * n, f: n + 2 } : { v: n + 1, e: 2 * n, f: n + 1 };
const LIGHT = "#9aa8a0";
const ORD = ["", "첫 번째", "두 번째", "세 번째", "네 번째"];
const hasBatchim = (w) => { const c = String(w).charCodeAt(String(w).length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0; };
// 수 뒤 조사는 읽는 소리 받침으로(0 영·1 일·3 삼·6 육·7 칠·8 팔·10 십… 받침 있음)
const numBatchim = (t) => { const m = String(t).match(/(\d+)\D*$/); if (!m) return hasBatchim(t); const d = m[1].replace(/0+$/, ""); if (d.length < m[1].length) return true; return "013678".includes(d.slice(-1)); };
const josaOf = (t, yes, no) => `${t}${(/[\d]$/.test(String(t)) ? numBatchim(t) : hasBatchim(t)) ? yes : no}`;
const eul = (w) => `${w}${hasBatchim(w) ? "을" : "를"}`, eun = (w) => `${w}${hasBatchim(w) ? "은" : "는"}`;
const SUBS = "₀₁₂₃₄₅₆₇₈₉", subN = (n) => String(n).split("").map((d) => SUBS[+d]).join("");

// ── 입체 그림(비스듬히 본 모양) ──
// 각기둥·각뿔·각뿔대: 밑면 정n각형을 납작하게(타원 위의 점) — 뒤쪽 밑면 모서리와 뒤 꼭짓점에서 오른 모서리는 점선
function polySolid(n, kind, W = 230, H = 200) {
  const cx = W / 2, rx = 78, ry = 26, base = H - 44, top = 44, k0 = Math.PI / 2 + Math.PI / n;
  const pts = Array.from({ length: n }, (_, k) => { const t = k0 + 2 * Math.PI * k / n; return { x: cx + rx * Math.cos(t), y: base + ry * Math.sin(t), back: Math.sin(t) < -0.05 }; });
  const xs = pts.map((p) => p.x), xmin = Math.min(...xs), xmax = Math.max(...xs);
  const hidden = (p) => p.back && p.x > xmin + 0.5 && p.x < xmax - 0.5;
  const tk = kind === "frustum" ? 0.5 : 1;
  const tops = pts.map((p) => P(cx + (p.x - cx) * tk, top + (p.y - base) * tk));
  let out = "";
  const edge = (a, b, h) => line(a, b, h ? { color: LIGHT, width: 1.4, dash: "4 4" } : { width: 2 });
  for (let k = 0; k < n; k += 1) { const a = pts[k], b = pts[(k + 1) % n]; out += edge(a, b, hidden(a) || hidden(b) || (a.back && b.back)); }
  if (kind === "pyramid") { const apex = P(cx, top - 6); pts.forEach((p) => { out += edge(p, apex, hidden(p)); }); }
  else {
    for (let k = 0; k < n; k += 1) out += edge(tops[k], tops[(k + 1) % n], false);
    pts.forEach((p, k) => { out += edge(p, tops[k], hidden(p)); });
  }
  return svg(W, H, out, solidName(n, kind));
}
// 직육면체: 가로 a(오른쪽) · 세로 b(안쪽, 비스듬히) · 높이 c
const OBL = { dx: 0.55, dy: 0.38 };
function fit3(pts3, W, H, pad = 30) {
  const pr = ([x, y, z]) => P(x + OBL.dx * y, -z - OBL.dy * y);
  const ps = pts3.map(pr), xs = ps.map((p) => p.x), ys = ps.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0)), ox = (W - (x1 - x0) * s) / 2, oy = (H - (y1 - y0) * s) / 2;
  const f = (x, y, z) => { const p = pr([x, y, z]); return P(ox + (p.x - x0) * s, oy + (p.y - y0) * s); };
  f.scale = s;
  return f;
}
function boxBody(f, a, b, c, { x0 = 0, y0 = 0, z0 = 0, fill = SOFT } = {}) {
  const V = (x, y, z) => f(x0 + x, y0 + y, z0 + z);
  const A = V(0, 0, 0), B = V(a, 0, 0), C = V(a, b, 0), D = V(0, b, 0), E = V(0, 0, c), F = V(a, 0, c), G = V(a, b, c), Hh = V(0, b, c);
  const dash = { color: LIGHT, width: 1.4, dash: "4 4" };
  return poly([A, B, F, E], { fill }) + poly([B, C, G, F], { fill: PALE }) + poly([E, F, G, Hh], { fill: "#fff" }) + line(D, A, dash) + line(D, C, dash) + line(D, Hh, dash);
}
const boxPts = (a, b, c) => [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]];
// 원기둥·원뿔·구: 밑면 가운데(그림 좌표) c, 타원 반지름 rx·ry, 높이 hp
const halfEll = (cx, cy, rx, ry, front, o = {}) => `<path d="M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 ${front ? 0 : 1} ${cx + rx} ${cy}" fill="none" stroke="${o.color || INK}" stroke-width="${o.width || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const ell = (cx, cy, rx, ry, { fill = "none", color = INK, width = 2 } = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`;
function cylBody(c, rx, ry, hp, { fill = SOFT, hollow = 0 } = {}) {
  const t = c.y - hp;
  let out = `<path d="M ${c.x - rx} ${c.y} L ${c.x - rx} ${t} L ${c.x + rx} ${t} L ${c.x + rx} ${c.y} A ${rx} ${ry} 0 0 1 ${c.x - rx} ${c.y} Z" fill="${fill}" stroke="none"/>`;
  out += halfEll(c.x, c.y, rx, ry, false, { color: LIGHT, width: 1.4, dash: "4 4" }) + halfEll(c.x, c.y, rx, ry, true);
  out += line(P(c.x - rx, c.y), P(c.x - rx, t)) + line(P(c.x + rx, c.y), P(c.x + rx, t)) + ell(c.x, t, rx, ry, { fill: "#fff" });
  if (hollow) out += ell(c.x, t, rx * hollow, ry * hollow, { fill: PALE });
  return out;
}
function coneBody(c, rx, ry, hp, { fill = SOFT, apex = null } = {}) {
  const a = apex || P(c.x, c.y - hp);
  return `<path d="M ${c.x - rx} ${c.y} L ${a.x} ${a.y} L ${c.x + rx} ${c.y} A ${rx} ${ry} 0 0 1 ${c.x - rx} ${c.y} Z" fill="${fill}" stroke="none"/>`
    + halfEll(c.x, c.y, rx, ry, false, { color: LIGHT, width: 1.4, dash: "4 4" }) + halfEll(c.x, c.y, rx, ry, true) + line(P(c.x - rx, c.y), a) + line(P(c.x + rx, c.y), a);
}
const sphereBody = (c, r, { fill = SOFT } = {}) => circle(c, r, { fill }) + halfEll(c.x, c.y, r, r * 0.3, false, { color: LIGHT, width: 1.4, dash: "4 4" }) + halfEll(c.x, c.y, r, r * 0.3, true, { width: 1.5 });
// 회전축 ℓ(세로 점선)과 평면도형: pts는 수학 좌표(x ≥ 0, 축은 x = 0)
function axisFigure(shape, W = 230, H = 210, extra = () => "") {
  const all = [...shape.flat(), P(0, Math.min(...shape.flat().map((p) => p.y)) - 0.6), P(0, Math.max(...shape.flat().map((p) => p.y)) + 0.6)];
  const f = fitter([...all, P(-0.4, 0)], W, H, 30);
  const ys = all.map((p) => f(p).y);
  let out = line(P(f(P(0, 0)).x, Math.min(...ys) - 6), P(f(P(0, 0)).x, Math.max(...ys) + 6), { color: MARK, width: 1.6, dash: "8 4 2 4" })
    + text(f(P(0, 0)).x - 10, Math.min(...ys) - 2, "ℓ", { size: 15, color: MARK, weight: 700 });
  shape.forEach((pts) => { out += poly(pts.map(f), { fill: SOFT }); });
  return { f, body: out + extra(f) };
}

// ════ 1단원 정다면체와 축구공 ════
// 1. 각기둥·각뿔·각뿔대의 꼭짓점·모서리·면
function c3PolyhedronCount({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["table", "table", "name"]) : sample(["table", "name", "cond", "cut", "diag", "euler", "formula"]);
  if (kind === "table") {
    const n = randomInt(3, difficulty <= 1 ? 6 : 10), s = sample(["prism", "pyramid", "frustum"]), c = countOf(n, s);
    return problem({
      prompt: `${solidName(n, s)}의 면, 꼭짓점, 모서리는 각각 몇 개인가요? 또 (꼭짓점의 수) − (모서리의 수) + (면의 수)를 구하세요.`,
      subtype: "solid", html: n <= 8 ? polySolid(n, s) : "", answer: `면 ${c.f}개, 꼭짓점 ${c.v}개, 모서리 ${c.e}개, ${c.v} − ${c.e} + ${c.f} = 2`,
      solution: s === "pyramid" ? `밑면 ${n}개의 꼭짓점 + 꼭대기 1개 = ${c.v}개, 밑면의 변 ${n}개 + 옆 모서리 ${n}개 = ${c.e}개, 옆면 ${n}개 + 밑면 1개 = ${c.f}개입니다. ${c.v} − ${c.e} + ${c.f} = 2(오일러의 공식)입니다.`
        : `위·아래 밑면에 꼭짓점이 ${n}개씩이라 ${c.v}개, 모서리는 두 밑면에 ${n}개씩 + 옆 모서리 ${n}개 = ${c.e}개, 면은 옆면 ${n}개 + 밑면 2개 = ${c.f}개입니다. ${c.v} − ${c.e} + ${c.f} = 2입니다.`,
      family: `poly-table-${s}`, meta: { n }
    });
  }
  if (kind === "name") {
    const n = randomInt(3, 12), s = sample(["prism", "pyramid"]), c = countOf(n, s);
    const ask = sample(s === "prism" ? [["모서리", c.e], ["꼭짓점", c.v], ["면과 모서리", c.f + c.e]] : [["모서리", c.e], ["면과 꼭짓점", c.f + c.v], ["꼭짓점", c.v]]);
    const sol = s === "prism" ? { "모서리": `각기둥의 모서리는 3 × (밑면의 변의 수)이므로 ${c.e} ÷ 3 = ${n}`, "꼭짓점": `각기둥의 꼭짓점은 2 × (밑면의 변의 수)이므로 ${c.v} ÷ 2 = ${n}`, "면과 모서리": `면 (□ + 2) + 모서리 (3 × □) = 4 × □ + 2 = ${c.f + c.e}이므로 □ = ${n}` }
      : { "모서리": `각뿔의 모서리는 2 × (밑면의 변의 수)이므로 ${c.e} ÷ 2 = ${n}`, "면과 꼭짓점": `면 (□ + 1) + 꼭짓점 (□ + 1) = 2 × □ + 2 = ${c.f + c.v}이므로 □ = ${n}`, "꼭짓점": `각뿔의 꼭짓점은 (밑면의 변의 수) + 1이므로 ${c.v} − 1 = ${n}` };
    return problem({
      prompt: `어떤 ${s === "prism" ? "각기둥" : "각뿔"}의 ${ask[0] === "면과 모서리" ? "면의 수와 모서리의 수를 더하면" : ask[0] === "면과 꼭짓점" ? "면의 수와 꼭짓점의 수를 더하면" : `${ask[0]}의 수가`} ${ask[1]}${ask[0].includes("과") ? "입니다" : "개입니다"}. 이 입체도형의 이름을 쓰세요.`,
      subtype: "solid", html: "", answer: solidName(n, s),
      solution: `${sol[ask[0]]} — 밑면이 ${gonName(n)}형인 ${solidName(n, s)}입니다.`,
      family: `poly-name-${s}`, meta: { n }
    });
  }
  if (kind === "cond") {
    const n = randomInt(4, 12), s = sample(["prism", "pyramid", "frustum"]), c = countOf(n, s);
    const clues = s === "prism" ? ["두 밑면은 서로 평행하고 합동입니다.", "옆면은 모두 직사각형입니다.", `모서리의 수와 꼭짓점의 수의 차는 ${c.e - c.v}입니다.`]
      : s === "pyramid" ? ["밑면이 1개입니다.", "옆면은 모두 삼각형입니다.", `모서리의 수는 ${c.e}개입니다.`]
        : ["두 밑면은 서로 평행하고 모양은 같지만 크기가 다릅니다.", "옆면은 모두 사다리꼴입니다.", `꼭짓점의 수와 모서리의 수의 합은 ${c.v + c.e}입니다.`];
    return problem({
      prompt: `다음 조건을 모두 만족하는 입체도형의 이름과 면의 수를 구하세요. ① ${clues[0]} ② ${clues[1]} ③ ${clues[2]}`,
      subtype: "solid", html: "", answer: `${solidName(n, s)}, 면 ${c.f}개`,
      solution: s === "prism" ? `①②로 각기둥입니다. 모서리 3 × □, 꼭짓점 2 × □이므로 차는 □ = ${n} — ${solidName(n, s)}이고 면은 ${n} + 2 = ${c.f}개입니다.`
        : s === "pyramid" ? `①②로 각뿔입니다. 모서리 2 × □ = ${c.e}이므로 □ = ${n} — ${solidName(n, s)}이고 면은 ${n} + 1 = ${c.f}개입니다.`
          : `①②로 각뿔대입니다. 꼭짓점 2 × □ + 모서리 3 × □ = 5 × □ = ${c.v + c.e}이므로 □ = ${n} — ${solidName(n, s)}이고 면은 ${n} + 2 = ${c.f}개입니다.`,
      family: `poly-cond-${s}`, meta: { n }
    });
  }
  if (kind === "cut") {
    const n = randomInt(3, 12), ask = sample(["faces", "edges"]);
    const faces = (n + 1) + (n + 2), edgesTotal = 2 * n;
    return ask === "faces" ? problem({
      prompt: `${solidName(n, "pyramid")}을 밑면과 평행한 평면으로 잘랐습니다. 잘려서 생긴 위, 아래 두 입체도형의 면의 수를 더하면 몇 개인가요?`,
      subtype: "solid", html: n <= 8 ? polySolid(n, "pyramid") : "", answer: `${faces}개`,
      solution: `위쪽은 ${solidName(n, "pyramid")}(면 ${n} + 1 = ${n + 1}개), 아래쪽은 ${solidName(n, "frustum")}(면 ${n} + 2 = ${n + 2}개)이므로 ${faces}개입니다.`,
      family: "poly-cut-faces", meta: { n }
    }) : problem({
      prompt: `어떤 각뿔을 밑면과 평행한 평면으로 잘랐더니, 잘려서 생긴 위, 아래 두 입체도형의 면의 수의 합이 ${faces}개였습니다. 처음 각뿔의 모서리는 몇 개인가요?`,
      subtype: "solid", html: "", answer: `${edgesTotal}개`,
      solution: `밑면의 변을 □개라 하면 위는 □각뿔(면 □ + 1), 아래는 □각뿔대(면 □ + 2)라 2 × □ + 3 = ${faces}, □ = ${n}입니다. ${solidName(n, "pyramid")}의 모서리는 2 × ${n} = ${edgesTotal}개입니다.`,
      family: "poly-cut-edges", meta: { n }
    });
  }
  if (kind === "diag") {
    const n = randomInt(5, 12), d = n * (n - 3) / 2, s = sample(["pyramid", "prism"]), c = countOf(n, s);
    return problem({
      prompt: `어떤 ${s === "prism" ? "각기둥" : "각뿔"}의 한 밑면에 그을 수 있는 대각선을 모두 그었더니 ${d}개였습니다. 이 입체도형의 면의 수와 모서리의 수를 각각 구하세요.`,
      subtype: "solid", html: "", answer: `면 ${c.f}개, 모서리 ${c.e}개`,
      solution: `□각형의 대각선은 □ × (□ − 3) ÷ 2개 — ${n} × ${n - 3} ÷ 2 = ${d}이므로 밑면은 ${gonName(n)}형입니다. ${solidName(n, s)}의 면은 ${c.f}개, 모서리는 ${c.e}개입니다.`,
      family: `poly-diag-${s}`, meta: { n }
    });
  }
  if (kind === "euler") {
    const n = randomInt(4, 12), s = sample(["prism", "pyramid", "frustum"]), c = countOf(n, s), miss = sample(["v", "e", "f"]);
    const nm = { v: "꼭짓점", e: "모서리", f: "면" }, known = ["v", "e", "f"].filter((k) => k !== miss);
    return problem({
      prompt: `${nm[known[0]]}이 ${c[known[0]]}개, ${nm[known[1]]}${known[1] === "e" ? "가" : "이"} ${c[known[1]]}개인 다면체가 있습니다. (꼭짓점의 수) − (모서리의 수) + (면의 수) = 2를 써서 ${nm[miss]}의 수를 구하세요.`,
      subtype: "solid", html: "", answer: `${c[miss]}개`,
      solution: miss === "e" ? `모서리 = 꼭짓점 + 면 − 2 = ${c.v} + ${c.f} − 2 = ${c.e}개입니다.` : miss === "v" ? `꼭짓점 = 2 + 모서리 − 면 = 2 + ${c.e} − ${c.f} = ${c.v}개입니다.` : `면 = 2 − 꼭짓점 + 모서리 = 2 − ${c.v} + ${c.e} = ${c.f}개입니다.`,
      family: "poly-euler", meta: { n }
    });
  }
  // formula: (면) + (모서리) − (꼭짓점) 같은 식의 값으로 각기둥 찾기
  const n = randomInt(3, 12), s = sample(["prism", "pyramid"]), c = countOf(n, s);
  const [a, b, d] = sample([[1, 1, 1], [1, 1, -1], [1, -1, 1], [2, 1, -1], [1, 2, -1]]);
  const val = a * c.f + b * c.e + d * c.v;
  const tm = (k, w) => `${k < 0 ? "− " : ""}${Math.abs(k) === 1 ? "" : `${Math.abs(k)} × `}(${w}의 수)`;
  const lhs = `${tm(a, "면")} ${b < 0 ? "" : "+ "}${tm(b, "모서리")} ${d < 0 ? "" : "+ "}${tm(d, "꼭짓점")}`.replace(/\+ − /g, "− ");
  const per = s === "prism" ? a + 3 * b + 2 * d : a + 2 * b + d, cst = s === "prism" ? 2 * a : a + d;
  return problem({
    prompt: `다음 식을 만족하는 ${s === "prism" ? "각기둥" : "각뿔"}의 이름을 쓰세요. ${lhs} = ${val}`,
    subtype: "solid", html: "", answer: solidName(n, s),
    solution: `밑면의 변을 □개라 하면 ${s === "prism" ? "면 □ + 2, 모서리 3 × □, 꼭짓점 2 × □" : "면 □ + 1, 모서리 2 × □, 꼭짓점 □ + 1"}입니다. 식에 넣으면 ${per === 1 ? "□" : `${per} × □`}${cst ? ` ${cst < 0 ? "−" : "+"} ${Math.abs(cst)}` : ""} = ${val}, □ = ${n} — ${solidName(n, s)}입니다.`,
    family: `poly-formula-${s}`, meta: { n }
  });
}

// 2. 정다면체 다섯 가지와 쌍대
const REG = [
  { name: "정사면체", v: 4, e: 6, f: 4, face: "정삼각형", k: 3, p: 3, dual: "정사면체" },
  { name: "정육면체", v: 8, e: 12, f: 6, face: "정사각형", k: 3, p: 4, dual: "정팔면체" },
  { name: "정팔면체", v: 6, e: 12, f: 8, face: "정삼각형", k: 4, p: 3, dual: "정육면체" },
  { name: "정십이면체", v: 20, e: 30, f: 12, face: "정오각형", k: 3, p: 5, dual: "정이십면체" },
  { name: "정이십면체", v: 12, e: 30, f: 20, face: "정삼각형", k: 5, p: 3, dual: "정십이면체" }
];
const FACE_ANGLE = { 3: 60, 4: 90, 5: 108 };
function c3RegularPolyhedron({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["count", "dual"]) : sample(["count", "dual", "sum", "formula", "angle", "edges", "dualCount"]);
  const r = sample(REG);
  if (kind === "count") {
    const ask = sample([["면의 모양", r.face], ["한 꼭짓점에 모인 면의 수", `${r.k}개`], ["꼭짓점의 수", `${r.v}개`], ["모서리의 수", `${r.e}개`]]);
    return problem({
      prompt: `${r.name}의 ${ask[0]}${ask[0] === "면의 모양" ? "은 무엇인가요" : "를 구하세요"}?`.replace("구하세요?", "구하세요."),
      subtype: "regular", html: "", answer: ask[1],
      solution: `${eun(r.name)} ${r.face} ${r.f}개로 둘러싸이고, 한 꼭짓점에 ${r.k}개씩 모입니다. 꼭짓점 = ${r.p} × ${r.f} ÷ ${r.k} = ${r.v}개, 모서리 = ${r.p} × ${r.f} ÷ 2 = ${r.e}개(모서리 하나를 두 면이 함께 씀)입니다.`,
      family: "reg-count", meta: { name: r.name }
    });
  }
  if (kind === "dual") {
    return problem({
      prompt: `${r.name}의 각 면의 가운데에 점을 찍고, 이웃한 면의 점끼리 선분으로 이으면 안에 어떤 입체도형이 생기나요? 그 입체도형의 꼭짓점의 수도 쓰세요.`,
      subtype: "regular", html: "", answer: `${r.dual}, 꼭짓점 ${r.f}개`,
      solution: `면 하나가 꼭짓점 하나가 되므로 새 도형의 꼭짓점은 ${r.f}개, 처음 도형의 꼭짓점 하나에 모인 ${r.k}개의 면이 새 도형의 면 하나(${KN[r.k]}각형)가 됩니다. 그래서 ${r.dual}입니다(면과 꼭짓점의 수가 서로 바뀌고 모서리 ${r.e}개는 같습니다 — 쌍대).`,
      family: "reg-dual", meta: { name: r.name }
    });
  }
  if (kind === "dualCount") {
    const d = REG.find((x) => x.name === r.dual);
    return problem({
      prompt: `${r.name}의 면은 ${r.f}개, 꼭짓점은 ${r.v}개, 모서리는 ${r.e}개입니다. 쌍대 관계를 써서 ${r.dual}의 면, 꼭짓점, 모서리의 수를 구하세요.`,
      subtype: "regular", html: "", answer: `면 ${d.f}개, 꼭짓점 ${d.v}개, 모서리 ${d.e}개`,
      solution: `쌍대인 두 정다면체는 면의 수와 꼭짓점의 수가 서로 바뀌고 모서리의 수는 같습니다. 그래서 ${eun(r.dual)} 면 ${r.v}개, 꼭짓점 ${r.f}개, 모서리 ${r.e}개입니다.`,
      family: "reg-dual-count", meta: { name: r.name }
    });
  }
  if (kind === "sum") {
    const groups = [[14, ["정사면체"]], [26, ["정육면체", "정팔면체"]], [62, ["정십이면체", "정이십면체"]]];
    const [s, ans] = sample(groups);
    return problem({
      prompt: `면, 모서리, 꼭짓점의 개수를 모두 더한 값이 ${s}인 정다면체를 모두 쓰세요.`,
      subtype: "regular", html: "", answer: ans.join(", "),
      solution: `다섯 정다면체의 합은 정사면체 4 + 6 + 4 = 14, 정육면체 6 + 12 + 8 = 26, 정팔면체 8 + 12 + 6 = 26, 정십이면체 12 + 30 + 20 = 62, 정이십면체 20 + 30 + 12 = 62입니다(쌍대끼리 합이 같습니다). 그래서 ${ans.join(", ")}입니다.`,
      family: `reg-sum-${s}`, meta: { s }
    });
  }
  if (kind === "formula") {
    // 「p × f = 2 × e」「k × v = 2 × e」 두 식으로 정다면체 찾기
    return problem({
      prompt: `어떤 정다면체의 꼭짓점, 모서리, 면의 수를 각각 v, e, f라 할 때, ${r.p} × f = 2 × e이고 ${r.k} × v = 2 × e입니다. 이 정다면체는 무엇인가요?`,
      subtype: "regular", html: "", answer: r.name,
      solution: `${r.p} × f = 2 × e는 면이 ${KN[r.p]}각형이라는 뜻(면마다 변 ${r.p}개, 모서리 하나에 면 둘), ${r.k} × v = 2 × e는 한 꼭짓점에 모서리 ${r.k}개가 모인다는 뜻입니다. ${r.face}이 한 꼭짓점에 ${r.k}개씩 모이는 정다면체는 ${r.name}입니다.`,
      family: "reg-formula", meta: { name: r.name }
    });
  }
  if (kind === "angle") {
    const a = FACE_ANGLE[r.p] * r.k;
    return problem({
      prompt: `${r.name}의 한 꼭짓점에 모인 면의 각을 모두 더하면 몇 도인가요? 또 360°보다 몇 도 작은가요?`,
      subtype: "regular", html: "", answer: `${a}°, ${360 - a}°`,
      solution: `${r.face}의 한 각은 ${FACE_ANGLE[r.p]}°이고 한 꼭짓점에 ${r.k}개가 모이므로 ${FACE_ANGLE[r.p]} × ${r.k} = ${a}°입니다. 360°보다 ${360 - a}° 작아야 접혀서 꼭짓점이 됩니다(360°가 되면 평평해져 입체가 되지 않습니다).`,
      family: "reg-angle", meta: { name: r.name }
    });
  }
  const a = randomInt(2, 9);
  return problem({
    prompt: `한 모서리의 길이가 ${a}cm인 ${r.name}의 모든 모서리의 길이의 합은 몇 cm인가요?`,
    subtype: "regular", html: "", answer: `${r.e * a}cm`,
    solution: `${r.name}의 모서리는 ${r.p} × ${r.f} ÷ 2 = ${r.e}개이므로 ${r.e} × ${a} = ${r.e * a}cm입니다.`,
    family: "reg-edges", meta: { name: r.name }
  });
}

// 3. 꼭짓점을 깎은 입체(깎인 정다면체·축구공·귀퉁이 자르기)
function c3TruncateCount({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["third", "corner"]) : sample(["third", "third", "mid", "corner", "slice", "soccer"]);
  if (kind === "third" || kind === "soccer") {
    const r = kind === "soccer" ? REG[4] : sample(REG);
    const v = 2 * r.e, e = 3 * r.e, f = r.f + r.v, big = 2 * r.p;
    const ask = kind === "soccer" ? sample(["all", "hex"]) : sample(["all", "v", "faces"]);
    const nm = KN[big] + "각형", sm = KN[r.k] + "각형";
    return problem({
      prompt: `${r.name}의 각 모서리를 3등분하는 점을 지나는 평면으로 모든 꼭짓점을 잘라 냈습니다${kind === "soccer" ? "(축구공 모양)" : ""}. ${ask === "all" ? "만들어진 입체도형의 면, 꼭짓점, 모서리의 수를 각각 구하세요." : ask === "v" ? "만들어진 입체도형의 꼭짓점은 몇 개인가요?" : ask === "hex" ? `만들어진 입체도형에서 ${nm}인 면과 ${sm}인 면은 각각 몇 개인가요?` : "만들어진 입체도형의 면은 어떤 모양이 각각 몇 개인가요?"}`,
      subtype: "truncate", html: "", answer: ask === "all" ? `면 ${f}개, 꼭짓점 ${v}개, 모서리 ${e}개` : ask === "v" ? `${v}개` : `${nm} ${r.f}개, ${sm} ${r.v}개`,
      solution: `처음 면 ${r.f}개는 귀퉁이가 잘려 ${nm}이 되고, 잘린 꼭짓점 ${r.v}개마다 ${sm}이 하나씩 생겨 면은 ${r.f} + ${r.v} = ${f}개입니다. 모서리 ${r.e}개마다 3등분점이 2개씩 꼭짓점이 되어 ${v}개, 모서리는 처음 ${r.e}개 + 새 ${sm}의 변 ${r.k} × ${r.v} = ${3 * r.e - r.e}개 = ${e}개입니다. ${v} − ${e} + ${f} = 2로 맞습니다.`,
      family: kind === "soccer" ? `trunc-soccer-${ask}` : `trunc-third-${ask}`, meta: { name: r.name }
    });
  }
  if (kind === "mid") {
    const r = sample(REG.slice(0, 3)), v = r.e, e = 2 * r.e, f = r.f + r.v;
    return problem({
      prompt: `${r.name}의 한 꼭짓점에 모인 모서리들의 가운데 점을 지나는 평면으로 모든 꼭짓점을 잘라 냈습니다. 만들어진 입체도형의 면, 꼭짓점, 모서리의 수를 각각 구하세요.`,
      subtype: "truncate", html: "", answer: `면 ${f}개, 꼭짓점 ${v}개, 모서리 ${e}개`,
      solution: `모서리마다 가운데 점 하나가 새 꼭짓점이 되어 ${v}개입니다. 처음 면 ${r.f}개는 작아진 면으로 남고, 꼭짓점 ${r.v}개 자리에 새 면이 생겨 면은 ${f}개, 모서리는 새 면의 변 ${r.k} × ${r.v} = ${e}개입니다(처음 모서리는 모두 사라짐). ${v} − ${e} + ${f} = 2입니다.`,
      family: "trunc-mid", meta: { name: r.name }
    });
  }
  if (kind === "corner") {
    const n = randomInt(3, 8), c = countOf(n, "prism"), k = randomInt(1, Math.min(4, c.v));
    return problem({
      prompt: `${solidName(n, "prism")}의 꼭짓점 ${k}개를 작은 평면으로 하나씩 잘라 냈습니다(잘린 자리끼리는 닿지 않습니다). 만들어진 입체도형의 면, 꼭짓점, 모서리의 수를 각각 구하세요.`,
      subtype: "truncate", html: n <= 8 ? polySolid(n, "prism") : "", answer: `면 ${c.f + k}개, 꼭짓점 ${c.v + 2 * k}개, 모서리 ${c.e + 3 * k}개`,
      solution: `각기둥의 꼭짓점에는 모서리가 3개씩 모입니다. 한 꼭짓점을 자르면 면이 1개(삼각형) 늘고, 꼭짓점 1개가 3개로 바뀌어 2개 늘고, 모서리가 3개 늡니다. 처음 면 ${c.f}·꼭짓점 ${c.v}·모서리 ${c.e}에 ${k}번 더해 면 ${c.f + k}개, 꼭짓점 ${c.v + 2 * k}개, 모서리 ${c.e + 3 * k}개입니다.`,
      family: "trunc-corner", meta: { n, k }
    });
  }
  // slice: 직육면체의 한 꼭짓점 B에 이웃한 세 꼭짓점을 지나는 평면으로 자르기
  const a = randomInt(3, 8), b = randomInt(3, 8), h = randomInt(3, 8);
  const f3 = fit3(boxPts(a, b, h), 230, 200);
  const A0 = f3(0, 0, h), B0 = f3(a, 0, h), C0 = f3(a, b, h), F0 = f3(a, 0, 0);
  const html = svg(230, 200, boxBody(f3, a, b, h) + poly([A0, C0, F0], { fill: "rgba(232,197,88,.45)", color: MARK }) + names([[A0, "A"], [B0, "B"], [C0, "C"], [F0, "F"]], f3(a / 2, b / 2, h / 2), 14), "직육면체를 세 꼭짓점으로 자름");
  const ask = sample(["small", "big"]);
  return problem({
    prompt: `직육면체를 세 꼭짓점 A, C, F를 지나는 평면으로 잘랐습니다. ${ask === "small" ? "꼭짓점 B가 있는 쪽" : "꼭짓점 B가 없는 큰 쪽"} 입체도형의 면, 꼭짓점, 모서리의 수를 각각 구하세요.`,
    subtype: "truncate", html, answer: ask === "small" ? "면 4개, 꼭짓점 4개, 모서리 6개" : "면 7개, 꼭짓점 7개, 모서리 12개",
    solution: ask === "small" ? "B 쪽은 꼭짓점 B, A, C, F로 된 삼각뿔입니다 — 면 4개, 꼭짓점 4개, 모서리 6개입니다." : "직육면체(면 6·꼭짓점 8·모서리 12)에서 꼭짓점 B 하나가 없어지고, 자른 면(삼각형) 하나가 생깁니다. 모서리는 B에서 나간 3개가 없어지고 자른 면의 변 3개가 생깁니다. 그래서 면 7개, 꼭짓점 7개, 모서리 12개입니다.",
    family: `trunc-slice-${ask}`, meta: { a }
  });
}

// 4. 정육면체·입체를 평면으로 자른 단면
function c3CrossSection({ difficulty = 2 }) {
  const cases = [
    ["vertex-mid", "한 꼭짓점에 모인 세 모서리의 가운데 점", "정삼각형", "세 점 사이의 거리가 모두 정육면체의 한 면의 대각선의 반이라 같습니다."],
    ["three-vertex", "한 꼭짓점에 이웃한 세 꼭짓점", "정삼각형", "세 변이 모두 정육면체의 면의 대각선이라 길이가 같습니다."],
    ["diagonal", "서로 평행하고 가장 멀리 떨어진 두 모서리", "직사각형", "두 모서리와 두 면의 대각선으로 둘러싸이고, 모서리는 대각선과 수직입니다."],
    ["rhombus", "한 꼭짓점, 그 꼭짓점에서 가장 먼 꼭짓점, 그리고 두 꼭짓점 어디에도 닿지 않는 옆 모서리 하나의 가운데 점", "마름모", "네 변이 모두 (한 모서리)와 (반 모서리)를 두 변으로 하는 직각삼각형의 빗변이라 같지만, 두 대각선의 길이가 달라 정사각형은 아닙니다."],
    ["hexagon", "한 꼭짓점에도, 그 꼭짓점에서 가장 먼 꼭짓점에도 닿지 않는 여섯 모서리의 가운데 점", "정육각형", "여섯 변이 모두 한 면의 대각선의 반이고, 여섯 각이 같습니다."],
    ["parallel", "한 면과 평행한 평면", "정사각형", "어디서 자르든 그 면과 똑같은 정사각형입니다."]
  ];
  const solids = [
    ["원뿔", "꼭짓점과 밑면의 지름을 지나는 평면", "이등변삼각형"], ["원뿔", "밑면과 평행한 평면", "원"], ["원기둥", "회전축을 품는 평면", "직사각형"],
    ["원뿔대", "회전축을 품는 평면", "사다리꼴(등변사다리꼴)"], ["구", "어떤 평면이든", "원"], ["원기둥", "밑면과 평행한 평면", "원"]
  ];
  if (difficulty >= 2 && Math.random() < 0.35) {
    const [s, how, ans] = sample(solids);
    return problem({
      prompt: `${eul(s)} ${how}으로 자를 때 생기는 단면은 어떤 도형인가요?`,
      subtype: "section", html: "", answer: ans,
      solution: `${eun(s)} 회전체입니다. 회전축에 수직으로 자르면 원, 회전축을 품게 자르면 돌린 평면도형을 축에 대고 양쪽으로 이어 붙인 모양이 나옵니다. 그래서 ${ans}입니다.`,
      family: "section-solid", meta: { s }
    });
  }
  const [id, how, ans, why] = sample(difficulty <= 1 ? cases.slice(0, 3) : cases);
  // 그림: 정육면체 + 자른 면
  const f3 = fit3(boxPts(4, 4, 4), 230, 200), V = (x, y, z) => f3(x, y, z);
  const pts = {
    "vertex-mid": [V(2, 0, 4), V(0, 0, 2), V(0, 2, 4)], "three-vertex": [V(4, 0, 4), V(0, 0, 0), V(0, 4, 4)],
    diagonal: [V(0, 0, 4), V(4, 0, 4), V(4, 4, 0), V(0, 4, 0)], rhombus: [V(0, 0, 4), V(4, 0, 2), V(4, 4, 0), V(0, 4, 2)],
    hexagon: [V(2, 0, 0), V(4, 0, 2), V(4, 2, 4), V(2, 4, 4), V(0, 4, 2), V(0, 2, 0)], parallel: [V(0, 0, 2), V(4, 0, 2), V(4, 4, 2), V(0, 4, 2)]
  }[id];
  const sec = pts;
  const html = svg(230, 200, boxBody(f3, 4, 4, 4, { fill: "#fff" }) + poly(sec, { fill: "rgba(232,197,88,.5)", color: MARK }) + sec.map((p) => dot(p, 3, MARK)).join(""), "정육면체의 단면");
  return problem({
    prompt: `정육면체를 ${id === "parallel" ? how : `${eul(how)} 지나는 평면`}으로 잘랐습니다. 단면은 어떤 도형인가요?`,
    subtype: "section", html, answer: ans, solution: `${why} 그래서 단면은 ${ans}입니다.`,
    family: `section-cube-${id}`, meta: { id }
  });
}

// 5. 회전체(이름·단면의 넓이)
function c3RevolutionSolid({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["rect", "tri"]) : sample(["rect", "tri", "trap", "away", "semi", "double"]);
  const ask = kind === "semi" ? "perp" : sample(["axis", "axis", "perp"]);
  let shape, solid, axisArea, perpArea, sol, prompt;
  if (kind === "rect") {
    const w = randomInt(2, 8), h = sample([3, 4, 5, 6, 7, 8, 9, 10].filter((v) => v !== w));
    shape = [[P(0, 0), P(w, 0), P(w, h), P(0, h)]]; solid = "원기둥";
    axisArea = `${2 * w * h}㎠`; perpArea = `${piText(w * w)}㎠`;
    prompt = `가로 ${w}cm, 세로 ${h}cm인 직사각형을 세로인 변을 축으로 1회전시켰습니다.`;
    sol = ask === "axis" ? `원기둥이 생기고, 회전축을 품은 단면은 가로 ${w} × 2 = ${2 * w}cm, 세로 ${h}cm인 직사각형이라 ${2 * w * h}㎠입니다.` : `원기둥이 생기고, 축에 수직인 단면은 반지름 ${w}cm인 원이라 π × ${w} × ${w} = ${piText(w * w)}㎠입니다.`;
  } else if (kind === "tri") {
    const r = randomInt(2, 8), h = randomInt(3, 10);
    shape = [[P(0, 0), P(r, 0), P(0, h)]]; solid = "원뿔";
    axisArea = `${r * h}㎠`; perpArea = `${piText(r * r)}㎠(밑면)`;
    prompt = `밑변 ${r}cm, 높이 ${h}cm인 직각삼각형을 높이인 변을 축으로 1회전시켰습니다.`;
    sol = ask === "axis" ? `원뿔이 생기고, 회전축을 품은 단면은 밑변 ${2 * r}cm, 높이 ${h}cm인 이등변삼각형이라 ${2 * r} × ${h} ÷ 2 = ${r * h}㎠입니다.` : `원뿔이 생기고, 축에 수직인 단면은 원입니다. 가장 큰 것은 밑면, 반지름 ${r}cm인 원이라 ${piText(r * r)}㎠입니다.`;
  } else if (kind === "trap") {
    const a = randomInt(2, 5), b = a + randomInt(1, 4), h = randomInt(3, 8);
    shape = [[P(0, 0), P(b, 0), P(a, h), P(0, h)]]; solid = "원뿔대";
    axisArea = `${(a + b) * h}㎠`; perpArea = `${piText(b * b)}㎠(아래 밑면)`;
    prompt = `윗변 ${a}cm, 아랫변 ${b}cm, 높이 ${h}cm이고 한 각이 직각인 사다리꼴을 높이인 변(직각인 변)을 축으로 1회전시켰습니다.`;
    sol = ask === "axis" ? `원뿔대가 생기고, 회전축을 품은 단면은 윗변 ${2 * a}cm, 아랫변 ${2 * b}cm, 높이 ${h}cm인 등변사다리꼴이라 (${2 * a} + ${2 * b}) × ${h} ÷ 2 = ${(a + b) * h}㎠입니다.` : `원뿔대가 생기고, 축에 수직인 단면 가운데 가장 큰 것은 아래 밑면(반지름 ${b}cm)이라 ${piText(b * b)}㎠입니다.`;
  } else if (kind === "away") {
    const d = randomInt(1, 4), w = randomInt(2, 5), h = randomInt(3, 8);
    shape = [[P(d, 0), P(d + w, 0), P(d + w, h), P(d, h)]]; solid = "가운데가 빈 원기둥";
    axisArea = `${2 * w * h}㎠`; perpArea = `${piText((d + w) * (d + w) - d * d)}㎠`;
    prompt = `가로 ${w}cm, 세로 ${h}cm인 직사각형을 세로인 변과 평행하고 ${d}cm 떨어진 직선을 축으로 1회전시켰습니다.`;
    sol = ask === "axis" ? `가운데가 빈 원기둥(관 모양)이 생깁니다. 회전축을 품은 단면은 축 양쪽에 직사각형이 하나씩이라 ${w} × ${h} × 2 = ${2 * w * h}㎠입니다.` : `축에 수직인 단면은 반지름 ${d + w}cm인 원에서 반지름 ${d}cm인 원을 뺀 고리라 π × ${d + w} × ${d + w} − π × ${d} × ${d} = ${piText((d + w) ** 2 - d * d)}㎠입니다.`;
  } else if (kind === "semi") {
    const r = randomInt(2, 9);
    const arc = Array.from({ length: 25 }, (_, k) => P(r * Math.sin(Math.PI * k / 24), -r * Math.cos(Math.PI * k / 24)));
    shape = [arc]; solid = "구";
    axisArea = ""; perpArea = `${piText(r * r)}㎠`;
    prompt = `반지름이 ${r}cm인 반원을 지름을 축으로 1회전시켰습니다.`;
    sol = `구가 생기고, 중심을 지나는 단면이 가장 큰 원(반지름 ${r}cm)이라 π × ${r} × ${r} = ${piText(r * r)}㎠입니다.`;
  } else {
    const r = randomInt(2, 6), h1 = randomInt(2, 6), h2 = randomInt(2, 6);
    shape = [[P(0, 0), P(r, h1), P(0, h1 + h2)]]; solid = "밑면을 맞붙인 두 원뿔";
    axisArea = `${r * (h1 + h2)}㎠`; perpArea = `${piText(r * r)}㎠`;
    prompt = `세 꼭짓점이 축 위의 두 점(서로 ${h1 + h2}cm 떨어짐)과 축에서 ${r}cm 떨어진 점인 삼각형을 그 축으로 1회전시켰습니다.`;
    sol = ask === "axis" ? `밑면을 맞붙인 두 원뿔이 생깁니다. 회전축을 품은 단면은 두 대각선이 ${2 * r}cm, ${h1 + h2}cm이고 서로 수직인 사각형(삼각형 둘)이라 ${2 * r} × ${h1 + h2} ÷ 2 = ${r * (h1 + h2)}㎠입니다.` : `축에 수직인 단면 가운데 가장 큰 것은 두 원뿔이 맞붙은 밑면(반지름 ${r}cm)이라 ${piText(r * r)}㎠입니다.`;
  }
  const { body } = axisFigure(shape);
  const realAsk = kind === "semi" ? "perp" : ask;
  return problem({
    prompt: `${prompt} 만들어진 입체도형의 이름을 쓰고, ${realAsk === "axis" ? "회전축을 품은 평면으로 자른 단면의 넓이" : "회전축에 수직인 평면으로 자른 단면 가운데 가장 큰 것의 넓이"}를 구하세요.`,
    subtype: "revolve", html: svg(230, 210, body, "회전시킬 평면도형"), answer: `${solid}, ${realAsk === "axis" ? axisArea : perpArea}`,
    solution: sol, family: `revolve-${kind}-${realAsk}`, meta: { kind }
  });
}

// ════ 2단원 입체도형의 겉넓이와 부피 ════
const cylFigure = (r, h, { label = true, hollow = 0, rLabel = `${r}cm`, hLabel = `${h}cm` } = {}) => {
  const sc = Math.min(70 / r, 120 / h), rx = r * sc, ry = rx * 0.3, hp = h * sc, c = P(115, 100 + hp / 2);
  return svg(230, 210, cylBody(c, rx, ry, hp, { hollow }) + (label ? line(P(c.x, c.y - hp), P(c.x + rx, c.y - hp), { color: GREEN, width: 1.6 }) + text(c.x + rx / 2, c.y - hp - ry - 10, rLabel, { size: 13 }) + text(c.x + rx + 24, c.y - hp / 2, hLabel, { size: 13 }) : ""), "원기둥");
};
// 6. 기둥의 겉넓이
function c3PrismSurface({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["box", "cyl"]) : sample(["box", "cyl", "tri", "stack", "sector", "hole", "net"]);
  if (kind === "box") {
    const a = randomInt(2, 12), b = randomInt(2, 10), c = randomInt(2, 10), f3 = fit3(boxPts(a, b, c), 230, 200);
    const s = 2 * (a * b + b * c + c * a);
    return problem({
      prompt: `가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 겉넓이를 구하세요.`, subtype: "surface",
      html: svg(230, 200, boxBody(f3, a, b, c) + text((f3(0, 0, 0).x + f3(a, 0, 0).x) / 2, f3(0, 0, 0).y + 16, `${a}cm`, { size: 13 }) + text(f3(a, b / 2, 0).x + 22, f3(a, b / 2, 0).y + 4, `${b}cm`, { size: 13 }) + text(f3(0, 0, 0).x - 22, (f3(0, 0, 0).y + f3(0, 0, c).y) / 2, `${c}cm`, { size: 13 }), "직육면체"),
      answer: `${s}㎠`, solution: `겉넓이 = (밑넓이) × 2 + (옆넓이) = ${a} × ${b} × 2 + (${a} + ${b}) × 2 × ${c} = ${2 * a * b} + ${2 * (a + b) * c} = ${s}㎠입니다.`,
      family: "surf-box", meta: { a, b, c }
    });
  }
  if (kind === "cyl") {
    const r = randomInt(2, 9), h = randomInt(2, 12);
    return problem({
      prompt: `밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원기둥의 겉넓이를 구하세요(원주율은 π).`, subtype: "surface", html: cylFigure(r, h),
      answer: `${piText(2 * r * r + 2 * r * h)}㎠`,
      solution: `밑넓이 2개 = π × ${r} × ${r} × 2 = ${piText(2 * r * r)}, 옆넓이 = (밑면의 둘레) × 높이 = ${piText(2 * r)} × ${h} = ${piText(2 * r * h)} — 더해 ${piText(2 * r * r + 2 * r * h)}㎠입니다.`,
      family: "surf-cyl", meta: { r, h }
    });
  }
  if (kind === "net") {
    const r = randomInt(2, 8), h = randomInt(3, 12);
    return problem({
      prompt: `원기둥의 전개도에서 옆면인 직사각형의 가로가 ${piText(2 * r)}cm, 세로가 ${h}cm입니다. 이 원기둥의 겉넓이를 구하세요.`, subtype: "surface", html: "",
      answer: `${piText(2 * r * r + 2 * r * h)}㎠`,
      solution: `옆면의 가로는 밑면의 둘레라 2 × π × (반지름) = ${piText(2 * r)}, 반지름은 ${r}cm입니다. 겉넓이 = π × ${r} × ${r} × 2 + ${piText(2 * r)} × ${h} = ${piText(2 * r * r)} + ${piText(2 * r * h)} = ${piText(2 * r * r + 2 * r * h)}㎠입니다.`,
      family: "surf-net", meta: { r, h }
    });
  }
  if (kind === "tri") {
    const [a, b, c] = sample(TRIPLES.slice(0, 6)), h = randomInt(3, 12), s = a * b + (a + b + c) * h;
    return problem({
      prompt: `밑면이 세 변의 길이가 ${a}cm, ${b}cm, ${c}cm인 직각삼각형이고 높이가 ${h}cm인 삼각기둥의 겉넓이를 구하세요.`, subtype: "surface", html: "",
      answer: `${s}㎠`, solution: `밑면은 직각을 낀 두 변이 ${a}cm, ${b}cm라 넓이 ${a * b / 2}㎠, 2개면 ${a * b}㎠입니다. 옆넓이 = (밑면의 둘레) × 높이 = ${a + b + c} × ${h} = ${(a + b + c) * h}㎠ — 합 ${s}㎠입니다.`,
      family: "surf-tri", meta: { a, h }
    });
  }
  if (kind === "stack") {
    const a = randomInt(6, 12), b = randomInt(5, 10), c = randomInt(2, 6), s = randomInt(2, Math.min(a, b) - 2), base = 2 * (a * b + b * c + c * a);
    const f3 = fit3([...boxPts(a, b, c), [0, 0, c + s]], 230, 210);
    const ox = Math.floor((a - s) / 2), oy = Math.floor((b - s) / 2);
    return problem({
      prompt: `가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 윗면 가운데에 한 모서리가 ${s}cm인 정육면체를 올려 붙였습니다. 붙여 만든 입체도형의 겉넓이를 구하세요.`, subtype: "surface",
      html: svg(230, 210, boxBody(f3, a, b, c) + boxBody(f3, s, s, s, { x0: ox, y0: oy, z0: c }), "직육면체 위의 정육면체"), answer: `${base + 4 * s * s}㎠`,
      solution: `정육면체가 직육면체 윗면을 ${s} × ${s}만큼 가리지만, 정육면체의 윗면이 똑같이 그만큼을 다시 채웁니다. 그래서 늘어난 것은 정육면체의 옆면 4개뿐 — ${base} + ${s} × ${s} × 4 = ${base + 4 * s * s}㎠입니다.`,
      family: "surf-stack", meta: { s }
    });
  }
  if (kind === "sector") {
    const [ang, frac] = sample([[90, q(1, 4)], [60, q(1, 6)], [120, q(1, 3)], [180, q(1, 2)]]), r = randomInt(2, 4) * (ang === 60 ? 3 : ang === 120 ? 3 : 2), h = randomInt(3, 10);
    const piPart = q(r * r * 2 * frac.n + 2 * r * h * frac.n, frac.d), flat = 2 * r * h;
    return problem({
      prompt: `밑면이 반지름 ${r}cm, 중심각 ${ang}°인 부채꼴이고 높이가 ${h}cm인 기둥의 겉넓이를 구하세요.`, subtype: "surface", html: "",
      answer: `${piPlus(piPart, flat)}㎠`,
      solution: `밑면 2개 = π × ${r} × ${r} × ${ang}/360 × 2 = ${piText(q(2 * r * r * frac.n, frac.d))}, 옆면 가운데 곡면 = (호의 길이) × 높이 = ${piText(q(2 * r * frac.n, frac.d))} × ${h} = ${piText(q(2 * r * h * frac.n, frac.d))}, 반지름 쪽 두 직사각형 = ${r} × ${h} × 2 = ${flat} — 합은 ${piPlus(piPart, flat)}㎠입니다.`,
      family: `surf-sector-${ang}`, meta: { r, h }
    });
  }
  // hole: 직육면체에 정사각기둥 구멍을 위아래로 뚫음
  const a = randomInt(6, 12), b = randomInt(6, 12), c = randomInt(3, 10), s = randomInt(2, Math.min(a, b) - 3);
  const area = 2 * (a * b - s * s) + 2 * (a + b) * c + 4 * s * c;
  return problem({
    prompt: `가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 가운데에 한 변이 ${s}cm인 정사각형 모양의 구멍을 위에서 아래까지 뚫었습니다. 구멍 안쪽 면까지 포함한 겉넓이를 구하세요.`, subtype: "surface", html: "",
    answer: `${area}㎠`,
    solution: `위·아래 면 = (${a} × ${b} − ${s} × ${s}) × 2 = ${2 * (a * b - s * s)}, 바깥 옆면 = (${a} + ${b}) × 2 × ${c} = ${2 * (a + b) * c}, 구멍 안쪽 옆면 = ${s} × 4 × ${c} = ${4 * s * c} — 합 ${area}㎠입니다.`,
    family: "surf-hole", meta: { s }
  });
}

// 7. 기둥의 부피
function c3PrismVolume({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["cyl", "boxhole"]) : sample(["cyl", "boxhole", "cylhole", "slant", "revolve", "sector", "roll"]);
  if (kind === "cyl") {
    const r = randomInt(2, 9), h = randomInt(2, 12);
    return problem({
      prompt: `밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원기둥의 부피를 구하세요.`, subtype: "volume", html: cylFigure(r, h),
      answer: `${piText(r * r * h)}㎤`, solution: `(기둥의 부피) = (밑넓이) × (높이) = π × ${r} × ${r} × ${h} = ${piText(r * r * h)}㎤입니다.`,
      family: "vol-cyl", meta: { r, h }
    });
  }
  if (kind === "boxhole") {
    const a = randomInt(6, 12), b = randomInt(5, 10), c = randomInt(3, 10), s = randomInt(2, Math.min(a, b) - 3);
    return problem({
      prompt: `가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체에서 한 변이 ${s}cm인 정사각기둥 모양을 위에서 아래까지 뚫어 냈습니다. 남은 입체도형의 부피를 구하세요.`, subtype: "volume", html: "",
      answer: `${(a * b - s * s) * c}㎤`, solution: `밑넓이가 ${a} × ${b} − ${s} × ${s} = ${a * b - s * s}㎠인 기둥이라 부피는 ${a * b - s * s} × ${c} = ${(a * b - s * s) * c}㎤입니다.`,
      family: "vol-boxhole", meta: { s }
    });
  }
  if (kind === "cylhole") {
    const R = randomInt(4, 9), r = randomInt(1, R - 2), h = randomInt(3, 12);
    return problem({
      prompt: `바깥 반지름이 ${R}cm, 안쪽 반지름이 ${r}cm이고 높이가 ${h}cm인 속이 뚫린 원기둥(관)의 부피를 구하세요.`, subtype: "volume", html: cylFigure(R, h, { hollow: r / R, rLabel: `${R}cm` }),
      answer: `${piText((R * R - r * r) * h)}㎤`, solution: `밑면은 고리 모양 — π × ${R} × ${R} − π × ${r} × ${r} = ${piText(R * R - r * r)}㎠, 부피는 ${piText(R * R - r * r)} × ${h} = ${piText((R * R - r * r) * h)}㎤입니다.`,
      family: "vol-cylhole", meta: { R, r }
    });
  }
  if (kind === "slant") {
    const r = randomInt(2, 7), h1 = randomInt(3, 10), h2 = h1 + 2 * randomInt(1, 4);
    return problem({
      prompt: `반지름이 ${r}cm인 원기둥을 비스듬히 잘랐더니, 남은 입체의 가장 낮은 곳의 높이가 ${h1}cm, 가장 높은 곳의 높이가 ${h2}cm였습니다. 이 입체도형의 부피를 구하세요.`, subtype: "volume", html: "",
      answer: `${piText(r * r * (h1 + h2) / 2)}㎤`,
      solution: `똑같은 입체를 뒤집어 위에 맞붙이면 높이 ${h1} + ${h2} = ${h1 + h2}cm인 원기둥이 됩니다. 그 반이라 π × ${r} × ${r} × ${h1 + h2} ÷ 2 = ${piText(r * r * (h1 + h2) / 2)}㎤입니다.`,
      family: "vol-slant", meta: { r }
    });
  }
  if (kind === "revolve") {
    const d = randomInt(1, 4), w = randomInt(2, 5), h = randomInt(3, 9);
    const { body } = axisFigure([[P(d, 0), P(d + w, 0), P(d + w, h), P(d, h)]]);
    return problem({
      prompt: `가로 ${w}cm, 세로 ${h}cm인 직사각형을 세로와 평행하고 ${d}cm 떨어진 직선 ℓ을 축으로 1회전시켰습니다. 만들어지는 입체도형의 부피를 구하세요.`, subtype: "volume",
      html: svg(230, 210, body, "회전시킬 직사각형"), answer: `${piText(((d + w) ** 2 - d * d) * h)}㎤`,
      solution: `반지름 ${d + w}cm인 원기둥에서 반지름 ${d}cm인 원기둥을 빼면 됩니다. π × (${d + w} × ${d + w} − ${d} × ${d}) × ${h} = ${piText(((d + w) ** 2 - d * d) * h)}㎤입니다.`,
      family: "vol-revolve", meta: { d }
    });
  }
  if (kind === "sector") {
    const [ang, frac] = sample([[90, q(1, 4)], [60, q(1, 6)], [120, q(1, 3)], [45, q(1, 8)]]), r = randomInt(2, 4) * (ang === 45 ? 2 : 3), h = randomInt(3, 10);
    return problem({
      prompt: `밑면이 반지름 ${r}cm, 중심각 ${ang}°인 부채꼴이고 높이가 ${h}cm인 기둥의 부피를 구하세요.`, subtype: "volume", html: "",
      answer: `${piText(q(r * r * h * frac.n, frac.d))}㎤`, solution: `밑넓이 = π × ${r} × ${r} × ${ang}/360 = ${piText(q(r * r * frac.n, frac.d))}, 부피 = ${piText(q(r * r * frac.n, frac.d))} × ${h} = ${piText(q(r * r * h * frac.n, frac.d))}㎤입니다.`,
      family: `vol-sector-${ang}`, meta: { r }
    });
  }
  // roll: 두루마리 휴지의 길이 — 옆에서 본 고리 넓이 = 종이 길이 × 두께
  const R = randomInt(5, 8), r = randomInt(2, R - 2), t = sample([2, 5]);
  const len = q((R * R - r * r) * 10, t);
  return problem({
    prompt: `두께가 ${t}mm인 종이를 반지름 ${r}cm인 심에 감았더니 바깥 반지름이 ${R}cm가 되었습니다. 감긴 종이의 길이는 몇 cm인가요(종이는 빈틈없이 감겼다고 합니다)?`, subtype: "volume", html: "",
    answer: `${piText(len)}cm`, solution: `옆에서 본 고리의 넓이 = (종이의 길이) × (두께)입니다. π × (${R} × ${R} − ${r} × ${r}) = ${piText(R * R - r * r)}㎠이고 두께는 ${t / 10}cm이므로 길이 = ${piText(R * R - r * r)} ÷ ${t / 10} = ${piText(len)}cm입니다.`,
    family: "vol-roll", meta: { t }
  });
}

// 8. 물의 높이(옮겨 붓기·돌 넣기·기울이기·칸막이)
function c3WaterLevel({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["pour", "stone"]) : sample(["pour", "stone", "tilt", "cyl", "divider", "stoneFind"]);
  if (kind === "pour") {
    const a = randomInt(3, 10), b = randomInt(3, 10), h = randomInt(4, 12), c = randomInt(4, 12), d = randomInt(4, 12), H = q(a * b * h, c * d);
    return problem({
      prompt: `밑면이 가로 ${a}cm, 세로 ${b}cm인 직육면체 통에 물이 ${h}cm 높이까지 들어 있습니다. 이 물을 밑면이 가로 ${c}cm, 세로 ${d}cm인 직육면체 통에 모두 옮겨 부으면 물의 높이는 몇 cm인가요?`, subtype: "water", html: "",
      answer: `${mixedText(H)}cm`, solution: `물의 부피는 ${a} × ${b} × ${h} = ${a * b * h}㎤로 그대로입니다. 새 통의 밑넓이 ${c * d}㎠로 나누면 ${a * b * h} ÷ ${c * d} = ${mixedText(H)}cm입니다.`,
      family: "water-pour", meta: { a }
    });
  }
  if (kind === "stone" || kind === "stoneFind") {
    const a = randomInt(10, 30), b = randomInt(10, 25), rise = randomInt(1, 5), V = a * b * rise;
    return kind === "stone" ? problem({
      prompt: `밑면이 가로 ${a}cm, 세로 ${b}cm인 직육면체 수조에 물이 들어 있습니다. 부피가 ${V}㎤인 돌을 물에 완전히 잠기게 넣으면 물의 높이는 몇 cm 올라가나요?`, subtype: "water", html: "",
      answer: `${rise}cm`, solution: `돌이 차지한 만큼 물이 올라갑니다. 올라간 물의 부피 = 돌의 부피이므로 ${V} ÷ (${a} × ${b}) = ${rise}cm입니다.`, family: "water-stone", meta: { a }
    }) : problem({
      prompt: `밑면이 가로 ${a}cm, 세로 ${b}cm인 직육면체 수조에 돌을 완전히 잠기게 넣었더니 물의 높이가 ${rise}cm 올라갔습니다. 돌의 부피는 몇 ㎤인가요?`, subtype: "water", html: "",
      answer: `${V}㎤`, solution: `올라간 물의 부피가 돌의 부피입니다. ${a} × ${b} × ${rise} = ${V}㎤입니다.`, family: "water-stone-find", meta: { a }
    });
  }
  if (kind === "tilt") {
    const L = randomInt(10, 30), W = randomInt(5, 15), x = 2 * randomInt(2, 8);
    return problem({
      prompt: `밑면이 가로 ${L}cm, 세로 ${W}cm인 직육면체 통을 가로 쪽으로 기울였더니, 물이 바닥의 한쪽 끝 모서리에 겨우 닿고 반대쪽 옆면에서는 바닥에서 ${x}cm 높이까지 찼습니다. 통을 바로 세우면 물의 높이는 몇 cm인가요?`, subtype: "water", html: "",
      answer: `${x / 2}cm`, solution: `옆에서 보면 물은 밑변 ${L}cm, 높이 ${x}cm인 직각삼각형 모양이라 부피는 ${L} × ${x} ÷ 2 × ${W} = ${L * x * W / 2}㎤입니다. 바로 세우면 ${L * x * W / 2} ÷ (${L} × ${W}) = ${x / 2}cm — 기울였을 때 높이의 반입니다.`,
      family: "water-tilt", meta: { L }
    });
  }
  if (kind === "cyl") {
    const [r1, r2] = sample([[2, 4], [3, 6], [4, 2], [6, 3], [2, 6], [6, 2], [3, 9], [4, 6], [6, 4]]), h = randomInt(2, 9) * (r2 % 3 === 0 && r1 % 3 !== 0 ? 9 : r2 === 4 && r1 === 6 ? 4 : 1);
    const H = q(h * r1 * r1, r2 * r2);
    return problem({
      prompt: `밑면의 반지름이 ${r1}cm인 원기둥 모양 통에 물이 ${h}cm 높이까지 들어 있습니다. 이 물을 밑면의 반지름이 ${r2}cm인 원기둥 모양 통에 모두 옮겨 부으면 물의 높이는 몇 cm인가요?`, subtype: "water", html: "",
      answer: `${mixedText(H)}cm`, solution: `물의 부피 π × ${r1} × ${r1} × ${h} = ${piText(r1 * r1 * h)}㎤를 새 밑넓이 ${piText(r2 * r2)}㎠로 나누면 ${r1 * r1 * h} ÷ ${r2 * r2} = ${mixedText(H)}cm입니다(π는 나누면 없어집니다).`,
      family: "water-cyl", meta: { r1, r2 }
    });
  }
  // divider: 칸막이 수조 — 왼쪽에 부은 물이 칸막이를 넘어 오른쪽으로
  const W = randomInt(5, 10), p = randomInt(10, 20), qn = randomInt(10, 25), d = randomInt(6, 12);
  const over = randomInt(2, d - 1), V = p * W * d + qn * W * over;
  return problem({
    prompt: `세로 ${W}cm인 직육면체 수조가 높이 ${d}cm인 칸막이로 가로 ${p}cm인 왼쪽 칸과 가로 ${qn}cm인 오른쪽 칸으로 나뉘어 있습니다. 왼쪽 칸에 물을 ${V}㎤ 부었더니 넘친 물이 오른쪽 칸으로 흘렀습니다. 오른쪽 칸의 물의 높이는 몇 cm인가요(칸막이 두께는 생각하지 않습니다)?`, subtype: "water", html: "",
    answer: `${over}cm`, solution: `왼쪽 칸은 칸막이 높이까지 ${p} × ${W} × ${d} = ${p * W * d}㎤를 담고, 나머지 ${V} − ${p * W * d} = ${V - p * W * d}㎤가 오른쪽으로 넘어갑니다. 오른쪽 높이 = ${V - p * W * d} ÷ (${qn} × ${W}) = ${over}cm입니다(칸막이보다 낮아 그대로 멈춥니다).`,
    family: "water-divider", meta: { W }
  });
}

// ════ 3단원 아르키메데스의 묘비 ════
const coneFigure = (r, h, { rLabel = `${r}cm`, lLabel = "", hLabel = "" } = {}) => {
  const sc = Math.min(75 / r, 130 / Math.max(h, 1)), rx = r * sc, ry = rx * 0.3, hp = h * sc, c = P(115, 100 + hp / 2);
  let out = coneBody(c, rx, ry, hp) + line(c, P(c.x + rx, c.y), { color: GREEN, width: 1.6 }) + text(c.x + rx / 2, c.y + ry + 10, rLabel, { size: 13 });
  if (lLabel) out += text(c.x + rx / 2 + 16, c.y - hp / 2, lLabel, { size: 13 });
  if (hLabel) out += line(c, P(c.x, c.y - hp), { color: LIGHT, width: 1.4, dash: "4 4" }) + text(c.x - 18, c.y - hp / 2, hLabel, { size: 13 });
  return svg(230, 210, out, "원뿔");
};
// 9. 원뿔과 원뿔대의 겉넓이
function c3ConeSurface({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["lateral", "angle"]) : sample(["lateral", "total", "angle", "fromAngle", "frustum", "roll"]);
  if (kind === "lateral" || kind === "total") {
    const r = randomInt(2, 8), l = r + randomInt(2, 10);
    return problem({
      prompt: `밑면의 반지름이 ${r}cm, 모선의 길이가 ${l}cm인 원뿔의 ${kind === "lateral" ? "옆넓이" : "겉넓이"}를 구하세요.`, subtype: "cone", html: coneFigure(r, l * 0.9, { lLabel: `${l}cm` }),
      answer: `${piText(kind === "lateral" ? r * l : r * r + r * l)}㎠`,
      solution: `옆면을 펼치면 반지름 ${l}cm인 부채꼴이고 호의 길이는 밑면의 둘레 ${piText(2 * r)}cm입니다. 옆넓이 = π × (모선) × (반지름) = π × ${l} × ${r} = ${piText(r * l)}㎠${kind === "total" ? `, 밑넓이 ${piText(r * r)}㎠를 더해 ${piText(r * r + r * l)}㎠` : ""}입니다.`,
      family: `cone-${kind}`, meta: { r, l }
    });
  }
  if (kind === "angle") {
    const [r, l] = sample([[1, 4], [2, 8], [3, 12], [2, 6], [3, 9], [1, 3], [2, 5], [3, 5], [4, 6], [3, 8], [5, 9], [4, 9], [5, 12], [3, 10]]);
    return problem({
      prompt: `밑면의 반지름이 ${r}cm, 모선의 길이가 ${l}cm인 원뿔의 전개도에서 옆면인 부채꼴의 중심각은 몇 도인가요?`, subtype: "cone", html: "",
      answer: `${num(360 * r / l)}°`, solution: `부채꼴의 호 = 밑면의 둘레이므로 2 × π × ${l} × (중심각)/360 = 2 × π × ${r}, 중심각 = 360 × ${r} ÷ ${l} = ${num(360 * r / l)}°입니다.`,
      family: "cone-angle", meta: { r, l }
    });
  }
  if (kind === "fromAngle") {
    const [ang, k] = sample([[90, 4], [120, 3], [60, 6], [180, 2], [72, 5], [40, 9]]), r = randomInt(1, 4), l = k * r;
    return problem({
      prompt: `옆면의 전개도가 반지름 ${l}cm, 중심각 ${ang}°인 부채꼴인 원뿔이 있습니다. 밑면의 반지름과 원뿔의 겉넓이를 구하세요.`, subtype: "cone", html: "",
      answer: `반지름 ${r}cm, 겉넓이 ${piText(r * r + r * l)}㎠`, solution: `호의 길이 = 2 × π × ${l} × ${ang}/360 = ${piText(2 * r)}cm가 밑면의 둘레라 반지름은 ${r}cm입니다. 겉넓이 = π × ${r} × ${r} + π × ${l} × ${r} = ${piText(r * r + r * l)}㎠입니다.`,
      family: "cone-from-angle", meta: { ang }
    });
  }
  if (kind === "frustum") {
    const r = randomInt(1, 4), k = randomInt(2, 3), R = r * k, l = (r + randomInt(1, 4)) * k, small = l / k; // 큰 원뿔 모선 l, 위쪽 작은 원뿔 모선 l/k
    const lat = R * l - r * small;
    return problem({
      prompt: `밑면의 반지름이 ${R}cm, 모선의 길이가 ${l}cm인 원뿔을 밑면과 평행하게 잘라 위쪽(밑면의 반지름 ${r}cm)을 떼어 내고 원뿔대를 만들었습니다. 원뿔대의 겉넓이를 구하세요.`, subtype: "cone", html: "",
      answer: `${piText(lat + R * R + r * r)}㎠`,
      solution: `떼어 낸 원뿔은 큰 원뿔의 1/${k}로 줄인 모양이라 모선이 ${l} ÷ ${k} = ${small}cm입니다. 원뿔대의 옆넓이 = π × ${l} × ${R} − π × ${small} × ${r} = ${piText(lat)}, 두 밑면 = π × ${R} × ${R} + π × ${r} × ${r} = ${piText(R * R + r * r)} — 겉넓이 ${piText(lat + R * R + r * r)}㎠입니다.`,
      family: "cone-frustum", meta: { k }
    });
  }
  const r = randomInt(1, 5), n = randomInt(2, 6), l = r * n;
  return problem({
    prompt: `밑면의 반지름이 ${r}cm인 원뿔을 꼭짓점을 중심으로 평평한 바닥 위에서 미끄러지지 않게 굴렸더니 ${n}바퀴 돌고 처음 자리로 돌아왔습니다. 이 원뿔의 옆넓이를 구하세요.`, subtype: "cone", html: "",
    answer: `${piText(r * l)}㎠`, solution: `밑면 둘레가 지나간 길은 반지름이 모선인 원의 둘레입니다. 2 × π × (모선) = ${n} × 2 × π × ${r}이므로 모선 = ${l}cm입니다. 옆넓이 = π × ${l} × ${r} = ${piText(r * l)}㎠입니다.`,
    family: "cone-roll", meta: { n }
  });
}

// 10. 구의 겉넓이와 부피
function c3SphereMeasure({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["surf", "vol"]) : sample(["surf", "vol", "hemi", "cut8", "combo", "icecream"]);
  const r = 3 * randomInt(1, 3);
  if (kind === "surf" || kind === "vol") {
    const rr = kind === "surf" ? randomInt(2, 10) : r;
    return problem({
      prompt: `반지름이 ${rr}cm인 구의 ${kind === "surf" ? "겉넓이" : "부피"}를 구하세요.`, subtype: "sphere", html: svg(200, 170, sphereBody(P(100, 85), 62) + line(P(100, 85), P(162, 85), { color: GREEN, width: 1.6 }) + dot(P(100, 85)) + text(131, 64, `${rr}cm`, { size: 13 }), "구"),
      answer: kind === "surf" ? `${piText(4 * rr * rr)}㎠` : `${piText(q(4 * rr ** 3, 3))}㎤`,
      solution: kind === "surf" ? `구의 겉넓이 = 4 × π × (반지름) × (반지름) — 같은 반지름의 원 4개의 넓이입니다. 4 × π × ${rr} × ${rr} = ${piText(4 * rr * rr)}㎠입니다.` : `구의 부피 = 4/3 × π × (반지름)³ = 4/3 × π × ${rr} × ${rr} × ${rr} = ${piText(q(4 * rr ** 3, 3))}㎤입니다.`,
      family: `sphere-${kind}`, meta: { r: rr }
    });
  }
  if (kind === "hemi") {
    const ask = sample(["surf", "vol"]), rr = ask === "vol" ? 3 * randomInt(1, 3) : randomInt(2, 10);
    return problem({
      prompt: `반지름이 ${rr}cm인 반구의 ${ask === "surf" ? "겉넓이(자른 평면 포함)" : "부피"}를 구하세요.`, subtype: "sphere", html: "",
      answer: ask === "surf" ? `${piText(3 * rr * rr)}㎠` : `${piText(q(2 * rr ** 3, 3))}㎤`,
      solution: ask === "surf" ? `둥근 면은 구의 반 = 2 × π × ${rr} × ${rr}, 자른 평면은 원 π × ${rr} × ${rr} — 합 ${piText(3 * rr * rr)}㎠입니다.` : `구의 반이라 2/3 × π × ${rr} × ${rr} × ${rr} = ${piText(q(2 * rr ** 3, 3))}㎤입니다.`,
      family: `sphere-hemi-${ask}`, meta: { r: rr }
    });
  }
  if (kind === "cut8") {
    const rr = 2 * randomInt(1, 5), ask = sample(["surf", "vol"]);
    return problem({
      prompt: `반지름이 ${rr}cm인 구에서 중심을 지나며 서로 수직인 세 평면으로 1/8 조각을 잘라 냈습니다. 남은 입체도형의 ${ask === "surf" ? "겉넓이" : "부피"}를 구하세요.`, subtype: "sphere", html: "",
      answer: ask === "surf" ? `${piText(17 * rr * rr / 4)}㎠` : `${piText(q(7 * 4 * rr ** 3, 8 * 3))}㎤`,
      solution: ask === "surf" ? `둥근 면은 구 겉넓이의 7/8 = 4 × π × ${rr} × ${rr} × 7/8 = ${piText(7 * rr * rr / 2)}, 잘린 자리에 사분원 3개 = π × ${rr} × ${rr} × 3/4 = ${piText(3 * rr * rr / 4)} — 합 ${piText(17 * rr * rr / 4)}㎠입니다.` : `구 부피의 7/8 = 4/3 × π × ${rr}³ × 7/8 = ${piText(q(7 * 4 * rr ** 3, 8 * 3))}㎤입니다.`,
      family: `sphere-cut8-${ask}`, meta: { r: rr }
    });
  }
  if (kind === "combo") {
    const [rr, hc, l] = sample([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), h = randomInt(2, 10);
    return problem({
      prompt: `밑면의 반지름이 ${rr}cm로 같은 반구, 원기둥(높이 ${h}cm), 원뿔(높이 ${hc}cm, 모선 ${l}cm)을 위에서부터 차례로 붙여 놓았습니다. 이 입체도형의 겉넓이를 구하세요.`, subtype: "sphere", html: "",
      answer: `${piText(2 * rr * rr + 2 * rr * h + rr * l)}㎠`,
      solution: `맞붙은 면은 바깥에 없습니다. 반구의 둥근 면 2 × π × ${rr} × ${rr} = ${piText(2 * rr * rr)}, 원기둥 옆면 2 × π × ${rr} × ${h} = ${piText(2 * rr * h)}, 원뿔 옆면 π × ${l} × ${rr} = ${piText(rr * l)} — 합 ${piText(2 * rr * rr + 2 * rr * h + rr * l)}㎠입니다.`,
      family: "sphere-combo", meta: { r: rr }
    });
  }
  const h = 3 * randomInt(1, 4);
  return problem({
    prompt: `반지름이 ${r}cm인 반구와, 밑면의 반지름이 ${r}cm이고 높이가 ${h}cm인 원뿔을 붙여 아이스크림 모양을 만들었습니다. 이 입체도형의 부피를 구하세요.`, subtype: "sphere", html: "",
    answer: `${piText(q(2 * r ** 3 + r * r * h, 3))}㎤`,
    solution: `반구 2/3 × π × ${r}³ = ${piText(q(2 * r ** 3, 3))}, 원뿔 1/3 × π × ${r} × ${r} × ${h} = ${piText(q(r * r * h, 3))} — 합 ${piText(q(2 * r ** 3 + r * r * h, 3))}㎤입니다.`,
    family: "sphere-icecream", meta: { r }
  });
}

// 11. 뿔의 부피(각뿔·원뿔·원뿔대·잘라 낸 삼각뿔)
function c3PyramidVolume({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["square", "cone"]) : sample(["square", "cone", "corner", "revolve", "frustum", "center"]);
  if (kind === "square") {
    const a = randomInt(2, 9), h = 3 * randomInt(1, 4);
    return problem({
      prompt: `밑면이 한 변 ${a}cm인 정사각형이고 높이가 ${h}cm인 사각뿔의 부피를 구하세요.`, subtype: "pyramid", html: polySolid(4, "pyramid"),
      answer: `${a * a * h / 3}㎤`, solution: `뿔의 부피는 밑넓이와 높이가 같은 기둥의 1/3입니다. ${a} × ${a} × ${h} ÷ 3 = ${a * a * h / 3}㎤입니다.`,
      family: "pyr-square", meta: { a }
    });
  }
  if (kind === "cone") {
    const r = randomInt(2, 9), h = randomInt(2, 12);
    return problem({
      prompt: `밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원뿔의 부피를 구하세요.`, subtype: "pyramid", html: coneFigure(r, h, { hLabel: `${h}cm` }),
      answer: `${piText(q(r * r * h, 3))}㎤`, solution: `π × ${r} × ${r} × ${h} ÷ 3 = ${piText(q(r * r * h, 3))}㎤(같은 밑면·높이의 원기둥의 1/3)입니다.`,
      family: "pyr-cone", meta: { r, h }
    });
  }
  if (kind === "corner") {
    const a = 6 * randomInt(1, 2), b = a, c = a, ask = sample(["piece", "rest"]);
    const piece = a * b * c / 6;
    return problem({
      prompt: `한 모서리가 ${a}cm인 정육면체에서, 한 꼭짓점과 그 꼭짓점에 이웃한 세 꼭짓점을 지나는 평면으로 삼각뿔을 잘라 냈습니다. ${ask === "piece" ? "잘라 낸 삼각뿔" : "남은 입체도형"}의 부피를 구하세요.`, subtype: "pyramid", html: "",
      answer: `${ask === "piece" ? piece : a ** 3 - piece}㎤`,
      solution: `잘라 낸 삼각뿔은 밑면이 직각삼각형(${a} × ${a} ÷ 2)이고 높이가 ${a}cm라 ${a * a / 2} × ${a} ÷ 3 = ${piece}㎤ — 정육면체의 1/6입니다.${ask === "rest" ? ` 남은 것은 ${a ** 3} − ${piece} = ${a ** 3 - piece}㎤입니다.` : ""}`,
      family: `pyr-corner-${ask}`, meta: { a }
    });
  }
  if (kind === "revolve") {
    const [a, b] = sample([[3, 4], [6, 8], [5, 12], [4, 3], [8, 6], [12, 5]]);
    const { body } = axisFigure([[P(0, 0), P(b, 0), P(0, a)]]);
    return problem({
      prompt: `직각을 낀 두 변이 ${a}cm(축 쪽), ${b}cm인 직각삼각형을 ${a}cm인 변을 축으로 1회전시켰습니다. 만들어지는 입체도형의 부피를 구하세요.`, subtype: "pyramid", html: svg(230, 210, body, "직각삼각형"),
      answer: `${piText(q(b * b * a, 3))}㎤`, solution: `반지름 ${b}cm, 높이 ${a}cm인 원뿔이라 π × ${b} × ${b} × ${a} ÷ 3 = ${piText(q(b * b * a, 3))}㎤입니다.`,
      family: "pyr-revolve", meta: { a, b }
    });
  }
  if (kind === "frustum") {
    const r = randomInt(1, 3), k = randomInt(2, 3), R = r * k, H = 3 * k * randomInt(1, 2), h = H / k;
    const v = q(R * R * H - r * r * h, 3);
    return problem({
      prompt: `밑면의 반지름이 ${R}cm, 높이가 ${H}cm인 원뿔을 밑면과 평행하게 잘라 위쪽에서 밑면의 반지름이 ${r}cm인 작은 원뿔을 떼어 냈습니다. 남은 원뿔대의 부피를 구하세요.`, subtype: "pyramid", html: "",
      answer: `${piText(v)}㎤`, solution: `작은 원뿔은 큰 원뿔을 1/${k}로 줄인 것이라 높이가 ${h}cm입니다. 원뿔대 = 큰 원뿔 − 작은 원뿔 = π × ${R} × ${R} × ${H} ÷ 3 − π × ${r} × ${r} × ${h} ÷ 3 = ${piText(v)}㎤입니다.`,
      family: "pyr-frustum", meta: { k }
    });
  }
  const a = 3 * randomInt(1, 4);
  return problem({
    prompt: `한 모서리가 ${a}cm인 정육면체의 아랫면을 밑면으로 하고, 윗면의 가운데 점을 꼭짓점으로 하는 사각뿔을 정육면체 안에 만들었습니다. 정육면체에서 사각뿔을 뺀 나머지 부분의 부피를 구하세요.`, subtype: "pyramid", html: "",
    answer: `${a ** 3 * 2 / 3}㎤`, solution: `사각뿔은 밑넓이·높이가 정육면체와 같으므로 정육면체의 1/3 = ${a ** 3 / 3}㎤, 나머지는 ${a ** 3} − ${a ** 3 / 3} = ${a ** 3 * 2 / 3}㎤입니다.`,
    family: "pyr-center", meta: { a }
  });
}

// 12. 원기둥 · 구 · 원뿔(아르키메데스의 묘비 3 : 2 : 1)
function c3ArchimedesRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["ratio", "fromSphere"]) : sample(["ratio", "fromSphere", "balls", "surface", "pour", "gap"]);
  const r = 3 * randomInt(1, 3);
  const cyl = 2 * r ** 3, sph = q(4 * r ** 3, 3), con = q(2 * r ** 3, 3);
  if (kind === "ratio") {
    return problem({
      prompt: `반지름이 ${r}cm인 구가 꼭 맞게 들어가는 원기둥과, 그 원기둥과 밑면·높이가 같은 원뿔이 있습니다. 원기둥, 구, 원뿔의 부피를 각각 구하고 가장 간단한 자연수의 비로 나타내세요.`, subtype: "archimedes",
      html: svg(220, 190, cylBody(P(110, 165), 60, 18, 120, { fill: "#fff" }) + sphereBody(P(110, 105), 58) + coneBody(P(110, 165), 60, 18, 120, { fill: "rgba(232,197,88,.25)" }), "원기둥 안의 구와 원뿔"),
      answer: `원기둥 ${piText(cyl)}㎤, 구 ${piText(sph)}㎤, 원뿔 ${piText(con)}㎤, 3 : 2 : 1`,
      solution: `원기둥은 반지름 ${r}, 높이 ${2 * r}이라 π × ${r} × ${r} × ${2 * r} = ${piText(cyl)}, 구는 4/3 × π × ${r}³ = ${piText(sph)}, 원뿔은 원기둥의 1/3 = ${piText(con)}입니다. 비는 3 : 2 : 1입니다.`,
      family: "arch-ratio", meta: { r }
    });
  }
  if (kind === "fromSphere") {
    const V = 4 * randomInt(2, 30), ask = sample(["cyl", "cone"]);
    return problem({
      prompt: `부피가 ${V}㎤인 구가 꼭 맞게 들어가는 원기둥이 있습니다. ${ask === "cyl" ? "이 원기둥" : "이 원기둥과 밑면·높이가 같은 원뿔"}의 부피는 몇 ㎤인가요?`, subtype: "archimedes", html: "",
      answer: `${ask === "cyl" ? V * 3 / 2 : V / 2}㎤`, solution: `원기둥 : 구 : 원뿔 = 3 : 2 : 1이므로 ${ask === "cyl" ? `원기둥 = ${V} × 3 ÷ 2 = ${V * 3 / 2}` : `원뿔 = ${V} ÷ 2 = ${V / 2}`}㎤입니다.`,
      family: `arch-from-${ask}`, meta: { V }
    });
  }
  if (kind === "balls") {
    const n = randomInt(2, 4), rr = n === 3 ? randomInt(1, 4) : 3 * randomInt(1, 2);
    const can = 2 * n * rr ** 3, balls = q(4 * n * rr ** 3, 3), gap = q(6 * n * rr ** 3 - 4 * n * rr ** 3, 3);
    return problem({
      prompt: `반지름이 ${rr}cm인 공 ${n}개가 꼭 맞게 들어가는 원기둥 모양의 통(밑면의 반지름 ${rr}cm, 높이 ${2 * n * rr}cm)이 있습니다. 공을 넣고 남은 빈 곳의 부피를 구하세요.`, subtype: "archimedes", html: "",
      answer: `${piText(gap)}㎤`, solution: `통 = π × ${rr} × ${rr} × ${2 * n * rr} = ${piText(can)}, 공 ${n}개 = 4/3 × π × ${rr}³ × ${n} = ${piText(balls)} — 빈 곳은 ${piText(gap)}㎤(통의 1/3)입니다.`,
      family: `arch-balls-${n}`, meta: { rr }
    });
  }
  if (kind === "surface") {
    const rr = randomInt(2, 10);
    return problem({
      prompt: `반지름이 ${rr}cm인 구와, 이 구가 꼭 맞게 들어가는 원기둥이 있습니다. 구의 겉넓이와 원기둥의 옆넓이를 각각 구하세요.`, subtype: "archimedes", html: "",
      answer: `구 ${piText(4 * rr * rr)}㎠, 원기둥 옆넓이 ${piText(4 * rr * rr)}㎠`,
      solution: `구 = 4 × π × ${rr} × ${rr} = ${piText(4 * rr * rr)}, 원기둥 옆넓이 = (둘레 ${piText(2 * rr)}) × (높이 ${2 * rr}) = ${piText(4 * rr * rr)} — 둘이 같습니다(아르키메데스가 묘비에 새긴 발견).`,
      family: "arch-surface", meta: { rr }
    });
  }
  if (kind === "pour") {
    const h = 3 * randomInt(2, 8);
    return problem({
      prompt: `밑면과 높이가 같은 원뿔 모양 그릇과 원기둥 모양 그릇이 있고, 높이는 모두 ${h}cm입니다. 원뿔 그릇에 물을 가득 채워 빈 원기둥 그릇에 부으면 물의 높이는 몇 cm인가요?`, subtype: "archimedes", html: "",
      answer: `${h / 3}cm`, solution: `원뿔의 부피는 밑면·높이가 같은 원기둥의 1/3이라 물은 ${h} ÷ 3 = ${h / 3}cm까지 찹니다.`,
      family: "arch-pour", meta: { h }
    });
  }
  return problem({
    prompt: `반지름이 ${r}cm인 구가 꼭 맞게 들어가는 원기둥이 있습니다. 원기둥에서 구를 뺀 부분의 부피와, 같은 원기둥 안의 원뿔(밑면·높이가 같음)의 부피를 비교하세요.`, subtype: "archimedes", html: "",
    answer: `둘 다 ${piText(con)}㎤로 같습니다`, solution: `원기둥 ${piText(cyl)} − 구 ${piText(sph)} = ${piText(con)}, 원뿔 = ${piText(cyl)} ÷ 3 = ${piText(con)} — 3 − 2 = 1이라 같습니다.`,
    family: "arch-gap", meta: { r }
  });
}

// 13. 입체도형의 닮음(넓이는 제곱, 부피는 세제곱)
function c3SolidSimilarity({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["ratio", "paint"]) : sample(["ratio", "paint", "ballPaint", "split", "fill", "fromVolume"]);
  const [m, n] = sample([[1, 2], [2, 3], [1, 3], [3, 4], [2, 5], [3, 5]]);
  if (kind === "ratio") {
    const S = m * m * randomInt(2, 9), V = m ** 3 * randomInt(2, 6);
    return problem({
      prompt: `닮은 두 입체도형 A, B의 닮음비가 ${m} : ${n}입니다. A의 겉넓이가 ${S}㎠, 부피가 ${V}㎤일 때 B의 겉넓이와 부피를 구하세요.`, subtype: "similar", html: "",
      answer: `겉넓이 ${S * n * n / (m * m)}㎠, 부피 ${V * n ** 3 / m ** 3}㎤`,
      solution: `길이가 ${n}/${m}배면 넓이는 ${n * n}/${m * m}배, 부피는 ${n ** 3}/${m ** 3}배입니다. ${S} × ${n * n} ÷ ${m * m} = ${S * n * n / (m * m)}㎠, ${V} × ${n ** 3} ÷ ${m ** 3} = ${V * n ** 3 / m ** 3}㎤입니다.`,
      family: "sim-ratio", meta: { m, n }
    });
  }
  if (kind === "paint") {
    const H = randomInt(2, 6) * n, h = H / n * m, kg = m * m * randomInt(1, 5);
    return problem({
      prompt: `높이가 ${h}m인 동상의 겉면을 칠하는 데 페인트 ${kg}kg이 듭니다. 모양이 똑같고 높이가 ${H}m인 동상을 칠하려면 페인트가 몇 kg 드나요?`, subtype: "similar", html: "",
      answer: `${num(kg * n * n / (m * m))}kg`, solution: `높이의 비 ${h} : ${H} = ${m} : ${n}이면 겉넓이의 비는 ${m * m} : ${n * n}입니다. ${m === 1 ? `${kg} × ${n * n}` : `${kg} × ${n * n} ÷ ${m * m}`} = ${num(kg * n * n / (m * m))}kg입니다.`,
      family: "sim-paint", meta: { m, n }
    });
  }
  if (kind === "ballPaint" || kind === "fromVolume") {
    const V1 = m ** 3 * randomInt(1, 4), V2 = V1 / m ** 3 * n ** 3, kg = m * m * randomInt(1, 4);
    return kind === "ballPaint" ? problem({
      prompt: `부피가 ${V1}㎤인 공의 겉면을 칠하는 데 페인트 ${kg}g이 듭니다. 부피가 ${V2}㎤인 공을 칠하려면 페인트가 몇 g 드나요?`, subtype: "similar", html: "",
      answer: `${num(kg * n * n / (m * m))}g`, solution: `부피의 비 ${V1} : ${V2} = ${m ** 3} : ${n ** 3}이라 반지름의 비는 ${m} : ${n}, 겉넓이의 비는 ${m * m} : ${n * n}입니다. ${kg} × ${n * n} ÷ ${m * m} = ${num(kg * n * n / (m * m))}g입니다.`,
      family: "sim-ball-paint", meta: { m, n }
    }) : problem({
      prompt: `닮은 두 원뿔의 부피가 각각 ${V1}㎤, ${V2}㎤입니다. 두 원뿔의 높이의 비와 옆넓이의 비를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "similar", html: "",
      answer: `높이 ${m} : ${n}, 옆넓이 ${m * m} : ${n * n}`, solution: `부피의 비 ${V1} : ${V2} = ${m ** 3} : ${n ** 3} = (${m} × ${m} × ${m}) : (${n} × ${n} × ${n})이라 길이의 비는 ${m} : ${n}, 넓이의 비는 ${m * m} : ${n * n}입니다.`,
      family: "sim-from-volume", meta: { m, n }
    });
  }
  if (kind === "split") {
    const k = sample([2, 3, 4]), part = randomInt(1, k), unit = randomInt(1, 6), parts = Array.from({ length: k }, (_, i) => (i + 1) ** 3 - i ** 3);
    const total = k ** 3 * unit;
    return problem({
      prompt: `부피가 ${total}㎤인 원뿔을 높이를 ${k}등분하는 점을 지나고 밑면과 평행한 평면들로 잘랐습니다. 위에서 ${ORD[part]} 조각의 부피를 구하세요.`, subtype: "similar", html: "",
      answer: `${parts[part - 1] * unit}㎤`, solution: `꼭짓점에서 높이를 ${Array.from({ length: k }, (_, i) => i + 1).join(" : ")}로 잡은 원뿔들은 닮음이라 부피가 ${Array.from({ length: k }, (_, i) => (i + 1) ** 3).join(" : ")}입니다. 조각은 이웃한 것의 차라 ${parts.join(" : ")} — ${ORD[part]} 조각은 전체 ${k ** 3}칸 중 ${parts[part - 1]}칸이므로 ${total} ÷ ${k ** 3} × ${parts[part - 1]} = ${parts[part - 1] * unit}㎤입니다.`,
      family: `sim-split-${k}`, meta: { k }
    });
  }
  const H = n * randomInt(2, 6), h = H / n * m, V = n ** 3 * randomInt(1, 5);
  return problem({
    prompt: `높이가 ${H}cm이고 부피가 ${V}㎤인 원뿔 모양 그릇(꼭짓점이 아래)에 물을 ${h}cm 높이까지 부었습니다. 그릇을 가득 채우려면 물을 몇 ㎤ 더 부어야 하나요?`, subtype: "similar", html: "",
    answer: `${V - V * m ** 3 / n ** 3}㎤`, solution: `물은 그릇을 높이 ${m}/${n}로 줄인 원뿔 모양이라 부피가 ${m ** 3}/${n ** 3} — ${V} × ${m ** 3} ÷ ${n ** 3} = ${V * m ** 3 / n ** 3}㎤입니다. 더 부을 물은 ${V} − ${V * m ** 3 / n ** 3} = ${V - V * m ** 3 / n ** 3}㎤입니다.`,
    family: "sim-fill", meta: { m, n }
  });
}

// ════ 4단원 피타고라스의 정리 ════
// 14. 제곱근(모눈의 기울어진 정사각형 · 간단히 하기 · 분모의 유리화 · 넓이로 길이)
function c3RootSimplify({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["grid", "simplify"]) : sample(["grid", "simplify", "back", "rationalize", "squares", "spiral"]);
  if (kind === "grid") {
    const a = randomInt(1, 4), b = randomInt(1, 4), N = a + b + 1;
    const area = a * a + b * b;
    // 모눈 위 기울어진 정사각형
    const sc = 190 / (a + b + 1), o = P(20 + sc / 2, 20 + sc / 2);
    const G = (x, y) => P(o.x + x * sc, o.y + y * sc);
    let body = "";
    for (let i = 0; i <= a + b; i += 1) { body += line(G(i, 0), G(i, a + b), { color: "#d7e1db", width: 1 }) + line(G(0, i), G(a + b, i), { color: "#d7e1db", width: 1 }); }
    const sq = [G(a, 0), G(a + b, a), G(b, a + b), G(0, b)];
    body += poly(sq, { fill: "rgba(232,197,88,.45)", color: INK });
    return problem({
      prompt: `한 칸이 1cm인 모눈 위에 꼭짓점이 모눈의 점인 정사각형을 그렸습니다. 이 정사각형의 넓이와 한 변의 길이를 구하세요.`, subtype: "root", html: svg(230, 230, body, "모눈 위의 기울어진 정사각형"),
      answer: `넓이 ${area}㎠, 한 변 ${rootText(area)}cm`,
      solution: `둘레의 큰 정사각형(${a + b} × ${a + b} = ${(a + b) ** 2})에서 귀퉁이 직각삼각형 4개(${a} × ${b} ÷ 2 × 4 = ${2 * a * b})를 빼면 넓이는 ${area}㎠입니다. 한 변은 제곱해 ${josaOf(area, "이", "가")} 되는 수 √${area}${rootText(area) !== `√${area}` ? ` = ${rootText(area)}` : ""}cm입니다.`,
      family: "root-grid", meta: { a, b, N }
    });
  }
  if (kind === "simplify" || kind === "back") {
    const a = randomInt(2, 7), b = sample([2, 3, 5, 6, 7, 10]), n = a * a * b;
    return kind === "simplify" ? problem({
      prompt: `${josaOf(`√${n}`, "을", "를")} a√b 꼴(b는 가장 작은 자연수)로 나타내세요.`, subtype: "root", html: "", answer: `${a}√${b}`,
      solution: `${n} = ${a * a} × ${b} = ${a} × ${a} × ${b}이므로 √${n} = √${a * a} × √${b} = ${a}√${b}입니다.`, family: "root-simplify", meta: { n }
    }) : problem({
      prompt: `${josaOf(`${a}√${b}`, "을", "를")} √c 꼴로 나타내세요.`, subtype: "root", html: "", answer: `√${n}`,
      solution: `${a} = √${a * a}이므로 ${a}√${b} = √${a * a} × √${b} = √${n}입니다.`, family: "root-back", meta: { n }
    });
  }
  if (kind === "rationalize") {
    const b = sample([2, 3, 5, 6, 7]), k = randomInt(1, 5), a = k * b;
    return problem({
      prompt: `${a} ÷ √${b}의 분모(나누는 수)에 근호가 없도록 고쳐 가장 간단히 나타내세요.`, subtype: "root", html: "", answer: `${rootText(b, k)}`,
      solution: `나누는 수와 나뉘는 수에 똑같이 ${josaOf(`√${b}`, "을", "를")} 곱하면 (${a} × √${b}) ÷ (√${b} × √${b}) = ${a}√${b} ÷ ${b} = ${rootText(b, k)}입니다.`, family: "root-rationalize", meta: { b, k }
    });
  }
  if (kind === "squares") {
    const b = sample([2, 3, 5]), ks = sample([[1, 2, 3], [2, 3, 4], [1, 3, 4], [2, 4, 5]]), areas = ks.map((k) => k * k * b);
    return problem({
      prompt: `넓이가 각각 ${areas.join("㎠, ")}㎠인 정사각형 세 개를 밑변이 한 직선 위에 오도록 겹치지 않게 나란히 붙였습니다. 세 밑변의 길이의 합을 구하세요.`, subtype: "root", html: "",
      answer: `${rootText(b, ks.reduce((s, k) => s + k, 0))}cm`,
      solution: `한 변의 길이는 ${areas.map((v, i) => ks[i] === 1 ? `√${v}` : `√${v} = ${rootText(b, ks[i])}`).join(", ")}입니다. 근호 안이 같은 수끼리는 앞의 수만 더해 ${ks.join(" + ")} = ${ks.reduce((s, k) => s + k, 0)}, 합은 ${rootText(b, ks.reduce((s, k) => s + k, 0))}cm입니다.`,
      family: "root-squares", meta: { b }
    });
  }
  const s = randomInt(1, 3), k = randomInt(2, 7);
  return problem({
    prompt: `한 변이 ${s}cm인 정사각형의 대각선 AA₁을 그립니다. 이어서 A₁에서 AA₁에 수직으로 ${s}cm인 선분 A₁A₂를 그어 빗변 AA₂를 만들고, 같은 방법으로 AA₃, AA₄, …를 만듭니다. 선분 AA${subN(k)}의 길이를 구하세요.`, subtype: "root", html: "",
    answer: `${rootText(k + 1, s)}cm`,
    solution: `AA₁ × AA₁ = ${s * s} + ${s * s} = ${2 * s * s}, AA₂ × AA₂ = ${2 * s * s} + ${s * s} = ${3 * s * s}, … 한 번마다 ${s * s}씩 늘어 AA${subN(k)} × AA${subN(k)} = ${(k + 1) * s * s}입니다. 그래서 AA${subN(k)} = √${(k + 1) * s * s} = ${rootText(k + 1, s)}cm입니다.`,
    family: "root-spiral", meta: { s, k }
  });
}

// 15. 특수한 직각삼각형(30°·60°·90°, 45°·45°·90°) · 정삼각형 · 정육각형
function c3SpecialRight({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["t30", "t45"]) : sample(["t30", "t45", "equi", "hex", "sixty", "equiArea"]);
  if (kind === "t30") {
    const k = randomInt(1, 8), given = sample(["hyp", "short"]);
    const f = fitter([P(0, 0), P(Math.sqrt(3), 0), P(0, 1)], 230, 180, 34), A = f(P(0, 1)), B = f(P(0, 0)), C = f(P(Math.sqrt(3), 0));
    const body = poly([A, B, C], { fill: SOFT }) + rightMark(B, A, C) + angleMark(C, A, B, 30, "30°") + angleMark(A, B, C, 22, "60°") + names([[A, "A"], [B, "B"], [C, "C"]], centroid([A, B, C]))
      + (given === "hyp" ? dim(A, C, B, `${2 * k}cm`) : dim(A, B, C, `${k}cm`));
    return problem({
      prompt: `∠B = 90°, ∠C = 30°인 직각삼각형 ABC에서 ${given === "hyp" ? `빗변 AC가 ${2 * k}cm` : `변 AB가 ${k}cm`}입니다. 나머지 두 변의 길이를 구하세요.`, subtype: "special", html: svg(230, 180, body, "30° 60° 90° 직각삼각형"),
      answer: given === "hyp" ? `AB ${k}cm, BC ${rootText(3, k)}cm` : `AC ${2 * k}cm, BC ${rootText(3, k)}cm`,
      solution: `30°·60°·90° 삼각형의 세 변의 비는 AB : BC : AC = 1 : √3 : 2입니다(정삼각형을 반으로 자른 모양). ${given === "hyp" ? `AB = ${2 * k} ÷ 2 = ${k}cm` : `AC = ${k} × 2 = ${2 * k}cm`}, BC = ${rootText(3, k)}cm입니다.`,
      family: `special-30-${given}`, meta: { k }
    });
  }
  if (kind === "t45") {
    const k = randomInt(1, 9), given = sample(["leg", "hyp"]);
    const f = fitter([P(0, 0), P(1, 0), P(0, 1)], 230, 180, 34), A = f(P(0, 1)), B = f(P(0, 0)), C = f(P(1, 0));
    const body = poly([A, B, C], { fill: SOFT }) + rightMark(B, A, C) + angleMark(C, A, B, 26, "45°") + names([[A, "A"], [B, "B"], [C, "C"]], centroid([A, B, C]))
      + (given === "leg" ? dim(A, B, C, `${k}cm`) : dim(A, C, B, `${rootText(2, k)}cm`));
    return problem({
      prompt: `직각이등변삼각형 ABC(∠B = 90°)에서 ${given === "leg" ? `변 AB가 ${k}cm일 때 빗변 AC` : `빗변 AC가 ${rootText(2, k)}cm일 때 변 AB`}의 길이를 구하세요.`, subtype: "special", html: svg(230, 180, body, "직각이등변삼각형"),
      answer: given === "leg" ? `${rootText(2, k)}cm` : `${k}cm`,
      solution: `45°·45°·90° 삼각형의 세 변의 비는 1 : 1 : √2입니다(정사각형을 대각선으로 자른 모양). ${given === "leg" ? `AC = ${k} × √2 = ${rootText(2, k)}cm` : `AB = AC ÷ √2 = ${k}cm`}입니다.`,
      family: `special-45-${given}`, meta: { k }
    });
  }
  if (kind === "equi" || kind === "equiArea") {
    const k = randomInt(1, 6), s = 2 * k;
    return problem({
      prompt: `한 변이 ${s}cm인 정삼각형의 ${kind === "equi" ? "높이" : "넓이"}를 구하세요.`, subtype: "special", html: "",
      answer: kind === "equi" ? `${rootText(3, k)}cm` : `${rootText(3, k * k)}㎠`,
      solution: `높이로 반을 자르면 30°·60°·90° 삼각형(빗변 ${s}, 밑변 ${k})이라 높이 = ${rootText(3, k)}cm입니다.${kind === "equiArea" ? ` 넓이 = ${s} × ${rootText(3, k)} ÷ 2 = ${rootText(3, k * k)}㎠입니다.` : ""}`,
      family: `special-${kind}`, meta: { k }
    });
  }
  if (kind === "hex") {
    const k = randomInt(1, 5), s = 2 * k;
    return problem({
      prompt: `한 변이 ${s}cm인 정육각형의 넓이를 구하세요.`, subtype: "special", html: "",
      answer: `${rootText(3, 6 * k * k)}㎠`, solution: `정육각형은 한 변 ${s}cm인 정삼각형 6개입니다. 정삼각형 하나의 높이 ${rootText(3, k)}, 넓이 ${s} × ${rootText(3, k)} ÷ 2 = ${rootText(3, k * k)}이므로 6배 하면 ${rootText(3, 6 * k * k)}㎠입니다.`,
      family: "special-hex", meta: { k }
    });
  }
  const b = 2 * randomInt(1, 5), a = 2 * randomInt(2, 6);
  return problem({
    prompt: `삼각형 ABC에서 AB = ${b}cm, BC = ${a}cm이고 ∠B = 60°입니다. 삼각형 ABC의 넓이를 구하세요.`, subtype: "special", html: "",
    answer: `${rootText(3, a * b / 4)}㎠`, solution: `A에서 BC에 수선을 내리면 30°·60°·90° 삼각형이 생겨 높이 = ${b} ÷ 2 × √3 = ${rootText(3, b / 2)}cm입니다. 넓이 = ${a} × ${rootText(3, b / 2)} ÷ 2 = ${rootText(3, a * b / 4)}㎠입니다.`,
    family: "special-sixty", meta: { a, b }
  });
}

// 16. 피타고라스의 정리 쓰기(등변사다리꼴·이등변삼각형·접기·평행사변형·직사각형의 수선)
function c3PythagorasApply({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["trap", "iso"]) : sample(["trap", "iso", "median", "fold", "para", "rightTrap", "feet"]);
  if (kind === "trap") {
    const [x, h, c] = sample(TRIPLES.slice(0, 8)), a = randomInt(2, 10), b = a + 2 * x;
    const f = fitter([P(0, 0), P(b, 0), P(x + a, h), P(x, h)], 240, 180, 30), B = f(P(0, 0)), C = f(P(b, 0)), D = f(P(x + a, h)), A = f(P(x, h)), H = f(P(x, 0));
    const body = poly([A, B, C, D], { fill: SOFT }) + line(A, H, { color: MARK, dash: "5 4" }) + rightMark(H, A, C) + names([[A, "A"], [B, "B"], [C, "C"], [D, "D"], [H, "H"]], centroid([A, B, C, D]))
      + dim(A, D, B, `${a}cm`, { off: 24 }) + dim(B, C, A, `${b}cm`) + dim(A, B, C, `${c}cm`);
    return problem({
      prompt: `등변사다리꼴 ABCD에서 AD = ${a}cm, BC = ${b}cm, AB = CD = ${c}cm입니다. A에서 BC에 내린 수선 AH의 길이와 사다리꼴의 넓이를 구하세요.`, subtype: "pyth", html: svg(240, 180, body, "등변사다리꼴"),
      answer: `AH ${h}cm, 넓이 ${(a + b) * h / 2}㎠`, solution: `BH = (${b} − ${a}) ÷ 2 = ${x}cm, AH × AH = ${c} × ${c} − ${x} × ${x} = ${h * h}이라 AH = ${h}cm입니다. 넓이 = (${a} + ${b}) × ${h} ÷ 2 = ${(a + b) * h / 2}㎠입니다.`,
      family: "pyth-trap", meta: { x }
    });
  }
  if (kind === "iso") {
    const [x, h, c] = sample(TRIPLES.slice(0, 9));
    return problem({
      prompt: `두 변의 길이가 ${c}cm로 같고 밑변이 ${2 * x}cm인 이등변삼각형의 넓이를 구하세요.`, subtype: "pyth", html: "",
      answer: `${x * h}㎠`, solution: `꼭짓점에서 밑변에 수선을 내리면 밑변이 반(${x}cm)으로 나뉩니다. 높이 × 높이 = ${c * c} − ${x * x} = ${h * h}이라 높이 ${h}cm, 넓이 = ${2 * x} × ${h} ÷ 2 = ${x * h}㎠입니다.`,
      family: "pyth-iso", meta: { x }
    });
  }
  if (kind === "median") {
    const a = randomInt(2, 9), m = randomInt(2, 8), s = a * a + m * m;
    return problem({
      prompt: `∠C = 90°인 직각삼각형 ABC에서 AC = ${a}cm, BC = ${2 * m}cm입니다. 변 BC의 가운데 점을 M이라 할 때 선분 AM의 길이를 구하세요.`, subtype: "pyth", html: "",
      answer: `${rootText(s)}cm`, solution: `CM = ${2 * m} ÷ 2 = ${m}cm이고 삼각형 ACM도 직각삼각형이라 AM × AM = ${a * a} + ${m * m} = ${s}, AM = ${rootText(s)}cm입니다.`,
      family: "pyth-median", meta: { a, m }
    });
  }
  if (kind === "fold") {
    // 직사각형 ABCD(AD 긴 변 L, AB = W)에서 ED로 접어 A가 BC 위의 F에
    const [W, cf, L] = sample([[9, 12, 15], [6, 8, 10], [12, 16, 20], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const bf = L - cf, x = q(W * W + bf * bf, 2 * W);
    return problem({
      prompt: `가로 ${L}cm, 세로 ${W}cm인 직사각형 ABCD(AD = ${L}cm, AB = ${W}cm)를 꼭짓점 D를 지나는 선분 ED(E는 AB 위)를 접는 선으로 접었더니 꼭짓점 A가 변 BC 위의 점 F에 왔습니다. 선분 EF의 길이를 구하세요.`, subtype: "pyth", html: "",
      answer: `${mixedText(x)}cm`,
      solution: `DF = DA = ${L}cm, DC = ${W}cm라 CF × CF = ${L * L} − ${W * W} = ${cf * cf}, CF = ${cf}cm, BF = ${L} − ${cf} = ${bf}cm입니다. EF = EA = □라 하면 EB = ${W} − □이고 □ × □ = (${W} − □) × (${W} − □) + ${bf} × ${bf}에서 ${2 * W} × □ = ${W * W + bf * bf}, □ = ${mixedText(x)}cm입니다.`,
      family: "pyth-fold", meta: { L }
    });
  }
  if (kind === "para") {
    const a = randomInt(2, 9), b = 2 * randomInt(1, 6), s = a * a + (b / 2) ** 2;
    return problem({
      prompt: `평행사변형 ABCD에서 AB = ${a}cm, 대각선 AC = ${b}cm이고 ∠BAC = 90°입니다. 대각선 BD의 길이를 구하세요.`, subtype: "pyth", html: "",
      answer: `${rootText(s, 2)}cm`, solution: `평행사변형의 두 대각선은 서로를 반으로 나누므로 두 대각선이 만나는 점을 O라 하면 AO = ${b / 2}cm입니다. 직각삼각형 ABO에서 BO × BO = ${a * a} + ${(b / 2) ** 2} = ${s}, BO = ${rootText(s)}cm이고 BD = 2 × BO = ${rootText(s, 2)}cm입니다.`,
      family: "pyth-para", meta: { a, b }
    });
  }
  if (kind === "rightTrap") {
    const [x, h, c] = sample(TRIPLES.slice(0, 8)), a = randomInt(2, 10), s = a * a + h * h;
    return problem({
      prompt: `∠A = ∠B = 90°인 사다리꼴 ABCD에서 AD = ${a}cm, BC = ${a + x}cm, CD = ${c}cm입니다. 대각선 BD의 길이를 구하세요.`, subtype: "pyth", html: "",
      answer: `${rootText(s)}cm`, solution: `D에서 BC에 수선 DH를 내리면 HC = ${a + x} − ${a} = ${x}cm, DH × DH = ${c * c} − ${x * x} = ${h * h}이라 AB = DH = ${h}cm입니다. BD × BD = ${a * a} + ${h * h} = ${s}, BD = ${rootText(s)}cm입니다.`,
      family: "pyth-right-trap", meta: { a }
    });
  }
  const [p, qq, d] = sample(TRIPLES.slice(0, 9)), pq = q(qq * qq - p * p, d);
  return problem({
    prompt: `가로 AD = ${qq}cm, 세로 AB = ${p}cm인 직사각형 ABCD에서 꼭짓점 A와 C에서 대각선 BD에 내린 수선의 발을 각각 Q, P라 할 때 선분 PQ의 길이를 구하세요.`, subtype: "pyth", html: "",
    answer: `${mixedText(pq)}cm`, solution: `대각선 BD = ${d}cm입니다. 직각삼각형 ABD에서 닮음으로 BQ = AB × AB ÷ BD = ${p * p} ÷ ${d}, 같은 방법으로 DP = ${p * p} ÷ ${d}입니다. PQ = ${d} − ${p * p} ÷ ${d} × 2 = ${mixedText(pq)}cm입니다.`,
    family: "pyth-feet", meta: { d }
  });
}

// 17. 입체도형의 겉면을 따라가는 가장 짧은 길(전개도) · 강가의 가장 짧은 길
function c3ShortestPath({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["box", "cyl"]) : sample(["box", "cyl", "wrap", "cone", "river", "edgePoint"]);
  if (kind === "box") {
    const a = randomInt(2, 8), b = randomInt(2, 8), c = randomInt(2, 8);
    const opts = [(a + b) ** 2 + c * c, (a + c) ** 2 + b * b, (b + c) ** 2 + a * a], m = Math.min(...opts);
    const f3 = fit3(boxPts(a, b, c), 230, 200), A = f3(0, 0, 0), G = f3(a, b, c);
    return problem({
      prompt: `가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 겉면을 따라 꼭짓점 A에서 가장 먼 꼭짓점 G까지 가는 가장 짧은 길의 길이를 구하세요.`, subtype: "path",
      html: svg(230, 200, boxBody(f3, a, b, c) + dot(A, 3.5, MARK) + dot(G, 3.5, MARK) + text(A.x - 10, A.y + 10, "A", { size: 14, weight: 700 }) + text(G.x + 10, G.y - 8, "G", { size: 14, weight: 700 }), "직육면체"),
      answer: `${rootText(m)}cm`,
      solution: `두 면을 펼쳐 한 평면에 놓으면 길은 직각삼각형의 빗변입니다. 펼치는 방법은 세 가지 — √((${a} + ${b})² + ${c}²) = √${opts[0]}, √((${a} + ${c})² + ${b}²) = √${opts[1]}, √((${b} + ${c})² + ${a}²) = √${opts[2]} — 가장 짧은 것은 √${m}${rootText(m) !== `√${m}` ? ` = ${rootText(m)}` : ""}cm입니다(가장 긴 모서리를 혼자 두고 나머지 둘을 합칩니다).`,
      family: "path-box", meta: { a, b, c }
    });
  }
  if (kind === "cyl") {
    const [x, y, z] = sample(TRIPLES.slice(0, 8));
    return problem({
      prompt: `밑면의 둘레가 ${x}cm, 높이가 ${y}cm인 원기둥이 있습니다. 아랫면의 점 A에서 옆면을 한 바퀴 감아 바로 위 윗면의 점 B까지 실을 팽팽하게 감을 때 실의 길이를 구하세요.`, subtype: "path", html: "",
      answer: `${z}cm`, solution: `옆면을 펼치면 가로 ${x}cm(둘레), 세로 ${y}cm인 직사각형이고 실은 그 대각선입니다. ${x * x} + ${y * y} = ${z * z}이라 ${z}cm입니다.`,
      family: "path-cyl", meta: { x }
    });
  }
  if (kind === "wrap") {
    const [x, y, z] = sample([[6, 8, 10], [8, 6, 10], [8, 15, 17], [4, 3, 5], [12, 5, 13], [10, 24, 26]]), n = randomInt(2, 3), r = x / 2;
    return problem({
      prompt: `밑면의 반지름이 ${r}cm이고 높이가 ${piText(n * y)}cm인 원기둥에, 아랫면의 점 A에서 바로 위 윗면의 점 B까지 실을 팽팽하게 ${n}바퀴 감았습니다. 실의 길이를 구하세요.`, subtype: "path", html: "",
      answer: `${piText(n * z)}cm`, solution: `한 바퀴마다 펼치면 가로 ${piText(x)}(둘레), 세로 ${piText(y)}(높이의 1/${n})인 직사각형의 대각선이라 √(${x}² + ${y}²) × π = ${piText(z)}cm입니다. ${n}바퀴면 ${piText(n * z)}cm입니다.`,
      family: "path-wrap", meta: { n }
    });
  }
  if (kind === "cone") {
    const [ang, k] = sample([[90, 4], [120, 3], [60, 6], [180, 2]]), r = (k === 3 ? 4 : 1) * randomInt(1, k === 3 ? 2 : 3), l = k * r, ask = sample(["round", "mid"]);
    const round = { 90: rootText(2, l), 120: rootText(3, l), 60: String(l), 180: String(2 * l) }[ang];
    // M까지: (선분)² = l² + (l/2)² − 2 × l × (l/2) × cos(중심각) = l × l × c ÷ 4
    const c = { 90: 5, 120: 7, 60: 3, 180: 9 }[ang], mid = rootText(l * l * c / 4);
    const how = { 90: `O에서 직각을 이루는 두 선분 OA = ${l}, OM = ${l / 2}인 직각삼각형의 빗변`, 180: `O를 지나는 한 직선 위의 선분(${l} + ${l / 2})`, 60: `정삼각형 OAA′에서 A와 변 OA′의 가운데 점을 잇는 선분(정삼각형의 높이)`, 120: `M에서 OA의 연장선에 수선 MH를 내리면 OH = ${l / 4}, MH = ${rootText(3, l / 4)}인 직각삼각형 AHM의 빗변` }[ang];
    return problem({
      prompt: `밑면의 반지름이 ${r}cm, 모선의 길이가 ${l}cm인 원뿔이 있습니다. 밑면 둘레의 점 A에서 옆면을 한 바퀴 돌아 ${ask === "round" ? "다시 A까지" : "모선 OA(O는 꼭짓점)의 가운데 점 M까지"} 실을 가장 짧게 감을 때 실의 길이를 구하세요.`, subtype: "path", html: coneFigure(r, Math.sqrt(l * l - r * r), { lLabel: `${l}cm` }),
      answer: ask === "round" ? `${round}cm` : `${mid}cm`,
      solution: `옆면을 펼치면 반지름 ${l}cm, 중심각 360 × ${r} ÷ ${l} = ${ang}°인 부채꼴 OAA′입니다. ${ask === "round" ? `실은 부채꼴의 양 끝 A와 A′를 잇는 선분 — ${ang === 90 ? `직각이등변삼각형의 빗변 ${rootText(2, l)}` : ang === 120 ? `꼭지각 120°인 이등변삼각형의 밑변 ${rootText(3, l)}` : ang === 60 ? `정삼각형의 한 변 ${l}` : `지름 ${2 * l}`}cm입니다.` : `M은 펼친 그림에서 OA′의 가운데 점입니다. 실은 A와 M을 잇는 선분 — ${how}이라 ${mid}cm입니다.`}`,
      family: `path-cone-${ask}-${ang}`, meta: { ang, l }
    });
  }
  if (kind === "river") {
    const [x, y, z] = sample(TRIPLES.slice(0, 9)), p = randomInt(1, y - 1), qq = y - p;
    return problem({
      prompt: `직선 강가 ℓ의 같은 쪽에 두 마을 가, 나가 있습니다. 가는 강에서 ${p}km, 나는 강에서 ${qq}km 떨어져 있고, 두 마을에서 강에 내린 수선의 발 사이는 ${x}km입니다. 강가의 한 곳에 들렀다 가에서 나로 가는 가장 짧은 길은 몇 km인가요?`, subtype: "path", html: "",
      answer: `${z}km`, solution: `가를 강 건너편으로 접어 옮긴 점 가′에서 나까지 곧게 가면 가장 짧습니다(가에서 강까지 = 가′에서 강까지). 가′와 나는 가로 ${x}km, 세로 ${p} + ${qq} = ${y}km 떨어져 있어 √(${x * x} + ${y * y}) = ${z}km입니다.`,
      family: "path-river", meta: { x }
    });
  }
  const a = randomInt(2, 8), b = randomInt(2, 8), c = randomInt(3, 9), s = (a + b) ** 2 + c * c;
  return problem({
    prompt: `직육면체 ABCD-EFGH에서 AB = ${a}cm, BC = ${b}cm, AE = ${c}cm입니다. 점 P가 모서리 BF 위를 움직일 때 (선분 AP) + (선분 PG)가 가장 작은 값을 구하세요.`, subtype: "path", html: "",
    answer: `${rootText(s)}cm`, solution: `옆면 ABFE와 BCGF를 펼쳐 한 평면에 놓으면 A, P, G가 한 직선 위에 올 때 가장 짧습니다. 가로 ${a} + ${b} = ${a + b}, 세로 ${c}인 직각삼각형의 빗변이라 √(${(a + b) ** 2} + ${c * c}) = ${rootText(s)}cm입니다.`,
    family: "path-edge-point", meta: { a, b, c }
  });
}

export const COURSE3_G3_GENERATORS = plainText({
  c3PolyhedronCount, c3RegularPolyhedron, c3TruncateCount, c3CrossSection, c3RevolutionSolid,
  c3PrismSurface, c3PrismVolume, c3WaterLevel,
  c3ConeSurface, c3SphereMeasure, c3PyramidVolume, c3ArchimedesRatio, c3SolidSimilarity,
  c3RootSimplify, c3SpecialRight, c3PythagorasApply, c3ShortestPath
});
export const COURSE3_G3_TYPE_ROWS = [
  ["c3-polyhedron-count", "geometry", "다면체", "각기둥·각뿔·각뿔대의 면·꼭짓점·모서리", "c3PolyhedronCount"],
  ["c3-regular-polyhedron", "geometry", "다면체", "정다면체 다섯 가지와 쌍대", "c3RegularPolyhedron"],
  ["c3-truncate-count", "geometry", "다면체", "꼭짓점을 깎은 입체(축구공)", "c3TruncateCount"],
  ["c3-cross-section", "geometry", "다면체", "입체도형을 평면으로 자른 단면", "c3CrossSection"],
  ["c3-revolution-solid", "geometry", "회전체", "회전체와 단면의 넓이", "c3RevolutionSolid"],
  ["c3-prism-surface", "geometry", "겉넓이와 부피", "기둥의 겉넓이", "c3PrismSurface"],
  ["c3-prism-volume", "geometry", "겉넓이와 부피", "기둥의 부피", "c3PrismVolume"],
  ["c3-water-level", "geometry", "겉넓이와 부피", "물의 높이(옮겨 붓기·돌·기울이기)", "c3WaterLevel"],
  ["c3-cone-surface", "geometry", "원뿔과 구", "원뿔과 원뿔대의 겉넓이", "c3ConeSurface"],
  ["c3-sphere-measure", "geometry", "원뿔과 구", "구의 겉넓이와 부피", "c3SphereMeasure"],
  ["c3-pyramid-volume", "geometry", "원뿔과 구", "뿔의 부피", "c3PyramidVolume"],
  ["c3-archimedes-ratio", "geometry", "원뿔과 구", "원기둥·구·원뿔의 부피 3 : 2 : 1", "c3ArchimedesRatio"],
  ["c3-solid-similarity", "geometry", "원뿔과 구", "입체도형의 닮음(넓이·부피의 비)", "c3SolidSimilarity"],
  ["c3-root-simplify", "geometry", "피타고라스", "제곱근(넓이로 길이·간단히 하기)", "c3RootSimplify"],
  ["c3-special-right", "geometry", "피타고라스", "특수한 직각삼각형의 변의 비", "c3SpecialRight"],
  ["c3-pythagoras-apply", "geometry", "피타고라스", "피타고라스의 정리로 길이와 넓이", "c3PythagorasApply"],
  ["c3-shortest-path", "geometry", "피타고라스", "입체도형의 최단거리", "c3ShortestPath"]
];
export const COURSE3_G3_GUIDES = Object.freeze({
  "c3-polyhedron-count": "밑면의 변을 □개라 하면 각기둥·각뿔대는 꼭짓점 2□·모서리 3□·면 □+2, 각뿔은 □+1·2□·□+1 — 꼭짓점 − 모서리 + 면 = 2.",
  "c3-regular-polyhedron": "면의 모양과 한 꼭짓점에 모인 면의 수로 정다면체가 정해지고, 쌍대끼리는 면과 꼭짓점의 수가 바뀝니다.",
  "c3-truncate-count": "꼭짓점 하나를 깎으면 그 자리에 면이 하나 생깁니다 — 면·꼭짓점·모서리가 각각 얼마씩 느는지 셉니다.",
  "c3-cross-section": "자르는 평면이 지나는 점끼리 같은 면 위에서 잇고, 변의 길이가 같은지·평행한지를 봅니다.",
  "c3-revolution-solid": "회전축을 품은 단면은 돌린 도형을 축에 대고 양쪽으로 붙인 모양, 축에 수직인 단면은 원입니다.",
  "c3-prism-surface": "겉넓이 = 밑넓이 × 2 + (밑면의 둘레) × 높이 — 가려진 면과 새로 드러난 면을 따져 셉니다.",
  "c3-prism-volume": "기둥의 부피 = 밑넓이 × 높이 — 빈 곳은 빼고, 비스듬히 자른 것은 두 개를 붙여 생각합니다.",
  "c3-water-level": "물의 부피는 그대로 — 부피를 새 밑넓이로 나누면 높이, 잠긴 물체의 부피만큼 물이 올라갑니다.",
  "c3-cone-surface": "원뿔의 옆면은 반지름이 모선인 부채꼴 — 옆넓이 = π × 모선 × 반지름, 중심각 = 360 × 반지름 ÷ 모선.",
  "c3-sphere-measure": "구의 겉넓이 = 4 × π × r × r, 부피 = 4/3 × π × r × r × r — 반구는 자른 평면을 잊지 않습니다.",
  "c3-pyramid-volume": "뿔의 부피 = 밑넓이와 높이가 같은 기둥의 1/3 — 원뿔대는 큰 뿔에서 작은 뿔을 뺍니다.",
  "c3-archimedes-ratio": "구가 꼭 맞게 들어가는 원기둥 : 구 : 원뿔의 부피 = 3 : 2 : 1, 구의 겉넓이 = 원기둥의 옆넓이.",
  "c3-solid-similarity": "닮음비가 m : n이면 넓이의 비는 m×m : n×n, 부피의 비는 m×m×m : n×n×n입니다.",
  "c3-root-simplify": "넓이가 S인 정사각형의 한 변이 √S — 근호 안의 제곱수는 밖으로 꺼냅니다(√18 = 3√2).",
  "c3-special-right": "30°·60°·90°는 1 : √3 : 2, 45°·45°·90°는 1 : 1 : √2 — 정삼각형·정사각형을 반으로 자른 모양입니다.",
  "c3-pythagoras-apply": "수선을 내려 직각삼각형을 만들고, 모르는 길이를 □로 두어 빗변 × 빗변 = 두 변의 제곱의 합으로 식을 세웁니다.",
  "c3-shortest-path": "겉면의 길은 전개도로 펼쳐 곧은 선 — 직각삼각형의 빗변을 피타고라스의 정리로 셉니다."
});
