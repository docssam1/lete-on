(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2022Grade78 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the eight-page Thales Foundation paper.
  const pageEnds = [4, 8, 12, 16, 20, 24, 28, 30];
  const answers = "EBCBCADBACDDEACBDBDBBCDADBACEB";
  const questionFrames = [
    [45,101,659,287], [45,295,651,428], [45,432,658,657], [45,667,638,860],
    [44,88,654,260], [45,273,653,445], [61,470,657,711], [61,740,652,915],
    [62,71,584,145], [62,165,654,324], [62,368,652,704], [62,737,652,891],
    [61,68,659,199], [60,225,648,482], [61,501,655,701], [61,716,655,893],
    [60,78,656,273], [61,274,654,481], [54,506,651,632], [60,634,657,909],
    [61,111,650,303], [62,316,657,455], [62,468,651,637], [61,657,655,903],
    [60,89,657,285], [61,298,652,474], [61,494,654,728], [61,743,651,924],
    [61,71,656,374], [60,391,654,553]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.56 / 708, 842.04 / 1001]
  });

  // Seams of the three regular hexagons and of their unique crossing tiling.
  const hexagonBorders = [
    [[462, 548], [472, 531]],
    [[462, 548], [472, 565]],
    [[472, 531], [490, 531]],
    [[472, 565], [490, 565]],
    [[490, 531], [500, 514]],
    [[490, 531], [500, 548]],
    [[490, 565], [500, 548]],
    [[490, 565], [500, 581]],
    [[500, 514], [519, 514]],
    [[500, 548], [519, 548]],
    [[500, 581], [519, 581]],
    [[519, 514], [529, 531]],
    [[519, 548], [529, 531]],
    [[519, 548], [529, 565]],
    [[519, 581], [529, 565]]
  ];
  const crossBoundaryTiles = [
    [[462, 548], [472, 531]],
    [[462, 548], [472, 565]],
    [[462, 548], [481, 548]],
    [[472, 531], [490, 531]],
    [[472, 565], [490, 565]],
    [[481, 548], [490, 531]],
    [[481, 548], [490, 565]],
    [[481, 548], [500, 548]],
    [[490, 531], [500, 514]],
    [[490, 531], [510, 531]],
    [[490, 565], [500, 581]],
    [[490, 565], [510, 565]],
    [[500, 514], [519, 514]],
    [[500, 548], [510, 531]],
    [[500, 548], [510, 565]],
    [[500, 581], [519, 581]],
    [[510, 531], [519, 514]],
    [[510, 531], [519, 548]],
    [[510, 565], [519, 548]],
    [[510, 565], [519, 581]],
    [[519, 514], [529, 531]],
    [[519, 548], [529, 531]],
    [[519, 548], [529, 565]],
    [[519, 581], [529, 565]]
  ];
  const sixColoredCells = [[2,0], [1,1], [0,2], [4,2], [3,3], [2,4]];

  // Generated from the vertices on the source with GFIELD's angle-mark tool.
  const triangleMarks = {
    first: {
      paths: [[[140.6,237.9],[141.9,238.4],[143.2,238.7],[144.6,238.9],[145.9,239],[147.3,238.9],[148.7,238.7],[150,238.4],[151.3,238]],[[119.2,316.3],[118.4,315.2],[117.5,314.1],[116.6,313.1],[115.6,312.2],[114.5,311.4],[113.4,310.6],[112.2,310],[110.9,309.4]],[[159.9,290.5],[161.2,292.1],[162.7,293.5],[164.5,294.7],[166.5,295.5],[168.5,295.9],[170.6,296],[172.7,295.7],[174.7,295]],[[155.3,305.2],[156,303.8],[156.6,302.4],[156.9,300.8],[157,299.3],[156.9,297.7],[156.6,296.2],[156,294.8],[155.3,293.4]]],
      labels: [[145.9,247.5,"x"],[119.8,309.7,"x"],[164.4,304.7,"2x"],[164,301.8,"2x"]]
    },
    second: {
      paths: [[[141,237],[142.2,237.4],[143.4,237.7],[144.7,237.9],[145.9,238],[147.2,237.9],[148.5,237.8],[149.7,237.5],[150.9,237]],[[119.2,316.3],[118.4,315.2],[117.5,314.1],[116.6,313.1],[115.6,312.2],[114.5,311.4],[113.4,310.6],[112.2,310],[110.9,309.4]],[[128,326],[127.9,324.3],[127.8,322.6],[127.5,320.9],[127,319.3],[126.5,317.7],[125.9,316.1],[125.1,314.6],[124.3,313.1]],[[173.7,316.9],[173,317.9],[172.5,319],[172.1,320.1],[171.7,321.3],[171.4,322.4],[171.2,323.6],[171,324.8],[171,326]]],
      labels: [[145.9,246.5,"x"],[119.8,309.7,"x"],[132.6,320.2,"x"],[166.1,322.2,"x"]]
    }
  };

  return [
    lesson(1,"geometry","follow-arrows-through-clockwise-turns",tr("경로를 따라 시계 방향으로 돈 곳 찾기","Follow the paddling route to find clockwise turns","沿划船路线找出顺时针绕行的浮标"),tr("왼쪽 아래 화살표부터 따라가며 각 부표를 어느 방향으로 도는지 봐요.","Start at the arrow on the lower left and follow the route around each buoy.","从左下方的箭头出发，沿路线判断每次绕浮标的方向。"),[
      step(tr("출발 화살표를 따라가요","Start by following the arrows","先看出发箭头"),
        tr("출발 화살표가 가리키는 방향으로 선을 따라가요. 선이 교차하는 곳에서도 다른 선으로 바꾸지 않아요. 1번과 4번에서는 부표 오른쪽을 지나 위로 올라가므로 시계 반대 방향이에요.","Follow the lower-left arrow and stay on the same curve at each crossing. At buoys 1 and 4 the boat moves upward on the right side, so those turns are anticlockwise.","沿左下方箭头前进，路线相交时仍沿原来的曲线。在1号与4号浮标右侧是向上划，所以这两处是逆时针。"),[421,98,652,244],
        [[[438,221],[469,215],[500,204]],[[490,203],[500,204],[493,211]],[[600,135],[602,120]],[[596,126],[602,120],[606,127]],[[546,135],[545,121]],[[540,128],[545,121],[551,127]]]),
      step(tr("2번·3번·5번은 시계 방향이에요","Buoys 2, 3 and 5 are clockwise","2号、3号、5号是顺时针绕行"),
        tr("2번과 3번 부표 오른쪽에서는 아래쪽으로 움직여요. 5번 부표 왼쪽에서는 위쪽으로 움직여요. 세 움직임 모두 시계 바늘이 도는 방향과 같아요.","On the right of buoys 2 and 3, the boat moves down. On the left of buoy 5, it moves up. Those three motions match the direction of clock hands.","经过2号和3号浮标时，在右侧向下；经过5号时，在左侧向上。这三处与时钟指针转动方向相同。"),[421,101,653,247],
        [[[546,211],[547,223],[544,231]],[[541,224],[544,231],[550,227]],[[603,207],[603,216],[600,223]],[[596,216],[600,223],[607,221]],[[604,166],[607,158],[614,151]],[[607,150],[614,151],[614,158]]])
    ],practice(tr("원형 섬을 돌 때 배가 섬의 오른쪽 가장자리에서 아래로 움직여요. 시계 방향이면 1, 시계 반대 방향이면 2로 답하세요.","A boat at the rightmost point of a circular island is moving down. Enter 1 for clockwise or 2 for anticlockwise.","一艘船在圆形小岛的最右侧向下行驶。顺时针填1，逆时针填2。"),1,tr("시계의 3시 위치에서 4시 쪽으로 내려가는 방향이라 시계 방향이에요.","At the three-o'clock position, it heads down toward four o'clock, so it is clockwise.","从时钟的3点位置向下朝4点走，因此是顺时针。"))),
    lesson(2,"number","order-number-cards-by-first-digits",tr("숫자 카드의 첫 자리로 가장 작은 수 만들기","Use the first digit of each card to make the smallest number","按数字卡的首位排出最小的数"),tr("카드를 자르지 않고 이어 붙여요. 첫 자리끼리 먼저 비교해요.","Keep each card intact and compare the first digits.","每张卡保持完整，先比较各卡的首位。"),[
      step(tr("가장 작은 첫 자리를 맨 앞에 놓아요","Place the card with the smallest first digit first","首位最小的卡放最前面"),
        tr("어느 순서로 놓아도 아홉 자리예요. 첫 숫자가 작을수록 전체 수가 작으므로 1로 시작하는 107을 앞에 놓아요. 나머지 카드의 첫 자리도 서로 달라 같은 방법으로 정할 수 있어요.","Every order has nine digits. A smaller first digit makes a smaller number, so start with 107. The remaining cards also have distinct first digits, so repeat the comparison.","无论怎样排都是九位数。首位越小，整个数越小，所以把以1开头的107放最前。其余卡的首位也各不相同，继续比较即可。"),[94,377,618,426],[rect(552,384,610,417)],["107"]),
      step(tr("맨 끝에는 8이 와요","The card 8 goes last","8放在最右边"),
        tr("카드의 첫 자리 1, 3, 4, 5, 8의 순서대로 107, 31, 4, 59, 8을 이어 놓아요. 가장 작은 수는 107314598이고 맨 끝 카드는 8이에요.","Place 107, 31, 4, 59 and 8 in increasing order of their first digits: 1, 3, 4, 5, 8. The smallest number is 107314598 and the final card is 8.","按首位1、3、4、5、8的顺序摆放107、31、4、59、8。最小的数是107314598，最右边是卡片8。"),[95,377,616,426],[rect(216,382,251,417)],["107314598"])
    ],practice(tr("카드 6, 21, 47, 105를 한 번씩 이어 붙여 가장 작은 수를 만드세요. 그 수를 쓰세요.","Join the cards 6, 21, 47 and 105 once each to make the smallest possible number. Enter that number.","把卡片6、21、47、105各用一次，拼出最小的数并写出它。"),10521476,tr("첫 자리가 1, 2, 4, 6의 순서인 105, 21, 47, 6을 이어 붙여요.","Join 105, 21, 47 and 6 in order of first digit: 1, 2, 4, 6.","按首位1、2、4、6的顺序，依次连上105、21、47、6。"))),
    lesson(3,"number","track-landing-positions-by-remainders",tr("되풀이되는 도약에서 착지하는 수 찾기","Find landing positions in a repeating jump pattern","在重复跳跃中找落点"),tr("큰 도약 두 번과 작은 도약 세 번을 한 묶음으로 보세요.","Group the two large jumps and three small jumps into one cycle.","把两次大跳和三次小跳看成一轮。"),[
      step(tr("한 묶음은 9칸이에요","One cycle spans nine units","一轮共前进9格"),
        tr("큰 도약은 3칸, 작은 도약은 1칸이에요. 한 묶음의 착지점은 시작점에서 3, 6, 7, 8, 9칸 떨어져 있어요.","The large jumps span three units and the small ones one unit. The five landings in a cycle are 3, 6, 7, 8 and 9 units from its start.","每次大跳前进3格，小跳前进1格。一轮的五个落点距起点3、6、7、8、9格。"),[405,449,647,524],[line(421,503,575,503)],["3 + 3 + 1 + 1 + 1 = 9"]),
      step(tr("81에서 다음 큰 도약으로 84에 닿아요","The next large jump after 81 lands at 84","从81再大跳一次，落在84"),
        tr("아홉 묶음 뒤에는 81에 닿아요. 다음 착지점은 84이고 그다음은 87이에요. 보기 82부터 86까지 중에서는 84에만 착지해요.","Nine cycles land on 81. The next two landings are 84 and 87. Of the choices from 82 to 86, only 84 is a landing point.","九轮后落在81。接下来的两个落点是84、87。在82到86的选项中，只有84是落点。"),[74,633,575,667],[rect(299,636,343,655)],["9 × 9 = 81","81 + 3 = 84"])
    ],practice(tr("같은 도약을 0부터 계속해요. 45에 착지한 뒤 두 번 더 뛰면 어디에 도착하나요?","Repeat the same pattern from zero. Where does Kengu land two jumps after 45?","从0按同样规律跳。落在45后再跳两次，会落在哪里？"),51,tr("45는 한 묶음의 끝이므로 3칸씩 두 번 뛰어 51에 닿아요.","Since 45 ends a cycle, the next two jumps are three units apiece, landing on 51.","45是一轮的终点，接着各跳3格两次，落在51。"))),
    lesson(4,"geometry","rotate-paired-characters-through-half-a-turn",tr("번호판을 반 바퀴 돌려 같은 배열 찾기","Check which number plate is unchanged by a half-turn","找出旋转半圈后不变的车牌"),tr("번호판을 반 바퀴 돌리면 첫 글자와 마지막 글자가 자리를 바꿔요.","A half-turn swaps the positions of the first and last characters.","车牌转半圈后，首尾两个字符互换位置。"),[
      step(tr("바깥쪽 두 쌍을 검사해요","Check the outer pairs first","先检查外围的两对字符"),
        tr("B의 맨 왼쪽 6과 맨 오른쪽 9는 반 바퀴 돌리면 서로 바뀌어요. 두 0은 자리를 바꿔도 각각 0으로 읽혀요.","In B, a half-turn changes the six and nine into each other. The two zeros also trade places, and each still reads as zero.","在B中，6与9转半圈后互换。两个0也互换位置，各自仍读作0。"),[290,763,439,811],[rect(308,778,339,802),rect(395,778,429,802)]),
      step(tr("가운데 HOH도 그대로 읽혀요","The middle HOH stays the same too","中间的HOH同样不变"),
        tr("H와 O는 이 글자 모양에서 반 바퀴 돌려도 같아요. HOH는 순서를 뒤집어 읽어도 HOH이므로 번호판 전체가 처음과 같아요.","In this typeface, H and O look the same after a half-turn. Reversing their order keeps HOH unchanged, so the entire plate matches the original.","在图示字形中，H与O转半圈后形状不变。把HOH倒序仍是HOH，所以整块车牌与原来相同。"),[289,766,439,815],[rect(337,779,392,803)])
    ],practice(tr("이 번호판 글꼴에서 반 바퀴 돌리면 6과 9는 서로 바뀌고 0은 그대로예요. 690을 반 바퀴 돌리면 어떤 수가 보이나요? 맨 앞 0은 생략해도 돼요.","In the plate font, a half-turn swaps 6 and 9 and leaves 0 unchanged. What number is visible after rotating 690? You may omit a leading zero.","用同样的车牌字形旋转半圈，6、9互换，0不变。690旋转半圈后读作什么数？可省去开头的0。"),69,tr("순서를 거꾸로 하고 각 숫자를 돌리면 069이므로 69예요.","Reverse the order and rotate each digit to get 069, or 69.","倒序并旋转各个数码，得到069，即69。"))),
    lesson(5,"geometry","divide-a-cube-edge-into-brick-edges",tr("정육면체의 모서리로 벽돌의 세 길이 구하기","Use the cube edge to find the brick dimensions","用正方体的棱长求砖块的长、宽、高"),tr("정육면체의 모서리는 어느 방향으로 재어도 같은 길이예요.","All edges of a cube have the same length.","正方体各方向的棱都一样长。"),[
      step(tr("높이에는 짧은 모서리 6개가 들어가요","Six short edges fit along the height","高度上有6条短棱"),
        tr("앞면 세로에 같은 높이의 층이 여섯 개예요. 가장 짧은 벽돌 모서리 4 cm가 여섯 번 들어가서 정육면체의 모서리는 24 cm예요.","The front shows six layers of equal height. The cube edge contains six of the shortest brick edges, so it is 24 cm.","正面竖着有六层，高度一样。每层的砖块短棱为4厘米，所以正方体的棱长是24厘米。"),[513,89,653,216],
        [line(531,125,531,206),line(525,125,538,125),line(525,206,538,206)],["6 × 4 = 24"]),
      step(tr("나머지 두 방향은 3등분과 2등분이에요","The other two edges are split into three and two parts","另外两个方向分别三等分、二等分"),
        tr("가로는 세 벽돌, 앞뒤로는 두 벽돌이 이어져요. 24 cm를 각각 3과 2로 나누면 나머지 모서리는 8 cm와 12 cm예요.","Three brick edges span the width and two span the depth. Divide 24 cm by three and by two to find 8 cm and 12 cm.","宽度排三块砖，前后排两块。用24厘米分别除以3和2，得到8厘米与12厘米。"),[522,88,655,219],
        [line(531,205,612,205),line(612,205,641,176)],["24 ÷ 3 = 8","24 ÷ 2 = 12"])
    ],practice(tr("한 변이 30 cm인 정육면체를 같은 직육면체 벽돌로 채웠어요. 가로로 벽돌 3개, 앞뒤로 2개, 세로로 6개 들어가요. 가장 긴 벽돌 모서리는 몇 cm인가요?","Identical bricks fill a cube of edge 30 cm, with three bricks across, two from front to back and six vertically. How long is the longest brick edge in centimetres?","相同的长方体砖块填满棱长30厘米的正方体。横排3块、前后2块、竖排6块。砖块最长的棱是多少厘米？"),15,tr("세 길이는 10, 15, 5 cm이므로 가장 긴 길이는 15 cm예요.","The three lengths are 10, 15 and 5 cm, so the longest is 15 cm.","三条棱长分别为10、15、5厘米，最长的是15厘米。"))),
    lesson(6,"counting","trace-an-alternating-path-through-touching-circles",tr("서로 닿은 원을 번갈아 지나가는 길 찾기","Trace an alternating path through the touching circles","在相切圆中找黑白交替路线"),tr("애벌레를 따라가면 흰색과 검은색 원이 번갈아 나와야 해요.","The caterpillar's neighbouring circles must alternate in colour.","沿毛毛虫的身体前进，黑圆与白圆须交替出现。"),[
      step(tr("한 원에서 다른 색 원으로만 이어 가요","Join each circle to one of the other colour","每一步只连向另一种颜色的圆"),
        tr("A의 맨 왼쪽 검은 원에 닿은 위쪽 흰 원과 가운데 아래 흰 원을 찾아요. 위쪽 흰 원에서 왼쪽 검은 원을 거쳐 아래 흰 원으로 이을 수 있어요.","In A, the leftmost black circle touches the white circle above and another below. Start at the upper white circle and go through the black circle to the lower white circle.","在A中，最左边的黑圆与上方、下方各一个白圆相切。可从上方白圆出发，经过黑圆到下方白圆。"),[98,391,174,443],
        [[[124,410],[115,425],[132,425]]]),
      step(tr("나머지 원도 한 번씩 이어져요","Continue until each circle has been used once","继续走，直到每个圆恰好走一次"),
        tr("아래 흰 원에서 가운데 검은 원, 오른쪽 아래 흰 원, 맨 오른쪽 검은 원을 차례로 지나가요. 여섯 원에 한 번씩 닿으며 색이 번갈아 나오므로 A가 가능해요.","Continue from the lower white circle through the middle black circle, the lower-right white circle and the rightmost black circle. This uses all six once in alternating colours, so A works.","从下方白圆继续走到中间黑圆、右下方白圆、最右边黑圆。六个圆各走一次，颜色交替，因此A可行。"),[96,388,177,445],
        [[[124,410],[115,425],[132,425],[140,410],[149,425],[158,410]]])
    ],practice(tr("흰 원부터 시작해 원 다섯 개를 검은색과 흰색이 번갈아 나오게 이어요. 흰 원은 몇 개인가요?","A chain of five circles alternates white and black. It starts with white. How many white circles does it have?","五个圆连成一串，黑白交替，第一个是白圆。共有几个白圆？"),3,tr("첫째, 셋째, 다섯째가 흰색이므로 세 개예요.","The first, third and fifth are white, giving three white circles.","第1、3、5个是白色，共3个。"))),
    lesson(7,"algebra","replace-one-plus-by-minus",tr("덧셈 기호 하나를 뺄셈으로 바꾸기","Change just one plus sign to a minus","把一个加号改成减号"),tr("모두 더했을 때와 목표값의 차이를 이용해요.","Compare the all-plus sum with the target value.","比较全用加法时的和与目标值。"),[
      step(tr("모두 더한 합은 81이에요","Adding everything gives 81","全部相加得81"),
        tr("빈칸에 모두 덧셈 기호를 넣으면 합이 81이에요. 목표값은 45이므로 바꾼 뒤에는 36이 작아져야 해요.","Filling every gap with a plus sign gives 81. The target is 45, so the change must lower the total by 36.","每个空格都填加号得81。目标是45，所以改动后需少36。"),[65,571,322,608],[line(70,603,271,603)],["81 − 45 = 36"]),
      step(tr("18을 더하는 대신 빼요","Subtract 18 instead of adding it","把加18改成减18"),
        tr("어떤 수를 더하던 자리에서 빼면 그 수의 두 배만큼 합이 작아져요. 36의 절반은 18이므로 18 바로 앞에 뺄셈 기호를 써요.","Switching from adding a number to subtracting it reduces the total by twice that number. Half of 36 is 18, so place the minus sign just before 18.","从加上某数改为减去它，总和减少其两倍。36的一半是18，所以减号放在18前面。"),[65,571,322,609],[rect(191,580,210,600)],["36 ÷ 2 = 18","6 + 9 + 12 + 15 − 18 + 21 = 45"])
    ],practice(tr("4＋7＋11＋15의 더하기 기호 하나를 빼기로 바꾸면 결과가 15예요. 어느 수를 빼야 하나요?","Change one plus sign in 4＋7＋11＋15 to a minus sign to get 15. Which number must be subtracted?","将4＋7＋11＋15中的一个加号改成减号，结果为15。应减去哪个数？"),11,tr("모두 더하면 37이에요. 22를 줄이려면 22÷2＝11을 더하는 대신 빼요.","The all-plus total is 37. To reduce it by 22, subtract 22÷2＝11 instead of adding it.","全加得37。要少22，应把加22÷2＝11改为减11。"))),
    lesson(8,"counting","intersect-regions-on-the-less-populated-sides",tr("세 산책로의 나무 수를 맞추는 구역","Find the region that balances trees across all three paths","找出让三条小路两侧树木数相等的区域"),tr("산책로를 한 번에 하나씩 보면서 나무가 두 그루인 쪽을 남겨요.","For each path on its own, keep the side that has two trees.","一次只看一条小路，保留只有两棵树的一侧。"),[
      step(tr("첫 길에서 A와 B가 남아요","The first path leaves A and B","第一条小路留下A与B"),
        tr("아래쪽 경계에서 위쪽 경계로 이어지는 길의 양옆을 세면 왼쪽 두 그루, 오른쪽 세 그루예요. 새 나무는 왼쪽인 A 또는 B에 심어야 해요.","Count across the path joining the bottom and top boundaries. It has two trees on its left and three on its right. The new tree must be on the left, in A or B.","沿从下边通到上边的小路数树，左侧两棵、右侧三棵。新树要种在左侧的A或B。"),[532,748,649,865],
        [[[559,856],[558,838],[562,816],[576,796],[585,790],[600,786],[606,776],[611,755]]]),
      step(tr("나머지 두 길의 조건도 맞추면 B예요","The remaining two paths also balance in B","同时满足另外两条小路的是B"),
        tr("왼쪽 중간에서 오른쪽 아래로 이어지는 길의 나무가 적은 쪽에는 B, C, E가 있어요. 왼쪽 아래에서 오른쪽 위로 이어지는 길에서는 A, B, C, D가 해당해요. 세 조건에 모두 들어 있는 곳은 B예요.","The descending path needs a tree in B, C or E. The other path crossing the park from left to right needs a tree in A, B, C or D. Only B meets all three conditions.","由左向右下的路需要在B、C、E之一补树。另一条从左到右的路需要在A、B、C、D之一补树。三个条件都满足的只有B。"),[532,748,650,866],
        [[[539,776],[550,773],[561,777],[576,791],[596,813],[614,823],[640,833]],[[540,837],[562,840],[580,834],[598,813],[610,791],[621,784],[640,795]],rect(563,755,579,774)])
    ],practice(tr("나무 다섯 그루를 길의 양쪽에서 세었더니 2그루와 3그루였어요. 나무가 적은 쪽에 한 그루를 더 심으면 양쪽에 몇 그루씩 있나요?","A path divides five trees into groups of two and three. Add one tree to the side with fewer. How many trees are then on each side?","一条小路两侧分别有2棵和3棵树。在树较少的一侧种一棵，两侧各有几棵？"),3,tr("두 그루인 쪽에 한 그루를 더하면 양쪽 모두 세 그루예요.","Adding one to the side with two makes both sides three.","少的一侧2棵加1棵，两侧都变成3棵。"))),
    lesson(9,"counting","multiply-allowed-digit-choices",tr("각 자리에 올 수 있는 홀수 숫자 세기","Count the odd digits allowed in each place","数出各数位可用的奇数数码"),tr("100과 300 사이에 있는 수의 백의 자리에 올 수 있는 홀수부터 찾아요.","Start with the odd digit allowed in the hundreds place between 100 and 300.","先确定100到300之间的数，其百位可用哪个奇数数码。"),[
      step(tr("백의 자리에는 1만 와요","Only 1 can go in the hundreds place","百位只可填1"),
        tr("300보다 작으므로 백의 자리는 1 또는 2예요. 모든 자리 숫자가 홀수라서 1만 가능해요.","Below 300, the hundreds digit is 1 or 2. Only 1 is odd.","小于300时，百位为1或2。其中只有1是奇数。"),[60,65,489,103],[line(264,92,367,92)]),
      step(tr("십의 자리와 일의 자리에는 각각 다섯 가지예요","Each remaining place has five choices","十位与个位各有五种选法"),
        tr("십의 자리와 일의 자리에는 1, 3, 5, 7, 9 중 어느 것이나 올 수 있어요. 두 자리 숫자를 따로 고를 수 있으므로 1×5×5＝25개예요.","The tens and units digits can each be 1, 3, 5, 7 or 9. These choices are independent, giving 1×5×5＝25 numbers.","十位和个位分别可选1、3、5、7、9。可以独立选择，所以有1×5×5＝25个。"),[73,111,602,147],[rect(78,120,114,139)],["1 × 5 × 5 = 25"])
    ],practice(tr("자리마다 3, 5, 7 중 하나를 써서 세 자리 수를 만들어요. 백의 자리는 3으로 고정하고 같은 숫자를 여러 번 써도 되면 몇 가지인가요?","Make three-digit numbers using 3, 5 or 7 in each place. The hundreds digit is fixed as 3 and digits may repeat. How many numbers are possible?","各数位可用3、5、7组成三位数。百位固定为3，数码可重复。共有多少个这样的数？"),9,tr("십의 자리와 일의 자리에 각각 세 가지라 3×3＝9개예요.","There are three choices each for tens and units, giving nine.","十位、个位各有三种选择，共3×3＝9个。"))),
    lesson(10,"number","compare-units-digits-of-two-squares",tr("제곱의 일의 자리만 비교하기","Compare just the units digits of the two squares","只比较两个平方数的个位"),tr("어떤 수를 제곱한 결과의 일의 자리는 원래 수의 일의 자리로 정해져요.","The units digit of a square depends only on the original units digit.","平方数的个位只由原数的个位决定。"),[
      step(tr("둘째 수의 제곱은 4로 끝나요","The second square ends in 4","第二个平方数的个位是4"),
        tr("둘째 수는 2로 끝나요. 제곱하면 일의 자리가 4이고, 제곱의 합은 9로 끝나므로 첫째 수의 제곱은 5로 끝나야 해요.","The second number ends in 2, so its square ends in 4. The sum ends in 9, which forces the first square to end in 5.","第二个数的个位是2，平方后个位为4。平方和的个位是9，所以第一个平方数的个位是5。"),[369,178,654,224],
        [rect(505,184,520,207),rect(623,185,641,208)],["9 − 4 = 5"]),
      step(tr("제곱이 5로 끝나는 숫자를 찾아요","Find the digit whose square ends in 5","找出平方个位为5的数码"),
        tr("보기 3, 4, 5, 6, 7을 제곱하면 9, 16, 25, 36, 49예요. 일의 자리가 5인 것은 25뿐이므로 원래 수는 5로 끝나요.","Squaring 3, 4, 5, 6 and 7 yields 9, 16, 25, 36 and 49. Only 25 ends in 5, so the original number ends in 5.","3、4、5、6、7的平方是9、16、25、36、49。只有25的个位是5，所以原数的个位是5。"),[62,297,534,329],
        [rect(296,301,334,323)],["5² = 25"])
    ],practice(tr("일의 자리가 7인 수를 제곱하면 결과의 일의 자리는 무엇인가요?","What is the units digit of the square of a number ending in 7?","一个数的个位是7，它的平方的个位是多少？"),9,tr("7²＝49이므로 일의 자리는 9예요.","Since 7²＝49, the units digit is 9.","7²＝49，所以个位是9。"))),
    lesson(11,"algebra","find-the-fixed-height-added-by-one-glass",tr("컵 한 개를 더할 때 늘어나는 높이 구하기","Find the fixed height added by each extra cup","求每多叠一个杯子增加的高度"),tr("8개 쌓은 높이에서 2개 쌓은 높이를 빼 보세요.","Subtract the height of two stacked cups from the height of eight.","用8个杯子的叠高减去2个杯子的叠高。"),[
      step(tr("컵을 하나 더하면 4 cm씩 높아져요","Each extra cup adds four centimetres","每多一个杯子增加4厘米"),
        tr("컵이 2개에서 8개로 6개 늘 때 높이는 18 cm에서 42 cm로 24 cm 늘어요. 같은 모양의 컵을 포개므로 컵 한 개가 더하는 높이는 4 cm예요.","Adding six cups raises the stack from 18 cm to 42 cm, a difference of 24 cm. Identical nested cups therefore add 4 cm each.","多叠6个杯子，高度从18厘米增至42厘米，共增加24厘米。同样的杯子相互套叠，每多一个增加4厘米。"),[62,497,171,667],
        [line(98,507,98,609),line(92,507,104,507),line(92,609,104,609)],["42 − 18 = 24","24 ÷ 6 = 4"]),
      step(tr("6개는 들어가고 7개는 들어가지 않아요","Six cups fit but seven do not","6个杯子放得下，7个放不下"),
        tr("2개에 4개를 더하면 높이가 34 cm예요. 한 개 더 넣은 7개는 38 cm라 선반 높이 36 cm보다 커요. 최대 6개예요.","Four more cups on the stack of two give 34 cm. A seventh cup makes 38 cm, above the 36 cm shelf. The maximum is six cups.","在2个的基础上再叠4个，高34厘米。再加至7个高38厘米，超过36厘米，所以最多6个。"),[74,669,573,707],
        [rect(405,678,448,701)],["18 + 4 × 4 = 34","34 + 4 = 38"])
    ],practice(tr("같은 컵을 3개 쌓으면 20 cm, 5개 쌓으면 26 cm예요. 높이 35 cm인 곳에 최대 몇 개를 쌓을 수 있나요?","A stack of three identical cups is 20 cm tall and a stack of five is 26 cm. How many can fit in a space 35 cm high?","同样的杯子叠3个高20厘米，叠5个高26厘米。35厘米高的空间最多能放几个？"),8,tr("컵을 하나 더할 때 3 cm가 늘어요. 5개에 3개를 더하면 정확히 35 cm라 여덟 개예요.","Each extra cup adds 3 cm. Add three to the stack of five to reach exactly 35 cm, so eight fit.","每多一个增加3厘米。在5个上再加3个，高度正好35厘米，故最多8个。"))),
    lesson(12,"number","sum-opposite-die-faces-and-minimise-the-ends",tr("주사위의 마주 보는 면으로 겉면의 눈 수 구하기","Use opposite die faces to count exposed dots","利用骰子相对面计算外露点数"),tr("네 주사위에서 위아래와 앞뒤에 있는 면은 항상 보여요.","The top, bottom, front and back of each die are all exposed.","每个骰子的上、下、前、后四面都看得到。"),[
      step(tr("주사위마다 두 쌍의 눈 수가 14예요","Two opposite pairs contribute 14 on each die","每个骰子两对相对面的点数之和为14"),
        tr("위와 아래의 합은 7, 앞과 뒤의 합도 7이에요. 주사위가 네 개라 이 네 방향에서 보이는 눈의 합은 56이에요.","The top and bottom sum to seven. So do the front and back. With four dice these directions contribute 56 dots.","上下两面合计7点，前后两面也合计7点。四个骰子在这四个方向共露出56点。"),[480,733,651,800],
        [line(493,754,628,754),line(493,789,628,789)],["4 × (7 + 7) = 56"]),
      step(tr("양 끝에는 눈 하나씩을 내놓을 수 있어요","Expose a single dot at each end","两端各可露出1点"),
        tr("양 끝 주사위는 바깥쪽 옆면이 하나씩 더 보여요. 각각 1을 바깥으로 돌릴 수 있으니 최소는 56＋1＋1＝58이에요.","One additional side face shows at each end. Turn each end die to show its 1 outward, giving the minimum 56＋1＋1＝58.","两端各多露出一个侧面。把两端的骰子都转成1点朝外，最少为56＋1＋1＝58。"),[480,730,652,800],
        [line(493,753,493,790),line(641,744,641,779)],["56 + 1 + 1 = 58"])
    ],practice(tr("같은 주사위 세 개를 한 줄로 붙여 놓아요. 겉면에서 보이는 눈의 수의 합은 최소 얼마인가요?","Glue three standard dice in a straight row. What is the minimum number of dots on the outer surface?","把三个标准骰子粘成一条直线。外露面的点数总和最少是多少？"),44,tr("위아래와 앞뒤에서 3×14＝42이고, 양 끝에 1씩 더해 44예요.","The top, bottom, front and back contribute 3×14＝42. One dot at each end gives 44.","上下前后共3×14＝42点，两端各加1点，共44点。"))),
    lesson(13,"algebra","recover-an-omitted-age-from-a-pair-average",tr("전체 평균과 두 사람의 평균으로 나이 구하기","Recover missing ages from the overall and pair averages","由总平均与两人平均求年龄"),tr("평균에 사람 수를 곱해 각 모둠의 나이 합을 구해요.","Multiply each average by its group size to find the sum of ages.","用平均年龄乘人数，先求各组年龄之和。"),[
      step(tr("세 자매의 나이 합은 30이에요","The three sisters' ages sum to 30","三姐妹的年龄和是30"),
        tr("세 자매의 평균 나이는 10이므로 합은 30이에요. 두 사람의 평균이 11과 12인 두 짝의 나이 합은 각각 22와 24예요.","The three sisters average ten, so their ages total 30. The pairs averaging 11 and 12 have totals of 22 and 24.","三姐妹平均10岁，三人年龄和是30。平均为11岁、12岁的两对年龄和分别为22、24。"),[62,66,651,115],
        [line(355,89,448,89),line(370,105,438,105)],["3 × 10 = 30","2 × 11 = 22","2 × 12 = 24"]),
      step(tr("짝에 들어가지 않은 자매의 나이를 구해요","Find the omitted ages, then the last one","先求两对之外的年龄，再求剩下一个"),
        tr("합이 22인 짝에 없는 자매는 8살이고, 합이 24인 짝에 없는 자매는 6살이에요. 남은 사람은 30−8−6＝16살이라 가장 나이가 많아요.","The sister outside the pair totalling 22 is eight. The sister outside the pair totalling 24 is six. The remaining sister is 30−8−6＝16, the oldest.","不在和为22的那对中的是8岁，不在和为24的那对中的是6岁。剩下的一人30−8−6＝16岁，年龄最大。"),[75,168,571,200],
        [rect(522,173,565,196)],["30 − 22 = 8","30 − 24 = 6","30 − 8 − 6 = 16"])
    ],practice(tr("세 남매의 평균 나이는 12살이에요. 서로 다른 두 짝의 평균 나이는 13살과 14살이에요. 가장 나이가 많은 사람은 몇 살인가요?","Three siblings average 12 years old. Two different pairs average 13 and 14. How old is the oldest sibling?","三兄弟姐妹平均12岁，两对不同组合的平均年龄分别为13岁、14岁。最大的人几岁？"),18,tr("전체 합 36에서 짝의 합 26과 28을 각각 빼면 10살과 8살이에요. 나머지는 36−10−8＝18살이에요.","Subtract the pair totals of 26 and 28 from 36 to get ages 10 and 8. The remaining age is 36−10−8＝18.","总和36分别减去两对的和26与28，得10岁与8岁。剩下的是36−10−8＝18岁。"))),
    lesson(14,"geometry","split-opposite-garden-regions-into-triangles",tr("화단을 삼각형으로 나누어 넓이 구하기","Split the flowerbeds into triangles to find their area","把花坛分成三角形来求面积"),tr("정사각형 두 대각선의 교점과 두 경계선의 교점이 어디에 있는지 생각해요.","Find where the two planting boundaries intersect inside the square.","找出两条分隔线在正方形中的交点。"),[
      step(tr("화단 경계는 정사각형의 중심에서 만나요","The two boundaries meet at the square's centre","两条分隔线在正方形中心相交"),
        tr("각 경계선의 양 끝은 중심을 기준으로 대칭이에요. 따라서 두 선이 모두 중심을 지나고, 중심에서 각 변까지 거리는 6 m예요.","Each boundary joins a pair of points that swap under a half-turn of the square. Both lines pass through its centre, six metres from every side.","每条分隔线的两个端点关于中心对称，所以两条线都过中心。中心到各边的距离为6米。"),[459,256,639,439],
        [[[492,362],[555,341],[623,319]],[[536,407],[555,341],[579,277]]],[],[[546,337,"6"]]),
      step(tr("데이지 구역 두 개는 같은 넓이예요","The two daisy regions have equal area","两片雏菊区面积相等"),
        tr("모서리에서 중심으로 선을 그어 한 구역을 나누면 밑변 4 m, 높이 6 m인 삼각형 두 개가 생겨요. 다른 데이지 구역도 반 바퀴 돌리면 같은 모양이라 모두 48 m²예요.","Join a daisy corner to the centre. Each of its two triangles has base 4 m and height 6 m. A half-turn gives the other daisy region, so their total area is 48 m².","把雏菊区的角连到中心，得到两个底为4米、高为6米的三角形。旋转半圈可得另一片雏菊区，合计48平方米。"),[458,257,638,440],
        [line(492,407,556,343),line(623,277,556,343)],["4 × 6 ÷ 2 = 12","4 × 12 = 48"])
    ],practice(tr("한 변이 18 m인 정사각형 안에서 두 삼각형이 중심을 꼭짓점으로 가져요. 두 밑변은 각각 정사각형의 변 위에 있고 둘 다 4 m예요. 두 삼각형의 넓이의 합은 몇 m²인가요?","In a square of side 18 m, two triangles have their apex at the centre. Each base is a 4 m segment on a side of the square. Find their total area in square metres.","边长18米的正方形中，两个三角形以中心为顶点，底各为正方形边上的4米线段。两块面积共多少平方米？"),36,tr("각 높이는 9 m라 삼각형 하나의 넓이가 4×9÷2＝18 m²예요. 두 개의 합은 36 m²예요.","Each height is 9 m. Each triangle has area 4×9÷2＝18 m², giving a total of 36 m².","两三角形的高均为9米，各有4×9÷2＝18平方米，合计36平方米。"))),
    lesson(15,"algebra","use-relative-clock-drift-to-find-elapsed-time",tr("두 시계가 벌어지는 속도로 지난 시간 구하기","Use the growing gap between clocks to find elapsed time","利用两钟的时差求经过的时间"),tr("1시간 지날 때 두 시계 사이의 시각 차이는 몇 분 늘어나나요?","How many minutes does the gap grow in each hour?","每过1小时，两只钟的时差会增加几分钟？"),[
      step(tr("1시간마다 차이가 3분씩 커져요","The gap grows by three minutes per hour","每小时的时差增加3分钟"),
        tr("빠른 시계는 매시간 1분 빨라지고 느린 시계는 2분 느려져요. 두 시계가 11시와 12시로 60분 떨어지는 데 걸린 시간은 20시간이에요.","One clock gains a minute per hour and the other loses two. The gap of 60 minutes between 11:00 and 12:00 takes 20 hours to build up.","快钟每小时快1分钟，慢钟慢2分钟。11:00与12:00相差60分钟，形成这个时差需20小时。"),[62,499,655,574],
        [line(336,529,617,529)],["1 + 2 = 3","60 ÷ 3 = 20"]),
      step(tr("현재 정확한 시각에서 20시간을 거슬러 가요","Go back 20 hours from the correct time","从正确的当前时间往回推20小时"),
        tr("빠른 시계의 12:00는 실제보다 20분 앞서므로 현재 시각은 11:40이에요. 20시간을 거슬러 가면 어제 15:40이에요.","The fast clock reads 12:00, 20 minutes ahead, so the correct time is 11:40. Going back 20 hours reaches 15:40 yesterday.","快钟显示12:00，快了20分钟，所以现在是11:40。往回推20小时，就是昨天15:40。"),[74,665,572,703],
        [rect(302,673,357,695)],["12:00 − 0:20 = 11:40"])
    ],practice(tr("같은 시각에 맞춘 시계 둘이 있어요. 하나는 시간당 2분 빨라지고 다른 하나는 시간당 3분 느려져요. 두 시계가 40분 차이 날 때 처음부터 몇 시간이 지난 건가요?","Two clocks start at the same time reading. One gains two minutes per hour and the other loses three. How many hours have passed when the gap is 40 minutes?","两只钟开始时显示相同。一只每小时快2分钟，另一只每小时慢3分钟。时差达40分钟时，经过了几小时？"),8,tr("한 시간에 5분씩 차이가 나므로 40÷5＝8시간이에요.","The gap grows five minutes per hour, so 40÷5＝8 hours.","时差每小时增加5分钟，所以经过40÷5＝8小时。"))),
    lesson(16,"algebra","pair-each-number-with-its-complement",tr("원래 수와 바꾼 수를 더해 개수 구하기","Pair each number with its replacement to count the entries","把原数与替换后的数配对来求个数"),tr("원래 수가 x이면 바꾼 수와의 합은 얼마인가요?","If the original number is x, what is its sum with the replacement?","若原数为x，它与替换后的数之和是多少？"),[
      step(tr("짝 하나의 합은 언제나 7이에요","Every original-replacement pair sums to 7","每对原数与替换数之和都是7"),
        tr("원래 수 x는 7보다 작아요. 7과의 차가 7−x라서 두 수를 더하면 7이에요.","Each number x is smaller than seven. Its difference from seven is 7−x, so the pair sums to seven.","原数x小于7，它与7的差是7−x。两数相加得7。"),[63,719,654,782],
        [line(320,756,616,756)],["x + (7 − x) = 7"]),
      step(tr("전체 합 56을 7로 나누어요","Divide the total of 56 by 7","把总和56除以7"),
        tr("원래 수의 합 22와 바꾼 수의 합 34를 더하면 56이에요. 한 짝당 7이므로 원래 수는 56÷7＝8개예요.","The original numbers total 22 and the replacements total 34, giving 56. Seven per pair gives 56÷7＝8 entries.","原数总和22，替换数总和34，合计56。每对和为7，所以原数有56÷7＝8个。"),[74,865,580,896],
        [rect(189,870,229,891)],["22 + 34 = 56","56 ÷ 7 = 8"])
    ],practice(tr("10보다 작은 양의 수를 각각 10과의 차로 바꿨어요. 원래 수의 합은 19, 바꾼 수의 합은 31이에요. 수는 몇 개였나요?","Replace each positive number below 10 by its difference from 10. The original sum is 19 and the new sum is 31. How many numbers were there?","把每个小于10的正数换成它与10的差。原数总和19，新数总和31。原先有几个数？"),5,tr("각 짝의 합이 10이고 전체 합이 50이므로 다섯 개예요.","Each pair totals 10 and their combined total is 50, so there are five numbers.","每对和是10，合计50，所以有5个数。"))),
    lesson(17,"number","locate-unique-factors-at-line-intersections",tr("곱에 공통으로 들어가는 수를 교점에 놓기","Place a unique common factor at a line intersection","把共同的唯一因数放在线的交点"),tr("1부터 8 중에서 5의 배수는 하나, 7의 배수도 하나예요.","From 1 to 8 there is only one multiple of 5 and one of 7.","1到8中，5的倍数和7的倍数都只有一个。"),[
      step(tr("두 직선에 함께 들어가는 5와 7을 찾아요","Find where each pair of lines shares 5 or 7","找出两对直线共用的5和7"),
        tr("곱이 30과 105인 선에는 둘 다 5가 들어가요. 따라서 두 선이 만나는 위쪽 오른쪽에 5를 써요. 28과 105에는 모두 7이 들어가서 아래쪽 가운데가 7이에요.","The lines for 30 and 105 both need the only multiple of 5, so put 5 at their top-right intersection. Likewise, the lines for 28 and 105 meet at 7, at the bottom centre.","乘积为30与105的两条线都要用唯一的5的倍数，所以右上交点填5。乘积为28与105的两条线都要用7，所以下方中间填7。"),[481,75,649,205],
        [line(512,90,589,90),line(595,95,540,177),line(515,99,566,178)],[],[[598,95,"5"],[553,162,"7"]]),
      step(tr("나머지 원을 채워 맨 아래 세 수를 더해요","Fill the remaining circles and add the bottom row","填完其余各圆，再求底行之和"),
        tr("105인 선의 가운데 수는 3이에요. 그러면 144인 선에서 남은 두 수의 곱이 48이라 6과 8이에요. 위쪽 곱 30에 8은 못 들어가므로 위가 6, 아래가 8이에요. 위쪽 왼쪽은 1이고, 28과 48을 이용하면 왼쪽 아래는 2예요.","The 105 line gives 3 in the middle, leaving 6 and 8 on the 144 line. The top product 30 forces 6 above and 8 below. At left, use 30, then 28, then 48 to get 1, 4 and 2.","105所在直线的中间因数是3。144所在直线另外两个因数乘积为48，只能是6与8。顶行之积为30，所以上填6，下填8。左上为1，再用28与48求出左下为2。"),[481,76,651,205],
        [line(510,158,599,158)],["2 + 7 + 8 = 17"],[[508,95,"1"],[554,94,"6"],[598,94,"5"],[531,128,"4"],[578,128,"3"],[509,162,"2"],[554,162,"7"],[600,162,"8"]])
    ],practice(tr("1부터 8까지의 수를 딱 한 번씩 원에 넣어요. 세 원을 지나는 직선 두 개가 한 원에서 만나고, 각 직선의 곱은 42와 70이에요. 두 직선이 만나는 원의 수는 무엇인가요?","Place 1 to 8 once each in circles. Two lines of three circles meet in one circle, with products 42 and 70. What number is at their intersection?","把1到8各用一次填入圆中。两条直线各经过三个圆，共用一个圆，乘积分别为42与70。交点上的数是多少？"),7,tr("두 곱은 모두 7의 배수이고 1부터 8까지에서 7의 배수는 7뿐이에요.","Both products are divisible by 7. The only multiple of 7 from 1 to 8 is 7 itself.","两个乘积都能被7整除，1到8中7的倍数只有7。"))),
    lesson(18,"geometry","change-the-whole-used-in-an-area-percentage",tr("기준 넓이가 달라질 때 백분율 구하기","Change the whole used in an area percentage","求基准面积改变后的百分比"),tr("겹친 부분과 삼각형에만 속한 부분을 합쳐 전체에서 빼요.","Subtract both the overlap and the triangle-only area from the union.","从合并区域中减去重叠部分与只在三角形内的部分。"),[
      step(tr("원에만 속하는 넓이는 15예요","The circle-only area is 15","只在圆内的面积是15"),
        tr("합친 넓이를 100이라 놓아요. 겹친 곳이 45, 삼각형에만 속한 곳이 40이므로 삼각형 밖의 원 부분은 15예요.","Set the union area to 100. The overlap is 45 and the triangle-only region is 40, leaving 15 in the circle outside the triangle.","设合并面积为100。重叠部分是45，只在三角形内的是40，因此圆中在三角形外的部分是15。"),[497,277,648,407],
        [line(521,378,625,378)],["100 − (45 + 40) = 15"],[[572,294,"40"],[572,355,"45"],[572,392,"15"]]),
      step(tr("이번에는 원 전체를 기준으로 나누어요","Now divide by the area of the whole circle","改用整个圆的面积作分母"),
        tr("원 전체 넓이는 45＋15＝60이에요. 물어본 비율은 원 중에서 15가 차지하는 비율이므로 60분의 15, 즉 25%예요.","The whole circle has area 45＋15＝60. The required fraction is 15 out of 60, which is 25%.","整个圆的面积是45＋15＝60。所求部分占圆的六十分之十五，即25%。"),[497,278,648,409],
        [[[537,378],[547,392],[570,400],[592,395],[607,378]]],["15/60 = 1/4 = 25%"],[[574,356,"45"],[574,391,"15"]])
    ],practice(tr("두 도형을 합친 넓이가 100이고, 겹친 부분이 30, 삼각형에만 속하는 부분이 60이에요. 원에만 속하는 부분은 원 전체의 몇 %인가요?","The union area is 100, the overlap is 30 and the triangle-only area is 60. What percentage of the circle is outside the triangle?","合并面积为100，重叠面积为30，只在三角形内的面积为60。只在圆内的部分占整个圆的百分之几？"),25,tr("원에만 속한 넓이는 10이고 원 전체는 40이므로 25%예요.","The circle-only area is 10 and the circle area is 40, so the answer is 25%.","只在圆内的面积是10，整个圆是40，所以占25%。"))),
    lesson(19,"counting","split-lozenge-tilings-by-crossing-edges",tr("육각형 경계를 넘는 조각으로 채우는 방법 세기","Count lozenge tilings by whether tiles cross the hexagon edges","按菱形是否跨过六边形边界数铺法"),tr("왼쪽 도형을 삼각형 여섯 개씩 들어 있는 세 정육각형으로 나누어요.","Split the figure into three regular hexagons of six triangles each.","把图形分成三个正六边形，每个含六个小三角形。"),[
      step(tr("조각이 경계를 넘지 않으면 여덟 가지예요","There are eight tilings without crossings","没有跨界菱形时共有八种"),
        tr("작은 정육각형 안에서 이웃한 삼각형을 두 개씩 묶어요. 첫 삼각형은 왼쪽 이웃 또는 오른쪽 이웃과 묶을 수 있고 그 뒤 두 쌍은 정해져요. 세 정육각형 각각 두 가지라 모두 여덟 가지예요.","Each hexagon has a cycle of six triangles. The first triangle can pair with either neighbour, and the other two pairs are then fixed. Two choices per hexagon give eight tilings.","每个六边形有六个环绕的小三角形。选定一个，它可与左右任一相邻三角形配对；其余两对随之确定。每个各两种，共八种。"),[454,507,537,589],
        hexagonBorders,["2 × 2 × 2 = 8"]),
      step(tr("한 경계를 넘으면 나머지 두 경계도 넘어야 해요","One crossing forces crossings at the other two edges","跨过一条边界，就必须跨过另外两条"),
        tr("한 정육각형에서 삼각형 하나만 밖의 것과 짝지으면 홀수 개가 남아요. 두 공유 변을 모두 넘어야 하므로 결국 세 변을 다 넘어요. 각 정육각형에 연달아 남은 네 삼각형은 두 쌍으로 묶는 방법이 하나뿐이에요.","One crossing leaves five triangles in a hexagon, so both of its shared edges must be crossed. This forces all three crossings. The four triangles left in each hexagon pair up in just one way.","若一个六边形只让一个三角形跨界配对，内部会剩奇数个。因此两条共边都要跨，三条共边最终全被跨过。每个六边形内剩下连续四个三角形，只能这样配成两对。"),[454,507,537,589],
        crossBoundaryTiles,["8 + 1 = 9"])
    ],practice(tr("같은 작은 정육각형 네 개를 각각 마름모 세 개로 채워요. 마름모가 다른 정육각형으로 넘어가지 않을 때, 네 도형을 모두 채우는 방법은 몇 가지인가요?","Fill four separate small hexagons using three lozenges each. No lozenge crosses between them. How many ways can all four be filled?","四个分开的正六边形各用三个菱形铺满。菱形不跨界。四个全铺满共有多少种方法？"),16,tr("각 정육각형마다 두 가지가 있으므로 2×2×2×2＝16가지예요.","There are two tilings per hexagon, so 2×2×2×2＝16.","每个六边形各有两种铺法，所以2×2×2×2＝16。"))),
    lesson(20,"algebra","use-time-saved-to-find-the-distance-fraction",tr("줄어든 시간으로 자전거를 탄 거리의 비율 구하기","Find the fraction cycled from the time saved","用节省的时间求骑行路程占比"),tr("전부 걸었을 때와 전부 자전거를 탔을 때의 시간 차이부터 구해요.","Compare the times for walking all the way and cycling all the way.","先比较全程步行和全程骑行所用的时间。"),[
      step(tr("전부 자전거로 가면 40분을 줄여요","Cycling all the way would save 40 minutes","全程骑行可节省40分钟"),
        tr("같은 왕복 거리를 걸으면 60분, 자전거를 타면 20분이에요. 전체 거리를 걷는 대신 자전거로 가면 40분이 줄어요.","The same round trip takes 60 minutes on foot and 20 by bicycle. Replacing the whole walk with cycling saves 40 minutes.","同样的往返路程，步行需60分钟，骑行需20分钟。把全程步行改为骑行可省40分钟。"),[62,636,648,691],
        [line(504,687,632,687)],["60 − 20 = 40"]),
      step(tr("실제로 줄인 8분은 40분의 5분의 1이에요","The actual saving of 8 minutes is one fifth of 40","实际节省的8分钟是40分钟的五分之一"),
        tr("실제 52분이라 전부 걸을 때보다 8분 적게 걸렸어요. 같은 속력에서 거리에 비례해 시간이 줄어드므로 자전거를 탄 거리는 전체의 40분의 8, 즉 5분의 1이에요.","The actual trip took 52 minutes, saving 8. As the saving is proportional to the distance cycled, the fraction cycled is 8 out of 40, or one fifth.","实际用时52分钟，节省8分钟。节省时间与骑行路程成正比，所以骑行路程占四十分之八，即五分之一。"),[63,882,476,909],
        [rect(143,884,190,905)],["60 − 52 = 8","8/40 = 1/5"])
    ],practice(tr("같은 왕복길을 걸으면 50분, 자전거로는 20분이에요. 두 방법을 섞어 40분이 걸렸다면 자전거로 간 거리는 전체의 몇 분의 1인가요? 분모를 쓰세요.","Walking the whole journey takes 50 minutes, and cycling it takes 20. A mixed journey takes 40 minutes. Express the fraction cycled as one over a whole number, and enter the denominator.","全程步行需50分钟，全程骑行需20分钟。两种方式合计用40分钟。把骑行占比写成分子为1的分数，填分母。"),3,tr("전부 바꾸면 30분이 줄고 실제 10분이 줄었어요. 따라서 자전거로 간 거리는 3분의 1이에요.","Full cycling saves 30 minutes and the actual saving is 10, so one third was cycled.","全程改骑可省30分钟，实际省10分钟，骑行占三分之一。"))),
    lesson(21,"algebra","cancel-overlapping-cells-in-corner-sums",tr("겹치는 칸을 지워 모서리의 수 구하기","Cancel overlapping cells to solve for a corner","消去重叠格，求角上的数"),tr("대각선으로 마주 보는 작은 정사각형의 합을 두 개씩 묶어요.","Pair the opposite 2-by-2 squares along each diagonal.","把每条对角线上相对的两个2乘2小正方形配成一组。"),[
      step(tr("대각선으로 마주 보는 두 합을 더해요","Add the sums of diagonally opposite squares","把对角的两个小正方形的和相加"),
        tr("왼쪽 위와 오른쪽 아래의 2×2 합을 더해요. 오른쪽 위와 왼쪽 아래의 합을 더한 값과 같아요. 양쪽에서 변 가운데 네 칸은 한 번씩, 정가운데는 두 번씩 세어요.","Add the top-left and bottom-right 2-by-2 sums, then add the other two. The totals are equal. Both totals count each side-centre cell once and the middle cell twice.","先把左上与右下两个2乘2区域的和相加，再把另两个相加。两组总和相同。两边都把四条边的中格各算一次，中心格算两次。"),[546,115,648,216],
        [rect(557,122,613,177),rect(583,149,641,205)]),
      step(tr("양쪽에 겹치는 칸을 빼면 네 모서리만 남아요","Cancel the repeated cells to leave just the corners","消去共同的格后，只剩四个角"),
        tr("두 합에서 똑같이 들어간 칸을 빼면 왼쪽 위의 2와 오른쪽 아래의 3의 합이 오른쪽 위의 4와 왼쪽 아래 A의 합과 같아요. A는 1이에요.","After cancellation, only the corners remain. The top-left 2 plus bottom-right 3 equals the top-right 4 plus bottom-left A, giving A＝1.","消去两边共有的格后，只剩四个角。左上2加右下3等于右上4加左下A，所以A＝1。"),[545,114,648,216],
        [rect(558,123,581,147),rect(614,178,639,204),rect(613,123,639,147),rect(558,178,582,204)],["2 + 3 = 4 + A","A = 1"])
    ],practice(tr("3×3 표에서 모든 2×2 정사각형의 합이 같아요. 왼쪽 위가 8, 오른쪽 위가 6, 오른쪽 아래가 5라면 왼쪽 아래의 수는 얼마인가요?","All 2-by-2 sums in a 3-by-3 grid agree. The top left is 8, top right is 6 and bottom right is 5. Find the bottom left.","3乘3方格的四个2乘2区域的和都相同。左上为8、右上为6、右下为5。左下是多少？"),7,tr("마주 보는 모서리의 합이 같으므로 8＋5＝6＋A, 따라서 A는 7이에요.","Opposite corner sums are equal: 8＋5＝6＋A, so A is 7.","对角上的两数和相同：8＋5＝6＋A，故A＝7。"))),
    lesson(22,"number","list-signed-positions-on-a-line",tr("수직선에서 두 방향을 모두 확인해 거리 구하기","Check both directions on a number line","在数轴上检查左右两种方向"),tr("C를 0에 놓고 B를 오른쪽 20에 두어도 돼요. 그러면 A와 D는 어디에 올 수 있나요?","Put C at 0 and B at 20. Where can A and D be?","把C放在0、B放在20。A与D可能在哪些位置？"),[
      step(tr("A와 D가 올 수 있는 좌표를 각각 써요","List the two possible positions for A and for D","分别写出A、D的两个可能位置"),
        tr("좌우를 뒤집어도 거리는 같으므로 C를 0, B를 20에 두어요. A는 C에서 75 떨어져 −75 또는 75예요. D는 B에서 45 떨어져 −25 또는 65예요.","Reflecting the road preserves distances, so place C at 0 and B at 20. A can be −75 or 75. D can be 20−45 or 20＋45, meaning −25 or 65.","把整条路左右反过来不改变距离，可设C＝0、B＝20。A可在−75或75，D可在20−45或20＋45，即−25或65。"),[63,315,662,373],
        [line(165,348,479,348)],["A = −75, 75","D = −25, 65"]),
      step(tr("네 조합의 거리 중 80은 없어요","None of the four distances is 80","四种距离里没有80"),
        tr("두 마을의 거리는 좌표를 뺀 값의 절댓값이에요. A와 D의 좌표를 두 가지씩 짝지으면 50, 140, 100, 10 km가 나와요. 80 km는 될 수 없어요.","Distance is the absolute difference of the coordinates. Pair the two positions of A with the two of D to get 50, 140, 100 and 10 km. The distance cannot be 80 km.","距离等于坐标差的绝对值。把A、D的两个位置逐一配对，可得50、140、100、10千米。因此不可能是80千米。"),[73,427,583,458],
        [rect(298,430,355,454)],["50, 140, 100, 10"])
    ],practice(tr("수직선에서 C는 0, B는 8이에요. A는 C에서 6 떨어져 있고 D는 B에서 2 떨어져 있어요. A와 D 사이에 가능한 가장 큰 거리는 얼마인가요?","On a number line C is at 0 and B is at 8. A is 6 units from C and D is 2 from B. What is the largest possible distance from A to D?","数轴上C＝0、B＝8。A距C为6，D距B为2。A与D的最大可能距离是多少？"),16,tr("A를 −6에 두고 D를 10에 두면 가장 멀어 16이에요.","Place A at −6 and D at 10 to maximise the distance, giving 16.","让A在−6、D在10，两点最远，相距16。"))),
    lesson(23,"geometry","compare-two-rows-of-congruent-rectangles",tr("같은 직사각형을 두 방향으로 쌓아 변의 비 구하기","Find a side ratio from two rows of identical rectangles","用两种摆法求长方形边长之比"),tr("작은 직사각형의 짧은 변과 긴 변을 따로 표시해요.","Mark the short and long sides of a small rectangle.","分别标出小长方形的短边与长边。"),[
      step(tr("가로 한 줄에 짧은 변 4개 또는 긴 변 3개가 놓여요","Four short sides span the same width as three long sides","四条短边与三条长边一样宽"),
        tr("위쪽 네 직사각형의 짧은 변 네 개가 큰 직사각형의 가로 길이예요. 아래쪽에서는 긴 변 세 개가 같은 가로를 채워요. 짧은 변을 3으로 두면 긴 변은 4예요.","The top row spans the width with four short sides. The lower row spans the same width with three long sides. Choosing the short side as 3 makes the long side 4.","上一排四条短边与下一排三条长边铺满相同的宽度。把短边记为3，长边就是4。"),[519,469,650,580],
        [line(531,492,635,492),line(531,554,635,554)],["4 × 3 = 3 × 4"]),
      step(tr("큰 직사각형의 가로는 12, 세로는 7이에요","The overall width is 12 and the height is 7","大长方形的宽是12，高是7"),
        tr("위쪽 행의 높이는 긴 변 4, 아래쪽 행의 높이는 짧은 변 3이라 큰 직사각형의 세로 길이는 7이에요. 가로 AB를 세로 BC로 나눈 값은 7분의 12예요.","The top row is 4 high and the lower row is 3 high, giving height 7. Divide width AB by height BC to get twelve sevenths.","上排高4，下排高3，总高7。宽AB除以高BC，得七分之十二。"),[519,469,651,582],
        [line(531,492,635,492),line(635,492,635,553)],["AB = 12","BC = 4 + 3 = 7","12/7"])
    ],practice(tr("같은 직사각형을 윗줄에 짧은 변을 가로로 하여 5개, 아랫줄에 긴 변을 가로로 하여 4개 놓았어요. 두 줄의 폭이 같고 짧은 변이 4 cm일 때 두 줄을 합친 높이는 몇 cm인가요?","Five identical rectangles span the top row on their short sides and four span the lower row on their long sides. The widths agree, and the short side is 4 cm. Find the total height in centimetres.","同样的小长方形，上排沿短边横放5个，下排沿长边横放4个。两排等宽，短边4厘米，总高是多少厘米？"),9,tr("5×4＝20 cm가 긴 변 네 개의 길이이므로 긴 변은 5 cm예요. 두 줄을 쌓으면 5＋4＝9 cm예요.","Five short sides span 20 cm, so four long sides give 5 cm each. The two row heights add to 9 cm.","5条短边总长20厘米，等于4条长边长度，所以长边5厘米。两排总高为9厘米。"))),
    lesson(24,"algebra","retain-as-much-as-the-limiting-colour-allows",tr("잘못 섞인 물감에서 남길 수 있는 최대 양 구하기","Keep as much of the paint as the target mix allows","求错配颜料最多能保留多少"),tr("처음 섞인 물감에서 일부를 버려도 남은 파랑의 비율은 그대로예요.","Discarding some of the mixture leaves its blue fraction unchanged.","倒掉一部分混合颜料后，剩余颜料中蓝色的比例不变。"),[
      step(tr("남은 물감의 5분의 3은 파랑이에요","Three fifths of the retained paint is blue","剩余颜料的五分之三是蓝色"),
        tr("그림은 목표인 파랑 2 L와 노랑 3 L를 보여 줘요. 잘못 섞은 물감은 그 반대라 몇 L를 남기든 5분의 3이 파랑이에요. 남긴 물감에 파랑이 2 L를 넘으면 안 돼요.","The diagram shows the target of 2 L blue and 3 L yellow. The mistaken mix reverses these amounts, so three fifths of anything kept is blue. At most 2 L of blue may remain.","图中是目标配比：蓝色2升、黄色3升。错配时两者调换，保留的混合颜料有五分之三是蓝色。蓝色最多可保留2升。"),[538,658,650,739],
        [rect(545,665,582,700)],["3/5"]),
      step(tr("파랑이 2 L 남을 때 가능한 만큼 보존한 거예요","Keep the amount that contains exactly 2 L of blue","保留恰含2升蓝色的混合颜料"),
        tr("파랑 2 L를 남기려면 혼합 물감은 2를 5분의 3으로 나눈 3분의 10 L까지 남길 수 있어요. 5 L에서 그만큼 남기면 버릴 양은 3분의 5 L예요. 부족한 3분의 5 L는 노랑으로 채워요.","Keep 2 divided by three fifths, or ten thirds of a litre. Discard the remaining five thirds of a litre and replace it with that much yellow. The final mix has exactly 2 L blue and 3 L yellow.","可保留的量是2除以五分之三，即三分之十升。倒掉剩余的三分之五升，再补等量黄色，最终正好有2升蓝色和3升黄色。"),[538,659,651,741],
        [rect(545,665,583,700),rect(592,665,645,700)],["2 ÷ 3/5 = 10/3","5 − 10/3 = 5/3"])
    ],practice(tr("파랑 8 L와 노랑 4 L를 잘못 섞었어요. 이 중 일부를 버리고 노랑을 더해 파랑 4 L와 노랑 8 L가 섞인 12 L를 만들어요. 최소 몇 L를 버려야 하나요?","A 12 L mixture contains 8 L blue and 4 L yellow. Discard some and add yellow to make 12 L with 4 L blue and 8 L yellow. What is the least number of litres to discard?","12升混合颜料里含8升蓝色与4升黄色。倒掉一部分后加黄，配成含4升蓝与8升黄的12升。至少倒掉几升？"),6,tr("파랑을 절반으로 줄이려면 혼합 물감도 절반인 6 L를 버려야 해요. 노랑 6 L를 채우면 목표 비율이 돼요.","Halving the blue content requires discarding half the mixture, or 6 L. Replace it with 6 L of yellow.","要让蓝色减半，须倒掉一半混合颜料，即6升。再补6升黄色即可。"))),
    lesson(25,"geometry","add-surface-areas-to-cancel-covered-faces",tr("붙인 세 경우의 겉넓이를 더해 벽돌 하나의 겉넓이 구하기","Add the three surface areas to recover one brick's surface area","将三种表面积相加求一块砖的表面积"),tr("두 벽돌이 닿으면 서로 맞닿은 면 두 개가 겉에서 사라져요.","When the bricks touch, the two touching faces disappear from the exterior.","两砖拼接时，相贴的两个面不再露在外面。"),[
      step(tr("붙이는 방향마다 다른 면 한 쌍이 가려져요","Each arrangement hides a different pair of faces","三种拼法各遮住一对不同的面"),
        tr("벽돌 하나의 겉넓이를 S라 해요. 두 벽돌을 서로 다른 면끼리 붙인 세 경우에서, 각각 벽돌 하나의 마주 보는 면 한 쌍만큼이 겉넓이 2S에서 빠져요.","Let S be one brick's surface area. Each arrangement starts with 2S and hides a pair equal in area to one of the three opposite-face pairs on a single brick.","设一块砖的表面积为S。每种拼法原有2S，再减去隐藏的两个面。它们的面积等于单块砖上三对相对面中的一对。"),[435,89,651,220],
        [line(520,138,556,138),line(481,194,507,170),line(580,159,615,159)]),
      step(tr("빠진 면을 모두 합치면 벽돌 한 개 분량이에요","All hidden pairs together make the surface of one brick","三个被遮住的面组恰好组成一块砖的表面"),
        tr("세 경우에 가려진 면은 가로·세로·높이 방향에서 한 쌍씩이라 넓이의 합이 S예요. 겉넓이 세 개를 모두 더하면 6S−S＝270이므로 S는 54예요.","Across the three arrangements, one pair of each type is hidden, totalling S. The given areas therefore add to 6S−S＝270, so S＝54.","三种摆法各遮住不同方向的一对面，合计面积为S。因此三个表面积相加为6S−S＝270，得S＝54。"),[434,88,656,215],
        [rect(512,99,535,119),rect(479,147,510,168),rect(610,119,641,137)],["72 + 96 + 102 = 270","270 ÷ 5 = 54"])
    ],practice(tr("같은 직육면체 두 개를 세 방향으로 붙여 만든 도형의 겉넓이가 40, 48, 52 cm²예요. 직육면체 하나의 겉넓이는 몇 cm²인가요?","Joining two identical cuboids in three orientations gives surface areas of 40, 48 and 52 cm². Find the surface area of one cuboid in square centimetres.","两个相同的长方体沿三个方向拼接，所得表面积是40、48、52平方厘米。单个长方体表面积是多少平方厘米？"),28,tr("세 겉넓이의 합 140은 직육면체 하나의 겉넓이의 다섯 배라서 28 cm²예요.","The total of 140 is five times the surface area of one cuboid. Divide by five to get 28 cm².","三个表面积之和140是一个长方体表面积的5倍，所以是28平方厘米。"))),
    lesson(26,"counting","prove-a-minimum-with-disjoint-bars",tr("겹치지 않는 띠로 최소 색칠 칸 수 구하기","Use disjoint bars to prove the minimum number of coloured cells","用不重叠的长条证明最少涂色格数"),tr("먼저 서로 겹치지 않는 네 칸짜리 띠를 가능한 많이 찾아요.","First look for several four-cell strips that share no cells.","先找出若干互不重叠的四格长条。"),[
      step(tr("각각 다른 색칠 칸이 필요한 띠가 여섯 개예요","Six disjoint strips need six different coloured cells","六条互不重叠的长条各需一个涂色格"),
        tr("각 행의 왼쪽 네 칸을 띠로 잡으면 서로 겹치지 않는 띠가 다섯 개예요. 맨 오른쪽 열의 위쪽 네 칸도 이들과 겹치지 않아요. 여섯 띠에 색칠 칸이 하나씩 필요해요.","Take the first four cells of each row and the top four of the last column. These six strips share no cells, so each needs a different coloured cell.","取每行左边四格，再取最右列上方四格。六条互不重叠，各自至少需要一个涂色格。"),[479,304,580,402],
        [rect(488,312,552,393),line(488,328,552,328),line(488,344,552,344),line(488,361,552,361),line(488,377,552,377),[[552,312],[569,312],[569,377],[552,377]]]),
      step(tr("실제로 여섯 칸을 색칠해 모든 띠에 닿게 할 수 있어요","Six cells can in fact meet every strip","确实能用六个涂色格覆盖所有长条"),
        tr("가운데 행의 양 끝과, 나머지 네 행의 표시된 칸에 색칠해요. 가운데 행 외에는 모두 가운데 세 칸 안에 색칠이 있고, 열도 모두 가운데 세 칸에 적어도 하나 있어요. 그래서 네 칸짜리 띠마다 색칠이 있어요.","Colour both ends of the middle row and the four other marked cells. Every other row has a colour in its middle three cells. So does each column. Both four-cell strips of the middle row hit an end.","把中间行两端和其余四个标出的格涂色。其余各行与每列的中间三格内都至少有一格涂色。中间行的两条四格长条则各碰到一端。"),[478,305,582,404],
        [rect(488,312,569,393), ...sixColoredCells.flatMap(([col,row]) => {
          const x=488+16.2*col,y=312+16.2*row;
          return [rect(x+2,y+2,x+14,y+14),line(x+3,y+13,x+13,y+3)];
        })],["6"])
    ],practice(tr("4×4 정사각형에서 모든 가로줄과 세로줄에 색칠한 칸이 하나 이상 있어야 해요. 최소 몇 칸을 색칠해야 하나요?","In a 4-by-4 grid, each full row and each full column must contain a coloured cell. What is the least number of coloured cells?","4乘4方格中，每整行与每整列都至少含一个涂色格。最少要涂几格？"),4,tr("네 행마다 한 칸이 필요해서 적어도 네 칸이에요. 대각선의 네 칸을 색칠하면 각 열에도 한 칸씩 들어가요.","The four rows each need a cell, so at least four. Colour the four diagonal cells to meet each column too.","四行各至少一格，所以至少四格。涂对角线上的四格，每列也恰好有一格。"))),
    lesson(27,"counting","compare-today-and-yesterday-in-truth-tables",tr("오늘과 어제의 진실 여부를 비교해 요일 정하기","Compare today's and yesterday's truth status","比较今天和昨天说真话还是说谎"),tr("‘어제가 거짓말하는 날이었다’가 참인 날과, 실제로 참말하는 날이 같아야 해요.","On a truth-telling day the statement must be true, and on a lying day it must be false.","说真话的日子这句话要为真，说谎的日子则要为假。"),[
      step(tr("얼룩말의 말은 월요일이나 목요일에만 맞아요","The zebra's statement fits only Monday or Thursday","斑马的话只可能在星期一或星期四说"),
        tr("얼룩말은 월·화·수에 거짓말해요. 월요일에는 전날인 일요일에 참말했으니 그 문장이 거짓이라 가능해요. 목요일에는 전날인 수요일에 거짓말했으니 그 문장이 참이라 가능해요. 다른 날은 말과 규칙이 어긋나요.","The zebra lies on Monday, Tuesday and Wednesday. On Monday, the claim about Sunday is false; on Thursday, the claim about Wednesday is true. On every other day the claim conflicts with the zebra's rule.","斑马周一到周三说谎。周一说昨天周日说谎是假的，符合规则。周四说昨天周三说谎是真的，也符合规则。其他日子都不符。"),[62,495,662,583],
        [line(350,530,613,530)]),
      step(tr("표범의 말까지 맞는 요일은 목요일이에요","Only Thursday fits the panther's rule as well","也符合黑豹规则的只有星期四"),
        tr("월요일에 표범은 참말하지만 전날인 일요일도 참말하는 날이라 어제가 거짓말하는 날이었다고 할 수 없어요. 목요일에는 표범이 거짓말해요. 수요일에 실제로 참말했으니 그 말은 거짓이라 목요일이 맞아요.","On Monday the panther tells the truth, but its claim about Sunday is false. On Thursday it lies, and the claim about Wednesday is false. Thus both rules fit Thursday.","黑豹周一说真话，但周日也说真话，昨天说谎的说法不成立。黑豹周四说谎，而周三确实说真话，所以这句话为假，周四符合两者规则。"),[74,684,473,724],
        [rect(78,690,153,706)])
    ],practice(tr("여우는 월요일과 화요일에만 거짓말해요. 오늘 여우가 ‘어제는 내가 거짓말하는 날이었어’라고 했어요. 가능한 요일은 몇 개인가요?","A fox lies only on Monday and Tuesday. Today it says that yesterday was a lying day. How many days of the week fit?","狐狸只在周一和周二说谎。它今天说昨天是自己说谎的日子。符合条件的是几天？"),2,tr("월요일의 어제인 일요일은 참말하는 날이라 문장이 거짓이에요. 수요일에는 어제인 화요일에 거짓말했으니 문장이 참이에요. 이 두 날만 가능해요.","On Monday the claim about Sunday is false. On Wednesday the claim about Tuesday is true. These are the only two possible days.","周一说周日说谎为假，周三说周二说谎为真。只有这两天符合。"))),
    lesson(28,"number","work-backwards-with-doubling-gaps",tr("점 사이의 간격 수를 거꾸로 계산하기","Work backwards by counting the gaps between points","按点之间的间隔数倒推"),tr("점이 두 개면 그 사이 간격은 몇 개인가요? 점을 하나 더 넣으면 어떻게 되나요?","Two points form one gap. What happens after inserting a point?","两个点之间有一个间隔。插入一点后，间隔数怎样变？"),[
      step(tr("한 번마다 점 사이의 간격 수가 두 배예요","Each round doubles the number of gaps","每轮都使间隔数加倍"),
        tr("간격마다 점을 하나 넣으면 간격이 둘로 나뉘어요. 처음 한 번과 추가 세 번, 모두 네 번이므로 간격 수는 처음의 16배예요.","Each insertion splits one gap into two. There are four rounds, the first and three repeats, so the gap count is multiplied by 16.","每个间隔插一点后变为两个。第一次加上之后三次，共四轮。间隔数变为最初的16倍。"),[63,744,590,827],
        [line(447,780,549,780)],["2 × 2 × 2 × 2 = 16"]),
      step(tr("224개의 간격에서 처음 점 15개를 구해요","Work back from 224 gaps to 15 starting points","从224个间隔倒推出最初有15个点"),
        tr("끝에 점이 225개면 간격은 224개예요. 224를 16으로 나누면 처음 간격이 14개고, 점은 하나 더 많은 15개예요.","With 225 final points there are 224 gaps. Dividing by 16 gives 14 starting gaps and therefore 15 starting points.","最后225个点有224个间隔。224除以16得最初的14个间隔，所以最初有15个点。"),[71,895,463,925],
        [rect(187,896,232,919)],["224 ÷ 16 = 14","14 + 1 = 15"])
    ],practice(tr("이웃한 두 점 사이에 점을 하나씩 넣는 일을 세 번 했더니 점이 57개가 됐어요. 처음 점은 몇 개였나요?","Insert a point into every gap for three rounds. There are now 57 points. How many were there initially?","每轮在每对相邻点之间插入一点，做三轮后共有57个点。最初有几个点？"),8,tr("마지막 간격은 56개이고 처음 간격은 56÷8＝7개라 점은 8개예요.","The final 56 gaps give 56÷8＝7 initial gaps, hence eight initial points.","最后56个间隔，最初有56÷8＝7个间隔，所以有8个点。"))),
    lesson(29,"geometry","propagate-base-and-exterior-angles",tr("이등변삼각형의 밑각과 외각으로 꼭짓각 구하기","Use base and exterior angles to find the apex angle","用等腰三角形的底角和外角求顶角"),tr("각 BAC를 x라 하고 길이가 같은 두 변이 만드는 삼각형을 하나씩 찾아요.","Call angle BAC x and identify the equal sides in each small triangle.","设∠BAC为x，依次找出每个小三角形的两条等长边。"),[
      step(tr("A에서 시작해 각 BDC와 DEC를 구해요","Find angles BDC and DEC starting from A","从A出发，求∠BDC与∠DEC"),
        tr("AD＝DB라 각 ABD도 x예요. D에서 각 BDC는 삼각형 ADB의 외각이므로 2x예요. CD＝CE이고 B·E·D가 한 직선에 있으므로 각 DEC도 2x예요.","AD＝DB makes angle ABD equal x. Angle BDC is exterior to triangle ADB, so it is 2x. With CD＝CE and B, E, D collinear, angle DEC is also 2x.","AD＝DB，所以∠ABD＝x。∠BDC是三角形ADB的外角，因此为2x。CD＝CE且B、E、D共线，所以∠DEC也是2x。"),[85,203,216,350],
        triangleMarks.first.paths,["x + x = 2x"],triangleMarks.first.labels),
      step(tr("각 ABC와 ACB가 각각 2x예요","Angles ABC and ACB are each 2x","∠ABC与∠ACB都等于2x"),
        tr("각 DEC는 삼각형 BEC의 외각이라 두 밑각의 합 2x예요. BE＝EC라 두 밑각은 각각 x예요. 큰 삼각형의 각 B는 x＋x이고 각 C도 같은 크기예요. 5x＝180°라 x는 36°예요.","Angle DEC is exterior to triangle BEC, so its two equal base angles add to 2x and are x each. Angle ABC is x＋x, and angle ACB equals it. Then 5x＝180°, giving x＝36°.","∠DEC是三角形BEC的外角，两个相等的底角之和为2x，所以各为x。∠ABC＝x＋x，∠ACB也相等。5x＝180°，得x＝36°。"),[85,203,216,350],
        triangleMarks.second.paths,["x + 2x + 2x = 180°","x = 36°"],triangleMarks.second.labels)
    ],practice(tr("이등변삼각형의 한 밑각은 꼭짓각의 두 배예요. 꼭짓각은 몇 도인가요?","Each base angle of an isosceles triangle is twice its apex angle. Find the apex angle in degrees.","等腰三角形的每个底角都是顶角的两倍。顶角是多少度？"),36,tr("꼭짓각을 x라 하면 x＋2x＋2x＝180°라 x는 36°예요.","Let the apex angle be x. Then x＋2x＋2x＝180°, giving 36°.","设顶角为x，则x＋2x＋2x＝180°，得36°。"))),
    lesson(30,"algebra","count-how-often-each-koala-appears-in-a-total",tr("각 코알라가 전체 합에 몇 번 들어가는지 세기","Count how often each koala contributes to the total","数每只考拉在总数中被计算几次"),tr("공원 하나의 코알라가 어느 공원들의 캥거루 수에 반영되는지 생각해요.","Pick one koala and consider which parks' kangaroo counts include it.","选一只考拉，想想哪些公园的袋鼠数包含它。"),[
      step(tr("코알라 한 마리는 다른 여섯 공원에서 한 번씩 세어요","Each koala is counted once by each of the other six parks","每只考拉被另外六个公园各计一次"),
        tr("어떤 코알라가 첫 공원에 있으면 첫 공원의 캥거루 수에는 들어가지 않아요. 대신 다른 여섯 공원의 캥거루 수에는 한 번씩 들어가요. 어느 공원의 코알라도 마찬가지예요.","A koala in park 1 is excluded from park 1's kangaroo count, but included once in each of the other six counts. The same holds for every koala.","第一座公园的一只考拉不计入本园的袋鼠数，但在其余六座公园的袋鼠数中各计一次。其他考拉同样如此。"),[61,392,650,452],
        [line(296,433,621,433)],["7 − 1 = 6"]),
      step(tr("전체 캥거루 수를 6으로 나누어요","Divide the total number of kangaroos by six","袋鼠总数除以6"),
        tr("캥거루 수를 모두 더한 2022는 코알라 수의 여섯 배예요. 그래서 일곱 공원 전체의 코알라는 2022÷6＝337마리예요.","The combined kangaroo count 2022 is six times the koala total. Divide 2022 by 6 to get 337 koalas.","袋鼠总数2022是考拉总数的6倍。2022除以6，得337只考拉。"),[75,522,578,552],
        [rect(188,527,233,548)],["2022 ÷ 6 = 337"])
    ],practice(tr("공원 다섯 곳에서 각 공원의 다람쥐 수가 나머지 네 공원의 토끼 수를 더한 것과 같아요. 다람쥐는 모두 124마리예요. 토끼는 모두 몇 마리인가요?","In five parks, each park has as many squirrels as there are rabbits in the other four parks combined. There are 124 squirrels overall. How many rabbits are there?","五座公园中，每座的松鼠数等于其余四座的兔子总数。松鼠共有124只。兔子共有多少只？"),31,tr("토끼 한 마리가 다른 네 곳에서 한 번씩 세어져요. 토끼는 124÷4＝31마리예요.","Each rabbit is counted by the other four parks. There are 124÷4＝31 rabbits.","每只兔子被其他四座公园各计一次。兔子有124÷4＝31只。")))
  ];
});
