/* 원문 전용 판서: 4-1 심화 4단원 t3~t4(50~53쪽) 교재 원문(question-bank/source-4-1-simhwa-originals-u4b.js).
   자리는 그림의 data-fig · data-pts 에서 읽는다. 원문 그림이 아니거나 저장된 답이 다르면 만들지 않는다.
   t3 · t3-6 · t4-10 · t4-11 은 원문 그림이 실력·일품과 같아 boards-o-mov.js 의 판서를, t3-4 는 boards-u2.js 의 띠무늬 판서(PATTERN)를 그대로 쓴다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R } = root.AdvisorBoardKit;
  const f = v => Math.round(v * 10) / 10;
  const D = '#555555';
  const spec = (ask, given, steps) => ({ ask, given, steps, answerStep: { ops: [], hl: [] } });

  /* ---- 그리기: on = 그림 번호 ---- */
  const P = (on, d, col, o = {}) => ({ k: 'p', on, d, col, fill: o.fill, w: o.w, dash: o.dash });
  const C = (on, x, y, r, col, o = {}) => ({ k: 'c', on, c: [x, y], r, col, fill: o.fill, w: o.w });
  const T = (on, x, y, s, col, size) => ({ k: 't', on, c: [x, y], s: String(s), col: col || R, size: size || 15 });
  const poly = (on, pts, col, o) => P(on, pts.map((q, i) => `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`).join('') + 'Z', col, o);
  const box = (on, x, y, w, h, col, o = {}) => poly(on, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, o);
  const seg = (on, p, q, col, o = {}) => P(on, `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`, col, { w: o.w || 2.4, dash: o.dash });
  const X = (on, x, y, r, col) => [seg(on, [x - r, y - r], [x + r, y + r], col || R), seg(on, [x - r, y + r], [x + r, y - r], col || R)];
  const O = (on, x, y, r, col) => C(on, x, y, r, col || G, { w: 2.4 });
  /* 7칸 숫자 */
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 5: 'afgcd', 6: 'afgedc', 8: 'abcdefg', 9: 'abcdfg' };
  const digit = (on, x, y, w, h, d, col, mid) => {
    const m = y + h / 2, x0 = mid && String(d) === '1' ? x - w / 2 : x;
    const L = { a: [[x, y], [x + w, y]], g: [[x, m], [x + w, m]], d: [[x, y + h], [x + w, y + h]], b: [[x0 + w, y], [x0 + w, m]], c: [[x0 + w, m], [x0 + w, y + h]], f: [[x0, y], [x0, m]], e: [[x0, m], [x0, y + h]] };
    return [...SEG[d]].map(k => seg(on, L[k][0], L[k][1], col, { w: Math.max(2.6, w * .17) }));
  };

  /* 원문 그림과 답을 확인하고, 필요하면 지문 아래 판서 전용 그림판을 붙인다 */
  const board = (id, key, answer, size, make) => {
    ORIG[id] = ({ question, prompt }) => {
      const K = root.AdvisorMoveKit, fig = prompt.querySelector(`svg[data-fig="${key}"]`);
      if (!K || !fig || String(question.answer) !== answer) return null;
      let pts = {}; try { pts = JSON.parse(fig.getAttribute('data-pts') || '{}'); } catch (e) { return null; }
      const paper = size ? K.pad(prompt, size[0], size[1]) : null;
      const on = K.targets(prompt, paper ? [fig, paper] : [fig]);
      return make({ a: on(fig), p: paper ? on(paper) : 0, P: pts });
    };
  };

  /* ===== 예제 3-1 ===== */
  board('4-1-u4-t3-2', 'u4t32', '69개', [420, 66], ({ a, p, P: { x0, y, s } }) => {
    const cx = i => x0 + s * i + s / 2, q = s * .3;
    const at = [[0, -q], [-q, 0], [0, q], [q, 0]];
    return spec('㉠ 모양의 수', ['시계 반대 방향 90°씩', '274번째까지'], [
      st('동그라미 자리만 따라가요. 위 → 왼쪽 → 아래 → 오른쪽으로, 시계 반대 방향으로 90°씩 돌아요.', '', [0, 1, 2, 3].flatMap(i => [C(a, cx(i) + at[i][0], y + at[i][1], 6.5, B, { w: 2 }), T(a, cx(i), y + s / 2 + 10, i + 1, B, 11)]), ['일정한 규칙'], ''),
      st('다섯째는 첫째와 같아요. 4개마다 같은 모양이 되풀이돼요.', '', [box(a, x0 + 1, y - s / 2 + 1, 4 * s - 2, s - 2, B, { w: 2.8 }), box(a, x0 + 4 * s + 1, y - s / 2 + 1, 4 * s - 2, s - 2, G, { w: 2.8 })], [], '4개씩 한 묶음'),
      st('㉠은 둘째 모양과 같아요. 다른 모양에는 ×, 둘째 모양에는 ○ 해요.', '2번째, 6번째, 10번째', [4, 6, 7, 8, 10].flatMap(i => X(a, cx(i), y + s / 2 + 10, 4.5)).concat([1, 5, 9].map(i => O(a, cx(i), y + s / 2 + 10, 8))), ['㉠'], ''),
      st('274개를 4개씩 묶어요.', '274 ÷ 4 = 68 … 2', [T(p, 210, 18, '68묶음에 ㉠ 68개,  남은 2개', B, 16)], ['274번째'], ''),
      st('남은 2개 중 둘째 모양이 ㉠이에요.', '68 + 1 = 69(개)', [T(p, 150, 48, '남은 것:', 'ink', 15), ...X(p, 210, 48, 6), O(p, 240, 48, 9), T(p, 310, 48, '68 + 1 = 69', R, 17)], ['몇 개'], '')
    ]);
  });

  /* ===== 예제 3-4 ===== */
  const A35 = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 1]];
  const turned = n => A35.map(v => { let u = v; for (let i = 0; i < (n % 4 + 4) % 4; i += 1) u = [u[1], 2 - u[0]]; return u; });
  board('4-1-u4-t3-5', 'u4t35', '답 그림과 같은 무늬', [368, 46], ({ a, p, P: { x0, y0, s } }) => {
    const w = 3 * s, frame = (k, row, col) => box(a, x0 + w * k + 1.5, y0 + w * row + 1.5, w - 3, w - 3, col, { w: 2.8 });
    const fill = (row, ks, color = D) => ks.flatMap(k => turned(row ? k + 1 : -k).map(([r, c]) => box(a, x0 + (c + 3 * k) * s + 2, y0 + (r + 3 * row) * s + 2, s - 4, s - 4, color, { fill: .55, w: 1.6 })));
    return spec('빈 곳의 무늬', ['한 가지 모양을 이용'], [
      st('가로 3칸, 세로 3칸씩 나누어 보면 같은 모양이 돌아가 있어요.', '', [0, 1, 2].flatMap(k => [frame(k, 0, D), frame(k, 1, D)]), ['한 가지 모양'], ''),
      st('윗줄은 시계 반대 방향으로 90°씩, 아랫줄은 시계 방향으로 90°씩 돌아가요.', '', [T(p, 184, 12, '윗줄: 시계 반대 방향 90°씩 →', B, 14), T(p, 184, 34, '아랫줄: 시계 방향 90°씩 →', B, 14)], ['규칙'], '4번 돌면 처음 모양'),
      st('윗줄의 빈 묶음 세 개를 채워요.', '', fill(0, [3, 4, 5], D), ['빈 곳'], ''),
      st('아랫줄도 같은 방법으로 채워요.', '', fill(1, [3, 4, 5], D), [], '')
    ]);
  });

  /* ===== Mission 2 ===== */
  board('4-1-u4-t3-7', 'u4t37', '답 그림과 같은 모양', null, ({ a, P: { s, y, first, last } }) => {
    const shape = (x, n, col) => {
      const m = [x + s / 2, y + s / 2];
      const turn = ([u, v]) => { let q = [u, v]; for (let i = 0; i < n; i += 1) q = [q[1], -q[0]]; return [m[0] + q[0] * s / 2, m[1] + q[1] * s / 2]; };
      return [poly(a, [[-1, 1], [1, -1], [1, 1]].map(turn), col, { fill: .4, w: 2 }), seg(a, turn([-1, -1]), turn([0, 0]), col, { w: 2 })];
    };
    const num = (x, v, col) => T(a, x + s / 2, y - 8, v, col, 12);
    return spec('20번째 칸의 모양', ['시계 반대 방향 90°씩 돌림'], [
      st('둘째 칸은 시계 반대 방향으로 90° 돌린 모양이에요.', '', [num(first, 1, B), num(first + s, 2, B), ...shape(first + s, 1, B)], ['시계 반대 방향으로 90°씩'], ''),
      st('셋째 칸, 넷째 칸도 90°씩 더 돌려요.', '', [num(first + 2 * s, 3, B), ...shape(first + 2 * s, 2, B), num(first + 3 * s, 4, B), ...shape(first + 3 * s, 3, B)], [], ''),
      st('4번 돌면 처음 모양이므로 4칸마다 되풀이돼요. 20번째는 4번째와 같아요.', '20 ÷ 4 = 5', [O(a, first + 3.5 * s, y - 8, 9), num(last, 20, G), O(a, last + s / 2, y - 8, 9)], ['20번째'], '나누어떨어지면 마지막(4번째)'),
      st('20번째 칸에 4번째 칸과 같은 모양을 그려요.', '', shape(last, 3, D), ['모양을 그려라'], '')
    ]);
  });

  /* ===== Mission 3 ===== */
  const S = { A: '01 02 12 22', a: '00 01 10 20', T: '00 01 02 12', t: '00 01 02 10', V: '02 12 21 22', v: '00 10 20 21' };
  board('4-1-u4-t3-8', 'u4t38', '답 그림과 같은 무늬', null, ({ a, P: { x0, y0, s } }) => {
    const col = (c, color) => box(a, x0 + s * c + 2, y0 + 2, s - 4, 2 * s - 4, color, { w: 2.8 });
    const fill = (c, keys, color) => [...keys].flatMap((k, row) => S[k].split(' ').map(v => box(a, x0 + s * c + s / 3 * +v[1] + 1, y0 + s * row + s / 3 * +v[0] + 1, s / 3 - 2, s / 3 - 2, color, { fill: .55, w: 1.4 })));
    const num = (c, v, color) => T(a, x0 + s * c + s / 2, y0 - 8, v, color, 13);
    return spec('빈칸의 무늬', ['윗줄과 아랫줄의 앞 5칸'], [
      st('다섯째 세로줄이 첫째 세로줄과 같아요.', '4칸마다 되풀이', [col(0, B), col(4, B), num(0, '①', B), num(4, '①', B)], ['규칙'], '4칸마다 되풀이'),
      st('여섯째 세로줄은 둘째 세로줄과 같게 채워요.', '6번째 = 2번째', [col(1, G), num(1, '②', G), num(5, '②', G), ...fill(5, 'aT', D)], ['빈칸'], ''),
      st('일곱째 세로줄은 셋째 세로줄과 같게 채워요.', '7번째 = 3번째', [num(2, '③', R), num(6, '③', R), ...fill(6, 'TV', D)], [], ''),
      st('여덟째 세로줄은 넷째 세로줄과 같게 채워요.', '8번째 = 4번째', [num(3, '④', B), num(7, '④', B), ...fill(7, 'tv', D)], [], '')
    ]);
  });

  /* ===== Mission 5 ===== */
  board('4-1-u4-t3-10', 'u4t310', '답 그림과 같은 두 모양(돌린 모양도 같음)', null, ({ a, P: { x0, y0, s, slot } }) => {
    const lens = (x, y, col) => { const d = 11.2, r = f((400 + d * d) / (2 * d)); return P(a, `M${x} ${y + s}A${r} ${r} 0 0 1 ${x + s} ${y + s}Z`, col, { fill: .45, w: 2.2 }); };
    const corner = (x, y, col) => [poly(a, [[x, y], [x + 15, y], [x, y + 15]], col, { fill: .45, w: 2.2 }), box(a, x + 24, y + 24, 16, 16, col, { fill: .45, w: 2.2 })];
    const frame = (x, y, w, col) => box(a, x + 1.5, y + 1.5, w - 3, w - 3, col, { w: 3 });
    return spec('사용한 두 모양', ['두 모양을 돌려 가며 이어 붙임'], [
      st('왼쪽 위 4칸은 가운데 점 둘레로 한 모양을 90°씩 돌려 놓았어요.', '', [frame(x0, y0, 2 * s, B), C(a, x0 + s, y0 + s, 3.5, B, { fill: 1 })], ['돌려 가며'], ''),
      st('그중 한 칸이 첫 번째 모양이에요. 한 변에 둥근 모양이 색칠되어 있어요.', '', [frame(x0, y0, s, G), lens(slot[0][0], slot[0][1], D)], ['두 모양'], ''),
      st('가운데 4칸에는 다른 모양이 돌아가 있어요.', '', [frame(x0 + 2 * s, y0, 2 * s, B), C(a, x0 + 3 * s, y0 + s, 3.5, B, { fill: 1 })], [], ''),
      st('그중 한 칸이 두 번째 모양이에요. 삼각형과 작은 정사각형이 마주 보고 있어요.', '', [frame(x0 + 2 * s, y0, s, R), ...corner(slot[1][0], slot[1][1], D)], [], '')
    ]);
  });

  /* ===== Mission 6 : 16가지에서 같은 것에 × ===== */
  board('4-1-u4-t3-11', 'u4t311', '6가지', [340, 200], ({ p }) => {
    const NAME = ['BR', 'BL', 'TL', 'TR'], H = { BR: 'BL', BL: 'BR', TL: 'TR', TR: 'TL' }, V = { BR: 'TR', TR: 'BR', BL: 'TL', TL: 'BL' };
    const s = 30;
    const quarter = (x, y, k, col) => {
      const right = k.endsWith('R'), bottom = k.startsWith('B'), cx = right ? x + s : x, cy = bottom ? y + s : y;
      const sx = right ? -s : s, sy = bottom ? -s : s, sweep = (sx > 0) === (sy > 0) ? 1 : 0;
      return P(p, `M${cx} ${cy}L${cx + sx} ${cy}A${s} ${s} 0 0 ${sweep} ${cx} ${cy + sy}Z`, col, { fill: .35, w: 1.2 });
    };
    const seen = new Set(), items = [];
    NAME.forEach((l, i) => NAME.forEach((r, j) => {
      const same = seen.has(l + r);
      if (!same) [[l, r], [H[r], H[l]], [V[l], V[r]], [H[V[r]], H[V[l]]]].forEach(q => seen.add(q.join('')));
      items.push({ x: 8 + j * 84, y: 6 + i * 48, l, r, same });
    }));
    const draw = (it, col) => [box(p, it.x, it.y, 2 * s, s, 'ink', { w: 1.2 }), seg(p, [it.x + s, it.y], [it.x + s, it.y + s], 'ink', { w: .8, dash: '3 2' }), quarter(it.x, it.y, it.l, col), quarter(it.x + s, it.y, it.r, col)];
    const mid = it => [it.x + s, it.y + s / 2];
    const reps = items.filter(i => !i.same), dup = items.filter(i => i.same);
    return spec('서로 다른 모양의 수', ['무늬 2장을 이어 붙임', '돌리거나 뒤집어 같으면 1개'], [
      st('한 장은 4가지로 놓을 수 있어요. 왼쪽 장을 한 가지로 두고 오른쪽 장을 바꿔 봐요.', '', items.slice(0, 4).flatMap(i => draw(i, B)), ['2개'], ''),
      st('왼쪽 장도 4가지이므로 모두 늘어놓으면 16가지예요.', '4 × 4 = 16(가지)', items.slice(4).flatMap(i => draw(i, B)), ['겹치지 않게'], ''),
      st('앞에 나온 것을 돌리거나 뒤집어 같아지는 모양에는 × 해요.', `× ${dup.length}개`, dup.flatMap(i => X(p, mid(i)[0], mid(i)[1], 13)), ['같은 모양은 1개'], ''),
      st('남은 모양에 ○ 하고 세어요.', `${reps.length}가지`, reps.flatMap((i, n) => [O(p, mid(i)[0], mid(i)[1], 18), T(p, i.x + 2 * s + 10, i.y + s / 2, n + 1, R, 13)]), ['몇 가지'], '')
    ]);
  });

  /* ===== 개념탐구 4 : 일품 같은 문제의 판서(boards-o-ox4b.js)를 그대로 ===== */
  ORIG['4-1-u4-t4'] = args => {
    const same = ORIG['4-1i-u4-p65-mission-4'];
    return same && args.svg && String(args.question.answer) === '7개' ? same(args) : null;
  };

  /* ===== 예제 4-1 ===== */
  board('4-1-u4-t4-2', 'u4t42', '696', [300, 92], ({ a, p, P: { x, y, w, h } }) => {
    const src = (i, col) => box(a, x[i] - 4, y - 5, w + 8, h + 10, col, { w: 2.4 });
    const to = i => 24 + 34 * i;
    const one = (i, d, col, say, form) => st(say, form, [src(2 - i, col), ...digit(p, to(i), 18, 20, 40, d, col)], i ? [] : ['180°만큼 돌렸을 때'], '');
    return spec('돌린 수와 처음 수의 차', ['처음 수 206', '180° 돌리기'], [
      one(0, 9, B, '180° 돌리면 순서가 거꾸로 돼요. 맨 뒤의 6은 9가 되어 맨 앞에 와요.', '6 → 9'),
      one(1, 0, G, '0은 돌려도 0이에요.', '0 → 0'),
      one(2, 2, R, '2는 돌려도 2예요. 새 수는 902예요.', '2 → 2'),
      st('큰 수에서 작은 수를 빼요.', '902 − 206 = 696', [T(p, 210, 38, '902 − 206 = 696', R, 17)], ['차'], '')
    ]);
  });

  /* ===== 예제 4-2 · Mission 2 : 거꾸로 본 디지털시계 ===== */
  const upside = (id, key, answer, seen, real, now, given, why, min, result) => board(id, key, answer, [320, 100], ({ a, p, P: { x, y, w, h } }) => {
    const src = (i, col) => box(a, x[i] - 4, y - 5, w + 8, h + 10, col, { w: 2.4 });
    const to = [20, 52, 100, 132];
    const move = (idx, col) => idx.flatMap(i => [src(3 - i, col), ...digit(p, to[i], 14, 18, 36, real[i], col)]);
    return spec('몇 시 몇 분', [`거꾸로 본 시계 ${seen}`, given], [
      st('거꾸로 보면 180° 돌린 모양이에요. 뒤의 두 숫자를 돌리면 앞의 시를 나타내요.', `${seen.slice(3)} → ${real.slice(0, 2).join('')}`, move([0, 1], B), [], '순서도 거꾸로'),
      st('앞의 두 숫자를 돌리면 뒤의 분이 돼요.', `${seen.slice(0, 2)} → ${real.slice(2).join('')}`, [...move([2, 3], G), C(p, 85, 24, 2.5, 'ink', { fill: 1 }), C(p, 85, 40, 2.5, 'ink', { fill: 1 })], [], ''),
      st(`실제 시각은 ${now}이에요.`, now, [T(p, 235, 32, now, B, 17)], [], ''),
      st(`${why} ${min}분을 더해요.`, `${now} + ${min}분 = ${result}`, [T(p, 160, 78, `${now} → ${result}`, R, 18)], ['몇 시 몇 분'], '')
    ]);
  });
  upside('4-1-u4-t4-3', 'u4t43', '10시 20분', '21:01', [1, 0, 1, 2], '10시 12분', '8분 후', '8분 후의 시각이므로', 8, '10시 20분');
  upside('4-1-u4-t4-7', 'u4t47', '12시 55분', '05:21', [1, 2, 5, 0], '12시 50분', '5분 동안 매달림', '5분 동안 매달려 있었으므로', 5, '12시 55분');

  /* ===== 예제 4-3 ===== */
  board('4-1-u4-t4-4', 'u4t44', '4시', [180, 30], ({ a, p }) => {
    const at = (deg, r) => [90 + r * Math.sin(deg * Math.PI / 180), 90 - r * Math.cos(deg * Math.PI / 180)];
    const hand = (deg, len, col) => seg(a, [90, 90], at(deg, len), col, { w: 4, dash: '7 4' });
    const sweep = (from, by, r, col) => {
      const q = Array.from({ length: 13 }, (_, i) => at(from + by * i / 12, r)), end = q[12], d = (from + by) * Math.PI / 180;
      const head = [-1, 1].map(k => [end[0] - 7 * Math.cos(d) + k * 4 * Math.sin(d), end[1] - 7 * Math.sin(d) - k * 4 * Math.cos(d)]);
      return [P(a, q.map((v, i) => `${i ? 'L' : 'M'}${f(v[0])} ${f(v[1])}`).join(''), col, { w: 1.8 }), poly(a, [end, ...head], col, { fill: 1, w: 1 })];
    };
    return spec('처음 시각', ['시계 방향 90°씩 3번', '거울에 비친 모양'], [
      st('거울에 비치기 전으로 가려면 왼쪽과 오른쪽을 다시 바꿔요.', '', [seg(a, [90, 4], [90, 176], 'ink', { w: 1.2, dash: '5 4' }), hand(30, 48, B), hand(270, 72, B)], ['거울에 비쳐서'], '거울: 좌우가 바뀜'),
      st('시계 방향 270°를 거꾸로 해요. 시계 방향으로 90° 더 돌리는 것과 같아요.', '360° − 270° = 90°', [...sweep(30, 90, 34, G), ...sweep(270, 90, 62, G)], ['90°만큼 3번'], ''),
      st('돌린 자리에 바늘을 그려요.', '', [hand(120, 48, R), hand(0, 72, R)], [], ''),
      st('짧은바늘이 4, 긴바늘이 12를 가리켜요.', '4시', [T(p, 90, 15, '4시', R, 20)], ['시각'], '')
    ]);
  });

  /* ===== 예제 4-4 ===== */
  board('4-1-u4-t4-5', 'u4t45', '279', [340, 70], ({ a, p }) => spec('바르게 계산한 값', ['수 카드 618', '돌린 수에서 어떤 수를 빼면 480'], [
    st('618을 180° 돌리면 순서가 거꾸로 되고 6은 9가 돼요.', '618 → 819', [box(a, 2, 2, 84, 32, B, { w: 2.4 }), box(p, 8, 8, 100, 52, 'ink', { w: 1.4 }), ...[8, 1, 9].flatMap((d, i) => digit(p, 22 + 28 * i, 18, 16, 32, d, B, true))], ['180°만큼 돌렸을 때'], ''),
    st('잘못 계산한 식에서 어떤 수를 구해요.', '819 − 480 = 339', [T(p, 220, 20, '어떤 수 = 819 − 480 = 339', G, 15)], ['480'], ''),
    st('바른 식은 처음 수 618에서 어떤 수를 빼요.', '618 − 339 = 279', [T(p, 220, 50, '618 − 339 = 279', R, 17)], ['바르게 계산하면'], '')
  ]));

  /* ===== Mission 1(53쪽) ===== */
  board('4-1-u4-t4-6', 'u4t46', '97787', [360, 150], ({ a, p, P: { x, y } }) => spec('바르게 계산한 값', ['6장을 골라 세 번째로 작은 수', '돌린 수 + 어떤 수 = 990000'], [
    st('작은 수를 만들어야 하므로 가장 큰 9에는 ×, 나머지 6장에 ○ 해요.', '', [...X(a, x[4], y, 17), ...[0, 1, 2, 3, 5, 6].map(i => O(a, x[i], y, 24))], ['6장'], ''),
    st('작은 수부터 차례로 써요. 세 번째 수에 ○ 해요.', '102568, 102569, 102586', [T(p, 50, 18, '102568', 'ink', 15), T(p, 140, 18, '102569', 'ink', 15), T(p, 235, 18, '102586', G, 16), box(p, 201, 6, 68, 24, G, { w: 2.2 })], ['세 번째로 작은'], '0은 맨 앞에 못 와요'),
    st('102586을 180° 돌려요. 순서가 거꾸로 되고 6은 9가 돼요.', '102586 → 985201', [9, 8, 5, 2, 0, 1].flatMap((d, i) => digit(p, 100 + 28 * i, 42, 14, 28, d, B, true)), ['180°만큼 돌려서'], ''),
    st('더해서 990000이 된 식에서 어떤 수를 구해요.', '990000 − 985201 = 4799', [T(p, 180, 100, '990000 − 985201 = 4799', G, 16)], ['990000'], ''),
    st('바르게는 처음 수에서 어떤 수를 빼요.', '102586 − 4799 = 97787', [T(p, 180, 132, '102586 − 4799 = 97787', R, 18)], ['바르게 계산한'], '')
  ]));

  /* ===== Mission 3(53쪽) 얼굴 ===== */
  const M = { id: [1, 0, 0, 1], fh: [-1, 0, 0, 1], r180: [-1, 0, 0, -1], r90: [0, -1, 1, 0], r270: [0, 1, -1, 0], d1: [0, 1, 1, 0], d2: [0, -1, -1, 0] };
  board('4-1-u4-t4-8', 'u4t48', '4개', [340, 70], ({ a, p, P: { x0, y0, s, faces } }) => {
    const face = (cx, cy, code, col) => {
      const m = M[code], q = (u, v) => [cx + m[0] * u + m[1] * v, cy + m[2] * u + m[3] * v];
      const mouth = Array.from({ length: 9 }, (_, i) => { const t = Math.PI - Math.PI * i / 8; return q(6.5 * Math.cos(t), 4 + 6.5 * Math.sin(t)); });
      const eye = q(-6, -5.5);
      return [C(p, cx, cy, 15.5, col, { w: 1.6 }), C(p, eye[0], eye[1], 3.4, col, { fill: 1, w: 1 }), P(p, [q(9.5, -9.5), q(3, -6), q(9.5, -2.5)].map((v, i) => `${i ? 'L' : 'M'}${f(v[0])} ${f(v[1])}`).join(''), col, { w: 1.6 }), P(p, mouth.map((v, i) => `${i ? 'L' : 'M'}${f(v[0])} ${f(v[1])}`).join(''), col, { w: 1.6 })];
    };
    const all = faces.flatMap((row, r) => row.map((code, c) => ({ code, x: x0 + s * c + s / 2, y: y0 + s * r + s / 2 })));
    const yes = all.filter(v => v.code === 'd2'), no = all.filter(v => v.code !== 'd2');
    const arrow = x => T(p, x, 26, '→', 'ink', 18);
    return spec('처음에 놓인 모양의 수', ['반대 180° → 오른쪽 뒤집기 → 시계 270°', '움직인 뒤의 얼굴'], [
      st('거꾸로 움직여 처음 모양을 찾아요. 먼저 시계 반대 방향으로 270° 돌려요.', '', [...face(30, 26, 'id', 'ink'), arrow(66), ...face(102, 26, 'r90', B), T(p, 102, 56, '반대 270°', B, 12)], ['270°만큼'], '순서를 거꾸로'),
      st('다음으로 왼쪽으로 뒤집고, 시계 방향으로 180° 돌려요.', '', [arrow(138), ...face(174, 26, 'd1', B), arrow(210), ...face(246, 26, 'd2', G), T(p, 174, 56, '왼쪽 뒤집기', B, 12), T(p, 246, 56, '180°', G, 12), O(p, 246, 26, 21)], ['뒤집어서'], ''),
      st('처음 모양과 다른 얼굴에는 × 해요.', `× ${no.length}개`, no.flatMap(v => X(a, v.x, v.y, 12)), [], ''),
      st('남은 얼굴에 ○ 하고 세어요.', `${yes.length}개`, yes.flatMap((v, i) => [O(a, v.x, v.y, 18), T(a, v.x + s / 2 - 5, v.y - s / 2 + 7, i + 1, R, 11)]), ['몇 개'], '')
    ]);
  });
  /* ===== Mission 4 ===== */
  board('4-1-u4-t4-9', 'u4t49', '7개', [360, 130], ({ a, p, P: { x, y, w, h } }) => {
    const put = (i, d, col) => digit(a, x[i] + 6, y + 8, w - 12, h - 16, d, col);
    const kinds = Array.from({ length: 10 }, (_, d) => ({ d, x: 22 + 35 * d, ok: ![3, 4, 7].includes(d) }));
    const nums = ['9006', '9116', '9226', '9556', '9696', '9886', '9966'];
    const at = i => [48 + 88 * (i % 4), 70 + 36 * Math.floor(i / 4)];
    return spec('돌려도 같은 네 자리 수의 개수', ['9000부터 9999까지', '180° 돌리기'], [
      st('돌려서 숫자가 안 되는 것에는 ×, 숫자가 되는 것에는 ○ 해요.', '', kinds.flatMap(k => [T(p, k.x, 22, k.d, 'ink', 17), ...(k.ok ? [O(p, k.x, 22, 13)] : X(p, k.x, 22, 9))]), ['180° 돌렸을 때'], '6과 9는 서로 바뀜'),
      st('천의 자리는 9예요. 돌리면 9는 6이 되어 일의 자리로 가므로 일의 자리는 6이에요.', '9□□6', [...put(0, 9, B), ...put(3, 6, B)], ['9000부터 9999까지'], ''),
      st('가운데 두 자리는 십의 자리를 정하면 백의 자리가 정해져요.', '', [box(a, x[1] - 3, y - 3, w + 6, h + 6, G, { w: 2.6 }), box(a, x[2] - 3, y - 3, w + 6, h + 6, G, { w: 2.6 })], ['똑같은 수'], '0·0, 1·1, 2·2, 5·5, 6·9, 8·8, 9·6'),
      st('만들 수 있는 수를 모두 써서 세어요.', '7개', nums.flatMap((v, i) => [T(p, at(i)[0], at(i)[1], v, R, 17), T(p, at(i)[0] - 34, at(i)[1] - 8, i + 1, G, 11)]), ['몇 개'], '')
    ]);
  });
  /* ===== 예제 3-2 : 보기의 규칙을 읽고 빈칸에 그리기 ===== */
  ORIG['4-1-u4-t3-3'] = ({ question, prompt }) => {
    const K = root.AdvisorMoveKit, ex = prompt.querySelector('svg[data-fig="u4t33b"]'), fig = prompt.querySelector('svg[data-fig="u4t33"]');
    if (!K || !ex || !fig || String(question.answer) !== '답 그림과 같은 무늬') return null;
    let E, Q; try { E = JSON.parse(ex.getAttribute('data-pts')); Q = JSON.parse(fig.getAttribute('data-pts')); } catch (e) { return null; }
    const on = K.targets(prompt, [ex, fig]), a = on(ex), b = on(fig);
    const ARC = { BL: [[0, 0], [1, 1]], TR: [[1, 1], [0, 0]], TL: [[1, 0], [0, 1]], BR: [[0, 1], [1, 0]] };
    const arc = (c, r, key, col) => { const q = ARC[key].map(([u, v]) => [E.x0 + (c + u) * E.s, E.y0 + (r + v) * E.s]); return P(a, `M${f(q[0][0])} ${f(q[0][1])}A${E.s} ${E.s} 0 0 1 ${f(q[1][0])} ${f(q[1][1])}`, col, { w: 3 }); };
    const TURN = { id: v => v, r180: ([u, v]) => [1 - u, 1 - v], fv: ([u, v]) => [u, 1 - v], fh: ([u, v]) => [1 - u, v] };
    const bent = (c, r, code, col) => P(b, [[.5, 0], [.5, .5], [1, 1]].map(TURN[code]).map(([u, v], i) => `${i ? 'L' : 'M'}${f(Q.x0 + (c + u) * Q.s)} ${f(Q.y0 + (r + v) * Q.s)}`).join(''), col, { w: 4 });
    const midY = E.y0 + E.s;
    return spec('빈칸의 무늬', ['보기와 같은 규칙'], [
      st('보기의 윗줄 첫째 칸은 주어진 모양 그대로, 둘째 칸은 180° 돌린 모양이에요. 이 두 칸이 되풀이돼요.', '', [arc(0, 0, 'BL', B), arc(1, 0, 'TR', G), T(a, E.x0 + E.s * .5, E.y0 - 8, '그대로', B, 16), T(a, E.x0 + E.s * 1.5, E.y0 - 8, '180°', G, 16)], ['보기'], '윗줄 먼저'),
      st('아랫줄은 윗줄을 아래쪽으로 뒤집은 모양이에요.', '', [seg(a, [E.x0 - 6, midY], [E.x0 + 6 * E.s + 6, midY], R, { dash: '5 4' }), arc(0, 1, 'TL', B), arc(1, 1, 'BR', G)], ['같은 규칙'], '위아래가 마주 보게'),
      st('윗줄 첫째 칸에는 주어진 모양을, 둘째 칸에는 180° 돌린 모양을 그려요.', '', [bent(0, 0, 'id', D), bent(1, 0, 'r180', D)], ['빈칸'], ''),
      st('윗줄은 두 모양을 번갈아 끝까지 그려요.', '', [2, 3, 4, 5].map(c => bent(c, 0, c % 2 ? 'r180' : 'id', D)), [], ''),
      st('아랫줄은 바로 위의 모양을 아래쪽으로 뒤집어 그려요.', '', [seg(b, [Q.x0 - 6, Q.y0 + Q.s], [Q.x0 + 6 * Q.s + 6, Q.y0 + Q.s], D, { dash: '6 5' }), ...[0, 1, 2, 3, 4, 5].map(c => bent(c, 1, c % 2 ? 'fh' : 'fv', D))], ['무늬'], '')
    ]);
  };

  /* ===== Mission 4 : 일품 63쪽 Mission 8 과 같은 문제·그림. 그 판서를 쓰고 지문 낱말만 심화 지문에 맞춘다 ===== */
  ORIG['4-1-u4-t3-9'] = args => {
    const same = ORIG['4-1i-u4-p63-mission-8'];
    if (!same || !args.prompt.querySelector('svg[data-fig="u4t39"]') || String(args.question.answer) !== '58개') return null;
    const made = same(args); if (!made) return null;
    made.ask = '◇ 모양의 사각형 무늬 28개를 만드는 모양의 개수';
    made.given = ['오른쪽으로 뒤집기하면서 위아래 두 줄'];
    made.steps[made.steps.length - 1].hl = ['몇 개나'];
    return made;
  };

})(window);
