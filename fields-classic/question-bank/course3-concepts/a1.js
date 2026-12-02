// 3과정 A1 「나머지정리와 지렛대의 원리」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 대수 권이라 「따져 보기」 그림 논증은 두지 않는다.
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const LIGHT = "#9aa8a0";
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
// 수직선: 왼쪽 x0에서 오른쪽으로 눈금
const numberLine = (marks, { from = 0, to = 10, W = 280, label = "" } = {}) => {
  const x = (v) => 20 + (v - from) / (to - from) * (W - 40);
  let out = line(P(14, 80), P(W - 14, 80), { width: 2 });
  for (let v = from; v <= to; v += 1) out += line(P(x(v), 74), P(x(v), 86), { width: 1.4 }) + text(x(v), 102, String(v), { size: 12, color: LIGHT });
  marks.forEach(([v, t, color = MARK]) => { out += dot(P(x(v), 80), 4.2, color) + text(x(v), 58, t, { size: 14, weight: 700, color }); });
  return svg(W, 130, out + (label ? text(W / 2, 124, label, { size: 12, color: GREEN }) : ""), "수직선");
};
// 지렛대: 양 끝 무게와 받침점
const lever = (left, right, fulcrumAt, caption) => {
  const A = P(30, 90), B = P(250, 90), F = P(30 + 220 * fulcrumAt, 90);
  return svg(280, 150, line(A, B, { width: 3 }) + poly([P(F.x, 92), P(F.x - 12, 118), P(F.x + 12, 118)], { fill: YELLOW })
    + `<rect x="${A.x - 16}" y="56" width="32" height="32" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>` + text(A.x, 72, left, { size: 13, weight: 700 })
    + `<rect x="${B.x - 16}" y="56" width="32" height="32" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>` + text(B.x, 72, right, { size: 13, weight: 700 })
    + text(140, 142, caption, { size: 12, color: GREEN }), "지렛대");
};
const figRemainder = () => svg(280, 120, Array.from({ length: 5 }, (_, i) => `<rect x="${20 + i * 46}" y="30" width="40" height="34" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="1.6"/>` + text(40 + i * 46, 47, "7", { size: 14 })).join("") + `<rect x="250" y="30" width="20" height="34" rx="4" fill="${YELLOW}" stroke="${MARK}" stroke-width="1.6"/>` + text(260, 47, "3", { size: 14, color: MARK }) + text(140, 96, "38 = 7 × 5 + 3 (몫 5, 나머지 3)", { size: 13, color: GREEN }), "나눗셈과 나머지");
const figClock = () => { const o = P(140, 70); let out = circle(o, 52, { fill: "#fff" }); for (let k = 0; k < 12; k += 1) { const a = (90 - k * 30) * Math.PI / 180, p = P(o.x + 52 * Math.cos(a), o.y - 52 * Math.sin(a)); out += dot(p, k % 4 === 0 ? 4.4 : 2.4, k % 4 === 0 ? MARK : INK); } return svg(280, 140, out + text(140, 134, "12명, 4명씩 건너면 3명만 불린다(12 ÷ 4)", { size: 12, color: GREEN }), "둥글게 건너뛰기"); };
const figCf = () => svg(280, 110, text(140, 40, "7/3 = 2 + 1/3", { size: 16, weight: 700 }) + text(140, 76, "가분수 → 대분수, 진분수 → 1 ÷ (분모/분자)", { size: 12, color: GREEN }), "번분수");
const figTelescope = () => svg(280, 110, text(140, 34, "1/(2×3) = 1/2 − 1/3", { size: 16, weight: 700 }) + text(140, 64, "(1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5)", { size: 13 }) + text(140, 94, "가운데가 지워지고 처음과 끝만 남는다", { size: 12, color: GREEN }), "부분분수");
const figRatio = () => svg(280, 120, [["가", 2, SOFT], ["나", 3, YELLOW], ["다", 4, SOFT]].map(([n, k, f], i) => Array.from({ length: k }, (_, j) => `<rect x="${60 + j * 24}" y="${14 + i * 30}" width="22" height="22" rx="3" fill="${f}" stroke="${INK}" stroke-width="1.4"/>`).join("") + text(36, 25 + i * 30, n, { size: 14, weight: 700 })).join("") + text(200, 56, "가 : 나 : 다 = 2 : 3 : 4", { size: 13, color: GREEN }), "연비");
const figAvg = () => svg(280, 130, [3, 5, 4, 8].map((h, i) => Array.from({ length: h }, (_, j) => `<rect x="${30 + i * 40}" y="${104 - (j + 1) * 11}" width="30" height="10" fill="${j >= 5 ? YELLOW : SOFT}" stroke="${INK}" stroke-width="1"/>`).join("")).join("") + line(P(24, 104 - 55), P(190, 104 - 55), { color: MARK, dash: "5 4" }) + text(228, 50, "평균 5", { size: 13, color: MARK }) + text(140, 124, "많은 곳에서 덜어 적은 곳을 채운다", { size: 12, color: GREEN }), "평균");

