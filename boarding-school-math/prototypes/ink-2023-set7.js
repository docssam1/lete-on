// AMC 8 2023 handwritten boards for #19, #21, #22. Original drawings; fixed base, accumulating step layers.
(() => {
  const K = {teal:'#006963', blue:'#325e93', red:'#b3261e', ink:'#223849', gray:'#5a6572', gold:'#a34c16', paper:'#ffffff'};
  const cl = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const r1 = v => Math.round(v * 10) / 10;
  const tr = (l, a, b, c) => [a, b, c][l] || a;
  const Gk = () => window.GFIELDProcessInk;
  const Ik = () => window.GFIELDInk2023;
  const T = (x, y, s, size, color, anchor) => Gk().text(x, y, s, {size, color: color || K.ink, anchor: anchor || 'middle'});
  const fade = (x, y, s, u, size, color, anchor) => u > 0 ? '<g opacity="' + r1(u * 100) / 100 + '">' + T(x, y, s, size, color, anchor) + '</g>' : '';
  const W = (x, y, parts, p, o) => p > 0 ? Ik().write(x, y, parts, p, Object.assign({size: 21, color: K.teal}, o || {})) : '';
  const S = (d, p, c, w) => p > 0 ? Ik().stroke(d, Math.min(1, p), c, w || 2.4) : '';
  const R = (x, y, rx, ry, p, c) => p > 0 ? Ik().ring(x, y, rx, ry, Math.min(1, p), c) : '';
  const arrow = (x1, y1, x2, y2, p, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1), f = Math.PI / 7, h = 9;
    const head = 'M' + r1(x2 - h * Math.cos(a - f)) + ' ' + r1(y2 - h * Math.sin(a - f)) + ' L' + x2 + ' ' + y2 + ' L' + r1(x2 - h * Math.cos(a + f)) + ' ' + r1(y2 - h * Math.sin(a + f));
    return S('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, cl(p, 0, .75), c, 2.2) + S(head, cl(p, .75, 1), c, 2.2);
  };
  const poly = (pts, fill, stroke, w, op) => '<polygon points="' + pts.map(q => r1(q[0]) + ',' + r1(q[1])).join(' ') + '" fill="' + fill + '"' +
    (op != null ? ' fill-opacity="' + r1(op * 100) / 100 + '"' : '') + ' stroke="' + stroke + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
  const box = (x, y, w, h, fill, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>';

  // ---------- 19 ----------
  const O = [[100, 18], [30, 139], [170, 139]], ctr = [100, 98.67];
  const In = O.map(v => [ctr[0] + (v[0] - ctr[0]) * 2 / 3, ctr[1] + (v[1] - ctr[1]) * 2 / 3]);
  const base19 = l => poly(O, 'none', K.ink, 2.2) + poly(In, 'none', K.ink, 2.2) +
    O.map((v, i) => '<line x1="' + r1(v[0]) + '" y1="' + r1(v[1]) + '" x2="' + r1(In[i][0]) + '" y2="' + r1(In[i][1]) + '" stroke="' + K.ink + '" stroke-width="1.8"/>').join('') +
    T(360, 42, tr(l, '안쪽 : 바깥쪽 변 = 2 : 3', 'inner : outer side = 2 : 3', '内外三角形边长 = 2 : 3'), 15, K.gray) +
    T(360, 68, tr(l, '합동인 사다리꼴 3개', '3 congruent trapezoids', '3个全等梯形'), 15, K.gray) +
    T(360, 94, tr(l, '사다리꼴 1개 : 안쪽 삼각형 = ?', 'one trapezoid : inner triangle = ?', '一个梯形 : 内三角形 = ?'), 15, K.gray);
  const s19 = [
    (p, l) => S('M30 139 L170 139', cl(p, 0, .15), K.red, 4) + S('M' + r1(In[1][0]) + ' ' + r1(In[1][1]) + ' L' + r1(In[2][0]) + ' ' + r1(In[2][1]), cl(p, .15, .3), K.blue, 4) +
      fade(100, 154, '3', cl(p, .3, .4), 17, K.red) + fade(100, 117, '2', cl(p, .3, .4), 17, K.blue) +
      W(250, 182, ['2 × 2 : 3 × 3 = 4 : 9'], cl(p, .4, 1), {size: 22}),
    (p, l) => {
      const u = cl(p, 0, .3);
      return '<path d="M' + O.map(q => q.join(' ')).join(' L') + ' Z M' + In.map(q => r1(q[0]) + ' ' + r1(q[1])).join(' L') + ' Z" fill="' + K.gold + '" fill-opacity="' + r1(.22 * u * 100) / 100 + '" fill-rule="evenodd"/>' +
        poly(In, K.teal, K.teal, 2.4, .3 * u) + W(100, 92, ['1'], cl(p, .25, .45), {size: 22, color: K.teal}) +
        arrow(190, 95, 140, 95, cl(p, .35, .55), K.red) + W(214, 95, [['9', '4']], cl(p, .5, .65), {size: 19, color: K.red}) +
        W(250, 225, [['9', '4'], ' − 1 = ', ['5', '4']], cl(p, .55, 1), {size: 22});
    },
    (p, l) => {
      const tz = [O[1], O[2], In[2], In[1]];
      return poly(tz, K.gold, K.red, 3, .5 * cl(p, 0, .3)) + arrow(195, 143, 156, 133, cl(p, .3, .45), K.red) +
        W(216, 142, [['5', '12']], cl(p, .4, .55), {size: 19, color: K.red}) +
        W(165, 270, [['5', '4'], ' ÷ 3 = ', ['5', '12']], cl(p, .45, .8), {size: 22}) +
        W(400, 270, ['5 : 12'], cl(p, .8, 1), {size: 27, color: K.teal}) + R(400, 270, 56, 24, cl(p, .9, 1), K.teal);
    }
  ];

  // ---------- 21 ----------
  const xf = n => 58 + (n - 1) * 48;
  const base21 = l => Array.from({length: 9}, (_, i) => box(xf(i + 1) - 19, 34, 38, 36, K.paper, K.gray) + T(xf(i + 1), 59, i + 1, 19, K.ink)).join('') +
    T(250, 156, tr(l, '카드 9장을 합이 같은 3묶음으로 나누기', 'Nine cards into 3 groups, equal sums', '9张卡分成和相等的3组'), 13, K.gray);
  const digs = (cx, y, arr, p, color) => arr.map((n, i) => W(cx + (i - 1) * 22, y, [String(n)], cl(p, i * .25, i * .25 + .5), {size: 22, color})).join('');
  const under = (cx, y, p, color) => S('M' + (cx - 32) + ' ' + y + ' L' + (cx + 32) + ' ' + y, p, color, 2);
  const arc = (a, b, y, dep) => 'M' + xf(a) + ' ' + y + ' Q' + (xf(a) + xf(b)) / 2 + ' ' + (y + 2 * dep) + ' ' + xf(b) + ' ' + y;
  const s21 = [
    (p, l) => [1, 3, 5, 7, 9].map((n, i) => R(xf(n), 52, 23, 26, cl(p, i * .06, i * .06 + .12), K.teal)).join('') +
      S(arc(1, 5, 70, 14) + ' ' + arc(5, 9, 70, 14), cl(p, .3, .5), K.blue, 2.2) +
      S(arc(3, 5, 34, -14) + ' ' + arc(5, 7, 34, -14), cl(p, .5, .7), K.red, 2.2) +
      W(120, 182, ['45 ÷ 3 = 15'], cl(p, .3, .65), {size: 22}) +
      W(345, 182, ['1 + 5 + 9 = 3 + 5 + 7 = 15'], cl(p, .65, 1), {size: 17}),
    (p, l) => R(xf(3), 52, 22, 25, cl(p, 0, .12), K.red) + R(xf(4), 52, 22, 25, cl(p, .12, .22), K.teal) + R(xf(8), 52, 22, 25, cl(p, .2, .3), K.teal) +
      digs(55, 112, [1, 5, 9], cl(p, .3, .45), K.ink) + under(55, 126, cl(p, .45, .5), K.blue) +
      digs(130, 112, [3, 4, 8], cl(p, .5, .65), K.teal) + under(130, 126, cl(p, .65, .7), K.blue) +
      digs(205, 112, [2, 6, 7], cl(p, .7, .85), K.ink) + under(205, 126, cl(p, .85, .9), K.blue) +
      W(250, 225, ['15 − 3 = 12 = 4 + 8'], cl(p, .35, 1), {size: 22}),
    (p, l) => R(xf(1), 52, 25, 28, cl(p, 0, .12), K.red) + R(xf(6), 52, 25, 28, cl(p, .12, .22), K.blue) + R(xf(8), 52, 26, 29, cl(p, .2, .3), K.blue) +
      digs(300, 112, [3, 5, 7], cl(p, .3, .45), K.ink) + under(300, 126, cl(p, .45, .5), K.red) +
      digs(375, 112, [1, 6, 8], cl(p, .5, .65), K.blue) + under(375, 126, cl(p, .65, .7), K.red) +
      digs(450, 112, [2, 4, 9], cl(p, .7, .85), K.ink) + under(450, 126, cl(p, .85, .9), K.red) +
      W(180, 270, ['15 − 1 = 14 = 6 + 8'], cl(p, .35, .8), {size: 20}) +
      W(385, 270, ['2'], cl(p, .8, .92), {size: 34, color: K.teal}) + fade(440, 276, tr(l, '가지', 'ways', '种'), cl(p, .85, 1), 17, K.teal) +
      R(385, 268, 24, 26, cl(p, .9, 1), K.teal)
  ];

  // ---------- 22 ----------
  const bx = i => 52 + i * 79, TY = 92, TH = 44;
  const terms = ['a', 'b', 'ab', 'ab²', 'a²b³', 'a³b⁵'];
  const base22 = l => terms.map((v, i) => box(bx(i) - 34, TY, 68, TH, K.paper, K.gray)).join('') +
    T(bx(0), 121, 'a', 21, K.ink) + T(bx(1), 121, 'b', 21, K.ink) + T(bx(5), 122, '4000', 20, K.ink) +
    T(250, 14, tr(l, '셋째 항부터 = 앞의 두 항의 곱', 'each term from the 3rd = product of the two before', '第3项起 = 前两项之积'), 13, K.gray);
  const bArc = (i, j, dep) => 'M' + bx(i) + ' ' + (TY + TH) + ' Q' + (bx(i) + bx(j)) / 2 + ' ' + (TY + TH + 2 * dep) + ' ' + bx(j) + ' ' + (TY + TH);
  const s22 = [
    (p, l) => {
      let h = '';
      for (let t = 2; t <= 5; t++) {
        const s = (t - 2) * .18;
        h += S(bArc(t - 2, t, 15), cl(p, s, s + .08), K.blue, 2) + S(bArc(t - 1, t, 8), cl(p, s + .08, s + .14), K.red, 2);
        if (t < 5) h += fade(bx(t), 121, terms[t], cl(p, s + .12, s + .2), 17, K.teal);
      }
      h += fade(bx(5), 84, 'a³b⁵', cl(p, .6, .72), 17, K.teal) + R(bx(5), TY + 22, 40, 28, cl(p, .68, .8), K.red) +
        fade(250, 182, 'a³b⁵ = 4000', cl(p, .78, 1), 24, K.ink);
      return h + S('M165 190 L335 190', cl(p, .9, 1), K.teal, 2);
    },
    (p, l) => fade(150, 225, '4000 = 2⁵ × 5³', cl(p, 0, .4), 22, K.ink) +
      T(40, 44, 'a³', 18, K.ink) + W(90, 38, ['5'], cl(p, .2, .3), {size: 20}) + W(120, 38, ['5'], cl(p, .3, .4), {size: 20}) + W(150, 38, ['5'], cl(p, .4, .5), {size: 20}) +
      R(120, 38, 48, 17, cl(p, .5, .6), K.teal) + arrow(105, 52, 55, 88, cl(p, .55, .7), K.teal) +
      fade(330, 38, tr(l, 'b에 5가 있으면 5가 5개 > 3', 'a 5 in b → five 5s > 3', 'b含5 → 需5个 > 3'), cl(p, .6, .75), 14, K.red) +
      S('M471 30 L485 46 M485 30 L471 46', cl(p, .75, .85), K.red, 2.6) +
      fade(375, 225, tr(l, 'a에 5가 하나', 'a has one 5', 'a 含一个 5'), cl(p, .8, 1), 18, K.teal),
    (p, l) => T(40, 44, 'a³', 18, K.ink) + T(250, 66, 'b⁵:', 18, K.ink) +
      [0, 1, 2, 3, 4].map(i => W(292 + i * 25, 66, ['2'], cl(p, i * .06, i * .06 + .15), {size: 20, color: K.blue})).join('') +
      R(342, 66, 62, 17, cl(p, .3, .4), K.blue) + arrow(300, 78, 138, 92, cl(p, .4, .55), K.blue) +
      fade(225, 76, tr(l, 'a에 2는 없음', 'a: no 2', 'a 无 2'), cl(p, .5, .6), 13, K.red, 'end') +
      fade(140, 270, '2⁵ → b⁵', cl(p, .55, .7), 19, K.ink) +
      W(370, 270, ['a = 5'], cl(p, .7, .95), {size: 30, color: K.teal}) + R(370, 268, 56, 26, cl(p, .9, 1), K.teal)
  ];

  const reg = (no, prompt, base, steps) => window.GFIELDInk2023.register(no, {prompt, base, steps});
  reg(19, ['안쪽과 바깥쪽 정삼각형의 대응하는 변의 길이 비가 2 : 3이고 그 사이에 합동인 사다리꼴 3개가 있어요. 사다리꼴 한 개와 안쪽 삼각형의 넓이 비는?',
    'Between an inner and an outer equilateral triangle, whose matching sides are in ratio 2 : 3, lie three congruent trapezoids. What is the ratio of one trapezoid’s area to the inner triangle’s area?',
    '内、外两个正三角形的对应边长之比是 2 : 3，中间有三个全等的梯形。一个梯形的面积与内三角形面积之比是多少？'], base19, s19);
  reg(21, ['1부터 9까지 숫자 카드 아홉 장을 세 장씩 세 묶음으로 나누어 각 묶음의 합이 같게 하려고 해요. 묶음의 순서는 구별하지 않을 때 가능한 나누는 방법은 몇 가지인가요?',
    'The cards 1 through 9 are split into three groups of three cards, each group having the same sum. Ignoring the order of the groups, in how many ways can this be done?',
    '把写有 1 到 9 的九张卡分成三组，每组三张且和相同。不计组的顺序，共有多少种分法？'], base21, s21);
  reg(22, ['수열의 셋째 항부터는 바로 앞 두 항의 곱이고 모든 항은 양의 정수예요. 여섯째 항이 4000일 때 첫째 항은 얼마인가요?',
    'In a sequence of positive integers, every term after the second is the product of the two terms before it. If the sixth term is 4000, what is the first term?',
    '一个正整数数列中，第三项起每一项都等于它前两项的乘积。若第六项是 4000，第一项是多少？'], base22, s22);
})();
