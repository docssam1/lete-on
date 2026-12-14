// 2026-12-14 (Sonnet): 6-2 실력 4단원 잠긴 본책 36문항 재검수. 원본 확대 재판독 후 20개를 열고 16개는 잠금을 유지한다.
// 이 파일은 원문(HSE_TEXTBOOK_ORIGINALS)과 검수 판정을 함께 싣는다. 기존 review-batch·originals 묶음보다 뒤에 실려 앞의 판정·원문을 덮어쓴다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET_U4 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const svgBox = (viewBox, label, max, body) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 14, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="#222" stroke="none"${extra}>${s}</text>`;
  const ln = (a, b, c, d, extra = "") => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#222" stroke-width="1.5"${extra}/>`;

  // 개념탐구 6이 아니라 Mission 6(e1): 한 변이 1인 정사각형 6개를 이은 직사각형, 대각선, 색칠한 두 사다리꼴
  const squaresDiagonal = svgBox("0 0 330 100", "한 변의 길이가 1인 정사각형 6개를 이어 붙인 직사각형과 왼쪽 위 꼭짓점에서 오른쪽 아래 꼭짓점까지의 선분. 둘째 칸과 다섯째 칸의 선분 아래쪽이 색칠되어 있고 각각 ㉮, ㉯",
    330, `<polygon points="60,28.33 110,36.67 110,70 60,70" fill="#555" stroke="none"/><polygon points="210,53.33 260,61.67 260,70 210,70" fill="#555" stroke="none"/>`
    + `<rect x="10" y="20" width="300" height="50" fill="none" stroke="#222" stroke-width="1.5"/>`
    + [60, 110, 160, 210, 260].map(x => ln(x, 20, x, 70)).join("") + ln(10, 20, 310, 70)
    + T(77, 55, "㉮", 15, ' fill="#fff"') + T(228, 88, "㉯", 15) + ln(235, 72, 235, 66));

  const cuboid = svgBox("0 0 190 135", "점선으로 보이지 않는 모서리를 나타낸 직육면체", 190,
    `<path d="M15 50H131V125H15Z" fill="white" stroke="#222" stroke-width="1.5"/><path d="M15 50L52 17H168L131 50" fill="white" stroke="#222" stroke-width="1.5"/><path d="M131 50L168 17V92L131 125" fill="white" stroke="#222" stroke-width="1.5"/>`
    + `<path d="M15 125L52 92V17M52 92H168" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/>`);

  const rectSplit = svgBox("0 0 300 150", "직사각형 ㄱㄴㄷㄹ을 위의 ㅁ과 아래의 ㅂ을 잇는 선분으로 나눈 두 사다리꼴 (가), (나)", 300,
    `<path d="M30 25H270V115H30Z" fill="white" stroke="#222" stroke-width="1.5"/>` + ln(116, 25, 188, 115)
    + T(17, 22, "ㄱ", 15) + T(274, 22, "ㄹ", 15) + T(17, 132, "ㄴ", 15) + T(274, 132, "ㄷ", 15) + T(110, 19, "ㅁ", 15) + T(182, 132, "ㅂ", 15)
    + T(68, 76, "(가)", 16) + T(205, 76, "(나)", 16));

  const triangleSplit = svgBox("0 0 210 250", "삼각형 ㄱㄴㄷ의 변 ㄱㄷ 위의 점 ㄹ과 선분 ㄴㄹ 위의 점 ㅁ을 이어 세 삼각형 ㉮, ㉯, ㉰로 나눈 그림", 210,
    `<path d="M30 20L59.75 221H191Z" fill="white" stroke="#222" stroke-width="1.5"/>` + ln(59.75, 221, 103.2, 111.4) + ln(30, 20, 86.9, 152.5)
    + T(22, 14, "ㄱ", 15) + T(44, 240, "ㄴ", 15) + T(195, 240, "ㄷ", 15) + T(108, 112, "ㄹ", 15) + T(91, 160, "ㅁ", 15)
    + `<circle cx="58" cy="150" r="8" fill="white" stroke="#222" stroke-width="1"/>` + T(53, 155, "가", 11)
    + `<circle cx="84" cy="112" r="8" fill="white" stroke="#222" stroke-width="1"/>` + T(79, 117, "나", 11)
    + `<circle cx="125" cy="186" r="8" fill="white" stroke="#222" stroke-width="1"/>` + T(120, 191, "다", 11));

  const trapezoidPoint = svgBox("0 0 200 170", "사다리꼴 ㄱㄴㄷㄹ의 변 ㄹㄷ 위에 점 ㅁ을 잡아 선분 ㄴㅁ으로 도형 가와 도형 나로 나눈 그림. 도형 나는 삼각형 ㄴㅁㄷ", 200,
    `<polygon points="30,140 141.7,86.9 150,140" fill="#d9d9d9" stroke="none"/><path d="M30 140L58 25H132L150 140Z" fill="none" stroke="#222" stroke-width="1.5"/>` + ln(30, 140, 141.7, 86.9)
    + T(48, 20, "ㄱ", 15) + T(134, 20, "ㄹ", 15) + T(16, 150, "ㄴ", 15) + T(154, 152, "ㄷ", 15) + T(148, 90, "ㅁ", 15)
    + T(78, 82, "가", 16) + T(112, 128, "나", 16));

  const originals = {
    "6-2s-u4-e1-exploration": {
      prompt: P(`(1) ${F(3, 7)}:${F(5, 8)}=9:□일 때, □ 안에 알맞은 수를 구하여라.`) + P(`(2) 다음 비를 간단한 자연수의 비로 나타내어라.`)
        + P(`① 0.27:0.81　② ${M(2, 1, 4)}:${M(5, 2, 5)}`) + P(`③ ${M(2, 3, 5)}:1.8　④ 6.5:${M(8, 1, 2)}`),
      answer: `(1) 13 1/8, (2) ① 1:3, ② 5:12, ③ 13:9, ④ 13:17`,
      solution: P(`(1) 앞의 비의 전항 ${F(3, 7)}에 21을 곱하면 9이므로 □=${F(5, 8)}×21=${M(13, 1, 8)}이다.`) + P(`(2) ① 0.27:0.81=27:81=1:3 ② ${M(2, 1, 4)}:${M(5, 2, 5)}=${F(9, 4)}:${F(27, 5)}=45:108=5:12 ③ ${M(2, 3, 5)}:1.8=2.6:1.8=26:18=13:9 ④ 6.5:${M(8, 1, 2)}=${F(13, 2)}:${F(17, 2)}=13:17`),
      resultContract: "multi-part"
    },
    "6-2s-u4-e1-mission-6": {
      prompt: P(`다음은 한 변의 길이가 1인 정사각형 6개를 이어 붙인 것이다. 이때, ㉮와 ㉯의 넓이의 비를 간단한 자연수의 비로 나타내어라.`) + squaresDiagonal,
      answer: "3:1",
      solution: P(`선분은 정사각형 6개를 가로질러 한 칸마다 높이가 ${F(1, 6)}씩 낮아진다. ㉮는 높이가 ${F(5, 6)}, ${F(4, 6)}인 사다리꼴이므로 넓이가 (${F(5, 6)}+${F(4, 6)})×1÷2=${F(9, 12)}이고, ㉯는 높이가 ${F(2, 6)}, ${F(1, 6)}인 사다리꼴이므로 넓이가 (${F(2, 6)}+${F(1, 6)})×1÷2=${F(3, 12)}이다. 따라서 ㉮:㉯=9:3=3:1이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-1": {
      prompt: P(`다음 비례식에서 □ 안에 알맞은 수를 구하여라.`) + P(`(1) 8:6+□=56:105`) + P(`(2) □+7:2×□+6=6:7`) + P(`(3) 3×□−600:2×□−100=6:5`) + P(`(4) 5×□+6:4×□−9=3:2`),
      answer: `(1) 9, (2) 2 3/5, (3) 800, (4) 19 1/2`,
      solution: P(`(1) 8×7=56이므로 (6+□)×7=105, 6+□=15, □=9이다.`) + P(`(2) 외항의 곱과 내항의 곱이 같으므로 (□+7)×7=(2×□+6)×6, 7×□+49=12×□+36, 5×□=13, □=${M(2, 3, 5)}이다.`) + P(`(3) (3×□−600)×5=(2×□−100)×6, 15×□−3000=12×□−600, 3×□=2400, □=800이다.`) + P(`(4) (5×□+6)×2=(4×□−9)×3, 10×□+12=12×□−27, 2×□=39, □=${M(19, 1, 2)}이다.`),
      resultContract: "multi-part"
    },
    "6-2s-u4-e3-mission-1": {
      prompt: P(`진형이와 진성이가 200m 자유형 대회에 참가했다. 시합이 시작되고 3분 30초 후에 진형이가 결승점에 도착했을 때, 진성이는 결승점까지 25m 남았다면 진성이의 200m 기록은 몇 분이 되겠는가? (단, 두 사람은 일정한 빠르기로 수영한다.)`),
      answer: "4분",
      solution: P(`3분 30초는 ${M(3, 1, 2)}분이다. 같은 시간 동안 진성이는 200−25=175m를 갔으므로 175:${F(7, 2)}=200:□이다. 175×□=${F(7, 2)}×200=700, □=4이므로 진성이의 기록은 4분이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-3": {
      prompt: P(`어제까지 언니와 동생의 통장에 예금된 금액의 비는 5:3이었으나 오늘 언니가 75000원을 찾고 동생은 10000원을 저금하여 통장에 예금된 금액의 비가 3:4가 되었다. 현재 언니의 통장에는 얼마가 남아 있는가?`),
      answer: "75000원",
      solution: P(`어제 언니와 동생의 예금을 (5×□)원, (3×□)원이라 하면 (5×□−75000):(3×□+10000)=3:4이다. (5×□−75000)×4=(3×□+10000)×3, 20×□−300000=9×□+30000, 11×□=330000, □=30000이다. 현재 언니의 통장에는 5×30000−75000=75000원이 남아 있다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-6": {
      prompt: P(`어느 직육면체에서 밑면의 가로와 세로의 길이의 합은 13cm이고, 가로와 높이의 길이의 합은 12cm이다. 또 세로와 높이의 길이의 비가 9:6.75일 때, 이 직육면체의 겉넓이를 구하여라.`) + cuboid,
      answer: "150cm²",
      solution: P(`(가로+세로)−(가로+높이)=13−12=1이므로 세로−높이=1cm이다. 세로:높이=9:6.75=4:3이므로 세로는 4cm, 높이는 3cm이고 가로는 13−4=9cm이다. 겉넓이는 (9×4+4×3+9×3)×2=150cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e4-example-1": {
      prompt: P(`${F(1, "㉠")}:${F(1, "㉢")}=2:3, ${F("㉠", 3)}:㉡=${M(3, 1, 5)}:${M(7, 1, 5)}일 때 ㉠:㉡:㉢을 간단한 자연수의 연비로 나타내어라.`),
      answer: "12:9:8",
      solution: P(`${F(1, "㉠")}:${F(1, "㉢")}=2:3이므로 ㉠:㉢=3:2이다. ${F("㉠", 3)}:㉡=${F(16, 5)}:${F(36, 5)}=4:9이므로 ㉠:㉡=12:9=4:3이다. ㉠이 3과 4의 최소공배수 12가 되도록 맞추면 ㉠:㉡:㉢=12:9:8이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-example-4": {
      prompt: P(`가, 나, 다 세 개의 원 모양의 바퀴가 맞닿아 돌고 있다. 가와 다의 둘레의 길이의 비는 15:16이고 나와 다의 둘레의 길이의 비는 25:18이다. 가, 나, 다 세 개의 바퀴의 회전수를 간단한 자연수의 연비로 나타내어라.`),
      answer: "80:54:75",
      solution: P(`다의 둘레를 16과 18의 최소공배수 144로 맞추면 가:다=135:144, 나:다=200:144이므로 둘레의 연비는 가:나:다=135:200:144이다. 맞닿아 도는 바퀴의 회전수는 둘레에 반비례하므로 ${F(1, 135)}:${F(1, 200)}:${F(1, 144)}에 10800을 곱하면 80:54:75이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-1": {
      prompt: P(`다음을 보고 가:나:다를 간단한 자연수의 연비로 나타내어라.`) + L(`가 ÷ 3 = 나 ÷ ${M(2, 1, 4)},　가 ÷ 6 = 다 ÷ 2.5`),
      answer: "12:9:5",
      solution: P(`가 ÷ 3 = 나 ÷ ${F(9, 4)}이므로 가:나=3:${F(9, 4)}=12:9이다. 가 ÷ 6 = 다 ÷ 2.5이므로 가:다=6:2.5=12:5이다. 따라서 가:나:다=12:9:5이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-2": {
      prompt: P(`다음 그림은 직사각형 ㄱㄴㄷㄹ을 (가), (나) 두 개의 사다리꼴로 나눈 것이다. 선분 ㄱㅁ과 선분 ㄹㅁ의 비는 2:5이고, 선분 ㄹㅁ과 선분 ㅂㄷ의 비는 2:1일 때, 사다리꼴 (가)와 (나)의 넓이의 비를 간단한 자연수의 비로 나타내어라.`) + rectSplit,
      answer: "13:15",
      solution: P(`ㄱㅁ:ㅁㄹ=2:5=4:10, ㅁㄹ:ㅂㄷ=2:1=10:5이므로 ㄱㅁ=4, ㅁㄹ=10, ㅂㄷ=5로 놓을 수 있다. 윗변 ㄱㄹ=14이므로 아랫변 ㄴㄷ도 14이고 ㄴㅂ=14−5=9이다. 두 사다리꼴의 높이가 같으므로 넓이의 비는 (4+9):(10+5)=13:15이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-1": {
      prompt: P(`둘레의 길이가 60cm인 직각삼각형이 있다. 세 변 ㉠, ㉡, ㉢의 길이의 비가 ${F(2, 15)}:${F(1, 10)}:${F(1, 6)}일 때, 삼각형의 넓이를 구하여라.`),
      answer: "150cm²",
      solution: P(`${F(2, 15)}:${F(1, 10)}:${F(1, 6)}에 30을 곱하면 4:3:5이다. 둘레가 60cm이므로 세 변은 각각 60×${F(4, 12)}=20cm, 15cm, 25cm이다. 가장 긴 변이 빗변이므로 직각을 낀 두 변은 20cm, 15cm이고 넓이는 20×15÷2=150cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-2": {
      prompt: P(`세 수 가, 나, 다가 있다. 가:나=3:2이고, 나의 ${F(1, 4)}은 다의 ${F(3, 5)}와 같다. 세 수 가, 나, 다의 평균이 262.5일 때, 나의 값을 구하여라.`),
      answer: "270",
      solution: P(`나×${F(1, 4)}=다×${F(3, 5)}이므로 나:다=${F(3, 5)}:${F(1, 4)}=12:5이다. 가:나=3:2=18:12이므로 가:나:다=18:12:5이다. 세 수의 합은 262.5×3=787.5이므로 나는 787.5×${F(12, 35)}=270이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-4": {
      prompt: P(`가로와 세로의 비가 5:3이고 가로와 높이의 비가 10:7인 직육면체가 있다. 이 직육면체의 모든 모서리의 합이 460cm일 때, 부피를 구하여라.`),
      answer: "52500cm³",
      solution: P(`가로:세로=5:3=10:6이고 가로:높이=10:7이므로 가로:세로:높이=10:6:7이다. 모든 모서리의 합은 (가로+세로+높이)×4이므로 가로+세로+높이=115cm이고, 23이 115cm이므로 한 칸은 5cm이다. 가로 50cm, 세로 30cm, 높이 35cm이므로 부피는 50×30×35=52500cm³이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-6": {
      prompt: P(`오른쪽 그림에서 선분 ㄴㅁ과 선분 ㅁㄹ의 길이의 비는 5:3, 선분 ㄱㄹ과 선분 ㄹㄷ의 길이의 비는 4:4.8이다. 삼각형 ㄱㄴㄷ의 넓이가 264cm²일 때, 삼각형 ㉮의 넓이를 구하여라.`) + triangleSplit,
      answer: "75cm²",
      solution: P(`ㄱㄹ:ㄹㄷ=4:4.8=5:6이므로 삼각형 ㄱㄴㄹ의 넓이는 264×${F(5, 11)}=120cm²이다. 삼각형 ㄱㄴㄹ에서 ㄴㅁ:ㅁㄹ=5:3이므로 삼각형 ㉮의 넓이는 120×${F(5, 8)}=75cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-example-2": {
      prompt: P(`인혜네 학교 6학년 남학생과 여학생 수의 비는 10:7이었다. 이번 달에 여학생 몇 명이 전학 가서 남학생과 여학생 수의 비가 5:3이 되었고, 전체 학생 수는 192명이 되었다. 이번 달에 전학 간 여학생은 몇 명인가?`),
      answer: "12명",
      solution: P(`전학 간 뒤 남학생은 192×${F(5, 8)}=120명, 여학생은 72명이다. 남학생 수는 변하지 않았으므로 처음에는 남학생 120명에 여학생이 120×${F(7, 10)}=84명이었다. 전학 간 여학생은 84−72=12명이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-1": {
      prompt: P(`갑이 180만 원, 을이 120만 원을 투자하여 이익금 80만 원을 받았다. 이 이익금을 갑과 을에게 투자한 금액의 비로 나누어 주려고 한다. 갑과 을이 같은 비율로 다시 투자할 때 을이 받을 수 있는 이익금이 160만 원이 되려면 을은 얼마를 투자해야 하는가? (단, 투자한 금액에 대한 이익금의 비율은 일정하다.)`),
      answer: "600만 원",
      solution: P(`을이 처음에 받은 이익금은 80×${F(120, 300)}=32만 원이다. 투자한 금액에 대한 이익금의 비율이 일정하므로 이익금을 160만 원으로 만들려면 투자 금액이 160÷32=5배가 되어야 한다. 따라서 을은 120×5=600만 원을 투자해야 한다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-2": {
      prompt: P(`강당에 있는 남학생 수와 여학생 수의 비는 7:6이다. 잠시 후, 남학생 몇 명이 더 강당에 와서 남학생 수와 여학생 수의 비가 9:7이 되었다. 지금 강당에 있는 학생이 모두 96명이라면 처음 강당에 있던 남학생은 몇 명인가?`),
      answer: "49명",
      solution: P(`지금 남학생은 96×${F(9, 16)}=54명, 여학생은 42명이다. 여학생 수는 변하지 않았으므로 처음 비 7:6에서 여학생 6이 42명이고, 처음 남학생은 42×${F(7, 6)}=49명이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-4": {
      prompt: P(`사과, 배, 감을 합하여 64개를 사고 44400원을 냈다. 사과, 배, 감의 개수의 비는 5:7:4이고, 사과, 배, 감 한 개 값의 비는 2:4:9일 때, 감 한 개의 값은 얼마인가?`),
      answer: "1350원",
      solution: P(`개수는 사과 64×${F(5, 16)}=20개, 배 28개, 감 16개이다. 한 개의 값을 2, 4, 9로 놓으면 전체 값은 2×20+4×28+9×16=296이고, 이것이 44400원이므로 1이 44400÷296=150원이다. 감 한 개의 값은 9×150=1350원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-5": {
      prompt: P(`오른쪽 그림과 같은 사다리꼴 ㄱㄴㄷㄹ에서 선분 ㄹㄷ 위에 (선분 ㄹㅁ):(선분 ㅁㄷ)=7:6이 되도록 점 ㅁ을 찍었다. 점 ㅁ과 점 ㄴ을 연결하여 생긴 도형 가와 도형 나의 넓이의 비는 5:2이다. 선분 ㄱㄹ과 선분 ㄴㄷ의 길이의 합이 126cm일 때, 선분 ㄴㄷ의 길이는 몇 cm인가?`) + trapezoidPoint,
      answer: "78cm",
      solution: P(`사다리꼴의 높이를 h라 하면 사다리꼴의 넓이는 (ㄱㄹ+ㄴㄷ)×h÷2이고 도형 나(삼각형 ㄴㅁㄷ)의 넓이는 그 ${F(2, 7)}이다. 삼각형 ㄴㄹㄷ의 넓이는 ㄴㄷ×h÷2이고, 삼각형 ㄴㅁㄷ은 그 ${F(6, 13)}이다. 따라서 ㄴㄷ×${F(6, 13)}=(ㄱㄹ+ㄴㄷ)×${F(2, 7)}=126×${F(2, 7)}=36이고 ㄴㄷ=36×${F(13, 6)}=78cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e6-mission-6": {
      prompt: P(`길이가 다른 3개의 막대 ㉮, ㉯, ㉰로 수조에 들어있는 물의 높이를 쟀더니 물 위로 나온 막대의 길이는 각각 막대의 ${F(1, 4)}, ${F(1, 10)}, ${F(2, 5)}였다. 3개의 막대의 길이의 합이 2.22m일 때, 물의 높이는 몇 cm인가?`),
      answer: "54cm",
      solution: P(`물에 잠긴 길이는 모두 물의 높이이므로 ㉮×${F(3, 4)}=㉯×${F(9, 10)}=㉰×${F(3, 5)}이다. ㉮:㉯:㉰=${F(4, 3)}:${F(10, 9)}:${F(5, 3)}=12:10:15이고 막대의 길이의 합 222cm가 37이므로 한 칸은 6cm이다. ㉮는 72cm이므로 물의 높이는 72×${F(3, 4)}=54cm이다.`),
      resultContract: "single-value"
    }
  };

  const tag = " 2026-12-14 재검수.";
  const releasedReason = "원본을 크게 확대해 원문 문장·수·단위·그림을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const open = (id, contract, note) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract, reason: releasedReason + (note || ""), transcriptionFixed: Boolean(note) });
  const hold = (id, readable, independent, handwriting, contract, reason) => ({ sourceItemId: id, candidateTypeId: null, sourceReadable: readable, verified: false, independent, handwriting, contract, reason: "확인 필요: " + reason + tag });

  const items = [
    open("6-2s-u4-e1-exploration", "multi-part"),
    hold("6-2s-u4-e1-example-4", true, true, "mismatch", "single-value", "원문 그림·수를 다시 대조하고 독립 계산했으나 책의 필기 답이 독립 계산과 달라 잠금을 유지합니다."),
    open("6-2s-u4-e1-mission-6", "single-value", " 도형의 인쇄선은 필기와 구분해 읽음."),
    hold("6-2s-u4-e2-exploration", false, true, "unclear", "multi-part", "소문항 일부(②~④)에는 책의 필기 답이 없고 (1)에는 틀렸다는 표시가 있어 소문항별 대조를 끝내지 못했습니다."),
    hold("6-2s-u4-e2-example-3", true, true, "unclear", "single-value", "책의 필기 풀이가 최종 답에 닿지 않아 독립 계산과 대조하지 못했습니다."),
    hold("6-2s-u4-e2-example-4", true, true, "unclear", "single-value", "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e2-mission-1", "multi-part", " 네 소문항 모두 필기 답과 일치. (3)번은 지운 값 옆에 다시 쓴 값을 기준으로 함."),
    hold("6-2s-u4-e3-example-1", true, true, "unclear", "single-value", "책의 필기 풀이가 지워져 최종 답을 판독할 수 없어 대조하지 못했습니다."),
    hold("6-2s-u4-e3-example-2", true, true, "unclear", "single-value", "책에 최종 답이 없고 필기 메모만 있어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e3-mission-1", "single-value"),
    open("6-2s-u4-e3-mission-3", "single-value", " 필기 답 숫자의 가로획 끝이 꺾여 다른 숫자처럼 보이므로 확대해 다시 읽음."),
    open("6-2s-u4-e3-mission-6", "single-value", " 그림은 인쇄된 윤곽·점선만 옮기고 필기로 쓴 길이는 넣지 않음."),
    hold("6-2s-u4-e4-exploration", false, true, "unclear", "single-value", "책의 필기가 최종 답에 닿지 않아 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e4-example-1", "ordered-list", " 둘째 분수의 분자 글자가 필기와 겹쳐 있으나 풀이 구조상 ㉠으로 읽음."),
    hold("6-2s-u4-e4-example-3", false, true, "match", "ordered-list", "문장 중간의 글자가 필기에 완전히 가려져 원문 전사를 확정하지 못했습니다."),
    open("6-2s-u4-e4-example-4", "ordered-list", " 전사 수정: 둘레의 비를 준 두 바퀴를 가·나가 아니라 가·다로 바로잡음."),
    open("6-2s-u4-e4-mission-1", "ordered-list", " 전사 수정: 첫 식의 나누는 수를 분수가 아닌 자연수로 바로잡음."),
    open("6-2s-u4-e4-mission-2", "single-value", " 전사 수정: 선분 이름과 두 번째 비의 짝을 인쇄된 대로 바로잡음."),
    hold("6-2s-u4-e5-exploration", true, true, "mismatch", "multi-part", "첫 소문항의 책 필기 답이 독립 계산과 달라 잠금을 유지합니다."),
    hold("6-2s-u4-e5-example-2", false, true, "unclear", "single-value", "책의 필기 풀이가 최종 답에 닿지 않고 수직선 점 표식도 필기와 겹쳐 확정하지 못했습니다."),
    hold("6-2s-u4-e5-example-4", false, false, "unclear", "single-value", "도형의 인쇄 선·점 표식이 필기에 가려 원문 그림과 조건을 확정하지 못했습니다."),
    open("6-2s-u4-e5-mission-1", "single-value", " 필기로 그린 삼각형은 원본 인쇄 그림이 아니므로 옮기지 않음."),
    open("6-2s-u4-e5-mission-2", "single-value", " 전사 수정: 합이 아니라 평균."),
    open("6-2s-u4-e5-mission-4", "single-value", " 필기로 그린 직육면체는 원본 인쇄 그림이 아니므로 옮기지 않음."),
    open("6-2s-u4-e5-mission-6", "single-value"),
    hold("6-2s-u4-e6-exploration", true, true, "mismatch", "single-value", "원문을 다시 대조하고 독립 계산했으나 책의 필기 풀이 결과가 독립 계산과 달라 잠금을 유지합니다."),
    hold("6-2s-u4-e6-example-1", true, true, "unclear", "single-value", "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e6-example-2", "single-value"),
    hold("6-2s-u4-e6-example-3", true, true, "unclear", "single-value", "책의 필기 풀이가 최종 답에 닿지 않아 독립 계산과 대조하지 못했습니다."),
    hold("6-2s-u4-e6-example-4", true, true, "unclear", "multi-part", "책에 필기 풀이·답이 없어 독립 계산과 대조하지 못했습니다."),
    open("6-2s-u4-e6-mission-1", "single-value"),
    open("6-2s-u4-e6-mission-2", "single-value"),
    hold("6-2s-u4-e6-mission-3", false, false, "unclear", "single-value", "지문 일부의 수가 필기에 가려져 원문 전사를 확정하지 못했습니다."),
    open("6-2s-u4-e6-mission-4", "single-value"),
    open("6-2s-u4-e6-mission-5", "single-value", " 그림의 가·나 이름은 필기에 가려 있어 풀이 구조로 확정."),
    open("6-2s-u4-e6-mission-6", "single-value")
  ];

  const integrityPatch = {};

  function apply() {
    if (items.length !== 36 || new Set(items.map(item => item.sourceItemId)).size !== 36) throw new Error("Sonnet U4 검수 묶음은 36개 문항이어야 합니다.");
    for (const item of items.filter(entry => entry.verified)) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet U4 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet U4 잠금 상태 오류: ${review.sourceItemId}`);
      const original = originals[review.sourceItemId];
      if (review.verified) {
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
          ...original, sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
          independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
        };
      }
      else if (root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId]) {
        // 잠긴 문항에 예전 저장 답이 남아 있으면 비워 답이 노출되지 않게 한다.
        root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = { ...root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId], answer: "", solution: "" };
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.verified ? true : Boolean(type.fixedOriginalRegistered);
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, originals, integrityPatch, apply };
  return api;
});
