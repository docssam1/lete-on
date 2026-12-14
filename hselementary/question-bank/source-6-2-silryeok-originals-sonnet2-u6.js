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
  const cans4 = svg("0 0 260 256", "밑면의 반지름이 6cm 높이가 10cm인 통조림 네 개를 2개씩 두 줄로 붙여 놓은 모양", `
    <path d="M20 58V224Q20 246 44 246H216Q240 246 240 224V58Z" fill="#6a6a6a" stroke="#222" stroke-width="2.8"/>
    <g fill="#d2d2d2" stroke="#222" stroke-width="2.8"><ellipse cx="74" cy="58" rx="54" ry="26"/><ellipse cx="186" cy="58" rx="54" ry="26"/><ellipse cx="74" cy="102" rx="54" ry="26"/><ellipse cx="186" cy="102" rx="54" ry="26"/></g>
    <g fill="#b4b4b4" stroke="#222" stroke-width="2"><ellipse cx="74" cy="58" rx="42" ry="18"/><ellipse cx="186" cy="58" rx="42" ry="18"/><ellipse cx="74" cy="102" rx="42" ry="18"/><ellipse cx="186" cy="102" rx="42" ry="18"/></g>`, 260);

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


  /* 확인학습 6번: 원기둥의 전개도 고르기 (다섯 가지 전개도) */
  const ng = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#9a9a9a" stroke="#222" stroke-width="2"/>`;
  const nr = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#777" stroke="#222" stroke-width="2"/>`;
  const nets6 = svg("0 -10 420 420", "원기둥의 전개도가 맞는지 고르는 다섯 가지 그림", `
    ${T(4, 22, "①", 16)}${nr(34, 38, 150, 48)}${ng(166, 17, 21)}${ng(52, 106, 20)}
    ${T(214, 22, "②", 16)}${nr(244, 38, 150, 56)}${ng(270, 18, 20)}${ng(372, 18, 20)}
    ${T(4, 152, "③", 16)}${ng(62, 168, 20)}${nr(34, 188, 150, 56)}${ng(62, 264, 20)}
    ${T(214, 152, "④", 16)}${ng(260, 173, 15)}${nr(244, 188, 150, 56)}${ng(372, 270, 26)}
    ${T(4, 300, "⑤", 16)}${ng(80, 318, 18)}<path d="M40 336H150L172 372H20Z" fill="#777" stroke="#222" stroke-width="2"/>${ng(150, 392, 18)}`, 420);

  /* 확인학습 23번: 원뿔 세 개를 겹쳐 놓고 앞에서 본 모양 */
  const cones23 = svg("0 0 300 200", "크기가 같은 원뿔 가, 나, 다를 겹쳐 놓고 앞에서 본 모양, 전체 길이 ㉠", `
    <g fill="#9a9a9a" fill-opacity="0.55" stroke="#222" stroke-width="2"><path d="M40 150L150 150L95 22Z"/><path d="M95 150L205 150L150 22Z"/><path d="M150 150L260 150L205 22Z"/></g>
    ${S("M40 150H260", 2.4)}${T(95, 14, "가", 15, "middle")}${T(150, 14, "나", 15, "middle")}${T(205, 14, "다", 15, "middle")}
    ${S("M40 172H128M172 172H260", 1.6)}${S("M40 166V178M260 166V178", 1.6)}<circle cx="150" cy="172" r="9" fill="#fff" stroke="#222" stroke-width="1.6"/>${T(150, 177, "㉠", 12, "middle")}`, 300);

  /* 확인학습 24번: 철사 뼈대 원뿔 */
  const wire24 = svg("0 0 260 220", "철사로 만든 원뿔 모양, 꼭짓점 ㄱ에서 밑면의 다섯 점까지 모선", `
    <ellipse cx="130" cy="160" rx="80" ry="24" fill="none" stroke="#222" stroke-width="2"/>
    ${S("M130 22L50 160M130 22L100 138M130 22L130 184M130 22L160 138M130 22L210 160", 2)}
    ${T(130, 14, "ㄱ", 14, "middle")}${T(32, 166, "ㄴ", 14)}${T(216, 166, "ㄹ", 14)}${T(130, 206, "ㄷ", 14, "middle")}${T(90, 158, "ㅂ", 13)}${T(150, 158, "ㅁ", 13)}`, 260);

  /* 확인학습 34번: 돌리기 전의 평면도형과 만들어진 입체도형 */
  const rot34 = svg("0 0 430 260", "왼쪽은 직선을 축으로 도는 평면도형, 오른쪽은 반구가 올라간 원기둥 모양의 입체도형, 반지름 2cm 높이 3cm", `
    <path d="M100 225H30V120A70 70 0 0 1 100 50Z" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${S("M100 18V240", 2)}<ellipse cx="100" cy="14" rx="13" ry="5" fill="none" stroke="#222" stroke-width="1.6"/>${S("M110 17l5-4M110 17l5 5", 1.6)}
    <path d="M168 142h28M190 134l8 8-8 8" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M220 120A70 70 0 0 1 360 120V225A70 18 0 0 1 220 225Z" fill="#cfcfcf" stroke="#222" stroke-width="2"/>
    <path d="M290 50A70 70 0 0 1 360 120V225A70 18 0 0 1 290 243Z" fill="#6f6f6f" stroke="none"/>
    <path d="M220 120A70 70 0 0 1 360 120V225A70 18 0 0 1 220 225Z" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M220 120A70 18 0 0 0 360 120" fill="none" stroke="#222" stroke-width="1.6"/>${D("M220 225A70 18 0 0 1 360 225", 1.4)}
    ${S("M290 40V243", 1.8)}${S("M338 62L352 56", 1.4)}${T(354, 58, "2cm", 14)}
    ${D("M366 122Q384 172 366 224", 1.4)}${T(388, 178, "3cm", 14)}`, 430);

  /* 확인학습 37번: 평면도형 ㉮, ㉯를 돌려 만든 입체도형 */
  const solids37 = svg("0 0 540 230", "평면도형 ㉮는 밑변 6cm 높이 6cm인 직각삼각형, ㉯는 축에서 2cm 떨어진 사다리꼴로 각각 직선을 축으로 돌려 만든 입체도형", `
    ${T(10, 26, "㉮", 16)}${T(270, 26, "㉯", 16)}
    <path d="M110 30L20 160A90 22 0 0 0 200 160Z" fill="#ececec" stroke="#222" stroke-width="2"/>${D("M20 160A90 22 0 0 1 200 160", 1.4)}
    <path d="M110 30L20 160H110Z" fill="#444" stroke="#222" stroke-width="2"/>
    ${S("M110 8V196", 1.8)}<ellipse cx="110" cy="6" rx="12" ry="4" fill="none" stroke="#222" stroke-width="1.5"/>
    ${T(116, 104, "6cm", 13)}${T(50, 204, "6cm", 13)}
    <path d="M315 95L270 170A120 26 0 0 0 510 170L465 95Z" fill="#ececec" stroke="#222" stroke-width="2"/>
    <ellipse cx="390" cy="95" rx="75" ry="16" fill="#e0e0e0" stroke="#222" stroke-width="1.6"/>${D("M270 170A120 26 0 0 1 510 170", 1.4)}
    <path d="M345 95H360V170H270Z" fill="#444" stroke="#222" stroke-width="2"/>
    ${S("M390 62V206", 1.8)}<ellipse cx="390" cy="60" rx="12" ry="4" fill="none" stroke="#222" stroke-width="1.5"/>
    ${T(322, 74, "3cm", 12)}${T(366, 136, "5cm", 13)}${T(292, 206, "6cm", 12)}${T(358, 206, "2cm", 12)}`, 540);

  /* 확인학습 38번: 회전체(밑면이 큰 원뿔대) */
  const frustum38 = svg("0 0 380 230", "원뿔대 모양의 회전체, 위의 지름 10cm 아래의 지름 24cm 높이 10cm", `
    <defs><pattern id="u6h38" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#222" stroke-width="1"/></pattern></defs>
    <path d="M128 60L40 175A150 28 0 0 0 340 175L252 60Z" fill="#6c6c6c" stroke="#222" stroke-width="2"/>
    <ellipse cx="190" cy="60" rx="62" ry="12" fill="#bdbdbd" stroke="#222" stroke-width="1.6"/>
    <path d="M128 60H190V175H40Z" fill="url(#u6h38)" stroke="#222" stroke-width="1.6"/>
    ${D("M190 60V175", 1.6)}${D("M40 175A150 28 0 0 1 340 175", 1.4)}
    ${S("M200 56Q230 34 262 38", 1.4)}${T(266, 42, "10cm", 14)}${T(198, 122, "10cm", 13)}${T(128, 196, "24cm", 14)}`, 380);

  /* 확인학습 45번: 원뿔의 단면 그리기 */
  const cone45 = svg("0 0 440 230", "아래가 뾰족한 원뿔, 위의 지름 10cm 모선 13cm 높이 12cm와 단면을 그릴 빈 상자", `
    <path d="M55 60L110 196L165 60Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    <ellipse cx="110" cy="60" rx="55" ry="14" fill="#c4c4c4" stroke="#222" stroke-width="2"/>
    ${S("M110 24V214", 1.8)}${S("M116 30L136 26", 1.4)}${T(138, 26, "10cm", 14)}${T(20, 140, "13cm", 14)}${T(134, 172, "12cm", 14)}
    <path d="M200 120h26M218 112l8 8-8 8" fill="none" stroke="#222" stroke-width="2"/>
    <rect x="250" y="30" width="170" height="170" rx="14" fill="none" stroke="#222" stroke-width="2"/>`, 440);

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
    ,"6-2s-u6-practice-6-original": {
      prompt: P("다음 중 원기둥의 전개도를 모두 골라라.") + nets6,
      answer: "①, ③",
      contract: "multiple-select",
      solution: P("원기둥의 전개도는 직사각형 모양의 옆면 위쪽과 아래쪽에 크기가 같은 원이 하나씩 붙은 모양이다. ①과 ③이 이 모양이다. ②는 두 원이 모두 위쪽에 있고, ④는 두 원의 크기가 다르며, ⑤는 옆면이 직사각형이 아니므로 원기둥의 전개도가 아니다.")
    },
    "6-2s-u6-practice-23-original": {
      prompt: P("모양과 크기가 같은 원뿔 가, 나, 다를 겹쳐 놓고 앞에서 본 모양이다. 원뿔의 밑면의 지름이 10cm일 때, ㉠의 길이는 몇 cm인가?") + cones23,
      answer: "20cm",
      solution: P("가의 밑면의 지름이 10cm이고, 나와 다는 앞의 원뿔보다 밑면의 지름의 반인 5cm씩 오른쪽으로 더 나가 있다. ㉠의 길이는 10+5+5=20cm이다.")
    },
    "6-2s-u6-practice-24-original": {
      prompt: P("길이가 387cm인 철사를 모두 사용하여 다음과 같은 원뿔 모양을 만들었다. 밑면의 둘레가 157cm일 때, 선분 ㄱㄷ의 길이는 몇 cm인가? (단, 철사를 이은 부분의 길이는 생각하지 않는다.)") + wire24,
      answer: "46cm",
      solution: P("밑면의 둘레에 쓴 철사가 157cm이므로 모선에 쓴 철사는 387−157=230cm이다. 모선은 5개이고 길이가 모두 같으므로 선분 ㄱㄷ의 길이는 230÷5=46cm이다.")
    },
    "6-2s-u6-practice-34-original": {
      prompt: P("왼쪽 평면도형을 한 변을 기준으로 한 바퀴 돌려 오른쪽과 같은 입체도형을 만들었다. 돌리기 전의 평면도형의 넓이를 구하여라. (원주율: 3)") + rot34,
      answer: "9cm²",
      solution: P("입체도형의 반지름이 2cm이고 원기둥 부분의 높이가 3cm이므로 돌리기 전의 평면도형은 가로 2cm, 세로 3cm인 직사각형과 반지름 2cm인 원의 4분의 1을 합친 도형이다. 직사각형의 넓이는 2×3=6cm²이고 원의 4분의 1의 넓이는 2×2×3÷4=3cm²이므로 넓이는 6+3=9cm²이다.")
    },
    "6-2s-u6-practice-37-original": {
      prompt: P("평면도형 ㉮, ㉯를 한 직선을 기준으로 돌려 만든 입체도형을 각각 앞에서 본 모양의 넓이의 차를 구하여라.") + solids37,
      answer: "29cm²",
      solution: P("㉮를 돌려 만든 입체도형을 앞에서 보면 밑변이 6×2=12cm, 높이가 6cm인 삼각형이므로 넓이는 12×6÷2=36cm²이다. ㉯를 돌려 만든 입체도형을 앞에서 보면 윗변이 (2+3)×2=10cm, 아랫변이 (2+6)×2=16cm, 높이가 5cm인 사다리꼴이므로 넓이는 (10+16)×5÷2=65cm²이다. 두 넓이의 차는 65−36=29cm²이다.")
    },
    "6-2s-u6-practice-38-original": {
      prompt: P("어떤 평면도형을 한 직선을 축으로 하여 한 번 돌려서 다음과 같은 회전체를 얻었다. 돌리기 전의 평면도형의 넓이가 가장 작을 때, 돌리기 전의 평면도형의 넓이는 몇 cm²인가?") + frustum38,
      answer: "85cm²",
      solution: P("넓이가 가장 작은 평면도형은 회전체를 회전축을 품은 평면으로 자른 단면의 절반이다. 윗변이 10÷2=5cm, 아랫변이 24÷2=12cm, 높이가 10cm인 사다리꼴이므로 넓이는 (5+12)×10÷2=85cm²이다.")
    },
    "6-2s-u6-practice-45-original": {
      prompt: P("회전체를 회전축을 품은 평면으로 자른 단면을 그리고, 그 단면의 둘레를 구하여라.") + cone45,
      answer: "36cm",
      contract: "diagram",
      solution: P("회전축을 품은 평면으로 자른 단면은 밑변이 10cm이고 나머지 두 변이 모선 13cm인 이등변삼각형이다. 단면의 둘레는 10+13+13=36cm이다.")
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
