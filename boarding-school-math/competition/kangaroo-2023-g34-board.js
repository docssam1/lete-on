(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2023Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the eight-page Thales Foundation paper.
  const pageEnds = [3, 6, 9, 12, 16, 20, 23, 24];
  const answers = "DCBCCECEAAEADDBACBBDBBDE";
  const questionFrames = [
    [79,102,651,260], [70,292,647,483], [79,507,641,783],
    [76,118,636,405], [75,428,636,658], [75,673,592,906],
    [78,119,641,291], [78,329,668,577], [78,603,667,782],
    [71,102,644,322], [71,344,673,524], [73,547,661,803],
    [83,101,650,235], [84,248,685,498], [84,501,667,620], [84,633,673,908],
    [83,101,637,235], [83,248,635,478], [83,491,630,613], [82,618,650,849],
    [83,99,651,302], [83,305,634,674], [83,681,654,875], [77,99,612,344]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames);
  const shadeCells = (grids, cells) => grids.flatMap(grid => cells.map(([row, column]) => {
    const x = [146.5, 250, 354, 457.5, 561][grid] + column * 10.65;
    const y = 288 + row * 10.65;
    return rect(x + 1.3, y + 1.3, x + 9.3, y + 9.3);
  }));

  return [
    lesson(1, "number", "compare-remaining-lengths-of-identical-candles",
      tr("남은 초의 길이로 꺼진 순서 찾기", "Use candle lengths to find which went out first", "用剩余蜡烛的长度判断熄灭先后"),
      tr("같은 길이에서 시작했으니 가장 적게 탄 초를 찾아요.", "All started at the same length. Look for the candle that burned the least.", "蜡烛原来一样长，找出烧掉最少的一支。"), [
      step(tr("초가 오래 탈수록 남은 길이는 짧아져요", "Burning longer leaves a shorter candle", "燃烧越久，剩下越短"),
        tr("초 다섯 개가 같은 길이로 시작했고 동시에 켜졌어요. 먼저 꺼진 초는 덜 타서 더 길게 남아요.", "All five candles began at the same length and were lit together. The one that went out first burned for less time and stayed longer.", "五支蜡烛原来等长，也同时点燃。最先熄灭的一支燃烧时间短，剩得更长。"),
        [539,150,653,214], [line(551,193,641,193)]),
      step(tr("가장 높은 초는 D예요", "D is the tallest candle", "剩下最高的是D"),
        tr("아랫부분의 높이는 같아요. 윗부분을 비교하면 D가 제일 높으므로 D가 가장 먼저 꺼졌어요.", "The bases are at the same level. D has the highest top, so D went out first.", "蜡烛底部一样高。D的顶端最高，所以它最先熄灭。"),
        [539,150,653,214], [rect(604,154,625,208)])
      ], practice(tr("같은 초를 동시에 켰다가 서로 다른 때에 껐어요. 남은 길이는 5 cm, 3 cm, 7 cm예요. 가장 먼저 꺼진 초의 남은 길이는 몇 cm예요?", "Identical candles were lit together and went out at different times. Their remaining lengths are 5 cm, 3 cm and 7 cm. What is the remaining length of the candle that went out first?", "同样的蜡烛同时点燃，在不同时间熄灭。剩下的长度是5厘米、3厘米和7厘米。最早熄灭的一支剩几厘米？"),7,
        tr("먼저 꺼졌다면 가장 길게 남아요. 세 길이 중 가장 큰 것은 7 cm예요.", "The candle that went out first stayed longest. The greatest length is 7 cm.", "最早熄灭的一支剩得最长，最大长度是7厘米。"))),

    lesson(2, "number", "split-a-remaining-total-between-two-equal-coins",
      tr("같은 값의 동전 두 개의 값 구하기", "Find the value of two equal coins", "求两枚等值硬币的面值"),
      tr("숫자가 이미 적힌 동전의 값을 먼저 더해요.", "Add the visible coin values first.", "先把已知面值的硬币加起来。"), [
      step(tr("값을 아는 동전의 합은 41이에요", "The shown coins add to 41", "已知面值的硬币合计41"),
        tr("20, 10, 10, 1을 더하면 41이에요. 모두 합해 51이므로 물음표 두 동전을 합한 값은 10이에요.", "The known values 20, 10, 10 and 1 total 41. Subtract that from 51 to find that the two hidden coins total ten.", "20、10、10、1合计41。总和是51，所以两枚未知硬币合计10。"),
        [110,357,581,434], [rect(117,363,317,431),rect(456,373,501,423)], ["20 + 10 + 10 + 1 = 41", "51 − 41 = 10"]),
      step(tr("두 동전이 같은 값이므로 반으로 나눠요", "Divide the remainder between two equal coins", "把余值平分给两枚等值硬币"),
        tr("물음표 동전 두 개는 같은 값이에요. 10을 반으로 나누면 하나의 값은 5예요.", "The two hidden coins are equal in value. Half of ten is five, so each coin is worth five.", "两枚未知硬币面值相同。把10平分，每枚是5。"),
        [321,365,447,426], [rect(329,372,381,422),rect(391,372,443,422)], ["10 ÷ 2 = 5"])
      ], practice(tr("동전 다섯 개의 합이 38이에요. 값이 10, 4, 6인 동전 세 개와 값이 서로 같은 두 개가 있어요. 값이 같은 동전 하나의 값은 얼마예요?", "Five coins total 38. Three are worth 10, 4 and 6. The last two are worth the same as each other. Find the value of one of the equal coins.", "五枚硬币合计38，其中三枚的面值是10、4、6，另两枚面值相同。等值的硬币每枚是多少？"),9,
        tr("38에서 20을 빼면 18이에요. 같은 값 두 개로 나누면 하나는 9예요.", "Subtract 20 from 38 to leave 18. Divide equally between two coins to get nine each.", "38减20得18，平分给两枚，每枚是9。"))),

    lesson(3, "geometry", "identify-a-clock-pair-with-a-fixed-four-place-gap",
      tr("시계판에서 회전해도 같은 두 구멍의 간격", "Find the fixed gap between two rotating clock holes", "找出钟面上两个旋转孔的不变间隔"),
      tr("구멍의 숫자보다 시계판에서 두 구멍 사이가 몇 칸인지 봐요.", "Compare the number of clock spaces between the holes.", "数一数两个孔在钟面上相隔几格。"), [
      step(tr("짧은 쪽 간격이 네 칸이에요", "The shorter gap spans four spaces", "较短的一侧相隔四格"),
        tr("시계판 위에 그림처럼 겹치면 두 구멍은 1시와 5시 자리에 놓여요. 사이의 짧은 간격은 네 칸이고 종이를 돌려도 그대로예요.", "With the overlay positioned as shown, its holes sit at the one and five o'clock positions. That shorter gap is four and stays the same after rotation.", "按图把圆片放在钟面上，两孔在1点与5点的位置。较短的一侧相隔四格，旋转后保持不变。"),
        [85,567,304,673], [rect(263,579,283,601),rect(263,638,284,659)], ["5 − 1 = 4"]),
      step(tr("5와 9는 네 칸 떨어져 있어요", "Five and nine are four spaces apart", "5与9相隔四格"),
        tr("5부터 6, 7, 8, 9로 가면 네 칸이에요. 따라서 두 구멍으로 5와 9를 함께 볼 수 있어요.", "The steps from five to six, seven, eight and nine number four. So the two holes can show five and nine together.", "从5依次走到6、7、8、9，共走四格。所以两个孔能同时露出5和9。"),
        [271,742,430,766], [rect(276,746,393,763)], ["5 → 6 → 7 → 8 → 9"])
      ], practice(tr("구멍 두 개에서 시계판의 11과 3이 보여요. 종이를 시계 방향으로 두 칸 돌렸을 때 보이는 두 수의 합은 얼마예요?", "Two holes show 11 and 3 on a clock. Turn the overlay clockwise by two spaces. What is the sum of the two numbers now visible?", "两个孔在钟面上露出11和3。将圆片顺时针转两格，现在两个数的和是多少？"),6,
        tr("11에서 두 칸은 1, 3에서 두 칸은 5예요. 합은 6이에요.", "Two steps from 11 give 1, and two steps from 3 give 5. Their sum is six.", "从11走两格到1，从3走两格到5，和为6。"))),

    lesson(4, "geometry", "fill-the-square-by-matching-a-polyomino-complement",
      tr("정사각형의 빈 칸과 퍼즐 조각 비교하기", "Match a puzzle piece to the gaps in a square", "用拼片贴合正方形的空格"),
      tr("1번 조각을 네 칸 넓이 정사각형 위에 놓고 남은 칸을 확인해요.", "Place piece one in a four-square-wide square and inspect what is left.", "把1号拼片放进边长四格的正方形，观察剩下的空格。"), [
      step(tr("1번 조각을 정사각형의 위쪽에 맞춰요", "Fit piece one against the top of the square", "把1号拼片靠正方形上边放"),
        tr("1번은 위의 네 칸을 채워요. 그 아래 남은 빈칸은 위에서부터 두 칸, 세 칸, 두 칸이에요. 두 칸이 나란한지 떨어져 있는지도 살펴봐요.", "Piece one fills the four squares on top. The remaining rows have two, three and two empty squares. Notice which pairs are separated and which are side by side.", "1号填满最上面四格。余下三排依次有两格、三格、两格空着，还要看两个空格是相邻还是分开的。"),
        [101,161,174,228], [rect(110,166,165,223)]),
      {
        ...step(tr("남은 칸에 4번 조각이 꼭 맞아요", "Piece four fills the gaps exactly", "4号拼片正好填满空格"),
          tr("4번의 윗줄은 두 칸이 떨어져 있고, 가운데는 세 칸이 붙고, 아랫줄은 두 칸이 붙어 있어요. 빈 곳을 모두 채우므로 1번과 4번으로 만들어요.", "Piece four has a separated pair on top, a row of three, and an adjacent pair at the bottom. It fits the whole gap, so use pieces one and four.", "4号拼片上边两格分开，中间三格相连，下边两格相连。它恰好补满空处，因此用1号和4号。"),
          [100,365,582,400], [rect(417,368,521,387)]),
        diagram: {
          viewBox: [0,0,55,55],
          label: tr("1번 조각과 4번 조각이 빈틈 없이 4행 4열을 채웠어요.", "Pieces one and four fill the four-by-four square without gaps.", "1号和4号拼片无缝填满4行4列。"),
          shapes: ["1111","4141","4441","4411"].flatMap((row,y)=>Array.from(row,(piece,x)=>["rect",{x:4+x*11,y:4+y*11,width:11,height:11,class:piece==="1"?"blue":"warm"}]))
        }
      }
      ], practice(tr("4행 4열의 정사각형에서 조각 하나를 놓아 9칸을 채웠어요. 빈 곳을 모두 메우는 나머지 조각은 몇 칸을 덮나요?", "One piece covers nine cells of a four-by-four square. How many cells must a piece cover to fill the rest?", "一块拼片覆盖4×4正方形中的9格。填满剩余空处的拼片须覆盖几格？"),7,
        tr("정사각형에는 16칸이 있으므로 16−9＝7칸이 남아요.", "The square has 16 cells, so 16−9＝7 remain.", "正方形共16格，16−9＝7格未盖。"))),
    lesson(5, "data", "read-overlaps-on-a-time-chart",
      tr("두 조명이 함께 켜진 시간", "Find when two lights are on together", "找出恰好两盏灯同时亮的时间"),
      tr("눈금과 눈금 사이를 한 칸씩 보고, 막대가 몇 줄 있는지 세어요.", "Count the bars between each pair of minute marks.", "逐格查看相邻分钟刻度之间有几条色带。"), [
      step(tr("첫 6분에서 두 줄이 겹친 곳을 찾아요", "Find the two-light intervals in the first six minutes", "在前6分钟找出恰好两条色带的时段"),
        tr("1분부터 2분까지, 3분부터 5분까지, 5분부터 6분까지는 두 조명이 켜져 있어요. 2분부터 3분까지는 세 조명이 켜져 있으므로 빼요.", "Exactly two lights are on from 1 to 2, from 3 to 5 and from 5 to 6. Leave out the stretch from 2 to 3 because all three lights are on.", "从1到2分钟、3到5分钟、5到6分钟，恰好有两盏灯亮。从2到3分钟三盏都亮，这段不计。"),
        [143,506,408,595], [line(224,570,257,570),line(292,570,359,570),line(361,570,393,570)], ["1 + 2 + 1 = 4"]),
      step(tr("나머지 6분도 세어 더해요", "Count the last six minutes and add", "数后6分钟，再把两部分相加"),
        tr("6분부터 7분까지, 8분부터 9분까지, 10분부터 12분까지가 4분이에요. 앞에서 찾은 4분과 합하면 8분이에요.", "From 6 to 7, from 8 to 9 and from 10 to 12 makes four more minutes. Add those four to the earlier four to get eight minutes.", "从6到7分钟、8到9分钟、10到12分钟，共4分钟。加上前面找到的4分钟，总计8分钟。"),
        [387,506,611,595], [line(394,570,428,570),line(463,570,496,570),line(531,570,598,570)], ["1 + 1 + 2 = 4", "4 + 4 = 8"])
      ], practice(tr("빨간 조명은 0분부터 5분까지, 파란 조명은 2분부터 6분까지, 초록 조명은 4분부터 7분까지 켜져요. 정확히 두 조명이 켜진 시간은 모두 몇 분인가요?", "Red is on from minute 0 to 5, blue from 2 to 6 and green from 4 to 7. For how many minutes are exactly two lights on?", "红灯从第0到第5分钟亮，蓝灯从第2到第6分钟亮，绿灯从第4到第7分钟亮。恰好两盏灯同时亮了几分钟？"),3,
        tr("2분부터 4분까지는 빨강과 파랑, 5분부터 6분까지는 파랑과 초록이에요. 모두 3분이에요.", "Red and blue overlap from 2 to 4, and blue and green from 5 to 6. That makes three minutes.", "2到4分钟是红灯和蓝灯，5到6分钟是蓝灯和绿灯，共3分钟。"))),

    lesson(6, "geometry", "reflect-and-combine-strokes-across-a-fold",
      tr("투명 종이의 접은 선과 겹쳐진 획", "Match strokes across the fold of transparent paper", "沿折痕叠合透明纸上的笔画"),
      tr("접은 선 위 한 칸은 접으면 아래 한 칸에 놓여요.", "A point one grid space above the fold lands one space below it.", "折痕上方一格的点折下后落在折痕下方一格。"), [
      step(tr("점선의 위아래에서 같은 거리만큼 옮겨요", "Keep the same distance on the other side of the fold", "折到另一侧后，到折痕的距离不变"),
        tr("위쪽의 짧은 세로 획들은 아래로 뒤집혀요. 왼쪽 아래에 있던 획과 합치면 4가 돼요.", "The short vertical strokes above the crease flip down. Together with the strokes already below on the left, they form a 4.", "折痕上方的两小段竖线翻到下方，与左下方原有的笔画合成4。"),
        [91,705,222,776], [line(93,740,188,740),line(103,745,103,756),line(114,755,114,767)], ["4"]),
      step(tr("가운데와 오른쪽도 같은 방법으로 겹쳐요", "Combine the middle and right strokes the same way", "用同样方法叠合中间和右边的笔画"),
        tr("가운데에는 닫힌 테두리가 생겨 0이 돼요. 오른쪽은 아래쪽 네모에 왼쪽 위 획이 이어져 6이 돼요. 왼쪽부터 406이에요.", "The middle closes into a loop to make 0. On the right, the upright joins the smaller loop to make 6. Reading from the left gives 406.", "中间围成闭合的边框，成了0。右边的竖线接到下方的小方框，成了6。从左到右是406。"),
        [91,705,222,776], [rect(134,745,146,766),[[167,745],[167,766],[178,766],[178,756],[167,756]]], ["406"])
      ], practice(tr("종이를 가로 점선으로 접어요. 점선 위 두 칸에 찍힌 점은 접으면 점선 아래 몇 칸에 놓이나요?", "You fold paper along a horizontal dotted line. A dot starts two grid spaces above it. How many grid spaces below the line does it land?", "把纸沿横向虚线对折。一个点原来在虚线上方两格，折后它落在虚线下方几格？"),2,
        tr("접기 전과 접은 뒤에 점이 접은 선에서 떨어진 거리는 같아요.", "Folding keeps the dot the same distance from the crease.", "折叠前后，点到折痕的距离相同。"))),

    lesson(7, "counting", "choose-discs-with-a-fixed-size-order",
      tr("크기가 다른 원판의 쌓는 순서", "Stack different-sized discs", "按大小叠放圆片"),
      tr("맨 아래에는 고른 것 중 가장 큰 원판이 와요.", "The largest of the chosen discs has to go at the bottom.", "选中的圆片中，最大的一片必须放在最下面。"), [
      step(tr("원판 세 장을 고르면 쌓는 순서가 정해져요", "Each choice of three has one stacking order", "选好三片后，叠放顺序就确定了"),
        tr("큰 원판부터 중간 원판, 작은 원판 순서로 쌓아야 위로 갈수록 작아져요. 고른 세 장을 다른 순서로 바꿀 수 없어요.", "To get smaller towards the top, stack the large disc first, the middle-sized one next and the smallest last. Each group has just one order.", "要越往上越小，就得先放最大的，再放中等的，最后放最小的。选定三片后只有这一种顺序。"),
        [508,146,638,214], [rect(552,146,623,178),rect(510,178,574,210),rect(579,182,632,213)]),
      step(tr("어느 원판을 뺄지만 정해요", "Choose the one disc to leave out", "只需决定去掉哪一片"),
        tr("네 장 중 한 장을 빼면 나머지 세 장으로 탑 하나를 만들어요. 뺄 원판을 네 가지로 고를 수 있어 탑도 네 가지예요.", "Leaving out one of the four discs leaves a single tower. There are four choices for the disc to leave out, so there are four towers.", "四片中每去掉一片，余下三片就叠成一座塔。被去掉的圆片有4种选择，所以塔也有4种。"),
        [508,146,638,214], [rect(511,152,550,177),rect(552,146,623,178),rect(510,179,574,210),rect(579,182,632,213)], ["4"])
      ], practice(tr("크기가 모두 다른 원판 6장 중 5장으로 탑을 만들어요. 위로 갈수록 작아지게만 쌓을 때, 탑은 몇 가지인가요?", "Use five of six differently sized discs to make a tower, with the discs getting smaller towards the top. How many towers are possible?", "六片圆片大小各异，选五片叠成一座塔，圆片须越往上越小。共有几种叠法？"),6,
        tr("한 장을 빼면 나머지의 순서가 정해져요. 뺄 원판을 고르는 방법이 여섯 가지예요.", "Once one disc is left out, the order of the rest is fixed. There are six discs you could leave out.", "去掉一片后，剩下圆片的顺序就定了。被去掉的圆片有6种选择。"))),

    lesson(8, "geometry", "test-whether-visible-arcs-fit-in-a-semicircle",
      tr("반원으로 덮을 수 있는 회색 부분", "Check which grey arcs fit under one semicircle", "判断灰色圆弧能否落在同一个半圆内"),
      tr("작은 종이가 일부를 가려도 보이는 회색은 모두 회색 반원 안에 있어요.", "Even if the smaller piece covers part of it, all visible grey is inside the grey semicircle.", "小纸片即使遮住一部分，露出来的灰色仍必须在同一个灰色半圆内。"), [
      step(tr("회색 종이의 둥근 가장자리는 반 바퀴예요", "The grey paper reaches halfway around the circle", "灰色纸片的弧边只占半圈"),
        tr("회색 종이는 반원 한 장이에요. 흰 종이를 위에 붙이면 회색의 일부는 가려져도, 원 둘레에서 회색이 닿는 범위는 늘지 않아요.", "The grey paper is one semicircle. The white piece may hide some grey, but it cannot make the grey reach farther around the edge.", "灰色纸片是一个半圆。白色纸片可以遮住一部分灰色，却不能让灰色沿圆周伸得更远。"),
        [282,327,387,367], [[[288,360],[290,350],[296,342],[305,336],[315,333],[326,336],[335,342],[340,351],[342,360]]]),
      step(tr("E의 회색 두 부분은 한 반원에 들어가지 않아요", "The two grey parts in E cannot fit in one semicircle", "E中两块灰色无法同在一个半圆内"),
        tr("E에서는 오른쪽 위와 왼쪽 아래의 4분의 1씩이 회색이에요. 서로 맞은편에 있어 어느 방향으로 반원을 놓아도 둘을 모두 덮을 수 없어요.", "In E the top-right and bottom-left quarters are grey. They are opposite quarters, so no single semicircle can contain both whole grey arcs.", "E中右上和左下各有四分之一圈呈灰色。两段弧在相对的位置，不论怎样转动半圆，都盖不全这两段。"),
        [508,476,576,542], [[[542,482],[552,484],[561,490],[567,499],[569,509]],[[541,536],[530,534],[522,528],[517,519],[514,509]]])
      ], practice(tr("원을 같은 네 부분으로 나눴어요. 회색 반원 한 장으로 왼쪽 위와 오른쪽 아래의 두 부분을 빈틈없이 모두 덮을 수 있나요? 가능하면 1, 불가능하면 0을 쓰세요.", "A circle is divided into four equal quarters. Can one grey semicircle completely cover both the top-left and bottom-right quarters? Enter 1 for yes or 0 for no.", "一个圆平均分成四份。一张灰色半圆能把左上和右下两份都完整盖住吗？能填1，不能填0。"),0,
        tr("두 부분이 마주 보고 있어, 이어진 반 바퀴 안에 둘 다 놓을 수 없어요.", "The two quarters are opposite. Both whole arcs cannot fit in one continuous half of the circle.", "两段四分之一圆弧相对，不能完整落在同一个连续的半圆里。"))),

    lesson(9, "geometry", "cover-a-target-cell-with-matching-tile-edges",
      tr("퍼즐을 채웠을 때 점을 덮는 조각", "Find the piece that covers the dot", "拼好后找出盖住圆点的拼片"),
      tr("꺾인 부분과 끝부터 맞추고 남은 자리를 살펴봐요.", "Fit the bend and the ends first, then look at the space still open.", "先拼拐角和两端，再观察余下的空位。"), [
      step(tr("양 끝과 오른쪽 모서리를 맞춰요", "Fill the ends and the right-hand corner", "先填两端和右下角"),
        tr("가로줄 왼쪽 끝에 E, 세로줄 위쪽 끝에 B, 오른쪽 아래 모서리에 C를 맞춰요. 그림의 짝이 되는 사선끼리 이어지게 놓아요.", "Place E at the left end of the horizontal strip, B at the top of the vertical strip and C at the lower-right corner. Align the matching diagonal edges.", "把E拼在横条左端、B放在竖条上端、C放在右下角，让对应的斜边对上。"),
        [515,602,660,717], [
          [[533,683],[581,683],[557,706],[533,706],[533,683]],
          [[628,613],[652,613],[652,660],[628,613]],
          [[604,706],[652,659],[652,706],[604,706]]
        ]),
      step(tr("가운데에 들어가는 A가 점을 덮어요", "Piece A fits across the middle and covers the dot", "A放在中间，盖住圆点"),
        tr("가로줄 가운데에 A의 평행한 두 사선을 맞추면 점이 그 안에 들어가요. 남은 세로 쪽 자리는 D로 채워져요.", "Fit the two parallel sloping edges of A into the middle of the horizontal strip. The dot lies inside A. D fills the remaining space on the vertical side.", "把A的两条平行斜边对准横条中间，圆点就在A里面。竖条余下的空位由D填满。"),
        [515,602,660,717], [
          [[557,706],[581,683],[628,683],[604,706],[557,706]],
          [[628,613],[628,683],[652,659],[628,613]],
          rect(599,681,607,690)
        ])
      ], practice(tr("가로 4칸, 세로 2칸의 직사각형에 첫 조각을 놓아요. 첫 조각이 위 행의 왼쪽 두 칸과 그 아래 한 칸을 덮어요. 아래 행에서 왼쪽부터 첫 칸을 덮었다면 남은 조각으로 채워야 하는 칸은 모두 몇 칸인가요?", "A rectangle is four cells across and two rows high. Its first piece covers the two leftmost cells in the top row and the leftmost cell in the bottom row. How many cells must the remaining pieces fill?", "一个长方形宽4格、高2行。第一块拼片盖住上排最左两格和下排最左一格。其余拼片须盖住几格？"),5,
        tr("위 행에 두 칸, 아래 행에 세 칸이 남아 모두 5칸을 채워야 해요.", "The top row has two empty cells and the bottom row has three. Five cells remain.", "上排剩2格，下排剩3格，共剩5格。"))),

    lesson(10, "number", "find-an-unused-weight-from-equal-sums",
      tr("저울에서 빼놓은 추 찾기", "Find which weight was left off the scales", "找出没有放在天平上的砝码"),
      tr("저울의 양쪽에 놓인 무게가 같으면 두 쪽을 합친 값은 짝수예요.", "When both pans weigh the same, their combined weight is even.", "天平两边一样重，两边的总重量就是偶数。"), [
      step(tr("전체가 21 kg이니 홀수 무게를 빼야 해요", "The six weights total 21 kg, so remove an odd weight", "六个砝码共21千克，要去掉一个奇数千克的砝码"),
        tr("1 kg부터 6 kg까지 더하면 21 kg이에요. 같은 무게로 나뉘려면 저울 위의 합이 짝수여야 해요. 5 kg은 이미 보이므로 1 kg과 3 kg을 따져요.", "The weights from 1 kg to 6 kg total 21 kg. The two equal pans need an even total. Since 5 kg is already on a pan, test removing 1 kg or 3 kg.", "从1千克加到6千克共21千克。要平分，两盘总重量必须是偶数。5千克已经在盘上，所以只需检验去掉1千克或3千克。"),
        [100,194,415,268], [rect(119,201,146,244),rect(377,201,404,244)], ["1 + 2 + 3 + 4 + 5 + 6 = 21"]),
      step(tr("1 kg을 빼면 양쪽이 10 kg이 돼요", "Removing 1 kg gives 10 kg on each side", "去掉1千克后，两边各重10千克"),
        tr("3 kg을 빼면 오른쪽의 6 kg에 다시 3 kg이 필요해져요. 1 kg을 빼면 왼쪽은 5＋2＋3, 오른쪽은 6＋4로 각각 10 kg이에요.", "Removing 3 kg makes a 9 kg target for each side, so the 6 kg on the right would need the missing 3 kg. With 1 kg left out, the left is 5＋2＋3 and the right is 6＋4.", "去掉3千克时每边要重9千克，右边的6千克仍需加上已被拿走的3千克。去掉1千克后，左边5＋2＋3，右边6＋4，都是10千克。"),
        [100,194,415,268], [rect(119,201,202,244),rect(244,201,306,244),rect(377,201,404,244)], ["6 + 3 = 9", "5 + 2 + 3 = 6 + 4 = 10"])
      ], practice(tr("1, 2, 3, 4, 5 kg인 추에서 하나를 빼고, 두 추씩을 양쪽에 놓아 균형을 맞춰요. 왼쪽에는 4 kg이 있고 오른쪽에는 5 kg이 있어요. 빼놓은 추의 무게는 가장 가벼울 때 몇 kg인가요?", "Remove one weight from 1, 2, 3, 4 and 5 kg, then balance two weights on each pan. The left pan includes 4 kg and the right pan includes 5 kg. What is the smallest possible weight left out, in kilograms?", "从1、2、3、4、5千克的砝码中拿走一个，两边各放两个并使天平平衡。左边有4千克，右边有5千克。拿走的砝码最轻可以是几千克？"),1,
        tr("1 kg을 빼면 4＋3과 5＋2가 각각 7 kg이에요. 1 kg보다 작은 추는 없어요.", "Leave out 1 kg to get 4＋3 and 5＋2, both 7 kg. There is no lighter weight in the set.", "去掉1千克后，4＋3和5＋2都是7千克。没有比1千克更轻的砝码。"))),

    lesson(11, "geometry", "measure-lengths-using-differences-of-marks",
      tr("눈금 두 개의 차로 길이 재기", "Measure lengths using two marks on a ruler", "用两个刻度的差量长度"),
      tr("0에서 잴 수도 있고 0이 아닌 눈금부터 잴 수도 있어요.", "You can start at zero or at another mark.", "可以从0刻度开始量，也可以从其他刻度开始。"), [
      step(tr("양 끝과 두 눈금을 짝지어요", "Pair the two ends and the two inner marks", "把两个端点和两个中间刻度两两配对"),
        tr("눈금이나 끝을 두 곳 골라 큰 값에서 작은 값을 빼요. E의 네 위치는 0, 10, 40, 60 cm예요.", "Choose two marks or ends, and subtract the smaller reading from the larger. On E the four positions are 0, 10, 40 and 60 cm.", "选两个刻度或端点，用较大读数减较小读数。E上的四个位置是0、10、40、60厘米。"),
        [569,432,668,474], [rect(575,441,663,463),line(590,440,590,461),line(633,440,633,461)]),
      step(tr("E에서 10 cm부터 60 cm까지 모두 만들어요", "Use E for all six lengths from 10 cm to 60 cm", "用E量出从10到60厘米的六种长度"),
        tr("끝 0부터 10, 40, 60 cm를 재요. 60과 40의 차는 20, 40과 10의 차는 30, 60과 10의 차는 50 cm예요.", "Start at 0 to measure 10, 40 and 60 cm. Then 60 minus 40 gives 20, 40 minus 10 gives 30, and 60 minus 10 gives 50 cm.", "从0量到10、40、60，得到三种长度。60减40得20，40减10得30，60减10得50厘米。"),
        [569,432,668,476], [line(576,463,662,463),line(633,438,662,438),line(590,466,633,466),line(590,473,662,473)], ["60 − 40 = 20", "40 − 10 = 30", "60 − 10 = 50"])
      ], practice(tr("자로 0, 3, 8, 10 cm 위치에만 표시했어요. 이 자로 한 번에 7 cm를 재려면 3 cm 눈금과 어느 눈금을 쓰나요?", "A ruler has marks only at 0, 3, 8 and 10 cm. Which mark should you pair with 3 cm to measure 7 cm in one placement?", "直尺只在0、3、8、10厘米处有刻度。要一次量出7厘米，3厘米刻度应和哪个刻度搭配？"),10,
        tr("10 cm와 3 cm의 차가 7 cm예요.", "The difference between 10 cm and 3 cm is 7 cm.", "10厘米和3厘米相差7厘米。"))),

    lesson(12, "data", "partition-a-map-total-in-two-directions",
      tr("지도의 북·남과 동·서로 집 수 세기", "Count houses north–south and east–west", "按地图的南北和东西数房屋"),
      tr("도로 A를 기준으로 먼저 전체 집 수를 구해요.", "Use Road A first to find the total number of houses.", "先以A路为界求房屋总数。"), [
      step(tr("도로 A의 북쪽 7채와 남쪽 5채를 모아요", "Add the seven north and five south of Road A", "把A路北面的7间和南面的5间相加"),
        tr("도로 A는 지도를 북쪽과 남쪽으로 나눠요. 북쪽 7채와 남쪽 5채를 합하면 12채예요.", "Road A divides the map into north and south. There are seven houses on the north side and five on the south, so there are twelve altogether.", "A路把地图分成北面和南面。北面7间，南面5间，合计12间。"),
        [464,668,656,790], [[[474,716],[507,720],[546,722],[585,730],[620,726],[646,716]]], ["7 + 5 = 12"]),
      step(tr("도로 B 동쪽의 8채를 빼요", "Subtract the eight east of Road B", "减去B路东面的8间"),
        tr("도로 B는 지도를 동쪽과 서쪽으로 나눠요. 12채 중 동쪽이 8채이므로 서쪽은 4채예요.", "Road B divides the same twelve houses into east and west. Eight are on the east side, leaving four on the west side.", "B路把同样的12间房分成东面和西面。东面有8间，西面还剩4间。"),
        [464,668,656,790], [[[566,673],[565,698],[559,722],[555,746],[556,770]]], ["12 − 8 = 4"])
      ], practice(tr("공원의 가로 길 북쪽에 나무가 9그루, 남쪽에 6그루 있어요. 세로 길 동쪽에 4그루가 있으면 서쪽에는 몇 그루가 있나요? 나무는 길 위에 없어요.", "There are nine trees north of one path and six south. Four trees are east of a second path. How many are west of that second path? No tree is on either path.", "横向小路北面有9棵树，南面有6棵。纵向小路东面有4棵，西面有几棵？树都不在路上。"),11,
        tr("전체는 15그루예요. 동쪽 4그루를 빼면 서쪽은 11그루예요.", "There are fifteen trees in total. Subtract the four to the east to get eleven to the west.", "共有15棵，减去东面的4棵，西面有11棵。"))),
    lesson(13, "number", "find-extra-passengers-above-a-baseline",
      tr("두 명씩 타고 남는 사람 세기", "Find the cars with two people", "找出恰好坐两人的汽车"),
      tr("차마다 먼저 두 명씩 타 있다고 생각해요.", "Begin by putting two people in each car.", "先想成每辆车里都有两人。"), [
      step(tr("두 명씩 타면 16명이에요", "Two in each car would make sixteen", "每辆两人，一共16人"),
        tr("8대에 두 명씩 타면 16명이에요. 실제 19명에서 16명을 빼면 3명이 남아요.", "Two in each of eight cars gives sixteen people. Subtract sixteen from the actual total of nineteen, leaving three.", "八辆车每辆两人，共16人。实际有19人，多出3人。"),
        [102,101,646,154], [line(205,119,239,119),line(306,136,333,136)], ["8 × 2 = 16", "19 − 16 = 3"]),
      step(tr("더 탄 사람이 있는 차 세 대를 빼요", "Set aside the three cars carrying one extra person", "去掉多坐了一人的三辆车"),
        tr("차 한 대에 한 명만 더 탈 수 있어요. 3명이 세 차에 한 명씩 더 타므로, 두 명이 탄 차는 8대 중 5대예요.", "A car can hold only one more person in this count. The three extra people are in three different cars, leaving five cars with two people.", "每辆车最多再多坐一人。多出的3人各在一辆车里，所以恰好两人的车有5辆。"),
        [102,102,645,154], [line(210,135,365,135),line(177,153,249,153)], ["8 − 3 = 5"])
      ], practice(tr("차 6대에 각각 2명 또는 3명이 타고, 모두 16명이에요. 두 명만 탄 차는 몇 대인가요?", "Six cars each carry either two or three people. There are sixteen people altogether. How many cars have exactly two people?", "六辆车每辆坐2人或3人，共有16人。恰好坐2人的车有几辆？"),2,
        tr("두 명씩 타면 12명이에요. 남은 네 명은 네 차에 한 명씩 더 타므로 두 명이 탄 차는 두 대예요.", "Two per car accounts for twelve people. Four cars take one extra each, leaving two cars with just two people.", "每辆两人先算12人。多出的4人各坐一辆车，所以恰好两人的车剩2辆。"))),

    lesson(14, "counting", "repeat-train-stops-with-the-same-heading",
      tr("왕복 열차의 반복되는 정차 순서", "Follow the repeating stops of a shuttle train", "找出往返列车重复的停站顺序"),
      tr("같은 역으로 돌아와도 바라보는 방향도 같아야 순서가 반복돼요.", "A repeat needs the same station and the same direction.", "回到同一站还要方向相同，停站顺序才会重新开始。"), [
      step(tr("B에서 동쪽으로 다시 출발할 때까지 세어요", "Count until the train is back at B heading east", "数到列车回到B站并再次向东"),
        tr("첫 정차역은 C예요. C, D, E, F에서 반대로 돌아 E, D, C, B, A에 서고, 다시 동쪽으로 갈 때 B가 열 번째 정차역이에요.", "The first stop is C. The train stops at C, D, E and F, then returns through E, D, C, B and A. Heading east again, B is stop ten.", "第一站是C。列车停靠C、D、E、F，再反向经过E、D、C、B、A。转向东之后，B是第10站。"),
        [405,277,671,327], [[[480,301],[630,301],[622,296]],[[630,312],[440,312],[447,308]],[[441,319],[479,319],[474,315]]], ["10"]),
      step(tr("90번까지 반복한 뒤 여섯 번 더 세어요", "Complete 90 stops, then count six more", "走完90站后再数6站"),
        tr("90번째에는 처음처럼 B에서 동쪽을 향해요. C, D, E, F, E, D로 여섯 번 더 가면 96번째에 D에 서요.", "After stop 90 the train is at B facing east, just as at the start. Count C, D, E, F, E and D to reach stop 96 at D.", "第90站回到B并向东，跟开始时一样。再数C、D、E、F、E、D，所以第96站停在D。"),
        [407,277,671,327], [[[480,299],[631,299],[625,293]],[[631,310],[556,310],[563,306]],rect(548,311,564,324)], ["96 − 90 = 6"])
      ], practice(tr("A, B, C, D 네 역을 오가는 열차가 A에서 출발해 처음 B에 서요. 양 끝에서 방향을 바꿔요. 14번째 정차역이 A, B, C, D 중 몇 번째 글자인지 숫자로 쓰세요.", "A shuttle serves A, B, C and D, starting from A with B as its first stop. It reverses at both ends. Give the letter position of its 14th stop: 1 for A, 2 for B, 3 for C and 4 for D.", "列车在A、B、C、D四站往返，从A出发后第一站停B，到两端掉头。第14站是哪个？A填1，B填2，C填3，D填4。"),3,
        tr("정차역 B, C, D, C, B, A의 여섯 역이 반복돼요. 12번째가 A이므로 두 번 더 가면 C예요.", "The stops B, C, D, C, B, A repeat every six. Stop 12 is A, and two stops later is C.", "B、C、D、C、B、A每6站重复。第12站是A，再停两站就是C。"))),

    lesson(15, "counting", "colour-linked-circles-with-a-fewest-colours-proof",
      tr("선으로 연결된 원을 가장 적은 색으로 칠하기", "Use the fewest colours for linked circles", "用最少的颜色给相连的圆涂色"),
      tr("서로 한 줄씩 연결된 세 원이 있는지 찾아요.", "Find three circles that are linked to one another.", "找三个彼此两两相连的圆。"), [
      step(tr("아래 두 원과 가운데 원은 세 색이 필요해요", "The bottom two and the centre need three colours", "下方两个圆和中间的圆需要三种颜色"),
        tr("아래의 두 원과 가운데 원을 선으로 이으면 삼각형이 돼요. 서로 연결된 두 원의 색은 달라야 하므로 이 세 원은 모두 다른 색이어야 해요.", "The bottom two circles and the centre form a triangle. Each pair is joined by a line, so the three circles need three different colours.", "下方两个圆和中间的圆连成三角形。三个圆两两相连，颜色都必须不同。"),
        [582,531,666,608], [[[609,595],[623,570],[637,595],[609,595]]]),
      step(tr("세 색으로 나머지 원도 칠할 수 있어요", "Finish colouring the other circles with the same three colours", "沿用这三种颜色就能涂完其余的圆"),
        tr("같은 번호의 원은 같은 색이에요. 연결된 원은 항상 번호가 달라요. 이미 삼각형에 세 색이 필요했고 실제로 세 색으로 다 칠했으므로 최소는 세 색이에요.", "Same number, same colour. Every line joins unlike numbers. This uses three colours, the minimum needed for the triangle.", "编号相同的圆涂同一种颜色。每条线都连接不同的编号。三角形至少需要三色，而这种涂法正好用了三色，所以最少需要三种颜色。"),
        [582,531,666,609], [[[609,595],[623,570],[637,595],[609,595]]], [], [[609,549,"1"],[638,549,"2"],[594,574,"2"],[623,574,"3"],[652,574,"1"],[609,601,"1"],[638,601,"2"]])
      ], practice(tr("네 원이 정사각형의 네 꼭짓점에 있어요. 네 변으로만 연결돼요. 연결된 원끼리 다른 색으로 칠할 때 필요한 색은 최소 몇 가지인가요?", "Four circles are joined only along the four sides of a square. Joined circles must have different colours. What is the least number of colours needed?", "四个圆只沿正方形的四条边相连。相连的圆必须涂不同颜色，至少需要几种颜色？"),2,
        tr("마주 보는 원 두 개는 같은 색을 써도 돼요. 두 색을 번갈아 칠하면 돼요.", "Opposite circles are not joined, so alternate two colours around the square.", "对角上的圆不相连，沿正方形边交替涂两种颜色就可以。"))),

    lesson(16, "geometry", "follow-a-maze-route-across-two-floors",
      tr("계단을 따라 두 층 미로 지나가기", "Follow the staircase route through two floors", "沿楼梯走过两层迷宫"),
      tr("계단은 위층의 같은 위치와 이어져요. 벽이 막힌 곳은 지나갈 수 없어요.", "Each staircase connects the same position on both floors. Solid walls block the route.", "楼梯连接上下两层的同一位置，实墙不能穿过。"), [
      step(tr("입구에서 오른쪽 계단으로 먼저 올라가요", "Start at the entrance and take the right staircase first", "从入口先走右侧楼梯"),
        tr("입구에서 오른쪽 아래 칸을 지나 오른쪽 가운데 계단으로 가요. 윗층 같은 위치에서 안쪽 칸까지 가면 첫 번째로 개구리를 만나요.", "From the entrance take the front-right space to the right staircase. Continue from the matching space upstairs to the back corner. The frog is first.", "从入口经过右前格，走右侧中间的楼梯上楼。从上层对应位置走到后角，先看到青蛙。"),
        [350,668,667,752], [[[473,727],[454,721],[471,702]],[[626,702],[644,683]]], [], [[445,723,"1"],[636,685,"4"]]),
      step(tr("다른 계단을 내려가 코뿔소를 만나요", "Take another staircase down to the rhinoceros", "从另一处楼梯下楼，看到犀牛"),
        tr("오른쪽 뒤에서 아래층으로 내려와 뒤쪽 가운데 칸을 지나요. 이어 가운데 칸에서 왼쪽으로 가면 벽의 코뿔소를 만나요.", "Come down the back-right stairs. Pass through the back-middle and centre spaces, then go left to the rhinoceros on the wall.", "从右后方楼梯下楼，经过后排中间和中央，再向左走，看到墙上的犀牛。"),
        [350,668,515,748], [[[485,683],[451,683],[435,700],[402,700]]], [], [[480,681,"5"],[396,705,"8"]]),
      step(tr("다시 올라가 상어를 지나 출구로 가요", "Go upstairs again, pass the shark and reach the exit", "再次上楼，经过鲨鱼后走向出口"),
        tr("아래층 앞줄의 가운데 계단으로 올라가요. 뒤로 돌아 왼쪽 가운데 칸의 상어를 본 뒤, 위층 뒤쪽을 돌아 마지막 계단을 내려가 출구에 도착해요.", "Go up at the front-middle staircase. Loop via the front-left space to see the shark in the middle-left room. Continue around the back upstairs, then take the last staircase down to the exit.", "从下层前排中间的楼梯上楼，经左前格来到左侧中间格看到鲨鱼。绕过上层后排，再从最后一处楼梯下到出口。"),
        [350,668,667,752], [
          [[402,700],[386,720],[419,720]],
          [[571,720],[538,720],[554,701],[588,701],[605,683],[571,683]],
          [[418,683],[391,685],[379,685]]
        ], [], [[414,721,"10"],[546,704,"13"],[412,681,"17"]])
      ], practice(tr("미로의 아래층에는 방 1·2·3, 위층에는 방 4·5·6이 있어요. 문은 1과 2, 4와 5, 5와 6, 2와 3 사이에 있어요. 계단은 2와 4 사이, 3과 6 사이에 있어요. 1에서 출발해 2에서 위층으로 올라가요. 위층의 방을 모두 들른 뒤 다른 계단으로 내려오면 몇 번 방인가요?", "A maze has rooms 1, 2 and 3 downstairs and 4, 5 and 6 upstairs. Doors join 1–2, 2–3, 4–5 and 5–6. Stairs join 2–4 and 3–6. You enter at 1, go upstairs from room 2, visit every upstairs room and return downstairs by the other staircase. Which room do you enter last?", "迷宫下层有1、2、3号房，上层有4、5、6号房。门连接1和2、2和3、4和5、5和6。楼梯连接2和4、3和6。从1出发，由2上楼，走遍上层各房，再走另一处楼梯下楼。最后走进几号房？"),3,
        tr("1에서 2로 가서 계단을 올라 4에 도착해요. 5와 6을 지나 다른 계단을 내려가면 3이에요.", "Walk from 1 to 2 and take the stairs to 4. Go through 5 and 6, then down the other stairs to 3.", "由1走到2，上楼到4，再经过5和6，从另一处楼梯下到3。"))),

    lesson(17, "counting", "locate-animals-repeated-every-third-place",
      tr("세 자리마다 한 마리씩 놓이는 캥거루", "Place one kangaroo in every three consecutive spots", "每连续三个位置放一只袋鼠"),
      tr("연달아 놓인 세 자리의 묶음을 한 칸 옮겨 봐요.", "Slide a group of three consecutive positions one place over.", "把连续三个位置组成的一组向右移动一格。"), [
      step(tr("세 칸 떨어진 자리에는 같은 동물이 와요", "Positions three apart must have the same animal type", "相隔三格的位置上，动物种类相同"),
        tr("1, 2, 3번과 2, 3, 4번에는 각각 캥거루가 한 마리예요. 두 묶음에 공통으로 들어가는 2, 3번을 빼고 생각하면 1번과 4번은 같은 종류예요. 다음 자리에도 같은 방법을 써요.", "Both triples, 1–2–3 and 2–3–4, include one kangaroo. Positions 2 and 3 are in both, so positions 1 and 4 must have the same animal type. Apply the same idea to the next triples.", "第1、2、3位和第2、3、4位都各有一只袋鼠。第2和第3位相同，因此第1和第4位的动物种类相同。其余各组也一样。"),
        [441,113,633,156], [line(456,119,503,119),line(480,143,526,143),line(456,148,526,148)]),
      step(tr("두 마리만 들어갈 수 있는 자리는 3번과 6번이에요", "The only positions using two kangaroos are 3 and 6", "只用两只袋鼠时，位置只能是3和6"),
        tr("1번부터 캥거루면 1·4·7번, 2번부터면 2·5·8번으로 세 마리가 필요해요. 캥거루는 두 마리이므로 3·6번이에요.", "Starting at 1 would need kangaroos at 1, 4 and 7. Starting at 2 would need them at 2, 5 and 8. There are only two kangaroos, so they occupy 3 and 6.", "若第1位是袋鼠，就要占1、4、7三位。若从第2位开始，就要占2、5、8三位。只有两只，所以在第3和第6位。"),
        [441,112,633,150], [rect(491,119,515,142),rect(560,119,584,142),line(503,146,572,146)])
      ], practice(tr("일곱 자리에 여우 두 마리와 토끼 다섯 마리가 서요. 어느 연속한 세 자리에도 여우가 꼭 한 마리 있어요. 2번이 여우라면 나머지 여우는 몇 번인가요?", "Two foxes and five rabbits occupy seven positions. Every three consecutive positions contain exactly one fox. If a fox is at position 2, what is the other fox's position?", "七个位置有两只狐狸和五只兔子。任意连续三位中恰有一只狐狸。已知第2位是狐狸，另一只在第几位？"),5,
        tr("연속한 두 묶음에서 공통 두 자리를 보면, 세 칸 떨어진 자리는 같은 종류여야 해요. 2번에서 세 칸 뒤인 5번이에요.", "Two consecutive triples share two spots, so positions three apart have the same animal type. Three spaces after 2 is position 5.", "相邻两组三个位置有两位相同，所以相隔三格的动物种类相同。第2位往后三格是第5位。"))),

    lesson(18, "geometry", "unfold-a-corner-cut-along-two-folds",
      tr("접은 종이를 펴서 잘린 모양 찾기", "Unfold the paper to see the cut-out", "展开折纸，找出剪出的形状"),
      tr("두 번 접었으므로 마지막에 자른 삼각형은 네 겹이에요.", "The corner triangle goes through four layers after two folds.", "折了两次，剪下的角是四层三角形。"), [
      step(tr("자른 꼭짓점은 펼친 종이의 가운데예요", "The cut corner is the centre of the unfolded sheet", "剪掉的角是展开后纸张的中心"),
        tr("가로로 접은 선과 세로로 접은 선이 원래 종이의 가운데에서 만나요. 마지막 작은 정사각형에서 두 접은 선이 만나는 모서리를 잘랐어요.", "The horizontal and vertical folds meet at the centre of the original sheet. The snip cuts the corner where those two folds meet on the small square.", "横折痕和竖折痕在原纸的中心相交。最后剪的是小正方形上两条折痕相交的那个角。"),
        [121,333,377,397], [line(126,365,181,365),line(261,352,261,380),[[342,367],[356,379],[342,379],[342,367]]]),
      step(tr("한 번씩 펼치면 가운데에 마름모 모양이 생겨요", "Unfold one crease at a time to make a diamond-shaped hole", "逐次打开，两道折痕围出中央的菱形孔"),
        tr("자른 삼각형을 각 접은 선에 대해 뒤집어 붙여 보세요. 삼각형 네 개가 가운데에서 만나 마름모 모양의 구멍을 만들어요.", "Reflect the little cut triangle across each fold. Four triangles meet around the centre to make the diamond-shaped hole.", "把剪掉的小三角形依次沿两条折痕作对称。四个三角形在中央拼成菱形孔。"),
        [240,408,306,476], [[[272,428],[286,442],[272,456],[258,442],[272,428]],line(258,442,286,442),line(272,428,272,456)])
      ], practice(tr("같은 종이를 가로와 세로로 한 번씩 접었어요. 두 접은 선이 만나는 모서리에서 작은 삼각형을 잘랐어요. 종이를 펼치면 잘린 모양은 같은 삼각형 몇 개로 이루어지나요?", "Fold a sheet once horizontally and once vertically. Cut a small triangle from the corner where the two folds meet. How many copies of the triangle form the hole after unfolding?", "把一张纸横折一次、竖折一次，在两道折痕交会的角剪去一个小三角形。展开后，洞由几个相同的三角形组成？"),4,
        tr("첫 번째로 펼치면 두 개, 두 번째로 펼치면 네 개의 같은 삼각형이 보여요.", "The first unfold doubles one triangle to two. The second doubles two to four.", "第一次展开变成两个，第二次翻倍成四个。"))),

    lesson(19, "counting", "list-orders-with-one-place-excluded-for-each-person",
      tr("첫 사람에 따라 입장 순서 세기", "List possible orders by who goes first", "按第一个人分类，数入场顺序"),
      tr("첫째로 올 수 있는 사람부터 좁혀요.", "First narrow down who may go first.", "先缩小第一位的人选。"), [
      step(tr("해리가 먼저라면 론이 둘째예요", "If Harry goes first, Ron is second", "若Harry第一，Ron就第二"),
        tr("엘리아나는 첫째가 될 수 없어요. 해리가 첫째이면 론은 셋째가 될 수 없어 반드시 둘째예요. 따라서 해리, 론, 엘리아나 순서예요.", "Eliana cannot go first. If Harry is first, Ron cannot be third, so he has to go second. The order is Harry, Ron, Eliana.", "Eliana不能第一。Harry若第一，Ron不能第三，只能第二。因此顺序为Harry、Ron、Eliana。"),
        [104,520,625,581], [line(246,558,340,558),line(104,574,311,574)]),
      step(tr("론이 먼저라면 엘리아나가 둘째예요", "If Ron goes first, Eliana is second", "若Ron第一，Eliana就第二"),
        tr("론이 첫째이면 해리는 둘째가 될 수 없어 셋째예요. 두 번째 순서는 론, 엘리아나, 해리예요. 가능한 첫 사람은 해리와 론뿐이므로 모두 두 가지예요.", "If Ron is first, Harry cannot be second and has to go third. That gives Ron, Eliana, Harry. With only Harry and Ron able to lead, there are two orders altogether.", "Ron若第一，Harry不能第二，只能第三。另一种顺序为Ron、Eliana、Harry。只有Harry和Ron能排第一，因此共有两种。"),
        [104,520,625,610], [line(335,558,437,558),rect(157,591,191,604)], ["1 + 1 = 2"])
      ], practice(tr("세 아이 A, B, C가 한 줄로 서요. A는 첫째가 될 수 없고 B는 둘째가 될 수 없어요. C의 자리에 제한이 없으면 가능한 순서는 몇 가지인가요?", "Children A, B and C line up. A cannot be first, B cannot be second and C can go anywhere. How many orders are possible?", "A、B、C三个孩子排队。A不能第一，B不能第二，C的位置不限。共有几种排法？"),3,
        tr("B가 첫째면 BAC와 BCA가 돼요. C가 첫째면 CAB만 돼요. 모두 세 가지예요.", "When B is first, BAC and BCA work. When C is first, only CAB works. That makes three.", "B第一时可排BAC或BCA。C第一时只能排CAB。共有3种。"))),

    lesson(20, "number", "identify-the-middle-of-three-consecutive-clock-hours",
      tr("한 시간씩 앞뒤인 세 시계에서 정확한 시각 찾기", "Find the correct time from three successive hour readings", "在相差一小时的三只钟中找出准确时刻"),
      tr("정확한 시각 앞뒤로 한 시간씩 짝을 찾아요.", "Look for one clock an hour behind and one an hour ahead of the same reading.", "找一个读数，它的前后一小时各有一只钟显示。"), [
      step(tr("한 시간 느린 시계와 빠른 시계 사이를 봐요", "Look between the slow and fast clocks", "找走慢和走快的钟之间的时刻"),
        tr("느린 시각, 정확한 시각, 빠른 시각은 한 시간씩 차이가 나요. 다섯 시각은 6시, 2시, 4시, 3시, 7시예요.", "The slow clock, the correct clock and the fast clock differ by an hour at each step. The five readings are 6, 2, 4, 3 and 7 o’clock.", "走慢、准确、走快三只钟的时刻依次相差一小时。五只钟显示6点、2点、4点、3点、7点。"),
        [142,720,478,803], [line(172,777,446,777)]),
      step(tr("2시와 4시 사이의 3시가 정확해요", "Three o’clock lies between two and four", "2点和4点的中间是3点"),
        tr("한 시간 간격으로 이어지는 세 시각은 2시, 3시, 4시예요. 가운데는 3시이므로 D가 정확해요.", "The only group of three successive hours is two, three and four. Three is the middle reading, so clock D is correct.", "只有2点、3点、4点连续相差一小时。中间是3点，所以D钟准确。"),
        [206,720,409,808], [rect(214,723,266,778),rect(282,723,336,778),rect(350,722,407,807)], ["2 < 3 < 4"])
      ], practice(tr("시계가 각각 1시, 4시, 5시, 6시, 10시를 보여요. 하나는 정확하고, 하나는 한 시간 느리며, 하나는 한 시간 빨라요. 정확한 시각은 몇 시인가요?", "Clocks show 1, 4, 5, 6 and 10 o’clock. One is correct, one is an hour slow and one is an hour fast. Which hour is correct?", "几只钟分别显示1点、4点、5点、6点和10点。一只准确，一只慢一小时，一只快一小时。准确时刻是几点？"),5,
        tr("4시, 5시, 6시가 이어지는 세 시각이고 가운데가 5시예요.", "Four, five and six are successive hours. The middle one is five.", "4点、5点、6点连续，中间是5点。"))),
    lesson(21, "number", "split-a-total-into-one-part-and-two-parts",
      tr("두 배 관계로 빨간 구슬과 파란 구슬 나누기", "Split the marbles into one red part and two blue parts", "按一份红、两份蓝分弹珠"),
      tr("브렌다의 빨간 구슬을 한 묶음으로 보면 파란 구슬은 같은 크기 두 묶음이에요.", "Treat Brenda's red marbles as one group. Her blue marbles make two groups of the same size.", "把Brenda的红弹珠看成一份，她的蓝弹珠就有同样大小的两份。"), [
      {
        ...step(tr("브렌다의 구슬 9개를 같은 크기 세 묶음으로 나눠요", "Share Brenda's nine marbles across three equal groups", "把Brenda的9颗弹珠平均分成三份"),
          tr("빨강 한 묶음과 파랑 두 묶음이 합해 9개예요. 한 묶음은 3개이므로 브렌다의 파란 구슬은 6개예요.", "One red group and two blue groups make nine marbles. Each group has three, so Brenda has six blue marbles.", "一份红弹珠加两份蓝弹珠合计9颗。每份3颗，所以Brenda有6颗蓝弹珠。"),
          [103,101,444,180], [line(257,114,347,114),line(193,148,288,148)], ["9 ÷ 3 = 3", "3 × 2 = 6"]),
        diagram: {
          viewBox: [0,0,114,31],
          label: tr("구슬 3개씩 빨강 한 묶음과 파랑 두 묶음", "One group of three red marbles and two groups of three blue marbles", "每份3颗：一份红弹珠、两份蓝弹珠"),
          shapes: [0,1,2].flatMap(group => [
            ["rect",{x:3+group*37,y:4,width:34,height:22,rx:3,class:"guide"}],
            ...[0,1,2].map(i => ["circle",{cx:11+group*37+i*9,cy:15,r:3.6,class:group?"blue":"warm"}])
          ])
        }
      },
      step(tr("파란 구슬 전체에서 브렌다의 것을 빼요", "Subtract Brenda's blue marbles from the total blue count", "用蓝弹珠总数减去Brenda的蓝弹珠数"),
        tr("파란 구슬은 두 사람이 합해 10개예요. 브렌다의 6개를 빼면 아담의 파란 구슬은 4개예요.", "Together they have ten blue marbles. Subtract Brenda's six to leave Adam with four blue marbles.", "两人共有10颗蓝弹珠。减去Brenda的6颗，Adam还剩4颗蓝弹珠。"),
        [104,101,650,243], [line(189,132,293,132),rect(478,105,647,241)], ["10 − 6 = 4"])
      ], practice(tr("민아와 준호는 파란 구슬을 합해 13개 갖고 있어요. 민아에게는 빨강과 파랑을 합해 12개가 있고, 민아의 파란 구슬은 빨간 구슬의 두 배예요. 준호의 파란 구슬은 몇 개인가요?", "Mina and Junho have thirteen blue marbles together. Mina has twelve marbles in total, with twice as many blue as red. How many blue marbles does Junho have?", "Mina和Junho共有13颗蓝弹珠。Mina的12颗弹珠中，蓝色的数量是红色的两倍。Junho有几颗蓝弹珠？"),5,
        tr("민아의 한 묶음은 4개라 파랑 두 묶음은 8개예요. 준호는 13개 중 5개를 가지고 있어요.", "Each of Mina's three equal groups has four marbles, so she has eight blue. The other five blue marbles belong to Junho.", "Mina的三份各有4颗，两份蓝色共8颗。其余5颗蓝弹珠是Junho的。"))),

    lesson(22, "geometry", "order-rotations-and-stamping-by-orientation",
      tr("종이 모서리와 도장 방향으로 기계 순서 찾기", "Use the corner and stamp to order the machines", "根据纸角和印章的朝向排列机器顺序"),
      tr("종이의 검은 점과 도장이 돌아간 횟수를 따로 봐요.", "Track the turns of the black corner and of the stamp separately.", "分别追踪黑色角点和印章转过几次。"), [
      step(tr("검은 모서리는 시계 방향으로 두 번 돌아갔어요", "The black corner turned clockwise twice", "黑色角点顺时针转了两次"),
        tr("R을 한 번 지나면 왼쪽 아래의 검은 점이 왼쪽 위로 가요. 결과는 오른쪽 위에 있으므로 R을 두 번 지나야 해요.", "One pass through R moves the black corner from bottom-left to top-left. It ends at top-right, so the sheet passed through R twice.", "经过R一次，黑色角点从左下转到左上。结果在右上，说明纸经过了两次R。"),
        [106,455,635,627], [rect(124,490,136,501),rect(248,466,260,478),rect(122,613,132,624),rect(470,588,482,599)], ["90° + 90° = 180°"]),
      step(tr("도장을 찍은 다음 한 번만 돌렸어요", "The stamp was turned only once after it was applied", "盖章后只转了一次"),
        tr("S가 막 찍은 모양의 줄기는 아래를 향해요. 마지막에는 줄기가 왼쪽을 향하므로 S 뒤에 시계 방향으로 90° 돌렸어요. 두 R 사이에 S가 와서 R, S, R이에요.", "The stamp from S starts with its stem pointing down. The finished stem points left, which takes one clockwise turn after S. Place S between the two turns: R, S, R.", "S刚盖出的印章柄朝下，最后朝左，说明盖章后顺时针转了90°。所以S夹在两次R之间，顺序是R、S、R。"),
        [106,454,635,648], [rect(444,470,480,498),rect(444,590,481,622)], [], [[207,641,"R"],[290,641,"S"],[375,641,"R"]])
      ], practice(tr("같은 기계에서 R은 종이를 시계 방향으로 90° 돌리고, S는 위를 가리키는 화살표를 찍어요. S 다음 R을 한 번 쓰면 화살표는 위·오른쪽·아래·왼쪽 중 어느 방향을 가리키나요? 순서대로 1·2·3·4로 답하세요.", "Machine R turns a sheet 90° clockwise and S stamps an upward arrow. After S and then one R, which way does the arrow point? Enter 1 for up, 2 for right, 3 for down or 4 for left.", "R把纸顺时针旋转90°，S盖上朝上的箭头。先用S，再用一次R，箭头朝哪边？上填1，右填2，下填3，左填4。"),2,
        tr("위를 향한 화살표를 시계 방향으로 90° 돌리면 오른쪽을 가리켜요.", "A 90° clockwise turn moves an up arrow to point right.", "朝上的箭头顺时针转90°后朝右。"))),

    lesson(23, "number", "find-a-number-on-a-ring-from-neighbour-sums",
      tr("이웃한 두 수의 합으로 원의 빈칸 채우기", "Fill the ring using sums of neighbouring numbers", "根据相邻两数的和填圆圈"),
      tr("가장 작은 수 1이 옆의 숫자와 만들 수 있는 합부터 봐요.", "Start with the sums the smallest number, one, could make.", "先看最小的数1和相邻的数能组成什么和。"), [
      step(tr("1은 옆에 합 9가 있는 원에 들어갈 수 없어요", "One cannot sit beside an edge marked nine", "1不能填在与和9相连的圆圈内"),
        tr("1과 다른 수의 합은 가장 커도 1＋7＝8이에요. 양쪽에 합 9가 없는 원은 위쪽 원뿐이에요. 그곳에 1을 써요.", "One plus the largest available number, seven, is eight. The top circle is the only one with no nine on either side, so place one there.", "1与最大的可用数7相加也只有8。只有最上面的圆圈两侧都没有9，所以在这里填1。"),
        [558,684,647,772], [rect(598,691,614,704),line(583,701,599,698),line(615,698,626,703)], ["1 + 7 = 8"], [[606,703,"1"]]),
      step(tr("1부터 시계 방향으로 이웃한 수를 구해요", "Work clockwise from one", "从1开始顺时针推算"),
        tr("위쪽 1에서 오른쪽으로 가면 합이 8이므로 7, 그다음은 합이 9이므로 2예요. 초록 원과 2의 합이 6이므로 초록 원은 4예요.", "Move right from one. A sum of eight gives seven, then a sum of nine gives two. The green circle and two sum to six, so the green circle is four.", "由顶部的1往右，和是8，所以填7；再往右，和是9，所以填2。绿色圆圈里的数与2合计6，因此填4。"),
        [558,684,647,772], [[[606,698],[631,711],[638,738],[620,760]]], ["8 − 1 = 7", "9 − 7 = 2", "6 − 2 = 4"], [[606,702,"1"],[631,716,"7"],[638,742,"2"],[620,765,"4"]])
      ], practice(tr("원 네 개가 둘레를 따라 있어요. 맨 위는 2예요. 맨 위와 오른쪽의 합이 6, 오른쪽과 아래의 합이 9라면 아래에는 어떤 수가 들어가나요?", "Four circles go around a ring. The top is 2. The top and right sum to 6, and the right and bottom sum to 9. What number goes in the bottom circle?", "四个圆圈围成一圈，最上面填2。上面和右边的和为6，右边和下面的和为9。最下面填几？"),5,
        tr("오른쪽은 6에서 2를 뺀 4예요. 아래는 9에서 4를 뺀 5예요.", "The right circle is 6 minus 2, or 4. The bottom circle is 9 minus 4, or 5.", "右边是6减2得4，下面是9减4得5。"))),

    lesson(24, "geometry", "compare-common-shaded-cells-across-five-grids",
      tr("다섯 격자의 공통 색칠 칸 비교하기", "Compare shared shaded cells across five grids", "比较五张方格图中共同涂色的格子"),
      tr("모두가 고른 칸부터 표시한 뒤, 나머지 칸만 비교해요.", "Mark the cells everybody chose before comparing the remaining cells.", "先标出大家都涂过的格子，再比较其余格子。"), [
      step(tr("모든 보기에 공통으로 색칠한 세 칸이 있어요", "Three shaded cells appear in all five guesses", "五种猜法都有三格共同涂色"),
        tr("위부터 1행, 왼쪽부터 1열로 세어요. 1행 3열, 2행 4열, 4행 3열은 모두가 색칠했어요. 아직 비교할 칸은 보기마다 두 곳이에요.", "Count rows from the top and columns from the left. Row 1 column 3, row 2 column 4 and row 4 column 3 are shaded in every guess. Each guess has two more shaded cells to compare.", "行从上往下数，列从左往右数。第1行第3列、第2行第4列、第4行第3列在五种猜法中都有涂色。每种猜法还剩两格要比较。"),
        [119,277,607,338], shadeCells([0,1,2,3,4], [[0,2],[1,3],[3,2]])),
      step(tr("E와 다른 보기는 한 칸씩 더 같아요", "E shares exactly one additional cell with every other guess", "E与其余每种猜法各多一格相同"),
        tr("E의 나머지 두 칸은 왼쪽 줄의 2행과 3행이에요. A, B, D는 2행 칸을, C는 3행 칸을 E와 함께 골랐어요. E가 정답이면 다른 보기마다 네 칸씩 맞아요.", "E's last two cells are rows 2 and 3 of the left column. A, B and D share its row 2 cell, and C shares its row 3 cell. If E is correct, each other guess has four matching cells.", "E余下两格在最左列的第2和第3行。A、B、D与E同涂第2行，C与E同涂第3行。以E为正确图案，其余四种猜法都答对四格。"),
        [119,277,607,338], [
          ...shadeCells([0,1,3,4], [[1,0]]), ...shadeCells([2,4], [[2,0]]), rect(557,283,606,333)
        ], ["3 + 1 = 4"])
      ], practice(tr("칸 1부터 6까지 중 네 칸에 색칠했어요. 첫 그림은 1·2·3·4, 둘째는 1·2·3·5, 셋째는 1·2·4·6을 색칠했어요. 하나는 정확히 맞고 다른 두 그림은 세 칸씩 맞아요. 정답은 몇 번째 그림인가요?", "Four of the cells numbered 1 to 6 are shaded. The first guess shades 1, 2, 3 and 4; the second shades 1, 2, 3 and 5; the third shades 1, 2, 4 and 6. One guess is exactly right and the other two share three of its cells. Which guess is right? Enter 1, 2 or 3.", "编号1至6的方格中有四格涂了色。第一种猜法涂1、2、3、4，第二种涂1、2、3、5，第三种涂1、2、4、6。一种猜法全对，其余两种各对三格。正确的是第几种？"),1,
        tr("셋 모두 1과 2가 같아요. 첫 그림은 둘째와 칸 3을, 셋째와 칸 4를 더 공유해요. 둘째와 셋째는 두 칸만 같으므로 첫 그림이 정답이에요.", "All share cells 1 and 2. The first also shares cell 3 with the second and cell 4 with the third. The second and third share only two cells, so the first guess is correct.", "三种都涂1和2。第一种与第二种还同涂3，与第三种还同涂4。第二种和第三种只相同两格，所以第一种正确。"))),
  ];
});
