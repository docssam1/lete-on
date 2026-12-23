// Handwritten board solutions for AMC 8 2023 #1-3 (fixed original-style drawings).
(() => {
  'use strict';
  const G = window.GFIELDProcessInk;
  const {write, ring, swipe, stroke} = window.GFIELDInk2023;
  const BLUE = '#2563eb', TEAL = '#006963', RED = '#c0392b', INK = '#26343b', MUTE = '#6b7b83', PURPLE = '#7c3aed';
  const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const T = (x, y, s, size, color, anchor) => G.text(x, y, s, {size: size || 18, color: color || INK, anchor: anchor || 'middle'});
  const L = (x1, y1, x2, y2, color, width, dash) => G.line(x1, y1, x2, y2, {color: color || INK, width: width || 1.6, dash});
  const W = (l, ko, en, zh) => [ko, en, zh][l];
  const poly = (pts, fill, stroke, w) => '<polygon points="' + pts.map(q => q.join(',')).join(' ') +
    '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 1.6) + '" stroke-linejoin="round"/>';
  const reg = window.GFIELDInk2023.register;

  /* ---------- 1 : (8×4+2) − (8+4×2) ---------- */
  reg(1, {
    prompt: [
      '(8 × 4 + 2) − (8 + 4 × 2)의 값을 구하시오.',
      'Find the value of (8 × 4 + 2) − (8 + 4 × 2).',
      '求 (8 × 4 + 2) − (8 + 4 × 2) 的值。'],
    // every token is anchored at its own centre x, so rings/pointers never depend on text width
    base: l => T(104, 48, '(', 24) + T(150, 48, '8 × 4', 24) + T(204, 48, '+', 24) +
      T(228, 48, '2', 24) + T(248, 48, ')', 24) + T(284, 48, '−', 24) +
      T(318, 48, '(', 24) + T(338, 48, '8', 24) + T(362, 48, '+', 24) +
      T(410, 48, '4 × 2', 24) + T(452, 48, ')', 24) +
      T(124, 100, '①', 16, MUTE) + T(444, 108, '②', 16, MUTE),
    steps: [
      (p, l) => ring(150, 41, 38, 17, seg(p, 0, .25), BLUE) +
        stroke('M150 62 Q128 108 158 150 M149 141 L158 151 L168 143', seg(p, .2, .45), BLUE, 2.4) +
        write(250, 182, ['8 × 4 + 2 = 32 + 2 = 34'], seg(p, .45, 1), {size: 22, color: BLUE}),
      (p, l) => ring(410, 41, 38, 17, seg(p, 0, .2), RED) +
        stroke('M410 62 Q440 115 395 160 M386 150 L395 161 L404 151', seg(p, .15, .35), RED, 2.4) +
        write(250, 225, ['8 + 4 × 2 = 8 + 8 = 16'], seg(p, .35, .65), {size: 21, color: RED}) +
        write(250, 270, ['34 − 16 = 18'], seg(p, .65, .92), {size: 24, color: TEAL}) +
        ring(250, 263, 78, 20, seg(p, .88, 1), TEAL) +
        (p >= .97 ? T(400, 272, 'D', 26, TEAL) : '')
    ]
  });

  /* ---------- 2 : folded paper, cut corner ---------- */
  // folded square x70..140,y78..148 ; cut joins edge midpoints next to corner (140,148)
  // open sheet x260..400,y8..148, centre (330,78)
  const baseFold = l =>
    poly([[70, 78], [140, 78], [140, 148], [70, 148]], '#e5eef4', INK) +
    L(140, 113, 105, 148, MUTE, 1.8, '4 4') +
    T(105, 68, W(l, '접은 종이', 'folded', '折叠'), 14, MUTE) +
    poly([[260, 8], [400, 8], [400, 148], [260, 148]], '#ffffff', INK) +
    L(330, 8, 330, 148, MUTE, 1.2, '4 4') + L(260, 78, 400, 78, MUTE, 1.2, '4 4') +
    G.dot(330, 78, 3.5, {fill: MUTE, stroke: 'none'}) +
    T(330, 164, W(l, '펼친 종이', 'unfolded', '展开'), 14, MUTE) +
    stroke('M168 80 L224 80 M214 73 L225 80 L214 87', 1, MUTE, 1.6);
  const tris = [ // four triangles meeting at centre (330,78), each with the right angle at the centre
    [[330, 78], [330, 43], [295, 78]], [[330, 78], [330, 43], [365, 78]],
    [[330, 78], [330, 113], [365, 78]], [[330, 78], [330, 113], [295, 78]]];
  reg(2, {
    prompt: [
      '정사각형 종이를 두 번 접어 작은 정사각형을 만들고, 겹친 모서리 하나를 대각선으로 잘라 낸 뒤 펼친다. 펼친 모양은 어느 것인가?',
      'A square sheet is folded twice into a smaller square, one corner is snipped off along a diagonal cut, and the sheet is opened. What does the opened sheet look like?',
      '一张正方形纸对折两次成小正方形，沿对角线剪去一个角后再展开。展开后是什么形状？'],
    base: baseFold,
    steps: [
      (p, l) => ring(140, 148, 14, 14, seg(p, 0, .25), RED) +
        stroke('M148 138 Q235 20 322 72', seg(p, .2, .6), RED, 2.4) +
        stroke('M311 68 L323 73 L316 84', seg(p, .58, .65), RED, 2.4) +
        ring(330, 78, 13, 13, seg(p, .55, .8), RED) +
        (p > .75 ? T(160, 200, W(l,'잘린 모서리 = 중심', 'cut corner = centre', '剪角 = 中心'), 19, RED) : ''),
      (p, l) => {
        let h = '';
        for (let i = 0; i < 4; i++) {
          const q = seg(p, i * .2, i * .2 + .2);
          if (q > 0) h += poly(tris[i], 'rgba(124,58,237,' + (0.45 * q).toFixed(2) + ')', PURPLE, 1.6);
        }
        return h + T(70, 225, W(l, '잘려 나온 조각', 'cut-off pieces', '剪下的小三角形'), 15, PURPLE, 'start') +
          write(250, 225, ['1 → 2 → 4'], seg(p, .55, 1), {size: 22, color: BLUE}) +
          ring(250, 218, 62, 19, seg(p, .9, 1), BLUE);
      },
      (p, l) => {
        const v = [[330, 43], [365, 78], [330, 113], [295, 78]];
        const a = seg(p, 0, .35), b = seg(p, .2, .5);
        let d = 'M' + v[0].join(' ');
        for (let i = 1; i < 4; i++) d += ' L' + v[i].join(' ');
        d += ' L' + v[0].join(' ');
        return (a > 0 ? poly([[260, 8], [400, 8], [400, 148], [260, 148]], 'rgba(0,105,99,' + (0.14 * a).toFixed(2) + ')', INK, 1.6) : '') +
          (b > 0 ? poly(v, 'rgba(255,255,255,' + b.toFixed(2) + ')', 'none') : '') +
          // original fold lines, centre dot and step-1 centre mark stay visible on top
          L(330, 8, 330, 43, MUTE, 1.2, '4 4') + L(330, 113, 330, 148, MUTE, 1.2, '4 4') +
          L(260, 78, 295, 78, MUTE, 1.2, '4 4') + L(365, 78, 400, 78, MUTE, 1.2, '4 4') +
          G.dot(330, 78, 3.5, {fill: MUTE, stroke: 'none'}) +
          ring(330, 78, 13, 13, b, RED) +
          stroke(d, seg(p, .2, .7), TEAL, 3.4) +
          ring(330, 78, 52, 52, seg(p, .55, .8), TEAL) +
          write(250, 270, ['◇'], seg(p, .7, .9), {size: 24, color: TEAL}) +
          (p >= .9 ? T(300, 272, 'E', 26, TEAL, 'middle') : '') +
          T(190, 272, W(l, '가운데 구멍', 'hole in centre', '中间的洞'), 16, TEAL, 'end') +
          T(330, 182, W(l, '↑ 뚫린 마름모', '↑ empty diamond', '↑ 空的菱形'), 14, TEAL);
      }
    ]
  });

  /* ---------- 3 : wind chill model ---------- */
  reg(3, {
    prompt: [
      '추정식 W = T − 0.7 × S에서 T는 기온(°F), S는 풍속(mph)이다. T = 36 °F, S = 18 mph일 때 W에 가장 가까운 °F 값은?',
      'In the estimate W = T − 0.7 × S, T is the air temperature in °F and S is wind speed in mph. For T = 36 °F and S = 18 mph, which whole °F value is closest to W?',
      '估算式 W = T − 0.7 × S 中，T 为气温(°F)，S 为风速(mph)。当 T = 36 °F，S = 18 mph 时，W 最接近多少 °F？'],
    // W, =, T, − and "0.7 × S" are separate tokens anchored at their own centre x
    base: l => T(130, 48, 'W', 26) + T(172, 48, '=', 26) + T(212, 48, 'T', 26) +
      T(250, 48, '−', 26) + T(301, 48, '0.7', 26) + T(331, 48, '×', 26) + T(352, 48, 'S', 26) +
      T(120, 112, 'T = 36 °F', 20, BLUE) + T(380, 112, 'S = 18 mph', 20, RED),
    steps: [
      (p, l) => ring(120, 105, 60, 18, seg(p, 0, .15), BLUE) + ring(380, 105, 66, 18, seg(p, 0, .15), RED) +
        stroke('M135 86 Q170 74 208 62 M197 59 L209 61 L204 72', seg(p, .1, .3), BLUE, 2.2) +
        stroke('M370 86 Q362 74 352 62 M350 73 L352 61 L362 66', seg(p, .1, .3), RED, 2.2) +
        write(250, 182, ['W = 36 − 0.7 × 18'], seg(p, .3, 1), {size: 24, color: TEAL}),
      (p, l) => ring(322, 41, 62, 19, seg(p, 0, .15), RED) +
        stroke('M305 62 Q262 110 262 158 M254 147 L262 159 L270 147', seg(p, .12, .3), RED, 2.2) +
        write(250, 225, ['0.7 × 18 = 12.6'], seg(p, .3, .6), {size: 22, color: RED}) +
        ring(130, 41, 22, 21, seg(p, .55, .7), TEAL) +
        write(250, 270, ['36 − 12.6 = 23.4 ≈ 23 °F'], seg(p, .6, .92), {size: 22, color: TEAL}) +
        swipe(120, 282, 260, 6, seg(p, .9, 1), TEAL) +
        (p >= .97 ? T(430, 272, 'B', 26, TEAL) : '')
    ]
  });
})();
