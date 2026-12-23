// GFIELD · AMC 8 2022 · handwritten solutions
(function () {
  var add = window.GFIELDAnnualInk.add;
  var T = function (x, y, l, s, c) { return ['t', x, y, l, s || 16, c || '#233a4d']; };
  var DK = '#344b60';

  // ---------- Problem 1 ----------
  (function () {
    var grid = '';
    for (var i = 0; i <= 6; i++) {
      grid += 'M' + (172 + 26 * i) + ' 12 V168 M172 ' + (12 + 26 * i) + ' H328 ';
    }
    var poly = 'M224 38 L250 64 L276 38 L302 64 L276 90 L302 116 L276 142 L250 116 L224 142 L198 116 L224 90 L198 64 Z';
    var tris = [
      [[224, 38], [224, 64], [198, 64]],
      [[198, 64], [224, 64], [224, 90]],
      [[224, 38], [250, 64], [224, 64]]
    ];
    var triMarks = [], labMarks = [];
    [1, -1].forEach(function (sx) {
      [1, -1].forEach(function (sy) {
        tris.forEach(function (t) {
          var cx = 0, cy = 0, d = '';
          t.forEach(function (p, k) {
            var x = sx > 0 ? p[0] : 500 - p[0];
            var y = sy > 0 ? p[1] : 180 - p[1];
            d += (k ? 'L' : 'M') + x + ' ' + y + ' ';
            cx += x / 3; cy += y / 3;
          });
          triMarks.push(['p', d + 'Z', DK, '#f6c177', 1]);
          labMarks.push(T(Math.round(cx), Math.round(cy), '½', 10));
        });
      });
    });
    add(2022, 1, {
      prompt: ['곱하기 모양 로고의 넓이는?', 'Find the area of the X-shaped logo.', '求这个叉形标志的面积。'],
      base: [
        ['p', poly, '#dcdcf7', '#dcdcf7', 1],
        ['p', grid, '#9aa8b5', 'none', 1],
        ['p', poly, DK, 'none', 2],
        T(410, 30, ['한 칸 = 1인치', '1 cell = 1 in', '每格 = 1英寸'], 13)
      ],
      steps: [
        {
          marks: [
            ['r', 224, 64, 52, 52, '#1b7f8c', '#9ad1d4', 2],
            ['p', 'M250 64 V116 M224 90 H276', '#1b7f8c', 'none', 1],
            T(237, 77, '1', 14), T(263, 77, '1', 14), T(237, 103, '1', 14), T(263, 103, '1', 14),
            T(410, 70, ['온전한 칸 4', '4 full', '整格 4'], 14)
          ],
          math: ['4 × 1 = 4']
        },
        {
          marks: triMarks.concat(labMarks).concat([
            T(410, 110, ['반 칸 12', '12 halves', '半格 12'], 14),
            T(410, 140, '4 + 6 = 10', 16, '#b3261e')
          ]),
          math: ['12 ×', ['1', '2'], '= 6,  4 + 6 = 10']
        }
      ]
    });
  })();

  // ---------- Problem 2 ----------
  (function () {
    add(2022, 2, {
      prompt: ['두 연산을 차례로 계산하세요.', 'Apply the two rules in order.', '依次按两个规则计算。'],
      base: [
        T(250, 28, 'a ♦ b = a² − b²', 16),
        T(250, 52, 'a ★ b = (a − b)²', 16),
        ['p', 'M20 98 V90 H160 V98', DK, 'none', 2],
        ['r', 20, 100, 40, 40, DK, 'none', 2], T(40, 120, '5', 18),
        ['c', 90, 120, 16, DK, 'none', 2], T(90, 120, '♦', 18),
        ['r', 120, 100, 40, 40, DK, 'none', 2], T(140, 120, '3', 18),
        ['p', 'M164 120 H196 M190 114 L196 120 L190 126', DK, 'none', 2],
        ['r', 200, 100, 60, 40, DK, 'none', 2],
        ['c', 300, 120, 16, DK, 'none', 2], T(300, 120, '★', 18),
        ['r', 330, 100, 40, 40, DK, 'none', 2], T(350, 120, '6', 18),
        ['p', 'M374 120 H406 M400 114 L406 120 L400 126', DK, 'none', 2],
        ['r', 410, 100, 70, 40, DK, 'none', 2]
      ],
      steps: [
        {
          marks: [
            ['c', 90, 120, 16, '#b3261e', 'none', 3],
            T(40, 156, '5² = 25', 13), T(140, 156, '3² = 9', 13),
            T(230, 120, '16', 20, '#1b7f8c'),
            T(230, 156, '25 − 9', 13)
          ],
          math: ['25 − 9 = 16']
        },
        {
          marks: [
            ['c', 300, 120, 16, '#b3261e', 'none', 3],
            ['r', 330, 100, 40, 40, '#b3261e', 'none', 3],
            ['p', 'M260 120 H282', '#1b7f8c', 'none', 3],
            T(320, 80, '16 − 6 = 10', 14),
            T(445, 120, '100', 20, '#1b7f8c'),
            T(445, 156, '10² = 100', 13)
          ],
          math: ['(16 − 6)² = 100']
        }
      ]
    });
  })();

  // ---------- Problem 3 ----------
  (function () {
    var xs = [60, 100, 140, 180, 220, 260];
    var crosses = '';
    [180, 220, 260].forEach(function (x) {
      crosses += 'M' + (x - 6) + ' 82 L' + (x + 6) + ' 94 M' + (x + 6) + ' 82 L' + (x - 6) + ' 94 ';
    });
    var ticks = '';
    xs.forEach(function (x) { ticks += 'M' + x + ' 84 V92 '; });
    var labs = xs.map(function (x, i) { return T(x, 108, String(i + 1), 13); });
    add(2022, 3, {
      prompt: ['곱이 100인 세 수 a<b<c의 경우의 수는?', 'Count triples a<b<c with product 100.', '积为100的a<b<c有几组？'],
      base: [
        T(70, 30, 'abc = 100', 16),
        ['r', 150, 14, 50, 32, DK, 'none', 2], T(175, 30, 'a', 16),
        T(215, 30, '<', 18),
        ['r', 230, 14, 50, 32, DK, 'none', 2], T(255, 30, 'b', 16),
        T(295, 30, '<', 18),
        ['r', 310, 14, 50, 32, DK, 'none', 2], T(335, 30, 'c', 16)
      ],
      steps: [
        {
          marks: [
            ['p', 'M50 88 H280', DK, 'none', 2],
            ['p', ticks, DK, 'none', 2]
          ].concat(labs).concat([
            ['c', 60, 88, 10, '#1b7f8c', 'none', 3],
            ['c', 100, 88, 10, '#1b7f8c', 'none', 3],
            ['p', crosses, '#b3261e', 'none', 3],
            T(140, 68, '3 ∤ 100', 11),
            T(175, 60, 'a ≤ 2', 13, '#1b7f8c'),
            T(385, 88, '4·5·6 = 120', 14, '#b3261e')
          ]),
          math: ['4·5·6 = 120 > 100']
        },
        {
          marks: [
            T(40, 130, 'a = 1', 14),
            T(195, 130, '(1,2,50)  (1,4,25)  (1,5,20)', 14),
            T(40, 158, 'a = 2', 14),
            T(115, 158, '(2,5,10)', 14),
            T(300, 158, '✗ 1×50, 2×25', 12, '#b3261e'),
            ['p', 'M12 140 H488', '#9aa8b5', 'none', 1],
            T(440, 130, '3', 18, '#1b7f8c'),
            T(440, 158, '1', 18, '#1b7f8c'),
            T(440, 108, '3 + 1 = 4', 15, '#b3261e')
          ],
          math: ['3 + 1 = 4']
        }
      ]
    });
  })();

  // ---------- Problem 4 ----------
  (function () {
    var L = [[-8, -8], [-8, 8], [0, -1], [8, 8], [8, -8]];
    function glyph(cx, cy, f, col) {
      var d = '';
      L.forEach(function (p, k) {
        var q = f(p[0], p[1]);
        d += (k ? 'L' : 'M') + (cx + q[0]) + ' ' + (cy - q[1]) + ' ';
      });
      return ['p', d, col, 'none', 3];
    }
    var id = function (u, v) { return [u, v]; };
    var rq = function (u, v) { return [v, u]; };
    var rp = function (u, v) { return [v, -u]; };
    add(2022, 4, {
      prompt: ['M을 q에 이어 p에 반사하면?', 'Reflect M over q, then over p.', '先沿q再沿p翻折M。'],
      base: [
        ['p', 'M250 12 V168', DK, 'none', 2],
        ['p', 'M150 90 H350', DK, 'none', 2],
        ['p', 'M180 160 L320 20', DK, 'none', 2],
        T(140, 82, 'p', 16), T(168, 148, 'q', 16),
        glyph(270, 40, id, '#233a4d')
      ],
      steps: [
        {
          marks: [
            ['p', 'M270 40 L300 70', '#6b7f92', 'none', 1],
            ['c', 285, 55, 3, '#b3261e', '#b3261e', 1],
            glyph(300, 70, rq, '#d9822b'),
            T(328, 62, 'M₁', 13, '#d9822b')
          ],
          math: ['(20, 50) → (50, 20)']
        },
        {
          marks: [
            ['r', 250, 90, 100, 78, '#8fc9a0', 'rgba(120,200,140,0.18)', 1],
            ['p', 'M300 70 V110', '#6b7f92', 'none', 1],
            ['c', 300, 90, 3, '#b3261e', '#b3261e', 1],
            glyph(300, 110, rp, '#1b8a4b'),
            T(328, 114, 'M₂', 13, '#1b8a4b')
          ],
          math: ['(50, 20) → (50, −20)']
        }
      ]
    });
  })();

  // ---------- Problem 5 ----------
  (function () {
    add(2022, 5, {
      prompt: ['안나는 벨라보다 몇 살 많은가?', 'How much older is Anna than Bella?', '安娜比贝拉大几岁？'],
      base: [
        T(40, 60, ['벨라', 'Bella', '贝拉'], 13),
        T(40, 100, ['고양이', 'Kitten', '小猫'], 13),
        T(40, 140, ['안나', 'Anna', '安娜'], 13),
        ['p', 'M90 30 V160', '#9aa8b5', 'none', 1],
        ['p', 'M174 30 V160', DK, 'none', 2],
        T(174, 20, ['5년 전', '5 yr ago', '5年前'], 12),
        ['r', 90, 50, 84, 20, DK, '#e3ecf5', 2], T(132, 60, '6', 14),
        ['c', 174, 100, 4, DK, DK, 1], T(184, 112, '0', 12),
        T(410, 20, ['세 나이의 합: 30', 'sum of ages: 30', '三者年龄和: 30'], 12)
      ],
      steps: [
        {
          marks: [
            ['p', 'M244 30 V160', '#b3261e', 'none', 2],
            T(244, 20, ['지금', 'now', '现在'], 12, '#b3261e'),
            ['r', 174, 50, 70, 20, '#1b7f8c', '#bfe3e6', 2], T(209, 60, '+5', 13),
            ['r', 174, 90, 70, 20, '#1b7f8c', '#bfe3e6', 2], T(209, 100, '+5', 13),
            T(266, 60, '11', 15, '#1b7f8c'), T(266, 100, '5', 15, '#1b7f8c')
          ],
          math: ['6 + 5 = 11,  0 + 5 = 5']
        },
        {
          marks: [
            ['r', 90, 130, 196, 20, '#d9822b', '#f6dcb8', 2],
            T(132, 140, '14', 15, '#b3261e'),
            ['p', 'M244 153 V158 H286 V153', '#b3261e', 'none', 2],
            T(265, 167, '3', 14, '#b3261e')
          ],
          math: ['30 − 16 = 14,  14 − 11 = 3']
        }
      ]
    });
  })();
})();

