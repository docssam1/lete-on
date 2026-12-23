(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2020Grade78 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // The Mawhiba exam has its own A/B ordering on question 13.
  const pageEnds = [3, 5, 7, 10, 11, 13, 15, 17, 19, 20, 21, 23, 24, 26, 27, 28, 29, 30];
  const answers = "BACAEEDBDBACACCCADBEAADBCCEDDC";
  const questionFrames = [
    [40,156,676,334], [40,356,676,632], [40,657,676,928], [40,156,676,312],
    [40,345,676,823], [40,156,676,503], [40,529,676,928], [40,156,676,340],
    [40,360,676,558], [40,573,676,925], [40,156,676,852], [40,156,676,573],
    [40,596,676,932], [40,156,676,432], [40,466,676,916], [40,156,676,469],
    [40,506,676,928], [40,156,676,367], [40,385,676,894], [40,156,676,737],
    [40,156,676,701], [40,156,676,569], [40,609,676,851], [40,156,676,871],
    [40,156,676,476], [40,509,676,764], [40,156,676,744], [40,156,676,566],
    [40,156,676,905], [40,156,676,895]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 4, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"number","spot-two-as-the-only-even-prime",tr("짝수에서 소수 골라내기","Find the only prime among the even numbers","在偶数中找出唯一的质数"),tr("네 수가 모두 2로 나누어떨어져요. 2가 각 수의 약수인지, 그 수 자체인지 구분해요.","All four values are divisible by 2. Check whether 2 is the whole number or a proper divisor.","四个数都能被2整除。判断2是该数本身，还是它的一个真因数。"),[
      step(tr("20, 202, 2020은 2가 약수인 합성수예요","20, 202 and 2020 are composite","20、202和2020都是合数"),
        tr("세 수는 모두 짝수이고 2보다 커요. 1과 자기 자신 외에도 2가 약수라 소수가 아니에요.","All three numbers are even and greater than 2. Each has 2 as a divisor in addition to 1 and itself.","三个数都是大于2的偶数。除了1和本身，它们还有因数2，因此不是质数。"),[64,211,560,267],
        [line(106,256,221,256)],["20 = 2 × 10","202 = 2 × 101","2020 = 2 × 1010"]),
      step(tr("2의 양의 약수는 1과 2뿐이에요","Two has only the positive divisors 1 and 2","2的正因数只有1和2"),
        tr("2는 약수가 정확히 두 개이므로 소수예요. 네 수 중 소수는 2 하나입니다.","Two has exactly two positive divisors, so it is prime. It is the only prime in the list.","2恰有两个正因数，所以是质数。四个数中只有2是质数。"),[77,283,565,329],
        [rect(187,287,241,322)],["1"])
    ],practice(tr("2, 8, 30, 102 중 소수는 몇 개인가요?","How many of 2, 8, 30 and 102 are prime?","2、8、30、102中有几个质数？"),1,tr("2보다 큰 짝수는 2가 또 다른 약수이므로 2만 소수예요.","Every even number greater than 2 has 2 as a proper divisor. Only 2 is prime.","大于2的偶数有真因数2，因此只有2是质数。"))),
    lesson(2,"geometry","compare-interior-angles-of-regular-polygons",tr("정다각형의 변 수로 내각 비교하기","Compare regular polygon angles by side count","根据边数比较正多边形的内角"),tr("정다각형에서 한 꼭짓점의 외각은 360°를 꼭짓점 수로 나눈 값이에요.","A regular polygon’s exterior angle is 360° divided by its number of vertices.","正多边形的一个外角是360°除以顶点数。"),[
      step(tr("변이 많을수록 한 외각은 작아져요","More sides give a smaller exterior angle","边数越多，每个外角越小"),
        tr("한 바퀴 돌면서 바깥쪽으로 방향을 튼 각의 합이 360°예요. 정다각형은 각 꼭짓점에서 같은 만큼 돌아요. 육각형은 여섯 번, 오각형은 다섯 번 돌아요.","Turning once around any of these polygons uses 360°. Each regular polygon turns the same amount at every vertex. A hexagon turns at six vertices and a pentagon at five.","沿图形走一圈，共转360°。正多边形每个顶点转过的角相等。正六边形转6次，正五边形转5次。"),[78,454,586,546],
        [rect(112,464,191,544),rect(318,472,378,534),rect(491,461,578,540)],["360° ÷ 6 = 60°","360° ÷ 5 = 72°"]),
      step(tr("외각이 가장 작은 정육각형이 내각은 가장 커요","The hexagon’s smallest exterior angle gives the largest interior angle","正六边形外角最小，内角最大"),
        tr("같은 꼭짓점의 내각과 외각을 더하면 180°예요. 따라서 외각이 가장 작은 A의 내각은 120°로 가장 커요.","The interior angle and its neighbouring exterior angle add to 180°. A has the smallest exterior angle, so its 120° interior angle is largest.","同一顶点的内角与相邻外角相加是180°。A的外角最小，所以它的120°内角最大。"),[87,458,208,548],
        [[[152,535],[138,535],[130,521],[137,518],[145,520],[151,525],[152,535]]],["180° − 60° = 120°"])
    ],practice(tr("정팔각형의 한 외각은 45°예요. 한 내각은 몇 도인가요?","One exterior angle of a regular octagon is 45°. How many degrees is each interior angle?","正八边形的一个外角是45°。一个内角是多少度？"),135,tr("한 내각과 이웃한 외각의 합은 180°이므로 180−45＝135°예요.","An interior angle and its neighbouring exterior angle make 180°, so 180−45＝135°.","内角与相邻外角和为180°，所以180−45＝135°。"))),
    lesson(3,"number","keep-the-total-fixed-when-comparing-rates",tr("같은 문제 수를 푸는 데 걸리는 날 구하기","Compare days for the same total number of problems","在题目总数相同时比较天数"),tr("모하메드가 4일 동안 푼 수를 먼저 구하세요.","Find Mohammed’s total over four days first.","先求穆罕默德4天共做几道题。"),[
      step(tr("모하메드는 4일 동안 24문제를 풀어요","Mohammed solves 24 problems in four days","穆罕默德4天做24道题"),
        tr("하루 여섯 문제를 네 날 풀어요. 6을 네 번 더하면 24문제예요.","He solves six per day for four days. Four groups of six give 24 problems.","他每天做6道，4天一共做6×4＝24道。"),[42,752,669,855],
        [line(212,806,432,806),line(374,852,491,852)],["6 × 4 = 24"]),
      step(tr("할리드는 하루 네 문제씩 6일이 걸려요","Khalid needs six days at four problems a day","哈立德每天做4道，需要6天"),
        tr("할리드는 하루 네 문제를 풀어요. 24를 네 문제씩 묶으면 여섯 묶음이므로 6일이 걸려요.","At four problems a day, 24 problems make six daily groups, so Khalid needs six days.","每天做4道，24道按4道一组可分成6组，所以需要6天。"),[78,867,576,924],
        [rect(291,870,351,918)],["24 ÷ 4 = 6"])
    ],practice(tr("한 학생은 하루 8장씩 3일 동안 읽어요. 다른 학생이 같은 분량을 하루 6장씩 읽으면 며칠이 걸리나요?","One student reads eight pages a day for three days. How many days does another student take to read the same amount at six pages per day?","一名学生3天里每天读8页。另一名学生每天读6页，读同样多的页数需要几天？"),4,tr("분량이 8×3＝24장이므로 24÷6＝4일이에요.","The total is 8×3＝24 pages, and 24÷6＝4 days.","一共8×3＝24页，24÷6＝4天。"))),
lesson(4,"number","compare-fractions-to-whole-number-benchmarks",tr("정수와 비교해 가장 큰 분수 찾기","Compare the fractions with whole-number benchmarks","与整数比较，找出最大的分数"),tr("분자와 분모에 있는 덧셈을 먼저 계산하고, 각 분수를 1, 3, 4와 비교해 보세요.","Add within each numerator and denominator first, then use 1, 3 and 4 as benchmarks.","先算分子和分母内的加法，再和1、3、4比较。"),[
      step(tr("B, C, E는 1 이하예요","B, C and E are at most 1","B、C、E都不超过1"),
        tr("B와 C는 분자와 분모가 모두 8이라 1이에요. E는 8분의 3이라 1보다 작아요.","B and C have 8 as both numerator and denominator, so each equals 1. E is three eighths, below 1.","B、C的分子和分母都是8，等于1。E是八分之三，小于1。"),[72,252,572,323],
        [line(198,310,236,310),line(308,310,345,310),line(514,310,554,310)],["8/8 = 1","3/8 < 1"]),
      step(tr("A는 4보다 크고 D는 3보다 작아요","A exceeds 4, while D is less than 3","A大于4，D小于3"),
        tr("A는 3분의 13으로 4보다 커요. D는 5분의 11로 3보다 작으므로 A가 가장 커요.","A is thirteen thirds, greater than 4. D is eleven fifths, less than 3, so A is largest.","A是三分之十三，大于4。D是五分之十一，小于3，所以A最大。"),[70,251,581,328],
        [rect(76,257,149,321),rect(390,257,461,321)],["13/3 > 4","11/5 < 3"])
    ],practice(tr("5분의 17, 3분의 7, 8분의 8 중 가장 큰 분수의 분모를 쓰세요.","Of seventeen fifths, seven thirds, and eight eighths, enter the denominator of the largest.","五分之十七、三分之七和八分之八中，最大的分数的分母是几？"),5,tr("5분의 17은 3보다 크고 나머지 두 값은 3보다 작아요. 분모는 5예요.","Seventeen fifths is above 3. The other two are below 3, so the denominator is 5.","五分之十七大于3，另外两个小于3，因此分母是5。"))),
    lesson(5,"geometry","add-shaded-areas-as-fractions-of-the-whole",tr("색칠한 각 부분을 전체의 분수로 나타내기","Write each shaded portion as a fraction of the whole","把各块阴影写成占整体的分数"),tr("큰 정사각형의 네 칸을 먼저 나누어 생각해요. 반만 색칠한 칸은 전체의 몇 분의 몇인가요?","Use the four equal quarters first. If half of a quarter is shaded, what fraction of the whole is shaded there?","先看四个相等的大格。其中一个大格涂了一半，占整体几分之几？"),[
      step(tr("윗줄에서 색칠한 부분은 양쪽 모두 전체의 8분의 1이에요","Each upper quarter contributes one eighth","上方两个大格各贡献八分之一"),
        tr("왼쪽 위는 작은 칸 4개 중 2개를 색칠했고, 오른쪽 위는 대각선으로 나눈 절반을 색칠했어요. 각각 큰 정사각형의 8분의 1이에요.","The upper left has two of four small squares shaded. The diagonal shades half of the upper right. Each shaded amount is one eighth of the whole.","左上小格涂了四格中的两格，右上由对角线分成两半，涂其中一半。每部分都占整体的八分之一。"),[258,545,449,657],
        [rect(271,559,354,641),[[355,641],[435,559],[435,641],[355,641]]],["1/4 × 1/2 = 1/8"]),
      step(tr("오른쪽 아래의 4분의 1을 더하면 전체의 절반이에요","Add the lower-right quarter to get one half","再加右下方的四分之一，共涂一半"),
        tr("오른쪽 아래는 한 칸 전체를 색칠했으므로 큰 정사각형의 4분의 1이에요. 8분의 1 두 개와 더하면 전체의 절반이에요.","The full lower-right quarter adds a fourth. Adding the two eighths gives one half altogether.","右下大格全涂，占整体的四分之一。加上两个八分之一，一共是二分之一。"),[257,548,450,732],
        [rect(354,640,436,723)],["1/8 + 1/8 + 1/4 = 1/2"])
    ],practice(tr("전체를 똑같은 네 칸으로 나눠 두 칸 반을 색칠했어요. 전체를 8등분하면 색칠한 부분은 그중 몇 칸과 같은 넓이인가요?","Two and a half of four equal quarters are shaded. If the whole is divided into eight equal portions, how many are equivalent to the shading?","整体四等分，涂两格半。如果把整体八等分，涂色面积相当于几格？"),5,tr("원래 한 칸이 새로 나눈 두 칸이라 두 칸 반은 새로 나눈 다섯 칸과 같아요.","Each original quarter equals two eighths. Two and a half quarters equal five eighths.","原本每格等于八等分后的两格，两格半等于新分法的5格。"))),
    lesson(6,"counting","rule-out-a-score-by-enumerating-fixed-game-results",tr("세 경기의 점수 조합으로 불가능한 합 찾기","List the three-game totals to rule out a score","列出三场比赛的得分组合，排除不可能的总分"),tr("한 팀은 세 경기만 해요. 한 경기에서 가능한 점수는 0점, 1점, 3점이에요.","A team plays three matches. Its points from a match are 0, 1 or 3.","每队只打三场比赛。每场得分只能是0、1或3。"),[
      step(tr("8점을 내려면 두 번은 이겨야 해요","Eight points would require at least two wins","要得8分至少要赢两场"),
        tr("이긴 경기가 한 번뿐이면 나머지 두 경기를 비겨도 5점뿐이에요. 그래서 8점을 얻으려면 두 번 이상 이겨야 해요.","One win and two draws give at most five points, so reaching eight requires at least two wins.","一胜两平最多得5分，所以要达到8分至少须两胜。"),[40,287,662,437],
        [line(188,389,639,389)],["3 + 1 + 1 = 5"]),
      step(tr("두 번 이상 이길 때 6점, 7점, 9점만 가능해요","With at least two wins only 6, 7 or 9 points are possible","至少两胜时只可能得6、7或9分"),
        tr("두 승의 6점에 마지막 경기의 0점, 1점, 3점을 더해요. 합이 8점이 되려면 경기 한 번에서 2점을 얻어야 하는데 그런 결과는 없어요.","Add the last match’s 0, 1 or 3 points to the six from two wins. Eight would need two more points from one game, which is impossible.","两胜得6分，再加最后一场的0、1或3分。要得8分，最后一场必须得2分，但没有这种结果。"),[67,448,602,493],
        [rect(504,450,558,488)],["6 + 0 = 6","6 + 1 = 7","6 + 3 = 9"])
    ],practice(tr("승리 3점, 무승부 1점, 패배 0점이에요. 두 경기의 합계로 만들 수 있는 서로 다른 점수는 몇 가지인가요?","A win gives 3, a draw 1 and a loss 0. How many distinct point totals can two games give?","胜得3分，平得1分，负得0分。两场比赛可得到几种不同的总分？"),6,tr("가능한 합은 0, 1, 2, 3, 4, 6점으로 여섯 가지예요.","The totals are 0, 1, 2, 3, 4 and 6, for six possibilities.","可得总分0、1、2、3、4、6，共六种。"))),
    lesson(7,"geometry","enclose-a-tile-figure-with-a-minimal-regular-hexagon",tr("삼각형 타일을 둘러싸는 가장 작은 정육각형 찾기","Fit the smallest regular hexagon around the tiles","找出能包住三角形拼图的最小正六边形"),tr("가장 높은 점과 낮은 점의 간격을 삼각형의 높이 단위로 세어 보세요.","Measure the gap from the highest to the lowest vertex in triangle-height steps.","用小三角形的高作单位，数最高点到最低点相差几层。"),[
      step(tr("그림을 모두 덮으려면 정육각형의 한 변이 적어도 세 칸이어야 해요","The enclosing hexagon needs sides of at least three tile edges","包住图形的正六边形每边至少要有三条小三角形边"),
        tr("위에서 아래로 작은 삼각형 높이 여섯 칸이 있어요. 한 변이 두 칸인 정육각형은 높이가 네 칸뿐이에요. 세 칸짜리 변으로 그린 바깥선에는 그림이 모두 들어가요.","The figure spans six tile heights. A side-two hexagon spans only four. The marked side-three hexagon contains the whole figure.","图形从顶到底跨六层小三角形高。边长为2的正六边形只有四层高。图中边长为3的轮廓正好包住全部图形。"),[264,701,443,858],
        [[[314,712],[392,712],[431,780],[392,848],[314,848],[275,780],[314,712]]]),
      step(tr("큰 정육각형의 54장 중 36장이 있어요","The hexagon needs 54 tiles and already has 36","大六边形需54块，已有36块"),
        tr("정육각형을 중심에서 나누면 한 변이 세 칸인 정삼각형이 여섯 개예요. 각각 타일 9장으로 채우므로 54−36＝18장을 더해야 해요.","Six equilateral triangles of side three fill the hexagon from the centre. Each uses nine tiles, so add 54−36＝18 tiles.","从中心分开，正六边形由六个边长为3的等边三角形组成，每个含9块。需补54−36＝18块。"),[264,701,443,858],
        [[[314,712],[392,712],[431,780],[392,848],[314,848],[275,780],[314,712]],line(353,780,314,712),line(353,780,392,712),line(353,780,431,780),line(353,780,392,848),line(353,780,314,848),line(353,780,275,780)],["6 × 9 = 54","54 − 36 = 18"])
    ],practice(tr("작은 정삼각형 타일로 한 변이 두 칸인 정육각형을 채우려고 해요. 그런 타일을 몇 장 써야 하나요?","Fill a regular hexagon whose side spans two unit equilateral tiles. How many unit tiles are needed?","用单位等边三角形填满边长为2的正六边形。需要几块？"),24,tr("중심에서 나눈 큰 정삼각형이 여섯 개이고 각각 작은 타일 네 장이므로 6×4＝24장이에요.","The centre splits the hexagon into six equilateral triangles, each holding four tiles, so 6×4＝24.","从中心分出六个等边三角形，每个含四个单位小三角形，因此6×4＝24块。"))),
lesson(8,"number","compare-negative-products-by-absolute-value",tr("음수가 되는 경우를 나누어 가장 작은 곱 찾기","Compare the negative products to find the smallest","按积为负的情况比较最小乘积"),tr("가장 작은 곱은 음수예요. 음수를 한 개 고를 때와 세 개 고를 때를 비교하세요.","A negative product can use one or three negative factors. Compare those cases.","负积来自选1个或3个负数，分别比较这两种情况。"),[
      step(tr("음수 한 개를 고르면 가장 큰 크기의 인수를 골라요","For one negative factor, use the largest magnitudes","只选一个负数时，要使积的绝对值最大"),
        tr("음수 한 개와 양수 두 개를 곱하면 결과가 음수예요. 5, 6, 4의 크기를 쓰는 −5×6×4가 가장 작아요.","With one negative and two positive factors, maximize the magnitude using −5, 6 and 4. Their product is −120.","一个负数和两个正数的积为负。选绝对值最大的−5及两个最大的正数6、4，积为−120。"),[45,226,648,289],
        [line(92,279,192,279)],["−5 × 6 × 4 = −120"]),
      step(tr("음수 세 개의 곱은 −15예요","The three negative factors give −15","三个负数的积是−15"),
        tr("나머지 음수인 경우는 −5, −3, −1을 쓰는 경우예요. 곱이 −15이고 −120보다 크므로 가장 작은 값은 −120이에요.","The other negative case uses −5, −3 and −1 and gives −15. Since −120 is lower, it is the minimum.","另一种负积是−5、−3、−1相乘，得−15。−120比−15小，所以最小值是−120。"),[78,301,576,342],
        [rect(183,301,271,340)],["−5 × (−3) × (−1) = −15","−120 < −15"])
    ],practice(tr("−4, −2, 3, 5에서 서로 다른 세 수를 곱해 얻을 수 있는 가장 작은 값은 얼마인가요?","Choose three distinct numbers from −4, −2, 3 and 5. What is the smallest possible product?","从−4、−2、3、5选三个不同的数相乘，最小积是多少？"),-60,tr("곱이 음수이려면 음수를 하나만 골라요. 절댓값이 더 큰 −4에 3과 5를 곱해 −60을 얻어요.","Use one negative factor and both positive factors. The larger magnitude negative, −4, gives −4×3×5＝−60.","要得负积，只能选一个负数和两个正数。选绝对值较大的−4，得−4×3×5＝−60。"))),
    lesson(9,"number","deduce-a-one-way-time-from-round-trips",tr("왕복 시간으로 한 번 걸리는 시간 구하기","Use the round trips to find each one-way time","用往返时间求单程时间"),tr("버스로만 왕복한 1시간에서 버스 편도 시간을 구하세요.","Find the one-way bus time from the one-hour bus round trip.","根据全程坐巴士往返1小时，先求坐巴士单程时间。"),[
      step(tr("버스는 한쪽으로 0.5시간 걸려요","A single bus trip takes half an hour","巴士单程需要0.5小时"),
        tr("갈 때와 올 때 모두 버스를 타면 한 시간이에요. 한 번 타는 데 걸리는 시간은 절반인 0.5시간이에요.","The bus takes one hour there and back, so a single trip is half an hour.","坐巴士往返共1小时，单程是一半，即0.5小时。"),[38,404,662,499],
        [line(42,476,336,476)],["1 ÷ 2 = 0.5"]),
      step(tr("걷는 데 편도 2.5시간, 왕복 5시간이 걸려요","Walking takes 2.5 hours each way and five in total","步行单程2.5小时，往返5小时"),
        tr("버스와 걷기를 한 번씩 하면 3시간이에요. 버스 0.5시간을 빼면 걷기 편도는 2.5시간이고, 두 번 걸으면 5시간이에요.","One bus trip plus one walk takes three hours. Subtract half an hour for the bus, leaving 2.5 hours on foot. Two walks take five hours.","一次坐巴士加一次步行共3小时。减去巴士的0.5小时，步行单程为2.5小时，往返为5小时。"),[76,511,572,553],
        [rect(393,515,462,551)],["3 − 0.5 = 2.5","2.5 × 2 = 5"])
    ],practice(tr("자전거로 왕복하면 40분이고 갈 때만 자전거를 타고 돌아올 때 걸으면 70분이에요. 걸어서 왕복하면 몇 분 걸리나요?","Cycling both ways takes 40 minutes. Cycling there and walking back takes 70 minutes. How many minutes does walking both ways take?","骑车往返40分钟，去时骑车、回来步行共70分钟。步行往返多少分钟？"),100,tr("자전거 편도는 20분, 걷기 편도는 70−20＝50분이라 왕복은 100분이에요.","Cycling takes 20 minutes one way, leaving 50 minutes for one walk. Two walks take 100 minutes.","骑车单程20分钟，步行单程70−20＝50分钟，往返100分钟。"))),
    lesson(10,"data","equate-the-row-and-column-totals",tr("행의 합과 열의 합으로 가려진 수의 합 구하기","Find the missing column sum using the row totals","用各行总和求缺少的一列总和"),tr("모든 행의 합을 더한 값과 모든 열의 합을 더한 값은 같아요.","Summing across all rows and across all columns counts the same entries.","把每一行相加和把每一列相加，所数的是同一批格子的数。"),[
      step(tr("세 행을 더한 전체는 90이에요","The three row sums give 90","三行的和相加得90"),
        tr("오른쪽의 24, 26, 40은 각각 한 행의 합이에요. 세 값을 더하면 표 전체의 합 90이에요.","The numbers at the right, 24, 26 and 40, are the row sums. Their sum is 90, the total of the grid.","右侧24、26、40分别是三行的和。三者相加得90，就是整张表的总和。"),[537,784,669,928],
        [rect(623,799,663,870)],["24 + 26 + 40 = 90"]),
      step(tr("90에서 첫 두 열의 합을 빼요","Subtract the first two column sums from 90","从90减去前两列的和"),
        tr("열로 더해도 전체는 90이에요. 첫 두 열의 합은 각각 27과 20이므로 셋째 열은 90−27−20＝43이에요.","The columns also total 90. The first two add to 27 and 20, so the third is 90−27−20＝43.","按列相加也得90。前两列是27和20，因此第三列是90−27−20＝43。"),[532,783,666,933],
        [rect(545,890,599,922),rect(595,885,620,925)],["90 − 27 − 20 = 43"])
    ],practice(tr("표의 세 행의 합이 16, 24, 20이에요. 첫 두 열의 합이 19, 21이라면 셋째 열의 합은 얼마인가요?","Three row sums are 16, 24 and 20. The first two column sums are 19 and 21. What is the sum of the third column?","三行的和分别是16、24、20。前两列的和是19、21，第三列的和是多少？"),20,tr("전체 16＋24＋20＝60에서 19와 21을 빼면 20이에요.","The whole grid totals 60. Subtract 19 and 21 to get 20.","总和是60。减去19和21，得20。"))),
    lesson(11,"number","locate-signposts-by-distance-from-a-common-start",tr("같은 마을에서 잰 거리로 부러진 표지판 읽기","Locate both signs using the same town as an origin","从同一座城镇量距离，补全破损路牌"),tr("두 표지판에서 A 마을을 기준으로 보면 각 표지판과 B 마을의 위치를 비교할 수 있어요.","Measure both sign locations and Betown’s position from Atown.","以A镇为起点，比较两块路牌和B镇的位置。"),[
      step(tr("A에서 B까지는 6 km예요","Betown is six kilometres from Atown","A镇到B镇有6千米"),
        tr("첫 표지판은 A에서 2 km 떨어져 있고 B가 같은 길에서 4 km 더 멀어요. 그래서 A에서 B까지는 2＋4＝6 km예요.","The first sign is 2 km from Atown. Betown is 4 km farther in the same direction, so it lies 6 km from Atown.","第一块路牌离A镇2千米，沿同一方向再走4千米到B镇，所以A到B是6千米。"),[236,502,448,620],
        [rect(258,518,350,564)],["2 + 4 = 6"]),
      step(tr("둘째 표지판에서는 B까지 1 km를 되돌아가요","From the second sign, go back one kilometre to Betown","从第二块路牌返回1千米就到B镇"),
        tr("둘째 표지판은 A에서 7 km예요. B는 A에서 6 km인 곳이므로 부러진 표지에는 7−6＝1 km가 쓰여 있었어요.","The second sign is 7 km from Atown. Betown is at the 6 km point, so the broken sign showed 1 km.","第二块路牌离A镇7千米，B镇位于6千米处，所以破损路牌原写7−6＝1千米。"),[236,503,454,621],
        [rect(360,514,444,565)],["7 − 6 = 1"])
    ],practice(tr("A에서 B 쪽으로 3 km 간 곳에 표지판이 있어요. 거기서 B까지 5 km 남았대요. A에서 11 km 간 곳의 표지판에서 B까지는 몇 km인가요?","On the road from A to B, the sign at 3 km says B is 5 km farther. At a second sign 11 km from A, how many kilometres away is B?","从A往B走3千米，路牌说还要走5千米到B。离A有11千米的另一块路牌离B多少千米？"),3,tr("B는 A에서 3＋5＝8 km 지점에 있어 11−8＝3 km를 되돌아가요.","B is 3＋5＝8 km from A. The second sign is 11−8＝3 km past B.","B离A有8千米，所以第二块路牌离B有11−8＝3千米。"))),
    lesson(12,"data","use-a-target-mean-to-plan-the-remaining-days",tr("평균 목표에서 남은 하루 평균 거리 구하기","Use the target mean to plan the remaining days","根据目标平均数求剩余天数的日均路程"),tr("한 달 전체에 필요한 거리를 먼저 구하고 이미 걸은 95 km를 빼요.","Find the target total for the whole month before subtracting the 95 km already walked.","先求整月应走的总路程，再减去已走的95千米。"),[
      step(tr("목표는 31일 동안 모두 155 km예요","The goal is 155 kilometres over 31 days","31天的目标总路程是155千米"),
        tr("3월은 31일이고 하루 평균 5 km가 목표예요. 31×5＝155 km를 걸어야 해요.","March has 31 days and the goal is an average of 5 km per day, so the total target is 155 km.","3月有31天，目标日均5千米，总目标是31×5＝155千米。"),[44,254,659,378],
        [line(254,277,430,277)],["31 × 5 = 155"]),
      step(tr("남은 15일에 평균 4 km씩 걸어요","The last 15 days require an average of 4 kilometres","剩下15天日均须走4千米"),
        tr("16일까지 95 km를 걸었으니 남은 거리는 60 km예요. 남은 날은 31−16＝15일이므로 하루 평균 60÷15＝4 km를 걸어야 해요.","By day 16 she has walked 95 km, leaving 60 km. There are 31−16＝15 days left, so she needs an average of 60÷15＝4 km a day.","到16日已走95千米，还剩60千米。还有31−16＝15天，平均每天要走60÷15＝4千米。"),[151,443,317,511],
        [rect(158,453,239,494)],["155 − 95 = 60","60 ÷ (31 − 16) = 4"])
    ],practice(tr("20일 동안 하루 평균 6 km를 걷기로 했어요. 첫 12일 동안 80 km를 걸었다면 남은 날에 하루 평균 몇 km를 걸어야 하나요?","You plan to average 6 km a day for 20 days. You have walked 80 km in the first 12 days. What average distance per day is needed for the remaining days?","计划20天内日均走6千米。前12天已走80千米，剩下的日子平均每天要走几千米？"),5,tr("120−80＝40 km가 8일 남았으므로 40÷8＝5 km예요.","The remaining 40 km must be covered in eight days, so the required average is 5 km.","剩40千米、8天，平均40÷8＝5千米。"))),
lesson(13,"geometry","use-both-the-base-edge-and-the-clockwise-spoke-order",tr("밑면 모서리와 꼭짓점 연결선의 순서로 위에서 본 모양 찾기","Match the base edge and the clockwise order of the spokes","用底边和连向顶点的棱的顺时针顺序辨认俯视图"),tr("가운데가 빈 두 줄로 그려진 밑면 모서리를 먼저 찾으세요. 그 모서리 양끝에서 꼭대기로 잇는 선의 종류를 확인해요.","Start with the hollow double-line edge of the base. Identify the two spokes rising from its endpoints.","先找用两条细线画成的空心底棱，再看其两端分别用哪种棱连到顶点。"),[
      step(tr("뿔의 꼭대기는 위에서 보면 밑면 가운데에 보여요","The apex projects to the centre of the base","从上看，尖顶落在底面的中心"),
        tr("밑면의 네 꼭짓점과 꼭대기를 잇는 모서리는 위에서 보면 바깥 꼭짓점에서 정사각형 가운데로 모여요. 검은색, 회색, 가운데가 빈 선의 종류는 그대로예요.","Viewed from above, the four edges rising to the apex meet at the centre of the square. Keep their black, grey and hollow styles.","从上看，底面四个顶点通向尖顶的棱在正方形中心相遇。黑线、灰线和空心线的线型保持不变。"),[278,689,428,802],
        [rect(346,691,362,707),line(298,783,367,772),line(331,770,409,783)]),
      step(tr("가운데가 빈 밑변의 양끝은 회색과 검은색 연결선이에요","The hollow base edge joins one grey and one black spoke","空心底边两端连出的棱一灰一黑"),
        tr("밑면에서 가운데가 빈 모서리는 왼쪽 아래와 그 안쪽 꼭짓점을 잇는 선이에요. 그 양끝에서 꼭대기로 올라가는 선은 회색 하나, 검은색 하나예요. 시험지에서 이 조건에 맞는 보기는 A와 D예요.","In the original diagram the hollow base edge joins the two left vertices. One rises to the apex with a grey edge, the other with a black one. In the exam, only A and D satisfy this.","原图里空心底棱连接左边两个顶点。它们连向尖顶的棱一灰一黑。试卷中只有A、D符合。"),[275,688,429,803],
        [rect(280,780,299,797),rect(322,749,338,765),line(283,774,320,746)]),
      step(tr("가운데가 빈 연결선부터 시계 방향으로 읽으면 A예요","The clockwise sequence from the hollow spoke matches A","从空心连线顺时针读，符合的是A"),
        tr("꼭대기로 이어지는 빈 선부터 시계 방향으로 돌면 빈 선, 회색, 검은색, 검은색이에요. 시험지의 A는 이 순서를 그대로 보존해요.","Starting at the hollow spoke and going clockwise gives hollow, grey, black, black. Option A on the exam preserves that order.","从通向顶点的空心棱开始顺时针读，依次是空心、灰、黑、黑。试卷A保留了这个顺序。"),[116,801,223,929],
        [[[147,849],[213,849],[213,925],[135,925],[135,860]],line(213,877,213,889),line(213,889,209,883),line(213,889,217,883)])
    ],practice(tr("정사각형 네 꼭짓점에서 가운데로 이어진 선을 위에서 보고 시계 방향으로 빈 선, 회색, 검은색, 검은색 순으로 읽어요. 빈 선 바로 다음의 회색 선 건너편에는 검은색 선이 몇 개 있나요? 회색 선과 마주 보는 한 자리만 확인하세요.","The four spokes of a square read hollow, grey, black, black clockwise. How many black spokes occupy the one position directly opposite the grey spoke?","四条连接角与中心的线顺时针依次为空心、灰、黑、黑。只看灰线正对的一个位置，那里有几条黑线？"),1,tr("마주 보는 곳은 두 자리 떨어져 있어요. 회색 다음의 검은색을 지나 한 자리 더 가면 또 검은색이에요.","The opposite position is two steps away. From grey, move past the first black to the second black.","正对的位置相隔两步。从灰线出发，经过第一个黑线，到达第二个黑线。"))),
lesson(14,"data","find-a-double-counted-overlap",tr("두 번 센 학생의 비율로 전체 인원 구하기","Use the double-counted overlap to find the class size","用重复计算的比例求全班人数"),tr("수영하는 학생과 말을 타는 학생을 합칠 때 누구를 두 번 세나요?","Which pupils are counted twice when the two groups are added?","把游泳和骑马的两组相加时，哪些学生被数了两次？"),[
      step(tr("두 비율의 합에는 두 활동을 하는 학생이 한 번 더 들어가요","Adding the groups counts the overlap an extra time","两组比例相加时，两项都参加的人多算了一次"),
        tr("모든 학생은 둘 중 적어도 하나를 해요. 두 집단을 더한 5분의 6에서 전체를 한 번 빼면 두 활동을 하는 학생의 비율인 5분의 1이 남아요.","Every pupil does at least one activity. The two fractions sum to six fifths. Subtract the whole class once to leave the overlap of one fifth.","每位学生至少参加一项。两组所占分数相加是五分之六，减去全班的一份，剩下的五分之一就是两项都参加的学生。"),[46,266,668,356],
        [line(66,318,370,318),line(378,318,626,318)],["3/5 + 3/5 − 1 = 1/5"]),
      step(tr("5분의 1이 5명이므로 전체는 25명이에요","Five pupils are one fifth, so there are 25 pupils","五分之一是5人，全班25人"),
        tr("겹치는 학생 5명이 전체를 똑같이 나눈 다섯 몫 중 한 몫이에요. 다섯 몫은 5×5＝25명이에요.","The five pupils in the overlap are one of five equal parts. All five parts total 5×5＝25.","重复计算的5人是全班五等份中的一份。五份一共5×5＝25人。"),[71,385,569,423],
        [rect(292,386,360,420)],["5 × 5 = 25"])
    ],practice(tr("학생은 모두 축구와 농구 중 적어도 하나를 해요. 전체의 절반은 축구를 하고 4분의 3은 농구를 해요. 두 종목을 모두 하는 6명이 있다면 전체 학생은 몇 명인가요?","Every pupil plays football, basketball, or both. Half play football and three quarters play basketball. If six play both, how many pupils are there?","每位学生至少参加足球和篮球中的一项。二分之一踢足球，四分之三打篮球，两项都参加的有6人。共有多少人？"),24,tr("두 종목을 모두 하는 비율은 2분의 1＋4분의 3−1＝4분의 1이에요. 6명이 한 몫이라 전체는 24명이에요.","The overlap is one half plus three quarters minus one, or one quarter. The total is 6×4＝24.","重叠比例是二分之一加四分之三减一，即四分之一。6人是一份，合计24人。"))),
    lesson(15,"geometry","add-horizontal-and-vertical-perimeter-separately",tr("가로·세로 방향으로 둘레의 길이 나누어 세기","Find the perimeter by grouping horizontal and vertical sides","分别加水平边和竖直边，求周长"),tr("왼쪽 위에서 시작해 둘레를 따라가요. 오른쪽으로 간 총길이와 왼쪽으로 간 총길이는 같아요.","Trace the boundary from the top left. The total distance right equals the total distance left.","从左上角沿边界走。向右的总长度等于向左的总长度。"),[
      step(tr("가로 모서리의 길이 합은 18이에요","The horizontal boundary length is 18","水平边总长为18"),
        tr("시계 방향으로 따라가면 오른쪽으로 가는 가로변은 길이 5와 4인 두 곳이에요. 닫힌 둘레이므로 왼쪽으로도 9만큼 가서 가로 합은 18이에요.","Along the clockwise boundary the right-going sides have lengths 5 and 4. The boundary closes, so the left-going sides also total 9, giving 18.","顺时针走，向右两段长5和4。边界闭合，向左也共走9，所以水平总长是18。"),[237,683,482,820],
        [line(262,704,434,704),line(332,768,468,768)],["2 × (5 + 4) = 18"]),
      step(tr("세로 6을 더하면 둘레가 24예요","Add 6 of vertical length to get a perimeter of 24","再加竖直边总长6，周长是24"),
        tr("왼쪽 변을 3만큼 올라가요. 나머지 세로변은 전부 내려가는 변이라 길이 합이 3이에요. 세로 총 6을 가로 18에 더하면 24예요.","The left side rises by 3. The remaining vertical sides all go down and therefore also total 3. Add the vertical 6 to 18 to get 24.","左边向上走3。其余竖直边都向下，总长也为3。竖直总长6加水平18，得24。"),[236,690,483,820],
        [line(258,707,258,811),line(435,707,435,734),line(329,737,329,767),line(469,769,469,811)],["18 + 2 × 3 = 24"])
    ],practice(tr("가로·세로 변으로 둘러싸인 도형을 한 바퀴 돌아요. 오른쪽으로 간 길이의 합이 11 cm, 위쪽으로 간 길이의 합이 4 cm라면 둘레는 몇 cm인가요?","Walk around a rectilinear shape. The right-going sides total 11 cm and the upward sides total 4 cm. What is the perimeter in centimetres?","沿直角多边形的边界走一圈。向右共11厘米，向上共4厘米。周长是多少厘米？"),30,tr("왼쪽과 오른쪽의 길이 합이 각각 11 cm이고, 위와 아래는 각각 4 cm예요. 2×(11＋4)＝30 cm예요.","Left and right each total 11 cm, and up and down each total 4 cm. The perimeter is 2×(11＋4)＝30 cm.","向左和向右各11厘米，向上和向下各4厘米。周长为2×(11＋4)＝30厘米。"))),
    lesson(16,"geometry","use-corner-cubes-to-bound-fully-painted-faces",tr("모서리·꼭짓점의 작은 정육면체로 색칠 가능한 면 판단하기","Use the corner cubes to bound the fully red faces","用角上的小正方体判断最多能涂满几面"),tr("큰 정육면체에서 세 면이 만나는 꼭짓점을 살펴보세요. 그 자리에 놓인 작은 정육면체가 빨간 면을 세 개 보여 줄 수 있나요?","At a corner of the large cube, three faces meet. Can one small cube show red on all three?","大正方体的一个顶点处有三个面。放在那里的小正方体能露出三个红面吗？"),[
      step(tr("어느 꼭짓점도 빨간색 큰 면 세 개를 동시에 만날 수 없어요","No corner can belong to three completely red large faces","任一顶点都不能同时接着三个全红的大面"),
        tr("한 꼭짓점 자리에는 작은 정육면체 한 개가 놓이고, 그 조각의 겉면 세 개가 보여요. 빨간 면은 두 개뿐이라 큰 면 다섯 개를 모두 빨갛게 하는 일은 불가능해요. 빨갛지 않은 한 면의 맞은편 꼭짓점에서 빨간 면 세 개가 만날 것이기 때문이에요.","A small corner cube exposes three faces, but has only two red faces. If five large faces were red, any corner on the face opposite the non-red one would meet three red faces. So five is impossible.","角上的小正方体露出三个面，却只有两个红面。如果有五个大面全红，在唯一非全红面正对的面上，每个顶点都会接着三个红面。所以五面不可能。"),[41,282,653,383],
        [line(151,321,435,321)]),
      step(tr("윗면과 아랫면 사이의 네 옆면은 만들 수 있어요","The four side faces can all be red","顶面与底面之间的四个侧面可全部为红"),
        tr("기둥처럼 세워 옆면 네 개를 목표로 해요. 세로 모서리의 작은 정육면체는 빨간 두 면을 바깥쪽으로, 옆면 가운데는 빨간 한 면을 바깥쪽으로 돌려 놓을 수 있어요. 네 면이 최대예요.","Choose the four side faces. Along each vertical edge, turn the two adjacent red faces outward. On the middle of a side, one red face suffices. Thus four is attainable.","选择四个侧面。竖棱上的小正方体把相邻两个红面朝外，侧面中间只需要一个红面朝外。四面可以达到。"),[75,409,576,466],
        [rect(288,414,352,454)])
    ],practice(tr("한 꼭짓점에 놓인 작은 정육면체의 밖으로 드러난 면은 세 개예요. 서로 이웃한 두 면만 빨갛다면 그 꼭짓점에서 밖으로 보일 수 있는 빨간 면은 최대 몇 개예요?","A unit cube at a corner exposes three faces and has two adjacent red faces. What is the largest number of red faces it can expose?","角上的小正方体露出三个面，只有相邻两面涂红。露出的红面最多有几个？"),2,tr("맞닿은 두 빨간 면을 바깥으로 돌리면 둘 다 보일 수 있어요.","Both red faces can face out, so two can be visible.","把相邻的两个红面都转向外，可以露出两个。"))),
    lesson(17,"geometry","compare-rotated-square-and-equal-triangle-areas",tr("기울어진 정사각형과 합동인 삼각형의 넓이 비교하기","Subtract matching triangles from the rotated square","从斜放的正方形中减去全等三角形的面积"),tr("AB를 한 변으로 하는 기울어진 정사각형을 찾고, AB의 양쪽 삼각형을 비교해요.","Find the rotated square with AB as a side. Compare the triangles on the two sides of AB.","找出以AB为边的斜正方形，再比较AB两侧的三角形。"),[
      step(tr("직사각형을 따라 생긴 네 대각선으로 정사각형을 만들어요","Four rectangle diagonals form a square","四个长方形的对角线围成正方形"),
        tr("같은 직사각형을 90°씩 돌려 놓았으므로 대각선도 같은 길이이고 이웃한 대각선끼리는 직각이에요. AB가 길이 5 cm인 한 변이므로 기울어진 정사각형의 넓이는 25 cm²예요.","The identical rectangles are arranged by quarter-turns. Their diagonals are equal and consecutive diagonals are perpendicular. With side AB of 5 cm, the tilted square has area 25 cm².","相同的长方形依次转90°摆放，对角线一样长且相邻者互相垂直。AB长5厘米，斜正方形的面积为25平方厘米。"),[273,683,454,856],
        [[[290,754],[382,704],[435,794],[345,845],[290,754]]],["5 × 5 = 25"]),
      step(tr("바깥 네 삼각형의 넓이 합은 24 cm²예요","The four outside triangles total 24 square centimetres","外围四个三角形共24平方厘米"),
        tr("큰 정사각형의 49에서 기울어진 정사각형의 25를 빼요. AB 양쪽의 삼각형은 같은 직사각형을 대각선으로 나눈 두 부분이라 넓이가 같아요. 나머지 세 곳도 그래요.","Subtract 25 from 49. The triangles across AB are halves of the same rectangle, so they have equal areas. The same pairing holds at the other three sides.","49减去25，得外围面积。AB两侧三角形是同一长方形被对角线分成的两半，面积相等。其余三边也是如此。"),[274,685,451,856],
        [[[290,754],[290,704],[382,704],[290,754]],[[290,754],[382,704],[382,754],[290,754]]],["49 − 25 = 24"]),
      step(tr("가운데 작은 정사각형의 넓이는 1 cm²예요","The little square has area one square centimetre","中间的小正方形面积为1平方厘米"),
        tr("기울어진 정사각형 안의 네 삼각형도 합해서 24 cm²예요. 25에서 그 합을 빼면 가운데 넓이는 1 cm²예요.","The four inner triangles also total 24. Removing them from the tilted square of area 25 leaves one square centimetre.","里面四个三角形的面积也共24平方厘米。从25减去24，中间剩1平方厘米。"),[280,686,448,853],
        [rect(340,749,388,801)],["25 − 24 = 1"])
    ],practice(tr("기울어진 정사각형의 넓이가 40 cm²예요. 그 안의 네 직각삼각형과 합동인 삼각형 네 개를 바깥에 붙여 넓이 68 cm²인 큰 정사각형을 만들었어요. 안쪽 네 삼각형을 빼면 남는 넓이는 몇 cm²인가요?","A tilted square has an area of 40 square centimetres. Four outside triangles make the surrounding square 68, and they match the four triangles inside. What area remains in the tilted square after removing the four inner triangles?","斜正方形面积40平方厘米。外侧四个三角形使外正方形面积达到68，并且它们与内侧四个三角形分别全等。去掉内侧四个三角形后还剩多少平方厘米？"),12,tr("바깥쪽 삼각형의 합은 68−40＝28 cm²예요. 안쪽에서도 28을 빼면 40−28＝12 cm²예요.","The outside triangles total 68−40＝28. Their matching inner triangles also total 28, leaving 40−28＝12.","外三角形共68−40＝28平方厘米，内四块也是28，剩40−28＝12。"))),
    lesson(18,"number","measure-percent-increase-against-the-starting-value",tr("처음 금액을 기준으로 증가율 구하기","Measure the increase against the initial amount","用原来的金额作基准，求增长百分比"),tr("사장 월급을 100으로 두세요. 20에서 100이 되려면 얼마가 더 필요하고, 그 액수는 처음 월급의 몇 배인가요?","Set the boss’s salary to 100. Find the increase from 20, then compare that increase with the initial 20.","把老板的薪水记作100。从20涨到100要增加多少？增加额是原来20的几倍？"),[
      step(tr("금액은 20에서 100으로 80만큼 늘어야 해요","The amount rises by 80 from 20 to 100","金额由20涨到100，增加80"),
        tr("사장 월급을 100으로 보면 왈리드 월급은 20이에요. 같은 월급이 되려면 100−20＝80을 더 받아야 해요.","If the boss earns 100 units, Waleed earns 20. It takes 80 more units to reach the same salary.","老板薪水按100份算，瓦利德得20份。要一样多，须增加100−20＝80份。"),[40,236,672,297],
        [line(250,269,334,269)],["100 − 20 = 80"]),
      step(tr("증가분은 처음 월급의 네 배, 즉 400%예요","The increase is four times the starting salary, or 400%","增加额是原薪水的4倍，即400%"),
        tr("증가율에서는 처음 월급 20이 기준이에요. 증가분 80을 20으로 나누면 4이므로 400%가 올라야 해요.","The percent increase uses the initial 20 as the base. Since 80 divided by 20 is four, the increase is 400%.","增长率以原来的20为基准。80÷20＝4，所以需要增长400%。"),[70,315,605,356],
        [rect(401,318,482,349)],["80 ÷ 20 = 4","4 × 100% = 400%"])
    ],practice(tr("물건의 가격이 60원에서 150원으로 올랐어요. 처음 가격을 기준으로 몇 퍼센트 오른 것인가요?","A price rises from 60 to 150. What is the percent increase from the original price?","价格从60涨到150。以原价为基准，涨了百分之几？"),150,tr("늘어난 90은 처음 60의 1.5배이므로 150% 올랐어요.","The increase of 90 is 1.5 times the original 60, or 150%.","增加的90是原来60的1.5倍，所以涨了150%。"))),
    lesson(19,"geometry","maximize-cube-stacks-for-each-side-view",tr("위치마다 가능한 높이를 채워 가장 많은 쌓기나무 수 구하기","Maximise the cube stacks in each possible view","按各侧视图的高度上限，求最多正方体数"),tr("위에서 보이는 칸 수와 옆에서 보이는 최고 높이를 한 줄씩 곱해요.","For each line of stacks, multiply the number of occupied squares by the maximum height in the side view.","把每条线上俯视图中被占的格数与侧视图中的最高格数相乘。"),[
      step(tr("옆모습의 높이만큼 한 줄에 있는 칸들을 쌓을 수 있어요","Use the skyline height as each line’s maximum","侧视图给出每条线上各堆的高度上限"),
        tr("위에서 칠한 칸마다 쌓기나무 기둥이 있어요. 옆에서 같은 줄에 가려지는 기둥들은 모두 그 줄의 옆모습 높이까지 채워도 옆모습이 달라지지 않아요.","Each shaded top square has a stack. Along any line of sight, fill every stack up to that skyline height. The silhouette remains the same and the count is maximal.","俯视图中的每个阴影格都有一堆。沿同一视线的各堆都可加到该条线上侧视图的最高层，而侧影不变。"),[186,646,520,812],
        [rect(195,657,339,802),rect(367,684,515,805)]),
      step(tr("네 방향 중 최대는 24개예요","The best orientation allows 24 cubes","最佳方向可以堆24个正方体"),
        tr("옆모습 높이 2, 4, 1, 3에 맞춰 정면·뒷면·양옆을 각각 계산하면 21, 24, 23, 22개예요. 24개가 되는 방향에서는 해당 줄마다 칸 수가 3, 2, 1, 3개예요.","Try the four directions with skyline heights 2, 4, 1, 3. The totals are 21, 24, 23 and 22. The largest uses line occupancies 3, 2, 1, 3.","用侧影高度2、4、1、3分别考察四个方向，得到21、24、23、22个。最大时对应各线有3、2、1、3个占用格。"),[65,819,567,873],
        [rect(188,831,252,868)],["2 × 3 + 4 × 2 + 1 × 1 + 3 × 3 = 24"])
    ],practice(tr("위에서 본 그림에 첫 줄은 칸이 2개, 둘째 줄은 칸이 3개 있어요. 옆모습의 최고 높이가 첫 줄 4개, 둘째 줄 2개라면 최대 몇 개를 쌓을 수 있나요?","The top view has two occupied squares in the first line and three in the second. The skyline heights are four and two. What is the maximum number of cubes?","俯视图中第一条线有2个占用格，第二条线有3个。侧视的最大高度分别是4和2。最多可以堆多少个正方体？"),14,tr("첫 줄 두 칸을 각각 4층, 둘째 줄 세 칸을 각각 2층으로 채우면 2×4＋3×2＝14개예요.","Fill the two stacks to four and the three stacks to two: 2×4＋3×2＝14.","两堆各4层，三堆各2层，2×4＋3×2＝14个。"))),
lesson(20,"geometry","check-whether-paper-folds-cross-on-one-side",tr("같은 쪽 접힌 선이 서로 엇갈리는 배열 찾기","Find the layer order that crosses two folds","找出使同侧折痕相交的叠放顺序"),tr("종이를 모두 펼쳐 생각하세요. 2–3 접힌 부분과 4–5 접힌 부분은 포개면 같은 쪽에 있어요.","In the final stack the folds between 2–3 and 4–5 lie on the same side.","五层叠好后，2–3间的折边与4–5间的折边在同一侧。"),[
      step(tr("같은 쪽에 놓이는 접힌 부분을 짝지어요","Identify the folds that land on the same side","找出叠好后同侧的两条折边"),
        tr("한 줄을 모두 포개면 3을 사이에 둔 두 접힌 부분은 서로 반대쪽에 와요. 종이를 따라 하나 더 가면 다시 같은 쪽이 되므로 2–3과 4–5는 같은 쪽이에요.","When all cells are stacked, the two folds touching 3 are on opposite sides. Continuing along the strip switches sides each time. Therefore folds 2–3 and 4–5 share a side.","纸条完全叠好后，3两边的折边在相反两侧。沿纸条每走一格换一次侧，所以2–3与4–5在同侧。"),[210,443,489,526],
        [line(329,451,329,512),line(426,451,426,512)]),
      step(tr("E에서는 같은 쪽 접힌 부분이 교차해요","The same-side folds cross in option E","E中同侧折边会交叉"),
        tr("E는 위에서부터 3, 4, 2, 1, 5예요. 같은 쪽에서 3과 2를 잇는 접힌 부분 사이에 4가 들어 있고, 4를 5에 이으려면 그 선을 지나쳐야 해요. 종이를 자르지 않고는 E처럼 접을 수 없어요.","E puts the layers in order 3, 4, 2, 1, 5. On the same side, joining 4 to 5 would cross the fold joining 3 to 2 because their ends alternate. The paper cannot be folded that way.","E从上到下是3、4、2、1、5。同侧连接3和2、4和5时，两对端点交错，折边会相交。纸不剪开就无法这样折。"),[154,685,532,878],
        [rect(159,693,306,729),[[386,754],[448,754],[448,811],[386,811]],[[386,783],[494,783],[494,854],[386,854]]],[],[[352,757,"3"],[352,786,"4"],[352,815,"2"],[352,837,"1"],[352,858,"5"]])
    ],practice(tr("같은 쪽에 놓인 접힌 두 부분의 끝이 위에서부터 A, B, A, B 순이에요. 윗쪽 A 끝과 아래쪽 A 끝 사이에 B 끝이 몇 개 있나요?","The endpoints of two folds on the same side are ordered A, B, A, B from top to bottom. How many B endpoints lie between the two A endpoints?","同侧两道折边的端点从上到下依次为A、B、A、B。两个A端点之间有几个B端点？"),1,tr("첫 B만 두 A 사이에 있어요. 나머지 B는 가장 아래에 있어요.","Only the first B is between the two A endpoints. The second B is below both.","只有第一个B在两个A之间，另一个B在最下面。"))),
    lesson(21,"counting","find-a-position-in-every-consecutive-block",tr("연달아 놓인 모든 경우에 공통인 자리 찾기","Find the position shared by every possible block","找出所有连续摆法共同占据的位置"),tr("10번째가 파랑이라는 조건을 사용해 빨강 세 개가 어느 끝에 있는지부터 정하세요.","Use the blue cube in position 10 to determine which end contains the red block.","第10个是蓝色，先用这个条件确定红色三块在哪一端。"),[
      step(tr("빨강은 1–3번째, 노랑은 12번째에 있어요","Red occupies positions 1–3 and yellow is at position 12","红色在第1至3位，黄色在第12位"),
        tr("빨강 세 개가 오른쪽 끝이라면 10–12번째가 빨강이어야 하는데 10번째는 파랑이에요. 따라서 빨강은 왼쪽 끝 세 칸이고 오른쪽 끝은 노랑이에요.","A red block at the right end would cover positions 10–12, contradicting the blue cube at 10. The three reds are therefore at the left, with yellow at the right end.","三块红色若在右端，就占第10至12位，但第10位是蓝色。因此红色占左端三格，右端是黄色。"),[43,311,655,464],
        [line(57,372,466,372),line(57,434,393,434)]),
      step(tr("초록 네 칸은 어느 경우에도 6번째를 지나요","Every possible green block covers position 6","每种可能的绿色块都覆盖第6位"),
        tr("초록 네 개는 4번째부터 9번째 사이에서만 연달아 놓을 수 있어요. 가능한 묶음은 4–7, 5–8, 6–9번째라 6번째는 언제나 초록이에요.","Four consecutive greens must fit between positions 4 and 9. The possible runs are 4–7, 5–8 and 6–9. All contain position 6.","四个绿色连续占位，只能放在第4至9位之间。可能是4–7、5–8或6–9，三种都有第6位。"),[161,642,529,858],
        [line(198,757,363,757),line(245,792,409,792),line(291,827,456,827),line(306,753,306,843)],[],[[208,742,"4"],[255,742,"5"],[301,742,"6"],[349,742,"7"],[395,742,"8"],[442,742,"9"]])
    ],practice(tr("연달아 놓인 초록 상자 다섯 개가 3번째부터 9번째 사이에 들어가요. 모든 배치에서 초록인 자리는 몇 개예요?","Five consecutive green boxes fit within positions 3–9. How many positions are green for every placement?","五个绿色盒子连放在第3至9位之间。每一种摆法中都为绿色的位置有几个？"),3,tr("가능한 범위는 3–7, 4–8, 5–9예요. 모두 포함하는 자리는 5, 6, 7번째 세 개예요.","The ranges are 3–7, 4–8 and 5–9. Their common positions are 5, 6 and 7, three in total.","可能范围为3–7、4–8、5–9，公共位置是5、6、7，共三个。"))),
    lesson(22,"geometry","use-reflection-symmetry-and-the-quadrilateral-angle-sum",tr("접은 도형의 대칭과 사각형 내각의 합 이용하기","Use fold symmetry and the quadrilateral angle sum","用折叠对称和四边形内角和求角"),tr("두 변을 같은 대각선에 포개면 접힌 모양의 두 각이 대각선을 기준으로 서로 대응해요.","Both sides fold onto the same diagonal. Two angles of the folded shape correspond across the diagonal.","两条边都折到同一条对角线上。折后有两个角关于对角线对称。"),[
      step(tr("남는 한 각은 45°, 다른 한 각은 90°예요","Two of the remaining corners are 45° and 90°","保留下来的两个角分别为45°和90°"),
        tr("대각선은 정사각형의 꼭짓점 각 90°를 반으로 나눠요. 그 양쪽에서 같은 방법으로 접으므로 끝에 남는 뾰족한 각은 45°예요. 맞은편 모서리는 직각으로 남아요.","The diagonal bisects a 90° square corner. Equal folds onto that diagonal leave a 45° tip. The opposite corner stays at 90°.","对角线平分正方形的90°角。两侧同样折向它，尖角留下45°，对面的角仍为90°。"),[248,339,500,466],
        [line(258,349,360,453),[[471,451],[471,441],[481,441]],[[389,363],[394,360],[402,359]]],["90° ÷ 2 = 45°"]),
      step(tr("같은 두 각이 225°를 나누어 가져요","The equal pair shares 225 degrees","相等的两个角平分225°"),
        tr("사각형의 네 각을 더하면 360°예요. 45°와 90°를 빼면 225°가 남고, 접는 모양의 대칭 때문에 남은 두 각의 크기가 같아요. 각 112.5°가 가장 큰 각이에요.","Subtract 45° and 90° from 360° to leave 225°. Fold symmetry makes the other two angles equal, so each is 112.5°, the largest.","四边形内角共360°。减去45°与90°后剩225°。折叠对称使另两个角相等，各112.5°，也是最大的角。"),[361,332,498,465],
        [[[419,439],[429,440],[435,447]],[[467,389],[469,400],[479,406]]],["360° − 45° − 90° = 225°","225° ÷ 2 = 112.5°"])
    ],practice(tr("사각형의 두 각이 각각 90°와 80°이고, 나머지 두 각은 서로 같아요. 같은 각 하나는 몇 도인가요?","Two angles of a quadrilateral are 90° and 80°. The remaining two are equal. How many degrees is either of them?","四边形中两角分别为90°、80°，另两角相等。相等的一个角是多少度？"),95,tr("나머지 합은 360−90−80＝190°이고 반으로 나누면 95°예요.","The remaining sum is 190°, so each is 95°.","其余两角和为190°，各95°。"))),
    lesson(23,"number","count-four-digit-multiples-of-a-least-common-multiple",tr("조건을 최소공배수로 모아 네 자리 수 세기","Combine divisibility conditions with the least common multiple","用最小公倍数合并条件并数四位数"),tr("절반이 2의 배수라면 원래 수는 4의 배수예요. 다른 조건도 같은 방법으로 바꿔요.","If the half is a multiple of 2, the original number is a multiple of 4. Apply this to the other conditions.","一半是2的倍数，原数就是4的倍数。用同样方法处理其他条件。"),[
      step(tr("4, 9, 25의 공배수여야 해요","The number must be a multiple of 4, 9 and 25","这个数必须是4、9、25的公倍数"),
        tr("절반, 3분의 1, 5분의 1이 각각 2, 3, 5로 나누어떨어져요. 원래 수는 4, 9, 25로 나누어떨어져야 해요. 세 수는 서로소이므로 최소공배수는 900이에요.","A half, third and fifth are divisible by 2, 3 and 5 respectively. So the original number is divisible by 4, 9 and 25. These are pairwise coprime, and their least common multiple is 900.","一半、三分之一、五分之一依次能被2、3、5整除。原数须被4、9、25整除。这三个数两两互质，最小公倍数为900。"),[41,703,659,766],
        [line(70,754,653,754)],["4 × 9 × 25 = 900"]),
      step(tr("900의 두 배부터 열한 배까지 세어요","Count from the second through the eleventh multiple","从900的2倍数到11倍"),
        tr("네 자리인 첫 배수는 1800이고 마지막은 9900이에요. 곱하는 수 2부터 11까지가 모두 들어가서 열 개예요.","The first four-digit multiple is 1800 and the last is 9900. The multipliers 2 through 11 give ten values.","最小的四位倍数是1800，最大是9900。乘数从2到11，共10个。"),[78,786,589,829],
        [rect(397,793,467,825)],["11 − 2 + 1 = 10"])
    ],practice(tr("세 자리 수 중에서 120의 배수는 몇 개인가요?","How many three-digit multiples of 120 are there?","120的三位数倍数有几个？"),8,tr("120×1부터 120×8＝960까지이고 다음 배수는 1080이라 여덟 개예요.","From 120×1 through 120×8＝960, there are eight. The next is 1080.","从120×1到120×8＝960，共8个，下一个是1080。"))),
    lesson(24,"counting","eliminate-a-score-by-comparing-row-and-column-totals",tr("심사표의 가로·세로 합으로 첫 후보를 제거하기","Use the score table to rule out one candidate","用评分表的行列条件排除候选分数"),tr("바헤르의 셋째 점수와 에마드의 셋째 점수를 먼저 찾으세요.","Find Baher’s and Emad’s scores from judge III first.","先确定第三位评委给巴赫尔和埃马德的分数。"),[
      step(tr("셋째 심사위원의 3점은 바헤르, 4점은 에마드예요","Judge III gave Baher 3 and Emad 4","第三位评委给巴赫尔3分、埃马德4分"),
        tr("바헤르는 5점에서 첫 두 점수 0, 2를 빼면 3점이에요. 에마드의 11점은 4, 4, 3으로만 만들 수 있어요. 셋째 심사위원의 3점은 이미 바헤르가 받아 에마드는 4점이에요.","Baher’s third score is 5 minus 0 and 2, so it is 3. Emad’s total of 11 requires 4, 4 and 3. Judge III has already given Baher 3, so Emad’s third score is 4.","巴赫尔的第三项为5−0−2＝3。埃马德的11分只能由4、4、3组成。第三位评委把3分给了巴赫尔，故给埃马德4分。"),[218,646,499,787],
        [rect(325,682,367,781),rect(453,683,495,781)],["5 − 0 − 2 = 3","4 + 4 + 3 = 11"]),
      step(tr("아담의 셋째 점수는 1이나 2여야 해요","Adam’s third score must be 1 or 2","亚当的第三项只能是1或2"),
        tr("아담의 둘째와 셋째 점수 합은 7−2＝5예요. 셋째에서 이미 3과 4가 쓰였고, 0이라면 둘째가 5가 되어 범위를 벗어나요. 따라서 두 후보가 남아요.","Adam’s last two scores sum to 5. Judge III has already used 3 and 4. A zero would require a 5 from judge II. Only 1 and 2 remain.","亚当的后两项合计5分。第三位评委已用3和4。若第三项为0，则第二项要给5分，超出范围。因此只剩1或2。"),[217,649,500,787],
        [rect(284,682,329,782),rect(282,738,493,766)],["7 − 2 = 5"]),
      step(tr("2점을 넣으면 첫째 심사위원이 줄 수 없는 4점이 남아요","Trying 2 leaves nowhere to put judge I’s 4","若填2，第一位评委的4分便无处可给"),
        tr("셋째가 2라면 둘째 줄은 표 순서로 3, 2, 0, 1, 4예요. 첫째의 4점은 사메르나 데이비드 몫인데, 사메르는 총점이 3이고 데이비드는 총점 4 중 이미 1점을 받았어요. 따라서 셋째는 1점이에요.","If Adam gets 2 from judge III, row II is 3, 2, 0, 1, 4. Judge I’s 4 can only go to Samer or David. Samer totals 3 and David already has 1 of his 4. So Adam’s third score is 1.","若亚当第三项为2，第二行依次为亚当3、巴赫尔2、萨默0、戴维1、埃马德4。第一行的4只能给萨默或戴维，但萨默总分3，戴维已有1且总分4，均不可能。所以亚当第三项是1。"),[218,648,502,787],
        [rect(365,681,452,715),rect(367,758,452,782)],["3, 2, 0, 1, 4"])
    ],practice(tr("한 심사위원이 네 사람에게 0, 1, 2, 3점을 한 번씩 줘요. 민지 0점, 준 2점, 소라 3점이 적혀 있다면 남은 한 사람은 몇 점인가요?","A judge gives 0, 1, 2 and 3 to four people, using each score once. Three receive 0, 2 and 3. What score remains?","评委给四人各打0、1、2、3分，每分用一次。三人已得0、2、3分，另一人得几分？"),1,tr("0, 2, 3을 이미 사용했으므로 1점이 남아요.","The used scores are 0, 2 and 3, leaving 1.","0、2、3已经用过，只剩1分。"))),
lesson(25,"algebra","factor-the-sum-of-adjacent-products",tr("이웃한 변의 곱을 묶어 네 변의 수의 합 구하기","Factor the adjacent products to find the sum on the edges","给相邻两边的乘积和因式分解，再求四边的数的和"),tr("네 변을 차례로 a, b, c, d라고 쓰고, a가 들어가는 곱과 c가 들어가는 곱을 묶어 보세요.","Label the sides a, b, c and d in order. Group the products containing a and those containing c.","依次记四条边上的数为a、b、c、d。把含a的两项和含c的两项分别合并。"),[
      step(tr("꼭짓점의 네 곱에서 공통인 부분을 꺼내요","Factor the four corner products","把四个顶点的乘积分组提取公因式"),
        tr("꼭짓점의 수는 ab, bc, cd, da예요. ab와 da는 a로, bc와 cd는 c로 묶으면 두 묶음 모두 b＋d가 남아요.","The corner values are ab, bc, cd and da. Factor a out of ab and da, and c out of bc and cd. Both groups contain b＋d.","顶点写ab、bc、cd、da。ab与da提取a，bc与cd提取c，两组都含有b＋d。"),[43,274,662,393],
        [line(61,351,572,351)],["ab + bc + cd + da = (a + c)(b + d)"]),
      step(tr("두 묶음의 곱이 15이므로 합은 8이에요","The two factors multiply to 15 and add to 8","两个因数的积是15、和是8"),
        tr("각 변의 수는 양의 정수라 a＋c와 b＋d는 모두 2 이상이에요. 곱이 15인 이런 두 수는 3과 5뿐이에요. 네 변의 수의 합은 3＋5＝8이에요.","Both sums are at least two because the side values are positive integers. The only factor pair of 15 with both factors at least two is 3 and 5. The four values therefore sum to 8.","四边上的数都是正整数，所以两组和至少为2。积为15且两数至少为2的因数对只有3和5。四个数的和是8。"),[78,411,582,462],
        [rect(294,418,349,452)],["(a + c)(b + d) = 3 × 5","3 + 5 = 8"])
    ],practice(tr("네 변에 양의 정수를 쓰고, 각 꼭짓점에 이웃한 두 변의 수의 곱을 써요. 꼭짓점 네 수의 합이 21이라면 네 변에 쓴 수의 합은 얼마인가요?","Label four sides with positive integers and each corner with the product of its two side labels. If the four corner products sum to 21, what is the total of the four side labels?","四边分别写正整数，每个顶点写相邻两边的数的积。四个顶点的数合计21，四边的数合计是多少？"),10,tr("마주 보는 변끼리 더한 두 값의 곱이 21이에요. 둘 다 2 이상이므로 3과 7이고 합은 10이에요.","The two opposite-side sums multiply to 21. Both are at least two, so the pair is 3 and 7, with sum 10.","两组对边上的数之和相乘得21，两者至少为2，所以是3和7，合计10。"))),
    lesson(26,"geometry","classify-square-tilings-by-leg-or-hypotenuse-sides",tr("정사각형 변이 삼각형의 어느 변으로 만들어지는지 나누기","Classify square tilings by their boundary edges","按方形边界由直角边或斜边组成分类"),tr("작은 삼각형 두 장은 직각변이 정사각형의 변이 되게 놓을 수 있어요. 네 장으로는 빗변이 변이 되는 정사각형도 만들 수 있어요.","Two tiles can make a square with a leg as its side. Four can make a square with a hypotenuse as its side.","两块三角形能拼成以直角边为边的正方形，四块则能拼成以斜边为边的正方形。"),[
      step(tr("한 변에 직각변과 빗변이 함께 들어갈 수 없어요","A square side cannot mix legs and hypotenuses","同一条方形边不能混用直角边和斜边"),
        tr("직각변을 1, 빗변을 √2로 두어요. 한 변에 둘 다 있으면 그 길이를 제곱할 때 √2가 남아요. 타일 한 장의 넓이는 2분의 1이라 전체 넓이는 유리수여야 하므로 두 길이를 섞을 수 없어요.","Set a leg to 1 and a hypotenuse to √2. Mixing positive numbers of them in one side leaves an irrational term when the side is squared. Each tile has area one half, so the square’s area must instead be rational.","直角边记作1，斜边为√2。若一条边混用两种长度，边长平方后仍有无理项。每块面积是二分之一，总面积必为有理数，所以不能混用。"),[42,595,651,697],
        [line(63,681,515,681)],["(m + n√2)² = m² + 2n² + 2mn√2"]),
      step(tr("직각변만 놓으면 타일 수는 2, 8, 18, 32, 50이에요","Leg-only sides give tile counts 2, 8, 18, 32 and 50","只用直角边时需2、8、18、32、50块"),
        tr("두 장으로 만든 작은 정사각형을 한 변에 한 개부터 다섯 개까지 놓을 수 있어요. 6개씩 놓으려면 72장이므로 52장을 넘어요.","Make a unit square from two tiles. Up to five such squares fit along a side. Six per side would need 72 tiles, exceeding 52.","两块拼成一个单位正方形。每边可排1至5个；若每边排6个，就需要72块，超过52块。"),[221,773,485,902],
        [rect(287,785,373,871),line(287,871,373,785)],["2 × 5² = 50","2 × 6² = 72"]),
      step(tr("빗변만 놓는 크기 세 가지를 더하면 여덟 가지예요","Hypotenuse-only sides add three more sizes","只用斜边再得三种，共八种"),
        tr("빗변을 한 변으로 하는 작은 정사각형은 네 장이 필요해요. 한 변에 한 개, 두 개, 세 개씩 놓으면 4, 16, 36장이에요. 앞의 다섯 크기와 달라 모두 여덟 가지예요.","A hypotenuse-side square needs four tiles. Arranging one, two or three along each side uses 4, 16 or 36 tiles. These differ from the five leg-only sizes, giving eight.","以斜边作边的小正方形需四块。每边排1、2、3个时用4、16、36块。与前五种不同，共八种。"),[220,774,489,913],
        [[[327,785],[378,836],[327,887],[276,836],[327,785]],line(327,785,327,887),line(276,836,378,836)],["4 × 3² = 36","4 × 4² = 64","5 + 3 = 8"])
    ],practice(tr("직각이등변삼각형 두 장으로 작은 정사각형 하나를 만들어요. 이 작은 정사각형을 가로·세로 각각 세 개씩 놓아 큰 정사각형을 만들려면 삼각형이 몇 장 필요한가요?","Two identical right isosceles triangles make a small square. How many triangles are needed for a three by three array of these small squares?","两块相同的等腰直角三角形拼一个小正方形。用这些小正方形摆成3×3的大正方形，需要几块三角形？"),18,tr("작은 정사각형 아홉 개에 두 장씩이라 3×3×2＝18장이에요.","The nine small squares use two triangles each, giving 3×3×2＝18.","九个小正方形各需两块，所以3×3×2＝18块。"))),
    lesson(27,"geometry","separate-same-layer-contacts-from-adjacent-layer-contacts",tr("같은 층의 접점과 층 사이의 접점을 나누어 세기","Count same-layer and between-layer contacts separately","分别数同层接触点和层间接触点"),tr("한 층에서 가로와 세로로 맞닿는 공의 쌍을 센 뒤, 위층 공 하나가 아래 공 몇 개에 닿는지 살펴보세요.","Count row and column contacts within layers, then count how many lower balls support each ball above.","先数每层中横、纵方向相接的球，再看上层每个球接触几个下层球。"),[
      step(tr("같은 층끼리 닿는 곳은 모두 40개예요","There are 40 contacts within layers","同层接触点共有40个"),
        tr("맨 아래 4×4에서는 가로와 세로에 12개씩 있어요. 3×3에서는 6개씩, 2×2에서는 2개씩이고, 꼭대기는 공 하나라 같은 층 접점이 없어요.","The 4×4 base has 12 contacts across rows and 12 down columns. The 3×3 layer has 6 each, the 2×2 layer has 2 each, and the one-ball top has none.","底层4×4，横纵各12个。3×3层横纵各6个，2×2层各2个，顶层只有一个球，没有同层接触点。"),[278,496,444,662],
        [line(309,525,419,525),line(309,525,309,632)],["24 + 12 + 4 = 40"]),
      step(tr("층 사이 접점 56개를 더하면 96개예요","Add 56 between layers to make 96","再加层间56个，共96个"),
        tr("위층 공은 아래에 놓인 공 네 개에 닿아요. 위층의 공 수가 각각 9개, 4개, 1개이므로 층 사이의 접점은 4×14＝56개예요. 40을 더하면 96개예요.","Every ball above the base touches four below it. There are 9, 4 and 1 upper balls, giving 4×14＝56 between-layer contacts. Add 40 for a total of 96.","底层以上每个球接触下面四个球。上层分别有9、4、1个，层间接触点为4×14＝56。加上40，共96个。"),[77,677,575,728],
        [rect(504,687,571,719)],["4 × (9 + 4 + 1) = 56","40 + 56 = 96"])
    ],practice(tr("맨 아래에 공을 3×3으로 놓고 그 위에 2×2로 공 네 개를 올려요. 위층 공 각각이 아래 공 네 개에 닿을 때 두 층 사이의 접점은 모두 몇 개인가요?","A 2×2 layer of four balls sits on a 3×3 base. Each upper ball touches four below it. How many contacts are there between the two layers?","下层球排成3×3，上层排成2×2，每个上层球接触四个下层球。两层间有几个接触点？"),16,tr("위층 공 네 개에 접점이 네 개씩이므로 16개예요.","Four top balls with four contacts each give 16.","四个上层球各有四个接触点，共16个。"))),
    lesson(28,"geometry","pair-opposite-corners-along-a-closed-perimeter",tr("마주 보는 꼭짓점끼리 거리 묶기","Pair opposite corners around the perimeter","把沿周界到相对角的距离配对"),tr("수영장 가장자리를 따라 마주 보는 두 꼭짓점 사이의 두 길을 비교해요.","Compare the two ways along the edge between opposite corners.","沿池边比较从一个角到对角的两条路线。"),[
      step(tr("맞은편 두 꼭짓점까지의 짧은 거리 합은 35 m예요","The two shortest distances to opposite corners total 35 m","到一对相对角的两条最短距离合计35米"),
        tr("마주 보는 두 꼭짓점은 둘레를 25＋10＝35 m인 두 길로 나눠요. 코치가 있는 쪽의 길이도 35 m라서 그 길 위의 코치에서 두 끝까지의 짧은 거리 합이 35 m예요.","Opposite corners split the boundary into two paths of 25＋10＝35 m. The trainer lies on one of them. Both shortest distances to that pair lie along this path, so they add to 35 m.","一对相对角把周界分成两条各25＋10＝35米的路。教练在其中一条上，到这两个角的最短距离合计35米。"),[145,568,523,798],
        [rect(214,616,464,716),line(214,616,464,616),line(464,616,464,716),line(319,608,319,624)],["25 + 10 = 35"],[[283,603,"25"],[475,679,"10"],[320,642,"X"],[202,611,"A"],[470,730,"C"]]),
      step(tr("네 꼭짓점까지의 거리 합 70 m에서 50 m를 빼요","Subtract 50 m from the total of 70 m","四角的距离共70米，减去50米"),
        tr("다른 맞은편 한 쌍도 합이 35 m예요. 네 꼭짓점까지는 총 70 m이고 세 아이가 이미 50 m를 걸었으니, 나머지 아이까지의 가장 짧은 거리는 20 m예요.","The other opposite pair also totals 35 m. The four distances sum to 70 m. The three children walked 50 m, leaving 20 m to the fourth.","另一对相对角的距离合计也是35米。四角共70米，三位孩子共走50米，到第四位的最短距离是20米。"),[74,508,588,559],
        [rect(399,512,466,546)],["2 × 35 = 70","70 − 50 = 20"])
    ],practice(tr("가로 16 m, 세로 6 m인 직사각형의 둘레 위에서 네 모서리까지 짧은 길로 가는 거리를 각각 구해 더하면 몇 m인가요?","From any point on the boundary of a 16 m by 6 m rectangle, add the shortest boundary distances to all four corners. What is the sum in metres?","在16米乘6米的长方形边上任取一点，沿边到四个角的最短距离之和是多少米？"),44,tr("마주 보는 각 쌍까지의 합이 16＋6＝22 m예요. 두 쌍이라 44 m예요.","Each opposite pair contributes 16＋6＝22 m. Two pairs give 44 m.","每对相对角的距离合计22米，两对共44米。"))),
    lesson(29,"algebra","recover-a-race-length-from-a-fixed-speed-ratio",tr("같은 시간 동안 간 거리의 비로 경주 거리 구하기","Use distances in the same time to recover the race length","用同一时段的路程比求赛程"),tr("오사마가 도착한 뒤 바데르가 도착할 때까지 두 사람이 각각 몇 m 달렸는지 구하세요.","Find how far Bader and Saad each run between Osama’s finish and Bader’s finish.","先算奥萨马到终点后、巴德尔到终点前，巴德尔和萨阿德各跑几米。"),[
      step(tr("같은 시간에 바데르는 15 m, 사아드는 13 m를 달려요","In the same interval, Bader runs 15 m and Saad 13 m","同一时段内，巴德尔跑15米，萨阿德跑13米"),
        tr("바데르는 남은 15 m를 모두 달려요. 그동안 사아드는 남은 거리가 35 m에서 22 m로 줄었어요. 빠르기가 일정하므로 빠르기의 비는 15 대 13이에요.","Bader finishes his remaining 15 m. In the same time, Saad’s remaining distance drops from 35 m to 22 m. Constant speeds give the ratio 15 to 13.","巴德尔跑完剩下的15米。同一时间，萨阿德的剩余路程从35米降到22米。速度不变，所以速度比为15比13。"),[40,295,665,437],
        [line(475,365,652,365),line(60,387,588,387)],["35 − 22 = 13","15 : 13"]),
      step(tr("20 m 차이는 비의 두 몫에 해당해요","The 20 m lead is two parts of the ratio","20米的领先距离对应比中的两份"),
        tr("오사마가 도착했을 때 바데르와 사아드의 남은 거리 차이는 20 m예요. 달린 거리도 15 대 13이라 두 몫이 20 m예요. 바데르가 달린 150 m에 남은 15 m를 더하면 165 m예요.","When Osama finishes, the gap between the runners is 20 m. Their distances already run have ratio 15 to 13, so two parts equal 20 m. Bader has run 150 m with 15 m left, making 165 m.","奥萨马到终点时，两人相差20米。已跑路程也成15比13，两份是20米。巴德尔已跑150米，另剩15米，赛程165米。"),[79,842,586,888],
        [rect(396,846,475,882)],["20 ÷ (15 − 13) = 10","15 × 10 + 15 = 165"])
    ],practice(tr("같은 곳에서 동시에 달린 두 사람의 빠르기 비가 7 대 5예요. 빠른 사람이 20 m 앞섰을 때 빠른 사람은 모두 몇 m를 달렸나요?","Two runners start together and have speed ratio 7 to 5. When the faster runner is 20 m ahead, how far has that runner travelled?","两人同时从同一点出发，速度比为7比5。快的一人领先20米时，他已跑多少米？"),70,tr("비의 두 몫이 20 m라 한 몫은 10 m예요. 일곱 몫은 70 m예요.","Two parts equal 20 m, so one part is 10 m and seven parts are 70 m.","两份是20米，一份10米，七份是70米。"))),
    lesson(30,"counting","solve-a-place-value-code-by-cases",tr("없는 숫자를 지우고 자리 조건으로 비밀번호 찾기","Use exclusions and place clues to solve the code","先排除数字，再按位置线索确定密码"),tr("어떤 숫자도 맞지 않은 줄부터 확인해 다른 줄의 후보를 지워요.","Start with the row containing no correct digits and use it to cross out candidates elsewhere.","先用全错的一行，删去其他行中不可能出现的数字。"),[
      step(tr("7, 6, 4, 2를 지우면 1과 3이 들어가요","Cross out 7, 6, 4 and 2, leaving 1 and 3 in the code","排除7、6、4、2后，密码中有1和3"),
        tr("마지막 줄의 네 숫자는 비밀번호에 없어요. 첫 줄에 남는 1과 3은 둘 다 들어가되 각각 둘째와 셋째 자리에는 없어요. 넷째 줄 때문에 1은 넷째 자리에도 못 와요.","The last clue excludes all four digits. The first clue then places 1 and 3 in the code, but outside positions 2 and 3 respectively. The fourth clue also rules out 1 in the last place.","最后一行的四个数字全不在密码中。第一行剩下1和3，二者都在密码中，但分别不在第二、第三位。第四行又说明1不在末位。"),[79,570,234,770],
        [rect(85,729,215,758),rect(119,584,178,609),rect(181,699,215,727)]),
      step(tr("9는 첫째 자리, 0은 둘째 자리에 들어가요","Nine is first and zero is second","9在第一位，0在第二位"),
        tr("둘째 줄에서 8이 맞으면 9가 없어요. 그러면 셋째 줄의 두 숫자는 5, 0이어야 해서 1, 3, 8까지 다섯 숫자가 돼요. 따라서 9가 첫째 자리예요. 셋째 줄의 맞는 자리는 둘째 자리의 0이에요.","If 8 is correct in clue two, 9 is absent. Clue three would then require 5 and 0, making five digits with 1, 3 and 8. So 9 is first. The correctly placed digit in clue three must be 0 in position two.","若第二行中的8正确，9就不在密码里。第三行便需要5、0，与1、3、8合起来有五个数字。因此9在首位。第三行位置正确的只能是第二位的0。"),[82,604,222,682],
        [rect(86,616,114,640),rect(113,646,145,675)],["9 0"]),
      step(tr("끝의 두 칸에는 1, 3 순으로 들어가요","The last two digits are 1 and 3","最后两位依次为1、3"),
        tr("남은 자리는 셋째와 넷째예요. 1은 넷째 자리에 올 수 없으므로 셋째 자리이고, 마지막 숫자는 3이에요.","Only the third and fourth positions remain. The fourth clue rules out a final 1, so 1 is third and the last digit is 3.","只剩第三、第四位。第四行说明1不能在末位，所以1在第三位，末位是3。"),[78,833,589,879],
        [rect(293,846,350,872)],["9 0 1 3"])
    ],practice(tr("네 자리 비밀번호는 8, 0, 4, 5를 한 번씩 쓰고 앞 두 자리는 80이에요. 4가 마지막에 올 수 없다면 마지막 숫자는 무엇인가요?","A four-digit code uses 8, 0, 4 and 5 once each and begins with 80. Four cannot be last. What is the last digit?","四位密码用8、0、4、5各一次，开头是80。4不能在末位。末位数字是几？"),5,tr("뒤에 남은 4와 5 중 4가 마지막이 아니므로 5가 마지막이에요.","The remaining digits are 4 and 5. Since 4 is not last, 5 is.","剩下4和5，4不能在末位，所以末位是5。")))
  ];
});
