// Handwritten board solutions for AMC 8 2023 #4, #5, #6 (original fixed drawings).
(() => {
  'use strict';
  const G = window.GFIELDProcessInk;
  const I = window.GFIELDInk2023;
  const {write, ring, swipe, stroke} = I;
  const T = '#006963', B = '#1f5fa8', R = '#c0392b', INK = '#26323a', MUTE = '#6b7780';
  const P = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const W = (l, ko, en, zh) => [ko, en, zh][l];
  const txt = (x, y, s, size = 14, color = MUTE, anchor = 'middle') => G.text(x, y, s, {size, color, anchor});
  const box = (x, y, w, h, fill, st, dash) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + fill +
    '" stroke="' + st + '" stroke-width="1.3"' + (dash ? ' stroke-dasharray="4 3"' : '') + '/>';
  const ln = (x1, y1, x2, y2, color = MUTE, w = 1.3) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color +
    '" stroke-width="' + w + '" stroke-linecap="round"/>';
  const pw = (x, y, b, e, p, color, size = 22) =>
    write(x - 6, y, [b], P(p, 0, .6), {size, color}) + write(x + 8, y - 9, [e], P(p, .5, 1), {size: size * .6, color});

  // ---------- #4 spiral ----------
  const cells = [[3, 3]];
  for (let len = 1, d = 0; cells.length < 49; len++) {
    for (let k = 0; k < 2 && cells.length < 49; k++, d++) {
      const [dx, dy] = [[1, 0], [0, -1], [-1, 0], [0, 1]][d % 4];
      for (let j = 0; j < len && cells.length < 49; j++) {
        const [x, y] = cells[cells.length - 1];
        cells.push([x + dx, y + dy]);
      }
    }
  }
  const CS = 20, GL = 15, GT = 6, targets = [39, 19, 23, 47];
  const cc = n => [GL + (cells[n - 1][0] + .5) * CS, GT + (cells[n - 1][1] + .5) * CS];
  const bx = i => 218 + 72 * i;
  const num = (n, color) => { const [x, y] = cc(n); return txt(x, y + 4.5, String(n), 12, color); };
  function spiralBase(l) {
    let h = '';
    for (let i = 1; i <= 49; i++) {
      const [x, y] = cells[i - 1], sel = targets.includes(i);
      h += box(GL + x * CS, GT + y * CS, CS, CS, sel ? '#e3f1ef' : '#fff', sel ? T : '#b8c2c8');
      if (i <= 7) h += num(i, INK);
    }
    h += txt(330, 38, W(l, '색칠한 네 칸', 'The four shaded cells', '四个阴影方格'), 15, MUTE);
    for (let i = 0; i < 4; i++) h += box(bx(i) - 30, 62, 60, 40, '#fff', '#b8c2c8', true) + txt(bx(i), 75, '?', 13, MUTE);
    return h;
  }
  function trail(a, b, p) {
    const upto = a + (b - a) * p;
    let d = 'M' + cc(a).join(' '), h = '';
    for (let n = a + 1; n <= b; n++) d += ' L' + cc(n).join(' ');
    h += stroke(d, P(p, 0, 1), B, 2);
    for (let n = a + 1; n <= b; n++) if (n <= upto + .001 && !targets.includes(n)) h += num(n, INK);
    for (let n = a + 1; n <= b; n++) if (n <= upto + .001 && targets.includes(n)) h += num(n, T);
    return h;
  }
  const cellRing = (n, p, color) => ring(cc(n)[0], cc(n)[1], 12, 12, p, color);
  register4();
  function register4() {
    I.register(4, {
      prompt: [
        '1부터 49까지의 자연수를 7×7 표의 가운데에서 시작해 소용돌이 모양으로 바깥쪽으로 쓴다. 색칠한 네 칸 중 소수가 들어 있는 칸은 몇 개인가?',
        'The whole numbers 1 through 49 are written in a 7 by 7 grid, spiraling outward from the center. How many of the four shaded cells contain a prime number?',
        '把 1 到 49 从 7×7 方格中心起呈螺旋形向外填写。四个阴影方格中有多少个质数？'],
      base: spiralBase,
      steps: [
        (p, l) => {
          let h = trail(7, 25, P(p, 0, .75));
          h += cellRing(19, P(p, .7, .9), T) + cellRing(23, P(p, .85, 1), T);
          h += write(120, 182, ['19'], P(p, .75, .92), {size: 24, color: T}) + write(340, 182, ['23'], P(p, .88, 1), {size: 24, color: T});
          if (p > .8) h += txt(120, 200, W(l, '왼쪽 가운데', 'left middle', '左边中间'), 13) + txt(340, 200, W(l, '아래쪽 가운데', 'bottom middle', '底边中间'), 13);
          return h;
        },
        (p, l) => {
          let h = trail(25, 49, P(p, 0, .6));
          h += swipe(GL, GT, CS, 3 * CS, P(p, .55, .7), B) + swipe(GL, GT + 6 * CS, 7 * CS, CS, P(p, .62, .8), B);
          h += cellRing(39, P(p, .7, .82), R) + cellRing(47, P(p, .78, .9), T);
          h += write(110, 225, ['37 , 38 , 39'], P(p, .55, .8), {size: 20, color: B}) + write(380, 225, ['43 , … , 49'], P(p, .65, .85), {size: 20, color: B});
          targets.forEach((v, i) => { h += write(bx(i), 96, [String(v)], P(p, .55 + i * .1, .7 + i * .1), {size: 22, color: i ? T : R}); });
          return h;
        },
        (p, l) => {
          let h = ring(bx(0), 82, 35, 24, P(p, 0, .25), R) + cellRing(39, P(p, 0, .25), R);
          h += write(bx(0), 128, ['3 × 13'], P(p, .2, .5), {size: 16, color: R});
          for (let i = 1; i < 4; i++) {
            const u = P(p, .4 + .15 * (i - 1), .55 + .15 * (i - 1)), x = bx(i);
            h += ring(x, 82, 35, 24, u, T) + cellRing(targets[i], u, T) + stroke('M' + (x - 9) + ' 126 L' + (x - 2) + ' 134 L' + (x + 11) + ' 118', u, T, 3);
          }
          h += write(130, 262, ['39 = 3 × 13'], P(p, .25, .6), {size: 22, color: R});
          h += write(370, 262, ['19 , 23 , 47'], P(p, .6, 1), {size: 22, color: T});
          if (p > .9) h += txt(130, 286, W(l, '합성수', 'composite', '合数'), 13, R) + txt(370, 286, W(l, '모두 소수', 'all prime', '全是质数'), 13, T);
          return h;
        }
      ]
    });
  }

  // ---------- #5 trout ----------
  const SX = 40, U = 70;
  I.register(5, {
    prompt: [
      '호수에서 잡은 물고기 180마리 표본에 송어가 30마리 있다. 호수 전체의 비율이 표본과 같고 송어가 250마리일 때, 호수의 물고기는 모두 몇 마리인가?',
      'A sample of 180 fish from a lake includes 30 trout. If the whole lake has the same ratio and contains 250 trout, how many fish are in the lake?',
      '从湖中取样的 180 条鱼里有 30 条鳟鱼。若全湖比例相同且共有 250 条鳟鱼，湖里一共有多少条鱼？'],
    base: l => {
      let h = txt(SX, 18, W(l, '표본', 'Sample', '样本'), 14, INK, 'start');
      h += box(SX, 24, 6 * U, 32, '#fff', '#8a969c') + box(SX, 24, U, 32, '#d7ecea', T) + txt(SX + U / 2, 46, '30', 18, T);
      h += ln(SX, 66, SX + 6 * U, 66, INK, 1.6) + txt(250, 82, W(l, '물고기 180마리', '180 fish', '180 条鱼'), 14, INK);
      h += txt(SX, 100, W(l, '호수', 'Lake', '湖'), 14, INK, 'start');
      h += box(SX, 106, 6 * U, 32, '#fff', '#8a969c', true) + box(SX, 106, U, 32, '#d7ecea', T) + txt(SX + U / 2, 128, '250', 18, T);
      h += txt(484, 128, '?', 20, MUTE);
      return h;
    },
    steps: [
      (p, l) => {
        let h = '';
        for (let i = 1; i < 6; i++) h += ln(SX + i * U, 24, SX + i * U, 56, B, 2).replace('/>', ' opacity="' + (P(p, (i - 1) / 8, i / 8) > .5 ? 1 : 0) + '"/>');
        h += ring(SX + U / 2, 40, 40, 21, P(p, .55, .75), T) + swipe(SX, 60, 6 * U, 12, P(p, .6, .8), B);
        h += write(250, 182, [['30', '180'], ' = ', ['1', '6']], P(p, .7, 1), {size: 26, color: T});
        return h;
      },
      (p, l) => {
        let h = '';
        for (let i = 1; i < 6; i++) {
          const u = P(p, (i - 1) / 7, i / 7);
          if (u > 0) h += box(SX + i * U, 106, U, 32, '#dbe9f6', B) + write(SX + i * U + U / 2, 122, ['250'], u, {size: 18, color: B});
        }
        h += stroke('M' + SX + ' 146 L' + (SX + 6 * U) + ' 146', P(p, .6, .8), R, 3) + ring(SX + 3 * U, 122, 3 * U + 4, 22, P(p, .55, .75), R);
        h += write(250, 225, ['6 × 250'], P(p, .7, .88), {size: 26, color: B});
        h += write(250, 270, ['= 1500'], P(p, .88, 1), {size: 30, color: T});
        return h;
      }
    ]
  });

  // ---------- #6 digits ----------
  const TX = [170, 225, 280, 335], TD = ['0', '2', '2', '3'];
  I.register(6, {
    prompt: [
      '숫자 0, 2, 2, 3을 각각 한 번씩 □^□ × □^□의 네 칸에 넣는다. 만들 수 있는 가장 큰 값은 얼마인가?',
      'The digits 0, 2, 2 and 3 are each placed once in the four boxes of □^□ × □^□. What is the greatest value the product can have?',
      '把数字 0、2、2、3 各用一次填入 □^□ × □^□ 的四个方框。乘积的最大值是多少？'],
    base: l => {
      let h = '';
      TX.forEach((x, i) => { h += box(x - 20, 16, 40, 40, '#fff', '#8a969c') + txt(x, 45, TD[i], 24, INK); });
      h += box(102, 100, 36, 36, '#f3f6f7', '#8a969c') + box(140, 82, 26, 26, '#f3f6f7', '#8a969c');
      h += txt(198, 128, '×', 26, INK);
      h += box(232, 100, 36, 36, '#f3f6f7', '#8a969c') + box(270, 82, 26, 26, '#f3f6f7', '#8a969c');
      h += txt(340, 126, '= ?', 24, MUTE);
      return h;
    },
    steps: [
      (p, l) => {
        let h = '';
        if (p < .45) {
          const u = P(p, 0, .3);
          h += write(120, 126, ['0'], u, {size: 26, color: R}) + write(153, 104, ['2'], u, {size: 16, color: R});
          h += stroke('M104 134 L136 102', P(p, .25, .45), R, 3);
        }
        h += pw(110, 182, '0', '2', P(p, .1, .4), R, 22) + write(180, 182, ['= 0 ✗'], P(p, .3, .5), {size: 20, color: R});
        if (p >= .45) {
          const u = P(p, .5, .85);
          h += ring(TX[0], 36, 24, 24, P(p, .45, .6), T) + stroke('M170 58 C170 70 150 70 153 82', P(p, .5, .75), T, 2.5);
          h += write(120, 126, ['2'], u, {size: 26, color: T}) + write(153, 104, ['0'], P(p, .6, .9), {size: 17, color: T});
        }
        h += pw(340, 182, '2', '0', P(p, .6, .9), T, 22) + write(395, 182, ['= 1'], P(p, .85, 1), {size: 22, color: T});
        return h;
      },
      (p, l) => {
        let h = ring(TX[2], 36, 24, 24, P(p, 0, .15), B) + ring(TX[3], 36, 24, 24, P(p, .05, .2), B);
        h += stroke('M335 58 C335 80 262 70 250 100', P(p, .1, .3), B, 2.5);
        h += write(250, 126, ['3'], P(p, .25, .4), {size: 26, color: B}) + write(283, 104, ['2'], P(p, .35, .5), {size: 17, color: B});
        [[95, '2', '2', '= 4'], [250, '2', '3', '= 8'], [405, '3', '2', '= 9']].forEach(([x, b, e, v], i) => {
          const u = P(p, .4 + .07 * i, .5 + .07 * i);
          h += pw(x - 28, 225, b, e, u, i === 2 ? T : B, 22) + write(x + 18, 225, [v], u, {size: 22, color: i === 2 ? T : B});
        });
        h += swipe(335, 232, 70, 6, P(p, .62, .72), T);
        h += pw(110, 270, '2', '0', P(p, .72, .82), T, 26) + write(160, 270, ['×'], P(p, .8, .84), {size: 24, color: INK});
        h += pw(200, 270, '3', '2', P(p, .84, .92), T, 26) + write(290, 270, ['= 9'], P(p, .9, 1), {size: 30, color: T});
        return h;
      }
    ]
  });
})();
