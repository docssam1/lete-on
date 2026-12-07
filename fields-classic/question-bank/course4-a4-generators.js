// 4과정 A4 「이차방정식과 이차함수」 교재(N21 신판) 유사문제 생성기. 약속은 4과정 A1~A3 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 모든 답은 식을 따로 다시 계산해(검산) 어긋나면 던진다.
// 단원: 1 이차방정식과 판별식 · 2 근과 계수와의 관계 · 3 이차함수와 그래프 · 4 최댓값과 최솟값
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, problem as rawProblem } from "./course3-kit.js?v=20261129i";

const tidy = (t) => String(t).replace(/([+−]) 1([xyz])/g, "$1 $2").replace(/(^|[ (,=])-(\d)/g, "$1−$2").replace(/(^|[ (,=])-([xyz])/g, "$1−$2");
const problem = (o) => rawProblem({ ...o, prompt: tidy(o.prompt), solution: tidy(o.solution), answer: tidy(o.answer) });
const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) throw new Error(`c4a4 검산 실패(${what}): ${v} ≠ ${w}`); };
const nz = (lo, hi) => { let v = 0; while (!v) v = randomInt(lo, hi); return v; };
const sgn = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);
const lead = (v, s = "x") => (v === 1 ? s : v === -1 ? `−${s}` : `${v}${s}`);
const quad = (a, b, c, v = "x") => tidy(`${lead(a, `${v}²`)} ${sgn(b)}${v} ${sgn(c)}`).replace(` + 0${v}`, "").replace(/ \+ 0$/, "").replace(/\+ −/g, "− ");
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `${n}/${d}`; };
const distinct = (lo, hi) => { let a, b; do { a = nz(lo, hi); b = nz(lo, hi); } while (a === b); return [a, b]; };

// ════ 1단원 이차방정식과 판별식 ════
// 1. 이차방정식 풀기
function c4QuadSolve({ difficulty = 2 }) {
  const [r1, r2] = distinct(-7, 7), a = difficulty <= 1 ? 1 : sample([1, 2, 3]), b = -a * (r1 + r2), c = a * r1 * r2, hi = Math.max(r1, r2), lo = Math.min(r1, r2);
  const kind = sample(difficulty <= 1 ? ["big"] : ["big", "small", "diffsq"]);
  const f = quad(a, b, c); guard(a * hi * hi + b * hi + c, 0, "root");
  if (kind === "big") return problem({ prompt: `이차방정식 ${f} = 0의 두 근 중 큰 근을 구하세요.`, subtype: "quad-solve", html: "", answer: String(hi), solution: `${a === 1 ? "" : `${a}로 묶으면 `}(x ${sgn(-r1)})(x ${sgn(-r2)}) = 0이므로 근은 ${r1}, ${r2}이고 큰 근은 ${hi}`, family: "c4-a4-quad-solve" });
  if (kind === "small") return problem({ prompt: `이차방정식 ${f} = 0의 두 근 중 작은 근을 구하세요.`, subtype: "quad-solve", html: "", answer: String(lo), solution: `근은 ${r1}, ${r2}이고 작은 근은 ${lo}`, family: "c4-a4-quad-solve" });
  return problem({ prompt: `이차방정식 ${f} = 0의 두 근의 차(큰 근 − 작은 근)를 구하세요.`, subtype: "quad-solve", html: "", answer: String(hi - lo), solution: `근은 ${lo}, ${hi}이므로 차는 ${hi - lo}`, family: "c4-a4-quad-solve" });
}

