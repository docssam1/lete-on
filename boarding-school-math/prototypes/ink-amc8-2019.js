// GFIELD · AMC 8 2019 · handwritten solutions
(function () {
  var T = function (x, y, l, s, c) { return ['t', x, y, l, s || 17, c || '#233a4d']; };
  var L = function (x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c || '#344b60', 'none', w || 2]; };
  var F = function (x, y, n, d, s, c) {
    s = s || 14;
    var h = 4 + String(Math.max(String(n).length, String(d).length)) * 4;
    return [T(x, y - 9, n, s, c), L(x - h, y, x + h, y, c || '#233a4d', 1.5), T(x, y + 10, d, s, c)];
  };
  var cat = function (a) { return a.reduce(function (r, e) { return r.concat(e); }, []); };
  var BL = '#2f6fb0', GR = '#2a9d5c', RD = '#d64545', OR = '#e08a1e', GY = '#9aa7b3';
  var add = window.GFIELDAnnualInk.add;

  /* ---------- 1 ---------- */
  (function () {
    var x0 = 20, cw = 14, base = [];
    for (var i = 0; i < 30; i++) base.push(['r', x0 + i * cw, 60, cw, 24, GY, 'none', 1]);
    base.push(['r', x0, 60, 30 * cw, 24, '#344b60', 'none', 2]);
    base.push(T(230, 42, '$30', 17));
    base.push(T(x0 + 30 * cw, 98, '30', 13));
    base.push(T(130, 160, ['샌드위치 $4.50', 'Sandwich $4.50', '三明治 $4.50'], 14));
    base.push(T(350, 160, ['음료 $1.00', 'Drink $1.00', '饮料 $1.00'], 14));
    var s1 = [['r', x0, 60, 27 * cw, 24, BL, 'rgba(47,111,176,0.3)', 2]];
    [4.5, 9, 13.5, 18, 22.5, 27].forEach(function (v) {
      s1.push(L(x0 + v * cw, 54, x0 + v * cw, 90, BL, 3));
      s1.push(T(x0 + v * cw, 112, String(v), 13, BL));
    });
    s1.push(L(461, 50, 461, 94, RD, 3));
    s1.push(T(461, 40, '31.5', 14, RD));
    for (var k = 0; k < 6; k++) s1.push(['c', 130 + 26 * k, 135, 9, BL, 'rgba(47,111,176,0.5)', 2]);
    s1.push(T(380, 135, '6', 20, BL));
    var s2 = [['r', x0 + 27 * cw, 60, 3 * cw, 24, GR, 'rgba(42,157,92,0.4)', 2], T(419, 44, '+3', 15, GR)];
    for (var m = 6; m < 9; m++) s2.push(['c', 130 + 26 * m, 135, 9, GR, 'rgba(42,157,92,0.5)', 2]);
    s2.push(T(445, 135, '= 9', 20, GR));
    add(2019, 1, {
      prompt: ['4.50달러 샌드위치를 최대한 사고 남은 돈으로 1달러 음료를 산다. 모두 몇 개?', 'Buy as many sandwiches as possible, then spend the rest on drinks. How many items in all?', '先尽量多买三明治,余款买饮料,一共买几件?'],
      base: base,
      steps: [{ marks: s1, math: ['6×4.5=27 < 30 < 31.5'] }, { marks: s2, math: ['30−27=3,  6+3=9'] }]
    });
  })();

  /* ---------- 2 ---------- */
  (function () {
    var base = [
      ['r', 100, 14, 195, 130, '#344b60', 'none', 2],
      L(230, 14, 230, 144), L(100, 79, 230, 79),
      T(91, 18, 'D', 15), T(304, 18, 'C', 15), T(91, 140, 'A', 15), T(304, 140, 'B', 15),
      T(262, 28, '5', 16)
    ];
    var s1 = [
      ['r', 100, 14, 130, 130, BL, 'rgba(47,111,176,0.12)', 1],
      L(76, 14, 76, 144, BL, 2), L(70, 14, 82, 14, BL, 2), L(70, 79, 82, 79, BL, 2), L(70, 144, 82, 144, BL, 2),
      T(60, 46, '5', 16, BL), T(60, 112, '5', 16, BL), T(30, 79, '10', 18, BL)
    ];
    var s2 = [
      ['r', 230, 14, 65, 130, GR, 'rgba(42,157,92,0.18)', 2],
      L(316, 14, 316, 144, GR, 2), L(310, 14, 322, 14, GR, 2), L(310, 144, 322, 144, GR, 2),
      T(340, 79, '10', 18, GR),
      T(165, 132, '10', 16, OR), T(262, 132, '5', 16, OR),
      L(100, 152, 295, 152, OR, 2), L(100, 147, 100, 157, OR, 2), L(295, 147, 295, 157, OR, 2),
      T(198, 164, '15', 18, OR),
      T(405, 100, '150', 24, RD), T(405, 124, 'ft²', 15, RD)
    ];
    add(2019, 2, {
      prompt: ['같은 직사각형 3개로 ABCD를 만들었다. 짧은 변이 5피트일 때 ABCD의 넓이는?', 'Three equal rectangles form ABCD, and each short side is 5 ft. Find the area of ABCD.', '三个相同的长方形拼成ABCD,短边为5英尺,求ABCD的面积。'],
      base: base,
      steps: [{ marks: s1, math: ['5+5=10'] }, { marks: s2, math: ['10+5=15,  15·10=150'] }]
    });
  })();

  /* ---------- 3 ---------- */
  (function () {
    var X = function (v) { return 40 + (v - 1.2) * 2100; };
    var base = cat([F(100, 28, '15', '11', 15), F(250, 28, '19', '15', 15), F(400, 28, '17', '13', 15)]);
    base.push(L(40, 85, 465, 85, '#344b60', 2));
    [1.2, 1.25, 1.3, 1.35, 1.4].forEach(function (v) {
      base.push(L(X(v), 80, X(v), 90, '#344b60', 2));
      base.push(T(X(v), 102, v.toFixed(2).replace(/0$/, ''), 12));
    });
    var vals = [[19, 15, 180], [17, 13, 266], [15, 11, 384]];
    var s1 = [L(40, 140, 465, 140, BL, 2)];
    [0.2, 0.25, 0.3, 0.35, 0.4].forEach(function (v) {
      s1.push(L(X(v + 1), 135, X(v + 1), 145, BL, 2));
    });
    vals.forEach(function (d) {
      s1.push(['c', d[2], 85, 5, RD, RD, 2]);
      s1.push(['p', 'M' + d[2] + ' 91L' + d[2] + ' 134', RD, 'none', 1.5]);
      s1.push(['c', d[2], 140, 5, BL, BL, 2]);
      s1 = s1.concat(F(d[2], 160, '4', String(d[1]), 13, BL));
    });
    s1.push(T(445, 118, '−1', 16, RD));
    var s2 = [];
    vals.forEach(function (d, i) {
      s2.push(T(d[2], 68, String(i + 1), 17, GR));
      s2.push(T(d[2] + 14, 118, String(i + 1), 17, GR));
    });
    s2.push(['p', 'M180 54L384 54', GR, 'none', 2]);
    s2.push(['p', 'M376 49L384 54L376 59', GR, 'none', 2]);
    add(2019, 3, {
      prompt: ['세 분수 15/11, 19/15, 17/13을 작은 것부터 순서대로 놓아라.', 'Put the three fractions 15/11, 19/15 and 17/13 in order from least to greatest.', '把三个分数15/11、19/15、17/13按从小到大排序。'],
      base: base,
      steps: [
        { marks: s1, math: [['15', '11'], '−1=', ['4', '11']] },
        { marks: s2, math: [['4', '15'], '<', ['4', '13'], '<', ['4', '11']] }
      ]
    });
  })();

  /* ---------- 4 ---------- */
  (function () {
    var A = [94, 90], B = [250, 155], C = [406, 90], D = [250, 25];
    var base = [
      ['p', 'M94 90L250 25L406 90L250 155Z', '#344b60', 'none', 2],
      ['p', 'M94 90L406 90', '#344b60', 'none', 1.5],
      T(80, 90, 'A', 15), T(250, 12, 'D', 15), T(420, 90, 'C', 15), T(250, 168, 'B', 15),
      T(430, 36, '52 m', 15), T(330, 78, 'AC=24', 14)
    ];
    var s1 = [
      ['c', 250, 90, 4, RD, RD, 2], T(262, 102, 'M', 14, RD),
      ['p', 'M250 25L250 155', GY, 'none', 1.5],
      ['p', 'M250 80L260 80L260 90', RD, 'none', 1.5],
      T(172, 78, '12', 14, BL),
      T(152, 125, '13', 15, GR), T(348, 125, '13', 15, GR), T(352, 44, '13', 15, GR), T(148, 44, '13', 15, GR)
    ];
    var s2 = [
      ['p', 'M94 90L250 155L250 90Z', OR, 'rgba(224,138,30,0.25)', 2],
      T(264, 128, 'BM', 14, OR), T(210, 108, '12', 14, OR),
      T(238, 140, '5', 16, OR)
    ];
    var s3 = [
      ['p', 'M250 25L250 155', RD, 'none', 2],
      T(236, 55, '10', 17, RD),
      ['p', 'M94 25L406 25L406 155L94 155Z', BL, 'none', 1.5],
      T(438, 150, '120 m²', 17, BL)
    ];
    add(2019, 4, {
      prompt: ['둘레 52 m, 대각선 AC=24 m인 마름모 ABCD의 넓이를 구하라.', 'Rhombus ABCD has perimeter 52 m and diagonal AC = 24 m. Find its area.', '菱形ABCD周长52米,对角线AC=24米,求其面积。'],
      base: base,
      steps: [
        { marks: s1, math: ['52÷4=13,  AM=12'] },
        { marks: s2, math: ['BM²=169−144=25,  BD=10'] },
        { marks: s3, math: ['24·10÷2=120'] }
      ]
    });
  })();

  /* ---------- 5 ---------- */
  (function () {
    var X = function (u) { return 60 + 30 * u; }, Y = function (r) { return 150 - 25 * r; };
    var base = [];
    for (var i = 1; i <= 10; i++) base.push(L(X(i), 25, X(i), 150, '#d3dae0', 1));
    for (var j = 1; j <= 5; j++) base.push(L(60, Y(j), 360, Y(j), '#d3dae0', 1));
    base.push(L(60, 150, 375, 150, '#344b60', 2), L(60, 150, 60, 14, '#344b60', 2));
    base.push(['p', 'M368 145L376 150L368 155', '#344b60', 'none', 2], ['p', 'M55 22L60 14L65 22', '#344b60', 'none', 2]);
    base.push(T(28, 87, ['거리', 'd', '距离'], 14), T(215, 166, ['시간', 't', '时间'], 14));
    var s1 = [
      L(60, 150, 330, 25, GR, 3),
      T(150, 138, ['거북이', 'tortoise', '乌龟'], 14, GR),
      ['p', 'M120 122.2L180 122.2L180 94.4', GR, 'none', 1.5]
    ];
    var s2 = [
      ['p', 'M60 150L135 87.5L285 87.5L360 25', OR, 'none', 3],
      T(88, 76, ['빠름', 'fast', '快'], 13, OR),
      T(240, 104, ['휴식', 'rest', '休息'], 13, OR),
      T(345, 72, ['빠름', 'fast', '快'], 13, OR)
    ];
    var s3 = [
      L(330, 25, 330, 150, GR, 1.5), L(360, 25, 360, 150, OR, 1.5),
      ['c', 330, 25, 5, GR, GR, 2], ['c', 360, 25, 5, OR, OR, 2],
      T(330, 160, '9', 14, GR), T(360, 160, '10', 14, OR),
      T(285, 16, ['먼저', 'first', '先到'], 13, GR),
      T(430, 70, ['그래프 B', 'Graph B', '图 B'], 16, RD)
    ];
    add(2019, 5, {
      prompt: ['거북이는 일정한 속력, 토끼는 달리다 쉬고 다시 달린다. 맞는 거리-시간 그래프는?', 'Tortoise: steady pace. Hare: sprint, nap, sprint. Which distance–time graph fits, and who finishes first?', '乌龟匀速;兔子先跑、再睡、再跑。哪幅距离-时间图符合?谁先到?'],
      base: base,
      steps: [
        { marks: s1, math: ['d = vt'] },
        { marks: s2, math: ['d↑,  d = c,  d↑'] },
        { marks: s3, math: ['9 < 10'] }
      ]
    });
  })();
})();

