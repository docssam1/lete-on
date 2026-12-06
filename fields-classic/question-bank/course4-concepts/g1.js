// 4과정 G1 「삼각형의 성질과 닮음」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」 — 차시마다 꾸러미 하나 이상.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 「따져 보기」는 4과정 논증 「c4g/…」와 2·3과정 논증 「권/논증」을 빌려 쓴다(course2-deck.js).
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const LIGHT = "#9aa8a0";
const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
const at = (c, r, deg) => P(c.x + r * Math.cos(deg * Math.PI / 180), c.y - r * Math.sin(deg * Math.PI / 180));
const sq = (v, a, b, s = 9) => { const u = lerp(v, a, s / Math.hypot(a.x - v.x, a.y - v.y)), w = lerp(v, b, s / Math.hypot(b.x - v.x, b.y - v.y)); return `<path d="M ${u.x} ${u.y} L ${u.x + w.x - v.x} ${u.y + w.y - v.y} L ${w.x} ${w.y}" fill="none" stroke="${INK}" stroke-width="1.5"/>`; };
const incenter = (A, B, C) => { const a = Math.hypot(B.x - C.x, B.y - C.y), b = Math.hypot(C.x - A.x, C.y - A.y), c = Math.hypot(A.x - B.x, A.y - B.y), s = a + b + c; return P((a * A.x + b * B.x + c * C.x) / s, (a * A.y + b * B.y + c * C.y) / s); };
const TRI = [P(120, 30), P(30, 150), P(210, 150)];

