(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2026Grade1112 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  const pageEnds = [3, 7, 13, 17, 22, 27, 30];
  const answers = "CBAAEBDDCEECDBCDACBACABBBBEEBA";
  const questionFrames = [[67, 96, 692, 188],[67, 201, 692, 607],[67, 636, 692, 896],[67, 97, 692, 271],[67, 280, 692, 391],[67, 421, 692, 594],[67, 607, 692, 899],[67, 95, 692, 209],[67, 220, 692, 362],[67, 373, 692, 472],[67, 485, 692, 608],[67, 619, 692, 786],[67, 801, 692, 940],[67, 95, 692, 272],[67, 283, 692, 533],[67, 546, 692, 698],[67, 701, 692, 913],[67, 94, 692, 222],[67, 232, 692, 456],[67, 487, 692, 608],[67, 621, 692, 841],[67, 854, 692, 928],[67, 95, 692, 252],[67, 264, 692, 371],[67, 379, 692, 573],[67, 582, 692, 705],[67, 734, 692, 893],[67, 95, 692, 205],[67, 214, 692, 428],[67, 438, 692, 587]];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 709, 841.92 / 1002]
  });

  const label = (x, y, value) => ["text", { x, y }, value];
  const pentagonTurns = {
    viewBox: [0, 0, 130, 99],
    label: tr("정오각형 두 개가 만나는 안쪽의 각", "Angle where two pentagons meet inside the ring", "两个正五边形相接处的环内角"),
    shapes: [
      ["path", { d: "M63 51L45 24L16 34L16 66L45 76Z M63 51L82 24L112 34L112 66L82 76Z" }],
      ["path", { d: "M50 61Q64 72 76 61", class: "blue" }],
      label(49, 88, "144°")
    ]
  };
  const pathCounts = {
    viewBox: [0, 0, 156, 119],
    label: tr("검은 돌을 제외한 각 점까지의 경로 수", "Number of paths to each point, excluding black stones", "避开黑色石头后到达各点的路径数"),
    shapes: [
      ...Array.from({ length: 4 }, (_, i) => [
        ["path", { d: "M" + (15 + 21 * i) + " " + (60 + 16 * i) + "l63 -48", class: "guide" }],
        ["path", { d: "M" + (15 + 21 * i) + " " + (60 - 16 * i) + "l63 48", class: "guide" }]
      ]).flat(),
      ...[[1,1,1,0],[1,0,1,1],[1,1,2,3],[1,0,2,5]].flatMap((row,i) =>
        row.map((count,j) => label(11+21*(i+j),64+16*(i-j), count ? String(count) : "×")))
    ]
  };
  const tiltedTriangle = {
    viewBox: [0, 0, 160, 100],
    label: tr("평행선 사이에 놓인 똑바른 삼각형과 기울어진 삼각형", "Upright and tilted equilateral triangles between the parallel lines", "平行线之间直立和倾斜的等边三角形"),
    shapes: [
      ["path", { d: "M7 18H155 M7 79H155", class: "guide" }],
      ["path", { d: "M45 18L10 79H80Z" }],
      ["path", { d: "M147 18L86 34L130 79Z", class: "blue" }],
      ["path", { d: "M147 18V79 M127 18Q130 26 137 29", class: "warm" }],
      label(110, 17, "15°"), label(145, 53, "1")
    ]
  };
  const diceGrid = {
    viewBox: [0, 0, 122, 111],
    label: tr("두 주사위의 순서쌍 중 12의 배수가 되는 일곱 칸", "Seven ordered rolls with product divisible by twelve", "两颗骰子乘积是12倍数的七种有序结果"),
    shapes: [
      ...Array.from({ length: 36 }, (_, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        return ["rect", { x: 25 + 13 * col, y: 20 + 13 * row, width: 13, height: 13,
          style: "stroke:#53627a;fill:" + (((col + 1) * (row + 1)) % 12 === 0 ? "#bce0f5" : "#fff") }];
      }),
      ...Array.from({ length: 6 }, (_, i) => [label(27 + i * 13, 16, String(i + 1)), label(10, 30 + i * 13, String(i + 1))]).flat()
    ]
  };
  const signPyramid = {
    viewBox: [0, 0, 163, 106],
    label: tr("곱셈을 반복하면 맨 아래 다섯 부호에 붙는 지수", "Exponents of the five bottom signs after multiplying up the pyramid", "逐层相乘后底层五个符号的指数"),
    shapes: [
      ["path", { d: "M66 14H94V29H66Z M52 29H108V44H52Z M38 44H122V59H38Z M24 59H136V74H24Z M10 74H150V89H10Z" }],
      ...[1, 4, 6, 4, 1].map((x, i) => label(19 + 28 * i, 86, String(x)))
    ]
  };
  const switchBoard = solved => ({
    viewBox: [0, 0, 168, 105],
    label: solved ? tr("꼭 필요한 여섯 번의 뒤집기", "The six forced block flips", "六次必须做的翻转") : tr("왼쪽 위부터 확인하는 블록", "First block examined from the top left", "从左上角开始检查的方块"),
    shapes: [
      ...Array.from({ length: 16 }, (_, i) => ["rect", { x: 17 + (i % 4) * 20, y: 10 + Math.floor(i / 4) * 20,
        width: 20, height: 20, style: "stroke:#66778d;fill:" + (solved || (i + Math.floor(i / 4)) % 2 ? "#fff" : "#8d9db4") }]),
      ...(solved ? [[1,1],[2,1],[1,2],[3,2],[2,3],[3,3]].map(([x,y],i) => label(19 + 20*(x-1), 24 + 20*(y-1), String(i+1)))
        : [["path", { d: "M17 10H57V50H17Z", class: "blue" }]])
    ]
  });
  const switchGrid = switchBoard(false);
  const switchResult = switchBoard(true);

  return [
    lesson(1, "geometry", "triangle-inequality-with-integer-sides", tr("삼각형의 세 번째 변", "The third side of a triangle", "三角形的第三边"), tr("삼각형 부등식으로 x의 범위를 찾으세요.", "Use the triangle inequality to bound x.", "用三角形不等式找出 x 的范围。"), [
      step(tr("가능한 범위", "Possible range", "可能范围"),
        tr("세 변이 9, 1, x이면 |9−1|<x<9+1이므로 8<x<10입니다.", "For sides 9, 1, and x, the triangle inequality gives |9−1|<x<9+1, so 8<x<10.", "三边为 9、1、x 时，三角形不等式给出 |9−1|<x<9+1，因此 8<x<10。"),
        [102, 97, 639, 133], [line(354, 115, 513, 115)], ["9 − 1 < x < 9 + 1"]),
      step(tr("정수 찾기", "Find the integer", "找出整数"),
        tr("8과 10 사이의 정수는 9뿐이므로 x=9입니다.", "The only integer strictly between 8 and 10 is 9, so x=9.", "8 和 10 之间唯一的整数是 9，所以 x=9。"),
        [122, 162, 535, 187], [rect(297, 166, 332, 185)], ["8 < x < 10", "x = 9"])
    ], practice(tr("두 변의 길이가 7과 4인 삼각형에서 세 번째 변 x가 정수입니다. 가능한 x의 값은 몇 개입니까?", "A triangle has sides 7 and 4, and its third side x is an integer. How many values can x take?", "一个三角形的两边长为 7 和 4，第三边 x 是整数。x 有多少种可能值？"), 7.0, tr("|7−4|<x<7+4이므로 3<x<11입니다. 정수는 4, 5, 6, 7, 8, 9, 10으로 모두 7개입니다.", "The inequality gives 3<x<11. The integers 4 through 10 give 7 values.", "不等式给出 3<x<11。整数 4 到 10 共 7 个。"))),
    lesson(2, "data", "compare-graph-rates-of-change", tr("같은 시간 간격의 기울기", "Slopes over equal intervals", "相等时间间隔的斜率"), tr("같은 시간 간격이면 기울기 크기끼리 직접 비교하세요.", "With equal time intervals, compare the slope magnitudes directly.", "时间间隔相等时，直接比较斜率的大小。"), [
      step(tr("변화 비교", "Compare the changes", "比较变化"),
        tr("세 구간의 기울기는 +4, 0, −2입니다. 처음에는 오르고, 다음에는 그대로이며, 마지막에는 내려갑니다.", "The slopes are +4, 0, and −2: first rising, then flat, then falling.", "三个区间的斜率是 +4、0、−2：先上升，再持平，最后下降。"),
        [101, 200, 643, 290], [line(289, 232, 597, 232), line(211, 247, 470, 247), line(289, 264, 620, 264)], ["+4, 0, −2"]),
      step(tr("그래프 선택", "Choose the graph", "选择图像"),
        tr("상승량 4는 하강량 2의 두 배입니다. 끝값보다 낮은 곳에서 시작해 두 배로 가파르게 오른 뒤 평평하고 완만하게 내려가는 B입니다.", "The rise is twice the drop. Graph B starts below its final value, rises twice as steeply as it later falls, and has a flat middle.", "上升量是下降量的两倍。B 从最终值以下开始，先上升且斜率是后段下降斜率绝对值的两倍，中间保持水平。"),
        [265, 394, 399, 502], [[[295, 464], [319, 425], [345, 425], [369, 445]]], ["40, 0, −20"])
    ], practice(tr("길이가 같은 세 시간 구간의 기울기가 +5, 0, −2입니다. 전체 상승량과 하강량의 비는 얼마입니까?", "Over three equal time intervals, the slopes are +5, 0, and −2. What is the ratio of total rise to total drop?", "三个时间长度相等的区间斜率分别为 +5、0、−2。总上升量与总下降量之比是多少？"), 2.5, tr("구간 길이가 같으므로 상승량은 5, 하강량은 2입니다. 비는 5/2입니다.", "Equal interval lengths make the rise 5 and the drop 2, so the ratio is 5/2.", "区间长度相等，因此上升量为 5，下降量为 2，比值是 5/2。"))),
    lesson(3, "geometry", "exterior-angles-around-a-pentagon-ring", tr("정오각형의 고리", "A ring of regular pentagons", "正五边形环"), tr("안쪽 빈 각을 구한 뒤 바깥쪽 회전각을 찾으세요.", "Find the inner gap angle, then the turn at the ring.", "先求内侧空隙角，再求环形路径的转角。"), [
      step(tr("안쪽 각도", "Inner angles", "内侧角度"),
        tr("정오각형의 내각은 108°입니다. 한 점에서 두 오각형이 만나면 빈 각은 360°−2×108°=144°입니다.", "A regular pentagon has interior angles of 108°. The gap where two meet is 360°−2×108°=144°.", "正五边形的内角是 108°。两个五边形相接处的空隙角为 360°−2×108°=144°。"),
        [128, 726, 346, 857], [[[199, 813], [232, 790], [273, 790], [307, 814]]], ["360° − 2 × 108° = 144°"]),
      { ...step(tr("고리의 개수", "Count the ring", "计算环上的数量"),
        tr("경로가 꺾이는 바깥각은 180°−144°=36°입니다. 한 바퀴는 360°이므로 360°÷36°=10개입니다.", "The turn is 180°−144°=36°. A full turn is 360°, so the ring has 360°÷36°=10 pentagons.", "路径的转角是 180°−144°=36°。一周是 360°，所以环上有 360°÷36°=10 个五边形。"),
        [121, 865, 516, 894], [rect(122, 870, 174, 893)], ["180° − 144° = 36°", "360° ÷ 36° = 10"]), diagram: pentagonTurns }
    ], practice(tr("정팔각형의 내각은 135°입니다. 한 꼭짓점에 두 개가 만나면 360°−2×135°만큼 틈이 생깁니다. 같은 크기의 틈 몇 개가 모이면 한 바퀴가 될까요?", "A regular octagon has interior angle 135°. Two meet at each vertex, leaving a gap of 360°−2×135°. How many equal gaps make a full ring?", "正八边形的内角为 135°。每个顶点处两个正八边形相接，空隙角为 360°−2×135°。相同的空隙组成一圈，共有多少个？"), 4.0, tr("틈의 크기는 90°이므로 회전각은 180°−90°=90°입니다. 따라서 360°÷90°=4입니다.", "The gap is 90°, so the turn is 180°−90°=90°. Then 360°÷90°=4.", "空隙角是 90°，转角是 180°−90°=90°。因此 360°÷90°=4。"))),
    lesson(4, "counting", "count-paths-through-a-grid", tr("장애물이 있는 격자 경로", "Grid paths with blocked cells", "有障碍的网格路径"), tr("각 칸의 경로 수는 바로 앞 두 칸의 경로 수를 더합니다.", "At each cell, add the path counts from its two predecessors.", "每个格点的路径数等于前面两个相邻格点的路径数之和。"), [
      step(tr("경로 수 규칙", "Path-count rule", "路径数规则"),
        tr("S=(0,0)에서 F=(3,3)까지 i 또는 j를 한 번에 1씩 늘립니다. 막힌 칸 (0,3), (1,1), (3,1)은 경로 수 0입니다.", "From S=(0,0) to F=(3,3), increase i or j by 1 per move. Blocked cells (0,3), (1,1), and (3,1) have count 0.", "从 S=(0,0) 到 F=(3,3)，每步将 i 或 j 增加 1。障碍点 (0,3)、(1,1)、(3,1) 的路径数为 0。"),
        [542, 104, 687, 256], [rect(608, 109, 622, 124), rect(587, 174, 601, 190), rect(628, 217, 644, 233)], []),
      { ...step(tr("도착점에 도달하기", "Reach the finish", "到达终点"),
        tr("이동할 수 있는 각 칸에는 바로 앞 행과 열의 경로 수를 더합니다. F의 바로 앞 칸의 경로 수는 3과 2이므로, 3+2=5개의 경로가 있습니다.", "At each open cell, add the counts from the preceding row and column. F's predecessors have counts 3 and 2, giving 3+2=5 paths.", "每个畅通点的路径数等于前一行和前一列的路径数之和。F 的两个前驱数为 3 和 2，因此共有 3+2=5 条路径。"),
        [542, 104, 687, 256], [rect(651, 153, 666, 166), rect(650, 196, 665, 211), rect(671, 174, 687, 190)], ["3 + 2 = 5"]), diagram: pathCounts }
    ], practice(tr("(0,0)에서 (2,2)까지 오른쪽이나 위쪽으로 한 칸씩 이동합니다. (1,1)은 막혀 있습니다. 경로는 몇 개일까요?", "From (0,0) to (2,2), each move is right or up, and (1,1) is blocked. How many paths are there?", "从 (0,0) 到 (2,2)，每步只能向右或向上，且 (1,1) 是障碍点。共有多少条路径？"), 2.0, tr("장애물이 없으면 경로는 6개입니다. 그중 4개는 (1,1)을 지나므로 6−4=2개가 남습니다.", "Without the obstacle there are 6 paths. Four pass through (1,1), so 6−4=2 remain.", "没有障碍时共有 6 条路径，其中 4 条经过 (1,1)，所以剩下 6−4=2 条。"))),
    lesson(5, "number", "compare-exponential-expressions", tr("지수식 최댓값", "Maximising an exponential expression", "指数式的最大值"), tr("먼저 밑을 정하고, 남은 두 숫자로 가장 큰 지수를 만드세요.", "Fix the base first, then use the remaining digits to make the largest exponent.", "先确定底数，再用剩下的两个数字组成最大的指数。"), [
      { ...step(tr("밑마다 가장 큰 값 찾기", "Find the maximum for each base", "逐个底数求最大值"),
        tr("a+b가 2, 4, 6, 8 중 하나로 정해지면 밑은 모두 1보다 커요. 남은 두 숫자 중 큰 수를 c에, 작은 수를 d에 두면 지수 c−d가 가장 커져요. 밑별로 얻는 최대 거듭제곱은 아래와 같아요.", "Once a+b is fixed, the base is 2, 4, 6, or 8, all greater than 1. Put the larger remaining digit in c and the smaller in d to maximise c−d. The largest power for each base is shown below.", "固定 a+b 后，底数只能是2、4、6或8，均大于1。把剩下两位中较大的数字放在 c，较小的放在 d，才能使指数 c−d 最大。每个底数对应的最大幂如下。"),
        [121, 277, 647, 322], [line(127, 315, 223, 315), line(232, 315, 292, 315)], []),
        math: [
          "<msup><mn>2</mn><mn>4</mn></msup><mo>=</mo><mn>16</mn>",
          "<msup><mn>4</mn><mn>6</mn></msup><mo>=</mo><mn>4096</mn>",
          "<msup><mn>6</mn><mn>0</mn></msup><mo>=</mo><mn>1</mn>",
          "<msup><mn>8</mn><mn>2</mn></msup><mo>=</mo><mn>64</mn>"
        ] },
      step(tr("최댓값", "The maximum", "最大值"),
        tr("밑 4는 2+2이고, 남은 0과 6은 6−0으로 놓아요. 따라서 4⁶=4096=2¹²가 가장 커서 정답은 E예요.", "The base 4 comes from 2+2; put the remaining digits in the order 6−0. Thus 4⁶=4096=2¹² is the greatest, so the answer is E.", "底数4由2+2得到；剩下的数字按6−0排列。因此4⁶=4096=2¹²最大，答案是E。"),
        [122, 372, 535, 394], [rect(467, 374, 514, 392)], ["4⁶ = 4096 = 2¹²"])
    ], practice(tr("숫자 1, 2, 3, 4를 각각 한 번씩 사용해 (a+b)^(c−d)의 최댓값을 구하세요. 지수는 양수여야 합니다.", "Use 1, 2, 3, and 4 once each to maximise (a+b)^(c−d). The exponent must be positive.", "将 1、2、3、4 各用一次，使 (a+b)^(c−d) 最大。指数必须为正数。"), 125.0, tr("각 쌍을 비교하면 2+3=5를 밑으로, 4−1=3을 지수로 놓을 때 5^3=125입니다. 다른 쌍의 값은 이보다 작습니다.", "The best pairing is base 2+3=5 and exponent 4−1=3, giving 5^3=125. The other pairings give less.", "比较各配对，底数取 2+3=5，指数取 4−1=3，得到 5^3=125。其他配对的值都更小。"))),
    lesson(6, "number", "maximise-the-free-items-under-a-price-rule", tr("무료 상품의 가격", "The value of free items", "免费商品的价格"), tr("무료가 되는 상품의 가격을 가능한 크게 하세요.", "Arrange the groups to make the free items as valuable as possible.", "安排分组，让免费商品的总价尽可能高。"), [
      step(tr("첫 번째 무료 상품", "The first free item", "第一个免费商品"),
        tr("€2.90짜리 양말 한 켤레는 어느 묶음에 들어가든 그 묶음에서 가장 싸므로 무료입니다.", "The €2.90 pair of socks is the cheapest in whichever group it belongs to, so it is free.", "一双 €2.90 的袜子无论分到哪一组，都是该组最便宜的，因此免费。"),
        [121, 419, 672, 491], [line(440, 452, 640, 452), line(127, 486, 484, 486)], ["€2.90"]),
      step(tr("두 번째 무료 상품", "The second free item", "第二个免费商品"),
        tr("두 번째로 무료인 양말은 자기 묶음의 나머지 두 켤레보다 싸야 하므로, 그 가격은 최대 €4.30입니다. 가장 싼 세 켤레와 가장 비싼 세 켤레를 따로 묶으면 €2.90+€4.30=€7.20입니다.", "The second free pair of socks needs two more expensive pairs in its group, so its price is at most €4.30. Group the three cheapest and the three most expensive separately: €2.90+€4.30=€7.20.", "第二双免费袜子所在的组里必须有两双更贵的袜子，因此这双免费袜子的价格最多是 €4.30。把最便宜的三双和最贵的三双分开成组：€2.90+€4.30=€7.20。"),
        [122, 568, 540, 597], [rect(211, 573, 268, 591)], ["€2.90 + €4.30 = €7.20"])
    ], practice(tr("신발 여섯 켤레의 가격은 €1.50, €2.20, €2.80, €3.10, €3.60, €4.00입니다. 세 켤레씩 두 묶음으로 나누고, 각 묶음에서 가장 싼 한 켤레를 무료로 받을 수 있습니다. 무료로 받을 수 있는 신발의 가격 합의 최댓값은 얼마일까요?", "Six pairs cost €1.50, €2.20, €2.80, €3.10, €3.60, and €4.00. Split them into two groups of three; the cheapest in each group is free. What is the maximum free value?", "六双鞋的价格分别是 €1.50、€2.20、€2.80、€3.10、€3.60、€4.00。分成两组，每组三双，每组最便宜的一双免费。免费商品的最高总价是多少？"), 4.6, tr("전체에서 가장 싼 €1.50과 세 번째로 비싼 €3.10을 무료로 만들 수 있습니다. 가장 싼 세 쌍과 가장 비싼 세 쌍으로 묶으면 합은 €4.60입니다.", "The free prices can be €1.50 and the third-highest price, €3.10. Grouping the lowest three and highest three gives €4.60.", "可让 €1.50 和第三贵的 €3.10 免费。将最便宜的三双与最贵的三双分组，总价为 €4.60。"))),
    lesson(7, "geometry", "track-parallel-fold-lines", tr("접힌 종이의 주름 방향", "Reading crease directions", "判断折痕方向"), tr("각 주름이 종이 표면에서 어떤 방향으로 이어지는지 살펴보세요.", "Track each crease direction as it crosses the paper panels.", "观察折痕经过不同纸面时的方向。"), [
      step(tr("처음 세 주름", "The first three creases", "前三条折痕"),
        tr("흰 삼각형 끝에서 세어 처음 빨간 면과 다음 흰 면을 지날 때 들어오는 주름과 나가는 주름은 평행합니다. 첫 세 주름은 모두 평행합니다.", "From the white triangular end, the crease stays parallel across the first red panel and next white panel. The first three creases are parallel.", "从白色三角形的一端开始数，折痕经过第一个红色面板和接下来的白色面板时保持平行。前三条折痕互相平行。"),
        [514, 603, 690, 683], [line(544, 648, 542, 670), line(567, 630, 564, 671), line(592, 609, 590, 651), line(613, 633, 637, 635)], []),
      step(tr("네 번째 주름", "The fourth crease", "第四条折痕"),
        tr("다음 빨간 사다리꼴에서는 들어오는 주름은 거의 수직이고 나가는 주름은 거의 수평입니다. 네 번째 주름의 기울기가 달라지므로 조건에 맞는 선택지는 D입니다.", "On the next red trapezoid, the crease changes from near vertical to near horizontal. The fourth slant differs, so choice D fits.", "经过下一个红色梯形时，折痕从近乎竖直变为近乎水平。第四条斜率不同，因此符合条件的是 D。"),
        [126, 822, 464, 863], [rect(133, 825, 461, 859), line(156, 831, 179, 853), line(202, 831, 225, 853), line(250, 831, 274, 853), line(294, 854, 320, 830)], [])
    ], practice(tr("네 주름의 방향각이 같은 기준선에서 각각 14°, 14°, 14°, 83°입니다. 첫 번째 주름과 평행한 주름은 몇 개입니까?", "Four crease directions measured from the same baseline are 14°, 14°, 14°, and 83°. How many are parallel to the first?", "四条折痕相对于同一基准线的方向角分别为 14°、14°、14°、83°。有几条与第一条平行？"), 3.0, tr("같은 기준선에서 방향각이 같은 주름은 평행합니다. 14°인 주름이 세 개이므로 답은 3입니다.", "Creases with the same direction angle are parallel. Three have angle 14°, so the answer is 3.", "相对于同一基准线方向角相同的折痕互相平行。14° 的折痕有三条，所以答案是 3。"))),
    lesson(8, "geometry", "bisect-a-strip-by-central-symmetry", tr("정사각형 속 평행 띠", "A parallel strip in a square", "正方形中的平行带"), tr("띠 넓이를 구한 뒤 대칭으로 절반을 나누세요.", "Find the strip's area, then use symmetry to halve it.", "先求带状区域面积，再利用对称性取一半。"), [
      step(tr("띠의 넓이", "Area of the strip", "带状区域面积"),
        tr("직선 YQ와 SX는 평행합니다. 두 직선 사이에 있는 평행사변형의 수직인 변의 길이는 1/2이고, 수직인 너비는 1입니다. 넓이는 1/2입니다.", "Lines YQ and SX are parallel. The parallelogram's vertical side between them is 1/2, and its perpendicular width is 1. Its area is 1/2.", "直线YQ和SX平行。平行四边形在两条平行线之间的垂直边长为1/2，垂直宽度为1，所以面积为1/2。"),
        [610, 111, 680, 184], [[[619, 147], [665, 126], [665, 148], [619, 169], [619, 147]]], ["1 × 1/2 = 1/2"]),
      step(tr("색칠된 부분", "The shaded part", "阴影部分"),
        tr("대각선 PR은 정사각형의 중심을 지납니다. 중심을 기준으로 180° 회전하면 띠의 두 절반이 서로 바뀌므로 색칠된 넓이는 1/2의 절반, 즉 1/4입니다.", "Diagonal PR passes through the centre. A half-turn swaps the two halves of the strip, so the shaded area is half of 1/2: 1/4.", "对角线 PR 经过正方形中心。绕中心旋转 180° 会交换带状区域的两半，因此阴影面积是 1/2 的一半，即 1/4。"),
        [610, 111, 680, 184], [line(620, 126, 665, 169), [[634, 140], [665, 126], [665, 147], [650, 154], [634, 140]]], ["1/2 × 1/2 = 1/4"])
    ], practice(tr("한 변의 길이가 10인 정사각형이 있습니다. 변과 평행한 평행사변형 모양의 띠의 너비는 4입니다. 정사각형의 중심을 지나는 대각선이 띠를 이등분합니다. 색칠한 부분의 넓이는 얼마일까요?", "A square has side 10. A parallelogram strip parallel to its sides has width 4. A diagonal through the centre bisects the strip. What is the shaded area?", "一个边长为 10 的正方形内有一条与边平行、宽为 4 的平行四边形带。经过中心的对角线将带状区域平分。阴影面积是多少？"), 20.0, tr("띠의 넓이는 10×4=40입니다. 대각선이 이를 반으로 나누므로 색칠된 넓이는 40÷2=20입니다.", "The strip has area 10×4=40. The diagonal bisects it, so the shaded area is 40÷2=20.", "带状区域面积为 10×4=40。对角线将它平分，所以阴影面积是 40÷2=20。"))),
    lesson(9, "number", "count-extra-capacity", tr("세 명 방과 네 명 방", "Rooms for three or four", "三人房与四人房"), tr("먼저 모든 방에 세 명씩 묵는다고 할 때의 수용 인원을 계산하세요.", "First calculate the capacity if every room holds three.", "先计算全部使用三人房时的总容量。"), [
      step(tr("기본 수용 인원", "Base capacity", "基本容量"),
        tr("세 명씩 아홉 방에 들어가면 9×3=27명입니다. 30명까지는 세 자리가 더 필요합니다.", "Nine rooms of three hold 9×3=27 people, leaving 3 seats to provide for 30.", "九间三人房可住 9×3=27 人，还需增加 3 个床位才能容纳 30 人。"),
        [120, 221, 643, 275], [line(130, 237, 343, 237), line(130, 252, 527, 252)], ["9 × 3 = 27"]),
      step(tr("네 명 방의 수", "Number of four-person rooms", "四人房数量"),
        tr("4인실마다 자리가 하나씩 더 있습니다. 방 세 개를 4인실로 바꾸면 되므로 답은 3입니다.", "Each four-person room adds one seat. Upgrade three rooms, so the answer is 3.", "每间四人房比三人房多一个床位。将三间改为四人房即可，答案是 3。"),
        [121, 336, 523, 364], [rect(298, 340, 331, 358)], ["30 − 27 = 3"])
    ], practice(tr("호텔에는 방이 12개 있고, 각 방의 수용 인원은 3명 또는 4명입니다. 42명이 방을 모두 채웠습니다. 수용 인원이 4명인 방은 몇 개일까요?", "A hotel has 12 rooms, each with capacity 3 or 4. Exactly 42 people fill the rooms. How many rooms have capacity 4?", "一家酒店有12间客房，每间可住3人或4人。客房住满时共有42人。有多少间客房可住4人？"), 6, tr("방마다 3명씩 묵으면 모두 36명입니다. 추가 인원 6명은 각각 한 자리씩 더 필요하므로, 수용 인원이 4명인 방은 6개입니다.", "At 3 people per room, there are 36 people. The extra 6 people each fill one more place, so 6 rooms have capacity 4.", "如果每间房住3人，共有36人。还差6人，因此有6间房各多住1人，也就是有6间四人房。"))),
    lesson(10, "number", "rational-square-root-of-an-integer", tr("유리수의 제곱근과 자릿수 세기", "Rational square roots and digit counts", "有理数平方根与数字计数"), tr("유리수를 제곱한 값이 정수라면, 먼저 그 유리수를 찾아보세요.", "If a rational number squares to an integer, first identify the rational number.", "若有理数的平方是整数，先判断这个有理数本身。"), [
      step(tr("근은 정수여야 한다", "The root must be an integer", "平方根必须是整数"),
        tr("a=(b/c)^2가 정수이면 유리수 b/c도 정수여야 한다.", "If a=(b/c)^2 is an integer, the rational number b/c must itself be an integer.", "若 a=(b/c)^2 是整数，则有理数 b/c 本身必须是整数。"),
        [121, 376, 640, 413], [line(403, 408, 499, 408)], ["b = c, 2c, 3c", "a = 1, 4, 9"]),
      step(tr("조건에 맞는 경우의 수 세기", "Count the valid cases", "统计有效情况"),
        tr("a는 양의 한 자리 수이므로 b/c는 1, 2, 3만 가능하다. 허용되는 자리에 따라 경우의 수는 각각 9, 4, 3이므로 9+4+3=16이다.", "Since a is a positive digit, b/c can only be 1, 2, or 3. The permitted placements contribute 9, 4, and 3 cases: 9+4+3=16.", "由于 a 是正整数数字，b/c 只能是 1、2 或 3。符合条件的数字排列分别有 9、4、3 种，共 9+4+3=16 种。"),
        [120, 454, 522, 478], [rect(466, 457, 506, 475)], ["9 + 4 + 3 = 16"])
    ], practice(tr("a는 1부터 24까지의 정수이고, a=(b/c)^2이며 b/c는 양의 정수입니다. b/c가 될 수 있는 값은 몇 개일까요?", "Let a be an integer from 1 to 24 and a=(b/c)^2, where b/c is a positive integer. How many values can b/c take?", "a 是 1 到 24 之间的整数，且 a=(b/c)^2，其中 b/c 是正整数。b/c 有多少种可能值？"), 4.0, tr("b/c의 양의 정수 값은 제곱이 24 이하인 수입니다. 1², 2², 3², 4²는 24 이하이고 5²는 넘으므로 네 가지입니다.", "The positive integers whose squares are at most 24 are 1, 2, 3, and 4. There are 4.", "平方不超过 24 的正整数是 1、2、3、4，共 4 个。"))),
    lesson(11, "number", "factor-repeating-digits", tr("반복 숫자 나눗셈의 자릿수 합", "Digit sum after dividing a repeated-digit number", "重复数字除法后的数位和"), tr("두 자리 블록으로 묶으면 몫의 자릿수가 보입니다.", "Group the number into two-digit blocks to see the quotient.", "把数字按两位一组，就能看出商的结构。"), [
      step(tr("반복 수 표현", "Rewrite the repeated number", "改写重复数字"),
        tr("숫자 3을 2026번 쓴 수는 33×(1+100+100²+…+100^1012)입니다.", "The number with 2026 copies of 3 is 33×(1+100+100²+…+100^1012).", "由 2026 个 3 组成的数等于 33×(1+100+100²+…+100^1012)。"),
        [121, 485, 646, 524], [line(157, 504, 391, 504)], ["33 × (1 + 100 + … + 100¹⁰¹²)"]),
      step(tr("몫의 자릿수 합", "Digit sum of the quotient", "商的数位和"),
        tr("이를 33으로 나누면 1+100+100²+…+100^1012입니다. 몫에는 1이 1013개 있고 나머지는 0이므로 자릿수 합은 1013입니다.", "Dividing by 33 leaves 1+100+100²+…+100^1012: 1013 ones separated by zeros. Its digit sum is 1013.", "除以 33 后得到 1+100+100²+…+100^1012，即 1013 个 1，中间以 0 隔开。数位和为 1013。"),
        [120, 572, 518, 609], [rect(125, 593, 328, 608)], ["2026 ÷ 2 = 1013"])
    ], practice(tr("숫자 8을 12번 쓴 수를 88로 나눕니다. 몫의 자릿수 합은 얼마입니까?", "Divide the number made of twelve 8s by 88. What is the digit sum of the quotient?", "将由 12 个 8 组成的数除以 88。商的数位和是多少？"), 6.0, tr("여덟이 12개인 수는 88×(1+100+100²+100³+100⁴+100⁵)입니다. 몫에는 1이 여섯 개 있으므로 자릿수 합은 6입니다.", "The number equals 88×(1+100+100²+100³+100⁴+100⁵). The quotient has six 1s, so its digit sum is 6.", "这个数等于 88×(1+100+100²+100³+100⁴+100⁵)。商有六个 1，因此数位和是 6。"))),
    lesson(12, "data", "opposite-halves-of-a-line-segment", tr("서로 반대쪽을 고를 확률", "Probability of choosing opposite halves", "选到相反两半的概率"), tr("가능한 선택의 순서를 두 가지로 세세요.", "Count the two possible orders of the choices.", "把两种选择顺序都计算在内。"), [
      step(tr("독립적인 선택", "Independent choices", "独立选择"),
        tr("각 점은 독립적으로 같은 확률로 왼쪽 또는 오른쪽 절반에 놓인다. 순서쌍 LL, LR, RL, RR의 네 결과는 모두 같은 확률로 일어난다.", "Each point independently lands in the left or right half with equal probability. The four ordered outcomes LL, LR, RL and RR are equally likely.", "每个点独立地以相同概率落在左半边或右半边。四种有序情况LL、LR、RL和RR的概率相同。"),
        [120, 722, 368, 750], [line(244, 727, 244, 741), line(133, 729, 245, 729), line(246, 729, 355, 729)], []),
      step(tr("반대쪽 선택", "Opposite choices", "选择相反两边"),
        tr("서로 반대쪽을 고르는 결과는 LR과 RL 두 가지입니다. 따라서 확률은 2/4=1/2입니다.", "Opposite halves occur in LR and RL, so the probability is 2/4=1/2.", "选择相反两边的结果是 LR 和 RL，因此概率为 2/4=1/2。"),
        [121, 762, 524, 788], [rect(297, 766, 330, 783)], ["2/4 = 1/2"])
    ], practice(tr("두 사람이 각각 공정한 동전을 한 번 던집니다. 정확히 한 번 앞면이 나올 확률은 얼마입니까?", "Two people each toss a fair coin once. What is the probability of getting exactly one head?", "两人各自抛一次公平硬币。恰好出现一个正面的概率是多少？"), 0.5, tr("가능한 결과는 HH, HT, TH, TT입니다. 정확히 한 번 앞면인 결과는 HT와 TH 두 가지이므로 확률은 2/4=1/2입니다.", "The outcomes are HH, HT, TH, and TT. HT and TH have exactly one head, so the probability is 2/4=1/2.", "结果为 HH、HT、TH、TT。HT 和 TH 恰好有一个正面，因此概率是 2/4=1/2。"))),
    lesson(13, "geometry", "perpendicular-slopes-in-a-square", tr("정사각형 안의 수직선", "Perpendicular lines in a square", "正方形中的垂线"), tr("두 직선의 기울기 곱이 −1임을 이용하세요.", "Use the fact that perpendicular slopes multiply to −1.", "利用两条垂线的斜率乘积为 −1。"), [
      step(tr("변위 정리", "Set up the displacements", "列出位移"),
        tr("내려가는 선의 가로 변위는 s−4.8−7.7=s−12.5이고 세로 변위 크기는 s입니다. 올라가는 선의 가로 변위는 s, 세로 변위는 s−6.2−q입니다.", "The descending line has horizontal displacement s−4.8−7.7=s−12.5 and vertical size s. The ascending line has horizontal size s and vertical displacement s−6.2−q.", "下降直线的水平位移为 s−4.8−7.7=s−12.5，竖直位移大小为 s。上升直线的水平位移为 s，竖直位移为 s−6.2−q。"),
        [563, 803, 688, 921], [line(588, 826, 610, 826), line(634, 901, 663, 901), line(585, 878, 585, 900)], ["s − 4.8 − 7.7 = s − 12.5"]),
      step(tr("수직 조건", "Apply perpendicularity", "应用垂直条件"),
        tr("두 직선이 수직이면 기울기 곱이 −1이므로 s−6.2−q=s−12.5입니다. 따라서 q=6.3입니다.", "Perpendicular slopes multiply to −1, giving s−6.2−q=s−12.5. Hence q=6.3.", "两条直线垂直时斜率乘积为 −1，因此 s−6.2−q=s−12.5，解得 q=6.3。"),
        [564, 803, 688, 922], [line(665, 826, 665, 851), line(588, 878, 662, 850), line(606, 828, 637, 900)], ["s − 6.2 − q = s − 12.5", "q = 6.3"])
    ], practice(tr("한 변이 20인 정사각형에서 내려가는 선의 수평 변위는 20−4−9이고 수직 변위 크기는 20입니다. 올라가는 수직선의 수평 변위는 20, 수직 변위는 20−5−q입니다. 두 선이 수직일 때 q를 구하세요.", "In a square of side 20, a descending line has horizontal displacement 20−4−9 and vertical size 20. An ascending line has horizontal size 20 and vertical displacement 20−5−q. Find q if the lines are perpendicular.", "边长为 20 的正方形中，下降直线的水平位移为 20−4−9，竖直位移大小为 20。上升直线的水平位移为 20，竖直位移为 20−5−q。两条直线垂直时，求 q。"), 8.0, tr("수직 조건으로 20−5−q=20−4−9=7입니다. 따라서 15−q=7이고 q=8입니다.", "Perpendicularity gives 20−5−q=20−4−9=7. Thus 15−q=7, so q=8.", "垂直条件给出 20−5−q=20−4−9=7，因此 15−q=7，解得 q=8。"))),
    lesson(14, "number", "construct-all-large-lengths", tr("만들 수 없는 수", "A Number You Cannot Make", "无法表示的数"), tr("4와 5를 사용하는 경우를 나누어 보세요.", "Separate the cases by how many 5s are used.", "按使用多少个 5 分情况讨论。"), [
      step(tr("11을 확인하기", "Check 11", "检查 11"),
        tr("11=4a+5b라고 해 봅시다. b는 0, 1, 2만 가능합니다. 각각 남는 수는 11, 6, 1이며 어느 것도 4의 배수가 아닙니다.", "If 11=4a+5b, then b can only be 0, 1, or 2. The remainders are 11, 6, and 1, none divisible by 4.", "若 11=4a+5b，则 b 只能是 0、1 或 2。剩下的数分别是 11、6、1，都不是 4 的倍数。"),
        [120, 100, 681, 163], [line(317, 146, 470, 146)], ["11 − 5b = 11, 6, 1"]),
      step(tr("그 뒤의 수는 모두 만들기", "Make Every Later Number", "表示之后的所有数"),
        tr("12, 13, 14, 15는 각각 4+4+4, 4+4+5, 4+5+5, 5+5+5입니다. 4를 더해 가면 모든 더 큰 수도 만들 수 있습니다.", "12, 13, 14, 15 are 4+4+4, 4+4+5, 4+5+5, 5+5+5. Adding 4 reaches every larger number.", "12、13、14、15 分别是 4+4+4、4+4+5、4+5+5、5+5+5。不断加 4，就能表示所有更大的数。"),
        [122, 248, 531, 271], [rect(208, 250, 269, 270)], ["12, 13, 14, 15", "4 + 4 + 4", "4 + 4 + 5", "4 + 5 + 5", "5 + 5 + 5"])
    ], practice(tr("4와 7을 각각 몇 개든 사용해 합이 18이 되게 만들 수 있는 방법은 몇 가지인가요?", "In how many ways can you make 18 using any number of 4s and 7s?", "用任意个 4 和 7 凑成 18，有几种方法？"), 1.0, tr("7을 b개 사용하면 4a+7b=18입니다. b=0, 1, 2를 확인하면 b=2일 때만 a=1이 됩니다. 따라서 방법은 1가지입니다.", "Solve 4a+7b=18. Testing b=0, 1, 2 gives a whole-number solution only at b=2, with a=1. So there is 1 way.", "解方程 4a+7b=18。检查 b=0、1、2，只有 b=2 时 a=1 是整数解，所以有 1 种方法。"))),
    lesson(15, "geometry", "compare-areas-between-parallel-lines", tr("띠 안의 도형 넓이", "Areas in a Strip", "带状区域中的图形面积"), tr("두 평행선 사이의 거리를 1로 두세요.", "Set the distance between the parallel lines to 1.", "把两条平行线之间的距离设为 1。"), [
      { ...step(tr("기본 넓이 비교", "Compare the Basic Areas", "比较基本面积"),
        tr("간격을 1로 두자. 반원의 반지름은 1, 정사각형의 한 변의 길이는 1, 원의 반지름은 1/2이다. 넓이는 차례로 π/2, 1, π/4이며, 큰 것부터 나열한 순서이다.", "Set the gap to 1. The semicircle has radius 1, the square has side 1, and the circle has radius 1/2. Their areas are π/2, 1 and π/4, in descending order.", "把间隙的宽度设为1。半圆半径为1，正方形边长为1，圆的半径为1/2。它们的面积分别为π/2、1和π/4，依次递减。"),
        [135, 398, 471, 470], [rect(143, 402, 342, 451)], []), math: ["<mfrac><mi>π</mi><mn>2</mn></mfrac><mo>&gt;</mo><mn>1</mn><mo>&gt;</mo><mfrac><mi>π</mi><mn>4</mn></mfrac>"] },
      { ...step(tr("두 삼각형 비교", "Compare the Triangles", "比较两个三角形"),
        tr("바로 선 정삼각형의 높이는 1이므로 넓이는 1/√3이다. 이는 원의 넓이 π/4보다 작다.", "The upright equilateral triangle has altitude 1, so its area is 1/√3, less than the circle's π/4.", "直立的等边三角形高为1，面积为1/√3，小于圆的面积π/4。"),
        [136, 398, 470, 470], [[[356, 446], [380, 405], [404, 446], [356, 446]], line(380, 405, 380, 446)], ["π/4 > 1/√3"]), math: ["<mfrac><mi>π</mi><mn>4</mn></mfrac><mo>&gt;</mo><mfrac><mn>1</mn><msqrt><mn>3</mn></msqrt></mfrac>"] },
      { ...step(tr("기울어진 삼각형 비교하기", "Compare the tilted triangle.", "比较倾斜的三角形"),
        tr("기울어진 삼각형의 수직 길이는 한 변의 길이×sin75°이다. sin75°>sin60°이므로 같은 수직 길이를 만들려면 한 변의 길이가 더 짧아야 하고, 넓이도 바로 선 삼각형보다 작다. 따라서 판 위에서 S1>S3>S2>S4>S5이다.", "The tilted triangle's vertical span is side×sin75°. Since sin75°>sin60°, it needs a shorter side and has less area than the upright triangle. Thus S1>S3>S2>S4>S5 on the board.", "倾斜三角形的垂直跨度为边长×sin75°。由于sin75°>sin60°，它所需的边长比直立三角形短，面积也更小。因此板上的顺序为S1>S3>S2>S4>S5。"),
        [484, 490, 666, 521], [rect(489, 493, 644, 513)], ["S₁ > S₃ > S₂ > S₄ > S₅"]), diagram: tiltedTriangle }
    ], practice(tr("반지름이 2인 반원의 넓이가 kπ이다. 계수 k를 구하여라.", "A semicircle has radius 2 and area kπ. Find the coefficient k.", "一个半圆的半径为2，面积为kπ。求系数k。"), 2, tr("반원의 넓이는 (1/2)π×2²=2π이므로 k=2이다.", "The semicircle's area is (1/2)π×2²=2π, so k=2.", "半圆面积为(1/2)π×2²=2π，因此k=2。"))),
    lesson(16, "counting", "count-divisible-dice-products", tr("두 주사위의 점수 확률", "Probability of Both Scores", "两人都得分的概率"), tr("두 주사위 눈의 곱이 12의 배수여야 합니다.", "The product of the two die rolls must be a multiple of 12.", "两个骰子点数的乘积必须是 12 的倍数。"), [
      step(tr("조건을 곱셈으로 바꾸기", "Translate the Condition", "转化条件"),
        tr("두 주사위 눈의 곱이 4와 6 모두의 배수인 것은 최소공배수인 12의 배수인 경우와 정확히 같다.", "The dice product is divisible by both 4 and 6 exactly when it is divisible by their least common multiple, 12.", "同时掷骰子所得的乘积若能被4和6整除，就必须能被它们的最小公倍数12整除。"),
        [121, 547, 645, 617], [line(329, 578, 567, 578), line(272, 596, 535, 596)], ["12, 24, 36"]),
      { ...step(tr("유리한 경우 세기", "Count the Favorable Outcomes", "数出有利结果"),
        tr("순서 있는 경우는 (2,6), (6,2), (3,4), (4,3), (4,6), (6,4), (6,6)으로 7개입니다. 전체 36개 중 7개이므로 확률은 7/36입니다.", "The 7 ordered pairs are (2,6), (6,2), (3,4), (4,3), (4,6), (6,4), and (6,6). Thus the probability is 7/36.", "有利的有序数对共 7 个：(2,6)、(6,2)、(3,4)、(4,3)、(4,6)、(6,4)、(6,6)。所以概率是 7/36。"),
        [121, 662, 527, 699], [rect(382, 669, 421, 694)], ["7/36"]), diagram: diceGrid }
    ], practice(tr("공정한 정육면체 주사위 두 개를 던진다. 두 눈의 곱이 8의 배수인 순서쌍은 몇 개인가?", "Two fair standard dice are rolled. How many ordered outcomes have a product divisible by 8?", "掷两颗公平的标准骰子。乘积能被8整除的有序结果有多少种？"), 5, tr("해당하는 결과는 (2,4), (4,2), (4,4), (4,6), (6,4)이므로 5개이다.", "The outcomes are (2,4), (4,2), (4,4), (4,6) and (6,4), giving 5.", "符合条件的有序结果是(2,4)、(4,2)、(4,4)、(4,6)和(6,4)，共5种。"))),
    lesson(17, "geometry", "conserve-cross-sectional-area", tr("가지의 지름으로 줄기 구하기", "Find the Trunk from Branches", "由树枝直径求树干"), tr("모든 단면을 합쳐서 보존되는 양을 찾으세요.", "Look for a quantity conserved across all the cross-sections.", "找出所有横截面之间守恒的量。"), [
      step(tr("넓이의 보존", "Conservation of Area", "面积守恒"),
        tr("나무의 모든 분기에서 줄기의 단면적은 확인된 가지 단면적의 합과 같습니다. 원의 넓이는 지름의 제곱에 비례합니다.", "At each split, the trunk's cross-sectional area equals the sum of the branch areas. A circle's area is proportional to its diameter squared.", "每处分枝处，树干横截面积等于各树枝横截面积之和。圆面积与直径的平方成正比。"),
        [501, 704, 690, 887], [rect(590, 788, 600, 813), rect(571, 808, 590, 828), rect(626, 792, 637, 809), rect(586, 844, 609, 868)], []),
      step(tr("제곱합 계산", "Compute the Sum of Squares", "计算平方和"),
        tr("x²=1²+4²+8²=81이므로 양수인 줄기의 지름은 x=9입니다.", "Thus x²=1²+4²+8²=81, so the positive trunk diameter is x=9.", "因此 x²=1²+4²+8²=81，树干直径为正数 x=9。"),
        [121, 885, 523, 909], [rect(124, 891, 154, 908)], ["x² = 1² + 4² + 8²", "x = 9"])
    ], practice(tr("가지의 지름이 3, 4, 12인 나무에서 단면적이 보존된다면 줄기의 지름은 얼마인가요?", "If cross-sectional area is conserved, what is the trunk diameter when the branch diameters are 3, 4, and 12?", "若横截面积守恒，树枝直径分别为 3、4、12 时，树干直径是多少？"), 13.0, tr("x²=3²+4²+12²=9+16+144=169이므로 x=13입니다.", "Use x²=3²+4²+12²=169. The positive diameter is x=13.", "由 x²=3²+4²+12²=169，取正直径得 x=13。"))),
    lesson(18, "geometry", "orthogonal-projection-in-a-prism", tr("육각기둥의 대각선", "A Hexagonal Prism Diagonal", "六棱柱的对角线"), tr("밑면으로의 수직투영과 높이를 직각삼각형으로 보세요.", "Use the base projection and the height as perpendicular legs.", "把底面投影和高看作直角三角形的两条直角边。"), [
      step(tr("밑면에서의 투영", "Project onto the Base", "投影到底面"),
        tr("한 변이 1인 정육각형에서 두 변 건너편 꼭짓점 사이의 현은 √3입니다. 이는 길이 1인 두 변과 끼인각 120°로 구할 수 있습니다.", "In a unit regular hexagon, the chord between vertices two sides apart is √3, from two unit sides with included angle 120°.", "在边长为 1 的正六边形中，间隔两条边的顶点间弦长为 √3，可由夹角 120° 的两条单位边求得。"),
        [574, 104, 695, 197], [[[645, 143], [645, 189], [588, 166]]], ["horizontal chord = √3"]),
      step(tr("피타고라스 정리", "Apply Pythagoras", "应用勾股定理"),
        tr("기둥의 옆면이 단위 정사각형이므로 높이는 1입니다. 공간 대각선 길이는 √((√3)²+1²)=2입니다.", "The prism's square side faces give height 1. The diagonal is √((√3)²+1²)=2.", "棱柱的侧面是单位正方形，所以高为 1。空间对角线长为 √((√3)²+1²)=2。"),
        [574, 104, 695, 197], [[[588, 166], [645, 143], [645, 189], [588, 166]]], ["3 + 1 = 4", "√4 = 2"])
    ], practice(tr("기둥의 대각선의 수평 방향 길이는 √3이고 수직 방향 길이는 2이다. 대각선 길이의 제곱을 구하여라.", "A prism diagonal has horizontal projection √3 and vertical displacement 2. Find its squared length.", "一个棱柱的空间对角线在水平面的投影长度为√3，竖直位移为2。求这条对角线长度的平方。"), 7, tr("피타고라스 정리에 따라 길이의 제곱은 (√3)²+2²=3+4=7이다.", "By Pythagoras, the squared length is (√3)²+2²=3+4=7.", "由勾股定理，长度的平方为(√3)²+2²=3+4=7。"))),
    lesson(19, "counting", "multiply-signs-in-a-pyramid", tr("곱셈 표지판", "Multiplication Signs", "乘法符号"), tr("각 부호가 최종 곱에 몇 번 나타나는지 세어 보세요.", "Count how many times each sign appears in the final product.", "数一数每个符号在最终乘积中出现多少次。"), [
      { ...step(tr("계수의 패턴", "The Coefficient Pattern", "系数规律"),
        tr("아래 다섯 부호의 지수는 위로 올라가며 1, 4, 6, 4, 1이 됩니다. 이는 두 항을 반복해서 곱할 때의 이항계수입니다.", "The five bottom signs get exponents 1, 4, 6, 4, 1 at the top, the binomial coefficients from repeated pairwise multiplication.", "底部五个符号在顶端的指数依次为 1、4、6、4、1，这是反复两两相乘产生的二项式系数。"),
        [526, 272, 690, 358], [rect(534, 336, 684, 353), rect(591, 277, 626, 294)], ["1, 4, 6, 4, 1"]), diagram: signPyramid },
      step(tr("끝 부호만 남기기", "Only the End Signs Matter", "只看两端符号"),
        tr("가운데 지수들은 짝수이므로 양 끝의 부호만 중요하다. 처음 네 부호를 자유롭게 정한 뒤 마지막 부호를 첫 번째 부호와 같게 정하면 되므로 16가지이다.", "The middle exponents are even, so only the end signs matter. Choose the first four signs freely and match the last to the first: 16 choices.", "中间的指数都是偶数，因此只需考虑两端的符号。前四个符号可任意选择，再让最后一个符号与第一个相同，共有16种。"),
        [121, 435, 525, 462], [rect(210, 440, 250, 458)], ["2⁴ = 16"])
    ], practice(tr("서로 구별되는 네 자리에 + 또는 −를 하나씩 놓습니다. 네 부호의 곱이 +가 되는 배열은 몇 개 있나요?", "Place + or − in four distinct positions. How many arrangements have product +?", "在四个不同位置各放一个 + 或 −。乘积为 + 的排列有多少种？"), 8.0, tr("처음 세 자리를 2³=8가지로 정하면, 곱이 +가 되도록 마지막 부호가 하나로 정해집니다. 따라서 8가지입니다.", "Choose the first three signs in 2³=8 ways. The last sign is then fixed to make the product +, giving 8 arrangements.", "前三个符号有 2³=8 种选法。最后一个符号随之唯一确定，使乘积为 +，所以共有 8 种。"))),
    lesson(20, "number", "bound-prime-factor-counts", tr("주사위 눈과 소인수", "Dice Rolls and Prime Factors", "骰子点数与质因数"), tr("곱의 3의 지수와 2의 지수를 각각 세세요.", "Count the exponents of 3 and 2 in the product separately.", "分别计算乘积中 3 和 2 的指数。"), [
      step(tr("3의 인수 세기", "Count Factors of 3", "计算 3 的因数"),
        tr("6⁷⁰에는 3이 총 70개 있습니다. 주사위 눈 중 3이나 6만 3을 포함하므로, 정확히 70개 주사위가 3 또는 6입니다.", "6⁷⁰ has 70 factors of 3. Only 3 and 6 contribute one each, so exactly 70 dice show 3 or 6.", "6⁷⁰ 含有 70 个因数 3。只有点数 3 和 6 各含一个 3，所以恰有 70 个骰子掷出 3 或 6。"),
        [120, 487, 649, 535], [line(230, 517, 303, 517)], ["6⁷⁰ = 2⁷⁰ × 3⁷⁰"]),
      step(tr("2의 인수로 하한 찾기", "Use Factors of 2 for a Lower Bound", "用因数 2 得到下界"),
        tr("나머지 30개의 수는 모두 4 이하이므로 2의 인수는 최대 60개입니다. 곱에는 2의 인수가 70개 필요하므로 6이 적어도 10개 있어야 합니다.", "The other 30 rolls are at most 4, giving at most 60 factors of 2. The product needs 70, so at least 10 sixes are required.", "其余30次掷出的结果不是3或6，最多是4，因此最多贡献60个因子2。乘积需要70个因子2，所以至少需要10个6。"),
        [120, 488, 649, 535], [line(361, 503, 540, 503)], ["30 × 2 = 60", "70 − 60 = 10"]),
      step(tr("10개가 가능한지 확인해 봅시다.", "Check that ten is possible.", "验证10个确实可行"),
        tr("3을 60개, 6을 10개, 4를 30개 택합니다. 소인수에는 3과 2가 각각 정확히 70개씩 있으므로 10개가 가능합니다.", "Take 60 threes, 10 sixes and 30 fours. Their prime factors give exactly 70 threes and 70 twos, so 10 is attainable.", "取60个3、10个6和30个4。它们的质因数中恰有70个3和70个2，因此10个6确实可行。"),
        [121, 582, 526, 606], [rect(125, 586, 166, 606)], ["3⁶⁰ × 6¹⁰ × 4³⁰", "2⁷⁰ × 3⁷⁰"])
    ], practice(tr("70개의 6면체 주사위 눈의 곱이 정확히 2⁶⁰×3⁵⁰입니다. 이 조건을 만족할 때 6이 나온 주사위의 최소 개수는 얼마인가요?", "The product of 70 six-sided die rolls is exactly 2⁶⁰×3⁵⁰. What is the minimum number of dice showing 6?", "70 个六面骰子点数的乘积恰为 2⁶⁰×3⁵⁰。掷出 6 的骰子最少有多少个？"), 20.0, tr("3의 지수가 50이므로 3 또는 6이 나온 주사위는 50개입니다. 나머지 20개는 2, 4 중 하나입니다. 2의 지수 60을 만들려면 4가 20개 필요하고, 남은 지수 20은 6에서 오므로 6은 최소 20개입니다. 30개의 3, 20개의 4, 20개의 6으로 달성됩니다.", "The exponent of 3 forces 50 rolls to be 3 or 6, leaving 20 rolls of 2 or 4. To reach 2⁶⁰, all 20 must be 4, contributing 40; the remaining 20 factors of 2 require 20 sixes. This is attainable.", "3 的指数为 50，迫使 50 个点数为 3 或 6，其余 20 个为 2 或 4。要得到 2⁶⁰，这 20 个必须全是 4，贡献 40 个因数 2；剩余的 20 个因数 2 需要 20 个 6，且可以达到。"))),
    lesson(21, "number", "track-how-the-total-changes", tr("숫자에 연산하기", "Operating on the Numbers", "对数字进行运算"), tr("처음 합에서 바뀌는 항만 따로 세세요.", "Start with the original sum and count only the changes.", "先求原来的总和，再单独计算变化量。"), [
      step(tr("처음 합", "The Initial Sum", "初始总和"),
        tr("1부터 40까지의 합은 40×41/2=820입니다.", "The sum from 1 to 40 is 40×41/2=820.", "从 1 到 40 的和是 40×41/2=820。"),
        [120, 620, 640, 651], [line(144, 639, 269, 639)], ["1 + … + 40 = 820"]),
      step(tr("증감 합산", "Add the Changes", "合并增减量"),
        tr("7의 배수 5개에는 각각 5를 더하므로 합이 25 증가합니다. 나머지 34개 수에서는 각각 1을 빼므로 결과는 820+25−34=811입니다.", "Five multiples of 7 each gain 5, for +25. The other 34 numbers each lose 1, so the result is 820+25−34=811.", "5 个 7 的倍数各增加 5，共 +25。其余 34 个数各减 1，所以结果是 820+25−34=811。"),
        [122, 821, 532, 848], [rect(296, 824, 340, 845)], ["820 + 5 × 5 − 34 = 811"])
    ], practice(tr("1부터 30까지의 정수에서 6의 배수에는 3을 더하고 나머지 수에는 2를 뺍니다. 새 합은 얼마인가요?", "For the integers 1 to 30, add 3 to each multiple of 6 and subtract 2 from every other number. What is the new sum?", "整数1到30：每个6的倍数加3，其余每个数减2。新总和是多少？"), 430, tr("원래 합은 465입니다. 6의 배수는 5개이므로 새 합은 465+5×3−25×2=430입니다.", "The original sum is 465. There are 5 multiples of 6, so the new sum is 465+5×3−25×2=430.", "原总和为465。6的倍数有5个，所以新总和为465+5×3−25×2=430。"))),
    lesson(22, "algebra", "change-the-base-of-a-logarithm", tr("로그의 역수 더하기", "Adding Reciprocal Logarithms", "对数的倒数相加"), tr("두 로그의 밑을 곱한 수를 확인하세요.", "Look at the product of the two logarithm bases.", "观察两个对数底数的乘积。"), [
      step(tr("역수로 바꾸기", "Take Reciprocals", "取倒数"),
        tr("a=log₉9801, b=log₁₁9801입니다. 로그의 밑변환으로 1/a=log₉₈₀₁9, 1/b=log₉₈₀₁11입니다.", "With a=log₉9801 and b=log₁₁9801, change of base gives 1/a=log₉₈₀₁9 and 1/b=log₉₈₀₁11.", "设 a=log₉9801、b=log₁₁9801。由换底公式，1/a=log₉₈₀₁9，1/b=log₉₈₀₁11。"),
        [120, 853, 639, 903], [line(309, 877, 456, 877)], ["9801 = (9 × 11)²"]),
      { ...step(tr("로그를 합치기", "Combine the Logarithms", "合并对数"),
        tr("두 역수의 합은 log₉₈₀₁(9×11)=log₉₈₀₁99입니다. 9801=99²이므로 이 값은 1/2입니다.", "Their sum is log₉₈₀₁(9·11)=log₉₈₀₁99. Since 9801=99², the sum is 1/2.", "两倒数之和为 log₉₈₀₁(9×11)=log₉₈₀₁99。因为 9801=99²，所以结果是 1/2。"),
        [121, 899, 525, 930], [rect(125, 904, 165, 926)], ["1/a + 1/b = 1/2"]), math: ["<mfrac><mn>1</mn><mi>a</mi></mfrac><mo>+</mo><mfrac><mn>1</mn><mi>b</mi></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac>"] }
    ], practice(tr("a=log₃144, b=log₄144입니다. 1/a+1/b를 기약분수로 나타냈을 때 분모는 얼마인가요?", "Let a=log₃144 and b=log₄144. What is the denominator when 1/a+1/b is written as a reduced fraction?", "设 a=log₃144、b=log₄144。将 1/a+1/b 写成最简分数时，分母是多少？"), 2.0, tr("1/a+1/b=log₁₄₄3+log₁₄₄4=log₁₄₄12입니다. 144=12²이므로 값은 1/2이고 분모는 2입니다.", "1/a+1/b=log₁₄₄3+log₁₄₄4=log₁₄₄12. Since 144=12², this is 1/2, whose denominator is 2.", "1/a+1/b=log₁₄₄3+log₁₄₄4=log₁₄₄12。因 144=12²，结果为 1/2，分母是 2。"))),
    lesson(23, "geometry", "cover-a-grid-with-straight-cuts", tr("직선으로 자르는 최소 횟수", "Minimum number of straight cuts", "最少直线切割次数"), tr("한 직선이 최대 몇 칸의 내부를 지나는지 세어 보세요.", "First count the greatest number of cell interiors one straight line can cross.", "先数一条直线最多能穿过多少个格子的内部。"), [
      step(tr("한 직선의 한계", "The limit for one line", "一条直线的上限"),
        tr("직선 하나는 최대 7개의 칸을 지난다. 한 칸에서 시작해 각 방향의 내부 격자선을 최대 3개씩 가로지르기 때문이다. 따라서 직선 두 개는 최대 14개의 칸을 지난다.", "A straight cut passes through at most 7 cells: it starts in one cell, then crosses at most 3 internal grid lines in each direction. So two cuts reach at most 14 cells.", "一条直线最多经过7个格子：它从一个格子开始，在每个方向上最多穿过3条内部网格线。因此两条直线最多经过14个格子。"),
        [551, 94, 660, 201], [rect(557, 101, 654, 196)], ["2 × 7 = 14 < 16"]),
      step(tr("세 직선으로 모두 덮기", "Cover all cells with three lines", "用三条直线覆盖全部方格"),
        tr("그림의 세 직선은 16개 칸의 내부를 모두 지나므로 세 번이면 충분해요. 앞에서 두 직선은 최대 14칸만 지날 수 있음을 확인했어요. 따라서 최소는 3회예요.", "The three drawn lines cross the interiors of all 16 cells, so three cuts suffice. The lower bound above rules out two; therefore the minimum is three.", "图中的三条直线都穿过方格内部，合起来经过全部16格，所以三刀可行。前面已证明两刀最多经过14格，因此最少是三刀。"),
        [551, 94, 660, 201], [[[654, 113], [598, 196]], [[612, 101], [563, 196]], [[558, 113], [654, 176]]], ["3"])
    ], practice(tr("5×5 격자에서 하나의 직선이 최대 몇 개의 칸 내부를 지날 수 있나요?", "In a 5×5 grid, how many cell interiors can one straight line cross at most?", "在5×5方格中，一条直线最多能穿过多少个小格的内部？"), 9, tr("5×5 단위 격자에서 왼쪽 위 꼭짓점을 (0,0)으로 두고 한 칸 너비를 1로 놓아요. 왼쪽 위 칸 안의 (0.2, 0.1)에서 오른쪽 아래 칸 안의 (4.8, 4.5)까지 선분을 그리면, 안쪽 세로선 네 개와 가로선 네 개를 서로 다른 점에서 지나 9개 칸의 내부를 지나요. 한 직선은 내부선을 각각 최대 네 개씩 지날 수 있어 최대 4+4+1=9개예요.", "Measure in cell-width units, with the grid's upper-left corner at (0,0). A segment from (0.2, 0.1) inside the top-left cell to (4.8, 4.5) inside the bottom-right cell crosses the four interior vertical and four interior horizontal lines at eight distinct points, so it passes through 9 cell interiors. A line can cross at most four interior lines in each direction, giving the upper bound 4+4+1=9.", "以网格左上角为(0,0)，每格边长为1个单位。从左上格内的(0.2,0.1)到右下格内的(4.8,4.5)画一条线段，它会在八个不同的点穿过四条内部竖线和四条内部横线，因此经过9个方格内部。一条直线在两个方向上各最多穿过四条内部线，所以最多经过4+4+1=9格。"))),
    lesson(24, "algebra", "compare-sums-of-consecutive-integers", tr("두 집단의 평균", "Averages of two groups", "两组数的平均数"), tr("가장 작은 정수를 n으로 나타내 보세요.", "Represent the integers using the smallest one, n.", "先用最小的整数n表示这组连续整数。"), [
      step(tr("두 평균을 나타내기", "Write the two averages", "写出两组平均数"),
        tr("처음 15개 정수의 평균은 n+7이고, 그다음 9개 정수의 평균은 n+19입니다.", "The first 15 integers average n+7; the next 9 average n+19.", "最初15个整数的平均数是n+7；接下来的9个是n+19。"),
        [120, 263, 647, 308], [line(205, 287, 555, 287)], ["15(n + 7) = 9(n + 19)"]),
      step(tr("두 합을 같게 놓기", "Equate the sums", "令两组总和相等"),
        tr("두 합이 같으므로 15(n+7)=9(n+19)이다. 정리하면 6n=66이므로 n=11이다.", "The two sums are equal, so 15(n+7)=9(n+19). Rearranging gives 6n=66, so n=11.", "两个和相等，因此15(n+7)=9(n+19)。整理得6n=66，所以n=11。"),
        [121, 347, 528, 374], [rect(212, 349, 250, 370)], ["6n = 66", "n = 11"])
    ], practice(tr("연속한 양의 정수 7개의 합은 그 다음 연속한 정수 5개의 합과 같다. 첫 번째 수를 구하시오.", "The sum of 7 consecutive positive integers equals the sum of the next 5 consecutive integers. Find the first integer.", "连续7个正整数的和等于接下来的5个连续整数的和。求第一个整数。"), 12, tr("첫 번째 수를 n이라 하면 두 묶음의 평균은 각각 n+3과 n+9이다. 따라서 7(n+3)=5(n+9)이고, 이를 풀면 n=12이다.", "Let the first integer be n. The groups have means n+3 and n+9, so 7(n+3)=5(n+9). Solving gives n=12.", "设第一个整数为n。两组数的平均数分别是n+3和n+9，因此7(n+3)=5(n+9)。解得n=12。"))),
    lesson(25, "geometry", "use-line-intersections-and-triangle-areas", tr("넓이의 비에 좌표 활용하기", "Use coordinates for area ratios", "用坐标求面积比"), tr("같은 비율로 크기를 바꾸어도 넓이의 비는 변하지 않습니다.", "A shared scale change preserves area ratios.", "整体按同一比例缩放不会改变面积比。"), [
      step(tr("교점을 구하시오", "Find the intersections", "求交点"),
        tr("밑변과 높이를 각각 1로 맞추어 축척을 정하자. 세로 방향의 축척은 두 도형의 넓이를 같은 비율로 바꾸므로 넓이의 비는 그대로 유지된다.", "Scale the base and height to 1. The vertical scaling changes both areas by the same factor, so their ratio stays the same.", "把底边和高都按比例缩放为1。纵向缩放会使两个面积乘以相同的因数，因此它们的面积比不变。"),
        [431, 409, 678, 513], [line(444, 495, 662, 495), line(482, 426, 482, 495)], ["A = (0, 0)", "B = (1, 0)", "D = (2, 0)"]),
      step(tr("삼각형의 넓이를 비교하시오", "Compare the triangle areas", "比较三角形面积"),
        tr("직선의 교점을 구하면 H=AE∩CB=(3/4,1/2), I=AG∩CB=(5/6,1/3), J=AG∩ED=(5/3,2/3)이다.", "Solve the line intersections to get H=AE∩CB=(3/4,1/2), I=AG∩CB=(5/6,1/3), and J=AG∩ED=(5/3,2/3).", "求直线交点，得到H=AE∩CB=(3/4,1/2)，I=AG∩CB=(5/6,1/3)，J=AG∩ED=(5/3,2/3)。"),
        [431, 409, 678, 513], [[[482, 426], [518, 496]], [[554, 426], [590, 496]], line(444, 496, 626, 426)], []),
      step(tr("넓이를 비교하시오.", "Compare the areas.", "比较面积。"),
        tr("각 삼각형의 두 변 벡터로 만든 행렬식의 절댓값을 반으로 나누면, 축척된 좌표에서 넓이는 각각 1/12과 1/3이다. 따라서 넓이의 비는 1:4이다.", "Half the absolute determinant of each triangle’s two side vectors gives areas of 1/12 and 1/3 in the scaled coordinates. Their ratio is 1:4.", "将每个三角形两条边对应的向量行列式的绝对值除以2，可得缩放坐标下的面积分别为1/12和1/3。因此面积比为1:4。"),
        [431, 409, 678, 513], [[[444, 496], [500, 462], [503, 473], [444, 496]], [[590, 496], [568, 448], [626, 426], [590, 496]]], ["S₁ = 1/12", "S₂ = 1/3", "S₁ : S₂ = 1 : 4"])
    ], practice(tr("서로 닮은 두 삼각형의 대응하는 변의 길이의 비가 3:6입니다. 큰 삼각형의 넓이는 작은 삼각형 넓이의 몇 배인가요?", "Two similar triangles have corresponding side lengths in the ratio 3:6. How many times the smaller triangle's area is the larger's?", "两个相似三角形的对应边长之比为3:6。大三角形的面积是小三角形的多少倍？"), 4, tr("닮은 도형의 넓이의 비는 변의 비의 제곱입니다. 따라서 (6/3)²=4입니다.", "Similar figures have area ratio equal to the square of the side ratio: (6/3)²=4.", "相似图形的面积比等于对应边长比的平方：(6/3)²=4。"))),
    lesson(26, "algebra", "periodic-and-antisymmetric-functions", tr("주기성과 홀대칭", "Period and odd symmetry", "周期与奇对称"), tr("먼저 각 입력값을 계산하기 편한 값으로 바꾸세요.", "First shift each input to a convenient value.", "先把自变量移到方便的位置。"), [
      step(tr("주기성과 대칭성 이용하기", "Use period and symmetry", "利用周期与对称性"),
        tr("주기가 10이므로 f(7)=f(27)=9이고 f(9)=f(−1)이다. 6−(−1)=7이므로 f(−1)=−f(7)=−9이다.", "The period is 10, so f(7)=f(27)=9 and f(9)=f(−1). Since 6−(−1)=7, f(−1)=−f(7)=−9.", "周期为10，因此f(7)=f(27)=9，且f(9)=f(−1)。因为6−(−1)=7，所以f(−1)=−f(7)=−9。"),
        [122, 581, 660, 633], [line(322, 614, 433, 614), line(129, 630, 274, 630)], ["f(7) = 9", "f(9) = f(−1) = −9"]),
      step(tr("나머지 항의 값 구하기", "Evaluate the remaining term", "求出另一项"),
        tr("f(13)=f(3)이고 6−3=3이므로 f(3)=−f(3)=0이다. 합은 −9이다.", "f(13)=f(3), and since 6−3=3, f(3)=−f(3)=0. The sum is −9.", "f(13)=f(3)，且6−3=3，所以f(3)=−f(3)=0。和为−9。"),
        [122, 685, 527, 709], [rect(209, 686, 251, 705)], ["f(3) = −f(3) = 0", "f(9) + f(13) = −9"])
    ], practice(tr("함수 f는 주기가 8이고 홀함수이다: f(−x)=−f(x). f(5)=4일 때, f(13)+f(3)을 구하시오.", "Function f has period 8 and is odd: f(−x)=−f(x). If f(5)=4, find f(13)+f(3).", "函数f的周期为8，且满足奇对称f(−x)=−f(x)。若f(5)=4，求f(13)+f(3)。"), 0, tr("f(13)=f(5)=4이다. 또 f(−3)=f(5)=4이므로 f(3)=−4이다. 두 값의 합은 0이다.", "f(13)=f(5)=4. Also f(−3)=f(5)=4, so f(3)=−4. Their sum is 0.", "f(13)=f(5)=4。又f(−3)=f(5)=4，所以f(3)=−4。两项相加得0。"))),
    lesson(27, "counting", "count-noncoplanar-point-sets", tr("정육면체 모서리 위의 점", "Points on cube edges", "立方体棱上的点"), tr("한 평면 위에 있지 않은 점의 선택을 세어 보세요.", "Count the non-coplanar selections.", "先数出不共面的选法。"), [
      step(tr("세 모서리에서 점 고르기", "Choose points on three edges", "在三条棱上选点"),
        tr("정육면체의 한 꼭짓점에서 만나는 세 모서리에 점이 각각 4개, 3개, 2개 있다. 한 평면 위에 있지 않게 고르려면 세 모서리에서 모두 점을 고르고, 정확히 한 모서리에서 점을 2개 골라야 한다.", "The three edges from one cube corner have 4, 3, and 2 points. A non-coplanar choice uses all three edges, with two points on exactly one edge.", "从立方体同一顶点出发的三条棱上分别有4、3、2个点。不共面的选法要用到三条棱，并且恰有一条棱选两个点。"),
        [552, 740, 668, 850], [line(561, 841, 633, 841), line(633, 841, 633, 765), line(633, 841, 658, 820)], ["4, 3, 2"]),
      step(tr("경우를 모두 더하기", "Add the cases", "分类相加"),
        tr("한 변에서 점 두 개를 고르고 나머지 각 변에서 점 하나씩 고른다. 두 점을 고르는 변을 정하는 세 가지 경우의 기여량은 36, 24, 12이므로 합은 72이다.", "Choose two points on one edge and one point on each of the other edges. The three choices for the doubled edge contribute 36, 24, and 12, for a total of 72.", "在一条边上选两个点，并在其余每条边上各选一个点。选择哪条边取两个点共有三种情况，贡献分别为36、24和12，总和为72。"),
        [121, 866, 532, 891], [rect(468, 870, 510, 890)], ["36 + 24 + 12 = 72"])
    ], practice(tr("한 정육면체의 같은 꼭짓점에서 만나는 세 모서리에 각각 점이 3개, 2개, 2개 있다. 각 모서리에서 적어도 하나씩 사용하여 점 4개를 고르는 방법 중, 한 평면 위에 있지 않은 경우는 몇 가지인가요?", "Three edges from the same cube corner contain 3, 2, and 2 points. How many non-coplanar ways are there to choose four points, using every edge?", "从立方体同一顶点出发的三条棱上分别有3、2、2个点。选四点且每条棱至少选一点，有多少种不共面的选法？"), 24, tr("정확히 한 모서리에서 점을 2개 고른다: C(3,2)×2×2 + 3×C(2,2)×2 + 3×2×C(2,2)=24이다.", "Exactly one edge supplies two points: C(3,2)×2×2 + 3×C(2,2)×2 + 3×2×C(2,2)=24.", "恰有一条棱选两个点：C(3,2)×2×2 + 3×C(2,2)×2 + 3×2×C(2,2)=24。"))),
    lesson(28, "number", "pair-an-alternating-sum-of-integer-square-roots", tr("제곱근의 정수 부분", "Floors of square roots", "平方根的下取整"), tr("각 항의 쌍을 살펴보세요.", "Examine each pair of terms.", "把每一对项放在一起观察。"), [
      step(tr("차가 −1이 되는 경우 찾기", "Find when the difference is −1", "找出差为−1的情形"),
        tr("각 항은 ⌊√(2k−1)⌋−⌊√(2k)⌋이다. 2k가 제곱수일 때 정확히 −1이고, 그 외에는 0이다.", "Each pair is ⌊√(2k−1)⌋−⌊√(2k)⌋. It is −1 exactly when 2k is a square; otherwise it is 0.", "每对是⌊√(2k−1)⌋−⌊√(2k)⌋。当2k是完全平方数时差为−1，否则为0。"),
        [122, 97, 658, 171], [line(290, 132, 515, 132)], ["[a₁ − a₂] + … + [a₂₀₂₅ − a₂₀₂₆]"]),
      step(tr("제곱수의 개수 세기", "Count the squares", "数出完全平方数"),
        tr("2026 이하의 짝수 제곱은 2², 4², …, 44²이다. 모두 22개이며, 짝수 제곱마다 각 쌍이 −1을 더하므로 합은 −22이다.", "The even squares up to 2026 are 2², 4², …, 44². There are 22, and each pair contributes −1 at an even square, so the sum is −22.", "不超过2026的偶数平方为2²、4²、……、44²，共22个。每个偶数平方处的一对数贡献−1，因此总和为−22。"),
        [122, 185, 527, 210], [rect(468, 187, 510, 206)], ["2, 4, …, 44", "44 ÷ 2 = 22", "−22"])
    ], practice(tr("k=1부터 18까지 ⌊√(2k−1)⌋−⌊√(2k)⌋의 합을 구하여라.", "Find the sum from k=1 to 18 of ⌊√(2k−1)⌋−⌊√(2k)⌋.", "求k从1到18的和：⌊√(2k−1)⌋−⌊√(2k)⌋。"), -3, tr("각 항은 2k가 제곱수일 때만 −1이다. 범위 안의 짝수 제곱수는 4, 16, 36으로 세 개이므로 합은 −3이다.", "A term is −1 only when 2k is a square. The even squares in range are 4, 16, 36: three terms, so the sum is −3.", "只有2k是完全平方数时该项才为−1。范围内的偶数平方有4、16、36，共3项，所以总和为−3。"))),
    lesson(29, "counting", "force-grid-switches-in-order", tr("2×2 스위치의 순서 정하기", "Order the 2×2 switches", "安排2×2开关顺序"), tr("각 왼쪽 위 칸에서 스위치를 누를 수 있다.", "Each top-left cell can force a switch.", "每个左上角方格都能决定是否按开关。"), [
      { ...step(tr("왼쪽 위에서 시작하기", "Start at the top left", "从左上角开始"),
        tr("같은 2×2 블록을 두 번 뒤집으면 원래대로 돌아온다. 가능한 왼쪽 위 칸을 행별로 훑어 보자. 어떤 칸이 어두우면 그 칸을 뒤집는 동작은 반드시 필요하다. 이후에 하는 동작으로는 그 칸에 영향을 줄 수 없기 때문이다.", "Flipping the same 2×2 block twice cancels out. Scan possible upper-left corners row by row. If a cell is dark, its flip is forced because later blocks cannot affect it.", "同一个2×2方块翻转两次会恢复原状。按行检查可能的左上角位置。如果某个格子是暗的，就必须翻转包含它的方块，因为之后的方块无法再影响它。"),
        [575, 243, 677, 340], [rect(583, 251, 627, 294)], []), diagram: switchGrid },
      { ...step(tr("강제로 누르는 여섯 번의 조작 기록하기", "Record the six forced presses", "记录被迫按下的六次"),
        tr("표시된 여섯 번의 뒤집기로 모든 칸이 밝아진다. 훑어 보는 과정에서 각 동작이 필요하다고 확인했으므로, 최소 횟수는 6회이다.", "The six marked flips leave every cell light. The scan shows that each flip is necessary, so six is the minimum.", "标出的六次翻转能使所有格子变亮。逐行检查可知每次翻转都不可少，因此最少需要六次。"),
        [122, 384, 526, 424], [rect(212, 387, 263, 407)], ["6"]), diagram: switchResult }
    ], practice(tr("4×4 판에는 어두운 칸이 8개 있으며, 왼쪽 위와 오른쪽 아래 모서리에 서로 겹치지 않는 2×2 블록을 이룬다. 나머지 칸은 모두 밝다. 한 번의 동작으로 2×2 블록 하나를 뒤집을 수 있다. 모든 칸을 밝게 만드는 최소 동작 횟수를 구하시오.", "An 4×4 board has eight dark cells, forming two disjoint 2×2 blocks in the upper-left and lower-right corners. All other cells are light. A move flips one 2×2 block. Find the minimum number of moves needed to make every cell light.", "一个4×4棋盘上有8个暗格，分别组成左上角和右下角两个互不重叠的2×2方块。其余格子都是亮的。每次操作可以翻转一个2×2方块。求使所有格子变亮所需的最少操作次数。"), 2, tr("한 번의 동작으로는 네 칸만 바꿀 수 있으므로, 어두운 칸 여덟 개를 모두 밝게 만들려면 최소 두 번이 필요하다. 두 2×2 블록을 각각 뒤집으면 모두 밝아지므로 최소 횟수는 2회이다.", "One move can change only four cells, so at least two moves are needed to change all eight dark cells. Flipping each 2×2 block once makes every cell light, so the minimum is 2.", "一次操作只能改变4个格子，因此要改变8个暗格至少需要两次操作。分别翻转两个2×2方块各一次，就能使所有格子变亮，所以最少需要2次。"))),
    lesson(30, "algebra", "apply-an-inverse-function-definition", tr("삼각근 정의의 적용", "Using the triangular-root definition", "应用三角根的定义"), tr("정의에 대입한 뒤, 양의 실수에서 그 값에 대응하는 삼각근이 하나뿐임을 확인하세요.", "Substitute into the definition, then use uniqueness for positive real inputs.", "先代入定义，再利用正实数范围内三角根的唯一性。"), [
      {
        ...step(tr("삼각근의 정의", "Definition of the triangular root", "三角根的定义"),
          tr("이 문제에서는 아래 식을 만족하는 양의 실수 s를 x의 삼각근이라고 해요.", "The triangular root of x is the positive real number s that satisfies the equation below.", "本题把满足下列等式的正实数s称为x的三角根。"),
          [122, 439, 640, 484], [line(549, 457, 636, 457)], []),
        math: [
          "<mi>s</mi><mo>&gt;</mo><mn>0</mn>",
          "<mi>x</mi><mo>=</mo><mfrac><mrow><mi>s</mi><mo>(</mo><mi>s</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac>"
        ]
      },
      {
        ...step(tr("대입하고 유일성을 확인해요", "Substitute and use uniqueness", "代入并利用唯一性"),
          tr("대입해 정리하면 첫째 식이 돼요. 이를 정의의 꼴로 다시 쓰면 둘째 식이에요. s>0이므로 2s도 양수예요. 정의식의 값은 양의 실수 입력이 커질수록 엄격히 커지므로, 그 값을 만드는 양의 삼각근은 하나뿐이에요. 따라서 4x−s의 삼각근은 2s예요.", "Substitution gives the first line, and rewriting it in the defining form gives the second. Since s>0, 2s is positive. The defining value strictly increases as its positive real input increases, so it has only one positive triangular root. Therefore the triangular root of 4x−s is 2s.", "代入并整理得到第一行，再改写成定义的形式得到第二行。因为s>0，所以2s也为正。定义式的值随正实数输入严格递增，因此对应的正三角根只有一个。所以4x−s的三角根是2s。"),
          [122, 553, 566, 585], [rect(124, 560, 181, 581)], []),
        math: [
          "<mn>4</mn><mi>x</mi><mo>−</mo><mi>s</mi><mo>=</mo><mn>2</mn><mi>s</mi><mo>(</mo><mi>s</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>−</mo><mi>s</mi><mo>=</mo><mn>2</mn><msup><mi>s</mi><mn>2</mn></msup><mo>+</mo><mi>s</mi>",
          "<mn>4</mn><mi>x</mi><mo>−</mo><mi>s</mi><mo>=</mo><mfrac><mrow><mo>(</mo><mn>2</mn><mi>s</mi><mo>)</mo><mo>(</mo><mn>2</mn><mi>s</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac>"
        ]
      }
    ], practice(tr("양의 정수 s에 대하여 x=21이고, x는 s와 바로 다음 수를 곱한 뒤 2로 나눈 값입니다. 4x−s의 삼각근은 얼마인가요?", "Let s be a positive integer. Suppose x=21 and x is the product of s and the next integer, divided by 2. What is the triangular root of 4x−s?", "设s为正整数，x=21，且x等于s与紧接着的下一个整数相乘后再除以2。4x−s的三角根是多少？"), 12, tr("21=6×7÷2이므로 s=6이에요. 4x−s의 삼각근은 2s=12예요.", "Since 21=6×7÷2, s=6. The triangular root of 4x−s is 2s=12.", "因为21=6×7÷2，所以s=6。4x−s的三角根是2s=12。")))
  ];
});
