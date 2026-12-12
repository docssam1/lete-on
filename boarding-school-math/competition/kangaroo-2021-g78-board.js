(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2021Grade78 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const questionBottoms = [
    794, 747, 434, 612, 556, 770, 644, 851, 767, 700,
    638, 805, 756, 803, 804, 688, 802, 802, 799, 891,
    747, 748, 714, 868, 747, 902, 746, 886, 747, 747
  ];
  const pageEnds = questionBottoms.map((_, index) => index + 1);
  const answers = "AEDBAABEBEDECBDCBCECCDBBDBCDAC";
  const questionFrames = questionBottoms.map(bottom => [40, 161, 677, bottom]);
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"geometry","check-reflection-across-a-diagonal-axis",tr("접었을 때 겹치는 대칭축 찾기","Find a fold line that matches the two sides","找出对折后两侧重合的轴"),tr("원의 테두리뿐 아니라 안에 그려진 선도 모두 겹치는지 확인해요.","Check both the circle and every stroke inside it.","既要看圆的边界，也要看里面的所有线条是否重合。"),[
      step(tr("A의 화살표 몸통을 따라 접어요","Fold A along the shaft of the arrow","沿A的箭杆对折"),
        tr("원의 가운데를 지나고 화살표가 향하는 대각선을 접는 선으로 삼아요. 원의 두 반쪽이 겹쳐요.","Use the diagonal through the centre of the circle along the arrow shaft. The two parts of the circle match.","取沿箭杆经过圆心的斜线作折线，圆的两半重合。"),[74,300,207,391],
        [line(129,373,184,318)]),
      step(tr("화살촉과 가로지르는 짧은 선도 겹쳐요","The arrowhead and short cross-stroke also match","箭头的两边及短横线也重合"),
        tr("화살촉의 두 변은 접는 선을 사이에 두고 서로 겹쳐요. 짧은 선은 접는 선이 이등분하고 수직으로 지나가요. 안팎이 모두 겹쳐 A에 대칭축이 있어요.","The two sides of the arrowhead fold onto each other. The axis is the perpendicular bisector of the short stroke, so that stroke matches too. A has an axis of symmetry.","箭头两边对折后重合，短线段也被这条轴垂直平分。内外都重合，所以A有对称轴。"),[110,301,208,391],
        [line(128,373,185,318),[[156,326],[176,326],[176,346]],line(141,343,159,361)])
    ],practice(tr("네 변의 길이가 같은 정사각형을 한 꼭짓점과 마주 보는 꼭짓점을 잇는 선으로 접어요. 겹치는 절반의 조각은 원래 정사각형의 몇 분의 1인가요? 분모를 쓰세요.","Fold a square along the line joining opposite corners. Write the denominator of the unit fraction for one of the two matching pieces.","沿对顶点连线对折正方形。重合的一半是原正方形的几分之一？写分母。"),2,tr("대각선으로 크기가 같은 두 삼각형이 생기므로 한 조각은 2분의 1이에요.","The diagonal makes two congruent triangles. Each is one half, with denominator 2.","对角线把图形分成两个全等三角形，每块占二分之一，分母为2。"))),
    lesson(2,"geometry","pair-opposite-sectors-of-concentric-circles",tr("중심을 사이에 둔 부채꼴을 짝짓기","Pair sectors opposite across the centre","把圆心两侧相对的区域配对"),tr("원 중심에서 마주 보는 두 부분의 넓이와 색을 비교해요.","Compare areas and shading at opposite positions across the centre.","比较圆心两侧相对位置的面积与颜色。"),[
      step(tr("반 바퀴 돌리면 마주 보는 부분의 넓이는 같아요","A half turn pairs regions of equal area","转半圈可把等面积区域配成一对"),
        tr("같은 띠에서 중심을 사이에 둔 두 조각은 중심각과 안팎의 반지름이 같아요. 따라서 넓이도 같아요.","Opposite regions in the same ring have equal angles and the same inner and outer radii. Their areas are equal.","同一圆环上相对的两块区域，圆心角相等、内外半径相同，面积也相同。"),[193,242,508,560],
        [line(257,305,449,497),line(426,325,281,476),line(215,400,492,402)],["180°"]),
      step(tr("짝마다 한쪽만 색칠되어 전체의 절반이에요","Exactly one of each pair is shaded","每一对只有一块涂色"),
        tr("원과 두 원형 띠에서 마주 보는 두 조각은 짝마다 하나만 색칠되어 있어요. 반 바퀴 돌린 그림이 빈 부분을 정확히 채우므로 색칠한 비율은 50%예요.","In the inner disc and each ring, exactly one region of every opposite pair is shaded. A half turn exchanges shaded and unshaded areas, so 50% is shaded.","内圆和两个圆环上，每组相对区域都恰好一块涂色。转半圈后深浅互换，因此涂色占50%。"),[191,243,509,561],
        [rect(256,311,275,330),rect(433,473,452,492),rect(381,379,398,396),rect(310,405,327,422)],["1/2 = 50%"])
    ],practice(tr("원의 중심을 지나는 세 직선이 원을 여섯 조각으로 나눠요. 서로 마주 보는 두 조각마다 하나만 색칠했다면 색칠한 부분은 전체의 몇 퍼센트인가요?","Three diameters split a disc into six sectors. Exactly one sector of each opposite pair is shaded. What percentage is shaded?","三条直径把圆分成六块。每对相对的区域恰涂一块。涂色占百分之几？"),50,tr("마주 보는 두 조각의 넓이는 같고 그중 하나만 칠했으므로 전체의 절반인 50%예요.","Opposite sectors have the same area. One of each pair is shaded, giving 50%.","每对相对区域等大，且只涂一个，所以涂了整体的50%。"))),
    lesson(3,"number","evaluate-the-denominator-before-dividing",tr("분자와 분모를 각각 계산한 다음 나누기","Evaluate numerator and denominator before dividing","分别算出分子与分母再相除"),tr("분수선 위의 곱과 분수선 아래의 합을 각각 계산해요.","Calculate the product above the fraction bar and the sum below it separately.","分别算出分数线上方的积与下方的和。"),[
      step(tr("분자는 420, 분모는 5예요","The numerator is 420 and the denominator is 5","分子是420，分母是5"),
        tr("분자의 20×21은 420이에요. 분모의 2＋0＋2＋1은 5예요.","The numerator 20×21 equals 420. The denominator 2＋0＋2＋1 equals 5.","分子20×21等于420，分母2＋0＋2＋1等于5。"),[84,271,367,339],
        [rect(265,277,326,301),rect(249,308,338,333)],["420/5"]),
      step(tr("420을 5로 나누면 84예요","Divide 420 by 5 to get 84","420除以5等于84"),
        tr("분수선은 나눗셈을 뜻해요. 420÷5＝84이고, 84×5＝420으로 확인할 수 있어요.","The fraction bar means division. 420÷5＝84; check by multiplying 84×5＝420.","分数线表示除法。420÷5＝84，用84×5＝420检验。"),[74,379,584,428],
        [rect(398,385,465,422)],["420/5 = 84"])
    ],practice(tr("분자는 18×14이고 분모는 3＋0＋1＋2예요. 이 분수의 값은 얼마인가요?","The numerator is 18×14 and the denominator is 3＋0＋1＋2. What is the value?","一个分数的分子是18×14，分母是3＋0＋1＋2。这个分数的值是几？"),42,tr("분자는 252, 분모는 6이므로 252÷6＝42예요.","The numerator is 252 and the denominator is 6, so 252÷6＝42.","分子252、分母6，所以252÷6＝42。"))),
    lesson(4,"counting","bound-the-first-digit-of-an-increasing-run",tr("연속한 네 자리 수의 첫 숫자 범위 구하기","Find the allowed starting digits of an increasing run","确定递增连续数字的首位范围"),tr("첫 숫자를 정하면 나머지 세 숫자가 정해져요. 첫 자리에는 0을 쓸 수 없어요.","The first digit determines the next three. A four-digit number cannot start with 0.","首位数字确定后三位。四位数的首位不能填0。"),[
      step(tr("첫 숫자는 1부터 6까지예요","The first digit can range from 1 to 6","首位可从1取到6"),
        tr("첫 숫자가 1이면 다음은 2, 3, 4예요. 첫 숫자가 6이면 마지막은 9예요. 7부터 시작하면 마지막이 10이 되어 한 자리에 쓸 수 없어요.","Starting at 1 gives 1, 2, 3, 4. Starting at 6 ends at 9. Starting at 7 would end at 10, which is not a single digit.","从1开始得到1、2、3、4，从6开始结尾是9。从7开始会以10结尾，10不能占一位。"),[155,280,553,393],
        [rect(163,292,252,380),rect(460,292,547,380)],["1 2 3 4","6 7 8 9"]),
      step(tr("첫 숫자가 여섯 가지라 수가 여섯 개예요","Six possible starts give six numbers","六个起始数字对应六个数"),
        tr("1, 2, 3, 4, 5, 6을 첫 자리에 한 번씩 놓으면 서로 다른 네 자리 수가 한 개씩 나와요.","Each of the starts 1, 2, 3, 4, 5 and 6 gives exactly one different four-digit number.","分别用1、2、3、4、5、6开头，每个起点都得到一个不同的四位数。"),[152,277,560,399],
        [line(165,385,544,385)],["1234, 2345, 3456","4567, 5678, 6789"])
    ],practice(tr("왼쪽부터 숫자가 하나씩 커지는 연속한 다섯 자리 수는 모두 몇 개인가요?","How many five-digit numbers have consecutive digits that increase from left to right?","有多少个五位数的数字从左到右依次增加1？"),5,tr("첫 숫자는 1부터 5까지예요. 5로 시작해도 마지막이 9이고, 6으로 시작하면 10이 되기 때문이에요.","Starts 1 through 5 work. Starting at 5 ends at 9; starting at 6 would end at 10.","首位可取1至5。从5开始末位是9，从6开始末位会是10。"))),
    lesson(5,"number","find-the-end-pieces-and-use-matching-edges",tr("반듯한 양끝을 정하고 맞물리는 조각 잇기","Find both ends and join matching puzzle edges","确定平直的两端，再拼合相配的边"),tr("왼쪽이 반듯한 2와 오른쪽이 반듯한 2를 먼저 찾아요.","Find the 2 with the flat left edge and the 2 with the flat right edge.","先找左边平直的2和右边平直的2。"),[
      step(tr("왼쪽 끝과 오른쪽 끝은 서로 다른 2예요","A different piece marked 2 sits at each end","两端分别是两块不同的数字2"),
        tr("가운데에 있는 2는 왼쪽이 반듯하므로 첫 조각이에요. 맨 왼쪽에 놓인 2는 오른쪽이 반듯하므로 끝 조각이에요.","The middle 2 has a flat left edge and starts the puzzle. The leftmost 2 has a flat right edge and ends it.","中间的2左边平直，所以放在开头。图中最左的2右边平直，所以放在结尾。"),[197,250,503,313],
        [rect(322,256,381,308),rect(202,256,252,308)],["2 … 2"]),
      step(tr("2−102를 만들어 계산해요","Complete and evaluate 2−102","拼成2−102并计算"),
        tr("첫 조각의 볼록한 오른쪽은 빼기 조각의 오목한 곳에 끼워요. 빼기 다음에는 1, 0, 끝의 2를 이어요. 2−102＝−100이에요.","The first tab fits the socket on the minus piece. Then fit 1, 0 and the last 2 to complete 2−102＝−100.","第一块的凸边嵌入减号的凹口。再依次接1、0和末尾的2，得到2−102＝−100。"),[193,246,504,319],
        [line(350,307,469,307),line(469,308,420,308),line(420,309,290,309),line(290,311,224,311)],["2 − 102 = −100"])
    ],practice(tr("왼쪽 끝 조각이 4이고, 맞는 가장자리를 따라 이으면 빼기 기호, 2, 6 순서예요. 완성된 식의 값은 얼마인가요?","The left-end piece is 4. Following the matched edges adds a minus sign, then 2, then 6. What is the value of the resulting expression?","左端是4。沿相配的接口依次接上减号、2、6。算式的值是几？"),-22,tr("식은 4−26이므로 값은 −22예요.","The expression is 4−26＝−22.","算式为4−26＝−22。"))),
    lesson(6,"geometry","compare-half-volume-to-half-height",tr("높이의 중간까지 담기는 양 비교하기","Compare the volume below the halfway height","比较容器半高以下的容积"),tr("꽃병 다섯 개는 높이와 전체 용량이 같아요. 높이의 중간 아래에 물이 얼마나 담기는지 비교해요.","All the vases have the same height and volume. Compare the volume below the halfway height.","五个花瓶等高且同容积。比较每个花瓶半高以下可容纳多少水。"),[
      step(tr("중간 높이까지가 전체의 절반인 꽃병을 찾아요","Find the vases whose lower halves hold half the volume","找出半高以下正好容一半水的花瓶"),
        tr("B는 단면이 일정해요. C와 E도 위아래가 서로 맞는 모양이에요. 이 세 꽃병에서는 0.5 L를 부으면 중간 높이에 차요.","B has a constant cross-section. C and E have matching upper and lower profiles. Half a litre reaches the halfway height in those three.","B的横截面不变。C、E的上半与下半也对应。三者倒入半升水后都正好到半高。"),[266,289,603,767],
        [line(330,507,371,507),line(520,505,589,505),line(343,687,372,687)],["0.5 L"]),
      step(tr("아래쪽이 좁은 A에서 물이 중간보다 높이 올라가요","The narrow lower half in A makes the water rise above halfway","A的下半较窄，水面超过半高"),
        tr("D는 아래쪽이 넓어 중간 높이까지 절반보다 많이 담겨요. A는 아래가 좁아 중간까지 절반을 담지 못하므로 0.5 L가 중간보다 높이 올라가요.","D’s wide bottom holds more than half before halfway. A’s lower part holds less than half, so half a litre rises above the halfway line.","D下宽，未到半高便能盛超过一半。A下窄，半高以下装不到一半，所以半升会超过半高。"),[83,432,223,763],
        [line(147,505,185,505),line(146,688,205,688)],["1/2"])
    ],practice(tr("높이가 18 cm이고 아래부터 위까지 단면 넓이가 같은 통이 있어요. 물로 통 용량의 반을 채우면 물 높이는 몇 cm인가요?","A container is 18 cm tall and has the same cross-sectional area at every height. If it is half full, how high is the water in centimetres?","容器高18厘米，从底到顶的横截面积不变。装一半容积的水时，水深多少厘米？"),9,tr("단면 넓이가 일정하므로 용량의 반은 높이도 반이에요. 18÷2＝9 cm예요.","Constant cross-section makes half the volume occupy half the height: 18÷2＝9 cm.","横截面积不变，一半的体积对应一半的高度：18÷2＝9厘米。"))),
    lesson(7,"number","group-four-digit-numbers-into-two-digit-pairs",tr("네 자리 수를 두 자리씩 나눠 자릿값으로 더하기","Group four-digit numbers into two-digit blocks","按数位把四位数分成两位数块相加"),tr("ADCB를 AD와 CB로 나누어요. 앞의 AD는 백의 묶음이에요.","Split ADCB into AD and CB. The leading block AD counts hundreds.","把ADCB拆成AD与CB。前面的AD表示多少个百。"),[
      step(tr("일의 묶음과 백의 묶음에 똑같은 두 수가 있어요","The same two blocks appear in the hundreds and units","百位块和个位块中都出现同一对数"),
        tr("ADCB는 AD의 100배에 CB를 더한 수예요. CBAD는 CB의 100배에 AD를 더한 수예요.","ADCB is 100 times AD plus CB. CBAD is 100 times CB plus AD.","ADCB等于AD乘100再加CB。CBAD等于CB乘100再加AD。"),[194,268,483,407],
        [line(396,303,396,322),line(396,326,396,345),rect(368,299,427,345)],["100 × AD + CB","100 × CB + AD"]),
      step(tr("두 자리 묶음의 합 137을 101배 해요","Multiply the two-block sum of 137 by 101","把两位数块的和137乘101"),
        tr("AD＋CB는 AB＋CD에서 일의 자리만 서로 바꾼 합이라 그대로 137이에요. 백의 묶음 137과 일의 묶음 137이므로 13700＋137＝13837이에요.","AD＋CB swaps only the units digits of AB＋CD, so both give 137. Add 137 hundreds and 137 units to get 13837.","AD＋CB只交换了AB＋CD的个位，所以仍等于137。137个百加137个一，得到13837。"),[197,267,480,407],
        [rect(240,300,313,378),rect(354,300,437,374)],["137 × 101 = 13837"])
    ],practice(tr("두 자리 수 26과 43을 앞뒤로 붙여 2643과 4326을 만들어요. 두 수의 합은 얼마인가요?","Join 26 and 43 in each order to get 2643 and 4326. What is their sum?","把26和43按两种顺序拼成2643与4326。两数之和是几？"),6969,tr("두 자리 묶음의 합은 69예요. 같은 합이 백의 묶음과 일의 묶음에 오므로 69×101＝6969예요.","The two blocks sum to 69. There are 69 hundreds and 69 ones, so 69×101＝6969.","两个数块的和是69。69个百加69个一，所以69×101＝6969。"))),
    lesson(8,"geometry","match-the-grey-cubes-on-three-visible-faces",tr("앞면·오른쪽 면·윗면의 회색 위치 비교하기","Match grey cube positions on the front, right and top","比较前面、右面和顶面灰块的位置"),tr("큰 정육면체의 보이는 면에서 회색 쌓기나무가 어디에 있는지 표시해요.","Mark the positions of the grey cubes on the visible faces of the large cube.","标出大正方体可见各面上的灰块位置。"),[
      step(tr("앞면 아랫줄에서 오른쪽 두 칸은 흰색이에요","The front bottom row has two white cells on the right","前面最下排右边两格是白色"),
        tr("앞면 아랫줄에는 왼쪽 한 칸만 회색이에요. A는 오른쪽에도 회색 쌓기나무가 있어 제외해요.","Only the left cell on the front bottom row is grey. A has an extra grey cube on the right of that row.","前面最下排只有左边一格是灰色。A右边还多一块灰块，所以排除A。"),[152,264,311,410],
        [rect(165,360,202,399),rect(200,360,264,399)]),
      step(tr("오른쪽 면에 회색이 놓인 네 칸을 비교해요","Compare the four grey positions on the right face","比较右面四块灰块的位置"),
        tr("오른쪽 면에서 가운데 높이에는 앞과 가운데, 아래 높이에는 가운데와 뒤가 회색이에요. B와 C는 이 배치와 달라요.","On the right face, the middle level is grey at the front and centre. The bottom level is grey at the centre and back. B and C differ.","右面的中层前格与中格是灰色；底层中格与后格是灰色。B和C都不符合。"),[152,265,313,416],
        [[[263,333],[282,314],[282,345],[263,365],[263,333]],[[272,357],[291,338],[291,368],[272,388],[272,357]]]),
      step(tr("윗면에 회색이 하나인 E가 맞아요","E has one grey cube on the top level","E的顶层只有一块灰块"),
        tr("윗면에서 회색인 것은 뒤쪽 왼쪽 한 칸뿐이에요. D는 가장 높은 층에 회색 두 개가 있어 제외돼요. E만 세 면과 일치해요.","The only grey cube on the top level is at back left. D has two cubes on that level. E is the only option that matches all three faces.","顶层只有后排左边一格是灰色。D最高层有两个灰块，只有E符合三个面的情况。"),[270,709,445,842],
        [rect(336,720,377,768)])
    ],practice(tr("3×3×3 정육면체 안에 흰 쌓기나무 7개와 검은 쌓기나무 8개가 있어요. 나머지가 모두 회색이면 회색은 몇 개인가요?","A 3×3×3 cube contains 7 white cubes and 8 black cubes. All others are grey. How many are grey?","3×3×3大正方体有7块白色小方块和8块黑色小方块，其余为灰色。有多少块灰色？"),12,tr("전체 27개에서 흰색 7개와 검은색 8개를 빼면 12개예요.","Subtract 7 and 8 from the total of 27 to get 12.","总共27块，减去7块白色和8块黑色，得12块灰色。"))),
    lesson(9,"number","find-the-opposite-digit-on-a-ten-position-wheel",tr("숫자판에서 정반대에 있는 숫자 찾기","Find opposite digits on ten-position wheels","找出十格数字转盘上正对的数字"),tr("숫자판 한 바퀴는 열 칸이에요. 반 바퀴가 몇 칸인지 구해요.","There are ten positions in a full turn. Find the number of steps in a half turn.","转盘一周十格，先求半周转几格。"),[
      step(tr("180° 돌리면 다섯 칸 움직여요","A 180° turn moves five positions","转180°就是转五格"),
        tr("한 바퀴는 360°이고 숫자가 열 개예요. 180°는 절반이므로 각 숫자판을 다섯 칸 움직여요.","A full turn is 360° and has ten positions. At 180°, every wheel moves five positions.","一周360°有十格。180°是半周，所以每个转盘都转五格。"),[212,269,485,384],
        [rect(220,297,369,353),rect(393,280,483,377)],["180° = 360° ÷ 2","10 ÷ 2 = 5"]),
      step(tr("6, 3, 4, 8이 1, 8, 9, 3으로 바뀌어요","Six, three, four, eight become one, eight, nine, three","6、3、4、8变成1、8、9、3"),
        tr("각 숫자에서 5만큼 움직여요. 9를 지나면 0부터 다시 세므로 6은 1, 8은 3이에요. 나머지 자리도 돌리면 1893이에요.","Advance each digit by five, wrapping from 9 to 0. Six becomes 1 and eight becomes 3. The four wheels show 1893.","每位前进五格，过9回到0。6变成1，8变成3。四位合起来是1893。"),[276,561,449,656],
        [rect(324,583,441,630)],["6 → 1","3 → 8","4 → 9","8 → 3"])
    ],practice(tr("0부터 9까지 적힌 숫자판 세 개에 395가 보입니다. 각 숫자판을 반 바퀴 돌리면 어떤 세 자리 수가 보이나요?","The three ten-position wheels show 395. What three-digit number appears after turning every wheel halfway around?","三个十格转盘显示395。每个盘都转半周后，显示哪个三位数？"),840,tr("각 숫자가 다섯 칸 움직여요. 3, 9, 5가 각각 8, 4, 0이 되므로 840이에요.","Move each five positions. The digits 3, 9 and 5 become 8, 4 and 0, giving 840.","每位转五格，3、9、5分别变成8、4、0，得到840。"))),
    lesson(10,"number","add-height-differences-along-a-chain",tr("키의 차를 작은 순서부터 이어 더하기","Follow the height differences in order","按顺序累加身高差"),tr("아흐메드부터 아나스까지 키가 커지는 순서로 놓아요.","Put the people in increasing height order, from Ahmed to Anas.","从艾哈迈德到阿纳斯，按身高从矮到高排列。"),[
      step(tr("아흐메드부터 더 키 큰 사람을 이어 놓아요","Build the chain from shortest to tallest","把人物从矮到高连成一条线"),
        tr("아흐메드보다 바데르가 5 cm 크고 바데르보다 킨다가 10 cm 커요. 킨다보다 달랄이 10 cm 크고, 달랄보다 아나스가 5 cm 커요.","Bader is 5 cm taller than Ahmed; Kinda is 10 taller than Bader. Dalal is 10 taller than Kinda, and Anas is 5 taller than Dalal.","巴德尔比艾哈迈德高5厘米，金达比巴德尔高10厘米，达拉勒比金达高10厘米，阿纳斯比达拉勒高5厘米。"),[93,762,614,854],
        [line(142,802,540,802),...[142,208,341,474,540].map(x=>line(x,791,x,814))],
        ["5, 10, 10, 5"],[[142,785,"A"],[208,785,"B"],[341,785,"K"],[474,785,"D"],[540,785,"N"]]),
      step(tr("두 끝에 있는 사람의 키 차는 30 cm예요","The two ends differ in height by 30 cm","两端的人身高相差30厘米"),
        tr("네 차이가 모두 같은 방향의 증가예요. 5＋10＋10＋5＝30이므로 아흐메드가 아나스보다 30 cm 작아요.","All four differences increase in the same direction. Add 5＋10＋10＋5＝30, so Ahmed is 30 cm shorter than Anas.","四次都是沿同一方向增加。5＋10＋10＋5＝30，所以艾哈迈德比阿纳斯矮30厘米。"),[66,644,646,690],
        [rect(73,655,389,683)],["5 + 10 + 10 + 5 = 30"])
    ],practice(tr("민재보다 하나가 3 cm, 하나보다 유나가 7 cm, 유나보다 준이 4 cm 더 커요. 준은 민재보다 몇 cm 더 큰가요?","Hana is 3 cm taller than Minjae; Yuna is 7 cm taller than Hana; Jun is 4 cm taller than Yuna. How many centimetres taller is Jun than Minjae?","哈娜比敏宰高3厘米，尤娜比哈娜高7厘米，俊比尤娜高4厘米。俊比敏宰高多少厘米？"),14,tr("키 차를 순서대로 더하면 3＋7＋4＝14 cm예요.","Add along the chain: 3＋7＋4＝14 cm.","沿顺序相加：3＋7＋4＝14厘米。"))),
    lesson(11,"number","infer-both-sides-of-a-chocolate-rectangle",tr("떼어 낸 줄로 초콜릿의 가로와 세로 구하기","Infer the rectangle dimensions from the removed strips","用掰下的整条求巧克力长方形的边长"),tr("처음 두 줄의 길이를 구하고 나중에 뗀 줄이 그 줄들과 같은 방향인지 살펴봐요.","Find the length of each of the first two strips, then compare the later strip’s direction.","先求最初两条各有几格，再判断后来的一条方向是否相同。"),[
      step(tr("처음 두 줄은 한 줄에 6칸씩이에요","The first two strips have six squares each","最初两条每条有六格"),
        tr("같은 방향으로 완전히 떼어 낸 두 줄이 모두 12칸이에요. 한 줄은 12÷2＝6칸이에요. 다음 줄은 9칸이므로 다른 방향으로 뗐어요.","The first two complete strips contain 12 in all, or six squares each. The next strip has nine squares, so it runs in the other direction.","最初同向掰下的两整条有12格，每条6格。后来的一条有9格，方向与前两条垂直。"),[144,638,577,870],
        [rect(257,674,305,818),...Array.from({length:5},(_,i)=>line(257,698+24*i,305,698+24*i)),line(281,674,281,818)],
        ["12 ÷ 2 = 6"]),
      step(tr("6줄에서 한 줄을 떼면 5줄이 남아요","Removing one of six rows leaves five","六排去掉一排，还剩五排"),
        tr("나세르가 뗀 뒤의 초콜릿은 한 방향으로 6칸, 다른 방향으로 9칸이에요. 자베르가 9칸짜리 한 줄을 떼어 남은 5줄에는 45칸이 있어요.","After the first cuts, the rectangle is six by nine. Remove the strip of nine to leave five rows of nine, or 45 squares.","最初掰完后，长方形为6×9。再掰下一整排九格，剩五排，每排9格，共45格。"),[144,635,568,881],
        [rect(235,675,451,819),...Array.from({length:5},(_,i)=>line(235,699+24*i,451,699+24*i)),
          ...Array.from({length:8},(_,i)=>line(259+24*i,675,259+24*i,819)),rect(235,675,451,699)],["(6 − 1) × 9 = 45"])
    ],practice(tr("직사각형 초콜릿에서 같은 방향으로 두 줄을 떼니 8칸이에요. 그 뒤 다른 방향으로 7칸짜리 한 줄을 떼었어요. 남은 초콜릿은 몇 칸인가요?","Two parallel strips removed from a chocolate rectangle total 8 squares. Then one perpendicular strip of 7 squares is removed. How many squares remain?","从长方形巧克力上同方向掰下两整条，共8格。再垂直掰下一条7格的，还剩几格？"),21,tr("처음 떼고 나서 한쪽이 4칸, 다른 쪽이 7칸이에요. 7칸짜리 한 줄을 떼면 3×7＝21칸이에요.","After the first cuts the sides are 4 and 7 squares. Remove one row of 7, leaving 3×7＝21 squares.","第一次掰完后长方形是4×7，再去掉一排7格，剩3×7＝21格。"))),
    lesson(12,"number","subtract-filled-weights-to-isolate-one-fifth",tr("두 무게의 차에서 빈 물병의 무게 구하기","Use two filled weights to find the empty jug weight","利用两次盛水重量求空壶重量"),tr("두 경우에 같은 물병을 쓰므로 무게의 차는 더 담긴 물의 무게예요.","The jug is the same in both weighings, so their difference is only the added water.","两次用的是同一个水壶，重量差就是增加的水的重量。"),[
      step(tr("병의 5분의 3을 채우는 물은 180 g이에요","Three fifths of a jug of water weighs 180 g","占壶容积五分之三的水重180克"),
        tr("물의 양은 5분의 1에서 5분의 4로 늘어요. 늘어난 5분의 3의 무게는 740−560＝180 g이에요.","The water increases from one fifth to four fifths. The extra three fifths weighs 740−560＝180 g.","水量从五分之一增加到五分之四。多出的五分之三重740−560＝180克。"),[75,581,645,676],
        [line(92,612,622,612),line(93,641,606,641)],["4/5 − 1/5 = 3/5","740 − 560 = 180"]),
      step(tr("560 g에서 5분의 1만큼의 물 60 g을 빼요","Subtract the 60 g of water from 560 g","从560克中减去五分之一的水60克"),
        tr("5분의 1을 채우는 물은 180÷3＝60 g이에요. 처음 무게 560 g에서 60 g을 빼면 빈 물병은 500 g이에요.","One fifth weighs 180÷3＝60 g. The first weighing was 560 g, so the empty jug weighs 500 g.","五分之一的水重180÷3＝60克。第一次称得560克，减去60克，空壶重500克。"),[72,741,587,802],
        [rect(503,750,579,792)],["180 ÷ 3 = 60","560 − 60 = 500"])
    ],practice(tr("물병의 4분의 1을 물로 채우면 420 g, 4분의 3을 채우면 500 g이에요. 빈 물병의 무게는 몇 g인가요?","A jug weighs 420 g when a quarter full and 500 g when three quarters full. What is the empty jug’s weight in grams?","水壶装四分之一水时重420克，装四分之三水时重500克。空壶重多少克？"),380,tr("4분의 2만큼의 물이 80 g이므로 4분의 1은 40 g이에요. 빈 병은 420−40＝380 g이에요.","The extra two quarters of water weigh 80 g, so one quarter weighs 40 g. The empty jug is 420−40＝380 g.","多出的四分之二水重80克，四分之一重40克，空壶重420−40＝380克。"))),
    lesson(13,"geometry","subtract-corner-squares-and-four-white-triangles",tr("정사각형에서 나머지 넓이를 빼 꽃의 넓이 구하기","Subtract the unshaded regions to find the flower’s area","从正方形面积减去其余部分，求花朵面积"),tr("큰 정사각형과 모서리의 작은 정사각형의 한 변을 먼저 구해요.","Find the side lengths of the large square and the small corner squares.","先求大正方形与角上小正方形的边长。"),[
      step(tr("흰 삼각형 하나의 밑변과 높이는 모두 2 cm예요","Each white triangle has base and height 2 cm","每个白色三角形的底和高都是2厘米"),
        tr("큰 정사각형의 한 변은 4 cm, 작은 정사각형은 1 cm예요. 위쪽 흰 삼각형의 밑변은 4−1−1＝2 cm, 중심까지의 높이도 2 cm예요.","The large square has side 4 cm and the corner squares have side 1 cm. The top triangle has base 4−1−1＝2 cm and height 2 cm to the centre.","大正方形边长4厘米，角上的小正方形边长1厘米。上方白三角形的底为4−1−1＝2厘米，从边到中心的高也是2厘米。"),[233,277,472,514],
        [line(303,296,404,296),line(353,296,353,399)],["4 − 1 − 1 = 2","2 × 2 ÷ 2 = 2"]),
      step(tr("흰 삼각형 넷과 작은 정사각형 넷을 빼요","Subtract the four white triangles and four squares","扣除四个白三角形和四个小正方形"),
        tr("흰 삼각형 넷은 합쳐 8 cm², 작은 정사각형 넷은 4 cm²예요. 전체 16 cm²에서 빼면 노란 꽃은 4 cm²예요.","The four white triangles total 8 cm² and the corners total 4 cm². Subtract both from 16 cm² to leave 4 cm² of yellow.","四个白三角形共8平方厘米，四个小正方形共4平方厘米。从16平方厘米减去两者，黄色部分为4平方厘米。"),[229,275,478,522],
        [rect(250,296,302,347),rect(404,296,455,347),rect(250,450,302,502),rect(404,450,455,502),[[303,296],[353,399],[404,296]]],["16 − 4 × 2 − 4 × 1 = 4"])
    ],practice(tr("넓이가 25 cm²인 정사각형에서 넓이 1 cm²인 정사각형 네 개와 넓이 3 cm²인 삼각형 두 개를 서로 겹치지 않게 잘라 냈어요. 남은 넓이는 몇 cm²인가요?","From a square of area 25 cm², remove four disjoint squares of area 1 cm² each and two disjoint triangles of area 3 cm² each. What is the area left?","从面积25平方厘米的正方形中剪去四个各1平方厘米的小正方形和两个各3平方厘米的三角形，各部分不重叠。还剩多少平方厘米？"),15,tr("전체에서 4×1＋2×3＝10 cm²를 빼면 15 cm²예요.","Remove 4×1＋2×3＝10 cm² from 25 to leave 15 cm².","剪去了4×1＋2×3＝10平方厘米，还剩15平方厘米。"))),
    lesson(14,"number","divide-the-shortfall-among-the-overlaps",tr("줄어든 전체 길이를 겹친 곳에 나누기","Divide the missing length among the joins","把减少的总长度分到各个接缝"),tr("나무판을 겹치지 않고 이었을 때의 길이부터 센티미터로 구해요.","First find the length with no overlaps, in centimetres.","先用厘米算出不重叠时的总长。"),[
      step(tr("겹친 부분 때문에 60 cm가 줄었어요","The overlaps shorten the line by 60 cm","重叠处让总长减少60厘米"),
        tr("나무판 25개의 길이를 더하면 750 cm예요. 실제 길이 6.9 m는 690 cm라서 차는 60 cm예요.","Twenty-five planks give 750 cm before overlaps. The actual length is 6.9 m, or 690 cm, a difference of 60 cm.","25块木板不重叠时共750厘米。实际长6.9米，也就是690厘米，相差60厘米。"),[102,406,599,461],
        [line(122,422,586,422)],["25 × 30 = 750","750 − 690 = 60"]),
      step(tr("일렬인 나무판 25개 사이에는 이음새가 24곳이에요","Twenty-five planks in a row make 24 joins","25块木板排成一列，有24个接缝"),
        tr("첫 나무판을 놓고 한 장 더 놓을 때마다 겹치는 곳이 하나씩 생겨요. 60 cm를 24곳에 똑같이 나누면 2.5 cm예요.","Each plank added after the first creates one overlap. Divide the 60 cm equally among 24 joins to get 2.5 cm.","第一块放下以后，每加一块就多一个重叠处。把60厘米平分到24处，每处2.5厘米。"),[103,409,603,464],
        [rect(168,423,186,445),rect(217,423,236,445),rect(270,423,288,445),rect(471,423,490,445),rect(521,423,539,445)],["25 − 1 = 24","60 ÷ 24 = 2.5"])
    ],practice(tr("길이 20 cm인 종이띠 7개를 일렬로 같은 길이만큼 겹쳐 붙였더니 122 cm가 됐어요. 이음새 한 곳에서 몇 cm씩 겹쳤나요?","Seven 20 cm strips form a row 122 cm long with equal overlaps. How many centimetres long is each overlap?","7条20厘米长的纸带等量重叠接成一列，长122厘米。每处重叠多少厘米？"),3,tr("겹쳐 줄어든 길이는 7×20−122＝18 cm예요. 6곳에 나누면 3 cm예요.","The overlaps remove 7×20−122＝18 cm. Six joins give 3 cm each.","重叠使总长减少7×20−122＝18厘米。六处平分，每处3厘米。"))),
    lesson(15,"geometry","use-the-complement-of-a-central-angle",tr("직각삼각형의 두 예각으로 별 만들기","Use complementary acute angles to build another star","利用直角三角形的两个锐角拼另一颗星"),tr("별 가운데를 한 바퀴 둘러싼 큰 예각 다섯 개의 합은 360°예요.","The five larger acute angles make a full turn at the centre, totalling 360°.","星形中心的五个较大锐角围成一周，和是360°。"),[
      step(tr("별 가운데의 큰 예각은 72°예요","Each larger angle at the centre measures 72°","中心每个较大锐角为72°"),
        tr("서로 같은 각 다섯 개가 한 점을 둘러싸요. 한 각은 360°÷5＝72°예요.","Five equal angles meet at the centre. Each measures 360°÷5＝72°.","五个相同的角围在一个点周围。每个角为360°÷5＝72°。"),[204,278,503,552],
        [[[353,398],[374,406],[384,420],[383,442],[369,456],[347,460],[329,447],[324,427],[335,407],[353,398]]],["360° ÷ 5 = 72°"]),
      step(tr("작은 예각은 18°라 스무 개가 필요해요","The smaller angle is 18°, so twenty triangles fit","较小的锐角是18°，所以需要20个"),
        tr("직각삼각형의 두 예각의 합은 90°예요. 작은 예각은 18°이고 이를 한 바퀴 모으려면 360°÷18°＝20개가 필요해요.","The acute angles of a right triangle sum to 90°. The smaller measures 18°, so a full turn takes 360°÷18°＝20 triangles.","直角三角形的两个锐角之和是90°，较小角为18°。围满一周需要360°÷18°＝20个。"),[209,275,503,550],
        [line(354,285,332,355),line(354,285,354,354),[[352,370],[366,370],[366,384]]],["90° − 72° = 18°","360° ÷ 18° = 20"])
    ],practice(tr("직각삼각형 여섯 개의 큰 예각을 한 점에 모았더니 한 바퀴가 됐어요. 같은 삼각형의 작은 예각을 모아 한 바퀴 만들려면 몇 개가 필요한가요?","The larger acute angles of six identical right triangles make one full turn. How many of their smaller acute angles make one full turn?","六个相同直角三角形的较大锐角围成一周。用这些三角形的较小锐角围一周，需要几个？"),12,tr("큰 각은 60°, 작은 각은 90°−60°＝30°예요. 360°÷30°＝12개예요.","The angles are 60° and 30°. A full turn takes 360°÷30°＝12 copies of the smaller angle.","两锐角分别为60°与30°。围一周需360°÷30°＝12个较小角。"))),
    lesson(16,"geometry","cancel-a-shared-square-length",tr("정사각형의 가로와 세로에서 같은 길이를 이용하기","Use equal widths and heights to find the gap","利用正方形宽与高相等求间距"),tr("넓이가 1인 정사각형의 한 변은 1이에요. 가장 위 작은 정사각형의 한 변을 기준으로 표시해요.","The square of area 1 has side 1. Use the side of the upper small square as your starting length.","面积为1的正方形边长为1。先给最上方小正方形的边长取个字母。"),[
      step(tr("오른쪽 큰 정사각형의 한 변은 기준보다 3 길어요","The right square is three units wider than the reference square","右边大正方形的边比基准长3"),
        tr("맨 위 오른쪽 작은 정사각형의 한 변을 s라고 해요. 왼쪽 위 정사각형 높이는 s＋1, 왼쪽 아래 정사각형 가로는 s＋2예요. 오른쪽 큰 정사각형은 거기서 높이 1만큼 더 높아요.","Let s be the upper-right small square’s side. The upper-left square has height s＋1, the lower-left square width s＋2, and the right square is one unit taller again.","设右上小正方形边长为s。左上高s＋1，左下宽s＋2。右边大正方形又比左下高1。"),[165,227,522,496],
        [line(283,243,342,243),line(183,244,183,343),line(184,481,322,481),line(501,303,501,481)],["s","s + 1","s + 2","s + 3"]),
      step(tr("오른쪽 큰 정사각형의 길이에서 겹친 부분을 빼요","Subtract the overlapping horizontal span","从大正方形边长减去重合部分"),
        tr("h는 오른쪽 큰 정사각형의 가로에서 왼쪽 끝의 s−1만큼을 뺀 길이예요. (s＋3)−(s−1)＝4예요.","The right square’s width is s＋3. The top small square covers s−1 of that span, so h＝(s＋3)−(s−1)＝4.","右大正方形宽s＋3。右上小正方形盖住这段的s−1，所以h＝(s＋3)−(s−1)＝4。"),[253,225,518,379],
        [line(323,305,341,305),line(343,281,499,281)],["(s + 3) − (s − 1) = 4"])
    ],practice(tr("큰 선분의 길이가 x＋7, 겹친 부분의 길이가 x−2예요. 겹치지 않는 부분의 길이는 얼마인가요?","A segment has length x＋7. Its overlapping part has length x−2. What is the length of the part that does not overlap?","一条线段长x＋7，重合部分长x−2。不重合的部分长多少？"),9,tr("전체에서 겹친 부분을 빼면 (x＋7)−(x−2)＝9예요.","Subtract the overlap: (x＋7)−(x−2)＝9.","用全长减重合部分：(x＋7)−(x−2)＝9。"))),
    lesson(17,"number","compare-the-score-to-a-perfect-paper",tr("만점에서 줄어든 점수로 오답과 미응답 수 구하기","Compare with a perfect score to count wrong and blank answers","与满分比较，求答错与没答的题数"),tr("모두 맞혔을 때보다 틀린 한 문제와 비운 한 문제에서 각각 몇 점씩 줄어드나요?","Compared with a correct answer, how many points does a wrong answer lose? How many does a blank lose?","与答对相比，答错一题少几分？不答一题少几分？"),[
      step(tr("만점과 실제 점수 차는 40점이에요","The shortfall from a perfect score is 40 points","实际得分比满分少40分"),
        tr("20문제를 모두 맞히면 140점이에요. 오답 한 문제는 7점 대신 −4점이므로 11점, 미응답은 7점 대신 0점이므로 7점이 줄어요.","Twenty correct answers give 140. Compared with that, a wrong answer lowers the score by 11 and a blank lowers it by 7.","全对得140分。和答对相比，答错一题少11分，不答一题少7分。"),[75,581,654,706],
        [line(88,643,647,643),line(89,670,640,670)],["20 × 7 − 100 = 40","7 − (−4) = 11"]),
      step(tr("오답 세 문제를 빼면 남은 7점은 미응답 한 문제예요","Three wrong answers leave a gap of 7, or one blank","三道错题少33分，剩下7分来自一题没答"),
        tr("틀린 수는 0, 1, 2, 3 중 하나예요. 40에서 11을 그만큼 빼 얻는 40, 29, 18, 7 중 7만 7점씩 딱 나눌 수 있어요.","There can be zero, one, two or three wrong answers. The leftover losses are 40, 29, 18 and 7. Only 7 divides exactly into seven-point blanks.","错题可能有0、1、2、3道。扣掉错题失分后，分别剩40、29、18、7分。只有7能被7整除，所以漏答一题。"),[73,739,579,798],
        [rect(189,751,257,792)],["40 − 3 × 11 = 7","7 ÷ 7 = 1"])
    ],practice(tr("10문제에서 정답은 5점, 오답은 −2점, 미응답은 0점이에요. 38점을 받았다면 비운 문제는 몇 개인가요?","For ten questions, a correct answer earns 5, a wrong answer −2, and a blank 0. A score is 38. How many questions were blank?","十道题，答对得5分，答错得−2分，不答0分。实际得38分，有几道没答？"),1,tr("50점에서 12점 줄었어요. 7점이 줄어드는 오답 한 개와 5점이 줄어드는 미응답 한 개예요.","The score is 12 below 50. One wrong answer loses 7 and one blank loses 5.","比满分50少12分，正好是一道错题少7分和一道没答少5分。"))),
    lesson(18,"geometry","remove-the-fold-width-then-use-the-area-ratio",tr("접힌 부분의 길이를 빼고 두 직사각형 비교하기","Remove the bend length and compare the two rectangles","扣除折角长度，再比较两个长方形"),tr("P와 Q에는 띠의 너비 4와 같은 변이 하나씩 있어요. 접힌 모서리 부분도 따로 표시해요.","P and Q each have a side equal to the strip’s width, 4. Mark the bent corner separately.","P和Q各有一边等于纸带宽4。把折角单独标出来。"),[
      step(tr("두 직사각형에 쓰이는 띠의 길이의 합은 9예요","The two rectangular portions use a combined length of 9","两段长方形所用纸带共长9"),
        tr("접힌 곳을 펴면 띠에서 길이 4인 정사각형 부분이 나와요. 전체 길이 13에서 이 부분을 빼면 P와 Q에 쓰인 길이는 합쳐 9예요.","Unfolding the bend reveals a square of side 4 in the strip. The two rectangular portions share the rest of the length, 13−4＝9.","把折角展开，纸带上有一段边长4的正方形。余下13−4＝9由P、Q两段长方形使用。"),[255,414,466,574],
        [[[382,480],[449,480],[382,548],[382,480]],line(281,554,382,554)],["13 − 4 = 9"]),
      step(tr("P의 길이는 두 몫이므로 x는 6이에요","P takes two of the three shares, so x is 6","P占三份中的两份，所以x为6"),
        tr("띠의 너비가 같으므로 넓이가 두 배인 P의 길이도 Q의 두 배예요. 9를 세 몫으로 나누고 두 몫을 취하면 6이에요.","Both widths are equal, so P’s length is twice Q’s. Split the total length of 9 into three equal shares. P uses two shares, or 6.","两段同宽，P的面积是Q的两倍，所以长度也是两倍。把9分三份，P占两份，长6。"),[264,414,467,576],
        [rect(279,479,383,549),rect(382,427,451,480)],["9 ÷ 3 × 2 = 6"])
    ],practice(tr("너비 3, 길이 18인 띠를 같은 모양으로 접으면 모서리 부분이 길이 3을 써요. 남은 두 직사각형은 너비가 같고 넓이의 비가 2:1이에요. 더 긴 쪽의 길이는 얼마인가요?","An 18-unit strip of width 3 bends the same way. The corner uses length 3. The two rectangles left have the same width and areas in the ratio 2:1. What is the longer length?","宽3长18的纸带按同样方式折弯，折角用去长度3。余下两个长方形同宽，面积比为2:1。较长一段长多少？"),10,tr("남은 길이는 15이고 길이의 비도 2:1이에요. 15÷3×2＝10이에요.","The remaining length is 15 and the length ratio is also 2:1. The longer piece is 15÷3×2＝10.","余下长15，长度比也是2:1，较长段为15÷3×2＝10。"))),
    lesson(19,"number","match-two-equal-fruit-totals",tr("전체 사과 수와 한 사람이 받은 수 비교하기","Match one person’s total with the total apples","比较一人所得总数与苹果总数"),tr("사과와 배의 수의 비, 하산과 릴라가 받은 과일 수의 비를 각각 써요.","Write the apple-to-pear ratio and the Hasan-to-Lila ratio.","分别写出苹果与梨、哈桑与莉拉所得水果的数量比。"),[
      step(tr("하산이 받은 과일 수는 전체 사과 수와 같아요","Hasan’s total equals the total number of apples","哈桑所得水果总数等于苹果总数"),
        tr("사과와 배의 비도, 하산과 릴라가 받은 과일 수의 비도 2:1이에요. 둘 다 전체의 세 몫 중 큰 쪽 두 몫을 비교해요.","Both ratios are 2:1. The original apples and Hasan’s fruit each account for two of the three equal shares.","两个比都是2:1。原有苹果和哈桑所得水果各占总数三份中的两份。"),[75,345,653,453],
        [line(90,389,619,389),line(89,418,638,418)],["2 : 1","2/3"]),
      step(tr("같은 두 수에서 하산의 사과 수를 빼요","Subtract Hasan’s apples from both equal counts","两个相同的数都减去哈桑的苹果数"),
        tr("하산의 전체 과일에서 하산의 사과를 빼면 하산의 배가 남아요. 전체 사과에서 같은 사과를 빼면 릴라의 사과가 남아요. 두 수는 같아요.","Remove Hasan’s apples from his fruit, leaving his pears. Remove the same apples from all apples, leaving Lila’s apples. The two counts are equal.","从哈桑的水果中减去他的苹果，剩他的梨。从全部苹果中减去同一批苹果，剩莉拉的苹果。两者数量相等。"),[71,721,645,788],
        [rect(77,726,327,785)])
    ],practice(tr("상자에 사과 18개와 배 9개가 있어요. 하산이 과일 18개를 가져갔고 그중 배는 7개예요. 나머지를 받은 릴라에게 사과는 몇 개 있나요?","There are 18 apples and 9 pears. Hasan takes 18 fruits, including 7 pears, and Lila takes the rest. How many apples does Lila receive?","箱中有18个苹果和9个梨。哈桑拿走18个水果，其中7个是梨。莉拉拿走剩下的水果，她拿到几个苹果？"),7,tr("하산의 사과는 18−7＝11개예요. 남은 사과는 18−11＝7개예요.","Hasan takes 18−7＝11 apples, leaving 18−11＝7 apples.","哈桑拿了18−7＝11个苹果，剩18−11＝7个。"))),
    lesson(20,"algebra","add-two-detour-equations-to-isolate-a-direct-road",tr("두 우회 거리 식을 더해 직접 가는 길 구하기","Add two detour equations to isolate a road","把两个绕行关系式相加求直达路程"),tr("세 직접 길의 길이를 각각 x, y, z로 두고 우회 경로를 두 길의 합으로 적어요.","Give the three direct road lengths names, and write each detour as the sum of two roads.","将三条直达路分别设为x、y、z，绕行路程写为两条路之和。"),[
      step(tr("두 식을 더하면 업힐과 미들턴 사이의 길이만 남아요","Add the two equations to isolate the Uphill–Middleton road","两式相加，只剩上村到中村的路程"),
        tr("다운엔드에서 업힐까지를 x, 다운엔드에서 미들턴까지를 y, 업힐에서 미들턴까지를 z로 놓아요. 첫 두 조건은 y＋z−x＝1, x＋z−y＝5예요. 더하면 2z＝6이에요.","Let x go from Downend to Uphill, y from Downend to Middleton and z from Uphill to Middleton. The first two detour differences add to 2z＝6.","下村到上村为x，下村到中村为y，上村到中村为z。前两条绕行路程差相加，得到2z＝6。"),[216,339,514,598],
        [line(271,408,309,529),line(376,546,444,512),line(375,392,411,452)],["y + z − x = 1","x + z − y = 5","2z = 6"],
        [[274,469,"x"],[419,550,"y"],[395,411,"z"]]),
      step(tr("세 길은 3 km, 4 km, 6 km예요","The three road lengths are 3, 4 and 6 km","三条路长分别为3、4、6千米"),
        tr("같은 방식으로 첫째와 셋째 조건을 더하면 2y＝8, 둘째와 셋째를 더하면 2x＝12예요. 가장 짧은 길은 3 km예요.","Add the first and third differences to get 2y＝8, and the second and third to get 2x＝12. The shortest road is 3 km.","第一条和第三条路程差相加得2y＝8，第二条和第三条相加得2x＝12。最短的路为3千米。"),[215,337,515,598],
        [line(270,408,310,527),line(376,546,445,512),line(376,390,413,453)],["x + y − z = 7","z = 3, y = 4, x = 6"])
    ],practice(tr("삼각형으로 이어진 세 마을의 길이가 x, y, z km예요. 돌아가는 길과 바로 가는 길의 차가 y＋z−x＝4, x＋z−y＝6 km라면 z는 몇 km인가요?","Three roads form a triangle with lengths x, y and z km. If the detour differences are y＋z−x＝4 and x＋z−y＝6, how long is z in kilometres?","三条路围成三角形，长分别为x、y、z千米。若绕行与直达之差为y＋z−x＝4、x＋z−y＝6，z是多少千米？"),5,tr("두 식을 더해 x와 y를 없애면 2z＝10이므로 z＝5예요.","Adding the two equations cancels x and y: 2z＝10, so z＝5.","两式相加消去x和y，2z＝10，所以z＝5。"))),
    lesson(21,"number","choose-a-denominator-scale-to-double-a-fraction",tr("분수의 값이 두 배가 되도록 분모의 비율 정하기","Find the denominator scale that doubles a fraction","求使分数加倍的分母变化比例"),tr("분자가 40% 늘면 원래 분자의 1.4배가 돼요.","A 40% increase multiplies the numerator by 1.4.","分子增加40%，变为原来的1.4倍。"),[
      step(tr("분자를 1.4배 하면 분수의 값도 1.4배예요","Scaling only the numerator scales the fraction by 1.4","只把分子乘1.4时，分数也乘1.4"),
        tr("먼저 분모를 그대로 두고 분자에 40%를 더해요. 원래의 100%와 더한 40%를 합하면 분자는 140%가 돼요.","Keep the denominator fixed first. The original 100% and the additional 40% make 140%, so the fraction is multiplied by 1.4.","暂时保持分母不变。原来的100%加上40%为140%，分数就变成原来的1.4倍。"),[77,548,641,660],
        [line(93,607,588,607)],["100% + 40% = 140%"]),
      step(tr("분모는 0.7배, 즉 30% 줄여요","Make the denominator 0.7 times as large: a 30% decrease","分母变为原来的0.7倍，即减少30%"),
        tr("분수를 두 배로 만들려면 분자의 배율을 분모의 배율로 나눈 값이 2여야 해요. 분모의 배율은 1.4÷2＝0.7, 줄어든 비율은 30%예요.","The numerator’s scale divided by the denominator’s scale must be 2. The denominator scales by 1.4÷2＝0.7, so it decreases by 30%.","分子的倍数除以分母的倍数要等于2。分母变为1.4÷2＝0.7倍，因此减少30%。"),[72,685,601,740],
        [rect(294,695,369,738)],["1.4 ÷ 2 = 0.7","100% − 70% = 30%"])
    ],practice(tr("분자가 20% 늘었어요. 분수의 값이 원래의 두 배가 되려면 분모를 몇 퍼센트 줄여야 하나요?","The numerator rises by 20%. By what percentage must the denominator decrease to double the fraction?","分子增加20%。要使分数变为原来的两倍，分母要减少百分之几？"),40,tr("분모를 1.2÷2＝0.6배로 만들면 돼요. 원래보다 40% 줄인 값이에요.","Use the denominator scale 1.2÷2＝0.6. This is a 40% decrease.","分母变为1.2÷2＝0.6倍，也就是减少40%。"))),
    lesson(22,"geometry","deduplicate-visible-balls-to-find-the-hidden-label",tr("공을 층별로 한 번씩 세어 가려진 글자 찾기","Count each layer once to find the hidden label","分层去重，找出看不见的字母"),tr("옆면 세 개가 만나는 꼭대기와 모서리는 여러 그림에 반복돼요. 같은 공을 겹쳐 세지 않아요.","The apex and shared edges appear in several views. Count each actual ball once.","顶点和共用棱在多幅图中出现。同一个球只数一次。"),[
      step(tr("위에서 세 층에는 각 글자가 두 개씩 있어요","The top three layers have two of each letter","上面三层中每种字母各有两个"),
        tr("꼭대기는 D 하나예요. 그 아래는 A·B·C이며, 셋째 층은 공유 모서리의 B·D·E와 옆면 가운데의 E·A·C예요. 첫 세 층에는 각 글자가 두 개씩 있어요.","The apex is D; below it are A, B and C. Layer three has B, D and E on edges and E, A and C at face centres. The ten balls give two of each letter.","顶端为D，第二层是A、B、C。第三层棱上为B、D、E，三个面中间是E、A、C。上三层的十球中各字母出现两次。"),[220,331,606,430],
        [line(287,355,547,355),rect(251,363,317,396),rect(383,361,448,396),rect(512,362,577,396),
          rect(270,390,304,425),rect(400,391,434,425),rect(529,391,562,425)],["D","A, B, C","B, D, E + E, A, C"]),
      step(tr("바닥에서 보이는 공 중 D만 하나예요","The visible base balls include only one D","底层可见的球中只有一个D"),
        tr("바닥 꼭짓점은 A·C·D, 세 변의 가운데는 E·C, B·A, E·B예요. D만 하나이고 나머지는 두 개씩이라 보이지 않는 바닥 가운데는 D예요.","The base corners are A, C and D. The other edge balls are E,C; B,A; and E,B. D occurs just once, so the hidden base centre is D.","底层角为A、C、D。三条边的中间分别是E、C；B、A；E、B。只有D出现一次，所以底面中心是D。"),[218,386,610,457],
        [line(240,434,331,434),line(371,434,460,434),line(500,434,592,434)],["A, C, D","D: 1, A, B, C, E: 2"])
    ],practice(tr("쌓은 공에는 A, B, C가 두 개씩 있어요. 보이는 다섯 공에는 A 두 개, B 두 개, C 한 개가 있어요. 숨은 공의 글자가 A면 1, B면 2, C면 3을 써요.","There are two balls each labelled A, B and C. The five visible balls show two As, two Bs and one C. For the hidden label, enter 1 for A, 2 for B or 3 for C.","球上A、B、C各有两个。可见的五球有两个A、两个B和一个C。隐藏球若为A填1、B填2、C填3。"),3,tr("두 번째 C가 가려져 있으므로 3이에요.","The missing ball is the second C, so enter 3.","少的是第二个C，所以填3。"))),
    lesson(23,"algebra","write-a-digit-shift-as-multiplying-by-ten",tr("숫자를 옮겨 쓴 두 수를 자릿값으로 나타내기","Use place value to express shifting digits","利用数位表示数字移位"),tr("가운데 다섯 자리 ABCDE를 한 수로 두고 2를 앞과 뒤에 붙이는 방법을 비교해요.","Treat ABCDE as one number. Compare placing the digit 2 before and after it.","把ABCDE看成一个数，比较把数字2放在前面与放在后面。"),[
      step(tr("앞의 2는 200000, 뒤의 2는 일의 자리예요","A leading 2 adds 200000; a final 2 is in the units place","前面的2表示200000，后面的2在个位"),
        tr("ABCDE를 x라고 하면 2ABCDE는 200000＋x예요. ABCDE2는 x의 각 자리를 왼쪽으로 한 칸 옮긴 뒤 2를 더해 10x＋2가 돼요.","Write x for ABCDE. Then 2ABCDE equals 200000＋x, and ABCDE2 equals 10x＋2 because the digits shift one place left.","设ABCDE为x。2ABCDE是200000＋x，ABCDE2是把x整体左移一位再添2，即10x＋2。"),[77,550,640,629],
        [line(92,590,283,590),line(224,615,347,615)],["3 × (200000 + x) = 10x + 2"]),
      step(tr("옮기기 전의 다섯 자리 수는 85714예요","The five-digit block is 85714","五位数块是85714"),
        tr("양변을 정리하면 7x＝599998이어서 x＝85714예요. 옮긴 수 857142의 각 자리 숫자를 더하면 27이에요.","Rearrange to get 7x＝599998, so x＝85714. Add the digits of 857142 to get 27.","整理得7x＝599998，所以x＝85714。移位后857142的各位数字和为27。"),[68,655,600,707],
        [rect(183,661,242,703)],["7x = 599998","8 + 5 + 7 + 1 + 4 + 2 = 27"])
    ],practice(tr("세 자리 수 1AB에 2를 곱하면 AB8이 돼요. 두 자리 수 AB는 얼마인가요?","Multiplying the three-digit number 1AB by 2 gives AB8. What is the two-digit number AB?","三位数1AB乘2得到AB8。两位数AB是多少？"),24,tr("AB를 x라고 두면 2(100＋x)＝10x＋8이에요. 8x＝192라서 x＝24이고, 124×2＝248로 확인할 수 있어요.","Write x for AB. Then 2(100＋x)＝10x＋8, so 8x＝192 and x＝24. Check: 124×2＝248.","设AB为x，则2(100＋x)＝10x＋8。由8x＝192得x＝24，验算124×2＝248。"))),
    lesson(24,"counting","sum-four-complement-bounds-and-build-an-example",tr("각 색을 빼고 셀 수 있는 최대 수로 전체 상한 구하기","Add bounds for the other colours to cap the total","相加各颜色的补集上限，限制总数"),tr("무엇을 골라도 초록 공이 적어도 하나 들어간다면, 초록 공 없이 고를 수 있는 최대 개수는 몇 개인가요?","If every choice of 27 includes green, how many balls can be non-green at most?","任取27个一定有绿球，那么非绿球最多有几个？"),[
      step(tr("각 색을 제외한 공의 수에는 상한이 있어요","Omitting each colour gives one upper bound","不选每种颜色分别得到一个上限"),
        tr("초록 공 없이 27개를 고를 수 없어 초록이 아닌 공은 26개 이하예요. 같은 이유로 빨강·파랑·노랑이 아닌 공의 수는 각각 24, 21, 16개 이하예요.","At most 26 balls can be non-green. Likewise, the non-red, non-blue and non-yellow counts are at most 24, 21 and 16.","非绿球不超过26个。同理，非红、非蓝、非黄的球分别不超过24、21、16个。"),[75,604,647,789],
        [line(86,670,620,670),line(86,697,634,697),line(87,724,628,724),line(87,753,635,753)],["26, 24, 21, 16"]),
      step(tr("공 하나를 세 번씩 세면 합은 87 이하예요","Each ball is counted three times, at most 87 in all","每个球被数三次，合计最多87"),
        tr("공 하나는 자기 색을 뺀 세 묶음에 들어가요. 합이 26＋24＋21＋16＝87 이하라 전체는 87÷3＝29 이하예요.","Every ball belongs to three of the four non-colour groups. Since their total is at most 87, the box holds at most 87÷3＝29 balls.","每个球属于四组中的三组。四组计数之和最多87，球的总数不超过87÷3＝29。"),[245,369,477,578],
        [rect(268,439,442,567)],["26 + 24 + 21 + 16 = 87","87 ÷ 3 = 29"]),
      step(tr("29개인 상자를 실제로 만들 수 있어요","A box of 29 can meet every condition","总数为29的配法确实可行"),
        tr("초록 3, 빨강 5, 파랑 8, 노랑 13개로 놓아요. 색 하나를 빼고 세면 각각 26, 24, 21, 16개여서 네 조건을 모두 만족해요.","Use 3 green, 5 red, 8 blue and 13 yellow balls. Omitting each colour gives 26, 24, 21 and 16 respectively, so all four conditions hold.","放3绿、5红、8蓝、13黄。分别排除一种颜色后得到26、24、21、16个，四个条件都成立。"),[75,806,615,861],
        [rect(186,810,251,852)],["3 + 5 + 8 + 13 = 29"])
    ],practice(tr("빨강·파랑·노랑 공만 있어요. 어떤 8개를 골라도 빨강, 어떤 9개를 골라도 파랑, 어떤 10개를 골라도 노랑이 적어도 하나 있어요. 공의 수는 최대 몇 개인가요?","A box contains only red, blue and yellow balls. Any 8 include red, any 9 include blue and any 10 include yellow. What is the greatest possible total?","盒中只有红、蓝、黄球。任取8个有红球，任取9个有蓝球，任取10个有黄球。最多有多少个球？"),12,tr("각 색을 뺀 수의 합은 7＋8＋9＝24 이하예요. 각 공을 두 번씩 세므로 최대 12개예요. 빨강 5, 파랑 4, 노랑 3개면 돼요.","The complements total at most 7＋8＋9＝24. Each ball is counted twice, so at most 12. Counts 5, 4 and 3 attain it.","三组非该色球的和最多7＋8＋9＝24。每球被数两次，所以最多12个。红5、蓝4、黄3即可。"))),
    lesson(25,"geometry","count-shared-pentagon-and-hexagon-edges",tr("오각형과 육각형이 만나는 변을 두 방법으로 세기","Count pentagon–hexagon edges in two ways","用两种方法数五边形与六边形共用的边"),tr("검은 오각형의 모든 변은 흰 육각형과 닿아요. 흰 육각형에는 그런 변이 몇 개 있나요?","Every edge of a black pentagon touches a white hexagon. How many such edges does one white hexagon have?","黑五边形的每条边都挨着白六边形。每个白六边形有几条这样的边？"),[
      step(tr("오각형 쪽에서 세면 맞닿은 변이 60개예요","The pentagons give 60 shared edges","从五边形一侧数，共有60条这样的边"),
        tr("검은 오각형 하나는 흰 육각형 다섯 개에 둘러싸여요. 오각형 12개에서 한 변씩 세면 12×5＝60개예요.","Each black pentagon is surrounded by five white hexagons. Counting along each of the 12 pentagons gives 12×5＝60 shared edges.","每个黑五边形周围都是五个白六边形。12个黑五边形共提供12×5＝60条这样的边。"),[216,267,478,508],
        [[[345,349],[383,378],[368,425],[319,423],[305,376],[345,349]]],["12 × 5 = 60"]),
      step(tr("육각형 하나마다 같은 종류의 변이 세 개예요","Each hexagon accounts for three of those edges","每个六边形贡献三条这样的边"),
        tr("흰 육각형 둘레에는 검은 오각형과 흰 육각형이 번갈아 닿아요. 공통 변 60개를 셋씩 나누면 흰 육각형은 20개예요.","A white hexagon borders black and white panels alternately, so it contributes three pentagon edges. The 60 shared edges give 20 hexagons.","白六边形周围黑白板块交替，所以它贡献三条与五边形相接的边。60条边每三个一组，得到20个六边形。"),[216,265,483,510],
        [line(315,296,349,310),line(306,376,346,350),line(269,362,275,322)],["60 ÷ 3 = 20"])
    ],practice(tr("도형 A 8개에서 각 도형이 도형 B와 공유하는 변이 3개씩 있어요. B 하나마다 그런 변이 2개씩이라면 B는 모두 몇 개인가요?","Eight tiles of type A each share three edges with tiles of type B. Each B tile has two such shared edges. How many B tiles are there?","8块A类板块各有3条边与B类相接。每块B有2条这样的边。共有多少块B？"),12,tr("공유 변은 8×3＝24개예요. B의 변을 두 개씩 묶으면 24÷2＝12개예요.","There are 8×3＝24 shared edges. Group them in twos to count 24÷2＝12 B tiles.","共有8×3＝24条共用边。每块B分到两条，所以有24÷2＝12块。"))),
    lesson(26,"number","group-positions-by-the-remainder-after-dividing-by-three",tr("번호를 3으로 나눈 나머지로 색 묶기","Group colours by remainders modulo three","按除以3的余数给颜色分组"),tr("연속한 세 마리의 색이 다르면 첫째와 넷째는 어떤 관계인가요?","If every consecutive group of three has different colours, how must positions one and four be related?","每连续三只都颜色不同，那么第1只和第4只有什么关系？"),[
      step(tr("세 자리 떨어진 캥거루의 색은 같아요","Kangaroos three places apart have the same colour","相隔三位的袋鼠颜色相同"),
        tr("1·2·3번과 2·3·4번은 모두 세 색이 한 번씩 나와요. 두 묶음에 공통인 2·3번을 빼면 1번과 4번의 색이 같아요. 그래서 색은 세 자리마다 반복돼요.","The triples 1–3 and 2–4 both contain all three colours. Their two shared positions leave the same colour at 1 and 4. The pattern repeats every three.","第1至3只与第2至4只都各含三种颜色。去掉共有的第2、3只，第1与第4只同色，所以每隔三位循环。"),[74,535,647,623],
        [line(90,558,641,558),line(89,588,398,588)],["1, 2, 3","2, 3, 4"]),
      step(tr("2, 20, 2021은 같은 색이어야 해요","Positions 2, 20 and 2021 must match","第2、20、2021只必须同色"),
        tr("세 수를 3으로 나눈 나머지는 모두 2예요. 2번과 2021번을 회색으로 적었는데 20번만 파란색이라고 했어요. 오답이 하나라서 20번이 틀렸어요.","All three numbers leave remainder 2. The guesses for 2 and 2021 say grey while 20 says blue. Since only one guess is wrong, it is 20.","这三个数除以3，余数都是2。第2、2021只猜灰色，唯独第20只猜蓝色。只错一次，所以第20只猜错了。"),[73,618,556,750],
        [line(88,644,310,644),line(88,672,322,672),line(88,748,347,748)],["2 = 0 × 3 + 2","20 = 6 × 3 + 2","2021 = 673 × 3 + 2"])
    ],practice(tr("구슬의 색이 빨강·파랑·노랑 순서로 반복돼요. 첫 구슬이 빨강이라면 26번째 구슬은 빨강 1, 파랑 2, 노랑 3 중 어느 번호인가요?","Beads repeat red, blue, yellow, starting with red. What is the colour of bead 26? Enter 1 for red, 2 for blue or 3 for yellow.","珠子按红、蓝、黄循环，从红开始。第26颗是什么颜色？红填1、蓝填2、黄填3。"),2,tr("26＝8×3＋2라 세 색의 두 번째인 파랑이에요.","26＝8×3＋2, so the bead has the second colour, blue.","26＝8×3＋2，落在第二种颜色蓝色。"))),
    lesson(27,"geometry","count-interior-planes-crossed-along-a-space-diagonal",tr("공간 대각선이 가로지르는 내부 경계면 세기","Count internal planes crossed by a space diagonal","数空间对角线穿过的内部分隔面"),tr("작은 정육면체 한 개에서 다음 칸으로 가려면 내부 경계면을 하나 지나야 해요.","Each time the line crosses an internal face it enters another unit cube.","线每穿过一个内部分隔面，就进入下一个小正方体。"),[
      step(tr("세 방향에 내부 경계면이 2개, 3개, 4개 있어요","The three directions have 2, 3 and 4 internal planes","三个方向的内部分隔面有2、3、4个"),
        tr("한 방향에 칸이 n개라면 안쪽 경계면은 n−1개예요. 세 방향의 칸 수는 3, 4, 5라서 내부 경계면은 2, 3, 4개예요.","A row of n cubes has n−1 internal boundaries. The dimensions 3, 4 and 5 give 2, 3 and 4 internal planes.","一个方向排n个小正方体，就有n−1个内部分隔面。三个方向是3、4、5个，因此分隔面有2、3、4个。"),[231,302,471,526],
        [line(259,511,413,511),line(417,369,417,500),line(258,362,295,319)],["3 − 1 = 2","4 − 1 = 3","5 − 1 = 4"]),
      step(tr("처음 칸에 새로 들어간 아홉 칸을 더해요","Add the nine newly entered cubes to the starting cube","起点一格加上之后进入的九格"),
        tr("대각선이 내부 모서리를 지나지 않아서 경계면 두 개를 동시에 통과하지 않아요. 2＋3＋4＝9번 경계를 넘어 처음 칸까지 10개를 지나요.","The line does not pass through internal edges, so no two boundaries are crossed at once. Nine crossings plus the first cube make ten.","对角线不穿过内部小棱，因此不会同时穿过两个分隔面。越过2＋3＋4＝9次边界，加起点一格，共10格。"),[233,300,472,527],
        [line(449,324,258,502)],["1 + 2 + 3 + 4 = 10"],[[442,337,"P"],[270,494,"Q"]])
    ],practice(tr("2×3×5 직육면체의 한 꼭짓점에서 맞은편 꼭짓점으로 선을 그어요. 내부 분할 면 두 개를 동시에 지나지 않으면 작은 정육면체를 몇 개 지나나요?","A line joins opposite corners of a 2×3×5 cuboid. No two internal planes are crossed at the same time. How many unit cubes does it pass through?","连结2×3×5长方体的一对相对顶点。若不同时穿过两个内部分隔面，线穿过几个小正方体？"),8,tr("내부 경계를 1＋2＋4＝7번 지나므로 시작한 칸까지 8개예요.","Crossing 1＋2＋4＝7 internal planes produces eight cubes including the start.","内部分隔面共穿过1＋2＋4＝7次，加起始一格，共8格。"))),
    lesson(28,"counting","count-mixed-and-matching-pairs-from-their-reports",tr("서로를 부른 이름으로 같은 짝과 섞인 짝 구분하기","Use the reports to classify matching and mixed pairs","根据双方的称呼区分同类组和混合组"),tr("영어 지면에서 빠진 수는 20이에요. 아랍어 지문은 거짓말쟁이라고 지목된 사람이 20명이라고 명시해요.","The English line is missing 20. The Arabic text says 20 people were called knaves.","英文漏了数字20。阿拉伯文说明有20人被称为说谎者。"),[
      step(tr("섞인 짝은 두 사람 모두 거짓말쟁이라고 해요","Both people in a mixed pair are called knaves","混合组中两人都被称为说谎者"),
        tr("정직한 사람은 상대를 그대로 거짓말쟁이라고 해요. 거짓말쟁이는 정직한 상대도 거짓말쟁이라고 해요. 같은 유형끼리는 서로를 모두 정직하다고 해요.","In a mixed pair the truthful person calls the liar a knave, and the liar falsely says the same of the truthful person. In a same-type pair both are called knights.","混合组里，诚实者如实称对方为说谎者，说谎者也谎称对方为说谎者。同类组里双方都称对方为诚实者。"),[77,648,648,791],
        [line(89,752,631,752),line(89,780,632,780)],["20 ÷ 2 = 10","2000 ÷ 2 = 1000"]),
      step(tr("정직한 사람끼리 짝지은 것은 다섯 쌍이에요","There are five all-knight pairs","两人都诚实的组有五对"),
        tr("섞인 열 쌍에 정직한 사람이 10명 들어가요. 한 명이 빠졌으므로 남은 정직한 사람은 10명 또는 11명이에요. 두 명씩 같은 짝을 이뤄야 하므로 10명이 남아요.","The ten mixed pairs use ten knights. One person is unpaired, leaving 10 or 11 knights for equal-type pairs. Their count must be even, so there are ten: five pairs.","十个混合组用去十名诚实者。一人未配对，同类组中诚实者剩10或11名。人数必须为偶数，所以有10名，即五对。"),[231,335,481,632],
        [rect(287,349,442,626)],["(21 − 1 − 10) ÷ 2 = 5"]),
      step(tr("같은 유형 천 쌍에서 정직한 다섯 쌍을 빼요","Subtract five knight pairs from the thousand matching pairs","从一千个同类组中减去五个诚实组"),
        tr("정직하다고 지목된 2000명은 같은 유형으로 짝을 이룬 1000쌍이에요. 그중 정직한 두 사람의 다섯 쌍을 빼면 거짓말쟁이끼리는 995쌍이에요.","The 2000 people called knights give 1000 equal-type pairs. Subtract the five all-knight pairs to get 995 all-knave pairs.","2000名被称为诚实者的人组成1000个同类组。去掉五个诚实组，剩995个说谎组。"),[72,821,629,882],
        [rect(397,829,478,870)],["1000 − 5 = 995"])
    ],practice(tr("정직한 사람과 거짓말쟁이를 12쌍으로 짝지었어요. 각자가 상대를 보고 말했더니 6명이 거짓말쟁이라고 지목됐어요. 서로 다른 유형끼리인 짝은 몇 쌍인가요?","Knights and knaves form 12 pairs. Each describes the other person, and six people are called knaves. How many pairs are mixed?","诚实者和说谎者组成12对，每人描述自己的搭档。共有6人被称为说谎者。有几对是混合组？"),3,tr("섞인 짝에서 두 사람 모두 거짓말쟁이라고 지목돼요. 따라서 6÷2＝3쌍이에요.","Each mixed pair produces two knave reports. There are 6÷2＝3 mixed pairs.","每个混合组产生两次‘说谎者’的称呼，所以有6÷2＝3对。"))),
    lesson(29,"counting","fill-forced-matches-in-the-round-robin-table",tr("대진표에서 상대가 하나로 정해지는 경기 채우기","Fill the forced fixtures in the round-robin table","在循环赛表中填入唯一可行的对阵"),tr("A가 방송 경기에서 이미 만나는 세 팀을 표시해요. A가 남은 두 팀을 어느 차례에 만나야 하나요?","Mark A’s three broadcast opponents. Which rounds must contain A’s two remaining matches?","标记A已安排直播的三个对手。A对剩下两队的比赛在哪两轮？"),[
      step(tr("A는 2라운드에 F, 4라운드에 D를 만나요","A faces F in round 2 and D in round 4","A第2轮对F，第4轮对D"),
        tr("A는 1·3·5라운드에 B·E·C와 경기해요. 남은 D·F 중에서 D는 2라운드에 C와 경기하므로 2라운드는 A–F, 4라운드는 A–D예요.","A’s rounds 1, 3 and 5 already have B, E and C. D is playing C in round 2, so the missing A matches are A–F in round 2 and A–D in round 4.","A在第1、3、5轮已对B、E、C。第2轮D对C，所以第2轮必须A对F，第4轮A对D。"),[138,307,570,494],
        [rect(229,322,311,400),rect(394,322,478,400)],[],[[271,429,"A–F"],[436,429,"A–D"]]),
      step(tr("C는 1라운드에 E, 3라운드에 F를 만나요","C plays E in round 1 and F in round 3","C第1轮对E，第3轮对F"),
        tr("2라운드의 남은 경기는 B–E이고 4라운드는 B–C예요. C에게 남은 상대는 E와 F예요. 3라운드의 E는 A와 만나므로 그날 C–F, 1라운드 C–E예요.","The remaining matches in rounds 2 and 4 are B–E and B–C. C now needs E and F. E plays A in round 3, forcing C–F in round 3 and C–E in round 1.","第2轮余下B对E，第4轮余下B对C。C还需对E和F。第3轮E对A，所以第3轮C对F，第1轮C对E。"),[138,307,570,494],
        [rect(146,323,229,443),rect(313,323,394,443)],[],
        [[186,424,"C–E"],[271,424,"A–F"],[271,461,"B–E"],[354,424,"C–F"],[436,424,"A–D"],[436,461,"B–C"]]),
      step(tr("1라운드의 마지막 경기는 D–F예요","D–F is the remaining match in round 1","第1轮剩下的比赛是D对F"),
        tr("1라운드에 A–B와 C–E가 있으므로 남은 두 팀 D와 F가 맞붙어요.","Round 1 already has A–B and C–E. The only teams left to face each other are D and F.","第1轮已有A对B、C对E。只剩D和F，所以它们在第1轮相遇。"),[137,308,574,494],
        [rect(146,322,230,484)],[],
        [[187,425,"C–E"],[187,460,"D–F"],[271,425,"A–F"],[271,460,"B–E"],[354,425,"C–F"],
          [354,460,"B–D"],[436,425,"A–D"],[436,460,"B–C"],[520,425,"B–F"],[520,460,"D–E"]])
    ],practice(tr("A, B, C, D 네 팀이 참가하고 매 라운드 두 경기가 동시에 열려요. 한 차례에 A와 C가 맞붙는다면 B의 상대는 누구인가요? A=1, B=2, C=3, D=4로 답해요.","Four teams A, B, C and D play two matches per round. If A plays C in one round, whom must B play? Enter 1 for A, 2 for B, 3 for C or 4 for D.","A、B、C、D四队每轮同时比两场。若某轮A对C，B的对手是谁？A填1、B填2、C填3、D填4。"),4,tr("경기를 아직 배정받지 않은 두 팀은 B와 D라서 답은 4예요.","The two teams not yet matched are B and D, so enter 4.","还未配对的只有B和D，所以填4。"))),
    lesson(30,"geometry","split-a-quadrilateral-using-equal-bases-on-each-side",tr("삼등분한 변을 밑변으로 삼아 작은 사각형의 넓이 구하기","Use the trisected sides to find the shaded area","利用边的三等分求阴影面积"),tr("K에서 큰 사각형의 네 꼭짓점에 선을 이어요. 같은 변 위의 밑변을 가진 삼각형은 높이가 같아요.","Join K to all four large corners. Triangles whose bases lie on the same side share a height.","从K连到大四边形的四个顶点。以同一边上的线段为底的三角形等高。"),[
      step(tr("같은 변에서 잘라낸 작은 삼각형 세 개의 넓이는 같아요","Each side gives three equal-area triangles","同一边上分出的三个三角形等面积"),
        tr("같은 변에서 나온 삼각형은 밑변과 높이가 각각 같아요. 위·오른쪽·아래·왼쪽 변에서 생긴 한 조각씩의 넓이를 a, b, c, d라 해요.","Triangles along one side have equal bases and the same height. Call one third-base area from the top, right, bottom and left sides a, b, c and d.","同一边上的三角形底和高分别相等。设上、右、下、左各边一个三等分小三角形的面积为a、b、c、d。"),[236,303,485,504],
        [line(397,417,310,349),line(397,417,407,321),line(397,417,452,476),line(397,417,250,476)],
        ["a, b, c, d"],[[326,349,"a"],[427,400,"b"],[405,468,"c"],[274,422,"d"]]),
      step(tr("넓이 10과 18인 부분에는 두 조각씩 있어요","Regions of area 10 and 18 contain two shares of each type","面积10和18的区域由两种小三角形各两块组成"),
        tr("오른쪽 위의 넓이 10은 2a＋2b이고, 왼쪽 아래의 넓이 18은 2c＋2d예요. 반으로 나누면 각각 5와 9가 돼요.","The upper-right area 10 is 2a＋2b. The lower-left area 18 is 2c＋2d. Halving gives 5 and 9.","右上面积10等于2a＋2b，左下面积18等于2c＋2d。各除以2，分别得到5和9。"),[237,302,488,511],
        [rect(378,350,404,380),rect(321,428,354,454),line(397,417,407,321),line(397,417,250,476)],["a + b = 5","c + d = 9"]),
      step(tr("두 합을 더하고 왼쪽 위 넓이 8을 빼요","Add the two sums and subtract the upper-left area of 8","两个和相加，再减左上面积8"),
        tr("왼쪽 위는 a＋d＝8이고 색칠한 곳은 b＋c예요. 5＋9에서 8을 빼면 색칠한 넓이는 6이에요.","The upper left is a＋d＝8, and the shaded region is b＋c. Subtract 8 from 5＋9 to leave 6.","左上为a＋d＝8，阴影部分为b＋c。用5＋9减去8，得阴影面积6。"),[241,289,480,511],
        [[[310,349],[342,340],[397,417],[292,392],[310,349]],[[397,417],[436,424],[452,476],[386,476],[397,417]]],["b + c = 5 + 9 − 8 = 6"])
    ],practice(tr("정사각형의 한 변을 3등분하고, 한 점에서 그 변을 향해 선을 이어요. 그 변을 밑변으로 하는 큰 삼각형의 넓이가 21이면 한 조각의 넓이는 얼마인가요?","One side of a square is split into three equal segments. From one point, join the division points and ends of the side. The full triangle with that side as its base has area 21. What is the area of one piece?","把正方形的一边三等分，从同一点连到这条边的端点和分点。以整条边为底的大三角形面积为21。每小块面积是多少？"),7,tr("밑변과 높이가 각각 같은 세 삼각형이므로 21÷3＝7이에요.","The three triangles have equal bases and a common height. Each has area 21÷3＝7.","三个三角形等底等高，所以每块面积是21÷3＝7。")))
  ];
});
