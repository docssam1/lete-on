// 3과정 G2 「원과 사이클로이드」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 「따져 보기」는 2과정 그림 논증을 「권/논증」 꼴로 빌려 쓴다.
import { svg, text, line, poly, circle, dot, at, P, angleMark, dirOf, sector, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const mark = (v, a, b, r, label, o = {}) => { let a1 = dirOf(v, a), a2 = dirOf(v, b), span = a2 - a1; while (span <= 0) span += 360; return span > 180 ? angleMark(v, a2, a1, r, label, o) : angleMark(v, a1, a2, r, label, o); };
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];

const figCircle = () => { const o = P(110, 100); return svg(220, 200, circle(o, 80, { fill: SOFT }) + line(o, at(o, 80, 20), { color: GREEN }) + dot(o) + nm(o, "O", -12, 4) + text(150, 82, "r", { size: 16, color: GREEN }) + text(110, 192, "둘레 = 2 × π × r · 넓이 = π × r × r", { size: 12, color: GREEN }), "원의 둘레와 넓이"); };
const figSquareCircle = () => { const o = P(110, 105), h = 80; return svg(220, 205, poly([P(o.x - h, o.y - h), P(o.x + h, o.y - h), P(o.x + h, o.y + h), P(o.x - h, o.y + h)], { fill: "#fff" }) + circle(o, h, { fill: YELLOW }) + poly([P(o.x, o.y - h), P(o.x + h, o.y), P(o.x, o.y + h), P(o.x - h, o.y)], { fill: "#fff" }) + line(P(o.x - h, o.y), P(o.x + h, o.y), { color: GREEN, dash: "5 4" }), "정사각형 · 원 · 정사각형"); };
const figSector = (label = "120°") => () => { const c = P(70, 160); return svg(230, 185, sector(c, 120, 0, 120, { fill: SOFT }) + mark(c, at(c, 50, 0), at(c, 50, 120), 22, label, { color: INK, size: 13 }) + text(c.x + 60, c.y + 16, "r", { size: 15, color: GREEN }), "부채꼴"); };
const figBand = () => { const r = 34, cs = [P(70, 140), P(70 + 2 * r, 140), P(70 + r, 140 - Math.sqrt(3) * r)]; return svg(220, 190, cs.map((c) => circle(c, r, { fill: SOFT })).join("") + poly(cs, { color: GREEN, dash: "5 4", width: 1.4 }) + line(P(cs[0].x, cs[0].y + r), P(cs[1].x, cs[1].y + r), { color: MARK, width: 2.6 }) + text(105, 186, "곧은 부분 + 원 한 바퀴", { size: 12, color: MARK }), "세 원통을 묶은 끈"); };
const figLeaf = () => { const c = P(30, 180), k = 150; return svg(210, 200, poly([c, P(c.x + k, c.y), P(c.x + k, c.y - k), P(c.x, c.y - k)], { fill: "#fff" }) + `<path d="M ${c.x + k} ${c.y} A ${k} ${k} 0 0 0 ${c.x} ${c.y - k} A ${k} ${k} 0 0 0 ${c.x + k} ${c.y} Z" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>`, "잎 모양"); };
const figCircum = () => { const A = P(100, 25), B = P(30, 165), C = P(200, 165), O = P(115, 110); return svg(230, 190, circle(O, Math.hypot(A.x - O.x, A.y - O.y) * 0.98, { color: "#9aa8a0", width: 1.2, dash: "4 4" }) + poly([A, B, C], { fill: "#fff" }) + [A, B, C].map((v) => line(O, v, { color: GREEN })).join("") + dot(O) + nm(O, "O", 10, -6) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8), "외심과 외접원"); };
const figIncircle = () => { const B = P(30, 170), C = P(210, 170), A = P(30, 35), I = P(75, 125); return svg(240, 190, poly([A, B, C], { fill: "#fff" }) + circle(I, 45, { color: GREEN, width: 1.6 }) + dot(I) + nm(I, "I", 10, -6) + nm(A, "A", -10, -6) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10), "내심과 내접원"); };
const figExcenter = () => { const A = P(60, 30), B = P(30, 120), C = P(150, 120), J = P(130, 185); return svg(230, 200, poly([A, B, C], { fill: "#fff" }) + line(A, P(15, 165), { color: "#9aa8a0", dash: "4 4" }) + line(A, P(210, 190), { color: "#9aa8a0", dash: "4 4" }) + line(B, J, { color: GREEN }) + line(C, J, { color: GREEN }) + dot(J) + nm(J, "J", 12, 0) + nm(A, "A", 0, -12) + nm(B, "B", -12, 0) + nm(C, "C", 12, -6), "바깥각의 이등분선"); };
const figTilted = () => { const o = P(30, 20), k = 30, S = (x, y) => P(o.x + x * k, o.y + y * k); return svg(220, 200, poly([S(0, 0), S(6, 0), S(6, 6), S(0, 6)], { fill: "#fff" }) + poly([S(2, 0), S(6, 2), S(4, 6), S(0, 4)], { fill: YELLOW }) + text(S(1, 0).x, S(1, 0).y - 8, "a", { size: 13 }) + text(S(4, 0).x, S(4, 0).y - 8, "b", { size: 13 }), "기울어진 정사각형"); };
const figRightAlt = () => { const B = P(20, 160), C = P(220, 160), D = P(92, 160), A = P(92, 64); return svg(240, 185, poly([A, B, C], { fill: "#fff" }) + line(A, D, { color: GREEN }) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8) + nm(D, "D", 0, 18), "빗변에 내린 수선"); };
const figLune = () => { const B = P(40, 170), C = P(230, 170), A = P(108, 102); const semi = (p, s, up, fill) => { const m = P((p.x + s.x) / 2, (p.y + s.y) / 2), r = Math.hypot(s.x - p.x, s.y - p.y) / 2, a0 = Math.atan2(p.y - m.y, p.x - m.x), pts = Array.from({ length: 41 }, (_, k) => { const t = a0 + up * Math.PI * k / 40; return `${(m.x + r * Math.cos(t)).toFixed(1)},${(m.y + r * Math.sin(t)).toFixed(1)}`; }); return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.8"/>`; };
  return svg(270, 200, semi(A, B, -1, YELLOW) + semi(A, C, 1, YELLOW) + semi(B, C, 1, "#fff") + poly([A, B, C], { fill: "#fff" }) + nm(A, "A", 0, 14) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8), "히포크라테스의 초승달"); };

