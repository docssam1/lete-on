// GFIELD · AMC 8 2025 · handwritten solutions
(function () {
  var add = function (no, o) { window.GFIELDAnnualInk.add(2025, no, o); };
  var INK = '#233a4d', GR = '#344b60';
  var C1 = '#c2410c', C2 = '#0f766e', C3 = '#7c3aed';

  /* ---------- 1 : star on 4x4 grid ---------- */
  (function () {
    var s = 38, ox = 174, oy = 14;
    var G = function (x, y) { return [ox + x * s, oy + y * s]; };
    var tri = [
      [[1,0],[1,1],[2,1]], [[3,0],[3,1],[2,1]],
      [[4,1],[3,1],[3,2]], [[4,3],[3,3],[3,2]],
      [[3,4],[3,3],[2,3]], [[1,4],[1,3],[2,3]],
      [[0,3],[1,3],[1,2]], [[0,1],[1,1],[1,2]]
    ];
    var path = function (t) {
      var a = G(t[0][0], t[0][1]), b = G(t[1][0], t[1][1]), c = G(t[2][0], t[2][1]);
      return 'M' + a + ' L' + b + ' L' + c + ' Z';
    };
    var base = [];
    var tf = '#d6d4f5';
    base.push(['r', ox + s, oy + s, 2 * s, 2 * s, 'none', tf, 1]);
    tri.forEach(function (t) { base.push(['p', path(t), 'none', tf, 1]); });
    for (var i = 0; i <= 4; i++) {
      base.push(['p', 'M' + G(i, 0) + ' L' + G(i, 4), GR, 'none', 1.5]);
      base.push(['p', 'M' + G(0, i) + ' L' + G(4, i), GR, 'none', 1.5]);
    }
    base.push(['p', 'M' + G(1,1) + ' L' + G(3,3) + ' M' + G(3,1) + ' L' + G(1,3) + ' M' + G(2,1) + ' L' + G(2,3) + ' M' + G(1,2) + ' L' + G(3,2), GR, 'none', 1]);
    base.push(['t', 90, 90, ['4×4 칸','4×4 grid','4×4 方格'], 14]);
    var m1 = [['r', ox + s, oy + s, 2 * s, 2 * s, C1, 'none', 3],
      ['c', G(2,2)[0], G(2,2)[1], 12, C1, '#ffffff', 2], ['t', G(2,2)[0], G(2,2)[1], '4', 17, C1]];
    var m2 = [];
    tri.forEach(function (t) {
      var cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
      var p = G(cx, cy);
      m2.push(['p', path(t), C2, 'none', 2.5]);
      m2.push(['t', p[0], p[1], '½', 12, C2]);
    });
    m2.push(['t', 420, 66, '8', 20, C2], ['p', 'M400 80 L440 80', C2, 'none', 2], ['t', 420, 98, '16', 20, C2]);
    var m3 = [['p', 'M' + G(2,0) + ' L' + G(2,4), C3, 'none', 3],
      ['t', 420, 140, '50%', 26, C3], ['c', 420, 140, 30, C3, 'none', 2],
      ['t', 80, 150, '4×4=16', 14, C3]];
    add(1, {
      prompt: ['별이 전체 격자에서 차지하는 비율은 몇 %일까요?', 'What share of the whole grid does the star cover?', '星形占整个方格的百分之几？'],
      base: base,
      steps: [
        { marks: m1, math: ['4', '+', '8', '×', ['1', '2']] },
        { marks: m2, math: ['4', '+', '4', '=', '8'] },
        { marks: m3, math: [['8', '16'], '×', '100', '=', '50%'] }
      ]
    });
  })();

  /* ---------- 2 : hieroglyph digits ---------- */
  (function () {
    var base = [];
    var tenK = function (x) { return 'M' + (x - 7) + ' 112 L' + (x - 5) + ' 66 Q' + (x - 2) + ' 58 ' + (x + 5) + ' 62 Q' + (x + 1) + ' 68 ' + (x + 5) + ' 74 L' + (x + 7) + ' 112 Z'; };
    var curl = function (x) { return 'M' + x + ' 112 Q' + (x - 12) + ' 92 ' + (x - 8) + ' 80 Q' + x + ' 68 ' + (x + 8) + ' 76 Q' + (x + 10) + ' 86 ' + (x + 2) + ' 84'; };
    var arc = function (x) { return 'M' + (x - 9) + ' 112 L' + (x - 9) + ' 92 Q' + x + ' 74 ' + (x + 9) + ' 92 L' + (x + 9) + ' 112'; };
    base.push(['p', tenK(90), GR, 'none', 2.5]);
    [150, 190, 230, 270].forEach(function (x) { base.push(['p', curl(x), GR, 'none', 2.5]); });
    [320, 350].forEach(function (x) { base.push(['p', arc(x), GR, 'none', 2.5]); });
    [390, 405, 420].forEach(function (x) { base.push(['p', 'M' + x + ' 82 L' + x + ' 112', GR, 'none', 2.5]); });
    base.push(['t', 90, 128, '10000', 13], ['t', 210, 128, '100', 13], ['t', 335, 128, '10', 13], ['t', 405, 128, '1', 13]);
    var br = function (a, b, c) { return ['p', 'M' + a + ' 70 L' + a + ' 64 L' + b + ' 64 L' + b + ' 70', c, 'none', 2]; };
    var m1 = [br(80, 100, C1), br(135, 285, C1), br(308, 362, C1), br(380, 430, C1),
      ['t', 90, 50, '×1', 15, C1], ['t', 210, 50, '×4', 15, C1], ['t', 335, 50, '×2', 15, C1], ['t', 405, 50, '×3', 15, C1]];
    var m2 = [['t', 90, 150, '10000', 15, C2], ['t', 150, 150, '+', 15, C2], ['t', 210, 150, '400', 15, C2],
      ['t', 272, 150, '+', 15, C2], ['t', 335, 150, '20', 15, C2], ['t', 372, 150, '+', 15, C2], ['t', 405, 150, '3', 15, C2],
      ['t', 250, 22, '10423', 24, C3], ['p', 'M200 33 L300 33', C3, 'none', 2]];
    add(2, {
      prompt: ['상형문자 기호들이 나타내는 수를 구하세요.', 'Find the number the glyph group stands for.', '求这组象形符号所表示的数。'],
      base: base,
      steps: [
        { marks: m1, math: ['10000×1','+','100×4','+','10×2','+','1×3'] },
        { marks: m2, math: ['10000','+','400','+','20','+','3','=','10423'] }
      ]
    });
  })();

  /* ---------- 3 : cards dealt ---------- */
  (function () {
    var base = [];
    for (var i = 0; i < 6; i++) {
      var x = 26 + i * 76;
      base.push(['r', x, 22, 68, 58, i < 4 ? GR : '#9aa9b8', 'none', 2]);
      if (i < 4) {
        base.push(['t', x + 34, 44, '15', 20], ['t', x + 34, 68, ['카드','cards','卡牌'], 11]);
      } else {
        base.push(['t', x + 34, 44, '+1', 18], ['t', x + 34, 68, '?', 16]);
      }
    }
    var m1 = [];
    for (var k = 0; k < 4; k++) {
      m1.push(['r', 26 + k * 112, 112, 112, 20, C1, k % 2 ? '#fde4d3' : '#fbd0b4', 2]);
      m1.push(['t', 26 + k * 112 + 56, 122, '15', 15, C1]);
    }
    m1.push(['t', 250, 100, '60', 17, C1]);
    var m2 = [];
    for (var j = 0; j <= 6; j++) {
      var xx = 26 + j * 448 / 6;
      m2.push(['p', 'M' + xx + ' 132 L' + xx + ' 146', C2, 'none', 2.5]);
      if (j < 6) m2.push(['t', xx + 448 / 12, 160, '10', 16, C2]);
    }
    m2.push(['p', 'M26 146 L474 146', C2, 'none', 2]);
    add(3, {
      prompt: ['친구 2명이 더 오면 한 사람이 받는 카드는 몇 장일까요?', 'With two more players, how many cards does each get?', '再加入两位朋友后，每人分到几张牌？'],
      base: base,
      steps: [
        { marks: m1, math: ['4','×','15','=','60'] },
        { marks: m2, math: [['60','6'],'=','10'] }
      ]
    });
  })();

  /* ---------- 4 : counting backward ---------- */
  (function () {
    var X = function (k) { return 30 + 48 * (k - 1); };
    var base = [['p', 'M14 70 L486 70', GR, 'none', 2]];
    for (var k = 1; k <= 10; k++) {
      base.push(['c', X(k), 70, 5, GR, k <= 3 ? GR : '#ffffff', 2]);
      base.push(['t', X(k), 90, String(k), 13]);
    }
    base.push(['t', X(1), 48, '100', 16], ['t', X(2), 48, '93', 16], ['t', X(3), 48, '86', 16]);
    var m1 = [];
    for (var g = 1; g <= 9; g++) {
      var a = X(g) + 4, b = X(g + 1) - 4, mid = (a + b) / 2;
      m1.push(['p', 'M' + a + ' 100 Q' + mid + ' 122 ' + b + ' 100', C1, 'none', 2]);
      m1.push(['t', mid, 130, '−7', 11, C1]);
    }
    var m2 = [['p', 'M' + X(1) + ' 144 L' + X(1) + ' 150 L' + X(10) + ' 150 L' + X(10) + ' 144', C2, 'none', 2],
      ['t', 246, 164, '9×7=63', 15, C2], ['c', X(10), 70, 11, C3, 'none', 3], ['t', X(10), 46, '37', 20, C3]];
    add(4, {
      prompt: ['7씩 거꾸로 셀 때 10번째 수는 무엇일까요?', 'Counting down by 7, what is the 10th number?', '每次倒数7，第10个数是多少？'],
      base: base,
      steps: [
        { marks: m1, math: ['10','−','1','=','9'] },
        { marks: m2, math: ['100','−','9','×','7','=','37'] }
      ]
    });
  })();

  /* ---------- 5 : grid route ---------- */
  (function () {
    var s = 26, ox = 40;
    var P = function (x, y) { return [ox + s * x, 168 - s * y]; };
    var base = [];
    for (var i = 0; i <= 8; i++) base.push(['p', 'M' + P(i, 0) + ' L' + P(i, 6), '#8ea0b2', 'none', 1.2]);
    for (var j = 0; j <= 6; j++) base.push(['p', 'M' + P(0, j) + ' L' + P(8, j), '#8ea0b2', 'none', 1.2]);
    var pts = { B: [0, 0], F: [6, 5], A: [7, 3], C: [2, 4] };
    Object.keys(pts).forEach(function (k) {
      var p = P(pts[k][0], pts[k][1]);
      base.push(['c', p[0], p[1], 9, GR, '#ffffff', 2], ['t', p[0], p[1], k, 11]);
    });
    base.push(['t', 330, 170, ['한 칸 = 1블록','one square = 1 block','一格 = 1 个街区'], 11]);
    var m1 = [];
    var names = ['B=(0,0)', 'F=(6,5)', 'A=(7,3)', 'C=(2,4)'], key = ['B', 'F', 'A', 'C'];
    names.forEach(function (n, q) {
      m1.push(['t', 340, 30 + 28 * q, n, 14, C1]);
      var p = P(pts[key[q]][0], pts[key[q]][1]);
      m1.push(['c', p[0], p[1], 12, C1, 'none', 2.5]);
    });
    var L = function (arr) { return 'M' + arr.map(function (a) { return P(a[0], a[1]); }).join(' L'); };
    var m2 = [
      ['p', L([[6,5],[7,5],[7,3]]), C2, 'none', 3],
      ['p', L([[7,3],[0,3],[0,0]]), C3, 'none', 3],
      ['p', L([[0,0],[2,0],[2,4]]), '#b45309', 'none', 3],
      ['p', L([[2,4],[6,4],[6,5]]), '#be123c', 'none', 3],
      ['t', 440, 30, 'FA 3', 14, C2], ['t', 440, 58, 'AB 10', 14, C3],
      ['t', 440, 86, 'BC 6', 14, '#b45309'], ['t', 440, 114, 'CF 5', 14, '#be123c']
    ];
    var m3 = [['p', 'M395 126 L478 126', C1, 'none', 2], ['t', 440, 146, '24', 26, C1],
      ['c', 440, 146, 26, C1, 'none', 2.5], ['t', 380, 146, '=', 18, C1]];
    add(5, {
      prompt: ['F→A→B→C→F 경로의 최단 거리는 몇 블록일까요?', 'What is the shortest F→A→B→C→F drive in blocks?', 'F→A→B→C→F 的最短路程是多少个街区？'],
      base: base,
      steps: [
        { marks: m1, math: ['B','=','(0,0)',',','F','=','(6,5)'] },
        { marks: m2, math: ['3','+','10','+','6','+','5'] },
        { marks: m3, math: ['3','+','10','+','6','+','5','=','24'] }
      ]
    });
  })();
})();

