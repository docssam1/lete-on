/* Original handwritten board solutions for AMC 8 2023 numbers 16, 17, 18. Fixed 500 x 300 board. */
(() => {
  'use strict';
  const G = () => window.GFIELDProcessInk, I = () => window.GFIELDInk2023;
  const C = {ink:'#223849', teal:'#006963', red:'#b3261e', blue:'#325e93', gold:'#a34c16', muted:'#5a6572', line:'#bfd0d4', light:'#edf3f1'};
  const clamp = n => Math.max(0, Math.min(1, n));
  const part = (t, a, b) => clamp((t - a) / (b - a));
  const T = (l, a, b, c) => [a, b, c][l] || a;
  const r1 = v => Math.round(v * 10) / 10;
  const tx = (x, y, s, size = 14, color = C.ink, anchor = 'middle') => G().text(x, y, String(s), {size, color, anchor, weight:650});
  const path = (d, fill, stroke, w = 1.5, extra = '') => '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round" ' + extra + '/>';
  const fade = (o, body) => o > 0.01 ? '<g opacity="' + r1(o * 100) / 100 + '">' + body + '</g>' : '';
  const wr = (x, y, parts, p, size, color) => p > 0 ? I().write(x, y, parts, p, {size, color}) : '';
  const stk = (d, p, color, w) => p > 0 ? I().stroke(d, p, color, w) : '';
  const rng = (x, y, rx, ry, p, color) => p > 0 ? I().ring(x, y, rx, ry, p, color) : '';

  /* ---------- 16: letter table ---------- */
  const L16 = 28, B16 = 150, S16 = 6;
  const fills = ['#c2e3dc', '#c4d8eb', '#f8ddc4'], dark = [C.teal, C.blue, C.gold], LET = 'PQR';
  const cellY = row => B16 - row * S16 - 5;
  function base16(l) {
    const ds = ['', '', ''];
    for (let row = 0; row < 20; row++) for (let col = 0; col < 20; col++)
      ds[(row + col) % 3] += 'M' + (L16 + col * S16) + ' ' + cellY(row) + 'h5v5h-5z';
    let o = ds.map((d, i) => path(d, fills[i], 'none', 0)).join('');
    o += tx(L16 + 2.5, 162, '1', 12, C.muted) + tx(L16 + 19 * S16 + 2.5, 162, '20', 12, C.muted);
    o += path('M 27 132 h 37 v 19 h -37 z', 'none', C.muted, 1, 'stroke-dasharray="3 2"');
    o += tx(366, 18, T(l, '왼쪽 아래 확대', 'bottom-left, enlarged', '左下角放大'), 11, C.muted);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) {
      const i = (row + col) % 3, x = 300 + col * 22, y = 24 + (2 - row) * 18;
      o += path('M' + x + ' ' + y + 'h21v17h-21z', fills[i], C.line, 1) + tx(x + 10.5, y + 13, LET[i], 14, dark[i]);
    }
    return o;
  }
  const colRect = x => 'M ' + x + ' 29.5 h 8 v 122 h -8 z';
  function s16a(p, l) {
    let o = stk(colRect(38.5), part(p, 0, .3), C.teal, 2);
    o += stk('M 43 27 Q 95 6 148 27', part(p, .25, .7), C.blue, 2.2) + stk('M 142 20 L 149 28 L 140 30', part(p, .68, .8), C.blue, 2.2);
    if (p > .3) o += tx(205, 23, T(l, '3열 복사', 'copy column 3', '复制第3列'), 11, C.blue);
    let g = '';
    for (let row = 0; row < 20; row++) { const i = (row + 2) % 3; g += path('M148 ' + cellY(row) + 'h5v5h-5z', fills[i], dark[i], .8); }
    o += fade(part(p, .5, .9), g);
    o += wr(250, 182, ['21 ÷ 3 = 7'], part(p, .55, 1), 24, C.teal);
    if (p > .8) o += tx(250, 207, T(l, '한 행에 P, Q, R가 각각 7개', 'each row: 7 of P, Q and R', '每行 P、Q、R 各 7 个'), 13, C.muted);
    return o;
  }
  function s16b(p, l) {
    const c = Math.min(20, Math.floor(part(p, .05, .8) * 20 + 1e-6));
    let o = stk(colRect(146.5), part(p, 0, .1), C.blue, 2);
    for (let n = 0; n < c; n++) {
      const i = (n + 2) % 3;
      o += '<circle cx="150.5" cy="' + (B16 - n * S16 - 2.5) + '" r="1.9" fill="' + dark[i] + '"/>';
      o += tx(222 + (n % 10) * 24, 106 + Math.floor(n / 10) * 24, LET[i], 15, dark[i]);
    }
    o += wr(120, 225, ['20 × 7 = 140'], part(p, .3, .65), 22, C.ink);
    const xs = [262, 318, 374], cnt = [7, 6, 7], at = [[.6, .75], [.7, .85], [.8, .95]];
    for (let k = 0; k < 3; k++) if (p > at[k][0]) {
      o += tx(xs[k], 232, LET[k], 18, dark[k]) + wr(xs[k] + 22, 225, [String(cnt[k])], part(p, at[k][0], at[k][1]), 22, dark[k]);
    }
    o += rng(340, 225, 14, 14, part(p, .85, 1), C.red);
    if (p > .5) o += tx(310, 152, T(l, '새 열은 아래에서 R, P, Q 순서','new column from the bottom: R, P, Q, ...', '新列从下往上：R、P、Q…'), 12, C.muted);
    return o;
  }
  function s16c(p, l) {
    let o = stk('M 147 29 L 155 152', part(p, 0, .2), C.red, 2.5) + stk('M 155 29 L 147 152', part(p, .15, .35), C.red, 2.5);
    const xs = [85, 250, 415], ex = [['140 − 7 = 133'], ['140 − 6 = 134'], ['140 − 7 = 133']], at = [[.25, .5], [.45, .7], [.65, .9]];
    for (let k = 0; k < 3; k++) if (p > at[k][0]) {
      o += tx(xs[k], 252, LET[k], 15, dark[k]) + wr(xs[k], 270, ex[k], part(p, at[k][0], at[k][1]), 19, dark[k]);
    }
    o += rng(250, 270, 66, 17, part(p, .88, 1), C.red);
    return o;
  }

  /* ---------- 17: octahedron net ---------- */
  const H3 = Math.sqrt(3) / 2;
  const V = {a:[0,0], b:[1,0], c:[2,0], d:[3,0], e:[.5,H3], f:[1.5,H3], g:[2.5,H3], h:[3.5,H3], i:[1,2 * H3], j:[2.5,-H3]};
  const N = k => [r1(24 + 46 * V[k][0]), r1(64 + 46 * V[k][1])];
  const FACES = {1:'abe', 2:'efi', 3:'ebf', 4:'bcf', 5:'fcg', 6:'cdg', 7:'cjd', Q:'gdh'};
  function base17(l) {
    let o = '';
    for (const f of Object.keys(FACES)) {
      const vs = Array.from(FACES[f], N), cx = (vs[0][0] + vs[1][0] + vs[2][0]) / 3, cy = (vs[0][1] + vs[1][1] + vs[2][1]) / 3;
      o += path('M ' + vs.map(v => v.join(' ')).join(' L ') + ' Z', f === 'Q' ? '#d5e2f2' : '#fff', C.ink, 1.6) + tx(cx, cy + 5, f, 14, f === 'Q' ? C.blue : C.ink);
    }
    /* lowercase vertex labels, each offset outward from circles, edges and face numbers */
    for (const [k, x, y] of [['a', 12, 52], ['b', 56, 47], ['c', 104, 50], ['d', 177, 50], ['j', 156, 19], ['e', 34, 112], ['h', 185, 117]]) o += tx(x, y + 4, k, 12, C.muted);
    return o + tx(104, 164, T(l, '전개도', 'net', '展开图'), 12, C.muted);
  }
  const seg = (a, b, p, color) => stk('M ' + N(a).join(' ') + ' L ' + N(b).join(' '), p, color, 3.6);
  function wheel(p, cx, cy, r, items, gapA, gapB, sweep, cA, cB) {
    const pt = (a, rr) => [r1(cx + rr * Math.cos(a * Math.PI / 180)), r1(cy + rr * Math.sin(a * Math.PI / 180))];
    let o = '';
    for (const [a1, a2, lab, dashed] of items) {
      const s = pt(a1, r), e = pt(a2, r), m = pt((a1 + a2) / 2, r * .62);
      const w = path('M ' + cx + ' ' + cy + ' L ' + s.join(' ') + ' A ' + r + ' ' + r + ' 0 0 1 ' + e.join(' ') + ' Z', dashed ? 'none' : C.light, dashed ? C.red : C.muted, dashed ? 2 : 1.4, dashed ? 'stroke-dasharray="4 3"' : '');
      o += fade(part(p, 0, .25), w + tx(m[0], m[1] + 5, lab, 16, dashed ? C.red : C.ink));
    }
    const ga = pt(gapA, r + 4), gb = pt(gapB, r + 4), aa = pt(gapA, r + 8), ab = pt(gapB, r + 8);
    o += stk('M ' + cx + ' ' + cy + ' L ' + ga.join(' '), part(p, .2, .4), cA, 3.4) + stk('M ' + cx + ' ' + cy + ' L ' + gb.join(' '), part(p, .3, .5), cB, 3.4);
    o += stk('M ' + aa.join(' ') + ' A ' + (r + 8) + ' ' + (r + 8) + ' 0 0 ' + sweep + ' ' + ab.join(' '), part(p, .5, .85), C.blue, 2.2);
    const span = sweep ? (((gapB - gapA) % 360) + 360) % 360 : (((gapA - gapB) % 360) + 360) % 360;
    const gm = pt(sweep ? gapA + span / 2 : gapA - span / 2, r * .5);
    if (p > .6) o += tx(gm[0], gm[1] + 6, '=', 18, C.red);
    return o;
  }
  /* wheel centres for the three vertex diagrams: side by side, never stacked */
  const WY = 92, WR = 36, WX = [236, 340, 444];
  const wtitle = (x, s) => tx(x, 34, s, 11, C.muted);
  function s17a(p, l) {
    let o = rng(116, 64, 10, 10, part(p, 0, .2), C.blue) + seg('b', 'c', part(p, .1, .35), C.red) + seg('c', 'j', part(p, .25, .5), C.teal);
    if (p > .1) o += wtitle(WX[0], T(l, '꼭짓점 c', 'vertex c', '顶点 c'));
    o += wheel(p, WX[0], WY, WR, [[300, 360, '7'], [0, 60, '6'], [60, 120, '5'], [120, 180, '4']], 300, 180, 0, C.teal, C.red);
    if (p > .45) o += tx(250, 178, T(l, '꼭짓점 c 하나를 둘러싼 면 (이웃 순서)', 'faces around one vertex c, in order', '围绕顶点 c 的面（依次相邻）'), 12, C.muted);
    o += wr(250, 201, ['7, 6, 5, 4'], part(p, .5, .8), 20, C.teal);
    if (p > .8) o += tx(250, 222, T(l, '정팔면체 꼭짓점엔 면 4개 → 이미 4개(240°)라 cj와 cb가 만남', 'octahedron vertex has 4 faces: all 4 here (240°), so cj meets cb', '正八面体每个顶点有4个面：这里已有4个(240°)，故 cj 与 cb 相接'), 11, C.muted);
    return o;
  }
  function s17b(p, l) {
    let o = rng(139, 24, 10, 10, part(p, 0, .15), C.blue) + rng(70, 64, 10, 10, part(p, .05, .2), C.blue);
    o += stk('M 139 22 Q 92 -4 72 54', part(p, .1, .4), C.blue, 2) + seg('j', 'd', part(p, .2, .45), C.teal) + seg('a', 'b', part(p, .3, .55), C.red);
    if (p > .1) o += wtitle(WX[1], T(l, '꼭짓점 b = j', 'vertex b = j', '顶点 b = j'));
    o += wheel(p, WX[1], WY, WR, [[300, 360, '7'], [0, 60, '4'], [60, 120, '3'], [120, 180, '1']], 300, 180, 0, C.teal, C.red);
    if (p > .45) o += tx(250, 244, T(l, '꼭짓점 b 하나를 둘러싼 면 (이웃 순서)', 'faces around one vertex b, in order', '围绕顶点 b 的面（依次相邻）'), 12, C.muted);
    o += wr(250, 267, ['7, 4, 3, 1'], part(p, .55, .85), 20, C.teal);
    if (p > .8) o += tx(250, 290, T(l, 'cj = cb 이므로 j = b, 7도 b에 모임; jd와 ba가 만남', 'cj = cb gives j = b, so 7 meets b; then jd meets ba', 'cj = cb 得 j = b，面7也在b；于是 jd 与 ba 相接'), 11, C.muted);
    return o;
  }
  function s17c(p, l) {
    let o = rng(162, 64, 10, 10, part(p, 0, .2), C.blue) + rng(24, 64, 9, 9, part(p, .05, .22), C.blue) + seg('d', 'h', part(p, .1, .35), C.red) + seg('a', 'e', part(p, .25, .5), C.teal);
    if (p > .1) o += wtitle(WX[2], T(l, '꼭짓점 d = a', 'vertex d = a', '顶点 d = a'));
    o += wheel(p, WX[2], WY, WR, [[180, 240, '7'], [120, 180, '6'], [60, 120, 'Q'], [240, 300, '1', true]], 300, 60, 1, C.teal, C.red);
    if (p > .35) o += tx(78, 321, T(l, '꼭짓점 d 둘레의 면:', 'faces around one vertex d:', '围绕顶点 d 的面:'), 11, C.muted);
    o += wr(215, 321, ['Q, 6, 7, 1'], part(p, .4, .7), 20, C.ink);
    if (p > .65) o += tx(290, 321, '→', 20, C.muted);
    o += wr(332, 321, ['1'], part(p, .7, .95), 28, C.teal) + rng(332, 321, 16, 16, part(p, .9, 1), C.red);
    if (p > .9) o += tx(418, 321, T(l, 'Q의 오른쪽 = 1', 'right of Q = 1', 'Q 的右边 = 1'), 12, C.teal);
    if (p > .5) o += tx(250, 355, T(l, 'jd = ba 이므로 d = a, 면 1도 d에 모임; 6은 Q와 gd 공유', 'jd = ba gives d = a, so 1 meets d; 6 shares gd with Q', 'jd = ba 得 d = a，面1也在d；面6与Q共用 gd'), 11, C.muted);
    if (p > .7) o += tx(250, 377, T(l, '꼭짓점 d에서 Q의 다른 이웃 면은 1 → dh와 ae가 만남', "at vertex d, Q's other neighboring face is 1: dh meets ae", '在顶点 d 处，Q 的另一个相邻面是 1：dh 与 ae 相接'), 11, C.muted);
    return o;
  }

  /* ---------- 18: lily pads ---------- */
  const px = n => n <= 5 ? 16 + 20 * n : 160 + 20 * (n - 2020), PY = 110;
  const arc = (x1, x2, cy) => 'M ' + x1 + ' ' + PY + ' Q ' + (x1 + x2) / 2 + ' ' + cy + ' ' + x2 + ' ' + PY;
  const pads = [0, 1, 2, 3, 4, 5, ...Array.from({length:16}, (_, k) => 2020 + k)];
  function base18(l) {
    let o = path('M 8 ' + PY + ' H 124 M 150 ' + PY + ' H 472', 'none', C.line, 2);
    pads.forEach((n, i) => {
      const x = px(n);
      o += path('M ' + (x - 7) + ' ' + (PY - 4) + ' h 14 v 8 h -14 z', C.light, C.line, 1.2) + tx(x, 141 + (i % 2) * 10, n, 10, C.ink);
    });
    o += tx(138, PY + 4, '···', 14, C.muted) + tx(16, 92, T(l, '출발', 'start', '起点'), 11, C.muted);
    o += '<ellipse cx="220" cy="' + PY + '" rx="13" ry="9" fill="none" stroke="' + C.gold + '" stroke-width="2"/>';
    o += path('M 18 40 H 58 M 52 35 L 58 40 L 52 45', 'none', C.teal, 2.2) + tx(66, 46, '+5', 16, C.teal, 'start');
    o += path('M 148 40 H 108 M 114 35 L 108 40 L 114 45', 'none', C.blue, 2.2) + tx(156, 46, '−3', 16, C.blue, 'start');
    return o;
  }
  function s18a(p, l) {
    let o = stk(arc(16, 116, 72), part(p, 0, .3), C.teal, 2.2) + stk(arc(160, 260, 72), part(p, .3, .65), C.teal, 2.2);
    if (p > .3) o += wr(66, 80, ['+5'], part(p, .3, .5), 15, C.teal);
    o += rng(260, PY, 13, 9, part(p, .65, .85), C.teal);
    o += wr(250, 182, ['2025 = 5 × 405'], part(p, .5, 1), 23, C.teal);
    if (p > .8) o += tx(250, 205, T(l, '2023 이상의 첫 5의 배수', 'first multiple of 5 at or past 2023', '不小于2023的第一个5的倍数'), 12, C.muted);
    return o;
  }
  function s18b(p, l) {
    const br = [[260, 76, C.red, '2', 240, 66], [360, 58, C.red, '7', 290, 48], [460, 40, C.teal, '12', 340, 30]];
    let o = '';
    br.forEach(([xe, y, col, lab, lx, ly], k) => {
      const a = k * .22, b = a + .3;
      o += stk('M 220 ' + y + ' H ' + xe + ' M 220 ' + (y - 4) + ' V ' + (y + 4) + ' M ' + xe + ' ' + (y - 4) + ' V ' + (y + 4), part(p, a, b), col, 2.4);
      o += wr(lx, ly, [lab], part(p, b - .1, b + .1), 14, col);
      if (k < 2) o += stk('M ' + (xe + 5) + ' ' + (y - 4) + ' l 7 8 M ' + (xe + 12) + ' ' + (y - 4) + ' l -7 8', part(p, b, b + .12), C.red, 2.2);
    });
    o += rng(460, PY, 13, 9, part(p, .62, .8), C.teal);
    o += wr(115, 232, ['2, 7'], part(p, .5, .7), 22, C.red) + wr(370, 232, ['12 = 3 × 4'], part(p, .68, 1), 22, C.teal);
    if (p > .7) o += tx(115, 252, T(l, '3의 배수가 아님', 'not multiples of 3', '都不是3的倍数'), 12, C.muted) + tx(370, 252,T(l, '왼쪽 4번', '4 left jumps', '向左跳4次'), 12, C.muted);
    return o;
  }
  function s18c(p, l) {
    const xs = [460, 400, 340, 280, 220];
    let o = '';
    for (let k = 0; k < 4; k++) {
      const a = k * .15, u = part(p, a, a + .17);
      o += stk('M ' + xs[k] + ' ' + (PY + 4) + ' Q ' + (xs[k] + xs[k + 1]) / 2 + ' 136 ' +xs[k + 1] + ' ' + (PY + 4), u, C.blue, 2.3);
      o += stk('M ' + (xs[k + 1] + 7) + ' ' + (PY + 12) + ' L ' + xs[k + 1] + ' ' + (PY + 4) + ' L ' + (xs[k + 1] + 1) + ' ' + (PY + 14), part(p, a + .15, a + .2), C.blue, 2.2);
    }
    o += wr(105, 270, ['2035 ÷ 5 = 407'], part(p, .35, .55), 16, C.teal);
    o += wr(272, 270, ['12 ÷ 3 = 4'], part(p, .5, .72), 16, C.blue);
    o += wr(428, 270, ['407 + 4 = 411'], part(p, .68, .95), 18, C.ink) + rng(428, 270, 70, 17, part(p, .92, 1), C.red);
    return o;
  }

  const reg = (no, prompt, base, steps) => I().register(no, {prompt, base, steps});
  reg(16, ['P, Q, R가 한 줄마다 반복되고 줄이 올라갈수록 한 글자씩 밀려 적힌 20×20 표가 있습니다. 세 글자는 각각 몇 개인가요?',
    'A 20 × 20 table repeats P, Q, R along each row, starting one letter later in each row going up. How many of each letter does it contain?',
    '20×20 的表格每行按 P、Q、R 循环，向上每一行起始字母后移一位。三个字母各有多少个？'], base16, [s16a, s16b, s16c]);
  const r17 = reg(17, ['전개도를 접어 정팔면체를 만들 때, Q 면의 오른쪽 변에 붙는 면의 번호는 무엇인가요?',
    'The net folds into a regular octahedron. Which numbered face is joined to the right edge of face Q?',
    '这个展开图折成正八面体时，与面 Q 的右边相接的是哪个编号的面？'], base17, [s17a, s17b, s17c]);
  /* Q17 alone needs a taller board; register() returns null on invalid input */
  if (typeof r17 === 'function' && window.GFIELDProcess2023 && window.GFIELDProcess2023[17] === r17) r17.viewBox = '0 0 500 390';
  reg(18, ['메뚜기는 0번 연잎에서 시작해 오른쪽으로 5칸 또는 왼쪽으로 3칸 뛸 수 있습니다. 2023번 연잎에 닿는 최소 점프 횟수는 몇 번인가요?',
    'A grasshopper starts on pad 0 and jumps 5 pads right or 3 pads left. What is the fewest jumps needed to land on pad 2023?',
    '蚱蜢从 0 号荷叶出发，每次向右跳 5 格或向左跳 3 格。到达 2023 号荷叶至少要跳几次？'], base18, [s18a, s18b, s18c]);
})();
