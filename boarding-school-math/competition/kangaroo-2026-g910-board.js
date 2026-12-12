(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2026Grade910 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  const pageEnds = [7, 11, 16, 19, 24, 28, 30];
  const sourceAnswers = "ABDDDCCBCBDCCCBCCDADCDBEDCCDBB";
  const frames = [
    [75,97,680,174], [75,182,680,339], [75,351,680,465], [75,471,680,582],
    [75,589,674,737], [75,746,680,823], [75,831,652,909],
    [75,96,686,292], [75,300,672,478], [75,487,680,683], [75,691,680,887],
    [72,96,680,243], [73,247,649,366], [72,367,673,580], [65,585,681,781], [65,801,679,901],
    [64,95,665,483], [64,491,685,687], [64,692,682,840],
    [66,96,657,290], [66,297,671,445], [66,450,679,649], [66,652,655,731], [66,735,677,935],
    [57,144,673,340], [57,343,675,473], [57,476,674,641], [57,646,670,878],
    [56,112,666,304], [56,305,689,541]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, sourceAnswers, frames);

  return [
    lesson(1, "number", "compare-expressions-using-bounds",
      tr("기준값을 써서 식 비교하기", "Compare expressions with a benchmark", "用基准数比较算式"),
      tr("34보다 작거나 큰 식으로 나누어 보세요.", "Sort the expressions around 34.", "以34为基准比较每个算式。"), [
      step(tr("나눗셈의 크기를 곱셈으로 알아봐요", "Bound the quotient using multiplication", "用乘法确定商的范围"),
        tr("202는 6×34＝204보다 작으므로 202÷6은 34보다 작아요.", "Since 202 is below 6×34＝204, the quotient 202÷6 is below 34.", "202小于6×34＝204，所以202÷6小于34。"),
        [96,148,638,170], [rect(102,151,171,169)], ["6 × 34 = 204", "202 ÷ 6 < 34"]),
      step(tr("나머지 식은 모두 기준보다 커요", "Check the remaining expressions", "检查其余算式"),
        tr("202.6, 46, 196, 520은 모두 34보다 커요. 따라서 202÷6이 가장 작아요.", "The other values are 202.6, 46, 196 and 520. Each exceeds 34, so 202÷6 is smallest.", "其余各项为202.6、46、196和520，都大于34。因此202÷6最小。"),
        [96,148,638,170], [line(210,167,263,167),line(297,167,352,167),line(382,167,445,167),line(466,167,528,167)], ["20 + 26 = 46", "202 − 6 = 196", "20 × 26 = 520"])
      ], practice(
        tr("164÷4, 164−6, 16+4, 16×4 중 가장 작은 값을 쓰세요.", "Write the least value among 164÷4, 164−6, 16+4 and 16×4.", "写出164÷4、164−6、16+4、16×4中的最小值。"),20,
        tr("값은 차례로 41, 158, 20, 64이므로 최솟값은 20이에요.", "The values are 41, 158, 20 and 64. The least is 20.", "四项依次为41、158、20、64，所以最小值是20。"))),

    lesson(2, "number", "palindrome-date-month-from-year",
      tr("회문 날짜에서 월 찾기", "Find the month in a palindromic date", "从回文日期找月份"),
      tr("날짜에서 MM과 서로 마주 보는 YYYY의 두 자리를 찾으세요.", "Find the two year digits that pair with MM.", "找出年份中与MM镜像对应的两个数字。"), [
      step(tr("앞뒤가 같은 자리를 짝지어요", "Pair positions from the ends", "从两端将数位配对"),
        tr("DD.MM.YYYY에서 월은 여덟 숫자 중 셋째와 넷째예요. 뒤집으면 각각 여섯째와 다섯째, 즉 해의 앞 두 자리와 짝이 돼요.", "The month occupies positions 3 and 4. Their mirror positions are 6 and 5, the first two year digits in reverse.", "月份占第3、4位，分别与第6、5位对应，也就是年份开头两位的倒序。"),
        [98,199,663,237], [line(359,215,447,215)], ["3 ↔ 6", "4 ↔ 5"]),
      step(tr("해의 앞 두 자리를 거꾸로 읽어요", "Reverse the first two year digits", "倒读年份的前两位"),
        tr("연도가 19로 시작하면 거꾸로 읽은 월은 91이에요. 월은 01부터 12까지만 가능하므로 이 경우는 안 돼요. 20으로 시작하면 월은 02, 곧 2월이에요.", "If the year begins with 19, reversing those digits gives month 91, outside 01–12. If it begins with 20, the month is 02, or February.", "若年份以19开头，倒序后月份是91，超出01至12的范围；若以20开头，月份是02，也就是二月。"),
        [99,299,654,341], [rect(251,304,423,324)], ["19 → 91 > 12", "20 → 02"])
      ], practice(
        tr("2101년부터 2199년 사이에 DD.MM.YYYY가 회문인 날짜가 있어요. 그 날짜의 월은 몇 월인가요?", "A date between the years 2101 and 2199 is palindromic in DD.MM.YYYY. What is its month number?", "2101年至2199年间有一个日期，写成DD.MM.YYYY时为回文。它是几月？"),12,
        tr("월의 두 자리는 해의 앞자리 21을 거꾸로 쓴 12예요.", "The month is the reverse of the year’s first two digits, 21, so it is 12.", "月份是年份开头21的倒序，所以是12。"))),

    lesson(3, "number", "count-extra-one-from-a-baseline",
      tr("모두 같은 개수부터 시작하기", "Start with an equal baseline", "先按每人相同的数量计算"),
      tr("다섯 명이 모두 세 개씩 먹었다면 몇 개가 필요할까요?", "How many would be eaten if everyone had three?", "如果五人各吃三个，一共需要几个？"), [
      step(tr("기본 수량을 먼저 빼요", "Subtract the baseline", "先减去基本数量"),
        tr("키프로스판에는 19개를 모두 먹었다는 말이 없어요. 의도된 풀이는 모두 먹었다고 가정해요. 이 가정이 없으면 남은 양에 따라 4개를 먹은 사람 수가 달라질 수 있어요. 모두 세 개씩 먹었다면 5×3=15개이고, 19−15=4개가 더 필요해요.", "The Cyprus wording does not say that all 19 plums were eaten. The intended solution assumes they were; without that, the number who ate four could vary with the leftovers. If all were eaten, 5×3=15, leaving 19−15=4 extra plums.", "塞浦路斯版没有说19个李子都被吃完。预期解法假设全部吃完；若不作此假设，剩下多少不同，吃4个的人数也会不同。若19个都吃完，五人各吃3个共15个，还多出19−15=4个。"),
        [98,354,672,390], [line(128,371,250,371),line(502,371,638,371)], ["5 × 3 = 15", "19 − 15 = 4"]),
      step(tr("한 개를 더 먹은 사람을 세어요", "Count who had one extra", "数出每人多吃一个的人"),
        tr("네 개를 먹은 사람마다 기본 수량보다 한 개씩 더 먹었어요. 남은 네 개가 네 사람에게 하나씩 갔어요.", "Each person who ate four accounts for one extra. Four extras mean four people ate four.", "每个吃四个的人都比基本数量多吃一个。多出的四个分别来自四人。"),
        [98,437,520,464], [rect(379,440,415,456)], ["4 ÷ 1 = 4"])
      ], practice(
        tr("여섯 명이 각각 쿠키 네 개 또는 다섯 개를 먹었어요. 모두 28개를 먹었다면 다섯 개를 먹은 사람은 몇 명인가요?", "Six people each eat four or five biscuits. They eat 28 in total. How many eat five?", "六人每人吃四块或五块饼干，一共吃了28块。吃五块的有几人？"),4,
        tr("기본 6×4＝24개와 차이는 4개예요. 다섯 개를 먹은 사람 한 명마다 한 개씩 더 먹었어요.", "The baseline is 6×4＝24. Each of the four extras belongs to a different person who ate five.", "基本数量为6×4＝24。多出的四块各由一名吃五块的人吃掉。"))),

    lesson(4, "counting", "count-years-with-one-repeated-digit",
      tr("숫자의 합과 반복되는 자리", "Count years with one matching digit pair", "数出恰有一对相同数字的年份"),
      tr("먼저 21세기에서 조건에 맞는 해를 찾아보세요. 이 시험지는 2026년 외에 몇 해가 더 있는지 물어요.", "First list the qualifying years in the 21st century. This paper asks how many there are besides 2026.", "先找出21世纪中符合条件的年份。这份试卷问除2026年以外还有多少年。"), [
      step(tr("판본에 따라 세는 범위가 달라요", "The two versions count different ranges", "两个版本的统计范围不同"),
        tr("키프로스판은 2026년 말고 조건을 만족하는 해가 몇 개인지 물어요. 미국판은 21세기의 조건을 만족하는 해를 모두 세므로 2026년을 포함해요.", "The Cyprus paper asks how many qualifying years there are other than 2026. The US version asks for all qualifying years in the 21st century, so it includes 2026.", "塞浦路斯版问除2026年外还有多少个符合条件的年份。美国版问21世纪所有符合条件的年份，因此包括2026年。"),
        [98,473,669,514], [line(215,493,267,493),line(263,505,509,505)], ["2001 → 2100"]),
      step(tr("합이 8인 두 자리를 짝지어요", "Pair the last two digits to make eight", "将末两位配成和为8"),
        tr("2100의 숫자 합은 3이에요. 나머지는 20으로 시작해 마지막 두 숫자의 합이 8이어야 해요. 앞의 0과 겹치는 (0,8), 2와 겹치는 (2,6), 뒤끼리 같은 (4,4)만 써요.", "2100 sums to 3. For the other years, the leading 20 leaves 8 for the last pair. Use (0,8) or (2,6) to match a leading digit, or (4,4) to match the last two.", "2100的数字和是3。其余年份以20开头，末两位的和为8。能与前面重合的是(0,8)、(2,6)，末两位相同的只有(4,4)。"),
        [98,473,669,514], [line(215,493,267,493),line(105,510,249,510)], ["0 + 8 = 2 + 6 = 4 + 4"]),
      step(tr("순서를 달리해 만들어지는 해를 세어요", "Count the dates in both orders", "数出不同顺序得到的年份"),
        tr("조건에 맞는 해는 2008, 2026, 2044, 2062, 2080이에요. 키프로스판처럼 2026년을 빼면 4개로 답은 D예요. 미국판처럼 2026년을 포함해 모두 세면 5개로 답은 E예요.", "The qualifying years are 2008, 2026, 2044, 2062 and 2080. Excluding 2026, as the Cyprus wording asks, leaves 4 years: option D. Counting all five including 2026, as the US version asks, gives option E.", "符合条件的年份是2008、2026、2044、2062、2080。按塞浦路斯版题意排除2026年，共4个，选D。按美国版题意把2026年也算上，共5个，选E。"),
        [99,559,512,582], [rect(374,561,421,579)], ["5 − 1 = 4"])
      ], practice(
        tr("22세기(2101~2200)에서 같은 자리 숫자가 딱 한 쌍이고, 네 자리 숫자의 합이 12인 해는 몇 번인가요?", "In 2101–2200, how many years have exactly one matching pair of digits and a digit sum of 12?", "在2101至2200年中，有多少个年份恰有一对相同数字，且四个数字的和为12？"),4,
        tr("앞자리 21을 빼면 뒤의 합은 9예요. 뒤의 1과 8, 또는 2와 7을 각각 두 순서로 써 네 해예요. 2200은 숫자 합이 4예요.", "After the leading 21, the remaining digits sum to 9. Either 1 and 8 or 2 and 7 works in both orders. The year 2200 sums to 4.", "去掉开头的21后，末两位之和为9。1和8、2和7各有两种排法，共四年。2200的数字和是4。"))),

    lesson(5, "geometry", "half-of-a-trapezium-in-a-similar-triangle",
      tr("작은 삼각형과 색칠한 넓이", "Subtract the similar triangle, then halve", "减去相似小三角形，再取一半"),
      tr("윗삼각형의 높이는 전체 높이의 몇 배인지 보세요.", "Compare the height of the top triangle with the full height.", "比较顶部小三角形和整个三角形的高。"), [
      step(tr("위쪽 삼각형의 넓이 비를 구해요", "Find the area ratio above the cut", "求截线上方的面积比"),
        tr("평행선은 높이의 가운데를 지나므로 위의 작은 정삼각형의 변이 절반이에요. 닮은 두 삼각형에서 넓이는 변의 비의 제곱이라 위는 전체의 1/4이에요.", "The parallel cut is halfway up the height. The top triangle has half the side length, so its area is the square of 1/2, or 1/4 of the whole.", "平行截线经过高的中点。上方小等边三角形的边长是原来的一半，所以面积是边长比的平方，即整体的1/4。"),
        [570,598,673,701], [[[601,649],[622,613],[644,649],[601,649]],line(622,614,622,685)], ["1/2 × 1/2 = 1/4"]),
      step(tr("아래 사다리꼴을 가운데에서 나눠요", "Take one half of the remaining trapezium", "把剩下的梯形沿中线分成两半"),
        tr("아래 사다리꼴은 전체의 3/4이고, 가운데 높이가 이를 넓이가 같은 두 부분으로 나눠요. 색칠한 쪽은 전체의 3/8이에요.", "The remaining trapezium is 3/4 of the triangle. The vertical line splits it into equal areas, so the shaded half is 3/8 of the whole.", "剩下的梯形占整个三角形的3/4。中间的高把它分成面积相等的两块，阴影占整体的3/8。"),
        [570,598,673,701], [[[580,685],[601,649],[644,649],[663,685],[580,685]],line(622,650,622,685)], ["(1 − 1/4) × 1/2 = 3/8"])
      ], practice(
        tr("이등변삼각형을 밑변과 평행하게 잘라 꼭짓점 쪽에 높이가 원래의 1/3인 작은 삼각형을 남겨요. 아래 사다리꼴의 반쪽을 색칠했어요. 전체에 대한 색칠 넓이를 기약분수로 나타낼 때 분자는 얼마인가요?", "Cut an isosceles triangle parallel to its base so that the small triangle at the top has 1/3 of the total height. Shade half the lower trapezium. What is the numerator of the shaded fraction in simplest form?", "在等腰三角形内画平行于底边的截线，使上方小三角形的高为总高的1/3。给下方梯形的一半涂色。阴影占整体的最简分数的分子是多少？"),4,
        tr("위는 1/9, 아래는 8/9예요. 아래의 절반은 4/9라 분자는 4예요.", "The top is 1/9, so half of the remaining 8/9 is 4/9. Its numerator is 4.", "上方占1/9，所以下方8/9的一半是4/9，分子为4。"))),

    lesson(6, "number", "combine-two-divisibility-tests",
      tr("6의 배수가 되도록 마지막 숫자 정하기", "Apply both tests for divisibility by six", "同时用两个整除条件判断6的倍数"),
      tr("6의 배수에는 2와 3의 배수 조건이 모두 필요해요.", "Divisibility by 6 requires divisibility by both 2 and 3.", "要能被6整除，必须同时能被2和3整除。"), [
      step(tr("짝수 조건으로 후보를 골라요", "Use evenness to choose candidates", "先按偶数条件筛选"),
        tr("2로 나누어떨어지려면 끝자리는 0, 2, 4, 6, 8 중 하나예요. 앞 숫자 여섯 개를 더하면 26이에요.", "The last digit must be 0, 2, 4, 6 or 8. The six known digits sum to 26.", "末位只能取0、2、4、6、8。前六位的和为26。"),
        [97,746,674,770], [line(300,767,358,767)], ["1 + 9 + 3 + 3 + 9 + 1 = 26"]),
      step(tr("자리 숫자의 합이 3의 배수가 되게 해요", "Make the digit sum divisible by three", "让各位数字的和能被3整除"),
        tr("26에 후보를 각각 더하면 26, 28, 30, 32, 34예요. 이 중 3의 배수는 30뿐이므로 끝 숫자는 4예요.", "Adding the candidates to 26 gives 26, 28, 30, 32 and 34. Only 30 is a multiple of 3, so the last digit is 4.", "将各个候选数字加到26上，得到26、28、30、32、34。只有30是3的倍数，所以末位为4。"),
        [97,798,508,824], [rect(294,801,333,818)], ["26 + 4 = 30"])
      ], practice(
        tr("끝에 숫자 a를 붙인 수 19339a가 18의 배수예요. a를 구하세요.", "The six-digit number 19339a is divisible by 18. Find the digit a.", "六位数19339a能被18整除，求数字a。"),2,
        tr("끝자리는 짝수이고 25+a가 9의 배수여야 해요. 가능한 합 25, 27, 29, 31, 33 중 27만 맞아요.", "The last digit is even and 25+a must be a multiple of 9. Only 27 among 25, 27, 29, 31 and 33 qualifies.", "末位是偶数，并且25+a必须是9的倍数。25、27、29、31、33中只有27符合。"))),

    lesson(7, "number", "subtract-repeated-negative-pairs",
      tr("같은 음수를 여러 번 빼는 식", "Subtract equal negative terms", "减去多个相同的负数"),
      tr("괄호 안의 값과 전체 괄호 수를 각각 확인하세요.", "Find the value and number of bracketed terms.", "先求每个括号内的值，再数括号的项数。"), [
      step(tr("각 괄호가 같은 값이에요", "Evaluate each bracket the same way", "各括号内的值相同"),
        tr("연속한 두 자연수에서 작은 수에서 큰 수를 빼므로 괄호마다 −1이에요. 2026개 숫자를 둘씩 묶어 괄호가 1013개예요.", "Each pair subtracts the next integer from the previous one, giving −1. The 2026 integers make 1013 pairs.", "每对都是前一个整数减去后一个，得−1。2026个整数两两分组，共1013对。"),
        [99,829,649,858], [line(285,851,334,851),line(348,851,399,851),line(463,851,535,851)], ["2026 ÷ 2 = 1013"]),
      step(tr("둘째 항부터 1씩 더해요", "Add one from each remaining term", "从第二项起每项加1"),
        tr("첫 항은 −1이에요. 뒤의 1012항은 −1을 빼는 자리라 1씩 더해요. 결과는 1011이에요.", "The first term is −1. Each of the 1012 subtractions of −1 adds one, giving 1011.", "首项是−1。后面1012次减去−1，相当于每次加1，得1011。"),
        [97,883,648,910], [rect(335,886,392,905)], ["−1 + 1012 = 1011"])
      ], practice(
        tr("(1−2)−(3−4)−…−(99−100)의 값을 구하세요.", "Find (1−2)−(3−4)−…−(99−100).", "求(1−2)−(3−4)−…−(99−100)的值。"),48,
        tr("50개 괄호 중 첫 값은 −1이에요. 나머지 49개의 −1을 빼서 −1+49＝48이에요.", "There are 50 brackets. Start with −1, then subtract −1 another 49 times: −1+49＝48.", "共有50个括号。从−1开始，再减去49次−1，得−1+49＝48。"))),

    lesson(8, "counting", "alternating-parity-with-remainder-constraints",
      tr("이웃한 두 수와 연속한 세 수의 조건", "Use parity and triple-sum conditions", "结合相邻两项与连续三项的条件"),
      tr("이웃의 합이 홀수이므로 홀수와 짝수가 번갈아 놓여요.", "Adjacent sums are odd, so odd and even entries alternate.", "相邻两项的和为奇数，因此奇偶必须交替。"), [
      step(tr("홀수 3이 올 수 있는 칸을 찾아요", "Locate the odd number 3", "确定奇数3的位置"),
        tr("2는 둘째, 5는 일곱째예요. 첫째나 셋째에 3을 두면 나머지 한 칸은 1이나 7이고 처음 세 칸의 합이 3의 배수예요. 따라서 3은 다섯째예요.", "With 2 second and 5 last, a 3 in either of the first three slots would give a triple of 2, 3 and 1 or 7. Their sum is a multiple of 3. So 3 is in slot five.", "2在第二格、5在最后一格。若3在第一格或第三格，前三格会是2、3和1或7，和是3的倍数。因此3在第五格。"),
        [552,142,690,185], [rect(560,152,615,171),rect(630,152,648,171)], [], [[570,182,"?"],[588,182,"2"],[606,182,"?"],[639,182,"3"]]),
      step(tr("마지막 세 칸을 먼저 채워요", "Check the last triple to place the even numbers", "先检查最后三个格子"),
        tr("마지막 세 칸이 3, 4, 5면 합이 12라 안 돼요. 여섯째는 6, 넷째는 4예요. 처음과 셋째에 1과 7을 어느 순서로 놓아도 조건에 맞고 색칠한 합은 7이에요.", "The final triple cannot be 3, 4, 5 because its sum is 12. Thus the sixth entry is 6 and the fourth is 4. Either order of 1 and 7 works, and the shaded sum is 7.", "最后三格不能是3、4、5，因为和为12。所以第六格是6、第四格是4。第一格和第三格的1与7顺序均可，涂色两格之和为7。"),
        [552,142,690,185], [rect(612,152,648,171),line(631,176,681,176)], ["4 + 3 = 7"], [[622,180,"4"],[639,180,"3"],[656,180,"6"],[674,180,"5"]])
      ], practice(
        tr("1~5를 한 번씩 다섯 칸에 놓아요. 둘째는 2예요. 이웃 두 수의 합은 홀수이고 연속 세 수의 합은 3의 배수가 아니에요. 가능한 배열은 몇 개예요?", "Use 1–5 once each in five slots with 2 second. Adjacent sums must be odd and no consecutive triple may total a multiple of 3. How many arrangements are possible?", "把1至5各用一次填入五格，第二格是2。相邻两数之和是奇数，连续三数之和不是3的倍数。有几种排法？"),2,
        tr("넷째는 4예요. 가운데에 1이나 5를 두면 다른 두 홀수의 순서가 한 가지로 정해지고, 가운데에 3을 두면 마지막까지 조건을 맞출 수 없어요. 가능한 배열은 32541과 52143이에요.", "The fourth slot is 4. Checking the odd slots leaves 32541 and 52143. No order with 3 in the middle works.", "第四格是4。检查三个奇数的位置，只剩32541和52143。若中间放3，两种排法都不行。"))),

    lesson(9, "geometry", "add-three-sixty-degree-arcs",
      tr("세 중심각으로 곡선의 둘레 구하기", "Find the perimeter from three arcs", "由三段圆弧求曲边图形周长"),
      tr("바깥 경계의 호마다 중심은 정삼각형의 꼭짓점이에요.", "Each boundary arc is centred at a triangle vertex.", "外边界每段圆弧的圆心都是三角形的顶点。"), [
      step(tr("세 호의 중심각을 짚어요", "Identify the central angle of each arc", "找出每段弧的圆心角"),
        tr("정삼각형의 각은 모두 60°예요. 경계를 이루는 세 호는 각각 반지름 2 cm인 원에서 중심각 60°에 해당해요.", "Every angle of the equilateral triangle is 60°. The boundary consists of three 60° arcs of radius 2 cm.", "等边三角形每个角是60°。边界由三段半径2厘米、圆心角60°的圆弧组成。"),
        [568,321,674,428], [[[592,390],[620,342],[648,390],[592,390]]], ["60°"]),
      step(tr("세 호를 반원 길이로 합쳐요", "Add them as half a circumference", "把三段弧合成半个圆周长"),
        tr("세 중심각을 더하면 180°예요. 반지름 2 cm인 원의 둘레 4π cm의 절반이므로 2π cm예요.", "Together the angles make 180°. That is half the 4π cm circumference of a circle of radius 2 cm, giving 2π cm.", "三个圆心角共180°，弧长是半径2厘米的圆周长4π厘米的一半，即2π厘米。"),
        [568,321,674,428], [[[592,390],[594,375],[600,362],[608,351],[620,342]],[[620,342],[632,351],[640,362],[646,375],[648,390]],[[592,390],[605,396],[620,398],[635,396],[648,390]]], ["3 × 60° = 180°", "1/2 × (2 × π × 2) = 2π"])
      ], practice(
        tr("반지름이 모두 6 cm이고 중심각이 각각 60°인 호 세 개의 길이를 더하면 kπ cm예요. k를 구하세요.", "Three arcs each have radius 6 cm and central angle 60°. Their lengths total kπ cm. Find k.", "三段圆弧的半径都是6厘米，圆心角各为60°。总弧长是kπ厘米，求k。"),6,
        tr("180°에 해당하므로 반지름 6 cm인 원의 둘레 12π cm의 절반이에요.", "The arcs total 180°, half the circumference 12π cm.", "三段合起来对应180°，所以总弧长是12π厘米的一半。"))),

    lesson(10, "number", "minimise-an-ordered-integer-count",
      tr("순서 조건을 만족하는 최소 마릿수", "Minimise a total with an ordered count", "利用递增条件求最少总数"),
      tr("개와 닭 사이에 서로 다른 정수가 몇 개 들어가야 할까요?", "How many distinct integers must fit between the dog and chicken counts?", "狗和鸡的数量之间必须能放几个不同的整数？"), [
      step(tr("가장 작은 수와 큰 수의 차를 찾아요", "Bound the smallest count", "确定最小数量的下限"),
        tr("개가 n마리, 닭이 2n마리예요. 그 사이에 양·염소·돼지 수를 넣으려면 최소 네 번 늘어나야 해요. 따라서 n은 4 이상이에요.", "Let the dog count be n and the chicken count 2n. With three distinct intermediate counts, at least four unit increases are needed, so n≥4.", "设狗有n只、鸡有2n只。中间还要放入三种不同的数量，至少增加四次，每次至少加一，因此n≥4。"),
        [98,487,671,550], [line(488,506,661,506),line(173,537,526,537)], ["2n − n ≥ 4", "n ≥ 4"]),
      step(tr("최솟값이 실제로 가능해요", "Build a case meeting the lower bound", "构造达到下限的情况"),
        tr("개를 4마리로 두고 나머지를 5, 6, 7, 8마리로 두면 닭이 개의 두 배예요. 모든 가축 수의 하한을 동시에 맞추므로 합 30이 최소예요.", "The counts 4, 5, 6, 7 and 8 make the largest twice the smallest. They meet every lower bound at once, so the minimum sum is 30.", "依次取4、5、6、7、8，最大是最小的两倍，各种动物的数量同时达到下限，因此最小总数为30。"),
        [97,655,514,683], [rect(207,660,253,679)], ["4 + 5 + 6 + 7 + 8 = 30"])
      ], practice(
        tr("네 종류의 가축 수가 순서대로 증가해요. 가장 많은 종류는 가장 적은 종류의 세 배예요. 네 수의 최소 합은 얼마예요?", "Four animal counts are strictly increasing. The largest is three times the smallest. What is the minimum total?", "四种动物的数量严格递增，最大是最小的三倍。它们的最小总数是多少？"),15,
        tr("사이에 두 수가 들어가려면 처음과 끝의 차가 적어도 3이에요. 가장 작은 수가 2일 때 2, 3, 4, 6으로 가능하고 합은 15예요.", "Two intermediate counts need a difference of at least 3. The smallest can be 2, giving 2, 3, 4 and 6, a total of 15.", "中间要有两个数，所以首尾差至少为3。最小值能取2，四个数为2、3、4、6，和为15。"))),

    lesson(11, "counting", "match-two-sums-to-multiples",
      tr("두 조건으로 다섯 사람의 수 정하기", "Assign five values using two sum constraints", "用两条和的条件分配五个数"),
      tr("가장 큰 두 수의 합으로 첫 번째 조건의 후보를 줄이세요.", "Use the largest possible pair sum to narrow the first condition.", "用两数之和的最大值缩小第一个条件的范围。"), [
      step(tr("코스타스가 받을 수 있는 수를 줄여요", "Pin down Kostas’s number", "确定科斯塔斯的数"),
        tr("두 사람의 합은 최대 27이므로 세 배의 기준인 코스타스는 7 또는 9예요. 그가 7이면 남은 두 수로 21을 만들 수 없어요. 그는 9이고 안토니스와 린다는 13과 14예요.", "The largest pair sum is 27, so Kostas can only have 7 or 9. The other numbers cannot make 21 when he has 7. He has 9, leaving 13 and 14 for Antonis and Linda.", "两数之和最大是27，所以科斯塔斯只能是7或9。若他是7，余数中无法凑出21。他是9，安东尼斯与琳达分别为13和14，顺序待定。"),
        [99,691,657,768], [line(575,712,650,712),line(101,743,460,743)], ["14 + 13 = 27 = 3 × 9"]),
      step(tr("나머지 두 수로 린다의 수를 정해요", "Use the remaining pair to assign Linda’s value", "用剩下的数确定琳达的数"),
        tr("마리아와 피터가 7과 10을 나눠 가져요. 피터가 7이면 그 두 배 14가 지나치게 작아요. 그가 10이면 마리아는 7이고, 린다는 20−7＝13이에요.", "Maria and Peter have 7 and 10. Twice 7 is too small for the second pair. Peter has 10, so Maria has 7 and Linda has 20−7＝13.", "玛丽亚和彼得分到7、10。若彼得为7，两倍的14太小。彼得为10时，玛丽亚为7，琳达就是20−7＝13。"),
        [96,861,643,885], [rect(417,864,462,881)], ["2 × 10 − 7 = 13"])
      ], practice(
        tr("다섯 사람의 수는 5, 6, 7, 8, 11로 서로 달라요. A와 B의 합은 C의 세 배, D와 B의 합은 E의 두 배예요. B의 수는 얼마예요?", "Five people have distinct values 5, 6, 7, 8 and 11. A+B is three times C, and D+B is twice E. Find B.", "五人分别取5、6、7、8、11。A+B是C的三倍，D+B是E的两倍。求B。"),11,
        tr("첫 쌍의 합은 최대 19라 C는 5나 6이에요. C＝5이면 (7,8)이 첫 쌍인데 남은 6,11로 둘째 조건을 맞출 수 없어요. C＝6이면 (7,11)이 첫 쌍, E＝8과 D＝5로 B＝11이에요.", "C can only be 5 or 6. For 5, the first pair is 7 and 8, which cannot work with the remaining 6 and 11. For 6, the first pair is 7 and 11, and E＝8 with D＝5 gives B＝11.", "C只能是5或6。若为5，第一对是7和8，剩下6和11不能满足第二式。若为6，第一对是7和11，再取E＝8、D＝5，得B＝11。"))),

    lesson(12, "counting", "prime-neighbours-on-a-ring",
      tr("원형 배열에서 2의 이웃 고르기", "Choose neighbours of 2 on a ring", "在环上确定2的相邻数"),
      tr("홀수 소수 두 개를 더하면 어떤 수가 되나요?", "What happens when two odd primes are added?", "两个奇素数相加会得到什么数？"), [
      step(tr("2와 맞닿는 두 수를 찾어요", "Find which primes may touch 2", "找出可以与2相邻的素数"),
        tr("홀수 소수 둘의 합은 2보다 큰 짝수라 항상 합성수예요. 2와 더해 합성수가 되는 수는 7과 13뿐이어서 둘을 2 옆에 놓아요.", "Two odd primes sum to an even number greater than 2. Only 7 and 13 give composite sums with 2, so they occupy its neighbouring cells.", "两个奇素数相加得到大于2的偶数，必为合数。只有7和13加2得到合数，因此它们必须在2的两侧。"),
        [596,106,681,198], [rect(622,165,650,194),line(619,171,608,160),line(654,171,663,160)], ["2 + 7 = 9", "2 + 13 = 15"]),
      step(tr("정해진 둘과 남은 셋의 순서를 세어요", "Count the two choices and the remaining orders", "计算相邻两数和其余三数的排法"),
        tr("7과 13은 2의 양옆에서 순서를 두 가지로 바꿀 수 있어요. 남은 세 소수는 서로 어떻게 이웃해도 되므로 여섯 가지로 놓여요.", "The two neighbours can swap sides in two ways. The remaining three odd primes may be ordered in any of six ways.", "7和13可在2的两侧互换，有两种顺序。其余三个奇素数可任意排列，有六种排法。"),
        [98,216,643,240], [rect(334,219,383,237)], ["2 × (3 × 2 × 1) = 12"])
      ], practice(
        tr("일곱 칸이 원에 있어요. 2의 위치는 고정이고 3, 5, 7, 11, 13, 17은 한 번씩 나머지에 놓아요. 이웃한 두 수의 합이 소수가 되지 않는 배열은 몇 개인가요? 칸의 위치가 다르면 다른 배열이에요.", "Seven fixed slots form a circle. Put 2 in a fixed slot and 3, 5, 7, 11, 13 and 17 in the others. How many arrangements have no adjacent prime sum? The slot positions distinguish arrangements.", "七个固定位置围成一圈，2的位置已定，3、5、7、11、13、17各填一次。相邻两数的和都不是素数的排法有多少种？位置不同算不同排法。"),48,
        tr("2와 이웃할 수 있는 수는 7과 13이에요. 두 순서마다 나머지 넷은 4×3×2×1가지라 모두 48이에요.", "Only 7 and 13 can sit next to 2. Their two orders each leave 4×3×2×1 ways to arrange the other four, giving 48.", "能与2相邻的只有7和13。它们有两种顺序，其余四数有4×3×2×1种排法，共48种。"))),

    lesson(13, "geometry", "count-regular-polygons-from-equal-gaps",
      tr("원 위의 점으로 만드는 정다각형", "Count regular polygons on a circle", "数圆上等距点能组成的正多边形"),
      tr("꼭짓점 사이에서 매번 같은 칸을 건너야 해요.", "The step between successive vertices must be constant.", "相邻顶点之间必须跳过同样多的间隔。"), [
      step(tr("정다각형의 변 수를 찾어요", "Find the allowed numbers of sides", "找出可行的边数"),
        tr("한 바퀴는 15칸이라 꼭짓점 수가 15의 약수여야 해요. 적어도 세 꼭짓점이 필요하므로 3, 5, 15각형이 가능해요.", "One full turn uses 15 gaps. The number of vertices must divide 15 and be at least 3, so a triangle, pentagon or 15-gon is possible.", "一圈有15个等间隔，顶点数必须是15的因数且至少为3，所以可组成正三角形、正五边形和正十五边形。"),
        [99,249,666,291], [line(100,272,349,272),line(103,285,530,285)], ["15 = 3 × 5"]),
      step(tr("같은 도형을 한 번만 세어요", "Count each polygon only once", "同一个图形只数一次"),
        tr("정삼각형은 15개 시작점 중 3개씩 같은 도형이 돼서 5개예요. 정오각형은 3개, 정십오각형은 1개라 모두 9개예요.", "Each triangle is counted from its three vertices, so there are 15÷3＝5 triangles. There are three pentagons and one 15-gon, giving nine.", "每个正三角形会从三个顶点被数到，故有15÷3＝5个。还有三个正五边形与一个正十五边形，共九个。"),
        [98,334,641,359], [rect(336,337,374,357)], ["15 ÷ 3 + 15 ÷ 5 + 15 ÷ 15 = 9"])
      ], practice(
        tr("원 위에 점 18개가 같은 간격으로 있어요. 이 점 중에서 꼭짓점을 골라 서로 다른 정다각형을 몇 개 만들 수 있나요?", "Eighteen points are equally spaced around a circle. How many distinct regular polygons can you form using some of them as vertices?", "圆上有18个等距点。选其中一些点作顶点，可以组成多少个不同的正多边形？"),12,
        tr("변 수는 3, 6, 9, 18이에요. 차례로 6, 3, 2, 1개씩 있어 합은 12예요.", "The possible side counts are 3, 6, 9 and 18. They contribute 6, 3, 2 and 1 polygons, a total of 12.", "边数可为3、6、9、18，分别有6、3、2、1个，共12个。"))),

    lesson(14, "geometry", "count-drilled-cubes-by-layers",
      tr("정육면체의 구멍을 층별로 세기", "Count drilled unit cubes by layer", "按层计算被钻通的小正方体"),
      tr("윗면 구멍은 세 층을 관통하고 옆면 구멍은 같은 층을 지나가요.", "A top hole crosses all three layers. A side hole stays within one layer.", "顶面孔穿过三层，侧面孔只穿过同一层。"), [
      step(tr("구멍을 위치와 방향으로 나눠요", "Sort the six tunnels by direction", "按方向整理六条通道"),
        tr("정육면체는 한 변을 세 칸으로 나눠요. 윗면의 두 통로는 위아래로, 왼쪽과 오른쪽 면의 구멍 네 개는 각각 옆으로 지나가요. 한 줄에는 세 작은 정육면체가 있어요.", "Each edge contains three unit cubes. Two tunnels run vertically from the top, and four run across from the side faces. Each line passes through three cubes.", "每条棱分成三格。顶面有两条通道竖直穿过，两个侧面的四条通道则横向穿过。每条通道经过三个小正方体。"),
        [551,373,671,503], [rect(603,381,617,395),rect(603,401,617,415),rect(595,437,608,451),rect(577,448,591,461),rect(630,448,644,461),rect(648,457,661,471)], ["3 × 3 × 3 = 27"]),
      {
        ...step(tr("한 층에서 겹치는 칸을 한 번만 세어요", "Count each drilled cell once in its layer", "每一层内重合的格子只数一次"),
          tr("세 층에 위쪽의 두 구멍을 같은 자리에 표시하고 옆 통로를 더 그렸어요. 위부터 뚫린 칸은 5, 6, 4개예요. 27칸에서 15칸을 빼면 12칸 남아요.", "Mark the two vertical tunnels in each layer, then add the side tunnels. The layers have 5, 6 and 4 drilled cubes. Subtract the 15 from 27 to get 12.", "每层同一位置先标两条竖直通道，再画侧面通道。从上到下分别钻通5、6、4格。从27格中减去15格，还剩12格。"),
          [96,552,635,579], [rect(335,554,382,572)], ["27 − (5 + 6 + 4) = 12"]),
        diagram: {
          viewBox: [0, 0, 170, 62],
          label: tr("왼쪽부터 윗층 5칸, 가운데 층 6칸, 아랫층 4칸이 뚫렸어요.", "The top, middle and bottom layers have 5, 6 and 4 drilled cubes.", "从左到右，上、中、下三层各钻通5、6、4格。"),
          shapes: [
            ...[["###",".#.","..#"], [".#.","###",".##"], ["..#",".##","..#"]].flatMap((layer, n) =>
              layer.flatMap((row, y) => [...row].map((cell, x) => ["rect", {
                x: 12 + n * 54 + x * 12, y: 4 + y * 12, width: 12, height: 12,
                ...(cell === "#" && { class: "blue" })
              }]))),
            ...[5, 6, 4].map((count, n) => ["text", { x: 30 + n * 54, y: 55, "text-anchor": "middle", fill: "#25435d", "font-size": 12 }, String(count)])
          ]
        }
      }
      ], practice(
        tr("3×3×3 정육면체의 한가운데 작은 정육면체를 지나도록, 서로 직각인 세 방향으로 끝에서 끝까지 터널을 하나씩 뚫었어요. 뚫리지 않은 작은 정육면체는 몇 개예요?", "Drill three end-to-end tunnels through the central unit cube of a 3-by-3-by-3 cube, one in each perpendicular direction. How many unit cubes remain undrilled?", "在3×3×3正方体中，沿三个互相垂直的方向各钻一条贯穿通道，且都经过中心小正方体。还有几个小正方体没有被钻到？"),20,
        tr("가운데 한 칸과 각 방향에 따로 있는 두 칸씩이 뚫려요. 27−(1+3×2)＝20이에요.", "The centre and two other cubes per direction are drilled, giving 27−(1+3×2)＝20 undrilled.", "钻到中心一格，另有每个方向两格。所以剩27−(1+3×2)＝20格。"))),

    lesson(15, "algebra", "simplify-a-pyramid-of-signs",
      tr("부호 곱셈 피라미드", "Simplify the sign pyramid", "化简符号乘积金字塔"),
      tr("±1을 제곱하면 언제나 1이 돼요.", "The square of either sign is 1.", "无论+1还是−1，平方都是1。"), [
      step(tr("아래 네 수를 문자로 놓아요", "Label the four bottom values", "用字母表示底层四数"),
        tr("아래 네 수를 a, b, c, d로 쓰면 바로 위는 ab, bc, cd예요. 다음 줄에서는 b나 c가 두 번 곱해져 서로 지워지고 ac, bd가 남아요.", "Write a, b, c, d at the bottom. The next row is ab, bc, cd. One row higher, the two b’s or c’s multiply to 1, leaving ac and bd.", "底层记为a、b、c、d，上一层是ab、bc、cd。再上一层里，b或c各乘两次得1，因此只剩ac和bd。"),
        [534,619,678,701], [line(542,697,668,697),line(556,680,656,680),line(572,664,641,664)], ["(ab)(bc) = ac", "(bc)(cd) = bd"]),
      step(tr("처음 세 수를 고르고 하나를 정해요", "Choose three signs and force the fourth", "任取三个符号，确定第四个"),
        tr("맨 위 값은 abcd예요. 처음 세 부호를 자유롭게 정하면 위가 −1이 되도록 마지막 하나가 정해져요. 2×2×2＝8가지예요.", "The top is abcd. After choosing the first three signs, exactly one fourth sign makes the top −1. There are 2×2×2＝8 ways.", "顶部是abcd。前三个符号任取，第四个必须使乘积为−1，因此只能有一种选法。共2×2×2＝8种。"),
        [534,619,678,701], [rect(587,626,627,648),rect(638,676,674,699)], ["abcd = −1", "2 × 2 × 2 = 8"])
      ], practice(
        tr("곱셈 피라미드의 맨 아래에 ±1 다섯 개를 놓아요. 위 칸은 바로 아래 두 칸의 곱이고, 가장 위는 −1이 돼야 해요. 아래 줄의 배열은 몇 개예요?", "A multiplication pyramid starts with five signs, each +1 or −1. Each upper cell multiplies the two beneath it. The top must be −1. How many bottom rows work?", "乘积金字塔底层有五个数，每个都是+1或−1。上格等于正下方两格的积，顶部要求是−1。底层有多少种填法？"),16,
        tr("가운데 세 부호는 꼭대기까지 각각 4, 6, 4번 곱해져 모두 1이 돼요. 양 끝의 곱만 −1이면 되므로 끝은 두 가지, 가운데는 2×2×2가지예요.", "The middle three signs occur to even powers 4, 6 and 4, so they contribute 1. The ends must be opposite, giving 2×2×2×2＝16 choices.", "中间三个数分别乘4、6、4次，均变为1。两端必须异号，有两种；中间任取，有2×2×2种。共16种。"))),

    lesson(16, "geometry", "split-a-crossing-polygon-into-angle-sums",
      tr("교차점에서 다각형을 나눠 각 구하기", "Split a crossing figure at its intersection", "在交点处分割图形求角"),
      tr("선이 교차하는 한 점을 표시하고 두 다각형의 둘레를 따라가세요.", "Mark the crossing and trace the boundaries of the two polygons.", "标出交点，分别沿两个多边形的边界走一圈。"), [
      step(tr("바깥 팔각형과 안쪽 사각형을 구분해요", "Trace the octagon and the quadrilateral", "分别描出八边形与四边形"),
        tr("교차점을 서로 다른 두 다각형의 꼭짓점으로 써요. 바깥 도형은 표시 각 일곱 개와 교차점으로 팔각형, 위쪽 작은 도형은 표시 각 세 개와 교차점으로 사각형이에요.", "Use the crossing as a vertex of each piece. The outer polygon has seven marked angles and the crossing, forming an octagon. The inner piece has three marked angles and the crossing, making a quadrilateral.", "把交点当作两个图形的顶点。外侧有七个标记角加交点，共八边形；内侧有三个标记角加交点，是四边形。"),
        [561,802,679,887], [[[632,857],[616,877],[575,864],[571,826],[621,809],[669,823],[668,861],[645,876],[632,857]],[[632,857],[621,841],[631,833],[642,842],[632,857]]]),
      step(tr("교차점의 두 내각 합을 빼요", "Subtract the two intersection angles", "减去交点处的两个内角"),
        tr("안쪽 조각의 각을 θ라 하면 맞꼭지각도 θ예요. 바깥 조각에서 필요한 큰 각은 360°−θ여서 교차점의 두 내각을 더하면 360°예요. 이를 전체에서 빼고 10으로 나눠요.", "If the small piece has angle θ at the crossing, the vertically opposite angle is θ too. The larger piece takes the reflex angle 360°−θ. The intersection contributes 360° in total. Subtract it and divide by ten.", "设小图形在交点的角为θ，对顶角也是θ。大图形取优角360°−θ，所以交点的两个内角共360°。用总和减去360°，再除以10。"),
        [561,802,679,887], [[[627,851],[631,849],[635,850],[637,853]],[[626,861],[623,857],[626,851],[631,848],[637,851],[640,856],[638,861]]], ["6 × 180° + 2 × 180° − 360° = 1080°", "1080° ÷ 10 = 108°"])
      ], practice(
        tr("교차점에서 나눈 두 도형이 육각형과 오각형이에요. 두 도형의 교차점 내각의 합은 360°이고, 나머지 아홉 내각은 모두 같아요. 그중 한 각은 몇 도예요?", "At a crossing, a figure splits into a hexagon and a pentagon. Their angles at the crossing total 360°, and the other nine angles are equal. What is one of those angles in degrees?", "一个图形在交点处分成六边形和五边形。两图形在交点处的内角共360°，其余九个内角相等。每个是几度？"),100,
        tr("내각의 합은 720°+540°예요. 360°를 빼고 9로 나누면 100°예요.", "The two sums are 720° and 540°. Subtract 360° and divide by nine to get 100°.", "两图形内角和分别为720°和540°。减去360°再除以9，得100°。"))),

    lesson(17, "counting", "deduce-the-single-false-statement",
      tr("딱 한 말만 거짓인 달리기 순위", "Find the one false race statement", "找出赛跑中唯一的假话"),
      tr("한 사람이 거짓이라고 가정할 때 나머지 말로 그 사람의 자리가 정해지는지 보세요.", "If one person lied, ask what position the other four claims force.", "假设一人说假话，再用其他四句话推断此人的名次。"), [
      step(tr("완주와 4등을 거짓 후보에서 지워요", "Eliminate the claims about finishing and fourth", "排除完赛和第四名两句话"),
        tr("다른 네 명의 말이 모두 참이면 그 네 명이 완주해 마리오스는 완주하지 못해요. 디미트리스만 거짓이라 하면 코스타스가 1등, 안드레아스와 바실리스가 2·3등이라 디미트리스는 4등이어야 해요.", "If the other four tell the truth, all four finished, forcing Marios to be the non-finisher. If only Dimitris lies, Kostas is first and Andreas and Vasilis take second and third, forcing Dimitris to be fourth.", "若其余四人都说真话，他们都完赛，马里奥斯必未完赛。若只有迪米特里斯说假话，科斯塔斯第一，另两人分列第二、三，所以迪米特里斯必为第四。"),
        [89,132,662,238], [line(94,200,242,200),line(94,219,315,219)]),
      step(tr("2·3등 자리를 쓴 뒤 1등을 확인해요", "Check the two middle places and the winner", "检查中间两个名次和第一名"),
        tr("코스타스·디미트리스·마리오스가 참이라면, 안드레아스와 바실리스가 2·3등을 나눠 두 사람의 말도 참이에요. 코스타스만 거짓이면 바실리스가 1등이고 나머지가 맞게 놓여요.", "If Kostas, Dimitris and Marios tell the truth, Andreas and Vasilis split second and third, making both truthful too. If Kostas alone lies, Vasilis can be first and all four other claims hold.", "若科斯塔斯、迪米特里斯和马里奥斯都说真话，安德烈亚斯与瓦西利斯分列第二、三，两人的话也都为真。只有科斯塔斯说假话时，可以由瓦西利斯第一，其余四句都真。"),
        [91,438,579,480], [rect(466,444,578,463)])
      ], practice(
        tr("다섯 사람이 경주해 한 명은 미완주, 나머지는 1~4등을 해요. A는 2등 또는 3등, B는 미완주, C는 1등, D는 4등, E는 완주했지만 4등은 아니라고 말했어요. 딱 한 사람만 거짓을 말했다면 그 사람이 실제로 할 수 있는 서로 다른 등수는 몇 개예요?", "Five runners race. One does not finish, and the others place first to fourth. A claims second or third, B did not finish, C first, D fourth, and E finished but not fourth. Exactly one claim is false. How many different finishing places can the liar actually hold?", "五人赛跑，一人未完赛，其余分列第一至第四。A说自己第二或第三，B说未完赛，C说第一，D说第四，E说完赛但不是第四。恰有一人说假话，此人实际可能有几个不同的完赛名次？"),2,
        tr("C의 말만 거짓일 수 있어요. E가 1등, D가 4등, B는 미완주예요. A와 C가 2·3등을 어느 순서로 나눠도 돼요.", "Only C can lie. E is first, D fourth and B does not finish. A and C can take second and third in either order.", "只有C可能说假话。E第一、D第四，B未完赛。A与C可按任一顺序分列第二、三。"))),

    lesson(18, "geometry", "compare-water-and-air-in-a-cylinder",
      tr("병을 뒤집어 물과 공기의 부피 비교하기", "Compare water and air by turning the bottle", "倒转瓶子比较水与空气体积"),
      tr("뒤집은 공기 부분이 원래 병에서는 어느 위치인지 보세요.", "Locate the upside-down air pocket in the original bottle.", "判断倒置时的空气在原来瓶形中的位置。"), [
      step(tr("뒤집었을 때 공기의 높이를 구해요", "Find the height of the air pocket", "求倒置后空气柱的高度"),
        tr("병 전체 높이는 42 cm이고 뒤집은 물 높이는 30 cm예요. 맨 위 공기는 12 cm예요. 이 부분은 원래 병의 밑부분이므로 물 24 cm와 밑면 넓이가 같아요.", "The full height is 42 cm and the upside-down water height is 30 cm, leaving 12 cm of air. This is in the original bottom cylinder, with the same cross-sectional area as the original water column.", "瓶高42厘米，倒置后水深30厘米，上方空气高12厘米。这段位于原来的圆柱形瓶底，与正放时的水柱有相同的横截面积。"),
        [460,517,682,620], [line(490,558,490,606),line(650,525,650,550)], ["42 − 30 = 12"]),
      step(tr("높이의 비로 물의 부피를 구해요", "Use the height ratio to get the water volume", "用高度比求水的体积"),
        tr("물과 공기의 부피 비는 24:12, 즉 2:1이에요. 물은 전체 4.5 L의 2/3인 3 L예요.", "Water and air have volumes in the ratio 24:12, or 2:1. The water takes 2/3 of 4.5 litres, which is 3 litres.", "水和空气的体积比为24:12，也就是2:1。水占4.5升的2/3，等于3升。"),
        [91,660,521,685], [rect(381,664,427,680)], ["24 : 12 = 2 : 1", "4.5 × 2/3 = 3"])
      ], practice(
        tr("높이 45 cm, 용량 6 L인 병을 세우면 물이 밑면이 일정한 부분에서 24 cm까지 차요. 뒤집으면 물 높이는 33 cm예요. 병에 물이 몇 L 들어 있나요?", "A bottle is 45 cm tall and holds 6 litres. It contains water 24 cm deep in the uniform cylindrical base. When inverted, the water depth is 33 cm. How many litres of water are in the bottle?", "一个瓶子高45厘米、容量6升。正放时，底部粗细均匀的圆柱段内水深24厘米；倒置时水深33厘米。水有多少升？"),4,
        tr("뒤집은 공기 부분은 높이 12 cm예요. 공기와 물의 밑면 넓이가 같으므로 물은 전체의 24/(24+12), 즉 2/3라 4 L예요.", "The air pocket is 12 cm high with the same cross section as the water column. The water is 24 out of 36 equal units, so its volume is 4 litres.", "倒置后空气高12厘米，与正放水柱横截面积相同。水占等分36份中的24份，即2/3，所以是4升。"))),

    lesson(19, "geometry", "halve-triangle-area-using-a-midpoint",
      tr("직사각형 중심에서 삼각형 넓이 구하기", "Use a midpoint to halve triangle area", "用中点将三角形面积平分"),
      tr("오른쪽 직사각형의 대각선 CF를 그어 보세요.", "Draw the right rectangle’s diagonal CF.", "画出右边长方形的对角线CF。"), [
      step(tr("대각선의 중점에서 두 삼각형을 나눠요", "Split along the diagonal midpoint", "利用对角线中点平分三角形"),
        tr("O는 오른쪽 직사각형의 중심이라 대각선 CF의 중점이에요. △ACO와 △AOF는 CF를 따라 놓인 밑변 CO와 OF가 같고 높이도 같아요.", "The centre O is the midpoint of diagonal CF. Triangles ACO and AOF have equal bases CO and OF and share the same height from A.", "O是右侧长方形的中心，也是对角线CF的中点。三角形ACO与AOF的底CO和OF相等，从A到CF的高也相等。"),
        [584,692,679,796], [line(634,708,668,777),line(600,777,651,743)]),
      step(tr("큰 삼각형의 절반을 취해요", "Take half of the larger triangle", "取大三角形面积的一半"),
        tr("△ACF는 밑변 AF와 직사각형의 전체 높이를 써서 큰 직사각형의 절반이에요. △ACO가 다시 그 절반이므로 1/4이에요.", "Triangle ACF uses the whole base AF and the full height of the rectangle, making half its area. ACO takes half of that, or 1/4.", "三角形ACF用整条AF作底，高等于长方形的高，面积为长方形的一半。ACO再取其中一半，即1/4。"),
        [584,692,679,796], [[[600,777],[634,708],[668,777],[600,777]],[[600,777],[651,743]]], ["1/2 × 1/2 = 1/4"])
      ], practice(
        tr("넓이 240인 직사각형 안에 밑변과 높이를 직사각형과 공유하는 삼각형을 그렸어요. 그 삼각형을 한 꼭짓점에서 맞은편 변의 중점까지 그어 나눴을 때 작은 삼각형 하나의 넓이는 얼마예요?", "In a rectangle of area 240, draw a triangle using the full base and height of the rectangle. Join a vertex of the triangle to the midpoint of the opposite side. What is the area of one resulting triangle?", "在面积为240的长方形内画一个三角形，它与长方形同底等高。从三角形的一个顶点连到对边中点，所得小三角形的面积是多少？"),60,
        tr("큰 삼각형 넓이가 120이고, 중점에서 나눈 두 조각은 같은 넓이라 각각 60이에요.", "The large triangle has area 120. The line to the midpoint divides it into equal areas of 60.", "大三角形面积为120。中线把它平分，两块各为60。"))),

    lesson(20, "counting", "maximize-equal-line-sums-on-a-grid",
      tr("두 번 더해지는 회색 칸 이용하기", "Use the squares counted twice", "利用被重复相加的灰格"),
      tr("세 줄의 합을 모두 더할 때 몇 번씩 세는지 칸마다 살펴보세요.", "When adding all three line sums, check how many times each square is counted.", "把三条线的和再相加时，看看每格被算了几次。"), [
      step(tr("공통 합의 상한을 정해요", "Bound the common line sum", "确定每条线共同和的上限"),
        tr("회색 세 칸만 두 줄에 들어가요. 공통 합의 세 배는 1~10의 합 55에 회색 합을 더한 값이에요. 회색 합은 최대 27이라 공통 합은 27 이하여야 해요.", "Only the three grey squares appear on two lines. Three times the common sum is 55 plus the grey sum. That extra sum is at most 27, so each line total is at most 27.", "只有三个灰格各属于两条线。共同和的三倍是1至10的和55再加灰格之和。灰格的和最多27，因此每条线的和最多27。"),
        [568,121,657,230], [rect(574,145,591,163),rect(574,183,591,202),rect(593,165,612,185)], ["3S ≤ 55 + 27 = 82"]),
      step(tr("27을 만드는 실제 배치를 확인해요", "Build an arrangement attaining 27", "构造每条线的和为27的排法"),
        tr("세로는 1,9,2,10,5이고 위 대각선은 10,7,4,6, 아래 대각선은 9,7,3,8이에요. 모두 27이므로 회색 합은 3×27−55＝26이에요.", "Use 1,9,2,10,5 down the column, 10,7,4,6 up the diagonal and 9,7,3,8 down the other. All total 27, so the grey sum is 3×27−55＝26.", "竖列放1、9、2、10、5，向上的斜线是10、7、4、6，向下的是9、7、3、8。各线和都是27，因此灰格的和是3×27−55＝26。"),
        [568,121,657,230], [line(572,133,572,214),line(589,189,636,140),line(589,158,638,207)], ["81 − 55 = 26"], [[582,138,"1"],[582,158,"9"],[582,178,"2"],[582,197,"10"],[582,216,"5"],[601,177,"7"],[621,158,"4"],[621,197,"3"],[640,138,"6"],[640,216,"8"]])
      ], practice(
        tr("같은 모양의 K자 격자에 2, 4, 6, …, 20을 한 번씩 써요. 세 줄의 합이 같게 할 때 공통 합의 최댓값은 얼마예요?", "In the same K-shaped grid, use 2, 4, 6, …, 20 once each. If the three line sums are equal, what is the maximum common sum?", "在同样的K形方格中把2、4、6、…、20各用一次。若三条线的和相等，共同的和最大是多少？"),54,
        tr("모든 수를 반으로 나누면 1~10의 문제예요. 그때 최대가 27이고, 그 배치를 모두 두 배로 해서 54를 만들어요.", "Halving every entry reduces the problem to 1–10, with maximum 27. Double that arrangement to attain 54.", "各数减半就回到1至10的情形，最大共同和为27。把对应排法全部加倍，得到54。"))),

    lesson(21, "counting", "count-games-from-total-points",
      tr("전체 점수에서 경기 수 구하기", "Recover the game count from total points", "由总分求比赛场数"),
      tr("승패가 난 경기와 비긴 경기에서 나눠 갖는 총점을 비교하세요.", "Compare the total points in a decisive game and in a draw.", "比较分出胜负与打平时双方的合计得分。"), [
      step(tr("경기당 총점은 일정해요", "The total per game is fixed", "每场比赛的总分不变"),
        tr("승패가 나면 3점과 −1점, 비기면 1점과 1점으로 합은 언제나 2점이에요. 전체 90점은 45경기에서 나온 점수예요.", "A win and loss give 3 and −1, while a draw gives 1 and 1. Either way the total is 2 per game, so 90 points came from 45 games.", "胜负双方得3分和−1分，平局双方各得1分。每场合计都是2分，所以90分来自45场。"),
        [91,300,663,361], [line(251,346,437,346),line(501,347,649,347)], ["3 − 1 = 1 + 1 = 2", "90 ÷ 2 = 45"]),
      step(tr("누구와 누구의 경기인지 짝을 세어요", "Count one game per pair", "每两人恰好赛一场"),
        tr("n명이 서로 한 번씩 경기하면 각 사람마다 n−1번이지만 모든 경기를 두 번 세요. 10×9÷2＝45라 10명이에요.", "Each of n players meets n−1 others, counting each game twice. Since 10×9÷2＝45, there are 10 players.", "n人各与其他n−1人交手，这样每场被数两次。10×9÷2＝45，所以有10人。"),
        [91,415,550,444], [rect(251,421,295,436)], ["10 × 9 ÷ 2 = 45"])
      ], practice(
        tr("풀리그에서 두 사람이 한 번씩만 경기하고, 한 경기가 끝날 때마다 두 선수의 점수 합은 2점이에요. 전체가 132점일 때 참가자는 몇 명이에요?", "Every pair of players meets once. Each game awards two points in total. If the total is 132 points, how many players took part?", "每两名选手恰好赛一场，每场双方合计得2分。总分为132分，参赛者有多少人？"),12,
        tr("132÷2＝66경기예요. 12×11÷2＝66이므로 12명이에요.", "There are 132÷2＝66 games. Since 12×11÷2＝66, there are 12 players.", "共132÷2＝66场。12×11÷2＝66，所以有12人。"))),

    lesson(22, "geometry", "perimeter-from-tangent-circle-radii",
      tr("접하는 원의 중심을 이은 다각형", "Find the perimeter through tangent-circle centres", "求连接相切圆圆心的多边形周长"),
      tr("작은 두 원이 닿는 점을 지나 두 원의 중심을 이어요.", "Join the two centres through the point of tangency.", "把两个相切小圆的圆心连起来，连线经过切点。"), [
      step(tr("변 하나의 길이가 두 반지름의 합이에요", "Each side is the sum of two radii", "每条边长等于两个半径之和"),
        tr("작은 원 둘이 서로 접하면 중심 사이 거리는 두 반지름의 합이에요. 다각형을 한 바퀴 돌면 작은 원 하나의 반지름을 앞뒤 변에서 한 번씩 세어요.", "When two small circles touch externally, their centres are a sum of radii apart. Each radius occurs in two sides as you go around the polygon.", "相邻小圆外切，圆心距等于它们的半径之和。沿多边形走一圈，每个半径在相邻两边各出现一次。"),
        [543,457,678,594], [line(578,493,597,478),line(597,478,612,476),line(571,536,615,558)], ["P = 2(r₁ + … + r₉)"]),
      step(tr("큰 원의 반지름에서 작은 반지름을 빼요", "Use internal tangency to find the radius sum", "利用内切关系求半径总和"),
        tr("큰 원의 중심에서 작은 원까지의 중심 거리는 10에서 작은 반지름을 뺀 값이에요. 아홉 거리를 더한 d는 90에서 작은 반지름의 합을 뺀 값이라, 둘레는 2(90−d)예요.", "Each small centre is its radius less than 10 away from the large centre. The nine distances total d, so the small radii sum to 90−d and the perimeter is 2(90−d).", "每个小圆的圆心距大圆圆心10减去小圆半径。九个距离的和是d，所以小圆半径总和为90−d，周长为2(90−d)。"),
        [543,457,678,594], [line(610,526,610,478),line(610,526,615,558)], ["P = 2(90 − d) = 180 − 2d"])
      ], practice(
        tr("반지름 12인 큰 원 안에 작은 원 일곱 개가 둘레를 따라 서로 이웃한 두 원과 접하고 큰 원에도 접해요. 큰 원의 중심에서 일곱 원의 중심까지 거리의 합이 60이면, 작은 원들의 중심을 이은 다각형의 둘레는 얼마예요?", "Seven small circles form a ring inside a circle of radius 12. Each small circle touches both neighbours and the large circle. The seven centre distances from the large centre sum to 60. Find the perimeter through the small centres.", "半径12的大圆内有七个小圆围成一圈。每个小圆与相邻两圆及大圆相切。七个小圆圆心到大圆圆心的距离之和为60。求依次连接小圆圆心所得多边形的周长。"),48,
        tr("작은 반지름의 합은 7×12−60＝24예요. 한 반지름이 두 변에 들어가 둘레는 48이에요.", "The small radii sum to 7×12−60＝24. Each radius contributes twice, so the perimeter is 48.", "小圆半径总和为7×12−60＝24。每个半径计两次，故周长为48。"))),

    lesson(23, "algebra", "factor-and-bound-an-exponential-equation",
      tr("약수 조건으로 지수식의 해 좁히기", "Use divisibility to solve an exponential equation", "利用整除条件求指数方程的解"),
      tr("양의 지수일 때 왼쪽의 두 항에 공통으로 들어가는 인수를 찾아요.", "Find the common factor of the two terms for a positive exponent.", "当指数为正时，找出左边两项的公因数。"), [
      step(tr("a가 가져야 할 약수 조건을 찾아요", "Find the divisibility constraint on a", "确定a必须满足的整除条件"),
        tr("a가 0이나 1이거나 b가 0이나 1이면 왼쪽은 2026이 될 수 없어요. 남은 경우 a는 왼쪽의 공통 인수라 2026의 약수예요. 2026＝2×1013이므로 a는 2, 1013, 2026 중 하나예요.", "Values a or b of 0 or 1 cannot give 2026. Otherwise a divides the left side and thus 2026. As 2026＝2×1013, with 1013 prime, a is 2, 1013 or 2026.", "a或b取0或1都不能得到2026。其他情况下a是左边两项的公因数，所以整除2026。因2026＝2×1013且1013是素数，a只能是2、1013或2026。"),
        [91,652,653,697], [line(385,673,500,673)], ["2026 = 2 × 1013"]),
      step(tr("큰 약수를 제외하고 b를 찾아요", "Rule out large divisors and find b", "排除较大的因数，再确定b"),
        tr("a가 1013 이상이면 b＝2부터 값이 2026을 넘어 계속 커져요. a＝2에서 2의 11제곱 2048에서 22를 빼면 2026이에요. b가 2 이상이면 값이 계속 커져 이 해만 맞아요.", "For a at least 1013 the expression is already above 2026 at b＝2 and increases thereafter. For a＝2, the eleventh power gives 2048−22＝2026. The values increase for b≥2, so this is the only solution.", "a不小于1013时，b＝2已经超过2026，之后还会增大。a＝2时，取b＝11，有2048−22＝2026。b不小于2时左边递增，所以解唯一。"),
        [91,703,527,730], [rect(166,706,207,724)], ["2048 − 2 × 11 = 2026", "2 + 11 = 13"])
      ], practice(
        tr("음이 아닌 정수 a, b에 대해 a의 b제곱에서 ab를 빼면 114예요. a+b를 구하세요.", "For non-negative integers a and b, a to the power b minus ab is 114. Find a+b.", "非负整数a、b满足a的b次方减去ab等于114。求a+b。"),9,
        tr("a는 114의 약수이고 a,b는 둘 다 2 이상이에요. 19 이상이면 b＝2부터 커서, 2·3·6만 남아요. a＝3은 b가 4에서 5로 갈 때, a＝6은 2에서 3으로 갈 때 114를 건너뛰어요. a＝2, b＝7이면 128−14＝114예요.", "a divides 114. With both variables at least 2, a≥19 is too large, leaving 2, 3 or 6. Values for 3 and 6 jump over 114. For a＝2 and b＝7, we get 128−14＝114.", "a整除114，且a、b均至少为2。a不小于19时太大，只剩2、3、6。取3或6时左边递增而跳过114。a＝2、b＝7时，128−14＝114。"))),

    lesson(24, "geometry", "superpose-two-periodic-wheel-tracks",
      tr("바퀴가 한 바퀴 돌 때마다 생기는 자국", "Track each wheel’s repeated marks", "追踪两个车轮周期性留下的印迹"),
      tr("젖은 부분은 바퀴가 한 바퀴 돌 때마다 다시 땅에 닿아요.", "A wet patch touches the road again after a full turn.", "湿的那段轮胎每转完整一圈就会再次触地。"), [
      step(tr("두 바퀴에 서로 다른 간격이 있어요", "Look for two different regular spacings", "找出两种不同的等间隔"),
        tr("웅덩이에서 앞으로 나아가면 작은 바퀴의 자국은 짧은 간격으로, 큰 바퀴의 자국은 긴 간격으로 찍혀요. 두 자국이 만나면 한 줄처럼 보일 수 있어요.", "Once the bike leaves the puddle, the small wheel makes marks at short intervals and the large wheel at longer intervals. Marks that meet can look like one long line.", "车驶离水坑后，小轮留印的间隔较短，大轮的间隔较长。两段印迹相接时，看起来可能是一条长线。"),
        [535,731,676,835], [rect(539,784,573,816),rect(558,738,642,817),line(638,826,669,826)]),
      step(tr("E에서 3칸과 7칸의 규칙을 찾아요", "Check the three- and seven-unit periods in E", "检查E中的3格和7格周期"),
        tr("한 자국 길이를 한 칸으로 보면 작은 바퀴 자국은 3,6,9,…, 큰 바퀴 자국은 7,14,21에 시작해요. 6과 7, 14와 15의 자국은 이어지고 21에서는 겹쳐 E가 돼요.", "Using one mark as a unit, the small wheel prints at 3, 6, 9, … and the large wheel at 7, 14 and 21. Marks 6 and 7 join, as do 14 and 15. At 21 they overlap, giving E.", "用一段印迹作一格，小轮在3、6、9……开始留印，大轮在7、14、21开始。6与7、14与15相接，两轮在21重合，得到E。"),
        [100,910,544,935], [line(183,914,527,914),rect(236,915,273,928),rect(380,915,417,928)], [], [[184,933,"3"],[237,933,"6"],[255,933,"7"],[381,933,"14"],[398,933,"15"],[506,933,"21"]])
      ], practice(
        tr("웅덩이를 지난 두 바퀴가 각각 4 m, 6 m 간격으로 자국을 남겨요. 두 바퀴 모두 웅덩이 바로 뒤에서 거리를 재요. 출발점을 빼고 24 m 지점까지 자국이 시작하는 곳은 모두 몇 곳이에요?", "Two wheels leave marks every 4 m and 6 m after the same puddle. Exclude the starting point. How many distinct marks start within the first 24 m, inclusive?", "经过同一水坑后，两轮分别每隔4米和6米留下印迹。不算起点，从水坑后到24米处共有多少个不同的印迹起点？"),8,
        tr("자국은 4, 6, 8, 12, 16, 18, 20, 24 m에서 시작해요. 12와 24에서 겹친 자국은 한 번씩 세어요.", "The starts are 4, 6, 8, 12, 16, 18, 20 and 24 m. Count the overlaps at 12 and 24 once each.", "起点为4、6、8、12、16、18、20、24米。12和24的重合位置各算一次。"))),

    lesson(25, "geometry", "equal-area-from-horizontal-hexagon-translation",
      tr("정육각형을 평행이동해 만든 넓이", "Relate a hexagon shift to equal areas", "用正六边形的平移量表示面积"),
      tr("각 높이에서 두 육각형 사이에 남은 가로 폭을 비교해요.", "Look at the uncovered horizontal width at a given height.", "比较同一高度上两图未重叠部分的水平宽度。"), [
      step(tr("겹친 넓이는 한 육각형의 반이에요", "The overlap is half of one hexagon", "重叠面积是一个六边形的一半"),
        tr("세 넓이가 서로 같고 한 육각형은 겹친 부분과 자기 쪽의 흰 부분으로 이루어져요. 따라서 흰 부분도 한 육각형의 반이에요.", "The three regions have equal area. One hexagon contains the overlap and its own uncovered region, so either region is half a hexagon.", "三个区域面积相等。一个六边形包含重叠区域和自己一侧的未重叠区域，因此每部分是半个六边形。"),
        [537,153,670,258], [line(545,209,570,209),line(570,209,634,209),line(635,209,661,209)]),
      step(tr("일정한 폭의 띠로 바꾸어 계산해요", "Turn the uncovered region into a uniform strip", "把未重叠部分换算成等宽条带"),
        tr("가로 단면은 모두 60 이상이라 60 이내로 옮기는 동안 빠진 폭은 이동 거리 t와 같아요. 흰 부분의 넓이는 90h이고 높이는 2h이므로 t＝45예요. 60 이상 옮기면 빠지는 넓이는 더 커요.", "Every horizontal section is at least 60 wide. A shift up to 60 therefore leaves width t uncovered throughout the height. The half-hexagon area is 90h and its height is 2h, so t＝45. A shift of 60 or more exposes more area.", "每条水平截线长至少60。平移不超过60时，未重叠部分处处宽t。半个六边形面积为90h，高为2h，所以t＝45。平移60或更多，未重叠的面积会更大。"),
        [537,153,670,258], [line(566,169,593,169),line(545,209,570,209),line(566,249,593,249)], ["6 × (60 × h ÷ 2) ÷ 2 = 90h", "90h ÷ (2h) = 45"])
      ], practice(
        tr("한 변이 80인 정육각형을 가로로 한 변보다 짧게 평행이동했어요. 겹친 부분과 양쪽의 겹치지 않은 부분의 넓이가 모두 같다면 이동 거리는 얼마예요?", "Translate a regular hexagon of side 80 horizontally by less than one side. The overlap and the two uncovered regions have equal area. How far does it move?", "将边长80的正六边形水平平移，距离小于一条边。重叠区与左右两个未重叠区面积都相同。平移距离是多少？"),60,
        tr("한 육각형의 반 넓이는 120h이고 높이는 2h예요. 높이마다 남은 가로 폭은 이동 거리라 120h÷2h＝60이에요.", "Half the hexagon has area 120h and its height is 2h. Its uncovered width is constant, so the shift is 120h÷2h＝60.", "半个六边形面积是120h，高是2h。每条水平截线上留下的宽就是平移距离，因此为120h÷2h＝60。"))),

    lesson(26, "number", "minimise-lengths-that-cannot-form-a-triangle",
      tr("삼각형이 생기지 않는 막대 길이", "Minimise stick lengths that avoid triangles", "求不能拼成三角形的最小棒长"),
      tr("막대를 짧은 것부터 놓고, 새 막대 앞의 가장 긴 둘을 비교하세요.", "Order the sticks and compare each new one with the previous two.", "把木棒从短到长排列，每加一根就与前两根中最长的两根比较。"), [
      step(tr("바로 앞의 두 막대가 가장 어려운 조건이에요", "The previous two give the strongest condition", "紧邻前面的两根给出最强条件"),
        tr("세 막대를 짧은 순서로 놓으면 짧은 두 길이의 합이 가장 긴 길이 이하여야 삼각형이 생기지 않아요. 새 막대의 앞에 있는 두 최장 막대만 확인하면 돼요.", "For a sorted triple to fail to form a triangle, the shorter two must sum to at most the longest. For each new stick, checking the two longest earlier sticks covers every pair.", "三棒从短到长时，前两根之和不超过最长一根才不能成三角形。加入新棒时，检查前面最长的两根就能涵盖所有较短搭配。"),
        [84,344,669,389], [line(108,361,349,361),line(383,362,657,362)], ["a + b ≤ c"]),
      step(tr("가장 작은 길이부터 합을 이어가요", "Grow from the smallest possible pair", "从最小的两根开始逐项相加"),
        tr("1과 2에서 시작해 이전 두 길이의 합으로 다음 길이를 잡으면 1, 2, 3, 5, 8, 13, 21, 34예요. 어떤 다른 배열도 처음부터 이보다 짧은 길이를 둘 수 없어요.", "Starting with 1 and 2 and taking each next length as the previous sum gives 1, 2, 3, 5, 8, 13, 21, 34. Every valid sorted list is at least as large at every step.", "从1和2开始，每次取前两根之和，得到1、2、3、5、8、13、21、34。任何符合条件的递增排列，每一步都不会更短。"),
        [84,445,441,469], [rect(252,448,290,467)], ["1, 2, 3, 5, 8, 13, 21, 34"])
      ], practice(
        tr("서로 다른 정수 길이의 막대 일곱 개에서 어떤 세 개도 삼각형을 이루지 못해요. 가장 짧은 두 막대가 2와 3이라면 일곱째 막대의 최소 길이는 얼마예요?", "Seven sticks have distinct integer lengths and no triple forms a triangle. If the shortest two are 2 and 3, what is the least possible length of the seventh stick?", "七根木棒长度为互不相同的整数，任取三根都不能组成三角形。最短两根长2和3，第七根最短可以是多长？"),34,
        tr("바로 앞 두 길이의 합을 쓰면 2, 3, 5, 8, 13, 21, 34예요. 일곱째에 처음으로 34가 나와요.", "Taking each next length as the previous two lengths’ sum gives 2, 3, 5, 8, 13, 21, 34. The seventh is 34.", "每次取前两项之和，得到2、3、5、8、13、21、34。第七根最短为34。"))),

    lesson(27, "geometry", "compare-triangle-areas-in-inclined-squares",
      tr("비스듬한 정사각형과 두 삼각형 넓이", "Compare two triangles across inclined squares", "比较两个斜放正方形中的三角形面积"),
      tr("정육각형의 변을 1로 두고 J와 P의 가로세로 거리를 찾아요.", "Set the hexagon side to 1 and find the offsets of J and P.", "把正六边形边长取为1，求J、P的水平与竖直位置。"), [
      step(tr("정사각형 BCIJ의 방향을 이용해요", "Use the direction of the inclined square", "利用倾斜正方形的方向"),
        tr("BJ는 왼쪽 위로 30° 기울어진 길이 1의 선분이에요. J에서 BG까지 가로 거리를 X라 하면 X는 √3의 절반이에요. 바닥 AB에서 J까지의 높이는 1/2이에요.", "BJ is a unit segment 30° above the horizontal to the left. Let X be the horizontal distance from J to BG. It is half of √3. J is 1/2 above AB.", "BJ向左上方与水平线成30°，长1。设J到BG的水平距离为X，则为√3的一半。J到AB的高为1/2。"),
        [548,481,672,599], [line(583,561,629,561),line(583,561,583,587),line(583,561,630,587)], ["BJ = 1", "X = cos 30°", "sin 30° = 1/2"]),
      step(tr("P까지의 이동으로 GP를 구해요", "Use the rise to P to find GP", "利用从J到P的升高量求GP"),
        tr("JP는 가로와 60°를 이뤄요. 세로 이동에 대한 가로 이동의 비는 1/2을 X로 나눈 값이에요. 세로로 1/2 올라가면 가로 이동과 X의 곱은 1/4이에요. X의 제곱이 3/4라 가로 이동은 X의 1/3, GP는 X의 2/3이에요.", "JP rises at 60°. Its run divided by its rise is half divided by X. The rise is 1/2, so the run times X is 1/4. Since X squared is 3/4, the run is one third of X. GP is two thirds of X.", "JP与水平线成60°。水平位移与升高之比为一半除以X。升高1/2，所以水平位移乘X等于1/4。X的平方为3/4，因此水平位移是X的1/3，GP是X的2/3。"),
        [548,481,672,599], [line(583,561,598,561),line(598,561,598,536),line(599,535,630,535)], ["X² = 3/4", "GP = X − 1/3 × X = 2/3 × X"]),
      step(tr("두 밑변과 높이의 곱을 비교해요", "Compare the base-height products", "比较两组底与高的乘积"),
        tr("△JGP는 GP가 밑변이고 높이가 1/2이에요. △BGJ는 BG가 밑변이고 높이가 X예요. 각각 1/2을 곱하므로 넓이의 비는 1:3이에요.", "For JGP the base GP has height 1/2. For BGJ the base BG is 1 and its height is X. Halving both base-height products gives a 1:3 area ratio.", "JGP以GP为底，高是1/2。BGJ以长1的BG为底，高是X。两组底乘高再各除以2，面积比为1:3。"),
        [548,481,672,599], [[[583,561],[630,536],[599,536],[583,561]],[[583,561],[630,536],[630,587],[583,561]]], ["2/3 × 1/2 = 1/3", "1/3 : 1 = 1 : 3"])
      ], practice(
        tr("같은 정육각형과 같은 위치의 두 정사각형에서 △BGJ의 넓이가 45예요. △JGP의 넓이는 얼마예요?", "In the same hexagon and square configuration, triangle BGJ has area 45. Find the area of JGP.", "在同一正六边形与两个正方形的构型中，三角形BGJ的面积为45。求三角形JGP的面积。"),15,
        tr("닮은 전체 그림에서 두 삼각형의 넓이 비는 그대로예요. JGP는 BGJ의 1/3이므로 15예요.", "Uniform scaling preserves the 1:3 area ratio. One third of 45 is 15.", "整体缩放不会改变1:3的面积比。45的1/3是15。"))),

    lesson(28, "geometry", "cancel-opposite-circle-regions-by-reflection",
      tr("대칭으로 원의 네 영역 넓이 비교하기", "Cancel regions by symmetry inside a circle", "利用对称比较圆被分成的四部分"),
      tr("주어진 현과 평행하며 원의 중심을 지나는 두 선을 그어 보세요.", "Draw the two parallel diameters through the centre.", "作分别平行于两条弦且过圆心的直径。"), [
      step(tr("대칭인 띠를 표시해요", "Mark the symmetric strips", "标出成对抵消的对称条带"),
        tr("주어진 두 현을 각각 중심 건너편으로 대칭이동해요. 두 쌍의 선 안쪽에 중심 직사각형이 생기고, 그 밖에서는 세로 띠 밖의 조각을 세로 지름으로, 세로 띠 안에서 가로 띠 밖인 조각을 가로 지름으로 접어 상쇄해요.", "Reflect each chord across the centre to make two strips. Their overlap is a central rectangle. Outside the vertical strip, reflect across the vertical diameter. Within that strip but outside the horizontal one, reflect across the horizontal diameter. Each pair cancels in the area difference.", "把两条弦分别关于圆心对称，形成两条带状区域。它们的交集是中央长方形。竖带外的部分关于竖直直径配对，竖带内但横带外的部分关于水平直径配对。每对在求面积差时抵消。"),
        [547,685,663,804], [line(591,691,591,794),line(619,692,619,794),line(555,723,656,723),line(557,763,655,763)]),
      step(tr("가운데 직사각형의 넓이를 구해요", "Find the area of the unpaired rectangle", "求无法抵消的中央长方形面积"),
        tr("남은 직사각형은 원래 현 두 개의 오른쪽 아래에 있어서 A+C 쪽에 들어가요. 각 현과 대칭인 선 사이 거리는 6 cm와 8 cm예요. 차이는 48 cm²예요.", "The unpaired rectangle lies in C, so it adds to A+C. Its sides are twice the two offsets, giving lengths 6 and 8 cm and area 48 cm².", "未抵消的长方形在C内，计入A+C。两边分别是两条弦到圆心距离的两倍，即6和8厘米，所以面积差为48平方厘米。"),
        [547,685,663,804], [rect(591,723,619,763)], ["(2 × 3) × (2 × 4) = 48"])
      ], practice(
        tr("반지름 15인 원을 서로 수직인 두 현이 가로질러요. 중심에서 두 현까지 거리는 5와 2예요. 마주 보는 두 영역씩 넓이를 더해 비교할 때 두 합의 차이는 얼마예요?", "Perpendicular chords cut a circle of radius 15. Their distances from the centre are 5 and 2. What is the difference between the two sums of opposite region areas?", "半径15的圆内有两条互相垂直的弦，它们到圆心的距离为5与2。分别把对角的两部分面积相加，两组和相差多少？"),40,
        tr("대칭 부분을 빼면 중심 직사각형이 남아요. 넓이는 (2×5)×(2×2)＝40이에요.", "After cancelling reflected regions, the central rectangle remains. Its area is (2×5)×(2×2)＝40.", "对称部分抵消后只剩中央长方形，面积为(2×5)×(2×2)＝40。"))),

    lesson(29, "number", "odd-turn-sums-with-a-partial-last-move",
      tr("홀수 차례의 합과 마지막 나머지", "Use odd-number sums and the last partial turn", "利用奇数和与最后一次的余量"),
      tr("카리스가 받는 홀수 차례만 먼저 살펴보세요.", "List only what Charis is due on the odd turns.", "只列出哈里斯在奇数轮应拿的数量。"), [
      step(tr("407개가 되는 차례를 찾아요", "Locate the turn reaching 407", "找出累计达到407的轮次"),
        tr("첫 사람은 1,3,5,…개씩 받아요. 처음 스무 홀수의 합은 20²＝400이고, 다음 차례는 41개예요. 407개가 되려면 그 차례에는 남은 일곱 개만 받아요.", "Charis takes the odd amounts 1, 3, 5, …. The first twenty sum to 20²＝400. The next full turn would take 41, so to reach 407 he takes only the seven remaining sweets.", "哈里斯各轮应拿1、3、5……颗。前二十个奇数的和是20²＝400。下一轮本应拿41颗，但要达到407，总共只拿了剩下的7颗。"),
        [84,113,661,183], [line(377,146,658,146),line(262,179,419,179)], ["1 + 3 + … + 39 = 400", "407 − 400 = 7"]),
      step(tr("상자에서 빠진 모든 차례를 더해요", "Include the turns taken by both people", "把两人之前拿出的量全部计入"),
        tr("마지막 일곱 개 전에는 1부터 40까지 모든 차례가 있었어요. 합 820에 일곱을 더하면 처음에는 827개예요.", "Before the final seven, all full turns of 1 through 40 had happened. Their sum is 820. Add seven to get 827.", "最后7颗之前，1到40的完整轮次都已发生。它们的和是820，再加7，共827颗。"),
        [86,277,447,303], [rect(168,279,207,298)], ["40 × 41 ÷ 2 + 7 = 827"])
      ], practice(
        tr("두 사람이 같은 규칙으로 1, 2, 3개씩 차례마다 하나씩 더 가져가고, 모자라면 남은 것을 모두 가져가요. 홀수 차례인 첫 사람이 총 229개를 가져갔다면 처음 몇 개가 있었나요?", "Two people take 1, 2, 3 and so on, one more on each turn. If there are too few, the player takes whatever remains. The first person, who takes the odd turns, gets 229 in total. How many were there to start?", "两人轮流拿1、2、3颗……每轮比上轮加一，若不够就拿完。拿奇数轮的第一人共得229颗。原来有多少颗？"),469,
        tr("첫 15개 홀수의 합 225에 더해 다음 차례에 네 개를 가져갔어요. 1부터 30까지의 합 465에 4를 더해 469예요.", "The first 15 odd turns total 225, followed by a partial turn of 4. The first 30 full turns take 465, so the initial total was 469.", "前15个奇数轮共225颗，下一个奇数轮只拿4颗。前30次完整轮次共465颗，加4得469颗。"))),

    lesson(30, "number", "cyclic-three-digit-sum-and-divisors",
      tr("원형 숫자열의 세 자리 수와 약수", "Use place value and divisors in a cyclic digit list", "用位值与因数分析循环数字串"),
      tr("숫자 하나가 백·십·일의 자리에 몇 번씩 들어가는지 확인하세요.", "Count how often each digit appears in each place.", "数一数每个数字在百位、十位、个位各出现几次。"), [
      step(tr("아홉 수의 합이 항상 같아요", "The nine numbers have a fixed total", "九个数的总和固定"),
        tr("한 칸씩 옮기며 세 자리 수를 만들면 각 숫자가 백·십·일의 자리에 한 번씩 나와요. 따라서 순서에 관계없이 모두 더하면 111×45＝4995예요.", "Sliding the three-digit window one place at a time puts each digit in the hundreds, tens and units once. The total is 111×45＝4995 in any order.", "三位窗口每次移动一格，每个数字在百位、十位、个位各出现一次。因此无论怎么排列，总和都是111×45＝4995。"),
        [548,309,690,452], [line(584,346,619,335),line(619,335,654,347),line(654,347,673,378)], ["(100 + 10 + 1) × 45 = 4995"]),
      step(tr("a가 될 수 있는 약수만 골라요", "Filter the divisors for eligible digits", "筛选符合数位条件的因数"),
        tr("나머지 합은 4995−a예요. a 자체는 a의 배수이므로, 4995−a가 a의 배수인지 알아보려면 4995가 a의 배수인지 확인하면 돼요. 4995의 세 자리 약수는 111, 135, 185, 333, 555, 999예요. 같은 숫자가 반복되는 수를 빼면 135와 185가 남아요. 어느 쪽도 세 숫자를 원에 이웃하게 놓아 만들 수 있어요.", "The remaining sum is 4995−a. It is divisible by a exactly when 4995 is. The three-digit divisors are 111, 135, 185, 333, 555 and 999. Removing the numbers with repeated digits leaves 135 and 185. Either can be made by placing its three digits next to each other around the circle.", "其余八数的和是4995−a。它能被a整除的条件与4995相同。4995的三位因数有111、135、185、333、555和999。去掉数字重复的数，只剩135和185。把相应的三个数字相邻排在圆上，就能得到其中任意一个。"),
        [92,508,470,535], [rect(165,512,201,530)], ["4995 = 3³ × 5 × 37", "135, 185"]),
      ], practice(
        tr("1부터 8까지를 원에 한 번씩 놓아요. 각 자리에서 시계 방향의 연속 세 숫자를 읽어 세 자리 수를 하나씩 만들어요. 그중 나머지 일곱 수 합의 약수가 될 수 있는 세 자리 수는 모두 몇 개예요?", "Place digits 1–8 once each around a circle. Read a three-digit number clockwise from each slot. How many different three-digit values could divide the sum of the other seven?", "把1至8各用一次绕圆排列。从每个位置顺时针读三位数。可能整除其余七个三位数之和的三位数有多少个？"),1,
        tr("전체 합은 111×36＝3996이고, 그 약수 중 1~8의 서로 다른 숫자로 만든 세 자리 수는 148뿐이에요.", "The total is 111×36＝3996. Its only three-digit divisor with distinct digits from 1–8 is 148.", "总和为111×36＝3996。它的三位因数中，由1至8互不相同的数字组成的只有148。")))
  ];
});
