// GFIELD · AMC 8 2020 · handwritten solutions
(function () {
  var A = window.GFIELDAnnualInk;
  var T = function (x, y, l, s, c) { return ['t', x, y, l, s || 17, c || '#233a4d']; };
  var INK = '#344b60';

  // ---------- Problem 1 ----------
  (function () {
    var base = [], s1 = [], s2 = [], i, j, k;
    for (i = 0; i < 3; i++) base.push(['r', 43 + 152 * i, 24, 60, 24, INK, '#fff3b0', 2]);
    base.push(T(445, 30, ['레몬즙', 'lemon', '柠檬汁'], 13));
    base.push(T(445, 46, '3', 17));
    for (i = 0; i < 3; i++) {
      s1.push(['p', 'M' + (73 + 152 * i) + ' 48 L' + (35 + 152 * i) + ' 64 M' + (73 + 152 * i) + ' 48 L' + (111 + 152 * i) + ' 64', '#c27b00', 'none', 1.5]);
    }
    for (i = 0; i < 6; i++) s1.push(['r', 20 + 76 * i, 64, 30, 24, INK, '#ffe0e0', 2]);
    s1.push(T(450, 70, ['설탕', 'sugar', '糖'], 13));
    s1.push(T(450, 88, '6', 17, '#b3261e'));
    for (i = 0; i < 6; i++) {
      s2.push(['p', 'M' + (35 + 76 * i) + ' 88 L' + (35 + 76 * i) + ' 104', '#2a7fb8', 'none', 1.5]);
      for (j = 0; j < 2; j++) for (k = 0; k < 2; k++)
        s2.push(['r', 20 + 76 * i + 16 * j, 104 + 16 * k, 14, 14, '#2a7fb8', '#cfe8fa', 1.5]);
    }
    s2.push(T(462, 112, ['물', 'water', '水'], 13));
    s2.push(T(462, 132, '24', 17, '#1f5f8f'));
    A.add(2020, 1, {
      prompt: ['레몬즙 3컵이면 물은 몇 컵 필요할까?', 'Find the cups of water for 3 cups of lemon juice.', '柠檬汁有3杯时，需要几杯水？'],
      base: base,
      steps: [{ marks: s1, math: ['3×2=6'] }, { marks: s2, math: ['6×4=24'] }]
    });
  })();

  // ---------- Problem 2 ----------
  (function () {
    var base = [], s1 = [], s2 = [], vals = [15, 20, 25, 40], i;
    base.push(['p', 'M20 160 L450 160', INK, 'none', 2]);
    for (i = 0; i < 4; i++) {
      base.push(['r', 40 + 100 * i, 160 - 3 * vals[i], 60, 3 * vals[i], INK, '#dfe9f3', 2]);
      base.push(T(70 + 100 * i, 150, '$' + vals[i], 16));
    }
    s1.push(['p', 'M20 85 L440 85', '#b3261e', 'none', 2]);
    s1.push(T(466, 85, '25', 17, '#b3261e'));
    s1.push(T(150, 26, '15+20+25+40=100', 14));
    s2.push(['r', 340, 40, 60, 45, '#b3261e', '#ffd6d2', 2]);
    s2.push(T(370, 63, '15', 17, '#b3261e'));
    s2.push(['r', 40, 85, 60, 30, '#2a9d8f', '#d3f2ee', 1.5]);
    s2.push(['r', 140, 85, 60, 15, '#2a9d8f', '#d3f2ee', 1.5]);
    s2.push(T(70, 100, '+10', 14, '#1b6f65'));
    s2.push(T(170, 93, '+5', 13, '#1b6f65'));
    A.add(2020, 2, {
      prompt: ['네 명이 똑같이 나누면 40달러 번 친구가 내놓는 돈은?', 'Four equal shares: how much does the $40 earner give away?', '四人平分收入，赚40元的人要拿出多少？'],
      base: base,
      steps: [{ marks: s1, math: [['100', '4'], '=25'] }, { marks: s2, math: ['40−25=15'] }]
    });
  })();

  // ---------- Problem 3 ----------
  (function () {
    var base = [], s1 = [], s2 = [], i, j, k, a, cx = 350, cy = 108;
    base.push(['r', 40, 28, 176, 132, INK, '#eaf5df', 2]);
    base.push(T(128, 18, '8', 14));
    base.push(T(26, 94, '6', 14));
    for (i = 1; i < 8; i++) s1.push(['p', 'M' + (40 + 22 * i) + ' 28 L' + (40 + 22 * i) + ' 160', '#7a9a62', 'none', 1]);
    for (j = 1; j < 6; j++) s1.push(['p', 'M40 ' + (28 + 22 * j) + ' L216 ' + (28 + 22 * j), '#7a9a62', 'none', 1]);
    for (i = 0; i < 8; i++) for (j = 0; j < 6; j++) for (k = 0; k < 4; k++)
      s1.push(['c', 40 + 22 * i + 6 + 10 * (k % 2), 28 + 22 * j + 6 + 10 * Math.floor(k / 2), 1.8, '#2f6b2f', '#2f6b2f', 1]);
    s1.push(T(350, 30, '6×8=48', 16));
    s1.push(T(350, 52, '48×4=192', 16));
    s2.push(['c', cx, cy, 12, '#2f6b2f', '#9ad28a', 2]);
    for (i = 0; i < 10; i++) {
      a = i * Math.PI / 5;
      s2.push(['c', cx + 27 * Math.cos(a), cy + 27 * Math.sin(a), 4, '#b3261e', '#e5534b', 1.5]);
    }
    s2.push(T(350, 156, '192×10=1920', 16, '#b3261e'));
    A.add(2020, 3, {
      prompt: ['6×8피트 밭에서 딸기를 얼마나 수확할까?', 'Estimate the strawberry harvest from the 6 by 8 garden.', '6×8英尺的菜园预计能收获多少草莓？'],
      base: base,
      steps: [{ marks: s1, math: ['6×8=48, 48×4=192'] }, { marks: s2, math: ['192×10=1920'] }]
    });
  })();

  // ---------- Problem 4 ----------
  (function () {
    var base = [], s1 = [], s2 = [], k, i, j;
    function ring(cx, cy, k, d) {
      var pts = [], jj, t, a1, a2, x1, y1, x2, y2;
      if (k === 0) return [[cx, cy]];
      for (jj = 0; jj < 6; jj++) {
        a1 = jj * Math.PI / 3; a2 = (jj + 1) * Math.PI / 3;
        x1 = cx + k * d * Math.cos(a1); y1 = cy - k * d * Math.sin(a1);
        x2 = cx + k * d * Math.cos(a2); y2 = cy - k * d * Math.sin(a2);
        for (t = 0; t < k; t++) pts.push([x1 + (x2 - x1) * t / k, y1 + (y2 - y1) * t / k]);
      }
      return pts;
    }
    function outline(cx, cy, k, d) {
      var p = '', jj, a;
      for (jj = 0; jj < 6; jj++) {
        a = jj * Math.PI / 3;
        p += (jj ? 'L' : 'M') + (cx + k * d * Math.cos(a)).toFixed(1) + ' ' + (cy - k * d * Math.sin(a)).toFixed(1) + ' ';
      }
      return p + 'Z';
    }
    var cols = ['#d9534f', '#2a9d8f', '#e9a23b'];
    var centers = [[45, 95, 0], [125, 95, 1], [225, 95, 2]];
    for (i = 0; i < 3; i++) {
      var c = centers[i];
      for (k = 1; k <= c[2]; k++) base.push(['p', outline(c[0], c[1], k, 15), '#9aa7b3', 'none', 1]);
      for (k = 0; k <= c[2]; k++) ring(c[0], c[1], k, 15).forEach(function (p) {
        base.push(['c', p[0], p[1], 2.5, INK, INK, 1]);
      });
    }
    base.push(T(320, 95, '?', 22));
    var X = 400, Y = 95, D = 15;
    s1.push(['c', X, Y, 4, INK, INK, 1.5]);
    for (k = 1; k <= 3; k++) {
      s1.push(['p', outline(X, Y, k, D), '#9aa7b3', 'none', 1]);
      var pts = ring(X, Y, k, D);
      for (j = 0; j < pts.length; j++) s1.push(['c', pts[j][0], pts[j][1], 3, '#9aa7b3', '#ffffff', 1]);
      for (j = 0; j < k; j++) s1.push(['c', pts[j][0], pts[j][1], 4.5, cols[k - 1], cols[k - 1], 1.5]);
      s1.push(T(472, 40 + 20 * k, String(k), 15, cols[k - 1]));
    }
    for (k = 1; k <= 3; k++) {
      var q = ring(X, Y, k, D);
      for (j = 0; j < q.length; j++) s2.push(['c', q[j][0], q[j][1], 4, cols[k - 1], cols[k - 1], 1.5]);
      s2.push(T(380 + 30 * (k - 1), 158, String(6 * k), 15, cols[k - 1]));
    }
    s2.push(T(400, 28, '37', 20, '#233a4d'));
    A.add(2020, 4, {
      prompt: ['다음 육각형에는 점이 몇 개일까?', 'Count the dots in the next hexagon.', '下一个六边形里有多少个点？'],
      base: base,
      steps: [{ marks: s1, math: ['1+2+3=6'] }, { marks: s2, math: ['1+6+12+18=37'] }]
    });
  })();

  // ---------- Problem 5 ----------
  (function () {
    var base = [], s1 = [], s2 = [], i;
    base.push(['r', 60, 20, 100, 140, INK, '#ffffff', 2]);
    base.push(['r', 60, 55, 100, 105, '#c27b00', '#ffe08a', 2]);
    for (i = 0; i < 5; i++) base.push(['p', 'M' + (230 + 50 * i) + ' 110 L' + (234 + 50 * i) + ' 160 L' + (264 + 50 * i) + ' 160 L' + (268 + 50 * i) + ' 110', INK, 'none', 2]);
    s1.push(['p', 'M60 90 L160 90 M60 125 L160 125', '#8a5a00', 'none', 1.5]);
    s1.push(T(30, 98, '3', 17, '#8a5a00'));
    s1.push(['p', 'M20 108 L40 108', '#8a5a00', 'none', 1.5]);
    s1.push(T(30, 124, '4', 17, '#8a5a00'));
    s1.push(T(110, 143, '75%', 17, '#8a5a00'));
    for (i = 1; i < 5; i++) s2.push(['p', 'M60 ' + (55 + 21 * i) + ' L160 ' + (55 + 21 * i), '#b3261e', 'none', 1.5]);
    s2.push(['p', 'M165 100 L220 100 M212 94 L220 100 L212 106', '#b3261e', 'none', 2]);
    for (i = 0; i < 5; i++) {
      s2.push(['r', 236 + 50 * i, 130, 28, 30, '#c27b00', '#ffe08a', 1.5]);
      s2.push(T(250 + 50 * i, 100, '15%', 14, '#b3261e'));
    }
    A.add(2020, 5, {
      prompt: ['주스를 5개 컵에 똑같이 나눌 때 한 컵은 전체의 몇 %일까?', 'What percent of the pitcher does each of 5 cups get?', '把果汁平分到5个杯子，每杯占水壶容量的百分之几？'],
      base: base,
      steps: [{ marks: s1, math: [['3', '4'], '=75%'] }, { marks: s2, math: [['75', '5'], '=15%'] }]
    });
  })();
})();

