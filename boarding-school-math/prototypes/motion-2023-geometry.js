// 2023 AMC 8 #7. Derive the equations before using them to check the rectangle.
(() => {
  'use strict';
  const {C, line, rect, dot, text, frac, mix, part} = window.GFIELDProcessInk;
  const label = (x, y, value, size = 20, color = C.ink, anchor = 'middle') =>
    text(x, y, value, {size, color, anchor});
  const horizontal = (x1, y, x2, color = C.line) => line(x1, y, x2, y, {color, width: 1});
  const dotAt = (x, y, color, r = 5) => dot(x, y, r, {fill: color, stroke: C.paper});
  const ab = x => x / 3;
  const cd = x => 10 - x / 2;

  function derive(stage, progress, locale) {
    const rising = stage === 1;
    const color = rising ? C.teal : C.gold;
    const intercept = rising ? 0 : 10;
    const run = rising ? 3 : 2;
    const rise = rising ? 1 : -1;
    const yAt = rising ? ab : cd;
    const names = rising ? ['A', 'B'] : ['C', 'D'];
    const xPos = x => 58 + 38 * x;
    const bottom = rising ? -1 : 7;
    const yPos = y => 244 - 38 * (y - bottom);
    const slopeLabel = ['기울기', 'Slope', '斜率'][locale];
    const interceptLabel = ['y절편', 'y-intercept', 'y 轴截距'][locale];
    const equationLabel = ['직선의 방정식', 'Equation of the line', '直线的方程'][locale];
    let drawing = label(144, 28, names.join(''), 22, color);
    for (let x = 0; x <= 5; x++) {
      drawing += line(xPos(x), 54, xPos(x), 244, {color: C.line, width: 1});
      drawing += label(xPos(x), 266, x, 15, C.muted);
    }
    for (let y = bottom; y <= bottom + 5; y++) {
      drawing += horizontal(58, yPos(y), 248);
      drawing += label(46, yPos(y) + 5, y, 15, C.muted, 'end');
    }
    drawing += line(58, 50, 58, 244, {width: 2}) + label(47, 41, 'y', 15) + label(248, 288, 'x', 15);
    if (rising) drawing += horizontal(58, yPos(0), 250, C.ink);
    const dx = part(progress, 0, .24);
    const dy = part(progress, .22, .44);
    const high = yPos(intercept);
    const end = yPos(intercept + rise);
    drawing += line(58, high, xPos(run * dx), high, {color: C.blue, width: 3, dash: '5 4'});
    if (dx > .2) {
      drawing += label((58 + xPos(run * dx)) / 2, high + (rising ? 24 : -10), 'Δx = ' + run, 16, C.blue);
    }
    if (dy > 0) {
      drawing += line(xPos(run), high, xPos(run), mix(high, end, dy), {color, width: 3, dash: '5 4'});
      drawing += label(xPos(run) + 9, (high + end) / 2 + 5, 'Δy = ' + (rising ? '1' : '−1'), 15, color, 'start');
    }
    const extension = part(progress, .69, .94);
    if (extension > 0) {
      const x = 5 * extension;
      drawing += line(58, high, xPos(x), yPos(yAt(x)), {color, width: 2.8});
    }
    if (progress >= .53) {
      drawing += dot(58, high, 10, {fill: C.paper, stroke: color, width: 2});
    }
    drawing += dotAt(58, high, color) + dotAt(xPos(run), end, color);
    drawing += label(66, high + (rising ? -24 : 45), names[0] + '(0, ' + intercept + ')', 17, color, 'start');
    drawing += label(xPos(run) + 6, end + (rising ? -12 : 22), names[1] + '(' + run + ', ' + (intercept + rise) + ')', 17, color, 'start');
    drawing += line(269, 42, 269, 266, {color: C.line, width: 1});
    drawing += label(284, 51, slopeLabel, 19, C.muted, 'start');
    if (progress >= .27) {
      drawing += label(315, 88, 'm =', 22);
      drawing += frac(381, 82, 'Δy', 'Δx', {size: 20, color: C.ink});
      if (progress >= .44) {
        drawing += label(425, 88, '=', 22) + frac(462, 82, rising ? '1' : '−1', run, {size: 21, color});
      }
    }
    if (progress >= .53) drawing += label(284, 147, interceptLabel + '  ' + intercept, 19, color, 'start');
    if (progress >= .69) {
      drawing += label(284, 198, equationLabel, 19, C.muted, 'start');
      drawing += label(322, 242, rising ? 'y =' : 'y = 10 −', 24, color);
      drawing += frac(rising ? 359 : 391, 235, 'x', run, {size: 22, color});
    }
    return drawing;
  }

  function compare(progress, locale) {
    const xPos = x => 50 + 38 * (x - 13);
    const yPos = y => 254 - 38 * (y - 1);
    const font = 18;
    const x = mix(15, 16, part(progress, .54, .90));
    const xStart = xPos(15), xEnd = xPos(16);
    const abAtLeft = ab(15), cdAtLeft = cd(15);
    let drawing = rect(xStart, 45, xEnd - xStart, 209, {fill: '#edf5f9'});
    for (let tick = 13; tick <= 18; tick++) {
      drawing += line(xPos(tick), 45, xPos(tick), 254, {color: C.line, width: 1});
      drawing += label(xPos(tick), 276, tick, 16, C.muted);
    }
    for (let tick = 1; tick <= 6; tick++) {
      drawing += horizontal(50, yPos(tick), 250);
      drawing += label(39, yPos(tick) + 5, tick, 16, C.muted, 'end');
    }
    drawing += label(40, 40, 'y', 17) + label(245, 295, 'x', 17);
    drawing += rect(xStart, yPos(5), xEnd - xStart, yPos(3) - yPos(5), {fill: '#dcecf4', stroke: C.ink, width: 2.4});
    drawing += line(272, 40, 272, 276, {color: C.line, width: 1});
    drawing += label(284, 57, '15 ≤ x ≤ 16', 21, C.ink, 'start');
    drawing += label(284, 88, '3 ≤ y ≤ 5', 21, C.ink, 'start');
    const approach = mix(13, x, part(progress, 0, .24));
    for (const [fn, color, dash] of [[ab, C.teal, undefined], [cd, C.gold, '5 4']]) {
      drawing += line(xPos(13), yPos(fn(13)), xPos(approach), yPos(fn(approach)), {color, width: 3, dash});
    }
    if (progress >= .24) {
      drawing += line(xPos(x), 45, xPos(x), 254, {color: C.blue, dash: '3 4', width: 2});
      drawing += dot(xStart, yPos(abAtLeft), 8, {fill: C.paper, stroke: C.teal, width: 2.4});
      drawing += label(xStart - 8, yPos(abAtLeft) - 10, '(15, 5)', font, C.teal, 'end');
      drawing += dotAt(xPos(x), yPos(ab(x)), C.teal);
      drawing += label(284, 117, 'AB', font, C.teal, 'start');
      drawing += label(337, 144, 'y =', font, C.teal);
      drawing += frac(375, 140, '15', '3', {size: 17, color: C.teal});
      drawing += label(420, 144, '= 5', font, C.teal);
    }
    if (progress >= .38) {
      drawing += dotAt(xStart, yPos(cdAtLeft), C.gold);
      drawing += dotAt(xPos(x), yPos(cd(x)), C.gold);
      drawing += label(xStart - 8, yPos(cdAtLeft) + 21, '(15, 2.5)', font, C.gold, 'end');
      drawing += label(284, 184, 'CD', font, C.gold, 'start');
      drawing += label(347, 210, 'y = 10 −', font, C.gold);
      drawing += frac(403, 206, '15', '2', {size: 17, color: C.gold});
      drawing += label(453, 210, '= 2.5', font, C.gold);
    }
    if (progress >= .61) {
      drawing += label(284, 255, 'AB   y > 5', font, C.teal, 'start');
      drawing += label(284, 282, 'CD   y ≤ 2.5 < 3', font, C.gold, 'start');
      drawing += label(482, 255, 'x > 15', 15, C.muted, 'end');
    }
    if (progress >= .9) {
      drawing += label(150, 26, ['교점 (15, 5) 한 개', 'One intersection at (15, 5)', '唯一的交点 (15, 5)'][locale], 17, C.teal);
    }
    return drawing;
  }

  const cues = [
    [
      [0, 'A에서 B까지 x와 y는 각각 얼마나 변하나요?', 'How much do x and y change from A to B?', '从 A 到 B，x 和 y 分别变化了多少？'],
      [.44, '기울기는 y의 변화량을 x의 변화량으로 나눈 1/3이에요.', 'Divide the change in y by the change in x. The slope is 1/3.', '用 y 的变化量除以 x 的变化量，得斜率 1/3。'],
      [.69, 'x = 0인 점 A의 y좌표가 0이므로 y = x/3이에요.', 'Point A gives a y-intercept of 0, so y = x/3.', 'A 点的横坐标是 0，纵坐标是 0，所以 y = x/3。']
    ],
    [
      [0, 'C에서 D까지 x는 늘고 y는 줄어요. 기울기의 부호는 무엇일까요?', 'From C to D, x increases and y decreases. What is the sign of the slope?', '从 C 到 D，x 增大而 y 减小。斜率是正数还是负数？'],
      [.44, 'x가 2만큼 늘 때 y가 1만큼 줄어 기울기는 −1/2이에요.', 'The change in y is −1 and the change in x is 2, giving a slope of −1/2.', 'x 增加 2，y 减少 1，所以斜率是 −1/2。'],
      [.69, 'x = 0인 점 C의 y좌표가 10이므로 y = 10 − x/2이에요.', 'Point C gives a y-intercept of 10, so y = 10 − x/2.', 'C 点的横坐标是 0，纵坐标是 10，所以 y = 10 − x/2。']
    ],
    [
      [0, '직사각형의 왼쪽 변은 x = 15예요. 두 방정식에 15를 대입해요.', 'The rectangle’s left edge is at x = 15. Substitute 15 into both equations.', '长方形左边的横坐标是 15。把 x = 15 代入两个方程。'],
      [.24, 'AB에서는 y = 5가 나와 왼쪽 위 꼭짓점에 닿아요.', 'AB gives y = 5 and touches the upper-left corner.', 'AB 上的 y = 5，正好经过左上顶点。'],
      [.38, 'CD에서는 y = 2.5가 나와 아랫변의 높이 3보다 낮아요.', 'CD gives y = 2.5, below the bottom edge at y = 3.', 'CD 上的 y = 2.5，低于 y = 3 的底边。'],
      [.61, 'x가 커지면 AB는 더 높아지고 CD는 더 낮아져요. 두 직선 모두 직사각형에 다시 닿을 수 없어요.', 'As x increases, AB rises and CD falls. Neither can meet the boundary farther right.', '随着 x 增大，AB 上升，CD 下降，因此往右两条直线都不会碰到边界。'],
      [.9, 'x = 15에서 찾은 꼭짓점 (15, 5)이 유일한 교점이에요.', 'The corner (15, 5) is the only intersection.', '左上顶点 (15, 5) 是唯一的交点。']
    ]
  ];
  window.GFIELDProcess2023 = Object.assign(window.GFIELDProcess2023 || {}, {
    7: (stage, progress, locale) => stage === 3 ? compare(progress, locale) : derive(stage, progress, locale)
  });
  window.GFIELDProcessCues2023 = Object.assign(window.GFIELDProcessCues2023 || {}, {
    7: (stage, progress, locale) => cues[stage - 1].findLast(([start]) => progress >= start)[locale + 1]
  });
})();