// ── 그림 ──
const figCircum = () => { const O = P(120, 100), A = at(O, 80, 90), B = at(O, 80, 210), C = at(O, 80, 330); return svg(240, 200, circle(O, 80, { color: LIGHT, width: 1.4, dash: "5 4" }) + poly([A, B, C], { fill: SOFT }) + line(O, B, { color: GREEN, width: 1.6 }) + line(O, C, { color: GREEN, width: 1.6 }) + dot(O, 3.4, MARK) + nm(O, "O", 0, 14) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8), "외심과 외접원"); };
const figChordCross = () => { const O = P(100, 90), a = at(O, 62, 150), c = at(O, 62, 210), b = at(O, 62, 20), d = at(O, 62, -20), Pp = P(255, 90); return svg(290, 190, circle(O, 62, { color: INK, width: 1.8 }) + line(Pp, a) + line(Pp, c) + line(O, a, { color: LIGHT, dash: "4 3" }) + line(O, c, { color: LIGHT, dash: "4 3" }) + dot(O, 3, INK) + nm(O, "O", 0, 14) + nm(Pp, "P", 12, 0) + nm(a, "A", -8, -10) + nm(c, "C", -8, 12) + nm(b, "B", 8, -10) + nm(d, "D", 8, 12), "원 밖에서 만나는 두 직선"); };
const figTangentPair = () => { const O = P(95, 90), A = at(O, 60, 55), B = at(O, 60, -55), Pp = P(95 + 60 / Math.cos(55 * Math.PI / 180), 90); return svg(290, 190, circle(O, 60, { color: INK, width: 1.8 }) + line(Pp, A) + line(Pp, B) + line(O, A, { color: LIGHT, dash: "4 3" }) + line(O, B, { color: LIGHT, dash: "4 3" }) + sq(A, O, Pp) + sq(B, O, Pp) + dot(O, 3, INK) + nm(O, "O", -2, 14) + nm(Pp, "P", 12, 0) + nm(A, "A", 6, -12) + nm(B, "B", 6, 12), "원 밖의 점에서 그은 두 접선"); };
const figCircumQuad = () => { const O = P(125, 95), q = [at(O, 84, 135), at(O, 84, 45), at(O, 84, -40), at(O, 84, -135)]; return svg(250, 190, poly([P(20, 48), P(220, 40), P(215, 150), P(30, 150)], { fill: "none" }) + circle(O, 52, { color: GREEN, width: 1.6 }) + nm(P(20, 48), "A", -12, -4) + nm(P(220, 40), "B", 12, -4) + nm(P(215, 150), "C", 12, 8) + nm(P(30, 150), "D", -12, 8), "원에 외접하는 사각형"); };
const figIncircle = () => { const [A, B, C] = TRI, I = incenter(A, B, C), r = 38; return svg(240, 185, poly([A, B, C], { fill: SOFT }) + circle(I, r, { color: GREEN, width: 1.7 }) + dot(I, 3.4, MARK) + nm(I, "I", 10, 6) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8), "내접원"); };
const figIncenterAngle = () => { const [A, B, C] = TRI, I = incenter(A, B, C); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + line(I, B, { color: GREEN, width: 1.6 }) + line(I, C, { color: GREEN, width: 1.6 }) + line(I, A, { color: GREEN, width: 1.6, dash: "4 3" }) + dot(I, 3.4, MARK) + nm(I, "I", 0, 14) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8), "내심과 각의 이등분선"); };
const figIncenterParallel = () => { const [A, B, C] = TRI, I = incenter(A, B, C), t = (I.y - A.y) / (B.y - A.y), p = lerp(A, B, t), q = lerp(A, C, t); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + line(p, q, { color: MARK, width: 2 }) + dot(I, 3.4, MARK) + nm(I, "I", 0, 14) + nm(p, "P", -12, 0) + nm(q, "Q", 12, 0) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8), "내심을 지나 밑변에 평행한 선분"); };
const figSimilarAA = () => { const A = P(110, 20), B = P(30, 150), C = P(200, 150), D = lerp(A, B, 0.45), E = lerp(A, C, 0.45); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + line(D, E, { color: MARK, width: 2 }) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8) + nm(D, "D", -12, 0) + nm(E, "E", 12, 0), "평행선과 닮음"); };
const figTangentSecant = () => { const O = P(180, 90), Pp = P(25, 90), r = 55, Tt = P(100, 56), A = P(125, 90), B = P(235, 90); return svg(280, 190, circle(O, r, { color: INK, width: 1.8 }) + line(Pp, B) + line(Pp, Tt, { color: MARK, width: 1.8 }) + dot(A, 3) + dot(B, 3) + dot(Tt, 3.4, MARK) + nm(Pp, "P", -10, 0) + nm(Tt, "T", 0, -12) + nm(A, "A", 0, 14) + nm(B, "B", 8, 14), "접선과 할선"); };
const figProjection = () => { const B = P(20, 160), C = P(230, 160), H = P(80, 160), A = P(80, 160 - Math.sqrt(60 * 150)); return svg(260, 185, poly([A, B, C], { fill: SOFT }) + line(A, H, { color: GREEN, width: 1.8 }) + sq(A, B, C) + sq(H, A, C, 8) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8) + nm(H, "H", 0, 14), "직각삼각형의 사영정리"); };
const figSimilarArea = () => { const A = P(100, 25), B = P(30, 150), C = P(170, 150), s = 1.5, A2 = P(100, 25 - 0); return svg(300, 185, poly([P(60, 150), P(100, 80), P(140, 150)], { fill: YELLOW, color: MARK }) + poly([P(160, 150), P(220, 60), P(280, 150)], { fill: SOFT }) + text(100, 168, "2", { size: 13 }) + text(220, 168, "3", { size: 13 }), "닮음비와 넓이의 비"); };
const figTrapezoid = () => { const A = P(60, 45), D = P(140, 45), B = P(20, 150), C = P(210, 150), E = lerp(A, B, 0.5), F = lerp(D, C, 0.5); return svg(250, 185, poly([A, D, C, B], { fill: SOFT }) + line(E, F, { color: MARK, width: 2 }) + dot(E, 3.4, MARK) + dot(F, 3.4, MARK) + nm(A, "A", -10, -8) + nm(D, "D", 10, -8) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8) + nm(E, "E", -12, 0) + nm(F, "F", 12, 0), "사다리꼴의 중점연결"); };
const figCentroid = () => { const A = P(110, 25), B = P(30, 150), C = P(210, 150), M = lerp(B, C, 0.5), N = lerp(A, C, 0.5), L = lerp(A, B, 0.5), G = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + line(A, M, { color: GREEN, width: 1.6 }) + line(B, N, { color: GREEN, width: 1.6 }) + line(C, L, { color: GREEN, width: 1.6 }) + dot(G, 3.6, MARK) + nm(G, "G", 12, -4) + nm(M, "M", 0, 14) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8), "무게중심"); };
const figCoord = () => { const A = P(60, 130), B = P(150, 100), C = P(190, 40), G = P(133, 90); return svg(250, 185, line(P(30, 160), P(240, 160), { color: LIGHT }) + line(P(30, 160), P(30, 15), { color: LIGHT }) + poly([A, B, C], { fill: SOFT }) + dot(G, 3.4, MARK) + nm(G, "G", 10, 8) + nm(A, "A", -10, 6) + nm(B, "B", 12, 6) + nm(C, "C", 0, -12), "좌표평면 위의 무게중심"); };
const figCentroidArea = () => { const A = P(110, 25), B = P(30, 150), C = P(210, 150), M = lerp(B, C, 0.5), G = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3); return svg(240, 185, poly([A, B, C], { fill: "none" }) + poly([G, B, C], { fill: YELLOW, color: MARK }) + line(A, M, { color: GREEN, width: 1.5 }) + dot(G, 3.4, MARK) + nm(G, "G", 10, -6) + nm(A, "A", 0, -12) + nm(B, "B", -12, 8) + nm(C, "C", 12, 8), "무게중심과 넓이"); };

