// Handwritten local solutions for AMC 8 2023 #7 (enhance), #8 and #9 (register).
(() => {
  'use strict';
  const P = window.GFIELDProcessInk;
  const R = window.GFIELDInk2023;
  const {C, part, mix} = P;
  const {write, ring, swipe, stroke} = R;
  const RED = '#b3392f', TEAL = '#006963';
  const words = (l, ko, en, zh) => [ko, en, zh][l];
  const tx = (x, y, s, size = 14, color = C.muted, anchor = 'middle') =>
    P.text(x, y, s, {size, color, anchor});
  const ln = (x1, y1, x2, y2, color = C.line, width = 1, dash) =>
    P.line(x1, y1, x2, y2, {color, width, dash});
  const when = (p, s) => (p > 0 ? s : '');
  // Unit text placed after a centred handwritten expression (estimated width).
  const unit = (x, y, expr, size, s, color) =>
    tx(x + expr.length * size * 0.28 + 8, y, s, size - 3, color, 'start');
  const hand = (x, y, expr, p, size, color) =>
    when(p, write(x, y, [expr], p, {size, color}));

  /* ---------------- #7 : note strip only ---------------- */
  R.enhance(7, {
    prompt: [
      '직선 AB는 A(0, 0), B(3, 1)을 지나고 직선 CD는 C(0, 10), D(2, 9)를 지납니다. 직사각형은 마주 보는 꼭짓점이 (15, 3), (16, 5)이고 변이 축에 평행합니다. 두 직선 중 하나라도 지나면서 직사각형의 둘레(변) 위에 있는 점은 몇 개인가요?',
      'Line AB passes through A(0, 0) and B(3, 1); line CD passes through C(0, 10) and D(2, 9). A rectangle has opposite corners (15, 3) and (16, 5), with sides parallel to the axes. How many points on the perimeter of the rectangle lie on at least one of the two lines?',
      '直线 AB 过 A(0, 0)、B(3, 1)，直线 CD 过 C(0, 10)、D(2, 9)。矩形的一组对角顶点为 (15, 3) 和 (16, 5)，各边与坐标轴平行。矩形的边上有多少个点在这两条直线中至少一条上？'
    ],
    notes: [
      (p, l) => hand(250, 315, 'AB: m = 1/3 ,  y = x/3', p, 19, C.teal) +
        when(p, stroke('M 120 326 L 380 326', part(p, .6, 1), C.teal, 2)),
      (p, l) => hand(250, 340, 'CD: m = −1/2 ,  y = 10 − x/2', p, 19, '#8a5a00') +
        when(p, stroke('M 105 351 L 395 351', part(p, .6, 1), '#8a5a00', 2)),
      (p, l) => hand(150, 365, 'x = 15 :  AB 5 ,  CD 2.5', p, 18, C.blue) +
        hand(390, 365, '(15, 5)', part(p, .35, 1), 22, TEAL) +
        when(p, ring(390, 363, 46, 15, part(p, .7, 1), RED)) +
        when(p, stroke('M 40 376 L 260 376', part(p, .5, .9), C.blue, 2))
    ]
  });

  /* ---------------- #8 : match records ---------------- */
  const cx = c => 118 + c * 56;
  const ry = [56, 82, 108, 134];
  const recs = ['111011', '101010', '010100'];
  const sums = [0, 1, 2, 3, 4, 5].map(c => recs.reduce((s, r) => s + Number(r[c]), 0));
  const tiyo = sums.map(s => 2 - s);

  R.register(8, {
    prompt: [
      ['네 명의 선수가 각자 나머지 세 명과 두 번씩 경기해 모두 여섯 라운드를 치르며 매 라운드 두 경기를 합니다. 이기면 1, 지면 0으로 적습니다. Lola, Lolo, Tiya의 기록이 표에 있을 때 Tiyo의 여섯 자리 기록을 구하세요.'],
      ['Four players each play each of the other three twice, in six rounds with two matches per round. A win is written 1 and a loss 0. Three records are shown for Lola, Lolo and Tiya; find Tiyo’s six-digit record.'],
      ['四名选手每人与其他三人各比赛两次，共六轮，每轮两场。胜记 1，负记 0。表中给出 Lola、Lolo、Tiya 的记录，求 Tiyo 的六位记录。']
    ].map(a => a[0]),
    base: l => {
      let h = tx(18, 28, words(l, '라운드', 'Round', '轮次'), 13, C.muted, 'start');
      ['Lola', 'Lolo', 'Tiya', 'Tiyo'].forEach((n, i) => { h += tx(18, ry[i] + 6, n, 16, C.ink, 'start'); });
      for (let c = 0; c < 6; c++) {
        h += tx(cx(c), 28, c + 1, 14, C.muted);
        for (let r = 0; r < 3; r++) h += tx(cx(c), ry[r] + 7, recs[r][c], 20, recs[r][c] === '1' ? C.teal : C.muted);
        h += tx(cx(c), ry[3] + 7, '?', 20, C.muted);
      }
      h += ln(14, 36, 440, 36) + ln(14, 122, 440, 122, C.line, 1, '4 4');
      h += tx(18, 158, words(l, '1 = 승, 0 = 패', '1 = win, 0 = loss', '1 = 胜，0 = 负'), 13, C.muted, 'start');
      return h;
    },
    steps: [
      (p, l) => {
        let h = when(p, swipe(cx(0) - 17, 40, 34, 100, part(p, 0, .35), C.blue));
        h += when(p, ring(cx(0), ry[0] + 1, 14, 14, part(p, .3, .55), TEAL));
        h += when(p, ring(cx(0), ry[1] + 1, 14, 14, part(p, .5, .75), TEAL));
        h += tx(18, 186, words(l, '승자', 'winners', '胜者'), 13, C.muted, 'start');
        h += hand(250, 182, '1 + 1 = 2', part(p, .6, 1), 24, TEAL);
        return h;
      },
      (p, l) => {
        let h = '';
        for (let c = 0; c < 6; c++) {
          const q = part(p, c / 8, c / 8 + .3);
          if (q > 0) h += ln(cx(c), 166, cx(c), mix(166, 208, q), C.line, 1, '3 4');
          h += hand(cx(c), 225, String(sums[c]), part(p, c / 8 + .1, c / 8 + .4), 22, sums[c] === 1 ? RED : TEAL);
        }
        h += tx(18, 229, words(l, '승수', 'wins', '胜场'), 13, C.muted, 'start');
        h += when(p, ring(cx(3), 224, 16, 17, part(p, .7, .85), RED));
        h += when(p, ring(cx(5), 224, 16, 17, part(p, .85, 1), RED));
        return h;
      },
      (p, l) => {
        let h = '';
        for (let c = 0; c < 6; c++) {
          const q = part(p, c / 9, c / 9 + .25);
          if (q > 0) h += P.rect(cx(c) - 13, ry[3] - 11, 26, 25, {fill: C.paper, stroke: 'none'});
          h += hand(cx(c), ry[3] + 4, String(tiyo[c]), q, 22, tiyo[c] ? RED : TEAL);
        }
        h += when(p, ring(cx(3), ry[3] + 2, 16, 15, part(p, .6, .8), RED));
        h += when(p, ring(cx(5), ry[3] + 2, 16, 15, part(p, .75, .95), RED));
        h += tx(18, 274, 'Tiyo', 14, C.muted, 'start');
        h += hand(250, 270, '000101', part(p, .5, 1), 32, TEAL);
        h += when(p, stroke('M 160 285 L 340 285', part(p, .8, 1), TEAL, 3));
        return h;
      }
    ]
  });

  /* ---------------- #9 : skier graph ---------------- */
  const knots = [[0, 14, -5], [2, 7, -2.2], [4, 4, -.45], [5, 3.8, 0], [6, 4, .4],
    [8, 5.6, .88], [10, 7, .36], [11, 7.2, 0], [12, 7, -.48], [14, 4, -2.6], [15.25, 0, -3.8]];
  const height = t => {
    let i = 0;
    while (i < knots.length - 2 && t > knots[i + 1][0]) i++;
    const [a, y, dy] = knots[i], [b, z, dz] = knots[i + 1], u = (t - a) / (b - a);
    return (2 * u ** 3 - 3 * u ** 2 + 1) * y + (u ** 3 - 2 * u ** 2 + u) * (b - a) * dy +
      (-2 * u ** 3 + 3 * u ** 2) * z + (u ** 3 - u ** 2) * (b - a) * dz;
  };
  const gx = n => 50 + n * 26, gy = n => 146 - n * 7.6;
  const trace = (a, b, color, width, dash) => {
    if (b - a < 1e-6) return '';
    const k = Math.max(2, Math.ceil((b - a) * 8));
    const pts = Array.from({length: k + 1}, (_, i) => {
      const t = mix(a, b, i / k);
      return gx(t).toFixed(1) + ',' + gy(height(t)).toFixed(1);
    });
    return '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + color +
      '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  };
  const mark = (t, q, color) => when(q, ring(gx(t), gy(height(t)), 7, 7, q, color));
  const span = (a, b, p, color) => {
    let h = trace(a, mix(a, b, p), color, 4.5);
    h += when(p, ln(gx(a), gy(height(a)), gx(a), 148, color, 1.4, '3 4'));
    if (p >= .99) h += ln(gx(b), gy(height(b)), gx(b), 148, color, 1.4, '3 4');
    h += when(p, ln(gx(a), 150, mix(gx(a), gx(b), p), 150, color, 5));
    return h;
  };

  R.register(9, {
    prompt: [
      '그래프는 스키 선수의 높이(m)를 시간(s)에 따라 0초부터 16초까지 나타냅니다. 높이가 4 m 이상 7 m 이하인 시간은 모두 몇 초인가요?',
      'The graph shows a skier’s height in metres against time in seconds from 0 to 16 s. For how many seconds in total is the height between 4 m and 7 m, inclusive?',
      '图中给出滑雪者的高度（米）随时间（秒）在 0 到 16 秒内的变化。高度在 4 米到 7 米之间（含端点）的时间一共是多少秒？'
    ],
    base: l => {
      let h = P.rect(gx(0), gy(7), gx(16) - gx(0), gy(4) - gy(7), {fill: C.light, stroke: 'none'});
      for (const v of [4, 7, 14]) {
        h += ln(gx(0), gy(v), gx(16), gy(v), C.line, 1, v === 14 ? undefined : '5 4') + tx(42, gy(v) + 5, v, 13, C.ink, 'end');
      }
      h += ln(gx(0), 24, gx(0), gy(0), C.ink, 1.5) + ln(gx(0), gy(0), gx(16), gy(0), C.ink, 1.5);
      h += tx(46, 20, 'm', 13) + tx(472, 150, 's', 13);
      for (let n = 0; n <= 16; n += 2) h += ln(gx(n), 146, gx(n), 151, C.muted) + tx(gx(n), 162, n, 12);
      return h + trace(0, 15.25, C.muted, 2.3);
    },
    steps: [
      (p, l) => {
        let h = span(2, 4, part(p, .1, .6), TEAL);
        h += mark(2, part(p, 0, .2), RED) + mark(4, part(p, .5, .7), RED);
        const e = '4 − 2 = 2';
        h += hand(130, 182, e, part(p, .6, 1), 24, TEAL);
        h += p >= .95 ? unit(130, 182, e, 24, 's', TEAL) : '';
        return h;
      },
      (p, l) => {
        let h = trace(4, mix(4, 6, part(p, 0, .2)), RED, 3, '2 5');
        h += when(p - .2, tx(gx(5), 134, words(l, '4 m 아래', 'below 4 m', '低于 4 m'), 12, RED));
        h += span(6, 10, part(p, .2, .6), TEAL);
        h += mark(6, part(p, .2, .35), TEAL) + mark(10, part(p, .55, .7), TEAL);
        h += trace(10, mix(10, 12, part(p, .6, .8)), RED, 3, '2 5');
        h += when(p - .8, tx(gx(11), 76, words(l, '7 m 위', 'above 7 m', '高于 7 m'), 12, RED));
        const e = '10 − 6 = 4';
        h += hand(250, 225, e, part(p, .65, 1), 24, TEAL);
        h += p >= .97 ? unit(250, 225, e, 24, 's', TEAL) : '';
        return h;
      },
      (p, l) => {
        let h = span(12, 14, part(p, 0, .45), TEAL);
        h += mark(12, part(p, 0, .15), RED) + mark(14, part(p, .4, .55), RED);
        const e = '14 − 12 = 2';
        h += hand(370, 182, e, part(p, .3, .6), 24, TEAL);
        h += p >= .6 ? unit(370, 182, e, 24, 's', TEAL) : '';
        const f = '2 + 4 + 2 = 8';
        h += hand(250, 270, f, part(p, .6, 1), 30, TEAL);
        h += p >= .97 ? unit(250, 270, f, 30, 's', TEAL) : '';
        h += when(p - .6, stroke('M 150 283 L 350 283', part(p, .85, 1), TEAL, 3));
        return h;
      }
    ]
  });
})();
