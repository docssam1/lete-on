(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2019Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Questions 3 and 4 share page 6 in the Mawhiba A4 edition.
  const pageEnds = [3, 5, 7, 9, 11, 15, 18, 21, 23, 24];
  const answers = "ECADAADBBCAEBADCECBEBABD";
  const questionFrames = [
    [76, 159, 641, 449], [76, 455, 641, 650], [76, 654, 641, 774], [76, 112, 641, 380],
    [76, 440, 641, 721], [76, 112, 641, 427], [76, 452, 641, 831], [76, 112, 641, 383],
    [76, 415, 641, 710], [76, 111, 641, 395], [76, 406, 641, 882], [76, 111, 641, 310],
    [76, 324, 641, 418], [76, 425, 641, 680], [76, 688, 641, 903], [76, 111, 641, 349],
    [76, 371, 641, 669], [76, 682, 641, 908], [76, 127, 641, 273], [76, 285, 641, 579],
    [76, 620, 641, 781], [76, 110, 641, 477], [76, 493, 641, 826], [76, 112, 641, 647]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 708, 841.92 / 1002]
  });

  return [
    lesson(1,"number","rank-podium-platform-heights",tr("시상대의 높이로 순위 찾기","Rank runners by podium height","按领奖台高度判断名次"),tr("선수의 키보다 발이 닿아 있는 단의 높이를 보세요.","Compare the steps under the runners’ feet.","比较跑步选手脚下台阶的高度。"),[
      step(tr("가장 높은 단부터 찾아요","Start from the highest step","从最高的台阶开始"),
        tr("D가 서 있는 단이 가장 높고 B가 서 있는 단이 그다음이에요. 두 사람의 발 아래에 높이를 표시해 봐요.","D stands on the highest step. B stands on the next highest. Mark the heights at their feet.","D脚下的台阶最高，B的次高。把他们脚下的高度标出来。"),[80,240,294,413],
        [line(198,315,228,315),line(121,331,156,331)],["D → B"]),
      step(tr("세 번째로 높은 단에는 E가 서 있어요","E stands on the third-highest step","E站在第三高的台阶上"),
        tr("남은 단을 높이 순으로 비교하면 E의 단이 C와 A의 단보다 높아요. 그래서 세 번째 선수는 E예요.","Among the remaining steps, E’s is higher than C’s and A’s. So E finished third.","在剩下的台阶中，E脚下的比C和A脚下的都高，所以E排第三。"),[79,246,490,453],
        [line(198,315,228,315),line(121,331,156,331),line(235,350,268,350),rect(426,413,472,439)],["D → B → E"])
    ],practice(tr("받침대가 6 cm, 10 cm, 8 cm만큼 높아요. 두 번째로 높은 받침대는 몇 cm인가요?","Three platforms are 6 cm, 10 cm and 8 cm high. How high is the second-highest platform?","三个台阶高度分别为6、10、8厘米。第二高的台阶高多少厘米？"),8,tr("높은 것부터 10, 8, 6이므로 두 번째는 8 cm예요.","From highest to lowest they are 10, 8 and 6, so the second is 8 cm.","从高到低为10、8、6，所以第二高为8厘米。"))),
    lesson(2,"number","read-a-number-from-bars-and-dots",tr("막대와 점으로 나타낸 수 읽기","Read a number made of bars and dots","读出用横线和圆点表示的数"),tr("막대 하나는 5이고 점 하나는 1이에요.","A bar represents 5 and a dot represents 1.","一条横线表示5，一个圆点表示1。"),[
      step(tr("막대 두 개로 10을 만들어요","Two bars make ten","两条横线表示10"),
        tr("12에서 5를 두 번 빼면 2가 남아요. 그래서 막대 두 개와 점 두 개가 필요해요.","Take away two fives from 12 to leave 2. So we need two bars and two dots.","从12减去两个5，剩下2。因此需要两条横线和两个圆点。"),[82,465,611,585],
        [line(90,481,553,481)],["12 = 5 + 5 + 1 + 1"]),
      step(tr("C에는 막대 두 개와 점 두 개가 있어요","C has two bars and two dots","C有两条横线和两个圆点"),
        tr("C의 막대 두 개는 10, 점 두 개는 2를 나타내요. 모두 더하면 12예요.","In C the bars represent 10 and the dots represent 2, making 12.","C中横线表示10，圆点表示2，合起来是12。"),[79,591,605,651],
        [rect(279,594,348,646)],["2 × 5 + 2 = 12"])
    ],practice(tr("막대 하나가 5, 점 하나가 1이에요. 막대 세 개와 점 네 개는 어떤 수인가요?","A bar stands for 5 and a dot for 1. What number do three bars and four dots show?","一条横线表示5，一个圆点表示1。三条横线与四个圆点表示多少？"),19,tr("막대 세 개는 15, 점 네 개는 4라 합이 19예요.","The three bars give 15 and four dots give 4, for 19.","三条横线是15，四个圆点是4，合起来是19。"))),
    lesson(3,"number","move-two-days-after-yesterday",tr("어제부터 날짜를 하루씩 세어 내일 찾기","Count forward from yesterday to tomorrow","从昨天往后数到明天"),tr("어제에서 오늘까지 한 번, 오늘에서 내일까지 한 번 이동해요.","Move one day from yesterday to today, and one more day to tomorrow.","从昨天到今天过一天，再过一天就是明天。"),[
      step(tr("일요일 다음 날은 월요일이에요","Monday follows Sunday","星期日的下一天是星期一"),
        tr("어제가 일요일이었다면 오늘은 바로 다음 날인 월요일이에요.","If yesterday was Sunday, today is Monday.","如果昨天是星期日，今天就是星期一。"),[76,666,581,709],
        [line(85,686,258,686)]),
      step(tr("월요일 다음 날은 화요일이에요","Tuesday follows Monday","星期一的下一天是星期二"),
        tr("오늘 월요일에서 하루 더 지나면 화요일이에요. 따라서 내일은 화요일이에요.","One more day after Monday is Tuesday. That is tomorrow.","从星期一再过一天就是星期二，所以明天是星期二。"),[77,708,530,737],
        [rect(82,714,167,733)])
    ],practice(tr("어제가 목요일이면 내일은 토요일이에요. 목요일에서 토요일까지 며칠이 지나나요?","If yesterday was Thursday, tomorrow is Saturday. How many days pass from Thursday to Saturday?","昨天是星期四，明天就是星期六。从星期四到星期六过了几天？"),2,tr("목요일에서 금요일까지 하루, 금요일에서 토요일까지 하루라 모두 이틀이에요.","One day passes to Friday and one more to Saturday, for two days.","星期四到星期五过一天，星期五到星期六再过一天，共两天。"))),
    lesson(4,"number","halve-four-times-as-indicated-by-the-cake-picture",tr("그림의 네 번 자르기를 거꾸로 계산하기","Reverse the four halvings shown in the cake diagram","把图中四次对半切的过程倒过来算"),tr("시험지 문장에는 마지막 한 번이 빠져 있어요. 그림과 공식 답안은 네 번째 반 가르기를 포함해요.","The written instructions omit one final halving. The diagram and official answer use four halvings.","题干漏写最后一次对半切。图与官方答案按四次对半切计算。"),[
      step(tr("가장 작은 조각은 전체의 16분의 1이에요","Each smallest piece is one sixteenth of the whole","最小的一片是整个蛋糕的十六分之一"),
        tr("그림에는 반, 그 절반인 4분의 1, 다시 8분의 1의 조각이 있고, 8분의 1을 한 번 더 반으로 나눈 두 작은 조각이 보여요. 가장 작은 조각은 16분의 1이에요.","The diagram shows one half, one quarter, one eighth, and two tiny pieces made by halving a final eighth. Each tiny piece is one sixteenth.","图中依次保留二分之一、四分之一与八分之一，另一个八分之一又被对半切成两小片。每小片是十六分之一。"),[79,245,235,337],
        [line(143,271,116,288),line(143,271,141,291)],["1/2 → 1/4 → 1/8 → 1/16"]),
      step(tr("100 g이 열여섯 개면 1600 g이에요","Sixteen lots of 100 grams make 1600 grams","16份100克共1600克"),
        tr("가장 작은 조각 100 g이 그림에서 전체의 16분의 1이므로 전체는 1600 g이에요. 문장에 적힌 세 번만 계산하면 800 g이 되어 달라요.","Using the diagram, 100 grams is one sixteenth, so the whole cake is 1600 grams. Using only the three halvings written in the question would give 800 grams.","按图，100克是总重的十六分之一，所以整个蛋糕重1600克。若仅按题干写出的三次对半切，则得到800克。"),[77,242,255,339],
        [[[143,271],[116,288],[141,291],[143,271]]],["100 × 16 = 1600"])
    ],practice(tr("케이크에서 한 조각을 골라 절반으로 자르는 일을 세 번 이어 했어요. 처음 케이크에서 시작해, 매번 방금 자른 작은 조각 하나만 다음에 잘라요. 가장 작은 조각이 75 g이면 전체는 몇 g인가요?","Start with a whole cake and halve it. Choose a resulting piece and halve it, then halve one of the smaller pieces. The smallest piece weighs 75 grams. How many grams was the whole cake?","把整个蛋糕切成两半，再取一半对半切，然后取其中一小块再对半切。最小的一片重75克，整个蛋糕重多少克？"),600,tr("세 번 자르고 나면 가장 작은 조각은 전체의 8분의 1이에요. 75×8＝600 g이에요.","After three halvings, a smallest piece is one eighth. The original cake weighed 75×8＝600 grams.","三次对半切后，最小一片是整个蛋糕的八分之一。原来重75×8＝600克。"))),
    lesson(5,"geometry","find-adjacent-symbols-in-a-grid",tr("칸을 나란히 보며 오릴 조각 찾기","Match the two squares in a cut-out","在方格中找出相邻的图案"),tr("두 칸이 변 하나를 함께 써야 해요. 별이 있는 칸의 바로 옆부터 살펴보세요.","The squares must share a side. Start by checking the squares next to each star.","两格要共用一条边。先检查每颗星星旁边的格。"),[
      step(tr("별이 있는 칸과 맞닿는 칸을 확인해요","Check the neighbours of the stars","检查紧挨星星的格"),
        tr("위에서 첫째 줄의 둘째 칸은 별이에요. 그 오른쪽 칸의 세 잎 모양과 별은 변을 맞대고 있어요.","In the top row, the second square is a star. The club just to its right shares a side with that star.","第一行第二格是星星。它右边是梅花，与星星共用一条边。"),[79,533,191,647],
        [rect(106,545,147,568),line(127,545,127,568)],[]),
      step(tr("별과 세 잎 모양이 나란한 조각은 A예요","The star and club form piece A","星星和梅花相邻的纸片是A"),
        tr("그 두 칸을 함께 오리면 왼쪽은 별, 오른쪽은 세 잎 모양인 A가 돼요.","Cut those two squares together. The star is on the left and the club is on the right, matching A.","把这两格一起剪下，左边是星星，右边是梅花，与A相同。"),[79,665,515,714],
        [rect(94,675,152,708)],[])
    ],practice(tr("한 줄에 달, 별, 원, 네모가 차례로 있어요. 별과 변을 맞댄 모양은 몇 개예요?","A row shows a moon, star, circle and square in that order. How many shapes share a side with the star?","一行依次有月亮、星星、圆形和正方形。有几个图案所在的格与星星共边？"),2,tr("별의 양옆인 달과 원, 두 개예요.","The moon and circle are immediately to either side, so there are two.","星星左右紧挨着月亮和圆形，共两个。"))),
    lesson(6,"counting","read-the-order-of-overlapping-tracks",tr("겹친 발자국에서 지나간 순서 찾기","Read the order of overlapping tracks","根据重叠的脚印判断先后"),tr("두 발자국이 포개진 곳에서는 나중에 찍힌 자국이 위에 보여요.","At a crossing, the later print lies on top.","脚印重叠时，后留下的脚印会在上面。"),[
      step(tr("점박이 자국 위를 줄무늬 자국이 지나가요","The striped track crosses over the speckled track","条纹脚印盖住了斑点脚印"),
        tr("가로로 이어진 점박이 자국과 왼쪽 위에서 오른쪽 아래로 내려가는 줄무늬 자국이 만나요. 만나는 곳에서 위에 보이는 줄무늬가 나중이에요.","The speckled track runs across the page. The striped track runs down across it and lies on top at the crossing, so the striped walker came later.","斑点脚印横向经过画面。条纹脚印斜着穿过，在交叉处压在斑点脚印上面，所以条纹脚印较晚。"),[76,182,328,323],
        [line(105,271,306,276),[[91,245],[154,221],[204,233],[239,260],[270,299]],rect(219,248,256,283)],[]),
      step(tr("가운데가 진한 자국은 두 자국보다 뒤에 찍혔어요","The dark-centred track was left last","中间颜色深的脚印最后留下"),
        tr("오른쪽 위로 이어지는 자국이 줄무늬 자국과 만나는 곳을 봐요. 가운데가 진한 자국이 위에 있으므로, 점박이, 줄무늬, 가운데가 진한 자국 순서예요.","Follow the dark-centred track uphill across the striped track. It is on top at their crossing. The order is speckled, striped, then dark-centred.","顺着中间颜色深的脚印向右上方走。它在与条纹脚印的交叉处盖在上面。顺序是斑点、条纹，最后是中间颜色深的脚印。"),[75,181,330,322],
        [[[120,269],[161,255],[198,239],[239,221],[298,197]],rect(183,224,228,260)],[])
    ],practice(tr("노란 선 위에 파란 선을 그리고, 파란 선 위에 빨간 선을 그었어요. 파란 선은 몇 번째로 그었나요?","A blue line is drawn over a yellow line. A red line is drawn over the blue line. In which position was the blue line drawn?","蓝线画在黄线之上，红线又画在蓝线之上。蓝线是第几条画的？"),2,tr("노란 선, 파란 선, 빨간 선 순이므로 파란 선은 두 번째예요.","The order is yellow, blue, red. Blue was second.","顺序是黄、蓝、红，所以蓝线是第二条。"))),
    lesson(7,"geometry","count-unit-sticks-along-a-perimeter",tr("도형의 둘레에 쓰인 막대 수 세기","Count the sticks along each outline","沿图形边界数出木棒数"),tr("이음점과 다음 이음점 사이에 막대 하나가 있어요.","Each gap between neighbouring joins uses one stick.","相邻两个连接点之间是一根木棒。"),[
      step(tr("피아에게 있는 막대는 열 개예요","Pia has ten sticks","皮娅有十根木棒"),
        tr("한쪽 끝에서 출발해 이음점 사이를 하나씩 세면 피아의 막대는 열 개예요.","Start at one end and count one stick to each next join. Pia has ten sticks.","从一端出发，每经过相邻两个连接点数一根，皮娅共有十根木棒。"),[76,503,240,576],
        [rect(82,511,182,562)],["10"]),
      step(tr("십자 모양 D의 바깥을 따라가면 열두 개예요","The cross in D takes twelve sticks","D的十字形外边需要十二根"),
        tr("D의 경계는 오른쪽으로 돌아가며 세어도, 왼쪽으로 돌아가며 세어도 열두 막대예요. 다른 보기는 각각 열 막대로 만들 수 있어요.","Trace the boundary of D and count twelve sticks. Each other shape uses ten sticks.","沿D的外边走一圈，数到十二根。其他图形各用十根木棒。"),[79,735,230,830],
        [[[128,744],[151,744],[151,767],[178,767],[178,794],[151,794],[151,818],[128,818],[128,794],[105,794],[105,767],[128,767],[128,744]]],["12 > 10"])
    ],practice(tr("한 변이 막대 세 개로 이루어진 정사각형의 둘레에는 막대가 몇 개 있나요?","Each side of a square uses three sticks. How many sticks make its perimeter?","正方形的每边用三根木棒。它的周长共用多少根木棒？"),12,tr("네 변에 막대가 세 개씩 있어 4×3＝12개예요.","Four sides with three sticks each give 4×3＝12.","四条边各用三根，4×3＝12根。"))),
    lesson(8,"algebra","complete-crossed-number-sentences",tr("가로와 세로 계산을 이어 빈칸 채우기","Follow the rows and columns to complete the calculations","按横式和竖式填空"),tr("수와 기호가 이미 모두 보이는 가로 계산부터 시작하세요.","Start with the horizontal calculation whose numbers are already given.","先从数字已知的横式算起。"),[
      step(tr("오른쪽 세로의 빈칸에는 3을 써요","Fill in 3 down the right-hand column","右边竖式的空格填3"),
        tr("위 가로줄에서 2＋1＝3이에요. 오른쪽 세로줄에서 0을 더해도 값이 그대로라 물음표 왼쪽 두 칸의 값도 3이에요.","The upper row gives 2＋1＝3. The right-hand column adds zero, so the next cell down also has value 3.","上面的横式是2＋1＝3。右侧竖式再加0，结果不变，所以再往下一格也是3。"),[77,192,224,342],
        [rect(159,245,178,264),rect(159,279,178,300)],["2 + 1 = 3","0 + 3 = 3"]),
      step(tr("왼쪽 세로에서 8을 구해 마지막 뺄셈을 해요","Find 8 down the left and use it in the subtraction","左边竖式求出8，再完成减法"),
        tr("왼쪽은 1에 어떤 수를 더해 9가 되므로 빈칸이 8이에요. 아래 가로줄은 8−3＝5예요.","The left-hand column needs 8 because 1＋8＝9. Then the bottom row gives 8−3＝5.","左边竖式是1加一个数等于9，所以空格是8。下方横式为8−3＝5。"),[77,192,229,342],
        [rect(123,279,142,300),rect(194,279,213,300)],["9 − 1 = 8","8 − 3 = 5"])
    ],practice(tr("1에 어떤 수를 더했더니 12가 되었어요. 그 수에서 4를 빼면 얼마인가요?","A number plus 1 makes 12. What is that number minus 4?","一个数加1等于12。这个数减4等于多少？"),7,tr("그 수는 12−1＝11이고 11−4＝7이에요.","The number is 12−1＝11 and 11−4＝7.","这个数是12−1＝11，11−4＝7。"))),
    lesson(9,"number","count-pin-pairs-at-shared-photo-edges",tr("사진 사이에 함께 쓰는 핀 세기","Count shared pins along a row of photographs","数一数一排照片共用的图钉"),tr("사진이 서로 만나는 곳에서 핀 두 개를 함께 써요.","Two adjacent photos share the two pins where they meet.","相邻两张照片共用相接边上的两个图钉。"),[
      step(tr("사진 세 장에는 핀 두 개씩 네 줄이 있어요","Three photos have four pairs of pins","三张照片有四对图钉"),
        tr("양끝에 핀이 두 개씩 있고 사진이 만나는 두 곳에도 두 개씩 있어요. 이렇게 네 줄에 핀이 두 개씩이라 모두 여덟 개예요.","There is a pair at each end and a pair at each of the two joins. Four pairs give eight pins.","左右两端各一对，相接的两处也各一对。四对共八个图钉。"),[78,499,220,592],
        [line(89,519,89,574),line(125,518,125,574),line(161,518,161,574),line(200,518,200,574)],["4 × 2 = 8"]),
      step(tr("사진 일곱 장에는 핀이 열여섯 개 필요해요","Seven photos need sixteen pins","七张照片需要十六个图钉"),
        tr("일곱 장이 만나는 곳은 여섯 곳이에요. 양끝 두 곳을 더하면 여덟 곳이고 한 곳에 두 개씩이라 열여섯 개예요.","Seven photos have six joins. Add the two end positions for eight pairs, or sixteen pins altogether.","七张照片有六处相接，再加左右两端共八处，每处两个，所以需要十六个。"),[73,662,497,708],
        [rect(169,673,214,698)],["(6 + 2) × 2 = 16"])
    ],practice(tr("사진 다섯 장을 한 줄에 걸어요. 양끝과 사진 사이마다 핀 두 개를 쓴다면 모두 몇 개가 필요해요?","Five photos are pinned in a row. Use two pins at each end and at each join. How many pins are needed?","五张照片排成一行。左右两端和每处相接的地方都用两个图钉。一共需要几个？"),12,tr("사이 네 곳과 양끝 두 곳에 두 개씩, 모두 12개예요.","There are four joins and two ends, so six pairs or 12 pins.","四处相接加两端，共六对，也就是12个。"))),
    lesson(10,"geometry","remove-one-cell-and-rotate-the-remaining-shape",tr("한 칸을 빼고 돌려서 나오는 모양 찾기","Remove one cell and rotate what remains","去掉一格，再旋转查找能得到的图形"),tr("튀어나온 칸을 하나씩 빼고 남은 네 칸을 보기와 비교해 보세요.","Remove each projecting cell in turn and compare the four remaining cells with the choices.","依次去掉一格凸出的方格，再把余下四格与各选项比较。"),[
      step(tr("오른쪽, 왼쪽 아래, 맨 위 칸을 각각 빼 봐요","Try removing the right, lower-left and top cells","分别试着去掉右侧、左下和最上方的一格"),
        tr("오른쪽 칸을 빼고 돌리면 A, 왼쪽 아래 칸을 빼고 돌리면 B예요. 맨 위 칸을 빼고 돌리면 C가 돼요.","Removing the right cell and rotating gives A. Removing the lower-left cell gives B after rotation. Removing the top cell gives C after rotation.","去掉右侧一格并旋转得到A，去掉左下一格得到B，去掉最上方一格得到C。"),[78,169,189,267],
        [rect(141,203,174,233),rect(85,229,116,260),rect(113,174,144,204)],[]),
      step(tr("나머지 두 칸을 빼면 떨어진 조각이 생겨요","Removing either other cell disconnects the shape","去掉其余任一格，图形会断开"),
        tr("가운데 칸이나 아래 가운데 칸을 빼면 남은 칸끼리 변으로 모두 이어지지 않아요. 따라서 보기에서 만들 수 있는 모양은 A, B, C, 세 가지예요.","Removing the central or bottom-middle cell disconnects what remains. Among the options, A, B and C can be made, so there are three.","去掉中间格或底行中间格，余下方格无法用边连成一个整体。能得到的选项是A、B、C，共三种。"),[79,325,455,417],
        [rect(83,333,156,395),rect(159,333,232,395),rect(235,328,290,399)],["3"])
    ],practice(tr("일렬로 붙인 네 칸 중 한 칸을 빼요. 남은 세 칸이 변으로 모두 이어지려면 뺄 수 있는 칸이 몇 개 있나요?","Remove one cell from a straight row of four. How many choices leave the other three cells connected by sides?","从连成一行的四格中去掉一格。要让余下三格通过边相连，有几格可以去掉？"),2,tr("맨 왼쪽이나 맨 오른쪽을 빼야 이어져서 두 가지예요.","Only an end cell can be removed without a break. There are two ends.","只能去掉最左端或最右端的一格，共两种。"))),
    lesson(11,"geometry","fill-the-complement-of-a-block-stack",tr("나무 블록에서 잘라 낸 쪽을 맞춰 보기","Find the missing part of a wooden block","求出木块切掉的部分"),tr("원래 블록의 높이는 세 칸이에요. 남은 조각을 놓았을 때 비는 곳을 앞에서 뒤로 살펴보세요.","The whole block is three cubes high. Check what is missing at each position from front to back.","原木块有三层高。由前往后检查留下的木块还缺哪些位置。"),[
      step(tr("윗층의 빈칸과 뒤쪽 아래의 빈칸을 찾아요","Locate the gaps on top and at the back","找出顶层与后下方的空缺"),
        tr("원래 윗면에는 앞뒤 세 줄에 두 칸씩 있어요. 남은 조각에는 앞줄 윗칸 두 개와 오른쪽 윗칸 두 개가 비어요. 맨 뒤 오른쪽은 그 아래 두 칸도 비어요.","The top is two squares wide and three rows deep. The given piece lacks both front top squares and the other two top squares on the right. The two blocks below the back-right square are also missing.","原木块的顶面每排两格，前后共有三排。留下的木块在前排顶层缺两格，右侧另两排顶层也缺格。最右后方的顶格下还缺两格。"),[82,491,211,585],
        [rect(85,497,144,580),rect(162,499,198,528)],["4 + 2 = 6"]),
      step(tr("A의 긴 다리가 뒤쪽 아래 두 칸에 들어가요","The long leg in A fills the two lower spaces at the back","A的长脚填满后方下层两格"),
        tr("A의 두 번째 조각을 맞추면 맨 위의 네 칸과 맨 뒤 오른쪽의 아래 두 칸이 모두 채워져요. 왼쪽 아래로 내려온 칸이 없어서 이미 놓인 조각과도 겹치지 않아요.","The second piece in A fills the four top spaces and the two lower spaces in the back-right column. Nothing descends on the left to overlap the given piece.","A的第二块补齐顶层四格和右后方下两格。左侧没有向下伸出的格，因此不会与留下的木块重叠。"),[81,592,252,676],
        [rect(173,598,240,670),line(213,646,213,669)],[])
    ],practice(tr("2칸 너비, 3칸 깊이, 3칸 높이의 직육면체를 만들어요. 이미 작은 블록 12개를 놓았다면 몇 개를 더 놓아야 하나요?","A rectangular block is two cubes wide, three deep and three high. Twelve cubes are already in place. How many more are needed?","一个长方体宽2格、深3格、高3格。已经放好12个小方块，还需几个？"),6,tr("전체에 2×3×3＝18개가 들어가고 12개가 있으므로 6개가 더 필요해요.","The full block takes 2×3×3＝18 cubes. With twelve in place, six more are needed.","完整长方体需要2×3×3＝18个，已经放了12个，还需6个。"))),
    lesson(12,"number","combine-two-balance-inequalities",tr("저울 두 개를 함께 읽어 장난감 무게 구하기","Combine two balance clues to find the toy’s weight","合用两架天平求玩具的重量"),tr("양쪽 저울에서 어느 쪽이 내려갔는지 살펴보세요.","Check which side hangs lower on each scale.","观察每架天平哪边较低。"),[
      step(tr("장난감 하나는 12 kg보다 가벼워요","One toy weighs less than 12 kg","一个玩具轻于12千克"),
        tr("왼쪽 저울에서 12 kg 추가 아래로 내려가 있으므로 장난감 하나는 12 kg보다 가벼워요.","On the first scale the 12 kg weight hangs lower. One toy is lighter than 12 kg.","第一架天平上，12千克的砝码一侧较低。所以一个玩具轻于12千克。"),[75,177,263,282],
        [line(107,239,235,254)],["m < 12"]),
      step(tr("장난감 두 개는 20 kg보다 무거워요","Two toys weigh more than 20 kg","两个玩具重于20千克"),
        tr("두 장난감이 20 kg 추 쪽보다 아래로 내려가 있어요. 한 개는 10 kg보다 무겁고 12 kg보다 가벼우므로 가능한 정수는 11이에요.","The two toys hang lower than the 20 kg weight, so one toy is heavier than 10 kg. The only whole number between 10 and 12 is 11.","两只玩具的一侧低于20千克砝码的一侧，所以一个玩具重于10千克。10到12之间唯一的整数是11。"),[267,181,470,284],
        [line(291,253,433,234)],["2m > 20","10 < m < 12"])
    ],practice(tr("같은 인형 두 개는 14 kg보다 무겁고, 인형 하나는 9 kg보다 가벼워요. 한 인형의 무게가 정수라면 몇 kg인가요?","Two identical toys are heavier than 14 kg, and one is lighter than 9 kg. What whole-number weight in kilograms can one toy have?","两个相同的玩具重于14千克，一个玩具轻于9千克。一个玩具的重量是整数千克，它重多少千克？"),8,tr("하나는 7 kg보다 무겁고 9 kg보다 가벼워서 8 kg이에요.","One is heavier than 7 kg and lighter than 9 kg, so it weighs 8 kg.","一个重于7千克且轻于9千克，所以重8千克。"))),
    lesson(13,"number","group-marble-trades-in-whole-batches",tr("구슬을 바꿀 때 완성할 수 있는 묶음 세기","Count whole groups in two marble trades","按整组计算两次换弹珠"),tr("파란 구슬 세 개씩 몇 묶음으로 만들 수 있는지 먼저 세어요.","First count how many complete groups of three blue marbles you can make.","先数蓝弹珠能分成几个完整的三颗一组。"),[
      step(tr("파란 구슬 16개로 빨간 구슬을 다섯 개 얻어요","Sixteen blue marbles give five red ones","16颗蓝弹珠可换5颗红弹珠"),
        tr("15개를 세 개씩 나누면 다섯 묶음이고, 파란 구슬 한 개가 남아요. 빨간 구슬은 가장 많이 다섯 개를 얻어요.","Fifteen blue marbles form five groups of three, with one left over. So you can get at most five red marbles.","15颗蓝弹珠每三颗一组共五组，还剩一颗。因此最多能换五颗红弹珠。"),[80,337,640,410],
        [line(121,351,513,351)],["16 = 5 × 3 + 1"]),
      step(tr("빨간 구슬 두 묶음으로 초록 구슬 열 개를 얻어요","Two red pairs give ten green marbles","两组红弹珠可换十颗绿弹珠"),
        tr("빨간 구슬 다섯 개에서는 두 개씩 두 묶음을 만들 수 있어요. 한 묶음을 초록 다섯 개로 바꿔서 모두 열 개를 얻어요.","Five red marbles contain two complete pairs. Trade each pair for five green marbles, giving ten.","五颗红弹珠可分成两个完整的两颗一组。每组换五颗绿弹珠，共十颗。"),[79,426,537,474],
        [rect(171,432,210,457)],["5 = 2 × 2 + 1","2 × 5 = 10"])
    ],practice(tr("파란 구슬 22개가 있어요. 파랑 세 개를 빨강 한 개로, 빨강 두 개를 초록 다섯 개로 바꿀 때 초록은 몇 개까지 얻나요?","You have 22 blue marbles. Trade three blue for one red and two red for five green. What is the largest number of green marbles you can get?","有22颗蓝弹珠。用三颗蓝弹珠换一颗红弹珠，用两颗红弹珠换五颗绿弹珠。最多可得几颗绿弹珠？"),15,tr("빨간 구슬 일곱 개를 얻고 세 묶음으로 바꿀 수 있어 초록 구슬은 15개예요.","You get seven red marbles, enough for three swaps of five green each, so you get 15.","可换七颗红弹珠，完成三次兑换，每次五颗绿弹珠，共15颗。"))),
    lesson(14,"number","use-place-value-to-maximise-a-sum",tr("자릿값이 큰 자리부터 채워 합을 가장 크게 만들기","Maximise a sum by filling the largest place values first","先填较大的数位，使和最大"),tr("큰 숫자를 어느 자리에 놓을 때 가장 많이 더해지는지 보세요.","Where does a larger digit add the most to the total?","较大的数字放在哪一位，对总和的贡献最大？"),[
      step(tr("9는 백의 자리, 2는 십의 자리에 넣어요","Put 9 in the hundreds place and 2 in the tens place","百位放9，十位放2"),
        tr("백의 자리 숫자는 100배, 십의 자리 숫자는 10배의 값을 더해요. 그래서 가장 큰 9와 그다음 2를 각각 백의 자리와 십의 자리에 써요.","The hundreds digit contributes a hundred times its value and the tens digit ten times. Put the two largest digits, 9 and 2, in those places.","百位数字的数值变成100倍，十位变成10倍。因此把最大的9放百位，次大的2放十位。"),[75,520,258,583],
        [rect(80,528,115,566),rect(117,528,153,566)],["900 + 20"]),
      step(tr("일의 자리 두 칸을 바꾸어도 합은 같아요","Swapping the two ones digits preserves the total","交换两个个位数字，和不变"),
        tr("남은 0과 1은 두 일의 자리에 하나씩 들어가요. 순서를 바꾸어도 합은 921이므로 물음표에는 0이나 1을 쓸 수 있어요.","The remaining 0 and 1 go in the two ones places. Either order gives 921, so the question mark can be 0 or 1.","余下的0和1分别放在两个个位。交换后总和仍为921，所以问号可以是0或1。"),[75,520,270,583],
        [rect(152,528,188,566),rect(207,525,243,568)],["920 + 1 = 921","921 + 0 = 921"])
    ],practice(tr("7, 3, 2, 0을 한 번씩 써서 세 자리 수와 한 자리 수를 만들어요. 두 수를 더해서 가장 큰 값을 만들면 그 합은 얼마인가요?","Use 7, 3, 2 and 0 once each to make a three-digit number and a one-digit number. What is the largest possible sum?","用7、3、2、0各一次，组成一个三位数和一个一位数。两数相加的最大值是多少？"),732,tr("백의 자리에 7, 십의 자리에 3을 놓고 나머지 2와 0을 더하므로 732예요.","Place 7 in the hundreds and 3 in the tens, then add the two units 2 and 0. The sum is 732.","百位放7，十位放3，再加上两个个位2和0，得732。"))),
    lesson(15,"number","separate-container-weight-from-water-weight",tr("유리컵 무게를 빼고 물의 무게만 반으로 나누기","Halve the water weight after subtracting the glass","先减杯重，再算一半的水重"),tr("물의 양이 바뀌어도 유리컵 자체의 무게는 같아요.","The weight of the glass does not change with the amount of water.","水量改变时，杯子本身的重量不变。"),[
      step(tr("가득 들어 있는 물만의 무게는 300 g이에요","The full amount of water weighs 300 g","一满杯的水本身重300克"),
        tr("물과 유리컵을 합친 400 g에서 빈 유리컵의 100 g을 빼면 물만의 무게 300 g이 남아요.","Subtract the empty glass’s 100 g from the combined 400 g. The water weighs 300 g.","杯与水共400克，减去空杯100克，水重300克。"),[77,762,222,873],
        [rect(84,782,132,860),rect(137,782,181,860)],["400 − 100 = 300"]),
      step(tr("물 150 g에 유리컵 100 g을 더해요","Add the 100 g glass to 150 g of water","150克水加100克杯重"),
        tr("물의 양이 반이면 150 g이에요. 유리컵 무게 100 g을 다시 더하면 250 g이에요.","Half the water weighs 150 g. Add the 100 g glass back to get 250 g.","一半的水重150克，再加100克杯重，得250克。"),[147,766,261,872],
        [rect(184,781,232,862)],["300 ÷ 2 = 150","150 + 100 = 250"])
    ],practice(tr("물이 가득 든 컵은 500 g, 빈 컵은 200 g이에요. 물이 반만 든 컵은 몇 g인가요?","A full glass weighs 500 g. The empty glass weighs 200 g. How many grams does it weigh when half full?","装满水的杯子重500克，空杯重200克。装半杯水时共重多少克？"),350,tr("물은 가득 채웠을 때 300 g, 반 채웠을 때 150 g이에요. 컵까지 더하면 350 g이에요.","The water weighs 300 g when full and 150 g when half full. Add the glass to get 350 g.","满杯水重300克，半杯水重150克，再加杯重得350克。"))),
    lesson(16,"geometry","subtract-the-cubes-already-in-a-three-by-three-stack",tr("완성할 정육면체의 쌓기나무 수 구하기","Count the missing cubes in a cube-shaped stack","求堆成正方体还缺几个小方块"),tr("가장 높은 줄을 세어 완성할 정육면체의 한 모서리에 몇 개가 필요한지 알아봐요.","Use the tallest stack to determine how many cubes go along a full edge.","先数最高的一列，判断完成后正方体的每条棱要有几块。"),[
      step(tr("높이 세 층이라 완성하면 쌓기나무 27개예요","Three layers of nine make 27 cubes","三层各九块，共27块"),
        tr("가장 높은 줄은 세 개로 쌓였어요. 모서리에 세 개씩 있는 정육면체는 한 층에 3×3＝9개가 있고 그런 층이 세 개예요.","The tallest stack is three high. The smallest full cube has three cubes per edge, so nine in each of three layers.","最高的一列有三块。最小的完整正方体每条棱三块，每层有九块，共三层。"),[76,208,177,315],
        [rect(126,216,155,291)],["3 × 3 × 3 = 27"]),
      step(tr("이미 놓인 여덟 개를 빼면 열아홉 개가 남아요","Subtract the eight cubes already in place","减去已经放好的八块"),
        tr("맨 아래에 여섯 개가 있고, 그중 뒤쪽 하나 위에 두 개가 더 있어요. 이미 여덟 개를 놓았으므로 27개에서 빼면 19개를 더 놓아야 해요.","The bottom layer has six cubes. Two more sit above a cube at the back, making eight in place. Subtract from 27 to get 19 missing cubes.","底层有六块，后面一块的上方又叠了两块，已有八块。27减8，还需要19块。"),[76,208,180,315],
        [rect(82,275,156,311),rect(125,217,154,271)],["6 + 2 = 8","27 − 8 = 19"])
    ],practice(tr("모서리에 쌓기나무 네 개씩 있는 정육면체를 만들어요. 이미 20개가 있다면 몇 개를 더 놓아야 하나요?","A cube uses four small cubes along each edge. Twenty are in place. How many more are needed?","正方体每条棱有四个小方块。已经放好20块，还要几块？"),44,tr("완성하려면 4×4×4＝64개가 필요하므로 64−20＝44개를 더 놓아요.","The full cube takes 4×4×4＝64 cubes, so 64−20＝44 more are needed.","完整正方体有4×4×4＝64块，所以还需64−20＝44块。"))),
    lesson(17,"algebra","subtract-shape-sums-to-find-the-star",tr("도형이 있는 가로줄의 합을 비교하기","Compare the totals of shape rows","比较各行图形的总和"),tr("같은 도형 세 개만 있는 둘째 줄부터 계산해 보세요.","Start with the second row, which has three identical shapes.","先看第二行，三个图形完全一样。"),[
      step(tr("원은 4, 별과 하트의 합은 11이에요","A circle is 4, so the star and heart add to 11","圆形是4，星形与心形的和是11"),
        tr("둘째 줄은 원 세 개로 12이므로 원 하나는 4예요. 첫째 줄은 모두 15라 별과 하트를 더하면 11이에요.","The three circles in the second row total 12, so each circle is 4. Removing it from the first row’s 15 leaves 11 for the star and heart.","第二行三个圆共12，每个圆是4。第一行共15，去掉圆后，星形与心形相加得11。"),[81,457,176,540],
        [rect(84,466,176,508),line(85,483,158,483)],["12 ÷ 3 = 4","15 − 4 = 11"]),
      step(tr("셋째 줄에는 하트가 하나 더 있어요","The third row has one additional heart","第三行多了一个心形"),
        tr("셋째 줄은 별 하나와 하트 두 개로 16이에요. 별과 하트 하나의 합 11을 빼면 하트는 5예요. 그래서 별은 11−5＝6이에요.","The third row has a star and two hearts for 16. Removing one star and one heart leaves 16−11＝5 for a heart, so the star is 6.","第三行是一个星形与两个心形，和为16。减去一个星形与一个心形的和11，得心形是5，星形为6。"),[78,455,179,541],
        [rect(84,503,174,537),rect(127,507,149,532)],["16 − 11 = 5","11 − 5 = 6"])
    ],practice(tr("원 세 개의 합이 18이고, 원 한 개와 별 한 개의 합은 14예요. 별이 나타내는 수는 얼마인가요?","Three circles total 18. One circle and one star total 14. What number is the star?","三个圆的和是18，一个圆与一颗星的和是14。星星代表多少？"),8,tr("원은 18÷3＝6이므로 별은 14−6＝8이에요.","A circle is 18÷3＝6, so the star is 14−6＝8.","一个圆是18÷3＝6，所以星星是14−6＝8。"))),
    lesson(18,"geometry","count-a-one-square-wide-picture-frame",tr("모서리를 한 번씩 세어 액자 테두리 구하기","Count the frame without counting corners twice","数相框格子时，角上的格子只数一次"),tr("위아래 줄에서 모서리까지 세고, 왼쪽과 오른쪽에서는 그 모서리를 빼요.","Include the corners in the top and bottom rows, then count only the middle squares on the sides.","先数含四个角的上下两行，左右两列只数中间部分。"),[
      step(tr("예시에서 위아래는 아홉 칸씩, 양옆은 일곱 칸씩이에요","The example has rows of nine and sides of seven","示例的上下各九格，左右中间各七格"),
        tr("그림이 가로 세로 일곱 칸이면 테두리를 붙인 뒤 한 변이 아홉 칸이에요. 위아래 줄에 모서리를 포함하고 양옆은 일곱 칸씩만 세면 32칸이에요.","The 7-by-7 picture has outer side length nine. Count the top and bottom rows including the corners, then seven squares on each side. That gives 32.","7乘7的画加边框后外边长为九格。上下两行包含角格，左右中间各数七格，共32格。"),[76,763,191,863],
        [rect(84,774,164,786),rect(84,834,164,847),line(89,787,89,834),line(158,787,158,834)],["2 × 9 + 2 × 7 = 32"]),
      step(tr("10×10 그림에서는 위아래 열두 칸씩, 양옆 열 칸씩이에요","The 10-by-10 picture uses rows of twelve and sides of ten","10乘10的画上下各十二格，左右中间各十格"),
        tr("같은 방식으로 위아래는 열두 칸씩, 왼쪽과 오른쪽은 모서리를 빼고 열 칸씩 세어요. 모두 44칸이에요.","Count twelve across the top and bottom, then ten on each side after leaving out the corners. The frame uses 44 squares.","上下各数十二格，左右去掉角格后各数十格，共44格。"),[76,861,535,904],
        [rect(247,873,300,895)],["2 × 12 + 2 × 10 = 44"])
    ],practice(tr("5×5 그림에 한 칸 너비의 테두리를 둘러요. 테두리에는 몇 칸이 필요하나요?","A 5-by-5 picture needs a one-square-wide border. How many squares does the border use?","给一幅5乘5的画加一格宽的边框。边框要几格？"),24,tr("위아래 일곱 칸씩과 양옆 다섯 칸씩을 더해 24칸이에요.","Seven each at the top and bottom, and five each at the sides, give 24.","上下各七格，左右中间各五格，共24格。"))),
    lesson(19,"number","count-occurrences-of-one-digit-in-page-numbers",tr("페이지 번호에 같은 숫자가 몇 번 나오는지 세기","Count appearances of a digit in page numbers","数出页码中某个数字出现的次数"),tr("십의 자리가 5인 번호와 일의 자리가 5인 번호를 각각 세어요.","Count the tens-place and ones-place occurrences separately.","分别数十位上的5与个位上的5。"),[
      step(tr("59쪽까지 숫자 5가 열여섯 번 나와요","The digit 5 occurs sixteen times up to page 59","到第59页为止，数字5出现十六次"),
        tr("50부터 59까지 십의 자리에 5가 열 번 나와요. 일의 자리에는 5, 15, 25, 35, 45, 55에서 여섯 번 나와요. 55에서는 5를 두 번 세어요.","From 50 to 59 there are ten 5s in the tens place. The ones place gives six, at 5, 15, 25, 35, 45 and 55. Count both 5s in 55.","50到59的十位有十个5。个位的5出现在5、15、25、35、45、55，共六次。55里的两个5都要数。"),[78,137,620,227],
        [line(79,175,490,175)],["10 + 6 = 16"]),
      step(tr("65쪽에서 5가 한 번 더 나와요","Page 65 adds the next 5","第65页会多出现一个5"),
        tr("60부터 64까지에는 5가 없어요. 다음 65에서 열일곱 번째 5가 나오므로 가장 많은 페이지 수는 64예요.","Pages 60 through 64 contain no 5. Page 65 produces the seventeenth, so 64 is the largest possible number of pages.","60到64没有5，到65时会出现第十七个5。页数最多为64。"),[79,233,503,272],
        [rect(163,240,206,268)],["59 → 64 → 65"])
    ],practice(tr("1부터 34까지의 정수를 모두 썼을 때 숫자 3은 몇 번 나오나요?","How many times does the digit 3 appear in the numbers 1 through 34?","写出1到34的整数，数字3出现几次？"),9,tr("일의 자리에서 3, 13, 23, 33의 네 번이고, 십의 자리에서 30부터 34까지의 다섯 번이에요. 모두 아홉 번이에요.","There are four occurrences in the ones place and five in the tens place, for nine.","个位有3、13、23、33这四次，十位有30至34这五次，共九次。"))),
    lesson(20,"geometry","sum-horizontal-and-vertical-centreline-distances",tr("복도 가운데 길을 가로와 세로로 나누어 재기","Measure the hallway centreline in horizontal and vertical parts","把走廊中线分成横段和竖段来量"),tr("점선에서 가로 방향으로 간 길이와 세로 방향으로 간 길이를 따로 계산하세요.","Add up horizontal travel separately from vertical travel.","分别计算横向与竖向走过的长度。"),[
      step(tr("가로로 간 거리는 모두 64 m예요","The horizontal travel totals 64 metres","横向共走64米"),
        tr("아래쪽 가로 길이는 36 m에 꺾이는 곳까지의 반 폭을 더해요. 위쪽 가로 28 m에서는 같은 길이를 빼므로 가로 길이의 합은 36＋28＝64 m예요.","The lower horizontal stretch uses 36 m plus half the joining corridor’s width. The upper stretch is 28 m minus that same amount. They add to 64 m.","下方横段比36米多出拐角处走廊宽度的一半，上方横段比28米少同样的长度。所以横向共走36＋28＝64米。"),[79,386,360,534],
        [line(120,474,237,474),line(237,430,323,430)],["36 + 28 = 64"]),
      step(tr("세로 길이 19 m를 더하면 83 m예요","Adding 19 vertical metres gives 83 metres","加上竖向19米，共83米"),
        tr("표시된 20 m는 아래 복도의 아랫변부터 위 복도의 아랫변까지예요. 아래쪽 가운데까지는 4 m를 빼고 위쪽 가운데까지는 3 m를 더해, 세로가 19 m예요. 총 83 m예요.","The 20 m is measured between the lower edges of the two corridors. Subtract 4 m at the lower centre and add 3 m at the upper centre. That gives 19 m vertically, for 83 m overall.","20米量的是两条走廊下边之间的距离。下方中线要减去4米，上方中线要加上3米，竖段长19米，总长83米。"),[79,386,360,534],
        [line(237,430,237,474),line(249,438,249,493)],["20 − 4 + 3 = 19","64 + 19 = 83"])
    ],practice(tr("고양이가 오른쪽으로 15 m, 위로 9 m, 다시 오른쪽으로 7 m를 걸었어요. 모두 몇 m를 걸었나요?","A cat walks 15 metres right, 9 metres up, then 7 metres right. How far does it walk in all?","猫先向右走15米，再向上走9米，最后向右走7米。共走多少米？"),31,tr("가로 15＋7＝22 m와 세로 9 m를 더하면 31 m예요.","The horizontal travel is 15＋7＝22 m. Add 9 vertical metres to get 31.","横向15＋7＝22米，加上竖向9米，得31米。"))),
    lesson(21,"data","subtract-complements-to-count-an-animal-group",tr("아닌 동물의 수를 빼서 각 동물의 수 구하기","Count animal groups using complements","用总数减去不属于这一类的数量"),tr("전체에서 소가 아닌 동물을 빼면 소만 남아요.","Subtract the animals that are not cows to find the cows.","从总数减去不是牛的动物数，就得到牛的数量。"),[
      step(tr("소는 다섯 마리, 고양이는 일곱 마리예요","There are five cows and seven cats","有五头牛和七只猫"),
        tr("동물은 15마리예요. 소가 아닌 열 마리를 빼면 소는 다섯 마리, 고양이가 아닌 여덟 마리를 빼면 고양이는 일곱 마리예요.","There are 15 animals. Removing ten non-cows leaves five cows. Removing eight non-cats leaves seven cats.","共有15只动物。减去不是牛的十只，有五头牛；减去不是猫的八只，有七只猫。"),[77,627,633,688],
        [line(82,661,558,661)],["15 − 10 = 5","15 − 8 = 7"]),
      step(tr("두 무리를 제외하면 캥거루 세 마리가 남아요","Removing both groups leaves three kangaroos","去掉两类，还剩三只袋鼠"),
        tr("소와 고양이를 더하면 열두 마리예요. 나머지는 모두 캥거루라서 15−12＝3이에요.","The cows and cats add up to twelve. All other animals are kangaroos, so 15−12＝3.","牛和猫共有十二只，其余全是袋鼠，所以15−12＝3。"),[76,731,498,780],
        [rect(160,744,206,770)],["15 − (5 + 7) = 3"])
    ],practice(tr("새와 오리와 토끼가 모두 20마리예요. 새가 아닌 동물은 14마리, 오리가 아닌 동물은 11마리라면 토끼는 몇 마리인가요?","There are 20 birds, ducks and rabbits in all. Fourteen are not birds and eleven are not ducks. How many rabbits are there?","小鸟、鸭子和兔子一共20只。不是小鸟的有14只，不是鸭子的有11只。有几只兔子？"),5,tr("새는 6마리, 오리는 9마리라 남은 토끼는 20−6−9＝5마리예요.","Six are birds and nine are ducks, leaving 20−6−9＝5 rabbits.","小鸟有6只，鸭子有9只，兔子有20−6−9＝5只。"))),
    lesson(22,"geometry","trace-a-single-thread-through-mirrored-holes",tr("판을 뒤집어 한 줄로 이어지는 끈 찾기","Flip the board and trace a single thread","把板左右翻转，找出连成一根的绳子"),tr("판을 좌우로 뒤집으면 왼쪽 구멍과 오른쪽 구멍이 서로 자리를 바꿔요.","Flipping the board left to right swaps its left and right holes.","把板左右翻转后，左右两列的孔会互换位置。"),[
      step(tr("뒤집어도 가운데 위 구멍은 쓰지 않아요","The top-middle hole remains unused after the flip","翻转后，上排中间的孔仍未使用"),
        tr("가운데 위에 있는 구멍에는 앞에서 끈이 들어간 곳이 없어요. 뒤에서도 그 구멍은 비어 있어야 해요. C와 E는 그 구멍을 써요.","No thread enters the top-middle hole from the front, so that hole must also be empty at the back. C and E use it.","从正面看，绳子没有穿过上排中间的孔。背面这个孔也应空着。C和E却用了它。"),[80,177,630,478],
        [rect(135,197,151,216),rect(529,285,560,309),rect(351,342,385,370)],[]),
      step(tr("A에서만 끝에서 끝까지 하나의 끈으로 이어져요","Only A connects the full thread from end to end","只有A能从一端到另一端连成整根绳"),
        tr("A를 보고 오른쪽 위에서 출발해요. 뒷면과 앞면을 번갈아 지나면 여덟 구멍을 차례로 지나 왼쪽 위로 나와요. B나 D에는 이 길과 떨어진 고리가 남아요.","Start at the top right of A. Alternating between back and front visits all eight used holes and exits at the top left. B and D leave a separate loop.","从A的右上孔出发，在背面与正面交替穿行，依次经过八个已用的孔，最后从左上孔出来。B与D会留下分开的环。"),[87,277,230,384],
        [line(182,297,130,324),line(130,324,130,351),line(130,351,156,351),line(156,351,182,351),line(182,351,182,324),line(182,324,156,324),line(156,324,130,297)],[])
    ],practice(tr("판을 좌우로 뒤집으니 원래 왼쪽에 있던 구멍이 오른쪽으로 갔어요. 세 칸이 가로로 나란할 때 뒤집어도 그대로인 칸은 몇 개예요?","Three holes lie in a row. Flipping the board swaps the left and right holes. How many holes remain in the same position?","三个孔排成一行。左右翻转后，左右两孔互换。位置不变的孔有几个？"),1,tr("가운데 구멍 한 개만 제자리에 있어요.","Only the middle hole stays in place.","只有中间的一个孔不移动。"))),
    lesson(23,"counting","use-contradictory-statements-to-identify-the-liar",tr("서로 반대인 두 말을 비교해 거짓말 찾기","Compare opposite statements to find the lie","比较互相矛盾的话，找出说谎者"),tr("알렉이 쿠키를 먹었는지에 관해 서로 반대로 말한 두 사람을 찾아요.","Find the two children who make opposite claims about whether Alek ate the cookie.","找出对阿列克有没有吃饼干说法相反的两人。"),[
      step(tr("알렉과 에덱의 말 중 하나는 거짓이에요","Either Alek or Edek is lying","阿列克与埃德克必有一人说谎"),
        tr("알렉은 자신이 먹지 않았다고 했고, 에덱은 알렉이 먹었다고 했어요. 두 말은 반대라서 반드시 하나가 거짓이에요.","Alek says he did not eat it. Edek says Alek did. Their claims are opposites, so one must be false.","阿列克说自己没吃，埃德克说阿列克吃了。两句话互相矛盾，必有一句是假话。"),[79,510,625,614],
        [line(81,553,413,553),line(81,599,515,599)],[]),
      step(tr("나머지 세 사람은 모두 참말을 해요","The other three children must be telling the truth","其余三人都说真话"),
        tr("거짓말한 사람은 한 명뿐이에요. 이미 알렉과 에덱 중 한 명이 거짓말했으니, 바르텍이 자신이 먹었다고 한 말은 참이에요.","There is only one lie, already accounted for by Alek and Edek. Bartek’s claim that he ate the cookie must be true.","只有一个人说谎，已确定谎话出在阿列克与埃德克之间。巴尔泰克说自己吃了，这句话一定是真的。"),[80,752,602,825],
        [rect(241,764,366,797)],[])
    ],practice(tr("한 사람은 상자가 비었다고, 다른 사람은 상자 안에 물건이 있다고 말해요. 두 말 중 참인 말은 몇 개예요?","One person says a box is empty. Another says the box contains something. How many of those two statements are true?","一人说盒子是空的，另一人说盒子里有东西。这两句话中有几句是真的？"),1,tr("둘 중 하나만 맞을 수 있어서 참인 말은 한 개예요.","The claims are opposites, so exactly one is true.","两句话完全相反，因此恰有一句是真的。"))),
    lesson(24,"number","compare-total-pegs-to-a-shared-peg-baseline",tr("집게를 함께 쓰는 방법과 하나씩 더 쓰는 방법 비교하기","Compare separate pegs with shared pegs","比较毛巾单独用夹子与共用夹子的数量"),tr("먼저 모든 수건에 집게를 함께 쓰면 몇 개가 필요한지 구해요.","First find how many pegs are needed if all towels share pegs with their neighbours.","先求所有毛巾都与相邻毛巾共用夹子时，需要多少个。"),[
      step(tr("모두 이어 걸면 집게가 36개 필요해요","One continuous row of towels would use 36 pegs","全部连起来挂需要36个夹子"),
        tr("그림 2처럼 수건 사이에는 집게 하나를 함께 써요. 수건 35장을 이어 걸면 사이 34곳과 양끝 두 곳에 하나씩, 36개가 필요해요.","In figure 2 a single peg is shared at each join. For 35 towels there are 34 joins and two ends, giving 36 pegs.","图2中每两条相邻毛巾共用一个夹子。35条毛巾有34处相接，再加两端，共需36个夹子。"),[79,391,279,512],
        [rect(84,417,259,504)],["34 + 2 = 36"]),
      step(tr("집게를 한 개씩 더 쓴 수건이 22장이에요","Twenty-two towels each used one extra peg","有22条毛巾各多用一个夹子"),
        tr("그림 1의 방법으로 수건 한 장을 따로 걸 때마다 전체 집게가 한 개 늘어요. 실제로 58개를 썼으니 58−36＝22장이 그림 1의 방법이에요.","Every towel hung separately as in figure 1 adds one peg to the total. The total was 58, so 58−36＝22 towels used figure 1.","每把一条毛巾按图1单独挂，总数就多用一个夹子。实际用了58个，所以按图1挂的有58−36＝22条。"),[79,210,284,299],
        [rect(134,216,181,286),line(138,221,174,221)],["58 − 36 = 22"])
    ],practice(tr("수건 열 장을 걸면서 집게 15개를 썼어요. 앞부분은 한 장에 두 개씩 쓰고, 나머지는 한 줄로 이웃 수건끼리 집게를 함께 썼어요. 앞부분 수건은 몇 장인가요?","Ten towels use 15 pegs. Some are hung separately with two pegs each. The rest form a row, sharing one peg at each join. How many are hung separately?","挂10条毛巾用了15个夹子。前面一些各用两个夹子单独挂，剩下的排一行并共用相接处的夹子。单独挂了几条？"),4,tr("모두 이어 걸면 집게는 11개예요. 수건 한 장을 따로 걸 때마다 하나씩 더 필요하므로 15−11＝4장이에요.","One shared row would use 11 pegs. Each separately hung towel adds one, so 15−11＝4.","全部连着挂需要11个夹子。每单独挂一条多用一个，所以15−11＝4条。")))
  ];
});
