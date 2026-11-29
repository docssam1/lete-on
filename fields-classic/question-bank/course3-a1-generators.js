// 3과정 A1 「나머지정리와 지렛대의 원리」 교재(N20 신판) 유사문제 생성기. 약속은 G1~G4 생성기와 같다(공용 도구 course3-kit.js).
// 문제·수는 모두 새로 지은 것이다. 대수 문제는 글로만 내고(2과정 원칙), 번분수처럼 수식 모양이 곧 문제인 것만 수식 그림을 붙인다.
// 셈은 모두 자연수·분수(Q)로 정확히 하고, 개수·가장 작은 수는 직접 하나씩 세어(시뮬레이션) 답을 낸다.
import { plainText } from "./course2-plain.js?v=20261122zi";
import { frac, rowPart, part, expr } from "./math-markup.js?v=20261129j";
import { randomInt, sample, gcd, lcm, q, ratioText, num, mixedText, problem } from "./course3-kit.js?v=20261129i";

const frText = (v) => mixedText(q(v));
const hasBatchim = (w) => { const c = String(w).charCodeAt(String(w).length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0; };
const numBatchim = (t) => { const m = String(t).match(/(\d+)\D*$/); if (!m) return hasBatchim(t); const d = m[1].replace(/0+$/, ""); if (d.length < m[1].length) return true; return "013678".includes(d.slice(-1)); };
const josaOf = (t, yes, no) => `${t}${(/\d$/.test(String(t)) ? numBatchim(t) : hasBatchim(t)) ? yes : no}`;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const countIf = (a, b, ok) => range(a, b).filter(ok).length;
const firstIf = (a, ok, limit = 100000) => { for (let n = a; n <= limit; n += 1) if (ok(n)) return n; return null; };

// ════ 1단원 나머지 정리 ════
// 1. 몫과 나머지가 같은 수
function c3QuotientRemainderEqual({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "count" : sample(["count", "above", "twoDigit"]);
  const d = randomInt(7, 35);
  if (kind === "count") {
    return problem({
      prompt: `${d}로 나누었을 때 몫과 나머지가 같은 자연수는 모두 몇 개인가요?`, subtype: "remainder", html: "",
      answer: `${d - 1}개`,
      solution: `몫과 나머지를 □라 하면 수 = ${d} × □ + □ = ${d + 1} × □입니다. 나머지는 ${d}보다 작아야 하고 0이면 자연수가 아니므로 □ = 1, 2, …, ${d - 1} — 모두 ${d - 1}개입니다.`,
      family: "qr-count", meta: { d }
    });
  }
  if (kind === "above") {
    const low = sample([100, 200, 300]), lo = Math.floor(low / (d + 1)) + 1, cnt = Math.max(0, d - lo);
    if (cnt <= 0) return c3QuotientRemainderEqual({ difficulty: 1 });
    return problem({
      prompt: `${low}보다 큰 자연수 가운데 ${d}로 나누었을 때 몫과 나머지가 같은 수는 모두 몇 개인가요?`, subtype: "remainder", html: "",
      answer: `${cnt}개`,
      solution: `수 = ${d + 1} × □(□ = 1, …, ${d - 1})입니다. ${d + 1} × □ > ${low}이려면 □ ≥ ${lo}이므로 □ = ${lo}, …, ${d - 1} — ${cnt}개입니다.`,
      family: "qr-above", meta: { d, low }
    });
  }
  for (let tries = 0; tries < 80; tries += 1) {
    const dd = randomInt(9, 20), m = randomInt(4, 9), r = randomInt(1, m - 1);
    const list = range(1, dd - 1).map((k) => (dd + 1) * k).filter((n) => n >= 10 && n <= 99 && n % m === r);
    if (list.length !== 1) continue;
    return problem({
      prompt: `어떤 두 자리 수를 ${dd}로 나누었더니 몫과 나머지가 같았고, ${josaOf(m, "으로", "로")} 나누었더니 나머지가 ${josaOf(r, "이었", "였")}습니다. 이 수를 구하세요.`, subtype: "remainder", html: "",
      answer: `${list[0]}`,
      solution: `몫과 나머지가 같으면 수는 ${dd + 1}의 배수(${dd + 1} × 1, ${dd + 1} × 2, …)입니다. 두 자리 수는 ${range(1, dd - 1).map((k) => (dd + 1) * k).filter((n) => n >= 10 && n <= 99).join(", ")}이고, 그중 ${josaOf(m, "으로", "로")} 나눈 나머지가 ${r}인 수는 ${list[0]}입니다.`,
      family: "qr-two-digit", meta: { dd, m, r }
    });
  }
  return c3QuotientRemainderEqual({ difficulty: 1 });
}

// 2. 나머지가 같은 수 세기(양의 나머지·음의 나머지)
function c3RemainderCount({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "upto" : sample(["upto", "between", "negative", "both"]);
  const d = randomInt(3, 13), r = randomInt(1, d - 1);
  if (kind === "upto") {
    const N = sample([100, 150, 200, 300, 400]), c = countIf(1, N, (n) => n % d === r);
    return problem({
      prompt: `${N} 이하의 자연수 가운데 ${josaOf(d, "으로", "로")} 나누어 ${josaOf(r, "이", "가")} 남는 수는 모두 몇 개인가요?`, subtype: "remainder", html: "",
      answer: `${c}개`,
      solution: `${d} × □ + ${r} ≤ ${N}에서 □ ≤ ${num((N - r) / d)}, □ = 0, 1, …, ${Math.floor((N - r) / d)}이므로 ${c}개입니다.`,
      family: "rem-upto", meta: { d, r, N }
    });
  }
  if (kind === "between") {
    const a = randomInt(20, 90), b = a + randomInt(100, 250), c = countIf(a, b, (n) => n % d === r);
    const first = firstIf(a, (n) => n % d === r), last = b - ((b - r) % d + d) % d;
    return problem({
      prompt: `${a}부터 ${b}까지의 자연수 가운데 ${josaOf(d, "으로", "로")} 나누어 ${josaOf(r, "이", "가")} 남는 수는 모두 몇 개인가요?`, subtype: "remainder", html: "",
      answer: `${c}개`,
      solution: `조건을 만족하는 가장 작은 수는 ${first}, 가장 큰 수는 ${last}입니다. ${d}씩 커지므로 (${last} − ${first}) ÷ ${d} + 1 = ${c}개입니다.`,
      family: "rem-between", meta: { d, r, a, b }
    });
  }
  if (kind === "negative") {
    const short = d - r, N = sample([100, 200, 300]), c = countIf(1, N, (n) => n % d === r);
    return problem({
      prompt: `${josaOf(d, "으로", "로")} 나누면 ${short}만큼 모자라는 수(${d}의 배수보다 ${short} 작은 수) 가운데 ${N} 이하의 자연수는 몇 개인가요? 또 이 수들을 ${josaOf(d, "으로", "로")} 나눈 나머지는 얼마인가요?`, subtype: "remainder", html: "",
      answer: `${c}개, 나머지 ${r}`,
      solution: `${d} × □ − ${short} = ${d} × (□ − 1) + ${r}이므로 ${d}로 나누면 ${josaOf(r, "이", "가")} 남는 수와 같습니다(음의 나머지 −${short} = 양의 나머지 ${r}). ${N} 이하에서 ${d}로 나누어 ${josaOf(r, "이", "가")} 남는 수는 ${c}개입니다.`,
      family: "rem-negative", meta: { d, r, N }
    });
  }
  // both: 두 조건이 모두 「같은 나머지」 — 최소공배수로 나누어 같은 나머지
  for (let tries = 0; tries < 60; tries += 1) {
    const a = randomInt(3, 9), b = randomInt(3, 9), rr = randomInt(1, Math.min(a, b) - 1), N = sample([200, 300, 500]);
    if (a === b || gcd(a, b) > 2 || rr < 1) continue;
    const L = lcm(a, b), c = countIf(1, N, (n) => n % a === rr && n % b === rr);
    return problem({
      prompt: `${N} 이하의 자연수 가운데 ${josaOf(a, "으로", "로")} 나누어도 ${josaOf(b, "으로", "로")} 나누어도 ${josaOf(rr, "이", "가")} 남는 수는 모두 몇 개인가요?`, subtype: "remainder", html: "",
      answer: `${c}개`,
      solution: `${rr}을 빼면 ${a}와 ${b}의 공배수 — 최소공배수 ${L}의 배수입니다. 그래서 수는 ${L} × □ + ${rr}이고, 1 ≤ ${L} × □ + ${rr} ≤ ${N}에서 □ = 0, 1, …, ${Math.floor((N - rr) / L)}이므로 ${c}개입니다.`.replace(`${rr}을 빼면`, `${josaOf(rr, "을", "를")} 빼면`),
      family: "rem-both", meta: { a, b, rr, N }
    });
  }
  return c3RemainderCount({ difficulty: 1 });
}

// 3. 나머지가 같거나 부족한 수가 같은 수(최소공배수)
function c3CrtSame({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["short", "same"]) : sample(["short", "same", "fourDigit", "rangeCount", "notCount"]);
  const pairs = [[3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [3, 5], [4, 7], [5, 8], [6, 9], [4, 6], [6, 8]];
  const [a, b] = sample(pairs), L = lcm(a, b);
  if (kind === "short" || kind === "fourDigit") {
    const k = randomInt(1, Math.min(a, b) - 1), n0 = L - k, ra = a - k, rb = b - k;
    const ans = kind === "short" ? n0 : firstIf(1000, (n) => n % a === ra && n % b === rb);
    return problem({
      prompt: `${josaOf(a, "으로", "로")} 나누면 나머지가 ${ra}, ${josaOf(b, "으로", "로")} 나누면 나머지가 ${rb}인 수 가운데 ${kind === "short" ? "가장 작은 자연수" : "가장 작은 네 자리 수"}를 구하세요.`, subtype: "crt", html: "",
      answer: `${ans}`,
      solution: `${a}로 나누어도 ${b}로 나누어도 ${k}만큼 모자랍니다(${a} − ${ra} = ${b} − ${rb} = ${k}). 그래서 수 + ${k}는 ${a}와 ${b}의 공배수, 수 = ${L} × □ − ${k}입니다. ${kind === "short" ? `가장 작은 수는 ${L} − ${k} = ${n0}` : `${L} × □ − ${k} ≥ 1000에서 □ = ${Math.ceil((1000 + k) / L)}, 수 = ${ans}`}입니다.`,
      family: `crt-${kind}`, meta: { a, b, k }
    });
  }
  if (kind === "same") {
    const r = randomInt(1, Math.min(a, b) - 1), low = sample([100, 200, 500]), ans = firstIf(low + 1, (n) => n % a === r && n % b === r);
    return problem({
      prompt: `${josaOf(a, "으로", "로")} 나누어도 ${josaOf(b, "으로", "로")} 나누어도 ${josaOf(r, "이", "가")} 남는 수 가운데 ${low}보다 큰 가장 작은 수를 구하세요.`, subtype: "crt", html: "",
      answer: `${ans}`,
      solution: `수 − ${r}은 ${a}와 ${b}의 공배수 — ${L}의 배수입니다. 수 = ${L} × □ + ${r} > ${low}에서 가장 작은 □는 ${Math.floor((low - r) / L) + 1}, 수 = ${ans}입니다.`.replace(`수 − ${r}은`, `수 − ${josaOf(r, "은", "는")}`),
      family: "crt-same", meta: { a, b, r }
    });
  }
  if (kind === "rangeCount") {
    const k = randomInt(1, Math.min(a, b) - 1), lo = randomInt(10, 20) * 10, hi = lo + randomInt(5, 12) * 10, c = countIf(lo, hi - 1, (n) => (n + k) % L === 0);
    return problem({
      prompt: `${lo}명 이상 ${hi}명 미만의 학생이 줄을 서는데, ${a}명씩 서면 ${k}명이 모자라고 ${b}명씩 서도 ${k}명이 모자랍니다. 학생 수가 될 수 있는 수는 모두 몇 가지인가요?`, subtype: "crt", html: "",
      answer: `${c}가지`,
      solution: `학생 수 + ${k}는 ${a}와 ${b}의 공배수 — ${L}의 배수입니다. ${lo} 이상 ${hi} 미만에서 ${L} × □ − ${k}인 수를 세면 ${countIf(lo, hi - 1, (n) => (n + k) % L === 0) ? range(lo, hi - 1).filter((n) => (n + k) % L === 0).join(", ") : "없음"} — ${c}가지입니다.`,
      family: "crt-range", meta: { a, b, k }
    });
  }
  const ra = randomInt(0, a - 1), rb = randomInt(0, b - 1), N = 100;
  const c = countIf(1, N, (n) => n % a !== ra && n % b !== rb), A = countIf(1, N, (n) => n % a === ra), B = countIf(1, N, (n) => n % b === rb), AB = countIf(1, N, (n) => n % a === ra && n % b === rb);
  return problem({
    prompt: `${N} 이하의 자연수 가운데 ${josaOf(a, "으로", "로")} 나눈 나머지가 ${josaOf(ra, "이", "가")} 아니고, ${josaOf(b, "으로", "로")} 나눈 나머지도 ${josaOf(rb, "이", "가")} 아닌 수는 모두 몇 개인가요?`, subtype: "crt", html: "",
    answer: `${c}개`,
    solution: `${josaOf(a, "으로", "로")} 나눈 나머지가 ${ra}인 수 ${A}개, ${josaOf(b, "으로", "로")} 나눈 나머지가 ${rb}인 수 ${B}개, 둘 다인 수(${L}마다 하나) ${AB}개입니다. 둘 중 하나라도 해당하는 수는 ${A} + ${B} − ${AB} = ${A + B - AB}개이므로 ${N} − ${A + B - AB} = ${c}개입니다.`,
    family: "crt-not", meta: { a, b, ra, rb }
  });
}

// 4. 나머지가 서로 다른 조건(차례로 맞추기)
function c3CrtDiff({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "smallest" : sample(["smallest", "nth", "three", "shift", "range"]);
  for (let tries = 0; tries < 100; tries += 1) {
    const a = randomInt(3, 9), b = randomInt(4, 11);
    if (a >= b || gcd(a, b) !== 1) continue;
    const ra = randomInt(1, a - 1), rb = randomInt(1, b - 1);
    if (b - rb === a - ra) continue;   // 「모자라는 수가 같은」 꼴은 c3CrtSame
    const L = a * b, n0 = firstIf(1, (n) => n % a === ra && n % b === rb);
    if (kind === "smallest") return problem({
      prompt: `어떤 자연수를 ${josaOf(a, "으로", "로")} 나누면 ${josaOf(ra, "이", "가")} 남고, ${josaOf(b, "으로", "로")} 나누면 ${josaOf(rb, "이", "가")} 남습니다. 이런 수 가운데 가장 작은 수를 구하세요.`, subtype: "crt", html: "",
      answer: `${n0}`,
      solution: `${josaOf(b, "으로", "로")} 나누어 ${josaOf(rb, "이", "가")} 남는 수 ${rb}, ${rb + b}, ${rb + 2 * b}, …를 차례로 ${josaOf(a, "으로", "로")} 나누어 보면 처음으로 ${josaOf(ra, "이", "가")} 남는 수가 ${n0}입니다. 이런 수는 ${a} × ${b} = ${L}마다 다시 나옵니다.`,
      family: "crtd-smallest", meta: { a, b, ra, rb }
    });
    if (kind === "nth") {
      const k = randomInt(5, 25), ans = n0 + L * (k - 1);
      return problem({
        prompt: `${josaOf(a, "으로", "로")} 나누면 ${josaOf(ra, "이", "가")} 남고 ${josaOf(b, "으로", "로")} 나누면 ${josaOf(rb, "이", "가")} 남는 자연수 가운데 ${k}번째로 작은 수를 구하세요.`, subtype: "crt", html: "",
        answer: `${ans}`,
        solution: `가장 작은 수는 ${n0}이고, 이런 수는 ${a}와 ${b}의 최소공배수 ${L}마다 나옵니다. ${k}번째 수 = ${n0} + ${L} × ${k - 1} = ${ans}입니다.`,
        family: "crtd-nth", meta: { a, b, ra, rb, k }
      });
    }
    if (kind === "range") {
      const lo = randomInt(15, 30) * 10, hi = lo + 100, list = range(lo, hi - 1).filter((n) => n % a === ra && n % b === rb);
      if (!list.length) continue;
      return problem({
        prompt: `${lo}명 이상 ${hi}명 미만의 학생이 모였습니다. ${a}명씩 모둠을 만들면 ${ra}명이 남고, ${b}명씩 모둠을 만들면 ${rb}명이 남습니다. 학생 수를 모두 구하세요.`, subtype: "crt", html: "",
        answer: list.map((n) => `${n}명`).join(", "),
        solution: `조건을 만족하는 가장 작은 수 ${n0}에서 ${L}씩 커지는 수 가운데 ${lo} 이상 ${hi} 미만인 것은 ${list.join(", ")}입니다.`,
        family: "crtd-range", meta: { a, b, ra, rb }
      });
    }
    if (kind === "shift") {
      // n + a가 b의 배수, n + b가 a의 배수 → n + a + b가 a·b의 배수
      const x = randomInt(3, 13), y = randomInt(3, 17);
      if (x === y || gcd(x, y) !== 1 || x * y - x - y <= 0) continue;
      const n1 = x * y - x - y;
      return problem({
        prompt: `자연수 n에 대하여 n + ${josaOf(x, "이", "가")} ${y}의 배수이고, n + ${josaOf(y, "이", "가")} ${x}의 배수입니다. 이런 n 가운데 가장 작은 수를 구하세요.`, subtype: "crt", html: "",
        answer: `${n1}`,
        solution: `n + ${x} + ${y}는 (n + ${x}) + ${y}라 ${y}의 배수이고, (n + ${y}) + ${x}라 ${x}의 배수이기도 합니다. ${x}와 ${y}는 서로소라 n + ${x + y}는 ${x * y}의 배수 — 가장 작은 n = ${x * y} − ${x + y} = ${n1}입니다.`,
        family: "crtd-shift", meta: { x, y }
      });
    }
    // three
    const c = sample([5, 7, 11].filter((v) => v !== a && v !== b && gcd(v, a * b) === 1));
    if (!c) continue;
    const rc = randomInt(1, c - 1), n3 = firstIf(1, (n) => n % a === ra && n % b === rb && n % c === rc);
    return problem({
      prompt: `${josaOf(a, "으로", "로")} 나누면 ${josaOf(ra, "이", "가")} 남고, ${josaOf(b, "으로", "로")} 나누면 ${josaOf(rb, "이", "가")} 남고, ${josaOf(c, "으로", "로")} 나누면 ${josaOf(rc, "이", "가")} 남는 가장 작은 자연수를 구하세요.`, subtype: "crt", html: "",
      answer: `${n3}`,
      solution: `먼저 앞의 두 조건을 만족하는 수는 ${n0}, ${n0 + L}, ${n0 + 2 * L}, … (${L}마다)입니다. 이 수들을 차례로 ${josaOf(c, "으로", "로")} 나누어 보면 처음으로 ${josaOf(rc, "이", "가")} 남는 수가 ${n3}입니다.`,
      family: "crtd-three", meta: { a, b, c, ra, rb, rc }
    });
  }
  return c3CrtDiff({ difficulty: 1 });
}

// 5. 둥글게 앉아 건너뛰며 부르기
function c3CircleSkip({ difficulty = 2 }) {
  for (let tries = 0; tries < 60; tries += 1) {
    const N = sample([30, 40, 50, 60, 80, 90, 100, 120]), s = randomInt(3, 16), start = randomInt(1, 5);
    const g = gcd(N, s);
    if (g === 1 && difficulty >= 2 && Math.random() < 0.5) continue;
    const called = N / g, ask = difficulty <= 1 ? "called" : sample(["called", "missed", "kth"]);
    const seq = (k) => ((start - 1 + s * (k - 1)) % N) + 1;
    const k = randomInt(3, called), kth = seq(k);
    return problem({
      prompt: `${N}명이 1번부터 ${N}번까지 차례로 둥글게 둘러앉아 있습니다. ${start}번 → ${seq(2)}번 → ${seq(3)}번 → ⋯처럼 ${s}명씩 건너가며 이름을 부르다가, 이미 부른 사람이 다시 불리면 멈춥니다. ${ask === "called" ? "이름이 불린 사람은 모두 몇 명인가요?" : ask === "missed" ? "끝까지 한 번도 불리지 않은 사람은 몇 명인가요?" : `${k}번째로 불린 사람은 몇 번인가요?`}`, subtype: "crt", html: "",
      answer: ask === "called" ? `${called}명` : ask === "missed" ? `${N - called}명` : `${kth}번`,
      solution: ask === "kth" ? `□번째로 불린 사람은 ${start} + ${s} × (□ − 1)을 ${N}으로 나눈 나머지(0이면 ${N}번)입니다. ${start} + ${s} × ${k - 1} = ${start + s * (k - 1)}이므로 ${kth}번입니다.`
        : `${s}명씩 건너가 처음 자리로 돌아오려면 건너간 사람 수가 ${N}의 배수이자 ${s}의 배수 — 최소공배수 ${lcm(N, s)}만큼 가야 합니다. 그동안 부른 사람은 ${lcm(N, s)} ÷ ${s} = ${called}명${ask === "missed" ? `, 불리지 않은 사람은 ${N} − ${called} = ${N - called}명` : ""}입니다.`,
      family: `skip-${ask}`, meta: { N, s, start }
    });
  }
  return c3CircleSkip({ difficulty: 1 });
}

// ════ 2단원 번분수와 부분분수 ════
// 연분수 [a0; a1, a2, …] → 수식 그림(분자가 모두 1)
const cfParts = (p, d) => { const out = []; while (d) { out.push(Math.floor(p / d)); [p, d] = [d, p % d]; } return out; };
const cfHtml = (num0, den0, terms, blanks) => {
  // num0/den0 = terms[0] + 1/(terms[1] + 1/(…)) — 왼쪽에 분수, 오른쪽에 연분수(빈칸은 a, b, c …)
  const name = (i) => (blanks.includes(i) ? ["a", "b", "c", "d", "e"][blanks.indexOf(i)] : terms[i]);
  const inner = (i) => (i === terms.length - 1 ? name(i) : rowPart(name(i), "+", part(1, inner(i + 1))));
  const right = terms[0] === 0 ? frac(1, inner(1)) : expr(name(0), "+", part(1, inner(1)));
  return `<div class="c3-cf" style="font-size:1.45em;display:flex;gap:.4em;align-items:center;justify-content:center">${frac(num0, den0)}<span>=</span>${right}</div>`;
};
function c3ContinuedFraction({ difficulty = 2 }) {
  for (let tries = 0; tries < 80; tries += 1) {
    const d = randomInt(5, 40), n = randomInt(2, d * (difficulty >= 3 ? 2 : 1) - 1);
    if (gcd(n, d) !== 1) continue;
    const terms = cfParts(n, d);
    if (terms.length < 3 || terms.length > 5 || terms[terms.length - 1] === 1) continue;
    const blanks = range(terms[0] === 0 ? 1 : 0, terms.length - 1).slice(0, 5);
    const names = ["a", "b", "c", "d", "e"].slice(0, blanks.length);
    const html = cfHtml(n, d, terms, blanks);
    return problem({
      prompt: `${josaOf(`${n}/${d}`, "을", "를")} 분자가 모두 1인 번분수(연분수)로 나타내었습니다. ${names.join(", ")}에 알맞은 자연수를 구하세요.`, subtype: "fraction", html,
      answer: names.map((x, i) => `${x} = ${terms[blanks[i]]}`).join(", "),
      solution: `가분수는 대분수로, 진분수는 「1 ÷ (분모/분자)」로 바꾸기를 되풀이하면 정수 부분이 ${terms.join(", ")} 차례로 나옵니다. 그래서 ${names.map((x, i) => `${x} = ${terms[blanks[i]]}`).join(", ")}입니다.`,
      family: `cf-${terms.length}`, meta: { n, d }
    });
  }
  return c3ContinuedFraction({ difficulty: 1 });
}

// 부분분수: 1/(a × b) = (1/a − 1/b) ÷ (b − a)
function c3PartialFractionSum({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "consec" : sample(["consec", "step", "nform", "alt", "triple", "findN"]);
  if (kind === "consec" || kind === "nform") {
    const s = randomInt(1, 4), e = s + randomInt(4, 12), sum = q(1, s).sub(q(1, e + 1));
    const terms = kind === "consec" ? `1/(${s}×${s + 1}) + 1/(${s + 1}×${s + 2}) + ⋯ + 1/(${e}×${e + 1})` : `1/${s * (s + 1)} + 1/${(s + 1) * (s + 2)} + 1/${(s + 2) * (s + 3)} + ⋯ + 1/${e * (e + 1)}`;
    return problem({
      prompt: `다음을 계산하세요. ${terms}`, subtype: "fraction", html: "",
      answer: frText(sum),
      solution: `${kind === "nform" ? `분모를 연속한 두 수의 곱으로 보면(${s * (s + 1)} = ${s} × ${s + 1}, …) ` : ""}1/(□ × (□ + 1)) = 1/□ − 1/(□ + 1)입니다. 더하면 가운데가 모두 지워지고 1/${s} − 1/${e + 1} = ${frText(sum)}만 남습니다.`,
      family: `pf-${kind}`, meta: { s, e }
    });
  }
  if (kind === "step") {
    const d = randomInt(2, 4), s = randomInt(1, 3), k = randomInt(4, 8), last = s + d * k, sum = q(1, s).sub(q(1, last)).div(d);
    const t = range(0, 2).map((i) => `1/(${s + d * i}×${s + d * (i + 1)})`).join(" + ");
    return problem({
      prompt: `다음을 계산하세요. ${t} + ⋯ + 1/(${last - d}×${last})`, subtype: "fraction", html: "",
      answer: frText(sum),
      solution: `두 수의 차가 ${d}라 1/(□ × (□ + ${d})) = (1/□ − 1/(□ + ${d})) ÷ ${d}입니다. 더하면 (1/${s} − 1/${last}) ÷ ${d} = ${frText(sum)}입니다.`,
      family: "pf-step", meta: { d, s, k }
    });
  }
  if (kind === "alt") {
    const k = randomInt(3, 6), dens = range(1, k).map((i) => i * (i + 1));
    // (2n+1)/(n(n+1)) = 1/n + 1/(n+1) 를 번갈아 빼고 더하기
    let sum = q(0); const parts = [];
    range(1, k).forEach((i) => { const term = q(2 * i + 1, i * (i + 1)); sum = i % 2 ? sum.add(term) : sum.sub(term); parts.push(`${i % 2 || i === 1 ? (i === 1 ? "" : "+ ") : "− "}${2 * i + 1}/${i * (i + 1)}`); });
    return problem({
      prompt: `다음을 계산하세요. ${parts.join(" ")}`.replace(/\s+/g, " "), subtype: "fraction", html: "",
      answer: frText(sum),
      solution: `(2 × □ + 1)/(□ × (□ + 1)) = 1/□ + 1/(□ + 1)입니다. 번갈아 빼고 더하면 이웃한 단위분수가 지워져 1 ${k % 2 ? "+" : "−"} 1/${k + 1} = ${frText(sum)}만 남습니다(분모 ${dens.join(", ")}).`,
      family: "pf-alt", meta: { k }
    });
  }
  if (kind === "triple") {
    const e = randomInt(5, 10), sum = q(1, 2).sub(q(1, (e + 1) * (e + 2)));
    return problem({
      prompt: `다음을 계산하세요. 2/(1×2×3) + 2/(2×3×4) + 2/(3×4×5) + ⋯ + 2/(${e}×${e + 1}×${e + 2})`, subtype: "fraction", html: "",
      answer: frText(sum),
      solution: `2/(□ × (□ + 1) × (□ + 2)) = 1/(□ × (□ + 1)) − 1/((□ + 1) × (□ + 2))입니다. 더하면 1/(1×2) − 1/(${e + 1}×${e + 2}) = ${frText(sum)}입니다.`,
      family: "pf-triple", meta: { e }
    });
  }
  const n = randomInt(5, 20), target = q(n, n + 1);
  return problem({
    prompt: `1/(1×2) + 1/(2×3) + 1/(3×4) + ⋯ + 1/(a×(a + 1)) = ${n}/${n + 1}일 때 자연수 a를 구하세요.`, subtype: "fraction", html: "",
    answer: `${n}`, solution: `왼쪽은 1 − 1/(a + 1) = a/(a + 1)입니다. a/(a + 1) = ${n}/${n + 1}이므로 a = ${n}입니다.`,
    family: "pf-find-n", meta: { n, t: target.toString() }
  });
}

// ════ 3단원 수직선과 연비 ════
// 수직선의 같은 간격·AP : BP
function c3NumberLineSplit({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "between" : sample(["between", "ratio", "outside", "fracEnds"]);
  if (kind === "between" || kind === "outside") {
    const a = randomInt(1, 12), b = a + randomInt(2, 9), n = randomInt(3, 9), k = kind === "between" ? randomInt(1, n - 1) : n + randomInt(1, 3);
    const v = q(a).add(q((b - a) * k, n));
    return problem({
      prompt: `수직선에서 ${a}와 ${b} 사이를 ${n}등분하였습니다. ${a}에서 오른쪽으로 ${k}칸 간 자리의 수를 구하세요.${kind === "outside" ? `(${b}를 지나 같은 간격으로 계속 갑니다.)` : ""}`, subtype: "numberline", html: "",
      answer: frText(v), solution: `한 칸은 (${b} − ${a}) ÷ ${n} = ${frText(q(b - a, n))}입니다. ${a} + ${frText(q(b - a, n))} × ${k} = ${frText(v)}입니다.`,
      family: `nl-${kind}`, meta: { a, b, n, k }
    });
  }
  if (kind === "ratio") {
    const a = randomInt(1, 10), b = a + randomInt(3, 15), [m, n] = sample([[1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 4], [4, 3], [2, 5]]), v = q(a * n + b * m, m + n);
    return problem({
      prompt: `수직선 위의 두 점 A(${a}), B(${b}) 사이에 AP : PB = ${m} : ${n}인 점 P가 있습니다. 점 P에 해당하는 수를 구하세요.`, subtype: "numberline", html: "",
      answer: frText(v), solution: `AB의 길이 ${b - a}를 ${m} : ${n}으로 나누면 AP = ${b - a} × ${m}/${m + n} = ${frText(q((b - a) * m, m + n))}입니다. P = ${a} + ${frText(q((b - a) * m, m + n))} = ${frText(v)}입니다.`,
      family: "nl-ratio", meta: { a, b, m, n }
    });
  }
  const [p1, d1] = sample([[1, 3], [1, 4], [2, 5], [1, 2], [3, 4]]), [p2, d2] = sample([[2, 3], [3, 4], [4, 5], [5, 6]]);
  const A = q(p1, d1), B = q(p2, d2);
  if (B.v <= A.v) return c3NumberLineSplit({ difficulty: 1 });
  const n = randomInt(3, 6), k = randomInt(1, n - 1), v = A.add(B.sub(A).mul(q(k, n)));
  return problem({
    prompt: `수직선에서 ${p1}/${d1}과 ${p2}/${d2} 사이를 ${n}등분하였습니다. ${p1}/${d1}에서 오른쪽으로 ${k}칸 간 자리의 수를 구하세요.`, subtype: "numberline", html: "",
    answer: frText(v), solution: `두 수의 차는 ${frText(B.sub(A))}, 한 칸은 ${frText(B.sub(A).div(n))}입니다. ${p1}/${d1} + ${frText(B.sub(A).div(n))} × ${k} = ${frText(v)}입니다.`,
    family: "nl-frac-ends", meta: { n, k }
  });
}

// 연비(세 양의 비)
function c3RatioChain({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "chain" : sample(["chain", "total", "times", "trade", "gap"]);
  const pick = () => sample([[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [2, 5], [5, 7], [4, 7], [3, 8]]);
  const [a, b] = pick(), [c, d] = pick();
  const A = a * c, B = b * c, C = b * d, g = gcd(gcd(A, B), C), [x, y, z] = [A / g, B / g, C / g];
  if (kind === "chain") return problem({
    prompt: `가 : 나 = ${a} : ${b}, 나 : 다 = ${c} : ${d}일 때 가 : 나 : 다를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "ratio", html: "",
    answer: `${x} : ${y} : ${z}`, solution: `두 비에 함께 있는 「나」를 ${b}와 ${c}의 최소공배수 ${lcm(b, c)}로 맞춥니다. 가 : 나 = ${a * lcm(b, c) / b} : ${lcm(b, c)}, 나 : 다 = ${lcm(b, c)} : ${d * lcm(b, c) / c}이므로 가 : 나 : 다 = ${ratioText(a * lcm(b, c) / b, lcm(b, c), d * lcm(b, c) / c)}입니다.`,
    family: "ratio-chain", meta: { a, b, c, d }
  });
  if (kind === "total") {
    const k = randomInt(2, 9), T = (x + y + z) * k;
    return problem({
      prompt: `세 사람이 가진 구슬의 비가 가 : 나 = ${a} : ${b}, 나 : 다 = ${c} : ${d}이고 모두 ${T}개입니다. 다가 가진 구슬은 몇 개인가요?`, subtype: "ratio", html: "",
      answer: `${z * k}개`, solution: `가 : 나 : 다 = ${x} : ${y} : ${z}이고 모두 ${x + y + z}칸입니다. 한 칸 = ${T} ÷ ${x + y + z} = ${k}개, 다 = ${z} × ${k} = ${z * k}개입니다.`,
      family: "ratio-total", meta: { a, b, c, d }
    });
  }
  if (kind === "times") {
    const [p, r] = sample([[13, 10], [6, 5], [3, 2], [7, 4], [9, 5]]), [s, t] = sample([[4, 5], [2, 3], [3, 4], [5, 8]]);
    const L = lcm(r, t), rA = L, rB = p * L / r, rC = s * L / t, gg = gcd(gcd(rA, rB), rC);
    const times = p % r === 0 ? `${p / r}배` : `${num(p / r)}배`;
    return problem({
      prompt: `세 사람이 가진 카드를 비교하니 B는 A의 ${times}이고, C는 A의 ${s}/${t}입니다. A : B : C를 가장 간단한 자연수의 비로 나타내세요.`, subtype: "ratio", html: "",
      answer: `${rA / gg} : ${rB / gg} : ${rC / gg}`, solution: `A를 1로 두면 B = ${frText(q(p, r))}, C = ${s}/${t}입니다. 분모 ${r}와 ${t}의 최소공배수 ${L}을 곱하면 ${L} : ${rB} : ${rC} = ${rA / gg} : ${rB / gg} : ${rC / gg}입니다.`,
      family: "ratio-times", meta: { p, r, s, t }
    });
  }
  if (kind === "trade") {
    // 가 a개 = 나 b개, 나 c개 = 다 d개 → 한 개 값의 비 = bd : ad : ac (감 자리 a·d로 맞춤 — 2026-11-29 원장 신고로 bc : ac : ad 잘못을 고침)
    const pa = b * d, pb = a * d, pc = a * c, gg = gcd(gcd(pa, pb), pc), price = randomInt(2, 9) * 10;
    const r1 = pa / gg, r2 = pb / gg, r3 = pc / gg;
    return problem({
      prompt: `배 ${a}개의 값은 감 ${b}개의 값과 같고, 감 ${c}개의 값은 귤 ${d}개의 값과 같습니다. 귤 한 개가 ${price * r3}원이면 배 한 개는 얼마인가요?`, subtype: "ratio", html: "",
      answer: `${price * r1}원`, solution: `값의 비는 개수의 거꾸로 비입니다: 배 : 감 = ${b} : ${a}, 감 : 귤 = ${d} : ${c}. 감을 맞추면 배 : 감 : 귤 = ${r1} : ${r2} : ${r3}이므로 귤 ${r3}칸이 ${price * r3}원 → 한 칸 ${price}원, 배 = ${r1} × ${price} = ${price * r1}원입니다.`,
      family: "ratio-trade", meta: { a, b, c, d }
    });
  }
  const k = randomInt(3, 12);
  if (y === x) return c3RatioChain({ difficulty: 1 });
  return problem({
    prompt: `가 : 나 = ${a} : ${b}, 나 : 다 = ${c} : ${d}입니다. 가와 나의 차가 ${Math.abs(y - x) * k}일 때 가, 나, 다의 합을 구하세요.`, subtype: "ratio", html: "",
    answer: `${(x + y + z) * k}`, solution: `가 : 나 : 다 = ${x} : ${y} : ${z}입니다. 가와 나의 차 ${Math.abs(y - x)}칸이 ${Math.abs(y - x) * k}이므로 한 칸 = ${k}, 합 = ${x + y + z} × ${k} = ${(x + y + z) * k}입니다.`,
    family: "ratio-gap", meta: { a, b, c, d }
  });
}

// 최대공약수·최소공배수와 비
function c3GcdLcmRatio({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "lcm" : sample(["lcm", "gcdTriple", "sum", "quotient"]);
  const pairs = [[7, 5], [3, 4], [5, 8], [4, 9], [2, 7], [5, 6], [3, 10], [7, 9]];
  if (kind === "lcm") {
    const [a, b] = sample(pairs), g = randomInt(2, 12), L = a * b * g;
    return problem({
      prompt: `두 자연수 A, B에 대하여 A : B = ${a} : ${b}이고, A와 B의 최소공배수가 ${L}입니다. A와 B를 각각 구하세요.`, subtype: "gcdlcm", html: "",
      answer: `A = ${a * g}, B = ${b * g}`, solution: `A = ${a} × □, B = ${b} × □(□는 최대공약수, ${a}와 ${b}는 서로소)라 하면 최소공배수 = ${a} × ${b} × □ = ${L}, □ = ${g}입니다. A = ${a * g}, B = ${b * g}입니다.`,
      family: "gl-lcm", meta: { a, b, g }
    });
  }
  if (kind === "gcdTriple") {
    const [a, b, c] = sample([[2, 3, 4], [4, 5, 6], [3, 4, 6], [5, 6, 8], [2, 5, 6], [3, 5, 9]]), g = randomInt(2, 9), L = lcm(lcm(a, b), c) * g;
    return problem({
      prompt: `세 자연수의 비가 ${a} : ${b} : ${c}이고 최대공약수가 ${g}입니다. 세 수의 최소공배수를 구하세요.`, subtype: "gcdlcm", html: "",
      answer: `${L}`, solution: `세 수는 ${a} × ${g}, ${b} × ${g}, ${c} × ${g} = ${a * g}, ${b * g}, ${c * g}입니다(${a}, ${b}, ${c}의 최대공약수가 1이라 최대공약수는 ${g}). 최소공배수 = ${lcm(lcm(a, b), c)} × ${g} = ${L}입니다.`,
      family: "gl-triple", meta: { a, b, c, g }
    });
  }
  if (kind === "sum") {
    const [a, b] = sample(pairs), g = randomInt(2, 15), S = g + a * b * g;
    return problem({
      prompt: `두 자연수 A, B의 비는 ${a} : ${b}이고, 최대공약수와 최소공배수의 합은 ${S}입니다. A와 B를 각각 구하세요.`, subtype: "gcdlcm", html: "",
      answer: `A = ${a * g}, B = ${b * g}`, solution: `최대공약수를 □라 하면 최소공배수는 ${a} × ${b} × □ = ${a * b} × □입니다. □ + ${a * b} × □ = ${a * b + 1} × □ = ${S}에서 □ = ${g}, A = ${a * g}, B = ${b * g}입니다.`,
      family: "gl-sum", meta: { a, b, g }
    });
  }
  const [a, b] = sample(pairs), g = randomInt(3, 12);
  return problem({
    prompt: `두 자연수 A, B를 그 최대공약수로 나눈 몫이 각각 ${a}, ${b}이고, A와 B의 최소공배수는 ${a * b * g}입니다. A + B를 구하세요.`, subtype: "gcdlcm", html: "",
    answer: `${(a + b) * g}`, solution: `최대공약수를 □라 하면 A = ${a} × □, B = ${b} × □, 최소공배수 = ${a * b} × □ = ${a * b * g}이므로 □ = ${g}입니다. A + B = ${a + b} × ${g} = ${(a + b) * g}입니다.`,
    family: "gl-quotient", meta: { a, b, g }
  });
}

// ════ 4단원 지렛대의 원리 ════
// 평균
function c3AverageShift({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "next" : sample(["next", "fix", "drop", "target"]);
  if (kind === "next") {
    const n = randomInt(3, 8), avg = randomInt(70, 88), up = randomInt(1, 3), score = avg + up * (n + 1);
    if (score > 100) return c3AverageShift({ difficulty });
    return problem({
      prompt: `어떤 학생의 수학 시험 ${n}회까지의 평균 점수는 ${avg}점이었고, ${n + 1}회까지의 평균 점수는 ${avg + up}점이 되었습니다. ${n + 1}회의 점수는 몇 점인가요?`, subtype: "average", html: "",
      answer: `${score}점`, solution: `${n + 1}회 점수가 앞의 ${n}회 각각에 ${up}점씩 나눠 주고도 새 평균만큼 남았습니다. ${avg + up} + ${up} × ${n} = ${score}점입니다(또는 ${avg + up} × ${n + 1} − ${avg} × ${n}).`,
      family: "avg-next", meta: { n, avg, up }
    });
  }
  if (kind === "fix") {
    const n = randomInt(5, 15), a = randomInt(20, 60), d = randomInt(1, 4), from = randomInt(5, 30), to = from + d * n;
    return problem({
      prompt: `평균이 ${a}인 자연수 ${n}개가 있습니다. 그중 한 수 ${josaOf(from, "을", "를")} ${to}로 고치면 평균은 얼마가 되나요?`, subtype: "average", html: "",
      answer: `${a + d}`, solution: `합이 ${to} − ${from} = ${to - from}만큼 커지고, 이것을 ${n}개가 나눠 가지므로 평균은 ${to - from} ÷ ${n} = ${d}만큼 커져 ${a + d}입니다.`,
      family: "avg-fix", meta: { n, a, d }
    });
  }
  if (kind === "drop") {
    const n = randomInt(4, 9), avg = randomInt(60, 80), x = randomInt(30, 99), newAvg = q(avg * n - x, n - 1);
    if (!newAvg.int) return c3AverageShift({ difficulty });
    return problem({
      prompt: `${n}명의 평균 키가 ${avg}cm인 모둠에서 키가 ${x}cm인 한 명이 빠졌습니다. 남은 ${n - 1}명의 평균 키를 구하세요.`, subtype: "average", html: "",
      answer: `${newAvg.n}cm`, solution: `합 = ${avg} × ${n} = ${avg * n}cm에서 ${x}cm를 빼면 ${avg * n - x}cm, ${n - 1}명으로 나누어 ${newAvg.n}cm입니다.`,
      family: "avg-drop", meta: { n, avg, x }
    });
  }
  const n = randomInt(3, 7), avg = randomInt(70, 85), goal = avg + randomInt(1, 3), need = goal * (n + 1) - avg * n;
  if (need > 100) return c3AverageShift({ difficulty: 1 });
  return problem({
    prompt: `지금까지 ${n}번 본 시험의 평균이 ${avg}점입니다. 다음 시험을 보고 평균을 ${goal}점으로 올리려면 다음 시험에서 몇 점을 받아야 하나요?`, subtype: "average", html: "",
    answer: `${need}점`, solution: `${n + 1}번의 합이 ${goal} × ${n + 1} = ${goal * (n + 1)}점이어야 합니다. 지금 합은 ${avg * n}점이므로 ${goal * (n + 1)} − ${avg * n} = ${need}점입니다.`,
    family: "avg-target", meta: { n, avg, goal }
  });
}

// 지렛대의 원리와 평균(두 모둠)
function c3LeverAverage({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? "combined" : sample(["combined", "findAvg", "findCount", "passFail", "seesaw"]);
  const [m, n] = sample([[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5], [4, 5]]), k = randomInt(4, 10);
  const a = randomInt(60, 75), gap = (m + n) * randomInt(1, 3), b = a + gap;   // a쪽(남학생) 인원 n×k, b쪽(여학생) 인원 m×k
  if (kind === "combined") return problem({
    prompt: `남학생 ${n * k}명의 평균 점수는 ${a}점, 여학생 ${m * k}명의 평균 점수는 ${b}점입니다. 전체 학생의 평균 점수를 구하세요.`, subtype: "lever-avg", html: "",
    answer: `${num(a + gap * m / (m + n))}점`, solution: `지렛대: 받침점(전체 평균)에서 두 평균까지의 거리의 비는 인원의 거꾸로 비 ${m * k} : ${n * k} = ${m} : ${n}입니다. 두 평균의 차 ${gap}점을 ${m} : ${n}으로 나누면 남학생 평균에서 ${num(gap * m / (m + n))}점 — 전체 평균 = ${a} + ${num(gap * m / (m + n))} = ${num(a + gap * m / (m + n))}점입니다.`,
    family: "lev-combined", meta: { m, n, k, a, gap, ans: a + gap * m / (m + n) }
  });
  const tot = a + gap * m / (m + n);
  if (kind === "findAvg") return problem({
    prompt: `${(m + n) * k}명인 반의 수학 평균은 ${num(tot)}점입니다. 남학생 ${n * k}명의 평균이 ${a}점일 때 여학생의 평균 점수를 구하세요.`, subtype: "lever-avg", html: "",
    answer: `${b}점`, solution: `여학생은 ${m * k}명입니다. 지렛대에서 남학생 평균 ~ 전체 평균의 거리 ${num(tot - a)}점과 전체 평균 ~ 여학생 평균의 거리의 비는 인원의 거꾸로 비 ${m} : ${n}이므로, 여학생 쪽 거리 = ${num(tot - a)} × ${n} ÷ ${m} = ${num((tot - a) * n / m)}점, 여학생 평균 = ${b}점입니다.`,
    family: "lev-find-avg", meta: { m, n, k, a, gap }
  });
  if (kind === "findCount") return problem({
    prompt: `한 반의 남학생 평균은 ${a}점, 여학생 평균은 ${b}점, 반 전체 평균은 ${num(tot)}점입니다. 반 전체가 ${(m + n) * k}명일 때 여학생은 몇 명인가요?`, subtype: "lever-avg", html: "",
    answer: `${m * k}명`, solution: `전체 평균에서 남학생 평균까지 ${num(tot - a)}점, 여학생 평균까지 ${num(b - tot)}점 — 거리의 비 ${m} : ${n}은 인원의 거꾸로 비입니다. 남 : 여 = ${n} : ${m}이므로 여학생 = ${(m + n) * k} × ${m}/${m + n} = ${m * k}명입니다.`,
    family: "lev-find-count", meta: { m, n, k, a, gap }
  });
  if (kind === "passFail") {
    const N = (m + n) * k * 10, pass = randomInt(70, 80), fail = pass - gap, all = fail + gap * m / (m + n);
    return problem({
      prompt: `${N}명이 본 시험에서 합격자의 평균은 ${pass}점, 불합격자의 평균은 ${fail}점, 전체 평균은 ${num(all)}점이었습니다. 합격자는 몇 명인가요?`, subtype: "lever-avg", html: "",
      answer: `${N * m / (m + n)}명`, solution: `전체 평균에서 불합격자 평균까지 ${num(all - fail)}점, 합격자 평균까지 ${num(pass - all)}점입니다. 인원의 비는 거리의 거꾸로 비라 합격 : 불합격 = ${num(all - fail)} : ${num(pass - all)} = ${m} : ${n}, 합격자 = ${N} × ${m}/${m + n} = ${N * m / (m + n)}명입니다.`,
      family: "lev-pass-fail", meta: { m, n, N }
    });
  }
  let w1, w2, L;
  do { w1 = 5 * randomInt(4, 8); w2 = w1 + 5 * randomInt(1, 4); L = (w1 + w2) / gcd(w1, w2) * randomInt(2, 6) / 10; } while (L > 6 || L < 1.5);   // 받침까지의 거리가 끝나는 소수 한 자리로
  const d1 = q(Math.round(L * 10) * w2, 10 * (w1 + w2));
  return problem({
    prompt: `몸무게 ${w1}kg인 사람과 ${w2}kg인 사람이 길이 ${num(L)}m인 시소의 양 끝에 앉아 평형을 이루려면, 받침점은 ${w1}kg인 사람에게서 몇 m 떨어져 있어야 하나요?`, subtype: "lever-avg", html: "",
    answer: `${num(d1.v)}m`, solution: `평형이면 (무게) × (받침점까지의 거리)가 같아, 거리의 비는 무게의 거꾸로 비 ${w2} : ${w1}입니다. ${num(L)} × ${w2}/${w1 + w2} = ${num(d1.v)}m입니다.`,
    family: "lev-seesaw", meta: { w1, w2 }
  });
}

// 지렛대의 원리와 농도
function c3ConcentrationMix({ difficulty = 2 }) {
  const kind = difficulty <= 1 ? sample(["mix", "water"]) : sample(["mix", "makeTarget", "addMore", "water", "evaporate", "addSalt", "scoop"]);
  if (kind === "mix") {
    const p1 = randomInt(2, 10), p2 = p1 + randomInt(2, 12), w1 = randomInt(1, 6) * 50, w2 = randomInt(1, 6) * 50, c = q(p1 * w1 + p2 * w2, w1 + w2);
    return problem({
      prompt: `${p1}%의 소금물 ${w1}g과 ${p2}%의 소금물 ${w2}g을 섞은 소금물의 농도는 몇 %인가요?`, subtype: "concentration", html: "",
      answer: `${frText(c)}%`, solution: `소금은 ${w1} × ${p1}/100 + ${w2} × ${p2}/100 = ${num((p1 * w1 + p2 * w2) / 100)}g, 소금물은 ${w1 + w2}g이라 농도 = ${num((p1 * w1 + p2 * w2) / 100)} ÷ ${w1 + w2} × 100 = ${frText(c)}%입니다. (지렛대: 무게의 비 ${w1} : ${w2}의 거꾸로로 ${p1}%와 ${p2}% 사이를 나눈 자리)`,
      family: "conc-mix", meta: { p1, p2, w1, w2 }
    });
  }
  if (kind === "makeTarget" || kind === "addMore") {
    const p1 = randomInt(2, 10), [m, n] = sample([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), gap = (m + n) * randomInt(1, 3), p2 = p1 + gap, mid = p1 + gap * n / (m + n);
    // 무게: p1쪽 m, p2쪽 n (가까운 쪽이 무겁다 → 거리 p1~mid = gap·n/(m+n), 무게비 w1 : w2 = n : m)
    if (kind === "makeTarget") {
      const T = (m + n) * randomInt(2, 8) * 20;
      return problem({
        prompt: `${p1}%의 설탕물과 ${p2}%의 설탕물을 섞어 ${num(mid)}%의 설탕물 ${T}g을 만들려고 합니다. ${p1}%의 설탕물은 몇 g 섞어야 하나요?`, subtype: "concentration", html: "",
        answer: `${T * m / (m + n)}g`, solution: `지렛대: ${p1}%에서 ${num(mid)}%까지 ${num(mid - p1)}, ${num(mid)}%에서 ${p2}%까지 ${num(p2 - mid)} — 무게의 비는 거리의 거꾸로 비 ${num(p2 - mid)} : ${num(mid - p1)} = ${m} : ${n}입니다. ${p1}% 설탕물 = ${T} × ${m}/${m + n} = ${T * m / (m + n)}g입니다.`,
        family: "conc-target", meta: { p1, p2, m, n }
      });
    }
    const w1 = n * randomInt(2, 8) * 20, w2 = w1 * m / n;   // 진한 쪽 w1 : 묽은 쪽 w2 = (mid − p1) : (p2 − mid) = n : m
    return problem({
      prompt: `${p2}%의 소금물 ${w1}g이 있습니다. 여기에 ${p1}%의 소금물을 더 넣어 ${num(mid)}%의 소금물을 만들려면 ${p1}%의 소금물을 몇 g 넣어야 하나요?`, subtype: "concentration", html: "",
      answer: `${w2}g`, solution: `지렛대: ${p2}%에서 ${num(mid)}%까지 ${num(p2 - mid)}, ${num(mid)}%에서 ${p1}%까지 ${num(mid - p1)}입니다. 무게의 비 ${p2}% : ${p1}% = ${num(mid - p1)} : ${num(p2 - mid)} = ${n} : ${m}이므로 ${w1} × ${m} ÷ ${n} = ${w2}g입니다.`,
      family: "conc-add-more", meta: { p1, p2, m, n }
    });
  }
  if (kind === "water" || kind === "evaporate") {
    const [p, t] = kind === "water" ? sample([[10, 6], [20, 15], [12, 8], [15, 10], [8, 5], [18, 12], [25, 20]]) : sample([[8, 12], [6, 9], [10, 15], [4, 10], [12, 16], [9, 12]]);
    const w = randomInt(1, 6) * 60, salt = w * p / 100, newW = salt * 100 / t, dw = Math.abs(newW - w);
    if (!Number.isInteger(newW)) return c3ConcentrationMix({ difficulty });
    return problem({
      prompt: kind === "water" ? `${p}%의 소금물 ${w}g이 있습니다. 물을 몇 g 더 넣으면 ${t}%의 소금물이 되나요?` : `${p}%의 소금물 ${w}g이 있습니다. 물을 몇 g 증발시키면 ${t}%의 소금물이 되나요?`, subtype: "concentration", html: "",
      answer: `${num(dw)}g`, solution: `소금은 ${w} × ${p}/100 = ${num(salt)}g으로 그대로입니다. ${t}%가 되려면 소금물이 ${num(salt)} ÷ ${t} × 100 = ${num(newW)}g이어야 하므로 물을 ${num(dw)}g ${kind === "water" ? "더 넣습니다" : "증발시킵니다"}.`,
      family: `conc-${kind}`, meta: { p, t, w }
    });
  }
  if (kind === "addSalt") {
    const [p, t] = sample([[4, 20], [10, 40], [1, 12], [5, 24], [8, 20], [10, 25]]), w = randomInt(1, 5) * 100, water = w * (100 - p) / 100, newW = water * 100 / (100 - t), add = newW - w;
    if (!Number.isInteger(add * 10)) return c3ConcentrationMix({ difficulty: 1 });
    return problem({
      prompt: `${p}%의 소금물 ${w}g에 소금을 더 넣어 ${t}%의 소금물을 만들려고 합니다. 소금을 몇 g 넣어야 하나요?`, subtype: "concentration", html: "",
      answer: `${num(add)}g`, solution: `이번에는 물의 양 ${w} × ${100 - p}/100 = ${num(water)}g이 그대로입니다. 물이 ${100 - t}%가 되려면 전체 = ${num(water)} ÷ ${100 - t} × 100 = ${num(newW)}g이어야 하므로 소금을 ${num(add)}g 넣습니다(지렛대로 보면 소금은 100% 소금물).`,
      family: "conc-add-salt", meta: { p, t, w }
    });
  }
  const W = randomInt(2, 5) * 100, out = randomInt(1, 4) * 20, p = randomInt(4, 12), r = randomInt(2, 15), c = q(p * (W - out) + r * out, W);
  return problem({
    prompt: `${p}%의 소금물 ${W}g에서 ${out}g을 퍼내고, 다시 ${r}%의 소금물 ${out}g을 넣었습니다. 소금물의 농도는 몇 %인가요?`, subtype: "concentration", html: "",
    answer: `${frText(c)}%`, solution: `퍼내도 남은 ${W - out}g은 그대로 ${p}%라 소금 ${num(p * (W - out) / 100)}g, 넣은 소금물의 소금 ${num(r * out / 100)}g — 합 ${num((p * (W - out) + r * out) / 100)}g ÷ ${W}g × 100 = ${frText(c)}%입니다.`,
    family: "conc-scoop", meta: { W, out, p, r }
  });
}

export const COURSE3_A1_GENERATORS = plainText({
  c3QuotientRemainderEqual, c3RemainderCount, c3CrtSame, c3CrtDiff, c3CircleSkip,
  c3ContinuedFraction, c3PartialFractionSum,
  c3NumberLineSplit, c3RatioChain, c3GcdLcmRatio,
  c3AverageShift, c3LeverAverage, c3ConcentrationMix
});
export const COURSE3_A1_TYPE_ROWS = [
  ["c3-quotient-remainder-equal", "number", "나머지", "몫과 나머지가 같은 수", "c3QuotientRemainderEqual"],
  ["c3-remainder-count", "number", "나머지", "나머지가 같은 수 세기(양·음의 나머지)", "c3RemainderCount"],
  ["c3-crt-same", "number", "나머지", "나머지(모자람)가 같은 수와 최소공배수", "c3CrtSame"],
  ["c3-crt-diff", "number", "나머지", "나머지가 서로 다른 조건의 수", "c3CrtDiff"],
  ["c3-circle-skip", "number", "나머지", "둥글게 앉아 건너뛰며 부르기", "c3CircleSkip"],
  ["c3-continued-fraction", "number", "분수", "번분수(연분수)로 나타내기", "c3ContinuedFraction"],
  ["c3-partial-fraction-sum", "number", "분수", "부분분수로 나누어 더하기", "c3PartialFractionSum"],
  ["c3-number-line-split", "number", "비", "수직선의 등분점과 내분점", "c3NumberLineSplit"],
  ["c3-ratio-chain", "number", "비", "연비 — 세 양의 비", "c3RatioChain"],
  ["c3-gcd-lcm-ratio", "number", "비", "비와 최대공약수·최소공배수", "c3GcdLcmRatio"],
  ["c3-average-shift", "number", "평균", "평균이 바뀌는 문제", "c3AverageShift"],
  ["c3-lever-average", "number", "평균", "지렛대의 원리와 두 모둠의 평균", "c3LeverAverage"],
  ["c3-concentration-mix", "number", "농도", "지렛대의 원리와 농도", "c3ConcentrationMix"]
];
export const COURSE3_A1_GUIDES = Object.freeze({
  "c3-quotient-remainder-equal": "몫과 나머지가 □로 같으면 수 = (나누는 수 + 1) × □, □는 1부터 (나누는 수 − 1)까지.",
  "c3-remainder-count": "나누어 r이 남는 수는 d × □ + r — 가장 작은 수와 가장 큰 수를 찾아 d씩 셉니다.",
  "c3-crt-same": "나머지(또는 모자라는 수)가 같으면 그만큼 빼거나 더한 수가 최소공배수의 배수입니다.",
  "c3-crt-diff": "한 조건을 만족하는 수를 차례로 늘어놓고 다른 조건으로 걸러, 처음 수에서 최소공배수씩 더합니다.",
  "c3-circle-skip": "처음 자리로 돌아올 때까지 건너간 수 = 사람 수와 건너뛰는 수의 최소공배수입니다.",
  "c3-continued-fraction": "가분수는 대분수로, 진분수는 1 ÷ (분모/분자)로 — 정수 부분을 차례로 떼어 냅니다.",
  "c3-partial-fraction-sum": "1/(□ × (□ + d)) = (1/□ − 1/(□ + d)) ÷ d — 더하면 가운데가 지워집니다.",
  "c3-number-line-split": "한 칸 = (두 수의 차) ÷ (칸 수), AP : PB = m : n이면 P = A + (B − A) × m/(m + n).",
  "c3-ratio-chain": "두 비에 함께 있는 양을 최소공배수로 맞추어 세 양의 비로 잇습니다.",
  "c3-gcd-lcm-ratio": "A : B = a : b(서로소)면 A = a × G, B = b × G, 최소공배수 = a × b × G.",
  "c3-average-shift": "평균 × 개수 = 합 — 합이 얼마나 바뀌었는지로 평균의 변화를 셉니다.",
  "c3-lever-average": "전체 평균은 두 평균 사이의 받침점 — 거리의 비는 인원의 거꾸로 비입니다.",
  "c3-concentration-mix": "섞은 농도는 두 농도 사이의 받침점 — 거리의 비는 무게의 거꾸로 비, 물·소금만 더하면 바뀌지 않는 쪽을 봅니다."
});