(function () {
  var G = '#2a8a57', R = '#c0392b', B = '#2f6fb0', K = '#344b60';
  function add(no, prompt, base, steps) {
    window.GFIELDAnnualInk.add(2020, no, { prompt: prompt, base: base, steps: steps });
  }

  /* ---------- Problem 6 : five train cars ---------- */
  (function () {
    var cx = [74, 162, 250, 338, 426], base = [], i;
    for (i = 0; i < 5; i++) {
      base.push(['r', cx[i] - 38, 55, 76, 60, K, '#f4f7fa', 2]);
      base.push(['t', cx[i], 133, String(i + 1), 17, K]);
    }
    base.push(['t', cx[4], 85, 'M', 24, K]);
    add(6,
      ['다섯 칸 열차: M은 5번 칸, A는 S 바로 뒤, D는 A보다 앞, K와 D는 이웃하지 않음. 가운데 칸은 누구?', 'Five cars: M is in car 5, A is right behind S, D is ahead of A, and K and D are not adjacent. Who is in the middle car?', '五节车厢：M在第5节，A紧跟在S后面，D在A前面，K与D不相邻。正中间是谁？'],
      base,
      [
        { marks: [
            ['p', 'M 124 48 v-8 H 288 v8', G, 'none', 3],
            ['t', 206, 28, 'S→A', 16, G],
            ['p', 'M 212 150 v8 H 376 v-8', B, 'none', 3],
            ['p', 'M 190 18 H 60 M 72 12 L 60 18 L 72 24', B, 'none', 2],
            ['t', 40, 18, 'D', 16, B]
          ],
          math: ['S A → (2,3) , (3,4)'] },
        { marks: [
            ['p', 'M 230 146 L 358 164 M 358 146 L 230 164', R, 'none', 3],
            ['t', cx[0], 85, 'D', 24, B],
            ['t', cx[1], 85, 'S', 24, G],
            ['t', cx[2], 85, 'A', 24, G],
            ['t', cx[3], 85, 'K', 24, B],
            ['e', cx[2], 85, 36, 28, G, 'none', 3]
          ],
          math: ['A = 3'] }
      ]);
  })();

  /* ---------- Problem 7 : number line 2020..2400 ---------- */
  (function () {
    function X(v) { return 30 + (v - 2020) * 440 / 380; }
    var base = [
      ['p', 'M 30 80 H 470', K, 'none', 2],
      ['p', 'M 30 72 V 88 M 470 72 V 88', K, 'none', 2],
      ['t', 30, 105, '2020', 15, K],
      ['t', 470, 105, '2400', 15, K],
      ['c', X(2357), 80, 5, K, K, 2],
      ['t', X(2357), 62, '2357', 14, K]
    ];
    var i, cells = [], cnt = [5, 4, 3, 2, 1];
    var steps1 = [
      ['p', 'M ' + X(2300) + ' 80 H 470', G, 'none', 6],
      ['p', 'M ' + X(2300) + ' 72 V 88', G, 'none', 3],
      ['t', X(2300), 105, '2300', 15, G],
      ['t', 412, 30, '2 3 _ _', 20, G]
    ];
    var s2 = [
      ['t', 60, 126, ['십의 자리', 'tens', '十位'], 13, K],
      ['t', 60, 150, ['일의 자리 수', 'ones', '个位数'], 13, K]
    ];
    for (i = 0; i < 5; i++) {
      s2.push(['r', 120 + i * 60, 114, 60, 24, G, 'rgba(42,138,87,0.12)', 2]);
      s2.push(['r', 120 + i * 60, 138, 60, 24, B, 'none', 2]);
      s2.push(['t', 150 + i * 60, 126, String(4 + i), 17, G]);
      s2.push(['t', 150 + i * 60, 150, String(cnt[i]), 17, B]);
    }
    s2.push(['t', 456, 138, '15', 22, R]);
    add(7,
      ['2020과 2400 사이에서 각 자리 숫자가 점점 커지는 네 자리 수는 몇 개?', 'Count the numbers from 2020 to 2400 whose four different digits rise left to right.', '数一数2020到2400之间，四个数字互不相同且从左到右递增的数有几个。'],
      base,
      [
        { marks: steps1, math: ['2 < b < 4 ⇒ b = 3'] },
        { marks: s2, math: ['5+4+3+2+1 = 15'] }
      ]);
  })();

  /* ---------- Problem 8 : 2020 coins ---------- */
  (function () {
    var cx = [], i, base = [], s1 = [], s2 = [];
    for (i = 0; i < 10; i++) { cx.push(40 + i * 48); base.push(['c', cx[i], 70, 16, K, '#f4f7fa', 2]); }
    base.push(['p', 'M 24 46 v-6 H 472 v6', K, 'none', 2]);
    base.push(['t', 250, 24, '2020', 18, K]);
    s1.push(['c', cx[0], 70, 16, R, 'rgba(192,57,43,0.18)', 3]);
    s1.push(['c', cx[1], 70, 16, B, 'rgba(47,111,176,0.18)', 3]);
    s1.push(['t', cx[0], 70, '1', 15, R]);
    s1.push(['t', cx[1], 70, '5', 15, B]);
    s1.push(['p', 'M 120 94 v8 H 488 v-8', G, 'none', 3]);
    s1.push(['t', 300, 116, '2018', 17, G]);
    s2.push(['t', 50, 138, ['최대', 'max', '最大'], 13, B]);
    s2.push(['t', 50, 162, ['최소', 'min', '最小'], 13, R]);
    for (i = 2; i < 10; i++) {
      s2.push(['t', cx[i], 136, '5', 16, B]);
      s2.push(['t', cx[i], 162, '1', 16, R]);
      s2.push(['p', 'M ' + cx[i] + ' 144 V 152 M ' + (cx[i] - 4) + ' 148 L ' + cx[i] + ' 153 L ' + (cx[i] + 4) + ' 148', G, 'none', 2]);
    }
    add(8,
      ['1센트 동전과 5센트 동전이 합쳐 2020개이고 각각 하나 이상일 때, 가능한 금액의 최대와 최소의 차는 몇 센트?', 'There are 2020 coins, pennies (1 cent) and nickels (5 cents), with at least one of each. What is the difference between the greatest and least possible totals, in cents?', '1分和5分硬币共2020枚，每种至少一枚。最大与最小总金额相差多少分？'],
      base,
      [
        { marks: s1, math: ['2020 − 2 = 2018'] },
        { marks: s2, math: ['2018 × 4 = 8072'] }
      ]);
  })();

  /* ---------- Problem 9 : iced cube ---------- */
  (function () {
    var c = 26, ox = 40, oy = 62, dx = 12, dy = -10, k, grid = '', base, s1 = [], s2 = [], i, j, x0, y0;
    for (k = 0; k <= 4; k++) {
      grid += 'M ' + ox + ' ' + (oy + c * k) + ' H ' + (ox + 4 * c) + ' M ' + (ox + c * k) + ' ' + oy + ' V ' + (oy + 4 * c);
      grid += ' M ' + (ox + dx * k) + ' ' + (oy + dy * k) + ' H ' + (ox + 4 * c + dx * k);
      grid += ' M ' + (ox + c * k) + ' ' + oy + ' l 48 -40';
      grid += ' M ' + (ox + 4 * c) + ' ' + (oy + c * k) + ' l 48 -40';
      grid += ' M ' + (ox + 4 * c + dx * k) + ' ' + (oy + dy * k) + ' v 104';
    }
    base = [
      ['p', grid, '#9fb0c0', 'none', 1],
      ['p', 'M 40 62 H 144 V 166 H 40 Z M 144 62 L 192 22 H 88 L 40 62 M 192 22 V 126 L 144 166', K, 'none', 2.5]
    ];
    function plan(arr, px, py, n, cell, stroke) {
      var p = '', t;
      for (t = 0; t <= n; t++) p += 'M ' + px + ' ' + (py + t * cell) + ' h ' + (n * cell) + ' M ' + (px + t * cell) + ' ' + py + ' v ' + (n * cell);
      arr.push(['p', p, stroke, 'none', 1.5]);
    }
    s1.push(['p', 'M 40 62 H 144 L 192 22 H 88 Z', B, 'rgba(47,111,176,0.18)', 2]);
    plan(s1, 270, 28, 4, 22, K);
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
      var edge = (i === 0 || i === 3 || j === 0 || j === 3);
      var corner = (i === 0 || i === 3) && (j === 0 || j === 3);
      if (corner) {
        s1.push(['r', 270 + i * 22, 28 + j * 22, 22, 22, R, 'rgba(192,57,43,0.22)', 1.5]);
        s1.push(['t', 281 + i * 22, 39 + j * 22, '3', 13, R]);
      } else if (edge) {
        s1.push(['r', 270 + i * 22, 28 + j * 22, 22, 22, G, 'rgba(42,138,87,0.25)', 1.5]);
        s1.push(['t', 281 + i * 22, 39 + j * 22, '2', 13, G]);
      }
    }
    for (i = 1; i <= 3; i++) s2.push(['c', 131, 62 + c * i + 13, 7, B, 'none', 2.5]);
    var xs = [240, 330, 420];
    for (k = 0; k < 3; k++) {
      x0 = xs[k]; y0 = 126;
      plan(s2, x0, y0, 4, 10, K);
      [[0, 0], [3, 0], [0, 3], [3, 3]].forEach(function (q) {
        s2.push(['r', x0 + q[0] * 10, y0 + q[1] * 10, 10, 10, B, 'rgba(47,111,176,0.35)', 1.5]);
      });
    }
    s2.push(['t', 305, 148, '+', 20, K]);
    s2.push(['t', 395, 148, '+', 20, K]);
    add(9,
      ['4×4×4 케이크의 윗면과 옆면 4개에만 크림이 있고 밑면은 없다. 1×1×1 조각 64개로 자를 때 크림이 정확히 두 면에 묻은 조각은?', 'A 4×4×4 cake has icing on the top and four sides but not the bottom. Cut into 64 unit cubes, how many have icing on exactly two faces?', '4×4×4蛋糕的顶面和四个侧面有糖霜，底面没有。切成64个小方块后，恰有两个面有糖霜的有多少个？'],
      base,
      [
        { marks: s1, math: ['4 × 2 = 8'] },
        { marks: s2, math: ['8 + 3 × 4 = 20'] }
      ]);
  })();

  /* ---------- Problem 10 : four marbles in a row ---------- */
  (function () {
    var xs = [130, 210, 290, 370], nm = ['A', 'B', 'S', 'T'], base = [], i, s1 = [], s2 = [], s3 = [];
    base.push(['p', 'M 80 152 H 420', K, 'none', 2]);
    for (i = 0; i < 4; i++) {
      base.push(['c', xs[i], 135, 14, K, '#f4f7fa', 2]);
      base.push(['t', xs[i], 135, nm[i], 15, K]);
    }
    var num = [4, 3, 2, 1];
    for (i = 0; i < 4; i++) {
      s1.push(['r', 60 + i * 60, 28, 50, 34, B, 'rgba(47,111,176,0.1)', 2]);
      s1.push(['t', 85 + i * 60, 45, String(num[i]), 20, B]);
    }
    s1.push(['t', 330, 45, '=24', 18, B]);
    s2.push(['p', 'M 282 158 v8 H 378 v-8', R, 'none', 3]);
    var L = ['(ST)AB', '(ST)BA', 'A(ST)B', 'B(ST)A', 'AB(ST)', 'BA(ST)'];
    for (i = 0; i < 6; i++) {
      s2.push(['t', 100 + (i % 3) * 120, 84 + Math.floor(i / 3) * 26, L[i], 16, R]);
    }
    s2.push(['t', 462, 96, '×2=12', 15, R]);
    s3.push(['p', 'M 50 76 L 440 118', R, 'none', 3]);
    s3.push(['t', 390, 45, '−12', 18, R]);
    s3.push(['t', 450, 45, '=12', 20, G]);
    s3.push(['e', 450, 45, 28, 18, G, 'none', 2.5]);
    add(10,
      ['구슬 4개를 일렬로 놓되 S와 T가 이웃하지 않게 하는 방법은 몇 가지?', 'Line up four different marbles so that S and T are never side by side. How many orders work?', '把四颗不同的弹珠排成一行，S与T不能相邻，有多少种排法？'],
      base,
      [
        { marks: s1, math: ['4 × 3 × 2 × 1 = 24'] },
        { marks: s2, math: ['3! × 2 = 12'] },
        { marks: s3, math: ['24 − 12 = 12'] }
      ]);
  })();
})();

