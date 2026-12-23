(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2020Grade1112 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  const pageEnds = [1, 2, 3, 4, 6, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
  const answers = "DBBACEDDEDEBBBBABACBDEDDECAACC";
  const questionFrames = [
    [40, 155, 680, 466], [40, 155, 680, 685], [40, 155, 680, 624], [40, 155, 680, 702],
    [40, 155, 680, 574], [40, 618, 680, 893], [40, 155, 680, 489], [40, 533, 680, 855],
    [40, 155, 680, 504], [40, 530, 680, 780], [40, 155, 680, 924], [40, 155, 680, 608],
    [40, 155, 680, 699], [40, 155, 680, 481], [40, 155, 680, 609], [40, 155, 680, 704],
    [40, 155, 680, 703], [40, 155, 680, 459], [40, 155, 680, 750], [40, 155, 680, 778],
    [40, 155, 680, 705], [40, 155, 680, 742], [40, 155, 680, 702], [40, 155, 680, 521],
    [40, 155, 680, 613], [40, 155, 680, 526], [40, 155, 680, 618], [40, 155, 680, 517],
    [40, 155, 680, 750], [40, 155, 680, 875]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 4, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"number","group-products-into-factorials",tr("같은 묶음으로 나누어 곱의 끝 두 자리 구하기","Group common factors to find the last two digits","分组计算乘积的末两位"),tr("가운데 5의 양옆에는 1부터 4까지 같은 수가 있어요.","The same four factors appear on both sides of the middle 5.","中间的5两边各有相同的四个因数。"),[
      step(tr("1부터 4까지의 곱이 두 번 나와요","The product from 1 to 4 appears twice","1到4的积出现两次"),
        tr("앞쪽 네 수의 곱은 24, 뒤쪽 네 수도 순서만 달라 곱이 24예요. 가운데 5를 포함해 24×5×24를 계산해요.","The first four factors multiply to 24. The last four give the same product in reverse order. Including the middle 5 gives 24×5×24.","前四个因数的积是24，最后四个只把顺序倒过来，积也是24。再乘中间的因数5，得到24×5×24。"),[64,305,632,381],
        [line(117,361,208,361),line(245,361,333,361)],["1 × 2 × 3 × 4 = 24","24 × 5 × 24 = 2880"]),
      step(tr("끝 두 자리 숫자는 8과 0이에요","The last two digits are 8 and 0","末两位是8和0"),
        tr("2880의 십의 자리 숫자는 8, 일의 자리 숫자는 0이에요. 두 숫자의 합은 8이에요.","The tens digit of 2880 is 8 and its units digit is 0. Their sum is 8.","2880的十位数字是8，个位数字是0。两个数字的和是8。"),[75,397,609,460],
        [rect(386,404,448,449)],["8 + 0 = 8"])
    ],practice(tr("6×5×4의 끝 두 자리 숫자를 더하면 얼마인가요?","What is the sum of the last two digits of 6×5×4?","6×5×4的末两位数字之和是多少？"),2,tr("곱은 120이에요. 끝 두 자리의 합은 2＋0＝2예요.","The product is 120. Its last two digits add to 2＋0＝2.","乘积是120，末两位相加得2＋0＝2。"))),
    lesson(2,"geometry","separate-horizontal-and-vertical-path-lengths",tr("개미가 간 길을 가로와 세로로 나누기","Split the ant’s path into horizontal and vertical lengths","把蚂蚁的路程分成水平和竖直两部分"),tr("개미가 장애물 위에 있어도 가로 방향으로 간 거리를 모두 합하면 원래 길이와 같아요.","Even above the obstacles, the horizontal parts still cover the original distance.","蚂蚁在障碍物上方时，水平路程仍属于原路的一部分。"),[
      step(tr("가로로 움직인 거리는 모두 5 m예요","The horizontal parts cover 5 metres","水平路程共5米"),
        tr("가로로 간 부분을 높이와 상관없이 아래 직선에 내려서 보면 A에서 B까지를 빈틈없이 이어요. 가로 길이의 합은 5 m예요.","Project the horizontal parts down to the original line. Together they cover every part from A to B, so their total length is 5 metres.","把所有水平线段投影到原来的直线上，恰好覆盖A到B的整段。因此水平路程共5米。"),[226,273,449,373],
        [line(242,343,418,350)],["5 m"]),
      step(tr("오르내리는 길이 4 m를 더해요","Add 4 metres for the climbs and descents","再加上上下的4米"),
        tr("장애물 하나에서 1 m 오르고 1 m 내려와요. 두 장애물에서 모두 4 m이므로 전체 길이는 9 m예요.","Each obstacle adds a climb of 1 metre and a descent of 1 metre. The two obstacles add 4 metres, giving a total of 9.","每个障碍物都要上升1米、下降1米。两个共增加4米，总路程为9米。"),[220,266,415,373],
        [line(273,310,273,344),line(287,276,287,310),line(334,278,334,313),line(357,313,357,348)],["5 + 2 × (1 + 1) = 9"])
    ],practice(tr("가로로 12 m를 가면서 높이 2 m인 장애물 세 개를 각각 올라갔다 내려와요. 전체 길이는 몇 m인가요?","A path advances 12 metres horizontally and goes up and down over three obstacles, each 2 metres high. How long is the path in metres?","一路水平前进12米，途中要登上又走下三个高2米的障碍物。总路程是多少米？"),24,tr("장애물마다 오르내리는 길이가 4 m라서 전체는 12＋3×4＝24 m예요.","The climb and descent add 4 metres per obstacle: 12＋3×4＝24 metres.","每个障碍物上下共4米，总路程为12＋3×4＝24米。"))),
    lesson(3,"number","estimate-a-product-on-the-number-line",tr("수직선의 눈금으로 곱의 위치 어림하기","Estimate a product on a number line","在数轴上估计乘积的位置"),tr("1을 기준으로 a와 b가 얼마나 작은지 눈금에서 읽어 보세요.","Read how far a and b are below 1 on the number line.","从数轴上读出a和b比1小多少。"),[
      step(tr("a는 약 0.90, b는 약 0.95예요","Read a as about 0.90 and b as about 0.95","a约为0.90，b约为0.95"),
        tr("0.75에서 1까지는 0.25만큼이에요. 그 구간에 표시된 위치를 비교하면 a는 약 0.90, b는 약 0.95예요.","The interval from 0.75 to 1 is 0.25 wide. Comparing the marked positions in this interval gives about 0.90 for a and 0.95 for b.","0.75到1的间距是0.25。比较这段上的位置，a约为0.90，b约为0.95。"),[340,240,565,413],
        [rect(429,260,461,337),line(385,344,472,344)],["a ≈ 0.90","b ≈ 0.95"]),
      step(tr("곱은 약 0.855이므로 q에 가까워요","The product is about 0.855, near q","乘积约为0.855，最接近q"),
        tr("0.90×0.95＝0.855예요. 보기의 점 중 0.85 부근에 있는 q가 가장 가까워요.","Multiply 0.90 by 0.95 to get 0.855. The marked point q, around 0.85, is closest.","0.90×0.95＝0.855。各备选点中，约在0.85处的q最近。"),[340,244,565,420],
        [rect(411,344,429,408)],["0.90 × 0.95 = 0.855"])
    ],practice(tr("두 수가 약 0.8과 0.9예요. 그 어림값을 곱하면 얼마인가요?","Two numbers are about 0.8 and 0.9. What do you get by multiplying these estimates?","两个数约为0.8和0.9。把这两个近似值相乘，得到多少？"),0.72,tr("8×9＝72이고 곱의 소수 부분은 두 자리이므로 0.72예요.","Since 8×9＝72 and the factors have two decimal places in total, the product is 0.72.","8×9＝72，两个因数一共有两位小数，所以乘积是0.72。"))),
    lesson(4,"data","match-two-conditions-on-a-pie-chart",tr("원그래프에서 두 조건에 맞는 비율 짝짓기","Match two comparisons in a pie chart","在扇形统计图上按两个条件配对"),tr("두 배에 가까운 두 비율과 서로 비슷한 두 비율이 같은 부문을 쓰면 안 돼요.","The nearly doubled pair and the nearly equal pair must use different sectors.","接近两倍的一对和大小接近的一对必须使用不同的扇形。"),[
      step(tr("47%와 24%는 두 배에 가까워요","47% is close to twice 24%","47%接近24%的两倍"),
        tr("47%는 24%의 두 배와 가까워요. 가장 큰 비율인 47%를 다른 두 부문의 서로 비슷한 짝으로 쓸 수 없으니, 자전거와 대중교통은 47%와 24%예요.","47% is close to twice 24%. The largest sector, 47%, is far from every other value, so it cannot be in the similar-sized pair. It pairs with 24% as bike and public transport.","47%接近24%的两倍。最大的47%与其他比率相差较大，不能放入相近的一对。因此自行车和公共交通分别占47%与24%。"),[255,302,468,501],
        [rect(275,341,350,382),rect(341,423,411,462)],["2 × 24% = 48%"]),
      step(tr("11%와 12%를 짝지으면 6%가 남아요","Pair 11% with 12%, leaving 6%","11%和12%配对，剩下6%"),
        tr("남은 6%, 11%, 12% 중에서 11%와 12%가 가장 가까워요. 자동차와 도보에 이 둘을 배정하면 오토바이 비율은 6%예요.","Of 6%, 11% and 12%, the closest pair is 11% and 12%. Those represent car and walking, leaving 6% for moped.","在剩下的6%、11%、12%中，11%和12%最接近，对应乘汽车和步行这两种方式。骑轻便摩托车的占6%。"),[255,302,468,501],
        [rect(391,349,440,395),rect(284,419,335,465),rect(391,400,447,429)],["100% − (47% + 24% + 11% + 12%) = 6%"])
    ],practice(tr("원그래프에서 다섯 비율이 44%, 22%, 15%, 14%, 5%예요. 정확히 두 배인 두 비율을 짝짓고, 남은 것 중 가장 가까운 두 비율을 짝지으면 몇 퍼센트가 남나요?","A pie chart shows 44%, 22%, 15%, 14% and 5%. Pair the rates that differ by a factor of two, then the closest two remaining rates. What percentage is left?","扇形统计图显示44%、22%、15%、14%、5%。先把恰为两倍的两个比率配对，再把剩下最接近的两个比率配对。剩下百分之几？"),5,tr("44%와 22%, 15%와 14%를 짝지으면 5%가 남아요.","Pair 44% with 22% and 15% with 14%. This leaves 5%.","44%和22%配对，15%和14%配对，剩下5%。"))),
    lesson(5,"number","count-letter-digits-in-each-place-value",tr("세 자리 수를 자릿값별로 묶어 더하기","Group the sum by place value","按数位分组求和"),tr("백의 자리, 십의 자리, 일의 자리의 열을 각각 읽어 보세요.","Read down the hundreds, tens and ones columns separately.","分别从上往下看百位、十位和个位。"),[
      step(tr("세 열에 같은 다섯 숫자가 한 번씩 나와요","Each column contains the same five digits once","每一列都恰好含有相同的五个数字"),
        tr("백의 자리에는 A, B, C, D, E가 한 번씩 있어요. 십의 자리와 일의 자리도 순서만 다르므로 각 자리에서 숫자의 합은 같아요.","The hundreds column has A, B, C, D and E once each. The tens and ones columns have the same five digits in other orders, so the digit sum of each column is equal.","百位列含有一次A、B、C、D、E。十位和个位也各含这五个数字，只是顺序不同，所以每列的数字和相等。"),[253,240,380,404],
        [rect(300,254,320,368),rect(320,254,339,368),rect(339,254,360,368)],["A + B + C + D + E"]),
      step(tr("합계 2664는 같은 숫자 합의 111배예요","The total 2664 is 111 times the common sum","总和2664是每列数字和的111倍"),
        tr("각 열의 숫자 합을 S라 두면 백의 자리는 100S, 십의 자리는 10S, 일의 자리는 S를 더해요. 따라서 S는 2664를 111로 나눈 24예요.","Call the common digit sum S. The columns contribute 100S, 10S and S. Thus S is 2664 divided by 111, which is 24.","设每列的数字和为S。三个数位的贡献分别是100S、10S、S。所以S等于2664除以111，即24。"),[248,239,386,410],
        [rect(279,364,367,399)],["100S + 10S + S = 2664","2664 ÷ 111 = 24"])
    ],practice(tr("abc, bca, cab가 모두 세 자리 수이고 합이 1554예요. 세 숫자 a, b, c의 합은 얼마인가요?","The three-digit numbers abc, bca and cab sum to 1554. What is a+b+c?","三个三位数abc、bca、cab的和是1554。a＋b＋c是多少？"),14,tr("세 자리에 같은 세 숫자가 한 번씩 나와 합은 111배예요. 1554÷111＝14예요.","The three digits appear once at every place, so divide the total by 111 to get 14.","三个数字都在每个数位各出现一次，因此1554÷111＝14。"))),
    lesson(6,"algebra","factor-a-common-square-from-a-sum",tr("공통인 제곱 인수를 묶어 분수 계산하기","Factor out a common square to evaluate a fraction","提取公因数的平方后计算分数"),tr("2020과 3030을 각각 1010의 배수로 나타내세요.","Write 2020 and 3030 as multiples of 1010.","把2020与3030分别写成1010的倍数。"),[
      step(tr("분자에서 1010의 제곱을 묶어요","Factor 1010 squared out of the numerator","从分子提取1010的平方"),
        tr("2020은 1010의 2배이고 3030은 3배예요. 제곱한 뒤에는 각각 1010²의 4배와 9배가 돼요. 분자는 1010²을 14번 더한 것과 같아요.","2020 is twice 1010 and 3030 is three times 1010. Squaring gives four and nine copies of 1010 squared, and the numerator has 14 copies in total.","2020是1010的2倍，3030是3倍。平方后分别为1010平方的4倍、9倍。加起来，分子是1010平方的14倍。"),[229,708,429,782],
        [line(248,758,420,758)],["1² + 2² + 3² = 14","14 × 1010²"]),
      step(tr("분모가 1010의 두 배이므로 약분할 수 있어요","Cancel the factor of 1010 and divide by 2","约去一个1010，再除以2"),
        tr("분자의 1010 두 개 중 하나를 분모의 1010과 약분해요. 남은 계산은 14÷2×1010이므로 7070이에요.","Cancel one factor of 1010 from the numerator and denominator. The remaining calculation is 14÷2×1010, which is 7070.","分子和分母各约去一个1010。余下14÷2×1010，得7070。"),[229,708,429,782],
        [rect(318,754,365,782)],["14/2 × 1010 = 7070"])
    ],practice(tr("분자가 110²＋220²＋330²이고 분모가 220인 분수의 값은 얼마인가요?","What is the value of the fraction with numerator 110²+220²+330² and denominator 220?","分子是110²＋220²＋330²，分母是220，这个分数的值是多少？"),770,tr("분자에서 110²을 묶으면 14×110²이에요. 2×110으로 나누면 7×110＝770이에요.","The numerator is 14×110². Dividing by 2×110 gives 7×110＝770.","分子提取110²后得14×110²。除以2×110得7×110＝770。"))),
    lesson(7,"algebra","bound-the-middle-factor-by-a-square",tr("곱의 크기로 가운데 인수의 최댓값 구하기","Bound the middle factor using a square","用平方确定中间因数的最大值"),tr("a와 c를 각각 가능한 가장 작은 값으로 생각해 보세요.","For an upper bound on b, use the smallest allowed values of a and c.","要给b设定上界，先用a、c允许的最小值。"),[
      step(tr("a는 1 이상, c는 b 이상이에요","a is at least 1 and c is at least b","a至少为1，c至少为b"),
        tr("a를 1로, c를 b로 바꾸면 곱은 더 커지지 않아요. 그래서 b²은 1000000 이하이고 b는 1000 이하예요.","Replacing a by 1 and c by b cannot increase the product. This gives b²≤1000000, so b≤1000.","把a换成1、把c换成b，不会使乘积变大。因此b²≤1000000，b≤1000。"),[55,300,654,370],
        [line(139,330,603,330)],["b² ≤ abc = 1000000","b ≤ 1000"]),
      step(tr("1, 1000, 1000이면 상한에 도달해요","The values 1, 1000 and 1000 attain the bound","1、1000、1000能达到上界"),
        tr("세 수는 순서 조건을 만족하고 곱이 정확히 1000000이에요. 따라서 b의 최댓값은 1000이에요.","The three factors obey the order condition and multiply to exactly 1000000. Hence the maximum of b is 1000.","这三个因数符合大小顺序，乘积恰为1000000。故b的最大值为1000。"),[73,411,622,466],
        [rect(395,420,477,455)],["1 × 1000 × 1000 = 1000000"])
    ],practice(tr("양의 정수 a≤b≤c의 곱이 2025예요. b의 최댓값은 얼마인가요?","Positive integers a≤b≤c have product 2025. What is the largest possible b?","正整数a≤b≤c的乘积是2025。b的最大值是多少？"),45,tr("b²≤2025이므로 b≤45예요. 1×45×45＝2025라 45가 가능해요.","Since b²≤2025, b≤45. The factors 1, 45 and 45 attain 45.","由b²≤2025，得b≤45。取1、45、45可达到45。"))),
    lesson(8,"algebra","convert-animal-group-weights-to-unit-weight",tr("마릿수에 따른 무게를 한 마리의 무게로 바꾸기","Use group weights to find an individual weight","由一组动物的重量求一只的重量"),tr("개 한 마리의 무게부터 구하고 M마리의 무게로 바꾸세요.","First find the weight of one dog, then scale it to M dogs.","先求一只狗的重量，再换算成M只狗的重量。"),[
      step(tr("개 D마리의 무게 K를 D로 나눠요","Divide the weight K by D dogs","用总重量K除以狗的只数D"),
        tr("개 한 마리의 무게는 K를 D로 나눈 값이에요. 그 값에 M을 곱하면 개 M마리의 무게예요.","One dog weighs K divided by D. Multiply by M to get the weight of M dogs.","一只狗的重量等于K除以D。再乘M，得到M只狗的重量。"),[51,674,663,752],
        [line(83,713,628,713)],["(K ÷ D) × M"]),
      step(tr("같은 무게를 코끼리 E마리로 나눠요","Divide that same weight among E elephants","把相同的总重量分给E头大象"),
        tr("개 M마리와 코끼리 E마리의 무게가 같아요. K와 M을 곱한 뒤 D와 E를 곱한 수로 나누면 코끼리 한 마리의 무게예요.","The M dogs and E elephants have equal total weight. To find one elephant’s weight, divide the product KM by the product DE.","M只狗与E头大象的总重量相等。用K与M的乘积除以D与E的乘积，得到一头大象的重量。"),[74,786,628,861],
        [rect(397,795,479,844)],["w = (K × M) ÷ (D × E)"])
    ],practice(tr("개 4마리의 무게는 32 kg이고, 코끼리 3마리의 무게는 개 750마리의 무게와 같아요. 코끼리 한 마리는 몇 kg인가요?","Four dogs weigh 32 kg. Three elephants weigh as much as 750 dogs. How many kilograms does one elephant weigh?","4只狗重32千克。3头大象与750只狗一样重。一头大象重多少千克？"),2000,tr("개 한 마리가 8 kg이므로 750마리는 6000 kg이에요. 코끼리 한 마리는 6000÷3＝2000 kg이에요.","One dog weighs 8 kg, so 750 weigh 6000 kg. One elephant weighs 6000÷3＝2000 kg.","一只狗重8千克，750只重6000千克。一头大象重6000÷3＝2000千克。"))),
    lesson(9,"counting","condition-on-the-first-die-colour",tr("첫째 주사위의 색을 기준으로 확률 구하기","Find the probability after fixing the first die’s colour","按第一颗骰子的颜色求概率"),tr("첫째 주사위에서 무슨 색이 나오든, 둘째 주사위에 그 색의 면이 몇 개 있나요?","Whichever colour the first die shows, how many faces of the second die match it?","不论第一颗骰子出现什么颜色，第二颗骰子有几个面与它同色？"),[
      step(tr("둘째 주사위에서 맞는 면은 두 개예요","Exactly two faces of the second die match","第二颗骰子恰有两个面同色"),
        tr("첫째 주사위가 빨강이라면 둘째도 빨강이어야 해요. 둘째 주사위의 여섯 면 중 빨강이 두 면이에요. 파랑과 흰색도 각각 두 면이에요.","If the first die is red, the second must be red. Two of its six faces are red. Blue and white also have two faces each.","若第一颗骰子出现红色，第二颗也须为红色。第二颗的六个面中有两个红面。蓝色和白色也各有两个面。"),[54,277,648,376],
        [line(89,306,592,306),line(90,337,582,337)],["2/6"]),
      step(tr("어느 색으로 시작해도 확률은 3분의 1이에요","Every first colour gives the same chance of one third","无论先出现哪种颜色，概率都是三分之一"),
        tr("첫째 주사위의 색이 무엇이든 둘째가 같은 색일 확률은 6분의 2예요. 따라서 전체에서 두 색이 일치할 확률도 3분의 1이에요.","The match probability is two sixths for every first colour. The overall probability of a match is therefore one third.","不论第一颗出现哪种颜色，第二颗与它同色的概率都是六分之二，所以总概率也是三分之一。"),[66,394,623,461],
        [rect(501,405,571,455)],["2/6 = 1/3"])
    ],practice(tr("네 가지 색이 각각 두 면씩 있는 정팔면체 주사위 두 개를 굴려요. 같은 색이 나올 확률을 소수로 쓰세요.","Two fair eight-sided dice each have two faces of each of four colours. Write the probability of matching colours as a decimal.","两个公平的八面骰子都有四种颜色，每种颜色各占两个面。用小数表示两颗骰子颜色相同的概率。"),0.25,tr("첫째와 같은 색인 둘째의 면은 여덟 개 중 두 개이므로 0.25예요.","Two of the second die’s eight faces match the first die, so the probability is 0.25.","第二颗骰子的八个面中有两个同色，概率是0.25。"))),
    lesson(10,"number","test-divisibility-by-a-fixed-remainder",tr("항상 같은 나머지가 나오는 식 찾기","Find an expression with a fixed nonzero remainder","找出余数固定且不为零的式子"),tr("n에 어떤 정수를 넣어도 3의 배수가 되는 항을 골라 보세요.","Look for a term that is a multiple of 3 for every integer n.","找出无论n取哪个整数都一定是3的倍数的项。"),[
      step(tr("6n에서 1을 빼면 나머지는 2예요","Subtracting 1 from 6n leaves remainder 2","6n减1后，除以3的余数是2"),
        tr("6n은 언제나 3의 배수예요. 6n−1은 3의 배수에 2를 더한 꼴이므로 3으로 나누어떨어지지 않아요.","The term 6n is always divisible by 3. Write 6n−1 as a multiple of 3 plus 2, so it is never divisible by 3.","6n总能被3整除。6n−1可写成3的倍数加2，因此它一定不能被3整除。"),[68,697,601,769],
        [rect(397,709,485,753)],["6n − 1 = 3(2n − 1) + 2"]),
      step(tr("나머지 보기에는 3으로 나누어떨어지는 예가 있어요","Each other option can be divisible by 3","其余每个选项都有可被3整除的例子"),
        tr("A에는 n＝1, B와 C에는 n＝0, E에는 n＝2를 넣으면 모두 3의 배수가 돼요. D만 모든 정수에서 조건을 만족해요.","Use n＝1 in A, n＝0 in B and C, and n＝2 in E. Each gives a multiple of 3, leaving D.","A取n＝1，B、C取n＝0，E取n＝2，都能得到3的倍数。只有D对所有整数都满足题意。"),[68,695,622,772],
        [rect(79,710,160,754),rect(184,710,247,754),rect(289,710,372,754),rect(499,710,590,754)],["5 × 1 + 1 = 6","2³ − 2 = 6"])
    ],practice(tr("어떤 정수 n에 대해서도 8n＋3을 4로 나눈 나머지는 얼마인가요?","For any integer n, what is the remainder when 8n＋3 is divided by 4?","对任意整数n，8n＋3除以4的余数是多少？"),3,tr("8n이 4의 배수라 3이 그대로 나머지가 돼요.","The term 8n is a multiple of 4, leaving 3.","8n是4的倍数，因此余数是3。"))),
    lesson(11,"geometry","cancel-the-common-overlap-from-area-differences",tr("두 직사각형의 넓이 차에서 겹친 부분 없애기","Cancel the shared overlap from an area difference","在面积差中消去共同的重叠部分"),tr("두 직사각형의 원래 넓이에서 똑같이 빠진 부분이 어디인가요?","Which region is removed from both original rectangles?","原来的两个长方形都减去了哪一块？"),[
      step(tr("두 직사각형에서 같은 겹친 넓이를 빼요","Subtract the same overlap from both rectangles","两个长方形都减去同一块重叠面积"),
        tr("파란 직사각형 전체 넓이를 P, 빨간 직사각형 전체 넓이를 Q, 겹친 넓이를 W라고 하면 색이 남은 넓이는 P−W와 Q−W예요.","Let P and Q be the full blue and red areas, and let W be the overlap. The coloured parts have areas P−W and Q−W.","设蓝、红长方形的总面积为P、Q，重叠面积为W。两块不重叠的部分面积分别为P−W、Q−W。"),[67,273,640,382],
        [rect(132,303,169,323),[[296,303],[306,312],[321,334],[322,300],[296,303]],[[444,337],[465,318],[473,319],[474,349],[444,337]]],["B = P − W","R = Q − W"]),
      step(tr("넓이 차에는 겹친 넓이가 남지 않아요","The overlap cancels in the difference","相减时重叠面积抵消"),
        tr("두 식을 빼면 W가 없어져요. 직사각형 자체의 넓이는 회전하거나 옮겨도 일정하므로 네 경우 모두 차가 같아요.","Subtract the two expressions to cancel W. Moving or rotating a rectangle preserves its area, so the difference is the same in all four cases.","两式相减，W抵消。平移或旋转不会改变长方形本身的面积，所以四种情况的面积差都相同。"),[65,270,640,382],
        [rect(76,283,182,362),rect(224,283,343,362),rect(385,283,493,362),rect(500,273,628,362)],["B − R = (P − W) − (Q − W) = P − Q"])
    ],practice(tr("넓이가 30 cm²와 18 cm²인 두 도형이 겹쳐요. 넓은 도형에서 겹치지 않은 부분은 작은 도형에서 겹치지 않은 부분보다 몇 cm² 넓나요?","Two shapes of area 30 cm² and 18 cm² overlap. How much larger in square centimetres is the larger shape’s nonoverlapping part?","面积为30平方厘米和18平方厘米的两个图形重叠。大图形未重叠的部分比小图形未重叠的部分大多少平方厘米？"),12,tr("두 도형에서 같은 겹친 넓이를 빼므로 차는 30−18＝12예요.","The same overlap is removed from both areas, so the difference is 30−18＝12.","两块都减去共同的重叠面积，因此差是30−18＝12。"))),
    lesson(12,"counting","use-flip-parity-and-construct-three-moves",tr("동전 뒤집기 횟수의 홀짝성과 실제 방법 찾기","Use parity and a construction for coin flips","用奇偶性和具体操作求翻硬币的次数"),tr("전부 뒷면이 되려면 각 동전은 홀수 번 뒤집어야 해요.","Every coin must be flipped an odd number of times to finish tails up.","要让每枚硬币都反面朝上，每枚必须翻奇数次。"),[
      step(tr("한 번도 두 번도 조건을 만족하지 못해요","One move and two moves both fail","一步和两步都不够"),
        tr("한 번에는 동전 세 개만 뒤집을 수 있어요. 두 번이면 뒤집은 횟수의 합이 6이에요. 동전 다섯 개를 각각 홀수 번 뒤집었다면 그 합은 홀수여야 해요.","One move flips only three coins. Two moves give six flips in total. Five odd flip counts would have an odd sum, so two moves cannot work.","一步只翻三枚。两步共翻六次，而五个奇数的和一定是奇数，所以两步不行。"),[54,282,646,426],
        [line(94,338,593,338),line(91,390,602,390)],["2 × 3 = 6"]),
      step(tr("두 동전을 고정하고 나머지를 한 번씩 뒤집어요","Flip two fixed coins and one different coin each time","每步翻固定的两枚，再轮流翻其余一枚"),
        tr("동전에 1부터 5까지 번호를 붙여요. 매번 1, 2번과 함께 3, 4, 5번 중 하나를 뒤집으면 처음 두 동전은 세 번, 나머지는 한 번씩 뒤집혀요. 세 번이면 충분해요.","Number the coins 1 to 5. Flip 1 and 2 on every move, with 3, then 4, then 5. The first two flip three times and each other coin flips once, so three moves suffice.","把硬币编号1到5。每步都翻1、2，再依次搭配3、4、5。前两枚各翻三次，其余各一次，三步就够了。"),[68,464,597,583],
        [rect(190,480,240,521)],["(1, 2, 3)","(1, 2, 4)","(1, 2, 5)"])
    ],practice(tr("동전 일곱 개를 모두 앞면에서 뒷면으로 바꾸려 해요. 한 번에 서로 다른 세 개씩 뒤집을 때 필요한 최소 횟수는 얼마인가요?","Seven coins start heads up. Each move flips three distinct coins. What is the minimum number of moves to turn them all tails up?","七枚硬币都正面朝上。每步翻三枚不同的硬币。最少几步能让它们都反面朝上？"),3,tr("두 번으로는 최대 여섯 개만 뒤집어요. 1·2·3, 1·4·5, 1·6·7을 뒤집으면 1번은 세 번, 나머지는 한 번씩 뒤집혀요.","Two moves can reach at most six coins. Flip 1·2·3, 1·4·5 and 1·6·7. Coin 1 flips three times and the others once each.","两步最多翻到六枚。依次翻1、2、3，1、4、5，1、6、7。1翻三次，其余各翻一次。"))),
    lesson(13,"geometry","subtract-three-contact-pairs-from-a-joined-solid",tr("붙인 상자의 겉넓이에서 맞닿는 면 빼기","Subtract paired contact areas from joined boxes","计算粘合盒子的表面积时扣除接触面"),tr("붙이기 전에는 칠하지만 붙인 뒤에는 바깥에서 보이지 않는 면을 찾아요.","Look for faces that were exposed before the boxes were glued.","找出粘合前露在外面、粘合后藏在内部的面。"),[
      step(tr("서로 다른 크기의 접촉면이 한 쌍씩 생겨요","The joints hide one pair of each face size","三处粘合各藏起一对不同大小的面"),
        tr("왼쪽에서 붙는 작은 면, 위아래로 포개는 넓은 면, 옆에서 길게 맞닿는 면을 하나씩 찾아요. 붙는 곳마다 양쪽 면이 함께 가려져요.","Find the small end at the left joint, the broad face between stacked boxes, and the long side at the other joint. Each joint hides two equal faces.","找出左边接合处的短端面、上下叠合处的较宽面和侧边接合处的长侧面。每处都藏起两个同样大的面。"),[204,276,499,449],
        [line(330,344,330,370),line(373,350,439,378),line(442,369,481,355)],["2A + 2B + 2C"]),
      step(tr("가려진 여섯 면은 상자 한 개의 겉넓이와 같아요","The six hidden faces equal one box’s surface area","六个隐藏面的总面积等于一个盒子的表面积"),
        tr("한 상자에도 각각 같은 크기의 면이 두 개씩 있어요. 따로 칠하면 4 L가 들고, 붙인 뒤에는 상자 한 개 분인 1 L를 빼서 3 L가 들어요.","One box also has two faces of each size. Four separate boxes need 4 litres. Subtract one box’s worth for the hidden faces, leaving 3 litres.","一个盒子的三种面也各有两个。四个盒子分开刷要4升，扣去相当于一个盒子的隐藏面，只需3升。"),[74,633,621,696],
        [rect(185,639,241,692)],["4 − 1 = 3"])
    ],practice(tr("모서리 길이 2 cm인 정육면체 세 개를 한 줄로 한 면씩 완전히 붙여요. 바깥 겉넓이는 몇 cm²인가요?","Three cubes of edge length 2 cm are joined face to face in a straight row. What is their outer surface area in square centimetres?","把三个棱长为2厘米的正方体排成一行，相邻两个用整个面贴合。外表面积是多少平方厘米？"),56,tr("따로 보면 72 cm²이고 두 접합부에서 면 네 개, 모두 16 cm²가 가려져서 56 cm²예요.","The separate cubes total 72 cm². Two joins hide four faces, or 16 cm², leaving 56 cm².","分开时共72平方厘米。两个接合处共藏起四个面，即16平方厘米，剩56平方厘米。"))),
    lesson(14,"number","use-the-parity-of-squared-differences",tr("차의 제곱을 더한 식의 홀짝성 알아보기","Find the parity of a sum of squared differences","判断几个差的平方和的奇偶性"),tr("정수와 그 제곱을 2로 나누면 나머지가 같은지 생각해 보세요.","Compare an integer and its square modulo 2.","想一想一个整数与它的平方除以2的余数是否相同。"),[
      step(tr("정수와 그 제곱의 홀짝성은 같아요","An integer and its square have the same parity","整数与它的平方奇偶性相同"),
        tr("짝수를 제곱하면 짝수이고 홀수를 제곱하면 홀수예요. 따라서 제곱 세 개의 합이 짝수인지 보려면 제곱하기 전 세 수를 더해도 돼요.","An even square is even and an odd square is odd. To determine the parity of the sum of squares, add the original differences.","偶数的平方是偶数，奇数的平方是奇数。要判断三个平方的和是奇是偶，可以先把平方前的三个差相加。"),[68,307,642,395],
        [line(101,367,314,367)],["(a − b) + (b − c) + (c − a)"]),
      step(tr("세 차를 더하면 0이라 제곱의 합은 짝수예요","The differences sum to zero, so the squares sum to an even number","三个差的和为0，因此平方和是偶数"),
        tr("a, b, c가 각각 한 번 더해지고 한 번 빠져서 세 차의 합은 0이에요. 따라서 제곱의 합도 짝수예요. 보기 중 홀수인 1은 나올 수 없어요.","Each variable is added and subtracted once, so the differences sum to zero. The square sum is even and cannot be the odd option 1.","每个字母各加一次、减一次，差的和为0。因此平方和为偶数，不可能等于选项中的奇数1。"),[70,409,609,465],
        [rect(184,420,238,455)],["(a − b) + (b − c) + (c − a) = 0"])
    ],practice(tr("a＝8, b＝3, c＝3일 때 세 차 a−b, b−c, c−a를 각각 제곱해 더하면 얼마인가요?","For a＝8, b＝3 and c＝3, what is the sum of the squares of a−b, b−c and c−a?","a＝8、b＝3、c＝3时，把a−b、b−c、c−a分别平方再相加，得到多少？"),50,tr("세 차는 5, 0, −5라서 제곱의 합은 25＋0＋25＝50이에요.","The differences are 5, 0 and −5. Their squares add to 25＋0＋25＝50.","三个差是5、0、−5，平方和为25＋0＋25＝50。"))),
    lesson(15,"number","bound-the-square-using-powers-of-ten",tr("10의 거듭제곱을 이용해 제곱수의 자릿수 정하기","Use powers of ten to count digits of a square","用10的幂判断平方数的位数"),tr("100자리 수의 맨 앞 숫자가 2라면 어떤 두 수 사이에 있나요?","What powers-of-ten bounds fit a 100-digit number starting with 2?","一个首位为2的100位数在哪两个以10的幂表示的数之间？"),[
      step(tr("100자리 수를 두 배수 사이에 놓아요","Bound the 100-digit integer above and below","给这个100位数找出上下界"),
        tr("첫째 자리가 2인 100자리 수는 2×10⁹⁹ 이상이고 3×10⁹⁹ 미만이에요. 둘째 자리까지 알면 범위를 좁힐 수 있지만 자릿수를 구하기에는 이 범위로 충분해요.","A 100-digit integer starting with 2 lies from 2×10⁹⁹ up to, but below, 3×10⁹⁹. These bounds suffice to count the digits of its square.","首位为2的100位数至少为2×10⁹⁹，并小于3×10⁹⁹。用这两个界已经可以判断平方的位数。"),[239,234,486,374],
        [rect(284,276,375,337)],["2 × 10⁹⁹ ≤ N < 3 × 10⁹⁹"]),
      step(tr("제곱하면 10의 198제곱 이상, 199제곱 미만이에요","The square lies from 10 to the 198th power up to 10 to the 199th","平方在10的198次方与199次方之间"),
        tr("양끝을 제곱하면 4×10¹⁹⁸ 이상 9×10¹⁹⁸ 미만이에요. 10¹⁹⁸ 이상 10¹⁹⁹ 미만인 정수는 모두 199자리예요.","Squaring the bounds puts the square between 4×10¹⁹⁸ and 9×10¹⁹⁸. Every integer from 10¹⁹⁸ up to, but below, 10¹⁹⁹ has 199 digits.","平方后至少为4×10¹⁹⁸，并小于9×10¹⁹⁸。不小于10¹⁹⁸且小于10¹⁹⁹的整数都是199位数。"),[74,464,574,518],
        [rect(185,475,254,514)],["4 × 10¹⁹⁸ ≤ N² < 9 × 10¹⁹⁸"])
    ],practice(tr("첫째 자리가 2인 다섯 자리 정수를 제곱하면 몇 자리인가요?","How many digits does the square of a five-digit integer beginning with 2 have?","首位为2的一个五位整数的平方有几位？"),9,tr("20000 이상 30000 미만인 수의 제곱은 4억 이상 9억 미만이므로 9자리예요.","Squaring a number from 20000 up to, but below, 30000 gives a value from 400 million up to, but below, 900 million. That is nine digits.","从20000到不足30000的数平方后，不小于4亿且小于9亿，因此是九位数。"))),
    lesson(16,"number","shift-an-equal-sum-window-around-a-circle",tr("같은 합을 갖는 이웃한 구간으로 고리의 수 구하기","Compare equal sums in consecutive windows around a wheel","比较环上相邻窗口的相等和"),tr("회색 일곱 칸을 한 칸 옮기면 어떤 수 하나가 빠지고 어떤 수 하나가 들어오나요?","Move the grey block of seven positions one place. Which value leaves and which enters?","把灰色的连续七格挪一格，哪个数退出，哪个数进入？"),[
      step(tr("일곱 칸 떨어진 두 수가 같아요","Values seven positions apart are equal","相隔七格的两个数相等"),
        tr("연속한 일곱 칸의 합과 한 칸 옮긴 합을 비교해요. 겹친 여섯 칸을 빼면 처음 빠진 수와 끝에 들어온 수가 같아요.","Compare a block of seven with the next block. Cancel the six shared entries. The value that leaves equals the value that enters.","将一组连续七格与挪一格后的七格比较。去掉共同的六格，退出的数等于进入的数。"),[265,288,445,477],
        [rect(270,362,293,395),rect(412,381,437,410),[[283,383],[298,437],[335,463],[371,463],[402,441],[423,411],[423,393]]],["a₁ = a₈"]),
      step(tr("일곱 칸씩 이동하면 15칸을 모두 지나가요","Moving seven places visits all 15 positions","每次跳七格会走遍15个位置"),
        tr("7과 15의 최대공약수는 1이라 일곱 칸씩 이동하면 모든 칸을 만나요. 모두 10이므로 합은 150이에요. 보기의 네 수 가운데 가능한 값은 없어요.","Since 7 and 15 are coprime, jumps of seven visit every place. All values are 10 and total 150. None of the four proposed totals is possible.","7和15互质，每次跳七格会走遍所有位置。每个数都是10，总和为150。题中的四个总和都不可能。"),[266,288,438,475],
        [rect(339,296,367,323),line(351,309,371,456),line(371,456,322,317)],["15 × 10 = 150"])
    ],practice(tr("수 11개를 고리 모양으로 놓았어요. 이웃한 세 칸의 합이 언제나 같고 표시된 한 칸에 4가 있어요. 전체 합은 얼마인가요?","Eleven numbers lie around a ring. Every three consecutive entries have the same sum. One entry is 4. What is the total?","把11个数排成一圈。任意连续三格的和相同，其中一格是4。所有数的和是多少？"),44,tr("세 칸 떨어진 수가 같고 3과 11은 서로소예요. 모두 4이므로 합은 44예요.","Entries three apart are equal, and 3 and 11 are coprime. All entries are 4, so their total is 44.","相隔三格的数相同，3和11互质。所以每格都是4，总和为44。"))),
    lesson(17,"geometry","use-similar-right-triangles-to-find-a-square-area",tr("닮은 직각삼각형으로 기울어진 정사각형의 넓이 구하기","Use similar right triangles to find the tilted square’s area","用相似直角三角形求倾斜正方形的面积"),tr("아래쪽 기울어진 변을 두 구간으로 나누고, 각 구간을 빗변으로 하는 직각삼각형을 그리세요.","Split the sloping side at the corner where it meets the square of area 9. Draw a right triangle on each segment.","在斜边与面积为9的正方形的接触点，把斜边分成两段，每段作一个直角三角形。"),[
      step(tr("작은 직각삼각형의 밑변은 2, 높이는 1이에요","The smaller right triangle has legs 2 and 1","小直角三角形的两条直角边长为2和1"),
        tr("넓이 9와 1인 두 정사각형의 변은 3과 1이에요. 작은 삼각형의 가로 길이는 3−1＝2이고 세로 길이는 1이에요. 빗변의 길이를 y라 하면 y²＝5예요.","The two squares have side lengths 3 and 1. The small triangle has horizontal leg 3−1＝2 and vertical leg 1. Its hypotenuse y satisfies y²＝5.","两个小正方形边长分别为3和1。小直角三角形的横边长3−1＝2，竖边长1，斜边y满足y²＝5。"),[271,392,476,500],
        [[[400,430],[437,430],[437,410],[400,430]],[[430,430],[430,423],[437,423]]],["y² = 2² + 1² = 5"],[[413,448,"2"],[443,426,"1"],[410,411,"y"]]),
      step(tr("큰 정사각형의 한 변은 작은 빗변의 네 배예요","The large square’s side is four small hypotenuses long","大正方形的边长是小斜边的四倍"),
        tr("두 직각삼각형은 같은 기울기의 빗변을 가져 서로 닮았어요. 세로 길이의 비가 3∶1이라 큰 빗변은 3y예요. 기울어진 정사각형의 한 변은 4y이므로 넓이는 80이에요.","The right triangles share the same slope and are similar. Their vertical legs are in ratio 3:1, so the longer hypotenuse is 3y. The tilted square has side 4y and area 80.","两个直角三角形的斜边在同一直线上，因此相似。竖边之比为3∶1，较长的斜边为3y。倾斜正方形边长4y，面积为80。"),[270,388,480,503],
        [[[285,486],[400,486],[400,430],[285,486]],[[400,430],[437,430],[437,410],[400,430]],line(285,486,437,410)],["(3y + y)² = 16y² = 80"],[[349,449,"3y"],[369,474,"3"],[408,424,"y"]])
    ],practice(tr("닮은 직각삼각형의 대응변 길이 비가 3∶1이에요. 작은 삼각형의 빗변이 5 cm라면 큰 삼각형의 빗변은 몇 cm인가요?","Two similar right triangles have corresponding sides in ratio 3:1. The small hypotenuse is 5 cm. What is the large hypotenuse in centimetres?","两个相似直角三角形的对应边之比为3∶1。小三角形的斜边长5厘米，大三角形的斜边长多少厘米？"),15,tr("빗변의 비도 3∶1이므로 3×5＝15 cm예요.","The hypotenuses have the same ratio, so the larger one is 3×5＝15 cm.","斜边比也是3∶1，所以较长的斜边为3×5＝15厘米。"))),
    lesson(18,"number","repeat-the-three-term-parity-pattern",tr("수열에서 세 항마다 반복되는 홀짝성 세기","Count a repeating three-term parity pattern","数出数列中每三项重复的奇偶规律"),tr("항의 정확한 값을 모두 구할 필요는 없어요. 바로 앞 두 항이 홀수인지 짝수인지만 봐요.","Track only whether the previous two terms are even or odd.","只需记录前两项是奇数还是偶数。"),[
      step(tr("홀수, 홀수, 짝수가 계속 반복돼요","Odd, odd, even repeats","奇、奇、偶反复出现"),
        tr("처음 두 항이 홀수라 그 합인 셋째 항은 짝수예요. 이어 홀수와 짝수의 합은 홀수, 짝수와 홀수의 합도 홀수라 처음과 같은 상태로 돌아와요.","The first two terms are odd, so their sum is even. Odd plus even is odd, and even plus odd is odd. The same starting pair returns.","前两项是奇数，第三项是它们的和，为偶数。接着奇加偶得奇，偶加奇也得奇，于是回到连续两个奇数的状态。"),[50,287,668,374],
        [line(85,343,393,343)],["1, 3, 4, 7, 11, 18, …"]),
      step(tr("2020개 중 셋째 자리마다 짝수가 나와요","Every third term is even among the 2020 terms","前2020项中每逢第三项出现一个偶数"),
        tr("2020은 3개씩 673묶음과 한 항으로 나뉘어요. 완성된 묶음에는 짝수가 하나씩 있고, 남은 첫째 항은 홀수예요. 짝수는 673개예요.","There are 673 complete groups of three and one extra term. Each complete group has one even number. The extra term is odd, so there are 673 even terms.","2020项分成673个完整的三项组，再多一项。每组有一个偶数，多出的一项是奇数，所以偶数共有673个。"),[72,397,584,447],
        [rect(83,407,138,444)],["2020 = 3 × 673 + 1"])
    ],practice(tr("처음 두 항이 홀수이고 그다음부터 바로 앞 두 항을 더하는 수열을 만들어요. 처음 40항 중 짝수는 몇 개예요?","The first two terms are odd and every later term is the sum of the preceding two. How many of the first 40 terms are even?","数列前两项都是奇数，以后每项等于前两项的和。前40项中有几个偶数？"),13,tr("세 항마다 짝수가 하나예요. 40＝3×13＋1이고 남은 하나는 홀수라 답은 13이에요.","One term in every group of three is even. With 40＝3×13＋1 and an extra odd term, the answer is 13.","每三项有一个偶数。40＝3×13＋1，多出来的一项是奇数，因此有13个。"))),
    lesson(19,"geometry","use-tangency-and-pythagoras-to-find-a-rectangle-area",tr("원의 접점과 피타고라스 정리로 직사각형 넓이 구하기","Find a rectangle’s area using tangency and Pythagoras","用圆的切点与勾股定理求长方形面积"),tr("원의 중심에서 두 접점으로 반지름을 그리면 왼쪽 아래에 정사각형이 생겨요.","Draw radii to the two tangent points. They form a square at the lower-left corner.","从圆心向两个切点画半径，左下角会形成一个正方形。"),[
      step(tr("직사각형의 가로는 9, 원의 반지름은 5예요","The rectangle is 9 wide and the radius is 5","长方形的宽是9，圆的半径是5"),
        tr("아래쪽 변은 접점에서 5와 4로 나뉘어 가로가 9예요. 왼쪽과 아래쪽 접점에 그은 반지름으로 만든 정사각형의 한 변이 5이므로 반지름도 5예요.","The bottom tangent point divides the width into 5 and 4, giving 9. Radii to the left and bottom tangencies form a square of side 5, so the radius is 5.","下方的切点把长方形的宽分成5和4，共9。左侧和下方的两条半径围成边长5的正方形，所以半径是5。"),[227,238,440,467],
        [line(250,428,407,428),[[250,429],[250,345],[335,345],[335,429],[250,429]]],["5 + 4 = 9"],[[278,340,"5"]]),
      step(tr("원의 중심에서 오른쪽 위 꼭짓점까지 높이 차는 3이에요","The upper-right vertex is 3 above the centre","右上顶点比圆心高3"),
        tr("중심에서 오른쪽 위 꼭짓점까지 빗변은 반지름 5이고 가로 차는 4예요. 세로 차는 3이에요. 직사각형의 세로가 5＋3이므로 넓이는 9×8＝72예요.","From the centre to the upper-right vertex, the hypotenuse is radius 5 and the horizontal leg is 4. The vertical leg is 3. The rectangle is 5＋3 high, so its area is 9×8＝72.","圆心到右上顶点的斜边是半径5，横向相差4，因此竖向相差3。长方形的高为5＋3，面积是9×8＝72。"),[227,238,440,468],
        [[[335,345],[405,345],[405,291],[335,345]],line(335,345,335,429)],["5² − 4² = 3²","9 × (5 + 3) = 72"],[[368,360,"4"],[410,323,"3"]])
    ],practice(tr("원의 반지름이 13 cm예요. 중심에서 원 위의 한 점까지 가로로 12 cm 떨어져 있다면 세로로는 몇 cm 떨어져 있나요?","A circle has radius 13 cm. A point on the circle is 12 cm horizontally from its centre. How far apart vertically are the two points?","一个圆的半径为13厘米。圆上一点与圆心的水平距离是12厘米，竖直距离是多少厘米？"),5,tr("직각삼각형에서 13²−12²＝25이므로 세로 거리는 5 cm예요.","The right triangle gives 13²−12²＝25, so the vertical distance is 5 cm.","由勾股定理，13²−12²＝25，因此竖直距离是5厘米。"))),
    lesson(20,"geometry","link-shared-edge-lengths-from-area-to-area",tr("공통 모서리와 면의 넓이로 빈칸 구하기","Use shared edges to transfer lengths between faces","通过共用棱长求未知面的面积"),tr("넓이가 21인 윗면에는 길이가 6인 변이 있어요. 그 변부터 이용하세요.","The top face of area 21 has a side of length 6. Start there.","面积为21的上表面有一条长为6的边，可以从这里入手。"),[
      step(tr("넓이 21과 14로 높이 4를 구해요","Use areas 21 and 14 to find the common height of 4","用面积21和14求出共同的高4"),
        tr("앞쪽 왼쪽 상자의 깊이가 6이므로 윗면의 가로는 21÷6＝3.5예요. 앞면도 같은 가로를 쓰므로 높이는 14÷3.5＝4예요.","The front-left box has depth 6, so its top width is 21÷6＝3.5. The front face shares that width, giving height 14÷3.5＝4.","左前方盒子的纵深是6，所以上表面的宽为21÷6＝3.5。正面用同一条宽，故高为14÷3.5＝4。"),[234,269,495,456],
        [line(282,320,326,363),line(326,363,394,356),line(326,363,326,440)],["21 ÷ 6 = 3.5","14 ÷ 3.5 = 4"],[[345,355,"3.5"]]),
      step(tr("뒤쪽 넓이 30으로 전체 가로를 구해요","Find the full width from the back face of area 30","用后方上表面面积30求总宽"),
        tr("뒤쪽 상자의 옆면 넓이 16을 높이 4로 나누면 깊이는 4예요. 뒤쪽 윗면의 넓이가 30이므로 전체 가로는 7.5예요.","The rear side face is 16. Dividing by height 4 gives rear depth 4. Its top area is 30, so the full width is 7.5.","后方侧面面积为16，除以高4，得纵深4。后方上表面面积为30，所以总宽是7.5。"),[234,269,495,456],
        [line(255,298,255,368),line(255,298,394,282),line(255,298,282,320)],["16 ÷ 4 = 4","30 ÷ 4 = 7.5"],[[321,288,"7.5"]]),
      step(tr("오른쪽 윗면의 가로는 전체에서 3.5를 뺀 4예요","Subtract 3.5 from the full width to get 4","用总宽减去3.5，得到右上表面的宽4"),
        tr("오른쪽 상자의 가로는 7.5−3.5＝4예요. 앞쪽 오른쪽 상자의 깊이도 6이므로 물음표 넓이는 24예요.","The right-hand width is 7.5−3.5＝4. Its depth is also 6, so the missing area is 24.","右前方盒子的宽是7.5−3.5＝4，纵深也是6，因此所求面积为24。"),[236,269,495,454],
        [[[346,313],[418,305],[475,346],[395,355],[346,313]]],["(7.5 − 3.5) × 6 = 24"])
    ],practice(tr("직육면체의 밑면 넓이가 36 cm²이고 한 변이 9 cm예요. 그 변과 높이로 된 옆면 넓이가 45 cm²라면 다른 옆면 넓이는 몇 cm²인가요?","A cuboid has base area 36 cm² and one base edge of 9 cm. The side on this edge has area 45 cm². What is the area of the side on the other base edge?","长方体底面积为36平方厘米，底面一边长9厘米。以这条边为底的侧面面积为45平方厘米。相邻的另一个侧面面积是多少平方厘米？"),20,tr("다른 밑면 변은 36÷9＝4 cm, 높이는 45÷9＝5 cm라 다른 옆면 넓이는 20 cm²예요.","The other base edge is 36÷9＝4 cm and the height is 45÷9＝5 cm. Their face area is 20 cm².","底面另一边长36÷9＝4厘米，高45÷9＝5厘米，另一个侧面面积为20平方厘米。"))),
    lesson(21,"functions","read-coefficient-signs-from-a-parabola",tr("포물선 모양으로 이차함수 계수의 부호 구하기","Read the signs of quadratic coefficients from a parabola","从抛物线判断二次函数系数的符号"),tr("포물선이 어느 쪽으로 열리는지, y축과 어디서 만나는지, 꼭짓점이 어느 쪽인지 봐요.","Check which way it opens, where it crosses the y-axis and which side contains its vertex.","观察开口方向、与y轴的交点以及顶点在哪一侧。"),[
      step(tr("위로 열린 포물선이고 y절편은 음수예요","It opens upwards and has a negative y-intercept","抛物线开口向上，y轴截距为负"),
        tr("위로 열리므로 a는 양수예요. y축과 만나는 점은 원점보다 아래에 있으므로 상수항 c는 음수예요.","Opening upwards gives a>0. The y-intercept is below the origin, so c<0.","抛物线开口向上，所以a>0。与y轴的交点在原点下方，所以c<0。"),[266,287,465,485],
        [rect(334,414,358,446),[[366,442],[380,450],[395,455],[409,456]]],["a > 0","c < 0"]),
      step(tr("꼭짓점이 오른쪽에 있어 b도 음수예요","The vertex is on the right, so b is negative","顶点在右侧，因此b也是负数"),
        tr("대칭축의 x좌표가 양수예요. 그 좌표에 2a를 곱하면 −b이고, a는 양수라 −b도 양수예요. 따라서 b와 c가 모두 음수이므로 bc는 양수예요.","The axis of symmetry has positive x-coordinate. Multiplying that coordinate by 2a gives −b. Since a>0, we have b<0. Both b and c are negative, so bc>0.","对称轴横坐标为正，乘以2a等于−b。由于a>0，所以b<0。b、c均为负，故bc>0。"),[265,285,462,484],
        [line(407,327,407,464),line(343,378,407,378),rect(396,444,418,468)],["2ax = −b","b < 0","bc > 0"])
    ],practice(tr("위로 열린 포물선의 꼭짓점 x좌표가 3이고, 이차항의 계수 a가 2예요. 일차항 계수 b는 얼마인가요?","An upward-opening parabola has vertex x-coordinate 3 and leading coefficient a＝2. What is its linear coefficient b?","一条开口向上的抛物线，顶点横坐标为3，二次项系数a＝2。一次项系数b是多少？"),-12,tr("대칭축의 x좌표에 2a를 곱한 값이 −b예요. 2×2×3＝12이므로 b＝−12예요.","Multiplying the vertex’s x-coordinate by 2a gives −b. Thus 2×2×3＝12 and b＝−12.","顶点横坐标乘以2a等于−b，因此2×2×3＝12，b＝−12。"))),
    lesson(22,"geometry","square-the-side-ratios-of-grid-triangles",tr("모눈에서 닮은 삼각형의 넓이 비 구하기","Use the squared side ratio of similar grid triangles","在方格纸上求相似三角形的面积比"),tr("세 삼각형은 직각이 있고 직선 AB가 만드는 각도 같아서 서로 닮았어요.","The triangles are right triangles and share the angle made with line AB, so they are similar.","三个三角形都有直角，也有与直线AB所成的同一个角，因此相似。"),[
      step(tr("직선은 가로 네 칸에 세로 세 칸 올라가요","The line rises three units across four","直线每向右四格上升三格"),
        tr("A에서 B까지 가로 네 칸, 세로 세 칸이에요. A를 원점으로 보면 높이 1, 2, 3인 가로선과 만나는 x좌표는 각각 3분의 4, 3분의 8, 4예요.","From A to B the run is four and the rise is three. With A as origin, the horizontal lines at heights 1, 2 and 3 meet AB at x＝4/3, 8/3 and 4.","从A到B向右四格并向上三格。以A为原点，高度为1、2、3的水平线与AB相交的横坐标分别是4/3、8/3、4。"),[219,250,452,483],
        [[[253,449],[419,449],[419,323]],line(253,449,419,323)],["x = 4/3, 8/3, 4"]),
      step(tr("가로 길이의 비는 1∶2∶3, 넓이 비는 1∶4∶9예요","The horizontal sides are in ratio 1:2:3, so the areas are 1:4:9","横边比为1∶2∶3，面积比为1∶4∶9"),
        tr("가로 길이는 교점의 x좌표에서 1, 2, 3을 각각 뺀 3분의 1, 3분의 2, 1이에요. 닮은 삼각형의 넓이 비는 길이 비를 제곱한 1∶4∶9라 정답은 E예요.","Subtract 1, 2 and 3 from the respective x-coordinates. The widths are one third, two thirds and one. Squaring their ratio gives 1:4:9, which is option E.","三个横坐标分别减去1、2、3，得横边长三分之一、三分之二、1。相似三角形的面积比是边长比的平方，得1∶4∶9，选E。"),[218,250,455,484],
        [line(296,408,310,408),line(337,365,365,365),line(378,324,418,324)],["1/3 : 2/3 : 1 = 1 : 2 : 3","1² : 2² : 3² = 1 : 4 : 9"])
    ],practice(tr("닮은 삼각형 두 개의 대응변 길이 비가 2∶5예요. 작은 삼각형의 넓이가 12 cm²일 때 큰 삼각형의 넓이는 몇 cm²인가요?","Two similar triangles have side lengths in ratio 2:5. The smaller area is 12 cm². What is the larger area in square centimetres?","两个相似三角形的边长比为2∶5。小三角形的面积为12平方厘米，大三角形的面积是多少平方厘米？"),75,tr("넓이 비는 4∶25이므로 큰 넓이는 12÷4×25＝75예요.","The areas are in ratio 4:25, so the larger area is 12÷4×25＝75.","面积比是4∶25，所以大三角形面积为12÷4×25＝75。"))),
    lesson(23,"geometry","subtract-the-halves-of-two-nested-garden-areas",tr("대각선으로 나눈 두 넓이의 차 구하기","Subtract the areas cut by two diagonals","用两条对角线截出的面积作差"),tr("각 대각선 위쪽의 삼각형은 자기 직사각형 넓이의 절반이에요.","The triangle above each diagonal is half of its rectangle.","每条对角线上方的三角形占相应长方形的一半。"),[
      step(tr("색칠한 부분은 두 절반 넓이의 차예요","The shaded region is the difference between two halves","涂色部分是两个一半面积之差"),
        tr("큰 정사각형에서 대각선 위쪽 삼각형을 봐요. 그 안에는 원래 직사각형의 대각선 위쪽 삼각형이 들어 있어요. 둘의 차가 색칠한 부분이에요.","Look at the upper triangle of the large square. It contains the triangle above the original rectangle’s diagonal. Their difference is the shaded region.","大正方形对角线上方的三角形包含原长方形对角线上方的三角形。两者之差就是涂色部分。"),[246,260,471,467],
        [[[276,274],[453,274],[276,451],[276,274]],[[276,274],[424,274],[276,392],[276,274]]],["(A₁ − A₀) ÷ 2 = 30"]),
      step(tr("정사각형의 넓이는 원래의 1.8배예요","The square has 1.8 times the original area","正方形面积是原面积的1.8倍"),
        tr("두 변의 배율을 곱하면 1.2×1.5＝1.8이에요. 넓이 차의 절반인 0.4배가 30 m²이므로 원래 넓이는 75 m²예요.","Multiplying the side scales gives 1.2×1.5＝1.8. Half the increase is 0.4 times the original area, equal to 30 m². The original area is 75 m².","两边的放大倍数相乘得1.2×1.5＝1.8。面积增加量的一半是原面积的0.4倍，等于30平方米，所以原面积是75平方米。"),[246,260,471,467],
        [[[276,392],[424,274],[453,274],[276,451],[276,392]]],["(1.8 − 1) ÷ 2 = 0.4","30 ÷ 0.4 = 75"])
    ],practice(tr("한 변을 25%, 다른 변을 20% 늘려 새 직사각형을 만들었어요. 새 넓이가 90 m²라면 원래 넓이는 몇 m²인가요?","A rectangle’s sides are increased by 25% and 20%. The new area is 90 m². What was the original area in square metres?","把长方形的两边分别增加25%和20%，新面积为90平方米。原面积是多少平方米？"),60,tr("넓이 배율이 1.25×1.2＝1.5이므로 원래 넓이는 90÷1.5＝60이에요.","The area scale factor is 1.25×1.2＝1.5, so the original area is 90÷1.5＝60.","面积放大了1.25×1.2＝1.5倍，所以原面积为90÷1.5＝60。"))),
    lesson(24,"number","test-divisibility-exceptions-with-a-least-common-multiple",tr("최소공배수로 나누어떨어지지 않는 두 수 찾기","Use an LCM to test two divisibility exceptions","用最小公倍数检验两个整除例外"),tr("어떤 수로 나누어떨어지면 그 수의 모든 약수로도 나누어떨어져요.","If a number is divisible by another number, it is also divisible by its divisors.","一个数能被某个数整除，也能被这个除数的所有因数整除。"),[
      step(tr("다른 조건에서 따라오는 약수는 예외일 수 없어요","An implied divisor cannot be an exception","由其他条件必然得到的因数不能是例外"),
        tr("4가 약수라면 2도 약수예요. 8이 약수라면 4도 약수예요. 2와 3이 모두 약수이면 6도, 2와 5가 약수이면 10도 약수여야 해요. 그래서 A, B, C, E를 지워요.","A multiple of 4 is a multiple of 2, and a multiple of 8 is a multiple of 4. Divisibility by 2 and 3 implies 6, and by 2 and 5 implies 10. Eliminate A, B, C and E.","能被4整除就能被2整除，能被8整除就能被4整除。同时被2、3整除就能被6整除，同时被2、5整除就能被10整除，因此排除A、B、C、E。"),[71,448,629,511],
        [line(77,493,148,493),line(180,493,251,493),line(285,493,365,493),line(498,493,582,493)],["2 × 3 = 6","2 × 5 = 10"]),
      step(tr("1980은 7과 8에만 나누어떨어지지 않아요","1980 fails exactly the tests for 7 and 8","1980恰好不能被7或8整除"),
        tr("7과 8을 뺀 수들의 최소공배수는 1980이에요. 1980은 7로도 8로도 나누어떨어지지 않으므로 D가 가능해요.","The other numbers have least common multiple 1980. It is divisible by neither 7 nor 8, so option D is possible.","除7和8以外，其余数的最小公倍数是1980。1980既不能被7整除，也不能被8整除，因此D可行。"),[70,448,628,514],
        [rect(390,454,473,503)],["4 × 9 × 5 × 11 = 1980"])
    ],practice(tr("2부터 9까지의 정수 중 7과 8을 뺀 모든 수로 나누어떨어지는 가장 작은 양의 정수는 무엇인가요?","What is the smallest positive integer divisible by each number from 2 to 9 except 7 and 8?","从2到9去掉7和8，能被其余每个数整除的最小正整数是多少？"),180,tr("4, 9, 5를 모두 곱하면 다른 조건도 만족해서 180이에요.","Use the needed factors 4, 9 and 5, which give 180 and cover the other divisors.","需要的因数是4、9、5，乘积180，也满足其余的整除条件。"))),
    lesson(25,"counting","match-unordered-flavour-combination-counts",tr("조합의 수를 비교해 남은 맛의 수 구하기","Match combination counts to find how many flavours remain","比较组合数，求剩余的口味数"),tr("두 맛을 고르는 데 순서는 관계없어요. 먼저 아침에 고를 수 있었던 조합 수를 구해요.","The order of flavours does not matter. First count the morning choices.","口味的先后顺序不重要。先求早上可以选出的组合数。"),[
      step(tr("아침의 두 가지 맛 조합은 120개예요","There are 120 morning pairs","早上有120种两种口味的组合"),
        tr("첫 맛을 16가지, 둘째 맛을 15가지로 골라요. 같은 두 맛이 순서만 달라 두 번씩 세어졌으므로 2로 나누어요.","There are 16 choices for the first flavour and 15 for the second. Each pair appears in two orders, so divide by 2.","第一种口味有16种选择，第二种有15种。相同的一对口味因顺序不同被数了两次，所以除以2。"),[52,329,649,493],
        [line(87,367,598,367)],["16 × 15 ÷ 2 = 120"]),
      step(tr("세 가지 맛을 골라 120개를 만들려면 10가지가 남아야 해요","Ten remaining flavours give 120 triples","剩下10种口味时，有120种三种口味的组合"),
        tr("열 가지 중 세 맛을 고르면 10×9×8을 순서의 수 6으로 나눠 120이에요. 남은 맛이 늘면 조합도 늘므로 가능한 수는 열 가지뿐이에요. 품절은 6가지예요.","From ten flavours there are 10×9×8 ordered triples. Divide by 6 orders to get 120. More flavours give more triples, so exactly ten remain and six sold out.","从10种口味选三种，有10×9×8种有序选法。除以6种排列，得120种组合。口味越多组合越多，所以恰好剩10种，售完6种。"),[73,536,591,608],
        [rect(504,550,559,594)],["10 × 9 × 8 ÷ 6 = 120","16 − 10 = 6"])
    ],practice(tr("서로 다른 맛 7가지에서 순서 없이 3가지를 선택하는 방법은 몇 가지예요?","How many ways can you choose three different flavours from seven, ignoring order?","从7种不同口味中选3种，不计顺序，有几种选法？"),35,tr("7×6×5를 세 가지 맛의 순서 6으로 나누어 35가지예요.","Divide 7×6×5 by the six orders of each triple to get 35.","7×6×5除以每组三种口味的6种顺序，得35。"))),
    lesson(26,"number","preserve-a-remainder-while-changing-a-quantity",tr("나머지를 이용해 구슬의 최소 개수 찾기","Use an invariant remainder to minimise the marbles","用不变的余数求最少弹珠数"),tr("30과 18의 공약수 중 가장 큰 수로 71을 나눠 보세요.","Divide 71 by the greatest common divisor of 30 and 18.","用30和18的最大公因数除71。"),[
      step(tr("구슬 수는 6으로 나눴을 때 나머지가 항상 5예요","The marble count always leaves remainder 5 modulo 6","弹珠数除以6的余数始终为5"),
        tr("30을 빼거나 18을 더하면 6의 배수만큼 변해요. 71을 6으로 나눈 나머지는 5라서 가능한 가장 작은 후보는 5예요.","Subtracting 30 or adding 18 changes the number by a multiple of 6. Since 71 leaves remainder 5, the smallest possible candidate is 5.","减30或加18只会让数量改变6的倍数。71除以6余5，所以最小的候选数是5。"),[54,290,663,420],
        [line(88,346,561,346),line(83,373,495,373)],["71 = 6 × 11 + 5"]),
      step(tr("18을 세 번 더하고 30을 네 번 빼면 실제로 5가 돼요","Three additions and four removals reach 5","加三次18，再减四次30，恰好剩5"),
        tr("먼저 18개씩 세 번 넣어 125개를 만들어요. 여기서 30개씩 네 번 꺼내면 모두 꺼낼 때마다 구슬이 충분하고, 마지막에 5개가 남아요.","Add 18 three times to reach 125. Then take out 30 four times. Each removal is possible, and five marbles remain.","先加三次18，得到125。再拿走四次30，每次都有足够的弹珠，最后剩5个。"),[72,456,582,512],
        [rect(291,467,331,508)],["71 + 3 × 18 = 125","125 − 4 × 30 = 5"])
    ],practice(tr("구슬이 47개 있어요. 한 번에 12개를 넣거나 18개를 꺼낼 수 있어요. 가능한 최소 개수는 얼마인가요?","A box starts with 47 marbles. You may add 12 or remove 18 in each move. What is the smallest possible count?","盒中原有47颗弹珠。每次可以放进12颗或拿走18颗。盒中最少能剩几颗？"),5,tr("6으로 나눈 나머지가 5예요. 12를 한 번 더한 뒤 18을 세 번 빼면 5개가 돼요.","The remainder modulo 6 is 5. Add 12 once, then remove 18 three times to reach 5.","除以6余5。加一次12，再减三次18，恰好剩5颗。"))),
    lesson(27,"geometry","find-folded-area-using-a-diagonal-and-equal-heights",tr("접은 사각형을 두 삼각형으로 나누어 넓이 구하기","Split the folded quadrilateral to find its area","把折成的四边形分成两个三角形来求面积"),tr("접기 전 정사각형의 두 꼭짓점은 접은 뒤 대각선의 같은 점으로 와요.","Two corners of the original square land on the same point of the diagonal after folding.","折叠后，原正方形有两个顶点落到对角线上的同一个点。"),[
      step(tr("겹친 점은 대각선 시작점에서 1만큼 떨어져 있어요","The folded corners land one unit from the start of the diagonal","折后重合点离对角线起点的距离为1"),
        tr("대각선의 시작 꼭짓점은 접어도 그대로 있어요. 그 꼭짓점과 이웃한 두 꼭짓점 사이 거리가 각각 1이므로, 접혀 온 점까지의 거리도 1이에요.","The start of the diagonal does not move. Its two neighbouring corners were each one unit away. Folding preserves that distance, so their landing point is also one unit away.","对角线起点折前折后不动。与它相邻的两个顶点原来各离它1个单位；折叠不改变距离，所以重合点也离它1个单位。"),[178,241,537,418],
        [line(193,255,339,401),line(369,255,516,401),rect(467,350,481,364)],["√2 − 1"],[[478,352,"N"]]),
      step(tr("삼각형 두 개의 밑변은 같고 높이도 같아요","The two triangles have the same base and height","两个三角形的底和高都相等"),
        tr("접혀 온 점에서 대각선 끝점까지는 √2−1이에요. 접힌 변은 대각선과 직각이고 끝점의 각은 45°라 높이도 √2−1이에요. 두 삼각형의 넓이 합은 √2에 그 높이를 곱한 2−√2예요.","N is √2−1 from the far corner. The right angle at N and the 45° corner make the height √2−1 as well. The two triangles have total area √2(√2−1)＝2−√2.","N到对角线终点的距离为√2−1。折叠后N处是直角，终点处为45°，所以高也是√2−1。两个三角形的总面积为√2(√2−1)＝2−√2。"),[349,241,548,425],
        [line(369,254,517,401),[[431,401],[474,359],[516,315]],[[470,364],[465,359],[470,354]]],["√2 × (√2 − 1) = 2 − √2"])
    ],practice(tr("사각형을 대각선으로 나누었어요. 두 삼각형의 공통 밑변이 10 cm이고, 두 높이가 각각 3 cm예요. 사각형의 넓이는 몇 cm²인가요?","A diagonal of length 10 cm splits a quadrilateral. Each triangle has height 3 cm to the diagonal. What is the quadrilateral’s area in square centimetres?","一条长10厘米的对角线把四边形分成两个三角形。两个三角形以它为底时，高都是3厘米。四边形的面积是多少平方厘米？"),30,tr("두 삼각형의 넓이가 각각 10×3÷2＝15라 전체는 30이에요.","Each triangle has area 10×3÷2＝15, so the total is 30.","每个三角形面积为10×3÷2＝15，合计30。"))),
    lesson(28,"geometry","find-cube-volume-from-a-corner-tetrahedron",tr("물 위의 삼각뿔 부피에서 정육면체 모서리 구하기","Use the exposed tetrahedron to find the cube edge","由水面上的三棱锥体积求正方体棱长"),tr("물 위에 나온 세 모서리의 부분은 한 꼭짓점에서 서로 직각으로 만나요.","The three exposed edge portions meet at a single corner and are pairwise perpendicular.","露出水面的三段棱交于同一个顶点，且两两垂直。"),[
      step(tr("물 위에 나온 부분은 삼각뿔이에요","The exposed part is a tetrahedron","露出水面的部分是三棱锥"),
        tr("서로 직각인 모서리 중 길이 24와 25를 직각삼각형 밑면의 두 변으로 잡아요. 나머지 길이 27이 삼각뿔의 높이예요.","Use the perpendicular edges 24 and 25 as the legs of the triangular base. The third perpendicular edge, 27, is the height.","用两条互相垂直的棱24和25作底面直角三角形的两条直角边。第三条棱27垂直于底面，是三棱锥的高。"),[197,581,502,810],
        [[[318,721],[235,762],[464,762],[318,721],[320,615],[235,762]],line(320,615,464,762),[[318,707],[332,714],[332,729]]],["24 × 25 × 27 ÷ 6 = 2700"],[[264,727,"24"],[398,732,"25"],[323,668,"27"]]),
      step(tr("물 위의 부피가 전체의 10%예요","The exposed part is ten percent of the cube","露出部分占正方体体积的10%"),
        tr("2700 m³는 전체의 10%이므로 전체 부피는 27000 m³예요. 30을 세 번 곱하면 27000이므로 모서리는 30 m예요.","The exposed 2700 m³ is 10% of the total, so the cube has volume 27000 m³. Since 30³＝27000, its edge is 30 m.","2700立方米是总体积的10%，所以正方体的体积是27000立方米。30³＝27000，棱长是30米。"),[72,445,596,512],
        [rect(80,455,134,506)],["2700 ÷ 0.1 = 27000","30³ = 27000"])
    ],practice(tr("물 위에 나온 부분의 부피가 100 m³이고 전체 부피의 10%예요. 정육면체의 한 모서리는 몇 m인가요?","The exposed portion of a cube has volume 100 m³, ten per cent of the cube. What is the edge length in metres?","正方体露出部分的体积为100立方米，占总体积的10%。正方体棱长是多少米？"),10,tr("전체 부피는 1000 m³이고 10³＝1000이라 모서리는 10 m예요.","The full volume is 1000 m³. Since 10³＝1000, the edge is 10 metres.","总体积是1000立方米，10³＝1000，因此棱长为10米。"))),
    lesson(29,"counting","count-contiguous-prime-intervals-through-one-index",tr("곱의 피라미드에서 특정 소수를 포함하는 칸 세기","Count product-pyramid entries that contain a given prime","数出乘积金字塔中含指定质因数的格子"),tr("각 칸의 곱에는 맨 아래에서 이웃한 여러 칸의 소수만 들어가요.","Each entry uses primes from a contiguous interval of the bottom row.","每一格只包含最底行一段连续格子里的质数。"),[
      step(tr("두 번째 소수의 지수로 맨 아래 칸 수를 구해요","Use the exponent of the second prime to find the bottom row size","用第二个质数的指数求最底行的格数"),
        tr("둘째 열에는 소수 p₂가 한 번씩 들어가요. 첫째 열에서 한 층 올라갈 때마다 바로 아래 왼쪽 칸에 둘째 열의 칸을 곱하므로 p₂의 지수가 1씩 늘어요. 맨 위 지수가 8이므로 바닥에는 9칸이 있어요.","The second entry from the left in every full row contains p₂ once. Each new leftmost entry multiplies the previous leftmost entry by such an entry. Its exponent grows by 1 per step, from 0 to 8. So there are nine rows.","每行左起第二格中，质数p₂恰好出现一次。向上一行时，最左格由下一行左边两格相乘得到，所以其中p₂的指数增加1。顶格指数为8，说明底行有9格。"),[185,300,508,513],
        [rect(304,314,361,361),rect(233,472,281,506),line(257,487,330,342)],["a₂ = n − 1","8 = n − 1","n = 9"]),
      step(tr("4번을 포함하는 연속 구간의 양끝을 골라요","Choose the endpoints of an interval containing position 4","选择包含第4格的连续区间的两个端点"),
        tr("각 칸은 바닥의 연속 구간과 하나씩 대응해요. 4번 소수를 포함하려면 왼쪽 끝은 1–4번, 오른쪽 끝은 4–9번이에요. 방법은 4×6＝24가지예요.","Each entry corresponds to one contiguous interval of the bottom row. To include the fourth prime, the left endpoint is in 1–4 and the right endpoint is in 4–9. That gives 4×6＝24 entries.","每一格对应底行的一段连续区间。要包含第4个质数，左端点可取第1至4格，右端点可取第4至9格，所以有4×6＝24格。"),[171,727,533,902],
        [line(210,803,492,803),rect(209,787,336,821),rect(327,784,498,826)],["4 × (9 − 4 + 1) = 24"],[[214,848,"1"],[329,848,"4"],[486,848,"9"]])
    ],practice(tr("일렬로 놓인 10칸 중 3번째 칸을 포함하는 연속 구간은 몇 개예요?","How many contiguous intervals of ten positions contain position 3?","十格排成一行，包含第3格的连续区间有几个？"),24,tr("왼쪽 끝은 1–3번, 오른쪽 끝은 3–10번이므로 3×8＝24예요.","There are three choices for the left endpoint and eight for the right, giving 3×8＝24.","左端点有3种选择，右端点有8种，所以3×8＝24。"))),
    lesson(30,"counting","eliminate-shapes-from-shared-knowledge",tr("색과 모양에 관한 대화를 따라 후보 지우기","Eliminate colours and shapes in the order of the clues","按对话顺序排除颜色与图形"),tr("모양만 알면 바로 답을 알 수 있는 도형이 무엇인지 찾아요.","Which shape would be identifiable from its shape alone?","哪一种图形只知道形状就能确定？"),[
      step(tr("흰색 육각형이 있으므로 흰색 후보를 지워요","The unique hexagon rules out white","唯一的六边形使白色被排除"),
        tr("육각형은 흰색 하나뿐이에요. 아담이 받은 색이 흰색이라면 후다가 육각형을 듣고 알 가능성이 있어요. 아담은 후다가 모른다고 확신했으므로 색은 흰색이 아니에요.","The hexagon occurs only in white. If Adam knew the colour was white, Huda might recognise a hexagon and already know. Adam is sure she does not, so white is out.","六边形只有白色一个。如果亚当知道是白色，胡达就有可能听到六边形后立刻知道答案。亚当确信她不知道，因此排除白色。"),[158,504,541,578],
        [line(176,531,208,552),line(244,531,279,552),line(326,531,362,552),line(408,531,446,552)],[]),
      step(tr("두 색이 남는 원도 후보에서 지워요","The circle still has two colours, so rule it out","圆形仍有两种颜色，因此排除"),
        tr("흰색을 지우면 별, 삼각형, 정사각형은 하나씩 남아요. 원만 회색과 진한 색 두 개가 남아요. 후다가 이제 알았으므로 원은 아니에요.","After removing white, the star, triangle and square have one candidate each. Only the circle still has two colours. Huda now knows, which rules out the circle.","排除白色后，星形、三角形、正方形各只剩一个。只有圆还有灰色和深色两种。胡达现在知道了，因此排除圆形。"),[160,503,545,578],
        [line(176,531,208,552),line(244,531,279,552),line(326,531,362,552),line(408,531,446,552),line(448,529,481,553),line(486,529,520,553)],[]),
      step(tr("아담이 구별할 수 있는 회색 후보는 삼각형 하나예요","The only grey candidate left is the triangle","灰色只剩下三角形一个选项"),
        tr("진한 색이라면 별과 정사각형을 구별할 수 없어요. 아담도 이제 답을 알았으므로 남은 것은 회색 삼각형이에요.","The dark colour still leaves a star and a square. Since Adam now knows which figure it is, the answer is the grey triangle.","深色还剩星形和正方形，无法确定。亚当现在也知道了，所以答案是灰色三角形。"),[69,779,622,859],
        [rect(305,787,388,846)],[])
    ],practice(tr("후보로 검은 별, 검은 정사각형, 회색 삼각형이 남았어요. 색만 보고 도형을 하나로 정할 수 있는 색은 몇 가지예요?","The remaining candidates are a dark star, a dark square and a grey triangle. For how many colours does knowing the colour identify just one figure?","候选图形只剩深色星形、深色正方形与灰色三角形。只知道颜色就能确定唯一图形的颜色有几种？"),1,tr("회색만 삼각형 하나로 정해져요. 진한 색은 후보가 두 개예요.","Only grey identifies a single figure, the triangle. Dark has two candidates.","只有灰色能确定唯一的三角形，深色仍有两个候选。")))
  ];
});
