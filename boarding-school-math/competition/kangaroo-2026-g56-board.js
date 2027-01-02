(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2026Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Original GFIELD lessons, matched to the 2026 Cyprus Grade 5–6 edition.
  const pageEnds = [5, 8, 12, 16, 20, 23, 28, 30];
  const sourceAnswers = "DCDEABECCDCDADABDECBBCEDCDBBCC";
  const questionFrames = [
    [80,70,682,299], [80,299,673,459], [80,473,679,618], [80,622,675,809], [80,814,683,950],
    [80,70,678,383], [80,382,686,631], [80,668,675,886],
    [80,71,673,183], [80,193,672,431], [80,448,672,600], [80,619,685,929],
    [80,70,674,173], [80,181,676,449], [80,449,675,604], [80,610,673,953],
    [80,70,675,237], [80,260,672,478], [80,484,672,721], [80,725,696,949],
    [80,70,677,414], [80,420,673,669], [80,681,682,905],
    [80,70,674,278], [80,283,678,440], [80,441,675,584], [80,602,681,708], [80,714,678,949],
    [80,70,677,350], [80,371,668,512]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, sourceAnswers, questionFrames);

  return [
    lesson(1, "counting", "repeat-a-tile-cycle",
      tr("타일 다섯 장의 반복 순서","Find the repeating tile order","找出五块地砖的循环顺序"),
      tr("사진에서 가로로 이웃한 타일을 차례로 읽어요.","Read the tiles next to each other across each row.","逐行从左向右读相邻的地砖。"), [
      step(tr("사진의 세 줄을 이어 봐요","Join the three rows","把三行地砖接起来"),
        tr("위에서부터 별·마름모·점, 마름모·점·고리, 점·고리·꽃이 보여요. 같은 두 타일이 있는 부분을 겹쳐 이어요.","The rows read star–diamond–dots, diamond–dots–ring and dots–ring–flower. Overlap the matching pairs.","三行依次是星形、菱形、圆点，菱形、圆点、圆环，以及圆点、圆环、花形。把相同的连续两块重合。"),
        [501,93,681,191], [line(550,118,640,118),line(550,153,640,153),line(550,181,640,181)]),
      step(tr("다섯 장을 순서대로 찾아요","Match the five-tile cycle","对照五块地砖的循环"),
        tr("별 뒤에 마름모, 점, 고리, 꽃이 이어져요. 이 다섯 장을 순서대로 놓은 것은 D예요.","After the star come the diamond, dots, ring and flower. D has that order.","星形之后依次是菱形、圆点、圆环、花形。D的顺序相符。"),
        [322,231,499,269], [rect(342,232,495,266)])
      ], practice(
        tr("서로 다른 여섯 숫자가 한 묶음으로 반복돼요. 가로로 읽은 세 조각이 (4, 1, 5), (5, 2, 6), (6, 3, 4)예요. 6에서 오른쪽으로 두 칸 간 곳의 숫자는 무엇인가요?","Six distinct digits repeat in a cycle. Three strips read (4, 1, 5), (5, 2, 6) and (6, 3, 4). Which digit is two places to the right of 6?","六个不同数字循环排列。三段依次读作(4, 1, 5)、(5, 2, 6)、(6, 3, 4)。从6向右数两格是几？"),4,
        tr("6의 오른쪽 첫째는 3, 둘째는 4예요.","The first two places after 6 are 3 and 4.","6右边第一格是3，第二格是4。"), tr("여섯 숫자가 도는 순서", "Six digits in a repeating cycle", "六个数字的循环顺序"), tr("세 조각에서 겹치는 숫자를 이어 전체 순서를 만들어 봐요.", "Link the strips through the digits they share to build the whole cycle.", "利用各段共有的数字，把它们连成完整的循环。"))),

    lesson(2, "counting", "adjacency-in-a-ring",
      tr("팔찌에서 이웃한 구슬","Check adjacent beads on a bracelet","检查手链上的相邻珠子"),
      tr("원을 한 바퀴 돌면서 마지막 구슬과 처음 구슬도 함께 살펴요.","Check every pair, including across the end of the list.","沿圆环检查每一对珠子，包括末尾与开头的一对。"), [
      step(tr("한 조건씩 확인해요","Check one condition at a time","逐项检查条件"),
        tr("A와 E에는 맞닿은 정육면체 두 개가 있어요. B와 D에서는 둥근 구슬이 서로 이웃하지 않아요.","A and E have neighbouring cube beads. In B and D no two spheres are neighbours.","A和E各有两个立方体珠子相邻。B和D没有两个球形珠子相邻。"),
        [105,397,522,456], [line(136,426,144,443),line(495,443,509,425),line(220,415,273,414),line(394,407,397,446)]),
      step(tr("두 조건에 맞는 팔찌를 골라요","Find the bracelet that meets both rules","找出同时满足条件的手链"),
        tr("C의 왼쪽에는 둥근 구슬 두 개가 붙어 있어요. 정육면체 모양의 구슬은 한 개라 정육면체 두 개가 붙는 일도 없어요.","On C, two spheres meet on the left. There is only one cube bead, so two cubes cannot be adjacent.","C的左侧有两颗球形珠子相邻。它只有一颗立方体珠子，因此没有相邻的立方体珠子。"),
        [275,397,353,456], [line(303,412,304,435),rect(331,429,348,445)])
      ], practice(
        tr("원에 놓인 구슬이 1번 자리부터 1, 2, 2, 3, 1, 1, 4예요. 1이 아닌 구슬 하나를 다른 틈에 옮겨요. 두 2는 이웃하고 1끼리는 이웃하지 않게 하려면 원래 몇 번 자리의 구슬을 옮기나요?","The beads in a ring read 1, 2, 2, 3, 1, 1, 4 starting at slot 1. Move one bead whose value is not 1 into another gap. The two 2s must still touch, and no 1s may touch. What was the moved bead’s slot?","圆环上的珠子从第一处开始依次是1、2、2、3、1、1、4。把一颗不是1的珠子移到另一个间隙，使两个2仍相邻，而1与1均不相邻。应移动原来第几个位置的珠子？"),4,
        tr("5·6번 자리 사이에 구슬을 넣어야 해요. 2를 옮기면 두 2가 떨어지고, 4를 옮기면 6번의 1과 1번의 1이 붙어요. 그래서 4번 자리에 있던 3을 옮겨요.","Split slots 5 and 6. Moving a 2 would separate the 2s. Moving the bead with value 4 would bring the 1s in slots 6 and 1 together. Move the bead with value 3 from slot 4.","要分开第5、6处的两个1。移动2会使两个2分开。移动数字4会使第6处与第1处的1相邻。所以移动第4处的数字3。"), tr("원 위의 구슬 옮기기", "Moving a bead around a ring", "移动圆环上的珠子"), tr("구슬 하나를 빼면 어느 구슬끼리 이웃이 되는지 확인해요.", "Check which beads become neighbours when one bead is taken out.", "取下一颗珠子后，看看哪些珠子会变成相邻。"))),

    lesson(3, "geometry", "repeat-a-two-by-two-orientation",
      tr("격자 무늬가 열리는 방향","Find the missing orientations","判断缺格的开口方向"),
      tr("왼쪽 위의 2×2 무늬가 어떻게 반복되는지 보세요.","Look for repeats of the top-left 2×2 pattern.","观察左上角的2×2图案怎样重复。"), [
      step(tr("기본 무늬를 찾고 빈칸을 채워요","Use a repeating block to fill the gap","用重复单元填补缺口"),
        tr("기본 2×2에서 위쪽은 오른쪽 아래·왼쪽 아래, 아래쪽은 왼쪽 위·오른쪽 위로 열려요. 같은 줄에서 한 칸씩 건너뛸 때 방향이 반복돼요.","The upper pair opens lower right, lower left. The lower pair opens upper left, upper right. The direction repeats every other column and row.","上排的开口依次朝右下和左下，下排依次朝左上和右上。每隔一行或一列，方向就会重复。"),
        [513,471,679,568], [rect(520,478,558,520),[[597,478],[635,478],[635,500],[617,500],[617,563],[576,563],[576,541],[597,541],[597,478]]]),
      step(tr("빈칸 여섯 곳을 같은 순서로 맞춰요","Match all six openings","按同样顺序对照六个开口"),
        tr("빠진 맨 윗줄은 오른쪽 아래·왼쪽 아래이고, 가운데 한 칸씩은 왼쪽 위·오른쪽 아래예요. 맨 아랫줄은 오른쪽 위·왼쪽 위예요. D가 모두 맞아요.","The missing top pair opens lower right and lower left. The next two single cells open upper left then lower right. The bottom pair opens upper right and upper left. D matches all six.","缺口的上方两格朝右下、左下。接下来的两个单格朝左上、右下。最下面两格朝右上、左上。D的六格都相符。"),
        [353,536,434,616], [rect(382,539,428,609)])
      ], practice(
        tr("종이에 2×2 무늬를 반복해 5행 5열을 만들어요. 반복 단위에서 위 왼쪽은 오른쪽 위, 위 오른쪽은 왼쪽 위로 열려요. 아래 두 칸은 각각 오른쪽 아래, 왼쪽 아래로 열려요. 왼쪽 위로 열린 칸은 몇 개인가요?","Repeat a 2×2 tile to make a 5-by-5 grid. In each block the top row opens upper right, then upper left. The bottom row opens lower right, then lower left. How many cells open upper left?","把2×2图案重复铺成5行5列。每组上排的开口依次朝右上、左上，下排依次朝右下、左下。朝左上的格子有多少个？"),6,
        tr("왼쪽 위 방향은 1·3·5행에서 2·4열에 나와요. 3×2＝6이에요.","Upper-left openings occur in rows 1, 3 and 5, in columns 2 and 4. There are 3×2＝6.","第1、3、5行的第2、4列开口朝左上，共3×2＝6格。"), tr("2×2 무늬를 반복한 격자", "A 2×2 pattern repeated in a grid", "重复2×2图案的方格"), tr("무늬가 반복되는 행과 열을 나누어 세어 봐요.", "Count the rows and the columns where the wanted cell repeats.", "分别数出需要的那种格子重复出现的行和列。"))),

    lesson(4, "geometry", "tile-a-ship-by-area",
      tr("배를 이루는 조각 수","Count the pieces in the ship","数一数拼成船的纸片"),
      tr("배의 윗부분과 아랫부분에 쓸 조각을 따로 세어요.","Count the upper and lower pieces separately.","分开数船的上部与船底。"), [
      step(tr("윗부분을 2×2로 나눠요","Split the upper part into 2×2 squares","把船的上部划成2×2"),
        tr("왼쪽에 2×2 정사각형이 세 개 나란히 놓여요. 가운데 위에 하나, 오른쪽에 하나 더 있어요.","Three 2×2 squares fit in the left row. One is above the centre and one stands on the right.","左边一排可以放三个2×2正方形。中间上方和右边各有一个。"),
        [216,689,409,781], [rect(273,721,300,750),rect(300,721,327,750),rect(327,721,354,750),rect(300,695,327,722),rect(365,721,393,750)],
        ["3 + 1 + 1 = 5"]),
      step(tr("아랫부분에 사다리꼴 세 개를 놓아요","Fit three trapezia in the hull","在船底拼入三个梯形"),
        tr("제대로 놓은 조각 두 개 사이에 거꾸로 돌린 조각을 끼우면 위는 6+2+6칸, 아래는 2+6+2칸이에요. 전체는 5+3＝8조각이에요.","An upside-down piece fits between two upright pieces. The top spans 6+2+6 units and the bottom spans 2+6+2. The ship uses 5+3＝8 pieces.","在两个正放的梯形之间插一个倒放的梯形。上边是6+2+6格，下边是2+6+2格。全船共用5+3＝8块。"),
        [110,738,410,783], [line(221,749,405,749),line(248,774,379,774),line(300,749,274,775),line(327,749,354,775)],
        ["5 + 3 = 8"])
      ], practice(
        tr("윗부분은 4×6 직사각형으로, 2×2 정사각형 조각을 써요. 아랫부분은 평행한 두 변이 22와 18이고 높이가 2인 사다리꼴로, 평행한 두 변이 6과 2이고 높이가 2인 조각을 써요. 겹침과 빈틈 없이 채울 때 모두 몇 조각이 필요한가요?","Tile a 4-by-6 upper rectangle with 2-by-2 squares. Tile a lower trapezoid with parallel sides 22 and 18 and height 2 with pieces of parallel sides 6 and 2 and height 2. How many pieces are needed in all?","上部是4×6的长方形，用2×2正方形铺满。下部是两条平行边长22和18、高为2的梯形，用两条平行边长6和2、高为2的梯形拼满。共需多少块？"),11,
        tr("위는 24÷4＝6조각이에요. 아래 넓이는 40이고 조각 하나는 8이어서 5조각이에요. 두 종류를 더하면 11이에요.","The top uses 24÷4＝6 pieces. The lower part has area 40 and each trapezoid has area 8, so it uses five pieces. The total is 11.","上部用24÷4＝6块。下部面积40，每块梯形面积8，所以用5块。共11块。"), tr("두 부분을 채우는 조각 수", "Pieces needed to tile two parts", "铺满两部分所需的块数"), tr("각 부분의 넓이를 조각 하나의 넓이와 비교해 봐요.", "Compare the area of each part with the area of one piece.", "把每部分的面积与一块拼片的面积比较。"))),

    lesson(5, "number", "sum-of-opposite-die-faces",
      tr("주사위에서 마주 보는 면","Opposite faces of a die","骰子的相对面"),
      tr("꼭짓점에서 만나는 세 면과 나머지 세 면을 한 쌍씩 이어요.","Pair each side at the vertex with its opposite face.","把顶点处的三个面分别与相对面配对。"), [
      step(tr("마주 보는 면의 합을 이용해요","Use the sum of each opposite pair","利用每对相对面的和"),
        tr("세 쌍 각각의 합은 7이에요. 꼭짓점에 모인 세 면의 합이 14이므로 각 맞은편 면을 함께 더하면 나머지 합은 7이에요.","The three opposite pairs each sum to 7. The three faces meeting at the vertex sum to 14, so the other three sum to 7.","三对相对面的和各为7。汇合在顶点的三个面之和为14，所以其余三个面之和为7。"),
        [106,815,673,860], [line(110,835,629,835),line(423,853,474,853)], ["3 × 7 − 14 = 7"]),
      step(tr("세 쌍에서 하나씩 골라요","Use one face from each pair","每对选一个数"),
        tr("맞은편 쌍은 1과 6, 2와 5, 3과 4예요. 한 쌍에 하나씩 고른 보기 중 합이 7인 것은 1, 2, 4예요.","The pairs are 1 and 6, 2 and 5, and 3 and 4. The selection with one from each pair and sum 7 is 1, 2, 4.","三对是1和6、2和5、3和4。每对取一个且和为7的数是1、2、4。"),
        [102,925,218,951], [rect(105,927,204,946)], ["1 + 2 + 4 = 7"])
      ], practice(
        tr("맞은편 두 면의 합이 7인 주사위에서 한 꼭짓점에 모인 세 면의 합이 12예요. 나머지 세 면에 적힌 수의 곱은 얼마인가요?","Opposite faces of a die sum to 7. Three faces at a vertex sum to 12. What is the product on the remaining three faces?","骰子相对两面的数之和是7。在一个顶点汇合的三个面之和是12。其余三个面上的数的积是多少？"),15,
        tr("나머지 면의 합은 21−12＝9예요. 마주 보는 쌍에서 하나씩 뽑아 합이 9가 되는 수는 1, 3, 5라 곱은 15예요.","The other faces sum to 21−12＝9. The selection with one from each pair is 1, 3, 5, whose product is 15.","其余三个面的和为21−12＝9。每对相对面各取一个得到1、3、5，积为15。"), tr("주사위의 마주 보는 면", "Opposite faces of a die", "骰子的相对面"), tr("먼저 주사위 여섯 면의 전체 합을 생각해 봐요.", "Start by thinking about the total of all six faces.", "先想想六个面上的数的总和。"))),

    lesson(6, "geometry", "read-solid-views-from-below",
      tr("입체도형을 아래에서 본 모양","Recognise a bottom view","辨认立体图形的下视图"),
      tr("매달린 도형에서 바로 아래를 향한 부분의 윤곽만 읽어요.","Read the outline facing directly down.","只看每个悬挂物体朝下的外轮廓。"), [
      step(tr("왼쪽부터 밑면을 짚어요","Point to the bases from left to right","从左到右找出底面"),
        tr("원기둥은 원, 육각기둥은 육각형, 정육면체는 정사각형, 원뿔은 원이에요. 화면에서 비스듬한 정사각형도 여전히 정사각형이에요.","The cylinder gives a circle, the hexagonal prism a hexagon, the cube a square and the cone a circle. A tilted square is still a square.","圆柱的底面是圆，六棱柱是六边形，正方体是正方形，圆锥是圆。转了方向的正方形仍是正方形。"),
        [483,104,662,170], [line(492,157,518,157),line(537,157,565,157),line(580,156,606,156),line(626,157,649,157)]),
      step(tr("네 윤곽을 순서대로 맞춰요","Match all four outlines in order","按顺序对照四个轮廓"),
        tr("원·육각형·정사각형·원이 순서대로 있는 B를 골라요.","B shows a circle, hexagon, square and circle in that order.","B依次是圆、六边形、正方形、圆。"),
        [106,185,330,242], [rect(134,188,323,236)])
      ], practice(
        tr("삼각기둥과 오각기둥, 원기둥이 밑면을 아래로 두고 매달려 있어요. 바로 아래에서 보이는 외곽에서 곧은 변은 모두 몇 개인가요?","A triangular prism, a pentagonal prism and a cylinder hang with their bases facing down. Altogether, how many straight sides appear in the outlines from below?","一个三棱柱、一个五棱柱和一个圆柱底面朝下悬挂。从正下方看，三个轮廓共有多少条直边？"),8,
        tr("삼각형에 3개, 오각형에 5개가 있고 원에는 곧은 변이 없어요. 합은 8개예요.","The triangle gives 3 straight sides, the pentagon 5, and the circle none. The total is 8.","三角形有3条，五边形有5条，圆没有直边。共8条。"), tr("아래에서 본 윤곽", "Outlines seen from below", "从下面看到的轮廓"), tr("각 입체도형의 밑면이 어떤 모양인지 떠올려 봐요.", "Think about what shape the base of each solid is.", "想一想每个立体图形的底面是什么形状。"))),

    lesson(7, "geometry", "fold-flaps-from-cut-grid",
      tr("종이를 잘라 세운 벽","Match four upright paper flaps","找出能折起四片竖面的图样"),
      tr("세워진 파란 면마다 접는 선의 길이와 높이를 세어요.","Count the length along the base and the height of each upright blue panel.","数出每块蓝色竖面沿底边的长度与高度。"), [
      step(tr("파란 면 네 장의 크기를 읽어요","Read the four panel sizes","读出四个竖面的尺寸"),
        tr("한 칸짜리 면이 하나 있어요. 너비 한 칸에 높이 두 칸인 면이 두 장, 너비와 높이가 모두 두 칸인 면이 한 장이에요.","There is one unit square, two panels one unit wide and two tall, and one panel two wide and two tall.","四个面中，一个是单格，两块宽1格、高2格，还有一块宽2格、高2格。"),
        [558,393,687,466], [line(586,413,586,439),line(609,405,620,401),line(623,423,623,449),line(654,407,654,436)]),
      step(tr("접는 선에서 자르는 선까지 재요","Measure from each crease to the cut","从每条折线量到剪线"),
        tr("E의 짧은 접는 선 세 개를 접으면 각각 높이 2, 1, 2인 면이 생겨요. 오른쪽의 긴 접는 선에서는 2×2 면이 일어나요.","E’s three short creases produce panels of heights 2, 1 and 2. The longer crease on the right raises the 2-by-2 panel.","E的三条短折线分别折出高2、1、2格的面。右侧长折线折出2×2的面。"),
        [218,548,319,625], [line(256,560,256,577),line(285,561,298,561),line(256,600,271,600),line(299,576,299,600)],
        [], [[248,574,"2"],[292,574,"1"],[266,614,"2"],[307,596,"4"]])
      ], practice(
        tr("점선을 따라 세운 종이 면 세 장의 너비와 높이는 (2, 3), (1, 2), (2, 1)이에요. 벽을 이루는 단위 정사각형은 모두 몇 개인가요?","Three paper flaps have width-and-height pairs (2, 3), (1, 2) and (2, 1). How many unit squares are in the upright flaps?","三片竖起的纸面，宽与高分别为(2, 3)、(1, 2)、(2, 1)。竖起的部分共有几个单位正方形？"),10,
        tr("각 면의 너비와 높이를 곱한 뒤 더하면 6+2+2＝10이에요.","Multiply width by height for each flap, then add 6+2+2＝10.","各面分别用宽乘高，再相加，6+2+2＝10。"), tr("세워진 종이 면의 단위 정사각형", "Unit squares in upright paper flaps", "竖起纸面中的单位正方形"), tr("각 면에 단위 정사각형이 몇 개 들어가는지 너비와 높이로 생각해요.", "Use the width and height to think about how many unit squares fit in each flap.", "用宽和高想一想每个纸面里有几个单位正方形。"))),

    lesson(8, "counting", "minimum-cover-on-a-ring",
      tr("꽃잎 여섯 자리를 덮는 최소 조각","Cover six petals with the fewest pieces","用最少的拼片盖住六个花瓣"),
      tr("한 조각이 닿는 두 꽃잎 사이에 항상 꽃잎 한 자리가 있어요.","A piece reaches two petals with one petal position between them.","一块拼片覆盖的两个花瓣，中间总隔一个花瓣的位置。"), [
      step(tr("한 칸씩 건너뛰어 두 무리로 나눠요","Split the petals into two groups","隔一个位置，把花瓣分成两组"),
        tr("꽃잎에 차례로 1부터 6까지 번호를 붙여요. 한 조각의 두 꽃잎은 1·3·5 안에 있거나 2·4·6 안에 있어요.","Number the petals 1 to 6 in order. Each piece connects a pair within 1, 3, 5 or a pair within 2, 4, 6.","顺次给花瓣编上1至6的号。每块拼片只能连接1、3、5中的两个，或2、4、6中的两个。"),
        [248,665,482,736], [[[273,698],[293,724],[265,710],[273,698]],[[292,698],[301,710],[273,724],[292,698]],line(435,676,468,690)],
        [], [[274,697,"1"],[294,697,"2"],[305,714,"3"],[293,728,"4"],[272,728,"5"],[261,713,"6"]]),
      step(tr("각 무리에 조각 두 개가 필요해요","Use at least two pieces in each group","每组至少用两块"),
        tr("조각 하나로는 세 꽃잎을 모두 덮을 수 없어요. 1과 3, 3과 5에 두 조각을 놓고, 2와 4, 4와 6에 두 조각을 놓으면 모두 덮여요.","One piece cannot cover all three petals in a group. Use pairs 1–3 and 3–5, then 2–4 and 4–6. Four pieces suffice.","一块无法盖住同组三个花瓣。用两块覆盖1和3、3和5，再用两块覆盖2和4、4和6。四块刚好能盖全。"),
        [248,685,318,736], [line(273,697,301,709),line(301,709,273,723),line(291,697,291,723),line(291,723,265,710)],
        ["2 + 2 = 4"], [[274,694,"1"],[294,695,"2"],[307,714,"3"],[293,729,"4"],[272,729,"5"],[260,714,"6"]])
      ], practice(
        tr("원 둘레의 여덟 자리에 1부터 8까지 번호를 붙였어요. 조각 하나는 사이에 한 자리를 둔 두 자리만 덮어요. 여덟 자리를 모두 덮으려면 최소 몇 조각이 필요한가요?","Eight numbered positions form a ring. Each piece covers two positions with exactly one position between them. What is the minimum number of pieces that cover all eight?","圆周上有编号1至8的八个位置。每块拼片覆盖恰好隔一个位置的两个位置。盖住所有八处最少要几块？"),4,
        tr("두 자리씩 덮으므로 적어도 네 조각이에요. 1과 3, 5와 7, 2와 4, 6과 8을 짝지으면 네 조각으로 돼요.","At least four pieces are needed. The pairs 1–3, 5–7, 2–4 and 6–8 cover all positions using four.","每块盖两处，至少用四块。配对1和3、5和7、2和4、6和8，四块就能盖全。"), tr("원 위의 자리 덮기", "Covering positions around a ring", "盖住圆周上的位置"), tr("조각이 덮는 두 자리를 짝지어 쓰며 빠지는 자리가 없는지 확인해요.", "Write the pairs of positions the pieces cover and check that none is missed.", "写出拼片覆盖的位置对，检查有没有漏掉的位置。"))),

    lesson(9, "number", "fraction-of-the-remainder",
      tr("남은 양의 분수만큼 덜기","Take a fraction of what remains","从余量中再取出一部分"),
      tr("둘째 사람이 먹는 양은 첫째가 먹고 남은 조각에서 구해요.","Find the second portion from the remaining slices.","用第一次吃完后的余量计算第二次吃掉的量。"), [
      step(tr("먼저 전체 8조각에서 구해요","Start with the eight slices","先用原来的八块计算"),
        tr("8조각의 1/4은 2조각이에요. 먼저 두 조각을 먹으면 6조각이 남아요.","One quarter of 8 is 2. That leaves 6 slices after the first portion.","8块的1/4是2块，第一次吃完后剩6块。"),
        [104,74,647,111], [line(327,94,343,94),line(206,94,285,94)], ["8 × 1/4 = 2", "8 − 2 = 6"]),
      step(tr("남은 6조각의 절반을 덜어요","Take half of the six remaining slices","再从余下的六块取一半"),
        tr("마리아는 남은 6조각의 1/2인 3조각을 먹어요. 그래서 3조각이 남아요.","Maria takes half of the 6 slices, or 3. That leaves 3 slices.","玛丽亚吃掉余下6块的1/2，也就是3块。因此还剩3块。"),
        [103,161,489,185], [rect(274,164,310,181)], ["6 × 1/2 = 3", "6 − 3 = 3"])
      ], practice(
        tr("24조각 중 먼저 전체의 1/3을 덜고, 이어 남은 것의 1/4을 덜었어요. 몇 조각이 남았나요?","Start with 24 pieces. Remove 1/3 of the whole, then 1/4 of the remainder. How many pieces are left?","共有24块，先取走总数的1/3，再取走余量的1/4。还剩几块？"),12,
        tr("8조각을 덜면 16조각이에요. 그중 4조각을 더 덜면 12조각이 남아요.","The first removal is 8, leaving 16. The second is 4, leaving 12.","第一次取走8块还剩16块，第二次取走4块还剩12块。"), tr("남은 것에서 다시 덜기", "Taking a fraction of what is left", "从剩下的部分再取出一部分"), tr("두 번째로 덜 때의 분수는 전체가 아니라 남은 조각에 적용해요.", "The second fraction applies to the pieces left, not to the whole.", "第二个分数要用在剩下的块数上，而不是总数上。"))),

    lesson(10, "geometry", "compose-two-line-reflections",
      tr("두 번 대칭이동한 캥거루","Follow two reflections of the kangaroo","追踪袋鼠的两次轴对称"),
      tr("아래 칸에서 왼쪽을 거치면 색칠한 칸까지 두 변을 지나가요.","From the bottom cell, go left and then into the shaded cell.","从底部三角形往左，再进入阴影三角形。"), [
      step(tr("지나가는 두 변을 표시해요","Mark the two reflection lines","标出经过的两条对称轴"),
        tr("아래 캥거루를 왼쪽 아래 칸으로 한 번 대칭이동해요. 다시 왼쪽 가운데의 가로선을 지나 색칠한 칸으로 대칭이동해요.","Reflect the bottom kangaroo into the lower-left triangle. Then reflect it across the horizontal edge into the shaded triangle.","先把底部的袋鼠沿一条边翻到左下，再沿左侧的水平边翻到阴影三角形。"),
        [531,303,655,415], [line(567,409,595,359),line(540,359,595,359)], [], [[573,386,"1"],[557,355,"2"]]),
      step(tr("두 번 뒤집었을 때 얼굴 방향을 봐요","Check the face after both reflections","检查翻折两次后的朝向"),
        tr("두 선이 이루는 작은 각은 60°예요. 차례로 두 번 뒤집으면 시계 방향으로 120° 돌린 모양이에요. 귀는 오른쪽으로, 주둥이는 왼쪽 아래로 향하는 D예요.","The two mirror lines are 60° apart. These two reflections turn the head 120° clockwise. In D the ears point right and the muzzle down and left.","两条对称轴的夹角为60°。依次翻折两次相当于顺时针旋转120°，耳朵朝右，嘴朝左下，与D相符。"),
        [349,369,439,432], [rect(370,373,435,423)], ["2 × 60° = 120°"])
      ], practice(
        tr("서로 만나는 두 대칭축이 이루는 작은 각은 45°예요. 두 선에 대해 차례대로 한 번씩 대칭이동합니다. 교점을 중심으로 시계 방향이나 반시계 방향으로 돌릴 수 있어요. 같은 결과를 만드는 두 방향 중 더 적게 돌리는 각은 몇 도인가요?","Two mirror lines meet at a smaller angle of 45°. Reflect a shape in the first line and then the second. What is the smaller rotation angle for this transformation about their intersection?","两条对称轴相交，较小的夹角为45°。图形先沿一条轴翻折，再沿另一条翻折。得到同样结果的较小旋转角是多少度？"),90,
        tr("두 대칭이동을 합치면 대칭축이 이루는 각의 두 배만큼 돌아요. 2×45°＝90°예요.","Two reflections rotate through twice the angle between the lines. That gives 2×45°＝90°.","两次轴对称合成的旋转角是两轴夹角的两倍，2×45°＝90°。"), tr("두 번의 대칭이동", "Two reflections in a row", "连续两次轴对称"), tr("두 대칭축이 이루는 각과 합친 결과의 관계를 생각해 봐요.", "Think about how the angle between the mirror lines relates to the combined result.", "想一想两条对称轴的夹角与合成结果之间的关系。"))),

    lesson(11, "number", "count-departure-intervals",
      tr("출발 간격과 걸린 시간","Count departure gaps and journey time","计算发车间隔和行程时间"),
      tr("마지막 차가 출발하는 시각부터 구해요.","Find the last departure before the last arrival.","先求最后一辆车的出发时间。"), [
      step(tr("차 열 대 사이에는 간격이 아홉 번이에요","Ten vehicles make nine gaps","十辆车之间有九个间隔"),
        tr("30명이 세 명씩 타니 차는 열 대예요. 첫 차는 13시에 바로 출발하므로 마지막 차까지 두 분 간격이 아홉 번 지나가요.","Thirty people fill ten vehicles. The first leaves at 13:00, so nine two-minute gaps pass before the final departure.","30人每3人一辆，共十辆车。第一辆13:00出发，最后一辆出发前经过九个两分钟的间隔。"),
        [102,451,670,503], [line(370,469,550,469),line(113,498,203,498)], ["30 ÷ 3 = 10", "(10 − 1) × 2 = 18"]),
      step(tr("마지막 차의 이동 시간을 더해요","Add the last vehicle’s journey","加上最后一辆车的行程时间"),
        tr("마지막 차가 13시 18분에 출발해 10분을 달리므로 13시 28분에 끝나요.","The last vehicle leaves at 13:18 and takes ten minutes, finishing at 13:28.","最后一辆车13:18出发，再行驶10分钟，于13:28结束。"),
        [103,571,508,599], [rect(276,574,330,595)], ["13:18 + 10 → 13:28"])
      ], practice(
        tr("36명이 네 명씩 차에 타요. 첫 차는 오후 2시에, 다음 차들은 3분 간격으로 출발해요. 차마다 이동에 8분이 걸리면 마지막 차는 오후 2시 몇 분에 도착하나요?","Thirty-six people ride four to a vehicle. The first vehicle leaves at 2 pm, with departures three minutes apart. Each journey takes eight minutes. How many minutes past 2 does the last vehicle arrive?","36人每4人一辆车。第一辆下午2点出发，之后每隔3分钟发一辆。每辆车行驶8分钟。最后一辆在下午2点过多少分钟到达？"),32,
        tr("차 아홉 대 사이의 간격은 8번이에요. 8×3+8＝32분이에요.","Nine vehicles give eight gaps. Add the journey time to get 8×3+8＝32 minutes.","九辆车之间有八个间隔。加上行程时间，8×3+8＝32分钟。"), tr("출발 간격과 도착 시각", "Departure gaps and arrival time", "发车间隔与到达时间"), tr("먼저 차가 모두 몇 대 필요한지 세어 봐요.", "First work out how many vehicles are needed altogether.", "先算出一共需要几辆车。"))),

    lesson(12, "geometry", "congruent-grid-splits",
      tr("뒤집어 겹치는 두 조각","Find a cut that makes congruent pieces","找出能切成全等两块的剪法"),
      tr("한 조각을 뒤집을 수 있어요. 튀어나온 부분과 오목한 부분을 함께 맞춰 봐요.","You may flip a piece. Compare both the notches and the protrusions.","可以翻转其中一块。把凹口和凸出的部分都对照看看。"), [
      step(tr("D의 절단선을 따라가요","Trace the cut in D","沿D的剪线走"),
        tr("D의 자르는 선을 색칠해 보세요. 왼쪽 조각은 위가 오목하고 오른쪽 조각은 아래가 뾰족해요. 격자에서 다른 길이와 방향도 차례로 비교해야 해요.","Trace D’s cut. The left piece has a notch at the top and the right piece a point at the bottom. Compare the lengths and turns of the other edges on the grid too.","描出D的剪线。左块上方有凹口，右块下方有尖角。还要在方格纸上逐段比较其余边的长短和方向。"),
        [106,826,240,925], [[[166,828],[182,845],[166,862],[182,879],[200,862],[216,879],[200,896]]]),
      step(tr("가로와 세로 방향을 바꾸어 겹쳐요","Swap across and down, then superimpose","把横向和纵向互换后重合"),
        tr("한 조각의 가로 이동과 세로 이동을 서로 바꿔 뒤집은 뒤 옮겨 봐요. D에서는 긴 곧은 변과 톱니 모양 절단선의 꼭짓점이 차례로 맞아요.","Flip one piece by swapping the across and down movements on the grid, then slide it. In D the long straight edges and each corner of the jagged cut line up.","把一块上的横向与纵向位移互换，相当于沿对角线翻转。再平移，D的长直边和锯齿剪线上的各个顶点都会重合。"),
        [106,826,240,925], [[[132,829],[132,895],[199,895]],[[167,829],[233,829],[233,895]]], [],
        [[146,861,"1"],[226,855,"2"]])
      ], practice(
        tr("단위 격자에서 한 조각의 꼭짓점 P가 (3, 1)에 있어요. 대각선 y＝x를 기준으로 뒤집고 오른쪽으로 5, 위로 1만큼 옮겼어요. 새 점 P의 세로 좌표는 얼마인가요?","On a unit grid, vertex P is at (3, 1). Reflect the piece in y＝x, then move it 5 units right and 1 up. What is the new vertical coordinate of P?","单位方格上顶点P在(3, 1)。沿对角线y＝x翻转，再向右平移5格、向上平移1格。新顶点P的纵坐标是多少？"),4,
        tr("뒤집으면 가로와 세로를 바꿔 (1, 3)이에요. 위로 1칸 올리면 세로 좌표는 4예요.","Reflection swaps the coordinates to (1, 3). Moving up by 1 gives a vertical coordinate of 4.","翻转后横、纵坐标互换，得到(1, 3)。再向上1格，纵坐标为4。"), tr("뒤집고 옮긴 점의 좌표", "Coordinates after a flip and a move", "翻转再平移后的点坐标"), tr("먼저 뒤집은 점의 좌표를 구한 다음 옮겨요.", "Find the reflected point first, then apply the move.", "先求出翻转后的点，再做平移。"))),

    lesson(13, "number", "recover-swapped-clock-digits",
      tr("자리 두 곳이 바뀐 시각","Recover a time from swapped digits","还原交换了两位数字的时间"),
      tr("거꾸로 바꾼 뒤 00~23시, 00~59분이 되는 경우를 골라요.","Undo a swap and check for hours 00–23 and minutes 00–59.","把两位换回去，再检查小时是否为00–23、分钟是否为00–59。"), [
      step(tr("지금의 실제 시각을 찾아요","Recover the current real time","还原现在的实际时间"),
        tr("69분은 없어요. 분의 십의 자리 6을 1 또는 5와 바꿔야 해요. 1과 바꾸면 65:19로 시가 안 맞고, 5와 바꾼 16:59만 실제 시각이에요.","69 is outside the minute range. Swap its 6 with 1 or 5. Swapping with 1 gives 65:19, outside the hour range. Swapping with 5 gives the only real time, 16:59.","69分超出范围，所以要把分钟十位的6与1或5交换。与1交换得到65:19，小时超出范围。只有与5交换后的16:59有效。"),
        [103,71,672,107], [line(184,101,216,101)], ["15:69 → 16:59"]),
      step(tr("1분을 더하고 같은 자리를 바꿔요","Add a minute and swap the same positions","加一分钟，再交换同样两位"),
        tr("16시 59분에 1분을 더하면 17시 00분이에요. 시의 일의 자리 7과 분의 십의 자리 0이 다시 자리를 바꾸면 화면에는 10:70이 보여요.","One minute after 16:59 is 17:00. Swap the units digit of the hour, 7, with the tens digit of the minutes, 0. The display shows 10:70.","16:59过一分钟是17:00。将小时个位7与分钟十位0再次交换，屏幕显示10:70。"),
        [103,149,549,172], [rect(105,151,162,170)], ["16:59 → 17:00 → 10:70"])
      ], practice(
        tr("24시간제 시계의 네 자리 중 두 자리의 위치가 바뀌어 화면에 14:69가 보여요. 실제 시각으로 1분 후에도 같은 두 위치가 바뀌어 보여요. 그때 화면에서 분을 나타내는 두 자리 숫자는 무엇인가요?","A 24-hour clock swaps two positions in its four-digit display and shows 14:69. A minute later the same positions are swapped. What two-digit number appears in the minutes part?","24小时制电子钟的四个数位有两个交换了位置，显示14:69。一分钟后仍交换同样两位，分钟部分显示的两位数是多少？"),60,
        tr("분의 십의 자리 6을 시의 일의 자리 4와 바꾸면 실제 시각은 16:49예요. 1분 뒤 16:50에서 같은 자리를 바꾸면 15:60이에요.","Undoing the swap gives 16:49. One minute later the real time is 16:50, which displays as 15:60 after the same swap.","还原交换得16:49。一分钟后实际是16:50，再交换同样两位，显示15:60。"), tr("자리가 바뀐 전자시계", "A digital clock with swapped digits", "数位被交换的电子钟"), tr("바뀐 두 자리를 되돌려 가능한 실제 시각부터 찾아요.", "Undo the swap to find which real times are possible.", "先把交换的两位换回来，找出可能的实际时间。"))),

    lesson(14, "geometry", "unfold-a-double-sided-strip",
      tr("흰 면과 파란 면을 차례로 펼치기","Unfold a two-sided paper strip","按顺序展开双色纸带"),
      tr("아래쪽 끝의 흰 삼각형에서 시작해 이웃 면을 차례로 따라가요.","Start at the white triangle at the lower end and follow the sections.","从下端的白色三角形开始，沿纸带逐片走。"), [
      step(tr("아래 흰 삼각형부터 접힌 경로를 읽어요","Trace from the lower white triangle","从下方白色三角形沿折叠路线走"),
        tr("아래에서 흰색, 파랑, 흰색, 파랑, 흰색, 파랑 순으로 이어져요. 접을 때마다 다음 면의 색이 바뀌고, 이웃 면이 일부를 가릴 수 있어요.","From the lower end, the faces alternate white, blue, white, blue, white and blue. A fold changes the side facing you and may hide part of the next section.","从下端开始，露出的面依次是白、蓝、白、蓝、白、蓝。每折一次，朝上的颜色就换一次，有的部分会被邻面遮住。"),
        [550,263,676,385], [[[580,371],[570,348],[597,324],[614,307],[634,281],[659,303]]],
        [], [[587,373,"1"],[568,342,"2"],[599,330,"3"],[608,301,"4"],[640,278,"5"],[659,309,"6"]]),
      step(tr("펴 놓은 띠에서 첫 두 접는 선을 맞춰요","Match the first two creases on the flat strip","对照展开后最前面的两条折线"),
        tr("끝의 삼각형을 펴면 첫 선은 왼쪽 위에서 오른쪽 아래로 내려가요. 두 번째는 반대로 올라가요. 두 조건을 함께 만족하는 띠는 D예요.","Unfold the end triangle. Its crease slopes down to the right on the straight strip. The next crease slopes up to the right. Only D has both in order.","展开端部的三角形，第一条折线从左上斜向右下，第二条反过来向右上。只有D按这个顺序排列。"),
        [113,378,423,415], [line(145,382,171,409),line(200,408,226,383),rect(143,381,416,409)]),
      step(tr("나머지 세 선도 차례로 접어 확인해요","Check the last three folds","按顺序验证后三条折线"),
        tr("세 번째와 네 번째는 오른쪽 위로 올라가고, 마지막은 오른쪽 아래로 내려가요. 이대로 접으면 파란 면 두 개가 계단처럼 나란하고, 끝의 작은 파란 면은 오른쪽에 남아요.","The third and fourth creases slope up to the right, and the last slopes down to the right. Folding them gives the two stepped blue faces and the small blue end on the right.","第三、四条折线向右上斜，最后一条向右下斜。按这些线折叠，会得到呈阶梯状的两块蓝面，以及最右端的小蓝面。"),
        [113,378,423,415], [line(253,408,279,383),line(307,408,333,383),line(362,382,388,408)])
      ], practice(
        tr("흰색과 파란색인 종이 띠를 일곱 선에 따라 접었어요. 접은 뒤 여덟 부분 모두에서 위를 향한 면을 확인했어요. 첫째는 흰색이고 이웃한 부분의 색은 언제나 달라요. 파란색 면은 몇 개인가요?","A two-sided strip is folded along seven creases. Its eight sections face alternately white and blue, starting with white. How many sections face blue?","双色纸带沿七条折线折成八段。各段朝上的颜色白蓝交替，第一段为白色。朝上为蓝色的有几段？"),4,
        tr("둘째, 넷째, 여섯째, 여덟째 면이 파란색이에요.","Sections 2, 4, 6 and 8 face blue.","第2、4、6、8段为蓝色。"), tr("접은 종이 띠의 색", "Colours on a folded paper strip", "折叠纸带上的颜色"), tr("이웃한 부분의 색이 어떻게 달라지는지 차례로 적어 봐요.", "List the sections in order and note how the colour changes from one to the next.", "按顺序写出各段，看相邻两段的颜色怎样变化。"))),

    lesson(15, "number", "place-zero-in-equal-sum-rows",
      tr("합이 같은 세 줄에 0 놓기","Place zero in equal-sum rows","在等和的三行中确定0的位置"),
      tr("모든 숫자의 합을 세 줄로 나눈 뒤 0을 두 칸짜리 줄에 놓아 봐요.","Find each row sum, then try putting zero in a two-cell row.","先求每行的和，再试着把0放入只有两格的一行。"), [
      step(tr("세 줄의 합을 똑같이 나눠요","Find the common row sum","求每一行的和"),
        tr("0부터 6까지 더하면 21이에요. 세 줄의 합이 모두 같으므로 한 줄의 합은 7이에요.","The numbers 0 to 6 total 21. Three equal row sums are therefore 7 each.","0到6的和为21。三行的和相同，所以每行是7。"),
        [568,460,670,568], [line(613,461,663,461),line(574,498,664,498),line(575,564,632,564)], ["21 ÷ 3 = 7"]),
      step(tr("0은 세 칸짜리 줄에 있어요","Zero belongs in the three-cell row","0只能放在三格的一行"),
        tr("두 칸짜리 줄에 0을 쓰면 다른 칸에는 7이 있어야 해요. 7은 주어지지 않았으므로 가운데 줄에 0이 있고 그 줄의 곱은 0이에요.","If zero occupied a two-cell row, the other cell would have to contain 7, which is unavailable. So zero is in the middle row, making its product 0.","若把0放在两格的一行，另一格必须填7，但没有7。因此0在中间一行，这一行的乘积为0。"),
        [568,460,670,568], [rect(572,500,666,530)], ["0 × a × b = 0"])
      ], practice(
        tr("0부터 8까지를 한 번씩 써서 2칸, 5칸, 2칸인 세 줄을 만들어요. 세 줄의 합이 모두 같을 때, 5칸짜리 줄에 있는 수의 곱은 얼마인가요?","Place 0 to 8 once each in rows of two, five and two cells. All three rows have the same sum. What is the product in the five-cell row?","把0到8各用一次，分别填入两格、五格、两格的三行。三行的和相同。五格那一行各数的积是多少？"),0,
        tr("전체 36을 세 줄로 나누면 한 줄은 12예요. 두 칸짜리 줄에 0을 놓으면 다른 수가 12여야 하므로 0은 5칸짜리 줄에 있어요. 곱에 0이 들어 있으므로 곱은 0이에요.","The total 36 gives 12 per row. Zero in a two-cell row would require a 12 beside it, so zero is in the five-cell row. The product therefore includes 0 and equals 0.","总和36除以3得12。若0在两格的行中，另一格必须是12，所以0只能放在五格的一行，因此该行各数的积为0。"), tr("합이 같은 세 줄", "Three rows with the same sum", "和相同的三行"), tr("먼저 모든 수의 합을 구한 뒤 세 줄로 똑같이 나눠 봐요.", "Find the total of all the numbers first, then share it equally among the three rows.", "先求出所有数的总和，再平均分给三行。"))),

    lesson(16, "number", "sum-overlapping-pairs-after-folds",
      tr("접힌 종이에서 같은 자리에 겹친 수","Add the numbers pierced after folding","求折叠后被针穿过的数之和"),
      tr("처음 한 번 접을 때 같은 자리에 겹치는 두 수의 합을 보세요.","Look at the sum of each pair that meets in the first fold.","观察第一次对折后重叠的两数之和。"), [
      step(tr("첫 접기에서 양 끝의 수를 짝지어요","Pair outer numbers in the first fold","第一次对折时从两端配对"),
        tr("1과 16, 2와 15, …, 8과 9가 겹쳐요. 겹친 한 쌍의 합은 모두 17이에요.","The first fold pairs 1 and 16, 2 and 15, and so on through 8 and 9. Every pair adds to 17.","第一次折叠使1与16、2与15，直到8与9分别重叠。每对的和都是17。"),
        [101,625,470,681], [rect(107,634,123,653),rect(346,634,365,653),line(118,656,354,656),line(346,677,462,677)],
        ["1 + 16 = 2 + 15 = 17"]),
      step(tr("여덟 겹 안의 네 쌍을 더해요","Add four pairs in the eight layers","把八层中的四对相加"),
        tr("16칸이 2칸으로 줄었으므로 한 위치에는 8겹이 쌓여요. 처음에 겹친 쌍은 함께 움직이므로 17이 되는 네 쌍이 뚫려요.","Folding 16 positions down to 2 leaves eight layers at each position. The first pairs stay together, so the needle pierces four pairs of sum 17.","16格折成2格，每个位置叠了8层。第一次配对的两数始终在一起，因此针穿过四对和为17的数。"),
        [99,928,574,949], [rect(197,930,239,947)], ["16 ÷ 2 = 8", "4 × 17 = 68"])
      ], practice(
        tr("1부터 24까지 차례로 적은 띠를 포개어 24칸이 12칸, 6칸, 3칸이 되도록 끝을 맞춰 반으로 접어요. 한 위치를 바늘로 뚫으면 뚫린 수의 합은 얼마인가요?","Number a strip from 1 to 24. Fold it in half, matching the ends, to make 12, then 6, then 3 positions. Pierce one position. What is the sum of the pierced numbers?","在纸带上依次写1至24。每次让两端重合对折，依次得到12格、6格、3格。用针穿过其中一格，求被穿过的数之和。"),100,
        tr("처음 짝이 된 두 수의 합은 25예요. 한 위치에는 여덟 겹, 곧 25가 되는 네 쌍이 있어 합이 100이에요.","Each pair from the first fold adds to 25. Eight layers hold four such pairs, so the sum is 100.","第一次重叠的每对数之和为25。每格有八层，也就是四对，和为100。"), tr("접은 띠를 바늘로 뚫기", "Piercing a folded strip", "用针穿过折好的纸带"), tr("처음 한 번 접었을 때 겹치는 두 수의 합을 살펴봐요.", "Look at the sum of each pair that lands together in the first fold.", "观察第一次对折后重叠在一起的两数之和。"))),

    lesson(17, "geometry", "subtract-shared-edge-lengths",
      tr("붙인 도형의 둘레","Find the shared sides from the perimeter","由周长求拼合处的边长"),
      tr("붙이고 나면 바깥 둘레에서 빠지는 변을 모두 표시해요.","Find the edges that stop being part of the outer perimeter.","标出拼合后不再位于外边界上的边。"), [
      step(tr("네 사다리꼴이 맞댄 곳을 찾아요","Trace the four shared joins","找出四处拼接线"),
        tr("사다리꼴 네 개의 둘레를 따로 더하면 88 cm예요. 가운데 교차점에서 네 방향으로 AB와 같은 길이의 변이 맞닿아요.","Separately the four perimeters total 88 cm. Four joins extend from the centre, each the length of AB.","四个梯形分开时周长共88厘米。从中心向四个方向各有一段拼接线，每段长度都等于AB。"),
        [521,97,673,184], [line(566,132,566,150),line(611,141,629,141),line(629,123,629,141),line(629,141,648,141),line(629,141,629,160)], ["4 × 22 = 88"]),
      step(tr("맞댄 변은 두 번씩 빼요","Each shared join was counted twice","每条拼接边原来算了两次"),
        tr("붙이면 각 맞댄 곳에서 양쪽 사다리꼴의 변이 둘레에서 빠져요. 88−56＝32 cm는 AB 여덟 개의 길이예요.","At each join, both trapezia lose an outer edge. The missing 88−56＝32 cm is eight copies of AB.","每处拼接都会让两块梯形各少算一条外边。少掉的88−56＝32厘米等于八条AB的长度。"),
        [521,97,673,184], [line(611,141,629,141),line(629,123,629,141),line(629,141,648,141),line(629,141,629,160)], ["88 − 56 = 32", "32 ÷ 8 = 4"])
      ], practice(
        tr("둘레 20 cm인 조각 다섯 개를 일렬로 붙였어요. 맞댄 곳 네 군데에서는 길이가 같은 변끼리 맞댔고, 완성한 도형의 둘레는 76 cm예요. 맞댄 변 하나는 몇 cm인가요?","Join five pieces of perimeter 20 cm in a line. Each of the four joins has the same edge length. The combined perimeter is 76 cm. What is the length, in centimeters, of one joined edge?","把五块周长各20厘米的拼片排成一列。四处拼接边长相同。拼成的图形周长为76厘米。每处拼接边长几厘米？"),3,
        tr("100−76＝24 cm가 줄었어요. 네 군데에서 양쪽 변이 사라져 24÷8＝3 cm예요.","The total drops by 100−76＝24 cm. Four joins remove eight edges, so each is 3 cm.","周长减少100−76＝24厘米。四处拼接共少算八条边，所以每条长3厘米。"), tr("붙인 도형의 둘레", "Perimeter of joined pieces", "拼合图形的周长"), tr("조각을 붙일 때 바깥 둘레에서 사라지는 변이 몇 개인지 세어 봐요.", "Count how many edges leave the outer perimeter when the pieces are joined.", "数一数拼合时有多少条边不再属于外边界。"))),

    lesson(18, "number", "find-a-partial-final-turn",
      tr("차례대로 가져가다가 남은 것 받기","Find the short final turn","找出最后一次不足的轮次"),
      tr("피터의 차례에 가져가는 수만 먼저 나열해요.","List only the amounts due on Peter’s turns.","先只列出轮到彼得时应拿的数量。"), [
      step(tr("피터가 얼마를 받았을지 찾아요","Compare Peter’s full turns","比较彼得拿足时的数量"),
        tr("피터의 차례는 2, 5, 8, 11개 순서예요. 2+5+8＝15이고 11개를 다 받으면 26이 돼요. 25를 받았으므로 마지막에는 10개만 받았어요.","Peter is due 2, 5, 8 and 11 sweets. The first three total 15, while taking all 11 next would make 26. With a total of 25, he must take just 10 on the last turn.","彼得依次应拿2、5、8、11颗。前三次共15颗，第四次拿足11颗会达到26颗。总共拿了25颗，所以第四次只拿10颗。"),
        [101,263,670,334], [line(105,301,507,301),line(224,330,363,330)], ["2 + 5 + 8 = 15", "25 − 15 = 10"]),
      step(tr("마지막 차례 전까지 받은 양을 합쳐요","Add all earlier turns and the last ten","加上前面所有轮次和最后的10颗"),
        tr("피터의 마지막 차례 전에는 세 사람이 1개부터 10개까지 차례대로 가져갔어요. 그 합인 55에 남아 있던 10을 더해요.","Before Peter’s last turn, the three people take the amounts 1 through 10. Add the remaining 10 to their total of 55.","彼得最后一次之前，三人已依次拿走1到10颗，共55颗。再加上最后剩下的10颗。"),
        [103,453,504,478], [rect(442,456,487,473)], ["1 + 2 + … + 10 = 55", "55 + 10 = 65"])
      ], practice(
        tr("세 사람이 각각 첫째, 둘째, 셋째 차례를 맡고, 1개부터 매번 하나씩 더 가져가요. 모자라는 마지막 차례는 남은 것을 다 가져가요. 둘째 사람이 모두 14개를 받았다면 처음에는 몇 개가 있었나요?","Three people take turns taking 1, 2, 3 and so on, one more each turn. If fewer remain, the person takes them all. If the second person collects 14 in total, how many items were there at the start?","三人依次拿1、2、3颗……每轮比上轮多拿一颗。如果剩余不够，就把剩下的全拿走。排第二的人共拿了14颗，原来一共有多少颗？"),35,
        tr("둘째는 2개와 5개를 받은 뒤 8개 차례에 7개를 받아요. 1부터 7까지의 합 28에 마지막 7을 더하면 35예요.","The second person takes 2 and 5, then takes 7 rather than 8. The earlier turns take 28 items, so the total is 28+7＝35.","第二个人先拿2颗和5颗，轮到拿8颗时只剩7颗。前七轮拿走28颗，再加7颗，共35颗。"), tr("하나씩 더 가져가기", "Taking one more each turn", "每轮多拿一个"), tr("둘째 사람의 차례마다 가져가야 하는 개수를 나열해 봐요.", "List how many the second person should take on each of their turns.", "列出第二个人每次轮到时应该拿的数量。"))),

    lesson(19, "geometry", "nested-rectangular-rings",
      tr("정사각형을 두른 직사각형의 변","Find side lengths in two square rings","求两层方形框中的边长"),
      tr("가운데 검은 정사각형부터 바깥쪽으로 한 겹씩 계산해요.","Work outwards from the black square, one ring at a time.","从中央黑色正方形开始，一层一层向外算。"), [
      step(tr("흰 테두리의 짧은 변을 구해요","Find the width of the white ring","求白色框的宽"),
        tr("흰 직사각형의 긴 변 15는 검은 정사각형의 변 7에 짧은 변 하나를 더한 길이예요. 짧은 변은 8, 흰 테두리의 바깥 변은 15+8＝23이에요.","A white rectangle’s length 15 is the black side 7 plus one short side. The short side is 8, giving the white square an outer side of 23.","白色长方形的长边15等于黑色正方形的边长7加一条短边。短边是8，白色框外侧边长为23。"),
        [548,521,658,626], [rect(575,545,627,598),rect(592,562,610,581)], ["15 − 7 = 8", "15 + 8 = 23"]),
      step(tr("회색 테두리도 같은 방법으로 구해요","Repeat for the grey ring","同样计算灰色框"),
        tr("회색 직사각형의 긴 변 29는 23에 짧은 변을 더한 길이예요. 회색의 짧은 변은 6이므로 전체 정사각형의 변은 29+6이에요.","A grey rectangle’s length 29 is 23 plus its short side. The short side is 6, giving the whole square a side of 29+6.","灰色长方形的长边29等于23加一条短边。灰色短边是6，整个正方形的边长是29+6。"),
        [548,521,658,626], [rect(562,532,641,612),line(575,530,640,530)], ["29 − 23 = 6", "29 + 6 = 35"])
      ], practice(
        tr("중앙 정사각형의 변은 6 cm예요. 긴 변이 18 cm인 같은 흰 직사각형 네 개를 한 변마다 돌려 둘러 정사각형을 만들고, 같은 방법으로 긴 변이 38 cm인 회색 직사각형 네 개로 한 겹 더 둘렀어요. 전체 변은 몇 cm인가요?","A central square has side 6 cm. Surround it with four identical white rectangles of length 18 cm in a pinwheel to form a square. Add an outer pinwheel of four identical gray rectangles of length 38 cm. Find the final square’s side length in centimeters.","中央正方形边长6厘米。用四个长边为18厘米的相同白色长方形依次相扣围成一个正方形，再用四个长边为38厘米的相同灰色长方形以同样方式围出一层。最终正方形边长几厘米？"),46,
        tr("흰 테두리의 폭은 18−6＝12, 바깥 변은 30이에요. 회색 테두리의 폭은 38−30＝8이라 최종 변은 46이에요.","The white ring has width 18−6＝12 and outer side 30. The gray ring has width 38−30＝8, so the final side length is 46 cm.","白框宽18−6＝12，外侧边长30。灰框宽38−30＝8，最终边长46。"), tr("정사각형을 두른 직사각형", "Rectangles around a square", "围住正方形的长方形"), tr("가운데 정사각형에서 바깥으로 한 겹씩 변의 길이를 구해요.", "Work outwards from the central square and find the side length one ring at a time.", "从中央正方形开始，一层一层向外求边长。"))),

    lesson(20, "number", "redistribute-equal-shares",
      tr("사람 수가 줄 때 다시 나누기","Redistribute an equal share","人数减少后重新均分"),
      tr("80개를 더 주었을 때 늘어난 4개씩을 이용해 사람 수를 구해요.","Use the extra four per person to find the number of students.","利用多出的80个苹果和每人多分的4个，求人数。"), [
      step(tr("학생이 모두 몇 명인지 구해요","Find the number of students","求一共有多少名学生"),
        tr("학생 수는 그대로고 사과만 80개 늘어났어요. 모두에게 4개씩 더 줄 수 있으므로 20명이에요.","The number of students stays the same. The extra 80 apples give each student 4 more, so there are 20 students.","人数不变，多出的80个苹果使每人多分4个，所以有20人。"),
        [101,742,671,780], [line(128,773,499,773)], ["80 ÷ 4 = 20"]),
      step(tr("빠진 학생 몫을 남은 학생에게 나눠요","Share the absent students’ portions","把少来的学生那份分给留下的人"),
        tr("8명이 빠지면 12명이 남아요. 이들이 6개씩 더 받으니 빠진 학생의 몫은 72개였어요. 원래 한 명당 9개라 전체는 180개예요.","When 8 leave, 12 remain. Their six extra apples each come from the absent students’ 72 apples. The original share is 9 apples each, or 180 total.","少8人后剩12人。每人多分6个，共72个，正是原来8人的份。原来每人9个，所以总数是180个。"),
        [102,916,395,942], [rect(183,919,238,940)], ["12 × 6 = 72", "72 ÷ 8 = 9", "20 × 9 = 180"])
      ], practice(
        tr("귤을 학생들에게 똑같이 나눠요. 귤이 60개 더 있으면 한 명이 3개 더 받아요. 학생이 5명 적으면 같은 귤을 나눠 한 명이 4개 더 받아요. 처음에 귤은 몇 개였나요?","Share some oranges equally. With 60 extra oranges, each student gets 3 more. With 5 fewer students and the original oranges, each gets 4 more. How many oranges were there originally?","把一些橘子平均分给学生。若多60个，每人多分3个。若少5名学生、仍分原来的橘子，每人多分4个。原来有多少个橘子？"),240,
        tr("학생은 60÷3＝20명이에요. 빠진 다섯 명의 몫을 15명에게 4개씩 주니 60개예요. 원래 한 명당 12개이고 전체는 240개예요.","There are 60÷3＝20 students. The five absent students’ shares supply 4 each to 15, or 60. The original share is 12 each, giving 240.","学生有60÷3＝20人。少来的5人原先的份让其余15人每人多4个，共60个。原来每人12个，总数240个。"), tr("학생 수가 줄면 나누는 몫", "Shares when there are fewer students", "人数减少后的每人份数"), tr("귤이 더 있을 때 늘어나는 몫으로 학생 수를 먼저 구해 봐요.", "Use the extra share per student in the first situation to find the number of students.", "先用第一种情况中每人多分的个数求出学生人数。"))),

    lesson(21, "counting", "filter-by-exact-position-matches",
      tr("맞는 위치가 한 곳씩인 경로","Find the route with one match per claim","找出每句只对一个位置的路线"),
      tr("도시 이름과 경로의 몇 번째 자리인지 함께 비교해요.","Compare both the city and its position.","要同时比较城市和它在路线中的位置。"), [
      step(tr("같은 자리에 있는 도시만 세어요","Count only cities in matching positions","只数位置也相同的城市"),
        tr("경로마다 출발, 경유, 도착의 세 칸을 만들어 비교해요. 도시 이름이 같아도 칸의 위치가 다르면 세지 않아요.","Compare the departure, middle stop and destination by column. A repeated city in a different column does not count.","把出发地、途经地、目的地分成三列进行比较。同一城市若出现在不同列，不算位置相同。"),
        [103,103,498,152], [line(109,120,320,120),line(109,136,320,136),line(109,151,320,151)]),
      step(tr("세 진술에서 하나씩 맞는 보기를 골라요","Find the option with one match in each claim","找出三句话各对一处的选项"),
        tr("B는 첫 진술의 경유지 시카고, 둘째의 도착지 캔자스시티, 셋째의 출발지 샌프란시스코와 맞아요. 이외의 보기는 어떤 진술에서 두 곳 이상 맞거나 한 곳도 맞지 않아요.","B matches Chicago in the middle of claim 1, Kansas City at the end of claim 2 and San Francisco at the start of claim 3. Each other option matches too many or too few in at least one claim.","B与第一句的途经地芝加哥、第二句的目的地堪萨斯城、第三句的出发地旧金山相符。其他选项至少有一句匹配得太多或太少。"),
        [103,344,651,364], [line(131,357,210,357),line(224,357,269,357),line(286,357,355,357)],
        ["1, 1, 1"])
      ], practice(
        tr("세 사람의 진술은 (1, 2, 3), (1, 4, 5), (6, 4, 3)이며, 각 진술에는 실제 경로와 같은 위치의 장소가 딱 한 곳씩 있어요. 후보는 ① (1, 2, 5) ② (6, 2, 5) ③ (6, 4, 3) ④ (3, 6, 5)예요. 맞는 후보의 번호를 쓰세요.","Three claimed routes are (1, 2, 3), (1, 4, 5) and (6, 4, 3). Each has exactly one place in the same position as the real route. The options are 1: (1, 2, 5), 2: (6, 2, 5), 3: (6, 4, 3), 4: (3, 6, 5). Which option number is correct?","三条陈述路线是(1, 2, 3)、(1, 4, 5)、(6, 4, 3)。每条恰有一处与实际路线同一位置的地点相同。候选为①(1, 2, 5)、②(6, 2, 5)、③(6, 4, 3)、④(3, 6, 5)。应选几号？"),2,
        tr("2번은 첫 진술의 가운데 2, 둘째의 마지막 5, 셋째의 처음 6과 각각 맞아요.","Option 2 matches the middle 2, the final 5 and the initial 6 in the three claims, respectively.","第2项分别对上第一句中间的2、第二句最后的5和第三句开头的6。"), tr("위치가 맞는 경로 찾기", "Finding the route with matching positions", "找出位置相符的路线"), tr("후보마다 세 진술과 같은 위치에서 일치하는 곳을 세어 봐요.", "For each option, count the places that match each claim in the same position.", "对每个候选路线，数一数与三条陈述在同一位置相同的地点。"))),

    lesson(22, "geometry", "compare-areas-on-a-unit-grid",
      tr("격자 그림의 넓이 비교","Compare areas on a unit grid","比较方格图中的面积"),
      tr("색칠한 부분을 가로세로로 나누거나 큰 직사각형에서 빼요.","Split the shaded shapes or subtract from a bounding rectangle.","可以把阴影分成几块，也可以从外接长方形中减去空白。"), [
      step(tr("네 그림에서 7칸을 만들어요","Find the four areas of seven","找出四个面积为7的图形"),
        tr("A는 직사각형 두 개와 삼각형으로 2+3+2예요. B는 6+1, D는 위 삼각형과 아래 사다리꼴로 2+5예요. E는 9에서 오른쪽 위와 왼쪽의 삼각형 0.5, 1.5를 빼요. 네 넓이는 모두 7이에요.","A gives 2+3+2 by rows, and B gives 6+1. D gives 2+5 from a triangle and a trapezium. E is 9 minus triangles of areas 0.5 and 1.5. Each area is 7.","A分为2+3+2，B分为6+1，D分成面积2的三角形和面积5的梯形。E从9中减去面积0.5和1.5的两个三角形。这四个图形的面积都是7。"),
        [111,472,373,665], [line(149,519,195,519),rect(307,521,351,548),line(151,615,178,615),rect(306,598,350,644)],
        [], [[201,488,"7"],[357,488,"7"],[201,593,"7"],[357,593,"7"]]),
      step(tr("C는 둘러싼 직사각형에서 빼요","Subtract empty parts from C’s rectangle","从C的外接长方形减去空白"),
        tr("C가 들어 있는 3×4 직사각형의 넓이는 12예요. 위 오른쪽 삼각형 1, 아래 홈의 삼각형 1, 왼쪽 삼각형 2를 빼면 8이에요.","C fits in a 3-by-4 rectangle of area 12. Subtract the upper-right triangle of area 1, the bottom notch of area 1 and the left triangle of area 2. The result is 8.","C的外接长方形是3×4，面积12。减去右上角面积1、下方凹口面积1和左侧面积2的三个三角形，得到8。"),
        [427,472,525,567], [rect(464,492,507,548),[[491,493],[507,520],[507,493]],[[478,548],[492,535],[507,548]],[[464,493],[478,548],[464,548]]],
        ["12 − 1 − 1 − 2 = 8"])
      ], practice(
        tr("가로 5칸, 세로 4칸인 직사각형에서 밑변 2칸·높이 3칸인 삼각형과 크기가 1×2인 직사각형을 겹치지 않게 잘라 냈어요. 남은 넓이는 얼마인가요?","Remove a triangle of base 2 and height 3 and a 1-by-2 rectangle from a 5-by-4 rectangle. The removed shapes do not overlap. What area remains?","从5×4长方形中剪掉一个底2、高3的三角形和一个1×2长方形，两块不重叠。剩余面积是多少？"),15,
        tr("20에서 삼각형의 넓이 3과 잘라 낸 직사각형의 넓이 2를 빼면 15예요.","Subtract the triangle’s area 3 and the rectangle’s area 2 from 20 to get 15.","从20中减去三角形的面积3和小长方形的面积2，得到15。"), tr("격자에서 남은 넓이", "Area left on a grid", "方格图中剩下的面积"), tr("전체 넓이에서 잘라 낸 도형들의 넓이를 빼 봐요.", "Subtract the areas of the removed shapes from the whole area.", "从整体面积中减去被剪掉图形的面积。"))),

    lesson(23, "counting", "combine-two-pot-counts",
      tr("꽃 수의 두 조건으로 화분 찾기","Use both flower-count clues","结合两个花数条件来找花盆"),
      tr("꽃을 1개부터 5개까지 세고, 조이의 꽃 수로 가능한 경우부터 나눠요.","Count the flowers in each pot and try Zoe’s possible counts first.","先数各盆的花，再按佐伊可能的花数分类。"), [
      step(tr("조이의 꽃 수를 두 가지로 좁혀요","Narrow Zoe’s count to two possibilities","把佐伊的花数缩小为两种"),
        tr("두 다른 화분의 꽃 수 합은 최대 9예요. 조이가 1개면 다른 두 화분의 합이 최소 5라 3을 만들 수 없어요. 조이는 2개 또는 3개예요.","Two different pots have at most 9 flowers in total. If Zoe has 1, the other two pots would total at least 5, not 3. Zoe therefore has 2 or 3.","另外两盆最多共9朵。佐伊若有1朵，另两盆至少5朵，无法凑3朵。佐伊只能有2朵或3朵。"),
        [107,831,584,902], [rect(227,832,299,894),rect(317,832,395,894)], [], [[166,899,"1"],[261,899,"2"],[358,899,"3"],[452,899,"4"],[549,899,"5"]]),
      step(tr("조이가 세 개일 때를 지워요","Rule out three for Zoe","排除佐伊有3朵的情况"),
        tr("조이가 3개면 마리오와 존이 4개와 5개를 나눠 가져요. 크리스와 조지는 1개와 2개뿐이라 존과 크리스의 합이 조지의 두 배가 될 수 없어요.","If Zoe has 3, Mario and John must have 4 and 5. Chris and George get 1 and 2. Then John plus Chris is at least 5, greater than twice George’s count.","佐伊若有3朵，马里奥和约翰只能分到4朵与5朵，克里斯与乔治只能分到1朵和2朵。约翰加克里斯至少5朵，大于乔治花数的两倍。"),
        [107,831,584,902], [rect(320,832,391,894),line(334,874,382,840),line(420,872,571,872)], ["4 + 5 = 3 × 3", "5 > 2 × 2"]),
      step(tr("남은 화분에서 존의 것을 정해요","Find John’s pot among the remaining counts","用余下的花数确定约翰的花盆"),
        tr("조이가 2개면 마리오와 존은 1개와 5개예요. 남은 3개와 4개를 써서 존과 크리스의 합이 조지의 두 배가 되는 경우는 5+3＝2×4뿐이에요.","With 2 for Zoe, Mario and John have 1 and 5, leaving 3 and 4 for Chris and George. Only 5+3＝2×4 meets the last clue, so John has 5.","佐伊有2朵时，马里奥和约翰分到1朵与5朵，克里斯和乔治分到3朵与4朵。只有5+3＝2×4符合条件，所以约翰有5朵。"),
        [107,831,584,902], [rect(513,833,583,897)], ["1 + 5 = 3 × 2", "5 + 3 = 2 × 4"])
      ], practice(
        tr("다섯 화분에 꽃이 1, 2, 4, 5, 7개씩 있어요. A와 B의 합은 C의 세 배이고 B와 D의 합은 E의 두 배예요. B의 꽃은 몇 개인가요?","The five pots have 1, 2, 4, 5 and 7 flowers. A and B together have three times C’s count. B and D together have twice E’s. How many flowers does B have?","五盆花分别有1、2、4、5、7朵。A、B加起来是C的三倍，B、D加起来是E的两倍。B有几朵？"),1,
        tr("C가 4라면 A와 B는 5와 7이라 둘째 조건을 못 맞춰요. C가 2라면 A와 B는 5와 1이고 1+7＝2×4로 둘째 조건도 맞아요. B는 1이에요.","C can only be 2 or 4. With C＝4, A and B use 5 and 7, so the second clue fails. With C＝2, A and B use 5 and 1, and 1+7＝2×4 works. B has 1.","C只可能为2或4。若C为4，A、B占用5与7，第二个条件不成立。C为2时，A、B是5和1，且1+7＝2×4符合第二个条件。所以B是1。"), tr("꽃 수 조건으로 화분 찾기", "Finding a pot from two flower clues", "根据两个花数条件找花盆"), tr("C 화분에 들어갈 수 있는 꽃의 수부터 나누어 생각해요.", "Split into cases by the flower counts that pot C could have.", "先按C盆可能的花数分情况考虑。"))),

    lesson(24, "number", "bound-the-mass-of-a-balanced-scale",
      tr("같은 무게로 맞춘 뒤 남는 공","Minimise the unused mass","求最轻的未使用球的总质量"),
      tr("공이 두 개만 놓인 접시의 가장 큰 무게부터 구해요.","Find the largest possible mass on the two-ball pan.","先求只放两个球的一盘最多有多重。"), [
      step(tr("두 접시의 무게에 한계를 정해요","Bound the mass on both balanced pans","求平衡时两盘的质量上限"),
        tr("두 공의 가장 큰 합은 8+9＝17 kg이에요. 양쪽이 같으므로 쓴 공이 모두 합쳐 최대 34 kg이고, 전체 45 kg 중 적어도 11 kg은 남아요.","The two heaviest balls add to 17 kg. Since the pans balance, at most 34 kg is used. The full set weighs 45 kg, so at least 11 kg is unused.","最重的两个球共17千克。两盘平衡，最多使用34千克。全部球共45千克，所以至少剩11千克。"),
        [546,100,662,194], [line(555,156,586,156),line(615,156,651,156)], ["8 + 9 = 17", "45 − 2 × 17 = 11"]),
      step(tr("실제로 11 kg만 남게 놓아요","Make a balance that leaves just 11 kg","实际排出只剩11千克的摆法"),
        tr("한쪽에 8, 9를 놓고 맞은편에 1, 2, 3, 4, 7을 놓으면 둘 다 17 kg이에요. 남은 5와 6을 더하면 11 kg이라 앞에서 찾은 최솟값을 만들 수 있어요.","Put 8 and 9 on one side and 1, 2, 3, 4 and 7 on the other. Both pans weigh 17 kg. The unused 5 and 6 total 11 kg, attaining the minimum.","一盘放8和9，另一盘放1、2、3、4、7，两边都是17千克。剩下的5和6共11千克，正好达到下限。"),
        [546,100,662,194], [line(555,156,586,156),line(615,156,651,156),rect(623,177,648,193)], ["8 + 9 = 1 + 2 + 3 + 4 + 7", "5 + 6 = 11"])
      ], practice(
        tr("1 kg부터 8 kg까지 공이 하나씩 있어요. 두 공을 한 접시에, 넷을 다른 접시에 놓았더니 양쪽 무게가 같아요. 안 쓴 공 두 개의 무게 합의 최솟값은 몇 kg인가요?","There are eight balls with masses 1 to 8 kg. Two balls balance four balls. What is the least possible total mass, in kilograms, of the two unused balls?","有八个球，质量分别为1至8千克。两个球与四个球恰好平衡。没用的两个球总质量最少是多少千克？"),6,
        tr("두 공의 합은 최대 15라 쓴 공은 최대 30 kg이에요. 7+8＝2+3+4+6으로 놓으면 안 쓴 1과 5의 합이 6 kg이에요.","At most 15 kg goes on the two-ball side, so at most 30 kg is used. Since 7+8＝2+3+4+6, the unused 1 and 5 total 6 kg and meet the bound.","两个球最多15千克，最多使用30千克。7+8＝2+3+4+6，剩下1和5共6千克，达到下限。"), tr("접시 양쪽의 무게 맞추기", "Balancing the two pans", "让两个盘子保持平衡"), tr("공 두 개만 놓은 접시가 가질 수 있는 가장 큰 무게부터 생각해요.", "Start with the greatest mass the two-ball pan could hold.", "先想想只放两个球的那一盘最多可能有多重。"))),

    lesson(25, "counting", "choose-digits-then-order",
      tr("숫자를 고르고 오름차순·내림차순으로 놓기","Choose the digits before ordering them","先选数字，再按递增或递减排列"),
      tr("순서가 정해졌을 때 쓸 홀수 네 개를 고르는 방법을 먼저 세어요.","Count the sets of four odd digits before choosing a direction.","先数能选出哪四个奇数，再决定递增还是递减。"), [
      step(tr("홀수 다섯 개 중 하나를 빼요","Leave out one of the five odd digits","从五个奇数中去掉一个"),
        tr("쓸 수 있는 홀수는 1, 3, 5, 7, 9예요. 왼쪽에서 오른쪽으로 커지거나 작아지려면 숫자가 서로 달라야 해요. 네 개를 고르는 건 안 쓸 숫자 하나를 정하는 것과 같아요.","The odd digits are 1, 3, 5, 7 and 9. Strictly increasing or decreasing requires distinct digits. Choosing four amounts to choosing the one to leave out.","可选奇数有1、3、5、7、9。要严格递增或递减，四个数字必须各不相同。选四个相当于决定去掉哪一个。"),
        [103,286,665,341], [line(430,309,649,309),line(108,326,276,326)], ["1, 3, 5, 7, 9 → 5"]),
      step(tr("고른 네 개마다 두 방향으로 써요","Use two orders for every set","每组数字有两种顺序"),
        tr("같은 네 숫자로 작은 것부터 적거나 큰 것부터 적을 수 있어요. 따라서 다섯 묶음마다 두 가지씩, 모두 열 가지예요.","Each set of four has one increasing order and one decreasing order. Five sets give ten codes.","每组四个数字有一种递增排法和一种递减排法。五组各两种，共十种密码。"),
        [103,411,572,436], [rect(297,414,336,432)], ["5 × 2 = 10"])
      ], practice(
        tr("0, 2, 4, 6, 8 중 서로 다른 숫자 세 개로 비밀번호를 만들어요. 숫자는 왼쪽부터 계속 커지거나 계속 작아져야 해요. 0으로 시작해도 돼요. 가능한 비밀번호는 몇 개인가요?","A three-digit password uses distinct digits from 0, 2, 4, 6 and 8. They must increase throughout or decrease throughout. The password may start with 0. How many are possible?","三位密码从0、2、4、6、8中选三个不同数字，必须严格递增或严格递减。可以用0开头。共有多少种密码？"),20,
        tr("쓸 세 숫자를 정하는 건 빼는 두 숫자를 정하는 것과 같아요. 두 수를 고르는 방법은 10가지, 방향은 두 가지이므로 20가지예요.","Choosing three is equivalent to leaving out two. Ten pairs can be left out. Each set has two possible orders, so there are 20 passwords.","选三个相当于去掉两个。去掉的两位有10种选法，每组有两种排列顺序，共20种密码。"), tr("순서가 정해진 비밀번호", "Passwords in a fixed order", "顺序固定的密码"), tr("쓸 숫자 세 개를 정하면 배열 방법이 몇 가지인지 생각해 봐요.", "Once three digits are chosen, think about how many ways they can be arranged.", "选定三个数字后，想想有几种排列方式。"))),

    lesson(26, "number", "subtract-the-preserved-row-sums",
      tr("표에서 지운 수의 합","Find the sum of the erased entries","求表格中被擦掉数的和"),
      tr("지운 위치를 찾기 전에 표의 전체 합과 남은 수의 전체 합부터 구해요.","Find the original and remaining totals first.","先求出表格原有的总和与剩余的总和。"), [
      step(tr("원래 네 줄의 합을 구해요","Add all four original rows","把原来的四行相加"),
        tr("위부터 각 줄의 합은 22, 19, 20, 24예요. 모두 더하면 85예요.","The row sums from the top are 22, 19, 20 and 24. Together they make 85.","从上到下，各行的和是22、19、20、24，加起来为85。"),
        [546,450,685,563], [line(553,481,662,481),line(553,508,662,508),line(553,535,662,535),line(553,560,662,560)],
        ["22 + 19 + 20 + 24 = 85"], [[672,475,"22"],[672,501,"19"],[672,530,"20"],[672,557,"24"]]),
      step(tr("남은 합을 빼요","Subtract the remaining total","减去剩余的总和"),
        tr("지운 뒤에는 네 줄마다 합이 15예요. 어느 칸을 지웠든 남은 전체 합은 60이므로 지운 수의 합은 85−60＝25예요.","After erasing, the four rows each sum to 15. The remaining total is 60 regardless of which cells were erased. The removed values therefore add to 85−60＝25.","擦掉后每行和为15。无论擦掉哪些格，剩下的总和都是60，因此擦掉的数之和为85−60＝25。"),
        [105,552,517,581], [rect(355,556,406,579)], ["4 × 15 = 60", "85 − 60 = 25"])
      ], practice(
        tr("3×3 표의 세 줄이 (5, 5, 6), (7, 5, 5), (5, 8, 5)예요. 몇 개의 수를 지웠더니 모든 행과 열에서 남은 합이 10이에요. 지운 수의 합은 얼마인가요?","A 3-by-3 table has rows (5, 5, 6), (7, 5, 5), (5, 8, 5). Some numbers are erased so each row and column sums to 10. What is the sum of the erased numbers?","一个3×3表的三行分别是(5, 5, 6)、(7, 5, 5)、(5, 8, 5)。擦掉一些数后，每行每列剩余的和都是10。擦掉的数之和是多少？"),21,
        tr("원래 합은 51, 남은 합은 3×10＝30이라 21을 지웠어요.","The original total is 51 and the remaining total is 3×10＝30. The erased total is 21.","原来总和为51，剩下3×10＝30，所以擦掉的数之和是21。"), tr("표에서 지운 수", "Numbers erased from a table", "表格中擦掉的数"), tr("처음 표의 전체 합과 남은 수의 전체 합을 비교해 봐요.", "Compare the total of the original table with the total of what remains.", "比较原表格的总和与剩下的数的总和。"))),

    lesson(27, "number", "equal-sums-with-a-shared-term",
      tr("같은 수를 빼서 두 원의 값 비교하기","Cancel a shared term to compare the circles","去掉共同项来比较圆中的数"),
      tr("합이 똑같이 10이고 같은 원을 쓰는 두 식을 찾아요.","Find the two sums of 10 that share a circle.","找出和都等于10且含有同一个圆的两式。"), [
      step(tr("두 회색 원의 수가 같음을 보여요","Show that the grey circles are equal","说明两个灰圆内的数相同"),
        tr("윗줄과 오른쪽 열의 합이 모두 10이에요. 두 식에서 오른쪽 위 흰 원이 같으므로 그 수를 빼면 두 회색 원에 같은 수가 들어가요.","The top row and the right column both total 10. They share the upper-right white circle. Remove that same value from both sums to see that the grey values are equal.","上面一行与右边一列的和都是10，并且共用右上方的白圆。两式减去这个白圆内的数，得到两个灰圆内的数相同。"),
        [548,597,668,708], [line(568,603,616,603),line(630,614,630,668),rect(601,608,627,633)]),
      step(tr("왼쪽 아래 수를 빼서 합을 구해요","Use the lower-left value to find the sum","利用左下方的数求两灰圆之和"),
        tr("왼쪽 아래 흰 원에 왼쪽 위 회색 원을 더하면 16이고, 같은 흰 원에서 오른쪽 아래 회색 원을 빼면 4예요. 두 결과의 차 16−4가 회색 원 두 수의 합이에요.","Adding the upper-left grey value to the lower-left gives 16. Subtracting the lower-right grey value from that same white value gives 4. The difference 16−4 is the sum of the two grey values.","左下白圆加左上灰圆等于16。同一个白圆减右下灰圆等于4。两式相减，16−4就是两个灰圆内数的和。"),
        [548,597,668,708], [line(550,621,550,692),line(566,678,618,678)], ["16 − 4 = 12"])
      ], practice(
        tr("왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래에 각각 A, B, C, D가 있어요. A+B＝14, B+D＝14, A+C＝22, C−D＝6이에요. A+D는 얼마인가요?","A and B are the top row, C and D the bottom row. A+B＝14, B+D＝14, A+C＝22 and C−D＝6. Find A+D.","上排是A、B，下排是C、D。A+B＝14、B+D＝14、A+C＝22、C−D＝6。求A+D。"),16,
        tr("A+C에서 C−D를 빼면 C가 없어져 A+D가 남아요. 22−6＝16이에요.","Subtract C−D from A+C. The C terms cancel, giving A+D＝22−6＝16.","从A+C中减去C−D，C抵消，得到A+D＝22−6＝16。"), tr("식을 빼서 구하기", "Subtracting equations to compare", "用相减来求值"), tr("식 두 개를 빼면 어떤 문자가 없어지는지 살펴봐요.", "See which letter disappears when you subtract one equation from another.", "看看把两个式子相减后，哪个字母会消去。"))),

    lesson(28, "counting", "pair-cups-by-size-and-handle",
      tr("크기와 손잡이 색으로 컵 짝짓기","Pair cups by size and handle colour","按杯子大小和把手颜色配对"),
      tr("작은 컵 두 개를 같은 크기 짝에 써 보면 나머지 컵의 크기가 어떻게 되나요?","Try using both small cups for the same-size pair. What sizes are left?","如果把两个小杯配成等大的一对，剩下的杯子有哪些大小？"), [
      step(tr("두 작은 컵을 먼저 짝지어 봐요","Try the two small cups first","先试配两个小杯"),
        tr("작은 컵 B와 D의 손잡이 색은 달라요. 하지만 이 둘을 쓰고 나면 큰 컵 세 개만 남아, 다른 크기 컵을 두 번째 짝으로 고를 수 없어요.","The small cups B and D have different handle colours. Using both leaves only large cups, so the second pair could not have different sizes.","小杯B和D的把手颜色不同。但如果先把它们配成一对，剩下全是大杯，第二对就不能选不同大小的杯子。"),
        [112,866,582,942], [rect(226,877,279,932),rect(418,876,469,932),line(243,936,450,936)]),
      step(tr("큰 컵을 쓴 뒤 남은 작은 컵을 찾아요","Pair large cups and find the leftover small cup","先配大杯，再找剩下的小杯"),
        tr("E는 흰 손잡이인 큰 컵이라 A나 C와 첫 짝을 이뤄요. 남은 큰 검은 손잡이 컵은 작은 검은 손잡이 D와 짝이 돼요. 흰 손잡이의 작은 컵 B가 남아요.","The large white-handled E pairs with A or C. The other large black-handled cup pairs with the small black-handled D. The small white-handled B is left.","大杯中只有E是白把手，可与A或C配成第一对。剩下的黑把手大杯与黑把手小杯D成对。最后剩白把手小杯B。"),
        [112,866,582,942], [rect(226,877,279,932),line(536,935,574,935)])
      ], practice(
        tr("1번은 작은 파란 컵, 2번은 큰 파란 컵, 3번은 작은 빨간 컵, 4번은 큰 파란 컵, 5번은 큰 빨간 컵이에요. 첫 짝은 크기가 같고 색이 달라요. 둘째 짝은 크기가 다르고 색이 같아요. 어느 컵이 남나요?","Cup 1 is small blue, 2 large blue, 3 small red, 4 large blue and 5 large red. One pair has the same size and different colours. Another pair has different sizes and the same colour. Which cup number is left?","1号是蓝色小杯，2号蓝色大杯，3号红色小杯，4号蓝色大杯，5号红色大杯。一对大小相同、颜色不同，另一对大小不同、颜色相同。剩几号杯？"),3,
        tr("첫 짝으로 작은 컵 둘을 쓰면 둘째 짝에서 크기를 다르게 할 수 없어요. 큰 빨간 컵과 큰 파란 컵을 짝짓고, 남은 큰 파란 컵과 작은 파란 컵을 짝지으면 3번이 남아요.","Pairing small cups first leaves no two sizes for the second pair. Pair the big red cup with a big blue cup, then pair the remaining big blue with the small blue. Cup 3 remains.","若先配两个小杯，第二对就不能大小不同。先配红色大杯和一个蓝色大杯，再配另一个蓝色大杯和蓝色小杯，剩下3号。"), tr("크기와 색으로 컵 짝짓기", "Pairing cups by size and colour", "按大小和颜色给杯子配对"), tr("두 조건을 각각 만족하는 짝을 나누어 써 봐요.", "Write out the pairs that satisfy each of the two conditions separately.", "分别写出满足两个条件的配对。"))),

    lesson(29, "geometry", "place-non-touching-marks-in-regions",
      tr("행·열·영역을 만족하는 그네 위치","Place swings by row, column and region","按行、列、区域确定秋千位置"),
      tr("맨 위의 긴 영역은 첫째 행에만 있어요. 이 영역의 그네부터 생각해요.","The long top region lies only in the first row. Start with the swing in that region.","上方的长区域只在第一行，先考虑该区域的秋千。"), [
      step(tr("둘째 행의 첫째 열이 정해져요","Fix the first column of row two","确定第二行第一列"),
        tr("위쪽 긴 영역의 그네는 첫째 행에 있어야 해요. 왼쪽 위의 두 칸짜리 영역에서 첫째 행은 이미 쓰였으므로 그네는 둘째 행 첫째 열에 놓여요. 따라서 A와 B는 빠져요.","The long top region must use row 1. The two-cell region on the left then uses column 1 of row 2. This rules out A and B in that row.","上方长区域必须占用第一行。左上方的两格区域只能把秋千放在第二行第一列。因此同一行的A和B排除。"),
        [528,101,679,250], [rect(565,110,670,136),rect(539,136,565,163),line(575,146,609,155)], [], [[551,157,"✓"]]),
      step(tr("둘째 열과 셋째 열은 떨어져야 해요","Separate columns two and three","让第二列和第三列隔开"),
        tr("남은 아래 세 행에는 둘째 열과 셋째 열을 모두 써야 해요. 두 열에 놓인 그네가 서로 꼭짓점을 맞대지 않으려면, 아래 세 행의 맨 위와 맨 아래에 하나씩 있어야 해요.","The bottom three rows must use both columns 2 and 3. Those swings cannot occupy consecutive rows because they would touch at a corner, so they occupy the first and last of the bottom three rows.","下方三行必须用到第二列和第三列。若这两列的秋千在相邻两行，就会共用一个顶点。所以它们分别放在下方三行的首行和尾行。"),
        [528,101,679,250], [rect(565,163,619,243),line(566,178,617,178),line(566,230,617,230)]),
      step(tr("셋째 행에서 C만 남아요","C is forced in row three","第三行只能选C"),
        tr("셋째 행 둘째 열은 바로 위 왼쪽의 그네와 꼭짓점이 같아요. 그래서 셋째 행에는 셋째 열의 C가 와요. 각 행에서 4, 1, 3, 5, 2열로 놓으면 실제로 다섯 곳이 맞아요.","Row 3, column 2 touches the swing above and left, so row 3 must use column 3 at C. Columns 4, 1, 3, 5 and 2 in row order give a valid placement.","第三行第二列与左上方的秋千共用顶点，所以第三行必须在第三列C放秋千。按行选第4、1、3、5、2列，可得到一个完整摆法。"),
        [528,101,679,250], [rect(593,163,619,189)], [], [[633,130,"●"],[551,156,"●"],[605,183,"●"],[659,210,"●"],[578,237,"●"]])
      ], practice(
        tr("4×4 표의 각 행과 열에 말 하나씩을 놓아요. 두 말이 변이나 꼭짓점을 공유할 수 없어요. 첫째 행의 말이 둘째 열에 있다면 셋째 행의 말은 몇째 열에 있나요?","Place one piece in each row and column of a 4-by-4 grid. Pieces cannot share an edge or a corner. Row 1 uses column 2. Which column does row 3 use?","在4×4方格中每行每列各放一个棋子。两个棋子不能所在格共边或共顶点。第一行棋子在第二列，第三行棋子在第几列？"),1,
        tr("둘째 행은 첫째 행의 둘째 열에서 두 칸 이상 떨어진 넷째 열만 돼요. 셋째 행은 남은 첫째·셋째 열 중 넷째 열에 붙지 않는 첫째 열이에요.","Row 2 must use column 4, the only column two or more away from column 2. Of the unused columns 1 and 3, only 1 stays two or more away from column 4.","第二行只能放在距第二列至少两格的第四列。剩第一列与第三列，其中只有第一列不与第四列相邻。"), tr("서로 닿지 않게 말 놓기", "Placing pieces that do not touch", "放置互不相邻的棋子"), tr("둘째 행에서 쓸 수 없는 열을 먼저 지워 봐요.", "Cross out the columns that row 2 cannot use first.", "先划掉第二行不能用的列。"))),

    lesson(30, "number", "track-digits-across-number-boundaries",
      tr("수를 이어 쓸 때 나타나는 숫자열","Find a digit string across number boundaries","找出跨越整数边界的数字串"),
      tr("2026이 한 수 안에 들어가는 경우와 두 수에 걸치는 경우로 나눠요.","Separate occurrences within a single number from those that cross a boundary.","分成数字串在一个数内和跨过整数边界两种情况。"), [
      step(tr("2026이 한 수 안에 있는 경우를 세어요","Count the occurrence inside one number","数出只在一个数内的情况"),
        tr("1부터 7000까지는 네 자리 이하예요. 한 수에 2026이 통째로 들어가는 경우는 수 2026 자체 한 번이에요.","All written numbers have at most four digits. An occurrence wholly inside one number can only be the written number 2026 itself.","1到7000都不超过四位。若2026完整落在一个数中，只能是2026这个数本身。"),
        [104,372,652,425], [line(190,393,553,393),line(286,407,357,407)], ["1, …, 2026, …, 7000"]),
      step(tr("수 사이의 경계를 옮겨요","Move the boundary between numbers","移动两个数之间的分界"),
        tr("2 뒤를 끊으면 다음 수가 0으로 시작해 불가능해요. 20 뒤를 끊으면 다음 수가 26으로 시작하고 끝 두 자리가 21인 2621이에요. 202 뒤를 끊으면 202로 끝나는 수의 다음 수가 6으로 시작해야 해요. 6202와 6203에서만 돼요.","A split after 2 would start a number with 0. After 20 the next number must start with 26 and end in 21, giving 2621. After 202 the next number must start with 6, so the pair is 6202 and 6203.","若在2后分开，下一个数将以0开头。若在20后分开，下一个数要以26开头、以21结尾，只能是2621。若在202后分开，下一个数要以6开头，只能由6202和6203组成。"),
        [103,485,491,510], [rect(272,487,318,507)], ["2620 │ 2621", "6202 │ 6203", "1 + 2 = 3"])
      ], practice(
        tr("1부터 300까지의 자연수를 사이에 아무 기호 없이 차례로 이어 썼어요. 숫자열 안에 연속한 세 자리 101은 몇 번 나오나요?","Write the integers 1 to 300 in order without any separators. How many times does the consecutive digit string 101 appear?","把1到300依次直接连写，中间不加任何符号。连续三位数字101一共出现几次？"),3,
        tr("수 101에서 한 번 나와요. 1 다음에서 끊으면 다음 수가 0으로 시작해야 해서 불가능해요. 한 수가 10으로 끝나고 다음 수가 1로 시작하면 되므로 10과 11 사이, 110과 111 사이에서 나와요. 모두 세 번이에요.","There is one occurrence as the number 101. A split after 1 is impossible because the next number would start with 0. A split after 10 gives 10 followed by 11 and 110 followed by 111. There are three occurrences.","数101本身出现一次。在1后分开不可能，因为下一个数不能以0开头。在10后分开时，可出现在10与11之间、110与111之间。共三次。"), tr("이어 쓴 수에서 101 찾기", "Finding 101 in a long digit string", "在连写的数字串中找101"), tr("101이 한 수 안에 있는 경우와 두 수에 걸친 경우로 나누어 세어요.", "Count separately the cases inside one number and those that cross a boundary.", "分成在一个数内和跨过两个数的情况分别数。")))
  ];
});
