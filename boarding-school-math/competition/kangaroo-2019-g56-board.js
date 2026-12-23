(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2019Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Last numbered question on each page of the 2019 Cyprus edition.
  const pageEnds = [5, 8, 13, 18, 21, 24, 27, 30];
  const answers = "BCDEEDDCBACCCBACBDADCEDCBBDADC";
  const questionFrames = [
    [75, 174, 658, 377], [75, 387, 658, 520], [75, 535, 658, 591], [75, 598, 658, 704],
    [75, 744, 658, 887], [75, 136, 658, 487], [75, 492, 658, 680], [75, 686, 658, 810],
    [75, 121, 658, 225], [75, 251, 658, 408], [75, 467, 658, 626], [75, 651, 658, 766],
    [75, 783, 658, 894], [75, 121, 658, 263], [75, 282, 658, 396], [75, 402, 658, 524],
    [75, 525, 658, 740], [75, 750, 658, 878], [75, 121, 658, 306], [75, 331, 658, 585],
    [75, 637, 658, 881], [75, 119, 658, 367], [75, 375, 658, 517], [75, 567, 658, 792],
    [75, 121, 658, 447], [75, 475, 658, 597], [75, 603, 658, 840], [75, 121, 658, 548],
    [75, 584, 658, 710], [75, 742, 658, 884]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 708, 841.92 / 1002]
  });

  return [
    lesson(1,"geometry","keep-the-original-lines-when-finishing-a-drawing",tr("그려진 선을 그대로 두고 완성한 그림 찾기","Find the finished picture that retains the original lines","找出保留原来线条的完成图"),tr("이미 그려진 귀와 코의 모양이 그대로 남아 있는지 보세요.","Check whether the existing ears and nose have kept their shapes.","观察原有的耳朵与鼻子形状有没有改变。"),[
      step(tr("귀는 속이 검고 코는 아래로 향한 짧은 삼각형이에요","The ears are solid and the nose is a short downward triangle","耳朵是实黑色，鼻子是朝下的短三角形"),
        tr("처음 그림에서 귀 안쪽까지 색이 차 있고, 코는 꼭짓점이 아래를 향해요. 처음 그려진 모양을 바꾸지 않고 남겨야 해요.","In the original drawing the ears are filled in, and the triangular nose points down. These shapes need to remain as drawn.","原图耳朵内部是实黑色，三角形鼻子的尖端朝下。完成图要保留这些形状。"),[80,243,150,309],
        [rect(88,253,131,273),rect(100,280,117,295)],[]),
      step(tr("귀의 색과 코의 모양이 그대로 남은 그림은 B예요","B keeps both ear colouring and nose shape","B同时保留了耳朵颜色与鼻子的形状"),
        tr("A는 코가 길고, C는 귀가 비어 보여요. D는 코의 방향이 위쪽이고 E의 코는 원이에요. B는 원래 귀와 코를 모두 남겨요.","A lengthens the nose, C leaves white inside the ears, D points the nose up, and E has a round nose. B keeps both original features.","A的鼻子变长了，C的耳朵内部留白，D的鼻尖朝上，E是圆鼻子。B保留了原来的耳朵与鼻子。"),[79,313,592,387],
        [rect(190,316,238,375),rect(208,345,223,358)],[])
    ],practice(tr("기존 그림에 검은 귀 두 개와 세모 코가 있어요. 그대로 두고 눈 두 개와 입 하나를 더 그렸다면 새롭게 그린 부분은 몇 개예요?","A drawing already has two black ears and a triangular nose. You add two eyes and one mouth without changing them. How many features are new?","已有两只黑耳朵和一个三角形鼻子。保留它们，再画两只眼睛和一张嘴。新添了几个部分？"),3,tr("눈 두 개와 입 한 개라 모두 세 개예요.","Two eyes and one mouth make three new features.","两只眼睛加一张嘴，共三个。"))),
    lesson(2,"number","build-seventeen-with-bundles-of-five",tr("5씩 묶고 남은 수로 17 나타내기","Build 17 from groups of five and ones","用五个一组和单个表示17"),tr("막대마다 5를 세고 나머지는 점으로 나타내요.","Count five for each bar and use a dot for each remaining one.","每条横线代表5，剩余的每个1用一个圆点。"),[
      step(tr("17에서 5씩 세 번 묶으면 2가 남아요","Three groups of five leave two ones","17分成三组5后还剩2"),
        tr("막대 세 개면 5가 세 번이라 15예요. 17을 만들려면 점 두 개를 더해야 해요.","Three bars make 15. Two dots give the remaining two, making 17.","三条横线表示15，还要加两个圆点表示剩下的2，得到17。"),[78,390,623,455],
        [line(85,438,384,438)],["17 = 3 × 5 + 2"]),
      step(tr("C에서 막대 세 개와 점 두 개를 찾을 수 있어요","C has three bars and two dots","C有三条横线与两个圆点"),
        tr("C에는 막대가 세 개, 점이 두 개 있어요. 15와 2를 더하면 17이에요.","C shows three bars and two dots. Add 15 and 2 to get 17.","C有三条横线和两个圆点。15加2等于17。"),[79,467,506,517],
        [rect(271,470,332,514)],["5 + 5 + 5 + 1 + 1 = 17"])
    ],practice(tr("막대 하나가 5이고 점 하나가 1이에요. 막대 두 개와 점 세 개는 어떤 수인가요?","One bar represents 5 and one dot represents 1. What number is two bars and three dots?","一条横线代表5，一个圆点代表1。两条横线加三个圆点表示多少？"),13,tr("막대 두 개는 10이고 점 세 개는 3이라 13이에요.","Two bars give 10 and the three dots give 3, for 13.","两条横线是10，三个圆点是3，共13。"))),
    lesson(3,"number","evaluate-multiplication-before-addition",tr("곱셈부터 계산한 뒤 더하기","Multiply before adding","先算乘法，再算加法"),tr("곱셈과 덧셈이 한 식에 있다면 곱셈부터 계산해요.","Do the multiplication before the additions.","同一个算式中有乘法和加法时，先算乘法。"),[
      step(tr("먼저 20×19를 계산해요","First calculate 20 times 19","先算20乘19"),
        tr("20에 19를 곱한 값은 20을 스무 번 더한 400에서 20을 한 번 뺀 380이에요.","20 times 19 is one lot of 20 less than 20 times 20, giving 380.","20乘19比20乘20少一个20，等于380。"),[76,505,308,557],
        [line(101,534,168,534)],["20 × (20 − 1) = 380"]),
      step(tr("380에 20과 19를 차례로 더해요","Add 20 and 19 to 380","在380上再加20和19"),
        tr("380＋20은 400이고 19를 더하면 419예요. 키프로스 시험지에서 419는 보기 D예요.","Adding 20 gives 400, and adding 19 gives 419. In the Cyprus paper, 419 is option D.","先加20得400，再加19得419。塞浦路斯试卷上419是选项D。"),[77,568,582,604],
        [rect(380,575,447,597)],["380 + 20 + 19 = 419"])
    ],practice(tr("30×9＋30＋9를 계산하면 얼마인가요?","What is 30×9＋30＋9?","30×9＋30＋9等于多少？"),309,tr("곱셈을 먼저 해서 270을 얻고, 30과 9를 더하면 309예요.","Multiply first for 270, then add 30 and 9 to get 309.","先乘得270，再加30和9，得309。"))),
    lesson(4,"number","find-the-smallest-group-after-using-all-the-others",tr("먼저 모두 뽑아 보는 방법으로 최소 인원 구하기","Use all available boys to minimise the number of girls","先把男孩都选上，再求最少的女孩数"),tr("절반이 몇 명인지 구한 뒤 남자아이가 전부 가는 경우를 생각해 보세요.","Find half of the whole group, then try sending every boy.","先求总人数的一半，再想一想所有男孩都去的情况。"),[
      step(tr("전체 26명의 절반은 13명이에요","Half of 26 children is 13","26人的一半是13人"),
        tr("여자아이 14명과 남자아이 12명을 더하면 26명이에요. 그중 절반인 13명이 산책을 가요.","Fourteen girls and twelve boys give 26 children. Half, or thirteen, go for a walk.","14名女孩与12名男孩共26人，有一半去散步，也就是13人。"),[75,603,640,678],
        [line(85,634,551,634)],["(14 + 12) ÷ 2 = 13"]),
      step(tr("남자아이가 모두 가도 한 자리는 남아요","Even if all the boys go, one place remains","即使男孩全去，还缺一个位置"),
        tr("13명 중 남자아이를 가장 많이 뽑으면 12명이에요. 그러면 13명을 채우기 위해 여자아이가 정확히 한 명 필요해요.","There can be at most twelve boys among the thirteen. That leaves exactly one place for a girl.","13人中男孩最多有12人，所以刚好还需一名女孩。"),[76,681,620,716],
        [rect(417,684,462,709)],["13 − 12 = 1"])
    ],practice(tr("남자아이 8명과 여자아이 14명 중 절반이 체험에 참가해요. 여자아이는 적어도 몇 명 참가하나요?","Half of eight boys and fourteen girls take part. At least how many girls take part?","8名男孩和14名女孩中有一半参加活动。至少有几名女孩参加？"),3,tr("11명 중 남자아이를 8명 모두 넣어도 여자아이가 세 명 필요해요.","Eleven take part. Even with all eight boys, three girls are needed.","共有11人参加。即使8名男孩都参加，也需3名女孩。"))),
    lesson(5,"geometry","exclude-opposite-die-faces-at-a-visible-corner",tr("서로 마주 보는 눈을 이용해 주사위 찾기","Exclude opposite faces visible at the same corner","利用骰子的相对面排除不可能的选项"),tr("서로 마주 보는 두 면은 같은 꼭짓점에서 볼 수 없어요.","Two opposite faces cannot be seen around the same corner.","相对的两个面不可能在同一个顶点相接。"),[
      step(tr("마주 보는 눈을 세 쌍으로 맞춰요","Pair the opposite faces","把相对的点数组成三对"),
        tr("두 면의 눈을 더하면 7이므로 마주 보는 쌍은 1과 6, 2와 5, 3과 4예요. A는 2와 5, B와 C는 3과 4, D는 1과 6이 한 꼭짓점에서 함께 보여요. 마주 보는 두 면은 한 꼭짓점에서 만날 수 없어요.","Opposite faces are 1 and 6, 2 and 5, and 3 and 4. A shows 2 and 5 together, B and C show 3 and 4, and D shows 1 and 6. Opposite faces cannot meet at a corner.","相对面的点数和是7，所以相对面是1与6、2与5、3与4。A同时显示2和5，B和C同时显示3和4，D同时显示1和6。相对面不能在一个顶点相接。"),[76,826,602,895],
        [rect(97,830,144,888),rect(219,829,269,887),rect(329,827,393,887),rect(455,829,524,886)],["A: 2 + 5 = 7","B, C: 3 + 4 = 7","D: 1 + 6 = 7"]),
      step(tr("E에서는 마주 보는 두 면이 함께 보이지 않아요","E shows one face from each opposite pair","E只显示每对相对面中的一个面"),
        tr("E는 윗면에 6, 앞면에 2, 오른쪽 면에 4를 보여 줘요. 보이지 않는 맞은편은 각각 1, 5, 3이므로 세 면은 모두 서로 만날 수 있어요. 따라서 E가 답이에요.","E shows 6 on top, 2 in front and 4 on the right. Their unseen opposite faces are 1, 5 and 3, so these three visible faces can meet. E is the answer.","E的顶面是6，前面是2，右面是4。它们看不见的相对面分别是1、5、3，因此这三个可见面可以相邻相接。答案是E。"),[520,818,628,897],
        [rect(568,824,623,894)],[])
    ],practice(tr("한 주사위에서 마주 보는 면의 눈의 합은 7이에요. 눈이 4인 면의 맞은편에는 눈이 몇 개 있나요?","Opposite faces on a die sum to 7. How many dots are opposite the face with four dots?","骰子相对面的点数和是7。4点的对面是几点？"),3,tr("4와 3을 더하면 7이라 답은 3이에요.","Four and three make seven, so the answer is three.","4加3等于7，所以对面是3点。"))),
    lesson(6,"geometry","use-edge-directions-to-rule-out-a-regular-polygon",tr("선분의 방향을 보고 그릴 수 없는 정다각형 찾기","Use the edge directions to rule out a regular polygon","根据线段方向排除一个正多边形"),tr("정팔각형의 변을 따라 한 꼭짓점씩 돌 때 방향이 몇 도씩 바뀌나요?","How far do you turn at each corner of a regular octagon?","沿正八边形的边走，每经过一个顶点转过多少度？"),[
      step(tr("그림의 선은 30° 간격의 방향으로 이어져요","The design uses directions spaced 30 degrees apart","图案中的线段方向相隔30°的整数倍"),
        tr("그림에는 가로·세로 선과 정삼각형·정육각형에서 생기는 기울어진 선이 있어요. 방향을 비교하면 모두 30°의 배수만큼 차이 나요.","The picture contains horizontal and vertical edges and sloping edges of equilateral triangles and regular hexagons. Differences between the edge directions are multiples of 30 degrees.","图中有横线、竖线，以及正三角形和正六边形的斜边。比较方向，差都是30°的整数倍。"),[77,167,220,249],
        [line(84,174,143,174),line(84,174,84,220),line(105,213,113,199),line(112,212,127,203)],["30°, 60°, 90°"]),
      step(tr("정팔각형의 45° 방향 전환은 만들 수 없어요","The 45-degree turn of an octagon is unavailable","不能转出正八边形需要的45°"),
        tr("정팔각형은 한 바퀴 360°를 여덟 번 같은 각으로 돌아 각 꼭짓점에서 45°씩 방향을 바꿔요. 그림의 선으로는 45°만큼 방향을 바꿀 수 없어서 D가 답이에요.","A regular octagon turns through eight equal angles in a full 360-degree turn. Each is 45 degrees, which is unavailable between the drawn edges. So the answer is D.","正八边形一圈转360°，八次等角转弯，每次45°。图中线段的方向差无法得到45°，因此选D。"),[76,367,469,453],
        [rect(80,397,144,448)],["360° ÷ 8 = 45°"])
    ],practice(tr("정십이각형의 둘레를 걸으며 꼭짓점마다 같은 각만큼 돌아요. 한 꼭짓점에서 몇 도만큼 도나요?","Walking around a regular dodecagon, how many degrees do you turn at each corner?","沿正十二边形走一圈，每个顶点转过多少度？"),30,tr("360°를 같은 열두 각으로 나누어 30°예요.","Divide 360 degrees into twelve equal turns to get 30 degrees.","360°平均分为12次转弯，每次30°。"))),
    lesson(7,"counting","count-grid-windows-by-their-top-row",tr("2×2 정사각형을 윗줄부터 빠짐없이 세기","Count all 2×2 squares row by row","按上边所在的行数完所有2×2正方形"),tr("2×2 정사각형의 왼쪽 위 칸을 기준으로 자리를 정해요.","Identify each square by its top-left cell.","用左上格确定每个正方形的位置。"),[
      step(tr("윗줄이 첫째 줄이나 둘째 줄인 경우를 세어요","Start with squares whose top is in row 1 or 2","先数上边在第一行或第二行的正方形"),
        tr("첫째 줄에서 시작하는 정사각형은 양끝 두 개예요. 둘째 줄에서 시작하면 가운데 세 칸에서 두 칸을 골라 두 개가 돼요.","Two squares start in row 1, at the ends. Two start in row 2, using adjacent pairs within the three middle columns.","从第一行开始的方形在两端各一个。从第二行开始，可用中间三列的相邻两列，有两个。"),[412,494,476,557],
        [rect(418,500,438,520),rect(448,500,469,520),rect(428,510,449,531),rect(438,510,459,531)],["2 + 2 = 4"]),
      step(tr("아래 두 줄에서도 두 개씩 더 찾을 수 있어요","The next two rows also give two each","下面两行也各有两个"),
        tr("셋째 줄에서 시작하는 두 개는 가운데에 있어요. 넷째 줄에서 시작하는 두 개는 양끝이에요. 시작 줄별로 두 개씩 네 줄이므로 8개예요.","Two more squares start in row 3 in the middle. Two start in row 4 at the ends. Four starting rows with two each give eight.","从第三行开始的两个在中间，从第四行开始的两个在两端。四行各有两个，共八个。"),[411,495,478,559],
        [rect(428,520,449,541),rect(438,520,459,541),rect(418,530,438,551),rect(448,530,469,551)],["2 + 2 + 2 + 2 = 8"])
    ],practice(tr("가로 네 칸, 세로 세 칸의 빈틈없는 모눈에서 2×2 정사각형은 몇 개예요?","How many 2×2 squares are in a full grid four columns wide and three rows high?","完整的4列3行方格中，有几个2×2正方形？"),6,tr("왼쪽 위 칸의 자리는 가로 세 가지, 세로 두 가지라 3×2＝6개예요.","The top-left cell has three column choices and two row choices, giving six.","左上格有三列、两行可选，3×2＝6个。"))),
    lesson(8,"number","recognise-the-parity-of-three-odd-summands",tr("홀수 세 개의 합이 가질 수 없는 값 찾기","Use the parity of three odd numbers","用三个奇数之和的奇偶性判断"),tr("주사위 눈의 값이 모두 홀수라는 점에 주목하세요.","Every die face is labelled with an odd number.","注意骰子各面的数字都是奇数。"),[
      step(tr("홀수 두 개의 합은 짝수예요","Two odd numbers sum to an even number","两个奇数相加得偶数"),
        tr("홀수의 낱개 하나끼리 더하면 둘이라 또 한 쌍을 만들어요. 그래서 처음 두 눈을 더한 값은 짝수예요.","The unpaired one from each odd number makes a pair. So the sum of the first two rolls is even.","每个奇数各剩单独一个，两个单独的合成一对，所以前两次的点数和是偶数。"),[78,678,638,758],
        [line(86,705,589,705)],[]),
      step(tr("짝수에 홀수를 더하면 홀수라 20은 나올 수 없어요","Adding one more odd number rules out 20","再加一个奇数为奇数，所以不可能是20"),
        tr("처음 두 눈의 짝수 합에 셋째 홀수를 더하면 합은 항상 홀수예요. 보기 중 유일한 짝수는 20이에요.","Adding the third odd number to the even subtotal makes the final total odd. The only even choice is 20.","将第三个奇数加到前两项的偶数和上，最后的和一定为奇数。选项中唯一的偶数是20。"),[78,771,537,818],
        [rect(249,777,300,810)],[])
    ],practice(tr("홀수 네 개를 더한 값이 짝수이면 0, 홀수이면 1을 쓰세요.","Write 0 if the sum of four odd numbers is even and 1 if it is odd.","四个奇数相加。若和为偶数，写0；若为奇数，写1。"),0,tr("두 개씩 두 쌍으로 묶을 때 각 쌍의 합이 짝수라 전체도 짝수예요.","Make two pairs. Each pair has an even sum, and adding them gives an even total.","两两配对，每对的和是偶数，因此总和也是偶数。"))),
    lesson(9,"number","divide-the-total-age-increase-by-years-per-kangaroo",tr("나이의 합이 늘어난 만큼으로 마릿수 구하기","Find the number of kangaroos from the age increase","根据年龄总和的增量求袋鼠数量"),tr("2년 뒤에는 캥거루 한 마리의 나이가 몇 살 늘어나나요?","How many years older is each kangaroo after two years?","两年后，每只袋鼠的年龄增加几岁？"),[
      step(tr("나이의 합이 24살 늘었어요","The combined age increases by 24 years","年龄总和增加24岁"),
        tr("처음 나이의 합은 36살, 2년 뒤의 합은 60살이에요. 둘의 차는 24살이에요.","The initial total is 36 and the new total after two years is 60. The increase is 24.","原来的年龄总和为36岁，两年后为60岁，增加24岁。"),[76,117,641,189],
        [line(89,148,579,148)],["60 − 36 = 24"]),
      step(tr("한 마리마다 두 살씩 늘어 열두 마리예요","Two years per kangaroo gives twelve kangaroos","每只增加两岁，所以有十二只"),
        tr("늘어난 24살을 한 마리마다 두 살씩 나누면 캥거루가 열두 마리라는 것을 알 수 있어요.","Divide the 24-year increase by the two years gained by each kangaroo. There are twelve kangaroos.","年龄和多了24岁，每只增加2岁，所以共有12只。"),[76,193,509,235],
        [rect(163,198,214,226)],["24 ÷ 2 = 12"])
    ],practice(tr("어떤 모임의 나이 합이 3년 뒤 45살 늘었어요. 모임에 몇 명이 있나요?","A group’s combined age increases by 45 years over three years. How many people are in the group?","一个小组的年龄总和在三年里增加45岁。小组有几人？"),15,tr("한 명당 세 살씩 늘었으니 45÷3＝15명이에요.","Each person gains three years, so 45÷3＝15 people.","每人增加3岁，所以有45÷3＝15人。"))),
    lesson(10,"geometry","compare-perimeters-of-second-layer-cube-arrangements",tr("두 번째 층의 바깥 경계로 칠할 면 비교하기","Compare the upper-layer outlines to count paintable faces","比较第二层的周长，判断要刷多少个面"),tr("아래층은 다섯 건물이 같아요. 윗층을 이루는 칸의 바깥 경계를 비교해 보세요.","The first layer is the same in every building. Compare the outlines of the upper layers.","五座建筑的底层都相同。比较第二层方格的外边。"),[
      step(tr("윗층에서는 옆으로 드러나는 면만 늘어나요","Only the upper layer’s exposed sides add to the count","只需加上第二层外露的侧面"),
        tr("윗층에 한 칸을 쌓을 때 아래 칸의 윗면을 가리지만 새 윗면 하나가 생겨요. 위에서 칠할 면 수는 같고, 윗층의 바깥 둘레에 있는 옆면 수만 비교하면 돼요.","A new cube covers one top face and replaces it with its own top face. The number of top faces stays the same. Compare only the added sides around the upper layer.","第二层每加一块，就盖住一个原顶面并露出一个新顶面，因此顶面数量不变。只需比较第二层外露的侧面。"),[77,329,651,410],
        [line(112,359,128,344),line(217,359,232,344),line(324,359,340,344),line(430,359,446,343),line(536,359,552,344)],[]),
      step(tr("A의 따로 나온 두 칸이 옆면을 가장 많이 더해요","A’s two separated extensions add the most sides","A中分开的两块增加的侧面最多"),
        tr("길게 놓인 네 칸이 기본이에요. A는 따로 떨어진 두 칸을 붙여 각각 바깥 면이 두 개씩 늘어요. C의 두 칸은 서로도 맞닿아 둘이 합쳐 두 면만 늘어요. 나머지는 돌출된 칸이 하나 이하예요.","Start with the four cubes in a line. A has two separate extensions that add two sides each. C’s extensions touch and add only two sides together. The other stacks have at most one extension.","以成一排的四块为基础。A中两块分开，各增加两个侧面。C中两块彼此相接，合起来只增加两个侧面。其他建筑至多有一块凸出。"),[79,328,385,410],
        [rect(100,332,171,399),rect(318,332,380,397)],["10 + 2 + 2 = 14","10 + 2 = 12"])
    ],practice(tr("정사각형 네 개를 한 줄로 붙인 뒤, 양끝 칸의 같은 쪽에 한 칸씩 더 붙였어요. 테두리의 단위 길이는 몇 개인가요?","Four unit squares form a row. Add a square on the same side of each end square. What is the new perimeter in unit lengths?","四个单位正方形拼成一行，在两端方格的同一侧各添一格。新图形的周长是多少？"),14,tr("처음 둘레는 10이고 끝에 붙인 칸마다 테두리가 두 단위씩 늘어 14예요.","The original perimeter is 10. Each added square increases it by two, giving 14.","原周长是10。每添一格，周长增加2，所以新周长为14。"))),
    lesson(11,"number","find-missing-digits-with-carrying",tr("받아올림으로 가려진 숫자 찾기","Use carrying to find hidden digits","用进位找出被遮住的数字"),tr("일의 자리에서 시작해 받아올림을 표시해 보세요.","Start in the ones column and mark each carry.","从个位开始，标出每次进位。"),[
      step(tr("일의 자리에서 1을 받아올려요","Carry 1 from the ones column","个位向十位进1"),
        tr("3, 7, 6을 더하면 16이에요. 일의 자리에 6을 쓰고 십의 자리로 1을 올려요.","Add 3, 7 and 6 to get 16. Write 6 in the ones place and carry 1 to the tens.","3、7、6相加得16。个位写6，向十位进1。"),[508,525,650,640],
        [rect(560,539,579,563),rect(595,544,619,566),rect(606,580,625,604)],["3 + 7 + 6 = 16"]),
      step(tr("십의 자리는 5, 백의 자리는 4예요","The hidden digits are 5 in the tens and 4 in the hundreds","被遮住的是十位5和百位4"),
        tr("십의 자리에서 보이는 4와 2에 받아올린 1을 더하면 7이에요. 끝자리가 2가 되려면 5를 더해 12가 돼요. 백의 자리에서는 2, 1, 올림 1에 4를 더해야 8이에요.","The visible tens and the carry give 4 + 2 + 1 = 7. Add 5 to end in 2 and carry 1 again. In the hundreds, 2 + 1 + 1 needs 4 more to reach 8.","十位已知4、2和进位1，合计7。加5得到12，再向百位进1。百位的2、1和进位1合计4，还要加4才等于8。"),[508,525,650,640],
        [rect(576,546,601,574),rect(580,565,603,586)],["7 + 5 = 12","2 + 1 + 1 + 4 = 8","5 + 4 = 9"])
    ],practice(tr("123 + 2□7 + △46 = 816이에요. □와 △의 합은 얼마인가요?","In 123 + 2□7 + △46 = 816, what is □ + △?","123 + 2□7 + △46 = 816。□与△的和是多少？"),8,tr("일의 자리에서 1을 올려요. 십의 자리는 2＋4＋1＋4＝11, 백의 자리는 1＋2＋1＋4＝8이므로 두 숫자는 4와 4예요.","Carry 1 from the ones. The tens add to 11 with □ = 4. With the next carry, △ = 4 makes the hundreds total 8.","个位进1后，十位加总为11，□是4。十位再进1，百位合计8，△也是4。"))),
    lesson(12,"number","count-days-from-increase-over-a-baseline",tr("평소보다 더 먹은 양으로 날짜 구하기","Use the extra amount to count the days","用多吃的数量求天数"),tr("아홉 날 모두 평소처럼 먹었다면 몇 마리인가요?","How many would she eat in nine ordinary days?","如果9天都按平常的数量吃，会吃几只？"),[
      step(tr("매일 다섯 마리씩이면 마흔다섯 마리예요","Nine ordinary days account for 45 spiders","9天每天5只，一共45只"),
        tr("하루에 5마리씩 9일을 먹으면 45마리예요. 실제로 먹은 60마리에서 45마리를 빼면 15마리를 더 먹었어요.","At five per day for nine days, she would eat 45. She actually ate 60, so there are 15 extra spiders.","每天5只，9天是45只。实际吃了60只，所以多吃了15只。"),[77,650,641,719],
        [line(82,681,605,681)],["5 × 9 = 45","60 − 45 = 15"]),
      step(tr("배가 많이 고픈 날마다 다섯 마리를 더 먹어요","Each very hungry day adds five spiders","特别饿的一天多吃5只"),
        tr("10마리와 5마리의 차이는 5마리예요. 더 먹은 15마리를 5마리씩 나누면 3일이에요.","Ten is five more than the usual five. Divide the 15 extra spiders into groups of five to get three days.","10只比平时的5只多5只。把多吃的15只按5只一组分，得到3天。"),[77,665,642,756],
        [rect(288,726,325,748)],["10 − 5 = 5","15 ÷ 5 = 3"])
    ],practice(tr("평소에는 하루 4마리, 많이 배고프면 하루 10마리를 먹어요. 7일 동안 모두 40마리를 먹었다면 많이 배고팠던 날은 며칠인가요?","An animal eats 4 insects on an ordinary day and 10 on a very hungry day. It ate 40 in seven days. How many days was it very hungry?","一只动物平常每天吃4只虫，特别饿时吃10只。7天共吃40只，有几天特别饿？"),2,tr("평소 양은 28마리이고 12마리가 더 필요해요. 하루에 6마리씩 더 먹었으므로 2일이에요.","Seven ordinary days give 28. The 12 extra insects at six per day give two days.","平常7天吃28只，多吃的12只按每天6只算，是2天。"))),
    lesson(13,"number","divide-one-leftover-bag-equally",tr("남은 한 봉지의 동전 수 구하기","Find the number of coins in the remaining bag","求剩下一袋有多少枚金币"),tr("알리바바도 동전을 나눠 받은 사람에 포함해 보세요.","Include Ali Baba in the count of people sharing.","别漏掉也分到金币的阿里巴巴。"),[
      step(tr("마흔한 명이 한 봉지씩 가져가면 한 봉지가 남아요","One bag remains after 41 people each take a full bag","41人各拿一整袋后，还剩一袋"),
        tr("알리바바 한 명과 도둑 40명은 모두 41명이에요. 42봉지에서 한 봉지씩 가져가면 한 봉지가 남아요.","Ali Baba and 40 thieves make 41 people. Giving one of 42 bags to each leaves one bag.","阿里巴巴和40个盗贼一共41人。42袋每人一袋，还剩一袋。"),[78,775,647,843],
        [line(91,799,576,799)],["1 + 40 = 41","42 − 41 = 1"]),
      step(tr("남은 한 봉지에서 두 개씩 더 나눠요","Each person gets two more coins from the remaining bag","每人从剩下的一袋再拿2枚"),
        tr("봉지 하나에 든 동전이 41명에게 2개씩 돌아가요. 한 봉지의 동전은 82개예요.","The last bag gives two coins to each of 41 people. It contains 82 coins.","最后一袋分给41人，每人2枚，所以一袋有82枚。"),[77,796,645,885],
        [rect(292,857,339,882)],["41 × 2 = 82"])
    ],practice(tr("6명이 같은 양이 든 7봉지를 나눴어요. 모두 한 봉지와 낱개 3개씩 받았다면 한 봉지에 몇 개가 들었나요?","Six people share seven equal bags. Each receives a full bag and three loose pieces. How many pieces are in a bag?","6人平分7袋同样多的物品，每人拿到一整袋和3个散件。一袋有几个？"),18,tr("한 봉지가 남고 그 안의 낱개를 6명에게 3개씩 나눴으므로 18개예요.","One bag is left. It contains three pieces for each of six people, or 18 pieces.","剩下的一袋按每人3个分给6人，所以有18个。"))),
    lesson(14,"geometry","compare-checkerboard-shading-to-one-half",tr("같은 크기의 정사각형에서 검은 부분의 넓이 비교하기","Compare black areas in equal squares","比较同样大的正方形中黑色部分的面积"),tr("검은 칸과 흰 칸을 하나씩 짝 지으면 어느 그림에 검은 칸이 남나요?","Pair black and white cells. Which boards have a black cell left over?","黑白方格一一配对，哪几幅图会多出一格黑色？"),[
      step(tr("B와 D에는 짝이 없는 검은 칸이 하나씩 남아요","B and D each have one extra black cell","B和D各多出一格黑色"),
        tr("한 변에 짝수 개의 칸이 있는 A, C, E에서는 흑백 칸 수가 같아요. B와 D에서는 검은 칸이 하나 더 많으므로 검은 부분이 전체의 절반보다 넓어요.","A, C and E have an even number of cells on a side and equal numbers of black and white cells. B and D each have one more black cell and are over half black.","A、C、E每边的格数是偶数，黑白格数相等。B和D各多一格黑色，黑色部分都超过一半。"),[78,174,627,259],
        [rect(192,184,280,246),rect(413,184,496,246)],["B: 5/9","D: 13/25"]),
      step(tr("B에서 절반을 넘는 부분이 더 넓어요","B exceeds half by the larger amount","B超过一半的面积更大"),
        tr("B의 작은 칸은 전체의 1/9, D의 작은 칸은 1/25예요. 각각 검은 칸 하나의 절반만큼 절반을 넘으므로 칸이 더 큰 B가 이겨요.","One cell is 1/9 of B and 1/25 of D. Each black area exceeds half by half a cell. B has the larger cells, so its extra area is larger.","B的一小格占1/9，D的一小格占1/25。两图都比一半多半格，B的小格更大，所以多出的面积也更大。"),[178,168,507,261],
        [rect(210,190,272,252),rect(421,190,484,252)],["5/9 − 1/2 = 1/18","13/25 − 1/2 = 1/50"])
    ],practice(tr("가로세로 5칸을 검은색과 흰색이 번갈아 나오게 칠해요. 왼쪽 위가 검은색이면 검은 칸은 몇 개인가요?","Colour a 5 by 5 checkerboard starting with black in the upper-left corner. How many black cells are there?","给5乘5方格交替涂黑白两色，左上角为黑色。黑格有几格？"),13,tr("검은 칸과 흰 칸을 12쌍 만들고 검은 칸이 하나 남으므로 13개예요.","There are 12 black-white pairs and one extra black cell, making 13.","可以配成12对黑白格，还多一格黑色，所以有13格黑色。"))),
    lesson(15,"geometry","transfer-side-lengths-between-equilateral-triangles",tr("작은 정삼각형의 변으로 큰 삼각형의 둘레 구하기","Use equilateral triangle sides to find the perimeter","借助小等边三角形的边求大三角形周长"),tr("길이를 아는 변과 같은 삼각형의 다른 변에 같은 길이를 써 보세요.","Copy a known side length to the other sides of its equilateral triangle.","把已知的边长标在同一个等边三角形的其他边上。"),[
      step(tr("한 변이 1 m인 조각 두 개가 가운데 조각의 한 변을 이뤄요","Two 1 m edges make a side of the middle triangle","两条1米的边组成中间三角形的一条边"),
        tr("왼쪽의 같은 크기 작은 삼각형 두 개가 가운데 아래쪽 삼각형의 왼쪽 변에 이어져요. 가운데 삼각형의 한 변은 2 m이고, 그 옆의 거꾸로 놓인 정삼각형을 따라서 오른쪽 아래 삼각형의 한 변도 2 m임을 알 수 있어요.","Two small triangles of the same size meet the left edge of the middle bottom triangle, making its edge 2 m. The adjoining inverted triangle carries that length to the right bottom triangle.","左侧两个同样大的小三角形沿中间下方三角形的左边排列，这条边长2米。相邻的倒三角形把这个长度传到右下方的三角形。"),[549,276,666,383],
        [line(577,362,594,334),line(594,334,627,334),line(627,334,610,362)],["1 + 1 = 2"]),
      step(tr("한 변이 5 m라서 둘레는 15 m예요","A 5 m side gives a 15 m perimeter","大三角形每边5米，周长15米"),
        tr("밑변을 따라 작은 삼각형의 1 m와 아래 두 삼각형의 2 m씩을 더해요. 큰 삼각형도 정삼각형이라 같은 변이 세 개예요.","The bottom edge is made of 1 m followed by two 2 m edges. The large triangle is equilateral, so it has three sides of that length.","底边由1米、2米和2米组成。大三角形也是等边三角形，三条边一样长。"),[549,276,666,383],
        [line(560,366,644,366),line(577,360,577,372),line(610,360,610,372)],["1 + 2 + 2 = 5","3 × 5 = 15"])
    ],practice(tr("정삼각형의 한 변을 3 cm, 4 cm, 4 cm로 나눴어요. 삼각형의 둘레는 몇 cm인가요?","One side of an equilateral triangle is split into 3 cm, 4 cm and 4 cm. What is the perimeter in centimetres?","一个等边三角形的一边分为3厘米、4厘米、4厘米。周长是多少厘米？"),33,tr("한 변은 11 cm이고 같은 길이의 변이 세 개라 둘레는 33 cm예요.","The side is 11 cm. Three equal sides give a perimeter of 33 cm.","一边长11厘米，三条边相等，周长33厘米。"))),
    lesson(16,"number","work-back-from-equal-animal-counts",tr("변하기 전의 고양이 수 구하기","Work back to the original number of cats","倒推原来的猫的数量"),tr("마지막에 동물 세 종류의 수가 똑같다면 각각 몇 마리인가요?","At the end the three kinds have equal counts. How many of each?","最后三种动物一样多，每种有几只？"),[
      step(tr("마지막에는 각 종류가 열 마리씩이에요","There are ten of each kind at the end","最后每种动物有10只"),
        tr("동물의 종류만 바뀌어 전체 수는 여전히 30마리예요. 세 종류가 같은 수이므로 고양이도 10마리예요.","Changing an animal's kind keeps the total at 30. The three equal groups have ten each, including the cats.","改变动物种类不影响总数，仍然是30只。三种一样多，所以猫最后有10只。"),[76,407,647,496],
        [line(124,460,560,460)],["30 ÷ 3 = 10"]),
      step(tr("고양이는 처음보다 한 마리 늘었어요","The number of cats increased by one","猫比原来多了1只"),
        tr("개 6마리가 고양이가 되고 고양이 5마리가 쥐가 돼요. 고양이는 1마리 늘었으므로 처음에는 10에서 1을 뺀 9마리였어요.","Six dogs become cats and five cats become mice, so the number of cats rises by one. Subtract one from ten to get nine at the start.","6只狗变成猫，5只猫变成老鼠，所以猫多了1只。用最后的10只减1，原来有9只。"),[75,407,650,527],
        [line(83,430,624,430),rect(289,496,338,525)],["6 − 5 = 1","10 − 1 = 9"])
    ],practice(tr("모두 24마리예요. 개 4마리가 고양이가 되고 고양이 2마리가 쥐가 되자 세 종류의 수가 같아졌어요. 처음 고양이는 몇 마리였나요?","There are 24 animals. Four dogs become cats, then two cats become mice. All three kinds then have equal counts. How many cats were there at first?","共有24只动物。4只狗变成猫，再有2只猫变成老鼠。三种动物最后一样多，原来有几只猫？"),6,tr("마지막 고양이는 8마리예요. 2마리 늘었으므로 처음에는 6마리였어요.","The final count is eight. The increase was two, so originally there were six.","最后有8只猫，增加了2只，所以原来有6只。"))),
    lesson(17,"geometry","combine-tier-count-and-alternating-block-heights",tr("층마다 블록 수와 높이를 세어 탑의 높이 구하기","Count tiers and their alternating heights","数出层数并计算交替摆放的高度"),tr("맨 위부터 블록은 한 층에 몇 개씩 더 많아지나요?","How does the number of blocks change one tier at a time?","从顶层往下，每一层的木块数怎样变化？"),[
      step(tr("28개를 쓰려면 일곱 층을 쌓아요","A tower with 28 blocks has seven tiers","28块木块正好排成7层"),
        tr("맨 위에는 한 개, 그 아래에는 두 개를 놓아요. 아래로 내려갈 때마다 하나씩 늘어나요. 일곱 층까지 더하면 28개예요.","Start with one at the top, then two below. Each tier has one more block than the tier above it. The first seven tier counts add to 28.","顶层1块，下一层2块。每往下一层就多放1块，前7层相加得28块。"),[76,622,357,706],
        [rect(234,634,303,699)],["1 + 2 + 3 + 4 + 5 + 6 + 7 = 28"]),
      step(tr("세로로 놓은 네 층과 가로로 놓은 세 층의 높이를 더해요","Add four upright tiers and three flat tiers","把四层竖放与三层横放的高度相加"),
        tr("맨 아래 층은 블록을 세워 높이가 2 cm예요. 위로 올라가며 1 cm, 2 cm가 번갈아 나와요. 일곱 층이면 2 cm 층이 네 개, 1 cm 층이 세 개예요.","An upright block makes the bottom tier 2 cm high. The heights alternate 1 cm and 2 cm going up. Seven tiers give four 2 cm tiers and three 1 cm tiers.","底层木块竖放，高2厘米。向上交替出现1厘米和2厘米，7层里有4层高2厘米，3层高1厘米。"),[234,622,355,705],
        [line(306,681,306,697),line(313,674,313,681)],["4 × 2 + 3 × 1 = 11"])
    ],practice(tr("같은 방법으로 블록 15개를 쌓아요. 맨 아래 층의 높이는 2 cm예요. 탑의 높이는 몇 cm인가요?","Build the same kind of tower with 15 blocks, starting with a 2 cm bottom tier. How high is the tower in centimetres?","用15块木块按同样方式搭塔，底层高2厘米。塔高多少厘米？"),8,tr("다섯 층에 15개가 필요해요. 높이는 2＋1＋2＋1＋2＝8 cm예요.","Fifteen blocks make five tiers. Their heights add to 2＋1＋2＋1＋2＝8 cm.","15块可以排成5层，高度是2＋1＋2＋1＋2＝8厘米。"))),
    lesson(18,"number","compare-equal-three-carriage-sums",tr("세 칸씩 합이 같은 열차에서 여섯째 칸의 인원 구하기","Compare equal sums of three consecutive carriages","比较连续三节车厢的相等人数和"),tr("앞에서 세 칸씩 세 묶음으로 나누면 열한 칸 중 몇 칸이 남나요?","Make three groups of three from the front. How many carriages are left?","从前往后分出三组三节车厢，11节中还剩几节？"),[
      step(tr("마지막 두 칸의 승객을 합하면 53명이에요","The last two carriages total 53 passengers","最后两节车厢共有53人"),
        tr("앞 아홉 칸을 세 칸씩 세 묶음으로 나누면 승객이 99명씩 있어요. 전체 350명에서 297명을 빼면 열째와 열한째 칸에는 53명이 있어요.","The first nine carriages contain three groups of 99. Subtract 297 from 350 to find 53 in carriages ten and eleven.","前九节可分为三组，每组99人。350减去297，得出第10与第11节共有53人。"),[77,750,640,827],
        [line(89,780,541,780)],["350 − 3 × 99 = 53"]),
      step(tr("아홉째 칸에서 구한 수가 여섯째 칸과 같아요","Carriage nine has the same count as carriage six","第9节与第6节人数相同"),
        tr("마지막 세 칸의 합이 99명이므로 아홉째 칸에는 46명이 있어요. 연속한 두 세 칸 묶음에서 겹친 두 칸을 빼면 세 칸 떨어진 인원이 같아요. 여섯째 칸도 46명이에요.","Carriage nine has 99 − 53 = 46. The groups 6–8 and 7–9 both total 99. Remove the shared carriages 7 and 8 to see that 6 and 9 have equal counts.","最后三节合计99人，第9节有46人。把连续三节的分组挪一节，总和相等，退出与进入两节的人数相同。所以第6节也是46人。"),[76,829,632,877],
        [rect(344,834,390,865)],["99 − 53 = 46"])
    ],practice(tr("어떤 열차에서 이웃한 세 칸의 인원 합은 항상 36명이에요. 첫째 칸은 10명, 둘째 칸은 12명이면 여섯째 칸은 몇 명인가요?","Every three consecutive carriages total 36. The first two have 10 and 12 people. How many people are in carriage six?","任意连续三节车厢共有36人。第1节有10人，第2节有12人。第6节有几人？"),14,tr("셋째 칸이 36−10−12＝14명이고, 세 칸 떨어진 여섯째도 같아요.","Carriage three has 36−10−12＝14. Carriage six has the same count, three places later.","第3节有36−10−12＝14人，隔三节的第6节人数相同。"))),
    lesson(19,"counting","use-if-then-conditions-in-both-directions",tr("조건에 맞게 모자를 쓴 사람 찾기","Use the given rules to find who wears a hat","根据已知条件找出戴帽子的人"),tr("오늘 모자를 쓰지 않았다고 알려 준 사람부터 표시해요.","Start with the person known to be without a hat today.","先标出今天确定没戴帽子的人。"),[
      step(tr("밥이 모자를 쓰지 않았으니 칼이 써요","Bob has no hat, so Carl wears one","鲍勃没戴帽子，因此卡尔戴了"),
        tr("둘째 조건에 밥이 모자를 쓰지 않으면 칼이 쓴다고 했어요. 오늘 밥이 모자를 쓰지 않았으니 칼이 써요.","The second rule says Carl wears a hat when Bob does not. Bob is without a hat today, so Carl wears one.","第二个条件说，鲍勃不戴帽子时，卡尔会戴帽子。今天鲍勃没戴，所以卡尔戴了。"),[78,123,640,168],
        [line(84,157,623,157)],[]),
      step(tr("앨릭스도 모자를 써야 해요","Alex must wear a hat as well","亚历克斯也一定戴了帽子"),
        tr("앨릭스가 모자를 쓰지 않았다면 첫째 조건에 따라 밥이 써야 해요. 실제로 밥은 쓰지 않았으므로 앨릭스는 모자를 썼어요. 모자를 쓴 사람은 앨릭스와 칼이에요.","If Alex had no hat, the first rule would make Bob wear one. Bob actually has no hat, so Alex must wear one. Alex and Carl both wear hats.","如果亚历克斯没戴，按第一个条件，鲍勃就得戴。今天鲍勃没戴，所以亚历克斯戴了。亚历克斯和卡尔都戴了帽子。"),[76,122,649,254],
        [line(85,139,623,139),rect(78,221,225,239)],[])
    ],practice(tr("미나가 모자를 쓰지 않으면 샘이 써요. 샘이 쓰지 않으면 준이 써요. 오늘 샘이 쓰지 않았다면 세 사람 중 몇 명이 모자를 썼나요?","If Mina has no hat, Sam wears one. If Sam has no hat, Jun wears one. Sam is without a hat today. How many of the three wear hats?","米娜不戴帽子时，萨姆会戴。萨姆不戴时，俊会戴。今天萨姆没戴。三人中有几人戴了帽子？"),2,tr("샘이 쓰지 않으므로 준이 써요. 미나까지 쓰지 않으면 샘이 써야 하므로 미나도 써요.","Sam has no hat, so Jun wears one. If Mina also had no hat, Sam would need one. Mina therefore wears one too.","萨姆没戴，所以俊戴了。米娜若也没戴，萨姆就得戴，所以米娜也戴了。"))),
    lesson(20,"geometry","pair-the-two-open-ends-of-a-cube-net",tr("정육면체를 접었을 때 선의 양 끝이 만나는 전개도 찾기","Find the cube net whose line closes when folded","找出折成立方体后曲线会闭合的展开图"),tr("전개도에서 선의 두 끝을 먼저 표시하고, 접었을 때 그 두 모서리가 만나는지 보세요.","Mark the two ends, then check whether those edges meet when folded.","先标出曲线的两个端点，再看折叠后这两条棱会不会相接。"),[
      step(tr("D의 두 끝은 맨 왼쪽 변과 맨 위쪽 변에 있어요","In D the ends are on the far left and at the top","D的两个端点在最左边和最上边"),
        tr("전개도 D에서 선을 따라가면 왼쪽 아래 칸의 왼쪽 변에서 시작해, 가장 위 칸의 위쪽 변에서 끝나요. 두 끝은 모두 변의 가운데에 있어요.","Trace D from the left edge of the lower-left square to the top edge of the highest square. Both ends lie at edge midpoints.","沿D的曲线走，从左下格的左边出发，到最上格的上边结束。两个端点都在边的中点。"),[96,502,196,579],
        [rect(101,557,110,569),rect(150,506,161,516),line(106,562,123,562),line(156,515,156,531)],[]),
      step(tr("두 변이 같은 모서리가 되어 선이 이어져요","The two edges share one seam, joining the line","两条边合成同一条棱，曲线接起来了"),
        tr("왼쪽 아래 칸을 바닥에 놓고, 선이 지나가는 순서대로 네모 칸을 접어 올려요. 가장 위 칸의 자유로운 변이 바닥 칸의 왼쪽 변과 만나므로 두 가운데 점이 포개져요.","Keep the lower-left square flat. Fold along the three joins crossed by the line. The free edge of the highest square then meets the left edge of the flat square, so their midpoints coincide.","把左下格放平作底面，沿曲线跨过的三条折线依次折起。最上格的自由边刚好与底面的左边相接，两个中点重合。"),[96,499,196,580],
        [line(105,552,105,572),line(146,511,166,511),line(124,555,124,571),line(126,551,143,551),line(145,533,164,533)],[])
    ],practice(tr("정육면체 전개도에서 선의 두 끝이 서로 붙는 두 변의 중점에 있어요. 정육면체를 접으면 이어지지 않은 선의 끝이 몇 개 남나요?","A line ends at the midpoints of two net edges that are joined when the cube is folded. How many loose ends remain?","一条线的两端分别在展开图两条边的中点。折成立方体时这两条边接合。折好后有几个未接合的端点？"),0,tr("두 중점이 하나로 겹쳐 선이 이어지므로 남는 끝은 없어요.","The midpoints coincide and the line joins, leaving no loose ends.","两个中点重合，曲线接起来，没有未接合的端点。"))),
    lesson(21,"number","apply-lcm-to-equal-products",tr("마주 보는 면의 곱이 같을 때 가장 작은 합 구하기","Find the smallest sum when opposite-face products are equal","相对面上的数乘积相等，求最小总和"),tr("보이는 세 수 5, 10, 15로 모두 나누어지는 가장 작은 양의 정수를 찾으세요.","Find the least positive number divisible by all of 5, 10 and 15.","求同时能被5、10和15整除的最小正整数。"),[
      step(tr("공통 곱의 최솟값은 30이에요","The least common product is 30","共同的最小乘积是30"),
        tr("곱을 마주 보는 두 면에서 만들어요. 공통 곱은 보이는 숫자 5, 10, 15 모두의 배수여야 해요. 세 수의 최소공배수는 30이에요.","The common product comes from multiplying each pair of opposite faces. It is a multiple of every visible number: 5, 10 and 15. Their least common multiple is 30.","每对相对面上的数相乘，得到同一个积。这个积必须是5、10和15的公倍数，最小公倍数是30。"),[78,737,184,833],
        [rect(85,754,152,824)],["LCM(5, 10, 15) = 30"]),
      step(tr("마주 보는 수는 6, 3, 2가 돼요","The opposite numbers are 6, 3 and 2","相对面上的数是6、3和2"),
        tr("30을 5, 10, 15로 나누면 각각 6, 3, 2예요. 공통 곱이 커지면 이 세 몫도 커져요. 여섯 수의 가장 작은 합은 41이에요.","Divide 30 by 5, 10 and 15 to find 6, 3 and 2. A larger product makes all three quotients larger, so the least total is 41.","30除以5、10和15，分别得6、3和2。共同的积越大，这三个商也越大，所以最小总和是41。"),[78,738,419,885],
        [rect(82,751,156,827),rect(331,853,376,877)],["5 + 10 + 15 + 6 + 3 + 2 = 41"])
    ],practice(tr("정육면체에서 서로 마주 보지 않는 세 면에 6, 8, 12가 쓰여 있어요. 마주 보는 면의 수를 곱한 값이 같을 때 여섯 양의 정수의 합은 최소 얼마인가요?","The numbers 6, 8 and 12 are on three faces, none opposite each other. All opposite-face products are equal. What is the least sum of all six positive integers?","立方体上彼此不相对的三个面写着6、8、12。每对相对面上的数的乘积相等。六个正整数的和最小是多少？"),35,tr("최소공배수 24를 각각 나누면 4, 3, 2가 나와요. 여섯 수의 합은 35예요.","The least common product is 24, so the opposite numbers are 4, 3 and 2. The total is 35.","最小公倍数24分别除以6、8和12，得4、3和2，总和是35。"))),
    lesson(22,"algebra","cancel-the-same-weight-on-balanced-scales",tr("양쪽에서 같은 구슬을 빼 무게 구하기","Remove equal beads to find the total weight","从天平两边取下同样的珠子求总质量"),tr("오른쪽 저울 양쪽에 같은 색 구슬이 있어요.","Look for the bead of the same colour on both pans of the right scale.","观察右边天平的两个盘里都有哪种颜色的珠子。"),[
      step(tr("검은 구슬을 한 알씩 빼도 균형을 이뤄요","Removing one black bead from each pan keeps the balance","两盘各取下一颗黑珠，天平仍平衡"),
        tr("오른쪽 저울의 왼쪽에는 검은 구슬 세 알과 흰 구슬 한 알이 있어요. 양쪽에서 검은 구슬을 하나씩 빼면 왼쪽에는 검은 구슬 두 알과 흰 구슬 한 알, 오른쪽에는 30 g 추가 남아요.","The left pan of the right scale holds three black beads and one white bead. Remove one black bead from each pan. Two black beads and one white bead then balance 30 g.","右边天平的左盘有三颗黑珠和一颗白珠。两盘各取下一颗黑珠，剩下两颗黑珠和一颗白珠，正好平衡30克。"),[395,139,658,206],
        [rect(411,149,430,169),rect(575,149,595,167)],[]),
      step(tr("30 g인 구슬 묶음이 세 묶음이에요","There are three groups of 30 g","有三组珠子，每组30克"),
        tr("검은 구슬 여섯 알과 흰 구슬 세 알을 검은 구슬 두 알과 흰 구슬 한 알씩 나누면 세 묶음이에요. 한 묶음이 30 g이므로 전체는 90 g이에요.","Group six black and three white beads into sets of two black and one white. Three such groups weigh 90 g.","把六颗黑珠和三颗白珠按两黑一白分成三组。每组30克，一共90克。"),[395,139,658,206],
        [rect(427,148,470,170),rect(590,144,637,170)],["3 × 30 = 90"])
    ],practice(tr("검은 구슬 2알과 흰 구슬 1알의 무게는 26 g이에요. 검은 구슬 6알과 흰 구슬 3알은 몇 g인가요?","Two black beads and one white bead weigh 26 g. How many grams do six black beads and three white beads weigh?","两颗黑珠和一颗白珠共重26克。六颗黑珠和三颗白珠一共重多少克？"),78,tr("같은 묶음이 3개이므로 26 g의 세 배인 78 g이에요.","There are three identical groups, so the total is 3 × 26 = 78 g.","同样的组合有三组，总质量是3×26＝78克。"))),
    lesson(23,"counting","use-matching-statements-and-one-contradiction",tr("서로 같은 뜻과 서로 맞지 않는 말을 구별하기","Use matching and conflicting statements","辨认含义相同与相互矛盾的话"),tr("아이 자신은 자기가 세는 형제나 자매에 들어갈까요?","Does a child count themself among their own brothers or sisters?","数自己的兄弟或姐妹时，要把自己算进去吗？"),[
      step(tr("A와 C는 딸이 세 명이라는 같은 뜻이에요","A and C both say there are three daughters","A和C都表示家里有三个女儿"),
        tr("아들 바실의 자매가 셋이면 딸은 셋이에요. 딸 앤의 자매가 둘이면 앤을 포함해 딸은 셋이에요. 거짓말은 하나뿐이므로 같은 뜻인 A와 C는 모두 참이에요.","Basil's three sisters are three daughters. Ann's two sisters plus Ann are also three daughters. A and C agree, so with only one false statement they must both be true.","巴兹尔有三个姐妹，表示家里有三个女儿。安有两个姐妹，加上安本人，也是三个女儿。A和C含义相同，只有一句是假，所以它们都是真的。"),[77,421,593,515],
        [line(86,440,472,440),line(86,471,495,471)],[]),
      step(tr("아들이 둘이므로 바실의 형제는 한 명이에요","With two sons, Basil has one brother","家里有两个儿子，巴兹尔只有一个兄弟"),
        tr("B는 아들이 둘, D는 바실을 포함해 아들이 셋이라는 뜻이라 둘 다 참일 수 없어요. 따라서 유일한 거짓은 B와 D 중 하나이고, 다섯 자녀라는 E는 참이에요. 딸이 셋이니 아들은 둘이에요.","B gives two sons and D gives three. One is false, so E is true. Five children minus three daughters leaves two sons. D is false.","B表示有两个儿子。D把巴兹尔也算上，表示有三个儿子。唯一的假话就在B和D中，E是真的。五个孩子中有三个女儿，所以有两个儿子。"),[77,421,605,512],
        [line(86,454,439,454),rect(80,474,504,490)],["5 − 3 = 2","2 − 1 = 1"])
    ],practice(tr("한 가족에 딸이 3명, 자녀가 모두 5명이에요. 아들 한 명에게 남자 형제는 몇 명인가요?","A family has five children including three daughters. How many brothers does one of the sons have?","一个家庭有五个孩子，其中三个是女儿。家中的一个儿子有几个兄弟？"),1,tr("아들은 둘이에요. 자기 자신을 세지 않으므로 남자 형제는 한 명이에요.","There are two sons. Each has one brother because he does not count himself.","家里有两个儿子。每个儿子不算自己，所以有一个兄弟。"))),
    lesson(24,"number","track-multiples-of-three-through-operations",tr("계산 순서에 따라 3의 배수인 수 찾기","Track multiples of three through the operations","沿运算步骤找出3的倍数"),tr("연속한 정수 세 개에는 3의 배수가 몇 개 있나요?","How many multiples of three are in any three consecutive integers?","任意三个连续整数中有几个3的倍数？"),[
      step(tr("처음 세 원에서 3의 배수는 하나예요","One of the first three circles contains a multiple of three","前三个圆里有一个3的倍数"),
        tr("두 번 연속으로 1을 더하므로 처음 세 원에 연속한 세 정수가 들어가요. 3으로 나눈 나머지가 0, 1, 2인 정수가 하나씩 있어요.","The first two arrows each add one, giving three consecutive integers. Exactly one has each remainder 0, 1 and 2 when divided by three.","前两个箭头各加1，得到三个连续整数。除以3后的余数0、1、2各出现一次。"),[78,642,434,710],
        [rect(84,649,242,697)],[]),
      step(tr("넷째 원만 3의 배수 하나를 더 보태요","Only the fourth circle adds another multiple of three","后面只有第四个圆再提供一个3的倍数"),
        tr("셋째 수에 3을 곱한 넷째 수는 3의 배수예요. 그 수에 2를 더한 다섯째는 나머지가 2, 다섯째를 두 배 한 여섯째는 나머지가 1이에요. 따라서 모두 두 원이에요.","Multiplying by 3 gives a multiple. Adding 2 leaves remainder 2. Doubling gives remainder 1. Exactly two circles qualify.","第四个数是第三个数乘3，一定是3的倍数。第五个数加2后余2，第六个数再乘2后余1。总共有两个圆符合。"),[76,642,440,710],
        [rect(274,650,311,696),line(320,689,414,689)],[])
    ],practice(tr("5부터 10까지의 연속한 정수 중에서 3의 배수는 몇 개인가요?","How many integers from 5 to 10 inclusive are multiples of three?","从5到10（含两端）的整数中，有几个是3的倍数？"),2,tr("5, 6, 7 중에서는 6이고, 8, 9, 10 중에서는 9예요. 모두 두 개예요.","Six is the multiple in 5–7, and nine is the multiple in 8–10. There are two.","5至7中有6，8至10中有9，共两个。"))),
    lesson(25,"geometry","match-shading-to-the-long-faces-of-a-box",tr("상자의 긴 면에 나타날 수 없는 색 배열 찾기","Find the impossible colour pattern on a long face","找出长方体侧面上不可能出现的颜色排列"),tr("전개도에서 흰색 칸 세 개가 각각 어느 면으로 접히는지 보세요.","Track the three white squares as you fold the net.","追踪展开图中三个白格折叠后分别在哪个面。"),[
      step(tr("양쪽 끝 면에 흰 칸이 하나씩 있어요","One white square folds onto each end","两个端面各有一个白格"),
        tr("가운데의 검은 두 칸을 길쭉한 면으로 두고 접어요. 왼쪽 흰 칸은 한쪽 정사각형 끝 면이에요. 오른쪽 위 흰 칸은 다른 쪽 정사각형 끝 면이 돼요.","Keep the two black squares as a long face and fold around them. The left white square forms one square end. The upper-right white square forms the other end.","把相连的两个黑格作为一个长方形面，围着它折叠。左边的白格成为一端的正方形面，右上白格成为另一端。"),[78,177,161,263],
        [rect(85,205,102,226),rect(135,190,153,209),line(103,224,136,224)],[]),
      step(tr("긴 면에는 흰 칸 두 개를 놓을 수 없어요","No long face can show two white squares","长方形面不会有两个白格"),
        tr("흰 칸 세 개 중 두 개가 양쪽 끝 면이라 긴 면에는 흰 칸이 한 개만 쓰여요. B처럼 길쭉한 윗면 전체가 흰색인 모양은 만들 수 없어요.","Two of the three white squares form the end faces, leaving only one for the long faces. B shows two white squares together on top, which cannot occur.","三个白格中两个成了端面，只有一个留在长方形面。B的整个长方形顶面由两个白格组成，折不出这种盒子。"),[79,283,311,378],
        [line(232,338,295,338),rect(229,333,299,350)],[])
    ],practice(tr("작은 정육면체 두 개의 면을 맞붙여 직육면체를 만들어요. 겉에서 보이는 작은 정사각형 면은 모두 몇 개인가요?","Join two unit cubes face to face. How many unit-square faces are visible on the outside?","两个小立方体按面粘合成为长方体。外面能看到几个单位正方形面？"),10,tr("두 정육면체에 원래 12면이 있고 서로 붙은 두 면은 보이지 않아요. 10면이 보여요.","The cubes start with 12 faces. Two are hidden where the cubes meet, leaving 10 exposed.","两个小立方体原有12个面，粘在一起的两个面看不到，外面还有10个面。"))),
    lesson(26,"counting","find-a-multiple-in-the-total-appearance-range",tr("사진에 나온 횟수의 범위에서 사진 수 구하기","Find the photo count from the range of total appearances","从出镜总次数的范围求合照张数"),tr("같은 사촌이 다른 사진에 나오면 한 번씩 다시 세세요.","Count a cousin once for every photo in which they appear.","同一位表亲出现在不同照片里，每张都计一次。"),[
      step(tr("사촌 여덟 명의 출연 횟수는 16회부터 24회까지예요","Eight cousins make 16 to 24 appearances","8位表亲合计出镜16至24次"),
        tr("모두 두 번 나오면 16회, 모두 세 번 나오면 24회예요. 실제 출연 횟수의 합은 두 수 사이에 있어요.","Two appearances each would make 16; three each would make 24. The actual total lies in that interval.","每人出镜2次合计16次，每人3次合计24次。实际总次数在这两者之间。"),[78,476,653,560],
        [line(86,499,630,499)],["8 × 2 = 16","8 × 3 = 24"]),
      step(tr("범위 안의 5의 배수는 20뿐이에요","The only multiple of five in that range is 20","范围内唯一的5的倍数是20"),
        tr("한 장마다 사촌이 다섯 명이므로 출연 횟수는 5의 배수예요. 16부터 24까지는 20만 가능하고, 20회를 다섯 명씩 나누면 네 장이에요.","With five cousins per photo, the total must be a multiple of five. The only one from 16 through 24 is 20, so there are four photos.","每张有5位表亲，总次数必是5的倍数。16到24之间只能是20，20÷5得到4张。"),[78,480,647,596],
        [line(90,512,633,512),rect(163,568,200,595)],["16 ≤ 20 ≤ 24","20 ÷ 5 = 4"])
    ],practice(tr("사촌 7명이 각자 사진에 두세 번씩 나왔어요. 사진마다 사촌이 정확히 6명이면 사진은 몇 장인가요?","Seven cousins appear in two or three photos each. There are exactly six cousins in every photo. How many photos were taken?","7位表亲各出现在两张或三张照片里。每张照片正好有6位表亲。拍了几张？"),3,tr("전체 출연 횟수는 14회에서 21회 사이예요. 그 사이의 6의 배수는 18뿐이므로 사진은 세 장이에요.","There are between 14 and 21 appearances. The only multiple of six is 18, which gives three photos.","总出镜次数在14到21之间，唯一的6的倍数是18，所以有3张。"))),
    lesson(27,"number","compare-two-remaining-sums-with-the-same-start",tr("처음 총점이 같은 두 쌓기에서 쓰러진 캔의 점수 구하기","Use identical starting totals to find the knocked-down score","用相同的初始总分求被击倒罐子的分数"),tr("그림 속 숫자는 남은 캔에 적혀 있어요. 왼쪽에 따로 서 있는 캔도 포함해요.","The numbers are on the cans still standing. Include the isolated can on the left diagram.","图中数字写在剩下的罐子上。左图单独站立的罐子也要算。"),[
      step(tr("왼쪽에 남은 55점에 쓰러진 25점을 더해요","Add Jette’s 25 points to the 55 left standing","把左图剩下的55分与击倒的25分相加"),
        tr("왼쪽 그림의 캔을 위부터 더하면 줄별로 9, 9, 14, 17점이에요. 따로 서 있는 6점도 더하면 55점이에요. 두 쌓기의 처음 총점은 모두 80점이에요.","The left rows sum to 9, 9, 14 and 17. Add the separate 6 to get 55 still standing. Add Jette’s 25 to find the common starting total of 80.","左图各层从上到下是9、9、14、17分，再加上单独一罐的6分，剩55分。加上击倒的25分，两堆原来各有80分。"),[89,679,184,773],
        [rect(94,684,144,758),rect(152,740,173,764)],["9 + 9 + 14 + 17 + 6 = 55","55 + 25 = 80"]),
      step(tr("오른쪽에 남은 54점을 빼면 26점이에요","Subtract the 54 remaining on the right to get 26","减去右图剩下的54分，得到26分"),
        tr("오른쪽은 위부터 4점, 8점, 16점, 26점이라 남은 점수가 54점이에요. 처음 80점에서 빼면 윌리가 얻은 점수는 26점이에요.","On the right the rows total 4, 8, 16 and 26, leaving 54 points standing. Subtract this from 80 to find Willi’s score of 26.","右图各层从上到下是4、8、16、26分，合计54分。用原来的80分减去54分，威利得26分。"),[217,678,312,766],
        [rect(221,685,300,763)],["4 + 8 + 16 + 26 = 54","80 − 54 = 26"])
    ],practice(tr("처음 점수의 합이 같은 두 쌓기가 있어요. 첫째는 15점을 쓰러뜨렸고 48점이 남았어요. 둘째는 42점이 남았어요. 둘째가 쓰러뜨린 점수는 얼마인가요?","Two stacks start with the same total. The first loses 15 points and has 48 left. The second has 42 left. How many points were knocked off the second?","两堆罐子初始总分相同。第一堆被击倒15分，还剩48分。第二堆剩42分。第二堆被击倒几分？"),21,tr("처음에 각각 63점이었으므로 둘째는 63−42＝21점이에요.","Each stack started with 63 points, so the second lost 63−42＝21.","两堆原来各有63分，第二堆被击倒63−42＝21分。"))),
    lesson(28,"number","restore-missing-clock-segments-and-add-time",tr("꺼진 획을 찾아 시각을 읽고 시간 더하기","Restore missing clock segments and add elapsed time","找出故障线段，读出时间并计算经过的时间"),tr("시의 십의 자리에는 0, 1, 2만 올 수 있어요. 가로 획 세 개가 있는 숫자를 찾으세요.","In a 24-hour display the first digit is 0, 1 or 2. Which can show three horizontal bars?","24小时制的首位只能是0、1或2。哪个数字有三条横线？"),[
      step(tr("첫째 숫자는 2이고 사라진 획을 두 개 알 수 있어요","The leading 2 reveals both faulty segments","第一位是2，由此找出两条故障线段"),
        tr("첫 칸에 가로 획 세 개가 켜져 있어요. 0과 1에는 가운데 가로 획이 없으므로 첫 숫자는 2예요. 정상인 2에서 오른쪽 위와 왼쪽 아래 세로 획이 꺼졌어요.","All three horizontal bars are lit on the first digit. Since 0 and 1 lack a middle bar, the digit is 2. Comparing it with a normal 2 shows the upper-right and lower-left bars are out.","第一格亮着三条横线。0和1都没有中间横线，所以它是2。和正常的2比较，右上和左下的竖线不亮。"),[79,170,337,361],
        [rect(134,177,163,220),rect(85,317,109,356),line(158,181,158,200),line(140,200,140,216)],[]),
      step(tr("같은 획을 빼고 남은 세 숫자를 읽어요","Read the other three digits with the same segments missing","用同样缺失的线段辨认其余三个数字"),
        tr("둘째 칸은 3, 분의 십의 자리는 4, 마지막 칸은 7의 모양과 맞아요. 현재 시각은 23시 47분이에요.","The next patterns match 3, 4 and 7 with the same two segments out. The actual time is 23:47.","其余三个图形与缺少同样两条线段的3、4、7相同，所以现在是23时47分。"),[80,307,183,363],
        [rect(110,319,130,356),rect(134,319,156,356),rect(157,318,176,356)],["23:47"]),
      step(tr("다음 날 03시 32분에서 같은 두 획이 빠져요","The same segments are out at 03:32 the next day","次日03时32分仍缺少这两条线段"),
        tr("23시 47분에 3시간을 더하면 다음 날 02시 47분이에요. 45분을 더하면 03시 32분이에요. 0, 3, 3, 2에 같은 두 획을 빼면 A 모양이에요.","Adding three hours gives 02:47 the next day. Add 45 minutes to get 03:32. Remove the same two segments from 0, 3, 3 and 2 to get A.","23时47分加3小时是次日02时47分，再加45分钟得到03时32分。将0、3、3、2的同样两条线段去掉，得到A。"),[79,423,201,489],
        [rect(104,436,198,479)],["23:47 + 3:45 → 03:32"])
    ],practice(tr("지금 22시 40분이에요. 3시간 45분이 지나면 몇 분인가요? 시는 빼고 분만 쓰세요.","It is 22:40 now. After 3 hours and 45 minutes, how many minutes past the hour is it?","现在是22时40分。3小时45分钟后是几分？只写分钟。"),25,tr("3시간 뒤는 다음 날 1시 40분이에요. 45분 더하면 2시 25분이에요.","Three hours later is 01:40. Another 45 minutes gives 02:25.","加3小时是次日01时40分，再加45分钟是02时25分。"))),
    lesson(29,"geometry","maximize-exposed-area-with-corners-and-edges",tr("꼭짓점과 모서리부터 채워 흰색 넓이 최대화하기","Maximise white area using corners and edges first","先填顶点和棱，让白色外表面积最大"),tr("꼭짓점, 모서리 가운데, 면 가운데에 둔 작은 정육면체는 각각 몇 면이 보이나요?","How many faces are visible on a small cube in a corner, on a non-corner edge, or in the middle of a face?","小立方体放在顶点、棱上非顶点处、面中央时，分别露出几个面？"),[
      {
        ...step(tr("꼭짓점 8개와 모서리의 나머지 24곳에 흰색을 놓아요","Place white cubes at 8 corners and 24 other edge positions","把白色小立方体放在8个顶点和棱上的其余24个位置"),
        tr("꼭짓점에서는 작은 면 세 개, 모서리의 중간에서는 두 개가 보여요. 다른 자리에서는 많아야 한 면이 보여요. 꼭짓점 8곳과 모서리 12개의 중간 두 곳씩에 흰색 정육면체 32개를 놓아요.","A corner cube shows three small faces. A cube between two corners on an edge shows two. All other positions show at most one. Place the 32 white cubes at the 8 corners and the two positions between corners on each of the 12 edges.","顶点处的小立方体露出3个小面，棱上两个顶点之间的露出2个，其余位置最多露出1个。把32个白色小立方体放在8个顶点和12条棱中间的各两个位置。"),[78,588,647,675],
        [line(181,651,637,651)],["8 + 12 × 2 = 32","8 × 3 + 24 × 2 = 72"]),
        diagram: {
          viewBox: [0, 0, 56, 56],
          label: tr("완성된 큰 정육면체의 한 면. 여섯 면 모두 흰색 테두리와 검은색 가운데 네 칸으로 이루어져요.", "One face of the finished cube. Each of the six faces has a white border and four black squares in the centre.", "完成后大立方体的一个面。六个面都有白色外框和四个黑色中央方格。"),
          shapes: [
            ["rect", { x: 4, y: 4, width: 48, height: 48, fill: "#ffffff", stroke: "#334155", "stroke-width": 1.2 }],
            ["rect", { x: 16, y: 16, width: 24, height: 24, style: "fill:#64748b", stroke: "#334155", "stroke-width": 1.2 }],
            ...[16, 28, 40].flatMap((p) => [
              ["path", { d: `M${p} 4v48`, stroke: "#334155", "stroke-width": 0.65 }],
              ["path", { d: `M4 ${p}h48`, stroke: "#334155", "stroke-width": 0.65 }]
            ])
          ]
        }
      },
      step(tr("흰색 작은 면 72개는 전체의 4분의 3이에요","The 72 white faces cover three quarters of the surface","72个白色小面占整个外表面的四分之三"),
        tr("큰 정육면체의 여섯 면에는 작은 정사각형이 모두 96개 있고, 그중 흰색은 72개예요. 흰색 넓이는 전체의 4분의 3이에요. 키프로스 원본에 인쇄된 다섯 분수는 모두 잘못되어 있어요. 바로잡은 보기 D는 4분의 3이에요.","Six faces give 96 small squares, with 72 white. The printed fractions are wrong. Choice D should be three quarters.","大立方体六个面共有96个小正方形，其中72个是白色，白色面积占四分之三。塞浦路斯原题印出的五个分数全都写错了。选项D更正为四分之三。"),[78,588,648,708],
        [rect(339,680,402,708)],["6 × 4 × 4 = 96","72/96 = 3/4"])
    ],practice(tr("작은 정육면체로 만든 3×3×3 정육면체에 흰색 작은 정육면체를 8개 써요. 흰색인 겉면의 작은 정사각형 수는 최대 몇 개인가요?","A 3 × 3 × 3 cube contains eight white unit cubes. At most how many unit squares on the outside can be white?","一个3×3×3的大立方体里有8个白色单位立方体。外表面上最多有几个白色单位正方形？"),24,tr("흰색 8개를 꼭짓점에 놓으면 각각 3면씩 드러나 24면이에요.","Place all eight white cubes at the corners. Three faces per cube give 24 exposed faces.","8个白色小立方体全放在顶点，每个露出3面，共24面。"))),
    lesson(30,"algebra","count-exchanges-by-differences-in-token-totals",tr("전체 개수의 증가량으로 두 기계를 쓴 횟수 찾기","Use how the total grows to count each type of exchange","利用代币总数的增量求两种兑换次数"),tr("기계에 넣은 한 개는 사라져요. 나오는 수에서 그 한 개를 빼 보세요.","One token is used up in each exchange. Subtract it from the number received.","每次兑换都用掉一枚代币。用换出的数量减去这一枚。"),[
      step(tr("첫 기계는 3개, 둘째 기계는 2개만큼 늘려요","The first machine adds a net three and the second a net two","第一台净增3枚，第二台净增2枚"),
        tr("흰색 하나를 내고 빨간색 넷을 받으면 전체가 세 개 늘어요. 빨간색 하나를 내고 흰색 셋을 받으면 두 개 늘어요. 실제로 전체는 4개에서 31개로 27개 늘었어요.","One white becomes four red, a net gain of three. One red becomes three white, a net gain of two. The total grew from 4 to 31, a gain of 27.","一枚白币换四枚红币，总数增3枚。一枚红币换三枚白币，总数增2枚。总数从4变31，实际增了27枚。"),[78,745,650,803],
        [line(86,764,630,764),line(159,792,637,792)],["4 − 1 = 3","3 − 1 = 2","31 − 4 = 27"]),
      step(tr("첫 기계를 다섯 번, 둘째를 여섯 번 썼어요","The first machine was used five times and the second six","第一台用了5次，第二台用了6次"),
        tr("11번에 2개씩 늘면 22개예요. 실제로 5개 더 늘었으므로 한 개씩 더 보태는 첫 기계를 다섯 번 썼어요. 빨간색은 20개를 받아 6개를 써서 14개가 남아요.","At two extra per exchange, 11 exchanges add 22. The gain was 5 more, so five exchanges used the first machine. It supplied 20 red tokens; six were spent, leaving 14.","若每次净增2枚，11次只增22枚。实际多增5枚，所以有5次用了净增多1枚的第一台。换出20枚红币，用掉6枚，剩14枚。"),[77,782,647,882],
        [line(85,796,617,796),rect(335,850,394,879)],["27 − 11 × 2 = 5","11 − 5 = 6","5 × 4 − 6 = 14"])
    ],practice(tr("같은 두 기계로 흰색 4개에서 시작해 7번 바꿨더니 모두 21개가 됐어요. 빨간색은 몇 개인가요?","With the same two machines, start with four white tokens. After seven exchanges there are 21 tokens. How many are red?","用同样的两台机器，从4枚白币开始。兑换7次后共有21枚代币。红币有几枚？"),8,tr("전체가 17개 늘었고 7번에 두 개씩이면 14개예요. 차이가 3이라 첫 기계 3번, 둘째 4번이에요. 빨간색은 12−4＝8개예요.","The gain of 17 is 3 more than 7 × 2. Use the first machine three times and the second four. There are 12−4＝8 red tokens.","总数增17枚，比7×2多3枚，所以第一台用了3次，第二台用了4次。红币有12−4＝8枚。")))
  ];
});
