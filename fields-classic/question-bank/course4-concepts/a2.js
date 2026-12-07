// 4과정 A2 「부등식과 해석기하·농도·속력」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다).
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK } from "../course2-concepts/pack-kit.js?v=20261129j";

const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const LIGHT = "#9aa8a0";
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const numLine = (marks) => svg(250, 110, line(P(15, 60), P(235, 60), { color: INK, width: 1.8 }) + marks, "수직선");
const figAbsIneq = () => numLine(dot(P(70, 60), 4, MARK) + dot(P(180, 60), 4, MARK) + line(P(70, 44), P(180, 44), { color: GREEN, width: 3 }) + nm(P(70, 60), "m", -3, 22) + nm(P(180, 60), "n", -3, 22) + text(78, 34, "거리가 r보다 작다", { size: 13, weight: 700, color: GREEN }));
const figProp = () => numLine(line(P(40, 44), P(120, 44), { color: GREEN, width: 3 }) + line(P(130, 44), P(210, 44), { color: MARK, width: 3 }) + text(46, 34, "x의 범위", { size: 13, weight: 700, color: GREEN }) + text(136, 34, "y의 범위", { size: 13, weight: 700, color: MARK }) + text(50, 92, "끝값끼리 조합해서 비교", { size: 13, weight: 700 }));
const figLit = () => numLine(dot(P(125, 60), 4, MARK) + nm(P(125, 60), "k", -3, 22) + line(P(125, 44), P(225, 44), { color: GREEN, width: 3 }) + text(60, 92, "(a − b)x > c : a − b의 부호에 따라 방향이 정해져요", { size: 11, weight: 700 }));
const bar = (a, b, c, ca, cb) => svg(250, 120, `<rect x="40" y="${70 - a}" width="55" height="${a}" fill="${ca}" opacity=".55"/><rect x="155" y="${70 - b}" width="55" height="${b}" fill="${cb}" opacity=".55"/>` + line(P(30, 70), P(220, 70), { color: INK, width: 1.6 }) + text(50, 92, "A", { size: 14, weight: 700 }) + text(165, 92, "B", { size: 14, weight: 700 }) + text(88, 20, c, { size: 13, weight: 700, color: GREEN }), "비교 막대");
const figConc = () => bar(50, 30, "소금 = 농도 × 양", GREEN, MARK);
const figDisc = () => bar(55, 40, "정가 → 할인가", GREEN, MARK);
const figChair = () => svg(250, 120, [0, 1, 2, 3, 4].map((i) => `<rect x="${20 + i * 44}" y="40" width="36" height="26" fill="${i === 4 ? "none" : SOFT}" stroke="${GREEN}" stroke-width="1.8" ${i === 4 ? 'stroke-dasharray="4 3"' : ""}/>`).join("") + text(22, 92, "마지막 의자는 0명 이상 가득 미만", { size: 13, weight: 700 }), "의자와 학생");
const figSpeed = () => svg(250, 110, line(P(20, 55), P(230, 55), { color: INK, width: 1.8 }) + line(P(20, 40), P(125, 40), { color: GREEN, width: 3 }) + line(P(125, 70), P(230, 70), { color: MARK, width: 3 }) + text(30, 28, "갈 때 v₁", { size: 13, weight: 700, color: GREEN }) + text(140, 92, "올 때 v₂", { size: 13, weight: 700, color: MARK }), "왕복 속력");
const figAlloy = () => bar(60, 25, "섞인 무게 = 무게의 합", GREEN, MARK);
const figMean = () => svg(250, 120, line(P(20, 80), P(230, 80), { color: INK, width: 1.8 }) + dot(P(60, 80), 4, GREEN) + dot(P(190, 80), 4, MARK) + dot(P(110, 80), 5, INK) + text(40, 66, "A평균", { size: 13, weight: 700, color: GREEN }) + text(168, 66, "B평균", { size: 13, weight: 700, color: MARK }) + text(86, 104, "전체 평균", { size: 13, weight: 700 }) + text(40, 24, "거리의 비 = 인원의 비 (거꾸로)", { size: 13, weight: 700 }), "지렛대로 보는 평균");
const figRel = () => svg(250, 110, line(P(20, 55), P(230, 55), { color: INK, width: 1.8 }) + dot(P(50, 55), 5, GREEN) + dot(P(200, 55), 5, MARK) + line(P(60, 40), P(100, 40), { color: GREEN, width: 2.4 }) + line(P(190, 40), P(150, 40), { color: MARK, width: 2.4 }) + text(40, 90, "마주 보면 속력의 합 · 같은 방향이면 차", { size: 13, weight: 700 }), "상대속도");
const figLoop = () => svg(250, 130, circle(P(125, 65), 48, { stroke: INK, width: 1.8 }) + dot(P(125, 17), 4.5, GREEN) + dot(P(125, 113), 4.5, MARK) + text(30, 126, "처음 만날 때까지 합 = 한 바퀴", { size: 13, weight: 700 }), "호수 둘레");
const figGrass = () => svg(250, 110, `<rect x="30" y="30" width="190" height="40" fill="${SOFT}" stroke="${GREEN}" stroke-width="1.8"/>` + text(40, 55, "처음 풀 + 자란 풀 = 먹은 풀", { size: 13, weight: 700 }) + text(40, 96, "소 한 마리가 하루 먹는 양을 1로", { size: 13, weight: 700 }), "목장 문제");