export const PACKS = {
  "0/1": [{
    id: "qr-equal", title: "나눗셈의 몫과 나머지",
    recall: { figure: figRemainder, text: "나누어지는 수 = 나누는 수 × 몫 + 나머지, 나머지는 나누는 수보다 작아요.", ask: "38을 7로 나눈 나머지는?", options: ["3", "5", "4"], answer: 0, why: "7 × 5 = 35, 38 − 35 = 3이에요.", hint: "7의 배수 중 38에 가장 가까운 수" },
    explore: [["drill", "qr-equal", "나눗셈의 몫과 나머지 연습"]], proofs: [["c3a/qr-equal", "몫과 나머지가 같은 수"]],
    summary: {
      figure: figRemainder,
      terms: [["몫과 나머지", "a = d × 몫 + 나머지 (0 ≤ 나머지 < d)"]],
      facts: ["몫과 나머지가 □로 같으면 수 = d × □ + □ = <b>(d + 1) × □</b>", "나머지는 d보다 작으므로 □ = 1, 2, …, d − 1 — 모두 d − 1개", "조건이 하나 더 있으면 (d + 1)의 배수를 늘어놓고 거른다"]
    },
    pitfall: "나머지는 나누는 수와 같거나 클 수 없어요 — □의 끝은 d − 1이에요.",
    example: {
      prompt: "9로 나누었을 때 몫과 나머지가 같은 수 가운데 50보다 큰 수는 몇 개인가요?",
      figure: figRemainder,
      steps: [
        { ask: "수 = 9 × □ + □ = □ × □□에서 곱하는 수는? (10 × □)", answer: "10", unit: "", why: "9 + 1 = 10입니다.", hint: "d + 1" },
        { ask: "□는 1부터 몇까지?", answer: "8", unit: "", why: "나머지는 9보다 작아야 합니다.", hint: "9 − 1" },
        { ask: "10 × □ > 50인 □(6, 7, 8)의 개수는?", answer: "3", unit: "개", why: "60, 70, 80입니다.", hint: "□ ≥ 6" }
      ]
    },
    check: C3("c3-quotient-remainder-equal")
  }],
  "0/2": [{
    id: "rem-count", title: "나머지가 같은 수 — 양의 나머지와 음의 나머지",
    recall: { figure: figRemainder, text: "6으로 나누어 5가 남는 수는 5, 11, 17, …처럼 6씩 커져요.", ask: "6으로 나누어 5가 남는 수는 6의 배수보다 얼마 작은가요?", options: ["1", "5", "6"], answer: 0, why: "5 = 6 − 1, 11 = 12 − 1 …이에요.", hint: "6 − 5" },
    explore: [["drill", "rem-count", "나머지가 같은 수 — 양의 나머지와 음의 나머지 연습"]], proofs: [],
    summary: {
      figure: figRemainder,
      terms: [["음의 나머지", "d의 배수보다 k 작은 수 = d로 나누어 d − k가 남는 수"]],
      facts: ["d로 나누어 r이 남는 수: <b>d × □ + r</b> — d씩 커지는 수", "개수 = (가장 큰 수 − 가장 작은 수) ÷ d + 1", "「k만큼 모자라는 수」는 나머지가 d − k인 수와 같다", "두 수로 나누어 나머지가 같으면 그 나머지를 뺀 수가 공배수"]
    },
    pitfall: "범위의 처음과 끝이 조건을 만족하는지 먼저 확인하고 세요.",
    example: {
      prompt: "50부터 150까지의 자연수 가운데 7로 나누어 2가 남는 수는 몇 개인가요?",
      figure: figRemainder,
      steps: [
        { ask: "50 이상에서 가장 작은 수 =", answer: "51", unit: "", why: "7 × 7 + 2 = 51입니다.", hint: "49 + 2" },
        { ask: "150 이하에서 가장 큰 수 =", answer: "149", unit: "", why: "7 × 21 + 2 = 149입니다.", hint: "147 + 2" },
        { ask: "개수 = (149 − 51) ÷ 7 + 1 =", answer: "15", unit: "개", why: "98 ÷ 7 = 14, 더하기 1입니다.", hint: "14 + 1" }
      ]
    },
    check: C3("c3-remainder-count")
  }],
  "0/3": [{
    id: "crt-same", title: "최소공배수와 나머지가 같은 수",
    recall: { figure: figRemainder, text: "4와 6의 최소공배수는 12예요.", ask: "4로도 6으로도 나누어떨어지는 가장 작은 수는?", options: ["12", "24", "10"], answer: 0, why: "4와 6의 최소공배수예요.", hint: "공배수 중 가장 작은 것" },
    explore: [["drill", "crt-same", "최소공배수와 나머지가 같은 수 연습"]], proofs: [],
    summary: {
      figure: figRemainder,
      terms: [["공배수", "두 수의 배수에 함께 있는 수 — 최소공배수의 배수"]],
      facts: ["나머지가 r로 같으면 수 = <b>최소공배수 × □ + r</b>", "모자라는 수가 k로 같으면(나누는 수 − 나머지가 같음) 수 = 최소공배수 × □ − k", "「~가 아닌 수」는 전체에서 「~인 수」를 빼고, 겹친 것은 한 번 더한다", "인원·개수 문제는 범위 안의 수를 늘어놓아 고른다"]
    },
    pitfall: "나머지가 달라 보여도 「나누는 수 − 나머지」가 같으면 모자라는 수가 같은 경우예요.",
    example: {
      prompt: "5로 나누면 4가 남고 6으로 나누면 5가 남는 가장 작은 자연수는?",
      figure: figRemainder,
      steps: [
        { ask: "두 경우 모두 몇만큼 모자라나요?", answer: "1", unit: "", why: "5 − 4 = 6 − 5 = 1입니다.", hint: "나누는 수 − 나머지" },
        { ask: "5와 6의 최소공배수 =", answer: "30", unit: "", why: "서로소라 곱입니다.", hint: "5 × 6" },
        { ask: "가장 작은 수 = 30 − 1 =", answer: "29", unit: "", why: "수 + 1이 30의 배수입니다.", hint: "30 − 1" }
      ]
    },
    check: C3("c3-crt-same")
  }],
  "0/4": [{
    id: "crt-diff", title: "나머지가 서로 다른 조건과 둥근 자리",
    recall: { figure: figClock, text: "5로 나누어 2가 남는 수: 2, 7, 12, 17, 22, …", ask: "이 가운데 3으로 나누어 1이 남는 가장 작은 수는?", options: ["7", "2", "22"], answer: 0, why: "7 = 3 × 2 + 1이에요.", hint: "차례로 3으로 나눠 보기" },
    explore: [["drill", "crt-diff", "나머지가 서로 다른 조건과 둥근 자리 연습"]], proofs: [],
    summary: {
      figure: figClock,
      terms: [["차례로 거르기", "한 조건의 수를 늘어놓고 다른 조건으로 고르는 방법"]],
      facts: ["나머지가 다르면 큰 수로 나눈 조건의 수를 늘어놓고 작은 수로 걸러 <b>처음 수</b>를 찾는다", "그다음 수는 처음 수 + 최소공배수, + 최소공배수 × 2 …", "n + a가 b의 배수, n + b가 a의 배수(a, b 서로소)면 n + a + b가 a × b의 배수", "둥글게 N명을 s칸씩 건너면 N과 s의 최소공배수 ÷ s명이 불린다"]
    },
    pitfall: "세 조건이면 두 조건을 먼저 하나로 묶고(최소공배수마다) 세 번째로 걸러요.",
    example: {
      prompt: "4로 나누면 3이 남고, 7로 나누면 2가 남는 수 가운데 5번째로 작은 수는?",
      figure: figClock,
      steps: [
        { ask: "7로 나누어 2가 남는 수 2, 9, 16, 23, …에서 4로 나누어 3이 남는 처음 수 =", answer: "23", unit: "", why: "23 = 4 × 5 + 3입니다.", hint: "차례로 나눠 보기" },
        { ask: "4와 7의 최소공배수 =", answer: "28", unit: "", why: "서로소라 곱입니다.", hint: "4 × 7" },
        { ask: "5번째 수 = 23 + 28 × 4 =", answer: "135", unit: "", why: "처음 수에서 28씩 4번 더합니다.", hint: "23 + 112" }
      ]
    },
    check: [["c3-crt-diff", "concept"], ["c3-crt-diff", "type"], ["c3-circle-skip", "advanced"]]
  }],
  "1/1": [{
    id: "continued-fraction", title: "번분수와 연분수",
    recall: { figure: figCf, text: "가분수는 대분수로 바꿀 수 있어요: 7/3 = 2와 1/3.", ask: "1 ÷ (3/5)는?", options: ["5/3", "3/5", "15"], answer: 0, why: "역수를 곱해요: 1 × 5/3.", hint: "역수" },
    explore: [["drill", "continued-fraction", "번분수와 연분수 연습"]], proofs: [],
    summary: {
      figure: figCf,
      terms: [["번분수", "분자나 분모에 다시 분수가 있는 분수"], ["연분수", "분자가 모두 1이고 분모에 「정수 + 분수」가 이어지는 번분수"]],
      facts: ["번분수 계산: 분자 ÷ 분모로 바꾸거나, 분자·분모에 같은 수를 곱해 안쪽 분수를 없앤다", "진분수 p/q = <b>1 ÷ (q/p)</b> — 분자가 1이 되게 뒤집기", "가분수는 대분수로 — 정수 부분을 떼고 남은 진분수를 다시 뒤집기", "되풀이하면 정수 부분이 차례로 나온다(나눗셈의 몫과 같은 순서)"]
    },
    pitfall: "뒤집을 때는 남은 진분수만 뒤집어요 — 정수 부분은 바깥에 둡니다.",
    example: {
      prompt: "7/10을 분자가 모두 1인 연분수 1/(a + 1/(b + 1/c))로 나타낼 때 a, b, c는?",
      figure: figCf,
      steps: [
        { ask: "7/10 = 1 ÷ (10/7), 10/7 = 1과 3/7 — a =", answer: "1", unit: "", why: "10/7의 정수 부분입니다.", hint: "10 ÷ 7의 몫" },
        { ask: "3/7 = 1 ÷ (7/3), 7/3 = 2와 1/3 — b =", answer: "2", unit: "", why: "7 ÷ 3의 몫입니다.", hint: "7 ÷ 3" },
        { ask: "남은 1/3 — c =", answer: "3", unit: "", why: "분자가 1이 되어 끝납니다.", hint: "1/3의 분모" }
      ]
    },
    check: C3("c3-continued-fraction")
  }],
  "1/2": [{
    id: "partial-fraction", title: "부분분수 — 쪼개서 지우기",
    recall: { figure: figTelescope, text: "1/2 − 1/3 = 3/6 − 2/6 = 1/6이에요.", ask: "1/3 − 1/4는?", options: ["1/12", "1/7", "1/4"], answer: 0, why: "4/12 − 3/12 = 1/12이에요.", hint: "통분" },
    explore: [["drill", "partial-fraction", "부분분수 — 쪼개서 지우기 연습"]], proofs: [["a5/telescoping", "부분분수로 나누면 가운데가 지워진다"]],
    summary: {
      figure: figTelescope,
      terms: [["부분분수", "하나의 분수를 단위분수의 차(또는 합)로 쪼갠 것"]],
      facts: ["<b>1/(□ × (□ + 1)) = 1/□ − 1/(□ + 1)</b>", "두 수의 차가 d면 1/(□ × (□ + d)) = (1/□ − 1/(□ + d)) ÷ d", "더하면 가운데가 모두 지워지고 처음과 끝만 남는다", "분모가 2, 6, 12, 20, 30 …이면 연속한 두 수의 곱(1×2, 2×3, …)"]
    },
    pitfall: "차가 d인 두 수의 곱이면 마지막에 d로 나누는 것을 잊지 않아요.",
    example: {
      prompt: "1/(1×3) + 1/(3×5) + 1/(5×7) + 1/(7×9)를 계산하세요.",
      figure: figTelescope,
      steps: [
        { ask: "두 수의 차 d =", answer: "2", unit: "", why: "3 − 1 = 5 − 3 = 2입니다.", hint: "3 − 1" },
        { ask: "지우고 남은 1 − 1/9 = □/9, □는?", answer: "8", unit: "", why: "가운데 1/3, 1/5, 1/7이 지워집니다.", hint: "9 − 1" },
        { ask: "8/9 ÷ 2 = □/9, □는?", answer: "4", unit: "", why: "답은 4/9입니다.", hint: "8 ÷ 2" }
      ]
    },
    check: C3("c3-partial-fraction-sum")
  }],
  "2/1": [{
    id: "number-line", title: "수직선 위의 등분점과 내분점",
    recall: { figure: () => numberLine([[3, "3"], [7, "7"]], { from: 2, to: 8 }), text: "3과 7 사이의 거리는 4예요.", ask: "3과 7 사이를 4등분하면 한 칸은?", options: ["1", "4", "2"], answer: 0, why: "4 ÷ 4 = 1이에요.", hint: "거리 ÷ 칸 수" },
    explore: [["drill", "number-line", "수직선 위의 등분점과 내분점 연습"]], proofs: [],
    summary: {
      figure: () => numberLine([[2, "A"], [5, "P"], [8, "B"]], { from: 1, to: 9, label: "AP : PB = 1 : 1이면 P는 가운데" }),
      terms: [["등분", "같은 간격으로 나누기"], ["내분점", "선분을 정한 비로 나누는 점"]],
      facts: ["한 칸 = (두 수의 차) ÷ (칸 수)", "왼쪽 수에서 □칸 = 왼쪽 수 + 한 칸 × □", "AP : PB = m : n이면 <b>P = A + (B − A) × m/(m + n)</b>", "끝이 분수여도 같은 방법 — 차를 먼저 구한다"]
    },
    pitfall: "등분한 칸 수와 점의 개수를 헷갈리지 않아요(4등분이면 칸 4개, 사이 점 3개).",
    example: {
      prompt: "수직선 위의 A(2), B(14) 사이에 AP : PB = 1 : 3인 점 P에 해당하는 수는?",
      figure: () => numberLine([[2, "A"], [5, "P"], [14, "B"]], { from: 1, to: 15 }),
      steps: [
        { ask: "AB의 길이 =", answer: "12", unit: "", why: "14 − 2입니다.", hint: "14 − 2" },
        { ask: "AP = 12 × 1/4 =", answer: "3", unit: "", why: "1 : 3이면 전체 4칸 중 1칸입니다.", hint: "12 ÷ 4" },
        { ask: "P = 2 + 3 =", answer: "5", unit: "", why: "A에서 3만큼 간 자리입니다.", hint: "A + AP" }
      ]
    },
    check: C3("c3-number-line-split")
  }],
  "2/2": [{
    id: "ratio-chain", title: "연비 — 세 양을 한 줄의 비로",
    recall: { figure: figRatio, text: "비의 앞뒤에 같은 수를 곱해도 비는 같아요: 2 : 3 = 4 : 6.", ask: "3 : 4와 같은 비는?", options: ["9 : 12", "6 : 7", "4 : 3"], answer: 0, why: "앞뒤에 3을 곱했어요.", hint: "같은 수 곱하기" },
    explore: [["lab", "c3-ratio", "막대로 잇는 연비"]], proofs: [],
    summary: {
      figure: figRatio,
      terms: [["연비", "세 양 이상의 비 가 : 나 : 다"]],
      facts: ["두 비에 함께 있는 양을 <b>최소공배수로 맞춰</b> 잇는다", "「B는 A의 1.5배」는 A : B = 2 : 3 — A를 1로 두고 분모를 맞춘다", "값의 비는 개수의 거꾸로 비(배 3개 = 감 5개면 배 : 감 = 5 : 3)", "합이나 차가 주어지면 한 칸의 크기를 먼저 구한다"]
    },
    pitfall: "맞출 때는 그 비의 앞뒤에 같은 수를 곱해야 해요 — 한쪽만 바꾸면 안 돼요.",
    example: {
      prompt: "가 : 나 = 2 : 3, 나 : 다 = 4 : 5일 때 가 : 나 : 다는?",
      figure: figRatio,
      steps: [
        { ask: "「나」를 3과 4의 최소공배수로 맞추면 나 =", answer: "12", unit: "", why: "두 비 모두 나를 12로 만듭니다.", hint: "3 × 4" },
        { ask: "가 : 나 = 2 : 3 = □ : 12, □는?", answer: "8", unit: "", why: "앞뒤에 4를 곱합니다.", hint: "2 × 4" },
        { ask: "나 : 다 = 4 : 5 = 12 : □, □는?", answer: "15", unit: "", why: "가 : 나 : 다 = 8 : 12 : 15입니다.", hint: "5 × 3" }
      ]
    },
    check: C3("c3-ratio-chain")
  }],
  "2/3": [{
    id: "gcd-lcm-ratio", title: "비와 최대공약수·최소공배수",
    recall: { figure: figRatio, text: "12와 18의 최대공약수는 6, 최소공배수는 36이에요.", ask: "12 ÷ 6과 18 ÷ 6은?", options: ["2와 3", "6과 9", "3과 2"], answer: 0, why: "최대공약수로 나누면 서로소인 두 수가 남아요.", hint: "12 ÷ 6" },
    explore: [["drill", "gcd-lcm-ratio", "비와 최대공약수·최소공배수 연습"]], proofs: [],
    summary: {
      figure: figRatio,
      terms: [["서로소", "최대공약수가 1인 두 수"]],
      facts: ["A : B = a : b(서로소)면 <b>A = a × G, B = b × G</b>(G = 최대공약수)", "최소공배수 = a × b × G", "최대공약수 × 최소공배수 = A × B", "세 수의 비 a : b : c면 최소공배수 = (a, b, c의 최소공배수) × G"]
    },
    pitfall: "비를 가장 간단하게 만든 뒤(서로소로) 최대공약수를 곱해요.",
    example: {
      prompt: "A : B = 3 : 5이고 최소공배수가 90일 때 A와 B는?",
      figure: figRatio,
      steps: [
        { ask: "최소공배수 = 3 × 5 × G = 90에서 G =", answer: "6", unit: "", why: "15 × G = 90입니다.", hint: "90 ÷ 15" },
        { ask: "A = 3 × 6 =", answer: "18", unit: "", why: "B = 5 × 6 = 30입니다.", hint: "a × G" }
      ]
    },
    check: C3("c3-gcd-lcm-ratio")
  }],
  "3/1": [{
    id: "average", title: "평균 — 고르게 맞추기",
    recall: { figure: figAvg, text: "평균 = 자료의 합 ÷ 자료의 수예요.", ask: "3, 5, 4, 8의 평균은?", options: ["5", "4", "6"], answer: 0, why: "합 20 ÷ 4 = 5예요.", hint: "합 ÷ 개수" },
    explore: [["drill", "average", "평균 — 고르게 맞추기 연습"]], proofs: [],
    summary: {
      figure: figAvg,
      terms: [["평균", "자료를 고르게 맞춘 값 — 합 ÷ 개수"]],
      facts: ["합 = <b>평균 × 개수</b> — 합으로 바꾸어 따진다", "새 자료가 평균을 d만큼 올리면, 새 자료 = 새 평균 + d × (앞의 개수)", "한 자료를 x만큼 바꾸면 평균은 x ÷ 개수만큼 바뀐다", "목표 평균이 있으면 필요한 합 − 지금 합"]
    },
    pitfall: "평균끼리 그냥 더하거나 빼지 않아요 — 합으로 바꿔 계산해요.",
    example: {
      prompt: "4번 본 시험의 평균이 80점이었는데 5번째 시험을 보고 평균이 82점이 되었습니다. 5번째 점수는?",
      figure: figAvg,
      steps: [
        { ask: "5번의 합 = 82 × 5 =", answer: "410", unit: "점", why: "평균 × 개수입니다.", hint: "82 × 5" },
        { ask: "4번의 합 = 80 × 4 =", answer: "320", unit: "점", why: "앞의 합입니다.", hint: "80 × 4" },
        { ask: "5번째 점수 = 410 − 320 =", answer: "90", unit: "점", why: "또는 82 + 2 × 4 = 90입니다.", hint: "차" }
      ]
    },
    check: C3("c3-average-shift")
  }],
  "3/2": [{
    id: "lever-average", title: "지렛대의 원리와 두 모둠의 평균",
    recall: { figure: () => lever("2", "3", 0.6, "무게 × 거리가 같으면 평형"), text: "시소는 (무게) × (받침점까지의 거리)가 양쪽에서 같을 때 평형을 이뤄요.", ask: "무게 2와 3이 평형이면 받침점까지의 거리의 비는?", options: ["3 : 2", "2 : 3", "1 : 1"], answer: 0, why: "거리는 무게의 거꾸로 비예요.", hint: "거꾸로" },
    explore: [["drill", "lever-average", "지렛대의 원리와 두 모둠의 평균 연습"]], proofs: [["c3a/lever-balance", "지렛대로 보는 합친 평균"]],
    summary: {
      figure: () => lever("20명", "10명", 1 / 3, "전체 평균 = 받침점"),
      terms: [["지렛대의 원리", "받침점까지의 거리의 비 = 무게의 거꾸로 비"]],
      facts: ["두 모둠의 평균을 양 끝, 인원을 무게로 놓으면 <b>전체 평균이 받침점</b>", "전체 평균은 사람이 많은 쪽 평균에 더 가깝다", "평균의 차를 인원의 거꾸로 비로 나누면 전체 평균의 자리", "거꾸로 거리의 비로 인원의 비를 구한다(합격·불합격 문제)"]
    },
    pitfall: "거리의 비와 인원의 비는 거꾸로 — 많은 쪽이 받침점에 가까워요.",
    example: {
      prompt: "남학생 20명의 평균 70점, 여학생 10명의 평균 79점일 때 전체 평균은?",
      figure: () => lever("70점", "79점", 1 / 3, "20명 : 10명 → 거리 1 : 2"),
      steps: [
        { ask: "두 평균의 차 =", answer: "9", unit: "점", why: "79 − 70입니다.", hint: "79 − 70" },
        { ask: "인원 20 : 10 = 2 : 1이라 거리 = 1 : 2 — 남학생 평균에서 9 × 1/3 =", answer: "3", unit: "점", why: "많은 쪽(남학생)에 가깝습니다.", hint: "9 ÷ 3" },
        { ask: "전체 평균 = 70 + 3 =", answer: "73", unit: "점", why: "(20 × 70 + 10 × 79) ÷ 30과 같습니다.", hint: "70 + 3" }
      ]
    },
    check: C3("c3-lever-average")
  }],
  "3/3": [{
    id: "concentration", title: "지렛대의 원리와 농도",
    recall: { figure: () => lever("4%", "10%", 2 / 3, "섞은 농도 = 받침점"), text: "농도(%) = 소금 ÷ 소금물 × 100이에요.", ask: "소금 20g이 든 소금물 200g의 농도는?", options: ["10%", "20%", "5%"], answer: 0, why: "20 ÷ 200 × 100 = 10%예요.", hint: "소금 ÷ 소금물 × 100" },
    explore: [["drill", "concentration", "지렛대의 원리와 농도 연습"]], proofs: [["c3a/lever-balance", "지렛대로 보는 합친 평균"]],
    summary: {
      figure: () => lever("4%", "10%", 2 / 3, "무게의 거꾸로 비로 받침점"),
      terms: [["농도", "소금물에서 소금이 차지하는 비율(%)"]],
      facts: ["두 소금물을 섞으면 농도는 두 농도 사이 — <b>거리의 비 = 무게의 거꾸로 비</b>", "물을 더 넣거나 증발시키면 <b>소금의 양</b>이 그대로", "소금을 더 넣으면 <b>물의 양</b>이 그대로(소금은 100% 소금물로 볼 수도 있다)", "퍼내고 다시 넣기: 남은 소금물의 농도는 그대로이므로 소금의 양을 차례로 셈"]
    },
    pitfall: "섞은 소금물의 무게는 더해도, 농도는 그냥 더하지 않아요.",
    example: {
      prompt: "4%의 소금물 200g과 10%의 소금물 100g을 섞으면 몇 %인가요?",
      figure: () => lever("4%", "10%", 1 / 3, "200g : 100g → 거리 1 : 2"),
      steps: [
        { ask: "무게 200 : 100 = 2 : 1이라 거리의 비 = 1 : □, □는?", answer: "2", unit: "", why: "거리는 무게의 거꾸로 비입니다.", hint: "거꾸로" },
        { ask: "두 농도의 차 6을 1 : 2로 나누면 4%에서 □만큼, □는?", answer: "2", unit: "", why: "6 × 1/3 = 2입니다.", hint: "6 ÷ 3" },
        { ask: "섞은 농도 = 4 + 2 =", answer: "6", unit: "%", why: "소금 (8 + 10)g ÷ 300g × 100 = 6%와 같습니다.", hint: "4 + 2" }
      ]
    },
    check: C3("c3-concentration-mix")
  }]
};
