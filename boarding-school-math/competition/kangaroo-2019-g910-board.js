(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2019Grade910 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // The choices for question 30 continue on page 8. The stem starts on page 7.
  const pageEnds = [6, 10, 14, 19, 23, 26, 30];
  const answers = "DBECBBCBABCCEBDBAADEBEBDCCDBAC";
  const questionFrames = [
    [76, 152, 657, 197], [76, 202, 657, 339], [76, 345, 657, 507], [76, 522, 657, 612],
    [76, 634, 657, 797], [76, 801, 657, 909], [76, 120, 657, 227], [76, 248, 657, 498],
    [76, 525, 657, 675], [76, 695, 657, 917], [76, 156, 657, 276], [76, 300, 657, 402],
    [76, 425, 657, 627], [76, 638, 657, 914], [76, 135, 657, 272], [76, 275, 657, 453],
    [76, 472, 657, 549], [76, 566, 657, 707], [76, 710, 657, 872], [76, 135, 657, 350],
    [76, 398, 657, 505], [76, 511, 657, 655], [76, 671, 657, 860], [76, 135, 657, 215],
    [76, 231, 657, 619], [76, 625, 657, 784], [76, 135, 657, 308], [76, 327, 657, 465],
    [76, 467, 657, 775], [76, 793, 657, 890]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 709, 841.92 / 1002]
  });

  const vertexLabel = (x, y, text) => ["text", { x, y }, text];
  const squareAndTriangle = {
    viewBox: [0, 0, 125, 101],
    label: tr("대각선 AC의 수직이등분선 위에 있는 E, B, D", "Points E, B and D lie on the perpendicular bisector of AC", "点E、B、D都在AC的垂直平分线上"),
    shapes: [
      ["rect", { x: 41, y: 34, width: 48, height: 48 }],
      ["path", { d: "M41 82 L23.43 16.43 L89 34", class: "blue" }],
      ["path", { d: "M41 82 L89 34", class: "guide" }],
      ["path", { d: "M23.43 16.43 L89 82", class: "warm" }],
      vertexLabel(30, 93, "A"), vertexLabel(31, 33, "B"),
      vertexLabel(94, 37, "C"), vertexLabel(94, 90, "D"), vertexLabel(11, 15, "E")
    ]
  };

  const tilingColours = { A: "#f2dba5", B: "#b7d8e9", C: "#cbe6c2", D: "#dfcde8" };
  const twoTilings = {
    viewBox: [0, 0, 212, 106],
    label: tr("같은 모양을 덮는 두 가지 배치", "The two tilings of the same shape", "同一图形的两种铺法"),
    shapes: [
      ...["..AA|BBCA|BCCD|..DD", "..AA|BCCA|BBCD|..DD"].flatMap((board, side) =>
        board.split("|").flatMap((row, y) => Array.from(row, (tile, x) => tile === "." ? null :
          ["rect", { x: 6 + side * 107 + x * 21, y: 8 + y * 21, width: 21, height: 21,
            style: "fill:" + tilingColours[tile] + ";stroke:#526478" }]).filter(Boolean)))
    ]
  };

  const cornerPlane = {
    viewBox: [0, 0, 168, 112],
    label: tr("정육면체의 한 꼭짓점에 이웃한 세 꼭짓점을 지나는 평면", "A plane through the three neighbours of one cube vertex", "经过正方体某顶点的三个相邻顶点的平面"),
    shapes: [
      ["path", { d: "M35 45 H98 V101 H35 Z M35 45 L62 21 H125 L98 45 M98 101 L125 77 V21" }],
      ["path", { d: "M35 101 L62 77 H125 M62 21 V77", class: "guide" }],
      ["path", { d: "M35 101 L98 45 L62 21 Z", class: "blue" }],
      ["circle", { cx: 35, cy: 45, r: 2.7, class: "warm" }]
    ]
  };

  const squareDivisibility = {
    viewBox: [0, 0, 152, 98],
    label: tr("둘레를 따라 2, 12, 3, 18을 배치한 정사각형", "A square labelled 2, 12, 3 and 18 around the sides", "沿正方形四个顶点依次写2、12、3、18"),
    shapes: [
      ["rect", { x: 49, y: 22, width: 52, height: 52 }],
      ["path", { d: "M49 22 L101 74 M101 22 L49 74", class: "guide" }],
      vertexLabel(35, 20, "2"), vertexLabel(106, 20, "12"),
      vertexLabel(106, 85, "3"), vertexLabel(30, 85, "18")
    ]
  };

  const meanBalance = (revealed) => ({
    viewBox: [0, 0, 180, 76],
    label: revealed
      ? tr("2019에서 1021과 3017까지의 거리는 각각 998", "1021 and 3017 are both 998 from 2019", "1021 和 3017 到 2019 的距离都是 998")
      : tr("1021과 구하는 수의 중점은 2019", "2019 is halfway between 1021 and the unknown number", "2019 是 1021 和未知数的中点"),
    shapes: [
      ["path", { d: "M18 42H160", class: "guide" }],
      ["circle", { cx: 35, cy: 42, r: 3 }], ["circle", { cx: 91, cy: 42, r: 3, class: "blue" }], ["circle", { cx: 147, cy: 42, r: 3, class: "blue" }],
      ["path", { d: "M35 26V18H147V26 M91 18V26", class: "blue", style: "fill:none" }],
      vertexLabel(24, 66, "1021"), vertexLabel(80, 66, "2019"), vertexLabel(revealed ? 136 : 144, 66, revealed ? "3017" : "?"),
      vertexLabel(49, 14, "998"), vertexLabel(105, 14, "998")
    ]
  });
  const ageJumps = {
    viewBox: [0, 0, 180, 72],
    label: tr("나이 합이 88에서 100까지 4씩 세 번 늘어요", "The total rises from 88 to 100 in three jumps of 4", "年龄总和从88到100，每次增加4，共三次"),
    shapes: [
      ["path", { d: "M20 43H160", class: "guide" }],
      ...[20, 66, 112, 158].map((x, i) => ["circle", { cx: x, cy: 43, r: 3, class: i ? "blue" : "" }]),
      ["path", { d: "M20 27V19H158V27 M66 19V27 M112 19V27", class: "blue", style: "fill:none" }],
      vertexLabel(11, 64, "88"), vertexLabel(54, 64, "92"), vertexLabel(99, 64, "96"), vertexLabel(143, 64, "100"),
      vertexLabel(37, 15, "+4"), vertexLabel(83, 15, "+4"), vertexLabel(129, 15, "+4")
    ]
  };

  return [
    lesson(1, "number", "order-of-operations-multiplication-before-addition", tr("곱셈 뒤에 덧셈하기", "Multiply before adding", "先乘后加"), tr("곱셈을 먼저 하고 남은 수를 더해요.", "Multiply first, then add the remaining numbers.", "先做乘法，再加其余的数。"), [
      step(tr("곱셈부터 하기", "Multiply first", "先做乘法"),
        tr("먼저 20과 19를 곱해요.", "First multiply 20 by 19.", "先把20乘以19。"),
        [79, 152, 243, 176], [line(107, 174, 157, 174)], ["20 × 19 = 380"]),
      step(tr("나머지 더하기", "Add the rest", "加上其余的数"),
        tr("곱을 구한 뒤 20과 19를 더해요.", "Add 20 and 19 to the product.", "把20和19加到乘积上。"),
        [79, 151, 470, 197], [line(159, 173, 224, 173), rect(350, 177, 405, 196)], ["380 + 20 + 19 = 419"])
    ], practice(tr("21×18+21+18을 계산하세요.", "Evaluate 21×18+21+18.", "计算21×18+21+18。"), 417, tr("21×18=378, 21+18=39, 합은 417이에요.", "21×18=378, 21+18=39, so the total is 417.", "21×18=378，21+18=39，所以总和是417。"))),
    lesson(2, "number", "repeated-duration-time-conversion", tr("반복 시간과 시간 단위 바꾸기", "Repeated time and unit conversion", "重复计时与单位换算"), tr("한 번의 시간을 초로 바꾼 뒤 횟수를 곱해요.", "Convert one round to seconds, then multiply by the number of rounds.", "先把一轮换算成秒，再乘以轮数。"), [
      step(tr("한 번의 시간 바꾸기", "Convert one round", "换算一轮时间"),
        tr("1분 11초는 71초예요. 6번의 시간을 구해요.", "One minute 11 seconds is 71 seconds. Find the time for 6 rounds.", "1分11秒是71秒。计算6轮所需的时间。"),
        [79, 203, 643, 251], [line(323, 223, 559, 223), line(179, 238, 282, 238)], ["60 + 11 = 71", "71 × 6 = 426"]),
      step(tr("분과 초로 나타내기", "Write in minutes and seconds", "换算成分和秒"),
        tr("426초에서 완전한 분과 남은 초를 구해요.", "Convert 426 seconds into whole minutes and remaining seconds.", "把426秒换算成整分钟和剩余秒数。"),
        [79, 278, 409, 309], [rect(239, 286, 390, 306)], ["426 = 7 × 60 + 6"])
    ], practice(tr("한 바퀴에 48초 걸려요. 7바퀴는 몇 초인가요?", "Each round takes 48 seconds. How many seconds do 7 rounds take?", "每轮用时48秒。7轮共多少秒？"), 336, tr("48×7=336초예요.", "48×7=336 seconds.", "48×7=336秒。"))),
    lesson(3, "geometry", "mirror-reflection-of-letter-order-and-shape", tr("거울에 비친 글자", "Letters in a mirror", "镜中的字母"), tr("거울상은 글자 순서와 각 글자 모양을 뒤집어요.", "A mirror reverses the letter order and reflects each letter shape.", "镜像会颠倒字母顺序，并反转每个字形。"), [
      step(tr("순서를 거꾸로 읽기", "Reverse the order", "倒过来读字母顺序"),
        tr("세로 거울은 좌우 순서를 뒤집으므로, 판에는 왼쪽부터 E, V, A, H, S를 놓아야 합니다. E와 S의 방향은 다음에 살펴봅니다.", "A vertical mirror reverses the left-to-right order, so the board must show E, V, A, H, S from left to right. We’ll discuss the orientations of E and S next.", "竖直镜面会颠倒左右顺序，因此板上从左到右应为 E、V、A、H、S。接下来再讨论 E 和 S 的朝向。"),
        [79, 427, 421, 500], [line(318, 496, 410, 496)], ["E V A H S"]),
      step(tr("글자 모양 확인하기", "Check the letter shapes", "检查字形"),
        tr("V, A, H은 세로 대칭이고 E, S는 모양도 뒤집혀야 해요. 정답은 보기 E예요.", "V, A, and H are vertically symmetric; E and S must also be reflected. The answer is option E.", "V、A、H是左右对称的；E和S的字形也必须反转。答案是选项E。"),
        [290, 461, 426, 504], [rect(316, 469, 409, 496)], [])
    ], practice(tr("대문자 NOTES를 블록 글꼴로 썼습니다. 각 글자를 세로선에 대해 거울 반사했을 때 모양이 달라지는 글자는 몇 개인가요?", "The capital letters NOTES are written in block lettering. How many letters change shape when reflected across a vertical line?", "大写字母 NOTES 用方块字体书写。将每个字母沿竖直线镜像反射后，有几个字母的形状会改变？"), 3, tr("N, E, S는 세로선에 대해 거울 대칭이 아니므로 반사하면 모양이 달라집니다. O와 T는 세로선에 대해 거울 대칭입니다. 따라서 모양이 달라지는 글자는 3개입니다.", "N, E, and S are not symmetric across a vertical line, so their shapes change under reflection. O and T are symmetric. Therefore, 3 letters change shape.", "N、E、S 沿竖直线不对称，因此反射后形状会改变。O 和 T 沿竖直线对称。所以形状会改变的字母有 3 个。"))),
    lesson(4, "counting", "counting-consecutive-integer-sums-of-three-dice", tr("주사위 합의 가지 수", "Counting possible dice sums", "计算骰子点数和的种类"), tr("가장 작은 합과 큰 합 사이의 정수를 모두 세어요.", "Count every integer from the smallest sum to the largest.", "数出最小和到最大和之间的所有整数。"), [
      step(tr("최솟값과 최댓값 찾기", "Find the extremes", "找出最小值和最大值"),
        tr("세 주사위의 합은 3부터 18까지예요.", "The sum of three dice ranges from 3 to 18.", "三颗骰子的点数和从3到18。"),
        [79, 522, 645, 552], [line(283, 543, 630, 543)], ["1 + 1 + 1 = 3", "6 + 6 + 6 = 18"]),
      step(tr("합의 수 세기", "Count the sums", "计算和的种类数"),
        tr("세 개의 정육면체 주사위를 모두 1로 놓으면 합은 3입니다. 첫 번째 주사위부터 6까지 하나씩 올리고, 이어 두 번째 주사위와 세 번째 주사위도 차례로 하나씩 올리면 합은 3부터 18까지 모든 정수를 거치므로 모두 16가지입니다.", "Starting at (1,1,1), raise the first die by ones to 6, then do the same with the second and third. This visits every total from 3 to 18, giving 18−3+1=16 totals.", "从 (1,1,1) 开始，把第一颗骰子每次加 1，直到 6，再依次操作第二、第三颗。这样会遍历总和 3 到 18，共有 18−3+1=16 个整数总和。"),
        [79, 585, 467, 613], [rect(255, 591, 293, 608)], ["18 − 3 + 1 = 16"])
    ], practice(tr("표준 주사위 두 개를 동시에 던질 때, 서로 다른 눈의 합은 몇 가지인가요?", "How many different sums are possible when rolling two standard dice?", "同时掷两颗标准骰子，点数和有多少种？"), 11, tr("가능한 합은 2부터 12까지예요. 12−2+1=11.", "Possible sums range from 2 to 12. 12−2+1=11.", "可能的点数和从2到12。12−2+1=11。"))),
    lesson(5, "geometry", "comparing-water-levels-in-tilted-equal-glasses", tr("기울어진 컵의 물 높이 비교", "Compare water in tilted glasses", "比较倾斜杯中的水量"), tr("컵 양쪽 벽의 마른 눈금 수를 더해 비교해요.", "Compare the glasses by adding the dry tick gaps along both walls.", "把杯子两侧壁上的干燥刻度间隔相加，再进行比较。"), [
      step(tr("마른 눈금 수 더하기", "Add the dry tick gaps", "相加干燥刻度间隔"),
        tr("테두리부터 물 표면까지 양쪽 벽의 눈금을 세어요. A는 4+4, B는 1+6, C는 6+2, D는 0+8, E는 5+3이에요.", "Count the dry ticks on both walls from the rim to the water. A is 4+4, B is 1+6, C is 6+2, D is 0+8, and E is 5+3.", "从杯口到水面，数出两侧壁上的干燥刻度。A是4+4，B是1+6，C是6+2，D是0+8，E是5+3。"),
        [80, 710, 648, 797], [line(104, 752, 148, 752), line(211, 749, 260, 749), line(337, 751, 385, 751), line(448, 752, 511, 752), line(580, 751, 625, 751)], ["4 + 4 = 8", "1 + 6 = 7"]),
      step(tr("B가 다른지 확인하기", "Check why B is different", "确认B为何不同"),
        tr("컵의 모양이 같고 수면이 직선이므로, 물이 없는 두 부분의 깊이의 평균은 평균 물 없는 깊이와 같습니다. 물이 가장 적게 비어 있는 곳은 B(7/2로 8/2보다 작음)이므로, 물은 B에 가장 많습니다.", "Since the cups have the same shape and the waterline is straight, the mean of the two dry gaps is the average dry depth. B has the least dry depth (7/2 rather than 8/2), so it has the most water.", "由于杯子的形状相同，而且水面是一条直线，两个干燥间隙的平均值就是平均干燥深度。B 的干燥深度最小（7/2，而不是 8/2），因此水最多。"),
        [193, 706, 279, 799], [rect(207, 743, 219, 755), rect(253, 743, 266, 755), line(211, 749, 260, 749)], ["7 ÷ 2 = 3.5", "8 ÷ 2 = 4"])
    ], practice(tr("기울어진 컵에서 양쪽 벽의 물 깊이가 7단위와 3단위예요. 평균 깊이는 몇 단위인가요?", "In a tilted glass, the water depths at opposite walls are 7 units and 3 units. What is the average depth?", "倾斜杯子两侧壁的水深分别是7单位和3单位。平均水深是多少单位？"), 5, tr("(7+3)/2=5단위예요.", "(7+3)/2=5 units.", "(7+3)/2=5单位。"))),
    lesson(6, "counting", "counting-ordered-distinct-entrance-exit-pairs", tr("서로 다른 출입구로 이동하기", "Choose different entrance and exit gates", "选择不同的入口和出口"), tr("들어갈 곳을 고른 뒤, 다른 나갈 곳을 골라요.", "Choose an entrance, then choose a different gate for the exit.", "先选入口，再选另一个出口。"), [
      step(tr("입구와 출구 선택하기", "Choose the entrance and exit", "选择入口和出口"),
        tr("들어갈 입구는 5곳이고, 각 입구마다 나올 곳은 4곳이에요.", "There are 5 entrance choices and 4 different exit choices for each.", "入口有5种选择，每个入口对应4种不同的出口选择。"),
        [82, 801, 644, 856], [line(134, 822, 216, 822)], ["5 − 1 = 4"]),
      step(tr("순서쌍 세기", "Count the ordered pairs", "计算有序组合"),
        tr("입구와 출구의 순서를 구별하므로 5×4=20가지예요.", "Entrance and exit are distinct choices, so 5×4=20 ways.", "入口和出口是不同的选择，所以共有5×4=20种方式。"),
        [81, 878, 463, 910], [rect(172, 886, 208, 903)], ["5 × 4 = 20"])
    ], practice(tr("공원에 출입구가 6개 있어요. 한 곳으로 들어가 다른 곳으로 나오는 방법은 몇 가지인가요?", "A park has 6 gates. How many ways can you enter through one gate and exit through a different gate?", "公园有6个入口。选择一个入口进入，再从另一个入口离开，共有多少种方式？"), 30, tr("들어갈 곳은 6가지, 나올 곳은 5가지예요. 6×5=30.", "There are 6 entrance choices and 5 different exit choices. 6×5=30.", "入口有6种选择，另一个出口有5种选择。6×5=30。"))),
    lesson(7, "number", "distinct-integer-minimum", tr("서로 다른 세 정수의 최솟값", "Minimum of Three Distinct Integers", "三个不同整数的最小值"), tr("가장 작은 수를 가정한 뒤, 서로 다른 세 정수의 최소 합을 비교해요.", "Assume a value for the smallest number, then compare the minimum sum of three distinct integers.", "先假设最小的数，再比较三个不同整数的最小和。"), [
      step(tr("가장 작은 수를 가정해요", "Assume the Smallest Weight", "先假设最小重量"),
        tr("가장 가벼운 무게가 32킬로그램이라면 세 무게는 적어도 32, 33, 34킬로그램이에요. 합이 전체 무게를 넘으므로 불가능해요.", "If the lightest weight were 32 kg, the three weights would be at least 32, 33, and 34 kg. Their sum exceeds the total, so this is impossible.", "若最轻的重量是32千克，三个重量至少是32、33、34千克。总和超过总重量，因此不可能。"),
        [82, 124, 642, 180], [line(295, 142, 640, 142)], ["32 + 33 + 34 = 99 > 97"]),
      step(tr("가능한 무게를 확인해요", "Check a Possible Weight", "验证一个可行重量"),
        tr("따라서 가장 가벼운 무게는 31킬로그램 이하여야 해요. 31, 32, 34킬로그램의 합은 97킬로그램이므로 31킬로그램은 가능해요.", "So the lightest weight must be at most 31 kg. The weights 31, 32, and 34 kg total 97 kg, so 31 kg is possible.", "因此最轻的重量至多是31千克。31、32、34千克的总和是97千克，所以31千克可行。"),
        [82, 201, 550, 230], [rect(301, 206, 350, 224)], ["31 + 32 + 34 = 97"])
    ], practice(tr("서로 다른 정수인 세 캥거루의 무게 합은 94킬로그램이에요. 가장 가벼운 캥거루의 무게가 될 수 있는 가장 큰 값은 얼마인가요?", "Three kangaroos have distinct whole-number weights totaling 94 kg. What is the greatest possible weight of the lightest kangaroo?", "三只袋鼠的体重都是不同的整数，总重为94千克。最轻的袋鼠体重最大可能是多少？"), 30, tr("가장 가벼운 무게가 31킬로그램이면 최소 합은 31+32+33=96킬로그램이라 너무 커요. 30, 31, 33킬로그램은 합이 94킬로그램이므로 답은 30킬로그램이에요.", "If the lightest weighed 31 kg, the minimum sum would be 31+32+33=96 kg, which is too much. Weights of 30, 31, and 33 kg total 94 kg, so the answer is 30 kg.", "若最轻为31千克，最小总和也会是31+32+33=96千克，太大了。30、31、33千克的总和是94千克，所以答案是30千克。"))),
    lesson(8, "geometry", "reflected-grid-angles", tr("격자에서 대칭인 각", "Reflected Angles on a Grid", "方格中的对称角"), tr("격자 끝점의 대칭으로 각의 합을 찾아요.", "Use the symmetry of the grid endpoints to find the angle sum.", "利用方格端点的对称关系求角的和。"), [
      step(tr("빗변의 끝점을 살펴봐요", "Compare the Ray Endpoints", "比较射线端点"),
        tr("왼쪽 아래 꼭짓점을 (0,0)으로 보면 두 빗변의 끝점은 (3,2)와 (2,3)이에요. 대각선 y=x를 기준으로 서로 거울처럼 마주 봐요.", "Taking the lower-left corner as (0,0), the ray endpoints are (3,2) and (2,3). They are mirror images across the diagonal y=x.", "以左下角为(0,0)，两条斜线的端点是(3,2)和(2,3)。它们关于对角线y=x互为镜像。"),
        [80, 326, 194, 438], [line(88, 434, 153, 336), line(88, 434, 185, 368), line(88, 434, 185, 336)], ["(3, 2) ↔ (2, 3)"]),
      step(tr("두 각의 합을 세워요", "Relate the Two Angles", "列出两个角的关系"),
        tr("수평선에서 아래 빗변까지는 α이고, 위 빗변까지의 각은 α+β예요. 대칭인 두 각의 합은 90°이므로 식을 세울 수 있어요.", "The angle from the horizontal to the lower ray is α, and the angle to the upper ray is α+β. The two reflected angles sum to 90°, giving the equation.", "从水平线到下方斜线的角是α，到上方斜线的角是α+β。两条对称射线对应的角之和是90°，因此可列出等式。"),
        [80, 326, 194, 438], [line(88, 434, 153, 336), line(88, 434, 185, 368), [[111, 434], [111, 426], [109, 421], [108, 419]], [[109, 419], [106, 414], [103, 410]]], ["α + (α + β) = 90°", "2α + β = 90°"])
    ], practice(tr("첫째 사분면에서 같은 꼭짓점에서 시작하는 두 광선이 직선 y=x에 대해 서로 대칭입니다. 아래쪽 광선은 양의 가로축과 27°를 이룹니다. 두 광선 사이의 각은 몇 도인가요?", "Two rays in the first quadrant start at the same point and are reflections of each other across the line y=x. The lower ray makes a 27° angle with the positive horizontal axis. What is the angle between the rays, in degrees?", "第一象限中有两条从同一点出发的射线，它们关于直线 y=x 对称。较低的射线与水平正方向的夹角为 27°。两条射线之间的角是多少度？"), 36, tr("직선 y=x에 대한 대칭으로 두 광선의 각도는 서로 보완되어 합이 90°입니다. 위쪽 광선은 양의 가로축과 90°−27°=63°를 이룹니다. 따라서 두 광선 사이의 각은 63°−27°=36°입니다.", "Reflection across y=x makes the rays' angles complementary, so they add to 90°. The upper ray makes an angle of 90°−27°=63° with the positive horizontal axis. The angle between the rays is 63°−27°=36°.", "关于 y=x 反射后，两条射线与水平正方向的角互为余角，和为 90°。较高的射线与水平正方向的夹角是 90°−27°=63°。所以两条射线之间的角是 63°−27°=36°。"))),
    lesson(9, "geometry", "shaded-area-strip-triangles", tr("정사각형의 칠한 넓이 비교", "Compare Shaded Areas in Squares", "比较正方形中的涂色面积"), tr("띠와 삼각형을 나누어 넓이를 비교해요.", "Split the shaded region into strips and triangles to compare areas.", "把涂色部分分成条带和三角形来比较面积。"), [
      step(tr("A의 넓이를 나누어요", "Split the Area in A", "分解A的面积"),
        tr("A에는 너비가 w이고 정사각형 높이 전체인 가운데 띠가 있어요. 양쪽 삼각형의 밑변 합은 1−w예요. 넓이는 절반보다 커요.", "In A, a central strip of width w spans the full height of the square. The side triangles have combined base 1−w, so the shaded area is greater than half.", "A中间有一条宽为w、贯穿正方形全高的条带。两侧三角形的底边总长为1−w，因此涂色面积大于一半。"),
        [89, 606, 570, 674], [rect(125, 611, 133, 668), line(105, 667, 126, 667), line(134, 667, 158, 667)], ["w + (1 − w) × 1/2", "(1 + w) × 1/2 > 1/2"]),
      step(tr("다른 넓이와 비교해요", "Compare the Other Areas", "比较其余图形"),
        tr("B와 C에서는 전체 높이의 음영 삼각형 밑변들이 윗변을 나누고, D에서는 아랫변을 나눕니다. E의 음영은 대각선으로 나눈 절반이며, B–E의 음영 넓이는 각각 1/2이고 A는 1/2보다 큽니다.", "In B and C, the bases of the full-height shaded triangles partition the top edge; in D, they partition the bottom edge. E shades one diagonal half; each of B–E has shaded area 1/2, while A has more.", "在 B 和 C 中，贯穿全高的阴影三角形以顶边为底，且这些底边合起来分割顶边；在 D 中则分割底边。E 的阴影是沿对角线的一半；B–E 的阴影面积各为 1/2，而 A 大于 1/2。"),
        [192, 606, 565, 678], [line(201, 611, 257, 611), line(298, 611, 353, 611), line(403, 667, 450, 667), line(496, 666, 550, 611)], ["1 × 1 × 1/2 = 1/2"])
    ], practice(tr("넓이가 1인 정사각형에서 너비가 1/5이고 높이 전체를 채우는 띠와 양쪽 삼각형이 칠해져 있어요. 두 삼각형은 높이가 1이고 밑변의 합이 4/5예요. 칠한 부분은 몇 퍼센트인가요?", "In a unit square, a shaded strip of width 1/5 spans the full height. Two shaded side triangles each have height 1 and combined base 4/5. What percentage of the square is shaded?", "一个面积为1的正方形中，涂色条带的宽为1/5且贯穿全高。两侧涂色三角形的高各为1，底边总长为4/5。涂色部分占百分之几？"), 60, tr("띠의 넓이는 1/5이고 삼각형의 넓이 합은 (1/2)×(4/5)=2/5예요. 전체는 3/5이므로 60퍼센트예요.", "The strip has area 1/5, and the triangles have total area (1/2)×(4/5)=2/5. The total is 3/5, or 60 percent.", "条带面积为1/5，三角形总面积为(1/2)×(4/5)=2/5。总面积为3/5，即60%。"))),
    lesson(10, "algebra", "column-addition-hidden-digits", tr("덧셈의 올림으로 숨은 숫자 찾기", "Find Hidden Digits by Carrying", "利用进位找出隐藏数字"), tr("일의 자리부터 더해 올림을 이어 가요.", "Add from the units place and follow each carry.", "从个位开始相加，并逐位处理进位。"), [
      step(tr("오른쪽 두 자리를 더해요", "Add the Two Rightmost Places", "计算最右两位"),
        tr("일의 자리 합은 13이므로 올림은 1이에요. 십의 자리에는 이 올림을 더하면 합이 6이에요.", "The units add to 13, so carry 1. Adding that carry in the tens place gives 6.", "个位和为13，因此进位1。十位加上这个进位后，和为6。"),
        [80, 790, 211, 883], [rect(144, 844, 155, 855), rect(172, 829, 184, 840), rect(183, 850, 199, 869)], ["8 + 4 + 1 = 13", "2 + 0 + 3 + 1 = 6"]),
      step(tr("백과 천의 자리를 풀어요", "Solve the Hundreds and Thousands", "求解百位和千位"),
        tr("백의 자리 합은 12이므로 a=2이고 올림은 1이에요. 천의 자리 합은 17이므로 c=9이고 올림은 1이에요.", "The hundreds add to 12, so a=2 with carry 1. The thousands add to 17, so c=9 with carry 1.", "百位和为12，因此a=2并进位1。千位和为17，因此c=9并进位1。"),
        [80, 790, 211, 883], [line(98, 809, 144, 847), line(131, 851, 188, 861)], ["7 + 2 + 3 = 12", "5 + 2 + 9 + 1 = 17"]),
      step(tr("만의 자리로 답을 확인해요", "Use the Ten-Thousands Place", "利用万位确定答案"),
        tr("만의 자리에서 1+2+b+1=5이므로 b=1이에요. 따라서 숨은 숫자는 1, 2, 9이고 정답은 B예요.", "In the ten-thousands place, 1+2+b+1=5, so b=1. The hidden digits are 1, 2, and 9, so the answer is B.", "万位上1+2+b+1=5，因此b=1。隐藏数字是1、2、9，所以答案是B。"),
        [79, 885, 632, 914], [rect(212, 892, 274, 911)], ["15728 + 22204 + 19331 = 57263"])
    ], practice(tr("24618, 3a025, b4c17의 합은 71260이에요. a+b+c는 얼마인가요?", "The sum of 24618, 3a025, and b4c17 is 71260. Find a+b+c.", "24618、3a025和b4c17的和是71260。求a+b+c。"), 9, tr("일의 자리에서 8+5+7=20이라 올림은 2예요. 백의 자리에서 6+c=12이므로 c=6이고 올림은 1이에요. 천의 자리에서 4+a+4+1=11이므로 a=2이고 올림은 1이에요. 만의 자리에서 2+3+b+1=7이므로 b=1이에요. 따라서 a+b+c=9예요.", "The units give 8+5+7=20, carrying 2. The hundreds give 6+c=12, so c=6 with carry 1. The thousands give 4+a+4+1=11, so a=2 with carry 1. The ten-thousands give 2+3+b+1=7, so b=1. Thus a+b+c=9.", "个位上8+5+7=20，进位2。百位上6+c=12，所以c=6并进位1。千位上4+a+4+1=11，所以a=2并进位1。万位上2+3+b+1=7，所以b=1。因此a+b+c=9。"))),
    lesson(11, "geometry", "square-equilateral-angle", tr("정사각형과 정삼각형의 각도", "Angles in a Square and Equilateral Triangle", "正方形与等边三角形的角度"), tr("대각선과 높이의 방향을 비교한다", "Compare the diagonal and altitude directions.", "比较对角线与高的方向。"), [
      { ...step(tr("높이 비교", "Compare the altitudes", "比较高"),
        tr("시계 방향 순서에서 B와 E는 AC의 같은 쪽에 있습니다. 둘 다 AC의 수직이등분선 위에 있으며, AC에서 거리는 각각 AC/2와 √3·AC/2이므로 E가 더 멉니다.", "The clockwise orders place B and E on the same side of AC. Both lie on its perpendicular bisector, at distances AC/2 and √3·AC/2 from AC respectively, so E is farther away.", "按顺时针顺序，B 和 E 位于 AC 的同一侧。它们都在 AC 的垂直平分线上，距 AC 分别为 AC/2 和 √3·AC/2，因此 E 更远。"),
        [81, 160, 647, 207], [line(206, 177, 574, 177), line(87, 192, 524, 192)], []), diagram: squareAndTriangle },
      { ...step(tr("각도 계산", "Find the angle", "求角度"),
        tr("정사각형에서 대각선 BD는 꼭짓점 B의 직각을 이등분합니다. BE는 BD와 반대 방향을 향하므로 ∠CBE=180°−45°=135°입니다.", "At B, diagonal BD bisects the right angle, and BE points opposite to BD. Thus ∠CBE = 180°−45°=135°.", "在 B 点，对角线 BD 平分直角，而 BE 与 BD 方向相反。因此 ∠CBE = 180°−45°=135°。"),
        [79, 248, 472, 274], [rect(255, 255, 302, 273)], ["180° − 45° = 135°"]), diagram: squareAndTriangle }
    ], practice(tr("정사각형 ABCD와 정삼각형 ACE가 있습니다. 점 E는 정사각형의 꼭짓점 B와 대각선 AC의 같은 쪽에 있습니다. ∠ECB의 크기는 몇 도인가요?", "Square ABCD and equilateral triangle ACE are positioned so that E is on the same side of AC as vertex B of the square. What is the measure of ∠ECB, in degrees?", "正方形 ABCD 和等边三角形 ACE 满足：点 E 与正方形顶点 B 位于对角线 AC 的同一侧。∠ECB 等于多少度？"), 15, tr("정삼각형 ACE이므로 ∠ECA=60°입니다. 정사각형 ABCD의 대각선 AC는 꼭짓점 C의 직각을 이등분하므로 ∠BCA=45°입니다. 두 각은 반직선 CA의 같은 쪽에 있으므로 ∠ECB=60°−45°=15°입니다.", "Since ACE is equilateral, ∠ECA=60°. A diagonal of a square bisects its 90° corner, so ∠BCA=45°. These angles lie on the same side of ray CA, so ∠ECB=60°−45°=15°.", "因为 ACE 是等边三角形，所以 ∠ECA=60°。正方形的对角线平分顶角，因此 ∠BCA=45°。这两个角位于射线 CA 的同一侧，所以 ∠ECB=60°−45°=15°。"))),
    lesson(12, "number", "minimize-distinct-fractions", tr("서로 다른 수의 분수 합", "Minimizing a Sum of Distinct Fractions", "不同数构成的分数和最小值"), tr("작은 수는 분자에 큰 수는 분모에 둔다", "Use the smallest numbers as numerators and the largest as denominators.", "小数作分子，大数作分母。"), [
      step(tr("수 고르기", "Choose the numbers", "选择数字"),
        tr("분자 하나를 더 작은 미사용 양의 정수로 바꾸면 합이 작아지고, 분모 하나를 더 큰 미사용 정수로 바꾸어도 합이 작아집니다. 분자가 분모보다 크다면 두 수를 서로 바꾸었을 때 합이 작아지며, 두 수가 같은 분수에 있든 서로 다른 분수에 있든 마찬가지입니다. 따라서 가장 작은 두 수 1과 2가 분자이고, 가장 큰 두 수 9와 10이 분모입니다.", "A smaller numerator or a larger denominator lowers the sum. If a numerator exceeds a denominator, swapping them lowers the sum, so use 1 and 2 as numerators and 9 and 10 as denominators.", "分子越小或分母越大，和就越小。如果分子大于分母，交换两者会使和变小；因此分子用 1 和 2，分母用 9 和 10。"),
        [80, 293, 646, 343], [line(154, 313, 624, 313)], ["1/9 + 2/10", "1/10 + 2/9"]),
      step(tr("인쇄 오류 확인", "Check the printed option", "核对印刷选项"),
        tr("1/9+2/10=14/45이고, 1/10+2/9=29/90이므로 최솟값은 14/45입니다. 키프로스 시험지 인쇄본의 선택지 C는 분모가 잘못되었습니다.", "Since 1/9+2/10=14/45 and 1/10+2/9=29/90, the minimum is 14/45. Choice C in the printed Cyprus exam has an incorrect denominator.", "因为 1/9+2/10=14/45，而 1/10+2/9=29/90，所以最小值是 14/45。塞浦路斯试卷印刷版的选项 C 分母有误。"),
        [80, 374, 490, 402], [rect(252, 384, 315, 401)], ["1/9 + 2/10 = 14/45", "1/10 + 2/9 = 29/90"])
    ], practice(tr("1부터 5까지의 서로 다른 양의 정수 네 개를 골라 두 분수의 분자와 분모로 각각 한 번씩 사용합니다. 두 분수의 합을 가장 작게 하면 얼마인가요? 소수로 답하세요.", "Choose four distinct positive integers from 1 to 5 and use each exactly once as a numerator or denominator in two fractions. What is the smallest possible sum of the fractions? Give your answer as a decimal.", "从 1 到 5 中选出四个不同的正整数，分别作为两个分数的分子和分母，每个数恰好使用一次。两个分数的和最小是多少？请用小数作答。"), 0.65, tr("합을 작게 하려면 작은 수를 분자로, 큰 수를 분모로 두는 것이 유리합니다. 가장 작은 두 수 1과 2를 분자로, 가장 큰 두 수 4와 5를 분모로 두고 큰 분자 2를 큰 분모 5와 짝지으면 1/4+2/5=0.25+0.4=0.65입니다. 다른 짝짓기인 1/5+2/4는 0.7이므로 최솟값은 0.65입니다.", "To make the sum small, use small numbers as numerators and large numbers as denominators. Use 1 and 2 as the numerators and 4 and 5 as the denominators; pairing the larger numerator with the larger denominator gives 1/4+2/5=0.25+0.4=0.65. The other pairing, 1/5+2/4, gives 0.7, so the minimum is 0.65.", "要使和尽量小，应把较小的数作分子、较大的数作分母。选 1 和 2 作分子，4 和 5 作分母，并将较大的分子与较大的分母配对，得到 1/4+2/5=0.25+0.4=0.65。另一种配对 1/5+2/4 的和是 0.7，因此最小值是 0.65。"))),
    lesson(13, "geometry", "equal-area-flag-ratio", tr("깃발의 흰 부분 비율", "The White Rectangle in a Flag", "旗帜中的白色矩形"), tr("같은 넓이와 같은 세로 길이로 가로 길이를 비교한다", "Use equal areas and equal heights to compare widths.", "利用面积相等和高度相等比较宽度。"), [
      step(tr("깃발 나누기", "Divide the flag", "划分旗帜"),
        tr("왼쪽 띠는 깃발 전체 높이를 차지하고 넓이는 전체의 1/4이므로, 너비도 전체의 1/4입니다. 오른쪽 세 직사각형은 너비와 넓이가 각각 같으므로 높이도 같습니다.", "The left strip spans the flag’s full height and has 1/4 of its area, so it has 1/4 of the width. The three rectangles on the right have equal widths and areas, so their heights are equal.", "左侧条带贯穿旗帜的全高，面积占总面积的 1/4，因此宽度也占总宽度的 1/4。右侧三个矩形的宽度和面积分别相等，所以高度也相等。"),
        [78, 523, 200, 600], [rect(85, 527, 114, 592), line(85, 526, 196, 526)], ["5 × 1/4 = 5/4", "5 − 5/4 = 15/4"]),
      step(tr("비율 구하기", "Find the ratio", "求比值"),
        tr("깃발의 세로와 가로가 삼 대 오이면 흰 부분의 가로 길이는 전체 가로의 사분의 삼이다. 흰 부분의 세로 대 가로 비는 사 대 십오다.", "For a flag with height-to-width ratio 3:5, the white rectangle has height 1 and width 15/4. Its height-to-width ratio is 4:15.", "若旗帜的高宽比为3:5，白色矩形的高为1，宽为15/4。因此它的高宽比为4:15。"),
        [78, 523, 200, 600], [rect(114, 548, 195, 571)], ["3 ÷ 3 = 1", "1 : 15/4 = 4 : 15"])
    ], practice(tr("가로가 20 cm인 깃발을 넓이가 같은 직사각형 4개로 나눕니다. 왼쪽 직사각형 하나는 깃발의 높이 전체를 차지하고, 오른쪽 영역은 가로 폭이 같은 직사각형 3개를 위아래로 쌓아 만듭니다. 오른쪽 직사각형 하나의 가로 폭은 몇 cm인가요?", "A flag is 20 cm wide and is divided into 4 rectangles of equal area. The rectangle on the left spans the flag's full height. The region on the right consists of 3 rectangles stacked vertically, each spanning the full width of that region. What is the width, in centimeters, of one rectangle on the right?", "一面旗子宽 20 厘米，被分成 4 个面积相等的长方形。左侧的长方形贯穿旗子的全高。右侧区域由 3 个上下排列的长方形组成，每个长方形都贯穿该区域的全宽。右侧每个长方形的宽是多少厘米？"), 15, tr("왼쪽 직사각형의 넓이는 전체 넓이의 1/4입니다. 이 직사각형은 깃발의 높이 전체를 차지하므로 가로 폭은 깃발 너비의 1/4인 20÷4=5 cm입니다. 따라서 오른쪽 직사각형 하나의 가로 폭은 20−5=15 cm입니다.", "The left rectangle has one quarter of the flag's total area. Since it spans the full height, its width is one quarter of the flag's width: 20÷4=5 cm. Thus, the width of each rectangle on the right is 20−5=15 cm.", "左侧长方形的面积占旗子总面积的四分之一。它贯穿全高，因此其宽度是旗子宽度的四分之一：20÷4=5 厘米。所以右侧每个长方形的宽是 20−5=15 厘米。"))),
    lesson(14, "geometry", "l-tromino-tilings", tr("엘자 조각으로 덮기", "Tiling with L-Trominoes", "用L形三格骨牌铺图"), tr("왼쪽 끝의 칸을 먼저 살펴본다", "Start with the cells at the far left.", "先观察最左侧的格子。"), [
      step(tr("왼쪽 칸 분석", "Analyze the left cells", "分析左侧格子"),
        tr("맨 왼쪽 열의 칸에 닿는 L자 조각은 왼쪽 2×2 블록 안에 놓입니다. 그 블록에는 조각 두 개가 들어갈 수 없으므로, 한 조각이 맨 왼쪽 열의 두 칸을 모두 덮어야 합니다.", "Any L-piece touching a cell in the far-left column stays within the left 2×2 block. Two pieces cannot fit in that block, so one piece must cover both far-left cells.", "任何接触最左列格子的 L 形块都只能位于左侧 2×2 方块内。这个方块放不下两块，因此必须有一块同时覆盖最左列的两个格子。"),
        [80, 824, 136, 879], [rect(85, 839, 109, 864)], []),
      { ...step(tr("가능한 덮기 세기", "Count the tilings", "计算铺法"),
        tr("그 조각은 둘째 열의 위 칸이나 아래 칸 중 하나를 차지할 수 있습니다. 어느 쪽을 택해도 나머지 세 조각의 배치가 정해지므로 타일링은 두 가지입니다.", "That piece can occupy either the upper or lower cell in column two. Each choice forces the other three pieces, so there are two tilings.", "该块可以占据第二列的上格或下格。无论选择哪一格，其余三块的摆放都随之确定，因此共有两种铺法。"),
        [80, 824, 142, 879], [rect(85, 831, 128, 875)], []), diagram: twoTilings }
    ], practice(tr("2행 4열의 격자에서 왼쪽 위 칸과 오른쪽 아래 칸을 제거합니다. 남은 6칸을 단위 정사각형 3개가 L자 모양으로 붙은 타일로 덮습니다. 타일은 회전할 수 있습니다. 가능한 덮기 방법은 몇 가지인가요?", "In a 2-row, 4-column grid, remove the top-left cell and the bottom-right cell. Tile the remaining 6 cells with an L-shaped tile made of 3 unit squares. Rotations are allowed. How many tilings are possible?", "一个 2 行 4 列的方格中，去掉左上角和右下角的格子。用由 3 个单位正方形组成的 L 形砖块铺满剩下的 6 个格子，砖块可以旋转。共有多少种铺法？"), 1, tr("맨 왼쪽에 남은 칸은 그 오른쪽 칸과 그 위쪽 칸을 함께 덮어야 L자 타일을 만들 수 있으므로 배치가 정해집니다. 이 세 칸을 덮고 나면 남은 세 칸도 하나의 L자 모양을 이루어 타일을 놓는 방법이 정해집니다. 따라서 가능한 덮기 방법은 1가지입니다.", "The remaining cell at the far left must be covered together with the cell to its right and the cell above it to form an L. This placement is forced. The three cells left over also form an L, so they have only one placement. Therefore, there is 1 tiling.", "最左侧剩下的格子必须与它右边和上方的格子一起组成一个 L 形，因此这一块的摆法被确定。剩下的三个格子也组成一个 L 形，摆法同样确定。所以共有 1 种铺法。"))),
    lesson(15, "number", "complementary-distance-fractions", tr("거리의 나머지 분수", "The Remaining Fraction of a Distance", "路程的剩余分数"), tr("전체 거리에서 두 구간의 비율을 뺀다", "Subtract the two known fractions from the whole.", "从全程中减去已知的两个分数。"), [
      step(tr("수영 비율", "Find the swimming fraction", "求游泳所占分数"),
        tr("자전거와 달리기 구간은 전체 거리의 이십분의 십구다. 따라서 수영은 전체 거리의 이십분의 일이다.", "Cycling and running together account for 19/20 of the total, leaving 1/20 for swimming.", "骑车和跑步合计占全程的19/20，因此游泳占1/20。"),
        [82, 136, 648, 181], [line(259, 156, 637, 156), line(86, 172, 518, 172)], ["3/4 + 1/5 = 19/20", "1 − 19/20 = 1/20"]),
      step(tr("전체 거리", "Find the total distance", "求全程距离"),
        tr("수영한 이 킬로미터가 전체의 이십분의 일이다. 그러므로 전체 거리는 사십 킬로미터다.", "The 2 km swim is 1/20 of the total, so the total distance is 40 km.", "游泳的2千米占全程的1/20，因此全程为40千米。"),
        [80, 247, 470, 277], [rect(348, 254, 395, 272)], ["2 × 20 = 40"])
    ], practice(tr("한 사람이 전체 코스의 2/3를 자전거로 이동하고, 1/6을 달린 뒤, 남은 3 km를 수영합니다. 전체 코스의 길이는 몇 km인가요?", "A person cycles 2/3 of a route, runs 1/6 of it, and swims the remaining 3 km. How long is the entire route, in kilometers?", "某人骑自行车完成全程的 2/3，跑步完成全程的 1/6，剩下的 3 千米游泳完成。全程长多少千米？"), 18, tr("자전거와 달리기로 이동한 부분은 전체의 2/3+1/6=5/6입니다. 따라서 남은 1/6이 3 km이므로 전체 길이는 3×6=18 km입니다.", "The cycling and running together cover 2/3+1/6=5/6 of the route. The remaining 1/6 is 3 km, so the entire route is 3×6=18 km.", "骑车和跑步共完成全程的 2/3+1/6=5/6。剩下的 1/6 是 3 千米，因此全程长 3×6=18 千米。"))),
    lesson(16, "algebra", "dilution-concentrate-fraction", tr("희석 음료의 농축액", "Concentrate in a Diluted Drink", "稀释饮料中的浓缩液"), tr("음료 속 비율과 병 속 농축액 중 비율을 구분한다", "Separate the fraction of the drink from the fraction of the available concentrate.", "区分饮料中所占比例与现有浓缩液的使用比例。"), [
      step(tr("음료 속 농축액", "Concentrate in the drink", "饮料中的浓缩液"),
        tr("농축액과 물의 부피비가 일 대 칠이면 농축액은 음료 전체의 팔분의 일이다. 음료 두 리터에는 농축액 사분의 일 리터가 필요하다.", "A 1:7 concentrate-to-water ratio means concentrate is 1/8 of the drink. Two litres of drink require 1/4 litre of concentrate.", "浓缩液与水的体积比为1:7，浓缩液占饮料总量的1/8。两升饮料需要1/4升浓缩液。"),
        [82, 299, 648, 356], [line(454, 321, 634, 321), line(323, 350, 635, 350)], ["1 + 7 = 8", "2 × 1/8 = 1/4"]),
      step(tr("병 속 양과 비교", "Compare with the amount in the flask", "与瓶中浓缩液比较"),
        tr("일 리터 병은 절반 차 있으므로 농축액이 이분의 일 리터 있다. 필요한 양은 병 속 농축액의 절반이다.", "The 1-litre flask is half full, so it contains 1/2 litre of concentrate. The required 1/4 litre is half of that amount.", "一升容量的瓶子装了半瓶，因此有1/2升浓缩液。所需的1/4升是现有浓缩液的一半。"),
        [80, 424, 616, 453], [rect(151, 431, 188, 451)], ["1/4 ÷ 1/2 = 1/2"])
    ], practice(tr("음료에서 농축액과 물의 비율은 1:4입니다. 음료 2 L를 만들려면 농축액이 몇 L 필요한가요?", "A drink is made with concentrate and water in a ratio of 1:4. How many liters of concentrate are needed to make 2 liters of the drink?", "饮料中浓缩液与水的比例是 1:4。制作 2 升饮料需要多少升浓缩液？"), 0.4, tr("비율의 전체 부분 수는 1+4=5입니다. 농축액은 음료 전체의 1/5이므로 필요한 양은 2×1/5=0.4 L입니다.", "The ratio has 1+4=5 parts in total. Concentrate is 1/5 of the drink, so the amount needed is 2×1/5=0.4 L.", "这个比例总共分为 1+4=5 份。浓缩液占饮料的 1/5，因此所需浓缩液为 2×1/5=0.4 升。"))),
    lesson(17, "data", "recover-number-from-mean", tr("평균으로 다른 수 찾기", "Find a Number from the Mean", "根据平均数求另一个数"), tr("평균에 두 수의 개수를 곱해 합을 구한다", "Multiply the mean by the number of values to get their sum.", "平均数乘以数的个数，得到总和。"), [
      { ...step(tr("평균을 수직선에 표시하기", "Mark the mean on the number line", "在数轴上标出平均数"),
        tr("두 수의 평균 2019는 수직선에서 두 수의 중점이에요. 1021은 2019보다 998 작으므로 다른 수는 2019보다 998 커야 해요.", "The mean, 2019, is halfway between the two numbers. Since 1021 is 998 below 2019, the other number must be 998 above it.", "两个数的平均数 2019 在数轴上正好位于两数中间。1021 比 2019 小 998，所以另一个数比 2019 大 998。"),
        [81, 471, 610, 515], [line(264, 493, 290, 493), line(420, 493, 447, 493)], ["2019 − 1021 = 998"]), diagram: meanBalance(false) },
      { ...step(tr("다른 수를 구하고 확인하기", "Find and check the other number", "求出并验证另一个数"),
        tr("2019에 998을 더하면 3017이에요. 1021과 3017의 합은 4038이고 그 절반이 2019이므로 정답은 A예요.", "Adding 998 to 2019 gives 3017. The sum of 1021 and 3017 is 4038, and half of that is 2019. The answer is A.", "2019 加上 998 得 3017。1021 与 3017 的和是 4038，一半正好是 2019。答案是 A。"),
        [80, 519, 485, 548], [rect(84, 526, 132, 543)], ["2019 + 998 = 3017", "4038 ÷ 2 = 2019"]), diagram: meanBalance(true) }
    ], practice(tr("두 수의 평균은 154이고, 그중 한 수는 79입니다. 다른 수는 얼마인가요?", "The average of two numbers is 154. One of the numbers is 79. What is the other number?", "两个数的平均数是 154，其中一个数是 79。另一个数是多少？"), 229, tr("두 수의 합은 평균에 2를 곱한 154×2=308입니다. 다른 수는 308−79=229입니다.", "The sum of the two numbers is twice their average: 154×2=308. The other number is 308−79=229.", "两个数的和是平均数的 2 倍：154×2=308。另一个数是 308−79=229。"))),
    lesson(18, "number", "family-age-sum-growth", tr("가족 나이 합의 변화", "Change in a Family’s Total Age", "家庭年龄总和的变化"), tr("사람마다 해마다 한 살씩 늘어남을 이용한다", "Use the fact that each person gains one year per year.", "利用每个人每年增长一岁的规律。"), [
      { ...step(tr("나이 합의 변화", "Change in total age", "年龄总和的变化"),
        tr("티나와 부모님, 티나의 형제 한 명까지 네 명이에요. 나이의 합은 88세에서 100세가 되어야 하므로 12세 늘어야 해요.", "There are four people: Tina, her parents, and her brother. Their ages must add up to 100 instead of 88, an increase of 12 years.", "蒂娜、父母及她的一位兄弟，共四人。他们的年龄总和要从 88 岁增至 100 岁，即增加 12 岁。"),
        [80, 570, 644, 637], [line(429, 604, 447, 604), line(212, 621, 235, 621)], ["100 − 88 = 12"]), diagram: {
          viewBox: [0, 0, 160, 56], label: tr("나이의 합은 88에서 100까지 12 증가", "Total age rises by 12 from 88 to 100", "年龄总和从 88 增到 100，增加 12"),
          shapes: [
            ["path", { d: "M20 31H140", class: "guide" }],
            ["path", { d: "M20 21V14H140V21", class: "blue", style: "fill:none" }],
            vertexLabel(12, 51, "88"), vertexLabel(128, 51, "100"), vertexLabel(72, 11, "+12")
          ]
        } },
      { ...step(tr("한 해에 4세씩 더하기", "Add 4 years for each year that passes", "每过一年，年龄总和就增加 4 岁"),
        tr("네 사람이 해마다 한 살씩 더 먹으므로 나이의 합은 해마다 4세씩 늘어요. 88에서 100까지는 4씩 세 번 더하므로 12÷4=3, 정답은 A예요.", "Each of the four people gets one year older each year, so their total age rises by 4. From 88 to 100 takes three jumps of 4: 12÷4=3. The answer is A.", "四个人每过一年各长一岁，所以每年年龄总和增加 4 岁。从 88 到 100 要加三次 4，因此 12÷4=3。答案是 A。"),
        [80, 679, 650, 708], [rect(84, 686, 116, 704)], ["12 ÷ 4 = 3"]), diagram: ageJumps }
    ], practice(tr("가족은 5명이고, 현재 나이의 합은 135세입니다. 나이의 합이 150세가 되려면 몇 년이 지나야 하나요?", "A family has 5 members whose ages currently sum to 135 years. How many years will it take for their ages to sum to 150 years?", "一个家庭有 5 名成员，目前年龄总和为 135 岁。还要过多少年，他们的年龄总和才会达到 150 岁？"), 3, tr("해마다 가족 5명의 나이 합은 5세씩 늘어납니다. 합을 135세에서 150세로 늘리려면 15세가 더 필요하므로 15÷5=3년이 걸립니다.", "Each year, the sum of the ages increases by 5 years because there are 5 family members. The sum must increase by 150−135=15, so it will take 15÷5=3 years.", "每过一年，5 名家庭成员的年龄总和增加 5 岁。总和需要增加 150−135=15 岁，因此需要 15÷5=3 年。"))),
    lesson(19, "counting", "divisors-and-distinct-counts", tr("상자 수의 최댓값", "Maximizing the Number of Boxes", "使箱子数量最大"), tr("나눗셈 조건과 서로 다른 개수의 합을 함께 본다", "Combine the divisibility condition with the minimum sum of distinct counts.", "同时考虑整除条件与不同数量的最小和。"), [
      step(tr("상자 수의 상한", "Bound the number of boxes", "确定箱子数量上限"),
        tr("상자 수는 육십을 나누어야 한다. 서로 다른 열두 개의 음이 아닌 배 개수만으로도 합이 육십육이 넘어 열두 상자는 불가능하다.", "The number of boxes must divide 60. Even the smallest 12 distinct nonnegative pear counts sum to 66, so 12 boxes are impossible.", "箱子数必须是60的因数。即使取最小的12个互不相同的非负梨数，总和也达到66，因此不能有12个箱子。"),
        [81, 711, 646, 782], [line(87, 733, 639, 733), line(87, 751, 544, 751)], ["0 + 1 + … + 11 = 66 > 60"]),
      step(tr("최댓값을 만드는 구성", "A construction achieving the maximum", "达到最大值的构造"),
        tr("상자 수가 11이면 60을 나눌 수 없습니다. 10상자는 가능합니다. 상자마다 사과 6개씩 넣고, 배는 1개부터 9개까지와 15개를 넣으면 합계가 60개입니다.", "A box count of 11 cannot divide 60. Ten boxes work: put 6 apples in each, and put 1 through 9 pears in nine boxes and 15 in the tenth, for 60 pears total.", "60 不能被 11 整除。用 10 个箱子可行：每箱放 6 个苹果；梨分别放 1 到 9 个，再在一箱放 15 个，共 60 个梨。"),
        [80, 839, 502, 870], [rect(348, 846, 387, 865)], ["60 ÷ 10 = 6", "1 + 2 + … + 9 + 15 = 60"])
    ], practice(tr("사과 72개와 배 72개를 상자들에 모두 나누어 담습니다. 각 상자에는 같은 양의 사과가 들어가며, 사과는 상자마다 양의 정수 개수로 담습니다. 배는 상자마다 서로 다른 0 이상의 정수 개수로 담을 수 있습니다. 만들 수 있는 상자의 최대 개수는 몇 개인가요?", "Pack all 72 apples and 72 pears into boxes. Each box must contain the same positive integer number of apples, and the number of pears in each box must be a distinct nonnegative integer. What is the greatest possible number of boxes?", "把 72 个苹果和 72 个梨全部装进若干箱子。每箱装相同数量的苹果，且苹果数量为正整数；每箱梨的数量必须是互不相同的非负整数。最多可以装成多少箱？"), 12, tr("상자가 13개라면 배의 개수 합은 최소한 서로 다른 가장 작은 비음수 정수의 합인 0+1+⋯+12=78개여야 합니다. 배가 72개뿐이므로 13개 상자는 불가능합니다. 12개 상자는 가능합니다. 상자마다 사과를 6개씩 담고, 배를 0개부터 10개까지 각각 한 상자에 담은 뒤 마지막 상자에 17개를 담으면 배의 합은 0+1+⋯+10+17=72개입니다. 따라서 최대는 12개입니다.", "With 13 boxes, the pears would total at least the sum of the 13 smallest distinct nonnegative integers: 0+1+⋯+12=78, which exceeds 72. So 13 boxes are impossible. Twelve boxes work: put 6 apples in each box, and put 0 through 10 pears in eleven boxes, with 17 pears in the last box. The pear total is 0+1+⋯+10+17=72. Therefore, the maximum is 12 boxes.", "如果有 13 个箱子，梨的总数至少是 13 个最小互不相同非负整数之和：0+1+⋯+12=78，超过了 72 个，因此不可能装成 13 箱。12 箱可行：每箱装 6 个苹果，11 个箱子分别装 0 到 10 个梨，最后一箱装 17 个梨。梨的总数为 0+1+⋯+10+17=72。因此最多可以装成 12 箱。"))),
    lesson(20, "geometry", "octahedron-net-edge-length", tr("팔면체 전개도의 면 맞추기", "Matching faces on an octahedron net", "配对八面体展开图上的面"), tr("공유 변을 따라 접을 때 각 면의 세 번째 꼭짓점이 어디로 가는지 추적하세요.", "Track where each face’s third vertex goes as you fold across a shared edge.", "沿共用边折叠时，追踪每个面的第三个顶点会落在哪里。"), [
      step(tr("꼭짓점 위치 추적하기", "Track the vertices", "追踪顶点位置"),
        tr("기준 삼각형 면 ABE에서 꼭짓점을 A=+x, B=+y, E=+z로 둡니다. 맞닿은 모서리를 건널 때는 두 끝점을 그대로 두고 나머지 꼭짓점을 대척점으로 바꿉니다. 예를 들어 AB를 건너면 세 번째 꼭짓점 P는 −z입니다.", "On the reference triangular face ABE, assign A=+x, B=+y and E=+z. When crossing a shared edge, keep its two endpoints and take the antipode of the third vertex. For example, across AB, the third vertex P is −z.", "在基准三角形面 ABE 上，设顶点 A=+x、B=+y、E=+z。跨过一条共用边时，保留这条边的两个端点，并将第三个顶点换成其对顶点。例如，跨过 AB 后，第三个顶点 P 是 −z。"),
        [78, 216, 207, 314], [line(86, 252, 118, 252), line(118, 252, 102, 280), line(102, 280, 86, 252)], ["A ↔ +x", "B ↔ +y", "E ↔ +z"], [[89, 246, tr("A", "A", "A")], [116, 243, tr("B", "B", "B")], [101, 291, tr("E", "E", "E")]]),
      step(tr("표시된 변 찾기", "Identify the marked edge", "找出标记的边"),
        tr("삼각형들을 따라가면 P=C, D=A, H=E, Q=F입니다. 따라서 표시된 x인 HQ는 접었을 때 EF(표시된 5)와 겹치므로 정답은 E입니다. 숫자 5는 길이가 아니라 이름표입니다.", "Following the triangles gives P=C, D=A, H=E and Q=F. Thus HQ, marked x, folds onto EF, labelled 5, so the answer is E. The number 5 is a label, not a length.", "沿着这些三角形可得 P=C、D=A、H=E、Q=F。因此，标为 x 的 HQ 折叠后与标为 5 的 EF 重合，答案是 E。数字 5 是标记，不是长度。"),
        [78, 216, 207, 314], [line(103, 281, 134, 281), line(184, 307, 201, 280)], ["H = E", "Q = F"], [[133, 291, tr("F", "F", "F")], [195, 278, tr("E", "E", "E")], [178, 307, tr("F", "F", "F")]])
    ], practice(tr("서로 마주 보는 두 꼭짓점의 번호가 +z에서 3, −z에서 6입니다. +z 꼭짓점의 맞은편 꼭짓점 번호는 무엇인가요?", "The opposite vertices are labelled 3 at +z and 6 at −z. What is the label of the vertex opposite +z?", "一对相对顶点在 +z 处标为 3，在 −z 处标为 6。与 +z 顶点相对的顶点标号是多少？"), 6, tr("서로 마주 보는 꼭짓점은 +z와 −z이므로 답은 6입니다.", "The vertices opposite each other are +z and −z, so the answer is 6.", "+z 与 −z 是一对相对顶点，所以答案是 6。"))),
    lesson(21, "number", "fraction-multiplier-percent-change", tr("분수의 변화율", "How a fraction changes", "分数的变化"), tr("분수의 값은 분자에 곱한 수를 분모에 곱한 수로 나눈 만큼 변합니다.", "The fraction is multiplied by the numerator’s factor divided by the denominator’s factor.", "分数的变化倍数等于分子变化倍数除以分母变化倍数。"), [
      step(tr("변화 배수 구하기", "Find the change factor", "求变化倍数"),
        tr("분자는 1.4배가 됩니다. 분모가 x배가 되면 분수는 1.4/x배가 됩니다. 새 분수가 두 배가 되어야 하므로 1.4/x=2로 둡니다.", "The numerator is multiplied by 1.4. If the denominator is multiplied by x, the fraction is scaled by 1.4/x. The new fraction must be double, so set 1.4/x=2.", "分子乘以 1.4。如果分母乘以 x，分数就乘以 1.4/x。新分数必须是原来的两倍，因此令 1.4/x=2。"),
        [81, 399, 647, 475], [line(197, 421, 379, 421), line(87, 454, 463, 454)], ["1.4 ÷ x = 2"]),
      step(tr("분모의 감소율 구하기", "Find the denominator’s decrease", "求分母的减少率"),
        tr("x=0.7이므로 분모는 원래 값의 70%가 됩니다. 분모는 30% 줄어듭니다.", "This gives x=0.7, so the denominator becomes 70% of its original value. It decreases by 30%.", "解得 x=0.7，表示分母变为原来的 70%，因此减少了 30%。"),
        [80, 479, 455, 508], [rect(164, 485, 213, 505)], ["x = 0.7", "1 − 0.7 = 0.3 = 30%"])
    ], practice(tr("분자에 1.5를 곱한 뒤 분수의 값이 원래의 1.2배가 되었습니다. 분모는 몇 퍼센트 증가했나요?", "After the numerator is multiplied by 1.5, the fraction becomes 1.2 times its original value. By what percentage did the denominator increase?", "分子乘以 1.5 后，分数变为原来的 1.2 倍。分母增加了百分之多少？"), 25, tr("분모의 변화 배수는 1.5÷1.2=1.25입니다. 따라서 분모는 원래보다 25% 증가했습니다.", "The denominator’s factor is 1.5÷1.2=1.25, so it increased by 25%.", "分母的变化倍数为 1.5÷1.2=1.25，因此增加了 25%。"))),
    lesson(22, "geometry", "wheel-speed-radius-ratio", tr("두 궤도의 반지름", "The radii of two orbits", "两个轨道的半径"), tr("같은 주기로 한 바퀴 도는 두 물체는 각속도가 같습니다.", "Objects completing one revolution in the same period have the same angular speed.", "两个物体绕行一周所需时间相同，角速度也相同。"), [
      step(tr("속력 관계 세우기", "Relate the speeds", "建立速度关系"),
        tr("바깥 궤도의 물체는 안쪽 궤도 물체보다 선속력이 2.5배 빠릅니다. 각속도가 같으므로 바깥 궤도 반지름도 안쪽의 2.5배입니다.", "The object on the outer orbit moves 2.5 times as fast linearly. Since the angular speeds are equal, the outer radius is 2.5 times the inner radius.", "外轨道上的物体线速度是内轨道物体的 2.5 倍。由于角速度相同，外轨道半径也是内轨道半径的 2.5 倍。"),
        [81, 511, 650, 581], [line(469, 534, 625, 534), line(190, 566, 496, 566)], ["r + 3 = 2.5r"]),
      step(tr("반지름 구하기", "Find the radii", "求半径"),
        tr("안쪽 반지름을 r이라 하면 두 반지름의 차는 3이므로 2.5r−r=3입니다. 따라서 r=2이고 바깥 반지름은 5 cm입니다.", "Let the inner radius be r. Their difference is 3, so 2.5r−r=3. Hence r=2 and the outer radius is 5 cm.", "设内轨道半径为 r。两半径相差 3，因此 2.5r−r=3，解得 r=2，外轨道半径为 5 cm。"),
        [79, 623, 482, 653], [rect(427, 629, 477, 648)], ["1.5r = 3", "r + 3 = 2 + 3 = 5"])
    ], practice(tr("두 궤도의 주기가 같고 바깥 물체의 선속력이 안쪽 물체의 3배입니다. 반지름 차가 8 cm라면 바깥 궤도의 반지름은 몇 cm인가요?", "Two orbits have the same period, and the outer object’s linear speed is three times the inner object’s. If their radii differ by 8 cm, what is the outer radius in centimetres?", "两个轨道的周期相同，外轨道物体的线速度是内轨道物体的 3 倍。若两轨道半径相差 8 cm，外轨道半径是多少厘米？"), 12, tr("안쪽 반지름을 r이라 하면 3r−r=8이므로 r=4입니다. 바깥 반지름은 3r=12 cm입니다.", "Let the inner radius be r. Then 3r−r=8, so r=4. The outer radius is 3r=12 cm.", "设内轨道半径为 r，则 3r−r=8，解得 r=4。外轨道半径为 3r=12 cm。"))),
    lesson(23, "counting", "digit-stream-triplet-alignment", tr("세 자리씩 끊은 수열", "A number string grouped in threes", "每三位分组的数字串"), tr("두 자리 수 n의 첫 숫자 위치는 0부터 세면 2n−11입니다.", "The first digit of a two-digit number n is at zero-based index 2n−11.", "两位数 n 的首位数字在从 0 开始计数的位置 2n−11。"), [
      step(tr("세 자리 묶음의 시작 찾기", "Locate the start of a block", "确定三位组的起点"),
        tr("첫 자리를 0번으로 세어요. 두 자리 수 n의 첫 숫자는 2n−11번이에요. 22, 46, 64, 88은 시작 번호가 3의 배수여서 보기 A, C, D, E가 나와요.", "Number the digits from 0. A two-digit n starts at 2n−11. For 22, 46, 64 and 88 this is a multiple of 3, giving choices A, C, D and E.", "从 0 开始给各位数字编号。两位数 n 的首位编号是 2n−11。22、46、64、88 的首位编号是 3 的倍数，因此得到选项 A、C、D、E。"),
        [81, 749, 648, 813], [line(86, 774, 211, 774)], ["9 + 2(n − 10) = 2n − 11"]),
      step(tr("가능한 수 확인하기", "Check the candidates", "检查候选数字"),
        tr("444는 44와 45의 첫 숫자 4에서만 나와요. 시작 번호 77은 3의 배수가 아니므로 한 묶음이 될 수 없어요.", "Only 44 followed by the first digit of 45 can give 444. Its starting index, 77, is not a multiple of 3, so it is outside the block alignment.", "只有把 44 和 45 的首位 4 连起来，才会得到 444。起点编号 77 不是 3 的倍数，因此 444 不会组成一组。"),
        [79, 832, 489, 860], [rect(167, 837, 226, 854)], ["2 × 44 − 11 = 77", "77 = 3 × 25 + 2"])
    ], practice(tr("1부터 양의 정수를 이어 쓴 뒤 세 자리씩 묶습니다. 31, 32, 33 중 어느 수가 묶음의 첫 숫자로 시작하나요?", "Concatenate the positive integers starting from 1 and group the string into blocks of three digits. Which of 31, 32, and 33 starts a block?", "从 1 开始依次连接正整数，再将数字串每三位分成一组。31、32、33 中，哪个数是某一组的起始数字？"), 31, tr("시작 인덱스는 2n−11이에요. n=31, 32, 33일 때 인덱스는 각각 51, 53, 55예요. 51만 3의 배수이므로 답은 31이에요.", "The starting index is 2n−11. For n=31, 32 and 33, the indices are 51, 53 and 55. Only 51 is divisible by 3, so the answer is 31.", "起始索引为 2n−11。n 为 31、32、33 时，索引分别是 51、53、55。只有 51 是 3 的倍数，所以答案是 31。"))),
    lesson(24, "geometry", "cube-planes-and-parity", tr("정육면체의 꼭짓점을 지나는 평면", "Planes through cube vertices", "经过立方体顶点的平面"), tr("각 꼭짓점을 좌표가 0 또는 1인 점으로 나타낸 다음, 좌표의 합이 짝수인지 홀수인지에 따라 나누세요.", "Represent each vertex by coordinates 0 or 1, then classify it by the parity of the coordinate sum.", "把每个顶点表示为坐标各为 0 或 1 的点，再按坐标和的奇偶性分类。"), [
      step(tr("가능한 꼭짓점 조합 분류하기", "Classify the possible vertex triples", "分类可能的顶点组合"),
        tr("세 번째 점을 지나는 평행선 때문에 모서리에서는 네 번째 꼭짓점이 정해져요. 공간 대각선에서는 세 번째 점을 중심에 대해 대칭 이동해 네 번째 꼭짓점을 찾아요.", "At an edge, the line parallel through the third point forces a fourth vertex. Along a space diagonal, reflect the third point across the centre to get the fourth.", "在棱上，过第三个点作平行线，便确定第四个顶点。沿体对角线，则把第三个点对中心对称，得到第四个顶点。"),
        [81, 135, 502, 178], [line(193, 156, 466, 156)], []),
      step(tr("좌표 합의 홀짝으로 나누기", "Group by the parity of the coordinate sum", "按坐标和的奇偶性分组"),
        tr("그러면 선택한 꼭짓점끼리는 면 대각선으로만 이을 수 있어요. 면 대각선은 좌표 두 개를 바꾸므로 홀짝이 그대로예요. 각 홀짝에 꼭짓점이 4개씩 있어요.", "Then only face diagonals can join the chosen vertices. Each changes two coordinates, preserving parity. There are four vertices of each parity.", "因此，所选顶点之间只能用面对角线连接。每条面对角线改变两个坐标，奇偶性不变。每种奇偶性各有4个顶点。"),
        [81, 135, 502, 178], [line(362, 156, 466, 156)], ["x + y + z"]),
      { ...step(tr("꼭짓점을 잘라내는 평면 세기", "Count the planes that cut off a corner", "数一数截去一个角的平面"),
        tr("같은 홀짝인 꼭짓점 3개는 한 꼭짓점의 세 이웃이에요. 예를 들어 x+y+z=1은 그 세 점만 지나가요. 홀짝마다 4가지, 모두 8가지예요.", "Three vertices of one parity are the neighbours of a corner. For example, x+y+z=1 contains exactly those three. There are four choices per parity, eight in all.", "同一奇偶性的三个顶点，正好是一个角的三个相邻顶点。例如，x+y+z=1恰好经过这三点。每种奇偶性有4种选法，共8种。"),
        [80, 182, 355, 213], [rect(263, 190, 302, 208)], ["x + y + z = 1", "2 × 4 = 8"]), diagram: cornerPlane }
    ], practice(tr("각 좌표가 0 또는 1인 꼭짓점 중 좌표의 합이 2인 것은 몇 개인가요?", "How many vertices with coordinates 0 or 1 have coordinate sum 2?", "坐标各为 0 或 1 的顶点中，有多少个顶点的坐标和为 2？"), 3, tr("합이 2가 되려면 세 좌표 중 두 개가 1이고 하나가 0이어야 합니다. 0의 위치를 고르는 방법은 3가지이므로 답은 3입니다.", "For the sum to be 2, exactly two of the three coordinates must be 1. There are 3 choices for the coordinate that is 0, so the answer is 3.", "坐标和为 2 时，三个坐标中恰有两个为 1。选择哪个坐标为 0 有 3 种方法，所以答案是 3。"))),
    lesson(25, "counting", "bipartite-walk-parity", tr("두 겹 고리 위의 이동", "Moving on two nested cycles", "在两个嵌套环上移动"), tr("두 색을 번갈아 칠하면 한 번 움직일 때마다 색이 바뀝니다.", "With two alternating colours, every move switches the colour.", "用两种颜色交替染色后，每走一步都会换到另一种颜色。"), [
      step(tr("끝점의 색 결정하기", "Determine the endpoint’s colour", "确定终点的颜色"),
        tr("두 개의 여덟 꼭짓점 고리를 따라 색을 번갈아 칠하고, 각 방사형 변의 양 끝도 서로 다른 색으로 칠합니다. 2019번 움직이면 홀수 번 움직인 것이므로 A와 반대 색인 꼭짓점에 도착해야 합니다.", "Alternate the two colours around both eight-vertex cycles, and give opposite colours to the endpoints of every radial edge. After 2019 moves, an odd number, the destination must have the colour opposite to A.", "沿两个八顶点环交替染上两种颜色，并让每条径向边的两个端点颜色不同。走 2019 步是奇数步，因此终点必须与 A 颜色相反。"),
        [76, 396, 209, 532], [rect(131, 405, 141, 416), rect(182, 455, 192, 466), rect(131, 505, 142, 517), rect(107, 477, 117, 487), rect(155, 477, 165, 487)], []),
      step(tr("가능한 선택지 고르기", "Choose the possible option", "选出可能的选项"),
        tr("보기 중 A와 색이 반대인 점은 Q뿐입니다. A에서 R까지 4번, R에서 Q까지 1번 움직이면 모두 5번입니다. 갔다가 돌아오는 움직임을 1007번 더하면 모두 2019번 움직입니다.", "Among the choices, only Q has the colour opposite to A. Move four steps from A to R, then one step to Q, for 5 moves; add 1007 back-and-forth pairs to reach 2019 moves.", "在给定选项中，只有 Q 与 A 颜色相反，所以答案是 Q。从 A 走四步到 R，再走一步到 Q，共 5 步；再往返 1007 次，合计 2019 步。"),
        [76, 396, 209, 532], [[[136, 410], [172, 424], [186, 460], [172, 495], [136, 510], [136, 493]]], ["2019 = 5 + 2 × 1007"])
    ], practice(tr("꼭짓점 0부터 7까지 있는 고리에서 0에서 출발해 변을 따라 13번 움직입니다. 여러 번 지나간 꼭짓점도 허용할 때, 0, 2, 5, 6 중 도착할 수 있는 꼭짓점은 무엇인가요?", "On a cycle with vertices 0 through 7, start at 0 and make 13 moves along the edges. Revisiting vertices is allowed. Which of 0, 2, 5, and 6 can be the endpoint?", "在顶点为 0 至 7 的环上，从 0 出发沿边走 13 步，允许重复经过顶点。0、2、5、6 中，哪个顶点可能是终点？"), 5, tr("한 번 움직일 때마다 꼭짓점 이름의 짝홀성이 바뀝니다. 13은 홀수이므로 도착점도 홀수여야 합니다. 보기 중 홀수는 5뿐입니다. 0에서 5까지 5번 움직인 뒤, 갔다가 돌아오는 2번 움직임을 네 번 더하면 모두 13번 움직입니다.", "Each move switches the parity of the vertex label. Since 13 is odd, the endpoint must be odd. Only 5 is odd among the choices; a 5-step route from 0 to 5 plus four back-and-forth pairs gives 13 moves.", "每走一步，顶点编号的奇偶性都会改变。13 是奇数，因此终点编号必须是奇数。选项中只有 5 是奇数；从 0 走 5 步到 5，再往返 4 次，共走 13 步。"))),
    lesson(26, "number", "digit-pattern-divisibility", tr("세 수의 숫자 조건", "Digit conditions on three numbers", "三个数的数字条件"), tr("등식을 합쳐 c=4a+3으로 만든 다음, 각 수의 세 자리 조건과 첫째·마지막 자리 조건을 적용하세요.", "Combine the equations to get c=4a+3, then apply the three-digit and matching-first-and-last-digit conditions.", "先合并等式得到 c=4a+3，再应用三位数条件及首位与末位相同的条件。"), [
      step(tr("가능한 a의 형태 찾기", "Find the possible forms of a", "找出 a 的可能形式"),
        tr("c=4a+3≤999이므로 100≤a≤249입니다. 백의 자리와 일의 자리가 같으려면 a=101+10t 또는 a=202+10t이며, t는 음이 아닌 정수입니다.", "Since c=4a+3 is at most 999, 100≤a≤249. Equal hundreds and units digits give a=101+10t or a=202+10t, where t is a nonnegative integer.", "由于 c=4a+3≤999，因此 100≤a≤249。百位和个位相同可得 a=101+10t 或 a=202+10t，其中 t 是非负整数。"),
        [80, 625, 649, 680], [line(85, 650, 639, 650), line(86, 665, 630, 665)], ["c = 4a + 3", "100 ≤ a ≤ 249"]),
      step(tr("세 수를 모두 확인하기", "Check all three numbers", "检查这三个数"),
        tr("두 번째 식에서는 b=405+20t이고 t≤4이므로 b는 4로 시작하고 5로 끝납니다. 첫 번째 식에서는 c=407+40t로 7로 끝나며, t=8,9일 때만 7로 시작합니다. 이 두 경우 모두 b의 조건도 만족하므로 세 수의 조합은 두 가지입니다.", "In the second form, b=405+20t and t≤4, so b starts with 4 and ends with 5. In the first form, c=407+40t ends with 7 and starts with 7 only when t=8 or 9. Both values also work for b, giving two triples.", "在第二种形式中，b=405+20t 且 t≤4，所以 b 以 4 开头、以 5 结尾。在第一种形式中，c=407+40t 以 7 结尾，只有 t=8 或 9 时才以 7 开头。这两种情况也都满足 b 的条件，因此有两组三元组。"),
        [80, 752, 462, 784], [rect(171, 762, 207, 780)], ["181 → 363 → 727", "191 → 383 → 767"])
    ], practice(tr("c=3a+2이고 a와 c가 모두 양의 세 자리 수입니다. 가능한 a의 최댓값은 얼마인가요?", "Given c=3a+2, and both a and c are positive three-digit numbers, what is the greatest possible value of a?", "已知 c=3a+2，且 a 和 c 都是正三位数。a 的最大可能值是多少？"), 332, tr("c가 세 자리 수이려면 3a+2≤999이므로 a≤997÷3입니다. 따라서 가능한 가장 큰 정수 a는 332입니다.", "For c to be three digits, 3a+2≤999, so a≤997÷3. The greatest possible integer a is 332.", "要使 c 为三位数，必须满足 3a+2≤999，因此 a≤997÷3。符合条件的最大整数 a 是 332。"))),
    lesson(27, "number", "divisibility-around-a-square", tr("나눗셈 관계가 있는 네 수", "Four integers related by divisibility", "满足整除关系的四个整数"), tr("나눗셈 관계가 있는지 살펴보고, 작은 두 수의 최소공배수를 이용하세요.", "Check divisibility, not just size, and use the least common multiple of the smaller pair.", "判断数之间的整除关系，并利用较小一对数的最小公倍数。"), [
      step(tr("이웃 두 수가 공배수인 이유", "Why the neighbours are common multiples", "说明相邻两数为何是公倍数"),
        tr("가장 작은 수를 a, 맞은편을 c라고 해요. a의 이웃 b는 a의 배수예요. b가 c를 나누면 a도 c를 나누므로, 반대로 c가 b를 나눠야 해요. 다른 이웃도 마찬가지예요.", "Let a be smallest, opposite c. A neighbour b is a multiple of a. If b divided c, then a would divide c. So c divides b. The same holds for the other neighbour.", "设 a 最小，c 位于其对面。相邻的 b 是 a 的倍数。若 b 整除 c，则 a 也会整除 c。因此只能是 c 整除 b。另一个相邻数同理。"),
        [81, 135, 647, 230], [line(88, 173, 630, 173), line(88, 204, 497, 204)], []),
      step(tr("최소공배수의 하한 구하기", "Bound the least common multiple", "确定最小公倍数的下限"),
        tr("a와 c는 서로의 배수가 아니어서 합이 5 이상이에요. 1~5는 각각 약수 둘을 골라도 한쪽이 다른 쪽의 배수예요. 따라서 a와 c의 최소공배수 L은 6 이상이에요.", "Neither a nor c divides the other, so their sum is at least 5. For each of 1 to 5, any two divisors divide one another in some order. Thus the LCM of a and c is at least 6.", "a 和 c 互不整除，所以和至少为 5。1 至 5 中每个数的任意两个因数都有整除关系，因此 a 和 c 的最小公倍数 L 至少为 6。"),
        [81, 135, 647, 230], [line(88, 204, 497, 204)], ["L ≥ 6", "2 + 3 = 5"]),
      { ...step(tr("전체 합의 최솟값 확인하기", "Verify the minimum total", "确认总和的最小值"),
        tr("큰 두 수 중 하나가 L이면 다른 쪽도 L의 배수라 조건에 어긋나요. 따라서 둘의 합은 2L+3L 이상이에요. 2, 12, 3, 18이 최솟값 35를 만들어요.", "If one larger value were L, it would divide the other. So their sum is at least 2L+3L. The values 2, 12, 3 and 18 attain the minimum 35.", "若较大的数有一个等于 L，它就会整除另一个。因此两数之和至少为 2L+3L。图中的 2、12、3、18 达到最小值 35。"),
        [81, 277, 461, 310], [rect(347, 286, 395, 305)], ["5 + 5 × 6 = 35", "2 + 12 + 3 + 18 = 35"]), diagram: squareDivisibility }
    ], practice(tr("작은 마주 보는 수가 3과 4로 고정되어 있습니다. 네 수의 합이 최소가 되도록 큰 마주 보는 두 수를 정하면, 네 수의 합은 얼마인가요?", "The smaller opposite values are fixed at 3 and 4. Choose the larger opposite values to minimise the total of all four numbers. What is the minimum total?", "较小的一对相对顶点固定为 3 和 4。选择较大的一对相对顶点，使四个数的总和最小。最小总和是多少？"), 67, tr("3과 4의 최소공배수는 12예요. 큰 수가 12와 같으면 12가 다른 수를 나누므로 안 돼요. 큰 두 수는 12보다 큰 서로 다른 배수여야 해요. 가장 작은 두 수는 24와 36이므로 합은 3+4+24+36=67이에요.", "The least common multiple of 3 and 4 is 12. Neither larger number can equal 12, since 12 would divide the other. They must be distinct multiples greater than 12; the smallest are 24 and 36. The total is 3+4+24+36=67.", "3 和 4 的最小公倍数是 12。较大的数不能等于 12，否则 12 会整除另一个数。它们必须是大于 12 的不同倍数，最小的是 24 和 36。总和为 3+4+24+36=67。"))),
    lesson(28, "number", "square-products", tr("제곱수가 되도록 곱에서 수 빼기", "Removing factors to make a square", "从乘积中去掉数使其成为平方数"), tr("완전제곱수의 소인수 지수는 모두 짝수여야 합니다.", "Every prime must have an even exponent in a perfect square.", "完全平方数的每个质因数指数都必须是偶数。"), [
      step(tr("곱을 소인수분해하기", "Factor the product", "分解乘积"),
        tr("10, 20, …, 90의 곱은 10⁹×9!입니다. 소인수분해하면 2¹⁶×3⁴×5¹⁰×7이 됩니다.", "The product 10×20×…×90 equals 10⁹×9!, whose prime factorisation is 2¹⁶×3⁴×5¹⁰×7.", "10×20×…×90 等于 10⁹×9!，质因数分解为 2¹⁶×3⁴×5¹⁰×7。"),
        [80, 405, 646, 446], [line(255, 436, 507, 436)], ["10⁹ × 9! = 2¹⁶ × 3⁴ × 5¹⁰ × 7"]),
      step(tr("필요한 수 제거하기", "Remove the necessary numbers", "去掉必要的数"),
        tr("70을 빼야 7이 없어져요. 그러면 2와 5의 지수가 홀수이므로 하나를 더 빼야 해요. 10을 빼면 모든 지수가 짝수예요. 40이나 90을 빼도 돼요.", "Remove 70 to eliminate the factor 7. The exponents of 2 and 5 are then odd. One more removal is needed: 10 works, as do 40 and 90.", "去掉 70 才能消去因数 7。此时 2 和 5 的指数都是奇数，需要再去掉一个数。去掉 10 即可，去掉 40 或 90 也可以。"),
        [79, 435, 322, 469], [rect(126, 444, 154, 462)], ["10 × 70 = 100 × 7", "2¹⁴ × 3⁴ × 5⁸"])
    ], practice(tr("곱은 2⁶×3³×5²×7입니다. 이 곱에 곱해 완전제곱수가 되게 하는 가장 작은 양의 정수는 무엇인가요?", "The product is 2⁶×3³×5²×7. What is the least positive integer to multiply it by to make it a perfect square?", "乘积为 2⁶×3³×5²×7。要使结果成为完全平方数，最少应乘以哪个正整数？"), 21, tr("3과 7의 지수가 홀수이므로 3과 7을 각각 한 번 더 곱해야 합니다. 가장 작은 수는 3×7=21입니다.", "The exponents of 3 and 7 are odd, so multiply by one more 3 and one more 7. The least multiplier is 3×7=21.", "3 和 7 的指数是奇数，因此各再乘一个 3 和一个 7，使指数变成偶数。最小乘数为 3×7=21。"))),
    lesson(29, "geometry", "triangle-area-scaling", tr("삼각형의 밑변과 높이로 넓이 비교하기", "Compare triangle areas using base and height", "用底和高比较三角形面积"), tr("삼각형의 밑변과 높이가 각각 몇 배가 되는지 살펴보세요.", "Track how the base and height change in each triangle.", "观察每个三角形的底和高分别扩大了几倍。"), [
      step(tr("△PAR의 넓이", "Area of △PAR", "△PAR 的面积"),
        tr("D가 중점이므로 △ABD와 △ADC의 넓이는 각각 S의 절반이에요. AP를 밑변으로 잡으면 AB의 2배예요. R에서 잰 높이는 C에서 잰 높이의 4배여서 △PAR의 넓이는 8S예요.", "D halves BC, so ABD and ADC each have half of area S. Base AP is twice AB. The height from R is four times the height from C, giving area 8S for PAR.", "D 是 BC 的中点，所以 △ABD 和 △ADC 的面积各占 S 的一半。以 AP 为底，底是 AB 的 2 倍。从 R 作出的高是从 C 作出的高的 4 倍，所以 △PAR 的面积为 8S。"),
        [77, 590, 382, 731], [[[87, 626], [258, 626], [216, 713], [87, 626]], line(216, 626, 216, 713), line(269, 605, 269, 626)], ["[ABD] = [ADC] = S ÷ 2", "2 × 4 × S = 8S"]),
      step(tr("△QAR의 넓이", "Area of △QAR", "△QAR 的面积"),
        tr("AQ는 AD의 3배이고, R에서 잰 높이는 C에서 잰 높이의 4배예요. △ADC의 넓이가 S의 절반이므로 △QAR의 넓이는 6S예요.", "Base AQ is three times AD. The height from R is four times the height from C. Since ADC has half of area S, QAR has area 6S.", "底 AQ 是 AD 的 3 倍，从 R 作出的高是从 C 作出的高的 4 倍。△ADC 的面积是 S 的一半，所以 △QAR 的面积为 6S。"),
        [77, 590, 382, 731], [[[258, 626], [113, 660], [216, 713], [258, 626]]], ["3 × 4 × (S ÷ 2) = 6S"]),
      step(tr("△AQP의 넓이", "Area of △AQP", "△AQP 的面积"),
        tr("AP는 AB의 2배이고, Q에서 잰 높이는 D에서 잰 높이의 3배예요. △ABD의 넓이가 S의 절반이므로 △AQP의 넓이는 3S예요.", "Base AP is twice AB. The height from Q is three times the height from D. Since ABD has half of area S, AQP has area 3S.", "底 AP 是 AB 的 2 倍，从 Q 作出的高是从 D 作出的高的 3 倍。△ABD 的面积是 S 的一半，所以 △AQP 的面积为 3S。"),
        [77, 590, 382, 731], [[[258, 626], [113, 660], [87, 626], [258, 626]]], ["2 × 3 × (S ÷ 2) = 3S"]),
      step(tr("Q가 PR 바깥쪽에 있는 이유", "Why Q lies beyond PR", "说明 Q 位于 PR 外侧"),
        tr("A에서 AQ를 따라 움직이면 AP와 AR에 대한 높이가 모두 커져요. PR에 닿을 때 두 삼각형의 넓이 합은 8S예요. Q에서는 9S이므로 Q는 PR보다 더 멀리 있어요.", "Move away from A along AQ. Both heights above AP and AR grow. At PR the two triangle areas total 8S. At Q they total 9S, so Q is beyond PR.", "从 A 沿 AQ 前进时，到 AP 和 AR 的高都逐渐增大。到达 PR 时两个三角形的面积和为 8S，到 Q 时为 9S，所以 Q 在 PR 的外侧。"),
        [77, 590, 382, 731], [line(258, 626, 113, 660), line(87, 626, 216, 713)], ["3S + 6S = 9S > 8S"]),
      step(tr("마지막 넓이 빼기", "Subtract to find △PQR", "相减求 △PQR 的面积"),
        tr("AQ로 나눈 사각형 APQR의 넓이는 3S+6S예요. 같은 사각형을 PR로 나누면 △PAR와 △PQR이에요. 따라서 △PQR의 넓이는 9S−8S=S예요.", "Split APQR along AQ to obtain area 3S+6S. Splitting along PR instead gives triangles PAR and PQR. Subtract 8S to get the area of PQR: S.", "沿 AQ 分割，四边形 APQR 的面积为 3S+6S。沿 PR 分割，则得到 △PAR 与 △PQR。减去 8S 后，△PQR 的面积为 S。"),
        [77, 590, 382, 731], [[[87, 626], [113, 660], [216, 713], [87, 626]]], ["3S + 6S = 9S", "9S − 8S = S"])
    ], practice(tr("넓이가 5인 삼각형이 있어요. 한 꼭짓점의 두 변과 같은 방향으로 각각 2배, 3배인 변을 그려 새 삼각형을 만들어요. 새 삼각형의 넓이는 얼마인가요?", "A triangle has area 5. A new triangle uses the same two rays from one vertex, with side lengths doubled and tripled. What is its area?", "一个三角形的面积是 5。以一个顶点出发，沿原来的两条射线分别取 2 倍和 3 倍的边，组成新三角形。新三角形的面积是多少？"), 30, tr("같은 꼭짓점에서 뻗은 두 변을 2배와 3배로 늘이면 밑변과 높이도 각각 그만큼 늘어요. 넓이는 2×3배이므로 5×2×3=30이에요.", "Doubling and tripling the two sides multiplies the base and height by 2 and 3. The area is multiplied by 6: 5×2×3=30.", "两条边分别扩大 2 倍和 3 倍，底和高也分别扩大相同倍数。面积扩大 6 倍：5×2×3=30。"))),
    lesson(30, "number", "digit-deletion-divisibility", tr("숫자를 지운 수로 나누기", "Divisibility after deleting digits", "删除数字后检验整除"), tr("숫자 하나를 지웠을 때 남은 수가 원래 수를 나눈다는 조건을 쓰세요.", "Delete one digit, then use the fact that the remaining number divides the original.", "删去一位数字，再利用剩下的数能整除原数这一条件。"), [
      step(tr("끝 두 자리 0 확인하기", "Show the last two digits are zero", "确定末两位为 0"),
        tr("N=1000a+100b+10c+d예요. 일의 자리 d를 지우면 abc가 남고 abc는 N을 나눠요. N=10×abc+d이므로 abc도 d를 나눠야 해요. abc≥100>d라서 d=0이에요. 이제 ab0이 N을 나누고 N−10×ab0=10c예요. ab0≥100>10c이므로 c=0이에요.", "Write N=1000a+100b+10c+d. Deleting d leaves abc, which divides N. Since N=10×abc+d, abc must divide d; as abc≥100>d, d=0. Now ab0 divides N, and N−10×ab0=10c. Since ab0≥100>10c, c=0.", "设 N=1000a+100b+10c+d。删去 d 后剩下 abc，且 abc 整除 N。因为 N=10×abc+d，所以 abc 也必须整除 d；又 abc≥100>d，因此 d=0。此时 ab0 整除 N，且 N−10×ab0=10c。由于 ab0≥100>10c，所以 c=0。"),
        [80, 794, 645, 884], [line(217, 815, 633, 815), line(86, 831, 603, 831)], ["N = 10 × abc + d", "abc | d ⇒ d = 0", "N − 10 × ab0 = 10c", "ab0 ≥ 100 > 10c ⇒ c = 0"]),
      step(tr("백·천 자리의 나눗셈 관계", "Use the hundreds and thousands divisors", "利用百位和千位的整除关系"),
        tr("N=100×(10a+b)예요. a00과 b00이 N을 나누려면 a는 b의 약수, b는 10a의 약수여야 해요. b는 0이 아니므로 b=ka에서 k는 10의 양의 약수예요.", "With N=100×(10a+b), the tests using a00 and b00 reduce to a dividing b and b dividing 10a. Write b=ka. Since b is positive, k is a positive divisor of 10.", "N=100×(10a+b)。检查 a00 和 b00 是否整除 N，可化为 a 整除 b 且 b 整除 10a。设 b=ka；由于 b 为正数，k 是 10 的正因数。"),
        [80, 794, 645, 884], [line(217, 815, 633, 815), line(86, 831, 603, 831)], ["N = 100 × (10a + b)", "a00 | N ⇔ a | b", "b00 | N ⇔ b | 10a", "b = ka, k | 10, 1 ≤ k ≤ 9"]),
      { ...step(tr("가능한 숫자 쌍 세기", "Count the possible digit pairs", "计算可能的数字对"),
        tr("k는 10의 약수이고 b=ka≤9이므로 1, 2, 5만 가능해요. a를 고르는 방법은 각각 9가지, 4가지, 1가지예요. 모두 14가지예요.", "The divisors of 10 allowed by b=ka≤9 are 1, 2 and 5. They give 9, 4 and 1 choices for a, for a total of 14.", "由 b=ka≤9，10 的因数中只可取 1、2、5。a 分别有 9、4、1 种选法，共 14 种。"),
        [80, 132, 479, 166], [rect(257, 140, 297, 158)], ["9 + 4 + 1 = 14"]), page: 8 }
    ], practice(tr("a와 b는 1부터 9까지의 양의 정수이고, b=ka입니다. k는 12의 양의 약수입니다. 가능한 순서쌍 (a,b)는 모두 몇 개인가요?", "Let a and b be positive integers from 1 to 9, with b=ka where k is a positive divisor of 12. How many ordered pairs (a,b) are possible?", "设 a 和 b 都是 1 至 9 的正整数，且 b=ka，其中 k 是 12 的正因数。符合条件的有序数对 (a,b) 有多少个？"), 19, tr("가능한 k는 1, 2, 3, 4, 6, 12입니다. 각각 가능한 쌍의 수는 9, 4, 3, 2, 1, 0개입니다. 따라서 합계는 9+4+3+2+1=19개입니다.", "The possible values of k are 1, 2, 3, 4, 6, and 12. They give 9, 4, 3, 2, 1, and 0 pairs, respectively. The total is 9+4+3+2+1=19.", "k 的可能值为 1、2、3、4、6、12。对应的数对数量分别为 9、4、3、2、1、0。因此总数为 9+4+3+2+1=19。")))
  ];
});