const mk = (id, title, recall, explore, proofs, summary, pitfall, example, type) => ({ id, title, recall, explore, proofs, summary, pitfall, example, check: C4(type) });
const step = (ask, answer, why, hint) => ({ ask, answer, unit: "", why, hint });

export const PACKS = {
  "0/1": [
    mk("abs-inequality", "절댓값 부등식 — 거리로 읽기",
      { figure: figAbsIneq, text: "|x − a| < r은 수직선에서 a와의 거리가 r보다 작다는 뜻이에요.", ask: "|x| < 3을 만족하는 x의 범위는?", options: ["−3 < x < 3", "x < 3", "x < −3 또는 x > 3"], answer: 0, why: "0에서 거리가 3보다 작은 수예요.", hint: "거리" },
      [["drill", "abs-inequality", "절댓값 부등식 연습"]], [],
      { figure: figAbsIneq, terms: [["해", "부등식을 참으로 만드는 수의 범위"]], facts: ["<b>|x − a| < r</b> ⟺ a − r < x < a + r", "<b>|x − a| > r</b> ⟺ x < a − r 또는 x > a + r", "|ax + b| < c는 −c < ax + b < c로 풀어요"] },
      "|…| > r은 두 조각이에요 — 한 줄로 쓰면 안 돼요.",
      { prompt: "|x − 2| < 5의 해가 m < x < n일 때 m + n은?", figure: figAbsIneq, steps: [step("m = 2 − 5 =", "-3", "2에서 5만큼 왼쪽이에요.", "2 − 5"), step("n = 2 + 5 =", "7", "2에서 5만큼 오른쪽이에요.", "2 + 5"), step("m + n =", "4", "−3 + 7이에요.", "−3 + 7")] }, "c4-abs-inequality")
  ],
  "0/2": [
    mk("ineq-property", "부등식의 성질 — 범위로 범위 만들기",
      { figure: figProp, text: "x와 y의 범위가 주어지면 x + y의 범위는 끝값끼리 더해서 구해요.", ask: "1 ≤ x ≤ 2, 3 ≤ y ≤ 4일 때 x + y의 최솟값은?", options: ["4", "6", "5"], answer: 0, why: "1 + 3이에요.", hint: "작은 끝끼리" },
      [["drill", "ineq-property", "부등식 성질 연습"]], [],
      { figure: figProp, terms: [["범위", "수가 놓일 수 있는 구간"]], facts: ["a ≤ x ≤ b, c ≤ y ≤ d이면 a + c ≤ x + y ≤ b + d", "<b>음수를 곱하면 부등호 방향이 바뀌어요</b>", "x − y는 x + (−y)로 바꿔 −y의 범위를 먼저 구해요"] },
      "x − y의 범위는 x의 최솟값에서 y의 최솟값을 빼는 게 아니에요 — −y의 범위를 먼저 구해요.",
      { prompt: "1 ≤ x ≤ 3, 2 ≤ y ≤ 5일 때 x − y의 최댓값은?", figure: figProp, steps: [step("−y의 최댓값은 y가 가장 작을 때, −2이므로 x − y가 가장 큰 때는 x = 3, y =", "2", "x는 크게, y는 작게예요.", "y의 최솟값"), step("x − y의 최댓값 = 3 − 2 =", "1", "큰 것에서 작은 것을 빼요.", "3 − 2")] }, "c4-ineq-property")
  ],
  "0/3": [
    mk("literal-ineq", "문자가 든 부등식 — 계수의 부호 살피기",
      { figure: figLit, text: "ax > b에서 a가 음수이면 양변을 a로 나눌 때 부등호가 뒤집혀요.", ask: "−2x > 6의 해는?", options: ["x < −3", "x > −3", "x < 3"], answer: 0, why: "음수로 나누면 방향이 바뀌어요.", hint: "−2로 나눔" },
      [["drill", "literal-ineq", "문자 부등식 연습"]], [],
      { figure: figLit, terms: [["계수", "문자에 곱해진 수"]], facts: ["(a − b)x > c의 해는 a − b의 부호에 따라 달라요", "해가 x > k꼴이면 x의 계수는 양수", "해가 x < k꼴이면 x의 계수는 음수"] },
      "계수가 0이 되는 경우는 따로 살펴요.",
      { prompt: "5x + 3 < 7x − 7의 해가 x > k일 때 k는?", figure: figLit, steps: [step("x항을 한쪽으로: 3 + 7 < 7x − 5x, 즉 10 < 2x이므로 x >", "5", "양변을 2로 나눠요.", "10 ÷ 2")] }, "c4-literal-ineq")
  ],
  "1/1": [
    mk("concentration", "소금물의 농도 — 소금의 양으로 세우기",
      { figure: figConc, text: "소금의 양 = 소금물의 양 × 농도예요.", ask: "10%의 소금물 200 g에 든 소금은?", options: ["20 g", "10 g", "200 g"], answer: 0, why: "200 × 0.1이에요.", hint: "곱하기" },
      [["drill", "concentration", "농도 연습"]], [],
      { figure: figConc, terms: [["농도", "소금물 전체에서 소금이 차지하는 비율"]], facts: ["<b>소금의 양 = 소금물의 양 × 농도 ÷ 100</b>", "섞기 전후 <b>소금의 양의 합</b>은 같아요", "물을 더하거나 증발시켜도 소금의 양은 그대로예요"] },
      "농도끼리 더하면 안 돼요 — 소금의 양끼리 더해요.",
      { prompt: "8%의 소금물 200 g과 9%의 소금물 100 g을 섞은 농도(%)를 x라 할 때 x는? (소금의 양으로)", figure: figConc, steps: [step("소금의 양의 합 = 16 + 9 =", "25", "200 × 0.08과 100 × 0.09예요.", "16 + 9"), step("전체 300 g 중 25 g이므로 농도 = 25 ÷ 300 × 100 의 값(소수 첫째 자리까지)", "8.3", "25/3 ≈ 8.3이에요.", "2500 ÷ 300")] }, "c4-concentration"),
    mk("discount", "정가와 이익 — 원가에서 시작하기",
      { figure: figDisc, text: "정가 = 원가 × (1 + 이익률), 판매가 = 정가 − 할인액이에요.", ask: "원가 1000원에 20% 이익을 붙인 정가는?", options: ["1200원", "1020원", "1002원"], answer: 0, why: "1000 × 1.2예요.", hint: "×1.2" },
      [["drill", "discount", "정가·할인 연습"]], [],
      { figure: figDisc, terms: [["원가", "물건을 사 올 때 값"]], facts: ["<b>정가 = 원가 × (1 + 이익률)</b>", "<b>이익 = 판매가 − 원가</b>", "퍼센트 할인은 정가에 (1 − 할인율)을 곱해요"] },
      "이익률은 원가 기준이에요 — 정가 기준이 아니에요.",
      { prompt: "원가 2000원에 25% 이익을 붙여 정가를 정하고 100원을 할인해 팔았을 때의 이익은?", figure: figDisc, steps: [step("정가 = 2000 × 1.25 =", "2500", "원가 + 25%예요.", "2000 × 1.25"), step("판매가 = 2500 − 100 = 2400이므로 이익 =", "400", "2400 − 2000이에요.", "판매가 − 원가")] }, "c4-discount")
  ],
  "1/2": [
    mk("chair-ineq", "의자와 학생 — 부등식으로 가두기",
      { figure: figChair, text: "마지막 의자에 앉은 학생 수는 0보다 크거나 같고 한 의자 정원보다 적어요.", ask: "5명씩 앉는 의자의 마지막 의자에는 최대 몇 명?", options: ["4명", "5명", "6명"], answer: 0, why: "5명이면 가득 찬 거예요.", hint: "가득 미만" },
      [["drill", "chair-ineq", "의자 부등식 연습"]], [],
      { figure: figChair, terms: [["정원", "한 의자에 앉는 사람 수"]], facts: ["학생 수 = (의자 수 − 1) × 정원 + 마지막 의자 학생 수", "마지막 의자: 1 ≤ 학생 수 ≤ 정원", "남는 학생이 있으면 그 수만큼 더해요"] },
      "구한 해가 자연수인지 꼭 확인해요.",
      { prompt: "학생이 의자에 5명씩 앉으면 3명이 앉지 못하고, 7명씩 앉으면 마지막 의자에 2명이 앉고 나머지는 가득 찬다. 의자 수를 x라 할 때 x는?", figure: figChair, steps: [step("학생 수 = 5x + 3이고 7(x − 1) + 2 와 같아요. 5x + 3 = 7x − 5이므로 2x =", "8", "7x − 5 − 5x − 3이에요.", "정리"), step("x =", "4", "8 ÷ 2예요.", "8 ÷ 2")] }, "c4-chair-ineq")
  ],
  "1/3": [
    mk("avg-speed", "평균 속력 — 걸린 시간의 합으로",
      { figure: figSpeed, text: "평균 속력 = 전체 거리 ÷ 걸린 시간 전체예요. 속력의 평균이 아니에요.", ask: "갈 때 시속 4 km, 올 때 시속 12 km의 평균 속력이 8 km일까요?", options: ["아니요, 걸린 시간이 달라요", "네", "알 수 없어요"], answer: 0, why: "느릴 때 시간이 더 오래 걸려요.", hint: "시간 합" },
      [["drill", "avg-speed", "평균 속력 연습"]], [],
      { figure: figSpeed, terms: [["평균 속력", "전체 거리 ÷ 전체 걸린 시간"]], facts: ["<b>평균 속력 = 전체 거리 ÷ 전체 시간</b>", "같은 거리를 속력 a, b로 왕복하면 평균 속력 = 2ab ÷ (a + b)", "시간 = 거리 ÷ 속력"] },
      "(4 + 12) ÷ 2처럼 속력끼리 평균 내면 안 돼요.",
      { prompt: "같은 길을 갈 때 시속 4 km, 올 때 시속 12 km로 왕복했다. 한쪽 거리를 12 km로 두면 왕복 걸린 시간(시간)은?", figure: figSpeed, steps: [step("갈 때 12 ÷ 4 =", "3", "거리 ÷ 속력이에요.", "12 ÷ 4"), step("올 때 12 ÷ 12 = 1이므로 전체 시간 =", "4", "3 + 1이에요.", "3 + 1")] }, "c4-avg-speed")
  ],
  "2/1": [
    mk("alloy", "합금 문제 — 무게의 합과 줄어든 양",
      { figure: figAlloy, text: "합금의 무게는 두 금속 무게의 합이고, 물속에서 줄어든 양도 각각의 합이에요.", ask: "금 a g, 은 b g의 합금 무게는?", options: ["a + b", "a × b", "a − b"], answer: 0, why: "합이에요.", hint: "합" },
      [["drill", "alloy", "합금 연습"]], [],
      { figure: figAlloy, terms: [["합금", "두 금속을 섞은 것"]], facts: ["금 x g + 은 y g = 합금 무게", "물속에서 줄어든 무게 = (금의 비율 × x) + (은의 비율 × y)", "미지수 둘 → 식 둘 → 연립방정식"] },
      "줄어드는 비율은 금속마다 달라요 — 하나로 뭉치면 안 돼요.",
      { prompt: "금 x g과 은 y g의 합금이 20 g이고 물속에서 x/10 + y/5 = 3 줄어들었다. 두 식에서 y를 구하면?", figure: figAlloy, steps: [step("x + y = 20, x + 2y = 30이므로 두 식을 빼면 y =", "10", "(x + 2y) − (x + y)예요.", "30 − 20")] }, "c4-alloy")
  ],
  "2/2": [
    mk("mean-count", "평균과 인원 — 지렛대로 보기",
      { figure: figMean, text: "두 반의 평균과 전체 평균의 거리의 비는 인원의 비를 거꾸로 한 거예요.", ask: "A반 평균 60, B반 평균 80, 전체 평균 70이면 A반과 B반의 인원은?", options: ["같아요", "A반이 많아요", "B반이 많아요"], answer: 0, why: "70은 두 평균의 한가운데예요.", hint: "가운데" },
      [["drill", "mean-count", "평균 인원 연습"]], [],
      { figure: figMean, terms: [["평균", "모두 더한 합 ÷ 개수"]], facts: ["<b>전체 합 = 반 평균 × 인원의 합</b>", "(전체 평균 − A평균) × A인원 = (B평균 − 전체 평균) × B인원", "평균이 가까운 쪽이 인원이 많아요"] },
      "평균의 평균은 인원이 같을 때만 전체 평균이에요.",
      { prompt: "A반 20명 평균 60점, B반 평균 77점, 전체 평균 67점. B반 인원을 x라 할 때 식 20 × (67 − 60) = x × (77 − 67)에서 x는?", figure: figMean, steps: [step("좌변 = 20 × 7 =", "140", "거리와 인원의 곱이에요.", "20 × 7"), step("x = 140 ÷ 10 =", "14", "우변 10x예요.", "140 ÷ 10")] }, "c4-mean-count")
    ,
    mk("salt-swap", "같은 양을 퍼내어 바꿔 넣기 — 두 농도가 같아지는 양",
      { figure: figConc, text: "두 그릇에서 같은 양을 퍼내 서로 바꾸어 넣어 농도가 같아졌다면 소금의 양으로 식을 세워요.", ask: "퍼낸 양을 x라 하면 처음 A그릇에 남은 소금물은?", options: ["A의 양 − x", "A의 양 + x", "x"], answer: 0, why: "퍼냈으니 줄어요.", hint: "퍼냄" },
      [["drill", "salt-swap", "소금물 바꾸기 연습"]], [],
      { figure: figConc, terms: [["퍼내어 바꾸기", "같은 양을 덜어 서로의 그릇에 넣는 일"]], facts: ["바꾸어 넣으면 두 그릇의 소금물 양은 처음과 같아요", "두 농도가 같으면 퍼낸 양 x = (두 양의 곱) ÷ (두 양의 합)", "소금의 양 = 양 × 농도"] },
      "퍼낸 양은 두 그릇에서 같은 값이에요.",
      { prompt: "A 6 g(농도 a%), B 3 g(농도 b%)에서 같은 양 x g을 바꿨더니 농도가 같아졌다. x = (6 × 3) ÷ (6 + 3)의 값은?", figure: figConc, steps: [step("6 × 3 = 18이고 6 + 3 = 9이므로 x =", "2", "18 ÷ 9예요.", "18 ÷ 9")] }, "c4-salt-swap")
  ],
  "3/1": [
    mk("avg-midpoint", "평균 속력 다시 — 구간이 나뉠 때",
      { figure: figSpeed, text: "구간마다 속력이 달라도 평균 속력은 전체 거리 ÷ 전체 시간이에요.", ask: "2시간 동안 시속 3 km, 3시간 동안 시속 5 km로 갔을 때 전체 거리는?", options: ["21 km", "8 km", "15 km"], answer: 0, why: "6 + 15예요.", hint: "거리 합" },
      [["drill", "avg-midpoint", "평균 속력 연습"]], [],
      { figure: figSpeed, terms: [["구간", "속력이 일정한 한 토막"]], facts: ["전체 거리 = 구간 거리의 합", "전체 시간 = 구간 시간의 합", "평균 속력 = 전체 거리 ÷ 전체 시간"] },
      "시간이 같을 때만 속력의 산술평균이 평균 속력이에요.",
      { prompt: "2시간 동안 시속 3 km, 3시간 동안 시속 5 km로 갔다. 평균 속력(시속 km)을 x라 할 때 21 ÷ 5 = x. x를 소수로 쓰면?", figure: figSpeed, steps: [step("전체 거리 = 6 + 15 =", "21", "시간 × 속력이에요.", "6 + 15"), step("x = 21 ÷ 5 =", "4.2", "전체 시간은 5시간이에요.", "21 ÷ 5")] }, "c4-avg-speed")
  ],
  "3/2": [
    mk("rel-speed", "상대속도 — 마주 보면 합, 같은 방향이면 차",
      { figure: figRel, text: "마주 보고 가면 매 시간 가까워지는 거리가 속력의 합이에요.", ask: "시속 3 km와 7 km로 마주 보고 가면 1시간에 가까워지는 거리는?", options: ["10 km", "4 km", "21 km"], answer: 0, why: "3 + 7이에요.", hint: "합" },
      [["drill", "rel-speed", "상대속도 연습"]], [],
      { figure: figRel, terms: [["상대속도", "한 사람이 본 다른 사람의 빠르기"]], facts: ["<b>마주 보면 속력의 합, 같은 방향이면 속력의 차</b>로 거리가 변해요", "만나는 시간 = 떨어진 거리 ÷ 상대속도", "따라잡는 시간도 같은 방식으로 구해요"] },
      "같은 방향인데 합을 쓰는 실수가 많아요.",
      { prompt: "60 km 떨어진 두 사람이 시속 3 km, 7 km로 마주 보고 동시에 출발하면 만나는 데 걸리는 시간(시간)은?", figure: figRel, steps: [step("가까워지는 빠르기 = 3 + 7 =", "10", "마주 보면 합이에요.", "3 + 7"), step("시간 = 60 ÷ 10 =", "6", "거리 ÷ 상대속도예요.", "60 ÷ 10")] }, "c4-rel-speed"),
    mk("meeting", "호수를 도는 두 사람 — 한 바퀴를 합으로",
      { figure: figLoop, text: "반대 방향으로 돌면 처음 만날 때까지 두 사람이 간 거리의 합이 한 바퀴예요.", ask: "반대 방향으로 돌 때 처음 만날 때까지 두 사람이 간 거리의 합은?", options: ["호수 둘레", "둘레의 반", "둘레의 두 배"], answer: 0, why: "한 바퀴예요.", hint: "합" },
      [["drill", "meeting", "호수 만남 연습"]], [],
      { figure: figLoop, terms: [["둘레", "호수 한 바퀴의 길이"]], facts: ["반대 방향: 두 사람이 간 거리의 합 = 둘레", "같은 방향: 빠른 사람이 간 거리 − 느린 사람이 간 거리 = 둘레", "시간 = 둘레 ÷ 상대속도"] },
      "같은 방향이면 합이 아니라 차예요.",
      { prompt: "둘레 700 m인 호수에서 분속 40 m, 30 m로 반대 방향으로 돌면 처음 만나는 것은 몇 분 뒤?", figure: figLoop, steps: [step("1분에 가까워지는 거리 = 40 + 30 =", "70", "반대 방향이면 합이에요.", "40 + 30"), step("시간 = 700 ÷ 70 =", "10", "둘레 ÷ 상대속도예요.", "700 ÷ 70")] }, "c4-meeting"),
    mk("newton", "뉴턴의 목장 — 자라는 풀 더하기",
      { figure: figGrass, text: "풀이 일정하게 자라면 먹은 양 = 처음 풀 + 자란 풀이에요.", ask: "소 한 마리가 하루에 먹는 양을 1이라 할 때, 소 2마리가 8일 먹으면 먹은 양은?", options: ["16", "10", "8"], answer: 0, why: "2 × 8이에요.", hint: "마리 × 일" },
      [["drill", "newton", "목장 연습"]], [],
      { figure: figGrass, terms: [["뉴턴 문제", "자라는 풀을 소가 먹는 문제"]], facts: ["먹은 양 = 소 수 × 일수", "먹은 양 = 처음 풀 + 하루 자라는 양 × 일수", "두 경우를 빼면 하루 자라는 양이 나와요"] },
      "자라는 양을 빼먹으면 답이 달라져요.",
      { prompt: "소 2마리는 8일, 소 5마리는 2일 만에 다 먹는다. 하루 자라는 양을 g(소 한 마리의 하루 먹는 양 = 1)라 할 때 16 − 10 = (8 − 2)g에서 g는?", figure: figGrass, steps: [step("g = 6 ÷ 6 =", "1", "하루 자라는 양이에요.", "6 ÷ 6"), step("처음 풀 = 16 − 8g =", "8", "2마리 × 8일에서 자란 풀을 빼요.", "16 − 8")] }, "c4-newton")
  ]
};