// 2. 판별식과 문자 조건
function c4DiscCondition({ difficulty = 2 }) {
  const [u, v] = distinct(-6, 6), s = u + v, t = u * v;
  const kt = s === 0 ? "" : ` ${s < 0 ? "−" : "+"} ${Math.abs(s) === 1 ? "" : Math.abs(s)}k`; const eq = `x² − 2kx${kt} ${sgn(-t)} = 0`;
  const dq = (k) => k * k - s * k + t; guard(dq(u), 0, "du"); guard(dq(v), 0, "dv");
  const kind = sample(difficulty <= 1 ? ["sum"] : ["sum", "prod", "count"]);
  if (kind === "sum") return problem({ prompt: `이차방정식 ${eq}이 중근을 갖도록 하는 모든 실수 k의 합을 구하세요.`, subtype: "disc-condition", html: "", answer: String(s), solution: `D/4 = k² ${sgn(-s)}k ${sgn(t)} = 0의 두 근의 합이 ${s}이에요.`.replace(/\+ −/g, "− "), family: "c4-disc-condition" });
  if (kind === "prod") return problem({ prompt: `이차방정식 ${eq}이 중근을 갖도록 하는 모든 실수 k의 곱을 구하세요.`, subtype: "disc-condition", html: "", answer: String(t), solution: `D/4 = k² ${sgn(-s)}k ${sgn(t)} = (k ${sgn(-u)})(k ${sgn(-v)}) = 0이므로 곱은 ${t}`.replace(/\+ −/g, "− "), family: "c4-disc-condition" });
  let cnt = 0; for (let k = -10; k <= 10; k += 1) if (dq(k) > 0) cnt += 1;
  return problem({ prompt: `이차방정식 ${eq}이 서로 다른 두 실근을 갖도록 하는 정수 k는 −10 ≤ k ≤ 10에서 모두 몇 개인가요?`, subtype: "disc-condition", html: "", answer: String(cnt), solution: `D/4 > 0은 k < ${Math.min(u, v)} 또는 k > ${Math.max(u, v)}이고 이 범위의 정수는 ${cnt}개`, family: "c4-disc-condition" });
}

// ════ 2단원 근과 계수와의 관계 ════
// 3. 근과 계수의 관계 — 값 구하기
function c4VietaBasic({ difficulty = 2 }) {
  const [al, be] = distinct(-6, 6), s = al + be, p = al * be, a = sample([1, 1, 2, 3]), b = -a * s, c = a * p;
  const f = quad(a, b, c);
  const kind = difficulty <= 1 ? "sq" : sample(["sq", "diff", "cube", "plus"]);
  if (kind === "sq") return problem({ prompt: `이차방정식 ${f} = 0의 두 근을 α, β라 할 때, α² + β²의 값을 구하세요.`, subtype: "vieta-basic", html: "", answer: String(al * al + be * be), solution: `α + β = ${s}, αβ = ${p}이므로 α² + β² = ${s}² − 2 × (${p}) = ${al * al + be * be}`, family: "c4-vieta-basic" });
  if (kind === "diff") return problem({ prompt: `이차방정식 ${f} = 0의 두 근을 α, β라 할 때, (α − β)²의 값을 구하세요.`, subtype: "vieta-basic", html: "", answer: String((al - be) ** 2), solution: `(α − β)² = (α + β)² − 4αβ = ${s * s} − 4 × (${p}) = ${(al - be) ** 2}`, family: "c4-vieta-basic" });
  if (kind === "cube") return problem({ prompt: `이차방정식 ${f} = 0의 두 근을 α, β라 할 때, α³ + β³의 값을 구하세요.`, subtype: "vieta-basic", html: "", answer: String(al ** 3 + be ** 3), solution: `α³ + β³ = (α + β)³ − 3αβ(α + β) = ${s ** 3} − 3 × (${p}) × (${s}) = ${al ** 3 + be ** 3}`, family: "c4-vieta-basic" });
  const m = nz(-3, 3); return problem({ prompt: `이차방정식 ${f} = 0의 두 근을 α, β라 할 때, (α ${sgn(m)})(β ${sgn(m)})의 값을 구하세요.`, subtype: "vieta-basic", html: "", answer: String((al + m) * (be + m)), solution: `(α ${sgn(m)})(β ${sgn(m)}) = αβ ${sgn(m)}(α + β) ${sgn(m * m)} = ${p} ${sgn(m * s)} ${sgn(m * m)} = ${(al + m) * (be + m)}`.replace(/\+ −/g, "− "), family: "c4-vieta-basic" });
}