(function () {
  var R = '#d6453d', B = '#2a6fb0', G = '#2e8b57', K = '#344b60';
  function L(x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c || K, 'none', w || 2]; }
  function T(x, y, s, z, c) { return ['t', x, y, s, z || 15, c || '#233a4d']; }
  var A = window.GFIELDAnnualInk;

  // ---------- 6 ----------
  (function () {
    var base = [L(30, 70, 470, 70), L(30, 64, 30, 76), L(470, 64, 470, 76), L(250, 62, 250, 78, K, 3), T(250, 92, '15', 16)];
    var s1 = [
      ['c', 70, 70, 5, B, B], ['c', 430, 70, 5, B, B], T(70, 92, 'x', 16, B), T(430, 92, '4x', 16, B),
      ['p', 'M70 62Q160 30 250 62', R, 'none', 2], ['p', 'M250 62Q340 30 430 62', G, 'none', 2],
      T(160, 36, '15−x', 14, R), T(340, 36, '4x−15', 14, G)
    ];
    var s2 = [
      L(30, 140, 470, 140), ['c', 100, 140, 5, B, B], ['c', 250, 140, 5, K, K], ['c', 400, 140, 5, B, B],
      T(100, 160, '6', 15, B), T(250, 160, '15', 15), T(400, 160, '24', 15, B),
      ['p', 'M100 132Q175 108 250 132', R, 'none', 2], ['p', 'M250 132Q325 108 400 132', G, 'none', 2],
      T(175, 108, '9', 15, R), T(325, 108, '9', 15, G), T(250, 118, '=', 16)
    ];
    A.add(2022, 6, {
      prompt: ['수직선에서 가운데 15를 두고 양쪽 간격을 맞춰 가장 작은 수를 구하세요.', 'Balance the gaps around 15 on the line to find the least number.', '在数轴上让15两侧间距相等，求最小的数。'],
      base: base,
      steps: [{ marks: s1, math: ['15−x', ' , ', '4x−15'] }, { marks: s2, math: ['15−x=4x−15, 5x=30, x=6'] }]
    });
  })();

  // ---------- 7 ----------
  (function () {
    var base = [], i;
    for (i = 0; i < 5; i++) base.push(['r', 40 + 80 * i, 50, 80, 50, K, i < 4 ? 'rgba(120,170,220,0.25)' : 'none', 2]);
    base.push(['r', 360, 50, 16, 50, K, 'rgba(120,170,220,0.25)', 1]);
    base.push(T(120, 36, '4.2 MB', 15), T(420, 36, '56 kb/s', 15));
    var s1 = [];
    for (i = 0; i < 4; i++) s1.push(T(80 + 80 * i, 75, '8000', 15, B));
    s1.push(T(400, 75, '1600', 13, R));
    s1.push(['p', 'M40 104L40 108L376 108L376 104', R, 'none', 2], T(208, 122, '33600 kb', 15, R));
    var s2 = [];
    for (i = 0; i < 10; i++) { s2.push(['r', 30 + 36 * i, 138, 36, 22, G, 'rgba(120,200,140,0.3)', 1.5]); s2.push(T(48 + 36 * i, 149, '60', 11, G)); }
    s2.push(T(440, 149, '10 min', 14, R));
    A.add(2022, 7, {
      prompt: ['파일 용량을 킬로비트로 바꾼 뒤 전송 시간을 분으로 구하세요.', 'Convert the file to kilobits, then find the download time in minutes.', '把文件换成千比特，再算下载所需的分钟数。'],
      base: base,
      steps: [{ marks: s1, math: ['4.2×8000=33600'] }, { marks: s2, math: ['33600÷56=600, 600÷60=10'] }]
    });
  })();

  // ---------- 8 ----------
  (function () {
    var base = [], n, d;
    for (n = 1; n <= 20; n++) { base.push(['r', 24 + 22 * (n - 1), 50, 22, 22, K, 'none', 1.5]); base.push(T(13 + 22 * n, 61, '' + n, 10)); }
    for (d = 3; d <= 22; d++) { base.push(['r', 24 + 22 * (d - 3), 100, 22, 22, K, 'none', 1.5]); base.push(T(22 * d - 31, 111, '' + d, 10)); }
    base.push(L(20, 86, 468, 86, K, 2.5));
    var s1 = [['p', 'M24 44L24 38L464 38L464 44', B, 'none', 2], T(244, 26, '1 … 20', 13, B),
      ['p', 'M24 128L24 134L464 134L464 128', R, 'none', 2], T(70, 146, '3 … 22', 13, R)];
    var s2 = [];
    for (n = 3; n <= 20; n++) {
      s2.push(['r', 24 + 22 * (n - 1), 50, 22, 22, G, 'rgba(120,200,140,0.35)', 1]);
      s2.push(['r', 24 + 22 * (n - 3), 100, 22, 22, G, 'rgba(120,200,140,0.35)', 1]);
      s2.push(L(13 + 22 * n, 73, 22 * n - 31, 99, G, 1));
    }
    s2.push(['r', 24, 48, 44, 26, R, 'none', 3], ['r', 420, 98, 44, 26, R, 'none', 3]);
    s2.push(T(330, 146, '1·2', 13, R), L(305, 153, 355, 153, K, 1.5), T(330, 165, '21·22', 13, R));
    A.add(2022, 8, {
      prompt: ['분자와 분모의 공통인수를 지워 곱을 기약분수로 나타내세요.', 'Cancel the shared factors in the long product and reduce.', '约去分子分母的公共因数，化成最简分数。'],
      base: base,
      steps: [{ marks: s1, math: [['1×2×…×20', '3×4×…×22']] }, { marks: s2, math: [['1·2', '21·22'], '=', ['2', '462'], '=', ['1', '231']] }]
    });
  })();

  // ---------- 9 ----------
  (function () {
    var base = [L(40, 30, 40, 170, K, 2.5), ['r', 40, 40, 360, 16, K, 'rgba(240,150,120,0.35)', 2], T(40, 22, '68°F', 14), T(400, 22, '212°F', 14)];
    var s1 = [T(220, 48, '144', 14, R),
      ['r', 40, 70, 180, 12, B, 'rgba(120,170,220,0.35)', 2], T(236, 76, '72', 13, B),
      ['r', 40, 92, 90, 12, B, 'rgba(120,170,220,0.35)', 2], T(146, 98, '36', 13, B),
      ['r', 40, 114, 45, 12, B, 'rgba(120,170,220,0.35)', 2], T(101, 120, '18', 13, B),
      T(440, 66, '÷2', 14, R), T(440, 88, '÷2', 14, R), T(440, 110, '÷2', 14, R)];
    var s2 = [['p', 'M85 126L85 152', G, 'none', 2], ['r', 40, 140, 45, 12, G, 'rgba(120,200,140,0.4)', 2], T(200, 146, '68+18=86', 15, G)];
    A.add(2022, 9, {
      prompt: ['물과 방의 온도 차가 5분마다 반이 될 때 15분 뒤 물의 온도를 구하세요.', 'The water-room gap halves every 5 minutes; find the water temperature at 15 minutes.', '水温与室温之差每5分钟减半，求15分钟后的水温。'],
      base: base,
      steps: [{ marks: s1, math: ['212−68=144 → 72 → 36 → 18'] }, { marks: s2, math: ['68+18=86'] }]
    });
  })();

  // ---------- 10 ----------
  (function () {
    var base = [L(50, 140, 475, 140), L(50, 140, 50, 14), T(70, 16, 'mi', 12),
      T(265, 92, ['가는 길 45 mph', 'Out: 45 mph', '去程 45 mph'], 12), T(265, 112, ['오는 길 60 mph', 'Back: 60 mph', '返程 60 mph'], 12)], h, lab = ['8', '9', '10', '11', '12', '1', '2', '3'];
    for (h = 0; h < 8; h++) { base.push(L(50 + 60 * h, 140, 50 + 60 * h, 145, K, 1.5)); base.push(T(50 + 60 * h, 154, lab[h], 11)); }
    [0, 50, 100].forEach(function (v) { var y = 140 - 1.222 * v; base.push(L(46, y, 50, y, K, 1.5)); base.push(T(32, y, '' + v, 11)); });
    var s1 = [L(50, 140, 170, 30, B, 3.5), T(100, 70, '45×2=90', 13, B)];
    var s2 = [L(170, 30, 350, 30, G, 3.5), T(260, 20, '3 h', 13, G), L(350, 30, 440, 140, R, 3.5), T(415, 70, '90÷60', 13, R), T(440, 166, '2:30', 12, R)];
    var s3 = [['c', 170, 30, 6, R, 'none', 2.5], ['c', 440, 140, 6, R, 'none', 2.5],
      ['p', 'M170 30L50 30', R, 'none', 1.2], ['p', 'M440 140L440 30', R, 'none', 1.2],
      ['p', 'M236 100L246 112L268 84', G, 'none', 3.5]];
    A.add(2022, 10, {
      prompt: ['집에서 차까지의 거리 그래프가 가져야 할 출발·도착 지점을 찾으세요.', "Build Ling's distance-from-home graph and check its key points.", '画出玲与家的距离随时间变化的图，并核对关键点。'],
      base: base,
      steps: [{ marks: s1, math: ['45×2=90'] }, { marks: s2, math: ['90÷60=1.5'] }, { marks: s3, math: ['(10 , 90)', ' , ', '(2:30 , 0)'] }]
    });
  })();
})();

