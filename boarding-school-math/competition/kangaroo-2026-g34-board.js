(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2026Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  const pageEnds = [5, 7, 10, 14, 16, 19, 22, 24];
  const answers = "ABEDADACBDEDBCDBCDDCEBBA";
  const questionFrames = [[67, 96, 692, 287],[67, 289, 692, 439],[67, 441, 692, 597],[67, 599, 692, 801],[67, 802, 692, 950],[67, 98, 692, 555],[67, 596, 692, 876],[67, 96, 692, 230],[67, 260, 692, 576],[67, 612, 692, 862],[67, 97, 692, 384],[67, 402, 692, 518],[67, 527, 692, 709],[67, 736, 692, 904],[67, 97, 692, 316],[67, 339, 692, 831],[67, 96, 692, 291],[67, 307, 692, 615],[67, 626, 692, 931],[67, 95, 692, 310],[67, 334, 692, 635],[67, 637, 692, 927],[67, 96, 692, 311],[67, 322, 692, 487]];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 709, 841.92 / 1002]
  });

  const label = (x, y, text) => ["text", { x, y }, text];
  const grid = (values, description) => ({
    viewBox: [0, 0, 102, 99], label: description,
    shapes: [
      ["path", { d: "M8 7H92V91H8Z M36 7V91 M64 7V91 M8 35H92 M8 63H92" }],
      ...values.flatMap((value, index) => value
        ? [label(18 + (index % 3) * 28, 27 + Math.floor(index / 3) * 28, value)]
        : [])
    ]
  });
  const kangarooGrid = {
    viewBox: [0, 0, 102, 99],
    label: tr("회색 흰색 검은색을 한 번씩 넣은 표", "Grid using grey, white and black once per row and column", "每行每列各有一个灰色、白色和黑色的方格"),
    shapes: [
      ...["#9a9a9a", "#fff", "#252525", "#252525", "#9a9a9a", "#fff", "#fff", "#252525", "#9a9a9a"].map((fill, index) =>
        ["rect", { x: 8 + (index % 3) * 28, y: 7 + Math.floor(index / 3) * 28, width: 28, height: 28,
          style: "fill:" + fill + ";stroke:#454545" }]),
      ["path", { d: "M64 35H92V91H36V63H64Z", class: "blue" }]
    ]
  };
  const cutSquares = {
    viewBox: [0, 0, 205, 70],
    label: tr("공통 자르기 뒤 세 장의 정사각형", "The three sheets after the same two cuts", "两刀切过三张正方形纸后的结果"),
    shapes: [
      ["path", { d: "M8 8H58V58H8Z M48 8V58 M8 18H58 M78 12H124V58H78Z M144 8H194V58H144Z M174 8V58 M144 28H194" }],
      ["path", { d: "M8 18H48V58H8Z M48 8H58V18H48Z M78 12H124V58H78Z M144 28H174V58H144Z M174 8H194V28H174Z", class: "blue" }]
    ]
  };
  const switches = {
    viewBox: [0, 0, 174, 111],
    label: tr("2번, 3번, 4번을 누른 뒤의 모양", "Shapes after pressing 2, 3 and 4", "依次按下2、3和4后的图形"),
    shapes: [
      ...["TCTC", "CTCC", "CCTT", "CCCC"].flatMap((row, y) => Array.from(row, (shape, x) => {
        const cx = 50 + 31 * x;
        const cy = 13 + 27 * y;
        return shape === "C" ? ["circle", { cx, cy, r: 8, class: "blue" }]
          : ["path", { d: "M" + cx + " " + (cy - 9) + "l8 15h-16z" }];
      })),
      label(12, 44, "2"), label(12, 71, "3"), label(12, 98, "4")
    ]
  };
  const candyPartial = grid(["", "1", "", "1", "", "2", "", "3", ""],
    tr("이웃한 칸의 합으로 처음 채운 수", "First values found from adjacent sums", "根据相邻方格的总数先填出的数字"));
  const candyFilled = grid(["2", "1", "1", "1", "1", "2", "4", "3", "1"],
    tr("아홉 칸을 모두 채운 사탕 표", "Candy grid with all nine counts", "填满九个数字的糖果方格"));

  return [
    lesson(1, "geometry", "match-a-shape-to-an-outline", tr("빈 모양", "The Blank Shape", "空白处的形状"), tr("빈칸의 테두리를 살펴보세요.", "Look at the outline of the blank space.", "看看空白处的轮廓"), [
      step(tr("테두리 비교하기", "Compare the outlines", "比较轮廓"),
        tr("빈칸은 길고 낮으며, 오른쪽에 튀어나온 부분이 있어요.", "The blank is long and low, with a raised part on the right.", "空白处又长又低，右边向上凸起。"),
        [509, 89, 664, 239], [[[516, 150], [516, 233], [581, 233], [580, 213], [550, 206], [544, 183], [544, 149]]], []),
      step(tr("같은 모양 찾기", "Find the matching shape", "找到相同的形状"),
        tr("고양이 A의 꼬리가 말린 모양이 이 부분과 같으니 A를 고르세요.", "Cat A’s curled tail matches this part, so choose A.", "猫甲的卷尾正好盖住这部分，所以选甲。"),
        [85, 154, 192, 216], [rect(104, 156, 189, 208)], [])
    ], practice(tr("4×4 격자에서 11칸을 덮었어요. 덮이지 않은 칸은 몇 칸인가요?", "Eleven cells in a 4 × 4 grid are covered. How many cells are not covered?", "一个4×4方格中有11格被盖住了，还有几格没有被盖住？"), 5, tr("칸은 모두 16칸이에요. 16 − 11 = 5.", "There are 16 cells. 16 − 11 = 5.", "一共有十六格。十六减十一等于五。"), tr("덮이지 않은 칸 세기", "Count the Uncovered Cells", "数未被盖住的方格"), tr("전체 16칸에서 덮인 11칸을 빼 보세요.", "Subtract the 11 covered cells from all 16 cells.", "用总共16格减去已盖住的11格。"))),
    lesson(2, "counting", "complete-sets-from-three-types", tr("작은 상자 채우기", "Fill the Small Boxes", "装小盒子"), tr("상자마다 붓과 연필을 종류별로 하나씩 넣어요.", "Each box needs one of each kind of brush and pencil.", "每个小盒子里每种笔都要一支。"), [
      step(tr("가장 적은 준비물 찾기", "Find the smallest supply", "看看哪种最少"),
        tr("연필 6자루, 가는 붓 3개, 굵은 붓 5개가 있어요. 가는 붓이 가장 적어요.", "There are 6 pencils, 3 fine brushes, and 5 broad brushes. Fine brushes are fewest.", "有六支铅笔、三支细尖刷和五支圆头刷。细尖刷最少。"),
        [87, 374, 187, 438], [line(117, 380, 116, 410), line(142, 386, 140, 410), line(157, 389, 154, 410)], ["6, 3, 5"]),
      step(tr("상자 수 세기", "Count the boxes", "数出盒子"),
        tr("가는 붓 3개로는 상자 3개만 채울 수 있으니 B3을 고르세요.", "Three fine brushes can fill only 3 boxes, so choose B3.", "三支细尖刷只能装满三个盒子，所以选乙三。"),
        [87, 375, 460, 436], [rect(338, 386, 377, 407)], ["3"])
    ], practice(tr("연필 14자루, 가는 붓 4자루, 굵은 붓 9자루가 있어요. 상자마다 연필과 가는 붓, 굵은 붓을 하나씩 넣으면 상자를 몇 개 채울 수 있나요?", "There are 14 pencils, 4 fine brushes, and 9 broad brushes. Put one of each in every box. How many boxes can you fill?", "有14支铅笔、4支细画笔和9支粗画笔。每个盒子各放一支铅笔、细画笔和粗画笔，能装满几个盒子？"), 4, tr("가는 붓이 4개뿐이라 상자는 최대 4개까지 채울 수 있어요.", "There are only 4 fine brushes, so they can fill at most 4 boxes.", "细画笔只有4支，所以最多能装满4个盒子。"), tr("상자에 담을 수 있는 물건 수", "How Many Full Boxes?", "能装满几个盒子？"), tr("가장 적은 준비물이 몇 개인지 찾아보세요.", "Find the supply that has the fewest items.", "看看哪种用品的数量最少。"))),
    lesson(3, "geometry", "trace-a-route-through-a-maze", tr("미로 길", "The Maze Path", "迷宫里的路"), tr("하얀 길을 따라가세요.", "Follow the white passages.", "沿着白色通道走。"), [
      step(tr("Z로 나가요.", "Find the entrance", "找到入口"),
        tr("서쪽 입구 Z에서 출발해 흰 길을 따라 아래쪽으로 돌아가요.", "Start at the west entrance Z and follow the white path around the bottom.", "从西边的入口乙出发，沿白色通道绕过迷宫底部。"),
        [514, 449, 664, 598], [rect(533, 478, 548, 499), rect(629, 547, 645, 568)], []),
      step(tr("Q로 들어가요.", "Find the exit", "找到出口"),
        tr("오른쪽으로 올라간 다음 리아의 칸 동쪽에 있는 Q로 꺾어요. 답은 Z에서 Q예요.", "Go up the right side, then turn to Q east of Lia’s square. The answer is Z to Q.", "沿右边向上，再转向莉娅方格东边的出口问。所以答案是乙到问。"),
        [514, 449, 664, 598], [[[553, 488], [525, 488], [525, 531], [553, 531], [553, 517], [567, 517], [567, 573], [553, 573], [553, 587], [652, 587], [652, 531], [638, 531], [638, 559], [624, 559]]], [])
    ], practice(tr("출발점에서 북쪽으로 칸 3개, 동쪽으로 4개, 남쪽으로 1개 가요. 모두 몇 칸 갔나요?", "From the start, walk 3 grid steps north, 4 east, then 1 south. How many steps altogether?", "从起点向北走三格，再向东走四格，最后向南走一格。一共走了几格？"), 8, tr("계산해 봐요: 3 + 4 + 1 = 8.", "Add the steps: 3 + 4 + 1 = 8.", "把每段路相加：三加四加一等于八格。"))),
    lesson(4, "number", "read-a-bent-number-line", tr("꺾인 수직선", "The Bent Number Line", "弯弯的数线"), tr("지나간 선분의 수를 세어 봐요.", "Count the segments you travel.", "数一数经过几段。"), [
      step(tr("선분 하나의 길이", "Length of each segment", "每段有多长"),
        tr("0부터 12까지 같은 길이의 눈금이 12개 있어요. 눈금 하나의 길이는 1이에요.", "There are 12 equal grid segments from 0 to 12, so each segment is 1 unit.", "数线从零到十二有十二段相同的格线，所以每段是一单位。"),
        [105, 665, 258, 778], [[[119, 708], [149, 708], [149, 739], [180, 739], [180, 677], [211, 677], [211, 770], [242, 770], [242, 708]]], ["12 ÷ 12 = 1"]),
      step(tr("별까지 세어 봐요", "Count to the star", "数到星星"),
        tr("오른쪽 1칸, 아래쪽 1칸, 오른쪽 1칸, 위쪽 2칸, 오른쪽 1칸, 아래쪽 1칸이에요. 모두 7칸이므로 D7을 골라요.", "The path is right 1, down 1, right 1, up 2, right 1, down 1: 7 units, so choose D7.", "向右一、向下一、向右一、向上二、向右一、向下一，共七段，所以选丁七。"),
        [105, 665, 257, 778], [[[119, 708], [149, 708], [149, 739], [180, 739], [180, 677], [211, 677], [211, 708]], rect(205, 698, 224, 715)], ["1 + 1 + 1 + 2 + 1 + 1 = 7"])
    ], practice(tr("꺾은선을 따라 3칸, 2칸, 1칸, 4칸씩 움직여요. 전체 길이는 몇 칸인가요?", "Follow a bent path for 3, 2, 1, and 4 units. What is its total length?", "沿折线路径依次走3格、2格、1格和4格。这条路径全长多少格？"), 10, tr("길이를 더해요: 3 + 2 + 1 + 4 = 10칸.", "Add the lengths: 3 + 2 + 1 + 4 = 10 units.", "把每段相加：3 + 2 + 1 + 4 = 10格。"), tr("꺾은선의 전체 길이", "Length of a Bent Path", "折线路径的总长度"), tr("각 구간의 길이를 차례로 더해 보세요.", "Add the length of each segment.", "把每段的长度依次相加。"))),
    lesson(5, "geometry", "compare-and-order-lengths", tr("연필 길이를 비교해 보세요.", "Compare pencil lengths.", "比较铅笔的长度。"), tr("먼저 길이가 같은 연필 두 자루를 찾아보세요.", "Find the two pencils of the same length first.", "先找出两支长度相同的铅笔。"), [
      step(tr("가장 짧은 것 찾기", "Find the shortest", "找出最短的"),
        tr("연필 E가 가장 짧으므로 파란색이에요. 연필 B와 D는 길이가 같으므로 초록색과 빨간색이에요.", "Pencil E is the shortest, so it is blue. Pencils B and D are the same length, so they are green and red.", "铅笔 E 最短，所以是蓝色的。铅笔 B 和 D 一样长，所以它们是绿色和红色的。"),
        [568, 800, 679, 947], [rect(654, 842, 671, 936), line(595, 831, 649, 831)], []),
      step(tr("마지막 두 개 비교하기", "Compare the last two", "比较剩下两条"),
        tr("남은 연필은 A와 C예요. 보라색은 노란색보다 짧아요. A가 C보다 짧으므로 A는 보라색이에요.", "The two remaining pencils are A and C. Purple is shorter than yellow. A is shorter than C, so A is purple.", "剩下的两支铅笔是 A 和 C。紫色比黄色短。A 比 C 短，所以 A 是紫色的。"),
        [568, 800, 679, 947], [rect(570, 813, 590, 936), line(572, 818, 589, 818), line(617, 805, 632, 805)], [])
    ], practice(tr("리본 다섯 개의 길이는 A 7 cm, B 9 cm, C 5 cm, D 8 cm, E 6 cm예요. 두 번째로 짧은 리본의 길이는 몇 cm인가요?", "Five ribbons measure A 7 cm, B 9 cm, C 5 cm, D 8 cm, and E 6 cm. How long is the second-shortest ribbon?", "五条彩带的长度分别是A 7厘米、B 9厘米、C 5厘米、D 8厘米和E 6厘米。第二短的彩带长多少厘米？"), 6, tr("길이순으로 5, 6, 7, 8, 9 cm예요. 두 번째로 짧은 길이는 6 cm예요.", "In order, the lengths are 5, 6, 7, 8, and 9 cm. The second shortest is 6 cm.", "从短到长是5、6、7、8、9厘米，所以第二短的是6厘米。"), tr("리본 길이를 순서대로 놓기", "Order the Ribbon Lengths", "按长度给彩带排序"), tr("다섯 리본의 길이를 짧은 것부터 차례로 놓아 보세요.", "Order the five ribbon lengths from shortest to longest.", "把五条彩带按长度从短到长排列。"))),
    lesson(6, "geometry", "connect-a-path-along-sides", tr("빈칸에 맞는 조각 찾기", "Fit the Missing Piece", "拼出缺少的部分"), tr("조각을 돌리지 말고, 변이 맞는지 살펴보세요.", "Do not turn the piece. Match along the edges.", "不能转动方块，还要沿边相接。"), [
      step(tr("윗줄과 오른쪽 모양 살피기", "Check the top row and right side", "看顶行和右侧形状"),
        tr("조각 D의 윗줄은 세 칸이에요. 오른쪽 끝 칸에서 아래로 두 칸을 더 이어요.", "Piece D has three cells across the top. From its rightmost top cell, two more cells continue downward.", "拼块 D 的顶行有三格。从最右边的顶格向下再接两格。"),
        [97, 198, 373, 328], [rect(212, 225, 236, 249), rect(303, 260, 327, 284)], []),
      step(tr("양 끝을 변으로 맞추기", "Match both ends along their edges", "让两端沿边相接"),
        tr("맨 아래에서는 오른쪽으로 한 칸 더 나와요. 이 방향 그대로 놓으면 빈자리 양 끝에 각각 한 변을 맞대므로 D를 돌릴 필요가 없어요.", "At the bottom, it extends one more cell to the right. In this orientation, both ends meet the opening along full edges, so D does not need to turn.", "最下方再向右多出一格。保持这个方向时，拼块的两端都能沿整条边与空位相接，所以 D 不用旋转。"),
        [97, 198, 373, 328], [[[234, 228], [289, 228], [289, 264], [307, 264], [307, 283], [270, 283], [270, 247], [234, 247], [234, 228]]], [])
    ], practice(tr("조각 하나가 격자의 1~2행과 1~2열에 걸쳐 있어요. 다른 칸은 3행 3열에 있어요. 이 칸은 조각과 몇 개의 변을 맞대고 있나요?", "A piece covers rows 1–2 and columns 1–2 of a grid. Another cell is at row 3, column 3. How many edges does it share with the piece?", "一个拼块占据第1至2行、第1至2列。另一个单格位于第3行第3列。它与拼块共用几条边？"), 0, tr("모서리에서만 만나므로, 공유하는 변은 없습니다.", "They touch only at a corner, so they share no edges.", "两个部分只在角上接触，没有共用边。"), tr("조각과 맞닿은 변 세기", "Count the Shared Edges", "数一数共用的边"), tr("조각을 칸마다 나누어 그리고, 다른 칸과 변을 맞대는지 살펴보세요.", "Sketch the piece by grid cell and check whether the other cell shares a full edge.", "按方格画出拼块，看看另一个单格是否与它共用整条边。"))),
    lesson(7, "counting", "fill-a-row-and-column-colour-grid", tr("색깔마다 하나씩", "One of Each Colour", "每行每列颜色不同"), tr("각 행과 열에 세 가지 색깔이 모두 있어야 합니다.", "Each row and column needs all three colours.", "每行每列都要有三种颜色。"), [
      step(tr("첫째 행과 첫째 열을 채워 보세요.", "Fill the first row and column.", "填好第一行和第一列。"),
        tr("첫째 행에는 회색과 흰색이 있으니 검은색이 필요해요. 첫째 열에는 회색과 검은색이 있으니 흰색이 필요해요.", "The first row has grey and white, so it needs black. The first column has grey and black, so it needs white.", "第一行有灰色和白色，所以还需要黑色。第一列有灰色和黑色，所以还需要白色。"),
        [566, 628, 678, 742], [rect(571, 633, 672, 667), rect(571, 633, 605, 735)], []),
      { ...step(tr("테두리 친 칸 읽기", "Read the outlined cells", "认出框里的颜色"),
        tr("모든 행과 열을 완성하면 위에서부터 회색·흰색·검은색 / 검은색·회색·흰색 / 흰색·검은색·회색이에요. 테두리가 있는 칸은 위쪽이 흰색, 왼쪽 아래가 검은색, 오른쪽 아래가 회색이에요.", "Complete each row and column. From the top: G W B / B G W / W B G. The outlined squares are white at the top, black at lower left, and grey at lower right.", "填完所有行和列后，从上到下是灰、白、黑 / 黑、灰、白 / 白、黑、灰。框起来的格子分别是上方白色、左下黑色、右下灰色。"),
        [566, 628, 678, 742], [rect(638, 667, 672, 701), rect(605, 701, 639, 735), rect(638, 701, 672, 735)], []), diagram: kangarooGrid }
    ], practice(tr("3×3 격자의 각 행과 열에는 1, 2, 3이 한 번씩 들어가요. 1행은 1, 2, 3이고, 2행은 3, 1, 빈칸이에요. 3행은 빈칸, 3, 1이에요. 2행 3열에는 어떤 수가 들어갈까요?", "A 3 × 3 grid uses 1, 2, and 3 once in every row and column. Row 1 is 1, 2, 3; row 2 is 3, 1, blank; row 3 is blank, 3, 1. What number belongs in row 2, column 3?", "3×3方格的每一行和每一列都各有一个1、2、3。第1行为1、2、3；第2行为3、1、空格；第3行为空格、3、1。第2行第3格应填几？"), 2, tr("2행에는 이미 3과 1이 있으므로, 빠진 수는 2예요.", "Row 2 already has 3 and 1, so the missing number is 2.", "第2行已有3和1，所以缺少2。"), tr("행과 열에 숫자 하나씩", "One of Each Number", "每行每列各有1、2、3"), tr("각 행과 열에 1, 2, 3이 한 번씩 들어가는 규칙을 이용해요.", "Use the rule that 1, 2, and 3 each appear once in every row and column.", "利用每行、每列都各有一个1、2、3的规律。"))),
    lesson(8, "geometry", "count-squares-after-straight-cuts", tr("자른 뒤 정사각형 세기", "Count Squares After Cutting", "切开方块后数一数"), tr("자른 뒤 어떤 모양이 생기는지 살펴보세요.", "See what shapes the cuts make.", "看看切线把方块分成什么形状。"), [
      step(tr("회색 부분 세기", "Count the grey part", "数灰色部分"),
        tr("가장자리를 따라 잘라도 회색 정사각형은 한 칸 그대로예요.", "The grey square stays as one square after cutting along its edges.", "灰色方块沿着边切开后仍是一块方块。"),
        [578, 116, 683, 218], [line(645, 125, 645, 217), line(583, 155, 677, 155)], []),
      { ...step(tr("흰색과 검은색 칸 세기", "Count the white and black parts", "数白色和黑色部分"),
        tr("흰색 종이와 검은색 종이에서는 네모가 두 개씩 나와요. 회색 종이에서는 네모가 하나 나와요. 모두 다섯 개예요.", "The white and black sheets give two squares each. The grey sheet stays one square. There are five squares in all.", "白色和黑色纸各能拼出两个正方形，灰色纸拼出一个，一共有五个正方形。"),
        [578, 116, 683, 218], [rect(593, 156, 644, 207), rect(594, 156, 643, 205)], ["2 + 1 + 2 = 5"]), diagram: cutSquares }
    ], practice(tr("한 변이 6인 정사각형을 왼쪽에서 2만큼 떨어진 곳에서 세로로, 위쪽에서 2만큼 떨어진 곳에서 가로로 자릅니다. 정사각형은 모두 몇 개 생길까요?", "A 6 × 6 square is cut vertically 2 units from the left and horizontally 2 units from the top. How many squares result?", "一块六乘六的大方块在离左边两格处竖着切一刀，再在离上边两格处横着切一刀。会得到几块正方形？"), 2, tr("네 조각 가운데 2 × 2 정사각형과 4 × 4 정사각형이 있습니다.", "The four parts include a 2 × 2 square and a 4 × 4 square.", "切出的四块中，有一块二乘二和一块四乘四是正方形。"))),
    lesson(9, "counting", "put-events-in-order-from-overlapping-pairs", tr("동물 순서 정하기", "Put the Animals in Order", "排出动物顺序"), tr("사진 속 단서를 이어 보세요.", "Link the clues from the photos.", "把每张照片的信息连起来。"), [
      step(tr("앞에 오는 동물 잇기", "Link the first animals", "连接前三个动物"),
        tr("호랑이는 타조보다 앞이고, 타조는 캥거루보다 앞이에요. 사자는 호랑이보다 앞이에요.", "The tiger is before the ostrich, the ostrich before the kangaroo, and the lion before the tiger.", "老虎在鸵鸟前，鸵鸟在袋鼠前，狮子在老虎前。"),
        [97, 336, 438, 474], [rect(103, 342, 210, 471), rect(213, 342, 318, 471), rect(323, 342, 431, 471)], []),
      step(tr("순서 쓰기", "Write the order", "写出顺序"),
        tr("순서는 사자, 호랑이, 타조, 캥거루예요. 그러니 B를 고르세요.", "The order is lion, tiger, ostrich, kangaroo, so choose B.", "顺序是狮子、老虎、鸵鸟、袋鼠，所以选乙。"),
        [93, 483, 619, 573], [rect(94, 505, 519, 524)], [])
    ], practice(tr("카이는 메이보다 앞에 있고, 메이는 누르보다 앞에 있어요. 리는 카이보다 앞에 있어요. 누르는 네 사람 중 몇 번째일까요?", "Kai is before Mei, Mei is before Noor, and Lee is before Kai. What place is Noor in line?", "凯排在梅前面，梅排在诺前面，李排在凯前面。诺在四个人中排第几？"), 4, tr("순서는 리, 카이, 메이, 누르예요. 누르는 네 번째예요.", "The order is Lee, Kai, Mei, Noor. Noor is fourth.", "顺序是李、凯、梅、诺，所以诺排第四。"), tr("줄 서는 순서", "Order the Line", "排队顺序"), tr("누가 누구보다 앞에 있는지 차례로 연결해 보세요.", "Link the clues about who is ahead of whom.", "根据线索依次排出每个人的位置。"))),
    lesson(10, "geometry", "count-unit-squares-to-select-pieces", tr("남는 조각 찾기", "Find the Unused Piece", "找出不用的方块"), tr("빈칸 수를 세고, 조각 수도 세어 보세요.", "Count the empty cells, then the pieces.", "先数空格，再数方块。"), [
      step(tr("빈칸 세기", "Count the empty cells", "数空白格"),
        tr("흰 칸은 11칸이에요.", "There are 11 white cells.", "白格共有十一格。"),
        [561, 619, 675, 733], [[[600, 646], [611, 646], [611, 657], [634, 657], [634, 681], [623, 681], [623, 693], [611, 693], [611, 706], [600, 706], [600, 694], [588, 694], [588, 669], [577, 669], [577, 658], [600, 658], [600, 646]]], ["1 + 4 + 3 + 2 + 1 = 11"]),
      step(tr("남는 칸 수 찾기", "Find the extra area", "找出多出的大小"),
        tr("조각은 14칸을 덮어요. 흰 칸 11칸보다 3칸 더 많아요. 3칸짜리는 D뿐이니 D를 빼세요.", "The pieces cover 14 cells, 3 more than the 11 white cells. Only D has 3 cells, so leave D out.", "方块面积共十四格，比空白多三格。只有丁是三格，所以不用丁。"),
        [100, 708, 419, 864], [rect(327, 782, 416, 813)], ["4 + 4 + 1 + 3 + 2 = 14", "14 − 11 = 3"])
    ], practice(tr("빈 모양에는 칸이 14개 있어요. 조각 5개의 칸 수는 3, 3, 4, 4, 5예요. 조각 4개를 사용한다면, 남는 조각의 칸은 몇 개일까요?", "An empty shape has 14 cells. Five pieces have 3, 3, 4, 4, and 5 cells. If you use four pieces, how many cells are in the piece left out?", "一个空图形有 14 格。五块拼图片分别有 3、3、4、4 和 5 格。如果用其中四块，剩下那块有几格？"), 5, tr("다섯 조각의 칸은 모두 19개예요. 모양에 14칸을 채우려면 남는 조각은 19 − 14 = 5칸이에요.", "The pieces have 19 cells altogether. Leave out 19 − 14 = 5 cells.", "五块拼图片一共有 19 格。剩下的拼图片有 19 − 14 = 5 格。"))),
    lesson(11, "geometry", "view-coloured-cubes-from-the-back", tr("뒤에서 본 면", "The view from behind", "从后面看到的面"), tr("앞면을 뒤에서 보면 왼쪽과 오른쪽이 바뀌어요.", "From behind, left and right swap.", "从后面看，左右会互换。"), [
      step(tr("색의 짝", "Opposite colors", "相对的颜色"),
        tr("회색은 회색과 마주 보고, 흰색은 검은색과 마주 봐요.", "Grey faces grey; white faces black.", "灰色面与灰色面相对；白色面与黑色面相对。"),
        [549, 124, 672, 236], [rect(552, 148, 584, 188), rect(552, 189, 584, 224), rect(586, 188, 617, 233)], []),
      step(tr("뒤에서 보기", "Look from behind", "从后面看"),
        tr("앞면의 왼쪽과 오른쪽을 바꾸면, 존은 왼쪽 아래 검은색, 오른쪽 아래 회색, 오른쪽 위 흰색을 봐요.", "Swap left and right: John sees black lower left, grey lower right, and white upper right.", "左右互换后，约翰看到左下是黑色、右下是灰色、右上是白色。"),
        [211, 295, 320, 382], [rect(229, 297, 311, 376)], [])
    ], practice(tr("정육면체에는 흰 면이 하나 있고, 검은 면과 마주 봐요. 검은 면이 보일 때 흰 면은 몇 개 보이나요?", "A cube has one white face, opposite its black face. If you see black, how many white faces can you see?", "一个正方体有一个白色面，与黑色面相对。如果你看见黑色面，能看见几个白色面？"), 0, tr("흰 면은 검은 면의 반대편이므로 보이지 않아요. 답은 0이에요.", "The white face is opposite the black face, so it is hidden. The answer is 0.", "白色面与黑色面相对，所以看不见。答案是0。"), tr("마주 보는 면", "Opposite Faces", "相对的面"), tr("서로 마주 보는 두 면은 동시에 볼 수 없어요.", "Opposite faces cannot be visible at the same time.", "相对的两个面不能同时看见。"))),
    lesson(12, "counting", "trace-one-way-arrows-without-revisiting", tr("화살표 길 따라가기", "Follow the arrows", "沿着箭头走"), tr("화살표가 가리키는 다음 칸을 차례로 따라가요.", "Follow each arrow to the next square.", "按顺序沿着箭头走到下一格。"), [
      step(tr("길 따라가기", "Trace the path", "沿路前进"),
        tr("D2에서 시작해 화살표를 따라가면 12칸을 모두 한 번씩 지나고, D1에서 격자 밖으로 나가요.", "From D2, follow the arrows through all 12 squares once, then leave from D1.", "从D2出发，沿箭头恰好经过全部12格一次，最后从D1离开。"),
        [558, 394, 680, 502], [rect(649, 439, 674, 469)], []),
      step(tr("시작 칸", "The starting square", "起点"),
        tr("D2는 들어오는 화살표가 없는 유일한 칸이에요. 그래서 답은 D예요.", "D2 is the only square with no arrow pointing into it, so the answer is D.", "D2是唯一没有箭头指向它的格子，所以答案是D。"),
        [558, 398, 680, 501], [[[661, 455], [661, 483], [578, 483], [578, 426], [606, 426], [606, 454], [633, 454], [633, 426], [673, 426]]], ["12"])
    ], practice(tr("3×3 칸에서 왼쪽 위 칸에서 시작해요. 오른쪽으로 두 번, 아래로 한 번, 왼쪽으로 한 번 움직여요. 시작 칸을 포함해 몇 칸을 지나나요?", "On a 3×3 grid, start at the top-left square. Move right twice, down once, then left once. How many different squares do you visit, including the start?", "在一个 3×3 方格中，从左上角开始。向右走两格，再向下走一格，最后向左走一格。包括起点，一共经过几个不同的格子？"), 5, tr("지나는 칸을 세어 보면 시작 칸, 오른쪽 두 칸, 아래쪽 칸, 그리고 왼쪽으로 간 칸까지 모두 5칸이에요.", "Count the start, two squares to the right, one down, and one to the left: 5 different squares.", "数一数起点、右边两格、下面一格和向左一格：一共经过 5 个不同的格子。"), tr("격자에서 움직인 칸 세기", "Count the Squares Visited", "数一数走过的方格"), tr("움직인 순서대로 지나간 칸을 하나씩 세어 보세요.", "Count each square you visit, in order.", "按移动顺序逐格数一数。"))),
    lesson(13, "counting", "identify-repeated-digit-patterns", tr("숫자 암호 풀기", "Crack the number code", "破解数字密码"), tr("같은 자리에 반복되는 모양과 이미 알아낸 숫자를 찾아요.", "Look for repeated positions and digits you can identify.", "找出重复的位置和已经能确定的数字。"), [
      step(tr("반복되는 자리", "The repeated start", "重复的开头"),
        tr("첫째 줄은 처음 두 자리가 같아요. 882만 이 조건에 맞으므로 8과 2의 코드를 알아낼 수 있어요.", "The first row repeats its first two places. Only 882 fits, identifying codes for 8 and 2.", "第一行前两位相同，只有882符合，因此可以确定8和2的代码。"),
        [573, 524, 672, 706], [rect(578, 529, 637, 557), rect(607, 564, 638, 595)], []),
      step(tr("선택지 좁히기", "Narrow the choices", "缩小选择范围"),
        tr("남은 수 중 가운데에 8이 있는 수는 183뿐이므로 1을 나타냅니다. 셋째 줄은 21로 끝나므로 521은 5를 나타냅니다.", "Only 183 has 8 in the middle among the remaining numbers, so it identifies 1. The third row ends in 21, so 521 identifies 5.", "剩下的数字中，只有 183 的中间是 8，所以它能帮我们认出 1。第三行以 21 结尾，所以 521 对应 5。"),
        [573, 524, 672, 706], [rect(609, 604, 671, 634), rect(577, 676, 669, 705)], ["882", "183", "521", "451"]),
      step(tr("마지막 줄을 읽어 봅시다.", "Read the last row.", "读一读最后一行。"),
        tr("마지막 두 기호는 차례로 5와 1이므로, 마지막 줄은 451을 나타냅니다.", "The last two symbols are 5, then 1, so the last row represents 451.", "最后两个符号依次是 5 和 1，所以选项中最后一行表示 451。"),
        [573, 524, 672, 706], [rect(577, 676, 669, 705)], ["451"])
    ], practice(tr("□, ○, △는 서로 다른 숫자를 나타내요. □○는 26이고, ○△는 61이에요. △□○는 세 자리 수로 얼마일까요?", "Three different symbols, □, ○, and △, stand for different digits. □○ means 26, and ○△ means 61. What three-digit number is △□○?", "三个不同的图形 □、○、△ 分别代表不同的数字。□○ 表示 26，○△ 表示 61。三位数 △□○ 是多少？"), 126, tr("□는 2, ○는 6, △는 1이에요. △□○ 순서로 숫자를 놓으면 126이에요.", "□ = 2, ○ = 6, and △ = 1. Write the digits in △□○ order to make 126.", "□ = 2，○ = 6，△ = 1。按 △□○ 的顺序写出数字，就是 126。"))),
    lesson(14, "number", "make-a-table-of-whole-number-possibilities", tr("괴물의 눈과 다리", "Monsters’ eyes and legs", "怪物的眼睛和腿"), tr("세 눈 괴물 수를 0부터 3까지 살펴봐요.", "Try 0, 1, 2, or 3 three-eyed monsters.", "三只眼睛的怪物可能有0、1、2或3只。"), [
      step(tr("눈의 수", "Count the eyes", "计算眼睛数"),
        tr("세 눈 괴물이 0, 1, 2, 3마리라면 한 눈 괴물은 각각 9, 6, 3, 0마리예요.", "With 0, 1, 2, or 3 three-eyed monsters, there are 9, 6, 3, or 0 one-eyed monsters.", "三眼怪物有0、1、2、3只时，独眼怪物分别有9、6、3、0只。"),
        [87, 753, 588, 809], [line(150, 770, 375, 770), line(148, 784, 407, 784)], ["9 = 3 + 3 + 1 + 1 + 1"]),
      step(tr("다리 수 확인", "Check the legs", "核对腿的数量"),
        tr("가능한 다리 수는 각각 36, 26, 16, 6이에요. 16개일 때 세 눈 괴물은 2마리, 한 눈 괴물은 3마리예요.", "The possible leg totals are 36, 26, 16, and 6. With 16 legs, 3 monsters have one eye.", "可能的腿数总和是36、26、16、6。总数为16时，独眼怪物有3只。"),
        [86, 878, 483, 907], [rect(250, 884, 290, 903)], ["2 × 2 + 3 × 4 = 16"])
    ], practice(tr("괴물은 모두 5마리예요. 한 눈 괴물은 다리가 4개, 세 눈 괴물은 다리가 2개예요. 다리가 모두 14개라면 한 눈 괴물은 몇 마리인가요?", "There are 5 monsters. One-eyed monsters have 4 legs and three-eyed monsters have 2 legs. If there are 14 legs total, how many are one-eyed?", "一共有5只怪物。独眼怪物有4条腿，三眼怪物有2条腿。如果腿一共有14条，有几只是独眼怪物？"), 2, tr("세 눈 괴물이 3마리, 한 눈 괴물이 2마리이면 다리는 3×2+2×4=14개예요.", "Three three-eyed and two one-eyed monsters have 3×2+2×4=14 legs. So the answer is 2.", "三眼怪物有3只、独眼怪物有2只时，腿数是3×2+2×4=14条。因此答案是2。"))),
    lesson(15, "geometry", "compare-tower-heights-along-a-line-of-sight", tr("보이는 탑 세기", "Count the visible towers", "数一数看得见的塔"), tr("각 열에서 아래쪽, 즉 앞쪽부터 뒤쪽으로 살펴봐요.", "In each column, look from the front to the back.", "每一列都从前往后看。"), [
      step(tr("가려지는 탑", "Towers hidden behind", "被挡住的塔"),
        tr("앞 탑보다 높이가 같거나 낮은 탑은 가려져요. 더 높은 탑만 보여요.", "A tower is hidden if a tower in front is as tall or taller. Only taller ones show.", "如果前面的塔一样高或更高，后面的塔就会被挡住。只有更高的塔能看见。"),
        [546, 132, 675, 288], [line(570, 276, 570, 251), line(597, 276, 597, 251), line(625, 276, 625, 251), line(652, 276, 652, 251)], []),
      step(tr("열마다 세기", "Count each column", "逐列计数"),
        tr("네 열에서 보이는 탑 수는 2, 4, 3, 2예요. 합은 2+4+3+2=11이므로 답은 11이에요.", "The columns show 2, 4, 3, and 2 towers. Their total is 11.", "四列分别能看到2、4、3、2座塔。总数是2+4+3+2=11。"),
        [546, 132, 675, 288], [rect(553, 195, 581, 248), rect(581, 139, 609, 249), rect(609, 138, 636, 169), rect(609, 167, 636, 195), rect(609, 223, 636, 249), rect(637, 166, 664, 196), rect(637, 222, 664, 249)], ["2 + 4 + 3 + 2 = 11"])
    ], practice(tr("한 열에 탑이 앞에서 뒤로 2, 5, 4, 7, 7, 9층 높이로 있어요. 앞 탑이 같거나 더 높으면 뒤 탑은 가려져요. 보이는 탑은 몇 개인가요?", "One column has tower heights 2, 5, 4, 7, 7, 9, from front to back. A tower is hidden by an equally tall or taller tower in front. How many show?", "一列塔从前往后的高度依次是2、5、4、7、7、9层。前面的塔一样高或更高时，后面的塔会被挡住。能看见几座？"), 4, tr("높이가 앞의 모든 탑보다 큰 탑만 보여요. 2, 5, 7, 9층 탑이 보여서 모두 4개예요.", "Only heights greater than all those in front show: 2, 5, 7, and 9. That is 4 towers.", "只有比前面所有塔都高的塔能看见：2、5、7、9层，共4座。"), tr("앞에서 보이는 탑 세기", "Count the Visible Towers", "数一数看得见的塔"), tr("앞에서부터 살펴보며, 앞에 있는 탑보다 높은 탑을 세어 보세요.", "Scan from front to back and count each tower taller than all the towers in front of it.", "从前往后观察，数一数比前面所有塔都高的塔。"))),
    lesson(16, "counting", "eliminate-flavours-using-scoop-counts", tr("아이스크림 고르기", "Choosing ice cream", "选择冰淇淋"), tr("각자 다른 맛과 다른 스쿱 수를 골라요.", "Each person chooses a different flavor and scoop count.", "每个人选不同的口味和不同的球数。"), [
      step(tr("가장 적은 스쿱", "The fewest scoops", "最少的球数"),
        tr("헬렌은 가장 적은 스쿱을 골라요. 1, 2, 3 중 가장 적은 수는 1이에요.", "Helen chooses the fewest scoops. Of 1, 2, and 3, that is 1.", "海伦选的球数最少。1、2、3中最少的是1。"),
        [79, 465, 551, 547], [line(120, 489, 501, 489), line(120, 522, 349, 522)], []),
      step(tr("맛 알아내기", "Find her flavor", "找出她的口味"),
        tr("초콜릿은 가장 많은 스쿱이고, 헬렌은 딸기를 고르지 않아요. 그러므로 헬렌은 바닐라 한 스쿱을 골라요.", "Chocolate has the most scoops, and Helen does not choose strawberry. So she has one scoop of vanilla.", "巧克力的球数最多，而海伦不选草莓。因此她选一球香草味。"),
        [204, 738, 270, 826], [rect(207, 743, 267, 824)], [])
    ], practice(tr("미아, 리오, 샘은 각각 1, 2, 3스쿱을 하나씩 골라요. 미아는 가장 적게 고르고 딸기는 고르지 않아요. 초콜릿은 가장 많은 스쿱이에요. 미아의 바닐라는 몇 스쿱인가요?", "Mia, Leo, and Sam each take a different number of scoops: 1, 2, or 3. Mia takes the fewest and does not choose strawberry. Chocolate has the most scoops. How many scoops of vanilla does Mia take?", "米娅、里奥和山姆分别选1、2、3球，球数各不相同。米娅选得最少，而且不选草莓。巧克力球数最多。米娅选了几球香草味？"), 1, tr("미아가 가장 적게 먹으므로 한 스쿱입니다. 초콜릿은 3스쿱이고 딸기는 먹지 않으니, 미아의 아이스크림은 바닐라입니다.", "Mia takes the fewest, so she has 1 scoop. Chocolate is 3 scoops, and she avoids strawberry, so her scoop is vanilla.", "米娅选得最少，所以是1球。巧克力有3球，而她不选草莓，因此她选的是香草味。"), tr("미아가 고른 아이스크림", "Mia’s Ice Cream", "米娅选的冰淇淋"), tr("미아가 고른 스쿱 수와 초콜릿 맛의 스쿱 수를 먼저 찾아보세요.", "First work out Mia’s scoop count and the number of chocolate scoops.", "先确定米娅选了几球，再确定巧克力有几球。"))),
    lesson(17, "number", "use-row-and-column-restrictions", tr("행과 열 채우기", "Complete the rows and columns", "填完整行和列"), tr("각 행과 열에 0, 6이 이미 있는지 확인해요.", "Check whether each row and column already has a 0 and a 6.", "检查每行和每列是否已经有0和6。"), [
      step(tr("위쪽 물음표", "The upper question mark", "上方的问号"),
        tr("위쪽 물음표를 보세요. 같은 행에 영이 있고 같은 열에 육이 있으니, 답은 이예요.", "Look at the upper question mark. Its row already has 0 and its column already has 6, so it has to be 2.", "看上面的问号。它所在的行已经有0，所在的列已经有6，所以答案是2。"),
        [584, 101, 672, 188], [rect(608, 125, 664, 146), rect(644, 107, 664, 182)], []),
      step(tr("아래쪽 물음표", "The lower question mark", "下方的问号"),
        tr("아래쪽 물음표를 보세요. 같은 열에 영이 있고 같은 행에 육이 있으니, 답도 이예요. 합은 사예요.", "Look at the lower question mark. Its column has 0 and its row has 6, so it is also 2. The sum is 4.", "看下面的问号。它所在的列有0，所在的行有6，所以答案也是2。总和是4。"),
        [584, 101, 672, 188], [rect(589, 161, 665, 182), rect(607, 106, 627, 182)], ["2 + 2 = 4"])
    ], practice(tr("3×3 표의 각 행과 열에는 0, 6, 2가 하나씩 있어요. 표가 [0, 6, 2], [6, ?, 0], [2, 0, 6]일 때 물음표는 무엇인가요?", "Each row and column of a 3×3 grid has one 0, one 6, and one 2. The rows are [0, 6, 2], [6, ?, 0], [2, 0, 6]. What is the missing number?", "一个3×3方格的每行和每列都各有一个0、一个6和一个2。三行分别是[0, 6, 2]、[6, ?, 0]、[2, 0, 6]。问号是多少？"), 2, tr("가운데 행에는 6과 0이 있으므로 빠진 수는 2예요. 가운데 열에도 6과 0이 있으므로 확인할 수 있어요.", "The middle row has 6 and 0, so the missing number is 2. The middle column confirms it.", "中间一行已有6和0，所以缺少的数是2。中间一列也能确认这一点。"))),
    lesson(18, "number", "use-a-fixed-difference-and-a-midpoint", tr("물고기 양동이", "Fish Buckets", "鱼桶"), tr("리사가 물고기 두 마리를 준 뒤 같아졌다면, 처음에는 몇 마리 더 많았을까요?", "If Lisa gives away two fish and then has the same number as Karen, how many more did she start with?", "如果丽莎送出两条鱼后和凯伦的数量一样，她一开始多几条？"), [
      step(tr("처음 물고기 수", "Starting Counts", "一开始的数量"),
        tr("양동이 A, B, C, D, E에는 각각 2, 3, 4, 6, 7마리가 있어요. 리사는 2마리를 주고 카렌은 2마리를 받으면 같아지므로, 처음 차이는 4마리예요. 따라서 두 후보는 카렌 2마리·리사 6마리 또는 카렌 3마리·리사 7마리예요.", "Buckets A, B, C, D and E hold 2, 3, 4, 6 and 7 fish. Lisa gives away two while Karen gains two, so Lisa started four ahead. The only pairs are Karen 2 and Lisa 6, or Karen 3 and Lisa 7.", "桶A、B、C、D、E分别有2、3、4、6、7条鱼。丽莎少2条、凯伦多2条后数量相同，所以丽莎原来多4条。候选只有凯伦2条、丽莎6条，或凯伦3条、丽莎7条。"),
        [93, 466, 386, 578], [rect(124, 522, 157, 559), rect(171, 522, 205, 559), rect(279, 521, 320, 559), rect(330, 522, 367, 559)], ["6 − 2 = 4", "7 − 3 = 4"]),
      { ...step(tr("평균으로 양동이를 찾아요", "Use the mean to choose the bucket", "用平均数确定鱼桶"),
        tr("첫 번째 후보의 평균은 4라 양동이 C와 맞아요. 두 번째 후보의 평균은 5인데, 5마리가 든 양동이는 없어요. 따라서 리사의 양동이는 물고기가 6마리 든 D예요.", "The first pair has a mean of 4, which matches bucket C. The second mean is 5, and no bucket has 5 fish. Lisa has 6 fish, so her bucket is D.", "第一组候选的平均数是4，对应C桶。第二组的平均数是5，但没有5条鱼的桶。因此丽莎有6条，选D桶。"),
        [93, 466, 386, 578], [rect(218, 521, 253, 559), rect(279, 521, 320, 559)], ["(2 + 6) ÷ 2 = 4", "(3 + 7) ÷ 2 = 5"]),
        table: {
          caption: tr("두 후보의 평균", "Mean of each candidate pair", "两组候选的平均数"),
          columns: [tr("카렌·리사", "Karen · Lisa", "凯伦·丽莎"), tr("마리의 평균", "Marie’s mean", "玛丽的平均数"), tr("해당 양동이", "Matching bucket", "对应的桶")],
          rows: [
            ["A 2 · D 6", "4", tr("C", "C", "C")],
            ["B 3 · E 7", "5", tr("없음", "None", "没有")]
          ]
        } }
    ], practice(tr("세 양동이에 물고기가 각각 3, 5, 7마리 있어요. 리사, 카렌, 마리가 양동이 하나씩 가지고 있으며 누구의 양동이에 몇 마리가 있는지는 몰라요. 리사가 카렌에게 물고기 2마리를 주자 둘의 물고기 수가 같아졌어요. 마리가 가진 물고기 수는 리사와 카렌이 처음 가진 수의 평균이에요. 리사는 처음에 물고기를 몇 마리 가지고 있었나요?", "Three buckets contain 3, 5, and 7 fish. Lisa, Karen, and Marie each have one bucket, but the number of fish in each person’s bucket is unknown. Lisa gives Karen 2 fish, and then they have the same number. Marie has the average of Lisa’s and Karen’s starting amounts. How many fish did Lisa start with?", "三个桶里分别有3、5、7条鱼。丽莎、凯伦和玛丽每人各有一个桶，但不知道每个人的桶里有几条鱼。丽莎给凯伦2条鱼后，两人的鱼一样多。玛丽的鱼数等于丽莎和凯伦原有鱼数的平均数。丽莎原来有几条鱼？"), 7, tr("같아지려면 리사는 처음에 카렌보다 4마리 많아야 해요. 3과 7이 그 차이를 만들고, 평균은 5예요. 따라서 리사는 7마리였어요.", "Lisa must start with 4 more fish than Karen. The counts 7 and 3 fit, and their average is 5. Lisa started with 7 fish.", "丽莎一开始必须比凯伦多4条。7和3符合条件，平均数是5。因此丽莎一开始有7条鱼。"), tr("물고기 수로 조건 맞추기", "Use the Fish Counts", "根据鱼的数量推理"), tr("두 사람의 처음 물고기 수는 4마리 차이가 나야 해요.", "The two starting amounts must differ by 4 fish.", "两人原有鱼的数量相差4条。"))),
    lesson(19, "counting", "read-left-and-right-around-a-circle", tr("원에서 손잡은 순서", "Find the order around the circle", "找出围成一圈的顺序"), tr("시계 방향으로 한 자리씩 놓아 보세요. 이미 정해진 이웃부터 시작해요.", "Place everyone one seat at a time clockwise. Start with the neighbors you already know.", "按顺时针方向一个座位一个座位地安排，先放好已知的邻座。"), [
      step(tr("알려진 이웃 먼저 놓기", "Place the known neighbors", "先安排已知的邻座"),
        tr("마리아와 해리를 이웃한 자리에 두고, 시계 방향으로 마리아 다음에 해리가 오게 해요. 토머스는 시계 방향에서 크리스 바로 앞자리에 앉아요.", "Place Maria and Harry in consecutive seats, with Harry immediately clockwise from Maria. Thomas sits immediately before Chris in clockwise order.", "先把玛丽亚和哈里安排在相邻的位置，顺时针方向先玛丽亚、后哈里。托马斯坐在克里斯顺时针方向的紧邻前一位。"),
        [541, 624, 687, 809], [line(621, 670, 646, 693), line(647, 693, 656, 723)], []),
      step(tr("남은 세 자리 추론하기", "Reason through the last three seats", "推理剩下的三个座位"),
        tr("남은 세 자리는 연달아 있어요. 리나와 토머스는 이웃할 수 없으므로 두 끝에 앉고, 크리스는 가운데에 앉아요. 토머스가 크리스의 오른손을 잡으니 시계 방향 순서는 토머스, 크리스, 리나예요. 따라서 리나는 크리스와 마리아 옆자리에 앉아요.", "The last three seats are consecutive. Lina and Thomas cannot be neighbors, so they must take the two ends, with Chris in the middle. Since Thomas is holding Chris’s right hand, the clockwise order is Thomas, Chris, Lina. Lina is next to both Chris and Maria.", "剩下的三个座位连续相邻。莉娜和托马斯不能坐在相邻位置，所以两人必须坐在这三个座位的两端，克里斯坐中间。托马斯牵着克里斯的右手，因此顺时针顺序是托马斯、克里斯、莉娜。这样，莉娜紧挨着克里斯和玛丽亚。"),
        [89, 849, 414, 931], [rect(94, 898, 356, 916)], [])
    ], practice(tr("다섯 명이 원형으로 1~5번 자리에 앉아요. 1번 옆자리는 시계 방향으로 2번이에요. 아나는 1번, 벤은 2번에 앉아요. 카라는 데이비드 바로 다음 시계 방향 자리에 앉고, 에린은 데이비드 옆자리에 앉지 않아요. 에린은 몇 번 자리에 앉나요?", "Five people sit in a circle in seats 1–5. Seat 2 is immediately clockwise from seat 1. Ana is in seat 1 and Ben in seat 2. Cara sits immediately clockwise from David, and Erin is not next to David. Which seat is Erin in?", "五个人围坐一圈，座位编号为1至5。2号座位紧挨着1号的顺时针方向。安娜坐1号，本坐2号。卡拉坐在大卫的顺时针紧邻座位，艾琳不坐在大卫旁边。艾琳坐几号？"), 5, tr("남은 세 자리 중 데이비드가 3번이면 카라는 4번, 에린은 5번이에요. 데이비드가 4번이면 에린이 옆자리에 앉게 되므로 안 돼요. 답은 5번이에요.", "If David is in seat 3, Cara is in 4 and Erin in 5. David in seat 4 would put Erin next to him, so Erin is in seat 5.", "如果大卫坐3号，卡拉坐4号，艾琳坐5号。大卫坐4号会让艾琳坐在他旁边，所以艾琳坐5号。"), tr("원형 자리 배치", "Seating Around a Circle", "圆桌座位安排"), tr("이미 정해진 자리부터 놓고, 시계 방향 순서를 따라가 보세요.", "Place the known seats first, then follow the clockwise order.", "先确定已知座位，再按顺时针方向推理。"))),
    lesson(20, "number", "complete-a-partly-covered-calculation", tr("한 자리 수가 되는 뺄셈", "Subtraction Giving a One-Digit Number", "差为一位数的减法"), tr("뺄셈의 답이 한 자리 수가 되려면 두 자리 수의 십의 자리는 무엇이어야 할까요?", "For the subtraction to give a one-digit answer, what must the tens digit be?", "要让减法的结果是一位数，十位数字必须是多少？"), [
      step(tr("십의 자리 찾기", "Find the Tens Digit", "找十位数字"),
        tr("숨은 수의 첫 숫자는 일이에요. 둘째 카드에는 육이나 팔이 올 수 있어요. 십팔에서 아홉 이하의 수를 빼면 아홉 이상이 남지만, 결과 카드에는 하나, 넷, 일곱만 보이므로 십육을 쓰세요.", "The hidden number begins with 1, and the second card could be 6 or 8. Subtracting at most 9 from 18 gives at least 9, but the visible result card can only be 1, 4, or 7, so use 16.", "隐藏的数以1开头，第二张卡可能是6或8。18减去最多9，结果至少是9；可见的结果卡只有1、4或7，所以选16。"),
        [440, 110, 694, 249], [rect(469, 211, 535, 244), rect(635, 211, 670, 244)], []),
      step(tr("숫자 더하기", "Add the Digits", "把数字相加"),
        tr("16에서 9를 빼면 7이에요. 카드 숫자의 합은 1+6+9+7=23이에요.", "Subtract 9 from 16 to get 7. The digit sum is 1+6+9+7=23.", "16减去9等于7。卡片数字之和是1+6+9+7=23。"),
        [443, 179, 688, 250], [rect(470, 208, 669, 245)], ["16 − 9 = 7", "1 + 6 + 9 + 7 = 23"])
    ], practice(tr("두 자리 수의 십의 자리는 1, 4, 7 중 하나이고 일의 자리는 2 또는 6이에요. 이 수에서 9를 빼면 한 자리 수 1, 4, 7 중 하나가 돼요. 시작 수의 각 자리 숫자와 9, 뺄셈의 결과를 모두 더하면 얼마인가요?", "A two-digit number has a tens digit of 1, 4, or 7 and a ones digit of 2 or 6. After subtracting 9, the result is 1, 4, or 7. What is the sum of the starting number's digits, 9, and the result?", "一个两位数的十位数字是1、4或7，个位数字是2或6。减去9后，结果是1、4或7。起始数的各位数字、9和减法结果相加，和是多少？"), 23, tr("{1, 4, 7} 중 한 자리 수가 되는 것은 16뿐입니다. 16−9=7입니다. 합은 1+6+9+7=23입니다.", "Only 16 gives a one-digit result in {1, 4, 7}: 16−9=7. The sum is 1+6+9+7=23.", "只有16减去9会得到集合{1、4、7}中的一位数：16−9=7。总和是1+6+9+7=23。"), tr("한 자리 수가 되는 뺄셈", "Subtraction Giving a One-Digit Number", "差为一位数的减法"), tr("뺄셈의 결과가 한 자리 수가 되는 경우를 찾아보세요.", "Find the case in which the difference is a one-digit number.", "找出差是一位数的情况。"))),
    lesson(21, "number", "use-repeating-groups-to-measure-a-length", tr("색깔 막대 길이", "Colored Sticks", "彩色小棒"), tr("세 개씩 놓으면 한 묶음의 길이는 얼마인가요?", "How long is one group of three sticks?", "每三根一组，每组有多长？"), [
      step(tr("반복되는 묶음", "Repeated Groups", "重复的小组"),
        tr("레나, 마리아, 이자의 막대 길이는 1+2+3=6cm예요. 여덟 묶음은 48cm이고, 50cm에서 2cm가 남아요.", "Lena, Maria, and Iza's sticks total 1+2+3=6 cm. Eight groups use 48 cm, leaving 2 cm.", "莉娜、玛丽亚和伊莎的小棒总长1+2+3=6厘米。八组共48厘米，还剩2厘米。"),
        [537, 340, 684, 398], [line(576, 353, 608, 353), line(576, 371, 643, 371), line(576, 389, 680, 389)], ["1 + 2 + 3 = 6", "6 × 8 = 48"]),
      step(tr("첫 막대 찾기", "Find the First Stick", "找第一根小棒"),
        tr("이제 이 센티미터가 남았어요. 서로 다른 막대 두 개를 쓰면 적어도 삼 센티미터가 필요하니, 레나는 이 센티미터 막대 하나를 더해요. 파란 막대는 맨 앞과 맨 뒤에 있어요.", "There are 2 cm left. Two different sticks would take at least 3 cm, so Lena adds one 2 cm stick. Her blue sticks are first and last.", "还剩2厘米。两根不同的木棒至少要3厘米，所以莉娜加一根2厘米的木棒。蓝色木棒在最前面和最后面。"),
        [98, 551, 369, 634], [rect(101, 612, 278, 632)], ["50 − 48 = 2"])
    ], practice(tr("학생 세 명이 1 cm, 2 cm, 3 cm 막대를 하나씩 들고 한 모둠을 만들어요. 이 순서가 반복되고, 린은 매번 맨 앞에 서요. 막대를 모두 이어 놓은 길이가 49 cm라면 린이 든 막대는 몇 cm인가요?", "Each group has three students holding 1 cm, 2 cm, and 3 cm sticks in that order. The same order repeats, with Lin first in every group. If the sticks form a line 49 cm long, how long is Lin's stick?", "每组三名学生依次拿着1厘米、2厘米和3厘米的木棒，之后按同样顺序重复排列，林每次都站在最前面。把木棒首尾相接，长度正好是49厘米。林拿的木棒长几厘米？"), 1, tr("한 모둠의 길이는 1+2+3=6cm입니다. 모둠 여덟 개는 48cm이므로, 린의 막대 길이는 1cm입니다.", "One group is 1 + 2 + 3 = 6 cm. Eight groups make 48 cm, leaving 1 cm for Lin's stick.", "一组木棒长 1 + 2 + 3 = 6 厘米。八组共 48 厘米，还剩 1 厘米，正好是 Lin 的木棒。"), tr("반복되는 막대 길이", "Repeated Stick Lengths", "重复排列的小棒长度"), tr("한 모둠의 길이를 구한 뒤 전체 길이에 몇 모둠이 들어가는지 살펴보세요.", "Find one group’s total length, then see how many full groups fit.", "先求每组的总长度，再看总长度中有几组。"))),
    lesson(22, "geometry", "count-visible-and-hidden-colours-in-a-cube", tr("숨겨진 정육면체 면", "The Hidden Cube Face", "被遮住的正方体面"), tr("화살표가 가리키는 쪽에서 보면 숨겨진 면이 보여요. 보이는 파란 줄부터 확인해요.", "The arrow points toward the hidden face. First check the blue row you can see.", "从箭头所指的一侧看，就能看到被遮住的面。先检查看得见的蓝色一排。"), [
      step(tr("면의 방향 보기", "Check the Face", "观察这个面"),
        tr("화살표는 왼쪽 면을 가리킵니다. 윗변은 모두 파란색이고, 앞면과 맞닿은 변은 파란색, 파란색, 노란색입니다.", "The arrow points to the left face. Its top edge is all blue, and its shared front edge is blue, blue, yellow.", "箭头指向左侧面。它的上边缘全是蓝色，与前面相接的边缘从上到下是蓝色、蓝色、黄色。"),
        [552, 636, 689, 729], [line(565, 692, 584, 692), [[596, 664], [655, 664], [655, 723], [596, 723], [596, 664]]], ["5 + 2 + 2 = 9"]),
      step(tr("노란 칸 세기", "Count the Yellow Squares", "数黄色方格"),
        tr("앞면에서 노란 큐브 5개, 윗면에서 2개, 오른쪽 면에서 2개를 더 셉니다. 보이지 않는 노란 큐브는 11−9=2개입니다.", "Count 5 yellow cubes on the front, 2 more on top, and 2 more on the right. That leaves 11 − 9 = 2 unseen yellow cubes.", "前面有 5 个黄色方块，顶部多 2 个，右侧再多 2 个。还看不见的黄色方块有 11 − 9 = 2 个。"),
        [552, 636, 689, 729], [line(597, 662, 632, 644), line(596, 664, 596, 722)], ["11 − 9 = 2"]),
      step(tr("가능한 모양을 고르세요.", "Pick the possible view.", "选出可能的视图。"),
        tr("왼쪽 면에는 노란 큐브가 최대 3개 있습니다. 앞면과 맞닿은 변에 1개, 보이지 않는 곳에 2개입니다. 윗줄이 파란색이고 개수도 맞는 것은 B뿐입니다.", "The left face can have at most 3 yellow cubes: 1 on its front edge and 2 unseen. Only B has a blue top row and fits the count.", "左侧面最多有 3 个黄色方块：前面边缘有 1 个，另外最多有 2 个看不见的方块。只有 B 的顶行是蓝色，而且符合数量。"),
        [261, 762, 352, 846], [rect(267, 767, 347, 845)], ["1 + 2 = 3"])
    ], practice(tr("무늬에 노란 정사각형이 12개 있어요. 앞면에 3개, 윗면에 4개, 오른쪽 면에 2개가 보여요. 보이는 정사각형은 서로 겹치지 않아요. 보이지 않는 노란 정사각형은 몇 개일까요?", "A design has 12 yellow squares. You can see 3 on the front, 4 on top, and 2 on the right; these are all different squares. How many yellow squares are hidden?", "一个图案有12个黄色方格。正面露出3个，顶面露出4个，右面露出2个；这些方格彼此不同。还有几个黄色方格被遮住？"), 3, tr("보이는 정사각형은 모두 3+4+2=9개입니다. 그러면 12−9=3개가 보이지 않습니다.", "The visible squares total 3+4+2=9. Then 12−9=3 squares are hidden.", "看得见的方格共有3+4+2=9个。12−9=3，所以有3个方格被遮住。"), tr("숨겨진 노란 정사각형", "Hidden Yellow Squares", "被遮住的黄色方格"), tr("전체에서 앞면, 윗면, 오른쪽 면에 보이는 칸 수를 빼 보세요.", "Subtract the visible squares on the front, top, and right from the total.", "用总数减去正面、顶面和右侧面看得见的方格。"))),
    lesson(23, "counting", "reason-about-neighbour-switches", tr("무늬를 바꾸는 버튼", "Pattern-Flipping Buttons", "翻转图案的按钮"), tr("이웃한 모양을 비교해 보세요. 서로 다르면 둘 중 하나는 뒤집어야 합니다.", "Compare neighboring shapes. If they differ, one of them must be flipped.", "比较相邻的图形。如果它们不同，就必须翻转其中一个。"), [
      step(tr("꼭 눌러야 하는 버튼 찾기", "Find the Necessary Buttons", "找出必须按的按钮"),
        tr("처음 모양은 삼각형, 원, 삼각형, 원이에요. 1번과 2번 자리를 같은 모양으로 만들려면, 둘 중 한쪽에만 영향을 주는 3번 버튼을 홀수 번 눌러야 해요.", "The starting shapes are triangle, circle, triangle, circle. Positions 1 and 2 must end with the same shape. Only button 3 changes one without changing the other, so press it an odd number of times.", "初始图形依次是三角形、圆形、三角形、圆形。要让第1、2格变成相同的图形，必须把只影响其中一格的按钮3按奇数次。"),
        [503, 159, 667, 207], [rect(507, 164, 586, 203), rect(587, 164, 665, 203)], []),
      { ...step(tr("마지막 모양 고치기", "Fix the Last Shape", "调整最后一个图形"),
        tr("3번과 4번 자리는 처음에 다르므로 한쪽만 바꾸는 2번 버튼을 홀수 번 눌러야 해요. 4번 자리는 처음에 원이고, 3번 버튼은 이 자리를 뒤집지만 2번 버튼은 건드리지 않아요. 3번을 홀수 번 눌러 원이 삼각형으로 바뀌므로, 원으로 되돌리려면 4번도 홀수 번 눌러야 해요.", "Positions 3 and 4 start different, so button 2—which affects only one of them—must be pressed an odd number of times. Position 4 starts as a circle. Button 3 flips it, but button 2 does not; since button 3 is pressed an odd number of times, button 4 must also be pressed an odd number of times to restore the circle.", "第3、4格一开始不同，因此只影响其中一格的按钮2必须按奇数次。第4格开始是圆形。按钮3会翻转它，按钮2不会；按钮3按了奇数次后，要把它变回圆形，按钮4也必须按奇数次。"),
        [503, 159, 667, 207], [rect(546, 164, 665, 203)], []), diagram: switches },
      step(tr("세 번 누른 결과 확인하기", "Check the three presses.", "检查这三次按键。"),
        tr("2번, 3번, 4번 버튼을 차례로 눌러요. 네 모양이 모두 원이 돼요. 각 버튼이 필요하니 가장 적게 눌러도 3번이에요.", "Press buttons 2, 3, and 4 in order. All four shapes become circles. Each press is needed, so the minimum is 3.", "依次按按钮 2、3、4，四个图形都会变成圆形。每次按键都必不可少，所以最少要按 3 次。"),
        [103, 285, 520, 311], [rect(197, 290, 247, 308)], ["3"])
    ], practice(tr("처음 모양은 삼각형, 원, 삼각형입니다. 버튼 1은 모양 1과 2를 뒤집고, 버튼 3은 모양 1과 3을 뒤집습니다. 1번을 누른 다음 3번을 누르면 원은 몇 개일까요?", "The shapes start as triangle, circle, triangle. Button 1 flips shapes 1 and 2; button 3 flips shapes 1 and 3. Press 1, then 3. How many circles are there?", "三个图形一开始依次是三角形、圆形、三角形。按钮 1 会翻转第 1 和第 2 个图形；按钮 3 会翻转第 1 和第 3 个图形。先按按钮 1，再按按钮 3。最后有几个圆形？"), 1, tr("1번을 누르면 원, 삼각형, 삼각형이 됩니다. 3번을 누르면 삼각형, 삼각형, 원이 됩니다. 원은 1개입니다.", "After button 1: circle, triangle, triangle. After button 3: triangle, triangle, circle. There is 1 circle.", "按按钮 1 后是圆形、三角形、三角形。再按按钮 3 后是三角形、三角形、圆形，所以有 1 个圆形。"), tr("버튼을 눌러 바뀐 모양", "Shapes After the Button Presses", "按下按钮后的图形"), tr("버튼을 누를 때마다 세 모양이 어떻게 바뀌는지 차례로 적어 보세요.", "Record how the three shapes change after each button press.", "每按一次按钮，就依次记下三个图形的变化。"))),
    lesson(24, "number", "recover-grid-values-from-neighbour-sums", tr("사탕 격자", "Candy Grid", "糖果方格"), tr("이웃한 칸은 변을 맞댄 칸이에요. 단서를 하나씩 이용해 숫자를 찾아요.", "Neighboring squares share a side. Use the clues one at a time to find the numbers.", "相邻方格是指共用一条边的方格。逐条利用线索找出数字。"), [
      { ...step(tr("가로·세로 단서 사용하기", "Use the Row and Column Clues", "利用行列线索"),
        tr("칸을 a,b,c / d,e,f / g,h,i로 부르면, 모서리 단서에서 b=d=1, f=2, h=3을 얻어요.", "Label the grid a,b,c / d,e,f / g,h,i. The corner clues give b=d=1, f=2, and h=3.", "把方格标为a、b、c / d、e、f / g、h、i。根据角落线索可得b=d=1、f=2、h=3。"),
        [568, 340, 653, 420], [rect(576, 344, 600, 368), rect(624, 344, 647, 368), rect(576, 391, 600, 414)], []), diagram: candyPartial },
      { ...step(tr("모든 사탕 더하기", "Add All the Candies", "把所有糖果数相加"),
        tr("가운데 오른쪽 단서에 붙은 세 칸의 합은 3이니, 각 칸은 1이에요. 그러면 위쪽 가운데와 가운데 왼쪽 단서로 a=2, g=4를 알 수 있어요.", "The three squares next to the middle-right clue add to 3, so each is 1. The top-middle and middle-left clues then give a = 2 and g = 4.", "中间偏右线索旁边的三个方格加起来是 3，所以每格都是 1。再看上方中间和中间左侧的线索，可得 a = 2，g = 4。"),
        [568, 340, 653, 420], [rect(624, 367, 647, 392), rect(599, 344, 623, 368), rect(576, 368, 600, 391)], []), diagram: candyFilled },
      { ...step(tr("양을 더해요", "Add the amounts.", "把数量加起来。"),
        tr("세 줄의 사탕 수를 더해 보세요. 사 더하기 사 더하기 팔은 십육이므로 사탕은 모두 십육 개예요.", "Add the three rows: 4+4+8=16 sweets in all.", "把三行的糖果数加起来：4+4+8=16颗。"),
        [98, 457, 511, 489], [rect(100, 468, 148, 487)], ["4 + 4 + 8 = 16"]), diagram: candyFilled }
    ], practice(tr("변을 맞댄 두 칸에 양의 정수가 있어요. 두 수의 합은 11이고, 왼쪽 수는 오른쪽 수보다 3 커요. 왼쪽 수는 얼마인가요?", "Two neighboring squares share a side and contain positive integers. Their sum is 11, and the left number is 3 more than the right. What is the left number?", "两个共用一条边的方格里各有一个正整数。两数之和是11，左边的数比右边大3。左边的数是多少？"), 7, tr("오른쪽 수에 3을 더하면 왼쪽 수예요. 합이 11이므로 오른쪽은 4, 왼쪽은 7이에요.", "The left number is 3 more than the right. The pair is 7 and 4 because 7+4=11, so the left number is 7.", "左边的数比右边大3。两数是7和4，因为7+4=11，所以左边的数是7。")))
  ];
});