(function () {
  var INK = '#344b60', RED = '#d9534f', BLUE = '#2a7fba', GRN = '#2e8b57';
  function T(x, y, s, z, c) { return ['t', x, y, s, z || 17, c || '#233a4d']; }
  function L(x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c || INK, 'none', w || 2]; }
  function pt(cx, cy, r, n) {
    var a = n * Math.PI / 6;
    return [Math.round((cx + r * Math.sin(a)) * 10) / 10, Math.round((cy - r * Math.cos(a)) * 10) / 10];
  }

  // ---------- Problem 6 ----------
  (function () {
    var base = [], i, rem = [3, 0, 1, 2, 3];
    for (i = 0; i < 5; i++) {
      base.push(['r', 30 + 92 * i, 40, 70, 50, INK, '#fff', 2]);
      base.push(T(65 + 92 * i, 65, String(15 + i), 22));
    }
    var s2 = [];
    for (i = 0; i < 5; i++) s2.push(T(65 + 92 * i, 150, 'r=' + rem[i], 15, BLUE));
    s2.push(['r', 210, 36, 78, 58, RED, 'none', 3]);
    window.GFIELDAnnualInk.add(2025, 6, {
      prompt: ['15~19 중 하나를 지워 남은 네 수의 합이 4의 배수가 되게 하자.',
        'Erase one of the five numbers so the rest add to a multiple of 4.',
        '擦去五个数中的一个，使剩下四个数的和是4的倍数。'],
      base: base,
      steps: [
        { marks: [['p', 'M35 100V108H463V100', BLUE, 'none', 3], T(250, 126, '85', 20, BLUE)],
          math: ['15+16+17+18+19=85'] },
        { marks: s2, math: ['85 ≡ 1 (mod 4)'] },
        { marks: [L(214, 40, 284, 90, RED, 4), L(284, 40, 214, 90, RED, 4), T(250, 164, '85−17=68', 16, GRN)],
          math: ['85−17=68=4·17'] }
      ]
    });
  })();

  // ---------- Problem 7 ----------
  (function () {
    var base = [], xs = [40, 145, 250, 355], ys = [50, 70, 90, 110], cn = ['50', '27', '13', '5'], i;
    base.push(L(40, 135, 460, 135, INK, 2));
    for (i = 0; i < 5; i++) {
      base.push(L(40 + 105 * i, 130, 40 + 105 * i, 140, INK, 2));
      base.push(T(40 + 105 * i, 152, (80 + 5 * i) + '%', 13));
    }
    for (i = 0; i < 4; i++) {
      base.push(L(xs[i], ys[i], 460, ys[i], BLUE, 4));
      base.push(T(476, ys[i], cn[i], 15));
    }
    window.GFIELDAnnualInk.add(2025, 7, {
      prompt: ['80% 이상 90% 미만인 학생은 몇 명일까?',
        'How many students scored from 80% up to, but not including, 90%?',
        '得分在80%到90%（不含90%）之间的学生有多少人？'],
      base: base,
      steps: [
        { marks: [['c', 474, 50, 13, RED, 'none', 3], ['c', 474, 90, 13, RED, 'none', 3],
          ['p', 'M250 90V50', RED, 'none', 2]],
          math: ['{≥90} ⊂ {≥80}'] },
        { marks: [['r', 40, 128, 210, 14, GRN, '#bfe3c0', 2], L(40, 122, 250, 122, GRN, 3), T(145, 108, '37', 22, GRN)],
          math: ['50 − 13 = 37'] }
      ]
    });
  })();

  // ---------- Problem 8 ----------
  (function () {
    // Same net as the original: a row of four squares, one above its right end and one below the second square.
    var sq = [[40, 70], [76, 70], [112, 70], [148, 70], [148, 34], [76, 106]], base = [], i, s1 = [];
    for (i = 0; i < 6; i++) {
      base.push(['r', sq[i][0], sq[i][1], 36, 36, INK, '#fff', 2]);
      s1.push(T(sq[i][0] + 18, sq[i][1] + 18, '3', 16, BLUE));
    }
    base.push(T(340, 34, '18 cm²', 16));
    s1.push(['p', 'M194 34H200V142H194M200 88H208', BLUE, 'none', 3]);
    s1.push(['p', 'M40 62H184M40 57V67M184 57V67', RED, 'none', 2]);
    var cube = [
      ['r', 300, 90, 50, 50, GRN, 'none', 2], ['r', 320, 70, 50, 50, GRN, 'none', 2],
      L(300, 90, 320, 70, GRN, 2), L(350, 90, 370, 70, GRN, 2), L(300, 140, 320, 120, GRN, 2), L(350, 140, 370, 120, GRN, 2),
      T(285, 115, '√3', 14, RED), T(325, 156, '√3', 14, RED),
      L(76, 148, 112, 148, RED, 3), L(76, 144, 76, 152, RED, 2), L(112, 144, 112, 152, RED, 2),
      T(94, 163, '√3', 14, RED), T(422, 105, 'V=3√3', 16, GRN)
    ];
    window.GFIELDAnnualInk.add(2025, 8, {
      prompt: ['정육면체를 펼친 모양의 넓이가 18 cm²일 때 부피는?',
        'A cube unfolds into a flat net of area 18 cm². Find the cube volume.',
        '正方体展开成面积为18 cm²的平面图，求正方体的体积。'],
      base: base,
      steps: [
        { marks: s1, math: [['18', '6'], '= 3'] },
        { marks: cube, math: ['V = 3·√3 = 3√3'] }
      ]
    });
  })();

  // ---------- Problem 9 ----------
  (function () {
    var cx = 250, cy = 92, base = [['c', cx, cy, 74, INK, 'none', 2]], i, s1 = [], p, q, s3 = [];
    for (i = 1; i <= 12; i++) { p = pt(cx, cy, 60, i); base.push(T(p[0], p[1], String(i), 17)); }
    for (i = 1; i <= 6; i++) {
      p = pt(cx, cy, 44, i); q = pt(cx, cy, 44, i + 6);
      s1.push(L(p[0], p[1], q[0], q[1], BLUE, 2));
      s1.push(['c', p[0], p[1], 3, BLUE, BLUE, 1]);
      s1.push(['c', q[0], q[1], 3, BLUE, BLUE, 1]);
    }
    for (i = 0; i < 6; i++) s3.push(T(75, 28 + 24 * i, '(' + (i + 1) + ',' + (i + 7) + '): ' + (4 + i), 14, BLUE));
    s3.push(['p', 'M345 92H380M372 86L380 92L372 98', GRN, 'none', 3]);
    s3.push(T(420, 92, '6.5', 26, GRN));
    window.GFIELDAnnualInk.add(2025, 9, {
      prompt: ['시계에서 마주 보는 두 수의 평균 6개를 다시 평균하면?',
        'Average each pair of opposite clock numbers, then average those six results.',
        '把钟面上相对两数各取平均，再求这六个平均数的平均。'],
      base: base,
      steps: [
        { marks: s1, math: [['a + b', '2']] },
        { marks: [['c', cx, cy, 80, BLUE, 'none', 2], ['c', cx, cy, 17, BLUE, '#fff', 2], T(cx, cy, '÷12', 12, BLUE)],
          math: [['78', '12']] },
        { marks: s3, math: [['1 + 12', '2'], '= 6.5'] }
      ]
    });
  })();

  // ---------- Problem 10 ----------
  (function () {
    var base = [
      ['r', 190, 28, 120, 72, INK, 'none', 2],
      ['c', 250, 100, 4, RED, RED, 1], T(240, 113, 'O', 14, RED),
      T(250, 18, '5', 15), T(178, 64, '3', 15),
      T(180, 113, 'D', 14), T(320, 113, 'C', 14), T(180, 22, 'A', 14), T(320, 22, 'B', 14)
    ];
    window.GFIELDAnnualInk.add(2025, 10, {
      prompt: ['직사각형을 변 DC의 중점 둘레로 90° 돌릴 때 두 직사각형이 덮는 넓이는?',
        'A rectangle turns 90° about the midpoint of one side. Find the area the two copies cover.',
        '矩形绕一边中点旋转90°，求两个矩形合起来覆盖的面积。'],
      base: base,
      steps: [
        { marks: [L(150, 100, 360, 100, BLUE, 2), L(250, 30, 250, 165, BLUE, 2),
          L(190, 95, 190, 105, BLUE, 2), L(310, 95, 310, 105, BLUE, 2),
          T(188, 136, '−2.5', 13, BLUE), T(312, 136, '2.5', 13, BLUE)],
          math: ['x: −2.5 → 2.5 , y: 0 → 3'] },
        { marks: [['r', 250, 40, 72, 120, RED, 'none', 3], ['r', 250, 40, 60, 60, GRN, '#cfeccf', 2],
          ['p', 'M250 84A16 16 0 0 1 266 100M262 94L266 100L259 100', RED, 'none', 2],
          T(236, 70, '2.5', 13, GRN), T(280, 52, '2.5', 13, GRN)],
          math: ['2.5 × 2.5 = 6.25'] },
        { marks: [['p', 'M184 28H178V100H184M190 172H310M190 167V177M310 167V177', BLUE, 'none', 3],
          L(250, 100, 310, 40, GRN, 3), L(250, 70, 280, 40, GRN, 2), L(280, 100, 310, 70, GRN, 2),
          T(208, 50, '15', 18, INK), T(296, 140, '15', 18, RED), T(280, 78, '2.5²', 14, GRN), T(420, 100, '23.75', 22, GRN)],
          math: ['15+15−2.5²=23.75'] }
      ]
    });
  })();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var T = function (x, y, l, s, c) { return ['t', x, y, l, s || 17, c || '#233a4d']; };
  var P = function (d, s, f, w) { return ['p', d, s || '#344b60', f || 'none', w || 2]; };
  var R = function (x, y, w, h, s, f, lw) { return ['r', x, y, w, h, s || '#344b60', f || 'none', lw || 2]; };
  var C = function (x, y, r, s, f, lw) { return ['c', x, y, r, s || '#344b60', f || 'none', lw || 2]; };
  var E = function (x, y, rx, ry, s, f, lw) { return ['e', x, y, rx, ry, s || '#344b60', f || 'none', lw || 2]; };
  var RED = '#c0392b', GRN = '#2a9d8f', BLU = '#2a6f97';
  var GOLD = 'rgba(240,190,40,0.6)', SILV = 'rgba(150,165,175,0.5)';
  var i, j;

  /* ---------- 11 : tetromino tiling of 3x4 ---------- */
  (function () {
    var x0 = 170, y0 = 30, s = 40;
    var base = [];
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) base.push(R(x0 + s * i, y0 + s * j, s, s, '#344b60'));
    // legend: S tetromino (given tile)
    base.push(R(46, 60, 16, 16), R(62, 60, 16, 16), R(30, 76, 16, 16), R(46, 76, 16, 16));
    base.push(T(54, 108, 'S', 16));
    base.push(T(250, 20, '4', 15), T(150, 90, '3', 15));
    base.push(T(420, 90, 'S + ? + ?', 17));
    function poly(pts) {
      var d = '';
      for (var k = 0; k < pts.length; k++) d += (k ? 'L' : 'M') + (x0 + s * pts[k][0]) + ' ' + (y0 + s * pts[k][1]);
      return d + 'Z';
    }
    function fill(cells, f, st) {
      var o = [];
      for (var k = 0; k < cells.length; k++) o.push(R(x0 + s * cells[k][0], y0 + s * cells[k][1], s, s, st, f, 1));
      return o;
    }
    var L1 = [[0, 0], [0, 1], [0, 2], [1, 2]];
    var L2 = [[2, 0], [3, 0], [3, 1], [3, 2]];
    var S = [[1, 0], [1, 1], [2, 1], [2, 2]];
    var pL1 = [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [0, 3]];
    var pS = [[1, 0], [2, 0], [2, 1], [3, 1], [3, 3], [2, 3], [2, 2], [1, 2]];
    var pL2 = [[2, 0], [4, 0], [4, 3], [3, 3], [3, 1], [2, 1]];
    var st1 = fill(L1, 'rgba(70,130,200,0.35)', BLU).concat(fill(L2, 'rgba(230,140,50,0.35)', '#c9731c'));
    st1.push(P(poly(pL1), BLU, 'none', 3), P(poly(pL2), '#c9731c', 'none', 3), T(190, 90, 'L', 20, BLU), T(310, 90, 'R', 20, '#c9731c'));
    var st2 = fill(S, 'rgba(60,170,120,0.4)', GRN);
    st2.push(P(poly(pS), GRN, 'none', 3), T(230, 90, 'S', 20, GRN));
    var st3 = [P('M170 156 Q250 172 330 156', RED, 'none', 2), T(420, 125, 'L + L', 20, RED), P('M372 125 L350 125 M356 120 L350 125 L356 130', RED, 'none', 2)];
    A.add(2025, 11, {
      prompt: ['S 타일과 함께 3×4를 덮는 나머지 두 타일은?', 'Which two tiles join S to fill the 3×4 board?', 'S块再加哪两块能铺满3×4？'],
      base: base,
      steps: [
        { marks: st1, math: ['4+4+4=12'] },
        { marks: st2, math: ['12−4=8'] },
        { marks: st3, math: ['4+4 = L + L'] }
      ]
    });
  })();

  /* ---------- 12 : largest circle in the 24-cell region ---------- */
  (function () {
    var x0 = 40, y0 = 18, s = 24, cx = 112, cy = 90;
    var rows = [[2, 3], [1, 4], [0, 5], [0, 5], [1, 4], [2, 3]];
    var base = [];
    for (i = 0; i < 6; i++) for (j = rows[i][0]; j <= rows[i][1]; j++) base.push(R(x0 + s * j, y0 + s * i, s, s, '#344b60'));
    base.push(T(330, 40, 'r = ?', 16), T(330, 64, 'A = ?', 16));
    base.push(P('M250 130 L470 130', '#344b60', 'none', 2), T(476, 116, 'r', 14), P('M250 124 L250 136', '#344b60', 'none', 2), T(250, 146, '0', 13));
    var X = function (u) { return cx + s * u; }, Y = function (v) { return cy - s * v; };
    var rr = s * Math.sqrt(5);
    var pts = [[1, 2], [-1, 2], [1, -2], [-1, -2], [2, 1], [-2, 1], [2, -1], [-2, -1]];
    var st1 = [P('M30 90 L194 90', '#9aa7b3', 'none', 1), P('M112 14 L112 166', '#9aa7b3', 'none', 1), C(cx, cy, rr, BLU, 'none', 2), C(cx, cy, 2.5, '#233a4d', '#233a4d', 1)];
    for (i = 0; i < pts.length; i++) st1.push(C(X(pts[i][0]), Y(pts[i][1]), 3.5, RED, RED, 1));
    st1.push(P('M112 90 L136 42', RED, 'none', 2), T(142, 70, '√5', 13, RED), T(160, 32, '(1,2)', 12, RED));
    var nx = 250 + 60 * Math.sqrt(5);
    st1.push(C(nx, 130, 4.5, RED, RED, 1), T(nx, 114, '√5', 13, RED));
    var st2 = [R(88, 66, 48, 48, GRN, 'rgba(42,157,143,0.15)', 2), T(400, 90, '|a|,|b|<1', 14, GRN), P('M370 124 L370 136', '#344b60', 'none', 2), T(370, 148, '2', 13), P('M430 124 L430 136', '#344b60', 'none', 2), T(430, 148, '3', 13), P('M' + nx + ' 130 L430 130', RED, 'none', 4), T(407, 112, '×', 18, RED)];
    var px = X(0.4), py = Y(0.3);
    var st3 = [R(112, 66, 24, 24, GRN, 'rgba(42,157,143,0.3)', 2), C(px, py, 3.5, '#233a4d', '#233a4d', 1), P('M' + px + ' ' + py + ' L136 42', RED, 'none', 2), T(px + 18, py + 10, '(a,b)', 11), P('M250 130 L' + nx + ' 130', GRN, 'none', 4), T(317, 114, 'r≤√5', 13, GRN)];
    var st4 = [C(cx, cy, rr, BLU, 'rgba(70,140,210,0.25)', 3), T(420, 64, '5π', 22, RED)];
    A.add(2025, 12, {
      prompt: ['영역 안에 들어가는 가장 큰 원의 넓이는?', 'Find the area of the largest circle inside the region.', '求区域内最大圆的面积。'],
      base: base,
      steps: [
        { marks: st1, math: ['r²=1²+2²=5'] },
        { marks: st2, math: ['r>2 ⇒ |a|,|b|<1'] },
        { marks: st3, math: ['r²≤(1−a)²+(2−b)²≤5'] },
        { marks: st4, math: ['A=πr²=5π'] }
      ]
    });
  })();

  /* ---------- 13 : remainders mod 7 ---------- */
  (function () {
    var base = [];
    for (i = 0; i < 25; i++) {
      var r = Math.floor(i / 7), c = i % 7;
      base.push(R(14 + 34 * c, 18 + 28 * r, 34, 28, '#344b60'), T(31 + 34 * c, 32 + 28 * r, String(2 * (i + 1)), 13));
    }
    base.push(P('M296 150 L482 150', '#344b60', 'none', 2), P('M300 150 L300 70', '#344b60', 'none', 2));
    for (i = 0; i < 7; i++) base.push(T(316 + 24 * i, 162, String(i), 13));
    var cyc = [2, 4, 6, 1, 3, 5, 0];
    var st1 = [T(133, 169, ['나머지', 'remainder', '余数'], 12),
      R(14, 18, 238, 28, BLU, 'rgba(42,111,151,0.18)', 3),
      P('M14 15 L14 8 L252 8 L252 15', BLU, 'none', 3), P('M133 8 L133 3', BLU, 'none', 3)];
    for (i = 0; i < 7; i++) st1.push(P('M' + (31 + 34 * i) + ' 134 L' + (31 + 34 * i) + ' 143', BLU, 'none', 2.5), T(31 + 34 * i, 154, String(cyc[i]), 15, BLU));
    var st2 = [];
    for (i = 0; i < 4; i++) st2.push(R(14 + 34 * i, 102, 34, 28, '#e08a2c', 'rgba(240,160,60,0.35)', 2), C(31 + 34 * i, 154, 10, RED, 'none', 2));
    st2.push(P('M252 20 Q260 20 260 28 L260 92 Q260 100 252 100', RED, 'none', 2), T(278, 60, '×3', 15, RED), T(190, 116, '+4', 15, RED));
    var h = [3, 4, 4, 3, 4, 3, 4];
    var st3 = [];
    for (i = 0; i < 7; i++) st3.push(R(306 + 24 * i, 150 - 18 * h[i], 20, 18 * h[i], BLU, 'rgba(42,111,151,0.35)', 2), T(316 + 24 * i, 150 - 18 * h[i] - 9, String(h[i]), 13, '#233a4d'));
    A.add(2025, 13, {
      prompt: ['2,4,…,50을 7로 나눈 나머지는 각각 몇 번 나올까?', 'How often does each remainder of 2,4,…,50 divided by 7 occur?', '2,4,…,50除以7，每个余数各出现几次？'],
      base: base,
      steps: [
        { marks: st1, math: ['2,4,6,1,3,5,0'] },
        { marks: st2, math: ['25=7×3+4'] },
        { marks: st3, math: ['3,4,4,3,4,3,4'] }
      ]
    });
  })();

  /* ---------- 14 : mean and median ---------- */
  (function () {
    var X = function (v) { return 30 + 12.5 * v; };
    var base = [P('M30 100 L480 100', '#344b60', 'none', 2)];
    var vals = [2, 6, 7, 28];
    for (i = 0; i < 4; i++) base.push(C(X(vals[i]), 100, 5, '#233a4d', '#233a4d', 1));
    base.push(C(X(7), 88, 5, '#233a4d', '#233a4d', 1));
    base.push(T(X(2), 118, '2', 13), T(X(6) - 7, 118, '6', 13), T(X(7) + 7, 118, '7', 13), T(X(28), 118, '28', 13), T(455, 60, 'N=?', 17));
    var tk = function (v, col) { return P('M' + X(v) + ' 92 L' + X(v) + ' 108', col, 'none', 2); };
    var st1 = [R(30, 66, X(7) - 30, 44, '#e9a23b', 'rgba(233,162,59,0.18)', 1), T(110, 28, 'Σ=50', 14),
      tk(6.5, '#7b4fa0'), tk(9.5, RED), tk(13, '#7b4fa0'),
      T(X(6.5), 135, '6.5', 12, '#7b4fa0'), T(X(9.5), 135, '9.5', 12, RED), T(X(13), 135, '13', 12, '#7b4fa0'),
      P('M' + X(6.5) + ' 142 Q' + X(9.75) + ' 178 ' + X(13) + ' 142', '#7b4fa0', 'none', 2), T(X(9.75), 150, '×2', 12, '#7b4fa0'), T(222, 135, '×', 16, RED)];
    var st2 = [E(X(7), 94, 11, 17, RED, 'none', 2),
      P('M' + X(7) + ' 76 Q' + X(10.5) + ' 26 ' + X(14) + ' 76', GRN, 'none', 2), T(X(10.5), 40, '×2', 13, GRN),
      P('M' + X(14) + ' 104 L' + (X(14) - 8) + ' 118 L' + (X(14) + 8) + ' 118 Z', GRN, 'rgba(42,157,143,0.4)', 2), T(X(14) + 24, 112, '14', 14, GRN)];
    var st3 = [C(X(34), 100, 6, RED, '#e74c3c', 2), T(X(34), 122, '34', 15, RED),
      P('M' + X(34) + ' 80 L' + X(34) + ' 92 M' + X(34) + ' 92 L' + (X(34) - 5) + ' 85 M' + X(34) + ' 92 L' + (X(34) + 5) + ' 85', RED, 'none', 2), T(330, 56, '6×14−50=34', 15, RED)];
    A.add(2025, 14, {
      prompt: ['N을 넣어 평균이 중앙값의 2배일 때 N은?', 'After adding N, the mean is double the median. Find N.', '加入N后平均数是中位数的2倍，求N。'],
      base: base,
      steps: [
        { marks: st1, math: ['2×6.5=13 > 9.5'] },
        { marks: st2, math: ['2×7=14'] },
        { marks: st3, math: [['50+N', '6'], ' = 14 → N=34'] }
      ]
    });
  })();

  /* ---------- 15 : folded 6x6 grid ---------- */
  (function () {
    var s = 22, y0 = 36;
    function cell(x0, c, r, f) { return R(x0 + s * c, y0 + s * r, s, s, '#344b60', f, 1); }
    var base = [];
    for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) base.push(cell(20, j, i, 'none'));
    base.push(P('M86 30 L86 168', RED, 'none', 2));
    base.push(T(410, 20, '6×6', 14), R(350, 40, 16, 16, '#7a8791', '#c8d0d8', 1), T(392, 48, '13', 16),
      R(350, 64, 16, 16, '#b8860b', GOLD, 1), T(392, 72, '?', 16));
    var st1 = [P('M119 30 Q86 8 53 30', RED, 'none', 2), P('M53 30 L55 21 M53 30 L62 27', RED, 'none', 2)];
    for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) st1.push(C(20 + s * j + s / 2, y0 + s * i + s / 2, 3.5, '#344b60', '#344b60', 1));
    st1.push(T(410, 92, '23 > 18', 16));
    var st2 = [];
    for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) st2.push(cell(20, j, i, GOLD));
    for (i = 0; i < 6; i++) for (j = 3; j < 6; j++) {
      var g = (i === 0) || (i === 1 && j >= 4);
      st2.push(cell(20, j, i, g ? GOLD : SILV));
    }
    st2.push(R(20, 36, 132, 22, RED, 'none', 3), R(20, 58, 44, 22, RED, 'none', 3), R(108, 58, 44, 22, RED, 'none', 3), T(410, 114, 'm=5', 16, RED));
    var bx = 190, st3 = [];
    for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) {
      var gold = i < 3 || (i === 3 && j !== 3);
      st3.push(cell(bx, j, i, gold ? GOLD : SILV));
    }
    st3.push(P('M256 30 L256 168', RED, 'none', 2), R(190, 36, 132, 66, RED, 'none', 3), R(190, 102, 44, 22, RED, 'none', 3), R(278, 102, 44, 22, RED, 'none', 3),
      C(bx + 2 * s + s / 2, y0 + 3 * s + s / 2, 8, '#233a4d', 'none', 2), T(410, 136, 'M=11', 16, RED));
    var st4 = [T(171, 100, '+', 24, RED), T(410, 158, '5+11=16', 18, RED), P('M360 166 L460 166', RED, 'none', 2)];
    A.add(2025, 15, {
      prompt: ['접었을 때 금-금 쌍의 최솟값과 최댓값의 합은?', 'Add the least and greatest numbers of gold-gold pairs.', '求金对金配对数的最小值与最大值之和。'],
      base: base,
      steps: [
        { marks: st1, math: ['36−13=23 > 18'] },
        { marks: st2, math: ['23−18=5'] },
        { marks: st3, math: ['2×11+1=23'] },
        { marks: st4, math: ['5+11=16'] }
      ]
    });
  })();
})();

