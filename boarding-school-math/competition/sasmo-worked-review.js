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
    }
  };
  root.GFIELDSASMOWorkedReview = Object.freeze({ 2020: questions2020 });
})(window);
