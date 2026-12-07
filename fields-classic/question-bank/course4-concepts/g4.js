// 4과정 G4 「원과 비례」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」 — 차시 = 교재 활동 묶음.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다).
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const LIGHT = "#9aa8a0";

const figChord = () => { const O = P(120, 90), A = P(50, 130), B = P(190, 130), M = P(120, 130); return svg(240, 185, circle(O, 78, { color: INK, width: 1.8 }) + line(A, B, { color: GREEN, width: 2 }) + line(O, M, { color: MARK, width: 1.6, dash: "5 4" }) + line(O, A, { color: LIGHT, dash: "4 3" }) + dot(O, 3, INK) + nm(O, "O", 10, -4) + nm(M, "M", 8, 16) + nm(A, "A", -16, 6) + nm(B, "B", 8, 6), "원의 현과 수선"); };
const figTangent = () => { const O = P(80, 90), T = P(80 + 60 * Math.cos(0.9), 90 - 60 * Math.sin(0.9)), Pp = P(215, 90); return svg(250, 185, circle(O, 60, { color: INK, width: 1.8 }) + line(Pp, T, { color: GREEN, width: 2 }) + line(O, T, { color: LIGHT, dash: "4 3" }) + line(O, Pp, { color: MARK, width: 1.4, dash: "5 4" }) + dot(O, 3, INK) + nm(O, "O", -4, 18) + nm(T, "T", -4, -10) + nm(Pp, "P", 6, 16), "원 밖의 점에서 그은 접선"); };
const figCircumQuad = () => { const O = P(125, 95); return svg(250, 190, poly([P(25, 55), P(225, 40), P(220, 150), P(30, 150)], { fill: "none" }) + circle(O, 52, { color: GREEN, width: 1.6 }) + nm(P(25, 55), "A", -12, -4) + nm(P(225, 40), "B", 8, -4) + nm(P(220, 150), "C", 8, 14) + nm(P(30, 150), "D", -14, 14), "원에 외접하는 사각형"); };
const figInCircle = () => { const A = P(120, 25), B = P(30, 150), C = P(210, 150); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + circle(P(120, 112), 38, { color: GREEN, width: 1.7 }) + nm(A, "A", 0, -10) + nm(B, "B", -12, 14) + nm(C, "C", 12, 14), "내접원"); };
const figTwoCircles = () => { const O1 = P(65, 95), O2 = P(195, 105); return svg(260, 190, circle(O1, 50, { color: INK, width: 1.8 }) + circle(O2, 28, { color: INK, width: 1.8 }) + line(P(65, 145), P(195, 133), { color: GREEN, width: 2 }) + line(O1, O2, { color: LIGHT, dash: "4 3" }) + dot(O1, 3, INK) + dot(O2, 3, INK) + nm(O1, "O", 0, 0) + nm(O2, "O'", 0, 0), "공통외접선"); };
const figInscribed = () => { const O = P(120, 92), at = (d) => P(120 + 72 * Math.cos(d * Math.PI / 180), 92 - 72 * Math.sin(d * Math.PI / 180)); const A = at(200), B = at(-20), C = at(90); return svg(240, 185, circle(O, 72, { color: INK, width: 1.8 }) + poly([A, B, C], { fill: SOFT }) + line(O, A, { color: GREEN, dash: "4 3" }) + line(O, B, { color: GREEN, dash: "4 3" }) + nm(A, "A", -16, 6) + nm(B, "B", 8, 6) + nm(C, "C", 0, -10) + nm(O, "O", 6, 14), "원주각과 중심각"); };
const figPower = () => { const O = P(120, 92); return svg(250, 185, circle(O, 66, { color: INK, width: 1.8 }) + line(P(62, 68), P(182, 122), { color: GREEN, width: 1.8 }) + line(P(72, 128), P(172, 56), { color: MARK, width: 1.8 }) + dot(P(122, 95), 3.5, INK) + nm(P(122, 95), "P", 6, 16) + nm(P(62, 68), "A", -14, -4) + nm(P(182, 122), "B", 8, 10) + nm(P(72, 128), "C", -14, 12) + nm(P(172, 56), "D", 6, -6), "두 현의 교점"); };
const figSecant = () => { const O = P(165, 92); return svg(260, 185, circle(O, 58, { color: INK, width: 1.8 }) + line(P(20, 92), P(225, 92), { color: GREEN, width: 1.8 }) + line(P(20, 92), P(138, 40), { color: MARK, width: 1.8 }) + nm(P(20, 92), "P", -6, 18) + nm(P(138, 40), "T", -4, -8) + nm(P(107, 92), "A", 0, 18) + nm(P(223, 92), "B", 8, 18), "접선과 할선"); };
const figUmbrella = () => { const O = P(120, 100); return svg(240, 185, circle(O, 70, { color: INK, width: 1.8 }) + line(P(55, 80), P(185, 80), { color: GREEN, width: 1.8 }) + line(P(120, 30), P(150, 168), { color: MARK, width: 1.8 }) + nm(P(55, 80), "A", -16, 0) + nm(P(185, 80), "B", 8, 0) + nm(P(120, 30), "M", 0, -8) + nm(P(130, 80), "C", 8, -6) + nm(P(150, 168), "D", 6, 14), "우산정리"); };
const figCyclic = () => { const O = P(120, 92); const at = (d) => P(120 + 68 * Math.cos(d * Math.PI / 180), 92 - 68 * Math.sin(d * Math.PI / 180)); const q = [at(140), at(220), at(320), at(40)]; return svg(240, 185, circle(O, 68, { color: INK, width: 1.8 }) + poly(q, { fill: SOFT }) + nm(q[0], "A", -12, -4) + nm(q[1], "B", -14, 12) + nm(q[2], "C", 10, 12) + nm(q[3], "D", 8, -4), "원에 내접하는 사각형"); };
const figSeq = () => svg(250, 170, text(10, 45, "5, 6, 9, 14, 21, …", { size: 22, weight: 700 }) + text(40, 90, "↘ +1  +3  +5  +7", { size: 17, weight: 700, color: GREEN }) + text(10, 135, "계차: 1, 3, 5, 7, …", { size: 17, weight: 700, color: MARK }), "계차수열");
const figSum = () => svg(250, 170, text(10, 45, "Σk² = n(n+1)(2n+1) ÷ 6", { size: 18, weight: 700 }) + text(10, 90, "Σk = n(n+1) ÷ 2", { size: 18, weight: 700, color: GREEN }) + text(10, 135, "Σk³ = (n(n+1) ÷ 2)²", { size: 18, weight: 700, color: MARK }), "자연수의 거듭제곱의 합");
const mk = (id, title, recall, explore, proofs, summary, pitfall, example, type) => ({ id, title, recall, explore, proofs, summary, pitfall, example, check: C4(type) });

