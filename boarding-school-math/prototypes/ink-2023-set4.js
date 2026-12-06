/* Ink solutions, AMC 8 2023 #10, #11 (register) and #12 (enhance note strip). Original work. */
(() => {
  'use strict';
  const W = window, G = W.GFIELDProcessInk, I = W.GFIELDInk2023;
  const { write, ring, stroke } = I;
  const clamp = n => Math.max(0, Math.min(1, n));
  const part = (t, a, b) => clamp((t - a) / (b - a));
  const T = (l, a, b, c) => [a, b, c][l] || a;
  const ink = '#19364a', red = '#b3261e', blue = '#2e5d91', teal = '#006963', muted = '#536a79', rule = '#9db4ba';
  const tx = (x, y, s, size, color, anchor) => G.text(x, y, String(s), { size: size || 16, color: color || ink, anchor: anchor || 'middle' });
  const ln = (x, y, X, Y, c, w, d) => '<line x1="' + x + '" y1="' + y + '" x2="' + X + '" y2="' + Y + '" stroke="' + c + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>';
  const under = (x1, x2, y, p, c) => p > 0 ? stroke('M ' + x1 + ' ' + y + ' L ' + x2 + ' ' + y, p, c, 2.5) : '';
  const wr = (x, y, parts, p, color, size) => p > 0 ? write(x, y, parts, p, { size: size || 21, color: color }) : '';
  const rg = (x, y, rx, ry, p, c) => p > 0 ? ring(x, y, rx, ry, p, c) : '';
  const sk = (d, p, c, w) => p > 0 ? stroke(d, p, c, w) : '';

  /* ---------- #10 pie ---------- */
  const PX = 250, PY = 76, PR = 62;
  const pol = (f, r) => [PX + r * Math.sin(2 * Math.PI * f), PY - r * Math.cos(2 * Math.PI * f)];
  const wedge = (j, fill, op) => {
    const a = pol(j / 12, PR), b = pol((j + 1) / 12, PR);
    return '<path d="M ' + PX + ' ' + PY + ' L ' + a.join(' ') + ' A ' + PR + ' ' + PR + ' 0 0 1 ' + b.join(' ') + ' Z" fill="' + fill + '" fill-opacity="' + op + '" stroke="#fff" stroke-width="1"/>';
  };
  function pieBase(l) {
    let s = '';
    for (let j = 0; j < 12; j++) s += wedge(j, '#e6efee', 1);
    s += '<circle cx="' + PX + '" cy="' + PY + '" r="' + PR + '" fill="none" stroke="' + ink + '" stroke-width="2"/>';
    for (let j = 0; j < 12; j++) { const e = pol(j / 12, PR); s += ln(PX, PY, e[0], e[1], rule, 1); }
    s += tx(PX, 150, T(l, '파이 한 판 = 12조각', 'One pie = 12 pieces', '一个派 = 12块'), 15, muted);
    return s;
  }
  const SETS = [[0, 3, red], [3, 6, blue], [6, 8, teal]];
  const NAMES = [['해럴드', 'Harold', '哈罗德'], ['무스', 'Moose', '驼鹿'], ['호저', 'Porcupine', '豪猪']];
  const CNT = [3, 3, 2];
  const LAB = [[392, 40], [392, 118], [104, 118]];
  function pieLayer(s, p, l) {
    const a = SETS[s][0], b = SETS[s][1], col = SETS[s][2], k = b - a;
    let o = '';
    for (let j = a; j < b; j++) { const u = clamp(p * k * 1.3 - (j - a)); if (u > 0) o += wedge(j, col, .7 * u); }
    const mid = pol((a + b) / 24, PR * .62);
    const r1 = pol(a / 12, PR + 6), r2 = pol(b / 12, PR + 6);
    o += sk('M ' + r1.join(' ') + ' A ' + (PR + 6) + ' ' + (PR + 6) + ' 0 0 1 ' + r2.join(' '), part(p, 0, .6), col, 4);
    o += rg(mid[0], mid[1], 15, 15, part(p, .3, .8), col);
    const lx = LAB[s][0], ly = LAB[s][1];
    if (p > .15) {
      o += tx(lx, ly, T(l, NAMES[s][0], NAMES[s][1], NAMES[s][2]), 17, col);
      o += tx(lx, ly + 19, T(l, CNT[s] + '조각', CNT[s] + ' pieces', CNT[s] + '块'), 15, col);
      const sx = lx + (lx > 250 ? -38 : 38);
      o += sk('M ' + sx + ' ' + (ly + (s === 0 ? 4 : -4)) + ' L ' + mid[0] + ' ' + mid[1], part(p, .45, .85), col, 1.8);
    }
    return o;
  }
  const rowY = [182, 225, 270];
  const pieRows = [
    (p, y) => wr(95, y, ['12 × ', ['1', '4'], ' = 3'], part(p, .2, .5), red) + wr(255, y, ['12 − 3 = 9'], part(p, .5, .75), ink) + wr(405, y, [['9', '12'], ' = ', ['3', '4']], part(p, .75, 1), teal) + under(360, 450, y + 18, part(p, .78, .95), red),
    (p, y) => wr(95, y, ['9 × ', ['1', '3'], ' = 3'], part(p, .2, .5), blue) + wr(255, y, ['9 − 3 = 6'], part(p, .5, .75), ink) + wr(405, y, [['6', '12'], ' = ', ['1', '2']], part(p, .75, 1), teal) + under(360, 450, y + 18, part(p, .85, 1), blue),
    (p, y) => wr(95, y, ['6 × ', ['1', '3'], ' = 2'], part(p, .2, .5), teal) + wr(255, y, ['6 − 2 = 4'], part(p, .5, .75), ink) + wr(405, y, [['4', '12'], ' = ', ['1', '3']], part(p, .75, 1), red) + under(360, 450, y + 18, part(p, .85, 1), red)
  ];
  const pieStep = s => (p, l) => pieLayer(s, p, l) + pieRows[s](p, rowY[s]);

  I.register(10, {
    prompt: [
      '파이를 12조각으로 똑같이 나눕니다. 해럴드가 전체의 1/4을 먹고, 무스가 남은 것의 1/3을, 호저가 그다음 남은 것의 1/3을 먹습니다. 남은 양은 처음 파이의 얼마입니까?',
      'A pie is cut into 12 equal pieces. Harold eats 1/4 of the whole pie, the moose eats 1/3 of what is left, and the porcupine eats 1/3 of what is left after that. What fraction of the original pie remains?',
      '一个派平均切成12块。哈罗德吃掉整个派的1/4，驼鹿吃掉剩下的1/3，豪猪再吃掉此时剩下的1/3。最后还剩原来派的几分之几？'
    ],
    base: pieBase,
    steps: [pieStep(0), pieStep(1), pieStep(2)]
  });

  /* ---------- #11 rover ---------- */
  const BX = 60, BW = 380, BY = 75, BH = 22, UNIT = BW / 6.5;
  function roverBase(l) {
    let s = tx(250, 48, '292,526,838 ' + T(l, '마일', 'miles', '英里'), 19, ink);
    s += ln(BX, 60, BX + BW, 60, ink, 1.5) + ln(BX, 55, BX, 65, ink, 1.5) + ln(BX + BW, 55, BX + BW, 65, ink, 1.5);
    s += '<rect x="' + BX + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" fill="#e6efee" stroke="' + ink + '" stroke-width="1.5"/>';
    for (let i = 1; i < 7; i++) s += ln(BX + i * UNIT, BY, BX + i * UNIT, BY + BH, rule, 1.2);
    s += tx(250, 126, '6.5 ' + T(l, '개월', 'months', '个月'), 17, ink);
    s += tx(250, 152, T(l, '평균 속력 = ? 마일/시', 'average speed = ? miles per hour', '平均速度 = ? 英里/小时'), 15, muted);
    return s;
  }
  const roverSteps = [
    (p, l) => {
      let o = '';
      for (let i = 0; i < 7; i++) {
        const w = i === 6 ? UNIT / 2 : UNIT, c = BX + i * UNIT + w / 2;
        o += wr(c, BY + BH / 2, [i === 6 ? '15' : '30'], part(p, i * .09, i * .09 + .13), red, 14);
      }
      o += rg(250, 122, 50, 15, part(p, .1, .5), red);
      o += wr(205, rowY[0], ['6.5 × 30 = 195 ≈ 200'], part(p, .6, 1), red);
      if (p > .9) o += tx(335, rowY[0] + 3, T(l, '일', 'days', '天'), 17, red, 'start');
      return o;
    },
    (p, l) => {
      let o = sk('M ' + BX + ' 107 L ' + (BX + BW) + ' 107', part(p, 0, .6), blue, 4);
      o += rg(BX + BW, 107, 6, 6, part(p, .4, .7), blue);
      o += wr(200, rowY[1], ['200 × 24 = 4,800 ≈ 5,000'], part(p, .35, 1), blue);
      if (p > .9) o += tx(352, rowY[1] + 3, T(l, '시간', 'hours', '小时'), 17, blue, 'start');
      return o;
    },
    (p, l) => {
      let o = rg(250, 46, 95, 17, part(p, 0, .35), teal);
      o += rg(250, 148, l === 1 ? 125 : 100, 14, part(p, .3, .6), teal);
      o += wr(190, rowY[2], ['300,000,000 ÷ 5,000 = 60,000'], part(p, .4, 1), teal, 19);
      o += under(40, 375, rowY[2] + 16, part(p, .9, 1), teal);
      if (p > .9) o += tx(386, rowY[2] + 3, T(l, '마일/시', 'miles/h', '英里/时'), 16, teal, 'start');
      return o;
    }
  ];
  I.register(11, {
    prompt: [
      '탐사선이 6.5개월 동안 292,526,838마일을 이동했습니다. 평균 속력을 시속(마일/시)으로 어림하면 얼마입니까?',
      'A spacecraft travels 292,526,838 miles in 6.5 months. Estimate its average speed in miles per hour.',
      '一艘探测器在6.5个月内飞行了292,526,838英里。请估算它的平均速度(单位：英里/小时)。'
    ],
    base: roverBase,
    steps: roverSteps
  });

  /* ---------- #12 enhance: note strip ---------- */
  const CX = 151, CY = 147, U = 32;
  const notes = [
    (p) => rg(CX, CY, 3 * U + 4, 3 * U + 4, part(p, 0, .6), red) +
      wr(125, 315, ['π × 3² = 9π'], part(p, .3, 1), red, 17) + under(65, 185, 328, part(p, .8, 1), red),
    (p) => [[CX + 1.5 * U, CY - 1.5 * U], [CX + 2.5 * U, CY], [CX + 1.5 * U, CY + 1.5 * U]]
      .map((c, i) => rg(c[0], c[1], 19, 19, part(p, i * .12, .45 + i * .12), blue)).join('') +
      wr(125, 340, ['3 × ', ['1', '4'], ' π = ', ['3π', '4']], part(p, .4, 1), blue, 17) + under(60, 190, 356, part(p, .85, 1), blue),
    (p) => rg(CX - U, CY, 2 * U + 4, 2 * U + 4, part(p, 0, .3), teal) +
      rg(CX - 2 * U, CY, U + 3, U + 3, part(p, .2, .4), red) + rg(CX, CY, U + 3, U + 3, part(p, .3, .5), red) +
      wr(365, 315, ['π·2² − 2·π·1² = 2π'], part(p, .35, .6), teal, 16) +
      wr(365, 340, ['2π + ', ['3π', '4'], ' = ', ['11π', '4']], part(p, .6, .8), ink, 17) +
      wr(365, 365, [['11π', '4'], ' ÷ 9π = ', ['11', '36']], part(p, .8, 1), teal, 17) + under(290, 450, 380, part(p, .92, 1), teal)
  ];
  I.enhance(12, {
    prompt: [
      '격자 한 칸의 한 변을 길이 1로 봅니다. 큰 원 안에서 색칠한 부분의 넓이는 큰 원 넓이의 몇 분의 몇입니까?',
      'Take the side of one grid square as one unit. What fraction of the area inside the large circle is shaded?',
      '把一个方格的边长看作1。涂色部分的面积占最外面大圆面积的几分之几？'
    ],
    notes: notes
  });
})();