// 4. 근이 주어진 이차방정식 만들기
function c4VietaMake({ difficulty = 2 }) {
  const [al, be] = distinct(-5, 5), m = nz(-3, 3), s = al + be, p = al * be;
  const P = -(s + 2 * m), Q = (al + m) * (be + m);
  const f = quad(1, -s, p);
  guard(Q, p + m * s + m * m, "vm");
  if (difficulty <= 1 || randomInt(0, 1) === 0) return problem({ prompt: `${f} = 0의 두 근을 α, β라 하자. α ${sgn(m)}, β ${sgn(m)}을 두 근으로 하고 x²의 계수가 1인 이차방정식을 x² + px + q = 0이라 할 때, p + q의 값을 구하세요.`.replace(/\+ −/g, "− "), subtype: "vieta-make", html: "", answer: String(P + Q), solution: `두 근의 합 = ${s + 2 * m}, 곱 = ${Q}이므로 p = ${P}, q = ${Q}`, family: "c4-vieta-make" });
  return problem({ prompt: `${f} = 0의 두 근을 α, β라 하자. 2α, 2β를 두 근으로 하고 x²의 계수가 1인 이차방정식을 x² + px + q = 0이라 할 때, p + q의 값을 구하세요.`.replace(/\+ −/g, "− "), subtype: "vieta-make", html: "", answer: String(-2 * s + 4 * p), solution: `두 근의 합 = ${2 * s}, 곱 = ${4 * p}이므로 p = ${-2 * s}, q = ${4 * p}`, family: "c4-vieta-make" });
}

// 5. 잘못 보고 푼 이차방정식
function c4VietaWrong({ difficulty = 2 }) {
  for (let tr = 0; tr < 200; tr += 1) {
    const [r1, r2] = distinct(-6, 8), c = r1 * r2, s = r1 + r2; if (!c) continue;
    const pairs = []; for (let u = -24; u <= 24; u += 1) if (u && c % u === 0) { const w = c / u; if (u <= w && u + w !== s) pairs.push([u, w]); }
    const v1 = r1 + nz(1, 3), v2 = s - v1; if (v1 * v2 === c) continue;
    if (!pairs.length) continue;
    const [u1, u2] = sample(pairs);
    const ask = sample(["big", "sum"]);
    const hi = Math.max(r1, r2);
    guard(u1 * u2, c, "gap"); guard(v1 + v2, s, "eul");
    return problem({ prompt: `이차방정식 x² + bx + c = 0을 푸는데, 갑은 b를 잘못 보고 풀어서 두 근 ${u1}, ${u2}를 얻었고, 을은 c를 잘못 보고 풀어서 두 근 ${v1}, ${v2}를 얻었습니다. 이 이차방정식의 바른 두 근 가운데 ${ask === "big" ? "큰 근" : "합"}을 구하세요.`, subtype: "vieta-wrong", html: "", answer: String(ask === "big" ? hi : s), solution: `b를 잘못 보아도 c는 바른 값이므로 c = ${c}, c를 잘못 보아도 b는 바른 값이므로 b = ${-s}이에요. x² ${sgn(-s)}x ${sgn(c)} = 0의 근은 ${Math.min(r1, r2)}, ${hi}`.replace(/\+ −/g, "− "), family: "c4-vieta-wrong" });
  }
  return c4VietaWrong({ difficulty });
}