(function () {
  var T = function (x, y, l, s, c) { return ['t', x, y, l, s || 17, c || '#233a4d']; };
  var D = '#344b60', RED = '#d9534f', BLU = '#2f6fd0', GRN = '#2e9a55', PUR = '#8a4fc7', ORG = '#e8891c';

  /* ---------- 6 : symmetry axes on 9x9 grid ---------- */
  (function () {
    var gx = function (i) { return 40 + 17 * i; }, gy = function (j) { return 18 + 17 * j; };
    var base = [['r', 40, 18, 136, 136, D, 'none', 2]];
    var i, j;
    for (i = 0; i < 9; i++) for (j = 0; j < 9; j++) {
      if (i === 4 && j === 4) base.push(['c', gx(i), gy(j), 3.8, D, D, 1]);
      else base.push(['c', gx(i), gy(j), 1.8, D, D, 1]);
    }
    base.push(T(117, 78, 'P', 13));
    base.push(T(300, 60, ['점 81개', '81 pts', '81 个点'], 16));
    base.push(T(300, 95, ['Q: 80개 중 하나', 'Q: 1 of 80', 'Q:80取1'], 15));
    var s1 = [
      ['p', 'M40 86 H176', RED, 'none', 2.5],
      ['p', 'M108 18 V154', BLU, 'none', 2.5],
      ['p', 'M40 18 L176 154', GRN, 'none', 2.5],
      ['p', 'M176 18 L40 154', PUR, 'none', 2.5],
      T(192, 86, '8', 16, RED)
    ];
    var s2 = [];
    for (i = 0; i < 9; i++) {
      if (i === 4) continue;
      s1.push(['c', gx(i), gy(4), 5.5, RED, 'none', 2]);
      s2.push(['c', gx(4), gy(i), 5.5, BLU, 'none', 2]);
      s2.push(['c', gx(i), gy(i), 5.5, GRN, 'none', 2]);
      s2.push(['c', gx(i), gy(8 - i), 5.5, PUR, 'none', 2]);
    }
    s2.push(T(300, 135, '4×8=32', 20, RED));
    window.GFIELDAnnualInk.add(2019, 6, {
      prompt: ['PQ가 대칭축이 되는 점 Q의 확률', 'Chance that line PQ is a symmetry axis', '直线PQ是对称轴的概率'],
      base: base,
      steps: [
        { marks: s1, math: ['9 − 1 = 8'] },
        { marks: s2, math: ['4 × 8 = 32', ',  ', ['32', '80'], '=', ['2', '5']] }
      ]
    });
  })();

  /* ---------- 7 : five test bar ---------- */
  (function () {
    var bx = function (i) { return 14 + 96 * i; };
    var base = [];
    var lab = ['76', '94', '87', '?', '?'], i;
    for (i = 0; i < 5; i++) {
      base.push(['r', bx(i), 40, 86, 60, D, 'none', 2]);
      base.push(T(bx(i) + 43, 56, lab[i], 18));
    }
    base.push(T(249, 160, ['평균 81', 'avg 81', '平均 81'], 15));
    var s1 = [
      ['p', 'M14 34 V28 H484 V34', BLU, 'none', 2],
      T(249, 17, '5×81=405', 15, BLU),
      ['p', 'M14 106 V112 H292 V106', GRN, 'none', 2],
      T(153, 128, '257', 17, GRN),
      ['p', 'M302 106 V112 H484 V106', RED, 'none', 2],
      T(393, 128, '148', 17, RED)
    ];
    var s2 = [
      ['r', 302, 40, 86, 60, BLU, '#cfe8ff', 2],
      T(345, 85, '100', 17, BLU),
      ['r', 398, 71.2, 86, 28.8, ORG, '#ffe0b3', 2],
      T(441, 89, '48', 17, ORG),
      ['p', 'M398 40 H484', BLU, 'none', 1.5]
    ];
    window.GFIELDAnnualInk.add(2019, 7, {
      prompt: ['평균 81을 위한 두 시험의 최저 점수', 'Lowest score on one of the last two tests', '最后两次考试中最低的一次分数'],
      base: base,
      steps: [
        { marks: s1, math: ['5×81 = 405', ',  ', '405 − 257 = 148'] },
        { marks: s2, math: ['148 − 100 = 48'] }
      ]
    });
  })();

  /* ---------- 8 : 100 marbles ---------- */
  (function () {
    var cx = function (i) { return 27 + 13 * i; }, cy = function (j) { return 24 + 13 * j; };
    var base = [['r', 20, 17, 130, 130, D, 'none', 2]];
    var i, j;
    for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) base.push(['c', cx(i), cy(j), 5.5, D, '#e8f0f7', 1.2]);
    base.push(T(420, 45, ['페드로 전체의 20%', 'Pedro 20% of all', '佩德罗 全部的20%'], 14));
    base.push(T(420, 85, ['에보니 남은 것의 10%', 'Ebony 10% of rest', '埃博尼 剩余的10%'], 14));
    base.push(T(420, 125, ['지미 남은 것의 25%', 'Jimmy 25% of rest', '吉米 剩余的25%'], 14));
    var C1 = '#f08a84', C2 = '#f2b45a', C3 = '#b08be0';
    var s1 = [], s2 = [];
    for (i = 0; i < 2; i++) for (j = 0; j < 10; j++) s1.push(['c', cx(i), cy(j), 5.5, D, C1, 1.2]);
    for (j = 0; j < 8; j++) s1.push(['c', cx(2), cy(j), 5.5, D, C2, 1.2]);
    for (j = 0; j < 10; j++) s2.push(['c', cx(3), cy(j), 5.5, D, C3, 1.2]);
    for (j = 0; j < 8; j++) s2.push(['c', cx(4), cy(j), 5.5, D, C3, 1.2]);
    s1.push(['c', 180, 45, 6, D, C1, 1.2], T(210, 45, '−20', 17, RED), T(262, 45, '80', 19),
      ['c', 180, 85, 6, D, C2, 1.2], T(210, 85, '−8', 17, ORG), T(262, 85, '72', 19));
    s2.push(['c', 180, 125, 6, D, C3, 1.2], T(210, 125, '−18', 17, PUR), T(262, 125, '54', 21, GRN));
    window.GFIELDAnnualInk.add(2019, 8, {
      prompt: ['세 번 나눠 준 뒤 남은 구슬의 비율', 'Share of marbles left after three gifts', '三次送出后剩余弹珠的百分比'],
      base: base,
      steps: [
        { marks: s1, math: ['100 − 20 = 80', ',  ', '80 − 8 = 72'] },
        { marks: s2, math: ['72 − 18 = 54', ',  ', ['54', '100'], '= 54%'] }
      ]
    });
  })();

  /* ---------- 9 : two cylinders ---------- */
  (function () {
    var base = [
      ['p', 'M83 34 V142 A27 9 0 0 0 137 142 V34', D, 'none', 2],
      ['e', 110, 34, 27, 9, D, 'none', 2],
      ['p', 'M83 34 H137', '#8a98a6', 'none', 1.5],
      T(110, 16, '6', 15),
      ['p', 'M70 34 V142 M66 34 H74 M66 142 H74', '#8a98a6', 'none', 1.5],
      T(56, 88, '12', 15),
      ['p', 'M276 88 V142 A54 9 0 0 0 384 142 V88', D, 'none', 2],
      ['e', 330, 88, 54, 9, D, 'none', 2],
      ['p', 'M276 88 H384', '#8a98a6', 'none', 1.5],
      T(330, 70, '12', 15),
      ['p', 'M262 88 V142 M258 88 H266 M258 142 H266', '#8a98a6', 'none', 1.5],
      T(248, 115, '6', 15)
    ];
    var s1 = [
      ['p', 'M110 34 H137', ORG, 'none', 3.5],
      ['p', 'M330 88 H384', ORG, 'none', 3.5],
      ['p', 'M110 34 V142', GRN, 'none', 2.5],
      ['p', 'M330 88 V142', GRN, 'none', 2.5],
      T(110, 164, 'r=3', 15, ORG), T(330, 164, 'r=6', 15, ORG)
    ];
    var s2 = [], k;
    for (k = 1; k <= 11; k++) s2.push(['p', 'M83 ' + (34 + 9 * k) + ' A27 9 0 0 0 137 ' + (34 + 9 * k), BLU, 'none', 1]);
    for (k = 1; k <= 5; k++) s2.push(['p', 'M276 ' + (88 + 9 * k) + ' A54 9 0 0 0 384 ' + (88 + 9 * k), BLU, 'none', 1]);
    s2.push(T(180, 84, '108π', 15, BLU), T(440, 115, '216π', 15, BLU), T(205, 138, '1 : 2', 20, RED));
    window.GFIELDAnnualInk.add(2019, 9, {
      prompt: ['두 원기둥 통조림의 부피 비', 'Volume ratio of the two cylinder cans', '两个圆柱罐头的体积之比'],
      base: base,
      steps: [
        { marks: s1, math: ['6÷2 = 3', ',  ', '12÷2 = 6'] },
        { marks: s2, math: ['V = π r² h', ',  ', '108π : 216π = 1 : 2'] }
      ]
    });
  })();

  /* ---------- 10 : bar chart ---------- */
  (function () {
    var X = function (v) { return 110 + 11 * v; }, Y = function (k) { return 42 + 26 * k; };
    var base = [], v, k;
    for (v = 0; v <= 28; v += 4) {
      base.push(['p', 'M' + X(v) + ' 26 V156', '#cbd5de', 'none', 1]);
      base.push(T(X(v), 165, String(v), 11, '#566a7d'));
    }
    var vals = [20, 26, 16, 22, 16];
    var days = [['월', 'Mon', '周一'], ['화', 'Tue', '周二'], ['수', 'Wed', '周三'], ['목', 'Thu', '周四'], ['금', 'Fri', '周五']];
    for (k = 0; k < 5; k++) {
      base.push(['r', X(0), Y(k) - 8, 11 * vals[k], 16, '#3d3da8', '#5757d1', 1.5]);
      base.push(T(62, Y(k), days[k], 13));
    }
    base.push(T(230, 14, ['수요일 정정값: 21', 'Wednesday corrected: 21', '周三更正为21'], 13, GRN));
    var s1 = [
      ['r', X(16), Y(2) - 8, 55, 16, D, '#6cc080', 1.5],
      ['p', 'M' + X(20) + ' 26 V156', RED, 'none', 2.5],
      ['p', 'M' + X(21) + ' 26 V156', GRN, 'none', 2.5],
      T(322, 19, '20', 13, RED), T(351, 19, '21', 13, GRN)
    ];
    for (k = 0; k < 5; k++) s1.push(T(448, Y(k), String(vals[k]), 14, '#566a7d'));
    s1.push(T(476, Y(2), '21', 15, GRN));
    var s2 = [
      T(313, Y(2), '+5', 13, '#103a1e'),
      ['p', 'M' + X(16) + ' 104 V108 H' + X(21) + ' V104', GRN, 'none', 1.8],
      ['p', 'M346 94 H366 M361 90 L366 94 L361 98', ORG, 'none', 2],
      T(398, Y(2), ['평균 +1', 'mean +1', '均值 +1'], 13, ORG),
      T(398, Y(3), ['중앙값 +1', 'median +1', '中位数 +1'], 13, ORG)
    ];
    window.GFIELDAnnualInk.add(2019, 10, {
      prompt: ['수요일 값을 고친 뒤 평균과 중앙값 변화', 'Mean and median after fixing Wednesday', '修正周三人数后平均数和中位数的变化'],
      base: base,
      steps: [
        { marks: s1, math: ['16,16,20,22,26 → 20; ', '16,20,21,22,26 → 21'] },
        { marks: s2, math: ['+5', ',  ', ['5', '5'], '= 1'] }
      ]
    });
  })();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var INK = '#344b60', TX = '#233a4d', GR = '#2a9d57', OR = '#e08a00', RD = '#d64545', BL = '#2f6fb5';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 16, c || TX]; }

  /* ---------- 11 : Venn diagram ---------- */
  (function () {
    var base = [
      ['r', 100, 22, 300, 148, INK, 'none', 2],
      ['c', 210, 100, 65, BL, 'none', 2.5],
      ['c', 290, 100, 65, RD, 'none', 2.5],
      T(56, 68, ['수학', 'Math', '数学'], 14, BL), T(56, 90, '70', 18, BL),
      T(444, 68, ['외국어', 'Language', '外语'], 13, RD), T(444, 90, '54', 18, RD),
      T(140, 36, ['전체 93', 'All 93', '全班 93'], 13)
    ];
    var lens = 'M250 48.8A65 65 0 0 0 250 151.2A65 65 0 0 0 250 48.8Z';
    var cres = 'M250 48.8A65 65 0 1 0 250 151.2A65 65 0 0 1 250 48.8Z';
    A.add(2019, 11, {
      prompt: ['수학만 듣는 학생은 몇 명?', 'How many take math only?', '只上数学课的有多少人？'],
      base: base,
      steps: [
        { marks: [['p', lens, GR, 'rgba(42,157,87,0.35)', 2], T(250, 100, '31', 18, GR), T(250, 31, '124 − 93', 12)],
          math: ['70 + 54 = 124', '124 − 93 = 31'] },
        { marks: [['p', cres, BL, 'rgba(47,111,181,0.3)', 2], T(180, 100, '39', 20, BL)],
          math: ['70 − 31 = 39'] }
      ]
    });
  })();

  /* ---------- 12 : cubes and net ---------- */
  (function () {
    var s = 44, d = 18;
    var cubes = [
      { x: 100, y: 45, t: 'B', f: 'R', r: 'G' },
      { x: 290, y: 45, t: 'B', f: 'W', r: 'R' },
      { x: 195, y: 112, t: 'R', f: 'P', r: 'G' }
    ];
    function top(c) { return 'M' + c.x + ' ' + c.y + 'L' + (c.x + s) + ' ' + c.y + 'L' + (c.x + s + d) + ' ' + (c.y - d) + 'L' + (c.x + d) + ' ' + (c.y - d) + 'Z'; }
    function rgt(c) { return 'M' + (c.x + s) + ' ' + c.y + 'L' + (c.x + s + d) + ' ' + (c.y - d) + 'L' + (c.x + s + d) + ' ' + (c.y + s - d) + 'L' + (c.x + s) + ' ' + (c.y + s) + 'Z'; }
    var base = [];
    cubes.forEach(function (c) {
      base.push(['p', top(c), INK, '#aab0ee', 2]);
      base.push(['r', c.x, c.y, s, s, INK, '#d8dcf7', 2]);
      base.push(['p', rgt(c), INK, '#d8dcf7', 2]);
      base.push(T(c.x + s / 2 + d / 2, c.y - d / 2, c.t, 14));
      base.push(T(c.x + s / 2, c.y + s / 2, c.f, 16));
      base.push(T(c.x + s + d / 2, c.y + s / 2 - d / 2, c.r, 14));
    });
    var tint = 'rgba(232,70,70,0.4)';
    var c1 = cubes[0], c2 = cubes[1], c3 = cubes[2];
    function seg(x1, y1, x2, y2) { return ['p', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, OR, 'none', 4.5]; }
    var m1 = [
      ['r', c1.x, c1.y, s, s, RD, tint, 2],
      ['p', rgt(c2), RD, tint, 2],
      ['p', top(c3), RD, tint, 2],
      seg(c1.x, c1.y, c1.x + s, c1.y), seg(c1.x + s, c1.y, c1.x + s, c1.y + s),
      seg(c2.x + s, c2.y, c2.x + s, c2.y + s), seg(c2.x + s, c2.y, c2.x + s + d, c2.y - d),
      seg(c3.x, c3.y, c3.x + s, c3.y), seg(c3.x + s, c3.y, c3.x + s + d, c3.y - d),
      T(320, 135, 'R : B G W P', 15, OR)
    ];
    var nx = 400, q = 22;
    function sq(x, y, l, fill, st, w) { return [['r', x, y, q, q, st || INK, fill, w || 2], T(x + q / 2, y + q / 2, l, 13)]; }
    var m2 = [].concat(
      sq(nx, 78, 'B', '#d8dcf7'), sq(nx - q, 100, 'W', '#d8dcf7'), sq(nx, 100, 'R', tint, RD, 3.5),
      sq(nx + q, 100, 'G', '#d8dcf7'), sq(nx, 122, 'P', '#d8dcf7'), sq(nx, 144, 'A', '#bfeaf2', BL, 3.5),
      [T(320, 158, ['남은 색 A', 'left: A', '剩下 A'], 14, BL)]
    );
    A.add(2019, 12, {
      prompt: ['아쿠아 면 맞은편의 색은?', 'Which colour is opposite aqua?', '与浅蓝面相对的是什么颜色？'],
      base: base,
      steps: [
        { marks: m1, math: ['R : B, G, W, P'] },
        { marks: m2, math: ['1 + 4 + 1 = 6; ', 'R ∥ A'] }
      ]
    });
  })();

  /* ---------- 13 : palindromes ---------- */
  (function () {
    var base = [T(250, 26, ['두 자리 회문수', 'Two-digit palindromes', '两位回文数'], 13)];
    var i;
    for (i = 0; i < 9; i++) {
      var v = String((i + 1) * 11);
      base.push(['r', 16 + i * 52.5, 46, 44, 34, INK, '#eef3f8', 2]);
      base.push(T(38 + i * 52.5, 63, v, 18));
    }
    base.push(T(28, 125, 'N =', 16));
    [46, 118, 190].forEach(function (x) { base.push(['r', x, 112, 50, 26, INK, 'none', 2]); });
    base.push(T(107, 125, '+', 18)); base.push(T(179, 125, '+', 18));
    var m1 = [];
    for (i = 0; i < 9; i++) m1.push(T(38 + i * 52.5, 98, '×' + (i + 1), 13, OR));
    m1.push(['p', 'M46 144L46 150L240 150L240 144', OR, 'none', 2.5]);
    m1.push(T(150, 160, '110 = 11×10', 15, OR));
    function cx(k) { return 38 + k * 52.5; }
    var m2 = [];
    [1, 2, 4].forEach(function (k) { m2.push(['r', 14 + k * 52.5, 44, 48, 38, GR, 'none', 3.5]); });
    [[1, 71], [2, 143], [4, 215]].forEach(function (p) {
      m2.push(['p', 'M' + cx(p[0]) + ' 82L' + p[1] + ' 110', GR, 'none', 2]);
    });
    m2.push(T(71, 125, '22', 18, GR), T(143, 125, '33', 18, GR), T(215, 125, '55', 18, GR));
    m2.push(T(252, 125, '=', 18), T(292, 125, '110', 20, RD));
    [350, 384, 418].forEach(function (x, j) { m2.push(['r', x, 112, 30, 26, INK, 'none', 2]); m2.push(T(x + 15, 125, ['1', '1', '0'][j], 18)); });
    m2.push(T(400, 158, '1+1+0=2', 15, GR));
    m2.push(T(262, 158, '110 ≠ 011', 14, RD));
    A.add(2019, 13, {
      prompt: ['조건을 만족하는 최소 N의 자리합은?', 'Find the digit sum of the least such N.', '求满足条件的最小N的数字和。'],
      base: base,
      steps: [
        { marks: m1, math: ['Σ = 11(a + b + c)', '≥ 100 → 110'] },
        { marks: m2, math: ['22 + 33 + 55 = 110', '1 + 1 + 0 = 2'] }
      ]
    });
  })();

  /* ---------- 14 : days of week ---------- */
  (function () {
    function X(d) { return 30 + d * 8.8; }
    var names = [['월', 'Mon', '一'], ['화', 'Tue', '二'], ['수', 'Wed', '三'], ['목', 'Thu', '四'], ['금', 'Fri', '五'], ['토', 'Sat', '六'], ['일', 'Sun', '日']];
    var base = [['p', 'M20 60L480 60', INK, 'none', 2], T(250, 17, ['10일 간격', 'every 10 days', '每隔10天'], 12)];
    var i;
    for (i = 0; i < 6; i++) { base.push(['c', X(i * 10), 60, 9, INK, '#fff', 2]); base.push(T(X(i * 10), 60, String(i + 1), 11)); }
    for (i = 0; i < 7; i++) { base.push(['r', 19 + 66 * i, 126, 62, 26, INK, i === 6 ? '#e6e9ee' : 'none', 2]); base.push(T(50 + 66 * i, 139, names[i], 14)); }
    base.push(['p', 'M415 152L441 126M431 152L457 126M447 152L473 126', '#8a97a5', 'none', 1.5]);
    var off = [0, 3, 6, 2, 5, 1];
    var m1 = [];
    for (i = 0; i < 6; i++) m1.push(T(X(i * 10), 82, String(off[i]), 15, OR));
    for (i = 0; i < 5; i++) {
      var a = X(i * 10), b = X(i * 10 + 10), mid = (a + b) / 2;
      m1.push(['p', 'M' + a + ' 51Q' + mid + ' 33 ' + b + ' 51', OR, 'none', 2]);
      m1.push(T(mid, 31, '+3', 12, OR));
    }
    var wk = [5, 6, 0, 1, 2, 3, 4];
    var m2 = [];
    for (i = 0; i < 7; i++) m2.push(T(50 + 66 * i, 164, String(wk[i]), 14, i === 6 ? RD : TX));
    m2.push(['e', 446, 164, 13, 10, RD, 'none', 2]);
    m2.push(['p', 'M446 122Q314 92 182 122', GR, 'none', 2.5]);
    m2.push(['p', 'M176 113L182 122L190 115', GR, 'none', 2.5]);
    m2.push(T(314, 100, '−4', 14, GR));
    m2.push(['r', 151, 124, 62, 30, GR, 'none', 3.5]);
    m2.push(['e', 182, 164, 13, 10, GR, 'none', 2]);
    A.add(2019, 14, {
      prompt: ['첫 쿠폰은 무슨 요일?', 'On which weekday is coupon one used?', '第一张券在星期几使用？'],
      base: base,
      steps: [
        { marks: m1, math: ['10 ≡ 3 (mod 7); ', '0, 3, 6, 2, 5, 1'] },
        { marks: m2, math: ['{0,…,6} ∖ {0,3,6,2,5,1} = {4}; ', '4 − 4 = 0'] }
      ]
    });
  })();

  /* ---------- 15 : bars ---------- */
  (function () {
    var u = 8, x0 = 44;
    var base = [
      ['r', x0, 35, 50 * u, 30, BL, 'none', 2.5],
      ['r', x0, 105, 35 * u, 30, RD, 'none', 2.5],
      T(250, 22, ['선글라스', 'Sunglasses', '太阳镜'], 13, BL), T(466, 50, '50', 16, BL),
      T(270, 92, ['모자', 'Caps', '帽子'], 13, RD), T(350, 120, '35', 16, RD)
    ];
    var m1 = [['r', x0, 105, 112, 30, GR, 'rgba(42,157,87,0.35)', 2.5]];
    var k;
    for (k = 1; k < 5; k++) m1.push(['p', 'M' + (x0 + 56 * k) + ' 105L' + (x0 + 56 * k) + ' 135', RD, 'none', 2]);
    for (k = 0; k < 5; k++) m1.push(T(x0 + 28 + 56 * k, 120, '7', 13, k < 2 ? GR : RD));
    m1.push(['p', 'M44 140L44 146L156 146L156 140', GR, 'none', 2.5]);
    m1.push(T(100, 160, '14', 16, GR));
    var m2 = [['r', x0, 35, 112, 30, GR, 'rgba(42,157,87,0.35)', 2.5], T(100, 50, '14', 16, GR)];
    [44, 156].forEach(function (x) {
      var y, p = '';
      for (y = 103; y > 67; y -= 8) p += 'M' + x + ' ' + y + 'L' + x + ' ' + (y - 4);
      m2.push(['p', p, GR, 'none', 2]);
    });
    m2.push(['p', 'M44 70L44 70', GR, 'none', 2]);
    m2.push(T(300, 50, '14 : 50', 15, BL));
    A.add(2019, 15, {
      prompt: ['선글라스 쓴 사람 중 모자도 쓴 확률은?', 'Pick a sunglasses wearer: chance of a cap?', '在戴太阳镜的人中，也戴帽子的概率是多少？'],
      base: base,
      steps: [
        { marks: m1, math: [['2', '5'], '· 35 = 14'] },
        { marks: m2, math: [['14', '50'], '=', ['7', '25']] }
      ]
    });
  })();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var K = '#233a4d', G = '#344b60', BL = '#2b6cb0', RD = '#d6453d', GR = '#2f855a', OR = '#dd8a1a';
  function f1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, s, z, c) { return ['t', x, y, s, z || 14, c || K]; }
  function P(d, c, w, fill) { return ['p', d, c || G, fill || 'none', w || 2]; }
  function ln(x1, y1, x2, y2, c, w) { return P('M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2), c, w); }
  function arrow(x1, y1, x2, y2, c, w, h) {
    h = h || 6;
    var a = Math.atan2(y2 - y1, x2 - x1);
    var ax = x2 - h * Math.cos(a - 0.5), ay = y2 - h * Math.sin(a - 0.5);
    var bx = x2 - h * Math.cos(a + 0.5), by = y2 - h * Math.sin(a + 0.5);
    return P('M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) +
      'M' + f1(ax) + ' ' + f1(ay) + 'L' + f1(x2) + ' ' + f1(y2) + 'L' + f1(bx) + ' ' + f1(by), c, w);
  }
  function frac(x, y, n, d, s, c) {
    var w = Math.max(String(n).length, String(d).length) * 3.8 + 3;
    return [T(x, y - 9, n, s, c), ln(x - w, y, x + w, y, c, 1.5), T(x, y + 9, d, s, c)];
  }
  function flat(a) { return [].concat.apply([], a); }

  /* ---------- 16 : number line of miles ---------- */
  (function () {
    var X = function (d) { return 30 + 3.5 * d; };
    var base = [
      ln(30, 100, X(125), 100, G, 2),
      ln(30, 94, 30, 106, G, 2), T(30, 114, '0', 13),
      ln(X(15), 100, X(15), 100, BL, 5),
      P('M30 100L' + X(15) + ' 100', BL, 6),
      ln(X(15), 94, X(15), 106, G, 2), T(X(15), 114, '15', 13),
      T(57, 80, ['15마일 · 시속 30', '15 mi · 30 mph', '15英里 · 时速30'], 12, BL),
      T(250, 26, ['목표 평균 시속 50', 'target average 50', '目标平均时速50'], 14),
      T(250, 46, ['이후 시속 55', 'then drive at 55', '之后时速55'], 14)
    ];
    var s1 = [
      P('M' + X(15) + ' 100L' + X(25) + ' 100', RD, 6),
      ln(X(25), 92, X(25), 108, RD, 2.5), T(X(25), 114, '25', 13, RD),
      P('M' + X(15) + ' 128V134H' + X(25) + 'V128', RD, 2),
      T(162, 131, ['10 부족', '10 short', '差10'], 13, RD),
      T(57, 62, ['0.5시간', '0.5 h', '0.5小时'], 12, BL)
    ];
    var s2 = [
      P('M' + X(15) + ' 94Q' + f1((X(15) + X(70)) / 2) + ' 54 ' + X(70) + ' 94', GR, 3),
      P('M' + X(70) + ' 94Q' + f1((X(70) + X(125)) / 2) + ' 54 ' + X(125) + ' 94', GR, 3),
      ln(X(70), 94, X(70), 106, G, 2), T(X(70), 114, '70', 13, GR),
      ln(X(125), 94, X(125), 106, G, 2), T(X(125), 114, '125', 13, GR),
      T(179, 58, ['1시간 · 55', '1 h · 55', '1小时·55'], 12, GR),
      T(371, 58, ['1시간 · 55', '1 h · 55', '1小时·55'], 12, GR),
      P('M' + X(15) + ' 148V156H' + X(125) + 'V148', GR, 2),
      T(275, 143, ['110마일', '110 mi', '110英里'], 14, GR)
    ];
    A.add(2019, 16, {
      prompt: ['15마일을 시속 30으로 간 뒤, 시속 55로 몇 마일을 더 가야 전체 평균이 시속 50일까?',
        'After 15 miles at 30, how far at 55 gives a 50 average for the full trip?',
        '先以时速30行15英里,再以时速55行多远,全程平均时速才是50?'],
      base: base,
      steps: [
        { marks: s1, math: [['15', '30'], ' = ', ['1', '2'], '   50 · ', ['1', '2'], ' = 25'] },
        { marks: s2, math: ['10 ÷ 5 = 2 ,  55 · 2 = 110'] }
      ]
    });
  })();

  /* ---------- 17 : telescoping product ---------- */
  (function () {
    var base = flat([
      frac(80, 46, '1·3', '2·2', 13), [T(135, 46, '×', 15)],
      frac(190, 46, '2·4', '3·3', 13), [T(240, 46, '×', 15)],
      [T(290, 46, '⋯', 16)], [T(345, 46, '×', 15)],
      frac(410, 46, '98·100', '99·99', 13)
    ]);
    var s1 = flat([
      [arrow(80, 64, 80, 84, BL, 2), arrow(190, 64, 190, 84, BL, 2), arrow(410, 64, 410, 84, BL, 2)],
      frac(52, 105, '1', '2', 13), [T(80, 105, '×', 14)], frac(108, 105, '3', '2', 13),
      frac(162, 105, '2', '3', 13), [T(190, 105, '×', 14)], frac(218, 105, '4', '3', 13),
      [T(290, 105, '⋯', 16)],
      frac(375, 105, '98', '99', 13), [T(410, 105, '×', 14)], frac(445, 105, '100', '99', 13)
    ]);
    var s2 = flat([
      [['e', 52, 105, 15, 21, BL, 'none', 2], ['e', 162, 105, 15, 21, BL, 'none', 2], ['e', 375, 105, 18, 21, BL, 'none', 2],
       ['e', 108, 105, 15, 21, OR, 'none', 2], ['e', 218, 105, 15, 21, OR, 'none', 2], ['e', 445, 105, 21, 21, OR, 'none', 2],
       P('M46 119L58 109', RD, 2), P('M156 101L168 91', RD, 2),
       P('M102 101L114 91', RD, 2), P('M212 119L224 109', RD, 2)],
      frac(70, 152, '1', '99', 14, BL),
      frac(190, 152, '100', '2', 14, OR)
    ]);
    var s3 = [
      T(130, 152, '×', 16), T(235, 152, '=', 16),
      ].concat(frac(290, 152, '50', '99', 15, GR), [['r', 256, 133, 68, 37, GR, 'none', 2]]);
    A.add(2019, 17, {
      prompt: ['연속한 분수들의 곱을 구하라. 기약분수로 답하라.',
        'Evaluate the long product of these consecutive fractions as a common fraction.',
        '计算这一长串分数的连乘积,答案写成最简分数。'],
      base: base,
      steps: [
        { marks: s1, math: [['1·3', '2·2'], ' = ', ['1', '2'], '×', ['3', '2']] },
        { marks: s2, math: [['1', '99'], '   ', ['100', '2']] },
        { marks: s3, math: [['1', '99'], '×', ['100', '2'], ' = ', ['50', '99']] }
      ]
    });
  })();

  /* ---------- 18 : 6x6 dice table ---------- */
  (function () {
    var faces = [1, 2, 3, 5, 7, 8], odd = [0, 2, 3, 4], even = [1, 5];
    var gx = 160, gy = 36, c = 22;
    var base = [
      T(105, 26, ['주사위 B', 'die B', '骰子B'], 11),
      T(85, 102, ['주사위 A', 'die A', '骰子A'], 12)
    ];
    var i, j;
    for (i = 0; i <= 6; i++) {
      base.push(ln(gx + c * i, gy, gx + c * i, gy + 6 * c, G, 1.5));
      base.push(ln(gx, gy + c * i, gx + 6 * c, gy + c * i, G, 1.5));
    }
    for (i = 0; i < 6; i++) {
      base.push(T(gx + c * i + 11, 26, String(faces[i]), 14));
      base.push(T(138, gy + c * i + 11, String(faces[i]), 14));
    }
    var s1 = [];
    for (i = 0; i < 6; i++) {
      var col = odd.indexOf(i) >= 0 ? BL : OR;
      s1.push(['c', gx + c * i + 11, 26, 10, col, 'none', 2]);
      s1.push(['c', 138, gy + c * i + 11, 10, col, 'none', 2]);
    }
    s1.push(['c', 350, 60, 8, BL, BL, 2], T(385, 60, ['홀수', 'odd', '奇数'], 13, BL), T(430, 60, '4', 15, BL));
    s1.push(['c', 350, 90, 8, OR, OR, 2], T(385, 90, ['짝수', 'even', '偶数'], 13, OR), T(430, 90, '2', 15, OR));
    var s2 = [];
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++)
      s2.push(['r', gx + c * odd[i] + 1, gy + c * odd[j] + 1, c - 2, c - 2, BL, 'rgba(43,108,176,0.35)', 1]);
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++)
      s2.push(['r', gx + c * even[i] + 1, gy + c * even[j] + 1, c - 2, c - 2, OR, 'rgba(221,138,26,0.4)', 1]);
    s2.push(['r', 342, 120, 12, 12, BL, 'rgba(43,108,176,0.35)', 1], T(405, 126, '4×4 = 16', 14, BL));
    s2.push(['r', 342, 148, 12, 12, OR, 'rgba(221,138,26,0.4)', 1], T(405, 154, '2×2 = 4', 14, OR));
    A.add(2019, 18, {
      prompt: ['면이 1,2,3,5,7,8인 공정한 주사위 두 개를 던질 때, 합이 짝수일 확률은?',
        'Two fair dice show 1, 2, 3, 5, 7, 8 on their faces. Find the chance of an even total.',
        '两个公平骰子的六个面是1,2,3,5,7,8,求点数和为偶数的概率。'],
      base: base,
      steps: [
        { marks: s1, math: ['6 = 4 + 2'] },
        { marks: s2, math: [['16 + 4', '36'], ' = ', ['20', '36'], ' = ', ['5', '9']] }
      ]
    });
  })();

  /* ---------- 19 : tournament graph ---------- */
  (function () {
    var top = [[200, 50], [200, 100], [200, 150]], bot = [[410, 50], [410, 100], [410, 150]];
    var base = [
      T(305, 22, ['6팀, 모두 2경기씩', '6 teams, 2 games each', '6队互赛两场'], 12),
      T(200, 20, ['상위 3팀', 'top 3', '前三'], 12, BL),
      T(410, 20, ['나머지', 'other 3', '其余三队'], 12, OR),
      T(80, 160, ['승 3 무 1 패 0', 'W 3 D 1 L 0', '胜3 平1 负0'], 12)
    ];
    var k;
    for (k = 0; k < 3; k++) {
      base.push(['c', top[k][0], top[k][1], 14, BL, '#fff', 2], T(top[k][0], top[k][1], String(k + 1), 13, BL));
      base.push(['c', bot[k][0], bot[k][1], 14, OR, '#fff', 2], T(bot[k][0], bot[k][1], String(k + 4), 13, OR));
    }
    var s1 = [
      ln(196, 65, 196, 85, RD, 1.6), ln(204, 65, 204, 85, RD, 1.6),
      ln(196, 115, 196, 135, RD, 1.6), ln(204, 115, 204, 135, RD, 1.6),
      P('M186 57Q125 100 186 143', RD, 1.6), P('M186 57Q155 100 186 143', RD, 1.6),
      T(70, 40, ['6경기', '6 games', '6场'], 13, RD), T(70, 58, '6×3 = 18', 13, RD)
    ];
    function cross(i, j) {
      var dx = bot[j][0] - top[i][0], dy = bot[j][1] - top[i][1], L = Math.sqrt(dx * dx + dy * dy);
      var ux = dx / L, uy = dy / L;
      return [top[i][0] + 15 * ux, top[i][1] + 15 * uy, bot[j][0] - 15 * ux, bot[j][1] - 15 * uy];
    }
    var s2 = [], s3 = [], i, j, q;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
      q = cross(i, j);
      s2.push(ln(q[0], q[1], q[2], q[3], '#6b8fc4', 1.3));
      s3.push(arrow(q[0], q[1], q[2], q[3], GR, 2.2, 7));
    }
    s2.push(T(260, 162, ['18경기', '18 games', '18场'], 12, BL), T(350, 162, '18×3 = 54', 12, BL));
    s3 = s3.concat([
      arrow(196, 84, 196, 66, GR, 2, 4), arrow(204, 66, 204, 84, GR, 2, 4),
      arrow(196, 134, 196, 116, GR, 2, 4), arrow(204, 116, 204, 134, GR, 2, 4),
      P('M166 105L170.5 97L175 105', GR, 2), P('M151 95L155.5 103L160 95', GR, 2),
      T(70, 100, ['각 팀', 'each team', '每队'], 13, GR), T(70, 118, '6+18 = 24', 13, GR)
    ]);
    A.add(2019, 19, {
      prompt: ['여섯 팀이 서로 두 번씩 겨루고 상위 세 팀의 승점이 같을 때, 그 점수의 최댓값은?',
        'Six teams meet each other twice, and the top three finish level. What is their largest possible score?',
        '六支球队两两各赛两场,前三名积分相同,这个积分最大是多少?'],
      base: base,
      steps: [
        { marks: s1, math: ['6 × 3 = 18'] },
        { marks: s2, math: ['18 + 54 = 72 ,  ', ['72', '3'], ' = 24'] },
        { marks: s3, math: ['6 + 18 = 24'] }
      ]
    });
  })();

  /* ---------- 20 : (x^2-5)^2 = 16 on a graph of u = x^2-5 ---------- */
  (function () {
    var px = function (x) { return 250 + 55 * x; };
    var py = function (u) { return 100 - 12 * u; };
    var d = '', x;
    for (x = -3.3; x <= 3.301; x += 0.1) d += (d ? 'L' : 'M') + f1(px(x)) + ' ' + f1(py(x * x - 5));
    var base = [
      ln(20, 100, 480, 100, G, 1.8), ln(250, 36, 250, 168, G, 1.8),
      P(d, BL, 2.5),
      T(250, 22, '(x²−5)² = 16', 16),
      T(150, 40, 'u = x²−5', 13, BL)
    ];
    var s1 = [
      ln(30, 52, 450, 52, OR, 1.6), T(470, 52, 'u = 4', 13, OR),
      ln(30, 148, 450, 148, RD, 1.6), T(468, 148, 'u = −4', 13, RD)
    ];
    var pts = [[-3, 4, 114, '−3'], [3, 4, 114, '3'], [-1, -4, 86, '−1'], [1, -4, 86, '1']];
    var s2 = [], k, p;
    for (k = 0; k < 4; k++) {
      p = pts[k];
      s2.push(ln(px(p[0]), py(p[1]), px(p[0]), 100, GR, 1.6));
      s2.push(['c', px(p[0]), py(p[1]), 5, GR, GR, 2]);
      s2.push(T(px(p[0]), p[2], p[3], 14, GR));
    }
    A.add(2019, 20, {
      prompt: ['방정식 (x²−5)²=16을 만족하는 서로 다른 실수 x는 몇 개일까?',
        'How many different real values of x satisfy the equation shown?',
        '满足所给方程的不同实数x有多少个?'],
      base: base,
      steps: [
        { marks: s1, math: ['x² − 5 = ± 4'] },
        { marks: s2, math: ['x² = 9 , 1  ⇒  x = ±3 , ±1'] }
      ]
    });
  })();
})();

