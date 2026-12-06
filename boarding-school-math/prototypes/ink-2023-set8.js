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
  const arr = (x1, y1, x2, y2, p, c) => {
    if (p <= 0) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hx = (s) => [x2 - 9 * Math.cos(a + s), y2 - 9 * Math.sin(a + s)];
    const h1 = hx(.45), h2 = hx(-.45);
    return stroke('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, Math.min(1, p / .85), c, 2.4) +
      (p > .85 ? stroke('M' + h1[0] + ' ' + h1[1] + ' L' + x2 + ' ' + y2 + ' L' + h2[0] + ' ' + h2[1], seg(p, .85, 1), c, 2.4) : '');
  };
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
  const U = 8, HH = 14.6, BY = 150, AY = BY - U * HH, HALF = .54 * HH * U;
  const wAt = y => HALF * (y - AY) / (BY - AY);
  const LCX = 125, RCX = 370, cutL = AY + 11 * U, cutR = BY - 5 * U;
  const tri24 = (cx, y1, y2) => [[cx - wAt(y1), y1], [cx + wAt(y1), y1], [cx + wAt(y2), y2], [cx - wAt(y2), y2]];
  const whole = cx => [[cx, AY], [cx + HALF, BY], [cx - HALF, BY]];
  const base24 = l => {
    let h = poly(whole(LCX), '#ffffff', INK, 2) + poly(tri24(LCX, cutL, BY), '#bfe6df', TEAL, 1.6) + ln(LCX - wAt(cutL), cutL, LCX + wAt(cutL), cutL, TEAL, 2);
    h += poly(whole(RCX), '#ffffff', INK, 2) + poly([[RCX, AY], [RCX + wAt(cutR), cutR], [RCX - wAt(cutR), cutR]], '#bfe6df', TEAL, 1.6) + ln(RCX - wAt(cutR), cutR, RCX + wAt(cutR), cutR, TEAL, 2);
    h += ln(LCX, AY + 2, LCX, cutL - 2, INK, 1.3, '4 3') + T(LCX + 8, 80, '11', 15, INK, 'start');
    h += ln(RCX, cutR + 2, RCX, BY - 2, INK, 1.3, '4 3') + T(RCX + 8, 135, '5', 15, INK, 'start');
    [[LCX, 'B'], [RCX, 'B']].forEach(([x, s]) => { h += T(x, AY - 6, s, 14); });
    [LCX, RCX].forEach(x => { h += T(x - HALF - 8, BY + 14, 'A', 14) + T(x + HALF + 8, BY + 14, 'C', 14); });
    h += T(247, 100, '=', 26, MUTED) + T(247, 120, tr(l, '색칠한 넓이', 'shaded areas', '涂色面积'), 11, MUTED);
    return h;
  };
  const prompt24 = ['AB = BC인 이등변삼각형 ABC 두 개에 각각 밑변 AC에 평행한 선분을 한 개씩 그렸어요. 왼쪽은 꼭짓점 B에서 높이 11인 윗부분을 빼고 아래쪽을 칠했고, 오른쪽은 AC에서 높이 5 위에 선분을 그어 윗부분을 칠했어요. 두 칠한 넓이가 같을 때 삼각형 ABC의 높이는 얼마인가요?',
    'Two copies of isosceles triangle ABC (AB = BC) each have a segment parallel to base AC. On the left, the top triangle at vertex B has height 11 and the part below it is shaded. On the right, the segment is 5 above AC and the triangle above it is shaded. The two shaded areas are equal. What is the height of triangle ABC?',
    '两个相同的等腰三角形 ABC（AB = BC），各画一条平行于底边 AC 的线段。左图中顶点 B 处的上方小三角形高为 11，其下方部分涂色；右图中线段在 AC 上方 5 处，其上方的三角形涂色。两块涂色面积相等，求三角形 ABC 的高。'];
  const s24_1 = (p, l) => {
    let h = arr(40, AY, 40, BY, seg(p, 0, .3), BLUE) + arr(40, BY, 40, AY, seg(p, .15, .3), BLUE) + (p > .3 ? '<text x="26" y="' + ((AY + BY) / 2 + 5) + '" text-anchor="middle" font-size="17" fill="' + BLUE + '" font-style="italic" font-family="\'Bradley Hand\',cursive">h</text>' : '');
    h += stroke('M' + LCX + ' ' + AY + ' L' + (LCX + wAt(cutL)) + ' ' + cutL + ' L' + (LCX - wAt(cutL)) + ' ' + cutL + ' Z', seg(p, .2, .45), RED, 3);
    h += stroke('M' + RCX + ' ' + AY + ' L' + (RCX + wAt(cutR)) + ' ' + cutR + ' L' + (RCX - wAt(cutR)) + ' ' + cutR + ' Z', seg(p, .4, .65), RED, 3);
    h += p > .4 ? T(150, 112, tr(l, '닮음', 'similar', '相似'), 12, RED) : '';
    h += p > .55 ? '<g opacity="' + seg(p, .55, .8) + '">' + T(250, 192, tr(l, '작은 삼각형 ÷ 전체 = (높이 ÷ h)²', 'small ÷ whole = (height ÷ h)²', '小三角形 ÷ 整体 = (高 ÷ h)²'), 15, INK) + '</g>' : '';
    return h;
  };
  const s24_2 = (p, l) => {
    let h = stroke('M' + (LCX - wAt(cutL)) + ' ' + cutL + ' L' + (LCX + wAt(cutL)) + ' ' + cutL + ' L' + (LCX + HALF) + ' ' + BY + ' L' + (LCX - HALF) + ' ' + BY + ' Z', seg(p, 0, .3), TEAL, 3.2);
    h += stroke('M' + (RCX + 52) + ' ' + AY + ' L' + (RCX + 52) + ' ' + cutR, seg(p, .25, .5), BLUE, 2.4) + stroke('M' + (RCX + 46) + ' ' + AY + ' L' + (RCX + 58) + ' ' + AY + ' M' + (RCX + 46) + ' ' + cutR + ' L' + (RCX + 58) + ' ' + cutR, seg(p, .45, .55), BLUE, 2);
    h += p > .5 ? T(RCX + 62, (AY + cutR) / 2 + 5, 'h − 5', 14, BLUE, 'start') : '';
    h += ink(LCX, 137, ['1 − (', ['11', 'h'], ')²'], seg(p, .3, .6), TEAL, 13);
    h += ink(RCX, 96, ['(', ['h−5', 'h'], ')²'], seg(p, .45, .7), TEAL, 11);
    h += ink(250, 216, ['1 − (', ['11', 'h'], ')² = (', ['h − 5', 'h'], ')²'], seg(p, .55, 1), INK, 19);
    return h;
  };
  const s24_3 = (p, l) => {
    let h = '';
    h += ring(LCX + 15, 76, 15, 12, seg(p, 0, .1), RED) + ring(RCX + 14, 131, 12, 12, seg(p, .05, .15), RED);
    h += ink(250, 240, ['h² − 11² = (h − 5)²'], seg(p, .1, .35), INK, 19);
    const toks = ['h² − 121 = h² − 10h + 25'];
    h += ink(250, 262, toks, seg(p, .35, .65), INK, 19);
    const L = lay(250, toks, 19), ls = L.items.filter(i => i.k === 'l');
    ls.slice(0, 2).forEach((it, n) => { h += stroke('M' + (it.ax - 1) + ' 256 L' + (it.ax + it.w + 10) + ' 256', seg(p, .62 + n * .05, .67 + n * .05), RED, 2.6); });
    h += ink(250, 284, ['10h = 146 , h = 14.6'], seg(p, .72, 1), TEAL, 19);
    h += ring(322.4, 284, 21.5, 11, seg(p, .96, 1), GOLD);
    h += arr(52, BY, 52, AY, seg(p, .8, 1), GOLD);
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
  I.register(24, { prompt: prompt24, base: base24, steps: [s24_1, s24_2, s24_3] });
  I.register(25, { prompt: prompt25, base: base25, steps: [s25_1, s25_2, s25_3] });
})();