// 6. 실수 조건
function c4RealCond({ difficulty = 2 }) {
  const a = nz(-5, 5), b = nz(-5, 5), kind = difficulty <= 1 ? "sum" : sample(["sum", "k", "prod"]);
  const e = `x² + y² ${sgn(-2 * a)}x ${sgn(-2 * b)}y`.replace(/\+ −/g, "− ");
  if (kind === "sum") return problem({ prompt: `실수 x, y가 ${e} ${sgn(a * a + b * b)} = 0을 만족할 때, x + y의 값을 구하세요.`.replace(/\+ −/g, "− "), subtype: "real-cond", html: "", answer: String(a + b), solution: `(x ${sgn(-a)})² + (y ${sgn(-b)})² = 0이므로 x = ${a}, y = ${b}`.replace(/\+ −/g, "− "), family: "c4-real-cond" });
  if (kind === "prod") return problem({ prompt: `실수 x, y가 ${e} ${sgn(a * a + b * b)} = 0을 만족할 때, xy의 값을 구하세요.`.replace(/\+ −/g, "− "), subtype: "real-cond", html: "", answer: String(a * b), solution: `(x ${sgn(-a)})² + (y ${sgn(-b)})² = 0이므로 x = ${a}, y = ${b}`.replace(/\+ −/g, "− "), family: "c4-real-cond" });
  const k = a * a + b * b; return problem({ prompt: `${e} + k = 0을 만족하는 실수 x, y가 존재하도록 하는 상수 k의 최댓값을 구하세요.`.replace(/\+ −/g, "− "), subtype: "real-cond", html: "", answer: String(k), solution: `(x ${sgn(-a)})² + (y ${sgn(-b)})² = ${a * a + b * b} − k ≥ 0이므로 k ≤ ${k}`.replace(/\+ −/g, "− "), family: "c4-real-cond" });
}

// 7. 두 직선을 나타내는 이차식
function c4TwoLines({ difficulty = 2 }) {
  let m1, m2, n1, n2; do { m1 = nz(-3, 3); m2 = nz(-3, 3); n1 = nz(-4, 4); n2 = nz(-4, 4); } while (m1 === m2 || n1 === n2);
  const A = m1 + m2, B = m1 * m2, C = n1 + n2, D = m1 * n2 + m2 * n1, k = n1 * n2;
  const ex = (x, y) => (x + m1 * y + n1) * (x + m2 * y + n2); const v = (x, y) => x * x + A * x * y + B * y * y + C * x + D * y + k;
  guard(ex(2, 3), v(2, 3), "tl"); guard(ex(-1, 4), v(-1, 4), "tl2");
  const t = (c, s) => (c === 0 ? "" : ` ${sgn(c)}${s}`);
  return problem({ prompt: `x, y에 관한 이차식 x²${t(A, "xy")}${t(B, "y²")}${t(C, "x")}${t(D, "y")} + k가 두 직선을 나타내도록 하는 상수 k의 값을 구하세요.`, subtype: "two-lines", html: "", answer: String(k), solution: `(x ${sgn(m1)}y ${sgn(n1)})(x ${sgn(m2)}y ${sgn(n2)})로 인수분해되어야 하므로 k = ${n1} × ${n2} = ${k}`.replace(/\+ −/g, "− "), family: "c4-two-lines" });
}

// ════ 3단원 이차함수와 그래프 ════
// 8. 포물선의 구조(축·꼭짓점·절편)
function c4ParabolaFeatures({ difficulty = 2 }) {
  const a = sample([1, 2, -1, -2]), [r1, r2] = distinct(-5, 5), kind = difficulty <= 1 ? "dist" : sample(["dist", "vertex", "yint"]);
  const b = -a * (r1 + r2), c = a * r1 * r2, f = quad(a, b, c), p = (r1 + r2) / 2, q = a * (p - r1) * (p - r2);
  if (kind === "dist") return problem({ prompt: `이차함수 y = ${f}의 그래프가 x축과 만나는 두 점 사이의 거리를 구하세요.`, subtype: "parabola-features", html: "", answer: String(Math.abs(r1 - r2)), solution: `y = ${a === 1 ? "" : `${a}`}(x ${sgn(-r1)})(x ${sgn(-r2)})이므로 x절편이 ${r1}, ${r2}`.replace(/\+ −/g, "− "), family: "c4-parabola-features" });
  if (kind === "yint") return problem({ prompt: `이차함수 y = ${f}의 그래프가 y축과 만나는 점의 y좌표를 구하세요.`, subtype: "parabola-features", html: "", answer: String(c), solution: `x = 0을 넣으면 y = ${c}`, family: "c4-parabola-features" });
  if (!Number.isInteger(p)) return c4ParabolaFeatures({ difficulty });
  return problem({ prompt: `이차함수 y = ${f}의 그래프의 꼭짓점의 y좌표를 구하세요.`, subtype: "parabola-features", html: "", answer: String(q), solution: `축 x = ${p}에서 y = ${a}(${p} ${sgn(-r1)})(${p} ${sgn(-r2)}) = ${q}`.replace(/\+ −/g, "− "), family: "c4-parabola-features" });
}

