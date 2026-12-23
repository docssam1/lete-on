(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2020Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Three pairs share a source page, each with a separate question crop.
  const pageEnds = [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
  const answers = "EEDBECABCEAEABCCEDBABEBCDDBAEB";
  const questionFrames = [
    [42,159,676,545], [42,159,676,850], [42,159,676,615], [42,159,676,448],
    [42,477,676,931], [42,159,676,505], [42,558,676,865], [42,159,676,681],
    [42,159,676,466], [42,159,676,819], [42,159,676,759], [42,159,676,700],
    [42,159,676,637], [42,159,676,705], [42,159,676,548], [42,571,676,938],
    [42,159,676,812], [42,159,676,681], [42,159,676,776], [42,159,676,838],
    [42,159,676,677], [42,159,676,619], [42,159,676,612], [42,159,676,710],
    [42,159,676,873], [42,159,676,431], [42,159,676,499], [42,159,676,938],
    [42,159,676,928], [42,159,676,932]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 4, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"geometry","match-four-corners-in-a-tiling",tr("빈칸에 닿는 네 모서리의 무늬 맞추기","Match the pattern at all four corners","补全空格四角的图案"),tr("빈칸과 이웃한 타일이 만드는 회색 무늬를 모서리마다 살펴보세요.","Read the grey shapes formed by the neighbouring tiles at each corner.","观察相邻方块在空格四角拼成的灰色图案。"),[
      step(tr("왼쪽 위에서는 원 무늬가 이어져요","Complete the circle at the top left","在左上角补全圆形"),
        tr("빈칸의 왼쪽 위에서 이웃한 세 칸의 회색 부분이 원의 나머지 조각을 만들어요. 빈칸의 왼쪽 위에도 회색 사분원이 와야 해요.","The three neighbours at the empty tile’s top-left corner already form three quarters of a grey circle. The missing tile needs the remaining grey quarter-circle there.","空格左上角的三块相邻方砖已经拼出灰色圆形的四分之三，空格的左上角要补上剩下的四分之一圆。"),[245,246,463,383],
        [rect(330,291,377,337),rect(314,276,351,311)]),
      step(tr("오른쪽 위와 왼쪽 아래에서는 뾰족한 선이 이어져요","Match the tapered strokes at the other corners","让右上角和左下角的尖细斜线接起来"),
        tr("오른쪽 위와 왼쪽 아래에서는 회색 사분원 대신 뾰족한 대각선이 이어져요. 왼쪽 위의 사분원과 두 대각선을 함께 갖춘 보기는 E예요.","At the top right and bottom left, the adjacent marks continue as tapered diagonal strokes. E has both those strokes and the top-left quarter-circle.","右上角和左下角的灰色图案由尖细的斜线连接。E同时有左上角的四分之一圆和这两条斜线。"),[82,478,596,538],
        [rect(501,481,592,533),rect(542,483,564,505),line(576,490,584,486),line(547,524,561,511)])
    ],practice(tr("네 타일의 모서리가 한 점에 모여요. 타일 세 개의 모서리에 회색 사분원이 있으면 회색 원을 완성하는 데 사분원을 몇 개 더 그려야 하나요?","Four tiles meet at a point. Three have a grey quarter-circle at that point. How many more grey quarter-circles complete the circle?","四块方砖的角在一点相接。其中三块在该点各有一个灰色四分之一圆。再加几个四分之一圆能拼成整圆？"),1,tr("사분원 네 개가 원 하나를 이루므로 한 개를 더 그려요.","Four quarter-circles make one circle, so one more is needed.","四个四分之一圆拼成整圆，所以还需一个。"))),
    lesson(2,"number","check-fixed-total-distance-along-a-route",tr("두 마을까지의 거리를 더해 잘못된 표지판 찾기","Check each sign by adding both distances","把两边的距离相加，找出错误的路牌"),tr("길 위의 어느 지점에서든 양쪽 마을까지의 거리를 더해 보세요.","At any point along the road, add the distances to the two towns.","在这条路上，把当前位置到两座城镇的距离相加。"),[
      step(tr("도로 양쪽 거리를 더하면 마을 사이 거리예요","The two road distances add to the town-to-town distance","两边的路程相加就是两镇之间的距离"),
        tr("A는 2 km와 9 km, B는 3 km와 8 km를 보여 줘요. 한쪽 거리가 1 km 늘면서 다른 쪽 거리는 1 km 줄어요. 두 합이 모두 11 km예요.","Signs A and B give 2 plus 9 kilometres and 3 plus 8 kilometres respectively. One distance grows by 1 km while the other falls by 1 km. Both sums are 11 km.","A路牌两边的距离是2和9千米，B是3和8千米。一边增加1千米，另一边减少1千米，两组相加都是11千米。"),[96,370,237,561],
        [rect(106,379,225,450),rect(106,477,225,546)],["2 + 9 = 3 + 8 = 11"]),
      step(tr("E의 두 거리는 합이 13 km예요","Sign E adds to 13 kilometres","E路牌的两边距离之和为13千米"),
        tr("C와 D의 합도 11 km예요. E에서만 9 km와 4 km를 더하면 13 km가 되므로 E가 잘못됐어요. 9 km를 왔으면 2 km가 남아요.","Signs C and D also add to 11 km. Only E gives 9 plus 4, or 13 km. After travelling 9 km, there should be 2 km left.","C和D两组距离的和也都是11千米。只有E相加得9＋4＝13千米。已经走了9千米时，应当还剩2千米。"),[96,565,239,841],
        [rect(105,765,229,819)],["9 + 4 = 13","11 − 9 = 2"])
    ],practice(tr("두 마을 사이의 도로 길이는 18 km예요. 어느 표지판에서 첫 마을까지의 거리가 7 km라면 둘째 마을까지는 몇 km인가요?","Two towns are 18 km apart along a road. A sign is 7 km from the first town. How many kilometres is it from the second?","两座城镇沿道路相距18千米。路牌离第一座城镇7千米，离第二座城镇多少千米？"),11,tr("두 거리를 더하면 18 km이므로 18−7＝11 km예요.","The distances add to 18 km, so 18−7＝11 km.","两段路程相加是18千米，所以18−7＝11千米。"))),
lesson(3,"geometry","invert-every-cell-in-a-colour-grid",tr("모든 칸의 색을 바꾼 모양 찾기","Find the grid with all its colours switched","找出每一格灰白互换后的方格图"),tr("왼쪽 위부터 한 줄씩 흰 칸은 회색으로, 회색 칸은 흰색으로 바꿔 보세요.","Start at the top left. Change each white square to grey and each grey square to white, row by row.","从左上角开始一行一行看，白格换成灰格，灰格换成白格。"),[
      step(tr("맨 윗줄에서 세 번째 칸만 회색으로 바뀌어요","Only the third square in the top row becomes grey","第一行只有第三格变灰"),
        tr("맨 윗줄은 회색, 회색, 흰색, 회색이에요. 색을 바꾸면 흰색, 흰색, 회색, 흰색이 되므로 맨 윗줄의 세 번째 칸을 먼저 확인해요.","The top row is grey, grey, white, grey. It becomes white, white, grey, white, so check the third square in that row first.","第一行依次是灰、灰、白、灰。互换后是白、白、灰、白。先检查这一行的第三格。"),[312,255,421,355],
        [rect(326,266,408,287),rect(366,266,389,287)]),
      step(tr("나머지 세 줄도 바꾼 결과와 같은 보기는 D예요","Only D matches the reversed colours in every row","只有D的四行都符合灰白互换的结果"),
        tr("둘째 줄은 흰색, 회색, 흰색, 회색이 돼요. 셋째 줄의 앞 두 칸은 회색, 넷째 줄의 앞 두 칸은 흰색이에요. 네 줄이 모두 맞는 보기는 D예요.","The second row becomes white, grey, white, grey. The first two squares in the third row turn grey, and the first two in the fourth row turn white. D matches all four rows.","第二行变成白、灰、白、灰。第三行前两格变灰，第四行前两格变白。四行都符合的是D。"),[61,499,626,606],
        [rect(446,505,539,594),rect(451,508,534,550)])
    ],practice(tr("4×4 표에 회색 칸이 11개 있고 나머지는 흰색이에요. 모든 칸의 회색과 흰색을 서로 바꾸면 회색 칸은 몇 개가 되나요?","A 4 by 4 grid has 11 grey squares. All the others are white. If every colour is switched, how many squares will be grey?","4×4方格中有11个灰格，其余是白格。灰白互换后，有几个灰格？"),5,tr("전체 16칸에서 회색 11칸을 빼면 흰색이 5칸이에요. 이 5칸이 회색으로 바뀌어요.","There are 16−11＝5 white squares. Those five become grey.","共有16格，原有白格16−11＝5格。这5格变成灰色。"))),
    lesson(4,"number","scale-a-recipe-and-round-up-to-full-boxes",tr("필요한 양을 구하고 상자 수 올림하기","Find the amount needed, then count whole boxes","先求用量，再算至少买几盒"),tr("머핀 수를 늘린 만큼 달걀 수도 늘린 다음, 낱개가 남을 때 상자가 몇 개 필요한지 생각해요.","Scale the eggs with the muffins, then see how many full boxes supply enough eggs.","按松饼数量的倍数增加鸡蛋，再求至少要买几整盒。"),[
      step(tr("머핀 24개에는 달걀 8개가 필요해요","Twenty-four muffins require eight eggs","24个松饼需要8个鸡蛋"),
        tr("머핀 24개는 6개씩 네 묶음이에요. 묶음마다 달걀이 두 개 필요하므로 모두 8개예요.","Twenty-four muffins make four groups of six. Each group needs two eggs, so the recipe needs eight eggs.","24个松饼每6个一组，共4组。每组需要2个鸡蛋，一共需要8个。"),[47,256,663,348],
        [line(198,290,226,290),line(587,289,632,289),line(87,320,162,320)],["24 ÷ 6 = 4","4 × 2 = 8"]),
      step(tr("한 상자로 모자라므로 두 상자가 필요해요","One box is too few, so buy two","一盒不够，要买两盒"),
        tr("한 상자에는 달걀 6개, 두 상자에는 12개가 들어요. 달걀 8개를 채울 수 있는 가장 적은 상자 수는 2예요.","One box holds six eggs and two hold twelve. Two boxes are the fewest that supply at least eight eggs.","一盒有6个鸡蛋，两盒有12个。要至少有8个鸡蛋，最少买两盒。"),[74,375,569,429],
        [rect(185,380,243,425)],["6 < 8 < 12"])
    ],practice(tr("빵 5개에 달걀이 3개 필요해요. 빵 15개를 만들고 달걀은 4개들이 상자로만 살 수 있어요. 최소 몇 상자를 사야 하나요?","Five buns need three eggs. You are making 15 buns and eggs are only sold in boxes of four. What is the minimum number of boxes?","做5个小面包需要3个鸡蛋。要做15个，鸡蛋只能按每盒4个购买。最少买几盒？"),3,tr("빵 15개에는 달걀 9개가 필요해요. 두 상자에는 8개, 세 상자에는 12개가 있으므로 세 상자를 사요.","Fifteen buns need nine eggs. Two boxes give eight and three give twelve, so buy three.","15个小面包要9个鸡蛋。两盒只有8个，三盒有12个，所以买三盒。"))),
    lesson(5,"geometry","reflect-a-figure-in-two-perpendicular-mirrors",tr("두 대칭축에 대한 선대칭 모양 그리기","Reflect a shape in each of two mirror lines","分别作出关于两条对称轴的轴对称图形"),tr("F의 세로줄과 위쪽 긴 가로줄이 각 축을 사이에 두고 어디로 옮겨지는지 확인해요.","Check where the upright stroke and the longer top bar land across each mirror line.","观察F的竖笔和上面较长的横笔分别会反射到哪里。"),[
      step(tr("세로선을 사이에 두고 왼쪽과 오른쪽을 바꿔요","Reflect across the vertical line by swapping left and right","关于竖线反射时左右互换"),
        tr("세로 대칭축의 왼쪽 위에 대칭인 F가 와요. 긴 가로줄은 위에 그대로 있고 왼쪽을 향해요. 원래 점과 대칭인 점은 축에서 같은 거리에 있어요.","The reflected F is above and left of the vertical mirror. Its longer bar stays at the top and points left. Corresponding points are the same distance from the mirror.","反射后的F在竖轴的左上方。长横笔仍在上方，但朝左伸出。对应点到对称轴的距离相等。"),[405,565,528,652],
        [line(463,574,463,624),line(481,596,439,596),line(439,596,446,591),line(439,596,446,601)]),
      step(tr("가로선을 사이에 두고 위쪽과 아래쪽을 바꿔요","Reflect across the horizontal line by swapping top and bottom","关于横线反射时上下互换"),
        tr("가로 대칭축의 오른쪽 아래에 대칭인 F가 와요. 긴 가로줄은 아래로 가고 계속 오른쪽을 향해요. 두 대칭 모양을 모두 나타낸 것은 E예요.","The reflected F is below and right of the horizontal mirror. Its longer bar moves to the bottom and still points right. E shows both reflections.","反射后的F在横轴的右下方。长横笔到了下面，仍朝右伸出。E同时画对了两个轴对称图形。"),[84,806,411,936],
        [rect(286,811,407,923),line(359,906,378,906)])
    ],practice(tr("모눈에서 점 하나가 세로 대칭축의 오른쪽으로 3칸, 가로 대칭축의 위로 2칸에 있어요. 이 점을 가로 대칭축에 대해 대칭이동하면 가로 대칭축 아래로 몇 칸에 오나요?","A grid point lies three squares right of a vertical line and two squares above a horizontal line. Reflect it in the horizontal line. How many squares below that line will it be?","方格纸上一点在竖线右侧3格、横线上方2格。把它关于横线反射，所得点在横线下方几格？"),2,tr("가로 대칭축까지의 거리가 같으므로 아래쪽으로 2칸이에요.","It remains the same distance from the horizontal mirror, so it is two squares below.","对应点到横线的距离相等，因此在横线下方2格。"))),
    lesson(6,"number","list-sums-of-short-and-long-chains",tr("두 가지 길이의 사슬로 만들 수 있는 합 찾기","List the total lengths made by joining chains","列出两种链条能接成的长度"),tr("3개를 이어 붙이면 가장 짧게 만들더라도 길이가 얼마인지 먼저 구해요.","First calculate the shortest length possible using three pieces.","先算用三段链条连接时的最短总长度。"),[
      step(tr("사슬 3개를 쓰면 길이가 적어도 15예요","Three pieces have a total of at least 15","用三段时总长至少是15"),
        tr("가장 짧은 사슬도 길이가 5이므로 세 개를 쓰면 15 이상이에요. 13을 만들려면 사슬을 두 개 이하로 써야 해요.","The shortest piece has length 5, so three pieces total at least 15. Reaching 13 would require at most two pieces.","最短的一段长5，三段一共至少15。若要接成13，最多只能用两段。"),[376,284,618,345],
        [rect(506,288,605,332)],["3 × 5 = 15"]),
      step(tr("두 사슬의 합은 10, 12, 14 중 하나예요","Two pieces give 10, 12 or 14","两段的总长只可能是10、12或14"),
        tr("5＋5＝10, 5＋7＝12, 7＋7＝14예요. 한 사슬도 길이가 5나 7뿐이므로 13을 만들 수 없어요.","The sums are 5＋5＝10, 5＋7＝12 and 7＋7＝14. A single piece is only 5 or 7, so 13 is impossible.","两段的和分别是5＋5＝10、5＋7＝12、7＋7＝14。单段只有5或7，因此无法接成13。"),[73,415,587,470],
        [rect(288,424,360,467)],["5 + 5 = 10","5 + 7 = 12","7 + 7 = 14"])
    ],practice(tr("길이 4 또는 6인 사슬만 써서 길이 14가 되게 이어요. 가장 적게 몇 개를 쓰나요?","Join pieces of length 4 or 6 to make total length 14. What is the fewest pieces needed?","只用长度为4或6的链条接成长度14。最少用几段？"),3,tr("두 개로는 최대 12예요. 4＋4＋6＝14로 세 개를 쓸 수 있어요.","Two pieces give at most 12. Three work because 4＋4＋6＝14.","两段最多是12。4＋4＋6＝14，三段就够。"))),
    lesson(7,"number","track-net-increase-from-cutting-paper",tr("한 장을 자를 때 늘어나는 조각 수로 계산하기","Count the extra pieces gained with each cut sheet","根据每剪一张纸增加的片数计算"),tr("종이 한 장을 다섯 조각으로 바꾸면 전체 수는 몇 개 늘어나나요?","How many extra pieces appear when one sheet is replaced by five?","一张纸剪成五片后，总片数增加几片？"),[
      step(tr("종이를 한 장 자를 때마다 네 조각이 늘어요","Each cut sheet adds four pieces","每剪一张纸，总片数增加4片"),
        tr("종이 한 장이 다섯 조각으로 바뀌어요. 처음에 세었던 한 장을 빼면 전체 조각 수는 네 개 늘어요.","One sheet becomes five pieces. One of those replaces the sheet we counted already, so the total rises by four.","一张纸变成五片。其中一片代替原来那张纸，所以总片数增加4片。"),[38,679,653,757],
        [line(537,704,602,704)],["5 − 1 = 4"]),
      step(tr("열두 조각이 늘었으므로 세 장을 잘랐어요","Twelve extra pieces means three cut sheets","增加12片，说明剪了3张"),
        tr("10에서 22가 됐으므로 조각이 12개 늘었어요. 한 장마다 4개씩 늘어나니 12÷4＝3장에 해당해요.","The total rises from 10 to 22, an increase of 12. Each cut sheet adds four, so 12÷4＝3 sheets were cut.","总数从10增加到22，增加12片。每剪一张增加4片，所以剪了12÷4＝3张。"),[70,792,576,862],
        [rect(78,799,139,849)],["22 − 10 = 12","12 ÷ 4 = 3"])
    ],practice(tr("종이 8장 중 몇 장을 각각 네 조각으로 잘랐더니 전체가 20조각이 됐어요. 종이를 몇 장 잘랐나요?","There are eight sheets. Some are cut into four pieces each, giving 20 pieces in all. How many sheets were cut?","原有8张纸，把其中几张各剪成4片后，一共有20片。剪了几张纸？"),4,tr("한 장을 자르면 3개가 늘어요. 전체가 12개 늘었으므로 12÷3＝4장이에요.","Each cut sheet adds three pieces. The increase of 12 requires 12÷3＝4 sheets.","每剪一张增加3片。总共增加12片，所以剪了12÷3＝4张。"))),
lesson(8,"geometry","carry-forced-colours-inward",tr("맞닿은 영역을 차례로 칠하기","Carry the three colours inward","由外向内给相邻区域着色"),tr("바깥 테두리의 파랑부터 시작하세요. 두 가지 색의 영역에 모두 닿는 곳에는 남은 한 색을 써요.","Start with the blue rim. A region touching two different colours must use the third.","从蓝色外圈开始。一个区域若与两种颜色的区域相邻，就用第三种颜色。"),[
      step(tr("바깥쪽에 닿는 두 부분은 빨강과 노랑이에요","The two regions against the rim are red and yellow","贴着外圈的两个区域用红色和黄色"),
        tr("바깥 테두리를 파랗게 칠해요. 테두리에 붙은 두 부분은 서로도 이웃하므로 빨강과 노랑을 하나씩 써요.","Colour the rim blue. The two regions that touch it also touch each other, so one is red and the other yellow.","把外圈涂成蓝色。紧靠外圈的两块也互相相邻，所以一块用红，一块用黄。"),[272,262,463,449],
        [line(298,352,302,366),line(433,350,435,364)]),
      step(tr("안쪽에도 파란 부분이 두 곳 생겨요","Two more regions are forced to be blue","里面还有两块必须涂蓝"),
        tr("빨강과 노랑에 함께 닿는 부분은 파랑이에요. 같은 규칙을 안쪽으로 이어 가면 가운데 왼쪽과 안쪽 오른쪽 띠가 파랑이 돼요. 빨강과 노랑을 서로 바꿔도 파란 세 부분은 같아요.","Keep filling inward. Blue is forced in the left inner crescent and the right inner band. Switching red and yellow leaves these two and the rim blue.","与红、黄两块都相邻的区域必须用蓝色。向内依次推，圆心左侧的弯月形与里面靠右的长带都用蓝色。红黄互换时还是同样三块蓝色。"),[272,262,463,449],
        [line(285,347,285,368),line(337,351,337,371),line(416,346,416,365)],["1 + 2 = 3"])
    ],practice(tr("파란 영역과 빨간 영역에 모두 닿는 칸이 세 개 있어요. 그 세 칸은 서로 이웃하지 않아요. 파랑·빨강·노랑만 쓸 수 있고 이웃한 칸은 색이 달라야 할 때, 세 칸 중 노란색은 몇 개인가요?","Three regions each touch a blue region and a red region, but do not touch one another. Use only blue, red and yellow, with touching regions different. How many of the three must be yellow?","三个区域都与蓝色区域和红色区域相邻，但它们互不相邻。只用蓝、红、黄三色且相邻区域不同色，这三块中几块必须用黄色？"),3,tr("세 칸 모두 파랑과 빨강을 쓸 수 없으므로 노랑이에요.","All three touch both blue and red, so each must be yellow.","三块都不能用蓝或红，因此三块都要用黄色。"))),
    lesson(9,"data","equal-share-from-surpluses-and-shortfalls",tr("같게 나눌 양과 옮길 양 구하기","Find the equal share and how much to move","求平均分配的数量和搬动的数量"),tr("전체 사과 수를 바구니 수로 나눠 한 바구니에 몇 개씩 필요한지 구해요.","Divide the total number of apples by the number of baskets.","用苹果总数除以篮子数，求每篮最后有几个。"),[
      step(tr("사과 20개를 네 바구니에 5개씩 나눠요","Twenty apples give five per basket","20个苹果平分到4篮，每篮5个"),
        tr("네 바구니의 사과가 1개, 4개, 6개, 9개라서 모두 20개예요. 똑같이 나누면 한 바구니에 5개예요.","Add 1, 4, 6 and 9 to get 20 apples. Dividing by four gives five per basket.","1、4、6、9相加是20个，平均分到4篮，每篮5个。"),[41,260,669,363],
        [line(193,307,294,307)],["1 + 4 + 6 + 9 = 20","20 ÷ 4 = 5"]),
      step(tr("모자란 사과부터 세면 모두 5개를 옮겨요","The two shortfalls add to five apples","两个篮子一共缺5个苹果"),
        tr("1개 든 바구니에는 4개, 4개 든 바구니에는 1개가 필요해요. 6개와 9개 든 바구니에서 남는 양도 1개와 4개라서 사과 5개를 옮겨요.","The baskets with one and four apples need four and one more. The other two have one and four extra, so five apples move.","有1个和4个的篮子分别缺4个和1个。另外两个篮子正好多出1个和4个，因此要搬5个。"),[72,397,585,446],
        [rect(269,400,322,441)],["4 + 1 = 5"])
    ],practice(tr("세 상자에 구슬이 4개, 8개, 12개 있어요. 모두 같은 수가 되도록 하려면 몇 개를 옮겨야 하나요?","Three boxes contain four, eight and twelve marbles. How many marbles must be moved to make the amounts equal?","三个盒子里分别有4、8、12颗珠子。要使每盒一样多，需要移动几颗？"),4,tr("한 상자에 8개씩 있어야 해요. 12개 든 상자에서 4개를 4개 든 상자로 옮겨요.","Each box needs eight. Move four marbles from the box of twelve to the box of four.","每盒应有8颗。从12颗的盒子搬4颗到4颗的盒子。"))),
    lesson(10,"geometry","compare-route-distances-with-equal-length-units",tr("같은 길이끼리 묶어 만나는 지점 찾기","Match straight and diagonal lengths to find the meeting point","分别比较直段和斜段，找出相遇点"),tr("굵은 길을 따라 E까지 가 보세요. 한 칸짜리 직선 구간과 한 칸의 대각선 구간을 따로 세요.","Trace the bold route to E. Count unit grid edges and one-cell diagonals separately.","沿粗线数到E，把一格长的直线段和一格的对角线分别计数。"),[
      step(tr("고양이가 Q에서 E에 오려면 직선 네 칸과 대각선 하나를 가요","From Q to E, the cat walks four edges and one diagonal","猫从Q到E走4条格边和1条对角线"),
        tr("Q에서 아래로 세로 네 칸을 내려와요. 그다음 한 칸의 대각선을 왼쪽 위로 오르면 E예요.","From Q, go straight down four grid edges. Then go up and left along one cell diagonal to E.","从Q竖直向下走4条格边，再沿一格的对角线向左上走到E。"),[246,266,427,443],
        [[[402,287],[402,416],[369,384]]]),
      step(tr("P에서 E까지는 정확히 세 배예요","From P to E is exactly three times as far","P到E的路程正好是三倍"),
        tr("P에서 굵은 선을 따르면 B까지 직선 열두 칸, B→C→D→E에 대각선 세 개예요. 직선도 대각선도 고양이 거리의 세 배이므로 E에서 만나요.","From P to B, count twelve grid edges. B to C to D to E adds three diagonals. Both counts are triple the cat’s, so they reach E at the same time.","从P沿粗线走到B有12条格边，再走B→C→D→E的3条对角线。两种段数都是猫的三倍，所以同时到E。"),[245,267,427,443],
        [[[271,416],[271,287],[369,287],[369,319],[304,319],[304,351],[336,351],[304,384],[336,416],[369,384]]],["12 = 3 × 4","3 = 3 × 1"])
    ],practice(tr("한 길의 같은 지점까지 민아는 18 m, 준은 6 m를 걸어요. 동시에 출발해 그 지점에 함께 도착하려면 민아의 빠르기는 준의 몇 배여야 하나요?","Mina walks 18 m and Jun walks 6 m to the same point. They leave together. How many times Jun’s speed does Mina need to arrive with him?","到同一点，美娜要走18米，俊要走6米。两人同时出发，要同时到达，美娜的速度应是俊的几倍？"),3,tr("같은 시간 동안 18 m는 6 m의 3배이므로 빠르기도 3배여야 해요.","In the same time, Mina covers 18÷6＝3 times as far, so her speed must be triple.","同样时间内，18÷6＝3，所以美娜的速度要是俊的3倍。"))),
    lesson(11,"number","match-adjacent-and-opposite-sums",tr("이웃한 두 수와 맞은편 두 수의 합 맞추기","Equate neighbouring sums across the circle","用相邻两数的和等于正对面两数的和求空格"),tr("1과 10의 맞은편에 있는 두 원부터 채워 보세요.","Start with the two circles opposite 1 and 10.","先看1和10正对面的两个圆。"),[
      step(tr("1의 맞은편에는 6, 2의 맞은편에는 7이 와요","Six goes opposite 1, and seven opposite 2","1的对面填6，2的对面填7"),
        tr("1＋10과 맞은편의 빈칸＋5가 같아서 빈칸은 6이에요. 아래에서 6＋2＝8이므로 그 맞은편의 1 옆에는 7이 와요.","Opposite 1＋10 is a blank plus 5, so the blank is 6. At the bottom 6＋2＝8, so the blank beside 1 at the top is 7.","1＋10与对面的空格＋5相等，空格填6。下方6＋2＝8，因此上方1旁边的空格填7。"),[242,296,467,514],
        [line(383,322,327,487),line(428,354,285,454),line(327,321,382,489)],["11 − 5 = 6","8 − 1 = 7"]),
      step(tr("9의 맞은편은 4예요","Four goes opposite nine","9的对面填4"),
        tr("9와 5가 이웃해 합이 14예요. 맞은편에서 5에 대응하는 수가 10이므로 9의 맞은편에는 4가 와요.","Nine and five add to 14. Ten is opposite five, so the number opposite nine is four.","9和5相邻，和为14。5的正对面是10，所以9的正对面是4。"),[241,335,468,481],
        [line(268,405,443,405),rect(426,389,461,424)],["9 + 5 = 14","14 − 10 = 4"]),
      step(tr("물음표에는 두 수 중 작은 3이 와요","The question mark is the smaller remaining number, 3","问号填剩下两数中较小的3"),
        tr("물음표＋9와 맞은편 빈칸＋4의 합이 같아요. 남은 3과 8 중 9 옆에는 더 작은 3, 4 옆에는 더 큰 8을 써요.","The question mark plus 9 equals the last blank plus 4. Of the remaining 3 and 8, use the smaller 3 beside 9 and the larger 8 beside 4.","问号＋9＝对面空格＋4。剩下3和8，在9旁填较小的3，在4旁填较大的8。"),[240,332,465,483],
        [rect(262,337,306,379),rect(407,432,447,477),line(297,367,411,448)],["3 + 9 = 8 + 4"])
    ],practice(tr("원 위에서 이웃한 8과 3의 맞은편에도 이웃한 두 수가 있어요. 두 쌍의 합이 같고 3의 맞은편이 4라면, 8의 맞은편은 얼마인가요?","Eight and three are neighbours on a circle. The opposite pair has the same sum. If four is opposite three, what is opposite eight?","圆上相邻的8和3与正对面的两个数的和相等。3的正对面是4，那么8的正对面是多少？"),7,tr("8＋3＝11이고 11−4＝7이에요.","8＋3＝11, so 11−4＝7.","8＋3＝11，所以11−4＝7。"))),
    lesson(12,"number","rotate-clock-digits-and-add-across-midnight",tr("뒤집힌 시계 읽고 지난 시간 구하기","Read the turned clock and find the elapsed time","读出倒看的电子钟，再算经过的时间"),tr("화면을 반 바퀴 돌리면 0과 2의 모양은 그대로지만 읽는 순서는 거꾸로 돼요.","A half-turn keeps the shapes of 0 and 2 but reverses the reading order.","转半圈后0和2的数字形状不变，但从左到右的顺序反过来。"),[
      step(tr("박쥐가 돌아온 시각은 02:02예요","The bat returns at 02:02","蝙蝠回来的实际时间是02:02"),
        tr("뒤집어 본 20:20을 원래 방향으로 돌리면 숫자 위치가 0, 2, 0, 2 순으로 바뀌어요. 실제 시각은 다음 날 02:02예요.","Turn the upside-down 20:20 back upright. The digits read 0, 2, 0, 2, giving 02:02 on the next day.","把倒看的20:20转正，数字依次为0、2、0、2，所以实际时间是次日02:02。"),[493,319,627,393],
        [rect(502,358,575,387)],["20:20 → 02:02"]),
      step(tr("자정 앞뒤의 시간을 더하면 5시간 42분이에요","Split at midnight to get 5 hours 42 minutes","以午夜为界相加，得到5小时42分"),
        tr("20:20에서 자정까지 3시간 40분이 걸려요. 자정에서 02:02까지 2시간 2분이므로 합은 5시간 42분이에요.","From 20:20 to midnight is 3 hours 40 minutes. From midnight to 02:02 adds 2 hours 2 minutes, giving 5 hours 42 minutes.","20:20到午夜是3小时40分。午夜到02:02是2小时2分，合计5小时42分。"),[79,461,335,719],
        [rect(83,635,270,670)],["3:40 + 2:02 = 5:42"])
    ],practice(tr("23:50에 출발하고 다음 날 00:25에 도착했어요. 몇 분이 걸렸나요?","You leave at 23:50 and arrive at 00:25 the next day. How many minutes does the trip take?","23:50出发，次日00:25到达。一共经过多少分钟？"),35,tr("자정까지 10분, 자정부터 25분이므로 10＋25＝35분이에요.","Ten minutes to midnight plus twenty-five after midnight makes thirty-five minutes.","到午夜10分，再过25分，一共35分。"))),
lesson(13,"counting","test-the-same-statement-from-two-speakers",tr("같은 문장의 참과 거짓을 사람마다 판단하기","Test the same statement from each speaker","分别判断同一句话对两个人的真假"),tr("두 사람에게 같은 문장이 각각 참, 거짓이 되어야 해요.","The statement must be true for one speaker and false for the other.","同一句话必须对一人是真的，对另一人是假的。"),[
      step(tr("아벨이 말했을 때 참인 문장만 남겨요","First keep the statements Abel could say truthfully","先保留亚伯能如实说的话"),
        tr("아벨은 참말만 해요. 상대가 참말한다는 B, 둘 다 참말한다는 C, 자기가 늘 거짓말한다는 D는 아벨이 말할 수 없어요.","Abel always tells the truth. He cannot say B (you are truthful), C (both are truthful), or D (I always lie).","亚伯总说真话。B说对方说真话，C说两人都说真话，D说自己总撒谎。亚伯不能说这三个选项。"),[77,447,442,565],
        [line(92,465,327,465),line(92,508,357,508),line(91,549,267,549)]),
      step(tr("카인이 말하면 A는 거짓이고 E는 참이에요","A is false for Cain, while E is true","该隐说A是假，说E是真"),
        tr("‘둘 중 딱 한 명만 참말을 한다’는 두 사람 모두에게 참이라 카인이 말할 수 없어요. ‘나는 참말을 한다’는 아벨에게 참, 카인에게 거짓이므로 둘 다 그 말을 할 수 있어요.","Exactly one tells the truth, so E would be true even if Cain said it. ‘I am telling the truth’ is true for Abel and false for Cain, so both can say it.","恰有一人说真话，E对两人都是真的，该隐不能这样说。‘我在说真话’对亚伯是真，对该隐是假，所以两人都能说A。"),[76,406,445,629],
        [rect(76,409,317,444),rect(78,572,391,623)])
    ],practice(tr("참말만 하는 사람 셋과 거짓말만 하는 사람 둘이 모두 각자 ‘나는 참말을 한다’고 해요. 그 문장이 참인 사람은 몇 명이에요?","Three truth tellers and two liars all say ‘I tell the truth.’ For how many people is that statement true?","三位只说真话的人和两位只说假话的人都说‘我说真话’。这句话对几个人是真的？"),3,tr("참말만 하는 세 사람에게 참이고 나머지 두 사람에게 거짓이에요.","It is true for the three truth tellers and false for the other two.","对三位只说真话的人是真的，对另外两位是假的。"))),
    lesson(14,"geometry","reject-cubes-by-excess-visible-colour",tr("보이는 작은 정육면체를 색별로 세기","Count visible unit cubes by colour","按颜色数露出的小正方体"),tr("한 작은 정육면체가 여러 겉면에서 보일 때 한 번만 세세요.","Count a small cube just once even if you can see more than one of its faces.","一个小正方体露出多个面时，只数一次。"),[
      step(tr("보이는 수부터 재료 수를 넘으면 만들 수 없어요","Reject a picture if the visible count already exceeds the supply","露出的数量已经超过材料数量的选项不能拼成"),
        tr("A와 E에는 연회색이 적어도 10개, C에는 흰색이 적어도 11개, D에는 진회색이 적어도 9개 보여요. 각 색의 재료 수를 넘어요.","A and E show at least 10 light-grey cubes, C at least 11 white cubes, and D at least 9 dark-grey cubes. Each exceeds the supply for that colour.","A和E可见的浅灰至少有10个，C的白色至少有11个，D的深灰至少有9个，都超过了相应颜色的数量。"),[74,448,651,706],
        [rect(110,451,227,557),rect(539,451,651,555),rect(201,595,321,704),rect(415,593,540,704)]),
      step(tr("B는 남은 여덟 칸에 진회색을 넣으면 돼요","B leaves eight hidden places for the dark-grey cubes","B可以把8个深灰正方体放在看不见的位置"),
        tr("B의 앞면 아홉 칸은 연회색이에요. 앞면 뒤쪽에서 보이는 흰색은 열 개예요. 보이는 작은 정육면체는 모두 열아홉 개라 나머지 여덟 개를 진회색으로 채울 수 있어요.","B has nine light-grey cubes across the front and ten white cubes visible behind that layer. Nineteen cubes are visible altogether, leaving eight hidden places for dark-grey cubes.","B前面一层有9个浅灰正方体，前层后面可见10个白色。共露出19个，剩下8个位置可以放深灰正方体。"),[287,439,453,570],
        [rect(314,452,442,554),line(345,481,414,481)],["27 − 9 − 10 = 8"])
    ],practice(tr("3×3×3 큰 정육면체를 같은 작은 정육면체로 만들어요. 앞면을 이루는 작은 정육면체가 모두 흰색일 때, 이 앞면에 속하지 않는 작은 정육면체는 몇 개예요?","A 3 by 3 by 3 cube is made of unit cubes. Its front layer is all white. How many cubes are outside that front layer?","一个3×3×3的大正方体由小正方体组成。最前面一层都是白色。前层以外有几个小正方体？"),18,tr("전체 27개에서 앞면의 9개를 빼면 18개예요.","There are 27 cubes in total and nine in front, leaving eighteen.","共有27个，前层有9个，剩下18个。"))),
    lesson(15,"geometry","compare-quarter-arcs-of-three-radii",tr("같은 직선 구간을 제외하고 원호 길이 비교하기","Compare the arcs after matching the straight sections","直段长度相同，再比较圆弧长度"),tr("굵은 길의 직선 구간과 둥근 구간을 나누어 세세요.","Count the straight pieces and the curved pieces separately.","把粗线中的直段和弧段分开数。"),[
      step(tr("직선 구간은 길이가 같고 다섯 개씩 있어요","Each route has five equal straight sections","每条路线都有5段同长的直线"),
        tr("원 사이 간격이 일정해서 굵은 직선 구간의 길이는 모두 같아요. 다섯 구간씩이므로 차이는 중심각 90°인 원호들에서 생겨요.","Equally spaced circles make all the thick straight sections equal. Each route uses five. The differences come from the quarter-circle arcs.","圆与圆的间隔相同，所以各粗直段同长。每条路线有5段，长短差别来自圆心角为90°的圆弧。"),[74,277,235,405],
        [line(159,288,159,307),line(107,340,123,340),line(158,373,158,388)]),
      step(tr("C는 바깥 원호가 한 개뿐이에요","C uses only one outer arc","C只有一段最外圈的弧"),
        tr("A·D는 큰 원호 2개, 중간 2개, 작은 2개예요. B·E는 큰 2개, 중간 2개, 작은 1개예요. C는 큰 1개, 중간 2개, 작은 2개라 가장 짧아요.","A and D use two of each radius. B and E use two large, two medium and one small arc. C uses one large, two medium and two small arcs. It is shortest because a small arc is shorter than a large one.","A、D各有大、中、小弧2段。B、E有大弧2段、中弧2段、小弧1段。C有大弧1段、中弧2段、小弧2段。小弧比大弧短，因此C最短。"),[462,276,624,409],
        [rect(468,283,613,400),[[492,341],[496,354],[502,367],[511,377],[535,388]]])
    ],practice(tr("반지름 8 cm인 원의 4분의 1 둘레와 반지름 5 cm인 원의 4분의 1 둘레를 비교해요. 더 짧은 원호의 반지름은 몇 cm인가요?","Compare quarter-arcs of circles with radii 8 cm and 5 cm. What is the radius of the shorter arc in centimetres?","比较半径8厘米与5厘米的圆各自的四分之一圆弧。较短圆弧的半径是几厘米？"),5,tr("같은 각의 원호는 반지름이 작을수록 짧으므로 5 cm예요.","For the same central angle, the smaller radius gives the shorter arc, so it is 5 cm.","圆心角相同时，半径越小弧越短，所以是5厘米。"))),
    lesson(16,"number","track-how-fast-the-vote-gap-closes",tr("해마다 줄어드는 표 차이로 처음 이기는 때 구하기","Use the changing vote gap to find the first win","根据票差每年缩小的数量求首次获胜的年份"),tr("세 아이의 표를 더하고, 아버지와 아이들의 표가 해마다 몇 표씩 늘어나는지 비교해요.","Add the children’s votes, then compare how the two sides grow each year.","先把孩子的票数相加，再比较两边每年各增加几票。"),[
      step(tr("처음 13표 차이가 나고 해마다 2표씩 줄어요","The gap starts at 13 and shrinks by two each year","最初相差13票，每年缩小2票"),
        tr("세 아이는 13＋6＋4＝23표이고 아버지는 36표예요. 아이들은 해마다 합계가 3표, 아버지는 1표 늘어 차이가 해마다 2표씩 줄어요.","The children start with 23 votes and the father with 36. The children gain three each year in total, while the father gains one. The gap closes by two per year.","孩子起初共13＋6＋4＝23票，父亲36票。孩子合计每年多3票，父亲多1票，票差每年缩小2票。"),[41,720,664,869],
        [line(429,786,595,786)],["36 − 23 = 13","3 − 1 = 2"]),
      step(tr("7년 뒤 아이들의 표가 처음으로 더 많아요","After seven years the children first have more votes","7年后孩子第一次获得更多票"),
        tr("6년 뒤에도 41표 대 42표예요. 7년 뒤에는 아이들이 44표, 아버지가 43표라 처음 이겨요.","After six years the children still have 41 against 42. After seven they lead 44 to 43, so this is their first win.","6年后孩子41票，父亲42票。7年后是44票对43票，这是孩子第一次获胜。"),[75,875,566,931],
        [rect(285,882,351,921)],["23 + 21 = 44","36 + 7 = 43"])
    ],practice(tr("처음에 한 팀이 21표, 다른 팀이 30표예요. 작은 쪽은 해마다 4표, 큰 쪽은 해마다 1표 늘어요. 작은 쪽이 처음 앞서는 것은 몇 년 뒤인가요?","Two teams start with 21 and 30 votes. The smaller gains four per year and the larger one. After how many years does the smaller team first lead?","两队起初各有21票和30票。票少的队每年增4票，另一队每年增1票。几年后票少的队首次领先？"),4,tr("해마다 차이가 3표 줄어 3년 뒤 동점이에요. 처음 앞서는 것은 4년 뒤예요.","The nine-vote gap closes by three each year, giving a tie at three years and the first lead at four.","票差9票，每年缩小3票。3年后打平，4年后首次领先。"))),
    lesson(17,"geometry","find-a-forced-join-along-a-bent-wire",tr("철사의 길이를 따라 이어 붙인 자리 찾기","Find the forced join along the full wire","沿铁丝的长度找出唯一接点"),tr("짧은 직선 하나를 한 단위로 세고 보기의 끝에서 철사 한 조각 길이만큼 따라가세요.","Use the shortest straight segment as one unit. Trace one piece’s length from an end of the whole wire.","把最短直段当作1份。从选项图形的一端沿线量出一段铁丝的长度。"),[
      step(tr("한 조각은 길이 단위 여섯 칸이에요","One wire piece is six units long","一段铁丝总长为6个单位"),
        tr("짧은 구간을 1로 두면 한 조각은 1, 2, 1, 1, 1이에요. 돌리거나 뒤집어도 긴 구간 하나와 전체 길이 6은 그대로예요.","With the shortest segment as one unit, the lengths are 1, 2, 1, 1 and 1. Turning or flipping the wire keeps its one double-length segment and total of six.","以最短段为1，五段长依次是1、2、1、1、1。转动或翻面后，仍有一段长2，总长6。"),[404,242,503,313],
        [[[435,278],[435,300],[478,300],[478,278],[457,278],[457,257]]],["1 + 2 + 1 + 1 + 1 = 6"]),
      step(tr("E는 여섯 칸 뒤에서 나누면 오른쪽 조각에 긴 구간이 없어요","The second half of E has no double-length section","E从一端量6个单位后，另一半没有长2的直段"),
        tr("E의 왼쪽 끝을 따라 여섯 칸 가면 접점이 정해져요. 남은 조각은 길이 1인 직선 여섯 개뿐이라 원래 철사와 모양이 달라요. A부터 D까지는 같은 조각 두 개로 나눌 수 있어요.","Tracing six units from the left end of E fixes the joint. The remaining six sections are all length one, so the piece cannot match. A through D can each be split into two copies.","从E左端沿线量6个单位，接点确定。余下是6段长度都为1的直线，与原铁丝不同。A到D都能分成同样的两段。"),[123,734,276,810],
        [[[193,790],[171,790],[171,748],[193,748],[193,769],[214,769]],rect(210,765,218,773)])
    ],practice(tr("길이 1, 2, 1인 세 직선 구간으로 굽은 철사 한 조각을 만들어요. 같은 조각 두 개를 겹치지 않게 끝끼리 붙이면 한쪽 끝부터 접점까지의 길이는 얼마인가요?","One bent wire consists of straight lengths 1, 2 and 1. Join two copies end to end without overlap. How far along the wire is the join from one end?","一段弯铁丝由长度为1、2、1的三条直段组成。两段相同铁丝首尾相接且不重叠。从一端沿铁丝走到接点，长度是多少？"),4,tr("접점까지는 한 조각이므로 1＋2＋1＝4예요.","The join is one piece away: 1＋2＋1＝4.","到接点正好是一段，1＋2＋1＝4。"))),
    lesson(18,"geometry","use-a-fixed-stickers-direction-to-find-an-opposite-face",tr("같은 스티커의 방향으로 마주 보는 면 찾기","Use one sticker’s orientation to match opposite faces","用同一张贴纸的方向找相对面"),tr("두 그림에 모두 있는 무당벌레를 찾고 더듬이가 향하는 쪽을 보세요.","Find the ladybird in both views and look where its antennae point.","在两幅图中找到瓢虫，看它的触角朝向哪条边。"),[
      step(tr("첫 그림에서 무당벌레의 더듬이는 아래쪽을 향해요","In the first view the antennae point towards the bottom face","第一幅图中瓢虫的触角指向底面"),
        tr("첫 그림의 윗면에는 쥐가 있어요. 무당벌레 더듬이가 향하는 모서리 너머의 바닥면은 윗면과 마주 봐요.","The mouse is on top in the first view. The bottom face beyond the edge that the antennae approach is opposite the top face.","第一幅图顶面是老鼠。瓢虫触角指向的棱外是底面，正好与顶面相对。"),[225,286,343,425],
        [line(252,368,261,405),line(261,405,254,397),line(261,405,265,396)]),
      step(tr("둘째 그림에서 그 방향의 면은 강아지예요","That same edge leads to the dog in the second view","第二幅图中，同一条棱外是小狗"),
        tr("주사위를 돌려도 같은 스티커가 붙은 면과 모서리의 관계는 그대로예요. 둘째 그림에서 무당벌레의 더듬이 쪽으로 넘으면 강아지 면이라 쥐의 맞은편은 강아지예요.","Turning the cube keeps the sticker fixed relative to its edges. The antennae lead across the shared edge to the dog in the second view, so the dog is opposite the mouse.","转动正方体不会改变贴纸与各棱的关系。第二幅图沿触角指向跨过那条棱就到小狗，所以小狗与老鼠相对。"),[340,285,451,423],
        [line(415,374,363,374),line(363,374,372,369),line(363,374,372,379)])
    ],practice(tr("정육면체의 앞면과 모서리를 맞댄 면은 네 개예요. 앞면과 모서리를 맞대지 않는 면은 몇 개예요? 앞면 자체는 세지 않아요.","Four faces share an edge with a cube’s front face. How many other faces do not share an edge with it? Do not count the front face itself.","正方体有四个面与前面共棱。除前面本身外，有几个面与前面不共棱？"),1,tr("앞면을 제외한 나머지 다섯 면 중 옆으로 닿는 네 면을 빼면 맞은편 한 면이 남아요.","Of the five other faces, four touch an edge of the front, leaving its one opposite face.","其余五个面中四个与前面共棱，剩下一个相对面。"))),
lesson(19,"counting","identify-a-vertex-by-its-neighbours",tr("연결선 수와 이웃으로 사람 찾기","Identify a vertex from its connections","根据连线数和相邻点确定人物"),tr("연결선이 두 개인 점을 먼저 찾아 바스마를 정하세요.","First find Basma: the vertex with two incident lines.","先找只有两条连线的点来确定巴丝玛。"),[
      step(tr("바스마는 5번이에요","Basma is vertex 5","巴丝玛对应5号"),
        tr("바스마의 친구는 두 명뿐이에요. 연결선이 두 개뿐인 점은 5번이고, 이 점의 이웃은 1번과 4번이에요.","Basma has only two friends. Vertex 5 is the only vertex with two lines, and those lines go to 1 and 4.","巴丝玛只有两个朋友。只有5号点恰好连着两条线，分别通到1号和4号。"),[223,286,480,469],
        [[[317,313],[454,380],[386,380]],rect(439,365,471,397)]),
      step(tr("친구가 네 명인 나머지 3번이 파텐이에요","The remaining vertex with four friends is 3","另一位有4个朋友的是3号"),
        tr("5번과 연결된 1번과 4번은 카멜리아와 디마예요. 친구가 네 명인 점은 1, 3, 4번뿐이므로 파텐은 3번이에요.","Because 1 and 4 are Basma’s neighbours, they are Camelia and Dima. The only vertices with four neighbours are 1, 3 and 4, so Faten is 3.","5号的邻点1号和4号对应卡梅莉娅与迪玛。只有1、3、4号各有4个邻点，因此法滕是3号。"),[221,288,478,461],
        [line(315,319,315,453),line(248,380,384,380),rect(300,366,330,395)])
    ],practice(tr("친구 관계를 선으로 그렸더니 A는 B와 C에, B는 C와 D에도 연결돼요. 다른 선은 없어요. 친구가 정확히 두 명인 점은 몇 개예요?","A friendship graph has only these edges: AB, AC, BC and BD. How many vertices have exactly two friends?","朋友关系图只有AB、AC、BC、BD四条线。恰好有两个朋友的点有几个？"),2,tr("A와 C가 각각 두 점에 연결돼요. B는 세 점, D는 한 점에 연결돼요.","A and C each have two neighbours. B has three and D has one.","A和C各有两个邻点，B有三个，D有一个。"))),
    lesson(20,"geometry","compare-base-areas-at-equal-volume",tr("부피가 같을 때 물 높이와 밑면 넓이로 비교하기","Use equal volumes to compare the base areas","液体体积相同，用高度比较底面积"),tr("직육면체에 든 액체의 부피는 밑면의 넓이와 액체 높이를 곱한 값이에요.","A rectangular volume of liquid equals its base area times its height.","长方体内液体的体积等于底面积乘液面高度。"),[
      step(tr("II의 물 높이가 가장 높고 III이 가장 낮아요","II has the highest liquid level and III the lowest","II的液面最高，III最低"),
        tr("윗선이 아니라 액체가 차 있는 부분의 높이를 비교해요. II, I, III 순으로 높아요.","Compare the heights of the filled portions. The order from highest to lowest is II, I, III.","比较有液体的部分有多高。由高到低依次是II、I、III。"),[198,270,477,415],
        [line(211,329,277,329),line(302,316,368,316),line(400,340,463,340)]),
      step(tr("밑면 넓이는 III이 가장 넓고 II가 가장 좁아요","III has the largest base and II the smallest","III的底面积最大，II最小"),
        tr("액체 부피가 같으므로 높이가 낮을수록 밑면이 넓어요. 밑면 넓이는 III, I, II 순이고, 위에서 본 모양은 A예요.","For equal volumes, a lower liquid level requires a larger base. The base areas decrease in the order III, I, II, which is option A.","液体体积相同，液面越低，底面积越大。底面积由大到小为III、I、II，对应A。"),[49,571,229,672],
        [rect(50,578,227,658)])
    ],practice(tr("같은 양의 물을 직육면체 통 두 개에 담았어요. A통은 높이 6 cm, B통은 높이 3 cm까지 찼어요. B통의 밑면 넓이는 A통의 몇 배인가요?","Equal volumes of water fill rectangular tanks to 6 cm in A and 3 cm in B. How many times A’s base area is B’s?","把相同体积的水倒入两个长方体容器。A的水高6厘米，B的水高3厘米。B的底面积是A的几倍？"),2,tr("높이가 2분의 1로 줄면 부피를 그대로 두려면 밑면 넓이가 두 배여야 해요.","Half the height needs twice the base area for the same volume.","水高减半，体积不变时，底面积要加倍。"))),
    lesson(21,"geometry","track-coloured-edges-in-a-top-view",tr("같은 옆면의 모서리 색으로 위에서 본 모양 찾기","Match edge colours when moving to a top view","用同一侧面的棱色辨认俯视图"),tr("한 옆면에 속한 검은 모서리와 회색 모서리를 묶어서 보세요.","Track the black and grey edges of one side panel together.","把同一块侧面的黑棱和灰棱作为一组来观察。"),[
      step(tr("오른쪽 옆면의 네 모서리를 확인해요","List the four edges on the right-hand panel","找出右侧面上的四条棱"),
        tr("오른쪽 옆면에서 윗쪽 짧은 모서리와 양옆 모서리는 검은색이고, 아래쪽 긴 모서리만 회색이에요.","On this right-hand panel, the short top edge and its two sloping sides are black. The longer bottom edge is grey.","右侧面较短的上棱和两条斜棱为黑色，较长的下棱为灰色。"),[236,206,467,380],
        [[[372,257],[397,241],[446,339],[397,375],[372,257]]]),
      step(tr("B의 안쪽 검은 변과 바깥쪽 회색 변이 맞아요","B has the matching black inner and grey outer edge","B的黑色内边和灰色外边符合"),
        tr("위에서 보면 짧은 검은 변이 안쪽, 긴 회색 변이 바깥쪽에 와요. 그 둘을 잇는 변 두 개도 검은색인 곳이 B의 왼쪽 아래에 있어요.","From above the short black edge is on the inside and the long grey edge is outside. The two connecting edges are also black on B’s lower-left panel.","从上看，较短的黑边在内，较长的灰边在外。B的左下侧面还用两条黑边把它们连起来。"),[271,476,431,598],
        [[[321,529],[347,529],[359,552],[346,574],[321,529]]])
    ],practice(tr("위아래 두 정육각형의 대응하는 꼭짓점을 하나씩 선분으로 이었어요. 두 정육각형과 이어 준 선분을 합쳐 선분이 몇 개예요?","Connect each vertex of one regular hexagon to the matching vertex of a second. Counting both hexagons and the connectors, how many segments are there?","两个正六边形的对应顶点逐一用线段连接。两个六边形的边和连接线一共有几条？"),18,tr("두 육각형의 변이 6개씩, 이어 준 선분도 6개라서 18개예요.","There are six edges in each hexagon and six connectors, for eighteen segments.","两个正六边形各有6条边，另有6条连接线，共18条。"))),
    lesson(22,"geometry","subtract-square-side-lengths-from-a-shared-total",tr("정사각형 변의 길이로 물음표 구하기","Find the missing length using square sides","利用正方形边长求问号"),tr("큰 정사각형의 한 변에서 아래에 남은 높이를 빼면 위의 작은 정사각형 변을 구할 수 있어요.","Subtract each lower gap from the big square’s side to find the small square above it.","用大正方形边长减去下方空出的高度，就得上方小正方形的边长。"),[
      step(tr("왼쪽과 오른쪽의 작은 정사각형 변은 6 cm와 13 cm예요","The left and right small squares measure 6 and 13 cm","左右小正方形的边长分别是6和13厘米"),
        tr("큰 정사각형의 높이는 28 cm예요. 왼쪽 작은 정사각형 아래는 22 cm, 오른쪽 아래는 15 cm이므로 위쪽 길이는 각각 6 cm와 13 cm예요.","The large square is 28 cm high. The gaps of 22 cm and 15 cm leave sides of 6 cm and 13 cm for the left and right squares.","大正方形高28厘米。左下空出22厘米、右下空出15厘米，因此左右小正方形边长为6和13厘米。"),[258,233,443,391],
        [line(282,250,282,288),line(414,250,414,309)],["28 − 22 = 6","28 − 15 = 13"]),
      step(tr("가운데 변을 구해 28 cm에서 빼요","Find the middle side, then subtract it from 28 cm","求中间的小正方形边长，再从28厘米中减去"),
        tr("윗변을 세 정사각형이 나누어 써요. 가운데 정사각형 변은 28−6−13＝9 cm예요. 아래의 물음표는 28−9＝19 cm예요.","The three squares fill the top edge. The middle side is 28−6−13＝9 cm, leaving 28−9＝19 cm below it.","三个小正方形铺满上边。中间边长28−6−13＝9厘米，下方为28−9＝19厘米。"),[254,229,439,413],
        [line(317,249,366,249),line(344,305,344,397)],["28 − 6 − 13 = 9","28 − 9 = 19"])
    ],practice(tr("큰 정사각형의 한 변이 24 cm예요. 윗변을 따라 놓인 세 작은 정사각형의 왼쪽과 오른쪽 변이 각각 5 cm, 11 cm예요. 가운데 작은 정사각형의 아래에서 큰 정사각형의 밑변까지는 몇 cm인가요?","Three small squares fill the top edge of a 24 cm square. The left and right ones have sides of 5 cm and 11 cm. How far is it from the bottom edge of the middle small square to the bottom of the large square?","大正方形边长24厘米。三个小正方形排满上边，左边和右边的边长分别为5和11厘米。中间小正方形的底边离大正方形底边多少厘米？"),16,tr("가운데 변은 24−5−11＝8 cm라 아래에 24−8＝16 cm가 남아요.","The middle side is 24−5−11＝8 cm, leaving a gap of 24−8＝16 cm.","中间边长24−5−11＝8厘米，所以间距为24−8＝16厘米。"))),
    lesson(23,"number","prove-minimum-then-build-a-flip-sequence",tr("한 번에 뒤집을 수 있는 수와 실제 순서 비교하기","Show the minimum and construct the flips","先求次数下界，再给出实际翻法"),tr("한 번에 세 개만 뒤집을 수 있을 때, 모두 흰색 또는 모두 검은색이 되려면 최소 몇 개가 바뀌어야 하나요?","How many tokens must change to become all white or all black? Compare that with three per turn.","全部变白或全部变黑至少要改变几枚？与每次只能翻3枚比较。"),[
      step(tr("한 번으로는 모두 같은 색이 될 수 없어요","One turn cannot make a single colour","翻一次不能变成同一种颜色"),
        tr("모두 흰색이 되려면 검정 4개, 모두 검은색이 되려면 흰색 5개가 바뀌어야 해요. 한 번에 세 개만 뒤집을 수 있으므로 적어도 두 번이 필요해요.","All white requires changing four black tokens. All black requires changing five white ones. Each turn changes only three, so at least two turns are needed.","全白要变4枚黑色，全黑要变5枚白色。一次只能翻3枚，至少需要两次。"),[171,310,547,373],
        [rect(171,315,328,364),rect(331,315,535,364)],["3 < 4","3 < 5"]),
      step(tr("검정 두 개와 흰색 한 개를 먼저 뒤집어요","Flip two black tokens and one white token first","先翻两枚黑色和一枚白色"),
        tr("검정 수가 4−2＋1＝3개로 줄어요. 두 번째에 그 검정 세 개를 모두 뒤집으면 흰색 아홉 개가 돼요.","The black count becomes 4−2＋1＝3. On turn two, flip those three to make all nine tokens white.","黑色变成4−2＋1＝3枚。第二次把这3枚黑色都翻白，9枚就都是白色。"),[173,311,548,375],
        [rect(211,315,289,363),rect(331,315,368,362)],["4 − 2 + 1 = 3","3 − 3 = 0"])
    ],practice(tr("동전 7개 중 앞면이 4개, 뒷면이 3개예요. 한 번에 동전 두 개를 뒤집어요. 모두 뒷면이 되려면 최소 몇 번 뒤집어야 하나요?","Seven coins show four heads and three tails. Flip exactly two coins each turn. What is the fewest turns needed to make every coin show tails?","7枚硬币中，4枚正面朝上，3枚反面朝上。每次翻两枚。至少几次能让它们都反面朝上？"),2,tr("앞면 네 개를 모두 바꿔야 하므로 두 개씩 두 번 뒤집어요.","All four heads must change. Flip two of them on each of two turns.","4枚正面都要翻，每次翻两枚，至少两次。"))),
    lesson(24,"algebra","add-balanced-scales-and-cancel-equal-shapes",tr("두 저울의 양쪽을 더하고 같은 무게 덜어내기","Add the balanced scales and cancel equal shapes","把平衡的两组相加，再从两边去掉相同的形状"),tr("위 두 저울을 합친 다음 양쪽에서 공통으로 있는 도형을 하나씩 덜어내세요.","Combine the two top scales, then remove matching shapes from both sides.","把上方两架天平的左右分别相加，再从两边减去相同的形状。"),[
      step(tr("평형인 두 저울을 합쳐도 평형이에요","Adding the two balanced scales preserves balance","两架平衡的天平合起来仍然平衡"),
        tr("왼쪽에는 화살표 하나, 삼각형 하나, 네모 세 개가 있어요. 오른쪽에는 네모 하나, 삼각형 두 개, 동그라미 세 개가 있어요.","After combining, the left has an arrow, a triangle and three squares. The right has a square, two triangles and three circles.","相加后，左边有1个箭头、1个三角形和3个方形，右边有1个方形、2个三角形和3个圆。"),[226,222,452,402],
        [rect(230,225,445,391)],["↑ + △ + 3□ = □ + 2△ + 3○"]),
      step(tr("양쪽에서 네모와 삼각형을 하나씩 빼요","Remove one square and one triangle on each side","两边各减去1个方形和1个三角形"),
        tr("왼쪽에는 셋째 저울의 화살표 하나와 네모 두 개가 남아요. 오른쪽에는 삼각형 하나와 동그라미 세 개가 남으므로 C와 균형이 맞아요.","The left now matches the third scale: an arrow and two squares. The right has one triangle and three circles, which is C.","左边只剩一个箭头和两个方形，正是第三架天平的左边。右边剩一个三角形和三个圆，对应C。"),[232,401,451,472],
        [rect(235,409,285,448),rect(417,422,437,449)],["↑ + 2□ = △ + 3○"])
    ],practice(tr("저울 한쪽에 네모 하나와 동그라미 두 개, 다른 쪽에 네모 하나와 세모 하나를 올렸더니 평형이에요. 세모 하나와 같은 무게의 동그라미는 몇 개예요?","A square and two circles balance a square and a triangle. How many circles weigh as much as one triangle?","1个方形和2个圆与1个方形和1个三角形平衡。1个三角形与几个圆一样重？"),2,tr("양쪽에서 네모 하나를 빼면 동그라미 두 개와 세모 하나가 같아요.","Remove one square from each side. Two circles balance one triangle.","两边各减去1个方形，得到2个圆等于1个三角形。"))),
lesson(25,"counting","assign-toppings-by-the-largest-flavour-group-first",tr("가장 많은 맛부터 토핑을 배정하기","Assign toppings to the largest flavour group first","先给份数最多的口味分配配料"),tr("같은 맛 네 개는 토핑 네 가지를 모두 한 번씩 써야 해요.","Four scoops of one flavour must use each of the four toppings once.","同一种口味有4份，就必须把四种配料各用一次。"),[
      step(tr("바닐라 네 개가 토핑을 종류마다 하나씩 써요","The four vanilla scoops use one of each topping","4份香草各用一种不同配料"),
        tr("같은 맛에 같은 토핑을 두 번 올릴 수 없어요. 바닐라에 네 종류를 하나씩 쓰면 우산 3개, 체리 2개, 웨이퍼 1개가 남고 초콜릿 조각은 남지 않아요.","A flavour cannot repeat a topping. The four vanilla scoops leave three umbrellas, two cherries, one wafer and no chocolate chip.","同一口味不能重复用同一种配料。四份香草各用一种后，剩3把小伞、2颗樱桃、1片威化，没有巧克力片。"),[225,327,505,438],
        [rect(294,344,366,426),rect(367,346,422,435),rect(424,347,457,426),rect(458,353,502,410)],["4 − 1 = 3","3 − 1 = 2","2 − 1 = 1"]),
      step(tr("초콜릿 맛에 남은 웨이퍼를 써야 해요","Chocolate must use the last wafer","巧克力口味必须用掉最后一片威化"),
        tr("초콜릿 맛은 세 개라 남은 세 종류를 모두 써야 해요. 마지막 웨이퍼가 초콜릿 맛에 들어가므로 레몬 맛과 웨이퍼는 함께 쓸 수 없어요.","The three chocolate scoops need all three remaining topping types. Chocolate uses the last wafer, leaving no wafer for lemon.","三份巧克力必须用尽剩下的三种配料。最后一片威化给了巧克力，柠檬就不能加威化。"),[74,636,395,845],
        [rect(76,766,338,801)])
    ],practice(tr("바닐라 세 개와 딸기 두 개가 있어요. 토핑은 체리 2개, 웨이퍼 2개, 초콜릿 조각 1개예요. 같은 맛에는 다른 토핑을 써야 할 때, 딸기에서 사용할 수 있는 토핑 종류는 몇 가지예요?","There are three vanilla and two strawberry scoops, with two cherries, two wafers and one chip. Scoops of the same flavour use distinct toppings. How many topping types can strawberry use?","有三份香草和两份草莓，配料为2颗樱桃、2片威化、1片巧克力。同种口味的配料必须不同。草莓能用几种配料？"),2,tr("바닐라가 세 종류를 한 번씩 써서 체리와 웨이퍼만 하나씩 남아요.","Vanilla uses all three types once, leaving one cherry and one wafer for strawberry.","香草把三种配料各用一次，剩下樱桃和威化各一份。"))),
    lesson(26,"number","bound-the-longest-run-by-the-units-digit",tr("일의 자리의 범위로 가장 긴 연속 구간 구하기","Use the units digit to bound the longest run","用个位的范围确定最长连续段"),tr("백의 자리는 적어도 1이고 십의 자리는 많아야 9예요. 일의 자리에 8이나 9가 올 수 있는지 확인해요.","The hundreds digit is at least 1 and the tens digit is at most 9. Check whether 8 or 9 can be the units digit.","百位至少为1，十位最多为9。先判断个位能否是8或9。"),[
      step(tr("일의 자리는 7 이하여야 해요","The units digit must be at most seven","个位最多是7"),
        tr("일의 자리가 8 이상이면 백의 자리와 더한 값은 9 이상이에요. 이 값보다 큰 십의 자리 숫자는 없어요.","With a units digit of 8 or more, adding the hundreds digit gives at least 9. The tens digit cannot be larger than that.","个位若不小于8，与百位相加至少是9，十位无法大于这个和。"),[39,240,666,347],
        [line(219,299,639,299)],["1 + 8 = 9"]),
      step(tr("190부터 197까지 여덟 수가 연속해요","190 to 197 form a run of eight","190到197是连续的8个数"),
        tr("일의 자리가 8이나 9인 수에서 끊기므로 0부터 7까지 최대 여덟 수예요. 백의 자리 1, 십의 자리 9를 쓰면 190부터 197까지 모두 조건에 맞아요.","A run breaks at units digit 8 or 9, so it can contain at most eight values, from 0 to 7. Hundreds digit 1 and tens digit 9 make 190 through 197 all work.","个位为8或9时连续段中断，故至多从0到7共8个数。百位1、十位9时，190至197都符合。"),[63,365,564,421],
        [rect(380,370,443,413)],["190, 191, …, 197"])
    ],practice(tr("백의 자리는 2, 십의 자리는 7이에요. 십의 자리 숫자가 백의 자리와 일의 자리 숫자의 합보다 큰 세 자리 수는 몇 개예요?","The hundreds digit is 2 and the tens digit is 7. How many units digits make the tens digit greater than the sum of the other two?","百位是2、十位是7。使十位大于百位与个位之和的三位数有几个？"),5,tr("2에 더해 7보다 작은 합을 만드는 일의 자리는 0, 1, 2, 3, 4예요. 다섯 개예요.","Two plus the units digit must be less than seven, allowing 0 through 4. There are five choices.","2加个位须小于7，个位可为0至4，共5个。"))),
    lesson(27,"number","use-the-complement-of-two-fractions",tr("나머지 비율로 이미 치른 경기 수 구하기","Use the remaining fraction to find games played","用剩余分数求已下的局数"),tr("이긴 경기와 진 경기의 비율을 더해 비긴 경기의 비율을 찾아요.","Add the win and loss fractions to find the fraction of draws.","把胜局和负局所占分数相加，求和棋占的分数。"),[
      step(tr("비긴 경기는 치른 경기의 6분의 1이에요","Draws are one sixth of the games played","和棋占已下局数的六分之一"),
        tr("이긴 경기는 절반, 진 경기는 3분의 1이므로 합은 6분의 5예요. 전체에서 빼면 비긴 경기는 6분의 1이에요.","Wins are one half and losses one third, totalling five sixths. The rest, one sixth, are draws.","胜局占二分之一，负局占三分之一，一共六分之五。剩下的六分之一是和棋。"),[44,288,668,410],
        [line(205,363,554,363)],["1/2 + 1/3 = 5/6","1 − 5/6 = 1/6"]),
      step(tr("12경기를 치렀고 3경기가 남았어요","Twelve games are played, leaving three","已下12局，还剩3局"),
        tr("6분의 1이 두 경기이므로 지금까지 12경기를 치렀어요. 예정된 15경기에서 12를 빼면 세 경기가 남아요.","If one sixth is two games, six sixths is twelve games. Of the fifteen scheduled, three are left.","六分之一是2局，所以已下12局。原定15局，还剩3局。"),[66,434,579,486],
        [rect(151,440,217,480)],["2 × 6 = 12","15 − 12 = 3"])
    ],practice(tr("지금까지 치른 경기 중 절반은 이기고 4분의 1은 졌어요. 나머지 네 경기에서 비겼어요. 모두 몇 경기를 치렀나요?","Half the games played were wins and one quarter losses. The remaining four were draws. How many games were played?","已下的棋局中一半胜，四分之一负，其余4局和棋。一共下了几局？"),16,tr("비긴 경기는 전체의 4분의 1이에요. 네 경기를 네 배 하면 16경기예요.","Draws are one quarter. Four quarters of four give sixteen games.","和棋占四分之一。4局乘4，一共16局。"))),
    lesson(28,"geometry","track-folded-paper-layers-by-columns",tr("종이를 접은 뒤 쌓이는 칸의 순서 찾기","Track the folded layers column by column","按列跟踪折纸后各格的叠放顺序"),tr("회색 칸부터 한 열을 읽어요. 바로 옆 열로 접혀 넘어갈 때 위아래 순서가 바뀌어요.","Start in the grey square and read one folded column. The next column reverses the vertical order.","从灰格开始读一列。折到相邻的列时，上下顺序反过来。"),[
      step(tr("왼쪽 열은 위에서 아래로 1, 2, 3이에요","The left column runs down from 1 to 3","左列从上到下是1、2、3"),
        tr("회색 칸이 가장 위이므로 그 칸이 1이에요. 그림의 가로 접는 선을 따라 첫 열을 펴서 읽으면 아래로 2, 3이 이어져요.","The grey square is on top and numbered 1. Unfolding the first column along the horizontal creases puts 2 and 3 below it.","灰格在最上面，编号为1。沿横折痕展开第一列，往下依次是2、3。"),[307,779,399,853],
        [line(335,795,335,833),line(335,833,331,826),line(335,833,339,826)],["1 → 2 → 3"]),
      step(tr("가운데 열은 아래에서 위로, 오른쪽 열은 다시 아래로 읽어요","Read the middle column up and the right column down","中列向上读，右列再向下读"),
        tr("접는 방향이 바뀌는 가운데 열은 아래에서 위로 4, 5, 6이에요. 오른쪽 열은 위에서 아래로 7, 8, 9예요. 따라서 a＝6, b＝4, c＝8이에요.","The fold reverses the middle column, so read 4, 5, 6 from bottom to top. The right column goes down as 7, 8, 9, giving a＝6, b＝4, c＝8.","折向反转，因此中列由下往上是4、5、6，右列由上往下是7、8、9。于是a＝6、b＝4、c＝8。"),[309,781,398,855],
        [[[335,833],[354,833],[354,795],[374,795],[374,833]]],["a = 6","b = 4","c = 8"])
    ],practice(tr("번호를 1부터 차례대로 넣어요. 첫 열을 위에서 아래로 4칸 채우고, 둘째 열은 아래에서 위로 4칸 채워요. 둘째 열의 맨 위 칸에는 어떤 수가 오나요?","Number a grid starting at 1. Fill the first column of four from top to bottom and the second column of four from bottom to top. What number goes at the top of the second column?","从1开始编号。第一列4格从上往下填，第二列4格从下往上填。第二列最上格是几？"),8,tr("첫 열이 1부터 4, 둘째 열이 아래에서 위로 5, 6, 7, 8이므로 맨 위는 8이에요.","The first column is 1 to 4. The second is 5, 6, 7, 8 from bottom to top, so the top is 8.","第一列是1至4，第二列从下往上是5、6、7、8，最上面是8。"))),
    lesson(29,"geometry","count-touches-within-and-between-ball-layers",tr("같은 층과 이웃한 층의 접점 세기","Count contacts within and between the layers","分别数同层和相邻层之间的接触点"),tr("한 층 안의 가로·세로 접점과 층이 다른 공끼리의 접점을 따로 세요.","Count horizontal and vertical neighbours in each layer, then contacts between neighbouring layers.","先数每层横向和纵向的接触点，再数相邻两层之间的接触点。"),[
      step(tr("같은 층에 있는 공의 접점은 16개예요","There are 16 contacts within layers","同层共有16个接触点"),
        tr("맨 아래 3×3에서 가로 6개와 세로 6개가 닿아요. 가운데 2×2에서는 가로 2개, 세로 2개가 닿아요. 맨 위는 공 하나라 같은 층 접점이 없어요.","The 3 by 3 base has six contacts along rows and six along columns. The 2 by 2 layer has two of each. The single top ball has no contact within its layer.","底层3×3，横向6个、纵向6个。中层2×2，横向2个、纵向2个。顶层只有一个球，没有同层接触点。"),[313,519,430,626],
        [line(347,562,408,562),line(349,546,349,604)],["6 + 6 + 2 + 2 = 16"]),
      step(tr("층 사이의 접점 20개를 더해요","Add 20 contacts between layers","再加相邻层之间的20个接触点"),
        tr("가운데 공 네 개는 각각 아래의 공 네 개와 닿고, 꼭대기 공은 가운데 공 네 개와 닿아요. 층 사이 16＋4＝20개를 더하면 모두 36개예요.","Each of the four middle balls touches four below it. The top ball touches four middle balls. Adding these 16 plus 4 interlayer contacts to 16 gives 36.","中层四个球各与下面4个球相接，顶球与中层4个球相接。层间16＋4＝20个，加上同层16个，共36个。"),[305,661,434,760],
        [rect(318,665,430,754),line(373,680,351,700),line(373,680,393,701),line(373,680,365,713)],["4 × 4 + 4 = 20","16 + 20 = 36"])
    ],practice(tr("아래층에 2×2로 공 네 개를 놓고 가운데에 공 하나를 얹어요. 위층 공은 아래 공 네 개에 모두 닿아요. 같은 층의 접점까지 합하면 몇 개예요?","Four balls form a 2 by 2 base. A ball centred above touches all four. Including the base contacts, how many contacts are there?","底层4个球排成2×2，上面中央放1个球，与下面4个球都相接。连同底层，共有几个接触点？"),8,tr("아래층 가로 두 곳과 세로 두 곳, 층 사이 네 곳을 더하면 8개예요.","There are two row and two column contacts in the base, plus four to the top, making eight.","底层横向2个、纵向2个，加上与顶球相接的4个，共8个。"))),
    lesson(30,"counting","follow-forced-bridges-in-a-once-only-route",tr("꼭 지나야 하는 다리로 다음 방향 찾기","Use forced bridges to find the next direction","利用必经的桥确定下一步方向"),tr("출발·도착이 아닌 섬에 다리가 두 개라면 들어갈 때와 나올 때 두 다리를 모두 써야 해요.","Any island other than the endpoints with only two bridges needs both, one to enter and one to leave.","起点和终点以外，只有两座桥的岛必须两桥都用，一进一出。"),[
      step(tr("두 다리뿐인 섬을 따라 초록 섬의 서쪽까지 와요","Forced bridges lead to the green island from the west","沿必经的桥从西侧到达绿岛"),
        tr("맨 왼쪽 위와 그 아래 섬은 다리가 두 개뿐이에요. 맨 위를 거쳐 둘째 줄의 짧은 길로 내려오면, 이미 지나간 섬에 다시 갈 수 없어서 초록 섬에는 왼쪽에서 들어와요.","The upper-left island and the one below it have only two bridges each. The forced chain runs across the top and back along row two, then enters the centre from the west; earlier islands cannot be revisited.","左上角和它下方的岛各只有两座桥。必经路先沿顶行，再从第二行折返。不能重访走过的岛，所以从西边进入绿岛。"),[265,585,407,718],
        [[[281,705],[281,678],[281,652],[281,625],[281,598],[308,598],[335,598],[362,598],[362,625],[335,625],[308,625],[308,652],[335,652]]]),
      step(tr("초록 섬 바로 아래의 가로길은 따로 이어져야 해요","The row below the centre needs its two horizontal bridges","绿岛下方的岛必须用左右两座桥"),
        tr("초록 섬 아래 줄에서 왼쪽 두 번째 섬은 아래로, 오른쪽 두 번째 섬은 위로 이어져요. 그 사이 섬은 가로 다리 두 개를 모두 써야 해서 초록 섬과 이어질 수 없어요.","On the row just below the centre, the second island from the left must join downwards, and the second from the right must join upwards. The island between them must use both horizontal bridges, so it cannot connect to the centre.","在绿岛下方那一行，从左数第二座岛必须向下接，从右数第二座岛必须向上接。夹在中间的岛必须用左右两座桥，不能再接绿岛。"),[266,586,406,718],
        [[[362,652],[362,678],[335,678],[308,678],[308,705]],line(329,662,340,673),line(340,662,329,673)]),
      step(tr("동쪽으로 가야 모든 섬을 한 번씩 지나가요","Go east to visit every island exactly once","向东走才能每座岛只到一次"),
        tr("서쪽과 북쪽은 이미 지난 쪽이고 남쪽 다리도 쓸 수 없어요. 동쪽으로 가서 아래를 돌아 오른쪽 줄을 올라가면 모든 섬을 한 번씩 지나 도착해요.","The west and north connect to islands already used, and the south bridge is ruled out. Go east, loop along the bottom, then climb the right column to the finish, using each island once.","西边和北边的岛都已走过，南边的桥也不能用。向东，绕过底行，再沿最右列向上到终点，正好每座岛一次。"),[265,585,410,720],
        [[[335,652],[362,652],[362,678],[335,678],[308,678],[308,705],[335,705],[362,705],[389,705],[389,678],[389,652],[389,625],[389,598]],line(357,648,362,652),line(357,656,362,652)])
    ],practice(tr("출발점과 도착점이 아닌 섬에 다리가 두 개뿐이에요. 모든 섬을 한 번씩 지나려면 이 섬에서 두 다리 중 몇 개를 써야 하나요?","An island that is neither the start nor the finish has exactly two bridges. A route must visit each island once. How many of that island’s bridges must it use?","一座非起点也非终点的岛只有两座桥。每座岛只走一次，应使用这座岛的几座桥？"),2,tr("한 다리로 들어오고 다른 다리로 나가야 하므로 두 개 모두 써요.","Use one bridge to enter and the other to leave, so both are needed.","一座桥进入，另一座离开，因此两座都用。")))
  ];
});
