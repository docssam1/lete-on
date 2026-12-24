// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 1에서 대조한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH37;
  if (!batch) throw new Error("6-2 실력 원문 37차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 360) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const F = (id, label) => `<g id="${id}" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${label}</g>`;

  const rollers = svg("0 0 270 180", "손잡이가 아래 왼쪽으로 이어진 비스듬한 원기둥 모양 롤러", `
    <path d="M91 37L148 94L174 120L137 144L117 120L147 101" fill="none" stroke="#222" stroke-width="2.2"/>
    <path d="M148 94L137 144L105 164L95 151L117 120" fill="none" stroke="#222" stroke-width="2.2"/>
    <path d="M105 164L92 172" stroke="#222" stroke-width="3"/><rect x="64" y="159" width="34" height="14" rx="5" fill="#666" stroke="#222" stroke-width="1.5" transform="rotate(-28 81 166)"/>
    <path d="M91 37L117 16L181 81L148 94Z" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M91 37L148 94L137 144L80 87Z" fill="#ddd" stroke="#222" stroke-width="2"/>
    <path d="M148 94L181 81L169 130L137 144Z" fill="#bbb" stroke="#222" stroke-width="2"/>
    <ellipse cx="91" cy="37" rx="15" ry="24" fill="#fff" stroke="#222" stroke-width="2" transform="rotate(-45 91 37)"/>
    <ellipse cx="148" cy="94" rx="15" ry="24" fill="#ccc" stroke="#222" stroke-width="2" transform="rotate(-45 148 94)"/>
    <path d="M91 37L148 94" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="158" y="67" font-size="15" fill="#222" stroke="none" transform="rotate(45 158 67)">15 cm</text>`);
  const cylindersPair = svg("0 0 300 170", "높이가 다른 두 원기둥 ㄱ과 ㄴ", `
    <g fill="#fff" stroke="#222" stroke-width="2"><path d="M45 74a34 12 0 0 1 68 0v56a34 12 0 0 1-68 0z"/><ellipse cx="79" cy="74" rx="34" ry="12"/><path d="M177 40a34 12 0 0 1 68 0v90a34 12 0 0 1-68 0z"/><ellipse cx="211" cy="40" rx="34" ry="12"/></g>
    <path d="M38 74v56M255 40v90" stroke="#555" stroke-width="1.5" stroke-dasharray="3 4"/><text x="10" y="110" font-size="15">8 cm</text><text x="253" y="91" font-size="15">12 cm</text><text x="79" y="158" text-anchor="middle" font-size="16">ㄱ</text><text x="211" y="158" text-anchor="middle" font-size="16">ㄴ</text>`);
  const cylinderNet = svg("0 0 300 210", "원기둥의 전개도, 직사각형과 위아래 밑면 원 두 개", `
    <rect x="50" y="54" width="190" height="100" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    <circle cx="78" cy="54" r="28" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="212" cy="154" r="28" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M50 54H240M50 154H240" stroke="#222" stroke-width="2"/><text x="78" y="18" text-anchor="middle" font-size="14">15.7 cm</text>`);
  const cylinderRadiusNet = svg("0 0 360 300", "원기둥 전개도, 세로 직사각형에 좌우 밑면 원 두 개가 붙어 있고 11cm와 18.84cm가 표시되어 있다", `
    <rect x="112" y="36" width="136" height="230" fill="#eee" stroke="#222" stroke-width="2"/>
    <circle cx="75" cy="65" r="36" fill="#ddd" stroke="#222" stroke-width="2"/><circle cx="285" cy="65" r="36" fill="#ddd" stroke="#222" stroke-width="2"/>
    <path d="M112 32Q180 2 248 32" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="180" y="20" text-anchor="middle" font-size="15">11 cm</text><text x="180" y="160" text-anchor="middle" font-size="15">18.84 cm</text>`);
  const sixCylinders = svg("0 0 480 190", "높이 8cm인 원기둥 여섯 개가 옆면을 맞대어 일렬로 붙어 있다", `
    <g fill="#eee" stroke="#222" stroke-width="1.7">${Array.from({length: 6}, (_, i) => { const x = 28 + i * 64; return `<rect x="${x}" y="64" width="64" height="78"/><ellipse cx="${x + 32}" cy="64" rx="32" ry="12" fill="#fff"/><path d="M${x} 142a32 12 0 0 0 64 0" fill="#ddd"/>`; }).join("")}</g>
    <path d="M59 64v-20" stroke="#222" stroke-width="1.5"/><text x="68" y="40" font-size="14">3 cm</text><text x="424" y="108" font-size="14">8 cm</text>`);
  const netRectangleCircle = svg("0 0 360 230", "원기둥 전개도 직사각형의 네 꼭짓점과 위아래 밑면", `
    <rect x="44" y="74" width="272" height="82" fill="#eee" stroke="#222" stroke-width="2"/>
    <circle cx="104" cy="74" r="30" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="258" cy="156" r="30" fill="#fff" stroke="#222" stroke-width="2"/>
    <text x="44" y="68" font-size="16">ㄱ</text><text x="316" y="68" font-size="16">ㄴ</text><text x="316" y="176" font-size="16">ㄷ</text><text x="44" y="176" font-size="16">ㄹ</text>
    `);
  const bankNet = svg("0 0 300 310", "한 변 31.4cm인 정사각형 안에 세 가로 구획과 대각 위치의 두 밑면 원이 있는 원기둥 전개도", `
    <rect x="35" y="25" width="230" height="230" fill="#eee" stroke="#222" stroke-width="2"/>
    <path d="M35 102H265M35 178H265" fill="none" stroke="#222" stroke-width="1.7"/>
    <circle cx="73" cy="63" r="38" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="227" cy="217" r="38" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M35 255H265" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="150" y="281" text-anchor="middle" font-size="15">31.4 cm</text>`);
  const bugCylinder = svg("0 0 320 260", "점 ㄱ과 ㄴ 및 40cm 표식이 있는 세로 원기둥", `
    <path d="M94 44a62 22 0 0 1 124 0v154a62 22 0 0 1-124 0z" fill="#555" stroke="#222" stroke-width="2"/><ellipse cx="156" cy="44" rx="62" ry="22" fill="#444" stroke="#222" stroke-width="2"/><path d="M94 198a62 22 0 0 0 124 0" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 5"/>
    <path d="M156 198L218 198" stroke="#222" stroke-width="1.7"/><circle cx="156" cy="198" r="3" fill="#222"/><text x="218" y="218" font-size="15">40 cm</text><text x="87" y="40" font-size="15">ㄱ</text><text x="84" y="211" font-size="15">ㄴ</text>`);
  const rollerMission = svg("0 0 340 210", "비스듬한 원기둥 페인트 롤러와 연결된 꺾인 손잡이", `
    <path d="M105 78L92 110L117 143L157 120L174 130" fill="none" stroke="#222" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="165" y="123" width="42" height="18" rx="6" fill="#555" stroke="#222" stroke-width="1.5" transform="rotate(-28 186 132)"/>
    <path d="M100 53L213 25L229 64L116 92Z" fill="#ddd" stroke="#222" stroke-width="2"/>
    <path d="M100 53L118 36L231 8L213 25Z" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M213 25L231 8L247 47L229 64Z" fill="#bbb" stroke="#222" stroke-width="2"/>
    <ellipse cx="100" cy="53" rx="12" ry="23" fill="#eee" stroke="#222" stroke-width="2" transform="rotate(-14 100 53)"/><ellipse cx="229" cy="47" rx="12" ry="23" fill="#bbb" stroke="#222" stroke-width="2" transform="rotate(-14 229 47)"/>
    <path d="M102 50L214 22" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="150" y="29" font-size="14" transform="rotate(-14 150 29)">18 cm</text><text x="244" y="68" font-size="14">3 cm</text>`);
  const coneNet20 = svg("0 0 400 270", "한 변 20cm 정사각형 안에 내접원과 오른쪽 아래 색칠된 사분원, 밑면 지름 5cm 표시", `
    <rect x="30" y="24" width="230" height="230" fill="none" stroke="#222" stroke-width="2"/><circle cx="145" cy="139" r="115" fill="none" stroke="#555" stroke-width="1.7" stroke-dasharray="4 4"/>
    <path d="M145 139L260 139A115 115 0 0 1 145 254Z" fill="#777" stroke="#222" stroke-width="1.5"/><path d="M145 24V254M30 139H260" fill="none" stroke="#555" stroke-width="1.5" stroke-dasharray="3 4"/>
    <text x="8" y="145" font-size="15">20 cm</text><rect x="318" y="92" width="54" height="62" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="345" cy="123" r="24" fill="#777" stroke="#222" stroke-width="1.5"/><text x="310" y="130" text-anchor="end" font-size="14">5 cm</text>`);
  const tapedCylinder = svg("0 0 300 260", "테이프가 여러 바퀴 감긴 원기둥", `
    <path d="M76 46a70 24 0 0 1 140 0v158a70 24 0 0 1-140 0z" fill="#eee" stroke="#222" stroke-width="2"/><ellipse cx="146" cy="46" rx="70" ry="24" fill="#fff" stroke="#222" stroke-width="2"/>
    <path d="M76 84a70 24 0 0 0 140 0M76 124a70 24 0 0 0 140 0M76 164a70 24 0 0 0 140 0" fill="none" stroke="#222" stroke-width="5"/><path d="M76 84a70 24 0 0 1 140 0M76 124a70 24 0 0 1 140 0M76 164a70 24 0 0 1 140 0" fill="none" stroke="#222" stroke-width="1.5"/>`);
  const wireCones = svg("0 0 410 220", "철사로 만든 원뿔 모양 2개. 왼쪽은 꼭짓점에서 내려오는 철사가 3개이고 모선이 22cm, 오른쪽은 4개이고 모선이 20cm", `
    <g fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="92" cy="172" rx="63" ry="25"/><path d="M92 40L29 172M92 40L155 172M92 40L84 196.8"/><ellipse cx="300" cy="172" rx="54" ry="21"/><path d="M300 48L246 172M300 48L354 172M300 48L282 191.8M300 48L316 151.9"/></g>
    <g fill="none" stroke="#555" stroke-width="1.5" stroke-dasharray="2 4"><path d="M97 40Q138 50 147 90M157 114Q163 140 157 168"/><path d="M305 48Q342 58 351 90M361 114Q364 142 357 169"/></g>
    <text x="132" y="107" font-size="15" fill="#222">22 cm</text><text x="338" y="107" font-size="15" fill="#222">20 cm</text>`);
  const cone10 = svg("0 0 280 220", "모선 10cm, 밑면 반지름 2.5cm인 원뿔", `
    <path d="M138 24L50 168M138 24L226 168" fill="none" stroke="#222" stroke-width="2"/><path d="M50 168A88 25 0 0 1 226 168" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/><path d="M226 168A88 25 0 0 1 50 168" fill="none" stroke="#222" stroke-width="2"/><path d="M138 168H226" stroke="#222" stroke-width="1.6"/><text x="187" y="88" font-size="15">10 cm</text><text x="148" y="192" font-size="14">2.5 cm</text>`);
  const rollingCone = svg("0 0 360 270", "원뿔이 점 O를 중심으로 원을 그리며 굴러가는 그림", `
    <circle cx="180" cy="132" r="100" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 5"/>
    <path d="M80 132L154 105a26 18 0 0 1 0 54Z" fill="#777" stroke="#222" stroke-width="2"/><ellipse cx="80" cy="132" rx="11" ry="27" fill="#ddd" stroke="#222" stroke-width="2"/><circle cx="180" cy="132" r="3.5" fill="#222"/><text x="190" y="138" font-size="16">O</text><path d="M80 132L180 132" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>`);
  const coneSectorNet = svg("0 0 500 260", "왼쪽 원뿔과 오른쪽 옆면 전개도, 원뿔의 A와 B 및 전개도의 O, A, B", `
    <path d="M102 34L48 166M102 34L156 166" fill="none" stroke="#222" stroke-width="2"/><path d="M48 166A54 19 0 0 1 156 166" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M156 166A54 19 0 0 1 48 166" fill="none" stroke="#222" stroke-width="2"/><text x="38" y="185" font-size="15">A</text><text x="158" y="185" font-size="15">B</text>
    <path d="M350 28L252 164A170 170 0 0 0 448 164Z" fill="#fff" stroke="#222" stroke-width="2"/><path d="M350 28L252 164M350 28L448 164M252 164H448M350 28V194" fill="none" stroke="#222" stroke-width="1.6"/><path d="M252 164A170 170 0 0 0 448 164" fill="none" stroke="#222" stroke-width="2"/><text x="238" y="170" font-size="15">A</text><text x="445" y="170" font-size="15">A</text><text x="343" y="220" font-size="15">B</text><text x="350" y="20" font-size="15">O</text>`);
  const coneSectorAndBase = svg("0 0 370 300", "원뿔 모선의 부채꼴 전개도와 아래쪽 밑면 원", `
    <path d="M180 30L65 112A115 115 0 0 0 295 112Z" fill="#888" stroke="#222" stroke-width="2"/><path d="M180 30L65 112M180 30L295 112" stroke="#222" stroke-width="2"/><circle cx="180" cy="193" r="48" fill="#888" stroke="#222" stroke-width="2"/>`);
  const missionCone = svg("0 0 300 230", "원뿔 밑면 뒤쪽 숨은 선을 점선으로 나타낸 그림", `
    <path d="M148 25L45 168M148 25L251 168" fill="none" stroke="#222" stroke-width="2"/><path d="M45 168A103 25 0 0 1 251 168" fill="none" stroke="#222" stroke-width="1.7" stroke-dasharray="4 4"/><path d="M251 168A103 25 0 0 1 45 168" fill="none" stroke="#222" stroke-width="2"/>`);
  const coneDottedCircle = svg("0 0 360 290", "원뿔이 점선 원을 그리며 꼭짓점 O를 중심으로 회전하는 그림", `
    <circle cx="184" cy="143" r="108" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 5"/><path d="M76 143L160 114a28 21 0 0 1 0 58Z" fill="#777" stroke="#222" stroke-width="2"/><ellipse cx="76" cy="143" rx="12" ry="29" fill="#ddd" stroke="#222" stroke-width="2"/><circle cx="184" cy="143" r="3.5" fill="#222"/><text x="194" y="149" font-size="16">O</text><path d="M76 143L184 143" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="60" y="105" font-size="14">8 cm</text>`);
  const antCone = svg("0 0 320 280", "모선 16cm와 밑면 반지름 8cm, 60도 표식이 있는 원뿔", `
    <path d="M159 26L48 206a111 30 0 0 0 222 0Z" fill="#eee" stroke="#222" stroke-width="2"/><path d="M159 26L214 206L270 206Z" fill="#888" stroke="none"/><ellipse cx="159" cy="206" rx="111" ry="30" fill="none" stroke="#222" stroke-width="2" stroke-dasharray="4 4"/><path d="M159 26L159 206M159 206L48 206" stroke="#555" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M48 206L159 26L270 206" fill="none" stroke="#222" stroke-width="3"/><path d="M48 206A35 18 0 0 1 78 188" fill="none" stroke="#222" stroke-width="1.5"/><path d="M154 201h10v10h-10Z" fill="none" stroke="#222" stroke-width="1.3"/><text x="87" y="111" font-size="15">16 cm</text><text x="90" y="196" font-size="15">60°</text><text x="56" y="235" font-size="14">8 cm</text>`);

  const entries = {
    "6-2s-u6-e1-exploration": {
      prompt: P("오른쪽과 같이 밑면의 반지름이 2cm이고 높이가 15cm인 원기둥 모양의 롤러가 있다. 이 롤러로 넓이가 2826cm²인 직사각형 모양의 벽을 칠하려고 한다. 이 벽을 모두 칠하려면 롤러는 적어도 몇 바퀴 굴려야 하는가? (원주율: 3.14)") + rollers,
      answer: "15바퀴",
      solution: P("롤러가 한 바퀴 굴러갈 때 칠하는 넓이는 밑면의 둘레와 높이의 곱이다. 벽의 넓이를 한 바퀴에 칠하는 넓이로 나누어 필요한 바퀴 수를 구한다.")
    },
    "6-2s-u6-e1-example-1": {
      prompt: P("오른쪽 그림과 같이 높이가 각각 8cm, 12cm인 원기둥 ㄱ, ㄴ가 있다. 이 원기둥을 펼쳤을 때 옆면의 넓이가 168cm²로 같다면 한 밑면의 둘레는 어느 것이 몇 cm 더 긴지 구하여라.") + cylindersPair,
      answer: "ㄱ 원기둥, 7cm",
      solution: P("옆면의 넓이를 높이로 나누어 각 원기둥의 밑면 둘레를 구한 뒤 차를 비교한다.")
    },
    "6-2s-u6-e1-example-2": {
      prompt: P("오른쪽 원기둥의 전개도에서 한 밑면의 둘레는 15.7cm이고 옆면의 넓이는 78.5cm²이다. 전개도를 접어서 만든 원기둥의 높이는 몇 cm인가? (원주율: 3.14)") + cylinderNet,
      answer: "5cm",
      solution: P("원기둥의 높이는 옆면의 넓이를 밑면의 둘레로 나누어 구한다.")
    },
    "6-2s-u6-e1-example-4": {
      prompt: P("밑면의 반지름이 3cm이고 높이가 8cm인 원기둥 6개가 있다. 이 원기둥 6개를 오른쪽 그림과 같이 맞닿게 붙여 옆면을 포장지로 감싸서 붙이려고 한다. 필요한 포장지의 넓이는 몇 cm²인가? (단, 겹쳐서 붙이는 부분은 생각하지 않으며 원주율은 3.14로 계산한다.)") + sixCylinders,
      answer: "",
      solution: ""
    },
    "6-2s-u6-e1-mission-1": {
      prompt: P("다음 원기둥의 전개도에서 한 밑면의 둘레는 31.4cm이고, 높이가 8cm일 때, 직사각형 ㄱㄴㄷㄹ의 둘레의 길이를 구하여라. (원주율: 3.14)") + netRectangleCircle,
      answer: "78.8cm",
      solution: P("전개도의 직사각형의 가로는 한 밑면의 둘레와 같고 세로는 원기둥의 높이와 같다. 직사각형의 둘레는 가로와 세로의 합의 두 배이다.")
    },
    "6-2s-u6-e1-mission-2": {
      prompt: P("다음 그림과 같이 밑면의 반지름이 5cm인 원기둥 모양의 저금통을 만들려고 한 변이 31.4cm인 정사각형 모양의 전개도를 그렸다. 저금통의 높이를 구하여라.") + bankNet,
      answer: "11.4cm",
      solution: P("정사각형의 한 변에서 위아래 밑면의 지름을 빼면 원기둥의 높이가 된다.")
    },
    "6-2s-u6-e1-mission-3": {
      prompt: P("원기둥의 ㄴ 지점에 벌레가 있다. 이 벌레가 원기둥의 옆면을 45° 각도를 유지하면서 일직선으로 기어 올라가 ㄱ 지점에 도착하면 옆면을 한 바퀴 돌게 된다. 원기둥의 높이를 구하여라. (원주율: 3.14)") + bugCylinder,
      answer: "251.2cm",
      solution: P("옆면을 펼치면 벌레가 기어간 선은 직사각형의 대각선이 된다. 45°를 이루므로 직사각형의 높이는 한 밑면의 둘레와 같다. 밑면의 반지름으로 둘레를 구한다.")
    },
    "6-2s-u6-e1-mission-4": {
      prompt: P("다음과 같은 원기둥 모양의 롤러가 있다. 이 롤러에 페인트를 묻혀 벽에 대고 한 방향으로 7바퀴 굴렸다. 페인트가 묻은 벽의 넓이를 구하여라. (원주율: 3)") + rollerMission,
      answer: "2268cm²",
      solution: P("한 바퀴에 페인트가 묻는 넓이는 롤러의 길이와 밑면의 둘레의 곱이다. 이 넓이에 굴린 바퀴 수를 곱한다.")
    },
    "6-2s-u6-e1-mission-5": {
      prompt: P("다음 원기둥의 전개도를 보고 원기둥의 한 밑면의 반지름을 구하여라. (원주율: 3.14)") + cylinderRadiusNet,
      answer: "3cm",
      solution: P("직사각형의 옆면 길이 18.84cm가 밑면의 둘레와 같으므로, 밑면의 반지름은 둘레를 원주율로 나눈 값의 절반이다.")
    },
    "6-2s-u6-e1-mission-6": {
      prompt: P("반지름이 10cm인 원기둥을 다음 그림과 같이 밑면과 평행하게 테이프로 감으려고 한다. 테이프 314cm로는 원기둥을 몇 번 감을 수 있는가? (원주율: 3.14)") + tapedCylinder,
      answer: "5번",
      solution: P("한 바퀴에 필요한 테이프 길이는 밑면의 둘레이므로, 전체 테이프 길이를 한 바퀴의 길이로 나눈다.")
    },
    "6-2s-u6-e2-example-1": {
      prompt: P("철사를 사용하여 오른쪽 그림과 같이 서로 다른 원뿔 모양 2개를 만들었다. 두 원뿔 모양을 만드는 데 사용한 철사의 길이가 각각 128.8cm로 같았다면 두 원뿔 모양에서 원 모양을 만드는 데 사용한 철사의 길이의 차는 몇 cm인가? (원주율: 3.14)") + wireCones,
      answer: "14cm",
      solution: P("왼쪽 원뿔은 모선에 22cm 철사 3개를 썼으므로 원 모양에 쓴 철사는 128.8−22×3=62.8cm이다. 오른쪽 원뿔은 20cm 철사 4개를 썼으므로 128.8−20×4=48.8cm이다. 따라서 차는 62.8−48.8=14cm이다.")
    },
    "6-2s-u6-e2-example-2": {
      prompt: P("오른쪽 그림은 모선의 길이가 10cm, 밑면의 반지름의 길이가 2.5cm인 원뿔이다. 이 원뿔의 옆면을 전개도로 나타내면 중심각의 크기는 몇 도인가? (원주율: 3.14)") + cone10,
      answer: "90°",
      solution: P("옆면 전개도의 부채꼴 호의 길이는 밑면의 둘레와 같다. 부채꼴의 중심각은 밑면 둘레와 모선 길이인 원의 둘레의 비로 구한다.")
    },
    "6-2s-u6-e2-example-3": {
      prompt: P("오른쪽 그림은 밑면의 둘레의 길이가 62.8cm인 원뿔을 평면 위에서 굴려서 도형을 만들었다. 원뿔은 점 O를 중심으로 3회전하여 처음의 위치에 돌아왔다면 모선의 길이는 몇 cm인가? (원주율: 3.14)") + rollingCone,
      answer: "",
      solution: ""
    },
    "6-2s-u6-e2-example-4": {
      prompt: P("오른쪽 그림은 원뿔과 원뿔의 옆면의 전개도이다. 점 A에서 출발하여 옆면을 한 바퀴 돌아 다시 A에 돌아오는 곡선 중에서 가장 짧은 곡선을 전개도에 나타내어라.") + coneSectorNet,
      answer: "",
      solution: ""
    },
    "6-2s-u6-e2-mission-1": {
      prompt: P("다음 그림은 원뿔의 한 모선과 밑면인 원을 잘라서 펼쳐 놓은 것이다. 이 그림의 전체 둘레는 84.8cm이고 밑면의 둘레는 30.5cm이다. 원뿔의 모선의 길이는 몇 cm인가? (원주율: 3.14)") + coneSectorAndBase,
      answer: "11.9cm",
      solution: P("전체 둘레에서 부채꼴 호와 밑면 원의 둘레를 빼면 모선 두 개의 길이가 남는다. 남은 길이를 2로 나눈다.")
    },
    "6-2s-u6-e2-mission-2": {
      prompt: P("다음 그림은 모선의 길이가 12cm, 밑면의 반지름의 길이가 4cm인 원뿔이다. 이 원뿔의 옆면을 전개도로 나타내면 중심각의 크기는 몇 도인가? (원주율: 3.14)") + missionCone,
      answer: "120°",
      solution: P("밑면의 둘레는 8πcm이고 모선 길이 12cm인 원의 둘레는 24πcm이다. 두 길이의 비는 1:3이므로 전개도의 중심각은 360°의 1/3이다.")
    },
    "6-2s-u6-e2-mission-3": {
      prompt: P("밑면의 반지름의 길이가 8cm인 원뿔은 원뿔의 꼭짓점을 중심으로 하여 3바퀴 돌면 다음 그림과 같은 점선으로 된 원을 그리며 처음 장소로 돌아온다고 한다. 이때, 원뿔의 옆면을 전개도로 나타내면 그 중심각의 크기는 몇 도인가? (원주율: 3.14)") + coneDottedCircle,
      answer: "120°",
      solution: P("세 바퀴에 해당하는 회전각이 한 바퀴의 각도이므로 전개도의 중심각은 360°를 3으로 나누어 구한다.")
    },
    "6-2s-u6-e2-mission-5": {
      prompt: P("다음 그림과 같이 정사각형 모양의 종이 위에 도형을 그린 후 색칠한 부분을 오려서 원뿔의 전개도를 만들었다. 전개도로 만든 원뿔의 모선의 길이를 구하여라. (원주율: 3.14)") + coneNet20,
      answer: "10cm",
      solution: P("색칠한 옆면 전개도는 반지름이 정사각형의 반인 부채꼴이므로 그 반지름이 원뿔의 모선 길이이다.")
    },
    "6-2s-u6-e2-mission-6": {
      prompt: P("다음과 같은 원뿔을 개미가 굵은 선을 따라 올라갔다가 내려왔다. 개미가 움직인 거리는 몇 cm인가? (단, 개미의 크기는 무시한다.)") + antCone,
      answer: "32cm",
      solution: P("굵은 선은 길이가 16cm인 모선을 따라 올라간 뒤 같은 길이의 모선을 따라 내려오는 경로이다.")
    }
  };

  root.HSE_SILRYEOK_BATCH37_ORIGINALS = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of batch.items) {
    if (review.sourceReadable === false) continue;
    const item = entries[review.sourceItemId];
    if (!item) throw new Error(`37차 원문 지문을 찾지 못했습니다: ${review.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`검증된 37차 원문에 정답·풀이가 없습니다: ${review.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 유지 문항에 답 또는 풀이가 노출됩니다: ${review.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
