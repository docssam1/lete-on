(function (root) {
  "use strict";

  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const number = value => `<mn>${value}</mn>`;
  const frac = (n, d, paired = false) => `<mfrac${paired ? ' class="paper-board-paired"' : ""}><mn>${n}</mn><mn>${d}</mn></mfrac>`;
  const power = (base, exp) => `<msup><mn>${base}</mn><mn>${exp}</mn></msup>`;
  const productDenominator = (a, b) => `<mfrac><mn>1</mn><mrow><mn>${a}</mn><mo>×</mo><mn>${b}</mn></mrow></mfrac>`;
  const multiply = "<mo>×</mo>";
  const plus = "<mo>+</mo>";
  const minus = "<mo>−</mo>";
  const equals = "<mo>=</mo>";
  const open = "<mo>(</mo>";
  const close = "<mo>)</mo>";

  const factorial = n => number(n) + "<mo>!</mo>";
  const digitSum = "<mi>A</mi>" + plus + "<mi>B</mi>";
  const packColumns = [tr("전체", "Total", "总数"), tr("3개 묶음", "Packs of 3", "3个一包"), tr("7개 묶음", "Packs of 7", "7个一包")];
  const sequenceCrop = [65, 328, 290, 57];
  const sequenceArcs = [
    "M253 372 Q258 383 266 372 l-3 1 m3 -1 l-1 3",
    "M266 372 Q271 383 278 372 l-3 1 m3 -1 l-1 3",
    "M278 372 Q283 383 291 372 l-3 1 m3 -1 l-1 3",
    "M291 372 Q298 383 305 372 l-3 1 m3 -1 l-1 3",
    "M305 372 Q311 383 321 372 l-3 1 m3 -1 l-1 3"
  ];
  const cluesCrop = [82, 148, 441, 128];
  const primaryFour = tr("4학년", "Primary 4", "小四");
  const target = tr("찾는 학생", "Matches both", "两项都符合");
  const schoolColumns = [tr("학생", "Student", "学生"), tr("학교", "School", "学校"), tr("학년", "Level", "年级")];
  const schoolRows = [
    ["Hailey", "Bright", "—"],
    ["Lydia", "—", primaryFour],
    ["Julia", "Bright", "—"],
    ["Asher", "—", "—"],
    ["Charles", "—", primaryFour]
  ];
  const voteColumns = [tr("결과", "Outcome", "结果"), "Amelia", "Diana"];
  const voteCaption = tr("현재 표 + 새 표 = 최종 득표", "Votes counted + new votes = final total", "已点算票数＋新得票数＝最终票数");
  const tiedVotes = [tr("동률", "Tie", "同票"), "90 + 44 = 134", "78 + 56 = 134"];
  const winningVotes = [tr("승리", "Win", "胜出"), "90 + 45 = 135", "78 + 55 = 133"];

  const divide = "<mo>÷</mo>";
  const mathGap = '<mspace width=".85em"/>';
  const percent = "<mo>%</mo>";
  const unit = value => `<mtext> ${value}</mtext>`;
  const line = (x1, y1, x2, y2, ink = "") => ["line", { x1, y1, x2, y2, class: ink }];
  const rect = (x, y, width, height, ink = "") => ["rect", { x, y, width, height, class: ink }];
  const path = (d, ink = "") => ["path", { d, class: ink }];
  const label = (x, y, value) => ["text", { x, y, "text-anchor": "middle" }, value];
  const twoCircles = {
    viewBox: [0, 0, 132, 48],
    label: tr("반원 두 쌍을 각각 붙여 작은 원 두 개 만들기", "Four semicircles regrouped to make two small circles", "四个半圆两两合成两个小圆"),
    shapes: [
      path("M35 6 A18 18 0 0 1 35 42 Z", "blue"), path("M35 42 A18 18 0 0 1 35 6 Z", "blue"),
      path("M97 6 A18 18 0 0 1 97 42 Z", "warm"), path("M97 42 A18 18 0 0 1 97 6 Z", "warm")
    ]
  };
  const semicircleMarks = [
    "M449.1 112.6 A36.3 36.3 0 0 1 449.1 185.2",
    "M449.1 257.6 A36.2 36.2 0 0 1 449.1 185.2",
    "M521.4 185.2 A36.15 36.15 0 0 1 449.1 185.2",
    "M376.6 185.2 A36.25 36.25 0 0 1 449.1 185.2"
  ];
  const circleCrop = [368, 103, 161, 163];
  const floorCrop = [65, 434, 463, 70];
  const floorLeft = [0, 7].flatMap(x => [0, 3, 6].map(y => rect(x, y, 7, 3, "blue")));
  const floorRight = [...[14, 17, 20].map(x => rect(x, 0, 3, 7, "warm")), rect(14, 7, 7, 3, "blue")];
  const examFloor = (tiles, caption) => ({
    viewBox: [-.5, -.5, 24, 11], label: caption,
    shapes: [rect(0, 0, 23, 10), line(14, 0, 14, 10, "guide"), ...tiles]
  });
  const smallFloor = (tiles, caption) => ({
    viewBox: [-.4, -.4, 11.8, 7.8], label: caption, shapes: [rect(0, 0, 11, 7), ...tiles]
  });
  const barCenters = [145, 221, 297, 374, 450];
  const barHeights = [6, 2, 4, 5, 3];
  const chartCrop = [95, 241, 398, 193];
  const practiceChart = {
    viewBox: [0, 0, 180, 100],
    label: tr("막대의 높이. A 7칸, B 4칸, C 2칸, D 5칸, E 2칸", "Bar heights in grid spaces: A 7, B 4, C 2, D 5, E 2", "直条的高度：A 7格，B 4格，C 2格，D 5格，E 2格"),
    shapes: [
      ...Array.from({ length: 8 }, (_, i) => line(12, 84 - i * 10, 168, 84 - i * 10, "guide")),
      ...[7, 4, 2, 5, 2].flatMap((height, i) => [
        rect(18 + 30 * i, 84 - 10 * height, 18, height * 10, i === 3 ? "warm" : "blue"),
        label(27 + 30 * i, 97, "ABCDE"[i])
      ]),
      line(12, 84, 168, 84)
    ]
  };
  const workCrop = [65, 590, 462, 72];

  const perimeterCrop = [98, 438, 400, 162];
  const elbowBoundary = "M110 558 H255 V461 H280 V582 H110 Z";
  const twoPerimeters = ["M315 534 H412 V582 H315 Z", "M412 461 H485 V485 H412 Z"];
  const perimeterPractice = {
    viewBox: [-1, -1, 51, 22],
    label: tr("A는 세운 직사각형 네 장을 왼쪽 위에 나란히 놓고, B는 가로로 놓은 두 장을 왼쪽 위에, 세운 두 장을 오른쪽 아래에 놓은 그림", "A has four upright rectangles at the top left. B has two horizontal rectangles at the top left and two upright rectangles at the bottom right.", "A在左上方竖放四块。B在左上方横放两块，在右下方竖放两块。"),
    shapes: [
      rect(0, 0, 22, 16), path("M0 14 H16 V0 H22 V16 H0 Z", "shade"),
      ...[4, 8, 12].map(x => line(x, 0, x, 14)),
      rect(27, 0, 22, 16), rect(27, 8, 14, 8, "shade"), rect(41, 0, 8, 2, "shade"),
      line(27, 4, 41, 4), line(45, 2, 45, 16),
      ["text", { x: 11, y: 20, "text-anchor": "middle", class: "mini-label" }, "A"],
      ["text", { x: 38, y: 20, "text-anchor": "middle", class: "mini-label" }, "B"]
    ]
  };
  const triangleCrop = [223, 486, 149, 147];
  const triangleRows = [["1", "11"], ["2", "12"], ["3", "6"], ["4", "6"], ["5", "3"], ["7", "4"]];
  const triangleColumns = [tr("포함한 작은 영역 수", "Small regions inside", "包含的小区域数"), tr("삼각형 개수", "Triangles", "三角形数量")];
  const crossedSquare = {
    viewBox: [0, 0, 80, 80],
    label: tr("두 대각선이 그어진 정사각형", "A square with both diagonals drawn", "画了两条对角线的正方形"),
    shapes: [rect(8, 8, 64, 64), line(8, 8, 72, 72), line(72, 8, 8, 72)]
  };
  const heightCrop = [359, 399, 153, 151];
  const triangleHeight = "M420 510 V533 M420 527 H426 V533 M423 539 H428 M423 539 V547 H428 M423 543 H427";
  const halfProduct = (a, b) => `<mfrac><mrow>${a}${multiply}${b}</mrow><mn>2</mn></mfrac>`;
  const segment = letters => `<mi mathvariant="normal">${letters}</mi>`;
  const segmentRatio = (a, b) => `<mfrac>${segment(a)}${segment(b)}</mfrac>`;
  const heightPractice = {
    viewBox: [0, 0, 124, 111],
    label: tr("A, B, C, D가 표시된 도형. B와 D에 직각 표시가 있습니다.", "Diagram labelled A, B, C and D with right-angle marks at B and D.", "图中标出A、B、C、D，并在B和D处画了直角标记。"),
    shapes: [
      path("M20 8 V98 H110 L63.2 65.6 Z M20 98 L63.2 65.6"),
      path("M20 91 H27 V98 M60.2 61.6 L56.2 64.6 L59.2 68.6"),
      label(14, 12, "A"), label(14, 106, "B"), label(109, 109, "C"), label(65, 80, "D")
    ]
  };

  // A face is identified by the positions of the two hands and small disc relative to its printed dial.
  const topViewPoints = {
    north: [0, -14], northEast: [11, -11], east: [14, 0], southEast: [10, 10],
    south: [0, 14], southWest: [-10, 10], west: [-14, 0], northWest: [-10, -10]
  };
  function clockView(originX, originY, positions, oblique) {
    const project = ([x, y], depth = 0) => oblique
      ? [originX + .82 * (x - y), originY + .4 * (x + y) + depth]
      : [originX + x, originY + y + depth];
    const outline = [[-24, -24], [24, -24], [24, 24], [-24, 24]];
    const edge = (a, b) => line(...project(a), ...project(b));
    const fillSide = (a, b) => path("M" + [
      project(a), project(b), project(b, 9), project(a, 9)
    ].map(pair => pair.join(" ")).join(" L") + " Z", "shade");
    const face = path("M" + outline.map(point => project(point).join(" ")).join(" L") + " Z");
    const dial = [
      [[0, -21], "12"], [[21, 0], "3"], [[0, 21], "6"], [[-21, 0], "9"]
    ].map(([position, numeral]) => {
      const [x, y] = project(position);
      return ["text", { x, y: y + 1.5, "text-anchor": "middle", class: "dial-label" }, numeral];
    });
    const [longHand, shortHand, smallDisc] = positions.map(position => topViewPoints[position]);
    const [discX, discY] = project(smallDisc.map(value => value * .75));
    return [
      ...(oblique ? [fillSide(outline[1], outline[2]), fillSide(outline[2], outline[3])] : []),
      face,
      ...[edge([-16, -16], [16, -16]), edge([16, -16], [16, 16]), edge([16, 16], [-16, 16]), edge([-16, 16], [-16, -16])],
      ...dial,
      line(...project([0, 0]), ...project(longHand), "blue"),
      line(...project([0, 0]), ...project(shortHand.map(value => value * .65)), "warm"),
      ["circle", { cx: discX, cy: discY, r: 2.8, class: "shade" }]
    ];
  }
  const clockPractice = {
    viewBox: [0, 0, 232, 145],
    label: tr(
      "기준은 긴 바늘이 12, 짧은 바늘이 3, 작은 원이 왼쪽 아래입니다. A는 긴 바늘이 12, 짧은 바늘이 6, 작은 원이 왼쪽 아래입니다. B는 긴 바늘이 12, 짧은 바늘이 3, 작은 원이 오른쪽 아래입니다. C는 긴 바늘이 12, 짧은 바늘이 3, 작은 원이 왼쪽 아래입니다. D는 긴 바늘이 9, 짧은 바늘이 3, 작은 원이 왼쪽 아래입니다.",
      "The reference has the long hand at 12, the short hand at 3 and the disc below left. A has the hands at 12 and 6 with the disc below left. B has the hands at 12 and 3 with the disc below right. C has the hands at 12 and 3 with the disc below left. D has the hands at 9 and 3 with the disc below left.",
      "参照图的长针指12、短针指3，小圆片在左下方。A的两根针分别指12和6，小圆片在左下方；B的两根针分别指12和3，小圆片在右下方；C的两根针分别指12和3，小圆片在左下方；D的两根针分别指9和3，小圆片在左下方。"
    ),
    shapes: [
      ...clockView(30, 58, ["north", "east", "southWest"], false),
      ...clockView(101, 29, ["north", "south", "southWest"], true),
      ...clockView(186, 29, ["north", "east", "southEast"], true),
      ...clockView(101, 97, ["north", "east", "southWest"], true),
      ...clockView(186, 97, ["west", "east", "southWest"], true),
      label(101, 69, "A"), label(186, 69, "B"), label(101, 137, "C"), label(186, 137, "D")
    ]
  };

  const clockChanges = [48, 49, 50];
  const polar = (cx, cy, radius, degrees) => {
    const angle = degrees * Math.PI / 180;
    return [cx + radius * Math.sin(angle), cy - radius * Math.cos(angle)];
  };
  const circle = (cx, cy, r, ink = "") => ["circle", { cx, cy, r, class: ink }];
  const clockComparison = {
    viewBox: [0, 0, 184, 69],
    label: tr("시계. 9시 48분에는 6도, 9시 49분에는 0.5도, 9시 50분에는 5도 차이가 납니다.", "Clock hand gaps: 6° at 9:48, 0.5° at 9:49 and 5° at 9:50.", "两针夹角：9点48分为6°，9点49分为0.5°，9点50分为5°。"),
    shapes: clockChanges.flatMap((minute, index) => {
      const x = 32 + 60 * index;
      const y = 23;
      const hourAngle = 270 + minute / 2;
      const minuteAngle = 6 * minute;
      return [
        circle(x, y, 21),
        ...Array.from({ length: 12 }, (_, i) => line(...polar(x, y, 17, i * 30), ...polar(x, y, 20, i * 30))),
        line(x, y, ...polar(x, y, 18, minuteAngle), "blue"),
        line(x, y, ...polar(x, y, 12, hourAngle), "warm"),
        label(x, 55, "9:" + minute),
        label(x, 64, Math.abs(hourAngle - minuteAngle) + "°")
      ];
    })
  };
  const fruitColumns = [tr("오렌지", "Oranges", "橙子"), tr("사과", "Apples", "苹果"), tr("배", "Pears", "梨"), tr("바나나", "Bananas", "香蕉")];
  const fruitDifference = {
    viewBox: [0, 0, 152, 48],
    label: tr("나머지 과일 21칸과 바나나 29칸을 맞대어 오른쪽에 남는 8칸을 표시했습니다.", "The other fruits span 21 parts. The bananas span 29. The extra 8 parts are marked at the right.", "其他水果共21份，香蕉有29份，右侧标出多出的8份。"),
    shapes: [
      rect(4, 4, 50, 13, "blue"), label(29, 14, "10"),
      rect(54, 4, 40, 13, "blue"), label(74, 14, "8"),
      rect(94, 4, 15, 13, "blue"), label(101.5, 14, "3"),
      rect(4, 24, 105, 13, "shade"), label(56, 34, "21"),
      rect(109, 24, 40, 13, "warm"), label(129, 34, "+8"),
      line(109, 2, 109, 41, "guide")
    ]
  };
  const variableX = "<mi>x</mi>";
  const pageColumns = [tr("쪽번호", "Page number", "页码"), tr("쪽수", "Pages", "页数"), tr("숫자 개수", "Digits used", "数字个数")];
  const pageRows = [["1–9", "9", "9"], ["10–99", "90", "180"], ["100–x", "x − 99", "3(x − 99)"]];
  const candleParts = {
    viewBox: [0, 0, 146, 34],
    label: tr("8칸 가운데 7칸이 남고 1칸이 탄 B의 높이", "Candle B, split into eight equal parts with seven remaining and one burnt", "蜡烛B分成八等份，剩下七份，烧掉一份"),
    shapes: [
      ...Array.from({ length: 8 }, (_, index) => rect(5 + 17 * index, 4, 17, 13, index === 7 ? "warm" : "blue")),
      line(5, 22, 124, 22),
      line(5, 18, 5, 22),
      line(124, 18, 124, 22),
      label(64.5, 32, "154 mm")
    ]
  };
  const placeColumns = [tr("백의 자리", "Hundreds", "百位"), tr("십의 자리", "Tens", "十位"), tr("일의 자리", "Ones", "个位")];
  const digitWindows = ["891", "912", "123"];
  const digitRing = {
    viewBox: [0, 0, 133, 77],
    label: tr("원 위에 1부터 9까지 시계 방향으로 놓은 예. 891, 912, 123에서 1이 들어가는 자리가 다릅니다.", "Digits 1 to 9 arranged clockwise. The digit 1 has a different place in 891, 912 and 123.", "1到9按顺时针排成一圈。891、912、123中的1在不同数位。"),
    shapes: [
      circle(43, 38, 32),
      ...Array.from({ length: 9 }, (_, index) => {
        const [x, y] = polar(43, 38, 25, index * 40);
        return index ? [label(x, y + 3, String(index + 1))] : [circle(x, y, 6.5, "warm"), label(x, y + 3.5, "1")];
      }).flat(),
      ...digitWindows.flatMap((digits, row) => [...digits].flatMap((digit, col) => {
        const x = 93 + col * 13;
        const y = 20 + row * 18;
        return digit === "1" ? [rect(x - 6, y - 9, 12, 12, "warm"), label(x, y, digit)] : [label(x, y, digit)];
      }))
    ]
  };

  const questions2020 = {
    1: {
      crop: [65, 123, 370, 163],
      title: tr("가운데 수로 묶어 계산하기", "Use the middle number", "用中间的数来计算"),
      hint: tr("2019와 2021은 각각 2020과 얼마나 차이 나나요?", "How far are 2019 and 2021 from 2020?", "2019和2021各与2020相差多少？"),
      steps: [
        {
          title: tr("곱셈의 두 수 바꾸어 쓰기", "Rewrite the two factors", "改写两个因数"),
          text: tr("2019는 2020보다 1 작고, 2021은 2020보다 1 큽니다. 두 수를 2020을 기준으로 나타내세요.", "One factor is 1 below 2020 and the other is 1 above it. Express both factors using 2020.", "一个因数比2020小1，另一个比2020大1。用2020来表示这两个因数。"),
          crop: [65, 148, 370, 51],
          marks: ["M301 188 Q315 193 329 188", "M344 188 Q355 193 369 188"],
          math: [number(2019) + multiply + number(2021) + equals + open + number(2020) + minus + number(1) + close + multiply + open + number(2020) + plus + number(1) + close]
        },
        {
          title: tr("분배법칙으로 같은 항 없애기", "Use the distributive property", "用乘法分配律展开"),
          text: tr("두 괄호를 펼치면 2020을 한 번 더하고 한 번 뺍니다. 둘이 없어지고 2020의 제곱에서 1을 뺀 값이 남습니다.", "Expanding the product adds 2020 once and subtracts it once. Those terms cancel, leaving the square of 2020 minus 1.", "展开后，2020一加一减，互相抵消。剩下2020的平方减1。"),
          crop: [65, 148, 370, 51],
          marks: ["M301 188 Q335 193 369 188"],
          math: [power(2020, 2) + plus + number(2020) + minus + number(2020) + minus + number(1) + equals + power(2020, 2) + minus + number(1)]
        },
        {
          title: tr("두 곱의 차 계산하기", "Find the difference of the two products", "求两个乘积的差"),
          text: tr("두 번째 곱은 첫 번째 곱보다 1 작습니다. 두 곱의 차를 구하세요.", "The second product is 1 less than the first. Find the difference.", "第二个乘积比第一个小1。求这两个乘积的差。"),
          crop: [65, 148, 370, 51],
          marks: ["M220 188 Q258 193 296 188", "M301 188 Q335 193 369 188"],
          math: [power(2020, 2) + minus + open + power(2020, 2) + minus + number(1) + close + equals + number(1)]
        }
      ],
      practice: {
        question: tr("다음 식의 값을 구하세요.", "Find the value of this expression.", "求下面这个算式的值。"),
        math: [number(400) + multiply + number(400) + minus + number(396) + multiply + number(404)],
        answer: "16",
        hint: tr("396과 404는 400보다 각각 4 작고 4 큽니다.", "One factor is 4 below 400 and the other is 4 above it.", "一个因数比400小4，另一个比400大4。"),
        solution: tr("396과 404의 곱에서 400에 4를 곱한 부분은 더해졌다가 빠집니다. 400의 제곱에서 4의 제곱을 뺀 값이 남으므로 두 곱의 차는 16입니다.", "When you expand the second product, the terms adding and subtracting 400 times 4 cancel. The product is 400 squared minus 4 squared, so the difference is 16.", "展开第二个乘积时，400乘4的两项一加一减，互相抵消。剩下400的平方减4的平方，所以两个乘积的差是16。"),
        solutionMath: [power(400, 2) + minus + open + power(400, 2) + minus + power(4, 2) + close + equals + number(16)]
      }
    },
    2: {
      crop: [65, 305, 290, 165],
      title: tr("이웃한 항의 차", "Differences between neighbouring terms", "相邻两项的差"),
      hint: tr("앞의 수에서 다음 수로 갈 때 얼마나 늘어나는지 살펴보세요.", "Compare how much each term increases from the one before it.", "看看每一项比前一项增加多少。"),
      steps: [
        {
          title: tr("이웃한 수끼리 빼기", "Subtract neighbouring terms", "把相邻两项相减"),
          text: tr("다음 수에서 바로 앞 수를 뺍니다. 처음 두 차는 1과 4입니다.", "Subtract the previous term from the next term. The first two differences are 1 and 4.", "用后一项减前一项。最前面两个差是1和4。"),
          crop: sequenceCrop,
          marks: sequenceArcs.slice(0, 2),
          math: [number(2) + minus + number(1) + equals + number(1) + '<mspace width="1em"/>' + number(6) + minus + number(2) + equals + number(4)]
        },
        {
          title: tr("차를 제곱수로 쓰기", "Recognise the square numbers", "找出平方数"),
          text: tr("같은 방법으로 차를 더 구하면, 늘어난 양은 1부터 5까지의 수를 제곱한 값과 차례로 같습니다.", "Continue finding the differences. The increases are the squares of the numbers from 1 to 5, in order.", "继续求出各项的差。每次增加的数依次是1到5的平方。"),
          crop: sequenceCrop,
          marks: sequenceArcs,
          math: [[1, 2, 3, 4, 5].map(value => power(value, 2)).join("<mo>,</mo>")]
        },
        {
          title: tr("같은 규칙 이어 가기", "Continue the pattern", "按同一规律接着算"),
          text: tr("이 규칙이 이어지면 다음에는 6의 제곱만큼 늘어납니다. 마지막 수에 그 값을 더하세요.", "If the pattern continues, the next increase is 6 squared. Add it to the last term.", "如果继续按这个规律排列，下一次增加的是6的平方。把它加到最后一项。"),
          crop: sequenceCrop,
          marks: ["M319 372 Q327 383 336 372 l-4 1 m4 -1 l-1 4"],
          math: [number(56) + plus + power(6, 2) + equals + number(56 + 6 ** 2)]
        }
      ],
      practice: {
        question: tr("첫 번째 그림에 타일 8장이 있습니다. 두 번째 그림을 만들 때 1²장, 세 번째 그림을 만들 때 2²장을 붙입니다. 그다음도 같은 규칙으로 붙일 때, 여섯 번째 그림에는 세 번째 그림보다 타일이 몇 장 더 있나요?", "Figure 1 has 8 tiles. Add 1² tiles to make figure 2 and 2² more to make figure 3. If the rule continues, how many more tiles are in figure 6 than in figure 3?", "第1个图形有8块方砖。加1²块得到第2个图形，再加2²块得到第3个图形。按同一规律继续，第6个图形比第3个图形多多少块方砖？"),
        answer: "50",
        hint: tr("세 번째에서 네 번째로 갈 때부터 더하세요.", "Start with the tiles added between figures 3 and 4.", "从第3个图形到第4个图形之间增加的方砖开始算。"),
        solution: tr("세 번째 그림에 이미 있는 타일은 두 그림에 모두 들어갑니다. 그 뒤에 붙인 제곱수 세 개만 더합니다.", "The tiles in figure 3 also appear in figure 6. Add only the three square numbers of tiles placed after figure 3.", "第3个图形里的方砖在第6个图形中也有。只需把后来三次增加的平方数相加。"),
        solutionMath: [power(3, 2) + plus + power(4, 2) + plus + power(5, 2) + equals + number(50)]
      }
    },
    3: {
      crop: [65, 495, 460, 214],
      title: tr("묶음으로 만들 수 있는 수", "Totals you can make with whole packs", "用整包凑成的总数"),
      hint: tr("연달아 세 수를 만들 수 있으면 각각에 3개 묶음을 하나씩 더해 보세요.", "If you can make three consecutive totals, try adding one pack of 3 to each.", "如果能凑出连续三个总数，试试分别再加一包3个的。"),
      steps: [
        {
          title: tr("연달아 세 수 만들기", "Make three consecutive totals", "凑出连续三个总数"),
          text: tr("두 종류의 묶음을 조합하면 12개, 13개, 14개를 차례로 만들 수 있습니다.", "Combining the two pack sizes lets you make 12, 13 and 14.", "搭配两种大小的包装，可以依次凑出12个、13个和14个。"),
          crop: [65, 519, 460, 68],
          marks: ["M471 539 Q488 544 504 539"],
          table: { columns: packColumns, rows: [["12", "4", "0"], ["13", "2", "1"], ["14", "0", "2"]] }
        },
        {
          title: tr("3개씩 더 붙이기", "Add one pack of 3 at a time", "每次再加一包3个的"),
          text: tr("12, 13, 14에 3개 묶음을 하나씩 더하면 15, 16, 17입니다. 이 일을 반복하면 12 이상인 수를 모두 만들 수 있습니다.", "Add one pack of 3 to 12, 13 and 14 to get 15, 16 and 17. Repeating this covers every whole number from 12 onwards.", "在12、13、14的基础上分别加一包3个的，就得到15、16、17。不断重复这个做法，就能凑出从12开始的每个整数。"),
          crop: [65, 519, 460, 68],
          marks: ["M471 539 Q488 544 504 539", "M283 582 Q341 587 401 582"],
          table: { columns: packColumns, rows: [["12 → 15", "4 → 5", "0"], ["13 → 16", "2 → 3", "1"], ["14 → 17", "0 → 1", "2"]] }
        },
        {
          title: tr("11개가 되는지 확인하기", "Check whether 11 is possible", "检验能否凑出11个"),
          text: tr("11개 이하에서는 7개 묶음을 쓰지 않거나 하나만 쓸 수 있습니다. 그러면 3개 묶음으로 채울 수로 11이나 4가 남습니다. 둘 다 3의 배수가 아니어서 11개는 만들 수 없습니다.", "To get 11, you can use either no packs of 7 or one. You would have to make 11 or 4 with packs of 3, and neither is a multiple of 3. So 11 is impossible.", "要凑出11个，7个一包的只能用0包或1包。剩下的11个或4个都不是3的倍数，不能用整包3个的凑成。因此11个买不到。"),
          crop: [65, 561, 460, 143],
          marks: ["M283 582 Q341 587 401 582"],
          math: [number(11) + minus + number(7) + equals + number(4)]
        }
      ],
      practice: {
        question: tr("스티커는 4장 묶음이나 9장 묶음으로만 살 수 있습니다. 정확히 살 수 없는 스티커 수 중 가장 큰 수는 얼마인가요?", "Stickers are sold only in packs of 4 or packs of 9. What is the greatest number of stickers you cannot buy exactly?", "贴纸只按每包4张或每包9张出售。不能恰好买到的最大张数是多少？"),
        answer: "23",
        hint: tr("24, 25, 26, 27을 만든 뒤 4장 묶음을 하나씩 더해 보세요.", "Make 24, 25, 26 and 27 first. Then try adding packs of 4.", "先凑出24、25、26、27，再分别加4张一包的。"),
        solution: tr("24, 25, 26, 27은 각각 4×6, 9+4×4, 9×2+4×2, 9×3으로 만들 수 있습니다. 각각에 4를 반복해서 더하면 24 이상은 모두 가능합니다. 23에서는 9를 0번, 1번, 2번 쓸 때 남는 수가 23, 14, 5입니다. 어느 수도 4의 배수가 아니므로 답은 23입니다.", "Make 24, 25, 26 and 27 as 4×6, 9+4×4, 9×2+4×2 and 9×3. Repeatedly adding 4 covers every total from 24 onwards. With zero, one or two packs of 9, the amounts left to make 23 are 23, 14 and 5. None is a multiple of 4, so 23 is the answer.", "24、25、26、27可以分别写成4×6、9+4×4、9×2+4×2、9×3。接着不断加4，就能凑出24以上的每个整数。要凑23张，用0、1或2包9张的，分别还差23、14、5。它们都不是4的倍数，所以答案是23。")
      }
    },
    4: {
      crop: [65, 76, 464, 243],
      title: tr("반원을 짝지어 넓이 구하기", "Pair semicircles to find the area", "把半圆配对求面积"),
      hint: tr("작은 반원의 지름은 큰 원의 어느 선분과 길이가 같나요?", "Which segment of the large circle is the diameter of a small semicircle?", "小半圆的直径和大圆的哪一条线段一样长？"),
      steps: [
        {
          title: tr("두 반지름 구하기", "Find the two radii", "求两个半径"),
          text: tr("큰 원의 지름은 28 cm입니다. 큰 원의 반지름 14 cm가 작은 반원의 지름이므로 작은 반원의 반지름은 7 cm입니다.", "The large circle has diameter 28 cm. Its radius of 14 cm is the diameter of each small semicircle, so each small semicircle has radius 7 cm.", "大圆的直径是28厘米。大圆的半径14厘米就是每个小半圆的直径，所以小半圆的半径是7厘米。"),
          crop: circleCrop,
          marks: ["M376.6 185.2 H449.1", "M412.85 185.2 V149"],
          math: [number(28) + divide + number(2) + equals + number(14) + '<mspace width="1em"/>' + number(14) + divide + number(2) + equals + number(7)]
        },
        {
          title: tr("반원 네 개를 두 원으로", "Turn four semicircles into two circles", "四个半圆合成两个圆"),
          text: tr("반지름이 같은 반원 두 개의 넓이를 더하면 원 하나의 넓이가 됩니다. 흰 부분의 반원 네 개를 두 쌍으로 묶습니다.", "The areas of two semicircles of the same radius add up to the area of one circle. Group the four unshaded semicircles into two pairs.", "两个半径相同的半圆面积相加，等于一个圆的面积。把未涂色的四个半圆两两配对。"),
          crop: circleCrop,
          marks: semicircleMarks,
          diagram: twoCircles,
          math: [number(2) + multiply + frac(22, 7) + multiply + power(7, 2) + equals + number(308) + unit("cm²")]
        },
        {
          title: tr("큰 원에서 흰 부분 빼기", "Subtract the unshaded area", "减去未涂色的面积"),
          text: tr("큰 원의 넓이는 616 cm²입니다. 흰 부분 308 cm²를 빼면 색칠한 부분의 넓이가 나옵니다.", "The large circle has area 616 cm². Subtract the unshaded area of 308 cm² to get the shaded area.", "大圆的面积是616平方厘米。减去未涂色部分的308平方厘米，就得到涂色部分的面积。"),
          crop: circleCrop,
          marks: ["M449.1 112.6 A72.4 72.4 0 1 1 449.1 257.6 A72.4 72.4 0 1 1 449.1 112.6", ...semicircleMarks],
          math: [frac(22, 7) + multiply + power(14, 2) + minus + number(308) + equals + number(308) + unit("cm²")]
        }
      ],
      practice: {
        question: tr("반지름이 20 m인 원형 공원 안에 지름이 20 m인 반원 연못 두 개가 있습니다. 두 연못은 겹치지 않습니다. 연못을 뺀 공원 넓이는 몇 m²인가요? 원주율은 3.14로 계산하세요.", "A circular park of radius 20 m contains two non-overlapping semicircular ponds, each with diameter 20 m. What area, in square metres, lies outside the ponds? Use 3.14 for π.", "一个半径20米的圆形公园有两个不重叠的半圆形池塘，每个池塘的直径都是20米。圆周率取3.14，求池塘以外的公园面积，单位用平方米。"),
        answer: "942",
        hint: tr("두 연못을 붙여 만든 원의 반지름부터 구하세요.", "Find the radius of the circle made by joining the two ponds.", "先求两个半圆形池塘拼成的圆的半径。"),
        solution: tr("두 연못을 붙이면 반지름 10 m인 원과 넓이가 같습니다. 반지름 20 m인 전체 공원 넓이에서 이 값을 뺍니다.", "Together the ponds have the area of a circle of radius 10 m. Subtract it from the area of the park, whose radius is 20 m.", "两个池塘的面积之和等于一个半径10米的圆的面积。用半径20米的公园面积减去它。"),
        solutionMath: [number(3.14) + multiply + open + power(20, 2) + minus + power(10, 2) + close + equals + number(942) + unit("m²")]
      }
    },
    5: {
      crop: [65, 405, 464, 215],
      title: tr("가장 많이 놓을 수 있는 타일", "Find the greatest number of tiles", "最多能放几块砖"),
      hint: tr("넓이로 몇 장까지 들어갈 수 있는지 구하고, 그 수만큼 실제로 놓아 보세요.", "Use area to find an upper limit, then try to fit that many tiles.", "先用面积找出最多可能铺几块，再试着摆出这么多块。"),
      steps: [
        {
          title: tr("넓이로 가능한 최대 개수 알아보기", "Find the limit using area", "用面积找出上限"),
          text: tr("바닥 넓이는 230 cm²이고 타일 하나는 21 cm²입니다. 11장은 231 cm²이므로 바닥에 놓을 수 있는 타일은 10장 이하입니다.", "The floor has area 230 cm², and each tile has area 21 cm². Eleven tiles would take 231 cm², so at most ten can fit.", "地面面积是230平方厘米，一块砖的面积是21平方厘米。11块砖需要231平方厘米，因此最多只能放10块。"),
          crop: floorCrop,
          marks: ["M190 454 Q225 460 262 454", "M486 454 L505 454 M72 476 Q102 480 131 476"],
          math: [number(23) + multiply + number(10) + equals + number(230), number(11) + multiply + number(21) + equals + number(231)]
        },
        {
          title: tr("왼쪽에 가로로 여섯 장", "Lay six horizontal tiles on the left", "在左边横放六块"),
          text: tr("바닥을 폭 14 cm와 9 cm로 나눕니다. 왼쪽에 한 줄에 두 장씩 세 줄을 놓으면 가로 타일 여섯 장이 들어갑니다.", "Split the floor into strips 14 cm and 9 cm wide. On the left, place two horizontal tiles in each of three rows.", "把地面分成宽14厘米和9厘米的两部分。左边横着每排放两块，共放三排。"),
          crop: floorCrop,
          marks: ["M190 454 Q225 460 262 454"],
          diagram: examFloor(floorLeft, tr("왼쪽에 가로 타일 여섯 장을 놓은 바닥", "Six horizontal tiles on the left side of the floor", "地面左边横放六块砖"))
        },
        {
          title: tr("오른쪽에 네 장 더 놓기", "Fit four more tiles on the right", "在右边再放四块"),
          text: tr("오른쪽에는 세로 타일 세 장을 놓습니다. 그 아래 남은 자리에 가로 타일 한 장이 들어갑니다. 실제로 열 장을 놓을 수 있습니다.", "On the right, place three upright tiles and one horizontal tile in the space below. The arrangement fits ten tiles.", "右边竖着放三块，下方空处横放一块。这个摆法一共能放十块。"),
          crop: floorCrop,
          marks: ["M190 454 Q225 460 262 454", "M148 476 Q211 480 285 476"],
          diagram: examFloor([...floorLeft, ...floorRight], tr("왼쪽 여섯 장과 오른쪽 네 장을 놓은 바닥", "The floor with six tiles on the left and four on the right", "左边六块、右边四块，一共十块"))
        }
      ],
      practice: {
        question: tr("가로 11 cm, 세로 7 cm인 판에 2 cm × 5 cm 타일을 놓습니다. 타일을 자르거나 겹치게 놓을 수 없다면 최대 몇 장을 놓을 수 있나요?", "Fit 2 cm by 5 cm tiles onto an 11 cm by 7 cm board without cutting or overlapping them. What is the greatest number of tiles that fit?", "在一块11厘米乘7厘米的板上摆放2厘米乘5厘米的瓷砖。瓷砖不能重叠，也不能切开。最多能放几块？"),
        answer: "7",
        hint: tr("판의 넓이는 77 cm²입니다. 타일 여덟 장의 넓이와 비교해 보세요.", "The board has area 77 cm². Compare it with the area of eight tiles.", "板的面积是77平方厘米。把它和八块砖的总面积比较。"),
        solution: tr("여덟 장은 80 cm²이므로 들어가지 않습니다. 폭 5 cm 부분에 가로로 세 장, 폭 6 cm 부분에 세로로 세 장과 가로로 한 장을 놓으면 일곱 장이 들어갑니다.", "Eight tiles would take 80 cm². Put three horizontal tiles in the 5 cm wide strip. In the 6 cm wide strip, place three upright tiles and one horizontal tile below. That makes seven.", "八块砖需要80平方厘米，放不下。在宽5厘米的部分横放三块，在宽6厘米的部分竖放三块，下方再横放一块，一共七块。"),
        solutionDiagram: smallFloor([...[0, 2, 4].map(y => rect(0, y, 5, 2, "blue")), ...[5, 7, 9].map(x => rect(x, 0, 2, 5, "warm")), rect(5, 5, 5, 2, "blue")], tr("판에 타일 일곱 장을 배치한 모습", "An arrangement of seven tiles on the board", "板上七块砖的摆法"))
      }
    },
    6: {
      crop: [65, 76, 461, 459],
      title: tr("막대 높이로 백분율 구하기", "Find a percentage from bar heights", "根据直条高度求百分比"),
      hint: tr("모든 가로선의 간격이 같습니다. 먼저 C 막대가 몇 칸 높이인지 세어 보세요.", "The horizontal lines are equally spaced. Start by counting how many grid spaces high bar C is.", "所有横线之间的间距都相同。先数C的直条高几格。"),
      steps: [
        {
          title: tr("C 막대의 높이 세기", "Count the spaces in bar C", "数C的直条有几格"),
          text: tr("C 막대는 네 칸 높이입니다. 한 칸은 언제나 같은 수의 학생을 나타냅니다.", "Bar C is four grid spaces high. Each space represents the same number of students.", "C的直条高四格。每格都代表同样多的学生。"),
          crop: chartCrop,
          marks: ["M284 414 V316 H310 V414 Z", "M317 414 H324 V316 H317 M319 389 H324 M319 365 H324 M319 341 H324"]
        },
        {
          title: tr("막대 다섯 개의 높이 더하기", "Add all five bar heights", "把五根直条的高度相加"),
          text: tr("다섯 막대는 6칸, 2칸, 4칸, 5칸, 3칸입니다. 모두 더하면 전체 응답을 나타내는 높이는 20칸입니다.", "The five bars are 6, 2, 4, 5 and 3 spaces high. Adding them gives 20 spaces for all the responses.", "五根直条分别高6、2、4、5、3格。加起来共20格，代表所有回答。"),
          crop: chartCrop,
          marks: barCenters.map((x, index) => `M${x - 11} ${Math.round(414 - 24.3 * barHeights[index])} h22`),
          math: [barHeights.map(number).join(plus) + equals + number(20)]
        },
        {
          title: tr("전체 중 네 칸을 백분율로", "Express 4 out of 20 as a percentage", "把20格中的4格写成百分比"),
          text: tr("전체 20칸에서 C는 4칸입니다. 그 비율을 분모가 100인 분수로 바꾸어 백분율을 구합니다.", "C accounts for 4 of the 20 spaces. Rewrite the fraction with denominator 100 to find the percentage.", "20格中有4格属于C。把这个分数化成分母是100的分数，就得到百分比。"),
          crop: chartCrop,
          marks: ["M284 414 V316 H310 V414 Z", "M107 417 Q295 420 487 417"],
          math: [frac(4, 20) + equals + frac(20, 100) + equals + number(20) + percent]
        }
      ],
      practice: {
        question: tr("학생들이 다섯 활동에 한 번씩 투표했습니다. 막대그래프에서 D에 투표한 학생은 전체의 몇 퍼센트인가요?", "Each student voted for one of the five activities in the bar chart. What percentage chose D?", "每位学生从直条图的五项活动中选一项投票。选择D的学生占百分之几？"),
        answer: "25",
        diagram: practiceChart,
        hint: tr("D 막대의 높이를 전체 막대 높이의 합과 비교하세요.", "Compare the height of D with the sum of all the heights.", "比较D的高度和所有直条的高度之和。"),
        solution: tr("막대 다섯 개를 더하면 전체는 20칸입니다. D는 5칸이므로 전체의 4분의 1입니다.", "The five bars make 20 spaces in total. D makes up 5 spaces, one quarter of the total.", "五根直条共高20格，D占5格，是总数的四分之一。"),
        solutionMath: [frac(5, 20) + equals + frac(25, 100) + equals + number(25) + percent]
      }
    },
    7: {
      crop: [65, 562, 462, 196],
      title: tr("부피와 한 시간의 작업량", "Volume and work done in one hour", "体积与一小时的工作量"),
      hint: tr("두 작업자가 판 구덩이는 크기가 다릅니다. 두 부피를 먼저 비교하세요.", "The two workers dug holes of different sizes. Compare the two volumes first.", "两个人挖的洞大小不同。先比较两个洞的体积。"),
      steps: [
        {
          title: tr("각 구덩이의 부피 구하기", "Find both volumes", "求两个洞的体积"),
          text: tr("각 구덩이의 가로, 세로, 깊이를 곱합니다. Ryan은 125 m³, Castel은 500 m³를 팠습니다.", "Multiply length, width and depth for each hole. Ryan dug 125 m³ and Castel dug 500 m³.", "分别用长、宽、深相乘。Ryan挖了125立方米，Castel挖了500立方米。"),
          crop: workCrop,
          marks: ["M236 612 Q286 618 338 612", "M80 634 Q138 639 206 634"],
          math: [[5, 5, 5].map(number).join(multiply) + equals + number(125) + mathGap + [10, 10, 5].map(number).join(multiply) + equals + number(500)]
        },
        {
          title: tr("시간당 작업량으로 바꾸기", "Find each person's hourly rate", "求每个人每小时挖的量"),
          text: tr("부피를 걸린 시간으로 나눕니다. Ryan은 한 시간에 6분의 125 m³, Castel은 12분의 500 m³를 팝니다.", "Divide each volume by the time taken. Ryan digs 125 over 6 cubic metres per hour, and Castel digs 500 over 12.", "分别用体积除以时间。Ryan每小时挖六分之一百二十五立方米，Castel每小时挖十二分之五百立方米。"),
          crop: workCrop,
          marks: ["M358 612 Q386 617 409 612", "M201 634 Q236 639 268 634"],
          math: [number(125) + divide + number(6) + equals + frac(125, 6) + mathGap + number(500) + divide + number(12) + equals + frac(250, 6)]
        },
        {
          title: tr("함께 일하는 시간 구하기", "Find the time working together", "求两人一起工作的时间"),
          text: tr("한 시간에 두 사람이 파는 양을 더합니다. 목표 부피 125 m³를 두 사람의 시간당 작업량으로 나누면 필요한 시간이 나옵니다.", "Add the amounts they dig in one hour. Divide the target volume of 125 m³ by that combined hourly rate.", "把两个人一小时挖的量相加，再用目标体积125立方米除以合起来的工作效率。"),
          crop: workCrop,
          marks: ["M93 655 Q227 660 378 655"],
          math: [frac(125, 6) + plus + frac(250, 6) + equals + frac(375, 6) + mathGap + number(125) + divide + frac(375, 6) + equals + number(2) + unit("h")]
        }
      ],
      practice: {
        question: tr("첫 작업자는 가로 4 m, 세로 5 m, 깊이 6 m인 구덩이를 12시간에 팝니다. 둘째는 8 m × 5 m × 6 m인 구덩이를 12시간에 팝니다. 두 사람이 각자의 작업 속도를 유지하며 함께 일하면 첫 구덩이만 한 부피를 몇 시간에 팝니까?", "One worker digs a 4 m by 5 m by 6 m hole in 12 hours. Another digs an 8 m by 5 m by 6 m hole in 12 hours. At the same rates, how many hours do they need together to dig a hole the size of the first one?", "第一位工人12小时挖完长4米、宽5米、深6米的洞。第二位工人12小时挖完长8米、宽5米、深6米的洞。两人保持各自的工作效率，一起挖一个和第一个同样大的洞，需要多少小时？"),
        answer: "4",
        hint: tr("둘째 작업자는 같은 12시간에 두 배의 부피를 팝니다. 한 시간에 함께 얼마나 팔 수 있을까요?", "The second worker digs twice the volume in the same 12 hours. How much do they dig together in one hour?", "第二位工人在同样的12小时里挖的体积是第一位的两倍。两人一小时共挖多少？"),
        solution: tr("두 부피는 120 m³와 240 m³입니다. 한 시간의 작업량은 10 m³와 20 m³로 합이 30 m³입니다. 120을 30으로 나누면 4시간입니다.", "The volumes are 120 m³ and 240 m³. Their hourly rates are 10 m³ and 20 m³. Together they dig 30 m³ per hour, so 120 m³ takes 4 hours.", "两个洞的体积分别是120和240立方米。两人的工作效率分别是每小时10和20立方米，合起来每小时挖30立方米，所以挖120立方米需要4小时。"),
        solutionMath: [number(120) + divide + open + number(10) + plus + number(20) + close + equals + number(4)]
      }
    },
    8: {
      crop: [65, 76, 399, 174],
      title: tr("5의 배수와 9의 배수", "Divisibility by 5 and 9", "5和9的倍数"),
      hint: tr("45는 5와 9의 곱입니다. 각 배수의 판정법을 하나씩 써 보세요.", "Since 45 is 5 times 9, apply the divisibility rules for 5 and 9.", "45等于5乘9。分别用5和9的倍数特征来判断。"),
      steps: [
        {
          title: tr("일의 자리의 범위", "Limit the ones digit", "确定个位的范围"),
          text: tr("45의 배수는 5의 배수입니다. 따라서 일의 자리 B는 0 또는 5입니다.", "A multiple of 45 is a multiple of 5. The ones digit B is therefore 0 or 5.", "45的倍数也是5的倍数，所以个位数字B只能是0或5。"),
          crop: [65, 106, 399, 28],
          marks: ["M190 126 Q207 130 224 126", "M301 126 Q310 130 318 126"],
          math: [number(45) + equals + number(5) + multiply + number(9)]
        },
        {
          title: tr("각 자리 숫자를 더하기", "Add the digits", "把各位数字相加"),
          text: tr("45의 배수는 9의 배수이기도 합니다. 가운데 세 숫자의 합이 18이므로 A와 B의 합도 9의 배수여야 합니다.", "A multiple of 45 is also a multiple of 9. The middle three digits add to 18, so A plus B must be a multiple of 9.", "45的倍数也是9的倍数。中间三个数字之和是18，因此A与B的和也必须是9的倍数。"),
          crop: [65, 106, 399, 28],
          marks: ["M190 126 Q207 130 224 126"],
          math: [number(5) + plus + number(4) + plus + number(9) + equals + number(18)]
        },
        {
          title: tr("가능한 9의 배수 찾기", "Find the only possible multiple of 9", "找出唯一可能的9的倍数"),
          text: tr("맨 앞 숫자 A는 1부터 9까지이고, B는 최대 5입니다. 두 수의 합은 1부터 14 사이입니다. 그 사이의 9의 배수는 하나뿐입니다.", "The first digit A is between 1 and 9, and B is at most 5. Their sum is between 1 and 14. There is only one multiple of 9 in that interval.", "首位数字A是1到9，B最大是5。它们的和在1到14之间，这个范围内只有一个9的倍数。"),
          crop: [65, 106, 399, 28],
          marks: ["M414 126 Q432 130 449 126"],
          math: [number(1) + "<mo>≤</mo>" + digitSum + "<mo>≤</mo>" + number(14), digitSum + equals + number(9)]
        }
      ],
      practice: {
        question: tr("다섯 자리 수 A372B는 45의 배수입니다. A와 B의 합을 구하세요.", "The five-digit number A372B is a multiple of 45. Find the sum of A and B.", "五位数A372B是45的倍数。求A与B的和。"),
        answer: "6",
        hint: tr("가운데 세 숫자의 합은 12입니다. A와 B의 합은 최대 14입니다.", "The middle three digits add to 12. The sum of A and B is at most 14.", "中间三个数字之和是12。A与B的和最大是14。"),
        solution: tr("B는 0 또는 5라서 A+B는 1 이상 14 이하입니다. 전체 자리 숫자의 합은 13부터 26 사이이고, 이 사이에서 9의 배수는 18뿐입니다. 18에서 12를 빼면 6입니다.", "Since B is 0 or 5, A+B is from 1 to 14. The digit sum is from 13 to 26, and its only possible multiple of 9 is 18. Subtract 12 to get 6.", "B是0或5，所以A+B在1到14之间。所有数位上的数字之和在13到26之间，唯一可能的9的倍数是18。18减12等于6。"),
        solutionMath: [digitSum + equals + number(18) + minus + number(12) + equals + number(6)]
      }
    },
    9: {
      crop: [63, 284, 457, 431],
      title: tr("위에서 본 시계 고르기", "Match the clock from above", "找出相同的俯视图"),
      hint: tr("위에서 내려다보면 옆면은 보이지 않습니다. 시계 숫자를 기준으로 바늘과 작은 원의 위치를 살펴보세요.", "From above, the side faces disappear. Use the dial numbers to compare the hands and the small disc.", "从上方看时，侧面看不见。参照钟面数字，比较钟针和小圆盘的位置。"),
      steps: [
        {
          title: tr("기준 시계에서 네 곳을 찾기", "Find four features on the reference", "找出参照图上的四个特征"),
          text: tr("분침은 XII, 시침은 II를 가리킵니다. 가는 초침은 XI와 XII 사이에 있고 작은 원은 중심에서 왼쪽 아래에 있습니다.", "The minute hand points to XII, the hour hand to II, and the thin second hand lies between XI and XII. The small disc is below and to the left of the centre.", "分针指向XII，时针指向II，细秒针在XI与XII之间。小圆盘在钟面中心的左下方。"),
          crop: [389, 295, 130, 125],
          marks: ["M455 351 V322 M459 351 L479 339", "M451 352 L442 323 M432 374 a11 11 0 1 1 22 0 a11 11 0 1 1 -22 0"]
        },
        {
          title: tr("A의 초침과 B의 작은 원 비교하기", "Compare A's second hand and B's small disc", "比较A的秒针和B的小圆盘"),
          text: tr("A의 초침은 V와 VI 사이에 있습니다. B의 작은 원은 V와 VI 쪽에 있습니다. 각각 기준 시계와 다른 위치입니다.", "In A the second hand lies between V and VI. In B the small disc is near V and VI. Both positions differ from the reference.", "A的秒针在V和VI之间。B的小圆盘靠近V和VI。这两个位置分别与参照图不同。"),
          crop: [74, 412, 249, 146],
          marks: ["M117 431 Q128 425 138 428", "M266 449 a9 6 0 1 1 18 0 a9 6 0 1 1 -18 0"]
        },
        {
          title: tr("C의 시침 확인하기", "Check the hour hand in C", "检查C的时针"),
          text: tr("C의 시침은 VI를 가리킵니다. 기준 시계의 시침은 II를 가리키므로 C를 제외합니다.", "The hour hand in C points to VI. The reference hour hand points to II, so C does not match.", "C的时针指向VI，而参照图的时针指向II，因此排除C。"),
          crop: [325, 412, 119, 146],
          marks: ["M385 448 L395 439 M391 432 Q397 431 403 436"]
        },
        {
          title: tr("E의 분침 확인하기", "Check the minute hand in E", "检查E的分针"),
          text: tr("E의 분침은 II를 가리킵니다. 기준 시계의 분침은 XII를 가리킵니다.", "The minute hand in E points to II. The reference minute hand points to XII.", "E的分针指向II，参照图的分针指向XII。"),
          crop: [199, 567, 123, 146],
          marks: ["M262 600 L280 595 M276 591 Q282 592 284 597"]
        },
        {
          title: tr("D의 네 위치 맞춰 보기", "Check all four features in D", "核对D的四个特征"),
          text: tr("D에서는 분침과 시침, 초침과 작은 원이 모두 기준 시계와 같은 위치에 있습니다. 숫자를 기준으로 맞추면 위에서 본 모양이 같습니다.", "In D all three hands and the small disc match the reference when you line up the dial numbers. The top views match.", "对齐钟面数字后，D的三根针和小圆盘位置都与参照图相同，所以俯视图一致。"),
          crop: [73, 567, 123, 146],
          marks: ["M130 605 L157 605 M135 628 L146 638", "M115 601 a9 7 0 1 1 18 0 a9 7 0 1 1 -18 0"]
        }
      ],
      practice: {
        question: tr("왼쪽 기준 시계에 맞는 것을 고르세요. 보기의 시계를 위에서 보았을 때, 숫자를 기준으로 두 바늘과 작은 원의 위치가 모두 같아야 합니다.", "Which clock matches the reference on the left when viewed from above? Compare both hands and the small disc using the dial numbers.", "从上面看，哪一个钟与左边的参照图相同？请按钟面数字比较两根钟针和小圆盘。"),
        diagram: clockPractice,
        options: ["A", "B", "C", "D"],
        answer: "C",
        hint: tr("12를 찾은 다음 두 바늘이 각각 어느 숫자를 가리키는지 살펴보세요.", "Find 12 first, then compare the number each hand points to.", "先找出12，再比较每根针指向哪个数字。"),
        solution: tr("C는 긴 바늘이 12, 짧은 바늘이 3을 가리키고 작은 원은 왼쪽 아래에 있습니다. 세 위치가 모두 일치합니다.", "In C the long hand is at 12, the short hand is at 3 and the small disc is below left. All three features match.", "C的长针指12，短针指3，小圆盘在左下方。三个位置都相同。")
      }
    },
    10: {
      crop: [65, 76, 465, 240],
      title: tr("전체를 같은 칸 수로 놓고 비 비교하기", "Compare ratios using the same whole", "把总数化成相同份数再比较"),
      hint: tr("초콜릿을 더 먹어도 처음 봉지에 들어 있던 전체 개수는 바뀌지 않습니다.", "Eating more pieces changes the two parts. The total originally in the bag stays the same.", "多吃几颗会改变已吃和剩下的数量，袋里原有的总数不变。"),
      steps: [
        {
          title: tr("먹은 양과 남은 양을 표로", "Put the eaten and remaining parts in a table", "用表表示已吃和剩下的份数"),
          text: tr("처음 비는 3:5이므로 전체는 8칸입니다. 더 먹은 뒤에는 7:5이므로 전체는 12칸입니다. 표의 전체 두 칸은 같은 개수를 뜻합니다.", "The first ratio is 3:5, giving 8 parts. The second is 7:5, giving 12 parts. Both totals represent the same number of pieces.", "第一次的比是3:5，总共8份。多吃后，比是7:5，总共12份。两次的总数代表相同的颗数。"),
          crop: [65, 107, 465, 83],
          marks: ["M409 146 Q424 152 439 146", "M276 168 Q290 173 302 168"],
          table: {
            columns: [tr("때", "Stage", "时刻"), tr("먹은 양", "Eaten", "已吃"), tr("남은 양", "Left", "剩下"), tr("전체", "Total", "总数")],
            rows: [[tr("처음", "First", "第一次"), "3", "5", "8"], [tr("더 먹은 뒤", "After", "多吃后"), "7", "5", "12"]]
          }
        },
        {
          title: tr("전체를 24칸으로 맞추기", "Make both totals 24 parts", "把总数都化成24份"),
          text: tr("첫째 줄의 수에 3을, 둘째 줄의 수에 2를 곱합니다. 전체가 24칸으로 같아지니 먹은 양은 9칸에서 14칸으로 늘었습니다.", "Multiply the first row by 3 and the second by 2. Both totals are now 24 parts, and the eaten share increases from 9 parts to 14.", "第一行各数乘3，第二行各数乘2。总数都是24份时，已吃的量从9份增加到14份。"),
          crop: [65, 107, 465, 83],
          marks: ["M409 145 H438", "M276 168 H304", "M499 146 H518"],
          table: {
            columns: [tr("때", "Stage", "时刻"), tr("먹은 양", "Eaten", "已吃"), tr("남은 양", "Left", "剩下"), tr("전체", "Total", "总数")],
            rows: [[tr("처음", "First", "第一次"), "9", "15", "24"], [tr("더 먹은 뒤", "After", "多吃后"), "14", "10", "24"]]
          }
        },
        {
          title: tr("한 칸의 개수에서 전체 구하기", "Use one part to find the total", "先求一份，再求总数"),
          text: tr("늘어난 5칸이 50개에 해당합니다. 한 칸은 10개이므로 전체 24칸은 240개입니다.", "The extra 5 parts represent 50 pieces. Each part is 10 pieces, so 24 parts represent 240 pieces.", "增加的5份是50颗，所以每份10颗，24份就是240颗。"),
          crop: [65, 107, 465, 83],
          marks: ["M499 146 Q509 151 518 146"],
          math: [number(50) + divide + open + number(14) + minus + number(9) + close + equals + number(10),
            number(24) + multiply + number(10) + equals + number(240)]
        }
      ],
      practice: {
        question: tr("한 봉지에서 먹은 초콜릿과 남은 초콜릿의 개수의 비는 1:3이었습니다. 45개를 더 먹은 뒤에는 5:3이 되었습니다. 처음 봉지에 초콜릿이 몇 개 있었나요?", "The ratio of pieces eaten to pieces left in a bag was 1:3. After 45 more pieces were eaten, the ratio was 5:3. How many pieces were in the bag at the start?", "一袋巧克力中，已吃颗数与剩下颗数的比是1:3。再吃45颗后，这个比变成5:3。袋里原来有多少颗？"),
        answer: "120",
        hint: tr("두 경우 모두 처음 봉지의 전체를 8칸으로 맞추세요.", "Use 8 parts for the original total in both ratios.", "把两个比的总份数都化成8份。"),
        solution: tr("전체를 8칸으로 맞추면 먹은 양은 2칸에서 5칸이 됩니다. 늘어난 3칸이 45개이므로 8칸은 120개입니다.", "Out of 8 parts, the amount eaten grows from 2 to 5 parts. The extra 3 parts are 45 pieces, so 8 parts are 120 pieces.", "总份数化成8份后，已吃的量从2份变成5份。增加的3份是45颗，所以8份是120颗。"),
        solutionMath: [number(45) + divide + number(3) + multiply + number(8) + equals + number(120)]
      }
    },
    11: {
      crop: [65, 408, 465, 224],
      title: tr("시곗바늘 끝이 지나간 거리", "Distance travelled by the tips of clock hands", "钟针尖端走过的距离"),
      hint: tr("시곗바늘 끝이 한 바퀴 돌면 바늘 길이를 반지름으로 하는 원의 둘레만큼 이동합니다.", "In one turn, a hand's tip travels around a circle whose radius is the length of the hand.", "钟针转一圈，针尖走完一个圆的周长。圆的半径就是针长。"),
      steps: [
        {
          title: tr("두 바늘 길이를 반지름으로 쓰기", "Use each hand as a radius", "用两根钟针的长度表示半径"),
          text: tr("시침이 r cm라면 분침은 3r cm입니다. 한 바퀴에 시침 끝은 2πr cm, 분침 끝은 6πr cm를 이동합니다.", "If the hour hand is r cm long, the minute hand is 3r cm long. In one turn their tips travel 2πr cm and 6πr cm, respectively.", "设时针长r厘米，分针就长3r厘米。各转一圈时，时针尖走2πr厘米，分针尖走6πr厘米。"),
          crop: [65, 437, 465, 65],
          marks: ["M271 457 Q312 462 358 457"],
          math: [number(2) + "<mi>π</mi><mi>r</mi>" + mathGap + number(2) + "<mi>π</mi>" + multiply + number(3) + "<mi>r</mi>" + equals + number(6) + "<mi>π</mi><mi>r</mi>"]
        },
        {
          title: tr("24시간에 도는 횟수 구하기", "Count the turns in 24 hours", "数24小时内转过的圈数"),
          text: tr("시침은 12시간에 한 바퀴 돌아 24시간에 2회 돕니다. 분침은 한 시간에 한 바퀴 돌아 24회 돕니다. 각각 원 둘레에 회전 수를 곱해 더합니다.", "The hour hand turns once every 12 hours, making 2 turns. The minute hand turns once an hour, making 24. Multiply each circumference by its turns and add.", "时针每12小时转一圈，24小时转2圈。分针每小时转一圈，转24圈。用各自的周长乘圈数，再相加。"),
          crop: [65, 437, 465, 65],
          marks: ["M454 457 Q481 462 511 457"],
          math: [number(2) + multiply + number(2) + "<mi>π</mi><mi>r</mi>" + plus + number(24) + multiply + number(6) + "<mi>π</mi><mi>r</mi>" + equals + number(148) + "<mi>π</mi><mi>r</mi>"]
        },
        {
          title: tr("거리 합에서 시침 길이 구하기", "Find the hour-hand length from the total distance", "根据总路程求时针长"),
          text: tr("거리의 합은 1036π cm입니다. 양쪽을 π로 나눈 뒤 1036을 148로 나누면 시침 길이는 7 cm입니다.", "The total distance is 1036π cm. Divide both sides by π, then divide 1036 by 148 to find 7 cm.", "总路程为1036π厘米。两边先除以π，再用1036除以148，时针长7厘米。"),
          crop: [65, 437, 465, 65],
          marks: ["M302 478 Q327 482 355 478"],
          math: [number(1036) + equals + number(148) + "<mi>r</mi>", "<mi>r</mi>" + equals + number(1036) + divide + number(148) + equals + number(7) + unit("cm")]
        }
      ],
      practice: {
        question: tr("어느 시계의 분침 길이는 시침의 4배입니다. 24시간 동안 두 바늘의 끝이 이동한 거리의 합이 980π cm일 때 시침 길이는 몇 cm인가요?", "A clock's minute hand is four times as long as its hour hand. In 24 hours the two tips together travel 980π cm. How long, in centimetres, is the hour hand?", "一只钟的分针长度是时针的4倍。24小时内，两根针的针尖共走过980π厘米。时针长多少厘米？"),
        answer: "5",
        hint: tr("시침 길이를 r cm로 두고 두 원의 둘레와 회전 수를 함께 생각하세요.", "Call the hour-hand length r cm. Use the two circumferences and their respective turn counts.", "设时针长r厘米。分别找两个圆的周长与对应的圈数。"),
        solution: tr("시침 끝은 2πr cm를 두 번, 분침 끝은 8πr cm를 24번 이동합니다. 그 합인 196πr이 980π이므로 시침은 5 cm입니다.", "The hour tip travels 2πr cm twice. The minute tip travels 8πr cm 24 times. The sum is 196πr, so 980 ÷ 196 gives 5 cm.", "时针尖每圈走2πr厘米，共两圈；分针尖每圈走8πr厘米，共24圈。合计196πr等于980π，所以时针长5厘米。"),
        solutionMath: [number(980) + divide + number(196) + equals + number(5) + unit("cm")]
      }
    },
    12: {
      crop: [65, 76, 462, 218],
      title: tr("공통인수로 끝의 0 세기", "Use a common factor to count trailing zeros", "提取公因数，数末尾的零"),
      hint: tr("9!의 곱셈을 펼쳐 보면 8!에 어떤 수를 곱한 것인가요?", "Expand 9!. Which factor is multiplied by 8!?", "展开9!，它等于8!乘哪个数？"),
      steps: [
        {
          title: tr("공통인수 8!로 묶기", "Factor out 8!", "提取公因数8!"),
          text: tr("9!은 8!에 9를 곱한 값입니다. 두 항에서 8!을 묶으면 1+9가 남습니다.", "The value of 9! is 9 times 8!. Factor 8! out of both terms, leaving 1+9.", "9!等于8!乘9。两项都提取8!后，括号里剩下1+9。"),
          crop: [65, 149, 462, 29],
          marks: ["M294 170 Q310 174 329 170"],
          math: [factorial(8) + plus + factorial(9) + equals + factorial(8) + multiply + open + number(1) + plus + number(9) + close]
        },
        {
          title: tr("10을 만드는 인수 찾기", "Find factors that make 10", "找出乘积为10的因数"),
          text: tr("곱의 끝에 0 하나를 만들려면 인수 2와 5가 한 쌍 필요합니다. 8!의 인수 1부터 8 가운데 5를 만들 수 있는 곳은 5 한 개뿐입니다. 따라서 8! 끝의 0은 하나입니다.", "One trailing zero needs a pair of factors 2 and 5. In the product of the numbers 1 to 8, only 5 provides a factor of 5. There are plenty of factors of 2, so 8! ends in one zero.", "积的末尾每出现一个0，就需要一对因数2和5。在1到8的乘积中，只有5提供一个因数5，而因数2足够，所以8!末尾有一个0。"),
          crop: [65, 149, 462, 29],
          marks: ["M294 170 Q310 174 329 170"],
          math: [number(2) + multiply + number(5) + equals + number(10)]
        },
        {
          title: tr("10을 더 곱하면 늘어나는 0", "Account for the extra factor of 10", "算上多乘10产生的零"),
          text: tr("8!에 10을 곱하면 끝의 0이 하나 더 늘어납니다. 모두 몇 개인지 세어 보세요.", "Multiplying 8! by 10 adds one more trailing zero. Count the zeros altogether.", "8!再乘10，末尾多一个0。算一算一共有几个0。"),
          crop: [65, 149, 462, 29],
          marks: ["M196 170 Q208 174 218 170"],
          math: [factorial(8) + multiply + number(10), number(1) + plus + number(1) + equals + number(2)]
        }
      ],
      practice: {
        question: tr("19! + 20!의 끝에는 0이 몇 개 연달아 있나요? n!은 1부터 n까지 자연수를 모두 곱한 수입니다.", "How many consecutive zeros are at the end of 19! + 20!? Here n! is the product of the whole numbers from 1 to n.", "19! + 20!的末尾有几个连续的0？这里的n!表示从1到n的所有正整数的乘积。"),
        answer: "3",
        hint: tr("19!로 묶은 뒤 인수 5가 몇 개인지 세어 보세요.", "Factor out 19!, then count the factors of 5 in the product.", "提取19!，再数一数乘积中有几个因数5。"),
        solution: tr("19!로 묶으면 19! × 21입니다. 5, 10, 15가 인수 5를 하나씩 제공합니다. 21에는 인수 5가 없고 인수 2는 충분하므로 끝에 0이 세 개 생깁니다.", "The sum is 19! × 21. The factors 5, 10 and 15 each provide one factor of 5. There is no factor of 5 in 21 and there are enough factors of 2. The product ends in three zeros.", "提取19!后得到19! × 21。5、10、15各提供一个因数5。21没有因数5，而因数2足够，所以积的末尾有三个0。"),
        solutionMath: [factorial(19) + plus + factorial(20) + equals + factorial(19) + multiply + open + number(1) + plus + number(20) + close + equals + factorial(19) + multiply + number(21)]
      }
    },
    13: {
      crop: [65, 355, 463, 330],
      title: tr("색칠한 부분의 둘레 비교", "Compare the shaded perimeters", "比较涂色部分的周长"),
      hint: tr("색칠한 경계선을 따라 한 바퀴 돌며 가로 길이와 세로 길이를 따로 모으세요.", "Trace the shaded boundaries. Group the horizontal and vertical lengths separately.", "沿涂色部分的边界走一圈，把横边和竖边的长度分开合计。"),
      steps: [
        {
          title: tr("A의 경계선 따라가기", "Trace the boundary in A", "沿图A的边界走一圈"),
          text: tr("A의 안쪽 가로변과 바깥쪽 위의 짧은 변을 합하면 전체 가로 길이입니다. 세로변도 같은 방법으로 모으면 A의 둘레는 96 cm입니다.", "In A, the inner horizontal edge and the short top edge add up to the full width. Group the vertical edges in the same way. The perimeter of A is 96 cm.", "图A内侧的横边与顶部的短边合起来，等于整张纸的宽。竖边也可以这样合计，所以A的周长是96厘米。"),
          crop: perimeterCrop,
          marks: [elbowBoundary],
          math: [number(2) + multiply + open + number(28) + plus + number(20) + close + equals + number(96)]
        },
        {
          title: tr("B의 분리된 두 둘레", "Count two separate perimeters in B", "合计图B中两块的周长"),
          text: tr("B의 두 색칠한 직사각형은 가로 길이의 합이 28 cm입니다. 두 세로 길이를 합하면 전체 높이 40 cm에서 긴 변 하나와 짧은 변 두 개를 뺀 12 cm가 됩니다.", "The widths of the two shaded rectangles in B add up to 28 cm. Their combined heights are 40 cm minus one long side and two short sides. Those three sides add up to 28 cm, leaving 12 cm.", "图B中两个涂色长方形的横边合计28厘米。两块的竖边合计是40厘米减去一条长边和两条短边。这三条边合起来是28厘米，所以竖边合计12厘米。"),
          crop: perimeterCrop,
          marks: twoPerimeters,
          math: [number(2) + multiply + open + number(28) + plus + number(12) + close + equals + number(80)]
        },
        {
          title: tr("두 둘레의 차", "Find the difference", "求两个周长的差"),
          text: tr("A의 둘레 96 cm에서 B의 둘레 80 cm를 뺍니다.", "Subtract B's perimeter of 80 cm from A's perimeter of 96 cm.", "用A的周长96厘米减去B的周长80厘米。"),
          crop: perimeterCrop,
          marks: [elbowBoundary, ...twoPerimeters],
          math: [number(96) + minus + number(80) + equals + number(16) + unit("cm")]
        }
      ],
      practice: {
        question: tr("가로 22 cm, 세로 16 cm인 두 판에 각각 14 cm × 4 cm 직사각형 네 장을 그림처럼 놓았습니다. A와 B에서 색칠한 영역의 둘레는 몇 cm 차이 나나요?", "Four 14 cm by 4 cm rectangles are laid on each of two 22 cm by 16 cm boards, as shown. What is the difference, in centimetres, between the two shaded perimeters?", "两块板都是长22厘米、宽16厘米。每块板上按图放着四个14厘米乘4厘米的长方形。A与B涂色部分的周长相差多少厘米？"),
        diagram: perimeterPractice,
        answer: "12",
        hint: tr("A에서는 안쪽과 바깥쪽 변을 모으세요. B에서는 색칠한 두 직사각형의 가로와 세로를 따로 더해 보세요.", "Group the inner and outer edges in A. In B, add the shaded rectangles' widths separately from their heights.", "在A中，把内边与外边分组合计。在B中，分别合计两个涂色长方形的横边和竖边。"),
        solution: tr("A는 전체 가로와 세로를 두 번씩 세어 76 cm입니다. B의 폭의 합은 22 cm, 높이의 합은 32 − 22 = 10 cm입니다. B의 둘레는 64 cm이고 차이는 12 cm입니다.", "A includes the full width and height twice, giving 76 cm. In B the widths add up to 22 cm, and the heights add up to 32 − 22 = 10 cm. B has perimeter 64 cm, so the difference is 12 cm.", "A的横边总长是22的两倍，竖边总长是16的两倍，周长是76厘米。B的横边合计22厘米，竖边合计32 − 22 = 10厘米，周长是64厘米，所以相差12厘米。"),
        solutionMath: [number(76) + minus + number(64) + equals + number(12) + unit("cm")]
      }
    },
    14: {
      crop: [65, 76, 460, 314],
      title: tr("학교와 학년 조건", "School and level clues", "学校和年级的条件"),
      hint: tr("같은 학교에 다니는 두 사람이나 같은 학년인 두 사람을 한 묶음으로 놓아 보세요.", "Start by grouping a pair that must be at the same school or in the same level.", "先把必须在同一所学校或同一个年级的两个人分成一组。"),
      steps: [
        {
          title: tr("학교가 같은 두 사람", "The same school", "在同一所学校的两个人"),
          text: tr("Hailey와 Julia가 Light의 두 자리를 차지하면 Asher와 Charles는 둘 다 Bright에 다닙니다. 서로 다른 학교에 다니므로 Hailey와 Julia는 Bright입니다.", "If Hailey and Julia filled both places at Light, Asher and Charles would both go to Bright. Since those two go to different schools, Hailey and Julia must go to Bright.", "如果Hailey和Julia占了Light的两个名额，Asher和Charles就都在Bright。但这两人不同校，因此Hailey和Julia都在Bright。"),
          crop: cluesCrop,
          marks: ["M108 219 Q230 224 348 219", "M108 236 Q210 241 316 236", "M108 269 Q150 272 191 269"],
          table: { columns: schoolColumns, rows: schoolRows.map(([name, school]) => [name, school, "—"]) }
        },
        {
          title: tr("학년이 같은 두 사람", "The same level", "在同一个年级的两个人"),
          text: tr("Lydia와 Charles가 6학년의 두 자리를 차지하면 Julia와 Asher가 모두 4학년이 됩니다. Julia와 Asher의 학년이 다르므로 Lydia와 Charles는 4학년입니다.", "If Lydia and Charles filled both Primary 6 places, Julia and Asher would both be in Primary 4. Those two are in different levels, so Lydia and Charles are in Primary 4.", "如果Lydia和Charles占了小六的两个名额，Julia和Asher就都在小四。但这两人的年级不同，因此Lydia和Charles都在小四。"),
          crop: cluesCrop,
          marks: ["M108 169 Q225 174 341 169", "M108 186 Q214 191 321 186", "M108 202 Q308 207 507 202"],
          table: { columns: schoolColumns, rows: schoolRows }
        },
        {
          title: tr("두 조건을 함께 만족하는 학생", "Who can meet both conditions?", "谁能同时符合两个条件？"),
          text: tr("Bright인 두 사람과 4학년인 두 사람을 제외합니다. Light에 다니는 6학년이 한 명 있으므로 남은 사람을 고릅니다.", "Eliminate the two at Bright and the two in Primary 4. Since there is a Primary 6 student at Light, the only person left must be that student.", "排除Bright的两人和小四的两人。题目说明Light有一位小六学生，所以只能是剩下的人。"),
          crop: [65, 274, 460, 113],
          marks: ["M80 294 Q205 299 326 294", "M89 368 Q118 372 140 367"],
          table: { columns: schoolColumns, rows: schoolRows.map((row, i) => i === 3 ? [row[0], "Light", tr("6학년", "Primary 6", "小六")] : row), marked: [3], status: target }
        }
      ],
      practice: {
        question: tr("작품 A–F 중 3개가 결선에 올랐습니다. 두 작품은 파란 카드, 나머지는 노란 카드입니다. 결선에 오른 작품 중 파란 카드를 붙인 것은 어느 작품인가요?", "Three of the six designs A to F are finalists. Two designs have blue cards and the rest have yellow cards. Which finalist has a blue card?", "作品A至F中有3件入围。2件贴蓝卡，其余贴黄卡。哪件入围作品贴蓝卡？"),
        clues: [
          tr("결선 작품의 파란 카드는 하나뿐입니다.", "Exactly one finalist has a blue card.", "入围作品中只有1件贴蓝卡。"),
          tr("A와 B는 둘 다 결선에 올랐거나 둘 다 오르지 못했습니다. E와 F도 마찬가지입니다.", "A and B are either both finalists or neither is. The same is true of E and F.", "A和B要么都入围，要么都没入围，E和F也一样。"),
          tr("C와 D 중 하나만 결선에 올랐고, A는 결선에 오르지 않았습니다.", "Exactly one of C and D is a finalist. A is not a finalist.", "C和D中只有1件入围，A没入围。"),
          tr("E와 F의 카드 색은 같습니다. C와 D의 색은 다릅니다. D의 카드 색은 A와 같고, B는 노란 카드입니다.", "E and F have cards of the same colour. C and D have different colours. D has the same colour as A, and B has a yellow card.", "E和F的卡同色，C和D的卡不同色，D和A的卡同色，B贴黄卡。")
        ],
        options: ["A", "B", "C", "D", "E", "F"],
        answer: "D",
        hint: tr("A가 결선에 오르지 않았어요. 그러면 E와 F는 둘 다 결선에 올랐을까요?", "A is not a finalist. What does that tell you about E and F?", "A没入围。想一想，E和F都入围了吗？"),
        solution: tr("A와 B가 빠지므로 E와 F는 둘 다 결선에 올랐습니다. 결선의 파란 카드는 하나뿐이라 같은 색인 E와 F는 둘 다 노란색입니다. B도 노란색입니다. A와 D까지 노란색이면 C만 파란색이 되어 파란 카드가 두 장이라는 조건에 어긋납니다. A와 D가 파란색이고, A는 결선에 오르지 않았으므로 답은 D입니다.", "A and B are out, so E and F are both finalists. They share a colour and only one finalist has a blue card, so both have yellow cards. B is yellow too. If A and D were also yellow, only C could be blue. There are two blue cards, so A and D must be blue. A is out, leaving D.", "A和B都没入围，所以E和F都入围。E和F的卡同色，入围作品中只有1件贴蓝卡，所以E和F都贴黄卡。B也贴黄卡。如果A和D也贴黄卡，就只有C贴蓝卡。因为蓝卡有两张，A和D都贴蓝卡。A没入围，所以答案是D。")
      }
    },
    15: {
      crop: [65, 438, 440, 178],
      title: tr("시침과 분침이 가장 가까운 시각", "When the clock hands are closest", "时针与分针最接近的时刻"),
      hint: tr("시침도 분침이 움직이는 동안 조금씩 움직입니다. 두 바늘이 1분 동안 각각 몇 도 움직이는지 구하세요.", "The hour hand moves while the minute hand is moving. Find how many degrees each turns in one minute.", "分针转动时时针也在转动。先求两根针每分钟各转多少度。"),
      steps: [
        {
          title: tr("두 바늘의 1분 회전각", "Find how far each hand turns in one minute", "求两根针每分钟转过的角度"),
          text: tr("분침은 60분에 360°, 시침은 60분에 30° 움직입니다. 1분 동안 움직이는 각은 각각 6°와 0.5°입니다.", "In 60 minutes the minute hand turns 360° and the hour hand turns 30°. In one minute they turn 6° and 0.5°, respectively.", "60分钟内，分针转360°，时针转30°。所以每分钟分别转6°和0.5°。"),
          crop: [65, 459, 440, 45],
          marks: ["M334 479 Q397 483 468 479"],
          math: [number(360) + divide + number(60) + equals + number(6) + unit("°") + mathGap + number(30) + divide + number(60) + equals + number(0.5) + unit("°")]
        },
        {
          title: tr("9시부터 벌어진 각을 좁히기", "Close the starting gap at 9 o’clock", "缩小9点整时的角度差"),
          text: tr("12시 방향에서 시계 방향으로 잰 시침의 각은 270°에서 시작합니다. 분침이 1분에 5.5°씩 따라잡으므로 처음 만나는 때는 9시에서 49분보다 약간 지난 때입니다.", "Measured clockwise from 12, the hour hand starts at 270°. The minute hand gains 5.5° a minute. Its first catch-up is just over 49 minutes after 9 o’clock.", "从12点方向顺时针量，时针从270°开始。分针每分钟追近5.5°，所以两针第一次重合是在9点过了略多于49分钟时。"),
          crop: [77, 501, 66, 111],
          marks: ["M110 516 V604"],
          math: [number(270) + divide + number(5.5) + equals + frac(540, 11)]
        },
        {
          title: tr("보기의 시각에서 두 바늘 각 비교하기", "Compare the gaps at the listed times", "比较各选项中的两针夹角"),
          text: tr("9시 49분에는 두 바늘 사이가 0.5°입니다. 앞뒤인 9시 48분의 6°, 9시 50분의 5°보다 작고 그보다 더 떨어진 시각의 각은 더 큽니다.", "At 9:49 the gap is 0.5°. It is smaller than 6° at 9:48 or 5° at 9:50. The times farther away have larger gaps.", "9点49分两针相差0.5°，比9点48分的6°和9点50分的5°都小。离重合时刻更远，角度差也较大。"),
          crop: [77, 521, 66, 70],
          marks: ["M89 564 Q108 568 136 564"],
          diagram: clockComparison
        }
      ],
      practice: {
        question: tr("7시 36분, 37분, 38분, 39분, 40분 중 두 시곗바늘 사이의 각이 가장 작은 때는 7시 몇 분인가요? 분만 쓰세요.", "Of 7:36, 7:37, 7:38, 7:39 and 7:40, at which time is the angle between the hands smallest? Enter just the minutes.", "7点36分、37分、38分、39分和40分中，哪一刻两根钟针的夹角最小？只填分钟数。"),
        answer: "38",
        hint: tr("7시 정각에 시침은 12시 방향에서 시계 방향으로 210°만큼 떨어져 있습니다.", "At 7 o’clock the hour hand is 210° clockwise from 12.", "7点整时，从12点方向顺时针量到时针是210°。"),
        solution: tr("분침이 1분에 5.5°씩 따라잡습니다. 38분 동안 209°를 따라잡아 1°가 남고, 39분에는 4.5°만큼 앞섭니다. 나머지 시각은 더 멉니다.", "The minute hand gains 5.5° each minute. After 38 minutes it has gained 209°, leaving 1°. At 39 minutes it is already 4.5° ahead. The other times have larger gaps.", "分针每分钟追近5.5°。38分钟追近209°，还相差1°；到39分钟已领先4.5°。其余时刻的夹角更大。")
      }
    },
    16: {
      crop: [65, 234, 310, 100],
      title: tr("곱의 일의 자리", "The ones digit of a product", "积的个位数字"),
      hint: tr("인수 2와 인수 3을 하나씩 묶으면 곱은 얼마일까요?", "What is the product of one factor of 2 and one factor of 3?", "把一个因数2和一个因数3配成一组，乘积是多少？"),
      steps: [
        {
          title: tr("인수의 개수 세기", "Count the factors", "数一数因数"),
          text: tr("2는 20개, 3은 24개입니다. 두 수를 하나씩 짝지으면 몇 묶음을 만들 수 있는지 세어 보세요.", "There are twenty factors of 2 and twenty-four of 3. Count how many pairs have one of each.", "有20个因数2和24个因数3。每组各取一个，看看能配成多少组。"),
          marks: ["M223 327 Q258 330 293 327", "M307 327 Q337 330 366 327"],
          math: [power(2, 20) + multiply + power(3, 24)]
        },
        {
          title: tr("2와 3을 짝짓기", "Pair each 2 with a 3", "把2和3配对"),
          text: tr("한 묶음의 곱은 6입니다. 스무 묶음을 만든 뒤 3이 네 개 남습니다.", "Each pair has a product of 6. After making twenty pairs, four factors of 3 remain.", "每组的乘积是6。配成20组后，还剩4个因数3。"),
          marks: ["M225 297 C242 284 287 284 309 297", "M303 293 L309 297 L304 300", "M307 327 Q337 330 366 327"],
          math: [power(2, 20) + multiply + power(3, 24) + equals + power(6, 20) + multiply + power(3, 4)]
        },
        {
          title: tr("일의 자리만 곱하기", "Multiply the ones digits", "用个位数字相乘"),
          text: tr("일의 자리가 6인 수에 6을 곱해도 일의 자리는 6입니다. 남은 3 네 개의 곱은 81이므로 두 부분의 일의 자리를 곱합니다.", "A number ending in 6 still ends in 6 when multiplied by 6. The other four factors of 3 multiply to 81. Multiply the two ones digits.", "个位是6的数乘以6，积的个位仍是6。剩下4个因数3的乘积是81。最后把两部分的个位数字相乘。"),
          marks: ["M223 327 Q258 330 293 327", "M307 327 Q337 330 366 327", "M371 315 Q374 295 369 289"],
          math: [power(3, 4) + equals + "<mn>81</mn>", "<mn>6</mn>" + multiply + "<mn>1</mn>" + equals],
          appendAnswer: true
        }
      ],
      practice: {
        question: tr("다음 곱의 일의 자리 숫자를 구하세요.", "Find the ones digit of this product.", "求下面这个乘积的个位数字。"),
        math: [power(3, 7) + multiply + power(2, 10) + multiply + power(7, 2)],
        answer: "2",
        hint: tr("3 일곱 개와 2 일곱 개를 짝짓고, 남은 인수를 따로 곱해 보세요.", "Pair seven factors of 3 with seven factors of 2. Work out the product of the remaining factors separately.", "先把7个因数3和7个因数2配对，再把剩下的因数相乘。"),
        solution: tr("일곱 묶음의 곱은 일의 자리가 6입니다. 남은 인수의 곱은 392입니다. 6과 392의 일의 자리인 2를 곱하면 12가 됩니다.", "The seven pairs give a product ending in 6. The remaining factors multiply to 392. Multiplying the ones digits, 6 and 2, gives 12.", "7组的乘积个位是6。剩下的因数相乘得392。两个个位数字6和2相乘得12。"),
        solutionMath: [power(3, 7) + multiply + power(2, 10) + multiply + power(7, 2) + equals + power(6, 7) + multiply + "<mn>392</mn>"]
      }
    },
    17: {
      crop: [65, 428, 312, 207],
      title: tr("여러 크기의 삼각형 세기", "Count triangles of different sizes", "数面积大小不同的三角形"),
      hint: tr("가장 작은 삼각형을 먼저 찾으세요. 작은 영역 여러 개를 합쳐 만든 삼각형도 있습니다.", "Start with the smallest triangles. A larger triangle may contain several small regions.", "先找最小的三角形。较大的三角形也可能由几个小区域组成。"),
      steps: [
        {
          title: tr("작은 영역 하나인 삼각형", "Triangles made of one region", "只含一个小区域的三角形"),
          text: tr("한 칸만 포함하고 경계가 세 변인 영역을 셉니다. 표시한 왼쪽 아래 도형처럼 한 칸짜리 삼각형이 11개 있습니다.", "Count regions that have three sides and contain just one small region. There are 11, including the one marked at the bottom left.", "数边界有三条边、只包含一个小区域的图形。例如左下方标出的这个三角形。这样的三角形有11个。"),
          crop: triangleCrop,
          marks: ["M229.31 627.4 L270.116 613.852 L274.65 627.4 Z"],
          table: { columns: triangleColumns, rows: triangleRows.slice(0, 1) }
        },
        {
          title: tr("작은 영역 여러 개를 묶기", "Join small regions", "合并几个小区域"),
          text: tr("두 영역을 묶은 뒤 바깥 경계가 세 개의 곧은 변인지 확인합니다. 이런 삼각형은 12개입니다. 묶는 순서가 달라도 꼭짓점이 같으면 한 번만 셉니다.", "Join two regions and check whether the outer boundary has three straight sides. This gives 12 triangles. Count the same three vertices only once.", "把两个小区域合起来，再检查外边界是否是三条直边。这样可以找到12个三角形。同一组三个顶点只数一次。"),
          crop: triangleCrop,
          marks: ["M229.31 627.4 L229.31 582.24 L297.32 604.82 Z"],
          table: { columns: triangleColumns, rows: triangleRows.slice(0, 2) }
        },
        {
          title: tr("작은 영역 세 개 묶기", "Join three small regions", "合并三个小区域"),
          text: tr("아래쪽에서 세 영역을 한데 묶은 예입니다. 안쪽의 선은 세지 않고, 바깥쪽 경계가 곧은 변 세 개로 이루어졌는지 봅니다. 이 크기의 삼각형은 6개입니다.", "The outline joins three regions near the bottom. Ignore the lines inside and check that the boundary has exactly three straight sides. There are six triangles in this group.", "下方的轮廓把三个小区域合起来。略过内部的线，检查边界是不是恰好由三条直边组成。这一组有6个三角形。"),
          crop: triangleCrop,
          marks: ["M229.31 627.4 L297.32 604.82 L319.99 627.4 Z"],
          table: { columns: triangleColumns, rows: triangleRows.slice(0, 3) }
        },
        {
          title: tr("작은 영역 네 개 묶기", "Join four small regions", "合并四个小区域"),
          text: tr("긴 변 중간에 교점이 있어도 같은 직선 위에 있으면 한 변입니다. 표시한 도형은 작은 영역 네 개를 포함합니다. 이 크기의 삼각형은 6개입니다.", "An intersection on a straight side does not split it into two sides. The outline contains four small regions. There are six triangles in this group.", "一条直边上的交点不会把它变成两条边。标出的图形包含四个小区域。这一组有6个三角形。"),
          crop: triangleCrop,
          marks: ["M229.31 627.4 L229.31 537.08 L297.32 604.82 Z"],
          table: { columns: triangleColumns, rows: triangleRows.slice(0, 4) }
        },
        {
          title: tr("작은 영역 다섯 개 묶기", "Join five small regions", "合并五个小区域"),
          text: tr("그림 아래쪽 전체를 밑변으로 쓰는 예입니다. 같은 밑변을 쓰더라도 셋째 꼭짓점이 다르면 다른 삼각형입니다. 작은 영역 다섯 개를 포함하는 삼각형은 3개입니다.", "This example uses the entire bottom edge as its base. Even with the same base, a different third vertex makes a different triangle. Three triangles contain five small regions.", "这个例子以整条底边为底。即使底相同，第三个顶点不同就是另一个三角形。包含五个小区域的三角形有3个。"),
          crop: triangleCrop,
          marks: ["M229.31 627.4 L297.32 604.82 L365.33 627.4 Z"],
          table: { columns: triangleColumns, rows: triangleRows.slice(0, 5) }
        },
        {
          title: tr("일곱 영역을 포함하는 삼각형과 전체 개수", "Count the seven-region triangles and add the groups", "数包含七个小区域的三角形并求总数"),
          text: tr("표시한 도형처럼 작은 영역 일곱 개를 포함하는 삼각형은 4개입니다. 여섯 영역을 포함하는 삼각형은 없습니다. 표의 오른쪽 열을 모두 더합니다.", "Four triangles contain seven small regions, including the one shown. No triangle contains exactly six regions. Add the counts in the right column.", "包含七个小区域的三角形有4个，图中标出了其中一个。没有三角形恰好包含六个小区域。把右栏的数量相加。"),
          crop: triangleCrop,
          marks: ["M229.31 627.4 L229.31 582.24 L365.33 627.4 Z"],
          table: { columns: triangleColumns, rows: triangleRows },
          math: [[11, 12, 6, 6, 3, 4].map(number).join(plus) + equals + number(42)]
        }
      ],
      practice: {
        question: tr("정사각형에 두 대각선을 그었습니다. 그림에서 크고 작은 삼각형은 모두 몇 개인가요?", "Both diagonals are drawn inside a square. How many triangles of all sizes are in the figure?", "在正方形中画了两条对角线。图中一共有多少个大小不同的三角形？"),
        diagram: crossedSquare,
        answer: "8",
        hint: tr("대각선이 만나는 점을 꼭짓점으로 쓰는 삼각형과 쓰지 않는 삼각형을 따로 세세요.", "Count triangles using the centre as a vertex separately from triangles that do not.", "分别数以中心为顶点的三角形和不以中心为顶点的三角形。"),
        solution: tr("가운데 점과 정사각형 한 변을 쓰는 작은 삼각형이 4개입니다. 정사각형의 꼭짓점 세 개로 만든 큰 삼각형도 4개입니다. 합하면 8개입니다.", "There are four small triangles using the centre and one side of the square, and four large triangles using three corners of the square. That makes eight in total.", "以中心和正方形一条边组成的小三角形有4个。用正方形的三个顶点组成的大三角形也有4个。所以一共有8个。"),
        solutionMath: [number(4) + plus + number(4) + equals + number(8)]
      }
    },
    18: {
      crop: [65, 75, 390, 104],
      title: tr("분수의 합에서 같은 항 지우기", "Cancelling terms in a sum of fractions", "用相消法计算分数的和"),
      hint: tr("분모가 이웃한 두 분수를 통분해 빼면 분자에 무엇이 남을까요?", "What is the numerator when you subtract one twenty-fifth from one twentieth?", "把相邻两个数的倒数通分相减，分子会剩下什么？"),
      steps: [
        {
          title: tr("분수 하나를 차로 나타내기", "Rewrite one term as a difference", "把一项写成两个分数的差"),
          text: tr("분자가 1인 두 분수를 통분해 빼면 분자는 두 분모의 차인 5입니다. 그 차에 5분의 1을 곱하면 원래 첫 항이 됩니다.", "Subtract the two unit fractions using a common denominator. The numerator is the difference between the original denominators, 5. Multiply by one fifth to recover the first term.", "把两个分子是1的分数通分相减，分子是原来两个分母的差5。再乘五分之一，就得到原式的第一项。"),
          marks: ["M151 171 Q171 174 192 171", "M207 171 Q227 174 247 171"],
          math: [productDenominator(20, 25) + equals + frac(1, 5) + multiply + open + frac(1, 20) + minus + frac(1, 25) + close]
        },
        {
          title: tr("더한 항과 뺀 항을 짝짓기", "Match terms with opposite signs", "把一加一减的项配对"),
          text: tr("두 번째 항도 분수의 차로 바꾸면, 같은 25분의 1이 한 번 빠지고 한 번 더해집니다. 가운데 항은 이처럼 서로 없어집니다.", "Rewrite the second term the same way. One twenty-fifth is subtracted once and added once. The terms in the middle cancel in pairs.", "用同样的方法改写第二项。二十五分之一减去一次，又加上一次。中间各项也这样两两抵消。"),
          marks: ["M181 172 Q207 181 220 172", "M214 172 L220 172 L219 177", "M235 170 Q259 178 274 170"],
          math: [open + frac(1, 20) + minus + frac(1, 25, true) + close + plus + open + frac(1, 25, true) + minus + frac(1, 30) + close + plus + "<mo>⋯</mo>"]
        },
        {
          title: tr("양끝에 남은 분수 계산하기", "Calculate with the two end terms", "计算首尾留下的分数"),
          text: tr("처음과 마지막 분수만 남습니다. 괄호 안 두 항에 2020을 곱하면 101과 1의 차가 나옵니다. 그 차를 5로 나눕니다.", "Only the first and last fractions remain. Multiply each term inside the brackets by 2020 to get the difference between 101 and 1. Then divide by 5.", "只剩下首尾两个分数。把括号内两项分别乘2020，得到101与1的差，再把这个差除以5。"),
          marks: ["M151 171 Q170 174 191 171", "M328 171 Q360 174 396 171", "M404 164 Q424 167 444 164"],
          math: [frac(1, 5) + multiply + open + frac(1, 20) + minus + frac(1, 2020) + close + multiply + "<mn>2020</mn>" + equals],
          appendAnswer: true
        }
      ],
      practice: {
        question: tr("다음 분수의 합을 구하세요.", "Find the sum of these fractions.", "求下面这些分数的和。"),
        math: [
          productDenominator(4, 8) + plus + productDenominator(8, 12) + plus + "<mo>⋯</mo>" + plus + productDenominator(28, 32)
        ],
        answer: "7/128",
        hint: tr("분모의 두 인수 차이는 4입니다. 첫 항을 두 분수의 차로 나타내 보세요.", "The two factors in each denominator differ by 4. Rewrite the first term as a difference of two fractions.", "每个分母中的两个因数相差4。把第一项写成两个分数的差。"),
        solution: tr("모든 항을 같은 방법으로 바꾸면 가운데 분수가 한 번 더해지고 한 번 빠집니다. 처음과 마지막 분수의 차에 4분의 1을 곱합니다.", "Rewrite each term in the same way. The fractions in the middle cancel in pairs. Multiply the difference between the first and last fractions by one quarter.", "用同样的方法改写每一项。中间的分数一加一减，成对抵消。用首尾两个分数的差乘四分之一。"),
        solutionMath: [frac(1, 4) + multiply + open + frac(1, 4) + minus + frac(1, 32) + close + equals + frac(7, 128)]
      }
    },
    19: {
      crop: [65, 326, 467, 140],
      title: tr("과일의 개수를 같은 단위로 나타내기", "Use the same unit for every fruit", "用相同的份数表示水果数量"),
      hint: tr("사과가 두 비에 모두 들어갑니다. 두 곳에서 사과의 칸 수를 8로 맞추세요.", "Apples occur in both ratios. Give apples 8 parts in both.", "苹果出现在两个比中。先把两个比中的苹果都化成8份。"),
      steps: [
        {
          title: tr("사과 8칸에 다른 과일 맞추기", "Match both ratios at 8 parts for apples", "让两个比中的苹果都是8份"),
          text: tr("오렌지 5칸에 사과 4칸이라는 비를 두 배로 바꿉니다. 사과 8칸에 오렌지는 10칸, 배는 3칸입니다.", "Double the ratio of 5 parts oranges to 4 parts apples. With 8 parts apples there are 10 parts oranges and 3 parts pears.", "把橙子5份、苹果4份的比同时乘2。苹果是8份时，橙子是10份，梨是3份。"),
          crop: [65, 350, 463, 52],
          marks: ["M264 376 H273", "M304 398 H332"],
          table: { columns: fruitColumns, rows: [["10", "8", "3", "—"]] }
        },
        {
          title: tr("전체와 바나나 칸 수 구하기", "Find the whole and the banana share", "求总份数和香蕉的份数"),
          text: tr("오렌지 10칸은 전체의 20%, 즉 5분의 1입니다. 전체가 50칸이므로 나머지 바나나는 29칸입니다.", "The 10 orange parts are 20%, or one fifth, of the whole. The whole is 50 parts, leaving 29 parts for bananas.", "橙子10份占总数的20%，也就是五分之一。总数是50份，剩下的香蕉占29份。"),
          crop: [65, 400, 465, 66],
          marks: ["M94 420 Q107 424 121 420"],
          table: { columns: fruitColumns, rows: [["10", "8", "3", "29"]] },
          math: [number(50) + minus + open + number(10) + plus + number(8) + plus + number(3) + close + equals + number(29)]
        },
        {
          title: tr("8칸 차이를 실제 개수로 바꾸기", "Use the 8-part difference to find the count", "用相差的8份求实际数量"),
          text: tr("바나나와 나머지 과일의 차는 29−21=8칸이고, 실제로는 48개 차이입니다. 한 칸에 6개이므로 전체 50칸은 300개입니다.", "Bananas exceed the other fruits by 29−21=8 parts, which is 48 fruits. Each part is 6 fruits, so 50 parts are 300 fruits.", "香蕉比其他水果多29−21=8份，实际多48个。每份有6个，所以50份有300个。"),
          crop: [65, 400, 465, 66],
          marks: ["M494 421 Q502 427 511 421", "M76 442 H261"],
          diagram: fruitDifference,
          math: [number(48) + divide + number(8) + multiply + number(50) + equals + number(300)]
        }
      ],
      practice: {
        question: tr("사과는 오렌지 개수의 4분의 3, 배는 사과 개수의 3분의 2입니다. 오렌지는 전체의 20%이고 나머지는 바나나입니다. 바나나가 다른 과일을 모두 더한 것보다 18개 많으면 전체는 몇 개인가요?", "There are three quarters as many apples as oranges and two thirds as many pears as apples. Oranges are 20% of all the fruit. The rest are bananas, which outnumber all other fruit combined by 18. How many fruits are there altogether?", "苹果数是橙子数的四分之三，梨数是苹果数的三分之二。橙子占总数的20%，其余是香蕉。香蕉比其他水果加起来多18个。共有多少个水果？"),
        answer: "180",
        hint: tr("오렌지, 사과, 배를 각각 4칸, 3칸, 2칸으로 두고 전체를 구하세요.", "Use 4 parts oranges, 3 parts apples and 2 parts pears. Find the total number of parts.", "把橙子、苹果、梨分别设为4份、3份、2份，再求总份数。"),
        solution: tr("전체는 20칸이고 바나나는 11칸입니다. 나머지 과일 9칸과 2칸 차이가 나며, 그 차이가 18개입니다. 한 칸이 9개이므로 모두 180개입니다.", "The total is 20 parts, so bananas are 11 parts and all other fruits are 9. The difference of 2 parts represents 18 fruits. Each part is 9 fruits, and 20 parts are 180 fruits.", "总共20份，香蕉11份，其他水果9份。相差的2份是18个，所以每份9个，20份一共180个。")
      }
    },
    20: {
      crop: [65, 76, 465, 101],
      title: tr("쪽번호의 자릿수 세기", "Count the digits in page numbers", "数页码中的数字"),
      hint: tr("1~9쪽에는 한 자리, 10~99쪽에는 두 자리씩 씁니다. 세 자리 쪽번호는 100부터 시작합니다.", "Use one digit per page from 1 to 9 and two from 10 to 99. Three-digit page numbers begin at 100.", "第1到9页各用一位数字，第10到99页各用两位数。从第100页开始，每页要用三位数。"),
      steps: [
        {
          title: tr("쪽번호를 세 구간으로 나누기", "Split the page numbers into three ranges", "按位数把页码分成三段"),
          text: tr("마지막 쪽번호를 x라 하면, 한 자리 번호는 9개, 두 자리 번호는 90개, 세 자리 번호는 x−99개입니다.", "With x as the last page number, there are 9 one-digit numbers, 90 two-digit numbers and x−99 three-digit numbers.", "设最后一页的页码为x。一位数页码有9个，两位数有90个，三位数有x−99个。"),
          crop: [65, 105, 465, 65],
          marks: ["M381 147 H493"],
          table: { columns: pageColumns, rows: pageRows }
        },
        {
          title: tr("번호에 쓰인 숫자 개수 더하기", "Add the digits used in the three ranges", "加总三段页码使用的数字"),
          text: tr("각 구간의 쪽수에 쪽번호의 자릿수를 곱합니다. 구간별 숫자 개수를 더하면 3x−108입니다.", "Multiply the number of pages in each range by the digits per page. Adding the three counts gives 3x−108.", "每一段用页数乘每个页码的位数。三段相加得到3x−108。"),
          crop: [65, 105, 465, 65],
          marks: ["M132 127 H294"],
          math: [number(9) + plus + number(180) + plus + number(3) + open + variableX + minus + number(99) + close + equals + number(3) + variableX + minus + number(108)]
        },
        {
          title: tr("두 배라는 조건 쓰기", "Use the twice-the-page-count condition", "用数字个数等于页数两倍的条件"),
          text: tr("쪽번호에 쓴 숫자 개수는 쪽수의 두 배입니다. 3x−108=2x에서 양쪽의 2x를 빼면 책은 108쪽입니다.", "The digit count is twice the number of pages. Subtract 2x from both sides of 3x−108=2x to get 108 pages.", "数字个数是页数的两倍。在3x−108=2x两边减去2x，得到这本书有108页。"),
          crop: [65, 105, 465, 65],
          marks: ["M351 127 Q401 132 451 127"],
          math: [number(3) + variableX + minus + number(108) + equals + number(2) + variableX + mathGap + variableX + equals + number(108)]
        }
      ],
      practice: {
        question: tr("책의 쪽수는 세 자리입니다. 1쪽부터 마지막 쪽까지 번호를 적는 데 쓴 숫자의 개수는 전체 쪽수의 두 배보다 27개 많습니다. 책은 몇 쪽인가요?", "A book has a three-digit number of pages. It takes 27 more digits to print all page numbers starting from 1 than twice the number of pages. How many pages are there?", "一本书的页数是三位数。从第1页开始编号，所用的数字个数比页数的两倍多27个。这本书有多少页？"),
        answer: "135",
        hint: tr("100쪽부터는 번호 하나를 적을 때 숫자를 세 개씩 씁니다.", "From page 100 onward, each page number uses three digits.", "从第100页开始，一个页码要用三位数字。"),
        solution: tr("한 자리 번호에 9개, 두 자리 번호에 180개, 세 자리 번호에 3(x−99)개를 써서 3x−108개를 씁니다. 이 값이 2x+27이므로 x=135입니다.", "There are 9 digits in the one-digit numbers, 180 in the two-digit numbers and 3(x−99) in the three-digit numbers. Thus 3x−108=2x+27, so x=135.", "一位数页码用9个数字，两位数用180个，三位数用3(x−99)个。由3x−108=2x+27，解得x=135。")
      }
    },
    21: {
      crop: [65, 385, 463, 122],
      title: tr("타고 남은 길이에서 처음 높이 구하기", "Find the original height from what remains", "由剩下的高度求原来的高度"),
      hint: tr("두 초는 2시간 뒤 같은 높이입니다. A가 시간당 몇 mm 줄어드는지 먼저 구하세요.", "The candles have equal heights after 2 hours. First find how many millimetres candle A loses per hour.", "两根蜡烛点燃2小时后一样高。先求蜡烛A每小时缩短多少毫米。"),
      steps: [
        {
          title: tr("A가 2시간 뒤 남긴 높이", "Find the height of A after 2 hours", "求蜡烛A在2小时后剩下的高度"),
          text: tr("A는 24시간 동안 일정하게 타므로 한 시간에 7 mm씩 짧아집니다. 2시간 뒤에는 154 mm가 남고 그때 B도 같은 높이입니다.", "Candle A burns evenly over 24 hours and loses 7 mm per hour. After 2 hours it is 154 mm high, the same as candle B at that time.", "蜡烛A均匀燃烧24小时，每小时缩短7毫米。经过2小时还剩154毫米，此时B也是154毫米。"),
          crop: [65, 437, 465, 68],
          marks: ["M87 460 H106", "M484 482 H505"],
          math: [number(168) + divide + number(24) + equals + number(7) + mathGap + number(168) + minus + number(2) + multiply + number(7) + equals + number(154)]
        },
        {
          title: tr("B에서 남은 몫 표시하기", "Mark the fraction left on B", "标出蜡烛B剩下的部分"),
          text: tr("B는 16시간 동안 탑니다. 2시간이 지나면 전체 높이의 8분의 1이 타고 8분의 7이 남습니다.", "Candle B burns in 16 hours. After 2 hours it has lost one eighth of its height, so seven eighths remain.", "蜡烛B要16小时烧完。经过2小时，烧掉原来高度的八分之一，剩下八分之七。"),
          crop: [65, 437, 465, 68],
          marks: ["M291 460 H308", "M228 481 Q259 485 283 481"],
          math: [frac(2, 16) + equals + frac(1, 8)],
          diagram: candleParts
        },
        {
          title: tr("일곱 칸에서 여덟 칸으로", "Restore the eighth part", "从七份还原到八份"),
          text: tr("남은 일곱 칸이 154 mm입니다. 154를 7로 나누어 한 칸의 높이를 구한 뒤 8을 곱합니다.", "Seven equal parts have a total height of 154 mm. Divide by 7 to find one part, then multiply by 8.", "剩下的7份高154毫米。先除以7求一份，再乘8求原来的高度。"),
          crop: [65, 437, 465, 68],
          marks: ["M118 482 H281", "M103 502 H227"],
          math: [number(154) + divide + frac(7, 8) + equals + number(176) + unit("mm")]
        }
      ],
      practice: {
        question: tr("초 A는 처음 높이가 200 mm이고 30시간 동안 일정하게 탑니다. 초 B는 18시간 동안 일정하게 탑니다. 동시에 켠 지 3시간 뒤 높이가 같을 때 B의 처음 높이는 몇 mm인가요?", "Candle A starts at 200 mm and burns evenly in 30 hours. Candle B burns evenly in 18 hours. They are the same height 3 hours after being lit together. What was B's original height in millimetres?", "蜡烛A原来高200毫米，均匀燃烧30小时。蜡烛B均匀燃烧18小时。同时点燃3小时后，两根一样高。B原来高多少毫米？"),
        answer: "216",
        hint: tr("3시간 뒤 A는 180 mm입니다. 그 높이는 B의 처음 높이의 몇 분의 몇일까요?", "After 3 hours A is 180 mm high. What fraction of B's original height is that?", "3小时后，A还高180毫米。这个高度占B原来高度的几分之几？"),
        solution: tr("A는 처음 높이에서 10분의 1인 20 mm가 줄어 180 mm입니다. B는 6분의 5가 남았으므로 처음에는 180÷5×6=216 mm였습니다.", "A has lost one tenth, 20 mm, leaving 180 mm. That is five sixths of B's original height, so B started at 180÷5×6=216 mm.", "A烧掉原来高度的十分之一，也就是20毫米，剩下180毫米。180毫米是B原来高度的六分之五，所以B原来高180÷5×6=216毫米。"),
        solutionMath: [number(180) + divide + frac(5, 6) + equals + number(216) + unit("mm")]
      }
    },
    22: {
      crop: [65, 76, 460, 113],
      title: tr("동률과 승리", "A tie and an outright win", "同票与单独胜出"),
      hint: tr("이미 센 표와 아직 세지 않은 표를 나누어 보세요.", "Separate the votes already counted from the votes still to count.", "先把已经点算的票数和还没点算的票数分开。"),
      steps: [
        {
          title: tr("아직 세지 않은 표", "Find the votes left to count", "求还没点算的票数"),
          text: tr("네 후보가 지금까지 얻은 표를 더합니다. 전체에서 그 합을 빼면 아직 세지 않은 표의 수가 나옵니다.", "Add the four counts so far. Subtract the sum from the total to find how many votes remain.", "先把四位候选人已得到的票数相加，再用总票数减去这个和。"),
          marks: ["M218 136 Q229 138 238 136", "M93 151 Q267 157 442 151"],
          math: [number(382) + minus + open + [90, 45, 69, 78].map(number).join(plus) + close + equals + number(100)]
        },
        {
          title: tr("동률이 되는 경우", "Find the split that gives a tie", "找出同票的情况"),
          text: tr("Amelia가 받지 못한 표를 현재 2위 Diana에게 모두 준다고 생각해 보세요. 격차만큼 Diana에게 12표를 먼저 주고, 나머지 88표를 똑같이 나누면 동률입니다.", "Give every vote that Amelia does not receive to Diana, the current runner-up. Give Diana 12 votes to close the gap, then split the remaining 88 equally to produce a tie.", "把Amelia没拿到的票全算给目前排名第二的Diana。先给Diana 12票追平差距，再把剩下的88票平分，两人就会同票。"),
          marks: ["M93 151 Q100 154 106 151", "M429 151 Q435 154 442 151"],
          table: { columns: voteColumns, caption: voteCaption, rows: [tiedVotes] }
        },
        {
          title: tr("승리를 보장하는 총득표", "Find the total that guarantees a win", "求保证胜出的总票数"),
          text: tr("동률을 만드는 배분에서 Diana의 표 한 장을 Amelia에게 옮기면 Amelia가 앞섭니다. 처음 얻은 표에 새로 얻은 표를 더해 최종 득표를 구하세요.", "Move one vote from Diana to Amelia in the tied split. Amelia then finishes ahead. Add her new votes to the ones already counted to get her final total.", "把同票时分给Diana的一张票改给Amelia，Amelia就会领先。把新得到的票加到已点算的票数上，求出最终票数。"),
          marks: ["M73 166 Q158 171 251 166", "M72 181 Q119 185 168 182"],
          table: { columns: voteColumns, caption: voteCaption, rows: [tiedVotes, winningVotes], marked: [1] }
        }
      ],
      practice: {
        question: tr("축제 포스터 네 작품에 모두 264표가 들어왔습니다. 지금까지 센 표는 나래 72표, 민준 54표, 서윤 38표, 지호 26표입니다. 나래가 단독 1위를 하려면 아직 세지 않은 표 중 적어도 몇 표를 받아야 하나요?", "There are 264 votes for four festival posters. So far Nara has 72 votes, Minjun 54, Seoyun 38 and Jiho 26. What is the smallest number of uncounted votes Nara needs to finish alone in first place?", "四幅庆典海报共收到264票。目前娜拉有72票、民俊54票、瑞允38票、志浩26票。娜拉至少要拿到多少张还没点算的票，才能独占第一名？"),
        answer: "29",
        hint: tr("나래가 받지 못한 표를 현재 2위가 모두 받는다고 생각해 보세요.", "Give all the votes Nara does not receive to the current runner-up.", "把娜拉没拿到的票全算给目前排名第二的人。"),
        solution: tr("남은 표 74개를 나래 28표, 민준 46표로 나누면 두 사람 모두 100표입니다. 한 표를 나래에게 옮기면 101표 대 99표가 됩니다. 나래에게 필요한 새 표는 29표입니다.", "There are 74 votes left. If Nara gets 28 and Minjun gets the other 46, both finish with 100. Move one vote to Nara and she wins 101 to 99. She needs 29 new votes.", "还剩74票。娜拉再得28票，民俊拿到其余46票时，两人都是100票。把一张票改给娜拉，她就以101票对99票胜出。娜拉至少需要29张新票。")
      }
    },
    23: {
      crop: [65, 364, 455, 187],
      title: tr("닮음으로 삼각형 넓이 구하기", "Use similar triangles to find area", "利用相似三角形求面积"),
      hint: tr("BC를 밑변으로 잡으세요. 꼭짓점 D에서 BC까지의 높이는 어떻게 표시할까요?", "Use BC as the base. How can you draw the height from D to BC?", "把BC当作底。从顶点D到BC的高要怎么画？"),
      steps: [
        {
          title: tr("밑변과 높이 표시하기", "Mark the base and height", "标出底和高"),
          text: tr("D에서 BC에 수직선을 내려 E를 표시합니다. 삼각형 BDC에서 밑변은 BC, 높이는 DE입니다.", "Draw a perpendicular from D to BC and label its foot E. Triangle BDC has base BC and height DE.", "从D向BC作垂线，垂足记为E。三角形BDC的底是BC，高是DE。"),
          crop: heightCrop,
          marks: ["M374 533 H502", triangleHeight],
          math: [halfProduct(segment("BC"), segment("DE"))]
        },
        {
          title: tr("두 직각삼각형의 닮음 찾기", "Find the two similar right triangles", "找出两个相似的直角三角形"),
          text: tr("각 DBE와 각 DAB는 둘 다 각 DBA의 여각입니다. D와 E의 직각도 대응하므로 두 삼각형이 닮았습니다.", "Angles DBE and DAB are both complementary to angle DBA. The right angles at D and E also match, so the triangles are similar.", "角DBE和角DAB都与角DBA互余，D和E处的直角也对应，所以两个三角形相似。"),
          crop: heightCrop,
          marks: ["M374 405 L420 510 L374 533 Z", triangleHeight, "M374 533 H420 L420 510 Z"],
          math: [segmentRatio("DE", "DB") + equals + segmentRatio("DB", "AB")]
        },
        {
          title: tr("높이와 밑변의 곱에서 넓이 구하기", "Turn the base–height product into an area", "用底和高的乘积求面积"),
          text: tr("비례식을 정리하면 AB × DE는 BD의 제곱입니다. AB와 BC가 같으므로 삼각형의 넓이는 BD의 제곱의 절반입니다.", "The proportion gives AB × DE = BD squared. Since AB and BC are equal, the triangle's area is half of BD squared.", "由比例式可得AB × DE等于BD的平方。AB与BC相等，所以三角形面积是BD平方的一半。"),
          crop: heightCrop,
          marks: ["M374 533 H502 L420 510 Z", triangleHeight, "M366 406 V533"],
          math: ["<mfrac>" + power(4, 2) + number(2) + "</mfrac>" + equals + number(8) + unit("cm²")]
        }
      ],
      practice: {
        question: tr("그림에서 각 ABC와 각 ADB는 직각이고 AB = BC입니다. BD = 6 cm, AD = 8 cm일 때 삼각형 BDC의 넓이는 몇 cm²인가요?", "In the diagram, angles ABC and ADB are right angles, and AB = BC. Given BD = 6 cm and AD = 8 cm, find the area of triangle BDC in square centimetres.", "图中，角ABC和角ADB都是直角，AB = BC。已知BD = 6厘米、AD = 8厘米，三角形BDC的面积是多少平方厘米？"),
        diagram: heightPractice,
        answer: "18",
        hint: tr("D에서 BC에 수선을 내려 보세요. 두 직각삼각형에서 대응하는 변의 비를 찾으세요.", "Draw a perpendicular from D to BC. Match corresponding sides in the two right triangles.", "从D向BC作垂线，再找两个直角三角形的对应边。"),
        solution: tr("D에서 내린 높이를 DE라 하면 두 직각삼각형의 닮음에서 AB × DE = BD²입니다. AB = BC이므로 넓이는 6²의 절반인 18 cm²입니다.", "Let DE be the height from D. The two similar right triangles give AB × DE = BD². As AB = BC, the area is half of 6², or 18 cm².", "设D到BC的高为DE。由两个相似直角三角形得AB × DE = BD²。因为AB = BC，面积是6²的一半，也就是18平方厘米。"),
        solutionMath: ["<mfrac>" + power(6, 2) + number(2) + "</mfrac>" + equals + number(18) + unit("cm²")]
      }
    },
    24: {
      crop: [65, 76, 461, 155],
      title: tr("일의 자리부터 올림 추적하기", "Track carries from the units column", "从个位开始追踪进位"),
      hint: tr("곱이 네 자리이므로 처음 수는 2000보다 작습니다. 9를 곱한 일의 자리가 맨 앞 숫자와 같다는 점을 이용하세요.", "The product has four digits, so the starting number is below 2000. Use the fact that the units digit of the product equals the starting number's first digit.", "乘积是四位数，原数小于2000。再看乘积的个位，它等于原数的首位。"),
      steps: [
        {
          title: tr("첫 자리 P와 끝 자리 S 구하기", "Find the outside digits P and S", "求首位P和末位S"),
          text: tr("맨 앞 P가 2 이상이면 2000×9만으로도 다섯 자리이므로 P=1입니다. 곱의 일의 자리가 P이므로 9S의 일의 자리는 1입니다. 따라서 S=9이고 8이 올라갑니다.", "If P were at least 2, even 2000×9 would have five digits. Thus P=1. The units digit of 9S must be 1, which gives S=9 and a carry of 8.", "如果P至少是2，2000×9就已经是五位数。所以P=1。9S的个位必须是1，因此S=9，要向十位进8。"),
          crop: [225, 130, 139, 61],
          marks: ["M262 150 H272", "M339 150 H351 M339 184 H351"],
          math: [number(9) + multiply + number(9) + equals + number(81)]
        },
        {
          title: tr("백의 자리 Q가 0인 이유", "Find why Q is zero", "确定百位Q为0"),
          text: tr("Q가 2 이상이면 원래 수가 1200 이상이고 그 9배는 다섯 자리입니다. Q는 1도 될 수 없습니다. 이미 P가 1이기 때문입니다. 따라서 Q=0입니다.", "If Q were at least 2, the original number would be at least 1200, and its product by 9 would have five digits. Q cannot be 1 because P is 1. Thus Q=0.", "如果Q至少是2，原数至少是1200，乘9就会得到五位数。P已经是1，所以Q也不能是1。因此Q=0。"),
          crop: [225, 130, 139, 61],
          marks: ["M288 150 H299 M315 183 H325"],
          math: [number(1200) + multiply + number(9) + equals + number(10800)]
        },
        {
          title: tr("십의 자리 R과 전체 곱 확인하기", "Find R and check the full multiplication", "求十位R并检查整个乘法"),
          text: tr("십의 자리의 계산은 9R+8입니다. 곱에서 십의 자리 Q는 0이므로 이 식은 0으로 끝나야 합니다. R=8이면 9×8+8=80이고, 전체 곱에서도 자리 순서가 거꾸로 됩니다.", "The tens column is 9R+8. Since Q is 0 in the product, this column must end in 0. R=8 gives 80. Check the reversal by multiplying the entire number.", "十位计算是9R+8。乘积的十位Q=0，所以这个计算必须以0结尾。R=8时得到80，再用完整乘法核对数字确实倒过来了。"),
          crop: [225, 130, 139, 61],
          marks: ["M314 150 H325 M315 183 H326", "M257 166 H353"],
          math: [number(1089) + multiply + number(9) + equals + number(9801)]
        }
      ],
      practice: {
        question: tr("서로 다른 숫자 네 개로 이루어진 네 자리 수에 4를 곱하니, 원래 숫자의 자리 순서가 거꾸로 된 수가 나왔습니다. 원래 수를 구하세요.", "A four-digit number has four different digits. Multiplying by 4 reverses their order. Find the original number.", "一个四位数的四个数字互不相同。乘以4后，所得的数刚好是原数倒过来的数。求原数。"),
        answer: "2178",
        hint: tr("곱의 일의 자리는 짝수이고 원래 수는 2500보다 작습니다. 두 조건을 함께 쓰면 첫 숫자를 정할 수 있습니다.", "The product has an even units digit, and the original number is below 2500. Use both facts to fix the first digit.", "乘积的个位是偶数，原数小于2500。结合这两个条件确定首位。"),
        solution: tr("첫 숫자는 짝수이고 2 이하이므로 2입니다. 곱의 첫 숫자는 8이나 9이며 4를 곱한 끝자리가 2여야 하므로 마지막 숫자는 8입니다. 곱이 8로 시작하므로 원래 백의 자리는 2 이하입니다. 십의 자리 계산에 올림 3을 더하면 홀수가 되므로 그 백의 자리는 1입니다. 4를 곱하고 3을 더해 1로 끝나는 십의 자리는 2 또는 7인데, 2를 이미 썼으므로 7입니다.", "The first digit is even and at most 2, so it is 2. The product begins with 8 or 9, and four times the last digit must end in 2, so the last digit is 8. A product beginning with 8 puts the original hundreds digit at most 2. That hundreds digit is odd because it appears in the product's tens column after a carry of 3, so it is 1. Four times the tens digit plus 3 ends in 1 for 2 or 7. Since 2 is already used, the tens digit is 7.", "原数的首位是偶数且不超过2，所以是2。乘积以8或9开头，而原数末位乘4后个位必须是2，因此原数末位是8。乘积以8开头，所以原数百位不超过2。乘积的十位要加上进位3，因此作为乘积十位的原数百位是奇数，只能是1。原数十位乘4再加3，结果个位是1，原数十位可为2或7；2已经用过，所以取7。"),
        solutionMath: [number(2178) + multiply + number(4) + equals + number(8712)]
      }
    },
    25: {
      crop: [65, 344, 468, 103],
      title: tr("원에서 읽은 수를 자리별로 더하기", "Add the circular numbers by place value", "按数位把圆圈中读出的数相加"),
      hint: tr("같은 숫자를 보면서 읽기 시작하는 위치를 한 칸씩 옮기세요. 그 숫자는 어떤 자리에 들어가나요?", "Keep an eye on one digit as you move the starting position around the circle. Which place values does it occupy?", "盯住一个数字，每次把起点向前移一格。这个数字会在哪些数位出现？"),
      steps: [
        {
          title: tr("세 칸씩 읽는 시작점 옮기기", "Move the start of a three-digit window", "移动读取三位数的起点"),
          text: tr("예로 1부터 9까지 차례로 적으면 1은 891의 일의 자리, 912의 십의 자리, 123의 백의 자리에 한 번씩 들어갑니다. 어떤 순서로 놓아도 시작점 세 곳은 같은 역할을 합니다.", "If the digits are placed in order, 1 occurs in the units place of 891, the tens place of 912 and the hundreds place of 123. The same three starting positions relative to 1 exist in any order.", "例如把1到9依次排好，1在891中是个位，在912中是十位，在123中是百位。无论怎样排列，相对于1的这三种起点都存在。"),
          crop: [65, 377, 465, 67],
          marks: ["M235 398 Q267 402 298 398"],
          diagram: digitRing
        },
        {
          title: tr("각 자리에서 숫자 합 구하기", "Add the digits in each place", "分别求各数位上的数字和"),
          text: tr("다른 숫자도 세 자리에 한 번씩 나타납니다. 따라서 일의 자리, 십의 자리, 백의 자리의 숫자 합은 각각 1부터 9까지 더한 45입니다.", "Every digit occurs once in each of the three places. The digit sum for each place is 1 through 9 added together, which is 45.", "每个数字在三个数位上都各出现一次，所以个位、十位、百位的数字和都是1加到9，等于45。"),
          crop: [65, 377, 465, 67],
          marks: ["M73 420 H229"],
          table: { columns: placeColumns, rows: [["45", "45", "45"]] }
        },
        {
          title: tr("자릿값을 곱해서 합 구하기", "Multiply by the place values", "乘上各自的数位值"),
          text: tr("백의 자리 숫자 합에는 100을, 십의 자리에는 10을, 일의 자리에는 1을 곱해 더합니다.", "Multiply the hundreds sum by 100, the tens sum by 10 and the units sum by 1. Add the three amounts.", "把百位数字和乘100、十位数字和乘10、个位数字和乘1，再把三项相加。"),
          crop: [65, 377, 465, 67],
          marks: ["M194 442 Q263 448 331 442"],
          math: [number(45) + multiply + open + number(100) + plus + number(10) + plus + number(1) + close + equals + number(4995)]
        }
      ],
      practice: {
        question: tr("1부터 6까지를 원에 한 번씩 적습니다. 각 자리에서 시계 방향으로 이어지는 네 숫자를 읽어 네 자리 수를 하나씩 만들면 모두 여섯 수가 됩니다. 그 합을 구하세요.", "Write the digits 1 to 6 once each around a circle. Starting at each of the six positions, read four consecutive digits clockwise to form a four-digit number. Find the sum of the six numbers.", "把1到6各写一次，排成一圈。从六个位置分别出发，按顺时针读连续四个数字，得到六个四位数。求这六个数的和。"),
        answer: "23331",
        hint: tr("한 숫자가 천의 자리, 백의 자리, 십의 자리, 일의 자리에 각각 몇 번 들어가는지 확인하세요.", "Count how often a single digit appears in each of the four place values.", "看同一个数字会在千位、百位、十位和个位分别出现几次。"),
        solution: tr("각 숫자가 네 자리에 한 번씩 나오므로 각 자리의 숫자 합은 1+2+3+4+5+6=21입니다. 21에 1000+100+10+1을 곱하면 23331입니다.", "Every digit appears once in each of the four places, so the digit sum in each place is 21. Multiply 21 by 1000+100+10+1 to get 23331.", "每个数字在四个数位上各出现一次，各数位的数字和都是21。用21乘1000+100+10+1，得到23331。"),
        solutionMath: [number(21) + multiply + number(1111) + equals + number(23331)]
      }
    },
  };
  function sasmoCubes(cells, left, top, scale) {
    const occupied = new Set(cells.map(cube => cube.join(",")));
    const faceData = [
      { axis: 0, color: "cube-right", vertices: [[1,0,0], [1,1,0], [1,1,1], [1,0,1]] },
      { axis: 1, color: "cube-left", vertices: [[0,1,0], [1,1,0], [1,1,1], [0,1,1]] },
      { axis: 2, color: "cube-top", vertices: [[0,0,1], [1,0,1], [1,1,1], [0,1,1]] }
    ];
    const depth = ([x, y, z]) => x + y + z;
    return cells.slice().sort((a, b) => depth(a) - depth(b) || a[2] - b[2]).flatMap(cell =>
      faceData.flatMap(face => {
        const neighbour = cell.map((coordinate, axis) => coordinate + Number(axis === face.axis));
        if (occupied.has(neighbour.join(","))) return [];
        const points = face.vertices.map(vertex => {
          const [x, y, z] = vertex.map((coordinate, index) => coordinate + cell[index]);
          return [left + scale * (x - y), top + scale * (.35 * (x + y) - 1.25 * z)];
        });
        const outline = points.map(point => point.join(" ")).join(" L");
        return [path("M" + outline + " Z", face.color)];
      })
    );
  }
  const rotationPractice = {
    viewBox: [0, 0, 270, 143],
    label: tr(
      "기준 도형의 모서리에서 오른쪽 아래로 세 칸, 왼쪽 아래로 두 칸, 위로 네 칸이 이어집니다. A는 처음 모양, B는 네 칸이 왼쪽 아래로 놓인 모양, C는 네 칸이 오른쪽 위로 놓인 모양, D는 네 칸이 왼쪽 위로 놓인 모양입니다.",
      "From the corner, the reference has an arm of three cubes down-right, two down-left, and four up. Option A shows the initial shape. B has the four-cube arm towards the lower left, C towards the upper right, and D towards the upper left.",
      "参照图从共同角伸出三条：右下方向三个小立方体、左下方向两个、向上四个。A是起始形状。B的四个小立方体伸向左下，C伸向右上，D伸向左上。"
    ),
    shapes: (() => {
      const starting = [[0,0,0],[1,0,0],[2,0,0],[0,1,0],[0,0,1],[0,0,2],[0,0,3]];
      const turned = starting.map(([x,y,z]) => [x,z,1-y]);
      const reversed = starting.map(([x,y,z]) => [x,3-z,y]);
      const otherAxis = starting.map(([x,y,z]) => [3-z,y,x]);
      return [
        ...sasmoCubes(starting, 43, 68, 10),
        ...sasmoCubes(starting, 124, 54, 8),
        ...sasmoCubes(turned, 225, 40, 8),
        ...sasmoCubes(reversed, 145, 100, 8),
        ...sasmoCubes(otherAxis, 204, 99, 8),
        label(43, 96, tr("기준", "Start", "起始")), label(128, 72, "A"), label(212, 72, "B"),
        label(128, 136, "C"), label(210, 136, "D")
      ];
    })()
  };

  const questions2023 = {
    1: {
      crop: [31, 76, 342, 198],
      title: tr("가운데 수를 기준으로 곱셈 비교하기", "Compare the products using their midpoint", "用中间数比较两个乘积"),
      hint: tr("2020과 2026은 2023보다 각각 얼마나 작거나 큰가요?", "How far are 2020 and 2026 from 2023?", "2020和2026分别与2023相差多少？"),
      steps: [
        {
          title: tr("가운데 수에서 차이가 3인 두 수", "Find the two offsets from 2023", "找出两数与2023的差"),
          text: tr("2020은 2023에서 3을 뺀 수, 2026은 2023에 3을 더한 수입니다.", "The factors 2020 and 2026 are 3 below and 3 above 2023, respectively.", "2020比2023少3，2026比2023多3。"),
          crop: [205, 164, 174, 23],
          marks: ["M296 182 Q309 186 323 182", "M337 183 Q351 187 367 182"],
          math: [number(2020) + equals + number(2023) + minus + number(3) + mathGap + number(2026) + equals + number(2023) + plus + number(3)]
        },
        {
          title: tr("두 괄호를 펼치기", "Expand the two factors", "展开两个因式"),
          text: tr("2023−3과 2023+3을 곱하면 3×2023을 한 번 더하고 한 번 빼므로 서로 지워집니다. 2023의 제곱에서 3의 제곱을 뺀 값이 남습니다.", "When you multiply 2023−3 by 2023+3, the two terms 3×2023 cancel. The product is the square of 2023 minus the square of 3.", "用2023−3乘2023＋3时，一个3×2023要加，一个要减，刚好抵消。乘积是2023的平方减去3的平方。"),
          crop: [205, 164, 174, 23],
          marks: ["M296 182 H367"],
          math: [number(2020) + multiply + number(2026) + equals + power(2023, 2) + minus + power(3, 2)]
        },
        {
          title: tr("같은 제곱을 빼고 남은 값", "Subtract the shared square", "消去相同的平方项"),
          text: tr("2023의 제곱에서 그보다 3의 제곱만큼 작은 수를 빼면 3의 제곱인 9가 남습니다.", "Subtracting a number that is 3² below 2023² from 2023² leaves 3², or 9.", "从2023的平方中减去比它小3的平方的数，差就是3的平方，即9。"),
          crop: [205, 164, 174, 23],
          marks: ["M213 182 H285", "M295 183 H367"],
          math: [power(2023, 2) + minus + open + power(2023, 2) + minus + power(3, 2) + close + equals + number(9)]
        }
      ],
      practice: {
        question: tr("두 곱을 각각 끝까지 계산하지 않고 식의 값을 구하세요.", "Find the value without working out both products in full.", "不必分别算出两个乘积，求这个算式的值。"),
        math: [power(37, 2) + minus + number(33) + multiply + number(41)],
        answer: "16",
        hint: tr("33과 41은 각각 37보다 4만큼 작거나 큽니다.", "The factors 33 and 41 are 4 below and 4 above 37.", "33比37少4，41比37多4。"),
        solution: tr("33×41은 37의 제곱에서 4의 제곱을 뺀 값이므로 처음 식은 4의 제곱인 16입니다.", "Since 33×41 is 37²−4², the difference is 4², or 16.", "33×41等于37的平方减去4的平方，所以原式等于4的平方，即16。")
      }
    },
    2: {
      crop: [36, 446, 338, 193],
      title: tr("분수와 백분율만큼 차례대로 구하기", "Apply each fraction and percentage in turn", "依次求分数和百分比对应的量"),
      hint: tr("전체 480에서 먼저 8분의 3에 해당하는 양을 구하세요.", "From the original 480, find three eighths first.", "先求480的八分之三。"),
      steps: [
        {
          title: tr("480의 8분의 3", "Find three eighths of 480", "求480的八分之三"),
          text: tr("480을 8등분하면 한 부분은 60입니다. 세 부분은 180입니다.", "Divide 480 into 8 equal parts of 60. Three parts make 180.", "把480平均分成8份，每份60，3份是180。"),
          crop: [37, 471, 168, 26],
          marks: ["M145 495 H154", "M169 491 H198"],
          math: [number(480) + multiply + frac(3, 8) + equals + number(180)]
        },
        {
          title: tr("180의 20퍼센트", "Find 20% of 180", "求180的20%"),
          text: tr("20%는 100분의 20, 즉 5분의 1입니다. 방금 구한 180을 5로 나눕니다.", "20% is twenty hundredths, or one fifth. Divide the 180 you just found by 5.", "20%是百分之二十，也就是五分之一。把刚求得的180除以5。"),
          crop: [37, 471, 168, 26],
          marks: ["M107 491 H131"],
          math: [number(180) + multiply + frac(1, 5) + equals + number(36)]
        },
        {
          title: tr("36의 절반", "Find half of 36", "求36的一半"),
          text: tr("36에서 절반을 구하면 18입니다. 단계마다 직전에 구한 양을 기준으로 삼습니다.", "Half of 36 is 18. At each step, use the amount just calculated as the new whole.", "36的一半是18。每一步以刚算出的量为基础。"),
          crop: [37, 471, 168, 26],
          marks: ["M82 495 H93"],
          math: [number(36) + multiply + frac(1, 2) + equals + number(18)]
        }
      ],
      practice: {
        question: tr("350의 5분의 2를 구합니다. 그 값의 20%를 구한 뒤 그 결과의 4분의 3을 구하세요.", "Find two fifths of 350, then 20% of that amount, then three quarters of the result.", "先求350的五分之二，再求所得数的20%，最后求这个结果的四分之三。"),
        answer: "21",
        hint: tr("350의 5분의 2부터 순서대로 계산하세요.", "Start with two fifths of 350.", "先求350的五分之二。"),
        solution: tr("350의 5분의 2는 140, 그 20%는 28, 그 4분의 3은 21입니다.", "Two fifths of 350 is 140. 20% of 140 is 28. Three quarters of 28 is 21.", "350的五分之二是140，140的20%是28，28的四分之三是21。")
      }
    },
    3: {
      crop: [33, 47, 522, 175],
      title: tr("나머지 네 수의 평균 찾기", "Find the mean of the other four numbers", "找出其余四个数的平均数"),
      hint: tr("평균과 같은 수를 자료에 하나 더 넣으면 평균이 달라지나요?", "Does a mean change if you add one more value equal to it?", "在一组数中加入一个等于平均数的数，平均数会变吗？"),
      steps: [
        {
          title: tr("평균을 추가해도 평균은 일정", "Adding the mean preserves the mean", "加入平均数不改变平均数"),
          text: tr("나머지 네 수의 평균과 같은 후보 하나를 다시 넣으면 다섯 수의 평균도 그 후보와 같습니다. 따라서 보기 다섯 개를 한 번에 비교할 수 있습니다.", "If one option is the mean of the other four, adding it back keeps the mean the same. So find the mean of all five options.", "如果某个选项等于其余四数的平均数，把它加回去，平均数仍相同。因此可以一次求五个选项的平均数。"),
          crop: [48, 140, 48, 81],
          marks: ["M51 143 H48 V216 H51"]
        },
        {
          title: tr("다섯 보기의 평균 구하기", "Find the mean of all five options", "求五个选项的平均数"),
          text: tr("다섯 수의 합은 270입니다. 5로 나누면 평균은 54입니다.", "The five values sum to 270. Dividing by 5 gives a mean of 54.", "五个数相加是270，除以5得到54。"),
          crop: [48, 140, 48, 81],
          marks: ["M60 183 H87"],
          math: [[52, 50, 54, 61, 53].map(number).join(plus) + equals + number(270), number(270) + divide + number(5) + equals + number(54)]
        },
        {
          title: tr("54를 뺀 네 수로 확인하기", "Verify with the four other values", "用另外四个数核对"),
          text: tr("54를 제외한 네 수의 합은 216이고, 평균은 216÷4=54입니다.", "Without 54, the other four values sum to 216 and their mean is 216÷4=54.", "去掉54后，其余四个数的和为216，平均数为216÷4=54。"),
          crop: [48, 140, 48, 81],
          marks: ["M72 154 H87 M72 170 H87 M72 201 H87 M72 217 H87"],
          math: [number(216) + divide + number(4) + equals + number(54)]
        }
      ],
      practice: {
        question: tr("21, 24, 20, 28, 27 중 나머지 네 수의 평균과 같은 수를 찾으세요.", "Which of 21, 24, 20, 28 and 27 equals the mean of the other four?", "21、24、20、28、27中，哪个数等于其余四个数的平均数？"),
        answer: "24",
        hint: tr("다섯 수를 더한 뒤 5로 나누세요.", "Add all five values and divide by 5.", "把五个数相加，再除以5。"),
        solution: tr("다섯 수의 합은 120이라 평균은 24입니다. 24를 뺀 네 수의 합 96을 4로 나눠도 24입니다.", "The total is 120, so the mean is 24. Removing 24 leaves a total of 96, and 96÷4 is also 24.", "五个数的和为120，平均数是24。去掉24后总数是96，96÷4也是24。")
      }
    },
    4: {
      crop: [33, 437, 332, 178],
      title: tr("시간과 분을 초로 바꾸기", "Convert hours and minutes to seconds", "把小时和分钟换算成秒"),
      hint: tr("1시간과 1분이 각각 몇 초인지 먼저 확인하세요.", "Start by finding how many seconds there are in one hour and one minute.", "先确定1小时和1分钟各等于多少秒。"),
      steps: [
        {
          title: tr("시간을 초로 바꾸기", "Convert the hours", "换算小时"),
          text: tr("1시간은 3600초이므로 1.8시간에는 3600을 곱합니다.", "One hour equals 3600 seconds. Multiply 1.8 by 3600.", "1小时等于3600秒。用1.8乘3600。"),
          crop: [33, 463, 327, 19],
          marks: ["M192 479 H261"],
          math: [number(1.8) + multiply + number(3600) + equals + number(6480) + unit("s")]
        },
        {
          title: tr("분을 초로 바꾸기", "Convert the minutes", "换算分钟"),
          text: tr("1분은 60초이므로 8.8분에는 60을 곱합니다.", "One minute equals 60 seconds. Multiply 8.8 by 60.", "1分钟等于60秒。用8.8乘60。"),
          crop: [33, 463, 327, 19],
          marks: ["M283 479 H354"],
          math: [number(8.8) + multiply + number(60) + equals + number(528) + unit("s")]
        },
        {
          title: tr("초로 맞춘 두 값 더하기", "Add the two amounts in seconds", "把两个秒数相加"),
          text: tr("같은 단위가 된 두 수 6480과 528을 더하면 7008초입니다.", "Now that both amounts are in seconds, add 6480 and 528 to get 7008 seconds.", "两个量都换成秒后，用6480加528，得到7008秒。"),
          crop: [33, 463, 327, 19],
          marks: ["M125 479 Q151 483 179 479", "M192 479 H354"],
          math: [number(6480) + plus + number(528) + equals + number(7008) + unit("s")]
        }
      ],
      practice: {
        question: tr("2.4시간과 7.5분을 합하면 몇 초인가요?", "How many seconds are there in 2.4 hours plus 7.5 minutes?", "2.4小时加7.5分钟共多少秒？"),
        answer: "9090",
        hint: tr("시간에는 3600을, 분에는 60을 곱하세요.", "Multiply the hours by 3600 and the minutes by 60.", "小时数乘3600，分钟数乘60。"),
        solution: tr("2.4시간은 8640초이고 7.5분은 450초이므로 합은 9090초입니다.", "2.4 hours is 8640 seconds and 7.5 minutes is 450 seconds. Their sum is 9090 seconds.", "2.4小时是8640秒，7.5分钟是450秒，合计9090秒。")
      }
    },
    5: {
      crop: [37, 55, 470, 272],
      title: tr("계산한 두 수의 숫자를 이어 쓰기", "Join the digits of two calculated numbers", "把算出的两个数接起来"),
      hint: tr("첫째 원의 아래 수를 12와 15로 나누어 보면, 위의 두 수로 어떻게 만들 수 있나요?", "Split the number below the first circle into 12 and 15. How can the top pair make those two numbers?", "把第一个圆下方的数分成12和15。怎样用上面的两个数得到它们？"),
      steps: [
        {
          title: tr("앞부분과 뒷부분으로 나누기", "Split the first result into two parts", "把第一个结果分成两部分"),
          text: tr("첫째 원의 1215를 12와 15로 나눕니다. 12는 오른쪽의 3에 4를 곱한 값이고, 15는 위의 두 수 12와 3을 더한 값입니다.", "Read 1215 as 12 followed by 15. The 12 is the right-hand 3 multiplied by 4. The 15 is the sum of the top numbers, 12 and 3.", "把1215看成12后面接15。12是右上角的3乘4，15是上方的12和3的和。"),
          crop: [39, 146, 88, 90],
          marks: ["M96 185 H108", "M61 218 H106"]
        },
        {
          title: tr("나머지 예에 같은 방법 적용하기", "Check the same rule against the other examples", "用其余图案检查同一规律"),
          text: tr("둘째 원은 2×4=8과 8+2=10, 셋째 원은 4×4=16과 7+4=11입니다. 넷째 원도 1×4=4와 5+1=6을 이어 쓰면 맞습니다.", "The second circle gives 2×4=8 and 8+2=10. The third gives 4×4=16 and 7+4=11. The fourth also fits, with 1×4=4 followed by 5+1=6.", "第二个圆得到2×4=8和8+2=10。第三个圆得到4×4=16和7+4=11。第四个圆是1×4=4后面接5+1=6，也符合。"),
          crop: [132, 146, 269, 90],
          marks: ["M155 219 H196", "M246 219 H292 M344 217 H373"],
          table: {
            columns: [tr("오른쪽 수 × 4", "Right number × 4", "右数 × 4"), tr("위의 두 수의 합", "Sum of the top numbers", "上方两数的和"), tr("이어 쓴 수", "Joined digits", "接成的数")],
            rows: [["8", "10", "810"], ["16", "11", "1611"], ["4", "6", "46"]]
          }
        },
        {
          title: tr("마지막 원에서 두 결과 이어 쓰기", "Join the two results for the last circle", "把最后一个圆的两个结果接起来"),
          text: tr("마지막 원에서는 오른쪽 수 5에 4를 곱해 20을, 위의 2와 5를 더해 7을 만듭니다. 20 뒤에 7을 쓰면 207입니다.", "The right number is 5, so 5×4 gives 20. The top numbers 2 and 5 sum to 7. Write 7 after 20 to get 207.", "最后一个圆的右数是5，乘4得20。上方2与5相加得7。把7接在20后面，得到207。"),
          crop: [406, 143, 89, 91],
          marks: ["M428 183 H443", "M458 182 H472 M444 217 H460"],
          math: [number(5) + multiply + number(4) + equals + number(20) + mathGap + number(2) + plus + number(5) + equals + number(7)]
        }
      ],
      practice: {
        question: tr("첫째와 둘째 원에서 찾은 같은 규칙을 셋째 원에 적용하세요. 물음표에 들어갈 수는 무엇인가요?", "Find a rule that fits both completed circles. Use it to find the missing number in the third circle.", "找出符合前两个圆的规律，再求第三个圆中问号处的数。"),
        diagram: {
          viewBox: [0, 0, 168, 59],
          label: tr("첫째 원은 위에 9, 2와 아래에 811, 둘째 원은 위에 4, 3과 아래에 127, 셋째 원은 위에 8, 5와 아래에 물음표", "First circle: 9 and 2 above, 811 below. Second: 4 and 3 above, 127 below. Third: 8 and 5 above, missing value below.", "第一个圆上方是9和2，下方是811；第二个圆上方是4和3，下方是127；第三个圆上方是8和5，下方是问号。"),
          shapes: [[9, 2, "811"], [4, 3, "127"], [8, 5, "?"]].flatMap(([left, right, below], index) => {
            const x = 28 + index * 56;
            return [circle(x, 28, 24), line(x - 24, 28, x + 24, 28), line(x, 4, x, 28),
              label(x - 10, 21, String(left)), label(x + 10, 21, String(right)), label(x, 43, below)];
          })
        },
        answer: "2013",
        hint: tr("첫째 원의 811은 8 뒤에 11을 이어 쓴 것입니다.", "Read 811 as an 8 followed by 11.", "把811看成8后面接11。"),
        solution: tr("8과 5가 있을 때 오른쪽 수 5×4=20, 두 수의 합은 8+5=13입니다. 20 뒤에 13을 써서 2013입니다.", "With 8 and 5 above, 5×4=20 and 8+5=13. Joining 20 and 13 gives 2013.", "上方是8和5时，5×4=20，8+5=13。把13接在20后面，得到2013。")
      }
    },
    6: {
      crop: [38, 473, 522, 211],
      title: tr("가운데 수와 양끝 수 짝짓기", "Use the middle value and pair the outside values", "用中间项和两端配对"),
      hint: tr("일곱 수를 순서대로 놓고 양끝을 짝지으면 각 쌍의 평균은 가운데 수가 됩니다.", "Put the seven consecutive numbers in order. Find the mean of each pair taken from opposite ends.", "把七个连续数按顺序排好。把两端的数配成一对，看看每对的平均数。"),
      steps: [
        {
          title: tr("합을 7로 나누어 가운데 수 구하기", "Divide the sum by 7 to find the middle number", "用总和除以7求中间的数"),
          text: tr("가운데 수에서 같은 거리만큼 떨어진 두 수를 짝지으면 각 쌍의 평균이 가운데 수입니다. 일곱 수 전체의 평균도 같으므로 2023을 7로 나눕니다.", "Pair the numbers equally far from the middle. Each pair has the middle number as its mean, so the mean of all seven is 2023 divided by 7.", "把与中间数距离相等的两数配成一对，每对的平均数都是中间数。七个数的平均数因此是2023除以7。"),
          crop: [41, 498, 519, 34],
          marks: ["M86 513 H91", "M303 512 H331"],
          math: [number(2023) + divide + number(7) + equals + number(289)]
        },
        {
          title: tr("289의 좌우에 세 수씩 놓기", "List the three numbers on each side of 289", "列出289左右各三个数"),
          text: tr("289에서 1, 2, 3만큼 작은 수와 큰 수를 각각 놓으면 286부터 292까지 이어집니다.", "Put three consecutive numbers below 289 and three above it. The range is 286 to 292.", "在289的两边分别列出三个连续的数，就得到286到292。"),
          crop: [41, 498, 519, 34],
          marks: ["M120 512 H225"],
          table: { columns: [tr("가운데보다 작음", "Below the middle", "比中间数小"), tr("가운데", "Middle", "中间数"), tr("가운데보다 큼", "Above the middle", "比中间数大")], rows: [["286, 287, 288", "289", "290, 291, 292"]] }
        },
        {
          title: tr("맨 끝에서 첫 홀수 찾기", "Find the first odd number from the right", "从最大数往回找第一个奇数"),
          text: tr("가장 큰 수 292는 짝수입니다. 바로 앞의 291이 이 일곱 수 중 가장 큰 홀수입니다.", "The largest number, 292, is even. The next number down, 291, is the largest odd number in the group.", "最大的数292是偶数。比它小1的291是这七个数中最大的奇数。"),
          crop: [52, 596, 70, 85],
          marks: ["M61 661 H105"]
        }
      ],
      practice: {
        question: tr("연속하는 정수 9개의 합이 558입니다. 그중 가장 큰 홀수를 구하세요.", "Nine consecutive integers sum to 558. Find the largest odd integer among them.", "九个连续整数的和是558。求其中最大的奇数。"),
        answer: "65",
        hint: tr("가운데 수를 먼저 찾고 그 양쪽에 네 수씩 놓으세요.", "Find the middle number and then the four on each side.", "先求中间数，再列出它左右各四个数。"),
        solution: tr("가운데 수는 558÷9=62입니다. 아홉 수는 58부터 66까지이며 가장 큰 홀수는 65입니다.", "The middle number is 558÷9=62. The integers run from 58 to 66, so the largest odd one is 65.", "中间数是558÷9=62。九个数从58到66，最大的奇数是65。")
      }
    }
,
    7: {
      crop: [35, 50, 495, 393],
      title: tr("쌓기나무의 회전 방향 비교하기", "Track the rotation of a block figure", "跟踪小立方体组合的转动"),
      hint: tr("보기의 첫 두 그림에서 같은 모서리가 어느 방향으로 옮겨졌는지 찾아보세요.", "Match an edge on the first shape to the same edge after turning.", "在示例的两幅图中找同一条棱，看看转动后它指向哪里。"),
      steps: [
        {
          title: tr("방향이 그대로인 모서리 찾기", "Find the edge that keeps its direction", "找出方向不变的棱"),
          text: tr("첫째와 둘째 그림에서 오른쪽 아래로 비스듬히 뻗은 긴 모서리를 표시합니다. 이 방향과 나란한 축을 기준으로 모양이 돌아갔습니다.", "Mark the long edge slanting down to the right in both reference pictures. The shape turns about an axis parallel to that edge.", "标出示例两图中斜向右下的长棱。组合绕着与这条棱平行的轴转动。"),
          crop: [67, 100, 434, 116],
          marks: ["M119 107 L176 123", "M442 112 L495 130"]
        },
        {
          title: tr("윗방향과 옆방향이 어떻게 바뀌는지 보기", "See how up and sideways change", "观察向上和侧向怎样改变"),
          text: tr("위로 길게 뻗은 줄은 왼쪽 아래 방향으로 눕습니다. 처음에 그 왼쪽 아래로 이어졌던 줄은 세로 아래 방향으로 옮겨갑니다.", "The upright row tips towards the lower left. The row that pointed towards the lower left now points down.", "原来向上的一排转向左下。原来朝左下的一排转向竖直下方。"),
          crop: [67, 100, 434, 116],
          marks: ["M175 189 V123 l-3 5 m3 -5 l3 5", "M442 113 L395 129 l7 0 m-7 0 l5 -4"]
        },
        {
          title: tr("새 도형에 똑같이 적용하기", "Apply the same turn to the new shape", "对新图形做同样的转动"),
          text: tr("새 도형에서 위로 네 칸 이어지는 줄이 왼쪽 아래 방향으로 놓입니다. 오른쪽 아래를 향한 한 칸의 방향은 그대로이고 왼쪽 아래를 향한 한 칸은 아래가 됩니다.", "The four-cube column tips towards the lower left. The down-right extension keeps its direction, and the lower-left extension points down after turning.", "新图形中向上四格的一排转向左下。右下方多出的一格方向不变，左下方多出的一格转到下方。"),
          crop: [247, 214, 66, 101],
          marks: ["M280 294 V226 l-3 5 m3 -5 l3 5", "M280 250 L296 259 M280 250 L266 259"]
        },
        {
          title: tr("길이와 튀어나온 방향을 모두 비교하기", "Match both the lengths and the directions", "核对长度和伸出的方向"),
          text: tr("네 칸짜리 줄의 방향, 가로로 남는 한 칸, 아래로 내려간 줄을 확인하면 E와 일치합니다.", "The direction of the four-cube row, the sideways extension and the lower row all agree with option E.", "四格长的一排、向侧面伸出的一格和转到下方的一排都与E相同。"),
          crop: [433, 331, 92, 106],
          marks: ["M502 340 L444 355", "M473 362 V385 M478 432 H492"]
        }
      ],
      practice: {
        question: tr("왼쪽 쌓기나무를 오른쪽 아래로 향하는 줄과 평행한 축을 기준으로 돌립니다. 위로 향한 줄이 왼쪽 아래로 향하게 돌렸을 때의 모양을 고르세요.", "Turn the left shape about an axis parallel to its down-right row, bringing the upright row towards the lower left. Which result matches?", "把左面的组合绕与右下方那一排平行的轴转动，使原来向上的一排转向左下。选出转动后的形状。"),
        diagram: rotationPractice,
        options: ["A", "B", "C", "D"],
        answer: "B",
        hint: tr("위로 네 칸 이어진 줄과 오른쪽 아래로 세 칸 이어진 줄을 먼저 찾으세요.", "First track the upright row of four and the down-right row of three.", "先跟踪向上的四格和右下方的三格。"),
        solution: tr("네 칸은 왼쪽 아래, 세 칸은 처음과 같은 오른쪽 아래에 놓입니다. 원래 왼쪽 아래로 놓인 두 칸은 세로 아래로 향합니다. 모두 일치하는 보기는 B입니다.", "The four-cube row now points lower left, the three-cube row still points lower right, and the two-cube row points down. B matches all three.", "四格的一排转向左下，三格的一排仍朝右下，原来朝左下的两格改为向下。只有B同时符合。")
      }
    },
    8: {
      crop: [33, 487, 442, 187],
      title: tr("9의 배수와 가장 큰 숫자", "Use the rule for 9 to find the largest digit", "用9的整除规则找最大数字"),
      hint: tr("A를 빼고 나머지 네 자리의 숫자를 더하세요.", "Add the four known digits first.", "先把四个已知数字相加。"),
      steps: [
        {
          title: tr("이미 아는 숫자 더하기", "Add the known digits", "相加已知数字"),
          text: tr("8, 4, 5, 1을 더하면 18입니다. 전체 자릿수 합은 18+A입니다.", "The known digits 8, 4, 5 and 1 sum to 18. The digit sum of the number is 18+A.", "已知数字8、4、5、1相加等于18，因此各位数字的和是18＋A。"),
          crop: [33, 510, 391, 42],
          marks: ["M270 530 H273 M281 530 H284 M289 530 H292 M300 530 H303"],
          math: [number(8) + plus + number(4) + plus + number(5) + plus + number(1) + equals + number(18)]
        },
        {
          title: tr("18부터 27까지의 9의 배수", "Find multiples of 9 from 18 to 27", "找18到27之间9的倍数"),
          text: tr("A는 0부터 9까지 한 자리 숫자입니다. 18+A가 될 수 있는 값 중 9의 배수는 18과 27입니다.", "Since A is one digit, 18+A lies between 18 and 27. The multiples of 9 in this range are 18 and 27.", "A是一位数字，所以18＋A在18到27之间。这个范围内9的倍数是18和27。"),
          crop: [33, 510, 391, 42],
          marks: ["M292 531 H300 M348 530 Q380 534 412 530"],
          math: [number(18) + plus + number(0) + equals + number(18) + mathGap + number(18) + plus + number(9) + equals + number(27)]
        },
        {
          title: tr("조건을 만족하는 가장 큰 숫자", "Choose the larger possible digit", "选满足条件的较大数字"),
          text: tr("가능한 숫자는 0과 9입니다. 최대는 9이고 수가 적힌 네 보기에는 없으므로 E입니다.", "Both 0 and 9 work. The larger is 9. None of the four numerical options is 9, so select E.", "0和9都满足条件。较大的是9，四个数字选项中没有9，因此选E。"),
          crop: [48, 585, 340, 88],
          marks: ["M55 666 H184"]
        }
      ],
      practice: {
        question: tr("다섯 자리 수 736B2가 9의 배수일 때 만들 수 있는 가장 큰 다섯 자리 수를 구하세요.", "The five-digit number 736B2 is divisible by 9. Find the largest possible five-digit number.", "五位数736B2能被9整除。求符合条件的最大五位数。"),
        answer: "73692",
        hint: tr("알려진 네 숫자의 합은 18입니다. B에 들어가는 수를 모두 구하세요.", "The four known digits sum to 18. Find all possible digits B.", "四个已知数字的和是18。先找出B的所有可能值。"),
        solution: tr("B가 0 또는 9일 때 자릿수 합이 9의 배수이므로 73602와 73692가 가능합니다. 가장 큰 수는 73692입니다.", "The digit sum is divisible by 9 when B is 0 or 9. Of 73602 and 73692, the larger is 73692.", "B取0或9时，各位数字的和是9的倍数。73602和73692中，较大的是73692。")
      }
    },
    9: {
      crop: [41, 51, 526, 273],
      title: tr("두 달의 용돈과 저축액 비교하기", "Compare allowance and savings over two months", "比较两个月的零用钱与储蓄"),
      hint: tr("1월 용돈을 100칸으로 두면 2월 용돈과 매달 쓴 금액을 몇 칸으로 나타낼 수 있나요?", "If January's allowance is 100 units, how many units are February's allowance and the amount spent each month?", "把一月的零用钱设为100份。二月的零用钱和每月花掉的数各有多少份？"),
      steps: [
        {
          title: tr("용돈과 지출을 같은 단위로", "Use one unit for both months", "用同一单位表示两个月的量"),
          text: tr("1월 용돈은 100칸이고 그중 75칸을 썼습니다. 2월 용돈은 20% 줄어 80칸이고, 쓴 금액은 1월과 같은 75칸입니다.", "Use 100 units for January and 75 for the amount spent. February's allowance falls by 20% to 80 units, but the amount spent stays at 75.", "一月有100份零用钱，花掉75份。二月的零用钱减少20%，剩80份，但花掉的量还是75份。"),
          crop: [41, 70, 522, 51],
          marks: ["M101 92 H130", "M508 88 H538"],
          table: {
            columns: [tr("월", "Month", "月份"), tr("용돈", "Allowance", "零用钱"), tr("쓴 금액", "Spent", "花费")],
            rows: [[tr("1월", "January", "一月"), "100", "75"], [tr("2월", "February", "二月"), "80", "75"]]
          }
        },
        {
          title: tr("각 달에 남은 금액 더하기", "Add the savings from each month", "合计两个月的结余"),
          text: tr("1월에는 25칸, 2월에는 5칸이 남습니다. 두 달을 합치면 30칸을 모았습니다.", "There are 25 units left in January and 5 in February. Together the savings are 30 units.", "一月剩25份，二月剩5份，两个月共存下30份。"),
          crop: [41, 70, 522, 51],
          marks: ["M45 105 Q111 109 206 105"],
          math: [number(100) + minus + number(75) + equals + number(25) + mathGap + number(80) + minus + number(75) + equals + number(5)]
        },
        {
          title: tr("전체 용돈 중 저축한 비율", "Compare the savings with the full allowance", "求储蓄占总零用钱的几分之几"),
          text: tr("두 달 용돈은 180칸입니다. 저축액 30칸을 전체 180칸으로 나누면 6분의 1입니다.", "The two allowances total 180 units. The savings are 30 out of 180, which is one sixth.", "两个月的零用钱共有180份。存下30份，也就是180分之30，约分后为六分之一。"),
          crop: [58, 219, 43, 66],
          marks: ["M63 264 H92"],
          math: [frac(30, 180) + equals + frac(1, 6)]
        }
      ],
      practice: {
        question: tr("첫달 용돈의 60%를 썼습니다. 다음 달 용돈은 25% 줄었지만 쓴 금액은 첫달과 같습니다. 두 달 용돈 중 저축한 비율을 분수로 쓰세요.", "You spend 60% of your first month's allowance. The next month's allowance falls by 25%, but you spend the same amount. What fraction of the two months' allowance is saved?", "第一个月花掉零用钱的60%。第二个月零用钱减少25%，但花的钱与第一个月相同。存下的钱占两个月零用钱的几分之几？"),
        answer: "11/35",
        hint: tr("첫달 용돈을 100칸으로 두고 두 달에 남은 칸을 따로 구하세요.", "Use 100 units for the first month's allowance and find what is left each month.", "把第一个月的零用钱设为100份，分别求两个月剩多少。"),
        solution: tr("두 달의 용돈은 100칸과 75칸이고 매달 60칸을 씁니다. 저축액은 40+15=55칸이므로 전체 175칸 중 55칸을 약분합니다.", "The allowances are 100 and 75 units. Spending 60 each month leaves 40+15=55 out of 175 units. Simplify the fraction.", "两个月的零用钱分别为100份、75份，每月花60份。共存下40＋15＝55份，占175分之55，再约分。"),
        solutionMath: [frac(55, 175) + equals + frac(11, 35)]
      }
    },
    10: {
      crop: [44, 471, 334, 200],
      title: tr("이웃한 두 항의 차에서 규칙 찾기", "Look for a rule in consecutive differences", "从相邻两项的差找规律"),
      hint: tr("오른쪽 항에서 바로 왼쪽 항을 빼 보세요.", "Subtract each term from the one immediately after it.", "用每一项减去它前面的一项。"),
      steps: [
        {
          title: tr("항과 항 사이의 차 쓰기", "Write the changes between terms", "写出相邻两项的差"),
          text: tr("1에서 2로 갈 때 1, 2에서 6으로 갈 때 4가 늘어납니다. 같은 방식으로 나머지도 계산하면 1, 4, 9, 16, 25입니다.", "The first two increases are 1 and 4. Applying the same subtraction to the remaining terms gives 1, 4, 9, 16 and 25.", "前两次分别增加1和4。其余各项也这样相减，得到1、4、9、16、25。"),
          crop: [250, 563, 114, 37],
          marks: ["M260 579 Q265 587 271 579 M272 579 Q278 587 284 579 M284 579 Q291 588 299 579 M300 579 Q310 588 318 579 M318 579 Q328 588 338 579"],
          math: [[1,4,9,16,25].map(number).join("<mo>,</mo>")]
        },
        {
          title: tr("차를 제곱으로 나타내기", "Recognise the squares", "把各个差写成平方"),
          text: tr("차가 1의 제곱에서 5의 제곱까지 순서대로 이어집니다. 같은 규칙이라면 다음 차는 6의 제곱인 36입니다.", "The increases are the squares of 1 through 5. If this rule continues, the next increase is 6²=36.", "各个差依次是1到5的平方。按这个规律，接下来增加6的平方，也就是36。"),
          crop: [250, 563, 114, 37],
          marks: ["M254 586 H339"],
          math: [[1,2,3,4,5,6].map(value => power(value,2)).join("<mo>,</mo>")]
        },
        {
          title: tr("마지막 항에 36 더하기", "Add 36 to the last shown term", "在最后已知的一项加36"),
          text: tr("마지막에 주어진 수 56에 36을 더하면 다음 항은 92입니다.", "Add 36 to the last shown term, 56, to get 92.", "最后给出的项是56，加36得到92。"),
          crop: [250, 563, 114, 37],
          marks: ["M327 579 Q339 586 353 580"],
          math: [number(56) + plus + number(36) + equals + number(92)]
        }
      ],
      practice: {
        question: tr("4, 5, 9, 18, 34, 59에서 이웃한 두 항의 차가 이루는 규칙을 찾아 같은 방식으로 이어질 다음 항을 구하세요.", "In 4, 5, 9, 18, 34, 59, find a rule for the consecutive differences and use it to find the next term.", "在数列4、5、9、18、34、59中，找出相邻两项的差的规律，并求下一项。"),
        answer: "95",
        hint: tr("각 차를 같은 수끼리 곱한 꼴로 써 보세요.", "Write each difference as a number multiplied by itself.", "把每个差写成同一个数乘自己的形式。"),
        solution: tr("차가 1, 4, 9, 16, 25이므로 다음에는 36을 더해 95입니다.", "The increases are 1, 4, 9, 16 and 25. Add the next square, 36, to get 95.", "各个差是1、4、9、16、25，下一个差是36，因此下一项为95。")
      }
    },
    11: {
      crop: [32, 47, 457, 251],
      title: tr("범위 안에서 제곱수 찾기", "Find the square in a short interval", "在小范围内找完全平方数"),
      hint: tr("빈 자리에 0과 9를 넣어 각각 가능한 가장 작은 수와 가장 큰 수를 만들 수 있습니다.", "Fill the blank with 0 and 9 to get the smallest and largest candidates.", "在空格里分别填0和9，就得到可能的最小数和最大数。"),
      steps: [
        {
          title: tr("숫자 하나가 바뀌는 범위", "Find the range of possible values", "确定可能的取值范围"),
          text: tr("십의 자리에 한 자리 숫자를 넣으므로 가능한 수는 66009에서 66099 사이입니다.", "The blank is in the tens place, so the value lies from 66009 to 66099.", "空格在十位，因此这个数在66009到66099之间。"),
          crop: [200, 140, 184, 68],
          marks: ["M308 193 Q318 199 328 193"],
          math: [number(66009) + "<mo>≤</mo><mi>n</mi><mo>≤</mo>" + number(66099)]
        },
        {
          title: tr("범위의 아래쪽과 위쪽 제곱 확인하기", "Find squares just below and above the interval", "找范围两侧的平方数"),
          text: tr("256의 제곱 65536은 범위보다 작고 258의 제곱 66564는 범위보다 큽니다. 가능한 정수의 제곱은 257의 제곱뿐입니다.", "256²=65536 is below the interval and 258²=66564 is above it. Only 257² could be in the interval.", "256的平方65536小于下限，258的平方66564大于上限。只有257的平方可能在范围内。"),
          crop: [200, 140, 184, 68],
          marks: ["M234 191 H352"],
          math: [power(256,2) + equals + number(65536) + mathGap + power(258,2) + equals + number(66564)]
        },
        {
          title: tr("257을 제곱하고 십의 자리 확인하기", "Square 257 and read the tens digit", "求257的平方并读出十位"),
          text: tr("257을 제곱하면 66049입니다. 빈 십의 자리에 들어가는 숫자는 4입니다.", "257²=66049. Its tens digit, 4, fills the blank.", "257的平方是66049。十位上的4正是空格里的数字。"),
          crop: [200, 140, 184, 68],
          marks: ["M309 180 Q319 174 329 180 M309 195 H329"],
          math: [power(257,2) + equals + number(66049)]
        }
      ],
      practice: {
        question: tr("756□5는 제곱수입니다. □에 들어가는 숫자를 구하세요.", "756□5 is a perfect square. Which digit fills □?", "756□5是一个完全平方数。□里应填哪个数字？"),
        answer: "2",
        hint: tr("범위는 75605부터 75695까지입니다. 274, 275, 276의 제곱을 비교하세요.", "The value lies from 75605 to 75695. Compare the squares of 274, 275 and 276.", "这个数在75605到75695之间。比较274、275和276的平方。"),
        solution: tr("274의 제곱은 75076, 276의 제곱은 76176입니다. 그 사이의 275의 제곱은 75625이므로 빈자리는 2입니다.", "274²=75076 and 276²=76176. Between them is 275²=75625, so the missing digit is 2.", "274的平方为75076，276的平方为76176。其间275的平方是75625，所以缺少的数字是2。")
      }
    },
    12: {
      crop: [36, 49, 524, 410],
      title: tr("대각선에서 겹치는 한 칸 빼기", "Count diagonal cells without counting the middle twice", "数对角线方格时去掉重复的中心格"),
      hint: tr("한 변의 칸 수부터 세고, 색칠한 두 대각선이 어디에서 겹치는지 보세요.", "Count the cells along a side and locate where the two shaded diagonals meet.", "先数每边的格数，再看两条涂色对角线在哪一格相交。"),
      steps: [
        {
          title: tr("한 변의 칸 수 변화", "Track the side length", "看边长的格数怎样变化"),
          text: tr("첫째 정사각형의 한 변은 3칸, 둘째는 5칸, 셋째는 7칸입니다. 그림 번호에 2를 곱해 1을 더하면 한 변의 칸 수가 됩니다.", "The first three grids are 3, 5 and 7 cells wide. Double the figure number and add 1 to find the side length.", "前三个图的边长依次是3格、5格、7格。用图号乘2再加1，就得到一边的格数。"),
          crop: [64, 198, 346, 152],
          marks: ["M72 238 H125", "M168 222 H254", "M278 202 H398"],
          math: [number(2) + multiply + number(24) + plus + number(1) + equals + number(49)]
        },
        {
          title: tr("대각선 두 개에서 가운데 한 칸 제외하기", "Correct for the common centre square", "减去两条对角线重复的中心格"),
          text: tr("한 대각선마다 한 변의 길이와 같은 수만큼 색칠합니다. 두 대각선에서 가운데 한 칸이 겹쳐서, 각 49칸을 더한 뒤 1칸을 빼야 합니다.", "Each diagonal has as many cells as one side. The centre cell is shared, so count 49+49 and subtract one.", "每条对角线上的格数与一边相同。两条对角线共用中心一格，所以用49＋49再减1。"),
          crop: [271, 198, 135, 133],
          marks: ["M279 207 L397 326", "M398 207 L279 326 M330 258 H347 V275 H330 Z"],
          math: [number(49) + plus + number(49) + minus + number(1) + equals + number(97)]
        },
        {
          title: tr("전체에서 색칠한 칸 빼기", "Subtract the shaded cells from the whole", "从总格数中减去涂色格数"),
          text: tr("전체는 49×49=2401칸입니다. 색칠한 97칸을 빼면 2304칸입니다.", "The 49 by 49 grid has 2401 cells. Subtract the 97 shaded cells to get 2304.", "49乘49共2401格。减去97个涂色方格，得到2304格。"),
          crop: [271, 198, 135, 133],
          marks: ["M278 207 H398 V326 H278 Z"],
          math: [power(49,2) + minus + number(97) + equals + number(2304)]
        }
      ],
      practice: {
        question: tr("한 변이 17칸인 정사각형에서 두 대각선을 따라 각각 17칸을 칠합니다. 색칠하지 않은 칸은 모두 몇 개인가요?", "A square is 17 cells wide. Shade the 17 cells on each diagonal. How many cells remain unshaded?", "一个正方形每边有17格。分别给两条对角线上的17格涂色。没有涂色的方格共有多少个？"),
        answer: "256",
        hint: tr("두 대각선의 가운데 칸은 같은 칸입니다.", "The two diagonals share their centre cell.", "两条对角线共用中心的一格。"),
        solution: tr("색칠한 칸은 17+17−1=33칸이고 전체는 289칸입니다. 색칠하지 않은 칸은 289−33=256칸입니다.", "There are 17+17−1=33 shaded cells and 289 cells in all. The number unshaded is 289−33=256.", "涂色方格有17＋17−1＝33格，总共有289格。未涂色的有289−33＝256格。")
      }
    },
    13: {
      crop: [24, 46, 516, 244],
      title: tr("벽에 닿는 타일을 모서리 중복 없이 세기", "Count wall tiles without repeating corners", "数靠墙瓷砖时不重复计算角上的砖"),
      hint: tr("먼저 방의 길이와 너비를 각각 타일의 한 변으로 나누세요.", "First divide both room dimensions by the side of one tile.", "用房间的长和宽分别除以一块砖的边长。"),
      steps: [
        {
          title: tr("가로와 세로의 타일 수 구하기", "Find the number of tiles along each side", "求横竖各有多少块砖"),
          text: tr("타일 한 변은 13 cm입니다. 가로 351 cm에는 27장, 세로 195 cm에는 15장이 놓입니다.", "One tile measures 13 cm. The 351 cm side holds 27 tiles and the 195 cm side holds 15.", "每块砖的边长是13厘米。351厘米的一边排27块，195厘米的一边排15块。"),
          crop: [24, 71, 517, 38],
          marks: ["M421 85 H437 M519 85 H538", "M173 102 H193"],
          math: [number(351) + divide + number(13) + equals + number(27) + mathGap + number(195) + divide + number(13) + equals + number(15)]
        },
        {
          title: tr("위아래와 양옆 나누어 세기", "Count top and bottom first", "先数上下两边"),
          text: tr("위와 아래에 27장씩 세면 네 모서리 타일이 모두 들어갑니다. 이제 양쪽 벽에서는 모서리 타일을 빼고 13장씩 셉니다.", "Counting 27 tiles on both top and bottom includes the four corners. Count only 13 more tiles along each side wall.", "上下各数27块时，四块角砖都已经数过。所以左右两边各只需再数13块。"),
          crop: [24, 71, 517, 38],
          marks: ["M298 101 Q368 105 438 101"],
          diagram: {
            viewBox: [0, 0, 171, 88],
            label: tr("위·아래에 27장, 양옆에서 모서리를 제외하고 13장씩", "27 along the top and bottom, 13 along each remaining side", "上下各27块，左右去掉角砖后各13块"),
            shapes: [
              rect(21, 9, 125, 67), rect(21,9,125,13,"blue"), rect(21,63,125,13,"blue"),
              rect(21,22,14,41,"warm"), rect(132,22,14,41,"warm"),
              label(84,19,"27"), label(84,73,"27"), label(11,47,"13"), label(157,47,"13")
            ]
          }
        },
        {
          title: tr("네 변의 타일 수를 합치기", "Combine the four side counts", "合计四边的砖"),
          text: tr("27장 두 줄과 13장 두 줄을 더하면 80장입니다.", "Add two rows of 27 and two strips of 13 to get 80 wall tiles.", "将两排27块和两条13块相加，共80块。"),
          crop: [40, 199, 58, 72],
          marks: ["M43 217 H78"],
          math: [number(27) + multiply + number(2) + plus + number(13) + multiply + number(2) + equals + number(80)]
        }
      ],
      practice: {
        question: tr("144 cm × 96 cm인 직사각형 방 바닥을 한 변이 12 cm인 정사각형 타일로 빈틈없이 덮습니다. 적어도 벽 한 곳에 닿는 타일은 몇 장인가요?", "A 144 cm by 96 cm room is covered by square tiles of side 12 cm. How many tiles touch at least one wall?", "用边长12厘米的正方形瓷砖铺满144厘米乘96厘米的长方形房间。至少靠一面墙的瓷砖有多少块？"),
        answer: "36",
        hint: tr("위와 아래를 먼저 센 뒤, 양옆에서 모서리를 빼세요.", "Count top and bottom first, then leave the corners out of the side counts.", "先数上下两边，再从左右去掉角砖。"),
        solution: tr("가로는 12장, 세로는 8장입니다. 위아래 24장과 양옆 6장씩을 더해 36장입니다.", "There are 12 tiles across and 8 down. Count 24 on top and bottom and 6 more on each side, for 36 tiles.", "横排12块，竖排8块。上下共24块，左右各再加6块，一共36块。")
      }
    },
    14: {
      crop: [25, 383, 348, 310],
      title: tr("겹분수에서 정수 부분과 나머지 읽기", "Read the whole parts in a continued fraction", "逐步读出连分数的整数部分"),
      hint: tr("53을 7로 나누어 몫과 나머지를 먼저 구하세요.", "Start by dividing 53 by 7 to find the quotient and remainder.", "先用53除以7，求商和余数。"),
      steps: [
        {
          title: tr("53을 7로 나누어 A 구하기", "Divide 53 by 7 to find A", "用53除以7求A"),
          text: tr("53÷7의 몫은 7, 나머지는 4입니다. 첫 정수 A는 7이고 남은 분수는 7분의 4입니다.", "53 divided by 7 is 7 with remainder 4. A is 7 and the fractional part is 4/7.", "53除以7商7余4。所以A是7，余下的分数是七分之四。"),
          crop: [223, 470, 123, 67],
          marks: ["M230 510 H245", "M259 500 H271"],
          math: [frac(53,7) + equals + number(7) + plus + frac(4,7)]
        },
        {
          title: tr("남은 분수를 뒤집어 B 구하기", "Invert the fractional part to find B", "把余下的分数取倒数求B"),
          text: tr("7분의 4의 역수는 4분의 7입니다. 7을 4로 나누면 몫 1과 나머지 3이므로 B는 1입니다.", "The reciprocal of 4/7 is 7/4. Dividing 7 by 4 gives whole part 1 and remainder 3, so B is 1.", "七分之四的倒数是四分之七。7除以4商1余3，因此B是1。"),
          crop: [223, 470, 123, 67],
          marks: ["M281 511 Q286 515 293 512"],
          math: [frac(7,4) + equals + number(1) + plus + frac(3,4)]
        },
        {
          title: tr("마지막 부분을 읽고 모두 더하기", "Read the remaining parts and add", "读出剩余各项并相加"),
          text: tr("4분의 3을 뒤집은 3분의 4는 1과 3분의 1입니다. C는 1, D는 3이므로 A, B, C, D의 합은 7+1+1+3=12입니다.", "The reciprocal of 3/4 is 4/3, or 1 plus 1/3. Thus C=1 and D=3. The four whole parts add to 12.", "四分之三的倒数是三分之四，即1加三分之一。因此C=1，D=3，四个数的和是12。"),
          crop: [223, 470, 123, 67],
          marks: ["M305 528 H316 M326 533 H338"],
          math: [frac(4,3) + equals + number(1) + plus + frac(1,3), number(7) + plus + number(1) + plus + number(1) + plus + number(3) + equals + number(12)]
        }
      ],
      practice: {
        question: tr("A, B, C, D에 들어갈 양의 정수를 구하고 네 수를 더하세요.", "Find the positive integers A, B, C and D, then add them.", "求正整数A、B、C、D，再把它们相加。"),
        math: [frac(47,17) + equals + "<mi>A</mi>" + plus + "<mfrac><mn>1</mn><mrow><mi>B</mi><mo>+</mo><mfrac><mn>1</mn><mrow><mi>C</mi><mo>+</mo><mfrac><mn>1</mn><mi>D</mi></mfrac></mrow></mfrac></mrow></mfrac>"],
        answer: "10",
        hint: tr("47을 17로 나누되 나머지를 버리지 마세요.", "Divide 47 by 17 and keep the remainder.", "用47除以17，并保留余数。"),
        solution: tr("47÷17은 몫 2, 나머지 13입니다. 이어서 17÷13은 몫 1, 나머지 4입니다. 마지막 13÷4는 몫 3, 나머지 1입니다. 네 수의 합은 2+1+3+4=10입니다.", "47÷17 gives 2 remainder 13. Then 17÷13 gives 1 remainder 4, and 13÷4 gives 3 remainder 1. The four numbers are 2, 1, 3 and 4, with sum 10.", "47除以17商2余13；17除以13商1余4；13除以4商3余1。四个数是2、1、3、4，和为10。")
      }
    },
    15: {
      crop: [35, 46, 521, 266],
      title: tr("지난 날 수를 구한 뒤 요일 세기", "Find the elapsed days and then the weekday", "先算经过的天数，再推算星期几"),
      hint: tr("몇 장 줄었는지 구한 뒤 하루에 줄어드는 7장으로 나누세요.", "Find the change in the sticker count, then divide by the daily decrease of 7.", "先算贴纸少了多少张，再除以每天少买的7张。"),
      steps: [
        {
          title: tr("첫날과 나중에 산 개수의 차", "Find the difference in counts", "求第一天和后来购买数量的差"),
          text: tr("268장에서 51장까지 217장이 줄었습니다. 매일 7장씩 줄어듭니다.", "The count drops by 217 from 268 to 51. It decreases by 7 each day.", "贴纸从268张减到51张，少了217张，每天少7张。"),
          crop: [35, 70, 521, 47],
          marks: ["M188 86 H215", "M37 116 H51"],
          math: [number(268) + minus + number(51) + equals + number(217)]
        },
        {
          title: tr("월요일부터 31일 지났음을 확인하기", "Count 31 days after Monday", "求从星期一开始经过的天数"),
          text: tr("217을 하루에 줄어드는 7로 나누면 31일입니다. 첫 월요일에는 아직 하루도 지나지 않았습니다.", "Divide 217 by the daily decrease of 7 to get 31 elapsed days. On the starting Monday, zero days have elapsed.", "用217除以每天减少的7，得到经过31天。起始的星期一还没有经过任何一天。"),
          crop: [35, 70, 521, 47],
          marks: ["M250 103 Q350 107 422 103"],
          math: [number(217) + divide + number(7) + equals + number(31)]
        },
        {
          title: tr("한 주를 빼고 세 칸 이동하기", "Use the remainder to move three weekdays", "用余数往后数三天"),
          text: tr("31일은 4주와 3일입니다. 한 주가 지나면 같은 요일로 돌아오므로 월요일에서 세 칸 뒤인 목요일입니다.", "31 days are four full weeks plus three days. Each full week returns to Monday. Moving three days from Monday gives Thursday.", "31天是四个星期再加3天。整周过后仍是星期一，再往后三天就是星期四。"),
          crop: [52, 216, 151, 75],
          marks: ["M56 250 H131"],
          math: [number(31) + equals + number(4) + multiply + number(7) + plus + number(3)]
        }
      ],
      practice: {
        question: tr("화요일에 스티커를 123장 샀습니다. 다음 날부터는 날마다 전날보다 5장씩 적게 샀습니다. 43장을 산 날의 요일을 고르세요.", "On Tuesday you buy 123 stickers. Each day thereafter you buy 5 fewer than the day before. On which weekday do you buy 43 stickers?", "星期二买了123张贴纸。以后每天比前一天少买5张。买43张的那天是星期几？"),
        options: ["A", "B", "C", "D"],
        clues: [
          tr("A. 화요일", "A. Tuesday", "A. 星期二"), tr("B. 수요일", "B. Wednesday", "B. 星期三"),
          tr("C. 목요일", "C. Thursday", "C. 星期四"), tr("D. 금요일", "D. Friday", "D. 星期五")
        ],
        answer: "C",
        hint: tr("123과 43의 차를 5로 나누면 화요일부터 지난 날 수를 알 수 있습니다.", "Divide the difference between 123 and 43 by 5 to find the number of days after Tuesday.", "用123与43的差除以5，就知道从星期二起过了多少天。"),
        solution: tr("80÷5=16일이 지났습니다. 2주가 지나면 화요일이고, 이틀을 더 가면 목요일입니다.", "80÷5=16 days have elapsed. Two full weeks return to Tuesday, and two more days give Thursday.", "80÷5＝16天。两周后还是星期二，再过两天就是星期四。")
      }
    },
  };

  root.GFIELDSASMOWorkedReview = Object.freeze({ 2020: questions2020, 2023: questions2023 });
})(window);
