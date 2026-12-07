// 3과정 A2 「순환소수와 수직선좌표」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 대수 권이라 「따져 보기」 그림 논증은 두지 않는다.
import { svg, text, line, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const LIGHT = "#9aa8a0";
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const box = (x, y, w, h, label, fill = SOFT, color = INK) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` + text(x + w / 2, y + h / 2, label, { size: 14, weight: 700, color });
// 수직선(음수 눈금도): marks = [[값, 글자, 색]], arcs = [[처음, 끝, 글자]] 위로 휜 거리
const numberLine = (marks, { from = -5, to = 5, W = 300, label = "", arcs = [] } = {}) => {
  const x = (v) => 22 + (v - from) / (to - from) * (W - 44);
  let out = line(P(12, 84), P(W - 12, 84), { width: 2 }) + line(P(W - 20, 78), P(W - 12, 84), { width: 2 }) + line(P(W - 20, 90), P(W - 12, 84), { width: 2 });
  for (let v = from; v <= to; v += 1) out += line(P(x(v), 78), P(x(v), 90), { width: v === 0 ? 2 : 1.2 }) + text(x(v), 104, v < 0 ? `−${-v}` : String(v), { size: 11, color: v === 0 ? INK : LIGHT });
  arcs.forEach(([a, b, t]) => { const xa = x(a), xb = x(b), mx = (xa + xb) / 2; out += `<path d="M${xa} 74 Q${mx} ${74 - Math.min(40, Math.abs(xb - xa) / 2)} ${xb} 74" fill="none" stroke="${GREEN}" stroke-width="1.6" stroke-dasharray="4 3"/>` + text(mx, 74 - Math.min(40, Math.abs(xb - xa) / 2) / 2 - 8, t, { size: 12, color: GREEN }); });
  marks.forEach(([v, t, color = MARK]) => { out += dot(P(x(v), 84), 4.4, color) + text(x(v), 122, t, { size: 13, weight: 700, color }); });
  return svg(W, 140, out + (label ? text(W / 2, 14, label, { size: 12, color: GREEN }) : ""), "수직선");
};
// 긴 나눗셈의 나머지가 되돌아오는 고리
const figRepeat = () => svg(300, 120, [1, 3, 2, 6, 4, 5].map((r, i) => box(14 + i * 46, 26, 38, 30, String(r), i === 0 ? YELLOW : SOFT)).join("")
  + text(150, 76, "1 ÷ 7: 나머지 1 → 3 → 2 → 6 → 4 → 5 → 1(처음으로)", { size: 12 }) + text(150, 104, "나머지가 되돌아오면 몫도 그때부터 되풀이", { size: 12, color: GREEN }), "순환소수");
const figFinite = () => svg(300, 110, text(150, 30, "분모를 소인수분해: 40 = 2 × 2 × 2 × 5", { size: 13, weight: 700 }) + text(150, 58, "2와 5뿐 → 10, 100, 1000 …으로 만들 수 있다 → 유한소수", { size: 12 })
  + text(150, 86, "3·7·11 … 이 남으면 → 순환소수", { size: 12, color: MARK }), "유한소수");
const figEleven = () => svg(300, 120, ["5", "2", "□", "4", "8"].map((d, i) => box(40 + i * 46, 22, 38, 34, d, i % 2 === 0 ? YELLOW : SOFT)).join("")
  + text(150, 78, "노랑(일의 자리부터 1·3·5째) 합 − 초록 합", { size: 12 }) + text(150, 102, "이 차가 0이거나 11의 배수 → 11의 배수", { size: 12, color: GREEN }), "11의 배수 판정");
const figDivisors = () => svg(300, 130, [0, 1, 2, 3].map((i) => text(70 + i * 52, 22, `2${"⁰¹²³"[i]}`, { size: 12, color: GREEN })).join("") + [0, 1, 2].map((j) => text(28, 48 + j * 28, `3${"⁰¹²³"[j]}`, { size: 12, color: GREEN })).join("")
  + [0, 1, 2].map((j) => [0, 1, 2, 3].map((i) => box(50 + i * 52, 34 + j * 28, 40, 24, String(2 ** i * 3 ** j))).join("")).join("") + text(150, 124, "72 = 2³ × 3²의 약수: 4 × 3 = 12개", { size: 12, color: GREEN }), "약수의 개수");
const figZeros = () => svg(300, 110, [5, 10, 15, 20, 25].map((v, i) => box(16 + i * 56, 24, 48, 30, String(v), v === 25 ? YELLOW : SOFT)).join("") + text(150, 76, "5의 배수마다 5가 하나, 25의 배수는 하나 더", { size: 12 })
  + text(150, 100, "끝의 0 = 2 × 5 짝의 수 = 5의 개수", { size: 12, color: GREEN }), "끝자리 0");
const figGcd = () => svg(300, 120, text(150, 26, "A = G × □,  B = G × △  (□와 △는 서로소)", { size: 13, weight: 700 }) + text(150, 56, "최대공약수 = G,  최소공배수 = G × □ × △", { size: 13 })
  + text(150, 88, "그래서 A × B = 최대공약수 × 최소공배수", { size: 13, color: GREEN }), "최대공약수와 최소공배수");
const figCycle = () => { let out = ""; [[6, SOFT], [8, YELLOW]].forEach(([p, f], row) => { for (let t = 0; t <= 24; t += p) out += box(18 + t * 10.8, 18 + row * 40, 22, 26, String(t), f); }); return svg(300, 120, out + text(150, 108, "6과 8의 최소공배수 24마다 다시 함께", { size: 12, color: GREEN }), "다시 만나기"); };
const figEuclid = () => svg(300, 130, text(150, 24, "391 = 299 × 1 + 92", { size: 13 }) + text(150, 50, "299 = 92 × 3 + 23", { size: 13 }) + text(150, 76, "92 = 23 × 4 + 0", { size: 13, weight: 700, color: MARK })
  + text(150, 108, "나머지로 바꾸어도 최대공약수는 그대로 → 23", { size: 12, color: GREEN }), "유클리드 호제법");
const figBalance = () => svg(300, 120, line(P(40, 60), P(260, 60), { width: 3 }) + `<path d="M150 62 L136 92 L164 92 Z" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>`
  + box(60, 26, 70, 30, "3x − 6") + box(170, 26, 70, 30, "x + 8") + text(150, 112, "양쪽에 같은 일을 하면 등식은 그대로", { size: 12, color: GREEN }), "등식의 성질");
const figTwoWays = () => svg(300, 120, box(18, 20, 120, 30, "6개씩: 4개 남음") + box(162, 20, 120, 30, "8개씩: 10개 모자람", YELLOW)
  + text(150, 76, "사탕 수 = 6x + 4 = 8x − 10", { size: 14, weight: 700 }) + text(150, 104, "같은 양을 두 가지로 써서 등호로 잇는다", { size: 12, color: GREEN }), "일차방정식의 활용");
const figChase = () => svg(300, 120, line(P(20, 60), P(280, 60), { width: 2 }) + dot(P(40, 60), 6, MARK) + dot(P(170, 60), 6, GREEN) + text(40, 40, "형 90", { size: 12, color: MARK }) + text(170, 40, "동생 60", { size: 12, color: GREEN })
  + `<path d="M40 74 Q105 98 170 74" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"/>` + text(105, 104, "사이가 1분에 30씩 준다", { size: 12 }), "상대속도");
const figUnknown = () => svg(300, 120, box(20, 20, 56, 28, "다 = x", YELLOW) + box(110, 20, 76, 28, "나 = x + 5") + box(206, 20, 84, 28, "가 = 2x + 13")
  + text(150, 80, "가장 작은(기준이 되는) 양을 x로", { size: 13 }) + text(150, 104, "나머지는 모두 x로 나타낸다", { size: 12, color: GREEN }), "미지수 정하기");

export const PACKS = {
  "0/1": [{
    id: "repeating-decimal", title: "유한소수와 순환소수",
    recall: { figure: figFinite, text: "분수를 소수로 바꾸려면 분자를 분모로 나눠요. 분모를 10, 100, 1000으로 만들 수 있으면 나눗셈이 끝나요.", ask: "3/8을 분모가 1000인 분수로 바꾸면 분자는?", options: ["375", "300", "38"], answer: 0, why: "8 × 125 = 1000이라 분자도 3 × 125 = 375예요.", hint: "8에 무엇을 곱하면 1000?" },
    explore: [["drill", "repeating-decimal", "유한소수와 순환소수 연습"]], proofs: [],
    summary: {
      figure: figRepeat,
      terms: [["유한소수", "소수점 아래가 끝나는 소수"], ["순환소수", "소수점 아래에서 같은 숫자의 묶음(순환마디)이 끝없이 되풀이되는 소수"]],
      facts: ["기약분수의 분모를 소인수분해해 <b>2와 5뿐이면 유한소수</b>, 다른 소인수가 있으면 순환소수", "나머지는 분모보다 작아 언젠가 되돌아오고, 그때부터 몫이 되풀이된다", "n번째 자리 숫자: n을 순환마디의 자리 수로 나눈 나머지 자리", "순환마디가 k자리이면 분모는 9가 k개인 수(99, 999 …)"]
    },
    pitfall: "약분부터 하세요 — 6/15는 2/5로 약분되어 유한소수예요.",
    example: {
      prompt: "5/12를 소수로 나타내고 소수점 아래 30번째 자리의 숫자를 구하세요.",
      figure: figFinite,
      steps: [
        { ask: "12를 소인수분해하면 2와 5 말고 남는 소인수는?", answer: "3", unit: "", why: "12 = 2 × 2 × 3이라 순환소수입니다.", hint: "12 = 4 × □" },
        { ask: "5 ÷ 12 = 0.41666…의 순환마디는?", answer: "6", unit: "", why: "소수점 아래 셋째 자리부터 6이 되풀이됩니다.", hint: "끝없이 나오는 숫자" },
        { ask: "소수점 아래 30번째 자리의 숫자는?", answer: "6", unit: "", why: "셋째 자리부터는 모두 6입니다.", hint: "앞 두 자리만 4, 1" }
      ]
    },
    check: C3("c3-repeating-decimal")
  }],
  "0/2": [{
    id: "divisibility-test", title: "11의 배수와 99의 배수 판정",
    recall: { figure: figEleven, text: "3의 배수는 각 자리 숫자의 합이 3의 배수, 9의 배수는 각 자리 숫자의 합이 9의 배수예요.", ask: "2□7이 9의 배수이면 □는?", options: ["0", "9", "둘 다 돼요"], answer: 2, why: "2 + 7 = 9라 □가 0이어도 9여도 합이 9의 배수예요.", hint: "2 + □ + 7" },
    explore: [["drill", "divisibility-test", "11의 배수와 99의 배수 판정 연습"]], proofs: [],
    summary: {
      figure: figEleven,
      terms: [["홀수째 자리", "일의 자리부터 1·3·5 …째 자리"], ["짝수째 자리", "일의 자리부터 2·4·6 …째 자리"]],
      facts: ["<b>11의 배수</b>: (홀수째 자리 숫자의 합) − (짝수째 자리 숫자의 합)이 0 또는 11의 배수", "이유: 10 = 11 − 1, 100 = 99 + 1처럼 자리값이 11의 배수에서 1씩 모자라거나 남는다", "<b>99의 배수</b>: 일의 자리부터 두 자리씩 끊어 더한 합이 99의 배수", "9와 11의 배수이면 99의 배수 — 두 판정을 함께 쓴다"]
    },
    pitfall: "차가 음수가 되어도 돼요 — −11, 0, 11처럼 11의 배수이면 됩니다.",
    example: {
      prompt: "다섯 자리 수 52□48이 11의 배수가 되도록 □에 알맞은 숫자를 구하세요.",
      figure: figEleven,
      steps: [
        { ask: "홀수째 자리(8, □, 5)의 합 = 13 + □. 짝수째 자리(4, 2)의 합은?", answer: "6", unit: "", why: "4 + 2 = 6입니다.", hint: "초록 칸" },
        { ask: "(13 + □) − 6 = 7 + □가 11의 배수가 되는 □는?", answer: "4", unit: "", why: "7 + 4 = 11입니다.", hint: "□는 0~9" },
        { ask: "52448 ÷ 11의 몫은?", answer: "4768", unit: "", why: "11 × 4768 = 52448 — 나누어떨어집니다.", hint: "확인" }
      ]
    },
    check: C3("c3-divisibility-test")
  }],
  "0/3": [{
    id: "divisor-count", title: "소인수분해로 약수의 개수 세기",
    recall: { figure: figDivisors, text: "12의 약수는 1, 2, 3, 4, 6, 12 — 짝을 지어 찾으면 빠뜨리지 않아요.", ask: "18의 약수는 몇 개인가요?", options: ["6개", "5개", "4개"], answer: 0, why: "1, 2, 3, 6, 9, 18이에요.", hint: "1 × 18, 2 × 9, 3 × 6" },
    explore: [["drill", "divisor-count", "소인수분해로 약수의 개수 세기 연습"]], proofs: [["c3a/divisor-grid", "약수의 개수를 표로 세기"]],
    summary: {
      figure: figDivisors,
      terms: [["소인수분해", "자연수를 소수들의 곱으로 나타내기 — 72 = 2^3 × 3^2"]],
      facts: ["약수는 각 소인수를 0번부터 지수만큼까지 골라 곱한 것", "그래서 <b>약수의 개수 = (지수 + 1)들의 곱</b>", "약수가 홀수 개 ⇔ 제곱수(짝이 자기 자신인 약수가 하나)", "약수가 꼭 3개 ⇔ 소수의 제곱"]
    },
    pitfall: "지수에 1을 더하는 것을 잊지 마세요 — 그 소인수를 고르지 않는(0번) 경우도 있어요.",
    example: {
      prompt: "72의 약수는 몇 개인가요? 또 1부터 50까지의 수 가운데 약수가 홀수 개인 수는 몇 개인가요?",
      figure: figDivisors,
      steps: [
        { ask: "72 = 2^□ × 3^2에서 □는?", answer: "3", unit: "", why: "72 = 8 × 9입니다.", hint: "8 = 2 × 2 × 2" },
        { ask: "약수의 개수 (3 + 1) × (2 + 1) =", answer: "12", unit: "개", why: "표의 칸 수와 같습니다.", hint: "4 × 3" },
        { ask: "50 이하의 제곱수(1, 4, 9, …)는 몇 개?", answer: "7", unit: "개", why: "1, 4, 9, 16, 25, 36, 49입니다.", hint: "7 × 7 = 49" }
      ]
    },
    check: C3("c3-divisor-count")
  }, {
    id: "factorial-zeros", title: "n!의 끝자리 0의 개수",
    recall: { figure: figZeros, text: "10 = 2 × 5라서 곱에 2와 5가 한 쌍 있을 때마다 끝에 0이 하나 생겨요.", ask: "4 × 25의 끝자리 0은 몇 개?", options: ["2개", "1개", "0개"], answer: 0, why: "4 × 25 = 100 — 2가 두 개, 5가 두 개예요.", hint: "곱해 보기" },
    explore: [["drill", "factorial-zeros", "n!의 끝자리 0의 개수 연습"]], proofs: [["c3a/factorial-fives", "끝자리 0과 5의 개수"]],
    summary: {
      figure: figZeros,
      terms: [["n!", "1부터 n까지의 자연수를 모두 곱한 수(n 팩토리얼)"]],
      facts: ["2는 짝수마다 있어 늘 5보다 많다 — <b>끝의 0의 개수 = 곱 안의 5의 개수</b>", "5의 개수 = n ÷ 5의 몫 + n ÷ 25의 몫 + n ÷ 125의 몫 + …", "25의 배수를 지나면 0이 한꺼번에 둘 이상 늘어 어떤 개수는 건너뛴다", "(n! − 1)의 끝의 9의 개수 = n!의 끝의 0의 개수"]
    },
    pitfall: "25, 50, 75 …에는 5가 두 개 들어 있어요 — n ÷ 25의 몫을 꼭 더하세요.",
    example: {
      prompt: "60!의 끝자리에는 0이 몇 개 연속하나요?",
      figure: figZeros,
      steps: [
        { ask: "60 ÷ 5의 몫은?", answer: "12", unit: "", why: "5의 배수가 12개입니다.", hint: "5, 10, …, 60" },
        { ask: "60 ÷ 25의 몫은?", answer: "2", unit: "", why: "25와 50에 5가 하나씩 더 있습니다.", hint: "25, 50" },
        { ask: "끝자리 0의 개수 =", answer: "14", unit: "개", why: "12 + 2 = 14입니다.", hint: "두 몫의 합" }
      ]
    },
    check: C3("c3-factorial-zeros")
  }],
  "1/1": [{
    id: "gcd-lcm-pair", title: "최대공약수와 최소공배수로 두 수 찾기",
    recall: { figure: figGcd, text: "12와 18의 최대공약수는 6, 최소공배수는 36이에요.", ask: "12 × 18과 6 × 36을 비교하면?", options: ["같아요", "12 × 18이 커요", "6 × 36이 커요"], answer: 0, why: "둘 다 216이에요.", hint: "곱해 보기" },
    explore: [["drill", "gcd-lcm-pair", "최대공약수와 최소공배수로 두 수 찾기 연습"]], proofs: [],
    summary: {
      figure: figGcd,
      terms: [["서로소", "1 말고는 공약수가 없는 두 수"]],
      facts: ["두 수를 A = G × □, B = G × △(□, △ 서로소)로 쓴다", "최소공배수 = G × □ × △ — 그래서 <b>A × B = 최대공약수 × 최소공배수</b>", "합이 주어지면 □ + △ = 합 ÷ G, 차가 주어지면 G는 차의 약수", "두 분수 어느 것에 곱해도 자연수 → (분모들의 최소공배수) ÷ (분자들의 최대공약수)"]
    },
    pitfall: "□와 △가 서로소인지 꼭 보세요 — 아니면 최대공약수가 G보다 커져요.",
    example: {
      prompt: "두 자리 자연수 A, B(A < B)의 곱이 864이고 최소공배수가 144입니다. A와 B를 구하세요.",
      figure: figGcd,
      steps: [
        { ask: "최대공약수 = 864 ÷ 144 =", answer: "6", unit: "", why: "곱 = 최대공약수 × 최소공배수입니다.", hint: "나눗셈" },
        { ask: "A = 6 × □, B = 6 × △에서 □ × △ =", answer: "24", unit: "", why: "144 ÷ 6 = 24입니다.", hint: "최소공배수 ÷ G" },
        { ask: "서로소 짝 (1, 24), (3, 8) 가운데 두 자리가 되는 쪽의 A는?", answer: "18", unit: "", why: "6 × 3 = 18, 6 × 8 = 48(6 × 24 = 144는 세 자리)입니다.", hint: "6 × 3" }
      ]
    },
    check: C3("c3-gcd-lcm-pair")
  }],
  "1/2": [{
    id: "lcm-cycle", title: "최소공배수로 다시 만나기",
    recall: { figure: figCycle, text: "6초마다 우는 새와 8초마다 우는 새가 함께 울면, 다음에 함께 우는 것은 24초 뒤예요.", ask: "4분마다 오는 버스와 6분마다 오는 버스가 함께 온 뒤 다시 함께 오는 것은?", options: ["12분 뒤", "24분 뒤", "10분 뒤"], answer: 0, why: "4와 6의 최소공배수 12예요.", hint: "4의 배수 ∩ 6의 배수" },
    explore: [["lab", "c3-lcm", "다시 함께 켜지는 불"]], proofs: [],
    summary: {
      figure: figCycle,
      terms: [["주기", "같은 모양이 다시 시작될 때까지의 시간·횟수"]],
      facts: ["주기가 다른 것들은 <b>주기들의 최소공배수마다</b> 처음과 같아진다", "켜짐·꺼짐, 일함·쉼처럼 한 주기 안이 둘로 나뉘면 최소공배수 동안 하나씩 짚어 센다", "긴 기간은 (최소공배수 한 번의 수) × 몫 + 남은 날의 수", "맞물린 톱니바퀴: 지나간 톱니 수가 톱니 수들의 공배수"]
    },
    pitfall: "처음 출발한 때를 셀지 말지 문제를 다시 읽으세요.",
    example: {
      prompt: "원 위의 세 점이 한 바퀴에 6초, 8초, 10초 걸립니다. 출발점을 함께 지난 뒤 10분 동안 출발점을 함께 지나는 것은 몇 번인가요(처음 출발은 빼고)?",
      figure: figCycle,
      steps: [
        { ask: "6과 8의 최소공배수 =", answer: "24", unit: "", why: "24 = 6 × 4 = 8 × 3입니다.", hint: "8의 배수 중 6의 배수" },
        { ask: "24와 10의 최소공배수 =", answer: "120", unit: "초", why: "세 점은 120초마다 함께 지납니다.", hint: "24 × 5" },
        { ask: "600초 ÷ 120초 =", answer: "5", unit: "번", why: "10분 = 600초입니다.", hint: "나눗셈" }
      ]
    },
    check: C3("c3-lcm-cycle")
  }],
  "1/3": [{
    id: "euclid-gcd", title: "유클리드 호제법과 최대공약수의 활용",
    recall: { figure: figEuclid, text: "24와 36의 공약수는 1, 2, 3, 4, 6, 12 — 가장 큰 12가 최대공약수예요.", ask: "36 − 24 = 12와 24의 최대공약수는?", options: ["12", "6", "24"], answer: 0, why: "24와 36의 최대공약수와 같아요.", hint: "12는 24의 약수" },
    explore: [["drill", "euclid-gcd", "유클리드 호제법과 최대공약수의 활용 연습"]], proofs: [["c3a/euclid-squares", "정사각형 덜어 내기와 호제법"]],
    summary: {
      figure: figEuclid,
      terms: [["유클리드 호제법", "큰 수를 작은 수로 나눈 나머지로 바꾸기를 되풀이해 최대공약수를 찾는 방법"]],
      facts: ["두 수의 공약수는 두 수의 차(나머지)도 나눈다 — 그래서 최대공약수가 그대로", "나누어떨어질 때 <b>나눈 수가 최대공약수</b>", "나누어 나머지가 같으면 두 수의 차가 나누어떨어진다", "나머지가 주어지면 빼서 나누어떨어지게 만든 뒤 최대공약수 — 나누는 수는 나머지보다 커야 한다"]
    },
    pitfall: "말뚝을 둘레(닫힌 고리)에 박으면 말뚝 수 = 간격 수, 곧은 길이면 간격 수 + 1이에요.",
    example: {
      prompt: "유클리드 호제법으로 391과 299의 최대공약수를 구하세요.",
      figure: figEuclid,
      steps: [
        { ask: "391을 299로 나눈 나머지는?", answer: "92", unit: "", why: "391 = 299 × 1 + 92입니다.", hint: "391 − 299" },
        { ask: "299를 92로 나눈 나머지는?", answer: "23", unit: "", why: "299 = 92 × 3 + 23입니다.", hint: "92 × 3 = 276" },
        { ask: "92 = 23 × 4이므로 최대공약수는?", answer: "23", unit: "", why: "나누어떨어질 때 나눈 수입니다.", hint: "마지막에 나눈 수" }
      ]
    },
    check: C3("c3-euclid-gcd")
  }],
  "2/1": [{
    id: "linear-equation", title: "등식의 성질로 방정식 풀기",
    recall: { figure: figBalance, text: "양팔저울 양쪽에 같은 무게를 더하거나 빼도 저울은 기울지 않아요.", ask: "x + 5 = 12의 양쪽에서 5를 빼면?", options: ["x = 7", "x = 17", "x = 12"], answer: 0, why: "12 − 5 = 7이에요.", hint: "양쪽에서 같은 수" },
    explore: [["drill", "linear-equation", "등식의 성질로 방정식 풀기 연습"]], proofs: [],
    summary: {
      figure: figBalance,
      terms: [["방정식", "x의 값에 따라 참·거짓이 되는 등식"], ["해", "방정식을 참이 되게 하는 x의 값"]],
      facts: ["등식의 양변에 같은 수를 더하고, 빼고, 곱하고, 0이 아닌 수로 나누어도 등식", "괄호는 분배법칙으로 풀고, x가 든 항은 한쪽, 수는 다른 쪽으로", "분수가 있으면 분모들의 최소공배수를 양변에 곱한다", "ax + b = cx + d에서 a = c이면 b = d일 때 해가 무수히 많고, b ≠ d이면 해가 없다"]
    },
    pitfall: "괄호 앞이 빼기면 괄호 안의 부호가 모두 바뀌어요 — −2(x − 3) = −2x + 6.",
    example: {
      prompt: "방정식 3(x − 2) = x + 8을 푸세요.",
      figure: figBalance,
      steps: [
        { ask: "괄호를 풀면 3x − □ = x + 8에서 □는?", answer: "6", unit: "", why: "3 × 2 = 6입니다.", hint: "분배법칙" },
        { ask: "양변에서 x를 빼고 6을 더하면 2x =", answer: "14", unit: "", why: "8 + 6 = 14입니다.", hint: "x 항은 왼쪽으로" },
        { ask: "x =", answer: "7", unit: "", why: "양변을 2로 나눕니다. 넣어 보면 3 × 5 = 15 = 7 + 8입니다.", hint: "14 ÷ 2" }
      ]
    },
    check: C3("c3-linear-equation")
  }],
  "2/2": [{
    id: "equation-word", title: "일차방정식의 활용 — 나누어 주기",
    recall: { figure: figTwoWays, text: "x명에게 5개씩 주면 5x개, 거기에 3개가 남으면 5x + 3개예요.", ask: "x명에게 4개씩 주려는데 2개가 모자라면 가진 개수는?", options: ["4x − 2", "4x + 2", "4 + x − 2"], answer: 0, why: "4x개가 필요한데 2개가 부족해요.", hint: "모자라면 빼기" },
    explore: [["lab", "c3-share", "사탕 나누어 주기"]], proofs: [],
    summary: {
      figure: figTwoWays,
      terms: [["미지수", "모르는 수를 대신하는 글자 x"]],
      facts: ["<b>같은 양을 두 가지 방법으로 식으로 써서 등호로 잇는다</b>", "남으면 더하고, 모자라면 뺀다", "마지막 묶음이 덜 차면 「가득 찬 묶음 + 덜 찬 묶음」으로 나누어 쓴다", "구한 x를 문제에 넣어 두 방법이 같은 수가 되는지 확인"]
    },
    pitfall: "무엇을 x로 놓았는지 적어 두세요 — 답은 x가 아니라 물은 것(사탕 수)일 때가 많아요.",
    example: {
      prompt: "사탕을 친구들에게 6개씩 나누어 주면 4개가 남고, 8개씩 나누어 주면 10개가 모자랍니다. 사탕은 몇 개인가요?",
      figure: figTwoWays,
      steps: [
        { ask: "친구를 x명이라 하면 6x + 4 = 8x − 10에서 2x =", answer: "14", unit: "", why: "4 + 10 = 14입니다.", hint: "x 항은 한쪽" },
        { ask: "친구 수 x =", answer: "7", unit: "명", why: "14 ÷ 2 = 7입니다.", hint: "나눗셈" },
        { ask: "사탕 수 = 6 × 7 + 4 =", answer: "46", unit: "개", why: "8 × 7 − 10 = 46으로도 같습니다.", hint: "두 식에 넣어 확인" }
      ]
    },
    check: C3("c3-equation-word")
  }],
  "2/3": [{
    id: "relative-speed", title: "상대속도와 따라잡기",
    recall: { figure: figChase, text: "거리 = 빠르기 × 시간, 시간 = 거리 ÷ 빠르기예요.", ask: "1분에 80m씩 걸으면 400m는 몇 분?", options: ["5분", "4분", "320분"], answer: 0, why: "400 ÷ 80 = 5예요.", hint: "거리 ÷ 빠르기" },
    explore: [["drill", "relative-speed", "상대속도와 따라잡기 연습"]], proofs: [["c3a/catch-up", "같은 방향 따라잡기"]],
    summary: {
      figure: figChase,
      terms: [["상대속도", "한 사람이 다른 사람에게 다가가거나 멀어지는 빠르기"]],
      facts: ["<b>같은 방향이면 빠르기의 차</b>, 마주 보면 빠르기의 합으로 사이가 줄어든다", "둥근 길을 같은 방향으로 돌면 한 바퀴 차이 날 때 처음 만난다", "배: 내려갈 때 배 + 물, 거슬러 오를 때 배 − 물", "양초·물탱크·저금도 「차가 1분(한 달)마다 얼마씩 줄어드나」로 같은 생각"]
    },
    pitfall: "단위를 맞추세요 — km와 m, 시간과 분이 섞여 있으면 하나로 바꿉니다.",
    example: {
      prompt: "둘레가 1200m인 호수의 한 지점에서 형은 1분에 90m, 동생은 1분에 60m로 동시에 같은 방향으로 출발합니다. 몇 분 뒤에 처음 만나나요?",
      figure: figChase,
      steps: [
        { ask: "1분마다 형이 동생보다 더 가는 거리 =", answer: "30", unit: "m", why: "90 − 60 = 30입니다.", hint: "빠르기의 차" },
        { ask: "형이 한 바퀴(1200m) 더 가는 데 걸리는 시간 =", answer: "40", unit: "분", why: "1200 ÷ 30 = 40입니다.", hint: "거리 ÷ 상대속도" },
        { ask: "반대 방향으로 걸었다면 몇 분 뒤에 만날까요?", answer: "8", unit: "분", why: "1200 ÷ (90 + 60) = 8입니다.", hint: "빠르기의 합" }
      ]
    },
    check: C3("c3-relative-speed")
  }],
  "2/4": [{
    id: "choose-unknown", title: "미지수를 정하는 규칙",
    recall: { figure: figUnknown, text: "가는 나의 2배, 나는 다보다 3 크다면 다를 정하면 나와 가가 차례로 정해져요.", ask: "다 = 4이면 가는?", options: ["14", "11", "8"], answer: 0, why: "나 = 7, 가 = 14예요.", hint: "다 → 나 → 가" },
    explore: [["lab", "c3-share", "사탕 나누어 주기"]], proofs: [],
    summary: {
      figure: figUnknown,
      terms: [["기준량", "다른 양들이 「~의 몇 배」「~보다 몇 큰」으로 말해지는 양"]],
      facts: ["<b>가장 작은 양, 또는 여럿의 기준이 되는 양을 x로</b> 놓으면 분수·빼기가 줄어든다", "주고받은 뒤 같아지면 처음 차는 주고받은 수의 2배", "세 각·세 반·세 마을처럼 합이 주어지면 모두 x로 나타내 더한다", "공배수 조건이 있으면 x를 그 공배수의 몇 배로 놓는다"]
    },
    pitfall: "x를 가장 큰 양으로 놓으면 「의 반」 같은 분수가 생겨 계산이 어려워져요.",
    example: {
      prompt: "세 수 가, 나, 다의 합은 54입니다. 가는 나의 2배보다 3 크고, 나는 다보다 5 큽니다. 가를 구하세요.",
      figure: figUnknown,
      steps: [
        { ask: "다를 x로 두면 나 = x + 5, 가 = 2x + □에서 □는?", answer: "13", unit: "", why: "2(x + 5) + 3 = 2x + 13입니다.", hint: "2 × 5 + 3" },
        { ask: "x + (x + 5) + (2x + 13) = 54에서 x =", answer: "9", unit: "", why: "4x + 18 = 54, 4x = 36입니다.", hint: "36 ÷ 4" },
        { ask: "가 =", answer: "31", unit: "", why: "2 × 9 + 13 = 31(나 14, 다 9, 합 54)입니다.", hint: "2x + 13" }
      ]
    },
    check: C3("c3-equation-word")
  }],
  "3/1": [{
    id: "coordinate-move", title: "수직선 위에서 움직이기",
    recall: { figure: () => numberLine([[-2, "−2"], [3, "3", GREEN]], { arcs: [[-2, 3, "5"]] }), text: "수직선에서 오른쪽이 양의 방향, 왼쪽이 음의 방향이에요.", ask: "−2에서 양의 방향으로 5만큼 가면?", options: ["3", "−7", "7"], answer: 0, why: "−2 + 5 = 3이에요.", hint: "오른쪽으로 다섯 칸" },
    explore: [["drill", "coordinate-move", "수직선 위에서 움직이기 연습"]], proofs: [],
    summary: {
      figure: () => numberLine([[-3, "−3"], [2, "2", GREEN]], { arcs: [[-3, 2, "음의 방향으로 −5"]] }),
      terms: [["좌표", "수직선 위의 점에 대응하는 수"], ["원점", "좌표가 0인 점"]],
      facts: ["양의 방향으로 a만큼 = <b>+ a</b>, 음의 방향으로 a만큼 = <b>− a</b>", "「음의 방향으로 −5만큼」은 반대로 돌아 양의 방향으로 5만큼", "문자가 있으면 그 식 그대로 더하고 뺀다 — (−2a + 1) − 4", "두 점 사이의 거리 = 큰 좌표 − 작은 좌표"]
    },
    pitfall: "방향의 부호와 거리의 부호가 둘 다 음이면 두 번 뒤집혀 양의 방향이 돼요.",
    example: {
      prompt: "수직선 위의 −3에서 음의 방향으로 −5만큼 간 점의 좌표를 구하세요.",
      figure: () => numberLine([[-3, "−3"], [2, "?", GREEN]], { arcs: [[-3, 2, ""]] }),
      steps: [
        { ask: "음의 방향으로 −5만큼 = 양의 방향으로 몇만큼?", answer: "5", unit: "", why: "방향도 거리도 반대라 두 번 뒤집힙니다.", hint: "− × − " },
        { ask: "좌표 = −3 + 5 =", answer: "2", unit: "", why: "오른쪽으로 다섯 칸입니다.", hint: "수직선에서 세기" }
      ]
    },
    check: C3("c3-coordinate-line")
  }],
  "3/2": [{
    id: "coordinate-divide", title: "수직선 좌표와 내분점",
    recall: { figure: () => numberLine([[-4, "A"], [2, "P", GREEN], [5, "B"]], { from: -5, to: 6, arcs: [[-4, 2, "6"], [2, 5, "3"]] }), text: "A에서 P까지 6, P에서 B까지 3이면 AP : PB = 6 : 3 = 2 : 1이에요.", ask: "A(0), B(10)의 한가운데 점은?", options: ["5", "10", "0"], answer: 0, why: "(0 + 10) ÷ 2 = 5예요.", hint: "반" },
    explore: [["drill", "coordinate-divide", "수직선 좌표와 내분점 연습"]], proofs: [],
    summary: {
      figure: () => numberLine([[-4, "A"], [2, "P", GREEN], [5, "B"]], { from: -5, to: 6, arcs: [[-4, 2, "2"], [2, 5, "1"]] }),
      terms: [["내분점", "선분 AB 위에서 AP : PB = m : n이 되게 나누는 점 P"]],
      facts: ["AB를 m : n으로 나누면 <b>AP = AB × m ÷ (m + n)</b>, P = A + AP", "가운데 점 = (두 좌표의 합) ÷ 2", "n등분하는 점: 한 칸 = AB ÷ n, k째 점 = A + 한 칸 × k", "가운데 점과 한 끝을 알면 다른 끝 = 가운데 + (가운데 − 끝)"]
    },
    pitfall: "AP를 구한 뒤 A의 좌표에 더하는 것을 잊지 마세요 — AP는 거리, P는 좌표예요.",
    example: {
      prompt: "수직선 위의 두 점 A(−4), B(11)에 대하여 AP : PB = 2 : 3인 점 P의 좌표를 구하세요.",
      figure: () => numberLine([[-4, "A"], [2, "P", GREEN], [11, "B"]], { from: -5, to: 12, W: 320 }),
      steps: [
        { ask: "AB의 길이 = 11 − (−4) =", answer: "15", unit: "", why: "11 + 4 = 15입니다.", hint: "큰 좌표 − 작은 좌표" },
        { ask: "AP = 15 × 2 ÷ 5 =", answer: "6", unit: "", why: "다섯 몫 중 두 몫입니다.", hint: "2 + 3 = 5" },
        { ask: "P = −4 + 6 =", answer: "2", unit: "", why: "PB = 11 − 2 = 9, 6 : 9 = 2 : 3으로 맞습니다.", hint: "A에서 오른쪽으로 6" }
      ]
    },
    check: C3("c3-coordinate-line")
  }],
  "3/3": [{
    id: "absolute-value", title: "절댓값 — 원점까지의 거리",
    recall: { figure: () => numberLine([[-3, "−3"], [3, "3"]], { arcs: [[-3, 0, "3"], [0, 3, "3"]] }), text: "−3과 3은 원점에서 똑같이 3만큼 떨어져 있어요.", ask: "|−7|은?", options: ["7", "−7", "0"], answer: 0, why: "−7은 원점에서 7만큼 떨어져 있어요.", hint: "거리는 음수가 아니에요" },
    explore: [["drill", "absolute-value", "절댓값 — 원점까지의 거리 연습"]], proofs: [["c3a/abs-distance", "절댓값은 거리"]],
    summary: {
      figure: () => numberLine([[3, "3"], [-2, "−2", GREEN], [8, "8", GREEN]], { from: -3, to: 9, arcs: [[-2, 3, "5"], [3, 8, "5"]] }),
      terms: [["절댓값 |a|", "수직선에서 원점과 a 사이의 거리"]],
      facts: ["<b>|x − a|는 x와 a 사이의 거리</b>", "|x − a| = b(b > 0)의 해는 a − b와 a + b 두 개", "|x| ≤ n인 정수는 −n부터 n까지 2n + 1개", "[a](가우스 기호)는 a보다 크지 않은 가장 큰 정수 — [−1.5] = −2"]
    },
    pitfall: "절댓값이 같은 수는 하나가 아니라 둘(+, −)이에요 — 0만 하나예요.",
    example: {
      prompt: "|x − 3| = 5를 만족하는 x를 모두 구하고 두 수의 합을 구하세요.",
      figure: () => numberLine([[3, "3"]], { from: -3, to: 9, arcs: [[-2, 3, "5"], [3, 8, "5"]] }),
      steps: [
        { ask: "3에서 오른쪽으로 5만큼 간 수 =", answer: "8", unit: "", why: "3 + 5 = 8입니다.", hint: "더하기" },
        { ask: "왼쪽으로 5만큼 간 수 3 − 5와 8의 합 =", answer: "6", unit: "", why: "(−2) + 8 = 6입니다.", hint: "3 − 5 = −2" }
      ]
    },
    check: C3("c3-absolute-value")
  }],
  "3/4": [{
    id: "absolute-equation", title: "절댓값이 있는 방정식",
    recall: { figure: () => numberLine([[-1, "−1"], [4, "4"], [1, "x", GREEN]], { from: -3, to: 6, arcs: [[-1, 1, "2"], [1, 4, "3"]] }), text: "x가 −1과 4 사이에 있으면 두 점까지의 거리의 합은 늘 5예요.", ask: "x = 2일 때 |x + 1| + |x − 4|는?", options: ["5", "3", "7"], answer: 0, why: "3 + 2 = 5예요.", hint: "두 거리를 더해 보기" },
    explore: [["drill", "absolute-equation", "절댓값이 있는 방정식 연습"]], proofs: [["c3a/abs-distance", "절댓값은 거리"]],
    summary: {
      figure: () => numberLine([[-1, "−1"], [4, "4"]], { from: -3, to: 6, arcs: [[-1, 4, "5"]] }),
      terms: [["경계점", "절댓값 안이 0이 되는 x — 부호가 바뀌는 자리"]],
      facts: ["x의 범위가 정해지면 절댓값 안의 부호를 정해 기호를 벗긴다: 안이 양수면 그대로, 음수면 부호를 바꿔", "|x − a| + |x − b|(a < b)는 <b>x가 a와 b 사이일 때 가장 작고 그 값은 b − a</b>", "||x| − a| = b는 바깥부터: |x| = a + b 또는 a − b(음수면 버림)", "범위 밖에서 구한 해는 버린다 — 넣어 확인"]
    },
    pitfall: "범위를 나누어 푼 뒤, 구한 해가 그 범위 안에 있는지 꼭 확인하세요.",
    example: {
      prompt: "|x + 1| + |x − 4| = 5를 만족하는 정수 x는 모두 몇 개인가요?",
      figure: () => numberLine([[-1, "−1"], [4, "4"]], { from: -3, to: 6, arcs: [[-1, 4, "?"]] }),
      steps: [
        { ask: "두 점 −1과 4 사이의 거리 =", answer: "5", unit: "", why: "4 − (−1) = 5입니다.", hint: "큰 좌표 − 작은 좌표" },
        { ask: "거리의 합이 5가 되려면 x는 두 점 사이(양 끝 포함) — 그런 정수는?", answer: "6", unit: "개", why: "−1, 0, 1, 2, 3, 4입니다.", hint: "−1부터 4까지 세기" }
      ]
    },
    check: C3("c3-absolute-value")
  }]
};