(function () {
  var K = '#344b60', R = '#c0392b', B = '#2f6fab', G = '#2e8b57', O = '#d9822b';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 15, c || '#233a4d']; }
  function arrow(x1, y, x2, c) {
    var d = x2 > x1 ? -6 : 6;
    return ['p', 'M' + x1 + ' ' + y + ' L' + x2 + ' ' + y + ' M' + (x2 + d) + ' ' + (y - 5) + ' L' + x2 + ' ' + y + ' L' + (x2 + d) + ' ' + (y + 5), c || K, 'none', 2];
  }

  /* ---------- 21 ---------- */
  window.GFIELDAnnualInk.add(2019, 21, {
    prompt: ['세 직선이 둘러싼 삼각형의 넓이를 구하세요.', 'Find the area of the triangle enclosed by the three lines.', '求三条直线围成的三角形的面积。'],
    base: [
      ['p', 'M12 165 L488 165', K, 'none', 1.5],
      ['p', 'M250 170 L250 18', K, 'none', 1.5],
      ['p', 'M12 40 L488 40', B, 'none', 2],
      ['p', 'M225 165 L362.5 27.5', G, 'none', 2],
      ['p', 'M275 165 L137.5 27.5', O, 'none', 2],
      T(462, 30, 'y=5', 14, B),
      T(345, 110, 'y=1+x', 14, G),
      T(155, 110, 'y=1−x', 14, O)
    ],
    steps: [
      { marks: [
        ['c', 150, 40, 5, R, R, 2], ['c', 350, 40, 5, R, R, 2],
        ['p', 'M150 26 L350 26 M150 22 L150 30 M350 22 L350 30', R, 'none', 2],
        T(250, 16, '8', 15, R), T(385, 58, '(4,5)', 13, R), T(112, 58, '(−4,5)', 13, R)
      ], math: ['x=±4,  b=8'] },
      { marks: [
        ['c', 250, 140, 5, R, R, 2],
        ['p', 'M250 140 L250 40', R, 'none', 2],
        T(262, 92, '4', 16, R), T(310, 150, '(0,1)', 13, R)
      ], math: ['1+x=1−x ⇒ x=0,  h=4'] },
      { marks: [
        ['p', 'M150 40 L350 40 L250 140 Z', K, 'rgba(255,200,80,0.35)', 2],
        T(300, 66, '16', 22, R)
      ], math: ['A=', ['8·4', '2'], '=16'] }
    ]
  });

  /* ---------- 22 ---------- */
  window.GFIELDAnnualInk.add(2019, 22, {
    prompt: ['같은 비율로 올렸다 내렸을 때 그 비율은?', 'A price rises and then falls by the same percent. Find that percent.', '价格先涨后跌相同百分数，求这个百分数。'],
    base: [
      ['p', 'M12 165 L488 165', K, 'none', 1.5],
      ['r', 40, 65, 60, 100, K, '#eef3f8', 2],
      ['r', 320, 81, 60, 84, K, '#eef3f8', 2],
      T(70, 115, '1', 20), T(350, 125, '0.84', 18),
      T(70, 150, ['처음', 'Start', '原价'], 12), T(350, 150, ['나중', 'End', '现价'], 12)
    ],
    steps: [
      { marks: [
        ['r', 180, 35, 60, 130, K, '#f4f8fc', 2],
        ['r', 180, 35, 60, 30, O, 'rgba(217,130,43,0.35)', 2],
        T(210, 54, 'r', 16, O), T(210, 120, '1+r', 17),
        arrow(105, 70, 172, B), T(140, 54, '×(1+r)', 13, B),
        arrow(245, 70, 312, R), T(278, 54, '×(1−r)', 13, R)
      ], math: ['(1+r)(1−r)'] },
      { marks: [
        ['p', 'M100 81 L320 81', R, 'none', 1.5],
        ['r', 40, 65, 60, 16, R, 'rgba(192,57,43,0.4)', 2],
        T(70, 50, 'r²=0.16', 13, R),
        T(435, 80, 'r=0.4', 20, R), T(435, 112, '40%', 24, R)
      ], math: ['1−r²=0.84 ⇒ r=0.4'] }
    ]
  });

  /* ---------- 23 ---------- */
  (function () {
    var cells = '';
    for (var i = 1; i < 28; i++) cells += 'M' + (26 + 16 * i) + ' 36 L' + (26 + 16 * i) + ' 76 ';
    var ticks = '';
    for (var n = 0; n <= 14; n++) ticks += 'M' + (26 + 32 * n) + ' 144 L' + (26 + 32 * n) + ' 156 ';
    window.GFIELDAnnualInk.add(2019, 23, {
      prompt: ['나머지 선수 7명의 득점 합은 얼마일까요?', 'Find the total scored by the other seven players.', '求其余七名队员的得分总和。'],
      base: [
        ['r', 26, 36, 448, 40, K, '#f4f8fc', 2],
        T(250, 22, ['팀 전체 득점', 'Team total', '全队总分'], 13),
        T(100, 112, 'C=15', 16),
        T(330, 112, ['나머지 7명 ≤2', 'Other 7: ≤2', '其余7人 ≤2'], 13)
      ],
      steps: [
        { marks: [
          ['r', 26, 36, 112, 40, B, 'rgba(47,111,171,0.3)', 2],
          ['r', 138, 36, 128, 40, G, 'rgba(46,139,87,0.3)', 2],
          ['r', 266, 36, 208, 40, O, 'none', 2],
          ['p', cells, '#8fa3b5', 'none', 1],
          T(82, 56, '7k', 16, B), T(202, 56, '8k', 16, G), T(370, 56, '13k', 16, O),
          T(82, 92, ['알렉사', 'Alexa', 'Alexa'], 12, B), T(202, 92, ['브리트니', 'Brittany', 'Brittany'], 12, G), T(370, 92, ['나머지', 'Rest', '其余'], 12, O)
        ], math: ['7k+8k+13k=28k'] },
        { marks: [
          ['p', 'M26 150 L474 150', K, 'none', 3],
          ['p', ticks, K, 'none', 1.5],
          ['c', 26, 150, 5, B, B, 2], ['c', 474, 150, 5, B, B, 2],
          ['c', 378, 150, 7, R, R, 2],
          T(26, 166, '15', 13), T(378, 166, '26', 14, R), T(474, 166, '29', 13)
        ], math: ['15≤R≤29, 13 | R ⇒ R=26'] },
        { marks: [
          ['p', 'M26 140 L26 134 L378 134 L378 140', R, 'none', 2],
          T(202, 122, '26−15=11', 16, R)
        ], math: ['26−15=11'] }
      ]
    });
  })();

  /* ---------- 24 ---------- */
  (function () {
    var A = [60, 150], Bp = [150, 30], C = [440, 150], D = [186.67, 150], E = [168.33, 90], F = [222.5, 60], Gp = [295, 90];
    function pt(p) { return p[0] + ' ' + p[1]; }
    function poly(a) { return 'M' + a.map(pt).join(' L') + ' Z'; }
    function tick(x, y) { return 'M' + (x - 2.5) + ' ' + (y - 5.5) + ' L' + (x + 2.5) + ' ' + (y + 5.5) + ' '; }
    window.GFIELDAnnualInk.add(2019, 24, {
      prompt: ['삼각형 ABC의 넓이가 360일 때 삼각형 EBF의 넓이는?', 'Triangle ABC has area 360. Find the area of triangle EBF.', '三角形ABC面积为360，求三角形EBF的面积。'],
      base: [
        ['p', poly([A, Bp, C]), K, 'none', 2],
        ['p', 'M' + pt(Bp) + ' L' + pt(D), K, 'none', 2],
        ['p', 'M' + pt(A) + ' L' + pt(F), K, 'none', 2],
        ['c', 186.67, 150, 3, K, K, 1], ['c', 168.33, 90, 3, K, K, 1], ['c', 222.5, 60, 3, K, K, 1],
        T(45, 150, 'A', 16), T(140, 20, 'B', 16), T(455, 150, 'C', 16),
        T(187, 164, 'D', 15), T(152, 76, 'E', 15), T(240, 48, 'F', 15),
        T(123, 164, '1', 13, B), T(313, 164, '2', 13, B),
        T(400, 60, '[ABC]=360', 14)
      ],
      steps: [
        { marks: [
          ['p', poly([Bp, D, Gp]), K, 'rgba(47,111,171,0.2)', 2],
          ['c', 295, 90, 3, R, R, 1], T(305, 78, 'G', 15, R),
          ['p', tick(186, 45) + tick(258.75, 75), R, 'none', 2]
        ], math: ['BE=½BD ⇒ BF=FG'] },
        { marks: [
          ['p', poly([D, C, Gp]), O, 'rgba(217,130,43,0.3)', 2],
          T(191, 32, '1', 14, R), T(264, 62, '1', 14, R), T(373, 107, '2', 14, R)
        ], math: ['GC=2FG ⇒ BC=4BF'] },
        { marks: [
          ['p', poly([Bp, D, C]), K, 'rgba(46,139,87,0.15)', 2],
          T(400, 142, '240', 15, G),
          ['p', poly([Bp, D, F]), G, 'rgba(46,139,87,0.3)', 2],
          T(189, 100, '60', 14, G),
          ['p', poly([Bp, F, E]), R, 'rgba(192,57,43,0.35)', 2],
          T(181, 60, '30', 13, R)
        ], math: ['240·', ['1', '4'], '=60, ', ['60', '2'], '=30'] }
      ]
    });
  })();

  /* ---------- 25 ---------- */
  (function () {
    var base = [], i;
    for (i = 0; i < 24; i++) base.push(['c', 31 + 19 * i, 40, 8, K, 'none', 1.5]);
    base.push(T(250, 18, ['사과 24개', '24 apples', '24个苹果'], 13));
    var s1 = [];
    for (i = 0; i < 6; i++) s1.push(['c', 31 + 19 * i, 40, 8, R, 'rgba(192,57,43,0.4)', 1.5]);
    s1.push(['e', 40.5, 40, 22, 14, R, 'none', 2], ['e', 78.5, 40, 22, 14, B, 'none', 2], ['e', 116.5, 40, 22, 14, G, 'none', 2]);
    s1.push(T(40, 66, 'A', 14, R), T(78, 66, 'B', 14, B), T(116, 66, 'C', 14, G));
    s1.push(['p', 'M145 56 L145 62 L468 62 L468 56', K, 'none', 2], T(306, 80, '18', 16));
    var s2 = [], x;
    for (i = 1; i <= 20; i++) {
      x = 36 + 22 * (i - 1);
      if (i === 7 || i === 15) s2.push(['p', 'M' + x + ' 119 L' + x + ' 147', R, 'none', 4]);
      else s2.push(['c', x, 133, 8, K, 'rgba(217,130,43,0.3)', 1.5]);
    }
    s2.push(T(91, 100, '+6', 14, R), T(256, 100, '+7', 14, B), T(399, 100, '+5', 14, G));
    s2.push(['p', 'M36 152 L36 158 L454 158 L454 152', K, 'none', 1.5], T(245, 167, '20', 11));
    var s3 = [];
    for (i = 1; i <= 20; i++) s3.push(T(36 + 22 * (i - 1), 113, String(i), 9, '#6b7c8c'));
    s3.push(['e', 168, 133, 12, 20, R, 'none', 2], ['e', 344, 133, 12, 20, R, 'none', 2]);
    window.GFIELDAnnualInk.add(2019, 25, {
      prompt: ['각자 최소 2개씩 받도록 사과를 나누는 방법의 수는?', 'Count the ways to split the apples so each of three people gets at least two.', '三人分苹果，每人至少2个，共有多少种分法？'],
      base: base,
      steps: [
        { marks: s1, math: ['24−2·3=18'] },
        { marks: s2, math: ['18+2=20'] },
        { marks: s3, math: [['20·19', '2'], '=190'] }
      ]
    });
  })();
})();