(function () {
  var Y = 2025;
  function T(x, y, s, z, c) { return ['t', x, y, s, z || 15, c || '#233a4d']; }
  function frac(cx, cy, n, d, z, c) {
    z = z || 13;
    var w = Math.max(String(n).length, String(d).length) * z * 0.6 + 6;
    return [T(cx, cy - z * 0.55, n, z, c), ['p', 'M' + (cx - w / 2) + ' ' + cy + ' L' + (cx + w / 2) + ' ' + cy, c || '#233a4d', 'none', 1.5], T(cx, cy + z * 0.65, d, z, c)];
  }
  function head(ex, ey, ux, uy, col) {
    var bx = ex - ux * 9, by = ey - uy * 9, px = -uy * 5, py = ux * 5;
    return ['p', 'M' + (bx + px) + ' ' + (by + py) + ' L' + ex + ' ' + ey + ' L' + (bx - px) + ' ' + (by - py), col, 'none', 2];
  }
  function arrow(x1, y1, x2, y2, col) {
    var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
    return [['p', 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, col, 'none', 2], head(x2, y2, ux, uy, col)];
  }
  function flat(a) { var o = []; a.forEach(function (s) { if (typeof s[0] === 'string') o.push(s); else s.forEach(function (q) { o.push(q); }); }); return o; }
  var add = function (n, o) { window.GFIELDAnnualInk.add(Y, n, o); };

  /* ---------- 16 ---------- */
  (function () {
    var base = [], s1 = [], s2 = [], s3 = [], i, x;
    for (i = 0; i < 10; i++) {
      x = 30 + i * 44;
      base.push(['r', x, 34, 44, 32, '#344b60', '#eef5fb', 2]);
      base.push(['r', x, 104, 44, 32, '#344b60', '#fdf3e6', 2]);
      base.push(T(x + 22, 50, String(i + 1), 16));
      base.push(T(x + 22, 120, String(i + 11), 16));
      s1.push(['p', 'M' + (x + 22) + ' 66 L' + (x + 22) + ' 104', '#d9822b', 'none', 2]);
      s1.push(T(x + 37, 85, '10', 11, '#d9822b'));
      s2.push(['c', x + 22, 85, 7, '#2a9d4a', '#d7f3dc', 2]);
      s2.push(T(x + 22, 85, '1', 11, '#1c7a35'));
    }
    s3.push(['p', 'M30 28 L30 22 L470 22 L470 28', '#7a3fb0', 'none', 2]);
    s3.push(T(250, 15, '1+2+…+10=55', 13, '#7a3fb0'));
    s3.push(['p', 'M30 142 L30 148 L470 148 L470 142', '#d9822b', 'none', 2]);
    s3.push(T(250, 161, '+10 ×5', 14, '#d9822b'));
    add(16, {
      prompt: ['1~10에서 5개, 11~20에서 5개를 골라 차가 10인 쌍이 없을 때 열 수의 합은?', 'Pick 5 numbers from 1–10 and 5 from 11–20, none exactly 10 apart. Find the sum of all ten.', '从1–10选5个、11–20选5个，任意两数之差都不是10，求这十个数的和。'],
      base: base,
      steps: [
        { marks: s1, math: ['(1,11),…,(10,20):  k≤1'] },
        { marks: s2, math: ['10×1=10'] },
        { marks: s3, math: ['55','+','5','×','10','=','105'] }
      ]
    });
  })();

  /* ---------- 17 ---------- */
  (function () {
    var A = [145, 38], B = [30, 136], C = [260, 136], base = [];
    function node(p, nm, pop) {
      base.push(['c', p[0], p[1], 26, '#344b60', '#f4f7fa', 2]);
      base.push(T(p[0], p[1] - 6, nm, 16));
      base.push(T(p[0], p[1] + 10, String(pop), 12));
    }
    // lab: a vulgar-fraction character (rendered by ink-annual.js as a real stacked fraction); at: absolute label centre
    function arr(a, b, off, col, lab, at) {
      var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l, px = -uy * off, py = ux * off;
      var r = [];
      var x1 = a[0] + ux * 28 + px, y1 = a[1] + uy * 28 + py, x2 = b[0] - ux * 28 + px, y2 = b[1] - uy * 28 + py;
      r = arrow(x1, y1, x2, y2, col);
      if (lab) r.push(T(at[0], at[1], lab, 15, col));
      return r;
    }
    node(A, 'A', 100); node(B, 'B', 120); node(C, 'C', 160);
    var k = '#344b60';
    // The original figure also has the B↔C pair (B→C = 1/6 below, C→B = 1/10 above); they do not change the count in A.
    // All six labels are real stacked fractions placed symmetrically. ⅓ (120.5,96.5) and ⅕ (169.5,96.5) sit up-left / up-right against their own diagonal
    // arrow (about 4.6 units off its line/arrowhead, moved from 119,104 and 171,104) so they no longer read as one row with ⅒ (145,104, centred above the horizontal C→B arrow).
    base = base.concat(arr(A, B, 7, k, '¼', [66, 62]), arr(B, A, 7, k, '⅓', [120.5, 96.5]), arr(A, C, 7, k, '⅕', [169.5, 96.5]), arr(C, A, 7, k, '⅛', [224, 62]), arr(B, C, 7, k, '⅙', [145, 168]), arr(C, B, 7, k, '⅒', [145, 104]));
    var s1 = [].concat(arr(A, B, 7, '#d9382b'), arr(A, C, 7, '#d9382b'));
    s1.push(['r', 350, 30, 40, 30, '#344b60', '#fbd9d4', 2], ['r', 350, 60, 40, 24, '#344b60', '#fbd9d4', 2], ['r', 350, 84, 40, 66, '#344b60', '#d7f3dc', 2]);
    s1.push(T(370, 45, '25', 13), T(370, 72, '20', 13), T(370, 117, '55', 15));
    s1.push(T(414, 45, '→B', 12, '#d9382b'), T(414, 72, '→C', 12, '#d9382b'), T(414, 117, 'A', 12, '#1c7a35'));
    var s2 = [].concat(arr(B, A, 7, '#2a9d4a'), arr(C, A, 7, '#2a9d4a'));
    s2.push(['r', 440, 102, 36, 48, '#344b60', '#d7ecf8', 2], ['r', 440, 78, 36, 24, '#344b60', '#d7ecf8', 2]);
    s2.push(T(458, 126, 'B:40', 12), T(458, 90, 'C:20', 12), T(458, 68, '→A', 12, '#2a9d4a'));
    var s3 = [['c', A[0], A[1], 29, '#7a3fb0', 'none', 3],
      ['p', 'M350 156 L350 160 L476 160 L476 156', '#7a3fb0', 'none', 2], T(413, 168, '115', 14, '#7a3fb0')];
    add(17, {
      prompt: ['도시 A에서 일하는 사람은 모두 몇 명인가? 화살표 분수는 거주자 중 이동 비율', 'Arrows show the fraction of residents who commute to another city. How many people work in A?', '箭头上的分数表示居民前往另一城市工作的比例，在A城工作的共有多少人？'],
      base: base,
      steps: [
        { marks: s1, math: ['100×(1−', ['1','4'], '−', ['1','5'], ')=55'] },
        { marks: s2, math: ['120×', ['1','3'], '=40,  160×', ['1','8'], '=20'] },
        { marks: s3, math: ['55','+','40','+','20','=','115'] }
      ]
    });
  })();

  /* ---------- 18 ---------- */
  (function () {
    function P(cx, cy, r, d) { var t = d * Math.PI / 180; return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; }
    function seg(cx, cy, r, k) {
      var a = P(cx, cy, r, 45 + 90 * k), b = P(cx, cy, r, 135 + 90 * k);
      return 'M' + a[0] + ' ' + a[1] + ' A' + r + ' ' + r + ' 0 0 0 ' + b[0] + ' ' + b[1] + ' Z';
    }
    function sq(cx, cy, r) {
      var q = [45, 135, 225, 315].map(function (d) { return P(cx, cy, r, d); });
      return 'M' + q.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L') + ' Z';
    }
    var L = [70, 95, 40], R = [300, 95, 72], base = [], k;
    base.push(['c', L[0], L[1], L[2], '#344b60', 'none', 2], ['c', R[0], R[1], R[2], '#344b60', 'none', 2]);
    for (k = 0; k < 4; k++) base.push(['p', seg(L[0], L[1], L[2], k), '#344b60', '#9fd0e8', 1.5]);
    base.push(['p', seg(R[0], R[1], R[2], 0), '#344b60', '#9fd0e8', 1.5]);
    base.push(['p', sq(L[0], L[1], L[2]), '#344b60', 'none', 2], ['p', sq(R[0], R[1], R[2]), '#344b60', 'none', 2]);
    base.push(['p', 'M70 95 L110 95', '#c0392b', 'none', 2], T(90, 86, '1', 13, '#c0392b'));
    base.push(['p', 'M300 95 L372 95', '#c0392b', 'none', 2], T(336, 86, 'R', 14, '#c0392b'));
    var s1 = [T(70, 152, '(π−2)·1²', 13), T(430, 50, '(π−2)R²', 14),
      ['p', 'M125 112 L215 112', '#7a3fb0', 'none', 2], head(215, 112, 1, 0, '#7a3fb0'), T(170, 100, '×R²', 14, '#7a3fb0')];
    var s2 = [['p', seg(R[0], R[1], R[2], 0), '#d9382b', 'none', 3], T(300, 36, '¼', 13, '#d9382b'),
      T(430, 78, '¼(π−2)R²', 14, '#d9382b'), T(430, 100, '=(π−2)·1', 14),
      ['c', L[0], L[1], 46, '#d9382b', 'none', 2]];
    var s3 = [['p', 'M336 101 L336 115', '#2a9d4a', 'none', 2], ['p', 'M300 108 L372 108', '#2a9d4a', 'none', 2],
      T(318, 120, '1', 13, '#2a9d4a'), T(354, 120, '1', 13, '#2a9d4a'), T(430, 128, 'R=2', 16, '#2a9d4a')];
    add(18, {
      prompt: ['왼쪽 원의 색칠 넓이와 오른쪽 원의 ¼ 색칠 넓이가 같을 때 오른쪽 반지름 R은?', 'Left: whole gap shaded, radius 1. Right: a quarter of the gap shaded. Equal areas give R.', '左圆阴影为整个空隙（半径1），右圆只涂空隙的四分之一，两块面积相等，求R。'],
      base: base,
      steps: [
        { marks: s1, math: ['S=(π−2)r²'] },
        { marks: s2, math: [['R²','4'], '=', '1'] },
        { marks: s3, math: ['R²=4,  R=2'] }
      ]
    });
  })();

  /* ---------- 19 ---------- */
  (function () {
    function xp(m) { return 40 + 28 * m; }
    var base = [], i, cols = ['#6aa5d8', '#e8a04a', '#7fbf7f'], sp = ['25 mph', '40 mph', '20 mph'];
    for (i = 0; i < 3; i++) {
      base.push(['p', 'M' + xp(5 * i) + ' 90 L' + xp(5 * i + 5) + ' 90', cols[i], 'none', 6]);
      base.push(T(xp(5 * i + 2.5), 80, sp[i], 12));
    }
    for (i = 0; i <= 3; i++) {
      base.push(['p', 'M' + xp(5 * i) + ' 84 L' + xp(5 * i) + ' 96', '#344b60', 'none', 2]);
      base.push(T(xp(5 * i), 105, String(5 * i), 12));
    }
    base.push(T(22, 90, 'A', 16), T(478, 90, 'B', 16));
    var xm = xp(8.5);
    var s1 = [['p', 'M' + xp(5) + ' 32 L' + xp(5) + ' 26 L' + xp(10) + ' 26 L' + xp(10) + ' 32', '#7a3fb0', 'none', 2], T(250, 17, '5≤x≤10', 13, '#7a3fb0')];
    var s2 = [['p', 'M' + xm + ' 44 L' + xm + ' 130', '#d9382b', 'none', 1.5], T(xm, 38, 'x', 15, '#d9382b')];
    s2 = s2.concat(arrow(xp(0), 66, xp(5), 66, '#2d6ca8'), arrow(xp(5), 66, xm, 66, '#c47a1f'),
      arrow(xp(15), 118, xp(10), 118, '#2f8f3f'), arrow(xp(10), 118, xm, 118, '#c47a1f'));
    s2 = s2.concat(frac(xp(2.5), 48, '1', '5'), frac(xp(6.75), 48, 'x−5', '40'), frac(xp(12.5), 136, '1', '4'), frac(305, 136, '10−x', '40'));
    var s3 = [['c', xm, 90, 6, '#d9382b', '#d9382b', 2], T(120, 160, 'tA = tB', 14, '#7a3fb0'), T(xm, 160, '2x=17', 15, '#d9382b')];
    var s4 = [['r', xp(5), 84, 140, 12, '#2a9d4a', 'none', 2], ['p', 'M385 155 L391 163 L403 148', '#2a9d4a', 'none', 3], T(440, 160, '5≤8.5≤10', 13, '#2a9d4a')];
    add(19, {
      prompt: ['A에서 B로 가는 15마일 길의 구간별 제한속도가 다를 때, 두 차가 만나는 곳은 A에서 몇 마일?', 'Two cars leave A and B together on a 15-mile road with changing speed limits. How far from A do they meet?', 'A、B相距15英里，路段限速分段不同，两车同时相向出发，相遇处距A多少英里？'],
      base: base,
      steps: [
        { marks: s1, math: ['5≤x≤10'] },
        { marks: s2, math: [['1','5'], '+', ['x−5','40'], '=', ['1','4'], '+', ['10−x','40']] },
        { marks: s3, math: ['8+x−5=10+10−x', ' ⇒ 2x=17'] },
        { marks: s4, math: ['x=8.5∈[5,10]'] }
      ]
    });
  })();

  /* ---------- 20 ---------- */
  (function () {
    var base = [['r', 30, 42, 440, 34, '#344b60', '#fffaf0', 2], T(17, 59, '1', 15)];
    var s1 = [['r', 30, 42, 220, 34, '#344b60', '#f5c27a', 2], ['r', 250, 42, 110, 34, '#344b60', '#a8d0ec', 2],
      ['r', 360, 42, 55, 34, '#344b60', '#b9e2b0', 2], ['r', 415, 42, 55, 34, '#344b60', '#e3e3e3', 2],
      T(140, 59, 'S', 16), T(305, 59, 'D', 16), T(387, 59, 'R', 16),
      T(140, 32, '½', 15), T(305, 32, '¼', 15), T(387, 32, '⅛', 15), T(442, 32, '⅛', 15, '#d9382b')];
    var s2 = [['p', 'M415 76 L294 108', '#d9382b', 'none', 1.5], ['p', 'M470 76 L470 108', '#d9382b', 'none', 1.5],
      ['r', 294, 108, 88, 26, '#344b60', '#f5c27a', 2], ['r', 382, 108, 44, 26, '#344b60', '#a8d0ec', 2],
      ['r', 426, 108, 22, 26, '#344b60', '#b9e2b0', 2], ['r', 448, 108, 22, 26, '#344b60', '#e3e3e3', 2]]
      .concat(frac(338, 121, 'S', '8', 11));
    var xs = 30 + 440 * 4 / 7;
    var s3 = [['p', 'M30 158 L470 158', '#344b60', 'none', 2], ['p', 'M30 152 L30 164 M470 152 L470 164', '#344b60', 'none', 2],
      T(30, 168, '0', 11), T(470, 168, '1', 11),
      ['p', 'M30 158 L' + xs + ' 158', '#e08a1e', 'none', 5], ['c', xs, 158, 5, '#7a3fb0', '#7a3fb0', 2]]
      .concat(frac(xs, 142, '4', '7', 13, '#7a3fb0'));
    add(20, {
      prompt: ['세 사람이 차례로 남은 치즈의 절반씩 먹을 때, 첫 번째 사람이 먹는 전체 비율은?', 'Three people in turn each eat half of what remains. What fraction of the cheese does the first person eat in all?', '三人轮流各吃剩余奶酪的一半，第一个人一共吃掉整块的几分之几？'],
      base: base,
      steps: [
        { marks: s1, math: [['1','2'], '+', ['1','4'], '+', ['1','8'], '+', ['1','8'], '=1'] },
        { marks: s2, math: ['S=', ['1','2'], '+', ['S','8']] },
        { marks: s3, math: ['8S=4+S,  S=', ['4','7']] }
      ]
    });
  })();
})();

