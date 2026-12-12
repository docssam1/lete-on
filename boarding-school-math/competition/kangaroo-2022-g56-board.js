(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2022Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const pageEnds = Array.from({ length: 30 }, (_, index) => index + 1);
  const answers = "EEBDBCCCADCBEDABDBAEDCDCEDBDBD";
  const questionFrames = [
    [46,247,654,752], [44,247,652,654], [45,254,657,719], [47,244,655,819], [42,252,653,550],
    [50,253,660,670], [45,254,654,734], [43,251,651,710], [48,253,648,601], [49,251,648,781],
    [49,255,647,883], [48,253,650,766], [43,253,645,758], [48,252,651,792], [49,253,651,742],
    [56,252,655,730], [46,251,652,601], [42,252,650,781], [49,253,650,587], [49,252,650,741],
    [49,253,650,781], [48,252,652,737], [48,252,649,803], [44,253,652,734], [43,252,652,666],
    [46,254,650,808], [49,249,650,558], [46,251,653,700], [43,252,654,760], [42,253,650,635]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"geometry","connect-odd-and-even-vertices",tr("홀수 점과 짝수 점을 따로 이어 삼각형 그리기","Join the odd and even points separately","分别连接奇数点与偶数点"),tr("어느 점이 홀수이고 어느 점이 짝수인지 확인해요. 서로 다른 모둠의 점은 잇지 않아요.","Sort the points into odds and evens. Join points only within the same group.","先把点分成奇数与偶数两组，只连接同组的点。"),[
      step(tr("1·3·5와 2·4·6을 따로 이어요","Join 1–3–5 and 2–4–6 separately","分别连接1、3、5与2、4、6"),
        tr("홀수 삼각형의 가로 변은 위쪽 1과 5를 이어요. 짝수 삼각형의 가로 변은 가운데 2와 4를 이어요.","The odd triangle has its horizontal side across the top, joining 1 and 5. The even triangle has its horizontal side in the middle, joining 2 and 4.","奇数三角形的横边在上方，连接1和5。偶数三角形的横边在中间，连接2和4。"),[289,362,403,459],
        [[[328,380],[365,442],[363,380],[328,380]],[[311,411],[383,410],[328,442],[311,411]]]),
      step(tr("아래 꼭짓점의 위치까지 같아야 해요","Match the lower vertices as well","也要核对下方顶点的位置"),
        tr("홀수 삼각형은 오른쪽 아래 3까지, 짝수 삼각형은 왼쪽 아래 6까지 내려와요. 두 가로 변과 아래 꼭짓점이 모두 같은 그림은 E예요.","The odd triangle reaches point 3 at the lower right. The even triangle reaches 6 at the lower left. Only E has both horizontal sides and both lower vertices in place.","奇数三角形伸到右下的3，偶数三角形伸到左下的6。只有E的两条横边与两个下方顶点都对应。"),[531,632,647,745],
        [line(568,657,611,657),line(546,694,632,694),rect(563,726,573,736),rect(606,726,616,736)])
    ],practice(tr("1부터 8까지 번호를 붙인 점이 있어요. 홀수 점을 순서대로 이어 처음 점으로 돌아오면 변이 몇 개인 도형이 되나요?","Points are numbered 1 to 8. Join only the odd points in order and return to the first point. How many sides do you draw?","有编号1至8的点。按次序连起所有奇数点，再接回起点，共画几条边？"),4,tr("1→3→5→7→1로 이으면 변 네 개를 그려요.","Joining 1→3→5→7→1 draws four sides.","依次连1→3→5→7→1，共四条边。"))),
    lesson(2,"geometry","trace-anticlockwise-turns-around-buoys",tr("이동 방향을 따라 반시계 방향 찾기","Follow the path to identify anticlockwise turns","沿路线找逆时针转向"),tr("출발 화살표부터 길을 따라가요. 부표의 맨 위에서 오른쪽으로 가면 시계 방향, 왼쪽으로 가면 반시계 방향이에요.","Follow the starting arrow. Across the top of a buoy, moving right is clockwise and moving left is anticlockwise.","从起点箭头沿线走。在浮标上方向右走是顺时针，向左走是逆时针。"),[
      step(tr("1번 부표의 위쪽에서는 왼쪽으로 가요","Above buoy 1 the boat moves left","经过1号浮标上方时向左走"),
        tr("처음에는 1번 부표 아래를 오른쪽으로 지나가요. 오른쪽을 돌아 위쪽에서는 왼쪽으로 가므로 반시계 방향이에요.","The boat first moves right below buoy 1. It turns up around the right side, then moves left across the top, so it is going anticlockwise.","小船先从1号浮标下方向右走，再绕过右侧向上，最后沿上方向左走，因此是逆时针。"),[269,316,431,429],
        [[[280,357],[390,357],[404,354],[411,343],[408,331],[398,326],[387,328],[381,336]],[[393,329],[387,328],[391,324]]]),
      step(tr("3번도 반시계 방향이에요","Buoy 3 is anticlockwise too","3号浮标也是逆时针绕行"),
        tr("길을 더 따라가면 3번 부표 위쪽에서도 왼쪽으로 돌아요. 2번·4번·5번에서는 위쪽에서 오른쪽으로 돌아요. 따라서 1번과 3번이에요.","Farther along the path, the boat also moves left above buoy 3. At buoys 2, 4 and 5 it moves right across the top. The anticlockwise buoys are 1 and 3.","继续沿线走，经过3号浮标上方时也向左。经过2、4、5号浮标上方时向右。因此选1号和3号。"),[267,316,448,441],
        [[[405,351],[411,342],[408,332],[399,326],[389,328]],[[359,357],[364,345],[362,335],[356,328],[345,326],[336,332]]],["1, 3"])
    ],practice(tr("동쪽을 보고 서 있어요. 제자리에서 시계 방향으로 직각만큼 두 번 돌면 어느 쪽을 보나요? 동쪽은 1, 남쪽은 2, 서쪽은 3, 북쪽은 4예요.","You face east. Turn clockwise by a right angle twice. Which way do you face? Enter 1 for east, 2 for south, 3 for west or 4 for north.","你面向东方。原地顺时针转两个直角后面向哪方？东填1，南填2，西填3，北填4。"),3,tr("동쪽에서 한 번 돌면 남쪽, 한 번 더 돌면 서쪽이에요.","The first turn faces south. The second faces west.","第一次转到南方，第二次转到西方。"))),
    lesson(3,"geometry","trace-reflections-one-mirror-at-a-time",tr("거울을 하나씩 따라 빛이 나오는 곳 찾기","Trace one reflection at a time to find the exit","逐面追踪反射光线，找出出口"),tr("서로 다른 방향에서 같은 거울을 다시 만날 수 있어요. 거울에 들어가는 방향을 먼저 확인해요.","The beam may meet the same mirror from different directions. Check its incoming direction each time.","光线可能从不同方向再次遇到同一面镜子。每次先看光线从哪边射入。"),[
      step(tr("왼쪽 위를 돌아 아래쪽으로 가요","The beam loops at the upper left, then goes down","光线绕过左上后向下走"),
        tr("들어온 빛은 위, 오른쪽, 아래, 왼쪽으로 꺾여 처음 거울에 돌아와요. 이제는 오른쪽에서 들어와 아래로 꺾여요.","The beam turns up, right, down and left to return to its first mirror. It now approaches from the right and turns down.","光线依次向上、向右、向下、向左，回到第一面镜子。这次是从右面射入，转向下方。"),[325,345,435,470],
        [[[331,411],[372,411],[372,370],[413,370],[413,411],[372,411],[372,452]]]),
      step(tr("오른쪽 위를 돌아 B로 나가요","The beam loops on the right and exits at B","光线绕过右侧，从B射出"),
        tr("왼쪽 아래에서 둘째 열로 들어간 빛은 오른쪽 위까지 돌아와요. 마지막에는 아래 줄에서 왼쪽으로 가다가 둘째 열 거울에서 아래로 꺾여 B로 나가요.","From the lower left, the beam passes through column two and loops around the upper right. Along the bottom row, the mirror in column two turns it down through B.","从左下方进入第二列后，光线绕过右上方。最后沿最下一行向左，到第二列的镜子时转向下方，从B射出。"),[342,344,531,504],
        [[[372,452],[413,452],[413,411],[455,411],[455,370],[496,370],[496,411],[455,411],[455,452],[413,452],[413,481]]])
    ],practice(tr("한 거울에서 오른쪽으로 진행하던 빛이 위쪽으로 반사됐어요. 같은 거울에 아래쪽에서 위로 진행하는 빛이 닿으면 어느 쪽으로 반사되나요? 왼쪽은 1, 오른쪽은 2예요.","A mirror turns a rightward beam upward. If a beam now reaches it travelling upward from below, which way does it leave? Enter 1 for left or 2 for right.","一面镜子把向右行进的光线反射向上。若光线从下方向上射入，会向哪边反射？向左填1，向右填2。"),2,tr("오른쪽으로 가던 빛을 위로 돌리는 거울은 아래에서 위로 오는 빛을 오른쪽으로 돌려요.","The slash-shaped mirror turns a rightward beam up and an upward beam right.","斜线形的镜子把向右的光反射向上，也把向上的光反射向右。"))),
    lesson(4,"number","compose-number-glyphs-by-place-value",tr("십의 자리와 일의 자리 기호 합치기","Combine the tens and ones glyphs","把十位与个位的符号合在一起"),tr("45는 40과 5로 나뉘어요. 두 수의 기호에서 세로획을 겹쳐요.","Split 45 into 40 and 5. Put the two glyphs on the same vertical stem.","把45分成40和5。把两个符号的竖笔画重叠。"),[
      step(tr("왼쪽에는 40, 오른쪽에는 5의 획이 와요","Read 40 on the left and 5 on the right","左边读40，右边读5"),
        tr("40의 기호는 세로획의 위쪽에서 짧은 획이 왼쪽으로 뻗어요. 5의 기호는 세로획 위쪽 오른편에 작은 삼각형 모양이 생겨요.","The glyph for 40 extends diagonally left from the upper part of the stem. For 5, a small triangle sits at the upper right of the stem.","40的符号有一笔从竖画上方向左斜出。5的符号在竖画右上方有一个小三角形。"),[293,364,371,517],
        [rect(298,451,319,510),rect(344,380,369,442)],["45 = 40 + 5"]),
      step(tr("세로획 하나에 두 부분을 붙여요","Put both parts on one stem","两部分都接到同一条竖画上"),
        tr("하나의 세로획에 왼쪽 위의 빗금과 오른쪽 위의 삼각형이 함께 있는 보기가 D예요.","D has one stem with the diagonal at the upper left and the triangle at the upper right.","D只有一条竖画，左上有斜线，右上有三角形。"),[416,728,526,815],
        [line(456,746,471,761),[[473,746],[489,746],[473,761]]])
    ],practice(tr("두 자리 수를 만드는 기호가 있어요. 왼쪽의 짧은 획은 60, 오른쪽의 짧은 획은 2를 뜻해요. 한 세로획에 두 짧은 획이 모두 붙으면 어떤 수인가요?","In a number code, a short mark on the left means 60 and one on the right means 2. What number do both marks make on a single stem?","一种数字符号中，左短画表示60，右短画表示2。两短画接到同一条竖画时表示几？"),62,tr("왼쪽이 60, 오른쪽이 2이므로 60＋2＝62예요.","The left gives 60 and the right gives 2, for 62.","左边表示60，右边表示2，60＋2＝62。"))),
lesson(5,"number","find-minimum-packages-for-an-exact-sum",tr("정해진 개수를 맞추는 최소 상자 수","Use the fewest packs to make an exact total","用最少的盒数凑出指定总数"),tr("가장 큰 묶음은 25개예요. 네 상자 중 하나를 작은 상자로 바꾸면 최대 몇 개인가요?","The largest pack contains 25. If one of four large packs is replaced with a smaller pack, what is the greatest total?","最大的包装每盒装25颗。四大盒中换一盒较小的，最多有几颗？"),[
      step(tr("네 상자로는 95개를 맞출 수 없어요","Four packs cannot make 95","四盒凑不出95颗"),
        tr("세 상자로는 많아도 75개예요. 25개짜리 네 상자는 100개이고, 그중 하나라도 작은 상자로 바꾸면 최대 85개예요.","Three packs give at most 75. Four packs of 25 give 100. If any of the four packs is smaller, the total is at most 85.","三盒最多75颗。四盒都装25颗时共有100颗。只要有一盒较小，总数最多85颗。"),[60,354,644,404],
        [line(365,379,473,379)],["4 × 25 = 100","3 × 25 + 10 = 85"]),
      step(tr("25개짜리 세 상자와 10개짜리 두 상자를 골라요","Use three packs of 25 and two of 10","用三盒25颗与两盒10颗"),
        tr("25개짜리 세 상자로 75개를 만들어요. 남은 20개는 10개짜리 두 상자로 맞춰요. 네 상자 이하로는 불가능하므로 다섯 상자가 최소예요.","Three large packs make 75. The two packs of 10 give the remaining 20. Four packs or fewer cannot work, so five is the minimum.","三大盒共75颗。再用两盒10颗凑出剩下的20颗。四盒及以下都不行，所以最少要五盒。"),[64,450,645,553],
        [rect(184,453,289,546)],["3 × 25 + 2 × 10 = 95"])
    ],practice(tr("상자에는 구슬이 5개, 10개, 20개씩 들어 있어요. 정확히 55개가 필요하다면 최소 몇 상자를 사야 하나요?","Packs contain 5, 10 or 20 beads. What is the fewest packs needed to get exactly 55 beads?","每盒装5、10或20颗珠子。要正好55颗，最少买几盒？"),4,tr("세 큰 상자는 60개이고, 하나라도 작은 상자면 많아도 50개예요. 20＋20＋10＋5로 네 상자면 돼요.","Three large packs make 60; with a smaller pack, three give at most 50. Use four packs: 20＋20＋10＋5.","三大盒共60颗，若其中一盒换小盒则最多50颗。可用四盒：20＋20＋10＋5。"))),
    lesson(6,"geometry","rotate-shading-to-match-the-unshaded-region",tr("90도 돌려 색칠한 넓이와 남은 넓이 비교하기","Rotate by 90° to match shaded and unshaded areas","旋转90°，比较阴影与空白面积"),tr("정사각형의 중심을 기준으로 그림을 직각만큼 돌리면 대각선과 원의 위치가 어떻게 되나요?","Rotate the figure by a right angle about the square's centre. Where do the diagonals and circle go?","以正方形中心为转轴转一个直角。对角线与圆会移到哪里？"),[
      step(tr("대각선으로 나눈 네 부분이 서로 포개져요","The four diagonal sections rotate onto one another","对角线分成的四部分可以旋转重合"),
        tr("정사각형의 두 대각선은 중심에서 만나요. 그 점을 중심으로 90° 돌리면 위쪽 삼각형이 옆 삼각형과 겹치고, 원의 테두리도 그대로 겹쳐요.","The square's diagonals meet at the centre. A 90° turn sends the top triangle onto a side triangle and leaves the circle in the same position.","正方形的对角线相交于中心。绕中心转90°，上方的三角形与侧边的三角形重合，圆的位置也不变。"),[250,306,448,471],
        [line(284,326,415,458),line(415,326,284,458),[[350,355],[364,359],[375,370],[380,383]]]),
      step(tr("색칠한 부분이 색칠하지 않은 부분과 겹쳐요","Each shaded part matches an unshaded part","每块阴影都与一块空白重合"),
        tr("원 안의 양옆과 원 밖의 위아래를 90° 돌리면 색칠하지 않은 부분과 겹쳐요. 그러므로 색칠한 넓이는 정사각형 100 cm²의 절반인 50 cm²예요.","A quarter-turn moves the shaded parts inside and outside the circle onto the unshaded parts. The shaded area is half the square's 100 square centimetres, or 50 square centimetres.","转90°后，圆内与圆外的阴影都与对应空白重合。因此阴影面积是正方形面积100平方厘米的一半，即50平方厘米。"),[248,301,450,472],
        [[[324,391],[326,378],[335,369],[348,364]],[[386,331],[403,341],[410,346]]],["10 × 10 ÷ 2 = 50"])
    ],practice(tr("한 변이 8 cm인 정사각형을 두 대각선으로 나눴어요. 서로 마주 보는 두 삼각형을 칠하면 넓이는 몇 cm²인가요?","A square of side 8 cm is split by both diagonals. Two opposite triangles are shaded. What is their total area in square centimetres?","边长8厘米的正方形沿两条对角线分开。给相对的两个三角形涂色，阴影面积是多少平方厘米？"),32,tr("넓이가 같은 네 삼각형 중 두 개라서 64÷2＝32 cm²예요.","Two of four equal triangles have area 64÷2＝32 square centimetres.","四个三角形面积相同，涂了其中两个，所以面积是64÷2＝32平方厘米。"))),
    lesson(7,"geometry","trace-blocking-vehicles-backwards-from-the-exit",tr("출구에서부터 길을 막은 차를 거꾸로 찾기","Work backwards to find every blocking vehicle","从出口倒推，找出所有挡路的车辆"),tr("검은 차 앞을 막은 세로 차량은 위와 아래 중 어디로 움직여야 할까요?","The vertical vehicle blocks the black car. Does it have room to clear the row by moving up or down?","竖着的车挡住黑车。它要往上还是往下移动才能让开这一行？"),[
      step(tr("가운데 차량을 아래로 보내려면 맨 아래 칸을 비워야 해요","The bottom row must clear before the middle van can go down","中间的车要下移，得先腾出最下一行"),
        tr("가운데 차량을 위로 한 칸 옮겨도 검은 차의 줄을 막아요. 아래로 두 칸 내려야 하는데 맨 아래의 긴 차가 그 칸을 차지하고 있어요.","Even at the top, the middle van still covers the black car's row. It needs to move two squares down, but the long vehicle at the bottom blocks that move.","中间的车移到最上方仍挡住黑车所在的行。它须往下移两格，但最下面的长车占着它要到的格子。"),[266,348,496,527],
        [line(351,424,488,424),[[370,437],[370,492]],[[364,484],[370,492],[376,484]]]),
      step(tr("왼쪽 두 차부터 옮겨 긴 차가 갈 자리를 만들어요","Move the two left vehicles first to make room","先移左边的两辆车，给长车腾地方"),
        tr("왼쪽 위 차, 왼쪽 아래 차를 차례로 한 칸 올려요. 맨 아래 긴 차를 왼쪽으로 두 칸 옮긴 뒤 가운데 차량을 아래로 내려요. 이 네 차를 옮기면 검은 차는 나갈 수 있어요.","Move both left vehicles up one square, top one first. Slide the bottom vehicle two squares left, then move the middle van down. Those four moves let the black car exit.","左上与左下的车先后各上移一格。底部长车向左两格，再把中间的车往下移。移开这四辆车后，黑车就能出去。"),[265,347,496,527],
        [[[290,405],[290,377],[284,386]],[[290,487],[290,460],[284,469]],[[377,503],[324,503],[333,497]],[[371,439],[371,488],[377,479]]],
        [],[[301,378,"1"],[301,466,"2"],[322,494,"3"],[385,489,"4"]])
    ],practice(tr("차 A를 꺼내려면 B를 먼저 옮겨야 해요. B를 옮기려면 C를, C를 옮기려면 D를 먼저 옮겨야 해요. A를 제외하고 최소 몇 대를 옮겨야 하나요?","Car B must move before A can get out. Car C must move before B, and D before C. What is the fewest cars to move apart from A?","要让A车出去，先要移B车。移B车前要移C车，移C车前要移D车。除了A车，最少要移几辆？"),3,tr("D, C, B의 순서로 세 대를 옮겨요.","Move three cars in this order: D, C, B.","依次移D、C、B，共三辆。"))),
    lesson(8,"number","check-parity-after-equal-increments",tr("조각 수가 늘어나는 규칙으로 가능한 수 찾기","Use the change in piece count to test a number","根据块数的变化判断能否得到某个数"),tr("한 조각이 없어지고 세 조각이 생기면 전체는 몇 개 늘어나나요?","One piece is replaced with three. How much does the total increase?","拿掉一段，换成三段，总数增加多少？"),[
      step(tr("한 번 자를 때마다 조각 두 개가 늘어요","Each cut increases the count by two","每切一次，总数增加两段"),
        tr("자르기 전의 한 조각 대신 세 조각이 생겨요. 다른 조각은 그대로라서 전체 개수는 3−1＝2만큼 늘어요.","Three pieces take the place of one. The other pieces stay as they were, so the total rises by 3−1＝2.","原来一段被三段替代。其他段数不变，所以总数增加3−1＝2段。"),[187,359,528,502],
        [line(201,374,509,374),rect(302,428,405,449)],["3 − 1 = 2"]),
      step(tr("한 개부터 시작해서 계속 홀수예요","Starting at one, the total stays odd","从一段开始，总数一直是奇数"),
        tr("조각 수는 1, 3, 5, 7처럼 홀수만 돼요. 짝수인 20개는 만들 수 없어요.","The totals are 1, 3, 5, 7 and so on, all odd. The even total 20 is impossible.","段数依次为1、3、5、7等，都是奇数。20是偶数，无法得到。"),[64,606,646,710],
        [rect(305,613,402,701)],["1, 3, 5, 7, …"])
    ],practice(tr("종이 띠 두 개가 있어요. 한 번 자를 때마다 고른 띠 하나가 세 조각으로 나뉘어요. 다섯 번 자른 뒤에는 모두 몇 조각인가요?","Start with two strips of paper. Each cut replaces one strip with three pieces. How many pieces are there after five cuts?","开始有两条纸带。每切一次，把选中的一条变成三段。切五次后共有几段？"),12,tr("한 번에 두 조각씩 늘어나므로 2＋5×2＝12개예요.","Each cut adds two pieces, so 2＋5×2＝12.","每次增加两段，所以2＋5×2＝12段。"))),
lesson(9,"number","compare-card-order-by-the-first-different-digit",tr("맨 앞자리부터 비교해 가장 작은 수 만들기","Compare the first differing digit to make the smallest number","比较最先不同的数位，组成最小的数"),tr("카드에 적힌 수의 크기대로 놓으면 될까요? 51과 5를 두 가지 순서로 이어 붙여 봐요.","Try joining the cards 51 and 5 in both orders. Which order puts the smaller digit first at the first difference?","把51和5两张卡按两种顺序连起来。在哪个顺序中，最先不同的那一位较小？"),[
      step(tr("카드를 붙여 만든 수의 자릿값을 비교해요","Compare the digits after joining the cards","比较拼接后的各位数字"),
        tr("맨 앞은 1로 시작하는 113, 그다음은 4예요. 51과 5는 515와 551을 비교해요. 515가 작으므로 51이 먼저예요.","Start with 113, the only card beginning with 1, then use 4. Compare 515 against 551. Since 515 is smaller, 51 goes before 5.","先放唯一以1开头的113，再放4。将51与5拼成515或551，515较小，所以51在5前面。"),[154,332,552,395],
        [rect(273,343,329,383),rect(166,343,197,383),rect(393,343,437,383),rect(453,343,484,383)],["515 < 551"]),
      step(tr("67, 69, 9를 이어 놓으면 끝 세 자리는 699예요","The cards 67, 69 and 9 give a final 699","末尾依次放67、69、9，最后三位为699"),
        tr("남은 카드 중에는 67이 69보다 먼저 오고, 9는 마지막이에요. 가장 작은 수에서 끝의 세 자리 숫자는 699예요.","Of the remaining cards, 67 comes before 69, and 9 goes last. The smallest number ends in 699.","剩下的卡中，67排在69前，9放最后。组成的最小数末三位为699。"),[154,332,554,401],
        [rect(499,343,543,385),rect(214,343,259,385),rect(345,343,378,385)],["113, 4, 51, 5, 67, 69, 9","699"])
    ],practice(tr("카드 4, 43, 52를 모두 이어 붙여 만들 수 있는 가장 작은 다섯 자리 수는 얼마인가요?","Join the cards 4, 43 and 52 to make the smallest possible five-digit number. What is it?","把4、43、52三张卡连起来组成最小的五位数。这个数是多少？"),43452,tr("434와 443을 비교하면 434가 작으므로 43 뒤에 4를 놓고 마지막에 52를 놓아요.","434 is smaller than 443, so use 43, then 4, then 52.","434小于443，所以依次放43、4、52。"))),
    lesson(10,"geometry","relate-fraction-of-a-turn-to-equal-spaces",tr("한 바퀴를 똑같이 나누어 회전한 양 나타내기","Use equally spaced positions to measure a turn","用等距的位置表示转动的圈数"),tr("관람차에는 같은 간격으로 칸이 몇 개 있나요? 꼭대기 검은 칸 바로 옆의 색은 무엇인가요?","How many equally spaced pods are there? What colour is next to the black pod at the top?","摩天轮上有几个等距的座舱？最高的黑色座舱旁边是什么颜色？"),[
      step(tr("한 바퀴는 같은 간격 열두 칸이에요","A full turn is twelve equal steps","一整圈是十二个等距的步长"),
        tr("중심에서 뻗은 선을 세면 간격이 같은 자리가 열두 개예요. 옆자리까지 움직이면 한 바퀴를 열둘로 나눈 것 중 한 칸만큼 돌아요.","Count twelve equally spaced positions around the centre. Moving to the next position covers one of twelve equal parts of a full turn.","绕中心数出十二个等距的位置。转到相邻一个位置，就是把一整圈平均分十二份后的一份。"),[253,328,462,561],
        [line(360,425,360,356),line(360,425,401,369),line(360,425,430,398)],["1/12"]),
      step(tr("한 칸 돌아가면 흰 칸이 꼭대기에 와요","One step brings a white pod to the top","转一格，白色座舱就到最高处"),
        tr("꼭대기 검은 칸의 옆에는 흰 칸이 있어요. 한 칸 돌리면 흰 칸이 꼭대기에 와요. 보기의 다른 회전량에서는 짝수 칸을 돌아 검은 칸이 와요.","A white pod sits next to the black one at the top. Turn one step to bring it up. Every other option moves an even number of steps and puts a black pod at the top.","最高的黑舱旁边是白舱。转一格白舱就到顶。其他选项都转了偶数格，到顶的仍是黑舱。"),[270,329,446,441],
        [rect(384,350,415,385),[[401,352],[385,339],[367,339]],[[373,334],[367,339],[375,345]]],["1/12"])
    ],practice(tr("관람차에 같은 간격으로 칸이 10개 있어요. 꼭대기에서 두 칸 떨어진 칸을 꼭대기로 옮기려면 한 바퀴의 몇 분의 1만큼 돌려야 하나요? 분모를 쓰세요.","A wheel has ten equally spaced pods. Turning two positions moves a pod to the top. Write the denominator of the fraction of a turn in simplest form.","摩天轮有十个等距座舱。转两格使一座舱到顶。写出这次转动占一整圈的最简分数的分母。"),5,tr("열 칸 중 두 칸이므로 2/10＝1/5바퀴예요. 분모는 5예요.","Two of ten steps are 2/10＝1/5 of a turn. The denominator is 5.","十格中的两格是2/10＝1/5圈，分母是5。"))),
    lesson(11,"counting","preserve-relative-order-at-a-fork",tr("길이 갈라져도 앞뒤 순서는 그대로예요","The order within each branch stays the same","分路后，每条路上的先后顺序不变"),tr("맨 마지막 코끼리가 어느 길로 가든 그 길에서 몇 번째로 지나갈까요?","Whichever way the last elephant turns, where will it be in that line?","最后一头大象无论走哪条路，在那条路的队伍中排在哪里？"),[
      step(tr("작은 코끼리가 맨 마지막에 있어요","A small elephant is last","最后面是一头小象"),
        tr("코끼리들은 오른쪽 갈림길로 가요. 원래 줄의 맨 뒤 왼쪽에는 작은 코끼리가 있어요. 이 코끼리는 어느 쪽으로 가든 그 줄의 맨 뒤가 돼요.","The elephants walk toward the fork on the right. The rearmost elephant, at the left, is small. Whichever branch it takes, it must be last there.","大象向右走到岔路口。最左边的最后一头是小象。无论它走哪一边，在那一队都在最后。"),[93,355,610,452],
        [rect(102,380,140,417),line(477,419,520,419)]),
      step(tr("C는 두 줄 모두 큰 코끼리로 끝나요","Both lines in C end with big elephants","C的两条队伍最后都是大象"),
        tr("C에서 두 줄의 맨 뒤를 보면 둘 다 큰 코끼리예요. 맨 뒤 작은 코끼리가 들어갈 수 있는 줄이 없어서 C는 불가능해요.","Look at the back, at the left, of both lines in C. Both end with a big elephant, so there is no place for the last small one. C cannot occur.","看C中两队左侧的队尾，都是大象。原来排最后的小象无法在任何一队的最后，所以C不可能。"),[66,696,337,790],
        [rect(191,705,222,743),rect(191,740,222,778)])
    ],practice(tr("빨강 R, 파랑 B, 초록 G 순으로 서 있어요. 갈림길에서 순서를 바꾸거나 앞지르지 않아요. R과 G가 같은 길로 가면 둘 중 뒤에 오는 것은 무엇인가요? R은 1, G는 2예요.","R, B and G walk in that order. They do not overtake on either branch. If R and G take the same branch, which one is behind? Enter 1 for R or 2 for G.","R、B、G依次前进，分路后也不超越。如果R与G走同一条路，谁在后面？R填1，G填2。"),2,tr("G가 원래 R보다 뒤에 있으므로 같은 길에서도 G가 뒤에 와요.","G was behind R to begin with and stays behind on the same branch.","G原来就在R后面，走同一条路时仍在后面。"))),
    lesson(12,"number","cancel-opposite-operation-arrows",tr("서로 되돌리는 화살표를 짝지어 계산하기","Pair arrows whose operations undo one another","把运算互相抵消的箭头配对"),tr("위로 가면 4로 나누고 아래로 가면 4를 곱해요. 위와 아래 화살표의 수를 세어 봐요.","Up divides by 4 and down multiplies by 4. Count the up and down arrows.","向上是除以4，向下是乘4。数一数向上与向下的箭头。"),[
      step(tr("위 세 번과 아래 세 번은 서로 상쇄돼요","Three up and three down arrows cancel","向上三次与向下三次互相抵消"),
        tr("위쪽 화살표는 ÷4, 아래쪽은 ×4예요. 각각 세 개씩이므로 세 쌍을 만들면 결과가 바뀌지 않아요.","Up means ÷4 and down means ×4. There are three of each, so the three pairs leave the value unchanged.","向上表示÷4，向下表示×4，各有三支箭头。三对相互抵消，结果不变。"),[376,349,535,521],
        [line(475,387,475,416),line(518,430,518,459),line(475,470,475,502),line(432,418,432,389),line(388,460,388,432),line(432,504,432,476)]),
      step(tr("왼쪽 화살표 하나가 남아 2로 나눠요","One left arrow remains, dividing by two","剩下一支向左的箭头，再除以2"),
        tr("오른쪽 화살표는 두 개라 ×2가 두 번, 왼쪽 화살표는 세 개라 ÷2가 세 번이에요. 두 쌍을 지우면 ÷2만 남아 12를 나눈 몫은 6이에요.","Two right arrows multiply by 2 and three left arrows divide by 2. Two pairs cancel. The remaining ÷2 changes 12 to 6.","两支向右箭头各乘2，三支向左箭头各除以2。两对抵消后还剩除以2，12÷2＝6。"),[376,350,535,521],
        [line(481,425,507,425),line(395,424,424,424),line(511,468,484,468),line(427,467,399,467),line(469,510,442,510)],["12 ÷ 2 = 6"])
    ],practice(tr("20에서 시작해 5로 나누고, 3을 곱하고, 5를 곱해요. 마지막 수는 얼마인가요?","Starting with 20, divide by 5, multiply by 3, and multiply by 5. What is the final number?","从20开始，先除以5，再乘3，然后乘5。结果是多少？"),60,tr("5로 나누고 5를 곱하는 것은 서로 상쇄돼요. 20에 3을 곱한 60이에요.","Dividing and multiplying by 5 cancel. Multiply 20 by 3 to get 60.","除以5与乘5相互抵消。20乘3等于60。"))),
lesson(13,"geometry","subtract-cube-endpoints-with-one-covered-face",tr("맞닿은 면을 세어 네 면이 칠해진 쌓기나무 구하기","Count neighbours to find cubes with four painted faces","数相邻面，找出四面涂色的小正方体"),tr("작은 정육면체의 면은 여섯 개예요. 옆 정육면체와 맞닿은 면에는 칠할 수 없어요.","Each unit cube has six faces. A face touching another cube cannot be painted.","每个小正方体有六个面。与另一个小正方体相贴的面涂不到。"),[
      step(tr("이웃과 두 면이 맞닿으면 네 면이 칠해져요","Two neighbours leave four faces exposed","相贴两面，露出四面"),
        tr("숫자 0은 쌓기나무가 끊김 없이 이어진 고리예요. 꺾이는 곳에서도 이웃 두 개와 닿아요. 그래서 0의 모든 쌓기나무에는 네 면이 칠해져요.","The 0 forms a closed loop. Even at the corners, each cube touches two neighbours, so every cube in the 0 has four faces painted.","数字0是连成一圈的。转角处每个小正方体也有两个相邻小正方体，所以0里的每块都涂到四面。"),[232,333,357,531],
        [rect(242,353,337,521),rect(264,377,315,497)],["6 − 2 = 4"]),
      step(tr("2의 양끝에 있는 쌓기나무 여섯 개를 빼요","Exclude the six ends of the three 2s","去掉三个2的六个端点"),
        tr("각 2는 한 줄로 이어져 양끝의 쌓기나무만 이웃이 하나예요. 나머지는 이웃이 두 개예요. 세 개의 2에서 양끝 여섯 개를 빼면 66−6＝60개예요.","Each 2 is one chain. Only its two ends touch just one other cube. Exclude the two ends of each of the three 2s, leaving 66−6＝60.","每个2都是一条链，只有两个端点各贴着一块。三个2共有六个端点，余下66−6＝60块。"),[110,336,592,530],
        [rect(122,352,146,378),rect(193,496,218,522),rect(361,352,386,378),rect(433,496,458,522),rect(482,352,507,378),rect(553,496,579,522)],["66 − 3 × 2 = 60"])
    ],practice(tr("작은 정육면체 여덟 개를 틈 없이 일렬로 붙이고 겉면을 모두 칠해요. 네 면만 칠해진 작은 정육면체는 몇 개인가요?","Eight unit cubes form a straight chain. Paint the whole outside. How many cubes have exactly four faces painted?","八个小正方体连成一直排。给整个外表涂色，恰有四面涂色的有几块？"),6,tr("양끝은 한 면씩 가려져 다섯 면이 칠해져요. 그 사이 여섯 개는 두 면이 가려져 네 면만 칠해져요.","Each end has five faces painted. The six cubes between the ends each have four faces painted.","两端各有五面涂色。中间六块各有两面相贴，所以各涂到四面。"))),
    lesson(14,"geometry","keep-volume-fixed-when-changing-the-base",tr("밑넓이가 바뀌어도 물의 부피는 같아요","The water volume stays fixed as the base changes","底面积改变，水的体积不变"),tr("그림 왼쪽의 물 깊이는 지문대로 25 cm예요. 물통을 세우기 전후의 밑면 넓이를 비교해요.","Use the 25 cm depth given in the question text. Compare the base areas before and after turning the tank.","以题干的25厘米为原水深。比较水箱转动前后的底面积。"),[
      step(tr("밑면이 8 m²에서 2 m²로 줄어요","The base changes from 8 to 2 square metres","底面积从8平方米变成2平方米"),
        tr("눕힌 물통의 밑면은 4 m×2 m, 세운 물통의 밑면은 1 m×2 m예요. 밑면 넓이가 처음의 4분의 1이 돼요.","The tank first has a 4 m by 2 m base, then a 1 m by 2 m base. The new base has one quarter of the old area.","横放时底面是4米乘2米，竖起后是1米乘2米。新的底面积是原来的四分之一。"),[130,429,560,543],
        [[[172,503],[344,503],[379,479]],[[472,515],[508,515],[537,495]]],["4 × 2 = 8","1 × 2 = 2"]),
      step(tr("깊이는 네 배가 되어 1 m예요","The depth quadruples to one metre","水深变成四倍，即1米"),
        tr("물의 양은 그대로예요. 밑면 넓이가 4분의 1이므로 깊이는 네 배가 되어 25×4＝100 cm, 즉 1 m예요.","The volume of water is unchanged. With one quarter of the base area, the depth is four times as great: 25×4＝100 cm, or 1 m.","水量不变。底面积变为四分之一，水深就变为四倍。25×4＝100厘米，也就是1米。"),[458,353,582,541],
        [[[463,482],[463,518]],[[458,487],[463,482],[468,487]],[[458,513],[463,518],[468,513]]],["25 × 4 = 100"])
    ],practice(tr("물통을 돌려 밑면 넓이가 12 dm²에서 4 dm²로 바뀌었어요. 물의 양이 같고 처음 깊이가 7 cm라면 새 물 깊이는 몇 cm인가요?","Turn a tank so its base area changes from 12 to 4 square decimetres. Its water was 7 cm deep. With the same volume, how deep is it now in centimetres?","水箱转动后，底面积从12平方分米变成4平方分米。原先水深7厘米，水量不变，新的水深是多少厘米？"),21,tr("밑넓이가 3분의 1로 줄어 깊이는 세 배가 되므로 7×3＝21 cm예요.","One third of the base area means three times the depth, so 7×3＝21 cm.","底面积变为三分之一，水深变为三倍，因此7×3＝21厘米。"))),
    lesson(15,"geometry","reflect-a-transparent-pattern-across-two-folds",tr("접는 선을 기준으로 무늬 옮기기","Reflect the drawings across the two folds","沿两条折线分别把图案对称移过去"),tr("종이를 접으면 무늬의 꼭짓점은 접는 선에서 처음과 같은 거리만큼 반대쪽으로 옮겨져요.","After a fold, each vertex moves the same distance to the other side of the crease.","折叠后，图案的各顶点移到折痕另一边，离折痕的距离不变。"),[
      step(tr("오른쪽 위 무늬를 가로 접는 선 아래로 옮겨요","Fold the upper-right drawing below the horizontal crease","把右上图案沿横折线折到下方"),
        tr("오른쪽 위의 삼각형이 가로 접는 선을 기준으로 뒤집혀요. 색칠한 작은 삼각형은 오른쪽 아래 칸 안에서도 왼쪽 아래에 놓여요.","Reflect the upper-right triangle over the horizontal crease. Its shaded triangle lands at the bottom left within the lower-right square.","右上三角形关于横折线翻到下方。小阴影三角形落在右下方格内部的左下角。"),[281,312,467,499],
        [line(281,404,453,404),[[368,479],[368,441],[406,441],[368,479]]]),
      step(tr("왼쪽 아래 무늬도 접어 오른쪽 아래로 옮겨요","Fold the lower-left drawing into the lower-right square","把左下图案也折到右下方"),
        tr("세로 접는 선을 기준으로 왼쪽 무늬를 뒤집으면 두 대각선이 포개져요. 이번 색칠은 오른쪽 아래에 놓여요. 작은 삼각형 두 개가 아래쪽에서 서로 다른 칸에 놓인 보기는 A예요.","Reflect the lower-left drawing over the vertical crease. The diagonals coincide. This shading lands at the lower right. A shows the two shaded triangles in separate squares along the bottom.","把左下图案沿竖折线对折，两条对角线就重合。这次阴影落在右下角。A的两个小阴影三角形分别在下方两个小方格内。"),[280,313,465,498],
        [line(368,325,368,477),[[368,479],[368,441],[406,441],[368,479]],[[444,441],[405,441],[405,479],[444,441]]])
    ],practice(tr("격자 종이에서 점이 세로 접는 선의 왼쪽 세 칸에 있어요. 선을 따라 접으면 오른쪽으로 몇 칸 떨어진 곳과 포개지나요?","A dot lies three grid squares to the left of a vertical crease. When folded, how many squares to the right of the crease does it land?","格纸上的一点在竖折线左边三格。沿线对折后，它与折线右边第几格重合？"),3,tr("접는 선에서 떨어진 거리가 같으므로 오른쪽 세 칸이에요.","Its distance from the crease stays the same: three squares to the right.","离折痕的距离不变，因此在右边三格。"))),
    lesson(16,"geometry","split-a-shaded-star-into-four-grid-triangles",tr("별 모양을 삼각형 네 개로 나누어 넓이 구하기","Split the star into four triangles","把星形分成四个三角形来求面积"),tr("가운데 교차점에서 격자선을 따라 위아래와 왼쪽·오른쪽으로 선을 그어 봐요.","From the centre, follow the grid lines up, down, left and right.","从中心沿格线分别向上、下、左、右连线。"),[
      step(tr("별 안에 같은 크기의 직각삼각형이 네 개 있어요","The star contains four equal right triangles","星形可分成四个相同的直角三角形"),
        tr("중심에서 네 방향의 끝점을 잇고 색칠한 부분을 나눠요. 삼각형마다 밑변이 두 칸, 그 밑변에 수직인 높이가 한 칸이에요.","Join the centre to the four tips. Each right triangle has a base of two grid units and a perpendicular height of one unit.","把中心连到四个尖角。每个直角三角形的底是两格，垂直的高是一格。"),[278,307,478,508],
        [line(288,406,469,406),line(378,317,378,495)],["2 × 1 ÷ 2 = 1"]),
      step(tr("색칠한 넓이는 전체의 4분의 1이에요","The shaded area is one quarter of the square","阴影面积是正方形的四分之一"),
        tr("삼각형 한 개의 넓이는 작은 정사각형 한 칸과 같아요. 네 개이므로 16칸 중 4칸만큼이에요. 전체가 100 cm²이므로 색칠한 넓이는 25 cm²예요.","One triangle has the area of a unit square. Four triangles cover four of the sixteen squares. One quarter of 100 square centimetres is 25 square centimetres.","一个三角形的面积等于一小格。四个三角形占十六格中的四格。100平方厘米的四分之一是25平方厘米。"),[277,308,480,511],
        [[[288,406],[333,406],[378,317],[378,362],[469,406],[423,406],[378,495],[378,451],[288,406]]],["4/16 = 1/4","100 ÷ 4 = 25"])
    ],practice(tr("한 변이 12 cm인 정사각형을 16개의 같은 크기 작은 정사각형으로 나눴어요. 그중 네 칸과 넓이가 같은 부분은 몇 cm²인가요?","A 12 cm square is divided into sixteen equal squares. What is the area of a region that covers the same area as four small squares, in square centimetres?","边长12厘米的正方形分成十六个相同的小正方形。与其中四格等面积的区域有多少平方厘米？"),36,tr("네 칸은 전체의 4분의 1이에요. 12×12÷4＝36 cm²예요.","Four squares make a quarter of the total, so 12×12÷4＝36 square centimetres.","四格是整体的四分之一，12×12÷4＝36平方厘米。"))),
lesson(17,"number","look-back-for-repeated-year-digits",tr("같은 숫자가 세 번 나오는 해 찾기","Look back for years with a digit repeated three times","往前找有一个数字出现三次的年份"),tr("2022년에서 한 해씩 거슬러 보세요. 2000년대에는 어떤 숫자가 세 번 나올 수 있나요?","Look backwards from 2022. What digit could appear three times in a year starting with 20?","从2022年往前找。以20开头的年份中，哪个数字可能出现三次？"),[
      step(tr("2022년 전에는 2000년이 가장 가까워요","2000 is the nearest such year before 2022","2022年之前，最接近的是2000年"),
        tr("2000년부터 2021년까지는 처음 두 자리가 2와 0이에요. 같은 숫자가 세 번 나오려면 끝 두 자리 모두 2이거나 모두 0이어야 해요. 이 범위에서는 2000년뿐이에요.","From 2000 to 2021, the first digits are 2 and 0. A digit can appear three times only if the last two digits are both 2 or both 0. In that range, only 2000 works.","2000年至2021年的前两位是2和0。要有数字出现三次，末两位必须都是2或都是0。这个范围内只有2000年符合。"),[62,370,643,470],
        [line(179,393,215,393),line(477,393,614,393)],["2000, 2022"]),
      step(tr("1999년이 세 번째 해가 되도록 태어날 수 있어요","The three years can start in 1999","这三个年份可以从1999年算起"),
        tr("2000년 바로 전인 1999년에는 9가 세 번 나와요. 1999년에 태어났다면 2022년 말에는 2022−1999＝23살이에요.","In 1999, immediately before 2000, the digit 9 appears three times. Born in 1999, the tortoise would be 2022−1999＝23 years old at the end of 2022.","紧接2000年之前的1999年，数字9出现三次。若在1999年出生，到2022年末就是2022−1999＝23岁。"),[64,496,646,598],
        [rect(420,502,525,595)],["1999, 2000, 2022","2022 − 1999 = 23"])
    ],practice(tr("2100년부터 2200년까지 해를 적을 때 같은 숫자가 세 번 나타나는 해는 모두 몇 번인가요?","From 2100 through 2200, how many years contain a digit that appears three times?","从2100年到2200年，有多少个年份中某个数字出现三次？"),2,tr("21로 시작하면 끝 두 자리가 11 또는 22여야 해요. 이 구간에서는 2111년과 2122년 두 번이에요.","For a year starting with 21, the last two digits are both 1 or both 2. The years are 2111 and 2122.","以21开头且有数字出现三次，末两位必须是11或22。因此有2111年和2122年。"))),
    lesson(18,"counting","deduce-a-number-from-row-column-and-group",tr("가로줄·세로줄·연결된 원의 조건 함께 쓰기","Use rows, columns and connected circles together","结合横行、竖列与相连的圆来推理"),tr("초록색 묶음의 3과 2를 확인해요. 맨 위에 있는 초록색 두 원에 남은 수는 무엇인가요?","Check the 3 and 2 in the green group. Which two numbers go in its upper circles?","看看绿色组已有的3和2。上方两个绿圆还要填哪两个数？"),[
      step(tr("셋째 줄 맨 오른쪽에는 4가 들어가요","The right end of row three must be 4","第三行最右边必须填4"),
        tr("왼쪽 세로줄의 위 두 원에는 각각 1과 4 중 하나가 들어가요. 셋째 줄 양끝은 3과 4인데 왼쪽에 4를 다시 쓸 수 없어서 오른쪽이 4예요.","The top two circles in the first column must be 1 and 4 in some order. Row three needs 3 and 4 at its ends. Since 4 is already in column one, the right end is 4.","第一列最上面两个圆只能填1和4。第三行两端要填3和4。第一列已有4，所以4填在右端。"),[255,344,452,537],
        [rect(265,355,306,443),rect(264,448,306,488),rect(401,446,445,489)],[],[[453,473,"4"]]),
      step(tr("오른쪽 세로줄에 남은 수는 2예요","Only 2 is left for the top-right circle","最右一列上方只剩2"),
        tr("파란 묶음 아래 두 원에는 3과 4가 남아요. 맨 오른쪽에는 이미 4가 있어 아래쪽이 3이에요. 둘째 줄의 오른쪽은 1과 4 중 1이라 물음표는 2예요.","The blue pair at the bottom needs 3 and 4. The right column already has 4, so its bottom is 3. Row two ends in 1 or 4, so it ends in 1. That leaves 2 at the top.","蓝组下方缺3和4。最右列已有4，因此最下方是3。第二行右端只可能是1或4，所以填1。问号处剩下2。"),[255,340,468,537],
        [rect(401,357,444,534)],[],[[454,424,"1"],[454,470,"4"],[454,518,"3"]])
    ],practice(tr("가로 네 칸에는 1부터 4까지 한 번씩 들어가요. 가운데 두 칸이 2, 3이고 마지막 칸이 속한 세로줄에 이미 4가 있어요. 마지막 칸에는 얼마가 들어가나요?","A row uses 1 to 4 once. Its middle cells are 2 and 3. The column through its last cell already has 4. What goes in the last cell?","一行把1至4各用一次，中间两格是2和3，最后一格所在的列已有4。最后一格填几？"),1,tr("양끝에 남은 수는 1과 4예요. 마지막 칸은 4가 될 수 없으므로 1이에요.","The ends need 1 and 4, so the last cell must be 1.","两端缺1和4。最后不能填4，所以填1。"))),
    lesson(19,"number","bound-the-remaining-sum-from-distinct-weights",tr("무거운 두 마리부터 무게의 범위 좁히기","Use the two heaviest weights to bound the rest","先看最重的两只，缩小其余重量的范围"),tr("둘째가 28 kg이라면 가장 무거운 개는 적어도 몇 kg인가요?","If the second heaviest weighs 28 kg, what is the least the heaviest can weigh?","第二重是28千克，最重的一只至少多少千克？"),[
      step(tr("가벼운 두 마리에게는 최대 3 kg이 남아요","At most 3 kg is left for the two lighter dogs","较轻的两只合起来最多3千克"),
        tr("무게는 서로 다른 정수예요. 가장 무거운 개는 적어도 29 kg이라 두 마리를 합하면 적어도 57 kg이에요. 60 kg 중에서 최대 3 kg이 남아요.","The weights are distinct whole numbers. The heaviest weighs at least 29 kg, so the two heaviest total at least 57 kg. That leaves at most 3 kg.","重量是不同的整数。最重的至少29千克，最重两只合计至少57千克，所以最多剩3千克。"),[63,351,628,430],
        [line(381,396,508,396),line(227,421,265,421)],["29 + 28 = 57","60 − 57 = 3"]),
      step(tr("남은 두 무게는 1 kg과 2 kg뿐이에요","The remaining weights can only be 1 kg and 2 kg","剩下的重量只能是1千克和2千克"),
        tr("서로 다른 양의 정수 두 개의 가장 작은 합은 1＋2＝3이에요. 따라서 세 번째로 무거운 개는 2 kg이에요.","The least sum of two distinct positive integers is 1＋2＝3. The third heaviest dog therefore weighs 2 kg.","两个不同正整数的最小和是1＋2＝3。所以第三重的一只是2千克。"),[65,466,644,584],
        [rect(66,470,173,583)],["1 + 2 = 3"])
    ],practice(tr("서로 다른 양의 정수 무게를 가진 네 물체의 무게 합은 34 kg이에요. 두 번째로 무거운 것은 15 kg이에요. 가장 가벼운 것은 몇 kg인가요?","Four distinct positive whole-number weights total 34 kg. The second heaviest weighs 15 kg. How heavy is the lightest, in kilograms?","四个不同的正整数重量合计34千克。第二重的是15千克。最轻的是多少千克？"),1,tr("첫째는 적어도 16 kg이라 남은 합이 최대 3 kg이에요. 남은 것은 1 kg과 2 kg이에요.","The heaviest is at least 16 kg. At most 3 kg remains, so the two lighter weights are 1 kg and 2 kg.","最重至少16千克，剩余最多3千克，因此较轻的是1千克和2千克。"))),
    lesson(20,"number","count-the-centre-on-each-arm",tr("가운데 수가 세 줄 합에 들어가는 횟수 세기","Count the centre in each of the three sums","在三条线上分别计算中心的数"),tr("각 줄의 합을 모두 더할 때, 다른 원과 달리 세 번 들어가는 것은 무엇인가요?","When you add all three line totals, which circle is counted three times?","把三条线的和相加，哪个圆的数被算了三次？"),[
      step(tr("가운데 수가 클수록 세 줄의 합이 커져요","A larger centre makes the line totals larger","中心数越大，线上的和也越大"),
        tr("일곱 수의 합은 42예요. 세 줄의 합을 더하면 가운데 수를 두 번 더하게 돼요. 가운데의 최대가 9라 세 줄 합은 최대 60이에요.","The seven numbers total 42. Adding the three lines counts the centre two extra times. The centre is at most 9, so the three lines total at most 60.","七个数的和是42。把三条线的和相加时，中心数多算两次。中心最大是9，因此三条线的总和最多60。"),[262,356,446,528],
        [rect(336,443,373,480),line(355,398,355,447),line(336,474,306,487),line(373,474,401,490)],["42 + 2 × 9 = 60"]),
      step(tr("가운데를 9로 놓으면 각 줄의 합은 20이에요","Centre 9 allows a sum of 20 on each line","中心填9时，每条线的和都可为20"),
        tr("바깥에 3과 8, 4와 7, 5와 6을 짝으로 놓으면 각 짝의 합이 11이에요. 가운데 9를 더해 각 줄을 20으로 만들 수 있어요.","Pair 3 with 8, 4 with 7, and 5 with 6. Each pair sums to 11. Adding the centre 9 makes all three lines total 20.","把3与8、4与7、5与6分别配对，每对都是11。再加中心的9，每条线都是20。"),[261,356,447,528],
        [line(355,392,355,453),line(288,502,344,470),line(367,470,421,502)],["60 ÷ 3 = 20"],[[354,461,"9"],[354,384,"3"],[354,423,"8"],[285,502,"4"],[320,484,"7"],[388,483,"5"],[423,503,"6"]])
    ],practice(tr("같은 세 줄 그림에 1부터 7까지 한 번씩 쓰고 각 줄의 합을 같게 만들어요. 한 줄의 합은 최대 얼마인가요?","Use the numbers 1 to 7 once in the same three-arm figure. The three sums must be equal. How large can one line sum be?","在相同的三线图中把1至7各用一次，使每条线的和相等。一条线的和最大是多少？"),14,tr("가운데가 7이면 나머지를 1＋6, 2＋5, 3＋4로 짝지어 세 줄 모두 14를 만들어요.","Put 7 in the centre and use the pairs 1＋6, 2＋5 and 3＋4. Each line makes 14, the maximum.","中心用7，配对1＋6、2＋5、3＋4，每条线最大可为14。"))),
    lesson(21,"number","find-the-height-added-by-one-nesting-glass",tr("컵 하나가 더해질 때 늘어나는 높이","Find how much height each nested glass adds","求每多叠一个杯子增加的高度"),tr("두 묶음에서 컵 개수와 높이가 각각 얼마나 차이 나는지 비교해요.","Compare the difference in the number of glasses and in the stack heights.","比较两叠杯子的数量差和高度差。"),[
      step(tr("컵 여섯 개를 더하면 24 cm가 늘어요","Six additional glasses add 24 cm","多叠六个杯子会高24厘米"),
        tr("8개와 2개의 차는 6개예요. 높이의 차는 42−18＝24 cm예요. 컵 하나를 더 넣을 때마다 높이는 24÷6＝4 cm씩 늘어요.","The stacks differ by six glasses and by 42−18＝24 cm in height. Each extra glass therefore adds 24÷6＝4 cm.","两叠相差六个杯子，高度相差42−18＝24厘米。因此每多一个杯子，高度增加24÷6＝4厘米。"),[278,354,433,589],
        [line(300,368,300,576),line(416,512,416,576),line(352,367,352,511)],["42 − 18 = 24","24 ÷ 6 = 4"]),
      step(tr("두 컵 묶음에 컵 네 개를 더해요","Add four glasses to the two-glass stack","从两个杯子开始再叠四个"),
        tr("컵 두 개의 높이 18 cm에서 시작해 컵을 네 개 더 넣어요. 한 컵당 4 cm씩 늘어나므로 높이는 18＋4×4＝34 cm예요.","Start with two glasses at 18 cm and add four more. At 4 cm each, the height is 18＋4×4＝34 cm.","两个杯子的高度是18厘米。再叠四个，每个增加4厘米，所以是18＋4×4＝34厘米。"),[63,657,642,782],
        [rect(419,663,525,779)],["18 + 4 × 4 = 34"])
    ],practice(tr("같은 컵을 3개 쌓으면 높이가 17 cm, 7개 쌓으면 29 cm예요. 5개 쌓으면 높이가 몇 cm인가요?","Three nested cups are 17 cm tall, and seven are 29 cm tall. How tall are five cups, in centimetres?","三个相同的杯子叠起来高17厘米，七个高29厘米。五个高多少厘米？"),23,tr("컵 네 개의 차이가 12 cm라 한 개당 3 cm씩 늘어요. 17＋2×3＝23 cm예요.","Four extra cups add 12 cm, so one adds 3 cm. The stack is 17＋2×3＝23 cm.","四个杯子增加12厘米，每个增加3厘米。因此17＋2×3＝23厘米。"))),
    lesson(22,"number","pair-distinct-integers-by-fixed-sums",tr("서로 다른 수를 세로줄의 합에 맞춰 짝짓기","Pair distinct numbers to match the column totals","配对不同的数，使各列的和符合要求"),tr("여덟 수의 합을 구해 보세요. 서로 다른 양의 정수 여덟 개의 가장 작은 합과 비교해요.","Find the total of all eight numbers. Compare it with the least sum of eight distinct positive integers.","先求八个数的和，再与八个不同正整数的最小和比较。"),[
      step(tr("여덟 수는 1부터 8까지예요","The eight numbers must be 1 to 8","八个数必须是1到8"),
        tr("세로줄의 합 15, 11, 3, 7을 더하면 36이에요. 1부터 8까지의 합도 36이라 하나라도 더 큰 수를 쓰면 36을 넘어요.","The four columns total 15＋11＋3＋7＝36. The numbers 1 to 8 already sum to 36. Using any larger number would increase that minimum.","各列合计15＋11＋3＋7＝36。1至8的和已经是36。若使用更大的数，总和就会超过36。"),[192,326,504,506],
        [line(205,499,478,499),rect(343,472,406,502)],["15 + 11 + 3 + 7 = 36"]),
      step(tr("각 세로줄에서 큰 수를 위에 놓아요","Put the larger number on top in each column","每列把较大的数放上面"),
        tr("3인 줄은 1과 2예요. 7인 줄은 남은 수 중 3과 4예요. 15인 줄은 7과 8이라 11인 줄은 5와 6이 남아요. 위에 큰 수를 놓으면 합은 20이에요.","The 3 column needs 1 and 2. That leaves 3 and 4 for 7. The 15 column needs 7 and 8, so 5 and 6 go in the 11 column. The larger numbers total 20.","和为3的一列是1与2，和为7的只剩3与4。和为15的一列是7与8，剩下5与6组成11。各列取较大数，总和20。"),[195,325,520,505],
        [rect(200,331,480,401)],["8 + 6 + 2 + 4 = 20"],[[238,389,"8"],[306,389,"6"],[374,389,"2"],[441,389,"4"]])
    ],practice(tr("서로 다른 양의 정수 여섯 개를 두 행, 세 열에 넣어요. 세로줄의 합은 각각 3, 7, 11이에요. 윗줄의 합은 최대 얼마인가요?","Put six distinct positive integers in two rows and three columns. The column sums are 3, 7 and 11. What is the largest top-row sum?","把六个不同的正整数填进两行三列，各列的和为3、7、11。第一行的和最大是多少？"),12,tr("1부터 6의 합 21이므로 1부터 6을 써요. 각 열에서 2, 4, 6을 위에 놓으면 12예요.","The total 21 forces the numbers 1 to 6. Put 2, 4 and 6 on top for 12.","总和21迫使用1至6。上方各取2、4、6，得12。"))),
    lesson(23,"counting","combine-code-position-clues",tr("맞는 숫자와 맞는 자리를 구분해 비밀번호 찾기","Separate correct digits from correct positions","区分正确数字与正确位置，找出密码"),tr("먼저 어떤 숫자도 맞지 않는 네 번째 단서를 적용해요.","Start with the clue in which all three digits are wrong.","先用三个数字都不对的线索。"),[
      step(tr("2가 맨 마지막에 와야 해요","The final digit must be 2","最后一位必须是2"),
        tr("738에는 맞는 숫자가 없어요. 682에서 8을 빼면, 6이 첫째이거나 2가 마지막이에요. 614에서는 맞는 숫자의 자리까지 맞는 경우가 없으므로 6은 첫째가 될 수 없어요.","738 rules out 7, 3 and 8. In 682, either 6 starts the code or 2 ends it. But no correct digit in 614 is in place, so 6 cannot start the code.","738排除7、3、8。682中只可能是首位6或末位2正确。614里没有数字位置正确，所以首位不能是6。"),[102,526,622,649],
        [rect(149,563,169,592),line(252,562,269,589),rect(513,557,566,592)],["2"]),
      step(tr("0을 첫째, 4를 둘째에 써요","Put 0 first and 4 second","首位填0，中间填4"),
        tr("6이 빠지므로 206의 맞는 두 숫자는 2와 0이에요. 0은 둘째가 될 수 없어 첫째예요. 614에서 남은 가운데 자리에 들어갈 수는 4예요.","With 6 out, the matching digits in 206 are 2 and 0. Since 0 cannot be second, it goes first. Of the digits in 614, only 4 can fill the middle.","6已排除，所以206中正确的是2和0。0不能在中间，只能在首位。614的数字中，只有4能填中间。"),[225,524,490,651],
        [rect(286,562,302,593),rect(403,562,420,593)],["042"])
    ],practice(tr("서로 다른 두 숫자로 만든 암호예요. 12에서 두 숫자가 모두 맞지만 두 자리 모두 틀려요. 비밀번호는 무엇인가요?","A code uses two distinct digits. In the guess 12, both digits are correct but both positions are wrong. What is the code?","密码由两个不同数字组成。猜12时，两个数字都正确但位置都错。密码是什么？"),21,tr("1과 2의 자리를 서로 바꾸면 21이에요.","Swap the positions of 1 and 2 to get 21.","交换1和2的位置，得到21。"))),
lesson(24,"geometry","compare-cube-bars-by-where-they-join",tr("쌓기나무 막대가 맞닿는 자리 비교하기","Compare where the cube bars meet","比较积木长条的接合位置"),tr("정육면체 세 개씩을 이은 막대 세 개로 나눠 봐요. 가운데 막대의 양끝은 다른 막대의 어느 부분에 닿나요?","Find three bars of three cubes. Where do the ends of the middle bar meet the other bars?","找出三根各由三个正方体连成的长条。中间长条的两端分别接到其余长条的哪里？"),[
      step(tr("가운데 막대의 양끝이 다른 두 막대의 가운데에 닿아요","The middle bar meets the centre of each outer bar","中间长条接在两根外侧长条的中间"),
        tr("위·아래에 막대가 하나씩 있고 그 사이에 세 칸짜리 막대가 있어요. 이 가운데 막대의 양끝은 각각 다른 막대의 가운데 칸에 붙어요.","There are two outer bars and a three-cube bar between them. Each end of the middle bar meets the centre cube of an outer bar.","上下各有一根长条，中间还夹着一根三格长条。中间长条的两端各接到一根外侧长条的中间一格。"),[254,304,444,482],
        [line(284,406,364,429),line(350,352,418,321),line(330,339,330,397)]),
      step(tr("C는 붙이는 자리와 두 면의 방향이 같아요","C matches both the joints and their directions","C的接点和接面方向都相同"),
        tr("A·B·E는 붙는 칸의 위치가 달라요. D는 가운데 막대의 서로 마주 보는 면에 붙어요. C처럼 옆으로 만나는 두 면에 붙여야 원래 모양과 같아요.","A, B and E have a joint in a different place. In D the middle bar has joints on opposite faces. In the original they are on adjacent faces, as in C.","A、B、E的接点位置不同。D接在中间长条相对的面上。原图接在相邻的面上，与C相同。"),[298,610,521,718],
        [rect(303,618,402,713),rect(425,622,519,706)])
    ],practice(tr("정육면체 세 개를 곧게 이은 막대의 가운데 정육면체에 다른 막대를 옆으로 붙이려 해요. 가운데 정육면체의 면 중 붙일 수 있는 면은 몇 개예요?","A straight bar consists of three cubes. How many faces of its middle cube are free for another bar to attach to?","三个正方体连成直长条。中间的正方体还有几个面可接上另一根长条？"),4,tr("양옆 정육면체가 두 면을 가려요. 여섯 면 중 네 면이 남아요.","Its neighbours cover two faces, leaving four of the six free.","相邻两块遮住两个面，六个面还剩四个可用。"))),
    lesson(25,"algebra","rewrite-the-blank-equation-as-two-equal-sums",tr("등식 양쪽에 합이 같은 두 수 놓기","Make two pairs with the same sum","配成和相同的两对数"),tr("왼쪽에서 빼는 수를 오른쪽에 더하면 어떤 모양의 식이 되나요?","Add the subtracted number to both sides. What does the new equation look like?","等式两边都加回减掉的数，得到怎样的等式？"),[
      step(tr("빈칸 두 개씩의 합을 같게 만들어요","Make the sums of the two pairs equal","让两边各有两个数，且和相等"),
        tr("빼는 수를 양쪽에 더하면 두 수의 합이 다른 두 수의 합과 같아야 해요. 오른쪽 두 수는 자리를 바꿔도 돼요.","Add the subtracted number to both sides. Now one pair must have the same sum as another. Either number in the right pair can be the answer.","把减掉的数加到等式两边，就变成两对数的和相等。右边一对的两个数可以互换。"),[192,365,516,439],
        [rect(370,379,420,429),rect(456,379,506,429)],["A + B = C + D"]),
      step(tr("두 등식으로 다섯 수를 모두 만들 수 있어요","Two equalities cover all five numbers","两个等式能用到全部五个数"),
        tr("2＋6＝3＋5에서는 2, 3, 5, 6이 어느 쪽 짝에도 올 수 있어요. 2＋5＝3＋4에서는 4도 쓸 수 있어요. 다섯 수가 모두 가능해요.","The equality 2＋6＝3＋5 allows 2, 3, 5 and 6 as the answer by swapping sides and partners. In 2＋5＝3＋4, 4 also works. So all five are possible.","由2＋6＝3＋5，交换两边或左右位置可得2、3、5、6。由2＋5＝3＋4，4也可用。因此五个数都可以。"),[63,560,647,663],
        [rect(537,564,643,660)],["2 + 6 = 3 + 5","2 + 5 = 3 + 4"])
    ],practice(tr("1, 2, 3, 4 중 서로 다른 네 수를 빈칸에 써서 □＋□−□＝□를 맞춰요. 마지막 칸에 들어갈 수는 모두 몇 종류인가요?","Use 1, 2, 3 and 4 once each to make □＋□−□＝□. How many different numbers can occur in the last box?","用1、2、3、4各一次，使□＋□−□＝□成立。最后一格有几种可能的数？"),4,tr("1＋4＝2＋3이므로 어느 수든 한쪽 합의 마지막 칸에 놓을 수 있어요.","Since 1＋4＝2＋3, any one of the four numbers can occur in the last box.","因为1＋4＝2＋3，交换两边或两数的位置，四个数都能填最后一格。"))),
    lesson(26,"number","compare-products-that-share-two-vertices",tr("공통 꼭짓점이 있는 삼각형의 곱 비교하기","Compare products with two vertices in common","比较有两个公共顶点的三角形乘积"),tr("왼쪽 위와 왼쪽 아래 삼각형에는 같은 두 원이 있어요. 곱이 두 배면 어느 수가 달라진 건가요?","The triangles above and below on the left share two circles. Their products differ by a factor of two. Which vertex changes?","左上与左下三角形共享两个圆。积相差两倍，哪个顶点的数不同？"),[
      step(tr("위에는 3, 아래에는 6이 들어가요","The top is 3 and the bottom is 6","上方填3，下方填6"),
        tr("210은 105의 두 배예요. 왼쪽과 가운데 수는 두 삼각형에 공통이므로 아래 수가 위 수의 두 배예요. 주어진 수에서 그런 두 수는 3과 6뿐이에요.","210 is twice 105. The left and centre numbers are shared, so the bottom number is twice the top. Among the given numbers, only 3 and 6 have that relation.","210是105的两倍。左边和中心的数相同，所以底部是顶部的两倍。给出的数中只有3与6符合。"),[229,346,482,598],
        [rect(329,351,378,403),rect(329,541,378,593),line(259,471,353,471)],["210 ÷ 105 = 2"],[[353,383,"3"],[353,571,"6"]]),
      step(tr("색칠한 삼각형의 수는 4, 6, 7이에요","The shaded vertices are 4, 6 and 7","阴影三角形的顶点是4、6、7"),
        tr("아래가 6이라 가운데와 오른쪽의 곱은 168÷6＝28이에요. 남은 수 4, 5, 7 중 28을 만드는 짝은 4와 7이에요. 세 수의 합은 17이에요.","With 6 at the bottom, the centre and right multiply to 168÷6＝28. Of 4, 5 and 7, only 4 and 7 make that product. The three vertices total 17.","底部是6，中心与右边的积为168÷6＝28。剩下的4、5、7中，只有4与7相乘得到28。三个顶点的和是17。"),[320,439,483,598],
        [[[354,473],[449,473],[354,566],[354,473]]],["168 ÷ 6 = 28","6 + 4 + 7 = 17"])
    ],practice(tr("두 삼각형의 공통 꼭짓점 두 곳에 4와 5가 있어요. 다른 한 꼭짓점까지 곱한 값이 140이면 그 꼭짓점의 수는 얼마인가요?","Two shared vertices have values 4 and 5. The product over all three vertices is 140. What is the value of the third vertex?","两个公共顶点是4和5。三个顶点的积是140，第三个顶点的数是多少？"),7,tr("공통인 두 수의 곱 20으로 140을 나누면 7이에요.","Divide 140 by the shared product 20 to get 7.","公共两数之积为20。140除以20得7。"))),
    lesson(27,"geometry","track-stripe-orientation-while-folding-a-net",tr("전개도를 접을 때 줄무늬 방향 따라가기","Track stripe direction when folding a net","折叠展开图时追踪条纹方向"),tr("더하기 표시가 있는 면을 오른쪽 옆면으로 두고, 앞면과 윗면의 긴 변을 기준으로 줄무늬를 비교해요.","Put the plus face on the right. Compare the stripes with the long edges of the front and top faces.","把加号面放在右侧，再比较前面及上面的条纹与长边的方向。"),[
      step(tr("앞면과 윗면의 줄무늬 방향이 달라요","The front and top stripes point in different directions","前面与上面的条纹方向不同"),
        tr("앞면의 짧은 선은 긴 모서리와 평행해요. 윗면의 두 줄은 긴 모서리와 수직이에요. 오른쪽에는 더하기 표시가 있어요.","The front lines run parallel to the long edge. The top lines run across that edge at right angles. A plus is on the right.","前面的短线与长棱平行，上面的短线与长棱垂直，右面是加号。"),[523,323,608,376],
        [line(534,349,549,349),line(557,349,573,349),line(542,341,549,333),line(563,341,571,333),rect(579,338,590,360)]),
      step(tr("B는 접은 뒤 두 방향을 함께 맞출 수 없어요","Only B fails to match both stripe directions","只有B不能同时符合两种条纹方向"),
        tr("B는 더하기 면을 오른쪽에 두고 앞면의 두 선을 맞추면 윗면의 선도 긴 모서리와 평행해요. 예시의 윗면에서는 두 선이 긴 모서리와 수직이어서 맞지 않아요.","With a plus on the right and both front lines aligned, B also has lines parallel to the long edge on top. The target has lines perpendicular to that edge.","B的加号在右面且前面两条线对齐时，上面两条线也与长棱平行。题图的上面两条线却垂直于长棱。"),[183,462,294,528],
        [rect(234,491,251,508),rect(250,475,281,491),rect(250,490,281,508),rect(250,505,267,522),rect(207,505,223,522)])
    ],practice(tr("직육면체 윗면에서 짧은 선을 긴 모서리와 수직으로 그렸어요. 직육면체 전체를 돌린 뒤 두 선이 이루는 각은 몇 도인가요?","On top of a cuboid, a short line meets a long edge at right angles. Rotate the whole cuboid. What is the angle in degrees between the same two lines?","长方体顶面的一条短线与长棱垂直。转动整个长方体后，这两条线的夹角是多少度？"),90,tr("입체 전체를 돌려도 두 선은 여전히 수직이므로 90°예요.","Turning the whole solid keeps the lines perpendicular, so the angle is 90°.","转动整个立体，两条线仍然垂直，夹角为90°。"))),
    lesson(28,"data","compare-students-on-either-side-of-a-moving-school",tr("학교 위치를 옮길 때 전체 이동 거리 비교하기","Move the school and compare total travel","移动学校位置，比较总路程"),tr("학교를 오른쪽으로 옮기면 왼쪽 학생과 오른쪽 학생의 이동 거리가 각각 어떻게 달라지나요?","If the school moves right, what happens to the students' journeys on each side?","向右移动学校时，左右两侧学生的路程分别怎么变？"),[
      step(tr("C까지 옮기는 동안 전체 이동 거리가 줄어요","Moving towards C reduces the total distance","往C移动时，总路程减少"),
        tr("B와 C 사이에서 학교를 오른쪽으로 옮기면 왼쪽 30명은 더 걷고 오른쪽 70명은 그만큼 덜 걸어요. A와 B 사이에서도 오른쪽에 학생이 더 많아서 전체 거리는 줄어요.","Between B and C, moving right lengthens 30 journeys and shortens 70 by the same amount. There are also more students on the right between A and B.","在B与C之间往右移动，左边30人的路变长，右边70人的路同样变短。在A与B之间也是右边学生更多，总路程会减少。"),[66,695,640,790],
        [line(111,749,601,749),line(133,741,133,757),line(289,741,289,757),line(445,741,445,757),line(601,741,601,757),[[299,765],[432,765],[421,759]]],["10 + 20 = 30","30 + 40 = 70"],[[133,729,"A"],[289,729,"B"],[445,729,"C"],[601,729,"D"]]),
      step(tr("C를 지나면 전체 이동 거리가 다시 늘어요","Moving past C increases the total distance","越过C后，总路程反而增加"),
        tr("C에서 D 쪽으로 옮기면 왼쪽 60명이 더 걷고 오른쪽 40명만 덜 걸어요. C에 닿기 전에는 줄고 지나면 늘기 때문에 C에서 가장 짧아요.","Move from C towards D, and 60 journeys grow longer while only 40 get shorter. The total falls up to C and rises after it, so C is best.","从C往D移动时，左边60人的路变长，右边只有40人的路变短。到C前总路程减少，过了C就增加，所以选C。"),[64,576,653,700],
        [rect(421,580,526,695)],["10 + 20 + 30 = 60"])
    ],practice(tr("마을 A, B, C에 학생이 각각 9명, 2명, 5명 있어요. 세 마을은 도로에 이 순서대로 있고 간격은 같아요. 전체 통학 거리가 가장 짧은 곳은 A이면 1, B이면 2, C이면 3을 쓰세요.","Villages A, B and C lie equally spaced on a road, with 9, 2 and 5 students respectively. Enter 1, 2 or 3 for the village that minimises the total distance.","A、B、C三村依次在一条路上，间距相同，学生分别有9、2、5人。总路程最短的地点是A填1，B填2，C填3。"),1,tr("A의 9명은 나머지 두 마을의 7명보다 많아요. A에서 오른쪽으로 옮기면 가까워지는 사람보다 멀어지는 사람이 많아요.","A has 9 students, more than the other villages combined. Moving away from A lengthens more journeys than it shortens.","A有9人，比另外两村合计还多。学校离开A向右移动，路程变长的人比变短的人多。"))),
    lesson(29,"geometry","use-the-lower-height-from-both-side-views",tr("두 옆모양에서 낮은 높이를 쌓기 높이로 쓰기","Use the lower of the two height limits","用两个侧视高度中较低的值"),tr("윗모양의 한 칸에 쌓을 수 있는 개수는 앞모양과 오른쪽 모양 중 어느 쪽의 높이를 넘을 수 없나요?","At each occupied square, compare the two height limits from the front and right views.","从上往下看有积木的方格，比较正面与右侧给出的两个高度限制。"),[
      step(tr("앞에서 본 열 높이와 오른쪽에서 본 줄 높이를 읽어요","Read column and row limits from the two sides","从两幅侧视图读出每列和每行的高度限制"),
        tr("앞에서 본 네 열의 높이는 1, 3, 3, 1이에요. 윗모양의 먼 줄부터 가까운 줄까지 오른쪽 그림을 맞추면 줄 높이는 3, 3, 2, 1이에요.","The front sets column limits of 1, 3, 3 and 1. Match the right view from the back row of the top view to the front row: the limits are 3, 3, 2 and 1.","正面从左到右的列高是1、3、3、1。将右视图与俯视图从后排到前排对齐，行高是3、3、2、1。"),[276,344,571,503],
        [line(285,470,395,470),line(451,470,561,470)],[],[[299,483,"1"],[327,483,"3"],[354,483,"3"],[383,483,"1"],[465,483,"1"],[491,483,"2"],[520,483,"3"],[548,483,"3"]]),
      step(tr("윗모양의 아홉 칸에 두 높이 중 낮은 값을 써요","Fill each of the nine top-view squares to its lower limit","九个方格分别填两个限制中较小的高度"),
        tr("한 칸씩 가능한 만큼 높이 쌓아도 앞과 오른쪽의 모양이 모두 맞아요. 먼 줄부터 6개, 7개, 5개, 1개로 합이 19개예요.","Fill each square to the lower of its two limits. Both side views still match. From back to front the row totals are 6, 7, 5 and 1, giving 19.","每格堆到两个限制中较小的高度，两张侧视图仍然相符。从后向前各行是6、7、5、1块，共19块。"),[109,347,244,504],
        [rect(147,385,204,413),rect(147,412,231,442),rect(120,439,204,469),rect(175,467,205,495)],["6 + 7 + 5 + 1 = 19"],[[160,402,"3"],[188,402,"3"],[160,429,"3"],[188,429,"3"],[216,429,"1"],[132,456,"1"],[160,456,"2"],[188,456,"2"],[188,483,"1"]])
    ],practice(tr("2×2 윗모양의 네 칸에 모두 정육면체를 쌓아요. 앞에서 본 열 높이는 3, 2이고 오른쪽에서 본 줄 높이는 1, 3이에요. 최대 몇 개를 쌓을 수 있나요?","All four positions on a 2-by-2 base are occupied. The front column heights are 3 and 2, and the side row heights are 1 and 3. What is the greatest cube count?","2乘2底面的四格都有积木。正面列高为3、2，侧面行高为1、3。最多能堆几块？"),7,tr("한 줄에는 1개씩, 다른 줄에는 3개와 2개를 올리면 두 모습이 모두 맞고 합이 7개예요.","One row has 1 and 1; the other has 3 and 2. Both views match, for 7 cubes.","一行放1与1，另一行放3与2。两幅视图都满足，共7块。"))),
    lesson(30,"counting","bound-and-build-a-circular-pattern",tr("원탁에서 세 자리마다 모자를 쓰지 않은 사람 찾기","Bound the hat count in blocks of three","用每三个座位一组，求戴帽人数上限"),tr("모자를 쓴 세 사람이 연달아 앉으면 가운데 사람의 말은 참인가요?","If three people wearing hats sit together, can the middle person's statement be true?","如果三个人连续戴帽，中间人的说法会是真的吗？"),[
      step(tr("연속한 세 자리에는 모자를 최대 두 명이 써요","Three consecutive seats can hold at most two hats","连续三个座位最多有两人戴帽"),
        tr("세 사람이 모두 모자를 쓰면 가운데 사람의 양옆에 모자를 쓴 사람만 있어요. 모자를 쓴 사람의 말이 참이어야 하므로 그런 배열은 불가능해요.","If all three have hats, the middle person has a hat wearer on each side. That would make a hat wearer's claim false, so it cannot happen.","若三人都戴帽，中间人的两位邻座都戴帽，所说的话就不是真的。戴帽者必须说真话，所以不可能。"),[63,392,649,513],
        [line(194,482,586,482)],["H H H"]),
      step(tr("두 명씩 모자를 쓰는 모둠 열 개를 만들 수 있어요","Ten groups can each have two hats","十组中，每组都可以有两人戴帽"),
        tr("30자리를 세 자리씩 나누면 모자는 최대 20개예요. ‘씀, 씀, 안 씀’을 원탁에 반복하면 모자를 쓴 사람마다 모자를 안 쓴 이웃이 있어서 20개가 가능해요.","Ten blocks of three give at most 20 hats. Repeat hat, hat, no hat around the circle. Every wearer has a neighbour without a hat, so 20 works.","30个座位分成十组三个，最多有20顶帽子。沿圆桌重复‘戴、戴、不戴’，每位戴帽者都有一位不戴帽的邻座，所以20可以达到。"),[68,647,643,717],
        [rect(103,660,206,708),rect(218,660,322,708),rect(336,660,440,708)],["30 ÷ 3 × 2 = 20"],[[119,690,"H"],[151,690,"H"],[183,690,"–"],[234,690,"H"],[266,690,"H"],[298,690,"–"],[352,690,"H"],[384,690,"H"],[417,690,"–"]])
    ],practice(tr("원탁에 15명이 앉아 있어요. 연속한 세 사람이 모두 모자를 쓰면 안 돼요. 모자를 쓸 수 있는 사람은 최대 몇 명인가요?","Fifteen people sit in a circle. Three consecutive people may not all wear hats. What is the greatest possible number of hats?","15人围坐一圈，连续三人不能都戴帽。最多有几人戴帽？"),10,tr("다섯 모둠에 각각 ‘씀, 씀, 안 씀’을 놓으면 10명이 가능하고 세 자리에는 두 명을 넘을 수 없어요.","Five groups can each have two hats followed by no hat. No group of three can have more than two, so the maximum is 10.","五组都可按‘戴、戴、不戴’排列。每组三人最多两人戴帽，因此最多10人。")))
  ];
});
