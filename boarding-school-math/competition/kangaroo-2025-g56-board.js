(function (window) {
  "use strict";

  const practiceBank = window.GFIELDKangarooPaperPractice;
  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const pt = value => Number((value * 612 / 986).toFixed(2));
  const path = (...points) => points.map(([x, y], index) => `${index ? "L" : "M"}${pt(x)} ${pt(y)}`).join(" ");
  const box = (left, top, right, bottom) => path([left, top], [right, top], [right, bottom], [left, bottom], [left, top]);
  const under = (left, right, y) => path([left, y], [right, y]);
  const dot = (x, y) => box(x - 7, y - 7, x + 7, y + 7);
  const option = (x, y, width = 76) => box(x - 5, y - 15, x + width, y + 8);
  const math = expression => expression.match(/\d+(?:\.\d+)?|[A-Za-z]+|[^\s]/gu).map(token => {
    if (/^\d/u.test(token)) return `<mn>${token}</mn>`;
    if (/^[A-Za-z]+$/u.test(token)) return `<mi>${token}</mi>`;
    return `<mo>${{ "<": "&lt;", ">": "&gt;" }[token] || token}</mo>`;
  }).join("");
  const fraction = (numerator, denominator) => `<mfrac><mn>${numerator}</mn><mn>${denominator}</mn></mfrac>`;
  const step = (title, text, marks, ink = [], table = null) => ({ title, text, marks, math: ink, table, showOnlyStepMath: true });
  const cellTable = (caption, columns, rows, marked = []) => ({ caption, columns, rows, marked });
  function practiceGrid(grid) {
    if (!grid) return null;
    const shapes = [];
    grid.forEach((row,y) => Array.from(row).forEach((value,x) => {
      shapes.push(["rect", { x:x*26+1, y:y*26+1, width:26, height:26, stroke:"#566274", fill:value==="#" ? "#566274" : "white" }]);
      if (/\d/u.test(value)) shapes.push(["text", { x:x*26+14, y:y*26+19, "text-anchor":"middle", "font-size":16, fill:"#182230" }, value]);
    }));
    return { viewBox:[0,0,grid[0].length*26+2,grid.length*26+2], shapes,
      label: tr("유사문제 격자", "Practice grid", "相似题方格图") };
  }
  const workbook = {};
  function add(number, frame, steps) {
    const lesson = practiceBank.referenceFor(2025, "5-6", number);
    workbook[number] = {
      title: lesson.title, hint: lesson.hint, page: practiceBank.sourcePageFor(2025, "5-6", number),
      crop: frame.map(pt), steps,
      practice: { question: lesson.prompt, answer: String(lesson.answer), solution: lesson.solution, hint: lesson.hint, diagram: practiceGrid(lesson.grid) }
    };
  }

  add(1, [54, 354, 431, 344], [
    step(tr("빈칸으로 이어지는 선 찾기", "Trace the interrupted lines", "找出伸入空缺的线"),
      tr("빈칸 네 변에서 끊긴 선을 찾으세요. 선 끝은 네 변의 중앙으로 들어오고, 빈칸 바로 왼쪽에서도 같은 무늬가 반복됩니다.", "Locate the lines that end at the four sides of the gap. They meet the midpoints, as they do in the identical part directly to the left.", "找出空缺四边中点处断开的线。空缺左边紧邻的位置也重复着同一个图案。"),
      [box(341, 453, 393, 505), box(294, 453, 343, 503)]),
    step(tr("네 변과 안쪽 무늬 맞추기", "Match the edges and the inner pattern", "核对四边和内部的图案"),
      tr("왼쪽에 반복된 부분은 중앙 마름모의 네 꼭짓점에서 위·아래·왼쪽·오른쪽으로 선이 이어집니다. 이 연결을 모두 살리는 조각은 B입니다.", "In the repeated section, the four vertices of the inner diamond connect upwards, downwards, left and right. Only piece B keeps all four connections.", "重复图案中，菱形四个顶点的线分别向上、下、左、右延伸。只有B能接上全部四条线。"),
      [path([366,453],[366,468],[379,479],[366,491],[353,479],[366,468]), path([341,479],[353,479]), path([379,479],[393,479]), path([366,491],[366,505]), box(244,580,301,636)])
  ]);
  add(2, [54, 727, 436, 416], [
    step(tr("반대편에서 보는 좌우", "Swap left and right", "从背面看，左右互换"),
      tr("벽 반대편으로 가면 같은 블록의 높이는 그대로이고 좌우 위치는 바뀝니다. 가장 오른쪽 숫자 5가 반대편의 맨 왼쪽으로 갑니다.", "From the other side, each block stays at the same height but shifts to its reflected left–right position. The rightmost 5 is now on the far left.", "从墙的另一侧看，方块的高度不变，左右位置互换。最右边的5移到最左边。"),
      [box(444,730,484,792), box(105,891,146,950)]),
    step(tr("숫자 모양도 좌우로 뒤집기", "Reflect each digit as well", "每个数字的形状也要左右翻转"),
      tr("숫자의 순서가 바뀔 뿐 아니라 5 안의 왼쪽과 오른쪽도 뒤집힙니다. 0의 세로 대칭은 유지됩니다. 네 숫자의 모양을 차례로 맞추면 B입니다.", "The order reverses and the shape of the 5 also reflects. The 0 remains vertically symmetric. Checking the four shapes in that order gives B.", "数字的顺序反过来，5的图案本身也左右翻转，0仍然竖直对称。逐个核对四个数字，选B。"),
      [box(102,890,267,951)])
  ]);
  add(3, [498, 318, 432, 262], [
    step(tr("오른쪽 덮개를 접은 자리", "Fold the right flap", "先向内折右边的纸片"),
      tr("오른쪽 점선을 기준으로 구멍을 대칭이동하면 위·아래 줄에서는 오른쪽 열, 가운데 줄에서는 왼쪽과 가운데 열이 보입니다.", "Reflect the holes across the right fold line. They uncover the right column in the top and bottom rows, and the left and middle columns in the middle row.", "把右边的孔沿右侧虚线对折。上、下两行各露出右列，中间一行露出左列和中列。"),
      [dot(734,459), dot(693,486), dot(713,486), dot(734,514)]),
    step(tr("겹치는 구멍만 남기기", "Keep only the overlapping holes", "只保留两层重合的孔"),
      tr("왼쪽 덮개는 가운데 줄의 왼쪽과 가운데, 위·아래 줄의 왼쪽만 엽니다. 양쪽 덮개의 구멍이 겹치는 수는 가운데 줄의 3과 5입니다.", "The left flap exposes the left and middle positions in the centre row and only the left position above and below. The two flaps therefore share only the centre-row holes over 3 and 5.", "左边折过来后，中间行露出左列和中列，上下两行只露出左列。两张纸的孔只在中间行的3和5处重合。"),
      [dot(693,486), dot(713,486), option(840,567,43)], [math("3+5=8")])
  ]);
  add(4, [498, 615, 432, 141], [
    step(tr("한 면에서 온전한 칸과 반 칸", "Count one face", "在一个面上数整块和半块"),
      tr("정면 한가운데 회색 정사각형 하나는 온전합니다. 둘레에 걸쳐 보이는 네 회색 삼각형은 각각 정사각형의 반입니다.", "On the front face, the central grey square is whole. The four grey triangles along the edges are each half a square.", "正面的中央有一个完整的灰色正方形。沿边的四个灰色三角形各是半个正方形。"),
      [path([825,638],[890,650],[890,719],[825,709],[825,638]), path([840,679],[859,659],[875,680],[859,699],[840,679])], [math("1+4×")+fraction(1,2)+math("=3")]),
    step(tr("같은 무늬가 있는 여섯 면", "Use all six identical faces", "六个面的图案相同"),
      tr("한 면의 회색 넓이는 정사각형 3개와 같습니다. 여섯 면의 넓이를 합하면 회색 정사각형 18개입니다.", "The shading on one face has the area of three grey squares. Across all six faces that gives 18 grey squares.", "一个面上的涂色面积等于3个灰色正方形。六个面合计等于18个灰色正方形。"),
      [option(618,715,50)], [math("6×3=18")])
  ]);
  add(5, [498, 789, 432, 354], [
    step(tr("겹친 자리에서 앞뒤를 찾기", "Use the overlaps to order the toppings", "用重叠关系判断先后"),
      tr("흰 양파 고리는 토마토를 덮고, 검은 올리브는 양파 고리를 덮습니다. 피자 아래쪽에서는 버섯이 검은 올리브 위에 있습니다.", "An onion ring covers tomato, a black olive covers the ring, and near the bottom a mushroom covers a black olive.", "洋葱圈盖在番茄上，黑橄榄盖住洋葱圈。披萨下方的蘑菇又盖住了一颗黑橄榄。"),
      [box(792,871,833,903), box(846,929,870,957)]),
    step(tr("아래에서 세 번째", "Count from the bottom", "从最下面数第三种"),
      tr("고추가 버섯 위에 놓이므로 토마토, 양파, 검은 올리브, 버섯, 고추 순서입니다. 세 번째 재료는 검은 올리브입니다.", "A chilli covers a mushroom. The order is tomato, onion, black olive, mushroom, chilli, so black olives came third.", "辣椒盖在蘑菇上。顺序是番茄、洋葱、黑橄榄、蘑菇、辣椒，所以第三种是黑橄榄。"),
      [box(884,874,914,908)])
  ]);
  add(6, [54, 83, 434, 275], [
    step(tr("위쪽 다섯 출구로 나누기", "Split the water among five outlets", "把水平均分给五个出口"),
      tr("위 통의 같은 다섯 출구로 10 L가 나뉩니다. 출구 하나에서 2 L씩 나오며, 왼쪽 세 출구의 물은 가운데 받침에 모입니다.", "The five identical outlets share 10 L equally. Each releases 2 L. The three on the left feed the middle trough.", "上方水箱的五个相同出口平分10升水，每个流出2升。左边三个出口的水流入中间槽。"),
      [under(197,278,187), dot(306,183), dot(340,183)], [math("10÷5=2"),math("3×2=6")]),
    step(tr("아래 통에 닿는 물만 더하기", "Add the streams that reach B", "只加流入B的两股水"),
      tr("가운데 받침의 물 6 L는 두 출구로 나뉘어 오른쪽의 3 L만 B로 들어갑니다. 위에서 네 번째 출구의 2 L도 B로 바로 떨어집니다.", "The middle trough splits its 6 L in two; only the right-hand 3 L reaches B. The fourth upper outlet sends another 2 L straight into B.", "中间槽的6升水由两个出口平分，只有右边的3升流入B。上方第四个出口的2升也直接流入B。"),
      [path([254,231],[254,286]), path([306,185],[306,286]), box(237,264,324,299)], [math("6÷2+2=5")])
  ]);
  add(7, [54, 368, 434, 322], [
    step(tr("한 바퀴를 덜어 내기", "Remove a full turn", "去掉一整周"),
      tr("여섯 칸을 한 칸씩 돌리면 여섯 번 만에 원래 그림이 됩니다. 여덟 번은 한 바퀴와 두 칸입니다.", "Six one-sector rotations return the sheet to its start. Eight rotations therefore mean one full turn and two more sectors.", "每次转一格，六次刚好回到原位。八次就是一整周再转两格。"),
      [box(172,469,246,538), box(298,470,370,537)], [math("8=6+2")]),
    step(tr("회색 칸을 시계 방향으로 두 칸", "Move each shaded sector two steps clockwise", "将涂色格顺时针移两格"),
      tr("출발 그림에서 위왼쪽 진한 칸은 위오른쪽으로, 아래의 진한 칸은 위왼쪽으로 옮깁니다. 오른쪽의 연한 칸은 왼쪽 아래로 옵니다. 보기 A와 같습니다.", "The dark upper-left sector moves to the upper right, and the dark bottom sector moves to the upper left. The light sector on the right moves to the lower left. This matches A.", "左上深色格移到右上，底部深色格移到左上。右侧浅色格移到左下，对应A。"),
      [box(104,554,178,620), dot(120,572), dot(158,573), dot(123,596)])
  ]);
  add(8, [54, 698, 434, 216], [
    step(tr("왼쪽부터 가능한 가장 작은 가격", "Find the lowest possible prices in order", "按顺序找最低可填价格"),
      tr("3.70 다음의 □.30은 적어도 4.30입니다. 그다음 □.60은 적어도 4.60이고, 바로 다음 □.50은 적어도 5.50입니다.", "After 3.70, □.30 is at least 4.30. The following □.60 is at least 4.60, so the next □.50 is at least 5.50.", "3.70之后的□.30至少是4.30，接着的□.60至少是4.60，再下一项□.50至少是5.50。"),
      [box(433,744,477,835)], [math("3.70<4.30<4.60<5.50")]),
    step(tr("마지막 가격에서 거꾸로 확인", "Use the last price to check backwards", "从末项倒推核对"),
      tr("□.10은 5.50보다 크고 6.80보다 작아야 하므로 6.10입니다. 6.10 바로 앞의 □.50은 5.50으로 정해집니다.", "The □.10 price is above 5.50 and below 6.80, so it is 6.10. That fixes the preceding □.50 at 5.50.", "□.10比5.50大、比6.80小，所以是6.10。紧挨在它前面的□.50只能是5.50。"),
      [box(431,810,478,886), option(165,866,61)], [math("5.50<6.10<6.80")])
  ]);
  add(9, [54, 927, 432, 235], [
    step(tr("이미 정해진 등수부터 쓰기", "Fill the places you know", "先填已经确定的名次"),
      tr("아리아는 3등, 비엘은 6등이고 어니스트는 비엘 바로 앞인 5등입니다. 파티마는 3등과 5등 사이, 곧 4등입니다.", "Aria is third. Biel is sixth, so Ernest, immediately ahead, is fifth. Fatima is between third and fifth, so she is fourth.", "阿莉娅第三，比尔第六，紧挨在比尔前面的欧内斯特第五。法蒂玛在第三和第五之间，所以是第四。"),
      [under(104,255,969), under(102,411,997), under(103,409,1027)], [math("3,4,5,6")]),
    step(tr("남은 1등과 2등", "Place the last two runners", "排出剩下的第一和第二"),
      tr("남은 두 자리는 디아나와 찰스의 것입니다. 결승 직전 디아나가 찰스를 앞질렀으므로 디아나가 1등입니다.", "Only Diana and Charles remain. Diana passed Charles just before the finish, so she won.", "剩下的两个名次属于黛安娜和查尔斯。到达终点前黛安娜超过查尔斯，所以黛安娜第一。"),
      [under(103,449,1060), option(359,1114,85)])
  ]);
  add(10, [498, 84, 432, 207], [
    step(tr("선반 하나의 목표 권수", "Work out how many books belong on a shelf", "求每层最后应有的本数"),
      tr("책은 모두 39권입니다. 세 선반에 같은 수로 놓으면 선반마다 13권이어야 합니다.", "There are 39 books altogether. Sharing equally across the three shelves gives 13 books per shelf.", "一共有39本书，平均放在三层，每层应有13本。"),
      [under(746,919,119), under(746,919,154), under(746,919,188)], [math("(17+15+7)÷3=13")]),
    step(tr("가운데 선반에서 넘치는 두 권", "Move the middle shelf’s two extra books", "把中层多出的两本移走"),
      tr("윗선반은 4권, 가운데는 2권이 남고, 맨 아래에는 6권이 부족합니다. 남는 책을 바로 맨 아래로 옮겨야 옮기는 횟수가 가장 적습니다.", "The top shelf has four extra books and the middle shelf has two. The bottom shelf needs six. Sending each surplus straight to the bottom uses the fewest moves.", "上层多4本，中层多2本，下层缺6本。把多出的书直接移到下层，移动本数最少。"),
      [box(744,120,922,157), path([735,141],[735,176],[747,176]), option(597,282,47)], [math("15−13=2")])
  ]);
  const cells = (left, top, size, coordinates) => coordinates.map(([x,y]) =>
    box(left + x*size + 2, top + y*size + 2, left + (x+1)*size - 2, top + (y+1)*size - 2));

  add(11, [498, 354, 432, 151], [
    step(tr("같은 시간에 간 거리 비교", "Compare distances in the same time", "比较同一段时间内的路程"),
      tr("첫째가 도착할 때까지 둘째는 전 거리의 4분의 1, 셋째는 5분의 1을 갑니다. 둘째의 속력은 그대로이므로 결승점까지 이 시간의 4배가 걸립니다.", "By the time the first turtle finishes, the second has covered one quarter and the third one fifth of the course. At constant speed, the second needs four such intervals to finish.", "第一只到达时，第二只走了全程的四分之一，第三只走了五分之一。速度不变，第二只要用这样的四段时间走完全程。"),
      [under(697,785,414), under(698,743,433)], [math("4×")+fraction(1,4)+math("=1")]),
    step(tr("셋째가 간 거리와 남은 거리", "Find the third turtle’s remaining distance", "求第三只还剩多少路程"),
      tr("같은 네 구간 동안 셋째는 전 거리의 5분의 4, 곧 8 km를 갑니다. 결승점까지 2 km가 남습니다.", "Over those four intervals the third turtle covers four fifths, or 8 km. Its remaining distance is 2 km.", "同样的四段时间内，第三只走了全程的五分之四，也就是8千米，还剩2千米。"),
      [option(597,493,81)], [math("10×")+fraction(4,5)+math("=8"), math("10−8=2")])
  ]);
  add(12, [498, 514, 432, 156], [
    step(tr("아래 빈칸의 범위부터 구하기", "Bound the lower blank first", "先确定下面空格的范围"),
      tr("6에서 아래 빈칸, 위 빈칸, 14까지 세 번 올라갑니다. 한 번에 2 이상 늘어야 하므로 아래 빈칸은 8 이상이고, 위쪽 두 간격을 남기려면 10 이하입니다.", "From 6 to the lower blank, upper blank and 14 are three steps. Each is at least 2, so the lower blank is at least 8 and at most 10.", "从6到下面空格，再到上面空格，最后到14，共上升三次。每次至少加2，所以下面空格在8至10之间。"),
      [box(899,525,922,624)], [math("6+2=8"),math("14−2−2=10")]),
    step(tr("아래 수마다 위 수의 선택 세기", "Count upper choices for each lower value", "逐一数出上面空格的选法"),
      tr("위 빈칸은 12 이하여야 합니다. 아래가 8이면 위는 10·11·12, 아래가 9이면 위는 11·12, 아래가 10이면 위는 12만 가능합니다.", "The upper blank is at most 12. For lower values 8, 9 and 10, the upper choices are respectively 10–12, 11–12 and just 12.", "上面空格不能超过12。下面分别填8、9、10时，上面可填10至12、11至12、只有12。"),
      [box(898,549,922,600), option(727,657,42)], [math("3+2+1=6")])
  ]);
  add(13, [498, 681, 430, 235], [
    step(tr("색칠한 조각을 전체 조각과 비교", "Compare shaded sectors with all sectors", "用涂色格数除以总格数"),
      tr("모든 조각의 크기가 같은 원판 안에서만 조각 수를 바로 셀 수 있습니다. 원판별로 색칠한 수를 분자에, 전체 조각 수를 분모에 씁니다.", "Count equally sized sectors within each wheel. For every wheel, write the shaded count over the total count.", "每个转盘内的格子大小相同。把涂色格数写在分子，总格数写在分母。"),
      [box(509,790,576,862), box(590,790,657,862), box(670,790,737,862), box(749,790,816,862), box(829,790,896,862)],
      [fraction(2,8)+math(",")+fraction(2,10)+math(",")+fraction(1,6)+math(",")+fraction(2,12)+math(",")+fraction(1,7)]),
    step(tr("4분의 1과 비교하기", "Compare each probability with one quarter", "逐个与四分之一比较"),
      tr("첫째는 8조각 중 2개이므로 4분의 1입니다. 나머지 원판에서는 전체 조각 수가 색칠 조각 수의 4배보다 커서 4분의 1보다 작습니다.", "Wheel 1 shades 2 out of 8, exactly a quarter. For each other wheel, the total is more than four times its shaded count, so its chance is below a quarter.", "第1个转盘8格中有2格涂色，正好是四分之一。其余转盘的总格数都超过涂色格数的4倍，因此都小于四分之一。"),
      [box(509,790,576,878), option(516,908,42)], [fraction(2,8)+math("=")+fraction(1,4)])
  ]);
  const board14 = coordinates => cells(841, 940, 16.6, coordinates);
  add(14, [498, 932, 430, 217], [
    step(tr("A를 대각선으로 놓기", "Fit A along the diagonal", "把A沿对角线放入"),
      tr("A는 오른쪽 위 모서리부터 왼쪽 아래 방향으로 흰 칸 네 곳에 맞습니다.", "A fits across four white cells diagonally down from the top right.", "A从右上角朝左下沿对角线，正好占据四个白格。"),
      [...board14([[1,3],[2,2],[3,1],[4,0]])]),
    step(tr("B를 옆으로 돌리기", "Turn B sideways", "把B转向侧面"),
      tr("B를 4분의 1바퀴 돌리면 위쪽 흰 칸에 맞습니다. 톡 튀어나온 칸은 둘째 줄의 넷째 칸입니다.", "A quarter-turn of B fits the upper white cells. Its tip goes in row 2, column 4.", "B转四分之一圈后可以放进上部的白格，突出的格落在第2行第4列。"),
      [...board14([[1,0],[1,2],[2,0],[2,2],[3,1]])]),
    step(tr("C를 세로로 놓기", "Fit C vertically", "把C竖着放入"),
      tr("C는 세로로 놓아 3열과 4열을 번갈아 채웁니다.", "Turn C vertically so it alternates between columns 3 and 4.", "把C竖放，交替占据第3和第4列。"),
      [...board14([[2,0],[2,2],[2,4],[3,1],[3,3]])]),
    step(tr("E의 가운데 세 칸 놓기", "Fit the straight run of E", "放好E中间的三格"),
      tr("E의 가운데 세 칸은 4열 가운데에 놓입니다. 양끝은 5열 위쪽과 3열 아래쪽에 들어갑니다.", "E uses the middle three cells of column 4. The ends go at the top of column 5 and the bottom of column 3.", "E中间连续三格落在第4列中央，两端落在第5列最上和第3列最下。"),
      [...board14([[2,4],[3,1],[3,2],[3,3],[4,0]])]),
    step(tr("D의 양끝을 놓을 줄 찾기", "Test both orientations of D", "检验D横放和竖放"),
      tr("D를 가로로 두면 양끝이 들어가는 줄은 2행뿐입니다. 가운데 꺾인 칸은 위로는 밖, 아래로는 검은 칸에 닿습니다. 세로로 두면 양끝이 들어가는 3열에서 가운데 칸이 좌우 모두 검은 칸에 닿습니다.", "With D horizontal, only row 2 has both end cells white. Its middle point lands either outside the grid or on black. With D vertical, only column 3 has both ends white, and either middle point is black.", "D横放时，只有第2行两端都是白格；中间尖点向上会出界，向下落在黑格。竖放时，只有第3列两端都是白格，而尖点向左或向右都落在黑格。"),
      [...board14([[0,1],[4,1],[2,3],[2,0],[2,4],[0,2],[4,2]])])
  ]);

  add(15, [54, 84, 433, 260], [
    step(tr("누적 기록에서 한 사람의 기록 빼기", "Subtract consecutive stopwatch readings", "用相邻的累计时间相减"),
      tr("시계는 각 선수가 끝날 때까지 흐른 전체 시간을 보여 줍니다. 둘째의 기록은 4분 7초에서 첫째까지의 2분 8초를 빼서 구합니다.", "The stopwatch shows the total elapsed time at each finish. For the second swimmer, subtract 2 min 8 s from 4 min 7 s.", "秒表显示每位泳手游完时的累计时间。第二位的用时要用4分7秒减去2分8秒。"),
      [box(71,207,129,268),box(157,207,214,268)], [math("247−128=119")]),
    step(tr("다섯 구간의 시간 비교", "Compare the five individual times", "比较五段各自的用时"),
      tr("차례대로 128초, 119초, 123초, 115초, 118초입니다. 넷째는 8분 5초에서 6분 10초를 뺀 115초로 가장 짧습니다.", "The individual times are 128, 119, 123, 115 and 118 seconds. The fourth is fastest, taking 115 seconds from 6 min 10 s to 8 min 5 s.", "依次相减得到128、119、123、115、118秒。第四位从6分10秒游到8分5秒，用了115秒，最短。"),
      [box(243,207,300,269),box(331,207,388,269)], [math("485−370=115")])
  ]);
  add(16, [54, 350, 433, 258], [
    step(tr("자르기 전 정사각형부터 구하기", "Recover the original square", "先求出原正方形"),
      tr("남은 넓이 9와 잘라 낸 넓이 16을 합치면 원래 넓이는 25입니다. 따라서 한 변은 5 cm입니다.", "The remaining area is 9 and the offcuts total 16, giving 25 square centimetres originally. The original side is 5 cm.", "剩余面积9加剪去的16，得到原来的面积25平方厘米，所以原边长为5厘米。"),
      [box(149,445,266,560)], [math("9+16=25"),math("5×5=25")]),
    step(tr("잘린 모서리와 새로 생긴 변 비교", "Compare removed and new edges", "比较去掉的边和新露出的边"),
      tr("모서리 하나를 자르면 바깥쪽의 같은 길이 두 조각이 없어지고, 안쪽에 같은 길이 두 조각이 생깁니다. 둘레는 원래 정사각형과 같아 20 cm입니다.", "Each cut replaces two outside lengths with two inside lengths of the same size. The perimeter stays equal to the original square’s perimeter, 20 cm.", "每剪掉一个角，外侧少掉两段，内侧新露出两段同样长的边。周长仍等于原正方形的周长，为20厘米。"),
      [path([150,445],[196,445],[196,491],[150,491],[150,445]),path([298,491],[344,491],[344,445],[367,445],[367,491],[412,491])], [math("4×5=20")])
  ]);
  add(17, [54, 617, 433, 312], [
    step(tr("가려진 숫자의 최솟값과 최댓값", "Bound the hidden digit sums", "确定被遮住数位的和的范围"),
      tr("가려진 한 자리에는 0부터 9까지 올 수 있습니다. 왼쪽과 오른쪽 자릿수 합의 범위가 서로 겹치는지 보세요.", "Each hidden digit can be any value from 0 to 9. Check whether the two possible digit-sum ranges overlap.", "被遮住的一位可以是0到9。比较同一张卡片上两个数字和的取值范围是否相交。"),
      [box(103,720,264,924)], [],cellTable(tr("자릿수의 합", "Digit sums", "各位数字之和"),["","←","→"],[["A","12","2–11"],["B","13–22","2–11"],["C","19","1–19"],["D","4","6–24"],["E","21","2–20"]],[2])),
    step(tr("두 합이 19가 되는 카드", "Find the card where both sums can be 19", "找出两边都能等于19的卡片"),
      tr("C에서 왼쪽 982의 자릿수 합은 19입니다. 오른쪽의 가려진 두 자리를 모두 9로 채우면 자릿수 합이 19로 같아집니다.", "On card C, 982 has digit sum 19. The other number also has digit sum 19 if both hidden digits are 9.", "C卡左边982的各位数字之和是19。右边被遮住的两位都填9，和也等于19。"),
      [box(104,803,262,844)], [math("9+8+2=1+9+9=19")])
  ]);
  add(18, [54, 936, 433, 210], [
    step(tr("전체를 두 부분으로 나누어 세기", "Count the vertical block and the side arm", "分成竖块和右边的伸出部分来数"),
      tr("세로로 긴 두 열은 10칸, 맨 아래에서 오른쪽으로 더 나온 부분은 2칸입니다. 절반은 6칸이므로, 오른쪽 2칸과 함께 왼쪽에서 4칸의 넓이를 만들면 됩니다.", "The tall block contains 10 squares and the remaining arm contains two. Half is six, so the area below the new line needs four squares inside the tall block plus the two on the right.", "左侧长方形有10格，右侧伸出2格。总面积的一半是6格，因此分割线下方在左块内应有4格，再加右边的2格。"),
      [box(365,944,424,1091),box(425,1062,483,1091)], [math("(10+2)÷2=6")]),
    step(tr("넓이가 4가 되는 삼각형", "Make a triangle of area four", "作面积为4的三角形"),
      tr("삼각형의 가로 밑변은 2칸입니다. 넓이가 4칸이 되려면 높이가 4칸이어야 합니다. 밑변에서 4칸 위에 있는 E를 S와 이으면 됩니다.", "The horizontal base is two squares. Area four requires a height of four squares. Point E is four squares above the base, so join it to S.", "三角形的水平底边为2格，面积要等于4格，高就必须是4格。E在底边上方4格，把E与S连接。"),
      [path([365,1091],[425,1091],[425,973],[365,1091])], [math("2×4÷2+2=6")])
  ]);
  const zeros19 = coordinates => cells(815, 91, 27.5, coordinates);
  add(19, [498, 83, 433, 200], [
    step(tr("한 줄마다 0을 하나씩", "Place one zero on each line", "每条线上恰有一个0"),
      tr("네 칸의 합이 3이면 1이 세 개, 0이 한 개입니다. 이미 있는 0은 두 번째 행, 세 번째 열, 오른쪽 위에서 왼쪽 아래로 가는 대각선의 0을 정합니다.", "Four entries summing to three contain exactly one zero. The given zero fills that job in row 2, column 3 and the diagonal from top right.", "四格的和是3，其中必有三个1和一个0。已给的0占据第2行、第3列以及从右上到左下的对角线。"),
      [...zeros19([[2,1]]),path([918,97],[820,195])], [math("1+1+1+0=3")]),
    step(tr("나머지 대각선에서 두 경우", "Test both choices on the other diagonal", "检验另一条对角线的两种放法"),
      tr("다른 대각선의 0은 왼쪽 위 또는 오른쪽 아래입니다. 왼쪽 위에 두면 물음표의 0은 3행 오른쪽과 4행 둘째 칸입니다. 오른쪽 아래에 두면 1행 둘째 칸과 3행 왼쪽입니다. 어느 쪽이든 물음표에는 1이 두 개입니다.", "The other diagonal’s zero is at top left or bottom right. In the first case, the marked zeros are row 3 right and row 4 second. In the second, they are row 1 second and row 3 left. Either way the four marked cells contain two ones.", "另一条对角线的0只能在左上或右下。放左上时，问号中的0在第3行最右和第4行第2格；放右下时，在第1行第2格和第3行最左。两种放法都有两个问号是1。"),
      [...zeros19([[1,0],[0,2],[3,2],[1,3]])], [math("1+1+0+0=2")])
  ]);
  add(20, [498, 300, 433, 333], [
    step(tr("가장 큰 가운데 수", "Maximise the middle number", "让中间数尽可能大"),
      tr("가운데 수보다 큰 수가 하나 더 필요하므로 백의 자리 최댓값은 8입니다. 십의 자리와 일의 자리는 아직 쓰지 않은 가장 큰 7과 6을 씁니다. 나머지 자릿수로 더 작은 수와 더 큰 수를 하나씩 만들 수 있습니다.", "One number must still exceed the middle, so its hundreds digit is at most 8. Use 7 and 6 as its tens and units. The remaining digits can make a smaller and a larger number.", "还须有一个数比中间数大，因此中间数的百位最大为8。十位和个位依次取剩下的7、6。余下数字可以组成一小一大两个数。"),
      [box(681,488,749,551)], [math("123<876<945")]),
    step(tr("가장 작은 가운데 수와 차", "Minimise the middle number and subtract", "求最小中间数，再相减"),
      tr("가운데보다 작은 세 자리 수도 필요하므로 백의 자리는 적어도 2입니다. 남은 가장 작은 3과 4를 붙여 234를 만들 수 있습니다. 두 가운데 수의 차를 구합니다.", "One three-digit number must be smaller, so the hundreds digit is at least 2. The smallest remaining tens and units digits, 3 and 4, give 234. Subtract the two middle numbers.", "还须有一个三位数比它小，所以百位至少为2。十位和个位依次取最小的3、4，得到234。再求两个中间数的差。"),
      [box(681,488,749,551),option(516,598,62)], [math("156<234<789"),math("876−234=642")])
  ]);
  add(21, [498, 696, 433, 414], [
    step(tr("사과가 될 수 있는 과일", "Find every fruit that became an apple", "找出全部变成苹果的水果"),
      tr("원래 사과는 다른 과일로 바뀝니다. 새 사과 15개는 처음의 바나나 9개와 배 6개를 전부 바꿔야 만들 수 있습니다.", "The original apples must change into other fruit. The 15 new apples require all nine original bananas and all six pears.", "原来的苹果必须变成其他水果。新的15个苹果只能由原来全部9根香蕉和6个梨变成。"),
      [box(677,853,808,939),box(617,969,672,1057)], [math("9+6=15")]),
    step(tr("마지막 바나나의 출처", "Trace the final bananas back to their source", "追溯最后的香蕉来自哪里"),
      tr("원래 바나나와 배가 모두 사과가 되었으므로, 마지막의 바나나 7개는 모두 처음의 사과에서 왔습니다.", "With all original bananas and pears turned into apples, the seven final bananas must all come from the original apples.", "原来的香蕉和梨都变成了苹果，因此最后的7根香蕉全由原来的苹果变成。"),
      [box(619,847,676,939),box(677,979,748,1057),option(840,1099,46)], [math("7+3=10")])
  ]);
  add(22, [54, 82, 432, 157], [
    step(tr("밑면 전체와 위쪽 가운데를 잇기", "Look at the larger triangle together", "先看包含涂色部分的大三角形"),
      tr("정사각형의 아래쪽 변과 위 변의 중점을 이으면 큰 삼각형이 됩니다. 밑변과 높이가 모두 10 cm입니다.", "The bottom side and the midpoint of the top side form a large triangle. Its base and height are both 10 cm.", "用正方形底边和上边中点组成一个大三角形，底和高都是10厘米。"),
      [path([402,173],[443,91],[484,173],[402,173])], [math("10×10÷2=50")]),
    step(tr("아래쪽 흰 삼각형 빼기", "Subtract the white triangle", "减去下方空白三角形"),
      tr("큰 삼각형 안의 흰 삼각형은 밑변이 10 cm이고, 꼭짓점이 정사각형의 중심이라 높이는 5 cm입니다. 큰 삼각형에서 이 부분을 빼면 25 cm²입니다.", "The unshaded triangle inside has base 10 cm and height 5 cm because its tip is at the square’s centre. Subtracting its area leaves 25 square centimetres.", "大三角形内未涂色的三角形底为10厘米，顶点在正方形中心，所以高为5厘米。相减得25平方厘米。"),
      [path([402,173],[443,132],[484,173],[402,173]),path([443,132],[443,172])], [math("50−10×5÷2=25")])
  ]);
  const grid23 = coordinates => cells(402, 256, 20.5, coordinates);
  add(23, [54, 251, 433, 123], [
    step(tr("가로세로로 긴 조각이 가능한지 보기", "Rule out straight strips", "排除直条形分法"),
      tr("일자 조각이라면 오른쪽 위 칸은 맨 위 줄에서 왼쪽 두 칸과 묶입니다. 그러면 왼쪽 위는 세로, 왼쪽 아래는 가로로 묶여야 합니다. 그 뒤 둘째 줄 가운데 칸을 포함하는 일자 세 칸을 만들 수 없습니다.", "For straight pieces the top right forces a horizontal strip. The unused top left then forces a vertical strip, and the unused bottom left forces a horizontal one. The second-row middle cells left over can no longer form a strip.", "若用直条，右上角只能与左边两格成一条。余下左上角只能竖放，左下角只能横放。这样第二行中间剩下的格无法再组成三格直条。"),
      [...grid23([[1,0],[2,0],[3,0],[0,0],[0,1],[0,2],[0,3],[1,3],[2,3]])]),
    step(tr("모서리부터 ㄱ자 조각 맞추기", "Fit the L-shaped pieces from the corners", "从角落放入L形的三格拼块"),
      tr("맨 오른쪽 위 칸은 왼쪽과 그 아래 칸에 붙이는 방법뿐입니다. 남은 칸에서 모서리부터 가능한 ㄱ자 세 칸을 시험합니다. 남는 칸 없이 맞는 배치에서 별은 E와 같은 조각입니다.", "At the top right, the L must include the square to its left and the square immediately beneath that. Test the remaining L placements starting at the corners. In the complete tiling the star shares a piece with E.", "右上格只能与它左边一格及该格正下方一格组成L形。再从角落尝试余下的L形放法。唯一能铺满的放法中，星号与E在同一块。"),
      [path([424,277],[442,277],[442,298],[463,298],[463,317],[424,317],[424,277]),
        path([445,257],[483,257],[483,276],[464,276],[464,296],[445,296],[445,257])])
  ]);
  add(24, [54, 383, 433, 217], [
    step(tr("참말을 한 날부터 제외하기", "Check whether the first reply can be true", "先判断第一句能否为真"),
      tr("‘오늘은 토요일’이 참이라면 실제로 토요일입니다. 그런데 토요일에는 언제나 거짓말을 하므로, 이날의 대답 두 개는 모두 거짓입니다.", "If ‘Today is Saturday’ were true, the day would be Saturday, when Felix always lies. The two replies in this conversation must therefore be false.", "如果“今天是星期六”为真，当天就是星期六，但菲利克斯星期六总说假话。所以这次的两个回答都必须是假话。"),
      [under(60,187,400),under(60,187,477)]),
    step(tr("두 대답이 모두 거짓인 날", "Find the day when both replies are false", "找出两个回答都为假的一天"),
      tr("토요일에는 첫째 대답, 화요일에는 ‘내일은 수요일’이 참이 됩니다. 거짓말하는 날 중 두 대답이 모두 거짓인 날은 목요일입니다.", "On Saturday the first reply is true. On Tuesday ‘Tomorrow is Wednesday’ is true. Thursday is the lying day on which both replies are false.", "星期六第一句为真，星期二“明天是星期三”为真。三个说假话的日子中，只有星期四两句都为假。"),
      [under(59,230,516),option(75,592,86)])
  ]);
  const rotate25 = ([x,y], times) => {
    for (let turn=0;turn<times;turn+=1) [x,y]=[7-y,x];
    return [324+16*x,619+16*y];
  };
  const tip25 = (points, turn) => path(...points.map(point=>rotate25(point,turn)));
  add(25, [54, 613, 433, 241], [
    step(tr("끝의 반 칸마다 필요한 조각", "Count the half-squares at the tips", "数出四端的半格"),
      tr("네 끝에 45°로 뾰족한 꼭짓점이 두 개씩 있습니다. 이런 꼭짓점은 삼각형이나 평행사변형으로만 채울 수 있습니다. 가장 가까운 두 꼭짓점 사이도 이 조각들의 가장 긴 길이보다 길어서, 이 꼭짓점에 여덟 조각이 필요합니다.", "Each tip has two sharp 45° corners. Only a triangle or parallelogram can fit a sharp corner. Even the closest pair of corners is farther apart than the longest span of these pieces, so the eight corners need eight pieces.", "四端各有两个45°的尖角，只能用三角形或平行四边形拼片填入。任意两个尖角的距离都比这些拼片的最大跨度长，因此八个尖角至少需要八块。"),
      [0,1,2,3].flatMap(turn=>[tip25([[2,0],[3,0],[3,1],[2,0]],turn),tip25([[4,0],[5,0],[4,1],[4,0]],turn)]), [math("4×2=8")]),
    step(tr("조각 수의 하한 구하기", "Find a lower bound on the number of pieces", "求拼片数的下限"),
      tr("십자 전체는 온전한 13칸과 반 칸 8개로 넓이가 17입니다. 끝에 쓰는 삼각형과 평행사변형은 넓이가 1 이하이므로 여덟 조각이 덮는 넓이는 최대 8입니다. 남은 넓이 9 이상을 한 조각당 최대 2씩 덮으려면 5조각 이상 필요합니다.", "The cross has 13 full and eight half squares, area 17. Each triangle or parallelogram covers at most one, so the eight tip pieces cover at most eight. At least five further pieces are needed to cover the remaining nine units, since each covers at most two.", "十字形有13个整格和8个半格，面积为17。三角形或平行四边形的面积最多为1，所以四端的八块拼片最多盖住8。余下至少9，每块最多盖2，所以至少再加5块。"),
      [box(324,669,436,684),box(372,619,388,731)], [math("13+8×")+fraction(1,2)+math("=17"),math("8+5=13")]),
    step(tr("실제로 13조각으로 덮기", "Build the cross using thirteen pieces", "用13块实际拼出图形"),
      tr("각 끝의 바깥쪽 변을 따라 큰 삼각형을 하나 놓고, 남은 자리를 평행사변형으로 채웁니다. 네 팔에 2칸짜리 직사각형을 하나씩 놓고 정중앙에 정사각형을 놓으면 13조각입니다.", "At each end, put the wide triangle along the outside edge and fill the rest of the cap with a parallelogram. Use a domino on each arm and a square in the centre. This uses thirteen pieces.", "每端先沿外边放一个宽三角形，再用平行四边形补齐。四条臂各放一个两格长方形，正中放一个正方形，共13块。"),
      [...[0,1,2,3].flatMap(turn=>[tip25([[2,0],[4,0],[3,1],[2,0]],turn),tip25([[3,1],[4,0],[5,0],[4,1],[3,1]],turn),
        tip25([[3,1],[4,1],[4,3],[3,3],[3,1]],turn)]),box(372,667,388,683)], [math("4×2+4+1=13")])
  ]);
  add(26, [54, 871, 433, 298], [
    step(tr("작은 저울의 두 접시 비교", "Read the smaller balance", "先读左边的小天平"),
      tr("점무늬 두 개가 회색 하나와 X무늬 하나의 무게와 같습니다. 두 접시를 합하면 작은 저울에 걸린 블록의 총무게는 점무늬 네 개와 같습니다.", "Two spotted blocks balance one grey and one crossed block. Together the two pans hold the weight of four spotted blocks.", "两块点纹方块等于一块灰色加一块叉纹。合起来，左边小天平上的方块总重等于四块点纹。"),
      [box(160,944,246,1003),path([149,1004],[257,1004])], [math("2P=G+X")]),
    step(tr("큰 저울의 양쪽에서 같은 무게 빼기", "Compare the loads on the large balance", "比较大天平两边的总重"),
      tr("큰 저울 오른쪽은 회색 하나와 X무늬 네 개입니다. 왼쪽을 점무늬 두 개에 회색 하나와 X무늬 하나를 더한 것으로 보면, 같은 회색 하나와 X무늬 하나를 양쪽에서 뺄 수 있습니다.", "The large balance has one grey and four crossed blocks on the right. Write the left load as two spotted, one grey and one crossed block, then remove one grey and one crossed block from each side.", "大天平右边是一块灰色和四块叉纹。把左边写成两块点纹、一块灰色和一块叉纹，两边可以同时减去一块灰色和一块叉纹。"),
      [box(295,917,385,978),box(325,1004,355,1034),path([190,1034],[353,1034])], [math("2P+G+X=G+4X"),math("2P=3X")]),
    step(tr("X무늬 한 개를 단위로 비교", "Use one crossed block as the unit", "用一块叉纹当作单位"),
      tr("X무늬가 1이면 점무늬는 1.5입니다. 작은 저울에서 회색과 X무늬의 합이 점무늬 두 개와 같으므로 회색은 2입니다. 무거운 순서는 회색, 점무늬, X무늬입니다.", "If a crossed block weighs 1, a spotted block weighs 1.5. The small balance then gives the grey block weight 2. From heaviest to lightest: grey, spotted, crossed.", "叉纹重1时，点纹重1.5。由小天平可得灰色重2。从重到轻依次是灰色、点纹、叉纹。"),
      [box(101,1110,202,1147)], [math("2>1.5>1")])
  ]);
  add(27, [498, 84, 432, 352], [
    step(tr("가운데 수를 기준으로 이웃 칸 채우기", "Express neighbouring cells from the centre", "以中间数为起点表示相邻格"),
      tr("가운데 수를 t라 하면 이웃한 두 수의 합에서 t를 빼서 위, 왼쪽, 오른쪽, 아래 칸을 구합니다. 위쪽 큰 합 13에서 가운데 위 칸을 빼면 왼쪽 위는 t+2입니다.", "Let the centre be t. Subtract t from the adjacent sums to get the four neighbouring cells. Subtracting the top-middle value from 13 gives the top left as t+2.", "设中间是t。从相邻的和减去t，得到上下左右四格。用上边的13减去上中格，得左上格为t+2。"),
      [box(705,271,735,299),path([650,285],[784,285]),path([720,216],[720,354])], [math("13−(11−t)=t+2")]),
    step(tr("서로 다른 수가 되는 가운데 값", "Eliminate repeated digits", "排除出现重复数字的取值"),
      tr("오른쪽의 13−t와 왼쪽 위의 t+2가 모두 9 이하여서 t는 4부터 7입니다. 5, 6, 7을 각각 넣으면 4, 6, 6이 두 번씩 나옵니다. t=4일 때만 1부터 9까지 한 번씩 씁니다.", "Both 13−t on the right and t+2 at the top left are at most 9, so t is 4 to 7. Trying 5, 6 and 7 repeats 4, 6 and 6 respectively. Only t=4 uses each digit once.", "右边的13−t和左上的t+2均不能超过9，因此t是4至7。代入5、6、7时，分别会重复4、6、6。只有t=4时1至9各用一次。"),
      [box(636,203,804,369)], [math("4≤t≤7")],
      cellTable(tr("채운 배열", "Completed grid", "填好的方格"),["","",""],[["6","7","2"],["5","4","9"],["3","8","1"]],[1])),
    step(tr("색칠한 가운데 줄 더하기", "Add the shaded row", "相加涂色的中间行"),
      tr("가운데 줄의 합은 왼쪽 5, 가운데 4, 오른쪽 9를 더한 18입니다.", "The shaded row has 5, 4 and 9, totalling 18.", "涂色行的三个数是5、4和9，和为18。"),
      [box(636,270,804,301)], [math("5+4+9=18")])
  ]);
  add(28, [498, 449, 431, 243], [
    step(tr("세 조각의 모양을 구별하기", "Distinguish the three solid pieces", "分清三个立体拼块"),
      tr("첫째는 평면 ㄱ자 세 칸, 둘째는 같은 꼭짓점 쪽에 세 방향으로 붙는 네 칸, 셋째는 한 줄 세 칸 끝에 한 칸이 붙은 네 칸입니다.", "The first is a flat L of three cubes. The second has three cubes attached in perpendicular directions to a corner cube. The third has three in a row and a fourth attached at one end.", "第一块是三格平面L形。第二块是从一个角上的小正方体朝三个垂直方向各接一格。第三块有一排三格，末端再接一格。"),
      [box(746,462,799,512),box(805,455,854,515),box(861,466,927,523)], [math("3+4+4=11")]),
    step(tr("위에 튀어나온 두 칸부터 맞추기", "Place the two raised cubes first", "先安放凸起的两格"),
      tr("보기 D의 뒤쪽 왼편 윗칸에 둘째 조각을 맞춥니다. 바닥에서 그 아래, 그 오른쪽, 그 앞쪽을 함께 씁니다. 셋째 조각으로 맨 앞줄 세 칸과 오른쪽 윗칸을 채웁니다.", "Fit the second piece to D’s raised back-left cube. It also takes the cell beneath it and the floor cells to its right and front. Place the third piece along all three front floor cells with its extra cube at the raised right end.", "把第二块放到D左后方的凸起，连同其下方、右方和前方的底格。第三块盖住最前排三格，接出的一格放在右前方的凸起。"),
      [path([569,610],[586,613],[579,622],[562,618],[569,610]),
        path([591,635],[607,638],[600,648],[583,644],[591,635])]),
    step(tr("남은 바닥 세 칸 채우기", "Fill the last three floor cells", "填好剩下的三个底格"),
      tr("남은 곳은 가운데 줄의 가운데와 오른쪽, 그리고 뒷줄의 오른쪽입니다. 이 세 칸은 첫째 조각의 ㄱ자와 맞습니다. 따라서 세 조각 모두 겹치지 않게 D를 만듭니다.", "The remaining floor cells are middle-centre, middle-right, and back-right. They form the first piece’s L, completing D with no overlaps.", "剩下的是中排的中格、右格和后排的右格，刚好组成第一块的L形。三个拼块互不重叠地拼成D。"),
      [path([604,632],[621,636],[613,645],[608,644]),
        path([579,638],[585,639],[583,643],[583,649],[572,647],[579,638]),path([613,645],[606,654])], [math("3+4+4=11")],
      cellTable(tr("바닥의 조각 번호", "Piece numbers on the floor", "底层各格的拼块编号"),["","",""],[["2","2","1"],["2","1","1"],["3","3","3"]],[1]))
  ]);
  add(29, [498, 703, 431, 153], [
    step(tr("처음 양과 옮긴 양을 같은 단위로", "Model the two amounts in equal units", "用同样大小的份数表示"),
      tr("사나즈의 처음 양을 4칸으로 두면 사라는 12칸입니다. 사라가 자기 양의 4분의 1인 3칸을 주면, 사라는 9칸, 사나즈는 7칸입니다.", "Use four equal units for Sanaz at the start and twelve for Sara. Sara hands over one quarter of twelve, or three units, leaving nine for Sara and seven for Sanaz.", "设萨娜兹原来有4份，萨拉就有12份。萨拉送出自己的四分之一，也就是3份。送出后，萨拉有9份，萨娜兹有7份。"),
      [under(603,662,771),box(744,727,895,789)], [math("12×")+fraction(1,4)+math("=3"),math("9−7=2")]),
    step(tr("2칸과 8칸의 실제 차이", "Scale from the new difference to the original", "根据现在的差求原来的差"),
      tr("나중의 2칸 차이가 초콜릿 6개이므로 한 칸은 3개입니다. 처음의 차이는 8칸이므로 24개였습니다.", "The new difference of two units is six bars, so one unit is three bars. The original difference was eight units, or 24 bars.", "后来相差2份，也就是6块，所以每份3块。原来相差8份，即24块。"),
      [under(525,693,751),option(759,844,56)], [math("6÷2=3"),math("(12−4)×3=24")])
  ]);
  add(30, [498, 869, 432, 314], [
    step(tr("5짜리 꽃의 수부터 정하기", "Choose the number of 5-unit flowers", "先确定5元花的支数"),
      tr("5짜리 꽃은 0송이부터 4송이까지 가능합니다. 그 수를 하나씩 정한 뒤 남은 값을 3과 4의 합으로 만드는 방법을 셉니다.", "There can be zero to four flowers costing 5. Fix that count, then find ways to make the remaining total using prices 3 and 4.", "5元的花可以买0至4支。逐一确定这个支数，再用3元和4元的花凑足余款。"),
      [box(645,1060,781,1094),dot(759,1079)], [math("3a+4b+5c=23")]),
    step(tr("표에서 빠짐없이 세기", "Count the possibilities in the table", "用表格不重不漏地计数"),
      tr("5짜리가 0송이면 3짜리와 4짜리의 수는 (5,2) 또는 (1,5)입니다. 5짜리가 1~4송이일 때도 같은 방식으로 세면 각각 2, 1, 1, 1가지입니다.", "With no 5-unit flowers, the counts of 3- and 4-unit flowers are (5,2) or (1,5). Repeating for one to four 5-unit flowers gives two, one, one and one ways respectively.", "不买5元花时，3元与4元花的支数组合为(5,2)或(1,5)。5元花为1至4支时，同样可数出2、1、1、1种。"),
      [box(639,1060,734,1094),option(759,1173,53)], [math("2+2+1+1+1=7")],
      cellTable(tr("꽃 가격별 가능한 수", "Possible counts by price", "各价格花的支数"),["5","(3, 4)"],[["0","(5,2), (1,5)"],["1","(6,0), (2,3)"],["2","(3,1)"],["3","(0,2)"],["4","(1,0)"]]))
  ]);
  // Keep the complete question on opening. Zoom in once its diagram becomes the focus of a step.
  const focusedFrames = {
    5: [[753,795,174,172],[753,795,174,172]],
    14: Array(5).fill([836,933,94,98]),
    15: [[65,200,413,74],[65,200,413,74]],
    16: [[140,439,280,126],[140,439,280,126]],
    18: [[356,939,131,161],[356,939,131,161]],
    19: [[808,85,122,122],[808,85,122,122]],
    22: [[395,84,94,96],[395,84,94,96]],
    23: [[397,251,93,93],[397,251,93,93]],
    25: Array(3).fill([318,613,126,125]),
    27: Array(3).fill([626,190,192,187]),
    28: [[741,450,189,78],[515,604,113,87],[515,604,113,87]]
  };
  for (const [number, frames] of Object.entries(focusedFrames)) {
    frames.forEach((frame,index) => { workbook[number].steps[index].crop=frame.map(pt); });
  }
  window.GFIELDKangaroo2025Grade56Board = Object.freeze(workbook);
})(window);
