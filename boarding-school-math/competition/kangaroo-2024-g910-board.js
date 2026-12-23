(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2024Grade910 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the seven-page Thales Foundation paper.
  const pageEnds = [4, 9, 14, 18, 23, 28, 30];
  const answers = "AEDCBBDEACBBDBCBCDEBCCBDDABCBB";
  const questionFrames = [
    [44,54,672,192], [44,198,660,359], [44,366,677,581], [44,592,674,797],
    [44,55,673,297], [44,301,673,438], [44,447,683,632], [44,640,676,775], [44,780,694,910],
    [44,87,673,191], [44,202,690,358], [44,376,674,545], [44,548,694,792], [44,793,673,907],
    [44,85,671,326], [44,332,677,469], [44,497,677,705], [44,722,677,892],
    [44,70,675,221], [44,231,678,419], [44,443,677,617], [44,627,677,815], [44,830,677,937],
    [44,70,677,252], [44,261,677,400], [44,406,677,549], [44,563,676,710], [44,733,676,875],
    [44,86,677,223], [44,230,677,467]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames);

  return [
    lesson(1, "number", "compare-factors-in-a-fraction",
      tr("분자와 분모의 인수 비교", "Compare the numerator and denominator factors", "比较分子与分母中的因数"),
      tr("분모의 두 수를 분자의 수와 하나씩 비교해요.", "Match each factor in the denominator to its numerator factor.", "将分母里的两个因数分别与分子里的因数配对。"), [
      step(tr("두 인수의 배율을 찾아요", "Find the two scale factors", "找出两个倍数"),
        tr("20은 2의 10배이고, 2.4는 0.24의 10배예요. 따라서 분모는 분자의 100배예요.", "20 is ten times 2, and 2.4 is ten times 0.24. The denominator is therefore 100 times the numerator.", "20是2的10倍，2.4是0.24的10倍，所以分母是分子的100倍。"),
        [75,118,148,159], [rect(84,120,134,156)], ["10 × 10 = 100"]),
      step(tr("분수의 값을 소수로 써요", "Write the fraction as a decimal", "把分数写成小数"),
        tr("분자는 분모의 1/100이므로 값은 0.01이에요.", "The numerator is 1/100 of the denominator, giving 0.01.", "分子是分母的1/100，所以分数的值为0.01。"),
        [68,165,470,192], [rect(69,169,118,188)], ["1/100 = 0.01"])
      ], practice(tr("분수의 분자가 6×0.35이고 분모가 18×7이에요. 분모는 분자의 몇 배인가요?", "A fraction has numerator 6×0.35 and denominator 18×7. How many times the numerator is the denominator?", "一个分数的分子是6×0.35，分母是18×7。分母是分子的几倍？"),60,
        tr("18은 6의 3배, 7은 0.35의 20배이므로 60배예요.", "18 is three times 6; 7 is twenty times 0.35. Together the factor is 60.", "18是6的3倍，7是0.35的20倍，所以是60倍。"))),

    lesson(2, "geometry", "compare-cut-pieces-by-half-turn-and-area",
      tr("회전과 넓이로 자른 조각 비교", "Compare cut pieces by rotation and area", "用旋转和面积比较分割后的两块"),
      tr("가운데를 중심으로 반 바퀴 돌렸을 때 자른 선이 포개지는지 봐요.", "Test whether the cut matches itself after a half-turn about the centre.", "看切线绕正方形中心转半圈后能否重合。"), [
      step(tr("반 바퀴 돌렸을 때의 모양을 봐요", "Look for half-turn symmetry", "判断是否有半转对称"),
        tr("A부터 D까지는 중심을 기준으로 180° 돌리면 자른 선의 양 끝과 꺾이는 점들이 반대 순서로 겹쳐요. 따라서 두 조각이 서로 포개져요.", "In A through D, a 180° turn swaps the ends and reverses the corners along the cut. The two pieces match under the turn.", "A至D绕中心旋转180°后，切线两端交换，各转折点按相反次序重合。两块可以重合。"),
        [87,262,511,353], [line(105,345,166,345),line(214,345,274,345),line(324,345,384,345),line(434,345,495,345)]),
      step(tr("E의 두 조각은 넓이가 달라요", "E has two different areas", "E的两块面积不同"),
        tr("격자 위에 자른 선을 따라가면 위쪽 조각은 줄마다 4, 2, 3칸으로 모두 9칸이에요. 다른 쪽은 7칸이라 포개지지 않아요.", "Trace the cut in E. The upper piece covers 4, 2 and 3 squares in successive rows. That is 9 squares, leaving 7 for the other piece.", "沿E的切线数，上面一块依次占4、2、3格，共9格。另一块只有7格，所以不能重合。"),
        [530,266,616,354], [[[543,292],[573,292],[573,307],[558,307],[558,323],[603,323]]], ["4 + 2 + 3 = 9", "16 − 9 = 7"])
      ], practice(tr("36칸을 두 조각으로 나눴어요. 한 조각은 15칸이에요. 두 조각의 넓이 차는 몇 칸인가요?", "A 36-square board is cut into two pieces. One piece has area 15 squares. What is the difference between their areas?", "一块36格的板剪成两块，其中一块占15格。两块相差几格？"),6,
        tr("다른 조각은 21칸이므로 넓이가 6칸 차이 나요.", "The other piece has 21 squares, so the difference is 6.", "另一块有21格，面积相差6格。"))),

    lesson(3, "geometry", "compare-sums-at-die-vertices",
      tr("주사위 꼭짓점에서 만나는 세 면", "Add the three faces at each vertex", "把每个顶点相交的三个面相加"),
      tr("한 꼭짓점에서 모서리 하나를 따라가면 세 면 중 한 면만 마주 보는 면으로 바뀌어요.", "Moving along one edge changes exactly one of the three faces to its opposite.", "沿一条棱从一个顶点移到另一个顶点，三个面中只有一个变为相对面。"), [
      step(tr("마주 보는 면을 구해요", "Pair opposite faces", "配对骰子的相对面"),
        tr("P에서 만나는 면은 1, 2, 3이에요. 마주 보는 두 면의 합이 7이므로 각각 맞은편은 6, 5, 4예요.", "Faces 1, 2 and 3 meet at P. Opposite faces sum to 7, so their opposites are 6, 5 and 4.", "P处相交的是1、2、3。相对面点数和是7，所以对面分别是6、5、4。"),
        [524,388,671,522], [line(551,422,605,441),line(605,441,646,414),line(605,441,605,498)], ["1 + 6 = 7", "2 + 5 = 7", "3 + 4 = 7"]),
      step(tr("Q·R·S의 합을 비교해요", "Compare Q, R and S", "比较Q、R、S的点数和"),
        tr("Q에서는 2 대신 5가 와서 9, R에서는 1 대신 6이 와서 11, S에서는 3 대신 4가 와서 7이에요. 최댓값은 R의 11이에요.", "At Q, 2 becomes 5 and the sum is 9. At R, 1 becomes 6 and the sum is 11. At S, 3 becomes 4 and the sum is 7. R has the greatest sum.", "Q处用5换2，得9。R处用6换1，得11。S处用4换3，得7。最大是R处的11。"),
        [524,388,671,522], [rect(595,487,618,514),line(552,422,605,441),line(605,441,646,414)], ["9, 11, 7"])
      ], practice(tr("마주 보는 면끼리 합이 7인 주사위에서 한 꼭짓점에 1, 4, 5가 보여요. 그 꼭짓점과 모서리로 이어진 세 꼭짓점의 점 합 중 최댓값은 얼마인가요?", "Opposite faces of a die sum to 7. Faces 1, 4 and 5 meet at one vertex. What is the greatest face sum among the three vertices connected to it by an edge?", "骰子相对面的和为7。某个顶点相交的面是1、4、5。与它有棱相连的三个顶点中，点数和最大是多少？"),15,
        tr("1을 6으로 바꾸면 6＋4＋5＝15예요. 4나 5를 바꾸면 합이 작아져요.", "Replacing 1 with 6 gives 15. Replacing 4 or 5 instead lowers the original sum.", "把1换成6得15。若换4或5，原来的和反而变小。"))),

    lesson(4, "number", "count-a-foot-in-a-repeating-cycle",
      tr("반복되는 발자국에서 왼발 세기", "Count left-foot contacts in a cycle", "在脚印循环中数左脚"),
      tr("두 발로 착지하는 칸에서도 왼발이 바닥에 닿아요.", "The left foot touches the ground on squares with both feet as well.", "双脚落地的格子也算左脚着地。"), [
      step(tr("네 칸이 한 묶음이에요", "Group four squares into each cycle", "四格组成一个循环"),
        tr("왼발, 두 발, 오른발, 두 발이 반복돼요. 네 칸 가운데 오른발만 쓰는 칸을 빼면 왼발이 닿는 칸은 세 개예요.", "Left, both, right, both repeats. Three squares in each group include the left foot.", "左脚、双脚、右脚、双脚依次重复。每组四格有三格会用到左脚。"),
        [608,600,658,770], [rect(615,608,650,734),line(612,625,619,625),line(612,655,619,655),line(612,718,619,718)]),
      step(tr("세 번씩 열두 묶음을 세어요", "Count three contacts in each of twelve groups", "十二组，每组三次"),
        tr("48칸은 네 칸짜리 열두 묶음이에요. 묶음마다 세 번씩이므로 왼발이 바닥에 닿은 횟수는 36이에요.", "48 squares give twelve groups of four. Three left-foot contacts per group give 36.", "48格分成十二组，每组三次，所以左脚着地36次。"),
        [68,772,456,794], [rect(253,773,293,792)], ["48 ÷ 4 × 3 = 36"])
      ], practice(tr("조명이 빨강, 파랑, 파랑, 초록 순서로 반복돼요. 빨강부터 30번째까지 파랑은 몇 번 나오나요?", "Lights repeat red, blue, blue, green. Starting at red, how many of the first 30 are blue?", "灯光按红、蓝、蓝、绿循环。从红开始的前30次有几次蓝色？"),15,
        tr("28개까지 일곱 묶음에 파랑이 14번이고, 다음 두 개는 빨강과 파랑이라 한 번 더 나와요.", "Seven full groups give 14 blue lights. The last two are red and blue, adding one more.", "七个完整循环有14次蓝色，最后两次是红、蓝，再添一次蓝色。"))),

    lesson(5, "geometry", "minimise-retraced-segments-from-a-centre",
      tr("한붓으로 그리는 선분 길이의 최솟값", "Minimise the length drawn in one stroke", "求一笔画的最短总长度"),
      tr("시작·끝에 놓지 않은 가지는 왕복해야 해요.", "Every arm whose tip is not a start or finish must be retraced.", "不是起点也不是终点的枝条要往返。"), [
      step(tr("네 가지는 두 번 지나야 해요", "Four arms must be drawn twice", "四条枝要走两遍"),
        tr("중심에서 뻗은 가지가 여섯 개예요. 한 끝점에서 시작해 다른 끝점에서 끝내면 두 가지는 한 번씩 지나지만 나머지는 끝에서 중심으로 돌아가야 해요.", "Six arms meet at the centre. Starting and finishing at two tips lets you draw those arms once. Each other arm must take you to its tip and back.", "六条枝相交于中心。起点和终点所在的两条只画一次，其他各条到达端点后都要返回中心。"),
        [71,172,151,268], [line(88,229,129,229),line(111,229,140,182),line(111,229,91,195),line(111,229,130,262)]),
      step(tr("가장 긴 두 가지를 한 번씩 그어요", "Draw the two longest arms just once", "最长的两条各画一遍"),
        tr("전체 선분의 길이는 10 cm예요. 3 cm와 2 cm짜리 가지를 시작과 끝으로 잡으면 다시 그릴 길이가 5 cm로 가장 짧아요. 모두 15 cm예요.", "The arms total 10 cm. Choosing the 3 cm and a 2 cm arm as the start and finish minimises the repeated length to 5 cm. The total is 15 cm.", "各枝总长10厘米。选3厘米和一条2厘米的枝作起点和终点，重复画的最少为5厘米。共15厘米。"),
        [71,172,151,268], [line(111,229,140,182),line(111,229,130,262)], ["10 + (10 − 3 − 2) = 15"])
      ], practice(tr("한 점에서 길이가 1, 2, 3, 4인 선분 네 개가 나가요. 연필을 떼지 않고 모두 그릴 때 길이의 최솟값은 얼마인가요?", "Four segments of lengths 1, 2, 3 and 4 meet at one point. What is the shortest total length needed to draw them without lifting the pencil?", "长度为1、2、3、4的四条线段交于一点。不抬笔画出所有线段，最短总长度是多少？"),13,
        tr("3과 4짜리는 한 번씩, 1과 2짜리는 두 번씩 그으면 13이에요.", "Draw 3 and 4 once each and 1 and 2 twice each, giving 13.", "3和4各画一次，1和2各画两次，共13。"))),

    lesson(6, "geometry", "compare-circular-gaps-by-symmetry",
      tr("원과 정사각형 사이의 넓이 비", "Compare the gaps around four circles", "比较四个圆周围空隙的面积比"),
      tr("큰 정사각형을 원 한 개씩 들어가는 네 칸으로 나눠요.", "Divide the large square into four squares, each holding one circle.", "把大正方形分成四格，每格放一个圆。"), [
      step(tr("작은 정사각형 하나를 봐요", "Look at one small square", "看其中一个小正方形"),
        tr("가운데를 가로와 세로로 나누면 각 칸에 같은 원이 한 개씩 있어요. 원 밖 네 모서리의 빈 부분은 대칭으로 서로 포개져요.", "The two middle lines split the picture into four identical squares. Within each square, the four corner gaps outside its circle are congruent by symmetry.", "横竖各划一条中线，得到四个相同的小正方形。每格圆外四角的空隙因对称而全等。"),
        [584,309,663,389], [line(593,349,657,349),line(625,317,625,381)]),
      step(tr("검정 한 조각과 회색 세 조각을 비교해요", "Compare one black gap with three grey ones", "比较一个黑角与三个灰角"),
        tr("각 칸에서 큰 정사각형의 중심에 닿는 모서리만 검정이고 다른 모서리는 회색이에요. 검정 하나마다 같은 넓이의 회색 세 개가 있어 비는 1:3이에요.", "Each square has one black corner gap at the centre of the whole picture. The other three are grey, so the area ratio is 1:3.", "每格只有靠中心的一角是黑色，其他三角是灰色，且各角面积相同，所以面积比是1:3。"),
        [584,309,663,389], [rect(592,317,625,350),rect(617,341,626,350)], ["1 : 3"])
      ], practice(tr("같은 넓이의 구역 열두 개 중 네 개를 파랑, 여덟 개를 회색으로 칠해요. 파랑 넓이가 18이면 회색 넓이는 얼마인가요?", "Twelve equal regions contain four blue and eight grey regions. If the blue area is 18, what is the grey area?", "十二个等面积区域中，四个涂蓝、八个涂灰。蓝色总面积是18，灰色总面积是多少？"),36,
        tr("회색 구역 수가 파랑의 두 배라서 넓이는 36이에요.", "There are twice as many grey regions, so their total area is 36.", "灰色区域数是蓝色的两倍，所以灰色面积是36。"))),

    lesson(7, "geometry", "count-the-next-shell-of-cubes-by-layer",
      tr("겉면을 가리는 쌓기나무 세기", "Count the next shell of cubes by layer", "分层数出遮住外露面的方块"),
      tr("여러 겉면이 같은 빈칸과 닿으면 그 칸에는 쌓기나무 한 개면 충분해요.", "If several exposed faces meet the same empty position, just one cube fills it.", "若几个外露面都挨着同一个空位，只用一块填入该位置。"), [
      step(tr("바닥의 빈 자리 여덟 곳을 세어요", "Find the eight new ground-level cells", "找出底层八个新位置"),
        tr("바닥층은 가운데 한 칸과 그 둘레 네 칸이에요. 옆면들을 모두 가리려면 그 십자 모양의 바깥에 새 바닥 칸 여덟 곳을 채워요.", "The ground layer is a cross of five cubes. Covering its exposed side faces needs eight distinct cells just outside the cross.", "底层的五块组成十字形。要遮住露出的侧面，需在十字外的八个不同位置各加一块。"),
        [565,508,681,570], [rect(616,532,672,562)], ["8"]),
      {
        ...step(tr("위 두 층의 다섯 칸을 더해요", "Add five cubes in the upper layers", "再加上面两层的五块"),
          tr("둘째 층에서는 가운데 쌓기나무의 옆면 네 곳을 가려요. 셋째 층에서는 꼭대기 한 곳을 가려요. 바닥 여덟 곳과 합치면 13개예요.", "The second layer needs four cubes around its central cube. The third layer needs one cube above it. Together with the eight at ground level, that makes 13.", "第二层中心块的四个侧面要遮住，再在第三层顶上加一块。与底层八块合计13块。"),
          [609,508,681,570], [rect(633,515,659,551)], ["8 + 4 + 1 = 13"]),
        diagram: {
          viewBox: [0, 0, 214, 48],
          label: tr("왼쪽부터 바닥 8개, 둘째 층 4개, 셋째 층 1개를 색칠했어요.", "The highlighted cells show 8 at ground level, 4 on the next layer, and 1 on top.", "涂色格从左到右分别表示底层8块、第二层4块、顶层1块。"),
          shapes: [
            ...["..+../.+o+./+ooo+/.+o+./..+..","...../..+../.+o+./..+../.....","...../...../..+../...../....."].flatMap((layer, n) =>
              layer.split("/").flatMap((row, y) => [...row].flatMap((cell, x) => cell === "." ? [] : [
                ["rect", { x: 14+n*70+x*7, y: 2+y*7, width: 7, height: 7, class: cell === "+" ? "blue" : "shade" }]
              ]))),
            ...[8,4,1].map((v,n) => ["text",{ x: 31.5+n*70, y: 46, "text-anchor":"middle" },String(v)])
          ]
        }
      }
      ], practice(tr("바닥에 한 변에 3개씩, 높이 1층인 정사각형 모양으로 큐브 아홉 개가 있어요. 바닥에 닿는 면을 빼고 드러난 면마다 새 큐브를 맞댄다면 최소 몇 개를 더 놓아야 하나요?", "Nine cubes form a 3-by-3 square one layer high on a table. Cover every exposed face with a new cube, excluding the table-facing faces. What is the fewest new cubes?", "九块小正方体在桌面摆成一层3×3方阵。除贴桌面的面外，每个外露面都要贴一个新方块。最少加几块？"),21,
        tr("위에 9개, 네 변 바깥에 3개씩 필요해요. 9＋12＝21개예요.", "Use nine above and three along each of the four sides, giving 21.", "上面要9块，四边外面各要3块，共21块。"))),

    lesson(8, "number", "maximise-a-divisible-palindrome",
      tr("6의 배수인 가장 큰 세 자리 대칭수", "Find the largest three-digit palindrome divisible by six", "求最大的三位6的倍数回文数"),
      tr("6의 배수는 2와 3으로 모두 나누어떨어져요.", "A multiple of 6 is divisible by both 2 and 3.", "6的倍数同时能被2和3整除。"), [
      step(tr("양 끝자리는 8로 정해요", "Use 8 for the end digits", "把首尾两位定为8"),
        tr("양 끝자리 수는 같고 일의 자리는 짝수예요. 가장 크게 만들려면 가능한 가장 큰 짝수인 8을 양 끝에 넣어요.", "The first and last digits are the same, and the last is even. Try 8, the greatest possible even digit, at both ends.", "首尾数字相同，个位必须是偶数。要尽量大，先在首尾填最大的偶数8。"),
        [68,643,676,678], [line(338,654,453,654),line(254,671,368,671)], ["8 + 8 = 16"]),
      step(tr("가운데 숫자를 3의 배수 조건에 맞춰요", "Use divisibility by 3 for the middle digit", "利用3的整除规则确定中间位"),
        tr("가운데가 9이면 자릿수 합이 25라 3으로 나누어떨어지지 않아요. 8이면 합이 24여서 888이 가능하고 가장 커요.", "A middle 9 gives a digit sum of 25, not divisible by 3. A middle 8 gives 24, so 888 works and is the largest.", "中间填9时各位和25，不能被3整除。填8时和为24，所以888符合且最大。"),
        [68,748,480,773], [rect(427,751,470,767)], ["8 + 8 + 8 = 24"])
      ], practice(tr("5의 배수인 세 자리 대칭수 중 가장 큰 수를 구하세요.", "Find the largest three-digit palindrome divisible by 5.", "求最大的三位且能被5整除的回文数。"),595,
        tr("일의 자리가 0이나 5인데 첫자리는 0이 될 수 없어서 양 끝은 5예요. 가운데에 9를 쓰면 595예요.", "The units digit must be 0 or 5. The first digit cannot be zero, so both ends are 5. Put 9 in the middle for 595.", "个位是0或5，百位不能是0，因此首尾是5。中间填9，得到595。"))),

    lesson(9, "geometry", "find-a-missing-quadrilateral-angle",
      tr("정사각형과 정육각형 사이의 각", "Find the angle between the square and hexagon", "求正方形与正六边形之间的角"),
      tr("각 α와 O, C, D를 꼭짓점으로 하는 사각형을 찾아요.", "Find the quadrilateral with the marked angle and vertices O, C and D.", "找到包含所求角及O、C、D三个顶点的四边形。"), [
      step(tr("사각형의 나머지 세 각을 구해요", "Find the other three angles", "求其余三个内角"),
        tr("O의 각은 정육각형의 내각 120°예요. C에서 정사각형의 변과 대각선은 45°를 이루고, D는 90°예요.", "At O the angle is a regular hexagon's 120°. At C the square's side and diagonal form 45°, and D is a right angle.", "O处是正六边形内角120°。C处正方形边与对角线成45°，D处是90°。"),
        [574,778,690,870], [[[609,829],[638,854],[638,801],[618,801],[609,829]]], [], [[622,829,"120°"],[644,844,"45°"],[644,795,"90°"]]),
      step(tr("360°에서 세 각을 빼요", "Subtract the known angles from 360°", "从360°中减去已知三角"),
        tr("사각형 내각의 합이 360°이므로 α는 360°−120°−45°−90°＝105°예요.", "The quadrilateral angles sum to 360°, so the missing angle is 105°.", "四边形内角和是360°，所以所求角是105°。"),
        [574,778,690,870], [rect(611,794,629,814)], ["360° − 120° − 45° − 90° = 105°"])
      ], practice(tr("사각형의 세 내각이 85°, 120°, 65°예요. 남은 내각은 몇 도예요?", "Three interior angles of a quadrilateral are 85°, 120° and 65°. What is the fourth in degrees?", "四边形的三个内角为85°、120°、65°。另一个内角是多少度？"),90,
        tr("세 각의 합은 270°이므로 360°에서 빼면 90°예요.", "The known angles total 270°, leaving 90°.", "已知三角之和是270°，从360°减去它得到90°。"))),

    lesson(10, "number", "maximise-area-with-prime-side-lengths",
      tr("변의 길이가 소수인 직사각형의 최대 넓이", "Maximise area with prime side lengths", "求边长为质数的长方形最大面积"),
      tr("둘레의 절반이 가로와 세로의 합이에요.", "Half the perimeter is the sum of the width and length.", "周长的一半等于长与宽的和。"), [
      step(tr("합이 20인 두 소수를 찾아요", "Find pairs of primes that add to 20", "找出和为20的两个质数"),
        tr("둘레가 40 m라 가로와 세로의 합은 20 m예요. 작은 변으로 2, 3, 5, 7을 확인하면 두 변이 모두 소수인 쌍은 3과 17, 7과 13이에요.", "A perimeter of 40 m gives a width-plus-length of 20 m. Checking the possible smaller primes 2, 3, 5 and 7 leaves pairs 3 and 17, and 7 and 13.", "周长40米，长加宽是20米。较短的边只可能是2、3、5、7，配对后两边都是质数的只有3与17、7与13。"),
        [67,88,671,130], [line(320,106,494,106),line(75,122,327,122)], ["40 ÷ 2 = 20"]),
      step(tr("두 넓이를 비교해요", "Compare the two areas", "比较两个面积"),
        tr("가로와 세로를 곱하면 51 m²와 91 m²예요. 가장 넓은 것은 7 m와 13 m인 직사각형이에요.", "The products are 51 m² and 91 m². The 7 m by 13 m rectangle has the greatest area.", "长乘宽分别得51平方米与91平方米。7米乘13米的面积最大。"),
        [67,169,490,191], [rect(255,173,305,190),rect(427,173,473,190)], ["3 × 17 = 51", "7 × 13 = 91"])
      ], practice(tr("둘레가 48인 직사각형에서 가로와 세로의 길이가 모두 소수예요. 넓이의 최댓값은 얼마인가요?", "A rectangle has perimeter 48 and both side lengths are prime. What is the greatest possible area?", "长方形的周长为48，长和宽都是质数。最大面积是多少？"),143,
        tr("두 변의 합은 24예요. 가능한 쌍 5·19, 7·17, 11·13 중 11×13＝143이 가장 커요.", "The sides add to 24. Of the pairs 5 and 19, 7 and 17, and 11 and 13, the largest product is 143.", "两边的和为24。配对5与19、7与17、11与13中，11×13＝143最大。"))),
    lesson(11, "geometry", "find-a-trapezoid-base-using-equal-areas",
      tr("같은 넓이로 사다리꼴의 평행변 구하기", "Use equal areas to find a trapezium base", "利用等面积求梯形的短底"),
      tr("오른쪽 변을 정삼각형의 밑변으로 놓고 높이를 구하세요.", "Use the side of length 4 as the equilateral triangle's base.", "以长为4的右边为等边三角形的底边。"), [
      step(tr("정삼각형의 높이를 구해요", "Find the equilateral triangle’s height", "求等边三角形的高"),
        tr("왼쪽 꼭짓점에서 오른쪽 변의 중점으로 수선을 그어요. 한 변이 4, 반쪽 밑변이 2인 직각삼각형이 생겨 높이는 2√3 cm예요.", "Draw the perpendicular from the left vertex to the midpoint of the right side. The resulting right triangle has hypotenuse 4 and one leg 2, so the height is 2√3 cm.", "从左顶点向右边中点作垂线。所得直角三角形斜边4、一条直角边2，所以高为2√3厘米。"),
        [587,220,691,299], [line(624,258,671,258),line(671,231,671,259)], ["4² − 2² = 12"]),
      step(tr("직사각형의 너비에서 빼요", "Subtract the height from the rectangle width", "用长方形的宽减去三角形的高"),
        tr("정삼각형의 넓이는 4√3이고 직사각형은 그 세 배인 12√3이에요. 오른쪽 변이 4 cm이므로 너비는 3√3 cm예요. 그중 삼각형 높이를 빼면 물음표의 길이는 √3 cm예요.", "The triangle area is 4√3 and the rectangle has triple that area, 12√3. Its vertical side is 4 cm, so its horizontal width is 3√3 cm. Subtract 2√3 cm to get √3 cm.", "三角形面积为4√3，长方形面积为它的三倍12√3。竖边长4厘米，所以横宽为3√3厘米。减去三角形的高2√3厘米，问号处长√3厘米。"),
        [587,220,691,299], [line(599,258,623,258),line(599,289,671,289)], ["3√3 − 2√3 = √3"])
      ], practice(tr("높이가 8인 직사각형 안에 밑변 8, 높이 6인 삼각형이 있어요. 직사각형 넓이가 삼각형 넓이의 세 배라면 직사각형의 가로는 얼마인가요?", "Inside a rectangle of vertical height 8 is a triangle of base 8 and height 6. The rectangle has three times the triangle’s area. What is its horizontal width?", "高为8的长方形中有一个底8、高6的三角形。长方形面积是三角形的三倍，长方形的横宽是多少？"),9,
        tr("삼각형의 넓이는 24, 직사각형의 넓이는 72라서 가로는 72÷8＝9예요.", "The triangle area is 24, so the rectangle area is 72 and its width is 72÷8＝9.", "三角形面积是24，长方形面积是72，所以横宽是72÷8＝9。"))),

    lesson(12, "counting", "force-a-second-row-from-overlapping-letter-squares",
      tr("겹치는 네 칸을 이용해 글자 배열하기", "Fill the letter rows using overlapping squares", "用相邻的2×2方格确定字母排列"),
      tr("첫 줄을 A, B, C, D라고 놓고 둘째 줄을 채워 봐요.", "Start with A, B, C, D across the top and work out the bottom row.", "先令第一行是A、B、C、D，再推第二行。"), [
      step(tr("가운데 두 열이 순서를 정해요", "The two middle columns force the order", "中间两列决定顺序"),
        tr("왼쪽 네 칸의 아래 두 글자는 C와 D예요. 그 오른쪽으로 한 칸 민 네 칸을 보면 B와 C 아래에는 A와 D가 와야 해요. 둘째 열의 아래 글자가 D로 정해져요.", "The first two letters below are C and D. The middle square has B and C above, so it needs A and D below. Thus the second letter below is D.", "左边四格的下方字母是C和D。中间四格的上方是B和C，下方必须是A和D。因此第二列下方是D。"),
        [474,381,646,474], [rect(483,390,559,465),rect(521,390,597,465)], [], [[502,415,"A"],[541,415,"B"],[579,415,"C"],[616,415,"D"],[541,450,"D"]]),
      step(tr("윗줄 하나마다 아래 줄은 하나예요", "Each top row forces one bottom row", "每种上排只对应一种下排"),
        tr("나머지를 차례로 채우면 아래에는 C, D, A, B만 가능해요. 윗줄에 네 글자를 배열하는 24가지 각각에서 이 규칙으로 아래 줄이 정해져요.", "Complete the bottom as C, D, A, B. For any permutation of the top four letters, the same rule fixes the bottom row uniquely. There are 24 arrangements.", "下排只能填成C、D、A、B。不论上排怎样排列，同一规则都唯一确定下排。上排有24种，所以共有24种。"),
        [474,381,646,474], [rect(484,428,634,467)], ["4 × 3 × 2 × 1 = 24"], [[502,413,"A"],[541,413,"B"],[579,413,"C"],[616,413,"D"],[502,450,"C"],[541,450,"D"],[579,450,"A"],[616,450,"B"]])
      ], practice(tr("같은 2행 4열 표에서 윗줄 첫 칸은 A로 고정해요. 각 행과 이웃한 두 열의 2×2 정사각형마다 A, B, C, D가 각각 한 번씩 나오게 하는 전체 배열은 몇 가지인가요?", "Use a 2-by-4 grid with A fixed in the top-left cell. Each row and each neighbouring 2-by-2 square must contain A, B, C and D once. How many complete arrangements are there?", "在2行4列格中固定左上角是A。每行以及相邻两列构成的2×2方格都要把A、B、C、D各用一次。共有多少种填法？"),6,
        tr("윗줄 뒤의 세 자리를 3×2×1＝6가지로 정해요. 윗줄마다 아랫줄은 셋째, 넷째, 첫째, 둘째 순서로 하나뿐이에요.", "The remaining three top positions give 3×2×1＝6 orders. The bottom is fixed as the top's third, fourth, first and second letters.", "上排剩下三位有3×2×1＝6种顺序。下排依次取上排第三、第四、第一、第二个字母，唯一确定。"))),

    lesson(13, "geometry", "track-visible-area-when-moving-circles",
      tr("원을 옮겨 달라진 검정 넓이", "Track the change in exposed black area", "比较移动圆片后的可见黑色面积"),
      tr("두 그림 중 흰 원을 검정 위로 새로 옮긴 쪽을 보세요.", "Look for the white circle that moves onto an exposed black region.", "看看哪幅图把白圆移到了原本露出的黑色区域。"), [
      step(tr("첫 그림에서 흰 원은 회색 안에 있어요", "The white disc is inside the grey disc in Figure 1", "第一图的白圆完全在灰圆内"),
        tr("첫 그림에서 검정 위를 가리는 것은 회색 원이에요. 흰 원은 회색 안에 들어가므로 검정을 추가로 가리지 않아요.", "In Figure 1, the grey disc covers the black disc, and the white disc lies entirely within the grey disc. It covers no additional black area.", "第一图中灰圆盖住黑圆的一部分。白圆完全在灰圆内，因此没有多盖任何黑色。"),
        [509,587,592,674], [rect(543,620,566,645),rect(526,604,582,660)]),
      step(tr("나중에는 흰 원 넓이만큼 검정이 줄어요", "The white disc covers one more unit of black area", "白圆再盖掉一份黑色面积"),
        tr("두 번째 그림에서는 회색과 흰색이 나란히 검정을 가려요. 처음 검정 넓이가 흰 원의 7배였으니, 흰 원 하나가 더 가려 6배가 돼요. 비는 7:6이에요.", "In Figure 2, white and grey cover separate parts of the black disc. The original exposed area was seven white-disc areas. One more is covered now, leaving six. The ratio is 7:6.", "第二图的白圆、灰圆盖住的是不同区域。原来可见黑色是白圆面积的7倍，现在又盖掉一份，剩6倍，所以比为7:6。"),
        [609,587,691,674], [rect(637,596,661,618)], ["7 − 1 = 6", "7 : 6"])
      ], practice(tr("큰 색종이 위에 놓인 작은 원의 넓이가 5예요. 처음에는 그 작은 원이 이미 가려진 곳에 있고 검정이 45만큼 보여요. 그 원을 검정이 보이는 곳으로 완전히 옮기면 이제 검정이 보이는 넓이는 얼마인가요?", "A small disc of area 5 starts over an already covered part; the exposed black area is 45. Move the small disc entirely onto the exposed black region. What area of black remains visible?", "面积5的小圆片原先在已经被遮住的位置，露出的黑色面积是45。把小圆片完全移到原先露出的黑色区域，现在露出多少黑色？"),40,
        tr("옮긴 원이 검정을 5만큼 더 가리므로 45−5＝40이에요.", "The moved disc covers five more units, leaving 45−5＝40.", "小圆片多盖住5，剩45−5＝40。"))),

    lesson(14, "number", "recover-even-ages-from-a-product",
      tr("세 사람 나이의 곱에서 나이 구하기", "Recover the ages from their product", "由年龄乘积求年龄"),
      tr("두 해 뒤 손녀는 두 살이고 나머지 두 나이도 짝수예요.", "In two years the granddaughter will be 2, and the other two ages will be even.", "两年后孙女2岁，另外两人的年龄也都是偶数。"), [
      step(tr("2를 세 번 나누고 인수 쌍을 찾아요", "Remove the three factors of 2", "去掉三个因数2"),
        tr("2024에는 손녀 나이 2가 들어가고 나머지 두 짝수에서도 2를 하나씩 꺼낼 수 있어요. 2024÷8＝253＝11×23이에요.", "Remove a factor of 2 for the granddaughter and one from each even age. The remaining product is 253＝11×23.", "从孙女年龄取出2，再从其余两个偶数年龄各取出一个2，剩下的乘积是253＝11×23。"),
        [69,797,670,849], [line(386,838,658,838),line(208,820,565,820)], ["2024 ÷ 8 = 253", "253 = 11 × 23"]),
      step(tr("두 해 전 할머니 나이를 구해요", "Subtract two years from the grandmother’s age", "把祖母的年龄减去两岁"),
        tr("253의 인수 쌍은 1·253과 11·23이에요. 먼저 것을 쓰면 딸이 오늘 0살이라 성립하지 않아요. 두 해 뒤 할머니가 46살이므로 지금은 44살이에요.", "The factor pairs are 1 and 253, or 11 and 23. The first pair would make the daughter zero years old today. The second makes the grandmother 46 in two years, so she is 44 today.", "253的因数对是1与253、11与23。第一组会让女儿今天为0岁，不符合题意。第二组中祖母两年后46岁，现在44岁。"),
        [68,904,474,931], [rect(168,909,213,927)], ["2 × 23 − 2 = 44"])
      ], practice(tr("두 양의 짝수의 곱은 612이고 작은 수는 10보다 커요. 큰 수를 구하세요.", "Two positive even numbers have product 612, and the smaller is greater than 10. What is the larger number?", "两个正偶数乘积为612，较小的数大于10。较大的数是多少？"),34,
        tr("4로 나누면 153이에요. 짝을 이루는 인수는 1·153, 3·51, 9·17이에요. 작은 수가 10보다 크려면 18과 34를 써야 해요.", "Divide by 4 to get 153. Its pairs are 1 and 153, 3 and 51, or 9 and 17. Only doubled 9 and 17 give a smaller value above 10, so the larger is 34.", "除以4得153。因数对是1与153、3与51、9与17。只有9和17倍增后较小值大于10，所以较大数是34。"))),

    lesson(15, "geometry", "derive-an-equilateral-side-using-parallel-segments",
      tr("평행한 세 선분과 정삼각형의 둘레", "Build the triangle side from three parallel segments", "用平行线段求等边三角形的边长"),
      tr("P를 지나는 가로 선분을 오른쪽 변까지 이어요.", "Extend the horizontal line through P to the right side.", "把过P的水平线延长到右边。"), [
      step(tr("위쪽의 정삼각형을 찾아요", "Find the smaller equilateral triangles", "找出上方的小等边三角形"),
        tr("가로선을 연장하면 오른쪽에 P와 길이 3인 선분을 꼭짓점·변으로 하는 정삼각형이 생겨요. 가로 연장 부분도 3 m이므로 위쪽 큰 정삼각형의 밑변은 2＋3＝5 m예요.", "Extend the horizontal line through P. The line of length 3 belongs to a small equilateral triangle, so the extension is also 3 m. The upper triangle has base 2＋3＝5 m.", "延长过P的水平线。右边新围成的小等边三角形有一条3米的边，所以延长段也长3米。上方等边三角形的底长2＋3＝5米。"),
        [77,184,204,300], [line(121,241,162,241),[[136,240],[148,221],[162,241]]], ["2 + 3 = 5"]),
      step(tr("아래쪽은 평행사변형으로 비교해요", "Use a parallelogram below the horizontal line", "用下方的平行四边形比较"),
        tr("오른쪽 아래 부분에는 가로 방향의 마주 보는 두 변과 6 m에 평행한 두 변이 있어요. 오른쪽 바깥 변의 아래쪽 길이는 6 m예요. 한 변은 11 m, 둘레는 33 m예요.", "Below the horizontal line, the slanted sides of the right-hand parallelogram are equal, so the lower part of the outside side is 6 m. The full side is 11 m, and the perimeter is 33 m.", "水平线下方右侧的平行四边形有两条等长斜边，因此外侧下段长6米。完整边长11米，周长33米。"),
        [77,184,204,300], [[[136,241],[161,241],[186,284],[161,284],[136,241]],line(141,205,186,284)], ["3 × (5 + 6) = 33"])
      ], practice(tr("정삼각형 한 변이 내부의 평행선으로 4 cm, 5 cm, 7 cm의 세 부분으로 나뉘었어요. 정삼각형 둘레는 몇 cm예요?", "One side of an equilateral triangle is divided into lengths 4 cm, 5 cm and 7 cm. What is the perimeter in centimetres?", "等边三角形的一边被分成4厘米、5厘米、7厘米三段。周长是多少厘米？"),48,
        tr("한 변은 4＋5＋7＝16 cm이므로 둘레는 3×16＝48 cm예요.", "The side is 16 cm, so the perimeter is 3×16＝48 cm.", "一边长16厘米，所以周长3×16＝48厘米。"))),

    lesson(16, "algebra", "remove-repeated-factors-from-square-products",
      tr("여러 곱에서 두 번 센 인수 빼기", "Remove factors counted twice", "除去重复乘入的因数"),
      tr("바깥 정사각형 네 개를 곱할 때 흰 원이 몇 번씩 들어가는지 세세요.", "When multiplying the four outer square entries, count how often each white circle appears.", "把外围四个正方形中的数相乘时，看看每个白圈被乘了几次。"), [
      step(tr("흰 원은 두 번, 회색 원은 한 번씩 들어가요", "White circles occur twice and grey circles once", "白圈各出现两次，灰圈各出现一次"),
        tr("바깥 정사각형 네 개에서 가운데 흰 원은 각각 두 모서리에 해당하고, 바깥 회색 원은 한 사각형에만 들어가요.", "Each central white circle belongs to two outer squares. Each grey circle belongs to just one.", "中央每个白圈属于两个外围正方形，每个灰圈只属于一个。"),
        [546,335,662,445], [rect(590,349,619,376),rect(561,376,590,405),rect(619,376,648,405),rect(590,405,619,433)], ["10 × 4 × 6 × 24"]),
      step(tr("가운데 곱의 제곱으로 나눠요", "Divide by the square of the centre product", "除以中心乘积的平方"),
        tr("흰 원 네 개의 곱은 가운데의 12예요. 바깥 네 수의 곱을 12²로 나누면 회색 원의 곱 40이 남아요.", "The product of the four white circles is the central 12. Dividing the outer products by 12² leaves 40.", "四个白圈的乘积是中央的12。外围四数的乘积除以12²，留下灰圈的乘积40。"),
        [546,335,662,445], [rect(590,376,619,405)], ["5760 ÷ (12 × 12) = 40"])
      ], practice(tr("네 곱을 곱해 1620을 얻었어요. 구하려는 인수 외에 곱이 9인 다른 인수 묶음이 정확히 두 번 들어갔어요. 구하려는 인수들의 곱은 얼마인가요?", "Four products multiply to 1620. Besides the factors you want, a group of factors with product 9 is included exactly twice. What is the product of the wanted factors?", "四个乘积再相乘等于1620。除要求的因数外，一组乘积为9的因数恰好被乘了两次。所求因数的乘积是多少？"),20,
        tr("9×9＝81만큼 더 곱해졌으므로 1620÷81＝20이에요.", "Divide out both 9s: 1620÷81＝20.", "除去两次乘入的9，1620÷81＝20。"))),

    lesson(17, "counting", "sum-disjoint-frequency-counts",
      tr("빈도표에서 화병의 수를 한 번씩 세기", "Count each vase exactly once", "把每个花瓶恰好统计一次"),
      tr("각 화병에 적힌 수를 사탕 개수인 동시에 빈도로 봐요.", "Each vase’s sweet count is also a frequency of other vases.", "每瓶糖果数同时也是一种花瓶的出现次数。"), [
      step(tr("사탕이 네 개인 화병은 없어요", "No vase contains four sweets", "没有装四颗糖的花瓶"),
        tr("화병이 네 개라 어느 빈도든 최대 4예요. 빈도 하나가 4라면 네 화병의 사탕 수가 모두 0, 1, 2, 3 중 같은 수여야 하는데 그 빈도를 담는 화병은 사탕이 4개라 모순이에요.", "A frequency cannot exceed four. If one frequency were four, all vases would contain that same count from 0 to 3. But the vase storing that frequency would have four sweets, a contradiction.", "频数最多是4。若某频数为4，四个花瓶的糖数都应等于同一个0至3的数；但记录该频数的花瓶有4颗，矛盾。"),
        [67,496,668,580], [line(200,516,658,516),line(73,573,295,573)]),
      step(tr("네 빈도를 더하면 화병 네 개예요", "Add the four frequencies", "把四个频数相加"),
        tr("사탕이 0·1·2·3개인 화병의 수를 더하면 네 화병을 한 번씩 세요. 예를 들어 화병의 사탕 수가 2·1·0·1이면 조건과 맞고 합은 4예요.", "The frequencies for 0, 1, 2 and 3 sweets count all four vases exactly once. For example 2, 1, 0, 1 works and totals 4.", "0、1、2、3颗糖的频数合起来把四个花瓶各数一次。比如四瓶装2、1、0、1颗就符合，总数为4。"),
        [66,687,468,709], [rect(251,692,292,707)], ["2 + 1 + 0 + 1 = 4"])
      ], practice(tr("다섯 상자의 물건 수가 각각 0, 1, 2, 3, 4 중 하나예요. 차례대로 0개 상자 수, 1개 상자 수, …, 4개 상자 수를 적었어요. 적은 다섯 수의 합은 얼마예요?", "Five boxes each hold 0, 1, 2, 3 or 4 objects. Write the number of boxes with 0 objects, then 1, 2, 3 and 4. What is the sum of the five counts?", "五个箱子各装0至4件物品。依次记下装0、1、2、3、4件的箱子数。这五个数的和是多少？"),5,
        tr("각 상자는 딱 한 가지 개수에 들어가므로 합은 상자 수인 5예요.", "Every box is counted in exactly one group, so the sum is five.", "每个箱子只属于一组，所以五个数之和等于箱子总数5。"))),

    lesson(18, "geometry", "compare-face-interior-cubes-with-core-cubes",
      tr("한 면을 칠한 큐브와 속 큐브", "Compare face-centre cubes with interior cubes", "比较只涂一面的小方块与内部小方块"),
      tr("한 면만 색칠된 큐브는 꼭짓점이나 모서리에 닿지 않아요.", "A cube painted on just one face lies away from every edge of that face.", "只涂一面的小方块位于面的中间，不挨棱。"), [
      step(tr("겉면 가운데와 속을 따로 세어요", "Count face centres and the core separately", "分别数面中间和内部"),
        tr("겉면마다 테두리를 한 줄씩 빼면 (n−2)×(n−2)칸이 남아요. 여섯 면에 똑같이 있어요. 안 칠한 속은 한 변에 n−2개인 정육면체예요.", "Removing the border of each face leaves an (n−2) by (n−2) square. There are six such faces. The unpainted core is a cube of side n−2.", "每个面去掉边框，剩(n−2)乘(n−2)格，共六个面。不着色的内部是边长n−2的小正方体。"),
        [69,724,670,779], [line(378,751,656,751),line(73,773,465,773)], ["6(n − 2)²", "(n − 2)³"]),
      step(tr("한 면 가운데 개수로 양쪽을 나눠요", "Divide both counts by one face-centre area", "两边同除以一个面的中间格数"),
        tr("n이 2보다 크니 (n−2)²으로 나눌 수 있어요. 6＝n−2가 남아서 n은 8이에요.", "Since n is greater than 2, divide by (n−2)². This gives 6＝n−2, so n is 8.", "n大于2，两边可同除以(n−2)²。得到6＝n−2，所以n＝8。"),
        [67,870,467,893], [rect(340,875,380,892)], ["n − 2 = 6", "n = 8"])
      ], practice(tr("작은 큐브로 7×7×7의 정육면체를 만들고 겉면을 전부 칠했어요. 딱 한 면만 칠해진 작은 큐브는 몇 개인가요?", "A 7-by-7-by-7 cube is painted on every outside face. How many unit cubes have exactly one painted face?", "一个7×7×7的正方体外表全部涂色。恰好涂到一个面的单位小正方体有几个？"),150,
        tr("한 겉면 가운데에 5×5＝25개씩, 여섯 면에 150개예요.", "There are 25 face-interior cubes on each of six faces, giving 150.", "每个面中间有5×5＝25个，六个面合计150个。"))),

    lesson(19, "number", "pair-complementary-remainders-around-an-octagon",
      tr("팔각형에서 3으로 나눈 나머지", "Use complementary remainders around an octagon", "利用八边形上相邻数字的余数"),
      tr("한 꼭짓점의 나머지를 정하면 두 옆의 나머지도 정해져요.", "A vertex’s remainder determines those of its two neighbours.", "确定一个顶点的余数后，两旁顶点的余数也就确定了。"), [
      step(tr("나머지 0을 쓸 수 없어요", "A zero remainder cannot be used", "不能使用余数0"),
        tr("3의 배수를 놓으면 두 이웃도 모두 3의 배수여야 하고, 이 조건이 둘레 전체로 이어져요. 1부터 12까지 3의 배수는 네 개뿐이라 여덟 꼭짓점을 채울 수 없어요.", "A multiple of three forces multiples of three at both neighbouring vertices, and the rule spreads around the octagon. There are only four such cards, fewer than the eight needed.", "若放一个3的倍数，其两边也都须是3的倍数，沿八边形一圈推下去都一样。但只有四张3的倍数卡，填不满八个顶点。"),
        [68,74,671,124], [line(572,90,663,90),line(148,105,495,105)], ["3, 6, 9, 12"]),
      step(tr("나머지 1과 2를 번갈아 놓아요", "Alternate remainders 1 and 2", "余数1与2交替放置"),
        tr("나머지가 1인 카드와 2인 카드는 각각 네 장이에요. 번갈아 놓으면 모든 변의 양 끝의 합이 3의 배수예요. 쓰지 않은 카드는 3의 배수 네 장이에요.", "There are four cards in each of the remainder-1 and remainder-2 groups. Alternating them makes every edge sum divisible by three, leaving the four multiples of three.", "余数1和余数2的卡各有四张。交替摆放即可使每条边两端的和都被3整除，剩下的就是四张3的倍数卡。"),
        [68,186,663,215], [rect(421,189,502,213)], ["1 + 2 = 3"])
      ], practice(tr("1부터 9까지의 카드 중 여섯 장을 육각형의 꼭짓점에 놓아요. 각 변의 양 끝 수의 합이 모두 3의 배수예요. 쓰지 않은 세 카드의 수를 더하면 얼마예요?", "Use six of the cards numbered 1 to 9 on a hexagon so each edge sum is divisible by 3. What is the sum of the three unused cards?", "从1至9取六张卡放在六边形顶点，使每条边两端数字之和都能被3整除。没用的三张卡数字和是多少？"),18,
        tr("0 나머지는 세 장뿐이므로 쓸 수 없어요. 1과 2 나머지를 번갈아 쓰면 남는 카드는 3, 6, 9예요.", "Remainder zero would need six cards, so alternate remainders 1 and 2. The remainder-zero cards left over are 3, 6 and 9.", "余数0只有三张，不够填六个顶点。交替用余数1和2，剩3、6、9，和为18。"))),

    lesson(20, "geometry", "measure-a-cube-with-two-square-pyramids",
      tr("각뿔 두 개를 붙인 입체의 높이", "Find the height through two square pyramids", "求带两个四棱锥的立体高度"),
      tr("각뿔 꼭짓점에서 정사각형 밑면의 중심으로 수선을 내려요.", "Drop a perpendicular from a pyramid tip to the centre of its square base.", "从棱锥顶点向正方形底面中心作垂线。"), [
      step(tr("각뿔 하나의 높이를 구해요", "Find the height of one pyramid", "求一个四棱锥的高"),
        tr("각뿔 옆 모서리는 1 cm이고 밑면의 중심에서 꼭짓점까지는 대각선의 절반이에요. 빗변이 1인 직각삼각형에서 높이의 제곱이 1/2이므로 높이는 밑면 대각선의 절반과 같아요.", "A sloping edge is 1 cm. The base centre is half a square diagonal from a vertex. The right triangle gives height squared 1/2, so the height also equals half the diagonal.", "侧棱长1厘米，底面中心到一个顶点是对角线的一半。用直角三角形求得高的平方为1/2，所以高也等于底面对角线的一半。"),
        [482,273,676,354], [rect(489,301,579,325),line(635,294,647,310),line(647,310,655,298)], ["1 − 1/2 = 1/2"]),
      step(tr("각뿔 두 높이와 가운데 1 cm를 더해요", "Add the two pyramid heights and the middle 1 cm", "把两个棱锥的高与中间1厘米相加"),
        tr("정육면체 높이가 1 cm예요. 양쪽 각뿔의 높이를 더하면 밑면 대각선 √2 cm가 되므로 A에서 B까지는 1＋√2 cm예요.", "The cube contributes 1 cm. The two pyramid heights add to one full base diagonal, √2 cm. Thus AB equals 1＋√2 cm.", "正方体的高是1厘米。两个棱锥的高合起来等于底面对角线√2厘米，所以AB为1＋√2厘米。"),
        [616,279,677,353], [line(637,292,655,343)], ["1 + √2"])
      ], practice(tr("높이가 3 cm인 정사각기둥 위아래에 같은 정사각뿔을 붙여요. 각 밑면의 대각선은 6 cm이고 꼭짓점에서 밑면의 꼭짓점까지는 5 cm예요. 두 뿔 꼭짓점 사이 거리는 몇 cm예요?", "Identical right square pyramids are attached above and below a square prism of height 3 cm. Each base diagonal is 6 cm and each sloping edge is 5 cm. How far apart are the tips, in centimetres?", "高3厘米的正四棱柱上下各接一个相同的正四棱锥。底面对角线6厘米，侧棱5厘米。两个锥顶相距多少厘米？"),11,
        tr("밑면 중심에서 꼭짓점까지 3 cm이므로 피타고라스 정리로 각뿔 높이는 4 cm예요. 전체는 4＋3＋4＝11 cm예요.", "The base centre is 3 cm from a corner, so Pythagoras gives height 4 cm for each pyramid. The total is 4＋3＋4＝11 cm.", "底面中心到顶点3厘米，由勾股定理得每个锥高4厘米。总长4＋3＋4＝11厘米。"))),
    lesson(21, "number", "read-prime-exponents-in-a-factorial",
      tr("연속된 자연수의 곱에서 소인수의 지수", "Prime exponents in a factorial", "阶乘的质因数指数"),
      tr("그림의 가장 큰 소인수와 13의 지수로 곱의 마지막 수를 좁혀요.", "Use the largest prime shown and the exponent of 13 to narrow down the last factor.", "用图中最大的质因数和13的指数确定连乘的最后一个数。"), [
      step(tr("곱의 마지막 수를 정해요", "Find the last factor", "确定最后一个因数"),
        tr("47은 곱에 들어 있고 그다음 소수 53은 없어요. 13의 지수가 4이려면 네 번째 13의 배수인 52가 들어가야 하므로 n은 52예요.", "The product contains 47 but excludes the next prime, 53. Four factors of 13 require its fourth multiple, 52, so n is 52.", "乘积中有47，却没有下一个质数53。13的指数是4，说明第四个13的倍数52必须在内，所以n＝52。"),
        [195,552,535,586], [rect(312,558,338,579),rect(509,558,533,580)], ["13 × 4 = 52", "47 ≤ n < 53"]),
      step(tr("17의 배수를 세어요", "Count the multiples of 17", "数17的倍数"),
        tr("52까지 17의 배수는 17, 34, 51이고 각각 17을 한 번씩 포함해요. 따라서 17의 지수는 3이에요.", "The multiples of 17 through 52 are 17, 34 and 51. Each contributes one factor of 17, so the exponent is 3.", "52以内17的倍数是17、34、51，每个只含一个因数17，因此指数为3。"),
        [195,552,535,586], [rect(339,557,361,580)], ["17, 34, 51"])
      ], practice(tr("1부터 39까지의 자연수를 모두 곱한 수를 소인수분해해요. 5의 지수는 얼마예요?", "Factor the product of all integers from 1 through 39. What is the exponent of 5?", "将1至39的所有整数相乘并作质因数分解。5的指数是多少？"),8,
        tr("5의 배수 일곱 개에서 5를 하나씩 세어요. 이 가운데 25는 5를 두 개 포함하므로 하나 더해 8이에요.", "Seven multiples of 5 contribute at least one factor each. The multiple 25 contributes an extra factor, so the exponent is 8.", "7个5的倍数各贡献一个因数5。25还额外贡献一个，共有8个。"))),

    lesson(22, "counting", "separate-fixed-and-day-dependent-truth-values",
      tr("말이 참이 되는 요일 따져 보기", "Check which statements can be true together", "判断哪些说法能同时为真"),
      tr("언제나 참인 말과 언제나 거짓인 말을 구별해요.", "First separate the statements with fixed truth values from those that depend on the day.", "先区分真假始终不变的说法和随日期改变的说法。"), [
      step(tr("B는 항상 거짓, C는 항상 참이에요", "B is always false and C is always true", "B始终为假，C始终为真"),
        tr("날마다 참말과 거짓말을 번갈아 하므로 오늘과 내일 모두 참말을 한다는 B는 거짓이에요. 2024는 11×184이므로 C는 참이에요.", "The speaker alternates between truthful and lying days, so B, which claims two truthful days in a row, is false. C is true because 2024 equals 11×184.", "他说真话和假话的日子交替，因此B所说的连续两天讲真话不可能。2024等于11×184，所以C为真。"),
        [66,725,675,777], [line(73,739,344,739),line(72,771,221,771)], ["2024 = 11 × 184"]),
      step(tr("네 문장을 말한 날은 거짓말하는 날이에요", "Four statements mean a lying day", "说了四句话的那天只能是假话日"),
        tr("D가 참이면 오늘은 목요일이고 E가 참이면 금요일이라 둘이 동시에 참일 수 없어요. 참말하는 날에는 A와 C를 포함해도 많아야 세 문장만 참이에요. 네 문장을 말한 날은 거짓말하는 날이므로 참인 C를 말할 수 없어요.", "D needs Thursday and E needs Friday. Only one can be true. With A and C, that is at most three true statements. Carl made four, so he was lying and could not say C.", "D为真时今天是星期四，E为真时今天是星期五，二者不能同时为真。即使加上A和C，真话日最多也只有三句为真。说了四句，就一定是假话日，不能说为真的C。"),
        [67,758,503,807], [rect(69,759,222,773),line(72,790,240,790),line(72,805,257,805)], ["2 + 1 = 3 < 4"])
      ], practice(tr("날마다 참말만 하는 날과 거짓말만 하는 날이 번갈아요. 금요일에 참말을 한다면 토요일부터 그다음 월요일까지 거짓말하는 날은 며칠이에요?", "Truthful and lying days alternate. Friday is truthful. From Saturday through the following Monday, how many days are lying days?", "只说真话的日子与只说假话的日子交替。星期五说真话。从星期六到接下来的星期一，有几天说假话？"),2,
        tr("토요일은 거짓말, 일요일은 참말, 월요일은 거짓말이므로 이틀이에요.", "Saturday and Monday are lying days, with a truthful Sunday between them. There are two.", "星期六说假话，星期日说真话，星期一说假话，所以有两天。"))),

    lesson(23, "number", "track-a-digit-sum-through-carries",
      tr("1을 더할 때 자릿수의 합", "Digit sums when adding one", "加1时的各位数字之和"),
      tr("오른쪽 끝에 연달아 놓인 9가 몇 개인지 세어요.", "Count the consecutive nines at the right end.", "数出最右端连续的9有几个。"), [
      step(tr("올림으로 바뀌는 자릿수를 살펴봐요", "Track the digits changed by carrying", "追踪进位改变的数字"),
        tr("N의 자릿수 합을 S, 끝에 연달아 있는 9의 개수를 k라고 해요. 1을 더하면 9가 모두 0이 되고 그 왼쪽의 자리에서 1이 늘어나서 새 합은 S＋1−9k예요.", "Let S be the digit sum of N and k the number of trailing nines. Adding one turns those nines into zeroes and increases the digit to their left by one. The new sum is S＋1−9k.", "设N的各位数字之和为S，末尾连续的9有k个。加1后这些9都变成0，左边一位增加1，因此新的和是S＋1−9k。"),
        [65,835,675,873], [line(156,851,527,851),rect(557,838,598,853)], ["S + 1 − 9k"]),
      step(tr("가능한 가장 작은 합을 실제로 만들어요", "Check the smallest possible sum", "验证最小的数字和确实可取"),
        tr("원래 합이 새 합의 세 배이므로 2S＝27k−3이에요. k가 0이면 S가 음수가 되어 불가능해요. k가 1일 때 S의 최소 후보는 12이고, N이 39이면 다음 수 40의 자릿수 합은 4여서 실제로 성립해요.", "The old sum is three times the new one, giving 2S＝27k−3. With k＝0, S would be negative. With k＝1 the smallest candidate is 12, and 39 followed by 40 gives digit sums 12 and 4, as required.", "原来的和是新和的三倍，所以2S＝27k−3。若k＝0，S为负数，不可能。k＝1时最小候选值是12，而39和40的数字和是12和4，刚好符合。"),
        [67,908,481,936], [rect(164,915,210,932)], ["2S = 27k − 3", "3 + 9 = 3 × 4"])
      ], practice(tr("2899에 1을 더하면 자릿수의 합은 얼마만큼 줄어드나요?", "How much does the digit sum decrease when one is added to 2899?", "2899加1后，各位数字之和减少多少？"),17,
        tr("두 개의 9가 0이 되고 8이 9가 돼요. 따라서 18−1＝17만큼 줄어요.", "Two nines become zeroes and 8 becomes 9. The decrease is 18−1＝17.", "两个9变成0，8变成9，所以减少18−1＝17。"))),

    lesson(24, "geometry", "bound-colour-cube-counts-by-exposed-faces",
      tr("겉에 드러난 면의 수로 큐브 개수 구하기", "Bound cube counts using exposed faces", "用外露面数确定小正方体数量范围"),
      tr("꼭짓점, 모서리, 면의 가운데와 내부에서 드러나는 면이 몇 개인지 비교해요.", "Compare the exposed faces of corner, edge, face-centre and interior cubes.", "比较顶角、棱中间、面中心和内部小正方体的外露面数。"), [
      step(tr("검은색 겉면 18개를 가장 적은 큐브로 만들어요", "Make the 18 black faces with the fewest cubes", "用最少的小正方体露出18个黑色面"),
        tr("겉면은 54칸이라 검은 면은 18칸이에요. 한 큐브에서 많아야 3면이 보이므로 최소 6개가 필요해요. 검은색에 꼭짓점 6개를 주고, 다른 두 색에는 각각 꼭짓점 1개와 모서리·면 가운데를 7·1개, 5·5개씩 주면 각각 18면이에요.", "There are 54 outer unit faces, including 18 black ones. A cube shows at most three faces, so at least six are needed. Give black six corners. Give each other colour one corner, then respectively seven edge and one face-centre cubes, or five of each. Both totals are 18 faces.", "外面共有54格，黑色占18格。每个小正方体最多露出3面，所以至少需要6个。让黑色占6个顶角；其余两色各占1个顶角，再分别取7个棱中间与1个面中心、5个棱中间与5个面中心，各露出18面。"),
        [65,76,673,135], [line(545,90,658,90),line(72,105,663,105)], ["18 ÷ 3 = 6", "3 + 7 × 2 + 1 = 3 + 5 × 2 + 5"]),
      step(tr("검은색 겉면 18개를 가장 많은 큐브로 만들어요", "Make the 18 black faces with the most cubes", "用最多的小正方体露出18个黑色面"),
        tr("면 가운데 6개와 모서리 6개로 18면을 채워요. 보이지 않는 내부 1개도 검게 하면 13개예요. 다른 두 색에는 각각 꼭짓점 4개와 모서리 3개를 주면 18면씩 돼요.", "Six face-centre and six edge cubes show 18 faces. The invisible centre can also be black, making 13 cubes. Each other colour gets four corners and three edges, showing 18 faces.", "6个面中心和6个棱中间共露出18面。再把看不见的中心涂黑，共13个。其余两色各取4个顶角和3个棱中间，也各露出18面。"),
        [66,92,673,135], [line(72,107,660,107)], ["6 + 6 × 2 = 18", "4 × 3 + 3 × 2 = 18"]),
      step(tr("14개는 불가능하므로 차는 7이에요", "Rule out 14 and subtract to get 7", "排除14个，求得差为7"),
        tr("14개를 검게 칠하면 내부 1개를 빼도 13개가 겉에 있어요. 면 하나만 보이는 큐브는 많아야 6개라 검은 면이 적어도 20개예요. 따라서 최대 13개, 최소 6개의 차는 7이에요.", "Fourteen black cubes would expose at least thirteen. At most six can show only one face, so at least twenty black faces would be visible. The maximum is 13 and the minimum 6, giving a difference of 7.", "若涂黑14个小正方体，扣去内部的1个，至少13个在外层。最多6个只露出一面，因此至少有20个黑色面。最大13与最小6相差7。"),
        [66,230,468,251], [rect(337,234,375,250)], ["6 + 7 × 2 = 20", "13 − 6 = 7"])
      ], practice(tr("4×4×4 정육면체에서 고른 작은 큐브들의 바깥으로 드러난 면이 모두 24개예요. 작은 큐브를 가장 적게 고르면 몇 개예요?", "The chosen unit cubes in a 4-by-4-by-4 cube expose exactly 24 outer unit faces. What is the fewest cubes that can be chosen?", "在一个4×4×4的正方体中，选出的小正方体在外表共露出24个面。最少要选几个？"),8,
        tr("하나에서 많아야 3면이 보이므로 적어도 8개가 필요해요. 꼭짓점의 8개를 고르면 24면을 만들 수 있어요.", "Each cube shows at most three faces, so at least eight are needed. The eight corners show exactly 24.", "每个最多露出3面，至少要8个。选8个顶角正好露出24面。"))),

    lesson(25, "counting", "maximise-a-dice-total-with-frequency-limits",
      tr("눈의 횟수 조건을 지키며 주사위 눈의 합 최대로 만들기", "Maximise the dice sum under frequency limits", "在次数限制下求骰子点数和的最大值"),
      tr("1이 나온 횟수를 먼저 정하고, 남은 횟수를 큰 눈부터 채워요.", "Fix the number of ones, then fill the remaining rolls with the largest available numbers first.", "先定下1点的次数，再将剩余次数优先分给点数较大的面。"), [
      step(tr("1이 나온 횟수의 범위를 좁혀요", "Narrow down the number of ones", "缩小1点的次数范围"),
        tr("1이 m번 나오면 다른 눈은 각각 많아야 m−1번이에요. m이 4 이하일 때는 전체가 최대 19번뿐이에요. m이 9 이상이면 각 눈이 한 번씩 나온 합 21에 1을 m−1번 더하고, 나머지 19−m번을 전부 6으로 쳐도 89 이하예요.", "If one appears m times, each other number appears at most m−1 times. For m at most 4, there can be at most 19 rolls. For m at least 9, start with one of each for 21, add m−1 extra ones, then count all remaining 19−m rolls as sixes; even that upper bound is at most 89.", "若1点出现m次，其他每一点数最多出现m−1次。m不超过4时，总次数最多为19。m至少为9时，先把每点各一次计为21，再添m−1个1点，其余19−m次全按6点计，上界仍不超过89。"),
        [65,267,674,316], [line(520,281,661,281),line(72,298,584,298)], ["4 + 5 × 3 = 19", "21 + (m − 1) + 6(19 − m) ≤ 89"]),
      step(tr("남은 네 가지의 최대 합을 비교해요", "Compare the four maxima", "比较四种剩余情况的最大和"),
        tr("1이 5·6·7·8번일 때, 다른 눈은 한 번씩 놓은 뒤 6부터 가능한 만큼 채우면 최대 합은 각각 83·89·90·89예요. 90점은 1부터 6의 횟수를 차례로 7, 1, 1, 3, 6, 6으로 놓으면 얻어요.", "With 5, 6, 7 or 8 ones, reserve one roll per other face, then fill from six downward. The maxima are 83, 89, 90 and 89. The counts for 90 are 7, 1, 1, 3, 6, 6 in face order.", "1点为5、6、7、8次时，先为其他每个点数保留一次，再由6点往下尽量填满，最大和依次是83、89、90、89。让1至6点依次出现7、1、1、3、6、6次，就能得到90。"),
        [67,376,489,399], [rect(337,380,380,395)], ["83, 89, 90, 89", "7 + 2 + 3 + 12 + 30 + 36 = 90"])
      ], practice(tr("주사위를 12번 던져 모든 눈이 한 번 이상 나왔어요. 1은 정확히 네 번이고, 다른 어느 눈보다 자주 나왔어요. 나온 눈의 합은 최대 얼마예요?", "A die is rolled 12 times. Every number appears at least once, and one appears exactly four times, more than any other number. What is the greatest possible sum?", "掷骰子12次，每个点数至少出现一次。1点恰好出现4次，比其他任何点数都多。点数和最大是多少？"),41,
        tr("1 네 번과 나머지 눈 한 번씩의 합은 24예요. 남은 세 번은 6, 6, 5로 두면 최대 41이에요.", "Four ones and one of each other number give 24. The last three rolls can be 6, 6 and 5, giving a maximum of 41.", "4个1点和其他点数各一个，合计24。剩下三次尽量取6、6、5，最大和为41。"))),

    lesson(26, "algebra", "balance-equal-distances-at-different-speeds",
      tr("같은 거리로 놓고 이동 시간 구하기", "Equate distances to find a time fraction", "用等距离求时间占比"),
      tr("거리의 절반을 걸은 구간을 기준으로 나머지 두 구간의 거리를 더해요.", "Compare the half-distance segment with the sum of the other two distances.", "把走了一半路程的路段，与另外两段的距离之和比较。"), [
      step(tr("각 속력에서 걸은 시간을 나타내요", "Write the time spent at each speed", "表示各速度下的步行时间"),
        tr("전체 시간을 T, 4 km/h로 걸은 시간을 u라고 해요. 2 km/h로 T의 절반만큼 걸었으니 그 거리는 T예요. 3 km/h로 걸은 시간은 T의 절반에서 u를 빼면 돼요.", "Let T be the total time and u the time at 4 km/h. At 2 km/h, half of T gives distance T. Subtract u from half of T to find the time at 3 km/h.", "设总时间为T，速度4千米/时的时间为u。以2千米/时走半个T，距离是T。从T的一半扣去u，就是速度3千米/时时的用时。"),
        [66,408,674,458], [line(436,424,619,424),line(72,441,445,441)], ["2 × 1/2 × T = T"]),
      step(tr("두 거리를 같게 놓아요", "Set the two distances equal", "令两部分路程相等"),
        tr("3 km/h로 간 거리가 전체의 절반이므로 나머지 두 거리의 합 T＋4u와 같아요. 정리하면 T의 절반이 7u이므로 u는 전체 시간의 1/14이에요.", "The 3 km/h stretch covers half the distance and equals the other two distances combined, T＋4u. Rearranging gives half of T equal to 7u, so u is 1/14 of the total time.", "速度3千米/时的路段占总路程的一半，与另两段路程之和T＋4u相等。整理得T的一半等于7u，因此u占总时间的1/14。"),
        [68,518,425,546], [rect(69,522,111,545)], ["3(1/2 T − u) = T + 4u", "1/2 T = 7u", "u = 1/14 T"])
      ], practice(tr("전체 100분 중 절반은 2 km/h로 걸었어요. 전체 거리의 절반은 4 km/h로 걷고, 나머지 시간은 6 km/h로 걸었어요. 6 km/h로 몇 분 걸었나요?", "A walker spends half of a 100-minute trip at 2 km/h, covers half the total distance at 4 km/h and walks the remaining time at 6 km/h. How many minutes are spent at 6 km/h?", "一次步行共100分钟，一半时间用2千米/时走，半数路程用4千米/时走，剩余时间用6千米/时走。用6千米/时走了几分钟？"),10,
        tr("가장 빠르게 걸은 시간을 u분으로 두면 4(50−u)＝2×50＋6u예요. 양쪽에서 같은 단위 변환을 하므로 그대로 풀면 u＝10이에요.", "Let u be minutes at the fastest speed. Equal distances give 4(50−u)＝2×50＋6u, since the minutes-to-hours factor cancels. Solving gives u＝10.", "设最快时走了u分钟。两段相等的路程给出4(50−u)＝2×50＋6u，两边的分钟换算因数相同。解得u＝10。"))),

    lesson(27, "number", "balance-two-products-using-even-exponents",
      tr("소인수 지수로 두 무리의 곱 맞추기", "Match two products using prime exponents", "用质因数的指数配出两组相等的乘积"),
      tr("두 곱이 같으면 모든 소인수의 지수를 합한 값이 짝수여야 해요.", "Equal products require an even total exponent for each prime.", "两个乘积相等时，每个质因数的合计指数一定是偶数。"), [
      step(tr("적어도 다섯 수를 빼야 해요", "At least five numbers must be removed", "至少要去掉五个数"),
        tr("13, 17, 19, 23은 25 이하에서 각각 자기 자신만 그 소수를 인수로 가지므로 모두 빼요. 7의 배수 7, 14, 21에서도 지수 합이 3으로 홀수이므로 적어도 하나를 더 빼야 해요.", "The primes 13, 17, 19 and 23 occur only in their own cards, so all four must go. The factor 7 occurs in 7, 14 and 21, giving an odd exponent of three, so at least one more number must go.", "13、17、19、23只出现在各自的卡片中，四张都须去掉。7、14、21让因数7的合计指数为奇数3，因此还要再去掉至少一个。"),
        [66,570,672,627], [line(290,588,501,588),line(72,605,448,605)], ["13, 17, 19, 23", "7, 14, 21"]),
      step(tr("다섯 수만 빼고 곱이 같은 두 무리를 만들어요", "Construct two equal products after removing five", "只去掉五个数就能配出相等的乘积"),
        tr("네 소수와 7을 빼요. ‘11, 12, 14, 15, 16, 18, 24, 25’와 ‘1, 2, 3, 4, 5, 6, 8, 9, 10, 20, 21, 22’로 나누면 양쪽 곱은 각각 4,790,016,000이에요.", "Remove the four primes and 7. Split the rest into ‘11, 12, 14, 15, 16, 18, 24, 25’ and ‘1, 2, 3, 4, 5, 6, 8, 9, 10, 20, 21, 22’. Each group has product 4,790,016,000.", "去掉四个质数和7。其余分成「11、12、14、15、16、18、24、25」和「1、2、3、4、5、6、8、9、10、20、21、22」两组，两组的乘积都是4,790,016,000。"),
        [66,689,477,709], [rect(166,691,207,707)], ["2¹¹ × 3⁵ × 5³ × 7 × 11"])
      ], practice(tr("1부터 6까지의 카드 중 몇 장을 빼고, 나머지를 곱이 같은 비어 있지 않은 두 무리로 나눠요. 빼야 하는 카드의 최소 개수는 얼마예요?", "Remove as few cards as possible from the cards numbered 1 to 6. Split the rest into two nonempty groups with equal products. How many cards must be removed?", "从1至6号卡片中尽量少地移走几张，把余下卡片分成两个乘积相等的非空组。最少要移走几张？"),1,
        tr("인수 5가 홀수 번 나오므로 5번은 빼야 해요. 남은 카드는 2×6과 1×3×4로 나누면 곱이 12로 같아요.", "The factor 5 occurs once, so card 5 must go. The remaining cards give 2×6 and 1×3×4, both equal to 12.", "因数5只出现一次，必须去掉5号。剩余分为2×6和1×3×4，乘积同为12。"))),

    lesson(28, "geometry", "count-chords-by-central-angle",
      tr("중심각을 기준으로 조건에 맞는 현 세기", "Count eligible chords by central angle", "按圆心角数出符合条件的弦"),
      tr("현 길이가 반지름이나 지름과 같아지는 두 중심각을 찾아요.", "Find the two central angles where a chord equals the radius or the diameter.", "先找出弦长等于半径和直径时对应的两个圆心角。"), [
      {
        ...step(tr("현이 반지름과 지름 사이가 되는 범위를 정해요", "Find the central-angle range between radius and diameter", "确定弦长介于半径与直径之间的圆心角"),
        tr("현이 반지름과 같으면 두 반지름과 현이 정삼각형을 이루므로 중심각이 60°예요. 지름일 때는 180°예요. 이웃한 점 사이 각은 18°이므로 짧은 쪽 호에서 4~9칸 떨어진 점을 이어요.", "When the chord equals the radius, it makes an equilateral triangle with the two radii, so the central angle is 60°. A diameter gives 180°. Each gap is 18°, so the shorter arc must span four through nine gaps.", "弦长等于半径时，弦和两条半径组成等边三角形，所以圆心角为60°。直径对应180°。相邻点间隔18°，因此两点在较短圆弧上须相隔4至9格。"),
          [67,740,671,790], [line(72,752,558,752),line(72,783,160,783)], ["360° ÷ 20 = 18°", "60° < 18° × k < 180°"]),
        diagram: {
          viewBox: [0, 0, 180, 50],
          label: tr("20개의 점 중 한 점에서 4칸, 9칸 떨어진 현을 파란색으로 표시했어요.", "Blue chords show gaps of four and nine from one of the twenty points.", "蓝色弦从20个点中的同一点出发，分别跨4格和9格。"),
          shapes: [0, 1, 2].flatMap(index => {
            const centre = 29 + index * 60;
            const position = i => [+(centre + 19 * Math.sin(i * Math.PI / 10)).toFixed(2), +(23 - 19 * Math.cos(i * Math.PI / 10)).toFixed(2)];
            const [x2,y2] = position([4,9,10][index]);
            return [
              ["circle", {cx: centre, cy: 23, r: 19, class: "rule"}],
              ["line", {x1: centre, y1: 4, x2, y2, class: index === 2 ? "rule" : "blue"}],
              ...Array.from({length:20}, (_, i) => {
                const [cx,cy] = position(i);
                return ["circle", {cx, cy, r: 1, class: "dot"}];
              }),
              ["text", {x: centre + 24, y: 26, "text-anchor":"middle"}, String([4,9,10][index])]
            ];
          })
        }
      },
      step(tr("같은 현을 두 번 세지 않아요", "Count each chord only once", "确保每条弦只数一次"),
        tr("각 시작점에서 시계 방향으로 4~9칸 떨어진 점에 현을 그어요. 반대쪽 끝에서 다시 세려면 11~16칸을 가야 해서 중복되지 않아요. 시작점 20개마다 현 6개씩, 모두 120개예요.", "From each starting point take clockwise gaps of four to nine. Counting the same chord from the other end would need eleven to sixteen clockwise gaps, which are excluded. There are six chords per starting point, or 120 in all.", "从每个起点沿顺时针取相隔4至9格的点。若从另一端重新数同一条弦，顺时针要走11至16格，已被排除。每个起点有6条，共120条。"),
        [67,847,488,874], [rect(249,850,300,870)], ["20 × 6 = 120"])
      ], practice(tr("원 둘레에 같은 간격으로 12개의 점이 있어요. 두 점을 잇는 현 중 반지름보다 길고 지름보다 짧은 것은 몇 개예요?", "Twelve points are equally spaced around a circle. How many chords joining pairs of points are longer than the radius but shorter than the diameter?", "圆周上等距分布12个点。连接两点的弦中，有多少条比半径长、比直径短？"),36,
        tr("한 칸은 30°이므로 60°와 180° 사이인 3, 4, 5칸만 세어요. 같은 방향으로 세면 시작점마다 3개라 36개예요.", "Each gap is 30°, so three, four and five gaps give angles strictly between 60° and 180°. Counting in one direction gives three per starting point, or 36.", "每格30°，严格介于60°与180°的只有3、4、5格。统一方向数，每个起点3条，共36条。"))),

    lesson(29, "geometry", "bound-line-counts-with-parallel-classes",
      tr("평행한 직선끼리 묶어 전체 개수 구하기", "Group parallel lines to bound the total", "按平行方向分组确定直线总数"),
      tr("한 직선이 만나지 않는 직선들은 그 직선과 같은 방향이에요.", "The lines a given line misses belong to its parallel group.", "一条直线没相交的其他直线，都和它方向相同。"), [
      step(tr("방향이 같은 직선의 개수를 구해요", "Count lines in each parallel group", "求每个平行组的直线数"),
        tr("직선이 n개이고 그중 5개와 만나면 자기 자신까지 포함한 평행 묶음은 n−5개예요. 나머지 두 묶음 크기는 n−9와 n−11이에요. 크기가 다른 세 묶음은 겹치지 않으므로 합이 n 이하여야 해요.", "A line meeting five of the n lines belongs to a parallel group of size n−5, including itself. The other sizes are n−9 and n−11. The three different sizes give disjoint groups, whose combined size cannot exceed n.", "在n条直线中，与5条相交的直线所在平行组有n−5条，包含它自己。另两组有n−9条和n−11条。三组大小不同，因此互不重叠，合计不超过n。"),
        [65,90,677,142], [line(450,105,659,105),line(71,122,385,122),line(71,138,231,138)], ["(n − 5) + (n − 9) + (n − 11) ≤ n"]),
      step(tr("12개가 필요하고 실제로 배치할 수 있어요", "Twelve lines are necessary and attainable", "至少需12条，也确实可以安排"),
        tr("앞의 부등식에서 2n≤25이므로 자연수 n은 12 이하예요. 세 번째 직선은 다른 직선 11개를 만나야 해서 12개 이상이 필요해요. 서로 다른 네 방향에 7, 3, 1, 1개씩 두면 세 교차 조건을 충족해요.", "The inequality gives 2n≤25, so the integer n is at most 12. The third line meets 11 other lines, so at least 12 are needed. Groups of 7, 3, 1 and 1 lines in four directions meet all three conditions.", "由不等式得2n≤25，因此整数n最多为12。第三条与另外11条相交，所以至少有12条。四个不同方向各放7、3、1、1条即可满足条件。"),
        [66,200,474,221], [rect(164,204,207,220)], ["11 + 1 ≤ n ≤ 12", "7 + 3 + 1 + 1 = 12"])
      ], practice(tr("15개의 직선이 서로 다른 네 방향으로 나뉘어요. 방향별로 6, 4, 3, 2개예요. 4개가 속한 방향에서 고른 직선 하나는 다른 직선 몇 개와 만나나요?", "Fifteen lines are divided into four directions with 6, 4, 3 and 2 lines. How many other lines meet one chosen line from the group of four?", "15条直线分属四个不同方向，各有6、4、3、2条。从有4条的组中取一条，它与其他多少条直线相交？"),11,
        tr("자기 방향의 4개를 빼면 다른 방향 11개와 모두 만나요.", "Exclude the four lines in its direction. It meets all 11 lines in the other directions.", "去掉同方向的4条，它与其余三个方向的11条都相交。"))),

    lesson(30, "algebra", "turn-coordinate-area-into-factor-pairs",
      tr("좌표로 구한 넓이를 인수 쌍으로 나타내기", "Turn a coordinate area into factor pairs", "把坐标面积转化为因数配对"),
      tr("P와 Q를 x축에 내려 얻는 삼각형과 사다리꼴의 넓이를 비교해요.", "Project P and Q onto the x-axis and compare the triangle and trapezium areas.", "将P、Q投影到x轴，比一比所得三角形与梯形的面积。"), [
      step(tr("x축을 기준으로 넓이를 구해요", "Find the area relative to the x-axis", "以x轴为基准求面积"),
        tr("OP 아래와 OQ 아래의 직각삼각형은 밑변과 높이만 서로 바뀌어 넓이가 같아요. 하나를 더하고 다른 하나를 빼면 PQ 아래의 사다리꼴만 남아요. 평행한 두 변은 n과 m, 그 사이는 n−m이므로 넓이는 (n＋m)(n−m)의 절반이에요.", "The right triangles under OP and OQ have swapped base and height, so their areas cancel. That leaves the trapezium below PQ. Its parallel sides have lengths n and m, separated by n−m, so the area is half of (n＋m)(n−m).", "OP和OQ下方的直角三角形只是底与高互换，面积相同，相加减后抵消。剩下PQ下方的梯形，两条平行边长n和m，间距是n−m，所以面积是(n＋m)(n−m)的一半。"),
        [306,318,434,434], [line(357,363,357,409),line(380,386,380,409),line(357,410,380,410)], ["1/2 × (n + m)(n − m) = 2024"]),
      step(tr("같은 홀짝의 두 인수를 반으로 나눠요", "Halve the two factors of matching parity", "将同奇偶的两个因数各除以2"),
        tr("n−m과 n＋m은 홀짝이 같고 곱이 4048로 짝수여서 둘 다 짝수예요. 각각 반으로 나눈 두 수의 곱은 1012예요. 작은 인수를 a, 큰 인수를 b로 고르면 m＝b−a, n＝b＋a로 한 쌍이 정해져요.", "The factors n−m and n＋m have the same parity and their product 4048 is even, so both are even. Their halves multiply to 1012. Choosing the smaller factor a and the larger factor b determines one pair, m＝b−a and n＝b＋a.", "n−m与n＋m奇偶相同，乘积4048是偶数，所以两者都是偶数。各除以2后乘积是1012。取较小因数a和较大因数b，就唯一确定m＝b−a、n＝b＋a。"),
        [66,237,664,270], [line(196,251,388,251),line(72,268,542,268)], ["4048 ÷ 4 = 1012", "m = b − a", "n = b + a"]),
      step(tr("1012의 서로 다른 인수 쌍을 세어요", "Count the distinct factor pairs of 1012", "数1012的不同因数对"),
        tr("1012＝2²×11×23이므로 양의 약수는 3×2×2＝12개예요. 1012는 제곱수가 아니어서 작은 약수와 큰 약수를 두 개씩 짝지으면 6쌍이에요.", "Since 1012＝2²×11×23, it has 3×2×2＝12 positive divisors. As it is not a square, those divisors pair up into six smaller–larger pairs.", "1012＝2²×11×23，所以有3×2×2＝12个正因数。1012不是平方数，把较小与较大的因数配对，可得6对。"),
        [67,447,477,465], [rect(167,449,204,463)], ["1012 = 2² × 11 × 23", "12 ÷ 2 = 6"])
      ], practice(tr("O(0,0), P(m,n), Q(n,m)에서 m과 n은 0<m<n인 자연수예요. 삼각형 OPQ의 넓이가 60이 되는 (m,n)은 몇 쌍이에요?", "Let O(0,0), P(m,n) and Q(n,m) with integers 0<m<n. How many pairs (m,n) give triangle OPQ area 60?", "设O(0,0)、P(m,n)、Q(n,m)，m和n为满足0<m<n的整数。使三角形OPQ面积为60的(m,n)有多少对？"),4,
        tr("두 짝수 인수 n−m과 n＋m을 각각 반으로 나누면 곱이 30이에요. 인수 쌍은 (1,30), (2,15), (3,10), (5,6)인 네 쌍이에요.", "Halve the two even factors n−m and n＋m. The resulting product is 30, with four factor pairs: (1,30), (2,15), (3,10) and (5,6).", "把两个偶因数n−m、n＋m分别除以2，乘积变为30。因数对有(1,30)、(2,15)、(3,10)、(5,6)，共4对。")))
  ];
});
