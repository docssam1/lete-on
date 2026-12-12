(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2022Grade910 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const pageEnds = Array.from({ length: 30 }, (_, index) => index + 1);
  const answers = "DACCDBBCCDBDDDEAAECBBDDECCEDAC";
  const questionFrames = [
    [47,248,656,742], [47,247,655,524], [44,253,654,757], [47,249,654,728], [41,252,653,707],
    [43,253,652,540], [47,250,652,691], [46,252,653,859], [50,252,650,745], [46,253,655,702],
    [45,254,651,800], [44,254,654,740], [43,254,653,573], [43,254,655,630], [45,254,653,670],
    [44,253,654,694], [41,253,653,692], [41,251,656,803], [44,253,654,724], [44,253,655,730],
    [45,251,652,722], [44,253,655,705], [44,254,650,628], [44,254,652,935], [44,251,651,831],
    [41,253,653,751], [44,253,650,747], [47,253,651,556], [48,253,651,766], [45,253,653,783]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"number","count-matchsticks-by-digit",tr("자리 숫자마다 쓴 성냥개비 세기","Count the matches used for each digit","按数字计算用掉的火柴"),tr("그림에서 숫자 2와 0을 만드는 성냥개비 수를 따로 세어 보세요.","Count the matches for 2 and 0 separately.","分别数出摆成2与0所用的火柴。"),[
      step(tr("2는 5개, 0은 6개를 써요","A 2 uses five matches and a 0 uses six","2用五根，0用六根"),
        tr("그림의 2는 가로 세 개와 세로 두 개예요. 0은 가로 두 개와 세로 네 개예요.","The 2 uses three horizontal and two vertical matches. The 0 uses two horizontal and four vertical matches.","2用三根横放和两根竖放的火柴。0用两根横放和四根竖放的火柴。"),[246,343,458,501],
        [rect(260,354,339,495),rect(371,354,445,495)],["3 + 2 = 5","2 + 4 = 6"]),
      step(tr("총 21개를 써서 상자에 9개가 남아요","Twenty-one matches are used, leaving nine","一共用21根，剩9根"),
        tr("2022에는 2가 세 번, 0이 한 번 나와요. 모두 3×5＋6＝21개이므로 30개에서 빼면 9개가 남아요.","2022 has three 2s and one 0, so it uses 3×5＋6＝21 matches. Subtract from 30 to leave 9.","2022有三个2和一个0，用3×5＋6＝21根。从30减去21，剩9根。"),[66,634,649,741],
        [rect(418,643,524,736)],["30 − (3 × 5 + 6) = 9"])
    ],practice(tr("성냥개비 24개가 있어요. 2에는 5개, 0에는 6개를 써서 200을 만들면 몇 개가 남나요?","A box has 24 matches. Use 5 for a 2 and 6 for a 0. How many remain after making 200?","盒里原有24根火柴。2用5根，0用6根，摆出200后还剩几根？"),7,tr("24에서 5와 6 두 번을 빼면 7개가 남아요.","Subtract 5 and two 6s from 24 to get 7.","24减去5和两个6，剩7根。"))),
    lesson(2,"geometry","match-perimeters-of-regular-shapes",tr("둘레가 같은 정다각형의 변 길이","Side lengths of regular shapes with equal perimeters","周长相同的正多边形的边长"),tr("정삼각형의 둘레를 먼저 구해요. 정사각형도 그 둘레를 네 변에 똑같이 나눠요.","Find the triangle's perimeter, then share that length across four equal sides.","先求等边三角形的周长，再将周长平均分给正方形的四条边。"),[
      step(tr("정삼각형의 둘레는 36이에요","The triangle has perimeter 36","等边三角形的周长为36"),
        tr("정삼각형의 세 변은 길이가 12씩 같으므로 둘레는 36이에요.","All three sides are 12, so the triangle's perimeter is 36.","三条边各长12，所以周长是36。"),[64,343,640,403],
        [line(108,372,359,372)],["3 × 12 = 36"]),
      step(tr("같은 둘레를 네 변에 나누면 9예요","Four equal sides share 36, giving 9","36平均分给四条边，每条长9"),
        tr("정사각형의 둘레도 36이에요. 네 변의 길이가 같으므로 한 변은 36÷4＝9예요.","The square also has perimeter 36. Divide by its four equal sides to get 9.","正方形周长也是36。四条边相等，所以一条边长36÷4＝9。"),[66,421,646,524],
        [rect(71,431,168,516)],["36 ÷ 4 = 9"])
    ],practice(tr("한 변이 16 cm인 정삼각형과 둘레가 같은 정사각형이 있어요. 정사각형의 한 변은 몇 cm인가요?","An equilateral triangle of side 16 cm and a square have the same perimeter. What is the square's side length in centimetres?","一个边长16厘米的等边三角形与一个正方形周长相同。正方形边长是多少厘米？"),12,tr("둘레 48 cm를 정사각형의 네 변에 똑같이 나누면 12 cm예요.","Divide the common perimeter 48 cm by four to get 12 cm.","相同的周长是48厘米，平均除以4得12厘米。"))),
    lesson(3,"geometry","reflect-positions-and-orientations-across-a-fold",tr("접는 선에 대칭인 위치와 방향 비교하기","Compare locations and directions across a fold","比较沿折线对称后的图形位置和方向"),tr("접는 선에서 같은 거리만큼 떨어진 칸을 짝지어요. 왼쪽 도형을 뒤집었을 때 방향도 맞아야 해요.","Pair cells the same distance from the crease. The reflected shapes must also face the right way.","把离折线等距的格子配成对。还要检查图形翻过去后的朝向。"),[
      step(tr("위 세 도형은 위치와 방향이 모두 맞아요","The top three shapes match in position and direction","上面三个图形的位置和朝向都相符"),
        tr("가로 화살표는 좌우가 바뀌고, 위쪽 삼각형도 반대 방향으로 뒤집혀요. 아래로 향한 화살표는 왼쪽에서 오른쪽으로 옮겨도 그대로 아래를 가리켜요.","The horizontal arrow reverses, as does the upper triangle. The down arrow stays pointed down. Each lands on its match.","横箭头左右反向，上方三角形也翻到另一边。向下的箭头仍然向下。三个图形都能重合。"),[215,351,493,503],
        [line(353,355,353,501),rect(275,365,302,390),rect(406,365,432,390),rect(249,391,276,417),rect(431,391,458,417),rect(301,417,328,444),rect(380,417,406,444)]),
      step(tr("원은 위치가, 아래 삼각형은 방향이 달라요","The circle misses its cell and the bottom triangle faces the wrong way","圆的位置不对，最下面三角形的朝向不对"),
        tr("왼쪽 끝의 원은 오른쪽 끝으로 가지만 거기에는 원이 없어요. 맨 아래 삼각형은 칸은 맞아도 방향이 달라요. 정확히 겹치는 것은 세 개예요.","The circle misses its partner. The bottom triangles line up but face the same way before folding. Only three shapes match.","最左边的圆会落在最右一格，那里没有圆。最下方的三角形虽在对应格，方向却不同。正好重合的有三个。"),[217,351,494,509],
        [line(353,355,353,507),rect(456,442,484,469),[[380,495],[406,470],[406,495],[380,495]]],["3"])
    ],practice(tr("세로 접는 선의 왼쪽 두 칸에 오른쪽 화살표가 있어요. 접어서 겹치려면 오른쪽 두 칸에 어떤 화살표가 있어야 하나요? 왼쪽은 1, 오른쪽은 2예요.","An arrow points right in a cell two spaces left of a vertical fold. What direction would match it two spaces to the right? Enter 1 for left or 2 for right.","竖折线左边两格有个向右的箭头。与它重合的右边两格上的箭头应该朝哪边？左填1，右填2。"),1,tr("세로선을 기준으로 왼쪽과 오른쪽이 바뀌므로 왼쪽 화살표예요.","Reflection across the vertical line reverses left and right, so it points left.","沿竖折线翻过去，左右互换，所以应向左。"))),
    lesson(4,"geometry","subtract-the-interior-to-count-border-tables",tr("가운데 빈 정사각형을 빼 테두리의 탁자 수 구하기","Subtract the middle to count the tables on the border","减去中间空白，计算边框上的桌子数"),tr("가장 큰 모양에서 테두리의 두께는 한 칸이에요. 안쪽 빈 정사각형의 한 변은 몇 칸일까요?","The largest layout has a border one unit thick. How long is one side of its empty square?","最大的排列边框厚一格。中间空白正方形的边长是多少格？"),[
      step(tr("바깥은 7×7, 안쪽 빈 곳은 5×5예요","The outer square is 7×7 and the opening is 5×5","外面是7乘7，里面空白是5乘5"),
        tr("탁자 두께는 한 칸이에요. 길이 7인 바깥 정사각형에서 양쪽 한 칸씩을 빼면 빈 곳의 한 변은 5예요. 테두리 넓이는 49−25＝24예요.","The border is one unit thick. Remove one unit at both ends of a side of 7 to get an inner side of 5. The border has area 49−25＝24.","边框厚1格。外边长7，两头各减1，内边长是5。边框面积为49−25＝24。"),[379,329,523,494],
        [rect(393,342,511,459),rect(409,358,495,443)],["7 × 7 − 5 × 5 = 24"]),
      step(tr("탁자 하나가 두 칸을 차지해 12개가 필요해요","Each table covers two units, so there are twelve","每张桌子占两格，共需十二张"),
        tr("탁자 하나의 넓이는 2×1＝2예요. 테두리 넓이 24를 탁자 넓이 2로 나누면 12개예요.","One table has area 2×1＝2. Dividing the border area 24 by 2 gives 12 tables.","一张桌子的面积是2×1＝2。24除以2，需要12张。"),[65,626,645,726],
        [rect(301,632,406,723)],["24 ÷ 2 = 12"])
    ],practice(tr("9×9 정사각형 가장자리 한 줄을 2×1 탁자로 빈틈없이 채워요. 필요한 탁자는 몇 개인가요?","Tile the one-unit-wide border of a 9-by-9 square with 2-by-1 tables. How many tables are needed?","用2乘1的桌子铺满9乘9正方形的一格宽边框。需要几张桌子？"),16,tr("빈 곳은 7×7이에요. 테두리 81−49＝32를 2로 나누면 16개예요.","The hole is 7 by 7. The border has area 81−49＝32, giving 16 tables.","空白是7乘7。边框面积81−49＝32，除以2得16张。"))),
    lesson(5,"number","factor-the-product-and-read-the-table-headings",tr("곱의 약수쌍으로 곱셈표 머리글 찾기","Factor the product to find the table headings","用因数对找乘法表的行列标题"),tr("77이 있는 칸의 가로·세로 머리글은 무엇인가요?","Read the row and column headings for the cell containing 77.","先读含77的一格所在行列的标题。"),[
      step(tr("77은 두 수에 1씩 더한 값의 곱이에요","77 is the product of the two headings","77是两个标题数的乘积"),
        tr("77은 x＋1 열과 y＋1 행이 만나는 칸에 있어요. x와 y가 양의 정수라 두 머리글은 모두 2 이상이에요.","The 77 sits in column x＋1 and row y＋1. Both headings are at least 2 because x and y are positive integers.","77在x＋1列和y＋1行的交点。x和y都是正整数，因此两个标题数都至少为2。"),[279,351,425,506],
        [rect(376,453,416,496),line(398,382,398,431),line(316,475,362,475)],["(x + 1)(y + 1) = 77"]),
      step(tr("큰 약수 11이 x＋1이에요","The larger factor, 11, is x＋1","较大的因数11是x＋1"),
        tr("77의 약수쌍은 1과 77 또는 7과 11이에요. 1은 머리글에 쓸 수 없어요. x가 y보다 크므로 x＋1＝11이고, x는 10이에요.","The factor pairs of 77 are 1 and 77, or 7 and 11. Neither heading can be 1. Since x is larger, x＋1＝11 and x＝10.","77的因数对是1与77、7与11。标题不能用1。因为x较大，所以x＋1＝11，x＝10。"),[67,608,642,705],
        [rect(419,612,525,703)],["77 = 7 × 11","11 − 1 = 10"])
    ],practice(tr("양의 정수 a, b가 a>b이고 (a＋1)(b＋1)＝65예요. a는 얼마인가요?","Positive integers a and b satisfy a>b and (a＋1)(b＋1)＝65. What is a?","正整数a、b满足a>b，且(a＋1)(b＋1)＝65。a等于几？"),12,tr("1을 제외한 약수쌍은 5와 13이에요. a＋1＝13이므로 a＝12예요.","The factors greater than 1 are 5 and 13. Thus a＋1＝13 and a＝12.","大于1的两个因数是5与13，所以a＋1＝13，a＝12。"))),
    lesson(6,"algebra","factor-a-square-and-its-base-sum",tr("제곱과 원래 수의 합을 인수분해하기","Factor the sum of a number and its square","对一个数及其平方的和做因式分解"),tr("한 수를 n이라 두면 n의 제곱과 n의 합은 어떤 곱으로 묶을 수 있나요?","Call the number n. How can you factor the sum of its square and n?","用n表示这个数。它的平方与n的和可怎样因式分解？"),[
      step(tr("곱이 0이 되는 두 경우를 찾어요","Find the two cases in which the product is zero","找出乘积为0的两种情况"),
        tr("제곱과 원래 수의 합은 n(n＋1)이에요. 곱이 0이면 두 인수 중 하나가 0이므로 n은 0 또는 −1이에요.","Factor the sum as n(n＋1). A product is zero if a factor is zero, so n is 0 or −1.","把和分解为n(n＋1)。乘积为0时至少有一个因数为0，所以n可能为0或−1。"),[65,344,638,399],
        [line(125,397,405,397)],["n × n + n = n(n + 1) = 0"]),
      step(tr("절반보다 작은 수는 −1이에요","Only −1 is less than its half","只有−1小于它的一半"),
        tr("0의 절반은 0이라 ‘절반보다 작다’는 조건에 맞지 않아요. −1은 −2보다 크고 −1/2보다 작아서 두 조건에 모두 맞아요.","Zero equals its half, so it fails the strict inequality. The number −1 lies between −2 and −1/2, satisfying both conditions.","0等于它的一半，不符合严格小于的条件。−1大于−2，又小于−1/2，两项都符合。"),[63,437,642,540],
        [rect(184,443,290,536)],["−2 < −1 < −1/2"])
    ],practice(tr("음의 정수 n에 대해 n의 제곱과 3n의 합이 0이에요. n은 얼마인가요?","A negative integer n has square plus three times itself equal to zero. Find n.","负整数n的平方与3n之和等于0。求n。"),-3,tr("n(n＋3)＝0이라 0 또는 −3이에요. 음의 정수는 −3이에요.","Factoring gives n(n＋3)＝0. The negative solution is −3.","因式分解得到n(n＋3)＝0。负数解是−3。"))),
    lesson(7,"geometry","use-the-midpoint-diagonals-of-the-shaded-rhombus",tr("색칠한 마름모의 두 대각선 길이 비교하기","Find the two diagonals of the shaded rhombus","找出阴影菱形的两条对角线"),tr("가운데를 세로로 나누고 양옆의 작은 직사각형에서 대각선이 만나는 곳을 찾아요.","Split the big rectangle vertically. Find where the diagonals of each half meet.","把大长方形竖着分成两半，找出每一半两条对角线的交点。"),[
      step(tr("양옆 꼭짓점은 각각 작은 직사각형의 중심이에요","The left and right tips are the centres of the half-rectangles","左右顶点分别是两个小长方形的中心"),
        tr("가운데 세로선으로 두 직사각형을 만들면 색칠한 도형의 좌우 꼭짓점은 두 직사각형의 대각선 교점이에요. 두 교점 사이의 거리는 큰 직사각형 가로의 절반이에요.","A vertical midline makes two rectangles. The left and right tips are where their diagonals cross. Those crossing points are half the full width apart.","用竖直中线分成两个长方形，阴影的左右顶点分别是它们的对角线交点。两交点的距离是大长方形宽的一半。"),[256,369,451,506],
        [line(354,378,354,494),line(309,436,398,436),rect(304,431,313,441),rect(394,431,403,441)]),
      step(tr("넓이는 큰 직사각형의 4분의 1이에요","The shaded region is one quarter of the rectangle","阴影面积是大长方形的四分之一"),
        tr("마름모의 세로 대각선은 큰 직사각형의 높이와 같아요. 가로 대각선은 가로의 절반이에요. 두 대각선의 곱을 2로 나누면 전체의 4분의 1이에요.","The vertical diagonal equals the full height. The horizontal diagonal is half the width. Halve the product of the diagonals to get one quarter of the rectangle.","竖对角线等于长方形的高，横对角线等于宽的一半。两条对角线相乘再除以2，等于大长方形面积的四分之一。"),[254,365,454,508],
        [[[354,377],[398,436],[354,494],[309,436],[354,377]],line(309,436,398,436),line(354,377,354,494)],["1/2 × 1/2 = 1/4"])
    ],practice(tr("가로 12 cm, 세로 8 cm인 직사각형 안에 마름모가 있어요. 마름모의 두 대각선 길이가 각각 6 cm와 8 cm이면 마름모의 넓이는 몇 cm²인가요?","Inside a 12 cm by 8 cm rectangle, a rhombus has diagonals of 6 cm and 8 cm. What is its area in square centimetres?","12厘米乘8厘米的长方形内有一个菱形，两条对角线长6厘米和8厘米。菱形的面积是多少平方厘米？"),24,tr("두 대각선의 곱을 2로 나누면 6×8÷2＝24 cm²예요.","Halve the product of the diagonals: 6×8÷2＝24 square centimetres.","两条对角线相乘后除以2，6×8÷2＝24平方厘米。"))),
    lesson(8,"data","halve-two-bars-and-preserve-two",tr("막대 두 개만 절반으로 줄여 다시 비교하기","Halve exactly two bars and compare the new lengths","恰好把两条减半，比较新条长"),tr("지난주의 막대를 눈금 칸 수로 바꿔 써 보세요.","Read last week's four bar lengths in grid units.","用格数读出上周四条的长度。"),[
      step(tr("지난주의 길이는 4, 2, 2, 1이에요","Last week's lengths were 4, 2, 2 and 1","上周条长是4、2、2、1"),
        tr("눈금 수를 세면 위에서부터 4, 2, 2, 1이에요. 이번 주에는 이 가운데 정확히 두 개가 절반이 돼요.","Count the grid units: 4, 2, 2 and 1 from top to bottom. Exactly two of those lengths are halved this week.","从上到下数格，得到4、2、2、1。本周只把其中两条减半。"),[495,531,634,670],
        [line(512,563,615,563),line(513,588,564,588),line(513,614,564,614),line(513,639,540,639)],["4, 2, 2, 1"]),
      step(tr("4와 2 하나를 줄이면 C가 돼요","Halving 4 and one 2 gives C","把4与其中一个2减半就得到C"),
        tr("4는 2가 되고, 2 하나는 1이 돼요. 나머지 2와 1은 그대로라 길이 순서로 나열하면 2, 2, 1, 1이에요.","Halve 4 to get 2 and halve one 2 to get 1. The other 2 and 1 stay the same. Sorted by length, the result is 2, 2, 1 and 1.","4减半为2，一个2减半为1。另一个2和1保持不变。按长度排列为2、2、1、1。"),[302,703,406,857],
        [rect(311,752,399,837)],["2, 2, 1, 1"])
    ],practice(tr("길이가 10, 8, 6, 4인 막대 중 첫째와 셋째만 절반으로 줄여요. 다시 정렬하면 가장 긴 막대의 길이는 얼마인가요?","The bars have lengths 10, 8, 6 and 4. Halve the first and third bars. After sorting, what is the longest length?","四条长为10、8、6、4。只将第一条与第三条减半，排序后最长条是多少？"),8,tr("길이는 5, 8, 3, 4가 되므로 가장 긴 길이는 8이에요.","The new lengths are 5, 8, 3 and 4, so 8 is the longest.","新条长是5、8、3、4，所以最长是8。"))),
    lesson(9,"data","bound-candidates-using-the-uncounted-votes",tr("남은 표를 모두 받을 때 역전할 수 있는지 확인하기","Use the remaining votes to test who can still win","用未统计的选票判断谁还有机会获胜"),tr("90%에 해당하는 표를 먼저 더하고, 남은 10%의 표를 구해요.","Add the counted 90% first, then find the uncounted 10%.","先加总已经统计的90%，再计算剩下的10%。"),[
      step(tr("45표를 세었고 5표가 남아요","Forty-five votes are counted and five remain","已统计45票，还剩5票"),
        tr("현재까지 센 표의 합은 45표예요. 전체의 90%가 45표이므로 10%는 45÷9＝5표예요.","The counted votes total 45. They make up 90%, so the remaining 10% is 45÷9＝5 votes.","已统计的票数为45，占90%。所以剩余10%等于45÷9＝5票。"),[65,510,640,585],
        [line(194,579,622,579)],["14 + 11 + 10 + 8 + 2 = 45","45 ÷ 9 = 5"]),
      step(tr("현재 14표, 11표, 10표인 세 명이 가능해요","The candidates on 14, 11 and 10 can still win","现在得14票、11票和10票的三人仍可能获胜"),
        tr("14표인 후보가 앞서 있어요. 남은 5표를 한 후보에게 몰아주면 11과 10은 16과 15가 돼서 역전해요. 8과 2는 13과 7에 그쳐요.","The leader has 14. Giving all five remaining votes to the candidates on 11 or 10 would put them ahead at 16 or 15. The candidates on 8 and 2 can only reach 13 and 7.","领先者有14票。11票或10票的候选人若得到全部5票，可达16票或15票。8票与2票的候选人最多13票和7票。"),[65,510,631,588],
        [rect(193,521,451,580)],["11 + 5 = 16","10 + 5 = 15","8 + 5 = 13"])
    ],practice(tr("개표 중 세 후보가 18표, 13표, 10표를 얻었고 6표가 남았어요. 최다 득표로 단독 당선될 가능성이 있는 후보는 몇 명인가요?","Three candidates have 18, 13 and 10 votes, with six votes left. How many can still finish as the sole winner?","三位候选人得到18票、13票和10票，还剩6票。几位仍有可能以唯一最高票获胜？"),2,tr("13표 후보는 19표까지 가능하고 10표 후보는 16표까지만 가능해요. 지금 18표인 후보까지 두 명이에요.","The candidate on 13 can reach 19, but the one on 10 can reach only 16. The current leader can also win, so there are two.","13票可到19票，10票最高16票，加上目前领先者，共两人。"))),
    lesson(10,"geometry","compare-areas-on-right-triangle-sides",tr("직각삼각형 두 개의 정사각형 넓이 연결하기","Link the squares on two right triangles","利用两个直角三角形连接正方形面积"),tr("두 직각삼각형이 가운데 정사각형의 변을 어떤 변으로 쓰는지 살펴봐요.","Identify what the central square's side represents in each right triangle.","观察中间正方形的边在两个直角三角形中分别是哪一条边。"),[
      step(tr("가운데 정사각형은 넓이가 25예요","The central square has area 25","中间的正方形面积是25"),
        tr("왼쪽 직각삼각형의 빗변에 가운데 정사각형이 붙어 있어요. 빗변의 제곱은 다른 두 변의 제곱의 합이므로 넓이는 3＋22＝25예요.","The central square is on the left triangle's hypotenuse. Its area is the sum of the squares on the perpendicular sides: 3＋22＝25.","中间的正方形在左侧直角三角形的斜边上。两直角边上的正方形面积相加：3＋22＝25。"),[199,343,407,509],
        [line(314,381,314,468),line(284,391,314,381),line(284,391,314,468)],["3 + 22 = 25"]),
      step(tr("25에서 8을 빼면 17이에요","Subtract 8 from 25 to find 17","25减去8得到17"),
        tr("가운데 정사각형은 오른쪽 직각삼각형에서도 빗변에 붙어 있어요. 두 직각변에 붙은 정사각형 넓이의 합이 25이므로 물음표는 17이에요.","The central square is also on the right triangle's hypotenuse. The two leg squares add to 25. The missing area is 17.","中间的正方形也在右侧三角形的斜边上。两个直角边正方形总面积25，未知面积为17。"),[308,331,508,513],
        [line(399,382,399,468),line(399,382,442,409),line(442,409,399,468)],["25 − 8 = 17"])
    ],practice(tr("직각삼각형의 빗변 위 정사각형의 넓이가 58 cm², 한 직각변 위 정사각형의 넓이가 9 cm²예요. 다른 직각변 위 정사각형의 넓이는 몇 cm²인가요?","Squares on a right triangle's hypotenuse and one leg have areas 58 and 9 square centimetres. What is the area on the other leg?","直角三角形斜边及一条直角边上的正方形面积分别为58、9平方厘米。另一条直角边上的面积是多少平方厘米？"),49,tr("두 직각변 쪽 넓이의 합이 58이므로 모르는 넓이는 58−9＝49 cm²예요.","The two leg squares total 58, so the missing area is 58−9＝49 square centimetres.","两个直角边正方形的面积和为58，所以未知面积是49平方厘米。"))),
    lesson(11,"geometry","reflect-the-lenses-to-complete-two-semicircles",tr("겹친 조각을 옮겨 큰 원과 작은 원의 넓이 비교하기","Reflect the overlap pieces to compare circle areas","对称移动重叠部分，比较大小圆面积"),tr("원의 중심을 지나는 가로선을 기준으로 색칠한 겹침 조각을 반대편에 옮겨 봐요.","Reflect each shaded overlap in the horizontal line through the centres.","沿着经过圆心的水平线，把阴影重叠部分对称移到另一边。"),[
      step(tr("왼쪽 위 조각을 아래로, 오른쪽 아래 조각을 위로 옮겨요","Flip the left overlap down and the right overlap up","把左上重叠部分放到下方，右下重叠部分放到上方"),
        tr("중심선을 기준으로 왼쪽 위의 색칠 조각을 아래로 보내면 왼쪽 큰 반원의 빈틈이 채워져요. 오른쪽 아래 조각은 위로 보내 오른쪽 큰 반원의 빈틈을 채워요. 작은 반원 자리는 비워 둬요.","Reflect the upper left overlap down and the lower right overlap up. This fills the gaps in the two outer semicircles while leaving the small semicircles empty.","把左上阴影重叠部分向下翻，右下的向上翻。这样填满两侧大半圆中的缺口，小半圆部分继续留空。"),[190,382,523,560],
        [line(198,472,519,472),[[316,426],[316,521],[310,512]],[[400,516],[400,423],[406,433]]]),
      step(tr("큰 원 하나에서 작은 원 두 개를 빼요","Subtract two small circles from one large circle","一个大圆的面积减去两个小圆的面积"),
        tr("큰 반원 두 개는 반지름 2인 원 하나의 넓이와 같아요. 비워 둔 작은 반원 네 개는 반지름 1인 원 두 개와 같아서 색칠한 넓이는 2π예요.","The two large semicircles make one circle of radius 2. The four empty small semicircles make two circles of radius 1. The difference is 2π.","两个大半圆等于一个半径为2的大圆。四个留空的小半圆等于两个半径为1的小圆，面积差为2π。"),[191,380,525,561],
        [line(197,473,358,473),line(358,473,519,473),line(238,471,279,471),line(439,471,478,471)],["4π − 2π = 2π"])
    ],practice(tr("반지름 3 cm인 원의 넓이에서 반지름 1 cm인 원 두 개의 넓이를 빼요. 결과를 kπ cm²로 쓸 때 k는 얼마인가요?","Subtract the areas of two circles of radius 1 cm from that of a circle of radius 3 cm. If the result is kπ square centimetres, find k.","用半径3厘米的圆面积减去两个半径1厘米的圆的面积。若结果为kπ平方厘米，求k。"),7,tr("넓이는 9π−2π＝7π cm²여서 k＝7이에요.","The area is 9π−2π＝7π, so k＝7.","面积为9π−2π＝7π平方厘米，所以k＝7。"))),
    lesson(12,"counting","enumerate-paths-that-visit-each-hexagon-once",tr("한 번씩 지나는 벌집 경로를 빠짐없이 세기","Count paths that visit each cell once","数出每格只走一次的路线"),tr("X 다음 칸과 Y 바로 앞 칸이 정해져 있어요. 그 두 칸을 먼저 표시해요.","The first white cell after X and the last before Y are fixed. Mark them first.","X之后的第一格与Y之前的最后一格是固定的。先标出它们。"),[
      step(tr("A에서 시작하고 G에서 끝내요","The white-cell walk starts at A and ends at G","白格路线从A开始，在G结束"),
        tr("X의 이웃은 A뿐이고 Y의 이웃은 G뿐이에요. A에서 G로 바로 가면 나머지 칸을 지나지 못하므로 둘째로 갈 칸은 B나 C예요.","X only meets A and Y only meets G. Going from A straight to G would miss the other cells, so the second cell must be B or C.","X只与A相邻，Y只与G相邻。若从A直接到G，会漏掉其他格。因此第二格只能是B或C。"),[291,346,423,495],
        [line(319,377,337,407),line(372,407,390,377),line(337,407,319,438),line(337,407,354,438)],[],[[337,407,"A"],[319,438,"B"],[354,438,"C"],[337,469,"D"],[372,469,"E"],[390,438,"F"],[372,407,"G"]]),
      step(tr("B로 가면 가운데 C를 넣는 자리가 네 곳이에요","After B, there are four places to insert C","先到B时，有四个位置可插入C"),
        tr("C를 잠시 빼면 바깥쪽은 B, D, E, F, G 순서예요. C는 이 다섯 칸 모두와 이웃하므로 그 사이 네 곳 중 한 곳에 들를 수 있어요.","Leave C aside for a moment. The rim then runs B, D, E, F, G. C touches all five, so it can be inserted in any of the four gaps.","暂不考虑C，外围顺序是B、D、E、F、G。C与这五格都相邻，可插入任一处，共四处。"),[290,346,426,495],
        [[[337,407],[319,438],[337,469],[372,469],[390,438],[372,407]]],["B → D → E → F → G"],[[337,407,"A"],[319,438,"B"],[354,438,"C"],[337,469,"D"],[372,469,"E"],[390,438,"F"],[372,407,"G"]]),
      step(tr("C로 먼저 가면 나머지 한 길뿐이에요","Taking C second leaves only one path","第二格走C时只有一条路线"),
        tr("C를 이미 지났으면 바깥쪽에서 G에 마지막으로 도착하려면 B, D, E, F, G 순으로 가야 해요. 따라서 전체는 4＋1＝5가지예요.","With C already visited, the only rim order that ends at G is B, D, E, F, G. The total is 4＋1＝5 paths.","C已走过时，要以G为最后一格，只能沿外围按B、D、E、F、G走。因此共有4＋1＝5条路线。"),[287,345,428,497],
        [[[319,377],[337,407],[354,438],[319,438],[337,469],[372,469],[390,438],[372,407],[390,377]]],["4 + 1 = 5"])
    ],practice(tr("다섯 칸이 A–B–D–E–G 순으로 이어져 있어요. 가운데 칸 C는 이 다섯 칸과 모두 이웃해요. A에서 G까지 가는 동안 A–B–D–E–G의 순서를 지키며 C를 한 번 들르는 방법은 몇 가지인가요?","Five rooms form a path A–B–D–E–G. Room C touches all five. Keep the order A–B–D–E–G and visit C once between A and G. How many routes can you take?","五间房依次为A、B、D、E、G。C与这五间都相邻。从A到G保持这五间的次序并经过C一次，有几条路线？"),4,tr("다섯 칸 사이의 네 곳에 C를 하나씩 넣을 수 있어요.","Insert C in any one of the four gaps between the five rooms.","五间房之间有四个空位，每个位置都可插入C。"))),
    lesson(13,"number","use-the-largest-two-consecutive-ages",tr("가장 나이 많은 두 사람의 나이로 합 구하기","Use the two oldest ages to find the total","用最大的两个年龄求总和"),tr("가장 나이 많은 사람에게도 자기 형제자매 중 가장 나이가 많은 사람을 물었어요.","Consider what the oldest person answers when asked about their oldest sibling.","想想年龄最大的人被问起自己最年长的兄弟姐妹时会怎样回答。"),[
      step(tr("다섯 명은 같은 답을 하고, 맏이는 1 작은 수를 말해요","Five give the same age; the oldest gives one less","五人回答同一个年龄，最年长者回答小一岁的年龄"),
        tr("맏이의 나이를 n이라 두면 나머지 다섯 명은 n이라고 답해요. 맏이에게는 둘째가 가장 나이 많은 형제자매이므로 n−1이라고 답해요.","Let the oldest age be n. The other five say n. The oldest names the next-oldest sibling, whose age is n−1.","设最年长的人为n岁，其余五人都回答n。最年长者回答第二年长的年龄，即n−1。"),[62,367,640,450],
        [line(278,413,552,413)],["5n + (n − 1) = 6n − 1"]),
      step(tr("합에 1을 더하면 6의 배수여야 해요","Adding one to the total must give a multiple of six","总和加1必须是6的倍数"),
        tr("보기의 합에 1을 더해 봐요. 205에 1을 더한 206만 6으로 나누어떨어지지 않아요.","Add 1 to each possible total. Only 205 gives a number, 206, that is not divisible by 6.","把每个选项加1。只有205加1得到的206不能被6整除。"),[64,472,650,573],
        [rect(420,477,526,567)],["205 + 1 = 206"])
    ],practice(tr("네 형제의 나이가 서로 다른 연속한 정수예요. 가장 나이 많은 형제의 나이를 한 명씩 물었더니 네 답의 합이 59였어요. 맏이는 몇 살인가요?","Four siblings have consecutive whole-number ages. Each reports the age of their oldest sibling. Their answers total 59. How old is the oldest?","四兄弟的年龄是连续整数。每人说出自己最年长兄弟的年龄，四个答案的和是59。年龄最大的是几岁？"),15,tr("맏이의 나이가 n이면 합은 4n−1이에요. 60÷4＝15살이에요.","The total is 4n−1, where n is the oldest age. It is 60÷4＝15.","设年龄最大的是n，答案和是4n−1。因此60÷4＝15岁。"))),
    lesson(14,"number","follow-equal-groups-through-repeated-removals",tr("남은 타일을 다시 세어 제거하는 규칙 찾기","Track the tiles through successive removals","逐轮数清剩下的砖块"),tr("처음 타일을 연속한 여섯 개씩 묶으면, 첫 번째 사람이 각 묶음에서 몇 개를 빼나요?","Group the original tiles into sixes. How many does the first person remove from each group?","把原先的砖每六块分一组。第一个人从每组取走几块？"),[
      step(tr("여섯 개씩 337묶음이에요","There are 337 groups of six","六块一组，有337组"),
        tr("2022는 6×337이에요. 처음에 여섯 번째를 뺀 뒤 각 묶음에 다섯 개가 남아요. 다시 다섯 번째를 빼면 각 묶음에서 네 개가 남아요.","2022 is 6×337. Remove every sixth tile and each group has five left. Remove every fifth of the remaining tiles and each group has four left.","2022＝6×337。先每六块取一块，每组剩五块。再从剩下的每五块取一块，每组剩四块。"),[63,400,646,470],
        [line(407,425,602,425),line(172,451,392,451)],["2022 ÷ 6 = 337"]),
      step(tr("마지막에는 묶음마다 세 개가 남아요","Each group ends with three tiles","最后每组剩三块"),
        tr("네 번째 타일을 한 번 더 빼면 묶음마다 세 개가 남아요. 따라서 마지막으로 치우는 수는 337×3＝1011개예요.","Removing every fourth tile leaves three per group. The last person removes 337×3＝1011 tiles.","再从剩下的每四块取一块，每组就剩三块。最后一个人取走337×3＝1011块。"),[62,528,650,632],
        [rect(417,533,526,625)],["337 × 3 = 1011"])
    ],practice(tr("타일 60개를 일렬로 놓았어요. 매 다섯 번째를 빼고, 남은 줄에서 다시 매 네 번째를 빼면 몇 개가 남나요?","Sixty tiles are in a line. Remove every fifth, then every fourth of those that remain. How many tiles remain?","60块砖排成一行。先每五块取一块，再从剩下的每四块取一块。还剩几块？"),36,tr("처음 다섯 개씩 12묶음이 있고, 두 번 제거하면 묶음마다 세 개 남으므로 36개예요.","Each of the twelve original groups of five leaves three, for 36.","原有12组，每组五块。两轮后各剩三块，共36块。"))),
    lesson(15,"number","compare-absolute-differences-on-a-number-line",tr("두 방향의 나이 차를 수직선에서 비교하기","Check age differences in both directions","在数轴上比较两边的年龄差"),tr("75와 81은 78에서 같은 거리만큼 떨어져 있어요. 78에 가까운 왼쪽과 오른쪽을 살펴봐요.","75 and 81 are equally far from 78. Check just to the left and right of 78.","75与81离78一样远。查看78左右相邻的年龄。"),[
      step(tr("77이면 세 차가 2, 1, 4예요","Age 77 gives gaps of 2, 1 and 4","77岁的三个差是2、1、4"),
        tr("77은 75보다 2 크고 78보다 1 작고 81보다 4 작아요. 따라서 77살이 조건에 맞아요.","77 is 2 above 75, 1 below 78 and 4 below 81. So 77 is possible.","77比75大2，比78小1，比81小4。因此77岁符合。"),[65,435,640,526],
        [line(375,450,510,450),line(308,477,389,477)],["|77 − 75| = 2","|77 − 78| = 1","|77 − 81| = 4"]),
      step(tr("79도 조건에 맞아 하나로 정할 수 없어요","Age 79 also works, so the age is undetermined","79岁也符合，所以无法确定唯一年龄"),
        tr("79와 75, 78, 81의 차는 4, 1, 2예요. 77살과 79살이 둘 다 가능해요.","The gaps from 79 to 75, 78 and 81 are 4, 1 and 2. Both 77 and 79 fit.","79与75、78、81的差依次为4、1、2。77岁和79岁都符合。"),[64,568,647,670],
        [rect(183,573,289,661),rect(301,573,409,661)],["77, 79"])
    ],practice(tr("어떤 수와 20의 차는 2이고, 17과의 차는 1 또는 5예요. 두 조건을 만족하는 정수는 몇 개인가요?","A number is 2 away from 20 and either 1 or 5 away from 17. How many integers meet both conditions?","一个数离20相差2，离17相差1或5。满足两个条件的整数有几个？"),2,tr("18과 22는 20에서 2씩 떨어져 있고, 17과의 차는 1과 5예요.","18 and 22 are both 2 from 20, and 1 and 5 from 17.","18和22都离20相差2，分别离17相差1与5。"))),
    lesson(16,"geometry","derive-the-side-ratio-from-a-rectangle-tiling",tr("합동인 작은 직사각형을 맞춰 큰 직사각형의 비 구하기","Use congruent tiles to find the large rectangle’s ratio","利用全等小长方形求大长方形的边长比"),tr("가운데 부분에서는 긴 변 두 개와 짧은 변 세 개가 같은 높이를 만들어요.","In the middle of the tiling, two long sides reach the same height as three short sides.","在图案的中部，两条长边与三条短边叠起来一样高。"),[
      step(tr("작은 직사각형의 긴 변과 짧은 변의 비는 3 대 2예요","Each small tile has sides in the ratio 3 to 2","小长方形长边与短边的比为3比2"),
        tr("윗줄 아래만 보면 왼쪽 세로 타일 두 개의 높이와 가운데 가로 타일 세 개의 높이가 같아요. 두 긴 변과 세 짧은 변이 같으므로 긴 변을 3, 짧은 변을 2로 놓아요.","Below the top row, two upright tiles are as tall as three sideways ones. Twice the long side equals three short sides, so use 3 and 2 as their lengths.","顶行下面，两块竖放的小长方形与三块横放的等高。两条长边等于三条短边，所以长边取3、短边取2。"),[248,336,445,507],
        [line(278,388,278,486),line(309,388,309,486),line(309,421,357,421),line(309,454,357,454)],["2 × 3 = 3 × 2"]),
      step(tr("AD는 8, DC는 9에 해당해요","AD measures 8 units and DC measures 9","AD长8份，DC长9份"),
        tr("AD는 윗줄의 짧은 변 하나와 아래의 긴 변 두 개를 더해 8이에요. DC는 긴 변 세 개라 9예요.","AD is one short side above two long sides, for 8. DC is three long sides, for 9.","AD由一条短边与两条长边组成，得8。DC是三条长边，得9。"),[246,334,447,504],
        [line(278,357,422,357),line(278,357,278,486)],["2 + 2 × 3 = 8","8/9"])
    ],practice(tr("작은 직사각형의 긴 변이 짧은 변의 두 배예요. 한 변은 긴 변 세 개, 다른 변은 짧은 변 네 개 길이인 큰 직사각형의 두 변 길이의 비를 약분했어요. 큰 수는 무엇인가요?","A tile’s long side is twice its short side. A large rectangle has one side of three long lengths and one of four short lengths. What is the larger number in the simplified ratio?","小长方形的长是宽的两倍。一个大长方形两边分别等于三条长边、四条短边。边长比约成最简后，较大的数是多少？"),3,tr("긴 변을 2, 짧은 변을 1로 보면 6 대 4라서 3 대 2예요.","Use 2 for a long side and 1 for a short one. The ratio 6 to 4 simplifies to 3 to 2.","长边取2、短边取1，6比4化成3比2。"))),
    lesson(17,"number","combine-opposite-speeds-before-the-turn",tr("반대 방향으로 달릴 때 만나는 시간과 결승 시간 구하기","Find the meeting time and finishing times","求反向跑步的相遇时间与到终点的时间"),tr("처음 만나기까지 두 동물이 달린 거리의 합은 트랙 한 바퀴와 같아요.","At the meeting, the two animals have run a combined distance of one lap.","第一次相遇时，两只动物跑过的路程之和为一整圈。"),[
      step(tr("50초 뒤에 처음 만나요","They first meet after 50 seconds","50秒后第一次相遇"),
        tr("반대 방향이라 1초마다 두 동물의 거리 합이 10＋1＝11 m씩 늘어요. 550 m를 합한 속력으로 나누면 50초예요.","In opposite directions, they cover 10＋1＝11 m between them each second. Dividing 550 by 11 gives 50 seconds.","反向跑时，每秒合计跑10＋1＝11米。550除以11得50秒。"),[66,385,642,457],
        [line(165,417,324,417),line(94,441,353,441)],["550 ÷ (10 + 1) = 50"]),
      step(tr("고슴도치는 100초, 토끼는 55초에 결승선에 와요","The hedgehog finishes in 100 seconds; the rabbit in 55","刺猬100秒到终点，兔子55秒到终点"),
        tr("고슴도치는 50초 동안 간 길을 돌아오는 데 50초가 더 걸려요. 토끼는 한 바퀴를 550÷10＝55초에 돌아서 시간 차는 45초예요.","The hedgehog retraces its first 50 seconds, taking 50 more. The rabbit laps in 550÷10＝55 seconds. The gap is 45 seconds.","刺猬沿原路返回还需50秒。兔子跑一圈需550÷10＝55秒。两者相差45秒。"),[64,531,647,671],
        [line(157,588,563,588)],["50 + 50 = 100","100 − 55 = 45"])
    ],practice(tr("두 사람이 둘레 180 m인 트랙에서 반대 방향으로 5 m/s, 1 m/s로 출발해요. 느린 사람이 처음 만났을 때 돌아서 출발점으로 되돌아온다면 두 사람의 도착 시간 차는 몇 초인가요?","Two runners leave in opposite directions on a 180 m track at 5 and 1 m/s. The slower one turns back at the first meeting and retraces the route. How many seconds separate their finishes?","两人从长180米的环道同处反向出发，速度为每秒5米和1米。较慢的人初次相遇后原路返回。两人到达起点时间相差几秒？"),24,tr("30초에 만나 느린 사람은 60초, 빠른 사람은 36초에 들어와요. 차이는 24초예요.","They meet at 30 seconds. The slower runner takes 60 seconds and the faster takes 36, a gap of 24 seconds.","30秒相遇，慢者用60秒，快者用36秒，相差24秒。"))),
    lesson(18,"geometry","find-a-trapezoid-base-from-an-equal-area",tr("같은 넓이 조건으로 사다리꼴의 윗변 구하기","Find the trapezium’s top side from its area","用相等面积求梯形的上底"),tr("V, S, U, W를 차례로 이은 도형에서 평행한 변과 높이를 찾아요.","Find the parallel sides and height of the trapezium VSUW.","找出梯形VSUW的两条平行边和高。"),[
      step(tr("사다리꼴의 높이와 아랫변은 모두 1/2 cm예요","The trapezium has height and lower side of 1/2 cm","梯形的高和下底均为1/2厘米"),
        tr("U는 오른쪽 변의 중점이라 SU가 1/2 cm예요. W는 정사각형의 중심이므로 UW도 1/2 cm예요. 이 사다리꼴의 넓이는 전체의 1/3이에요.","U is the midpoint, so SU is 1/2 cm. W is the square’s centre, so UW is 1/2 cm. The trapezium covers one third of the square.","U是右边的中点，SU为1/2厘米。W是正方形的中心，UW也是1/2厘米。梯形面积等于正方形的三分之一。"),[268,378,452,556],
        [line(423,411,423,478),line(356,478,423,478),line(319,411,423,411)],["1/3"]),
      step(tr("두 밑변 합 4/3에서 1/2을 빼요","Subtract 1/2 from the combined base length of 4/3","用两底之和4/3减去1/2"),
        tr("사다리꼴 넓이는 두 밑변 합에 높이 1/2을 곱한 뒤 2로 나눈 값이에요. 넓이가 1/3이므로 두 밑변 합은 4/3이고 SV는 5/6 cm예요.","The area is the sum of the parallel sides times 1/2, divided by 2. An area of 1/3 gives a side sum of 4/3, so SV is 5/6 cm.","梯形面积等于两底之和乘以1/2再除以2。面积是1/3，两底之和即4/3，所以SV为5/6厘米。"),[263,380,454,554],
        [[[319,411],[423,411],[423,477],[356,477],[319,411]]],["4/3 − 1/2 = 5/6"])
    ],practice(tr("높이가 4 cm이고 넓이가 26 cm²인 사다리꼴의 한 밑변이 5 cm예요. 다른 밑변 길이는 몇 cm인가요?","A trapezium of height 4 cm has area 26 square centimetres. One parallel side is 5 cm. How long is the other side?","梯形的高是4厘米，面积26平方厘米，一条底边为5厘米。另一条底边长多少厘米？"),8,tr("두 밑변 합은 26×2÷4＝13이므로 다른 밑변은 13−5＝8 cm예요.","The two parallel sides total 26×2÷4＝13. The other is 13−5＝8 cm.","两底和为26×2÷4＝13厘米，另一底为13−5＝8厘米。"))),
    lesson(19,"counting","balance-trees-across-three-paths",tr("세 산책로 양쪽에 나무를 같은 수로 배치하기","Balance the trees across three paths","让三条小路的两边树数都相等"),tr("기존 나무와 세 산책로 모두를 사이에 두고 반대편인 구역이 있는지 확인해요.","Is there a region across all three paths from the existing tree?","有没有一个区域，相对于现有的树同时在三条小路的另一边？"),[
      step(tr("나무 한 그루로는 세 길의 양쪽을 맞출 수 없어요","One new tree cannot balance all three paths","只加一棵树不能平衡三条小路"),
        tr("전체 나무 수는 짝수여야 해요. 기존 나무의 반대편은 길마다 A·B·E, E·F·G, A·C·F예요. 세 묶음 모두에 들어가는 곳은 없어요.","The total must be even. Across the three paths from the original tree are A–B–E, E–F–G, and A–C–F respectively. No region belongs to all three.","树的总数必须是偶数。沿三条路看，原树对面分别是A、B、E，E、F、G，和A、C、F。没有一个区域同时属于三组。"),[278,362,432,514],
        [rect(282,367,422,504),rect(345,413,364,438)],[],[[308,383,"A"],[394,388,"B"],[308,430,"C"],[404,432,"E"],[307,486,"F"],[380,482,"G"]]),
      step(tr("위쪽 왼편, 오른쪽, 아래쪽 왼편에 한 그루씩 심어요","Plant one at the upper left, right and lower left","在左上、右边与左下各种一棵"),
        tr("표시한 세 곳에 심으면 각 길을 기준으로 새 나무 두 그루가 기존 나무의 반대쪽, 한 그루는 같은 쪽에 있어요. 어느 길에서나 두 그루씩이에요.","Plant at the three marked spots. Across each path, two new trees are opposite the old tree and one is on its side. Every path then has two trees on each side.","在三个标记处各种一棵。对每条路，新增的两棵在原树另一边，一棵在同一边，所以每条路两边各两棵。"),[278,362,431,514],
        [rect(300,375,319,388),rect(401,422,416,440),rect(300,480,318,494)],["2 + 2 = 4"])
    ],practice(tr("서로 교차하는 직선 길 두 개가 공원을 네 구역으로 나눠요. 나무 한 그루가 길 위가 아닌 한 구역에 있어요. 두 길 각각의 양쪽 나무 수를 같게 하려면 최소 몇 그루를 더 심어야 하나요?","Two straight paths cross and split a park into four regions. One tree is inside a region. What is the fewest trees to add so that each path has equal counts on its two sides?","两条交叉的直路把公园分成四区。一棵树在某一区内。要使每条路两边树数相等，最少再种几棵？"),1,tr("두 길 모두를 건너는 맞은편 구역에 한 그루를 심으면 두 조건이 맞아요.","One tree in the opposite region lies across both paths and balances them.","在两条路都要跨过的对面区域种一棵，即可平衡两条路。"))),
    lesson(20,"counting","choose-interleaving-positions-for-ordered-rings",tr("같은 손가락에 낀 반지의 순서를 지켜 세기","Count removals while preserving the order on one finger","数取下戒指的顺序时保留同一手指上的先后"),tr("같은 손가락의 반지 세 개는 어떤 순서로 빼야 하나요?","What order must the three rings on the same finger be removed in?","同一根手指上的三枚戒指必须按什么顺序取下？"),[
      step(tr("한 손가락의 세 반지는 끝에 가까운 것부터 빼요","The three stacked rings must come off from the tip down","叠戴的三枚要从靠指尖的先取"),
        tr("한 손가락에 있는 세 반지는 순서가 정해져 있어요. 나머지 두 반지는 각각 다른 손가락에 있으므로 두 순서가 모두 가능해요.","The three rings on one finger must come off in order. The other two are on separate fingers and can come off in either order.","同一手指上的三枚取下次序固定。另两枚分别在不同的手指上，可以任意先后。"),[277,340,417,536],
        [rect(306,408,332,439),rect(285,423,308,440),rect(332,421,355,439)]),
      step(tr("지정된 두 반지의 차례를 고르면 모두 20가지예요","Choose positions for the two separate rings: 20 orders","安排另两枚戒指的次序，共20种"),
        tr("낱개 반지 하나의 차례는 다섯 곳, 다른 하나는 남은 네 곳 중 골라요. 나머지 세 곳에는 같은 손가락의 반지를 정해진 순서로 넣어요.","One separate ring has five possible positions. The other has four remaining positions. Fill the other three in their forced order.","一枚单独的戒指可占五个位置中的一个，另一枚可选余下四个。其余三个位置按固定顺序安排。"),[63,619,648,721],
        [rect(183,622,291,720)],["5 × 4 = 20"])
    ],practice(tr("한 손가락에 반지 두 개가 있고 다른 손가락에 한 개가 있어요. 한 번에 한 개씩 빼는 순서는 몇 가지인가요?","Two rings are stacked on one finger and one is on another. How many orders are possible when removing one ring at a time?","一根手指戴两枚戒指，另一根戴一枚。每次取下一枚，共有几种顺序？"),3,tr("혼자 있는 반지를 첫째, 둘째, 셋째 중 어느 때 빼도 나머지 둘의 순서는 정해져 있어요.","The single ring can be first, second or third. The other two have a fixed order.","单独的一枚可在第1、第2或第3取下，另两枚次序固定。"))),
    lesson(21,"geometry","compare-the-side-lengths-of-two-inscribed-squares",tr("직각이등변삼각형 속 두 정사각형의 넓이 비교하기","Compare two squares in congruent right isosceles triangles","比较全等等腰直角三角形中的两个正方形"),tr("P에서는 한 직각변을 두 조각으로, R에서는 빗변을 세 조각으로 나누어 봐요.","In the left figure split a leg into two parts. In the right figure split the hypotenuse into three parts.","分别观察左图的一条直角边分成两段、右图的斜边分成三段。"),[
      step(tr("P의 한 변은 삼각형의 직각변 길이의 절반이에요","P’s side is half the length of a triangle leg","P的边长是三角形直角边的一半"),
        tr("P 오른쪽에 남은 작은 삼각형도 직각이등변삼각형이에요. 그 가로 길이가 P의 높이와 같아서 큰 삼각형의 아래 변은 P의 한 변의 두 배예요.","The small triangle to the right of P is also right isosceles. Its base equals P’s height, so the large triangle’s base is twice P’s side.","P右边剩下的小三角形也是等腰直角三角形。其底等于P的高，因此大三角形底边是P边长的两倍。"),[186,327,357,497],
        [line(200,486,273,486),line(273,486,346,486),line(273,413,273,486)],["4 × 45 = 180"]),
      step(tr("R의 한 변은 큰 삼각형의 빗변의 1/3이에요","R’s side is one third of the large hypotenuse","R的边长是大三角形斜边的三分之一"),
        tr("빗변 양끝에 있는 작은 직각이등변삼각형의 직각변은 R의 한 변과 같아요. 큰 빗변의 제곱은 2×180＝360이고, 그 1/3의 제곱인 R의 넓이는 40이에요.","The small isosceles triangles at both ends have legs equal to R’s side. The full hypotenuse has square 360. R’s side is one third of it, so its area is 40.","斜边两端的小等腰直角三角形，其直角边等于R的边长。大斜边的平方是360。R边长是其三分之一，面积为40。"),[386,330,552,498],
        [line(397,341,444,388),line(445,390,492,437),line(494,439,542,486)],["2 × 180 ÷ 9 = 40"])
    ],practice(tr("왼쪽 배치의 정사각형 P의 넓이가 18일 때 같은 두 배치에서 오른쪽 정사각형 R의 넓이는 얼마인가요?","With the same two arrangements, suppose P has area 18. What is the area of R?","保持这两种放法，若P的面积是18，R的面积是多少？"),16,tr("R의 넓이는 P의 8/9이므로 18×8/9＝16이에요.","The ratio of areas is 8/9, giving 18×8/9＝16.","面积比为8/9，所以18×8/9＝16。"))),
    lesson(22,"number","bound-a-team-score-from-the-number-of-decided-matches",tr("승패가 난 경기 수로 우승팀의 최고 점수 구하기","Use the number of wins to bound the champion’s score","用分出胜负的场数求冠军的最高得分"),tr("무승부와 승패가 난 경기에서 두 팀이 함께 받는 점수는 각각 얼마인가요?","How many points do the two teams earn altogether in a draw and in a decided match?","一场平局与一场分出胜负的比赛，两队合计分别得几分？"),[
      step(tr("승패가 난 경기는 다섯 경기예요","Only five matches had a winner","只有五场比赛分出了胜负"),
        tr("8팀이 한 번씩 만나 28경기를 해요. 모두 비기면 합이 56점이에요. 승패가 난 경기마다 1점이 더해져 61점이므로 다섯 경기만 승패가 났어요.","Eight teams play 28 matches. All draws would give 56 total points. A decided match adds one, so reaching 61 takes five decided matches.","八队共赛28场。全是平局时总分56。每场分出胜负多1分，因此总分61表示五场有胜负。"),[65,424,641,547],
        [line(218,444,369,444),line(175,515,569,515)],["8 × 7 ÷ 2 = 28","61 − 2 × 28 = 5"]),
      step(tr("우승팀이 5승 2무를 하면 17점이에요","Five wins and two draws give 17 points","五胜两平可得17分"),
        tr("한 팀은 일곱 경기를 해요. 승리할 수 있는 경기는 최대 다섯이므로, 다섯 경기를 모두 이기고 나머지 둘을 비길 때 최고인 17점이에요.","A team plays seven matches. It can take all five wins and draw the other two, giving the maximum of 17.","每队赛七场。拿下全部五场有胜负的比赛，其余两场打平，就得到最高的17分。"),[64,607,646,701],
        [rect(419,613,527,698)],["5 × 3 + 2 × 1 = 17"])
    ],practice(tr("네 팀이 서로 한 번씩 경기를 해요. 이기면 3점, 비기면 양쪽 1점, 지면 0점이에요. 모든 팀의 점수 합이 14점이면 한 팀은 최대 몇 점을 받을 수 있나요?","Four teams play each other once. A win earns 3 points, a draw earns 1 each and a loss earns 0. If the total is 14, what is the highest possible score for one team?","四队进行单循环赛。胜3分、平各1分、负0分。所有队总得分14分，一队最高可能得几分？"),7,tr("총 6경기의 무승부 기준은 12점이므로 승패가 난 경기는 두 경기예요. 한 팀이 2승 1무로 7점을 받아요.","Six draws would give 12 total points. Two matches had winners, so a team can win twice and draw once for 7.","六场全平应是12分，因此两场有胜负。一队两胜一平可得7分。"))),
    lesson(23,"number","subtract-two-totals-with-a-fixed-difference-per-person",tr("사람마다 같은 차이를 이용해 인원 구하기","Use the constant per-person difference to count people","用每人的固定差值求人数"),tr("세 역할에서 받은 은화와 금화 개수의 차이를 각각 계산해요.","Find the difference between silver and gold coins for each role.","分别求三个角色所获银币与金币的数量差。"),[
      step(tr("누구나 은화를 금화보다 다섯 개 더 받아요","Everyone gets five more silver coins than gold coins","每人所得银币都比金币多五枚"),
        tr("간부는 10−5, 선원은 8−3, 견습 선원은 6−1이에요. 어느 역할이나 은화가 다섯 개 더 많아요.","The differences are 10−5, 8−3 and 6−1. In every role the silver count is five greater.","三种角色的差分别是10−5、8−3、6−1。不论角色，银币都多五枚。"),[63,403,646,503],
        [line(231,449,472,449),line(96,474,611,474)],["10 − 5 = 8 − 3 = 6 − 1 = 5"]),
      step(tr("전체 차이 400을 5로 나누면 80명이에요","Divide the total difference of 400 by five","总差400除以5，得到80人"),
        tr("은화 600개와 금화 200개의 차이는 400개예요. 사람 한 명당 차이가 다섯 개씩이라 80명이에요.","The 600 silver coins exceed the 200 gold coins by 400. Five extra per person gives 80 people.","600枚银币比200枚金币多400枚。每人多五枚，所以有80人。"),[66,531,649,626],
        [rect(419,537,526,624)],["(600 − 200) ÷ 5 = 80"])
    ],practice(tr("모두가 흰 구슬을 파란 구슬보다 세 개씩 더 받았어요. 흰 구슬이 모두 90개, 파란 구슬이 모두 54개면 몇 명이 받았나요?","Everyone gets three more white beads than blue beads. There are 90 white and 54 blue beads in total. How many people are there?","每人得到的白珠比蓝珠多三颗。白珠共90颗，蓝珠共54颗，一共有几人？"),12,tr("전체 차이는 36개예요. 36÷3＝12명이에요.","The total difference is 36. Divide by 3 to get 12 people.","总数相差36，36÷3＝12人。"))),
    lesson(24,"geometry","group-surface-squares-at-the-cube-vertices",tr("정육면체 꼭짓점마다 만나는 작은 칸으로 묶기","Group the surface tiles at each cube vertex","按大正方体顶点给小方格分组"),tr("큰 정육면체의 한 꼭짓점에 작은 정사각형 세 칸이 만나요. 세 칸에서 같은 무늬를 쓸 수 있나요?","Three small squares meet at a corner of the large cube. Can any two have the same mark?","大正方体的一个顶点处有三个小方格相遇。其中两格能用同一图案吗？"),[
      step(tr("한 꼭짓점에서는 세 무늬가 하나씩 있어요","Each corner has one of each symbol","每个顶点处三种图案各有一个"),
        tr("한 꼭짓점에 닿는 세 칸을 보면 어떤 두 칸도 모서리를 공유해요. 세 칸에는 원, 네모, X가 하나씩 들어가야 해요.","At a corner, every pair of the three tiles shares an edge. They must show one circle, one square and one X.","同一顶点处的三格两两共边，因此圆、方形、X图案各出现一次。"),[256,396,452,570],
        [[[351,432],[384,440],[411,423]],[[326,451],[383,465],[412,443]],line(384,439,383,513)]),
      step(tr("꼭짓점이 여덟 개여서 세 무늬 모두 여덟 개예요","Eight corners give eight of each mark","八个顶点使每种图案都恰有八个"),
        tr("작은 칸마다 큰 꼭짓점 하나에만 닿아요. 따라서 여덟 꼭짓점을 따라 세면 각 무늬가 정확히 여덟 개예요. 이 수를 모두 만족하는 조합은 보기에 없어요.","Each small tile belongs to exactly one large corner. The eight corners give exactly eight of each symbol. None of the listed combinations has that count.","每个小方格只对应一个大顶点。按八个顶点计数，每种图案恰有八个，选项中没有这样的组合。"),[68,726,647,934],
        [rect(74,894,642,932)],["8, 8, 8"])
    ],practice(tr("같은 2×2×2 정육면체 표면에 동그라미, 세모, 네모를 같은 조건으로 그렸어요. 동그라미와 세모가 그려진 칸을 합하면 몇 칸인가요?","Mark the surface of a 2-by-2-by-2 cube with circles, triangles and squares, with different marks on edge neighbours. How many circles and triangles are there altogether?","在2乘2乘2正方体表面画圆、三角和方形，共边格图案不同。圆与三角合计多少个？"),16,tr("큰 꼭짓점마다 동그라미와 세모가 한 개씩이라 8×2＝16개예요.","Each large corner contributes one circle and one triangle, giving 8×2＝16.","每个大顶点各贡献一个圆和一个三角，共8×2＝16个。"))),
    lesson(25,"counting","test-whether-the-speaker-could-ask-that-question",tr("질문한 사람의 유형을 가정해 모순 찾기","Test the speaker’s type for a contradiction","假设提问者的类型，检查是否矛盾"),tr("오마르가 ‘예’에 해당하는 유형이라고 가정하면, ‘둘 다 아니요 유형인가’의 답은 무엇인가요?","If Omar is a yes-type, what is the answer to ‘Are we both no-types?’","若奥马尔属于‘是’型，‘我们都是不是型吗’的答案是什么？"),[
      step(tr("오마르는 ‘예’가 답인 질문만 할 수는 없어요","Omar cannot be a yes-type","奥马尔不可能属于‘是’型"),
        tr("오마르가 ‘예’ 유형이면 자신은 ‘아니요’ 유형이 아니에요. 둘 다 ‘아니요’ 유형이냐는 질문의 답이 ‘아니요’가 되므로 모순이에요.","If Omar is a yes-type, he is not a no-type. His question would have the answer no, contradicting that assumption.","若奥马尔是‘是’型，他就不是‘不是’型。“两人都是不是型吗”的答案为“不是”，与假设矛盾。"),[63,440,650,598],
        [line(94,557,349,557),line(93,483,604,483)]),
      step(tr("오마르는 ‘아니요’, 아흐메드는 ‘예’ 유형이에요","Omar is a no-type and Ahmed is a yes-type","奥马尔是‘不是’型，艾哈迈德是‘是’型"),
        tr("오마르가 ‘아니요’ 유형이므로 질문의 답은 ‘아니요’예요. 두 사람 모두 ‘아니요’ 유형일 수 없어서 아흐메드는 ‘예’ 유형이에요.","Omar is a no-type, so the answer is no. They cannot both be no-types. Ahmed must be a yes-type.","奥马尔是‘不是’型，所以答案为“不是”。两人不能都是‘不是’型，因此艾哈迈德是‘是’型。"),[65,613,650,829],
        [rect(74,702,642,738)])
    ],practice(tr("같은 도시에서 한 사람이 ‘나는 아니요라는 답에 해당하는 유형인가요?’라고 물어요. 이 질문을 할 수 있는 유형은 두 유형 중 몇 가지인가요?","In the same city someone asks, ‘Am I a no-type?’ How many of the two types could ask this question?","在同一城市，有人问“我是‘不是’型吗？”两种类型中有几种能问这个问题？"),0,tr("‘예’ 유형에게는 답이 ‘아니요’, ‘아니요’ 유형에게는 답이 ‘예’예요. 어느 쪽도 질문할 수 없어요.","For a yes-type the answer is no; for a no-type it is yes. Neither type can ask it.","‘是’型的答案是“不是”，‘不是’型的答案是“是”。两种都不能问。"))),
    lesson(26,"number","use-near-extreme-four-number-sums",tr("최댓값과 최솟값에서 한 칸씩 바꿔 추 묶음 찾기","Use near-extreme group sums to identify the weights","利用接近极值的和确定每组砝码"),tr("세 번째 묶음의 합을 구해서 가장 가벼운 네 추의 합과 비교해요.","Find the third group’s sum and compare it with the four lightest weights.","求第三组的重量和，再与最轻的四个砝码之和比较。"),[
      step(tr("세 번째 묶음은 1, 2, 3, 5예요","The third group is 1, 2, 3 and 5","第三组是1、2、3、5"),
        tr("전체 78 kg에서 41 kg과 26 kg을 빼면 11 kg이에요. 가장 작은 네 추의 합 10보다 1 큰 값이라 4만 5로 바꿔야 해요.","Subtract 41 and 26 from 78 to get 11. This is one more than the minimum of 10, so replace only 4 with 5.","78减41再减26得11。它比最小和10多1，只能将4换成5。"),[205,381,499,508],
        [rect(230,455,281,495),rect(378,455,431,495)],["78 − 41 − 26 = 11","1 + 2 + 3 + 5 = 11"]),
      step(tr("첫 묶음을 빼면 7이 9와 함께 남아요","After taking the first group, 7 is with 9","去掉第一组后，7与9留在同一组"),
        tr("가장 큰 네 추의 합 42에서 1만 줄이려면 9를 8로 바꿔요. 첫 묶음은 8, 10, 11, 12라서 둘째 묶음에는 4, 6, 7, 9가 남아요.","The greatest four sum to 42. Reduce the sum by one by replacing 9 with 8. After taking 8, 10, 11 and 12, the second group is 4, 6, 7 and 9.","最大四数之和是42。要少1，只能把9换成8。第一组取8、10、11、12后，第二组还剩4、6、7、9。"),[63,648,648,750],
        [rect(301,660,407,746)],["8 + 10 + 11 + 12 = 41","4 + 6 + 7 + 9 = 26"])
    ],practice(tr("1부터 8 중 서로 다른 네 수를 골라 합을 25로 만들어요. 이 네 수 중 가장 작은 수는 얼마인가요?","Choose four distinct numbers from 1 to 8 whose sum is 25. What is the smallest chosen number?","从1到8选四个不同的数，总和为25。所选中最小的是几？"),4,tr("가장 큰 네 수의 합은 26이에요. 딱 1만 줄이려면 5를 4로 바꿔야 해요.","The four largest sum to 26. To reduce it by exactly one, replace 5 with 4.","最大的四数和为26。恰好减1，只能把5换成4。"))),
    lesson(27,"geometry","extend-the-base-line-to-find-the-perpendicular-height",tr("밑변을 연장해 삼각형의 높이 찾기","Extend the base to find the perpendicular height","延长底边，找三角形的垂直高度"),tr("DP가 놓인 직선을 B까지 연장해요. F에서 그 직선에 내린 수선은 어디에 닿나요?","Extend the line through D and P to B. Where does the perpendicular from F meet that line?","把经过D与P的直线延长到B。从F向这条直线作垂线，垂足在哪里？"),[
      step(tr("DP는 작은 정사각형 대각선의 절반이에요","DP is half the smaller square’s diagonal","DP是小正方形对角线的一半"),
        tr("P는 대각선 DB의 중점이에요. DB가 7 cm이므로 DP는 3.5 cm예요.","P is the midpoint of diagonal DB. Since DB is 7 cm, DP is 3.5 cm.","P是对角线DB的中点。DB长7厘米，所以DP长3.5厘米。"),[283,324,427,523],
        [line(329,339,365,374),line(366,375,400,408)],["7 ÷ 2 = 3.5"]),
      step(tr("FB가 높이가 되어 넓이는 17.5 cm²예요","FB is the height, giving area 17.5 square centimetres","FB是高，面积为17.5平方厘米"),
        tr("두 정사각형의 변은 각각 평행해요. 그래서 기울어진 두 대각선 DB와 FB가 직각을 이루어요. FB의 길이가 10 cm이므로 3.5×10÷2＝17.5예요.","The sides of the squares are parallel. Their diagonals DB and FB therefore meet at right angles. With FB of length 10, the area is 3.5×10÷2＝17.5.","两个正方形的对应边互相平行，所以对角线DB与FB成直角。FB长10厘米，面积为3.5×10÷2＝17.5。"),[283,326,426,523],
        [line(327,337,401,408),line(303,506,401,409),[[392,401],[385,408],[393,416]]],["3.5 × 10 ÷ 2 = 17.5"])
    ],practice(tr("삼각형의 밑변 길이는 4 cm이고, 맞은편 꼭짓점에서 밑변을 연장한 직선까지의 수직 거리는 7 cm예요. 넓이는 몇 cm²인가요?","A triangle has a base of 4 cm. The perpendicular distance from the opposite vertex to the extended base is 7 cm. What is its area in square centimetres?","三角形的底长4厘米，对面顶点到底边延长线的垂直距离是7厘米。面积是多少平方厘米？"),14,tr("수선이 밑변 밖에 내려와도 넓이는 4×7÷2＝14 cm²예요.","The foot can lie on the extension. The area is 4×7÷2＝14 square centimetres.","垂足可以在延长线上，面积是4×7÷2＝14平方厘米。"))),
    lesson(28,"number","track-how-the-last-digit-changes-a-digit-product",tr("일의 자리가 바뀔 때 자릿수의 곱 비교하기","Track the digit product as the last digit changes","分析末位变化对各位数字乘积的影响"),tr("곱이 20이면 일의 자리는 0이 될 수 없고 20의 약수여야 해요.","A digit product of 20 excludes zero, and the last digit must divide 20.","各位数字的积为20，末位不能为0，并且必须是20的因数。"),[
      step(tr("일의 자리 후보는 1, 2, 4, 5예요","The last digit is one of 1, 2, 4 and 5","末位只能是1、2、4、5"),
        tr("20의 한 자리 약수는 1, 2, 4, 5예요. 어느 것도 9가 아니므로 1을 더해도 일의 자리만 바뀌어요.","The single-digit factors of 20 are 1, 2, 4 and 5. None is 9, so adding one changes only the last digit.","20的一位数因数有1、2、4、5。都不是9，所以加1只改变末位。"),[62,370,645,424],
        [line(166,395,211,395),line(470,420,516,420)],["1, 2, 4, 5"]),
      step(tr("가능한 새 곱에 35는 없어요","No possible new product is 35","新的乘积不可能是35"),
        tr("일의 자리를 뺀 나머지 곱은 20을 일의 자리로 나눈 값이에요. 새 일의 자리를 곱하면 40, 30, 25, 24만 나와요.","Divide 20 by the old last digit, then multiply by the new last digit. This gives only 40, 30, 25 and 24.","用20除以原末位，再乘新末位，只能得到40、30、25、24。"),[67,465,645,562],
        [rect(418,469,526,555)],["40, 30, 25, 24"])
    ],practice(tr("어떤 양의 정수의 자릿수 곱이 12예요. 이 수에 1을 더한 뒤 자릿수 곱은 최대 얼마인가요?","A positive whole number has a digit product of 12. What is the largest possible digit product after adding one?","一个正整数的各位数字之积为12。加1以后，各位数字之积最大是多少？"),24,tr("일의 자리 1, 2, 3, 4, 6 중 1에서 곱이 가장 크게 늘어요. 예를 들어 261에서 262로 바뀌면 곱이 24예요.","The last digit may be 1, 2, 3, 4 or 6. Changing 1 to 2 gives the greatest increase, for example 261 to 262 gives 24.","末位可为1、2、3、4、6。1变成2时增幅最大，例如261变262，乘积为24。"))),
    lesson(29,"geometry","solve-for-circle-radii-from-adjacent-sums",tr("맞닿은 원의 반지름 합에서 각 반지름 구하기","Find individual radii from the sums at touching circles","用相切圆半径之和求各个半径"),tr("맞닿은 두 원에서 중심을 잇는 선분의 길이는 두 반지름의 합이에요.","For two externally touching circles, the distance between centres is the sum of their radii.","两个圆外切时，圆心距等于两半径之和。"),[
      step(tr("다섯 거리의 합을 반으로 나누면 반지름을 한 번씩 더한 값이에요","Half the five distances gives the sum of the radii","五段圆心距的和除以2，得到五个半径之和"),
        tr("AB, BC, CD, DE, EA를 더하면 각 반지름이 두 번씩 들어가요. 거리 합이 74라서 다섯 반지름의 합은 37이에요.","Adding AB, BC, CD, DE and EA counts each radius twice. The distances total 74, so the radii sum to 37.","AB、BC、CD、DE、EA相加，每个半径都算两次。距离和74，半径和37。"),[263,367,442,539],
        [[[303,440],[349,409],[402,437],[380,494],[323,491],[303,440]]],["(16 + 14 + 17 + 13 + 14) ÷ 2 = 37"]),
      step(tr("A의 반지름은 10이고 가장 커요","Radius A is 10, the largest","A的半径为10，是最大的"),
        tr("BC와 DE를 37에서 빼면 A만 남아 10이에요. 차례대로 나머지 반지름을 구하면 B는 6, C는 8, D는 9, E는 4예요.","Subtract BC and DE from 37 to get radius A, which is 10. The other radii follow in order: B is 6, C is 8, D is 9 and E is 4.","从37减去BC与DE，只剩A的半径10。依次可求得B为6、C为8、D为9、E为4。"),[262,367,446,539],
        [line(349,409,401,437),line(380,494,323,491),rect(286,429,308,450)],["37 − 14 − 13 = 10"],[[289,426,"10"],[350,397,"6"],[417,429,"8"],[391,521,"9"],[307,510,"4"]])
    ],practice(tr("서로 맞닿은 세 원의 중심이 A, B, C예요. 중심 사이의 거리가 AB＝5, BC＝6, CA＝7 cm라면 가장 큰 반지름은 몇 cm인가요?","Three circles touch one another. The distances between centres are AB＝5, BC＝6 and CA＝7 cm. What is the largest radius, in centimetres?","三个圆两两外切。圆心距AB＝5、BC＝6、CA＝7厘米。最大的半径是多少厘米？"),4,tr("반지름의 합은 (5＋6＋7)÷2＝9예요. 각각 3, 2, 4 cm이므로 최대 4 cm예요.","The radii sum to (5＋6＋7)÷2＝9. They are 3, 2 and 4 cm; the largest is 4 cm.","半径和为(5＋6＋7)÷2＝9，三个半径为3、2、4厘米，最大4厘米。"))),
    lesson(30,"geometry","find-the-distance-between-adjacent-face-centres",tr("이웃한 두 면의 중심 사이 거리 구하기","Find the distance between adjacent face centres","求相邻两面的中心之间的距离"),tr("이웃한 두 면의 중심과 공유 모서리의 중점을 이으면 어떤 직각삼각형이 생기나요?","Join the centres of two adjacent faces to the midpoint of their common edge. What right triangle is formed?","把两个相邻面的中心连到公共棱中点，会得到怎样的直角三角形？"),[
      step(tr("두 면 중심 거리와 구멍의 지름이 같아요","The hole diameter equals the distance between face centres","孔的直径等于两个相邻面的中心距离"),
        tr("두 반구가 한 점에서 만나면 중심을 잇는 선분이 접점을 지나고, 거리는 반지름 두 개의 길이와 같아요.","When two equal hemispheres touch, the segment between their centres passes through the contact point. Its length is twice the radius.","两个相同半球相切时，连接球心的线段经过切点，长度等于两个半径。"),[256,353,454,564],
        [line(354,402,325,484),rect(347,396,360,407),rect(319,478,331,491)]),
      step(tr("두 직각변이 1이라 지름은 √2예요","The two legs are 1, so the diameter is √2","两条直角边都为1，直径为√2"),
        tr("공유 모서리의 중점에서 각 면 중심까지는 1이고 두 선분은 수직이에요. 따라서 중심을 잇는 빗변은 피타고라스 정리로 √2예요.","Each centre is 1 unit from the common edge midpoint. Those two segments are perpendicular. Pythagoras gives √2 for the distance between centres.","两面中心到公共棱中点都是1，两条线段互相垂直。由勾股定理，中心距离是√2。"),[254,353,456,564],
        [[[354,402],[325,424],[325,484],[354,402]]],["1 × 1 + 1 × 1 = 2","√2"])
    ],practice(tr("모서리 길이 6인 정육면체에서 이웃한 두 면 중심 거리의 제곱은 얼마인가요?","A cube has side length 6. What is the square of the distance between the centres of adjacent faces?","正方体棱长为6。相邻两面中心之间距离的平方是多少？"),18,tr("두 직각변이 3씩이므로 거리의 제곱은 3×3＋3×3＝18이에요.","The perpendicular legs are both 3, so the squared distance is 3×3＋3×3＝18.","两直角边都是3，所以距离平方为3×3＋3×3＝18。")))
  ];
});
