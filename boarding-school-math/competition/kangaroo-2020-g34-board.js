(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2020Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Questions 3 and 4 share page 6 in the Mawhiba A4 edition.
  const pageEnds = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
  const answers = "EEAAEDECCCDEDADBBCADDDBD";
  const questionFrames = [
    [42,159,676,551], [42,159,676,552], [42,159,676,615], [42,645,676,879],
    [42,159,676,751], [42,159,676,707], [42,159,676,715], [42,159,676,714],
    [42,159,676,587], [42,159,676,709], [42,159,676,706], [42,159,676,602],
    [42,159,676,713], [42,159,676,626], [42,159,676,679], [42,159,676,743],
    [42,159,676,652], [42,159,676,819], [42,159,676,889], [42,159,676,712],
    [42,159,676,652], [42,159,676,496], [42,159,676,547], [42,159,676,632]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 4, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"data","order-mushroom-pictures-by-size",tr("크기 순서로 요일 찾기","Find the day by ordering sizes","按大小顺序找出对应的日期"),tr("버섯이 날마다 자라요. 월요일 사진은 어느 것일까요?","The mushroom grows each day. Which picture shows Monday?","蘑菇每天长大一点。哪张是星期一？"),[
      step(tr("가장 작은 버섯이 월요일이에요","The smallest mushroom is Monday","最小的蘑菇对应星期一"),
        tr("버섯 갓의 크기와 줄기의 높이를 함께 봐요. 가장 작은 B가 첫날 사진이에요.","Compare both the cap and the stem. B shows the smallest mushroom and belongs first.","同时比较菌盖和菌柄。B里的蘑菇最小，是第一天拍的。"),[71,423,655,536],
        [rect(202,462,303,528)],[]),
      step(tr("그다음으로 작은 E가 화요일이에요","E is the next smallest, so it is Tuesday","E第二小，对应星期二"),
        tr("작은 사진부터 B, E, C, A, D 순서예요. 화요일은 월요일 다음 날이라 두 번째 사진 E예요.","The order from smallest to largest is B, E, C, A, D. Tuesday comes second, so choose E.","从小到大依次是B、E、C、A、D。星期二排第二，选E。"),[71,423,655,536],
        [rect(530,451,646,528)],["B → E → C → A → D"])
    ],practice(tr("네 날 동안 나무가 날마다 자랐어요. 높이가 12 cm, 18 cm, 10 cm, 15 cm인 사진을 찍었어요. 둘째 날 나무 높이는 몇 cm였나요?","A plant grew each day for four days. Its heights in the photos are 12, 18, 10 and 15 cm. How tall was it on day 2?","一棵小树连续四天每天长高。四张照片中的高度为12、18、10、15厘米。第二天高几厘米？"),12,tr("작은 순서로 10, 12, 15, 18이므로 둘째 날에는 12 cm였어요.","The heights in order are 10, 12, 15 and 18 cm. The second is 12 cm.","从小到大是10、12、15、18厘米，第二天是12厘米。"))),
    lesson(2,"geometry","match-corners-in-a-repeating-tile-pattern",tr("주변 무늬를 이어 빈 타일 고르기","Complete a tile by matching the neighbouring pattern","根据相邻图案补上缺少的一块"),tr("빈칸의 네 모서리에서 이웃 타일의 주황색 모양을 보세요.","At each corner of the gap, look at the orange shape on the neighbouring tiles.","看空格四角相邻瓷砖上的橙色图形。"),[
      step(tr("둥근 잎과 뾰족한 부분이 이어져요","Round petals and pointed pieces continue across the gap","圆花瓣和尖角图案要接得上"),
        tr("왼쪽 위와 오른쪽 아래에는 둥근 잎이 이어져요. 오른쪽 위와 왼쪽 아래에는 뾰족한 부분이 들어가요.","The top-left and bottom-right corners need round petals. The top-right and bottom-left corners need points.","左上角和右下角要接圆花瓣，右上角和左下角要接尖角。"),[241,226,487,382],
        [rect(341,284,384,330),rect(333,277,351,295),rect(378,277,395,295),rect(333,324,352,342),rect(379,322,397,341)],[]),
      step(tr("네 모서리가 모두 맞는 것은 E예요","Only E matches all four corners","只有E的四个角都吻合"),
        tr("둥근 잎 두 곳과 뾰족한 두 곳이 각각 같은 자리에 있는 타일은 E예요.","E is the only tile with both round petals and both points in the correct places.","E的两个圆花瓣和两个尖角都在正确的位置。"),[76,449,647,540],
        [rect(547,462,637,531)],[])
    ],practice(tr("타일 네 모서리 중 왼쪽 위와 오른쪽 아래에는 둥근 잎이 들어가요. 나머지 모서리에는 모두 뾰족한 잎이 들어가요. 뾰족한 잎이 있는 모서리는 몇 개인가요?","The top-left and bottom-right corners of a tile need rounded petals. All other corners need pointed ones. How many corners need pointed petals?","一块瓷砖的左上角和右下角要放圆花瓣，其余各角放尖花瓣。要放尖花瓣的角有几个？"),2,tr("오른쪽 위와 왼쪽 아래 두 곳이에요.","There are two: top right and bottom left.","有右上角和左下角，共两个。"))),
    lesson(3,"number","shade-cells-by-checking-each-operation",tr("계산값이 20인 칸 찾기","Shade the cells with value 20","找出算得20的格子"),tr("각 칸의 계산을 한 뒤 결과가 20인 칸만 표시하세요.","Work out each calculation and mark only cells that give 20.","算出每格的结果，只标出等于20的格子。"),[
      step(tr("윗줄 세 칸은 모두 20이에요","All three cells in the upper row equal 20","上面一行的三格都等于20"),
        tr("4＋16＝20, 1＋19＝20, 28−8＝20이에요. 윗줄의 세 칸을 모두 칠해요.","All three calculations on the top row give 20, so shade every cell there.","4＋16、1＋19、28−8都等于20，所以上面一行全部涂色。"),[255,395,454,526],
        [rect(276,406,431,459)],["4 + 16 = 20","1 + 19 = 20","28 − 8 = 20"]),
      step(tr("아랫줄은 왼쪽 한 칸만 칠해요","Only the bottom-left cell is shaded","下面一行只涂左边一格"),
        tr("2×10은 20이지만 16−4는 12, 7×3은 21이에요. 윗줄 전체와 아래 왼쪽을 칠한 A예요.","2×10 is 20, but 16−4 is 12 and 7×3 is 21. The shaded pattern is A.","2×10等于20，16−4等于12，7×3等于21。对应选项A。"),[83,390,622,604],
        [rect(276,458,329,512),rect(86,550,174,594)],["2 × 10 = 20"])
    ],practice(tr("세 칸에 3×6, 20−2, 7＋12가 쓰여 있어요. 답이 18인 칸은 몇 개인가요?","Three cells show 3×6, 20−2 and 7＋12. How many give 18?","三格分别写着3×6、20−2和7＋12。算得18的有几格？"),2,tr("앞의 두 식이 18이고 7＋12는 19이므로 두 칸이에요.","The first two give 18. The last gives 19, so the answer is two.","前两个等于18，最后一个等于19，共两格。"))),
    lesson(4,"geometry","compare-unshaded-parts-in-equal-grids",tr("색칠하지 않은 칸을 세어 넓이 비교하기","Compare areas by counting unshaded parts","数未涂色部分来比较面积"),tr("다섯 도형의 전체 크기가 같아요. 하얀 부분이 가장 적은 것을 찾으세요.","All five squares are the same size. Look for the least white area.","五个正方形一样大。找白色面积最小的。"),[
      step(tr("하얀 반 칸 둘을 모으면 한 칸이에요","Two white halves make one square","两块白色半格拼成一格"),
        tr("A에는 온전한 하얀 칸 둘과 하얀 반 칸 둘이 있어요. 합치면 하얀 부분은 세 칸이에요.","A has two whole white cells and two white half-cells, making three white cells in all.","A有两整格白色和两个白色半格，合起来是三格。"),[100,790,202,878],
        [rect(123,801,185,864)],["2 + 1/2 + 1/2 = 3"]),
      step(tr("A의 하얀 부분이 가장 작아요","A has the smallest white area","A的白色面积最小"),
        tr("B, C, D, E의 하얀 부분은 각각 세 칸 반이에요. 하얀 부분이 세 칸인 A에 초록색이 가장 많이 남아요.","B, C, D and E each have three and a half white cells. A has only three, so it has the most green area.","B、C、D、E各有三格半白色。A只有三格，所以绿色面积最大。"),[87,790,636,877],
        [rect(88,798,186,868)],["3 < 3.5"])
    ],practice(tr("똑같이 16칸인 두 판이 있어요. 첫째 판에 흰 칸이 3칸, 둘째 판에 흰 칸이 4칸 반이에요. 첫째 판의 색칠한 넓이는 둘째보다 몇 칸만큼 큰가요?","Two boards each have 16 cells. The first has 3 white cells and the second 4.5. By how many cells is the shaded area greater on the first board?","两块板各有16格。第一块有3格白色，第二块有4.5格白色。第一块的涂色面积大几格？"),1.5,tr("전체가 같으므로 흰 부분의 차 4.5−3＝1.5칸만큼 더 많이 색칠했어요.","The total areas match, so the shaded difference is the white difference: 4.5−3＝1.5 cells.","总面积相同，涂色面积之差就是白色面积之差4.5−3＝1.5格。"))),
    lesson(5,"geometry","match-shapes-and-sizes-of-pieces",tr("모양과 크기가 같은 조각으로 맞추기","Match each piece by shape and size","按形状和大小匹配拼片"),tr("조각을 돌려도 모양이나 크기는 달라지지 않아요.","Turning a piece keeps its shape and size unchanged.","拼片旋转后，形状和大小不变。"),[
      step(tr("원 두 개는 같고 삼각형 세 개의 크기는 달라요","The circles match and the triangles have three sizes","两个圆一样，三个三角形大小各不相同"),
        tr("쓸 수 있는 것은 긴 직사각형 하나, 같은 원 둘, 작은 것부터 큰 것까지 모양이 다른 삼각형 셋이에요.","The pieces are one narrow rectangle, two equal circles, and three different triangles from small to large.","能用的拼片是一个长条长方形、两个同样的圆和三个大小各异的三角形。"),[293,339,427,440],
        [rect(318,347,413,426)],["1 + 2 + 3 = 6"]),
      step(tr("삼각형의 크기까지 모두 맞는 그림은 E예요","E matches every piece, including triangle size","E的每块拼片都吻合，包括三角形的大小"),
        tr("A에는 큰 삼각형이 둘, B에는 정사각형, C에는 작은 원, D에는 중간 삼각형이 둘 있어요. 주어진 조각이 모두 맞는 그림은 E예요.","A repeats the large triangle, B needs a square, C needs a smaller circle, and D repeats the middle triangle. Only E uses exactly the given pieces.","A用了两个大三角形，B需要正方形，C需要小圆，D用了两个中号三角形。只有E完全吻合。"),[87,472,646,751],
        [rect(404,650,566,733)],[])
    ],practice(tr("큰 삼각형 하나와 작은 삼각형 하나, 같은 원 두 개로 그림을 만들어요. 원 두 개와 큰 삼각형을 이미 썼다면 아직 쓰지 않은 삼각형은 몇 개인가요?","You have one large and one small triangle and two equal circles. Both circles and the large triangle are already placed. How many triangles are left?","有一个大三角形、一个小三角形和两个同样的圆。两个圆和大三角形都已放好，还剩几个三角形？"),1,tr("작은 삼각형 하나가 남았어요.","The one small triangle remains.","只剩一个小三角形。"))),
    lesson(6,"number","follow-a-step-of-three-until-the-next-number-is-absent",tr("3씩 커지는 수를 따라가기","Follow the numbers that increase by 3","沿着每次加3的数前进"),tr("1에서 시작해 3을 더한 뒤 그 수가 판에 있는지 차례로 확인하세요.","Start at 1. Keep adding 3 and checking for the result on the board.","从1开始，每次加3，并在方格中找这个数。"),[
      step(tr("1부터 3씩 더해 수를 따라가요","Starting at 1, add 3 each time","从1起每次加3"),
        tr("1에서 출발하면 4, 7, 10, 13, 16, 19의 차례로 갈 수 있어요.","Starting at 1, you can jump to 4, 7, 10, 13, 16 and 19 in that order.","从1出发，依次能跳到4、7、10、13、16、19。"),[266,443,451,627],
        [[[295,476],[295,514],[333,514],[370,514],[370,552],[370,592],[333,592]]],["1 → 4 → 7 → 10 → 13 → 16 → 19"]),
      step(tr("22가 없으므로 19에서 멈춰요","There is no 22, so stop at 19","没有22，因此停在19"),
        tr("19에서 한 번 더 뛰려면 22가 있어야 해요. 판에는 22가 없으므로 갈 수 있는 가장 큰 수는 19예요.","The next jump would have to land on 22. It is missing from the board, so 19 is the largest reachable number.","下一跳必须到22。方格中没有22，因此能到的最大数是19。"),[265,443,448,631],
        [rect(318,570,352,606)],["19 + 3 = 22"])
    ],practice(tr("판에 2, 6, 10, 14, 18, 26이 있어요. 2에서 시작해서 4만큼 큰 칸으로만 갈 수 있으면 마지막으로 밟는 수는 무엇인가요?","The board shows 2, 6, 10, 14, 18 and 26. Start at 2 and jump only to the number 4 greater. What is the last number you can reach?","方格中有2、6、10、14、18、26。从2出发，每次只能跳到大4的数。最后能到哪个数？"),18,tr("2, 6, 10, 14, 18까지 갈 수 있어요. 다음에 필요한 22가 없으므로 18이 마지막이에요.","The jumps go 2, 6, 10, 14, 18. The next number, 22, is missing, so stop at 18.","依次是2、6、10、14、18。下一步需要的22不在方格中，所以停在18。"))),
lesson(7,"geometry","exclude-the-four-faces-adjacent-to-the-duck",tr("오리 그림과 마주 보는 면 찾기","Find the face opposite the duck","找与小鸭贴纸相对的面"),tr("정육면체의 두 모습을 보며 오리와 맞닿는 면을 모두 찾아요.","Find all the faces that touch the duck across the two views.","观察两个视图，找出所有和小鸭面相邻的面。"),[
      step(tr("두 그림을 합치면 이웃한 면 네 개가 보여요","Two views reveal the four neighbouring faces","两个视图给出四个相邻面"),
        tr("오리 옆에는 개, 무당벌레, 쥐, 코끼리가 있어요. 이 네 면은 모두 오리와 모서리를 나눠요.","The dog, ladybird, mouse and elephant all share an edge with the duck’s face.","狗、瓢虫、老鼠、大象所在的面都与小鸭面共边。"),[246,527,512,632],
        [rect(261,537,368,623),rect(375,537,493,623)],[]),
      step(tr("남은 파리 그림이 마주 봐요","The fly is on the remaining opposite face","剩下的苍蝇贴纸在相对面"),
        tr("정육면체의 여섯 면 중 오리와 맞닿은 네 면을 빼면 파리 한 면만 남아요.","Of the six faces, exclude the duck and its four neighbours. The fly is the only remaining face.","六个面中去掉小鸭面及其四个邻面，只剩苍蝇面。"),[75,642,644,694],
        [rect(490,644,581,680)],["6 − 1 − 4 = 1"])
    ],practice(tr("주사위에서 2와 모서리를 나누는 면에 1, 3, 4, 6이 보여요. 2와 마주 보는 수는 무엇인가요?","On a die, the faces touching 2 are 1, 3, 4 and 6. What is opposite 2?","骰子上与2共边的面是1、3、4、6。2的相对面是几？"),5,tr("2와 그 이웃 네 면을 빼면 5가 남아요.","Remove 2 and its four neighbours. Only 5 remains.","去掉2及其四个邻面，只剩5。"))),
    lesson(8,"counting","bound-the-piece-count-by-the-smallest-total",tr("가장 짧은 조각부터 세어 최대 개수 정하기","Use the shortest pieces to bound the count","从最短拼条算起，确定最多能用几条"),tr("조각 여섯 개 중 가장 짧게 고르면 몇 칸이 되나요?","How long are the six shortest pieces altogether?","最短的六条拼条加起来有几格？"),[
      step(tr("조각을 여섯 개 쓰면 적어도 21칸이에요","Six pieces cover at least 21 cells","用六条至少占21格"),
        tr("길이가 1칸부터 7칸까지 달라요. 가장 짧은 여섯 개의 길이도 21칸이므로 17칸 줄에 여섯 개를 넣을 수 없어요.","Lengths run from 1 to 7. Even the six shortest total 21, so six pieces cannot fit in 17 cells.","拼条长度从1到7格。最短六条合计21格，因此17格内放不下六条。"),[123,461,615,577],
        [rect(137,466,564,523)],["1 + 2 + 3 + 4 + 5 + 6 = 21"]),
      step(tr("길이가 1, 2, 3, 4, 7인 다섯 조각이 맞아요","Five pieces of lengths 1, 2, 3, 4 and 7 fit","长度1、2、3、4、7的五条恰好铺满"),
        tr("이 다섯 조각의 길이는 합해서 17칸이에요. 실제로 다섯 조각을 쓸 수 있으므로 최대 다섯 개예요.","These five lengths sum to 17, so they do fit. The maximum is five pieces.","这五条长度之和等于17，确实能铺满，因此最多用五条。"),[123,522,615,639],
        [rect(233,548,482,571)],["1 + 2 + 3 + 4 + 7 = 17"])
    ],practice(tr("길이가 1, 2, 3, 4, 5칸인 막대가 하나씩 있어요. 10칸을 빈틈없이 채우려면 막대를 최대 몇 개 쓸 수 있나요?","You have one strip of each length 1, 2, 3, 4 and 5. At most how many strips can fill ten cells exactly?","有长度分别为1、2、3、4、5格的拼条各一根。恰好铺满10格，最多用几条？"),4,tr("다섯 개의 합은 15칸이라 못 쓰고, 1＋2＋3＋4＝10으로 네 개를 쓸 수 있어요.","Five total 15. Four fit because 1＋2＋3＋4＝10.","五条共15格，放不下。1＋2＋3＋4＝10，能用四条。"))),
    lesson(9,"geometry","force-three-colours-around-the-plate",tr("이웃하지 않는 색으로 접시 무늬 채우기","Colour the plate with different neighbouring colours","给盘子涂色，相邻区域用不同颜色"),tr("바깥 부분을 빨간색으로 정했어요. 다음 두 영역에는 어떤 두 색이 남나요?","The outside is red. Which two colours remain for the next two regions?","最外一圈是红色，接下来相邻两块还可以用哪两种颜色？"),[
      step(tr("빨간 바깥쪽에 닿는 두 부분은 파랑과 노랑이에요","The two regions touching the red rim are blue and yellow","接触红色外圈的两块分别涂蓝、黄"),
        tr("안쪽에서 바깥 테두리와 맞닿는 두 부분은 서로도 이웃해요. 따라서 하나는 파랑이고 다른 하나는 노랑이에요.","The two regions that touch the outer rim also touch each other. One must be blue and the other yellow.","靠红色外圈的两个区域也互相相邻，所以一个涂蓝，一个涂黄。"),[265,252,435,419],
        [line(350,288,350,299),line(350,382,350,389)],[]),
      step(tr("가운데 타원과 그 아래 띠도 빨간색이에요","The middle oval and the inner band below it are red","中央椭圆和下面一条内弧也涂红"),
        tr("안쪽도 이웃한 색을 피하며 채워요. 파랑과 노랑을 서로 바꿔도 바깥쪽, 가운데 타원, 안쪽 아래 띠가 빨강이에요. 모두 세 부분이에요.","Continue inward, avoiding each neighbouring colour. Swapping blue and yellow leaves the rim, central oval and lower inner band red. There are three.","向里继续涂色，避开相邻区域的颜色。蓝黄互换时，外圈、中央椭圆和内侧下弧仍为红色，共三块。"),[264,250,437,420],
        [line(351,272,351,279),line(351,324,351,331),line(350,364,350,373)],["1 + 1 + 1 = 3"])
    ],practice(tr("삼각형처럼 서로 모두 이웃하는 영역 세 개를 빨강, 파랑, 노랑으로 칠해요. 첫 영역이 빨강이고 두 번째가 파랑이면 노랑 영역은 몇 개인가요?","Three regions all touch each other. Colour them red, blue and yellow. If the first is red and the second blue, how many regions are yellow?","三个区域两两相邻，要用红蓝黄涂色。第一块红色、第二块蓝色，黄色区域有几块？"),1,tr("세 번째는 두 색을 모두 피해야 하므로 노랑 한 곳이에요.","The third region must avoid both used colours, so exactly one is yellow.","第三块必须避开红和蓝，因此只有一块黄色。"))),
    lesson(10,"geometry","keep-the-clockwise-order-of-pyramid-edges",tr("사각뿔의 위에서 본 모양 찾기","Find the top view of the pyramid","找出四棱锥的俯视图"),tr("뾰족한 꼭짓점은 위에서 보면 두 대각선이 만나는 가운데에 보여요.","From above, the tip appears at the centre where the diagonals cross.","从上面看，锥顶位于两条对角线交点。"),[
      step(tr("꼭짓점에서 밑면으로 이어지는 네 모서리를 봐요","Follow the four edges from the tip to the base","看从锥顶连到底面的四条棱"),
        tr("속이 빈 모서리부터 시계 방향으로 따라가면 속이 빈 선, 검은 선, 회색 선, 회색 선이에요.","Starting at the hollow edge and going clockwise, the edges are hollow, black, grey, grey.","从空心棱起顺时针观察，顺序是空心、黑、灰、灰。"),[220,215,468,402],
        [[[349,238],[388,381]],[[349,238],[243,381]],[[349,238],[307,332]],[[349,238],[452,332]]],[]),
      step(tr("가운데에서 뻗는 선의 순서가 같은 것은 C예요","C preserves the order of the spokes","C保持从中心出发的棱的顺序"),
        tr("위에서 보면 네 모서리가 가운데에서 정사각형 모서리로 뻗어요. 시계 방향의 순서까지 맞는 그림은 C예요.","From above, the four edges run from the centre to the corners of the square. Only C preserves their clockwise order.","俯视时四条棱从中心通往正方形四角。保持顺时针顺序的只有C。"),[74,493,636,689],
        [rect(456,508,584,598)],[])
    ],practice(tr("정사각형의 가운데 한 점에서 네 꼭짓점에 각각 선을 그었어요. 가운데에서 시작하는 선분은 몇 개인가요?","Draw a segment from the centre of a square to each corner. How many segments start at the centre?","从正方形中心分别向四个顶点画线段。从中心出发的线段有几条？"),4,tr("꼭짓점 네 개에 하나씩 이어서 네 개예요.","There is one segment for each of the four corners, so four.","四个顶点各连一条，共四条。"))),
    lesson(11,"geometry","subtract-the-leash-used-around-the-hut",tr("모서리를 도는 줄의 길이 구하기","Find the leash length left after rounding a corner","求绳子绕过小屋后还剩多长"),tr("줄이 벽을 가로지를 수 없어요. 간식에 가까운 오른쪽 두 모서리로 돌아봐요.","The leash cannot cross a wall. Follow the two right-hand corners toward the treats.","绳子不能穿墙。沿离点心较近的右边两个角绕行。"),[
      step(tr("오른쪽 아래 모서리까지 6 m를 써요","Reaching the bottom-right corner uses 6 m","绕到右下角用掉6米"),
        tr("줄을 묶은 곳에서 오른쪽 위까지 1 m이고, 오른쪽 벽 길이는 5 m예요. 오른쪽 아래까지 6 m를 써서 5 m가 남아요.","It is 1 m to the top-right corner and 5 m down the right side. The dog uses 6 m and has 5 m left.","固定点到右上角1米，右墙长5米。绕到右下角用6米，剩5米。"),[203,430,508,620],
        [[[381,449],[407,449],[407,585]]],["11 − 1 − 5 = 5"]),
      step(tr("오른쪽에서부터 간식 네 개에 닿아요","The four rightmost treats are within reach","右起四份点心够得到"),
        tr("오른쪽 아래부터 벽을 따라 5 m 안의 간식이 네 개예요. 왼쪽으로 돌면 6＋5＝11 m를 써서 첫 간식까지 갈 줄이 남지 않아요.","Four treats lie within 5 m along the bottom from the right corner. Going around the left uses all 11 m before the dog can reach any treat.","从右下角沿底边5米内有四份点心。从左边绕用完6＋5＝11米，到角上就没有余绳够点心。"),[206,430,477,639],
        [[[407,449],[407,585],[271,585]]],["6 + 5 = 11"])
    ],practice(tr("12 m 줄이 모서리에서 2 m 떨어진 곳에 묶여 있어요. 그 모서리를 지나 7 m 벽 끝까지 돌면 줄이 몇 m 남나요?","A 12 m leash starts 2 m from a corner. After rounding it and following a 7 m wall to the next corner, how many metres remain?","12米长的绳子系在距墙角2米处。绕过墙角再沿7米长的墙到下一角，还剩几米？"),3,tr("2 m와 7 m를 써서 12−2−7＝3 m가 남아요.","Subtract both travelled lengths: 12−2−7＝3 m.","减去已用的两段，12−2−7＝3米。"))),
    lesson(12,"number","count-posts-and-rails-by-intervals",tr("울타리의 가로 막대와 세로 막대 세기","Count the horizontal and vertical fence pieces","分别数栅栏横杆和竖杆"),tr("가로 한 칸의 양 끝에 세로줄이 있어요. 10칸이면 세로줄은 몇 개인가요?","There is a post at each end of one bay. How many posts are needed for ten bays?","每个空格的两端有柱子。十个空格一共要几根柱子？"),[
      step(tr("가로 두 줄에는 막대 20개가 들어가요","Two horizontal rows need 20 pieces","两排横杆共需要20根"),
        tr("그림에는 위와 가운데에 가로줄이 있어요. 10 m 울타리는 각 줄에 1 m 막대가 10개씩 들어가요.","The pictured fence has two horizontal rows. A 10 m fence needs ten 1 m pieces in each row.","图中有上下两排横杆。10米长的栅栏每排用10根1米杆。"),[216,273,470,416],
        [line(249,295,452,295),line(249,344,452,344)],["10 × 2 = 20"]),
      step(tr("세로에는 11줄에 막대 22개가 들어가요","Eleven posts need 22 vertical pieces","十一根柱子需要22根竖杆"),
        tr("10칸의 양 끝을 모두 세면 세로줄은 11개예요. 각 줄은 막대 두 개로 이으므로 가로와 합해 42개예요.","Ten bays have eleven posts, including both ends. Each post uses two pieces, so the total with the horizontal pieces is 42.","十格加上两端，共十一根柱子。每根用两段，因此连同横杆共42根。"),[216,273,470,416],
        [line(250,295,250,386),line(300,295,300,386),line(351,295,351,386),line(401,295,401,386),line(451,295,451,386)],["(10 + 1) × 2 = 22","20 + 22 = 42"])
    ],practice(tr("같은 모양으로 6칸 울타리를 만들어요. 칸마다 가로 막대 두 개, 세로줄 하나마다 막대 두 개가 필요해요. 전체 막대는 몇 개인가요?","Make the same style of fence with six bays. Each bay uses two horizontal pieces and each post two vertical pieces. How many pieces are needed?","用相同方式做6格栅栏。每格用两根横杆，每根柱子用两根竖杆。共需要几根？"),26,tr("가로에 6×2＝12개, 세로에 7×2＝14개를 써서 26개예요.","Use 6×2＝12 horizontal and 7×2＝14 vertical pieces, for 26 in all.","横杆6×2＝12根，竖杆7×2＝14根，共26根。"))),
lesson(13,"number","add-two-distances-toward-each-other",tr("서로 다가가는 거리를 더해 만나는 곳 찾기","Add the two distances to find where they meet","把相向走过的步数相加，找到相遇位置"),tr("캥거루와 토끼가 한 번씩 움직이면 사이의 계단이 몇 칸 줄어들까요?","How many steps does the gap shrink when both animals move once?","袋鼠和兔子各走一次，它们之间缩短几级台阶？"),[
      step(tr("한 번에 둘 사이가 10칸씩 줄어요","The gap shrinks by 10 steps per move","每轮相距缩短10级"),
        tr("캥거루가 7칸 올라가고 토끼가 3칸 내려오면 둘 사이가 10칸 줄어요. 처음 100칸이므로 열 번 움직이면 만나요.","The kangaroo climbs 7 and the rabbit comes down 3, closing the gap by 10. They start 100 steps apart, so they meet after ten moves.","袋鼠上7级，兔子下3级，相距缩短10级。原来相距100级，走10轮相遇。"),[108,345,579,605],
        [rect(131,489,331,594),rect(408,369,551,477)],["7 + 3 = 10","100 ÷ 10 = 10"]),
      step(tr("캥거루는 70번째 계단까지 올라와요","The kangaroo reaches step 70","袋鼠到达第70级"),
        tr("캥거루가 7칸씩 열 번 올라가 70번째 계단에 이르러요. 토끼도 100에서 30칸 내려오면 같은 곳이에요.","Ten moves of 7 take the kangaroo to step 70. The rabbit comes down 30 from step 100 and reaches the same step.","袋鼠每轮上7级，十轮到第70级。兔子从100级下30级，也到第70级。"),[80,638,601,702],
        [rect(397,645,466,690)],["7 × 10 = 70","100 − 3 × 10 = 70"])
    ],practice(tr("36칸 떨어진 두 사람이 서로 다가와요. 한 번에 각각 5칸과 4칸씩 가면, 5칸씩 가는 사람이 몇 칸을 지나 만날까요?","Two people are 36 spaces apart. They move toward each other by 5 and 4 spaces per move. How far does the one moving 5 spaces travel before they meet?","两人相距36格，相向而行，每轮分别走5格和4格。每轮走5格的人走多少格后相遇？"),20,tr("한 번에 거리가 9칸 줄어 네 번 뒤 만나요. 한 사람은 5×4＝20칸을 갔어요.","The gap shrinks by 9, so they meet after four moves. The first person travels 5×4＝20 spaces.","每轮缩短9格，4轮相遇。第一个人共走5×4＝20格。"))),
    lesson(14,"number","undo-the-same-subtraction-in-three-numbers",tr("세 수에서 뺀 같은 수 찾기","Find the number subtracted from all three","找出三个数都减去的数"),tr("원래 합 50과 세 결과의 합을 비교해요.","Compare the original total of 50 with the total of the three results.","比较原来的总和50和三个结果的总和。"),[
      step(tr("합은 50에서 44로 줄었어요","The total fell from 50 to 44","总和从50减到44"),
        tr("결과를 더하면 24＋13＋7＝44예요. 같은 수를 세 번 빼서 합이 모두 6만큼 줄었어요.","The results add to 44. Subtracting the same number three times reduced the total by 6.","三个结果的和是44。同一个数减三次，总共少了6。"),[72,442,651,545],
        [line(86,498,603,498)],["24 + 13 + 7 = 44","50 − 44 = 6"]),
      step(tr("각 결과에 2를 더하면 원래 수가 돼요","Add 2 to each result to recover the numbers","每个结果加2，得到原来的数"),
        tr("6÷3＝2이므로 뺀 수는 2예요. 원래 수는 26, 15, 9였어요. 보기에 9가 있어요.","The number subtracted is 6÷3＝2. The originals are 26, 15 and 9. The listed original is 9.","减去的数是6÷3＝2。原来的三个数是26、15、9，选项中有9。"),[79,560,587,616],
        [rect(79,568,130,606)],["6 ÷ 3 = 2","7 + 2 = 9"])
    ],practice(tr("세 수의 합은 36이에요. 세 수에서 같은 수를 하나씩 뺐더니 4, 8, 12가 됐어요. 원래 가장 작은 수는 얼마였나요?","Three numbers add to 36. Subtracting the same number from each gives 4, 8 and 12. What was the smallest original number?","三个数的和是36。每个数减去同一个数，得到4、8、12。原来最小的数是多少？"),8,tr("합이 36에서 24로 줄었어요. 한 수에서 12÷3＝4를 뺐으므로 가장 작은 수는 4＋4＝8이에요.","The total fell from 36 to 24. Each number lost 12÷3＝4, so the smallest was 4＋4＝8.","总和从36减到24。每个数减了12÷3＝4，因此最小的原数是4＋4＝8。"))),
    lesson(15,"geometry","follow-the-matching-edges-around-the-crown",tr("같은 수가 만나는 변을 따라 왕관 완성하기","Complete the crown by following matching edges","沿数字相同的共边拼好皇冠"),tr("조각을 돌려도 다섯 삼각형의 숫자 순서는 유지돼요. 안쪽 경계를 따라 이웃 조각이 만나는 변을 살펴요.","Turning a tile keeps its five numbers in order. Look around the inner opening at edges where adjacent tiles meet.","转动拼片不会改变五个数字的排列。沿内圈观察相邻拼片的共边。"),[
      step(tr("맞닿는 변의 수는 5, 2, 4, 1, 3 순서예요","The shared-edge numbers follow 5, 2, 4, 1, 3","共边数字按5、2、4、1、3排列"),
        tr("조각 하나에서 들어오는 변과 나가는 변 사이에 안쪽 변 하나를 건너요. 붙인 네 조각을 오른쪽부터 따라가며 맞닿는 수 5, 2, 4, 1, 3을 확인해요.","On each tile, the entrance and exit edges have one inner edge between them. Follow the four placed tiles from the right to see 5, 2, 4, 1, 3 on the joins.","每块拼片的入口边与出口边之间隔一条内边。从右往左沿已经摆好的四块观察，共边数字依次为5、2、4、1、3。"),[245,276,468,481],
        [[[430,375],[423,397],[405,415],[376,432],[350,434],[318,425],[300,412]]],["5 → 2 → 4 → 1 → 3"]),
      step(tr("왼쪽의 빈 조각에서도 숫자 순서가 반복돼요","The same sequence repeats on the blank tiles","空白拼片继续重复同一数字顺序"),
        tr("끊긴 곳의 3에서 계속 가면 5, 2, 4예요. 마지막 4가 적히는 변 바로 옆 삼각형이 X예요.","Continue past the last 3 to 5, 2, then 4. X is the triangle at that last join.","从最后给出的3继续走，接下来是5、2、4。X就在最后一条共边旁的三角形里。"),[246,272,457,476],
        [[[301,417],[278,386],[289,354],[315,322]],rect(313,294,337,319)],["3 → 5 → 2 → 4"])
    ],practice(tr("조각이 만나는 변에서 2, 4, 1, 3, 5가 순서대로 반복돼요. 첫 번째가 2라면 여덟 번째 변의 수는 무엇인가요?","The edge numbers repeat in the order 2, 4, 1, 3, 5. If the first is 2, what is the eighth number?","共边数字按2、4、1、3、5的顺序重复。第一个是2，第八个数字是多少？"),1,tr("다섯 개가 지나면 처음으로 돌아가요. 여덟 번째는 반복의 세 번째인 1이에요.","After five numbers the pattern restarts. The eighth number is third in the pattern, so it is 1.","每五个数字重复一次。第八个是这一组的第三个，即1。"))),
    lesson(16,"geometry","test-square-sticks-by-the-total-length",tr("막대의 전체 길이로 정사각형 만들기","Use total stick length to make a square","根据木棒总长度拼正方形"),tr("정사각형 네 변의 길이는 같아요. 막대 전체의 길이를 4로 나눠 봐요.","A square has four equal sides. Check the total length by dividing it by four.","正方形四条边一样长。把木棒总长度除以4检查一下。"),[
      step(tr("전체 길이는 4의 배수여야 해요","The total length must be divisible by 4","总长度必须是4的倍数"),
        tr("각 변은 1 cm와 3 cm 막대로 이어 만들므로 길이가 정수예요. 전체 길이를 보면 12 cm인 B만 4로 나누어떨어져요.","Each side has a whole-number length because the sticks are 1 cm or 3 cm. Only the total of 12 cm in B is divisible by 4.","每条边由1厘米或3厘米的棒组成，长度是整数。只有B的总长12厘米能被4整除。"),[66,502,642,721],
        [rect(71,551,264,593)],["11, 12, 6, 10, 18"]),
      step(tr("3 cm인 변을 네 개 만들 수 있어요","The sticks can make four 3 cm sides","这些木棒能拼出四条3厘米的边"),
        tr("긴 막대 세 개는 변 하나씩 맡아요. 짧은 막대 세 개를 이으면 마지막 변이 돼요.","Use one long stick for each of three sides. Join the three short sticks to make the last side.","三根长棒分别作三条边。三根短棒接起来作第四条边。"),[66,494,648,721],
        [rect(71,551,264,593)],["3 + 3 + 3 + (1 + 1 + 1) = 12"])
    ],practice(tr("2 cm 막대 세 개와 1 cm 막대 두 개로 정사각형의 네 변을 만들어요. 한 변은 몇 cm인가요?","Make a square with three 2 cm sticks and two 1 cm sticks. What is its side length in centimetres?","用三根2厘米和两根1厘米的棒拼一个正方形。每条边长几厘米？"),2,tr("2＋2＋2＋1＋1＝8 cm이고 8÷4＝2 cm예요. 짧은 두 막대를 이어 네 번째 변을 만들어요.","The total is 8 cm, so each side is 2 cm. The two short sticks make the fourth side.","总长8厘米，每条边长2厘米。把两根短棒接起来便成第四条边。"))),
    lesson(17,"geometry","track-a-die-after-a-full-turn-and-one-roll",tr("주사위를 다섯 번 굴린 뒤 보이는 눈 찾기","Find the visible faces after five die rolls","找出骰子滚五次后看到的点数"),tr("같은 방향으로 네 번 굴리면 처음과 같은 모양이 돼요.","Four rolls in one direction return the die to its starting orientation.","沿同一方向滚四次，骰子回到原来的样子。"),[
      step(tr("앞면은 그대로이고 네 번 굴리면 위아래도 돌아와요","The front stays fixed and four rolls reset the other faces","前面不动，四次后其余面回到原位"),
        tr("오른쪽으로만 굴리면 앞면의 2는 그대로예요. 처음 보이는 오른쪽이 3이므로 반대쪽 왼쪽은 4예요.","Rolling only to the right keeps the front face at 2. The original right face is 3, so the opposite left face is 4.","一直向右滚，前面的2不变。起初右面是3，因此相对的左面是4。"),[130,315,532,444],
        [rect(175,353,253,438),line(254,428,432,428)],["7 − 3 = 4"]),
      step(tr("다섯 번째에 왼쪽 4가 위로, 위쪽 1이 오른쪽으로 가요","The fifth roll puts 4 on top and 1 on the right","第五次使左面的4到了上面，原来的1到了右面"),
        tr("네 번 뒤에는 처음과 같아요. 한 번 더 오른쪽으로 굴리면 위 4, 앞 2, 오른쪽 1이므로 합은 7이에요.","Four rolls reset the cube. One more rightward roll shows 4 on top, 2 in front and 1 on the right. Their total is 7.","四次后回到原样。再向右滚一次，上面为4，前面为2，右面为1，总和为7。"),[172,313,538,449],
        [rect(425,353,507,435)],["4 + 2 + 1 = 7"])
    ],practice(tr("처음 윗면이 1, 아랫면이 6인 주사위를 오른쪽으로 여섯 번 굴려요. 마지막 윗면의 수는 무엇인가요?","A die starts with 1 on top and 6 on the bottom. Roll it right six times. What is on top at the end?","骰子起初上面是1、下面是6，向右滚六次后，上面是几？"),6,tr("처음 네 번을 굴리면 원래 모양으로 돌아와요. 두 번 더 굴리면 처음 아랫면인 6이 위로 와요.","The first four rolls reset the die. Two more rolls bring the original bottom, 6, to the top.","滚四次复原，再滚两次，原来的底面6到了上面。"))),
    lesson(18,"counting","use-the-remaining-toppings-after-three-vanilla-orders",tr("바닐라부터 토핑을 배정하고 남은 경우 찾기","Assign toppings to vanilla and work with what remains","先为香草味分配配料，再看余下的搭配"),tr("바닐라가 세 개이고 같은 맛에는 같은 토핑을 두 번 쓸 수 없어요.","The three vanilla scoops must have three different toppings.","三份香草味必须用三种不同的配料。"),[
      step(tr("바닐라에 토핑 세 종류를 하나씩 써요","Vanilla uses one of each topping","香草味三种配料各用一次"),
        tr("바닐라 세 개에 체리, 웨이퍼, 초콜릿 조각을 하나씩 얹어요. 남는 것은 체리 두 개와 웨이퍼 하나예요.","Use one cherry, one wafer and one chocolate chip on the three vanilla scoops. Two cherries and one wafer remain.","三份香草味各配一颗樱桃、一片威化和一块巧克力。剩下两颗樱桃和一片威化。"),[190,315,526,423],
        [rect(214,333,309,405),rect(402,334,505,395)],["3 − 1 = 2","2 − 1 = 1"]),
      step(tr("웨이퍼는 초콜릿 맛에 써야 해요","The remaining wafer must go on chocolate","剩下的一片威化必须配巧克力味"),
        tr("초콜릿 맛 두 개는 토핑이 달라야 하므로 체리와 웨이퍼를 하나씩 써요. 레몬 맛에는 체리만 남아 웨이퍼를 얹을 수 없어요.","The two chocolate scoops need different toppings, so use one cherry and the wafer. Only a cherry remains for lemon; lemon with a wafer is impossible.","两份巧克力味的配料必须不同，只能一颗樱桃、一片威化。柠檬味只剩樱桃，不能配威化。"),[76,580,650,788],
        [rect(76,667,319,705)],[])
    ],practice(tr("바닐라 3개와 딸기 1개가 있어요. 토핑은 체리 2개, 웨이퍼 1개, 초콜릿 조각 1개예요. 바닐라에 토핑을 모두 다르게 얹으면 딸기에 남는 토핑은 몇 개인가요?","There are three vanilla scoops and one strawberry scoop, with two cherries, one wafer and one chip. Give the vanilla scoops different toppings. How many toppings remain for strawberry?","三份香草味和一份草莓味的配料共有两颗樱桃、一片威化和一块巧克力。香草味各用不同配料。草莓味还剩几份配料？"),1,tr("바닐라가 각 종류를 하나씩 써서 체리 하나만 남아요.","Vanilla uses one of each type, leaving a single cherry.","香草味每种各用一个，只剩一颗樱桃。"))),
lesson(19,"counting","compare-answers-by-name-position",tr("같은 자리에 있는 이름을 하나씩 대조하기","Compare matching names in the same position","逐个核对相同位置的名字"),tr("각 질문에서 이름과 자리가 맞는 것이 딱 하나예요. 첫 이름을 모하메드라고 두면 어떻게 될까요?","Exactly one name in each guess is right and in the right position. What happens if the first name is Mohammed?","每个猜测中，只有一个名字和位置都对。如果第一个名字是穆罕默德，会怎样？"),[
      step(tr("첫 이름이 모하메드라면 셋째 질문이 맞지 않아요","A first name of Mohammed breaks the third clue","第一个名字若是穆罕默德，第三条线索不成立"),
        tr("모하메드가 맞으면 첫째와 둘째 질문의 나머지 이름은 모두 틀려요. 그러면 셋째 질문에서 맞는 자리가 하나도 없어요.","If Mohammed is right, the other names in guesses 1 and 2 are wrong. Then none of the three names in guess 3 is right.","若穆罕默德正确，前两句猜测的其余名字都错。这样第三句便没有一个位置正确。"),[72,425,642,576],
        [line(89,487,447,487),line(89,515,460,515),line(89,543,471,543)],[]),
      step(tr("첫 이름은 칼레드이고 나머지는 아마드와 이브라힘이에요","The names are Khaled, Ahmad and Ibrahim","名字依次是哈立德、艾哈迈德、易卜拉欣"),
        tr("셋째 질문에서 칼레드가 맞으면 뒤의 두 이름은 틀려요. 첫째 질문은 아마드만, 둘째 질문은 이브라힘만 맞아야 해요.","Khaled is right in the third guess, so its other two names are wrong. In the first guess only Ahmad can match, and in the second only Ibrahim can match.","第三句只有哈立德正确，其余两个名字错了。第一句只能是艾哈迈德正确，第二句只能是易卜拉欣正确。"),[73,648,640,728],
        [rect(74,656,283,695)],[])
    ],practice(tr("세 자리 수를 맞히는 중이에요. 123, 145, 643을 불렀더니 매번 숫자와 자리가 딱 하나만 맞았어요. 623, 625, 645 중 어느 것이 답인가요?","Guess the three-digit number. Each guess, 123, 145 and 643, has exactly one digit in the right position. Which of 623, 625 and 645 works?","猜一个三位数。123、145、643每次都恰有一个数字及位置正确。623、625、645中哪个符合？"),625,tr("625는 123의 2, 145의 5, 643의 6과 자리까지 맞아요. 매번 하나씩이에요.","625 matches the 2 in 123, the 5 in 145 and the 6 in 643, exactly one in each.","625分别与123的2、145的5、643的6在同一位置。每次恰好一个。"))),
    lesson(20,"number","subtract-two-covered-groups-from-the-total",tr("전체 합에서 두 묶음을 빼고 남은 수 찾기","Subtract the two groups from the total","从总和中减去两组，找出剩下的数"),tr("원 안의 수까지 포함해 1부터 8까지를 먼저 모두 더해요.","First add all the numbers from 1 to 8, including the one under the circle.","先把1到8全加起来，也包括圆盖住的那个数。"),[
      step(tr("1부터 8까지의 합은 36이에요","The numbers 1 through 8 total 36","1到8的总和是36"),
        tr("1과 8, 2와 7처럼 양쪽 끝의 수를 짝지으면 네 쌍이 모두 9가 돼요.","Pair the ends: 1 with 8, 2 with 7 and so on. Each of the four pairs totals 9.","把两端的数配对，如1与8、2与7，四对的和都是9。"),[225,290,478,420],
        [rect(244,294,465,411)],["4 × 9 = 36"]),
      step(tr("36에서 10과 20을 빼면 6이에요","Subtract 10 and 20 from 36 to get 6","36减去10和20，剩下6"),
        tr("삼각형 아래 수들의 합은 10, 정사각형 아래는 20이에요. 원 아래의 수만 남기면 6이에요.","The triangles cover numbers adding to 10 and the squares cover numbers adding to 20. The circle covers what remains: 6.","三角形盖住的数之和是10，正方形盖住的数之和是20，圆盖住的数是剩下的6。"),[232,293,479,420],
        [rect(295,374,332,407)],["36 − 10 − 20 = 6"])
    ],practice(tr("1부터 9까지를 세 묶음으로 나눴어요. 두 묶음의 합이 15와 22이고, 마지막 묶음에는 수가 하나만 있어요. 그 수는 무엇인가요?","The numbers 1 to 9 are split into three groups. Two groups total 15 and 22, and the last group has one number. What is it?","把1到9分成三组，两组的和分别是15和22，最后一组只有一个数。这个数是几？"),8,tr("1부터 9까지 더하면 45예요. 45−15−22＝8이에요.","The numbers 1 to 9 sum to 45, leaving 45−15−22＝8.","1到9的和是45，减去15和22还剩8。"))),
    lesson(21,"counting","count-orders-of-three-different-colours",tr("머리·날개·꼬리에 다른 색 쓰는 경우 세기","Count ways to assign three different colours","数三种颜色分别涂在头、翅膀和尾巴上的方法"),tr("머리의 색을 먼저 고르고 날개와 꼬리의 색을 차례로 정해요.","Pick the head colour first, then the wings and tail.","先选头的颜色，再选翅膀和尾巴的颜色。"),[
      step(tr("머리 3가지, 날개 2가지, 꼬리 1가지예요","Three head choices, two wing choices, one tail choice","头有3种、翅膀有2种、尾巴有1种"),
        tr("머리 색을 고르면 두 색이 남아요. 날개에 그중 하나를 쓰면 꼬리는 마지막 색으로 정해져요.","After choosing the head colour, two colours are left. Choosing one for the wings fixes the tail colour.","选完头的颜色还剩两种。给翅膀选一种后，尾巴就用剩下的颜色。"),[303,350,420,447],
        [rect(364,362,398,433)],["3 × 2 × 1 = 6"]),
      step(tr("이미 칠한 한 가지를 빼면 다섯 가지예요","Remove the one already coloured to leave five","去掉已经涂好的一种，剩五种"),
        tr("전부 여섯 가지 중, 머리 빨강·날개 초록·꼬리 파랑 한 가지는 이미 했어요. 새로운 그림을 다섯 장 더 칠할 수 있어요.","There are six arrangements. The one with a red head, green wings and a blue tail is already done, so five more are possible.","共有六种。红头、绿翅膀、蓝尾巴的那一种已经涂过，还能再涂五张。"),[81,580,601,641],
        [rect(394,587,454,631)],["6 − 1 = 5"])
    ],practice(tr("네 가지 색 중 서로 다른 두 색을 골라 머리와 꼬리에 하나씩 칠해요. 머리와 꼬리의 색을 바꾸면 다른 그림으로 셀 때, 모두 몇 가지인가요?","Choose two different colours from four and use them on the head and tail. Swapping the colours counts as a different picture. How many pictures are possible?","从四种颜色中选两种不同的，分别涂头和尾巴。交换颜色算不同的图，有几种？"),12,tr("머리 색 네 가지마다 꼬리 색이 세 가지씩 있어요. 4×3＝12가지예요.","Each of the four head colours allows three tail colours. There are 4×3＝12 pictures.","头有四种颜色可选，每种对应三种尾巴颜色，共4×3＝12种。"))),
    lesson(22,"number","bound-the-team-count-between-two-totals",tr("팀마다 최소·최대 인원으로 팀 수 좁히기","Use the smallest and largest teams to bound the count","用每队的最少与最多人数确定队数"),tr("7팀이라면 가장 많이 모여도 몇 명인지, 9팀이라면 적어도 몇 명인지 확인해요.","Check the most people seven teams can have and the fewest nine teams can have.","算七队最多有几人、九队最少有几人。"),[
      step(tr("7팀은 너무 적고 9팀은 너무 많아요","Seven teams are too few and nine are too many","七队太少，九队太多"),
        tr("7팀을 모두 6명씩 채워도 42명이에요. 9팀을 모두 5명으로만 채워도 45명이에요. 43명이라면 8팀이어야 해요.","Seven teams of six reach only 42. Nine teams of five already need 45. With 43 people, there must be eight teams.","七队都6人也只有42人。九队都5人也要45人。有43人就必须是八队。"),[77,315,650,400],
        [line(86,358,621,358)],["7 × 6 = 42","9 × 5 = 45"]),
      step(tr("8팀으로 실제로 43명을 모을 수 있어요","Eight teams can make exactly 43","八队确实可以组成43人"),
        tr("8팀을 처음에 5명씩 채우면 40명이에요. 그중 세 팀에 한 명씩 더 넣으면 43명이 돼요.","Start with eight teams of five, for 40 people. Add one to each of three teams to make 43.","先让八队各有5人，共40人。再给其中三队各加一人，正好43人。"),[78,429,593,488],
        [rect(395,432,459,476)],["8 × 5 + 3 = 43"])
    ],practice(tr("한 팀은 4명 또는 5명이에요. 전체가 23명이라면 팀은 몇 개인가요?","Each team has four or five members. How many teams make a total of 23 people?","每队有4人或5人，一共23人。有几个队？"),5,tr("4팀에는 최대 20명, 6팀에는 최소 24명이에요. 5팀에서 4명씩 채우고 세 팀에 한 명씩 추가하면 23명이에요.","Four teams hold at most 20 and six teams need at least 24. Five teams of four with three extra people make 23.","四队最多20人，六队最少24人。五队先各放4人，再给三队各加1人，正好23人。"))),
    lesson(23,"geometry","split-a-key-into-connected-groups-of-five",tr("열쇠를 다섯 칸씩 서로 다른 모양으로 나누기","Split the key into different groups of five squares","把钥匙分成三个形状不同的五格图形"),tr("B의 손잡이에서 머리까지 이어지는 가느다란 곳을 보세요. 맨 아래 칸부터 이어서 다섯 칸을 잡아요.","Look at the narrow connection between B’s handle and head. Start a connected five-square piece from the very bottom.","观察B的柄和头部之间狭窄的连接。从最底部开始取连在一起的五格。"),[
      step(tr("B의 아래쪽 다섯 칸은 한 조각이 돼요","B’s bottom five squares must stay together","B底部的五格必须在同一块中"),
        tr("아래쪽에서 시작한 조각이 머리까지 닿으려면 몸통의 세로 칸 다섯 개를 써야 해요. 그러면 옆으로 튀어나온 칸이 혼자 남아요. 따라서 아래쪽 다섯 칸을 함께 잘라야 해요.","Connecting the bottom to the head would already use five stem squares and strand the side square. So the five bottom squares must form a piece together.","从底部连到头部已经要用五个竖格，会把凸出的一格单独留下。因此底部五格必须剪在同一块。"),[198,399,315,529],
        [rect(249,455,283,513),line(263,457,282,457)],["5"]),
      step(tr("위쪽의 두 끝은 서로 다른 조각에 들어가요","The two tips above must go in different pieces","上方两端要分在不同的块中"),
        tr("남은 열 칸에는 가운데 구멍을 두른 여덟 칸과 양쪽 끝 두 칸이 있어요. 두 끝을 잇는 데 최소 일곱 칸이 필요해 다섯 칸짜리 하나에는 못 들어가요.","Ten remain: eight around the hole and two tips. Connecting those tips takes at least seven squares, so they belong to different five-square pieces.","剩下十格：绕洞八格，加两个端头。连接两端至少需要七格，所以两端不能在同一个五格块里。"),[198,400,315,531],
        [rect(237,416,253,430),rect(292,442,308,458)],["8 + 2 = 10"]),
      step(tr("두 위쪽 조각은 돌려서 겹쳐져요","The two upper pieces match after a half-turn","上方两块转半圈后重合"),
        tr("각 조각은 끝 한 칸과 고리의 연속된 네 칸을 가져요. 고리를 반 바퀴 돌리면 두 끝과 그 네 칸씩이 서로 맞바뀌어요. 어느 쪽에서 잘라도 두 모양이 같아요.","Each piece contains one tip and four consecutive squares of the ring. A half-turn swaps the tips and their four-square runs. The two shapes always match.","每块各含一个端头和环上连续四格。转半圈会把两端和它们各自的四格互换。因此无论怎样剪，上方两块都同形。"),[198,404,315,526],
        [[[238,416],[293,416],[293,430],[266,430],[266,444],[252,444],[252,430],[238,430],[238,416]],[[307,457],[252,457],[252,444],[279,444],[279,430],[293,430],[293,444],[307,444],[307,457]]],["1 + 4 = 5"])
    ],practice(tr("가운데 한 칸이 빈 3×3 정사각형을 변으로 이어진 네 칸짜리 조각 두 개로 나눠요. 두 조각의 순서는 구분하지 않을 때, 나누는 방법은 몇 가지인가요?","A 3 by 3 square has its centre missing. Cut the ring into two pieces of four edge-connected squares each. How many partitions are possible if the two pieces are unordered?","3×3正方形的中心一格空着。把外圈分成两块，每块四格且各格通过边相连。两块不分先后，有几种分法？"),4,tr("한 곳을 자르면 맞은편 네 칸 뒤에서 자르는 곳이 정해져요. 고리에는 자를 수 있는 경계가 여덟 곳 있고, 경계 두 곳씩 짝을 이루므로 8÷2＝4가지예요.","Once one cut is chosen, the other must be four squares farther around the ring. There are eight boundaries in opposite pairs, so 8÷2＝4 partitions.","选定一条切线后，第二条只能在沿环数四格的对面。八条格边两两配对，所以有8÷2＝4种分法。"))),
    lesson(24,"number","assign-digits-by-place-value-and-repeated-letters",tr("자리값과 반복된 글자로 가장 큰 값 만들기","Use place value and repeated letters to maximize the result","利用位值和重复字母求最大结果"),tr("더하는 쪽과 빼는 쪽을 나눠요. A와 O가 각각 몇 번 나오고 어느 자리에 있는지 세어 보세요.","Separate what is added from what is subtracted. Count the place values occupied by A and O.","分开看加上的数和减去的数。数出A和O分别占哪些数位。"),[
      step(tr("A와 O는 각각 십의 자리와 일의 자리에 걸쳐 있어요","A and O each count as ten plus one","A和O各占一个十位和一个个位"),
        tr("더하는 두 수를 자리값에 따라 풀어 쓰면 K의 100배, A의 11배, G의 10배, N을 더해요. 빼는 수는 R의 100배와 O의 11배를 더한 값이에요.","In the added numbers, K counts for 100, A for 11, G for 10 and N for 1. In the subtracted number R counts for 100 and O for 11.","加数中K占100份，A占11份，G占10份，N占1份。减数中R占100份，O占11份。"),[153,399,548,469],
        [rect(207,405,246,453),rect(343,406,426,454),rect(490,407,529,454)],["100K + 11A + 10G + N","100R + 11O"]),
      step(tr("늘어나는 곳에 큰 숫자, 줄어드는 곳에 작은 숫자를 둬요","Give the largest digits to the strongest gains","增加量越大的位置放越大的数字"),
        tr("더하는 쪽부터 9, 8, 7, 6을 차례로 써요. 빼는 쪽에서는 백의 자리에 1, 두 자리에 걸친 O에 2를 써요. 이렇게 하면 986−122＋78＝942예요.","Use 9, 8, 7 and 6 on the added side, in descending order of impact. In the subtracted number use 1 for R and 2 for O. The result is 986−122＋78＝942.","加的部分按影响从大到小放9、8、7、6。减的部分百位R放1，重复的O放2。结果是986−122＋78＝942。"),[74,549,589,619],
        [rect(397,563,463,605)],["986 − 122 + 78 = 942"]),
      step(tr("숫자를 바꿔 놓으면 더 커질 수 없어요","Swapping digits cannot improve this arrangement","交换数字不能使结果更大"),
        tr("예를 들어 A에 7, G에 8을 쓰면 더하는 합이 1 작아요. A는 11번, G는 10번의 값이므로 더 큰 8을 A에 놓는 쪽이 유리해요. 다른 자리도 같은 방법으로 비교해요.","For example, A＝7 and G＝8 makes the sum one lower. A counts for 11 and G for 10, so giving 8 to A helps more. The same comparison applies to the other places.","例如A放7、G放8时，加出来会少1。A占11份，G占10份，所以较大的8放A更好。其他位置同样比较。"),[159,399,549,464],
        [rect(207,405,246,453),rect(446,407,486,453),rect(490,407,530,453)],["11 × 8 + 10 × 7 = 158","11 × 7 + 10 × 8 = 157"])
    ],practice(tr("AB−CD＋B에서 네 글자를 1부터 6까지의 서로 다른 숫자로 바꿔요. AB, CD는 각각 두 자리 수예요. 가장 큰 값은 얼마인가요?","In AB−CD＋B, use different digits from 1 to 6 for the four letters. AB and CD are two-digit numbers. What is the greatest result?","在AB−CD＋B中，用1到6中互不相同的数字代替四个字母。AB、CD都是两位数。最大结果是多少？"),58,tr("더하는 쪽에서 A는 10번, B는 두 번만큼 작용해 6과 5를 써요. 빼는 수를 가장 작은 12로 만들면 65−12＋5＝58이에요.","A adds ten times and B adds twice, so use 6 and 5. The smallest remaining two-digit subtraction is 12, giving 65−12＋5＝58.","A增加10份，B增加2份，分别用6和5。减去的数尽量小，取12，得65−12＋5＝58。")))
  ];
});
