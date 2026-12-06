// 3과정 A3 「농도와 속력」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 대수 권이라 「따져 보기」 그림 논증은 두지 않는다.
import { svg, text, line, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261123b";

const LIGHT = "#9aa8a0";
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const box = (x, y, w, h, label, fill = SOFT, color = INK, size = 13) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` + text(x + w / 2, y + h / 2, label, { size, weight: 700, color });
const note = (y, t, color = GREEN, size = 12) => text(150, y, t, { size, color });

// 비커 두 개를 섞는 그림(소금의 양으로 따짐)
const figMix = () => svg(300, 130, box(14, 20, 82, 46, "8% 300g") + text(112, 43, "+", { size: 18 }) + box(126, 20, 82, 46, "13% 200g", YELLOW) + text(222, 43, "=", { size: 18 }) + box(236, 20, 52, 46, "?%", "#fff", MARK)
  + note(88, "소금: 24g + 26g = 50g, 소금물: 500g") + note(112, "농도 = 소금 ÷ 소금물 × 100", INK), "소금물 섞기");
// 지렛대: 두 무리의 평균 사이에 전체 평균
const figLever = () => { const A = P(30, 70), B = P(270, 70), M = P(126, 70); return svg(300, 130, line(A, B, { width: 3 }) + `<path d="M${M.x} 72 L${M.x - 11} 96 L${M.x + 11} 96 Z" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>`
  + text(A.x, 52, "60점", { size: 12, weight: 700 }) + text(B.x, 52, "80점", { size: 12, weight: 700 }) + text(M.x, 52, "68점", { size: 12, weight: 700, color: MARK })
  + text((A.x + M.x) / 2, 88, "8", { size: 12, color: GREEN }) + text((M.x + B.x) / 2, 88, "12", { size: 12, color: GREEN }) + note(120, "사람 수의 비 = 거리의 거꾸로 비(12 : 8)"), "평균과 지렛대"); };
const figChange = () => svg(300, 120, box(20, 18, 120, 34, "작년 남 x · 여 y") + text(150, 35, "→", { size: 18 }) + box(160, 18, 124, 34, "올해 1.1x · 0.95y", YELLOW)
  + note(78, "x + y = 500 (작년 합)") + note(102, "0.1x − 0.05y = 5 (늘고 준 양)"), "작년과 올해");
const figCost = () => svg(300, 120, box(10, 30, 76, 34, "원가 100") + text(98, 47, "→", { size: 16 }) + box(110, 30, 82, 34, "정가 130", YELLOW) + text(204, 47, "→", { size: 16 }) + box(216, 30, 76, 34, "판매가 104", "#fff", MARK)
  + text(98, 22, "+30%", { size: 11, color: GREEN }) + text(204, 22, "−20%", { size: 11, color: GREEN }) + note(96, "원가를 100으로 두면 비율만으로 따질 수 있다"), "원가·정가·판매가");
const figAvgSpeed = () => svg(300, 120, box(20, 18, 120, 34, "갈 때 시속 3: 2시간") + box(160, 18, 120, 34, "올 때 시속 6: 1시간", YELLOW)
  + note(78, "거리 6km(3과 6의 최소공배수)로 두기") + note(102, "평균 = 12km ÷ 3시간 = 시속 4km", INK), "평균속력");
const figTrain = () => svg(300, 120, line(P(40, 60), P(200, 60), { color: LIGHT, width: 8 }) + box(200, 46, 60, 28, "기차", YELLOW) + text(120, 40, "다리", { size: 12, color: LIGHT })
  + note(96, "다 건너면: 다리 길이 + 기차 길이만큼 간다"), "기차와 다리");
const figChase = () => svg(300, 120, line(P(20, 60), P(280, 60), { width: 2 }) + dot(P(50, 60), 6, MARK) + dot(P(170, 60), 6, GREEN)
  + text(50, 40, "빠른 쪽", { size: 12, color: MARK }) + text(170, 40, "느린 쪽", { size: 12, color: GREEN }) + note(96, "같은 방향: 차 · 마주 보고: 합"), "상대속도");
const figNewton = () => svg(300, 130, box(16, 20, 130, 34, "10마리 × 20일 = 200") + box(154, 20, 130, 34, "15마리 × 10일 = 150", YELLOW)
  + note(78, "차 50 = 10일 동안 자란 풀 → 하루 5") + note(104, "처음 풀 = 200 − 5 × 20 = 100", INK), "뉴턴의 목장");
const figRatio = () => svg(300, 120, text(150, 30, "2x = 3y = 5z = 30", { size: 16, weight: 700 }) + text(150, 60, "x = 15,  y = 10,  z = 6", { size: 14 })
  + note(96, "같은 값을 계수들의 최소공배수로"), "연비");
const figTrees = () => svg(300, 130, box(40, 70, 40, 40, "2x") + box(110, 30, 40, 80, "5x", YELLOW) + text(60, 60, "+20", { size: 12, color: GREEN }) + text(130, 20, "+20", { size: 12, color: GREEN })
  + text(225, 60, "(2x + 20) : (5x + 20)", { size: 12, weight: 700 }) + text(225, 84, "= 1 : 2", { size: 12, weight: 700 }), "비례식의 활용");
const figWork = () => svg(300, 120, box(20, 18, 120, 34, "A 혼자 6시간") + box(160, 18, 120, 34, "B 혼자 12시간", YELLOW)
  + note(78, "전체 일 = 12로 두면 A 2, B 1씩(한 시간에)") + note(102, "함께: 12 ÷ 3 = 4시간", INK), "일의 양");
const figClock = () => { const o = P(90, 64); let out = `<circle cx="${o.x}" cy="${o.y}" r="50" fill="#fff" stroke="${INK}" stroke-width="2"/>`; for (let k = 0; k < 12; k += 1) { const a = (90 - k * 30) * Math.PI / 180; out += dot(P(o.x + 44 * Math.cos(a), o.y - 44 * Math.sin(a)), k % 3 ? 1.8 : 3, INK); }
  const hand = (deg, len, color, w) => line(o, P(o.x + len * Math.sin(deg * Math.PI / 180), o.y - len * Math.cos(deg * Math.PI / 180)), { color, width: w });
  return svg(300, 130, out + hand(100, 28, INK, 4) + hand(120, 40, MARK, 2.5) + text(220, 40, "분침 1분에 6°", { size: 12 }) + text(220, 64, "시침 1분에 1/2°", { size: 12 }) + text(220, 88, "차이 1분에 11/2°", { size: 12, color: GREEN }), "시계"); };
// 좌표평면(−5~5) 위에 점·선
const grid = (body = "", label = "좌표평면") => { const at = (x, y) => P(150 + x * 13, 70 - y * 13); let g = "";
  for (let i = -5; i <= 5; i += 1) g += line(at(i, -4.8), at(i, 4.8), { color: "#e1e9e5", width: 1 }) + line(at(-5.5, i), at(5.5, i), { color: "#e1e9e5", width: 1 });
  g += line(at(-5.7, 0), at(5.7, 0), { width: 1.4 }) + line(at(0, -5), at(0, 5), { width: 1.4 }) + text(at(5.7, 0).x + 4, at(5.7, 0).y - 8, "x", { size: 11 }) + text(at(0, 5).x + 9, at(0, 5).y + 4, "y", { size: 11 });
  return svg(300, 140, g + body(at), label); };
const figPlane = () => grid((at) => [[1, 1, "A"], [5, 1, "B"], [3, 4, "C"]].map(([x, y, n]) => dot(at(x, y), 3.6, MARK) + text(at(x, y).x + 8, at(x, y).y - 8, n, { size: 11, weight: 700 })).join("") + line(at(1, 1), at(5, 1), { color: GREEN }) + line(at(5, 1), at(3, 4), { color: GREEN }) + line(at(3, 4), at(1, 1), { color: GREEN }), "세 점과 삼각형");
const figSlope = () => grid((at) => line(at(-4, -5), at(1, 5), { color: GREEN, width: 2 }) + dot(at(0, 3), 3.6, MARK) + dot(at(1, 5), 3.6, MARK)
  + text(at(0, 3).x + 22, at(0, 3).y + 4, "(0, 3)", { size: 10, color: MARK }) + text(at(1, 5).x + 22, at(1, 5).y + 4, "(1, 5)", { size: 10, color: MARK }) + text(240, 112, "y = 2x + 3", { size: 12, color: GREEN }), "기울기와 y절편");
const figIntercepts = () => grid((at) => line(at(4, 0), at(0, 4.8), { color: GREEN, width: 2 }) + dot(at(4, 0), 3.6, MARK) + dot(at(0, 4.8), 3.6, MARK) + text(at(4, 0).x, at(4, 0).y + 12, "4", { size: 11, color: MARK }) + text(at(0, 4.8).x - 12, at(0, 4.8).y, "6", { size: 11, color: MARK }), "절편");
const figHyper = () => grid((at) => { let d = ""; const pts = []; for (let x = 2.4; x <= 5.5; x += 0.2) pts.push(at(x, 12 / x / 2.5)); d += `<polyline points="${pts.map((p) => `${p.x},${p.y}`).join(" ")}" fill="none" stroke="${GREEN}" stroke-width="2"/>`; return d + text(250, 30, "xy = 12", { size: 12, color: GREEN }); }, "반비례 그래프");

export const PACKS = {
  "0/1": [{
    id: "concentration", title: "그림과 식으로 푸는 농도 문제",
    recall: { figure: figMix, text: "농도(%) = 소금의 양 ÷ 소금물의 양 × 100이에요.", ask: "10% 소금물 200g에 들어 있는 소금은?", options: ["20g", "10g", "2g"], answer: 0, why: "200 × 10/100 = 20이에요.", hint: "소금물 × 농도 ÷ 100" },
    explore: [["drill", "concentration", "그림과 식으로 푸는 농도 문제 연습"]], proofs: [["c3a/lever-balance", "지렛대로 보는 합친 평균"]],
    summary: {
      figure: figMix,
      terms: [["소금의 양", "소금물의 양 × 농도 ÷ 100"]],
      facts: ["섞거나 물을 더해도 <b>소금의 양은 그대로 더해진다</b> — 소금의 양으로 식을 세운다", "모르는 양이 둘이면 소금물의 양·소금의 양으로 두 식", "덜어 내고 물을 채우면 소금만 줄어든다(소금물 양은 그대로)", "섞은 농도는 두 농도 사이 — 양이 많은 쪽에 더 가깝다"]
    },
    pitfall: "농도끼리 바로 더하거나 평균 내지 마세요 — 소금의 양으로 바꾼 뒤 합칩니다.",
    example: {
      prompt: "8% 소금물 300g과 13% 소금물 200g을 섞으면 몇 % 소금물이 되나요?",
      figure: figMix,
      steps: [
        { ask: "8% 소금물 300g의 소금은 몇 g?", answer: "24", unit: "g", why: "300 × 8 ÷ 100 = 24입니다.", hint: "소금물 × 농도 ÷ 100" },
        { ask: "두 소금물의 소금을 합하면 몇 g?", answer: "50", unit: "g", why: "13% 200g에는 26g — 24 + 26 = 50입니다.", hint: "200 × 13 ÷ 100" },
        { ask: "섞은 소금물 500g의 농도는?", answer: "10", unit: "%", why: "50 ÷ 500 × 100 = 10입니다.", hint: "소금 ÷ 소금물 × 100" }
      ]
    },
    check: C3("c3-concentration-mix")
  }],
  "0/2": [{
    id: "pass-average", title: "평균과 학생 수 — 지렛대로 보기",
    recall: { figure: figLever, text: "평균 × 사람 수 = 점수의 합이에요.", ask: "평균 70점인 4명의 점수 합은?", options: ["280점", "74점", "17.5점"], answer: 0, why: "70 × 4 = 280이에요.", hint: "평균 × 사람 수" },
    explore: [["drill", "pass-average", "평균과 학생 수 — 지렛대로 보기 연습"]], proofs: [["c3a/lever-balance", "지렛대로 보는 합친 평균"]],
    summary: {
      figure: figLever,
      terms: [["전체 평균", "두 무리의 평균 사이 어딘가 — 사람이 많은 쪽에 가깝다"]],
      facts: ["두 무리를 합친 평균은 <b>지렛대의 받침점</b>: 두 평균까지의 거리와 사람 수가 거꾸로 비", "합격자·불합격자 문제: 점수의 합 = 합격자 합 + 불합격자 합으로 식", "최저 합격 점수를 x로 두면 「전체 평균보다 몇 점 높다」 같은 조건이 식이 된다"]
    },
    pitfall: "평균끼리 더해 2로 나누지 마세요 — 사람 수가 다르면 지렛대가 기웁니다.",
    example: {
      prompt: "40명이 시험을 보았습니다. 합격자 평균은 80점, 불합격자 평균은 60점, 전체 평균은 68점입니다. 합격자는 몇 명인가요?",
      figure: figLever,
      steps: [
        { ask: "전체 평균과 불합격자 평균의 차는?", answer: "8", unit: "점", why: "68 − 60 = 8입니다.", hint: "받침점까지 왼쪽 거리" },
        { ask: "합격자 평균과 전체 평균의 차는?", answer: "12", unit: "점", why: "80 − 68 = 12입니다.", hint: "오른쪽 거리" },
        { ask: "합격자 : 불합격자 = 8 : 12이면 합격자는 몇 명?", answer: "16", unit: "명", why: "40 × 8 ÷ 20 = 16입니다(확인: 16 × 80 + 24 × 60 = 2720 = 40 × 68).", hint: "거리의 거꾸로 비" }
      ]
    },
    check: C3("c3-lever-average")
  }, {
    id: "percent-change", title: "작년과 올해 — 늘고 준 비율",
    recall: { figure: figChange, text: "200명이 10% 늘면 200 × 1.1 = 220명이에요.", ask: "300명이 5% 줄면?", options: ["285명", "295명", "315명"], answer: 0, why: "300 × 0.95 = 285예요.", hint: "300 × (1 − 0.05)" },
    explore: [["drill", "percent-change", "작년과 올해 — 늘고 준 비율 연습"]], proofs: [],
    summary: {
      figure: figChange,
      terms: [["늘어난 양", "작년 양 × 늘어난 비율"]],
      facts: ["미지수는 <b>작년</b> 양으로 잡는다(비율의 기준이 작년)", "식 둘: 작년 합 x + y, 늘고 준 양 a%x − b%y = 전체 변화", "물은 것이 올해면 구한 작년 값에 (1 ± 비율)을 곱한다"]
    },
    pitfall: "올해 양을 x로 두면 비율이 어긋나요 — 늘고 준 비율은 작년이 기준이에요.",
    example: {
      prompt: "작년 학생은 500명이었습니다. 올해 남학생은 10% 늘고 여학생은 5% 줄어 모두 5명 늘었습니다. 올해 남학생은 몇 명인가요?",
      figure: figChange,
      steps: [
        { ask: "y = 500 − x를 0.1x − 0.05y = 5에 넣으면 0.15x − □ = 5에서 □는?", answer: "25", unit: "", why: "0.05 × 500 = 25입니다.", hint: "0.05 × 500" },
        { ask: "작년 남학생 x는?", answer: "200", unit: "명", why: "0.15x = 30입니다.", hint: "30 ÷ 0.15" },
        { ask: "올해 남학생은?", answer: "220", unit: "명", why: "200 × 1.1 = 220입니다.", hint: "10% 늘림" }
      ]
    },
    check: C3("c3-percent-change")
  }],
  "0/3": [{
    id: "cost-price", title: "원가, 정가, 판매가",
    recall: { figure: figCost, text: "정가에서 20% 할인하면 정가의 80%에 팔아요.", ask: "정가 5000원을 10% 할인한 값은?", options: ["4500원", "4900원", "500원"], answer: 0, why: "5000 × 0.9 = 4500이에요.", hint: "정가 × (1 − 0.1)" },
    explore: [["lab", "c3-price", "원가 · 정가 · 판매가 막대"]], proofs: [],
    summary: {
      figure: figCost,
      terms: [["원가", "사 온 값"], ["정가", "원가에 이익을 붙여 매긴 값"], ["판매가", "실제로 판 값"]],
      facts: ["정가 = 원가 × (1 + 이익률), 판매가 = 정가 × (1 − 할인율)", "이익 = 판매가 − 원가(음수면 손해)", "원가를 모르면 x나 100으로 두고 식을 세운다", "버리는 물건이 있으면 팔 수 있는 개수로 나눈다"]
    },
    pitfall: "30% 붙였다가 30% 깎으면 원가로 돌아오지 않아요 — 기준(원가·정가)이 달라요.",
    example: {
      prompt: "원가 5000원인 물건에 30%의 이익을 붙여 정가를 매기고, 정가에서 20%를 할인해 팔았습니다. 이익은 얼마인가요?",
      figure: figCost,
      steps: [
        { ask: "정가는?", answer: "6500", unit: "원", why: "5000 × 1.3 = 6500입니다.", hint: "원가 × 1.3" },
        { ask: "판매가는?", answer: "5200", unit: "원", why: "6500 × 0.8 = 5200입니다.", hint: "정가 × 0.8" },
        { ask: "이익은?", answer: "200", unit: "원", why: "5200 − 5000 = 200입니다.", hint: "판매가 − 원가" }
      ]
    },
    check: C3("c3-cost-price")
  }],
  "1/1": [{
    id: "average-speed", title: "평균속력",
    recall: { figure: figAvgSpeed, text: "시간 = 거리 ÷ 속력이에요.", ask: "12km를 시속 4km로 가면?", options: ["3시간", "48시간", "8시간"], answer: 0, why: "12 ÷ 4 = 3이에요.", hint: "거리 ÷ 속력" },
    explore: [["lab", "c3-speed", "다녀오는 평균속력"]], proofs: [],
    summary: {
      figure: figAvgSpeed,
      terms: [["평균속력", "전체 거리 ÷ 전체 시간"]],
      facts: ["<b>평균속력은 속력들의 평균이 아니다</b> — 느린 쪽에 오래 머물러 평균보다 낮다", "거리를 속력들의 최소공배수로 두면 시간이 자연수가 된다", "늦고 이른 시간 문제: 두 방법으로 걸린 시간의 차 = 늦은 시간 + 이른 시간", "걷다가 달린 문제: 걸은 거리를 x로 두고 시간의 합으로 식"]
    },
    pitfall: "시간이 분으로 주어지면 시간으로 바꿔요(15분 = 1/4시간).",
    example: {
      prompt: "같은 길을 갈 때는 시속 3km, 올 때는 시속 6km로 걸었습니다. 평균속력은?",
      figure: figAvgSpeed,
      steps: [
        { ask: "편도 6km로 두면 갈 때 걸린 시간은?", answer: "2", unit: "시간", why: "6 ÷ 3 = 2입니다.", hint: "거리 ÷ 속력" },
        { ask: "올 때 걸린 시간은?", answer: "1", unit: "시간", why: "6 ÷ 6 = 1입니다.", hint: "6 ÷ 6" },
        { ask: "평균속력은 시속 몇 km?", answer: "4", unit: "km", why: "12km ÷ 3시간 = 4 — 3과 6의 평균 4.5가 아닙니다.", hint: "전체 거리 ÷ 전체 시간" }
      ]
    },
    check: C3("c3-average-speed")
  }],
  "1/2": [{
    id: "stride-train", title: "보폭과 기차 길이",
    recall: { figure: figTrain, text: "기차 머리가 다리에 들어설 때부터 꼬리가 나올 때까지 기차는 다리 + 기차 길이만큼 가요.", ask: "길이 100m 기차가 200m 다리를 다 건너려면 몇 m를 가야 할까요?", options: ["300m", "200m", "100m"], answer: 0, why: "200 + 100 = 300이에요.", hint: "다리 + 기차" },
    explore: [["lab", "c3-train", "다리와 터널을 지나는 기차"]], proofs: [],
    summary: {
      figure: figTrain,
      terms: [["보폭", "한 걸음의 길이"]],
      facts: ["두 다리(터널)를 건넌 시간이 주어지면: <b>길이의 차 ÷ 시간의 차 = 속력</b>, 그다음 기차 길이", "터널에 완전히 가려지는 동안 가는 거리 = 터널 − 기차 길이", "보폭: 같은 거리의 걸음 수와 보폭은 거꾸로 비, 속력 비 = 보폭 비 × 걸음 수 비", "같은 간격으로 오는 기차: 간격 = (기차 − 사람) × 추월 시간 = (기차 + 사람) × 만나는 시간"]
    },
    pitfall: "기차 길이를 빼먹지 마세요 — 점이 아니라 긴 물체예요.",
    example: {
      prompt: "기차가 300m 다리를 다 건너는 데 20초, 500m 터널을 다 지나는 데 30초 걸렸습니다. 기차의 길이는?",
      figure: figTrain,
      steps: [
        { ask: "다리와 터널의 길이 차는?", answer: "200", unit: "m", why: "500 − 300 = 200입니다.", hint: "길이 차" },
        { ask: "그 200m를 10초 더 걸려 갔으니 기차는 초속 몇 m?", answer: "20", unit: "m", why: "200 ÷ 10 = 20입니다.", hint: "길이 차 ÷ 시간 차" },
        { ask: "기차 길이 = 20 × 20 − 300 =", answer: "100", unit: "m", why: "20초에 400m를 가는데 다리가 300m입니다.", hint: "간 거리 − 다리" }
      ]
    },
    check: C3("c3-stride-train")
  }],
  "1/3": [{
    id: "relative-speed", title: "상대속도",
    recall: { figure: figChase, text: "두 사람이 마주 보고 걸으면 1분마다 두 빠르기의 합만큼 가까워져요.", ask: "1분에 60m, 80m로 마주 보고 걸으면 1분에 몇 m씩 가까워질까요?", options: ["140m", "20m", "70m"], answer: 0, why: "60 + 80 = 140이에요.", hint: "합" },
    explore: [["drill", "relative-speed", "상대속도 연습"]], proofs: [["c3a/catch-up", "같은 방향 따라잡기"]],
    summary: {
      figure: figChase,
      terms: [["상대속도", "한쪽에서 볼 때 다른 쪽이 다가오는(멀어지는) 빠르기"]],
      facts: ["같은 방향 = 속력의 차, 마주 보고 = 속력의 합", "기차끼리 스쳐 지나기: 두 기차 길이의 합을 상대속도로 나눈다", "배: 내려갈 때 배 + 물, 올라갈 때 배 − 물 — 두 속력의 반차가 물의 속력", "호수 둘레: 같은 방향은 한 바퀴 차이, 반대 방향은 합해 한 바퀴"]
    },
    pitfall: "단위를 맞추세요 — 초속과 시속, m와 km가 섞이면 하나로 바꿉니다.",
    example: {
      prompt: "길이 150m, 210m인 두 기차가 초속 18m, 27m로 마주 보고 달립니다. 만나서 완전히 스쳐 지나가는 데 몇 초 걸리나요?",
      figure: figChase,
      steps: [
        { ask: "스쳐 지나려면 함께 가야 하는 거리는?", answer: "360", unit: "m", why: "150 + 210 = 360입니다.", hint: "두 기차 길이의 합" },
        { ask: "마주 보고 달리는 상대속도는 초속 몇 m?", answer: "45", unit: "m", why: "18 + 27 = 45입니다.", hint: "합" },
        { ask: "걸리는 시간은?", answer: "8", unit: "초", why: "360 ÷ 45 = 8입니다.", hint: "거리 ÷ 상대속도" }
      ]
    },
    check: C3("c3-relative-speed")
  }],
  "1/4": [{
    id: "newton-grass", title: "뉴턴의 목장 — 처음 양과 느는 양",
    recall: { figure: figNewton, text: "통에 물이 있고 계속 흘러 들어와도, 퍼내는 양이 더 많으면 언젠가 비어요.", ask: "처음 100, 하루 5씩 늘고 하루 25씩 퍼내면 며칠 만에 빌까요?", options: ["5일", "4일", "20일"], answer: 0, why: "하루에 20씩 줄어 100 ÷ 20 = 5예요.", hint: "퍼내는 양 − 느는 양" },
    explore: [["drill", "newton-grass", "뉴턴의 목장 — 처음 양과 느는 양 연습"]], proofs: [],
    summary: {
      figure: figNewton,
      terms: [["처음 양", "시작할 때 있던 풀(물, 줄)"], ["느는 양", "하루(1분)마다 일정하게 더해지는 양"]],
      facts: ["두 경우 먹은 양의 차 = 날수 차 동안 <b>늘어난 양</b> → 하루에 느는 양", "처음 양 = 먹은 양 − 느는 양 × 날수", "새 경우: 처음 양 ÷ (먹는 양 − 느는 양)", "느는 만큼만 먹으면(마리 수 = 하루에 느는 양) 영영 줄지 않는다"]
    },
    pitfall: "처음 양만 보고 나누면 안 돼요 — 그동안 자란 풀도 먹어야 해요.",
    example: {
      prompt: "소 10마리는 20일, 15마리는 10일 만에 풀을 다 먹습니다. 25마리는 며칠 만에 다 먹나요?",
      figure: figNewton,
      steps: [
        { ask: "하루에 자라는 풀은? (한 마리가 하루에 먹는 양 = 1)", answer: "5", unit: "", why: "200 − 150 = 50이 10일 동안 자란 양입니다.", hint: "차 ÷ 날수 차" },
        { ask: "처음 풀의 양은?", answer: "100", unit: "", why: "200 − 5 × 20 = 100입니다.", hint: "먹은 양 − 자란 양" },
        { ask: "25마리는 며칠?", answer: "5", unit: "일", why: "하루에 25 − 5 = 20씩 줄어 100 ÷ 20 = 5입니다.", hint: "처음 양 ÷ (먹는 양 − 느는 양)" }
      ]
    },
    check: C3("c3-newton-grass")
  }],
  "2/1": [{
    id: "proportion-chain", title: "비례식과 연비",
    recall: { figure: figRatio, text: "a : b = c : d이면 바깥쪽 곱 a × d와 안쪽 곱 b × c가 같아요.", ask: "x : 4 = 3 : 6이면 x는?", options: ["2", "8", "4.5"], answer: 0, why: "6x = 12, x = 2예요.", hint: "바깥쪽 곱 = 안쪽 곱" },
    explore: [["lab", "c3-ratio", "막대로 잇는 연비"]], proofs: [],
    summary: {
      figure: figRatio,
      terms: [["연비", "세 수 이상의 비 x : y : z"]],
      facts: ["<b>2x = 3y = 5z</b>이면 그 값을 2, 3, 5의 최소공배수로 두고 x, y, z를 구한다", "ax = by, cy = dz처럼 따로 주면 가운데 y를 맞춰 잇는다", "비례식은 바깥쪽 곱 = 안쪽 곱으로 일차방정식이 된다", "최대공약수가 주어지면 가장 간단한 비에 곱한다"]
    },
    pitfall: "2x = 3y에서 x : y = 2 : 3이 아니라 3 : 2예요 — 계수가 큰 쪽이 작은 수.",
    example: {
      prompt: "2x = 3y = 5z일 때 x : y : z를 가장 간단한 자연수의 비로 나타내세요.",
      figure: figRatio,
      steps: [
        { ask: "2, 3, 5의 최소공배수는?", answer: "30", unit: "", why: "세 수가 서로소라 곱 30입니다.", hint: "2 × 3 × 5" },
        { ask: "2x = 30이면 x는?", answer: "15", unit: "", why: "30 ÷ 2 = 15입니다.", hint: "30 ÷ 2" },
        { ask: "5z = 30이면 z는? (y는 10)", answer: "6", unit: "", why: "30 ÷ 5 = 6 — x : y : z = 15 : 10 : 6입니다.", hint: "30 ÷ 5" }
      ]
    },
    check: C3("c3-proportion-chain")
  }],
  "2/2": [{
    id: "proportion-word", title: "비례식의 활용",
    recall: { figure: figTrees, text: "두 양의 비가 2 : 5이면 두 양을 2x, 5x로 둘 수 있어요.", ask: "비 2 : 5인 두 수의 합이 70이면 작은 수는?", options: ["20", "28", "14"], answer: 0, why: "7x = 70, x = 10이라 2x = 20이에요.", hint: "2x + 5x = 70" },
    explore: [["lab", "c3-ratio-split", "비로 나누기"]], proofs: [],
    summary: {
      figure: figTrees,
      terms: [["비례 상수", "비의 수에 곱하는 공통의 x"]],
      facts: ["처음 양을 <b>비의 수 × x</b>로 두고, 바뀐 뒤의 비로 비례식을 세운다", "똑같이 더하거나 빼면 비가 바뀐다(곱할 때만 그대로)", "섞는 비 두 가지가 주어지면 두 농도를 x, y로 두고 연립", "「A는 B의 75%」는 A = 0.75B"]
    },
    pitfall: "양쪽에 같은 수를 더하면 비도 같다고 생각하기 쉬워요 — 비례식을 다시 세워 확인하세요.",
    example: {
      prompt: "두 나무의 높이의 비가 2 : 5였는데, 둘 다 20cm씩 자라 1 : 2가 되었습니다. 처음 큰 나무의 높이는?",
      figure: figTrees,
      steps: [
        { ask: "2(2x + 20) = 5x + 20에서 4x + 40 = 5x + □의 □는?", answer: "20", unit: "", why: "오른쪽 그대로입니다(안쪽 곱 = 바깥쪽 곱).", hint: "비례식 정리" },
        { ask: "x는?", answer: "20", unit: "", why: "40 − 20 = x입니다.", hint: "x만 남기기" },
        { ask: "처음 큰 나무는 몇 cm?", answer: "100", unit: "cm", why: "5 × 20 = 100(작은 나무 40 — 60 : 120 = 1 : 2)입니다.", hint: "5x" }
      ]
    },
    check: C3("c3-proportion-word")
  }],
  "2/3": [{
    id: "work-rate", title: "일의 양과 최소공배수",
    recall: { figure: figWork, text: "혼자 6시간 걸리는 일은 한 시간에 전체의 1/6만큼 해요.", ask: "혼자 4시간 걸리는 일, 한 시간에 하는 양은?", options: ["1/4", "4", "1/3"], answer: 0, why: "전체 1을 4시간에 나눠 해요.", hint: "1 ÷ 4" },
    explore: [["lab", "c3-work", "칸으로 세는 일의 양"]], proofs: [["c3a/work-lcm", "전체를 최소공배수로"]],
    summary: {
      figure: figWork,
      terms: [["일의 양", "전체를 걸린 시간들의 최소공배수로 두면 자연수로 셀 수 있다"]],
      facts: ["<b>전체 일 = 최소공배수</b> → 각자 한 시간에 하는 양이 자연수", "함께 하면 한 시간에 하는 양을 더한다(빼내는 관은 뺀다)", "사람 수 × 시간 × 날수 = 전체 일(한 사람이 한 시간에 1)", "중간에 바뀌면 이미 한 양을 빼고 남은 양을 나눈다"]
    },
    pitfall: "걸린 시간을 더하지 마세요 — 함께 하면 시간이 줄어요.",
    example: {
      prompt: "A 혼자 6시간, B 혼자 12시간 걸리는 일을 함께 하면 몇 시간?",
      figure: figWork,
      steps: [
        { ask: "6과 12의 최소공배수(전체 일)는?", answer: "12", unit: "", why: "12는 6의 배수입니다.", hint: "최소공배수" },
        { ask: "함께 한 시간에 하는 양은? (A 2, B 1)", answer: "3", unit: "", why: "2 + 1 = 3입니다.", hint: "더하기" },
        { ask: "걸리는 시간은?", answer: "4", unit: "시간", why: "12 ÷ 3 = 4입니다.", hint: "전체 ÷ 한 시간 양" }
      ]
    },
    check: C3("c3-work-rate")
  }],
  "2/4": [{
    id: "clock-angle", title: "시침과 분침이 이루는 각",
    recall: { figure: figClock, text: "시계 한 바퀴는 360°, 숫자 한 칸은 30°예요.", ask: "3시 정각에 두 바늘이 이루는 각은?", options: ["90°", "30°", "180°"], answer: 0, why: "숫자 세 칸이라 30 × 3 = 90이에요.", hint: "칸 × 30°" },
    explore: [["lab", "clock", "시계 바늘 각"]], proofs: [["g1/clock-angle", "시계 바늘이 이루는 각"]],
    summary: {
      figure: figClock,
      terms: [["따라잡는 빠르기", "분침과 시침의 속력 차 11/2°(1분에)"]],
      facts: ["분침 1분에 6°, 시침 1분에 1/2°(1시간에 30°)", "h시 m분: 분침 6m°, 시침 30h + m/2° — 차가 180°보다 크면 360°에서 뺀다", "h시 정각에 분침은 30h° 뒤 → <b>따라잡을 각 ÷ 11/2 = 걸리는 분</b>", "각이 θ인 때는 「θ 뒤」와 「θ 앞」 두 번 — 한 바퀴를 넘으면 360°를 뺀다"]
    },
    pitfall: "시침도 움직여요 — 3시 20분의 시침은 3이 아니라 3과 4 사이에 있어요.",
    example: {
      prompt: "3시 20분에 시침과 분침이 이루는 작은 쪽의 각은?",
      figure: figClock,
      steps: [
        { ask: "12시 방향에서 분침은 몇 도?", answer: "120", unit: "°", why: "20 × 6 = 120입니다.", hint: "분 × 6" },
        { ask: "시침은 몇 도?", answer: "100", unit: "°", why: "3 × 30 + 20 × 1/2 = 100입니다.", hint: "30h + m/2" },
        { ask: "두 바늘의 각은?", answer: "20", unit: "°", why: "120 − 100 = 20입니다.", hint: "차" }
      ]
    },
    check: C3("c3-clock-angle-time")
  }],
  "3/1": [{
    id: "coordinate-plane", title: "평면좌표와 대칭",
    recall: { figure: figPlane, text: "점의 좌표 (a, b)는 x축 방향으로 a, y축 방향으로 b만큼 간 곳이에요.", ask: "(3, −2)는 제 몇 사분면?", options: ["제4사분면", "제2사분면", "제3사분면"], answer: 0, why: "x는 양수, y는 음수예요.", hint: "오른쪽 아래" },
    explore: [["lab", "c3-coord", "좌표평면의 대칭"]], proofs: [],
    summary: {
      figure: figPlane,
      terms: [["사분면", "두 축으로 나뉜 네 칸 — 오른쪽 위부터 시계 반대 방향으로 1~4"]],
      facts: ["x축 대칭: (a, b) → (a, −b) · y축 대칭: (−a, b) · 원점 대칭: (−a, −b) · y = x 대칭: (b, a)", "평행이동: x축 방향 p, y축 방향 q → (a + p, b + q)", "삼각형 넓이: 축에 나란한 변이 있으면 밑변 × 높이 ÷ 2, 없으면 둘러싼 직사각형에서 빼기"]
    },
    pitfall: "대칭과 평행이동의 순서를 바꾸면 다른 점이 나와요 — 말한 차례대로.",
    example: {
      prompt: "세 점 A(1, 1), B(5, 1), C(3, 4)를 꼭짓점으로 하는 삼각형의 넓이는?",
      figure: figPlane,
      steps: [
        { ask: "x축에 나란한 밑변 AB의 길이는?", answer: "4", unit: "", why: "5 − 1 = 4입니다.", hint: "x좌표의 차" },
        { ask: "C에서 밑변까지의 높이는?", answer: "3", unit: "", why: "4 − 1 = 3입니다.", hint: "y좌표의 차" },
        { ask: "넓이는?", answer: "6", unit: "", why: "4 × 3 ÷ 2 = 6입니다.", hint: "밑변 × 높이 ÷ 2" }
      ]
    },
    check: C3("c3-coordinate-plane")
  }],
  "3/2": [{
    id: "slope", title: "직선의 방정식과 기울기",
    recall: { figure: figSlope, text: "x가 1 늘 때 y가 얼마나 느는지가 기울기예요.", ask: "x가 2 늘 때 y가 6 늘면 기울기는?", options: ["3", "12", "4"], answer: 0, why: "6 ÷ 2 = 3이에요.", hint: "y 증가량 ÷ x 증가량" },
    explore: [["lab", "c3-line", "두 점으로 긋는 직선"]], proofs: [],
    summary: {
      figure: figSlope,
      terms: [["기울기", "(y의 증가량) ÷ (x의 증가량)"], ["y절편", "직선이 y축과 만나는 점의 y좌표"]],
      facts: ["<b>y = ax + b</b>: a는 기울기, b는 y절편", "기울기가 양수면 오른쪽 위로, 음수면 오른쪽 아래로", "한 직선 위의 어느 두 점으로 재도 기울기는 같다(세 점이 한 직선 위인지 확인)", "그래프에서는 눈금 위의 점 둘을 찾아 기울기를 잰다"]
    },
    pitfall: "증가량의 순서를 맞추세요 — 같은 점부터 빼야 부호가 맞아요.",
    example: {
      prompt: "두 점 (1, 5), (3, 9)를 지나는 직선의 방정식을 구하세요.",
      figure: figSlope,
      steps: [
        { ask: "y의 증가량은?", answer: "4", unit: "", why: "9 − 5 = 4입니다.", hint: "y좌표의 차" },
        { ask: "기울기는?", answer: "2", unit: "", why: "4 ÷ 2 = 2입니다.", hint: "÷ x 증가량" },
        { ask: "y = 2x + b에 (1, 5)를 넣으면 b는?", answer: "3", unit: "", why: "5 = 2 + b — y = 2x + 3입니다.", hint: "5 − 2" }
      ]
    },
    check: C3("c3-line-equation")
  }],
  "3/3": [{
    id: "line-equation", title: "조건으로 직선의 방정식 구하기",
    recall: { figure: figIntercepts, text: "x절편은 y = 0일 때의 x, y절편은 x = 0일 때의 y예요.", ask: "y = 2x − 6의 x절편은?", options: ["3", "−6", "2"], answer: 0, why: "0 = 2x − 6에서 x = 3이에요.", hint: "y = 0 넣기" },
    explore: [["lab", "c3-line", "두 점으로 긋는 직선"]], proofs: [],
    summary: {
      figure: figIntercepts,
      terms: [["x절편", "직선이 x축과 만나는 점의 x좌표"]],
      facts: ["기울기와 한 점 → b를 구한다", "두 점 → 기울기부터, 그다음 b", "x절편 p, y절편 q → 두 점 (p, 0), (0, q)를 지나는 직선", "두 축과 만드는 삼각형의 넓이 = |p| × |q| ÷ 2"]
    },
    pitfall: "절편은 길이가 아니라 좌표라 음수일 수 있어요 — 넓이에는 절댓값을 씁니다.",
    example: {
      prompt: "x절편이 4, y절편이 6인 직선과 두 축이 만드는 삼각형의 넓이는?",
      figure: figIntercepts,
      steps: [
        { ask: "직선이 x축과 만나는 점의 x좌표는?", answer: "4", unit: "", why: "x절편입니다.", hint: "x절편" },
        { ask: "y축과 만나는 점의 y좌표는?", answer: "6", unit: "", why: "y절편입니다.", hint: "y절편" },
        { ask: "삼각형의 넓이는?", answer: "12", unit: "", why: "4 × 6 ÷ 2 = 12입니다.", hint: "두 절편의 곱 ÷ 2" }
      ]
    },
    check: C3("c3-line-equation")
  }],
  "3/4": [{
    id: "proportion-graph", title: "정비례와 반비례 그래프",
    recall: { figure: figHyper, text: "y가 x에 정비례하면 y = ax, 반비례하면 xy = a예요.", ask: "y = 3x에서 x = 4이면 y는?", options: ["12", "7", "4/3"], answer: 0, why: "3 × 4 = 12예요.", hint: "a × x" },
    explore: [["drill", "proportion-graph", "정비례와 반비례 그래프 연습"]], proofs: [],
    summary: {
      figure: figHyper,
      terms: [["정비례 그래프", "원점을 지나는 직선 y = ax"], ["반비례 그래프", "두 갈래 곡선 xy = a"]],
      facts: ["지나는 한 점을 넣어 a를 구한다(정비례 a = y ÷ x, 반비례 a = x × y)", "둘 다 원점에 대하여 대칭 — 만나는 점이 (p, q)이면 (−p, −q)에서도 만난다", "반비례 위의 점에서 두 축에 그은 직사각형의 넓이는 늘 |a|", "x, y가 모두 정수인 점의 개수 = |a|의 약수 개수 × 2"]
    },
    pitfall: "반비례 그래프는 축에 닿지 않아요 — x = 0인 점은 없어요.",
    example: {
      prompt: "반비례 그래프가 점 (3, 4)를 지납니다. x = 6일 때 y는? 이 그래프 위의 점에서 두 축으로 그은 직사각형의 넓이는?",
      figure: figHyper,
      steps: [
        { ask: "xy의 값 a는?", answer: "12", unit: "", why: "3 × 4 = 12입니다.", hint: "x × y" },
        { ask: "x = 6일 때 y는?", answer: "2", unit: "", why: "12 ÷ 6 = 2입니다.", hint: "a ÷ x" },
        { ask: "직사각형의 넓이는?", answer: "12", unit: "", why: "가로 × 세로 = x × y = 12로 늘 같습니다.", hint: "|xy|" }
      ]
    },
    check: C3("c3-proportion-graph")
  }]
};