(function(){
var API=window.GFIELDAnnualInk;
var R='#c0392b',G='#2e8b57',B='#2c6fbb',O='#d9822b',K='#344b60',D='#233a4d';
function T(x,y,l,s,c){return ['t',x,y,l,s||15,c||D];}
function dash(x1,y1,x2,y2,col,w){
  var dx=x2-x1,dy=y2-y1,L=Math.sqrt(dx*dx+dy*dy),n=Math.max(2,Math.floor(L/7)),d='',i;
  for(i=0;i<n;i+=2){
    d+='M'+(x1+dx*i/n).toFixed(1)+' '+(y1+dy*i/n).toFixed(1)+' L'+(x1+dx*(i+1)/n).toFixed(1)+' '+(y1+dy*(i+1)/n).toFixed(1)+' ';
  }
  return ['p',d,col,'none',w||2.5];
}

/* ---------- 21 ---------- */
(function(){
  var N={A:[201,20],G:[378,26],B:[239,74],F:[447,70],C:[100,119],D:[298,124],E:[398,158]};
  var base=[
    ['p','M201 20 Q290 12 378 26',K,'none',2],
    ['p','M201 20 L447 70',K,'none',2],
    ['p','M201 20 L239 74',K,'none',2],
    ['p','M201 20 Q95 30 100 119',K,'none',2],
    ['p','M239 74 L447 70',K,'none',2],
    ['p','M239 74 L100 119',K,'none',2],
    ['p','M100 119 C170 135 220 90 290 98 S 400 78 447 70',K,'none',2],
    ['p','M100 119 L298 124',K,'none',2],
    ['p','M100 119 Q200 175 398 158',K,'none',2],
    ['p','M298 124 L398 158',K,'none',2],
    ['p','M378 26 Q450 30 447 70',K,'none',2],
    ['p','M447 70 Q460 120 398 158',K,'none',2]
  ];
  var k;
  for(k in N){base.push(['c',N[k][0],N[k][1],11,K,'#ffffff',2]);base.push(T(N[k][0],N[k][1]+1,k,13));}
  API.add(2025,21,{
    prompt:[
      '연결되지 않은 칸의 학년 차이를 이용해 C, E, F의 학년 합을 구하시오.',
      'Use the missing walkways to place grades 1–7, then add the grades at C, E and F.',
      '利用没有通道的两点，排出1至7年级，再求C、E、F的年级之和。'],
    base:base,
    steps:[
      {marks:[['c',100,119,16,R,'none',3],['c',447,70,16,R,'none',3],
        dash(100,119,378,26,R,2.5),dash(447,70,298,124,R,2.5),
        T(76,119,'1',17,R),T(470,70,'7',17,R)],
       math:['CG ∉ E, FD ∉ E']},
      {marks:[dash(239,74,398,158,O,2.5),dash(398,158,201,20,O,2.5),
        ['c',318,116,4,O,O,1],['c',300,89,4,O,O,1]],
       math:['B−E−A: 3,4,5']},
      {marks:[T(396,14,'2',16,B),T(254,62,'3',16,B),T(414,166,'4',16,B),T(185,34,'5',16,B),T(298,142,'6',16,B),
        ['p','M100 186 L100 192 L447 192 L447 186',B,'none',2],dash(201,20,298,124,B,2),
        ['c',201,20,16,B,'none',2.5],['c',298,124,16,B,'none',2.5]],
       math:['C,G,B,E,A,D,F','=1,2,3,4,5,6,7']},
      {marks:[['c',398,158,16,O,'none',3],T(62,30,'1+4+7=12',15,G),['p','M24 40 L100 40',G,'none',2]],
       math:['1+4+7=12']}
    ]});
})();

/* ---------- 22 ---------- */
(function(){
  function cx(i){return 12+12.5*i;}
  var base=[],i,k;
  for(i=0;i<35;i++)base.push(['r',cx(i),30,12.5,22,K,'none',1.5]);
  base.push(T(231,16,'35',14));
  var m1=[],m2=[],m3=[];
  var coats=[5,11,17,23,29];
  for(i=0;i<5;i++)m1.push(['r',cx(coats[i]),30,12.5,22,R,'#f2b8b0',1.8]);
  for(k=0;k<6;k++){
    var x1=cx(6*k)+1,x2=cx(6*k+5)-1;
    m1.push(['p','M'+x1+' 60 L'+x1+' 65 L'+x2+' 65 L'+x2+' 60',B,'none',2]);
    m1.push(T((x1+x2)/2,76,'5',12,B));
    if(k<5)m1.push(['p','M'+(x2+1)+' 52 L'+(x2+1)+' 58',R,'none',2.5]);
    m2.push(['r',cx(6*k)-0.5,26,75.5,30,G,'none',2]);
  }
  m1.push(T(231,90,'c=5: c+1=6',15,R));
  m1.push(['e',231,90,52,13,R,'none',2.2]);
  m2.push(['r',cx(35),30,12.5,22,O,'#fff3d6',1.8]);
  m2.push(T(cx(35)+6,20,'+1',11,O));
  m2.push(T(231,108,'6×6=36',16,G));
  var ds=[1,2,3,4,6,9,12,18,36],ok={2:1,3:1,4:1,6:1,9:1,12:1,18:1};
  m3.push(['p','M30 140 L470 140',K,'none',2]);
  var m4=[];
  m3.push(T(18,124,'c+1',10));m4.push(T(18,158,'c',11));
  m4.push(['p','M30 140 L470 140',K,'none',2]);
  for(i=0;i<ds.length;i++){
    var d=ds[i],x=30+12*d;
    m3.push(['p','M'+x+' 134 L'+x+' 146',K,'none',2]);
    if(d===36)m3.push(['p','M'+(x-8)+' 118 L'+(x+8)+' 118',O,'none',2]);
    m3.push(T(x,124,''+d,10));
    if(ok[d]){m3.push(['c',x,140,5,G,'none',2]);m4.push(['c',x,140,5,G,'none',2]);m4.push(['p','M'+(x-4)+' 148 L'+(x+4)+' 148 M'+(x-3)+' 146 L'+(x-4)+' 148 L'+(x-3)+' 150',B,'none',1.5]);m4.push(T(x,158,''+(d-1),11,G));}
    else m3.push(['p','M'+(x-5)+' 135 L'+(x+5)+' 145 M'+(x-5)+' 145 L'+(x+5)+' 135',R,'none',2.5]);
  }
  m4.push(T(400,176,'7',28,G));
  m4.push(['c',400,172,20,G,'none',2.5]);
  API.add(2025,22,{
    prompt:[
      '갈고리 35개에 코트를 걸 때, 양끝과 코트 사이의 빈 갈고리 수가 모두 같게 되는 코트 수는 몇 가지인지 구하시오.',
      'There are 35 hooks. Count the possible numbers of coats if every gap, including both ends, has the same number of empty hooks.',
      '共有35个衣钩，若两端及外套之间每个空隙的空钩数都相同，求外套件数有多少种可能。'],
    base:base,
    steps:[{marks:m1,math:['c ⇒ c+1; ','e, e, …, e (c+1); ','c+1 = 6 (c=5)']},
           {marks:m2,math:['c+e(c+1)=35 → ','(c+1)(e+1)=36']},
           {marks:m3,math:['c+1 ∈ {2,3,4,6,9,12,18}']},
           {marks:m4,math:['c=1,2,3,5,8,11,17 → ','7']}]});
})();

/* ---------- 23 ---------- */
(function(){
  var base=[T(78,48,'k²−1',17)],i;
  for(i=0;i<4;i++){
    base.push(['r',140+45*i,30,40,36,K,'none',2]);
    base.push(T(160+45*i,49,i<2?'?':'9',22,i<2?'#8a97a3':D));
  }
  var ks=[40,50,60,70,80,90,100],m1=[['r',226,26,92,44,O,'none',2.5],T(230,88,'k²=??00',16,O),['p','M30 115 L470 115',K,'none',2]];
  var m2=[],m3=[],m4=[];
  var lo=['39,41','49,51','59,61','69,71','79,81','89,91','99,101'];
  for(i=0;i<7;i++){
    var x=50+65*i;
    m1.push(['p','M'+x+' 109 L'+x+' 121',K,'none',2]);
    m1.push(T(x,130,''+ks[i],14,B));
    m2.push(T(x,147,lo[i],11,D));
    m2.push(['p','M'+(x-22)+' 140 L'+(x-22)+' 136 L'+(x+22)+' 136 L'+(x+22)+' 140',G,'none',2]);
    m2.push(['c',x,115,4,G,G,1]);
    if(i!==2)m3.push(['p','M'+(x-6)+' 154 L'+(x+6)+' 166 M'+(x-6)+' 166 L'+(x+6)+' 154',R,'none',2.5]);
  }
  m3.push(['e',180,147,24,10,G,'none',2.5]);
  m4=[['r',136,26,184,44,G,'none',2.5],T(380,24,'59×61',14,G),T(380,52,'3599',26,G)];
  API.add(2025,23,{
    prompt:[
      '99로 끝나는 네 자리 수 중 제곱수보다 1 작고 소인수가 정확히 둘인 것의 개수를 구하시오.',
      'Find how many four-digit numbers ending in 99 are one below a square and have exactly two prime factors.',
      '求以99结尾、比平方数小1且恰为两个质数之积的四位数有几个。'],
    base:base,
    steps:[{marks:m1,math:['k²=…00 ⇒ 10 | k']},
           {marks:m2,math:['k−1, k+1 ∈ ℙ']},
           {marks:m3,math:['59, 61 ∈ ℙ']},
           {marks:m4,math:['59×61=3599']}]});
})();

/* ---------- 24 ---------- */
(function(){
  var Bp=[30,150],Cp=[250,150],Ap=[70,81],Dp=[210,81];
  var base=[
    ['p','M30 150 L250 150 L210 81 L70 81 Z',K,'none',2.5],
    ['p','M50 150 A20 20 0 0 0 40 132.7',R,'none',2],
    ['p','M230 150 A20 20 0 0 1 240 132.7',R,'none',2],
    T(64,138,'60°',11,R),T(218,138,'60°',11,R),
    ['p','M46 112 L54 118 M226 118 L234 112',K,'none',2.5],
    T(60,70,'A',14),T(220,70,'D',14),T(18,162,'B',14),T(262,162,'C',14),
    T(150,34,'AB=DC',15),T(150,16,'P=30',15)
  ];
  var m1=[dash(70,81,70,150,B,2),dash(210,81,210,150,B,2),
    ['p','M70 140 L80 140 L80 150',B,'none',1.5],['p','M210 140 L200 140 L200 150',B,'none',1.5],
    T(50,164,'½a',13,B),T(230,164,'½a',13,B)];
  var m2=[T(30,108,'a',15,R),T(251,108,'a',15,R),T(140,70,'b',15,G),T(140,164,'a+b',15,O),
    ['p','M70 160 L210 160',O,'none',1.5]];
  var m3=[],m4=[T(470,16,'4',22,G)],sol=[[2,12],[4,9],[6,6],[8,3]],i;
  for(i=0;i<4;i++){
    var y=34+32*i,a=sol[i][0],b=sol[i][1],s=2.2,h=a*0.866*s,x0=410,y0=y+8;
    m3.push(T(345,y,'a='+a+',b='+b,13,B));
    m3.push(['p','M300 '+y+' L304 '+(y+5)+' L312 '+(y-6),G,'none',2.2]);
    m4.push(['p','M'+x0+' '+y0+' L'+(x0+(a+b)*s)+' '+y0+' L'+(x0+(a/2+b)*s)+' '+(y0-h)+' L'+(x0+a/2*s)+' '+(y0-h)+' Z',G,'#e1f2e8',2]);
  }
  m3.push(T(345,162,'a=10,b=0',13,R));
  m3.push(['p','M300 156 L316 168 M300 168 L316 156',R,'none',2.5]);
  API.add(2025,24,{
    prompt:[
      '60°인 두 밑각과 둘레 30을 이용해 정수 변 길이의 서로 다른 사다리꼴 수를 구하시오.',
      'Use the two 60° base angles and perimeter 30 to count integer-sided trapezoids that differ in shape.',
      '利用两个60°底角和周长30，数出边长为整数且互不全等的梯形个数。'],
    base:base,
    steps:[{marks:m1,math:['a·cos 60°=',['a','2']]},
           {marks:m2,math:['3a+2b=30']},
           {marks:m3,math:['(a,b)=(2,12),(4,9),(6,6),(8,3)']},
           {marks:m4,math:['4']}]});
})();

/* ---------- 25 ---------- */
(function(){
  var base=[],j,i;
  base.push(['p','M170 168 L245 93 L170 18 L95 93 Z',K,'none',2.5]);
  for(j=1;j<5;j++){
    base.push(['p','M'+(170-15*j)+' '+(168-15*j)+' L'+(245-15*j)+' '+(93-15*j),'#a9b6c2','none',1]);
    base.push(['p','M'+(170+15*j)+' '+(168-15*j)+' L'+(95+15*j)+' '+(93-15*j),'#a9b6c2','none',1]);
  }
  base.push(['c',170,168,3.5,K,K,1]);base.push(['c',170,18,3.5,K,K,1]);
  var P=[[170,168],[185,153],[200,138],[185,123],[170,108],[185,93],[170,78],[185,63],[170,48],[155,33],[170,18]];
  var d='M170 168',dm='M170 168';
  for(i=1;i<P.length;i++){d+=' L'+P[i][0]+' '+P[i][1];dm+=' L'+(340-P[i][0])+' '+P[i][1];}
  var m1=[['p',d,R,'none',3.5],T(400,40,'C(10,5)=252',16,R)];
  var m2=[['p',d+' L95 93 Z','#4a8fd0','rgba(74,143,208,0.25)',1.5],
          ['p',dm,B,'none',2.5],
          T(400,78,['반사','mirror','镜像'],14,B),T(400,96,'R ↔ L',16,B)];
  var m3=[['p','M170 168 L245 93 L170 18 L95 93 Z',G,'none',4],T(170,93,'25',22,G),T(400,124,'R+L=25',16,G)];
  var m4=[T(400,152,'252·25÷2',15,O),T(400,170,'=3150',17,O),['p','M330 20 L336 20 L336 165 L330 165',O,'none',2]];
  /* shade right region after left so both appear */
  m1.push(['p',d+' L245 93 Z','#e8a198','rgba(192,57,43,0.22)',1.5]);
  API.add(2025,25,{
    prompt:[
      '북동·북서로만 가는 모든 경로에서 오른쪽 넓이를 구해 모두 더하시오.',
      'Over every northeast/northwest path, add the area lying to the right of the path.',
      '对所有只走东北、西北的路径，把路径右侧面积全部相加。'],
    base:base,
    steps:[{marks:m1,math:['C(10,5)=252']},
           {marks:m2,math:['R(P)=L(P′)']},
           {marks:m3,math:['R+L=25']},
           {marks:m4,math:[['252×25','2'],'=3150']}]});
})();
})();
