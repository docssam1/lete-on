(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2024Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Original GFIELD lessons aligned to the Thales Foundation's eight-page paper.
  const pageEnds = [4, 8, 10, 14, 17, 20, 23, 24];
  const sourceAnswers = "ECCCDCEBCABDABBDDAEDDCED";
  const questionFrames = [
    [42,82,668,247], [42,263,677,433], [42,471,671,641], [42,661,675,882],
    [42,71,669,254], [42,279,676,385], [42,419,680,772], [42,791,674,916],
    [42,69,673,356], [42,375,676,883],
    [42,85,675,353], [42,359,673,511], [42,523,674,708], [42,735,668,918],
    [42,66,669,469], [42,490,669,700], [42,722,673,889],
    [42,56,670,234], [42,271,676,461], [42,480,676,856],
    [42,54,676,271], [42,328,676,577], [42,588,678,932],
    [42,57,673,351]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, sourceAnswers, questionFrames);

  return [
    lesson(1, "geometry", "compare-areas-of-cut-pieces",
      tr("자른 두 조각의 모양 비교하기", "Compare the shapes of the two pieces", "比较剪开后的两块图形"),
      tr("정사각형의 작은 칸을 세면 두 조각의 넓이를 비교할 수 있어요.", "Count the small squares to compare the areas of the two pieces.", "数一数小方格，就能比较两块的面积。"), [
      step(tr("포개지는 조각을 찾아요", "Spot the matching pieces", "找出能重合的两块"),
        tr("A, C, D는 한 조각을 반 바퀴 돌리면 서로 포개져요. B는 대각선을 따라 접으면 두 조각이 포개져요.", "In A, C and D, a half-turn puts one piece on top of the other. In B, a fold along the diagonal does this.", "在A、C、D中，把一块转半圈就能与另一块重合。B沿对角线折叠，两块也会重合。"),
        [73,136,457,231], [line(91,221,135,221),line(192,221,235,221),line(290,221,333,221),line(392,221,436,221)]),
      step(tr("E의 두 조각은 9칸과 7칸이에요", "The two pieces in E cover nine and seven squares", "E的两块分别占9格和7格"),
        tr("E에서 왼쪽 위 조각을 위에서 아래로 세면 4칸, 2칸, 2칸, 1칸이에요. 한 조각이 9칸, 다른 조각이 7칸이므로 두 조각은 포개지지 않아요.", "Counting from the top, the upper-left piece covers 4, 2, 2 and 1 squares. That makes 9, leaving 7 for the other piece. They cannot match.", "E中左上那块从上到下占4、2、2、1格，共9格。另一块占7格，两块无法重合。"),
        [476,136,565,235], [[[502,214],[502,162],[519,162],[519,197],[536,197],[536,162],[552,162]]], ["4 + 2 + 2 + 1 = 9", "16 − 9 = 7"])
      ], practice(tr("25칸짜리 정사각형을 두 조각으로 잘랐어요. 한 조각이 11칸이면 두 조각의 넓이 차는 몇 칸인가요?", "A 25-square grid is cut into two pieces. One piece covers 11 squares. By how many squares do their areas differ?", "把一个有25格的正方形剪成两块。一块占11格。两块的面积相差几格？"),3,
        tr("다른 조각은 25−11＝14칸이므로 14−11＝3칸 차예요.", "The other piece covers 25−11＝14 squares. The difference is 14−11＝3.", "另一块占25−11＝14格，相差14−11＝3格。"))),

    lesson(2, "counting", "find-the-shortest-route-using-ladders",
      tr("사다리로 이어진 가장 짧은 길", "Find the shortest ladder route", "找出最短的爬梯路线"),
      tr("사다리 양 끝이 발판에 닿는지 먼저 보세요.", "First check which ladders reach a platform at both ends.", "先看看哪些梯子的两端都接到了台面。"), [
      step(tr("위에서 끊기는 사다리를 찾아요", "Find the routes that stop short", "找出走不通的梯子"),
        tr("왼쪽으로만 올라가면 왼쪽 꼭대기에서 길이 끊겨요. 가운데 사다리 하나는 위쪽 끝이 공중에 있어요. 불로 가려면 중간에 오른쪽 발판으로 건너가야 해요.", "The left ladders end on the separated platforms at the top left. One middle ladder ends in mid-air. The route has to reach the right-hand platforms.", "一路往左爬会停在顶层左边分开的台面。中间一把梯子的上端悬空。要到火源，必须转到右边的台面。"),
        [516,264,657,431], [rect(518,292,586,308),rect(561,337,578,362),line(590,299,646,299)]),
      step(tr("한 번 내려가 오른쪽 발판으로 가요", "Go down once to reach the right platforms", "先下一次，再到右边的台面"),
        tr("가운데로 두 번 올라가고, 발판을 건넌 뒤 오른쪽으로 한 번 내려가요. 그다음 오른쪽으로 사다리 세 개를 올라가면 불에 닿아요. 위로만 갈 수 없는 길이라 6개가 가장 적어요.", "Climb twice through the middle. Cross the platform and descend once to the right. Then climb three ladders on the right to reach the fire. The required descent makes six the minimum.", "从中间先上两次，走过台面后往右下一次。再沿右边上三把梯子就到火源。中途必须下去一次，所以最少用六把。"),
        [516,264,657,431], [[[545,414],[553,414],[561,387],[555,387],[565,357],[586,357],[577,387],[639,387],[649,357],[618,357],[628,328],[601,328],[612,299],[644,299]]], ["2 + 1 + 3 = 6"],
        [[563,409,"1"],[566,380,"2"],[589,376,"3"],[651,377,"4"],[633,347,"5"],[617,320,"6"]])
      ], practice(tr("4층 높이까지 가야 해요. 사다리 하나로 한 층씩 움직여요. 중간에 꼭 한 층 내려간 뒤 나머지는 계속 올라갈 수 있다면 사다리를 최소 몇 번 타야 하나요?", "Reach a platform four levels above the start. Each ladder moves you one level. You must go down one level once and can go up everywhere else. How many ladder moves do you need?", "要到比起点高四层的平台。每次爬梯只移动一层，中途必须下一层一次，其余都能向上。至少要爬几次？"),6,
        tr("한 층 내려간 만큼 한 층을 더 올라가야 해요. 다섯 번 올라가고 한 번 내려가므로 6번이에요.", "One descent requires an extra ascent. Five moves up and one down give six.", "下一层后要多上一层。上五次、下一次，共六次。"))),

    lesson(3, "geometry", "count-unpainted-cells-by-row-and-column",
      tr("색칠하고 남은 흰 칸 세기", "Count the squares left unpainted", "数出没涂色的方格"),
      tr("행을 칠한 뒤 아직 흰색인 행만 살펴봐요.", "Paint the rows first, then look only at rows that are still white.", "先涂整行，再看仍然是白色的行。"), [
      step(tr("위 두 행을 칠해요", "Paint two rows", "涂上两行"),
        tr("표에는 4행이 있어요. 예를 들어 위쪽 두 행을 칠하면 아래쪽 두 행에만 흰 칸이 남아요.", "There are four rows. If we paint the top two, only the two bottom rows still contain white squares.", "表里有四行。比如涂上面两行，下面两行才有白格。"),
        [499,500,664,605], [rect(508,511,654,553),line(508,533,654,533)]),
      step(tr("흰색인 두 행에서 한 칸씩 빼요", "Cross out one square in each remaining row", "从剩下的两行各划去一格"),
        tr("한 열을 칠하면 아래 두 행에서 한 칸씩 더 칠해져요. 각 행에 흰 칸이 6개씩 남으므로 전체는 12개예요.", "Painting one column removes one more white square from each of the two bottom rows. Each has six white squares left, giving twelve.", "再涂一列，下面两行各少一个白格。每行还剩6个，共12个。"),
        [499,500,664,605], [rect(508,552,528,595),rect(529,552,654,595)], ["2 × 6 = 12"])
      ], practice(tr("5행 9열 표에서 3행과 2열을 통째로 색칠했어요. 색칠하지 않은 칸은 몇 개인가요?", "A grid has five rows and nine columns. Three whole rows and two whole columns are painted. How many squares remain unpainted?", "方格表有5行9列。涂满其中3行和2列。没涂色的格子有几个？"),14,
        tr("색칠하지 않은 두 행에 아직 흰 칸이 각각 7개씩 있어요. 2×7＝14개예요.", "Two rows each retain seven unpainted squares, so there are 2×7＝14.", "剩下两行各有7个白格，共2×7＝14个。"))),

    lesson(4, "number", "follow-three-step-passes-around-a-circle",
      tr("세 사람씩 건너는 공의 순서", "Follow the ball three places at a time", "沿圆圈每隔三位传球"),
      tr("그림의 처음 두 화살표가 어느 방향으로 움직이는지 보세요.", "Use the first two arrows to check which way to count.", "先看图上头两个箭头，确定数数的方向。"), [
      step(tr("받은 사람부터 세 칸씩 이동해요", "Count three places from each receiver", "从接球的人再数三位"),
        tr("1번에서 4번, 4번에서 7번, 다음은 10번이에요. 10번에서 세 칸을 세면 11, 1, 2이므로 2번이 받아요.", "From 1 the ball goes to 4, then to 7 and then 10. Three places after 10 are 11, 1 and 2, so 2 receives the ball.", "球从1号传给4号，再到7号、10号。从10号数三位是11、1、2，因此2号接球。"),
        [509,686,650,832], [[[561,807],[532,736],[606,716],[616,792],[537,793]]], ["1 → 4 → 7 → 10 → 2"]),
      step(tr("1번에게 다시 보내는 사람을 찾아요", "Find who sends the ball back to 1", "找出把球传回1号的人"),
        tr("2번 이후에는 5, 8, 11, 3, 6, 9 순이에요. 9번이 1번에게 보내기 전까지 이미 받았던 사람은 한 명도 다시 받지 않아요.", "After 2 come 5, 8, 11, 3, 6 and 9. No player receives the ball twice until 9 sends it to 1.", "2号之后依次是5、8、11、3、6、9。在9号把球传回1号之前，没有人接过两次。"),
        [509,686,650,832], [line(628,765,561,807),rect(632,760,644,775)], ["2 → 5 → 8 → 11", "11 → 3 → 6 → 9 → 1"])
      ], practice(tr("1부터 8까지 원을 이루고 있어요. 1에서 시작해 번호가 커지는 방향으로 두 칸씩 이동해요. 1로 돌아오기 바로 전의 수는 무엇인가요?", "The numbers 1 to 8 form a circle. Start at 1 and move two places at a time in the direction of increasing numbers. Which number do you reach just before returning to 1?", "1到8排成一圈。从1出发，沿数字变大的方向每次走两格。回到1之前停在哪个数？"),7,
        tr("1, 3, 5, 7, 1 순서이므로 7이에요.", "The sequence is 1, 3, 5, 7, 1, so the number is 7.", "顺序是1、3、5、7、1，所以是7。"))),

    lesson(5, "number", "restore-consecutive-four-digit-numbers",
      tr("연속한 네 자리 수 복원하기", "Restore three consecutive four-digit numbers", "还原三个连续的四位数"),
      tr("가운데 수에서 보이는 세 자리와 오른쪽 수의 첫 자리에 주목해요.", "Use the three visible digits in the middle and the first digit on the right.", "看看中间露出的三个数字和右边的首位。"), [
      step(tr("가운데 수의 첫 자리를 찾아요", "Find the first digit of the middle number", "找出中间四位数的首位"),
        tr("가운데 수는 898로 끝나요. 거기에 1을 더하면 마지막이 899가 되고 첫 자리는 그대로예요. 오른쪽 수가 4로 시작하므로 가운데는 4898이에요.", "The middle number ends in 898. Adding 1 gives an ending of 899 without changing the thousands digit. The number on the right starts with 4, so the middle is 4898.", "中间的数以898结尾。加1变成899，千位不变。右边的数以4开头，所以中间是4898。"),
        [75,197,269,234], [rect(143,207,189,227),rect(196,208,214,226)], ["4898 + 1 = 4899"]),
      step(tr("가려진 숫자를 왼쪽부터 읽어요", "Read the hidden digits from the left", "从左到右读出盖住的数字"),
        tr("세 수는 4897, 4898, 4899예요. 가려진 부분은 왼쪽부터 489, 4, 99예요.", "The three numbers are 4897, 4898 and 4899. The covered groups, from the left, are 489, 4 and 99.", "三个数是4897、4898、4899。遮住的部分从左到右是489、4、99。"),
        [74,196,477,255], [line(83,228,119,228),line(144,230,150,230),line(233,228,261,228),rect(341,235,402,251)], ["4897 → 4898 → 4899"])
      ], practice(tr("6280보다 1 작은 수와 6280 바로 다음 수를 더하면 얼마인가요?", "Add the number just before 6280 to the number just after 6280. What is the sum?", "把6280前一个数和后一个数相加，和是多少？"),12560,
        tr("두 수는 6279와 6281이에요. 6281에서 1을 옮겨 둘을 6280으로 만들면 합은 12560이에요.", "The numbers are 6279 and 6281. Move 1 from the larger to the smaller, giving two 6280s and a total of 12560.", "两个数是6279和6281。把较大数的1移给较小数，就成两个6280，和为12560。"))),

    lesson(6, "number", "bound-the-largest-distinct-price",
      tr("서로 다른 가격에서 가장 큰 값", "Find the greatest of three distinct prices", "求三个不同价格中的最高价"),
      tr("서로 다른 가장 작은 두 가격은 1과 2예요.", "The two lowest distinct positive prices are 1 and 2.", "最小的两个不同正整数价格是1和2。"), [
      step(tr("가장 비싼 것이 3 이하일 수 없어요", "The highest price must be more than 3", "最高价必须超过3"),
        tr("세 가격이 3 이하라면 1, 2, 3뿐이에요. 합이 6이라 7을 낼 수 없어요.", "If the three distinct prices were at most 3, they would be 1, 2 and 3, which add to 6.", "若三个不同价格都不超过3，就只能是1、2、3，合起来只有6。"),
        [66,280,668,357], [line(84,299,301,299),line(386,300,533,300)], ["1 + 2 + 3 = 6"]),
      step(tr("가장 비싼 것은 4예요", "The highest price is 4", "最高价是4"),
        tr("가장 비싼 것이 5만 되어도 가장 작은 두 값 1과 2를 더하면 8이에요. 1, 2, 4의 합이 7이므로 가장 비싼 값은 4예요.", "A highest price of 5 already gives at least 1+2+5＝8. The prices 1, 2 and 4 give the required total of 7.", "最高价若是5，加上最小的1和2也有8。1、2、4的和正好是7，所以最高价是4。"),
        [68,358,660,385], [rect(252,360,354,381)], ["1 + 2 + 4 = 7"])
      ], practice(tr("가격이 서로 다른 세 물건의 값은 모두 양의 정수이고 합은 9예요. 가장 비싼 물건의 값은 최대 얼마일까요?", "Three items have distinct positive whole-number prices totalling 9. What is the greatest possible price of the most expensive item?", "三件商品的价格是不同的正整数，总价为9。最贵的一件最多是多少？"),6,
        tr("나머지 두 값으로 1과 2를 쓰면 가장 큰 값은 9−1−2＝6이에요.", "The two other prices cannot cost less than 1 and 2. Taking these gives 9−1−2＝6.", "另两件最低是1和2。取这两个价格，最高价为9−1−2＝6。"))),

    lesson(7, "geometry", "restore-one-cube-to-a-stack",
      tr("빠진 쌓기나무 한 개 되돌리기", "Restore one cube to the stack", "补回被碰掉的一个小方块"),
      tr("한 개를 더하면 기둥 하나만 한 칸 높아져요.", "Adding one cube can raise only one stack by one.", "加一个方块，只能让一根柱子高一格。"), [
      step(tr("남아 있는 각 기둥 높이를 봐요", "Read the heights in the remaining stack", "看各根柱子剩下的高度"),
        tr("앞의 왼쪽과 오른쪽 기둥은 각각 두 칸이에요. 낮은 연결 부분은 한 칸, 그 뒤의 높은 기둥은 세 칸이에요.", "The left and right front stacks each have two cubes. Between them there is a low single cube and a taller back stack of three.", "前面左右两根柱子各高两格。中间低处只有一格，后面较高的一根有三格。"),
        [514,430,679,521], [line(527,471,527,508),line(611,465,611,506),line(565,443,565,489)], [], [[516,491,"2"],[620,488,"2"],[573,452,"3"]]),
      step(tr("뒤쪽 기둥만 한 칸 높이는 그림을 골라요", "Choose the picture with just one extra cube at the back", "找出只把后柱加高一格的图"),
        tr("E에서 가장 높은 기둥의 맨 위 한 칸을 떼면 높이가 4에서 3이 돼요. 앞쪽 기둥과 낮은 연결 칸은 그대로라서 남은 모양과 맞아요.", "Remove the top cube of the tallest stack in E. It drops from four to three. The front stacks and low connecting cube still match the picture.", "去掉E中最高柱的顶上一格，高度从4变到3。前面的两根柱子和中间低处都和题图一致。"),
        [253,655,386,769], [[[324,670],[340,665],[357,670],[357,691],[341,696],[324,692],[324,670]],line(314,668,320,668)], ["4 − 1 = 3"])
      ], practice(tr("쌓기나무 기둥 세 개의 높이가 2, 4, 3이에요. 가장 높은 기둥에서만 한 개가 떨어졌다면 전체에 몇 개 남나요?", "Three stacks have heights 2, 4 and 3. One cube falls from the tallest stack. How many cubes remain altogether?", "三根方块柱高2、4、3。最高的一根掉了一块。一共还剩几块？"),8,
        tr("떨어진 뒤의 높이는 2, 3, 3이므로 합은 8이에요.", "The new heights are 2, 3 and 3, so eight cubes remain.", "掉落后高度是2、3、3，共8块。"))),

    lesson(8, "counting", "count-checkerboard-tiles-behind-a-poster",
      tr("포스터 뒤 회색 타일 세기", "Count the grey tiles hidden by the poster", "数出海报后面的灰色瓷砖"),
      tr("포스터 양쪽에서 이어지는 행과 열을 세어 봐요.", "Follow the rows and columns along the sides of the poster.", "沿海报两侧的边缘数一数行和列。"), [
      step(tr("가려진 타일의 배열을 찾아요", "Find the hidden rectangle", "找出被盖住的长方形"),
        tr("포스터 양옆의 줄을 이으면 가려진 곳에 6행과 7열이 있어요.", "Tracing the tile lines across the poster gives six rows and seven columns.", "把海报左右的砖缝连起来，可知遮住的是6行7列。"),
        [446,792,638,918], [rect(479,811,577,899),line(451,812,478,812),line(577,898,632,898)], ["6 × 7 = 42"]),
      step(tr("두 행씩 묶어 회색을 세어요", "Count the grey tiles in pairs of rows", "每两行一组数灰砖"),
        tr("위아래로 붙은 두 칸 중 하나는 회색이에요. 두 행을 묶을 때마다 회색이 7칸이고 이런 묶음이 세 개라 21칸이에요.", "In each vertical pair, one tile is grey. Every pair of rows contributes seven grey tiles. Three such pairs give 21.", "上下相邻的一对白格和灰格中恰有一块灰砖。每两行有7块灰砖，三组一共有21块。"),
        [446,792,638,918], [rect(479,811,577,840),rect(479,840,577,870),rect(479,870,577,899)], ["3 × 7 = 21"])
      ], practice(tr("흰색과 회색이 번갈아 나오는 바닥에서 4행 9열을 종이로 가렸어요. 그중 회색 타일은 몇 개인가요?", "A sheet covers four rows and nine columns of a checkerboard of white and grey tiles. How many grey tiles does it cover?", "纸盖住灰白相间地砖中的4行9列。盖住的灰砖有几块？"),18,
        tr("두 행씩 묶으면 회색이 9개씩이고 두 묶음이므로 18개예요.", "Each pair of rows contains nine grey tiles. Two pairs give 18.", "每两行有9块灰砖，共18块。"))),

    lesson(9, "number", "count-forward-and-backward-moves-from-a-target",
      tr("도착한 칸에서 동전 결과 알아보기", "Work back from the finishing spaces", "从终点反推投币结果"),
      tr("보라는 3칸 앞으로 가고 초록은 최대 1칸을 되돌려요.", "Purple moves you three spaces forwards; green moves you back by at most one.", "紫色向前3格，绿色最多向后1格。"), [
      step(tr("4에 도착한 쪽은 보라가 두 번이에요", "Reaching 4 takes two purples", "到4号格需要两次紫色"),
        tr("1번 바로 앞에서 출발해요. 보라가 한 번뿐이면 최대 3칸이고, 세 번이면 9칸 갔다가 최대 1칸 물러나요. 4에 도착하려면 보라가 두 번, 초록이 두 번이어야 해요.", "Start just before space 1. One purple gets at most to 3. Three purples give 9 forward steps and at most one step back. Reaching 4 takes two purples and two greens.", "从1号格前面出发。只有一次紫色，最多到3号格；三次紫色共前进9格，最多退1格。所以到4号格要两次紫色、两次绿色。"),
        [192,218,459,333], [rect(265,304,285,328),line(216,321,279,321)], ["3 + 3 − 1 − 1 = 4"]),
      step(tr("8에 도착한 쪽은 초록이 한 번이에요", "Reaching 8 takes one green", "到8号格需要一次绿色"),
        tr("보라가 두 번이면 최대 6칸이라 8에 못 닿아요. 네 번 모두 보라면 12에 닿아요. 보라가 세 번이고 초록이 한 번이에요. 두 사람의 초록은 합쳐 3번이에요.", "Two purples reach at most 6, while four purples send you to 12. Reaching 8 takes three purples and one green. Together the two children saw green three times.", "两次紫色最多到6号格，四次紫色会到12号格。到8号格需要三次紫色和一次绿色。两人合计看到三次绿色。"),
        [192,218,459,333], [rect(347,304,367,328),rect(266,304,286,328)], ["3 + 3 + 3 − 1 = 8", "2 + 1 = 3"])
      ], practice(tr("0에서 시작해 총 다섯 번 움직여요. 보라가 나오면 3칸 앞으로, 초록이 나오면 1칸 뒤로 가요. 0에서 초록이 나오면 그대로 있어요. 11에 도착했다면 초록은 몇 번 나왔나요?", "Start at 0 and make five moves. Purple goes forward 3 and green goes back 1, staying at 0 if needed. You finish at 11. How many greens did you get?", "从0出发共走五次。紫色前进3格，绿色退1格，在0时退不动。最后到11，绿色出现几次？"),1,
        tr("보라가 세 번이면 최대 9이고, 다섯 번이면 15예요. 네 번 앞으로 가고 한 번 뒤로 가야 11이에요.", "Three purples give at most 9 and five give 15. Four purples and one green can give 11.", "三次紫色最多到9，五次紫色会到15。四次紫色和一次绿色才能到11。"))),

    lesson(10, "counting", "assign-the-fruit-with-a-single-recipient",
      tr("한 사람만 고를 수 있는 과일", "Find the fruit with only one possible recipient", "找出只能分给一个人的水果"),
      tr("사람별로만 보지 말고 과일별로 누가 좋아하는지도 보세요.", "For each fruit, check who likes that fruit.", "换个方向想，每一种水果分别有谁喜欢？"), [
      step(tr("다섯 가지 과일은 모두 한 번씩 쓰여요", "All five fruits must be assigned", "五种水果都必须分出去"),
        tr("다섯 사람이 서로 다른 과일을 하나씩 받아요. 과일 종류도 다섯 가지이므로 어떤 과일도 남지 않아요.", "Five people get one distinct kind each. With exactly five kinds, every kind is used.", "五个人各拿一种，而且互不相同。正好有五种，所以每一种都要分出去。"),
        [65,375,482,570], [line(331,414,469,414),line(74,432,118,432),line(73,564,110,564)]),
      step(tr("사과를 좋아하는 사람은 빌뿐이에요", "Only Bill likes the apple", "只有比尔喜欢苹果"),
        tr("좋아하는 과일의 그림을 한 줄씩 확인하면 사과는 빌의 줄에만 있어요. 사과를 받을 사람은 빌이에요.", "Check the preference pictures row by row. The apple appears only in Bill's row, so Bill receives it.", "逐行看每个人喜欢的水果，只有比尔那一行有苹果。因此苹果分给比尔。"),
        [65,412,262,576], [rect(148,448,171,478),line(71,470,117,470)])
      ], practice(tr("빨강·파랑·노랑 카드 세 장을 세 사람이 한 장씩 받아요. 민지는 빨강이나 파랑, 유나는 파랑, 서준은 빨강이나 노랑을 받아요. 파랑을 2, 빨강을 1, 노랑을 3으로 나타내면 민지의 카드는 몇 번인가요?", "Three people each take one card from red, blue and yellow. Minji accepts red or blue, Yuna only blue, and Seojun red or yellow. Red is 1, blue 2 and yellow 3. Which number does Minji receive?", "三人各拿一张红、蓝、黄卡。敏智可以拿红或蓝，尤娜只拿蓝，书俊可以拿红或黄。红是1号、蓝是2号、黄是3号。敏智拿几号？"),1,
        tr("유나에게 파랑이 가고 노랑은 서준만 받아요. 민지는 빨강 1번을 받아요.", "Yuna takes blue and only Seojun can take yellow. Minji takes red, number 1.", "尤娜拿蓝色，只有书俊能拿黄色。敏智拿红色1号。"))),

    lesson(11, "number", "track-changing-positions-in-a-stack",
      tr("원반을 빼고 바뀐 순서 세기", "Track stack positions after removals", "每移走一片后重新数位置"),
      tr("처음 원반에 아래쪽부터 번호를 붙이면 어느 것을 뺐는지 알기 쉬워요.", "Number the original discs from the bottom to keep track of them.", "给原来的圆片从下往上编号，方便跟踪被移走的圆片。"), [
      step(tr("뺀 다음 새 탑에서 다시 세어요", "Renumber after each removal", "每次拿掉后从头数"),
        tr("처음 아래에서 두 번째는 2번이에요. 이것을 빼면 3번이 두 번째, 4번이 세 번째가 돼요. 그래서 다음으로 4번을 빼요.", "The first removal takes original disc 2. Original disc 3 then becomes second and disc 4 becomes third. So the next removal takes disc 4.", "第一次移走原来的2号。原3号变成第二片，原4号变成第三片。所以下一次移走原4号。"),
        [595,96,662,249], [line(614,216,646,216),line(614,184,646,184)], [], [[603,219,"2"],[603,187,"4"]]),
      step(tr("처음의 홀수 번호 원반이 남아요", "The original odd-numbered discs remain", "原来编号为奇数的圆片留下"),
        tr("같은 방법으로 새 탑의 네 번째는 처음의 6번, 새 탑의 다섯 번째는 처음의 8번이에요. 1·3·5·7번이 남아 아래부터 파랑, 주황, 흰색, 파랑이에요.", "The new fourth disc is original 6 and the new fifth disc is original 8. The remaining originals are 1, 3, 5 and 7: blue, orange, white and blue from the bottom.", "新塔的第四片是原6号，下次第五片是原8号。剩下原1、3、5、7号，从下到上是蓝、橙、白、蓝。"),
        [596,96,662,248], [line(614,216,646,216),line(614,184,646,184),line(614,153,646,153),line(614,120,646,120)], ["1 → 3 → 5 → 7"])
      ], practice(tr("아래에서 위로 1부터 6까지 번호가 붙은 원반이 쌓여 있어요. 아래에서 두 번째를 빼고, 새 탑에서 아래로부터 세 번째를 빼요. 남은 원반 번호의 합은 얼마인가요?", "A stack is numbered 1 to 6 from the bottom. Remove the second from the bottom, then the third from the bottom of the new stack. What is the sum of the remaining labels?", "圆片从下到上编号1至6。从底部数，先拿掉第二片，再从新的塔底数到第三片并拿掉。剩下的编号之和是多少？"),15,
        tr("처음의 2, 4번을 빼므로 1＋3＋5＋6＝15예요.", "Remove original discs 2 and 4. The remaining labels give 1＋3＋5＋6＝15.", "拿掉原来的2号和4号。剩下1＋3＋5＋6＝15。"))),

    lesson(12, "number", "find-the-total-days-from-unequal-shares",
      tr("한 몫에서 먹이를 받은 날 세기", "Find the number of days from one share", "从一只企鹅的得鱼数推算天数"),
      tr("매일 한 마리는 4마리나 5마리 중 하나를 먹어요.", "Each chick eats either four or five fish per day.", "每只小企鹅每天吃4条或5条鱼。"), [
      step(tr("26마리를 먹으려면 6일이에요", "Twenty-six fish takes six days", "吃26条鱼需要六天"),
        tr("5일에 하루 5마리씩 먹어도 25마리예요. 7일에 하루 4마리씩 먹으면 이미 28마리예요. 그래서 6일이고, 4마리씩 4일과 5마리씩 2일이면 26마리가 돼요.", "Even five fish a day for five days is only 25. Four a day for seven days is already 28. So there were six days: four days of four and two days of five give 26.", "五天每天吃5条也只有25条。七天每天吃4条就有28条。因此是六天，四天各4条、两天各5条，正好26条。"),
        [68,363,599,421], [line(195,379,251,379),line(448,412,490,412)], ["5 × 5 = 25", "7 × 4 = 28"]),
      step(tr("전체에서 26마리를 빼요", "Subtract 26 from the total catch", "用总数减去26"),
        tr("하루에 아홉 마리씩 6일이면 전체는 54마리예요. 한 마리가 먹은 26마리를 빼면 다른 한 마리는 28마리를 먹었어요.", "Nine fish per day over six days make 54. After taking away one chick's 26, the other has eaten 28.", "每天9条，六天共54条。减去一只小企鹅吃的26条，另一只吃了28条。"),
        [71,485,478,515], [rect(341,489,378,511)], ["6 × 9 = 54", "54 − 26 = 28"])
      ], practice(tr("날마다 펭귄 두 마리가 4마리와 5마리의 물고기를 나눠 먹어요. 한 펭귄이 며칠 동안 모두 21마리를 먹었어요. 다른 펭귄은 같은 기간에 몇 마리를 먹었나요?", "Two penguins share nine fish each day, with one eating four and the other five. One penguin has eaten 21 in several days. How many has the other eaten in the same time?", "两只企鹅每天分9条鱼，一只吃4条，另一只吃5条。一只在这几天共吃了21条。另一只吃了几条？"),24,
        tr("4일이면 최대 20, 6일이면 최소 24라서 기간은 5일이에요. 두 마리 전체 45마리에서 21마리를 빼면 24마리예요.", "Four days give at most 20 and six at least 24, so there were five days. The other ate 45−21＝24.", "四天最多20条，六天最少24条，所以是五天。另一只吃45−21＝24条。"))),

    lesson(13, "number", "solve-overlapping-ring-sums",
      tr("겹치는 고리에 들어갈 수 찾기", "Use the sums of overlapping rings", "用相交圆环的和确定数字"),
      tr("왼쪽 끝과 오른쪽 끝 고리에는 카드가 두 장씩 있어요.", "The two end rings each contain just two cards.", "两端的圆环各只有两张卡。"), [
      step(tr("바깥쪽 고리에서 4와 7을 정해요", "Use the end rings to place 4 and 7", "用两端的圆环确定4和7"),
        tr("왼쪽 끝 고리는 6에 4를 더해 10이 돼요. 오른쪽 끝 고리는 3에 7을 더해야 10이에요.", "The left ring needs 4 with its 6 to make 10. The right ring needs 7 with its 3.", "左端圆环有6，还要4才能凑成10。右端圆环有3，还要7。"),
        [242,599,466,685], [rect(274,627,313,655),rect(393,627,434,655)], [], [[306,622,"4"],[400,622,"7"]]),
      step(tr("물음표에는 1이 들어가요", "The question mark is 1", "问号处填1"),
        tr("7이 들어간 안쪽 고리의 나머지 두 카드는 합이 3이라 1과 2예요. 물음표가 2라면 왼쪽 안쪽 고리에서 4가 또 필요해요. 같은 수를 두 번 쓸 수 없으니 물음표는 1이에요.", "In the inner ring with 7, the other two cards total 3, so they are 1 and 2. If the shared card were 2, the left inner ring would need another 4. Each number is used once, so the shared card is 1.", "有7的内环中，其余两张合起来是3，只能是1和2。如果问号是2，左边内环就还需要一个4。每个数只能用一次，所以问号是1。"),
        [242,599,466,685], [rect(297,625,363,657),rect(344,626,410,658),rect(344,627,363,654)], ["4 + 5 + 1 = 10", "1 + 2 + 7 = 10"])
      ], practice(tr("두 고리가 겹치고 카드 6, 4, 2, 5, 3이 왼쪽부터 놓여 있어요. 왼쪽 고리는 첫 세 장, 오른쪽 고리는 마지막 세 장을 담아요. 두 고리의 합을 더할 때 두 번 세는 카드의 수는 얼마인가요?", "Cards 6, 4, 2, 5 and 3 lie in order. The left ring contains the first three and the right ring the last three. Which value is counted twice when the ring totals are added?", "从左到右有6、4、2、5、3五张卡。左环包含前三张，右环包含后三张。把两环的和相加时，哪一个数被算两次？"),2,
        tr("가운데 2가 두 고리에 함께 들어가니 2를 두 번 세어요.", "The middle 2 is in both rings and is counted twice.", "中间的2同时在两个圆环里，所以算两次。"))),

    lesson(14, "counting", "count-caterpillars-by-optional-body-pieces",
      tr("연결 부분에 맞게 애벌레 만들기", "Build caterpillars by matching connectors", "按接口拼毛毛虫"),
      tr("어느 몸통이 둥근 홈에서 네모 홈으로 바꿔 주나요?", "Which piece changes a round connection into a square one?", "哪块身体拼片把圆形接口变成方形接口？"), [
      step(tr("체리 조각이 꼭 필요해요", "The cherry piece must be used", "必须使用樱桃拼片"),
        tr("머리는 둥근 홈, 꼬리는 네모 돌기가 있어요. 체리는 왼쪽이 둥근 돌기이고 오른쪽이 네모 홈이라 두 연결을 이어 줘요.", "The head has a round socket and the tail has a square tab. The cherry has a round tab on the left and a square socket on the right, linking the two types.", "头部是圆凹口，尾巴是方凸口。樱桃左边是圆凸口，右边是方凹口，可以连接这两种接口。"),
        [206,811,499,870], [rect(212,819,254,865),rect(322,819,375,866),rect(440,819,491,866)]),
      step(tr("체리 앞뒤에 붙일 조각을 정해요", "Choose what to add before and after the cherry", "决定樱桃前后要不要加拼片"),
        tr("포도는 체리 앞에만, 사과는 체리 뒤에만 붙일 수 있어요. 체리만 쓰기, 포도만 더하기, 사과만 더하기, 둘 다 더하기로 네 가지예요.", "The grapes can go only before the cherry, and the apple only after it. There are four choices: add neither, add grapes, add apple, or add both.", "葡萄只能放樱桃前，苹果只能放樱桃后。可以都不加、只加葡萄、只加苹果或都加，共四种。"),
        [206,811,499,870], [line(406,865,354,865),line(347,869,294,869),rect(322,819,374,863)], ["2 × 2 = 4"])
      ], practice(tr("애벌레 몸통의 가운데 조각은 반드시 써요. 그 앞에는 A와 B를 각각 붙이거나 빼고, 둘 다 쓰면 A 다음 B 순서예요. 가운데 뒤에는 C를 붙이거나 뺄 수 있어요. 몸통을 몇 가지로 만들 수 있나요?", "The middle piece is required. Before it you may use neither, either or both of A and B, with A then B if both are used. After it C is optional. How many bodies can you build?", "中间拼片必须用。它前面可任选A、B，都用时先A后B；它后面可用C也可不用。共有几种身体拼法？"),8,
        tr("앞부분은 네 가지, 뒷부분은 두 가지라서 4×2＝8가지예요.", "There are four choices before and two after, for 4×2＝8 bodies.", "前面有四种选法，后面有两种，共4×2＝8种。"))),

    lesson(15, "geometry", "match-opposite-sides-of-flipped-cards",
      tr("종이를 뒤집어 카드 앞뒤 짝 찾기", "Match the backs after flipping the sheet", "翻纸后给卡片正反面配对"),
      tr("모든 칸의 위아래는 그대로이고 좌우가 서로 바뀌어요.", "Flipping as shown preserves top and bottom and swaps left and right.", "按图翻纸时，上下不变，左右对调。"), [
      step(tr("뒤집힌 두 표의 좌우를 맞춰요", "Match the swapped columns", "把翻面后左右对调的列配起来"),
        tr("앞의 왼쪽은 뒤의 오른쪽과 맞아요. 위에서 1과 7, 2와 6이 한 카드이고, 아래에서 4와 5, 3과 8이 한 카드예요.", "The front left matches the back right. The top pairs are 1 with 7 and 2 with 6. The bottom pairs are 4 with 5 and 3 with 8.", "正面的左列对应背面的右列。上面配成1与7、2与6；下面配成4与5、3与8。"),
        [65,219,213,341], [line(88,275,184,275),line(117,246,159,246),line(89,324,188,324),line(116,293,156,293)]),
      step(tr("뒤가 보이는 카드 두 장을 빼요", "Remove the two cards shown back-up", "排除反面朝上的两张卡"),
        tr("5가 보이는 카드의 앞은 4, 6이 보이는 카드의 앞은 2예요. 물음표 두 카드의 앞에는 남은 1과 3이 있으므로 합은 4예요.", "The card showing 5 has 4 on its front, and 6 has 2 on its front. The two question marks leave the fronts 1 and 3, giving a sum of 4.", "反面是5的卡正面是4，反面是6的卡正面是2。两张问号卡的正面只剩1和3，和是4。"),
        [67,358,223,420], [rect(73,365,103,414),rect(149,365,180,414)], ["1 + 3 = 4"])
      ], practice(tr("카드 네 장의 앞에는 2, 4, 6, 8을 썼어요. 2와 6이 쓰인 카드 두 장을 뒤집었어요. 앞면이 보이는 두 수의 합은 얼마인가요?", "Four cards show 2, 4, 6 and 8 on the front. The cards with 2 and 6 are turned over. What is the sum of the two numbers still face-up on the front?", "四张卡的正面是2、4、6、8。把正面写2和6的两张翻过来。仍正面朝上的两个数之和是多少？"),12,
        tr("앞이 보이는 수는 4와 8이므로 합은 12예요.", "The fronts still showing are 4 and 8, so the sum is 12.", "还朝上的正面是4和8，和为12。"))),

    lesson(16, "geometry", "compare-lengths-of-interlocking-tiles",
      tr("맞물린 타일에서 정사각형의 한 변", "Recover the square side in the tile pattern", "从拼接图求正方形瓷砖的边长"),
      tr("세로로 선 직사각형 옆의 같은 높이를 살펴봐요.", "Compare the standing rectangle with the pieces of the same total height beside it.", "观察竖放长方形旁边等高的那一段。"), [
      step(tr("23 cm와 같은 길이를 찾아요", "Find another length of 23 cm", "找出另一段23厘米的长度"),
        tr("세로로 선 직사각형의 긴 변은 23 cm예요. 옆의 같은 높이는 가운데 11 cm와, 위아래 검은 정사각형의 한 변씩으로 이루어져요.", "The standing rectangle is 23 cm tall. The same height next to it consists of the 11 cm tile width and one black square at each end.", "竖放长方形高23厘米。旁边同样高的一段由中间的11厘米和上下黑色正方形各一条边组成。"),
        [86,573,302,670], [line(141,584,141,623),line(132,584,132,623),line(128,594,137,594),line(128,613,137,613)]),
      step(tr("정사각형 한 변의 길이를 구해요", "Find the length of one square side", "求黑色正方形的一条边"),
        tr("23 cm에서 11 cm를 빼면 정사각형 두 변의 합인 12 cm예요. 한 변은 6 cm예요.", "Subtract 11 cm from 23 cm to get 12 cm for two square sides. Each side is 6 cm.", "23厘米减去11厘米得12厘米，是两条正方形边长的和。每条长6厘米。"),
        [86,573,302,670], [line(139,584,139,623),line(130,584,130,594),line(130,613,130,623)], ["(23 − 11) ÷ 2 = 6"])
      ], practice(tr("29 cm짜리 길이 한 줄에 13 cm짜리 타일 하나와 같은 정사각형 두 개가 나란히 들어가요. 두 정사각형의 한 변은 몇 cm인가요?", "A 29 cm length is filled by a 13 cm tile and two equal squares side by side. How many centimetres long is a side of each square?", "一段29厘米的长度由一块长13厘米的瓷砖和两个相同正方形排成。每个正方形的边长是多少厘米？"),8,
        tr("29에서 13을 빼면 16 cm이고 정사각형 두 개의 변이므로 한 변은 8 cm예요.", "Subtracting 13 leaves 16 cm for two sides, so each side is 8 cm.", "29减13得16厘米，是两条边长的和，所以每边长8厘米。"))),
    lesson(17, "number", "use-column-addition-to-find-missing-digits",
      tr("덧셈의 올림으로 가려진 숫자 찾기", "Use the carry to find missing digits", "用竖式进位求缺少的数字"),
      tr("맨 오른쪽 일의 자리부터 더해 봐요.", "Start by adding the units digits on the right.", "先从最右边的个位加起。"), [
      step(tr("일의 자리에서 5와 올림 1을 찾아요", "Find the units digit 5 and the carry", "求出个位的5和进位"),
        tr("세 수의 일의 자리는 3, 4, 가려진 수예요. 더해서 끝이 2가 되려면 3＋4＋5＝12여야 해요. 5를 쓰고 십의 자리로 1을 올려요.", "The units digits are 3, 4 and a hidden digit. They must add to 12 to give a units digit of 2, so the missing digit is 5. Carry 1 to the tens.", "个位是3、4和一个被盖住的数。个位的和要以2结尾，只能是12，所以缺的是5，并向十位进1。"),
        [72,812,357,861], [rect(128,821,152,849),rect(228,821,251,849),rect(323,820,347,847)], ["3 + 4 + 5 = 12"]),
      step(tr("십의 자리의 두 수의 합을 구해요", "Add the two missing tens digits", "求两个缺失十位的和"),
        tr("십의 자리에는 보이는 1과 올림 1이 들어가요. 가려진 두 수의 합은 8−1−1＝6이에요. 일의 자리에서 찾은 5를 더하면 11이에요.", "The tens include a visible 1 and the carried 1. The two missing tens digits add to 8−1−1＝6. Include the hidden units digit to get 11.", "十位有一个写着的1和进位的1。两个缺失的十位相加是8−1−1＝6。再加缺失的个位5，得11。"),
        [71,812,358,862], [rect(105,820,130,850),rect(202,820,227,850),rect(303,820,320,850)], ["8 − 1 − 1 = 6", "6 + 5 = 11"])
      ], practice(tr("세 자리 덧셈 2□6＋1□8＋40□＝753에서 빈칸에 한 자리 숫자를 하나씩 넣어요. 세 빈칸의 수를 더하면 얼마인가요?", "Fill each box with one digit in 2□6＋1□8＋40□＝753. What is the sum of the three missing digits?", "在2□6＋1□8＋40□＝753的三个方格中各填一位数字。三个缺失数字之和是多少？"),12,
        tr("6＋8에 9를 더하면 23이라 일의 자리는 3이 되고 2를 올려요. 십의 자리 빈칸 두 수의 합은 5−2＝3이에요. 세 빈칸의 수를 더하면 9＋3＝12예요.", "The units add to 23, so the last blank is 9 and the carry is 2. The two missing tens add to 5−2＝3. The digits add to 12.", "个位和为23，最后一个空格是9，向十位进2。两个十位数字之和为5−2＝3，三个空格之和为12。"))),

    lesson(18, "number", "recover-a-total-from-three-pair-weights",
      tr("두 개씩 재어 세 물체의 무게 구하기", "Find three weights from three pairs", "由三组两两称重求总重量"),
      tr("세 저울의 무게를 더할 때 같은 블록을 몇 번씩 세나요?", "When you add the three readings, how many times does each block appear?", "把三个称重数相加时，每种积木被算了几次？"), [
      step(tr("각 블록을 두 번씩 세었어요", "Each block has been weighed twice", "每种积木都称了两次"),
        tr("네모 블록은 첫째와 셋째, 둥근 블록은 첫째와 둘째, 뾰족한 블록은 둘째와 셋째 저울에 있어요. 세 무게를 더하면 모든 블록을 두 번씩 센 값이에요.", "The rectangle appears in the first and third pairs, the circle in the first and second, and the triangle in the second and third. Adding the readings counts every block twice.", "长方体在第一、第三组，圆球在第一、第二组，尖块在第二、第三组。三组相加，每种积木都算了两次。"),
        [75,111,377,190], [rect(86,117,174,185),rect(186,117,273,185),rect(286,117,373,185)], ["200 + 100 + 240 = 540"]),
      step(tr("한 번씩의 무게로 바꿔요", "Keep one copy of each block", "每种积木只计一次"),
        tr("540 g에는 각 블록이 두 번씩 들어가요. 2로 나누면 세 개를 한 번씩 올린 무게는 270 g이에요.", "The 540 g counts two copies of every block. Dividing by two gives 270 g for one of each.", "540克包含每种积木各两次。除以2，每种各一个的总重就是270克。"),
        [379,111,478,190], [rect(384,117,472,186)], ["540 ÷ 2 = 270"])
      ], practice(tr("블록 세 개를 두 개씩 묶어 저울에 올렸더니 130 g, 180 g, 210 g이 나왔어요. 세 개를 모두 올리면 몇 g인가요?", "The three different pairs of blocks weigh 130 g, 180 g and 210 g. What do all three blocks weigh together, in grams?", "三种积木两两组合称重，分别为130克、180克、210克。三个一起重多少克？"),260,
        tr("520 g은 각 블록을 두 번 잰 합이에요. 2로 나누면 260 g이에요.", "The total of 520 g counts each block twice, so divide by two to get 260 g.", "520克把每种积木都算了两次。除以2得到260克。"))),

    lesson(19, "number", "align-two-repeating-patterns",
      tr("두 가지 반복 무늬가 만나는 자리", "Find where two repeating patterns meet", "找出两组循环同时符合的位置"),
      tr("조끼는 두 명씩, 가방은 세 명씩 반복해요.", "Vests repeat every two pupils and bags every three.", "背心每两人重复一次，书包每三人重复一次。"), [
      step(tr("첫 여섯 자리에서 함께 맞는 곳을 찾아요", "Find the match in the first six places", "在前六位中找同时符合的位置"),
        tr("노란 조끼는 1, 3, 5번째에 있어요. 주황 가방은 3, 6번째에 있어요. 두 조건을 모두 맞추는 곳은 3번째 하나예요.", "In the first six places, yellow vests are at 1, 3 and 5. Orange bags are at 3 and 6. Only place 3 matches both.", "前六位中，1、3、5号穿黄背心，3、6号背橙色包。只有3号同时符合。"),
        [68,282,666,342], [line(411,286,655,286),line(73,322,248,322)], ["1, 3, 5", "3, 6"]),
      step(tr("여섯 명마다 한 명씩 세어요", "Count one in each group of six", "每六人中数一人"),
        tr("두 무늬가 여섯 명마다 함께 다시 시작해요. 60명에는 여섯 명 묶음이 열 개라서 같은 조끼와 가방을 한 학생이 10명이에요.", "Both patterns restart after six places. Sixty pupils form ten groups of six, each with one match.", "两组规律每六人一起重新开始。60人分成十组，每组有一人符合。"),
        [68,434,467,456], [rect(426,436,463,454)], ["60 ÷ 6 = 10"])
      ], practice(tr("40명이 줄을 서 있어요. 두 번째마다 파란 모자를 쓰고, 네 번째마다 빨간 가방을 메요. 두 가지를 모두 한 학생은 몇 명인가요?", "There are 40 pupils in a line. Every second pupil wears a blue hat and every fourth carries a red bag. How many have both?", "40人排成一行，每隔2人有一人戴蓝帽子，每隔4人有一人背红包。两者都有的学生有几人？"),10,
        tr("4, 8, 12, …, 40번째는 모두 짝수 번째예요. 네 번째마다 하나씩, 모두 10명이에요.", "Places 4, 8, 12, …, 40 are all even. There are ten multiples of 4.", "第4、8、12、……、40位都是偶数位。4的倍数一共有十个。"))),

    lesson(20, "algebra", "replace-shapes-with-digits",
      tr("도형에 숨은 숫자 구하기", "Find the digits behind the shapes", "找出图形代表的数字"),
      tr("한 자리 수 두 개를 더해 두 자리 수가 되면 십의 자리는 1이에요.", "If two one-digit numbers sum to a two-digit number, its tens digit is 1.", "两个一位数相加，若结果是两位数，十位一定是1。"), [
      step(tr("파란 사각형은 1이에요", "The blue square is 1", "蓝色正方形是1"),
        tr("가장 큰 한 자리 수 두 개를 더해도 18이라 십의 자리는 1이에요. 둘째 줄의 두 사각형은 11이므로 원과 삼각형의 합은 11이에요.", "Even 9+9 is only 18, so the tens digit is 1. The two squares in the second row make 11, so the circle and triangle total 11.", "就算9加9也只有18，所以十位是1。第二行的两个正方形组成11，因此圆和三角形的和是11。"),
        [71,520,220,589], [rect(166,526,190,550),rect(165,558,217,583)], ["9 + 9 = 18"]),
      step(tr("두 줄을 이어서 더해요", "Combine the two equations", "把两条算式连起来"),
        tr("첫째 줄의 삼각형 두 개에 삼각형 하나를 더해요. 첫째 줄 오른쪽은 10과 원의 합이고 원과 삼각형은 11이므로 삼각형 세 개의 합이 21이에요. 삼각형은 7, 원은 4이며 세 수를 곱하면 28이에요.", "Add one triangle to the first line. Its right side was 10 plus the circle, and circle plus triangle equals 11. Three triangles make 21. The digits are 7, 4 and 1, whose product is 28.", "给第一行两边各加一个三角形。等号右边原是10加圆，圆加三角形等于11，所以三个三角形是21。三角形是7，圆是4，三个数相乘得28。"),
        [72,519,333,637], [rect(80,525,147,552),rect(80,557,146,583),line(197,632,310,632)], ["10 + 11 = 21", "7 × 4 × 1 = 28"])
      ], practice(tr("두 한 자리 수 A와 B에 대해 A＋A＝10＋B이고 A＋B＝14예요. A는 얼마인가요?", "The one-digit numbers A and B satisfy A＋A＝10＋B and A＋B＝14. What is A?", "一位数A、B满足A＋A＝10＋B，A＋B＝14。A是多少？"),8,
        tr("첫 식의 양쪽에 A를 더하면 A 세 개의 합은 10＋14＝24이므로 A＝8이에요.", "Add A to both sides of the first equation. Three As equal 10＋14＝24, so A is 8.", "第一式两边各加A。三个A等于10＋14＝24，所以A＝8。"))),

    lesson(21, "counting", "enumerate-paired-frog-jumps-in-a-grid",
      tr("개구리 두 마리의 동시 이동", "Count paired frog jumps", "数出两只青蛙同时跳的方式"),
      tr("한 방향으로 개구리가 옮겨 가면 반대쪽에서 수를 맞춰 줄 개구리가 필요해요.", "A jump from one row or column to another needs a matching jump back.", "一只青蛙跳到另一行或列时，需要另一只反向跳，才能保持每行每列数量。"), [
      step(tr("왼쪽 두 열 사이에서 한 번 맞바꿔요", "Exchange a frog between the two left columns", "在左边两列之间交换位置"),
        tr("한 마리만 가로로 뛰면 두 열의 마릿수가 바뀌어요. 위쪽 왼쪽 개구리가 오른쪽으로 뛸 때, 아래 가운데 개구리가 왼쪽으로 뛰면 두 열의 수가 맞아요.", "One horizontal jump alone would change the column counts. The top-left frog can jump right while the bottom-middle frog jumps left to balance the counts.", "只有一只横跳会改变两列的青蛙数。左上青蛙向右跳，同时最下行中间的青蛙向左跳，列数就不变。"),
        [532,73,673,213], [[[563,100],[590,100],[583,94],[590,100],[583,106]],[[596,182],[569,182],[576,176],[569,182],[576,188]]]),
      step(tr("오른쪽 두 열에서도 한 번 맞바꿔요", "Exchange a frog between the two right columns", "在右边两列之间交换位置"),
        tr("위쪽 오른쪽 개구리가 왼쪽으로, 한가운데 개구리가 오른쪽으로 뛰는 방법도 있어요. 같은 두 열에 빈 칸과 개구리가 반대로 놓인 줄을 찾으면 가로는 이 두 가지예요.", "The top-right frog can jump left while the centre frog jumps right. These are the only two horizontal choices with a frog and an empty cell in the opposite order in two rows.", "右上青蛙向左跳，正中间的青蛙向右跳。只有这两种横跳能在同两列之间找到相反排列的蛙和空格。"),
        [532,73,673,213], [[[637,100],[610,100],[617,94],[610,100],[617,106]],[[604,141],[631,141],[624,135],[631,141],[624,147]]]),
      step(tr("위쪽 두 행 사이의 세로 이동을 찾아요", "Look for a vertical exchange in the top two rows", "找出上面两行之间的竖跳"),
        tr("위쪽 두 행에서 오른쪽 위 개구리는 아래로, 가운데 개구리는 위로 뛸 수 있어요. 그러면 두 행의 마릿수에 변화가 없어요.", "In the top two rows the top-right frog can jump down and the centre frog can jump up. The numbers in the rows stay the same.", "在上面两行中，右上青蛙向下跳，正中的青蛙向上跳。两行的青蛙数保持不变。"),
        [532,73,673,213], [[[642,106],[642,132],[636,125],[642,132],[648,125]],[[599,136],[599,111],[593,118],[599,111],[605,118]]]),
      step(tr("아래쪽 두 행 사이에도 한 가지가 있어요", "Find one exchange in the bottom two rows", "下面两行之间也有一种"),
        tr("아래 두 행에서는 오른쪽 아래 개구리가 위로, 가운데 행 왼쪽 개구리가 아래로 뛸 수 있어요. 가로 두 가지와 세로 두 가지를 합하면 네 가지예요.", "In the bottom two rows, the bottom-right frog can jump up and the middle-left frog down. Two horizontal choices and two vertical choices make four.", "在下面两行中，右下青蛙向上跳，中间一行左端的青蛙向下跳。横跳两种、竖跳两种，共四种。"),
        [532,73,673,213], [[[642,178],[642,152],[636,159],[642,152],[648,159]],[[559,147],[559,173],[553,166],[559,173],[565,166]]], ["2 + 2 = 4"])
      ], practice(tr("2행 2열 표의 왼쪽 위와 오른쪽 아래에 개구리가 있어요. 둘 다 처음 비어 있는 이웃 칸으로 동시에 한 번씩 뛰어요. 이동 뒤에도 행마다, 열마다 한 마리씩 있게 하려면 방법이 몇 가지인가요?", "On a 2-by-2 grid frogs start at the top left and bottom right. They both jump once, simultaneously, to initially empty squares sharing an edge. How many moves keep one frog per row and column?", "在2行2列中，青蛙在左上和右下。两只各同时跳到开始时为空的相邻格，相邻指共边。跳后每行每列仍各一只，有几种跳法？"),2,
        tr("둘 다 가로로 뛰거나 둘 다 세로로 뛰면 돼요. 섞어서 뛰면 같은 칸이 목표가 돼요.", "Both can move horizontally or both vertically. A mixed choice sends them to the same square.", "两只都横跳或都竖跳。一个横跳一个竖跳会跳向同一个格。"))),

    lesson(22, "number", "deduce-honey-cells-by-neighbour-count",
      tr("벌집 숫자로 꿀이 든 칸 찾기", "Use each clue to locate the honey", "利用蜂房数字找出有蜂蜜的格子"),
      tr("이웃이 딱 두 칸인 가장 오른쪽 2부터 살펴봐요.", "Start with the rightmost 2, which has exactly two neighbours.", "先看最右边的2，它恰好有两个邻格。"), [
      step(tr("오른쪽 2와 맨 위 3 주변을 표시해요", "Mark the clues at the right and top", "标出右端2和顶端3的邻格"),
        tr("오른쪽 끝 2의 이웃은 두 칸이라 둘 다 꿀이 있어요. 맨 위 3도 이웃이 딱 세 칸이라 모두 꿀이 있어요.", "The far-right 2 has two neighbours, so both contain honey. The top 3 has exactly three neighbours, so all three contain honey.", "最右端2只有两个邻格，所以两格都有蜂蜜。最上方3恰好有三个邻格，也都有蜂蜜。"),
        [72,460,233,546], [rect(145,482,163,498),rect(145,507,164,523),rect(103,482,121,498),rect(124,495,143,512)]),
      step(tr("남은 꿀 두 칸을 찾아요", "Find the final two honey cells", "找出剩下的两格蜂蜜"),
        tr("왼쪽 끝 1은 위쪽 이웃이 이미 표시됐으니 아래쪽 이웃은 비어요. 오른쪽 아래 4의 이웃 네 칸을 모두 표시하면 맨 아래와 맨 오른쪽도 꿀이 있어요. 모두 여섯 칸이에요.", "The leftmost 1 already has its upper neighbour marked, so its lower neighbour is empty. All four neighbours of the lower-right 4 must contain honey, including the bottom and far-right cells. Six cells contain honey.", "最左的1已有上面邻格的蜂蜜，下面邻格为空。右下的4的四个邻格都要有蜂蜜，包括最下和最右两格。共有六格。"),
        [72,460,233,546], [rect(145,482,163,498),rect(145,507,164,523),rect(103,482,121,498),rect(124,495,143,512),rect(124,521,143,537),rect(166,495,183,513)], ["4 + 2 = 6"])
      ], practice(tr("A, B, C, D 네 칸이 왼쪽부터 일렬로 붙어 있어요. 꿀이 있는 이웃 칸의 수는 각각 1, 0, 2, 0이에요. 꿀이 든 칸은 모두 몇 개예요?", "Four cells A, B, C and D are in a row. Their numbers of neighbours containing honey are 1, 0, 2 and 0. How many cells contain honey?", "A、B、C、D四格排成一行，有蜂蜜的相邻格数依次是1、0、2、0。共有几格有蜂蜜？"),2,
        tr("A의 이웃 B에 꿀이 있어요. C의 두 이웃은 B와 D이므로 D에도 있어요. A와 C는 비어서 두 칸이에요.", "A's neighbour B has honey. C's two neighbours, B and D, both have honey. A and C are empty, giving two.", "A唯一的邻格B有蜂蜜。C的两个邻格B、D都有蜂蜜。A、C为空，所以共有两格。"))),

    lesson(23, "counting", "test-the-order-of-cookie-selection",
      tr("쿠키를 가져간 순서 알아내기", "Work out the order of the cookie choices", "推断拿饼干的先后顺序"),
      tr("세 가지 규칙 중 어느 것을 맨 먼저 적용할 수 있는지 세어 보세요.", "Try each rule as the first choice and compare its count.", "把三种规则分别试作第一步，比较拿走的个数。"), [
      step(tr("하트와 흰색부터 가져가는 경우를 살펴봐요", "Test hearts and white cookies first", "先试拿爱心或白色饼干"),
        tr("하트를 맨 먼저 가져가면 11개라 조건과 맞지 않아요. 흰색 일곱 개를 먼저 가져가면 하트는 9개, 큰 쿠키는 4개 남아요. 둘 중 어느 것을 다음에 골라도 조건과 맞지 않아요.", "Taking hearts first would give 11, outside the required counts. Taking the seven white cookies leaves nine hearts; if large cookies are taken next instead, there are four. Neither count fits.", "先拿爱心会有11个，不合3、6、7。先拿走7个白色后还剩9个爱心，若接着拿大的只会拿4个。这两个数也不符合。"),
        [68,803,387,857], [rect(125,816,255,846),rect(324,821,377,850)], ["11", "7, 9", "7, 4"]),
      step(tr("큰 것, 하트, 흰색 순서로 맞춰요", "Take large cookies, hearts, then white", "依次拿大的、爱心和白色"),
        tr("큰 쿠키 일곱 개를 먼저 가져가면 작은 하트 여섯 개와 흰 동그라미 세 개가 남아요. 하트 여섯 개를 먼저 가져간 뒤 흰 동그라미 세 개를 가져가면 조건과 맞아요.", "Taking the seven large cookies leaves six small hearts and three white circles. Taking the six hearts next leaves the three white circles for the final girl.", "先拿走7个大饼干后，剩6个小爱心和3个白圆。接着拿6个爱心，最后只剩3个白圆，符合条件。"),
        [70,800,391,929], [rect(77,816,236,848),rect(240,823,328,847),rect(307,908,362,928)], ["7 → 6 → 3"])
      ], practice(tr("큰 쿠키 8개를 먼저 다 가져갔더니 작은 하트 5개와 작은 원 4개가 남았어요. 다음 사람이 남은 하트를 모두 가져가면 마지막 사람에게 몇 개가 남나요?", "After taking eight large cookies, five small hearts and four small circles remain. If the next person takes all remaining hearts, how many cookies are left for the last person?", "拿走8个大饼干后，还剩5个小爱心和4个小圆。下一人拿走所有剩余的爱心，最后一人还剩几个？"),4,
        tr("작은 하트 다섯 개가 사라지고 작은 원 네 개가 남아요.", "The five small hearts are removed; the four small circles remain.", "拿走五个小爱心后，剩四个小圆。"))),

    lesson(24, "geometry", "minimise-white-pieces-in-a-large-cube",
      tr("큰 정육면체에 필요한 흰 조각", "Minimise the white pieces in a large cube", "求大正方体最少要用几个白色拼块"),
      tr("X가 보이는 작은 정육면체의 면은 흰 조각 네 개로만 만들 수 있어요.", "A small cube showing an X has four white pieces.", "小正方体露出X的面要用四个白色拼块拼成。"), [
      step(tr("X가 보이는 두 정육면체를 찾으세요", "Locate the two cubes that show an X", "找出露出X的两个小正方体"),
        tr("앞면 왼쪽 아래와 윗면 오른쪽 앞에 X가 있어요. 서로 다른 작은 정육면체 두 개에 흰 조각이 각각 네 개 필요해요.", "The lower-left front square and the front-right top square show X marks. They belong to two different small cubes, each needing four white pieces.", "正面左下和顶面右前露出X。这是两个不同的小正方体，各需要四个白色拼块。"),
        [75,259,156,349], [rect(82,316,105,340),[[105,291],[118,279],[139,279],[127,291],[105,291]]], ["2 × 4 = 8"]),
      {
        ...step(tr("나머지에는 흰 조각을 하나씩 써요", "Use one white piece in each remaining cube", "其余小正方体各用一个白块"),
          tr("나머지 여섯 개는 흰 조각과 빨간 조각을 하나씩 맞춰 써요. 보이는 흰 면에는 흰 조각의 네모난 면을 맞춰요. 8개에 6개를 더하면 최소 14개예요.", "Use one white and one red piece in each of the six remaining cubes. Turn the square white face to match the visible white faces. Eight white pieces plus six more gives the minimum, 14.", "其余六个小正方体各用一白一红。让白块的方形面朝向所见的白面。一共8加6，最少14个白块。"),
          [75,259,156,349], [rect(82,316,105,340),[[105,291],[118,279],[139,279],[127,291],[105,291]]], ["8 + 6 = 14"]),
        diagram: {
          viewBox: [0, 0, 264, 34],
          label: tr("작은 정육면체 여덟 개 중 2개에는 흰 조각 4개씩, 6개에는 흰 조각 1개씩 들어가요.", "Two of the eight small cubes use four white pieces each. The other six use one each.", "八个小正方体中，两个各用四块白块，其余六个各用一块。"),
          shapes: [4, 4, 1, 1, 1, 1, 1, 1].flatMap((count, index) => {
            const x = 7 + index * 32;
            const y = 5;
            return [
              ["rect", { x, y, width: 24, height: 24, ...(count === 4 && { class: "blue" }) }],
              ["text", { x: x + 12, y: y + 16, "text-anchor": "middle" }, String(count)]
            ];
          })
        }
      }
      ], practice(tr("작은 정육면체 8개를 만들어요. 3개에는 흰 조각이 4개씩 들어가고 나머지에는 흰 조각을 1개씩 써요. 흰 조각은 모두 몇 개 필요하나요?", "Build eight small cubes. Three use four white pieces each and the rest use one white piece each. How many white pieces are needed?", "用拼块拼八个小正方体。其中三个各用四个白块，其余各用一个白块。共要几个白块？"),17,
        tr("세 개에는 12개, 나머지 다섯 개에는 5개가 들어가므로 합은 17개예요.", "The first three need 12 and the other five need 5. The total is 17.", "前三个用12块，另五个用5块，合计17块。")))
  ];
});
