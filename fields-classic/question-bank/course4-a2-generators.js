// 4과정 A2 「부등식과 방정식의 활용」 교재(N20 신판) 유사문제 생성기. 약속은 4과정 A1 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다(교재 문항·수·문장을 옮기지 않는다). 모든 답은 식을 따로 다시 계산해(검산) 어긋나면 던진다.
// 단원: 1 부등식과 해석기하 · 2 부등식의 활용 · 3 농도와 비율 · 4 평균속력과 상대속도
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, problem as rawProblem } from "./course3-kit.js?v=20261129i";

const tidy = (t) => String(t).replace(/([+−]) 1([xyz])/g, "$1 $2").replace(/(^|[ (,=])-(\d)/g, "$1−$2").replace(/(^|[ (,=])-([xyz])/g, "$1−$2");
const problem = (o) => rawProblem({ ...o, prompt: tidy(o.prompt), solution: tidy(o.solution), answer: tidy(o.answer) });
const guard = (v, w, what) => { if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) throw new Error(`c4a2 검산 실패(${what}): ${v} ≠ ${w}`); };
const fr = (n, d) => { const g = gcd(Math.abs(n), Math.abs(d)) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : `${n}/${d}`; };
const sgn = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);
const lead = (v, s = "x") => (v === 1 ? s : v === -1 ? `−${s}` : `${v}${s}`);
const nz = (lo, hi) => { let v = 0; while (!v) v = randomInt(lo, hi); return v; };

// ════ 1단원 부등식과 해석기하 ════
// 1. 절댓값이 있는 부등식
function c4AbsInequality({ difficulty = 2 }) {
  const a = randomInt(1, 4), c = randomInt(-4, 4), w = randomInt(2, 7), b = a * c, k = a * w;
  const kind = difficulty <= 1 ? "width" : sample(["width", "mid", "count", "ab"]);
  const form = `|${lead(a)} ${sgn(-b)}| < ${k}`.replace("|x − 0|", "|x|");
  const lo = c - w, hi = c + w;
  if (kind === "width") return problem({ prompt: `부등식 ${form}의 해가 m < x < n일 때, n − m의 값을 구하세요.`, subtype: "abs-inequality", html: "", answer: String(2 * w), solution: `−${k} < ${lead(a)} ${sgn(-b)} < ${k}에서 ${-k + b} < ${lead(a)} < ${k + b}이므로 ${lo} < x < ${hi}입니다. n − m = ${hi} − (${lo}) = ${2 * w}입니다.`, family: "absineq-width" });
  if (kind === "mid") return problem({ prompt: `부등식 ${form}의 해가 m < x < n일 때, m + n의 값을 구하세요.`, subtype: "abs-inequality", html: "", answer: String(2 * c), solution: `${lo} < x < ${hi}이므로 m + n = ${lo} + (${hi}) = ${2 * c}입니다. (해의 가운데는 ${c})`, family: "absineq-mid" });
  if (kind === "count") return problem({ prompt: `부등식 |x ${sgn(-c)}| < ${w}를 만족하는 정수 x는 모두 몇 개인가요?`.replace("|x − 0|", "|x|"), subtype: "abs-inequality", html: "", answer: String(2 * w - 1), solution: `${-w} < x ${sgn(-c)} < ${w}이므로 ${lo} < x < ${hi}입니다. 정수는 ${lo + 1}부터 ${hi - 1}까지 ${2 * w - 1}개입니다.`, family: "absineq-count" });
  return problem({ prompt: `부등식 |x − p| < q의 해가 ${lo} < x < ${hi}일 때, p + q의 값을 구하세요. (q > 0)`, subtype: "abs-inequality", html: "", answer: String(c + w), solution: `p는 해의 가운데이므로 p = (${lo} + ${hi}) ÷ 2 = ${c}이고 q는 해의 폭의 반이므로 q = (${hi} − (${lo})) ÷ 2 = ${w}입니다. p + q = ${c + w}입니다.`, family: "absineq-pq" });
}