// 9. 이차함수의 이동·대칭
function c4ParabolaTransform({ difficulty = 2 }) {
  const a = nz(-3, 3), b = nz(-6, 6), c = nz(-6, 6), f = quad(a, b, c), kind = difficulty <= 1 ? "x" : sample(["x", "y", "o"]);
  const [ta, tb, tc, nm] = kind === "x" ? [-a, -b, -c, "x축"] : kind === "y" ? [a, -b, c, "y축"] : [-a, b, -c, "원점"];
  const g = (x) => ta * x * x + tb * x + tc, h = (x) => (kind === "x" ? -(a * x * x + b * x + c) : kind === "y" ? a * x * x + b * -x + c : -(a * x * x + b * -x + c));
  guard(g(2), h(2), "tr"); guard(g(-3), h(-3), "tr2");
  return problem({ prompt: `이차함수 y = ${f}의 그래프를 ${nm}에 대하여 대칭이동한 그래프의 식을 y = ax² + bx + c라 할 때, a + b + c의 값을 구하세요.`.replace("원점에 대하여", "원점에 대하여"), subtype: "parabola-transform", html: "", answer: String(ta + tb + tc), solution: `${nm} 대칭이동하면 y = ${quad(ta, tb, tc)}이므로 a + b + c = ${ta + tb + tc}`, family: "c4-parabola-transform" });
}

// ════ 4단원 최댓값과 최솟값 ════
// 10. 구간에서의 최대·최소
function c4QuadExtreme({ difficulty = 2 }) {
  const a = nz(-3, 3), p = nz(-3, 3), q = nz(-6, 6), m = p - randomInt(0, 4), n = p + randomInt(1, 4) , kind = sample(difficulty <= 1 ? ["max"] : ["max", "min"]);
  const f = (x) => a * (x - p) ** 2 + q; let hi = -Infinity, lo = Infinity; for (let x = m; x <= n; x += 1) { hi = Math.max(hi, f(x)); lo = Math.min(lo, f(x)); }
  const b = -2 * a * p, c = a * p * p + q;
  return problem({ prompt: `${m} ≤ x ≤ ${n}에서 이차함수 y = ${quad(a, b, c)}의 ${kind === "max" ? "최댓값" : "최솟값"}을 구하세요.`, subtype: "quad-extreme", html: "", answer: String(kind === "max" ? hi : lo), solution: `y = ${a}(x ${sgn(-p)})² ${sgn(q)}의 축 x = ${p}${m <= p && p <= n ? "가 구간에 들어 있으므로 꼭짓점과 양 끝 값을 비교해요" : "이 구간 밖이므로 양 끝 값을 비교해요"}.`.replace(/\+ −/g, "− "), family: "c4-quad-extreme" });
}

// 11. 여러 문자의 이차식의 최솟값
function c4MultiVarMin({ difficulty = 2 }) {
  const A = sample([1, 1, 2]), B = sample([1, 2, 3]), u = nz(-4, 4), v = nz(-4, 4), c = A * u * u + B * v * v + randomInt(-3, 9);
  const val = (x, y) => A * x * x + B * y * y - 2 * A * u * x - 2 * B * v * y + c, min = c - A * u * u - B * v * v;
  guard(val(u, v), min, "mv"); for (let i = 0; i < 20; i += 1) if (val(u + randomInt(-3, 3), v + randomInt(-3, 3)) < min) throw new Error("c4a4 검산 실패(mv-min)");
  const e = `${lead(A, "x²")} ${B === 1 ? "+ y²" : `+ ${B}y²`} ${sgn(-2 * A * u)}x ${sgn(-2 * B * v)}y ${sgn(c)}`.replace(/\+ −/g, "− ");
  return problem({ prompt: `실수 x, y에 대하여 ${e}의 최솟값을 구하세요.`, subtype: "multi-var-min", html: "", answer: String(min), solution: `${A === 1 ? "" : `${A}`}(x ${sgn(-u)})² + ${B === 1 ? "" : `${B}`}(y ${sgn(-v)})² ${sgn(min)}으로 고치면 최솟값은 ${min}`.replace(/\+ −/g, "− "), family: "c4-multi-var-min" });
}

