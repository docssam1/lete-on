(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2021Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const questionBottoms = [
    636, 552, 853, 614, 581, 647, 665, 895, 904, 735,
    673, 897, 784, 745, 659, 747, 720, 819, 860, 912,
    686, 897, 879, 789, 795, 886, 736, 516, 743, 842
  ];
  const pageEnds = questionBottoms.map((_, index) => index + 1);
  const answers = "DAEDBCBEEDBBDBCAECDBABACECDBBE";
  const questionFrames = questionBottoms.map(bottom => [40, 163, 677, bottom]);
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  function symmetryMarks(cells) {
    return cells.map(([row, column]) => {
      const x = 233 + 35.7 * column;
      const y = 313 + 35.7 * row;
      return rect(x + 3, y + 3, x + 32, y + 32);
    });
  }

  const faceGrid = Array.from({ length: 8 }, (_, index) => {
    const offset = index * 24;
    return [line(268 + offset, 534, 268 + offset, 702), line(268, 534 + offset, 436, 534 + offset)];
  }).flat();

  function cardCorners(left, rows) {
    const glyph = { C: "●", T: "△", S: "★", Q: "□" };
    return rows.flatMap((row, y) => [...row].map((value, x) => [left + 24 * x, 852 + 24 * y, glyph[value]]));
  }

  const sampleCardLayouts = [
    ...cardCorners(126, ["CTCT", "SQSQ", "TCTC", "QSQS"]),
    ...cardCorners(310, ["CTST", "SQCQ", "CTST", "SQCQ"]),
    ...cardCorners(494, ["CTCQ", "SQST", "CTCQ", "SQST"])
  ];

  return [
    lesson(1,"geometry","count-distinct-bricks-on-adjoining-faces",tr("겉면의 경계선을 따라 벽돌 수 세기","Count bricks using the edges between them","沿着砖块的边界数一数"),tr("흰 벽돌은 두 개예요. 같은 벽돌이 두 면에서 보일 때는 한 번만 세어요.","Only two bricks are white. Count a brick once even if it is visible on two faces.","白砖只有两块。同一块砖露出两个面时也只数一次。"),[
      step(tr("흰 벽돌은 두 개, 회색 벽돌은 네 개예요","There are two white bricks and four grey bricks","有两块白砖和四块灰砖"),
        tr("벽돌의 길이와 경계선을 함께 봐요. 흰 부분이 이어져 있어도 경계선으로 나뉘면 다른 벽돌이에요.","Use both the length and the boundary lines. White regions separated by a brick edge belong to different bricks.","同时观察砖长和分界线。相连的白色部分若被砖的边界分开，就属于不同的砖。"),[169,258,539,308],
        [rect(174,264,291,300),rect(297,264,535,300)],["2 + 4 = 6"]),
      step(tr("D의 윗층 앞 두 줄에 흰 벽돌을 놓아요","In D, put the white bricks in the front two rows of the top layer","D的上层前两排放白砖"),
        tr("맨 뒤 두 칸에는 회색 벽돌을 세워요. 아래층의 앞 두 줄에 회색 벽돌을 하나씩 가로로 놓으면 D가 돼요. 나머지 보기는 흰 벽돌이 최소 세 개 필요해요.","Stand two grey bricks at the back and lay the last two grey bricks across the front two rows of the lower layer. This builds D. Every other option shows at least three distinct white bricks.","最后一排竖放两块灰砖，下层前两排各横放一块灰砖，就搭成D。其余选项至少露出三块不同的白砖。"),[77,551,199,630],
        [rect(120,564,179,600),line(127,601,165,601),line(181,566,181,606)])
    ],practice(tr("작은 정육면체 두 개를 붙인 벽돌을 네 개 놓아요. 한 층에 벽돌이 두 개씩 있으면, 두 층에 작은 정육면체가 모두 몇 개 있나요?","Four bricks are each made of two unit cubes. There are two bricks in each of two layers. How many unit cubes are in the two layers?", "每块砖由两个单位正方体拼成。两层各有两块砖，一共有几个单位正方体？"),8,tr("두 층에 벽돌이 네 개이고 한 벽돌에 정육면체가 두 개예요. 4×2＝8개예요.","Four bricks contribute two cubes each, giving 4×2＝8.","四块砖各有两个单位正方体，所以4×2＝8。"))),
    lesson(2,"geometry","track-left-hands-by-facing-direction",tr("몸의 방향을 보고 왼손끼리 잡은 곳 찾기","Track left hands by the way each child faces","根据朝向找出左手拉左手的位置"),tr("앞을 보여 주는 아이와 등을 보여 주는 아이는 그림에서 왼손의 위치가 달라요.","A child facing us has their left hand on the opposite side of the picture from a child facing away.","面向我们的孩子与背向我们的孩子，左手在图中的位置相反。"),[
      step(tr("등을 보이면 그림 왼쪽이 그 아이의 왼손이에요","Facing away places the left hand on the picture’s left","背向我们时，图中左边是孩子的左手"),
        tr("앞을 보이는 아이는 그림 오른쪽이 왼손이에요. 각 아이가 향한 방향을 확인한 뒤 그 아이의 왼손을 표시해요.","For a child facing us, the left hand is on our right. Mark each left hand after checking which way its owner faces.","面向我们的孩子，左手在图中右边。先看孩子的朝向，再标出各自的左手。"),[102,239,610,371],
        [rect(104,293,118,310),rect(175,295,189,311),rect(315,295,329,309),rect(388,295,402,308),rect(454,295,469,311),rect(463,295,479,312),rect(590,293,604,308)]),
      step(tr("다섯째와 여섯째 아이 사이 한 곳이에요","Only children five and six join two left hands","只有第5人与第6人之间是两只左手相握"),
        tr("이웃한 두 손이 모두 왼손인 곳을 세어요. 앞을 보이는 다섯째 아이의 왼손과 등을 보이는 여섯째 아이의 왼손이 만나요.","Count joins with two left hands. The fifth child faces us and the sixth faces away, so their touching hands are both left hands.","只有两只手都是左手才计数。第5人面向我们，第6人背向我们，两人相握的都是左手。"),[385,245,535,363],
        [rect(448,288,484,316)],["1"])
    ],practice(tr("아이 네 명이 줄에서 이웃과 손을 잡았어요. 그림 왼쪽부터 앞, 뒤, 앞, 뒤를 본다면 왼손끼리 잡은 곳은 몇 곳인가요?","Four children hold hands in a line. From the picture’s left they face towards us, away, towards us, then away. How many joins are left hand to left hand?","四个孩子排成一列，与相邻的人拉手。从图左起，他们依次面向、背向、面向、背向我们。几处是左手拉左手？"),2,tr("앞을 보는 아이의 그림 오른쪽과 등을 보이는 아이의 그림 왼쪽이 만나는 1·2번과 3·4번, 두 곳이에요.","The front-facing child’s picture-right hand meets the back-facing child’s picture-left hand at joins 1–2 and 3–4.","面向我们的孩子伸出图右侧的左手，背向我们的孩子伸出图左侧的左手。第1与第2、第3与第4之间各有一处。"))),
    lesson(3,"number","compare-traced-numbers-by-place-value",tr("선에서 읽은 수를 큰 자리부터 비교하기","Compare traced numbers from the highest place","沿线读数，从最高位比较"),tr("모두 다섯 자리 수예요. 별의 위치가 가장 큰 수인 그림부터 남겨요.","Each line makes a five-digit number. First keep the paths with the largest starting digit.","每条线都组成五位数。先保留起始数字最大的路线。"),[
      step(tr("첫 숫자가 9인 것은 B와 E예요","Only B and E start with 9","只有B和E以9开头"),
        tr("별의 위치를 1부터 9까지 적힌 표에 맞춰요. B와 E의 별은 오른쪽 아래라 첫 숫자가 9예요.","Match each star to the numbered grid. Only the stars in B and E occupy the bottom-right position, so those two begin with 9.","把各星号的位置与数字表对应。只有B和E的星号在右下角，所以它们以9开头。"),[276,659,413,845],
        [rect(379,723,401,747),rect(379,812,401,835)],["9"]),
      step(tr("세 번째 숫자 6이 5보다 커서 E예요","E wins at the third digit: 6 exceeds 5","比较第三位，6大于5，所以选E"),
        tr("선을 별부터 따라가면 B는 98542, E는 98651이에요. 앞의 두 자리는 같고, 세 번째 자리에서 E가 더 커요.","Tracing from the stars gives 98542 for B and 98651 for E. The first two digits tie; E is greater at the third digit.","从星号沿线读出B是98542，E是98651。前两位相同，第三位E更大。"),[275,663,411,845],
        [[[390,735],[367,735],[365,707],[338,707],[365,680]],[[390,825],[366,826],[390,801],[364,800],[337,772]]],["98651 > 98542"])
    ],practice(tr("별에서 시작하는 두 길이 각각 74396과 74812를 나타내요. 더 큰 수는 무엇인가요?","Two paths starting at their stars give 74396 and 74812. Which number is greater?","从星号出发的两条路线分别给出74396和74812。较大的数是几？"),74812,tr("앞의 7과 4는 같아요. 세 번째 자리에서 8이 3보다 크므로 74812가 더 커요.","The first digits 7 and 4 agree. At the third digit, 8 exceeds 3, so 74812 is greater.","前两位7和4相同。第三位的8大于3，所以74812较大。"))),
    lesson(4,"counting","fill-the-only-letter-first",tr("하나뿐인 글자부터 골라 단어 만들기","Choose the forced letters first","先选唯一可取的字母"),tr("한 글자만 든 상자에서 시작하고, 이미 쓴 글자는 다른 상자에서 빼요.","Start with the one-letter box and rule out its letter in the other boxes.","从只有一个字母的盒子开始，再排除其他盒子中用过的字母。"),[
      step(tr("3번은 N, 1번은 E, 5번은 U예요","Box 3 gives N, box 1 gives E and box 5 gives U","3号取N，1号取E，5号取U"),
        tr("3번에는 N만 있어요. 1번에서는 N을 빼면 E만 남고, 5번에서는 E를 빼면 U만 남아요.","Box 3 has only N. Rule out N in box 1 to get E, then rule out E in box 5 to get U.","3号只有N。1号排除N后剩E，5号再排除E后剩U。"),[154,269,568,408],
        [rect(335,307,367,352),rect(195,326,222,358),rect(508,279,536,323)],["N, E, U"]),
      step(tr("4번에서 G, 2번에서 K를 골라요","Box 4 gives G and box 2 gives K","4号取G，2号取K"),
        tr("4번에는 U, E, N, G가 있어요. 이미 고른 U, E, N을 빼면 G가 남아요. 마지막 K는 2번에서 골라요.","Box 4 offers U, E, N and G. The first three have already been chosen, so take G. Take the remaining K from box 2.","4号有U、E、N、G。前三个已取过，只能取G，最后从2号取K。"),[236,267,473,412],
        [rect(427,326,460,361),rect(239,329,273,371)],["K E N G U"])
    ],practice(tr("1번 상자에는 A·B, 2번에는 B·C, 3번에는 A가 들어 있어요. A, B, C를 하나씩 고를 때 C를 어느 상자에서 골라야 하나요?","Box 1 offers A or B, box 2 offers B or C, and box 3 offers A. To take one of each letter, which box gives C?","1号盒有A、B，2号盒有B、C，3号盒只有A。每种字母各取一个，哪个盒子要取C？"),2,tr("3번에서는 A, 1번에서는 B만 골라야 하므로 2번에서 C를 골라요.","Box 3 forces A and box 1 then forces B. Box 2 gives C.","3号必须取A，1号因此只能取B，所以2号要取C。"))),
    lesson(5,"number","match-complementary-puzzle-edges",tr("맞물리는 퍼즐 조각으로 식 완성하기","Fit the pieces to complete the expression","拼合边缘，完成算式"),tr("왼쪽이 반듯한 조각으로 시작하고 오른쪽이 반듯한 조각으로 끝내요.","Start with the flat left edge and finish with the flat right edge.","从左边平直的拼片开始，到右边平直的拼片结束。"),[
      step(tr("첫 조각은 1, 끝 조각은 0이에요","The first piece is 1 and the last is 0","第一片是1，最后一片是0"),
        tr("1의 오른쪽은 오목해요. 여기에 ＋를 바로 붙이면 남은 두 2를 모두 끼워 0까지 이을 수 없어요. 왼쪽이 볼록하고 오른쪽이 오목한 2를 1 옆에 놓아요.","The right of 1 is a socket. Placing the plus sign immediately there leaves no way to fit both 2s before 0. Put the 2 with its tab on the left next to 1.","1的右边是凹口。若立刻接加号，就无法在0之前接上两片2。应先在1后接左边凸、右边凹的2。"),[142,262,552,348],
        [rect(391,277,449,338),rect(230,277,296,338),rect(150,277,220,338)],["1 … 0"]),
      step(tr("12에 20을 더하면 32예요","Twelve plus twenty equals 32","12加20等于32"),
        tr("12 뒤에 ＋의 왼쪽 돌출부를 끼워요. 이어 왼쪽이 오목한 2를 붙이면 오른쪽의 돌출부가 끝 조각 0에 들어맞아요.","The plus sign fits after 12. The other 2 takes its right-hand tab; that 2 ends with a tab that fits the final piece 0.","在12后接加号，再用另一片2的左凹口接加号。这个2的右凸部正好与末片0相配。"),[142,260,552,350],
        [rect(452,274,549,337),rect(306,277,388,339),rect(232,277,295,339)],["12 + 20 = 32"])
    ],practice(tr("왼쪽에 31이 놓여 있고 ＋를 이은 뒤, 왼쪽과 오른쪽이 모두 둥근 홈인 자리가 있어요. 가운데 숫자 2는 양쪽이 볼록하고 3은 한쪽만 볼록해요. 오른쪽 끝의 4까지 맞추면 식의 값은 얼마인가요?","The pieces show 31＋_4. The gap needs a tab on both sides. Piece 2 has two tabs, and piece 3 has only one. Complete the expression and find its value.","拼片组成31＋_4，空格两边都需要凸部。拼片2两边都有凸部，拼片3只有一边有。填好后求算式的值。"),55,tr("양쪽에 맞는 수는 2라서 31＋24＝55예요.","Only 2 fits both edges, so 31＋24＝55.","只有2两边都能接上，所以31＋24＝55。"))),
    lesson(6,"number","add-the-same-distance-per-revolution",tr("한 바퀴의 눈금 차로 가려진 수 찾기","Use the change per turn to fill the hidden reading","利用每圈的刻度差求未知数"),tr("같은 세로줄에 보이는 6과 27을 비교하고, 물음표까지 몇 바퀴인지 세어요.","Compare the aligned marks 6 and 27, then count the turns to the question mark.","比较竖直对齐的6和27，再数到问号需要几圈。"),[
      step(tr("줄자를 한 바퀴 따라가면 21이 늘어요","One turn along the tape adds 21","沿卷尺绕一圈，刻度增加21"),
        tr("6과 27은 같은 세로 위치에서 한 바퀴 떨어져 있어요. 한 바퀴의 눈금 차는 27−6＝21이에요.","The marks 6 and 27 lie one full turn apart on the same vertical line. The difference per turn is 27−6＝21.","6和27竖直对齐，相隔一圈。每圈的差是27−6＝21。"),[257,308,455,476],
        [rect(341,384,370,411),rect(342,421,371,449),line(355,410,355,425)],["27 − 6 = 21"]),
      step(tr("27 위로 두 바퀴를 올라가요","Go two turns up from 27","从27向上再绕两圈"),
        tr("27의 바로 위쪽 감긴 줄에는 48이 와요. 물음표는 그보다 한 바퀴 더 위에 있으므로 69예요.","The turn just above 27 shows 48 at this position. The question mark is one further turn up, so it is 69.","27的上一圈对应48。问号还在再上一圈，所以是69。"),[264,291,453,451],
        [line(355,329,355,386),rect(339,307,368,337)],["27 + 21 = 48","48 + 21 = 69"],[[373,360,"48"]])
    ],practice(tr("원기둥에 감은 줄자의 같은 세로줄에 아래에서 4, 22, 빈칸, 물음표가 차례로 놓였어요. 물음표에 들어갈 수는 무엇인가요?","On a tape wrapped around a cylinder, the aligned readings from bottom to top are 4, 22, a blank and a question mark. What number replaces the question mark?","绕在圆柱上的卷尺同一竖线上，从下到上是4、22、空格和问号。问号处是几？"),58,tr("한 바퀴의 차는 18이에요. 22에서 두 바퀴 위이므로 22＋18＋18＝58이에요.","One turn adds 18. Two turns beyond 22 give 22＋18＋18＝58.","一圈增加18。22上方再两圈是22＋18＋18＝58。"))),
    lesson(7,"geometry","slide-a-grid-shape-through-a-gate",tr("격자에서 도형을 움직여 세 칸짜리 문 통과하기","Slide a grid shape through a three-cell gate","平移方格图形通过三格宽的门"),tr("문 G는 세 칸 너비예요. 한 줄에서 떨어진 검은 칸 사이의 빈칸도 너비에 들어가요.","Gate G spans three cells. Include the gaps between the leftmost and rightmost squares of a row when measuring its span.","G门宽三格。量一行的跨度时，也要算上最左与最右黑格之间的空格。"),[
      step(tr("네 칸 이상인 줄은 문을 지나갈 수 없어요","A row spanning four or more cells cannot pass","跨度达四格或以上的行无法通过"),
        tr("도형은 돌리지 않고 옮겨요. A·C·D에는 너비가 네 칸인 줄이 있고 E의 맨 아래 줄은 다섯 칸이에요. 각 줄의 너비가 세 칸 이하인 것은 B예요.","The shapes slide without rotating. A, C and D have a row spanning four cells, and E has a five-cell bottom row. Only B has a span of at most three in every row.","图形只能平移。A、C、D各有一行跨度为四格，E的最下行跨五格。只有B的每一行都不超过三格。"),[188,285,451,507],
        [line(241,302,289,302),line(209,377,272,377),line(209,412,273,412),line(337,454,400,454),line(257,497,338,497)],["3"]),
      step(tr("B의 앞 두 줄을 문에 맞춰 올려요","Align B’s first two rows with the gate","将B的前两行对准门，再向上移"),
        tr("B를 왼쪽으로 다섯 칸, 위로 한 칸, 왼쪽으로 한 칸 움직여요. 그 자리에서 두 칸 올리면 위 두 줄이 문을 지나요.","Move B five cells left, one up and one left. Move it two cells up from there to pass the first two rows through the gate.","把B左移五格、上移一格，再左移一格。从那里上移两格，让前两行通过门。"),[188,246,453,401],
        [[[344,334],[265,334],[265,319],[250,319],[250,286]]],["← 5, ↑ 1, ← 1, ↑ 2"]),
      step(tr("왼쪽으로 한 칸 더 맞추고 마지막 줄을 올려요","Shift left one more cell and pass the last row","再左移一格，将最后一行移出"),
        tr("B의 마지막 줄은 앞 두 줄보다 오른쪽으로 한 칸 나와요. 도형 전체를 왼쪽으로 한 칸 옮긴 다음 위로 한 칸 올리면 모두 나와요.","B’s last row sits one cell farther right than the first two. Shift the whole shape left by one, then move it up one to finish.","B的最后一行比前两行向右突出一格。把整个图形再左移一格，再向上一格，就能完全出门。"),[192,245,322,376],
        [[[250,286],[234,286],[234,271]]],["← 1, ↑ 1"])
    ],practice(tr("문이 세 칸 너비예요. 도형의 한 줄에서 맨 왼쪽과 맨 오른쪽의 검은 칸이 각각 2번과 5번 칸이면 빈칸을 포함한 줄의 너비는 몇 칸인가요?","A gate spans three cells. In one row of a shape, its leftmost and rightmost filled squares are at columns 2 and 5. How many cells wide is the row including gaps?","门宽三格。某图形的一行最左与最右的黑格在第2列和第5列。计入空格，这一行跨度为几格？"),4,tr("양 끝을 포함해 2, 3, 4, 5번 칸을 세면 네 칸이에요.","Count both endpoints: columns 2, 3, 4 and 5 make four cells.","两端都计入，第2、3、4、5列，共四格。"))),
    lesson(8,"number","compare-equivalent-paint-mixtures",tr("전체에서 초록색이 차지하는 비율 비교하기","Compare the green fractions of the mixtures","比较各种调法中绿色所占的分数"),tr("초록색의 양을 전체 물감의 양으로 나누어 비교해요.","Compare green paint divided by total paint in each mixture.","比较每种调法中绿色用量占总用量的分数。"),[
      step(tr("앞의 두 혼합물에서 초록색은 모두 4분의 1이에요","The first two mixtures are each one-quarter green","前两种调法中绿色都占四分之一"),
        tr("A는 전체 4몫 중 초록색이 1몫이에요. B는 전체 8몫 중 2몫이므로 같은 비율이에요.","In A, one of four parts is green. In B, two of eight parts are green, the same fraction.","A中四份有一份是绿色。B中八份有两份是绿色，分数相同。"),[69,679,365,765],
        [line(117,706,327,706),line(117,747,341,747)],["1/4 = 2/8"]),
      step(tr("C와 D도 같은 비율을 섞었어요","C and D use the same fraction too","C和D的绿色分数也相同"),
        tr("C는 전체 12몫 중 3몫, D는 전체 16몫 중 4몫이 초록색이에요. 둘 다 4분의 1이므로 네 혼합물의 색은 같아요.","C has 3 green parts out of 12, and D has 4 out of 16. Both equal one quarter, so the four mixtures have the same shade.","C中十二份有三份是绿色，D中十六份有四份。都等于四分之一，所以四种颜色一样深。"),[69,763,365,892],
        [line(117,788,341,788),line(117,833,348,833),rect(78,847,327,885)],["3/12 = 4/16 = 1/4"])
    ],practice(tr("초록색 2컵과 흰색 8컵을 섞은 색을 만들려면 초록색 3컵에 흰색을 몇 컵 섞어야 하나요?","To match a mixture of 2 cups green and 8 cups white, how many cups of white should be added to 3 cups of green?","2杯绿色与8杯白色调成一种颜色。已有3杯绿色，要加几杯白色才会调出同样的颜色？"),12,tr("초록색 한 컵에 흰색 네 컵이에요. 초록색 세 컵에는 3×4＝12컵이 필요해요.","There are four white cups for each green cup. Three green cups need 3×4＝12 white cups.","每杯绿色配四杯白色，三杯绿色需要3×4＝12杯白色。"))),
    lesson(9,"geometry","test-two-successive-folds-on-three-shapes",tr("도형 세 가지를 각각 두 번 반으로 접기","Try two equal folds on each starting shape","检验三种形状各对折两次"),tr("먼저 한 번 접었을 때 정사각형이나 직각이등변삼각형이 되도록 접는 선을 찾아요.","Look for a first fold that gives a square or an isosceles right triangle.","先找一条折线，让第一次对折得到正方形或等腰直角三角形。"),[
      step(tr("P와 Q는 두 번 접어 같은 삼각형이 돼요","P and Q both fold to the target triangle","P和Q各对折两次都得到目标三角形"),
        tr("P를 세로로 반 접으면 정사각형이에요. 그 대각선을 따라 접어요. Q는 마주 보는 꼭짓점끼리 잇는 세로선과 가로선을 차례로 접어요.","Fold P vertically in half to make a square, then along its diagonal. Fold Q along its vertical and horizontal diagonals in turn.","P先沿竖直中线对折成正方形，再沿对角线折。Q依次沿竖直和水平的两条对角线折。"),[140,306,462,473],
        [line(217,385,217,454),line(149,385,217,454),line(388,316,388,453),line(321,385,455,385)]),
      step(tr("R도 반으로 두 번 접을 수 있어요","R also folds in half twice","R也能对折两次"),
        tr("R은 처음부터 직각이등변삼각형이에요. 직각 꼭짓점에서 빗변의 중점으로 접으면 더 작은 직각이등변삼각형이 돼요. 그 삼각형도 같은 방법으로 반 접어요.","R starts as an isosceles right triangle. Fold from its right-angle vertex to the midpoint of the hypotenuse. A smaller triangle of the same shape remains, which folds the same way again.","R本来就是等腰直角三角形。沿直角顶点到斜边中点对折，得到较小的同形三角形，再用同样方法对折。"),[448,303,605,475],
        [line(592,453,524,385),line(524,385,524,453)])
    ],practice(tr("넓이가 32제곱센티미터인 직사각형 종이를 반으로 한 번 접고, 접은 모양을 또 반으로 접어요. 겹쳐진 모양의 넓이는 몇 제곱센티미터인가요?","Fold a rectangle of area 32 square centimetres in half, then fold the new shape in half again. What is the resulting footprint in square centimetres?","一张面积32平方厘米的长方形纸先对折，再对折一次。叠成的图形面积是多少平方厘米？"),8,tr("접을 때마다 보이는 넓이가 절반이므로 32÷2÷2＝8이에요.","Each fold halves the footprint: 32÷2÷2＝8.","每折一次，图形面积减半，所以32÷2÷2＝8。"))),
    lesson(10,"geometry","use-half-of-one-quarter-of-a-square",tr("정사각형을 여덟 등분한 넓이 찾기","Find one eighth of a square by halving a quarter","把正方形的四分之一再分半"),tr("큰 정사각형을 같은 크기의 네 부분으로 나누고, 그중 한 부분의 반을 찾아요.","Divide the large square into four equal parts, then look for half of one part.","把大正方形平分成四块，找其中一块的一半。"),[
      step(tr("오른쪽 위 작은 정사각형은 전체의 4분의 1이에요","The top-right square is one quarter of the whole","右上小正方形占整个图形的四分之一"),
        tr("큰 정사각형의 가로와 세로를 반씩 나누면 같은 정사각형이 네 개 생겨요. 오른쪽 위 칸 한 개의 넓이는 전체의 4분의 1이에요.","Halve both the width and height to make four matching squares. The top-right one covers one quarter of the whole.","横竖各分一半，得到四个一样的小正方形。右上小正方形占整体的四分之一。"),[112,599,244,729],
        [rect(179,609,234,664)],["1/4"]),
      step(tr("대각선으로 반을 나누면 전체의 8분의 1이에요","The diagonal half is one eighth of the whole","沿对角线平分后，其中一半占整体八分之一"),
        tr("D는 오른쪽 위 작은 정사각형을 대각선으로 나눈 두 삼각형 중 하나를 색칠했어요. 4분의 1의 절반이므로 8분의 1이에요.","D shades one of the triangles made by the top-right square’s diagonal. Half of a quarter is one eighth.","D沿右上小正方形的对角线分成两个三角形，涂了其中一个。四分之一的一半是八分之一。"),[110,596,243,729],
        [[[180,610],[180,663],[233,663],[180,610]]],["1/4 ÷ 2 = 1/8"])
    ],practice(tr("큰 정사각형을 같은 크기의 작은 정사각형 아홉 개로 나눴어요. 그중 하나를 대각선으로 반으로 자르면 작은 삼각형 한 개는 큰 정사각형의 몇 분의 1인가요? 분모를 쓰세요.","A large square is split into nine equal squares. A diagonal halves one of them. Write the denominator of the unit fraction represented by one small triangle.","大正方形分成九个一样的小正方形，其中一个沿对角线分成两半。一个小三角形占大正方形的几分之一？写分母。"),18,tr("9분의 1을 반으로 나눠 18분의 1이므로 분모는 18이에요.","Half of one ninth is one eighteenth. The denominator is 18.","九分之一的一半是十八分之一，分母是18。"))),
    lesson(11,"number","bound-the-sum-before-testing-paper-cuts",tr("자릿값으로 가능한 자르기 위치 줄이기","Use place value to narrow the possible cuts","用数位缩小剪纸位置的范围"),tr("502, 1972, 970으로 나누면 합이 3444예요. 이 합보다 작아질 수 없는 자르기부터 제외해요.","The split 502, 1972, 970 gives 3444. First rule out cuts that already create a number larger than 3444.","分成502、1972、970时，和是3444。先排除任何一段已大于3444的剪法。"),[
      step(tr("첫 조각은 5, 50, 502 중 하나예요","The first piece must be 5, 50 or 502","首段只能是5、50或502"),
        tr("첫 조각에 네 숫자를 남기면 5021 이상이에요. 뒤의 조각도 첫 숫자가 0이 아니면 다섯 자리 이상이 될 수 없어요.","The first four figures already make 5021. A later piece cannot have five or more digits unless it has a leading zero.","首段前四位已是5021。后两段若首位不是0，也不能有五位或以上。"),[184,301,517,390],
        [line(224,317,224,377),line(257,317,257,377),line(291,317,291,377)],["5021 > 3444"]),
      step(tr("남은 네 가지 중 3444가 가장 작아요","Of the four surviving splits, 3444 is smallest","余下四种剪法中，3444最小"),
        tr("5 뒤에는 02197·2970, 50 뒤에는 2197·2970만 가능해요. 502 뒤의 두 방법 중 1972·970을 붙인 합 3444가 네 가지 가운데 가장 작아요.","After 5 only 02197 and 2970 can follow; after 50 only 2197 and 2970 can follow. After 502 the cuts give 197 with 2970, or 1972 with 970. The last split is smallest.","5后只能接02197和2970，50后只能接2197和2970。502后可接197和2970，或1972和970。最后一种的和最小，为3444。"),[185,301,521,390],
        [line(291,309,291,379),line(416,309,416,379)],["502 + 1972 + 970 = 3444"])
    ],practice(tr("42715를 두 번 잘라 세 수로 나눠요. 숫자의 순서를 바꾸지 않을 때 세 수의 합은 가장 작게 얼마가 될 수 있나요?","Cut 42715 twice to create three numbers, keeping all digits in order. What is the smallest possible total?","将42715剪两刀分成三个数，数字顺序不变。三数之和最小是几？"),46,tr("46보다 크지 않으려면 세 자리 조각이 없어야 해요. 따라서 4·27·15, 42·7·15, 42·71·5를 비교해요. 4＋27＋15＝46이 가장 작아요.","A three-digit piece would exceed 46. The splits with no such piece are 4,27,15; 42,7,15; and 42,71,5. The first gives the least total, 46.","任何三位数都超过46。只需比较4、27、15；42、7、15；42、71、5三种。第一种的和最小，是46。"))),
    lesson(12,"geometry","remove-the-inner-loop-from-three-loop-lengths",tr("세 순환로에서 안쪽 순환로 빼기","Subtract the inner loop from three loops","从三条环路的总长度中减去内环"),tr("공식 해설은 같은 길을 되짚지 않고 세 정류장을 차례로 지나는 순환로를 구해요.","The official solution uses a closed loop through the three stations with no retracing.","官方解法求经过三个车站且不走回头路的闭合路线。"),[
      step(tr("세 정류장의 순환로에는 안쪽 길도 들어 있어요","The three station loops include the inner roads","三个车站的环路也包含内侧道路"),
        tr("10 km, 12 km, 13 km인 세 순환로를 합치면 바깥쪽 여섯 길과 안쪽 세 길을 한 번씩 모두 세어요.","Adding the 10, 12 and 13 km loops counts each of the six outer roads and the three inner roads once.","把10、12、13千米的三条环路相加，外侧六段和内侧三段都恰好算一次。"),[269,399,424,619],
        [rect(327,428,357,461),rect(301,534,335,565),rect(363,548,396,579)],["10 + 12 + 13 = 35"]),
      step(tr("안쪽 15 km를 빼면 바깥 순환로는 20 km예요","Removing the 15 km inner loop leaves 20 km","减去15千米的内环，外环长20千米"),
        tr("각 정류장에는 길이 두 갈래예요. 되짚지 않고 지나려면 두 길을 모두 써야 하므로 바깥쪽을 돌아요. 35 km에서 안쪽 길 15 km를 빼요.","A loop without retracing uses both roads at every station, so it takes the outer route. Subtract the inner loop’s 15 km from 35 km.","每个车站都连着两条路。不走回头路就必须用上这两条，因此走的是外环。从35千米减去内环15千米。"),[272,398,427,625],
        [[[347,416],[318,440],[304,463],[304,501],[296,545],[280,595],[305,585],[331,582],[347,587],[375,609],[398,613],[412,612],[404,575],[409,544],[409,520],[399,480],[381,451],[365,433],[347,416]]],["35 − 15 = 20"])
    ],practice(tr("세 바깥 정류장을 둘러싼 작은 순환로 세 개의 길이가 8 km, 11 km, 12 km예요. 세 순환로를 합하면 바깥과 안쪽 순환로의 길이를 각각 한 번씩 세게 돼요. 안쪽 순환로가 9 km라면 바깥 순환로는 몇 km인가요?","Three small loops measure 8, 11 and 12 km. Together they count the outer loop once and the inner loop once. The inner loop is 9 km. How long is the outer loop?","三条小环路分别长8、11、12千米。三条相加恰好把外环与内环各算一次。内环长9千米，外环长多少千米？"),22,tr("세 길이의 합에서 안쪽 9 km를 빼면 8＋11＋12−9＝22 km예요.","Subtract the inner distance: 8＋11＋12−9＝22 km.","总长度减去内环：8＋11＋12−9＝22千米。"))),
    lesson(13,"geometry","trace-connections-through-a-missing-tile",tr("빈칸 양쪽의 길을 먼저 따라가기","Trace the fixed paths to the missing tile","先追踪通到空格的两段固定路线"),tr("왼쪽 화살표에서 시작하는 길과 오른쪽 화살표로 나가는 길을 각각 따라가요. 교차점에서는 이어진 선을 따라가요.","Trace from each arrow to the missing tile. At a crossing, follow the same strand.","从两个箭头分别沿线走到空格。经过交叉处时沿原线前进。"),[
      step(tr("빈칸 왼쪽의 두 입구를 이어야 해요","The two openings on the left must connect","空格左边的两个接口必须连通"),
        tr("왼쪽 화살표에서 오면 빈칸 왼쪽 위쪽에 닿아요. 오른쪽 화살표에서 거꾸로 따라오면 빈칸 왼쪽 아래쪽에 닿아요.","The left arrow reaches the upper opening on the left. Tracing back from the right arrow reaches the lower opening on the left.","左箭头通到空格左侧上方的接口。右箭头反向追踪，通到空格左侧下方的接口。"),[203,231,507,469],
        [[[209,264],[244,264],[261,268],[275,278],[286,291],[291,311],[295,325],[305,334],[316,338]],
         [[499,264],[466,264],[448,269],[431,280],[422,295],[417,311],[416,385],[411,398],[401,409],[386,412],[319,412],[307,409],[297,401],[293,392],[292,383],[299,372],[307,366],[316,363]]]),
      step(tr("D를 돌려도 필요한 두 입구가 이어지지 않아요","Turning D cannot connect the required openings","旋转D也接不通所需的两个接口"),
        tr("D에서 들어오는 선을 따라가면 다른 가장자리로 빠져나가거나 막힌 쪽으로 이어져요. 오른쪽의 짧은 고리까지 따라가도 왼쪽 아래의 출구로 이어지는 방향은 없어요.","Trace the strand after trying the orientations of D. It reaches an outside edge or a dead end. Even using the short loop at the right, no orientation leads to the lower-left exit.","逐个检查D的摆放方向，入口的线会通到外边或断头处。即使绕过右侧的小环，也没有一种能通到左下接口。"),[76,681,215,781],
        [rect(78,687,204,776)])
    ],practice(tr("빈칸의 왼쪽 위 입구와 왼쪽 아래 출구를 연결하려고 해요. 조각 1은 두 곳을 곡선으로 연결하고, 조각 2는 각각 위쪽과 아래쪽 가장자리로 이어져요. 맞는 조각의 번호는 무엇인가요?","A route must join the upper-left entry and lower-left exit of a gap. Tile 1 joins them by a curve. Tile 2 sends them separately to the top and bottom edges. Which tile works?","空格左侧的上方入口要接到同侧下方出口。1号用曲线接通两处，2号则让两处分别通往上下边。应选几号？"),1,tr("들어온 길이 출구까지 끊기지 않는 1번을 놓아요.","Tile 1 gives a continuous path from entry to exit.","1号从入口一直通到出口。"))),
    lesson(14,"number","subtract-known-vertices-in-three-hexagons",tr("육각형이 공유하는 꼭짓점의 합 구하기","Find the sums at shared hexagon vertices","求六边形共用顶点上的数字和"),tr("가운데 육각형과 만나는 두 꼭짓점의 수를 각각 더한 값만 알면 돼요.","Find the combined value at the two vertices of each outer hexagon shared with the middle.","分别求左右六边形与中间共用的两个顶点的数字和。"),[
      step(tr("겹치는 두 수의 합은 왼쪽 18, 오른쪽 7이에요","The shared pairs sum to 18 on the left and 7 on the right","左侧共用两数之和为18，右侧为7"),
        tr("왼쪽에서 보이는 네 수의 합은 12이고 오른쪽은 23이에요. 각각 30에서 빼면 빈 두 꼭짓점의 합이 18과 7이에요.","The four visible values sum to 12 on the left and 23 on the right. Subtract each from 30 to find the shared sums, 18 and 7.","左边四个可见数的和是12，右边是23。分别从30减去，得到两组共用顶点的和18与7。"),[147,328,578,515],
        [line(285,355,323,422),line(437,355,399,422)],["30 − (3 + 6 + 1 + 2) = 18","30 − (4 + 6 + 9 + 4) = 7"]),
      step(tr("가운데의 알려진 합 26을 빼요","Subtract the known middle total of 26","从中间的总和减去已知的26"),
        tr("가운데 육각형에서 왼쪽 두 수는 18, 오른쪽 두 수는 7이고 위에 1이 있어요. 물음표는 30−18−7−1＝4예요.","The middle has 18 from the left pair, 7 from the right pair and a 1 at the top. The missing number is 30−18−7−1＝4.","中间六边形左侧一对和为18，右侧一对和为7，上方还有1。问号是30−18−7−1＝4。"),[258,260,461,450],
        [rect(300,266,347,312),line(285,356,323,422),line(437,356,399,422)],["30 − 18 − 7 − 1 = 4"])
    ],practice(tr("육각형 꼭짓점 여섯 수의 합은 32예요. 왼쪽 두 수의 합은 13, 오른쪽 두 수의 합은 10이에요. 위쪽의 두 수 중 하나가 4이면 다른 하나는 무엇인가요?","The six vertices of a hexagon sum to 32. The two on the left sum to 13 and the two on the right to 10. One of the two remaining values is 4. What is the other?","六边形六个顶点上的数之和是32。左边两个数和为13，右边两个数和为10。剩下两个数中有一个是4，另一个是几？"),5,tr("이미 아는 네 수의 합과 4를 빼면 32−13−10−4＝5예요.","Subtract the two pair totals and 4: 32−13−10−4＝5.","减去两组的和及4：32−13−10−4＝5。"))),
    lesson(15,"geometry","use-a-common-height-to-convert-area-to-length",tr("같은 높이로 직사각형의 가로 길이 구하기","Use the common height to turn area into width","用共同的高由面积求宽"),tr("선분 AB를 밑변으로 하는 두 직사각형의 넓이를 합쳐요.","Add the areas of the two rectangles along segment AB.","把沿线段AB的两个长方形的面积相加。"),[
      step(tr("세 직사각형의 높이는 5 cm예요","All three rectangles are 5 cm high","三个长方形的高都是5厘米"),
        tr("왼쪽과 가운데 직사각형의 넓이 합은 30 cm²이고 밑변 AB는 6 cm예요. 넓이를 밑변으로 나누면 높이 5 cm가 나와요.","The left and middle rectangles total 30 cm² and span AB, which is 6 cm. Divide the area by the base to get a height of 5 cm.","左边和中间长方形的面积一共30平方厘米，底边AB长6厘米。面积除以底边得到高5厘米。"),[219,302,440,459],
        [rect(233,333,347,428),line(235,437,345,437)],["(12 + 18) ÷ 6 = 5"]),
      step(tr("CD는 40 cm²인 부분의 밑변이에요","CD is the base of a region of area 40 cm²","CD是面积40平方厘米的部分的底边"),
        tr("CD는 가운데와 오른쪽 직사각형을 합친 가로예요. 넓이 18＋22＝40 cm²를 높이 5 cm로 나누면 CD는 8 cm예요.","CD spans the middle and right rectangles. Their area is 18＋22＝40 cm², so their combined width is 40÷5＝8 cm.","CD跨过中间与右边的长方形。合计面积为40平方厘米，除以高5厘米，得到CD长8厘米。"),[218,300,443,460],
        [rect(277,333,429,428),line(279,323,428,323)],["(18 + 22) ÷ 5 = 8"])
    ],practice(tr("높이가 같은 직사각형 세 개의 넓이가 왼쪽부터 10, 15, 25 cm²예요. 왼쪽 두 개의 가로 길이 합이 5 cm일 때 오른쪽 두 개의 가로 길이 합은 몇 cm인가요?","Three rectangles have the same height and areas of 10, 15 and 25 square centimetres, from left to right. The left two are 5 cm wide together. How wide are the right two together?","三个等高长方形从左到右面积为10、15、25平方厘米。左边两个合宽5厘米，右边两个合宽多少厘米？"),8,tr("높이는 (10＋15)÷5＝5 cm이고, 오른쪽 두 개의 가로 합은 (15＋25)÷5＝8 cm예요.","The height is (10＋15)÷5＝5 cm. The combined right width is (15＋25)÷5＝8 cm.","高为(10＋15)÷5＝5厘米，右边两个合宽(15＋25)÷5＝8厘米。"))),
    lesson(16,"geometry","count-shared-balls-across-pyramid-faces",tr("겹쳐 보이는 모서리의 공을 한 번만 세기","Count balls shared between faces only once","棱上重复出现的小球只数一次"),tr("세 그림에 나온 꼭대기의 A는 같은 공이에요. 각 면에 함께 보이는 모서리를 먼저 찾아요.","The three apex letters A show one ball. Match the edges visible in two views.","三幅图顶端的A是同一个球。先找出两幅图共有的棱。"),[
      step(tr("같은 모서리의 공을 묶어요","Match the balls on shared edges","找出共用棱上相同的小球"),
        tr("꼭대기 A는 한 개예요. 바로 아래층의 B, C, E도 각각 두 면에 걸쳐 보이는 공 한 개씩이에요.","There is one A at the apex. In the next layer B, C and E are three balls, each seen on two faces.","顶端只有一个A。下一层的B、C、E各是一个球，每个都在两幅侧面图中出现。"),[162,322,549,447],
        [line(228,351,355,351),line(355,351,483,351),rect(187,365,265,404),rect(315,365,395,404),rect(440,365,523,404)],["A","B, C, E"]),
      step(tr("A가 하나만 보여 빈칸은 A예요","Only A lacks a second ball, so the gap is A","只有A少一个，所以问号是A"),
        tr("맨 아래층의 꼭짓점은 D, D, E예요. 각 변의 가운데에 물음표, B, C가 하나씩 있어요. 이미 B·C·D·E는 두 개씩이므로 남은 한 공은 A예요.","The bottom corners are D, D and E. The edge middles show ?, B and C. B, C, D and E already occur twice, leaving A for the missing ball.","底层三个角是D、D、E，三边中点是问号、B、C。B、C、D、E各已出现两次，所以缺的是A。"),[162,324,551,451],
        [rect(207,398,250,443),line(316,423,395,423),line(441,425,523,425)],["A: 1","B, C, D, E: 2"])
    ],practice(tr("삼각뿔의 꼭대기 공 하나가 세 옆면에 모두 보여요. 꼭대기 그림 세 개를 각각 다른 공으로 세면 실제보다 몇 개 더 세게 되나요?","The apex ball of a triangular pyramid appears in three side views. If each view of it is counted as a different ball, by how many is the apex count too high?","三角锥顶端的小球在三个侧面图里都出现。若把三幅图中的顶端球当成不同的球，会多算几个？"),2,tr("꼭대기 공은 한 개이므로 세 번 세면 3−1＝2개를 더 센 거예요.","There is one apex ball. Counting three gives an excess of 3−1＝2.","顶端实际只有一个球，数成三个就多算了3−1＝2个。"))),
    lesson(17,"counting","interleave-piles-from-bottom-to-top",tr("두 더미를 아래에서부터 번갈아 쌓기","Build two alternating piles from the bottom up","从底部开始交替叠两摞棋子"),tr("흰색과 회색을 번갈아 놓아요. 일곱 번째 차례가 끝나면 흰색은 네 개, 회색은 세 개를 놓은 상태예요.","Alternate white and grey. After seven turns, four whites and three greys have been placed.","白、灰交替。第七步结束时，已放四白三灰。"),[
      step(tr("E의 맨 위 흰색 두 개를 놓으려면 회색 네 개가 먼저 필요해요","The two white tops in E require all four greys beneath them","E的两个白色顶子下方共需要四枚灰子"),
        tr("E에는 왼쪽의 맨 위 흰 조각 아래에 회색 하나가 있고, 오른쪽의 맨 위 흰 조각 아래에는 회색 세 개가 있어요. 각 더미는 아래부터 쌓아요.","E’s left top white has one grey below it and its right top white has three. Each pile must be built from its bottom upward.","E左摞顶部的白子下面有一枚灰子，右摞顶部的白子下面有三枚。每摞都得从下往上叠。"),[279,632,435,716],
        [rect(325,652,373,674),rect(376,657,427,706)],["1 + 3 = 4"]),
      step(tr("일곱 번째는 흰색인데 회색은 세 개만 놓였어요","On turn seven white must play, with only three greys placed","第七步要放白子，但只放了三枚灰子"),
        tr("네 번째 흰 조각을 일곱 번째에 놓아야 해요. 그때 회색은 세 개뿐이라 E의 두 맨 위 흰 조각을 모두 놓을 수 없어요.","The fourth white must go on turn seven. Only three greys have been placed by then, so the two white tops cannot both be present.","第四枚白子必须在第七步放下。那时只有三枚灰子，两摞就不可能都以白子封顶。"),[278,632,435,716],
        [rect(324,640,375,660),rect(376,640,427,660)],["7: W, G, W, G, W, G, W","3 < 4"])
    ],practice(tr("흰 조각 세 개, 회색 조각 세 개를 흰색부터 번갈아 놓아요. 왼쪽 더미는 아래부터 흰색·회색·흰색, 오른쪽은 회색·회색·흰색이에요. 이 배치를 만들 수 있으면 1, 불가능하면 0을 쓰세요.","Alternate three white and three grey tiles, starting with white. Left pile from bottom to top: white, grey, white. Right: grey, grey, white. Enter 1 if possible or 0 if impossible.","白子、灰子各三枚，先放白子，之后交替。左摞从下往上是白、灰、白，右摞是灰、灰、白。能做到填1，不能填0。"),0,tr("두 더미의 위쪽 흰 조각을 모두 놓으려면 회색 세 개가 아래에 있어야 해요. 세 번째 흰색 차례에는 회색을 두 개만 놓았으므로 불가능해요.","Both top whites require all three greys below them. By the third white turn only two greys have been placed, so it is impossible.","两摞顶部的白子都放下前，需要三枚灰子已在下方。第三次放白子时只有两枚灰子，所以不可能。"))),
    lesson(18,"number","compare-wheel-steps-around-a-ten-digit-cycle",tr("숫자판을 같은 방향으로 돌린 칸 수 비교하기","Compare equal shifts around a ten-digit dial","比较数字转盘同向转过的格数"),tr("9 다음에 0으로 돌아와요. 모든 자리에서 같은 방향으로 몇 칸 돌려야 하는지 확인해요.","After 9 comes 0. Count the forward steps on each wheel.","过了9就回到0。逐位数一数朝同一方向转了几格。"),[
      step(tr("각 자리에 같은 칸 수를 더해요","Each position must advance by the same number","每一位必须前进相同的格数"),
        tr("B의 3015는 각 숫자를 3칸 앞으로 돌리면 6348이 돼요. 9를 지나면 0으로 돌아오는 방식으로 다른 보기도 확인해요.","B works: three forward steps on every wheel take 3015 to 6348. When a wheel passes 9 it returns to 0.","B可行：3015的每一位都向前转三格，得到6348。数字超过9就从0继续数。"),[281,302,450,413],
        [rect(302,342,386,374)],["3 → 6","0 → 3","1 → 4","5 → 8"]),
      step(tr("C는 첫 자리와 둘째 자리의 이동 칸 수가 달라요","C needs different shifts on its first two wheels","C的前两位需要转动不同的格数"),
        tr("4를 6으로 돌리려면 앞으로 2칸이에요. 9를 3으로 돌리려면 9→0→1→2→3으로 4칸이 필요해요. 같은 칸 수를 돌렸다는 조건에 어긋나요.","From 4 to 6 takes two forward steps. From 9 to 3 takes four: 9→0→1→2→3. This cannot be one common shift.","4到6需前进两格。9到3要经过0、1、2，共前进四格。两者转动格数不同。"),[470,598,651,696],
        [rect(511,631,561,660)],["4 → 6: 2","9 → 3: 4"])
    ],practice(tr("숫자판의 279를 각 자리에서 같은 방향으로 앞으로 4칸씩 돌렸어요. 보이는 세 자리 수는 무엇인가요?","Advance each wheel of 279 by four places. What three-digit number appears?","把279的每一位向前转四格。显示哪个三位数？"),613,tr("2는 6, 7은 1, 9는 3이 돼요. 따라서 613이에요.","The wheels move from 2 to 6, 7 to 1 and 9 to 3, giving 613.","2变成6，7变成1，9变成3，所以是613。"))),
    lesson(19,"number","compare-two-ways-of-completing-a-total",tr("두 사람의 과일 수에서 같은 양 빼기","Subtract the shared amount from two totals","从两个相同总数中减去共有的数量"),tr("와엘이 가져간 과일 20개와 원래 사과 20개에는 모두 와엘의 사과가 들어 있어요.","Wael’s 20 fruits and the 20 apples originally in the box both include Wael’s apples.","瓦埃勒拿到的20个水果与最初的20个苹果，都包括瓦埃勒拿到的苹果。"),[
      step(tr("20개인 두 가지 묶음을 만들어요","Write the two groups of 20","写出两组各为20个的数量"),
        tr("와엘의 사과와 배를 합하면 20개예요. 와엘의 사과와 바셀의 사과를 합해도 원래 사과 전부인 20개예요.","Wael’s apples with his pears total 20. Wael’s apples with Bassel’s apples also total 20, the original apple count.","瓦埃勒的苹果加梨是20个。瓦埃勒的苹果加巴塞尔的苹果，也是原有的20个。"),[69,445,644,536],
        [line(88,474,619,474),line(89,501,610,501)],["20","20"]),
      step(tr("두 묶음에서 와엘의 사과를 빼요","Remove Wael’s apples from both groups","两组都减去瓦埃勒的苹果"),
        tr("두 묶음이 모두 20개이고, 양쪽에서 같은 와엘의 사과를 빼요. 남는 와엘의 배와 바셀의 사과 수가 같아요.","Remove the same apples of Wael’s from both totals. The remaining counts, Wael’s pears and Bassel’s apples, are equal.","两边都减去同样多的瓦埃勒的苹果，剩下的瓦埃勒的梨与巴塞尔的苹果一样多。"),[72,729,623,792],
        [rect(77,743,312,789)])
    ],practice(tr("사과 15개와 배 15개 중 민지가 과일 15개를 골라요. 그중 배가 9개라면, 나머지를 모두 받은 준호에게 사과는 몇 개 있나요?","Minji takes 15 of the fruits from a box of 15 apples and 15 pears. Nine are pears. Junho gets the rest. How many apples does Junho get?","盒里有15个苹果和15个梨。敏智从中拿了15个水果，其中9个是梨。俊浩拿走余下的水果，他有几个苹果？"),9,tr("민지의 사과는 15−9＝6개예요. 남은 사과는 15−6＝9개예요.","Minji takes 15−9＝6 apples, leaving 15−6＝9.","敏智拿了15−9＝6个苹果，还剩15−6＝9个。"))),
    lesson(20,"number","locate-a-meeting-point-using-a-speed-ratio",tr("속력의 비로 두 열차가 만나는 곳 찾기","Use the speed ratio to locate the meeting point","用速度比确定两列车相遇的位置"),tr("같은 거리를 가는 데 180분과 60분이 걸리면 어느 기차의 속력이 몇 배인가요?","One train takes 180 minutes and one takes 60 for the same distance. Which is faster, and by what factor?","行完全程分别需180分钟和60分钟。哪列车快，速度是另一列的几倍？"),[
      step(tr("Y에서 출발한 기차의 속력은 세 배예요","The train from Y is three times as fast","从Y出发的列车速度是另一列的三倍"),
        tr("같은 거리에서 걸린 시간이 180분과 60분이에요. 같은 시간 동안 Y에서 출발한 기차가 X 출발 기차의 세 배를 가요.","The same route takes 180 minutes from X and 60 from Y. In equal times, the train from Y travels three times as far.","全程从X出发需180分钟，从Y需60分钟。相同时间里，Y车走过的路程是X车的三倍。"),[201,187,561,235],
        [line(224,211,299,211),line(528,216,301,216)],["180 ÷ 60 = 3","1 : 3"]),
      step(tr("X에서 전체의 4분의 1 지점에서 만나요","They meet a quarter of the way from X","在距X全程四分之一处相遇"),
        tr("두 기차가 합쳐 네 몫을 가는 동안 X에서 출발한 기차는 한 몫을 가요. 여섯 구간의 4분의 1은 한 구간 반이므로 두 번째 구간에 복선을 놓아요.","One share of the four is travelled from X. A quarter of six sections is one and a half sections, so the passing track belongs in the second section.","合计四份路程，X车走一份。六段的四分之一是一段半，所以在第二段设双轨。"),[70,690,462,741],
        [rect(178,705,239,737)],["6 × 1/4 = 1.5"])
    ],practice(tr("서로 마주 오며 달리는 두 자전거가 24 km 떨어진 곳에서 함께 출발해요. 속력이 1:2이면 느린 자전거는 만날 때까지 몇 km를 가나요?","Two cyclists start 24 km apart and ride directly towards each other. Their speed ratio is 1:2. How many kilometres does the slower cyclist travel before they meet?","两名骑车人相距24千米，同时相向出发，速度比为1:2。相遇时较慢的人走了多少千米？"),8,tr("두 거리의 비도 1:2예요. 24 km를 세 몫으로 나누면 느린 쪽이 8 km를 가요.","The distances are also in a 1:2 ratio. One of the three equal shares of 24 km is 8 km.","路程比也是1:2。24千米分三份，较慢的人走一份，也就是8千米。"))),
    lesson(21,"counting","lock-in-neighbours-on-a-round-table",tr("원탁에서 양옆 자리가 정해지는 사람부터 놓기","Start with the person whose neighbours are forced","从邻座确定的人开始安排圆桌座位"),tr("바드르와 이웃할 수 없는 사람을 제외하고 남은 두 사람을 찾아요.","Eliminate the people who cannot sit next to Badr.","排除不能坐在巴德尔两旁的人。"),[
      step(tr("바드르의 양옆은 할리드와 하심이에요","Khalid and Hashim sit next to Badr","哈立德和哈希姆坐在巴德尔两旁"),
        tr("바드르는 아흐메드와도 데이비드와도 이웃할 수 없어요. 바드르의 양옆은 남은 두 사람인 할리드와 하심이에요.","Ahmed and David cannot sit next to Badr. That leaves Khalid and Hashim in his two neighbouring seats.","艾哈迈德和戴维都不能挨着巴德尔。只剩哈立德和哈希姆能坐他两旁。"),[77,365,625,435],
        [line(89,399,288,399),line(424,399,610,399),line(88,425,207,425)],["K — B — H"]),
      step(tr("하심 옆에 데이비드를 놓고 마지막 자리를 채워요","Place David by Hashim, then fill the last seat","让戴维坐在哈希姆旁，再填最后一位"),
        tr("하심의 다른 옆에는 데이비드가 와요. 남은 자리에 아흐메드가 앉으면 할리드의 양옆에 아흐메드와 바드르가 있어요.","David takes Hashim’s other neighbouring seat. Ahmed takes the last seat, between David and Khalid. Khalid sits next to Ahmed and Badr.","戴维坐在哈希姆的另一侧。最后一个位置在戴维与哈立德之间，由艾哈迈德坐。哈立德的邻座是艾哈迈德和巴德尔。"),[70,683,638,766],
        [[[175,716],[230,696],[284,716],[267,749],[194,749],[175,716]],line(161,718,178,709),line(178,726,198,749)],
        [],[[161,720,"K"],[230,692,"B"],[297,720,"H"],[268,754,"D"],[192,754,"A"]])
    ],practice(tr("1번부터 5번까지 원탁에 둘러앉아요. 2번은 1번, 4번과 이웃하지 않고 4번은 5번과 이웃해요. 3번의 양옆에 앉은 사람의 번호를 더하면 얼마인가요?","People numbered 1 to 5 sit around a table. Person 2 is beside neither 1 nor 4. Person 4 is beside 5. What is the sum of the numbers beside person 3?","编号1至5的人围桌坐。2号既不挨1号，也不挨4号。4号挨5号。3号两旁的编号之和是几？"),3,tr("2번의 이웃은 3번과 5번이에요. 원을 따라 3, 2, 5, 4, 1의 순서가 되어 3번 양옆은 1번과 2번이에요.","Person 2 sits by 3 and 5. The circular order is 3,2,5,4,1, so person 3 has neighbours 1 and 2.","2号旁是3号和5号。绕桌次序为3、2、5、4、1，所以3号两旁是1号和2号。"))),
    lesson(22,"number","find-the-limiting-ingredient-by-unit-amount",tr("한 개분의 재료를 비교해 가장 먼저 부족해지는 재료 찾기","Compare ingredients per pancake to find the limit","按每张薄饼的用量找出最先用完的材料"),tr("100개분의 각 재료를 한 개분으로 바꾸고, 가지고 있는 양으로 몇 개를 만들 수 있는지 비교해요.","Convert each amount for 100 to an amount per pancake, then compare how many each supply allows.","把100张薄饼的用量换算成一张的，再比较手头每种材料能做几张。"),[
      step(tr("밀가루 5 kg은 한 개에 50 g씩이에요","Five kilograms of flour gives 50 grams per pancake","5千克面粉做100张，每张50克"),
        tr("5 kg은 5000 g이에요. 100으로 나누면 50 g씩이므로 밀가루 400 g으로는 8개까지 만들 수 있어요.","Five kilograms is 5000 grams. At 50 grams per pancake, 400 grams makes at most eight.","5千克是5000克。每张用50克，400克最多做8张。"),[237,628,467,739],
        [rect(257,699,332,725)],["5000 ÷ 100 = 50","400 ÷ 50 = 8"]),
      step(tr("다른 재료도 8개분 이상인지 검산해요","Check that the other supplies will make eight","核对其他材料够不够做8张"),
        tr("8개분은 달걀 2개, 우유 320 mL, 버터 80 g이에요. 모두 충분하므로 최대 8개예요.","Eight require 2 eggs, 320 mL of milk and 80 g of butter. All three supplies are sufficient, so eight is possible.","8张需要2个蛋、320毫升牛奶和80克黄油。这三样都够用，所以最多做8张。"),[231,632,466,738],
        [rect(258,673,321,696),rect(350,674,401,697),rect(350,698,429,727)],["8 × 25/100 = 2","8 × 40 = 320","8 × 10 = 80"])
    ],practice(tr("쿠키 20개에 밀가루 300 g과 버터 120 g이 들어가요. 밀가루 150 g과 버터 48 g으로 쿠키를 최대 몇 개 만들 수 있나요?","Twenty biscuits require 300 g flour and 120 g butter. How many can you make with 150 g flour and 48 g butter?","做20块饼干需要300克面粉和120克黄油。现有150克面粉、48克黄油，最多能做几块？"),8,tr("한 개에 밀가루 15 g, 버터 6 g이 필요해요. 밀가루는 10개분, 버터는 8개분이라 최대 8개예요.","Each takes 15 g flour and 6 g butter. Flour allows ten, butter only eight, so eight is the maximum.","每块用15克面粉和6克黄油。面粉够10块，黄油只够8块，最多做8块。"))),
    lesson(23,"geometry","track-gear-teeth-and-reverse-at-each-mesh",tr("맞물릴 때마다 회전 방향을 바꿔 톱니 따라가기","Track the marked teeth through each gear mesh","通过每次啮合追踪黑色齿"),tr("작은 톱니바퀴는 보라색과, 보라색은 파란색과 맞물려요. 선이 닿는 곳마다 회전 방향을 확인해요.","The small gear meshes with purple, which meshes with blue. Check the direction at each contact.","小齿轮与紫齿轮啮合，紫齿轮再与蓝齿轮啮合。逐处判断转向。"),[
      step(tr("작은 바퀴가 한 바퀴 돌면 10개씩 옮겨요","One small turn advances the others by ten teeth","小齿轮转一圈，其他齿轮各转过十齿"),
        tr("작은 바퀴에 톱니가 10개라 검은 톱니가 처음 자리로 돌아와요. 맞물린 보라색은 반시계 방향, 이어서 파란색은 시계 방향으로 각각 10개씩 돌아요.","The small gear has ten teeth, so its black tooth returns to its start. Purple moves ten teeth anticlockwise, and blue moves ten teeth clockwise.","小齿轮有十齿，黑齿转一周回到原位。紫齿轮逆时针过十齿，蓝齿轮顺时针过十齿。"),[243,244,470,450],
        [rect(298,336,319,357),line(327,353,315,367),line(382,345,391,331)],["10"],[[319,393,"↺"],[425,306,"↻"]]),
      step(tr("큰 바퀴 두 개는 남은 세 톱니를 반대로 세어도 돼요","On each large gear, count three teeth the other way","大齿轮可反向数三齿定位"),
        tr("두 큰 바퀴의 톱니는 각각 13개예요. 10칸 회전은 반대 방향 3칸과 같아요. 보라색의 검은 톱니는 오른쪽 위, 파란색은 왼쪽 아래로 가요.","Each large gear has 13 teeth. Ten steps one way equal three the other way. Purple’s black tooth moves to the upper right and blue’s to the lower left.","两个大轮各有13齿。同向十齿等于反向三齿。紫轮黑齿到右上方，蓝轮黑齿到左下方。"),[75,588,260,722],
        [rect(145,644,163,663),rect(196,648,219,668)],["13 − 10 = 3"])
    ],practice(tr("톱니가 6개인 바퀴가 10개인 바퀴와 맞물려 시계 방향으로 한 바퀴 돌아요. 큰 바퀴의 검은 톱니 위치를 찾으려면 처음 자리에서 시계 방향으로 몇 칸 세면 되나요?","A six-tooth gear makes one clockwise turn against a ten-tooth gear. How many steps clockwise from its starting spot reach the large gear’s new marked position?","六齿轮顺时针转一周，带动与它啮合的十齿轮。从大轮黑齿原位顺时针数几格，可到达新位置？"),4,tr("큰 바퀴는 반시계 방향으로 6칸 돌아요. 시계 방향 10−6＝4칸과 같은 위치예요.","The large gear moves six teeth anticlockwise. That lands at the same spot as 10−6＝4 steps clockwise.","大轮逆时针过六齿，位置等同于顺时针过10−6＝4齿。"))),
    lesson(24,"algebra","substitute-an-equal-pair-in-weight-comparisons",tr("무게가 같은 두 묶음으로 바꿔 과일 비교하기","Substitute equal pairs to compare fruit weights","用等重的组合替换，比较水果重量"),tr("사과와 오렌지의 무게 합은 배와 복숭아의 합과 같아요. 이 등식을 다른 두 비교에 써요.","Apple plus orange has the same weight as pear plus peach. Use the equality in the other comparisons.","苹果加橙子与梨加桃子同重。把这个等式用在另外两组比较中。"),[
      step(tr("오렌지보다 배가 가벼워요","The pear is lighter than the orange","梨比橙子轻"),
        tr("왼쪽에 배＋복숭아, 오른쪽에 사과＋오렌지를 더해요. 양쪽에서 사과와 복숭아를 빼면 배 두 개가 오렌지 두 개보다 가벼워요.","Add pear plus peach to the lighter side and apple plus orange to the heavier side. Cancel the apple and peach from both. This leaves two pears lighter than two oranges.","较轻的一边加梨和桃，较重的一边加苹果和橙。两边各去掉苹果和桃，就得到两个梨比两个橙轻。"),[105,260,610,413],
        [rect(256,267,354,402),rect(363,275,489,402)],["A + O = P + H","A + P < O + H","2P < 2O"],
        [[175,292,"H"],[311,270,"P"],[433,279,"O"],[551,271,"A"]]),
      step(tr("사과도 배보다 무거워요","The apple is also heavier than the pear","苹果也比梨重"),
        tr("배＋오렌지 ＜ 사과＋복숭아에서도 같은 무게를 더해요. 오렌지와 복숭아를 양쪽에서 빼면 배 두 개가 사과 두 개보다 가벼워요.","Apply the same additions to pear plus orange < apple plus peach. Cancel orange and peach from both sides. Two pears weigh less than two apples.","对梨加橙小于苹果加桃也作同样替换。两边各去橙、桃，得到两个梨比两个苹果轻。"),[111,262,613,414],
        [rect(254,267,352,401),rect(490,267,607,404)],["P + O < A + H","2P < 2A"]),
      step(tr("복숭아가 가장 무거워요","The peach is the heaviest","桃子最重"),
        tr("사과＋오렌지의 합은 배＋복숭아와 같아요. 배가 오렌지보다 가벼워 복숭아는 사과보다 무겁고, 배가 사과보다 가벼워 복숭아는 오렌지보다도 무거워요.","Pear plus peach equals apple plus orange. Since pear is lighter than orange, peach is heavier than apple. Since pear is lighter than apple, peach is also heavier than orange.","梨加桃等于苹果加橙。梨比橙轻，所以桃比苹果重；梨比苹果轻，所以桃也比橙重。"),[106,261,616,415],
        [rect(110,272,230,403)],["H = A + (O − P)","H = O + (A − P)"])
    ],practice(tr("귤과 사과의 무게 합은 배와 복숭아의 합과 같아요. 귤은 90 g, 사과는 120 g, 배는 80 g이에요. 복숭아는 몇 g인가요?","The tangerine plus apple weighs the same as the pear plus peach. The first three weigh 90 g, 120 g and 80 g, respectively. How many grams does the peach weigh?","橘子和苹果的总重等于梨和桃的总重。橘子90克、苹果120克、梨80克。桃重多少克？"),130,tr("같은 합 90＋120에서 배 80을 빼면 130 g이에요.","Subtract the pear from the common total: 90＋120−80＝130 g.","从相同的总重减去梨：90＋120−80＝130克。"))),
    lesson(25,"geometry","complete-four-axis-symmetry-by-reflecting-each-square",tr("네 대칭축을 따라 같은 칸 모두 찾기","Complete the reflections across all four axes","按四条对称轴补齐所有对应方格"),tr("한 초록 칸을 먼저 가로선과 세로선에 비추고, 대각선에도 비춰요. 겹치는 위치인지 확인해요.","Reflect one green cell across the horizontal and vertical axes, then across a diagonal. Check whether the reflected positions overlap.","先把一个绿格沿横轴和竖轴反射，再沿对角线反射。检查所得位置是否重合。"),[
      step(tr("맨 위 왼쪽 초록 칸과 짝을 이루는 위치는 여덟 곳이에요","The leftmost top green cell has eight matching positions","最上排左边的绿格对应八个不同位置"),
        tr("가로선과 세로선에 비추면 네 자리가 생겨요. 대각선에 비추면 다른 네 자리가 나와요. 어느 자리도 겹치지 않으므로 원래 칸을 포함해 여덟 칸이에요.","Horizontal and vertical reflections give four positions. Reflect those across a diagonal to get four more. None overlap, so the group contains eight cells including the seed.","横、竖反射得到四个位置，再沿对角线反射得到另外四个。位置互不重合，连原格共八格。"),[192,280,490,568],
        symmetryMarks([[0,1],[0,4],[5,1],[5,4],[1,0],[1,5],[4,0],[4,5]]),["4 + 4 = 8"]),
      step(tr("세 초록 칸은 서로 다른 여덟 칸 묶음을 만들어요","The three seeds generate distinct groups of eight","三个绿格各生成互不重叠的八格组"),
        tr("가운데에서 가로·세로로 떨어진 두 거리를 비교해요. 세 칸은 거리의 작은 값과 큰 값이 각각 달라요. 서로 다른 세 묶음 24칸에서 이미 칠한 3칸을 빼면 21칸이에요.","Compare the two distances from the centre, in either order. The three seeds have different distance pairs. Their groups total 24 cells; subtract the three already green to get 21.","比较到中心的横、竖距离，不计顺序。三个绿格的距离对都不同，得到三组共24格。减去原有3格，还要涂21格。"),[192,280,490,568],
        symmetryMarks([[0,2],[0,3],[5,2],[5,3],[2,0],[3,0],[2,5],[3,5],[1,2],[1,3],[4,2],[4,3],[2,1],[3,1],[2,4],[3,4]]),["3 × 8 − 3 = 21"])
    ],practice(tr("6×6 격자에서 위에서 첫째 줄, 왼쪽에서 첫째 칸만 칠했어요. 가운데 가로선·세로선과 두 대각선이 모두 대칭축이 되려면 몇 칸을 더 칠해야 하나요?","Only the top-left cell of a 6×6 grid is shaded. How many more cells must be shaded to make its centre horizontal, centre vertical and both diagonals axes of symmetry?","6×6方格中只有左上角涂色。要使中间横线、竖线和两条对角线都是对称轴，至少还要涂几格？"),3,tr("모서리 칸은 네 모서리끼리만 서로 옮겨져요. 이미 한 곳을 칠했으므로 다른 세 곳만 칠하면 돼요.","The corner cell reflects only to the four corners. One is already shaded, leaving three.","角格反射后只会落在四角。已涂一角，再涂其余三角即可。"))),
    lesson(26,"counting","use-repeated-claims-to-identify-the-true-pair",tr("두 번 나온 주장으로 참인 수 찾기","Find the true counts from a repeated claim","由重复的说法确定真实数量"),tr("두 번째와 세 번째 사람이 똑같이 말한 수와 서로 다르게 말한 수를 확인해요.","Compare the shared and differing claims from speakers two and three.","比较第二人与第三人的相同说法和不同说法。"),[
      step(tr("금화가 7개가 아니면 다이아몬드 주장이 모순돼요","If seven coins is false, the diamond claims conflict","若金币并非7枚，两人的钻石说法就矛盾"),
        tr("둘째와 셋째는 모두 금화가 7개라고 했어요. 틀렸다면 두 사람의 다이아몬드 수가 모두 맞아야 해요. 하지만 한 사람은 4개, 다른 사람은 7개라고 했어요.","Both the second and third claim seven coins. If that claim is false, their diamond counts must both be true. But one says four and the other says seven.","第二人与第三人都说金币有7枚。若这句是假话，两人的钻石数都须是真的，但两人分别说4颗和7颗。"),[267,593,585,750],
        [rect(365,651,439,712),line(484,668,567,658),line(488,701,569,690)],["4 ≠ 7"]),
      step(tr("금화는 7개, 다이아몬드는 6개예요","There are seven coins and six diamonds","有7枚金币和6颗钻石"),
        tr("금화는 7개예요. 첫째 사람의 금화 8개는 틀렸으므로 다이아몬드 6개는 맞아요. 두 수를 더하면 13이에요.","There are seven coins. The first speaker is wrong about eight coins, so the claim of six diamonds is true. The total is 13.","金币有7枚。第一人所说的8枚金币错了，所以6颗钻石是真的。总数为13。"),[266,592,585,752],
        [rect(372,623,412,653),rect(471,614,565,641)],["7 + 6 = 13"])
    ],practice(tr("세 사람이 동전과 구슬 수를 각각 (9, 4), (6, 3), (6, 5)라고 했어요. 모두 두 수 중 하나만 맞혔다면 동전과 구슬은 모두 몇 개인가요?","Three people guess the coin and bead counts as (9, 4), (6, 3) and (6, 5). Each gets exactly one count right. How many coins and beads are there in all?","三人对硬币和珠子的数量分别猜(9,4)、(6,3)、(6,5)。每人恰好猜对一个数。硬币与珠子共有多少？"),10,tr("동전이 6개가 아니면 구슬이 동시에 3개와 5개여야 해요. 동전은 6개, 첫째가 맞힌 구슬은 4개라서 모두 10개예요.","Unless the coin count is six, the beads would have to be both three and five. With six coins, the first guess gives four beads, for a total of ten.","硬币若不是6枚，珠子就得既是3颗又是5颗。硬币是6枚，第一人猜对珠子有4颗，共10个。"))),
    lesson(27,"algebra","use-half-a-shelf-to-compare-bottle-sizes",tr("선반 한 줄을 반으로 나눠 병의 용량 구하기","Halve one shelf to compare the bottle volumes","把一层的总量分半，比较瓶子的容量"),tr("맨 아래 선반에는 작은 병 6개와 중간 병 4개가 있어요. 절반씩 두 묶음으로 나눠요.","The bottom shelf has six small and four medium bottles. Split these into two equal groups.","最下面有6个小瓶和4个中瓶。把它们分成相同的两组。"),[
      step(tr("아래 선반의 반을 빼면 큰 병 두 개가 남아요","Removing half the bottom shelf leaves two large bottles","减去底层的一半用量，剩两个大瓶"),
        tr("작은 병 3개와 중간 병 2개는 32 dL예요. 가운데 선반에서 그 묶음을 빼면 큰 병 두 개가 32 dL이므로 큰 병 하나는 16 dL예요.","Three small bottles with two medium bottles hold 32 dL. Remove that group from the middle shelf. Its two large bottles hold 32 dL, so each holds 16 dL.","3小瓶加2中瓶是32分升。从中层减去这一组，两个大瓶共32分升，每个大瓶16分升。"),[202,333,504,527],
        [rect(216,362,303,422),rect(416,346,488,423),rect(313,334,408,422),rect(215,454,287,514),rect(358,434,424,514)],["64 ÷ 2 = 32","(64 − 32) ÷ 2 = 16"]),
      step(tr("위 선반에서 작은 병 한 개의 용량을 구해요","Use the top shelf to find the small bottle","用上层求小瓶容量"),
        tr("큰 병 세 개는 48 dL이에요. 64 dL에서 이를 빼면 작은 병 네 개가 16 dL이므로 작은 병 하나는 4 dL예요.","Three large bottles hold 48 dL. Subtract from 64 to find that the four small bottles hold 16 dL, or 4 dL each.","三个大瓶共48分升。从64减去48，四个小瓶共16分升，每个4分升。"),[204,242,506,340],
        [rect(217,247,354,334),rect(365,275,481,334)],["3 × 16 = 48","(64 − 48) ÷ 4 = 4"]),
      step(tr("중간 병 두 개에 남는 양은 20 dL이에요","The two medium bottles share the remaining 20 dL","余下20分升由两个中瓶平分"),
        tr("32 dL인 묶음에서 작은 병 3개의 12 dL을 빼요. 나머지 20 dL을 두 병에 똑같이 나누면 중간 병 하나는 10 dL예요.","The three small bottles account for 12 of the 32 dL. Share the remaining 20 dL equally: each medium bottle holds 10 dL.","从32分升中减去三个小瓶的12分升。余下20分升由两个中瓶平分，各10分升。"),[206,335,506,432],
        [rect(215,363,301,423),rect(414,346,490,423)],["3 × 4 = 12","(32 − 12) ÷ 2 = 10"])
    ],practice(tr("작은 병 6개와 중간 병 4개에 48 dL가 들어 있어요. 작은 병 하나가 2 dL라면 중간 병 하나는 몇 dL인가요?","Six small bottles and four medium bottles hold 48 dL altogether. Each small bottle holds 2 dL. How many decilitres does one medium bottle hold?","6个小瓶和4个中瓶共装48分升。小瓶每个2分升，中瓶每个多少分升？"),9,tr("작은 병의 12 dL를 빼면 36 dL예요. 중간 병 네 개에 나누면 9 dL예요.","Subtract the small bottles’ 12 dL to leave 36 dL. Divide among the four medium bottles to get 9 dL each.","减去小瓶的12分升，剩36分升。四个中瓶平分，每个9分升。"))),
    lesson(28,"geometry","count-face-diagonals-and-deduplicate-corners",tr("각 면의 대각선 칸을 세고 꼭짓점 중복 빼기","Count diagonal cells on each face and remove duplicates","数各面的对角线方格，再扣除重复的角块"),tr("한 면을 7×7 격자로 그려요. 두 대각선이 공유하는 칸은 몇 개인가요?","Draw a 7×7 grid for one face. How many cells do its two diagonals share?","把一个面画成7×7方格。两条对角线共有几个方格？"),[
      step(tr("한 면에서 대각선이 지나는 칸은 13개예요","The two diagonals cross 13 cells on each face","每个面的两条对角线经过13格"),
        tr("대각선 하나가 칸 일곱 개를 지나고 두 대각선이 가운데 칸 하나를 함께 지나요. 두 번 센 가운데를 한 번 빼면 13개예요.","Each diagonal crosses seven cells. Both cross the centre cell, so count it once: seven plus seven minus one.","每条对角线经过七格，两条线都经过中心格。中心只算一次，得到7＋7−1＝13。"),[119,518,590,741],
        [line(268,534,436,702),line(436,534,268,702),...faceGrid,rect(340,606,364,630)],["7 + 7 − 1 = 13"]),
      step(tr("꼭짓점 여덟 곳에서 두 번씩 빼요","Remove two extra counts at each of eight corners","八个顶角各少算两次重复"),
        tr("면 여섯 개의 13칸을 합하면 78개예요. 꼭짓점의 작은 정육면체만 여러 면에서 세게 돼요. 꼭짓점마다 세 면에 보여 두 번씩 더 셌으므로 16개를 빼요.","Six faces give 78 counts. Only corner cubes are shared by the diagonal sets. Each belongs to three faces and is counted twice too often. Subtract 16.","六个面共计78次。只有角块在不同面的对角线上重复。每个角块被算三次，所以八角各扣两次，共扣16。"),[190,515,536,766],
        [[[259,610],[368,610],[368,720],[259,720],[259,610],[324,552],[433,552],[368,610]],
         [[433,552],[433,661],[368,720]],rect(359,601,377,619)],["6 × 13 = 78","78 − 2 × 8 = 62"])
    ],practice(tr("한 변이 작은 정육면체 다섯 개로 이루어진 큰 정육면체의 여섯 면에 대각선을 두 개씩 그려요. 대각선이 그어진 작은 정육면체는 모두 몇 개인가요?","A cube has five unit cubes along each edge. Draw both diagonals on every face. How many different unit cubes have a diagonal drawn on them?","一个大正方体的每条棱排五个小正方体。每个面画两条对角线。共有多少个小正方体被对角线经过？"),38,tr("한 면에 5＋5−1＝9개예요. 꼭짓점 여덟 개가 세 번씩 포함되므로 6×9−2×8＝38개예요.","Each face gives 5＋5−1＝9. Each of the eight corners is counted three times, so 6×9−2×8＝38.","每面有5＋5−1＝9块。八个角各数了三次，故6×9−2×8＝38。"))),
    lesson(29,"number","bound-the-sum-with-at-least-eight-truthful-answers",tr("가장 작은 카드부터 더해 거짓말쟁이의 최소 인원 구하기","Use the smallest cards to bound the number of impostors","用最小的卡号确定说谎者最少有几人"),tr("여덟 명이 사실대로 답했다고 할 때, 여덟 답의 합은 적어도 얼마인가요?","If eight people answered truthfully, how small could the sum of their eight answers be?","若八人说真话，这八个答案的和最少是多少？"),[
      step(tr("사실대로 답한 사람이 여덟이면 합이 최소 38이에요","Eight truthful people force a total of at least 38","八人说真话时，总和至少为38"),
        tr("가장 작은 서로 다른 여덟 수 1부터 8까지를 더해도 36이에요. 나머지 두 사람의 답은 각각 1 이상이라 38보다 작아질 수 없어요.","Even the eight smallest distinct numbers, 1 to 8, sum to 36. Each of the two other replies is at least 1, so the total is at least 38.","最小的八个不同数1到8已合计36。其余两人的答案各至少为1，总和至少38。"),[252,327,528,482],
        [rect(258,329,521,400),rect(259,407,420,482)],["1 + 2 + … + 8 = 36","36 + 1 + 1 = 38"]),
      step(tr("세 사람이 다르게 답하면 합을 36으로 만들 수 있어요","Three impostors can make a total of 36","三人说谎可以让总和为36"),
        tr("카드가 1–7인 사람은 그대로 답해 합이 28이에요. 카드가 8, 9, 10인 사람이 각각 1, 2, 5라고 답하면 합이 36이 돼요.","Let cards 1 to 7 be reported truthfully, summing to 28. The people holding 8, 9 and 10 can claim 1, 2 and 5, giving a total of 36.","持1至7号的人如实答，合计28。持8、9、10号的人各答1、2、5，总和是36。"),[249,325,532,488],
        [rect(365,408,521,482)],["28 + (1 + 2 + 5) = 36"])
    ],practice(tr("다섯 사람이 1부터 5까지 서로 다른 카드를 받았어요. 각자 자기 수를 1부터 5 중 하나로 답했고 합이 8이에요. 틀린 답을 한 사람은 최소 몇 명인가요?","Five people have distinct cards numbered 1 to 5. Each reports a number from 1 to 5. Their replies add to 8. What is the fewest who could have given a false answer?","五人分持1至5的不同卡片。各自报出1至5中的数，总和为8。最少有几人报错？"),2,tr("참인 합 15에서 7을 줄여야 해요. 한 사람은 최대 4만 줄일 수 있어요. 4와 5인 두 사람이 각각 1이라고 하면 3＋4＝7만큼 줄어요.","The true total of 15 must drop by 7. One reply can cut at most 4. If both 4 and 5 answer 1, the drop is 3＋4＝7.","真实总和15要减少7。一个人最多减4。持4和5的人都报1，正好减3＋4＝7。"))),
    lesson(30,"counting","complete-a-tile-grid-by-matching-two-edges",tr("윗변과 왼쪽 변의 무늬를 맞춰 카드 채우기","Fill the rectangle by matching top and left card edges","匹配上边与左边的图案来铺卡片"),tr("이웃 카드와 맞닿는 두 칸의 무늬는 위치까지 같아야 해요. 윗줄과 왼쪽 줄부터 채워 봐요.","The two symbols on a shared edge must match in order. Start with the top row and left column of cards.","公共边上的两个图案须按相同顺序匹配。先填最上排与最左列卡片。"),[
      step(tr("한 변을 맞추면 남은 두 무늬의 순서는 두 가지예요","One matched edge leaves two orders for the other symbols","一边匹配后，剩下两个图案有两种排列"),
        tr("첫 카드의 오른쪽에는 위 세모, 아래 네모가 있어요. 오른쪽 카드의 왼쪽에도 이 순서가 와야 해요. 나머지 두 칸에는 원과 별을 두 순서로 놓을 수 있어요.","On the first card’s right edge, triangle is above square. Copy that order onto the neighbour’s left edge. Its remaining cells can take circle and star in either order.","首张卡片右边上三角、下正方。右邻的左边须照这个顺序。余下两格可用圆与星的两种排列。"),[208,324,493,485],
        [rect(270,340,310,384),rect(310,340,351,384)],[],[[333,355,"▲"],[333,380,"□"]]),
      step(tr("바깥 두 줄을 정한 뒤 안쪽 칸은 차례로 채워져요","Once the outer row and column are set, the inside is forced","先定上排和左列，再依次确定内侧卡片"),
        tr("윗줄과 왼쪽 열의 새 카드 네 장은 한 변씩 맞추므로 16가지예요. 안쪽은 위와 왼쪽에서 세 무늬가 정해져요. 같은 무늬가 겹치는 경우를 지우면 7가지가 남아요.","The four new cards in the top row and left column give 16 choices. Each inner card then has three cells forced by its neighbours. Reject repeated symbols: seven layouts remain.","上排和左列的四张新卡各有两种选法，共16种。每张内侧卡由上、左邻确定三格。删去图案重复的情况，剩7种。"),[210,324,495,486],
        [rect(310,340,482,383),rect(224,384,310,469),rect(311,384,482,469)],["2 × 2 × 2 × 2 = 16"]),
      step(tr("실제로 맞는 카드 배열을 비교해요","Compare layouts that fit","比较可以铺满的排法"),
        tr("맞닿은 칸의 같은 무늬는 한 번만 적었어요. 왼쪽 배열의 가운데는 A, 그 왼쪽은 C예요. 둘째 배열의 가운데는 B, 셋째 배열의 가운데는 D예요.","Shared symbols are written once. In layout one, the centre tile is A and its left neighbour is C. The centre tiles in layouts two and three are B and D.","相接的相同图案只写一次。左图正中是A，左邻是C。中图和右图的正中分别是B和D。"),[96,832,591,941],
        [rect(144,867,179,907),rect(118,868,143,907),rect(326,867,363,907),rect(510,867,545,907)],[],sampleCardLayouts),
      step(tr("일곱 가지 어느 배치에도 E가 없어요","None of the seven valid layouts contains E","七种铺法都没有E"),
        tr("첫 카드 오른쪽의 빈 두 칸에 원·별을 위아래로 놓으면 다섯 배치, 별·원을 놓으면 두 배치가 나와요. 두 경우를 확인하면 A–D는 가능하지만 E는 나오지 않아요.","Putting circle above star in the first new card leaves five layouts; star above circle leaves two. Checking both sets finds A–D, but no E.","首张新卡空侧上圆下星时有五种铺法，上星下圆时有两种。两组都检查后，A至D可出现，E没有出现。"),[274,762,429,838],
        [rect(281,771,417,829)],["5 + 2 = 7"])
    ],practice(tr("카드 한 장에는 원·세모·별·네모가 한 번씩 들어가요. 이웃한 카드에 맞춰 위 두 칸이 원과 세모, 왼쪽 아래가 별로 정해졌어요. 오른쪽 아래에 무엇이 오나요? 원 1, 세모 2, 별 3, 네모 4 중 번호를 쓰세요.","Each card has a circle, triangle, star and square exactly once. Matching neighbours fixes circle and triangle on top and star on the lower left. What goes lower right? Enter 1 for circle, 2 for triangle, 3 for star, or 4 for square.","每张卡恰有圆、三角、星、正方各一个。与邻卡匹配后，上排是圆和三角，左下是星。右下是什么？圆填1，三角填2，星填3，正方填4。"),4,tr("세 칸에 원·세모·별을 썼으므로 남은 네모의 번호 4를 써요.","Circle, triangle and star are used, leaving square, choice 4.","圆、三角和星已用，剩正方，填4。")))
  ];
});
