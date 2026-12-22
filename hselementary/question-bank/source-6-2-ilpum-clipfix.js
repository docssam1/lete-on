/* 일품 6-2: 그림틀(viewBox)이 좁아 도형이 잘리던 문항을 넓힌다. 도형 좌표는 그대로 둔다. */
(function () {
  "use strict";
  const D = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  /* [문항, 지금 그림틀, 넓힌 그림틀, 지금 최대 너비, 새 최대 너비] — 배율이 바뀌지 않게 최대 너비도 같은 비율로 넓힌다 */
  const widen = [
    ["6-2i-u5-p61-example-2-1", "0 0 200 190", "-42 0 242 190"],
    ["6-2i-u5-p65-example-4-1", "0 0 260 260", "-26 -26 312 312"],
    ["6-2i-u5-p68-mission-3", "0 0 440 290", "-6 -4 446 294"],
    ["6-2i-u5-p76-mission-5", "0 0 267.5 191", "0 -18 267.5 209"],
    ["6-2i-u5-p78-mission-1", "0 0 273 213.2", "-6 -47 280 260.2"],
    ["6-2i-u5-p164-practice-108", "0 0 300 200", "-42 0 342 200"]
  ];
  widen.forEach(([id, from, to]) => {
    const item = D[id], head = `<svg viewBox="${from}"`;
    if (!item || !String(item.prompt).includes(head)) { console.warn("그림틀 보정 대상 없음", id); return; }
    const ratio = Number(to.split(" ")[2]) / Number(from.split(" ")[2]);
    const at = item.prompt.indexOf(head), end = item.prompt.indexOf(">", at);
    const tag = item.prompt.slice(at, end).replace(head, `<svg viewBox="${to}"`).replace(/max-width:(\d+(?:\.\d+)?)px/u, (_, w) => `max-width:${Math.round(Number(w) * ratio)}px`);
    item.prompt = item.prompt.slice(0, at) + tag + item.prompt.slice(end);
  });
  /* 확인학습 25: 책처럼 사분원 안쪽의 반원만 그리고 길이 표시는 도형 바깥에 둔다 */
  const it = D["6-2i-u5-p154-practice-25"];
  if (it && it.prompt.includes('id="pr5a25"')) {
    const a = it.prompt.indexOf("<clipPath"), b = it.prompt.indexOf("</svg>", a);
    it.prompt = it.prompt.slice(0, a)
      + '<path d="M190 150L78 150A112 112 0 0 1 190 38Z" fill="#d9d9d9" stroke="none"/>'
      + '<path d="M190 38A56 56 0 0 0 190 150Z" fill="#fff" stroke="none"/><path d="M78 150A56 56 0 0 1 190 150Z" fill="#fff" stroke="none"/>'
      + '<path d="M134 94A56 56 0 0 1 190 150A56 56 0 0 1 134 94Z" fill="#d9d9d9" stroke="none"/>'
      + '<path d="M190 38A56 56 0 0 0 190 150" stroke-width="1.4"/><path d="M78 150A56 56 0 0 1 190 150" stroke-width="1.4"/>'
      + '<path d="M190 150L78 150A112 112 0 0 1 190 38Z" stroke-width="1.5"/><path d="M181 150L181 141L190 141" stroke-width="0.9"/>'
      + '<circle cx="190" cy="94" r="2.6" fill="#222" stroke="none"/><circle cx="134" cy="150" r="2.6" fill="#222" stroke="none"/>'
      + '<path d="M193 40Q213 66 193 92" stroke-width="0.9" stroke-dasharray="3 2.4"/><rect x="196" y="58" width="46" height="16" fill="#fff" stroke="none"/><text x="219" y="70.4" text-anchor="middle" font-size="12.5" fill="#111" stroke="none">20 cm</text>'
      + '<path d="M136 153Q162 171 188 153" stroke-width="0.9" stroke-dasharray="3 2.4"/><rect x="141" y="156" width="42" height="15.6" fill="#fff" stroke="none"/><text x="162" y="168.4" text-anchor="middle" font-size="12.5" fill="#111" stroke="none">20 cm</text>'
      + it.prompt.slice(b);
  } else console.warn("확인학습 25 그림 보정 대상 없음");

  /* 확인학습 31·36·53·58·66: 책의 그림과 다르던 부분을 원본대로 다시 그린다(답은 그대로) */
  const svgInner = (id, viewBox, label, inner) => {
    const item = D[id]; if (!item) { console.warn("그림 보정 대상 없음", id); return; }
    const a = item.prompt.indexOf("<svg"), b = item.prompt.indexOf(">", a), c = item.prompt.lastIndexOf("</svg>");
    const head = item.prompt.slice(a, b + 1).replace(/viewBox="[^"]*"/u, `viewBox="${viewBox}"`).replace(/aria-label="[^"]*"/u, `aria-label="${label}"`);
    item.prompt = item.prompt.slice(0, a) + head + inner + item.prompt.slice(c);
  };
  const T = (x, y, t, size = 11, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="400" fill="#111" stroke="none">${t}</text>`;
  const W = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="none"/>`;
  const dash = d => `<path d="${d}" stroke-width="0.9" stroke-dasharray="3 2.4"/>`;
  const P = (d, w = 1.3, fill = "none") => `<path d="${d}" fill="${fill}" stroke-width="${w}"/>`;
  const dot = (x, y, r = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#222" stroke="none"/>`;

  const p31 = D["6-2i-u5-p154-practice-31"], cut31 = p31 ? p31.prompt.indexOf('<path d="M79 55.01') : -1;
  if (cut31 > 0) p31.prompt = p31.prompt.slice(0, cut31)
    + dash("M78 52Q118 59 105.5 100") + W(102, 63, 32, 15) + T(118, 75, "7 cm", 12)
    + dash("M106 100.5Q146 107 133.5 148.5") + W(130, 111.5, 32, 15) + T(146, 123.5, "7 cm", 12)
    + p31.prompt.slice(p31.prompt.lastIndexOf("</svg>"));
  else console.warn("확인학습 31 그림 보정 대상 없음");

  svgInner("6-2i-u5-p155-practice-36", "0 0 282 204", "한 변이 4cm인 흰 정사각형의 둘레에 원의 4분의 1 모양을 반지름 4cm, 8cm, 12cm, 16cm 순서로 이어 붙인 모양",
    '<path fill-rule="evenodd" d="M160 48A36 36 0 0 1 196 12A72 72 0 0 1 268 84A108 108 0 0 1 160 192L16 192A144 144 0 0 1 160 48ZM160 48h36v36h-36z" fill="#d9d9d9" stroke-width="1.4"/>'
    + P("M160 84L160 192", 1) + P("M196 84L268 84", 1) + P("M196 12L196 48", 1) + P("M160 48h36v36h-36z", 1.4, "#fff")
    + P("M191 48L191 43L196 43", 0.9) + P("M201 84L201 79L196 79", 0.9) + P("M160 89L165 89L165 84", 0.9) + P("M155 192L155 187L160 187", 0.9)
    + dash("M162 50.5Q178 61 194 50.5") + P("M133 35Q160 38 175 55", 0.9) + T(117, 38, "4 cm"));

  svgInner("6-2i-u5-p157-practice-53", "0 -14 250 144", "넓이가 113.04cm²인 원과 넓이가 200.96cm²인 원. 각각 반지름을 □cm로 표시",
    T(6, 0, "(1)", 11, "start") + T(136, 0, "(2)", 11, "start")
    + '<rect x="6" y="8" width="104" height="30" fill="#fff" stroke-width="1.2" rx="2"/>' + T(58, 27.3, "넓이 : 113.04 cm²", 12)
    + '<circle cx="58" cy="84" r="36" fill="#d9d9d9" stroke-width="1.3"/>' + dot(58, 84, 1.8) + P("M58 84L94 84", 1.2)
    + '<rect x="59" y="65" width="14" height="14" fill="#fff" stroke-width="1"/>' + T(83, 77, "cm", 10)
    + '<rect x="136" y="8" width="104" height="30" fill="#fff" stroke-width="1.2" rx="2"/>' + T(188, 27.3, "넓이 : 200.96 cm²", 12)
    + '<circle cx="188" cy="84" r="36" fill="#d9d9d9" stroke-width="1.3"/>' + dot(188, 84, 1.8) + P("M188 84L218 64.1", 1.2)
    + '<rect x="177" y="55" width="14" height="14" fill="#fff" stroke-width="1"/>' + T(201, 66, "cm", 10));

  svgInner("6-2i-u5-p158-practice-58", "0 0 222 190", "원의 중심을 한 꼭짓점 ㄱ으로 하는 직사각형 ㄱㄴㄷㄹ. 꼭짓점 ㄷ은 원 위에 있고, 대각선 ㄴㄹ의 길이는 9cm, 점 ㄹ에서 원까지는 4cm",
    '<circle cx="100" cy="90" r="82" stroke-width="1.4"/>' + P("M100 90L100 158.2L145.6 158.2L145.6 90Z", 1.3, "#d9d9d9") + P("M100 158.2L145.6 90")
    + dash("M145.6 90L182 90") + dash("M102 157.5Q139 135 145 93") + P("M132 131.5Q150 145 176 141.5", 0.8)
    + T(90, 92, "ㄱ") + T(155, 103, "ㄹ") + T(91, 160, "ㄴ") + T(154, 172, "ㄷ") + T(164, 85, "4 cm") + T(194, 145, "9 cm") + dot(100, 90));
  if (D["6-2i-u5-p158-practice-58"]) D["6-2i-u5-p158-practice-58"].solution = "<p>직사각형의 두 대각선은 길이가 같으므로 대각선 ㄱㄷ의 길이도 대각선 ㄴㄹ과 같은 9 cm입니다.</p><p>점 ㄷ은 원 위에 있으므로 원의 중심 ㄱ에서 점 ㄷ까지의 거리 9 cm가 원의 반지름입니다.</p><p>원의 넓이는 9×9×3 = 243 (cm²)입니다.</p>";

  const p66 = D["6-2i-u5-p159-practice-66"];
  if (p66) [
    ["M235 56L271.67 29.92A45 45 0 0 0 198.33 82.08Z", "M280 24A55.22 55.22 0 0 0 190 88Z"],
    ["M235 88L199 88A36 36 0 0 0 271 88Z", "M190 88A45 45 0 0 0 280 88Z"],
    ["M280 56L280 83A27 27 0 0 0 280 29Z", "M280 88A32 32 0 0 0 280 24Z"],
    ['<circle cx="302" cy="52" r="7.2"', '<circle cx="297" cy="56" r="7.2"'],
    ['<text x="302" y="55.24"', '<text x="297" y="59.24"']
  ].forEach(([from, to]) => { if (!p66.prompt.includes(from)) console.warn("확인학습 66 그림 보정 대상 없음", from); p66.prompt = p66.prompt.replace(from, to); });

  /* 76쪽 Mission 8: 답은 그대로, 풀이의 큰 호·꼭짓점 호 설명을 바로잡는다 */
  const m8 = D["6-2i-u5-p76-mission-8"];
  if (m8) m8.solution = "<p><strong>풀이 기준:</strong> 원이 사분원의 바깥쪽 둘레를 따라 한 바퀴 돈다고 봅니다.</p>"
    + "<p>(1) 원의 중심은 사분원의 둘레에서 4 cm 떨어진 곳을 지납니다. 곧은 부분은 10 + 10 = 20 (cm)입니다. 큰 호는 반지름이 10 + 4 = 14 (cm)인 원의 둘레의 4분의 1이므로 2 × 3 × 14 ÷ 4 = 21 (cm)입니다. 세 꼭짓점에서는 각각 90°씩 돌므로 반지름이 4 cm인 원의 둘레의 4분의 3인 2 × 3 × 4 ÷ 4 × 3 = 18 (cm)입니다. 따라서 20 + 21 + 18 = <strong>59 (cm)</strong>입니다.</p>"
    + "<p>(2) 지나간 자리의 폭은 원의 지름인 8 cm입니다. 곧은 부분은 10 × 8 × 2 = 160 (cm²)입니다. 큰 호 부분은 반지름이 18 cm인 원의 4분의 1에서 반지름이 10 cm인 원의 4분의 1을 뺀 (3 × 18 × 18 − 3 × 10 × 10) ÷ 4 = 168 (cm²)입니다. 세 꼭짓점 부분은 반지름이 8 cm인 원의 4분의 3이므로 3 × 8 × 8 ÷ 4 × 3 = 144 (cm²)입니다. 따라서 160 + 168 + 144 = <strong>472 (cm²)</strong>입니다.</p>";
  /* 길이 글자가 도형의 변을 가리던 곳: 글자만 옆으로 옮긴다 [문항, 글자 x, y, 옮긴 가로, 세로, 글자 너비] */
  const moveLabel = [["p61-example-2-1", "168", "113", 4, -25, 53.2],
    ["p66-mission-2", "322", "67", 1, 0, 29.5],
    ["p66-mission-5", "145", "166", 0, -10, 29],
    ["p68-mission-3", "90.4", "162", -10, -11, 29],
    ["p152-practice-15", "12", "23.6", 1, -5, 22.4],
    ["p152-practice-15", "108", "89.6", 0, 5, 26.6],
    ["p154-practice-26", "44", "62.32", -11, -6, 26.7],
    ["p155-practice-33", "58", "40.96", -4, 0, 24.4],
    ["p155-practice-34", "62", "32.96", 0, -22, 24.5],
    ["p159-practice-68", "130", "9.96", 0, -1, 29],
    ["p159-practice-69", "30", "68.96", -1, 0, 29.1],
    ["p161-practice-81", "78", "21.96", -1, 3, 29.1],
    ["p161-practice-83", "28", "61.96", 5, 2, 24.5],
    ["p161-practice-85", "62.16", "27.16", 0, 4, 29.4],
    ["p161-practice-87", "72", "83.96", 0, -8, 23.2],
    ["p162-practice-93", "44", "65.96", -8, 9, 24.5],
    ["p162-practice-95", "70", "147.96", -18, -10, 24.4],
    ["p162-practice-96", "22", "75.6", -2, 0, 26.5],
    ["p163-practice-100", "70", "107.96", -14, 1, 29.1],
    ["p163-practice-100", "150", "47.96", 2, -6, 24.5],
    ["p167-practice-124", "67.5", "37.1", 5, -6, 22.1],
    ["p167-practice-125", "50", "78.8", -2, 0, 28.3],
    ["p167-practice-127", "70.4", "52.54", 2, 2, 22.3],
    ["p169-practice-141", "161.57", "57.6", -1, -4, 17],
    ["p69-example-6-1", "22.88", "96.76", -3, 0, 31.1],
    ["p70-mission-5", "148.6", "104.96", 2, 0, 24.4],
    ["p72-mission-5", "35", "78.96", -2, 0, 29.1],
    ["p74-mission-5", "33.4", "99.46", -7, 0, 24.5],
    ["p74-mission-5", "175.6", "90.46", 7, 0, 24.4],
    ["p75-example-9-3", "70.2", "97.96", 5, 0, 24.5],
    ["p75-example-9-3", "108", "109.16", 0, 1, 29.1],
    ["p75-example-9-4", "58.66", "96.18", -5, -5, 29.1],
    ["p75-example-9-4", "163.66", "106.68", -6, 4, 29.1],
    ["p76-mission-3", "205.7", "85.21", 2, 0, 29],
    ["p76-mission-4", "127.34", "85.81", -11, 5, 31.1],
    ["p76-mission-5", "141.4", "14.86", 4, -1, 24.6],
    ["p76-mission-5", "87.76", "76.78", -5, -3, 29],
    ["p76-mission-5", "192.88", "74.62", 3, -3, 29.3],
    ["p77-example-10-2", "197.68", "88.76", 6, 0, 29.1],
    ["p77-example-10-3", "24.26", "141.06", -8, 0, 31.1],
    ["p77-example-10-3", "169.34", "125.56", 8, 0, 31.2],
    ["p78-mission-4", "49.2", "118.42", -3, 0, 21.3],
    ["p78-mission-6", "52", "82.96", -1, 0, 18.8],
    ["p78-mission-8", "19.72", "81.46", -4.5, 0, 31.2]];
  moveLabel.forEach(([key, x, y, dx, dy, w]) => {
    const item = D["6-2i-u5-" + key]; if (!item) { console.warn("글자 이동 대상 없음", key); return; }
    const at = item.prompt.indexOf(`<text x="${x}" y="${y}"`); if (at < 0) { console.warn("글자 이동 대상 없음", key, x, y); return; }
    const end = item.prompt.indexOf("</text>", at) + 7;
    const nx = +(+x + dx).toFixed(2), ny = +(+y + dy).toFixed(2), size = +(item.prompt.slice(at, end).match(/font-size="([\d.]+)"/u) || [0, 11])[1];
    const text = item.prompt.slice(at, end).replace(`x="${x}" y="${y}"`, `x="${nx}" y="${ny}"`);
    let head = item.prompt.slice(0, at);
    const box = head.match(/<rect [^>]*fill="#fff" stroke="none"\/>$/u);
    if (box) head = head.slice(0, -box[0].length) + `<rect x="${(nx - w / 2 - 1.5).toFixed(2)}" y="${(ny - size * 0.86).toFixed(2)}" width="${(w + 3).toFixed(2)}" height="${(size * 1.02).toFixed(2)}" fill="#fff" stroke="none"/>`;
    item.prompt = head + text + item.prompt.slice(end);
  });

  /* 구르는 원이 도형과 맞닿지 않거나 잘리던 그림: 책처럼 맞닿은 자리로 옮긴다 */
  const swap = (key, pairs) => { const item = D["6-2i-u5-" + key]; if (!item) { console.warn("그림 보정 대상 없음", key); return; }
    pairs.forEach(([from, to]) => { if (!item.prompt.includes(from)) console.warn("그림 보정 대상 없음", key, from); item.prompt = item.prompt.replaceAll(from, to); }); };
  swap("p76-mission-3", [["M76.5 136.35A28.5 28.5 0 0 0 19.5 136.35L19.5 136.35A28.5 28.5 0 0 0 76.5 136.35Z", "M76.5 109.75A28.5 28.5 0 0 0 19.5 109.75L19.5 109.75A28.5 28.5 0 0 0 76.5 109.75Z"], ["cx=\"48\" cy=\"136.35\"", "cx=\"48\" cy=\"109.75\""], ["M48 136.35L23.32 122.1", "M48 109.75L23.32 95.5"], ["x=\"23.3\" y=\"100.41\"", "x=\"20\" y=\"72\""], ["M31.85 123.05L31.85 105.95", "M62 72L62 50"], ["M31.85 105.95L34.1 110.95L29.6 110.95Z", "M62 49L64.6 55L59.4 55Z"]]);
  swap("p76-mission-4", [["M55.8 115.78A12.9 12.9 0 0 0 30 115.78L30 115.78A12.9 12.9 0 0 0 55.8 115.78Z", "M62.04 85.8A12.9 12.9 0 0 0 36.24 85.8L36.24 85.8A12.9 12.9 0 0 0 62.04 85.8Z"], ["cx=\"42.9\" cy=\"115.78\"", "cx=\"49.14\" cy=\"85.8\""], ["M30 115.78L55.8 115.78", "M36.24 85.8L62.04 85.8"], ["x=\"16.88\" y=\"101.68\"", "x=\"41.14\" y=\"66.80\""]]);
  swap("p77-example-10-3", [["M196 37.9A15.5 15.5 0 0 0 165 37.9L165 37.9A15.5 15.5 0 0 0 196 37.9Z", "M185.26 48.64A15.5 15.5 0 0 0 154.26 48.64L154.26 48.64A15.5 15.5 0 0 0 185.26 48.64Z"], ["cx=\"180.5\" cy=\"37.9\"", "cx=\"169.76\" cy=\"48.64\""], ["M180.5 37.9L193.92 30.15", "M169.76 48.64L183.18 40.89"], ["x=\"200.96\" y=\"19.98\"", "x=\"196\" y=\"31\""]]);
  swap("p72-mission-8", [["<text x=\"247.6\" y=\"97.96\"", "<path d=\"M249 100L262 84\" stroke-width=\"0.9\"/><text x=\"268\" y=\"80\""]]);
  swap("p76-mission-8", [["M104.72 82.32A25.6 25.6 0 0 0 53.52 82.32L53.52 82.32A25.6 25.6 0 0 0 104.72 82.32Z", "M100.24 77.84A25.6 25.6 0 0 0 49.04 77.84L49.04 77.84A25.6 25.6 0 0 0 100.24 77.84Z"], ["cx=\"79.12\" cy=\"82.32\"", "cx=\"74.64\" cy=\"77.84\""], ["M79.12 82.32L95.58 62.71", "M74.64 77.84L91.1 58.23"], ["x=\"114.96\" y=\"54.28\"", "x=\"108\" y=\"52\""]]);
  swap("p76-mission-2", [["x=\"55.8\" y=\"78.68\"", "x=\"64.4\" y=\"83.5\""], ["x=\"75\" y=\"99.76\" text-anchor=\"middle\" font-size=\"8.5\"", "x=\"72.8\" y=\"99.5\" text-anchor=\"middle\" font-size=\"6.5\""], ["M64.4 88.2L47.4 88.2", "M64.4 88.2L64.4 88.3"], ["M98.4 105.2Q81.4 88.2 98.4 71.2", "M98.4 105.2Q115.4 88.2 98.4 71.2"], ["<rect x=\"77.54\" y=\"82.93\"", "<rect x=\"101.5\" y=\"82.93\""], ["x=\"89.9\" y=\"91.26\"", "x=\"113.9\" y=\"91.26\""], ["M166.4 71.2Q183.4 88.2 166.4 105.2", "M166.4 71.2Q149.4 88.2 166.4 105.2"], ["<rect x=\"162.54\" y=\"82.93\"", "<rect x=\"138.6\" y=\"82.93\""], ["x=\"174.9\" y=\"91.26\"", "x=\"150.9\" y=\"91.26\""]]);
  swap("p77-exploration-10", [["<path d=\"M30.73 41.07A14.4 14.4 0 0 0 14.7 31.82\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/>", "<path d=\"M9 36Q14 19 30 16.5\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/>"], ["<path d=\"M17.06 31.4L14.7 31.82\" fill=\"none\" stroke=\"#222\" stroke-width=\"0.01\"/>", ""], ["M14.7 31.82L20.14 28.12L21.08 33.44Z", "M35.5 16L29.6 13.6L30.2 19.4Z"], ["M76 77.2Q61.6 59.2 76 41.2", "M76 77.2Q92 59.2 76 41.2"], ["<rect x=\"54.7\" y=\"53\" width=\"28.2\"", "<rect x=\"78.5\" y=\"53\" width=\"24\""], ["x=\"68.8\" y=\"62.8\"", "x=\"91\" y=\"62.8\""], ["x=\"47.8\" y=\"57.4\"", "x=\"50\" y=\"62.5\""], ["<rect x=\"33.7\" y=\"47.6\"", "<rect x=\"36.2\" y=\"52.7\""], ["<rect x=\"37.9\" y=\"77\" width=\"28.2\" height=\"12.5\"", "<rect x=\"39.5\" y=\"79\" width=\"25\" height=\"10.5\""], ["x=\"52\" y=\"86.8\"", "x=\"52\" y=\"88.2\""]]);
  swap("p66-mission-1", [["<rect x=\"142.4\" y=\"162.95\" width=\"35.2\" height=\"14.3\" fill=\"#fff\" stroke=\"none\"/><text x=\"160\" y=\"174\"", "<text x=\"150\" y=\"163\""], ["x1=\"158\" y1=\"162\" x2=\"180\" y2=\"134\"", "x1=\"163\" y1=\"151\" x2=\"181\" y2=\"133\""]]);
  swap("p153-practice-18", [["M8 46Q68 24 72 46", "M8 46Q40 28 72 46"], ["<rect x=\"24.6\" y=\"31.5\" width=\"34\" height=\"13\" fill=\"#fff\" stroke=\"none\"/><text x=\"41.6\" y=\"41.6\" text-anchor=\"middle\" font-size=\"10\"", "<rect x=\"41.5\" y=\"34.5\" width=\"22.6\" height=\"8.5\" fill=\"#fff\" stroke=\"none\"/><text x=\"52.8\" y=\"42\" text-anchor=\"middle\" font-size=\"8\""], ["M33.6 51Q122 74 123.2 51", "M33.6 50Q78.4 72 123.2 50"], ["<rect x=\"93\" y=\"61.5\" width=\"34\" height=\"13\" fill=\"#fff\" stroke=\"none\"/><text x=\"110\" y=\"71.6\" text-anchor=\"middle\" font-size=\"10\"", "<rect x=\"85.7\" y=\"55\" width=\"22.6\" height=\"8.5\" fill=\"#fff\" stroke=\"none\"/><text x=\"97\" y=\"62.4\" text-anchor=\"middle\" font-size=\"8\""], ["M8 51Q65.6 110 123.2 51", "M8 50Q65.6 116 123.2 50"], ["<rect x=\"48.6\" y=\"74.5\" width=\"34\" height=\"13\"", "<rect x=\"50.5\" y=\"77.5\" width=\"30\" height=\"10.5\""], ["x=\"65.6\" y=\"84.6\"", "x=\"65.6\" y=\"86.6\""]]);
  swap("p163-practice-98", [["지름이 16 cm인 원", "반지름이 16 cm인 원"], ["M20 84Q84 70 148 84", "M20 84Q52 73 84 84"], ["<rect x=\"61.5\" y=\"36.85\" width=\"37\" height=\"14.3\" fill=\"#fff\" stroke=\"none\"/><text x=\"80\" y=\"47.96\"", "<path d=\"M78 52Q58 54 53 76\" stroke-width=\"0.8\"/><path d=\"M52.2 78.5L51 72.8L56 74Z\" fill=\"#222\" stroke=\"none\"/><text x=\"97\" y=\"55\""]]);
  swap("p167-practice-125", [["cx=\"144\" cy=\"118\"", "cx=\"137.39\" cy=\"102.9\""], ["M144 118L160.91 111.84", "M137.39 102.9L121.8 111.9"], ["<text x=\"176\" y=\"115.6\"", "<path d=\"M157 79Q136 84 130 104\" stroke-width=\"0.8\"/><path d=\"M116.2 80.3L107 64.4\" stroke-width=\"1\"/><path d=\"M105.2 61.3L106.1 67.6L110.7 64.9Z\" fill=\"#222\" stroke=\"none\"/><text x=\"173\" y=\"82\""], ["r=\"18\" fill=\"none\"", "r=\"18\" fill=\"#e6e6e6\""]]);
  swap("p167-practice-126", [["cx=\"26\" cy=\"112\"", "cx=\"53.6\" cy=\"93.2\""], ["M17.6 120.4L34.4 103.6", "M45.1 101.7L62.1 84.7"], ["x=\"16\" y=\"96.6\"", "x=\"24\" y=\"90\""]]);
  swap("p167-practice-129", [["cx=\"149.54\" cy=\"64.23\"", "cx=\"138.3\" cy=\"62.6\""], ["M149.54 64.23L170.68 56.53", "M138.3 62.6L158.6 52.9"], ["x=\"186.04\" y=\"61.83\"", "x=\"176\" y=\"50\""]]);
  swap("p168-practice-134", [["cx=\"48\" cy=\"28\"", "cx=\"51.5\" cy=\"27.5\""]]);
  swap("p169-practice-144", [["cx=\"50\" cy=\"50.8\"", "cx=\"50\" cy=\"48.2\""], ["x=\"58\" y=\"62.4\"", "x=\"59\" y=\"51.6\""]]);
  swap("p161-practice-85", [["viewBox=\"0 0 228.31353518862932 142.71353518862932\"", "viewBox=\"0 0 228.32 145\""], ["x=\"56.36\" y=\"91.96\"", "x=\"50\" y=\"84\""], ["x=\"168.96\" y=\"91.96\"", "x=\"174.3\" y=\"84\""]]);
  swap("p166-practice-118", [["<text x=\"134.62\" y=\"84.39\" text-anchor=\"middle\" font-size=\"10\"", "<text x=\"146\" y=\"97\" text-anchor=\"middle\" font-size=\"9\""]]);
  swap("p61-example-2-1", [["viewBox=\"0 0 200 200\"", "viewBox=\"0 0 200 208\""]]);

  /* 확인학습 114: 겹치는 꼭짓점의 방향과 ㉯ 자리를 책과 같게 */
  const p114 = D["6-2i-u5-p165-practice-114"];
  if (p114) { const a = p114.prompt.indexOf(">", p114.prompt.indexOf("<svg")) + 1; p114.prompt = p114.prompt.slice(0, a) + "<circle cx=\"90\" cy=\"90\" r=\"70\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.2\"/><path d=\"M157.61 71.88L40.5 40.5L71.88 157.61Z\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.2\"/><path d=\"M157.61 71.88L93.66 20.1L24.65 64.91L45.95 144.4L128.12 148.71Z\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.2\"/><path d=\"M63.44 39.72A9 9 0 0 1 64.58 46.95\" stroke-width=\"0.9\"/><path d=\"M66.59 137.86A8 8 0 0 1 76.65 146.01\" stroke-width=\"0.9\"/><circle cx=\"73.39\" cy=\"41.62\" r=\"6.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"0.8\"/><text x=\"73.39\" y=\"44.62\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">㉮</text><circle cx=\"79.66\" cy=\"132.59\" r=\"6.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"0.8\"/><text x=\"79.66\" y=\"135.59\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">㉯</text>" + p114.prompt.slice(p114.prompt.lastIndexOf("</svg>")); }

  /* 확인학습 98: 책의 16 cm는 원의 반지름(점선이 중심 ㄱ에서 끝난다). 지름으로 읽었던 풀이와 답을 고친다 */
  const p98 = D["6-2i-u5-p163-practice-98"];
  if (p98) {
    const f = (a, b) => `<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
    p98.answer = "32 cm";
    p98.solution = "<p>점 ㄱ이 원의 중심이고 점 ㄴ이 원 위에 있으므로 (선분 ㄱㄴ) = (원의 반지름) = 16 cm입니다.</p>"
      + `<p>각 ㄱ이 직각이므로 겹쳐진 부분은 원의 ${f(1, 4)}입니다. 그 넓이는 3×16×16÷4 = 192 (cm²)입니다.</p>`
      + `<p>겹쳐진 부분이 직사각형의 ${f(3, 8)}이므로 직사각형의 넓이는 192 ÷ ${f(3, 8)} = 192×${f(8, 3)} = 512 (cm²)입니다.</p>`
      + "<p>따라서 (선분 ㄴㄷ) = 512÷16 = 32 (cm)입니다.</p>";
  }

  /* 쌓기나무 3문항: 탑이 선 모퉁이, 바닥 칸, 보는 방향 글자를 책과 같게 다시 그린다 */
  const redraw = (key, box, inner) => { const item = D["6-2i-u3-" + key]; if (!item) { console.warn("그림 보정 대상 없음", key); return; }
    item.prompt = item.prompt.replace(/<svg viewBox="[^"]*"([^>]*)>[\s\S]*?<\/svg>/, (m, rest) => `<svg viewBox="${box}"${rest}>${inner}</svg>`); };
  redraw("p37-example-5-3", "-6 -141 167.9 192", "<path d=\"M52 -30L77.9 -15L77.9 -45L52 -60Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -15L103.9 -30L103.9 -60L77.9 -45Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -60L77.9 -45L103.9 -60L77.9 -75Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -60L77.9 -45L77.9 -75L52 -90Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -45L103.9 -60L103.9 -90L77.9 -75Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -90L77.9 -75L103.9 -90L77.9 -105Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -90L77.9 -75L77.9 -105L52 -120Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -75L103.9 -90L103.9 -120L77.9 -105Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -120L77.9 -105L103.9 -120L77.9 -135Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 -15L52 0L52 -30L26 -45Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 0L77.9 -15L77.9 -45L52 -30Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 -45L52 -30L77.9 -45L52 -60Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -15L103.9 0L103.9 -30L77.9 -45Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M103.9 0L129.9 -15L129.9 -45L103.9 -30Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -45L103.9 -30L129.9 -45L103.9 -60Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 -45L52 -30L52 -60L26 -75Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -30L77.9 -45L77.9 -75L52 -60Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 -75L52 -60L77.9 -75L52 -90Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -45L103.9 -30L103.9 -60L77.9 -75Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M103.9 -30L129.9 -45L129.9 -75L103.9 -60Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -75L103.9 -60L129.9 -75L103.9 -90Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M0 0L26 15L26 -15L0 -30Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 15L52 0L52 -30L26 -15Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M0 -30L26 -15L52 -30L26 -45Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 0L77.9 15L77.9 -15L52 -30Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 15L103.9 0L103.9 -30L77.9 -15Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -30L77.9 -15L103.9 -30L77.9 -45Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M103.9 0L129.9 15L129.9 -15L103.9 -30Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M129.9 15L155.9 0L155.9 -30L129.9 -15Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M103.9 -30L129.9 -15L155.9 -30L129.9 -45Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -30L77.9 -15L77.9 -45L52 -60Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -15L103.9 -30L103.9 -60L77.9 -45Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 -60L77.9 -45L103.9 -60L77.9 -75Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 15L52 30L52 0L26 -15Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 30L77.9 15L77.9 -15L52 0Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M26 -15L52 0L77.9 -15L52 -30Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 15L103.9 30L103.9 0L77.9 -15Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M103.9 30L129.9 15L129.9 -15L103.9 0Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 -15L103.9 0L129.9 -15L103.9 -30Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 30L77.9 45L77.9 15L52 0Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M77.9 45L103.9 30L103.9 0L77.9 15Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M52 0L77.9 15L103.9 0L77.9 -15Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/>");
  redraw("p31-example-2-4", "-6 -168 253 268", "<path d=\"M62.4 -36L93.6 -18L93.6 -54L62.4 -72Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -18L124.8 -36L124.8 -72L93.6 -54Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -72L93.6 -54L124.8 -72L93.6 -90Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -72L93.6 -54L93.6 -90L62.4 -108Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -54L124.8 -72L124.8 -108L93.6 -90Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -108L93.6 -90L124.8 -108L93.6 -126Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -108L93.6 -90L93.6 -126L62.4 -144Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -90L124.8 -108L124.8 -144L93.6 -126Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -144L93.6 -126L124.8 -144L93.6 -162Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -18L62.4 0L62.4 -36L31.2 -54Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 0L93.6 -18L93.6 -54L62.4 -36Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -54L62.4 -36L93.6 -54L62.4 -72Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -18L124.8 0L124.8 -36L93.6 -54Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 0L156 -18L156 -54L124.8 -36Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -54L124.8 -36L156 -54L124.8 -72Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -54L62.4 -36L62.4 -72L31.2 -90Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -36L93.6 -54L93.6 -90L62.4 -72Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -90L62.4 -72L93.6 -90L62.4 -108Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -54L124.8 -36L124.8 -72L93.6 -90Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 -36L156 -54L156 -90L124.8 -72Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -90L124.8 -72L156 -90L124.8 -108Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M0 0L31.2 18L31.2 -18L0 -36Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 18L62.4 0L62.4 -36L31.2 -18Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M0 -36L31.2 -18L62.4 -36L31.2 -54Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 0L93.6 18L93.6 -18L62.4 -36Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 18L124.8 0L124.8 -36L93.6 -18Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -36L93.6 -18L124.8 -36L93.6 -54Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 0L156 18L156 -18L124.8 -36Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M156 18L187.2 0L187.2 -36L156 -18Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 -36L156 -18L187.2 -36L156 -54Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -36L93.6 -18L93.6 -54L62.4 -72Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -18L124.8 -36L124.8 -72L93.6 -54Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -72L93.6 -54L124.8 -72L93.6 -90Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 18L62.4 36L62.4 0L31.2 -18Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 36L93.6 18L93.6 -18L62.4 0Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -18L62.4 0L93.6 -18L62.4 -36Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 18L124.8 36L124.8 0L93.6 -18Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 36L156 18L156 -18L124.8 0Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -18L124.8 0L156 -18L124.8 -36Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 36L93.6 54L93.6 18L62.4 0Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 54L124.8 36L124.8 0L93.6 18Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 0L93.6 18L124.8 0L93.6 -18Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M212 -126L127 -126\" stroke-width=\"1\"/><path d=\"M127 -126l5 -3M127 -126l5 3\" stroke-width=\"1\"/><text x=\"228\" y=\"-121.3\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">5층</text><path d=\"M212 -72L158.5 -72\" stroke-width=\"1\"/><path d=\"M158.5 -72l5 -3M158.5 -72l5 3\" stroke-width=\"1\"/><text x=\"228\" y=\"-67.3\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">4층</text><path d=\"M212 -18L189.5 -18\" stroke-width=\"1\"/><path d=\"M189.5 -18l5 -3M189.5 -18l5 3\" stroke-width=\"1\"/><text x=\"228\" y=\"-13.3\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">3층</text><path d=\"M93.6 62v28\" stroke-dasharray=\"0.1 9\" stroke-width=\"2.4\"/>");
  redraw("p30-mission-6", "-38 -172 222 252", "<path d=\"M62.4 -36L93.6 -18L93.6 -54L62.4 -72Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -18L124.8 -36L124.8 -72L93.6 -54Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -72L93.6 -54L124.8 -72L93.6 -90Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -72L93.6 -54L93.6 -90L62.4 -108Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -54L124.8 -72L124.8 -108L93.6 -90Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -108L93.6 -90L124.8 -108L93.6 -126Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -18L62.4 0L62.4 -36L31.2 -54Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 0L93.6 -18L93.6 -54L62.4 -36Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 -54L62.4 -36L93.6 -54L62.4 -72Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -18L124.8 0L124.8 -36L93.6 -54Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 0L156 -18L156 -54L124.8 -36Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -54L124.8 -36L156 -54L124.8 -72Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -54L124.8 -36L124.8 -72L93.6 -90Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 -36L156 -54L156 -90L124.8 -72Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -90L124.8 -72L156 -90L124.8 -108Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -90L124.8 -72L124.8 -108L93.6 -126Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M124.8 -72L156 -90L156 -126L124.8 -108Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 -126L124.8 -108L156 -126L124.8 -144Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M0 0L31.2 18L31.2 -18L0 -36Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M31.2 18L62.4 0L62.4 -36L31.2 -18Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M0 -36L31.2 -18L62.4 -36L31.2 -54Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 0L93.6 18L93.6 -18L62.4 -36Z\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M93.6 18L124.8 0L124.8 -36L93.6 -18Z\" fill=\"#b0b0b0\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M62.4 -36L93.6 -18L124.8 -36L93.6 -54Z\" fill=\"#ffffff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"31.2\" cy=\"-36\" r=\"7\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"31.2\" y=\"-32.4\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">㉠</text><circle cx=\"93.6\" cy=\"-36\" r=\"7\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"93.6\" y=\"-32.4\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">㉡</text><path d=\"M0 58L31.2 76L62.4 58L31.2 40Z\" stroke-width=\"1.2\"/><path d=\"M31.2 40L62.4 58L93.6 40L62.4 22Z\" stroke-width=\"1.2\"/><path d=\"M62.4 22L93.6 40L124.8 22L93.6 4Z\" stroke-width=\"1.2\"/><path d=\"M62.4 58L93.6 76L124.8 58L93.6 40Z\" stroke-width=\"1.2\"/><path d=\"M93.6 40L124.8 58L156 40L124.8 22Z\" stroke-width=\"1.2\"/><path d=\"M0 2V58\" stroke-width=\"1\" stroke-dasharray=\"2.5 3\"/><path d=\"M31.2 20V76\" stroke-width=\"1\" stroke-dasharray=\"2.5 3\"/><path d=\"M62.4 2V58\" stroke-width=\"1\" stroke-dasharray=\"2.5 3\"/><path d=\"M93.6 20V76\" stroke-width=\"1\" stroke-dasharray=\"2.5 3\"/><path d=\"M156 -16V40\" stroke-width=\"1\" stroke-dasharray=\"2.5 3\"/><path d=\"M-17 23L3 11M-4 10.5L3 11L-0.5 17\" stroke-width=\"1.3\"/><text x=\"-26\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">앞</text><path d=\"M160 14L140 2M147 1.5L140 2L143.5 8\" stroke-width=\"1.3\"/><text x=\"170\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">옆</text><text x=\"93.6\" y=\"-158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#111\" stroke=\"none\">위</text><path d=\"M93.6 -154V-138M90.6 -142L93.6 -137L96.6 -142\" stroke-width=\"1.2\"/>");

  /* 확인학습 109·110: 번호와 그림이 다른 줄로 갈라지지 않게 한 묶음으로 둔다 */
  ["p164-practice-109", "p165-practice-110"].forEach(key => { const item = D["6-2i-u5-" + key]; if (!item) return;
    item.prompt = item.prompt.replace(/<p>(\(\d\))<\/p>(<svg[\s\S]*?<\/svg>)/g, '<div style="display:flex;align-items:flex-start;gap:4px"><p>$1</p>$2</div>'); });

  /* 확인학습 3단원 83·88·89·90·100: 쌓은 수와 놓인 방향을 책과 같게. rows는 앞줄부터, 왼쪽에서 오른쪽으로 쌓은 개수 */
  const cubes = (key, rows, w, h, t, drop) => {
    const item = D["6-2i-u3-" + key]; if (!item) { console.warn("그림 보정 대상 없음", key); return; }
    const cells = []; rows.forEach((row, b) => row.forEach((n, a) => n && cells.push([a, b, n])));
    const X = (a, b) => w * (a + b), Y = (a, b, z) => h * (a - b) - t * z;
    const xs = cells.flatMap(([a, b]) => [X(a, b), X(a, b) + 2 * w]);
    const ys = cells.flatMap(([a, b, n]) => [Y(a, b, n) - h, Y(a, b, 0) + h + (drop || 0)]);
    const x0 = Math.min(...xs) - 8, y0 = Math.min(...ys) - 8, W = Math.max(...xs) + 8 - x0, H = Math.max(...ys) + 8 - y0;
    const g = v => +v.toFixed(1), pt = (x, y) => `${g(x - x0)},${g(y - y0)}`;
    const top = (x, y) => [pt(x + w, y - h), pt(x + 2 * w, y), pt(x + w, y + h), pt(x, y)].join(" ");
    let out = "";
    if (drop) {
      cells.forEach(([a, b]) => { out += `<polygon points="${top(X(a, b), Y(a, b, 0) + drop)}" style="fill:#fff;stroke:#222;stroke-width:1.1px"/>`; });
      const last = rows[0].length - 1, back = rows.length - 1;
      [[X(0, 0), Y(0, 0, 0)], [X(last, 0) + w, Y(last, 0, 0) + h], [X(last, back) + 2 * w, Y(last, back, 0)]].forEach(([x, y]) => {
        out += `<line x1="${g(x - x0)}" y1="${g(y - y0)}" x2="${g(x - x0)}" y2="${g(y + drop - y0)}" style="stroke:#222;stroke-width:1.1px;stroke-dasharray:3 2.5"/>`; });
    }
    const style = c => `style="fill:${c};stroke:#222;stroke-width:1px;stroke-linejoin:round;"`;
    cells.sort((p, q) => (p[0] - p[1]) - (q[0] - q[1])).forEach(([a, b, n]) => { for (let z = 0; z < n; z++) {
      const x = X(a, b), y = Y(a, b, z + 1);
      out += `<polygon points="${top(x, y)}" ${style("#e4e4e4")}/>`
        + `<polygon points="${pt(x, y)} ${pt(x + w, y + h)} ${pt(x + w, y + h + t)} ${pt(x, y + t)}" ${style("#b4b4b4")}/>`
        + `<polygon points="${pt(x + w, y + h)} ${pt(x + 2 * w, y)} ${pt(x + 2 * w, y + t)} ${pt(x + w, y + h + t)}" ${style("#8a8a8a")}/>`;
    } });
    item.prompt = item.prompt.replace(/<svg viewBox="[^"]*"([^>]*)>[\s\S]*?<\/svg>/, (m, rest) => `<svg viewBox="0 0 ${g(W)} ${g(H)}"${rest.replace(/max-width:[\d.]+px/, `max-width:${g(W * 1.25)}px`)}>${out}</svg>`);
  };
  cubes("p128-practice-83", [[3, 3, 3, 3, 3], [3, 3, 3, 3, 3], [3, 3, 3, 3, 3]], 22.5, 13, 26);
  cubes("p128-practice-88", [[1, 1, 1], [2, 2, 2], [2, 2, 2]], 25.98, 15, 30, 98);
  cubes("p128-practice-89", [[2, 2, 2, 2], [2, 2, 2, 2]], 22.5, 13, 26);
  cubes("p128-practice-90", [[2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2]], 22.5, 13, 26);
  cubes("p130-practice-100", [[1, 2, 1], [0, 2, 2], [3, 2, 2]], 24.25, 14, 28);

  const c83 = D["6-2i-u3-p128-practice-83"];
  if (c83) {
    c83.answer = "0면 3개, 1면 14개, 2면 20개, 3면 8개, 4면 0개, 5면 0개";
    c83.solution = "<p>가로 5개, 세로 3개, 높이 3층으로 쌓았으므로 쌓기나무는 모두 5 × 3 × 3 = 45(개)입니다. 바닥면도 칠합니다.</p>"
      + "<p>0개: 겉에서 보이지 않는 안쪽에 있으므로 (5 − 2) × (3 − 2) × (3 − 2) = 3(개)</p>"
      + "<p>1개: 각 면의 가운데에 있습니다. 앞·뒤와 위·바닥에는 한 면에 3 × 1 = 3(개)씩, 양 옆에는 한 면에 1 × 1 = 1(개)씩이므로 3 × 4 + 1 × 2 = 14(개)</p>"
      + "<p>2개: 모서리에서 꼭짓점을 뺀 자리에 있으므로 (3 + 1 + 1) × 4 = 20(개)</p>"
      + "<p>3개: 꼭짓점 자리에 있으므로 8개</p>"
      + "<p>4개, 5개인 쌓기나무는 없습니다. (3 + 14 + 20 + 8 = 45)</p>";
  }
  const c100 = D["6-2i-u3-p130-practice-100"];
  if (c100) {
    const counts = [0, 0, 6, 4, 3, 2];
    c100.answer = `색칠된 면의 수 0, 1, 2, 3, 4, 5개인 쌓기나무: ${counts.map(n => n + "개").join(", ")}`;
    let nth = 0;
    c100.answerVisual = c100.answerVisual.replace(/(<td[^>]*>)\d+(<\/td>)/g, (m, open, close) => ++nth > 6 ? open + counts[nth - 7] + close : m);
    c100.solution = "<p>보이는 자리의 쌓기나무를 세면 맨 뒤 줄 (3, 2, 2), 가운데 줄 오른쪽 2칸 (2, 2), 맨 앞 줄 (1, 2, 1)로 모두 15개입니다. 쌓기나무가 15개이므로 가려져 보이지 않는 가운데 줄 왼쪽 칸은 비어 있습니다.</p>"
      + "<p>쌓기나무를 하나씩 보며 위, 바닥, 앞, 뒤, 왼쪽, 오른쪽 중 다른 쌓기나무와 맞닿지 않은 면의 수를 셉니다. 비어 있는 칸 쪽의 면도 칠해집니다.</p>"
      + "<p>맨 앞 줄: 왼쪽 5개, 가운데 1층 2개·2층 4개, 오른쪽 4개</p>"
      + "<p>가운데 줄: 가운데 칸 1층 2개·2층 2개, 오른쪽 칸 1층 2개·2층 3개</p>"
      + "<p>맨 뒤 줄: 왼쪽 1층 4개·2층 3개·3층 5개, 가운데 1층 2개·2층 2개, 오른쪽 1층 3개·2층 3개</p>"
      + "<p>따라서 색칠된 면이 0개, 1개, 2개, 3개, 4개, 5개인 쌓기나무는 차례로 0개, 0개, 6개, 4개, 3개, 2개입니다. (합 15개)</p>";
  }
})();