// 12. 판별식을 이용한 최대·최소
function c4DiscExtreme({ difficulty = 2 }) {
  const [da, b, h] = sample([[3, 4, 5], [4, 3, 5], [5, 12, 13], [-3, 4, 5], [-4, 3, 5]]);
  let a, cc; for (let tr = 0; tr < 50; tr += 1) { cc = randomInt(-4, 4); a = cc + da; if ((a + cc + h) % 2 === 0 && a !== 0 && cc !== 0) break; }
  if ((a + cc + h) % 2 || a === 0 || cc === 0) return c4DiscExtreme({ difficulty });
  const ymax = (a + cc + h) / 2; const f = (x) => (a * x * x + b * x + cc) / (x * x + 1); let best = -Infinity; for (let x = -40; x <= 40; x += 0.01) best = Math.max(best, f(x));
  guard(Math.round(best * 1e3) / 1e3, ymax, "dx");
  return problem({ prompt: `실수 x에 대하여 y = (${quad(a, b, cc)}) ÷ (x² + 1)의 최댓값을 구하세요. (힌트: (y ${sgn(-a)})x² ${sgn(-b)}x + (y ${sgn(-cc)}) = 0이 실근을 가져요)`.replace(/\+ −/g, "− "), subtype: "disc-extreme", html: "", answer: String(ymax), solution: `x에 관한 이차방정식 (y − ${a})x² ${sgn(-b)}x + (y ${sgn(-cc)}) = 0의 D ≥ 0을 풀면 y의 범위의 오른쪽 끝이 ${ymax}`.replace(/\+ −/g, "− "), family: "c4-disc-extreme" });
}

