// 3과정 A3 「농도와 속력」 교재(N20 신판) 유사문제 생성기. 약속은 A1·A2 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다. 대수 문제는 글로만 내고, 좌표평면 그래프를 읽는 문제만 그림을 붙인다(그림이 곧 문제).
// 셈은 모두 분수(Q)로 정확히 한다. 답은 tools/check-course3-a3.mjs가 다른 길(대입·흉내 내기·하나씩 세기)로 다시 센다.
// 농도·평균·상대속도·일차방정식 활용·연비는 A1·A2 유형을 이어 쓴다(source-data.js C3_A3_UNITS).
import { plainText } from "./course2-plain.js?v=20261122zi";
import { randomInt, sample, gcd, lcm, q, mixedText, problem as kitProblem, svg, text, line, dot, P, INK, GREEN, MARK } from "./course3-kit.js?v=20261129i";

// 음수는 빼기 기호(−)로 쓴다(A2와 같음)
const neg = (t) => String(t).replace(/(^|[^\w])-(\d)/g, "$1−$2");
const problem = (o) => kitProblem({ ...o, prompt: neg(o.prompt), answer: neg(o.answer), solution: neg(o.solution) });
const frText = (v) => { v = q(v); return v.n < 0 ? `−${mixedText(q(-v.n, v.d))}` : mixedText(v); };
// 기울기처럼 가분수 그대로 쓰는 수(2/3, −5/2)
const fr = (v) => { v = q(v); const s = v.n < 0 ? "−" : ""; const n = Math.abs(v.n); return v.d === 1 ? `${s}${n}` : `${s}${n}/${v.d}`; };
const pt = (x, y) => `(${fr(x)}, ${fr(y)})`;
const sg = (v) => (q(v).n < 0 ? `(${fr(v)})` : fr(v));   // 곱·나눗셈 안의 음수는 괄호
const mx = (m) => { m = q(m); return m.v === 1 ? "x" : m.v === -1 ? "−x" : `${fr(m)}x`; };   // 1x·−1x ✕
const cx = (k, v = "x") => (k === 1 ? v : `${k}${v}`);
// y = mx + n 글로
const lineText = (m, n) => {
  m = q(m); n = q(n);
  const mx = m.n === 0 ? "" : m.v === 1 ? "x" : m.v === -1 ? "−x" : `${fr(m)}x`;
  if (!mx) return `y = ${fr(n)}`;
  if (n.n === 0) return `y = ${mx}`;
  return `y = ${mx} ${n.n < 0 ? "−" : "+"} ${fr(q(Math.abs(n.n), n.d))}`;
};
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const timeText = (h, m) => `${h}시 ${frText(m)}분`;