(function () {
  var I = 'rgba(0,0,0,0)';
  var RED = '#d2452d', GRN = '#2e8b57', BLU = '#2f6fb5', ORG = '#d98324', INK = '#344b60';
  function add(no, o) { window.GFIELDAnnualInk.add(2022, no, o); }

  /* ---------- 11 ---------- */
  (function () {
    var base = [
      ['r', 40, 20, 420, 24, INK, '#f3ead7', 2],
      ['t', 250, 32, '?', 16],
      ['t', 250, 74, ['한 입 = 3인치', 'bite = 3 in', '每口 = 3英寸'], 13]
    ];
    var s1 = [], s2 = [], i;
    for (i = 0; i < 10; i++) base.push(['r', 40 + 42 * i, 120, 30, 30, INK, '#f3ead7', 2]);
    base.push(['p', 'M40 156 v5 H448 v-5', INK, 'none', 2]);
    base.push(['t', 244, 169, '17', 13]);
    for (i = 0; i < 10; i++) s1.push(['t', 55 + 42 * i, 112, String(i + 1), 11, BLU]);
    for (i = 0; i < 9; i++) {
      var a = 55 + 42 * i, b = 97 + 42 * i;
      s1.push(['p', 'M' + a + ' 103 Q' + ((a + b) / 2) + ' 90 ' + b + ' 103', RED, 'none', 1.5]);
      s1.push(['t', (a + b) / 2, 90, '+1', 9, RED]);
    }
    s2.push(['r', 40, 20, 258, 24, RED, 'rgba(210,69,45,0.3)', 2]);
    s2.push(['r', 298, 20, 162, 24, GRN, 'rgba(46,139,87,0.3)', 2]);
    s2.push(['t', 169, 32, '27', 14, RED]);
    s2.push(['t', 379, 32, '17', 14, GRN]);
    s2.push(['t', 250, 56, '44 = 27 + 17', 13, INK]);
    for (i = 0; i < 9; i++) {
      s2.push(['r', 70 + 42 * i, 120, 12, 30, RED, 'rgba(210,69,45,0.45)', 1.5]);
      s2.push(['t', 76 + 42 * i, 135, '3', 9, '#5a1a10']);
    }
    add(11, {
      prompt: ['조각 개수로 먹은 횟수를 찾아 처음 길이를 구하세요.', 'Use piece counts to find the starting length.', '用段数求出原来的长度。'],
      base: base,
      steps: [{ marks: s1, math: ['10 − 1 = 9'] }, { marks: s2, math: ['9 × 3 = 27', '27 + 17 = 44'] }]
    });
  })();

  /* ---------- 12 ---------- */
  (function () {
    function pt(cx, cy, r, d) { var t = d * Math.PI / 180; return (cx + r * Math.sin(t)).toFixed(1) + ' ' + (cy - r * Math.cos(t)).toFixed(1); }
    function wedge(cx, cy, r, q, fill) {
      var s = ((q + 3) * 90) % 360;
      return ['p', 'M' + cx + ' ' + cy + ' L' + pt(cx, cy, r, s) + ' A' + r + ' ' + r + ' 0 0 1 ' + pt(cx, cy, r, s + 90) + ' Z', INK, fill, 2];
    }
    var A = [75, 85], B = [200, 85], R = 48;
    var base = [], k, i, j;
    [A, B].forEach(function (c, n) {
      base.push(['c', c[0], c[1], R, INK, '#fbfaf5', 2]);
      base.push(['p', 'M' + (c[0] - R) + ' ' + c[1] + ' H' + (c[0] + R) + ' M' + c[0] + ' ' + (c[1] - R) + ' V' + (c[1] + R), INK, 'none', 1.5]);
      var nums = n === 0 ? [5, 6, 7, 8] : [1, 2, 3, 4];
      var dx = [-24, 24, 24, -24], dy = [-22, -22, 22, 22];
      for (k = 0; k < 4; k++) base.push(['t', c[0] + dx[k], c[1] + dy[k], String(nums[k]), 16]);
    });
    base.push(['t', 137, 20, 'N = 10A + B', 13]);
    base.push(['t', 75, 148, ['회전판 A', 'Spinner A', '转盘 A'], 13]);
    base.push(['t', 200, 148, ['회전판 B', 'Spinner B', '转盘 B'], 13]);
    var blue = 'rgba(47,111,181,0.35)', org = 'rgba(217,131,36,0.4)';
    var s1 = [
      wedge(A[0], A[1], R, 1, blue), wedge(B[0], B[1], R, 3, blue),
      wedge(A[0], A[1], R, 3, org), wedge(B[0], B[1], R, 0, org),
      ['t', 75, 166, '64 = 8²', 13, BLU], ['t', 200, 166, '81 = 9²', 13, ORG]
    ];
    var s2 = [], gp = '';
    for (i = 0; i <= 4; i++) gp += 'M' + (308 + 38 * i) + ' 30 V150 ';
    for (i = 0; i <= 4; i++) gp += 'M308 ' + (30 + 30 * i) + ' H460 ';
    s2.push(['p', gp, INK, 'none', 1.5]);
    s2.push(['t', 283, 22, 'A↓ B→', 9]);
    for (j = 0; j < 4; j++) s2.push(['t', 327 + 38 * j, 22, String(j + 1), 12]);
    for (i = 0; i < 4; i++) s2.push(['t', 296, 45 + 30 * i, String(i + 5), 12]);
    s2.push(['r', 422, 60, 38, 30, BLU, blue, 2]);
    s2.push(['r', 308, 120, 38, 30, ORG, org, 2]);
    s2.push(['t', 441, 75, '64', 13, BLU]);
    s2.push(['t', 327, 135, '81', 13, ORG]);
    s2.push(['t', 384, 164, ['16칸 중 2칸', '2 of 16', '16格中2格'], 12]);
    add(12, {
      prompt: ['두 회전판으로 만든 N이 제곱수일 확률을 구하세요.', 'Find the chance that N is a square.', '求N为平方数的概率。'],
      base: base,
      steps: [{ marks: s1, math: ['8² = 64, 9² = 81'] },
        { marks: s2, math: ['4 × 4 = 16', ['2', '16'], '=', ['1', '8']] }]
    });
  })();

  /* ---------- 13 ---------- */
  (function () {
    var base = [
      ['r', 40, 22, 420, 24, INK, '#f3ead7', 2],
      ['p', 'M40 52 v5 H460 v-5', INK, 'none', 2],
      ['t', 250, 69, '28', 13]
    ];
    var s1 = [
      ['p', 'M115 22 V46 M190 22 V46 M265 22 V46', INK, 'none', 2],
      ['t', 77, 34, 'a', 14, BLU], ['t', 152, 34, 'a', 14, RED], ['t', 227, 34, 'a', 14, RED], ['t', 362, 34, 'n', 14, GRN],
      ['r', 115, 22, 150, 24, RED, 'rgba(210,69,45,0.2)', 1.5],
      ['r', 265, 22, 195, 24, GRN, 'rgba(46,139,87,0.2)', 1.5],
      ['p', 'M40 76 v5 H113 v-5', BLU, 'none', 2],
      ['p', 'M118 76 v5 H460 v-5', RED, 'none', 2],
      ['t', 77, 92, 'a', 13, BLU], ['t', 289, 92, '2a + n', 13, RED]
    ];
    var s2 = [], gp = '', i, vals = [];
    for (i = 0; i <= 10; i++) gp += 'M' + (40 + 42 * i) + ' 104 V150 ';
    gp += 'M40 104 H460 M40 127 H460 M40 150 H460';
    s2.push(['p', gp, INK, 'none', 1.5]);
    s2.push(['t', 24, 116, 'a', 13]); s2.push(['t', 24, 139, 'n', 13]);
    for (i = 0; i < 10; i++) {
      var cx = 61 + 42 * i, n = 28 - 3 * (i + 1);
      s2.push(['t', cx, 116, String(i + 1), 13]);
      s2.push(['t', cx, 139, n < 0 ? '−' + (-n) : String(n), 13, n < 0 ? RED : INK]);
      if (i < 9) s2.push(['p', 'M' + (cx - 6) + ' 158 l4 4 l8 -10', GRN, 'none', 2.5]);
      else s2.push(['p', 'M' + (cx - 5) + ' 154 l10 10 M' + (cx + 5) + ' 154 l-10 10', RED, 'none', 2.5]);
    }
    add(13, {
      prompt: ['작은 수를 정해 빈칸에 들어갈 수를 세세요.', 'Count the blank values by choosing the smaller integer.', '设较小整数，数出空格的可能值。'],
      base: base,
      steps: [{ marks: s1, math: ['a + (2a + n) = 28 → ', '3a + n = 28'] },
        { marks: s2, math: ['n = 28 − 3a > 0', 'a = 1, 2, …, 9'] }]
    });
  })();

  /* ---------- 14 ---------- */
  (function () {
    var word = ['B', 'E', 'E', 'K', 'E', 'E', 'P', 'E', 'R'];
    var base = [], i;
    for (i = 0; i < 9; i++) {
      base.push(['r', 36 + 48 * i, 20, 44, 32, INK, '#f3ead7', 2]);
      base.push(['t', 58 + 48 * i, 36, word[i], 17]);
    }
    var s1 = [];
    for (i = 0; i < 9; i++) {
      if (i % 2 === 0) {
        s1.push(['r', 36 + 48 * i, 84, 44, 32, BLU, 'rgba(47,111,181,0.25)', 2]);
        s1.push(['t', 58 + 48 * i, 100, 'E', 17, BLU]);
      } else {
        s1.push(['r', 36 + 48 * i, 84, 44, 32, GRN, 'rgba(46,139,87,0.12)', 2]);
        s1.push(['t', 58 + 48 * i, 100, '?', 17, GRN]);
      }
    }
    s1.push(['p', 'M18 90 l10 16 M28 90 l-10 16', RED, 'none', 2.5]);
    s1.push(['p', 'M472 90 l10 16 M482 90 l-10 16', RED, 'none', 2.5]);
    var s2 = [], L = ['B', 'K', 'P', 'R'], c = [4, 3, 2, 1];
    for (i = 0; i < 4; i++) {
      var cx = 106 + 96 * i;
      s2.push(['t', cx, 100, L[i], 17, GRN]);
      s2.push(['p', 'M' + cx + ' 120 v8', INK, 'none', 1.5]);
      s2.push(['t', cx, 140, String(c[i]), 15, RED]);
    }
    s2.push(['t', 250, 164, '4 × 3 × 2 × 1', 14, INK]);
    add(14, {
      prompt: ['E끼리 붙지 않게 글자를 배열하는 방법을 세세요.', "Count arrangements keeping E's apart.", '数出E互不相邻的排列数。'],
      base: base,
      steps: [{ marks: s1, math: ['5 − 1 = 4'] }, { marks: s2, math: ['4 × 3 × 2 × 1 = 24'] }]
    });
  })();

  /* ---------- 15 ---------- */
  (function () {
    function X(w) { return 100 + 50 * w; }
    function Y(p) { return 160 - 26 * p; }
    var pts = [[1, 2.8], [1, 2], [1, 1.7], [1, 1.2], [1.5, 3.8], [1.5, 3.3], [1.5, 3], [1.5, 2.1],
      [2, 4.8], [2, 4.3], [2, 4], [2, 3], [2, 2.9], [2, 2], [2.5, 4.4], [2.5, 4.2], [2.5, 3.7], [2.5, 2.7],
      [3, 4.2], [3, 3.4], [3, 2.5], [3.5, 4.8], [3.5, 4.5], [3.5, 3.8], [4, 5.1], [4, 3.9],
      [4.5, 5], [4.5, 4.8], [5, 5], [5, 4.5]];
    var base = [['r', 100, 14, 275, 146, INK, 'none', 2]], i;
    for (i = 1; i <= 5; i++) {
      base.push(['p', 'M' + X(i) + ' 14 V160 M100 ' + Y(i) + ' H375', '#b9c4cc', 'none', 1]);
      base.push(['t', X(i), 168, String(i), 11]);
      base.push(['t', 90, Y(i), String(i), 11]);
    }
    pts.forEach(function (q) { base.push(['c', X(q[0]), Y(q[1]), 3, '#233a4d', '#233a4d', 1]); });
    base.push(['t', 440, 30, ['가격($)', 'price ($)', '价格($)'], 12]);
    base.push(['t', 440, 160, ['무게(oz)', 'weight (oz)', '重量(oz)'], 12]);
    var three = [[3, 2.5], [4, 3.9], [5, 4.5]];
    var s1 = [
      ['p', 'M100 160 L375 160 L375 17 Z', 'none', 'rgba(46,139,87,0.15)', 1],
      ['p', 'M100 160 L375 17', RED, 'none', 2.5],
      ['t', 395, 22, 'p = w', 12, RED]
    ];
    three.forEach(function (q) { s1.push(['c', X(q[0]), Y(q[1]), 6.5, GRN, 'none', 2]); });
    var s2 = [];
    three.forEach(function (q) { s2.push(['p', 'M100 160 L' + X(q[0]) + ' ' + Y(q[1]), BLU, 'none', 1.5]); });
    s2.push(['c', X(3), Y(2.5), 9, GRN, 'none', 3]);
    s2.push(['t', 270, 108, '0.83', 12, GRN]);
    s2.push(['t', 319, 74, '0.98', 12, BLU]);
    s2.push(['t', 370, 60, '0.90', 12, BLU]);
    add(15, {
      prompt: ['산점도에서 온스당 가격이 가장 낮은 무게를 찾으세요.', 'Find the weight with the lowest price per ounce.', '在散点图中找出每盎司最便宜的重量。'],
      base: base,
      steps: [{ marks: s1, math: [['p', 'w'], '<', '1'] },
        { marks: s2, math: [['5', '6'], '<', ['9', '10'], '<', ['39', '40']] }]
    });
  })();
})();

