// 2026-12-14: 6-2 실력 6단원 잠긴 문항 2차 검수(Sonnet). 확인학습과 남은 본책의 원문·그림을 경시 답지 PDF와 실력 PDF로 대조해 등록한다.
(function (root) {
  "use strict";
  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 320) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 14, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="#222" stroke="none">${s}</text>`;
  const S = (d, w = 2, extra = "") => `<path d="${d}" fill="none" stroke="#222" stroke-width="${w}" ${extra}/>`;
  const D = (d, w = 1.5) => S(d, w, 'stroke-dasharray="4 4"');
  const cyl = (cx, ty, rx, ry, h, fill = "#f2f2f2") =>
    `<path d="M${cx - rx} ${ty}V${ty + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${ty + h}V${ty}Z" fill="${fill}" stroke="#222" stroke-width="2"/>` +
    D(`M${cx - rx} ${ty + h}A${rx} ${ry} 0 0 1 ${cx + rx} ${ty + h}`) +
    `<ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="#fafafa" stroke="#222" stroke-width="2"/>`;
  const circ = (cx, cy, r, fill = "none", w = 2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#222" stroke-width="${w}"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#222" stroke="none"/>`;

  /* 7번: 밑면의 둘레 18.84cm, 높이 5cm 전개도 */
  const net7 = svg("0 0 330 230", "원기둥의 전개도, 직사각형의 세로 5cm", `
    ${circ(100, 36, 28, "#8e8e8e")}
    <rect x="30" y="72" width="220" height="76" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    ${D("M250 72Q272 110 250 148")}${T(260, 114, "5cm", 14)}
    ${circ(200, 190, 28, "#8e8e8e")}`, 330);

  /* 8번, 56번: 원기둥 (밑면 반지름 5cm, 높이) */
  const cylR = (hLabel, h) => svg("0 0 240 220", `밑면의 반지름 5cm 높이 ${hLabel}인 원기둥`, `${cyl(80, 40, 58, 17, h, "#9a9a9a")}
    ${S("M80 40L138 40", 1.6)}${dot(80, 40)}${T(146, 34, "5cm", 14)}
    ${D(`M146 44Q172 ${40 + h / 2} 146 ${40 + h}`)}${T(158, 40 + h / 2 + 6, hLabel, 14)}`, 240);
  const cyl10 = cylR("10cm", 120), cyl12 = cylR("12cm", 140);

  /* 9번: 전개도 4개를 쌓는다 */
  const net9 = svg("0 0 300 230", "원기둥의 전개도, 직사각형의 가로 12.56cm 세로 4cm", `
    ${circ(235, 34, 28, "#8e8e8e")}
    <rect x="20" y="70" width="230" height="56" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    <rect x="86" y="88" width="98" height="20" fill="#d8d8d8" stroke="none"/>${T(135, 103, "12.56cm", 13, "middle")}
    ${D("M250 70Q272 98 250 126")}${T(256, 104, "4cm", 14)}
    ${circ(70, 170, 28, "#8e8e8e")}`, 300);

  /* 10번: 앞에서 본 둘레와 위에서 본 둘레 */
  const net10b = svg("0 0 320 230", "원기둥의 전개도, 위의 원의 반지름 5cm, 직사각형의 가로 31.4cm 세로 14cm", `
    ${circ(110, 40, 24, "#e8e8e8")}${S("M110 40L134 40", 1.5)}${dot(110, 40)}${T(142, 34, "5cm", 14)}
    <rect x="30" y="76" width="220" height="66" fill="#e8e8e8" stroke="#222" stroke-width="2"/>${T(140, 114, "31.4cm", 14, "middle")}
    ${D("M250 76Q276 109 250 142")}${T(258, 114, "14cm", 14)}
    ${circ(200, 186, 24, "#e8e8e8")}`, 320);

  /* 11번: 롤러 */
  const roller = svg("0 0 280 230", "원기둥 모양의 롤러, 밑면의 반지름 5cm 길이 20cm", `
    ${cyl(110, 50, 24, 8, 120, "#9a9a9a")}
    ${S("M134 56H150V186H116", 1.8)}${S("M150 120H196", 3)}<ellipse cx="202" cy="120" rx="8" ry="6" fill="#555" stroke="#222"/>
    ${S("M110 50L134 50", 1.6)}${dot(110, 50)}${T(140, 38, "5cm", 14)}
    ${D("M80 52Q50 110 80 170")}${T(14, 116, "20cm", 14)}`, 280);

  /* 12번: 통조림 4개 */
  const cans4 = svg("0 0 260 230", "밑면의 반지름이 6cm 높이가 10cm인 통조림 네 개를 2개씩 두 줄로 붙여 놓은 모양", `
    <path d="M40 70V190Q40 206 60 206H200Q220 206 220 190V70Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <g fill="#d6d6d6" stroke="#222" stroke-width="2"><ellipse cx="85" cy="68" rx="42" ry="14"/><ellipse cx="175" cy="68" rx="42" ry="14"/><ellipse cx="85" cy="98" rx="42" ry="14"/><ellipse cx="175" cy="98" rx="42" ry="14"/></g>
    <g fill="#bdbdbd" stroke="#222" stroke-width="1.4"><ellipse cx="85" cy="68" rx="33" ry="9"/><ellipse cx="175" cy="68" rx="33" ry="9"/><ellipse cx="85" cy="98" rx="33" ry="9"/><ellipse cx="175" cy="98" rx="33" ry="9"/></g>`, 260);

  /* 16번: 철사 뼈대 */
  const wire6 = svg("0 0 260 220", "철사로 만든 원기둥 모양, 위아래 두 원과 여섯 개의 세로 철사", `
    <ellipse cx="130" cy="50" rx="100" ry="30" fill="none" stroke="#222" stroke-width="2"/>
    ${D("M30 170A100 30 0 0 0 230 170", 1.4).replace("A100 30 0 0 0", "A100 30 0 0 1")}
    ${S("M30 170A100 30 0 0 0 230 170")}
    ${S("M30 50V170M230 50V170M70 78V199M96 80V196M162 80V196M184 77V198")}`, 260);

  /* 21번: 원뿔 삼각형 ㄱㄴㄷ */
  const cone21 = svg("0 0 250 220", "원뿔과 점 ㄱ, ㄴ, ㄷ, 밑면에 4cm 표시", `
    <path d="M110 22L40 160A70 18 0 0 0 180 160Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    ${T(104, 16, "ㄱ", 14)}${T(18, 166, "ㄴ", 14)}${T(186, 166, "ㄷ", 14)}
    ${S("M70 190L56 176", 1.4)}${T(20, 206, "4cm", 14)}`, 250);

  /* 25번: 원뿔의 전개도 */
  const net25 = svg("0 0 260 200", "원뿔의 전개도, 부채꼴과 원", `
    <path d="M130 40L57.2 92.9A90 90 0 0 0 202.8 92.9Z" fill="#333" stroke="#222" stroke-width="2"/>
    ${circ(130, 157, 27, "#333")}`, 260);

  /* 27번: 원뿔을 평면 위에서 굴린다 */
  const rollCone = svg("0 0 260 210", "원뿔을 평면 위에서 점 ㅇ을 중심으로 굴리는 그림, 점 ㅇ을 중심으로 한 큰 원", `
    <circle cx="150" cy="105" r="88" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4 4"/>
    <path d="M150 105L66 84M150 105L66 126" fill="none" stroke="#222" stroke-width="1.8"/>
    <ellipse cx="66" cy="105" rx="9" ry="21" fill="#777" stroke="#222" stroke-width="1.8"/>
    ${dot(150, 105)}${T(158, 124, "ㅇ", 14)}`, 260);

  /* 41번: 구와 지름 위의 반지름 11cm */
  const sphere11 = svg("0 0 270 220", "구, 중심에서 겉면까지 11cm", `
    ${circ(110, 110, 90, "#d4d4d4")}${D("M20 110A90 24 0 0 0 200 110", 1.4)}${S("M20 110A90 24 0 0 1 200 110", 1.4)}
    ${S("M110 110H200", 1.8)}${dot(110, 110)}${T(206, 114, "11cm", 14)}`, 270);

  /* 43번: 구 */
  const sphere43 = svg("0 0 220 220", "구", `${circ(110, 110, 90, "#8a8a8a")}${D("M20 110A90 24 0 0 0 200 110", 1.4)}${S("M20 110A90 24 0 0 1 200 110", 1.4)}`, 220);

  /* 57번: 전개도 */
  const net57 = svg("0 0 300 250", "원기둥의 전개도, 직사각형의 가로 25.12cm 세로 9cm", `
    ${circ(150, 34, 28, "#555")}
    <rect x="20" y="70" width="230" height="64" fill="#555" stroke="#222" stroke-width="2"/>
    <rect x="76" y="90" width="118" height="22" fill="#d8d8d8" stroke="none"/>${T(135, 106, "25.12cm", 13, "middle")}
    ${D("M250 70Q274 102 250 134")}${T(256, 108, "9cm", 14)}
    ${circ(150, 170, 28, "#555")}`, 300);

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;

  const entries = {
    "6-2s-u6-practice-3-original": {
      prompt: P("원기둥과 각기둥에 대한 설명으로 옳지 않은 것은 어느 것인가?") +
        P("① 기둥 모양의 입체도형이다.") + P("② 밑면이 각각 2개이다.") + P("③ 두 밑면은 서로 평행하고 합동이다.") +
        P("④ 원기둥은 꼭짓점이 없고, 각기둥은 꼭짓점이 1개이다.") + P("⑤ 원기둥의 밑면의 모양은 원이고, 각기둥의 밑면의 모양은 다각형이다."),
      answer: "④",
      solution: P("각기둥은 꼭짓점이 여러 개이므로 ④는 옳지 않은 설명이다. 나머지 ①, ②, ③, ⑤는 원기둥과 각기둥에 대한 옳은 설명이다.")
    },
    "6-2s-u6-practice-7-original": {
      prompt: P("다음 원기둥의 전개도를 만든 원기둥의 밑면의 둘레가 18.84cm이다. 원기둥의 옆면의 넓이를 구하여라. (원주율: 3.14)") + net7,
      answer: "94.2cm²",
      solution: P("옆면은 가로가 밑면의 둘레 18.84cm, 세로가 5cm인 직사각형이다. 옆면의 넓이는 18.84×5=94.2cm²이다.")
    },
    "6-2s-u6-practice-8-original": {
      prompt: P("오른쪽 원기둥을 펼쳐 옆면이 직사각형인 전개도를 만들었을 때 옆면의 둘레는 몇 cm인가? (단, 원주율: 3.1)") + cyl10,
      answer: "82cm",
      solution: P("옆면의 가로는 밑면의 둘레이므로 5×2×3.1=31cm이고 세로는 높이 10cm이다. 옆면의 둘레는 (31+10)×2=82cm이다.")
    },
    "6-2s-u6-practice-9-original": {
      prompt: P("다음 그림과 같은 원기둥의 전개도를 4개 접어서 4층으로 쌓았다. 쌓은 높이는 몇 cm인가?") + net9,
      answer: "16cm",
      solution: P("전개도에서 직사각형의 세로가 원기둥의 높이이므로 높이는 4cm이다. 4층으로 쌓았으므로 쌓은 높이는 4×4=16cm이다.")
    },
    "6-2s-u6-practice-10-original": {
      prompt: P("다음 전개도로 만든 원기둥을 앞에서 본 모양의 둘레와 위에서 본 모양의 둘레의 차를 구하여라. (원주율: 3.14)") + net10b,
      answer: "16.6cm",
      solution: P("위에서 본 모양은 원이고 둘레는 밑면의 둘레 31.4cm이다. 앞에서 본 모양은 가로가 지름 10cm, 세로가 높이 14cm인 직사각형이므로 둘레는 (10+14)×2=48cm이다. 두 둘레의 차는 48−31.4=16.6cm이다.")
    },
    "6-2s-u6-practice-11-original": {
      prompt: P("다음 원기둥 모양의 롤러에 물감을 묻혀 바닥에 한 바퀴 굴렸을 때 물감이 묻은 바닥의 넓이는 몇 cm²인가? (단, 원주율: 3.1)") + roller,
      answer: "620cm²",
      solution: P("롤러를 한 바퀴 굴리면 가로가 밑면의 둘레 5×2×3.1=31cm, 세로가 롤러의 길이 20cm인 직사각형만큼 물감이 묻는다. 넓이는 31×20=620cm²이다.")
    },
    "6-2s-u6-practice-12-original": {
      prompt: P("다음 그림과 같이 밑면의 반지름이 6cm이고 높이가 10cm인 통조림 4개가 있다. 옆면을 포장지로 겹치지 않게 둘러싸려고 할 때 필요한 포장지의 넓이는 몇 cm²인가? (단, 원주율: 3.14)") + cans4,
      answer: "856.8cm²",
      solution: P("포장지의 가로 길이는 통조림을 둘러싼 길이이다. 곡선 부분을 모으면 밑면의 둘레 12×3.14=37.68cm이고, 곧은 부분은 지름 12cm가 4번이므로 48cm이다. 가로는 37.68+48=85.68cm이고 세로는 높이 10cm이므로 넓이는 85.68×10=856.8cm²이다.")
    },
    "6-2s-u6-practice-16-original": {
      prompt: P("길이가 1.4m인 철사를 모두 사용하여 다음과 같은 원기둥 모양을 만들었다. 한 밑면의 둘레가 46cm이면 높이는 몇 cm인가? (단, 철사를 이은 부분의 길이는 생각하지 않는다.)") + wire6,
      answer: "8cm",
      solution: P("철사 1.4m는 140cm이다. 두 밑면에 쓴 철사는 46×2=92cm이므로 높이를 나타내는 철사는 140−92=48cm이다. 높이를 나타내는 철사가 6개이므로 높이는 48÷6=8cm이다.")
    },
    "6-2s-u6-practice-21-original": {
      prompt: P("오른쪽 원뿔에서 삼각형 ㄱㄴㄷ의 둘레가 26cm일 때, 원뿔의 모선의 길이를 구하여라.") + cone21,
      answer: "9cm",
      solution: P("밑면의 반지름이 4cm이므로 선분 ㄴㄷ은 4×2=8cm이다. 삼각형의 둘레에서 ㄴㄷ를 빼면 모선 두 개의 합은 26−8=18cm이다. 모선의 길이는 18÷2=9cm이다.")
    },
    "6-2s-u6-practice-25-original": {
      prompt: P("다음은 원뿔의 전개도이다. 전개도 전체의 둘레는 86.52cm이고 밑면의 둘레는 28.26cm이다. 이 전개도로 만든 원뿔의 모선의 길이를 구하여라. (원주율: 3.14)") + net25,
      answer: "15cm",
      solution: P("전개도의 둘레는 원의 둘레, 부채꼴의 호, 모선 두 개를 더한 것이다. 원의 둘레와 부채꼴의 호는 모두 밑면의 둘레 28.26cm이므로 합이 56.52cm이다. 모선 두 개의 합은 86.52−56.52=30cm이므로 모선의 길이는 15cm이다.")
    },
    "6-2s-u6-practice-26-original": {
      prompt: P("원뿔에 대한 설명으로 옳은 것은 어느 것인가?") +
        P("① 원뿔의 높이는 잴 수 없다.") + P("② 원뿔의 꼭짓점은 1개이다.") + P("③ 모선은 2개이다.") + P("④ 밑면의 모양은 원이고 2개이다.") + P("⑤ 모선의 길이는 어느 곳을 재느냐에 따라 다르다."),
      answer: "②",
      solution: P("원뿔의 꼭짓점은 1개이므로 ②가 옳다. 높이는 잴 수 있고, 모선은 무수히 많으며, 밑면은 1개이고, 모선의 길이는 모두 같다.")
    },
    "6-2s-u6-practice-27-original": {
      prompt: P("오른쪽 그림은 밑면의 둘레의 길이가 94.2cm인 원뿔을 평면 위에서 굴려서 도형을 만들었다. 원뿔은 점 ㅇ을 중심으로 3회전하여 처음의 위치에 돌아왔고, 이 도형의 둘레의 길이는 원뿔의 모선의 길이의 6.28배라고 할 때, 모선의 길이는 몇 cm인가? (단, 원주율: 3.14)") + rollCone,
      answer: "45cm",
      solution: P("3회전하는 동안 굴러간 길이는 밑면의 둘레의 3배인 94.2×3=282.6cm이고, 이것이 도형의 둘레이다. 도형의 둘레가 모선의 길이의 6.28배이므로 모선의 길이는 282.6÷6.28=45cm이다.")
    },
    "6-2s-u6-practice-41-original": {
      prompt: P("다음 구를 평면으로 자르려고 한다. 평면으로 잘랐을 때 생기는 도형의 면의 넓이가 최대가 될 때, 면의 넓이는 몇 cm²인가? (단, 원주율: 3.1)") + sphere11,
      answer: "375.1cm²",
      solution: P("구를 중심을 지나는 평면으로 자르면 단면의 넓이가 가장 크고, 이때 단면은 반지름 11cm인 원이다. 넓이는 11×11×3.1=375.1cm²이다.")
    },
    "6-2s-u6-practice-43-original": {
      prompt: P("다음 구를 위에서 본 모양의 둘레는 30cm이다. 이 구를 위에서 보았을 때 보이는 모양의 넓이는 몇 cm²인가? (원주율: 3)") + sphere43,
      answer: "75cm²",
      solution: P("구를 위에서 보면 구의 반지름과 같은 반지름의 원이다. 원의 지름은 30÷3=10cm이므로 반지름은 5cm이고, 넓이는 5×5×3=75cm²이다.")
    },
    "6-2s-u6-practice-56-original": {
      prompt: P("다음 원기둥의 겉넓이를 구하여라. (원주율: 3.14)") + cyl12,
      answer: "533.8cm²",
      solution: P("밑면의 넓이는 5×5×3.14=78.5cm²이고 두 밑면의 넓이의 합은 157cm²이다. 옆면의 넓이는 5×2×3.14×12=376.8cm²이다. 겉넓이는 157+376.8=533.8cm²이다.")
    },
    "6-2s-u6-practice-57-original": {
      prompt: P("다음 원기둥의 전개도로 만들 수 있는 원기둥의 겉넓이를 구하여라. (원주율: 3.14)") + net57,
      answer: "326.56cm²",
      solution: P("직사각형의 가로 25.12cm는 밑면의 둘레이므로 반지름은 25.12÷3.14÷2=4cm이다. 두 밑면의 넓이의 합은 4×4×3.14×2=100.48cm²이고 옆면의 넓이는 25.12×9=226.08cm²이다. 겉넓이는 100.48+226.08=326.56cm²이다.")
    }
  };

  root.HSE_SILRYEOK_SONNET2_U6_ENTRIES = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(entries)) {
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.contract || "single-value",
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