export const PACKS = {
  "0/1": [
    mk("chord-dist", "현의 수직이등분선 — 반지름·반현·거리의 직각삼각형",
      { figure: figChord, text: "중심에서 현에 내린 수선은 현을 반으로 나눠요.", ask: "수선의 발 M은 현 AB의 무엇일까요?", options: ["중점", "삼등분점", "끝점"], answer: 0, why: "수선은 현을 수직이등분해요.", hint: "반으로" },
      [["drill", "chord-dist", "현의 수직이등분선 연습"]], [],
      { figure: figChord, terms: [["활꼴", "현과 호로 둘러싸인 부분"]], facts: ["중심에서 현에 내린 수선은 현을 <b>수직이등분</b>한다", "<b>반지름² = 반현² + 중심에서 현까지의 거리²</b>", "활꼴: 높이 h, 반현 a이면 r = (a² + h²) ÷ 2h"] },
      "현 전체가 아니라 반현으로 피타고라스를 써요.",
      { prompt: "반지름이 5인 원에서 중심에서 현 AB까지의 거리가 3일 때 AB는?", figure: figChord, steps: [{ ask: "반현² = 5² − 3² =", answer: "16", unit: "", why: "직각삼각형 OAM에서 빗변이 반지름이에요.", hint: "25 − 9" }, { ask: "AB = 2 × 4 =", answer: "8", unit: "", why: "반현이 4이므로 현은 두 배예요.", hint: "4 × 2" }] }, "c4-chord-dist"),
    mk("tangent-len", "접선의 길이 — 접점의 반지름은 접선에 수직",
      { figure: figTangent, text: "원의 접선은 접점을 지나는 반지름에 수직이에요.", ask: "접점 T에서 ∠OTP의 크기는?", options: ["90°", "60°", "45°"], answer: 0, why: "접선과 반지름은 수직이에요.", hint: "수직" },
      [["drill", "tangent-len", "접선의 길이 연습"]], [],
      { figure: figTangent, terms: [["접선", "원과 한 점에서만 만나는 직선"]], facts: ["<b>PT² = PO² − r²</b> (T는 접점)", "한 점에서 원에 그은 <b>두 접선의 길이는 같다</b>", "맞닿은 두 원의 공통외접선의 접점 사이 거리 = <b>2√(Rr)</b>"] },
      "빗변은 접선이 아니라 점과 중심을 이은 선분이에요.",
      { prompt: "반지름이 5인 원 밖의 점 P에서 중심 O까지의 거리가 13일 때 접선의 길이는?", figure: figTangent, steps: [{ ask: "PT² = 13² − 5² =", answer: "144", unit: "", why: "∠PTO = 90°이므로 PO가 빗변이에요.", hint: "169 − 25" }, { ask: "PT =", answer: "12", unit: "", why: "12 × 12 = 144예요.", hint: "12 × 12" }] }, "c4-tangent-len"),
    mk("circum-quad-sides", "외접하는 사각형 — 마주 보는 변의 합이 같다",
      { figure: figCircumQuad, text: "한 점에서 그은 두 접선의 길이는 같아요.", ask: "꼭짓점 A에서 원에 그은 두 접선의 길이는?", options: ["서로 같다", "서로 다르다", "알 수 없다"], answer: 0, why: "접선의 길이가 같아요.", hint: "같다" },
      [["drill", "circum-quad-sides", "원에 외접하는 사각형 연습"]], [],
      { figure: figCircumQuad, terms: [["외접", "원이 도형의 변에 모두 접하는 것"]], facts: ["외접하는 사각형 <b>AB + CD = BC + DA</b>", "삼각형은 꼭짓점에서 접점까지를 x, y, z로 놓고 연립", "x + y + z = 둘레의 반"] },
      "마주 보는 두 변끼리 짝지어요.",
      { prompt: "원에 외접하는 사각형 ABCD에서 AB = 7, BC = 8, CD = 9일 때 DA는?", figure: figCircumQuad, steps: [{ ask: "AB + CD = 7 + 9 =", answer: "16", unit: "", why: "마주 보는 변의 합이에요.", hint: "7 + 9" }, { ask: "DA = 16 − 8 =", answer: "8", unit: "", why: "BC + DA = 16이에요.", hint: "16 − 8" }] }, "c4-circum-quad-sides")
  ],
  "0/2": [
    mk("incircle", "내접원과 방접원의 반지름 — 넓이로 구해요",
      { figure: figInCircle, text: "내접원의 중심에서 세 변까지의 거리는 모두 반지름이에요.", ask: "넓이를 r로 나타내면? (둘레 = l)", options: ["½ × r × l", "r × l", "½ × l"], answer: 0, why: "세 삼각형의 넓이를 모두 더해요.", hint: "밑변 변, 높이 r" },
      [["drill", "incircle", "내접원과 방접원 연습"]], [],
      { figure: figInCircle, terms: [["방접원", "한 변과 다른 두 변의 연장선에 접하는 원"]], facts: ["넓이 = <b>½ × r × (세 변의 합)</b>", "직각삼각형 <b>r = (a + b − c) ÷ 2</b> (c가 빗변)", "방접원 <b>r_a = S ÷ (s − a)</b>"] },
      "방접원은 그 변과 마주 보는 s − a로 나눠요.",
      { prompt: "∠C = 90°, BC = 6, CA = 8, AB = 10인 삼각형의 내접원의 반지름은?", figure: figInCircle, steps: [{ ask: "6 + 8 − 10 =", answer: "4", unit: "", why: "두 직각변의 합에서 빗변을 빼요.", hint: "14 − 10" }, { ask: "r = 4 ÷ 2 =", answer: "2", unit: "", why: "반으로 나눠요.", hint: "4 ÷ 2" }] }, "c4-incircle")
  ],
  "1/1": [
    mk("common-tangent", "공통접선의 길이 — 반지름의 차와 합으로 직각삼각형",
      { figure: figTwoCircles, text: "두 원의 중심을 이은 선과 공통접선으로 직각삼각형을 만들어요.", ask: "공통외접선에서는 직각삼각형의 한 변이 반지름의 무엇일까요?", options: ["차", "합", "곱"], answer: 0, why: "같은 쪽에서 접하므로 R − r이에요.", hint: "외접선" },
      [["drill", "common-tangent", "공통접선의 길이 연습"]], [],
      { figure: figTwoCircles, terms: [["공통외접선", "두 원이 한 쪽에 있게 닿는 접선"], ["공통내접선", "두 원 사이를 가로지르는 접선"]], facts: ["공통외접선² = <b>(중심거리)² − (R − r)²</b>", "공통내접선² = <b>(중심거리)² − (R + r)²</b>", "접점에서의 반지름은 접선과 수직이라 두 반지름은 평행"] },
      "외접선은 반지름의 차, 내접선은 반지름의 합이에요.",
      { prompt: "반지름이 8, 3인 두 원의 중심 사이의 거리가 13일 때 공통외접선의 접점 사이의 거리는?", figure: figTwoCircles, steps: [{ ask: "R − r = 8 − 3 =", answer: "5", unit: "", why: "외접선이므로 차를 써요.", hint: "8 − 3" }, { ask: "길이 = √(13² − 5²) =", answer: "12", unit: "", why: "169 − 25 = 144예요.", hint: "12 × 12" }] }, "c4-common-tangent")
  ],
  "1/2": [
    mk("inscribed-angle", "원주각과 접현각 — 호가 정하는 각",
      { figure: figInscribed, text: "한 호에 대한 원주각은 모두 같아요.", ask: "중심각이 100°인 호의 원주각은?", options: ["50°", "100°", "200°"], answer: 0, why: "원주각은 중심각의 반이에요.", hint: "반" },
      [["drill", "inscribed-angle", "원주각과 접현각 연습"]], [["g5/inscribed-angle", "중심각은 원주각의 2배"], ["c3/thales-semicircle", "지름에 대한 원주각은 90°"]],
      { figure: figInscribed, terms: [["접현각", "접선과 그 접점을 지나는 현이 이루는 각"]], facts: ["원주각 = <b>중심각의 반</b>", "접현각 = <b>그 호의 원주각</b>", "원 안의 각 = (두 호의 합) ÷ 2, 원 밖의 각 = <b>(먼 호 − 가까운 호) ÷ 2</b>", "지름에 대한 원주각은 90°"] },
      "원 안과 원 밖에서 만난 각은 합과 차가 달라요.",
      { prompt: "호 AB의 중심각이 100°일 때, 원주각 ∠ACB와 호 AB 반대쪽의 원주각 ∠ADB는?", figure: figInscribed, steps: [{ ask: "∠ACB = 100° ÷ 2 =", answer: "50", unit: "°", why: "원주각은 중심각의 반이에요.", hint: "100 ÷ 2" }, { ask: "반대쪽 원주각 ∠ADB = 180 − 50 =", answer: "130", unit: "°", why: "마주 보는 각의 합이 180°예요.", hint: "180 − 50" }] }, "c4-inscribed-angle"),
    mk("cyclic-quad", "내접사각형 — 마주 보는 각의 합은 180°",
      { figure: figCyclic, text: "네 꼭짓점이 모두 한 원 위에 있어요.", ask: "내접사각형에서 ∠A + ∠C의 값은?", options: ["180°", "90°", "360°"], answer: 0, why: "마주 보는 각은 합이 180°예요.", hint: "180" },
      [["drill", "cyclic-quad", "원에 내접하는 사각형 연습"]], [["c3/cyclic-quadrilateral", "내접사각형의 마주 보는 각"]],
      { figure: figCyclic, terms: [["내접사각형", "네 꼭짓점이 한 원 위에 있는 사각형"]], facts: ["<b>∠A + ∠C = ∠B + ∠D = 180°</b>", "한 외각은 <b>이웃하지 않는 맞은편 내각</b>과 같다", "변을 연장해 만든 삼각형의 세 각의 합 180°"] },
      "외각은 바로 옆 내각이 아니라 맞은편 내각과 같아요.",
      { prompt: "내접사각형 ABCD에서 ∠A = 70°, ∠D = 95°일 때 ∠C와 ∠B는?", figure: figCyclic, steps: [{ ask: "∠C = 180 − 70 =", answer: "110", unit: "°", why: "마주 보는 각이에요.", hint: "180 − 70" }, { ask: "∠B = 180 − 95 =", answer: "85", unit: "°", why: "∠B와 ∠D도 마주 봐요.", hint: "180 − 95" }] }, "c4-cyclic-quad")
  ],
  "2/1": [
    mk("chord-power", "두 현의 교점 — 곱이 같다",
      { figure: figPower, text: "닮은 삼각형 둘이 생겨요.", ask: "두 현 AB, CD가 P에서 만날 때 맞는 식은?", options: ["PA × PB = PC × PD", "PA + PB = PC + PD", "PA × PC = PB × PD"], answer: 0, why: "방멱의 정리예요.", hint: "곱" },
      [["drill", "chord-power", "두 현의 교점 연습"]], [["c4g/chord-power", "두 현의 곱은 같다"]],
      { figure: figPower, terms: [["방멱", "한 점에서 원까지의 두 길이의 곱"]], facts: ["두 현: <b>PA × PB = PC × PD</b>", "두 할선: PA × PB = PC × PD (PB = PA + AB)", "닮음 △PAC ∽ △PDB에서 나온다"] },
      "할선에서는 PB가 PA + AB라는 것을 잊지 않아요.",
      { prompt: "원 안의 점 P에서 두 현이 만나 PA = 6, PB = 4, PC = 3일 때 PD는?", figure: figPower, steps: [{ ask: "PA × PB = 6 × 4 =", answer: "24", unit: "", why: "한쪽 현의 두 조각의 곱이에요.", hint: "6 × 4" }, { ask: "PD = 24 ÷ 3 =", answer: "8", unit: "", why: "PC × PD = 24예요.", hint: "24 ÷ 3" }] }, "c4-power-point")
  ],
  "2/2": [
    mk("tangent-power", "접선과 할선 — PT²이 곱과 같다",
      { figure: figSecant, text: "접선은 두 교점이 하나로 합쳐진 할선이에요.", ask: "PT² = ?", options: ["PA × PB", "PA + PB", "PA ÷ PB"], answer: 0, why: "방멱의 정리의 접선 꼴이에요.", hint: "곱" },
      [["drill", "tangent-power", "접선과 할선 연습"]], [],
      { figure: figSecant, terms: [["할선", "원과 두 점에서 만나는 직선"]], facts: ["<b>PT² = PA × PB</b> (T는 접점)", "PB = PA + AB", "접선의 길이는 곱의 제곱근"] },
      "PT를 구하려면 마지막에 제곱근을 취해요.",
      { prompt: "PA = 4, PB = 9일 때 접선 PT는?", figure: figSecant, steps: [{ ask: "PT² = 4 × 9 =", answer: "36", unit: "", why: "접선² = 곱이에요.", hint: "4 × 9" }, { ask: "PT =", answer: "6", unit: "", why: "6 × 6 = 36이에요.", hint: "6 × 6" }] }, "c4-power-point")
  ],
  "2/3": [
    mk("umbrella", "우산정리 — 호의 중점에서 MA² = MC × MD",
      { figure: figUmbrella, text: "호 AB의 중점 M에서 그은 선분이 현과 원을 만나요.", ask: "M이 호 AB의 중점이면 MA와 MB는?", options: ["길이가 같다", "길이가 다르다", "알 수 없다"], answer: 0, why: "같은 호에 대한 현은 같아요.", hint: "같은 호" },
      [["drill", "umbrella", "우산정리 연습"]], [],
      { figure: figUmbrella, terms: [["우산정리", "호의 중점에서 그은 선분의 곱 관계"]], facts: ["<b>MA² = MC × MD</b>", "MD = MC + CD", "△MAC ∽ △MDA(AA 닮음)에서 나온다"] },
      "MC는 짧은 쪽, MD는 원까지 닿는 긴 쪽이에요.",
      { prompt: "MC = 3, CD = 6일 때 MA²은?", figure: figUmbrella, steps: [{ ask: "MD = 3 + 6 =", answer: "9", unit: "", why: "MD = MC + CD예요.", hint: "3 + 6" }, { ask: "MA² = 3 × 9 =", answer: "27", unit: "", why: "MA² = MC × MD예요.", hint: "3 × 9" }] }, "c4-umbrella"),
    mk("ptolemy", "톨레미의 정리 — 내접사각형의 대각선",
      { figure: figCyclic, text: "내접사각형에서는 변과 대각선 사이에 식이 있어요.", ask: "AC × BD = ?", options: ["AB × CD + AD × BC", "AB × BC + CD × DA", "AB + CD + AD + BC"], answer: 0, why: "마주 보는 변의 곱의 합이에요.", hint: "마주 보는 변" },
      [["drill", "ptolemy", "톨레미의 정리 연습"]], [],
      { figure: figCyclic, terms: [["톨레미의 정리", "내접사각형의 두 대각선의 곱 = 마주 보는 변의 곱의 합"]], facts: ["<b>AC × BD = AB × CD + AD × BC</b>", "정삼각형 위의 점 P(호 BC 위): <b>PA = PB + PC</b>", "등변사다리꼴은 두 대각선이 같다"] },
      "마주 보는 변끼리 곱한 두 값을 더해요.",
      { prompt: "AD // BC인 등변사다리꼴 ABCD가 원에 내접하고 AB = CD = 5, AD = 3, BC = 7일 때 AC²은?", figure: figCyclic, steps: [{ ask: "AD × BC = 3 × 7 =", answer: "21", unit: "", why: "윗변과 아랫변의 곱이에요.", hint: "3 × 7" }, { ask: "AC² = 5 × 5 + 21 =", answer: "46", unit: "", why: "두 대각선이 같아 AC² = AB × CD + AD × BC예요.", hint: "25 + 21" }] }, "c4-ptolemy")
  ],
  "3/1": [
    mk("diff-seq", "계차수열 — 이웃한 항의 차를 따라가요",
      { figure: figSeq, text: "수열에서 이웃한 두 항의 차를 계차라고 해요.", ask: "수열 5, 6, 9, 14에서 계차는?", options: ["1, 3, 5", "1, 2, 3", "5, 6, 9"], answer: 0, why: "6−5, 9−6, 14−9예요.", hint: "차" },
      [["drill", "diff-seq", "계차수열 연습"]], [],
      { figure: figSeq, terms: [["계차수열", "이웃한 두 항의 차를 차례로 쓴 수열"]], facts: ["<b>a_n = a_1 + (계차수열의 첫째항부터 (n − 1)번째 항까지의 합)</b>", "계차가 등차수열이면 일반항은 n에 대한 이차식", "항의 번호를 거꾸로 찾을 때는 항을 차례로 쓴다"] },
      "n번째 항에는 계차를 n − 1개까지만 더해요.",
      { prompt: "수열 5, 6, 9, 14, 21, ⋯의 6번째 항은?", figure: figSeq, steps: [{ ask: "5번째 계차 (1, 3, 5, 7, ⋯의 다섯째) =", answer: "9", unit: "", why: "공차 2인 등차수열이에요.", hint: "1 + 2 × 4" }, { ask: "a_6 = 21 + 9 =", answer: "30", unit: "", why: "5번째 항에 5번째 계차를 더해요.", hint: "21 + 9" }] }, "c4-diff-seq"),
    mk("seq-pattern", "규칙으로 늘어놓은 모양 — 차에서 규칙을 읽어요",
      { text: "모양이 늘어나는 규칙은 이웃한 단계의 차로 알 수 있어요.", ask: "성냥개비로 삼각형을 이어 붙인 모양이 3, 5, 7개로 늘어요. 다음은?", options: ["9개", "8개", "11개"], answer: 0, why: "2개씩 늘어요.", hint: "차 2" },
      [["drill", "seq-pattern", "규칙으로 늘어놓은 모양 연습"]], [],
      { terms: [["규칙", "단계가 바뀔 때 늘어나는 개수의 모양"]], facts: ["이웃한 단계의 차를 먼저 적는다", "차가 같으면 등차, 차가 2씩 늘면 이차식", "처음 몇 항으로 규칙을 확인한 뒤 계산한다"] },
      "처음 한두 항만으로 규칙을 정하지 말고 세 번째 항으로 확인해요.",
      { prompt: "바둑돌을 정육각형 모양으로 한 변에 n개씩 놓으면 1, 7, 19, 37, ⋯개입니다. 한 변에 5개일 때는 몇 개일까요?", steps: [{ ask: "늘어난 수가 6, 12, 18이므로 다음은 24. 37에 24를 더하면", answer: "61", unit: "", why: "6씩 더 늘어나요.", hint: "37 + 24" }, { ask: "한 변에 5개일 때 개수의 일의 자리 숫자는", answer: "1", unit: "", why: "61이므로 일의 자리는 1이에요.", hint: "61" }] }, "c4-seq-pattern")
  ],
  "3/2": [
    mk("seq-sum", "여러 가지 수열의 합 — 공식과 쪼개기",
      { figure: figSum, text: "자연수의 합·제곱의 합·세제곱의 합 공식이 있어요.", ask: "1 + 2 + 3 + 4 + 5의 값은?", options: ["15", "14", "25"], answer: 0, why: "5 × 6 ÷ 2 = 15예요.", hint: "n(n+1)/2" },
      [["drill", "seq-sum", "여러 가지 수열의 합 연습"]], [["a5/telescoping", "이웃한 항이 서로 지워지는 합"]],
      { figure: figSum, terms: [["시그마", "항을 차례로 더한다는 기호 Σ"]], facts: ["Σk = n(n + 1) ÷ 2, <b>Σk² = n(n + 1)(2n + 1) ÷ 6</b>, Σk³ = (n(n + 1) ÷ 2)²", "k(k + 1) = k² + k로 쪼개 합한다 → n(n + 1)(n + 2) ÷ 3", "1/(k(k + 1)) = 1/k − 1/(k + 1)은 이웃한 항이 지워진다"] },
      "각 항을 k에 대한 식으로 쓴 뒤 항별로 나눠 합해요.",
      { prompt: "1 × 2 + 2 × 3 + 3 × 4 + 4 × 5 + 5 × 6의 값은?", steps: [{ ask: "n(n + 1)(n + 2) = 5 × 6 × 7 =", answer: "210", unit: "", why: "공식 n(n+1)(n+2) ÷ 3의 분자예요.", hint: "30 × 7" }, { ask: "합 = 210 ÷ 3 =", answer: "70", unit: "", why: "3으로 나눠요.", hint: "210 ÷ 3" }] }, "c4-seq-sum")
  ]
};
