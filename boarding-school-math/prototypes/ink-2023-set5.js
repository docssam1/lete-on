/* Handwritten board solutions, AMC 8 2023 #13-15 (original drawings). */
(() => {
  'use strict';
  const W = window, P = W.GFIELDProcessInk, K = W.GFIELDInk2023;
  const { write, ring, swipe, stroke } = K;
  const C = n => Math.max(0, Math.min(1, n));
  const S = (p, a, b) => C((p - a) / (b - a));
  const T = (l, a, b, c) => [a, b, c][l] || a;
  const INK = '#19364a', MUTED = '#536a79', TEAL = '#006963', BLUE = '#2e5d91', RED = '#b3261e', GOLD = '#a84d12', RULE = '#bfd0d4';
  const tx = (x, y, s, size, color, anchor) => P.text(x, y, String(s), { size: size || 14, color: color || MUTED, anchor: anchor || 'middle' });
  const fade = (o, body) => o > 0 ? '<g opacity="' + C(o).toFixed(3) + '">' + body + '</g>' : '';
  const ln = (x1, y1, x2, y2, c, w, d) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>';
  const circ = (x, y, r, f, s) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="1.2"' : '') + '/>';
  const rect = (x, y, w, h, f, s) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + f + '" stroke="' + s + '" stroke-width="1"/>';
  const layer = (name, body) => body ? '<g data-ink="' + name + '">' + body + '</g>' : '';

  /* ---------- 13: course with repair (gold) and water (blue) stations ---------- */
  const X13 = i => 45 + i * 17, Y13 = 151;
  const base13 = l => {
    let a = ln(X13(0), Y13, X13(24), Y13, '#9fb4bb', 7);
    for (const i of [8, 16]) a += ln(X13(i), Y13, X13(i), 159, GOLD, 2) + circ(X13(i), 164, 5, GOLD);
    for (let k = 1; k <= 7; k++) a += ln(X13(k * 3), Y13, X13(k * 3), 143, BLUE, 2) + circ(X13(k * 3), 138, 5, BLUE);
    a += tx(X13(0), 184, T(l, '출발', 'Start', '起点'), 13) + tx(X13(24), 184, T(l, '도착', 'Finish', '终点'), 13);
    a += tx(X13(8) - 17, 169, '1', 12, GOLD) + tx(X13(9) + 16, 135, '3', 12, BLUE);
    a += circ(120, 34, 5, GOLD) + tx(130, 39, T(l, '정비소', 'repair', '维修站'), 13, INK, 'start');
    a += circ(300, 34, 5, BLUE) + tx(310, 39, T(l, '급수대', 'water', '饮水站'), 13, INK, 'start');
    return a;
  };
  const s13 = [
    (p, l) => layer('s13a',
      stroke('M' + X13(0) + ' 118 V112 H' + X13(8) + ' V118', S(p, 0, .4), GOLD, 3) +
      ring(X13(8), 164, 10, 10, S(p, .3, .6), GOLD) +
      write(113, 92, [['1', '3']], S(p, .45, .75), { size: 21, color: GOLD }) +
      write(250, 188, ['1 ÷ 3 = ', ['1', '3']], S(p, .65, 1), { size: 21, color: TEAL })),
    (p, l) => layer('s13b',
      ring(X13(9), 138, 10, 10, S(p, 0, .25), BLUE) +
      stroke('M' + X13(8) + ' 104 V98 H' + X13(9) + ' V104', S(p, .2, .45), RED, 3) +
      ln(X13(8), 104, X13(8), 144, RED, 1, '3 3').replace('<line', '<line opacity="' + S(p, .3, .5) + '"') +
      ln(X13(9), 104, X13(9), 132, RED, 1, '3 3').replace('<line', '<line opacity="' + S(p, .3, .5) + '"') +
      write(X13(8.5), 72, [['1', '24']], S(p, .4, .6), { size: 20, color: RED }) +
      write(250, 228, [['3', '8'], ' − ', ['1', '3'], ' = ', ['9', '24'], ' − ', ['8', '24'], ' = ', ['1', '24']], S(p, .5, 1), { size: 19, color: TEAL })),
    (p, l) => {
      let t = '';
      const n = Math.floor(S(p, 0, .5) * 24.999);
      for (let i = 0; i <= n; i++) t += ln(X13(i), 143, X13(i), 159, i === 8 || i === 9 ? RED : BLUE, i === 8 || i === 9 ? 3 : 1.4);
      return layer('s13c', t +
        stroke('M276 84 Q235 90 188 131 M196.7 128.9 L188 131 L190.5 122.4', S(p, .35, .6), RED, 2.5) +
        write(300, 84, ['2'], S(p, .4, .62), { size: 21, color: RED }) +
        fade(S(p, .55, .7), tx(318, 90, T(l, '마일', 'mi', '英里'), 15, RED, 'start')) +
        write(250, 270, ['24 × 2 = 48'], S(p, .6, 1), { size: 22, color: TEAL }) +
        fade(S(p, .9, 1), tx(340, 276, T(l, '마일', 'miles', '英里'), 16, TEAL, 'start')));
    }
  ];

  /* ---------- 14: three kinds of stamps, twenty each ---------- */
  const RY = [45, 90, 135], VAL = [5, 10, 25], FILL = ['#f7dec9', '#ccdfef', '#bfded7'], EDGE = [GOLD, BLUE, TEAL];
  const SX = k => 94 + k * 16;
  const base14 = l => {
    let a = tx(250, 24, T(l, '각 종류 20장', '20 of each kind', '每种各20张'), 13);
    for (let r = 0; r < 3; r++) {
      a += tx(54, RY[r] + 9, VAL[r] + '¢', 16, INK);
      for (let k = 0; k < 20; k++) a += rect(SX(k), RY[r] - 7, 12, 21, FILL[r], EDGE[r]);
    }
    return a;
  };
  const s14 = [
    (p, l) => layer('s14a',
      stroke('M418 40 H428 V148 H418', S(p, 0, .4), TEAL, 3) +
      write(462, 94, ['800'], S(p, .3, .5), { size: 21, color: TEAL }) +
      fade(S(p, .45, .6), tx(486, 100, '¢', 14, TEAL, 'start')) +
      write(250, 184, ['20 × (5 + 10 + 25) = 800'], S(p, .45, .8), { size: 18, color: INK }) +
      write(250, 210, ['800 − 710 = 90'], S(p, .75, 1), { size: 19, color: RED })),
    (p, l) => layer('s14b',
      swipe(362, RY[2] - 9, 52, 25, S(p, 0, .3), TEAL) +
      ring(SX(16) + 6, RY[2] + 3.5, 11, 15, S(p, .25, .45), RED) +
      stroke('M356 123 C356 110 350 104 342 99 M342 99 L351 99 M342 99 L344 108', S(p, .4, .65), BLUE, 2.5) +
      write(135, 236, ['3 × 25 = 75'], S(p, .55, .8), { size: 19, color: TEAL }) +
      write(360, 236, ['100 − 15 = 85'], S(p, .7, 1), { size: 19, color: RED }) +
      fade(S(p, .85, 1), tx(250, 256, T(l, '3장 ≤ 75, 4장은 100 또는 ≤ 85 → 90 불가', '3 stamps ≤ 75; 4 stamps give 100 or ≤ 85, never 90', '3张≤75；4张是100或≤85，凑不出90'), 13, MUTED))),
    (p, l) => layer('s14c',
      swipe(362, RY[2] - 9, 52, 25, S(p, 0, .3), RED) +
      swipe(SX(19) - 2, RY[1] - 9, 16, 25, S(p, .2, .4), RED) +
      swipe(SX(19) - 2, RY[0] - 9, 16, 25, S(p, .35, .55), RED) +
      write(150, 272, ['75 + 10 + 5 = 90'], S(p, .5, .8), { size: 19, color: RED }) +
      write(370, 272, ['60 − 5 = 55'], S(p, .75, 1), { size: 21, color: TEAL }))
  ];

  /* ---------- 15: ten blocks, one block replaced by a three-block detour ---------- */
  const X15 = i => 40 + 42 * i, Y15 = 153, YU = 111;
  const base15 = l => {
    let a = '';
    for (let i = 0; i <= 10; i++) a += ln(X15(i), 96, X15(i), 166, '#b9c9cc', 1.2);
    for (const y of [YU, Y15]) a += ln(X15(0), y, X15(10), y, RULE, 2);
    a += tx(X15(0), 84, T(l, '출발', 'Start', '起点'), 13) + tx(X15(10), 84, T(l, '도착', 'End', '终点'), 13);
    return a;
  };
  const DET = 'M' + X15(5) + ' ' + Y15 + ' V' + YU + ' H' + X15(6) + ' V' + Y15;
  const s15 = [
    (p, l) => layer('s15a',
      stroke('M' + X15(0) + ' ' + Y15 + ' H' + X15(5), S(p, 0, .5), BLUE, 4) +
      ring(X15(5), Y15, 8, 8, S(p, .45, .65), RED) +
      write(140, 188, ['0.5 ÷ 10 = 0.05'], S(p, .5, .8), { size: 19, color: BLUE }) +
      write(365, 188, ['10 − 5 = 5'], S(p, .7, 1), { size: 19, color: TEAL }) +
      fade(S(p, .85, 1), tx(140, 206, T(l, '마일/블록', 'mi per block', '英里/段'), 12) + tx(365, 206, T(l, '남은 분', 'minutes left', '剩余分钟'), 12))),
    (p, l) => layer('s15b',
      ln(X15(5) + 6, Y15, X15(6) - 6, Y15, GOLD, 3, '3 4') +
      ring(X15(5.5), Y15, 16, 9, S(p, 0, .2), GOLD) +
      stroke(DET, S(p, .15, .5), RED, 4) +
      write(236, 132, ['1'], S(p, .25, .35), { size: 16, color: RED }) +
      write(X15(5.5), 100, ['2'], S(p, .35, .45), { size: 16, color: RED }) +
      write(306, 132, ['3'], S(p, .45, .55), { size: 16, color: RED }) +
      write(140, 232, ['5 − 1 + 3 = 7'], S(p, .5, .8), { size: 19, color: RED }) +
      write(365, 232, ['7 × 0.05 = 0.35'], S(p, .7, 1), { size: 19, color: TEAL }) +
      fade(S(p, .9, 1), tx(450, 238, T(l, '마일', 'mi', '英里'), 14, TEAL, 'start'))),
    (p, l) => layer('s15c',
      stroke(DET + ' M' + X15(6) + ' ' + Y15 + ' H' + X15(10), S(p, 0, .5), TEAL, 3) +
      ring(X15(10), Y15, 9, 9, S(p, .4, .6), TEAL) +
      fade(S(p, .5, .7), tx(62, 274, T(l, '5분 =', '5 min =', '5分钟 ='), 16, INK, 'start')) +
      write(130, 272, [['1', '12']], S(p, .5, .7), { size: 20, color: BLUE }) +
      fade(S(p, .65, .75), tx(160, 276, T(l, '시간', 'h', '小时'), 15, BLUE, 'start')) +
      write(340, 272, ['0.35 × 12 = 4.2'], S(p, .7, 1), { size: 21, color: TEAL }) +
      fade(S(p, .95, 1), tx(440, 278, T(l, '마일/시', 'mph', '英里/时'), 14, TEAL, 'start')))
  ];

  K.register(13, {
    prompt: ['정비소 2곳이 코스를 같은 길이 셋으로, 급수대 7곳이 같은 코스를 같은 길이 여덟으로 나눕니다. 첫 정비소와 세 번째 급수대는 2마일 떨어져 있습니다. 코스는 모두 몇 마일인가요?',
      'Two repair stations cut a race course into three equal parts, and seven water stations cut the same course into eight equal parts. The first repair station and third water station are 2 miles apart. How many miles long is the course?',
      '两个维修站把赛道三等分，七个饮水站把同一赛道八等分。第一个维修站与第三个饮水站相距2英里。赛道全长多少英里？'],
    base: base13, steps: s13
  });
  K.register(14, {
    prompt: ['5센트, 10센트, 25센트 우표가 각각 20장씩 있습니다. 합계가 정확히 710센트가 되게 낼 때 쓸 수 있는 우표는 최대 몇 장인가요?',
      'There are 20 stamps each worth 5 cents, 10 cents and 25 cents. Using stamps that total exactly 710 cents, what is the greatest number of stamps that can be used?',
      '5分、10分、25分的邮票各有20张。若要恰好凑成710分，最多能用多少张邮票？'],
    base: base14, steps: s14
  });
  K.register(15, {
    prompt: ['10블록, 0.5마일 길을 1블록에 1분씩 걷습니다. 5블록을 걸은 뒤 다음 블록 하나가 막혀 3블록을 돌아가야 합니다. 원래 시간에 도착하려면 나머지 길을 시속 몇 마일로 걸어야 하나요?',
      'A 0.5-mile walk has 10 equal blocks, normally one minute per block. After 5 blocks, the next block is replaced by a 3-block detour. At what speed in miles per hour must the rest be walked to arrive on time?',
      '一条0.5英里的路共10段，平时每段走1分钟。走完5段后，下一段要改走3段绕行。为准时到达，其余路程每小时要走多少英里？'],
    base: base15, steps: s15
  });
})();
