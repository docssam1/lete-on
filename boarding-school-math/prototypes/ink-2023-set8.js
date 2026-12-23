// Handwritten board solutions for AMC 8 2023 #23, #24, #25 (original drawings, local only).
(() => {
  const I = window.GFIELDInk2023;
  const { write, ring, swipe, stroke } = I;
  const G = () => window.GFIELDProcessInk;
  const INK = '#223849', TEAL = '#006963', RED = '#b3261e', BLUE = '#325e93', GOLD = '#a34c16', MUTED = '#5a6572', YEL = '#ffd84a';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (p, a, b) => cl((p - a) / (b - a));
  const tr = (l, ko, en, zh) => [ko, en, zh][l] || ko;
  const T = (x, y, s, size, color, anchor) => G().text(x, y, String(s), { size, color: color || INK, anchor: anchor || 'middle', weight: 600 });
  const poly = (pts, fill, st, w, op) => '<polygon points="' + pts.map(q => q.map(v => Math.round(v * 10) / 10).join(',')).join(' ') + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (w == null ? 1.6 : w) + '" stroke-linejoin="round"' + (op != null && op < 1 ? ' opacity="' + op + '"' : '') + '/>';
  const ln = (x1, y1, x2, y2, c, w, dash) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  const cross = (x, y, p, c, r = 7) => stroke('M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r), seg(p, 0, .5), c, 2.6) +
    stroke('M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r), seg(p, .5, 1), c, 2.6);

  // ---- mini layout for handwritten math with superscripts, letters, fractions ----
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  function lay(cx, toks, size) {
    const items = []; let x = 0;
    for (const t of toks) {
      if (Array.isArray(t)) { const w = Math.max(t[0].length, t[1].length) * size * .55 + 10; items.push({ k: 'f', a: t[0], b: t[1], x, w }); x += w; continue; }
      const re = /([⁰¹²³⁴⁵⁶⁷⁸⁹]+)|([A-Za-z]+)|(\s+)|([^A-Za-z\s⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g; let m;
      while ((m = re.exec(t))) {
        let k, w, s = m[0];
        if (m[1]) { k = 's'; s = [...s].map(c => SUP[c]).join(''); w = s.length * size * .38; }
        else if (m[2]) { k = 'l'; w = s.length * size * .52; }
        else if (m[3]) { k = 'sp'; w = s.length * size * .3; }
        else { k = 'o'; w = s.length * size * .56; }
        items.push({ k, s, x, w }); x += w;
      }
    }
    const x0 = cx - x / 2; items.forEach(i => { i.ax = x0 + i.x; });
    return { items, total: x, x0 };
  }
  function ink(cx, y, toks, p, color, size) {
    size = size || 19; color = color || INK;
    if (p <= 0) return '';
    const L = lay(cx, toks, size), wt = it => it.k === 'f' ? 3 : Math.max(1, it.s.length);
    const W = L.items.reduce((a, it) => a + (it.k === 'sp' ? 0 : wt(it)), 0);
    let at = 0, out = '';
    for (const it of L.items) {
      if (it.k === 'sp') continue;
      const q = cl((p * W - at) / wt(it)); at += wt(it);
      if (q <= 0) continue;
      const mx = it.ax + it.w / 2;
      if (it.k === 'o') out += write(mx, y, [it.s], q, { size, color });
      else if (it.k === 's') out += write(mx, y - size * .4, [it.s], q, { size: size * .62, color });
      else if (it.k === 'f') out += write(mx, y, [[it.a, it.b]], q, { size, color });
      else out += '<text x="' + mx + '" y="' + (y + size * .34) + '" text-anchor="middle" font-size="' + size + '" fill="' + color + '" font-style="italic" font-family="\'Bradley Hand\',\'Segoe Print\',cursive" opacity="' + Math.min(1, q * 2) + '">' + G().esc(it.s) + '</text>';
    }
    return out;
  }

  // ======================= #23 =======================
  const gx = 36, gy = 12, gd = 44;
  const cellCorners = (c, r) => [[gx + c * gd, gy + r * gd], [gx + (c + 1) * gd, gy + r * gd], [gx + (c + 1) * gd, gy + (r + 1) * gd], [gx + c * gd, gy + (r + 1) * gd]];
  // right angle at corner k (0 TL, 1 TR, 2 BR, 3 BL)
  const tri = (c, r, k, fill, st, w, op) => { const C = cellCorners(c, r); return poly([C[k], C[(k + 1) % 4], C[(k + 3) % 4]], fill, st, w, op); };
  const pt = (i, j) => [gx + i * gd, gy + j * gd];
  const grid23 = () => { let h = ''; for (let i = 0; i < 4; i++) h += ln(gx, gy + i * gd, gx + 3 * gd, gy + i * gd, INK, 1.6) + ln(gx + i * gd, gy, gx + i * gd, gy + 3 * gd, INK, 1.6); return h; };
  const base23 = l => {
    let h = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) h += tri(c, r, 0, '#dcebe8', MUTED, 1);
    h += grid23();
    const lx = 225, ly = 18, d = 38;
    h += '<rect x="' + lx + '" y="' + ly + '" width="' + d + '" height="' + d + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
      poly([[lx, ly], [lx + d, ly], [lx, ly + d]], '#dcebe8', MUTED, 1);
    h += T(lx + d + 12, ly + 18, tr(l, '한 타일', 'one tile', '一块瓷砖'), 14, INK, 'start') + T(lx + d + 12, ly + 36, tr(l, '직각 모서리를 돌려 놓음', 'turned at random', '随机转动'), 12, MUTED, 'start');
    return h;
  };
  const prompt23 = ['3×3 격자에 정사각형 타일 아홉 개가 놓여 있고, 각 타일에는 한 모서리를 직각으로 하는 칠한 삼각형이 있어요. 타일마다 네 방향 중 하나로 무작위로 돌려 놓을 때, 칠한 부분이 하나의 큰 마름모를 이룰 확률은 얼마인가요?',
    'Nine square tiles fill a 3×3 grid. Each tile has a shaded right triangle whose right angle sits at one corner. Every tile is turned at random to one of four directions. What is the probability that the shaded parts form one large diamond?',
    '九块正方形瓷砖铺成 3×3 方格，每块上有一个直角在某个角上的涂色三角形。每块瓷砖随机朝向四个方向之一。涂色部分拼成一个大菱形的概率是多少？'];
  const s23_1 = (p, l) => {
    let h = '';
    [[1, 1], [2, 1], [1, 2], [2, 2]].forEach(([i, j], n) => { const [x, y] = pt(i, j); h += ring(x, y, 8, 8, seg(p, n * .1, n * .1 + .16), TEAL); });
    for (let n = 0; n < 4; n++) {
      const x = 215 + n * 60, y = 96, C = [[x, y], [x + 38, y], [x + 38, y + 38], [x, y + 38]], u = seg(p, .35 + n * .1, .5 + n * .1);
      if (u > 0) h += '<rect x="' + x + '" y="' + y + '" width="38" height="38" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' + poly([C[n], C[(n + 1) % 4], C[(n + 3) % 4]], '#b9dcd6', BLUE, 1.6, u);
    }
    h += p > .75 ? T(325, 150, tr(l, '타일 하나: 4가지 방향', 'one tile: 4 ways', '一块瓷砖：4 种朝向'), 13, BLUE) : '';
    h += ink(170, 176, ['4 × 4 × … × 4 = 4⁹'], seg(p, .5, .95), INK, 19) + ring(238, 174, 24, 15, seg(p, .93, 1), GOLD);
    h += p > .8 ? T(170, 198, tr(l, '큰 마름모의 중심 = 가운데 타일의 꼭짓점', 'diamond centre = a corner of the middle tile', '大菱形中心 = 中间瓷砖的顶点'), 13, TEAL) : '';
    return h;
  };
  const s23_2 = (p, l) => {
    let h = '';
    const blk = [[0, 0, 2], [1, 0, 3], [0, 1, 1], [1, 1, 0]];
    blk.forEach(([c, r, k], n) => { h += '<rect x="' + (gx + c * gd) + '" y="' + (gy + r * gd) + '" width="' + gd + '" height="' + gd + '" fill="#ffffff" opacity="' + seg(p, n * .12, n * .12 + .25) + '"/>' + tri(c, r, k, '#7fd8c8', TEAL, 2, seg(p, n * .12, n * .12 + .25)); });
    const [cx, cy] = pt(1, 1);
    h += ring(cx, cy, 9, 9, seg(p, .45, .6), GOLD);
    [[2, 0], [2, 1], [0, 2], [1, 2], [2, 2]].forEach(([c, r], n) => { if (p > .5 + n * .06) h += T(gx + c * gd + gd / 2, gy + r * gd + gd / 2 + 7, '?', 22, BLUE); });
    h += grid23();
    if (p > .55) h += T(460, 40, tr(l, '4칸 고정', '4 fixed', '4 块固定'), 14, TEAL) + T(460, 62, tr(l, '5칸 자유', '5 free', '5 块自由'), 14, BLUE);
    h += ink(170, 224, ['4 × 4 × 4 × 4 × 4 = 4⁵'], seg(p, .6, 1), TEAL, 19);
    return h;
  };
  const s23_3 = (p, l) => {
    let h = '';
    const [mx, my] = pt(1, 1), C = cellCorners(1, 1);
    h += tri(1, 1, 0, '#ffd89a', GOLD, 2.4, seg(p, 0, .2));
    h += stroke('M' + C[0].join(' ') + ' L' + C[1].join(' ') + ' L' + C[2].join(' ') + ' L' + C[3].join(' ') + ' Z', seg(p, 0, .3), GOLD, 3.2);
    [[2, 1], [1, 2], [2, 2]].forEach(([i, j], n) => { const [x, y] = pt(i, j); h += cross(x, y, seg(p, .3 + n * .1, .4 + n * .1), RED); });
    h += ring(mx, my, 9, 9, seg(p, .6, .7), TEAL);
    if (p > .65) h += T(268, 215, tr(l, '어두운 쪽 삼각형: 직각 꼭짓점 1개', 'dark half: 1 right-angle vertex', '深色半块：只有 1 个直角顶点'), 12, RED, 'start') + T(268, 233, tr(l, '→ 그 꼭짓점이 중심: 4곳 중 하나', '→ that vertex = a centre: 4 ways', '→ 该顶点即中心：4 种位置'), 12, GOLD, 'start');
    h += ink(170, 254, ['4 × 4⁵ = 4⁶'], seg(p, .45, .7), INK, 19);
    h += ink(175, 280, ['4⁶ ÷ 4⁹ =  ', ['1', '64']], seg(p, .7, 1), TEAL, 19);
    h += ring(217.7, 280, 15.5, 15.5, seg(p, .95, 1), GOLD);
    return h;
  };

  // ======================= #24 =======================
  // Both figures use the same scale. Draw each boundary once; only the
  // shaded fill is clipped to the cross-section, with no overlapping edges.
  const U = 10, HH = 14.6, AY = 28, BY = AY + HH * U, HALF = 80;
  const wAt = y => HALF * (y - AY) / (BY - AY);
  const LCX = 143, RCX = 346, cutL = AY + 11 * U, cutR = BY - 5 * U;
  const whole = x => [[x, AY], [x + HALF, BY], [x - HALF, BY]];
  const top24 = (x, y) => [[x, AY], [x + wAt(y), y], [x - wAt(y), y]];
  const base24 = () => {
    const left = [[LCX - wAt(cutL), cutL], [LCX + wAt(cutL), cutL], [LCX + HALF, BY], [LCX - HALF, BY]];
    let h = poly(left, '#c5dce5', 'none', 0) + poly(top24(RCX, cutR), '#c5dce5', 'none', 0);
    for (const [x, y, a, b, label] of [[LCX, cutL, AY, cutL, '11'], [RCX, cutR, cutR, BY, '5']]) {
      h += poly(whole(x), 'none', INK, 2) + ln(x - wAt(y), y, x + wAt(y), y, INK, 1.8);
      h += ln(x, a, x, b, MUTED, 1.2, '5 4') + ln(x - 8, b, x - 8, b - 8, MUTED, 1.1) + ln(x - 8, b - 8, x, b - 8, MUTED, 1.1);
      h += T(x + 14, (a + b) / 2 + 6, label, 19);
      h += T(x, AY - 7, 'B', 19) + T(x - HALF - 9, BY + 13, 'A', 19) + T(x + HALF + 9, BY + 13, 'C', 19);
    }
    return h;
  };
  const prompt24 = ['합동인 두 이등변삼각형 ABC(AB = BC)에 밑변 AC와 평행한 선분을 그었다. 왼쪽 삼각형의 윗부분의 높이는 11이고, 오른쪽 삼각형의 아랫부분의 높이는 5이다. 색칠한 두 부분의 넓이가 같을 때 삼각형 ABC의 높이를 구하시오.',
    'In two congruent triangles ABC with AB = BC, the cuts are parallel to AC. The top triangle on the left has height 11. The lower trapezoid on the right has height 5. If the shaded areas are equal, find the height of ABC.',
    '在两个全等的等腰三角形 ABC（AB = BC）中，各画一条与底边 AC 平行的线段。左图上方的小三角形高为 11，右图下方的梯形高为 5。若两块涂色部分的面积相等，求三角形 ABC 的高。'];
  const work24 = content => '<g class="ink-working">' + content + '</g>';
  const s24_1 = (p, l) => {
    let h = stroke('M40 28H50 M45 28V174 M40 174H50', seg(p, 0, .3), BLUE, 1.4);
    if (p > .3) h += T(30, 107, 'h', 19, BLUE);
    for (const [x,y,t] of [[LCX,cutL,.2],[RCX,cutR,.4]]) {
      h += stroke('M' + top24(x,y).map(([a,b]) => a + ' ' + b).join('L') + 'Z', seg(p,t,t+.25), RED, 1.55);
    }
    if (p > .55) h += work24('<g opacity="' + seg(p,.55,.8) + '">' +
      T(250, 208, tr(l, '넓이의 비 = (높이의 비)²', 'Area ratio = (height ratio)²', '面积比 = (高的比)²'), 16, BLUE) + '</g>');
    return h;
  };
  const s24_2 = p => {
    let h = stroke('M63 174H223 M' + (LCX - wAt(cutL)) + ' 138H' + (LCX + wAt(cutL)), seg(p, 0, .35), TEAL, 1.8);
    h += stroke('M412 28H422 M417 28V124 M412 124H422', seg(p, .25, .55), BLUE, 1.4);
    if (p > .5) h += T(428, 82, 'h − 5', 17, BLUE, 'start');
    return h + work24(ink(250, 234, ['1 − (', ['11', 'h'], ')² = (', ['h − 5', 'h'], ')²'], seg(p, .55, 1), INK, 20));
  };
  const s24_3 = p => {
    let h = ring(LCX + 14, 83, 13, 12, seg(p, 0, .15), RED) + ring(RCX + 14, 149, 11, 12, seg(p, .1, .25), RED);
    h += work24(ink(250, 259, ['h² − 121 = h² − 10h + 25'], seg(p, .2, .6), INK, 18) +
      ink(250, 281, ['10h = 146 , h = 14.6'], seg(p, .6, 1), TEAL, 19));
    return h;
  };

  // ======================= #25 =======================
  const ax = i => 24 + i * 31.43, AYY = 100;
  const base25 = l => {
    let h = ln(12, AYY, 488, AYY, '#9aa7b2', 1.4);
    for (let i = 0; i < 15; i++) h += G().dot(ax(i), AYY, 5, { fill: INK, stroke: INK }) + T(ax(i), 122, 'a' + (i + 1), 10, MUTED);
    h += T(24, 72, '1–10', 12, BLUE) + ln(24, 77, 24, 93, BLUE, 1);
    h += T(55.4, 48, '13–20', 12, BLUE) + ln(55.4, 53, 55.4, 93, BLUE, 1);
    h += T(462, 72, '241–250', 12, BLUE) + ln(ax(14), 77, ax(14), 93, BLUE, 1);
    h += T(250, 62, tr(l, '등간격으로 놓인 15개의 정수', '15 equally spaced integers', '15 个等距整数'), 13, MUTED);
    return h;
  };
  const prompt25 = ['정수 a1, a2, …, a15가 수직선 위에 순서대로 같은 간격으로 놓여 있고, 1 ≤ a1 ≤ 10, 13 ≤ a2 ≤ 20, 241 ≤ a15 ≤ 250이에요. a14의 각 자리 숫자의 합은 얼마인가요?',
    'Fifteen integers a1, a2, …, a15 lie in order on a number line with equal spacing, where 1 ≤ a1 ≤ 10, 13 ≤ a2 ≤ 20 and 241 ≤ a15 ≤ 250. What is the sum of the digits of a14?',
    '整数 a1, a2, …, a15 在数轴上按顺序等距排列，且 1 ≤ a1 ≤ 10，13 ≤ a2 ≤ 20，241 ≤ a15 ≤ 250。a14 的各位数字之和是多少？'];
  const arc = (i) => 'M' + ax(i) + ' 130 Q' + (ax(i) + ax(i + 1)) / 2 + ' 148 ' + ax(i + 1) + ' 130';
  const s25_1 = (p, l) => {
    let h = '';
    for (let i = 0; i < 14; i++) h += stroke(arc(i), seg(p, i * .04, i * .04 + .07), TEAL, 2.2);
    h += ring(ax(0), AYY, 9, 9, seg(p, .55, .62), RED) + ring(ax(14), AYY, 9, 9, seg(p, .6, .67), RED);
    h += p > .6 ? T(250, 158, tr(l, '14칸의 간격 d', '14 gaps of d', '14 个间隔 d'), 12, TEAL) : '';
    h += ink(160, 174, ['14d ≥ 241 − 10 = 231'], seg(p, .65, .82), INK, 18);
    h += ink(160, 196, ['14d ≤ 250 − 1 = 249'], seg(p, .82, 1), INK, 18);
    return h;
  };
  const s25_2 = (p, l) => {
    let h = swipe(10, 62, 30, 15, seg(p, .35, .45), YEL) + swipe(38, 38, 38, 15, seg(p, .4, .5), YEL);
    h += stroke(arc(0), seg(p, .3, .45), BLUE, 4) + ring(ax(0), AYY, 9, 9, seg(p, .35, .45), RED) + ring(ax(1), AYY, 9, 9, seg(p, .4, .5), BLUE);
    h += write(40, 160, ['17'], seg(p, .45, .6), { size: 15, color: BLUE });
    h += ink(160, 220, ['14 × 17 = 238'], seg(p, 0, .35), INK, 18);
    h += ink(375, 220, ['238 ∈ 231–249'], seg(p, 0, .35), TEAL, 15);
    h += ink(120, 244, ['a1 ≥ 241 − 238 = 3'], seg(p, .5, .75), INK, 16);
    h += ink(365, 244, ['a1 ≤ 20 − 17 = 3'], seg(p, .75, 1), INK, 16);
    h += write(14, 152, ['3'], seg(p, .9, 1), { size: 16, color: RED });
    return h;
  };
  const s25_3 = (p, l) => {
    let h = '';
    for (let i = 0; i < 13; i++) h += stroke(arc(i), seg(p, i * .03, i * .03 + .06), GOLD, 3.2);
    h += ring(ax(13), AYY, 10, 10, seg(p, .4, .5), GOLD);
    h += write(ax(13) - 4, 86, ['224'], seg(p, .5, .65), { size: 16, color: GOLD });
    h += ink(170, 264, ['3 + 13 × 17 = 224'], seg(p, .3, .6), INK, 18);
    h += ink(170, 285, ['2 + 2 + 4 = 8'], seg(p, .65, 1), TEAL, 18);
    h += ring(211.5, 285, 8.5, 10.5, seg(p, .95, 1), GOLD);
    return h;
  };

  I.register(23, { prompt: prompt23, base: base23, steps: [s23_1, s23_2, s23_3] });
  I.register(24, { prompt: prompt24, base: base24, steps: [s24_1, s24_2, s24_3] }).wideWork = {width:800, height:200, x:400, y:-146};
  I.register(25, { prompt: prompt25, base: base25, steps: [s25_1, s25_2, s25_3] });
})();