// 13. 산술평균과 기하평균
function c4Amgm({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "inv" : sample(["inv", "rect", "prod"]);
  if (kind === "inv") { const m = randomInt(2, 7), k = m * m; let best = Infinity; for (let x = 0.5; x <= 40; x += 0.01) best = Math.min(best, x + k / x); guard(Math.round(best * 1e3) / 1e3, 2 * m, "inv"); return problem({ prompt: `x > 0일 때, x + ${k}/x의 최솟값을 구하세요.`, subtype: "amgm", html: "", answer: String(2 * m), solution: `x + ${k}/x ≥ 2√(x × ${k}/x) = 2 × ${m} = ${2 * m} (등호는 x = ${m})`, family: "c4-amgm" }); }
  if (kind === "rect") { const half = randomInt(3, 16) * 2, area = (half / 2) ** 2; return problem({ prompt: `둘레가 ${2 * half}인 직사각형의 넓이의 최댓값을 구하세요.`, subtype: "amgm", html: "", answer: String(area), solution: `가로 + 세로 = ${half}이므로 곱의 최댓값은 가로 = 세로 = ${half / 2}일 때 ${area}`, family: "c4-amgm" }); }
  const s = randomInt(2, 12) * 2, v = (s / 2) ** 2; return problem({ prompt: `양수 x, y가 x + y = ${s}를 만족할 때, xy의 최댓값을 구하세요.`, subtype: "amgm", html: "", answer: String(v), solution: `x + y ≥ 2√(xy)에서 √(xy) ≤ ${s / 2}이므로 xy의 최댓값은 ${v}`, family: "c4-amgm" });
}

export const COURSE4_A4_GENERATORS = Object.freeze({ c4QuadSolve, c4DiscCondition, c4VietaBasic, c4VietaMake, c4VietaWrong, c4RealCond, c4TwoLines, c4ParabolaFeatures, c4ParabolaTransform, c4QuadExtreme, c4MultiVarMin, c4DiscExtreme, c4Amgm });
export const COURSE4_A4_TYPE_ROWS = [
  ["c4-a4-quad-solve", "number", "이차방정식과 판별식", "이차방정식 풀기", "c4QuadSolve"],
  ["c4-disc-condition", "number", "이차방정식과 판별식", "판별식과 문자 조건", "c4DiscCondition"],
  ["c4-vieta-basic", "number", "근과 계수와의 관계", "근과 계수의 관계 — 값 구하기", "c4VietaBasic"],
  ["c4-vieta-make", "number", "근과 계수와의 관계", "주어진 근으로 이차방정식 만들기", "c4VietaMake"],
  ["c4-vieta-wrong", "number", "근과 계수와의 관계", "잘못 보고 푼 이차방정식", "c4VietaWrong"],
  ["c4-real-cond", "number", "근과 계수와의 관계", "실수 조건", "c4RealCond"],
  ["c4-two-lines", "number", "근과 계수와의 관계", "두 직선을 나타내는 이차식", "c4TwoLines"],
  ["c4-parabola-features", "number", "이차함수와 그래프", "포물선의 절편·꼭짓점", "c4ParabolaFeatures"],
  ["c4-parabola-transform", "number", "이차함수와 그래프", "이차함수의 대칭이동", "c4ParabolaTransform"],
  ["c4-quad-extreme", "number", "최댓값과 최솟값", "구간에서의 최대·최소", "c4QuadExtreme"],
  ["c4-multi-var-min", "number", "최댓값과 최솟값", "두 문자 이차식의 최솟값", "c4MultiVarMin"],
  ["c4-disc-extreme", "number", "최댓값과 최솟값", "판별식으로 구하는 최댓값", "c4DiscExtreme"],
  ["c4-amgm", "number", "최댓값과 최솟값", "산술평균과 기하평균", "c4Amgm"]
];
export const COURSE4_A4_GUIDES = Object.freeze({
  "c4-a4-quad-solve": "인수분해가 되면 두 근을 바로 읽고, 안 되면 완전제곱식이나 근의 공식을 쓴다.",
  "c4-disc-condition": "D = b² − 4ac (일차항 계수가 짝수이면 D/4) — 중근이면 D = 0, 서로 다른 두 실근이면 D > 0.",
  "c4-vieta-basic": "두 근의 합 −b/a, 곱 c/a로 α² + β² = (α + β)² − 2αβ 등을 계산한다.",
  "c4-vieta-make": "새 두 근의 합과 곱을 먼저 구하고 x² − (합)x + (곱) = 0에 대입한다.",
  "c4-vieta-wrong": "b를 잘못 봐도 c는 바르고, c를 잘못 봐도 b는 바르다.",
  "c4-real-cond": "(실수)² + (실수)² = 0이면 두 실수가 모두 0이다.",
  "c4-two-lines": "한 문자에 관해 이차식으로 보고 판별식이 완전제곱식이 되게 한다.",
  "c4-parabola-features": "x절편은 y = 0의 해, y절편은 x = 0일 때 값, 꼭짓점은 축에서의 값.",
  "c4-parabola-transform": "x축 대칭은 y → −y, y축 대칭은 x → −x, 원점 대칭은 둘 다.",
  "c4-quad-extreme": "축이 구간에 들어 있으면 꼭짓점과 양 끝 값을, 아니면 양 끝 값만 비교한다.",
  "c4-multi-var-min": "각 문자의 완전제곱식으로 고쳐 (실수)² ≥ 0을 이용한다.",
  "c4-disc-extreme": "y를 상수로 보고 x에 관한 이차방정식으로 정리해 D ≥ 0에서 y의 범위를 구한다.",
  "c4-amgm": "a, b > 0일 때 a + b ≥ 2√(ab), 등호는 a = b. 곱이 일정하면 합의 최솟값, 합이 일정하면 곱의 최댓값."
});