// 2. 부등식의 성질 — 범위의 계산
function c4IneqProperty({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "single" : sample(["single", "two", "two"]);
  const p = randomInt(-5, 2), q = p + randomInt(2, 6);
  if (kind === "single") { const m = nz(-4, 4), n = randomInt(-6, 6), vals = [m * p + n, m * q + n]; return problem({ prompt: `${p} ≤ x ≤ ${q}일 때, ${lead(m)} ${sgn(n)}의 최댓값을 구하세요.`, subtype: "inequality-property", html: "", answer: String(Math.max(...vals)), solution: `부등식의 양변에 ${m}를 곱하고 ${n}을 더합니다. ${m < 0 ? "음수를 곱하면 부등호의 방향이 바뀝니다. " : ""}양 끝의 값은 ${vals[0]}, ${vals[1]}이므로 최댓값은 ${Math.max(...vals)}입니다.`, family: "ineqprop-single" }); }
  const r = randomInt(-4, 3), s = r + randomInt(2, 6), m = nz(-3, 3), n = nz(-3, 3);
  let best = -Infinity; for (const x of [p, q]) for (const y of [r, s]) best = Math.max(best, m * x + n * y);
  return problem({ prompt: `${p} ≤ x ≤ ${q}, ${r} ≤ y ≤ ${s}일 때, ${lead(m)} ${sgn(n)}y의 최댓값을 구하세요.`, subtype: "inequality-property", html: "", answer: String(best), solution: `${lead(m)}은 ${m > 0 ? "x가 클수록" : "x가 작을수록"}, ${n > 0 ? "" : "−"}${Math.abs(n)}y는 ${n > 0 ? "y가 클수록" : "y가 작을수록"} 커집니다. x = ${m > 0 ? q : p}, y = ${n > 0 ? s : r}을 넣으면 최댓값은 ${best}입니다.`.replace(/−1y/g, "−y"), family: "ineqprop-two" });
}

// 3. 문자계수가 있는 부등식
function c4LiteralIneq({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "count" : sample(["count", "a", "bound"]);
  if (kind === "count") { const a = randomInt(2, 7), c = a * randomInt(2, 6) + randomInt(0, a - 1); return problem({ prompt: `부등식 ${lead(a)} ≤ ${c}를 만족하는 자연수 x는 모두 몇 개인가요?`, subtype: "literal-inequality", html: "", answer: String(Math.floor(c / a)), solution: `x ≤ ${fr(c, a)}이므로 자연수는 1부터 ${Math.floor(c / a)}까지 ${Math.floor(c / a)}개입니다.`, family: "literal-count" }); }
  if (kind === "a") { const s = randomInt(1, 5), t = nz(-4, 4) * 2, m = nz(-4, 4); if (t % m) return c4LiteralIneq({ difficulty }); const d = t / m; if (d === 0) return c4LiteralIneq({ difficulty }); const aa = s + d; const sign = d < 0 ? "<" : ">"; return problem({ prompt: `x에 대한 부등식 (a ${sgn(-s)})x > ${t}의 해가 x ${sign} ${m}일 때, a의 값을 구하세요.`, subtype: "literal-inequality", html: "", answer: String(aa), solution: `해의 부등호가 ${d < 0 ? "바뀌었으므로 a − " + s + " < 0이고" : "그대로이므로 a − " + s + " > 0이고"} x ${sign} ${t}/(a − ${s})입니다. ${t}/(a − ${s}) = ${m}에서 a − ${s} = ${d}이므로 a = ${aa}입니다.`, family: "literal-a" }); }
  for (let tr = 0; tr < 100; tr += 1) { const a = randomInt(1, 6), c = randomInt(a + 1, a + 6), b = randomInt(-8, 8), d = randomInt(-8, 8), diff = c - a, num = d - b; if (num % diff) continue; return problem({ prompt: `부등식 ${lead(a)} ${sgn(b)} < ${lead(c)} ${sgn(d)}의 해가 x > k일 때, k의 값을 구하세요.`, subtype: "literal-inequality", html: "", answer: String(-num / diff), solution: `${lead(a)} − ${lead(c)} < ${d} − (${b})에서 ${-diff}x < ${num}입니다. 양변을 음수 ${-diff}로 나누므로 부등호가 바뀌어 x > ${-num / diff}입니다.`, family: "literal-bound" }); }
  return c4LiteralIneq({ difficulty: 1 });
}

// ════ 2단원 부등식의 활용 ════
// 1. 농도 — 소금물의 섞기·증발·소금 넣기
const EVAP = [[20, 25, 100], [10, 25, 200], [20, 40, 200], [10, 20, 100], [8, 10, 250], [12, 20, 250], [6, 12, 200]];   // [농도 a, 농도 b, 소금의 g × 다 …] → 소금 s g
function c4Concentration({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "mix" : sample(["mix", "evap", "salt", "mix"]);
  if (kind === "mix") { const x = randomInt(2, 8) * 100, y = randomInt(1, 6) * 100, a = randomInt(2, 8), b = randomInt(9, 20); const num = x * a + y * b, den = x + y; return problem({ prompt: `${a}%의 소금물 ${x} g과 ${b}%의 소금물 ${y} g을 섞었습니다. 섞은 소금물의 농도는 몇 %인가요?`, subtype: "concentration", html: "", answer: fr(num, den), solution: `소금의 양은 ${x} × ${a}/100 + ${y} × ${b}/100 = ${num / 100} g이고 소금물의 양은 ${den} g입니다. 농도 = ${num / 100} ÷ ${den} × 100 = ${fr(num, den)}(%)입니다.`, family: "conc-mix" }); }
  if (kind === "evap") { const [a, b, W] = sample([[10, 20, 200], [20, 25, 500], [10, 25, 300], [8, 10, 500], [12, 15, 400], [6, 8, 400]]); const salt = W * a / 100, W2 = salt * 100 / b; if (W2 !== Math.floor(W2)) return c4Concentration({ difficulty }); guard(salt / W2 * 100, b, "증발"); return problem({ prompt: `${a}%의 소금물 ${W} g에서 물을 증발시켜 ${b}%의 소금물을 만들려고 합니다. 증발시켜야 하는 물은 몇 g인가요?`, subtype: "concentration", html: "", answer: String(W - W2), solution: `소금의 양은 ${W} × ${a}/100 = ${salt} g이고 그대로입니다. 농도 ${b}%가 되려면 소금물이 ${salt} ÷ ${b / 100} = ${W2} g이어야 하므로 물 ${W - W2} g을 증발시킵니다.`, family: "conc-evap" }); }
  for (let t = 0; t < 100; t += 1) { const W = randomInt(1, 6) * 100, a = randomInt(2, 15), b = randomInt(a + 1, 40), x = W * (b - a) / (100 - b); if (x !== Math.floor(x)) continue; return problem({ prompt: `${a}%의 소금물 ${W} g에 소금을 더 넣어 ${b}%의 소금물을 만들려고 합니다. 더 넣어야 하는 소금은 몇 g인가요?`, subtype: "concentration", html: "", answer: String(x), solution: `소금은 ${W} × ${a}/100 = ${W * a / 100} g이고 x g을 더 넣으면 (${W * a / 100} + x) ÷ (${W} + x) = ${b}/100입니다. 풀면 x = ${x}입니다.`, family: "conc-salt" }); }
  return c4Concentration({ difficulty: 1 });
}

// 2. 원가·정가·할인
function c4Discount({ difficulty = 2 }) {
  const cost = randomInt(2, 20) * 1000, p = sample([10, 20, 30, 40, 50]), list = cost * (100 + p) / 100, kind = difficulty <= 1 ? "profit" : sample(["profit", "rate", "profit"]);
  if (kind === "profit") { const d = randomInt(1, 8) * 100; if (d >= list - cost) return c4Discount({ difficulty }); return problem({ prompt: `원가가 ${cost}원인 물건에 ${p}%의 이익을 붙여 정가를 정했습니다. 이 물건을 정가에서 ${d}원 할인하여 팔았을 때의 이익은 몇 원인가요?`, subtype: "discount", html: "", answer: String(list - d - cost), solution: `정가 = ${cost} × (1 + ${p}/100) = ${list}원이고, 판매 가격은 ${list} − ${d} = ${list - d}원입니다. 이익 = ${list - d} − ${cost} = ${list - d - cost}원입니다.`, family: "discount-profit" }); }
  const q = sample([5, 8, 10, 15, 20]), sale = cost * (100 + q) / 100, d = list - sale;
  if (sale !== Math.floor(sale) || d <= 0 || q >= p) return c4Discount({ difficulty });
  return problem({ prompt: `원가가 ${cost}원인 물건에 ${p}%의 이익을 붙여 정가를 정했습니다. 정가에서 몇 원을 할인하여 팔았더니 원가의 ${q}%의 이익이 생겼습니다. 할인한 금액은 몇 원인가요?`, subtype: "discount", html: "", answer: String(d), solution: `정가는 ${list}원이고 판매 가격은 ${cost} × (1 + ${q}/100) = ${sale}원입니다. 할인한 금액 = ${list} − ${sale} = ${d}원입니다.`, family: "discount-rate" });
}

// 3. 사람 수와 의자 수
function c4ChairIneq({ difficulty = 2 }) {
  for (let t = 0; t < 100; t += 1) {
    const n = randomInt(5, 30), r = randomInt(1, 12), tt = randomInt(1, 6), per = sample([[4, 6], [5, 7], [3, 5]]), [u, v] = per;
    // p = u n + r = v (n − 1) + tt  →  (v − u) n = v + r − tt
    const num = v + r - tt; if (num % (v - u)) continue; const nn = num / (v - u); if (nn < 3) continue;
    const people = u * nn + r; guard(people, v * (nn - 1) + tt, "의자");
    return problem({ prompt: `학생들이 긴 의자에 앉는데, ${u}명씩 앉으면 ${r}명이 앉지 못하고, ${v}명씩 앉으면 마지막 의자에는 ${tt}명이 앉고 다른 의자는 모두 가득 찹니다. 학생은 모두 몇 명인가요?`, subtype: "chair-inequality", html: "", answer: String(people), solution: `의자 수를 n이라 하면 학생 수는 ${u}n + ${r}이고 ${v}(n − 1) + ${tt}입니다. ${u}n + ${r} = ${v}(n − 1) + ${tt}에서 n = ${nn}이므로 학생은 ${u} × ${nn} + ${r} = ${people}명입니다.`, family: "chair-count" });
  }
  return c4ChairIneq({ difficulty });
}

// 4. 평균속력
function c4AvgSpeed({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "avg" : sample(["avg", "dist", "avg"]);
  for (let t = 0; t < 100; t += 1) {
    const v1 = randomInt(2, 12), v2 = randomInt(2, 12); if (v1 === v2) continue;
    if (kind === "avg") return problem({ prompt: `집에서 학교까지 갈 때는 시속 ${v1} km로, 올 때는 같은 길을 시속 ${v2} km로 왔습니다. 왕복의 평균 속력은 시속 몇 km인가요?`, subtype: "average-speed", html: "", answer: fr(2 * v1 * v2, v1 + v2), solution: `편도 거리를 d라 하면 갈 때 d/${v1}시간, 올 때 d/${v2}시간 걸립니다. 평균 속력 = 2d ÷ (d/${v1} + d/${v2}) = 2 × ${v1} × ${v2} ÷ (${v1} + ${v2}) = ${fr(2 * v1 * v2, v1 + v2)}(km/시)입니다.`, family: "avgspeed-avg" });
    const T = randomInt(1, 6), unit = v1 + v2; const d = T * v1 * v2 / unit; if (d !== Math.floor(d)) continue;
    return problem({ prompt: `집에서 학교까지 갈 때는 시속 ${v1} km로, 올 때는 같은 길을 시속 ${v2} km로 왔더니 왕복에 모두 ${T}시간이 걸렸습니다. 집에서 학교까지의 거리는 몇 km인가요?`, subtype: "average-speed", html: "", answer: String(d), solution: `거리를 d km라 하면 d/${v1} + d/${v2} = ${T}입니다. 양변에 ${v1 * v2}를 곱하면 ${v2}d + ${v1}d = ${T * v1 * v2}이므로 d = ${d}(km)입니다.`, family: "avgspeed-dist" });
  }
  return c4AvgSpeed({ difficulty: 1 });
}

// ════ 3단원 농도와 비율 ════
// 1. 비중과 합금
function c4Alloy({ difficulty = 2 }) {
  const p = randomInt(1, 6), q = randomInt(1, 6), x = 19 * p, y = 10 * q, W = x + y, L = p + q;
  guard(x / 19 + y / 10, L, "비중");
  return problem({ prompt: `금과 은으로 만든 합금의 무게가 공기 중에서 ${W} g입니다. 물속에서 금은 무게의 1/19이, 은은 무게의 1/10이 가벼워지고, 이 합금은 물속에서 ${L} g이 가벼워졌습니다. 합금 속 금의 무게는 몇 g인가요?`, subtype: "alloy", html: "", answer: String(x), solution: `금의 무게를 x g, 은의 무게를 y g이라 하면 x + y = ${W}, x/19 + y/10 = ${L}입니다. 둘째 식에 190을 곱하면 10x + 19y = ${190 * L}이고 첫째 식의 10배 10x + 10y = ${10 * W}를 빼면 9y = ${190 * L - 10 * W}이므로 y = ${y}, x = ${x}입니다.`, family: "alloy-gold" });
}

// 2. 학생 수와 평균
function c4MeanCount({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "combine" : sample(["combine", "find", "combine"]);
  const n = randomInt(10, 30), m = randomInt(10, 30), a = randomInt(50, 90), b = randomInt(50, 90);
  if (kind === "combine") return problem({ prompt: `A반 ${n}명의 수학 평균이 ${a}점이고 B반 ${m}명의 수학 평균이 ${b}점입니다. 두 반 전체 학생의 평균은 몇 점인가요?`, subtype: "mean-count", html: "", answer: fr(n * a + m * b, n + m), solution: `두 반 점수의 총합은 ${n} × ${a} + ${m} × ${b} = ${n * a + m * b}이고 학생 수는 ${n + m}명입니다. 평균 = ${n * a + m * b} ÷ ${n + m} = ${fr(n * a + m * b, n + m)}(점)입니다.`, family: "mean-combine" });
  for (let t = 0; t < 100; t += 1) { const nn = randomInt(10, 30), aa = randomInt(50, 90), mm = randomInt(5, 30), bb = randomInt(50, 90); const tot = fr(nn * aa + mm * bb, nn + mm); if (tot.includes("/")) continue; const T = Number(tot); return problem({ prompt: `A반 ${nn}명의 평균이 ${aa}점입니다. B반의 평균이 ${bb}점이고 두 반 전체의 평균이 ${T}점일 때, B반 학생은 몇 명인가요?`, subtype: "mean-count", html: "", answer: String(mm), solution: `B반 학생을 x명이라 하면 (${nn} × ${aa} + ${bb}x) ÷ (${nn} + x) = ${T}입니다. 풀면 x = ${mm}입니다.`, family: "mean-find" }); }
  return c4MeanCount({ difficulty: 1 });
}

// 3. 같은 양을 퍼내어 섞기
function c4SaltSwap({ difficulty = 2 }) {
  for (let t = 0; t < 50; t += 1) {
    const u = randomInt(1, 5), v = randomInt(1, 5); if (u === v || gcd(u, v) !== 1) continue;
    const tt = randomInt(1, 4), g = (u + v) * tt, wa = u * g, wb = v * g, x = wa * wb / (wa + wb);
    const a = randomInt(5, 12), b = randomInt(13, 25);
    const fa = (wa - x) * a / 100 + x * b / 100, fb = (wb - x) * b / 100 + x * a / 100;
    guard(fa / wa, fb / wb, "같은 농도");
    return problem({ prompt: `${a}%의 소금물 ${wa} g이 든 그릇 A와 ${b}%의 소금물 ${wb} g이 든 그릇 B가 있습니다. 두 그릇에서 같은 양의 소금물을 퍼내어 서로 바꾸어 넣었더니 두 그릇의 농도가 같아졌습니다. 퍼낸 소금물의 양은 몇 g인가요?`, subtype: "salt-swap", html: "", answer: String(x), solution: `퍼낸 양을 x g이라 하면 바꾼 뒤 두 그릇의 농도가 같으려면 두 그릇에 든 소금의 비가 소금물의 양의 비와 같아야 합니다. 이를 식으로 세우면 x = ${wa} × ${wb} ÷ (${wa} + ${wb}) = ${x}(g)입니다. (농도와 상관없습니다)`, family: "salt-swap" });
  }
  return c4SaltSwap({ difficulty });
}

// ════ 4단원 평균속력과 상대속도 ════
// 1. 상대속도 — 만나기, 따라잡기, 강물, 기차
function c4RelSpeed({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "meet" : sample(["meet", "chase", "river", "train"]);
  if (kind === "meet") { const a = randomInt(2, 8), b = randomInt(2, 8), T = randomInt(2, 9); return problem({ prompt: `${(a + b) * T} km 떨어진 두 지점에서 두 사람이 서로 마주 보고 동시에 출발합니다. 각각 시속 ${a} km, 시속 ${b} km로 갈 때 두 사람은 몇 시간 뒤에 만나나요?`, subtype: "relative-speed", html: "", answer: String(T), solution: `마주 보고 가면 1시간에 ${a} + ${b} = ${a + b} km씩 가까워집니다. ${(a + b) * T} ÷ ${a + b} = ${T}(시간)입니다.`, family: "rel-meet" }); }
  if (kind === "chase") { const a = randomInt(2, 6), d = randomInt(1, 5), b = a + d, T = randomInt(2, 8); return problem({ prompt: `시속 ${a} km로 먼저 출발한 사람을 ${T * d} km 뒤에서 시속 ${b} km로 같은 방향으로 따라갑니다. 몇 시간 뒤에 따라잡나요?`, subtype: "relative-speed", html: "", answer: String(T), solution: `같은 방향으로 가면 1시간에 ${b} − ${a} = ${d} km씩 가까워집니다. ${T * d} ÷ ${d} = ${T}(시간)입니다.`, family: "rel-chase" }); }
  if (kind === "river") { for (let t = 0; t < 100; t += 1) { const v = randomInt(5, 14), c = randomInt(1, v - 2), D = (v - c) * (v + c) * randomInt(1, 2); const t1 = D / (v - c), t2 = D / (v + c); if (!Number.isInteger(t1) || !Number.isInteger(t2)) continue; return problem({ prompt: `강의 두 지점 사이 ${D} km를 배가 거슬러 올라갈 때는 ${t1}시간, 내려올 때는 ${t2}시간이 걸렸습니다. 강물의 속력은 시속 몇 km인가요?`, subtype: "relative-speed", html: "", answer: String(c), solution: `올라갈 때의 속력은 ${D} ÷ ${t1} = ${D / t1}, 내려올 때의 속력은 ${D} ÷ ${t2} = ${D / t2}입니다. 배의 속력 v, 강물의 속력 c에서 v − c = ${D / t1}, v + c = ${D / t2}이므로 c = (${D / t2} − ${D / t1}) ÷ 2 = ${c}입니다.`, family: "rel-river" }); } }
  const l1 = randomInt(1, 5) * 50, l2 = randomInt(1, 5) * 50, v1 = randomInt(10, 20), v2 = randomInt(10, 20), T = (l1 + l2) / (v1 + v2);
  if (!Number.isInteger(T)) return c4RelSpeed({ difficulty });
  return problem({ prompt: `길이가 ${l1} m인 기차와 길이가 ${l2} m인 기차가 서로 마주 보고 달립니다. 속력은 각각 초속 ${v1} m, 초속 ${v2} m입니다. 두 기차의 앞머리가 만나는 순간부터 뒤꼬리가 서로 완전히 지나칠 때까지 몇 초가 걸리나요?`, subtype: "relative-speed", html: "", answer: String(T), solution: `마주 보고 달리면 1초에 ${v1} + ${v2} = ${v1 + v2} m씩 가까워지고 지나쳐야 하는 길이는 ${l1} + ${l2} = ${l1 + l2} m입니다. ${l1 + l2} ÷ ${v1 + v2} = ${T}(초)입니다.`, family: "rel-train" });
}

// 2. 호수 둘레를 도는 두 사람
function c4Meeting({ difficulty = 2 }) {
  const a = randomInt(40, 90), b = randomInt(20, a - 10), kind = difficulty <= 1 ? "opp" : sample(["opp", "same"]);
  if (kind === "opp") { const T = randomInt(3, 12), L = (a + b) * T; return problem({ prompt: `둘레가 ${L} m인 호수의 한 지점에서 두 사람이 서로 반대 방향으로 동시에 출발했습니다. 분속 ${a} m, 분속 ${b} m로 걸을 때 처음 만나는 것은 출발한 지 몇 분 뒤인가요?`, subtype: "meeting", html: "", answer: String(T), solution: `반대 방향으로 가면 1분에 ${a} + ${b} = ${a + b} m씩 가까워지고, 합쳐서 호수 한 바퀴를 돌 때 만납니다. ${L} ÷ ${a + b} = ${T}(분)입니다.`, family: "meeting-opp" }); }
  const T = randomInt(3, 12), L = (a - b) * T;
  return problem({ prompt: `둘레가 ${L} m인 호수의 한 지점에서 두 사람이 같은 방향으로 동시에 출발했습니다. 분속 ${a} m, 분속 ${b} m로 걸을 때 빠른 사람이 느린 사람을 처음 따라잡는 것은 몇 분 뒤인가요?`, subtype: "meeting", html: "", answer: String(T), solution: `같은 방향으로 가면 1분에 ${a} − ${b} = ${a - b} m씩 차이가 나고, 한 바퀴 차이가 날 때 따라잡습니다. ${L} ÷ ${a - b} = ${T}(분)입니다.`, family: "meeting-same" });
}

// 3. 뉴턴산(풀이 자라는 목장)
function c4Newton({ difficulty = 2 }) {
  for (let t = 0; t < 300; t += 1) {
    const r = randomInt(1, 4), e1 = randomInt(1, 4), e2 = randomInt(1, 4), e3 = randomInt(1, 6);
    const n1 = r + e1, n2 = r + e2, n3 = r + e3;
    if (n1 === n2) continue;
    const a = e1 * e2 * e3 * randomInt(1, 2), d1 = a / e1, d2 = a / e2, d3 = a / e3;
    if (![d1, d2, d3].every(Number.isInteger) || d1 === d2) continue;
    guard(a + r * d1, n1 * d1, "뉴턴산"); guard(a + r * d2, n2 * d2, "뉴턴산 2");
    return problem({ prompt: `풀이 일정한 속도로 자라는 목장이 있습니다. 소 ${n1}마리를 풀어 놓으면 ${d1}일 만에, 소 ${n2}마리를 풀어 놓으면 ${d2}일 만에 풀을 다 먹습니다. 소 ${n3}마리를 풀어 놓으면 몇 일 만에 풀을 다 먹나요? (소 한 마리가 하루에 먹는 풀의 양은 일정합니다)`, subtype: "newton", html: "", answer: String(d3), solution: `처음 풀의 양을 a, 하루에 자라는 양을 r, 소 한 마리가 하루에 먹는 양을 1로 놓습니다. a + ${d1}r = ${n1 * d1}, a + ${d2}r = ${n2 * d2}를 빼면 r = ${r}이고 a = ${a}입니다. 소 ${n3}마리는 하루에 ${n3 - r}만큼 줄이므로 ${a} ÷ ${n3 - r} = ${d3}(일)입니다.`, family: "newton" });
  }
  return c4Newton({ difficulty });
}

export const COURSE4_A2_GENERATORS = plainText({
  c4AbsInequality, c4IneqProperty, c4LiteralIneq,
  c4Concentration, c4Discount, c4ChairIneq, c4AvgSpeed,
  c4Alloy, c4MeanCount, c4SaltSwap,
  c4RelSpeed, c4Meeting, c4Newton
});
export const COURSE4_A2_TYPE_ROWS = [
  ["c4-abs-inequality", "number", "부등식과 해석기하", "절댓값이 있는 부등식", "c4AbsInequality"],
  ["c4-ineq-property", "number", "부등식과 해석기하", "부등식의 성질과 범위", "c4IneqProperty"],
  ["c4-literal-ineq", "number", "부등식과 해석기하", "문자계수가 있는 부등식", "c4LiteralIneq"],
  ["c4-concentration", "number", "부등식의 활용", "농도", "c4Concentration"],
  ["c4-discount", "number", "부등식의 활용", "원가·정가·할인", "c4Discount"],
  ["c4-chair-ineq", "number", "부등식의 활용", "사람 수와 의자 수", "c4ChairIneq"],
  ["c4-avg-speed", "number", "부등식의 활용", "평균 속력", "c4AvgSpeed"],
  ["c4-alloy", "number", "농도와 비율", "비중과 합금", "c4Alloy"],
  ["c4-mean-count", "number", "농도와 비율", "학생 수와 평균", "c4MeanCount"],
  ["c4-salt-swap", "number", "농도와 비율", "같은 양을 퍼내어 섞기", "c4SaltSwap"],
  ["c4-rel-speed", "number", "평균속력과 상대속도", "상대속도", "c4RelSpeed"],
  ["c4-meeting", "number", "평균속력과 상대속도", "호수 둘레에서 만나기", "c4Meeting"],
  ["c4-newton", "number", "평균속력과 상대속도", "뉴턴산(풀이 자라는 목장)", "c4Newton"]
];
export const COURSE4_A2_GUIDES = Object.freeze({
  "c4-abs-inequality": "|ax − b| < k는 −k < ax − b < k로 풀고, |x − p| < q의 해는 p − q < x < p + q.",
  "c4-ineq-property": "양변에 음수를 곱하면 부등호가 바뀐다. 두 문자의 범위는 양 끝 값 네 가지를 비교한다.",
  "c4-literal-ineq": "계수의 부호에 따라 부등호의 방향이 달라진다 — 계수가 음수이면 바뀐다.",
  "c4-concentration": "농도 = 소금 ÷ 소금물 × 100. 섞거나 증발해도 소금의 양은 그대로.",
  "c4-discount": "정가 = 원가 × (1 + 이익률), 판매가 = 정가 − 할인, 이익 = 판매가 − 원가.",
  "c4-chair-ineq": "의자 수를 n으로 놓고 두 경우의 사람 수를 같게 세운다.",
  "c4-avg-speed": "평균 속력 = 전체 거리 ÷ 전체 시간 (속력의 평균이 아니다).",
  "c4-alloy": "금과 은의 무게를 x, y로 놓고 전체 무게와 줄어든 무게로 연립방정식.",
  "c4-mean-count": "평균 × 인원수 = 총합 — 총합끼리 더해 전체 인원으로 나눈다.",
  "c4-salt-swap": "같은 양을 퍼내 바꿨을 때 두 농도가 같으면 퍼낸 양 x = (두 양의 곱) ÷ (두 양의 합).",
  "c4-rel-speed": "마주 보면 속력의 합, 같은 방향이면 속력의 차, 강물은 거슬러 v − c, 따라가면 v + c.",
  "c4-meeting": "반대 방향은 한 바퀴가 되어야 만나고(속력의 합), 같은 방향은 한 바퀴 차이가 날 때(속력의 차).",
  "c4-newton": "처음 풀 a, 하루 자라는 양 r — 소 n마리 d일: a + rd = nd. 두 식을 빼서 r을 구한다."
});
