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
})();
