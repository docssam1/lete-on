// 3과정 G3 「정다면체와 피타고라스의 정리」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 「따져 보기」는 2과정 그림 논증을 「권/논증」 꼴로 빌려 쓴다.
import { svg, text, line, poly, circle, dot, at, P, regular, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const LIGHT = "#9aa8a0";
const dash = { color: LIGHT, width: 1.4, dash: "4 4" };
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const half = (cx, cy, rx, ry, front, o = {}) => `<path d="M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 ${front ? 0 : 1} ${cx + rx} ${cy}" fill="none" stroke="${o.color || INK}" stroke-width="${o.width || 2.2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const ell = (cx, cy, rx, ry, fill = "#fff") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="2.2"/>`;

// ── 그림 ──
// 직육면체(비스듬히): 앞면 왼쪽 아래 o, 가로 w, 높이 h, 깊이 d(오른쪽 위로)
const boxAt = (o, w, h, d, { fill = SOFT, label = [] } = {}) => {
  const dx = d * 0.6, dy = -d * 0.45;
  const A = o, B = P(o.x + w, o.y), F = P(o.x + w, o.y - h), E = P(o.x, o.y - h), C = P(B.x + dx, B.y + dy), G = P(F.x + dx, F.y + dy), H = P(E.x + dx, E.y + dy), D = P(A.x + dx, A.y + dy);
  return poly([A, B, F, E], { fill }) + poly([B, C, G, F], { fill: "#fff" }) + poly([E, F, G, H], { fill: "#fff" }) + line(D, A, dash) + line(D, C, dash) + line(D, H, dash)
    + label.map(([t, p, dxx = 0, dyy = 0]) => text({ A, B, C, D, E, F, G, H }[p].x + dxx, { A, B, C, D, E, F, G, H }[p].y + dyy, t, { size: 13 })).join("");
};
const cylAt = (c, rx, hp, fill = SOFT) => { const ry = rx * 0.3, t = c.y - hp; return `<path d="M ${c.x - rx} ${c.y} L ${c.x - rx} ${t} L ${c.x + rx} ${t} L ${c.x + rx} ${c.y} A ${rx} ${ry} 0 0 1 ${c.x - rx} ${c.y} Z" fill="${fill}"/>` + half(c.x, c.y, rx, ry, false, dash) + half(c.x, c.y, rx, ry, true) + line(P(c.x - rx, c.y), P(c.x - rx, t)) + line(P(c.x + rx, c.y), P(c.x + rx, t)) + ell(c.x, t, rx, ry); };
const coneAt = (c, rx, hp, fill = SOFT) => { const ry = rx * 0.3, a = P(c.x, c.y - hp); return `<path d="M ${c.x - rx} ${c.y} L ${a.x} ${a.y} L ${c.x + rx} ${c.y} A ${rx} ${ry} 0 0 1 ${c.x - rx} ${c.y} Z" fill="${fill}"/>` + half(c.x, c.y, rx, ry, false, dash) + half(c.x, c.y, rx, ry, true) + line(P(c.x - rx, c.y), a) + line(P(c.x + rx, c.y), a); };
const sphereAt = (c, r, fill = SOFT) => circle(c, r, { fill }) + half(c.x, c.y, r, r * 0.3, false, dash) + half(c.x, c.y, r, r * 0.3, true, { width: 1.6 });

const figPrismFamily = () => {
  const hexBase = (cx, cy, rx, ry, k = 1) => Array.from({ length: 6 }, (_, i) => { const t = Math.PI / 2 + Math.PI / 6 + i * Math.PI / 3; return P(cx + rx * k * Math.cos(t), cy + ry * k * Math.sin(t)); });
  const solid = (cx, kind) => {
    const b = hexBase(cx, 150, 34, 11), tp = kind === "frustum" ? hexBase(cx, 70, 34, 11, 0.55) : hexBase(cx, 70, 34, 11);
    const back = (p) => p.y < 149;
    let out = b.map((p, i) => line(p, b[(i + 1) % 6], back(p) && back(b[(i + 1) % 6]) ? dash : {})).join("");
    if (kind === "pyramid") out += b.map((p) => line(p, P(cx, 62), back(p) && Math.abs(p.x - cx) < 30 ? dash : {})).join("");
    else out += tp.map((p, i) => line(p, tp[(i + 1) % 6])).join("") + b.map((p, i) => line(p, tp[i], back(p) && Math.abs(p.x - cx) < 30 ? dash : {})).join("");
    return out + text(cx, 185, { prism: "육각기둥", pyramid: "육각뿔", frustum: "육각뿔대" }[kind], { size: 13, color: GREEN });
  };
  return svg(300, 195, solid(55, "prism") + solid(150, "pyramid") + solid(245, "frustum"), "각기둥 · 각뿔 · 각뿔대");
};
const figRegularFaces = () => {
  const items = [["정삼각형", 3, ["3개 → 정사면체", "4개 → 정팔면체", "5개 → 정이십면체"]], ["정사각형", 4, ["3개 → 정육면체"]], ["정오각형", 5, ["3개 → 정십이면체"]]];
  return svg(320, 190, items.map(([n, k, lines], i) => { const c = P(55 + i * 105, 55); return poly(regular(c, 30, k, k === 4 ? 45 : 90), { fill: YELLOW }) + text(c.x, 100, n, { size: 13, weight: 700 }) + lines.map((t, j) => text(c.x, 124 + j * 20, t, { size: 12, color: GREEN })).join(""); }).join(""), "한 꼭짓점에 모이는 면");
};
const figCuboct = () => { const o = P(60, 160); return svg(260, 190, boxAt(o, 110, 110, 90, { fill: "#fff" }) + poly([P(o.x + 55, o.y - 110), P(o.x, o.y - 55), P(o.x + 27, o.y - 130)], { fill: YELLOW, color: MARK }) + text(150, 182, "세 모서리의 가운데 점으로 귀퉁이를 자름", { size: 12, color: MARK }), "꼭짓점 자르기"); };
const figRevolve = () => {
  const ax = 60;
  return svg(300, 190, line(P(ax, 15), P(ax, 175), { color: MARK, width: 1.6, dash: "8 4 2 4" }) + text(ax - 12, 22, "ℓ", { size: 15, color: MARK }) + poly([P(ax, 150), P(ax + 50, 150), P(ax, 50)], { fill: YELLOW })
    + `<path d="M ${ax + 66} 100 L ${ax + 96} 100" stroke="${LIGHT}" stroke-width="2.4" marker-end=""/>` + text(ax + 82, 88, "1회전", { size: 12, color: LIGHT })
    + coneAt(P(215, 150), 50, 100) + line(P(215, 45), P(215, 160), dash) + text(215, 182, "원뿔", { size: 13, color: GREEN }), "회전체");
};
const figBoxNet = () => {
  const s = 26, o = P(30, 40), R = (x, y, w, h, f = "#fff") => poly([P(o.x + x * s, o.y + y * s), P(o.x + (x + w) * s, o.y + y * s), P(o.x + (x + w) * s, o.y + (y + h) * s), P(o.x + x * s, o.y + (y + h) * s)], { fill: f });
  return svg(300, 190, R(2, 0, 3, 2, YELLOW) + R(0, 2, 2, 2) + R(2, 2, 3, 2, SOFT) + R(5, 2, 2, 2) + R(7, 2, 3, 2, SOFT) + R(2, 4, 3, 2, YELLOW) + text(150, 178, "옆면을 이으면 가로 = 밑면의 둘레", { size: 12, color: GREEN }), "직육면체의 전개도");
};
const figCylNet = () => svg(300, 190, circle(P(70, 40), 24, { fill: YELLOW }) + circle(P(70, 150), 24, { fill: YELLOW }) + poly([P(110, 64), P(270, 64), P(270, 126), P(110, 126)], { fill: SOFT }) + text(190, 56, "가로 = 2 × π × r", { size: 12, color: GREEN }) + text(285, 95, "h", { size: 14, color: GREEN }) + text(70, 40, "r", { size: 13 }), "원기둥의 전개도");
const figWater = () => svg(300, 190, boxAt(P(30, 160), 90, 110, 50, { fill: "#fff" }) + poly([P(30, 160), P(120, 160), P(120, 120), P(30, 120)], { fill: "rgba(120,170,220,.35)", color: "#5b8fc4" }) + text(150, 182, "물의 부피 = 밑넓이 × 물의 높이", { size: 12, color: GREEN }) + cylAt(P(230, 160), 40, 70, "rgba(120,170,220,.25)"), "물의 높이");
const figConeNet = () => {
  const o = P(80, 150), l = 110, a1 = 60, a2 = 150;
  const p1 = at(o, l, a1), p2 = at(o, l, a2);
  return svg(300, 195, `<path d="M ${o.x} ${o.y} L ${p1.x} ${p1.y} A ${l} ${l} 0 0 0 ${p2.x} ${p2.y} Z" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>` + text(o.x + 30, o.y - 40, "모선 l", { size: 12, color: GREEN }) + circle(P(240, 120), 34, { fill: YELLOW }) + text(240, 120, "r", { size: 14 }) + text(150, 186, "호의 길이 = 밑면의 둘레 2 × π × r", { size: 12, color: GREEN }), "원뿔의 전개도");
};
const figSphere = () => svg(260, 180, sphereAt(P(80, 90), 60) + line(P(80, 90), P(140, 90), { color: GREEN }) + dot(P(80, 90)) + text(110, 80, "r", { size: 14, color: GREEN }) + [0, 1, 2, 3].map((k) => circle(P(178 + (k % 2) * 44, 60 + Math.floor(k / 2) * 44), 20, { fill: YELLOW })).join("") + text(200, 160, "원 4개의 넓이", { size: 12, color: GREEN }), "구의 겉넓이");
const figTomb = () => svg(260, 200, cylAt(P(130, 180), 70, 150, "#fff") + sphereAt(P(130, 105), 68, "rgba(232,197,88,.35)") + coneAt(P(130, 180), 70, 150, "rgba(47,107,82,.12)") + text(130, 196, "원기둥 : 구 : 원뿔 = 3 : 2 : 1", { size: 12, color: GREEN }), "아르키메데스의 묘비");
const figSimCones = () => svg(300, 190, coneAt(P(70, 160), 30, 60) + coneAt(P(200, 160), 60, 120) + text(70, 182, "1", { size: 14, weight: 700 }) + text(200, 182, "2", { size: 14, weight: 700 }) + text(150, 30, "넓이 1 : 4 · 부피 1 : 8", { size: 13, color: GREEN }), "닮은 두 원뿔");
const figGridSquare = () => { const o = P(30, 20), k = 28, S = (x, y) => P(o.x + x * k, o.y + y * k); let g = ""; for (let i = 0; i <= 5; i += 1) g += line(S(i, 0), S(i, 5), { color: "#d7e1db", width: 1 }) + line(S(0, i), S(5, i), { color: "#d7e1db", width: 1 }); return svg(220, 190, g + poly([S(2, 0), S(5, 2), S(3, 5), S(0, 3)], { fill: YELLOW }) + text(180, 178, "넓이 13 → 한 변 √13", { size: 12, color: GREEN }), "모눈 위의 정사각형"); };
const figSpecial = () => {
  const A = P(40, 40), B = P(40, 160), C = P(40 + 120 * Math.sqrt(3) / 1.4, 160);
  const D = P(200, 70), E = P(200, 160), F = P(290, 160);
  return svg(310, 190, poly([A, B, C], { fill: SOFT }) + text(28, 100, "1", { size: 14 }) + text(110, 176, "√3", { size: 14 }) + text(125, 92, "2", { size: 14 }) + text(C.x - 30, 150, "30°", { size: 12, color: MARK })
    + poly([D, E, F], { fill: YELLOW }) + text(190, 118, "1", { size: 14 }) + text(245, 176, "1", { size: 14 }) + text(258, 106, "√2", { size: 14 }) + text(F.x - 26, 150, "45°", { size: 12, color: MARK }), "특수한 직각삼각형");
};
const figPath = () => svg(300, 190, boxAt(P(30, 160), 80, 70, 60, { fill: "#fff" }) + line(P(30, 160), P(146, 63), { color: MARK, width: 2.6 }) + dot(P(30, 160), 4, MARK) + dot(P(146, 63), 4, MARK)
  + poly([P(180, 160), P(290, 160), P(290, 90), P(180, 90)], { fill: SOFT }) + line(P(235, 160), P(235, 90), dash) + line(P(180, 160), P(290, 90), { color: MARK, width: 2.6 }) + text(235, 180, "펼치면 곧은 선", { size: 12, color: GREEN }), "겉면의 가장 짧은 길");

export const PACKS = {
  "0/1": [{
    id: "polyhedron", title: "다면체 — 꼭짓점 − 모서리 + 면 = 2",
    recall: { figure: figPrismFamily, text: "각기둥은 밑면이 2개, 각뿔은 밑면이 1개이고 꼭대기에 꼭짓점이 하나 있어요.", ask: "오각기둥의 옆면은 몇 개인가요?", options: ["5개", "7개", "10개"], answer: 0, why: "밑면의 변마다 옆면이 하나라 5개예요.", hint: "밑면의 변의 수" },
    explore: [["lab", "c3-polyhedron", "다면체 세어 보기"]],
    proofs: [["g3/cube-net-opposite", "정육면체 전개도에서 마주 보는 면 찾기"]],
    summary: {
      figure: figPrismFamily,
      terms: [["다면체", "다각형인 면으로만 둘러싸인 입체도형(면의 수로 사면체·오면체 …)"], ["모서리 · 꼭짓점", "면과 면이 만나는 선분 · 모서리끼리 만나는 점"]],
      facts: ["밑면의 변이 □개: 각기둥·각뿔대는 꼭짓점 <b>2 × □</b>, 모서리 <b>3 × □</b>, 면 <b>□ + 2</b>", "각뿔은 꼭짓점 □ + 1, 모서리 2 × □, 면 □ + 1", "어느 다면체나 <b>꼭짓점 − 모서리 + 면 = 2</b>(오일러의 공식)", "□각형의 대각선은 □ × (□ − 3) ÷ 2개"]
    },
    pitfall: "각뿔대는 각뿔처럼 보여도 밑면이 2개라 수가 각기둥과 같아요.",
    example: {
      prompt: "어떤 각기둥의 모서리와 꼭짓점의 수를 더하면 40입니다. 이 각기둥의 면은 몇 개인가요?",
      figure: figPrismFamily,
      steps: [
        { ask: "밑면의 변을 □개라 하면 3 × □ + 2 × □ = 5 × □ = 40, □ =", answer: "8", unit: "", why: "모서리 3 × □, 꼭짓점 2 × □입니다.", hint: "40 ÷ 5" },
        { ask: "면의 수 = 8 + 2 =", answer: "10", unit: "개", why: "옆면 8개 + 밑면 2개 — 팔각기둥입니다.", hint: "옆면 + 밑면" },
        { ask: "확인: 꼭짓점 16 − 모서리 24 + 면 10 =", answer: "2", unit: "", why: "오일러의 공식이 맞습니다.", hint: "16 − 24 + 10" }
      ]
    },
    check: C3("c3-polyhedron-count")
  }],
  "0/2": [{
    id: "regular-polyhedron", title: "정다면체는 왜 다섯 가지뿐일까 — 쌍대와 축구공",
    recall: { figure: figRegularFaces, text: "정다면체는 모든 면이 합동인 정다각형이고, 꼭짓점마다 모인 면의 수가 같아요.", ask: "정육면체의 면은 어떤 모양인가요?", options: ["정사각형", "정삼각형", "정오각형"], answer: 0, why: "정사각형 6개로 둘러싸여요.", hint: "주사위 모양" },
    explore: [["drill", "regular-polyhedron", "정다면체는 왜 다섯 가지뿐일까 — 쌍대와 축구공 연습"]],
    proofs: [["g1/regular-interior", "정다각형의 한 내각은 얼마일까"]],
    summary: {
      figure: figRegularFaces,
      terms: [["정다면체", "면이 모두 합동인 정다각형이고 꼭짓점마다 모인 면의 수가 같은 다면체"], ["쌍대", "면의 가운데 점을 이어 생기는 정다면체 — 면과 꼭짓점의 수가 서로 바뀜"]],
      facts: ["한 꼭짓점에 모인 면의 각의 합은 <b>360°보다 작아야</b> 입체가 된다 — 그래서 다섯 가지뿐", "정사면체(4·6·4) · 정육면체(6·12·8) · 정팔면체(8·12·6) · 정십이면체(12·30·20) · 정이십면체(20·30·12) — 면·모서리·꼭짓점", "정육면체 ↔ 정팔면체, 정십이면체 ↔ 정이십면체 쌍대, 정사면체는 자기 자신", "모서리를 3등분하는 점으로 꼭짓점을 깎으면 면 = 처음 면 + 처음 꼭짓점 — 정이십면체를 깎으면 축구공(32면)"]
    },
    pitfall: "모서리 수는 (면의 변의 수) × (면의 수) ÷ 2 — 모서리 하나를 두 면이 함께 쓰니 2로 나눠요.",
    example: {
      prompt: "정이십면체의 모든 꼭짓점을 모서리의 3등분점으로 깎아 축구공을 만듭니다. 오각형과 육각형 면은 각각 몇 개인가요?",
      figure: figRegularFaces,
      steps: [
        { ask: "정이십면체의 꼭짓점 = 3 × 20 ÷ 5 =", answer: "12", unit: "개", why: "삼각형 20개의 꼭짓점 60개를, 꼭짓점마다 5개씩 나눠 씁니다.", hint: "60 ÷ 5" },
        { ask: "깎은 자리마다 생기는 오각형 면 =", answer: "12", unit: "개", why: "꼭짓점 하나에 5개의 면이 모여 있어 그 자리가 오각형이 됩니다.", hint: "꼭짓점의 수" },
        { ask: "처음 삼각형 면이 귀퉁이가 잘려 된 육각형 면 =", answer: "20", unit: "개", why: "모두 32개의 면 — 축구공의 검은 조각 12개, 흰 조각 20개입니다.", hint: "처음 면의 수" }
      ]
    },
    check: [["c3-regular-polyhedron", "concept"], ["c3-truncate-count", "type"], ["c3-cross-section", "advanced"]]
  }],
  "0/3": [{
    id: "revolution", title: "회전체와 단면",
    recall: { figure: figRevolve, text: "평면도형을 한 직선을 축으로 한 바퀴 돌리면 입체도형이 생겨요.", ask: "직사각형을 한 변을 축으로 돌리면?", options: ["원기둥", "원뿔", "구"], answer: 0, why: "축에서 떨어진 변이 원을 그리며 원기둥이 돼요.", hint: "깡통 모양" },
    explore: [["lab", "c3-revolution", "돌리고 잘라 보는 회전체"]],
    proofs: [],
    summary: {
      figure: figRevolve,
      terms: [["회전체", "평면도형을 한 직선(회전축)을 축으로 1회전시켜 생긴 입체"], ["모선", "원기둥·원뿔에서 옆면을 만드는 선분"]],
      facts: ["직사각형 → 원기둥, 직각삼각형 → 원뿔, 사다리꼴 → 원뿔대, 반원 → 구", "회전축에 <b>수직</b>으로 자른 단면은 늘 <b>원</b>", "회전축을 <b>품게</b> 자른 단면은 돌린 도형을 축에 대고 양쪽으로 붙인 모양 — 넓이는 돌린 도형의 2배", "축에서 떨어진 도형을 돌리면 가운데가 빈 회전체"]
    },
    pitfall: "축을 품은 단면은 도형 하나가 아니라 축의 양쪽 — 넓이를 두 배 하는 것을 잊지 않아요.",
    example: {
      prompt: "밑변 4cm, 높이 6cm인 직각삼각형을 높이인 변을 축으로 1회전시켰습니다. 회전축을 품은 평면으로 자른 단면의 넓이는?",
      figure: figRevolve,
      steps: [
        { ask: "단면은 밑변이 4 × 2 = □cm인 이등변삼각형, □는?", answer: "8", unit: "cm", why: "축 양쪽으로 삼각형이 하나씩 붙습니다.", hint: "4 × 2" },
        { ask: "단면의 넓이 = 8 × 6 ÷ 2 =", answer: "24", unit: "㎠", why: "돌린 삼각형 넓이 12㎠의 2배입니다.", hint: "48 ÷ 2" }
      ]
    },
    check: [["c3-revolution-solid", "concept"], ["c3-cross-section", "type"], ["c3-revolution-solid", "advanced"]]
  }],
  "1/1": [{
    id: "prism-surface", title: "기둥의 겉넓이 — 펼쳐 보면 직사각형",
    recall: { figure: figBoxNet, text: "직육면체를 펼치면 직사각형 6개가 나와요.", ask: "한 모서리 2cm인 정육면체의 겉넓이는?", options: ["24㎠", "8㎠", "12㎠"], answer: 0, why: "2 × 2 × 6 = 24㎠예요.", hint: "면 6개" },
    explore: [["drill", "prism-surface", "기둥의 겉넓이 — 펼쳐 보면 직사각형 연습"]],
    proofs: [["g3/cube-net-opposite", "정육면체 전개도에서 마주 보는 면 찾기"]],
    summary: {
      figure: figCylNet,
      terms: [["겉넓이", "입체도형의 겉면 전체의 넓이"], ["옆넓이", "밑면을 뺀 옆면의 넓이"]],
      facts: ["기둥의 겉넓이 = <b>밑넓이 × 2 + 옆넓이</b>", "옆넓이 = <b>(밑면의 둘레) × 높이</b> — 옆면을 펼치면 직사각형", "원기둥: 2 × π × r × r + 2 × π × r × h", "덧붙이거나 뚫은 입체는 가려진 면을 빼고 새로 드러난 면을 더한다"]
    },
    pitfall: "위에 붙인 정육면체가 가린 넓이는 그 윗면이 다시 채워요 — 늘어난 것은 옆면뿐이에요.",
    example: {
      prompt: "밑면의 반지름이 3cm, 높이가 5cm인 원기둥의 겉넓이를 구하세요.",
      figure: figCylNet,
      steps: [
        { ask: "밑넓이 2개 = π × 3 × 3 × 2 = □π, □는?", answer: "18", unit: "", why: "원 두 개입니다.", hint: "9 × 2" },
        { ask: "옆넓이 = (2 × π × 3) × 5 = □π, □는?", answer: "30", unit: "", why: "옆면의 가로는 밑면의 둘레 6π입니다.", hint: "6 × 5" },
        { ask: "겉넓이 = 18π + 30π = □π, □는?", answer: "48", unit: "", why: "48π㎠입니다.", hint: "18 + 30" }
      ]
    },
    check: C3("c3-prism-surface")
  }],
  "1/2": [{
    id: "prism-volume", title: "기둥의 부피와 물의 높이",
    recall: { figure: figWater, text: "직육면체의 부피는 가로 × 세로 × 높이예요.", ask: "가로 3, 세로 4, 높이 5cm인 직육면체의 부피는?", options: ["60㎤", "12㎤", "47㎤"], answer: 0, why: "3 × 4 × 5 = 60㎤예요.", hint: "세 수를 곱함" },
    explore: [["drill", "prism-volume", "기둥의 부피와 물의 높이 연습"]],
    proofs: [],
    summary: {
      figure: figWater,
      terms: [["부피", "입체도형이 차지하는 공간의 크기(1㎤ = 한 모서리 1cm인 정육면체)"]],
      facts: ["기둥의 부피 = <b>밑넓이 × 높이</b>(원기둥: π × r × r × h)", "구멍 뚫린 기둥은 밑넓이에서 구멍을 뺀 뒤 높이를 곱한다", "비스듬히 자른 원기둥 = 똑같은 것을 거꾸로 붙인 원기둥의 반", "물을 옮겨 부어도 부피는 그대로 — <b>높이 = 부피 ÷ 새 밑넓이</b>, 잠긴 돌의 부피만큼 물이 올라간다"]
    },
    pitfall: "원기둥끼리 물을 옮길 때 π는 나누면 없어져요 — 반지름의 제곱만 비교해요.",
    example: {
      prompt: "밑면이 가로 20cm, 세로 15cm인 수조에 돌을 넣었더니 물이 4cm 올라갔습니다. 돌의 부피는?",
      figure: figWater,
      steps: [
        { ask: "수조의 밑넓이 = 20 × 15 =", answer: "300", unit: "㎠", why: "물이 올라간 부분은 이 밑넓이의 직육면체입니다.", hint: "가로 × 세로" },
        { ask: "돌의 부피 = 300 × 4 =", answer: "1200", unit: "㎤", why: "올라간 물의 부피가 돌이 차지한 부피입니다.", hint: "밑넓이 × 올라간 높이" }
      ]
    },
    check: [["c3-prism-volume", "concept"], ["c3-water-level", "type"], ["c3-water-level", "advanced"]]
  }],
  "2/1": [{
    id: "cone-surface", title: "원뿔의 겉넓이 — 부채꼴로 펼치기",
    recall: { figure: figConeNet, text: "부채꼴의 넓이는 원의 넓이에 (중심각)/360을 곱해요.", ask: "반지름 6cm, 중심각 90°인 부채꼴의 넓이는?", options: ["9π㎠", "36π㎠", "18π㎠"], answer: 0, why: "36π의 1/4이에요.", hint: "π × 6 × 6 ÷ 4" },
    explore: [["drill", "cone-surface", "원뿔의 겉넓이 — 부채꼴로 펼치기 연습"]],
    proofs: [],
    summary: {
      figure: figConeNet,
      terms: [["모선", "원뿔의 꼭짓점과 밑면 둘레의 한 점을 잇는 선분"], ["원뿔대", "원뿔을 밑면과 평행하게 잘라 꼭대기를 떼어 낸 입체"]],
      facts: ["옆면을 펼치면 반지름이 <b>모선</b>인 부채꼴, 호의 길이 = 밑면의 둘레", "중심각 = <b>360 × r ÷ l</b>", "옆넓이 = <b>π × l × r</b>, 겉넓이 = π × r × r + π × l × r", "원뿔대의 옆넓이 = 큰 원뿔의 옆넓이 − 작은 원뿔의 옆넓이"]
    },
    pitfall: "높이와 모선을 헷갈리지 않아요 — 옆넓이에는 모선이 들어가요.",
    example: {
      prompt: "밑면의 반지름이 4cm, 모선이 12cm인 원뿔의 전개도에서 부채꼴의 중심각과 겉넓이를 구하세요.",
      figure: figConeNet,
      steps: [
        { ask: "중심각 = 360 × 4 ÷ 12 =", answer: "120", unit: "°", why: "호의 길이가 밑면의 둘레가 되는 각입니다.", hint: "360 ÷ 3" },
        { ask: "옆넓이 = π × 12 × 4 = □π, □는?", answer: "48", unit: "", why: "반지름 12인 원의 1/3 = 144π ÷ 3입니다.", hint: "12 × 4" },
        { ask: "겉넓이 = 16π + 48π = □π, □는?", answer: "64", unit: "", why: "밑넓이 π × 4 × 4 = 16π를 더합니다.", hint: "16 + 48" }
      ]
    },
    check: C3("c3-cone-surface")
  }],
  "2/2": [{
    id: "sphere", title: "구의 겉넓이 — 원 네 개",
    recall: { figure: figSphere, text: "반지름이 r인 원의 넓이는 π × r × r이에요.", ask: "반지름 3cm인 원의 넓이는?", options: ["9π㎠", "6π㎠", "3π㎠"], answer: 0, why: "π × 3 × 3 = 9π㎠예요.", hint: "π × r × r" },
    explore: [["drill", "sphere", "구의 겉넓이 — 원 네 개 연습"]],
    proofs: [],
    summary: {
      figure: figSphere,
      terms: [["구", "한 점(중심)에서 거리가 같은 점들로 된 공 모양 — 반원을 지름을 축으로 돌린 회전체"]],
      facts: ["구의 겉넓이 = <b>4 × π × r × r</b> — 같은 반지름의 원 4개", "구의 부피 = <b>4/3 × π × r × r × r</b>", "반구의 겉넓이 = 둥근 면 2 × π × r × r + 자른 면 π × r × r", "여러 입체를 붙이면 맞붙은 면은 겉넓이에 넣지 않는다"]
    },
    pitfall: "반구의 겉넓이를 구할 때 잘린 평면(원)을 빠뜨리기 쉬워요.",
    example: {
      prompt: "반지름이 6cm인 반구의 겉넓이와 부피를 구하세요.",
      figure: figSphere,
      steps: [
        { ask: "둥근 면 = 4 × π × 6 × 6 ÷ 2 = □π, □는?", answer: "72", unit: "", why: "구 겉넓이 144π의 반입니다.", hint: "144 ÷ 2" },
        { ask: "겉넓이 = 72π + 36π = □π, □는?", answer: "108", unit: "", why: "잘린 원 π × 6 × 6 = 36π를 더합니다.", hint: "72 + 36" },
        { ask: "부피 = 4/3 × π × 216 ÷ 2 = □π, □는?", answer: "144", unit: "", why: "구의 부피 288π의 반입니다.", hint: "288 ÷ 2" }
      ]
    },
    check: [["c3-sphere-measure", "concept"], ["c3-sphere-measure", "type"], ["c3-cone-surface", "advanced"]]
  }],
  "2/3": [{
    id: "pyramid-volume", title: "뿔의 부피와 아르키메데스의 묘비",
    recall: { figure: figTomb, text: "기둥의 부피는 밑넓이 × 높이예요.", ask: "밑면의 반지름 3cm, 높이 4cm인 원기둥의 부피는?", options: ["36π㎤", "12π㎤", "24π㎤"], answer: 0, why: "π × 3 × 3 × 4 = 36π㎤예요.", hint: "밑넓이 × 높이" },
    explore: [["drill", "pyramid-volume", "뿔의 부피와 아르키메데스의 묘비 연습"]],
    proofs: [],
    summary: {
      figure: figTomb,
      terms: [["뿔", "각뿔·원뿔 — 밑면 하나와 꼭짓점 하나"]],
      facts: ["뿔의 부피 = <b>밑넓이 × 높이 ÷ 3</b> — 밑면·높이가 같은 기둥의 1/3", "정육면체 귀퉁이의 삼각뿔 = 정육면체의 1/6", "원뿔대 = 큰 원뿔 − 작은 원뿔", "구가 꼭 맞게 들어가는 원기둥 : 구 : 원뿔 = <b>3 : 2 : 1</b>, 구의 겉넓이 = 원기둥의 옆넓이"]
    },
    pitfall: "÷ 3을 빠뜨리면 기둥의 부피가 돼요.",
    example: {
      prompt: "반지름이 3cm인 구가 꼭 맞게 들어가는 원기둥이 있습니다. 원기둥, 구, 원뿔(원기둥과 밑면·높이가 같음)의 부피는?",
      figure: figTomb,
      steps: [
        { ask: "원기둥 = π × 3 × 3 × 6 = □π, □는?", answer: "54", unit: "", why: "높이는 구의 지름 6cm입니다.", hint: "9 × 6" },
        { ask: "원뿔 = 54π ÷ 3 = □π, □는?", answer: "18", unit: "", why: "뿔은 기둥의 1/3입니다.", hint: "54 ÷ 3" },
        { ask: "구 = 4/3 × π × 27 = □π, □는?", answer: "36", unit: "", why: "54 : 36 : 18 = 3 : 2 : 1입니다.", hint: "4 × 9" }
      ]
    },
    check: [["c3-pyramid-volume", "concept"], ["c3-archimedes-ratio", "type"], ["c3-pyramid-volume", "advanced"]]
  }],
  "2/4": [{
    id: "solid-similarity", title: "입체도형의 닮음 — 넓이는 제곱, 부피는 세제곱",
    recall: { figure: figSimCones, text: "닮은 두 평면도형의 길이의 비가 1 : 2이면 넓이의 비는 1 : 4예요.", ask: "길이의 비가 1 : 3이면 넓이의 비는?", options: ["1 : 9", "1 : 3", "1 : 6"], answer: 0, why: "3 × 3 = 9예요.", hint: "제곱" },
    explore: [["drill", "solid-similarity", "입체도형의 닮음 — 넓이는 제곱, 부피는 세제곱 연습"]],
    proofs: [["g5/similar-area", "닮은 도형의 넓이의 비"]],
    summary: {
      figure: figSimCones,
      terms: [["닮음비", "닮은 두 입체도형에서 대응하는 길이의 비"]],
      facts: ["닮음비가 m : n이면 겉넓이의 비는 <b>m × m : n × n</b>", "부피의 비는 <b>m × m × m : n × n × n</b>", "원뿔을 높이 3등분 평면으로 자르면 꼭짓점부터 원뿔의 부피가 1 : 8 : 27, 조각은 1 : 7 : 19", "페인트(겉넓이)와 물·재료(부피)는 다른 비로 늘어난다"]
    },
    pitfall: "부피의 비가 8 : 27이면 길이의 비는 2 : 3 — 세제곱을 거꾸로 풀어요.",
    example: {
      prompt: "부피가 16㎤인 원뿔 모양 그릇(꼭짓점이 아래)에 높이의 1/2까지 물을 부었습니다. 물의 부피는?",
      figure: figSimCones,
      steps: [
        { ask: "물이 이루는 원뿔과 그릇의 닮음비 = 1 : □, □는?", answer: "2", unit: "", why: "높이가 반입니다.", hint: "1/2" },
        { ask: "부피의 비 = 1 : □, □는?", answer: "8", unit: "", why: "2 × 2 × 2 = 8입니다.", hint: "세제곱" },
        { ask: "물의 부피 = 16 ÷ 8 =", answer: "2", unit: "㎤", why: "반만큼 채운 것 같아도 부피는 1/8입니다.", hint: "16 ÷ 8" }
      ]
    },
    check: C3("c3-solid-similarity")
  }],
  "3/1": [{
    id: "square-root", title: "넓이로 찾은 길이 — 제곱근",
    recall: { figure: figGridSquare, text: "넓이가 9인 정사각형의 한 변은 3이에요(3 × 3 = 9).", ask: "넓이가 49인 정사각형의 한 변은?", options: ["7", "49", "24.5"], answer: 0, why: "7 × 7 = 49예요.", hint: "제곱해 49" },
    explore: [["drill", "square-root", "넓이로 찾은 길이 — 제곱근 연습"]],
    proofs: [["g1/tilted-square", "점판 위 기울어진 정사각형"]],
    summary: {
      figure: figGridSquare,
      terms: [["제곱근(√)", "제곱해 a가 되는 양수를 √a라 씀"], ["무리수", "√2처럼 분수로 나타낼 수 없는 수"]],
      facts: ["넓이가 S인 정사각형의 한 변 = <b>√S</b>", "모눈 위 기울어진 정사각형: 둘레 정사각형 − 귀퉁이 직각삼각형 4개", "근호 안의 제곱수는 밖으로: <b>√18 = √9 × √2 = 3√2</b>", "근호 안이 같으면 앞의 수끼리 더한다: 2√2 + 3√2 = 5√2"]
    },
    pitfall: "√2 + √3은 √5가 아니에요 — 근호 안이 같을 때만 더할 수 있어요.",
    example: {
      prompt: "넓이가 8㎠, 18㎠인 정사각형 두 개를 나란히 붙였습니다. 두 밑변의 길이의 합은?",
      figure: figGridSquare,
      steps: [
        { ask: "√8 = □√2, □는?", answer: "2", unit: "", why: "8 = 4 × 2입니다.", hint: "√4 = 2" },
        { ask: "√18 = □√2, □는?", answer: "3", unit: "", why: "18 = 9 × 2입니다.", hint: "√9 = 3" },
        { ask: "합 = 2√2 + 3√2 = □√2, □는?", answer: "5", unit: "", why: "근호 안이 같아 앞의 수만 더합니다 — 5√2cm.", hint: "2 + 3" }
      ]
    },
    check: [["c3-root-simplify", "concept"], ["c3-pythagoras-squares", "type"], ["c3-root-simplify", "advanced"]]
  }],
  "3/2": [{
    id: "special-right", title: "피타고라스의 정리와 특수한 직각삼각형",
    recall: { figure: figSpecial, text: "직각삼각형에서 빗변 × 빗변 = 한 변 × 한 변 + 다른 변 × 다른 변이에요.", ask: "직각을 낀 두 변이 6, 8이면 빗변은?", options: ["10", "14", "12"], answer: 0, why: "36 + 64 = 100, 빗변 10이에요.", hint: "6 × 6 + 8 × 8" },
    explore: [["lab", "c3-pythagoras", "세 변 위의 정사각형"]],
    proofs: [["g4/set-square-half", "30°와 마주 보는 변은 빗변의 반"]],
    summary: {
      figure: figSpecial,
      terms: [["특수한 직각삼각형", "30°·60°·90°, 45°·45°·90°인 직각삼각형"]],
      facts: ["30°·60°·90°: 세 변의 비 <b>1 : √3 : 2</b>(정삼각형을 반으로)", "45°·45°·90°: <b>1 : 1 : √2</b>(정사각형을 대각선으로)", "한 변이 a인 정삼각형의 높이 = a ÷ 2 × √3", "수선을 내려 직각삼각형을 만들고, 모르는 길이를 □로 두어 식을 세운다(접기 문제)"]
    },
    pitfall: "30°와 마주 보는 변이 가장 짧은 변 — 빗변의 반이에요.",
    example: {
      prompt: "한 변이 4cm인 정육각형의 넓이를 구하세요.",
      figure: figSpecial,
      steps: [
        { ask: "정삼각형(한 변 4) 하나의 높이 = □√3, □는?", answer: "2", unit: "", why: "반으로 자르면 빗변 4, 짧은 변 2인 30°·60°·90° 삼각형입니다.", hint: "4 ÷ 2" },
        { ask: "정삼각형 하나의 넓이 = 4 × 2√3 ÷ 2 = □√3, □는?", answer: "4", unit: "", why: "밑변 × 높이 ÷ 2입니다.", hint: "8 ÷ 2" },
        { ask: "정육각형 = 정삼각형 6개 = □√3, □는?", answer: "24", unit: "", why: "24√3㎠입니다.", hint: "4 × 6" }
      ]
    },
    check: [["c3-special-right", "concept"], ["c3-pythagoras-apply", "type"], ["c3-pythagoras-apply", "advanced"]]
  }],
  "3/3": [{
    id: "shortest-path", title: "입체도형 위의 가장 짧은 길",
    recall: { figure: figPath, text: "평면에서 두 점을 잇는 가장 짧은 길은 곧은 선분이에요.", ask: "직각을 낀 두 변이 5, 12인 직각삼각형의 빗변은?", options: ["13", "17", "7"], answer: 0, why: "25 + 144 = 169, 13이에요.", hint: "피타고라스의 정리" },
    explore: [["drill", "shortest-path", "입체도형 위의 가장 짧은 길 연습"]],
    proofs: [],
    summary: {
      figure: figPath,
      terms: [["최단거리", "겉면을 따라 가는 길 가운데 가장 짧은 것"]],
      facts: ["겉면의 길은 <b>전개도로 펼쳐 곧은 선</b>으로 잇는다", "직육면체 꼭짓점 → 가장 먼 꼭짓점: 세 가지 펼침 가운데 가장 짧은 것(가장 긴 모서리를 혼자 둔다)", "원기둥에 감는 실: 옆면(가로 = 둘레)의 대각선, n바퀴면 n개를 잇는다", "원뿔: 부채꼴로 펼쳐 잇고, 강가의 길은 한 점을 강 건너로 접어 옮긴다"]
    },
    pitfall: "펼치는 방법이 여러 가지면 모두 재어 보고 가장 짧은 것을 골라요.",
    example: {
      prompt: "가로 3cm, 세로 2cm, 높이 4cm인 직육면체의 겉면을 따라 한 꼭짓점에서 가장 먼 꼭짓점까지 가는 가장 짧은 길은?",
      figure: figPath,
      steps: [
        { ask: "가장 긴 모서리 4를 혼자 두면 다른 변 = 3 + 2 =", answer: "5", unit: "cm", why: "두 면(가로·세로 쪽)을 펼쳐 이은 길이입니다.", hint: "3 + 2" },
        { ask: "길 × 길 = 5 × 5 + 4 × 4 =", answer: "41", unit: "", why: "펼친 직사각형의 대각선입니다.", hint: "25 + 16" },
        { ask: "다른 펼침 (3 + 4)² + 2² = 49 + 4 =", answer: "53", unit: "", why: "53 > 41이라 가장 짧은 길은 √41cm입니다.", hint: "49 + 4" }
      ]
    },
    check: [["c3-shortest-path", "concept"], ["c3-shortest-path", "type"], ["c3-pythagoras-apply", "advanced"]]
  }]
};
