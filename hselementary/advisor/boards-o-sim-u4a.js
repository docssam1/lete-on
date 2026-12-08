/* 원문 전용 판서: 4-1 심화 4단원 t1~t2(46~49쪽) 교재 원문(question-bank/source-4-1-simhwa-originals-u4a.js).
   지문 그림의 data-u4g(모눈)·data-pts(꼭짓점)를 읽어, 움직인 모양을 교재의 빈 모눈(모자라면 지문 아래 빈 그림판)에 그린다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R } = root.AdvisorBoardKit;
  const K = root.AdvisorMoveKit;
  if (!K) return;
  const { shapeOf, movePoint, moveCell, poly, dot, line, label, frame, dashed, circle, path, arrow, mini, spec } = K;

  const all = (prompt, sel) => K.live(prompt, sel);
  const nums = (el, key) => el.getAttribute(key).split(' ').map(Number);
  /* 판서를 올릴 그림 지정. pads: [폭, 높이] 이면 지문 아래에 빈 그림판을 하나 만든다 */
  function open(prompt, padSize) {
    prompt.querySelectorAll('svg[data-movekit-pad]').forEach(n => n.remove());
    const marked = all(prompt, '[data-u4g],[data-u4box],[data-u4tile],[data-u4letter],[data-u4sym],[data-u4wheel]');
    if (!marked.length) return null;
    const svgs = [...new Set(marked.map(n => n.closest('svg')))];
    const pad = padSize ? K.pad(prompt, padSize[0], padSize[1]) : null;
    if (pad) pad.style.marginBottom = '16px';
    const on = K.targets(prompt, pad ? [...svgs, pad] : svgs);
    const grid = key => {
      const el = marked.find(n => n.getAttribute('data-u4g') === key); if (!el) return null;
      const [x0, y0, c, cols, rows] = nums(el, 'data-box'), svg = el.closest('svg');
      return { x0, y0, cw: c, ch: c, cols, rows, svg, on: on(svg), pts: [...el.querySelectorAll('polygon[data-pts]')].map(p => JSON.parse(p.getAttribute('data-pts'))), cells: JSON.parse(el.getAttribute('data-cells') || '[]') };
    };
    const slot = (x0, y0, c, cols, rows = cols) => ({ x0, y0, cw: c, ch: c, cols, rows, svg: pad, on: on(pad) });
    return { on, grid, slot, marked };
  }
  const room = (svg, px) => { svg.style.marginBottom = `${px}px`; };
  const moved = (code, shapes, g) => shapes.map(s => shapeOf(code, s, g.cols, g.rows));
  const draw = (g, shapes, col, o) => shapes.map(s => poly(g, s, col, o));
  const mid = g => [g.x0 + g.cols * g.cw / 2, g.y0 + g.rows * g.ch / 2];
  const under = (g, text, col, size, dy) => label(g.on, [g.x0 + g.cols * g.cw / 2, g.y0 + g.rows * g.ch + (dy || 15)], text, col, size || 14);
  const above = (g, text, col, size) => label(g.on, [g.x0 + g.cols * g.cw / 2, g.y0 - 6], text, col, size || 14);
  const axisH = g => dashed(g.on, [g.x0 - 7, mid(g)[1]], [g.x0 + g.cols * g.cw + 7, mid(g)[1]], R, 2);
  const axisV = g => dashed(g.on, [mid(g)[0], g.y0 - 7], [mid(g)[0], g.y0 + g.rows * g.ch + 7], R, 2);
  const cross = (on, [x, y], r) => [line(on, [x - r, y - r], [x + r, y + r], R, 2.4), line(on, [x + r, y - r], [x - r, y + r], R, 2.4)];
  const ring = (on, c, r) => circle(on, c, r, G, { w: 2.6 });

  /* 개념탐구 1: 빈 정사각형 6칸에 밀기·뒤집기·돌리기한 모양 */
  ORIG['4-1-u4-t1'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const boxes = k.marked.filter(n => n.hasAttribute('data-u4box')); if (boxes.length !== 6) return null;
    const svg = boxes[0].closest('svg'), on = k.on(svg); room(svg, 30);
    const FLAG = [[0, 0], [1, 0], [.5, .5], [.356, .416], [0, 1]];
    const put = (i, code, name, col) => { const [x, y, s] = nums(boxes[i], 'data-u4box'); return [path(on, FLAG.map(p => movePoint(code, p, 1, 1)).map((p, j) => `${j ? 'L' : 'M'}${x + p[0] * s} ${y + p[1] * s}`).join('') + 'Z', col, { fill: .4, w: 2 }), label(on, [x + s / 2, y + s + 14], name, col, 12)]; };
    return spec('밀기, 뒤집기, 돌리기로 나오는 모양', ['밀기, 뒤집기, 돌리기'], [
      st('밀기를 하면 모양이 바뀌지 않아요. 첫째 칸에 그대로 그려요.', '', put(0, 'id', '밀기', G), ['밀기'], '위치만 바뀌어요'),
      st('옆으로 뒤집으면 왼쪽과 오른쪽이, 위나 아래로 뒤집으면 위쪽과 아래쪽이 바뀌어요.', '', [...put(1, 'fh', '좌우', B), ...put(2, 'fv', '위아래', B)], ['뒤집기'], ''),
      st('시계 방향으로 90°, 180°, 270° 돌린 모양을 차례로 그려요.', '', [...put(3, 'r90', '90°', R), ...put(4, 'r180', '180°', R), ...put(5, 'r270', '270°', R)], ['돌리기'], '360° 돌리면 처음 모양'),
      st('빈칸 6개가 모두 서로 다른 모양으로 채워졌어요.', '밀기 1 + 뒤집기 2 + 돌리기 3 = 6(가지)', [], ['모두'], '')
    ]);
  };

  /* 예제 1-1: 밀기 → 위로 뒤집기 → 시계 90° */
  ORIG['4-1-u4-t1-2'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const [a, b, c, d] = ['g0', 'g1', 'g2', 'g3'].map(k.grid); if (!d || !a.pts.length) return null;
    const s = a.pts, f = moved('fv', s, a), r = moved('r90', f, a), tip = s[0][0];
    const t1 = movePoint('fv', tip, 5, 5), t2 = movePoint('r90', t1, 5, 5);
    return spec('차례로 움직인 모양', ['밀기', '위로 뒤집기', '시계 방향으로 90° 돌리기'], [
      st('밀기를 하면 모양이 그대로예요. 점 찍은 꼭짓점을 기억해 두어요.', '', [dot(a, tip, B), ...draw(b, s, B), dot(b, tip, B)], ['밀기'], '밀기는 위치만 바꿔요'),
      st('그 모양을 위로 뒤집으면 위쪽과 아래쪽이 바뀌어요.', '', [axisH(b), ...draw(c, f, G), dot(c, t1, G)], ['위로', '뒤집기'], '왼쪽·오른쪽은 그대로'),
      st('뒤집은 모양을 시계 방향으로 90° 돌려요. 위쪽이 오른쪽으로 가요.', '', [...draw(d, r, R), dot(d, t2, R)], ['시계 방향으로 90°'], '')
    ]);
  };

  /* 규칙대로 늘어놓은 도형: 되풀이를 찾아 빈 곳에 그리기 */
  function turning(prompt, blank, period, word) {
    const k = open(prompt); if (!k) return null;
    const g = [0, 1, 2, 3, 4, 5].map(i => k.grid(`g${i}`)); if (g.some(x => !x) || !g[0].pts.length) return null;
    const code = period === 4 ? 'r270' : 'r180';
    if (K.polyKey(moved(code, g[0].pts, g[0])[0]) !== K.polyKey(g[1].pts[0])) return null;
    const same = blank % period, tip = g[0].pts[0][0];
    room(g[0].svg, 24);
    const answer = g[same].pts;
    return spec('빈 곳에 올 모양', [word], [
      st(`첫째에서 둘째로 갈 때 꼭짓점 하나를 따라가 보면 ${period === 4 ? '시계 반대 방향으로 90°' : '180°'}만큼 돌았어요.`, '', [dot(g[0], tip, B), dot(g[1], movePoint(code, tip, 4, 4), B)], ['규칙'], '점 하나를 정해 따라가기'),
      st(`${period === 4 ? '90°씩 4번' : '180°씩 2번'} 돌리면 처음 모양이니까 ${period}개마다 되풀이돼요.`, '', g.slice(0, blank).map((x, i) => under(x, String(i % period + 1), i % period === same ? R : B, 14)), [], ''),
      st(`빈 곳은 ${same + 1}번 모양과 같아요.`, '', [frame(g[same], G), under(g[blank], String(same + 1), R, 14)], ['빈 곳'], ''),
      st('같은 모양을 빈 곳에 그려요.', '', draw(g[blank], answer, R), [], '')
    ]);
  }
  ORIG['4-1-u4-t1-3'] = ({ prompt }) => turning(prompt, 4, 4, '일정한 규칙으로 돌리기');
  ORIG['4-1-u4-t1-7'] = ({ prompt }) => turning(prompt, 5, 2, '일정한 규칙으로 돌리기');

  /* 예제 1-3, Mission 3: 밀기를 차례로 */
  const shift = (shapes, dx, dy) => shapes.map(s => s.map(([x, y]) => [x + dx, y + dy]));
  const track = (g, from, dx, dy, col, text) => { const a = K.xy(g, from), b = K.xy(g, [from[0] + dx, from[1] + dy]); return [...arrow(g.on, a, b, col), label(g.on, [(a[0] + b[0]) / 2 + (dx ? 0 : 20), (a[1] + b[1]) / 2 + (dx ? -5 : 5)], text, col, 14)]; };
  ORIG['4-1-u4-t1-4'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const g = k.grid('g0'); if (!g || !g.pts.length) return null;
    const s = g.pts, one = shift(s, 13, 0), two = shift(one, 0, -3), three = shift(two, -5, 0), apex = s[0][1];
    return spec('번호 순서대로 민 도형', ['① 오른쪽 13cm', '② 위쪽 3cm', '③ 왼쪽 5cm'], [
      st('① 모든 꼭짓점을 오른쪽으로 13칸 옮겨요. 한 칸이 1cm예요.', '', [...track(g, apex, 13, 0, B, '13cm'), ...draw(g, one, B, { fill: .08, dash: '5 4' })], ['오른쪽으로 13cm'], '꼭짓점 하나를 먼저 세기'),
      st('② 위쪽으로 3칸 옮겨요.', '', [...track(g, [apex[0] + 13, apex[1]], 0, -3, G, '3cm'), ...draw(g, two, G, { fill: .08, dash: '5 4' })], ['위쪽으로 3cm'], ''),
      st('③ 왼쪽으로 5칸 옮기면 마지막 도형이에요.', '', [...track(g, [apex[0] + 13, apex[1] - 3], -5, 0, R, '5cm'), ...draw(g, three, R, { fill: .2 })], ['왼쪽으로 5cm'], ''),
      st('처음 자리와 견주면 오른쪽으로 8cm, 위쪽으로 3cm 옮겨졌어요.', '13 − 5 = 8', [], [], '모양은 그대로')
    ]);
  };
  ORIG['4-1-u4-t1-8'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const g = k.grid('g0'); if (!g || !g.pts.length) return null;
    const s = g.pts, one = shift(s, 4, 0), two = shift(one, 0, 2), tip = s[0][1];
    return spec('두 번 민 모양', ['오른쪽 4cm', '아래쪽 2cm'], [
      st('꼭짓점 하나를 골라 오른쪽으로 4칸 세어요.', '', [dot(g, tip, B), ...track(g, tip, 4, 0, B, '4cm'), ...draw(g, one, B, { fill: .08, dash: '5 4' })], ['오른쪽으로 4cm'], '모눈 한 칸은 1cm'),
      st('이어서 아래쪽으로 2칸 옮겨요.', '', track(g, [tip[0] + 4, tip[1]], 0, 2, G, '2cm'), ['아래쪽으로 2cm'], ''),
      st('나머지 꼭짓점도 같은 만큼 옮겨 모양을 그려요.', '', draw(g, two, R, { fill: .2 }), [], '밀기는 모양이 그대로')
    ]);
  };

  /* 예제 1-4: 잘못 돌린 것을 거꾸로 */
  ORIG['4-1-u4-t1-5'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const [w, a, b] = ['g0', 'g1', 'g2'].map(k.grid); if (!b || !w.pts.length) return null;
    const first = moved('r90', w.pts, w), right = moved('fh', first, w), tip = w.pts[0][3];
    const t = movePoint('r90', tip, 5, 5);
    return spec('처음 도형과 바르게 움직인 도형', ['잘못: 시계 반대 방향으로 90°', '바르게: 오른쪽으로 뒤집기'], [
      st('잘못 돌린 것을 거꾸로 해요. 시계 반대 방향 90°의 반대는 시계 방향 90°예요.', '', [frame(w, B), dot(w, tip, B)], ['시계 반대 방향으로 90°'], '거꾸로 움직이면 처음 도형'),
      st('오른쪽 도형을 시계 방향으로 90° 돌려 처음 도형에 그려요.', '', [...draw(a, first, B), dot(a, t, B)], ['처음 도형'], ''),
      st('처음 도형을 오른쪽으로 뒤집으면 바르게 움직인 도형이에요.', '', [axisV(a), ...draw(b, right, R), dot(b, movePoint('fh', t, 5, 5), R)], ['오른쪽으로 뒤집어야', '바르게'], '왼쪽과 오른쪽이 바뀌어요')
    ]);
  };

  /* Mission 1: 만드는 방법이 다른 무늬 */
  ORIG['4-1-u4-t1-6'] = ({ prompt, question }) => {
    const k = open(prompt); if (!k) return null;
    const tiles = k.marked.filter(n => n.hasAttribute('data-u4tile')); if (tiles.length !== 5 || String(question.answer).trim() !== '⑤') return null;
    const svg = tiles[0].closest('svg'), on = k.on(svg); room(svg, 26);
    const at = tiles.map(n => nums(n, 'data-u4tile'));
    const note = (i, text, col) => label(on, [at[i][0] + 44, at[i][1] + 101], text, col, 13);
    const number = i => [at[i][0] - 15, at[i][1] + 7];
    const folds = i => { const [x, y, s] = at[i]; return [dashed(on, [x + s / 2, y - 5], [x + s / 2, y + s + 3], B, 2.2), dashed(on, [x - 4, y + s / 2], [x + s + 4, y + s / 2], B, 2.2)]; };
    return spec('방법이 다른 무늬', ['나머지 넷과 다른 것'], [
      st('①, ②, ④는 왼쪽 위 모양을 90°씩 돌리면 다음 칸이 돼요.', '', [0, 1, 3].map(i => note(i, '돌리기', B)), ['방법'], '한 칸을 가운데 점 둘레로 돌려 보기'),
      st('③은 돌려도, 접는 선으로 뒤집어도 같은 무늬가 돼요.', '', [note(2, '돌리기도 됨', B)], [], ''),
      st('⑤는 접는 선을 따라 뒤집어야 해요. 돌려서는 옆 칸 모양이 안 나와요.', '', [...folds(4), note(4, '뒤집기', R)], [], ''),
      st('돌리기로 만들 수 있는 것에 ×표 해요.', '', [0, 1, 2, 3].flatMap(i => cross(on, number(i), 8)), [], ''),
      st('남은 ⑤에 ○표 해요.', '', [ring(on, number(4), 12)], ['다른 것'], '')
    ]);
  };

  /* Mission 4: 좌우로 뒤집어도 같은 알파벳 */
  ORIG['4-1-u4-t1-9'] = ({ prompt, question }) => {
    const k = open(prompt); if (!k) return null;
    const items = k.marked.filter(n => n.hasAttribute('data-u4letter')).map(n => ({ ch: n.getAttribute('data-u4letter'), c: nums(n, 'data-box'), svg: n.closest('svg') }));
    const same = items.filter(i => 'AHIMOTUVWXY'.includes(i.ch)), other = items.filter(i => !'AHIMOTUVWXY'.includes(i.ch));
    if (items.length !== 9 || same.length !== parseInt(question.answer, 10)) return null;
    const on = k.on(items[0].svg); room(items[0].svg, 24);
    return spec('뒤집어도 처음과 같은 알파벳의 수', ['오른쪽으로 뒤집기'], [
      st('오른쪽으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요. 글자마다 가운데에 세로선을 그어요.', '', items.map(i => dashed(on, [i.c[0], i.c[1] - 20], [i.c[0], i.c[1] + 20], B, 1.6)), ['오른쪽으로 뒤집었을 때'], '접는 선처럼 보기'),
      st('양쪽이 겹치지 않는 글자에 ×표 해요.', '', other.flatMap(i => cross(on, i.c, 13)), ['처음과 같은'], ''),
      st('양쪽이 똑같은 글자에 ○표 해요.', same.map(i => i.ch).join(', '), same.map(i => ring(on, i.c, 18)), [], ''),
      st('○표 한 글자를 세어요.', `모두 ${same.length}개`, same.map((i, n) => label(on, [i.c[0], i.c[1] + 40], String(n + 1), G, 15)), ['모두 몇 개'], '')
    ]);
  };

  /* Mission 5: 어느 방향으로 뒤집어도 같게 색칠 */
  ORIG['4-1-u4-t1-10'] = ({ prompt, question }) => {
    const k = open(prompt); if (!k) return null;
    const g = k.grid('g0'); if (!g || g.cells.length !== 4) return null;
    const have = new Set(g.cells.map(String));
    const add = (list, code) => list.map(c => moveCell(code, c, g.cols, g.rows)).filter(c => { if (have.has(String(c))) return false; have.add(String(c)); return true; });
    const lr = add(g.cells, 'fh'), ud = add(g.cells, 'fv'), both = add(lr, 'fv'), added = [...lr, ...ud, ...both];
    if (added.length !== parseInt(question.answer, 10)) return null;
    const number = (c, n) => label(g.on, [g.x0 + (c[0] + .5) * g.cw, g.y0 + (c[1] + .5) * g.ch + 5], String(n), 'ink', 14);
    return spec('더 색칠해야 하는 칸의 수', ['어느 방향으로 뒤집어도 같은 모양'], [
      st('보기처럼 좌우로도, 위아래로도 접어서 겹쳐야 해요. 가운데에 선 두 개를 그어요.', '', [axisV(g), axisH(g)], ['어느 방향으로 뒤집어도'], '접으면 겹치는 칸끼리 같은 색'),
      st('색칠된 칸의 좌우 짝을 칠해요.', `새로 칠한 칸 ${lr.length}개`, K.cells(g, lr, B), ['색칠된 모양'], ''),
      st('처음 색칠된 칸의 위아래 짝을 칠해요.', `새로 칠한 칸 ${ud.length}개`, K.cells(g, ud, G), [], ''),
      st('파란 칸의 위아래 짝도 칠해야 해요.', `새로 칠한 칸 ${both.length}개`, K.cells(g, both, R), [], ''),
      st('새로 칠한 칸에 번호를 써서 세어요.', `${have.size} − ${g.cells.length} = ${added.length}(칸)`, added.map((c, i) => number(c, i + 1)), ['몇 칸을 더 색칠해야'], '')
    ]);
  };

  /* Mission 6: 왼쪽으로 잘못 뒤집은 도형 */
  ORIG['4-1-u4-t1-11'] = ({ prompt }) => {
    const k = open(prompt, [340, 126]); if (!k) return null;
    const [w, a] = ['g0', 'g1'].map(k.grid); if (!a || !w.pts.length) return null;
    const m = k.slot(30, 4, 20, 5), first = moved('fh', w.pts, w), right = moved('fv', first, w), tip = w.pts[0][0];
    const t = movePoint('fh', tip, 5, 5);
    return spec('바르게 뒤집은 모양', ['잘못: 왼쪽으로 뒤집기', '바르게: 위쪽으로 뒤집기'], [
      st('왼쪽으로 뒤집은 것을 거꾸로 하려면 오른쪽으로 다시 뒤집어요.', '', [axisV(w), dot(w, tip, B)], ['왼쪽으로 뒤집은'], '같은 방향의 반대로 뒤집으면 처음'),
      st('이렇게 하면 처음 도형이에요.', '', [...mini(m, '처음 도형', B), ...draw(m, first, B), dot(m, t, B)], ['처음'], ''),
      st('처음 도형을 위쪽으로 뒤집어 그려요.', '', [axisH(m), ...draw(a, right, R), dot(a, movePoint('fv', t, 5, 5), R)], ['위쪽으로 뒤집어야', '바르게'], '위아래가 바뀌어요')
    ]);
  };

  /* 개념탐구 2: 기호의 뜻 찾기 */
  ORIG['4-1-u4-t2'] = ({ prompt }) => {
    const k = open(prompt, [360, 102]); if (!k) return null;
    const get = key => k.grid(key), c1a = get('c1a'), c1b = get('c1b'), c2a = get('c2a'), c2b = get('c2b'), c3a = get('c3a'), c3b = get('c3b'), a = get('g0'), z = get('g1');
    if (!z || !c3b) return null;
    const key = s => K.polyKey(s[0]), HALF = 'fh', DIA = 'r90', SQ = 'r180';
    if (key(moved(HALF, c1a.pts, c1a)) !== key(c1b.pts) || key(moved(HALF, moved(DIA, c2a.pts, c2a), c2a)) !== key(c2b.pts) || key(moved(SQ, moved(HALF, c3a.pts, c3a), c3a)) !== key(c3b.pts)) return null;
    const syms = name => k.marked.filter(n => n.getAttribute('data-u4sym') === name).map(n => ({ c: nums(n, 'data-box'), on: k.on(n.closest('svg')) }));
    const write = (name, text, col) => syms(name).map(s => label(s.on, [s.c[0], s.c[1] + 25], text, col, 13));
    const mid2 = moved(DIA, a.pts, a), last = moved(SQ, mid2, a), m = k.slot(113, 6, 18, 4);
    room(a.svg, 4);
    return spec('□ 안의 모양', ['조건 1, 2, 3'], [
      st('조건 1: 왼쪽 도형과 오른쪽 도형은 좌우가 바뀌었어요.', '', [frame(c1a, B), frame(c1b, B), ...write('half', '좌우', B)], ['뒤집기'], '기호가 하나인 조건부터'),
      st('조건 2: 좌우 뒤집기 전 모양을 거꾸로 찾아보면, 첫 기호는 시계 방향 90° 돌리기예요.', '', [frame(c2a, G), frame(c2b, G), ...write('dia', '90°', G)], ['돌리기'], '결과에서 거꾸로 생각하기'),
      st('조건 3: 좌우로 뒤집은 다음 180° 돌려야 오른쪽 도형이 돼요.', '', [frame(c3a, R), frame(c3b, R), ...write('sq', '180°', R)], [], ''),
      st('주어진 도형을 먼저 시계 방향으로 90° 돌려요.', '', [...mini(m, '90° 돌린 모양', G), ...draw(m, mid2, G)], ['주어진 도형'], ''),
      st('이어서 180° 돌려 □ 안에 그려요.', '', draw(z, last, R), ['알맞은 모양'], '')
    ]);
  };

  /* 예제 2-1: 90° 6번, 왼쪽 11번 */
  ORIG['4-1-u4-t2-2'] = ({ prompt }) => {
    const k = open(prompt, [368, 130]); if (!k) return null;
    const [a, z] = ['g0', 'g1'].map(k.grid); if (!z || !a.pts.length) return null;
    const m = k.slot(129, 4, 22, 5), turned = moved('r180', a.pts, a), end = moved('fh', turned, a), tip = a.pts[0][0];
    const t = movePoint('r180', tip, 5, 5);
    return spec('움직인 모양', ['90° 돌리기 6번', '왼쪽 뒤집기 11번'], [
      st('90°씩 6번 돌리면 540°예요. 360°는 처음 모양이니 180°만 남아요.', '90° × 6 = 540°,  540° − 360° = 180°', [dot(a, tip, B)], ['6번 돌린'], '360°마다 처음 모양'),
      st('처음 도형을 180° 돌려요.', '', [...mini(m, '180° 돌린 모양', B), ...draw(m, turned, B), dot(m, t, B)], [], ''),
      st('같은 방향으로 2번 뒤집으면 처음 모양이라 11번은 1번과 같아요.', '11 ÷ 2 = 5 … 1', [axisV(m)], ['11번 뒤집은'], ''),
      st('180° 돌린 모양을 왼쪽으로 1번 뒤집어 그려요.', '', [...draw(z, end, R), dot(z, movePoint('fh', t, 5, 5), R)], [], '')
    ]);
  };

  /* 예제 2-2: 뒤집기 6번, 반시계 90° 50번 */
  ORIG['4-1-u4-t2-3'] = ({ prompt }) => {
    const k = open(prompt, [352, 134]); if (!k) return null;
    const [a, z] = ['g0', 'g1'].map(k.grid); if (!z || a.pts.length !== 3) return null;
    const m = k.slot(120, 4, 19, 6), flipped = moved('r180', a.pts, a), end = moved('r180', flipped, a);
    return spec('움직인 도형', ['뒤집기 6번', '시계 반대 방향 90°씩 50번'], [
      st('왼쪽·오른쪽 뒤집기는 3번, 위쪽·아래쪽 뒤집기도 3번이에요. 2번마다 처음 모양이니 한 번씩만 남아요.', '좌우 3번 → 1번,  위아래 3번 → 1번', [axisV(a), axisH(a)], ['뒤집은 후'], '방향끼리 모아 세기'),
      st('좌우와 위아래를 한 번씩 뒤집은 모양은 180° 돌린 모양이에요.', '', [...mini(m, '뒤집은 모양', B), ...draw(m, flipped, B)], [], ''),
      st('90°씩 50번은 4번마다 처음 모양이고 2번이 남아요. 180° 돌리기예요.', '50 ÷ 4 = 12 … 2', [], ['50번 돌린'], ''),
      st('180° 돌린 것을 또 180° 돌리면 처음 모양이에요. 처음 도형을 그대로 그려요.', '', draw(z, end, R), [], '180° + 180° = 360°')
    ]);
  };

  /* 예제 2-4: ★의 자리 */
  ORIG['4-1-u4-t2-5'] = ({ prompt, question }) => {
    const k = open(prompt, [372, 96]); if (!k) return null;
    const wheels = k.marked.filter(n => n.hasAttribute('data-u4wheel')); if (wheels.length !== 2) return null;
    const names = {}; wheels[1].querySelectorAll('text').forEach(t => { names[t.textContent.trim()] = [+t.getAttribute('x') - 124, +t.getAttribute('y') - 9]; });
    const star0 = [17, 67], nameAt = p => Object.keys(names).find(n => Math.hypot(names[n][0] - p[0], names[n][1] - p[1]) < 8);
    const go = (p, code) => movePoint(code, p, 100, 100);
    const p1 = go(star0, 'fh'), p2 = go(p1, 'r180'), p3 = p2, p4 = go(p3, 'r180');
    if (nameAt(p4) !== String(question.answer).trim()) return null;
    const m = [0, 1, 2, 3].map(i => k.slot(6 + i * 94, 4, 36, 2));
    const wheel = (g, at, title, col) => [path(g.on, `M${g.x0} ${g.y0}h72v72h-72zM${g.x0} ${g.y0}l72 72M${g.x0 + 72} ${g.y0}l-72 72M${g.x0 + 36} ${g.y0}v72M${g.x0} ${g.y0 + 36}h72`, 'ink', { w: 1 }), label(g.on, [g.x0 + at[0] * .72, g.y0 + at[1] * .72 + 5], '★', col, 15), under(g, title, col, 12)];
    const on = k.on(wheels[1].closest('svg'));
    return spec('★이 있는 곳의 기호', ['뒤집기와 돌리기 4가지'], [
      st('오른쪽으로 15번 뒤집기는 1번 뒤집기와 같아요. ★의 왼쪽과 오른쪽이 바뀌어요.', '', wheel(m[0], p1, '좌우 1번', B), ['오른쪽으로 15번 뒤집기'], '2번 뒤집으면 처음'),
      st('180°씩 11번 돌리기는 180° 1번과 같아요.', '180° × 11 = 1980° → 180°', wheel(m[1], p2, '180°', B), ['180°만큼 11번'], ''),
      st('위쪽으로 12번 뒤집으면 처음 모양 그대로예요.', '', wheel(m[2], p3, '그대로', B), ['12번 뒤집기'], ''),
      st('270°씩 14번은 3780°, 360°를 10번 빼면 180°예요.', '270° × 14 = 3780° → 180°', wheel(m[3], p4, '180°', R), ['270°만큼 14번'], ''),
      st(`★이 있는 곳에 ○표 해요. ${nameAt(p4)}예요.`, '', [ring(on, [124 + p4[0], 4 + p4[1]], 11)], ['기호'], '')
    ]);
  };

  /* Mission 1: 180° 2번, 아래 5번 */
  ORIG['4-1-u4-t2-6'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const [a, z] = ['g0', 'g1'].map(k.grid); if (!z || !a.pts.length) return null;
    const tip = a.pts[0][0], end = moved('fv', a.pts, a);
    return spec('움직인 모양', ['180° 2번', '아래로 5번'], [
      st('180°씩 2번 돌리면 360°, 처음 모양 그대로예요.', '180° × 2 = 360°', [frame(a, B), dot(a, tip, B)], ['2번 돌린'], '360°는 한 바퀴'),
      st('아래로 2번 뒤집으면 처음 모양이라 5번은 1번과 같아요.', '5 ÷ 2 = 2 … 1', [axisH(a)], ['5번 뒤집은'], ''),
      st('처음 도형을 아래로 1번 뒤집어 그려요.', '', [...draw(z, end, R), dot(z, movePoint('fv', tip, 5, 5), R)], [], '위아래가 바뀌어요')
    ]);
  };

  /* Mission 2: 한 번 움직인 방법 */
  ORIG['4-1-u4-t2-7'] = ({ prompt }) => {
    const k = open(prompt, [316, 134]); if (!k) return null;
    const a = k.grid('g0'); if (!a || !a.pts.length) return null;
    const turned = moved('r180', a.pts, a), end = moved('fh', turned, a);
    if (K.polyKey(end[0]) !== K.polyKey(moved('fv', a.pts, a)[0])) return null;
    const m1 = k.slot(30, 4, 22, 5), m2 = k.slot(176, 4, 22, 5), tip = a.pts[0][0], t = movePoint('r180', tip, 5, 5);
    return spec('한 번 움직인 방법', ['90° 2번 돌리고 왼쪽으로 5번 뒤집기'], [
      st('90°씩 2번은 180° 돌리기예요.', '90° × 2 = 180°', [dot(a, tip, B), ...mini(m1, '180° 돌린 모양', B), ...draw(m1, turned, B), dot(m1, t, B)], ['2번 돌리고'], ''),
      st('왼쪽으로 5번은 1번과 같아요.', '5 ÷ 2 = 2 … 1', [axisV(m1), ...mini(m2, '왼쪽으로 뒤집기', R), ...draw(m2, end, R), dot(m2, movePoint('fh', t, 5, 5), R)], ['5번 뒤집은'], ''),
      st('처음 도형과 견주면 위쪽과 아래쪽만 바뀌었어요.', '', [axisH(a), dot(a, movePoint('fv', tip, 5, 5), R)], ['한 번 움직였을 때'], '점의 자리를 견주기'),
      st('답: 위쪽(또는 아래쪽)으로 한 번 뒤집기', '', [], ['방법'], '')
    ]);
  };

  /* Mission 3: 30째 */
  ORIG['4-1-u4-t2-8'] = ({ prompt }) => {
    const k = open(prompt); if (!k) return null;
    const g = [0, 1, 2, 3, 4, 5].map(i => k.grid(`g${i}`)); if (g.some(x => !x) || !g[0].pts.length) return null;
    if (K.polyKey(moved('r270', g[0].pts, g[0])[0]) !== K.polyKey(g[1].pts[0])) return null;
    const tip = g[0].pts[0][0]; room(g[0].svg, 8);
    return spec('30째에 올 도형', ['일정한 규칙으로 움직이기'], [
      st('첫째에서 둘째로 갈 때 시계 반대 방향으로 90° 돌았어요.', '', [dot(g[0], tip, B), dot(g[1], movePoint('r270', tip, 4, 4), B)], ['규칙'], '점 하나를 정해 따라가기'),
      st('다섯째가 첫째와 같아요. 4개마다 되풀이돼요.', '', [frame(g[0], B), frame(g[4], B)], [], '90° × 4 = 360°'),
      st('30을 4로 나누면 2가 남으니 30째는 둘째 모양과 같아요.', '30 ÷ 4 = 7 … 2', [frame(g[1], G)], ['30째'], ''),
      st('둘째 모양을 30째 자리에 그려요.', '', draw(g[5], g[1].pts, R), [], '')
    ]);
  };

  /* Mission 4: 거꾸로 움직여 처음 모양 */
  ORIG['4-1-u4-t2-9'] = ({ prompt }) => {
    const k = open(prompt, [384, 108]); if (!k) return null;
    const [z, a] = ['g0', 'g1'].map(k.grid); if (!a || !a.pts.length) return null;
    const s4 = moved('fh', a.pts, a), s3 = moved('r180', s4, a), s2 = moved('fv', s3, a), s1 = moved('r270', s2, a);
    const forward = moved('fh', moved('r180', moved('fv', moved('r90', s1, a), a), a), a);
    if (K.polyKey(forward[0]) !== K.polyKey(a.pts[0])) return null;
    const m = [0, 1, 2].map(i => k.slot(24 + i * 126, 4, 14, 6)), tip = a.pts[0][0];
    const t4 = movePoint('fh', tip, 6, 6), t3 = movePoint('r180', t4, 6, 6), t2 = movePoint('fv', t3, 6, 6);
    return spec('처음 모양', ['①②③④의 순서로 움직인 모양'], [
      st('거꾸로 ④부터 해요. 오른쪽 뒤집기의 반대는 왼쪽 뒤집기예요.', '', [dot(a, tip, B), ...mini(m[0], '④ 거꾸로', B), ...draw(m[0], s4, B), dot(m[0], t4, B)], ['오른쪽으로 뒤집기'], '마지막에 한 것부터'),
      st('③은 시계 방향으로 180° 돌려요.', '', [...mini(m[1], '③ 거꾸로', B), ...draw(m[1], s3, B), dot(m[1], t3, B)], ['시계 반대 방향으로 180°'], ''),
      st('②는 위로 뒤집어요. 다시 주어진 모양과 같아졌어요.', '', [...mini(m[2], '② 거꾸로', G), ...draw(m[2], s2, G), dot(m[2], t2, G)], ['아래로 뒤집기'], ''),
      st('①은 시계 반대 방향으로 90° 돌려 왼쪽 모눈종이에 그려요.', '', [...draw(z, s1, R), dot(z, movePoint('r270', t2, 6, 6), R)], ['시계 방향으로 90°', '처음 모양'], '')
    ]);
  };

  /* Mission 5: 색칠되는 칸의 수들의 곱 */
  ORIG['4-1-u4-t2-10'] = ({ prompt, question }) => {
    const k = open(prompt, [300, 100]); if (!k) return null;
    const [a, z] = ['g0', 'g1'].map(k.grid); if (!z || !a.cells.length) return null;
    const f = a.cells.map(c => moveCell('fh', c, 3, 3)), r = f.map(c => moveCell('r90', c, 3, 3)), list = r.map(c => c[1] * 3 + c[0] + 1).sort((x, y) => x - y);
    const product = list.reduce((x, y) => x * y, 1);
    if (product !== parseInt(question.answer, 10)) return null;
    const m1 = k.slot(52, 4, 24, 3), m2 = k.slot(176, 4, 24, 3);
    return spec('색칠되는 칸의 수들의 곱', ['오른쪽 뒤집기', '시계 방향으로 90°'], [
      st('왼쪽 도형을 오른쪽으로 뒤집어요.', '', [axisV(a), ...mini(m1, '뒤집기', B), ...K.cells(m1, f, B)], ['오른쪽으로 뒤집고'], ''),
      st('뒤집은 모양을 시계 방향으로 90° 돌려요.', '', [...mini(m2, '90° 돌리기', G), ...K.cells(m2, r, G)], ['시계 방향으로 90°'], ''),
      st('번호판의 같은 칸에 ○표 해요.', list.join(', '), r.map(c => ring(z.on, [z.x0 + (c[0] + .5) * z.cw, z.y0 + (c[1] + .5) * z.ch], 13)), ['색칠되는 칸'], ''),
      st('○표 한 수를 모두 곱해요.', `${list.join(' × ')} = ${product}`, [], ['수들의 곱'], '')
    ]);
  };

  /* Mission 6: 거꾸로 처음 도형, 다시 바르게 */
  ORIG['4-1-u4-t2-11'] = ({ prompt }) => {
    const k = open(prompt, [340, 112]); if (!k) return null;
    const [w, z] = ['g0', 'g1'].map(k.grid); if (!z || !w.pts.length) return null;
    const back = moved('fv', w.pts, w), first = moved('r90', back, w), up = moved('fv', first, w), right = moved('r270', up, w);
    if (K.polyKey(moved('fv', moved('r270', first, w), w)[0]) !== K.polyKey(w.pts[0])) return null;
    const m = [0, 1, 2].map(i => k.slot(5 + i * 120, 4, 18, 5)), tip = w.pts[0][0];
    const t1 = movePoint('fv', tip, 5, 5), t2 = movePoint('r90', t1, 5, 5), t3 = movePoint('fv', t2, 5, 5);
    return spec('바르게 움직인 도형', ['잘못: 90° 3번 → 아래쪽 뒤집기', '바르게: 위쪽 뒤집기 → 90° 3번'], [
      st('마지막에 한 아래쪽 뒤집기부터 거꾸로, 위쪽으로 뒤집어요.', '', [dot(w, tip, B), ...mini(m[0], '위로 뒤집기', B), ...draw(m[0], back, B), dot(m[0], t1, B)], ['아래쪽으로'], '마지막 것부터 거꾸로'),
      st('시계 방향 90° 3번의 반대는 시계 반대 방향 270°, 곧 시계 방향 90°예요. 처음 도형이 나와요.', '', [...mini(m[1], '처음 도형', G), ...draw(m[1], first, G), dot(m[1], t2, G)], ['3번 돌리고'], ''),
      st('이제 바르게, 처음 도형을 위쪽으로 뒤집어요.', '', [...mini(m[2], '위로 뒤집기', B), ...draw(m[2], up, B), dot(m[2], t3, B)], ['위쪽으로 뒤집고'], ''),
      st('시계 방향으로 90°씩 3번(270°) 돌려 그려요.', '90° × 3 = 270°', [...draw(z, right, R), dot(z, movePoint('r270', t3, 5, 5), R)], ['바르게 움직인 도형'], '')
    ]);
  };
  /* 예제 2-3: 잘못 움직인 방법과 바른 방법이 같은 이동인지 거꾸로 → 바르게 해 보기 */
  ORIG['4-1-u4-t2-4'] = ({ question, prompt }) => {
    const k = open(prompt, [300, 112]); if (!k) return null;
    const [w, z] = ['g0', 'g1'].map(k.grid); if (!z || !w.pts.length || !/^잘못 움직인 모양과 같은 모양/.test(String(question.answer))) return null;
    /* 잘못: 왼쪽 뒤집기 → 반시계 180°. 거꾸로: 180° → 뒤집기 */
    const turned = moved('r180', w.pts, w), first = moved('fh', turned, w), flip = moved('fh', first, w), right = moved('r180', flip, w);
    if (K.polyKey(right[0]) !== K.polyKey(w.pts[0])) return null;
    const m = [k.slot(40, 4, 18, 5), k.slot(170, 4, 18, 5)], tip = w.pts[0][0];
    const t0 = movePoint('fh', movePoint('r180', tip, 5, 5), 5, 5), t1 = movePoint('fh', t0, 5, 5), t2 = movePoint('r180', t1, 5, 5);
    return spec('바르게 움직였을 때의 모양', ['바르게: 오른쪽 뒤집기 → 시계 90° 2번', '잘못: 왼쪽 뒤집기 → 시계 반대 90° 2번'], [
      st('잘못 움직인 것을 거꾸로 해요. 시계 방향으로 180° 돌리고, 오른쪽으로 뒤집으면 처음 도형이에요.', '90° × 2 = 180°', [dot(w, tip, B), ...mini(m[0], '처음 도형', B), ...draw(m[0], first, B), dot(m[0], t0, B)], ['잘못하여'], '나중에 한 것부터 거꾸로'),
      st('이제 바르게 움직여요. 먼저 처음 도형을 오른쪽으로 뒤집어요.', '', [...mini(m[1], '뒤집기', G), ...draw(m[1], flip, G), dot(m[1], t1, G)], ['오른쪽으로 뒤집은'], ''),
      st('시계 방향으로 90°만큼 2번(180°) 돌려 바르게 움직인 모눈에 그려요.', '', [...draw(z, right, R), dot(z, t2, R)], ['바르게 움직였을 때'], ''),
      st('잘못 움직인 모양과 똑같아요. 왼쪽·오른쪽 뒤집기는 결과가 같고, 180° 돌리기는 어느 방향이든 같기 때문이에요.', '', [frame(w, G), frame(z, G)], ['왼쪽으로 뒤집은', '시계 반대 방향'], '')
    ]);
  };

})(window);