export const PACKS = {
  "0/1": [{
    id: "circle-pi", title: "원주율 π — 원의 둘레와 넓이",
    recall: { figure: figCircle, text: "원의 지름에 대한 둘레의 비는 어느 원이나 같고, 그 값을 원주율 π(약 3.14)라고 해요.", ask: "지름이 10cm인 원의 둘레는?", options: ["10π cm", "5π cm", "25π cm"], answer: 0, why: "둘레 = 지름 × π = 10π cm예요.", hint: "지름 × π" },
    explore: [["drill", "circle-pi", "원주율 π — 원의 둘레와 넓이 연습"]],
    proofs: [],
    summary: {
      figure: figCircle,
      terms: [["원주율(π)", "(원의 둘레) ÷ (지름) — 어느 원이나 같은 수"], ["반지름", "원의 중심에서 원 위의 점까지의 거리"]],
      facts: ["원의 둘레 = 지름 × π = <b>2 × π × r</b>", "원의 넓이 = <b>π × r × r</b>", "π는 3.14로 바꾸지 않고 「12π」처럼 남겨 두면 계산이 깔끔하다", "정사각형 안의 원·원 안의 정사각형: 원의 지름 = 정사각형의 한 변 = 안쪽 정사각형의 대각선"]
    },
    pitfall: "넓이에 지름을 그대로 넣으면 4배가 돼요. 넓이는 반지름으로 계산해요.",
    example: {
      prompt: "한 변이 10cm인 정사각형 안에 가장 큰 원을, 그 원 안에 가장 큰 정사각형을 그렸습니다. 원 안에서 안쪽 정사각형 밖의 넓이는?",
      figure: figSquareCircle,
      steps: [
        { ask: "원의 반지름 =", answer: "5", unit: "cm", why: "원의 지름이 정사각형의 한 변 10cm입니다.", hint: "10 ÷ 2" },
        { ask: "안쪽 정사각형의 넓이 = 10 × 10 ÷ 2 =", answer: "50", unit: "㎠", why: "두 대각선이 모두 지름 10cm인 마름모 꼴이라 대각선 × 대각선 ÷ 2입니다.", hint: "100 ÷ 2" },
        { ask: "원의 넓이 = π × 5 × 5 = □π에서 □는?", answer: "25", unit: "", why: "답은 25π − 50 ㎠입니다.", hint: "5 × 5" }
      ]
    },
    check: C3("c3-circle-measure")
  }],
  "0/2": [{
    id: "sector", title: "부채꼴 — 중심각에 정비례",
    recall: { figure: figSector("90°"), text: "부채꼴은 원을 두 반지름으로 자른 조각이에요.", ask: "중심각이 90°인 부채꼴은 원의 몇 분의 몇인가요?", options: ["1/4", "1/2", "1/3"], answer: 0, why: "90 ÷ 360 = 1/4이에요.", hint: "90 ÷ 360" },
    explore: [["drill", "sector", "부채꼴 — 중심각에 정비례 연습"]],
    proofs: [],
    summary: {
      figure: figSector("θ"),
      terms: [["부채꼴", "두 반지름과 호로 둘러싸인 도형"], ["중심각", "부채꼴의 두 반지름이 이루는 각"]],
      facts: ["부채꼴 = 원의 <b>(중심각)/360</b>", "호의 길이 = 2 × π × r × (중심각)/360, 넓이 = π × r × r × (중심각)/360", "돌린 도형이 지나간 자리 = 두 도형이 지워지고 남은 <b>부채꼴</b>", "다각형의 꼭짓점에 그린 원: 안쪽 부채꼴의 중심각의 합 = 다각형의 내각의 합"]
    },
    pitfall: "부채꼴의 둘레를 물으면 호의 길이에 반지름 둘을 더해야 해요.",
    example: {
      prompt: "반지름이 6cm이고 중심각이 120°인 부채꼴의 호의 길이와 넓이를 구하세요.",
      figure: figSector("120°"),
      steps: [
        { ask: "부채꼴은 원의 몇 분의 1? 120 ÷ 360 = 1/□, □는?", answer: "3", unit: "", why: "중심각 120°는 한 바퀴의 1/3입니다.", hint: "360 ÷ 120" },
        { ask: "호의 길이 = 2 × π × 6 ÷ 3 = □π에서 □는?", answer: "4", unit: "", why: "원의 둘레 12π의 1/3입니다.", hint: "12 ÷ 3" },
        { ask: "넓이 = π × 6 × 6 ÷ 3 = □π에서 □는?", answer: "12", unit: "", why: "원의 넓이 36π의 1/3입니다.", hint: "36 ÷ 3" }
      ]
    },
    check: [["c3-sector-measure", "concept"], ["c3-centers-sectors", "type"], ["c3-rotate-sweep", "advanced"]]
  }],
  "1/1": [{
    id: "rolling", title: "굴러가는 원과 묶은 끈",
    recall: { figure: figCircle, text: "미끄러지지 않고 한 바퀴 구르는 원은 자기 둘레만큼 나아가요.", ask: "반지름 3cm인 원이 한 바퀴 구르면 중심은 몇 cm 가나요?", options: ["6π cm", "3π cm", "9π cm"], answer: 0, why: "둘레 = 2 × π × 3 = 6π cm예요.", hint: "2 × π × r" },
    explore: [["drill", "rolling", "굴러가는 원과 묶은 끈 연습"]],
    proofs: [["g1/exterior-sum", "다각형의 외각을 모두 더하면 왜 360°일까"]],
    summary: {
      figure: figBand,
      terms: [["사이클로이드", "직선 위를 구르는 원 위의 한 점이 그리는 곡선"]],
      facts: ["원이 도형 둘레를 돌면 중심이 간 거리 = <b>둘레 + 2 × π × r</b>(꼭짓점에서 도는 각의 합 = 360°)", "원통을 묶은 끈 = <b>곧은 부분 + 원 하나의 둘레</b>", "굴린 직사각형의 꼭짓점: 사분원을 반지름 가로·대각선·세로로 하나씩", "울타리에 묶인 끈: 걸려 꺾일 때마다 남은 끈으로 작은 부채꼴이 붙는다"]
    },
    pitfall: "꼭짓점마다 돈 호를 따로 더하지 말고, 각의 합이 360°라 원 한 바퀴가 된다는 것을 써요.",
    example: {
      prompt: "반지름이 3cm인 원통 3개를 세모꼴로 맞닿게 세우고 바깥을 끈으로 한 바퀴 묶었습니다. 끈의 길이는?",
      figure: figBand,
      steps: [
        { ask: "곧은 부분 하나의 길이(두 중심 사이) =", answer: "6", unit: "cm", why: "맞닿은 두 원의 중심 사이는 지름입니다.", hint: "3 × 2" },
        { ask: "곧은 부분 셋의 합 =", answer: "18", unit: "cm", why: "세 원통 사이에 곧은 부분이 셋입니다.", hint: "6 × 3" },
        { ask: "호의 합 = 원 하나의 둘레 = □π에서 □는?", answer: "6", unit: "", why: "끈이 도는 각의 합이 360°입니다. 끈 = (18 + 6π)cm입니다.", hint: "2 × 3" }
      ]
    },
    check: [["c3-rolling-circle", "concept"], ["c3-band-tie", "type"], ["c3-circle-path-area", "advanced"]]
  }],
  "1/2": [{
    id: "curved", title: "곡선 넓이 — 잘라 옮기고 빼기",
    recall: { figure: figLeaf, text: "곡선으로 둘러싸인 부분은 부채꼴·반원과 다각형을 더하고 빼서 만들어요.", ask: "한 변이 6cm인 정사각형의 사분원(반지름 6cm)의 넓이는?", options: ["9π ㎠", "36π ㎠", "6π ㎠"], answer: 0, why: "π × 6 × 6 ÷ 4 = 9π예요.", hint: "36π ÷ 4" },
    explore: [["lab", "c3-curved", "곡선 넓이 잘라 옮기기"]],
    proofs: [["g5/equal-area", "꼭짓점을 평행선 따라 옮기면 왜 넓이가 그대로일까"]],
    summary: {
      figure: figLeaf,
      terms: [["활꼴", "현과 호로 둘러싸인 도형 = 부채꼴 − 삼각형"]],
      facts: ["잎 모양 = 사분원 두 개 − 정사각형", "겹친 두 도형의 남은 두 부분의 차 = <b>두 도형의 넓이의 차</b>", "같은 모양을 잘라 옮겨 붙이면 넓이가 그대로 — 곡선 부분을 지워 다각형으로 바꾼다"]
    },
    pitfall: "잎 모양을 사분원 하나 − 삼각형으로 하면 반만 구한 거예요. 활꼴이 둘이에요.",
    example: {
      prompt: "한 변이 6cm인 정사각형의 마주 보는 두 꼭짓점을 중심으로 반지름 6cm인 사분원 두 개를 그렸습니다. 겹친 잎 모양의 넓이는?",
      figure: figLeaf,
      steps: [
        { ask: "사분원 하나의 넓이 = □π에서 □는?", answer: "9", unit: "", why: "π × 6 × 6 ÷ 4 = 9π입니다.", hint: "36 ÷ 4" },
        { ask: "사분원 둘의 합 = □π에서 □는?", answer: "18", unit: "", why: "두 사분원을 더하면 잎 모양이 두 번 세어집니다.", hint: "9 × 2" },
        { ask: "정사각형의 넓이 =", answer: "36", unit: "㎠", why: "잎 모양 = 18π − 36 ㎠입니다.", hint: "6 × 6" }
      ]
    },
    check: [["c3-curved-region", "concept"], ["c3-equal-area-shift", "type"], ["c3-curved-region", "advanced"]]
  }],
  "2/1": [{
    id: "circumcenter", title: "외심 — 세 꼭짓점에서 같은 거리",
    recall: { figure: figCircum, text: "선분의 수직이등분선 위의 점은 선분의 양 끝에서 같은 거리에 있어요.", ask: "세 변의 수직이등분선이 만나는 점 O에서 세 꼭짓점까지의 거리는?", options: ["모두 같다", "다 다르다"], answer: 0, why: "O는 세 수직이등분선 위에 함께 있어 OA = OB = OC예요.", hint: "수직이등분선" },
    explore: [["drill", "circumcenter", "외심 — 세 꼭짓점에서 같은 거리 연습"], ["lab", "compass", "컴퍼스로 그리기"]],
    proofs: [["g4/construct-perpendicular-bisector", "선분의 수직이등분선 작도하기"]],
    summary: {
      figure: figCircum,
      terms: [["외심", "세 변의 수직이등분선이 만나는 점 — 외접원의 중심"], ["외접원", "세 꼭짓점을 모두 지나는 원"]],
      facts: ["OA = OB = OC → 이등변삼각형이 셋", "∠BOC = <b>2 × ∠A</b>(예각삼각형)", "세 밑각의 합 ∠OAB + ∠OBC + ∠OCA = <b>90°</b>", "직각삼각형의 외심 = <b>빗변의 가운데 점</b>"]
    },
    pitfall: "둔각삼각형은 외심이 삼각형 밖에 있어요. 그림에서 O가 안에 있다고 미리 정하지 않아요.",
    example: {
      prompt: "점 O가 삼각형 ABC의 외심이고 ∠BAC = 55°일 때, ∠BOC와 ∠OBC를 구하세요.",
      figure: figCircum,
      steps: [
        { ask: "∠BOC = 2 × 55 =", answer: "110", unit: "°", why: "외접원에서 중심각은 원주각의 2배입니다.", hint: "두 배" },
        { ask: "OB = OC라 ∠OBC = (180 − 110) ÷ 2 =", answer: "35", unit: "°", why: "이등변삼각형 OBC의 밑각입니다.", hint: "70 ÷ 2" }
      ]
    },
    check: [["c3-circumcenter-angle", "concept"], ["c3-circumcenter-right", "type"], ["c3-circumcenter-angle", "advanced"]]
  }],
  "2/2": [{
    id: "incenter", title: "내심 — 세 변에서 같은 거리",
    recall: { figure: figIncircle, text: "각의 이등분선 위의 점은 각의 두 변에서 같은 거리에 있어요.", ask: "세 각의 이등분선이 만나는 점 I에서 세 변까지의 거리는?", options: ["모두 같다", "다 다르다"], answer: 0, why: "I는 세 이등분선 위에 함께 있어 세 변까지의 거리가 같아요.", hint: "각의 이등분선" },
    explore: [["drill", "incenter", "내심 — 세 변에서 같은 거리 연습"], ["lab", "compass", "컴퍼스로 그리기"]],
    proofs: [["g4/construct-angle-bisector", "각의 이등분선 작도하기"]],
    summary: {
      figure: figIncircle,
      terms: [["내심", "세 각의 이등분선이 만나는 점 — 내접원의 중심"], ["접선", "원과 한 점에서만 만나는 직선"]],
      facts: ["∠BIC = <b>90° + ∠A ÷ 2</b>", "넓이 = (세 변의 합) × r ÷ 2", "직각삼각형의 내접원: <b>r = (두 변의 합 − 빗변) ÷ 2</b>", "한 점에서 원에 그은 두 접선의 길이는 같다"]
    },
    pitfall: "내심은 세 꼭짓점이 아니라 세 변에서 같은 거리예요. 외심과 헷갈리지 않아요.",
    example: {
      prompt: "세 변이 6cm, 8cm, 10cm인 직각삼각형의 내접원의 반지름은?",
      figure: figIncircle,
      steps: [
        { ask: "넓이 = 6 × 8 ÷ 2 =", answer: "24", unit: "㎠", why: "직각을 낀 두 변이 밑변과 높이입니다.", hint: "48 ÷ 2" },
        { ask: "세 변의 합 =", answer: "24", unit: "cm", why: "6 + 8 + 10입니다.", hint: "더하기" },
        { ask: "24 = 24 × r ÷ 2이므로 r =", answer: "2", unit: "cm", why: "(6 + 8 − 10) ÷ 2 = 2로도 확인됩니다.", hint: "48 ÷ 24" }
      ]
    },
    check: [["c3-incenter-angle", "concept"], ["c3-incircle-radius", "type"], ["c3-tangent-length", "advanced"]]
  }],
  "2/3": [{
    id: "excenter", title: "바깥각의 이등분선 — 식으로 나타낸 각",
    recall: { figure: figExcenter, text: "삼각형의 한 바깥각은 이웃하지 않은 두 안쪽 각의 합이에요.", ask: "∠A = 50°, ∠B = 60°일 때 C에서의 바깥각은?", options: ["110°", "70°", "120°"], answer: 0, why: "50 + 60 = 110°예요.", hint: "두 안쪽 각의 합" },
    explore: [["drill", "excenter", "바깥각의 이등분선 — 식으로 나타낸 각 연습"]],
    proofs: [["g3/triangle-exterior", "삼각형의 외각은 왜 두 내각의 합일까"]],
    summary: {
      figure: figExcenter,
      terms: [["방심", "두 바깥각의 이등분선(과 나머지 각의 이등분선)이 만나는 점"]],
      facts: ["두 바깥각의 이등분선이 만나는 각 ∠BJC = <b>90° − ∠A ÷ 2</b>", "∠B의 이등분선과 ∠C의 바깥각 이등분선이 만나는 각 = <b>∠A ÷ 2</b>", "모르는 각은 ●, ○로 두고 「바깥각 = 두 안쪽 각의 합」 식을 세운다"]
    },
    pitfall: "바깥각의 반은 (180 − 안쪽 각) ÷ 2예요. 안쪽 각의 반과 헷갈리지 않아요.",
    example: {
      prompt: "삼각형 ABC에서 ∠B와 ∠C의 바깥각의 이등분선이 점 J에서 만납니다. ∠A = 70°일 때 ∠BJC는?",
      figure: figExcenter,
      steps: [
        { ask: "∠B + ∠C = 180 − 70 =", answer: "110", unit: "°", why: "세 각의 합은 180°입니다.", hint: "빼기" },
        { ask: "두 바깥각의 합 = 360 − 110 =", answer: "250", unit: "°", why: "바깥각 = 180 − 안쪽 각이 두 개입니다.", hint: "360 − 110" },
        { ask: "∠BJC = 180 − 250 ÷ 2 =", answer: "55", unit: "°", why: "삼각형 JBC의 세 각의 합입니다(90 − 70 ÷ 2 = 55).", hint: "180 − 125" }
      ]
    },
    check: C3("c3-excenter-angle")
  }],
  "3/1": [{
    id: "pythagoras", title: "피타고라스의 정리",
    recall: { figure: figTilted, text: "정사각형의 넓이는 한 변 × 한 변이에요.", ask: "한 변이 7cm인 정사각형의 넓이는?", options: ["49㎠", "14㎠", "28㎠"], answer: 0, why: "7 × 7 = 49㎠예요.", hint: "7 × 7" },
    explore: [["drill", "pythagoras", "피타고라스의 정리 연습"], ["lab", "dots", "점판 위 정사각형"]],
    proofs: [["g1/tilted-square", "점판 위 기울어진 사각형은 왜 정사각형일까"], ["c3/pythagoras-rearrange", "피타고라스의 정리는 왜 맞을까"]],
    summary: {
      figure: figTilted,
      terms: [["빗변", "직각삼각형에서 직각과 마주 보는 가장 긴 변"], ["피타고라스 수", "3·4·5, 5·12·13, 8·15·17처럼 정리에 맞는 자연수 세 개"]],
      facts: ["<b>빗변 × 빗변 = 한 변 × 한 변 + 다른 변 × 다른 변</b>", "기울어진 정사각형 = 바깥 정사각형 − 귀퉁이 직각삼각형 넷 = a × a + b × b", "비가 3 : 4 : 5인 삼각형은 직각삼각형"]
    },
    pitfall: "빗변이 아닌 변을 구할 때는 빼야 해요(빗변 × 빗변 − 아는 변 × 아는 변).",
    example: {
      prompt: "직각을 낀 두 변이 5cm, 12cm인 직각삼각형의 빗변은?",
      figure: figTilted,
      steps: [
        { ask: "5 × 5 + 12 × 12 =", answer: "169", unit: "", why: "두 변 위의 정사각형 넓이의 합입니다.", hint: "25 + 144" },
        { ask: "곱해서 169가 되는 같은 두 수 =", answer: "13", unit: "cm", why: "13 × 13 = 169입니다.", hint: "13" }
      ]
    },
    check: [["c3-pythagoras-length", "concept"], ["c3-pythagoras-squares", "type"], ["c3-pythagoras-length", "advanced"]]
  }],
  "3/2": [{
    id: "right-similar", title: "직각삼각형의 닮음 — 빗변에 내린 수선",
    recall: { figure: figRightAlt, text: "한 각을 함께 쓰고 다른 한 각이 같은 두 삼각형은 닮음이에요.", ask: "∠A = 90°이고 AD ⊥ BC일 때 △DBA와 닮음인 삼각형은?", options: ["△ABC", "△ADC만", "없다"], answer: 0, why: "∠B를 함께 쓰고 직각이 하나씩 있어 △DBA ∽ △ABC예요(△DAC도 닮음).", hint: "∠B를 함께" },
    explore: [["drill", "right-similar", "직각삼각형의 닮음 — 빗변에 내린 수선 연습"]],
    proofs: [["g5/similar-area", "닮음비가 2배면 넓이는 왜 4배일까"]],
    summary: {
      figure: figRightAlt,
      terms: [["수선의 발", "한 점에서 직선에 수직으로 내린 선이 직선과 만나는 점"]],
      facts: ["△ABC ∽ △DBA ∽ △DAC", "AD = AB × AC ÷ BC(넓이를 두 가지로 세기)", "AB × AB = BD × BC, AD × AD = BD × DC"]
    },
    pitfall: "닮음인 삼각형의 대응변은 같은 각과 마주 보는 변끼리 짝지어요.",
    example: {
      prompt: "∠A = 90°인 직각삼각형 ABC에서 AB = 15cm, AC = 20cm일 때, A에서 BC에 내린 수선 AD는?",
      figure: figRightAlt,
      steps: [
        { ask: "빗변 BC =", answer: "25", unit: "cm", why: "15 × 15 + 20 × 20 = 625 = 25 × 25입니다.", hint: "피타고라스" },
        { ask: "넓이 = 15 × 20 ÷ 2 =", answer: "150", unit: "㎠", why: "직각을 낀 두 변으로 셉니다.", hint: "300 ÷ 2" },
        { ask: "25 × AD ÷ 2 = 150이므로 AD =", answer: "12", unit: "cm", why: "같은 넓이를 빗변과 수선으로 셉니다.", hint: "300 ÷ 25" }
      ]
    },
    check: [["c3-right-altitude", "concept"], ["c3-right-altitude", "type"], ["c3-pythagoras-length", "advanced"]]
  }],
  "3/3": [{
    id: "lune", title: "히포크라테스의 초승달",
    recall: { figure: figLune, text: "반원의 넓이는 π × 반지름 × 반지름 ÷ 2예요.", ask: "지름이 6cm인 반원의 넓이는?", options: ["4.5π ㎠", "9π ㎠", "18π ㎠"], answer: 0, why: "반지름 3cm, π × 3 × 3 ÷ 2 = 4.5π예요.", hint: "반지름은 3" },
    explore: [["drill", "lune", "히포크라테스의 초승달 연습"]],
    proofs: [],
    summary: {
      figure: figLune,
      terms: [["초승달 모양", "작은 반원에서 큰 반원과 겹친 부분을 뺀 모양"]],
      facts: ["피타고라스를 반원 넓이로: <b>두 변 위의 반원의 합 = 빗변 위의 반원</b>", "그림 전체 = 두 작은 반원 + 삼각형 = 큰 반원 + 두 초승달", "그래서 <b>두 초승달의 합 = 직각삼각형의 넓이</b>(π가 사라진다)"]
    },
    pitfall: "초승달을 반원에서 바로 빼려 하면 π가 남아 막혀요. 전체를 두 가지로 세어 비교해요.",
    example: {
      prompt: "∠A = 90°인 직각삼각형 ABC(AB = 6cm, AC = 8cm)의 세 변을 지름으로 반원을 그렸을 때 두 초승달의 넓이의 합은?",
      figure: figLune,
      steps: [
        { ask: "두 작은 반원의 합 − 큰 반원 =", answer: "0", unit: "㎠", why: "6 × 6 + 8 × 8 = 10 × 10이라 두 반원의 합과 큰 반원이 같습니다.", hint: "피타고라스" },
        { ask: "그래서 두 초승달 = 삼각형 = 6 × 8 ÷ 2 =", answer: "24", unit: "㎠", why: "전체를 두 가지로 셀 때 남는 것은 삼각형입니다.", hint: "48 ÷ 2" }
      ]
    },
    check: C3("c3-hippocrates-lune")
  }]
};
