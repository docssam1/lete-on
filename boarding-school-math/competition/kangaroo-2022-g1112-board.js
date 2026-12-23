(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2022Grade1112 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the seven-page Thales Foundation paper.
  const pageEnds = [5, 10, 14, 18, 23, 25, 30];
  const answers = "EBBDDBADEADDEBADCBBDCAECBCCDAB";
  const questionFrames = [
    [63,103,655,471], [63,490,584,560], [60,566,653,691], [61,700,652,786], [62,786,639,919],
    [61,63,650,176], [62,185,649,271], [59,275,654,578], [62,593,654,714], [61,715,654,915],
    [61,87,656,276], [61,281,651,478], [61,494,654,578], [61,598,654,865],
    [61,83,636,272], [61,293,653,465], [61,488,651,702], [61,702,653,805],
    [61,64,651,216], [61,228,654,477], [61,511,665,637], [60,642,651,716], [61,732,665,917],
    [62,95,632,482], [60,504,655,691],
    [61,88,645,294], [61,301,656,390], [60,404,655,512], [60,519,658,741], [60,742,657,912]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.56 / 708, 842.04 / 1001]
  });

  const rectangle20Grid = [
    rect(122,354,247,440), line(178,354,178,440), line(191,354,191,440),
    ...[364,373,383,392,402,411,421,430].map(y => line(178,y,191,y))
  ];
  const latticePoints = [[0,5], [0,-5], [5,0], [-5,0], [3,4], [3,-4], [-3,4], [-3,-4], [4,3], [4,-3], [-4,3], [-4,-3]];
  const latticeMarks = latticePoints.map(([x,y]) => {
    const a = 589.7 + x * 9.38;
    const b = 581.9 - y * 8.95;
    return [[a-2,b], [a,b-2], [a+2,b], [a,b+2], [a-2,b]];
  });

  return [
    lesson(1,"data","compare-sorted-bar-lengths-after-halving",tr("막대 두 개를 절반으로 줄인 뒤 다시 정렬하기","Halve two bars and sort the resulting lengths","将两条减半后重新排列"),tr("지난주의 막대 길이를 눈금 칸 수로 쓰고, 네 개 중 두 개만 반으로 줄여요.","Read last week's bars in grid units and halve exactly two of the four lengths.","用格数表示上周的条长，只将四条中的两条减半。"),[
      step(tr("지난주 길이는 3, 2, 2, 1이에요","Last week's lengths were 3, 2, 2 and 1","上周各条长度是3、2、2、1"),
        tr("막대 길이는 긴 순서대로 3, 2, 2, 1이에요. 이번 주에는 그중 정확히 두 길이만 절반이 되고, 줄인 뒤에는 길이순으로 다시 놓아요.","The bars have lengths 3, 2, 2 and 1. Exactly two lengths are halved this week. After changing them, sort the bars again from longest to shortest.","条长依次为3、2、2、1。这周恰有两条减半。改好后，要再按从长到短排序。"),[84,172,167,256],
        [line(96,194,136,194),line(96,208,124,208),line(96,223,124,223),line(96,237,109,237)],[],[[147,197,"3"],[135,210,"2"],[135,224,"2"],[119,240,"1"]]),
      step(tr("E에서는 한 막대만 줄어 있어요","In E only one bar has been shortened","E中只有一条变短"),
        tr("E의 순서는 3, 2, 2, 0.5예요. 3이 남으려면 처음의 3을 줄이지 않았어야 하고, 2가 두 개 남으려면 두 2도 그대로여야 해요. 1만 줄어든 셈이라 두 개를 줄이라는 조건에 맞지 않아요.","E reads 3, 2, 2, 0.5. Keeping a 3 and both 2s requires keeping the original three longest bars. Only the original 1 changed, so E is impossible.","E的条长是3、2、2、0.5。要保留3与两个2，原来最长的三条都不能改。只有1变短，不符合必须减半两条的条件。"),[523,380,630,473],
        [rect(551,387,624,458)],["3, 2, 2, 0.5"])
    ],practice(tr("길이가 8, 6, 4, 2인 막대에서 가장 긴 것과 가장 짧은 것만 절반으로 줄이고 다시 정렬해요. 가장 긴 막대의 새 길이는 얼마인가요?","The bars have lengths 8, 6, 4 and 2. Halve only the longest and shortest, then re-sort. What is the new longest length?","四条长度为8、6、4、2。只将最长与最短减半，再重新排序。新的最长条长是多少？"),6,tr("8은 4, 2는 1이 되고 6과 4는 그대로예요. 가장 긴 것은 6이에요.","The 8 becomes 4 and the 2 becomes 1. The unchanged 6 is now longest.","8变为4，2变为1。保持不变的6成了最长。"))),
    lesson(2,"number","count-multiples-by-the-first-and-last-quotients",tr("처음과 마지막 배수 사이의 개수 세기","Count multiples using the first and last quotients","用首尾两个商数倍数个数"),tr("100 이상에서 처음 나오는 13의 배수와 1000 미만의 마지막 배수를 구해요.","Find the first multiple of 13 at or above 100 and the last one below 1000.","找出不小于100的第一个13的倍数，以及小于1000的最后一个。"),[
      step(tr("13을 곱하는 수의 범위는 8부터 76까지예요","The multipliers run from 8 to 76","乘数从8到76"),
        tr("13×7＝91, 13×8＝104라 처음 곱하는 수는 8이에요. 13×76＝988, 13×77＝1001이라 마지막은 76이에요.","Since 13×7＝91 and 13×8＝104, the first multiplier is 8. Since 13×76＝988 and 13×77＝1001, the last is 76.","13×7＝91，13×8＝104，首个乘数为8。13×76＝988，13×77＝1001，末个乘数为76。"),[62,492,501,530],
        [line(294,512,481,512)],["13 × 8 = 104","13 × 76 = 988"]),
      step(tr("양 끝을 포함해 69개예요","Counting both ends gives 69","首尾都计入，共69个"),
        tr("8부터 76까지의 자연수를 세면 돼요. 양 끝도 포함하므로 76−8＋1＝69개예요.","Count the integers from 8 to 76, including both endpoints: 76−8＋1＝69.","计算从8到76的整数个数，包含首尾，得76−8＋1＝69。"),[74,535,579,560],
        [rect(189,538,230,558)],["76 − 8 + 1 = 69"])
    ],practice(tr("세 자리 자연수 중 20으로 나누어떨어지는 것은 몇 개인가요?","How many positive three-digit integers are multiples of 20?","三位正整数中，有多少个是20的倍数？"),45,tr("20을 5부터 49까지 곱한 수라 49−5＋1＝45개예요.","The multipliers run from 5 through 49, giving 49−5＋1＝45.","乘数从5到49，包含首尾，共49−5＋1＝45个。"))),
    lesson(3,"counting","compare-partial-age-orders",tr("나이의 순서를 비교해 같을 수 있는 두 사람 찾기","Use the age order to find who could be the same age","根据年龄次序找可能同龄的两人"),tr("모든 사람을 한 줄에 세우기 전에 주어진 두 비교를 따로 쓰세요.","Write the given comparisons before trying to put everyone in one order.","先分别写出给定的大小关系，再考虑总顺序。"),[
      step(tr("찰리, 벨라, 릴리의 순서가 정해져요","Charlie, Bella and Lily have a fixed order","查理、贝拉、莉莉的年龄次序已知"),
        tr("찰리는 벨라보다 어리고, 벨라는 릴리보다 어려요. 또 테디도 벨라보다 나이가 많아요.","Charlie is younger than Bella, and Bella is younger than Lily. Teddy is also older than Bella.","查理比贝拉小，贝拉比莉莉小。泰迪也比贝拉大。"),[64,568,659,608],
        [line(163,586,353,586),line(367,586,500,586)]),
      step(tr("릴리와 테디는 나이가 같아도 돼요","Lily and Teddy could be the same age","莉莉与泰迪可以同龄"),
        tr("릴리와 테디는 모두 벨라보다 나이가 많지만 둘 사이의 순서는 주어지지 않았어요. 예를 들어 찰리 8살, 벨라 9살, 릴리와 테디가 10살이면 모든 조건에 맞아요.","Lily and Teddy are both older than Bella, and neither is required to be older than the other. Charlie can be 8, Bella 9, and Lily and Teddy both 10.","莉莉和泰迪都比贝拉大，却没有规定谁更大。例如查理8岁、贝拉9岁，莉莉和泰迪都10岁，就符合条件。"),[75,644,587,688],
        [rect(264,647,368,668)])
    ],practice(tr("민아는 지수보다 나이가 많고, 수현은 지수보다 나이가 적어요. 수현과 민아 중 나이가 더 많은 쪽을 쓰세요. 수현이면 1, 민아이면 2예요.","Mina is older than Jisu, and Suhyeon is younger than Jisu. Enter 1 if Suhyeon is older than Mina and 2 if Mina is older than Suhyeon.","敏雅比智秀大，秀妍比智秀小。若秀妍较大则填1，若敏雅较大则填2。"),2,tr("수현보다 지수가 나이가 많고 지수보다 민아가 나이가 많아서 민아예요.","The order is Suhyeon, Jisu, Mina from youngest to oldest, so Mina is older.","从小到大是秀妍、智秀、敏雅，所以敏雅较大。"))),
    lesson(4,"number","use-prime-factors-to-recover-digits",tr("자리 숫자의 곱을 소인수분해해 합 구하기","Factor the digit product to find the digit sum","分解各位数字的乘积，求数位和"),tr("15를 두 소수의 곱으로 쓰고, 나머지 자리에 어떤 수가 올 수 있는지 생각해요.","Factor 15 into two primes, then consider the remaining digits.","把15分解成两个质数的乘积，再判断其他位能填什么。"),[
      step(tr("1이 아닌 자리 숫자는 3과 5예요","The only non-one digits are 3 and 5","不为1的数码只有3与5"),
        tr("곱이 15라 0은 없어요. 15는 3×5이고 15 자체는 한 자리 숫자가 아니므로 3과 5를 한 번씩 써요. 나머지 자리에서 곱을 바꾸지 않는 숫자는 1이에요.","No digit is zero. The product 15 factors as 3×5, and 15 is too large for one digit. The other digits must be 1 to leave the product unchanged.","乘积不为0，因此没有0。15＝3×5，而15不能放在一位，所以各用一个3和5。其余各位为1，乘积才不变。"),[63,704,655,753],
        [line(211,724,476,724)],["15 = 3 × 5"]),
      step(tr("나머지 여덟 자리를 더하면 합이 16이에요","The eight ones make the total 16","再加上八个1，和是16"),
        tr("열 자리에서 3과 5에 쓴 두 자리를 빼면 여덟 자리예요. 따라서 자리 숫자의 합은 3＋5＋8＝16이에요.","After using 3 and 5, there are eight digits left. Their sum brings the total to 3＋5＋8＝16.","这十个数位中用去3与5所在的两位，还剩八位。数位和为3＋5＋8＝16。"),[76,759,575,785],
        [rect(406,761,456,780)],["3 + 5 + 8 = 16"])
    ],practice(tr("여섯 자리 수의 자리 숫자들을 모두 곱하면 35예요. 자리 숫자의 합은 얼마인가요?","The product of the digits of a six-digit number is 35. Find their sum.","一个六位数各位数字之积为35。数位和是多少？"),16,tr("35＝5×7이고 나머지 네 자리는 1이라 5＋7＋4＝16이에요.","Use 5 and 7 along with four ones, giving 5＋7＋4＝16.","35＝5×7，另四位都是1，所以5＋7＋4＝16。"))),
    lesson(5,"geometry","replace-equal-arcs-along-a-shaded-boundary",tr("길이가 같은 호로 바꾸어 색칠한 부분의 둘레 구하기","Replace equal-length arcs to find the shaded perimeter","用等长的弧替换，求阴影部分的周长"),tr("반지름이 같은 두 원에서 같은 두 교점을 잇는 짧은 호의 길이를 비교해요.","Compare the short arcs joining the same two intersection points on equal circles.","比较两个同样大小的圆中连接同一对交点的短弧。"),[
      step(tr("교점을 잇는 선을 기준으로 두 호가 대칭이에요","The two arcs reflect across the common chord","两条弧关于公共弦对称"),
        tr("바깥 원이 가운데 원을 파고든 곳의 두 교점을 이어요. 두 원은 반지름이 같으므로 교점을 잇는 선을 기준으로 두 짧은 호가 대칭이에요. 색칠 경계에 있는 안쪽 호와 가운데 원에서 빠진 호의 길이가 같아요.","Join the two intersections of a neighbouring circle and the central circle. Their radii agree, so the short arcs reflect across this chord. The inward boundary arc and the missing central arc have the same length.","连接外侧圆与中心圆的两个交点。两圆半径相同，所以两条短弧关于这条弦对称。阴影向内凹的弧与中心圆缺掉的弧等长。"),[466,789,632,922],
        [line(520,831,525,870),line(563,823,576,849),line(546,876,576,851)]),
      step(tr("세 곳을 바꾸면 가운데 원 한 바퀴가 돼요","Replace all three arcs to recover the central circle","替换三处后，得到中心圆的整圈"),
        tr("세 곳에서 움푹 들어간 호를 길이가 같은 바깥쪽 호로 바꿔도 둘레는 그대로예요. 바꾼 뒤에는 반지름 1인 가운데 원 한 바퀴이므로 길이는 2π예요.","Replace the three inward arcs with their equal-length central arcs. The new boundary is the full central circle of radius 1, with circumference 2π.","把三条内凹弧换成等长的中心圆弧，周长不变。换完就是半径为1的中心圆一周，长为2π。"),[466,787,631,922],
        [[[516,848],[521,833],[534,821],[550,817],[566,824],[577,838],[577,854],[569,867],[554,876],[536,876],[524,866],[517,853],[516,848]]],["2 × π × 1 = 2π"])
    ],practice(tr("원 둘레의 짧은 호 세 개를 각각 길이가 같은 안쪽 호로 바꿨어요. 원의 반지름이 4 cm면 새 경계의 길이는 몇 π cm인가요? π 앞의 수를 쓰세요.","Three short arcs of a circle are replaced by inward arcs of the same lengths. If the radius is 4 cm, find the new perimeter in π centimetres. Enter the coefficient of π.","圆周上三条短弧分别换成等长的内凹弧。半径为4厘米，新的周长是几π厘米？填π的系数。"),8,tr("경계의 길이는 바뀌지 않아 2×π×4＝8π cm예요.","The total length is unchanged: 2×π×4＝8π cm.","周长不变，为2×π×4＝8π厘米。"))),
    lesson(6,"number","list-restricted-digits-in-number-order",tr("0과 2로 이루어진 수를 자릿수 순서로 나열하기","List numbers made of 0 and 2 by number of digits","按位数排列只由0与2组成的数"),tr("맨 앞자리는 0일 수 없어요. 한 자리부터 네 자리까지 나누어 써 보세요.","The first digit cannot be 0. List the numbers by length, from one to four digits.","首位不能为0。把数按一位、两位、三位、四位分组来列。"),[
      step(tr("한 자리부터 세 자리까지 일곱 개를 써요","List the first seven entries by length","按位数列出前七个数"),
        tr("한 자리는 2, 두 자리는 20과 22예요. 세 자리는 200, 202, 220, 222예요. 자릿수가 같으면 앞자리부터 작은 쪽을 먼저 놓아요.","The one-digit entry is 2. The two-digit entries are 20 and 22. The three-digit entries are 200, 202, 220 and 222. For equal lengths, compare digits from the left.","一位数只有2；两位数为20、22；三位数为200、202、220、222。位数相同，从最高位开始比较。"),[62,63,548,151],
        [line(355,91,464,91)],["2, 20, 22","200, 202, 220, 222"]),
      step(tr("열한 개 중 여섯 번째가 가운데예요","The sixth of eleven entries is the middle","11个数的中间是第6个"),
        tr("2022 이하인 네 자리 수는 2000, 2002, 2020, 2022예요. 모두 열한 개이므로 가운데인 여섯 번째 수는 220이에요.","The four-digit entries up to 2022 are 2000, 2002, 2020 and 2022. There are eleven entries in total. The sixth is 220.","不大于2022的四位数有2000、2002、2020、2022。总共11个，中间第6个是220。"),[77,151,585,178],
        [rect(186,153,230,173)],["1 + 2 + 4 + 4 = 11"])
    ],practice(tr("1부터 333까지의 수 중 0과 3만 쓰는 수를 크기순으로 나열해요. 목록의 가운데 수는 무엇인가요?","List the integers from 1 to 333 whose digits are only 0 and 3. What is the middle entry in increasing order?","把1到333中只使用0和3的整数从小到大排列，中间的数是多少？"),300,tr("3, 30, 33, 300, 303, 330, 333 중 네 번째가 가운데이므로 300이에요.","The seven entries are 3, 30, 33, 300, 303, 330 and 333. The fourth is 300.","七个数为3、30、33、300、303、330、333。第4个是300。"))),
    lesson(7,"algebra","use-nonnegative-squares-to-check-for-real-solutions",tr("제곱의 합이 0이 되는 조건 찾기","Find when a sum of squares can be zero","判断平方和何时能等于0"),tr("두 제곱은 모두 0 이상이에요.","Both squares are nonnegative.","两个平方都不小于0。"),[
      step(tr("제곱의 합이 0이면 각 제곱도 0이에요","A zero sum forces both squares to vanish","平方和为0时，每项都必须为0"),
        tr("실수의 제곱은 음수가 될 수 없어요. 두 수의 제곱을 더해서 0이 되려면 두 제곱이 각각 0이어야 해요.","A real square cannot be negative. For two such squares to sum to zero, both must be zero.","实数的平方不能为负。两个平方相加为0，必须两项都等于0。"),[61,189,613,239],
        [line(396,207,537,207)],["(x − 2)² = 0","(x + 2)² = 0"]),
      step(tr("두 조건을 함께 만족하는 실수가 없어요","No real number satisfies both conditions","没有实数同时满足两项条件"),
        tr("첫 제곱이 0이면 x＝2, 둘째 제곱이 0이면 x＝−2예요. x가 두 수일 수는 없으므로 실수 해는 0개예요.","The first square needs x＝2 while the second needs x＝−2. No real number meets both conditions, so there are zero real solutions.","第一项为0要求x＝2，第二项为0要求x＝−2。两项条件不能同时成立，所以实数解有0个。"),[74,245,577,272],
        [rect(77,247,110,269)],["x = 2","x = −2"])
    ],practice(tr("실수에서 (x−5)²＋(x−5)²＝0의 해는 몇 개인가요?","How many real solutions does (x−5)²＋(x−5)²＝0 have?","方程(x−5)²＋(x−5)²＝0有几个实数解？"),1,tr("두 제곱은 x＝5일 때 함께 0이 돼요. 실수 해는 5 하나뿐이에요.","Both squares vanish only at x＝5, so there is one real solution.","只有x＝5时两个平方都为0，因此有一个实数解。"))),
    lesson(8,"geometry","compare-arcs-by-radius-and-fraction-of-a-turn",tr("반지름과 원의 몇 분의 몇인지로 호의 길이 비교하기","Compare arc lengths using radius and fraction of a turn","用半径和所占周角比较弧长"),tr("작은 원의 반지름을 한 칸으로 두고, 호마다 반지름과 45° 칸 수를 확인해요.","Use one grid unit as the small circle's radius, and count 45° sectors for each arc.","以小圆半径为1格。对每条弧，分别看它的半径和占几个45°扇区。"),[
      step(tr("원을 여덟 등분하면 한 칸이 45°예요","The eight equal sectors each span 45°","圆周角八等分，每份是45°"),
        tr("작은 회색 원의 반지름은 한 칸이라 둘레는 2π예요. 같은 중심의 원들은 반지름이 각각 2칸, 3칸, 4칸이에요. 반지름이 클수록 같은 중심각에서 호가 더 길어요.","The small circle has radius 1 and circumference 2π. The other radii are 2, 3 and 4. For the same central angle, a larger radius gives a longer arc.","小灰圆半径为1格，周长为2π。其余同心圆半径为2、3、4格。圆心角相同时，半径越大，弧越长。"),[84,351,282,552],
        [line(183,453,200,453),line(183,446,250,446)],["2π × 1 = 2π"]),
      step(tr("호 D는 반지름 4인 원의 4분의 1이에요","Arc D is one quarter of the radius-4 circle","D弧是半径为4的圆的四分之一"),
        tr("호 D는 45°짜리 두 칸에 걸쳐 있어요. 반지름이 4칸인 원의 둘레 8π 중 4분의 1이라 길이가 2π예요. 다른 호 A·B·C·E는 각각 2칸짜리 원의 8분의 3, 3칸짜리 원의 4분의 1과 8분의 1, 4칸짜리 원의 8분의 3이에요.","D spans two sectors of 45° on radius 4. Its length is one quarter of 8π, exactly 2π. A, B, C and E have radius–sector pairs (2,3), (3,2), (3,1) and (4,3).","D弧在半径4格的圆上，占两个45°扇区。弧长是8π的四分之一，即2π。A、B、C、E的半径与扇区数依次为(2,3)、(3,2)、(3,1)、(4,3)。"),[83,352,282,551],
        [[[135,402],[123,418],[116,436],[116,449],[117,466],[124,484],[135,497]]],["90/360 × 8π = 2π"])
    ],practice(tr("반지름이 6 cm인 원의 60° 호의 길이는 몇 π cm인가요? π 앞의 수를 쓰세요.","How many π centimetres long is a 60° arc of a circle of radius 6 cm? Enter the coefficient of π.","半径6厘米的圆中，60°弧长为几π厘米？填π的系数。"),2,tr("둘레 12π의 6분의 1이므로 2π cm예요.","The arc is one sixth of 12π, giving 2π cm.","它是周长12π的六分之一，等于2π厘米。"))),
    lesson(9,"algebra","compare-product-signs-using-even-and-odd-exponents",tr("거듭제곱의 홀짝으로 두 곱의 부호 비교하기","Use even and odd powers to compare product signs","用指数的奇偶性比较两个积的符号"),tr("0이 아닌 수의 짝수 제곱은 양수이고, 홀수 제곱은 원래 수의 부호를 유지해요.","A nonzero even power is positive. Odd powers preserve the original sign.","非零数的偶次幂为正，奇次幂保留原数的符号。"),[
      step(tr("첫 곱은 b와 반대 부호예요","The first product has the opposite sign to b","第一个积的符号与b相反"),
        tr("a⁴과 c²은 양수이고, b³은 b와 같은 부호예요. 앞에 음수 −2가 있으므로 첫 곱은 b와 반대 부호예요.","The factors a⁴ and c² are positive, and b³ has the sign of b. Multiplying by −2 reverses that sign.","a⁴与c²为正，b³与b同号。乘−2后变号，所以第一个积与b异号。"),[64,596,634,679],
        [line(363,619,435,619)]),
      step(tr("둘째 곱이 첫 곱과 부호가 같으려면 a는 음수예요","For the signs to match, a must be negative","要使两个积同号，a必须为负"),
        tr("c의 −4제곱은 c의 4제곱의 역수라 양수예요. 따라서 둘째 곱의 부호는 ab의 부호예요. b에 a를 곱해 b의 부호를 바꾸려면 a는 음수여야 해요.","The power c⁻⁴ is the positive reciprocal of c⁴. The second product has the sign of ab. For multiplication by a to reverse the sign of b, a must be negative.","c的负四次幂是c⁴的倒数，为正。因此第二个积与ab同号。要让b乘a后变号，a必须为负。"),[75,685,574,714],
        [rect(522,688,572,711)],["a < 0"])
    ],practice(tr("p와 q는 0이 아닌 실수예요. −p²q와 pq³의 부호가 같아요. p가 양수이면 1, 음수이면 −1을 쓰세요.","Nonzero real numbers p and q satisfy that −p²q and pq³ have the same sign. Enter 1 if p is positive or −1 if it is negative.","非零实数p、q使−p²q与pq³同号。p为正填1，为负填−1。"),-1,tr("첫 곱은 q의 반대 부호이고, 둘째 곱은 pq의 부호라 p가 음수여야 해요.","The first has the opposite sign to q and the second the sign of pq. Thus p is negative.","第一个积与q异号，第二个积与pq同号，因此p为负。"))),
    lesson(10,"geometry","average-two-equal-endpoint-distance-decompositions",tr("두 구간의 가운데 점 사이 거리 구하기","Find the distance between the two midpoints","求两线段中点之间的距离"),tr("두 중점 사이를 AB의 절반, BC, CD의 절반으로 나누어요.","Split the midpoint gap into half of AB, all of BC and half of CD.","把两中点之间的距离分成AB的一半、整个BC和CD的一半。"),[
      step(tr("두 중점 사이에는 BC가 온전히 들어가요","All of BC lies between the midpoints","整个BC都在两中点之间"),
        tr("왼쪽 중점에서 B까지는 AB의 절반이에요. B에서 C까지를 지나면 오른쪽 중점까지는 CD의 절반이에요.","The left midpoint is half of AB from B. From there, go all the way from B to C, and then half of CD to the right midpoint.","左边中点到B为AB的一半。从B到C走完整段BC，再从C走CD的一半到右边中点。"),[81,778,370,817],
        [line(125,797,286,797)],[],[[125,812,"M"],[286,812,"N"]]),
      step(tr("AC와 BD의 합을 2로 나누어요","Halve the sum of AC and BD","把AC与BD的和除以2"),
        tr("중점 사이 거리를 두 배 하면 AB＋2×BC＋CD예요. 이는 AC＋BD와 같아서 12＋18＝30 cm예요. 따라서 두 중점 사이 거리는 15 cm예요.","Twice the midpoint distance is AB＋2×BC＋CD, which is AC＋BD＝12＋18＝30 cm. Hence the midpoint distance is 15 cm.","中点距离的两倍为AB＋2×BC＋CD，也就是AC＋BD＝30厘米。所以两中点距离为15厘米。"),[81,778,369,817],
        [line(104,793,227,793),line(148,802,345,802)],["12 + 18 = 30","30 ÷ 2 = 15"])
    ],practice(tr("일직선 위에 A, B, C, D가 이 순서로 놓여 있어요. AC＝14 cm, BD＝22 cm일 때 AB의 중점과 CD의 중점은 몇 cm 떨어져 있나요?","Points A, B, C and D lie in order on a line. If AC＝14 cm and BD＝22 cm, how far apart are the midpoints of AB and CD?","A、B、C、D依次在同一直线上。若AC＝14厘米、BD＝22厘米，AB与CD的中点相距多少厘米？"),18,tr("두 중점 사이 거리의 두 배가 AC＋BD＝36 cm이므로 답은 18 cm예요.","Twice the distance is AC＋BD＝36 cm, so the distance is 18 cm.","距离的两倍为AC＋BD＝36厘米，所以相距18厘米。"))),
    lesson(11,"number","find-the-next-decimal-with-distinct-digits",tr("자리 숫자가 모두 다른 다음 소수 찾기","Find the next decimal with all distinct digits","找出下一个数码互不相同的小数"),tr("현재 91.876보다 커야 해요. 91로 시작하는 수 중 가능한 것이 남아 있을까요?","The next reading must exceed 91.876. Can any larger reading still begin with 91?","下一次数值要大于91.876。是否还能以91开头？"),[
      step(tr("91로 시작하는 더 큰 수에는 숫자가 반복돼요","Every larger 91-prefix reading repeats a digit","以91开头的更大读数都会重号"),
        tr("91.87로 시작해 더 커지려면 마지막이 7, 8, 9 중 하나라 숫자가 반복돼요. 91.88과 91.89로 시작해도 8 또는 9가 반복되고, 91.9도 9가 반복돼요.","Within 91.87, a larger last digit must be 7, 8 or 9, each already used. The prefixes 91.88, 91.89 and 91.9 all repeat a digit too.","若仍以91.87开头，末位要用7、8或9，都会重复。以91.88、91.89、91.9开头也都会重复数码。"),[83,155,219,202],
        [rect(92,166,144,191)],["91.876"]),
      step(tr("다음 가능한 값은 92.013이에요","The next distinct-digit reading is 92.013","下一个不重复的读数是92.013"),
        tr("정수 부분을 92로 높이고 아직 안 쓴 숫자 중 가장 작은 0, 1, 3을 차례로 놓으면 92.013이에요. 차는 0.137 m³예요.","Raise the integer part to 92. Fill the fractional places with the smallest unused digits 0, 1 and 3, in that order. The increase is 0.137 m³.","整数部分升到92。小数部分依次取最小的未用数码0、1、3，得92.013。用水量增加0.137立方米。"),[77,247,603,274],
        [rect(406,248,494,268)],["92.013 − 91.876 = 0.137"])
    ],practice(tr("계량기에 34.97이 표시돼요. 소수 둘째 자리까지 보이는 계량기에서 모든 자리 숫자가 서로 다른 다음 값까지는 물을 몇 m³ 더 쓰나요?","A meter reads 34.97 and displays hundredths. How many cubic metres of water are used before the next reading with all distinct digits?","水表显示34.97，精确到百分位。到下一个数码互不相同的读数，还需用水多少立方米？"),0.01,tr("34.98도 숫자가 모두 다르므로 차는 0.01이에요.","The next reading, 34.98, already uses distinct digits, so the increase is 0.01.","紧接着的34.98已无重复数码，所以增加0.01。"))),
    lesson(12,"geometry","use-perpendicular-midpoint-diagonals-to-find-area",tr("서로 수직인 두 대각선으로 사각형 넓이 구하기","Use the perpendicular diagonals to measure the shaded quadrilateral","用互相垂直的对角线求阴影四边形面积"),tr("음영 사각형의 가로 대각선과 세로 대각선의 길이를 큰 정사각형의 한 변과 비교해요.","Compare both shaded diagonals with the side length of the large square.","比较阴影四边形的横、竖对角线与大正方形边长。"),[
      step(tr("두 대각선은 각각 큰 정사각형 한 변의 절반이에요","Both diagonals are half a side of the large square","两条对角线均为大正方形边长的一半"),
        tr("사각형의 꼭짓점은 작은 두 정사각형에서 변의 중점이에요. 가로와 세로 대각선은 각각 한쪽 변의 절반에 다른 쪽 변의 절반을 더한 길이로, 큰 정사각형 한 변의 절반이에요.","The vertices are side midpoints. Each diagonal adds half the side of one small square and half the other. That is half the side length of the full square.","四边形顶点都是小正方形边的中点。每条对角线长等于两个小正方形的半边长之和，也就是大正方形边长的一半。"),[528,280,646,400],
        [line(553,324,603,324),line(569,307,569,357)]),
      step(tr("색칠한 곳은 전체의 8분의 1이에요","The shaded part is one eighth of the square","阴影占整个大正方形的八分之一"),
        tr("대각선이 수직이라 사각형 넓이는 두 대각선 곱의 절반이에요. 대각선 길이가 각각 큰 정사각형 변의 절반이므로 넓이는 전체의 8분의 1이에요. 전체는 24이고 색칠하지 않은 곳은 21이에요.","With perpendicular diagonals, the area is half their product. Since each is half a side of the full square, the shaded area is one eighth of 24. The remaining area is 21.","对角线垂直，四边形面积为两条对角线之积的一半。对角线均为大边长的一半，阴影占八分之一。总面积24，未涂部分为21。"),[529,282,647,402],
        [[[553,324],[569,306],[603,324],[569,357],[553,324]]],["1/2 × 1/2 × 1/2 = 1/8","24 − 3 = 21"])
    ],practice(tr("한 변이 12 cm인 정사각형 안의 사각형은 두 대각선이 수직이며 길이가 모두 큰 정사각형 한 변의 절반이에요. 안쪽 사각형의 넓이는 몇 cm²인가요?","Inside a square of side 12 cm, a quadrilateral has perpendicular diagonals, each half the square's side. Find its area in square centimetres.","边长12厘米的正方形内有一个四边形。两条对角线互相垂直，长度均为正方形边长的一半。其面积是多少平方厘米？"),18,tr("대각선은 모두 6 cm라 넓이는 6×6÷2＝18 cm²예요.","Both diagonals are 6 cm, so the area is 6×6÷2＝18 cm².","两条对角线都是6厘米，面积为6×6÷2＝18平方厘米。"))),
    lesson(13,"number","factor-powers-before-finding-the-gcd",tr("거듭제곱의 공통인수를 묶어 최대공약수 구하기","Factor out powers to find the greatest common divisor","提取幂的公因数，求最大公因数"),tr("각 합에서 지수가 더 작은 거듭제곱을 공통인수로 묶어요.","Factor out the lower power in each sum.","分别提取两项中指数较小的幂。"),[
      step(tr("각 합을 소인수의 곱으로 바꿔요","Turn each sum into a product of prime powers","把每个和写成质因数幂的乘积"),
        tr("첫째 합은 2의 2021제곱에 1＋2를 곱한 수예요. 둘째 합은 3의 2021제곱에 1＋3을 곱한 수예요.","The first sum is 2 to the power 2021 times 1＋2. The second is 3 to the power 2021 times 1＋3.","第一个和是2的2021次幂乘1＋2。第二个是3的2021次幂乘1＋3。"),[62,496,653,541],
        [line(319,513,420,513),line(426,513,556,513)],["2²⁰²¹ × 3","3²⁰²¹ × 4"]),
      step(tr("2의 작은 지수는 2, 3의 작은 지수는 1이에요","Take the smaller exponents: 2 for the prime 2 and 1 for 3","分别取较小的指数：2的指数2、3的指数1"),
        tr("두 수에서 2의 지수는 2021과 2이고, 3의 지수는 1과 2021이에요. 각각 작은 지수를 취하면 최대공약수는 2²×3＝12예요.","The exponents of 2 are 2021 and 2, and those of 3 are 1 and 2021. Use the smaller in each pair: the gcd is 2²×3＝12.","两数中，2的指数为2021与2，3的指数为1与2021。分别取较小者，最大公因数为2²×3＝12。"),[71,547,582,579],
        [rect(519,548,567,573)],["2² × 3 = 12"])
    ],practice(tr("2⁵＋2⁶과 3⁴＋3⁵의 최대공약수는 얼마인가요?","Find the greatest common divisor of 2⁵＋2⁶ and 3⁴＋3⁵.","求2⁵＋2⁶与3⁴＋3⁵的最大公因数。"),12,tr("두 수를 묶으면 2⁵×3과 3⁴×2²이에요. 공통부분의 최댓값은 2²×3＝12예요.","The factored forms are 2⁵×3 and 3⁴×2². Their gcd is 2²×3＝12.","因式分解为2⁵×3与3⁴×2²。最大公因数为2²×3＝12。"))),
    lesson(14,"counting","cover-corners-with-disjoint-neighbourhoods",tr("모서리 네 도시를 이용해 발전소의 최소 개수 구하기","Use the four corners to prove the minimum number of plants","利用四个角的城市证明电站的最少数量"),tr("모서리 도시 하나에 전기를 공급할 수 있는 모든 설치 위치를 표시해 보세요.","Mark every plant location that could supply a corner city.","标出所有能给一个角上的城市供电的位置。"),[
      step(tr("각 모서리를 공급할 수 있는 세 도시끼리 겹치지 않아요","The four corners require disjoint groups of locations","四个角可用的建站位置互不重叠"),
        tr("모서리 하나에는 그 도시나 도로 하나로 연결된 두 도시에서 공급할 수 있어요. 네 모서리에 해당하는 세 도시 묶음은 서로 겹치지 않으므로 적어도 발전소가 네 개 필요해요.","A corner can be supplied by its own plant or by a plant in either adjacent city. The four corner groups are disjoint, so at least four plants are needed.","一个角上的城市可由本城或与它直接相邻的两城供电。四个角对应的三城组不重叠，因此至少需要四座。"),[497,598,646,734],
        [[[507,621],[549,613]],[[507,621],[512,655]],[[633,630],[595,621]],[[633,630],[629,662]],[[517,724],[517,689]],[[517,724],[551,716]],[[630,720],[590,723]],[[630,720],[634,693]]]),
      step(tr("표시된 네 위치에 놓으면 열여섯 도시를 모두 공급해요","Four marked locations supply all sixteen cities","四个标出的位置能给十六城全部供电"),
        tr("첫 줄 둘째, 둘째 줄 넷째, 셋째 줄 첫째, 넷째 줄 셋째 도시에 놓아요. 발전소가 있는 도시와 바로 이웃한 도시를 세면 각 발전소가 네 도시씩, 서로 겹치지 않게 공급해요.","Place plants at row 1 column 2, row 2 column 4, row 3 column 1, and row 4 column 3. Each serves itself and its three neighbours, covering sixteen different cities.","把电站设在第1行第2列、第2行第4列、第3行第1列、第4行第3列。每座覆盖本城和三个邻城，互不重复，正好十六城。"),[495,598,648,735],
        [rect(541,604,558,622),rect(621,653,637,671),rect(509,681,525,698),rect(581,715,599,732)],["4 × 4 = 16"])
    ],practice(tr("여섯 도시가 원 모양으로 도로에 이어져 있어요. 각 발전소는 자기 도시와 양옆 도시 두 곳에 전기를 보내요. 모든 도시에 전기를 보내려면 발전소가 최소 몇 개 필요한가요?","Six cities are joined in a cycle. A plant supplies its city and the two neighbouring cities. What is the minimum number of plants that supply all cities?","六座城市用道路首尾相连。每座电站可供本城与左右两个邻城。覆盖全部城市最少需几座电站？"),2,tr("발전소 한 곳은 세 도시만 공급해요. 원에서 서로 마주 보는 두 도시에 발전소를 두면 여섯 도시가 모두 공급돼요.","One plant serves only three cities. Place two plants opposite each other to cover all six.","一座只供三城。在环上相对的两城各设一座，六城都能覆盖。"))),
    lesson(15,"geometry","fit-complementary-layers-of-a-solid",tr("아래층과 위층을 맞춰 입체 만들기","Fit two pieces across the bottom and top layers","对照上下两层拼成立体图形"),tr("완성 모양을 아래층과 위층으로 나누어 보고, 한 조각을 뒤집으면 어느 빈칸이 채워지는지 확인해요.","Split the target into two layers and see which gaps a turned piece fills.","把目标分成上下两层，观察翻转一块后能补哪些空位。"),[
      step(tr("첫 조각은 왼쪽 기둥과 아래층 두 칸을 채워요","The first piece fills the left stack and two lower cubes","第一块填左柱及下层另外两格"),
        tr("A의 첫 조각에서 두 층으로 쌓인 부분을 완성 모양의 왼쪽 기둥에 두어요. 나머지 두 큐브는 가운데 기둥과 앞쪽으로 나온 기둥의 아래층에 놓여요.","Place the first piece of A with its two-cube stack at the left. Its other cubes sit on the lower level, under the middle and front stacks.","把A第一块的两层柱放在目标左边。它余下的两块放在中间柱和前方凸出柱的下层。"),[77,152,216,214],
        [rect(102,156,156,203)],[],[[112,209,"1"]]),
      step(tr("둘째 조각을 반 바퀴 돌려 빈 네 칸을 채워요","Turn the second piece half a turn to fill the four gaps","将第二块翻转半圈，补齐四个空位"),
        tr("앞뒤 방향을 유지하고 둘째 조각의 왼쪽과 오른쪽, 위와 아래가 바뀌도록 돌려요. 두 층 기둥이 오른쪽으로 옮겨지고 나머지 두 큐브가 가운데와 앞의 위층에 들어가요. 두 조각이 겹치지 않고 여덟 칸을 채워요.","Keep front and back fixed. The half-turn puts the stack on the right and moves the other two cubes into the middle and front of the top layer.","保持前后方向，把左右和上下同时翻转。两层柱移到右侧，其余两块填中间和前方的上层，正好拼满八格。"),[542,102,628,178],
        [[[593,122],[616,126],[613,162],[590,157],[593,122]]],[],[[602,146,"2"],[580,146,"2"],[560,144,"1"],[571,163,"1"]])
    ],practice(tr("위에서 보면 T자 모양이고 위아래 두 층이 같은 쌓기나무예요. 한 조각을 놓아 왼쪽 기둥 두 칸과 가운데·앞쪽의 아래 칸을 채웠어요. 남은 빈칸 중 위층 빈칸은 몇 개인가요?","A two-layer solid has T-shaped layers. One piece fills both cubes at the left and the lower cubes at the middle and front. How many gaps remain in the top layer?","一个立体的上下两层都是T形。一块积木填满左边两层及中间、前方的下层。上层还空几格？"),3,tr("위층 네 칸 중 왼쪽 한 칸만 채웠으므로 세 칸이 남아요.","The top has four cubes, and only the left one is filled. Three remain.","上层四格仅左边一格已填，还剩三格。"))),
    lesson(16,"counting","count-bracket-slots-before-the-final",tr("결승 전에 만나는 대진 자리 세기","Count which bracket slots lead to an early meeting","计算决赛前相遇的签位"),tr("한 선수의 자리를 고정하고 8강과 준결승에서 만날 수 있는 자리를 세어요.","Fix one player's slot and count the slots they could meet in the first two rounds.","固定一名选手的签位，数出她在前两轮可能遇到的签位。"),[
      step(tr("결승 전에 만날 자리는 세 개예요","Three slots lead to a meeting before the final","三个签位会在决赛前相遇"),
        tr("마르티나와 같은 조의 다른 세 자리는 1라운드 상대 한 자리와 준결승에서 올라올 두 자리예요. 애시가 그중 어디에 있어도 반드시 이기고 올라오므로 마르티나는 결승에 가기 전에 탈락해요.","Martina can meet one slot in round one or either of two slots in her half's other match. Ash wins every match, so any of those slots means Martina loses before the final.","同一半区中，玛蒂娜首轮可遇一位，半决赛可遇另两位之一。阿什逢赛必胜，占这三个签位之一时，就会在决赛前淘汰她。"),[62,295,654,371],
        [line(97,330,497,330)],["1 + 2 = 3"]),
      step(tr("나머지 일곱 자리 중 세 자리예요","Three of the seven remaining slots cause elimination","余下七个签位中有三个会使她出局"),
        tr("마르티나 자리를 고정하면 애시는 남은 일곱 자리에 똑같은 확률로 들어가요. 결승에 못 가는 경우는 세 자리라 확률은 7분의 3이에요.","Once Martina's slot is fixed, Ash is equally likely to occupy any of seven slots. Three cause her elimination before the final, so the probability is three sevenths.","固定玛蒂娜后，阿什等可能落在其余七个签位。三个会让她在决赛前出局，所以概率为七分之三。"),[79,439,592,470],
        [rect(411,442,465,467)],["3/7"])
    ],practice(tr("16명 단판 대진에서 한 명만 내가 이길 수 없는 상대예요. 내 자리를 빼고 그 상대가 결승 전에 나와 만나게 되는 자리는 몇 개인가요?","In a 16-player knockout bracket, exactly one opponent always beats you. Excluding your own slot, how many slots would make you meet that opponent before the final?","16人单败淘汰赛中，只有一位对手一定能战胜你。除自己的签位外，有多少个签位会让你们在决赛前相遇？"),7,tr("대진의 같은 절반에 8자리가 있고, 자기 자리를 빼면 7자리예요.","Your half has eight slots. Excluding yours leaves seven.","同一半区有8个签位，去掉自己的签位剩7个。"))),
    lesson(17,"geometry","pair-new-faces-from-each-cutting-plane",tr("자르는 면마다 새로 생기는 겉면 두 개 세기","Count the pair of faces created by each cut","计算每次切割新增的一对面"),tr("한 평면으로 자르면 잘린 양쪽에 넓이가 같은 면이 생겨요.","A single cut exposes two faces of equal area.","每切一刀，两边各露出一个等面积的面。"),[
      step(tr("같은 방향으로 두 번 자르면 같은 넓이의 면이 네 개 늘어요","Two parallel cuts add four faces of the same area","同向切两刀，新增四个同面积的面"),
        tr("앞면과 평행한 한 절단면의 넓이는 앞면과 같아요. 절단할 때 양쪽에 새 면이 생겨서, 두 번 자르면 앞면과 같은 넓이가 네 번 추가돼요. 다른 두 방향도 같아요.","A cut parallel to the front has the same area as that face. Both sides become exposed. Two cuts therefore add four front-sized faces. The same applies in the other two directions.","平行于前面的切面和前面等面积。每切一刀有两面露出，所以切两刀增加四个和前面等面积的面。其余两个方向同理。"),[432,488,650,621],
        [rect(441,531,607,611),line(442,547,489,547),line(442,579,489,579)]),
      step(tr("기존 겉넓이 S에 2S를 더해요","Add 2S to the original surface S","在原表面积S上加2S"),
        tr("서로 다른 세 방향의 한 면 넓이를 A, B, C라 하면 기존 겉넓이는 2(A＋B＋C)＝S예요. 새로 생긴 면의 합은 4(A＋B＋C)＝2S라서 총 3S예요.","Call the three face areas A, B and C. The original surface is 2(A＋B＋C)＝S. The cuts add 4(A＋B＋C)＝2S, making a total of 3S.","三种方向的面面积设为A、B、C。原表面积为2(A＋B＋C)＝S。切割增加4(A＋B＋C)＝2S，所以总计3S。"),[431,489,650,621],
        [[[440,531],[474,498],[640,498],[607,531],[440,531]],rect(441,531,607,611),[[607,531],[640,498],[640,577],[607,611]]],["S + 2S = 3S"])
    ],practice(tr("모든 모서리가 2 cm인 정육면체를 서로 수직인 세 방향으로 한 번씩 잘랐어요. 생긴 조각의 겉넓이를 모두 더하면 몇 cm²인가요?","A cube of edge 2 cm is cut once in each of three perpendicular directions. Find the total surface area of the resulting pieces in cm².","棱长2厘米的正方体沿三个互相垂直的方向各切一次。所有小块的表面积总和是多少平方厘米？"),48,tr("기존 겉넓이는 24 cm²이고 절단 세 번으로 2×3×4＝24 cm²가 더 생겨요. 합은 48 cm²예요.","The original area is 24 cm². Three cuts add 2×3×4＝24 cm², giving 48 cm² in total.","原表面积24平方厘米。三刀新增2×3×4＝24平方厘米，共48平方厘米。"))),
    lesson(18,"data","subtract-the-whole-to-recover-the-overlap",tr("두 평균의 합에서 겹치는 가운데 수 찾기","Recover the middle number counted in both averages","用两组平均数求重复计算的中间数"),tr("두 묶음의 합을 더하면 어떤 수가 두 번 들어가나요?","Which entry is counted twice when you add the two group totals?","把两组的和相加时，哪个数被算了两次？"),[
      step(tr("작은 세 수와 큰 세 수의 합을 구해요","Find the sums of the three smallest and largest values","求最小三个数与最大三个数的和"),
        tr("작은 세 수의 합은 3×19＝57, 큰 세 수의 합은 3×28＝84예요. 작은 세 수의 마지막과 큰 세 수의 처음은 같은 가운데 수예요.","The three smallest sum to 3×19＝57, and the three largest to 3×28＝84. The last of the lower group and first of the upper group are the same middle number.","最小三个数的和为3×19＝57，最大三个数的和为3×28＝84。小组最后一个与大组第一个是同一中间数。"),[62,705,656,744],
        [line(343,721,626,721)],["3 × 19 = 57","3 × 28 = 84"]),
      step(tr("전체 합을 한 번 빼면 가운데 수가 남아요","Subtract the total once to isolate the middle number","减去全部五数之和，就只剩中间数"),
        tr("57＋84는 다섯 수를 모두 한 번씩 더하고 가운데 수만 한 번 더 더한 값이에요. 전체 합은 5×24＝120이라 가운데 수는 57＋84−120＝21이에요.","The sum 57＋84 counts all five numbers once and the middle number once more. The full total is 5×24＝120, so the median is 57＋84−120＝21.","57＋84把五个数各算一次，并把中间数多算一次。五数之和为5×24＝120，所以中位数为57＋84−120＝21。"),[76,779,576,806],
        [rect(188,782,234,802)],["57 + 84 − 120 = 21"])
    ],practice(tr("다섯 수의 평균은 12, 가장 작은 세 수의 평균은 8, 가장 큰 세 수의 평균은 16이에요. 가운데 수는 무엇인가요?","Five numbers have mean 12. The three smallest average 8 and the three largest average 16. What is the middle number?","五个数的平均数为12，最小三个平均为8，最大三个平均为16。中间数是多少？"),12,tr("3×8＋3×16에서 전체 합 5×12를 빼면 12가 남아요.","Subtract the full sum 5×12 from 3×8＋3×16 to get 12.","从3×8＋3×16中减去总和5×12，得12。"))),
    lesson(19,"geometry","use-parallel-cross-sections-to-find-triangle-height",tr("밑변과 평행한 두 선분으로 삼각형의 높이 구하기","Use two parallel sections to find the triangle's height","用两条平行截线求三角形高度"),tr("높이 1과 2에서 삼각형의 가로 폭이 각각 얼마인지 읽어요.","Read the triangle's width at heights 1 and 2.","读出离底边高度为1与2时，三角形的宽分别是多少。"),[
      step(tr("높이가 1 늘 때 가로 폭이 2 줄어요","For each unit upward, the width shrinks by 2","高度每增加1，宽度减少2"),
        tr("밑변에서 1만큼 올라가면 가로 폭이 5이고, 2만큼 올라가면 3이에요. 가로로 자른 위쪽 삼각형들은 닮았으므로 폭의 변화는 높이의 변화에 비례해요.","At height 1 the width is 5, and at height 2 it is 3. The smaller triangles above the horizontal sections are similar, so the change in width is proportional to the change in height.","距底边高度为1处宽5，高度为2处宽3。水平截线之上的三角形相似，因此宽度的变化与高度的变化成正比。"),[456,70,650,190],
        [line(480,154,599,154),line(493,130,568,130)],["5 − 3 = 2"]),
      step(tr("밑변의 길이는 7이고 높이는 2분의 7이에요","The base is 7, so the height is seven halves","底边长7，高为二分之七"),
        tr("높이 1에서 한 칸 내려오면 폭이 2 늘어 밑변은 7이에요. 꼭짓점에서는 폭이 0이므로 7을 줄여야 해요. 높이 1당 폭이 2 줄어서 높이는 2분의 7이에요.","One unit below width 5, the base has width 7. The width reaches zero at the apex, shrinking by 2 per unit of rise. Thus the height is seven halves.","宽5的位置再向下1，底边宽7。到顶点时宽变为0。每升高1宽度减2，所以高为二分之七。"),[457,70,648,190],
        [line(465,179,631,179),line(514,88,514,179)],["5 + 2 = 7","7 ÷ 2 = 7/2"])
    ],practice(tr("삼각형에서 밑변과 평행한 선분의 길이는 밑변에서 2 cm 높이일 때 8 cm, 4 cm 높이일 때 4 cm예요. 삼각형의 높이는 몇 cm인가요?","In a triangle, horizontal sections parallel to the base are 8 cm long at height 2 cm and 4 cm long at height 4 cm. What is the height of the triangle in cm?","三角形中，与底边平行的截线在高度2厘米处长8厘米，在高度4厘米处长4厘米。三角形高多少厘米？"),6,tr("높이가 2 cm 올라갈 때 폭이 4 cm 줄어요. 높이 4 cm에서 폭이 4 cm라 꼭짓점은 2 cm 더 위인 6 cm에 있어요.","The width drops by 4 cm every 2 cm upward. At height 4 cm it is 4 cm, so the apex is 2 cm higher, at 6 cm.","每升高2厘米，宽减4厘米。高4厘米处宽4厘米，再升2厘米到顶点，因此高6厘米。"))),
    lesson(20,"geometry","use-similarity-in-both-orientations",tr("같은 방향과 돌려 놓은 두 방향의 닮음 이용하기","Use similarity in both rectangle orientations","利用同向与旋转两种摆法的相似关系"),tr("가운데 작은 직사각형은 아홉 개이고 큰 직사각형과 방향이 같아요.","The nine small central rectangles have the same orientation as the outer rectangle.","中央九个小长方形与外面大长方形方向相同。"),[
      step(tr("큰 가로는 작은 가로의 아홉 배예요","The outer width is nine times the small width","大长方形的宽是小宽的九倍"),
        tr("작은 직사각형을 세로로 아홉 개 쌓으면 큰 직사각형의 높이가 돼요. 작은 직사각형과 큰 직사각형은 방향이 같고 닮았으므로 큰 가로도 1의 아홉 배인 9예요.","The outer height is nine small heights. The small and outer rectangles are similar in the same orientation, so the outer width is also nine times the small width: 9.","九个小长方形竖叠后等于外长方形的高。两者同向相似，所以外长方形的宽也是小宽1的九倍，即9。"),[108,345,261,454],
        rectangle20Grid,["9 × 1 = 9"],[[151,438,"4"],[184,451,"1"],[221,438,"4"]]),
      step(tr("옆 직사각형의 닮음에서 큰 높이는 6이에요","The rotated side rectangle gives outer height 6","用侧边旋转的长方形求高6"),
        tr("가운데 폭 1을 빼면 같은 두 옆 직사각형의 폭은 각각 4예요. 큰 높이를 h라 하면, 옆 직사각형을 돌렸을 때 가로 h와 세로 4가 큰 직사각형의 가로 9와 세로 h에 대응해요. h²＝36이므로 둘레는 30이에요.","Each side strip is (9−1) divided by 2, or 4 wide. After turning it, its width h and height 4 match the outer width 9 and height h. Then h²＝36, so the perimeter is 30.","每侧宽为(9−1)除以2，即4。把侧边转过来，宽h、高4对应大长方形的宽9、高h。因此h²＝36，周长为30。"),[107,345,261,453],
        [rect(122,354,247,440),rect(191,354,247,440)],["h² = 9 × 4 = 36","2 × (9 + 6) = 30"],[[221,435,"4"],[252,400,"h"]])
    ],practice(tr("같은 모양에서 가운데에 작은 직사각형을 두 개만 쌓고 작은 가로가 4 cm예요. 양옆의 같은 직사각형은 바깥과 닮았고 방향만 달라요. 바깥 둘레는 몇 cm인가요?","In the same layout, stack just two central rectangles, each 4 cm wide. The two equal side rectangles are rotated copies of the outer shape. What is the outer perimeter in cm?","同样的布局，中央只叠两个小长方形，每个宽4厘米。两侧等大，旋转后与外形相似。外周长是多少厘米？"),24,tr("바깥 폭은 8 cm, 양옆의 폭은 각각 2 cm예요. 닮음에서 높이 제곱은 8×2＝16이고 높이는 4 cm라 둘레는 24 cm예요.","The outer width is 8 cm and each side is 2 cm wide. Similarity gives height squared 8×2＝16, so the perimeter is 24 cm.","外宽8厘米，每侧宽2厘米。相似得高的平方为8×2＝16，高为4厘米，所以周长24厘米。"))),
    lesson(21,"geometry","find-lattice-points-from-a-sum-of-two-squares",tr("두 제곱의 합으로 원 위의 정수 좌표 찾기","Find integer points on a circle by two squares","用两个平方数找圆上的整数坐标"),tr("원 위에서는 x²＋y²＝25예요. 0부터 5까지의 제곱수를 쌍으로 살펴봐요.","On the circle x²＋y²＝25. Look for pairs of squares from 0 through 5².","圆上的点满足x²＋y²＝25。检查从0到5的各平方数组合。"),[
      step(tr("좌표의 절댓값은 0과 5 또는 3과 4예요","The absolute coordinates are 0 and 5, or 3 and 4","坐标绝对值只能是0与5，或3与4"),
        tr("반지름이 5라 피타고라스 정리에 따라 x²＋y²＝25예요. 25가 되는 제곱수의 쌍은 0＋25와 9＋16뿐이에요.","A radius of 5 gives x²＋y²＝25 by Pythagoras. The only pairs of squares adding to 25 are 0＋25 and 9＋16.","半径为5，由勾股定理得x²＋y²＝25。和为25的平方数对只有0＋25和9＋16。"),[529,507,660,640],
        [line(590,581,637,581),line(590,581,618,581),line(618,581,618,544)],["0 + 25 = 25","9 + 16 = 25"]),
      step(tr("축 위 네 점과 축 밖 여덟 점을 더해요","Add four axis points and eight off-axis points","轴上四点加轴外八点"),
        tr("0과 5를 좌표로 하면 축 위에 네 점이에요. 3과 4는 두 순서로 놓을 수 있고, 각 순서에서 부호가 네 가지예요. 따라서 4＋8＝12점이에요.","The 0-and-5 pair gives four points on the axes. For 3 and 4 there are two orders and four sign combinations per order. The total is 4＋8＝12.","0与5给出坐标轴上的四点。3与4有两种次序，每种有四种符号组合。共有4＋8＝12点。"),[527,508,664,641],
        latticeMarks,["4 + 2 × 4 = 12"])
    ],practice(tr("중심이 원점이고 반지름이 2인 원의 둘레에서 두 좌표가 모두 정수인 점은 몇 개인가요?","How many points on the circle of radius 2 centred at the origin have two integer coordinates?","以原点为圆心、半径为2的圆上，横纵坐标都是整数的点有几个？"),4,tr("4가 되는 제곱수의 합은 0＋4뿐이라 축 위 네 점이 전부예요.","Only 0＋4 gives a sum of squares of 4. There are four axis points.","平方和为4只有0＋4，因此只有轴上的四点。"))),
    lesson(22,"number","use-the-last-digit-to-restrict-a-digit-product",tr("끝자리 조건으로 자리 숫자의 곱 구하기","Use the last digit to narrow a digit-product equation","由个位条件缩小数码乘积方程的范围"),tr("어떤 정수에 5를 곱하면 일의 자리가 0 또는 5예요.","A multiple of five must end in 0 or 5.","5的倍数个位是0或5。"),[
      step(tr("끝자리에는 5만 올 수 있어요","The last digit must be 5","个位只能是5"),
        tr("자리 숫자의 곱에 5를 곱한 수는 0 또는 5로 끝나요. 0이 있으면 자리 숫자의 곱 자체가 0이므로 양의 세 자리 수가 될 수 없어요. 따라서 끝자리는 5예요.","Five times the digit product ends in 0 or 5. A zero digit would make the whole product zero, so the number must end in 5.","各位数字之积的五倍以0或5结尾。若有数码0，积便是0，不能是三位正整数。因此个位只能是5。"),[61,643,651,688],
        [line(397,664,617,664)],["100a + 10b + 5 = 25ab"]),
      step(tr("백의 자리 1, 십의 자리 7만 가능해요","Only hundreds digit 1 and tens digit 7 work","只有百位1、十位7符合"),
        tr("백의 자리 a와 십의 자리 b를 쓰면 20a＋2b＋1＝5ab예요. 정리하면 (5a−2)(b−4)＝9예요. 5a−2는 3, 8, 13처럼 커지는데 9의 약수가 되는 건 3뿐이에요. 그래서 175 하나뿐이에요.","With digits a and b, 20a＋2b＋1＝5ab gives (5a−2)(b−4)＝9. Among 3, 8, 13 and the larger values of 5a−2, only 3 divides 9. Hence a＝1 and b＝7, giving only 175.","设百位a、十位b，则20a＋2b＋1＝5ab，整理得(5a−2)(b−4)＝9。5a−2可能为3、8、13等，其中只有3是9的因数。故a＝1、b＝7，只有175。"),[72,688,575,718],
        [rect(76,693,114,712)],["(5a − 2)(b − 4) = 9","5 × 1 × 7 × 5 = 175"])
    ],practice(tr("두 자리 수가 그 자리 숫자의 곱의 다섯 배이고 일의 자리가 5예요. 조건을 만족하는 두 자리 수는 몇 개인가요?","How many two-digit numbers ending in 5 equal five times the product of their digits?","个位为5且等于各位数码之积的五倍的两位数，有几个？"),0,tr("십의 자리를 a라 하면 10a＋5＝25a라 a＝3분의 1이에요. 정수 자리 숫자가 될 수 없으므로 0개예요.","The tens digit a would satisfy 10a＋5＝25a, giving one third, which is not a digit. So there are zero.","设十位为a，则10a＋5＝25a，得a为三分之一，不是整数数码。所以有0个。"))),
    lesson(23,"algebra","bound-a-missing-entry-by-the-largest-available-numbers",tr("남은 두 수의 합과 가장 큰 수로 빈칸 찾기","Use the two remaining numbers and an upper bound","用剩余两数之和与最大值确定空格"),tr("왼쪽과 오른쪽 열을 모두 더하면 가운데 두 칸의 수만 빠져요.","The column totals leave out just the two middle cells.","两列的和漏掉的正好是中间两格。"),[
      step(tr("가운데 위와 아래의 수의 합은 7이에요","The two middle cells sum to 7","中间上下两格之和为7"),
        tr("1부터 10까지의 합은 55예요. 양쪽 열은 각각 24이고 서로 겹치지 않아요. 위쪽 A와 맨 아래 줄의 가운데 칸에 남은 합은 55−48＝7이에요.","The numbers from 1 to 10 total 55. The two side columns each sum to 24, with no overlap. So A and the bottom-middle number total 55−48＝7.","1到10的和为55。左右两列各为24，互不重叠，所以A与下方中格合计55−48＝7。"),[530,731,661,856],
        [rect(569,738,584,819),rect(611,738,626,819)],["55 − 24 − 24 = 7"]),
      step(tr("아래 가운데가 6이어야 하므로 A는 1이에요","The lower middle must be 6, so A is 1","下方中格必须为6，所以A是1"),
        tr("아래 줄 양 끝 두 수의 합은 최대 10＋9＝19예요. 아래 줄 전체가 25이므로 가운데는 적어도 6이어야 해요. A는 1 이상이어서 두 수 합이 7이려면 A는 1, 아래 가운데는 6이에요.","The outer bottom cells can sum to at most 10＋9＝19, so the bottom middle is at least 6. Since A is at least 1 and the two middle numbers total 7, A＝1.","底行两端的和最多为10＋9＝19，所以底行中格至少为6。A至少为1，且两个中格合计7，因此A＝1。"),[531,731,661,858],
        [rect(566,800,628,824),line(597,751,597,801)],["25 − 19 = 6","7 − 6 = 1"])
    ],practice(tr("서로 다른 1부터 10까지의 수를 써요. 첫째 수와 둘째 수의 합이 8이고 둘째 수와 다른 두 수의 합이 25예요. 첫째 수가 가질 수 있는 가장 큰 값은 얼마인가요?","Use distinct numbers from 1 to 10. The first two sum to 8. The second number and two other numbers sum to 25. What is the largest possible first number?","用1到10中不同的数。前两个数之和为8，第二个数与另外两个数之和为25。第一个数最大是多少？"),2,tr("다른 두 수의 합은 최대 19라 둘째 수는 6 이상이에요. 6, 9, 10이 25이고 첫째 수에 2를 놓을 수 있으므로 최댓값은 2예요.","The other two sum to at most 19, so the second number is at least 6. Using 6, 9 and 10 leaves a valid first number of 2, the maximum.","另外两个数的和最多为19，因此第二个数至少为6。取6、9、10可得25，同时第一个数取2，所以最大是2。"))),
    lesson(24,"geometry","map-coordinate-intervals-independently",tr("좌표를 각각 뒤집어 옮긴 뒤의 도형 찾기","Map each coordinate by its reciprocal","分别取坐标倒数，求变换后的图形"),tr("x와 y는 각각 1부터 2까지예요. 좌표의 역수가 어느 범위인지 확인해요.","Each original coordinate runs from 1 to 2. Find the range of its reciprocal.","原来的每个坐标从1到2，求取倒数之后的范围。"),[
      step(tr("x와 y의 역수는 각각 2분의 1부터 1까지예요","Each reciprocal ranges from one half to 1","每个倒数都从二分之一到1"),
        tr("원본 정사각형에서 x는 1 이상 2 이하예요. x의 역수는 순서가 뒤집혀 2분의 1 이상 1 이하예요. y의 역수도 같은 범위예요.","The original x ranges from 1 to 2. Taking its reciprocal reverses the endpoints, giving one half through 1. The same holds for y.","原图的x在1到2之间。取倒数后，端点顺序反过来，范围是二分之一到1。y也一样。"),[500,88,624,213],
        [rect(559,118,600,159)],["1/2"]),
      step(tr("두 범위 안에서 좌표를 따로 골라 다시 정사각형이 돼요","Independent coordinate ranges give a square","两个独立的坐标范围仍组成正方形"),
        tr("x와 y의 역수는 각자 범위 안에서 독립적으로 골라요. 따라서 2분의 1부터 1까지 가로·세로를 모두 채운 작은 정사각형이 돼요.","The reciprocal coordinates vary independently. They fill the entire square between one half and 1 in each direction, so C is correct.","两个倒数坐标可各自在各自区间内独立取值。因此横纵都从二分之一到1的整个小正方形都被填满，对应C。"),[471,231,605,349],
        [rect(517,294,538,315)],["1 − 1/2 = 1/2"])
    ],practice(tr("원래 점의 x좌표는 1부터 4, y좌표는 1부터 2까지 각각 움직여요. 두 좌표를 각각 역수로 바꿔 직사각형을 만들면 가로 길이는 4분의 몇인가요? 분자를 쓰세요.","A point has x from 1 to 4 and y from 1 to 2, independently. Take the reciprocal of each coordinate. The resulting rectangle's width is how many fourths? Enter the numerator.","x在1到4间独立变化，y在1到2间独立变化。分别取其倒数。所得长方形的宽是四分之几？填分子。"),3,tr("새 가로 범위가 4분의 1부터 1까지라 길이는 4분의 3이에요.","The new x-range is one fourth through 1, so the width is three fourths.","新x的范围为四分之一到1，所以宽为四分之三。"))),
    lesson(25,"counting","bound-the-range-covered-by-a-complete-cycle",tr("한 바퀴를 돌 때 오르내리는 길이로 빨간 변 세기","Count red edges using the rise and fall around the cycle","用沿一周的数值升降计算红边条数"),tr("1에서 20으로 가는 두 방향에서 각각 수가 얼마나 바뀌는지 비교해요.","Compare how far the numbers change along the two routes from 1 to 20.","比较从1到20的两条路线各要跨过多少数值距离。"),[
      step(tr("두 길에서 수 차이의 합이 적어도 38이에요","The two routes together change by at least 38","两条路线的数值变化合计至少38"),
        tr("한 바퀴를 1과 20에서 나누면 두 길이 생겨요. 어느 쪽으로 가도 수 차이의 절댓값을 더하면 시작과 끝의 차이 19 이상이에요. 따라서 전체는 38 이상이에요.","Split the cycle at 1 and 20. Along either route, the sum of absolute changes is at least the net change 19. Both routes together give at least 38.","在1与20处把一周分成两条路线。每条路各步数差的绝对值之和至少为首尾之差19。两条合计至少38。"),[65,510,654,577],
        [line(242,533,602,533)],["19 + 19 = 38"]),
      step(tr("차가 1인 변은 적어도 두 개이고 최대 두 개예요","At least two and at most two edges have difference 1","差为1的边至少两条，也至多两条"),
        tr("빨간 변이 k개면 전체 차는 40−k라 k는 2 이하예요. 1의 이웃은 2와 3, 20의 이웃은 18과 19라 변 1–2와 19–20이 꼭 빨개요. 따라서 두 개예요.","With k red edges, the total change is 40−k, so k is at most 2. The neighbours of 1 are 2 and 3, and those of 20 are 18 and 19. Both edges 1–2 and 19–20 are forced red.","若有k条红边，总数差为40−k，因此k至多为2。1只能与2、3相邻，20只能与18、19相邻，所以1–2与19–20必为红边。恰有两条。"),[75,647,570,674],
        [rect(173,650,218,668)],["40 − k ≥ 38","k = 2"])
    ],practice(tr("1부터 10까지를 원 둘레에 한 번씩 쓰고 이웃한 두 수의 차이를 1 또는 2로 만들어요. 차이가 1인 이웃 쌍은 몇 쌍인가요?","Place 1 to 10 once each around a circle, with adjacent numbers differing by 1 or 2. How many adjacent pairs have difference 1?","将1到10各用一次排在圆周上，相邻数之差为1或2。相差1的相邻数对有几对？"),2,tr("두 방향에서 1부터 10까지의 변화 합은 적어도 18이고 전체 합은 20에서 차가 1인 쌍 수를 뺀 값이에요. 최대 두 쌍이며 1–2, 9–10 두 쌍은 꼭 있어요.","The two routes need total change at least 18. The change equals 20 minus the number of unit steps, so there are at most two. The pairs 1–2 and 9–10 are both forced.","两条路线总变化至少18，又等于20减去相差1的对数，所以至多两对。1–2与9–10是必有的两对。"))),
    lesson(26,"geometry","use-vertical-reflection-to-transfer-horizontal-gaps",tr("원의 대칭으로 위아래 선분의 길이 옮기기","Use circle symmetry to transfer the gap lengths","用圆的对称性传递上下间距"),tr("한 원의 위쪽 현과 아래쪽 현은 각각 같은 세로 대칭축을 기준으로 양끝이 대칭이에요.","Each circle's upper and lower chords are symmetric about the same vertical line.","每个圆的上下两条弦都关于同一条竖直对称轴对称。"),[
      step(tr("왼쪽 원에서 C는 J보다 오른쪽으로 4만큼 있어요","C lies 4 units to the right of J","C比J向右4个单位"),
        tr("B와 H는 첫 원의 왼쪽에 있고, 왼쪽 끝에서 B까지 8, H까지 12예요. 따라서 B는 H보다 4 왼쪽이에요. 대칭으로 반대쪽 끝 C는 J보다 4 오른쪽이에요.","B is 8 from the left edge and H is 12 from it, so B lies 4 left of H. Reflecting both about the first circle's vertical axis puts C 4 right of J.","B距左边8，H距左边12，所以B比H向左4。关于第一个圆的竖直轴反射，C就比J向右4。"),[346,86,640,196],
        [line(410,93,410,162),line(358,109,377,109),line(358,157,382,157)],["12 − 8 = 4"]),
      step(tr("오른쪽 원의 양끝에서는 6만큼 차이가 나요","The second circle transfers a difference of 6","第二个圆两侧传递6个单位的差"),
        tr("C에서 D가 26, J에서 K가 24만큼 오른쪽이라 D는 K보다 4＋26−24＝6 오른쪽이에요. 대칭인 E는 L보다 6 왼쪽이에요. 따라서 E에서 오른쪽 끝까지 22 중 6을 빼면 LM은 16이에요.","D is 26 right of C and K is 24 right of J, so D is 6 right of K. Reflecting gives E 6 left of L. The right edges line up, so LM＝22−6＝16.","D在C右边26，K在J右边24，故D在K右边4＋26−24＝6。对称后E在L左边6。上下右端对齐，所以LM＝22−6＝16。"),[345,87,644,196],
        [line(537,98,537,188),line(568,109,628,109),line(581,157,628,157)],["4 + 26 − 24 = 6","22 − 6 = 16"])
    ],practice(tr("직사각형의 위아래 변을 한 원이 가로질러요. 위쪽 현의 왼쪽 끝이 아래쪽 현의 왼쪽 끝보다 3 cm 왼쪽에 있어요. 위쪽 현의 오른쪽 끝부터 직사각형의 오른쪽 변까지 10 cm라면, 아래쪽 현의 오른쪽 끝부터는 몇 cm인가요?","One circle crosses the top and bottom of a rectangle. The upper chord begins 3 cm left of the lower chord. Its right end is 10 cm from the right boundary. How far is the lower chord's right end from that boundary?","圆与长方形的上下边相交。上弦的左端比下弦的左端向左3厘米。上弦右端距右边10厘米，下弦右端距右边多少厘米？"),13,tr("대칭 때문에 위쪽 현의 오른쪽 끝이 아래쪽 것보다 3 cm 오른쪽에 있어요. 그래서 아래쪽 끝에서 경계까지는 10＋3＝13 cm예요.","By symmetry, the upper chord ends 3 cm to the right of the lower chord. The lower gap is 10＋3＝13 cm.","由对称，上弦右端比下弦右端向右3厘米，所以下方间距为10＋3＝13厘米。"))),
    lesson(27,"number","bound-square-roots-between-consecutive-integers",tr("제곱근 사이에 있는 정수의 개수 세기","Count integers between two square roots","数出两个平方根之间的整数"),tr("각 근호 안의 수를 이웃한 정수의 제곱 두 개 사이에 놓아요.","Place each radicand between two consecutive integer squares.","把每个根号内的数夹在相邻两个整数的平方之间。"),[
      step(tr("두 제곱근 사이에서 시작과 끝을 정해요","Bound the first and last integers in the interval","确定区间内首尾的整数"),
        tr("첫 근호 안의 수는 N²보다 크고 (N＋1)²보다 작아요. 둘째는 (3N)²보다 크고 (3N＋1)²보다 작아요. 양수의 제곱은 크기순이므로 각 제곱근도 해당 두 정수 사이예요.","The first radicand is strictly between N² and (N＋1)². The second lies strictly between (3N)² and (3N＋1)². Taking square roots preserves these orders.","第一个根号内的数严格介于N²与(N＋1)²，第二个严格介于(3N)²与(3N＋1)²。开平方不改变大小次序。"),[63,300,658,359],
        [line(402,326,503,326),line(514,326,649,326)],["N² < N² + N + 1 < (N + 1)²","(3N)² < 9N² + N + 1 < (3N + 1)²"]),
      step(tr("N＋1부터 3N까지 모두 세어요","Count from N＋1 through 3N","从N＋1数到3N"),
        tr("첫 제곱근보다 큰 첫 정수는 N＋1이고 둘째 제곱근보다 작은 마지막 정수는 3N이에요. 양 끝을 포함하므로 3N−(N＋1)＋1＝2N개예요.","The first integer above the first root is N＋1. The last below the second root is 3N. Including both endpoints gives 3N−(N＋1)＋1＝2N.","第一个平方根以上的首个整数是N＋1，第二个平方根以下的最后一个整数是3N。包含首尾，共3N−(N＋1)＋1＝2N个。"),[72,361,570,390],
        [rect(297,362,349,386)],["3N − (N + 1) + 1 = 2N"])
    ],practice(tr("√20보다 크고 √73보다 작은 정수는 몇 개인가요?","How many integers are greater than √20 and less than √73?","大于√20而小于√73的整数有几个？"),4,tr("√20은 4와 5 사이, √73은 8과 9 사이예요. 5, 6, 7, 8의 네 개예요.","√20 is between 4 and 5, and √73 is between 8 and 9. The four integers are 5, 6, 7 and 8.","√20介于4与5之间，√73介于8与9之间。共有5、6、7、8四个。"))),
    lesson(28,"algebra","combine-the-even-and-odd-recurrences",tr("짝수째 항과 홀수째 항의 규칙으로 둘째 항 구하기","Combine the even and odd rules to find the second term","结合偶数项与奇数项规则求第二项"),tr("둘째 항을 x라 쓰고, 두 규칙에 먼저 n＝1을 넣어 공통 항을 찾아요.","Call the second term x. Substitute n＝1 into both rules to find what they share.","设第二项为x，在两条规则中先代入n＝1，找出共同部分。"),[
      step(tr("셋째 항은 둘째 항에서 3을 뺀 값이에요","The third term is 3 less than the second","第三项比第二项小3"),
        tr("n＝1일 때 둘째 항은 x·a₁＋1이고 셋째 항은 x·a₁−2예요. 두 식을 빼면 셋째 항은 x−3이에요. 또 둘째 항의 식에서 x(1−a₁)＝1이라 x는 양수예요.","For n＝1, the second term is x·a₁＋1 and the third is x·a₁−2. Their difference gives a₃＝x−3. The second-term equation gives x(1−a₁)＝1, so x is positive.","n＝1时，第二项为x·a₁＋1，第三项为x·a₁−2。相减得a₃＝x−3。第二项的式子又给出x(1−a₁)＝1，所以x为正。"),[65,405,654,458],
        [line(252,436,608,436)],["x(1 − a₁) = 1","a₃ = x − 3"]),
      step(tr("일곱째 항을 이용하면 x＝4예요","The seventh term gives x＝4","用第七项得到x＝4"),
        tr("n＝3을 홀수째 항의 규칙에 넣으면 일곱째 항은 x(x−3)−2예요. 이 값이 2여서 (x−4)(x＋1)＝0이에요. x는 양수이므로 4예요.","With n＝3, the odd rule gives a₇＝x(x−3)−2. Since a₇＝2, (x−4)(x＋1)＝0. Only 4 is positive.","在奇数项规则代入n＝3，得a₇＝x(x−3)−2。因为a₇＝2，所以(x−4)(x＋1)＝0。正解只有4。"),[72,482,585,509],
        [rect(360,485,404,506)],["x(x − 3) = 4","(x − 4)(x + 1) = 0"])
    ],practice(tr("어떤 수열의 둘째 항을 x라 해요. x는 양수이고 셋째 항은 x−2예요. 일곱째 항이 x(x−2)−1＝7일 때 x는 얼마인가요?","A sequence has positive second term x and third term x−2. Its seventh term is x(x−2)−1＝7. Find x.","某数列的第二项为正数x，第三项为x−2。第七项是x(x−2)−1＝7，求x。"),4,tr("x²−2x−8＝0을 인수분해하면 (x−4)(x＋2)＝0이에요. 양수 해는 4예요.","Factor x²−2x−8 as (x−4)(x＋2). The positive root is 4.","把x²−2x−8分解为(x−4)(x＋2)。正根为4。"))),
    lesson(29,"geometry","compare-removed-pyramids-with-the-original-prism",tr("잘려 나간 각뿔과 원래 각기둥의 부피 비교하기","Compare the removed pyramids with the original prism","比较切去的角锥与原棱柱的体积"),tr("잘린 모서리 하나를 떼어 보면 윗면에 삼각형 밑면이 있는 각뿔이에요.","Each removed corner is a pyramid with a triangular base on the top face.","每个切去的角都是一个角锥，底面是原顶面上的三角形。"),[
      step(tr("잘린 여섯 밑면을 합치면 윗면의 4분의 1이에요","The six triangular bases occupy one quarter of the top","六个小三角形底面占原顶面的四分之一"),
        tr("옆면에 남은 이등변삼각형의 윗 꼭짓점은 원래 윗변의 중점이에요. 따라서 잘린 윗면 조각은 변의 절반 길이 두 개가 120°를 이루는 삼각형이에요. 원래 정육각형을 이룬 여섯 정삼각형과 비교하면 각각 넓이가 4분의 1이에요.","The isosceles side triangles place their upper tips at the old top-edge midpoints. Each removed top triangle has two half-sides meeting at 120°. Its area is one quarter of an original equilateral sector, since sin 120° equals sin 60°.","侧面等腰三角形的顶点在原上边的中点。每个被切去的顶部三角形由两条半边夹120°。因sin 120°＝sin 60°，面积是原顶面等边扇区的四分之一。"),[398,530,649,646],
        [[[437,583],[459,587],[475,578],[437,583]]],["1/2 × 1/2 = 1/4"]),
      step(tr("각뿔은 같은 밑넓이와 높이인 각기둥의 3분의 1이에요","A pyramid has one third of its matching prism's volume","角锥体积是等底等高棱柱的三分之一"),
        tr("잘린 여섯 조각은 높이가 원래 각기둥과 같은 삼각뿔이에요. 밑넓이의 비가 4분의 1이고 각뿔 부피의 계수가 3분의 1이므로 잘려 나간 부피는 전체의 12분의 1이에요.","All six pyramids have the prism’s height. Their base areas total one quarter of the prism’s base. Multiply by the pyramid factor of one third to get one twelfth.","六个被切去的块是与原棱柱等高的三角锥。底面积之和是原底面积的四分之一，再乘体积系数三分之一，损失十二分之一。"),[398,530,649,646],
        [[[437,583],[459,587],[475,578],[459,644],[437,583]]],["1/4 × 1/3 = 1/12"])
    ],practice(tr("각기둥에서 높이가 같은 두 삼각뿔을 잘라내요. 두 삼각뿔의 밑넓이 합이 각기둥 밑넓이의 3분의 1일 때, 잘린 부피는 전체의 몇 분의 1인가요? 분모를 쓰세요.","Cut two pyramids from a prism. Both pyramids have the original height, and their combined base area is one third of the prism's. What unit fraction of the volume is removed? Enter the denominator.","从棱柱切去两个等高的角锥，两锥底面积总和为原底面积的三分之一。切去的体积是几分之一？填分母。"),9,tr("밑넓이 비 3분의 1에 각뿔의 부피 계수 3분의 1을 곱해 9분의 1이에요.","Multiply the base ratio one third by the pyramid factor one third to get one ninth.","底面积比三分之一乘角锥体积系数三分之一，得九分之一。"))),
    lesson(30,"algebra","factor-a-rectangular-seat-count-and-check-feasibility",tr("좌석 수 방정식을 인수분해해 최솟값 구하기","Factor the seating equation and find the smallest layout","分解座位总数方程，求最小排布"),tr("줄 수와 열 수를 문자로 놓고 전체 좌석 수를 세 가지로 나누어 세어요.","Name the number of rows and columns, then count the three kinds of seats.","设行数与列数，再分别数两队观众与空座。"),[
      step(tr("좌석 전체에서 두 팀의 관중 수를 빼요","Subtract both teams' supporters from the seat total","从总座位数中减去两队观众"),
        tr("가로줄이 r개, 세로줄이 c개면 좌석은 rc개예요. 북팀은 줄마다 11명이라 11r명, 남팀은 열마다 14명이라 14c명이에요. 빈자리 17개를 쓰면 (r−14)(c−11)＝171이에요.","With r rows and c columns there are rc seats. The fans number 11r and 14c. The 17 empty seats give rc−11r−14c＝17, or (r−14)(c−11)＝171.","r行c列共有rc个座位。两队人数分别为11r、14c。空座17给出rc−11r−14c＝17，整理得(r−14)(c−11)＝171。"),[64,743,655,813],
        [line(348,787,626,787)],["rc = 11r + 14c + 17","(r − 14)(c − 11) = 171"]),
      step(tr("인수쌍을 대입하면 33×20이 가장 작아요","The factor pairs give a minimum at 33×20","代入因数对，最小为33乘20"),
        tr("17개가 비어 있으므로 열은 11보다 많고 줄은 14보다 많아요. 양의 약수쌍 1·171, 3·57, 9·19를 두 순서씩 대입해요. 여섯 값 중 660이 가장 작고 줄 33개, 열 20개일 때예요.","The empty seats require more than 11 columns and 14 rows. Try both orders of the factor pairs 1×171, 3×57 and 9×19. The smallest seat count is 33×20＝660.","因有空座，列数大于11，行数大于14。把1×171、3×57、9×19三对因数按两种顺序代入。最小为33×20＝660。"),[74,884,604,913],
        [rect(189,889,233,906)],["33 × 20 = 660","23 × 30 = 690"]),
      step(tr("660석에서 관중을 실제로 배치할 수 있어요","The 660-seat layout can actually be filled as required","660座确实可以按要求排座"),
        tr("북팀 363명을 열 20개에 한 자리씩 돌아가며 배치하고 매 줄에 11명씩 끊어요. 열 하나에 북팀은 최대 19명이라 남팀 14명을 둘 수 있어요. 그러면 660−363−280＝17석이 비어요.","Cycle through the 20 columns for North fans, starting a new row after every 11. No column gets more than 19 North fans, leaving room for 14 South fans per column. That leaves 17 seats empty.","北队363人依次轮流排入20列，每11人另起一行。每列最多19名北队观众，还能排14名南队观众。这样正好空17座。"),[74,884,604,913],
        [rect(189,889,233,906)],["660 − 363 − 280 = 17"])
    ],practice(tr("4줄 6열의 좌석에서 줄마다 파랑팀 2명, 열마다 빨강팀 2명이 겹치지 않게 앉아요. 빈 좌석은 몇 개인가요?","In a four-row, six-column section, two Blue fans sit in every row and two Red fans in every column, with no shared seats. How many seats are empty?","4行6列中每行坐2名蓝队观众，每列坐2名红队观众，座位不重叠。空几个座位？"),4,tr("좌석은 24개이고 파랑팀 8명과 빨강팀 12명이 앉으므로 4개가 비어요.","There are 24 seats, eight Blue fans and twelve Red fans, leaving four empty.","总座位24，蓝队8人、红队12人，所以空4座。")))
  ];
});
