(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2022Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const pageEnds = Array.from({ length: 24 }, (_, index) => index + 1);
  const answers = "ABCCEDACBCABEBEBBDEECBAD";
  const questionFrames = [
    [44,246,657,660], [44,246,657,651], [44,253,657,716], [44,246,657,718],
    [44,253,657,694], [44,253,657,758], [32,253,657,592], [44,253,657,701],
    [40,253,657,736], [40,253,657,783], [44,253,657,745], [32,253,657,763],
    [44,253,657,792], [44,253,657,735], [44,253,657,652], [44,253,657,739],
    [44,253,657,775], [40,253,657,724], [44,253,657,770], [44,253,657,775],
    [38,242,655,863], [44,253,657,673], [44,253,657,619], [44,253,657,754]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"geometry","trace-a-grid-route-with-six-moves",tr("격자에서 벌이 꽃까지 가는 길","Trace the bee's route to the flower","沿方格找蜜蜂到花朵的路线"),tr("벌이 있는 칸에서 꽃까지 오른쪽과 아래쪽으로 각각 몇 칸인지 세어요.","Count the columns and rows from the bee to the flower.","数一数蜜蜂到花朵要向右、向下各走几格。"),[
      step(tr("오른쪽 세 칸, 아래쪽 세 칸을 가야 해요","The bee needs three moves right and three down","蜜蜂需右移三格、下移三格"),
        tr("벌은 맨 위 왼쪽, 꽃은 맨 아래 오른쪽에 있어요. 시작 칸과 끝 칸의 가운데를 살펴보면 오른쪽으로 세 칸, 아래로 세 칸을 이동해야 해요.","The bee is in the top-left cell and the flower in the bottom-right cell. Their columns are three moves apart, and so are their rows.","蜜蜂在左上格，花朵在右下格。两格之间横向相差三格，纵向也相差三格。"),[267,307,440,480],
        [line(298,337,410,337),line(410,337,410,449)],["3 + 3 = 6"]),
      step(tr("A의 화살표를 하나씩 따라가요","Follow the arrows in A one by one","依次沿A的箭头走"),
        tr("오른쪽, 아래, 오른쪽, 아래, 아래, 오른쪽 순서로 움직여요. 오른쪽 세 번과 아래 세 번을 모두 이동하면 꽃이 있는 칸에 닿아요.","Go right, down, right, down, down, right. The three right moves and three down moves reach the flower.","依次右、下、右、下、下、右。共向右三次、向下三次，正好到花朵所在格。"),[266,308,440,480],
        [[[298,337],[335,337],[335,375],[373,375],[373,412],[373,449],[410,449]]])
    ],practice(tr("벌이 오른쪽으로 두 칸, 아래쪽으로 네 칸 이동해야 해요. 한 번에 한 칸씩 움직이면 최소 몇 번 움직여야 하나요?","The bee must move two cells right and four cells down. Moving one cell at a time, how many moves are needed at least?","蜜蜂需要向右两格、向下四格。每次只走一格，最少要走几次？"),6,tr("두 방향의 횟수를 더하면 2＋4＝6번이에요.","Add the moves in both directions: 2＋4＝6.","两方向的步数相加，2＋4＝6次。"))),
    lesson(2,"geometry","trace-a-beam-one-reflection-at-a-time",tr("거울에서 꺾이는 빛을 따라가기","Follow the beam one reflection at a time","逐次追踪光线在镜面上的反射"),tr("첫 그림을 참고해 빛이 거울에 닿을 때마다 방향을 바꿔요.","Use the first drawing to see how the mirrors change the beam's direction.","参照第一幅图，判断光线每次碰到镜子后的方向。"),[
      step(tr("왼쪽을 돌아 가운데 위쪽으로 와요","The beam turns around the left side","光线从左侧绕到中间上方"),
        tr("왼쪽에서 들어온 빛은 첫 거울에서 아래로 꺾여요. 아래쪽 왼쪽 거울에서는 오른쪽으로, 아래쪽 가운데 거울에서는 위쪽으로 꺾여요.","The beam enters from the left, turns down, then right at the lower-left mirror. At the lower-middle mirror it turns up.","光线从左进入，先向下，在左下镜面转向右，再在下方中间的镜面转向上。"),[361,321,540,471],
        [[[369,353],[409,353],[409,395],[450,395],[450,353]]]),
      step(tr("오른쪽을 돌아 B로 나가요","The beam loops to the right and exits at B","光线绕过右侧，从B射出"),
        tr("가운데 위 거울에서 오른쪽으로 가요. 오른쪽 위에서 아래, 오른쪽 아래에서 왼쪽으로 꺾이면 가운데 아래 거울을 다시 만나요. 이번에는 아래로 꺾여 B로 나가요.","The top-middle mirror sends the beam right, then the right-hand mirrors turn it down and left. Back at the lower-middle mirror, it now turns down and exits at B.","上方中间的镜面让光线向右，右上、右下的镜面使它先向下再向左。回到下方中间的镜面时，这次向下反射，从B射出。"),[361,321,541,470],
        [[[450,353],[491,353],[491,395],[450,395],[450,438]]])
    ],practice(tr("같은 거울은 오른쪽으로 가는 빛을 아래로 꺾어요. 이번에는 빛이 거울 아래에서 위로 들어와요. 왼쪽으로 꺾이면 1, 오른쪽으로 꺾이면 2를 쓰세요.","A mirror turns a rightward beam down. This time the beam approaches the same mirror from below. Enter 1 for an outgoing beam to the left or 2 for one to the right.","同一面镜子把向右的光反射向下。这次光线从下方向上射到镜面。向左射出填1，向右射出填2。"),1,tr("빛의 출발점과 도착점을 뒤집어 보면 같은 길을 왼쪽으로 따라가요.","Reversing the first path sends the incoming beam back to the left.","沿原路线反向走，就会向左射出。"))),
    lesson(3,"counting","find-the-coin-in-the-overfull-row-and-column",tr("동전이 많은 행과 열에서 옮길 동전 찾기","Find the coin in the overfull row and column","从超额的行与列找要移动的硬币"),tr("동전이 세 개 있는 행과 열을 하나씩 찾아요.","Find the row and column that each contain three coins.","找出各有三枚硬币的一行与一列。"),[
      step(tr("다섯째 행과 첫째 열에 동전이 하나씩 많아요","The fifth row and first column each have an extra coin","第5行与第1列各多一枚硬币"),
        tr("맨 아래 행에 C, E와 동전 하나가 더 있어요. 맨 왼쪽 열에는 A, B, C 세 동전이 있어요. 두 곳에서 동시에 하나씩 줄여야 해요.","The bottom row contains C, E and another coin. The left column contains A, B and C. One coin must be removed from both at the same time.","最下行有C、E和另一枚硬币。最左列有A、B、C。要让这行和这列同时各少一枚。"),[251,329,455,530],
        [rect(261,486,445,521),rect(261,337,298,521)]),
      step(tr("교차하는 칸의 C를 빈칸으로 옮겨요","Move coin C from the intersection to the empty cell","移动交叉处的C到空位"),
        tr("두 줄이 만나는 곳의 C를 네 번째 행, 두 번째 열에 놓아요. 동전이 하나뿐이던 그 행과 열에 하나가 더해져 모든 행과 열에 두 개씩 있어요.","Move C from the intersection to row four, column two. Those lines each had one coin, so every row and column now has two.","把交叉处的C移到第4行第2列。该行与该列原来各只有一枚，加上后每行每列都恰好两枚。"),[251,329,454,530],
        [rect(261,487,296,520),rect(298,450,333,485),[[279,503],[315,469]],[[305,470],[315,469],[315,479]]])
    ],practice(tr("각 행과 열에 동전이 두 개씩 있어야 해요. 한 행과 한 열에만 동전이 세 개 있어요. 두 줄이 만나는 칸에 동전이 있다면 두 줄의 개수를 함께 줄이려면 최소 몇 개를 옮기나요?","Each row and column needs two coins. One row and one column each have three. Their intersection contains a coin. What is the fewest coins to move to reduce both counts?","每行每列应各有两枚硬币。只有一行与一列各有三枚，交叉格有硬币。要同时减少这两处的数量，最少移动几枚？"),1,tr("두 줄의 교차점에서 하나를 빼면 각각 한 개씩 줄어요.","Move the coin at the intersection to reduce both counts by one.","移开交叉点的一枚，两处各少一枚。"))),
    lesson(4,"counting","remove-the-boxes-that-block-a-lid",tr("아래 상자를 막는 상자 세기","Count the boxes blocking the bottom lid","数出挡住底层箱盖的盒子"),tr("기차 상자의 뚜껑에 닿은 상자를 찾고, 그 위에 무엇이 놓였는지 봐요.","Find the boxes resting on the train box, then see what rests on them.","先找压住火车箱的盒子，再观察它们上面还有哪些盒子。"),[
      step(tr("기차 상자 위를 큰 상자 두 개가 막아요","Two large boxes block the train lid","两个大盒子挡住火车箱盖"),
        tr("기차 상자 위에 인형 상자와 이불 상자가 걸쳐 있어요. 두 상자를 치워야 뚜껑을 열 수 있어요.","The stuffed-animal box and the bedding box sit across the train lid. Both must be moved to open it.","玩偶箱与被子箱搭在火车箱盖上。两箱都须移开才能开盖。"),[157,304,550,546],
        [rect(170,395,300,478),rect(321,398,450,480)]),
      step(tr("그 위의 세 상자까지 모두 다섯 개예요","Three boxes on top make five altogether","上面还有三个，共要移五个"),
        tr("큰 두 상자를 꺼내려면 위의 책, 악보, 보드게임 상자를 먼저 치워요. 옆의 퍼즐·책 상자와 아래의 옷·CD 상자는 그대로 두면 돼요. 옮기는 상자는 다섯 개예요.","First move the upper book, music and board-game boxes. Then move the two large boxes. The boxes beside and below them can stay, so five moves suffice.","先移上面的书箱、乐谱箱与桌游箱，再移两个大盒子。旁边与下方的盒子无需移动，因此共五个。"),[160,308,549,546],
        [rect(194,331,247,395),rect(269,351,351,394),rect(422,328,499,393)],["3 + 2 = 5"])
    ],practice(tr("열고 싶은 상자 위에 큰 상자 하나가, 그 위에 작은 상자 두 개가 놓여 있어요. 뚜껑을 열려면 상자를 최소 몇 개 옮겨야 하나요?","One large box sits on a lid you want to open. Two small boxes sit on the large one. What is the fewest boxes you must move?","要打开的箱盖上有一个大盒子，大盒子上又有两个小盒子。至少要移几个盒子？"),3,tr("위의 작은 상자 두 개와 큰 상자 하나를 옮기므로 세 개예요.","Move both small boxes, then the large box, for three in total.","先移两个小盒子，再移一个大盒子，共三个。"))),
    lesson(5,"number","count-moves-in-equal-distance-groups",tr("되풀이되는 세 번의 뛰기로 전체 횟수 세기","Count jumps in repeated groups of three","按重复的三次跳跃数总次数"),tr("크게 한 번, 작게 두 번 뛰는 동안 몇 칸 움직이는지 세어요.","Count the distance covered by one big jump and two small jumps.","数一数一次大跳、两次小跳共前进几格。"),[
      step(tr("세 번 뛰면 네 칸을 가요","Three jumps cover four spaces","跳三次共前进四格"),
        tr("큰 뛰기는 0에서 2까지 두 칸이에요. 작은 뛰기는 2에서 3, 3에서 4까지 한 칸씩이에요. 이렇게 세 번 뛰는 것이 한 묶음이에요.","The big jump from 0 to 2 covers two spaces. The small jumps from 2 to 3 and 3 to 4 each cover one. These three jumps form one group.","从0到2的大跳跨两格。2到3、3到4的小跳各跨一格。这三次跳跃是一组。"),[158,344,550,437],
        [line(181,405,349,405)],["2 + 1 + 1 = 4"]),
      step(tr("열여섯 칸은 네 묶음이라 열두 번 뛰어요","Four groups reach 16 in twelve jumps","四组到16，一共跳十二次"),
        tr("묶음이 끝나는 곳은 4, 8, 12, 16이에요. 네 묶음에 뛰기가 세 번씩 들어가서 모두 열두 번이에요.","The groups end at 4, 8, 12 and 16. Four groups with three jumps each make twelve jumps.","每组落在4、8、12、16。四组各跳三次，共十二次。"),[65,590,647,701],
        [rect(536,600,641,691)],["16 ÷ 4 = 4","4 × 3 = 12"])
    ],practice(tr("큰 뛰기 한 번과 작은 뛰기 두 번으로 네 칸을 가요. 0에서 같은 방법으로 20까지 가려면 몇 번 뛰나요?","One large jump and two small jumps cover four spaces. Using the same pattern, how many jumps take you from 0 to 20?","一次大跳加两次小跳共前进四格。用同样规律从0到20，要跳几次？"),15,tr("20칸은 다섯 묶음이고 한 묶음은 세 번이라 5×3＝15번이에요.","Twenty spaces make five groups of three jumps, giving fifteen.","20格分成五组，每组三次，共十五次。"))),
    lesson(6,"counting","reject-puzzle-pieces-with-equal-touching-numbers",tr("서로 닿는 숫자를 비교해 퍼즐 조각 고르기","Choose a puzzle piece by checking touching numbers","比较共边数字来选拼片"),tr("모서리만 닿는 칸은 건너뛰고, 변이 맞닿는 칸을 비교해요.","Compare cells that share a side. Ignore cells that only meet at a corner.","只比较共边的方格，角碰角的不算。"),[
      step(tr("퍼즐 자리 둘레의 수를 확인해요","Read the numbers along the gap","看缺口周围的数字"),
        tr("빈칸의 꼭대기 위에 3이 있고, 가장 왼쪽 아래 빈칸 옆에는 1, 그 밑에는 4가 있어요. 빈칸 오른쪽 끝 위에는 2가 있어요. 변을 맞대는 수가 같은 조각을 빼요.","The gap touches a 3 above its top cell, a 1 left of its lower-left cell and a 4 below it. The rightmost gap cell has a 2 above it. Rule out pieces that repeat any touching value.","缺口的顶格上面是3，左下空格的左边是1、下边是4，最右空格上面是2。凡是共边数字相同的拼片都排除。"),[244,320,465,541],
        [rect(320,364,353,397),rect(286,431,320,464),rect(320,465,354,499),rect(387,397,420,431)]),
      step(tr("D의 숫자는 이웃과 모두 달라요","Every touching number differs for piece D","D拼片的共边数字都不同"),
        tr("D를 놓으면 위쪽에 2, 아래에 3·1·4가 와요. 빈칸 안에서도, 퍼즐과 맞닿는 변에서도 같은 수가 나란히 오지 않아요.","Piece D places 2 above 3, 1 and 4. No equal numbers share a side, either within the piece or where it meets the board.","拼片D上方填2，下方依次填3、1、4。不论拼片内部还是与原拼图相接处，共边数都不相同。"),[243,321,466,541],
        [[[320,397],[353,397],[353,431],[421,431],[421,464],[320,464],[320,397]]],[],[[337,421,"2"],[337,454,"3"],[371,454,"1"],[405,454,"4"]])
    ],practice(tr("빈칸의 왼쪽에는 1, 위에는 3, 아래에는 4가 있어요. 1부터 4까지 중에서 변이 닿는 숫자와 모두 다른 수는 무엇인가요?","An empty cell has 1 to its left, 3 above and 4 below. Which number from 1 to 4 differs from all three neighbours?","空格左边是1、上方是3、下方是4。在1到4中，哪个数与这三个邻格都不同？"),2,tr("1, 3, 4를 빼면 2만 남아요.","Eliminate 1, 3 and 4, leaving 2.","去掉1、3、4，只剩2。"))),
    lesson(7,"algebra","keep-both-sides-of-an-equality-balanced",tr("등식의 양쪽 차이를 같은 크기로 맞추기","Balance an equation by matching the difference","用相同的差保持等式平衡"),tr("2022는 2020보다 2 커요. 두 빈칸에 들어갈 수에는 어떤 차이가 필요할까요?","2022 is 2 more than 2020. What difference must the two missing numbers have?","2022比2020大2。两个空格里的数应相差多少？"),[
      step(tr("오른쪽 빈칸에 2 더 큰 수를 넣어요","The right box needs 2 more","右边空格里要填大2的数"),
        tr("처음에는 왼쪽이 오른쪽보다 2 커요. 등호의 양쪽이 같아지려면 오른쪽에 더하는 수가 왼쪽에 더하는 수보다 2 커야 해요.","The left starts 2 larger. To make the totals equal, add 2 more on the right than on the left.","左边起初大2。为了使两边相等，右边加的数要比左边加的数大2。"),[186,320,524,372],
        [rect(310,332,333,355),rect(481,332,505,355)],["2022 − 2020 = 2"]),
      step(tr("왼쪽에 3, 오른쪽에 5를 넣어 확인해요","Check 3 on the left and 5 on the right","左填3、右填5来验证"),
        tr("5는 3보다 2 커요. 2022에 3을 더하거나 2020에 5를 더하면 양쪽 모두 2025예요.","Five is two more than three. Adding 3 to 2022 or 5 to 2020 gives 2025 on both sides.","5比3大2。2022加3，2020加5，两边都得2025。"),[185,320,527,374],
        [rect(310,332,333,355),rect(481,332,505,355)],["2022 + 3 = 2020 + 5"],[[322,351,"3"],[494,351,"5"]])
    ],practice(tr("31＋4＝29＋□가 되려면 빈칸에 어떤 수를 써야 하나요?","What number makes 31＋4＝29＋□ true?","要使31＋4＝29＋□成立，空格应填几？"),6,tr("31은 29보다 2 크니까 29에는 4보다 2 큰 6을 더해야 해요.","Since 31 is 2 more than 29, add 2 more than 4 to 29: add 6.","31比29大2，所以29要加比4大2的6。"))),
    lesson(8,"geometry","separate-visible-footprints-from-hidden-supports",tr("탑을 바로 위에서 보이는 모양 찾기","Find the tower's view from directly above","找出从正上方看到的塔形"),tr("탑을 바로 위에서 보면 위에 덮인 조각의 모서리는 보이지 않아요.","From overhead, any edge covered by a higher piece is hidden.","从正上方看，被上层盖住的边看不到。"),[
      step(tr("보이는 네모의 테두리를 차례로 찾아요","Find the outlines of the visible squares","依次找看得见的正方形轮廓"),
        tr("맨 아래 큰 판, 그 위에서 넓게 나온 판, 맨 위의 작은 기둥 윗면이 보여요. 판 사이를 받치는 블록은 위에 있는 판이 가려요.","You see the lowest broad plate, the raised wide plate and the tiny top of the pillar. The raised plate hides the supports below it.","能看到底下的大板、上面较宽的板和顶端小柱的顶面。中间的支撑块被上板盖住。"),[284,324,464,455],
        [[[298,432],[404,432],[452,386]],[[321,385],[392,385],[419,356]],[[363,340],[378,340],[382,334]]]),
      step(tr("테두리는 큰 것부터 세 겹이에요","Three outlines remain visible","共有三层可见轮廓"),
        tr("바로 위에서 보면 큰 네모 안에 중간 네모, 그 안에 작은 네모가 보여요. 가려진 받침의 윤곽은 세지 않아서 C가 돼요.","From directly above, the large square contains a medium square, and the medium square contains a small one. The hidden supports add no outline, giving C.","从正上方看，大正方形内是中正方形，再里面是小正方形。被遮住的支撑块没有轮廓，所以选C。"),[298,549,410,702],
        [rect(320,612,389,681),rect(332,624,378,669),rect(349,641,360,652)])
    ],practice(tr("큰 정사각형 판 위에 가려지는 받침을 두고, 그 위에 작은 정사각형 판을 올렸어요. 바로 위에서 볼 때 네모의 테두리는 몇 개 보이나요?","A smaller square plate rests above a larger one on a hidden support. How many square outlines are visible directly from above?","大正方形板上有一个被遮住的支撑，上托小正方形板。从正上方能看到几个正方形轮廓？"),2,tr("두 판의 가장자리만 보여서 큰 네모와 작은 네모 두 개예요.","Only the edges of the two plates are visible: one large square and one small square.","只能看到两块板的边，所以有一个大正方形和一个小正方形，共两个。"))),
    lesson(9,"counting","update-the-order-after-each-overtake",tr("추월할 때마다 자동차 순서 다시 쓰기","Update the car order after each overtake","每次超车后更新汽车顺序"),tr("다음 차를 고르기 전에 바로 앞 추월로 바뀐 순서를 확인해요.","Before choosing the next car, write down the updated order.","先记录刚超车后的顺序，再找下一辆车。"),[
      step(tr("먼저 5번, 그다음 3번이 앞으로 가요","Car 5 moves up, then car 3","先是5号，再是3号向前超车"),
        tr("처음 맨 뒤의 5번은 4번과 3번을 앞질러요. 그 뒤 순서는 1·2·5·3·4예요. 이제 뒤에서 둘째인 3번이 5번과 2번을 앞질러요.","The last car, 5, passes 4 and 3. The order becomes 1, 2, 5, 3, 4. Then car 3 is second from last and passes 5 and 2.","末尾的5号超过4号与3号，顺序变为1、2、5、3、4。此时倒数第二是3号，它再超过5号、2号。"),[80,387,631,486],
        [line(581,481,391,481),[[399,476],[391,481],[399,485]]],["1, 2, 5, 3, 4","1, 3, 2, 5, 4"]),
      step(tr("가운데 2번을 맨 앞으로 보내요","Move the middle car, 2, all the way to the front","让中间的2号超过前两辆"),
        tr("1·3·2·5·4에서 가운데 차는 2번이에요. 2번이 앞의 3번과 1번을 지나면 2·1·3·5·4가 돼요.","After 1, 3, 2, 5, 4, the middle car is 2. It passes 3 and 1, leaving 2, 1, 3, 5, 4.","顺序为1、3、2、5、4时，中间是2号。它超过3号、1号后，变为2、1、3、5、4。"),[65,633,642,734],
        [rect(185,642,288,731)],["2, 1, 3, 5, 4"])
    ],practice(tr("차가 앞에서부터 1·2·3·4 순서예요. 4번이 앞 차 두 대를 앞지른 뒤, 맨 뒤인 차가 앞 차 한 대를 앞질러요. 마지막에 맨 뒤 차는 몇 번인가요?","Cars are ordered 1, 2, 3, 4 from the front. Car 4 passes two cars. The car now last then passes one car. What is the final last car number?","汽车从前到后是1、2、3、4。4号超过两辆，随后现在最后的车超过一辆。最后一辆是几号？"),2,tr("먼저 1·4·2·3이 되고, 3번이 2번을 앞지르면 맨 뒤가 2번이에요.","The order first becomes 1, 4, 2, 3. Then 3 passes 2, leaving 2 at the back.","先变成1、4、2、3；3号再超过2号，最后是2号。"))),
    lesson(10,"number","find-a-missing-pair-from-a-total",tr("전체 나이의 합에서 알려진 합을 빼기","Subtract the known sum to find the missing pair","从总年龄中减去已知的和，找剩下的两只"),tr("여섯 캥거루의 나이를 모두 더하고 네 캥거루의 합을 빼요.","Add all six ages and subtract the sum of the four known ages.","先加六只袋鼠的年龄，再减去四只的年龄和。"),[
      step(tr("나머지 두 캥거루의 나이 합은 13이에요","The remaining two ages add to 13","其余两只的年龄和是13"),
        tr("나이를 모두 더하면 35예요. 네 캥거루의 합 22를 빼면 나머지 두 캥거루의 합은 13이에요.","The six ages total 35. Subtracting 22 leaves 13 for the other two.","六只的年龄总和为35。减去四只的22，另外两只年龄和为13。"),[243,331,514,567],
        [rect(249,338,505,558)],["2 + 4 + 5 + 6 + 8 + 10 = 35","35 − 22 = 13"]),
      step(tr("5와 8을 더하면 13이에요","Five and eight add to 13","5与8相加得13"),
        tr("6과 7처럼 합이 13인 수가 있어도, 주어진 나이에서 둘 다 찾아야 해요. 그림의 나이 중 13이 되게 더할 수 있는 것은 5와 8뿐이에요.","Both numbers must be among the pictured ages. For instance, 6 and 7 sum to 13 but there is no 7. The pictured pair is 5 and 8.","两个数都要在图中的年龄里。6加7也为13，但没有7岁。图中符合的只有5与8。"),[242,332,514,567],
        [rect(413,398,442,428),rect(354,519,383,550)],["5 + 8 = 13"])
    ],practice(tr("2, 4, 7, 9를 모두 더한 값에서 13을 빼요. 남은 두 수의 합은 얼마인가요?","Add 2, 4, 7 and 9. Subtract 13, the sum of two of them. What is the sum of the other two?","2、4、7、9的总和减去其中两数的和13，另外两数的和是多少？"),9,tr("네 수의 합은 22라 22−13＝9예요.","The four total 22, and 22−13＝9.","四数总和为22，22−13＝9。"))),
    lesson(11,"counting","assign-unique-cards-before-using-negative-clues",tr("딱 한 장인 엽서부터 친구에게 연결하기","Assign the unique postcards first","先分配线索唯一的明信片"),tr("강아지 그림과 캥거루 그림은 각각 한 장뿐이에요.","Only one card has a dog and only one has kangaroos.","画狗的只有一张，画袋鼠的也只有一张。"),[
      step(tr("캥거루와 강아지, 곤충 두 마리부터 찾아요","Start with the kangaroos, the dog and the two insects","先找袋鼠、狗与两只昆虫"),
        tr("캥거루 B는 라에드, 강아지 E는 오마르에게 갔어요. 이제 그림에 살아 있는 것이 정확히 두 개인 카드는 곤충 두 마리의 C뿐이라 사이드가 받았어요.","Raed has the kangaroos in B and Omar has the dog in E. Of the unassigned cards, only C has exactly two living things, the insects, so it went to Saeed.","拉伊德拿袋鼠B，奥马尔拿狗E。其余牌中，只有C恰有两个生物，即两只昆虫，所以赛义德拿C。"),[61,611,651,743],
        [rect(186,620,288,737),rect(304,620,405,737),rect(538,620,641,737)]),
      step(tr("오리가 없는 A가 칼리드의 엽서예요","Khalid gets A, the remaining card without ducks","哈立德拿没有鸭子的A"),
        tr("남은 A와 D에는 둘 다 해가 있어요. 칼리드는 오리가 없는 그림을 받았으므로 오리가 여럿 그려진 D 대신 A를 받아요. D는 바셀의 엽서예요.","Both remaining cards A and D show the sun. Khalid's card has no ducks, so he gets A. The duck card D goes to Basel.","剩下A与D都有太阳。哈立德的卡上没有鸭子，所以拿A。有鸭子的D归巴塞尔。"),[61,609,647,743],
        [rect(67,617,171,737),rect(420,617,523,737)])
    ],practice(tr("고양이, 새, 꽃 그림이 한 장씩 있어요. 민아는 고양이를 받고 주원은 새를 받지 않았어요. 주원의 그림이 꽃이면 1, 새이면 2를 쓰세요.","One card shows a cat, one a bird and one a flower. Mina got the cat and Juwon did not get the bird. Enter 1 if Juwon got the flower or 2 if Juwon got the bird.","猫、鸟、花的卡片各一张。敏雅拿了猫，周元没拿鸟。周元拿花填1，拿鸟填2。"),1,tr("고양이 카드가 이미 나갔고 새는 받지 않았으므로 꽃이에요.","The cat has been assigned and Juwon did not get the bird, so Juwon got the flower.","猫已分走，周元又没拿鸟，因此拿花。"))),
    lesson(12,"algebra","correct-the-cell-at-a-mismatched-row-and-column",tr("합이 다른 행과 열이 만나는 칸 고치기","Correct the intersection of the mismatched row and column","改正异常行与列的交叉格"),tr("세 행과 세 열을 각각 더해 어느 줄에서 합이 달라지는지 확인해요.","Add each row and column to locate the totals that differ.","分别求每行每列的和，找哪两处不同。"),[
      step(tr("둘째 행과 첫째 열만 16이에요","Only row two and column one add to 16","只有第二行与第一列的和是16"),
        tr("행의 합은 위부터 15, 16, 15예요. 열의 합은 왼쪽부터 16, 15, 15예요. 합이 1 큰 줄이 한 행과 한 열에 나타나요.","The row sums are 15, 16, 15. The column sums are 16, 15, 15. One row and one column are too high by one.","行和依次为15、16、15，列和依次为16、15、15。恰有一行和一列各大1。"),[290,370,427,507],
        [rect(298,417,409,455),rect(298,380,335,491)],["15, 16, 15","16, 15, 15"]),
      step(tr("두 줄이 만나는 칸의 3을 2로 고쳐요","Change the 3 at the intersection to 2","把交叉格的3改为2"),
        tr("두 줄이 만나는 칸의 수만 한 칸 고쳐 두 합을 함께 바꿀 수 있어요. 그 칸은 3이고, 1 줄여서 2로 고치면 두 줄의 합 모두 15가 돼요.","Only the intersection can change both totals at once. It contains 3. Changing it to 2 lowers both sums to 15.","只有交叉格能同时改变两处的和。该格原为3，改成2后，两处的和都变为15。"),[290,372,427,508],
        [rect(299,417,335,454)],["3 − 1 = 2"])
    ],practice(tr("표의 행과 열의 목표 합은 12예요. 둘째 행과 첫째 열만 각각 14이고, 만나는 칸에는 6이 있어요. 이 칸을 어떤 수로 고쳐야 하나요?","The target for each row and column is 12. Only row two and column one sum to 14, and their intersection contains 6. What should replace it?","表格每行每列的目标和为12。只有第2行与第1列为14，交叉格填6。应把6改成几？"),4,tr("두 줄의 합이 2씩 크니까 만나는 칸에서 2를 빼 4로 고쳐요.","Both totals are 2 too high. Replace the shared 6 with 4.","两处各大2，把共同格的6减2，改为4。"))),
    lesson(13,"counting","unfold-and-count-the-double-dot-border",tr("접힌 카펫을 펴 두 줄 테두리의 점 세기","Unfold the carpet and count the double border","展开地毯，数两行宽边框上的点"),tr("오른쪽 세로줄에서 점이 몇 개 보이나요? 카펫은 정사각형이에요.","Count the dots on the right edge. The carpet is square.","数右边一列有几个点。地毯是正方形。"),[
      step(tr("한 줄에 점이 여섯 개예요","There are six dots along a full edge","完整的一边有六个点"),
        tr("오른쪽 끝에 점이 여섯 개 보여요. 정사각형의 네 변을 따라 똑같이 점이 놓여 있어서, 카펫을 펼친 위·아래 줄에도 각각 여섯 개가 있어요.","Six dots are visible down the right edge. The pattern is the same along every side of the square, so the unfolded top and bottom rows also have six dots each.","右边一列看得到六个点。正方形四边的点一样，展开后最上与最下各有六个。"),[270,374,422,553],
        [line(399,405,399,529)],["6"]),
      step(tr("가운데 두 줄에는 네 개씩 있어요","The two middle rows have four dots each","中间两行各有四个点"),
        tr("위쪽과 아래쪽의 두 줄씩은 끝까지 점이 있어요. 가운데 두 줄은 양옆의 점 두 개씩만 있어요. 여섯 개가 있는 줄 네 개와 네 개가 있는 줄 두 개를 더하면 32개예요.","The top two and bottom two rows are full. Each of the two middle rows has two dots on each side. Four rows of six and two rows of four make 32.","最上两行和最下两行全有点。中间两行各只有左右两边的两点。四行各六点、两行各四点，共32点。"),[271,375,422,553],
        [line(319,405,398,405),line(343,430,398,430),line(356,504,398,504),line(351,529,398,529)],["4 × 6 + 2 × 4 = 32"])
    ],practice(tr("5×5 표에서 바깥쪽 한 줄에만 점을 하나씩 찍어요. 모서리 점을 두 번 세지 않으면 점은 몇 개인가요?","Put a dot in each outermost cell of a 5-by-5 square. How many dots are there if each corner is counted once?","5乘5方格中，只给最外圈各格点一个点。角落不重复数，共几个点？"),16,tr("위와 아래는 다섯 개씩, 가운데 세 줄은 양끝에 두 개씩이라 5＋5＋6＝16개예요.","There are five on the top and bottom, and two on each of the other three rows, making 16.","上下各五个，其余三行两端各一个，共5＋5＋6＝16个。"))),
    lesson(14,"geometry","undo-folds-by-mirroring-the-punched-cell",tr("접은 순서를 거꾸로 펴 뚫린 수 찾기","Undo the folds to find the punched numbers","按折叠的相反顺序展开，找出打孔的数"),tr("마지막 접기를 먼저 펴요. 점이 접은 선의 반대쪽 어디에 생기는지 봐요.","Undo the last fold first. Find the reflected hole across the fold line.","先解开最后一次折叠，找出折线另一侧的对称孔。"),[
      step(tr("세로 접기를 펴면 둘째 열과 다섯째 열이 맞닿았어요","Undo the vertical fold to reach columns two and five","解开竖折，孔对应第2列与第5列"),
        tr("마지막 그림의 구멍은 위쪽 가운데 칸에 있어요. 세로로 접은 것을 펴면 접은 선에서 같은 거리에 있는 둘째 열과 다섯째 열에 구멍이 하나씩 있어요.","The punched cell is the middle cell in the top row of the folded sheet. Unfold vertically to get two holes at equal distances from the crease, in columns two and five.","折后孔在最上一行的中格。解开竖折后，折线两侧等距的第2列与第5列各有一个孔。"),[334,370,611,501],
        [rect(368,406,393,429),rect(439,406,463,429),line(416,400,416,487)]),
      step(tr("가로 접기도 펴서 네 수를 확인해요","Undo the horizontal fold to uncover four numbers","再解开横折，得到四个数"),
        tr("가로 접은 선에 붙은 두 행은 셋째 행과 넷째 행이에요. 이 두 행에서 둘째 열과 다섯째 열의 수를 읽으면 14, 17, 20, 23이에요.","The two rows beside the horizontal crease are rows three and four. Read columns two and five in those rows to get 14, 17, 20 and 23.","紧挨横折线的是第3行与第4行。读这两行的第2列和第5列，得14、17、20、23。"),[104,356,312,519],
        [line(124,436,288,436),rect(158,413,181,435),rect(228,413,252,435),rect(158,438,181,459),rect(228,438,252,459)],["14, 17, 20, 23"])
    ],practice(tr("종이를 절반으로 두 번 접고 접는 선에서 떨어진 가운데 칸에 구멍을 하나 뚫었어요. 종이를 다 펴면 구멍은 몇 개인가요?","Fold a sheet in half twice and punch a hole through the middle away from both creases. How many holes are visible after fully unfolding it?","纸连续对折两次，在远离两条折痕的中间位置打一个孔。完全展开后有几个孔？"),4,tr("한 번을 펼치면 두 개, 다시 펴면 네 개예요.","One unfold doubles the count to two, and the next doubles it to four.","展开一折有两个，展开另一折有四个。"))),
    lesson(15,"counting","include-the-seated-pupil-in-both-counts",tr("자기 자리도 포함해 줄 수와 한 줄 인원 구하기","Include the pupil when counting rows and seats","数行数与每行人数时算上自己"),tr("라에드가 앉은 줄과 자리도 빠뜨리지 않아요.","Include Raed's own row and seat.","别漏掉拉伊德所在的行与座位。"),[
      step(tr("앞 두 줄과 자기 줄, 뒤 한 줄로 네 줄이에요","Two in front, his own row and one behind make four","前两行、自己一行、后一行，共四行"),
        tr("라에드 앞에 두 줄, 뒤에 한 줄이 있어요. 그 가운데 라에드 자신의 줄도 있으므로 모두 네 줄이에요.","There are two rows in front of Raed and one behind him. Include his own row to get four rows altogether.","拉伊德前面两行，后面一行。再算上他自己的一行，共四行。"),[62,425,629,479],
        [line(177,457,520,457)],["2 + 1 + 1 = 4"]),
      step(tr("한 줄에 아홉 명이라 모두 36명이에요","Nine pupils in each of four rows make 36","每行九人，共四行，所以有36人"),
        tr("라에드 왼쪽 세 명, 자기 한 명, 오른쪽 다섯 명을 더하면 한 줄에 아홉 명이에요. 네 줄에 아홉 명씩이라 36명이에요.","There are three pupils to his left, Raed himself and five to his right. That is nine per row, giving 36 in four rows.","左边三人、他自己一人、右边五人，共九人一行。四行一共有36人。"),[64,550,652,657],
        [rect(537,557,641,650)],["3 + 1 + 5 = 9","4 × 9 = 36"])
    ],practice(tr("내 앞에 두 줄, 뒤에 두 줄이 있어요. 내 줄의 왼쪽에는 두 명, 오른쪽에는 세 명이 있어요. 줄마다 인원이 같으면 모두 몇 명인가요?","There are two rows ahead of me and two behind. In my row there are two pupils on my left and three on my right. With equal row sizes, how many pupils are there?","我前面两行，后面两行。我这行左边两人，右边三人。每行人数相同，总共几人？"),30,tr("자기 줄과 자리도 포함해 다섯 줄, 한 줄에 여섯 명이라 30명이에요.","Including my row and seat gives five rows and six pupils per row, for 30.","把自己的行与座位都算上，五行每行六人，共30人。"))),
    lesson(16,"geometry","subtract-coloured-block-volumes-from-a-cube",tr("큰 정육면체에서 색 있는 쌓기나무 빼기","Subtract coloured blocks from the full cube","从大正方体中减去有色积木"),tr("큰 모양과 회색, 진한색 조각을 각각 작은 정육면체 몇 개로 셀 수 있나요?","How many unit cubes make the large cube and each coloured piece?","大正方体及每种有色积木分别占几个小立方体？"),[
      step(tr("회색 ㄴ자 조각은 5개, 진한 막대는 3개 크기예요","The grey L covers five unit cubes and the dark bar covers three","灰色L形占五格，深色长条占三格"),
        tr("회색 조각은 가로 세 개와 세로 세 개가 만나는 부분을 한 번만 세면 다섯 개예요. 진한 조각은 작은 정육면체 세 개를 이은 막대예요.","The grey L has three along each arm, with the corner counted once, giving five. The dark bar is three unit cubes long.","灰色L形横竖各为三格，拐角只算一次，共五格。深色长条占三个小立方体。"),[117,390,374,524],
        [rect(125,399,225,511),rect(246,426,318,501)],["3 + 3 − 1 = 5"]),
      step(tr("27개에서 회색 두 조각과 진한색 두 조각을 빼요","Subtract two grey pieces and two dark pieces from 27","从27格中减去两块灰色与两块深色"),
        tr("큰 정육면체에는 작은 정육면체가 3×3×3＝27개 들어가요. 그림에 보이는 회색 ㄴ자 두 조각과 진한 막대 두 조각의 크기 10과 6을 빼면 흰색은 11개예요.","The large cube holds 3×3×3＝27 unit cubes. The two grey Ls take 10 and the two dark bars take 6. The remaining 11 are white.","大正方体占3×3×3＝27格。两块灰色L形占10格，两块深色长条占6格。剩下的11格是白色。"),[447,371,595,528],
        [[[459,421],[486,414],[486,504],[459,499],[459,421]],[[512,428],[555,391],[582,398],[542,438],[542,518]]],["27 − 10 − 6 = 11"])
    ],practice(tr("한 변에 작은 정육면체가 세 개 들어가는 큰 정육면체가 있어요. 색 있는 조각 두 개가 각각 작은 정육면체 다섯 개만큼의 자리를 차지해요. 나머지 흰 정육면체는 몇 개인가요?","A cube is three unit cubes along each edge. Two coloured pieces occupy five unit cubes each. How many white unit cubes fill the rest?","大正方体每条棱排三个小正方体。两块有色积木各占五格。其余需要几个白色小正方体？"),17,tr("전체 27개에서 5개씩 두 번 빼면 17개예요.","Subtract two groups of five from 27 to leave 17.","从27格减去两个五格，剩17格。"))),
    lesson(17,"counting","choose-shapes-that-satisfy-overlapping-conditions",tr("두 조건을 한꺼번에 만족하는 도형 찾기","Choose a shape that meets two conditions at once","找一个同时满足两个条件的图形"),tr("그림에서 원을 두 개 모두 고르면, 큰 도형과 색칠한 도형은 각각 몇 개인가요?","Choose both circles. How many large shapes and how many shaded shapes have you picked?","选出两个圆。现在选了几个大图形、几个涂色图形？"),[
      step(tr("원 두 개를 먼저 골라요","Start with both circles","先选两个圆"),
        tr("그림에 원이 두 개뿐이라 둘 다 골라야 해요. 큰 흰 원 하나와 작은 색칠 원 하나를 골랐으므로 큰 도형과 색칠한 도형이 각각 하나씩 있어요.","There are only two circles, so take both. The white circle is large and the small one is shaded. That gives one large shape and one shaded shape.","图中只有两个圆，两个都得选。白圆是大的，小圆是涂色的，所以大图形与涂色图形各有一个。"),[423,394,573,506],
        [rect(432,403,525,498),rect(533,466,562,498)]),
      step(tr("큰 색칠 정사각형을 더 골라요","Add the large shaded square","再选涂色的大正方形"),
        tr("큰 색칠 정사각형을 고르면 큰 도형과 색칠한 도형이 각각 두 개가 돼요. 원만 두 개 골라서는 부족하므로 최소 세 개예요.","The large shaded square brings both counts to two. The two circles alone fall short, so the minimum is three shapes.","加上涂色的大正方形，大图形与涂色图形都变成两个。只选两个圆不够，因此最少要选三个。"),[168,397,572,507],
        [rect(175,402,269,498),rect(432,403,525,498),rect(533,466,562,498)],["2 + 1 = 3"])
    ],practice(tr("파란 줄무늬 원, 파란 민무늬 네모, 빨간 줄무늬 삼각형, 빨간 민무늬 원이 있어요. 파란 도형 두 개와 줄무늬 도형 두 개를 고르려면 최소 몇 개를 골라야 하나요?","There are four shapes: a blue striped circle, a blue plain square, a red striped triangle and a red plain circle. What is the fewest you can take to get two blue shapes and two striped shapes?","有蓝色条纹圆、蓝色无条纹正方形、红色条纹三角形和红色无条纹圆。要选到两个蓝色图形和两个条纹图形，最少选几个？"),3,tr("파란 원은 두 조건에 모두 들어가요. 파란 네모와 빨간 삼각형을 더 고르면 세 개면 돼요.","The blue circle counts for both conditions. Add the blue square and the red triangle to make three shapes.","蓝圆同时符合两项条件。再选蓝正方形与红三角形，共三个。"))),
    lesson(18,"counting","enumerate-sums-from-two-match-results",tr("두 경기에서 얻을 수 있는 점수","Possible totals from two matches","两场比赛可能得到的总分"),tr("한 팀은 경기 두 번을 해요. 한 경기에서 얻는 점수 세 가지를 적어 보세요.","A team plays twice. List the three possible scores in one match.","每队比赛两场。先写出每场可能得到的三种分数。"),[
      step(tr("한 경기에서 0점, 1점, 3점 중 하나를 얻어요","A single match gives 0, 1 or 3 points","一场比赛可以得0分、1分或3分"),
        tr("나머지 두 팀을 한 번씩 만나므로 한 팀은 두 경기를 해요. 지면 0점, 비기면 1점, 이기면 3점을 받아요.","A team plays each of the other two teams once. A loss is worth 0 points, a draw 1 and a win 3.","每队和另外两队各比一场。输得0分，平局得1分，赢得3分。"),[63,425,627,533],
        [line(381,469,481,469),line(295,497,535,497),line(350,524,556,524)],["0, 1, 3"]),
      step(tr("두 경기 점수의 합에 5점은 없어요","No two match scores total 5","两场得分相加不可能是5"),
        tr("한 번도 못 이기면 0, 1, 2점이에요. 한 번 이기면 3점이나 4점, 두 번 이기면 6점이에요. 어느 경우에도 5점은 없어요.","With no wins, the total is 0, 1 or 2. One win gives 3 or 4. Two wins give 6. None gives 5.","一场也没赢可得0、1或2分。赢一场得3或4分，两场都赢得6分。没有5分。"),[63,623,647,724],
        [rect(426,635,517,714)],["0, 1, 2, 3, 4, 6"])
    ],practice(tr("한 경기에서 0점, 2점, 5점 중 하나를 받아요. 두 경기에서 받을 수 있는 서로 다른 총점은 몇 가지인가요?","A match gives 0, 2 or 5 points. How many different totals are possible after two matches?","每场得0分、2分或5分。两场合计有几种不同的总分？"),6,tr("0점, 2점, 4점, 5점, 7점, 10점으로 여섯 가지예요.","There are six totals: 0, 2, 4, 5, 7 and 10.","共有六种：0、2、4、5、7、10分。"))),
    lesson(19,"geometry","add-horizontal-and-vertical-path-lengths",tr("수평과 수직으로 나누어 개미가 간 거리 구하기","Split the ant's path into horizontal and vertical parts","分开计算蚂蚁走过的水平与竖直路程"),tr("위에서 보면 어느 방향으로 간 거리가 보이나요? 영어 보기 E는 90 cm로 읽으세요.","What part of the distance can you read from above? Read option E as 90 cm.","从俯视图中能读出哪个方向的路程？英文选项E应为90厘米。"),[
      step(tr("위에서 보면 수평으로 모서리 세 개 길이를 가요","From above, the horizontal path spans three edges","从上方看，水平路程等于三条棱长"),
        tr("위에서 본 그림의 빨간 선은 맨 아래층을 가로질러요. 아래층의 전체 너비는 정육면체 모서리 세 개 길이이므로 수평으로 간 거리는 30 cm예요.","In the top view, the red line spans the bottom layer. It is three cube edges wide, giving 30 cm of horizontal travel.","俯视图的红线横跨底层。底层的宽相当于三条小正方体的棱，所以水平路程为30厘米。"),[378,357,532,543],
        [line(391,454,519,454),line(433,445,433,462),line(476,445,476,462)],["3 × 10 = 30"]),
      step(tr("올라갔다 내려온 길이도 더해요","Add the climb and descent","再加上上升和下降的路程"),
        tr("세 층을 올라갔다가 세 층을 내려와요. 수직으로 60 cm, 수평으로 30 cm이므로 모두 90 cm예요.","The ant climbs three levels and goes down three. That is 60 cm vertically and 30 cm horizontally, giving 90 cm.","蚂蚁上三层，再下三层。竖直走60厘米，水平走30厘米，共90厘米。"),[190,350,354,543],
        [line(292,372,292,417),line(312,418,312,464),line(331,468,331,508)],["(3 + 3) × 10 = 60","60 + 30 = 90"])
    ],practice(tr("개미가 계단을 따라 6 cm짜리 모서리 두 개를 올라가고, 수평으로 네 개를 지나고, 다시 두 개를 내려와요. 몇 cm를 이동하나요?","An ant climbs two 6 cm edges, moves horizontally along four edges and comes down two edges. How many centimetres does it travel?","蚂蚁沿每条长6厘米的棱，上两条、水平走四条，再下两条。一共走多少厘米？"),48,tr("모서리 여덟 개 길이이므로 8×6＝48 cm예요.","It travels eight edge lengths, or 8×6＝48 cm.","共走八条棱的长度，8×6＝48厘米。"))),
    lesson(20,"geometry","rotate-a-road-tile-to-match-the-exits",tr("길 조각을 돌려 열린 길과 막힌 길 확인하기","Rotate the tiles and check their exits","旋转道路拼块，检查哪些出口相通"),tr("B와 E는 육각형의 마주 보는 쪽에 있어요. 이 둘을 연결할 수 있는 조각을 살펴봐요.","B and E are on opposite sides of the hexagon. Look for a tile that can connect them.","B与E在六边形相对的两边。找出能连接这两边的拼块。"),[
      step(tr("마주 보는 B와 E가 모두 연결돼야 해요","Both opposite exits, B and E, must connect","相对的B与E都须连通"),
        tr("A에서 B와 E로 가려면 세 집이 같은 길로 이어져야 해요. B와 E가 마주 보므로 조각의 길도 마주 보는 두 변까지 닿아야 해요.","A, B and E must share a connected road. B and E are opposite, so the road must reach two opposite edges of the tile.","A、B、E三处的道路必须连通。B与E相对，所以拼块上的路要通到一组对边。"),[148,390,296,523],
        [[[243,488],[223,458],[202,428]],line(223,458,266,458)]),
      step(tr("2번과 3번은 마주 보는 출구가 없어요","Tiles 2 and 3 have no opposite exits","2号和3号没有一组相对的出口"),
        tr("2번은 이웃한 세 변, 3번은 한 변 건너 세 변으로 나가요. 어느 쪽도 마주 보는 B와 E에 맞출 수 없어요.","Tile 2 exits at three neighbouring edges. Tile 3 exits at every other edge. Neither can reach opposite houses B and E.","2号通向相邻的三边，3号每隔一边有一个出口。都无法连到相对的B与E。"),[398,396,552,460],
        [rect(403,399,471,459),rect(486,399,550,459)]),
      step(tr("1번과 5번은 D를 막을 수 있어요","Tiles 1 and 5 can leave D blocked","1号和5号可以让D不相通"),
        tr("B와 E를 맞추면 1번은 A와 F, 5번은 A와 C도 이어져요. 4번은 A를 열면 마주 보는 D도 열려요.","Align B and E. Tile 1 also opens A and F. Tile 5 opens A and C. With tile 4, opening A also opens its opposite exit, D.","对齐B与E，1号也通向A和F，5号也通向A和C。4号通向A时，也会通向对面的D。"),[315,390,551,532],
        [line(337,437,377,414),[[356,405],[356,426],[339,416]],
          line(460,501,501,480),[[482,517],[482,488],[463,480]]],["1, 5"],
        [[357,401,"A"],[384,417,"B"],[327,442,"E"],[338,402,"F"],
          [484,528,"A"],[505,479,"E"],[453,505,"B"],[453,478,"C"]])
    ],practice(tr("육각형 주위의 집에 시계 방향으로 1부터 6까지 번호를 붙였어요. 길이 난 세 변 사이에는 막힌 변이 하나씩 있어요. 2번 집에서 갈 수 있는 다른 두 집의 번호를 더하면 얼마인가요?","Six houses are numbered clockwise around a hexagon. One closed edge separates each pair of consecutive exits. If house 2 is at an exit, what is the sum of the other two house numbers at exits?","六边形周围的房屋按顺时针编号1至6。相邻两个出口之间各隔一条封闭的边。如果2号房屋在出口处，另外两个出口处的房屋编号之和是多少？"),10,tr("한 변씩 건너면 2, 4, 6번이 연결돼요. 나머지 두 번호의 합은 10이에요.","The connected houses are 2, 4 and 6. The other two numbers add to 10.","隔一边数，2、4、6号相通。另两个编号的和为10。"))),
    lesson(21,"number","find-first-common-return-distance",tr("같은 출발점에 돌아오는 첫 거리","Find the first shared return distance","求第一次同时回到起点的路程"),tr("두 정원의 둘레를 각각 구하고, 한 바퀴씩 돌 때마다 간 거리를 적어 봐요.","Find each garden's perimeter. List the distances after each full lap.","先求两个花园的周长，再列出每走完一圈时的路程。"),[
      step(tr("한 바퀴는 각각 20 m, 30 m예요","One lap measures 20 m and 30 m","两条路线一圈分别为20米和30米"),
        tr("정사각형은 네 변이 5 m씩이라 둘레가 20 m예요. 직사각형은 10 m인 변과 5 m인 변이 두 개씩이라 둘레가 30 m예요.","The square has four 5 m sides, so one lap is 20 m. The rectangle has two 10 m sides and two 5 m sides, making 30 m.","正方形四边各5米，一圈20米。长方形有两条10米的边与两条5米的边，一圈30米。"),[207,378,522,600],
        [line(235,398,315,398),line(321,488,498,488),line(500,494,500,574)],["4 × 5 = 20","2 × (10 + 5) = 30"]),
      step(tr("60 m에 처음으로 함께 출발점에 와요","Their first shared return is after 60 m","第一次同时回到起点是在60米后"),
        tr("같은 속력이므로 같은 거리를 걸어요. 정사각형을 돌아 20 m, 40 m를 걸었을 때는 다른 사람이 A에 없어요. 60 m에서는 정사각형 세 바퀴와 직사각형 두 바퀴가 맞아요.","They walk equal distances. After 20 m or 40 m only the square walker is at A. At 60 m, three square laps match two rectangular laps.","两人速度相同，所以走过的路程相同。走20米或40米时，只有绕正方形的人在A点。到60米时，两人分别走了三圈和两圈，同时回到A。"),[207,379,520,599],
        [rect(227,399,319,491),rect(319,489,502,580),rect(301,486,321,510)],["20 × 3 = 30 × 2 = 60"])
    ],practice(tr("한 바퀴가 18 m인 길과 24 m인 길을 두 사람이 같은 속력으로 돌아요. 처음 출발점에서 다시 만나려면 18 m 길을 몇 바퀴 돌아야 하나요?","Two people start together. At equal speeds they walk loops of 18 m and 24 m. How many laps of the 18 m loop are needed for their first return together?","两人同时出发，以相同速度各绕一条环路走，一圈分别是18米与24米。第一次同时回到起点时，走18米环路的人走了几圈？"),4,tr("처음으로 겹치는 거리는 72 m이므로 72÷18＝4바퀴예요.","The first common distance is 72 m, or four laps of 18 m.","第一次相同的路程是72米，因此72÷18＝4圈。"))),
    lesson(22,"number","follow-a-chain-of-number-differences",tr("먹은 개수의 차이를 따라가며 비교하기","Follow the changes to compare plum counts","沿着数量的增减比较李子的个数"),tr("사라를 기준으로 라라, 수아드, 파테마까지 더하고 빼는 순서를 적어 봐요.","Start at Sara and write the changes through Lara, Soaad and Fatemah.","以萨拉为起点，写出经过拉拉、苏阿德到法蒂玛时数量怎样增减。"),[
      step(tr("수아드는 사라보다 한 개 적게 먹었어요","Soaad ate one fewer than Sara","苏阿德比萨拉少吃一个"),
        tr("사라보다 라라가 두 개 더 먹었고, 라라보다 수아드가 세 개 덜 먹었어요. 두 개를 더하고 세 개를 빼면 사라보다 한 개 적어요.","Lara ate two more than Sara. Soaad ate three fewer than Lara. Adding two and subtracting three leaves Soaad one below Sara.","拉拉比萨拉多两个，苏阿德比拉拉少三个。加2再减3，苏阿德比萨拉少一个。"),[66,415,619,466],
        [line(347,437,512,437),line(188,463,332,463)],["2 − 3 = −1"]),
      step(tr("파테마가 한 개 더 먹어 사라와 같아요","Fatemah ate one more, tying Sara","法蒂玛多吃一个，刚好与萨拉一样多"),
        tr("파테마는 수아드보다 한 개 더 먹었으므로 사라와 같아요. 림은 파테마보다 세 개 더 먹어서 둘과 달라요.","Fatemah ate one more than Soaad, so she matches Sara. Reem ate three more than Fatemah and has a different count.","法蒂玛比苏阿德多吃一个，所以与萨拉一样多。丽姆比法蒂玛多三个，数量不一样。"),[179,553,296,674],
        [rect(187,564,288,663)],["2 − 3 + 1 = 0"])
    ],practice(tr("지우는 하린보다 구슬이 4개 많고, 연우는 지우보다 5개 적어요. 연우가 구슬 몇 개를 더 받으면 하린과 같아지나요?","Jiu has four more beads than Harin. Yeonwoo has five fewer than Jiu. How many beads must Yeonwoo receive to match Harin?","智友比夏琳多4颗珠子，妍友比智友少5颗。妍友再得几颗珠子就与夏琳一样多？"),1,tr("4개 늘었다가 5개 줄어든 수이므로 한 개 더 받으면 같아요.","The net change is four up and five down. One more bead makes the counts equal.","加4再减5，少了一颗，所以再得一颗就一样多。"))),
    lesson(23,"geometry","trace-alternating-segments-from-the-head",tr("머리에서 꼬리까지 몸마디의 순서 따라가기","Trace the segments from head to tail","从头到尾按顺序追踪身体各节"),tr("몸을 말아도 머리에서부터 만나는 색의 순서는 그대로예요.","Curling leaves the order of colours from the head unchanged.","卷起来后，从头开始的颜色顺序仍然不变。"),[
      step(tr("머리 뒤에서 검은색과 노란색이 번갈아 나와요","Black and yellow alternate after the head","头后面黑色与黄色交替出现"),
        tr("주황색 머리부터 보면 검은색, 노란색 순으로 번갈아 이어지고 꼬리는 검은색이에요. 몸을 말아도 이 순서를 지켜야 해요.","From the orange head, the body alternates black and yellow, ending in black. The curled shape must preserve this order.","从橙色头部开始，黑色与黄色交替相接，最后是黑色。卷起来后也须保持这个顺序。"),[262,341,486,384],
        [[[466,364],[438,364],[412,364],[387,364],[360,364],[334,364],[308,364],[281,364]]]),
      step(tr("A에서 원 여덟 개를 끊김 없이 이을 수 있어요","Only A has a continuous path through all eight circles","只有A能把全部八个圆连续连起来"),
        tr("A에서는 주황색부터 검은색과 노란색을 번갈아 따라가 모든 원을 한 번씩 지나요. 다른 그림은 끝까지 가기 전에 필요한 색이 끊겨요.","In A, start at orange and alternate black and yellow. You can pass through every circle once. In each other picture, the required colour runs out too soon.","在A中，从橙色开始，黑黄交替，每个圆恰好经过一次。其余图形都在走完之前遇到无法接上的颜色。"),[73,550,165,610],
        [[[97,576],[87,594],[106,594],[116,576],[125,594],[134,576],[154,576],[145,594]]])
    ],practice(tr("빨간 머리에서 시작해 파란색과 흰색 몸마디가 번갈아 이어져요. 머리 뒤에 몸마디가 일곱 개 있고 첫 마디가 파란색이면 파란색 몸마디는 몇 개인가요?","After a red head, seven body segments alternate blue and white, starting with blue. How many blue segments are there?","红色头部之后有七节身体，蓝白相间，第一节为蓝色。一共有几节蓝色？"),4,tr("파란색은 첫째, 셋째, 다섯째, 일곱째 몸마디에 있어요.","Blue is at positions one, three, five and seven.","蓝色在第1、3、5、7节，共四节。"))),
    lesson(24,"number","combine-row-sums-to-find-a-missing-value",tr("두 줄의 합을 이용해 숨은 수 구하기","Use two row sums to find the hidden number","用两行的和求隐藏的数"),tr("첫째 줄과 셋째 줄을 합치면 회색 칸과 노란 칸은 각각 몇 개인가요?","Put the top and bottom rows together. How many squares of each colour are there?","把最上行与最下行合起来，灰格和黄格各有几个？"),[
      step(tr("회색과 노란색의 한 쌍은 합이 20이에요","One grey and one yellow total 20","一灰一黄的和是20"),
        tr("위아래 두 줄을 합하면 회색 세 칸과 노란 세 칸의 합이 60이에요. 회색과 노란색을 하나씩 짝지으면 세 쌍이라 한 쌍의 합은 20이에요.","The top and bottom rows total 60, with three grey and three yellow squares. Pair one of each colour to get three matching pairs, worth 20 per pair.","上下两行共60，有三格灰色与三格黄色。一灰一黄配成三组，每组的和是20。"),[286,371,491,501],
        [rect(293,375,415,420),rect(293,451,415,495)],["34 + 26 = 60","60 ÷ 3 = 20"]),
      step(tr("32에서 한 쌍의 합 20을 빼요","Subtract the pair's total from 32","从32减去一组的和20"),
        tr("가운데 줄에서 회색과 노란색의 합이 20이에요. 줄의 합 32에서 20을 빼면 검은 칸은 12예요.","The middle row has a grey and a yellow worth 20 together. Subtract 20 from the row sum of 32 to find 12 in black.","中间一行的灰格与黄格之和是20。用该行的和32减去20，黑格是12。"),[288,372,493,501],
        [rect(298,417,373,455),rect(373,417,411,455),line(455,446,486,446)],["32 − 20 = 12"])
    ],practice(tr("원 두 개와 네모 하나의 합은 19, 원 하나와 네모 두 개의 합은 17이에요. 원·네모·별 하나씩의 합이 24일 때 별에 들어갈 수는 얼마인가요?","Two circles and a square total 19. A circle and two squares total 17. If a circle, a square and a star total 24, what is the star worth?","两个圆与一个方形的和是19，一个圆与两个方形的和是17。一个圆、一个方形与一颗星的和是24，星代表几？"),12,tr("합친 36에는 원·네모 한 쌍이 세 번 들어 있어요. 한 쌍이 12라서 별은 24−12＝12예요.","The combined sum, 36, is three circle–square pairs. One pair is 12, so the star is 24−12＝12.","两个和加起来是36，等于三组一圆一方。每组是12，所以星是24−12＝12。")))
  ];
});