(function(){
var A=function(n,o){window.GFIELDAnnualInk.add(2020,n,o);};
function T(x,y,l,s,c){return ['t',x,y,l,s||15,c||'#233a4d'];}
function P(d,s,f,w){return ['p',d,s||'#344b60',f||'none',w||2];}
function R(x,y,w,h,s,f,lw){return ['r',x,y,w,h,s||'#344b60',f||'none',lw||2];}
function C(x,y,r,s,f,lw){return ['c',x,y,r,s||'#344b60',f||'none',lw||2];}
function E(x,y,a,b,s,f,lw){return ['e',x,y,a,b,s||'#344b60',f||'none',lw||2];}
function dash(x1,y1,x2,y2,k){var d='',i,a,b;for(i=0;i<k;i++){a=i/k;b=(i+0.5)/k;
 d+='M'+(x1+(x2-x1)*a).toFixed(1)+' '+(y1+(y2-y1)*a).toFixed(1)+' L'+(x1+(x2-x1)*b).toFixed(1)+' '+(y1+(y2-y1)*b).toFixed(1)+' ';}return d;}
var RED='#c0504d',BLU='#2f6fa8',ORG='#d9822b',INK='#233a4d',GR='#cfd6dc';

/* ---------- 11 ---------- */
(function(){
var gx=function(t){return 60+10*t;},gy=function(d){return 160-24*d;},i;
function path(pts){return pts.map(function(p,k){return (k?'L':'M')+gx(p[0]).toFixed(1)+' '+gy(p[1]).toFixed(1);}).join(' ');}
var base=[];
for(i=0;i<=6;i++){base.push(P('M'+gx(5*i)+' 16 L'+gx(5*i)+' 160',GR,'none',1));
 base.push(P('M60 '+gy(i)+' L360 '+gy(i),GR,'none',1));
 if(i>0){base.push(T(gx(5*i),167,''+(5*i),10));base.push(T(50,gy(i),''+i,11));}}
base.push(P('M60 16 L60 160 L360 160',INK,'none',2));
base.push(P(path([[0,0],[6,1.3],[9,1.3],[16,3.2],[19,3.2],[26,5.2],[28,5.2],[30,6]]),BLU,'none',2.5));
base.push(P(path([[2,0],[5.5,3.7],[8,3.7],[10,6]]),RED,'none',2.5));
base.push(T(300,100,['메이','Maya','玛雅'],13,BLU));
base.push(T(195,24,['나오미','Naomi','娜奥米'],13,RED));
base.push(T(385,167,['분','min','分钟'],11));
base.push(T(34,12,['마일','mi','英里'],11));
A(11,{prompt:['같은 6마일을 간 두 사람의 평균 속력 차는?','Two trips of 6 miles: how far apart are the average speeds?','两人都走了6英里，平均速度相差多少？'],
base:base,
steps:[
{marks:[C(gx(30),gy(6),5,BLU,'none',3),C(gx(10),gy(6),5,RED,'none',3),
 P(dash(gx(10),gy(6),gx(10),160,12),RED,'none',1.5),P(dash(gx(30),gy(6),gx(30),160,12),BLU,'none',1.5),
 P('M60 156 L160 156',RED,'none',4),P('M60 150 L360 150',BLU,'none',4),
 T(405,24,['메이','Maya','玛雅'],12,BLU),T(458,24,'30 min',13,BLU),
 T(405,40,['나오미','Naomi','娜奥米'],12,RED),T(458,40,'10 min',13,RED)],
 math:['6 mi: 30 min, 10 min']},
{marks:[P('M60 160 L'+gx(30)+' '+gy(6),BLU,'none',2),P('M60 160 L'+gx(10)+' '+gy(6),RED,'none',2),
 T(405,56,['메이','Maya','玛雅'],12,BLU),T(458,56,'12 mi/h',13,BLU),
 T(405,72,['나오미','Naomi','娜奥米'],12,RED),T(458,72,'36 mi/h',13,RED)],
 math:['6 ÷ ',['1','2'],' = 12,  6 ÷ ',['1','6'],' = 36']},
{marks:[R(395,140,30,20,BLU,'rgba(47,111,168,0.35)',2),R(430,100,30,60,RED,'rgba(192,80,77,0.35)',2),
 R(395,100,30,40,ORG,'none',1.5),P('M464 100 L470 100 L470 140 L464 140',ORG,'none',2.5),
 T(410,150,'12',13),T(445,92,'36',13),T(481,120,'24',15,ORG)],
 math:['36 − 12 = 24']}]});
})();

/* ---------- 12 ---------- */
(function(){
var base=[R(30,24,60,28),T(60,38,'5!',16),T(105,38,'×',16),R(120,24,70,28),T(155,38,'9!',16),T(205,38,'=',16),
 R(220,24,60,28),T(250,38,'12',16),T(297,38,'×',16),R(312,24,70,28),T(347,38,'N!',16)];
var i;
A(12,{prompt:['5!×9! = 12×N! 에서 N을 구하세요','Find N so that 5!·9! equals 12·N!','求N，使5!×9!等于12×N!'],
base:base,
steps:[
{marks:[P('M220 24 L280 52 M280 24 L220 52',RED,'none',3),T(250,14,'÷12',13,RED),T(60,14,'120',13,RED),
 P('M60 52 L60 66 M55 61 L60 66 L65 61',RED,'none',2),
 R(30,66,60,28,RED,'rgba(240,200,80,0.45)',2),T(60,80,'10',16),T(105,80,'×',16),R(120,66,70,28),T(155,80,'9!',16),
 T(205,80,'=',16),R(220,66,70,28),T(255,80,'N!',16)],
 math:['120 ÷ 12 = 10']},
{marks:(function(){var k=[],v;
 for(i=0;i<10;i++){v=10-i;k.push(R(30+34*i,112,32,28,i?BLU:RED,i?'none':'rgba(240,200,80,0.45)',2));k.push(T(46+34*i,126,''+v,14));}
 k.push(P('M64 146 L64 150 L368 150 L368 146',BLU,'none',2));k.push(T(216,160,'9!',13,BLU));
 k.push(T(418,126,'= 10!',15));k.push(E(255,80,40,20,ORG,'none',3));k.push(T(400,80,'N = 10',15,ORG));
 return k;})(),
 math:['10 × 9! = 10!']}]});
})();

/* ---------- 13 ---------- */
(function(){
var base=[],i,col=['#8fcf8f','#b79ae0','#f4b36a'];
for(i=0;i<36;i++){base.push(R(34+12*i,30,12,22,'#56606a',i<6?col[0]:(i<24?col[1]:col[2]),1));}
base.push(T(70,18,['초록','green','绿'],12));base.push(T(214,18,['보라','purple','紫'],12));base.push(T(394,18,['주황','orange','橙'],12));
base.push(T(70,41,'6',14));base.push(T(214,41,'18',14));base.push(T(394,41,'12',14));
var s2=[];
for(i=0;i<5;i++){s2.push(R(50+80*i,92,80,24,i<2?'#56606a':'#6b4fb0',i<2?'#cfe8cf':'#d9c9f2',2));s2.push(T(90+80*i,104,'9',14));}
s2.push(P('M50 88 L50 85 L210 85 L210 88',INK,'none',2));s2.push(T(130,78,'40%',12));
s2.push(P('M210 88 L210 85 L450 85 L450 88',RED,'none',2));s2.push(T(330,78,'60%',12,RED));
for(i=0;i<27;i++){s2.push(R(34+12*i,135,12,20,'#56606a',i<18?'#d9c9f2':'#8c63d8',1));}
s2.push(R(250,135,108,20,RED,'none',3));s2.push(T(142,146,'18',13));s2.push(T(304,146,'+9',14,'#fff'));
s2.push(P('M34 131 L34 128 L358 128 L358 131',INK,'none',2));s2.push(T(196,121,'27',13));
A(13,{prompt:['보라 양말을 더해 60%가 되었어요. 몇 켤레?','How many purple socks were added?','加了几双紫色袜子才占60%？'],
base:base,
steps:[
{marks:[R(34,30,72,22,RED,'none',3),R(322,30,144,22,RED,'none',3),
 P('M34 55 L34 58 L106 58 L106 55 M322 55 L322 58 L466 58 L466 55',RED,'none',2),
 P('M70 58 L70 64 L190 64 M394 58 L394 64 L240 64',RED,'none',1.5),T(214,64,'18',13,RED)],
 math:['6 + 12 = 18']},
{marks:s2,math:['9×3 = 27,  27 − 18 = 9']}]});
})();

/* ---------- 14 ---------- */
(function(){
var v=[8700,3800,5000,2850,6400,7500,4100,1400,2600,1500,2600,7100,4050,7500,7000,8100,1900,1600,5800,5750];
var base=[],i,k=0.015;
for(i=1;i<=4;i++){base.push(P('M58 '+(160-2000*i*k)+' L322 '+(160-2000*i*k),GR,'none',1));base.push(T(36,160-2000*i*k,''+(2000*i),9));}
for(i=0;i<20;i++){base.push(R(60+13*i,160-v[i]*k,12,v[i]*k,'#5b5fb5','#aeb0ea',1));}
base.push(P('M58 20 L58 160 L322 160',INK,'none',2));
base.push(P(dash(58,160-4762.5*k,322,160-4762.5*k,33),'#333','none',2));
base.push(T(190,168,['도시','Cities','城市'],11));
base.push(T(352,91,['평균','mean','平均'],11));
var nl=function(t){return 350+12*(t-90);};
A(14,{prompt:['평균 점선을 보고 20개 도시 인구 합을 어림하세요','Use the dashed mean to estimate the total of 20 cities','用虚线平均值估算20个城市的总人口'],
base:base,
steps:[
{marks:[P('M60 28 L60 22 L322 22 L322 28',BLU,'none',2),T(190,14,'20',13,BLU),
 R(58,85,264,7.5,ORG,'rgba(240,160,60,0.35)',1.5),
 P('M330 85 L340 76 M330 92 L340 104',ORG,'none',1.5),T(368,74,'5000',12,ORG),T(368,106,'4500',12,ORG)],
 math:['T = 20 × m']},
{marks:[P('M'+nl(90)+' 135 L'+nl(100)+' 135',ORG,'none',6),
 P('M'+nl(90)+' 128 L'+nl(90)+' 142 M'+nl(95)+' 128 L'+nl(95)+' 142 M'+nl(100)+' 128 L'+nl(100)+' 142',INK,'none',2),
 T(nl(90),152,'90k',10),T(nl(95),152,'95k',10),T(nl(100),152,'100k',10),
 C(nl(95),135,5,RED,RED,2),T(nl(95),120,'T',14,RED)],
 math:['90000 < T < 100000, T ≈ 95000']}]});
})();

/* ---------- 15 ---------- */
(function(){
var base=[R(40,40,200,30),R(40,40,30,30,RED,'#f2c14e',2),T(255,55,'x',16),
 T(55,28,['x의 15%','15% of x','x的15%'],11),
 R(40,100,30,30,BLU,'#f2c14e',2),T(55,150,['y의 20%','20% of y','y的20%'],11),
 T(55,85,'=',18)];
A(15,{prompt:['x의 15%와 y의 20%가 같을 때 y는 x의 몇 %?','If 15% of x matches 20% of y, what percent of x is y?','x的15%等于y的20%时，y是x的百分之几？'],
base:base,
steps:[
{marks:[P('M55 72 L55 76 M55 94 L55 98',RED,'none',2),R(40,40,30,30,RED,'none',3),R(40,100,30,30,RED,'none',3),
 T(150,28,'0.15x',15,RED),T(140,150,'0.20y',15,RED)],
 math:['0.15x = 0.20y']},
{marks:[R(70,100,120,30,BLU,'rgba(120,170,230,0.3)',2),
 P('M100 100 L100 130 M130 100 L130 130 M160 100 L160 130',BLU,'none',1.5),
 P('M90 40 L90 70 M140 40 L140 70 M190 40 L190 70',INK,'none',1.5),
 P(dash(190,70,190,100,6),ORG,'none',2.5),T(203,115,'y',15,BLU),T(262,115,'= 75% x',15,ORG)],
 math:['y = ',['0.15','0.20'],'x = 0.75x']}]});
})();
})();