// ════ 1단원 비와 농도 ════
// 원가·정가·판매가
function c3CostPrice({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "profit" : sample(["profit", "findCost", "markupRate", "bulk", "findCostLoss"]);
  if (kind === "profit") {
    const C = randomInt(4, 40) * 500, p = sample([20, 25, 30, 40, 50]), d = sample([10, 20, 25, 30]);
    const L = C * (100 + p) / 100, S = L * (100 - d) / 100, gain = S - C;
    if (!Number.isInteger(S)) return c3CostPrice({ difficulty });
    return problem({
      prompt: `원가가 ${C}원인 물건에 원가의 ${p}%만큼 이익을 붙여 정가를 매겼습니다. 이 물건을 정가의 ${d}%를 할인하여 팔면 얼마의 ${gain >= 0 ? "이익을" : "손해를"} 보나요?`, subtype: "cost", html: "",
      answer: `${Math.abs(gain)}원 ${gain >= 0 ? "이익" : "손해"}`, solution: `정가 = ${C} × ${(100 + p) / 100} = ${L}원, 판매가 = ${L} × ${(100 - d) / 100} = ${S}원입니다. 판매가 − 원가 = ${S} − ${C} = ${gain}원이라 ${Math.abs(gain)}원 ${gain >= 0 ? "이익" : "손해"}입니다.`,
      family: "cp-profit", meta: { C, p, d }
    });
  }
  if (kind === "findCost" || kind === "findCostLoss") {
    // 원가 C에 p% 이익 → 정가, 정가에서 k원 깎아 팔았더니 원가의 m%(이익 또는 손해)
    const C = randomInt(4, 30) * 100, p = sample([20, 25, 30, 40]), m = kind === "findCost" ? sample([5, 8, 10, 12, 15]) : -sample([4, 5, 10]);
    const k = C * (p - m) / 100;
    if (!Number.isInteger(k) || m >= p) return c3CostPrice({ difficulty });
    return problem({
      prompt: `어떤 물건의 원가에 ${p}%의 이익을 붙여 정가를 정했습니다. 정가에서 ${k}원을 할인하여 팔았더니 원가의 ${Math.abs(m)}%만큼 ${m >= 0 ? "이익을" : "손해를"} 보았습니다. 이 물건의 원가는 얼마인가요?`, subtype: "cost", html: "",
      answer: `${C}원`, solution: `원가를 x원이라 하면 판매가 = (1 + ${p / 100})x − ${k} = (1 ${m >= 0 ? "+" : "−"} ${Math.abs(m) / 100})x입니다. ${(p - m) / 100}x = ${k}에서 x = ${C}원입니다.`,
      family: `cp-${kind === "findCost" ? "find-cost" : "find-cost-loss"}`, meta: { C, p, m, k }
    });
  }
  if (kind === "markupRate") {
    for (let tries = 0; tries < 100; tries += 1) {
      const d = sample([10, 20, 25, 30, 40]), m = sample([4, 5, 8, 10, 12, 20]), r = 100 * (100 + m) / (100 - d);
      if (!Number.isInteger(r)) continue;
      return problem({
        prompt: `어떤 물건을 정가의 ${d}%를 할인하여 팔았더니 원가의 ${m}%만큼 이익이 남았습니다. 처음에 정가는 원가에 몇 %의 이익을 붙여 정한 것인가요?`, subtype: "cost", html: "",
        answer: `${r - 100}%`, solution: `원가를 100이라 하면 판매가는 ${100 + m}입니다. 정가의 ${100 - d}%가 ${100 + m}이므로 정가 = ${100 + m} ÷ ${(100 - d) / 100} = ${r}, 원가 100에 ${r - 100}%의 이익을 붙인 것입니다.`,
        family: "cp-markup-rate", meta: { d, m }
      });
    }
  }
  // 묶음으로 사서 일부가 상함
  for (let tries = 0; tries < 200; tries += 1) {
    const N = randomInt(10, 40) * 10, T = N * randomInt(3, 9) * 100, s = randomInt(2, 8) * 5, p = sample([10, 15, 20, 25, 30]);
    const x = q(T * (100 + p), 100 * (N - s));
    if (!x.int || x.n % 10) continue;
    return problem({
      prompt: `귤 ${N}개를 ${T}원에 사 왔는데 ${s}개가 상해서 버렸습니다. 나머지를 모두 같은 값에 팔아 산 값의 ${p}%만큼 이익을 남기려면 한 개에 얼마씩 팔아야 하나요?`, subtype: "cost", html: "",
      answer: `${x.n}원`, solution: `받아야 할 돈은 ${T} × ${(100 + p) / 100} = ${T * (100 + p) / 100}원이고, 팔 수 있는 귤은 ${N} − ${s} = ${N - s}개입니다. ${T * (100 + p) / 100} ÷ ${N - s} = ${x.n}원입니다.`,
      family: "cp-bulk", meta: { N, T, s, p }
    });
  }
  return c3CostPrice({ difficulty: 1 });
}

// 작년과 올해 — 늘고 준 비율
function c3PercentChange({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "simple" : sample(["simple", "boysGirls", "boysGirlsThis", "twoGroups"]);
  if (kind === "simple") {
    const N = randomInt(10, 60) * 20, r = sample([5, 10, 15, 20, 25]), up = sample([true, false]), now = N * (100 + (up ? r : -r)) / 100;
    return problem({
      prompt: `어느 학원의 학생은 작년보다 ${r}% ${up ? "늘어" : "줄어"} 올해 ${now}명입니다. 작년 학생은 몇 명이었나요?`, subtype: "percent", html: "",
      answer: `${N}명`, solution: `작년을 x명이라 하면 x × ${(100 + (up ? r : -r)) / 100} = ${now}, x = ${now} ÷ ${(100 + (up ? r : -r)) / 100} = ${N}명입니다.`,
      family: "pc-simple", meta: { N, r, up }
    });
  }
  for (let tries = 0; tries < 300; tries += 1) {
    const x = randomInt(5, 30) * 20, y = randomInt(5, 30) * 20, a = sample([5, 10, 15, 20]), b = sample([5, 10, 15, 20]);
    const delta = (x * a - y * b) / 100;
    if (!Number.isInteger(delta) || delta === 0) continue;
    const T = x + y, who = kind === "twoGroups" ? ["A 마을", "B 마을", "사람"] : ["남학생", "여학생", "학생"];
    const ask = kind === "boysGirlsThis" ? `올해 ${who[0]}은 몇 명인가요?` : `작년 ${who[0]}은 몇 명이었나요?`, ans = kind === "boysGirlsThis" ? x * (100 + a) / 100 : x;
    if (!Number.isInteger(ans)) continue;
    return problem({
      prompt: `작년 ${who[2]}은 ${kind === "twoGroups" ? "두 마을을 합해 " : ""}모두 ${T}명이었습니다. 올해는 작년보다 ${who[0]}이 ${a}% 늘고 ${who[1]}이 ${b}% 줄어서 모두 ${Math.abs(delta)}명 ${delta > 0 ? "늘었습니다" : "줄었습니다"}. ${ask}`, subtype: "percent", html: "",
      answer: `${ans}명`, solution: `작년 ${who[0]}을 x명, ${who[1]}을 y명이라 하면 x + y = ${T}, ${a / 100}x − ${b / 100}y = ${delta}입니다. 두 식을 풀면 x = ${x}, y = ${y}${kind === "boysGirlsThis" ? `이고, 올해 ${who[0]}은 ${x} × ${(100 + a) / 100} = ${ans}명` : ""}입니다.`,
      family: `pc-${kind === "boysGirlsThis" ? "this-year" : kind === "twoGroups" ? "two-groups" : "last-year"}`, meta: { x, y, a, b }
    });
  }
  return c3PercentChange({ difficulty: 1 });
}

// ════ 2단원 평균속력과 상대속도 ════
function c3AverageSpeed({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "goReturn" : sample(["goReturn", "sameTotal", "lateEarly", "walkRun", "three"]);
  if (kind === "goReturn") {
    const [v1, v2] = sample([[30, 60], [20, 30], [40, 60], [60, 90], [30, 70], [12, 18], [3, 6], [4, 6], [10, 15]]), avg = q(2 * v1 * v2, v1 + v2);
    return problem({
      prompt: `두 도시 사이를 갈 때는 시속 ${v1}km로, 올 때는 같은 길을 시속 ${v2}km로 왔습니다. 오고 간 전체의 평균 속력은 시속 몇 km인가요?`, subtype: "speed", html: "",
      answer: `시속 ${frText(avg)}km`, solution: `한쪽 거리를 ${v1 * v2 / gcd(v1, v2)}km(두 빠르기의 최소공배수)로 두면 갈 때 ${v2 / gcd(v1, v2)}시간, 올 때 ${v1 / gcd(v1, v2)}시간 — 거리 ${2 * v1 * v2 / gcd(v1, v2)}km를 ${(v1 + v2) / gcd(v1, v2)}시간에 갔으므로 평균 속력은 시속 ${frText(avg)}km입니다(두 빠르기의 평균 ${(v1 + v2) / 2}가 아닙니다).`,
      family: "as-go-return", meta: { v1, v2 }
    });
  }
  if (kind === "sameTotal") {
    const [v1, v2] = sample([[3, 5], [2, 4], [3, 6], [4, 6], [2, 3], [4, 12]]), d = v1 * v2 / gcd(v1, v2) * randomInt(1, 3), T = q(d, v1).add(q(d, v2));
    return problem({
      prompt: `산을 오를 때는 시속 ${v1}km로, 같은 길을 내려올 때는 시속 ${v2}km로 걸었더니 모두 ${frText(T)}시간이 걸렸습니다. 올라간 길은 몇 km인가요?`, subtype: "speed", html: "",
      answer: `${d}km`, solution: `길을 x km라 하면 x/${v1} + x/${v2} = ${frText(T)}입니다. 양변에 ${lcm(v1, v2)}를 곱해 풀면 x = ${d}km입니다.`,
      family: "as-same-total", meta: { v1, v2, d }
    });
  }
  if (kind === "lateEarly") {
    for (let tries = 0; tries < 200; tries += 1) {
      const v1 = randomInt(3, 6), v2 = v1 + randomInt(1, 3) * 2, t1 = randomInt(2, 15), t2 = randomInt(2, 15);
      const d = q((t1 + t2) * v1 * v2, 60 * (v2 - v1));
      if (!d.int && d.d > 10) continue;
      if (d.v > 30) continue;
      return problem({
        prompt: `집에서 학교까지 시속 ${v1}km로 걸어가면 시작 시각보다 ${t1}분 늦고, 시속 ${v2}km로 가면 ${t2}분 일찍 도착합니다. 집에서 학교까지는 몇 km인가요?`, subtype: "speed", html: "",
        answer: `${frText(d)}km`, solution: `거리를 x km라 하면 두 가지로 걸린 시간의 차가 ${t1} + ${t2} = ${t1 + t2}분 = ${frText(q(t1 + t2, 60))}시간입니다. x/${v1} − x/${v2} = ${frText(q(t1 + t2, 60))}에서 x = ${frText(d)}km입니다.`,
        family: "as-late-early", meta: { v1, v2, t1, t2 }
      });
    }
  }
  if (kind === "walkRun") {
    for (let tries = 0; tries < 200; tries += 1) {
      const vw = randomInt(3, 5), vr = randomInt(8, 15), w = randomInt(1, 6) * vw, rr = randomInt(1, 4) * vr, D = w + rr, T = q(w, vw).add(q(rr, vr));
      if (!T.int && T.d > 12) continue;
      return problem({
        prompt: `${D}km 떨어진 곳까지 처음에는 시속 ${vw}km로 걷다가 도중에 시속 ${vr}km로 자전거를 타고 갔더니 모두 ${frText(T)}시간이 걸렸습니다. 걸어간 거리는 몇 km인가요?`, subtype: "speed", html: "",
        answer: `${w}km`, solution: `걸어간 거리를 x km라 하면 x/${vw} + (${D} − x)/${vr} = ${frText(T)}입니다. 양변에 ${vw * vr / gcd(vw, vr)}를 곱해 풀면 x = ${w}km입니다.`,
        family: "as-walk-run", meta: { vw, vr, D, w }
      });
    }
  }
  const vs = sample([[10, 15, 30], [12, 15, 20], [6, 10, 15], [20, 30, 60], [4, 6, 12], [15, 20, 60]]), avg = q(3).div(q(1, vs[0]).add(q(1, vs[1])).add(q(1, vs[2])));
  return problem({
    prompt: `두 지점 사이를 자전거로 세 번 달렸습니다. 첫째는 시속 ${vs[0]}km, 둘째는 시속 ${vs[1]}km, 셋째는 시속 ${vs[2]}km였습니다. 세 번 달린 전체의 평균 속력은 시속 몇 km인가요?`, subtype: "speed", html: "",
    answer: `시속 ${frText(avg)}km`, solution: `한 번 거리를 ${vs.reduce((l, v) => lcm(l, v), 1)}km(세 빠르기의 최소공배수)로 두면 걸린 시간은 ${vs.map((v) => vs.reduce((l, x) => lcm(l, x), 1) / v).join(" + ")}시간입니다. 세 번 거리를 그 시간으로 나누면 시속 ${frText(avg)}km입니다.`,
    family: "as-three", meta: { vs: vs.join(",") }
  });
}

// 보폭과 기차 길이
function c3StrideTrain({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "bridges" : sample(["bridges", "stride", "tunnel", "interval"]);
  if (kind === "stride") {
    for (let tries = 0; tries < 200; tries += 1) {
      const n1 = randomInt(3, 9), n2 = randomInt(3, 9), k1 = randomInt(2, 7), k2 = randomInt(2, 7);
      if (n1 === n2 || k1 === k2 || gcd(n1, n2) > 1) continue;
      const vB = randomInt(4, 15) * 10, vA = q(vB * k1 * n2, k2 * n1);
      if (!vA.int) continue;
      return problem({
        prompt: `같은 거리를 A는 ${n1}걸음, B는 ${n2}걸음에 갑니다. 또 같은 시간 동안 A는 ${k1}걸음, B는 ${k2}걸음을 걷습니다. B가 1분에 ${vB}m를 걸을 때 A는 1분에 몇 m를 걷나요?`, subtype: "speed", html: "",
        answer: `${vA.n}m`, solution: `한 걸음의 길이는 A : B = ${n2} : ${n1}(같은 거리를 걸음 수로 나눔)입니다. 같은 시간에 간 거리는 A : B = ${k1} × ${n2} : ${k2} × ${n1} = ${k1 * n2} : ${k2 * n1}이므로 A = ${vB} × ${k1 * n2}/${k2 * n1} = ${vA.n}m입니다.`,
        family: "st-stride", meta: { n1, n2, k1, k2, vB }
      });
    }
  }
  if (kind === "bridges" || kind === "tunnel") {
    for (let tries = 0; tries < 200; tries += 1) {
      const x = randomInt(8, 30) * 10, v = randomInt(10, 40), t1 = randomInt(15, 60), t2 = t1 + randomInt(10, 50), L1 = v * t1 - x, L2 = v * t2 - x;
      if (L1 < 100) continue;
      if (kind === "bridges") return problem({
        prompt: `일정한 빠르기로 달리는 기차가 길이 ${L1}m인 다리를 완전히 건너는 데 ${t1}초, 길이 ${L2}m인 터널을 완전히 지나는 데 ${t2}초가 걸렸습니다. 기차의 길이와 빠르기(초속)를 구하세요.`, subtype: "speed", html: "",
        answer: `길이 ${x}m, 초속 ${v}m`, solution: `완전히 지나려면 다리(터널) 길이 + 기차 길이만큼 갑니다. 기차 길이를 x m, 초속을 v m라 하면 ${L1} + x = ${t1}v, ${L2} + x = ${t2}v입니다. 빼면 ${L2 - L1} = ${t2 - t1}v에서 v = ${v}, x = ${v * t1} − ${L1} = ${x}입니다.`,
        family: "st-bridges", meta: { x, v, L1, L2, t1, t2 }
      });
      const hid = q(L2 - x, v);
      if (!hid.int || L2 <= x) continue;
      return problem({
        prompt: `길이 ${x}m인 기차가 초속 ${v}m로 길이 ${L2}m인 터널을 지납니다. 기차가 터널 안에 완전히 가려져 보이지 않는 시간은 몇 초인가요?`, subtype: "speed", html: "",
        answer: `${hid.n}초`, solution: `꼬리가 터널에 들어간 뒤부터 머리가 터널을 나오기 전까지 가려집니다. 그동안 가는 거리는 터널 길이 − 기차 길이 = ${L2} − ${x} = ${L2 - x}m라 ${L2 - x} ÷ ${v} = ${hid.n}초입니다.`,
        family: "st-tunnel", meta: { x, v, L: L2 }
      });
    }
  }
  // 기차가 일정한 간격으로 다닐 때: 같은 방향 기차에 t1분마다 추월, 마주 오는 기차는 t2분마다 만남
  for (let tries = 0; tries < 300; tries += 1) {
    const v = randomInt(3, 6), t1 = randomInt(6, 15), t2 = randomInt(3, t1 - 1), V = q(v * (t1 + t2), t1 - t2), gapMin = q(2 * t1 * t2, t1 + t2);
    if (!V.int || V.v > 120) continue;
    return problem({
      prompt: `철길을 따라 시속 ${v}km로 걷는 사람이 같은 방향으로 가는 기차에 ${t1}분마다 추월당하고, 마주 오는 기차와는 ${t2}분마다 만납니다. 기차는 모두 같은 빠르기로 같은 간격을 두고 다닙니다. 기차의 빠르기와 기차가 떠나는 간격을 구하세요.`, subtype: "speed", html: "",
      answer: `시속 ${V.n}km, ${frText(gapMin)}분마다`, solution: `기차 사이 거리를 G, 기차 빠르기를 V라 하면 G = (V − ${v}) × ${t1}분 = (V + ${v}) × ${t2}분입니다. ${t1 - t2}V = ${v} × ${t1 + t2}에서 V = 시속 ${V.n}km, 간격은 G ÷ V = ${frText(gapMin)}분입니다.`,
      family: "st-interval", meta: { v, t1, t2 }
    });
  }
  return c3StrideTrain({ difficulty: 1 });
}

// 뉴턴의 목장(뉴튼산) — 처음 양 + 일정하게 느는 양
function c3NewtonGrass({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "cows" : sample(["cows", "pumps", "keep", "windows"]);
  for (let tries = 0; tries < 400; tries += 1) {
    const g = randomInt(1, 8), d1 = randomInt(6, 30), d2 = randomInt(d1 + 3, 60), G = randomInt(3, 30) * (d2 - d1) * 2;
    // a마리가 d1일, b마리가 d2일: a·d1 = G + g·d1, b·d2 = G + g·d2
    const a = q(G + g * d1, d1), b = q(G + g * d2, d2);
    if (!a.int || !b.int || a.n === b.n) continue;
    if (kind === "keep") return problem({
      prompt: `일정하게 풀이 자라는 목장에 소 ${a.n}마리를 풀면 ${d1}일 만에, 소 ${b.n}마리를 풀면 ${d2}일 만에 풀이 바닥납니다. 풀이 영영 바닥나지 않게 하려면 소를 많아야 몇 마리까지 풀 수 있나요?`, subtype: "newton", html: "",
      answer: `${g}마리`, solution: `소 한 마리가 하루에 먹는 풀을 1이라 하면 ${a.n} × ${d1} = ${a.n * d1}, ${b.n} × ${d2} = ${b.n * d2}입니다. 차 ${b.n * d2 - a.n * d1}이 ${d2 - d1}일 동안 자란 풀이라 하루에 ${g}씩 자랍니다. 하루에 자라는 만큼만 먹으면 줄지 않으므로 ${g}마리입니다.`,
      family: "ng-keep", meta: { a: a.n, d1, b: b.n, d2 }
    });
    const c = randomInt(g + 1, g + 25), days = q(G, c - g);
    if (!days.int || days.n > 90 || c === a.n || c === b.n) continue;
    const words = kind === "pumps" ? ["저수지에 물이 늘 같은 빠르기로 흘러 들어옵니다. 양수기", "대", "물을 다 퍼내는", "물을 다 퍼냅니다"] : kind === "windows" ? ["매표소 앞 줄에 사람이 늘 같은 빠르기로 와서 섭니다. 매표 창구", "개", "줄이 다 없어지는", "줄이 없어집니다"] : ["일정하게 풀이 자라는 목장에 소", "마리", "풀이 바닥나는", "풀이 바닥납니다"];
    return problem({
      prompt: `${words[0]} ${a.n}${words[1]}로는 ${d1}일 만에, ${b.n}${words[1]}로는 ${d2}일 만에 ${words[3]}. ${c}${words[1]}로는 ${words[2]} 데 며칠이 걸리나요?`.replace("일 만에 줄이", "분 만에 줄이").replace(/(\d+)일 만에/g, kind === "windows" ? "$1분 만에" : "$1일 만에").replace("데 며칠", kind === "windows" ? "데 몇 분" : "데 며칠"), subtype: "newton", html: "",
      answer: `${days.n}${kind === "windows" ? "분" : "일"}`, solution: `하나가 ${kind === "windows" ? "1분" : "하루"}에 줄이는 양을 1이라 하면 ${a.n} × ${d1} = ${a.n * d1}, ${b.n} × ${d2} = ${b.n * d2}입니다. 그 차 ${b.n * d2 - a.n * d1}은 ${d2 - d1}${kind === "windows" ? "분" : "일"} 동안 늘어난 양이라 ${kind === "windows" ? "1분" : "하루"}에 ${g}씩 늘고, 처음 양은 ${a.n * d1} − ${g} × ${d1} = ${G}입니다. ${c}${words[1]}는 ${kind === "windows" ? "1분" : "하루"}에 ${c} − ${g} = ${c - g}씩 줄이므로 ${G} ÷ ${c - g} = ${days.n}${kind === "windows" ? "분" : "일"}입니다.`,
      family: `ng-${kind}`, meta: { a: a.n, d1, b: b.n, d2, c }
    });
  }
  return c3NewtonGrass({ difficulty });
}

// ════ 3단원 비례식과 일 ════
function c3ProportionChain({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "equalProducts" : sample(["equalProducts", "twoRelations", "solve", "abRatio", "lcmGiven"]);
  if (kind === "equalProducts" || kind === "lcmGiven") {
    const [p, r, s] = sample([[2, 3, 4], [3, 4, 6], [2, 5, 4], [3, 5, 6], [4, 6, 9], [2, 3, 5], [5, 6, 3]]), L = lcm(lcm(p, r), s), x = L / p, y = L / r, z = L / s, gg = gcd(gcd(x, y), z);
    if (kind === "equalProducts") return problem({
      prompt: `${p}x = ${r}y = ${s}z일 때 x : y : z를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "ratio", html: "",
      answer: `${x / gg} : ${y / gg} : ${z / gg}`, solution: `세 값이 같으므로 모두 ${L}(${p}, ${r}, ${s}의 최소공배수)이라 두면 x = ${x}, y = ${y}, z = ${z}입니다. 그래서 x : y : z = ${x / gg} : ${y / gg} : ${z / gg}입니다.`,
      family: "pr-equal-products", meta: { p, r, s }
    });
    const k = randomInt(2, 6), xs = [x / gg * k, y / gg * k, z / gg * k], M = xs.reduce((l, v) => lcm(l, v), 1);
    return problem({
      prompt: `자연수 x, y, z에 대하여 ${p}x = ${r}y = ${s}z이고, x, y, z의 최대공약수가 ${k}입니다. x, y, z의 최소공배수를 구하세요.`, subtype: "ratio", html: "",
      answer: `${M}`, solution: `x : y : z = ${x / gg} : ${y / gg} : ${z / gg}이고 세 수가 서로소인 비이므로 최대공약수 ${k}를 곱하면 x = ${xs[0]}, y = ${xs[1]}, z = ${xs[2]}입니다. 최소공배수는 ${M}입니다.`,
      family: "pr-lcm-given", meta: { p, r, s, k }
    });
  }
  if (kind === "twoRelations") {
    const a = randomInt(2, 6), b = randomInt(2, 7), c = randomInt(2, 6), d = randomInt(2, 7);
    if (a === b || c === d || gcd(a, b) !== 1 || gcd(c, d) !== 1) return c3ProportionChain({ difficulty });
    // a x = b y → x : y = b : a, c y = d z → y : z = d : c
    const X = b * d, Y = a * d, Z = a * c, gg = gcd(gcd(X, Y), Z);
    return problem({
      prompt: `${a}x = ${b}y, ${c}y = ${d}z일 때 x : y : z를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "ratio", html: "",
      answer: `${X / gg} : ${Y / gg} : ${Z / gg}`, solution: `${a}x = ${b}y에서 x : y = ${b} : ${a}, ${c}y = ${d}z에서 y : z = ${d} : ${c}입니다. y를 ${a} × ${d}로 맞추면 x : y : z = ${X} : ${Y} : ${Z} = ${X / gg} : ${Y / gg} : ${Z / gg}입니다.`,
      family: "pr-two-relations", meta: { a, b, c, d }
    });
  }
  if (kind === "solve") {
    for (let tries = 0; tries < 300; tries += 1) {
      const a = randomInt(1, 12), p = randomInt(1, 4), m = randomInt(-6, 6), r = randomInt(1, 4), n = randomInt(-6, 6), s = randomInt(2, 9), t = randomInt(2, 9);
      // (p a + m) : s = (r a + n) : t
      if (s === t || (p * a + m) * t !== (r * a + n) * s || p * a + m <= 0) continue;
      if (p * t === r * s) continue;
      const left = `${p === 1 ? "" : p}a ${m < 0 ? "−" : "+"} ${Math.abs(m)}`.replace(" + 0", "").replace(" − 0", ""), right = `${r === 1 ? "" : r}a ${n < 0 ? "−" : "+"} ${Math.abs(n)}`.replace(" + 0", "").replace(" − 0", "");
      return problem({
        prompt: `비례식 (${left}) : ${s} = (${right}) : ${t}를 만족하는 a의 값을 구하세요.`, subtype: "ratio", html: "",
        answer: `${a}`, solution: `바깥쪽 곱과 안쪽 곱이 같으므로 ${t}(${left}) = ${s}(${right})입니다. 풀면 ${p * t - r * s}a = ${n * s - m * t}, a = ${a}입니다.`,
        family: "pr-solve", meta: { p, m, s, r, n, t }
      });
    }
  }
  for (let tries = 0; tries < 300; tries += 1) {
    const A = randomInt(1, 9), B = randomInt(1, 9), u = randomInt(1, 4), v = randomInt(1, 4), w = randomInt(1, 3);
    if (gcd(A, B) !== 1 || A === B) continue;
    const top = u * A + v * B, bot = A - w * B;
    if (bot <= 0) continue;
    const g0 = gcd(top, bot);
    return problem({
      prompt: `(${u === 1 ? "" : u}a + ${v === 1 ? "" : v}b) : (a − ${w === 1 ? "" : w}b) = ${top / g0} : ${bot / g0}일 때 a : b를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "ratio", html: "",
      answer: `${A} : ${B}`, solution: `${bot / g0}(${u === 1 ? "" : u}a + ${v === 1 ? "" : v}b) = ${top / g0}(a − ${w === 1 ? "" : w}b)를 정리하면 ${top / g0 - (bot / g0) * u}a = ${(bot / g0) * v + (top / g0) * w}b입니다. 그래서 a : b = ${A} : ${B}입니다.`,
      family: "pr-ab-ratio", meta: { u, v, w, A, B }
    });
  }
  return c3ProportionChain({ difficulty: 1 });
}

// 비례식의 활용
function c3ProportionWord({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "trees" : sample(["trees", "money", "mixRatio", "schools"]);
  for (let tries = 0; tries < 400; tries += 1) {
    if (kind === "trees") {
      const t = randomInt(4, 20) * 5, p = randomInt(1, 4), r = randomInt(p + 1, 6), k = randomInt(2, 12) * 5, A = p * t + k, B = r * t + k, g0 = gcd(A, B);
      if (gcd(p, r) !== 1) continue;
      return problem({
        prompt: `마당에 나무 두 그루를 심었습니다. 처음에 두 나무의 높이의 비는 ${p} : ${r}였는데, 두 나무가 똑같이 ${k}cm씩 자라 높이의 비가 ${A / g0} : ${B / g0}가 되었습니다. 처음 두 나무의 높이를 구하세요.`, subtype: "ratio", html: "",
        answer: `${p * t}cm, ${r * t}cm`, solution: `처음 높이를 ${cx(p)}, ${cx(r)} cm라 하면 (${cx(p)} + ${k}) : (${cx(r)} + ${k}) = ${A / g0} : ${B / g0}입니다. 안쪽 곱과 바깥쪽 곱이 같으므로 x = ${t}, 처음 높이는 ${p * t}cm, ${r * t}cm입니다.`,
        family: "pw-trees", meta: { p, r, k, t }
      });
    }
    if (kind === "money") {
      const t = randomInt(2, 12) * 500, p = randomInt(2, 7), r = randomInt(2, 7), spend = randomInt(1, 6) * 500, A = p * t - spend, B = r * t, g0 = gcd(A, B);
      if (p === r || A <= 0 || gcd(p, r) !== 1) continue;
      return problem({
        prompt: `형과 동생이 가진 돈의 비는 ${p} : ${r}입니다. 형이 ${spend}원을 쓰고 나니 두 사람이 가진 돈의 비가 ${A / g0} : ${B / g0}가 되었습니다. 처음에 형이 가진 돈은 얼마인가요?`, subtype: "ratio", html: "",
        answer: `${p * t}원`, solution: `처음 돈을 ${p}x, ${r}x원이라 하면 (${p}x − ${spend}) : ${r}x = ${A / g0} : ${B / g0}입니다. 풀면 x = ${t}, 형은 ${p} × ${t} = ${p * t}원입니다.`,
        family: "pw-money", meta: { p, r, spend, t }
      });
    }
    if (kind === "mixRatio") {
      const a = randomInt(2, 12), b = randomInt(2, 12), [m1, n1] = sample([[3, 2], [2, 1], [1, 3], [3, 1]]), [m2, n2] = sample([[2, 3], [1, 2], [1, 1], [1, 4]]);
      if (a === b || m1 * n2 === m2 * n1) continue;
      const c1 = q(m1 * a + n1 * b, m1 + n1), c2 = q(m2 * a + n2 * b, m2 + n2);
      if (!c1.int || !c2.int) continue;
      return problem({
        prompt: `농도가 다른 소금물 A, B가 있습니다. A와 B를 ${m1} : ${n1}의 비로 섞으면 ${c1.n}%, ${m2} : ${n2}의 비로 섞으면 ${c2.n}%의 소금물이 됩니다. A와 B의 농도를 각각 구하세요.`, subtype: "ratio", html: "",
        answer: `A ${a}%, B ${b}%`, solution: `A를 x%, B를 y%라 하면 섞은 소금의 양으로 ${m1}x + ${n1}y = ${m1 + n1} × ${c1.n}, ${m2}x + ${n2}y = ${m2 + n2} × ${c2.n}입니다. 두 식을 풀면 x = ${a}, y = ${b}입니다.`,
        family: "pw-mix-ratio", meta: { m1, n1, m2, n2, a, b }
      });
    }
    const B = randomInt(10, 40) * 20, pct = sample([60, 75, 80, 125, 150]), A = B * pct / 100, inA = randomInt(1, 6) * 10, outB = randomInt(1, 6) * 10, nA = A + inA, nB = B - outB, g0 = gcd(nA, nB);
    if (!Number.isInteger(A)) continue;
    return problem({
      prompt: `A 학교의 학생 수는 B 학교 학생 수의 ${pct}%입니다. 새 학기에 A 학교에 ${inA}명이 들어오고 B 학교에서 ${outB}명이 나가서 두 학교 학생 수의 비가 ${nA / g0} : ${nB / g0}가 되었습니다. 처음 B 학교의 학생은 몇 명인가요?`, subtype: "ratio", html: "",
      answer: `${B}명`, solution: `B 학교를 x명이라 하면 A 학교는 ${pct / 100}x명입니다. (${pct / 100}x + ${inA}) : (x − ${outB}) = ${nA / g0} : ${nB / g0}를 풀면 x = ${B}명입니다.`,
      family: "pw-schools", meta: { pct, inA, outB, B }
    });
  }
  return c3ProportionWord({ difficulty: 1 });
}

// 일의 양(최소공배수로 전체 일을 정하기)
function c3WorkRate({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "together" : sample(["together", "partial", "findOther", "fillDrain", "people", "three"]);
  if (kind === "together") {
    const a = randomInt(4, 20), b = randomInt(4, 24), T = q(a * b, a + b);
    if (a === b || T.d > 12) return c3WorkRate({ difficulty });
    return problem({
      prompt: `어떤 일을 하는 데 A 혼자 하면 ${a}시간, B 혼자 하면 ${b}시간이 걸립니다. 두 사람이 함께 하면 몇 시간이 걸리나요?`, subtype: "work", html: "",
      answer: `${frText(T)}시간`, solution: `전체 일을 ${lcm(a, b)}(두 시간의 최소공배수)으로 두면 A는 한 시간에 ${lcm(a, b) / a}, B는 ${lcm(a, b) / b}만큼 합니다. 함께 하면 한 시간에 ${lcm(a, b) / a + lcm(a, b) / b}이므로 ${lcm(a, b)} ÷ ${lcm(a, b) / a + lcm(a, b) / b} = ${frText(T)}시간입니다.`,
      family: "wr-together", meta: { a, b }
    });
  }
  if (kind === "partial") {
    for (let tries = 0; tries < 200; tries += 1) {
      const a = randomInt(6, 24), b = randomInt(6, 30), x = randomInt(1, a - 1), rest = q(b).mul(q(1).sub(q(x, a)));
      if (a === b || !rest.int) continue;
      return problem({
        prompt: `어떤 일을 A 혼자 하면 ${a}일, B 혼자 하면 ${b}일이 걸립니다. A가 혼자 ${x}일 동안 일한 뒤 나머지를 B가 혼자 끝냈습니다. B는 며칠 동안 일했나요?`, subtype: "work", html: "",
        answer: `${rest.n}일`, solution: `전체 일을 ${lcm(a, b)}로 두면 A는 하루에 ${lcm(a, b) / a}, B는 ${lcm(a, b) / b}씩 합니다. A가 ${x}일 동안 ${lcm(a, b) / a * x}를 했으니 남은 일 ${lcm(a, b) - lcm(a, b) / a * x}을 B가 하는 데 ${rest.n}일 걸립니다.`,
        family: "wr-partial", meta: { a, b, x }
      });
    }
  }
  if (kind === "findOther") {
    for (let tries = 0; tries < 200; tries += 1) {
      const a = randomInt(6, 30), b = randomInt(6, 40), T = q(a * b, a + b);
      if (!T.int || a === b) continue;
      return problem({
        prompt: `어떤 일을 A와 B가 함께 하면 ${T.n}일이 걸리고, A 혼자 하면 ${a}일이 걸립니다. B 혼자 하면 며칠이 걸리나요?`, subtype: "work", html: "",
        answer: `${b}일`, solution: `전체 일을 ${lcm(T.n, a)}로 두면 둘이 함께 하루에 ${lcm(T.n, a) / T.n}, A는 ${lcm(T.n, a) / a}만큼 합니다. B는 하루에 ${lcm(T.n, a) / T.n - lcm(T.n, a) / a}만큼이므로 ${lcm(T.n, a)} ÷ ${lcm(T.n, a) / T.n - lcm(T.n, a) / a} = ${b}일입니다.`,
        family: "wr-find-other", meta: { a, T: T.n }
      });
    }
  }
  if (kind === "fillDrain") {
    const a = randomInt(2, 8), b = randomInt(a + 1, 15), T = q(a * b, b - a);
    if (T.d > 12) return c3WorkRate({ difficulty });
    return problem({
      prompt: `빈 물탱크를 가득 채우는 데 A 관으로는 ${a}시간이 걸리고, 가득 찬 물탱크를 B 관으로 다 빼내는 데는 ${b}시간이 걸립니다. 빈 물탱크에 A 관으로 물을 넣으면서 동시에 B 관으로 물을 빼면 가득 차는 데 몇 시간이 걸리나요?`, subtype: "work", html: "",
      answer: `${frText(T)}시간`, solution: `물탱크를 ${lcm(a, b)}로 두면 한 시간에 A는 ${lcm(a, b) / a}을 넣고 B는 ${lcm(a, b) / b}을 뺍니다. 한 시간에 ${lcm(a, b) / a - lcm(a, b) / b}씩 차므로 ${lcm(a, b)} ÷ ${lcm(a, b) / a - lcm(a, b) / b} = ${frText(T)}시간입니다.`,
      family: "wr-fill-drain", meta: { a, b }
    });
  }
  if (kind === "people") {
    for (let tries = 0; tries < 200; tries += 1) {
      const n1 = randomInt(4, 16), h1 = randomInt(3, 12), d1 = randomInt(2, 10), n2 = randomInt(3, 20), h2 = randomInt(4, 10), d2 = q(n1 * h1 * d1, n2 * h2);
      if (!d2.int || n1 === n2) continue;
      return problem({
        prompt: `${n1}명이 하루에 ${h1}시간씩 ${d1}일 동안 일해야 끝나는 일이 있습니다. 같은 빠르기로 ${n2}명이 하루에 ${h2}시간씩 일하면 며칠 만에 끝나나요?`, subtype: "work", html: "",
        answer: `${d2.n}일`, solution: `한 사람이 한 시간에 하는 일을 1이라 하면 전체 일은 ${n1} × ${h1} × ${d1} = ${n1 * h1 * d1}입니다. ${n2}명이 하루에 ${h2}시간이면 하루에 ${n2 * h2}이므로 ${n1 * h1 * d1} ÷ ${n2 * h2} = ${d2.n}일입니다.`,
        family: "wr-people", meta: { n1, h1, d1, n2, h2 }
      });
    }
  }
  const t = [randomInt(6, 20), randomInt(6, 24), randomInt(8, 30)], L = t.reduce((l, v) => lcm(l, v), 1), per = t.map((v) => L / v), T = q(L, per[0] + per[1] + per[2]);
  if (new Set(t).size < 3 || L > 2000 || T.d > 12) return c3WorkRate({ difficulty });
  return problem({
    prompt: `어떤 일을 A, B, C가 혼자 하면 각각 ${t[0]}일, ${t[1]}일, ${t[2]}일이 걸립니다. 세 사람이 함께 하면 며칠이 걸리나요?`, subtype: "work", html: "",
    answer: `${frText(T)}일`, solution: `전체 일을 ${L}(세 수의 최소공배수)로 두면 하루에 ${per.join(" + ")} = ${per[0] + per[1] + per[2]}만큼 합니다. ${L} ÷ ${per[0] + per[1] + per[2]} = ${frText(T)}일입니다.`,
    family: "wr-three", meta: { t: t.join(",") }
  });
}

// 시계의 시침과 분침이 이루는 각 — 분침은 1분에 6°, 시침은 1분에 1/2°, 분침이 1분에 11/2°씩 앞선다
function c3ClockAngleTime({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["angleAt", "overlap"]) : sample(["angleAt", "overlap", "opposite", "angleTimes", "ahead"]);
  const h = randomInt(1, 11);
  if (kind === "angleAt") {
    const m = randomInt(1, 59), raw = Math.abs(q(30 * h).sub(q(11 * m, 2)).v), ang = raw > 180 ? q(360).sub(q(Math.abs(30 * h * 2 - 11 * m), 2)) : q(Math.abs(30 * h * 2 - 11 * m), 2);
    return problem({
      prompt: `${h}시 ${m}분에 시계의 시침과 분침이 이루는 작은 쪽의 각은 몇 도인가요?`, subtype: "clock", html: "",
      answer: `${frText(ang)}°`, solution: `12시 방향에서 분침은 ${m} × 6 = ${6 * m}°, 시침은 ${h} × 30 + ${m} × 1/2 = ${frText(q(60 * h + m, 2))}°에 있습니다. 차는 ${frText(q(Math.abs(60 * h + m - 12 * m), 2))}°이고, 180°보다 크면 360°에서 뺍니다 — ${frText(ang)}°입니다.`,
      family: "ck-angle-at", meta: { h, m }
    });
  }
  if (kind === "overlap" || kind === "opposite") {
    // 분침이 시침을 따라잡는 각: 처음 차 30h (겹침) 또는 30h ± 180 (일직선)
    let target = kind === "overlap" ? 30 * h : 30 * h + 180;
    if (kind === "opposite" && target >= 330) target -= 360;
    const m = q(2 * target, 11);
    if (m.v < 0 || m.v >= 60) return c3ClockAngleTime({ difficulty });
    return problem({
      prompt: `${h}시와 ${h + 1}시 사이에 시계의 시침과 분침이 ${kind === "overlap" ? "겹쳐지는" : "일직선(반대 방향)이 되는"} 시각을 구하세요.`, subtype: "clock", html: "",
      answer: timeText(h, m), solution: `${h}시 정각에 분침은 시침보다 ${30 * h}° 뒤에 있고, 1분에 6 − 1/2 = 11/2°씩 따라잡습니다. ${kind === "overlap" ? `${30 * h}°` : `${target}°(겹친 뒤 180° 더)`}를 따라잡는 데 ${target} ÷ 11/2 = ${frText(m)}분이 걸리므로 ${timeText(h, m)}입니다.`,
      family: `ck-${kind}`, meta: { h }
    });
  }
  if (kind === "angleTimes") {
    // 분침이 따라잡아야 할 각 C = (30h ± θ)를 360으로 돌린 값 — 정각부터 1시간 안(C < 330)인 것만
    const th = sample([30, 40, 60, 80, 90, 100, 120]), mod = (v) => ((v % 360) + 360) % 360;
    const cs = [...new Set([mod(30 * h - th), mod(30 * h + th)])].filter((c) => c < 330).sort((u, v) => u - v);
    if (!cs.length) return c3ClockAngleTime({ difficulty });
    const list = cs.map((c) => q(2 * c, 11));
    return problem({
      prompt: `${h}시와 ${h + 1}시 사이에 시계의 시침과 분침이 이루는 각이 ${th}°가 되는 시각을 모두 구하세요.`, subtype: "clock", html: "",
      answer: list.map((m) => timeText(h, m)).join(", "), solution: `${h}시 정각에 분침은 시침보다 ${30 * h}° 뒤에 있고 1분에 11/2°씩 따라잡습니다. 각이 ${th}°가 되려면 분침이 시침보다 ${th}° 뒤에 있거나 ${th}° 앞서야 합니다 — 따라잡을 각은 ${cs.join("°, ")}°(한 바퀴 360°를 넘으면 360°를 뺌)이고, ÷ 11/2를 하면 ${list.map((m) => timeText(h, m)).join(", ")}입니다.`,
      family: "ck-angle-times", meta: { h, th }
    });
  }
  const th = sample([20, 50, 70, 110, 140, 150]), m = q(2 * (((30 * h + th) % 360)), 11);
  if (m.v >= 60) return c3ClockAngleTime({ difficulty });
  return problem({
    prompt: `${h}시 이후 처음으로 시계의 분침이 시침보다 ${th}° 앞서는 시각을 구하세요.`, subtype: "clock", html: "",
    answer: timeText(h, m), solution: `${h}시 정각에 분침은 시침보다 ${30 * h}° 뒤에 있습니다. ${th}° 앞서려면 ${30 * h} + ${th} = ${30 * h + th}°${30 * h + th >= 360 ? `(한 바퀴를 넘으니 360°를 빼 ${30 * h + th - 360}°)` : ""}를 따라잡아야 하고, 1분에 11/2°씩 따라잡으므로 ${frText(m)}분 — ${timeText(h, m)}입니다.`,
    family: "ck-ahead", meta: { h, th }
  });
}

// ════ 4단원 좌표평면과 그래프 ════
// 좌표평면 그림(눈금 −6~6)
const W0 = 250, S0 = 17, O0 = P(W0 / 2, W0 / 2);
const at = (x, y) => P(O0.x + x * S0, O0.y - y * S0);
const gridFig = (body, label = "좌표평면") => {
  let g = "";
  for (let i = -6; i <= 6; i += 1) {
    g += line(at(i, -6.5), at(i, 6.5), { color: "#d9e3df", width: 1 }) + line(at(-6.5, i), at(6.5, i), { color: "#d9e3df", width: 1 });
    if (i && i % 2 === 0) g += text(at(i, 0).x, at(i, 0).y + 12, i < 0 ? `−${-i}` : `${i}`, { size: 10, color: "#6b7b74" }) + text(at(0, i).x - 12, at(0, i).y, i < 0 ? `−${-i}` : `${i}`, { size: 10, color: "#6b7b74" });
  }
  g += line(at(-6.7, 0), at(6.7, 0), { width: 1.6 }) + line(at(0, -6.7), at(0, 6.7), { width: 1.6 }) + text(at(6.7, 0).x - 2, at(6.7, 0).y - 10, "x", { size: 12 }) + text(at(0, 6.7).x + 10, at(0, 6.7).y + 2, "y", { size: 12 }) + text(at(0, 0).x - 9, at(0, 0).y + 11, "O", { size: 11 });
  return svg(W0, W0, g + body, label);
};

function c3CoordinatePlane({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "reflect" : sample(["reflect", "move", "paramSym", "area", "quadrant"]);
  const nz = () => sample([-1, 1]) * randomInt(1, 7);
  if (kind === "reflect") {
    const a = nz(), b = nz(), how = sample(["x축", "y축", "원점", "직선 y = x"]);
    const [x, y] = how === "x축" ? [a, -b] : how === "y축" ? [-a, b] : how === "원점" ? [-a, -b] : [b, a];
    return problem({
      prompt: `점 ${pt(a, b)}을 ${how}에 대하여 대칭이동한 점의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: pt(x, y), solution: `${how === "x축" ? "x축 대칭은 y좌표의 부호만 바뀝니다" : how === "y축" ? "y축 대칭은 x좌표의 부호만 바뀝니다" : how === "원점" ? "원점 대칭은 두 좌표의 부호가 모두 바뀝니다" : "직선 y = x 대칭은 x좌표와 y좌표를 바꿉니다"}. ${pt(a, b)} → ${pt(x, y)}입니다.`,
      family: "cpl-reflect", meta: { a, b, how }
    });
  }
  if (kind === "move") {
    const a = nz(), b = nz(), p = nz(), r = nz(), sym = sample(["x축", "y축"]), [mx, my] = [a + p, b + r], [x, y] = sym === "x축" ? [mx, -my] : [-mx, my];
    return problem({
      prompt: `점 ${pt(a, b)}을 x축 방향으로 ${p}만큼, y축 방향으로 ${r}만큼 평행이동한 뒤, ${sym}에 대하여 대칭이동한 점의 좌표를 구하세요.`, subtype: "coord", html: "",
      answer: pt(x, y), solution: `평행이동하면 (${a} + ${p}, ${b} + ${r}) = ${pt(mx, my)}이고, ${sym}에 대하여 대칭이동하면 ${pt(x, y)}입니다.`.replace(/\+ -(\d)/g, "− $1"),
      family: "cpl-move", meta: { a, b, p, r, sym }
    });
  }
  if (kind === "paramSym") {
    const a = randomInt(-4, 6), b = randomInt(-4, 6), k = randomInt(1, 3), c = randomInt(-5, 5), how = sample(["x축", "y축", "원점"]);
    const Px = k * a - 1, Py = b + c, [Qx, Qy] = how === "x축" ? [Px, -Py] : how === "y축" ? [-Px, Py] : [-Px, -Py];
    const lx = `${k === 1 ? "" : k}a − 1`, ly = `b ${c < 0 ? "−" : "+"} ${Math.abs(c)}`.replace(" + 0", "");
    return problem({
      prompt: `점 P(${lx}, ${ly})와 점 Q${pt(Qx, Qy)}가 ${how}에 대하여 대칭일 때 a, b의 값을 구하세요.`, subtype: "coord", html: "",
      answer: `a = ${a}, b = ${b}`, solution: `Q를 ${how}에 대하여 대칭이동하면 P = ${pt(Px, Py)}입니다. ${lx} = ${Px}에서 a = ${a}, ${ly} = ${Py}에서 b = ${b}입니다.`,
      family: "cpl-param-sym", meta: { k, c, how, Qx, Qy }
    });
  }
  if (kind === "area") {
    for (let tries = 0; tries < 100; tries += 1) {
      const pts = [[nz(), nz()], [nz(), nz()], [nz(), nz()]], A2 = Math.abs(pts[0][0] * (pts[1][1] - pts[2][1]) + pts[1][0] * (pts[2][1] - pts[0][1]) + pts[2][0] * (pts[0][1] - pts[1][1]));
      if (A2 < 8) continue;
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), W = Math.max(...xs) - Math.min(...xs), H = Math.max(...ys) - Math.min(...ys);
      return problem({
        prompt: `좌표평면 위의 세 점 A${pt(...pts[0])}, B${pt(...pts[1])}, C${pt(...pts[2])}을 꼭짓점으로 하는 삼각형 ABC의 넓이를 구하세요.`, subtype: "coord", html: "",
        answer: frText(q(A2, 2)), solution: `세 점을 둘러싸는 직사각형(가로 ${W}, 세로 ${H}, 넓이 ${W * H})에서 바깥쪽 직각삼각형들의 넓이를 빼면 ${frText(q(A2, 2))}입니다.`,
        family: "cpl-area", meta: { pts: pts.flat().join(",") }
      });
    }
  }
  const sx = sample([1, -1]), sy = sample([1, -1]), quad = (x, y) => (x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3));
  const forms = [["−a", "ab", (a, b) => [-a, a * b]], ["b", "a − b", (a, b) => [b, a - b]], ["ab", "b", (a, b) => [a * b, b]], ["−b", "−a", (a, b) => [-b, -a]]];
  const [fx, fy, f] = sample(forms), a = sx * 3, b = sy * 5;
  const [X, Y] = f(a, b);
  if (X === 0 || Y === 0) return c3CoordinatePlane({ difficulty });
  return problem({
    prompt: `점 (a, b)가 제${quad(a, b)}사분면 위의 점일 때, 점 (${fx}, ${fy})는 제 몇 사분면 위의 점인가요?`, subtype: "coord", html: "",
    answer: `제${quad(X, Y)}사분면`, solution: `제${quad(a, b)}사분면이면 a ${a > 0 ? ">" : "<"} 0, b ${b > 0 ? ">" : "<"} 0입니다. 그러면 ${fx}${X > 0 ? " > 0" : " < 0"}, ${fy}${Y > 0 ? " > 0" : " < 0"}이므로 제${quad(X, Y)}사분면입니다.`,
    family: "cpl-quadrant", meta: { a, b, fx, fy }
  });
}

function c3LineEquation({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["twoPoints", "slopePoint"]) : sample(["twoPoints", "slopePoint", "intercepts", "graph", "triangle", "collinear"]);
  for (let tries = 0; tries < 300; tries += 1) {
    const x1 = randomInt(-5, 5), y1 = randomInt(-5, 5), dx = sample([1, 2, 3, 4]) * sample([1, -1]), dy = randomInt(-6, 6), x2 = x1 + dx, y2 = y1 + dy;
    const m = q(dy, dx), n = q(y1).sub(m.mul(x1));
    if (kind === "twoPoints") return problem({
      prompt: `두 점 ${pt(x1, y1)}, ${pt(x2, y2)}를 지나는 직선의 방정식을 y = ax + b 꼴로 구하세요.`, subtype: "line", html: "",
      answer: lineText(m, n), solution: `기울기 = (y의 증가량) ÷ (x의 증가량) = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${fr(m)}입니다. 점 ${pt(x1, y1)}을 넣으면 ${y1} = ${sg(m)} × ${sg(x1)} + b, b = ${fr(n)} — ${lineText(m, n)}입니다.`.replace(/− -(\d)/g, "+ $1"),
      family: "le-two-points", meta: { x1, y1, x2, y2 }
    });
    if (kind === "slopePoint") {
      if (dy === 0) continue;
      return problem({
        prompt: `기울기가 ${fr(m)}이고 점 ${pt(x1, y1)}을 지나는 직선의 방정식을 y = ax + b 꼴로 구하세요.`, subtype: "line", html: "",
        answer: lineText(m, n), solution: `y = ${mx(m)} + b에 x = ${x1}, y = ${y1}을 넣으면 b = ${y1} − ${sg(m)} × ${sg(x1)} = ${fr(n)}입니다. 그래서 ${lineText(m, n)}입니다.`,
        family: "le-slope-point", meta: { m: fr(m), x1, y1 }
      });
    }
    if (kind === "intercepts") {
      const p = sample([-1, 1]) * randomInt(1, 8), r = sample([-1, 1]) * randomInt(1, 8), mm = q(-r, p);
      return problem({
        prompt: `x절편이 ${p}, y절편이 ${r}인 직선의 방정식을 y = ax + b 꼴로 구하세요.`, subtype: "line", html: "",
        answer: lineText(mm, r), solution: `두 점 (${p}, 0), (0, ${r})을 지나므로 기울기는 (${r} − 0) ÷ (0 − ${p}) = ${fr(mm)}, y절편이 ${r}입니다. ${lineText(mm, r)}입니다.`.replace(/− -(\d)/g, "+ $1"),
        family: "le-intercepts", meta: { p, r }
      });
    }
    if (kind === "graph") {
      if (dy === 0 || Math.abs(x2) > 6 || Math.abs(y2) > 6 || Math.abs(dx) < 2 && Math.abs(dy) < 2) continue;
      const ext = (t) => P(at(x1, y1).x + (at(x2, y2).x - at(x1, y1).x) * t, at(x1, y1).y + (at(x2, y2).y - at(x1, y1).y) * t);
      // 그림 칸 밖으로 나가지 않게 자른 두 끝
      const ts = [-6, 6].flatMap((e) => [(e - x1) / dx, (e - y1) / dy]).sort((u, v) => u - v), tLo = ts[1], tHi = ts[2];
      const body = line(ext(tLo), ext(tHi), { color: GREEN, width: 2.4 }) + dot(at(x1, y1), 4, MARK) + dot(at(x2, y2), 4, MARK);
      return problem({
        prompt: `그림의 직선은 표시한 두 점(눈금 위의 점)을 지납니다. 이 직선의 방정식을 y = ax + b 꼴로 구하세요.`, subtype: "line", html: gridFig(body, "직선 그래프"),
        answer: lineText(m, n), solution: `두 점은 ${pt(x1, y1)}, ${pt(x2, y2)}입니다. 기울기 = ${sg(dy)} ÷ ${sg(dx)} = ${fr(m)}, 점을 넣어 y절편 ${fr(n)} — ${lineText(m, n)}입니다.`,
        family: "le-graph", meta: { x1, y1, x2, y2 }
      });
    }
    if (kind === "triangle") {
      const p = randomInt(1, 9) * sample([1, -1]), r = randomInt(1, 9) * sample([1, -1]), mm = q(-r, p), area = q(Math.abs(p * r), 2);
      return problem({
        prompt: `직선 ${lineText(mm, r)}와 x축, y축으로 둘러싸인 삼각형의 넓이를 구하세요.`, subtype: "line", html: "",
        answer: frText(area), solution: `y = 0을 넣으면 x절편 ${p}, x = 0이면 y절편 ${r}입니다. 두 축과 만드는 직각삼각형의 넓이는 ${Math.abs(p)} × ${Math.abs(r)} ÷ 2 = ${frText(area)}입니다.`,
        family: "le-triangle", meta: { p, r }
      });
    }
    // 세 점이 한 직선 위
    if (dy === 0) continue;
    const t = sample([2, 3, -1, -2]), x3 = x1 + dx * t, y3 = y1 + dy * t;
    return problem({
      prompt: `세 점 ${pt(x1, y1)}, ${pt(x2, y2)}, (${x3}, k)가 한 직선 위에 있을 때 k의 값을 구하세요.`, subtype: "line", html: "",
      answer: `${y3}`, solution: `두 점을 지나는 직선의 기울기는 ${fr(m)}입니다. 세 번째 점도 같은 기울기여야 하므로 (k − ${y1}) ÷ (${x3} − ${x1}) = ${fr(m)}, k = ${y3}입니다.`.replace(/− -(\d)/g, "+ $1"),
      family: "le-collinear", meta: { x1, y1, x2, y2, x3 }
    });
  }
  return c3LineEquation({ difficulty: 1 });
}

function c3ProportionGraph({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["direct", "inverse"]) : sample(["direct", "inverse", "meet", "rectArea", "pointOn"]);
  const nz = () => sample([-1, 1]) * randomInt(1, 6);
  if (kind === "direct") {
    const x0 = nz(), a = q(randomInt(-6, 6) || 2, sample([1, 1, 2, 3])), y0 = a.mul(x0), x1 = nz();
    return problem({
      prompt: `y가 x에 정비례하고, 그래프가 점 ${pt(x0, y0)}을 지납니다. x = ${x1}일 때 y의 값을 구하세요.`, subtype: "graph", html: "",
      answer: fr(a.mul(x1)), solution: `y = ax에 넣으면 ${fr(y0)} = a × ${sg(x0)}, a = ${fr(a)}입니다. x = ${x1}이면 y = ${sg(a)} × ${sg(x1)} = ${fr(a.mul(x1))}입니다.`,
      family: "pg-direct", meta: { x0, y0: fr(y0), x1 }
    });
  }
  if (kind === "inverse" || kind === "pointOn") {
    const x0 = nz(), y0 = nz(), k = x0 * y0, divs = range(1, Math.abs(k)).filter((d) => Math.abs(k) % d === 0 && d !== Math.abs(x0)), x1 = sample(divs.length ? divs : [1]) * sample([1, -1]);
    if (kind === "inverse") return problem({
      prompt: `y가 x에 반비례하고, 그래프가 점 ${pt(x0, y0)}을 지납니다. x = ${x1}일 때 y의 값을 구하세요.`, subtype: "graph", html: "",
      answer: fr(q(k, x1)), solution: `y = a/x에 넣으면 a = ${sg(x0)} × ${sg(y0)} = ${k}입니다. x = ${x1}이면 y = ${sg(k)} ÷ ${sg(x1)} = ${fr(q(k, x1))}입니다.`.replace("a/x", "a ÷ x"),
      family: "pg-inverse", meta: { x0, y0, x1 }
    });
    const cnt = range(-Math.abs(k), Math.abs(k)).filter((x) => x !== 0 && k % x === 0).length;
    return problem({
      prompt: `반비례 그래프가 점 ${pt(x0, y0)}을 지납니다. 이 그래프 위의 점 가운데 x좌표와 y좌표가 모두 정수인 점은 몇 개인가요?`, subtype: "graph", html: "",
      answer: `${cnt}개`, solution: `xy = ${k}이므로 x가 ${Math.abs(k)}의 약수(음수 포함)이면 y도 정수입니다. ${Math.abs(k)}의 약수는 ${range(1, Math.abs(k)).filter((d) => k % d === 0).length}개, 음수까지 ${cnt}개입니다.`,
      family: "pg-point-on", meta: { k }
    });
  }
  if (kind === "meet") {
    const p = randomInt(1, 6), r = nz(), a = q(r, p), k = p * r;
    return problem({
      prompt: `정비례 y = ax의 그래프와 반비례 그래프 xy = k가 점 (${p}, ${r})에서 만납니다. 두 그래프가 만나는 다른 한 점의 좌표와 a, k의 값을 구하세요.`, subtype: "graph", html: "",
      answer: `${pt(-p, -r)}, a = ${fr(a)}, k = ${k}`, solution: `점을 넣으면 a = ${sg(r)} ÷ ${p} = ${fr(a)}, k = ${p} × ${sg(r)} = ${k}입니다. 두 그래프는 모두 원점에 대하여 대칭이라 다른 한 점은 ${pt(-p, -r)}입니다.`,
      family: "pg-meet", meta: { p, r }
    });
  }
  const k = randomInt(2, 12) * sample([1, -1]), x0 = sample(range(1, Math.abs(k)).filter((d) => k % d === 0));
  return problem({
    prompt: `반비례 그래프 xy = ${k} 위의 점 P에서 x축, y축에 수선을 그어 원점과 함께 직사각형을 만들었습니다. P의 x좌표가 ${x0}일 때와 ${Math.abs(k)}일 때 직사각형의 넓이를 각각 구하세요.`, subtype: "graph", html: "",
    answer: `${Math.abs(k)}, ${Math.abs(k)}`, solution: `직사각형의 가로는 |x|, 세로는 |y|이고 |x| × |y| = |xy| = ${Math.abs(k)}입니다. P가 어디에 있든 넓이는 늘 ${Math.abs(k)}입니다.`,
    family: "pg-rect-area", meta: { k, x0 }
  });
}

export const COURSE3_A3_GENERATORS = plainText({
  c3CostPrice, c3PercentChange, c3AverageSpeed, c3StrideTrain, c3NewtonGrass,
  c3ProportionChain, c3ProportionWord, c3WorkRate, c3ClockAngleTime,
  c3CoordinatePlane, c3LineEquation, c3ProportionGraph
});
export const COURSE3_A3_TYPE_ROWS = [
  ["c3-cost-price", "number", "비와 농도", "원가·정가·판매가", "c3CostPrice"],
  ["c3-percent-change", "number", "비와 농도", "늘고 준 비율로 작년·올해 구하기", "c3PercentChange"],
  ["c3-average-speed", "number", "속력", "평균속력", "c3AverageSpeed"],
  ["c3-stride-train", "number", "속력", "보폭과 기차 길이", "c3StrideTrain"],
  ["c3-newton-grass", "number", "속력", "뉴턴의 목장(늘어나는 양)", "c3NewtonGrass"],
  ["c3-proportion-chain", "number", "비례식", "비례식과 연비", "c3ProportionChain"],
  ["c3-proportion-word", "number", "비례식", "비례식의 활용", "c3ProportionWord"],
  ["c3-work-rate", "number", "비례식", "일의 양과 최소공배수", "c3WorkRate"],
  ["c3-clock-angle-time", "number", "비례식", "시침과 분침이 이루는 각과 시각", "c3ClockAngleTime"],
  ["c3-coordinate-plane", "number", "좌표평면", "좌표평면과 대칭·평행이동", "c3CoordinatePlane"],
  ["c3-line-equation", "number", "좌표평면", "직선의 방정식과 기울기", "c3LineEquation"],
  ["c3-proportion-graph", "number", "좌표평면", "정비례와 반비례 그래프", "c3ProportionGraph"]
];
export const COURSE3_A3_GUIDES = Object.freeze({
  "c3-cost-price": "원가를 x(또는 100)로 두고 정가 = 원가 × (1 + 이익률), 판매가 = 정가 × (1 − 할인율)로 이어 씁니다.",
  "c3-percent-change": "작년 두 무리를 x, y로 두고 「합」과 「늘고 준 양」 두 식을 세웁니다 — 늘고 준 양은 x × 비율.",
  "c3-average-speed": "평균속력 = 전체 거리 ÷ 전체 시간 — 빠르기들의 평균이 아닙니다. 거리를 빠르기들의 최소공배수로 두면 편합니다.",
  "c3-stride-train": "기차가 다리를 완전히 건너면 다리 + 기차 길이만큼 갑니다. 보폭은 같은 거리의 걸음 수와 거꾸로 비.",
  "c3-newton-grass": "처음 양 + 하루에 느는 양 × 날수 = 먹는 양 — 두 경우의 차로 하루에 느는 양부터 구합니다.",
  "c3-proportion-chain": "ax = by = cz이면 모두 a, b, c의 최소공배수로 두어 x, y, z를 구합니다. 비례식은 안쪽 곱 = 바깥쪽 곱.",
  "c3-proportion-word": "처음 양을 비의 수 × x로 두고, 바뀐 뒤의 비로 비례식을 세웁니다.",
  "c3-work-rate": "전체 일을 걸리는 시간들의 최소공배수로 두면 한 시간(하루)에 하는 일이 자연수가 됩니다.",
  "c3-clock-angle-time": "분침은 1분에 6°, 시침은 1/2° — 분침이 1분에 11/2°씩 시침을 따라잡습니다.",
  "c3-coordinate-plane": "x축 대칭은 y좌표, y축 대칭은 x좌표, 원점 대칭은 두 좌표의 부호가 바뀝니다.",
  "c3-line-equation": "기울기 = (y의 증가량) ÷ (x의 증가량), 지나는 한 점을 넣어 y절편을 구합니다.",
  "c3-proportion-graph": "정비례 y = ax는 원점을 지나는 직선, 반비례 xy = k는 곡선 — 지나는 점을 넣어 a, k를 구합니다."
});
