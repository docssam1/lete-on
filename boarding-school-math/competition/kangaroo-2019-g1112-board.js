(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2019Grade1112 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  const pageEnds = [3, 6, 11, 14, 18, 22, 27, 30];
  const answers = "AEEDCBBCCDDBEEECABAEBBCEADACBC";
  const questionFrames = [
    [76, 156, 657, 463], [76, 487, 657, 674], [76, 695, 657, 895], [76, 136, 657, 486],
    [76, 522, 657, 597], [76, 637, 657, 849], [76, 119, 657, 215], [76, 249, 657, 433],
    [76, 456, 657, 543], [76, 580, 657, 677], [76, 748, 657, 822], [76, 121, 657, 257],
    [76, 284, 657, 542], [76, 584, 657, 785], [76, 122, 657, 321], [76, 330, 657, 431],
    [76, 458, 657, 594], [76, 602, 657, 791], [76, 136, 657, 287], [76, 312, 657, 518],
    [76, 591, 657, 697], [76, 717, 657, 823], [76, 123, 657, 328], [76, 353, 657, 429],
    [76, 449, 657, 586], [76, 627, 657, 700], [76, 741, 657, 849], [76, 120, 657, 269],
    [76, 299, 657, 401], [76, 426, 657, 682]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 709, 841.92 / 1002]
  });

  const label = (x, y, value) => ["text", { x, y }, value];
  const foldedRoute = {
    viewBox: [0, 0, 120, 112],
    label: tr("정사각형 안에서 위쪽, 아래쪽, 위쪽 변에 닿는 경로", "Path touching the top, bottom, then top inside the square", "正方形内依次碰到上边、下边、上边的路径"),
    shapes: [
      ["path", { d: "M20 12H100V92H20Z" }],
      ["path", { d: "M20 92L40 12L60 92L80 12L100 92", class: "blue", style: "fill:none" }],
      label(9, 15, "B"), label(103, 15, "C"), label(9, 104, "A"), label(103, 104, "D")
    ]
  };
  const crossingStrip = {
    viewBox: [0, 0, 118, 130],
    label: tr("펼친 네 정사각형과 직선이 세 경계를 지나는 점", "A straight segment crossing the three joins in four unfolded squares", "展开后的四个正方形及直线穿过三条接缝的位置"),
    shapes: [
      ["path", { d: "M45 14H69V110H45Z M45 38H69 M45 62H69 M45 86H69" }],
      ["path", { d: "M45 110L69 14", class: "blue" }],
      ...[[51, 86], [57, 62], [63, 38]].map(([cx, cy]) => ["circle", { cx, cy, r: 2.5, class: "blue" }]),
      label(34, 116, "A"), label(73, 16, "D′")
    ]
  };
  const unfoldedPath = {
    viewBox: [0, 0, 118, 130],
    label: tr("정사각형 네 개를 펼친 직선 경로", "Straight path through four unfolded squares", "展开四个正方形后的直线路径"),
    shapes: [
      ["path", { d: "M45 14H69V110H45Z M45 38H69 M45 62H69 M45 86H69" }],
      ["path", { d: "M45 110L69 14", class: "blue" }],
      ["path", { d: "M46 118H68 M79 110V20 M62 110V103H69", class: "guide" }],
      label(34, 116, "A"), label(73, 16, "D′"), label(54, 128, "1"), label(85, 66, "4"),
      label(22, 67, "√17")
    ]
  };
  const labelledSquares = {
    viewBox: [0, 0, 198, 68],
    label: tr("맞닿은 두 꼭짓점에 1과 4를 넣은 배치", "Arrangement with 1 and 4 at the shared vertices", "两个共用顶点分别标为1和4的排列"),
    shapes: [
      ["path", { d: "M12 34L40 6L68 34L40 62Z M68 34L96 6L124 34L96 62Z M124 34L152 6L180 34L152 62Z" }],
      ...[[10, 29, "2"], [36, 13, "7"], [34, 58, "10"], [65, 29, "1"], [92, 13, "6"], [92, 58, "9"],
          [121, 29, "4"], [148, 13, "3"], [148, 58, "5"], [179, 29, "8"]].map(([x, y, n]) => label(x, y, n))
    ]
  };
  const cube = (label, outline) => ({
    viewBox: [0, 0, 155, 110], label,
    shapes: [
      ["path", { d: "M35 45 H98 V101 H35 Z M35 45 L62 21 H125 L98 45 M98 101 L125 77 V21" }],
      ["path", { d: "M35 101 L62 77 H125 M62 21 V77", class: "guide" }],
      ["path", { d: outline, class: "blue" }]
    ]
  });
  const cubeDiagonals = cube(
    tr("두 공간대각선이 놓인 평면", "Plane containing two body diagonals", "包含两条体对角线的平面"),
    "M35 45 L125 77 L125 21 L35 101 Z M35 45 L125 77 M35 101 L125 21"
  );
  const cubeFaces = cube(
    tr("정육면체의 앞면", "Front face of the cube", "正方体的前面"),
    "M35 45 H98 V101 H35 Z"
  );
  const cubeTriangle = cube(
    tr("한 꼭짓점에 이웃한 세 점을 지나는 평면", "Plane through the three neighbours of a corner", "经过同一顶点的三个相邻顶点的平面"),
    "M35 101 L98 45 L62 21 Z"
  );
  const oppositeCorners = {
    viewBox: [0, 0, 124, 115],
    label: tr("가운데 줄에서 두 모서리 영역이 만나는 위치", "The two corner regions each occupy an end of the middle row", "两个角落区域分别占据中间一行的一端"),
    shapes: [
      ["rect", { x: 10, y: 7, width: 100, height: 100 }],
      ["path", { d: "M30 7V107 M50 7V107 M70 7V107 M90 7V107 M10 27H110 M10 47H110 M10 67H110 M10 87H110", class: "guide" }],
      ["path", { d: "M50 7V27H70V47H90V67H110 M10 47H30V67H50V87H70V107", class: "blue" }],
      label(15, 101, "2"), label(15, 61, "5"), label(96, 20, "?")
    ]
  };

  return [
    lesson(1, "geometry", "congruent-rectangles-and-side-lengths", tr("돌린 직사각형의 높이", "The Height of a Rotated Rectangle", "旋转长方形的高度"), tr("돌린 직사각형의 긴 변과 나란히 놓인 두 직사각형의 높이를 비교해 보세요.", "Compare the long side of the rotated rectangle with the combined heights of the other two.", "比较旋转后的长方形长边与另外两个长方形的总高度。"), [
      step(tr("높이 관계 세우기", "Relate the Heights", "建立高度关系"),
        tr("왼쪽 직사각형을 돌리면 높이는 긴 변 L입니다. 오른쪽의 두 직사각형을 쌓은 높이는 짧은 변 s의 두 배입니다.", "After rotation, the left rectangle has height L. The two stacked rectangles on the right have a combined height of 2s.", "旋转后，左边长方形的高度是长边 L。右边两个长方形叠放后的总高度是 2s。"),
        [83, 239, 239, 340], [rect(88, 244, 137, 334), line(138, 289, 232, 289)], ["L = s + s"]),
      step(tr("같은 높이 맞추기", "Match the Heights", "令两边高度相等"),
        tr("두 변의 전체 높이는 같아요. 긴 변의 길이를 L, 짧은 변의 길이를 s라 하면 L=2s예요. 따라서 흰 직사각형의 짧은 변과 긴 변의 비는 1:2예요.", "The total heights on both sides are equal. Let the long side be L and the short side be s. Then L=2s, so the white rectangle's short-to-long ratio is 1:2.", "两边的总高度相等。设长边为 L，短边为 s，那么 L=2s。因此，白色长方形的短边与长边之比是 1:2。"),
        [83, 338, 239, 439], [rect(137, 387, 237, 435)], ["s : L = 1 : 2"])
    ], practice(tr("합동인 직사각형 3개를 씁니다. 한 개를 돌려 왼쪽에 세우고, 나머지 두 개를 오른쪽에 쌓습니다. 두 쪽의 전체 높이가 같고 짧은 변이 6일 때 긴 변의 길이를 구하세요.", "Use 3 congruent rectangles. Rotate one to stand on the left and stack the other two on the right. If the total heights on both sides are equal and the short side is 6, find the long side.", "使用 3 个全等长方形。将一个旋转后竖放在左边，另外两个叠放在右边。若两边总高度相等，且短边长为 6，求长边长。"), 12, tr("왼쪽의 높이는 긴 변 L이고 오른쪽의 높이는 짧은 변 6의 두 배입니다. 따라서 L=2×6=12입니다.", "The left height is the long side L, and the right height is twice the short side, 6. Thus L=2×6=12.", "左边的高度是长边 L，右边的高度是短边 6 的两倍。因此 L=2×6=12。"))),
    lesson(2, "number", "parallel-row-and-column-sums", tr("행과 열의 합 비교하기", "Compare Row and Column Sums", "比较行和列的和"), tr("네 수의 합을 이용해 반대쪽 행이나 열의 합을 구하세요.", "Use the total of the four numbers to find the sum on the opposite row or column.", "利用四个数的总和，可以快速求出对面一行或一列的和。"), [
      step(tr("행이나 열의 합 구하기", "Find the Row or Column Sum", "求行或列的和"),
        tr("네 수의 합은 10이에요. 합이 4인 행이나 열과 짝인 다른 행이나 열의 합은 10−4=6이에요.", "The four numbers total 10. The other row or column in that pair sums to 10−4=6.", "四个数的总和是 10。与和为 4 的行或列配对的另一行或列，其和是 10−4=6。"),
        [80, 598, 127, 639], [rect(86, 599, 119, 618), line(86, 618, 118, 618)], ["1 + 2 + 3 + 4 = 10", "10 − 4 = 6"]),
      step(tr("다른 방향의 행과 열", "Use the Other Direction", "看另一个方向"),
        tr("4와 6은 두 행의 합이거나 두 열의 합이에요. 주어진 5는 다른 방향의 합이에요. 짝인 합도 10−5=5이므로 모르는 합은 5와 6이에요.", "The 4 and 6 are the two row sums or the two column sums. The given 5 is in the other direction; its partner is 10−5=5. The missing sums are 5 and 6.", "4 和 6 是两行的和或两列的和。已知的 5 属于另一个方向，与它配对的和也是 10−5=5。两个未知的和是 5 和 6。"),
        [80, 643, 518, 670], [rect(420, 650, 510, 665)], ["10 − 5 = 5"])
    ], practice(tr("2, 3, 4, 5를 한 번씩 써서 2×2 칸을 채웁니다. 맨 윗줄의 합은 7이고 왼쪽 열의 합은 6입니다. 오른쪽 열의 합을 구하세요.", "Fill a 2×2 grid with 2, 3, 4, and 5, using each once. The top row sums to 7 and the left column sums to 6. Find the sum of the right column.", "用 2、3、4、5 各一次填入一个 2×2 方格。最上面一行的和是 7，最左边一列的和是 6。求最右边一列的和。"), 8, tr("네 수의 총합은 14입니다. 왼쪽 열의 합이 6이므로 오른쪽 열의 합은 14−6=8입니다.", "The four numbers total 14. Since the left column sums to 6, the right column sums to 14−6=8.", "四个数的总和是 14。左边一列的和是 6，所以右边一列的和是 14−6=8。"))),
    lesson(3, "geometry", "compare-shaded-triangles-by-base-and-height", tr("삼각형 넓이와 밑변 살피기", "Inspect Triangle Areas and Bases", "观察三角形的面积与底边"), tr("삼각형의 꼭대기와 밑변이 어디에 있는지 살피고, 높이가 같은 삼각형의 넓이를 비교하세요.", "Locate each triangle’s vertex and base, then compare triangles with the same height.", "找出每个三角形的顶点和底边，再比较高度相同的三角形。"), [
      step(tr("A, B, C는 정확히 절반", "A, B and C shade half", "A、B、C 恰好占一半"),
        tr("A와 C의 삼각형 높이는 직사각형의 세로와 같고, B는 옆으로 돌려 보면 같아요. 밑변의 합이 한 변 전체이므로 각각 넓이의 절반을 칠했어요.", "In A and C the triangles span the full height. Turn B sideways to see the same pattern. Their bases add up to one whole side in each figure, so each shades half.", "A 和 C 的三角形贯穿全高。把 B 转过来看，情形相同。每个图形的三角形底边之和等于一整条边，所以各涂了一半。"),
        [82, 774, 435, 828], [line(105, 819, 170, 819), line(233, 778, 233, 821), line(362, 820, 426, 820)], ["1 × 1 × 1/2 = 1/2"]),
      step(tr("D는 절반보다 작아요", "D shades less than half", "D 不到一半"),
        tr("D의 윗변에는 색칠되지 않은 틈이 있어요. 삼각형의 밑변을 모두 더해도 윗변보다 짧아서 색칠한 넓이는 절반보다 작아요.", "On D's top edge, the marked gap is unshaded. The triangle bases add up to less than the full top edge, so D shades less than half.", "D 上边标出的空隙未涂色。三角形底边之和比整条上边短，所以涂色面积不到一半。"),
        [83, 830, 181, 886], [line(105, 838, 129, 838), line(135, 838, 171, 838), line(129, 833, 129, 846), line(135, 833, 135, 846)], []),
      step(tr("E는 절반보다 커요", "E shades more than half", "E 超过一半"),
        tr("삼각형의 넓이와 띠의 절반을 합하면 직사각형의 절반이에요. E에서는 띠 전체를 칠했으므로 넓이가 절반보다 커요.", "The triangles and half the strip would shade half the rectangle. E shades the entire strip, so E shades more than half.", "三角形与色带的一半合起来是长方形的一半。E 涂满了整条色带，因此涂色面积超过一半。"),
        [210, 830, 308, 890], [rect(250, 838, 262, 882)], ["w + (1 − w) × 1/2 = (1 + w) × 1/2 > 1/2"])
    ], practice(tr("가로 10, 세로 6인 직사각형에서 왼쪽 너비 2인 띠 전체를 칠해요. 띠 오른쪽에는 밑변이 각각 4, 높이가 6인 삼각형 두 개를 겹치지 않게 칠해요. 칠한 넓이를 구하세요.", "Shade a full-height strip of width 2 on the left of a 10 by 6 rectangle. To its right, shade two non-overlapping triangles with base 4 and height 6 each. Find the shaded area.", "在一个长 10、宽 6 的长方形左侧涂满宽 2 的竖直条带。在右侧涂两个互不重叠的三角形，每个底为 4、高为 6。求涂色面积。"), 36, tr("띠의 넓이는 2×6=12이고, 두 삼각형의 넓이 합은 2×(4×6÷2)=24예요. 칠한 넓이는 36이에요.", "The strip has area 2×6=12. The two triangles have total area 2×(4×6÷2)=24. The shaded area is 36.", "条带面积为 2×6=12，两个三角形的面积和为 2×(4×6÷2)=24。涂色面积为 36。"))),
    lesson(4, "geometry", "linked-triangles", tr("고리의 연결 관계 추적하기", "Trace the Links Between Loops", "追踪环之间的连接关系"), tr("두 색만 따라가며 서로 연결되었는지 확인하세요. 보이는 교차점의 수만으로 판단하지 마세요.", "Trace just two colors at a time to check whether they are linked. Do not decide from the number of visible crossings alone.", "每次只追踪两种颜色，检查它们是否相互套连。不要只凭可见交叉点的数量下结论。"), [
      step(tr("색 두 개씩 따라가기", "Trace Each Pair of Colors", "逐对追踪颜色"),
        tr("두 교차점을 지나는 끈을 각각 따라가 보세요. 흰 삼각형은 다른 두 삼각형을 차례로 한 번은 위로, 한 번은 아래로 지나가요. 회색과 검은색 삼각형은 서로 연결되어 있지 않아요.", "Trace each strand through its pair of crossings. The white triangle passes over and under each of the other triangles in turn; grey and black are unlinked.", "沿着每条线穿过两个交叉点。白色三角形依次从另外两个三角形的上方和下方经过；灰色和黑色三角形没有互相套住。"),
        [83, 214, 213, 317], [rect(122, 253, 135, 266), rect(160, 252, 173, 265)], []),
      step(tr("같은 연결 모양 고르기", "Choose the Matching Link Pattern", "选择连接关系相符的图形"),
        tr("삼각형을 옮겨도 서로 연결된 관계는 그대로입니다. 흰색 삼각형이 나머지 두 삼각형 모두와 연결되고 회색과 검은색 삼각형은 서로 연결되지 않는 경우는 D뿐입니다.", "Keep the same linking relationships when the triangles move. Only option D has both loops linked to white, with grey and black unlinked.", "三角形移动后，彼此套住的关系不会改变。只有选项 D 中白色分别与灰色和黑色套在一起，而灰色与黑色没有互相套住。"),
        [81, 393, 204, 487], [rect(87, 396, 198, 481)], [])
    ], practice(tr("세 고리 P, Q, R이 있습니다. P는 Q와 연결되어 있고 R과도 연결되어 있습니다. Q와 R은 서로 연결되지 않았습니다. 연결된 고리 쌍은 모두 몇 쌍인가요?", "There are three loops, P, Q, and R. P is linked with Q and with R. Q and R are not linked with each other. How many pairs of loops are linked?", "有三个环 P、Q、R。P 与 Q 套连，也与 R 套连。Q 与 R 之间没有套连。共有几对环相互套连？"), 2, tr("연결된 쌍은 P와 Q, P와 R입니다. 따라서 모두 2쌍입니다.", "The linked pairs are P–Q and P–R, so there are 2 pairs.", "相互套连的环对是 P–Q 和 P–R，因此共有 2 对。"))),
    lesson(5, "geometry", "count-edges-of-a-pyramid", tr("각뿔의 옆모서리 세기", "Count the Lateral Edges of a Pyramid", "数一数棱锥的侧棱"), tr("밑면의 변마다 옆면 삼각형 하나와 꼭대기로 이어지는 모서리 하나가 있습니다.", "Each base edge corresponds to one triangular side face and one edge leading to the apex.", "底面的每条边都对应一个侧面三角形和一条通向顶点的棱。"), [
      step(tr("밑면의 변 수 세기", "Count the Base Edges", "数底面棱数"),
        tr("23개의 삼각형 옆면이 있으므로 밑면은 23개의 변을 가집니다.", "There are 23 triangular side faces, so the base has 23 edges.", "有 23 个三角形侧面，所以底面有 23 条边。"),
        [80, 522, 548, 558], [line(143, 542, 281, 542)], ["23 + 23"]),
      step(tr("꼭대기로 이어지는 모서리 더하기", "Add the Edges to the Apex", "加上通向顶点的棱"),
        tr("밑면의 각 꼭짓점에서 꼭대기까지 모서리 하나씩 이어져 모두 23개입니다. 두 종류의 모서리를 더하면 23+23=46입니다.", "Each base vertex connects to the apex by one edge, giving 23 more. The total is 23+23=46.", "底面的每个顶点都以一条棱连接到锥顶，因此还有 23 条。总数是 23+23=46。"),
        [79, 571, 310, 594], [rect(166, 574, 208, 593)], ["2 × 23 = 46"])
    ], practice(tr("밑면이 17각형인 각뿔이 있습니다. 밑면의 변과 꼭대기로 이어지는 모서리를 모두 합하면 몇 개인가요?", "A pyramid has a 17-sided base. How many edges are there in total if you count both the base edges and the edges from the base vertices to the apex?", "一个棱锥的底面是 17 边形。把底面棱和从底面顶点连到锥顶的棱都算上，共有多少条棱？"), 34, tr("밑면에는 17개의 변이 있고, 밑면 꼭짓점에서 꼭대기로 이어지는 모서리도 17개입니다. 모두 17+17=34개입니다.", "There are 17 base edges and 17 edges from the base vertices to the apex. In total, 17+17=34.", "底面有 17 条棱，从底面顶点连到锥顶的棱也有 17 条。总数是 17+17=34。"))),
    lesson(6, "number", "recover-digits-by-column-addition", tr("세로 덧셈에서 빠진 숫자 찾기", "Find Missing Digits in Column Addition", "在竖式加法中找出缺失数字"), tr("일의 자리부터 더하고, 다음 자리로 넘어가는 수를 놓치지 마세요.", "Add from the units column and keep track of each carry.", "从个位开始相加，并注意每一位的进位。"), [
      step(tr("일의 자리와 십의 자리", "Units and Tens", "个位和十位"),
        tr("일의 자리 합은 3+7+6=16이므로 1을 올립니다. 십의 자리 합 4+a+2+1의 일의 자릿수가 2여야 하므로, 올림 1과 함께 a=5입니다.", "The units total 3+7+6=16, so carry 1. The tens sum is 4+a+2+1 and must end in 2, so a=5, with carry 1.", "个位相加：3+7+6=16，向十位进 1。十位和是 4+a+2+1，结果的个位必须是 2，所以 a=5，并向百位进 1。"),
        [80, 732, 245, 823], [rect(171, 748, 186, 765), rect(196, 741, 211, 762), rect(214, 784, 236, 806)], ["3 + 7 + 6 = 16", "4 + a + 2 + 1 = 12"]),
      step(tr("백의 자리와 천의 자리", "Hundreds and Thousands", "百位和千位"),
        tr("백의 자리 합 2+1+c+1의 일의 자릿수가 1이므로 c=7입니다. 1을 올립니다. 천의 자리 합 7+2+b+1의 일의 자릿수가 1이므로 b=1입니다.", "The hundreds sum is 2+1+c+1 and must end in 1, so c=7. After carrying, the thousands sum is 7+2+b+1 and must end in 1, so b=1.", "百位和是 2+1+c+1，结果的个位必须是 1，所以 c=7。加上进位后，千位和是 7+2+b+1，结果的个位必须是 1，所以 b=1。"),
        [79, 824, 514, 849], [rect(166, 829, 239, 847)], ["7243 + 2157 + 1726 = 11126"])
    ], practice(tr("숫자 4826+3a15+bc48=12989에서 a, b, c는 각각 한 자리 숫자입니다. a+b+c를 구하세요.", "In 4826+3a15+bc48=12989, a, b, and c are each single digits. Find a+b+c.", "在算式 4826+3a15+bc48=12989 中，a、b、c 都是一位数字。求 a+b+c。"), 6, tr("일의 자리에서 6+5+8=19로 1이 넘어갑니다. 십의 자리는 2+1+4+1=8입니다. 백의 자리에서 8+a+1의 끝자리는 9이므로 a=0입니다. 천의 자리에서 4+3+b의 끝자리는 2이고 1이 넘어가므로 b=5입니다. 만의 자리에서 넘어온 1이 맞습니다. 남은 백의 자리 수 c는 백의 자리 계산에서 8+0+c+1=9여야 하므로 c=0입니다. 따라서 a+b+c=5입니다.", "In the units column, 6+5+8=19, carrying 1. The tens column is 2+1+4+1=8. In the hundreds column, 8+a+4+1 must end in 9, so a=6. In the thousands column, 4+3+b+1 must end in 2, so b=4, with a carry of 1 to the ten-thousands place. Then a+b+c=6+4+4=14.", "个位上 6+5+8=19，进 1。十位上 2+1+4+1=8。百位上 8+a+4+1 的个位数须为 9，所以 a=6。千位上 4+3+b+1 的个位数须为 2，所以 b=4，并向万位进 1。于是 a+b+c=6+4+4=14。"))),
    lesson(7, "number", "minimum-length-for-a-digit-sum", tr("자릿수 합이 큰 가장 작은 수", "The Smallest Number with a Large Digit Sum", "数位和较大的最小整数"), tr("9를 가능한 많이 써도 필요한 자릿수를 먼저 따져 보세요.", "First determine how many digits are needed if you use as many 9s as possible.", "先尽量使用 9，确定至少需要多少位。"), [
      step(tr("필요한 자릿수 구하기", "Determine the Number of Digits", "确定位数"),
        tr("224×9=2016이므로 224개의 숫자로는 합 2019를 만들 수 없습니다. 적어도 225자리가 필요합니다.", "Since 224×9=2016, 224 digits cannot sum to 2019. At least 225 digits are needed.", "因为 224×9=2016，224 位数字的和不可能达到 2019。因此至少需要 225 位。"),
        [82, 122, 641, 174], [line(331, 141, 575, 141)], ["224 × 9 = 2016 < 2019"]),
      step(tr("가장 작은 첫 자리 정하기", "Choose the Smallest Leading Digit", "确定最小的首位数字"),
        tr("첫 자리를 2로 하면 나머지 224자리의 최대 합은 2016이라 전체 합이 2018뿐입니다. 첫 자리를 3으로 하고 나머지를 모두 9로 하면 2019가 되므로 정답은 B입니다.", "If the first digit is 2, the remaining 224 digits can sum to at most 2016, for a total of 2018. A first digit of 3 followed by 224 nines gives 2019, so the answer is B.", "若首位是 2，剩下 224 位的最大和是 2016，总和只有 2018。首位取 3，后面 224 位全取 9，总和正好是 2019，因此答案是 B。"),
        [81, 182, 463, 210], [rect(167, 188, 204, 205)], ["3 + 224 × 9 = 2019"])
    ], practice(tr("각 자리 숫자의 합이 1000인 가장 작은 양의 정수는 몇 자리인가요?", "How many digits does the smallest positive integer whose digits sum to 1000 have?", "各位数字之和为 1000 的最小正整数有多少位？"), 112, tr("111×9=999이므로 111자리로는 합 1000을 만들 수 없습니다. 112자리 수에서 첫 자리를 1로 하고 나머지 111자리를 모두 9로 하면 합이 1000이며, 첫 자리도 더 작게 할 수 없습니다. 따라서 112자리입니다.", "Since 111×9=999, 111 digits cannot sum to 1000. With 112 digits, use 1 first and then 111 nines to get a digit sum of 1000; the first digit cannot be smaller. Thus it has 112 digits.", "因为 111×9=999，111 位数字的和不可能达到 1000。取 112 位，首位为 1，后面 111 位全为 9，数位和就是 1000；首位也无法更小。因此共有 112 位。"))),
    lesson(8, "data", "recover-face-counts-from-probability", tr("가능한 결과와 반드시 일어나는 일", "Possible Outcomes and What Must Happen", "可能结果与必然发生的事"), tr("일어날 수 있는 결과와 한 번에 반드시 일어나는 결과를 구별하세요.", "Distinguish outcomes that can happen from outcomes that must happen on a single roll.", "区分可能发生的结果与一次投掷中必然发生的结果。"), [
      step(tr("주사위 면의 개수 세기", "Count the Die Faces", "数一数骰子的面"),
        tr("공정한 주사위에는 1, 2, 3개의 점이 있는 면이 각각 1/2, 1/3, 1/6의 확률로 나옵니다. 면의 개수는 각각 3개, 2개, 1개입니다.", "On the fair die, the probabilities of rolling 1, 2, or 3 dots are 1/2, 1/3, and 1/6. The die therefore has 3, 2, and 1 faces with those dot counts, respectively.", "这枚公平骰子掷出 1、2、3 个点的概率分别是 1/2、1/3、1/6。因此对应的骰面数分别是 3、2、1 个。"),
        [81, 251, 647, 310], [line(87, 280, 525, 280)], ["6 × 1/2 = 3", "6 × 1/3 = 2", "6 × 1/6 = 1"]),
      step(tr("불가능한 선택지 찾기", "Identify the Impossible Option", "找出不可能的选项"),
        tr("점이 3개인 면은 하나뿐입니다. 선택지 C에는 점이 3개인 면이 두 개 있으므로 불가능합니다.", "Only one face has 3 dots. Option C shows two faces with 3 dots, so this is the impossible view.", "骰子只有一个面有 3 个点。选项 C 中出现了两个有 3 个点的面，所以这种情况不可能。"),
        [247, 365, 327, 430], [rect(255, 371, 322, 424)], [])
    ], practice(tr("공정한 주사위에서 네 면에는 점이 하나씩 있고, 나머지 면에는 점이 두 개씩 있습니다. 점이 두 개인 면이 나올 확률은 1/3입니다. 점이 두 개인 면은 몇 개입니까?", "A fair die has 4 faces with 1 dot each and the remaining faces with 2 dots each. The probability of seeing 2 dots on one roll is 1/3. How many faces have 2 dots?", "一颗公平的骰子有 4 个面各有 1 个点，其余面各有 2 个点。掷一次时，看到 2 个点的概率是 1/3。有几个面有 2 个点？"), 2, tr("점이 두 개인 면이 x개라면 x/(4+x)=1/3입니다. 따라서 3x=4+x이고 x=2입니다.", "Let x be the number of faces with 2 dots. There are 4+x faces in total, so x/(4+x)=1/3. Thus 3x=4+x, giving x=2.", "设有 2 个点的面有 x 个。骰子共有 4+x 个面，因此 x/(4+x)=1/3。解得 3x=4+x，所以 x=2。"))),
    lesson(9, "algebra", "rewrite-a-power-under-a-square-root", tr("거듭제곱과 제곱근의 지수", "Exponents in Powers and Roots", "幂与平方根中的指数"), tr("제곱근을 반 거듭제곱으로 바꾸고 지수를 곱하세요.", "Rewrite the square root as a half power, then multiply the exponents.", "把平方根改写成半次幂，再将指数相乘。"), [
      { ...step(tr("괄호로 밑을 분명히 하기", "Make the Base Clear with Parentheses", "用括号明确底数"),
        tr("제곱근 기호는 안쪽 식 전체의 제곱근을 뜻해요.", "The outer square root takes a half power of the entire inner expression.", "外面的平方根表示对整个内层式子取半次幂。"),
        [81, 458, 388, 505], [rect(309, 463, 367, 490)], []), math: ["<msqrt><msup><mn>2</mn><msqrt><mn>2</mn></msqrt></msup></msqrt>"] },
      { ...step(tr("지수 곱하기", "Multiply the Exponents", "相乘指数"),
        tr("안쪽 지수에 2분의 1을 곱하면 √2의 절반이 돼요. 밑을 2의 제곱근으로 바꾸면 선택지 C예요.", "The exponent is half of √2. Taking a half power of the base 2 gives √2, matching option C.", "指数是 √2 的一半。底数 2 取半次幂后是 √2，因此与选项 C 相同。"),
        [82, 517, 467, 546], [rect(254, 521, 308, 542)], []), math: ["<msup><mn>2</mn><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mrow><mn>2</mn></mrow></mfrac></msup><mo>=</mo><msup><mrow><mo>(</mo><msqrt><mn>2</mn></msqrt><mo>)</mo></mrow><msqrt><mn>2</mn></msqrt></msup>"] }
    ], practice(tr("√(3⁸)의 값을 구하세요.", "Evaluate √(3⁸).", "求 √(3⁸) 的值。"), 81, tr("지수 8의 절반은 4이므로 √(3⁸)=3⁴=81이에요.", "A square root is a half power, so √(3⁸)=3⁴=81.", "平方根是半次幂，所以 √(3⁸)=3⁴=81。"))),
    lesson(10, "number", "count-multiples-in-inclusive-interval", tr("거듭제곱 사이의 배수 세기", "Count Multiples Between Powers", "数出幂之间的倍数"), tr("큰 거듭제곱을 작은 거듭제곱으로 나누어 몇 배인지 구하세요.", "Divide the larger power by the smaller one to find how many times as large it is.", "用较大的幂除以较小的幂，求出它是后者的多少倍。"), [
      step(tr("곱하는 수의 범위 구하기", "Find the Range of Multipliers", "确定乘数范围"),
        tr("2^10의 배수는 k×2^10으로 쓸 수 있습니다. 포함된 구간의 아래 끝은 k=1이고 위 끝은 2^13÷2^10=8입니다.", "A multiple of 2^10 has the form k×2^10. In the inclusive interval, the lower endpoint gives k=1 and the upper endpoint gives 2^13÷2^10=8.", "2^10 的倍数可写成 k×2^10。在包含端点的区间内，下端对应 k=1，上端对应 2^13÷2^10=8。"),
        [82, 581, 546, 617], [line(248, 609, 394, 609)], ["k × 2¹⁰", "2¹³ ÷ 2¹⁰ = 8"]),
      step(tr("끝점을 포함해 세기", "Count Both Endpoints", "包含端点计数"),
        tr("k는 1부터 8까지의 정수이므로 해당 배수는 8개입니다. 정답은 D입니다.", "The integer k ranges from 1 to 8, giving 8 multiples. The answer is D.", "整数 k 从 1 到 8，因此共有 8 个倍数。答案是 D。"),
        [82, 647, 467, 678], [rect(339, 654, 374, 672)], ["k = 1, 2, …, 8"])
    ], practice(tr("5^2부터 5^4까지 양 끝을 포함한 구간에서 5^2의 배수는 몇 개 있나요?", "How many multiples of 5^2 lie in the inclusive interval from 5^2 to 5^4?", "在包含两端点的区间 5^2 到 5^4 中，有多少个 5^2 的倍数？"), 25, tr("5^2의 배수는 k×5^2입니다. 양 끝을 포함하면 k는 1부터 5^4÷5^2=25까지의 정수이므로 모두 25개입니다.", "A multiple of 5^2 is k×5^2. Including both endpoints, k ranges over the integers from 1 to 5^4÷5^2=25, so there are 25 multiples.", "5^2 的倍数可写成 k×5^2。包含两端点时，k 是从 1 到 5^4÷5^2=25 的整数，因此共有 25 个倍数。"))),
    lesson(11, "number", "factorial-and-prime-exponents", tr("계승의 곱으로 인수 묶기", "Factor Out the Factorial", "提取阶乘因数"), tr("모든 항에 공통으로 들어 있는 가장 작은 계승을 먼저 묶으세요.", "First factor out the smallest factorial common to every term.", "先提取每一项都含有的最小阶乘。"), [
      step(tr("공통 인수 묶기", "Factor Out the Common Term", "提取公因数"),
        tr("7!을 묶으면 7!+8!+9!=7!×(1+8+8×9)=7!×81입니다.", "Factor out 7!: 7!+8!+9!=7!×(1+8+8×9)=7!×81.", "提取公因数 7!：7!+8!+9!=7!×(1+8+8×9)=7!×81。"),
        [82, 748, 500, 790], [line(350, 768, 476, 768)], ["7! × (1 + 8 + 8 × 9)", "7! × 81"]),
      step(tr("3의 인수 세기", "Count the Factors of 3", "数出因数 3 的个数"),
        tr("7!에는 3과 6에서 온 3의 인수가 두 개 있습니다. 81=3^4이므로 전체에는 3의 인수가 2+4=6개 있습니다. 정답은 D입니다.", "In 7!, the factors 3 and 6 contribute two factors of 3. Since 81=3^4, the full product has 2+4=6 factors of 3. The answer is D.", "7! 中，3 和 6 各贡献一个因数 3。因为 81=3^4，所以整个乘积含有 2+4=6 个因数 3。答案是 D。"),
        [82, 797, 469, 825], [rect(339, 802, 378, 823)], ["81 = 3⁴", "3² × 3⁴ = 3⁶"])
    ], practice(tr("5!+6!+7!을 나누는 가장 큰 2의 거듭제곱을 2^k라고 하겠습니다. k를 구하세요.", "The largest power of 2 that divides 5!+6!+7! is 2^k. What is k?", "能整除 5!+6!+7! 的最大 2 的幂是 2^k。k 等于多少？"), 3, tr("합은 5!(1+6+42)=5!×49입니다. 5!에는 2가 세 개의 인수로 포함되고 49는 홀수이므로 k=3입니다.", "5!+6!+7!=5!(1+6+42)=5!×49. Since 5! contains three factors of 2 and 49 is odd, k=3.", "5!+6!+7!=5!(1+6+42)=5!×49。5! 含有 3 个因数 2，而 49 是奇数，所以 k=3。"))),
    lesson(12, "algebra", "integer-counts-after-percent-changes", tr("남학생과 여학생", "Boys and Girls", "男生和女生"), tr("퍼센트를 전체 인원수의 변화로 바꾸어 보세요.", "Translate the percentages into changes in the total.", "把百分比换成总人数的变化。"), [
      step(tr("변화를 식으로", "Write the changes", "写出人数变化"),
        tr("남학생은 20% 늘고 여학생은 20% 줄어요. 처음 인원을 5b명, 5g명이라 두면 변화량은 b−g=1이에요.", "Boys rise by 20% and girls fall by 20%. Let the original counts be 5b and 5g; then b−g=1.", "男生增加20%，女生减少20%。设原来有5b名男生和5g名女生，则b−g=1。"),
        [81, 124, 648, 178], [line(407, 139, 522, 139), line(87, 155, 188, 155)], ["5b, 5g", "b − g = 1"]),
      step(tr("새 인원수", "Find the new total", "求新总人数"),
        tr("새 인원수=6b+4g=10g+6. 보기에서 맞는 값은 26명이고, 처음에는 남학생 15명, 여학생 10명이에요.", "New total=6b+4g=10g+6. The matching choice is 26: 15 boys and 10 girls become 18 and 8.", "新总人数=6b+4g=10g+6。选项中符合的是26人：原来15名男生和10名女生变为18人和8人。"),
        [82, 233, 381, 257], [rect(152, 236, 192, 254)], ["6b + 4g = 10g + 6", "18 + 8 = 26"])
    ], practice(tr("남학생은 20% 늘고 여학생은 20% 줄어요. 처음 남학생이 35명, 여학생이 25명이면 새 인원수는 몇 명인가요?", "Boys increase by 20% and girls decrease by 20%. If there are initially 35 boys and 25 girls, what is the new total?", "男生增加20%，女生减少20%。原有35名男生和25名女生，现在共有多少人？"), 62, tr("남학생은 42명, 여학생은 20명이에요. 42+20=62명이에요.", "There are 42 boys and 20 girls. 42+20=62.", "现在有42名男生和20名女生。42+20=62。"))),
    lesson(13, "geometry", "recover-volume-from-three-face-areas", tr("직육면체의 부피", "Cuboid Volume", "长方体体积"), tr("서로 다른 세 면의 넓이 곱은 부피의 제곱이에요.", "The product of three adjacent face areas is the volume squared.", "三个相邻面的面积之积等于体积的平方。"), [
      step(tr("세 면의 넓이", "Find the face areas", "求三个面的面积"),
        tr("밑면의 넓이는 120÷2=60, 다른 두 면은 120÷3=40, 120÷5=24예요.", "The three face areas are 120÷2=60, 120÷3=40, and 120÷5=24.", "三个面的面积分别是120÷2=60、120÷3=40和120÷5=24。"),
        [79, 379, 471, 515], [line(109, 475, 109, 507), line(241, 465, 241, 506), line(394, 430, 394, 507)], ["120 ÷ 2 = 60", "120 ÷ 3 = 40", "120 ÷ 5 = 24"]),
      { ...step(tr("부피 구하기", "Find the volume", "求体积"),
        tr("부피²=60×40×24=57600. 부피=√57600=240세제곱미터예요.", "Volume²=60×40×24=57600. Volume=√57600=240 cubic metres.", "体积²=60×40×24=57600。体积=√57600=240立方米。"),
        [82, 517, 496, 545], [rect(426, 522, 484, 541)], []), math: ["<msqrt><mrow><mn>60</mn><mo>×</mo><mn>40</mn><mo>×</mo><mn>24</mn></mrow></msqrt><mo>=</mo><mn>240</mn>"] }
    ], practice(tr("직육면체의 서로 다른 세 면의 넓이가 30, 24, 20제곱미터예요. 부피는 몇 세제곱미터인가요?", "Three adjacent face areas of a cuboid are 30, 24, and 20 square metres. Find its volume.", "一个长方体三个相邻面的面积分别是30、24和20平方米。它的体积是多少立方米？"), 120, tr("부피²=30×24×20=14400이므로 부피는 120세제곱미터예요.", "Volume²=30×24×20=14400, so the volume is 120 cubic metres.", "体积²=30×24×20=14400，所以体积是120立方米。"))),
    lesson(14, "counting", "reason-from-a-conditional-statement", tr("누가 모자를 쓸까?", "Who Wears a Hat?", "谁戴帽子？"), tr("조건문 하나가 참이 되려면 앞부분이 거짓일 수도 있어요.", "An implication can be true when its first condition is false.", "条件句的前件为假时，整个条件句也成立。"), [
      step(tr("칼의 말", "Carl's statement", "卡尔的话"),
        tr("밥에게 모자가 없다면 칼에게 모자가 있어야 합니다. 칼에게 모자가 없으므로 밥에게는 모자가 있어야 합니다.", "If Bob had no hat, Carl would have one. Carl has no hat, so Bob must have one.", "如果鲍勃没有帽子，卡尔就会有帽子。卡尔没有帽子，所以鲍勃一定有帽子。"),
        [82, 584, 648, 635], [line(85, 615, 550, 615)], []),
      step(tr("확실한 사람", "Who is certain?", "谁一定戴帽子？"),
        tr("첫째 규칙은 알렉스에게 모자가 없을 때 밥에게 모자가 있어야 한다고 합니다. 밥에게는 이미 모자가 있으므로 알렉스의 모자 유무는 어느 쪽이어도 됩니다.", "The first rule requires Bob to have a hat when Alex has none. Bob already has a hat, so either choice for Alex works.", "第一条规则要求：亚历克斯没有帽子时，鲍勃必须有帽子。鲍勃已经有帽子，所以亚历克斯戴不戴帽子都可以。"),
        [82, 698, 386, 782], [rect(84, 760, 180, 778)], [])
    ], practice(tr("알렉스: ‘내가 모자를 쓰면 벤도 써.’ 벤: ‘카라가 모자를 안 쓰면 나는 써.’ 카라는 안 써요. 모자를 쓴다고 확실히 말할 수 있는 사람은 몇 명인가요?", "Alex: “If I wear a hat, Ben does too.” Ben: “If Cara wears no hat, I wear one.” Cara wears no hat. How many people are certain to wear a hat?", "亚历克斯：“如果我戴帽子，本也戴。”本：“如果卡拉没戴帽子，我就戴。”卡拉没戴帽子。能确定戴帽子的人有几位？"), 1, tr("카라가 안 쓰므로 벤은 써야 해요. 알렉스는 확실하지 않으니 답은 1명이에요.", "Since Cara wears no hat, Ben must wear one. Alex is uncertain, so the answer is 1.", "卡拉没戴帽子，所以本一定戴帽子。亚历克斯不确定，因此答案是1人。"))),
    lesson(15, "geometry", "unfold-a-shortest-reflected-path", tr("접힌 길 펴기", "Unfold the Path", "展开路径"), tr("닿는 변을 따라 정사각형을 펼쳐 보세요.", "Unfold the squares across each side the path touches.", "沿着路径接触的边展开正方形。"), [
      { ...step(tr("지그재그 경로 따라가기", "Trace the zigzag route", "沿折线路径找出接触点"),
        tr("A에서 출발해 위쪽 변 BC, 아래쪽 변 AD, 다시 위쪽 변 BC를 거쳐 D에 도착해요. 경로는 네 선분으로 이루어져요.", "Starting at A, the path touches top side BC, bottom side AD, then BC again before reaching D. This makes four line segments.", "从 A 出发，路径依次碰到上边 BC、下边 AD、再碰到上边 BC，最后到达 D。路径由四条线段组成。"),
        [82, 201, 171, 275], [[[101, 263], [123, 208], [134, 263], [134, 208], [156, 263]]], []), diagram: foldedRoute },
      { ...step(tr("네 칸을 펼쳐 경계 표시하기", "Unfold four squares and mark crossings", "展开四个方格并标出穿越点"),
        tr("닿는 변을 대칭축으로 삼아 네 선분을 한 칸씩 펼쳐요. 대칭이동해도 길이는 같아요. 펼친 그림의 선분 AD′는 세 경계를 모두 지나므로 접으면 원래 조건을 만족해요.", "Reflect each successive segment across the side it touches to unfold the four squares. Reflection preserves length. Segment AD′ crosses all three joins, so it meets the original conditions when folded back.", "以每次碰到的边为对称轴，逐段翻折，展开四个正方形。轴对称保持长度不变。线段 AD′ 穿过三条分界线，折回后符合原题的条件。"),
        [82, 201, 171, 275], [rect(120, 205, 126, 211), rect(131, 260, 137, 266), rect(131, 205, 137, 211)], []), diagram: crossingStrip },
      { ...step(tr("펼친 직선의 길이", "Measure the straight segment", "求展开后的直线长度"),
        tr("A와 D′를 잇는 선분이 두 점 사이에서 가장 짧아요. 가로 1, 세로 4인 직각삼각형의 빗변이므로 피타고라스 정리로 길이는 √17이에요.", "Segment AD′ is the shortest path between the two points. It is the hypotenuse of a right triangle with legs 1 and 4, so the Pythagorean theorem gives √17.", "线段 AD′ 是两点之间最短的路径。它是两条直角边分别长 1 和 4 的直角三角形的斜边，根据勾股定理，长度为 √17。"),
        [82, 294, 441, 324], [rect(384, 300, 430, 320)], ["1² + 4² = 17", "√17"]), diagram: unfoldedPath }
    ], practice(tr("미로 길이 평행한 두 벽 사이를 반사하며 갑니다. 펼친 그림에서 길은 가로 3미터, 세로 4미터인 직사각형의 맞은편 꼭짓점을 잇습니다. 가장 짧은 길의 길이는 얼마인가요?", "A maze path reflects between parallel sides. In the unfolded diagram, it joins opposite corners of a rectangle measuring 3 metres by 4 metres. What is the shortest path length?", "迷宫路径在两条平行边之间反射。在展开图中，路径连接一个长3米、宽4米的长方形的两个对角顶点。最短路径有多长？"), 5, tr("펼친 그림에서 가장 짧은 길은 직사각형의 대각선입니다. 길이는 √(3²+4²)=5미터입니다.", "In the unfolded diagram, the shortest path is the rectangle’s diagonal: √(3²+4²)=5 metres.", "在展开图中，最短路径是长方形的对角线：√(3²+4²)=5米。"))),
    lesson(16, "number", "largest-proper-divisor", tr("가장 큰 진약수", "Largest Proper Divisor", "最大真因数"), tr("가장 큰 진약수를 n에서 빼서 조건에 넣으세요.", "Subtract the largest proper divisor from n and use the condition.", "用n减去最大真因数，再利用条件。"), [
      step(tr("약수 후보 찾기", "Find divisor candidates", "找因数候选"),
        tr("가장 큰 진약수를 d=n−6이라 두면 d는 n을 나누므로 d는 6의 약수예요.", "Let the largest proper divisor be d=n−6. Since d divides n, d must divide 6.", "设最大真因数为d=n−6。因为d整除n，所以d也整除6。"),
        [82, 331, 630, 365], [line(388, 347, 590, 347)], ["d = n − 6", "d ∣ 6"]),
      step(tr("후보 확인", "Check the candidates", "检查候选值"),
        tr("d=1,2,3,6이면 n=7,8,9,12예요. 7, 9, 12는 조건에 맞고 8의 최대 진약수는 4예요.", "The candidates are n=7, 8, 9, 12. The valid ones are 7, 9, 12; 8 has largest proper divisor 4.", "候选值为n=7、8、9、12。符合条件的是7、9、12；8的最大真因数是4。"),
        [82, 405, 464, 431], [rect(254, 412, 286, 427)], ["n = 7, 8, 9, 12", "n = 7, 9, 12"])
    ], practice(tr("n=18일 때 가장 큰 진약수와 n의 차는 얼마인가요?", "For n=18, what is the difference between n and its largest proper divisor?", "当n=18时，n与它的最大真因数相差多少？"), 9, tr("18의 가장 큰 진약수는 9예요. 차는 18−9=9예요.", "The largest proper divisor of 18 is 9, so the difference is 18−9=9.", "18的最大真因数是9，所以差是18−9=9。"))),
    lesson(17, "data", "equally-likely-drawing-positions", tr("두 번째 차례", "The Second Turn", "第二个回合"), tr("과일이 각 차례에 있을 가능성은 같아요.", "The fruit is equally likely to be in any position.", "水果落在每个位置的可能性相同。"), [
      step(tr("이기는 차례", "Winning positions", "获胜的位置"),
        tr("다섯 차례 중 둘째가 이기는 자리는 2번째와 4번째예요.", "Among five positions, the second player wins at positions 2 and 4.", "五个位置中，第二位玩家在第2和第4个位置获胜。"),
        [82, 458, 648, 514], [line(87, 506, 380, 506)], ["1, 2, 3, 4, 5"]),
      step(tr("확률", "Find the probability", "求概率"),
        tr("가능한 자리는 다섯 개이고 이기는 자리는 두 개예요. 확률=2/5.", "There are five equally likely positions and two winning ones. Probability=2/5.", "五个位置等可能，其中两个位置获胜。概率=2/5。"),
        [82, 567, 455, 592], [rect(83, 573, 126, 590)], ["2/5"])
    ], practice(tr("과일은 일곱 자리 중 어디에나 같은 확률로 놓입니다. 둘째 사람이 이기는 자리는 몇 개인가요?", "Fruit is equally likely to be in any of 7 positions. How many positions let the second player win?", "水果等可能地放在7个位置中的任意一个。第二位玩家有几个获胜位置？"), 3, tr("둘째 사람은 짝수 번째 자리인 2, 4, 6번에서 이깁니다. 따라서 이기는 자리는 3개입니다.", "The second player wins in the even positions: 2, 4, and 6. That gives 3 winning positions.", "第二位玩家在偶数位置获胜：第2、4、6位。因此有3个获胜位置。"))),
    lesson(18, "geometry", "use-a-shared-vertical-segment-to-find-area", tr("두 정사각형과 삼각형", "Two Squares and a Triangle", "两个正方形与三角形"), tr("두 삼각형의 넓이를 함께 구해 보세요.", "Add the areas of the two triangles.", "把两个三角形的面积相加。"), [
      step(tr("좌표와 높이", "Set coordinates", "设定坐标"),
        tr("작은 정사각형의 한 변을 a, 큰 변을 b라 해요. O=(0,0), P=(a,a), Q=(a+b,b)예요.", "Let the square sides be a and b. Set O=(0,0), P=(a,a), and Q=(a+b,b).", "设两个正方形的边长为a和b。取O=(0,0)、P=(a,a)、Q=(a+b,b)。"),
        [81, 679, 217, 763], [[[86, 754], [139, 701], [207, 687], [86, 754]]], ["O = (0, 0)", "P = (a, a)", "Q = (a + b, b)"]),
      { ...step(tr("넓이 더하기", "Add the triangle areas", "相加三角形面积"),
        tr("x=a에서 QO의 높이는 ab/(a+b)이에요. 세로 차는 a²/(a+b)이고, 가로 길이의 합은 a+b예요.", "At x=a, QO has height ab/(a+b). The vertical gap is a²/(a+b), and the horizontal spans total a+b.", "在x=a处，QO的高度为ab/(a+b)。竖直间距为a²/(a+b)，两段水平长度之和为a+b。"),
        [81, 679, 217, 763], [[[86, 754], [139, 701], [207, 687], [86, 754]], line(139, 701, 139, 725)], []), math: ["<mi>a</mi><mo>−</mo><mfrac><mrow><mi>a</mi><mi>b</mi></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow></mfrac>"] },
      { ...step(tr("삼각형 넓이", "Find the area", "求三角形面积"),
        tr("삼각형 넓이=½×a²/(a+b)×(a+b)=a²/2예요.", "Triangle area=½×a²/(a+b)×(a+b)=a²/2.", "三角形面积=½×a²/(a+b)×(a+b)=a²/2。"),
        [81, 679, 217, 763], [[[86, 754], [139, 701], [139, 725], [86, 754]], [[139, 725], [139, 701], [207, 687], [139, 725]]], []), math: ["<mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>×</mo><mfrac><mrow><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow></mfrac><mo>×</mo><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac>"] }
    ], practice(tr("첫째 정사각형의 한 변은 3이고 왼쪽 아래 꼭짓점은 O=(0,0)입니다. 둘째 정사각형의 한 변은 5이며, 같은 밑변 위에서 첫째 정사각형의 바로 오른쪽에 놓입니다. O와 두 정사각형의 오른쪽 위 꼭짓점이 이루는 삼각형의 넓이는 얼마인가요?", "The first square has side 3 and bottom-left corner O=(0,0). A second square, with side 5, sits directly to its right on the same baseline. Find the area of the triangle formed by O and the two top-right corners.", "第一个正方形边长为3，左下角是 O=(0,0)。第二个正方形边长为5，沿同一底边紧挨着放在它的右侧。求 O 与两个正方形的右上角组成的三角形面积。"), 4.5, tr("두 꼭짓점은 (3,3)과 (8,5)입니다. 삼각형의 넓이는 |3×5−3×8|÷2=4.5입니다.", "The two corners are (3,3) and (8,5). The triangle’s area is |3×5−3×8|÷2=4.5.", "两个顶点的坐标是 (3,3) 和 (8,5)。三角形面积为 |3×5−3×8|÷2=4.5。"))),
    lesson(19, "number", "bound-a-nested-square-root", tr("겹친 제곱근", "Nested Radicals", "嵌套根式"), tr("안쪽 값이 4와 5 사이인지 확인하세요.", "Check whether the innermost value lies between 4 and 5.", "先检查最内层的值是否在4和5之间。"), [
      step(tr("안쪽부터 보기", "Start inside", "从内层开始"),
        tr("√20은 4와 5 사이예요. 어떤 t가 4<t<5를 만족한다고 해요.", "√20 lies between 4 and 5. Suppose a term t satisfies 4<t<5.", "√20介于4和5之间。设某一层的值t满足4<t<5。"),
        [82, 188, 301, 256], [rect(263, 217, 294, 239)], ["4 < √20 < 5"]),
      step(tr("범위 유지", "Keep the same bounds", "保持范围"),
        tr("4< t <5이면 4<√(20+t)<5예요. 이 범위는 바깥층에도 이어져요.", "If 4<t<5, then 4<√(20+t)<5. The same bounds hold at every outer layer.", "若4<t<5，则4<√(20+t)<5。这个范围对每一层外层都成立。"),
        [83, 190, 303, 254], [line(96, 195, 291, 195)], ["24 < 20 + t < 25", "4 < √(20 + t) < 5"])
    ], practice(tr("다섯 겹의 제곱근 √(30+√(30+√(30+√(30+√30))))의 정수 부분은 얼마인가요?", "What is the integer part of √(30+√(30+√(30+√(30+√30))))?", "五层根式√(30+√(30+√(30+√(30+√30))))的整数部分是多少？"), 5, tr("√30은 5와 6 사이예요. 5<t<6이면 5<√(30+t)<6이므로 모든 층의 값이 5와 6 사이예요.", "√30 is between 5 and 6. If 5<t<6, then 5<√(30+t)<6, so every layer stays in that range.", "√30介于5和6之间。若5<t<6，则5<√(30+t)<6，因此每一层都在这个范围内。"))),
    lesson(20, "algebra", "order-of-operations-and-divisibility", tr("분수식과 정수", "Fractions and Integers", "分数与整数"), tr("두 식을 더한 뒤 나눗셈을 먼저 계산하세요.", "Add the equations, remembering division comes first.", "先把两个等式相加，并注意先算除法。"), [
      step(tr("식 더하기", "Add the equations", "相加两个等式"),
        tr("두 식은 a+b÷c=11, b+a÷c=14예요. 더하면 25=(a+b)(1+1÷c)예요.", "The equations are a+b÷c=11 and b+a÷c=14. Adding gives 25=(a+b)(1+1÷c).", "两个等式是 a+b÷c=11 和 b+a÷c=14。相加得 25=(a+b)(1+1÷c)。"),
        [81, 310, 639, 389], [line(369, 330, 603, 330), line(86, 365, 153, 365)], ["a + b ÷ c = 11", "b + a ÷ c = 14"]),
      { ...step(tr("나누어떨어짐", "Use divisibility", "利用整除"),
        tr("두 식의 결과가 정수이므로 b÷c=11−a와 a÷c=14−b도 정수예요. 따라서 a와 b는 c의 배수예요. 아래 식에서 c+1은 25의 약수이므로 c=4 또는 24예요.", "Since 11−a and 14−b are integers, a and b are multiples of c. The quotient below is an integer, so c+1 divides 25. That leaves c=4 or 24.", "两个等式的结果都是整数，所以 b÷c=11−a 和 a÷c=14−b 也是整数。因此 a、b 都是 c 的倍数。由下式可知 c+1 是 25 的因数，所以 c=4 或 24。"),
        [82, 310, 639, 389], [line(202, 386, 263, 386)], []), math: ["<mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mrow><mi>c</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>25</mn></mrow><mrow><mi>c</mi><mo>+</mo><mn>1</mn></mrow></mfrac>"] },
      step(tr("불가능한 값 제외", "Reject an impossible value", "排除不可能值"),
        tr("c=24이면 a≥24여서 첫 식과 맞지 않아요. c=4에서는 a=8, b=12가 두 식을 만족해요. 8+12÷4=11, 12+8÷4=14예요. 따라서 (a+b)÷c=5예요.", "If c=24, then a≥24, which cannot fit the first equation. For c=4, a=8 and b=12 satisfy both: 8+12÷4=11 and 12+8÷4=14. Thus (a+b)÷c=5.", "若 c=24，则 a≥24，与第一个等式不符。c=4 时，a=8、b=12 满足两个等式：8+12÷4=11，12+8÷4=14。因此 (a+b)÷c=5。"),
        [82, 490, 464, 515], [rect(425, 494, 456, 512)], ["c + 1 = 5 or 25", "25 ÷ 5 = 5"])
    ], practice(tr("양의 정수 a,b,c가 a+b÷c=7, b+a÷c=8을 만족합니다. c+1을 구하세요.", "Given a+b÷c=7 and b+a÷c=8, where a, b, and c are positive integers, find c+1.", "已知 a+b÷c=7 且 b+a÷c=8，其中 a、b、c 都是正整数，求 c+1。"), 3, tr("두 식을 더해 정리하면 (a+b)÷c=15÷(c+1)입니다. 정수 조건에서 c는 2, 4, 14예요. c=14이면 a≥14>7이라 불가능해요. c=4이면 a+b=12, 4a+b=28이 되어 3a=16이라 불가능해요. c=2일 때 a=4, b=6이 두 식을 만족하므로 c+1=3입니다.", "Adding and rearranging gives (a+b)÷c=15÷(c+1), so c is 2, 4, or 14. If c=14, then a≥14>7, impossible. For c=4, a+b=12 and 4a+b=28, so 3a=16, impossible for an integer a. For c=2, a=4 and b=6 satisfy both equations, giving c+1=3.", "两式相加整理得 (a+b)÷c=15÷(c+1)，所以 c 为 2、4 或 14。若 c=14，则 a≥14>7，不可能。若 c=4，则 a+b=12 且 4a+b=28，得到 3a=16，不可能。若 c=2，则 a=4、b=6 满足两个等式，因此 c+1=3。"))),
    lesson(21, "number", "sum-and-product-of-powers-of-two", tr("약수의 곱", "Product of Divisors", "因数之积"), tr("2의 거듭제곱 약수를 지수로 나타내세요.", "Write each power-of-two divisor using its exponent.", "用指数表示每个2的幂因数。"), [
      step(tr("약수 나열", "List the divisors", "列出因数"),
        tr("1024=2¹⁰이므로 양의 약수는 2⁰, 2¹, …, 2¹⁰이에요.", "Since 1024=2¹⁰, its positive divisors are 2⁰, 2¹, …, 2¹⁰.", "因为1024=2¹⁰，它的正因数是2⁰、2¹、……、2¹⁰。"),
        [82, 594, 641, 660], [line(257, 610, 619, 610)], ["1 + 2 + … + 2¹⁰ = 2¹¹ − 1", "0 + 1 + … + 10 = 55"]),
      step(tr("합과 곱", "Find sum and product", "求和与乘积"),
        tr("약수의 합 a=2¹¹−1이에요. 곱 b=2^(0+1+…+10)=2⁵⁵=(a+1)⁵예요.", "The divisor sum is a=2¹¹−1. Their product is b=2^(0+1+…+10)=2⁵⁵=(a+1)⁵.", "因数和a=2¹¹−1。因数之积b=2^(0+1+…+10)=2⁵⁵=(a+1)⁵。"),
        [82, 666, 574, 699], [rect(212, 674, 309, 693)], ["b = 2⁵⁵ = (2¹¹)⁵ = (a + 1)⁵"])
    ], practice(tr("64의 모든 양의 약수를 곱하면 얼마인가요?", "What is the product of all positive divisors of 64?", "64的所有正因数之积是多少？"), 2097152, tr("64의 약수는 2⁰부터 2⁶까지예요. 곱은 2^(0+1+…+6)=2²¹=2097152예요.", "The divisors are 2⁰ through 2⁶. Their product is 2^(0+1+…+6)=2²¹=2097152.", "64的因数是2⁰到2⁶。乘积为2^(0+1+…+6)=2²¹=2097152。"))),
    lesson(22, "algebra", "split-an-absolute-value-equation", tr("절댓값 방정식", "An Absolute-Value Equation", "绝对值方程"), tr("x가 양수인지 음수인지 나누어 보세요.", "Split into the cases x>0 and x<0.", "分成x>0和x<0两种情况。"), [
      { ...step(tr("양수인 경우", "When x is positive", "当x为正数"),
        tr("x>0이면 2−x=ax라서 x=2/(a+1)이에요. 양수이려면 a>−1이에요.", "For x>0, 2−x=ax gives x=2/(a+1), positive when a>−1.", "当x>0时，2−x=ax，得x=2/(a+1)。要使x为正，需a>−1。"),
        [80, 720, 640, 783], [line(86, 754, 230, 754)], []), math: ["<mi>x</mi><mo>=</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mi>a</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mo>&gt;</mo><mn>0</mn>"] },
      { ...step(tr("음수인 경우", "When x is negative", "当x为负数"),
        tr("x<0이면 2+x=ax라서 x=2/(a−1)이에요. 음수이려면 a<1이에요.", "For x<0, 2+x=ax gives x=2/(a−1), negative when a<1.", "当x<0时，2+x=ax，得x=2/(a−1)。要使x为负，需a<1。"),
        [80, 720, 640, 783], [line(86, 754, 230, 754)], []), math: ["<mi>x</mi><mo>=</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mi>a</mi><mo>−</mo><mn>1</mn></mrow></mfrac><mo>&lt;</mo><mn>0</mn>"] },
      step(tr("해가 두 개인 범위", "When there are two solutions", "恰有两个解的范围"),
        tr("x=0은 해가 아니에요. 두 경우가 모두 가능할 때는 −1<a<1이므로 해가 두 개예요.", "x=0 is not a solution. Both cases work exactly when −1<a<1, giving two solutions.", "x=0不是解。恰在−1<a<1时两种情况都成立，因此有两个解。"),
        [82, 798, 480, 829], [rect(168, 803, 231, 820)], ["a > −1", "a < 1", "−1 < a < 1"])
    ], practice(tr("방정식 2−|x|=0·x의 실수 해는 몇 개인가요?", "How many real solutions does 2−|x|=0·x have?", "方程2−|x|=0·x有几个实数解？"), 2, tr("x>0이면 x=2이고, x<0이면 x=−2예요. 따라서 해는 두 개예요.", "For x>0, x=2; for x<0, x=−2. There are 2 solutions.", "当x>0时，x=2；当x<0时，x=−2。因此有2个解。"))),
    lesson(23, "number", "account-for-shared-vertices-in-a-sum", tr("공유 꼭짓점", "Shared vertices", "共享顶点"), tr("공유된 두 수는 전체 합에서 두 번 더해져요.", "The two shared labels are counted twice in the total.", "两个共享数字在总和中各被计算了两次。"), [
      step(tr("전체 합", "Total sum", "总和"),
        tr("모든 수의 합은 55이고, 공유 꼭짓점 u와 v는 두 번씩 더해져요.", "All labels add to 55; the shared vertices u and v are counted twice.", "所有数字之和为55，共享顶点 u 和 v 各被计算两次。"),
        [79, 215, 296, 298], [rect(148, 253, 160, 266), rect(216, 252, 228, 265)], ["1 + 2 + … + 10 = 55"]),
      step(tr("최솟값", "Lower bound", "下界"),
        tr("세 정사각형의 합을 S라 하면 3S=55+u+v≥58이므로 S≥20이에요.", "If each square sums to S, then 3S=55+u+v≥58, so S≥20.", "若每个正方形的和为 S，则 3S=55+u+v≥58，因此 S≥20。"),
        [79, 215, 296, 298], [rect(148, 253, 160, 266), rect(216, 252, 228, 265)], ["3S = 55 + u + v", "3S ≥ 58"]),
      { ...step(tr("배치", "Arrangement", "排列"),
        tr("공유 꼭짓점에는 1과 4를 놓습니다. 세 정사각형의 나머지 꼭짓점에는 각각 (2,7,10), (6,9), (3,5,8)을 놓습니다. 각 정사각형의 합은 20입니다.", "Use shared labels 1 and 4. Put (2,7,10), (6,9), and (3,5,8) in the remaining vertices. Each square totals 20.", "共用顶点标为 1 和 4。其余顶点分别放入 (2,7,10)、(6,9) 和 (3,5,8)。每个正方形的数字总和都是 20。"),
        [79, 214, 296, 298], [[[89, 260], [121, 227], [154, 260], [121, 292], [89, 260]], [[154, 260], [188, 227], [221, 260], [188, 292], [154, 260]], [[221, 260], [254, 227], [286, 260], [254, 292], [221, 260]]], []), diagram: labelledSquares }
    ], practice(tr("세 정사각형의 꼭짓점 수 합이 각각 18이에요. 공유 꼭짓점 수는 4와 7이고 다른 수는 반복되지 않아요. 서로 다른 수의 합은 얼마인가요?", "Three squares each sum to 18. Their shared labels are 4 and 7, with no other repeats. Find the sum of the distinct labels.", "三个正方形的顶点数字之和都是18。共享数字为4和7，没有其他重复数字。求不同数字之和。"), 43, tr("세 정사각형 합은 54예요. 공유 수 4와 7만 한 번씩 중복되므로 서로 다른 수의 합은 54−4−7=43이에요.", "The three sums total 54. Remove one extra count each for shared labels 4 and 7: 54−4−7=43.", "三个正方形的和共为54。共享数字4和7各多算了一次，因此不同数字之和为54−4−7=43。"))),
    lesson(24, "geometry", "planes-through-cube-vertices", tr("정육면체 꼭짓점을 세 개 이상 지나는 평면", "Planes through at least three cube vertices", "经过至少三个正方体顶点的平面"), tr("공간 대각선, 면, 모서리의 관계를 살펴보세요.", "Consider body diagonals, faces, and triples of vertices.", "考虑体对角线、面以及顶点组合。"), [
      { ...step(tr("공간 대각선", "Body diagonals", "体对角线"),
        tr("공간 대각선 하나와 세 번째 꼭짓점을 지나는 평면은 그 꼭짓점의 맞은편 꼭짓점도 지나가요. 네 대각선에서 둘을 고르는 방법은 6가지예요.", "A plane through a body diagonal and a third vertex also contains its opposite. Choosing two of four diagonals gives 6 planes.", "经过一条体对角线和第三个顶点的平面，也经过该顶点的对顶点。从四条体对角线中选两条有6种。"),
        [81, 351, 538, 394], [line(275, 374, 492, 374)], ["4 × 3 ÷ 2 = 6"]), diagram: cubeDiagonals },
      { ...step(tr("면", "Faces", "面"),
        tr("공간 대각선을 포함하지 않는 평면이 모서리 하나를 지나면, 맞은편의 평행한 모서리도 지나며 정육면체의 한 면이 돼요. 이런 면은 6개예요.", "A plane through an edge but no body diagonal contains the parallel opposite edge, forming a face. There are 6 faces.", "经过一条棱但不含体对角线的平面，也经过与之平行的对棱，因此构成一个面。共有6个面。"),
        [81, 351, 538, 394], [line(84, 390, 503, 390)], ["6"]), diagram: cubeFaces },
      { ...step(tr("모서리 잘라내기", "Corner cuts", "切角平面"),
        tr("면의 대각선은 좌표합의 홀짝성을 유지합니다. 어느 한쪽 홀짝성의 꼭짓점 네 개 중 세 개를 골라 모서리 하나를 잘라내면 됩니다. 그러한 평면은 8개이며, 합은 20입니다.", "Face diagonals keep coordinate-sum parity. Any 3 of either parity's 4 vertices cut off a corner, giving 8 planes. Total: 20.", "面上的对角线保持坐标和的奇偶性。从坐标和为偶数或奇数的四个顶点中任取三个，都会截去一个角，共有 8 个平面。总数为 20。"),
        [81, 397, 481, 425], [rect(424, 405, 464, 423)], ["6 + 6 + 8 = 20"]), diagram: cubeTriangle }
    ], practice(tr("정육면체의 공간 대각선은 몇 개인가요?", "How many body diagonals does a cube have?", "正方体有多少条体对角线？"), 4, tr("공간 대각선은 서로 마주 보는 꼭짓점 쌍을 이어요. 정육면체에는 그런 쌍이 4개 있어요.", "Each body diagonal joins a pair of opposite vertices. A cube has 4 such pairs.", "每条体对角线连接一对相对顶点。正方体有4对这样的顶点。"))),
    lesson(25, "algebra", "product-of-quadratic-roots", tr("네 직선과 포물선", "Four lines and a parabola", "四条直线与抛物线"), tr("각 직선과 포물선의 교점의 x좌표 곱을 이용해요.", "Use the product of the x-coordinates where each line meets the parabola.", "利用每条直线与抛物线交点的横坐标之积。"), [
      step(tr("한 직선의 교점", "Intersections for one line", "一条直线的交点"),
        tr("네 직선은 모두 포물선과 두 점에서 만나야 하므로 수직선은 없어요. y=mx라 두면 x²−mx−2=0이고, 두 근의 곱은 −2예요.", "All four lines must meet the parabola twice, so none is vertical. For y=mx, x²−mx−2=0, whose roots multiply to −2.", "四条直线都必须与抛物线相交于两点，因此没有竖直线。令 y=mx，则 x²−mx−2=0，两根之积为−2。"),
        [80, 448, 647, 505], [line(85, 484, 209, 484)], ["x² − mx − 2 = 0", "x₁ × x₂ = −2"]),
      step(tr("네 직선의 결과", "Across four lines", "四条直线的结果"),
        tr("네 직선 각각에서 두 근의 곱이 −2이므로, 모든 교점의 x좌표를 곱하면 (−2)⁴=16이에요.", "Each line contributes a root product of −2, so the product across all four lines is (−2)⁴=16.", "每条直线对应的两根之积都是−2，因此四条直线所有交点横坐标的乘积为(−2)⁴=16。"),
        [80, 561, 504, 589], [rect(82, 567, 123, 585)], ["(−2)⁴ = 16"])
    ], practice(tr("포물선 y=x²−3과 원점을 지나는 서로 다른 비수직선 세 개의 교점 x좌표를 모두 곱하면 얼마인가요?", "Find the product of all intersection x-coordinates for three distinct nonvertical lines through the origin and y=x²−3.", "求三条不同的非竖直原点直线与抛物线 y=x²−3 的所有交点横坐标之积。"), -27, tr("원점을 지나는 직선 y=mx마다 x²−mx−3=0이고 두 근의 곱은 −3이에요. 세 직선의 곱은 (−3)³=−27이에요.", "For y=mx, intersections satisfy x²−mx−3=0, so each pair of roots multiplies to −3. Across three lines: (−3)³=−27.", "直线 y=mx 与抛物线的交点满足 x²−mx−3=0，每对根之积为−3。三条直线的总乘积为(−3)³=−27。"))),
    lesson(26, "algebra", "prime-values-of-a-factored-expression", tr("절댓값이 소수인 정수", "Integers with a prime absolute value", "绝对值为素数的整数"), tr("곱의 절댓값이 소수라면 정수 인수 하나의 절댓값은 1이에요.", "If an integer product has prime absolute value, one factor must have absolute value 1.", "若整数乘积的绝对值是素数，则有一个因子的绝对值必须为1。"), [
      step(tr("인수분해", "Factorization", "因式分解"),
        tr("|n²−2n−3|=|(n−3)(n+1)|예요. 값이 소수이려면 두 인수 중 적어도 하나는 1 또는 −1이어야 해요.", "|n²−2n−3|=|(n−3)(n+1)|. For this to be prime, at least one factor must be 1 or −1.", "|n²−2n−3|=|(n−3)(n+1)|。要使其为素数，至少一个因子必须是1或−1。"),
        [82, 627, 435, 668], [line(254, 648, 334, 648)], ["|(n − 3)(n + 1)|"]),
      step(tr("가능한 정수", "Candidate integers", "候选整数"),
        tr("n−3 또는 n+1이 1이나 −1이면 n은 −2, 0, 2, 4예요. 해당 값은 차례로 5, 3, 3, 5예요.", "Setting n−3 or n+1 to 1 or −1 gives n=−2,0,2,4. The absolute values are 5,3,3,5.", "令 n−3 或 n+1 等于1或−1，可得 n=−2、0、2、4。对应的绝对值依次为5、3、3、5。"),
        [82, 675, 294, 701], [rect(211, 681, 244, 697)], ["n = −2, 0, 2, 4", "5, 3, 3, 5"])
    ], practice(tr("|n²−4n−5|의 값이 소수가 되는 정수 n은 몇 개인가요?", "How many integers n make |n²−4n−5| prime?", "有多少个整数 n 使 |n²−4n−5| 为素数？"), 4, tr("|n²−4n−5|=|(n−5)(n+1)|예요. 인수 중 하나가 1 또는 −1이면 n은 −2, 0, 4, 6이고 값은 7, 5, 5, 7이에요. 따라서 4개예요.", "|n²−4n−5|=|(n−5)(n+1)|. A factor must be ±1, giving n=−2,0,4,6 and values 7,5,5,7: 4 integers.", "|n²−4n−5|=|(n−5)(n+1)|。令一个因子为±1，得到 n=−2、0、4、6，对应值为7、5、5、7，共4个整数。"))),
    lesson(27, "algebra", "integer-roots-and-prime-divisibility", tr("연속한 소수와 정수근", "Consecutive primes and integer roots", "连续素数与整数根"), tr("계수는 양수이고 정수근 x는 소수 b를 나눕니다.", "The coefficients are positive, and the integer root x divides the prime b.", "系数为正，整数根 x 能整除素数 b。"), [
      step(tr("가능한 정수근", "Possible integer roots", "可能的整数根"),
        tr("계수가 모두 양수이므로 정수근은 음수예요. x를 묶으면 x가 소수 b의 약수라는 것을 알 수 있어요. 가능한 근은 −1과 −b예요.", "All coefficients are positive, so an integer root must be negative. Factoring out x shows that x divides the prime b. The candidates are −1 and −b.", "各系数都为正，所以整数根必须为负。提取 x，可知 x 是素数 b 的因数。候选值是 −1 和 −b。"),
        [81, 745, 646, 784], [line(343, 762, 594, 762)], ["x(ax + c) = −b", "x = −1, −b"]),
      step(tr("x가 −1인 경우", "Test x = −1", "检验 x = −1"),
        tr("c=a+b가 돼요. a가 2보다 크면 a와 b가 모두 홀수라 합이 짝수이고, 2보다 커서 소수가 아니에요. 연속한 소수 2, 3, 5는 조건에 맞아요.", "This gives c=a+b. If a>2, both a and b are odd, so the sum is even and greater than 2. The consecutive primes 2, 3 and 5 work.", "得到 c=a+b。若 a>2，a 和 b 都是奇数，和是大于 2 的偶数。连续素数 2、3、5 满足条件。"),
        [81, 745, 646, 784], [line(471, 762, 594, 762)], ["c = a + b", "2 + 3 = 5"]),
      step(tr("x가 −b인 경우", "Test x = −b", "检验 x = −b"),
        tr("c=ab+1이 돼요. a가 2보다 크면 c는 2보다 큰 짝수예요. a=2이면 2×3+1=7인데, 3 다음 소수는 5예요. 가능한 b는 3 하나뿐이에요.", "This gives c=ab+1. If a>2, this is even and greater than 2. If a=2, it gives 7, but the next prime after 3 is 5. The only possible b is 3.", "得到 c=ab+1。若 a>2，则 c 是大于 2 的偶数。若 a=2，算出 7，但 3 后的下一个素数是 5。因此 b 只有 3 这一个值。"),
        [82, 821, 485, 849], [rect(83, 826, 115, 844)], ["c = ab + 1", "2 × 3 + 1 = 7"])
    ], practice(tr("방정식 x²+6x+5=0의 정수근은 몇 개인가요?", "How many integer roots does x²+6x+5=0 have?", "方程 x²+6x+5=0 有几个整数根？"), 2, tr("x²+6x+5=(x+1)(x+5)이므로 근은 -1과 -5, 모두 2개입니다.", "Factor: x²+6x+5=(x+1)(x+5). The roots are -1 and -5, so there are 2.", "因式分解得 x²+6x+5=(x+1)(x+5)。根为 -1 和 -5，共 2 个。"))),
    lesson(28, "number", "find-the-period-of-a-sequence", tr("숫자 합으로 만드는 수열", "A sequence from digit sums", "由数位和生成的数列"), tr("다음 수는 각 자리 숫자의 합에 1을 더한 뒤 제곱합니다.", "Add 1 to the digit sum, then square to get the next term.", "把各位数字之和加 1，再平方，得到下一项。"), [
      step(tr("주기를 찾기", "Find the cycle", "寻找循环"),
        tr("49→196→289→400→25→64→121→25입니다. a₅부터 25→64→121이 반복됩니다.", "The terms are 49→196→289→400→25→64→121→25. From a₅, 25→64→121 repeats.", "数列为 49→196→289→400→25→64→121→25。从 a₅ 起，25→64→121 循环。"),
        [81, 121, 650, 177], [line(322, 138, 384, 138)], ["49 → 196 → 289 → 400", "25 → 64 → 121 → 25"]),
      step(tr("원하는 항 찾기", "Find the target term", "求目标项"),
        tr("주기는 3이고 2019-5=2014를 3으로 나눈 나머지는 1입니다. 따라서 a₂₀₁₉=64입니다.", "The cycle length is 3. Since 2019−5=2014 leaves remainder 1 mod 3, a₂₀₁₉=64.", "循环长度为 3。2019−5=2014 除以 3 余 1，所以 a₂₀₁₉=64。"),
        [81, 249, 407, 277], [rect(209, 253, 247, 270)], ["2019 − 5 = 2014", "2014 = 3 × 671 + 1"])
    ], practice(tr("b₁=37에서 시작하여, 앞 항의 각 자리 숫자의 합에 1을 더한 뒤 제곱하여 다음 항을 얻습니다. b₈을 구하세요.", "Let b₁=37. Each next term is the square of 1 plus the sum of the previous term’s digits. Find b₈.", "设 b₁=37。每一项后续数等于前一项各位数字之和加 1，再取平方。求 b₈。"), 121, tr("수열은 37→121→25→64→121→25→64→121이므로 b₈=121입니다.", "The sequence is 37→121→25→64→121→25→64→121. Therefore, b₈=121.", "数列为 37→121→25→64→121→25→64→121。因此，b₈=121。"))),
    lesson(29, "data", "count-arithmetic-progression-triples", tr("중앙값과 끝값의 평균", "Median and endpoint average", "中位数与端点平均数"), tr("세 수가 서로 다를 때 가운데 수가 양 끝 수의 평균인지 살펴보세요.", "For three distinct values, check when the middle value is the endpoints' average.", "三个数互不相同时，看看中间数何时等于两端数的平均数。"), [
      step(tr("끝값 짝짓기", "Pair the endpoints", "配对两端数"),
        tr("중앙값이 끝값의 평균이려면 두 끝값의 짝홀성이 같아야 합니다. 끝값을 정하면 가운데 정수는 하나로 정해집니다.", "The endpoints must have the same parity; then their midpoint is the unique middle value.", "两端数必须同奇偶；确定两端后，中点就是唯一的中间数。"),
        [81, 300, 647, 364], [line(307, 318, 512, 318), line(90, 336, 450, 336)], ["10 × 9 × 8 ÷ 6 = 120"]),
      step(tr("경우의 수와 확률", "Count and find the probability", "计数并求概率"),
        tr("홀수 끝값 쌍은 10개, 짝수 끝값 쌍도 10개입니다. 유리한 세 쌍은 20개, 전체는 ₁₀C₃=120개이므로 확률은 1/6입니다.", "There are 10 odd endpoint pairs and 10 even ones: 20 favorable triples out of C(10,3)=120, so the probability is 1/6.", "奇数端点对有 10 组，偶数端点对也有 10 组：120 个三数组合中有 20 组符合条件，概率为 1/6。"),
        [81, 377, 458, 402], [rect(170, 384, 213, 399)], ["10 + 10 = 20", "20/120 = 1/6"])
    ], practice(tr("1부터 8까지에서 서로 다른 세 수를 고릅니다. 중앙값이 양 끝 수의 평균인 세 쌍은 몇 개인가요?", "Choose 3 distinct values from 1–8. How many triples have the median equal to the endpoints' average?", "从 1–8 中选 3 个不同的数。有多少组三元组的中位数等于两端数的平均数？"), 12, tr("홀수 끝값 쌍은 ₄C₂=6개, 짝수 끝값 쌍도 6개입니다. 각 쌍마다 가운데 수는 하나이므로 모두 12개입니다.", "There are C(4,2)=6 odd endpoint pairs and 6 even ones. Each gives one middle value, for 12 triples.", "奇数端点对有 C(4,2)=6 组，偶数端点对也有 6 组。每组对应一个中间数，共 12 组。"))),
    lesson(30, "counting", "row-and-column-constraints-on-a-grid", tr("라틴 격자와 같은 합", "Latin grids and equal sums", "拉丁方格与相等的和"), tr("각 행과 열에는 1부터 5까지가 한 번씩 있습니다. 모서리 영역의 최대 합을 따져 보세요.", "Each row and column contains 1–5 once. Bound the sum in each corner region.", "每行每列的 1–5 各出现一次。先估算角落区域的和的上限。"), [
      step(tr("모서리 합의 한계", "Bound a corner sum", "确定角落和的上限"),
        tr("격자의 합은 75이므로 각 영역의 합은 25입니다. 모서리 c가 1 또는 5이면 두 쌍과 안쪽 칸의 합을 더해도 24를 넘을 수 없습니다.", "The grid totals 75, so each region sums to 25. If corner c=1 or 5, the other two pairs and inner cell total at most 24 with c.", "方格总和为 75，所以每个区域的和为 25。若角上的 c=1 或 5，其余两对数和中间格与 c 合计至多为 24。"),
        [82, 552, 179, 649], [[[87, 561], [173, 561], [173, 646], [87, 646], [87, 561]]], ["5 × (1 + 2 + 3 + 4 + 5) = 75", "75 ÷ 3 = 25"]),
      { ...step(tr("꼭짓점 2와 4", "Corners 2 and 4", "顶点为 2 或 4"),
        tr("c가 2 또는 4이면 두 쌍의 합이 모두 최댓값이어야 하며, d=5입니다. 따라서 모서리 열의 5는 가운데 행에 있습니다.", "If c=2 or 4, both pairs must reach their maximum, with d=5. Then the 5 in the corner column must be in the middle row.", "若 c=2 或 4，两对数都必须取最大值，且 d=5。这样，角所在列中的 5 必须位于中间行。"),
        [82, 552, 179, 649], [rect(87, 628, 104, 645), [[87, 595], [104, 595], [104, 612], [121, 612], [121, 629], [138, 629], [138, 645]]], ["2 + 9 + 9 + 5 = 25", "4 + 8 + 8 + 5 = 25"]), diagram: oppositeCorners },
      { ...step(tr("반복을 막아 값 정하기", "Use the no-repeat rule", "利用不重复规则确定数值"),
        tr("왼쪽 아래의 2 때문에 가운데 행의 왼쪽에는 5가 놓입니다. 오른쪽 위가 2 또는 4이면 같은 행에 5가 반복되므로, 가능한 값은 3뿐입니다.", "The 2 in the lower-left puts 5 at the left of the middle row. Upper-right 2 or 4 would repeat 5 there, so only 3 works.", "左下角的 2 使中间行最左边是 5。若右上角是 2 或 4，该行就会重复出现 5，所以只能是 3。"),
        [82, 552, 179, 649], [rect(156, 560, 173, 578), rect(87, 595, 104, 612), rect(156, 595, 173, 612)], ["c ≠ 1, 2, 4, 5", "c = 3"]), diagram: oppositeCorners }
    ], practice(tr("1부터 6까지가 각 행과 열에 한 번씩 들어가는 6×6 라틴 격자를 세 영역으로 나눕니다. 세 영역의 합이 같다면 각 영역의 합은 얼마인가요?", "A 6×6 Latin grid uses 1–6 once in each row and column. If split into 3 equal-sum regions, what is each sum?", "一个 6×6 拉丁方格的每行每列都各含一个 1–6。若分成 3 个和相等的区域，每个区域的和是多少？"), 42, tr("모든 행의 합은 1+2+3+4+5+6=21입니다. 전체 합은 6×21=126이고, 3으로 나누면 각 영역의 합은 42입니다.", "Each row sums to 1+2+3+4+5+6=21, so the grid totals 6×21=126. Divide by 3: each region sums to 42.", "每行之和为 1+2+3+4+5+6=21，整格总和为 6×21=126。除以 3，每个区域的和是 42。")))
  ];
});