// 꾸러미 한 개 만들기 — 되짚기·정리·예제·확인은 모두 같은 꼴
export const PACKS = {
  "0/1": [{
    id: "circum-angle", title: "외심과 중심각·원주각 — 이등변삼각형을 따라가요",
    recall: { figure: figCircum, text: "한 원에서 반지름은 모두 길이가 같아요.", ask: "외심 O에서 세 꼭짓점까지의 거리는?", options: ["모두 같다", "서로 다르다", "알 수 없다"], answer: 0, why: "세 꼭짓점이 모두 원 위에 있어 OA = OB = OC는 반지름이에요.", hint: "반지름" },
    explore: [["drill", "circum-angle", "외심과 중심각·원주각 연습"]],
    proofs: [["g5/inscribed-angle", "중심각은 원주각의 2배"], ["c3/thales-semicircle", "지름을 바라보는 원주각은 90°"]],
    summary: {
      figure: figCircum,
      terms: [["외심", "세 변의 수직이등분선이 만나는 점 — 외접원의 중심"], ["중심각·원주각", "호의 양 끝과 중심을 이은 각 / 호 밖의 원 위의 점에서 본 각"]],
      facts: ["외심에서 세 꼭짓점까지의 거리가 같다 — <b>OA = OB = OC</b>", "한 호에 대한 <b>중심각은 원주각의 2배</b> (∠BOC = 2∠A)", "OB = OC인 이등변삼각형이라 ∠OBC = (180° − ∠BOC) ÷ 2", "세 이등변삼각형(OAB, OBC, OCA)의 밑각 여섯 개를 모으면 ∠OAB + ∠OBC + ∠OCA = 90°"]
    },
    pitfall: "중심각은 호에 대한 각이에요 — 어느 호를 보는지 정하고 원주각과 짝을 지어요.",
    example: {
      prompt: "삼각형 ABC의 외심이 O이고 ∠A = 50°일 때 ∠OBC는?",
      figure: figCircum,
      steps: [
        { ask: "∠BOC = ∠A × 2 =", answer: "100", unit: "°", why: "호 BC에 대한 중심각은 원주각의 2배예요.", hint: "50 × 2" },
        { ask: "OB = OC이므로 ∠OBC = (180 − 100) ÷ 2 =", answer: "40", unit: "°", why: "이등변삼각형의 두 밑각은 같아요.", hint: "80 ÷ 2" }
      ]
    },
    check: C4("c4-circum-angle")
  }, {
    id: "chord-cross", title: "원 밖에서 만나는 각 — 먼 호와 가까운 호",
    recall: { figure: figChordCross, text: "호의 중심각이 크면 그 호를 바라보는 원주각도 커요.", ask: "중심각 80°인 호의 원주각은?", options: ["40°", "80°", "160°"], answer: 0, why: "원주각은 중심각의 반이에요.", hint: "80 ÷ 2" },
    explore: [["drill", "chord-cross", "원 밖에서 만나는 각 연습"]],
    proofs: [["g5/inscribed-angle", "중심각은 원주각의 2배"]],
    summary: {
      figure: figChordCross,
      terms: [["할선", "원과 두 점에서 만나는 직선"]],
      facts: ["원 밖의 점에서 그은 두 직선이 이루는 각 = <b>(먼 호의 중심각 − 가까운 호의 중심각) ÷ 2</b>", "원 안에서 두 현이 만나면 (두 호의 중심각의 합) ÷ 2", "지름의 두 끝에서 그은 두 현이 만나는 각 = 90° + (호 CD) ÷ 2"]
    },
    pitfall: "먼 호에서 가까운 호를 뺀다는 것을 잊지 않아요 — 더하면 안쪽에서 만난 경우예요.",
    example: {
      prompt: "원 O의 두 현 AB, CD의 연장선이 점 P에서 만나고 ∠AOC = 110°, ∠BOD = 30°일 때 ∠BPD는?",
      figure: figChordCross,
      steps: [
        { ask: "먼 호와 가까운 호의 중심각의 차 = 110 − 30 =", answer: "80", unit: "°", why: "먼 쪽에서 가까운 쪽을 빼요.", hint: "110 − 30" },
        { ask: "∠BPD = 80 ÷ 2 =", answer: "40", unit: "°", why: "원주각 둘의 차이므로 반으로 나눠요.", hint: "÷ 2" }
      ]
    },
    check: C4("c4-chord-cross")
  }],
  "0/2": [{
    id: "tangent-circle", title: "접선과 접현각 — 접점의 반지름은 접선에 수직",
    recall: { figure: figTangentPair, text: "접선은 접점을 지나는 반지름과 수직이에요.", ask: "접선과 접점의 반지름이 이루는 각은?", options: ["90°", "45°", "180°"], answer: 0, why: "접선 ⊥ 반지름이에요.", hint: "수직" },
    explore: [["drill", "tangent-circle", "접선과 접현각 연습"]],
    proofs: [["c4g/tangent-lengths", "두 접선의 길이는 같다"]],
    summary: {
      figure: figTangentPair,
      terms: [["접점", "직선과 원이 한 점에서 만나는 점"], ["접현각", "접선과 현이 이루는 각 — 그 호의 원주각과 같다"]],
      facts: ["원 밖의 점 P에서 그은 두 접선의 길이는 같다 — <b>PA = PB</b>", "사각형 OAPB에서 ∠OAP = ∠OBP = 90°이므로 <b>∠APB + ∠AOB = 180°</b>", "접선과 현이 이루는 각은 그 현이 만드는 호의 원주각과 같다", "접선과 현이 이루는 각 = (그 호의 중심각) ÷ 2"]
    },
    pitfall: "접현각은 접선과 현 사이의 각이에요 — 어느 호 쪽인지 확인하고 그 호의 원주각과 짝을 지어요.",
    example: {
      prompt: "원 밖의 점 P에서 그은 두 접선의 접점이 A, B이고 ∠APB = 70°일 때 ∠AOB와 호 AB 밖의 원 위의 점 C에 대한 ∠ACB는?",
      figure: figTangentPair,
      steps: [
        { ask: "∠AOB = 360 − 90 − 90 − 70 =", answer: "110", unit: "°", why: "사각형의 네 각의 합은 360°예요.", hint: "360 − 250" },
        { ask: "∠ACB = ∠AOB ÷ 2 =", answer: "55", unit: "°", why: "원주각은 중심각의 반이에요.", hint: "110 ÷ 2" }
      ]
    },
    check: C4("c4-tangent-circle")
  }, {
    id: "circumscribed-quad", title: "원에 외접하는 사각형 — 마주 보는 변의 합",
    recall: { figure: figCircumQuad, text: "한 점에서 원에 그은 두 접선의 길이는 같아요.", ask: "꼭짓점에서 두 접점까지의 길이는?", options: ["서로 같다", "서로 다르다", "알 수 없다"], answer: 0, why: "접선의 길이가 같아요.", hint: "두 접선" },
    explore: [["drill", "circumscribed-quad", "원에 외접하는 사각형 연습"]],
    proofs: [["c4g/tangent-lengths", "두 접선의 길이는 같다"]],
    summary: {
      figure: figCircumQuad,
      terms: [["외접사각형", "네 변이 모두 한 원에 접하는 사각형"]],
      facts: ["꼭짓점마다 접선의 길이가 같으니 <b>AB + CD = BC + DA</b>", "삼각형이면 세 변이 x + y, y + z, z + x — 세 식을 더해 x + y + z를 구한다"]
    },
    pitfall: "마주 보는 변끼리 짝을 지어 더해요 — 이웃한 변이 아니에요.",
    example: {
      prompt: "원에 외접하는 사각형 ABCD에서 AB = 9cm, BC = 7cm, CD = 8cm일 때 DA는?",
      figure: figCircumQuad,
      steps: [
        { ask: "마주 보는 변의 합 AB + CD = 9 + 8 =", answer: "17", unit: "cm", why: "AB + CD = BC + DA예요.", hint: "9 + 8" },
        { ask: "DA = 17 − BC = 17 − 7 =", answer: "10", unit: "cm", why: "BC + DA도 17이에요.", hint: "17 − 7" }
      ]
    },
    check: C4("c4-circumscribed-quad")
  }],
  "1/1": [{
    id: "incenter-angle", title: "내심과 각 — 각의 이등분선이 만나는 점",
    recall: { figure: figIncenterAngle, text: "각의 이등분선은 각을 똑같이 둘로 나눠요.", ask: "∠B = 60°의 이등분선이 만드는 한 각은?", options: ["30°", "60°", "120°"], answer: 0, why: "60° ÷ 2 = 30°예요.", hint: "÷ 2" },
    explore: [["drill", "incenter-angle", "내심과 각 연습"]],
    proofs: [["c4g/incenter-angle", "내심에서 본 각은 90° + 꼭지각의 반"]],
    summary: {
      figure: figIncenterAngle,
      terms: [["내심", "세 각의 이등분선이 만나는 점 — 내접원의 중심"]],
      facts: ["내심에서 세 변까지의 거리가 같다 — 내접원의 반지름", "<b>∠BIC = 90° + ∠A ÷ 2</b> (같은 방법으로 ∠AIB = 90° + ∠C ÷ 2)", "∠IBC = ∠B ÷ 2, ∠ICB = ∠C ÷ 2"]
    },
    pitfall: "외심은 ∠BOC = 2∠A, 내심은 ∠BIC = 90° + ∠A ÷ 2 — 둘을 섞지 않아요.",
    example: {
      prompt: "삼각형 ABC의 내심이 I이고 ∠A = 60°일 때 ∠BIC는?",
      figure: figIncenterAngle,
      steps: [
        { ask: "∠A ÷ 2 =", answer: "30", unit: "°", why: "내심의 공식은 꼭지각의 반을 써요.", hint: "60 ÷ 2" },
        { ask: "∠BIC = 90 + 30 =", answer: "120", unit: "°", why: "∠BIC = 90° + ∠A ÷ 2예요.", hint: "90 + 30" }
      ]
    },
    check: C4("c4-incenter-angle")
  }, {
    id: "incircle-tangent", title: "내접원과 접선의 길이 — x + y, y + z, z + x",
    recall: { figure: figIncircle, text: "한 점에서 원에 그은 두 접선의 길이는 같아요.", ask: "꼭짓점 A에서 내접원까지 그은 두 접선의 길이는?", options: ["서로 같다", "서로 다르다", "알 수 없다"], answer: 0, why: "접선의 길이가 같아요.", hint: "AF = AE" },
    explore: [["drill", "incircle-tangent", "내접원과 접선의 길이 연습"]],
    proofs: [["c4g/tangent-lengths", "두 접선의 길이는 같다"]],
    summary: {
      figure: figIncircle,
      terms: [["접선의 길이", "꼭짓점에서 접점까지의 길이"]],
      facts: ["AF = AE = x, BF = BD = y, CD = CE = z라 하면 세 변은 <b>x + y, y + z, z + x</b>", "세 식을 더하면 x + y + z = (둘레) ÷ 2", "AF = (AB + CA − BC) ÷ 2"]
    },
    pitfall: "x + y + z는 둘레의 반이에요 — 둘레를 그대로 쓰지 않아요.",
    example: {
      prompt: "삼각형 ABC의 AB = 9cm, BC = 10cm, CA = 11cm이고 내접원이 AB와 만나는 점을 F라 할 때 AF는?",
      figure: figIncircle,
      steps: [
        { ask: "AB + CA − BC = 9 + 11 − 10 =", answer: "10", unit: "cm", why: "BC = y + z를 빼면 x의 두 배가 남아요.", hint: "20 − 10" },
        { ask: "AF = 10 ÷ 2 =", answer: "5", unit: "cm", why: "x의 두 배를 반으로 나눠요.", hint: "÷ 2" }
      ]
    },
    check: C4("c4-incircle-tangent")
  }],
  "1/2": [{
    id: "incircle-radius", title: "내접원의 반지름과 넓이 — 넓이 = 둘레 × r ÷ 2",
    recall: { figure: figIncircle, text: "삼각형의 넓이는 밑변 × 높이 ÷ 2예요.", ask: "내심에서 세 변에 그은 거리는 모두?", options: ["내접원의 반지름", "서로 다르다", "0"], answer: 0, why: "접점까지의 거리가 반지름이에요.", hint: "r" },
    explore: [["drill", "incircle-radius", "내접원의 반지름과 넓이 연습"]],
    proofs: [["g5/similar-area", "닮은 도형의 넓이의 비"]],
    summary: {
      figure: figIncircle,
      terms: [["내접원의 반지름 r", "내심에서 각 변까지의 거리"]],
      facts: ["내심에서 세 꼭짓점으로 나누면 높이가 모두 r인 세 삼각형 — <b>넓이 = r × (a + b + c) ÷ 2</b>", "직각삼각형의 r = (두 직각변의 합 − 빗변) ÷ 2"]
    },
    pitfall: "(a + b + c)는 둘레 전체예요 — 둘레의 반이 아니라 r × 둘레 ÷ 2예요.",
    example: {
      prompt: "∠B = 90°, AB = 6cm, BC = 8cm, CA = 10cm인 직각삼각형의 내접원의 반지름은?",
      figure: figIncircle,
      steps: [
        { ask: "둘레 = 6 + 8 + 10 =", answer: "24", unit: "cm", why: "세 변의 합이에요.", hint: "6 + 8 + 10" },
        { ask: "넓이 = 6 × 8 ÷ 2 = 24 이므로 r = 24 × 2 ÷ 24 =", answer: "2", unit: "cm", why: "넓이 = 둘레 × r ÷ 2예요.", hint: "48 ÷ 24" }
      ]
    },
    check: C4("c4-incircle-radius")
  }, {
    id: "incenter-parallel", title: "내심을 지나는 평행선 — PQ = BP + CQ",
    recall: { figure: figIncenterParallel, text: "평행선의 엇각은 같아요.", ask: "PQ ∥ BC이면 ∠PIB와 ∠IBC는?", options: ["같다(엇각)", "합이 180°", "알 수 없다"], answer: 0, why: "엇각이에요.", hint: "엇각" },
    explore: [["drill", "incenter-parallel", "내심을 지나는 평행선 연습"]],
    proofs: [["c4g/incenter-angle", "내심에서 본 각은 90° + 꼭지각의 반"]],
    summary: {
      figure: figIncenterParallel,
      terms: [["이등변삼각형 PBI", "∠PBI = ∠PIB라 PI = PB"]],
      facts: ["PQ ∥ BC이면 PI = PB, QI = QC — <b>PQ = BP + CQ</b>", "삼각형 APQ의 둘레 = AB + AC", "삼각형 APQ ∽ 삼각형 ABC라 닮음비로 PQ를 구해도 된다"]
    },
    pitfall: "내심을 지나야 이등변삼각형이 생겨요 — 내심이 아닌 점이면 PQ = BP + CQ가 아니에요.",
    example: {
      prompt: "AB = 20cm, BC = 12cm, CA = 16cm인 삼각형에서 내심을 지나 BC에 평행한 직선이 AB, AC와 만나는 점을 P, Q라 할 때 PQ는?",
      figure: figIncenterParallel,
      steps: [
        { ask: "삼각형 APQ의 둘레 = AB + AC = 20 + 16 =", answer: "36", unit: "cm", why: "PQ = BP + CQ이라 둘레가 두 변의 합이에요.", hint: "20 + 16" },
        { ask: "닮음비 = 36 : (20 + 12 + 16) = 36 : 48 이므로 PQ = 12 × 36 ÷ 48 =", answer: "9", unit: "cm", why: "BC와 PQ의 비도 같아요.", hint: "12 × 3 ÷ 4" }
      ]
    },
    check: C4("c4-incenter-parallel")
  }, {
    id: "circum-incenter", title: "외심과 내심의 각 — ∠BOC와 ∠BIC",
    recall: { figure: figCircum, text: "외심은 ∠BOC = 2∠A, 내심은 ∠BIC = 90° + ∠A ÷ 2예요.", ask: "∠A = 60°이면 ∠BOC는?", options: ["120°", "60°", "150°"], answer: 0, why: "60° × 2 = 120°예요.", hint: "× 2" },
    explore: [["drill", "circum-incenter", "외심과 내심의 각 연습"]],
    proofs: [["c4g/incenter-angle", "내심에서 본 각은 90° + 꼭지각의 반"]],
    summary: {
      figure: figIncenterAngle,
      terms: [["외심 O", "∠BOC = 2∠A"], ["내심 I", "∠BIC = 90° + ∠A ÷ 2"]],
      facts: ["두 식에 같은 ∠A가 들어 있다 — 비가 주어지면 ∠A = x로 놓고 식을 세운다", "∠BOC : ∠BIC = m : n이면 2x × n = (90° + x ÷ 2) × m"]
    },
    pitfall: "양변에 분수가 생기면 2를 곱해 먼저 없애요.",
    example: {
      prompt: "삼각형 ABC의 외심 O, 내심 I에 대해 ∠BOC : ∠BIC = 8 : 7일 때 ∠A는?",
      figure: figCircum,
      steps: [
        { ask: "∠A = x라 하면 2x × 7 = (90 + x ÷ 2) × 8 — 14x = 720 + 4x, 10x =", answer: "720", unit: "", why: "x ÷ 2 × 8 = 4x이에요.", hint: "14x − 4x" },
        { ask: "x =", answer: "72", unit: "°", why: "720 ÷ 10이에요.", hint: "÷ 10" }
      ]
    },
    check: C4("c4-circum-incenter")
  }],
  "2/1": [{
    id: "similar-angle", title: "닮음 조건과 평행선 — 비례식으로 구하기",
    recall: { figure: figSimilarAA, text: "두 각이 각각 같은 두 삼각형은 닮음(AA)이에요.", ask: "DE ∥ BC이면 △ADE와 △ABC는?", options: ["닮음", "합동", "관계없다"], answer: 0, why: "동위각이 같아 AA 닮음이에요.", hint: "동위각" },
    explore: [["drill", "similar-angle", "닮음 조건과 평행선 연습"]],
    proofs: [["g5/pyramid-hourglass", "피라미드·모래시계 닮음"]],
    summary: {
      figure: figSimilarAA,
      terms: [["닮음비", "닮은 두 도형의 대응하는 변의 길이의 비"]],
      facts: ["닮음 조건: <b>SSS, SAS, AA</b>", "DE ∥ BC이면 AD : AB = DE : BC = AE : AC", "닮은 도형의 대응하는 변의 비는 모두 같다"]
    },
    pitfall: "대응하는 변을 짝지을 때 순서를 지켜요 — 큰 삼각형끼리, 작은 삼각형끼리.",
    example: {
      prompt: "DE ∥ BC인 삼각형 ABC에서 AD = 4cm, DB = 6cm, DE = 8cm일 때 BC는?",
      figure: figSimilarAA,
      steps: [
        { ask: "AB = 4 + 6 =", answer: "10", unit: "cm", why: "AD와 DB를 더해요.", hint: "4 + 6" },
        { ask: "AD : AB = DE : BC이므로 BC = 8 × 10 ÷ 4 =", answer: "20", unit: "cm", why: "4 : 10 = 8 : BC예요.", hint: "80 ÷ 4" }
      ]
    },
    check: [["c3-similar-common-angle", "concept"], ["c3-similar-parallel", "type"], ["c3-trapezoid-parallel-segment", "advanced"]]
  }, {
    id: "tangent-secant", title: "접선과 할선 — PT² = PA × PB",
    recall: { figure: figTangentSecant, text: "접선과 할선이 만드는 두 삼각형도 닮음이에요.", ask: "PT² = PA × PB를 닮음으로 보이려면?", options: ["△PTA ∽ △PBT", "△PTA ≡ △PBT", "관계없다"], answer: 0, why: "∠P 공통, 접현각 = 원주각이라 AA 닮음이에요.", hint: "AA" },
    explore: [["drill", "tangent-secant", "접선과 할선 연습"]],
    proofs: [["g5/pyramid-hourglass", "피라미드·모래시계 닮음"]],
    summary: {
      figure: figTangentSecant,
      terms: [["할선", "원과 두 점에서 만나는 직선"]],
      facts: ["접선 PT와 할선 PAB에서 <b>PT² = PA × PB</b>", "PB = PA + AB", "닮음: △PTA ∽ △PBT → PT : PB = PA : PT"]
    },
    pitfall: "PB는 P에서 먼 교점까지의 길이예요 — AB만 곱하지 않아요.",
    example: {
      prompt: "원 밖의 점 P에서 접선 PT와 할선 PAB를 그었습니다. PA = 4cm, AB = 5cm일 때 PT는?",
      figure: figTangentSecant,
      steps: [
        { ask: "PB = 4 + 5 =", answer: "9", unit: "cm", why: "PA와 AB를 더해요.", hint: "4 + 5" },
        { ask: "PT² = 4 × 9 = 36 이므로 PT =", answer: "6", unit: "cm", why: "6 × 6 = 36이에요.", hint: "√36" }
      ]
    },
    check: C4("c4-tangent-secant")
  }],
  "2/2": [{
    id: "projection", title: "직각삼각형의 사영정리 — 닮음으로 AB² = BH × BC",
    recall: { figure: figProjection, text: "직각삼각형의 높이를 내리면 닮은 삼각형이 둘 생겨요.", ask: "△ABH와 △CBA는 어떤 관계?", options: ["닮음", "합동", "관계없다"], answer: 0, why: "∠B 공통, 직각 하나씩이라 AA 닮음이에요.", hint: "AA" },
    explore: [["drill", "projection", "직각삼각형의 사영정리 연습"]],
    proofs: [["c4g/projection-theorem", "직각삼각형의 사영정리"]],
    summary: {
      figure: figProjection,
      terms: [["사영", "점 A에서 빗변에 내린 수선의 발 H — BH, HC가 사영"]],
      facts: ["<b>AB² = BH × BC</b>, <b>AC² = CH × CB</b>", "<b>AH² = BH × HC</b>", "<b>AB × AC = BC × AH</b> (넓이를 두 가지로 쓴다)"]
    },
    pitfall: "AB² = BH × BC에서 BC는 빗변 전체예요 — HC가 아니에요.",
    example: {
      prompt: "∠A = 90°인 삼각형 ABC에서 A에서 BC에 내린 수선의 발이 H, BH = 9cm, HC = 16cm일 때 AB와 AH는?",
      figure: figProjection,
      steps: [
        { ask: "BC = 9 + 16 =", answer: "25", unit: "cm", why: "빗변 전체예요.", hint: "9 + 16" },
        { ask: "AB² = 9 × 25 = 225 이므로 AB =", answer: "15", unit: "cm", why: "15 × 15 = 225예요.", hint: "√225" },
        { ask: "AH² = 9 × 16 = 144 이므로 AH =", answer: "12", unit: "cm", why: "12 × 12 = 144예요.", hint: "√144" }
      ]
    },
    check: C4("c4-projection")
  }],
  "2/3": [{
    id: "similar-area", title: "닮음비와 넓이의 비 — 제곱으로 변해요",
    recall: { figure: figSimilarArea, text: "닮음비가 1 : 2이면 길이는 2배예요.", ask: "그러면 넓이는 몇 배?", options: ["4배", "2배", "3배"], answer: 0, why: "가로 2배 × 세로 2배라 4배예요.", hint: "2 × 2" },
    explore: [["drill", "similar-area", "닮음비와 넓이의 비 연습"]],
    proofs: [["g5/similar-area", "닮은 도형의 넓이의 비"]],
    summary: {
      figure: figSimilarArea,
      terms: [["넓이의 비", "닮음비의 제곱"]],
      facts: ["닮음비가 m : n이면 <b>넓이의 비는 m² : n²</b>", "모래시계 닮음에서 두 삼각형의 넓이의 비도 같다"]
    },
    pitfall: "닮음비를 제곱하는 것을 잊지 않아요 — 길이의 비를 그대로 넓이에 쓰지 않아요.",
    example: {
      prompt: "닮음비가 2 : 3인 두 삼각형이 있습니다. 작은 삼각형의 넓이가 20㎠일 때 큰 삼각형의 넓이는?",
      figure: figSimilarArea,
      steps: [
        { ask: "넓이의 비 = 2² : 3² = 4 :", answer: "9", unit: "", why: "닮음비를 제곱해요.", hint: "3 × 3" },
        { ask: "큰 삼각형 = 20 ÷ 4 × 9 =", answer: "45", unit: "㎠", why: "비 1에 해당하는 넓이는 5㎠예요.", hint: "5 × 9" }
      ]
    },
    check: [["c3-hourglass-area", "concept"], ["c3-hourglass-area", "type"], ["c4-projection", "advanced"]]
  }],
  "3/1": [{
    id: "trapezoid-midline", title: "사다리꼴의 중점연결 — (윗변 + 아랫변) ÷ 2",
    recall: { figure: figTrapezoid, text: "삼각형의 두 변의 가운데 점을 이은 선분은 남은 변의 반이에요.", ask: "아랫변 10cm이면 가운데 점을 이은 선분은?", options: ["5cm", "10cm", "20cm"], answer: 0, why: "중점연결정리예요.", hint: "÷ 2" },
    explore: [["drill", "trapezoid-midline", "사다리꼴의 중점연결 연습"]],
    proofs: [["g4/trapezoid-area", "사다리꼴의 넓이"]],
    summary: {
      figure: figTrapezoid,
      terms: [["중점연결선분", "사다리꼴의 두 옆변의 가운데 점을 이은 선분"]],
      facts: ["AD ∥ BC인 사다리꼴에서 EF ∥ BC, <b>EF = (AD + BC) ÷ 2</b>", "대각선 AC가 EF와 만나는 점으로 나누면 두 삼각형의 중점연결", "∠B + ∠C = 90°이면 두 윗변·아랫변의 중점을 이은 선분 = <b>(BC − AD) ÷ 2</b>"]
    },
    pitfall: "(AD + BC) ÷ 2는 옆변의 중점을 이을 때, (BC − AD) ÷ 2는 ∠B + ∠C = 90°일 때 — 조건을 확인해요.",
    example: {
      prompt: "AD ∥ BC인 사다리꼴 ABCD에서 AD = 6cm, BC = 14cm이고 E, F는 AB, DC의 중점일 때 EF는?",
      figure: figTrapezoid,
      steps: [
        { ask: "AD + BC = 6 + 14 =", answer: "20", unit: "cm", why: "두 밑변의 합이에요.", hint: "6 + 14" },
        { ask: "EF = 20 ÷ 2 =", answer: "10", unit: "cm", why: "합의 반이에요.", hint: "÷ 2" }
      ]
    },
    check: C4("c4-trapezoid-midline")
  }],
  "3/2": [{
    id: "centroid-ratio", title: "무게중심과 중선 — 꼭짓점에서 2 : 1",
    recall: { figure: figCentroid, text: "중선은 꼭짓점과 마주 보는 변의 가운데 점을 이은 선분이에요.", ask: "세 중선은 몇 점에서 만날까요?", options: ["한 점", "두 점", "세 점"], answer: 0, why: "세 중선은 한 점 G(무게중심)에서 만나요.", hint: "한 점" },
    explore: [["drill", "centroid-ratio", "무게중심과 중선 연습"]],
    proofs: [["c4g/centroid-ratio", "무게중심은 중선을 2 : 1로 나눈다"]],
    summary: {
      figure: figCentroid,
      terms: [["무게중심", "세 중선이 만나는 점"]],
      facts: ["무게중심은 중선을 <b>꼭짓점 쪽에서 2 : 1</b>로 나눈다 (AG : GM = 2 : 1)", "직각삼각형에서 빗변의 중점은 세 꼭짓점에서 같은 거리 — 직각의 꼭짓점에서 중선 길이 = 빗변의 반", "AG = AM × 2 ÷ 3, GM = AM ÷ 3"]
    },
    pitfall: "2가 꼭짓점 쪽이에요 — GM이 짧은 쪽(1)이에요.",
    example: {
      prompt: "삼각형 ABC의 무게중심이 G이고 BC의 중점이 M입니다. AM = 12cm일 때 AG와 GM은?",
      figure: figCentroid,
      steps: [
        { ask: "AG = 12 × 2 ÷ 3 =", answer: "8", unit: "cm", why: "꼭짓점 쪽이 2예요.", hint: "12 ÷ 3 × 2" },
        { ask: "GM = 12 − 8 =", answer: "4", unit: "cm", why: "AM − AG예요.", hint: "12 − 8" }
      ]
    },
    check: C4("c4-centroid-ratio")
  }, {
    id: "centroid-coord", title: "좌표평면 위의 무게중심 — 세 점의 평균",
    recall: { figure: figCoord, text: "수 세 개의 평균은 모두 더해 3으로 나눈 값이에요.", ask: "2, 4, 9의 평균은?", options: ["5", "4", "15"], answer: 0, why: "(2 + 4 + 9) ÷ 3 = 5예요.", hint: "15 ÷ 3" },
    explore: [["drill", "centroid-coord", "좌표평면 위의 무게중심 연습"]],
    proofs: [["c4g/centroid-ratio", "무게중심은 중선을 2 : 1로 나눈다"]],
    summary: {
      figure: figCoord,
      terms: [["무게중심의 좌표", "세 꼭짓점의 x좌표의 평균, y좌표의 평균"]],
      facts: ["<b>G((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3)</b>", "모르는 꼭짓점은 세 좌표의 합 = G의 좌표 × 3에서 구한다"]
    },
    pitfall: "x좌표와 y좌표를 따로 계산해요.",
    example: {
      prompt: "A(1, 2), B(5, 4), C(9, 6)인 삼각형 ABC의 무게중심 G의 좌표는?",
      figure: figCoord,
      steps: [
        { ask: "x = (1 + 5 + 9) ÷ 3 =", answer: "5", unit: "", why: "x좌표끼리 더해 3으로 나눠요.", hint: "15 ÷ 3" },
        { ask: "y = (2 + 4 + 6) ÷ 3 =", answer: "4", unit: "", why: "y좌표끼리 더해 3으로 나눠요.", hint: "12 ÷ 3" }
      ]
    },
    check: C4("c4-centroid-coord")
  }],
  "3/3": [{
    id: "centroid-area", title: "무게중심과 넓이 — 3등분, 6등분",
    recall: { figure: figCentroidArea, text: "중선은 삼각형의 넓이를 반으로 나눠요.", ask: "넓이 36인 삼각형의 한 중선이 나눈 한쪽 넓이는?", options: ["18", "12", "36"], answer: 0, why: "밑변이 같고 높이가 같아 반이에요.", hint: "36 ÷ 2" },
    explore: [["drill", "centroid-area", "무게중심과 넓이 연습"]],
    proofs: [["g5/equal-area", "밑변과 높이가 같으면 넓이가 같다"]],
    summary: {
      figure: figCentroidArea,
      terms: [["등분", "넓이가 같은 조각으로 나눔"]],
      facts: ["무게중심 G는 삼각형 ABC를 넓이가 같은 세 삼각형으로 나눈다 — <b>△GBC = △ABC ÷ 3</b>", "세 중선은 삼각형을 넓이가 같은 여섯 삼각형으로 나눈다 — 각 △ABC ÷ 6", "사각형 GMCN은 두 개 — △ABC ÷ 3"]
    },
    pitfall: "어느 삼각형이 몇 조각인지 세어 그 개수만큼 곱해요.",
    example: {
      prompt: "넓이가 36㎠인 삼각형 ABC의 무게중심이 G이고 M이 BC의 중점일 때 삼각형 GBM의 넓이는?",
      figure: figCentroidArea,
      steps: [
        { ask: "△GBC = 36 ÷ 3 =", answer: "12", unit: "㎠", why: "무게중심이 세 등분해요.", hint: "36 ÷ 3" },
        { ask: "△GBM = 12 ÷ 2 =", answer: "6", unit: "㎠", why: "M이 BC의 중점이라 반이에요.", hint: "12 ÷ 2" }
      ]
    },
    check: C4("c4-centroid-area")
  }]
};