(function () {
  var add = window.GFIELDAnnualInk.add;
  var ink = '#233a4d', gry = '#344b60', red = '#c0392b', blue = '#2a6fb0', grn = '#2e8b57';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 17, c || ink]; }
  function L(x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, c || gry, 'none', w || 2]; }

  // ---------- 16 ----------
  (function () {
    function P(x, y) { return [40 + (x - 230) * 0.95, 12 + (y - 190) * 0.62]; }
    var pt = { A: P(525, 226), B: P(409, 325), C: P(300, 419), D: P(437, 396), E: P(582, 372), F: P(550, 290) };
    var ln = {
      l1: [P(273, 441), P(563, 194)], l2: [P(234, 369), P(641, 267)], l3: [P(234, 431), P(641, 362)],
      l4: [P(358, 192), P(455, 441)], l5: [P(513, 192), P(609, 441)]
    };
    function LN(k, c, w) { var a = ln[k][0], b = ln[k][1]; return L(a[0], a[1], b[0], b[1], c, w); }
    var base = [];
    ['l1', 'l2', 'l3', 'l4', 'l5'].forEach(function (k) { base.push(LN(k)); });
    var lo = { A: [-14, -10], B: [-14, -8], C: [-14, -10], D: [11, -13], E: [12, -13], F: [10, -13] };
    Object.keys(pt).forEach(function (k) {
      base.push(['c', pt[k][0], pt[k][1], 4, '#1b2a38', '#1b2a38', 2]);
      base.push(T(pt[k][0] + lo[k][0], pt[k][1] + lo[k][1], k, 15));
    });
    base.push(T(90, 28, ['합 = 47', 'Σ = 47', '总和 = 47'], 16, red));
    var co = { A: [22, 8], C: [18, 12], D: [-10, 15], E: [-18, 16], F: [-14, 14] };
    var s1 = [LN('l1', red, 3), LN('l2', red, 3), LN('l4', red, 3)];
    Object.keys(co).forEach(function (k) {
      s1.push(['c', pt[k][0], pt[k][1], 9, blue, 'none', 2]);
      s1.push(T(pt[k][0] + co[k][0], pt[k][1] + co[k][1], '×2', 13, blue));
    });
    s1.push(['c', pt.B[0], pt.B[1], 9, red, 'none', 2]);
    s1.push(['c', pt.B[0], pt.B[1], 13, red, 'none', 2]);
    s1.push(T(pt.B[0] + 14, pt.B[1] - 16, '×3', 13, red));
    var s2 = [
      T(110, 52, '1+2+…+6=21', 15, grn),
      T(110, 70, '47−42', 15, blue),
      ['c', pt.B[0], pt.B[1], 17, grn, 'none', 3],
      T(125, 90, 'B=5', 20, grn)
    ];
    add(2020, 16, {
      prompt: ['여섯 점의 숫자와 선마다의 합으로 B를 구하라', 'Find B from the six digits and the line sums', '由六个数字与各线之和求 B'],
      base: base,
      steps: [{ marks: s1, math: ['Σ = 2(A+B+C+D+E+F) + B'] },
              { marks: s2, math: ['2·21 + B = 47', 'B = 5'] }]
    });
  })();

  // ---------- 17 ----------
  (function () {
    var x0 = 130, cw = 80, y0 = 60, ch = 34;
    var vals = [[1, 5, 101, 505], [2, 10, 202, 1010], [4, 20, 404, 2020]];
    var base = [
      ['r', 20, 28, 70, 32, gry, 'none', 2],
      T(55, 45, '2020', 18),
      T(55, 82, ['약수 >3', 'divisors >3', '因数 >3'], 14, red)
    ];
    var s1 = [], s2 = [], i, j;
    var cols = ['×1', '×5', '×101', '×505'];
    for (j = 0; j < 4; j++) s1.push(T(x0 + cw * j + 40, 48, cols[j], 14, blue));
    for (i = 0; i < 3; i++) {
      s1.push(T(105, y0 + ch * i + 17, String(vals[i][0]), 15, blue));
      for (j = 0; j < 4; j++) {
        s1.push(['r', x0 + cw * j, y0 + ch * i, cw, ch, gry, 'none', 2]);
        s1.push(T(x0 + cw * j + 40, y0 + ch * i + 18, String(vals[i][j]), 17));
      }
    }
    s1.push(T(62, 108, '2²·5·101', 15, red));
    s1.push(T(62, 126, '3·2·2', 15, red));
    var bad = { '0,0': 1, '0,1': 1, '0,2': 1, '1,0': 1, '2,0': 1 };
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) {
      var cx = x0 + cw * j, cy = y0 + ch * i;
      if (bad[i + ',' + j]) {
        s2.push(L(cx + 8, cy + 6, cx + cw - 8, cy + ch - 6, red, 2));
        s2.push(L(cx + cw - 8, cy + 6, cx + 8, cy + ch - 6, red, 2));
      } else s2.push(['r', cx + 4, cy + 4, cw - 8, ch - 8, grn, 'none', 3]);
    }
    s2.push(T(40, 152, '✗5', 18, red));
    s2.push(T(90, 152, '✓7', 18, grn));
    add(2020, 17, {
      prompt: ['2020의 약수 중 약수가 4개 이상인 것의 개수', 'Count divisors of 2020 that themselves have 4+ divisors', '2020 的因数中，自身因数不少于4个的有几个'],
      base: base,
      steps: [{ marks: s1, math: ['2020 = 2²·5·101', '3·2·2 = 12'] },
              { marks: s2, math: ['12 − 5 = 7'] }]
    });
  })();

  // ---------- 18 ----------
  (function () {
    var base = [
      ['p', 'M114 152 A136 136 0 0 1 386 152', gry, 'none', 2],
      L(114, 152, 386, 152),
      ['r', 186, 32, 128, 120, gry, '#d9dcf7', 2]
    ];
    var P = { F: [114, 152], D: [186, 152], A: [314, 152], E: [386, 152], C: [186, 32], B: [314, 32] };
    Object.keys(P).forEach(function (k) { base.push(['c', P[k][0], P[k][1], 3, '#1b2a38', '#1b2a38', 2]); });
    base.push(T(114, 165, 'F', 15)); base.push(T(186, 165, 'D', 15)); base.push(T(314, 165, 'A', 15)); base.push(T(386, 165, 'E', 15));
    base.push(T(176, 24, 'C', 15)); base.push(T(324, 24, 'B', 15));
    base.push(T(150, 144, '9', 15)); base.push(T(250, 144, '16', 15)); base.push(T(350, 144, '9', 15));
    var s1 = [
      L(114, 152, 386, 152, blue, 3),
      ['c', 250, 152, 4, red, red, 2],
      L(250, 146, 250, 158, red, 2),
      T(250, 166, 'O', 15, red),
      T(218, 126, '8', 15, red), T(282, 126, '8', 15, red),
      T(352, 125, 'r=17', 15, blue)
    ];
    var s2 = [
      L(250, 152, 314, 32, red, 3),
      ['p', 'M306 152 L306 144 L314 144', red, 'none', 2],
      T(262, 88, '17', 16, red),
      T(332, 58, 'AB', 15, blue)
    ];
    var s3 = [
      L(314, 152, 314, 32, blue, 3),
      ['p', 'M186 32 L314 32 L314 152 L186 152 Z', grn, 'none', 3],
      T(332, 92, '15', 17, blue),
      T(214, 76, '240', 20, grn)
    ];
    add(2020, 18, {
      prompt: ['반원에 내접한 직사각형 ABCD의 넓이', 'Area of rectangle ABCD inscribed in the semicircle', '半圆内接矩形 ABCD 的面积'],
      base: base,
      steps: [{ marks: s1, math: ['9+16+9 = 34', 'r = 17, OA = 8'] },
              { marks: s2, math: ['AB² = 17² − 8²', '= 289 − 64 = 225'] },
              { marks: s3, math: ['AB = √225 = 15', '16 · 15 = 240'] }]
    });
  })();

  // ---------- 19 ----------
  (function () {
    var base = [T(246, 26, ['15의 배수', 'multiple of 15', '15的倍数'], 15, red)], i;
    for (i = 0; i < 5; i++) base.push(['r', 75 + 70 * i, 56, 62, 44, gry, 'none', 2]);
    var s1 = [], dg = ['5', 'B', '5', 'B', '5'];
    for (i = 0; i < 5; i++) s1.push(T(106 + 70 * i, 86, dg[i], 26, i % 2 ? blue : red));
    s1.push(['p', 'M106 52 Q176 22 246 52', red, 'none', 2]);
    s1.push(['p', 'M246 52 Q316 22 386 52', red, 'none', 2]);
    s1.push(T(106, 114, '≠0', 15, red));
    s1.push(T(386, 114, '0, 5', 15, red));
    var s2 = [L(70, 140, 450, 140, gry, 2), T(246, 114, '15+2B', 16, blue)];
    for (i = 0; i < 10; i++) {
      var x = 80 + 40 * i;
      s2.push(L(x, 135, x, 145, gry, 2));
      s2.push(T(x, 160, String(i), 15));
      if (i % 3 === 0) s2.push(['c', x, 160, 12, grn, 'none', 3]);
    }
    s2.push(T(468, 160, '4', 22, grn));
    add(2020, 19, {
      prompt: ['숫자가 번갈아 나오는 다섯 자리 수 중 15의 배수의 개수', 'Count alternating five-digit numbers divisible by 15', '数字交替的五位数中，15的倍数有几个'],
      base: base,
      steps: [{ marks: s1, math: ['N = 5B5B5'] },
              { marks: s2, math: ['15 + 2B ≡ 0 (mod 3) → ', 'B ∈ {0, 3, 6, 9}'] }]
    });
  })();

  // ---------- 20 ----------
  (function () {
    var xs = [60, 150, 240, 330, 420], i;
    var base = [T(410, 24, ['평균=?.2', 'avg=?.2', '平均=?.2'], 15, red)];
    var bv = ['?', '11', '?', '?', '?'];
    for (i = 0; i < 5; i++) {
      var x = xs[i];
      base.push(['p', 'M' + (x - 18) + ' 80 L' + x + ' 52 L' + (x + 18) + ' 80 Z', grn, 'none', 2]);
      base.push(['r', x - 4, 80, 8, 12, gry, 'none', 2]);
      base.push(T(x, 103, 'T' + '₁₂₃₄₅'[i], 13));
      base.push(T(x, 121, bv[i], 14, i === 1 ? blue : ink));
    }
    var s1 = [
      T(60, 44, '22', 16, red), T(240, 44, '22', 16, red),
      T(105, 70, '×2', 13, red), T(195, 70, '×2', 13, red),
      ['p', 'M45 36 L45 31 L255 31 L255 36', blue, 'none', 2],
      T(150, 22, 'Σ=55', 15, blue)
    ];
    var s2 = [
      T(330, 135, '11', 14, blue), T(420, 135, '22', 14, blue),
      T(330, 150, '44', 14, blue), T(420, 150, '22', 14, blue),
      T(330, 165, '44', 14, blue), T(420, 165, '88', 14, blue),
      T(100, 150, '11→5.5', 14, red),
      L(70, 154, 130, 145, red, 2)
    ];
    var s3 = [
      T(240, 135, '17.6', 14), T(240, 150, '24.2', 14), T(240, 165, '37.4', 14),
      ['e', 240, 150, 25, 9, grn, 'none', 3],
      ['p', 'M272 150 L278 158 L292 140', grn, 'none', 3]
    ];
    add(2020, 20, {
      prompt: ['이웃한 나무는 2배 또는 절반; 평균 높이 구하기', 'Neighbours differ by ×2 or ÷2; find the mean height', '相邻树高为2倍或一半，求平均高度'],
      base: base,
      steps: [{ marks: s1, math: ['11 = 22 ÷ 2', '22+11+22 = 55'] },
              { marks: s2, math: ['(11,22) (44,22) (44,88)'] },
              { marks: s3, math: [['88', '5'], '= 17.6', ['121', '5'], '= 24.2', ['187', '5'], '= 37.4'] }]
    });
  })();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var INK = '#233a4d', LINE = '#344b60', RED = '#c0392b', BLU = '#2f5fd0', ORG = '#d9822b', GRN = '#2e8b57';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 14, c || INK]; }

  /* ---------- 21 : grid path counts ---------- */
  (function () {
    var cx = function (c) { return 40 + 20 * c; };
    var cy = function (r) { return 162 - 20 * r; };
    var base = [];
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      base.push(['r', 30 + 20 * c, 152 - 20 * r, 20, 20, LINE, ((c + r) % 2 === 0) ? '#b9bdf0' : '#ffffff', 1]);
    }
    base.push(T(134, 166, 'P', 9));
    base.push(T(160, 22, 'Q', 11));
    function n(c, r, v) { return T(cx(c), cy(r) + 1, String(v), 11); }
    var s1 = [
      T(146, 165, '1', 11, BLU), n(4, 1, 1), n(6, 1, 1),
      ['c', 120, 142, 9, GRN, 'none', 2], ['c', 160, 142, 9, GRN, 'none', 2],
      ['p', 'M140 152 L123 146', GRN, 'none', 2], ['p', 'M140 152 L157 146', GRN, 'none', 2]
    ];
    var s2 = [
      n(3, 2, 1), n(5, 2, 2), n(7, 2, 1),
      n(2, 3, 1), n(4, 3, 3), n(6, 3, 3),
      n(1, 4, 1), n(3, 4, 4), n(5, 4, 6), n(7, 4, 3),
      n(0, 5, 1), n(2, 5, 5), n(4, 5, 10), n(6, 5, 9),
      ['c', 120, 102, 9, RED, 'none', 2],
      ['p', 'M116 110 L104 116', RED, 'none', 2], ['p', 'M124 110 L136 116', RED, 'none', 2],
      T(198, 142, '0', 11, '#8a8f98'),
      ['r', 250, 120, 26, 26, LINE, 'none', 1.5], T(263, 133, 'a', 12),
      ['r', 300, 120, 26, 26, LINE, 'none', 1.5], T(313, 133, 'b', 12),
      ['r', 275, 84, 26, 26, RED, 'none', 1.5], T(288, 97, 'a+b', 10, RED),
      ['p', 'M263 120 L282 111', RED, 'none', 1.5], ['p', 'M313 120 L294 111', RED, 'none', 1.5],
      T(300, 70, ['두 칸의 합', 'add below', '相加'], 11)
    ];
    var s3 = [
      n(1, 6, 6), n(3, 6, 15), n(5, 6, 19), n(7, 6, 9),
      ['c', 140, 43, 9, RED, 'none', 2], ['c', 180, 43, 9, RED, 'none', 2],
      ['p', 'M142 35 L156 29', RED, 'none', 2], ['p', 'M178 35 L164 29', RED, 'none', 2],
      ['p', 'M172 22 L198 22 M193 18 L198 22 L193 26', RED, 'none', 2],
      T(214, 22, '28', 16, RED),
      ['r', 150, 12, 20, 20, RED, 'none', 2.5]
    ];
    A.add(2020, 21, {
      prompt: ['P에서 Q까지 7번 이동하는 경로 수는?', 'Count 7-step paths from P to Q.', '从 P 到 Q 的 7 步路径有几条?'],
      base: base,
      steps: [
        { marks: s1, math: ['P = 1 → ', '1, 1'] },
        { marks: s2, math: ['3 = 1 + 2, ', '1 = 1 + 0'] },
        { marks: s3, math: ['19 + 9 = 28'] }
      ]
    });
  })();

  /* ---------- 22 : reverse tree ---------- */
  (function () {
    var X = function (k) { return 50 + 65 * (6 - k); };
    var Y = function (s) { return 85 + 25 * s; };
    var base = [];
    for (var k = 6; k >= 0; k--) {
      var x = X(k);
      base.push(['r', x - 18, 26, 36, 26, LINE, 'none', 2]);
      if (k > 0) base.push(['p', 'M' + (x + 18) + ' 39 H' + (x + 47) + ' M' + (x + 43) + ' 35 L' + (x + 47) + ' 39 L' + (x + 43) + ' 43', LINE, 'none', 2]);
    }
    base.push(T(50, 40, 'N', 15));
    base.push(T(440, 40, '1', 15));
    base.push(T(250, 66, ['홀수 3N+1 · 짝수 N÷2', 'odd 3N+1 · even N÷2', '奇 3N+1 · 偶 N÷2'], 11));
    // [level, slot, value, parentSlot]
    var L = [
      [[0, 0, 1, 0]],
      [[1, 0, 2, 0]],
      [[2, 0, 4, 0]],
      [[3, 0, 8, 0], [3, 1, 1, 0]],
      [[4, 0, 16, 0], [4, 1, 2, 1]],
      [[5, 0, 32, 0], [5, 1, 5, 0], [5, 2, 4, 1]],
      [[6, 0, 64, 0], [6, 1, 10, 1], [6, 2, 8, 2], [6, 3, 1, 2]]
    ];
    function level(k, col) {
      var out = [];
      L[k].forEach(function (nd) {
        var x = X(nd[0]), y = Y(nd[1]);
        if (k > 0) {
          var px = X(k - 1), py = Y(nd[3]);
          out.push(['p', 'M' + (px - 13) + ' ' + py + ' L' + (x + 13) + ' ' + y, LINE, 'none', 1.5]);
        }
        out.push(T(x, y + 1, String(nd[2]), 14, col || INK));
      });
      return out;
    }
    var s1 = [].concat(level(0), level(1, BLU), [
      ['c', 440, 85, 13, GRN, 'none', 2],
      T(407, 76, '×2', 11, BLU),
      T(407, 108, '(1−1)÷3 = 0', 10, RED),
      ['p', 'M392 114 L422 124 M422 114 L392 124', RED, 'none', 1.5]
    ]);
    var s2 = [].concat(level(2, BLU), level(3, BLU), level(4, BLU), level(5, BLU));
    var s3 = [].concat(level(6, RED), [
      ['c', 50, 85, 13, RED, 'none', 2], ['c', 50, 110, 13, RED, 'none', 2],
      ['c', 50, 135, 13, RED, 'none', 2], ['c', 50, 160, 13, RED, 'none', 2],
      T(380, 140, '64+10+8+1', 14, RED), T(380, 160, '= 83', 16, RED)
    ]);
    A.add(2020, 22, {
      prompt: ['6번 거치면 1이 되는 입력의 합은?', 'Sum all inputs that reach 1 after 6 steps.', '求经 6 步得到 1 的所有输入之和。'],
      base: base,
      steps: [
        { marks: s1, math: ['y ← 2y', ['y−1', '3'], '∈ {1, 3, 5, …}'] },
        { marks: s2, math: ['4 → 8 , 1', '→ 16 , 2', '→ 32 , 5 , 4'] },
        { marks: s3, math: ['64 + 10 + 8 + 1 = 83'] }
      ]
    });
  })();

  /* ---------- 23 : awards grids ---------- */
  (function () {
    var G1 = 40, G2 = 225, CW = 24, TOP = 60;
    var base = [];
    [G1, G2].forEach(function (g) {
      for (var i = 0; i < 5; i++) base.push(T(g + CW * i + 12, 48, String(i + 1), 12));
      ['A', 'B', 'C'].forEach(function (nm, j) { base.push(T(g - 12, TOP + CW * j + 12, nm, 13)); });
      for (var j = 0; j < 3; j++) for (var i2 = 0; i2 < 5; i2++) base.push(['r', g + CW * i2, TOP + CW * j, CW, CW, '#8a98a8', 'none', 1]);
    });
    function dots(x0, y0, cnt, col) {
      var o = [];
      for (var i = 0; i < cnt; i++) o.push(['c', x0 + 12 * i, y0, 3.5, col, col, 1]);
      return o;
    }
    function tok(g, row, col, color) { return ['c', g + CW * col + 12, TOP + CW * row + 12, 8, color, color, 1]; }
    var s1 = [T(100, 26, '1 + 2 + 2', 13, BLU), T(285, 26, '3 + 1 + 1', 13, ORG)]
      .concat(dots(172, 72, 1, BLU), dots(172, 96, 2, BLU), dots(172, 120, 2, BLU))
      .concat(dots(357, 72, 3, ORG), dots(357, 96, 1, ORG), dots(357, 120, 1, ORG));
    var s2 = [
      tok(G1, 0, 0, BLU), tok(G1, 1, 1, BLU), tok(G1, 1, 2, BLU), tok(G1, 2, 3, BLU), tok(G1, 2, 4, BLU),
      T(100, 150, '3 × 5 = 15', 12, BLU), T(100, 165, '15 × 6 = 90', 12, BLU)
    ];
    var s3 = [
      tok(G2, 0, 0, ORG), tok(G2, 0, 1, ORG), tok(G2, 0, 2, ORG), tok(G2, 1, 3, ORG), tok(G2, 2, 4, ORG),
      T(285, 150, '3 × 10 × 2', 12, ORG), T(285, 165, '= 60', 12, ORG),
      T(440, 105, '90 + 60', 15, RED), T(440, 128, '= 150', 17, RED)
    ];
    A.add(2020, 23, {
      prompt: ['상 5개를 3명에게 모두 1개 이상 나누는 방법 수는?', 'Count ways to give 5 awards, each student at least one.', '5 个奖项分给 3 人,每人至少一个,有几种?'],
      base: base,
      steps: [
        { marks: s1, math: ['5 = 1+2+2 = 3+1+1'] },
        { marks: s2, math: ['3 × 5 = 15', ['4·3', '2'], '= 6', '15 × 6 = 90'] },
        { marks: s3, math: ['3 × 10 × 2 = 60', '90 + 60 = 150'] }
      ]
    });
  })();

  /* ---------- 24 : tiles and borders ---------- */
  (function () {
    var base = [['r', 40, 30, 80, 80, LINE, '#ffffff', 2]];
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) base.push(['r', 45 + 25 * i, 35 + 25 * j, 20, 20, LINE, '#9aa5c8', 1.5]);
    base.push(T(80, 22, 'n = 3', 12));
    base.push(T(55, 45, 's', 12, '#ffffff'));
    base.push(T(31, 57, 'd', 12));
    base.push(['p', 'M36 62 L42 66', LINE, 'none', 1.5]);
    var s1 = [];
    for (var k = 0; k < 4; k++) s1.push(['r', 40 + 25 * k, 30, 5, 80, ORG, 'none', 2]);
    s1.push(T(80, 121, '3 + 1 = 4', 11, ORG));
    s1.push(['r', 32, 138, 436, 18, LINE, '#fff3d6', 1.5]);
    for (var t = 0; t < 24; t++) s1.push(['r', 35.5 + 18 * t, 139.5, 14.5, 15, LINE, '#9aa5c8', 0.8]);
    s1.push(['p', 'M32 133 V130 H468 V133', RED, 'none', 2]);
    s1.push(T(250, 122, '24s + 25d', 13, RED));
    var s2 = [
      ['r', 200, 22, 80, 80, LINE, 'none', 2.5],
      ['r', 200, 38, 64, 64, LINE, '#9aa5c8', 2],
      T(240, 16, 'L', 12), T(184, 72, '0.8L', 11, BLU),
      T(232, 72, '64%', 12, '#ffffff'),
      T(375, 50, '(24s)² = 64% · L²', 13, BLU),
      T(375, 78, '24s = 0.8 L', 13, BLU)
    ];
    var s3 = [
      ['p', 'M200 22 H280 V102 H264 V38 H200 Z', ORG, '#ffd9a0', 2],
      T(298, 62, '25d', 12, ORG),
      T(385, 106, '25d = 24s ÷ 4 = 6s', 12, RED)
    ];
    A.add(2020, 24, {
      prompt: ['n=24일 때 d와 s의 비는?', 'For n = 24, find the ratio d : s.', '当 n=24 时,求 d 与 s 之比。'],
      base: base,
      steps: [
        { marks: s1, math: ['L = 24s + 25d'] },
        { marks: s2, math: [['24s', '24s+25d'], '= 0.8'] },
        { marks: s3, math: ['25d = 6s', ['d', 's'], '=', ['6', '25']] }
      ]
    });
  })();

  /* ---------- 25 : rectangles and squares ---------- */
  (function () {
    var base = [
      ['r', 40, 12, 260, 157, LINE, 'none', 2],
      ['p', 'M144 12 V116 H40', LINE, 'none', 2],
      ['p', 'M144 65 H300', LINE, 'none', 2],
      ['p', 'M195 65 V169', LINE, 'none', 2],
      ['p', 'M144 116 H195', LINE, 'none', 2],
      T(92, 50, 'S₁', 14), T(270, 38, 'R₂', 14), T(170, 78, 'S₂', 12),
      T(235, 88, 'S₃', 14), T(117, 145, 'R₁', 14),
      T(400, 14, ['너비 3322', 'width 3322', '宽 3322'], 11),
      T(400, 30, ['높이 2020', 'height 2020', '高 2020'], 11)
    ];
    var s1 = [
      ['p', 'M40 80 H144 M40 76 V84 M144 76 V84', BLU, 'none', 2], T(92, 74, 'a', 13, BLU),
      ['p', 'M144 102 H195 M144 98 V106 M195 98 V106', BLU, 'none', 2], T(170, 96, 'b', 12, BLU),
      ['p', 'M195 148 H300 M195 144 V152 M300 144 V152', BLU, 'none', 2], T(247, 142, 'c', 13, BLU),
      T(400, 50, 'a + b + c', 15, BLU), T(400, 72, '= 3322', 15, BLU)
    ];
    var s2 = [
      ['p', 'M160 12 V65 M156 12 H164 M156 65 H164', RED, 'none', 2], T(184, 40, 'a−b', 12, RED),
      ['p', 'M288 65 V169 M284 65 H292 M284 169 H292', RED, 'none', 2], T(274, 118, 'c', 13, RED),
      ['p', 'M310 12 V169 M306 12 H314 M306 169 H314', GRN, 'none', 2],
      T(400, 108, 'a − b + c', 15, GRN), T(400, 130, '= 2020', 15, GRN)
    ];
    var s3 = [
      ['r', 144, 65, 51, 51, ORG, 'none', 3.5],
      T(400, 108, '', 12), // placeholder-free spacer kept empty-safe below
      T(400, 150, '3322 − 2020 = 2b', 13, RED),
      T(400, 168, 'b = 651', 15, RED)
    ];
    s3.splice(1, 1);
    A.add(2020, 25, {
      prompt: ['S₂의 한 변의 길이는?', 'Find the side length of S₂.', '求 S₂ 的边长。'],
      base: base,
      steps: [
        { marks: s1, math: ['a + b + c = 3322'] },
        { marks: s2, math: ['a − b + c = 2020'] },
        { marks: s3, math: ['2b = 1302', 'b = 651'] }
      ]
    });
  })();
})();
