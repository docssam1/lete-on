(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2019Grade78 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Last numbered question on each page of the 2019 Cyprus edition.
  const pageEnds = [4, 9, 13, 17, 20, 23, 26, 30];
  const answers = "EECBDDABDAABEBCEDBCEBBCEEACEED";
  const questionFrames = [
    [75, 149, 658, 321], [75, 332, 658, 405], [75, 409, 658, 663], [75, 676, 658, 905],
    [75, 121, 658, 263], [75, 274, 658, 502], [75, 505, 658, 647], [75, 650, 658, 773],
    [75, 776, 658, 921], [75, 135, 658, 274], [75, 314, 658, 511], [75, 514, 658, 660],
    [75, 670, 658, 912], [75, 136, 658, 295], [75, 310, 658, 434], [75, 442, 658, 559],
    [75, 580, 658, 861], [75, 120, 658, 401], [75, 420, 658, 548], [75, 553, 658, 818],
    [75, 142, 658, 381], [75, 400, 658, 590], [75, 609, 658, 873], [75, 120, 658, 372],
    [75, 386, 658, 561], [75, 579, 658, 827], [75, 136, 658, 293], [75, 310, 658, 462],
    [75, 470, 658, 720], [75, 742, 658, 886]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    pointsPerPixel: [595.32 / 709, 841.92 / 1002]
  });

  const colours = { B: "#2456a7", G: "#197649", R: "#ba3537", Y: "#9c7105" };
  const gridLine = (colour, x1, y1, x2, y2) => ["line", { x1, y1, x2, y2, style: "stroke:" + colours[colour] + ";stroke-width:2.5" }];
  const colourArrangement = {
    viewBox: [0, 0, 104, 104],
    label: tr("작은 정사각형마다 네 색이 하나씩 있는 배치", "A grid with one edge of each colour around every cell", "每个小正方形的四条边颜色各不相同的方格"),
    shapes: [
      ...["BBB", "GGG", "BBB", "RRG"].flatMap((row, y) =>
        Array.from(row, (colour, x) => gridLine(colour, 10 + x * 28, 10 + y * 28, 35 + x * 28, 10 + y * 28))),
      ...["RYRY", "RYRY", "YGYR"].flatMap((row, y) =>
        Array.from(row, (colour, x) => gridLine(colour, 10 + x * 28, 10 + y * 28, 10 + x * 28, 35 + y * 28)))
    ]
  };

  return [
    lesson(1, "number", "parity", tr("어떤 구름에 있는 네 수가 모두 짝수인지 살펴봅시다.", "Find the cloud whose four numbers are all even.", "找出四个数全是偶数的云朵。"), tr("짝수는 2로 나누어떨어지는 수입니다.", "An even number is divisible by 2.", "偶数可以被 2 整除。"), [
      step(tr("E 구름 확인하기", "Check cloud E", "检查 E 云朵"),
        tr("E 구름의 수 10, 2, 34, 58은 모두 짝수입니다. 각 수의 일의 자리가 0, 2, 4, 8입니다.", "The numbers in cloud E are 10, 2, 34, and 58, and all are even. Their last digits are 0, 2, 4, and 8.", "E 云朵里的数是 10、2、34 和 58，它们都是偶数。它们的个位是 0、2、4、8。"),
        [249, 253, 380, 316], [rect(257, 259, 374, 311)], ["10, 2, 34, 58"]),
      step(tr("다른 구름과 비교하기", "Compare the other clouds", "比较其他云朵"),
        tr("A, C, D에는 홀수와 짝수가 섞여 있고 B의 네 수는 모두 홀수입니다. 네 수가 모두 짝수인 구름은 E뿐입니다.", "A, C, and D mix odd and even numbers, while all four numbers in B are odd. E is the only cloud with four even numbers.", "A、C、D 里奇数和偶数混在一起，B 里的四个数全是奇数。只有 E 云朵的四个数全是偶数。"),
        [79, 196, 562, 315], [rect(95, 206, 206, 258), rect(252, 206, 372, 260), rect(435, 206, 544, 259), rect(95, 257, 206, 310)], [])
    ], practice(tr("네 수 14, 27, 36, 52 중 짝수는 몇 개입니까?", "How many of 14, 27, 36, and 52 are even?", "14、27、36 和 52 中有几个偶数？"), 3, tr("14, 36, 52는 2로 나누어떨어집니다. 따라서 짝수는 3개입니다.", "14, 36, and 52 are divisible by 2. So there are 3 even numbers.", "14、36 和 52 都能被 2 整除，所以有 3 个偶数。"))),
    lesson(2, "number", "quarter-hours", tr("한 시간의 4분의 1이 열 번이면 몇 시간인지 구해 봅시다.", "Find how many hours are in ten quarters of an hour.", "算一算十个一刻钟是多少小时。"), tr("한 시간은 60분이고, 4분의 1시간은 15분입니다.", "One hour is 60 minutes, so a quarter of an hour is 15 minutes.", "一小时是 60 分钟，所以一刻钟是 15 分钟。"), [
      step(tr("질문에 밑줄 긋기", "Underline the question", "给题目画线"),
        tr("한 시간의 4분의 1은 15분이므로 열 번은 150분입니다. 150분은 2시간 30분, 즉 2시간 반입니다.", "A quarter of an hour is 15 minutes, so ten quarters are 150 minutes. That is 2 hours 30 minutes, or 2½ hours.", "一刻钟是 15 分钟，十个一刻钟就是 150 分钟。150 分钟等于 2 小时 30 分钟，也就是 2 个半小时。"),
        [81, 334, 401, 369], [line(205, 353, 390, 353)], ["10 × 15 = 150"]),
      step(tr("E 선택지에 동그라미 하기", "Circle choice E", "圈出选项 E"),
        tr("E의 답은 2시간 반이므로 그 선택지를 표시합니다. 분을 시간과 분으로 바꾸면 150분은 2시간 30분입니다.", "Choice E says 2½ hours, so mark that choice. Converting minutes gives 150 minutes = 2 hours 30 minutes.", "选项 E 是 2 个半小时，所以圈出它。把分钟换成小时和分钟，150 分钟就是 2 小时 30 分钟。"),
        [391, 379, 622, 410], [rect(452, 387, 615, 405)], ["10 ÷ 4 = 2.5"])
    ], practice(tr("15분 단위 시간 14개는 몇 시간인가요?", "How many hours are 14 quarter-hours?", "14个一刻钟是多少小时？"), 3.5, tr("1시간은 15분 단위 시간 4개이므로, 14개는 3시간과 2개입니다. 따라서 3시간 30분, 즉 3.5시간입니다.", "One hour is 4 quarter-hours, so 14 quarter-hours make 3 full hours and 2 more quarter-hours. That is 3.5 hours.", "1小时是4个一刻钟，所以14个一刻钟是3小时加2个一刻钟。也就是3.5小时。"))),
    lesson(3, "geometry", "cube-tunnels", tr("서로 교차하는 세 개의 터널을 뚫은 뒤 남는 단위 정육면체를 세어 봅시다.", "Count the unit cubes left after making three intersecting tunnels.", "开出三条相交的通道后，数一数还剩多少个单位小正方体。"), tr("같은 정육면체가 여러 터널에 포함되면 한 번만 셉니다.", "If a cube belongs to more than one tunnel, count it only once.", "如果一个小正方体属于多条通道，只能计算一次。"), [
      step(tr("정면 입구 살펴보기", "Inspect the front opening", "观察前面的开口"),
        tr("처음에는 3 × 3 × 3으로 모두 27개의 정육면체가 있습니다. 정면에서 뒤쪽으로 난 터널을 따라 제거되는 정육면체를 살펴봅니다.", "The full block starts with 3 × 3 × 3 = 27 cubes. Follow the tunnel running from the front to the back to see which cubes are removed.", "原来的方块共有 3 × 3 × 3 = 27 个小正方体。沿着从前到后的通道，找出被移除的小正方体。"),
        [80, 528, 188, 648], [rect(105, 559, 145, 602)], ["3 × 3 × 3 = 27"]),
      step(tr("세 터널의 공통 중심", "Find the shared centre", "找出三条通道的共同中心"),
        tr("세 방향의 터널은 각각 세 개씩 지나며 중심 정육면체를 공유합니다. 따라서 제거된 정육면체는 3 + 3 + 3에서 중복 두 개를 빼어 7개이고, 27 − 7 = 20개가 남습니다.", "Each of the three tunnels contains three cubes, and they share the centre cube. So 3 + 3 + 3 counts the centre twice extra: 7 distinct cubes are removed and 27 − 7 = 20 remain.", "三条通道各经过三个小正方体，并共用中心的小正方体。因此 3 + 3 + 3 多重复算了中心两次，共移除 7 个不同的小正方体，剩下 27 − 7 = 20 个。"),
        [80, 527, 185, 620], [rect(112, 565, 141, 594), line(128, 570, 128, 595)], ["3 + 3 + 3 − 2 = 7", "27 − 7 = 20"])
    ], practice(tr("5 × 5 × 5 정육면체에서 서로 수직인 세 방향으로 각각 5개씩 이어진 터널을 뚫습니다. 세 터널은 중심 정육면체 하나를 공유할 때, 몇 개의 정육면체가 남습니까?", "Three perpendicular tunnels, each 5 cubes long, pass through a 5 × 5 × 5 cube and share the centre cube. How many cubes remain?", "在一个 5 × 5 × 5 的正方体中，沿三个互相垂直的方向各开一条长 5 个小正方体的通道，三条通道共用中心的小正方体。还剩多少个小正方体？"), 112, tr("전체는 125개입니다. 터널에서 제거되는 서로 다른 정육면체는 5 + 5 + 5 − 2 = 13개이므로 125 − 13 = 112개가 남습니다.", "There are 125 cubes in total. The tunnels remove 5 + 5 + 5 − 2 = 13 distinct cubes, leaving 125 − 13 = 112.", "总共有 125 个小正方体。通道移除 5 + 5 + 5 − 2 = 13 个不同的小正方体，所以剩下 125 − 13 = 112 个。"))),
    lesson(4, "geometry", "isosceles-triangles", tr("둘레가 60이고 변의 길이가 정수인 이등변삼각형의 종류를 세어 봅시다.", "Count the isosceles triangles with integer side lengths and perimeter 60.", "数一数周长为 60、边长为整数的等腰三角形有多少种。"), tr("같은 길이의 두 변을 a, 나머지 변을 b라고 놓습니다.", "Let the two equal sides be a and the other side be b.", "设两条相等的边长为 a，另一条边长为 b。"), [
      step(tr("삼각형의 조건 세우기", "Set up the triangle conditions", "列出三角形的条件"),
        tr("둘레가 60이므로 b = 60 − 2a이고, b > 0에서 a < 30입니다. 삼각형 부등식 2a > b를 쓰면 a > 15입니다.", "Since the perimeter is 60, b = 60 − 2a; b > 0 gives a < 30. The triangle inequality 2a > b gives a > 15.", "周长是 60，所以 b = 60 − 2a；由 b > 0 得 a < 30。根据三角形两边之和大于第三边，2a > b，因此 a > 15。"),
        [79, 740, 163, 869], [line(87, 866, 120, 768), line(120, 768, 151, 866), line(87, 867, 151, 867)], ["b = 60 − 2a", "15 < a < 30"]),
      step(tr("가능한 정수 세기", "Count the possible integers", "数出符合条件的整数"),
        tr("따라서 a는 16부터 29까지의 정수로 모두 14개입니다. 정삼각형은 이 범위에서 한 번만 세며, 전체 종류 수는 14개입니다.", "Thus a can be any integer from 16 through 29, giving 14 values. The equilateral triangle is included once, so there are 14 different triangles.", "因此 a 可以是 16 到 29 之间的整数，共 14 个值。正三角形只计算一次，所以共有 14 种不同的三角形。"),
        [78, 871, 651, 903], [rect(183, 881, 224, 900)], ["a = 16, 17, …, 29", "29 − 16 + 1 = 14"]),
      step(tr("셋째 변으로 세기", "Count by the third side", "按第三边计数"),
        tr("셋째 변을 b라고 하면 b=60−2a이므로 양의 짝수예요. 길이가 같은 두 변의 길이의 합이 b보다 커야 하니 b<30이고, b=2,4,…,28마다 삼각형이 하나씩 있어요. 28÷2=14개이므로 정답은 B예요.", "Let the third side be b. Since b=60−2a, it is a positive even integer. The sum of the two equal sides must be greater than b, so b<30. Each value b=2,4,…,28 gives one triangle: 28÷2=14, so the answer is B.", "设第三边为 b。因为 b=60−2a，所以 b 是正偶数。两条相等的边长之和必须大于 b，因此 b<30。b=2,4,…,28 每个值对应一个三角形：28÷2=14 个，所以选 B。"),
        [79, 740, 246, 903], [line(87, 867, 151, 867), rect(169, 881, 210, 900)],
        ["60 − b > b", "b = 2, 4, …, 28", "28 ÷ 2 = 14"])
    ], practice(tr("둘레가 48이고 변의 길이가 정수인 이등변삼각형은 몇 종류입니까? 정삼각형도 이등변삼각형에 포함하여 한 번 셉니다.", "How many isosceles triangles with integer side lengths have perimeter 48? Include an equilateral triangle once.", "周长为 48、边长为整数的等腰三角形有多少种？正三角形也算作等腰三角形，并只计算一次。"), 11, tr("같은 변을 a라고 하면 나머지 변은 48 − 2a입니다. 삼각형 조건에서 12 < a < 24이므로 a는 13부터 23까지, 모두 11개의 정수입니다.", "If the equal sides are a, the third side is 48 − 2a. The triangle condition gives 12 < a < 24, so a can be any integer from 13 to 23: 11 values.", "设相等的两边为 a，第三边就是 48 − 2a。三角形条件给出 12 < a < 24，因此 a 可以是 13 到 23 的整数，共 11 个。"))),
    lesson(5, "geometry", "one-stroke-drawing", tr("선 위에 있는 점마다 만나는 선분의 수를 세어 한 번에 그릴 수 있는지 판단합시다.", "Count the line segments meeting at each point to decide whether a diagram can be drawn in one stroke.", "数一数每个点连接的线段数，判断图形能否一笔画成。"), tr("먼저 선분이 만나는 개수를 세고, 그다음 홀수 차수라는 용어를 알아봅니다.", "First count the lines meeting at each point; then use the term odd degree.", "先数每个点连接的线段，再认识奇数度数这个术语。"), [
      step(tr("홀수 차수인 꼭짓점을 센다", "Count the odd-degree vertices", "数一数奇数度顶点"),
        tr("네 모서리 꼭짓점에는 정사각형의 두 변과 대각선 하나가 만나 차수가 각각 3이다. 두 대각선이 만나는 가운데의 차수는 4이다. 가운데처럼 차수가 짝수인 점은 들어오는 선과 나가는 선을 짝지어 지나갈 수 있다.", "At each corner, two square sides and one diagonal meet, so its degree is 3. The two diagonals meet at the centre, giving degree 4. At an even-degree point such as the centre, each arrival can pair with a departure.", "每个角都有正方形的两条边和一条对角线相交，所以度数是 3。两条对角线在中心相交，度数是 4。在中心这样的偶数度点，进入的线段可以与离开的线段配对。"),
        [447, 193, 522, 257], [rect(465, 208, 472, 215), rect(499, 208, 506, 215), rect(465, 241, 472, 248), rect(499, 241, 506, 248), line(468, 211, 468, 245), line(502, 211, 502, 245)], ["3, 3, 3, 3", "4"]),
      step(tr("한 번에 그을 수 없다", "A single stroke is impossible", "不能一笔画成"),
        tr("한붓그리기에서 홀수 차수인 꼭짓점은 시작점과 끝점이 될 수 있어 최대 두 개이다. 이 그림에는 홀수 차수인 모서리 꼭짓점이 네 개이므로 한 번에 그을 수 없다. 정답은 D이다.", "In a one-stroke drawing, only the start and end can be odd-degree vertices, so there can be at most two. This diagram has four odd-degree corners, so it cannot be drawn in one stroke. The answer is D.", "一笔画中，只有起点和终点可以是奇数度顶点，因此最多有两个。图中四个角都是奇数度，所以不能一笔画成。答案是 D。"),
        [447, 193, 522, 257], [rect(465, 208, 472, 215), rect(499, 208, 506, 215), rect(465, 241, 472, 248), rect(499, 241, 506, 248)], ["4 > 2"])
    ], practice(tr("정사각형에 대각선 하나를 그렸습니다. 연결된 선분의 수가 홀수인 꼭짓점은 몇 개입니까?", "A square has one diagonal. How many corners have an odd number of line segments meeting there?", "正方形里画了一条对角线。有几个顶点连接的线段数是奇数？"), 2, tr("대각선이 닿는 두 꼭짓점에는 선분 세 개가 만나 홀수입니다. 나머지 두 꼭짓점에는 선분 두 개가 만나므로 홀수인 꼭짓점은 2개입니다.", "At the two corners touched by the diagonal, three line segments meet, which is odd. The other two corners have two lines each, so 2 corners have an odd count.", "对角线连接的两个顶点各有三条线段相交，是奇数。另两个顶点各有两条线段，所以奇数的顶点有 2 个。"))),
    lesson(6, "counting", "wording-and-total", tr("문제의 질문이 무엇을 묻는지 구별하고, 주어진 수량 관계를 해석합니다.", "Distinguish what the question asks and interpret the relationship between the quantities.", "分清题目问的是什么，并理解数量之间的关系。"), tr("이 문항은 키프로스에서 공식적으로 무효 처리되었습니다. 아래는 채점 문항으로 다루지 않고, 영어와 그리스어 질문의 차이를 살펴보는 설명입니다.", "This item was officially voided in Cyprus. The explanation below compares the English and Greek questions; it is not presented as an ordinary scored item.", "这道题在塞浦路斯被官方作废。下面只比较英文和希腊文问题的含义，不把它当作正常计分题。"), [
      step(tr("영어 질문: 처음 개수", "English question: starting total", "英文问题：起初的总数"),
        tr("다섯 친구가 서로에게 컵케이크 하나씩 주면 모두 5 × 4 = 20개를 줍니다. 먹은 20개가 처음 전체의 절반이므로, 처음에는 40개가 있었습니다.", "The five friends give 5 × 4 = 20 cupcakes in total. Since the 20 they ate are half of the starting total, they had 40 cupcakes at first.", "五个朋友一共送出 5 × 4 = 20 个纸杯蛋糕。他们吃掉的 20 个是原来总数的一半，所以起初有 40 个。"),
        [82, 275, 650, 331], [line(86, 327, 399, 327)], ["5 × 4 = 20", "20 × 2 = 40"]),
      step(tr("그리스어 질문: 먹은 개수", "Greek question: number eaten", "希腊文问题：吃掉的数量"),
        tr("그리스어 질문은 처음 개수가 아니라 다섯 친구가 먹은 컵케이크 수를 묻습니다. 서로에게 받은 컵케이크는 5 × 4 = 20개이므로 먹은 수는 20개입니다.", "The Greek question asks how many cupcakes the friends ate, not how many they had at first. They received and ate 5 × 4 = 20 cupcakes.", "希腊文问题问的不是起初有多少个，而是五个朋友吃了多少个。他们收到并吃掉的纸杯蛋糕有 5 × 4 = 20 个。"),
        [82, 330, 650, 381], [line(223, 374, 475, 374)], ["5 × 4 = 20"])
    ], practice(tr("친구 6명이 서로에게 쿠키를 하나씩 주고, 받은 쿠키를 모두 먹었습니다. 먹은 쿠키 수가 처음 가지고 있던 전체 쿠키 수의 절반이라면, 처음 쿠키는 모두 몇 개였습니까?", "Six friends each give one cookie to every other friend and eat all the cookies they receive. If the number eaten is half the total number they had at first, how many cookies did they have initially?", "六个朋友每人给其他每位朋友一块饼干，并吃掉收到的饼干。如果吃掉的饼干数是起初饼干总数的一半，他们起初共有多少块饼干？"), 60, tr("친구들이 받은 쿠키는 6 × 5 = 30개입니다. 이것이 처음 전체의 절반이므로 처음 쿠키는 30 × 2 = 60개입니다.", "They receive 6 × 5 = 30 cookies. This is half the starting total, so they had 30 × 2 = 60 cookies initially.", "他们收到 6 × 5 = 30 块饼干。这是起初总数的一半，所以起初共有 30 × 2 = 60 块饼干。"))),
    lesson(7, "counting", "logical-ordering-with-before-and-after-constraints", tr("순서 조건으로 마지막 주자 찾기", "Find the Last Runner from Ordering Clues", "根据先后顺序判断最后一名"), tr("먼저 끝난 순서를 연결하고, 모든 주자가 앞선 사람을 찾으세요.", "Chain the order clues and identify who every other runner precedes.", "连接先后顺序线索，找出排在所有人之后的选手。"), [
      step(tr("순서 연결하기", "Chain the order clues", "连接顺序线索"),
        tr("로타르, 만프레드, 얀, 빅토르 순서이며 에디도 빅토르보다 먼저입니다.", "Lotar, Manfred, and Jan precede Victor; Eddy does too.", "洛塔尔、曼弗雷德和扬都先于维克托；埃迪也先于维克托。"),
        [81, 508, 649, 544], [line(152, 526, 630, 526), line(87, 541, 243, 541)], []),
      step(tr("마지막 주자 표시하기", "Mark the last runner", "标出最后一名"),
        tr("모든 다른 주자가 빅토르보다 먼저 끝났으므로 빅토르가 마지막입니다.", "Every other runner finished before Victor, so Victor was last.", "其他选手都比维克托先到，因此最后一名是维克托。"),
        [80, 603, 656, 640], [rect(80, 611, 157, 637)], [])
    ], practice(tr("A, B, C, D, E, F 여섯 명이 달리기 경주를 했습니다. A는 B보다 먼저, B는 C보다 먼저, D는 C보다 먼저 결승선을 통과했습니다. F는 C보다 나중에, E는 F보다 먼저 결승선을 통과했습니다. F는 몇 등으로 결승선을 통과했나요?", "Six runners, A, B, C, D, E, and F, finish a race. A finishes before B, B before C, and D before C. F finishes after C, and E before F. What position does F finish in?", "A、B、C、D、E、F六名选手参加跑步比赛。A比B先到终点，B比C先到终点，D比C先到终点。F比C晚到终点，E比F先到终点。F获得第几名？"), 6, tr("A는 B보다 먼저, B는 C보다 먼저, C는 F보다 먼저이므로 A, B, C는 모두 F보다 먼저입니다. D도 C보다 먼저이고 E도 F보다 먼저이므로 나머지 다섯 명이 모두 F보다 앞서며, F는 6등입니다.", "Since A finishes before B, B before C, and C before F, A, B, and C all finish before F. D finishes before C, and E before F, so all five other runners finish before F; F is 6th.", "A在B之前、B在C之前、C在F之前，因此A、B、C都在F之前到达终点。D也在C之前，E在F之前，所以其余五名选手都在F之前到达；F是第6名。"))),
    lesson(8, "counting", "digit-frequency-in-page-number-ranges", tr("책 페이지의 숫자 세기", "Count Digits in Page Numbers", "统计页码中的数字"), tr("페이지 번호의 범위를 명확히 정하고 각 숫자가 나타나는 횟수를 세세요.", "Fix the page range, then count how often each digit appears.", "先明确页码范围，再统计每个数字出现的次数。"), [
      step(tr("0의 출현 횟수 세기", "Count the zeros", "统计数字0"),
        tr("페이지 1부터 N까지 번호를 매길 때 0은 10, 20, 30, 40, 50쪽에서 다섯 번 나옵니다. 따라서 N은 50쪽부터 59쪽 사이입니다.", "With pages numbered 1 through N, zero appears on pages 10, 20, 30, 40, and 50. So N is from page 50 to page 59.", "页码从第1页编到第N页时，数字0出现在第10、20、30、40、50页，共五次。因此 N 在第50页到第59页之间。"),
        [80, 651, 656, 698], [line(80, 673, 656, 673)], ["10, 20, 30, 40, 50"]),
      step(tr("8의 횟수와 선택지 확인하기", "Count the eights and check the choice", "统计数字8并核对选项"),
        tr("8은 48쪽까지 다섯 번 나오고 58쪽에서 여섯 번째로 나옵니다. 59쪽은 8을 더하지 않으므로 N은 58 또는 59입니다. 선택지에는 58만 있습니다.", "Eight appears five times through page 48 and a sixth time on page 58. Page 59 adds no 8, so N is 58 or 59. Only 58 is among the choices.", "数字8到第48页共出现五次，在第58页出现第六次。第59页不会增加一个8，所以 N 可以是58或59。选项中只有58。"),
        [80, 735, 656, 776], [rect(164, 749, 226, 771)], ["8, 18, 28, 38, 48, 58"])
    ], practice(tr("1쪽부터 N쪽까지 번호를 매깁니다. 숫자 0이 세 번, 숫자 7이 네 번 나오는 가장 작은 N은 얼마인가요?", "Pages are numbered from 1 through N. What is the smallest N for which 0 appears three times and 7 appears four times?", "页码从1编到N。数字0出现三次、数字7出现四次时，最小的N是多少？"), 37, tr("7은 7, 17, 27, 37에 나타나 네 번입니다. 1부터 37까지 0은 10, 20, 30에서 세 번입니다.", "The fourth 7 is on page 37; zeros occur on 10, 20, and 30.", "第四个数字7出现在第37页；数字0出现在10、20、30页。"))),
    lesson(9, "geometry", "area-fraction-from-equal-square-partitions", tr("같은 크기 정사각형으로 색칠한 넓이", "Find the Shaded Fraction of a Square", "求正方形中涂色部分的面积分数"), tr("큰 정사각형을 같은 넓이로 나누고 색칠된 작은 칸을 세세요.", "Count shaded equal-area parts of the whole square.", "数出整个正方形中涂色的等面积小块。"), [
      step(tr("부분적으로 색칠된 4분의 1", "Count the shaded part of one quarter", "统计一个四分之一中的涂色部分"),
        tr("왼쪽 위 4분의 1은 3×3 격자이고, 그중 일곱 칸이 회색입니다.", "The upper-left quarter has a 3-by-3 grid with seven grey cells.", "左上角的四分之一分成3×3格，其中七格为灰色。"),
        [525, 779, 617, 876], [[[532, 785], [573, 785], [573, 825], [532, 825]], line(534, 787, 544, 797), line(548, 787, 558, 797), line(562, 787, 572, 797), line(534, 801, 544, 811), line(548, 801, 558, 811), line(562, 801, 572, 811), line(562, 812, 572, 822)], ["7/36"]),
      step(tr("전체 넓이 구하기", "Combine the shaded areas", "合并涂色面积"),
        tr("오른쪽 아래 4분의 1은 모두 회색입니다. 넓이를 더해 약분합니다.", "The lower-right quarter is fully grey; add its area and simplify.", "右下角的四分之一全为灰色；将两部分面积相加并约分。"),
        [525, 779, 617, 876], [rect(573, 825, 614, 866)], ["9/36 + 7/36 = 16/36 = 4/9"])
    ], practice(tr("4×4 모눈을 같은 크기의 정사각형 네 구역으로 나눴어요. 한 구역 전체와 다른 구역의 세 칸을 회색으로 칠했어요. 회색은 전체의 몇 분의 몇인가요?", "A 4×4 grid is divided into four equal quarters. One entire quarter and 3 cells in another quarter are grey. What fraction of all the cells is grey?", "一个4×4方格被分成四个相等的区域。一个区域的全部格子和另一个区域中的3个格子是灰色的。灰色格子占全部格子的多少？"), 0.4375, tr("한 구역은 4칸이므로 회색 칸은 4+3=7칸입니다. 전체 16칸 중 7칸이 회색이므로 비율은 7/16=0.4375입니다.", "One quarter contains 4 cells, so 4 + 3 = 7 cells are grey. Out of 16 cells, the grey fraction is 7/16 = 0.4375.", "一个区域有4个格子，所以灰色格子共有4+3=7个。全部16个格子中有7个是灰色的，因此灰色所占比例是7/16=0.4375。"))),
    lesson(10, "algebra", "equal-totals-and-pile-size-differences", tr("같은 사과 수와 더 큰 묶음", "Equal Totals and Larger Piles", "总数相同与每堆数量差"), tr("같은 수의 사과를 묶음 수가 다른 두 방식으로 나누어 보세요.", "Use the equal total to relate the different pile sizes.", "利用总数相等，建立两种每堆数量之间的关系。"), [
      step(tr("묶음 차이 읽기", "Read the pile-size difference", "读出每堆数量差"),
        tr("앤드루는 여섯 묶음, 보리스는 다섯 묶음으로 나눴고 보리스의 각 묶음이 두 개 더 많습니다.", "Andrew has six equal piles; each of Boris's five piles has two more apples.", "安德鲁分成六堆，鲍里斯分成五堆；鲍里斯每堆多两个苹果。"),
        [79, 138, 648, 191], [line(87, 155, 356, 155), line(288, 172, 628, 172)], []),
      step(tr("같은 총수 계산하기", "Find the equal total", "求相同的苹果总数"),
        tr("여섯 번째 앤드루 묶음을 옮기면 다섯 묶음에 각각 두 개씩 더해집니다.", "Moving Andrew's sixth pile adds two apples to each of five piles.", "把安德鲁的第六堆分给另外五堆，每堆增加两个苹果。"),
        [80, 247, 467, 279], [rect(84, 254, 126, 273)], ["5 × 2 = 10", "6 × 10 = 60"])
    ], practice(tr("민수는 사과를 7개의 바구니에 똑같이 나누어 담았습니다. 같은 사과를 6개의 바구니에 똑같이 나누어 담으면 바구니마다 사과가 3개씩 더 들어갑니다. 사과는 모두 몇 개인가요?", "Minsu divides some apples equally into 7 piles. If Minsu divides the same apples equally into 6 piles, each pile has 3 more apples. How many apples are there?", "Minsu把一些苹果平均分成7堆。如果Minsu把同样的苹果平均分成6堆，每堆就会多3个苹果。一共有多少个苹果？"), 126, tr("7번째 바구니의 사과를 나머지 6개 바구니에 나누어 주면 각 바구니에 3개씩 더 들어가므로, 7번째 바구니에는 18개가 있습니다. 처음에는 일곱 바구니에 18개씩 들어 있었으므로, 모두 7×18=126개입니다.", "Moving the apples from the 7th pile into the other 6 piles gives each of them 3 more apples, so the 7th pile had 6×3=18 apples. The total is 7×18=126 apples.", "把第7堆的苹果分给另外6堆，每堆就多3个，因此第7堆有6×3=18个苹果。苹果总数是7×18=126个。"))),
    lesson(11, "algebra", "column-addition-with-carrying", tr("덧셈에서 가려진 숫자 찾기", "Find Covered Digits in Column Addition", "在竖式加法中找出被遮住的数字"), tr("일의 자리부터 계산하고, 각 받아올림이 제시된 합계와 맞는지 확인하자.", "Work from the ones column and check every carry against the stated total.", "从个位开始逐列计算，并核对每次进位与题目给出的总和。"), [
      step(tr("일의 자리에서 받아올림을 구한다", "Find the carry from the ones column", "求个位的进位"),
        tr("그리스어 본문의 합을 말하는 한 문장에는 네 수라고 잘못 적혀 있지만, 문제의 첫머리와 그림은 네 자리 수 세 개를 보여 준다. 따라서 세 수를 더한다. 일의 자리에서 3+7+6=16이므로 6을 쓰고 1을 받아올림한다.", "The Greek sentence about the sum mistakenly says four numbers; the opening and diagram show three four-digit numbers, so add three. In the ones column, 3+7+6=16: write 6 and carry 1.", "希腊文中说明总和的一句误写成四个数；题目开头和图示显示的是三个四位数，因此按三个数相加。个位上 3+7+6=16，写下 6，向十位进 1。"),
        [80, 419, 183, 481], [rect(132, 437, 147, 455), rect(148, 432, 165, 453), rect(158, 458, 173, 473)], ["3 + 7 + 6 = 16"]),
      step(tr("각 자리의 숫자를 구한다", "Find the missing digits", "求出缺少的数字"),
        tr("십의 자리에서 4+a+2+1의 일의 자리가 2이므로 a=5이고, 1을 받아올림한다. 백의 자리에서 2+1+c+1의 일의 자리가 1이므로 c=7이고, 1을 받아올림한다. 천의 자리에서 1+2+b+1=10이므로 b=6이다.", "In the tens column, 4+a+2+1 ends in 2, so a=5, with a carry of 1. In the hundreds column, 2+1+c+1 ends in 1, so c=7, with a carry of 1. In the thousands column, 1+2+b+1=10, so b=6.", "十位上，4+a+2+1的个位数是2，所以a=5，并向百位进1。百位上，2+1+c+1的个位数是1，所以c=7，并向千位进1。千位上，1+2+b+1=10，所以b=6。"),
        [80, 419, 194, 491], [line(83, 451, 151, 458), line(135, 468, 175, 476)], ["4 + 5 + 2 + 1 = 12", "2 + 1 + 7 + 1 = 11", "1 + 2 + 6 + 1 = 10"]),
      step(tr("합을 확인한다", "Check the sum", "核对总和"),
        tr("1243+2157+6726=10126이므로 계산이 맞다. 가려진 숫자는 5, 6, 7이다.", "The sum 1243+2157+6726=10126 checks out. The covered digits are 5, 6, and 7.", "1243+2157+6726=10126，计算正确。被遮住的数字是 5、6、7。"),
        [80, 487, 200, 518], [rect(84, 494, 192, 514)], ["1243 + 2157 + 6726 = 10126"])
    ], practice(tr("1352+24a3+5845=9660입니다. 가려진 숫자 a는 얼마인가요?", "Given 1352 + 24a3 + 5845 = 9660, what is the covered digit a?", "已知1352+24a3+5845=9660，被遮住的数字a是多少？"), 6, tr("일의 자리에서 2+3+5=10으로 올림 1입니다. 십의 자리는 5+a+4+1=16이므로 a=6입니다.", "The ones column carries 1; the tens column is 5+a+4+1=16, so a=6.", "个位和为10，进位1；十位为5+a+4+1=16，因此a=6。"))),
    lesson(12, "geometry", "isosceles-triangles-and-exterior-angles", tr("이등변삼각형의 각 구하기", "Angles in Isosceles Triangles", "求等腰三角形中的角"), tr("같은 길이의 변에서 밑각을 구하고, 일직선의 각 관계를 이용하세요.", "Use equal sides to find base angles, then use the straight-line angle.", "先用等边关系求底角，再利用平角关系。"), [
      step(tr("삼각형 PQR의 각", "Find the angles of triangle PQR", "求三角形PQR的角"),
        tr("PQ=PR이고 꼭짓점 각이 20°이므로 두 밑각은 각각 80°입니다.", "Since PQ=PR and the vertex angle is 20°, each base angle is 80°.", "因为PQ=PR且顶角为20°，两个底角各为80°。"),
        [84, 582, 279, 653], [[[100, 643], [182, 605], [194, 643], [100, 643]]], ["(180° − 20°) ÷ 2 = 80°"]),
      step(tr("삼각형 QRS의 각 구하기", "Find angle RQS", "求角RQS"),
        tr("∠QRS는 80°의 외각이므로 100°입니다. PQ=QS이므로 ∠QSR=20°，따라서 ∠RQS=60°입니다.", "The exterior angle QRS is 100°. Also QSR=20°, so RQS=60°.", "外角QRS为100°。又因PQ=QS，角QSR为20°，所以角RQS为60°。"),
        [84, 582, 279, 653], [[[182, 605], [274, 643], [194, 643], [182, 605]]], ["180° − 80° = 100°", "180° − 100° − 20° = 60°"])
    ], practice(tr("P, R, S는 이 순서로 한 직선 위에 있고, PQ=PR=QS입니다. ∠QPR=40°일 때, ∠RQS는 몇 도인가요?", "P, R, and S lie on a straight line in that order, and PQ=PR=QS. If ∠QPR=40°, what is ∠RQS in degrees?", "P、R、S按此顺序位于同一条直线上，且PQ=PR=QS。若∠QPR=40°，∠RQS是多少度？"), 30, tr("PQ=PR이므로 ∠PRQ=70°이고, ∠QRS=110°입니다. PQ=QS와 ∠QPS=40°에서 ∠QSR=40°이므로 ∠RQS=180°−110°−40°=30°입니다.", "Since PQ=PR, ∠PRQ=70°, so ∠QRS=110°. Also, PQ=QS and ∠QPS=40° give ∠QSR=40°, hence ∠RQS=180°−110°−40°=30°.", "因为PQ=PR，所以∠PRQ=70°，从而∠QRS=110°。又因为PQ=QS且∠QPS=40°，所以∠QSR=40°，因此∠RQS=180°−110°−40°=30°。"))),
    lesson(13, "geometry", "alternating-colours-on-boundary-edges", tr("경계 색의 교대 규칙", "Test an Alternating Boundary Pattern", "检验边界颜色的交替规律"), tr("L자 조각을 꼭짓점에 놓고 두 변을 따라 색이 교대하는지 확인하세요.", "Place the L-piece at a corner and check the colour sequence along both sides.", "把L形拼块放在角上，检查沿两条边的颜色是否交替。"), [
      step(tr("L자 조각의 경계 읽기", "Read the L-piece boundary", "观察L形拼块的边界"),
        tr("꼭짓점에서 두 변을 따라 색은 어두움, 밝음, 어두움, 밝음 순서입니다.", "From the corner, both arms follow dark, light, dark, light.", "从角落开始，两个臂上的颜色顺序都是深、浅、深、浅。"),
        [79, 756, 156, 836], [[[86, 822], [86, 766], [145, 766]]], []),
      step(tr("선택지 E 제외하기", "Eliminate option E", "排除选项E"),
        tr("E의 위쪽 두 모서리는 밝고, 아래쪽은 어두움·밝음·밝음·어두움이라 두 경계 모두 규칙에 맞지 않습니다.", "In E, both top corners are light; the bottom edge is dark-light-light-dark, so neither corner fits.", "E的上方两个角都是浅色；底边为深、浅、浅、深，因此两个角都不符合规律。"),
        [520, 837, 600, 910], [line(534, 900, 589, 900), rect(533, 890, 547, 903), rect(575, 890, 591, 903)], [])
    ], practice(tr("두 개의 네 칸짜리 팔이 하나의 공통 꼭짓점 칸에서 만납니다. 공통 꼭짓점 칸부터 각 팔의 칸 색깔이 어두운색, 밝은색, 어두운색, 밝은색 순으로 번갈아 놓일 때, 어두운색 칸은 모두 몇 개인가요?", "Two four-cell arms meet at one shared corner square. Starting from the shared corner, the cells in each arm alternate dark, light, dark, light. How many distinct dark cells are there altogether?", "两条各有4个格子的臂在一个共用的拐角格相接。从共用的拐角格开始，每条臂上的格子依次交替为深色、浅色、深色、浅色。总共有多少个不同的深色格子？"), 3, tr("각 팔에는 어두운색 칸이 2개씩 있지만, 공통 꼭짓점 칸은 두 팔에 함께 포함되어 한 번만 셉니다. 따라서 어두운색 칸은 2+2−1=3개입니다.", "Each arm has 2 dark cells, but the shared corner square belongs to both arms and is counted only once. So there are 2+2−1=3 distinct dark cells.", "每条臂各有2个深色格子，但共用的拐角格属于两条臂，只能计一次。因此不同的深色格子共有2+2−1=3个。"))),
    lesson(14, "counting", "handshake-counting", tr("악수 횟수로 추론하기", "Reasoning from Handshake Counts", "根据握手次数推理"), tr("각 사람이 한 악수 중 이미 아는 횟수를 찾고, 나머지를 추론하자.", "Identify each person’s known handshakes, then infer the remaining ones.", "先确定每个人已经和谁握过手，再推断剩余关系。"), [
      step(tr("알려진 악수 정리하기", "Organize the Known Handshakes", "整理已知的握手关系"),
        tr("도라는 네 사람 모두와 악수했다. 앨런은 도라와만 악수했고, 클레어는 도라, 벨라, 에릭과 악수했다.", "Dora shook hands with all four. Alan’s only handshake was with Dora; Claire’s three were with Dora, Bella, and Erik.", "多拉与另外四人都握过手。艾伦只握过一次，是与多拉；克莱尔的三次是与多拉、贝拉和埃里克。"),
        [80, 138, 644, 197], [line(173, 172, 632, 172), line(88, 188, 256, 188)], ["D = 4", "A = 1", "C = 3"]),
      step(tr("에릭의 악수 횟수 구하기", "Find Erik’s Handshake Count", "求出埃里克的握手次数"),
        tr("벨라는 도라와 클레어, 두 사람과 악수했다. 따라서 에릭은 도라와 클레어하고만 악수해 모두 두 번 악수했다.", "Bella’s two handshakes were with Dora and Claire, so Erik shook hands only with Dora and Claire: two handshakes.", "贝拉的两次是与多拉和克莱尔握手，因此埃里克只与多拉和克莱尔握过手，共两次。"),
        [80, 262, 460, 291], [rect(169, 272, 214, 287)], ["E = 2"])
    ], practice(tr("A, B, C, D, E 다섯 사람이 있다. 두 사람은 서로 악수를 최대 한 번 할 수 있다. A, B, C, D가 한 악수 횟수는 각각 1번, 2번, 3번, 4번이다. E가 한 악수는 모두 몇 번인가?", "There are five people: A, B, C, D, and E. Each pair can shake hands at most once. A, B, C, and D had 1, 2, 3, and 4 handshakes, respectively. How many handshakes did E have?", "有五个人：A、B、C、D和E。每两个人最多握手一次。A、B、C、D分别握了1次、2次、3次、4次手。E一共握了几次手？"), 2, tr("D는 다른 네 사람 모두와 악수했다. A의 악수 횟수는 1번이므로 A는 D와만 악수했다. C는 D 외에 두 사람과 더 악수해야 한다. A와는 악수할 수 없으므로 B와 E와 악수했다. 그러면 B는 D와 C, 두 사람과 이미 악수했으므로 E와는 악수하지 않았다. 따라서 E는 D와 C, 두 번 악수했다.", "D shook hands with everyone else. A had only one handshake, so A shook hands only with D. C needed two more handshakes besides D. Since C could not shake hands with A, C had to shake hands with B and E. B's two handshakes were then with D and C, so B did not shake hands with E. Therefore, E shook hands with D and C: 2 handshakes.", "D和其他四个人都握了手。A只握了一次手，所以A只和D握了手。除了D以外，C还需要和两个人握手。C不能和A握手，因此必须和B、E握手。这样，B的两次握手对象已经是D和C，所以B没有和E握手。因此，E和D、C握了手，一共2次。"))),
    lesson(15, "number", "percent-success-counts", tr("성공률로 성공 횟수 구하기", "Find Successes from Percentages", "根据百分率求成功次数"), tr("각 시점의 누적 성공 횟수를 구한 다음, 두 수를 빼자.", "Find the cumulative makes at each point, then subtract.", "先求两个阶段累计投中的次数，再相减。"), [
      step(tr("처음 20번의 성공 횟수 구하기", "Find the Makes in the First 20 Shots", "求前20次投中的次数"),
        tr("20번 중 55%는 성공한 슛 11번이다.", "55% of 20 shots is 11 made shots.", "20次投篮的55%是11次投中。"),
        [81, 312, 650, 353], [line(383, 333, 625, 333)], ["20×55/100=11"]),
      step(tr("누적 성공 횟수 비교하기", "Compare the Cumulative Makes", "比较累计投中次数"),
        tr("25번 중 56%는 성공한 슛 14번이다. 추가로 던진 5번에서 14−11=3번 성공했다.", "56% of 25 shots is 14 makes. The additional five shots account for 14−11=3 makes.", "25次投篮的56%是14次投中。新增的5次投篮投中14−11=3次。"),
        [81, 314, 649, 354], [line(86, 349, 352, 349)], ["25×56/100=14", "14−11=3"])
    ], practice(tr("선수가 처음 20번의 슛에서 60% 성공했다. 슛을 5번 더 던진 뒤 전체 25번의 성공률이 64%였다면, 마지막 5번 중 몇 번 성공했을까?", "A player makes 60% of the first 20 shots. After 5 more shots, the success rate over all 25 shots is 64%. How many of the last 5 shots were made?", "一名球员前20次投篮的命中率为60%。再投5次后，25次投篮的总命中率为64%。最后5次投中了几球？"), 4, tr("처음 20번 중 12번 성공했고, 25번 중에는 16번 성공했다. 따라서 마지막 5번 중 4번 성공했다.", "The first 20 shots include 12 makes; 25 shots include 16, so the last five include 4 makes.", "前20次投中12球，25次共投中16球，所以最后5次投中4球。"))),
    lesson(16, "algebra", "defined-reverse-subtraction", tr("정의된 연산 계산하기", "Evaluate a Defined Operation", "按定义计算新运算"), tr("괄호 안부터 계산하고, 각 단계에서 첫 번째 수를 두 번째 수에서 빼자.", "Follow the parentheses, subtracting the first number from the second at each step.", "按括号顺序计算；每一步都用第二个数减第一个数。"), [
      step(tr("연산 기호의 뜻 읽기", "Read the Operation Definition", "理解运算定义"),
        tr("기호 ⋆는 두 번째 수에서 첫 번째 수를 뺀 값이다. 괄호 안의 연산부터 계산하자.", "The symbol ⋆ means second number minus first number. Evaluate operations inside parentheses first.", "符号⋆表示第二个数减第一个数。先计算括号里的运算。"),
        [80, 465, 562, 496], [line(173, 493, 286, 493)], ["a⋆b=b−a"]),
      { ...step(tr("괄호 안부터 계산해요", "Start with the parentheses", "先从括号里面算起"),
        tr("먼저 괄호 안의 ⋆부터 계산하고, A·B·C를 차례로 간단히 해 봐요. C에서 2⋆1은 두 번째 수에서 첫 번째 수를 빼므로 1−2=−1이에요.", "First, work out the ⋆ inside the parentheses, then simplify A, B, and C in order. For C, 2⋆1 is the second number minus the first, so 1−2=−1.", "先算括号里面的 ⋆，再依次化简 A、B 和 C。C 中的 2⋆1 是第二个数减第一个数，所以 1−2=−1。"),
        [79, 502, 626, 539], [line(86, 522, 195, 522), line(258, 522, 376, 522), line(430, 522, 554, 522)],
        ["2 ⋆ 1 = 1 − 2 = −1"]),
        table: {
          caption: tr("계산 결과", "Results", "结果"),
          columns: [tr("선택지", "Choice", "选项"), tr("계산", "Calculation", "计算")],
          rows: [
            ["A", "1⋆2=1, 3⋆4=1 → 1⋆1=0"],
            ["B", "2⋆3=1 → 1⋆4=3 → 1⋆3=2"],
            ["C", "3⋆4=1 → 2⋆1=−1 → 1⋆(−1)=−2"]
          ]
        } },
      { ...step(tr("A부터 E까지 비교해요", "Compare A through E", "比较 A 到 E"),
        tr("E의 값은 4예요. A부터 D까지의 값은 모두 2 이하이므로 E가 가장 커요.", "E gives 4. Choices A through D give 2 or less, so E is greatest.", "E 的结果是 4。A 到 D 的结果都不大于 2，所以 E 最大。"),
        [79, 531, 390, 559], [line(86, 554, 195, 554), rect(254, 535, 370, 557)],
        ["2 ⋆ 3 = 1", "1 ⋆ 1 = 0", "0 ⋆ 4 = 4"]),
        table: {
          caption: tr("계산 결과", "Results", "结果"),
          columns: [tr("선택지", "Choice", "选项"), tr("계산", "Calculation", "计算")],
          rows: [
            ["D", "1⋆2=1 → 1⋆3=2 → 2⋆4=2"],
            ["E", "2⋆3=1 → 1⋆1=0 → 0⋆4=4"]
          ],
          marked: [1],
          status: tr("가장 큼", "Greatest", "最大")
        } }
    ], practice(tr("a⋆b=b−a일 때, 4⋆(9⋆17)을 계산하자.", "If a⋆b=b−a, evaluate 4⋆(9⋆17).", "若a⋆b=b−a，求4⋆(9⋆17)。"), 4, tr("먼저 9⋆17=8이다. 이어서 4⋆8=4이다.", "First, 9⋆17=8; then 4⋆8=4.", "先算9⋆17=8，再算4⋆8=4。"))),
    lesson(17, "number", "complements-and-counting", tr("여집합으로 수 구하기", "Count Using Complements", "用补数求动物数量"), tr("동물이 아닌 비율을 동물인 비율로 바꾼 뒤, 전체 수를 곱하자.", "Convert each fraction that is not an animal into the fraction that is, then multiply by the total.", "先把“不是某种动物”的比例换成“是这种动物”的比例，再乘总数。"), [
      step(tr("소와 고양이의 수 구하기", "Find the Numbers of Cows and Cats", "先求牛和猫的数量"),
        tr("전체의 4분의 3은 소가 아니므로 4분의 1은 소다. 3분의 2는 고양이가 아니므로 3분의 1은 고양이다. 반려동물은 모두 24마리다.", "Three quarters are not cows, so one quarter are cows. Two thirds are not cats, so one third are cats. There are 24 pets.", "四分之三不是牛，所以四分之一是牛；三分之二不是猫，所以三分之一是猫。宠物总数为24只。"),
        [80, 586, 643, 654], [line(361, 623, 477, 623), line(562, 625, 629, 625), line(89, 643, 116, 643)], ["1−3/4=1/4", "1−2/3=1/3", "24×1/4=6", "24×1/3=8"]),
      step(tr("알려진 동물 수 빼기", "Subtract the Known Animals", "从总数中减去已知动物"),
        tr("개는 24÷8=3마리다. 전체에서 개, 소, 고양이 수를 빼면 캥거루 수를 구할 수 있다.", "There are 24÷8=3 dogs. Subtract the dogs, cows, and cats from the total to find the kangaroos.", "狗有24÷8=3只。从总数中减去狗、牛和猫的数量，剩下的就是袋鼠。"),
        [80, 709, 363, 841], [rect(272, 735, 351, 833)], ["24−3−6−8=7"])
    ], practice(tr("동물 40마리 중 1/4은 소이고, 1/5은 고양이이며, 개는 6마리이다. 나머지는 양이다. 양은 몇 마리인가?", "There are 40 animals. One-fourth are cows, one-fifth are cats, and 6 are dogs. The rest are sheep. How many sheep are there?", "有40只动物。其中1/4是牛，1/5是猫，狗有6只，其余的是羊。羊有多少只？"), 16, tr("소는 40×1/4=10마리이고, 고양이는 40×1/5=8마리이다. 양은 40−10−8−6=16마리이다.", "There are 40×1/4=10 cows and 40×1/5=8 cats. The number of sheep is 40−10−8−6=16.", "牛有40×1/4=10只，猫有40×1/5=8只。羊有40−10−8−6=16只。"))),
    lesson(18, "geometry", "staircase-shaded-area", tr("계단 모양의 색칠한 넓이 구하기", "Find the Shaded Area in a Staircase", "求阶梯图中的阴影面积"), tr("전체 직사각형의 넓이를 구한 뒤 삼각형의 넓이를 빼자.", "Find the total rectangle area, then subtract the triangle’s area.", "先求所有小长方形的总面积，再减去三角形的面积。"), [
      step(tr("직사각형의 크기와 넓이 구하기", "Find the Rectangle Dimensions and Total Area", "求小长方形的尺寸和总面积"),
        tr("밑변 10 cm는 같은 너비 5개의 합이므로 직사각형 하나의 너비는 2 cm다. 4층의 높이가 모두 6 cm이므로 한 층의 높이는 1.5 cm이고, 직사각형은 5+4+3+2=14개다.", "The 10 cm base spans five equal widths, so each rectangle is 2 cm wide. Four layers total 6 cm high, so each is 1.5 cm high. There are 5+4+3+2=14 rectangles.", "10厘米底边由5个等宽长方形组成，所以每个宽2厘米。4层总高6厘米，因此每个高1.5厘米。长方形共5+4+3+2=14个。"),
        [80, 232, 304, 367], [line(119, 345, 298, 345), line(115, 241, 115, 342)], ["10 ÷ 5 = 2", "6 ÷ 4 = 1.5", "14 × 2 × 1.5 = 42"]),
      step(tr("직사각형의 넓이에서 삼각형 넓이 빼기", "Subtract the Triangle from the Rectangle Total", "用长方形总面积减去三角形"),
        tr("직사각형들의 넓이의 합은 42 cm²다. 삼각형의 넓이는 10×6÷2=30 cm²이므로 색칠한 부분의 넓이는 12 cm²다.", "The rectangles have total area 42 cm². The triangle has area 10×6÷2=30 cm², leaving 12 cm² shaded.", "所有长方形的总面积为42平方厘米。三角形面积为10×6÷2=30平方厘米，所以阴影面积为12平方厘米。"),
        [80, 232, 304, 368], [[[125, 340], [204, 239], [297, 340], [125, 340]]], ["10×6/2=30", "42−30=12"])
    ], practice(tr("한 변의 길이가 2cm인 정사각형 10개가 서로 겹치지 않게 놓여 하나의 영역을 이룬다. 밑변이 10cm이고 높이가 4cm인 삼각형이 그 영역 안에 완전히 들어 있다. 삼각형이 덮지 않는 영역의 넓이는 몇 cm²인가?", "Ten non-overlapping squares, each with a side length of 2 cm, form one region. A triangle with a base of 10 cm and a height of 4 cm lies entirely inside the region. What is the area of the region not covered by the triangle, in cm²?", "10个边长为2厘米且互不重叠的正方形组成一个区域。一个底为10厘米、高为4厘米的三角形完全位于该区域内。三角形没有覆盖的区域面积是多少平方厘米？"), 20, tr("정사각형 10개의 넓이는 10×(2×2)=40cm²이다. 삼각형의 넓이는 (10×4)÷2=20cm²이다. 따라서 삼각형이 덮지 않는 넓이는 40−20=20cm²이다.", "The total area of the squares is 10×(2×2)=40 cm². The triangle's area is (10×4)÷2=20 cm². So the area not covered by the triangle is 40−20=20 cm².", "10个正方形的总面积是10×(2×2)=40平方厘米。三角形的面积是(10×4)÷2=20平方厘米。因此，三角形没有覆盖的面积是40−20=20平方厘米。"))),
    lesson(19, "number", "equal-height-candle-ratio", tr("남은 높이로 원래 높이의 비 구하기", "Find the Original Height Ratio from Remaining Heights", "根据剩余高度求蜡烛原高之比"), tr("같은 시간 동안 태운 뒤 남은 높이가 원래 높이의 얼마인지 비교하자.", "Compare the fractions of original height remaining after the same burning time.", "在相同燃烧时间后，比较两支蜡烛剩余高度占原高的比例。"), [
      step(tr("3시간 뒤 남은 높이의 비율 구하기", "Find the Remaining Fractions After Three Hours", "求燃烧三小时后的剩余比例"),
        tr("각 양초의 높이가 타는 동안 각각 일정한 속도로 줄어든다고 하자. 첫 번째 양초는 6시간 동안 타므로 3시간 뒤 원래 높이의 1/2이 남고, 두 번째는 8시간 동안 타므로 5/8이 남는다.", "Assume each candle’s height decreases at its own constant rate. The first lasts 6 hours, so 1/2 of its original height remains after 3 hours; the second lasts 8 hours, so 5/8 remains.", "假设每支蜡烛的高度都以各自恒定的速度减少。第一支能燃烧6小时，3小时后剩下原高的1/2；第二支能燃烧8小时，3小时后剩下5/8。"),
        [80, 420, 647, 474], [line(514, 439, 629, 439), line(87, 455, 251, 455)], ["1−3/6=1/2", "1−3/8=5/8"]),
      step(tr("남은 높이를 같다고 놓기", "Set the Remaining Heights Equal", "令两支蜡烛的剩余高度相等"),
        tr("첫 번째 양초의 처음 높이를 a, 두 번째를 b라고 하자. 3시간 뒤 a의 절반과 b의 8분의 5가 같다. 양변에 8을 곱하면 4a=5b이므로 처음 높이의 비 a:b는 5:4다.", "Let a and b be the first and second initial heights. After 3 hours, half of a equals five eighths of b. Multiplying both sides by 8 gives 4a=5b, so the initial-height ratio a:b is 5:4.", "设第一支和第二支蜡烛的初始高度分别为a和b。3小时后，a的一半等于b的八分之五。等式两边乘以8，得4a=5b，因此初始高度之比a:b为5:4。"),
        [80, 420, 647, 477], [line(428, 455, 635, 455), line(88, 472, 263, 472)], ["1/2 × a = 5/8 × b", "4a = 5b", "a : b = 5 : 4"])
    ], practice(tr("첫 번째 양초는 8시간 만에 다 타고, 두 번째 양초는 10시간 만에 다 탄다. 각 양초의 높이는 그 양초가 타는 동안 일정한 비율로 줄어든다. 두 양초를 동시에 켰더니 2시간 후 높이가 같았다. 첫 번째 양초의 처음 높이가 32cm일 때, 두 번째 양초의 처음 높이는 몇 cm인가?", "The first candle burns out in 8 hours, and the second burns out in 10 hours. Each candle's height decreases at a constant rate for that candle; the two rates need not be equal. They are lit at the same time and have equal heights 2 hours later. If the first candle starts at 32 cm, what is the second candle's initial height?", "第一支蜡烛8小时烧完，第二支蜡烛10小时烧完。每支蜡烛的高度都以自身固定的速度减少，两支蜡烛的速度不一定相同。两支蜡烛同时点燃，2小时后高度相同。第一支蜡烛最初高32厘米，第二支蜡烛最初高多少厘米？"), 30, tr("첫 번째 양초는 2시간 동안 전체의 2/8만큼 타므로 남은 높이는 32×3/4=24cm이다. 두 번째 양초는 2시간 후 처음 높이의 4/5가 남는다. 두 높이가 같으므로 두 번째 양초의 처음 높이는 24÷(4/5)=30cm이다.", "In 2 hours, the first candle burns 2/8 of its height, so 32×3/4=24 cm remains. After 2 hours, 4/5 of the second candle's initial height remains. Since the heights are equal, the second candle's initial height is 24÷(4/5)=30 cm.", "2小时后，第一支蜡烛烧掉了原高度的2/8，还剩32×3/4=24厘米。第二支蜡烛2小时后还剩最初高度的4/5。两支蜡烛此时一样高，所以第二支蜡烛最初高24÷(4/5)=30厘米。"))),
    lesson(20, "geometry", "isosceles-triangle-angle-chase", tr("이등변삼각형에서 각 구하기", "Chase Angles in Isosceles Triangles", "利用等腰三角形追求角度"), tr("이등변삼각형의 밑각이 같다는 성질을 이용하고, 삼각형의 내각의 합을 적용하자.", "Use equal base angles in each isosceles triangle, then apply the triangle angle sum.", "先利用两个等腰三角形的底角相等，再使用三角形内角和。"), [
      step(tr("같은 각 표시하기", "Mark the Equal Angles", "标出相等的角"),
        tr("SP=SQ이고 R이 SQ 위에 있으므로 ∠SPQ=∠PQS=∠PQR이다. PQ=PR이므로 ∠PQR=∠PRQ이며, 이 세 각을 모두 x라고 하자.", "Since SP=SQ, ∠SPQ=∠PQS; as R lies on SQ, ∠PQS=∠PQR. Since PQ=PR, ∠PQR=∠PRQ. Call all three angles x.", "因为SP=SQ，所以∠SPQ=∠PQS；R在SQ上，因此∠PQS=∠PQR。又因为PQ=PR，所以∠PQR=∠PRQ。把这三个角都记作x。"),
        [80, 663, 200, 800], [[[163, 773], [167, 763], [173, 754]], [[141, 716], [149, 713], [154, 716]]], ["SP=SQ", "PQ=PR", "∠SPQ=∠PQR=∠PRQ=x"]),
      step(tr("내각의 합으로 x 구하기", "Use the Angle Sum to Find x", "用内角和求x"),
        tr("큰 삼각형의 P각은 36°와 ∠RPQ로 나뉘므로 ∠RPQ=x−36°다. 삼각형 PQR에서 (x−36°)+x+x=180°이므로 x=72°다.", "The angle at P in the large triangle is split into 36° and ∠RPQ, so ∠RPQ=x−36°. In triangle PQR, (x−36°)+x+x=180°, giving x=72°.", "大三角形的P角分成36°和∠RPQ，所以∠RPQ=x−36°。在三角形PQR中，(x−36°)+x+x=180°，解得x=72°。"),
        [80, 663, 200, 800], [[[106, 751], [109, 751], [115, 754], [120, 759]], [[104, 774], [106, 767], [112, 762]]], ["∠SPR=36°", "∠RPQ=x−36°", "3x−36°=180°", "x=72°"])
    ], practice(tr("삼각형 PSQ에서 R은 선분 SQ 위에 있고 S와 Q 사이에 있다. SP=SQ이고 PQ=PR이다. ∠SPR=30°일 때, ∠PQR의 크기는 몇 도인가?", "In triangle PSQ, R lies between S and Q on segment SQ. SP=SQ and PQ=PR. If ∠SPR=30°, what is ∠PQR in degrees?", "在三角形PSQ中，R在线段SQ上，且位于S和Q之间。SP=SQ，PQ=PR。若∠SPR=30°，∠PQR是多少度？"), 70, tr("∠SPQ, ∠PQR, ∠PRQ를 각각 x라고 하자. SP=SQ이므로 ∠SPQ=∠PQS이고, S, R, Q가 한 직선 위에 있으므로 ∠PQS=∠PQR이다. 또 PQ=PR이므로 ∠PQR=∠PRQ이다. 따라서 세 각은 모두 x이다. ∠SPR=30°이므로 ∠RPQ=x−30°이다. 삼각형 PQR의 내각의 합을 이용하면 3x−30=180이므로 x=70이다. 따라서 ∠PQR=70°이다.", "Let x be the common measure of ∠SPQ, ∠PQR, and ∠PRQ. Since SP=SQ, ∠SPQ=∠PQS. Because S, R, and Q lie on one straight line, ∠PQS=∠PQR. Also, PQ=PR, so ∠PQR=∠PRQ. Thus all three angles are x. Since ∠SPR=30°, ∠RPQ=x−30°. The angles in triangle PQR give 3x−30=180, so x=70. Therefore, ∠PQR=70°.", "设∠SPQ、∠PQR和∠PRQ的共同度数为x。因为SP=SQ，所以∠SPQ=∠PQS。S、R、Q在同一直线上，所以∠PQS=∠PQR。又因为PQ=PR，所以∠PQR=∠PRQ。因此这三个角都等于x。由于∠SPR=30°，所以∠RPQ=x−30°。根据三角形PQR的内角和，3x−30=180，因此x=70。所以∠PQR=70°。"))),
    lesson(21, "number", "diameter-count", tr("원 위에 같은 간격으로 놓인 정수", "Equally Spaced Integers on a Circle", "圆周上的等距整数"), tr("지름의 양 끝에 있는 정수 사이에는 몇 칸이 있을까요?", "How far apart are the integers at the ends of a diameter?", "直径两端的整数相差多少？"), [
      step(tr("반원에서 간격 수 구하기", "Find the intervals in a semicircle", "找出半圆上的间隔数"),
        tr("지름의 양 끝은 7과 23입니다. 그 사이에는 23−7=16칸이 있습니다.", "The diameter endpoints are 7 and 23. There are 23−7=16 intervals between them.", "直径两端是 7 和 23。它们之间有 23−7=16 个间隔。"),
        [83, 250, 176, 350], [line(107, 330, 149, 258), line(103, 333, 111, 329), line(145, 259, 153, 255)], ["23-7=16"]),
      step(tr("원 전체의 간격 수 구하기", "Find the intervals around the whole circle", "求整圆上的间隔数"),
        tr("반원은 원의 절반입니다. 원 전체에는 2×16=32칸이 있으므로 n=32입니다.", "A semicircle is half the circle. The whole circle has 2×16=32 intervals, so n=32.", "半圆是整圆的一半。整圆有 2×16=32 个间隔，所以 n=32。"),
        [83, 245, 182, 352], [[[149, 255], [165, 272], [172, 295], [163, 320], [145, 338], [121, 342], [108, 337]]], ["2 × 16 = 32"])
    ], practice(tr("연속된 정수 1, 2, 3, ..., n을 원 위에 순서대로 같은 간격으로 표시했습니다. 지름의 양 끝에 표시된 수가 5와 17일 때, n은 얼마입니까?", "The consecutive integers 1, 2, 3, ..., n are labelled at equal intervals in order around a circle. If 5 and 17 are at opposite ends of a diameter, what is n?", "将连续整数 1、2、3、……、n 按顺序以相等的间隔标在圆周上。若直径的两个端点分别标着 5 和 17，求 n。"), 24, tr("지름의 양 끝에 있는 수는 원 위에서 서로 마주 보므로, 표시된 수의 순서상 간격은 전체 수의 절반입니다. 17과 5의 차는 12이므로 n/2=12, 따라서 n=24입니다.", "The numbers at opposite ends of a diameter are halfway around the circle from each other, so their difference in the sequence is half the total number of labels. Since 17−5=12, n/2=12 and therefore n=24.", "直径两端的数在圆周上相隔一半的标数，因此它们在数列中的差是标数总数的一半。因为 17−5=12，所以 n/2=12，得 n=24。"))),
    lesson(22, "number", "unit-price-revenue", tr("판매액으로 병당 가격 구하기", "Find a Unit Price from Revenue", "由销售额求单价"), tr("먼저 판 음료의 판매액을 구한 뒤 병당 가격을 구해 보세요.", "Find the revenue from the bottles sold, then find the price per bottle.", "先求售出部分的总收入，再求每瓶的单价。"), [
      step(tr("음료 40병의 판매액 구하기", "Find the revenue from 40 bottles", "求卖出 40 瓶的收入"),
        tr("처음 가진 현금은 €50이었습니다. 음료 40병을 판 뒤 현금이 €10 늘었으므로, 40병의 판매액은 €60입니다.", "The starting cash was €50. After selling 40 bottles, there was €10 more, so those 40 bottles brought in €60.", "开始时有 €50。卖出 40 瓶后，比开始时多 €10，所以这 40 瓶收入是 €60。"),
        [80, 402, 650, 447], [line(205, 421, 454, 421), line(209, 438, 629, 438)], ["50+10=60"]),
      step(tr("병당 가격과 전체 판매액 구하기", "Find the price per bottle and total revenue", "求每瓶单价和总收入"),
        tr("병당 판매가는 €60÷40=€1.50입니다. 50병을 모두 팔면 50×€1.50=€75를 받습니다.", "The selling price is €60÷40=€1.50 per bottle. Selling all 50 bottles brings in 50×€1.50=€75.", "每瓶售价是 €60÷40=€1.50。卖完 50 瓶的总收入是 50×€1.50=€75。"),
        [80, 525, 491, 558], [rect(244, 535, 354, 553)], ["60 ÷ 40 = 1.5", "50 × 1.5 = 75"])
    ], practice(tr("판매자가 음료 30개를 개당 €2에 사서 €60을 썼습니다. 24개를 판 뒤 처음보다 현금이 €12 더 많습니다. 병당 가격이 같다면 30개를 모두 팔 때 판매액은 얼마일까요?", "A seller buys 30 drinks at €2 each, spending €60. After selling 24, the seller has €12 more cash than at the start. At the same price per bottle, how much revenue is made from selling all 30?", "一位商人以每瓶 €2 买入 30 瓶饮料，共花 €60。卖出 24 瓶后，他的现金比开始时多 €12；若每瓶售价相同，卖完 30 瓶共收入多少？"), 90, tr("24병의 판매액은 €60+€12=€72이므로, 병당 가격은 €72÷24=€3입니다. 30병의 판매액은 30×€3=€90입니다.", "Revenue from 24 bottles is €60+€12=€72, so each bottle costs €72÷24=€3. Revenue from all 30 is 30×€3=€90.", "卖出 24 瓶的收入是 €60+€12=€72，每瓶 €72÷24=€3。卖完 30 瓶收入 30×€3=€90。"))),
    lesson(23, "counting", "grid-edge-colouring", tr("격자 변 색칠하기", "Colours on Grid Edges", "方格边上的颜色"), tr("변 막대 하나는 최대 두 칸에 필요한 색을 줄 수 있습니다. 이를 이용해 필요한 막대 수의 최솟값을 구한 뒤, 실제 배치를 확인해 보세요.", "One edge stick can provide the required colour to at most two cells. Use this to find a lower bound, then check an arrangement.", "一根边棒最多能为两个方格提供所需颜色。先用这个事实求下界，再检查排列。"), [
      step(tr("초록 변은 적어도 다섯 개 필요하다", "At least five green edges are needed", "至少需要五条绿色边"),
        tr("아홉 칸마다 초록 변이 하나씩 필요하다. 초록 변 하나는 최대 두 칸이 함께 쓸 수 있으므로, 초록 변은 적어도 다섯 개 필요하다.", "Each of the nine cells needs a green edge. One green edge can be shared by at most two cells, so at least five green edges are needed.", "九个小格都各需要一条绿色边。一条绿色边最多供两个小格共用，所以至少需要五条绿色边。"),
        [84, 725, 199, 840], [rect(100, 744, 104, 748), rect(100, 779, 104, 783), rect(100, 814, 104, 818), rect(136, 744, 140, 748), rect(136, 779, 140, 783), rect(136, 814, 140, 818), rect(171, 744, 175, 748), rect(171, 779, 175, 783), rect(171, 814, 175, 818)], ["4 × 2 < 9 ≤ 5 × 2"]),
      { ...step(tr("다섯 개로 만들 수 있다", "Five edges are enough", "五条边就够了"),
        tr("그림에서 첫째 줄과 둘째 줄 사이의 초록 변 세 개가 여섯 칸을 덮고, 아래쪽의 초록 변 두 개가 나머지 세 칸을 덮는다. 그림에서는 각 칸의 네 변이 서로 다른 색이므로, 초록 변 다섯 개로 조건을 만족한다.", "In the diagram, the three green edges between the first and second rows cover six cells. The two green edges near the bottom cover the other three. Each cell has four edges of different colours, so five green edges satisfy the conditions.", "图中，第一行和第二行之间的三条绿色边覆盖六个小格，靠近底部的两条绿色边覆盖其余三个小格。每个小格的四条边颜色各不相同，因此五条绿色边满足条件。"),
        [84, 725, 199, 840], [line(88, 763, 195, 763), line(122, 801, 122, 835), line(158, 834, 193, 834)], ["3+1+1=5"]), diagram: colourArrangement }
    ], practice(tr("2×3 격자에서 모든 칸이 초록색 변 막대 하나 이상과 닿아야 합니다. 초록색 막대 하나는 최대 두 칸에 닿을 수 있습니다. 초록색 막대는 최소 몇 개 필요할까요?", "In a 2×3 grid, every cell must touch at least one green edge stick. One green stick can touch at most two cells. What is the minimum number of green sticks?", "在一个 2×3 方格中，每个小方格都必须接触至少一根绿边棒。一根绿棒最多接触两个小方格。最少需要多少根绿棒？"), 3, tr("칸은 모두 6개이므로 최소 올림(6÷2)=3개의 막대가 필요합니다. 세 막대를 각각 두 칸씩 덮도록 변에 놓습니다.", "There are 6 cells, so at least ceil(6÷2)=3 sticks are needed. Place three sticks on edges that cover the six cells in pairs.", "共有 6 个小方格，所以至少需要 ceil(6÷2)=3 根。把三根绿棒放在能成对覆盖六格的边上即可。"))),
    lesson(24, "geometry", "cube-net-path", tr("정육면체 전개도 위의 길", "A Path on a Cube Net", "立方体展开图上的路径"), tr("전개도의 면을 접어 정육면체를 만들고, 길의 양 끝이 어디서 만나는지 따라가 보세요.", "Fold the faces of the net into a cube and track which path endpoints meet.", "把展开图的面折成立方体，追踪路径端点如何相接。"), [
      step(tr("접었을 때 만나는 끝 찾기", "Pair the endpoints that meet after folding", "配对折叠后相接的端点"),
        tr("접으면 P의 왼쪽 위 끝은 R의 위쪽 끝과 만납니다. R의 오른쪽 끝은 Q의 왼쪽 끝과 만납니다.", "After folding, the upper-left end of P meets the upper end of R; the right end of R meets the left end of Q.", "折成立方体后，P 的左上端接到 R 的上端；R 的右端接到 Q 的左端。"),
        [261, 287, 370, 371], [rect(270, 302, 279, 311), rect(341, 313, 351, 321), rect(351, 322, 360, 332), rect(270, 323, 279, 331)], [], [[267, 296, tr("①", "①", "①")], [343, 307, tr("①", "①", "①")], [361, 337, tr("②", "②", "②")], [262, 343, tr("②", "②", "②")]]),
      step(tr("길이 하나의 고리인지 확인하기", "Check that the path forms one loop", "确认路径形成一个环"),
        tr("Q의 아래쪽 끝은 P의 아래쪽 끝과 만납니다. 이 세 곳이 이어져 하나의 연속된 고리를 만듭니다.", "The lower end of Q meets the bottom end of P. These three joins close into one continuous loop.", "Q 的下端接到 P 的底端。三处接缝依次闭合，整条路径形成一个环。"),
        [261, 287, 370, 371], [rect(281, 333, 290, 342), rect(322, 352, 330, 361)], [], [[280, 354, tr("③", "③", "③")], [327, 368, tr("③", "③", "③")]])
    ], practice(tr("정육면체의 전개도에 열린 곡선 두 개가 그려져 있습니다. 첫 번째 곡선은 A에서 시작하여 B에서 끝나고, 두 번째 곡선은 C에서 시작하여 D에서 끝납니다. 전개도를 접어 정육면체를 만들면 A와 C가 만나고 B와 D가 만납니다. 접은 뒤 곡선들은 몇 개의 닫힌 고리를 이룹니까?", "Two open curves are drawn on a net of a cube. The first curve runs from A to B, and the second runs from C to D. When the net is folded to make a cube, A meets C and B meets D. How many closed loops do the curves form after folding?", "一个正方体展开图上画有两条开放曲线。第一条曲线从 A 延伸到 B，第二条曲线从 C 延伸到 D。将展开图折叠成正方体后，A 与 C 重合，B 与 D 重合。折叠后这些曲线形成几个闭合环？"), 1, tr("A에서 출발해 첫 번째 곡선을 따라 B로 갑니다. B와 D가 만나므로 두 번째 곡선을 따라 D에서 C로 간 뒤, C와 A가 만나므로 출발점으로 돌아옵니다. 따라서 닫힌 고리는 1개입니다.", "Start at A and follow the first curve to B. Since B meets D, continue along the second curve from D to C. Since C meets A, this returns to the starting point. Thus, there is 1 closed loop.", "从 A 出发，沿第一条曲线到达 B。由于 B 与 D 重合，接着沿第二条曲线从 D 走到 C。由于 C 与 A 重合，路线回到起点。因此形成 1 个闭合环。"))),
    lesson(25, "number", "fractional-countdown", tr("분수만큼 초콜릿 먹기", "Eating Chocolates by Fractions", "按分数依次吃巧克力"), tr("매일 전날 남은 양의 1/n만큼 먹습니다. 남는 양에서 규칙을 찾아보세요.", "Each day she eats 1/n of what remains from the previous day. Look for a pattern in the amounts left.", "每天吃掉前一天剩下的 1/n，观察剩余数量的规律。"), [
      step(tr("매일 남는 양 구하기", "Find how many remain each day", "找出每天剩下的数量"),
        tr("월요일에는 60개의 10분의 1인 6개를 먹어 54개가 남습니다. 이후에도 매일 6개씩 먹으므로 48, 42, 36, 30, 24, 18, 12개가 남습니다.", "On Monday she eats 1/10 of 60, leaving 54. Each following day she also eats 6, leaving 48, 42, 36, 30, 24, 18, then 12.", "星期一吃掉 60 的 1/10，剩下 54。之后每天也吃掉 6，剩余量依次为 48、42、36、30、24、18、12。"),
        [82, 389, 644, 427], [line(361, 407, 635, 407), line(89, 424, 531, 424)], ["60/10=6", "54,48,42,36,30,24,18,12"]),
      step(tr("절반을 먹을 때 멈추기", "Stop when she eats one half", "在吃掉一半时停止"),
        tr("12개가 남았을 때 다음 분수는 2분의 1이므로 6개를 먹습니다. 12−6=6개가 남으니, 분모가 1이 될 때까지 계속하지 않습니다.", "When 12 remain, the next fraction is 1/2, so she eats 6. She has 12−6=6 left; do not continue to denominator 1.", "剩下 12 个时，下一次吃掉 1/2，也就是 6 个。她还剩 12−6=6 个；不再继续到分母为 1。"),
        [83, 410, 644, 456], [line(355, 439, 631, 439)], ["12 × (1 − 1/2) = 6"])
    ], practice(tr("봉지에 사탕 72개가 있습니다. 첫날에는 12분의 1을 먹고, 그다음 날부터는 남은 양의 11분의 1, 10분의 1 순서로 먹으며 2분의 1 단계에서 멈춥니다. 사탕은 몇 개 남을까요?", "A bag has 72 sweets. On the first day, 1/12 are eaten; on each following day, 1/11, then 1/10, and so on of the remainder is eaten, stopping at 1/2. How many sweets are left?", "一袋有 72 颗糖。第一天吃掉 1/12，之后每天吃掉前一天剩余量的 1/11、1/10，依此类推，直到吃掉 1/2 为止。最后剩下多少颗？"), 6, tr("첫날에는 72÷12=6개를 먹고, 이후에도 매일 6개씩 먹습니다. 12개가 남았을 때 절반을 먹으면 6개가 남습니다.", "The first day she eats 72÷12=6 sweets, and each following day she also eats 6. When 12 remain, she eats half and 6 are left.", "第一天吃掉 72÷12=6 颗，之后每天也吃掉 6 颗。剩下 12 颗时吃掉一半，最后剩下 6 颗。"))),
    lesson(26, "geometry", "triangle-colouring", tr("이웃한 삼각형의 색칠", "Colouring Adjacent Triangles", "相邻三角形的涂色"), tr("각 삼각형의 세 꼭짓점은 서로 다른 색이어야 합니다. 변을 공유하는 두 삼각형을 비교해 보세요.", "The three vertices of each triangle must have different colours. Compare the two triangles that share an edge.", "每个三角形的三个顶点必须使用三种不同的颜色。比较共享一条边的两个三角形。"), [
      step(tr("첫 번째 삼각형의 꼭짓점 색칠하기", "Colour the vertices of the first triangle", "给第一个三角形的顶点着色"),
        tr("2–5–6 삼각형의 세 원은 서로 모두 연결되어 있습니다. 따라서 2, 5, 6은 각각 다른 색이어야 합니다.", "The three circles in triangle 2–5–6 are pairwise connected, so 2, 5 and 6 must have three different colours.", "三角形 2–5–6 的三个圆圈两两相连，因此 2、5、6 必须使用三种不同颜色。"),
        [77, 691, 297, 785], [line(163, 716, 111, 765), line(111, 765, 164, 765), line(164, 765, 163, 716)], ["2≠5", "5≠6", "2≠6"]),
      step(tr("변을 공유하는 두 번째 삼각형 비교하기", "Compare the second triangle sharing the edge", "比较共享边的第二个三角形"),
        tr("2–6–8 삼각형은 첫 번째 삼각형과 변 2–6을 공유합니다. 원 8은 2나 6과 같은 색을 쓸 수 없으므로 5와 같은 색이어야 합니다.", "Triangle 2–6–8 shares edge 2–6 with the first triangle. Circle 8 cannot use the colour of 2 or 6, so it must match 5.", "三角形 2–6–8 与前一个三角形共享边 2–6。圆圈 8 不能用 2 或 6 的颜色，所以必须与 5 同色。"),
        [77, 691, 297, 785], [line(161, 710, 161, 769), line(161, 769, 285, 769), line(285, 769, 161, 710), rect(79, 759, 104, 781), rect(271, 759, 296, 781)], [])
    ], practice(tr("두 삼각형이 한 변을 공유합니다. 각 삼각형의 세 꼭짓점은 서로 다른 색이어야 합니다. 필요한 색의 최솟값은 얼마일까요?", "Two triangles share an edge. The three vertices of each triangle must have different colours. What is the minimum number of colours needed?", "两个三角形共享一条边。每个三角形的三个顶点都必须使用不同颜色。最少需要几种颜色？"), 3, tr("어느 삼각형이든 서로 연결된 세 꼭짓점에는 서로 다른 색 세 가지가 필요합니다. 변을 공유해도 색을 더 추가할 필요는 없으므로 3가지가 필요합니다.", "The three pairwise-connected vertices of either triangle need three different colours. Sharing an edge requires no additional colour, so 3 are needed.", "任意一个三角形的三个顶点都两两相连，必须使用三种不同颜色；共享边不会增加所需颜色数。因此需要 3 种。"))),
    lesson(27, "algebra", "ratio-change-fixed-amount", tr("한 금액이 그대로일 때 비율 바꾸기", "Changing Ratios with One Amount Unchanged", "比值改变与一方金额不变"), tr("변하지 않는 금액을 두 비율에서 같은 부분 수로 나타내고, 다른 금액의 감소량을 비교하세요.", "Give the unchanged amount the same number of parts in both ratios, then compare the decrease in the other amount.", "把没有变化的一方设成相同份数，再比较另一方减少的份数。"), [
      step(tr("플로라를 같은 부분 수로 나타내기", "Use the same number of parts for Flora", "统一弗洛拉的份数"),
        tr("리아와 플로라의 처음 비율은 5:3이고, 나중 비율은 3:5입니다. 플로라를 두 경우 모두 15부분으로 두면 리아는 처음에 25부분, 나중에 9부분입니다.", "Ria and Flora's original ratio is 5:3, and the new ratio is 3:5. If Flora is 15 parts in both, Ria has 25 parts originally and 9 parts afterwards.", "莉亚与弗洛拉最初的存款比是 5:3，后来是 3:5。把弗洛拉都看作 15 份，则莉亚最初有 25 份，后来有 9 份。"),
        [80, 138, 650, 195], [line(406, 154, 637, 154), line(366, 171, 522, 171)], ["25 : 15 = 5 : 3", "9 : 15 = 3 : 5"]),
      step(tr("감소량으로 리아의 처음 저축액 구하기", "Use the decrease to find Ria's original savings", "由差额求莉亚原有存款"),
        tr("리아의 저축액은 25−9=16부분 줄었고, 이는 €160짜리 태블릿 가격과 같습니다. 1부분은 €10이므로 리아의 처음 저축액은 25×€10=€250입니다.", "Ria's savings decreased by 25−9=16 parts, equal to the €160 tablet cost. Each part is €10, so Ria originally had 25×€10=€250.", "莉亚的存款减少了 25−9=16 份，正好是平板电脑的 €160。每份是 €10，所以莉亚原有 25×€10=€250。"),
        [80, 263, 520, 291], [rect(280, 270, 335, 289)], ["25 − 9 = 16", "160 ÷ 16 = 10", "25 × 10 = 250"])
    ], practice(tr("처음에 알리와 벨라의 저축액 비율은 4:3입니다. 알리가 €80을 쓴 뒤 비율은 2:3이 되고, 벨라의 저축액은 그대로입니다. 알리는 처음에 몇 유로를 가지고 있었을까요?", "Initially, Ali and Bella's savings are in the ratio 4:3. After Ali spends €80, the ratio becomes 2:3; Bella's savings are unchanged. How many euros did Ali have originally?", "最初，阿里的存款与贝拉的存款比是 4:3。阿里花 €80 后，两人的存款比变成 2:3；贝拉的存款没有变化。阿里最初有多少欧元？"), 160, tr("벨라의 변하지 않은 저축액을 9부분으로 두면 알리는 처음에 12부분, 나중에 6부분입니다. 6부분이 €80이므로 12부분은 €160입니다.", "Let Bella's unchanged savings be 9 parts. Ali had 12 parts originally and 6 afterwards. Since 6 parts equal €80, 12 parts equal €160.", "把贝拉不变的存款看作 9 份，则阿里最初有 12 份，后来有 6 份。6 份是 €80，所以 12 份是 €160。"))),
    lesson(28, "counting", "pairwise-tournament-games", tr("팀 사이 경기 수 세기", "Counting Games Between Teams", "计算队伍之间的比赛总数"), tr("먼저 팀끼리 만들 수 있는 짝의 수를 구한 뒤, 각 짝 사이의 경기 수를 곱하세요.", "Count pairs of teams first, then multiply by the games played between each pair.", "先数队伍配对，再乘每一对队伍之间的比赛数。"), [
      step(tr("팀 한 쌍의 경기 수 구하기", "Find the games played by each pair", "求每一对队伍的比赛数"),
        tr("각 팀에는 선수 3명이 있고, 한 팀의 선수는 상대 팀 선수 3명과 각각 한 번씩 경기합니다. 따라서 팀 한 쌍 사이에는 3×3=9경기가 있습니다.", "Each team has 3 players, and each plays once against each of the other team's 3 players. That is 3×3=9 games per pair of teams.", "每队有 3 名选手，与另一队的 3 名选手各赛一场。因此每一对队伍之间有 3×3=9 场比赛。"),
        [80, 308, 650, 367], [line(122, 331, 341, 331), line(88, 345, 262, 345)], ["3 × 3 = 9"]),
      step(tr("가능한 팀 수 비교하기", "Compare possible numbers of teams", "比较可能的队伍数"),
        tr("팀이 7개면 짝은 21개이고 경기는 21×9=189번입니다. 팀이 8개면 짝은 28개이고 경기는 28×9=252번으로 250번을 넘으므로, 최대 팀 수는 7개입니다.", "Seven teams make 21 pairs and 21×9=189 games. Eight teams make 28 pairs and 28×9=252 games, exceeding the 250-game limit, so the maximum is 7 teams.", "7 队有 21 对，共 21×9=189 场；8 队有 28 对，共 28×9=252 场，超过 250 场上限。因此最多有 7 队。"),
        [80, 438, 481, 470], [rect(431, 445, 475, 464)], ["21 × 9 = 189", "28 × 9 = 252"])
    ], practice(tr("팀 한 쌍마다 경기를 2번씩 하고, 전체 경기는 130번을 넘을 수 없습니다. 가능한 팀 수의 최댓값은 얼마일까요?", "There are 2 games between each pair of teams, and no more than 130 games in total. What is the greatest possible number of teams?", "每对队伍之间安排 2 场比赛，总场数不超过 130。最多可以有多少支队伍？"), 11, tr("팀이 11개면 짝은 11×10÷2=55개이고 경기는 110번입니다. 팀이 12개면 짝은 66개이고 경기는 132번으로 제한을 넘습니다. 최댓값은 11개입니다.", "Eleven teams make 11×10÷2=55 pairs, or 110 games. Twelve teams make 66 pairs, or 132 games, which exceeds the limit. The maximum is 11.", "11 支队伍有 11×10÷2=55 对，共 110 场；12 支队伍有 66 对，共 132 场，超过上限。因此最多 11 支队伍。"))),
    lesson(29, "geometry", "shaded-area-midpoints", tr("중점을 이용한 색칠한 넓이", "Shaded Area Using Midpoints", "利用中点求阴影面积"), tr("삼각형의 높이를 정사각형의 한 변 길이로 나타낸 뒤 넓이를 비교하세요.", "Express the triangle heights in terms of the square's side, then compare their areas.", "用正方形边长表示三角形的高，再比较面积。"), [
      step(tr("교점이 밑변에서 얼마나 높은지 구하기", "Find the intersection's height above the base", "求交点到下边的距离"),
        tr("P와 Q는 변의 중점입니다. 대칭이므로 AQ와 BP는 가로의 중점에서 만나고, X는 AB에서 한 변 길이의 4분의 1만큼 위에 있습니다.", "P and Q are midpoints of the side edges. By symmetry, AQ and BP meet at the midpoint of the width, and X is 1/4 of a side above AB.", "P、Q 是两侧边的中点。由对称性，AQ 与 BP 交于正方形宽度的中点，X 到 AB 的高度是边长的 1/4。"),
        [76, 554, 204, 697], [[[98, 631], [142, 652], [185, 675]], [[185, 631], [142, 652], [98, 675]], line(142, 652, 142, 674)], ["1/2 × 1/2 = 1/4"]),
      step(tr("빼서 색칠한 넓이 구하기", "Subtract to find the shaded area", "相减求阴影部分"),
        tr("삼각형 ABR의 넓이는 정사각형 넓이의 2분의 1이고, 삼각형 ABX의 넓이는 8분의 1입니다. 색칠한 부분의 비율은 2분의 1−8분의 1=8분의 3입니다.", "Triangle ABR has area 1/2 of the square, and triangle ABX has area 1/8. The shaded fraction is 1/2−1/8=3/8.", "三角形 ABR 的面积是正方形的 1/2，三角形 ABX 的面积是 1/8。阴影部分占 1/2−1/8=3/8。"),
        [76, 554, 204, 697], [[[98, 674], [142, 587], [185, 674], [98, 674]], [[98, 674], [142, 652], [185, 674]]], ["1/2-1/8=3/8"])
    ], practice(tr("정사각형 ABCD의 한 변의 길이는 8 cm입니다. A는 왼쪽 아래 꼭짓점, B는 오른쪽 아래 꼭짓점, C는 오른쪽 위 꼭짓점, D는 왼쪽 위 꼭짓점입니다. R은 CD의 중점, P는 DA의 중점, Q는 BC의 중점입니다. 선분 AQ와 선분 BP의 교점을 X라 할 때, 삼각형 ABR의 내부에서 삼각형 ABX의 내부를 제외한 부분의 넓이를 구하세요. 답은 cm²로 나타내세요.", "Square ABCD has side length 8 cm. A is the bottom-left vertex, B the bottom-right vertex, C the top-right vertex, and D the top-left vertex. R is the midpoint of CD, P is the midpoint of DA, and Q is the midpoint of BC. Let X be the intersection of AQ and BP. Find the area, in cm², of the part of triangle ABR that lies outside triangle ABX.", "正方形 ABCD 的边长为 8 cm。A、B、C、D 分别是左下、右下、右上、左上顶点。R 是 CD 的中点，P 是 DA 的中点，Q 是 BC 的中点。设 X 为 AQ 与 BP 的交点。求三角形 ABR 内部但在三角形 ABX 外部的部分的面积，答案用 cm² 表示。"), 24, tr("삼각형 ABR의 밑변 AB에 대한 높이는 8 cm이므로 넓이는 (8×8)÷2=32 cm²입니다. P와 Q는 각각 DA와 BC의 중점이므로 AQ와 BP의 교점 X는 AB에서 2 cm 떨어져 있습니다. 따라서 삼각형 ABX의 넓이는 (8×2)÷2=8 cm²입니다. 구하는 넓이는 32−8=24 cm²입니다.", "The height of triangle ABR above base AB is 8 cm, so its area is (8×8)÷2=32 cm². Since P and Q are the midpoints of DA and BC, the intersection X of AQ and BP is 2 cm above AB. Thus, the area of triangle ABX is (8×2)÷2=8 cm². The required area is 32−8=24 cm².", "以 AB 为底边，三角形 ABR 的高为 8 cm，因此面积为 (8×8)÷2=32 cm²。由于 P 和 Q 分别是 DA 和 BC 的中点，AQ 与 BP 的交点 X 距 AB 为 2 cm。因此三角形 ABX 的面积为 (8×2)÷2=8 cm²。所求面积为 32−8=24 cm²。"))),
    lesson(30, "algebra", "overlapping-block-sums", tr("연속된 객차의 승객 수", "Passenger Totals in Consecutive Carriages", "相邻车厢的乘客总数"), tr("객차 다섯 칸씩 묶은 겹치는 구간을 비교하고, 공통된 항을 지워 보세요.", "Compare overlapping blocks of five carriages and cancel their common terms.", "比较重叠的五节车厢组，消去相同项。"), [
      step(tr("승객 수가 다섯 칸마다 반복됨을 보이기", "Show that counts repeat every five carriages", "证明每隔五节车厢人数相同"),
        tr("연속한 객차 다섯 칸마다 승객이 199명입니다. 구간을 한 칸 옮겨 두 합을 빼면 빠진 객차의 승객 수와 새로 들어온 객차의 승객 수가 같아져, 승객 수가 다섯 칸마다 반복됩니다.", "Any five consecutive carriages contain 199 passengers. Shift the block by one carriage and subtract the two sums: the carriage leaving equals the one entering, so counts repeat every five carriages.", "任意连续五节车厢共 199 人。把车厢组向后移一节并相减，可知移出的车厢与新加入的车厢人数相同，因此相隔五节的车厢人数相同。"),
        [81, 741, 646, 799], [line(533, 761, 632, 761), line(86, 778, 376, 778)], ["c₁ = c₆ = c₁₁ = c₁₆"]),
      step(tr("가운데 두 객차의 승객 수 구하기", "Find the total in the middle two carriages", "求中间两节车厢的人数"),
        tr("처음 15칸에는 199×3=597명이 있으므로 마지막 세 칸에는 700−597=103명이 있습니다. 이 수는 처음 세 칸의 합과 같으므로 4번과 5번 객차, 9번과 10번 객차에는 각각 199−103=96명이 있습니다.", "The first 15 total 597, leaving 103 in the final three. The first three also total 103. Carriages 4–5 and 9–10 each total 199−103=96.", "前 15 节车厢分成三组，每组 199 人，共 597 人，因此最后三节有 700−597=103 人。最后三节与第一组三节人数相同，故第一组三节有 103 人；第 4、5 节共 199−103=96 人，第 9、10 节也相同。"),
        [81, 851, 468, 882], [rect(358, 859, 400, 876)], ["3 × 199 = 597", "700 − 597 = 103", "199 − 103 = 96"])
    ], practice(tr("기차에는 객차 18량이 있습니다. 연속된 객차 5량마다 승객이 모두 210명씩 타고 있습니다. 마지막 객차 3량에는 승객이 모두 117명 타고 있습니다. 기차의 가운데 두 객차에는 승객이 모두 몇 명 타고 있습니까?", "A train has 18 carriages. Every set of 5 consecutive carriages has a total of 210 passengers. The last 3 carriages have a total of 117 passengers. How many passengers are there altogether in the two middle carriages?", "一列火车有 18 节车厢。任意连续 5 节车厢的乘客总数都是 210 人。最后 3 节车厢共有 117 名乘客。中间两节车厢合计有多少名乘客？"), 93, tr("연속된 5량의 승객 수 합이 항상 같으므로 객차별 승객 수는 5량마다 반복됩니다. 따라서 마지막 3량의 승객 수 합은 첫 3량의 합과 같아 117명입니다. 첫 5량에는 210명이 있으므로 4량과 5량의 합은 210−117=93명입니다. 9량과 10량은 각각 4량과 5량에서 5량 뒤에 있으므로 두 객차의 승객 수 합도 93명입니다.", "Since every set of 5 consecutive carriages has the same passenger total, the passenger counts repeat every 5 carriages. Thus, the last 3 carriages have the same total as the first 3: 117 passengers. The first 5 carriages have 210 passengers, so carriages 4 and 5 together have 210−117=93 passengers. Carriages 9 and 10 have the same respective counts as carriages 4 and 5, so together they have 93 passengers.", "由于任意连续 5 节车厢的乘客总数都相同，各节车厢的乘客人数每隔 5 节重复。因此，最后 3 节车厢的乘客总数与最前面 3 节相同，为 117 人。最前面 5 节共有 210 人，所以第 4、5 节合计有 210−117=93 人。第 9、10 节的乘客人数分别与第 4、5 节相同，因此两节合计有 93 人。")))
  ];
});
