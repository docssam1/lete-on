(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2021Grade1112 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const questionBottoms = [
    831, 741, 724, 741, 707, 702, 423, 488, 488, 784,
    707, 550, 502, 500, 702, 609, 728, 771, 821, 741,
    741, 590, 617, 724, 825, 741, 741, 876, 466, 545
  ];
  const pageEnds = questionBottoms.map((_, index) => index + 1);
  const answers = "EADEABECCDDDDABABBECEBEDBAACBB";
  const questionFrames = questionBottoms.map(bottom => [40, 161, 677, bottom]);
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"data","match-the-order-of-temperature-changes",tr("기온의 변화와 꺾은선그래프 맞추기","Match a line graph to changes in temperature","把气温变化与折线图对应"),tr("요일 순으로 첫 두 값, 같은 값이 이어지는 곳, 가장 높은 곳을 찾아요.","Read left to right: check the first two values, the flat stretch and the highest point.","按日期顺序找开头两个值、相同的两天及最高点。"),[
      step(tr("첫 구간은 내려가고 일요일과 월요일은 같아요","The first segment falls and Sunday equals Monday","首段下降，周日与周一相同"),
        tr("금요일 −1°C에서 토요일 −4°C로 내려가고, 일요일에 0°C로 올라가요. 월요일도 0°C예요. 그래프는 하강, 상승, 수평 순서로 시작해요.","The temperature falls from −1°C to −4°C, rises to 0°C and stays at 0°C on Monday. The graph starts down, up, then level.","气温先从−1°C降到−4°C，再升到0°C，周一仍是0°C。折线开头依次下降、上升、水平。"),[112,275,594,454],
        [rect(124,350,361,407)],["−1 → −4 → 0 → 0"]),
      step(tr("화요일이 가장 높고 마지막 두 구간은 내려가요","Tuesday is highest and the last two segments fall","周二最高，最后两段都下降"),
        tr("화요일 3°C에서 수요일 −3°C, 목요일 −5°C로 연달아 내려가요. 처음과 끝의 변화가 모두 같은 그래프는 E예요.","From Tuesday's 3°C the graph falls twice, to −3°C and −5°C. Only E matches the changes at both ends.","从周二的3°C连续降到−3°C和−5°C。只有E同时符合前段与后段变化。"),[65,656,669,834],
        [rect(282,770,465,832)],["3 → −3 → −5"])
    ],practice(tr("닷새의 기온이 차례로 2, −1, −1, 4, 3°C예요. 전날과 기온이 같은 날은 며칠째인가요?","Five daily temperatures are 2, −1, −1, 4 and 3°C. Which day has the same temperature as the preceding day? Enter its day number.","连续五天气温为2、−1、−1、4、3摄氏度。哪一天与前一天的气温相同？输入第几天。"),3,tr("둘째와 셋째 날이 −1°C로 같아요. 따라서 셋째 날이에요.","Days 2 and 3 both have −1°C, so the answer is day 3.","第2、3天均为−1°C，因此是第3天。"))),
    lesson(2,"number","bound-a-square-root-between-consecutive-integers",tr("제곱근 사이에 있는 정수 세기","Count integers in an interval with square roots","数出含平方根区间内的整数"),tr("21의 바로 아래와 위에 있는 제곱수는 각각 얼마인가요?","Which two perfect squares immediately surround 21?","21前后最接近的两个完全平方数是什么？"),[
      step(tr("√21은 4보다 크고 5보다 작아요","√21 lies strictly between 4 and 5","√21严格介于4和5之间"),
        tr("16＜21＜25이므로 4＜√21＜5예요. 왼쪽 끝은 15와 16 사이, 오른쪽 끝은 24와 25 사이예요.","Since 16＜21＜25, the square root is between 4 and 5. The left endpoint is between 15 and 16, and the right is between 24 and 25.","因为16＜21＜25，所以4＜√21＜5。左端点在15和16之间，右端点在24和25之间。"),[77,236,604,294],
        [line(109,274,593,274)],["4 < √21 < 5","15 < 20 − √21 < 16","24 < 20 + √21 < 25"]),
      step(tr("16부터 24까지 정수는 9개예요","There are nine integers, from 16 to 24","从16到24共有9个整数"),
        tr("양 끝의 정수 16과 24를 모두 포함해요. 24−16에 1을 더하면 9개예요.","Both 16 and 24 are included. The count is 24−16＋1＝9.","16和24都在区间内。共有24−16＋1＝9个整数。"),[76,693,592,741],
        [rect(84,697,141,735)],["24 − 16 + 1 = 9"])
    ],practice(tr("15−√10과 15＋√10 사이에 있는 정수는 몇 개인가요?","How many integers lie strictly between 15−√10 and 15＋√10?","严格介于15−√10与15＋√10之间的整数有几个？"),7,tr("3＜√10＜4이므로 12부터 18까지예요. 그 수는 18−12＋1＝7개예요.","Since 3＜√10＜4, the integers run from 12 to 18. There are seven.","3＜√10＜4，所以整数为12至18，共7个。"))),
    lesson(3,"geometry","count-the-two-full-faces-and-four-half-faces",tr("정육면체를 자른 직육면체의 겉넓이","Find the surface area after halving a cube","求正方体切半后一个长方体的表面积"),tr("자른 면과 그 맞은편의 넓이는 각각 1이에요. 옆의 네 면은 얼마인가요?","The cut face and the opposite face each have area 1. What is the area of each of the four side faces?","切面和相对的面面积各为1。四个侧面的面积各是多少？"),[
      step(tr("한 방향의 길이가 절반이 돼요","One dimension is halved","一个方向的长度减半"),
        tr("정육면체를 같은 직육면체 둘로 나누면 한 방향의 길이가 절반이 돼요. 길이 1인 두 방향은 그대로예요.","Halving the cube into congruent cuboids halves one dimension. The other two dimensions stay at 1.","把正方体切为两个相同的长方体，只把一个方向的长度减半，另两个方向仍为1。"),[76,595,644,657],
        [line(87,633,638,633)],["1 × 1 × 1/2"]),
      step(tr("큰 면 두 개와 나머지 면 네 개를 더해요","Combine two full faces and four half faces","两个大面与四个半面相加"),
        tr("서로 마주 보는 넓이 1인 두 면과 넓이 1/2인 네 면을 더하면 2＋2＝4예요.","Two opposite faces have area 1 each. The other four have area 1/2 each, giving 2＋2＝4.","两个相对面各为1，其余四个面各为1/2，合计2＋2＝4。"),[70,690,579,744],
        [rect(377,698,433,736)],["2 × 1 + 4 × 1/2 = 4"])
    ],practice(tr("한 모서리가 6 cm인 정육면체를 한 면과 평행하게 잘라 같은 직육면체 둘을 만들었어요. 한 직육면체의 겉넓이는 몇 cm²인가요?","A cube of side 6 cm is cut parallel to a face into two identical cuboids. Find the surface area of one cuboid in cm².","把边长6厘米的正方体平行于一个面切成两个一样的长方体。一个长方体的表面积是多少平方厘米？"),144,tr("넓이 36인 면 두 개와 넓이 18인 면 네 개를 더해요. 2×36＋4×18＝144 cm²예요.","Add two faces of area 36 and four of area 18. The total is 144 cm².","两个面积36的面和四个面积18的面相加，得144平方厘米。"))),
    lesson(4,"geometry","apply-the-same-circle-to-square-area-ratio",tr("정사각형과 내접원의 넓이 비","The area ratio of a square and its inscribed circle","正方形与内切圆的面积比"),tr("크기가 다른 작은 정사각형에서도 원의 지름은 변과 같아요.","For each small square, the circle diameter equals the square's side.","每个小正方形中，内切圆的直径就是边长。"),[
      step(tr("지름은 한 변의 길이이고 반지름은 그 절반이에요","The diameter is the side and the radius is half of it","直径等于边长，半径是边长的一半"),
        tr("작은 정사각형의 한 변을 s라 하면 원의 반지름은 s÷2예요. 원의 넓이는 π×(s÷2)²이고 정사각형의 넓이는 s²예요.","For a square of side s, the radius is s÷2. The circle has area π×(s÷2)² and the square has area s².","设小正方形边长为s，圆半径为s÷2。圆面积是π×(s÷2)²，正方形面积是s²。"),[216,259,489,548],
        [rect(326,271,477,420),line(329,346,475,346)],["r = s ÷ 2","π × (s ÷ 2)² = π × s² ÷ 4"]),
      step(tr("모든 작은 정사각형에서 같은 비가 돼요","The same ratio holds for every little square","每个小正方形的比值都相同"),
        tr("작은 정사각형마다 넓이에 π÷4를 곱하면 원의 넓이가 돼요. 정사각형의 넓이를 전부 더할 때도 같은 비를 적용하므로 답은 E예요.","Each square contributes its area times π÷4. Summing the squares preserves that ratio, so choose E.","每个圆的面积都是对应小正方形面积的π÷4。把所有小正方形相加，仍是这个比值，所以选E。"),[76,687,599,742],
        [rect(500,690,572,737)],["Aᶜ ÷ Aˢ = π ÷ 4"])
    ],practice(tr("한 변이 8 cm인 정사각형을 여러 작은 정사각형으로 나누고 각각 내접원을 그렸어요. 원 넓이의 합을 kπ cm²로 나타내면 k는 얼마인가요?","An 8 cm square is tiled by smaller squares, each with an inscribed circle. If the total circle area is kπ cm², find k.","边长8厘米的正方形分成若干小正方形，每个内切一个圆。圆面积总和为kπ平方厘米，求k。"),16,tr("작은 정사각형 넓이의 합은 64 cm²이고, 원 넓이 합은 그 π÷4배인 16π cm²예요.","The square areas total 64 cm². The circles occupy π÷4 of that area, or 16π cm².","小正方形总面积为64平方厘米。圆共占其π÷4，即16π平方厘米。"))),
    lesson(5,"geometry","intersect-two-viewing-directions",tr("두 관찰 방향에서 본 오른쪽","Find right in two viewing directions","从两个观察方向判断右侧"),tr("동쪽에서 볼 때와 북서쪽에서 볼 때 각각 어느 쪽이 오른쪽인지 생각해요.","Work out which way is right when facing west and when facing southeast.","分别面向西方和东南方，判断观察者的右侧。"),[
      step(tr("동쪽에서 서쪽을 보면 오른쪽은 북쪽이에요","Facing west means north is on the right","面向西时右侧是北方"),
        tr("동쪽 관찰자는 서쪽을 향해요. 깃대 끝이 오른쪽이면 밑부분보다 북쪽에 있어요. 아래로 기운 두 보기를 지워요.","From the east, face west. The tip is to your right, so it has moved north of the base. Eliminate the two downward choices.","从东边观察要面向西，右侧为北。杆顶相对底部向北，排除下面两个选项。"),[75,488,631,742],
        [rect(121,627,225,728),rect(322,627,428,728)],[]),
      step(tr("북서쪽에서 보면 남서쪽이 오른쪽이에요","Facing southeast means southwest is on the right","面向东南时右侧是西南方"),
        tr("북서쪽 관찰자는 남동쪽을 향해요. 오른쪽인 남서 방향으로의 이동이 있어야 해요. 북쪽으로 기운 세 후보 중 서쪽으로 더 크게 움직인 A만 남아요.","From the northwest, face southeast. The tip must have a southwest component. Of the three northward choices, only A moves farther west than north.","从西北观察要面向东南，右侧是西南。三个偏北选项中，只有A向西分量大于向北分量。"),[73,499,629,619],
        [rect(120,507,225,614),line(173,558,142,541)],[])
    ],practice(tr("동쪽에 선 사람이 서쪽을 보고 있어요. 물체가 북쪽으로 3 m 이동하면 오른쪽으로 몇 m 움직인 것으로 보이나요?","Someone east of an object faces west. If the object moves 3 m north, how many metres does it move to the observer’s right?","观察者在物体东侧朝西。物体向北移3米，在观察者看来它向右移几米？"),3,tr("서쪽을 보면 오른쪽이 북쪽이에요. 따라서 오른쪽으로 3 m예요.","Facing west, the right-hand direction is north. It moves 3 m to the right.","面朝西方时右侧是北方，所以向右移动3米。"))),
    lesson(6,"geometry","compare-volumes-of-two-rolled-cylinders",tr("직사각형을 말아 만든 두 원기둥의 부피 비","Compare the volumes of two rolled cylinders","比较长方形卷成的两个圆柱体积"),tr("긴 원기둥에서는 높이가 X, 밑면의 둘레가 Y예요.","For the taller cylinder, the height is X and the base circumference is Y.","较高的圆柱高为X，底面周长为Y。"),[
      step(tr("높이와 밑면의 둘레가 서로 바뀌어요","Height and base circumference trade places","圆柱的高和底面周长互换"),
        tr("긴 원기둥은 높이 X와 둘레 Y예요. 짧은 원기둥은 높이 Y, 둘레 X예요. 반지름은 둘레를 2π로 나눈 값이에요.","The tall cylinder has height X and circumference Y. The short one has height Y and circumference X. Radius is circumference divided by 2π.","高圆柱的高和周长分别为X、Y，矮圆柱则为Y、X。半径等于周长除以2π。"),[78,427,648,540],
        [line(84,478,623,478)],["r₁ = Y ÷ (2π)","r₂ = X ÷ (2π)"]),
      step(tr("둘레는 제곱하고 높이는 한 번 곱해요","Square the circumference and multiply by height","周长平方后乘以高"),
        tr("부피는 밑넓이와 높이의 곱이에요. 공통인 값을 지우면 부피 비는 XY²：YX²이고 약분하면 Y：X예요.","Volume is base area times height. Cancelling the common factor gives XY²：YX², which simplifies to Y：X.","体积等于底面积乘高。约去公因数，体积比为XY²：YX²，化简得Y：X。"),[78,581,638,705],
        [rect(274,596,348,630)],["X × Y² : Y × X² = Y : X"])
    ],practice(tr("18 cm×6 cm 종이를 두 방향으로 말아 원기둥을 만들어요. 짧은 원기둥의 부피는 긴 원기둥 부피의 몇 배인가요?","Roll an 18 cm by 6 cm sheet in the two directions. How many times the tall cylinder’s volume is the short cylinder’s volume?","用18厘米×6厘米纸片沿两个方向卷成圆柱。矮圆柱体积是高圆柱的几倍？"),3,tr("짧은 원기둥의 밑면 둘레가 3배라 밑넓이는 9배, 높이는 3분의 1이므로 부피는 3배예요.","The short cylinder’s circumference is 3 times as large, giving 9 times the area and one third the height. Its volume is 3 times as large.","矮圆柱周长为3倍，底面积为9倍，高度为三分之一，体积即3倍。"))),
    lesson(7,"number","compare-powers-of-a-number-between-zero-and-one",tr("0과 1 사이의 수를 제곱하고 제곱근 구하기","Order powers and roots of a number between 0 and 1","比较0与1之间的数的幂和根"),tr("원의 둘레를 바깥 정사각형의 둘레와 비교하면 π가 4보다 작아요.","Comparing a circle’s circumference to its enclosing square gives π less than 4.","比较圆周与外切正方形的周长，可知π小于4。"),[
      step(tr("0과 1 사이에서는 제곱하면 작아져요","Squaring a number between zero and one makes it smaller","0与1之间的数平方后变小"),
        tr("x＝π÷4이므로 0＜x＜1이에요. 이 범위에서 수를 제곱하면 작아지고 제곱근을 구하면 커져요.","Since x＝π÷4, we have 0＜x＜1. In this interval squaring makes a number smaller and taking its square root makes it larger.","因为x＝π÷4，所以0＜x＜1。在此范围内，平方使数变小，开平方使数变大。"),[75,252,652,334],
        [rect(119,260,181,320)],["0 < x < 1","x⁴ < x² < x"]),
      step(tr("제곱근을 한 번 더 구한 값이 가장 커요","Taking the square root twice gives the largest value","连续开两次平方得到最大值"),
        tr("x의 제곱근도 0과 1 사이예요. 다시 제곱근을 구한 네제곱근이 다섯 보기 중 가장 커요.","The square root of x also lies between 0 and 1. Taking its square root gives the fourth root, the largest choice.","x的平方根也在0与1之间。再开一次平方得四次方根，在五个选项中最大。"),[82,370,598,426],
        [rect(500,376,585,422)],[])
    ],practice(tr("x＝1/16일 때 x의 양의 네제곱근의 역수를 구하세요.","If x＝1/16, find the reciprocal of the positive fourth root of x.","若x＝1/16，求x的正四次方根的倒数。"),2,tr("제곱근은 1/4, 그 제곱근은 1/2이므로 역수는 2예요.","The first square root is 1/4 and the second is 1/2, whose reciprocal is 2.","第一次开平方得1/4，再开平方得1/2，倒数为2。"))),
    lesson(8,"counting","choose-the-last-digit-to-make-a-multiple-of-three",tr("세 자리 수가 3의 배수가 되도록 마지막 숫자 정하기","Choose the last digit for divisibility by 3","定个位数字，使三位数能被3整除"),tr("1·3·5를 3으로 나눈 나머지는 모두 달라요.","The digits 1, 3 and 5 have different remainders modulo 3.","数字1、3、5除以3的余数各不相同。"),[
      step(tr("각 숫자가 서로 다른 나머지를 만들어요","The digits give three different remainders","三个数字给出三个不同的余数"),
        tr("3의 배수인지 확인하려면 각 자리 숫자의 합을 봐요. 1, 3, 5를 3으로 나눈 나머지는 차례로 1, 0, 2예요.","Use the digit sum to test divisibility by 3. The digits 1, 3 and 5 have remainders 1, 0 and 2, respectively.","检验能否被3整除可看各位数字之和。1、3、5除以3的余数依次是1、0、2。"),[80,345,652,419],
        [line(89,407,635,407)],["1 → 1","3 → 0","5 → 2"]),
      step(tr("앞 두 숫자를 정하면 마지막은 하나로 정해져요","The first two digits determine the last one","前两位决定最后一位"),
        tr("앞 두 숫자는 각각 세 가지예요. 어느 조합에서도 합이 3의 배수가 되게 하는 마지막 숫자가 하나씩 있어요. 모두 9개예요.","Each of the first two digits has three choices. For every pair, exactly one last digit makes the sum divisible by 3. There are nine numbers.","前两位各有三种选法。每一组前两位恰有一个末位使数位和为3的倍数，共9个。"),[79,434,583,489],
        [rect(290,442,351,480)],["3 × 3 × 1 = 9"])
    ],practice(tr("2, 4, 6만 반복해 써서 만들 수 있는 네 자리 자연수 중 3의 배수는 몇 개인가요?","How many four-digit numbers made using only 2, 4 and 6 are divisible by 3? Digits may repeat.","只用2、4、6组成四位正整数，数字可以重复。能被3整除的有几个？"),27,tr("앞 세 자리에는 각각 세 가지가 있고 마지막 자리의 나머지는 하나로 정해져요. 3³＝27개예요.","The first three digits each have three choices. The remainder fixes the last digit, giving 3³＝27.","前三位各有三种选法，末位由余数唯一确定，共3³＝27个。"))),
    lesson(9,"geometry","read-a-horizontal-base-and-height-from-coordinates",tr("좌표에서 밑변과 높이 구하기","Read the base and height from coordinates","从坐标读出底和高"),tr("앞의 두 점은 y좌표가 같으므로 그 사이 선분이 가로예요.","The first two points have the same y-coordinate, so their segment is horizontal.","前两点纵坐标相同，连接它们的线段是水平的。"),[
      step(tr("가로 밑변은 2p, 세로 높이는 2q예요","The horizontal base is 2p and the height is 2q","水平底为2p，高为2q"),
        tr("밑변의 두 끝에서 x좌표를 빼면 3p−p＝2p예요. 위 꼭짓점에서 밑변까지 y좌표의 차는 3q−q＝2q예요.","The x-coordinates of the base endpoints differ by 3p−p＝2p. The top vertex is 3q−q＝2q above the base.","底边两端横坐标之差是3p−p＝2p，顶点离底边的纵坐标差为3q−q＝2q。"),[80,309,627,372],
        [line(86,342,603,342)],["3p − p = 2p","3q − q = 2q"]),
      step(tr("밑변과 높이를 곱한 뒤 반으로 나눠요","Use half the product of base and height","底乘高再除以2"),
        tr("삼각형의 넓이는 2p×2q÷2＝2pq예요.","The area is 2p×2q÷2＝2pq.","三角形面积为2p×2q÷2＝2pq。"),[82,421,594,490],
        [rect(293,443,366,479)],["2p × 2q ÷ 2 = 2pq"])
    ],practice(tr("좌표가 (2,1), (10,1), (6,6)인 삼각형의 넓이를 구하세요.","Find the area of the triangle with vertices (2,1), (10,1) and (6,6).","求顶点为(2,1)、(10,1)、(6,6)的三角形面积。"),20,tr("가로 밑변은 8, 높이는 5이므로 넓이는 8×5÷2＝20이에요.","The horizontal base is 8 and the height is 5, giving 20.","水平底长8，高为5，面积是20。"))),
    lesson(10,"algebra","match-an-intercept-then-subtract-the-line",tr("포물선과 직선의 교점으로 직선의 식 찾기","Identify a line from two intersections with a parabola","通过直线与抛物线的交点确定直线方程"),tr("두 그래프가 y축에서 만나는 점의 y좌표는 c예요.","The shared point on the y-axis has y-coordinate c.","两图像在y轴上交点的纵坐标是c。"),[
      step(tr("직선의 y절편은 c예요","The line has y-intercept c","直线在y轴上的截距为c"),
        tr("포물선에 x＝0을 대입하면 y＝c예요. 직선도 그 점을 지나므로 상수항이 c인 A와 D를 비교해요.","At x＝0, the parabola gives y＝c. The line passes through that point as well, leaving choices A and D.","令x＝0，抛物线给出y＝c。直线也经过此点，所以只需比较常数项为c的A与D。"),[219,253,492,532],
        [rect(397,338,425,379),line(409,286,409,510)],["x = 0 → y = c"]),
      step(tr("다른 교점이 있으므로 기울기는 b가 될 수 없어요","A second intersection rules out slope b","另一个交点排除斜率b"),
        tr("y＝bx＋c를 포물선 식에서 빼면 ax²가 남아요. a는 0이 아니므로 두 식이 같아지는 곳은 x＝0뿐이에요. 그림엔 다른 교점도 있으므로 D예요.","Subtract y＝bx＋c from the parabola: the difference is ax². Since a is nonzero, equality occurs only at x＝0. The graph shows a second crossing, so choose D.","抛物线减去y＝bx＋c只剩ax²。a不为0，两式只在x＝0相等。图中还有另一个交点，所以选D。"),[215,313,491,533],
        [rect(274,452,303,481),rect(397,339,425,378)],["(ax² + bx + c) − (bx + c) = ax²"])
    ],practice(tr("포물선 y＝x²＋2x＋3과 직선 y＝2x＋3의 서로 다른 교점은 몇 개인가요?","How many distinct intersections do y＝x²＋2x＋3 and y＝2x＋3 have?","抛物线y＝x²＋2x＋3与直线y＝2x＋3有几个不同交点？"),1,tr("두 식을 빼면 x²＝0이라 x＝0에서만 만나요.","Subtracting gives x²＝0, so they meet only at x＝0.","两式相减得x²＝0，只有x＝0处相交。"))),
    lesson(11,"number","count-odd-divisors-by-the-power-of-two",tr("약수 중 홀수가 차지하는 비율","Find the fraction of divisors that are odd","求奇数因数占全部因数的比例"),tr("7!에서 2가 몇 번 곱해지는지 세어요.","Count how many factors of 2 occur in 7!.","数出7!一共含几个因数2。"),[
      step(tr("2는 모두 네 번 곱해져요","There are exactly four factors of 2","恰有四个因数2"),
        tr("2와 6은 2를 한 개씩, 4는 두 개 가져요. 따라서 7!에 들어 있는 2의 지수는 4예요.","The numbers 2 and 6 supply one factor each and 4 supplies two. The exponent of 2 in 7! is 4.","2和6各贡献一个因数2，4贡献两个，因此7!中2的指数是4。"),[79,579,625,674],
        [line(86,621,619,621)],["1 + 2 + 1 = 4"]),
      step(tr("2의 지수 다섯 가지 중 0일 때만 홀수예요","Only exponent 0 gives an odd divisor","五种指数中只有0产生奇数因数"),
        tr("홀수 부분을 고정하면 2의 지수는 0부터 4까지 다섯 가지예요. 그중 지수가 0인 약수만 홀수이므로 전체의 1/5이에요.","For each fixed odd part, the exponent of 2 can be 0 through 4. Only exponent 0 makes the divisor odd, so the fraction is 1/5.","固定奇数部分后，2的指数可取0至4。只有指数为0的因数是奇数，故比例为1/5。"),[75,653,590,711],
        [rect(395,658,470,702)],["1/5"])
    ],practice(tr("12의 양의 약수 중 홀수인 약수는 몇 개인가요?","How many positive divisors of 12 are odd?","12有几个正的奇数因数？"),2,tr("12＝2²×3이므로 홀수인 약수는 1과 3 두 개예요.","Since 12＝2²×3, the odd divisors are 1 and 3.","12＝2²×3，奇数因数是1和3，共两个。"))),
    lesson(12,"algebra","add-pairs-of-open-intervals",tr("열린구간에서 고른 두 수의 합","Add numbers drawn from open intervals","求两个开区间内所选数的和"),tr("A의 두 구간과 B의 두 구간을 하나씩 짝지어요.","Pair each interval in A with each interval in B.","把A中的每个区间与B中的每个区间配对。"),[
      step(tr("합의 양 끝은 두 구간의 양 끝을 더해요","Add lower endpoints and upper endpoints","分别相加两区间的下端点和上端点"),
        tr("예를 들어 (0,1)과 (1,2)의 합은 (1,3)이에요. 양 끝은 포함되지 않아요. 1보다 크고 3보다 작은 값은 두 수에 같은 양을 더해 만들 수 있어요.","For (0,1) and (1,2), the sums range from 1 to 3 without endpoints. Every interior value is reached by adding the same amount to each lower endpoint.","例如(0,1)与(1,2)相加得到(1,3)，不含端点。给两个左端点各加相同的量，能得到区间内任意值。"),[77,325,638,400],
        [line(89,371,616,371)],["(0, 1) + (1, 2) → (1, 3)"]),
      step(tr("가능한 합은 세 열린구간에 있어요","The possible sums form three open intervals","可能的和分布在三个开区间内"),
        tr("가운데 두 짝은 모두 (3,5), 마지막 짝은 (5,7)이에요. 3과 5는 어느 구간에도 포함되지 않아 세 구간의 합집합을 골라요.","The two middle pairings both give (3,5), and the last gives (5,7). Neither 3 nor 5 is included, so choose the union of the three intervals.","中间两种配对均得(3,5)，最后一种得(5,7)。3与5均不取，选三个开区间的并集。"),[78,453,638,590],
        [rect(80,502,297,544)],["(1, 3) ∪ (3, 5) ∪ (5, 7)"])
    ],practice(tr("a는 열린구간 (2,3), b는 열린구간 (4,6)에 있어요. a＋b가 될 수 있는 정수는 몇 개인가요?","Take a in the open interval (2,3) and b in (4,6). How many integer values can a＋b take?","a在开区间(2,3)，b在开区间(4,6)。a＋b能取几个整数值？"),2,tr("합의 범위는 (6,9)이므로 정수 7, 8 두 개가 가능해요.","The sum ranges over (6,9), which contains the integers 7 and 8.","和的范围是(6,9)，其中的整数为7和8，共两个。"))),
    lesson(13,"algebra","subtract-a-number-from-its-reversed-digits",tr("뒤집은 수와 원래 수의 차 나타내기","Subtract a number from its digit reversal","求倒序数与原数之差"),tr("백의 자리와 일의 자리를 문자로 두고 자리값을 써요.","Name the hundreds and units digits and write their place values.","设百位和个位数字，用位值写出原数与倒序数。"),[
      step(tr("십의 자리 항은 서로 지워져요","The tens terms cancel","十位项相消"),
        tr("백의 자리 a, 십의 자리 b, 일의 자리 c라 하면 뒤집은 수와의 차는 99(c−a)예요. 그 차가 99이므로 c는 a보다 1 커요.","Let a, b and c be the hundreds, tens and units digits. Reversal increases the number by 99(c−a). Hence c is one more than a.","设百位、十位、个位为a、b、c，倒序数减原数得99(c−a)。因此c比a大1。"),[78,304,647,401],
        [line(91,373,603,373)],["(100c + 10b + a) − (100a + 10b + c) = 99(c − a)","c − a = 1"]),
      step(tr("백의 자리 8가지와 십의 자리 10가지예요","Eight hundreds digits and ten tens digits","百位有8种，十位有10种"),
        tr("a가 1부터 8까지면 c는 2부터 9까지 정해져요. b는 0부터 9까지 자유로우므로 8×10＝80개예요.","For a from 1 to 8, c is fixed from 2 to 9. The tens digit b is unrestricted, so there are 8×10＝80 numbers.","a可取1至8，对应的c为2至9。b可取0至9，所以共有8×10＝80个。"),[81,444,597,512],
        [rect(393,455,462,497)],["8 × 10 = 80"])
    ],practice(tr("세 자리 수의 숫자를 뒤집으면 원래 수보다 198 커져요. 이런 세 자리 수는 몇 개인가요?","Reversing a three-digit number makes it 198 larger. How many such three-digit numbers are there?","一个三位数倒序后比原数大198。这样的三位数有几个？"),70,tr("일의 자리는 백의 자리보다 2 커요. 백의 자리 1–7과 십의 자리 0–9를 고르면 70개예요.","The units digit is 2 greater than the hundreds digit. There are seven choices for the hundreds and ten for the tens, giving 70.","个位比百位大2。百位7种，十位10种，共70个。"))),
    lesson(14,"counting","maximize-odd-sums-by-arranging-parities",tr("홀짝 배열로 연속한 세 수의 합 만들기","Arrange odd and even numbers to maximize odd sums","排列奇偶数，使连续三数的奇数和最多"),tr("세 수의 합은 홀수가 하나 또는 세 개일 때 홀수예요.","A triple sums to an odd number when it contains one or three odd terms.","三个数中恰有一个或三个奇数时，和为奇数。"),[
      step(tr("998개의 합이 모두 홀수일 수는 없어요","All 998 sums cannot be odd","998个和不可能全是奇数"),
        tr("연속한 두 합에서 공통인 두 수를 빼면 세 칸 떨어진 두 수의 홀짝이 같아야 해요. 세 칸마다 반복하면 홀수는 333개나 334개, 또는 1000개여서 500개가 될 수 없어요.","If every triple were odd, adjacent triples would force terms three places apart to share parity. The period would give 333 or 334 odd entries, or 1000. It cannot give 500.","若每组三数和都为奇数，相邻两组会迫使相距三位的数同奇偶。这样奇数只能有333、334或1000个，不能有500个。"),[77,308,644,398],
        [line(86,369,640,369)],["S₂ − S₁ = a₄ − a₁","1000 − 3 + 1 = 998"]),
      step(tr("두 배열을 이어서 짝수인 합을 하나만 만들어요","Join two patterns to leave just one even sum","连接两种排列，仅留下一个偶数和"),
        tr("홀·짝·짝을 250번 반복하고 남은 홀수 250개를 붙여요. 경계에서 마지막 짝수와 첫 두 홀수를 더할 때만 짝수가 되므로 홀수 합은 997개예요.","Repeat odd-even-even 250 times and append 250 odds. Only the triple of the last even and first two appended odds has an even sum, leaving 997 odd sums.","把奇、偶、偶重复250次，再接上250个奇数。只有最后一个偶数与接上的头两个奇数成组时为偶数，所以有997个奇数和。"),[69,441,626,508],
        [rect(78,455,146,498)],["998 − 1 = 997"])
    ],practice(tr("홀수 4개와 짝수 4개를 한 줄에 놓아요. 연속한 세 수의 합 중 홀수인 것은 최대 몇 개인가요?","Arrange four odd and four even numbers in a row. At most how many consecutive triples have odd sum?","把四个奇数和四个偶数排成一行。连续三数的和最多有几个奇数？"),5,tr("여섯 합이 모두 홀수라면 홀짝이 세 칸마다 반복되어 홀수가 네 개일 수 없어요. 홀짝짝, 홀짝짝, 홀홀로 놓으면 다섯 개예요.","Six odd sums would force parity to repeat every three places, which cannot fit four odd numbers. The pattern OEE OEE OO gives five odd sums.","若六个和全为奇数，奇偶性就每三位重复，不可能恰有四个奇数。用奇偶偶、奇偶偶、奇奇可得到五个。"))),
    lesson(15,"geometry","cancel-interior-sides-by-subtracting-perimeters",tr("안쪽 변을 지워 큰 삼각형의 둘레 구하기","Cancel inner sides to find the outer perimeter","消去内部边，求大三角形周长"),tr("안쪽의 둘레 15와 13인 삼각형의 변이 각각 어느 삼각형과 겹치는지 보세요.","Find which other triangles share sides with the triangles of perimeter 15 and 13.","找出周长为15和13的两个三角形的每条共边。"),[
      step(tr("바깥쪽 다섯 삼각형의 둘레를 더해요","Add the perimeters of the five outside pieces","先加外侧五个三角形的周长"),
        tr("둘레가 10, 11, 9, 12, 20인 삼각형을 더하면 62예요. 이 합에 큰 삼각형의 바깥 변이 한 번씩 들어가요.","The triangles of perimeters 10, 11, 9, 12 and 20 sum to 62. This counts every boundary side once.","周长10、11、9、12、20相加得62。大三角形的每条外边都恰算一次。"),[170,248,553,449],
        [[[181,435],[261,263],[525,435],[181,435]]],["10 + 11 + 9 + 12 + 20 = 62"]),
      step(tr("겹치는 안쪽 변을 한 번씩 빼요","Subtract each interior side once","每条内部边减去一次"),
        tr("두 안쪽 삼각형의 여섯 변이 앞에서 함께 센 안쪽 변이에요. 둘레 15와 13을 빼면 큰 삼각형의 둘레 34가 남아요.","The six sides of the two inside triangles are the interior sides already counted. Subtract their perimeters, 15 and 13, to leave 34.","两个内部三角形的六条边正是已计入的内部边。减去15和13，剩下大三角形周长34。"),[171,248,550,452],
        [[[225,343],[327,305],[248,435],[225,343]],[[298,355],[392,350],[313,435],[298,355]]],["62 − 15 − 13 = 34"])
    ],practice(tr("같은 배열에서 큰 삼각형에 닿은 다섯 조각의 둘레 합은 90이고, 안쪽 두 삼각형의 둘레는 18과 22예요. 큰 삼각형의 둘레를 구하세요.","In the same layout, the five outer pieces have a combined perimeter of 90 and the two inner pieces have perimeters 18 and 22. Find the outer perimeter.","在相同拼法中，外侧五块的周长和是90，内侧两块的周长为18和22。求大三角形的周长。"),50,tr("앞의 합에 같이 들어간 안쪽 변을 빼면 90−18−22＝50이에요.","Subtract the internal sides already counted: 90−18−22＝50.","减去已计入的内部边：90−18−22＝50。"))),
    lesson(16,"number","factor-the-sum-of-digit-products",tr("자리 숫자의 곱을 모두 더하기","Add digit products by factoring","用分配律求数位数字乘积之和"),tr("십의 자리가 같은 수끼리 묶으면 일의 자리 합을 먼저 구할 수 있어요.","Group numbers with the same tens digit so their units digits can be added first.","按十位数字分组，先加个位数字。"),[
      step(tr("십의 자리 하나마다 일의 자리 합은 45예요","Each tens digit pairs with a units sum of 45","每个十位对应的个位数字和都是45"),
        tr("십의 자리를 a로 고정하면 a×0부터 a×9까지예요. 곱의 합은 a×(0＋1＋…＋9)＝45a예요.","With tens digit a, the products run from a×0 to a×9. Their sum is a×(0＋1＋…＋9)＝45a.","十位固定为a时，乘积从a×0到a×9，和为a×(0＋1＋…＋9)＝45a。"),[80,372,646,467],
        [line(82,443,611,443)],["0 + 1 + 2 + … + 9 = 45"]),
      step(tr("십의 자리 합도 45이고 100은 0을 더해요","The tens also sum to 45 and 100 contributes zero","十位数字和也是45，100的乘积为0"),
        tr("십의 자리 1부터 9까지의 합은 45예요. 100의 자리 숫자 곱은 0이라서 전체는 45×45＝2025예요.","The tens digits from 1 to 9 also sum to 45. The product for 100 is zero, so the total is 45×45＝2025.","十位1至9的和也是45。100的各位数字乘积为0，故总和为45×45＝2025。"),[76,490,596,618],
        [rect(80,503,166,540)],["45 × 45 + 0 = 2025"])
    ],practice(tr("20부터 39까지 각각의 십의 자리와 일의 자리를 곱한 다음 모두 더하면 얼마인가요?","For each number from 20 through 39, multiply the tens digit by the units digit. Find the sum of the products.","把20至39每个数的十位数字与个位数字相乘，再求这些乘积的和。"),225,tr("십의 자리는 2와 3이고 각각 일의 자리 합 45를 곱해요. (2＋3)×45＝225예요.","For tens digits 2 and 3 the units sum is 45 each time. The total is (2＋3)×45＝225.","十位2和3分别乘个位数字和45，得(2＋3)×45＝225。"))),
    lesson(17,"algebra","balance-two-row-and-two-column-totals",tr("가로 두 줄과 세로 두 줄의 합 비교","Balance two row totals against two column totals","比较两行总和与两列总和"),tr("둘째·넷째 행의 합과 둘째·넷째 열의 합이 같아요. 겹치는 네 칸을 찾아요.","Rows 2 and 4 have the same combined sum as columns 2 and 4. Find the four cells they share.","第2、4行之和等于第2、4列之和。找出共同的四格。"),[
      step(tr("두 행과 두 열에서 공통 네 칸을 지워요","Cancel the four cells shared by both totals","消去两组共有的四格"),
        tr("두 행과 두 열은 각각 같은 합을 두 번씩 더한 것이에요. 겹치는 빈칸 네 곳을 양쪽에서 빼도 합은 같아요.","Both totals add the common line sum twice. Cancel the four shared cells from both sides; the remaining totals still match.","两组都是把每行或每列的相同总和加两次。两边消去共同的四格后，余下的和仍相等。"),[231,286,482,509],
        [rect(245,334,455,377),rect(245,416,455,459),rect(282,289,330,503),rect(365,289,412,503)],[]),
      step(tr("남은 행의 합은 78, 열의 합은 68＋?예요","The remaining totals are 78 and 68 plus the unknown","余下行和为78，列和为68加问号"),
        tr("행에 남은 수는 20, 21, 2, 24, 5, 6이에요. 열에 남은 수는 16, 25, 4, 22, 1과 물음표예요. 78−68＝10이에요.","The remaining row entries total 78. The column entries 16, 25, 4, 22 and 1 total 68, leaving 78−68＝10 for the unknown.","行里剩下的数合计78。列里已知数16、25、4、22、1合计68，所以问号是78−68＝10。"),[233,292,476,513],
        [rect(365,461,411,501)],["78 = 68 + ?","78 − 68 = 10"])
    ],practice(tr("합이 모두 같은 격자에서 두 행과 두 열을 골랐어요. 공통 칸을 빼고 나니 두 행의 합은 44, 두 열의 알려진 값의 합은 37이에요. 두 열에 남은 빈칸 하나의 값은 얼마인가요?","In a grid with equal row and column sums, select two rows and two columns. After removing their overlaps, the row total is 44 and the known column total is 37. What is the one missing column entry?","每行每列总和都相等。选两行两列，去掉公共格后，行合计44，列的已知数合计37。列中剩下的一个未知数是多少？"),7,tr("공통 칸을 뺀 두 합이 같으므로 44−37＝7이에요.","The remaining totals are equal, so the missing entry is 44−37＝7.","去掉共同格后总和相等，未知数为44−37＝7。"))),
    lesson(18,"counting","count-crossing-orders-that-hold-a-knot",tr("줄이 교차하는 순서로 매듭 찾기","Find the crossing orders that make a knot","按交叉处的上下顺序找出打结情形"),tr("줄 한쪽 끝부터 따라가며 교차점에서 줄이 위와 아래 중 어느 쪽을 지나는지 기록해요.","Follow the string from one end and record whether it passes over or under at each crossing.","从绳子一端沿绳追踪，记录每次交叉时从上面还是下面经过。"),[
      step(tr("동전마다 줄의 위아래 순서가 두 가지예요","Each coin hides one of two crossing orders","每枚硬币下有两种交叉顺序"),
        tr("세 동전 아래에서 어느 줄이 위로 가는지 정해요. 각 동전에서 두 가지가 있으므로 같은 가능성의 배치가 여덟 가지예요.","Choose which strand is on top under each of the three coins. Two choices at each give eight equally likely arrangements.","三枚硬币下分别确定哪一股绳在上。每处有两种，共八种等可能排法。"),[217,290,487,520],
        [rect(255,411,305,468),rect(327,331,371,377),rect(388,410,439,467)],["2 × 2 × 2 = 8"]),
      step(tr("위와 아래가 번갈아 나오는 두 배치만 매듭이 돼요","Only the two alternating orders hold a knot","只有上下交替的两种排法会打结"),
        tr("줄을 따라 위·아래가 번갈아 나오면 세 고리가 서로 걸려요. 같은 쪽이 연달아 나오면 그 고리부터 풀려요. 두 교대 배치이므로 확률은 1/4이에요.","Tracing the string, alternating over and under traps all three loops. Two successive overs or unders let a loop slide free. The two alternating cases give probability 1/4.","沿绳追踪，上下交替时三个绳圈相互扣住。若连续两次同在上或下，绳圈可先滑开。两种交替情形，概率为1/4。"),[229,299,480,516],
        [rect(255,412,307,469),rect(325,329,373,377),rect(388,411,439,467)],["↑ ↓ ↑ ↓ ↑ ↓","↓ ↑ ↓ ↑ ↓ ↑","2/8 = 1/4"])
    ],practice(tr("같은 줄 그림에서 위쪽 동전 아래 줄의 위아래 순서를 먼저 정했어요. 나머지 두 동전의 두 가지 순서가 각각 같은 확률로 나올 때 매듭이 될 확률을 소수로 쓰세요.","Fix the crossing order at the top coin in the same diagram. The other two have equally likely crossing orders. Give the knot probability as a decimal.","同一绳图中，先固定上方硬币处的交叉顺序。其余两处的两种顺序各等可能。用小数表示打结概率。"),0.25,tr("남은 배치는 네 가지이고 그중 교대 순서가 되는 것은 한 가지예요. 1/4＝0.25예요.","The four remaining arrangements include exactly one alternating order. Thus 1/4＝0.25.","剩余有四种排法，只有一种交替，故1/4＝0.25。"))),
    lesson(19,"functions","relate-remaining-paper-to-the-squares-of-radii",tr("남은 종이 양과 두께의 그래프","Relate the paper left on a roll to its thickness","把剩余纸量与纸卷厚度的图像联系起来"),tr("옆에서 보면 종이는 두 원 사이의 고리예요. 남은 종이의 길이가 같은 양만큼 줄 때 바깥 반지름은 어떻게 바뀌나요?","From the side the paper is an annulus. As equal lengths are removed, how does the outer radius change?","从侧面看，纸卷是一个圆环。每次抽出相同长度，外半径怎样变化？"),[
      step(tr("종이의 단면적은 풀린 길이만큼 일정하게 줄어요","The cross-sectional area decreases at a constant rate","纸卷截面积随抽出长度均匀减少"),
        tr("두께가 일정한 종이를 x만큼 풀면 단면적은 그에 비례해 줄어요. 안쪽 반지름은 일정하므로 바깥 반지름의 제곱이 일정하게 감소해요.","Unrolling equal lengths removes equal cross-sectional areas. The core radius stays fixed, so the square of the outer radius decreases at a constant rate.","每抽出等长的纸，减少的截面积相等。内半径固定，因此外半径的平方均匀减少。"),[162,253,553,395],
        [rect(460,298,523,369),line(224,347,454,347)],["R² − r² = a − bx"]),
      step(tr("반지름이 작을 때 두께가 더 빠르게 줄어요","The roll thins faster as it becomes smaller","纸卷越小，厚度下降越快"),
        tr("바깥 반지름이 작을수록 같은 넓이를 잃을 때 반지름은 더 많이 줄어요. 처음 완만하고 끝에 더 가파르게 내려가는 E가 맞아요.","At a smaller radius, losing the same area requires a larger drop in radius. Choose E, which decreases gently at first and more steeply near the end.","外半径越小，减少相同面积时半径降得越多。选起初平缓、后来更陡的E。"),[59,685,639,825],
        [rect(270,690,438,817)],[])
    ],practice(tr("심을 뺀 나머지 종이의 단면적이 바깥 반지름의 제곱에 비례한다고 해요. 반지름이 8 cm에서 4 cm가 됐다면 단면적은 처음의 몇 퍼센트인가요?","Suppose the remaining cross-sectional paper area is proportional to the square of the outside radius. When the radius goes from 8 cm to 4 cm, what percent of the original area remains?","设剩余纸的截面积与外半径的平方成正比。外半径由8厘米降至4厘米，截面积为原来的百分之几？"),25,tr("반지름이 절반이면 제곱은 1/4이므로 넓이는 25%예요.","Halving the radius leaves one quarter of its square, or 25% of the area.","半径减半，平方为原来的1/4，即25%。"))),
    lesson(20,"geometry","locate-a-square-corner-using-constant-slope",tr("한 직선 위의 점으로 정사각형의 변 구하기","Use collinearity to find the third square’s side","用三点共线求第三个正方形的边长"),tr("첫 두 정사각형의 변은 6과 4예요. P에서 T로 갈 때 가로로 6, 아래로 2만큼 움직여요.","The first two squares have sides 6 and 4. From P to T, move 6 across and 2 down.","前两个正方形边长为6和4。从P到T横移6、下移2。"),[
      step(tr("직선의 가로 세 칸마다 세로로 한 칸 내려가요","The line drops one unit for every three across","直线每向右三单位便下降一单位"),
        tr("세 번째 정사각형의 변을 s라 하면 T에서 X까지 가로로 4＋s, 아래로 s예요. P, T, X가 한 직선에 있어 3s＝4＋s, 따라서 s＝2예요.","Let s be the third side. From T to X the run is 4＋s and the drop is s. The same slope gives 3s＝4＋s, so s＝2.","设第三个正方形边长为s。T到X右移4＋s、下移s。斜率相同得3s＝4＋s，所以s＝2。"),[188,266,534,457],
        [[[234,318],[354,318],[354,357],[467,392]]],["6 : 2 = (4 + s) : s","3s = 4 + s","s = 2"]),
      step(tr("보조선으로 나눈 넓이를 빼요","Subtract areas using the same baseline","用同一条底线将面积相减"),
        tr("바닥에서 X로 올린 수선의 발을 H라 해요. 사각형 PSHX에서 삼각형 PSV와 VHX를 빼면 PXV예요. 계산하면 48−30−2＝16이에요.","Drop X to H on the baseline. Subtract triangles PSV and VHX from trapezium PSHX. The difference is 48−30−2＝16.","从X向底线落垂足H。用梯形PSHX面积减去三角形PSV与VHX，得48−30−2＝16。"),[190,270,539,464],
        [[[234,318],[234,437],[467,437],[467,392],[234,318]],line(234,318,433,437),line(433,437,467,392)],["(6 + 2) × 12 ÷ 2 = 48","48 − 30 − 2 = 16"],[[475,451,"H"]])
    ],practice(tr("같은 배치에서 첫 두 정사각형 변이 8과 6이에요. 왼쪽 위 P, 둘째 정사각형의 왼쪽 위 T, 셋째 정사각형의 오른쪽 아래 X가 한 직선에 있으면 셋째 정사각형의 변은 얼마인가요?","In the same layout the first two sides are 8 and 6. If P, T and X are collinear as in the diagram, find the third square’s side length.","同样的摆法中，前两个正方形边长为8和6。若P、T、X如图共线，求第三个正方形的边长。"),2,tr("P부터 T까지 가로 8에 아래로 2예요. T부터 X까지 가로 6＋s에 아래로 s이므로 4s＝6＋s, 따라서 s＝2예요.","From P to T the run is 8 and the drop is 2. From T to X they are 6＋s and s, so 4s＝6＋s and s＝2.","P到T右移8、下移2，T到X右移6＋s、下移s。因此4s＝6＋s，得s＝2。"))),
    lesson(21,"functions","find-preimages-of-the-zeros-of-a-function",tr("합성함수가 0이 되는 x 찾기","Find inputs that make the composite function zero","找出令复合函数为零的自变量"),tr("바깥쪽 f가 0이 되려면 안쪽 f(x)가 f의 영점 중 하나여야 해요.","For the outer f to give zero, the inner f(x) must equal one of the zeros of f.","外层f要等于0，内层f(x)必须是f的一个零点。"),[
      step(tr("함수 f의 영점은 −4, −2, 2, 4예요","The zeros of f are −4, −2, 2 and 4","f的零点是−4、−2、2、4"),
        tr("그래프가 x축과 만나는 네 점을 읽어요. 이제 f(x)가 이 네 값 중 어느 하나가 되는 x를 세면 돼요.","Read the four x-intercepts. Next count the inputs whose function values are any of these four numbers.","读出四个横轴交点。接下来数出函数值等于这四个值之一的所有自变量。"),[189,265,535,535],
        [rect(220,417,247,445),rect(280,417,306,445),rect(406,417,431,445),rect(468,417,495,445)],["f(x) = −4, −2, 2, 4"]),
      step(tr("수평선과 만나는 점은 0, 2, 4, 2개예요","The horizontal levels meet the curve 0, 2, 4 and 2 times","四条水平线分别相交0、2、4、2次"),
        tr("y＝−4는 그래프 아래예요. y＝−2, y＝2, y＝4에서 각각 2, 4, 2개를 세어요. 높이가 다른 교점은 x가 겹치지 않아 총 8개예요.","The level −4 is below the graph. At levels −2, 2 and 4 there are 2, 4 and 2 intersections. These levels cannot share an input, so there are eight solutions.","y＝−4在图像下方。y＝−2、2、4分别有2、4、2个交点。不同高度的交点不共用输入值，共8个解。"),[184,264,545,547],
        [line(199,493,515,493),line(199,368,515,368),line(199,306,515,306)],["0 + 2 + 4 + 2 = 8"])
    ],practice(tr("f(x)＝x²−1일 때 f(f(x))＝0을 만족하는 서로 다른 실수 x는 몇 개인가요?","For f(x)＝x²−1, how many distinct real x satisfy f(f(x))＝0?","若f(x)＝x²−1，f(f(x))＝0有多少个不同的实数解？"),3,tr("안쪽 값이 −1 또는 1이면 돼요. x²−1＝−1은 해가 0 하나이고, x²−1＝1은 해가 두 개예요. 모두 세 개예요.","The inside must be −1 or 1. The first gives x＝0, and the second gives two square roots of 2 with opposite signs. There are three.","内层值为−1或1。前者给x＝0，后者给两个互为相反数的根，共3个。"))),
    lesson(22,"number","filter-a-remaining-number-using-multiples-of-three",tr("남은 수를 3의 배수 조건으로 좁히기","Use a multiple-of-three condition to find the number left","用3的倍数条件确定剩下的数"),tr("두 사람이 지운 수의 합을 작은 쪽부터 s와 2s로 두세요.","Call the two deleted sums s and 2s.","把两人删去的数之和分别记为s和2s。"),[
      step(tr("지워진 수의 합은 3의 배수예요","The deleted total is a multiple of three","删去的总和是3的倍数"),
        tr("처음 합은 63이에요. 지운 합이 3s이므로 남은 수도 3의 배수예요. 후보는 9와 15예요.","The original total is 63. The deleted total is 3s, so the remaining number is a multiple of three. The candidates are 9 and 15.","原数总和为63，删去的总和为3s，剩下的数是3的倍数，只可能是9或15。"),[75,368,658,510],
        [line(85,405,596,405)],["63 − r = 3s"]),
      step(tr("9를 남기면 두 묶음의 합이 18과 36이에요","Leaving 9 gives groups of 18 and 36","剩9时两组和为18与36"),
        tr("15가 남으면 16을 만드는 세 수가 필요해요. 가장 큰 수가 10이면 남은 두 수의 합 6이 불가능하고, 9 이하면 가능한 합이 16과 달라요. 9가 남으면 1＋2＋15＝18이 돼요.","Leaving 15 would require a triple totalling 16. With maximum 10 the other pair cannot total 6, and no triple of the smaller entries totals 16. Leaving 9 works: 1＋2＋15＝18.","若剩15，需要三个数和为16。最大数为10时另两数不能和为6，最大数不超过9时也无解。剩9可取1＋2＋15＝18。"),[75,544,595,601],
        [rect(194,549,236,583)],["63 − 15 = 3 × 16","63 − 9 = 18 + 36"])
    ],practice(tr("1, 3, 4, 7, 8, 12, 15 중 한 수를 남기고 나머지를 세 수씩 나눴더니 한 묶음의 합이 다른 묶음의 두 배예요. 남긴 수는 무엇인가요?","Leave one of 1, 3, 4, 7, 8, 12 and 15. Split the rest into two triples with one sum double the other. Which number is left?","从1、3、4、7、8、12、15中留一个，其余分成三数一组的两组，一组和是另一组的两倍。留下哪个数？"),8,tr("전체는 50이므로 남은 수는 3으로 나눈 나머지가 2여야 해요. 유일한 8을 남기면 3＋4＋7＝14, 1＋12＋15＝28이에요.","The total is 50, so the lone number must leave remainder 2 modulo 3. Only 8 does, and the sums 14 and 28 are possible.","总和50，剩数除以3余2，只有8符合。两组可为3＋4＋7＝14与1＋12＋15＝28。"))),
    lesson(23,"functions","use-the-multiplicative-function-rule-on-adjacent-inputs",tr("곱셈 관계에서 이웃한 함수값의 비","Use the function rule to find ratios of consecutive values","用函数的乘法关系求相邻函数值之比"),tr("f(n＋1)을 f(n)과 f(1)로 나타내요.","Write f(n＋1) in terms of f(n) and f(1).","用f(n)与f(1)表示f(n＋1)。"),[
      step(tr("이웃한 함수값의 비는 모두 2예요","Every consecutive ratio is 2","每个相邻函数值之比都是2"),
        tr("f(n＋1)＝f(n)f(1)＝2f(n)이에요. f(1)이 양수이고 두 배씩 커지므로 f(n)으로 나눌 수 있어요. 그 비는 항상 2예요.","Since f(n＋1)＝f(n)f(1)＝2f(n), positive values keep doubling. Dividing by f(n) gives 2 for every term.","f(n＋1)＝f(n)f(1)＝2f(n)。从正数f(1)一直翻倍，每个分母都非零，比值均为2。"),[82,360,646,470],
        [line(89,392,607,392)],["f(n + 1) = 2 × f(n)"]),
      step(tr("2를 2020번 더하면 4040이에요","2020 copies of 2 give 4040","2020个2相加得4040"),
        tr("분모에는 f(1)부터 f(2020)까지 한 번씩 나와요. 항이 2020개이므로 합은 4040이에요. 보기에 이 수가 없어 E를 골라요.","There is one term for each denominator from f(1) to f(2020). The sum is 4040. That value is absent from the listed numbers, so choose E.","分母从f(1)到f(2020)各出现一次。2020项合计4040。数值选项中没有4040，选E。"),[69,489,643,626],
        [rect(272,569,440,617)],["2020 × 2 = 4040"])
    ],practice(tr("같은 곱셈 관계를 만족하고 f(1)＝3이에요. f(2)÷f(1)부터 f(6)÷f(5)까지의 다섯 항을 더하면 얼마인가요?","The same multiplication rule holds and f(1)＝3. Find the sum of the five ratios from f(2)÷f(1) to f(6)÷f(5).","仍满足相同的乘法关系，且f(1)＝3。求从f(2)÷f(1)到f(6)÷f(5)这五项的和。"),15,tr("이웃한 함수값은 언제나 3배이므로 다섯 항의 합은 5×3＝15예요.","Each consecutive ratio is 3, so the five terms total 15.","每个相邻比值为3，五项合计15。"))),
    lesson(24,"counting","match-each-adult-with-one-child-across-two-photos",tr("두 사진의 자리로 어미와 새끼 짝짓기","Match mothers and young using the two photos","用两张照片配对母袋鼠与幼崽"),tr("한 어미 옆에 두 사진에서 서로 다른 새끼가 있어요. 그러면 두 사진을 합쳐 그 어미는 최대 한 번 맞아요.","Each mother has a different child next to her in each photo, so she can match at most once across the two.","每只母袋鼠两张照片旁边的幼崽不同，因此最多有一张照片配对正确。"),[
      step(tr("모든 어미가 두 사진 중 한 번씩 맞아요","Each mother must match exactly once","每只母袋鼠恰好在一张照片中配对正确"),
        tr("왼쪽 2명과 오른쪽 3명을 합하면 5명이에요. 한 어미가 두 번 맞을 수 없으므로 각 어미의 새끼는 두 사진 중 하나에 있어요.","Two left matches and three right matches total five. No mother can match twice. Thus each mother must match one of her two pictured children.","左图2对、右图3对，共5对。每只母袋鼠最多配对一次，因此各自的幼崽必在两图之一。"),[77,319,650,446],
        [rect(89,343,346,437),rect(359,343,621,437)],["2 + 3 = 5"]),
      step(tr("A와 C는 같은 사진에서 골라야 해요","A and C must match in the same photo","A与C必须在同一张照片配对"),
        tr("A와 C 옆에는 b와 d만 있어요. 서로 다른 새끼를 얻으려면 둘 다 왼쪽이나 둘 다 오른쪽이어야 해요. 같은 이유로 B, D, E도 세 어미가 한 사진을 골라야 해요.","Only b and d appear beside A and C. To keep them distinct, both choose left or both choose right. Likewise the e–a–c choices force B, D and E onto one photo.","A和C只有b、d可选，要各得一个就得同选左图或右图。同理，e、a、c的对应关系使B、D、E也必须同选一张。"),[78,289,648,435],
        [rect(93,348,171,397),rect(261,348,344,397),rect(363,348,442,397),rect(530,348,616,397)],[]),
      step(tr("세 어미가 맞는 오른쪽 사진에서 D 옆이 a예요","The three right matches put a beside D","右图三对中，a在D旁边"),
        tr("왼쪽의 두 자리는 A, C이고 오른쪽의 세 자리는 B, D, E예요. 오른쪽 사진에서 새끼 a가 D 옆에 있어요.","A and C are the two left matches; B, D and E are the three right matches. The child a is beside D in the right photo.","A、C在左图配对，B、D、E在右图配对。右图中幼崽a在D旁边。"),[77,302,649,441],
        [rect(406,395,481,438)],[])
    ],practice(tr("어미가 네 마리이고 두 사진에서 각 어미 옆의 새끼가 달라요. 첫 사진에서 두 마리가 맞고 두 번째 사진에서도 두 마리가 맞으면, 두 사진 어디에서도 제 새끼 옆에 없는 어미는 몇 마리인가요?","Four mothers have different neighbours in the two photos. Exactly two match in each photo. How many mothers match in neither photo?","四只母袋鼠在两图旁边的幼崽各不同。两图各有两对正确。两张都没配对成功的母袋鼠有几只？"),0,tr("맞는 경우가 모두 넷이고 한 어미가 두 번 맞을 수 없어요. 네 어미가 모두 한 번씩 맞아요.","There are four matches and no mother can match twice. Every mother matches once.","共四次正确，每只母袋鼠最多正确一次，所以每只都配对一次。"))),
    lesson(25,"geometry","count-shared-edges-between-polygons",tr("맞닿은 변을 양쪽 면에서 세기","Double-count edges shared by faces","从两侧面重复计数公共边"),tr("그림에서 정사각형 한 면의 네 변에 어떤 도형이 번갈아 붙는지 보세요.","Look at the four neighbours around a square face in the diagram.","观察图中一个正方形面四边相邻的图形。"),[
      step(tr("정사각형은 오각형 두 면과 만나므로 30면이에요","Two pentagons meet each square, giving 30 square faces","每个正方形邻接两个五边形，共30个正方形面"),
        tr("그림의 정사각형 면은 오각형 둘과 삼각형 둘을 번갈아 만나요. 오각형 쪽에서 12×5＝60개의 변을 세면 정사각형마다 두 번씩 세므로 30면이에요.","In the pictured solid a square borders two pentagons and two triangles alternately. Counting the 12×5 shared edges from the pentagons counts each square twice, so there are 30.","图中每个正方形的邻面按五边形和三角形交替排列。五边形共有12×5条共边，每个正方形被计两次，所以有30个。"),[148,327,505,537],
        [rect(230,389,269,425),[[228,389],[220,369],[250,353],[276,373],[269,389],[228,389]],[[230,425],[269,425],[275,455],[250,480],[222,455],[230,425]]],["12 × 5 ÷ 2 = 30"]),
      step(tr("삼각형은 20면이고 전체 합은 50이에요","There are 20 triangles, for a total of 50","有20个三角形面，总和为50"),
        tr("정사각형 쪽에서 30×2개의 삼각형과의 공통 변을 세면 각 삼각형이 세 번씩 들어가요. 삼각형은 20면이고 적힌 수의 합은 60＋20−30＝50이에요.","The squares have 30×2 edges shared with triangles. Each triangle contributes three, so there are 20 triangles. The written total is 60＋20−30＝50.","正方形与三角形共有30×2条边，每个三角形计三次，得20面。所写数字之和为60＋20−30＝50。"),[150,326,515,535],
        [rect(434,363,489,523)],["30 × 2 ÷ 3 = 20","12 × 5 + 20 − 30 = 50"])
    ],practice(tr("한 입체에서 정삼각형 8개가 각각 정사각형 세 개와 만나고, 정사각형은 각각 정삼각형 네 개와 만나요. 정사각형은 몇 개인가요?","Eight triangular faces each border three square faces. Each square borders four triangles. How many square faces are there?","八个三角形面各邻接三个正方形面，每个正方形面邻接四个三角形面。有几个正方形面？"),6,tr("공통 변은 삼각형 쪽에서 8×3＝24개예요. 정사각형마다 네 개씩 세므로 24÷4＝6개예요.","Count 8×3＝24 shared edges. At four per square this gives 24÷4＝6.","共边有8×3＝24条，每个正方形占四条，得24÷4＝6个。"))),
    lesson(26,"counting","classify-circle-triangles-by-three-arc-gaps",tr("원의 세 호 길이로 합동인 삼각형 세기","Classify triangles by three circular gaps","按三段圆弧间隔分类数三角形"),tr("세 꼭짓점 사이의 호를 한 칸 단위로 세면 세 양의 정수의 합이 15예요.","Count the steps along the three arcs between vertices. The three positive counts sum to 15.","把相邻两顶点间的弧用小格计数，三个正整数之和为15。"),[
      step(tr("회전이나 뒤집기는 세 호의 길이만 바꿔 배열해요","Rotations and reflections only reorder the three gaps","旋转与翻转只会改变三个弧长的次序"),
        tr("시작 꼭짓점과 도는 방향을 바꾸면 세 호의 순서를 원하는 대로 바꿀 수 있어요. 길이를 a≤b≤c로 정렬하고 합이 15인 경우만 세어요.","Choosing the starting vertex and direction permutes the gaps in all ways. Sort them as a≤b≤c and count triples summing to 15.","改变起点和绕行方向可得到三段弧的任意排列。令a≤b≤c，数和为15的三元组。"),[227,267,493,520],
        [[[366,299],[262,373],[424,495],[366,299]]],["a + b + c = 15","a ≤ b ≤ c"]),
      step(tr("가장 작은 호 길이별로 7, 5, 4, 2, 1가지예요","The smallest gap gives counts 7, 5, 4, 2 and 1","最短弧对应的数目是7、5、4、2、1"),
        tr("a는 1부터 5까지예요. b는 a부터 (15−a)÷2 이하의 정수이고 c는 남은 수예요. 각 경우를 더하면 19예요.","a ranges from 1 to 5. For each a, let b range from a up to (15−a)÷2, taking integers; c is fixed. Adding the counts gives 19.","a取1至5。固定a后，b从a取至不超过(15−a)÷2的整数，c随之确定。相加得19。"),[75,692,588,747],
        [rect(80,695,149,739)],["7 + 5 + 4 + 2 + 1 = 19"])
    ],practice(tr("원 위에 점 9개를 같은 간격으로 놓았어요. 그중 세 점을 이어 만든 삼각형을 회전과 대칭으로 겹치면 한 종류로 셀 때, 서로 다른 종류는 몇 개인가요?","Put nine equally spaced points on a circle. How many types of triangle are formed by choosing three points, identifying rotations and reflections?","圆周均匀放9个点，任选三点连成三角形。可旋转或翻转重合的算同类，共几种？"),7,tr("세 호 길이의 합은 9예요. 가장 짧은 호가 1, 2, 3이면 각각 4, 2, 1가지로 모두 7이에요.","Gap lengths sum to 9. A smallest gap of 1, 2 or 3 gives 4, 2 or 1 options, respectively, for a total of 7.","三个弧长之和为9。最短弧为1、2、3时分别有4、2、1种，共7种。"))),
    lesson(27,"geometry","compare-triangle-areas-with-equal-heights",tr("높이가 같은 삼각형의 넓이 비교","Compare triangle areas with equal heights","利用等高三角形比较面积"),tr("AB 위 점을 E, AC 위 점을 F, BF와 CE의 교점을 X라 해요. 꼭짓점 C를 공통으로 하는 두 삼각형부터 보세요.","Call the points on AB and AC E and F, and the intersection X. Start with the two triangles that share vertex C.","记AB、AC上的点为E、F，两条线交于X。先看以C为共同顶点的两个三角形。"),[
      step(tr("같은 높이로 넓이가 같으므로 BX＝XF예요","Equal areas and heights give BX＝XF","等高等面积推出BX＝XF"),
        tr("삼각형 BCX와 CFX는 밑변이 같은 직선 BF 위에 있어요. C에서 내린 높이와 넓이 3이 같으므로 BX＝XF예요.","Triangles BCX and CFX have bases on line BF and share the height from C. Both have area 3, so BX＝XF.","三角形BCX与CFX的底同在直线BF上，高相同，面积均为3，所以BX＝XF。"),[223,270,519,508],
        [[[265,466],[390,381],[476,466],[265,466]],line(329,423,476,466)],["3 : 3 = BX : XF"],[[265,403,"E"],[394,368,"F"],[330,408,"X"]]),
      step(tr("같은 선분 쌍을 써서 삼각형 세 개의 넓이를 구해요","Use the equal bases to get three triangle areas","用等长的底求三个三角形的面积"),
        tr("E에서 BF로 잰 높이도 같으므로 BEX와 EFX의 넓이는 각각 1이에요. 그래서 BFE는 2, BCF는 6, BCE는 4예요.","The two triangles with vertex E also have the same height to BF. BEX and EFX each have area 1. Thus BFE, BCF and BCE have areas 2, 6 and 4.","以E为顶点的两个三角形到BF的高也相同。BEX与EFX的面积都为1，所以BFE、BCF、BCE的面积分别为2、6、4。"),[224,270,519,508],
        [[[278,410],[390,381],[265,466],[278,410]],[[278,410],[476,466],[265,466]]],["[BFE] = 1 + 1 = 2","[BCF] = 3 + 3 = 6","[BCE] = 1 + 3 = 4"],[[264,403,"E"],[394,368,"F"],[332,407,"X"]]),
      step(tr("같은 밑변의 비로 전체 넓이를 구해요","Use the same base ratio to find the total area","利用相同的底边比求总面积"),
        tr("전체 넓이를 S라 해요. 꼭짓점을 각각 F와 C로 두면 밑변의 비 BE：BA가 같아서 2÷(S−6)＝4÷S예요. 정리하면 S＝12예요.","Let S be the total area. Comparing bases BE and BA first from F and then from C gives 2÷(S−6)＝4÷S. Solving gives S＝12.","设总面积为S。分别以F、C为顶点比较底边BE与BA，得到2÷(S−6)＝4÷S。解得S＝12。"),[218,278,522,500],
        [line(265,466,306,299),line(265,466,279,410),line(279,410,390,381)],["2 ÷ (S − 6) = 4 ÷ S","2 × S = 4 × (S − 6)","S = 12"],[[262,402,"E"],[394,369,"F"]])
    ],practice(tr("같은 교차선 배치에서 삼각형 BEX, BCX, CFX의 넓이가 차례로 2, 4, 4예요. 삼각형 ABC의 넓이는 얼마인가요?","In the same diagram, the areas of triangles BEX, BCX and CFX are 2, 4 and 4. What is the area of ABC?","在相同的交线图中，三角形BEX、BCX、CFX的面积依次是2、4、4。求ABC的面积。"),24,tr("BX＝XF이므로 BFE의 넓이는 4예요. BCF는 8, BCE는 6이에요. 전체 넓이 S는 4÷(S−8)＝6÷S를 만족해 24예요.","Since BX＝XF, BFE has area 4. BCF has area 8 and BCE has area 6. The total S satisfies 4÷(S−8)＝6÷S, giving 24.","因为BX＝XF，BFE面积为4。BCF面积为8，BCE面积为6。总面积S满足4÷(S−8)＝6÷S，解得24。"))),
    lesson(28,"geometry","unfold-three-reflections-across-two-mirrors",tr("반사된 빛의 경로를 대칭이동해 펴기","Unfold the light path by reflection","用镜面对称展开光路"),tr("거울을 경계로 반사 뒤의 경로를 대칭이동하면 입사선과 한 직선이 돼요.","Reflect the outgoing path across its mirror to continue the incoming ray in a straight line.","把反射后的路径沿镜面对称，就能与入射线接成一条直线。"),[
      step(tr("세 번의 반사를 한 번의 대칭이동으로 합쳐요","Combine the three reflections into one","把三次反射合成一次轴对称"),
        tr("거울 사이 각을 θ라 해요. 마지막 선분부터 OP, OQ, OP 순으로 펴요. 이 세 대칭의 합성은 OQ와 2θ를 이루는 직선에 대한 대칭이에요.","Let the angle between the mirrors be θ. Unfold backwards across OP, OQ and OP. Together these reflect across the image of OQ in OP, which makes angle 2θ with OQ.","设镜面夹角为θ。从末段倒着沿OP、OQ、OP展开。三次合成等于沿OQ关于OP的对称线反射，该线与OQ成2θ。"),[162,364,565,573],
        [[[277,547],[277,500],[343,547],[421,425],[526,425]]],["OP → OQ → OP"],[[289,493,"1"],[348,537,"2"],[429,417,"3"]]),
      step(tr("펴진 끝점은 O 바로 위에 있어요","The unfolded endpoint is directly above O","展开后的终点在O正上方"),
        tr("아래로 향한 마지막 선분이 왼쪽을 향한 수평선이 되므로 대칭축은 OQ와 45°를 이뤄요. OQ의 점 R은 O 바로 위의 R′로 옮겨져요. OR′＝OR＝5이고 빛의 높이도 5예요.","The downward last leg becomes a ray pointing left, so the reflection axis makes 45° with OQ. R reflects to R′ directly above O. Thus OR′＝OR＝5, the height of the incoming ray.","最后朝下的光线展开后朝左，所以对称轴与OQ成45°。R映到O正上方的R′。OR′＝OR＝5，也就是入射线离OQ的高度。"),[141,356,575,599],
        [[[169,549],[169,424],[421,424]],line(169,549,277,549)],["OR′ = OR = 5","d = 5"],[[145,416,"R′"]])
    ],practice(tr("거울 배치와 빛의 경로가 같고 OR이 8 cm라면, 입사선과 OQ 사이 거리는 몇 cm인가요?","In the same mirror arrangement, OR is 8 cm. How many centimetres separate the incoming ray from OQ?","相同的镜面与光路中，OR为8厘米。入射线到OQ的距离是多少厘米？"),8,tr("세 반사를 펴면 R이 O 바로 위로 옮겨져요. 높이는 OR과 같은 8 cm예요.","Unfolding sends R directly above O. Its height equals OR, or 8 cm.","展开后R位于O正上方，高度等于OR，为8厘米。"))),
    lesson(29,"algebra","center-a-quadratics-range-to-minimize-the-largest-absolute-value",tr("절댓값의 최댓값이 작아지도록 이차식 옮기기","Centre the range of a quadratic to minimize its largest absolute value","平移二次式的值域，让绝对值的最大值最小"),tr("k를 더하기 전 이차식의 최솟값과 최댓값을 먼저 찾으세요.","Find the minimum and maximum of the quadratic before adding k.","先求不加k时二次式的最小值和最大值。"),[
      step(tr("원래 이차식은 −1에서 8까지 변해요","The quadratic ranges from −1 to 8","二次式的取值从−1到8"),
        tr("완전제곱식으로 만들면 꼭짓점 x＝1/2에서 −1이에요. 두 끝에서 값을 비교하면 x＝−1일 때 8이 가장 커요.","Completing the square gives the minimum −1 at x＝1/2. Of the two endpoints, x＝−1 gives the larger value, 8.","配方得顶点x＝1/2处最小值−1。比较两端，在x＝−1处得到最大值8。"),[80,282,656,360],
        [line(88,326,639,326)],["4x² − 4x = (2x − 1)² − 1","−1 ≤ 4x² − 4x ≤ 8"]),
      step(tr("두 끝이 0에서 같은 거리가 되도록 옮겨요","Shift the endpoints to equal distances from zero","让两个端点到0的距离相同"),
        tr("k를 더해도 두 끝의 차는 9예요. 0에서 더 먼 끝까지의 거리는 적어도 9/2예요. k＝−7/2로 옮기면 두 끝이 −9/2와 9/2가 되어 이 값에 도달해요.","The range stays 9 units wide. The farther endpoint is at least 9/2 from zero. Taking k＝−7/2 gives endpoints −9/2 and 9/2, attaining that bound.","值域长度仍为9，离0较远的端点至少相距9/2。取k＝−7/2，端点为−9/2和9/2，达到下界。"),[73,413,593,466],
        [rect(190,422,251,459)],["(8 − (−1)) ÷ 2 = 9/2"])
    ],practice(tr("값이 3부터 13까지 변하는 식에 상수 k를 더해요. 절댓값의 최댓값을 가장 작게 만들면 그 최댓값은 얼마인가요?","An expression ranges from 3 to 13. Add a constant k to minimize its maximum absolute value. What is that smallest possible maximum?","某式值域为3到13。加常数k使绝对值的最大值尽可能小。这个最小的最大值是多少？"),5,tr("k＝−8을 더해 두 끝을 −5와 5로 옮겨요. 두 끝의 차는 항상 10이어서 최대 거리는 5보다 작아질 수 없어요.","Shift by −8 so the endpoints are −5 and 5. Their distance stays 10, so the farther one is always at least 5 away.","加−8使端点变为−5和5。两端距离始终为10，较远的一端离0至少5。"))),
    lesson(30,"data","use-a-probability-average-between-two-absorbing-scores",tr("점수 차에 따른 승리 확률","Winning probability at each score difference","按比分差求获胜概率"),tr("A의 점수에서 B의 점수를 뺀 값을 상태로 두고, 한 점을 얻거나 잃을 때를 비교하세요.","Track A’s lead. Compare the states after A wins or loses the next point.","以A比分减B比分为状态，比较A赢下一分和输下一分后的状态。"),[
      step(tr("승리 확률은 양옆 상태의 평균이에요","The probability is the average of the two neighbouring states","获胜概率等于相邻两状态的平均值"),
        tr("A가 이기면 점수 차가 1 커지고, 지면 1 작아져요. 두 경우가 같은 확률이라 현재 승리 확률은 양옆 값의 평균이에요.","A’s lead rises or falls by one with equal probability. The chance of eventual victory is the average of the two neighbouring chances.","A的领先分有相同概率加1或减1。因此最终获胜概率等于相邻两状态的平均值。"),[76,335,657,474],
        [line(89,414,635,414)],["2p(d) = p(d − 1) + p(d + 1)"]),
      step(tr("−3에서 3까지 여섯 번 같은 양만큼 늘어요","The probability increases in six equal steps from −3 to 3","从−3到3，概率分六步等量上升"),
        tr("양옆 차가 같아서 승리 확률은 일정하게 늘어요. 점수 차 −3에서는 0, 3에서는 1이에요. −3에서 1까지 네 칸이므로 승리 확률은 2/3이에요.","The averaging rule makes the increments equal. The endpoints at −3 and 3 have probabilities 0 and 1. A lead of 1 is four of six steps from −3, so the probability is 2/3.","平均关系使相邻概率差相同。−3时概率为0，3时为1。领先1分是从−3起六步中的第四步，概率为2/3。"),[72,492,657,552],
        [rect(187,499,251,544)],["4/6 = 2/3"])
    ],practice(tr("서로 이길 확률이 같은 두 선수가 한 점씩 겨뤄요. 점수 차가 4가 되면 끝나요. A가 2점 앞설 때 A의 승리 확률을 소수로 쓰세요.","Two evenly matched players compete point by point. A four-point lead wins. Give A’s win probability as a decimal when A leads by two.","两人每分获胜的概率相同，领先4分即获胜。A领先2分时，最终获胜概率是多少？用小数表示。"),0.75,tr("−4부터 4까지 여덟 칸이 있고, 2는 왼쪽 끝에서 여섯 칸이에요. 6/8＝0.75예요.","There are eight steps from −4 to 4. A lead of 2 is six steps from the left endpoint, giving 6/8＝0.75.","−4到4共有八步，2离左端六步，所以6/8＝0.75。")))
  ];
});
