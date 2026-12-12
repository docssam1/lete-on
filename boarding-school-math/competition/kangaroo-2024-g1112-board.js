(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2024Grade1112 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the six-page Thales Foundation paper.
  const pageEnds = [6, 11, 16, 22, 27, 30];
  const answers = "CCEDDBCBBBCCDEACAEBADEBDAAAEDB";
  const questionFrames = [
    [53,78,691,238], [53,244,679,320], [53,325,679,414], [53,420,688,616], [53,632,689,755], [53,765,551,843],
    [53,80,676,215], [53,224,676,331], [53,335,676,475], [53,478,676,695], [53,703,666,806],
    [53,84,672,245], [53,255,676,440], [53,451,674,588], [53,595,675,695], [53,693,677,930],
    [52,81,627,163], [52,169,672,223], [52,249,667,385], [52,394,674,535], [52,538,674,721], [52,729,673,932],
    [52,81,675,231], [52,241,675,362], [52,368,676,472], [52,482,673,592], [52,601,668,833],
    [52,80,669,196], [52,208,678,310], [52,319,672,392]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames);

  const splitRows = ["w./.w./", ".......", "/.w./.w", ".......", "w./.w./"];
  const faceColours = [4,5,3,5,4,1,5,4,3,4,5,2,1,2,3,2,1,2,5,4,3,4,5,1,4,5,3,5,4,2,1,2,3,2,1,2,4,1,3,4,5,1,4,5,3,4,1];
  const gridFaces = splitRows.flatMap((row, y) => Array.from(row).flatMap((split, x) => {
    const a = [x,y], b = [x+1,y], c = [x+1,y+1], d = [x,y+1];
    if (split === "/") return [[a,b,d],[b,c,d]];
    if (split === "w") return [[a,b,c],[a,c,d]];
    return [[a,b,c,d]];
  }));
  const gridPoint = ([x,y]) => [5+x*11,4+y*11];
  const palette = ["#f4d5a1","#c1ded5","#d7e7fa","#ebd4e8","#e9ecb7"];
  const colouredGrid = {
    viewBox: [0,0,87,63],
    label: tr("다섯 색으로 완성한 배치예요. 꼭짓점을 공유하는 도형끼리는 색과 번호가 달라요.", "This five-colour layout gives different colours and numbers to any shapes that share a vertex.", "这是一种五色涂法。凡是共用顶点的图形，颜色和编号均不同。"),
    shapes: gridFaces.flatMap((face, id) => {
      const points = face.map(gridPoint);
      const x = points.reduce((sum,p) => sum + p[0],0)/points.length;
      const y = points.reduce((sum,p) => sum + p[1],0)/points.length;
      const colour = faceColours[id];
      return [
        ["polygon", {points:points.map(p=>p.join(",")).join(" "),style:"fill:"+palette[colour-1]+";stroke:#425165;stroke-width:.5"}],
        ["text", {x, y:y+1.2, "text-anchor":"middle", class:"mini-label", style:"font-size:4px"},String(colour)]
      ];
    })
  };

  return [
    lesson(1, "geometry", "join-pentagon-paths-into-one-crossing-loop",
      tr("오각형 조각을 돌려 닫힌 길 만들기", "Rotate the pentagonal tile to complete a loop", "旋转五边形拼片来接成闭合路线"),
      tr("빈칸의 윗변과 뾰족한 아래 꼭짓점에 맞춰 조각을 반 바퀴 돌려요.", "Turn the tile half a turn to match the top edge and the lower tip of the gap.", "把拼片旋转半圈，对准空缺上边和平面下方的尖角。"), [
      step(tr("바깥에서 이어진 두 길을 따라가요", "Trace the two paths outside the gap", "沿空缺外的两条路线描画"),
        tr("왼쪽 길은 빈칸의 윗변에서 들어가 왼쪽 아래로 돌아 나와요. 오른쪽 길은 오른쪽 위와 오른쪽 아래를 이어요. 네 곳이 빈칸 안쪽 길과 만나야 해요.", "The left outer path joins the top edge to the lower-left edge, and the right path joins the two right edges. All four ports have to meet the paths on the tile.", "左侧外部路线把上边和左下边相连，右侧路线连接右上边和右下边。四个接口都要与内侧拼片的路线接上。"),
        [570,83,685,174], [
          [[627,114],[625,107],[621,103],[615,103],[606,108],[598,118],[591,135],[601,143],[611,146],[618,138]],
          [[640,123],[646,120],[650,125],[658,138],[648,143],[642,146],[637,139]]
        ]),
      step(tr("보기 C를 돌려 한 바퀴 이어 봐요", "Turn option C and follow the closed loop", "旋转选项C并沿闭合路线走一圈"),
        tr("C를 180° 돌리면 윗변은 오른쪽 아래와 이어지고, 오른쪽 위는 왼쪽 아래와 이어져요. 바깥 길까지 이어서 따라가면 닫힌 길 하나가 되고, 그 길은 빈칸 안에서 자기 자신과 만나요.", "After turning C by 180°, the top joins the lower-right port and the upper-right joins the lower-left port. With the outer paths these make one closed loop that crosses itself inside the gap.", "C旋转180°后，上边接右下接口，右上接口接左下接口。加上外侧路线，四段连成一条闭合路线，并在空缺内与自身相交。"),
        [570,83,685,174], [
          [[627,114],[627,120],[629,126],[633,132],[637,139]],
          [[640,123],[635,127],[629,130],[623,133],[618,138]]
        ], ["180°"])
      ], practice(tr("빈칸 밖에서는 점 1과 2, 점 3과 4가 각각 이어져 있어요. 빈칸 안에서 점 1과 3, 점 2와 4를 이으면 닫힌 길이 몇 개 생겨요?", "Outside a gap, points 1 and 2 are joined, and points 3 and 4 are joined. Inside it, join 1 to 3 and 2 to 4. How many closed loops result?", "空缺外，1号点与2号点相连，3号点与4号点相连。空缺内把1号接3号、2号接4号，能形成几条闭合路线？"),1,
        tr("1→2→4→3→1로 네 점이 한 바퀴에 이어져요.", "Follow 1→2→4→3→1. All four points form one loop.", "沿1→2→4→3→1走一圈，四个点都在同一条闭合路线中。"))),

    lesson(2, "number", "filter-integers-by-multiples-squares-and-primes",
      tr("배수·제곱수·소수 조건으로 보기 좁히기", "Filter by multiples, squares and primes", "按倍数、平方数和质数条件筛选"),
      tr("10의 배수보다 2 작은 수의 일의 자리부터 확인해요.", "Start with the units digit of a number that is two below a multiple of 10.", "先看比10的倍数小2的数的个位。"), [
      step(tr("10의 배수와 제곱수 조건을 확인해요", "Check the multiple-of-ten and square conditions", "核对10的倍数与平方数条件"),
        tr("10의 배수보다 2 작으면 일의 자리가 8이어서 78, 58, 38, 18이 남아요. 각 수에서 2를 빼면 76, 56, 36, 16이고 이 중 제곱수는 36과 16이에요.", "Two below a multiple of ten means the units digit is 8. Subtract two from 78, 58, 38 and 18 to get 76, 56, 36 and 16. Only 36 and 16 are squares.", "比10的倍数小2，个位就是8。把78、58、38、18各减2，得到76、56、36、16。其中只有36和16是平方数。"),
        [78,292,470,317], [line(84,310,394,310),rect(431,295,460,313)], ["38 − 2 = 6²", "18 − 2 = 4²"]),
      step(tr("절반이 소수인 수를 골라요", "Choose the number whose half is prime", "选出一半是质数的数"),
        tr("38의 절반은 소수 19예요. 18의 절반 9는 3의 배수여서 소수가 아니에요. 세 조건을 모두 만족하는 수는 38이에요.", "Half of 38 is the prime 19. Half of 18 is 9, a non-prime multiple of 3. Only 38 satisfies all conditions.", "38的一半是质数19。18的一半是9，能被3整除，不是质数。只有38符合全部条件。"),
        [253,292,404,317], [rect(258,296,295,312)], ["38 = 2 × 19", "18 = 2 × 9"])
      ], practice(tr("18, 50, 83, 146 중 2를 빼면 제곱수가 되고, 절반은 소수인 수는 무엇인가요?", "Which of 18, 50, 83 and 146 is two more than a square and twice a prime?", "18、50、83、146中，哪个数比一个平方数大2，而且是某个质数的两倍？"),146,
        tr("18, 83, 146에서 2를 빼면 제곱수가 돼요. 18의 절반은 9, 83은 홀수예요. 146의 절반인 73은 소수예요.", "Subtracting two from 18, 83 or 146 gives a square. Half of 18 is 9, and 83 is odd. Half of 146 is 73, a prime.", "18、83、146各减2后得到平方数。18的一半是9，83是奇数，146的一半73是质数。"))),

    lesson(3, "geometry", "divide-a-missing-slice-angle-into-equal-gaps",
      tr("빠진 부채꼴의 중심각 나누기", "Divide the missing slice angle into equal gaps", "把缺少的扇形圆心角平分"),
      tr("피자 한 조각의 중심각을 구하고 원 둘레의 빈 곳을 세어요.", "Find one slice angle and count the gaps around the full circle.", "先求一块比萨的圆心角，再数围成一圈有几个空隙。"), [
      step(tr("빠진 한 조각은 60°예요", "One missing slice contributes 60°", "少掉的一块对应60°"),
        tr("한 바퀴 360°를 여섯 등분했으므로 조각 하나의 중심각은 60°예요. 빠진 뒤 생긴 틈들의 중심각 합도 60°예요.", "Six equal slices split 360°, so one slice spans 60°. The gaps together have the same 60° as the missing slice.", "360°平均分成6份，每块对应60°。取走一块后，所有空隙的圆心角合起来也是60°。"),
        [75,327,686,366], [line(99,343,466,343)], ["360° ÷ 6 = 60°"]),
      step(tr("다섯 틈에 60°를 똑같이 나눠요", "Share 60° across five equal gaps", "把60°平均分给五个空隙"),
        tr("남은 조각 다섯 개를 한 바퀴 놓으면 마지막 조각과 첫 조각 사이까지 틈이 다섯 개예요. 틈 하나는 12°예요.", "The five remaining slices form a ring with five gaps, including the gap from the last slice back to the first. Each gap is 12°.", "剩下五块围成一圈，最后一块与第一块之间也有空隙，所以共有五个空隙。每个是12°。"),
        [77,387,476,410], [rect(429,391,475,409)], ["60° ÷ 5 = 12°"])
      ], practice(tr("원을 아홉 등분한 조각 중 한 조각을 떼어요. 남은 여덟 조각을 원의 중심 둘레에 틈의 각이 같도록 놓을 때, 틈 하나의 중심각은 몇 도예요?", "A circle is cut into nine equal slices and one is removed. Arrange the remaining eight around the centre with equal gaps. How many degrees are in one gap?", "把圆分成相等的九块，拿走一块。把剩下八块绕圆心放好，使空隙角度相同。每个空隙的圆心角是多少度？"),5,
        tr("빠진 각은 360°÷9＝40°예요. 틈 여덟 개로 나누면 하나가 5°예요.", "The missing slice spans 360°÷9＝40°. Sharing it among eight gaps gives 5° each.", "拿走的是360°÷9＝40°。平分成八个空隙，每个5°。"))),

    lesson(4, "algebra", "plot-intercepts-on-reversed-coordinate-axes",
      tr("좌표축의 방향을 읽어 직선 그리기", "Plot a line on reversed coordinate axes", "沿反向坐标轴画直线"),
      tr("화살표가 가리키는 쪽을 양의 방향으로 읽어요.", "Read each arrow as the positive direction.", "箭头所指的就是该轴的正方向。"), [
      step(tr("직선이 두 축과 만나는 점을 구해요", "Find both intercepts", "求两个截距点"),
        tr("x가 0이면 y는 1이고, y가 0이면 x는 −1이에요. 따라서 직선은 (0,1)과 (−1,0)을 지나요.", "Set x to zero to get y equal to 1. Set y to zero to get x equal to −1. The line passes through (0,1) and (−1,0).", "令x＝0得y＝1；令y＝0得x＝−1。直线经过(0,1)和(−1,0)。"),
        [77,421,686,461], [line(244,453,340,453)], ["(0, 1)", "(−1, 0)"]),
      step(tr("왼쪽과 아래를 양의 방향으로 읽어요", "Read left and down as positive", "把向左和向下读作正方向"),
        tr("y가 1이면 원점에서 아래로, x가 −1이면 원점에서 오른쪽으로 가요. 두 점이 표시된 직선은 보기 D예요.", "Positive y puts (0,1) below the origin. Negative x puts (−1,0) to its right. The line through those two points is option D.", "y为正，所以(0,1)在原点下方；x为负，所以(−1,0)在原点右边。经过两点的是D。"),
        [440,510,538,600], [rect(489,568,501,580),rect(509,549,520,560),line(495,574,515,555)], ["(0, 1)", "(−1, 0)"])
      ], practice(tr("왼쪽이 x축의 양의 방향이고 아래가 y축의 양의 방향이에요. 직선 y＝2x−4가 x축과 만나는 점은 원점에서 왼쪽으로 몇 칸인가요?", "Positive x points left and positive y points down. How many units left of the origin is the x-intercept of y＝2x−4?", "x轴正方向向左，y轴正方向向下。直线y＝2x−4的x轴交点在原点左边几个单位？"),2,
        tr("y를 0으로 두면 x＝2예요. x축의 양의 방향이 왼쪽이라 두 칸 왼쪽에 있어요.", "With y equal to zero, x＝2. Positive x points left, so the intercept is two units left.", "令y＝0得x＝2。x的正方向向左，所以交点在左边两个单位。"))),

    lesson(5, "counting", "split-remaining-die-probability-by-ratio",
      tr("남은 확률을 비로 나누기", "Split the remaining probability by ratio", "按比例分配剩余概率"),
      tr("2, 3, 4, 5에 배정된 확률을 1에서 빼요.", "Subtract the probability already assigned to 2, 3, 4 and 5 from one.", "从1中减去已分给2、3、4、5点的概率。"), [
      step(tr("1과 6의 확률을 합쳐 구해요", "Find the combined probability of one or six", "求出现1点或6点的合计概率"),
        tr("2, 3, 4, 5가 나올 확률은 각각 1/6이라 합해서 2/3이에요. 따라서 1 또는 6이 나올 확률은 1/3이에요.", "Each of 2, 3, 4 and 5 has probability 1/6, totalling 2/3. So one or six has combined probability 1/3.", "2、3、4、5点各有1/6的概率，共2/3。所以1点和6点的合计概率为1/3。"),
        [78,639,681,677], [line(131,654,520,654)], ["4 × 1/6 = 2/3", "1 − 2/3 = 1/3"]),
      step(tr("6에는 남은 확률의 3분의 2를 줘요", "Give six two-thirds of the remainder", "6点占剩余概率的三分之二"),
        tr("1과 6이 나올 확률의 비가 1:2예요. 남은 1/3을 세 몫으로 나눠 6에 두 몫을 주면 2/9예요.", "The probabilities of one and six are in the ratio 1:2. Divide the remaining 1/3 into three shares and give six two shares, for 2/9.", "1点和6点的概率之比为1:2。把剩下的1/3分成三份，6点取两份，得2/9。"),
        [79,730,496,755], [rect(342,734,391,752)], ["1/3 × 2/3 = 2/9"])
      ], practice(tr("주사위에서 2, 3, 4, 5가 나올 확률은 각각 1/8이에요. 6이 나올 확률이 1의 세 배라면, 6이 나올 확률은 몇 퍼센트인가요?", "A die rolls each of 2, 3, 4 and 5 with probability 1/8. Rolling six is three times as likely as rolling one. What percent is the probability of six?", "骰子掷出2、3、4、5点的概率各为1/8。掷出6点的概率是1点的三倍。6点的概率是百分之几？"),37.5,
        tr("1과 6에 남은 1/2을 1:3으로 나누면 6은 3/8이에요. 백분율로 37.5%예요.", "Split the remaining 1/2 in the ratio 1:3. Six gets 3/8, or 37.5%.", "剩下的1/2按1:3分配，6点占3/8，也就是37.5%。"))),

    lesson(6, "number", "combine-equal-exponential-terms",
      tr("같은 거듭제곱의 합을 한 거듭제곱으로 나타내기", "Combine equal powers into one power", "把相同幂的和化成一个幂"),
      tr("같은 항 네 개를 먼저 곱셈으로 나타내요.", "Write the sum of four equal terms as multiplication first.", "先把四个相同项相加改写为乘法。"), [
      step(tr("같은 항 네 개를 4배로 써요", "Write four equal terms as four times one term", "把四个相同项写成其中一项的四倍"),
        tr("같은 16¹⁵가 네 개 있으니 그 합은 4×16¹⁵예요.", "There are four copies of 16¹⁵, so the sum is 4×16¹⁵.", "有四个16¹⁵，总和是4×16¹⁵。"),
        [76,761,561,797], [line(384,784,532,784)], ["4 × 16¹⁵"]),
      step(tr("밑을 4로 맞춰 지수를 더해요", "Use the same base and add exponents", "把底数统一为4后相加指数"),
        tr("16은 4²이므로 16¹⁵는 4³⁰이에요. 여기에 4를 곱하면 지수가 1 늘어나 4³¹이에요.", "Since 16 equals 4², 16¹⁵ equals 4³⁰. Multiplying by 4 increases the exponent by one, to 4³¹.", "16等于4²，所以16¹⁵等于4³⁰。再乘4，指数增加1，得4³¹。"),
        [77,817,473,842], [rect(173,821,222,838)], ["4 × (4²)¹⁵ = 4³¹"])
      ], practice(tr("64⁷을 8개 더한 수를 2의 거듭제곱으로 나타내요. 지수는 얼마인가요?", "Add eight copies of 64⁷ and write the result as a power of two. What is the exponent?", "把八个64⁷相加，将结果写成2的幂。指数是多少？"),45,
        tr("64＝2⁶, 8＝2³이므로 2³×(2⁶)⁷＝2⁴⁵예요.", "64＝2⁶ and 8＝2³, so 2³×(2⁶)⁷＝2⁴⁵.", "64＝2⁶，8＝2³，所以2³×(2⁶)⁷＝2⁴⁵。"))),
    lesson(7, "geometry", "colour-vertex-adjacent-grid-faces",
      tr("꼭짓점을 공유하는 도형에 서로 다른 색 쓰기", "Colour shapes that share a vertex differently", "共用顶点的图形用不同颜色"),
      tr("한 꼭짓점에 최대 몇 개의 도형이 닿는지 먼저 세어요.", "Start by counting how many regions can meet at one vertex.", "先数同一个顶点处最多有几个图形相接。"), [
      step(tr("한 꼭짓점에서 다섯 도형을 찾아요", "Find five shapes meeting at one vertex", "找出同一个顶点处相接的五个图形"),
        tr("첫째 칸의 대각선 아래쪽 끝에는 그 칸의 삼각형 두 개와 주변 정사각형 세 개가 만나요. 모두 같은 꼭짓점을 공유하므로 다섯 색 이상 필요해요.", "At the lower tip of the first diagonal, two triangles and three squares meet. All five share that vertex, so at least five colours are needed.", "左上格对角线的下端有两个三角形和邻近三个正方形相接。五个图形共用一个顶点，至少需要五种颜色。"),
        [507,82,671,202], [rect(511,86,533,109),line(511,86,533,109),rect(533,86,556,109),rect(511,109,533,131),rect(533,109,556,131)], ["2 + 3 = 5"]),
      {
        ...step(tr("다섯 색으로 실제로 칠해요", "Complete the colouring with five colours", "用五种颜色完成一种涂法"),
          tr("아래처럼 색과 번호를 정하면, 한 꼭짓점에 닿는 도형의 번호가 모두 달라요. 다섯 색이면 충분하고 첫 단계에서 다섯 색이 필요했으므로 최소는 다섯 색이에요.", "In the shown layout, any two shapes sharing a vertex have different colour numbers. Five colours suffice and the first step requires at least five, so the minimum is five.", "按图中的编号涂色，每个顶点处相接的图形编号都不同。五色足够，而第一步说明至少要五色，所以最少是五色。"),
          [78,193,474,215], [rect(259,196,290,213)]),
        diagram: colouredGrid
      }
      ], practice(tr("작은 정사각형 네 개를 2행 2열로 놓고, 그중 왼쪽 위 칸만 왼쪽 위에서 오른쪽 아래로 대각선을 그어 나눠요. 꼭짓점을 공유하는 조각끼리 모두 다른 색으로 칠하려면 최소 몇 색이 필요해요?", "Arrange four squares in a 2-by-2 grid. Split only the upper-left square along its diagonal from upper left to lower right. What is the fewest colours needed so pieces sharing a vertex differ?", "将四个小正方形排成2×2。只沿左上小正方形从左上到右下的对角线切开。共用顶点的图形必须不同色，最少要几色？"),5,
        tr("정가운데 점에 삼각형 두 개와 정사각형 세 개가 모두 닿아요. 다섯 조각에 각각 다른 색을 쓰면 충분해요.", "Both triangles and all three remaining squares meet at the centre. Give those five pieces five distinct colours.", "两个三角形和其余三个正方形都与中心点相接。五个图形各用一种不同的颜色即可。"))),

    lesson(8, "counting", "flip-exactly-four-glasses-to-reach-a-target",
      tr("한 번에 네 컵을 뒤집어 목표 상태 만들기", "Reach the target by turning four glasses at a time", "每次翻四个杯子，达到目标状态"),
      tr("뒤집힌 컵 수뿐 아니라 위로 열린 컵이 몇 개인지 봐요.", "Track how many glasses are open-side up after each move.", "每一步都数一数还有几个杯口向上。"), [
      step(tr("두 번만으로는 끝낼 수 없어요", "Two moves cannot finish", "两步无法完成"),
        tr("처음 한 번에 네 컵을 뒤집으면 위로 열린 컵은 두 개예요. 다음에 정확히 네 개를 뒤집으면 이미 아래로 향한 컵도 적어도 두 개를 다시 뒤집게 돼요.", "After turning four glasses, two are still up. A second move must turn exactly four, so it also turns at least two down glasses back up.", "第一次翻四个杯子后，还有两个口向上。第二次必须翻四个，至少会把两个已朝下的杯子翻回朝上。"),
        [80,227,679,268], [line(276,243,648,243)], ["6 − 4 = 2"]),
      step(tr("두 번째에 위로 열린 컵을 네 개로 만들어요", "Leave exactly four glasses up after move two", "第二步后让四个杯口向上"),
        tr("위로 열린 컵 하나와 아래로 열린 컵 세 개를 뒤집으면 위로 열린 컵이 네 개 돼요. 세 번째에 그 네 개를 뒤집으면 모두 아래로 향해요.", "Turn one up glass and three down glasses. Now four are up. In the third move turn those four, leaving all six down.", "把一个朝上的杯子和三个朝下的杯子翻转。这时有四个朝上。第三步翻这四个，六个就全朝下。"),
        [80,303,479,328], [rect(174,307,205,323)], ["2 − 1 + 3 = 4", "4 − 4 = 0"])
      ], practice(tr("컵 여덟 개가 처음에 모두 위로 열려 있어요. 한 번에 정확히 여섯 개를 뒤집을 수 있어요. 모두 아래를 향하게 하는 최소 횟수는 얼마예요?", "Eight glasses start open-side up. Each move turns exactly six. What is the fewest moves that leave them all down?", "八个杯口起初全朝上，每次必须翻六个。至少翻几次才能让它们全部朝下？"),3,
        tr("첫 이동 뒤에는 두 컵만 위를 향하므로 두 번째에 끝낼 수 없어요. 두 번째에 위 한 개와 아래 다섯 개를 뒤집으면 위가 여섯 개예요. 셋째에 그 여섯 개를 뒤집어요.", "The first move leaves two up. On the second move, turn one up glass and five down glasses to leave six up. Turn those six on move three. Two moves cannot finish because only two glasses were up after move one.", "第一步后还剩两个朝上。第二步翻一个朝上和五个朝下，得到六个朝上。第三步翻这六个即可。第一步后只有两个朝上，所以第二步无法结束。"))),

    lesson(9, "number", "relate-prime-exponents-in-repeated-multiplication",
      tr("곱셈이 반복될 때 소인수 지수의 관계", "Relate prime exponents after repeated multiplication", "求重复相乘所得数的质因数指数关系"),
      tr("6과 10이 공통으로 갖는 소인수부터 보세요.", "Look for the prime factor shared by six and ten.", "先找出6和10共有的质因数。"), [
      step(tr("2는 매번 한 번씩 늘어요", "Each multiplication adds one factor of two", "每乘一次，因数2增加一个"),
        tr("6은 2×3이고 10은 2×5예요. 6을 m번, 10을 n번 곱했다면 3의 지수는 m, 5의 지수는 n, 2의 지수는 m＋n이에요.", "Six is 2×3 and ten is 2×5. After m multiplications by six and n by ten, the exponents of 3 and 5 are m and n. The exponent of 2 is m＋n.", "6＝2×3，10＝2×5。乘6共m次、乘10共n次后，3和5的指数分别是m和n，2的指数是m＋n。"),
        [80,341,667,390], [line(406,358,640,358),line(83,376,517,376)], ["6 = 2 × 3", "10 = 2 × 5"]),
      step(tr("2의 지수가 두 지수의 합인지 확인해요", "Check the exponent of two against the other sum", "检查2的指数是否等于另外两指数之和"),
        tr("B에서 3과 5의 지수는 20과 80이라 합이 100이에요. 하지만 2의 지수는 90이에요. 이 수는 만들 수 없어요.", "In B, the exponents of 3 and 5 are 20 and 80, which add to 100. Its exponent of 2 is 90, so B cannot be made.", "B中3和5的指数是20和80，和为100，但2的指数是90，因此B不能得到。"),
        [211,445,340,472], [rect(219,449,327,467)], ["20 + 80 = 100", "90 ≠ 100"])
      ], practice(tr("1에 14 또는 22를 여러 번 곱해 어떤 수를 만들었어요. 7의 지수가 9이고 11의 지수가 6이면 2의 지수는 얼마예요?", "A number is made by repeatedly multiplying 1 by 14 or 22. If the exponents of 7 and 11 are 9 and 6, what is the exponent of 2?", "从1开始反复乘14或22得到一个数。若7的指数为9，11的指数为6，2的指数是多少？"),15,
        tr("14＝2×7을 아홉 번, 22＝2×11을 여섯 번 곱했으므로 2는 15번 들어갔어요.", "There were nine factors of 14＝2×7 and six of 22＝2×11, so 2 occurs 15 times.", "14＝2×7乘了9次，22＝2×11乘了6次，所以因数2共有15个。"))),

    lesson(10, "geometry", "compare-equal-halves-with-a-shared-region",
      tr("두 등분에서 공통인 넓이를 빼기", "Cancel the shared region from equal halves", "从相等的两个半区扣除公共部分"),
      tr("두 길의 왼쪽 영역만 각각 표시하고 겹치는 곳을 찾아요.", "Trace the area to the left of each path and identify what the two areas share.", "分别描出两条小路左面的区域，找出重合部分。"), [
      step(tr("검은 길의 왼쪽을 표시해요", "Mark the left side of the black trail", "标出黑色小路左侧"),
        tr("두 길보다 항상 왼쪽인 공통 부분을 L이라고 해요. 검은 길의 왼쪽은 L과 B를 더한 것이고, 그 넓이는 공원 전체의 절반이에요.", "Call the region left of both trails L. The left of the black trail is L plus B, and its area is half the park.", "两条小路共同的左侧区域记为L。黑色小路左边是L加B，占公园面积的一半。"),
        [89,565,182,652], [[[127,569],[127,582],[133,588],[143,589],[148,596],[149,609],[146,620],[141,626],[131,628],[126,636],[127,647]]], ["L + B"], [[115,609,"L"]]),
      step(tr("회색 길의 절반과 비교해요", "Compare with the grey trail’s half", "与灰色小路的半区相比"),
        tr("회색 길의 왼쪽에는 L에 A와 C가 더해져요. 이쪽도 정확히 절반이에요. 두 절반에서 공통인 L을 빼면 B의 넓이가 A와 C의 넓이 합과 같아요.", "The left of the grey trail is L plus A and C. It is also exactly half. Removing L from both halves leaves B equal to A plus C.", "灰色小路左边是L加A与C，也恰好占一半。两边同时扣除L，就得到B的面积等于A与C的面积之和。"),
        [89,565,182,652], [[[145,569],[146,579],[143,585],[137,589],[131,592],[127,604],[128,615],[133,622],[141,626],[145,632],[146,645]]], ["L + B = L + A + C", "B = A + C"], [[115,609,"L"]])
      ], practice(tr("같은 넓이인 두 영역에서 겹친 부분은 18제곱단위예요. 한 영역에서 겹치지 않는 부분이 넓이 7과 9인 두 조각이면, 다른 영역에서 겹치지 않는 부분의 넓이는 얼마예요?", "Two regions have equal area and overlap by 18 square units. The non-overlapping part of one region consists of pieces with areas 7 and 9. What is the non-overlapping area of the other?", "两个区域面积相同，重叠部分为18平方单位。其中一个区域未重叠的部分由面积7和9的两块组成。另一个区域未重叠的面积是多少？"),16,
        tr("같은 넓이에서 겹친 18을 빼면 남는 넓이도 같아요. 다른 영역에도 7＋9＝16이 남아요.", "Removing the shared 18 from equal areas leaves equal differences. The other uncovered area is 7＋9＝16.", "从相等的面积各减去重叠的18，剩下面积仍相同，所以另一区域剩7＋9＝16。"))),

    lesson(11, "number", "rule-out-statements-that-imply-another",
      tr("함께 참이 되는 성질을 이용해 보기 지우기", "Rule out statements that force another to be true", "利用必然同时为真的性质排除说法"),
      tr("하나를 참이라고 했을 때 다른 말도 따라 참이 되는지 살펴봐요.", "Test whether choosing a true statement forces any other statement to be true.", "假设一句为真，看看是否会让另外一句也一定为真。"), [
      step(tr("6의 배수와 소수를 먼저 따져요", "Check divisibility by six and primality first", "先检查6的倍数与质数"),
        tr("6의 배수라면 3의 배수도 돼요. 2라면 소수도 돼요. 2가 아닌 소수라면 홀수도 돼요. 이런 보기는 참 하나만 남겨 둘 수 없어요.", "A multiple of six is also a multiple of three. The number 2 is also prime. Any other prime is also odd. None of these possibilities can leave exactly one true statement.", "6的倍数同时是3的倍数。2同时是质数。其余质数同时是奇数。这几种情况都不能只留下一个真说法。"),
        [79,497,640,550], [line(393,512,573,512),line(393,528,430,528),line(82,545,179,545)]),
      step(tr("3의 배수도 다른 성질이 따라와요", "A multiple of three also forces another statement", "3的倍数也会带来另一个真说法"),
        tr("3의 배수라면 홀수일 때 C가, 짝수일 때 B가 참이에요. 남은 C는 실제로 참인 유일한 말이 될 수 있어요. 예를 들어 25는 홀수이지만 3의 배수도 소수도 아니에요.", "An odd multiple of three makes C true; an even one makes B true. That leaves C. For example, 25 is odd and is neither a multiple of three nor a prime.", "3的倍数若为奇数，则C为真；若为偶数，则B为真。只剩C可行。例如25是奇数，既不是3的倍数也不是质数。"),
        [80,499,642,548], [rect(82,515,154,529)], ["25 = 5 × 5"])
      ], practice(tr("어떤 자연수가 홀수이고 3의 배수가 아니며 소수도 아니에요. 10보다 큰 수 중 그 조건을 만족하는 가장 작은 수는 얼마예요?", "A positive integer is odd, is not divisible by three and is not prime. What is the smallest such number greater than 10?", "一个正整数是奇数，不能被3整除，也不是质数。在大于10的数中，符合条件的最小数是多少？"),25,
        tr("11, 13, 17, 19, 23은 소수이고 15, 21은 3의 배수예요. 다음 홀수 25는 5×5이며 3의 배수가 아니에요.", "The odd primes 11, 13, 17, 19 and 23 are excluded, as are 15 and 21, which are multiples of three. Then 25＝5×5 and is not divisible by three.", "11、13、17、19、23是质数，15和21是3的倍数，均排除。下一个奇数25＝5×5，且不是3的倍数。"))),
    lesson(12, "geometry", "add-midline-lengths-on-tetrahedron-faces",
      tr("삼각뿔의 각 면에서 중점을 이은 선분", "Add midlines on the faces of a tetrahedron", "相加三棱锥各面上的中位线"),
      tr("육각형의 한 변씩 같은 삼각형 면에 놓인 두 중점과 마주 보는 모서리를 찾아요.", "For each side of the hexagon, find the triangular face containing both midpoints and its parallel edge.", "依次找出六边形每条边所在的三角形面，再找与它平行的棱。"), [
      step(tr("MN, NP, PQ를 먼저 구해요", "Find MN, NP and PQ", "先求MN、NP和PQ"),
        tr("삼각형에서 두 변의 중점을 이은 선분은 나머지 변과 평행하고 길이는 그 절반이에요. MN은 BC, NP는 AD, PQ는 AC의 절반이에요.", "The segment joining two side midpoints of a triangle is parallel to the third side and half as long. MN is half of BC, NP half of AD, and PQ half of AC.", "三角形两边中点的连线与第三边平行，长度是第三边的一半。MN是BC的一半，NP是AD的一半，PQ是AC的一半。"),
        [509,84,665,219], [line(563,135,623,153),line(623,153,643,186),line(643,186,631,131)], ["1/2 × (10 + 5 + 6)"]),
      step(tr("나머지 세 변의 길이를 더해요", "Add the remaining three sides", "再加上其余三边"),
        tr("QR은 AB, RS는 DC, SM은 AC의 절반이에요. 첫 단계의 세 길이와 더하면 여섯 선분의 합은 21이에요. AC와 평행한 선분은 두 번 나와요.", "QR is half of AB, RS half of DC and SM half of AC. Include the first three sides to get 21. There are two segments parallel to AC.", "QR是AB的一半，RS是DC的一半，SM是AC的一半。加上前三边，总长是21。与AC平行的线段出现两次。"),
        [509,84,665,219], [line(631,131,583,167),line(583,167,575,190),line(575,190,563,135)], ["1/2 × (10 + 5 + 6 + 7 + 8 + 6) = 21"])
      ], practice(tr("삼각형의 세 변의 길이가 6, 8, 10 cm예요. 세 변의 중점을 이어 만든 안쪽 삼각형의 둘레는 몇 cm예요?", "A triangle has sides 6, 8 and 10 cm. What is the perimeter in centimetres of the triangle formed by joining the three side midpoints?", "三角形的三边长为6、8、10厘米。连接三边中点所得的小三角形周长是多少厘米？"),12,
        tr("중점을 이은 세 선분은 각각 맞은편 변의 절반이에요. 따라서 3＋4＋5＝12 cm예요.", "Each midpoint segment is half its parallel side. The perimeter is 3＋4＋5＝12 cm.", "每条中位线等于与它平行的一边的一半，所以周长为3＋4＋5＝12厘米。"))),

    lesson(13, "geometry", "reflect-an-endpoint-to-minimise-a-broken-path",
      tr("한 점을 대칭이동해 가장 짧은 거리 구하기", "Reflect an endpoint to find the shortest path", "用端点对称求最短路径"),
      tr("D를 BC에 대해 대칭이동해 DX와 같은 길이를 만들어요.", "Reflect D across BC to make a segment with the same length as DX.", "将D关于BC反射，得到一条与DX等长的线段。"), [
      step(tr("DX의 길이를 그대로 옮겨요", "Keep DX the same length under reflection", "反射后保持DX的长度"),
        tr("BC 아래의 대칭점을 D′라고 하면 X는 대칭축 위에 있으므로 XD와 XD′의 길이는 같아요. 따라서 AX＋XD 대신 AX＋XD′를 살펴봐요.", "Let D′ be the reflection of D below BC. Since X lies on the mirror line, XD and XD′ have equal length. We can now consider AX＋XD′.", "设D关于BC的对称点为D′。X在对称轴上，所以XD与XD′等长。现在只需考虑AX＋XD′。"),
        [216,326,354,405], [line(235,386,333,386),line(333,361,333,405),line(259,386,333,361)]),
      {
        ...step(tr("A에서 대칭점까지 직선으로 이어 가요", "Take the straight line from A to the reflection", "从A到对称点连成直线"),
          tr("A와 D′를 잇는 선분은 BC 위의 한 점을 지나므로 그 점을 X로 잡으면 가장 짧아요. 가로가 8, 세로가 4＋2라 피타고라스 정리로 길이는 10이에요.", "Segment AD′ crosses BC between B and C. Choose that intersection for X to get the shortest path. The horizontal change is 8 and the vertical change is 4＋2, so the length is 10.", "线段AD′在B与C之间经过BC。在交点取X时路程最短。横向差为8，纵向差为4＋2，由勾股定理求得长度10。"),
          [79,401,521,421], [rect(470,404,518,420)], ["8² + 6² = 10²"]),
        diagram: {
          viewBox: [0,0,132,57],
          label: tr("D를 BC에 대해 D′로 대칭이동하고 A부터 D′까지 직선으로 연결했어요.", "D is reflected across BC to D′, and A is joined straight to D′.", "将D关于BC反射到D′，再用直线连接A与D′。"),
          shapes: [
            ["line",{x1:21,y1:36,x2:101,y2:36,class:"guide"}],
            ["line",{x1:101,y1:21,x2:101,y2:51,class:"guide"}],
            ["line",{x1:21,y1:6,x2:101,y2:51,class:"blue"}],
            ["text",{x:10,y:9},"A"],["text",{x:107,y:23},"D"],["text",{x:107,y:55},"D′"],
            ["text",{x:67,y:47},"X"]
          ]
        }
      }
      ], practice(tr("두 점 A, D가 같은 직선 위쪽에 있어요. 직선까지 거리는 각각 3 cm, 9 cm이고, 두 수선의 발 사이가 5 cm예요. 직선 위 X를 거치는 AX＋XD의 최솟값은 몇 cm예요?", "A and D lie above the same line at distances 3 cm and 9 cm. Their perpendicular feet are 5 cm apart. What is the minimum length in centimetres of AX＋XD for X on the line?", "A、D两点在同一直线上方，离它的距离分别为3厘米和9厘米，两个垂足相距5厘米。X在直线上时，AX＋XD最短是多少厘米？"),13,
        tr("D의 대칭점과 A는 수직으로 12 cm, 수평으로 5 cm 떨어져요. 두 점을 바로 이은 길이는 13 cm예요.", "The reflection of D is 12 cm vertically and 5 cm horizontally from A. The straight segment has length 13 cm.", "D的对称点与A纵向差12厘米，横向差5厘米。连成的线段长13厘米。"))),

    lesson(14, "geometry", "minimise-black-cubes-for-half-the-visible-surface",
      tr("겉면의 절반을 검게 만드는 최소 큐브 수", "Minimise the cubes colouring half the surface black", "让外表一半为黑色所需的最少小正方体"),
      tr("꼭짓점의 큐브 수에는 제한이 있어요. 한 큐브의 겉면 수와 함께 보세요.", "There are only so many corner cubes. Compare that limit with their exposed faces.", "顶角小正方体的数量有限，要同时考虑每块露出的面数。"), [
      step(tr("검은 큐브 아홉 개로는 부족해요", "Nine black cubes are insufficient", "九个黑色小正方体不够"),
        tr("겉에 드러난 작은 면은 54개라 검은 면은 27개가 필요해요. 검은 큐브가 아홉 개라면 꼭짓점 여덟 개에서 최대 24면, 나머지 한 개에서 최대 2면이므로 26면밖에 안 돼요.", "There are 54 exposed unit faces, so 27 must be black. With nine black cubes, up to eight corners show 24 faces and the other shows at most two. That yields at most 26.", "外表露出54个小面，其中需要27个黑面。若只有九块，最多用八个顶角露出24面，另一块最多露出2面，合计最多26面。"),
        [78,453,675,503], [line(378,469,653,469),line(82,484,507,484)], ["6 × 9 ÷ 2 = 27", "8 × 3 + 2 = 26"]),
      step(tr("열 개를 놓아 실제로 27면을 만들어요", "Use ten cubes to expose exactly 27 faces", "用十个小正方体恰好露出27面"),
        tr("꼭짓점 여덟 개를 먼저 놓고, 모서리 가운데와 면 가운데에 각각 하나씩 더 놓으면 24＋2＋1＝27면이에요. 최소는 10개이므로 보기 E예요.", "Use all eight corners, then one edge-centre cube and one face-centre cube. This gives 24＋2＋1＝27 faces. The minimum is ten, which is option E.", "用满八个顶角，再放一个在棱中间、一个在面中心，共露出24＋2＋1＝27面。最少十个，所以选E。"),
        [77,567,467,586], [rect(80,567,379,586)], ["24 + 2 + 1 = 27"])
      ], practice(tr("3×3×3 정육면체에서 정확히 21개의 작은 겉면을 검게 하려고 해요. 검은 작은 큐브를 최소 몇 개 쓰면 되나요?", "In a 3-by-3-by-3 cube, exactly 21 exposed unit faces are to be black. What is the least number of black unit cubes needed?", "在一个3×3×3的正方体中，恰好要有21个外露小面是黑色的。最少需要多少个黑色小正方体？"),7,
        tr("작은 큐브마다 겉면은 많아야 3개라 적어도 7개가 필요해요. 꼭짓점 일곱 곳을 쓰면 정확히 21면이에요.", "Each small cube exposes at most three faces, so at least seven are needed. Seven corner cubes give exactly 21 faces.", "每块最多露出3面，因此至少七块。选七个顶角，恰好露出21面。"))),
    lesson(15, "geometry", "rearrange-shaded-circle-regions-by-reflection",
      tr("색칠한 조각을 옮겨 넓이 구하기", "Rearrange the shaded pieces to find their area", "移动阴影图形求面积"),
      tr("두 번째 대각선을 그리고, 반원이 만드는 작은 조각을 좌우로 뒤집어 봐요.", "Draw the second diagonal, then reflect the small semicircular piece left to right.", "画出另一条对角线，再把半圆切出的小块左右翻转。"), [
      step(tr("왼쪽 아래 조각으로 오른쪽 조각의 빈 곳을 채워요", "Use the lower-left piece to fill the right-hand gap", "用左下小块补右侧空缺"),
        tr("두 번째 대각선을 그어요. 위로 볼록한 반원은 세로 가운데선을 기준으로 대칭이에요. 왼쪽 아래 조각을 이 선에 대해 반사하면 오른쪽에서 반원과 새 대각선 사이에 꼭 들어가요.", "Draw the other diagonal. The semicircle is symmetric about the vertical midline. Reflect the lower-left piece across it; the piece fits between the semicircle and the new diagonal on the right.", "画出另一条对角线。半圆关于竖直中线对称。把左下小块沿中线反射，就恰好补进右侧半圆与新对角线之间。"),
        [575,598,674,696], [line(582,606,663,688), line(623,607,623,687), [[584,682],[590,671],[601,660],[612,653],[621,650]], [[625,651],[637,653],[649,661],[657,671],[662,684]]]),
      step(tr("합친 조각을 위쪽 삼각형 안으로 옮겨요", "Move the joined piece into the top triangle", "把合在一起的图块移入上方三角形"),
        tr("오른쪽에서 합친 조각을 원래 대각선에 대해 반사해요. 사분원이 이 대각선을 기준으로 대칭이라 위쪽의 빈 곳에 꼭 맞아요.", "Reflect the joined right-hand piece across the original diagonal. The quarter circle is symmetric across that line, so the piece fits the upper gap.", "把右侧合成块沿原来的对角线反射。四分之一圆关于该对角线对称，所以正好补进上方空白。"),
        [575,598,674,696], [line(582,606,663,688),line(582,688,663,606),[[590,606],[609,612],[626,620],[640,630]],[[640,630],[651,647],[657,664],[663,684]]]),
      step(tr("합친 넓이는 정사각형의 4분의 1이에요", "The new triangle is one quarter of the square", "拼成的三角形占正方形的四分之一"),
        tr("옮긴 조각과 원래 위쪽 조각이 위쪽 삼각형을 빈틈없이 채워요. 두 대각선이 만든 네 삼각형은 넓이가 같으므로 하나의 넓이는 36의 4분의 1인 9 cm²예요.", "The moved piece and the original upper piece fill the top triangle. The diagonals make four equal-area triangles, so one has area 36÷4＝9 square centimetres.", "移过来的图块与原来上方的阴影正好填满上面的三角形。两条对角线分成四个等面积三角形，每个面积为36÷4＝9平方厘米。"),
        [575,598,674,696], [[[582,606],[663,606],[622.5,646.5],[582,606]]], ["6 × 6 ÷ 4 = 9"])
      ], practice(tr("한 변이 10 cm인 정사각형에 대각선 두 개를 그어요. 대각선으로 생긴 삼각형 중 하나의 넓이는 몇 cm²인가요?", "Two diagonals divide a square of side length 10 cm. What is the area of one resulting triangle, in square centimetres?", "画出边长10厘米的正方形的两条对角线。所得其中一个三角形的面积是几平方厘米？"),25,
        tr("네 삼각형의 넓이가 같고 정사각형의 넓이는 100 cm²이므로 하나의 넓이는 25 cm²예요.", "The four triangles have equal areas, so each covers one quarter of the square's 100 square centimetres, or 25 square centimetres.", "四个三角形面积相等，正方形面积100平方厘米，所以每个25平方厘米。"))),

    lesson(16, "geometry", "find-a-square-side-from-congruent-right-triangles",
      tr("두 직각삼각형으로 정사각형의 한 변 구하기", "Find the square's side using two right triangles", "利用两个直角三角形求正方形边长"),
      tr("A와 C에서 밑의 수평선에 수선을 내려요.", "Drop perpendiculars from A and C to the horizontal base line.", "从A、C向下方水平线作垂线。"), [
      step(tr("큰 정사각형의 두 변을 직각삼각형으로 둘러싸요", "Make two right triangles around the square's sides", "以大正方形两条边为斜边作直角三角形"),
        tr("큰 정사각형의 맨 아래 꼭짓점과 A, C를 잇는 두 변은 길이가 같고 서로 수직이에요. A와 C에서 수선을 내리면 두 직각삼각형의 대응 예각도 같아서 합동이에요.", "The sides from the square's lowest vertex to A and C are equal and perpendicular. After dropping the perpendiculars, the corresponding acute angles also match, so the two right triangles are congruent.", "大正方形最低的顶点与A、C所连的两边等长且互相垂直。作垂线后，所得两个直角三角形的对应锐角也相等，所以全等。"),
        [557,727,675,800], [line(589,749,589,793),line(652,774,652,793),line(589,793,652,793),line(589,749,606,793),line(606,793,652,774)]),
      step(tr("직각을 끼는 두 변에 피타고라스 정리를 써요", "Apply Pythagoras to the two legs", "对两条直角边应用勾股定理"),
        tr("왼쪽 삼각형의 세로 길이가 a＋b이므로 오른쪽의 가로 길이도 a＋b예요. 오른쪽의 세로는 c예요. 큰 정사각형의 한 변은 빗변이라 그 제곱이 (a＋b)²＋c²예요.", "The left triangle has vertical leg a＋b, so the right triangle has horizontal leg a＋b. Its vertical leg is c. The square side is the hypotenuse, whose square is (a＋b)²＋c².", "左边三角形的竖直边长为a＋b，所以右边三角形的水平边也是a＋b。右边的竖直边长为c。正方形边长是斜边，它的平方是(a＋b)²＋c²。"),
        [557,727,675,800], [line(606,793,652,793),line(652,774,652,793),line(606,793,652,774)], ["s² = (a + b)² + c²"])
      ], practice(tr("정사각형의 한 변을 빗변으로 하는 직각삼각형이 있어요. 직각을 끼는 두 변의 길이는 5＋7 cm와 5 cm예요. 정사각형의 한 변은 몇 cm예요?", "A square's side is the hypotenuse of a right triangle with legs 5＋7 cm and 5 cm. How long is the square's side, in centimetres?", "正方形的一边是一个直角三角形的斜边，两条直角边为5＋7厘米和5厘米。正方形边长是多少厘米？"),13,
        tr("빗변의 제곱은 12²＋5²＝169이므로 길이는 13 cm예요.", "The hypotenuse squared is 12²＋5²＝169, so its length is 13 cm.", "斜边的平方为12²＋5²＝169，所以长13厘米。"))),

    lesson(17, "algebra", "compare-weighted-averages-with-a-common-denominator",
      tr("통분하여 두 수에 붙은 계수 비교하기", "Compare weighted expressions using a common denominator", "用通分比较两个数的系数"),
      tr("분모를 같게 만들고, 더 큰 수 q에 붙은 계수를 확인해요.", "Give the expressions the same denominator and compare the coefficients of the larger number q.", "先把各式通分，再比较较大数q的系数。"), [
      step(tr("다섯 식의 분모를 12로 맞춰요", "Make all five denominators 12", "把五个式子的分母统一为12"),
        tr("통분하면 q의 계수는 보기 순서대로 9, 8, 6, 4, 3이에요. 어느 식이든 p와 q에 붙은 계수의 합은 12예요.", "With denominator 12, the coefficients of q are 9, 8, 6, 4 and 3 in order. The two coefficients add to 12 in every expression.", "通分为分母12后，q的系数依次是9、8、6、4、3。每个式子里p与q的系数之和都是12。"),
        [89,124,554,164], [line(98,146,541,146)], ["9, 8, 6, 4, 3"]),
      step(tr("같은 합의 계수에서 q가 많을수록 커요", "A greater share of q gives a larger value", "q所占比重越大，值就越大"),
        tr("p 한 몫을 q 한 몫으로 바꿀 때마다 분자가 q−p만큼 늘어요. q에 가장 많은 아홉 몫을 준 A가 가장 커요.", "Replacing one share of p with one of q increases the numerator by q−p. A has the most shares of q, nine, so it is largest.", "每把一份p换成一份q，分子就增加q−p。A中的q有九份，最多，因此A的值最大。"),
        [89,124,269,163], [rect(93,128,148,159)], ["q − p > 0"])
      ], practice(tr("p＝3, q＝8일 때 두 수의 가중평균 중 p를 두 몫, q를 세 몫으로 둔 값과 p를 세 몫, q를 두 몫으로 둔 값의 차는 얼마예요?", "Let p＝3 and q＝8. What is the difference between their weighted averages using shares 2:3 and 3:2, in that order?", "设p＝3、q＝8。p、q按2:3与3:2加权得到两个平均数，前者比后者大多少？"),1,
        tr("두 분모는 모두 5예요. 첫 식이 q를 한 몫 더 쓰므로 차는 (8−3)÷5＝1이에요.", "Both denominators are five. The first expression uses one extra share of q, so the difference is (8−3)÷5＝1.", "两个分母同为5。前者多一份q、少一份p，相差(8−3)÷5＝1。"))),

    lesson(18, "counting", "count-digit-conditions-by-complement",
      tr("전체에서 조건을 만족하지 않는 경우 빼기", "Count by subtracting the complement", "用总数减去不符合条件的情况数"),
      tr("1, 2, 3이 하나도 없는 수를 세면 겹치는 경우를 피할 수 있어요.", "Count numbers containing none of the three digits to avoid overlapping cases.", "数出完全没有这三个数字的数，就能避开重复情况。"), [
      step(tr("세 자리 수 전체를 세어요", "Count all three-digit numbers", "数出所有三位数"),
        tr("백의 자리에 0은 올 수 없으니 9가지예요. 십의 자리와 일의 자리에는 0부터 9까지 모두 올 수 있어 각각 10가지예요.", "The hundreds digit has nine choices because zero is excluded. The tens and units digits each have ten choices, including zero.", "百位不能是0，有9种选法。十位和个位都可用0至9，各有10种。"),
        [77,172,684,193], [line(235,186,490,186)], ["9 × 10 × 10 = 900"]),
      step(tr("1, 2, 3을 하나도 쓰지 않은 수를 빼요", "Subtract numbers containing none of the three digits", "减去完全不用1、2、3的数"),
        tr("백의 자리는 4부터 9까지 여섯 가지예요. 나머지 두 자리는 0도 쓸 수 있어 각각 일곱 가지예요. 전체에서 294를 빼면 606이에요.", "The hundreds digit has six choices, 4 through 9. Each remaining digit also allows zero, so there are seven choices. Subtract 294 from 900 to get 606.", "百位可用4至9，有6种。其余两位还可用0，各有7种。从900减去294，得606。"),
        [78,201,539,222], [rect(476,204,520,220)], ["6 × 7 × 7 = 294", "900 − 294 = 606"])
      ], practice(tr("숫자 4 또는 5를 한 번 이상 쓰는 세 자리 자연수는 몇 개예요?", "How many three-digit positive integers contain at least one digit 4 or 5?", "至少用一次数字4或5的三位正整数有多少个？"),452,
        tr("4와 5를 쓰지 않으면 백의 자리 7가지와 나머지 각각 8가지예요. 900−7×8×8＝452예요.", "With neither digit, there are seven choices for the first digit and eight each for the other two. The answer is 900−7×8×8＝452.", "不用4与5时，首位有7种，其余两位各有8种。所求为900−7×8×8＝452。"))),

    lesson(19, "algebra", "write-a-decimal-mean-as-an-integer-ratio",
      tr("소수로 놓은 조건을 두 자연수의 비로 바꾸기", "Turn the decimal mean condition into an integer ratio", "把小数的平均值条件化成整数比"),
      tr("앞의 두 자리 수와 뒤의 두 자리 수를 따로 문자로 놓아요.", "Give the front and back two-digit numbers their own variables.", "把前两位组成的数与后两位组成的数分别用字母表示。"), [
      step(tr("소수점 오른쪽 두 자리는 100분의 몇으로 읽어요", "Read the two decimal digits as hundredths", "把小数点右边两位读作百分位"),
        tr("앞의 두 자리 수를 X, 뒤의 두 자리 수를 Y라고 해요. 소수는 X에 Y의 100분의 1을 더한 값이며, 이것이 X와 Y의 평균이에요. 양변에 100을 곱하고 정리하면 50X＝49Y예요.", "Let X be the front number and Y the back number. The decimal is X plus one hundredth of Y, equal to the average of X and Y. Multiplying by 100 and simplifying gives 50X＝49Y.", "设前两位为X，后两位为Y。该小数是X加上Y的百分之一，等于X与Y的平均数。两边乘100并整理，得50X＝49Y。"),
        [78,251,675,302], [line(84,278,604,278),line(85,294,406,294)], ["100X + Y = 50(X + Y)", "50X = 49Y"]),
      step(tr("두 자리 수가 되는 비의 항을 찾아요", "Find the two-digit terms of the ratio", "找出这个比中的两位数"),
        tr("49와 50은 서로소예요. X와 Y는 각각 49와 50에 같은 자연수를 곱한 수예요. 둘 다 두 자리인 경우는 49와 50뿐이라 자릿수의 합은 18이에요.", "The numbers 49 and 50 are coprime. X and Y are their respective multiples by the same positive integer. Only 49 and 50 are both two-digit numbers, giving digit sum 18.", "49和50互质，所以X、Y分别是49、50乘同一个正整数。要两者都是两位数，只能取49、50。各位数字之和是18。"),
        [79,358,391,384], [rect(157,364,203,383)], ["4 + 9 + 5 + 0 = 18"])
      ], practice(tr("두 자리 자연수 X, Y가 25X＝24Y를 만족해요. 가능한 Y 중 가장 작은 수는 얼마예요?", "Two-digit positive integers X and Y satisfy 25X＝24Y. What is the smallest possible value of Y?", "两位正整数X、Y满足25X＝24Y。Y最小可能是多少？"),25,
        tr("24와 25가 서로소이므로 X는 24의 배수, Y는 25의 배수예요. X＝24, Y＝25가 두 자리 조건을 만족해요.", "As 24 and 25 are coprime, X is a multiple of 24 and Y of 25. The pair X＝24, Y＝25 satisfies the two-digit condition.", "24与25互质，X是24的倍数，Y是25的倍数。取X＝24、Y＝25满足两位数条件。"))),

    lesson(20, "algebra", "solve-a-ratio-of-decreasing-candle-lengths",
      tr("일정하게 줄어드는 초의 길이를 식으로 나타내기", "Model steadily decreasing candle lengths", "用代数式表示均匀变短的蜡烛"),
      tr("두 초의 처음 길이를 1로 놓고 한 시간마다 줄어드는 양을 비교해요.", "Set both starting lengths to one and compare their hourly decreases.", "令两支蜡烛的原长都是1，比较每小时缩短的部分。"), [
      step(tr("같은 시간이 지난 뒤 두 길이를 써요", "Write both lengths at the same time", "表示同一时刻的两支剩余长度"),
        tr("빠른 초는 한 시간마다 1/4, 느린 초는 1/5씩 줄어요. t시간 뒤의 남은 길이는 각각 1에서 그 줄어든 길이를 뺀 값이에요.", "The fast candle loses 1/4 per hour and the slow one 1/5. After t hours, subtract each candle's total loss from one.", "快的每小时缩短1/4，慢的每小时缩短1/5。t小时后，各用1减去缩短的总量。"),
        [78,402,683,447], [line(311,426,661,426)], ["1 − 1/4 × t", "1 − 1/5 × t"]),
      step(tr("느린 초의 길이가 빠른 초의 세 배인 때를 구해요", "Find when the slow candle is three times as long", "求慢的剩余长度是快三倍的时刻"),
        tr("느린 초의 남은 길이를 빠른 초 길이의 세 배와 같게 놓아요. 양변에 20을 곱하면 20−4t＝60−15t라서 t＝40/11이에요. 4시간 안이라 두 초가 모두 타고 있어요.", "Set the slow candle's length equal to three times the fast candle's. Multiplying by 20 gives 20−4t＝60−15t, so t＝40/11. This is under four hours, so both are still burning.", "令慢的剩余长度等于快三倍。两边乘20，得到20−4t＝60−15t，所以t＝40/11。时间不到4小时，两支都还未烧完。"),
        [78,509,476,534], [rect(81,510,116,533)], ["20 − 4t = 60 − 15t", "t = 40/11"])
      ], practice(tr("같은 길이의 두 초가 전부 타는 데 각각 3시간과 6시간 걸려요. 동시에 켜고 일정하게 탈 때 느린 초가 빠른 초의 두 배 길이가 되는 때는 몇 시간 뒤예요?", "Two equal candles burn in three hours and six hours respectively. Lit together at steady rates, after how many hours is the slower one twice as long as the faster one?", "两支等长的蜡烛分别在3小时和6小时烧完，同时点燃且速度恒定。几小时后慢的一支是快的两倍长？"),2,
        tr("2시간 뒤 빠른 초는 1/3, 느린 초는 2/3가 남아요. 1−t/6＝2(1−t/3)을 풀어도 t＝2예요.", "After two hours, 1/3 of the fast candle and 2/3 of the slow one remain. Solving 1−t/6＝2(1−t/3) also gives t＝2.", "两小时后，快的剩1/3，慢的剩2/3。解1−t/6＝2(1−t/3)也得到t＝2。"))),

    lesson(21, "counting", "choose-minus-slots-by-card-face-sums",
      tr("카드 양쪽 수의 합으로 뺄 자리를 정하기", "Choose subtraction slots by the sums on the cards", "用卡片两面数字的和确定减号位置"),
      tr("카드를 더하기에서 빼기로 바꿀 때 전체 값이 얼마나 줄어드는지 봐요.", "Measure how much the total drops when a card moves from a plus slot to a minus slot.", "看卡片从加号位移到减号位时，总值减少多少。"), [
      step(tr("더할 때는 작은 수, 뺄 때는 큰 수를 보여요", "Use small faces for plus and large faces for minus", "加号用较小的一面，减号用较大的一面"),
        tr("한 카드를 더할 때 작은 쪽을 보이고, 뺄 때 큰 쪽을 보이면 식의 값이 가장 작아져요. 작은 수를 더하던 카드를 큰 수를 빼는 자리로 옮기면 그 카드의 양면 합만큼 값이 줄어요.", "For a fixed set of slots, show the smaller number for plus and the larger one for minus. Moving a card from plus to minus then lowers the total by the sum of its two faces.", "位置确定时，加号位选较小数，减号位选较大数。把原本加小数的一张卡改为减大数，结果减少卡片两个数的和。"),
        [229,651,509,696], [line(235,684,346,684),line(359,684,479,684)], ["(+a) − (−b) = a + b"]),
      step(tr("양면 합이 가장 큰 세 카드를 빼요", "Subtract the three cards with largest face sums", "减去两面和最大的三张卡"),
        tr("양면 합 17, 18, 19가 가장 큰 세 카드를 빼는 자리에 놓아요. 그 큰 수인 12, 14, 10을 빼고 나머지의 작은 수 3, 0, 7을 더하면 최솟값은 −26이에요.", "Put the cards with sums 17, 18 and 19 in the minus slots. Subtract their larger numbers 12, 14 and 10 and add the other cards' smaller numbers 3, 0 and 7. The minimum is −26.", "两面和最大的三张卡分别为17、18、19，把它们放在减号位。减去较大的12、14、10，加上其余卡片较小的3、0、7，最小值为−26。"),
        [77,698,495,720], [rect(344,702,391,718)], ["3 + 0 + 7 − 12 − 14 − 10 = −26"])
      ], practice(tr("양면 수가 (1,9), (4,8), (5,6)인 카드 세 장이 있어요. 두 장에서 보이는 수를 더하고 한 장에서 보이는 수를 뺄 때 최솟값은 얼마예요?", "Three double-sided cards show (1,9), (4,8) and (5,6). Add the displayed numbers on two cards and subtract the displayed number on one. What is the minimum possible total?", "三张双面卡片分别写着(1,9)、(4,8)、(5,6)。用两张卡片朝上的数相加，再减第三张朝上的数。最小结果是多少？"),-2,
        tr("양면 합이 가장 큰 (4,8)을 빼는 자리에 놓고 8을 써요. 다른 카드에서는 작은 수인 1과 5를 더하면 1＋5−8＝−2예요.", "The card (4,8) has the largest face sum, so subtract 8. Add the smaller faces 1 and 5 to get 1＋5−8＝−2.", "(4,8)的两面和最大，所以减8。再加其余两张的较小数1和5，得到1＋5−8＝−2。"))),

    lesson(22, "algebra", "factor-the-difference-of-equations-with-a-shared-root",
      tr("공통해를 대입하고 두 이차식을 빼기", "Subtract two quadratics at their shared root", "将公共解代入并相减两个二次式"),
      tr("공통해를 r로 놓으면 두 식에 같은 수를 넣어도 모두 0이에요.", "Let the common root be r. Both expressions equal zero at the same value.", "设公共解为r。把同一个r代入两个式子，都等于0。"), [
      step(tr("두 식을 빼고 공통인수를 묶어요", "Subtract the equations and factor", "将两式相减并提取公因式"),
        tr("r를 넣은 두 식을 빼면 상수항이 사라져요. 남은 식은 (a−b)r(r−1)＝0으로 묶을 수 있어요.", "Subtract the equations at r to cancel the constant term. The remaining expression factors as (a−b)r(r−1)＝0.", "把r代入后两式相减，常数项消去。剩下的式子可因式分解为(a−b)r(r−1)＝0。"),
        [77,731,673,780], [line(283,752,597,752),line(82,769,397,769)], ["(a − b)r² − (a − b)r = 0", "(a − b)r(r − 1) = 0"]),
      step(tr("공통해 1을 원래 식에 대입해요", "Use the shared root of one in the original equation", "把公共解1代回原式"),
        tr("a와 b는 서로 다르고, 상수항 c가 0이 아니어서 r는 0이 될 수 없어요. 따라서 r＝1이에요. 첫 식에 1을 넣으면 a＋b＋c＝0이에요.", "Since a and b differ and c is nonzero, r cannot be zero. The remaining root is r＝1. Substituting one into the first equation gives a＋b＋c＝0.", "a与b不同，且c不为0，因此r不可能是0，只能是1。把1代入第一式得a＋b＋c＝0。"),
        [78,908,382,931], [rect(81,910,171,929)], ["r = 1", "a + b + c = 0"])
      ], practice(tr("2x²＋5x＋c＝0과 5x²＋2x＋c＝0이 0이 아닌 공통해를 가져요. c는 얼마예요?", "Equations 2x²＋5x＋c＝0 and 5x²＋2x＋c＝0 share a nonzero root. What is c?", "2x²＋5x＋c＝0与5x²＋2x＋c＝0有一个非零公共解。c等于多少？"),-7,
        tr("두 식의 차를 묶으면 −3x(x−1)＝0이에요. 공통해는 1이므로 c＝−7이에요.", "Their difference is −3x(x−1)＝0. The shared nonzero root is 1, so c＝−7.", "两式之差是−3x(x−1)＝0。非零公共解为1，所以c＝−7。"))),

    lesson(23, "geometry", "minimise-a-folded-strip-diagonal",
      tr("직각으로 접은 띠에서 두 점 사이 거리의 최솟값", "Minimise the diagonal distance on a folded strip", "求直角折叠纸带上两点距离的最小值"),
      tr("X의 수평선과 Y의 수직선이 만나는 점을 찾아요.", "Find where the horizontal through X meets the vertical through Y.", "找出经过X的水平线与经过Y的竖直线的交点。"), [
      step(tr("직각삼각형의 가로와 세로 길이 합을 구해요", "Find the sum of the two perpendicular lengths", "求两条直角边长度的和"),
        tr("수평선과 수직선이 만나는 점을 Z라고 해요. 접기 전 X에서 띠 오른쪽 끝까지 12 cm예요. 접으면 오른쪽 끝의 세로 위치가 접는 선이 가로지른 너비 2 cm만큼 더 내려가요. 그래서 XZ＋ZY＝14 cm예요.", "Call the corner Z. Before folding, the top edge is 12 cm long. The folded outside edge gains the 2 cm spanned by the slanting crease across the strip. So XZ＋ZY is 14 cm.", "把交点记为Z。折前上边长12厘米。折后外侧两边的总长增加了斜折痕跨过的纸带宽度2厘米。因此XZ＋ZY＝14厘米。"),
        [510,83,664,160], [line(526,99,622,99),line(622,99,622,154),line(602,99,622,119),line(622,99,656,99)], ["XZ + ZY = 12 + 2 = 14"], [[622,93,"Z"]]),
      step(tr("가로와 세로가 같을 때 빗변이 가장 짧아요", "Equal legs give the shortest hypotenuse", "两条直角边等长时斜边最短"),
        tr("가로와 세로를 7＋d, 7−d로 놓으면 빗변의 제곱은 98＋2d²이에요. d가 0일 때 가장 작고, 가로와 세로가 모두 7이 돼요. 이때 거리는 7√2 cm예요.", "Write the legs as 7＋d and 7−d. The hypotenuse squared is 98＋2d², smallest at d＝0. Both legs are then 7 and the distance is 7√2 cm.", "把两条直角边写成7＋d与7−d。斜边平方是98＋2d²，d＝0时最小。两边都为7，距离是7√2厘米。"),
        [510,83,664,160], [line(526,99,622,154),line(526,99,622,99),line(622,99,622,154)], ["(7 + d)² + (7 − d)² = 98 + 2d²", "7√2"])
      ], practice(tr("직각삼각형의 두 직각변의 길이 합이 18 cm예요. 빗변 길이의 제곱이 가질 수 있는 최솟값은 얼마인가요?", "The two legs of a right triangle add to 18 cm. What is the smallest possible value of the hypotenuse length squared?", "直角三角形两条直角边长的和为18厘米。斜边长的平方最小是多少？"),162,
        tr("직각변의 길이를 9＋d, 9−d로 두면 제곱의 합은 162＋2d²이에요. d＝0일 때 162예요.", "Let the legs be 9＋d and 9−d. Their squares sum to 162＋2d², which is 162 when d＝0.", "两条直角边为9＋d和9−d时，平方和是162＋2d²，d＝0时最小为162。"))),

    lesson(24, "counting", "equate-the-probabilities-of-zero-and-one-hit",
      tr("한 번 나올 확률과 한 번도 나오지 않을 확률 비교", "Equate the probabilities of one hit and no hits", "比较恰好一次与一次也没有的概率"),
      tr("12가 나오는 주사위 한 개를 고르는 방법이 몇 가지인지 세어요.", "Count the choices for which one die shows 12.", "数出可以指定哪一个骰子掷出12点。"), [
      step(tr("두 사건의 확률 곱셈을 비교해요", "Compare the two products of probabilities", "比较两种事件的概率乘积"),
        tr("주사위 n개가 모두 12가 아니면 11/12를 n번 곱해요. 한 번만 12가 나오면 지정한 한 개의 확률은 1/12, 나머지는 각각 11/12예요. 어느 한 개가 12인지 n가지가 있어요.", "For no twelves, multiply 11/12 once per die. For one twelve, the designated die contributes 1/12 and the others 11/12 each. There are n choices for the designated die.", "若没有12点，每个骰子都贡献11/12。若恰有一个12点，指定的骰子贡献1/12，其余各为11/12。指定哪一个共有n种。"),
        [76,246,672,290], [line(84,275,622,275)], ["P(12) = 1/12", "P(≠12) = 11/12"]),
      step(tr("공통인 곱을 지우고 n을 구해요", "Cancel the common factors and find n", "约去公共因数后求n"),
        tr("두 확률에는 11/12를 n−1번 곱한 부분이 공통이에요. 이를 없애면 한 번도 안 나오는 쪽에 11/12, 한 번만 나오는 쪽에 n×1/12가 남아요. 같으려면 n＝11이에요.", "Both probabilities share n−1 factors of 11/12. Cancel them to compare 11/12 for no hit with n times 1/12 for one hit. Equality gives n＝11.", "两种概率都含n−1个11/12，约去后，零次的一边剩11/12，一次的一边剩n×1/12。令它们相等，得n＝11。"),
        [81,338,483,359], [rect(344,342,377,358)], ["n × 1/12 = 11/12", "n = 11"])
      ], practice(tr("공정한 8면체 주사위 여러 개를 한 번씩 던져요. 8이 정확히 한 번 나올 확률과 한 번도 나오지 않을 확률이 같다면 주사위는 몇 개예요?", "Several fair eight-sided dice are rolled once each. The probability of exactly one eight equals the probability of no eights. How many dice are there?", "将若干公平的八面骰子各掷一次。恰好出现一个8点与没有8点的概率相等。有几个骰子？"),7,
        tr("공통인 7/8의 곱을 약분하면 주사위 개수 n에 대해 n×1/8＝7/8이 남아요. n＝7이에요.", "Cancel the common factors of 7/8 to get n×1/8＝7/8. Hence n＝7.", "约去相同的若干个7/8，得到n×1/8＝7/8，所以n＝7。"))),

    lesson(25, "algebra", "evaluate-polynomial-coefficient-sums-by-substitution",
      tr("알맞은 값을 대입해 다항식의 계수 합 구하기", "Find the sum of coefficients by substitution", "通过代入求多项式的系数之和"),
      tr("다항식에서 x를 1로 두면 각 항에 무엇이 남는지 생각해요.", "Think about what each term becomes when its variable is one.", "想一想把多项式的自变量取为1后，每一项还剩什么。"), [
      step(tr("먼저 p(6)을 구해요", "Find p(6) first", "先求p(6)"),
        tr("x에 5를 넣으면 왼쪽도 p(6)이 돼요. 오른쪽의 25−5＝20이므로 p(6)＝20＋2p(6)에서 p(6)＝−20이에요.", "Set x＝5 so the left side is p(6). The right side is 20＋2p(6), since 25−5＝20. Therefore p(6)＝−20.", "取x＝5，左边成为p(6)，右边是20＋2p(6)，因为25−5＝20。因此p(6)＝−20。"),
        [75,373,675,405], [line(365,391,616,391)], ["p(6) = 20 + 2p(6)", "p(6) = −20"]),
      step(tr("p(1)에서 계수만 더해져요", "Evaluating p(1) adds the coefficients", "求p(1)就是把各项系数相加"),
        tr("다항식에 1을 넣으면 모든 거듭제곱이 1이라 계수의 합이 나와요. 조건식에서 x를 0으로 두면 p(1)＝2p(6)＝−40이에요.", "Every power of one is one, so p(1) is the coefficient sum. Set x＝0 in the given relation to get p(1)＝2p(6)＝−40.", "1的各次幂都是1，所以p(1)就是系数和。在条件式中取x＝0，得到p(1)＝2p(6)＝−40。"),
        [78,435,524,454], [rect(81,437,128,453)], ["p(1) = 2p(6) = −40"])
      ], practice(tr("다항식 p가 모든 실수 x에 대해 p(x＋1)＝x²−2p(4)를 만족해요. p의 모든 계수의 합은 얼마예요?", "A polynomial satisfies p(x＋1)＝x²−2p(4) for every real x. What is the sum of its coefficients?", "多项式p对所有实数x都满足p(x＋1)＝x²−2p(4)。其所有系数之和是多少？"),-6,
        tr("x＝3이면 p(4)＝9−2p(4)여서 p(4)＝3이에요. x＝0을 넣으면 계수 합 p(1)＝−6이에요.", "At x＝3, p(4)＝9−2p(4), so p(4)＝3. At x＝0, the coefficient sum p(1) is −6.", "取x＝3，得p(4)＝9−2p(4)，所以p(4)＝3。取x＝0，系数和p(1)＝−6。"))),

    lesson(26, "algebra", "express-exponential-equations-with-one-base",
      tr("밑이 같은 거듭제곱으로 바꾸어 지수 비교하기", "Rewrite powers with one base and compare exponents", "将幂化成同底后比较指数"),
      tr("6을 2×3으로 쓰고, 3도 밑이 2인 거듭제곱으로 읽어요.", "Write six as two times three, then express three as a power of two.", "把6写成2乘3，再把3写成2的幂。"), [
      {
        ...step(tr("6을 밑이 2인 거듭제곱으로 만들어요", "Express six as a power of two", "把6写成2的幂"),
          tr("2의 x제곱이 3이므로 6＝2×3에서 밑 2의 지수 1과 x를 더해요. 이 수를 z제곱하면 지수는 (1＋x)z예요.", "Because 3 is two to the power x, writing 6 as 2×3 adds the exponents 1 and x. Taking the z-th power multiplies the exponent by z.", "因为3是2的x次幂，所以把6写成2×3时，指数相加为1＋x。再取z次幂，指数乘z，成为(1＋x)z。"),
          [78,485,667,519], [line(285,505,437,505)]),
        math: ["<mn>6</mn><mo>=</mo><mn>2</mn><mo>×</mo><msup><mn>2</mn><mi>x</mi></msup><mo>=</mo><msup><mn>2</mn><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></msup>",
          "<msup><mn>6</mn><mi>z</mi></msup><mo>=</mo><msup><mn>2</mn><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo>)</mo><mi>z</mi></mrow></msup>"]
      },
      {
        ...step(tr("밑이 같은 두 거듭제곱의 지수를 같게 놓아요", "Equate the exponents with the same base", "同底的幂相等，指数也相等"),
          tr("6의 z제곱과 2의 y제곱이 둘 다 7이에요. 밑 2의 지수를 비교하면 (1＋x)z＝y이므로 z는 y를 1＋x로 나눈 값이에요.", "Both the z-th power of six and the y-th power of two are seven. Comparing the base-two exponents gives (1＋x)z＝y. Divide by 1＋x to find z.", "6的z次幂与2的y次幂都等于7。比较同底的指数，得(1＋x)z＝y。因此z等于y除以1＋x。"),
          [79,562,624,592], [rect(82,565,138,590)], ["(1 + x)z = y"]),
        math: ["<mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo>)</mo><mi>z</mi><mo>=</mo><mi>y</mi></mrow>",
          "<mi>z</mi><mo>=</mo><mfrac><mi>y</mi><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></mfrac>"]
      }
      ], practice(tr("3을 밑으로 하여 9의 k제곱을 나타냈을 때 3의 지수가 10이에요. k는 얼마예요?", "When the k-th power of nine is written as a power of three, its exponent is ten. What is k?", "把9的k次幂写成以3为底的幂时，指数为10。k是多少？"),5,
        tr("9＝3²이므로 9의 k제곱은 밑 3에 지수 2k예요. 2k＝10에서 k＝5예요.", "Nine is three squared, so the resulting exponent is 2k. Since 2k＝10, k＝5.", "9＝3²，因此同底后指数是2k。由2k＝10得k＝5。"))),

    lesson(27, "algebra", "compare-adjacent-totals-in-a-sliding-window",
      tr("이웃한 두 칸의 차로 가려진 수 구하기", "Use adjacent differences to recover the hidden entry", "用相邻两格的差求被遮住的数"),
      tr("한 칸 오른쪽으로 갈 때 더해진 횟수 중 달라진 것만 봐요.", "Moving one square right, identify which increments change.", "向右移一格时，找出哪种加法的次数发生了变化。"), [
      step(tr("둘째 칸과 셋째 칸의 차를 구해요", "Compare the second and third squares", "比较第二格和第三格"),
        tr("네 칸 묶음의 시작 위치는 다섯 곳이에요. 1번과 2번에서 시작한 더하기은 둘째 칸과 셋째 칸에 모두 더해져요. 셋째 칸에만 더해지는 것은 3번에서 시작한 더하기으로, 42−30＝12회예요.", "A four-square window has five possible starts. Starts one and two increase both squares two and three. A start at three increases square three only, so it occurred 42−30＝12 times.", "四格一组有五个可能的起点。从第一或第二格开始都同时增加第二、第三格；从第三格开始只给第三格增加，所以这类操作有42−30＝12次。"),
        [251,745,449,790], [rect(281,755,330,784)], ["42 − 30 = 12"]),
      step(tr("같은 차를 여섯째와 일곱째 칸에서 찾아요", "Find the same difference between squares six and seven", "在第六与第七格找出同样的差"),
        tr("4번과 5번에서 시작한 더하기은 여섯째와 일곱째에 함께 들어가요. 3번에서 시작한 더하기은 여섯째까지만 들어가므로 일곱째는 36−12＝24예요.", "Starts four and five affect squares six and seven together. A window starting at three ends at six, so square seven is 36−12＝24.", "从第四或第五格开始同时增加第六格与第七格。从第三格开始的四格到第六格为止，所以第七格是36−12＝24。"),
        [251,745,449,790], [rect(376,755,424,784),line(317,785,413,785)], ["36 − 12 = 24"])
      ], practice(tr("칸 여섯 개 모두에서 0으로 시작해, 한 번에 연속한 세 칸에 1씩 더해요. 둘째 칸이 10, 셋째 칸이 17, 다섯째 칸이 15일 때 여섯째 칸의 수는 얼마예요?", "Six squares start at zero. Each move adds one to three consecutive squares. Squares two, three and five are 10, 17 and 15. What is the entry in square six?", "六格起初都是0，每次给连续三格各加1。第二、第三、第五格分别是10、17、15。第六格的数是多少？"),8,
        tr("셋째 칸과 둘째 칸의 차 7은 3번에서 시작한 횟수예요. 그 횟수는 다섯째에만 더해지므로 여섯째는 15−7＝8이에요.", "The difference 17−10＝7 counts moves starting at three. They reach square five but not six. Therefore square six is 15−7＝8.", "17−10＝7是从第三格开始的次数。这些操作到第五格为止，不到第六格，所以第六格是15−7＝8。"))),

    lesson(28, "algebra", "pair-function-zeros-reflected-about-a-vertical-line",
      tr("대칭인 함수의 두 영점 합 구하기", "Pair the zeros of a symmetric function", "求对称函数两个零点的和"),
      tr("함숫값이 같은 두 입력의 합을 먼저 구해요.", "First find the sum of the two inputs giving equal function values.", "先算出函数值相等的两个自变量之和。"), [
      step(tr("함숫값이 같은 두 입력을 짝지어요", "Pair inputs with the same output", "把函数值相等的两个自变量配对"),
        tr("20−x를 u라고 두면 22＋x는 42−u예요. 따라서 u에서 함숫값이 0이면 42−u에서도 0이에요. 두 입력의 가운데는 21이에요.", "If u＝20−x, then 22＋x equals 42−u. Thus whenever f(u) is zero, f(42−u) is also zero. The midpoint of these inputs is 21.", "令u＝20−x，则22＋x＝42−u。因此f(u)为0时，f(42−u)也为0。两个自变量的中点是21。"),
        [77,84,663,119], [line(267,102,427,102)], ["(20 − x) + (22 + x) = 42"]),
      step(tr("서로 다른 두 근은 21을 가운데에 둬요", "The two distinct roots have midpoint 21", "两个不同零点的中点为21"),
        tr("21이 근이라면 다른 근과 그 대칭값까지 생겨 세 근이 돼요. 근이 두 개뿐이므로 서로 대칭인 짝이에요. 그 합은 42라 보기 E예요.", "If 21 were a root, the other root would have a distinct reflection, giving three roots. So the two roots are a reflected pair and add to 42, option E.", "若21是零点，另一个零点与它的对称点都会是零点，总共三个。实际上恰有两个零点，所以它们互为对称，和为42，选E。"),
        [78,178,384,198], [rect(81,182,192,197)], ["u + (42 − u) = 42"])
      ], practice(tr("어떤 함수의 그래프가 직선 x＝8에 대해 대칭이에요. 서로 다른 두 영점 가운데 하나가 3이면 다른 하나는 얼마예요?", "A function's graph is symmetric about x＝8. If one of its two distinct zeros is 3, what is the other?", "某函数图像关于直线x＝8对称。两个不同零点中的一个为3，另一个是多少？"),13,
        tr("3은 8보다 5 작으므로 대칭인 다른 영점은 8보다 5 큰 13이에요.", "Three is five below eight, so the reflected zero is five above eight, or 13.", "3比8小5，对称零点比8大5，也就是13。"))),

    lesson(29, "geometry", "count-inscribed-angle-triangles-with-overlaps",
      tr("원주각 조건을 만족하는 삼각형 세기", "Count triangles with a given inscribed angle", "数出满足圆周角条件的三角形"),
      tr("45°의 원주각이 바라보는 호의 중심각과 칸 수를 찾아요.", "Find the central angle and gap count of the arc seen by a 45° inscribed angle.", "找出45°圆周角所对弧的圆心角与间隔格数。"), [
      step(tr("세 칸짜리 짧은 호를 정하고 꼭짓점을 골라요", "Choose a three-gap short arc and a third vertex", "选三格的短弧，再选第三个顶点"),
        tr("45°의 원주각이 바라보는 호는 중심각 90°로 세 칸이에요. 세 칸 떨어진 점을 잇는 현은 12개예요. 현 하나마다 끝점과 짧은 호 안의 두 점을 빼면 세 번째 꼭짓점은 8곳이에요.", "A 45° inscribed angle sees a 90° arc, which spans three gaps. There are twelve such chords. For each, exclude its endpoints and the two inside points on the short arc, leaving eight third vertices.", "45°的圆周角所对弧的圆心角为90°，跨三格。这样的弦有12条。每条弦去掉两个端点与短弧内的两个点，还能从八处选第三个顶点。"),
        [76,209,674,243], [line(430,228,647,228)], ["360° ÷ 12 = 30°", "12 × 8 = 96"]),
      {
        ...step(tr("45°가 두 개인 삼각형의 중복을 빼요", "Remove triangles counted at two 45° vertices", "扣去含两个45°角而被重复计数的三角形"),
          tr("45°가 두 개면 직각이등변삼각형이고 빗변은 지름이에요. 지름 6개마다 세 번째 꼭짓점이 2곳이어서 중복 12개를 빼요. 따라서 84개예요.", "Two 45° angles make an isosceles right triangle with a diameter as its hypotenuse. Each of the six diameters has two possible right-angle vertices. Remove these 12 duplicates to get 84.", "若有两个45°角，就是以直径为斜边的等腰直角三角形。6条直径各有两个直角顶点，扣去这12个重复项，得84。"),
          [80,287,478,309], [rect(345,294,381,307)], ["96 − 6 × 2 = 84"]),
        diagram: {
          viewBox: [0,0,112,68],
          label: tr("지름의 위·아래 끝과 오른쪽 점을 이은 삼각형에서 위·아래 각이 45°예요.", "The top and bottom of a diameter join the right-hand point. Both angles at the diameter's ends are 45°.", "把直径的上下端点与右侧点相连，直径两端的角都是45°。"),
          shapes: [
            ["circle",{cx:55,cy:34,r:25}],
            ["path",{d:"M55 9 L80 34 L55 59 Z", class:"blue"}],
            ["path",{d:"M75.8 29.8L71.5 34L75.8 38.2",style:"stroke-width:.8;stroke-linejoin:miter"}],
            ...Array.from({length:12},(_,i)=>["circle",{cx:55+25*Math.sin(i*Math.PI/6),cy:34-25*Math.cos(i*Math.PI/6),r:.8,style:"fill:#283955"}]),
            ["path",{d:"M55 17A8 8 0 0 0 60.7 14.7",style:"stroke-width:.8","data-angle":'{"id":"55_9_270_315","vx":55,"vy":9,"from":270,"to":315}'}],
            ["path",{d:"M60.7 53.3A8 8 0 0 0 55 51",style:"stroke-width:.8","data-angle":'{"id":"55_59_45_90","vx":55,"vy":59,"from":45,"to":90}'}],
            ["text",{x:63,y:30.7,"text-anchor":"middle",style:"font-size:6.5px;font-weight:400;stroke:none","data-angle-label":"55_9_270_315"},"45°"],
            ["text",{x:63,y:41.9,"text-anchor":"middle",style:"font-size:6.5px;font-weight:400;stroke:none","data-angle-label":"55_59_45_90"},"45°"]
          ]
        }
      }
      ], practice(tr("원 둘레에 등간격으로 8점이 있어요. 세 점을 이어 만든 삼각형 중 45°인 각이 하나 이상 있는 것은 몇 개예요?", "Eight points are equally spaced on a circle. How many triangles formed from three points contain at least one 45° angle?", "圆周上等距放8个点，从中取三点组成三角形。至少有一个45°角的三角形有几个？"),32,
        tr("90°인 짧은 호가 8개, 호 밖의 세 번째 꼭짓점이 각각 5곳이에요. 지름마다 두 번 세어진 직각이등변삼각형 두 개가 있어 8×5−4×2＝32예요.", "There are eight short arcs of 90° with five possible vertices outside each. Two isosceles right triangles are double-counted per diameter, so 8×5−4×2＝32.", "90°的短弧有8条，每条弧外有5个顶点可选。每条直径对应两个重复计数的等腰直角三角形，所以8×5−4×2＝32。"))),

    lesson(30, "number", "bound-a-digit-power-sum-by-largest-allowed-digit",
      tr("자릿수의 거듭제곱을 비교해 첫 자리 정하기", "Bound the first digit using digit powers", "用各位数字的自幂确定首位"),
      tr("6의 6제곱과 5의 5제곱이 네 자리 수의 범위에 드는지 확인해요.", "Compare the sixth power of six and the fifth power of five with the four-digit range.", "比较6的6次幂、5的5次幂与四位数的范围。"), [
      step(tr("6 이상인 숫자를 쓸 수 없어요", "Digits six and above are too large", "不能用6或更大的数字"),
        tr("6의 6제곱만 해도 46,656이라 네 자리 수를 넘어요. 반대로 5가 없고 모두 4가 아니라면 네 항의 합이 최대 3×256＋27＝795예요. 모두 4인 4444도 식을 만족하지 않아요. 그래서 5가 필요해요.", "Six to the sixth is 46,656, already too large. With no five and any digit below four, the sum is at most 3×256＋27＝795. The all-four case 4444 also fails the equation. So a five is required.", "仅6的6次幂就是46,656，已经超过四位数。若没有5且至少一位小于4，四项和最多为3×256＋27＝795。若全为4，4444也不满足式子。所以必须有5。"),
        [77,322,659,356], [line(415,339,620,339)], ["6⁶ = 46656", "3 × 4⁴ + 3³ = 795"]),
      step(tr("5가 한 번 들어가므로 첫 자리 숫자는 3이에요", "One five forces the first digit to be three", "恰有一个5，首位就是3"),
        tr("5를 두 번 쓰면 거듭제곱의 합이 적어도 6250인데 네 자리 자체는 5555 이하라 불가능해요. 5를 한 번 쓰면 합이 3125부터 3893 사이니 첫 자리는 3이에요. 실제로 3435가 식을 만족해요.", "Two fives give at least 6250, above the largest allowed number, 5555. One five gives 3125 to 3893, so the first digit is three. The number 3435 works.", "两个5会使自幂和至少为6250，但四位数本身最多是5555，不可能。恰有一个5时，自幂和在3125至3893之间，首位就是3。3435确实符合。"),
        [80,368,473,390], [rect(173,373,208,388)], ["5⁵ = 3125", "3³ + 4⁴ + 3³ + 5⁵ = 3435"])
      ], practice(tr("네 자리 중 한 자리는 5이고 다른 세 자리는 각각 1 이상 4 이하예요. 각 자리를 자기 자신만큼 거듭제곱한 네 수의 합은 최대 얼마예요?", "One of four digits is five and the other three are each from one to four. Raise each digit to its own power. What is the greatest possible sum?", "四个数字中恰有一个5，其余三个都在1至4之间。把每个数字作以自身为指数的幂，这四个值的和最大是多少？"),3893,
        tr("나머지 세 자리에 모두 4를 쓰면 합이 5의 5제곱과 4의 4제곱 세 개로 가장 커요. 3125＋768＝3893이에요.", "Use four for each of the other digits. The greatest sum is 3125 plus three times 256, or 3893.", "其余三个数字都取4时最大。和为3125加3个256，得3893。"))),
  ];
});