(function () {
  var INK = '#233a4d', LINE = '#344b60', BLUE = '#2b6cb0', RED = '#c0392b', GRN = '#2f855a', ORG = '#dd8a1a';
  var TB = 'rgba(43,108,176,0.18)', TG = 'rgba(47,133,90,0.22)', TO = 'rgba(221,138,26,0.28)';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 16, c || INK]; }

  /* ---------- 16 ---------- */
  (function () {
    var bx = [40, 150, 260, 370], names = ['a', 'b', 'c', 'd'], base = [], i;
    for (i = 0; i < 4; i++) {
      base.push(['r', bx[i], 70, 90, 36, LINE, 'none', 2]);
      base.push(T(bx[i] + 45, 88, names[i], 20));
    }
    base.push(['p', 'M40 130 V122 M240 130 V122 M40 126 H240', LINE, 'none', 2]);
    base.push(T(95, 141, ['평균 21', 'avg 21', '平均 21'], 13));
    base.push(['p', 'M150 143 V135 M350 143 V135 M150 139 H350', LINE, 'none', 2]);
    base.push(T(205, 154, ['평균 26', 'avg 26', '平均 26'], 13));
    base.push(['p', 'M260 156 V148 M460 156 V148 M260 152 H460', LINE, 'none', 2]);
    base.push(T(360, 167, ['평균 30', 'avg 30', '平均 30'], 13));
    window.GFIELDAnnualInk.add(2022, 16, {
      prompt: ['네 수의 평균 조건으로 바깥 두 수의 평균 구하기', 'Use three pair-averages to find the average of the outer two numbers.', '由三组平均数求首尾两数的平均数。'],
      base: base,
      steps: [
        { marks: [
            ['p', 'M45 68 V63 H235 V68', BLUE, 'none', 3], T(140, 51, '42', 16, BLUE),
            ['p', 'M265 68 V63 H455 V68', BLUE, 'none', 3], T(360, 51, '60', 16, BLUE),
            ['p', 'M45 40 V34 H455 V40', RED, 'none', 3], T(250, 22, '102', 17, RED)
          ], math: ['21·2=42, 30·2=60', '42+60=102'] },
        { marks: [
            ['r', 150, 70, 180, 36, ORG, TO, 3], T(250, 116, '52', 14, ORG),
            ['r', 40, 70, 90, 36, GRN, 'none', 4], ['r', 370, 70, 90, 36, GRN, 'none', 4],
            T(250, 167, 'a+d=50', 14, GRN)
          ], math: ['26·2=52, 102−52=50', ['50', '2'], '=25'] }
      ]
    });
  })();

  /* ---------- 17 ---------- */
  (function () {
    var lab = ['2!!', '4!!', '6!!', '8!!', '10!!', '⋯', '2022!!'], base = [], i, cx = [];
    for (i = 0; i < 7; i++) {
      cx.push(52 + 66 * i);
      base.push(['r', 22 + 66 * i, 30, 60, 40, LINE, 'none', 2]);
      base.push(T(cx[i], 50, lab[i], 15));
    }
    var m1 = [], d = ['2', '8', '8', '4'], mul = ['×4', '×6', '×8'];
    for (i = 0; i < 4; i++) m1.push(T(cx[i], 108, d[i], 22, BLUE));
    for (i = 0; i < 3; i++) {
      m1.push(['p', 'M' + (cx[i] + 14) + ' 108 H' + (cx[i + 1] - 16) + ' M' + (cx[i + 1] - 22) + ' 103 L' + (cx[i + 1] - 16) + ' 108 L' + (cx[i + 1] - 22) + ' 113', RED, 'none', 2]);
      m1.push(T((cx[i] + cx[i + 1]) / 2, 92, mul[i], 13, RED));
    }
    var m2 = [];
    for (i = 4; i < 7; i++) {
      m2.push(['r', 22 + 66 * i, 30, 60, 40, ORG, TO, 2]);
      m2.push(T(cx[i], 108, '0', 22, ORG));
    }
    m2.push(T(382, 130, '10 ∣ n!!', 14, ORG));
    m2.push(['p', 'M' + (cx[0] - 12) + ' 124 V131 H' + (cx[3] + 12) + ' V124', GRN, 'none', 3]);
    m2.push(T(150, 150, '2+8+8+4=22', 14, GRN));
    m2.push(['p', 'M215 150 H378 M370 144 L378 150 L370 156', GRN, 'none', 2]);
    m2.push(['c', 400, 150, 17, GRN, TG, 3]);
    m2.push(T(400, 151, '2', 20, GRN));
    window.GFIELDAnnualInk.add(2022, 17, {
      prompt: ['짝수 이중 팩토리얼 합의 일의 자리', 'Find the last digit of a sum of even double factorials.', '求偶数双阶乘之和的个位数字。'],
      base: base,
      steps: [
        { marks: m1, math: ['2→8→48→384; ', '2, 8, 8, 4 (mod 10)'] },
        { marks: m2, math: ['10!!=10·k; ', '22→2'] }
      ]
    });
  })();

  /* ---------- 18 ---------- */
  (function () {
    function X(x) { return 150 + 18 * (x + 4); }
    function Y(y) { return 162 - 18 * (y + 2); }
    function P(a, b) { return X(a) + ' ' + Y(b); }
    var pts = [[-3, 0], [2, 0], [5, 4], [0, 4]], base = [], i;
    for (i = 0; i < 4; i++) base.push(['c', X(pts[i][0]), Y(pts[i][1]), 4, LINE, LINE, 2]);
    base.push(T(122, 132, '(−3, 0)', 13));
    base.push(T(292, 144, '(2, 0)', 13));
    base.push(T(358, 54, '(5, 4)', 13));
    base.push(T(185, 38, '(0, 4)', 13));
    var rh = 'M' + P(-3, 0) + ' L' + P(2, 0) + ' L' + P(5, 4) + ' L' + P(0, 4) + ' Z';
    var rect = 'M' + P(6, 2) + ' L' + P(4, 6) + ' L' + P(-4, 2) + ' L' + P(-2, -2) + ' Z';
    var tri = [
      [[-4, 2], [-3, 0], [0, 4]], [[-2, -2], [-3, 0], [2, 0]],
      [[6, 2], [2, 0], [5, 4]], [[4, 6], [5, 4], [0, 4]]
    ];
    var m2 = [['p', rect, BLUE, 'none', 3]];
    for (i = 0; i < 4; i++) {
      m2.push(['p', 'M' + P(tri[i][0][0], tri[i][0][1]) + ' L' + P(tri[i][1][0], tri[i][1][1]) + ' L' + P(tri[i][2][0], tri[i][2][1]) + ' Z', ORG, TO, 2]);
    }
    m2.push(T(430, 125, '2·20=40', 15, BLUE));
    window.GFIELDAnnualInk.add(2022, 18, {
      prompt: ['네 변의 중점으로 직사각형의 넓이 구하기', 'The four side midpoints are given; find the rectangle’s area.', '已知矩形四边中点，求矩形面积。'],
      base: base,
      steps: [
        { marks: [
            ['p', rh, GRN, TG, 3],
            ['p', 'M' + P(0, 4) + ' L' + P(0, 0), RED, 'none', 2],
            ['p', 'M' + (X(0) + 7) + ' ' + Y(0) + ' V' + (Y(0) - 7) + ' H' + X(0), RED, 'none', 1],
            T(213, 143, '5', 16, GRN), T(234, 92, '4', 16, RED),
            T(430, 70, '5·4=20', 15, GRN)
          ], math: ['a=5, h=4', 'S=5·4=20'] },
        { marks: m2, math: ['4 ·', ['1', '8'], '=', ['1', '2']] }
      ]
    });
  })();

  /* ---------- 19 ---------- */
  (function () {
    function X(i) { return 60 + 55 * i; }
    var cnt = [2, 2, 4, 5, 2, 3, 1, 1], base = [], i, k;
    base.push(['p', 'M40 130 H470', LINE, 'none', 2]);
    for (i = 0; i < 8; i++) {
      base.push(['p', 'M' + X(i) + ' 130 V135', LINE, 'none', 2]);
      base.push(T(X(i), 148, String(65 + 5 * i), 14));
      for (k = 0; k < cnt[i]; k++) base.push(['c', X(i), 122 - 14 * k, 6, LINE, LINE, 1]);
    }
    var m2 = [];
    for (i = 4; i < 8; i++) for (k = 0; k < cnt[i]; k++) m2.push(['c', X(i), 122 - 14 * k, 6, GRN, GRN, 1]);
    m2.push(['p', 'M268 42 V36 H458 V42', GRN, 'none', 3]);
    m2.push(T(365, 24, '≥85 : 7', 14, GRN));
    m2.push(T(405, 68, ['필요 11', 'need 11', '需要 11'], 14, RED));
    var m3 = [], j, ys = [108, 94, 80, 66];
    for (j = 0; j < 4; j++) {
      m3.push(['p', 'M233 ' + ys[j] + ' L273 ' + (ys[j] - 14), ORG, 'none', 2]);
      m3.push(['c', X(4), ys[j] - 14, 6, ORG, ORG, 1]);
    }
    m3.push(T(252, 28, '+5', 15, ORG));
    m3.push(T(420, 100, '7+4=11', 14, ORG));
    window.GFIELDAnnualInk.add(2022, 19, {
      prompt: ['중앙값 85가 되도록 점수를 올려야 하는 최소 학생 수', 'Find the fewest students who need +5 so the median reaches 85.', '求使中位数达到 85 所需加分的最少人数。'],
      base: base,
      steps: [
        { marks: [
            ['r', 45, 34, 207, 96, BLUE, TB, 2], T(100, 50, '≤85', 14, BLUE),
            ['c', X(3), 108, 9, RED, 'none', 2], ['c', X(3), 94, 9, RED, 'none', 2],
            T(X(3), 46, '#10, #11', 12, RED)
          ], math: ['#10, #11 ≤ 85 → ', '#10=#11=85'] },
        { marks: m2, math: ['#10 … #20; ', 'n(≥85) ≥ 11'] },
        { marks: m3, math: ['80+5=85', '7+4=11'] }
      ]
    });
  })();

  /* ---------- 20 ---------- */
  (function () {
    var cx = [200, 250, 300], cy = [45, 95, 145], base = [], r, c;
    for (r = 0; r < 3; r++) for (c = 0; c < 3; c++) base.push(['r', 175 + 50 * c, 20 + 50 * r, 50, 50, LINE, 'none', 2]);
    base.push(T(200, 45, '−2', 20)); base.push(T(250, 45, '9', 20)); base.push(T(300, 45, '5', 20));
    base.push(T(300, 95, '−1', 20));
    base.push(T(90, 40, ['x는 다른 빈칸보다 큼', 'x > other blanks', 'x 大于其他空格'], 13));
    base.push(T(190, 145, 'x', 20)); base.push(T(300, 145, '8', 20));
    window.GFIELDAnnualInk.add(2022, 20, {
      prompt: ['행과 열의 합이 모두 같고 x가 가장 큰 빈칸일 때 x의 최솟값', 'Equal row and column sums, with x the largest blank: find the least x.', '各行各列之和相等，且 x 是最大的空格，求 x 的最小值。'],
      base: base,
      steps: [
        { marks: [
            ['p', 'M332 24 H338 V66 H332', RED, 'none', 3], T(358, 45, '12', 18, RED),
            ['r', 175, 70, 50, 100, BLUE, TB, 3],
            ['p', 'M168 72 H162 V168 H168', BLUE, 'none', 3], T(90, 120, '?+x=14', 16, BLUE)
          ], math: ['−2+9+5=12; ', '?+x=14'] },
        { marks: [
            ['c', 190, 145, 16, GRN, 'none', 3], T(214, 145, '=8', 16, GRN),
            T(200, 95, '6', 20, GRN), T(90, 146, 'x>7', 16, GRN)
          ], math: ['x>7 → x=8', '14−8=6'] },
        { marks: [
            T(250, 95, '7', 20, ORG), T(250, 145, '−4', 20, ORG),
            ['p', 'M332 74 H338 V116 H332', RED, 'none', 3], T(358, 95, '12', 18, RED),
            ['p', 'M332 124 H338 V166 H332', RED, 'none', 3], T(358, 145, '12', 18, RED)
          ], math: ['6+m−1=12 → m=7; ', '8+n+8=12 → n=−4'] }
      ]
    });
  })();
})();

