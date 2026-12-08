/* 원문 전용 판서: 4-1 4단원(일품·실력) 기호·도형·글자·수 카드 고르기 — 책에서 푸는 것처럼 아닌 것에 ×, 남은(맞는) 것에 ○ (2026-12-08 사용자 지시).
   어느 보기가 맞는지는 그림의 좌표(또는 지문의 보기)에서 계산하고, 저장된 답과 다르면 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R } = root.AdvisorBoardKit;

  /* ---- 표시 ---- */
  const cross = (x, y, rx, ry = rx, w = 2.4) => [
    { k: 'l', p: [x - rx, y - ry], q: [x + rx, y + ry], col: R, w },
    { k: 'l', p: [x + rx, y - ry], q: [x - rx, y + ry], col: R, w }
  ];
  const ring = (x, y, rx, ry = rx, w = 2.6) => ({ k: 'p', d: `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`, col: G, w });
  const write = (x, y, s, col, size) => ({ k: 't', c: [x, y], s, col, size });
  const opt = (step, opts) => Object.assign(step, { opts });
  const spec = (ask, given, steps) => ({ ask, given, steps, answerStep: { ops: [], hl: [] } });

  /* ---- 그림 읽기 ---- */
  const live = (el, sel) => [...el.querySelectorAll(sel)].filter(n => !n.closest('.ad-layer'));
  const at = (n, k) => +n.getAttribute(k) || 0;
  const plain = q => String(q.answer).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const picked = (q, re) => (plain(q).match(re) || []).join('');
  const answerNumber = q => Number((plain(q).match(/\d+/) || [])[0]);
  /* points="…" 또는 M·L·H·V·Z 만 쓴 path 의 선분들 */
  function segs(el) {
    if (el.tagName === 'line') return [[[at(el, 'x1'), at(el, 'y1')], [at(el, 'x2'), at(el, 'y2')]]];
    if (el.tagName === 'polygon') { const p = points(el); return p.map((a, i) => [a, p[(i + 1) % p.length]]); }
    const out = []; let cur = [0, 0], start = [0, 0];
    (el.getAttribute('d') || '').replace(/([MLHVZ])([^MLHVZ]*)/g, (_, c, rest) => {
      const n = (rest.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      if (c === 'M') { cur = start = [n[0], n[1]]; for (let i = 2; i + 1 < n.length; i += 2) { out.push([cur, [n[i], n[i + 1]]]); cur = [n[i], n[i + 1]]; } return ''; }
      const next = c === 'L' ? [n[0], n[1]] : c === 'H' ? [n[0], cur[1]] : c === 'V' ? [cur[0], n[0]] : start;
      if (next[0] !== cur[0] || next[1] !== cur[1]) out.push([cur, next]);
      cur = next; return '';
    });
    return out;
  }
  function points(el) {
    if (el.tagName === 'polygon') { const n = el.getAttribute('points').trim().split(/[\s,]+/).map(Number); const o = []; for (let i = 0; i + 1 < n.length; i += 2) o.push([n[i], n[i + 1]]); return o; }
    return segs(el).flat().filter((p, i, a) => a.findIndex(q => q[0] === p[0] && q[1] === p[1]) === i);
  }
  const bbox = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); return { x0, x1, y0, y1, w: x1 - x0, h: y1 - y0, c: [(x0 + x1) / 2, (y0 + y1) / 2] }; };
  /* 화면 좌표(y가 아래) 기준의 이동 */
  const MOVE = { id: ([x, y]) => [x, y], fh: ([x, y]) => [-x, y], fv: ([x, y]) => [x, -y], r90: ([x, y]) => [-y, x], r180: ([x, y]) => [-x, -y], r270: ([x, y]) => [y, -x] };
  const rel = (pts, c, k = 1) => pts.map(p => [(p[0] - c[0]) / k, (p[1] - c[1]) / k]);
  const near = (a, b, tol) => Math.abs(a[0] - b[0]) <= tol && Math.abs(a[1] - b[1]) <= tol;
  const samePts = (a, b, tol) => a.length === b.length && a.every(p => b.some(q => near(p, q, tol))) && b.every(p => a.some(q => near(p, q, tol)));
  const sameShapes = (a, b, tol) => a.length === b.length && a.every(s => b.some(t => samePts(s, t, tol)));
  const moved = (shapes, m) => shapes.map(s => s.map(MOVE[m]));

  /* 그림 바깥(위·아래)에 손글씨 자리를 비운다. 단위는 그림 좌표 */
  function room(svg, above, below) {
    const vb = (svg.getAttribute('viewBox') || '0 0 300 100').split(/[ ,]+/).map(Number), w = svg.getBoundingClientRect().width, k = w ? w / vb[2] : 1;
    if (above) svg.style.marginTop = `${Math.round(above * k)}px`;
    if (below) svg.style.marginBottom = `${Math.round(below * k)}px`;
  }

  /* ============ 수 카드 ============ */
  const SEG = { abcdef: 0, bc: 1, abdeg: 2, abcdg: 3, bcfg: 4, acdfg: 5, acdefg: 6, abcdefg: 8, abcdfg: 9 };
  const BAR = Object.fromEntries(Object.entries(SEG).map(([k, v]) => [v, k]));
  const SWAP = { fv: { a: 'd', d: 'a', b: 'c', c: 'b', e: 'f', f: 'e', g: 'g' }, fh: { a: 'a', d: 'd', g: 'g', b: 'f', f: 'b', c: 'e', e: 'c' }, r180: { a: 'd', d: 'a', g: 'g', b: 'e', e: 'b', c: 'f', f: 'c' } };
  /* 숫자 하나를 움직인 결과(숫자가 아니면 null). 1은 카드 가운데 세로선이라 어느 쪽으로 움직여도 1 */
  const turnDigit = (d, m) => (d === 1 ? 1 : SEG[[...BAR[d]].map(s => SWAP[m][s]).sort().join('')] ?? null);
  /* 수 전체를 움직인다: 위아래 뒤집기는 자리 순서 그대로, 좌우 뒤집기·180° 돌리기는 순서가 거꾸로 */
  function turnNumber(ds, m) { const out = (m === 'fv' ? ds : [...ds].reverse()).map(d => turnDigit(d, m)); return out.includes(null) ? null : out; }
  const val = ds => Number(ds.join(''));
  function cards(svg) {
    const boxes = live(svg, 'rect').filter(r => at(r, 'width') >= 28 && at(r, 'width') <= 44 && at(r, 'height') >= 40).map(r => ({ x: at(r, 'x'), y: at(r, 'y'), w: at(r, 'width'), h: at(r, 'height') }));
    const all = live(svg, 'line,path').flatMap(segs);
    return boxes.map(b => {
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2, set = new Set();
      all.filter(([p, q]) => [p, q].every(v => v[0] >= b.x && v[0] <= b.x + b.w && v[1] >= b.y && v[1] <= b.y + b.h)).forEach(([p, q]) => {
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        if (Math.abs(p[1] - q[1]) < 1) set.add(my < cy - 7 ? 'a' : my > cy + 7 ? 'd' : 'g');
        else if (Math.abs(mx - cx) < 3 || (p[1] < cy - 7 && q[1] > cy + 7) || (q[1] < cy - 7 && p[1] > cy + 7)) { set.add('b'); set.add('c'); }
        else set.add(mx > cx ? (my < cy ? 'b' : 'c') : (my < cy ? 'f' : 'e'));
      });
      return Object.assign(b, { cx, cy, d: SEG[[...set].sort().join('')] ?? null });
    });
  }
  const numbers3 = ds => { const out = []; ds.forEach(a => ds.forEach(b => ds.forEach(c => { if (a && a !== b && b !== c && a !== c) out.push([a, b, c]); }))); return out.sort((p, q) => val(p) - val(q)); };
  const cardX = c => cross(c.cx, c.cy, c.w * .36, c.h * .34, 2.4);
  const cardO = c => ring(c.cx, c.cy, c.w / 2 + 2.5, c.h / 2 + 4, 2.6);
  const MOVE_TEXT = {
    fv: { label: '아래쪽으로 뒤집은 수', rule: '아래쪽으로 뒤집으면 위아래가 바뀌어요. 자리 순서는 그대로이고 2는 5가 돼요.', eq: '2 → 5,  0·1·3·8은 그대로', note: '위아래로 뒤집으면 위아래가 바뀌어요' },
    fh: { label: '뒤집은 수', rule: '옆으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요. 숫자 순서가 거꾸로 되고 2와 5가 서로 바뀌어요.', eq: '순서는 거꾸로,  2 ↔ 5,  0·1·8은 그대로', note: '옆으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요' },
    r180: { label: '180° 돌린 수', rule: '180° 돌리면 숫자 순서가 거꾸로 되고 6과 9가 서로 바뀌어요.', eq: '순서는 거꾸로,  6 ↔ 9,  0·1·2·5·8은 그대로', note: '180° 돌리면 위아래·왼쪽 오른쪽이 모두 바뀌어요' }
  };
  const ORDER = { max: [-1, '가장 큰'], max2: [-2, '두 번째로 큰'], min: [0, '가장 작은'], min2: [1, '두 번째로 작은'] };

  /* 세 장을 골라 만든 수 하나를 움직인다. diff 이면 처음 수와의 차 */
  const oneNumber = (which, move, diff, moveWord) => ({ svg, question }) => {
    const list = cards(svg), ds = list.map(c => c.d); if (list.length < 4 || ds.includes(null) || new Set(ds).size !== ds.length) return null;
    const all = numbers3(ds), [idx, word] = ORDER[which], made = all.at(idx), after = turnNumber(made, move); if (!after) return null;
    const result = diff ? Math.abs(val(made) - val(after)) : val(after);
    if (result !== answerNumber(question)) return null;
    const used = list.filter(c => made.includes(c.d)), rest = list.filter(c => !made.includes(c.d));
    const t = MOVE_TEXT[move], mid = (list[0].x + list.at(-1).x + list.at(-1).w) / 2, bottom = list[0].y + list[0].h;
    room(svg, 0, 58);
    const is = n => `${n}${[2, 4, 5, 9].includes(n % 10) ? '예요' : '이에요'}`;
    const neighbor = which === 'max2' ? `가장 큰 수는 ${val(all.at(-1))}, 그다음은 ${is(val(made))}.` : which === 'min2' ? `가장 작은 수는 ${val(all[0])}, 그다음은 ${is(val(made))}.` : which === 'min' ? '0은 백의 자리에 올 수 없어요. 높은 자리부터 작은 수를 놓아요.' : '높은 자리부터 큰 수를 놓아요.';
    const smallZero = which === 'min' && ds.includes(0);
    const steps = [
      st(smallZero || which !== 'min' ? neighbor : '높은 자리부터 작은 수를 놓아요.', `${word} 세 자리 수 = ${val(made)}`, [], [word], ''),
      st(`${rest.map(c => c.d).join(', ')} 카드는 쓰지 않아요. ×표 해요.`, '안 쓰는 카드는 ×표', rest.flatMap(cardX), [], ''),
      st(`쓰는 카드 ${made.join(', ')}에 ○표 하고 만든 수를 적어요.`, `만든 수 = ${val(made)}`, [...used.map(cardO), write(mid, bottom + 18, `만든 수 ${val(made)}`, G, 14)], [], ''),
      st(t.rule, `${moveWord || t.label} = ${val(after)}`, [write(mid, bottom + 44, `${val(made)} → ${val(after)}`, B, 15)], [], t.note)
    ];
    if (diff) steps.push(st('큰 수에서 작은 수를 빼요.', `${Math.max(val(made), val(after))} − ${Math.min(val(made), val(after))} = ${result}`, [], ['차'], ''));
    return spec(diff ? '두 수의 차' : '움직였을 때 만들어지는 수', [`수 카드 ${ds.join(', ')}`], steps);
  };
  ORIG['4-1s-u4-t41'] = oneNumber('max2', 'r180', false);
  ORIG['4-1s-u4-practice-62-original'] = oneNumber('max', 'fh', true, '왼쪽으로 뒤집은 수');
  ORIG['4-1s-u4-practice-69-original'] = oneNumber('max', 'r180', false);
  ORIG['4-1s-u4-practice-70-original'] = ORIG['4-1i-u4-p140-practice-18'] = oneNumber('min', 'fh', true, '오른쪽으로 뒤집은 수');
  ORIG['4-1s-u4-practice-73-original'] = ORIG['4-1i-u4-p143-practice-43'] = oneNumber('min2', 'r180', false);
  ORIG['4-1i-u4-p143-practice-42'] = oneNumber('min', 'r180', true);

  /* 가장 큰 수와 가장 작은 수를 아래쪽으로 뒤집은 두 수의 차. 카드를 두 번 고르므로 위·아래 두 줄에 ○× */
  const bigAndSmall = ({ svg, question }) => {
    const list = cards(svg), ds = list.map(c => c.d); if (list.length !== 5 || ds.includes(null)) return null;
    const all = numbers3(ds), big = all.at(-1), small = all[0], b2 = turnNumber(big, 'fv'), s2 = turnNumber(small, 'fv'); if (!b2 || !s2) return null;
    const diff = Math.abs(val(b2) - val(s2)); if (diff !== answerNumber(question)) return null;
    const top = list[0].y, bottom = top + list[0].h, mid = (list[0].x + list.at(-1).x + list.at(-1).w) / 2, left = list[0].x - 28;
    const row = (y, set, name) => [write(left, y, name, B, 12), ...list.flatMap(c => (set.includes(c.d) ? [ring(c.cx, y, 8, 8, 2.4)] : cross(c.cx, y, 6.5, 6.5, 2.2)))];
    room(svg, 26, 84);
    const t = MOVE_TEXT.fv;
    return spec('두 수의 차', [`수 카드 ${ds.join(', ')}`], [
      st('카드 위쪽 줄에 가장 큰 수를 만들 때 쓰는 카드는 ○, 안 쓰는 카드는 ×표 해요.', `가장 큰 세 자리 수 = ${val(big)}`, row(top - 12, big, '큰 수'), ['가장 큰'], '높은 자리부터 큰 수를 놓아요'),
      st('아래쪽 줄에는 가장 작은 수를 만드는 카드를 표시해요. 0은 백의 자리에 올 수 없어요.', `가장 작은 세 자리 수 = ${val(small)}`, row(bottom + 13, small, '작은 수'), ['가장 작은'], ''),
      st(t.rule, `가장 큰 수를 뒤집으면 ${val(big)} → ${val(b2)}`, [write(mid, bottom + 40, `${val(big)} → ${val(b2)}`, G, 15)], ['아래쪽'], t.note),
      st('작은 수도 같은 방법으로 뒤집어요.', `가장 작은 수를 뒤집으면 ${val(small)} → ${val(s2)}`, [write(mid, bottom + 66, `${val(small)} → ${val(s2)}`, G, 15)], [], ''),
      st('뒤집어서 나온 두 수의 차를 구해요.', `${val(b2)} − ${val(s2)} = ${diff}`, [], ['차'], '')
    ]);
  };
  ORIG['4-1s-u4-t40'] = ORIG['4-1i-u4-p54-example-1-3'] = bigAndSmall;

  /* ㉠ − (㉠을 180° 돌린 수)가 가장 작을 때 */
  ORIG['4-1i-u4-p59-mission-5'] = ({ svg, question }) => {
    const list = cards(svg), ds = list.map(c => c.d); if (list.length !== 4 || ds.includes(null)) return null;
    const pairs = numbers3(ds).map(a => ({ a, b: turnNumber(a, 'r180') })).filter(p => p.b && p.b[0] && val(p.a) > val(p.b)).map(p => Object.assign(p, { d: val(p.a) - val(p.b) })).sort((x, y) => x.d - y.d);
    const best = pairs[0]; if (!best || pairs[1]?.d === best.d || best.d !== answerNumber(question)) return null;
    const used = list.filter(c => best.a.includes(c.d)), rest = list.filter(c => !best.a.includes(c.d));
    const mid = (list[0].x + list.at(-1).x + list.at(-1).w) / 2, bottom = list[0].y + list[0].h;
    room(svg, 0, 58);
    const others = pairs.slice(1, 3).map(p => `${val(p.a)} − ${val(p.b)} = ${p.d}`).join(',  ');
    return spec('㉠과 ㉡의 차가 가장 작을 때의 차', [`수 카드 ${ds.join(', ')}`, '㉠ > ㉡'], [
      st(MOVE_TEXT.r180.rule, MOVE_TEXT.r180.eq, [], ['180°'], MOVE_TEXT.r180.note),
      st('차가 작으려면 ㉠과 ㉡의 백의 자리가 가까워야 해요. 몇 가지를 빼 보아요.', others, [], ['차가 가장 작을 때'], ''),
      st(`이보다 더 작은 차는 ㉠이 ${val(best.a)}일 때 나와요. 안 쓰는 카드 ${rest.map(c => c.d).join(', ')}에 ×표 해요.`, `㉠ = ${val(best.a)}`, rest.flatMap(cardX), ['㉠>㉡'], ''),
      st(`쓰는 카드 ${best.a.join(', ')}에 ○표 하고, ㉠과 ㉡을 적어요.`, `㉠ = ${val(best.a)},  ㉡ = ${val(best.b)}`, [...used.map(cardO), write(mid, bottom + 18, `㉠ ${val(best.a)}`, G, 14), write(mid, bottom + 44, `㉡ ${val(best.b)}`, B, 14)], [], ''),
      st('㉠에서 ㉡을 빼요.', `${val(best.a)} − ${val(best.b)} = ${best.d}`, [], [], '')
    ]);
  };

  /* 옆으로 뒤집어도 같은 세 자리 수의 개수: 쓸 수 없는 카드 ×, 쓰는 카드 ○, 수를 모두 적어 센다 */
  ORIG['4-1s-u4-practice-76-original'] = ({ svg, question }) => {
    const list = cards(svg), ds = list.map(c => c.d); if (list.length !== 8 || ds.includes(null)) return null;
    const usable = list.filter(c => turnDigit(c.d, 'fh') !== null), no = list.filter(c => turnDigit(c.d, 'fh') === null);
    const self = usable.filter(c => turnDigit(c.d, 'fh') === c.d).map(c => c.d);
    const heads = usable.filter(c => c.d).map(c => [c.d, turnDigit(c.d, 'fh')]).sort((a, b) => (a[0] === a[1] ? 0 : 1) - (b[0] === b[1] ? 0 : 1) || a[0] - b[0]);
    const found = heads.map(([h, t]) => self.map(m => `${h}${m}${t}`));
    const count = found.flat().length; if (count !== answerNumber(question)) return null;
    const mid = (list[0].x + list.at(-1).x + list.at(-1).w) / 2, bottom = list[0].y + list[0].h, gap = 72;
    room(svg, 0, 92);
    const column = i => found[i].map((s, j) => write(mid + (i - (found.length - 1) / 2) * gap, bottom + 18 + j * 25, s, i % 2 ? B : G, 14));
    return spec('옆으로 뒤집어도 같은 세 자리 수의 개수', [`수 카드 ${ds.join(', ')}`, '카드는 여러 번 사용 가능'], [
      st(`${no.map(c => c.d).join(', ')}는 옆으로 뒤집으면 숫자가 되지 않아요. ×표 해요.`, '뒤집어서 숫자가 안 되는 카드는 ×표', no.flatMap(cardX), ['오른쪽으로 뒤집어도'], '옆으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요'),
      st('남은 카드에 ○표 해요. 0, 1, 8은 그대로이고 2와 5는 서로 바뀌어요.', '0 → 0,  1 → 1,  8 → 8,  2 ↔ 5', usable.map(cardO), [], ''),
      st(`가운데 숫자는 뒤집어도 그대로인 ${self.join(', ')}이어야 해요. 백의 자리와 일의 자리는 서로 뒤집힌 짝이에요.`, `(백, 일) = ${heads.map(([h, t]) => `(${h}, ${t})`).join(' ')}`, [], ['세 자리 수'], '백의 자리에는 0을 쓸 수 없어요'),
      st(`백의 자리가 ${heads.slice(0, 2).map(h => h[0]).join(', ')}인 수를 적어요.`, `만들 수 있는 수 ${found.slice(0, 2).flat().join(', ')}`, [...column(0), ...column(1)], [], ''),
      st(`백의 자리가 ${heads.slice(2).map(h => h[0]).join(', ')}인 수도 적고 모두 세어요.`, `${heads.length} × ${self.length} = ${count}개`, [...column(2), ...column(3)], ['모두 몇 개'], '')
    ]);
  };

  /* ============ 글자·숫자·성씨 ============ */
  const textsOf = (svg, re) => live(svg, 'text').filter(t => re.test(t.textContent.trim())).map(t => ({ s: t.textContent.trim(), x: at(t, 'x'), y: at(t, 'y'), el: t }));
  const rowText = list => list.map(g => g.s).join(', ');

  /* 위아래가 똑같은(위아래로 뒤집어도 같은) 글자 */
  const SYM_SURNAME = '이마';
  ORIG['4-1s-u4-practice-74-original'] = ({ svg, question }) => {
    const all = textsOf(svg, /^[가-힣]$/u), yes = all.filter(g => SYM_SURNAME.includes(g.s)), no = all.filter(g => !SYM_SURNAME.includes(g.s));
    if (all.length !== 6 || yes.map(g => g.s).join('') !== picked(question, /[가-힣]/gu)) return null;
    return spec('처음과 모양이 같은 성씨', [`성씨 ${rowText(all)}`], [
      st('오른쪽으로 뒤집고 180° 돌리면, 위아래로 한 번 뒤집은 것과 같아요.', '오른쪽 뒤집기 + 180° 돌리기 = 위아래 뒤집기', [], ['오른쪽으로 뒤집고', '180°'], '두 번 움직인 것을 한 번으로'),
      st('그래서 윗부분과 아랫부분이 똑같은 모양인 글자만 처음과 같아요.', '가운데 가로선으로 접으면 겹치는 글자', all.map(g => ({ k: 'p', d: `M${g.x - 17} ${g.y}H${g.x + 17}`, col: B, w: 1.3, dash: '4 3' })), [], ''),
      st(`위아래가 다른 ${rowText(no)}에 ×표 해요.`, '위아래가 다른 글자는 ×표', no.flatMap(g => cross(g.x, g.y, 12, 12, 2.2)), [], ''),
      st(`남은 ${rowText(yes)}에 ○표 해요.`, `처음과 같은 성씨는 ${rowText(yes)}`, yes.map(g => ring(g.x, g.y, 19, 19)), [], '')
    ]);
  };

  /* 아래쪽으로 뒤집어도 같은 알파벳 */
  const SYM_UPDOWN = 'BCDEHIKOX';
  ORIG['4-1i-u4-p138-practice-5'] = ({ svg, question }) => {
    const letters = textsOf(svg, /^[A-Z]$/), names = textsOf(svg, /^[㉠-㉿]$/u); if (letters.length !== 3 || names.length !== 3) return null;
    const list = letters.map((g, i) => ({ s: g.s, name: names[i].s, c: [g.x, g.y - 16] }));
    const yes = list.filter(g => SYM_UPDOWN.includes(g.s)), no = list.filter(g => !SYM_UPDOWN.includes(g.s));
    if (yes.map(g => g.name).join('') !== picked(question, /[㉠-㉿]/gu)) return null;
    return spec('아래쪽으로 뒤집어도 같은 알파벳', [`알파벳 ${list.map(g => g.s).join(', ')}`], [
      st('아래쪽으로 뒤집으면 위와 아래가 바뀌어요. 위아래가 똑같은 글자를 찾아요.', '가운데 가로선으로 접으면 겹치는 글자', list.map(g => ({ k: 'p', d: `M${g.c[0] - 25} ${g.c[1]}H${g.c[0] + 25}`, col: B, w: 1.4, dash: '4 3' })), ['아래쪽으로 뒤집었을 때'], '아래로 뒤집으면 위아래가 바뀌어요'),
      st(`위아래가 다른 ${no.map(g => g.s).join(', ')}에 ×표 해요.`, '위아래가 다른 글자는 ×표', no.flatMap(g => cross(g.c[0], g.c[1], 15, 18)), [], ''),
      st(`남은 ${yes.map(g => g.s).join(', ')}에 ○표 해요.`, `답은 ○표 한 ${yes.map(g => g.name).join(', ')}`, yes.map(g => ring(g.c[0], g.c[1], 25, 25)), [], '')
    ]);
  };

  /* 180° 돌려도 같은 숫자(인쇄 글꼴: 0, 1, 8). 1은 세로 막대 사각형으로 그려져 있다 */
  ORIG['4-1i-u4-p143-practice-48'] = ({ svg, question }) => {
    const bar = live(svg, 'rect').find(r => at(r, 'width') < 6);
    const list = textsOf(svg, /^\d$/).map(g => ({ s: g.s, c: [g.x, g.y - 10] }));
    if (bar) list.push({ s: '1', c: [at(bar, 'x') + at(bar, 'width') / 2, at(bar, 'y') + at(bar, 'height') / 2] });
    list.sort((a, b) => a.c[0] - b.c[0]);
    const yes = list.filter(g => '018'.includes(g.s)), no = list.filter(g => !'018'.includes(g.s));
    if (list.length !== 10 || yes.map(g => g.s).join('') !== picked(question, /\d/g)) return null;
    const mark = g => cross(g.c[0], g.c[1], 9, 11, 2);
    return spec('180° 돌려도 모양이 그대로인 수', [list.map(g => g.s).join(' ')], [
      st('180° 돌리면 위와 아래, 왼쪽과 오른쪽이 모두 바뀌어요.', '시계 반대 방향 180° = 반 바퀴', [], ['180°'], '180° 돌리면 위아래·왼쪽 오른쪽이 모두 바뀌어요'),
      st('6은 9가 되고 9는 6이 되어 모양이 바뀌어요. ×표 해요.', '6 → 9,  9 → 6', no.filter(g => '69'.includes(g.s)).flatMap(mark), ['모양이 변하지 않는'], ''),
      st('2, 3, 4, 5, 7도 돌리면 처음과 다른 모양이에요. ×표 해요.', '돌려서 모양이 바뀌는 수는 ×표', no.filter(g => !'69'.includes(g.s)).flatMap(mark), [], ''),
      st('남은 0, 1, 8에 ○표 해요.', `모양이 변하지 않는 수는 ${yes.map(g => g.s).join(', ')}`, yes.map(g => ring(g.c[0], g.c[1], 12, 15, 2.4)), [], '')
    ]);
  };

  /* 오른쪽으로 뒤집어도 같은 자음: 획 위의 점을 좌우로 접어 모두 겹치는지 계산 */
  ORIG['4-1i-u4-p140-practice-20'] = ({ svg, question }) => {
    const list = live(svg, 'path[data-glyph]').map(p => {
      const L = p.getTotalLength(), pts = Array.from({ length: 241 }, (_, i) => { const q = p.getPointAtLength(L * i / 240); return [q.x, q.y]; });
      const box = bbox(pts), [tx, ty] = (p.getAttribute('transform').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      const same = pts.every(a => pts.some(b => near([2 * box.c[0] - a[0], a[1]], b, .7)));
      return { s: p.getAttribute('data-glyph'), same, c: [tx + box.c[0], ty + box.c[1]] };
    });
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (list.length !== 14 || yes.length !== answerNumber(question)) return null;
    return spec('처음과 모양이 같은 자음의 개수', [`자음 ${list.length}개`], [
      st('오른쪽으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요. 왼쪽과 오른쪽이 똑같은 자음을 찾아요.', '가운데 세로선으로 접으면 겹치는 자음', [], ['오른쪽으로 뒤집었을 때'], '옆으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요'),
      st(`왼쪽과 오른쪽이 다른 ${rowText(no)}에 ×표 해요.`, '좌우가 다른 자음은 ×표', no.flatMap(g => cross(g.c[0], g.c[1], 8, 8, 1.8)), [], ''),
      st('남은 자음에 하나씩 ○표 하고 세어요.', `○표를 세면 ${yes.length}개`, yes.map(g => ring(g.c[0], g.c[1], 11.5, 11.5, 2)), ['모두 몇 개'], '')
    ]);
  };

  /* 지도 기호: 왼쪽으로 뒤집은 모양 = 아래쪽으로 뒤집은 모양 ⇔ 180° 돌려도 같은 모양 */
  ORIG['4-1i-u4-p139-practice-16'] = ({ svg, question }) => {
    const names = textsOf(svg, /^[가-힣]+$/u);
    const list = live(svg, 'g').map((g, i) => {
      const [tx, ty] = (g.getAttribute('transform').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      const lines = [...g.querySelectorAll('path')].flatMap(segs), round = [...g.querySelectorAll('circle')].map(c => [at(c, 'cx'), at(c, 'cy')]);
      const box = bbox(lines.flat().concat(round)), c = box.c, turn = p => [2 * c[0] - p[0], 2 * c[1] - p[1]];
      const hasLine = (a, b) => lines.some(([p, q]) => (near(a, p, .6) && near(b, q, .6)) || (near(a, q, .6) && near(b, p, .6)));
      const same = lines.every(([p, q]) => hasLine(turn(p), turn(q))) && round.every(p => round.some(q => near(turn(p), q, .6)));
      return { s: names[i] && names[i].s, same, c: [tx, ty] };
    });
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (list.length !== 6 || yes.map(g => g.s).join('') !== picked(question, /[가-힣]/gu)) return null;
    return spec('두 모양이 서로 같은 기호의 이름', [rowText(list)], [
      st('왼쪽으로 뒤집은 모양과 아래쪽으로 뒤집은 모양이 같으려면, 180° 돌려도 처음 모양이어야 해요.', '180° 돌려도 같은 기호를 찾아요', [], ['왼쪽으로 뒤집은 모양', '아래쪽으로 뒤집은 모양'], '왼쪽 뒤집기에 아래쪽 뒤집기를 더하면 180° 돌리기'),
      st(`${rowText(no)} 기호는 180° 돌리면 모양이 달라져요. ×표 해요.`, '돌려서 달라지는 기호는 ×표', no.flatMap(g => cross(g.c[0], g.c[1], 15, 15)), [], ''),
      st(`남은 ${rowText(yes)} 기호에 ○표 해요.`, `답은 ○표 한 ${rowText(yes)}`, yes.map(g => ring(g.c[0], g.c[1], 23, 23)), ['이름'], '')
    ]);
  };

  /* ============ 도형 고르기 ============ */
  /* 밀기: 어느 도형도 모양과 크기가 그대로 */
  ORIG['4-1i-u4-p55-mission-3'] = ({ svg, question }) => {
    const names = textsOf(svg, /^[㉠-㉿]$/u); if (names.map(g => g.s).join('') !== picked(question, /[㉠-㉿]/gu) || names.length !== 3) return null;
    const mid = g => [g.x + 50, 51];
    return spec('밀어도 모양과 크기가 같은 도형', ['도형 ㉠, ㉡, ㉢'], [
      st('도형을 밀면 위치만 바뀌고 모양과 크기는 그대로예요.', '밀기 = 위치만 바뀜', [], ['밀어도'], '밀기는 모양과 크기가 변하지 않아요'),
      st('㉠은 어느 방향으로 밀어도 그대로예요. ○표 해요.', '㉠은 모양과 크기가 같아요', [ring(...mid(names[0]), 36, 36)], [], ''),
      st('㉡과 ㉢도 마찬가지예요. ×표 할 도형은 없어요.', `답은 ○표 한 ${names.map(g => g.s).join(', ')}`, [ring(...mid(names[1]), 36, 36), ring(...mid(names[2]), 36, 36)], ['모두'], '')
    ]);
  };

  ORIG['4-1i-u4-p139-practice-9'] = ({ svg, question }) => {
    const pieces = live(svg, 'path').filter(p => p.getAttribute('fill') && p.getAttribute('fill') !== 'none').map(p => bbox(points(p)));
    if (pieces.length !== 3 || pieces.length !== answerNumber(question)) return null;
    const mark = (b, i) => [ring(b.c[0], b.c[1], b.w / 2 + 7, 28), write(b.c[0], 91, String(i + 1), G, 10)];
    room(svg, 0, 20);
    return spec('모양의 변화가 없는 조각의 개수', ['조각 3개', '아래쪽으로 밀기'], [
      st('조각을 밀면 위치만 바뀌고 모양은 그대로예요.', '밀기 = 위치만 바뀜', [], ['밀었을 때'], '밀기는 모양이 변하지 않아요'),
      st('첫 번째 조각은 아래로 밀어도 모양이 그대로예요. ○표 해요.', '변화가 없는 조각 1개', mark(pieces[0], 0), [], ''),
      st('나머지 두 조각도 그대로예요. ○표를 모두 세어요.', `○표를 세면 ${pieces.length}개`, pieces.slice(1).flatMap((b, i) => mark(b, i + 1)), ['모두 몇 개'], '')
    ]);
  };

  /* 왼쪽(오른쪽)으로 뒤집어도 같은 도형 */
  ORIG['4-1s-u4-practice-12-original'] = ({ svg, question }) => {
    const names = textsOf(svg, /^[가-힣]$/u), polys = live(svg, 'polygon').map(points), circle = live(svg, 'circle')[0];
    if (names.length !== 4 || polys.length !== 3 || !circle) return null;
    const list = polys.map(p => { const b = bbox(p), q = rel(p, b.c); return { c: b.c, same: samePts(q, q.map(MOVE.fh), .5), back: q.map(MOVE.fh).map(v => [v[0] + b.c[0], v[1] + b.c[1]]) }; });
    list.push({ c: [at(circle, 'cx'), at(circle, 'cy')], same: true, round: at(circle, 'r') });
    list.forEach((g, i) => { g.s = names[i].s; });
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (yes.map(g => g.s).join('') !== picked(question, /[가-힣]/gu)) return null;
    const flipped = list.map(g => (g.back ? { k: 'p', d: `${g.back.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')}Z`, col: B, w: 1.8, dash: '5 3' } : { k: 'p', d: `M${g.c[0] - g.round} ${g.c[1]}a${g.round} ${g.round} 0 1 0 ${2 * g.round} 0a${g.round} ${g.round} 0 1 0 ${-2 * g.round} 0`, col: B, w: 1.8, dash: '5 3' }));
    return spec('왼쪽으로 뒤집어도 처음과 같은 도형', ['도형 가, 나, 다, 라'], [
      st('왼쪽으로 뒤집은 모양을 도형 위에 점선으로 그려 봐요.', '왼쪽과 오른쪽이 바뀐 모양', flipped, ['왼쪽으로 뒤집은'], '옆으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요'),
      st(`${rowText(no)}는 점선이 처음 도형과 겹치지 않아요. ×표 해요.`, '겹치지 않는 도형은 ×표', no.flatMap(g => cross(g.c[0], g.c[1], 14, 14)), [], ''),
      st(`남은 ${rowText(yes)}에 ○표 해요.`, `답은 ○표 한 ${rowText(yes)}`, yes.map(g => ring(g.c[0], g.c[1], 13, 13)), ['모두'], '')
    ]);
  };

  /* 돌려서 나올 수 없는 모양: 돌려서 나오는 것은 답이 아니므로 ×, 남은 것에 ○ */
  ORIG['4-1s-u4-practice-10-original'] = ({ svg, question, prompt }) => {
    /* 첫째 그림은 지문 오른쪽의 기준 모양, 표시를 얹는 그림은 보기 다섯 개 */
    const list = prompt.querySelector('svg[data-board-target]'); if (!list || list === svg) return null;
    const polys = [...live(svg, 'polygon'), ...live(list, 'polygon')].map(points), names = textsOf(list, /^[①-⑤]$/u); if (polys.length !== 18 || names.length !== 5) return null;
    const groups = []; for (let i = 0; i < polys.length; i += 3) { const three = polys.slice(i, i + 3), b = bbox(three[0]); groups.push({ b, parts: three.map(p => rel(p, b.c, b.w)) }); }
    const base = groups[0], opts = names.map(n => {
      const g = groups.slice(1).find(g => g.b.x0 > n.x && g.b.x0 - n.x < 40 && n.y > g.b.y0 && n.y < g.b.y1);
      if (!g) return null;
      const turn = ['id', 'r90', 'r180', 'r270'].find(m => g.parts.every((p, i) => samePts(p, base.parts[i].map(MOVE[m]), .02)));
      return { s: n.s, b: g.b, turn };
    });
    if (opts.includes(null)) return null;
    const turned = opts.filter(o => o.turn), other = opts.filter(o => !o.turn);
    if (other.length !== 1 || other[0].s !== picked(question, /[①-⑤]/gu)) return null;
    const TURN = { id: '0°', r90: '90°', r180: '180°', r270: '270°' };
    const out = o => [...cross(o.b.c[0], o.b.c[1], 22, 22), write(o.b.c[0], o.b.y1 + 10, TURN[o.turn], B, 10.5)];
    const josa = s => ('②④⑤'.includes(s) ? '는' : '은');
    const said = list => list.map(o => (o.turn === 'id' ? `${o.s}${josa(o.s)} 처음 모양 그대로` : `${o.s}${josa(o.s)} ${TURN[o.turn]} 돌린 모양`)).join(', ');
    return spec('돌려서 나올 수 없는 모양', ['보기 ① ~ ⑤'], [
      st('오른쪽 모양을 시계 방향으로 90°, 180°, 270° 돌려 가며 흰 정사각형과 흰 삼각형 자리를 맞춰 봐요.', '돌리기로 나오는 모양은 답이 아니에요', [], ['돌리기'], '돌리면 흰 부분이 함께 돌아가요'),
      st(`${said(turned.slice(0, 2))}이에요. 돌려서 나오니 ×표 해요.`, '돌려서 나오는 모양은 ×표', turned.slice(0, 2).flatMap(out), [], ''),
      st(`${said(turned.slice(2))}${turned[3].turn === 'id' ? '예요' : '이에요'}. ×표 해요.`, '돌려서 나오는 모양은 ×표', turned.slice(2).flatMap(out), [], ''),
      st(`남은 ${other[0].s}${josa(other[0].s)} 뒤집어야 나오는 모양이에요. ○표 해요.`, `돌려서 나올 수 없는 것은 ${other[0].s}`, [ring(other[0].b.c[0], other[0].b.c[1], 25, 25, 3)], ['아닌 것'], '')
    ]);
  };

  /* 왼쪽(위)으로 밀었을 때의 모양: 밀어도 모양 그대로 */
  ORIG['4-1i-u4-p138-practice-4'] = ({ svg, question }) => {
    const shapes = live(svg, 'path').filter(p => /Z\s*$/.test(p.getAttribute('d'))).map(points), names = textsOf(svg, /^[가-힣]$/u); if (shapes.length !== 4 || names.length !== 3) return null;
    /* 모눈 칸(20) 기준: 그림 모눈의 왼쪽 위에서 잰 자리를 비교한다 */
    const grids = live(svg, 'path').filter(p => !/Z\s*$/.test(p.getAttribute('d'))).map(p => bbox(points(p))); if (grids.length !== 4) return null;
    const local = shapes.map((s, i) => rel(s, [grids[i].x0, grids[i].y0]));
    const list = names.map((n, i) => ({ s: n.s, c: grids[i + 1].c, same: samePts(local[i + 1], local[0], .5) }));
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (yes.length !== 1 || picked(question, /[가-힣]/gu) !== yes[0].s.repeat(2)) return null;
    const outline = { k: 'p', d: `${shapes[0].map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')}Z`, col: B, w: 3 };
    return spec('(1), (2)의 방법으로 민 모양', ['처음 도형', '보기 가, 나, 다'], [
      st('도형을 밀면 위치만 바뀌고 모양은 그대로예요. 처음 도형을 잘 봐 두어요.', '왼쪽으로 밀기, 위쪽으로 밀기 = 모양 그대로', [outline], ['밀었을 때'], '밀기는 모양이 변하지 않아요'),
      st(`${rowText(no)}는 처음 도형과 모양이 달라요. ×표 해요.`, '모양이 다른 것은 ×표', no.flatMap(g => cross(g.c[0], g.c[1], 26, 26)), [], ''),
      st(`남은 ${yes[0].s}에 ○표 해요. (1)과 (2) 모두 ${yes[0].s}예요.`, `(1) ${yes[0].s},  (2) ${yes[0].s}`, [ring(yes[0].c[0], yes[0].c[1], 40, 40, 3)], ['왼쪽', '위쪽'], '')
    ]);
  };

  /* 도장: 찍으면 왼쪽과 오른쪽이 바뀐다. 획의 끝점을 틀 기준으로 비교 */
  ORIG['4-1i-u4-p139-practice-14'] = ({ svg, question }) => {
    const paths = live(svg, 'path'), frames = paths.filter(p => p.getAttribute('stroke-width') === '3').map(p => bbox(points(p))), names = textsOf(svg, /^[㉠-㉿]$/u);
    if (frames.length !== 4 || names.length !== 3) return null;
    const strokes = f => paths.filter(p => +p.getAttribute('stroke-width') > 3).map(points).filter(ps => ps.every(p => p[0] >= f.x0 && p[0] <= f.x1 && p[1] >= f.y0 && p[1] <= f.y1)).map(ps => rel(ps, f.c, f.w));
    const stamp = strokes(frames[0]), list = names.map((n, i) => {
      const mine = strokes(frames[i + 1]);
      return { s: n.s, c: frames[i + 1].c, move: ['fh', 'id', 'r180', 'fv', 'r90', 'r270'].find(m => sameShapes(mine, moved(stamp, m), .025)) };
    });
    const yes = list.filter(g => g.move === 'fh'), no = list.filter(g => g.move !== 'fh');
    if (yes.length !== 1 || yes[0].s !== picked(question, /[㉠-㉿]/gu) || no.some(g => !g.move)) return null;
    const why = { id: '도장과 똑같은 모양', r180: '도장을 180° 돌린 모양', fv: '위아래가 바뀐 모양', r90: '90° 돌린 모양', r270: '270° 돌린 모양' };
    return spec('종이에 찍힌 모양', ['도장 모양', '보기 ㉠, ㉡, ㉢'], [
      st('도장을 찍으면 왼쪽과 오른쪽이 바뀌어 나와요.', '찍힌 모양 = 옆으로 뒤집은 모양', [], ['도장'], '도장 찍기는 옆으로 뒤집기와 같아요'),
      ...no.map(g => st(`${g.s}은 ${why[g.move]}이에요. ×표 해요.`, `${g.s} = ${why[g.move]}`, cross(g.c[0], g.c[1], 28, 28, 2.6), [], '')),
      st(`남은 ${yes[0].s}은 왼쪽과 오른쪽이 바뀐 모양이에요. ○표 해요.`, `찍힌 모양은 ${yes[0].s}`, [ring(yes[0].c[0], yes[0].c[1], 34, 34, 3)], [], '')
    ]);
  };

  /* 오른쪽 뒤집기 + 위쪽 뒤집기 = 180° 돌리기 */
  ORIG['4-1i-u4-p141-practice-30'] = ({ svg, question }) => {
    const polys = live(svg, 'polygon').map(points), names = textsOf(svg, /^[①-⑤]$/u); if (polys.length !== 6 || names.length !== 5) return null;
    const base = rel(polys[0], bbox(polys[0]).c), target = base.map(MOVE.r180);
    const list = names.map((n, i) => { const b = bbox(polys[i + 1]); return { s: n.s, c: b.c, same: samePts(rel(polys[i + 1], b.c), target, .5) }; });
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (yes.length !== 1 || yes[0].s !== picked(question, /[①-⑤]/gu)) return null;
    return spec('두 번 뒤집은 모양', ['보기의 모양 조각', '오른쪽으로 뒤집기, 위쪽으로 뒤집기'], [
      st('오른쪽으로 뒤집으면 좌우가, 위쪽으로 뒤집으면 위아래가 바뀌어요.', '오른쪽 + 위쪽 뒤집기 = 180° 돌리기', [], ['오른쪽으로 뒤집고', '위쪽으로 뒤집었을 때'], '좌우·위아래가 모두 바뀌면 180° 돌린 모양'),
      st('①은 보기와 똑같은 모양, ②는 위아래만, ③은 좌우만 바뀐 모양이에요. ×표 해요.', '한 가지만 바뀐 모양은 답이 아니에요', no.slice(0, 3).flatMap(g => cross(g.c[0], g.c[1], 24, 22)), [], ''),
      st('④는 옆으로 세워진 모양이라 180° 돌린 것이 아니에요. ×표 해요.', '90°만큼 돌아간 모양은 ×표', cross(no[3].c[0], no[3].c[1], 20, 24), [], ''),
      st(`남은 ${yes[0].s}가 좌우와 위아래가 모두 바뀐 모양이에요. ○표 해요.`, `답은 ○표 한 ${yes[0].s}`, [ring(yes[0].c[0], yes[0].c[1], 33, 27, 3)], [], '')
    ]);
  };

  /* 가 도형을 오른쪽으로 3번 뒤집기 */
  ORIG['4-1i-u4-p141-practice-32'] = ({ svg, question }) => {
    const names = textsOf(svg, /^[가-힣]$/u), frames = live(svg, 'rect').map(r => ({ x0: at(r, 'x'), y0: at(r, 'y'), w: at(r, 'width'), c: [at(r, 'x') + at(r, 'width') / 2, at(r, 'y') + at(r, 'height') / 2] }));
    if (names.length !== 4 || frames.length !== 4) return null;
    const polys = live(svg, 'polygon').map(points);
    const inside = f => polys.filter(p => { const c = bbox(p).c; return c[0] > f.x0 && c[0] < f.x0 + f.w; }).map(p => rel(p, f.c));
    const first = inside(frames[0]), target = moved(first, 'fh');
    const list = frames.slice(1).map((f, i) => ({ s: names[i + 1].s, c: f.c, same: sameShapes(inside(f), target, 1), copy: sameShapes(inside(f), first, 1) }));
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (yes.length !== 1 || yes[0].s !== picked(question, /[가-힣]/gu)) return null;
    return spec('가를 오른쪽으로 3번 뒤집은 도형', ['도형 가, 나, 다, 라', '오른쪽으로 3번 뒤집기'], [
      st('같은 쪽으로 2번 뒤집으면 처음 모양이에요. 3번은 1번 뒤집은 것과 같아요.', '오른쪽 3번 뒤집기 = 오른쪽 1번 뒤집기', [], ['3번'], '2번 뒤집으면 처음 모양'),
      ...no.map(g => st(g.copy ? `${g.s}는 가와 똑같아요. 뒤집은 모양이 아니니 ×표 해요.` : `${g.s}는 가의 왼쪽과 오른쪽만 바꾼 모양이 아니에요. ×표 해요.`, g.copy ? `${g.s} = 가 그대로` : `${g.s}는 위아래까지 바뀐 모양`, cross(g.c[0], g.c[1], 26, 26), [], '')),
      st(`남은 ${yes[0].s}가 가의 왼쪽과 오른쪽을 바꾼 모양이에요. ○표 해요.`, `□ = ${yes[0].s}`, [ring(yes[0].c[0], yes[0].c[1], 28, 28, 3)], ['□도형'], '')
    ]);
  };

  /* 시계 방향 90°를 7번 */
  ORIG['4-1i-u4-p142-practice-38'] = ({ svg, question }) => {
    const polys = live(svg, 'polygon'), names = textsOf(svg, /^[㉠-㉿]$/u); if (polys.length !== 8 || names.length !== 3) return null;
    const pair = i => { const a = polys.slice(i, i + 2).map(points), b = bbox(a.flat()); return { c: b.c, parts: a.map(p => rel(p, b.c)) }; };
    const base = pair(0), list = names.map((n, i) => {
      const g = pair(2 + i * 2);
      return { s: n.s, c: g.c, move: ['id', 'r90', 'r180', 'r270'].find(m => g.parts.every((p, k) => samePts(p, base.parts[k].map(MOVE[m]), .6))) };
    });
    const yes = list.filter(g => g.move === 'r270'), no = list.filter(g => g.move !== 'r270');
    if (yes.length !== 1 || yes[0].s !== picked(question, /[㉠-㉿]/gu) || no.some(g => !g.move)) return null;
    const said = { id: '처음 모양 그대로예요', r90: '시계 방향으로 90° 돌린 모양이에요', r180: '180° 돌린 모양이에요' };
    return spec('90°씩 7번 돌린 모양', ['시계 방향으로 90°만큼 7번'], [
      st('90°씩 4번 돌리면 처음 모양이에요. 7번에서 4번을 빼면 3번이에요.', '90° × 7 = 630° → 630° − 360° = 270°', [], ['90°', '7번'], '한 바퀴를 돌면 처음 모양'),
      st('시계 방향으로 270° 돌리면 오른쪽에 있던 부분이 위로 가요.', '270° = 시계 반대 방향으로 90°', [], [], ''),
      ...no.map(g => st(`${g.s}은 ${said[g.move]}. ×표 해요.`, `${g.s} = ${said[g.move].replace(/(이에요|예요)$/, '')}`, cross(g.c[0], g.c[1], 26, 28), [], '')),
      st(`남은 ${yes[0].s}에 ○표 해요.`, `답은 ○표 한 ${yes[0].s}`, [ring(yes[0].c[0], yes[0].c[1], 28, 41, 3)], [], '')
    ]);
  };

  /* 180° 돌려도 같은 도형 */
  ORIG['4-1i-u4-p144-practice-49'] = ({ svg, question }) => {
    const shapes = live(svg, 'path').map(points), names = textsOf(svg, /^[ㄱ-ㄹ]$/u); if (shapes.length !== 4 || names.length !== 4) return null;
    const SYMBOL = { ㄱ: '㉠', ㄴ: '㉡', ㄷ: '㉢', ㄹ: '㉣' };
    const list = shapes.map((p, i) => { const b = bbox(p), q = rel(p, b.c); return { s: SYMBOL[names[i].s], c: b.c, same: samePts(q, q.map(MOVE.r180), .6), back: q.map(MOVE.r180).map(v => [v[0] + b.c[0], v[1] + b.c[1]]) }; });
    const yes = list.filter(g => g.same), no = list.filter(g => !g.same);
    if (yes.length !== 1 || yes[0].s !== picked(question, /[㉠-㉿]/gu)) return null;
    const outline = list.map(g => { const pts = shapes[list.indexOf(g)]; return { k: 'p', d: `${pts.map(p => `${2 * g.c[0] - p[0]} ${2 * g.c[1] - p[1]}`).map((s, i) => `${i ? 'L' : 'M'}${s}`).join('')}Z`, col: B, w: 1.5, dash: '4 3' }; });
    return spec('180° 돌려도 처음과 같은 도형', ['도형 ㉠, ㉡, ㉢, ㉣'], [
      st('도형 위에 180° 돌린 모양을 점선으로 그려 봐요.', '180° 돌리면 위아래·왼쪽 오른쪽이 모두 바뀌어요', outline, ['180°'], '180° = 반 바퀴'),
      st(`${no.map(g => g.s).join(', ')}은 점선이 처음 도형과 겹치지 않아요. ×표 해요.`, '겹치지 않는 도형은 ×표', no.flatMap(g => cross(g.c[0], g.c[1], 17, 17, 2.2)), [], ''),
      st(`남은 ${yes[0].s}에 ○표 해요.`, `답은 ○표 한 ${yes[0].s}`, [ring(yes[0].c[0], yes[0].c[1], 24, 24, 3)], [], '')
    ]);
  };

  /* ============ 방법 고르기 ============ */
  /* 지문에 적힌 돌리기 보기: 기호, 시계 방향으로 돌린 전체 각 */
  const turnChoices = prompt => {
    const copy = prompt.cloneNode(true); copy.querySelectorAll('svg,.ad-question-marks').forEach(n => n.remove()); copy.querySelectorAll('br').forEach(n => n.replaceWith('\n'));
    return [...copy.textContent.matchAll(/([㉠-㉿])\s*시계\s*(반대\s*)?방향으로\s*(\d+)°만큼\s*(?:(\d+)번\s*)?돌리기/gu)].map(m => {
      const total = +m[3] * +(m[4] || 1);
      return { s: m[1], ccw: Boolean(m[2]), deg: +m[3], n: +(m[4] || 1), total, cw: (((m[2] ? -total : total) % 360) + 360) % 360 };
    });
  };

  ORIG['4-1s-u4-practice-9-original'] = ({ question, prompt }) => {
    const list = turnChoices(prompt), yes = list.filter(c => c.cw === 0), no = list.filter(c => c.cw !== 0);
    if (list.length !== 3 || yes.map(c => c.s).join('') !== picked(question, /[㉠-㉿]/gu)) return null;
    const way = c => `${c.deg}° × ${c.n} = ${c.total}°`;
    return spec('처음 모양과 같게 만드는 방법', ['방법 ㉠, ㉡, ㉢'], [
      st('돌린 각이 모두 360°(한 바퀴)가 되어야 처음 모양과 같아요.', '한 바퀴 360° → 처음 모양', [], ['처음 모양과 같게'], '한 바퀴를 돌면 처음 모양'),
      ...no.map(c => opt(st(`${c.s}은 ${c.total}°라서 한 바퀴가 안 돼요. ×표 해요.`, `${c.s}  ${way(c)}`, [], [], ''), [[c.s, 'x']])),
      opt(st(`남은 ${yes[0].s}은 딱 한 바퀴예요. ○표 해요.`, `${yes[0].s}  ${way(yes[0])}`, [], [], ''), [[yes[0].s, 'o']])
    ]);
  };

  ORIG['4-1s-u4-practice-16-original'] = ({ svg, question, prompt }) => {
    const list = turnChoices(prompt), polys = live(svg, 'polygon').map(points); if (list.length !== 4 || polys.length !== 2) return null;
    /* 모눈 두 개(150×150)의 가운데를 기준으로 비교한다 */
    const grids = live(svg, 'path').filter(p => p.getAttribute('stroke-dasharray')).map(p => { const b = p.getBBox(); return { c: [b.x + b.width / 2, b.y + b.height / 2] }; }); if (grids.length !== 2) return null;
    const before = rel(polys[0], grids[0].c), after = rel(polys[1], grids[1].c);
    const CODE = { 0: 'id', 90: 'r90', 180: 'r180', 270: 'r270' };
    list.forEach(c => { c.ok = samePts(before.map(MOVE[CODE[c.cw]]), after, 1); });
    const yes = list.filter(c => c.ok), no = list.filter(c => !c.ok);
    if (yes.map(c => c.s).join('') !== picked(question, /[㉠-㉿]/gu)) return null;
    /* 위로 뻗은 변(처음 도형의 맨 위 꼭짓점 → 가운데 꼭짓점)이 어디로 갔는지 */
    const tip = polys[0][0], foot = polys[0].at(-1), to = p => { const q = MOVE.r90([p[0] - grids[0].c[0], p[1] - grids[0].c[1]]); return [q[0] + grids[1].c[0], q[1] + grids[1].c[1]]; };
    const edge = (p, q) => [{ k: 'l', p, q, col: B, w: 4.5 }, { k: 'c', c: q, r: 5, col: B, fill: 1 }];
    return spec('도형을 움직인 방법', ['처음 도형, 움직인 도형', '방법 ㉠ ~ ㉣'], [
      st('처음 도형에서 위로 뻗은 변이 움직인 도형에서는 오른쪽을 향해요.', '위쪽 → 오른쪽 = 시계 방향으로 90°', [...edge(foot, tip), ...edge(to(foot), to(tip))], ['움직인 방법'], '변 하나가 향하는 쪽을 따라가요'),
      opt(st('㉡, ㉢은 180° 돌리기라서 위로 뻗은 변이 아래를 향해야 해요. ×표 해요.', '180° 돌리면 위쪽 → 아래쪽', [], [], ''), no.map(c => [c.s, 'x'])),
      opt(st('남은 ㉠, ㉣에 ○표 해요. 시계 반대 방향으로 270°는 시계 방향으로 90°와 같아요.', '360° − 270° = 90°', [], ['모두'], ''), yes.map(c => [c.s, 'o']))
    ]);
  };

  /* 삼각형을 한 번에 움직인 방법: 보기의 낱말에 ×·○ */
  ORIG['4-1s-u4-t10'] = ({ svg, question }) => {
    const polys = live(svg, 'polygon').map(points); if (polys.length !== 2) return null;
    const lines = live(svg, 'line').flatMap(segs), half = svg.viewBox.baseVal.width / 2;
    const grid = side => bbox(lines.filter(([p]) => (side ? p[0] > half : p[0] < half)).flat());
    const g0 = grid(0), g1 = grid(1);
    const before = rel(polys[0], g0.c), after = rel(polys[1], g1.c);
    /* 꼭짓점 이름까지 맞는 이동을 찾는다 */
    const label = (pts, side) => textsOf(svg, /^[ㄱㄴㄷ]$/u).filter(t => (side ? t.x > half : t.x < half)).sort((a, b) => a.s.localeCompare(b.s)).map(t => pts.slice().sort((p, q) => Math.hypot(p[0] - t.x, p[1] - t.y) - Math.hypot(q[0] - t.x, q[1] - t.y))[0]);
    const v0 = label(polys[0], 0), v1 = label(polys[1], 1); if (v0.length !== 3 || v1.length !== 3) return null;
    const fits = ['fh', 'fv', 'r90', 'r180', 'r270'].filter(m => rel(v0, g0.c).every((p, i) => near(MOVE[m](p), rel(v1, g1.c)[i], 1)) && samePts(before.map(MOVE[m]), after, 1));
    if (fits.join() !== 'r180' || !/시계 방향으로 180°/.test(plain(question)) || !/시계 반대 방향으로 180°/.test(plain(question))) return null;
    const rows = live(svg, 'text').filter(t => /,/.test(t.textContent));
    const word = w => {
      const t = rows.find(t => t.textContent.includes(w)), i = t.textContent.indexOf(w), a = t.getExtentOfChar(i), b = t.getExtentOfChar(i + w.length - 1);
      return { x: Math.round((a.x + b.x + b.width) * 5) / 10, y: Math.round((a.y + a.height / 2) * 10) / 10, rx: Math.round((b.x + b.width - a.x) * 5) / 10 };
    };
    const no = w => { const p = word(w); return cross(p.x, p.y, Math.max(6, p.rx * .75), 6, 1.5); };
    const yes = w => { const p = word(w); return ring(p.x, p.y, p.rx + 2.5, 8.5, 1.8); };
    const dots = [[v0[0], B], [v1[0], B], [v0[2], G], [v1[2], G]].map(([c, col]) => ({ k: 'c', c, r: 4.5, col, fill: 1 }));
    return spec('삼각형을 한 번에 움직인 방법 2가지', ['처음 도형, 움직인 도형', '보기의 낱말과 각도'], [
      st('점 ㄱ을 따라가요. 위쪽에 있던 ㄱ이 아래쪽으로, ㄷ은 오른쪽 아래에서 왼쪽 위로 갔어요.', '위아래, 왼쪽 오른쪽이 모두 바뀜', dots, ['한 번에'], '꼭짓점이 간 자리를 따라가요'),
      st('뒤집기는 위아래나 좌우 중 한 가지만 바뀌어요. 뒤집기와 방향 낱말에 ×표 해요.', '뒤집기 한 번으로는 안 돼요', ['뒤집기', '오른쪽', '왼쪽', '위쪽', '아래쪽'].flatMap(no), [], ''),
      st('위아래와 좌우가 모두 바뀌려면 반 바퀴를 돌려야 해요. 90°, 270°에 ×표 해요.', '반 바퀴 = 180°', ['90°', '270°'].flatMap(no), [], '180° 돌리면 위아래·왼쪽 오른쪽이 모두 바뀌어요'),
      st('남은 낱말에 ○표 해요. 180°는 두 방향 모두 같은 모양이 돼요.', '시계 방향 180° = 시계 반대 방향 180°', ['시계 방향', '시계 반대 방향', '180°', '돌리기'].map(yes), ['2가지'], '')
    ]);
  };

  /* 글로 적힌 설명 고르기(그림 없음) */
  const flipTalk = ({ question }) => {
    if (picked(question, /[㉠-㉿]/gu) !== '㉠㉡') return null;
    return spec('옳은 설명', ['뒤집기 설명 ㉠, ㉡, ㉢'], [
      st('같은 쪽으로 두 번 뒤집으면 처음 모양으로 돌아와요.', '두 번 뒤집기 = 처음 모양', [], ['두 번'], '같은 쪽으로 2번 뒤집으면 처음 모양'),
      st('위로 뒤집으나 아래로 뒤집으나 위와 아래가 똑같이 바뀌어요.', '위쪽으로 뒤집기 = 아래쪽으로 뒤집기', [], [], '위·아래로 뒤집으면 위아래가 바뀌어요'),
      opt(st('㉢은 처음 모양과 한 번 뒤집은 모양이 같다는 말이라 틀려요. ×표 해요.', '아래로 2번 = 처음 모양, 위로 1번 = 위아래가 바뀐 모양', [], ['항상'], ''), [['㉢', 'x']]),
      opt(st('남은 ㉠, ㉡에 ○표 해요.', '옳은 설명은 ㉠, ㉡', [], [], ''), [['㉠', 'o'], ['㉡', 'o']])
    ]);
  };
  flipTalk.textOnly = true;
  ORIG['4-1i-u4-p57-mission-4'] = flipTalk;
})(window);
