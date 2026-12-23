(function (window) {
  "use strict";

  const practiceBank = window.GFIELDKangarooPaperPractice;
  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  // Coordinates are read from the 986-pixel rendering of the official US paper.
  const pt = value => Number((value * 612 / 986).toFixed(2));
  const path = (...points) => points.map(([x,y], i) => `${i ? "L" : "M"}${pt(x)} ${pt(y)}`).join(" ");
  const box = (x,y,r,b) => path([x,y],[r,y],[r,b],[x,b],[x,y]);
  const line = (x,r,y) => path([x,y],[r,y]);
  const ring = (x,y,r=7) => path(...[0,1,2,3,4,5,6,7,8].map(n => [x + r*Math.cos(n*Math.PI/4),y + r*Math.sin(n*Math.PI/4)]));
  const label = (text,x,y) => ({text,x:pt(x),y:pt(y)});
  const math = text => text.match(/\d+(?:\.\d+)?|[A-Za-z]+|[^\s]/gu).map(token => {
    if (/^\d/u.test(token)) return `<mn>${token}</mn>`;
    if (/^[A-Za-z]+$/u.test(token)) return `<mi>${token}</mi>`;
    return `<mo>${{ "<": "&lt;", ">": "&gt;" }[token] || token}</mo>`;
  }).join("");
  const table = (caption,columns,rows,marked=[]) => ({caption,columns,rows,marked});
  const step = (title,text,marks,eq=[],crop,lines,labels) => ({
    title,text,marks,math:eq,showOnlyStepMath:true,
    ...(crop && {crop:crop.map(pt)}), ...(lines && {table:lines}), ...(labels && {labels})
  });
  const lessons = {};
  function add(number,frame,steps) {
    const practice = practiceBank.referenceFor(2025,"3-4",number);
    lessons[number] = {
      title:practice.title, hint:practice.hint, page:practiceBank.sourcePageFor(2025,"3-4",number),
      crop:frame.map(pt), steps, practice:{
        question:practice.prompt, answer:String(practice.answer), solution:practice.solution, hint:practice.hint
      }
    };
  }

  const choice = (x,y) => ring(x,y,13);
  const arrow = (a,b) => {
    const angle = Math.atan2(b[1]-a[1], b[0]-a[0]);
    const tip = offset => [b[0]-9*Math.cos(angle+offset),b[1]-9*Math.sin(angle+offset)];
    return [path(a,b),path(tip(-0.5),b,tip(0.5))];
  };

  add(1,[59,401,426,269],[
    step(tr("높이와 바닥에 놓인 자리부터 비교", "Compare height and footprint", "比较高度和占地位置"),
      tr("쌓기나무를 한 개씩 더하므로 나무 수가 작은 그림부터 놓습니다. D는 가장 작고, B에는 바닥의 나무가 더 많습니다. E는 B보다 같은 자리를 더 높게 채웠습니다.", "One cube is added at a time, so order the pictures by the number of cubes. D is the smallest. B spreads across more of the base, and E fills that footprint more deeply.", "每次只加一个小立方体，所以按块数从少到多排列。D最少，B占了更多底层位置；E在这些位置上又叠得更高。"),
      [box(77,607,176,667),box(219,518,341,582),box(218,586,341,671)], [math("D→B→E")], [76,495,406,178]),
    step(tr("완성 직전과 완성된 모양", "Find the view before completion", "找出完成前的一幅图"),
      tr("A는 E보다 위쪽과 왼쪽이 더 많이 채워져 있습니다. C는 세 층 모두 3×3으로 꽉 차 있으므로 마지막입니다. 따라서 네 번째는 A입니다.", "A has more cubes across the upper and left parts than E. C is last because its three 3×3 layers are full. A is fourth.", "A的上部和左边比E填得更多。C的三层都是完整的3×3，所以在最后。第四幅是A。"),
      [choice(94,575),box(359,495,481,584)], [math("D→B→E→A→C")], [76,495,406,178])
  ]);
  add(2,[59,690,426,198],[
    step(tr("더하는 칸과 빼는 칸", "Separate addition and subtraction", "分清加和减的位置"),
      tr("첫째, 둘째, 넷째 칸은 더합니다. 셋째 칸만 뺍니다. 작은 수를 빼는 칸에 둘수록 값이 커집니다.", "The first, second and fourth boxes are added. Only the third is subtracted. The smaller the number in that box, the greater the result.", "第一、第二和第四格相加，只有第三格被减去。第三格的数越小，结果越大。"),
      [line(167,198,782),line(226,258,782),line(348,380,782),box(283,740,323,781)], [], [156,735,234,56]),
    step(tr("셋째 칸에 0 놓기", "Put zero in the third box", "第三格填0"),
      tr("0을 빼면 남은 5, 2, 2를 모두 더하게 됩니다. 합은 9입니다. 셋째 칸이 0인 그림은 E입니다.", "Subtracting zero lets us add all of 5, 2 and 2. The result is 9. Choice E has zero in the third position.", "减去0时，可以把剩下的5、2、2都加上，结果是9。第三格为0的是E。"),
      [box(219,855,338,882)], [math("5+2−0+2=9")])
  ]);
  const ropes=[80,949,407,193];
  add(3,[59,900,426,246],[
    step(tr("교차점에서 위아래 구별", "Tell overpasses from underpasses", "区分交叉处的上下"),
      tr("선의 윤곽이 이어지면 위에 있고, 다른 줄에 가려 끊기면 아래에 있습니다. 왼쪽 위 끝에서 출발해 세 교차점을 차례로 따라가세요.", "An uninterrupted edge shows the strand on top. The strand hidden behind it goes underneath. Begin at the upper-left end and follow the three crossings.", "轮廓连续的是上方的绳段，被挡住的是下方的绳段。从左上端出发，依次追踪三个交叉处。"),
      [ring(118,996,8),ring(142,978,8),ring(137,1027,8)], [], ropes),
    step(tr("같은 쪽을 연달아 지나면 고리 풀기", "Look for a loop that can slip free", "找出可以滑开的绳圈"),
      tr("A–D에서는 한 가닥이 이웃한 두 교차점을 모두 위로 또는 모두 아래로 지나가는 곳이 있어 고리가 빠집니다. E의 왼쪽 위 끝을 따라가면 아래, 위, 아래, 위, 아래, 위로 번갈아 지나 서로 걸립니다.", "In A–D, one strand goes over twice or under twice at a pair of neighbouring crossings, so that loop can slip free. From the upper-left end of E, the passes alternate under and over, trapping the loops.", "A至D都有一段绳在相邻的两处交叉都从上方或都从下方经过，绳圈可以滑开。E从左上端出发，上下交替，从下方开始，因此绳圈互相扣住。"),
      [choice(236,1128),ring(258,1092,7),ring(283,1071,7),ring(278,1120,7)], [], ropes, null,
      [label("1",246,1082),label("2",283,1061),label("3",290,1117)])
  ]);
  add(4,[496,361,470,340],[
    step(tr("회색 조각부터 시계 방향으로 읽기", "Read clockwise from the grey sector", "从灰格开始顺时针读"),
      tr("회색 조각부터 읽으면 회색, 흰색, 검정, 흰색, 흰색, 검정입니다. 돌려도 이 순서는 그대로입니다.", "Starting at grey, the sectors read grey, white, black, white, white, black. A rotation preserves that order.", "从灰色开始，顺时针依次为灰、白、黑、白、白、黑。旋转后这个顺序不变。"),
      [ring(773,379,7),...arrow([783,369],[799,386])], [], [737,363,76,66]),
    step(tr("보기에서도 같은 방향으로 읽기", "Use the same direction for the choices", "按相同方向读选项"),
      tr("E는 왼쪽 아래 회색에서 시계 방향으로 읽으면 여섯 조각의 색이 모두 일치합니다.", "Read E clockwise from its lower-left grey sector. All six colours match in order.", "E从左下的灰格开始顺时针读，六格的颜色顺序完全相同。"),
      [choice(851,683),ring(867,599,8),...arrow([852,601],[854,581])], [], [509,553,427,145])
  ]);
  add(5,[497,710,428,131],[
    step(tr("마주 보는 세 쌍", "List the three opposite pairs", "列出三组相对面"),
      tr("합이 7이 되는 짝은 1과 6, 2와 5, 3과 4입니다. 같은 꼭짓점에서 보이는 세 면 중에는 이 짝이 함께 나올 수 없습니다.", "The pairs that make seven are 1 with 6, 2 with 5 and 3 with 4. Two faces from one pair cannot both be visible around the same corner.", "和是7的三对为1与6、2与5、3与4。同一个顶点旁的三个面，不能同时出现一对相对面。"),
      [line(500,918,750)], [math("1+6=2+5=3+4=7")]),
    step(tr("한 꼭짓점에 모인 눈 비교", "Check which faces meet", "检查三个相邻面"),
      tr("B·E에는 2와 5, C에는 1과 6, D에는 3과 4가 함께 보입니다. A의 5, 1, 4는 서로 다른 쌍에서 하나씩 나온 눈이라 가능합니다.", "B and E show 2 with 5, C shows 1 with 6, and D shows 3 with 4. In A, 5, 1 and 4 come from three different pairs, so they can meet.", "B和E都有2与5，C有1与6，D有3与4。A的5、1、4分别来自三对，能在同一个顶点相邻。"),
      [box(518,781,597,836)], [math("A")], [511,777,407,65])
  ]);
  add(6,[496,850,426,332],[
    step(tr("신발 가장자리에서 만나는 선", "Find the lines meeting the shoe edge", "找出碰到鞋印边缘的线"),
      tr("바깥 선을 신발 자국 안으로 연장합니다. 넓은 앞부분에서 비스듬한 두 선은 서로 만나지 않고, 거의 가로인 선은 그중 아래쪽 선과 만납니다.", "Continue the lines inside the print. The two slanting lines do not meet in the broad toe section. The almost horizontal line crosses the lower one.", "把外面的线延伸进鞋印。宽鞋头内的两条斜线不相交，近乎横向的线与靠下的斜线相交。"),
      [path([739,1014],[755,996]),path([749,1026],[769,1005]),path([740,1016],[771,1010])],
      [], [666,954,151,135]),
    step(tr("선의 기울기와 만나는 자리 대조", "Match the directions and entry points", "核对线条方向和接入位置"),
      tr("뒤꿈치의 별도 선은 오른쪽으로 갈수록 조금 올라갑니다. 앞부분에서 선이 만나는 자리와 이 뒤꿈치 선을 모두 맞추면 B입니다.", "A separate stroke rises slightly to the right across the heel. B matches both this heel stroke and the crossings in the broad part.", "鞋跟上单独的一条线向右微微上斜。鞋头的交点和鞋跟线都符合的是B。"),
      [choice(613,1168),ring(636,1150,14),ring(654,1165,7)], [], [510,1120,404,65])
  ]);
  const zoo=[63,158,389,284];
  add(7,[59,84,428,475],[
    step(tr("동물원에서 오른쪽으로 세 칸", "Move three squares from the zoo", "从动物园向右跳三格"),
      tr("학교에서 이미 그려진 경로는 동물원에서 끝납니다. 이제 동물원에서 오른쪽으로 3칸 이동합니다.", "The printed route from school ends at the zoo. Start the new route there and move three squares to the right.", "图中从学校出发的路线在动物园结束。从动物园重新出发，向右跳3格。"),
      [...arrow([103,332],[194,332]),ring(194,332,5)], [], zoo),
    step(tr("대각선 두 칸, 위로 두 칸", "Go two up-right, then two up", "先向右上两格，再向上两格"),
      tr("오른쪽 위로 2칸이면 위로도 가로로도 2칸씩 옮깁니다. 거기서 위로 2칸 더 뛰면 노란 집 A입니다.", "Two diagonal up-right moves shift two rows and two columns. Two more moves straight up reach yellow house A.", "向右上斜跳2格，向右和向上都移动2格。再向上跳2格，来到黄色房子A。"),
      [...arrow([194,332],[254,272]),...arrow([254,272],[254,212]),ring(254,208,9)], [], zoo)
  ]);
  add(8,[59,575,427,285],[
    step(tr("막대가 서로 마주 보는 두 끝", "Pair the opposite ends of each rod", "把相对的两个杆端配成对"),
      tr("막대를 교차시켜도 일직선으로 마주 보는 두 끝은 그대로 한 쌍입니다. 삼각형–삼각형, 사각형–사각형, 사각형–삼각형을 찾습니다.", "Crossing the rods keeps the ends along each straight line paired. Find one triangle pair, one square pair and one mixed pair.", "三根杆交叉后，仍在同一直线上的两端是一对。找出两个三角形一对、两个正方形一对，以及一对不同形状。"),
      [box(118,617,215,649),box(223,617,315,648),box(323,617,418,651)], [], [113,615,312,43]),
    step(tr("같은 쌍에서 모양이 붙은 쪽", "Check which side each shape is on", "检查图形贴在杆的哪一侧"),
      tr("삼각형 둘은 한 막대의 같은 쪽에 있고, 사각형 둘은 한 막대의 서로 반대쪽에 있습니다. E에서 세로 막대의 두 삼각형과 왼쪽 위에서 오른쪽 아래를 향한 막대의 두 사각형이 이 조건에 맞습니다.", "The two triangles must be on the same side of their rod, and the two squares on opposite sides of theirs. In E, the upright rod and the rod sloping down to the right meet these conditions.", "两个三角形在同一根杆的同侧，两个正方形在另一根杆的异侧。E中的竖杆和从左上到右下的杆分别符合。"),
      [choice(233,846),path([298,760],[298,851]),path([260,783],[336,829]),ring(304,769,6),ring(304,841,6),ring(325,828,7),ring(269,781,7)], [], [216,751,126,112])
  ]);
  add(9,[59,926,430,218],[
    step(tr("먼저 조개 값을 정하기", "Work out the shell value first", "先算贝壳的价值"),
      tr("조개 하나는 6, 구슬 하나는 1입니다. 조개 세 개면 18이라 이미 16을 넘습니다. 조개 하나라면 구슬이 10개 필요합니다.", "A shell is worth 6 and a marble 1. Three shells already make 18. One shell would need another 10 marbles.", "一个贝壳值6，一颗弹珠值1。三个贝壳已经值18。若只有一个贝壳，还需要10颗弹珠。"),
      [line(63,482,969),box(391,1028,489,1086)], [math("3×6=18"),math("16−6=10")]),
    step(tr("조개 둘 값에 구슬 넷 더하기", "Add four marbles to two shells", "两个贝壳再加四颗弹珠"),
      tr("조개 두 개는 12입니다. 16을 만들려면 구슬 네 개가 필요하므로 E입니다.", "Two shells make 12. Four marbles bring the total to 16, so choose E.", "两个贝壳值12，再加四颗弹珠就得到16，所以选E。"),
      [choice(235,1128),box(254,1085,348,1137)], [math("2×6+4=16")], [220,1080,133,62])
  ]);
  add(10,[498,86,425,458],[
    step(tr("처음 과자와 쟁반 과자를 합치기", "Count the plates and tray together", "把盘里和托盘里的饼干合计"),
      tr("세 접시에 3, 4, 5개가 있고 쟁반에 15개가 있습니다. 모두 27개이므로 똑같이 나누면 한 접시에 9개입니다.", "The plates have 3, 4 and 5 biscuits, with 15 more on the tray. The total is 27, so each plate ends with 9.", "三盘原有3、4、5块，托盘上另有15块。共27块，平均每盘9块。"),
      [ring(554,180,47),ring(678,181,47),ring(798,181,47)], [math("(3+4+5+15)÷3=9")], [500,130,355,115]),
    step(tr("애나의 접시에 더할 만큼", "Find how many Anna still needs", "求安娜还需要几块"),
      tr("애나는 처음 3개가 있었습니다. 9개를 만들려면 쟁반에서 6개를 받아야 합니다.", "Anna started with 3. She needs 6 from the tray to bring her plate up to 9.", "安娜原有3块，要达到9块，还要从托盘上分6块。"),
      [choice(692,527),ring(722,527,10)], [math("9−3=6")], [512,507,385,38])
  ]);
  const phones=[555,698,310,86];
  add(11,[497,550,426,263],[
    step(tr("완충과 방전부터 찾기", "Find the full and empty phones", "先找满电和没电的手机"),
      tr("밥의 휴대전화는 다 닳았으므로 3번입니다. 데이비드는 쓰지 않았으므로 가득 찬 1번입니다.", "Bob used up a full charge, so his phone is 3. David used none, so he has full phone 1.", "鲍勃把电用完了，所以是3号。戴维没用手机，拿的是满电的1号。"),
      [box(564,701,601,779),box(692,701,730,779)], [], phones),
    step(tr("함께 한 대 분량을 쓴 두 사람", "Find the pair that used one full charge", "找出合计用掉一部手机满电量的两人"),
      tr("한 번 가득 찬 양을 4칸으로 보면, 2·4·5번은 각각 2·1·3칸을 썼습니다. 밥과 같은 4칸을 함께 쓴 사람들은 1칸과 3칸을 사용했으므로 4·5번입니다. 남은 2번은 에드워드입니다.", "Take a full charge as four units. Phones 2, 4 and 5 used 2, 1 and 3 units. The only pair adding to Bob’s four is 1 and 3, so Ann and Cristina have 4 and 5. Edward has 2.", "把满电看作4格。2、4、5号分别用了2、1、3格。只有1格和3格合起来等于鲍勃用的4格，所以安和克里斯蒂娜拿4号和5号，爱德华拿2号。"),
      [box(627,704,665,777),box(756,704,793,777),box(820,704,859,777)], [math("1+3=4")], phones, null,
      [label("2",649,743),label("1",778,741),label("3",840,741)])
  ]);
  const chess=[551,883,281,207];
  const chessCell = (row,column) => box(646+column*16+1,958+row*16+1,661+column*16,973+row*16);
  add(12,[497,819,426,363],[
    step(tr("위쪽 빈칸에 맞는 조각", "Fill the upper gap", "补上方的缺口"),
      tr("위쪽 빈칸은 가운데 칸의 위·왼쪽·오른쪽이 붙고, 왼쪽에서 한 칸 더 아래로 내려갑니다. 1번 조각을 회전하면 이 모양과 검정·흰색 배열이 맞습니다.", "The upper gap has squares above, left and right of its centre, plus one below the left square. Rotate piece 1 to match both this outline and the checkerboard colours.", "上方缺口在中心格的上、左、右各有一格，左边还向下伸出一格。旋转1号拼片后，形状和黑白排列都符合。"),
      [box(555,887,611,952),chessCell(1,3),chessCell(2,2),chessCell(2,3),chessCell(2,4),chessCell(3,2)], [], chess),
    step(tr("아래쪽도 모양과 색을 맞추기", "Match the shape and colours below", "核对下方的形状和颜色"),
      tr("아래쪽 빈칸은 두 칸, 한 칸, 두 칸이 층마다 한 칸씩 어긋납니다. 5번을 회전하면 모두 채워집니다. 따라서 1번과 5번, 보기 B입니다.", "The lower gap has two squares, then one, then two, offset by one column. Piece 5 rotated fills it with the correct colours. The pair is 1 and 5, choice B.", "下方缺口的三行分别有两格、一格、两格，并错开一列。旋转5号拼片，形状和颜色都能补全。所以是1号和5号，选B。"),
      [box(774,887,829,952),chessCell(4,6),chessCell(4,7),chessCell(5,6),chessCell(6,5),chessCell(6,6)],
      [], chess)
  ]);
  add(13,[59,84,428,215],[
    step(tr("작은 양에게는 두 몫", "Give the smallest sheep two shares", "最小的羊得到两份"),
      tr("보통 양 한 마리의 먹이를 한 몫으로 놓습니다. 양 다섯 마리가 한 몫씩, 가장 작은 양이 두 몫을 받으므로 전체는 일곱 몫입니다.", "Count the amount for an ordinary sheep as one share. Five sheep get one share each and the smallest gets two, making seven shares in all.", "把普通的一份作单位。五只羊各一份，最小的羊两份，一共七份。"),
      [box(117,201,160,246),box(162,201,409,248)], [math("5+2=7")], [111,194,304,60]),
    step(tr("한 몫을 구한 뒤 두 배", "Find one share and double it", "先求一份，再乘2"),
      tr("210 g을 일곱 몫으로 나누면 한 몫이 30 g입니다. 가장 작은 양은 60 g을 받습니다.", "Dividing 210 g by seven gives 30 g for one share. The smallest sheep gets 60 g.", "210克分成7份，每份30克，最小的羊得到60克。"),
      [choice(235,257),box(254,246,334,269)], [math("210÷7=30"),math("2×30=60")], [213,241,132,35])
  ]);
  const pizza=[173,402,202,201];
  const quarters=[label("6",223,472),label("3",302,464),label("3",229,566),label("6",303,559)];
  add(14,[59,312,430,342],[
    step(tr("세로선을 기준으로 양쪽 세기", "Count on either side of the vertical cut", "数竖切线两边的西红柿"),
      tr("세로인 2번 선을 기준으로 왼쪽은 위 6개와 아래 3개입니다. 오른쪽은 위 3개와 아래 6개입니다. 양쪽이 9개씩입니다.", "Across vertical line 2, the left has 6 above and 3 below, while the right has 3 above and 6 below. Each side has 9.", "以竖直的2号线为界，左边上6个、下3个，右边上3个、下6个，两边各9个。"),
      [path([263,422],[263,600])], [math("6+3=3+6=9")], pizza, null, quarters),
    step(tr("가로선과 두 대각선 확인", "Check the horizontal and diagonal cuts", "检验横切线和两条斜切线"),
      tr("가로인 4번 선은 위와 아래가 각각 9개입니다. 대각선 1번과 3번으로는 8개와 10개로 나뉩니다. 따라서 2번과 4번입니다.", "Horizontal line 4 also gives 9 on each side. Diagonal lines 1 and 3 split the toppings 8 and 10. The two valid cuts are 2 and 4.", "横向4号线的上下各有9个。1号和3号斜线都分成8个和10个。符合的是2号和4号线。"),
      [path([175,511],[354,511]),ring(263,415,7),ring(365,511,7)], [math("9=9"),math("8≠10")], pizza, null, quarters)
  ]);
  const sumCircles=[160,771,224,81];
  add(15,[59,666,427,205],[
    step(tr("6과 합쳐 7 이하인 수", "Keep the sum with six at most seven", "和6相加的结果不能超过7"),
      tr("왼쪽 위 6에 이웃한 수를 더해도 7 이하여야 합니다. 옆은 1, 그 아래는 7입니다.", "The sum of 6 and its neighbour cannot exceed 7. Its neighbour must be 1, and the circle below them is 7.", "左上方的6和相邻数相加不能超过7。相邻数只能是1，下方就是7。"),
      [path([194,803],[205,820]),path([236,803],[225,821]),ring(244,794,14),ring(215,832,14)], [math("6+1=7")], sumCircles, null,
      [label("1",241,800),label("7",212,838)]),
    step(tr("오른쪽 세 자리의 합까지 확인", "Check the remaining two sums", "再核对右边两个和"),
      tr("위쪽 셋째 원이 2라면 별은 3이고 마지막 합이 6 이상입니다. 셋째가 4나 5여도 마지막에 이미 쓴 수 또는 7보다 큰 수가 생깁니다. 셋째에 3, 넷째에 2를 넣으면 남은 두 합이 4와 5입니다. 별은 4입니다.", "If the third top circle is 2, the star is 3 and the last sum is at least 6. A 4 or 5 in that circle also forces a reused number or an out-of-range sum. With 3 and 2 in the last two top circles, the remaining sums are 4 and 5. The star is 4.", "若上方第三格填2，星号是3，最后的和至少为6。若第三格填4或5，就会得到已用过的数或超过7的数。第三、四格填3、2时，剩下的两个和是4、5。星号为4。"),
      [path([253,805],[267,822]),path([292,805],[280,822]),ring(273,831,15),ring(331,832,14)], [math("1+3=4"),math("3+2=5")], sumCircles, null,
      [label("1",241,800),label("3",299,800),label("2",356,800),label("4",269,837),label("5",326,838)])
  ]);
  add(16,[59,885,426,298],[
    step(tr("세 조각의 넓이와 정사각형의 한 변", "Find the total area and square side", "求已有面积和正方形边长"),
      tr("세 조각은 각각 8, 10, 6칸으로 합이 24칸입니다. 6칸짜리 긴 조각이 들어가고, 보기에서 가장 큰 조각도 15칸이므로 정사각형 한 변은 6칸입니다. 넷째 조각에 12칸이 필요합니다.", "The three pieces have 8, 10 and 6 squares, totalling 24. A side must be at least 6 to take the long strip, and even the largest choice adds only 15. The square is 6 by 6, so the missing piece has area 12.", "已有三块各占8、10、6格，共24格。长条长6格，正方形边长至少为6；最大的选项也只加15格，所以边长只能是6。第四块需要12格。"),
      [box(61,929,101,1007),box(114,964,214,1007),box(225,983,340,1007)], [math("8+10+6=24"),math("6×6−24=12")], [59,924,284,87]),
    step(tr("넓이가 같은 두 조각 중 배치되는 것", "Test the two pieces of area twelve", "检验两个面积为12的拼片"),
      tr("D의 2×6과 이미 있는 1×6은 겹치지 않으려면 나란해야 합니다. 남은 높이 3칸에 2×4와 2×5를 가로로 놓으면 두 조각이 겹칩니다. E의 3×4는 다음 배치처럼 들어갑니다. 4가 새 조각입니다.", "Choice D’s 2×6 and the 1×6 strip have to run parallel to avoid crossing. In the remaining height of three, 2×4 and 2×5 both have to lie horizontally and cannot fit. The layout below works with E. The 4s mark the new piece.", "D的2×6和已有的1×6必须平行，才不会重叠。剩余总高度为3，2×4和2×5都只能横放，又会相互重叠。下面的摆法可用E，其中4标出新拼片。"),
      [choice(235,1168),box(252,1102,309,1177)], [], [77,1100,239,81],
      table(tr("6×6 배치","A 6×6 arrangement","拼好的6×6"),
        [tr("위 4줄 각각","Each of the top 4 rows","上面每行，共4行"),tr("아래 2줄 각각","Each of the bottom 2 rows","下面每行，共2行")],
        [["1 1 4 4 4 3","2 2 2 2 2 3"]]))
  ]);
  const photos=[612,309,198,257];
  add(17,[497,129,427,496],[
    step(tr("사진 전체에서 각 무당벌레가 나오는 횟수", "Count appearances across all photos", "数每只瓢虫出现几次"),
      tr("사진이 네 장이고 한 장마다 세 마리가 있으므로 열두 번 등장합니다. 여섯 마리가 똑같이 등장했다면 한 마리에 두 번씩입니다.", "There are 4 photos with 3 ladybirds each, giving 12 appearances. The six ladybirds appear equally often, so each appears twice.", "4张照片各有3只瓢虫，共出现12次。6只瓢虫出现次数相同，所以每只出现两次。"),
      [box(616,314,802,373),box(616,377,802,435),box(616,440,802,499),box(616,503,802,562)], [math("4×3÷6=2")], photos),
    step(tr("전체 점에서 보이는 점 빼기", "Subtract the visible spots", "从总点数中减去已看到的点"),
      tr("점은 모두 두 번씩 찍혀 전체가 42개입니다. 보이는 세 장에는 차례로 8, 10, 12개가 있어 합이 30개입니다. 마지막 사진에는 12개가 있습니다.", "Each spot is photographed twice, giving 42 in all. The visible photos contain 8, 10 and 12, totalling 30. That leaves 12 in the final photo.", "每个点都被拍了两次，共42个点。看得见的三张分别有8、10、12个，共30个，最后一张有12个。"),
      [box(616,503,802,562)], [math("2×(1+2+3+4+5+6)=42"),math("42−(8+10+12)=12")], [612,309,235,257], null,
      [label("8",811,350),label("10",811,411),label("12",811,476),label("12",811,537)])
  ]);
  add(18,[498,640,425,545],[
    step(tr("두 번 접고 남는 한 부분", "Find the quarter left after two folds", "找出对折两次后留下的一角"),
      tr("위쪽을 아래로, 왼쪽을 오른쪽으로 접으면 오른쪽 아래 한 부분에 종이가 포개집니다. 펼친 눈송이에서 같은 두 접는 선을 그어 오른쪽 아래만 살펴봅니다.", "Fold the top down and the left side over to the right. The four quarters stack in the lower right. Draw the same folds on the unfolded snowflake and focus on that quarter.", "先把上半向下折，再把左半向右折，四个四分之一都叠在右下。给展开的雪花标出两条折痕，只看右下部分。"),
      [path([651,950],[767,950]),path([710,891],[710,1008]),box(710,950,766,1006)], [], [646,887,125,126]),
    step(tr("오른쪽 아래 윤곽을 보기와 맞추기", "Match the outline of that quarter", "核对右下部分的剪法"),
      tr("오른쪽 아래에는 접는 선을 따라 반으로 잘린 두 마름모와, 바깥 두 변에서 안쪽으로 파인 자국이 있습니다. 그 부분만 따라 그리면 X자 모양의 B와 같습니다.", "The lower-right quarter has half of two diamond holes along the folds, and one inward cut along each outer edge. Tracing that quarter gives the X-shaped piece in B.", "右下部分在两条折痕上各有半个菱形缺口，外侧两边也各有一个向内的缺口。沿着轮廓看，和B的X形相同。"),
      [path([710,950],[724,950],[737,964],[750,950],[766,950],[766,964],[751,977],[766,991],
        [766,1005],[751,1005],[737,991],[724,1005],[710,1005],[710,992],[724,978],[710,964],[710,950]),
      box(689,1053,756,1118)], [], [645,885,126,237])
  ]);
  const stack19=[342,86,146,151];
  add(19,[59,87,431,419],[
    step(tr("층이 하나 높아지면 색이 바뀜", "Track the colour through the layers", "沿各层追踪颜色"),
      tr("면끼리 닿는 쌓기나무는 색이 번갈아 나옵니다. 검게 표시된 2층 나무 바로 아래는 회색입니다. 그 자리에서 옆으로 한 칸 옮길 때와 위로 한 층 올라갈 때마다 색을 바꿉니다.", "Cubes sharing a face alternate colours. Directly below the marked black cube on layer two is a grey cube. Change colour each time you move sideways or up a layer.", "面与面相接的方块黑灰相间。标出的第二层黑块正下方是灰块。平移一格或向上移一层时，颜色都要换一次。"),
      [path([396,169],[415,162],[431,166],[431,192],[412,200],[396,192],[396,169]),ring(414,181,7),path([413,200],[413,216])], [], stack19),
    step(tr("맨 위에 놓인 나무만 남기기", "Keep the top cube at every position", "只保留每叠顶块的颜色"),
      tr("맨 앞 칸은 1층 회색, 바로 뒤에 표시된 2층 칸은 검정입니다. 앞쪽 두 가장자리는 같은 층에서 옆으로 움직여 색이 번갈아 나옵니다. 뒤쪽 가장자리는 옆으로 가면서 한 층도 높아지므로 색이 두 번 바뀌어 검정이 이어집니다. 보기 D입니다.", "The front tip is grey; the marked second-layer cube directly behind it is black. Along either front edge, each step changes colour. Along a back edge, each step goes sideways and up, changing colour twice. These back edges are black throughout, as in D.", "最前端是第一层的灰块，后面标出的是第二层黑块。沿前方两边每走一步换一次色，沿后方两边每步横移又升高一层，换两次色，仍为黑色。与D相符。"),
      [choice(94,493),path([106,447],[157,396],[209,447],[157,498],[106,447]),ring(157,484,8),ring(157,460,8)], [], [77,386,140,120])
  ]);
  const calendar=[168,567,234,135];
  add(20,[59,523,427,312],[
    step(tr("색칠한 두 칸이 13일 차이", "Find the thirteen-day gap", "求两个涂色日期的间隔"),
      tr("첫째 색칠한 칸은 목요일입니다. 같은 열에서 두 줄 내려가면 14일 뒤입니다. 거기서 왼쪽 수요일 칸으로 가면 1일 전이므로 두 날짜는 13만큼 차이가 납니다.", "The first shaded date is a Thursday. Two rows below in its column is fourteen days later. Move one column left to Wednesday, giving a gap of thirteen days.", "第一个涂色格在星期四。同一列往下两行是14天后，再往左一格到星期三，少一天，所以相隔13天。"),
      [...arrow([285,628],[285,665]),...arrow([285,665],[254,665])], [math("7+7−1=13")], calendar),
    step(tr("앞 날짜에서 일주일 전으로", "Go one week back from the earlier date", "从较早的日期往前一周"),
      tr("두 날짜의 합이 29입니다. 나중 날짜에서 13을 빼면 앞 날짜와 같아집니다. 그래서 앞 날짜는 8일입니다. 1일은 그보다 일주일 전이므로 같은 목요일입니다.", "Their dates add to 29. Subtract 13 from the later one to make both equal. The earlier date is the 8th. The 1st is a week before it, another Thursday.", "两个日期的和是29。较晚日期减去13，就与较早的相同，所以较早的是8号。1号早一周，也是星期四。"),
      [ring(285,627,10),ring(285,609,8),...arrow([280,623],[280,609])], [math("(29−13)÷2=8"),math("8−7=1")], calendar, null,
      [label("8",286,631),label("1",286,612)])
  ]);
  add(21,[59,846,427,335],[
    step(tr("높이 60 cm를 여섯 층으로", "Split the 60 cm height into six layers", "把60厘米的高度分成六层"),
      tr("가운데 눕힌 벽돌 네 층에 맨 위와 맨 아래 벽돌이 한 층씩 더 있습니다. 같은 두께 여섯 층이 60 cm이므로 한 층은 10 cm입니다.", "There are four flat layers in the centre and one on each of the top and bottom. Six equal thicknesses make 60 cm, so one is 10 cm.", "中间有四层平放的砖，上下各加一层。六层等厚，一共高60厘米，所以每层厚10厘米。"),
      [box(258,947,343,1019),path([371,936],[386,936],[386,1034],[370,1034]),
        ...[951,967,984,1001,1018].map(y=>line(376,386,y))], [math("60÷6=10")], [159,925,235,138]),
    step(tr("세워 놓은 벽돌과 가운데 네 층", "Match the upright brick to the four inner layers", "把竖砖的高度与中间四层对齐"),
      tr("세워 놓은 벽돌은 가운데 네 층 높이와 같습니다. 긴 변은 40 cm이고 짧은 변은 10 cm입니다. 이 크기는 B입니다.", "An upright brick is the same height as four inner layers. Its long side is 40 cm and its short side is 10 cm. This is choice B.", "竖放的一块砖和中间四层等高，所以长边40厘米、短边10厘米，选B。"),
      [box(345,950,364,1018),box(261,949,341,1018)], [math("4×10=40"),math("10×40")], [199,925,192,139])
  ]);
  const tubes=[597,164,226,142];
  add(22,[497,87,427,385],[
    step(tr("물 높이가 같은 것끼리 비교", "Compare tubes of equal height first", "先比较液面同高的试管"),
      tr("같은 높이까지 찬 시험관에서 공이 많을수록 실제 물은 적습니다. 1–3번 중에는 3번, 4–5번 중에는 5번에 물이 가장 적습니다.", "At the same fill height, more balls take up more space, leaving less water. Tube 3 has the least among 1–3, and tube 5 among 4–5.", "液面同高时，球越多，占的空间越大，水越少。1至3号中3号水最少，4至5号中5号水最少。"),
      [box(689,166,730,300),box(773,166,817,300)], [], tubes),
    step(tr("5번의 물과 공은 3번의 두 배", "Tube 5 has double both quantities", "5号的总体积和球数都是3号的两倍"),
      tr("5번은 3번보다 물과 공을 합친 부피가 두 배이고, 공도 3개가 아니라 6개입니다. 공을 빼도 물은 5번에 두 배 남습니다. 물이 가장 적은 것은 3번입니다.", "The combined volume in tube 5 is twice that in tube 3, and it has six balls instead of three. After removing the balls, tube 5 still has twice as much water. Tube 3 has the least.", "5号的水和球总体积是3号的两倍，球也由3个变为6个。取出球后，5号的水仍是3号的两倍。因此3号水最少。"),
      [...arrow([709,245],[796,225]),ring(710,288,10),ring(795,288,10)], [math("6=2×3")], tubes)
  ]);
  const fruit=[737,486,189,241];
  add(23,[497,491,427,345],[
    step(tr("같은 수인 두 과일 찾기", "Match the two equal fruit counts", "找出数量相同的两种水果"),
      tr("같은 수는 일의 자리가 같습니다. 끝자리가 0인 사과와 오렌지만 같을 수 있으므로 각각 30개입니다. 다른 세 종류는 모두 46개입니다.", "Equal numbers share their units digit. Only apples and oranges both end in zero, so each count is 30. The other three counts total 46.", "相同的数个位相同。只有苹果和橙子的个位都是0，所以各有30个。其余三种共有46个。"),
      [ring(795,553,8),box(771,638,805,664)], [math("106−30−30=46")], fruit),
    step(tr("십을 더하는 한 종류 찾기", "Work out which fruit gets ten more", "找出应多加10的那一种"),
      tr("망고·배·바나나는 최소 12·11·13개입니다. 그 합은 36이라 한 종류만 10개 더 많습니다. 30과 두 배 관계인 15나 60은 이 세 끝자리에 없고, 남은 세 종류에서는 망고 22개가 배 11개의 두 배인 경우만 맞습니다. 바나나는 13개입니다.", "The minimums for mangoes, pears and bananas are 12, 11 and 13, totalling 36. Exactly one count rises by 10. Neither 15 nor 60 can be another count, so the only double is 22 mangoes and 11 pears. There are 13 bananas.", "芒果、梨、香蕉至少分别有12、11、13个，总共36个，所以只有一种再加10。其余个位都不可能组成与30成倍数关系的15或60。只有22个芒果是11个梨的两倍，香蕉是13个。"),
      [line(775,909,538),line(775,907,598),box(770,605,913,634)], [math("46−(12+11+13)=10"),math("22=2×11")], fruit, null,
      [label("2",773,536),label("1",773,595),label("1",773,626)])
  ]);
  const scales=[501,899,419,144];
  add(24,[497,852,427,304],[
    step(tr("더 무거운 쪽이 아래에 놓임", "Read the lower side of each scale", "看每架天平较低的一端"),
      tr("왼쪽 저울은 빨간 네모 쪽이 낮으므로 네모 하나는 별 두 개보다 무겁습니다. 오른쪽에서는 초록 원 쪽이 낮으므로 네모 세 개가 원 두 개보다 가볍습니다.", "On the left scale the red square is lower, so it weighs more than two stars. On the right scale the circles are lower, so two circles weigh more than three squares.", "左边天平的红方块一端较低，所以一块红方块比两颗星重。右边天平的绿圆一端较低，所以两个绿圆比三个红方块重。"),
      [path([531,1009],[666,960]),path([748,957],[891,1007]),ring(531,981,13),box(869,970,914,997)], [], scales),
    step(tr("정수 무게의 아래와 위 한계", "Find bounds for the square’s weight", "确定方块质量的上下限"),
      tr("별은 최소 1 kg이어서 네모는 2 kg보다 무겁습니다. 원은 최대 5 kg이어서 네모 세 개는 10 kg보다 가볍습니다. 네모가 4 kg 이상이면 세 개가 12 kg 이상입니다. 따라서 네모는 3 kg입니다. 별 1 kg, 원 5 kg이면 두 저울에 맞습니다.", "A star is at least 1 kg, so a square is heavier than 2 kg. A circle is at most 5 kg, so three squares weigh less than 10 kg. At 4 kg each, three would weigh at least 12 kg. The square must weigh 3 kg. Stars of 1 kg and circles of 5 kg satisfy both scales.", "一颗星至少1千克，所以一块方块超过2千克。一个圆最多5千克，所以三个方块不到10千克。若每块至少4千克，三个就至少12千克。因此每块重3千克；星重1千克、圆重5千克符合两架天平。"),
      [ring(530,981,13),box(725,901,775,944),box(869,970,914,997)], [math("2×1<3"),math("3×3<2×5")], scales)
  ]);

  window.GFIELDKangaroo2025Grade34Board=Object.freeze(lessons);
})(window);