(function () {
  var Y = 2022;
  function add(n, o) { window.GFIELDAnnualInk.add(Y, n, o); }
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 15, c || '#233a4d']; }
  function P(d, s, f, w) { return ['p', d, s || '#344b60', f || 'none', w || 2]; }
  function R(x, y, w, h, s, f, lw) { return ['r', x, y, w, h, s || '#344b60', f || 'none', lw || 2]; }
  function C(x, y, r, s, f, lw) { return ['c', x, y, r, s || '#344b60', f || 'none', lw || 2]; }
  function E(x, y, rx, ry, s, f, lw) { return ['e', x, y, rx, ry, s || '#344b60', f || 'none', lw || 2]; }
  function seg(x1, y1, x2, y2, o) {
    o = o || 0;
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    return 'M' + (x1 + ux * o).toFixed(1) + ',' + (y1 + uy * o).toFixed(1) + ' L' + (x2 - ux * o).toFixed(1) + ',' + (y2 - uy * o).toFixed(1);
  }
  function dash(x1, y1, x2, y2, n, col) {
    var d = '';
    for (var i = 0; i < n; i++) {
      var a = (2 * i) / (2 * n - 1), b = (2 * i + 1) / (2 * n - 1);
      d += 'M' + (x1 + (x2 - x1) * a).toFixed(1) + ',' + (y1 + (y2 - y1) * a).toFixed(1) +
        ' L' + (x1 + (x2 - x1) * b).toFixed(1) + ',' + (y1 + (y2 - y1) * b).toFixed(1) + ' ';
    }
    return P(d, col || '#344b60', 'none', 1.6);
  }
  function tri(cx, cy, s, col) {
    return P('M' + cx + ',' + (cy - s) + ' L' + (cx + s) + ',' + (cy + s * 0.8) + ' L' + (cx - s) + ',' + (cy + s * 0.8) + ' Z', col || '#c2410c', 'none', 2);
  }

  /* ---------------- 21 ---------------- */
  (function () {
    var base = [T(22, 60, 'S', 15), T(22, 128, 'C', 15)];
    var i;
    for (i = 0; i < 30; i++) {
      base.push(R(40 + 14 * i, 50, 14, 20, '#8aa0b3', 'none', 1));
      base.push(R(40 + 14 * i, 118, 14, 20, '#8aa0b3', 'none', 1));
    }
    base.push(P('M320,44 L320,76', '#344b60', 'none', 3));
    base.push(P('M208,112 L208,144', '#344b60', 'none', 3));
    base.push(T(180, 88, '20', 13), T(390, 88, '10', 13));
    base.push(T(124, 154, '12', 13), T(334, 154, '18', 13));
    var m1 = [], m2 = [], m3 = [];
    for (i = 0; i < 30; i++) {
      if (i < 15 || i >= 20) m1.push(R(40 + 14 * i, 50, 14, 20, '#2b8a3e', '#a9dfbf', 1));
    }
    m1.push(T(145, 38, '15', 14, '#2b8a3e'), T(390, 38, '10', 14, '#2b8a3e'));
    m1.push(T(476, 60, '25', 14, '#2b8a3e'), T(476, 128, '25', 14, '#2b8a3e'));
    for (i = 0; i < 30; i++) {
      if (i < 8 || (i >= 12 && i < 29)) m2.push(R(40 + 14 * i, 118, 14, 20, '#c2410c', '#f9c9a0', 1));
    }
    m2.push(T(96, 108, '≤ 8', 14, '#c2410c'), T(327, 108, '≤ 17', 14, '#c2410c'));
    m3.push(R(40, 114, 14 * 8, 28, '#2f6fb0', 'none', 2));
    m3.push(R(40 + 14 * 12, 114, 14 * 17, 28, '#2b8a3e', 'none', 3));
    m3.push(T(383, 168, '9', 18, '#2b8a3e'));
    add(21, {
      prompt: ['후반에 캔디스가 전반보다 몇 골 더 넣었는지 구하라', 'How many more baskets did Candace make late than early?', '求坎迪斯下半场比上半场多投进几球'],
      base: base,
      steps: [
        { marks: m1, math: ['15 + 10 = 25'] },
        { marks: m2, math: ['8 + 17 = 25'] },
        { marks: m3, math: ['17 − 8 = 9'] }
      ]
    });
  })();

  /* ---------------- 22 ---------------- */
  (function () {
    function X(i) { return 40 + 70 * i; }
    var base = [P('M40,90 L460,90', '#344b60', 'none', 2.5)];
    var i;
    for (i = 0; i <= 6; i++) {
      base.push(C(X(i), 90, 5, '#344b60', '#ffffff', 2));
      base.push(T(X(i), 114, String(i), 13));
    }
    base.push(R(20, 44, 40, 16, '#2f6fb0', '#dbeafe', 2));
    base.push(T(40, 52, ['버스', 'bus', '公交'], 10, '#2f6fb0'));
    base.push(C(250, 135, 8, '#c2410c', '#ffe8d6', 2));
    base.push(T(250, 135, 'Z', 11, '#c2410c'));
    var bt = [2, 5, 8, 11, 14, 17];
    var m1 = [], m2 = [], m3 = [];
    for (i = 0; i < 6; i++) {
      m1.push(P('M' + X(i) + ',86 Q' + (X(i) + 35) + ',70 ' + X(i + 1) + ',86', '#2f6fb0', 'none', 2));
      m1.push(T(X(i + 1), 62, String(bt[i]), 15, '#2f6fb0'));
    }
    m2.push(P('M250,94 Q285,106 320,94', '#c2410c', 'none', 2.5));
    m2.push(P('M320,94 Q355,106 390,94', '#c2410c', 'none', 2.5));
    m2.push(T(320, 135, '5', 15, '#c2410c'), T(390, 135, '10', 15, '#c2410c'));
    m2.push(E(250, 62, 15, 11, '#d9480f', 'none', 2), E(320, 62, 16, 11, '#d9480f', 'none', 2));
    m3.push(P('M390,94 Q425,106 460,94', '#c2410c', 'none', 2.5));
    m3.push(T(460, 135, '15', 15, '#c2410c'));
    m3.push(C(460, 90, 11, '#2b8a3e', 'none', 2.5));
    m3.push(E(460, 62, 17, 11, '#2b8a3e', 'none', 2.5));
    m3.push(E(460, 158, 18, 11, '#2b8a3e', 'none', 2.5));
    m3.push(T(460, 158, '17', 17, '#2b8a3e'));
    add(22, {
      prompt: ['지아가 버스에 올라타는 때는 몇 분 뒤인가', 'At what minute does Zia get on the bus?', '小芝在第几分钟上车'],
      base: base,
      steps: [
        { marks: m1, math: ['t = 3k − 1'] },
        { marks: m2, math: ['5 < 8 , 10 < 11'] },
        { marks: m3, math: ['15 → 17'] }
      ]
    });
  })();

  /* ---------------- 23 ---------------- */
  (function () {
    var gx = 70, gy = 30, i, j;
    function cx(c) { return gx + 20 + 40 * c; }
    function cy(r) { return gy + 20 + 40 * r; }
    var base = [];
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) base.push(R(gx + 40 * j, gy + 40 * i, 40, 40, '#344b60', 'none', 2));
    var m1 = [
      P('M70,30 L190,150', '#d33', 'none', 2),
      P('M90,130 L170,130', '#2f6fb0', 'none', 2),
      C(170, 130, 9, '#d9480f', 'none', 2.5),
      T(206, 130, '✕', 16, '#d9480f')
    ];
    var m2 = [R(70, 70, 120, 40, '#e0a800', '#fff2cc', 1.5)];
    for (j = 0; j < 3; j++) { m2.push(tri(cx(j), cy(0), 11)); m2.push(C(cx(j), cy(2), 11, '#2f6fb0', 'none', 2)); }
    var pats = ['TTC', 'TCT', 'CTT', 'CCT', 'CTC', 'TCC'];
    for (i = 0; i < 6; i++) {
      var x0 = i < 3 ? 250 : 370, y0 = 40 + 40 * (i % 3);
      for (j = 0; j < 3; j++) {
        m2.push(R(x0 + 24 * j, y0, 24, 24, '#8aa0b3', 'none', 1.5));
        m2.push(T(x0 + 24 * j + 12, y0 + 13, pats[i].charAt(j) === 'T' ? '△' : '○', 14, pats[i].charAt(j) === 'T' ? '#c2410c' : '#2f6fb0'));
      }
    }
    var m3 = [R(70, 70, 120, 40, '#d33', 'none', 3)];
    for (j = 0; j < 3; j++) m3.push(tri(cx(j), cy(1), 11));
    m3.push(T(130, 164, '2 × 3 = 6', 13, '#2b8a3e'));
    m3.push(T(350, 162, '42 + 42 = 84', 14, '#2b8a3e'));
    add(23, {
      prompt: ['△ 한 줄과 ○ 한 줄이 함께 생기는 채우기의 수는?', 'Count 3×3 fillings with a full △ line and a full ○ line.', '数3×3填法中既有△成线又有○成线的个数'],
      base: base,
      steps: [
        { marks: m1, math: ['R ∥ R  or  C ∥ C'] },
        { marks: m2, math: ['3 · 2 · 6 = 36'] },
        { marks: m3, math: ['(36 + 6) · 2 = 84'] }
      ]
    });
  })();

  /* ---------------- 24 ---------------- */
  (function () {
    var A = [73, 14], B = [117, 46], Cc = [172, 46], D = [237, 134], Ee = [204, 167], F = [172, 115], G = [117, 115], H = [40, 58], J = [84, 91], I = [205, 91];
    var base = [
      P('M73,14 L117,46 L172,46 L237,134 L204,167 L172,115 L117,115 L40,58 Z', '#344b60', 'none', 2),
      dash(117, 46, 117, 115, 7), dash(172, 46, 172, 115, 7), dash(117, 46, 84, 91, 6), dash(172, 115, 205, 91, 5),
      P('M87,93 L90,90 L86,88', '#344b60', 'none', 1.2),
      P('M203,88 L199,90 L202,93', '#344b60', 'none', 1.2),
      T(60, 16, 'A', 13), T(112, 36, 'B', 13), T(178, 36, 'C', 13), T(248, 134, 'D', 13),
      T(218, 166, 'E', 13), T(162, 127, 'F', 13), T(112, 126, 'G', 13), T(28, 62, 'H', 13),
      T(217, 86, 'I', 13), T(76, 100, 'J', 13),
      T(42, 25, '8', 13, '#c2410c'), T(176, 149, '8', 13, '#c2410c'), T(56, 96, '14', 13, '#c2410c')
    ];
    var m1 = [
      P('M117,46 L84,91 L117,115 Z', '#2f6fb0', '#cfe8ff', 1.5),
      P('M172,46 L172,115 L205,91 Z', '#2f6fb0', '#cfe8ff', 1.5),
      P('M40,58 L84,91', '#d9480f', 'none', 4),
      T(52, 84, '8', 14, '#d9480f'),
      C(A[0], A[1], 6, '#e67700', 'none', 2), C(Cc[0], Cc[1], 6, '#e67700', 'none', 2),
      C(Ee[0], Ee[1], 6, '#0c8599', 'none', 2), C(G[0], G[1], 6, '#0c8599', 'none', 2),
      C(H[0], H[1], 6, '#7048e8', 'none', 2), C(I[0], I[1], 6, '#7048e8', 'none', 2),
      C(D[0], D[1], 6, '#862e9c', 'none', 2), C(J[0], J[1], 6, '#862e9c', 'none', 2)
    ];
    var m2 = [
      P('M84,91 L117,115', '#2b8a3e', 'none', 4),
      T(90, 62, '8', 14, '#2b8a3e'), T(98, 116, '6', 14, '#2b8a3e'),
      P('M290,150 L350,150 L290,70 Z', '#344b60', '#ffe8a3', 2),
      P('M298,150 L298,142 L290,142', '#344b60', 'none', 1.5),
      T(278, 110, '8', 15, '#2b8a3e'), T(320, 163, '6', 15, '#2b8a3e'),
      T(308, 131, '24', 15, '#c2410c')
    ];
    var m3 = [
      P('M117,46 L172,46 L172,115 L117,115 Z', '#d6336c', '#ffd6e0', 1.5),
      T(144, 37, '8', 14, '#d6336c'),
      P('M390,110 L450,110 L390,30 Z', '#344b60', 'none', 2),
      P('M290,150 L390,110', '#344b60', 'none', 2),
      P('M350,150 L450,110', '#344b60', 'none', 2),
      P('M290,70 L390,30', '#344b60', 'none', 2),
      T(334, 42, '8', 15, '#d6336c'),
      T(425, 150, '192', 18, '#2b8a3e')
    ];
    add(24, {
      prompt: ['전개도를 접어 만든 삼각기둥의 부피를 구하라', 'Fold the net and find the volume of the prism.', '把展开图折成三棱柱,求体积'],
      base: base,
      steps: [
        { marks: m1, math: ['HJ = 8'] },
        { marks: m2, math: ['A =', ['8 · 6', '2'], '= 24'] },
        { marks: m3, math: ['24 × 8 = 192'] }
      ]
    });
  })();

  /* ---------------- 25 ---------------- */
  (function () {
    var N = { S: [70, 45], a: [210, 45], b: [70, 145], c: [210, 145] };
    var names = ['S', 'a', 'b', 'c'], i, j;
    var base = [];
    for (i = 0; i < 4; i++) for (j = i + 1; j < 4; j++) {
      base.push(P(seg(N[names[i]][0], N[names[i]][1], N[names[j]][0], N[names[j]][1], 14), '#aab8c5', 'none', 1.5));
    }
    for (i = 0; i < 4; i++) {
      base.push(C(N[names[i]][0], N[names[i]][1], 14, '#344b60', '#ffffff', 2));
      base.push(T(N[names[i]][0], N[names[i]][1], names[i], 15));
    }
    function tx(k) { return 272 + 52 * k; }
    var m1 = [], m2 = [], m3 = [];
    var tg = ['a', 'b', 'c'];
    for (i = 0; i < 3; i++) m1.push(P(seg(N.S[0], N.S[1], N[tg[i]][0], N[tg[i]][1], 16), '#e67700', 'none', 4));
    for (i = 0; i <= 4; i++) m1.push(T(tx(i), 20, String(i), 13, '#556677'));
    for (i = 1; i <= 4; i++) m1.push(T(tx(i), 40, '×3', 13, '#e67700'));
    m1.push(C(tx(0), 60, 6, '#e67700', '#ffd8a8', 2));
    m1.push(T(248, 60, 'S', 14), T(240, 130, '≠S', 14));
    m2.push(C(70, 45, 19, '#d33', 'none', 2.5));
    m2.push(P('M85,36 Q140,20 195,36', '#d33', 'none', 2.5));
    m2.push(P('M272,60 L324,130 L376,60 L428,130 L480,60', '#d33', 'none', 2.5));
    var rp = [[272, 60], [324, 130], [376, 60], [428, 130], [480, 60]];
    for (i = 0; i < 5; i++) m2.push(C(rp[i][0], rp[i][1], 4, '#d33', '#d33', 1));
    m2.push(T(376, 84, '1', 14, '#d33'), T(480, 84, '1', 14, '#d33'));
    m3.push(P(seg(70, 45, 210, 45, 16), '#2b8a3e', 'none', 3.5));
    m3.push(P(seg(210, 45, 210, 145, 16), '#2b8a3e', 'none', 3.5));
    m3.push(P(seg(210, 145, 70, 145, 16), '#2b8a3e', 'none', 3.5));
    m3.push(P(seg(70, 145, 70, 45, 16), '#2b8a3e', 'none', 3.5));
    m3.push(P('M272,60 L324,145 L376,118 L428,145 L480,60', '#2b8a3e', 'none', 2.5));
    var gp = [[324, 145], [376, 118], [428, 145]];
    for (i = 0; i < 3; i++) m3.push(C(gp[i][0], gp[i][1], 4, '#2b8a3e', '#2b8a3e', 1));
    m3.push(T(324, 162, '3', 14, '#2b8a3e'), T(376, 138, '2', 14, '#2b8a3e'), T(428, 162, '2', 14, '#2b8a3e'));
    add(25, {
      prompt: ['귀뚜라미가 4번 뛴 뒤 출발한 잎에 있을 확률은?', 'What is the chance the cricket is on its start leaf after 4 hops?', '蟋蟀跳4次后回到起始叶子的概率是多少'],
      base: base,
      steps: [
        { marks: m1, math: ['3⁴ = 81'] },
        { marks: m2, math: ['3 · 1 · 3 · 1 = 9'] },
        { marks: m3, math: ['9 + 12 =', ['21', '81'], '=', ['7', '27']] }
      ]
    });
  })();
})();
