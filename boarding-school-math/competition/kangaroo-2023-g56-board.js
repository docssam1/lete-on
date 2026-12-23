(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2023Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the eight-page Thales Foundation paper.
  const pageEnds = [4, 8, 13, 17, 20, 23, 26, 30];
  const answers = "CDDBDBDBCCCCDBDDBEABDDBCEBCCCB";
  const questionFrames = [
    [100,80,648,340], [100,343,659,562], [100,569,655,655], [100,661,662,929],
    [100,98,659,234], [100,245,670,423], [100,425,657,583], [100,594,663,880],
    [100,95,690,317], [100,319,664,484], [100,485,667,581], [100,584,675,742], [100,749,674,910],
    [100,111,673,311], [100,324,654,486], [100,500,659,634], [100,641,676,928],
    [100,96,654,425], [100,432,672,557], [100,562,654,887],
    [100,82,651,335], [100,343,653,564], [100,567,665,922],
    [100,113,670,333], [100,343,650,622], [100,637,650,919],
    [100,83,660,284], [100,299,671,485], [100,492,649,674], [100,680,657,921]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames);
  const puzzleSlots = cells => cells.map(([row, column]) => {
    const x = 323 + column * 11;
    const y = 367 + row * 11;
    return [[x - 2, y - 4], [x + 2, y - 4], [x + 4, y - 2], [x + 4, y + 2],
      [x + 2, y + 4], [x - 2, y + 4], [x - 4, y + 2], [x - 4, y - 2], [x - 2, y - 4]];
  });
  const mazePoint = (row, column) => [480 + column * 20.75, 695 + row * 21];
  const mazePath = cells => cells.map(([row, column]) => mazePoint(row, column));
  const mazeFirstEdges = [
    [[0,0],[0,1],[0,2],[1,2]], [[2,0],[3,0],[4,0],[4,1]], [[2,1],[2,0]],
    [[0,7],[0,6],[0,5],[1,5]], [[3,6],[4,6],[4,7],[3,7],[2,7],[2,6]]
  ].map(mazePath);
  const mazeBeforeMark = mazePath([[3,3],[2,3],[1,3],[1,4],[2,4],[2,5]]);
  const mazeAfterMark = mazePath([[2,5],[3,5],[3,6],[4,6]]);
  const mazeRoute = mazePath([
    [0,0],[0,1],[0,2],[1,2],[1,1],[2,1],[2,0],[3,0],[4,0],[4,1],[3,1],[3,2],[4,2],[4,3],[4,4],
    [3,4],[3,3],[2,3],[1,3],[1,4],[2,4],[2,5],[3,5],[3,6],[4,6],[4,7],[3,7],[2,7],[2,6],[1,6],
    [1,5],[0,5],[0,6],[0,7]
  ]);

  return [
    lesson(1, "number", "track-row-and-column-differences-in-a-number-grid",
      tr("수 표에서 옆 칸과 아래 칸의 변화 찾기", "Track row and column changes in a number grid", "找出数字表中向右和向下的变化"),
      tr("바로 아래 칸을 채우려면 한 줄에 들어 있는 수의 개수를 먼저 세어요.", "Count the entries in a row before finding the number directly below.", "先数每行有几个数，再找正下方的数。"), [
      step(tr("아래로 한 칸 가면 8이 늘어요", "One step down adds eight", "向下一格增加8"),
        tr("한 줄에 수가 여덟 개 있어요. 오른쪽으로 한 칸 가면 1이 늘고 아래로 한 칸 가면 8이 늘어요.", "There are eight numbers per row. One step right adds one and one step down adds eight.", "每行有八个数。向右一格加1，向下一格加8。"),
        [134,134,300,220], [rect(142,139,293,157),line(198,148,198,167)], ["12 + 8 = 20"]),
      step(tr("12 아래부터 조각의 수를 채워요", "Fill the piece starting below twelve", "从12下面开始填拼片"),
        tr("12 아래는 20, 20 오른쪽은 21, 21 아래는 29예요. 그 자리에 이 세 수가 있는 조각은 C예요.", "Below 12 is 20, right of 20 is 21, and below 21 is 29. The piece with those numbers in those positions is C.", "12下面是20，20右边是21，21下面是29。这些位置与选项C相同。"),
        [340,275,407,339], [rect(365,280,399,333)], ["20 + 1 = 21", "21 + 8 = 29"])
      ], practice(tr("한 줄에 9칸인 수 표를 왼쪽부터 1씩 늘려 써요. 26이 적힌 칸에서 오른쪽으로 한 칸, 아래로 한 칸 가면 무슨 수예요?", "A number grid has nine entries per row, increasing by one to the right. From 26 move one square right and one square down. Which number do you reach?", "数字表每行有9个数，向右依次加1。从26所在的格先向右一格、再向下一格，到哪个数？"),36,
        tr("오른쪽으로 1, 아래로 9만큼 증가해 26＋1＋9＝36이에요.", "Add one to move right and nine to move down, giving 26＋1＋9＝36.", "向右加1，向下加9，所以是26＋1＋9＝36。"))),

    lesson(2, "number", "maximise-a-matchstick-number-lexicographically",
      tr("정해진 성냥개비로 가장 큰 수 만들기", "Make the largest number with a matchstick budget", "用指定数量的火柴拼出最大的数"),
      tr("자릿수가 많을수록 큰 수예요. 한 자리 숫자에 필요한 성냥개비의 최소 개수를 찾아요.", "More digits make a larger number. Find the fewest matchsticks needed for one digit.", "位数越多，数越大。先找出拼一个数字最少需要几根火柴。"), [
      step(tr("성냥개비 7개로 최대 세 자리를 만들어요", "Seven matchsticks allow at most three digits", "7根火柴最多能拼三位数"),
        tr("한 자리 숫자에 가장 적게 드는 것은 1로 두 개예요. 네 자리는 적어도 여덟 개가 필요하므로 세 자리 수가 가장 커요.", "Digit one is the cheapest, at two sticks. Four digits would need at least eight, so the largest number has three digits.", "拼数字1最省，只要两根。四位数至少用八根，所以最大的数有三位。"),
        [137,428,517,483], [rect(179,435,197,482)], ["4 × 2 = 8 > 7"]),
      step(tr("첫 자리에 쓸 수 있는 가장 큰 숫자를 골라요", "Choose the largest feasible first digit", "选首位能放的最大数字"),
        tr("뒤 두 자리에 최소 네 개가 필요해 첫 자리에 최대 세 개를 쓸 수 있어요. 세 개로 만들 수 있는 가장 큰 숫자는 7, 남은 네 개로는 1을 두 번 써요. 가장 큰 수는 711이에요.", "Reserve at least four sticks for the two later digits, leaving at most three for the first. Seven is the largest feasible first digit. The last four sticks make two ones, giving 711.", "后两位至少留四根，首位最多用三根。首位能拼的最大数字是7，剩下四根拼两个1，最大数为711。"),
        [137,428,517,483], [rect(408,430,438,480)], ["3 + 2 + 2 = 7"])
      ], practice(tr("그림의 숫자 모양대로 성냥개비 아홉 개를 모두 써서 만들 수 있는 가장 큰 자연수는 무엇인가요?", "Using the digit patterns from the worked problem, what is the largest positive integer that uses exactly nine matchsticks?", "沿用原题的数字形状，恰好用九根火柴能拼出的最大正整数是什么？"),7111,
        tr("네 자리에는 최소 여덟 개가 필요하고 다섯 자리는 만들 수 없어요. 첫 자리에 세 개로 7을 만들고 나머지 여섯 개로 1을 세 번 써요.", "Four digits need at least eight sticks and five are impossible. Use three sticks to put seven first, and the remaining six to make three ones.", "四位数至少需八根，五位数无法拼。首位用三根拼7，余下六根拼三个1。"))),

    lesson(3, "geometry", "bound-the-sides-of-two-triangles-joined-on-a-cut",
      tr("한 직선으로 나눌 수 있는 도형과 변의 수", "Relate a single straight cut to the boundary side count", "用边数判断能否一刀分成两个三角形"),
      tr("삼각형 두 개에서 서로 맞닿는 변은 바깥 둘레에 나오지 않아요.", "A shared side of the triangles does not appear on the outer boundary.", "两个三角形共用的边不会出现在外边界上。"), [
      step(tr("두 삼각형이 맞닿으면 바깥 변이 많아야 네 개예요", "Two triangles sharing the cut leave at most four outside sides", "两个三角形沿切口相接，外边最多四条"),
        tr("자른 곳은 두 삼각형이 공유하는 한 변이에요. 그 변을 빼면 삼각형마다 바깥 변이 두 개씩이라 전체에 넷 이하여야 해요.", "The cut is a shared side. Each triangle has only two sides left on the outside, so the boundary has at most four.", "切线是共用的一条边。去掉共用边，每个三角形留下两条外边，因此外边合计最多四条。"),
        [258,608,612,652], [line(271,613,332,645),line(575,613,606,644)], ["2 + 2 = 4"]),
      step(tr("육각형의 바깥 변 여섯 개를 세어요", "Count the six outside sides of the hexagon", "数出六边形的六条外边"),
        tr("보기 D의 육각형은 바깥 변이 여섯 개예요. 한 직선으로 둘로 나눠 두 삼각형을 만들 수 없어요.", "D is a hexagon with six outside sides, so a single straight cut cannot split it into two triangles.", "选项D是六边形，有六条外边，所以不可能只切一直线就分成两个三角形。"),
        [445,607,516,651], [[[474,628],[482,613],[500,613],[509,629],[500,644],[482,644],[474,628]]], ["6 > 4"])
      ], practice(tr("두 삼각형이 한 변을 온전히 맞대고 겹치지 않아요. 바깥 도형의 변은 가장 많아야 몇 개예요?", "Two triangles meet along one whole side and do not overlap. What is the greatest possible number of sides on the outside boundary?", "两个三角形沿一整条边相接且不重叠。外部图形最多有几条边？"),4,
        tr("공유한 변은 바깥에 나오지 않으니 나머지 두 변씩, 모두 네 변까지 가능해요.", "The common side disappears, leaving up to two outside sides from each triangle, for four total.", "共用边不在外面。每个三角形最多贡献两条外边，所以一共最多四条。"))),

    lesson(4, "geometry", "fold-a-cube-net-while-tracking-face-orientation",
      tr("정육면체 전개도에서 면과 그림의 방향 확인하기", "Track faces and picture directions as the net folds", "折叠正方体展开图时追踪各面与图案方向"),
      tr("파란 면과 맞닿는 노란 면을 먼저 찾고 두 그림의 머리 방향을 비교해요.", "Find the yellow face next to the blue face, then compare the directions of the pictures.", "先找与蓝色面相邻的黄色面，再比较两个图案的头部朝向。"), [
      step(tr("마주 보는 면과 모서리를 공유하는 면을 찾아요", "Find opposite faces and faces sharing an edge", "找出相对面及共棱的面"),
        tr("가운데 초록 면 위와 아래에 붙은 노란 면과 파란 면은 접으면 서로 마주 봐요. 파란 면과 모서리를 공유하는 노란 면은 왼쪽에 붙은 면이에요.", "The yellow and blue faces above and below the central green face fold to opposite faces. The yellow face that shares an edge with blue is the one on the left.", "中央绿色面上下的黄色面和蓝色面折后是相对面。与蓝色面共棱的黄色面是左侧的那块。"),
        [122,740,270,851], [rect(161,743,194,775),rect(161,808,195,844),rect(129,776,162,810)]),
      step(tr("모서리를 따라 두 그림의 방향을 비교해요", "Compare picture directions along the common edge", "沿公共棱比较两个图案的朝向"),
        tr("파랑과 왼쪽 노랑을 접어 같은 모서리를 만나게 하면 두 그림이 서로 반대 방향을 향해요. 두 면의 위치와 그림의 방향을 함께 만족하는 것은 B예요.", "Fold the blue and left yellow faces around their shared edge. The pictures point in opposite directions. Option B matches both the neighbouring faces and the picture directions.", "把蓝色面与左侧黄色面折到共用一条棱后，两个图案朝向相反。相邻关系和朝向都符合的是B。"),
        [220,857,431,925], [rect(239,860,303,920)])
      ], practice(tr("십자 모양 전개도에서 가운데 정사각형의 위에 1, 아래에 2, 왼쪽에 3, 오른쪽에 4가 쓰여 있어요. 접은 정육면체에서 1과 마주 보는 수는 무엇인가요?", "In a cross-shaped cube net, the squares above, below, left and right of the centre are numbered 1, 2, 3 and 4. Which number is opposite one on the folded cube?", "十字形正方体展开图的中心格上、下、左、右分别写着1、2、3、4。折成正方体后，哪个数字与1相对？"),2,
        tr("가운데의 위아래에 붙은 두 면은 접으면 서로 반대 방향을 향해 마주 봐요. 1의 맞은편은 2예요.", "The faces attached above and below the centre fold to opposite faces. Two is opposite one.", "中心格上下相连的两个面折后相对。1的对面是2。"))),
    lesson(5, "geometry", "count-equal-height-levels-around-a-tower",
      tr("탑의 층을 세어 가려진 계단 구하기", "Count the tower layers to find the hidden steps", "数塔的层数求被遮住的台阶"),
      tr("계단 하나를 오를 때 탑의 가로줄을 몇 층 올라가는지 봐요.", "Compare one step with the horizontal layers on the tower.", "观察上一阶对应圆柱塔上升几层。"), [
      step(tr("한 칸 오를 때 높이가 한 층씩 늘어요", "Each step goes up one layer", "每上一阶就升高一层"),
        tr("계단의 높이는 모두 같고 한 계단이 탑의 가로줄 한 층 높이와 같아요. 아래부터 위까지 21층이므로 계단도 모두 21개예요.", "All steps have the same height, and each rises by one horizontal layer. Count 21 layers from bottom to top, so there are 21 steps.", "每阶等高，并且每升一阶正好升高圆柱的一层。从底到顶共21层，所以共有21阶。"),
        [549,96,654,234], [line(644,123,644,227),line(567,176,626,160)], ["21"]),
      step(tr("보이는 아홉 계단을 빼요", "Subtract the nine visible steps", "减去看得见的九阶"),
        tr("앞에서 보이는 아홉 개를 전체 21개에서 빼면, 뒤에 가려진 계단은 12개예요.", "Of all 21 steps, nine are visible. Subtract these to get 12 hidden steps.", "21阶中能看到9阶。相减得被遮住的有12阶。"),
        [123,212,482,234], [rect(343,216,379,233)], ["21 − 9 = 12"])
      ], practice(tr("높이가 같은 계단으로 원통형 탑을 올라가요. 한 계단이 탑의 한 층만큼 높고 탑은 30층이에요. 계단이 12개 보인다면 뒤로 가려진 계단은 몇 개예요?", "Equal-height steps climb a 30-layer cylinder, one layer per step. Twelve steps are visible. How many are hidden?", "等高的台阶绕30层的圆柱塔向上，每阶升高一层。能看到12阶，被遮住的有几阶？"),18,
        tr("계단 30개 중 앞에서 보이는 12개를 빼면 18개예요.", "Subtract twelve visible steps from thirty altogether to get eighteen.", "总数30减去看得见的12，得到18。"))),

    lesson(6, "counting", "count-disc-towers-by-the-disc-left-out",
      tr("빼고 남긴 원판을 기준으로 쌓는 경우 세기", "Count towers by which disc is left out", "按不用哪个圆盘数出叠法"),
      tr("원판을 고른 뒤 순서를 마음대로 바꿀 수 있는지 생각해요.", "Ask whether choosing the discs leaves any freedom in their order.", "想一想选定圆盘后，摆放顺序还能不能改变。"), [
      step(tr("고른 원판은 큰 것부터 놓는 한 가지 방법뿐이에요", "Chosen discs have only one order", "选出的圆盘只有一种叠放顺序"),
        tr("위 원판은 바로 아래 원판보다 작아야 해요. 따라서 고른 네 개를 가장 큰 것부터 가장 작은 것까지 놓는 방법만 가능해요.", "Each disc must be smaller than the disc immediately below it. The four chosen discs therefore have to go from largest to smallest.", "上面的圆盘必须比紧靠下方的圆盘小，所以选出的四个只能从大到小叠放。"),
        [485,271,661,343], [rect(492,275,565,309),rect(578,308,656,339)]),
      step(tr("다섯 개에서 빼는 하나를 정해요", "Choose the one disc to leave out", "选出不用的那一个圆盘"),
        tr("다섯 원판에서 네 개를 고르는 것은 쓰지 않을 원판 하나를 정하는 것과 같아요. 그 원판을 고르는 방법이 다섯 가지라 탑도 다섯 가지예요.", "Choosing four of the five is equivalent to choosing which one to omit. That can be done five ways, so there are five towers.", "从五个中选四个，等于选一个不用。不用哪个有五种，因此有五种叠法。"),
        [121,399,478,423], [rect(193,404,226,421)], ["5"])
      ], practice(tr("크기가 모두 다른 일곱 원판에서 다섯 개를 골라 큰 것부터 아래에 쌓아요. 만들 수 있는 탑은 몇 가지예요?", "Choose five of seven different-sized discs and stack them with the largest at the bottom. How many towers can you make?", "从七个大小不同的圆盘中选五个，从大到小由下向上叠放。一共有几种叠法？"),21,
        tr("쓰지 않는 두 원판을 고르면 쓰는 다섯 원판의 순서는 정해져요. 뺄 두 원판은 7×6÷2＝21가지예요.", "The omitted pair determines the ordered tower. There are 7×6÷2＝21 ways to choose that pair.", "确定不用的两个圆盘，叠法便唯一确定。选两个不用有7×6÷2＝21种。"))),

    lesson(7, "counting", "infer-tape-order-from-which-crossings-are-covered",
      tr("겹쳐 붙인 띠의 순서 알아내기", "Recover the order of overlapping tapes", "根据重叠处推断胶带顺序"),
      tr("띠가 교차하는 곳에서 다른 띠에 가려진 쪽부터 찾으세요.", "At each crossing, check which tape is covered by the other.", "在胶带相交处，先找出哪一条被另一条盖住。"), [
      step(tr("겹치는 곳에서 먼저 붙인 띠를 찾아요", "Read which tapes were placed earlier", "找出先贴的胶带"),
        tr("나중에 붙인 띠가 먼저 붙인 띠를 가려요. N은 M 아래에 있고, M은 Q 아래에 있어 N, M, Q 순으로 붙였어요.", "A later tape covers an earlier one. N lies below M, and M below Q. So N, M and Q were placed in that order.", "后贴的盖住先贴的。N在M下面，M在Q下面，所以顺序先是N，再M，再Q。"),
        [520,410,653,535], [line(574,437,618,437),line(586,502,634,475)], [], [[570,433,"N"],[617,419,"M"],[530,510,"Q"]]),
      step(tr("맨 위의 띠를 마지막에 붙여요", "Put the covering tape last", "最上面的一条最后贴"),
        tr("P는 교차하는 다른 띠들을 덮으니 마지막이에요. 처음부터 차례로 N, M, Q, P예요.", "P covers the other tapes where they cross, so it was placed last. The order is N, M, Q, P.", "P在交叉处盖住其他胶带，所以最后贴。顺序是N、M、Q、P。"),
        [120,543,547,566], [rect(453,548,531,563)], [], [[444,554,"D"]])
      ], practice(tr("띠 1, 2, 3, 4를 하나씩 붙여요. 띠 2가 띠 4를, 띠 1이 띠 2를, 띠 3이 띠 1을 덮어요. 두 번째로 붙인 띠 번호는 무엇인가요?", "Tapes 1, 2, 3 and 4 are placed one at a time. Tape 2 covers 4, tape 1 covers 2, and tape 3 covers 1. Which tape was placed second?", "依次贴上编号1、2、3、4的胶带。2盖住4，1盖住2，3盖住1。第二条贴的是几号？"),2,
        tr("아래부터 4, 2, 1, 3이에요. 두 번째는 2예요.", "The order from earliest to latest is 4, 2, 1, 3. Tape two is second.", "从先到后是4、2、1、3，所以第二条是2号。"))),

    lesson(8, "geometry", "fit-complementary-jagged-pieces-into-a-hexagon",
      tr("톱니 모양 경계를 맞춰 육각형 만들기", "Fit the jagged boundaries to make a hexagon", "对齐凹凸边拼成六边形"),
      tr("완성할 육각형에 조각 하나를 놓고 바깥선과 남은 안쪽 경계를 함께 봐요.", "Place one piece in the target hexagon and compare both the remaining outline and the jagged seam.", "把一块放入目标六边形，同时检查剩下的外边与凹凸接缝。"), [
      step(tr("조각 1의 곧은 세 변을 오른쪽 윤곽에 맞춰요", "Fit piece 1 to the three straight right-hand sides", "把1号块的三条直边贴合右侧轮廓"),
        tr("조각 1의 위쪽 짧은 가로변과 오른쪽으로 뾰족한 두 변을 육각형 오른쪽에 맞춰요. 남은 조각은 안쪽의 꺾인 경계를 빈틈없이 메워야 해요.", "Line up piece 1's short top edge and its two pointed right edges with the right of the hexagon. Another piece must fill the broken inside boundary exactly.", "把1号块上方短边和右侧两条斜边对准六边形右侧，另一块必须恰好填满折线接缝。"),
        [135,631,371,707], [rect(139,636,192,702),rect(260,636,312,703)], [], [[167,638,"1"],[285,638,"3"]]),
      step(tr("조각 3으로 남은 곳을 빈틈없이 메워요", "Fit piece 3 into the remaining gap", "用3号块填满剩余空缺"),
        tr("조각 3의 왼쪽 비스듬한 변 두 개는 육각형의 왼쪽 윤곽이 돼요. 가운데의 튀어나온 부분과 오목한 부분이 조각 1과 차례로 포개지지 않고 맞물려요.", "The two sloping left edges of piece 3 form the left of the hexagon. Along the centre, the protrusions and notches match piece 1 without overlapping.", "3号块左侧两条斜边组成六边形左轮廓。中间凸出和凹进的部分和1号块相互咬合，没有重叠。"),
        [129,750,240,839], [[[180,760],[169,779],[191,779],[202,797],[159,797],[170,816],[159,835]]], [], [[170,787,"3"],[195,813,"1"]])
      ], practice(tr("정육각형의 서로 마주 보는 꼭짓점 두 곳을 이은 직선을 따라 잘라 두 조각을 만들었어요. 전체 넓이가 54 cm²이면 한 조각의 넓이는 몇 cm²인가요?", "Cut a regular hexagon along the line between two opposite vertices. If the hexagon has area 54 square centimetres, what is the area of one piece?", "沿连接正六边形一对相对顶点的直线切出两块。六边形面积为54平方厘米，求其中一块的面积。"),27,
        tr("자른 직선을 기준으로 좌우가 대칭이라 두 넓이가 같아요. 54÷2＝27 cm²예요.", "The two pieces are mirror images across the cut, so their areas are equal. Each is 54÷2＝27 square centimetres.", "两块关于切线对称，面积相等。每块为54÷2＝27平方厘米。"))),
    lesson(9, "geometry", "match-cyclic-clock-gaps-after-rotation",
      tr("회전한 시계에서 구멍 사이 간격 비교하기", "Match the gaps around a rotated clock", "比较钟面旋转后孔之间的间隔"),
      tr("구멍 위치가 바뀌어도 시계 방향으로 센 칸 수는 같아요.", "The holes move, but the clockwise gaps between them stay the same.", "孔的位置会变，顺时针相隔的格数不变。"), [
      step(tr("세 구멍 사이의 간격을 세어요", "Count the gaps between the three holes", "数出三个孔之间的间隔"),
        tr("원을 시계 위에 겹쳐 놓고 위쪽의 구멍부터 시계 방향으로 세어요. 차례로 4칸, 2칸, 6칸이에요. 돌려도 이 순서가 유지돼요.", "Place the disc over the clock and start at the upper hole. The clockwise gaps are four, two and six spaces. Rotating the disc keeps that order.", "把圆片覆在钟面上，从上方的孔开始顺时针数，间隔依次为4格、2格、6格。旋转后顺序仍相同。"),
        [126,177,359,278], [rect(317,185,337,205),rect(317,249,338,270),rect(279,249,300,270)], ["4 + 2 + 6 = 12"]),
      step(tr("12에서 4, 6을 차례로 만나면 맞아요", "Check the clockwise path from 12 to 4 to 6", "核对从12到4再到6的顺时针路线"),
        tr("12에서 4까지 4칸, 4에서 6까지 2칸, 6에서 12까지 6칸이에요. 따라서 4, 6, 12를 동시에 볼 수 있어요.", "The clockwise gaps from 12 to 4, then 6, then back to 12 are four, two and six. So 4, 6 and 12 can be seen together.", "从12顺时针到4为4格，从4到6为2格，从6回到12为6格。因此可以同时看见4、6、12。"),
        [489,278,667,301], [rect(493,281,641,298)], ["12 → 4 → 6 → 12"])
      ], practice(tr("시계판을 덮은 종이에서 11, 3, 5가 보입니다. 종이를 시계 방향으로 두 칸 돌리면 가장 큰 수는 무엇인가요?", "Holes on a clock overlay show 11, 3 and 5. Rotate it clockwise by two spaces. What is the greatest visible number?", "钟面盖板的孔露出11、3、5。把盖板顺时针转两格，露出的最大数是多少？"),7,
        tr("11은 1, 3은 5, 5는 7로 옮겨져요. 따라서 7이 가장 커요.", "The holes move from 11, 3 and 5 to 1, 5 and 7, so seven is the greatest.", "孔从11、3、5转到1、5、7，所以最大是7。"))),

    lesson(10, "geometry", "check-whether-a-paper-region-can-cover-a-sector",
      tr("원 위에 놓은 색종이가 덮을 수 있는 부분", "Check how much of the circle a piece can cover", "检查彩纸能覆盖圆的哪些部分"),
      tr("회색 색종이는 반원 한 장이에요. 회색 부분의 양 끝을 살펴봐요.", "The grey piece is a single semicircle. Inspect the ends of the visible grey region.", "灰色纸片是一个半圆。观察图案中露出的灰色区域两端。"), [
      step(tr("회색 종이의 곡선은 원 둘레의 절반을 덮어요", "The grey piece spans just half the circumference", "灰纸的弧只能覆盖圆周的一半"),
        tr("회색 조각은 지름을 기준으로 자른 반원이에요. 위에 다른 조각이 올라가면 회색은 가려질 수 있지만, 회색이 덮은 원 둘레가 반 바퀴보다 길어질 수는 없어요.", "The grey piece is a semicircle cut along a diameter. Other pieces may hide grey, but the grey piece can cover only half of the outer rim.", "灰纸沿直径切出，是个半圆。其他纸片可以遮住它，但这片灰纸能覆盖的外圆周不会超过半圈。"),
        [358,312,541,391], [rect(364,314,411,341)], ["180°"]),
      step(tr("C의 회색 부분은 한 반원에 들어가지 않아요", "The grey parts of C do not fit on one semicircle", "C的灰色部分无法落在同一个半圆内"),
        tr("C에서 보이는 회색 조각들을 한 반원 안에 넣으려고 하면 원 둘레에서 반 바퀴보다 더 넓은 범위가 필요해요. 회색 조각 한 장으로는 C를 만들 수 없어요.", "In C, no half-circle along the rim contains all the visible grey parts. One grey semicircle cannot make this pattern.", "C的灰色部分无法全部放进圆周的同一段半圈内，所以一片灰色半圆拼不成C。"),
        [334,414,433,481], [rect(361,414,425,478)])
      ], practice(tr("원판을 같은 크기의 8개 부채꼴로 나눴어요. 반원 모양의 색종이 한 장은 이웃한 부채꼴을 최대 몇 개 덮을 수 있나요?", "A disc is divided into eight equal sectors. How many adjacent whole sectors can a single semicircular piece cover at most?", "圆盘分成八个相等的扇形。一张半圆纸最多能盖住几个相邻的完整扇形？"),4,
        tr("반원은 전체 원의 절반이므로 부채꼴 여덟 개 중 네 개를 덮을 수 있어요.", "A semicircle is half a circle, so it covers four of the eight equal sectors.", "半圆是整圆的一半，因此能覆盖八个扇形中的四个。"))),

    lesson(11, "number", "decode-consecutive-two-digit-numbers-around-a-carry",
      tr("십의 자리 올림으로 기호의 숫자 알아내기", "Use a tens carry to decode the symbols", "利用十位进位解读符号"),
      tr("연속한 두 자리 수에서 십의 자리가 바뀌려면 일의 자리에 무엇이 오는지 봐요.", "Check what the units digit must be when two consecutive numbers have different tens digits.", "相邻两个两位数的十位改变时，先看个位必须是什么。"), [
      step(tr("첫째에서 둘째 수로 갈 때 받아올림을 해요", "The first change requires a carry", "第一个数到第二个数时要进位"),
        tr("첫째 수에서 둘째 수로 갈 때 십의 자리 기호가 달라져요. 1을 더할 때 십의 자리가 바뀌려면 일의 자리가 9에서 0이 돼야 해요. 따라서 ◇는 9, △는 0이에요.", "The tens symbol changes between the first and second numbers. Adding one changes the tens digit only when the units digit goes from nine to zero. So ◇ is nine and △ is zero.", "第一个数到第二个数时十位符号变了。加1使十位改变，个位一定从9变0，所以◇是9、△是0。"),
        [122,485,668,519], [line(273,517,423,517)], ["9 + 1 = 10"]),
      step(tr("세 수를 19, 20, 21로 읽어요", "Read the sequence as 19, 20 and 21", "把三个数读作19、20、21"),
        tr("셋째 수의 일의 자리는 둘째 수보다 1 커요. 그래서 □는 1이에요. 첫째 수가 19이므로 다음은 20, 21이고 그다음 수 22는 ♡가 두 번 나와요.", "The units digit in the third number is one more than zero, so □ is one. The sequence is 19, 20 and 21. The next number, 22, is shown by two hearts.", "第三个数的个位比0大1，因此□是1。前三个数是19、20、21，下一个22用两个心形表示。"),
        [123,563,592,586], [rect(335,564,391,584)], ["19 → 20 → 21 → 22"])
      ], practice(tr("세 수는 1씩 커지는 연속한 자연수예요. 두 번째 수는 십의 자리가 4이고 일의 자리가 0이에요. 첫 번째 수는 얼마예요?", "Three consecutive positive integers increase by one. The middle number has tens digit four and units digit zero. What is the first number?", "三个连续正整数依次加1。中间一个数的十位是4、个位是0。第一个数是多少？"),39,
        tr("두 번째 수는 40이므로 바로 앞의 수는 39예요.", "The middle number is 40, so the preceding number is 39.", "中间数是40，前一个数是39。"))),

    lesson(12, "geometry", "count-route-segments-measured-in-square-sides",
      tr("정사각형 변의 길이로 꺾인 길이 구하기", "Measure a winding path using square sides", "用正方形边长计算折线路程"),
      tr("작은 정사각형의 한 변을 먼저 구한 뒤, 꺾이는 점마다 경로를 나눠요.", "Find the smallest square's side, then split the path at its turns.", "先求最小正方形的边长，再在每个转弯处分段。"), [
      step(tr("작은 타일을 기준으로 세 변의 길이를 정해요", "Use the smallest tile to find all three side lengths", "用最小瓷砖确定三种边长"),
        tr("작은 정사각형의 둘레가 80 cm라 한 변은 20 cm예요. 그림에서 중간 타일의 변은 작은 변 두 개, 큰 타일의 변은 작은 변 세 개와 같아요. 따라서 각각 40 cm, 60 cm예요.", "The small square has perimeter 80 cm, so its side is 20 cm. A medium side spans two small sides, while a large side spans three. They are 40 cm and 60 cm.", "小正方形周长为80厘米，边长20厘米。中号边长等于两条小边，大号等于三条小边，所以分别为40与60厘米。"),
        [535,583,678,687], [line(596,609,616,609),line(560,682,596,682),line(615,590,670,590)], ["80 ÷ 4 = 20", "20, 40, 60"]),
      step(tr("뱀의 길을 따라 짧은 선분부터 더해요", "Trace the snake and add the lengths by size", "沿蛇的路线分类相加"),
        tr("작은 변 길이는 다섯 번, 중간 변도 다섯 번, 큰 변은 두 번 나와요. 위쪽 가로선 중 80 cm인 부분은 큰 변 60 cm와 작은 변 20 cm로 나눠 세어요. 길이의 합은 420 cm예요.", "The route uses five small sides, five medium sides and two large sides. Split the long upper horizontal segment into 60 cm and 20 cm. The total is 420 cm.", "路线用了五条小边、五条中边、两条大边。最上面的长横线分成60厘米与20厘米来数，总长度是420厘米。"),
        [535,583,678,689], [[[545,663],[561,663],[561,645],[597,645],[597,681],[633,681],[633,645],[669,645],[669,591],[597,591],[597,609],[615,609]]], ["5 × 20 + 5 × 40 + 2 × 60 = 420"])
      ], practice(tr("정사각형 타일 세 종류의 변 길이는 15, 30, 45 cm예요. 작은 변 세 개, 중간 변 두 개, 큰 변 한 개를 따라 걸으면 모두 몇 cm인가요?", "Square tiles have sides of 15, 30 and 45 cm. How far is a path along three small sides, two medium sides and one large side, in centimetres?", "三种正方形瓷砖边长为15、30、45厘米。沿三条小边、两条中边和一条大边走，共多少厘米？"),150,
        tr("세 길이의 합은 3×15＋2×30＋45＝150 cm예요.", "Add 3×15＋2×30＋45 to get 150 cm.", "3×15＋2×30＋45＝150厘米。"))),

    lesson(13, "geometry", "read-and-reflect-a-digital-clock-after-a-time-change",
      tr("거울 속 전자시계를 읽고 시각 계산하기", "Read a mirrored digital clock and update the time", "读镜中的电子钟，再计算经过的时间"),
      tr("시각을 더하기 전에 거울에 비친 모양을 한 번 더 좌우로 뒤집어요.", "Undo the reflection before adding time.", "先把镜中的图像再左右翻转，然后再加时间。"), [
      step(tr("거울에서 본 숫자 모양과 순서를 함께 뒤집어요", "Reverse both the order and the digit shapes", "同时翻转数字的顺序和形状"),
        tr("거울은 숫자의 순서를 뒤집고, 각 숫자의 획도 좌우를 바꿔요. 이 시계에서 2와 5는 서로 뒤집힌 모양이에요. 원래 시각으로 돌리면 21시 51분이에요.", "The mirror reverses the order and also reflects each digit. In this display, 2 and 5 are reflections of each other. Reading the clock directly gives 21:51.", "镜面会反转数字顺序，也会翻转每个数字的笔画。这种电子数字中的2和5互为镜像。还原后，实际时间是21时51分。"),
        [124,831,211,869], [rect(130,836,203,868)], ["21:51"]),
      step(tr("30분 뒤의 시각을 다시 거울에 비춰요", "Reflect the clock again after adding 30 minutes", "加30分钟后，再把钟面左右翻转"),
        tr("21시 51분에 30분을 더하면 22시 21분이에요. 숫자 순서를 뒤집으면서 각 숫자 모양도 반사해요. 왼쪽에 거울에 비친 1, 나머지는 5로 보이는 D가 맞아요.", "Thirty minutes after 21:51 is 22:21. Reverse the order and reflect each digit again. The result is option D, with a reflected 1 at the left and three fives.", "21时51分加30分钟是22时21分。再把顺序与数字形状都左右翻转，左边是镜中的1，其他三位都是5，对应D。"),
        [449,864,552,905], [rect(471,868,545,902)], ["21:51 + 30 = 22:21"])
      ], practice(tr("실제 전자시계가 20시 25분을 나타내요. 45분이 지나면 실제 시계의 분 부분은 얼마인가요?", "A digital clock reads 20:25. After 45 minutes, what number will the minutes part of the real display show?", "电子钟的实际时间为20时25分。45分钟后，实际钟面的分钟数是多少？"),10,
        tr("25분에 45분을 더하면 70분이므로 한 시간을 올리고 10분이 남아요. 실제 시각은 21시 10분이에요.", "Adding 45 to 25 gives 70 minutes. Move one hour ahead and keep ten minutes, so the time is 21:10.", "25加45为70分钟。进一小时，还剩10分钟，所以实际时间是21时10分。"))),

    lesson(14, "counting", "use-two-opposite-statements-when-one-person-tells-the-truth",
      tr("서로 반대인 두 말을 찾아 참인 말 좁히기", "Find opposing statements to isolate the truth", "找出两句相反的话来缩小范围"),
      tr("같은 사람에 대해 한 명은 맞다고 하고 다른 한 명은 아니라고 해요.", "Look for two speakers saying opposite things about the same person.", "找出两个人针对同一个人说的相反的话。"), [
      step(tr("피터와 안드레이의 말 중 딱 하나가 참이에요", "Exactly one of Peter and Andrey is truthful", "彼得和安德烈恰有一人说真话"),
        tr("피터는 안드레이가 깼다고 하고, 안드레이는 자신이 깨지 않았다고 해요. 누가 깼든 이 두 말은 반대라 둘 중 하나는 반드시 참이에요.", "Peter says Andrey broke it, and Andrey says he did not. These are opposite statements, so exactly one is true regardless of who broke it.", "彼得说是安德烈打破的，安德烈说不是自己打破的。这两句话相反，因此无论是谁打破，都恰好有一句是真的。"),
        [123,145,655,170], [line(259,163,488,163)]),
      step(tr("티나의 말은 거짓이어야 해요", "Tina's statement has to be false", "蒂娜的话必须是假话"),
        tr("참말하는 사람은 한 명뿐이라 마리아와 티나는 거짓말을 했어요. 티나는 자신이 깨지 않았다고 했으므로, 거꾸로 티나가 창문을 깬 사람이에요.", "Only one person told the truth, so Maria and Tina must be lying. Tina denied breaking the window, so Tina is the one who broke it.", "只有一人讲真话，所以玛丽亚和蒂娜都说了假话。蒂娜说不是自己打破的，因此打破窗户的是蒂娜。"),
        [122,272,558,311], [rect(234,276,347,295)])
      ], practice(tr("세 사람 중 한 명만 참말을 해요. 민은 ‘상자 안에 공이 있어’, 준은 ‘공이 없어’, 소라는 ‘열쇠가 없어’라고 했어요. 열쇠가 있으면 1, 없으면 0으로 답하세요.", "Exactly one of three people tells the truth. Min says there is a ball in the box, Jun says there is no ball, and Sora says there is no key. Enter 1 if a key is present and 0 otherwise.", "三人中只有一人说真话。小敏说盒里有球，阿俊说没有球，小拉说没有钥匙。有钥匙填1，没有填0。"),1,
        tr("공이 있다는 말과 없다는 말 중 하나가 참이에요. 따라서 열쇠가 없다는 말은 거짓이라 열쇠가 있어요.", "One of the two statements about the ball is true. Therefore the statement that there is no key is false, and a key is present.", "关于球的两句话中恰有一句真，因此没有钥匙是假话，盒里有钥匙。"))),

    lesson(15, "geometry", "fit-puzzle-pieces-to-matching-boundary-notches",
      tr("오목한 경계를 따라 퍼즐 맞추기", "Match puzzle pieces along the notched boundary", "沿着凹凸边界拼图"),
      tr("그림의 위쪽 좁은 부분과 아래쪽에 남은 부분을 나누어 봐요.", "Separate the narrow upper part of the gap from the lower part.", "把上端狭窄的空处和下方剩余区域分开观察。"), [
      step(tr("2번 조각을 구멍의 위쪽에 맞춰요", "Fit piece two into the upper gap", "把2号拼片放进上方空缺"),
        tr("위쪽에 두 칸이 나란히 붙어 있고 그 왼쪽 아래로 계단처럼 꺾여요. 2번의 바깥선을 돌려 맞추면 위쪽과 왼쪽의 빈 칸을 채워요.", "The top gap has two spaces side by side, and its boundary steps down to the left. Turn piece two to follow that outline and fill the upper-left spaces.", "上端并排有两格，往左下呈阶梯状。转动2号拼片，让它沿轮廓填满上方与左侧的空格。"),
        [315,357,397,440], puzzleSlots([[1,3],[1,4],[2,2],[2,3],[3,1],[3,2],[3,3]])),
      step(tr("4번이 아래쪽에 남은 빈 칸을 채워요", "Piece four fills the remaining lower gap", "4号拼片填满下方剩余空缺"),
        tr("나머지 공간은 오른쪽 한 칸, 이어진 가로 세 칸, 그 왼쪽 아래 두 칸이에요. 4번 조각의 모양이 남은 경계에 맞아요. 따라서 2번과 4번이에요.", "The gap left over has one upper-right space, three in a row below it and two lower-left spaces. Piece four fits this boundary. The pair is two and four.", "剩余空间的上层右侧有一格，下一层连着三格，再往左下有两格。4号拼片正好符合这段轮廓，所以选2号和4号。"),
        [315,357,397,440], puzzleSlots([[3,4],[4,3],[4,4],[4,5],[5,2],[5,3]]))
      ], practice(tr("2행 4열의 빈 격자에 조각 두 개를 맞춰요. 첫 조각이 위 칸 세 개와 그 아래 한 칸을 덮으면, 아래 행에 아직 빈 칸은 몇 개예요?", "Two pieces fill a grid of two rows and four columns. The first covers three squares in the top row and one below. How many squares of the bottom row are still empty?", "用两块拼片铺满2行4列的格板。第一块覆盖上排3格和下排1格。下排还有几格空着？"),3,
        tr("아래 행 네 칸 중 한 칸만 덮였으므로 세 칸이 비어 있어요.", "One out of four bottom squares is covered, leaving three empty.", "下排四格只盖住一格，还空三格。"))),

    lesson(16, "counting", "colour-a-rectangular-layout-by-fixing-its-central-colour",
      tr("가운데 직사각형의 색을 정해 색칠 방법 세기", "Fix the centre colour and count the layouts", "先定中央长方形的颜色，再数涂法"),
      tr("윗줄 가운데에 있는 직사각형이 어느 칸들과 변을 공유하는지 보세요.", "Check which rectangles share an edge with the top middle one.", "看上排中间的长方形和哪些格子共边。"), [
      step(tr("윗줄 가운데 색에는 세 가지 선택이 있어요", "The top-middle rectangle has three choices", "上排中间格有三种颜色可选"),
        tr("윗줄 가운데 직사각형은 나머지 네 직사각형과 변을 공유해요. 가운데 색을 하나 고르면 바깥의 네 칸은 나머지 두 색만 쓸 수 있어요.", "The top-middle rectangle shares an edge with each of the other four rectangles. Once its colour is fixed, the four outside rectangles can use only the two remaining colours.", "上排中间的长方形与其他四个长方形都共边。中间颜色定下后，外侧四格只能用剩下的两色。"),
        [542,508,656,607], [rect(582,515,616,565)], ["3"]),
      step(tr("바깥 네 칸의 색을 번갈아 놓아요", "Alternate the two colours along the outside path", "沿外侧用剩下两色交替填"),
        tr("왼쪽 위에서 왼쪽 아래, 오른쪽 아래, 오른쪽 위로 이어져요. 첫 바깥 칸의 색은 두 가지 중 고를 수 있고, 그 뒤는 번갈아 놓는 한 가지뿐이에요. 3×2＝6가지예요.", "The outside rectangles run from upper left to lower left, lower right and upper right. Pick either colour for the first and alternate for the rest. This gives 3×2＝6 layouts.", "外侧按左上、左下、右下、右上的顺序相连。第一格可选两色中的一种，其余只能交替使用。共有3×2＝6种。"),
        [542,508,656,607], [[[563,538],[568,582],[625,583],[633,538]]], ["3 × 2 = 6"], [[562,535,"1"],[568,584,"2"],[625,584,"1"],[633,535,"2"]])
      ], practice(tr("네 칸이 한 줄에 있어요. 색 네 가지로 칠하되 이웃한 칸은 달라야 하고, 사용할 색 수에는 제한이 없어요. 몇 가지로 칠할 수 있나요?", "Four squares are in a row. Use any of four colours, with neighbouring squares different. How many colourings are there?", "一行有四格，可以任选四种颜色来涂，相邻格必须不同色。不要求四种都用到，有多少种涂法？"),108,
        tr("첫 칸에는 네 가지, 나머지 각 칸에는 바로 앞의 색을 뺀 세 가지가 있어요. 4×3×3×3＝108이에요.", "There are four choices for the first and three for each later square. The total is 4×3×3×3＝108.", "首格四种，随后每格排除前一格的颜色，有三种。总数是4×3×3×3＝108。"))),

    lesson(17, "counting", "reorder-a-stack-by-flipping-top-blocks",
      tr("위쪽 블록을 뒤집어 쌓는 순서 바꾸기", "Reorder a stack by reversing its top blocks", "翻转顶部方块来调整顺序"),
      tr("초록 블록을 맨 아래에 보내려면 언제 전체를 뒤집어야 하는지 봐요.", "Decide when you must flip the whole stack to move green to the bottom.", "想一想要把绿色块移到底部，何时必须翻转整叠。"), [
      step(tr("초록 블록을 먼저 맨 위에 올려요", "Bring green to the top first", "先把绿块移到顶端"),
        tr("초록을 맨 아래로 보내는 동작은 전체를 뒤집는 것이에요. 처음부터 전부 뒤집으면 파랑이 밑으로 가요. 먼저 위 두 개를 뒤집어 초록을 맨 위로 보내요.", "Only a flip of all four can change the bottom block. Flipping all four first sends blue to the bottom. Flip the top two first to bring green up.", "只有翻转全部四块才会改变最底块。一开始全翻会把蓝块放到底部。先翻最上面两块，让绿块到顶端。"),
        [564,631,644,700], [rect(577,638,628,670)]),
      step(tr("전체를 뒤집은 뒤 위 세 개를 바로잡아요", "Flip the whole stack and fix the top three", "翻转整叠后再把顶部三块调好"),
        tr("네 개를 뒤집어 초록을 맨 아래에 두면 위에서 빨강, 주황, 파랑 순이에요. 위 세 개를 한 번 더 뒤집으면 원하는 순서예요. 두 번 안에는 초록을 맨 아래로 보낸 직후에도 위 순서가 틀려요. 최소 세 번이에요.", "Flipping all four puts green at the bottom. The top reads red, orange, blue, so flip those three to finish. The top order after two moves is wrong, so three are needed.", "全翻后绿块到了最底，顶部顺序是红、橙、蓝。再翻最上面三块就得到目标。若只用两步，绿块刚到底时上面顺序仍错，所以最少三步。"),
        [567,773,645,840], [rect(579,782,633,827)], ["2 → 4 → 3"])
      ], practice(tr("위부터 파랑, 빨강, 초록 순으로 놓인 세 블록이 있어요. 한 번에 맨 위부터 골라 뒤집을 수 있어요. 초록, 빨강, 파랑 순으로 바꾸려면 최소 몇 번 뒤집어요?", "Three blocks are stacked blue, red, green from top to bottom. You may flip a group from the top. What is the fewest flips to make the order green, red, blue?", "三个方块从上到下为蓝、红、绿。每次可取顶部连续若干块翻转。变成绿、红、蓝最少几次？"),1,
        tr("세 개 모두의 순서를 반대로 하면 바로 초록, 빨강, 파랑 순이 돼요.", "Flip the whole stack once to reverse its order to green, red, blue.", "把整叠一次翻转，顺序就成为绿、红、蓝。"))),
    lesson(18, "number", "compare-exact-finishes-with-different-jump-sizes",
      tr("서로 다른 칸 수로 뛰어 결승에 정확히 닿기", "Land exactly on the finish with different jump sizes", "用不同步长恰好到达终点"),
      tr("결승까지 11칸이에요. 결승을 한 번 지나쳤다면 다음 바퀴까지 세어요.", "The finish is eleven spaces away. Include another lap if a jump passes it.", "终点相隔11格。如果一步越过终点，就继续计算下一圈的距离。"), [
      step(tr("한 바퀴 길이와 결승까지 칸 수를 세어요", "Count the lap length and the distance to the finish", "数出一圈和到终点的格数"),
        tr("출발에서 결승까지 반 바퀴는 11칸, 한 바퀴는 22칸이에요. 결승에 정확히 닿는 총 이동 칸 수는 11, 33, 55처럼 모두 홀수예요.", "The finish is half a lap away, or 11 spaces. A full lap is 22 spaces. The total distance at each exact finish is 11, 33, 55 and so on, always odd.", "终点在半圈处，相隔11格；一整圈22格。恰好到终点时总共走11、33、55等格数，始终是奇数。"),
        [428,93,647,350], [rect(520,95,570,145),rect(526,329,553,347),[[540,139],[593,155],[630,199],[638,253],[615,306],[566,336],[540,339]]], ["11, 33, 55"]),
      step(tr("두 동물이 11번 만에 결승에 닿아요", "Two animals reach the finish in eleven jumps", "两只动物都跳11次到达终点"),
        tr("토끼는 짝수 칸만 뛰므로 결승에 정확히 닿을 수 없어요. 비버는 11칸을 11번에 가고, 캥거루는 11칸을 지나 처음으로 3의 배수인 33칸에서 11번 만에 결승에 닿아요.", "The rabbit always travels an even number of spaces, so it cannot land on the finish. The beaver reaches 11 in eleven jumps. The kangaroo first lands at 33, also in eleven jumps.", "兔子走的总格数始终为偶数，所以不能恰好到终点。海狸走11步到达。袋鼠第一次恰好到终点时走了33格，也用了11步。"),
        [121,403,538,427], [rect(127,405,511,422)], ["11 ÷ 1 = 11", "33 ÷ 3 = 11"])
      ], practice(tr("18칸인 원형 길에서 출발점의 맞은편이 결승점이에요. 세 칸씩 뛰면 결승에 처음으로 정확히 닿기까지 몇 번 뛰나요?", "A circular course has 18 spaces. The finish is opposite the start. With jumps of three spaces, how many jumps first land exactly on the finish?", "环形跑道有18格，终点在起点正对面。每跳走3格，最少跳几次恰好到终点？"),3,
        tr("반 바퀴가 9칸이고 9÷3＝3번이면 정확히 닿아요.", "Half a lap is nine spaces, which takes exactly three jumps of three.", "半圈9格，9÷3＝3步恰好到终点。"))),

    lesson(19, "number", "equalise-two-sums-by-swapping-a-pair",
      tr("두 합을 같게 만드는 수의 차 찾기", "Find the exchange that balances two sums", "找出能让两组和相等的交换"),
      tr("두 색의 합을 합친 뒤, 같아졌을 때 각각의 합을 구해요.", "Combine the two sums and find what each should be after balancing.", "先求两种颜色的总和，再算平衡后每组应是多少。"), [
      step(tr("각 색의 목표 합은 30이에요", "Each colour should total thirty", "每种颜色的目标和是30"),
        tr("회색은 합이 20, 흰색은 40이에요. 두 수를 서로 바꿔도 전체 합은 60이라 같게 만들려면 각각 30이 돼야 해요.", "The grey cells total 20 and the white cells total 40. Swapping keeps the total at 60, so each colour needs 30.", "灰格总和20，白格总和40。交换后合计仍为60，因此两边各应为30。"),
        [543,480,659,535], [rect(549,487,652,529)], ["(20 + 40) ÷ 2 = 30"]),
      step(tr("흰색에서 10 더 큰 수를 찾아요", "Find a white entry that is ten greater", "找出比灰格数字大10的白格数字"),
        tr("회색 합이 10 늘어나려면 회색 칸에 지금보다 10 큰 수가 들어와야 해요. 회색 1과 흰색 11을 바꾸면 두 합이 모두 30이에요.", "The grey sum needs to increase by ten. A white number ten larger than its grey partner must come in. Exchange grey 1 with white 11 to make both sums 30.", "灰格总和需要增加10，因此换进来的白格数必须比换出去的灰格数大10。交换灰格1与白格11，两边都变成30。"),
        [543,480,659,535], [rect(548,486,574,510),rect(629,507,654,530)], ["11 − 1 = 10"])
      ], practice(tr("회색 카드의 합이 24, 흰색 카드의 합이 36이에요. 두 색에서 카드 한 장씩 바꿔 합을 같게 하려면 흰색 카드는 회색 카드보다 얼마 커야 하나요?", "Grey cards sum to 24 and white cards to 36. To balance the sums by exchanging one card of each colour, how much larger must the white card be?", "灰卡总和24，白卡总和36。各交换一张卡来平衡总和，白卡上的数应比灰卡上的数大多少？"),6,
        tr("각각 30이 되어야 해요. 회색에 들어오는 수가 나가는 수보다 6 크면 돼요.", "Each sum needs to be 30. The incoming card must be six greater than the outgoing one.", "两组都要变成30，换进来的数应比换出去的大6。"))),

    lesson(20, "geometry", "trace-gear-and-belt-directions-to-move-boxes",
      tr("맞물린 톱니와 벨트의 회전 방향 따라가기", "Follow the rotations through gears and belts", "沿齿轮和传动带追踪转向"),
      tr("맞물린 톱니와 교차한 벨트는 방향을 바꾸고, 교차하지 않은 벨트는 방향을 유지해요.", "Meshed gears and crossed belts reverse direction. An open belt keeps it.", "相啮合的齿轮和交叉传动带会反向，未交叉的传动带保持同向。"), [
      step(tr("왼쪽 도르래의 회전 방향을 구해요", "Find the left pulley’s direction", "确定左侧滑轮的转向"),
        tr("A가 시계 방향이면 맞물린 작은 톱니는 반시계, 그 옆 왼쪽 큰 톱니는 시계 방향이에요. 아래의 교차 벨트를 지나면 왼쪽 도르래는 반시계 방향이 돼요. 오른쪽 줄에 달린 2번이 올라가요.", "A turns clockwise. Its small neighbour turns anticlockwise, then the large left gear turns clockwise. The crossed belt reverses that at the left pulley. Its right-hand rope rises, lifting box 2.", "A顺时针转，小齿轮反向，左侧大齿轮再反向为顺时针。交叉带又反向，左下滑轮逆时针，右侧绳子向上，抬起2号箱。"),
        [142,628,204,832], [line(179,657,190,689),line(190,689,160,709),line(158,714,169,761),[[175,813],[175,787],[171,795],[175,787],[179,795]]], [], [[163,761,"↺"]]),
      step(tr("오른쪽 도르래에서는 왼쪽 줄이 올라가요", "The left rope rises on the right pulley", "右侧滑轮的左绳上升"),
        tr("위의 가로 벨트는 교차하지 않아 오른쪽 작은 톱니도 반시계 방향이에요. 이어서 두 번 맞물려 아래 작은 톱니는 다시 반시계 방향이에요. 교차 벨트 뒤의 도르래는 시계 방향이고, 왼쪽 줄의 3번이 올라가요.", "The horizontal belt keeps the small right gear anticlockwise. Two gear contacts leave its lower gear anticlockwise too. The crossed belt turns the right pulley clockwise, lifting box 3 on its left rope.", "横向传动带不交叉，右上小齿轮也是逆时针。两次啮合后，右下小齿轮仍逆时针。经过交叉带，滑轮顺时针转，左绳抬起3号箱。"),
        [178,667,286,832], [line(190,689,235,689),line(235,689,268,705),line(268,705,254,735),line(252,736,225,765),[[210,813],[210,786],[206,794],[210,786],[214,794]]], [], [[224,766,"↻"]])
      ], practice(tr("한 톱니가 시계 방향으로 돌고, 이와 맞물린 톱니가 교차 벨트로 아래 도르래를 돌려요. 도르래가 시계 방향이면 1, 반시계 방향이면 2를 써요.", "A gear turns clockwise. It meshes with a second gear, which drives a pulley through a crossed belt. Enter 1 for clockwise pulley rotation or 2 for anticlockwise.", "一个齿轮顺时针转，与第二个齿轮啮合。第二个齿轮用交叉带带动滑轮。滑轮顺时针填1，逆时针填2。"),1,
        tr("맞물린 곳에서 한 번, 교차 벨트에서 다시 한 번 바뀌어요. 총 두 번 바뀌어 시계 방향이에요.", "Meshing reverses the direction once and the crossed belt reverses it again. The pulley turns clockwise.", "啮合处反转一次，交叉带再反转一次，所以滑轮顺时针转。"))),

    lesson(21, "counting", "restore-a-middle-pyramid-cell-by-double-counting",
      tr("도형 피라미드의 가운데 칸 복원하기", "Recover the middle cell of a picture pyramid", "还原图形金字塔底层的中间一格"),
      tr("맨 아랫줄의 그림이 꼭대기까지 몇 경로로 올라가는지 그려 봐요.", "Trace how many routes carry figures from each bottom cell to the top.", "沿路线看看每个底层格的图形会经过几条路径到顶层。"), [
      step(tr("아래 가운데 도형은 두 번 세어져요", "Figures from the bottom centre are counted twice", "底层中间的图形被数两次"),
        tr("아래의 왼쪽과 오른쪽 도형은 각각 위 칸 하나만 거쳐요. 가운데 도형은 바로 위 두 칸 모두에 들어가므로 꼭대기에서 각각 두 번 나타나요.", "A figure from either outer cell goes through just one middle-row cell. A figure from the bottom centre goes through both, so it appears twice at the top.", "底层两侧的图形分别只经过中层一格。底层中间的图形进入中层两格，所以在顶层出现两次。"),
        [503,110,652,189], [rect(551,160,599,187),[[572,165],[553,149],[571,132]],[[578,165],[597,149],[580,132]]], ["1 + 2 + 1"]),
      step(tr("양쪽에서 올라온 그림을 먼저 빼요", "Remove the figures contributed by the outside cells", "先扣去两侧格带来的图形"),
        tr("꼭대기의 원 네 개, 삼각형 두 개, 사각형 하나에서 양쪽 아래의 원 두 개와 사각형 하나를 빼요. 남은 원 두 개와 삼각형 두 개를 반으로 나누면 가운데 칸에는 원 한 개와 삼각형 한 개가 들어가요.", "Remove the two circles and one square from the outer cells. The top then has two circles and two triangles left. Halve both counts to get one circle and one triangle in the bottom centre.", "从顶层扣掉底层两侧的两个圆和一个正方形。剩两个圆和两个三角形，各减半，得到底层中间是一圆一三角形。"),
        [310,289,402,328], [rect(316,294,395,326)], ["(4 − 2) ÷ 2 = 1", "2 ÷ 2 = 1"])
      ], practice(tr("아래 줄 세 칸의 이웃한 두 칸씩을 합쳐 위의 두 칸을 만들고, 그 둘을 합쳐 꼭대기를 만들어요. 꼭대기 원이 9개, 아래 양쪽에 원이 각각 2개와 1개라면 아래 가운데 원은 몇 개예요?", "Combine each pair of neighbouring bottom cells, then combine the two resulting cells at the top. The top has nine circles and the two outer bottom cells have two and one. How many circles are in the bottom middle?", "底层相邻两格的图形合成上一层的两格，再合成顶层。顶层有9个圆，底层两侧各有2个和1个。底层中间有几个圆？"),3,
        tr("아래 양쪽의 원 세 개를 빼면 여섯 개예요. 가운데 원은 두 번씩 올라오므로 원래 세 개예요.", "Remove the three outer circles. The six remaining copies come from the middle twice, so its original count is three.", "扣掉两侧的三个圆，剩六个。中间每个圆算了两次，所以原有三个。"))),

    lesson(22, "geometry", "subtract-known-unit-cubes-from-a-plan-count",
      tr("위에서 본 표로 더한 쌓기나무 세기", "Count the added cubes from the top-view table", "从俯视表中求添加的小正方体数量"),
      tr("둘을 합친 입체의 전체 개수와 이미 주어진 입체의 개수부터 구해요.", "Count the cubes in the combined and known structures first.", "分别数出合体结构与已知结构有多少个小正方体。"), [
      step(tr("표의 수를 더하면 쌓기나무 15개예요", "Sum the table to get fifteen cubes", "把表中数字相加，得到15块"),
        tr("표의 각 수는 그 자리에서 기둥을 이루는 쌓기나무 수예요. 세 줄을 더하면 8＋5＋2＝15개예요.", "Each number gives the number of cubes in its column. The three row totals are 8, 5 and 2, making 15 cubes.", "表中每个数是相应位置叠起的方块数。三行的和为8、5、2，总共15块。"),
        [503,413,574,481], [rect(507,416,568,437),rect(507,438,568,458),rect(507,458,568,478)], ["8 + 5 + 2 = 15"]),
      step(tr("이미 주어진 8개를 빼고 보기의 개수를 비교해요", "Subtract the eight known cubes and compare the options", "减去已知的8块，再比较选项"),
        tr("오른쪽 입체는 높이가 3, 2, 2, 1인 기둥이라 8개예요. 더한 입체는 7개가 필요해요. D에서 높이 3인 한 기둥, 높이 2인 한 기둥, 한 개짜리 두 기둥을 세면 7개예요.", "The known solid has columns of 3, 2, 2 and 1 cubes, totalling eight. The added solid needs seven cubes. Option D has one column of three, one of two and two single cubes.", "已知结构的柱高为3、2、2、1，共8块。加入的结构需要7块。D里有一柱3块、一柱2块、两柱各1块，共7块。"),
        [454,491,551,563], [rect(471,498,542,554)], ["15 − 8 = 7"])
      ], practice(tr("두 쌓기나무 입체를 합친 뒤 위에서 보니 기둥 높이가 4, 3, 2, 1이에요. 처음 입체가 6개였다면 더한 입체는 몇 개예요?", "After two cube structures are combined, the column heights are 4, 3, 2 and 1. The first structure had six cubes. How many cubes were added?", "两个小正方体结构合在一起后，柱高为4、3、2、1。原来的结构有6块，后来加了几块？"),4,
        tr("합친 것은 10개이고 원래의 6개를 빼면 4개예요.", "The combined total is ten. Subtract the original six to get four.", "总共10块，减去原来6块，剩4块。"))),

    lesson(23, "geometry", "sequence-a-stamp-and-rotations-by-tracking-orientation",
      tr("표시와 도장의 회전 횟수를 따로 세기", "Track rotations of the corner and the stamp separately", "分别追踪角标和图章的旋转次数"),
      tr("모서리 표시는 처음부터 있지만 도장은 찍은 뒤에만 돌아가요.", "The corner mark is there at the start. The stamp can only rotate after it is drawn.", "角标从开始就有，图章只有盖上后才会随纸转。"), [
      step(tr("검은 모서리는 90°씩 세 번 돌아요", "The black corner turns three quarter turns", "黑角标转了三个90°"),
        tr("왼쪽 아래 모서리가 한 번 돌면 왼쪽 위, 두 번은 오른쪽 위, 세 번이면 오른쪽 아래예요. 따라서 종이를 시계 방향으로 세 번 돌렸어요.", "The lower-left corner moves to upper left, then upper right, then lower right. The paper made three clockwise quarter turns.", "左下角顺时针转一次到左上，两次到右上，三次到右下，所以纸共转了三次90°。"),
        [126,842,516,895], [rect(131,875,146,890),rect(501,875,514,890)], ["90° × 3 = 270°"]),
      step(tr("첫 회전 뒤 도장을 찍고 두 번 더 돌려요", "Stamp after the first turn, then turn twice more", "第一次转后盖章，再转两次"),
        tr("마지막 도장은 처음 찍힐 때보다 반 바퀴 돌아 있어요. 도장을 찍은 뒤 두 번을 돌려야 해요. 세 번의 회전 중 첫 번째와 두 번째 사이에 찍으므로 R, S, R, R 순서예요.", "The final stamp has turned half a turn since it was drawn, so two turns came after stamping. Stamp between the first and second turns, giving R, S, R, R.", "最终图章比刚盖上时转了半圈，所以盖章后还转了两次。应在第一次和第二次旋转之间盖章，顺序为R、S、R、R。"),
        [182,833,518,898], [rect(259,839,314,895),rect(483,851,516,889)], [], [[214,867,"R"],[286,867,"S"],[361,867,"R"],[432,867,"R"]])
      ], practice(tr("종이를 시계 방향으로 90°씩 네 번 돌리는 중 한 번 도장을 찍어요. 마지막의 도장이 찍힐 때보다 90° 돌아 있다면, 회전을 몇 번 마쳤을 때 도장을 찍었나요?", "Turn a paper clockwise by 90° four times and stamp it once along the way. If the stamp has rotated 90° at the end, how many turns had already been made when it was stamped?", "纸顺时针每次转90°，共转四次，中途盖一次章。若最后的图章比盖上时转了90°，盖章时已经转了几次？"),3,
        tr("도장 뒤에 한 번 돌았으니 네 번 중 세 번을 마친 뒤 도장을 찍었어요.", "One turn happened after stamping, so it was stamped after the third of the four turns.", "盖章后只转一次，所以盖章前已转三次。"))),
    lesson(24, "number", "space-stakes-by-the-greatest-common-divisor",
      tr("공약수로 같은 길이의 구간 만들기", "Use a common divisor to make equal intervals", "用公因数把跑道等分"),
      tr("이미 있는 세 구간이 각각 새 간격으로 나누어떨어져야 해요.", "Each of the three existing sections must be a whole number of new intervals.", "已有的三个区段都必须能被新间距整除。"), [
      step(tr("세 길이를 똑같이 나눌 수 있는 가장 큰 간격을 찾아요", "Find the greatest gap that divides all three sections", "找出能整除三段长度的最大间距"),
        tr("말뚝을 가장 적게 더 놓으려면 간격이 최대여야 해요. 24 m와 30 m를 모두 나누는 가장 큰 수는 6이고, 66 m도 6으로 나누어떨어져요. 따라서 간격은 6 m예요.", "Using the fewest extra stakes requires the greatest possible gap. The greatest common divisor of 24 and 30 is six, and six also divides 66. The gap is 6 m.", "要添加的桩最少，间距必须最大。24与30的最大公因数是6，66也能被6整除，所以间距为6米。"),
        [135,146,458,230], [line(145,210,205,210),line(206,210,281,210),line(282,210,445,210)], ["24 ÷ 6 = 4", "30 ÷ 6 = 5", "66 ÷ 6 = 11"]),
      step(tr("양 끝까지 센 뒤 기존 말뚝을 빼요", "Count both endpoints, then subtract the existing stakes", "算上两端，再减去已有木桩"),
        tr("120 m에는 6 m 구간이 20개 들어가요. 양 끝을 포함하면 말뚝이 21개 있어야 하므로 이미 있는 4개를 빼서 17개를 더 놓아요.", "A 120 m track has twenty 6 m intervals. Including both endpoints requires 21 stakes. Four are already in place, so add 17.", "120米可分成20段，每段6米。算上两端共需21根桩，扣去已有的4根，还需17根。"),
        [125,307,476,331], [rect(260,310,309,330)], ["120 ÷ 6 + 1 − 4 = 17"])
      ], practice(tr("이어진 15 m와 21 m 구간의 양 끝과 가운데에 말뚝이 있어요. 같은 간격으로 가능한 한 적게 추가하려면 말뚝을 몇 개 더 놓나요?", "Three stakes mark the ends of two consecutive sections of 15 m and 21 m. Add as few as possible so that all gaps are equal. How many new stakes are needed?", "三根木桩标出相连的15米和21米两段。要让间距相同且添加数量最少，还需几根？"),10,
        tr("가장 큰 공약수는 3이에요. 36 m를 3 m 간격으로 나누면 12구간, 말뚝은 13개라서 기존 3개를 빼면 10개예요.", "The largest gap is 3 m. The 36 m track has 12 gaps and 13 stakes, so 13−3＝10 must be added.", "最大间距3米。36米共12段、13根桩，扣除已有的3根，要加10根。"))),

    lesson(25, "number", "find-neighbours-when-pairs-change-stack-order",
      tr("두 블록씩 옮길 때 서로 이웃하는 두 수", "Find neighbours after moving blocks in pairs", "每次搬两块后找出相邻的数字"),
      tr("한 묶음 안의 위아래는 그대로이고, 묶음끼리의 순서만 바뀌어요.", "The order within each pair stays the same. Only the order of the pairs changes.", "每组内上下顺序不变，改变的只是各组之间的顺序。"), [
      step(tr("아래부터 두 개씩 묶어 새 탑을 읽어요", "Read the new tower from the bottom in pairs", "从下往上两块一组读新塔"),
        tr("맨 위 두 블록을 먼저 옮기면 새 탑의 아래에서 49, 50이 돼요. 다음은 47, 48이에요. 한 쌍 안에서는 작은 수가 아래, 큰 수가 위예요.", "The first two blocks moved give 49 and 50 from the bottom of the new tower. Then come 47 and 48. Within each pair the smaller number stays below the larger.", "先搬原塔最上面两块，新塔从下往上是49、50，再接47、48。每组内小数仍在下，大数在上。"),
        [566,344,649,481], [rect(613,438,642,477),line(588,358,625,452)], ["49, 50", "47, 48"]),
      step(tr("묶음 사이 경계에서 만나는 수를 찾아요", "Find the adjacent numbers across a pair boundary", "找出跨两组边界的相邻数"),
        tr("29, 30을 옮긴 다음 27, 28을 그 위에 올려요. 새 탑에 아래부터 29, 30, 27, 28이 놓여 30과 27이 서로 닿아요.", "The pair 29, 30 is moved before the pair 27, 28. From below they read 29, 30, 27, 28, so 30 and 27 touch.", "先搬29、30，再把27、28放在上面。新塔从下往上是29、30、27、28，所以30与27相邻。"),
        [268,598,498,619], [rect(272,599,408,616)], ["29, 30 | 27, 28"])
      ], practice(tr("아래부터 1에서 12까지 쌓인 블록을 맨 위에서 두 장씩 옮겨 새 탑을 만들어요. 한 쌍 안의 순서는 유지해요. 새 탑에서 7 바로 아래의 수는 무엇인가요?", "Blocks are numbered 1 to 12 from bottom to top. Move the top two at a time to make a new tower, keeping the order within each pair. Which number is directly below 7?", "方块由下而上编号1至12。每次从顶部搬两块叠成新塔，保持每组内部顺序。新塔里7正下方是哪个数？"),10,
        tr("새 탑은 아래부터 11, 12, 9, 10, 7, 8 순서로 시작해요. 그래서 7 아래가 10이에요.", "The new tower begins 11, 12, 9, 10, 7, 8 from the bottom. Ten is directly below seven.", "新塔由下至上从11、12、9、10、7、8开始，所以7下面是10。"))),

    lesson(26, "counting", "count-distinct-sums-by-the-number-of-cards-flipped",
      tr("뒤집은 카드 수로 서로 다른 합 세기", "Count distinct sums by how many cards are flipped", "按翻转的卡片张数统计不同的和"),
      tr("카드마다 뒤집었을 때 합이 얼마나 늘어나는지 비교해요.", "Compare how much each card adds when flipped.", "比较翻转每一张卡片时总和增加多少。"), [
      step(tr("각 카드를 한 장 뒤집을 때마다 3이 늘어요", "Each flipped card adds three", "每翻一张卡总和就增加3"),
        tr("작은 수가 모두 위면 1＋2＋3＝6이에요. 1에서 4, 2에서 5, 3에서 6으로 바뀔 때 어느 카드든 3씩 늘어요.", "With all the smaller sides up, the sum is 1＋2＋3＝6. Each flip, from 1 to 4, 2 to 5 or 3 to 6, adds three.", "较小的一面都朝上时，和为1＋2＋3＝6。从1到4、2到5或3到6，每翻一张都加3。"),
        [476,668,650,779], [line(598,701,631,701),line(598,733,631,733),line(598,762,631,762)], ["1 + 2 + 3 = 6"]),
      step(tr("몇 장을 뒤집었는지만 세어요", "Count how many cards were flipped", "只数翻了几张卡"),
        tr("뒤집은 카드 수가 0, 1, 2, 3장일 때 합은 6, 9, 12, 15예요. 서로 다른 합은 네 가지예요.", "Zero, one, two or three flips give 6, 9, 12 and 15. There are four distinct sums.", "翻0、1、2、3张时，和分别为6、9、12、15。共有四种不同的和。"),
        [123,888,481,912], [rect(193,894,227,909)], ["6, 9, 12, 15"])
      ], practice(tr("카드 네 장의 작은 수를 보이게 놓았을 때 합이 12예요. 어떤 카드를 뒤집어도 합은 2 늘어요. 가능한 서로 다른 합은 몇 가지예요?", "Four cards begin on their smaller sides with a sum of 12. Flipping any one adds two. How many distinct sums are possible?", "四张卡较小的一面朝上时和是12。翻任意一张都加2。不同的和有几种？"),5,
        tr("뒤집는 수가 0장부터 4장까지라 합은 12, 14, 16, 18, 20의 다섯 가지예요.", "Zero through four flips give five sums: 12, 14, 16, 18 and 20.", "翻0至4张得到12、14、16、18、20，共五种。"))),

    lesson(27, "number", "compare-bundle-prices-using-a-common-unit",
      tr("모자 한 개의 값으로 묶음 가격 비교하기", "Compare bundles in units of one cap", "以一顶帽子的价格为单位比较各组"),
      tr("모자 값을 1로 놓고 티셔츠, 치마, 벨트 순서로 값을 구해요.", "Take one cap as the unit and find the values of a T-shirt, a skirt and a belt in that order.", "把一顶帽子的价格定为1，再依次求T恤、裙子和腰带的价格。"), [
      step(tr("티셔츠와 치마의 값을 모자 값으로 계산해요", "Convert T-shirts and skirts into cap values", "把T恤和裙子的价格换成帽子单位"),
        tr("모자 한 개의 값을 1이라고 해요. 티셔츠 두 장이 모자 세 개와 같으니 티셔츠 한 장은 1.5예요. 치마 세 벌은 티셔츠 여덟 장과 같아서 치마 한 벌은 4예요.", "Use one cap as the unit. Two T-shirts cost three caps, so one T-shirt costs 1.5. Three skirts cost eight T-shirts, so one skirt costs four.", "一顶帽子记为1。两件T恤与三顶帽子同价，一件T恤为1.5。三条裙子与八件T恤同价，所以一条裙子为4。"),
        [122,83,667,135], [line(364,109,659,109),line(127,125,509,125)], ["3 ÷ 2 = 1.5", "8 × 1.5 ÷ 3 = 4"]),
      step(tr("같은 단위로 다섯 묶음의 값을 비교해요", "Compare the five bundles in the same unit", "用同一单位比较五组"),
        tr("벨트 두 개가 치마 다섯 벌 값이므로 벨트 하나는 10이에요. 보기 A부터 E까지 값은 30, 23, 41, 37, 15예요. 치마 여덟 벌과 티셔츠 여섯 장을 묶은 C가 41로 가장 커요.", "Two belts cost five skirts, so one belt costs ten. The bundle prices from A to E are 30, 23, 41, 37 and 15. C, eight skirts and six T-shirts, is greatest at 41.", "两条腰带与五条裙子同价，所以一条腰带为10。A到E依次为30、23、41、37、15。C的八条裙子和六件T恤共41，价格最高。"),
        [123,189,553,281], [rect(125,226,514,245)], ["8 × 4 + 6 × 1.5 = 41"])
      ], practice(tr("모자 한 개의 값이 2이고, 치마 한 벌은 모자 네 개 값이에요. 벨트 한 개는 치마 두 벌 값이에요. 벨트 한 개와 모자 다섯 개의 값은 얼마예요?", "One cap costs two units. A skirt costs as much as four caps, and a belt costs as much as two skirts. How much do one belt and five caps cost?", "一顶帽子值2元，一条裙子与四顶帽子同价，一条腰带与两条裙子同价。一条腰带和五顶帽子共多少钱？"),26,
        tr("치마는 8, 벨트는 16, 모자 다섯 개는 10이에요. 합은 26이에요.", "A skirt costs eight, a belt sixteen and five caps ten. The sum is 26.", "一条裙子值8，一条腰带值16，五顶帽子值10，合计26。"))),

    lesson(28, "counting", "work-backward-when-taking-the-last-tile-loses",
      tr("마지막 조각을 집는 사람이 지는 게임", "Work backward in a last-tile-loses game", "逆推取走最后一块就输的游戏"),
      tr("상대에게 한 조각만 남기면 무슨 일이 일어나는지부터 보세요.", "Start by asking what happens when the other player is left with one tile.", "先想想给对手只留一块时会发生什么。"), [
      step(tr("한 조각이 남으면 차례인 사람이 져요", "The player facing one tile loses", "只剩一块时，轮到的人会输"),
        tr("한 조각만 남으면 반드시 마지막 조각을 집게 돼요. 2~6개가 남으면 1~5개를 가져가 상대에게 딱 한 조각을 남길 수 있어요.", "With one tile left, the current player must take it and lose. With two through six left, the player can take between one and five to leave just one for the opponent.", "只剩一块时，轮到的人只能取最后一块而输。若剩2至6块，就能取1至5块，只给对手留一块。"),
        [121,297,672,352], [line(126,330,621,330)], ["2, 3, 4, 5, 6 → 1"]),
      step(tr("상대에게 일곱 조각을 남겨요", "Leave the opponent seven tiles", "给对手留下七块"),
        tr("상대에게 일곱 조각이 남으면 상대가 무엇을 골라도 내게 2~6개가 돌아와요. 그러면 한 조각을 남겨 이길 수 있어요. 열 개에서 세 개를 집어 일곱 개를 남겨요.", "From seven, any move leaves the next player two through six. That player can leave one and win. From ten take three, leaving seven for the opponent.", "让对手面对七块，他无论取几块，都会给我剩2至6块。我就能再留一块给他而赢。现在有十块，取三块，剩七块。"),
        [126,459,472,481], [rect(266,461,309,480)], ["10 − 3 = 7"])
      ], practice(tr("한 차례에 조각을 1개부터 3개까지 가져갈 수 있어요. 마지막 조각을 집으면 져요. 조각이 7개 남았을 때 이기려면 이번 차례에 최소 몇 개를 집어야 하나요?", "Take one, two or three counters per turn. Taking the last loses. From seven counters, what is the fewest you can take now to ensure a win?", "每次可取1至3枚，取最后一枚者输。现在剩7枚，要保证获胜，这次最少取几枚？"),2,
        tr("1개나 5개를 받은 사람은 져요. 7개에서 2개를 집어 5개를 남기면, 상대의 다음 선택에 맞춰 마지막 하나만 남길 수 있어요.", "One and five are losing positions. Take two to leave five; after the opponent plays you can leave them exactly one.", "剩1枚与5枚都是必败局面。取2枚留下5枚，对手取完后可以再给他留1枚。"))),

    lesson(29, "geometry", "compare-irregular-areas-using-complementary-triangles",
      tr("빈 삼각형을 비교해 가장 넓은 도형 찾기", "Compare shapes by the triangles left blank", "比较空白三角形来找最大面积"),
      tr("어느 도형이나 들어가는 2×2 정사각형의 빈 곳을 봐요.", "Compare the blank parts of the 2-by-2 square around each shape.", "比较每个图形外接的2×2正方形中的空白部分。"), [
      step(tr("W와 마름모는 정사각형의 절반을 채워요", "The W and diamond fill half their squares", "W和菱形都占正方形的一半"),
        tr("W 위쪽의 빈 삼각형 두 개를 합하면 넓이 1, 아래쪽의 빈 삼각형은 넓이 1이에요. 마름모 바깥에는 1×1 정사각형의 절반 크기인 삼각형 네 개가 있어요. 두 도형 모두 넓이는 2예요.", "The W's two upper gaps have combined area one, and its lower gap has area one. The diamond leaves four half-unit squares in the corners. Each shape has area two.", "W上方两个空三角形合计面积1，下方空三角形面积1。菱形四角各空半个单位正方形。两个图形的面积都是2。"),
        [148,529,327,599], [rect(155,536,213,592),rect(265,537,323,592)], ["4 − 2 = 2"]),
      step(tr("번개도 빈 삼각형 넓이를 더하면 절반이에요", "The lightning bolt also occupies half its square", "闪电也恰好占正方形的一半"),
        tr("번개를 가로 가운데에서 나눠요. 위쪽과 아래쪽의 2×1 직사각형에 각각 빈 삼각형이 두 개 있어요. 두 삼각형의 넓이는 각각 반 칸이라 색칠은 위에서 1, 아래에서 1, 모두 2예요.", "Split the lightning square across the middle. The top and bottom each leave two triangles of area one half in a 2-by-1 rectangle. Each half has shaded area one, giving two in all.", "沿中线把闪电外框分成上下两个2×1矩形。每个矩形都空两个面积为半格的三角形，所以上下各涂1，总面积2。"),
        [481,530,553,598], [rect(489,537,548,592),line(489,565,548,565)], ["1 + 1 = 2"]),
      step(tr("왕관의 빈 부분은 절반보다 작아요", "The crown leaves less than half blank", "王冠的空白面积小于一半"),
        tr("왕관 위 빈 삼각형의 밑변은 각각 1이고 높이는 2보다 작아요. 두 넓이의 합은 2보다 작아서 왕관 넓이는 2보다 커요. 그래서 왕관이 가장 넓어요.", "The crown's two blank triangles each have base one and height less than two. Together they occupy less than two, so the crown's area exceeds two and is largest.", "王冠上方两个空三角形的底各为1，高都小于2，总空白面积小于2。因此王冠面积大于2，也最大。"),
        [369,530,442,599], [rect(378,537,435,592),line(392,574,392,592),line(420,574,420,592)])
      ], practice(tr("한 변이 4 cm인 정사각형의 윗변을 밑변으로 하는 삼각형을 잘라 냈어요. 삼각형의 높이가 2 cm라면 남은 도형의 넓이는 몇 cm²인가요?", "A triangle with its base along the entire top edge is cut from a square of side length 4 cm. Its height is 2 cm. What is the remaining area in square centimetres?", "边长4厘米的正方形中，以整条上边为底切去高2厘米的三角形。剩余面积为几平方厘米？"),12,
        tr("정사각형은 16 cm², 삼각형은 4×2÷2＝4 cm²라 남은 넓이는 12 cm²예요.", "The square has area 16 and the triangle 4×2÷2＝4, leaving 12 square centimetres.", "正方形面积16，三角形面积4×2÷2＝4，剩余12平方厘米。"))),

    lesson(30, "geometry", "force-a-maze-route-using-entry-and-exit-constraints",
      tr("모든 흰 점을 한 번만 지나는 길 찾기", "Follow a path that visits every white point once", "找一条恰好经过每个白点一次的路径"),
      tr("시작과 끝을 제외하면 흰 점마다 들어오는 길 하나와 나가는 길 하나가 필요해요.", "Every white point except the two endpoints needs one way in and one way out.", "除起点和终点外，每个白点都需要一条进路和一条出路。"), [
      step(tr("선택할 수 있는 길이 두 개뿐인 점부터 이어요", "Begin with points that have only two available edges", "先连只有两条可用边的点"),
        tr("검은 점은 지나갈 수 없어요. 출발과 도착에는 선이 하나, 그 사이 흰 점에는 선이 두 개 필요해요. 가능한 길이 이미 필요한 수만큼뿐이면 그 선은 꼭 써야 해요.", "Black points block the path. The endpoints need one edge each and each other white point needs two. If only the required number of edges are available, all of them must be used.", "黑点不能经过。起点和终点各需一条边，其他白点各需两条。若可用边刚好等于需要的数量，就必须全用。"),
        [453,677,652,788], mazeFirstEdges),
      step(tr("이미 두 선이 연결된 점의 다른 길을 지워요", "Remove other choices at a point with two fixed edges", "在已有两条必走边的点删去其他路线"),
        tr("선 두 개가 정해진 점에는 더 연결하지 않아요. 그러면 그 옆의 흰 점도 고를 길이 줄어요. 남은 길이 두 개면 둘 다 이어서 같은 방법을 반복해요. X에는 왼쪽과 아래쪽 선이 남아요.", "Once two edges at a point are fixed, remove all its other choices. Neighbours then have fewer choices of their own. Repeat the rule where two choices remain. At X only the left and lower edges survive.", "一个点已有两条必走边后，删去它的其他边。相邻白点的选择也会随之减少。反复把仅余两条边的点连好，X最后只剩左边和下边。"),
        [453,677,652,788], [mazeBeforeMark, mazeAfterMark]),
      step(tr("출발점부터 이어서 X의 다음 방향을 읽어요", "Trace from the start and read the move after X", "从起点追踪，读出X之后的方向"),
        tr("정해진 길을 출발점부터 따라가면 X에는 왼쪽에서 들어와요. 흰 점을 한 번씩만 지나려면 X의 아래로 나가야 해요. 강조한 방향이 다음 이동이에요.", "Tracing the forced path from the start reaches X from its left. To visit each white point exactly once, the route leaves X downward. That is the next move.", "从起点沿确定的路线走，会从左侧进入X。每个白点只能走一次，因此必须从X向下离开。标出的方向就是下一步。"),
        [453,677,652,788], [mazeRoute, [mazePoint(2,5),mazePoint(3,5)]])
      ], practice(tr("길의 시작도 끝도 아닌 흰 점에서 왼쪽과 아래로만 이동할 수 있어요. 왼쪽에서 들어왔다면 다음에 아래로 가는 것이 맞을 때 1, 틀릴 때 0을 쓰세요.", "A white point other than the endpoints has usable edges only to the left and below. You entered from the left. Enter 1 if the next move must be down, or 0 otherwise.", "某白点不是起点也不是终点，只能与左、下两点连通。已经从左边进入。若下一步必须向下填1，否则填0。"),1,
        tr("왼쪽으로 돌아가면 같은 점을 다시 지나므로 다른 길인 아래쪽으로 가야 해요.", "Going back left would revisit a point, so the route must continue down.", "向左返回会重复经过白点，因此只能沿另一条边向下。"))),
  ];
});
