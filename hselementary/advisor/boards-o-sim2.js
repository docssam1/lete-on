/* 원문 전용 판서(유사문제에는 붙지 않는다). 등록: window.AdvisorOriginalSpecs[유형 id] = ({ fig, svg, ans, question, prompt }) => spec | null
   심화 4-1 2단원(각도). 심화는 열 때마다 수가 바뀌므로 값·좌표를 지문과 그림에서 읽고, 계산이 저장 답과 다르면 만들지 않는다.
   figure-variety가 그림을 뒤집을 수 있어 설명에는 지문·풀이에 없는 방향 말을 쓰지 않는다.
   2026-12-08 그림 수정에 맞춤: t2(위 꼭짓점의 각만 표시), t2-4(점 가~바), t3-9(실제 각도 그림), t3-6(원본대로 각 ㄱㅇㄷ), t2-2·t3·t3-4·t3-5·t3-8(본책 원본 도형으로 새로 만듦). */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const FM = root.FigureMarks, { st, B, G, R } = root.AdvisorBoardKit;
  const A_ = 'amber', V_ = '#7a4fb0', NO = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬';

  /* ---------- 읽기 ---------- */
  const mod = a => ((a % 360) + 360) % 360;
  const near = (x, y, t) => Math.abs(x - y) <= (t == null ? 1 : t);
  const gap = (a, b) => { const d = mod(a - b); return d > 180 ? 360 - d : d; };
  const sum = list => list.reduce((s, x) => s + x, 0);
  const q = (svg, sel) => [...svg.querySelectorAll(sel)].filter(e => !e.closest('.ad-layer'));
  const n_ = (el, a) => +el.getAttribute(a);
  const ptsOf = el => el.getAttribute('points').trim().split(/\s+/).map(s => s.split(',').map(Number));
  const centerOf = svg => { const c = q(svg, 'circle.source41-angle-center')[0]; return c ? [n_(c, 'cx'), n_(c, 'cy')] : null; };
  const textOf = prompt => {
    const c = prompt.cloneNode(true);
    c.querySelectorAll('svg,.ad-question-marks,[hidden],style,script').forEach(n => n.remove());
    return FM.plainOf(c).replace(/\s+/g, ' ').trim();
  };
  const plainAnswer = question => String(question.answer).replace(/<[^>]*>/g, '').trim();
  const nums = text => (text.match(/\d+/g) || []).map(Number);
  const ends = line => [[n_(line, 'x1'), n_(line, 'y1')], [n_(line, 'x2'), n_(line, 'y2')]];
  const dist = (p, r) => Math.hypot(p[0] - r[0], p[1] - r[1]);
  const dir = (from, to) => FM.ang(from, to);

  /* ---------- 판서 도형 ---------- */
  const P = (c, r, a) => FM.pt(c, r, a);
  const W = (c, a0, a1, r, col, o) => Object.assign({ k: 'w', c, a0, a1, r, col }, o || {});
  /* 두 방향 사이의 작은 쪽 각 */
  const V = (c, d1, d2, r, col, o) => (mod(d2 - d1) <= 180 ? W(c, d1, d1 + mod(d2 - d1), r, col, o) : W(c, d2, d2 + mod(d1 - d2), r, col, o));
  const L = (p, r, col, w) => ({ k: 'l', p, q: r, col, w });
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 12 });
  const PG = (pts, col, fill) => ({ k: 'poly', pts, col, fill: fill == null ? .1 : fill });
  const DL = (p, r, col, w) => ({ k: 'p', d: `M${p[0]} ${p[1]}L${r[0]} ${r[1]}`, col, w: w || 1.4, dash: '4 3' });
  const ARC = (c, r, a0, a1, col, w) => {
    const p = P(c, r, a0), e = P(c, r, a1), large = mod(a1 - a0) > 180 ? 1 : 0;
    return { k: 'p', d: `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${large} 0 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`, col, w: w || 1.7 };
  };
  const board = (given, ask, steps, hl) => ({ given, ask, steps, answerStep: { ops: [], hl: hl || [] } });

  /* 한 점에서 나간 반직선(전체 직선은 양쪽 모두). 가장 크게 벌어진 틈 다음부터 차례로 */
  const raysOf = svg => {
    const c = centerOf(svg); if (!c) return null;
    const rays = [];
    q(svg, 'line').forEach(line => {
      const [p, r] = ends(line);
      const add = e => rays.push({ a: dir(c, e), end: e, len: dist(c, e) });
      if (dist(p, c) < .7) add(r); else if (dist(r, c) < .7) add(p); else { add(p); add(r); }
    });
    rays.sort((x, y) => x.a - y.a);
    let at = 0, big = -1;
    rays.forEach((x, i) => { const d = mod(x.a - rays[(i + rays.length - 1) % rays.length].a); if (d > big + .6) { big = d; at = i; } });
    return { c, rays: rays.slice(at).concat(rays.slice(0, at)) };
  };
  const tags = (c, rays, col) => rays.map((x, i) => T(P(c, 80, x.a), NO[i], col, 11));

  /* ---------- t1 집의 위치 ---------- */
  ORIG['4-1-u2-t1'] = ({ svg, question, prompt }) => {
    const m = textOf(prompt).match(/B는 C보다 (\d+)° 작고 A는 C보다 (\d+)° 큽니다/u); if (!m) return null;
    const p = +m[1], u = +m[2], c = (180 + p - u) / 3, b = c - p, a = c + u;
    const base = q(svg, 'line:not(.source41-candidate-guide)')[0]; if (!base || !Number.isInteger(c) || !(a > 90) || !(b > 0)) return null;
    const [Lp, Rp] = ends(base);
    const cands = q(svg, 'g[data-candidate]').map(g => {
      const dot = g.querySelector('circle'), x = [n_(dot, 'cx'), n_(dot, 'cy')];
      return { x, name: g.querySelector('text').textContent.trim(), a: gap(dir(Lp, Rp), dir(Lp, x)), b: gap(dir(Rp, Lp), dir(Rp, x)) };
    });
    const hit = cands.filter(k => near(k.a, a, 2) && near(k.b, b, 2)), obtuse = cands.filter(k => k.a > 90.5).sort((x, y) => x.name.localeCompare(y.name));
    if (hit.length !== 1 || hit[0].name !== plainAnswer(question) || obtuse.length !== 2) return null;
    const H = hit[0];
    const side = (v, s, col, up) => T([v[0] + (v === Lp ? -34 : 34), v[1] - (up || 1)], s, col, 11);
    const ye = name => name + ('②④'.includes(name.slice(-1)) ? '예요' : '이에요');
    const tri = (k, col, fill) => PG([Lp, Rp, k.x], col, fill);
    const wedge = (v, o, x, col, lab, r) => V(v, dir(v, o), dir(v, x), r || 13, col, lab ? { lab, lr: (r || 13) + 11, size: 10 } : {});
    return board([`B = C − ${p}°`, `A = C + ${u}°`], '집이 있는 곳', [
      st('B와 A를 C를 기준으로 나타내요.', `B = C − ${p}°, A = C + ${u}°`, [L(Lp, Rp, B, 3), side(Lp, `C+${u}°`, B), side(Rp, `C−${p}°`, G)], [`${p}°`, `${u}°`], ''),
      st('삼각형의 세 각의 합은 180°예요. 더 큰 만큼은 빼고 모자란 만큼은 더하면 C가 3개예요.', `C × 3 = 180° − ${u}° + ${p}° = ${3 * c}°, C = ${c}°`, [side(Lp, `C+${u}°`, B), side(Rp, `C−${p}°`, G)], [], '삼각형의 세 각의 합은 180°'),
      st('C를 알았으니 B와 A를 구해요.', `B = ${c}° − ${p}° = ${b}°, A = ${c}° + ${u}° = ${a}°`, [side(Lp, `A=${a}°`, R, 17), side(Rp, `B=${b}°`, R, 17)], [], ''),
      st(`A = ${a}°는 둔각이에요. 도서관의 각이 둔각이 되는 곳은 ${ye(obtuse.map(k => k.name).join(', '))}.`, `둔각이 되는 곳: ${obtuse.map(k => k.name).join(', ')}`, obtuse.flatMap((k, i) => [tri(k, [G, A_][i], .05), wedge(Lp, Rp, k.x, [G, A_][i], '', 12 + 6 * i)]), ['도서관의 각을 A'], '90°보다 크고 180°보다 작은 각이 둔각'),
      st(`그중 마트의 각이 ${b}°인 곳은 ${ye(H.name)}. 남은 집의 각은 ${c}°예요.`, `${a}° + ${b}° + ${c}° = 180° → ${H.name}`, [tri(H, R, .14), wedge(Lp, Rp, H.x, R, ''), wedge(Rp, Lp, H.x, R, '', 17), V(H.x, dir(H.x, Lp), dir(H.x, Rp), 15, R), T([H.x[0] + (H.x[0] < (Lp[0] + Rp[0]) / 2 ? -25 : 27), Math.min(H.x[1] + 6, Lp[1] - 31)], `C=${c}°`, R, 11)], ['집이 있는 곳'], '')
    ], ['집이 있는 곳']);
  };

  /* ---------- t1-2 · t1-6 평각을 똑같이 나눈 그림의 예각 ---------- */
  const equalFan = ({ svg, ans, prompt }) => {
    const hub = raysOf(svg), m = textOf(prompt).match(/각 (\d+)개로/u); if (!hub || !m) return null;
    const { c, rays } = hub, n = +m[1], u = 180 / n, base = rays[0].a;
    if (rays.length !== n + 1 || rays.some((x, i) => !near(mod(x.a - base), i * u, .8))) return null;
    const K = Math.ceil(n / 2) - 1, counts = Array.from({ length: K }, (_, i) => n - i);
    if (K < 1 || K > 5 || sum(counts) !== ans) return null;
    const half = n % 2 ? `${(n - 1) / 2}칸 반` : `${n / 2}칸`, whole = Number.isInteger(u);
    const space = Math.min(3.8, (57 - 3 * K) / (K * (K + 1) / 2)), cols = [R, G, B, A_, V_];
    let r = 15;
    const arcs = counts.map((count, j) => {
      const k = j + 1, r0 = r; r += k * space + 3.2;
      return Array.from({ length: count }, (_, i) => ARC(c, +(r0 + (i % k) * space).toFixed(1), base + i * u + 1.4, base + (i + k) * u - 1.4, cols[j], 1.6));
    });
    const groups = counts.map((_, j) => [j]);
    if (groups.length > 4) groups.splice(3, 2, [3, 4]);
    const steps = [
      st(whole ? `평각 180°를 ${n}칸으로 똑같이 나눴어요. 90°보다 작은 각만 예각이에요.` : `평각 ${n}칸의 절반이 직각(90°)이에요. 직각보다 적게 벌어진 각만 예각이에요.`,
        whole ? `한 칸 = 180° ÷ ${n} = ${u}°` : `직각 = ${n}칸의 절반 = ${half}`,
        [W(c, base, base + 90, 74, B, { fill: .07, lab: '90°', la: base + 90, lr: 83, size: 11 }), W(c, base, base + u, 74, G, { fill: .25, lab: '1칸', lr: 88, size: 10 })], [`${n}개`], '평각 = 180°')
    ];
    groups.forEach(list => {
      const names = list.map(j => `${j + 1}칸`).join(', ');
      steps.push(st(`${names}짜리 각을 한 칸씩 옮겨 가며 세어요.${whole ? ` (${list.map(j => `${(j + 1) * u}°`).join(', ')})` : ''}`,
        list.map(j => `${j + 1}칸 각: ${counts[j]}개`).join(', '), list.flatMap(j => arcs[j]), ['예각'], '예각은 90°보다 작은 각'));
    });
    steps.push(st(`${K + 1}칸부터는 ${n % 2 ? '직각보다 커서' : '직각이거나 더 커서'} 예각이 아니에요. 센 것을 더해요.`, K > 1 ? `${counts.join(' + ')} = ${ans}(개)` : `예각 ${ans}개`, [], ['몇 개'], ''));
    return board([`평각을 똑같이 ${n}칸`], '예각의 수', steps, ['예각']);
  };
  ORIG['4-1-u2-t1-2'] = ORIG['4-1-u2-t1-6'] = equalFan;

  /* ---------- t1-3 · t1-7 직각 표시를 보고 둔각·예각 세기 ---------- */
  const markedCount = ({ svg, ans, prompt }) => {
    const hub = raysOf(svg); if (!hub) return null;
    const { c, rays } = hub, text = textOf(prompt), obtuse = /둔각은/u.test(text);
    if (!obtuse && !/예각은/u.test(text)) return null;
    const data = String(svg.getAttribute('data-ray-angles') || '').split(',').map(Number);
    if (data.length !== rays.length) return null;
    const deg = rays.map(x => data.find(d => gap(d, x.a) < .8));
    if (deg.some(d => d === undefined)) return null;
    const pairs = [];
    deg.forEach((x, i) => deg.forEach((y, j) => { const d = gap(x, y); if (j > i && (obtuse ? d > 90.5 && d < 179.5 : d < 89.5)) pairs.push({ i, j }); }));
    const mark = q(svg, 'path.source41-right-angle-mark')[0];
    if (pairs.length !== ans || !mark) return null;
    const [ra, rb] = mark.getAttribute('data-right-pair').split(',').map(Number);
    const ri = deg.findIndex(d => gap(d, ra) < .8), rj = deg.findIndex(d => gap(d, rb) < .8);
    if (ri < 0 || rj < 0) return null;
    const groups = deg.map((_, i) => pairs.filter(x => x.i === i)).filter(l => l.length);
    while (groups.length > 4) {
      let best = 0;
      for (let k = 1; k < groups.length - 1; k++) if (groups[k].length + groups[k + 1].length < groups[best].length + groups[best + 1].length) best = k;
      groups.splice(best, 2, groups[best].concat(groups[best + 1]));
    }
    const name = obtuse ? '둔각' : '예각', cols = [R, G, A_, V_];
    const [lo, hi] = [ri, rj].sort((x, y) => x - y);
    const steps = [
      st(`반직선에 번호를 붙여요. 직각 표시가 있는 ${NO[lo]}번과 ${NO[hi]}번 사이(90°)와 견주어 보며 세어요.`, obtuse ? '둔각: 90°보다 크고 180°보다 작은 각' : '예각: 90°보다 작은 각',
        [...tags(c, rays, B), V(c, rays[ri].a, rays[rj].a, 24, B, { fill: .2 })], ['직각 표시'], '직각은 90°')
    ];
    groups.forEach((list, g) => {
      const firsts = [...new Set(list.map(x => x.i))], col = cols[g], step = Math.min(6, 30 / Math.max(1, list.length - 1));
      steps.push(st(`${firsts.map(i => NO[i]).join(', ')}번에서 뒤 번호 쪽으로 ${name}이 되는 짝을 찾아요.`,
        `${list.map(x => `${NO[x.i]}-${NO[x.j]}`).join(', ')} → ${list.length}개`,
        [...firsts.map(i => L(c, rays[i].end, col, 2.6)), ...list.map((x, k) => { const a = rays[x.i].a, d = mod(rays[x.j].a - a); return ARC(c, +(18 + g * 5 + k * step).toFixed(1), d <= 180 ? a : a + d, d <= 180 ? a + d : a + 360, col, 1.8); })], [name], ''));
    });
    const counts = groups.map(l => l.length);
    steps.push(st(obtuse ? '직각이거나 더 작은 각, 곧은 직선(180°)은 세지 않았어요. 찾은 것을 더해요.' : '직각이거나 더 큰 각은 세지 않았어요. 찾은 것을 더해요.',
      counts.length > 1 ? `${counts.join(' + ')} = ${ans}(개)` : `${name} ${ans}개`, [], ['몇 개'], ''));
    return board(['직각 표시'], `${name}의 수`, steps, [name]);
  };
  ORIG['4-1-u2-t1-3'] = ORIG['4-1-u2-t1-7'] = markedCount;

  /* ---------- t1-5 · t1-11 한 점에서 만나는 직선의 마주 보는 각 (실력 t17 판서의 순서) ---------- */
  const vertical = ({ svg, ans, prompt }) => {
    const c = centerOf(svg), m = textOf(prompt).match(/직선 (\d+)개/u); if (!c || !m) return null;
    const n = +m[1];
    const lines = q(svg, 'line[data-line-index]').map(line => {
      let [p, r] = ends(line); if (dir(c, r) >= 179.5) [p, r] = [r, p];
      return { p, q: r, a: dir(c, r) % 360, len: dist(c, r) };
    }).sort((x, y) => x.a - y.a);
    if (lines.length !== n || n > 10 || n * (n - 1) !== ans) return null;
    const combos = n * (n - 1) / 2, x = lines[0];
    const y = lines.slice(1).sort((s, t) => Math.abs(gap(s.a, x.a) - 90) - Math.abs(gap(t.a, x.a) - 90))[0];
    const part = (s, e, col, lab) => W(c, s, e, 24, col, { fill: .22, lab, lr: 37, size: 11 });
    const two = [L(x.p, x.q, B, 2.6), L(y.p, y.q, B, 2.6), part(x.a, y.a, R, '㈎'), part(x.a + 180, y.a + 180, R, '㈎'), part(y.a, x.a + 180, G, '㈏'), part(y.a + 180, x.a + 360, G, '㈏')];
    const tag = (line, i, col) => T(P(c, line.len + 8, line.a), NO[i], col, 11);
    const down = Array.from({ length: n - 1 }, (_, i) => n - 1 - i);
    return board([`한 점에서 만나는 직선 ${n}개`], '마주 보는 같은 각의 쌍', [
      st('직선 2개가 만나면 마주 보는 각이 ㈎ 1쌍, ㈏ 1쌍 생겨요.', '직선 2개 → 2쌍', two, ['마주 보는 같은 각'], '마주 보는 각은 크기가 같아요'),
      st(`직선에 번호를 붙여요. ①번 직선은 나머지 ${n - 1}개와 하나씩 짝을 지을 수 있어요.`, `${n - 1}가지`, [L(x.p, x.q, R, 3), ...lines.map((line, i) => tag(line, i, i ? B : R))], [`${n}개`], ''),
      st('②번 직선부터는 앞에서 센 짝을 빼므로 하나씩 줄어요.', `${down.join(' + ')} = ${combos}(가지)`, [L(lines[1].p, lines[1].q, G, 3), tag(lines[1], 1, G)], [], ''),
      st('직선 2개를 고른 방법마다 마주 보는 각이 2쌍씩이에요.', `${combos} × 2 = ${ans}(쌍)`, [], ['몇 쌍'], '')
    ], ['몇 쌍']);
  };
  ORIG['4-1-u2-t1-5'] = ORIG['4-1-u2-t1-11'] = vertical;

  /* ---------- t1-9 · t1-10 직각 안 / 직선 위의 반직선으로 만든 각 (실력 t5 판서의 순서) ---------- */
  const fanCount = straight => ({ svg, ans, prompt }) => {
    const hub = raysOf(svg), mm = textOf(prompt).match(/선분을 (\d+)개/u); if (!hub || !mm) return null;
    const { c, rays } = hub, k = +mm[1], m = rays.length, whole = straight ? 180 : 90, base = rays[0].a, total = m * (m - 1) / 2;
    if (m !== k + 2 || m > 13 || !near(mod(rays[m - 1].a - base), whole, .8) || total - 1 !== ans) return null;
    const step = 50 / (m - 2);
    const from = (i, offset, col) => rays.slice(i + 1).map((x, j) => ARC(c, +(16 + offset + step * j).toFixed(1), rays[i].a + .8, rays[i].a + mod(x.a - rays[i].a) - .8, col, 1.7));
    const down = Array.from({ length: m - 1 }, (_, i) => m - 1 - i);
    const name = straight ? '180°보다 작은 각' : '예각';
    return board([straight ? `직선 위에 선분 ${k}개` : `직각 안에 선분 ${k}개`], `${name}의 수`, [
      st(`경계의 두 선까지 반직선은 모두 ${m}개예요. 번호를 붙여요.`, `${k} + 2 = ${m}(개)`, tags(c, rays, B), [`${k}개`], '반직선 2개가 각 1개를 만들어요'),
      st(`①번 반직선과 다른 반직선으로 만든 각은 ${m - 1}개예요.`, `${m - 1}개`, [L(c, rays[0].end, R, 2.8), ...from(0, 0, R)], [], ''),
      st('②번부터는 앞에서 센 각을 빼므로 하나씩 줄어요.', `${down.join(' + ')} = ${total}(개)`, [L(c, rays[1].end, G, 2.8), ...from(1, step / 2, G)], [], ''),
      st(straight ? `이 가운데 ①번과 ${NO[m - 1]}번이 만든 각은 평각(180°)이라 빼요.` : `이 가운데 ①번과 ${NO[m - 1]}번이 만든 각은 직각이라 예각이 아니에요.`, straight ? '평각 1개' : '직각 1개',
        [L(c, rays[0].end, A_, 3), L(c, rays[m - 1].end, A_, 3), ARC(c, 72, base, base + whole, A_, 2.4), straight ? T(P(c, 15, base + 270), '180°', A_, 11) : T(P(c, 52, base + 112), '직각', A_, 11)], [name], ''),
      st(`전체에서 ${straight ? '평각' : '직각'} 1개를 빼요.`, `${total} − 1 = ${ans}(개)`, [], ['몇 개'], '')
    ], [name]);
  };
  ORIG['4-1-u2-t1-9'] = fanCount(false);
  ORIG['4-1-u2-t1-10'] = fanCount(true);

  /* ---------- t2 두 직각삼각형 모형으로 만드는 각 ---------- */
  ORIG['4-1-u2-t2'] = ({ svg, question }) => {
    const tri = q(svg, 'g[data-triangle]').map(g => {
      /* 그림에는 위 꼭짓점의 각만 적혀 있다. 나머지 각은 90°에서 뺀다 */
      const [top, corner, right] = ptsOf(g.querySelector('polygon')), a = parseInt(g.querySelector('text').textContent, 10);
      return { top, corner, right, a, b: 90 - a };
    });
    if (tri.length !== 2 || tri.some(t => !(t.a > 0 && t.b > 0) || !near(gap(dir(t.top, t.corner), dir(t.top, t.right)), t.a, 1))) return null;
    const uniq = list => [...new Set(list.filter(v => v > 0 && v <= 180))].sort((x, y) => x - y);
    const one = tri.map(t => [t.a, t.b, 90]), singles = uniq(one[0].concat(one[1]));
    const sums = uniq(one[0].flatMap(x => one[1].map(y => x + y))), diffs = uniq(one[0].flatMap(x => one[1].map(y => Math.abs(x - y))));
    const seen = new Set(singles.concat(sums, diffs)), from = {};
    one[0].forEach(x => one[1].forEach(y => [x, y, x + y, Math.abs(x - y)].forEach(v => { const s = 180 - v; if (s > 0 && s <= 180 && !seen.has(s) && from[s] === undefined) from[s] = v; })));
    const extra = Object.keys(from).map(Number).sort((x, y) => x - y), all = uniq([...seen].concat(extra));
    if (nums(plainAnswer(question)).join() !== all.join()) return null;
    const list = v => v.map(x => `${x}°`).join(', ');
    /* 모형 안의 숫자를 덮지 않게 꼭짓점 가까이에만 칠한다. 직각은 직각 표시 칸을 칠한다 */
    const at = (t, k, col) => {
      if (k === 0) return V(t.top, dir(t.top, t.corner), dir(t.top, t.right), 12, col, { fill: .45 });
      if (k === 1) return V(t.right, dir(t.right, t.corner), dir(t.right, t.top), 9, col, { fill: .45 });
      const o = t.corner, u = P(o, 11, dir(o, t.top)), w = P(o, 11, dir(o, t.right));
      return PG([o, u, [u[0] + w[0] - o[0], u[1] + w[1] - o[1]], w], col, .4);
    };
    const [x, y] = tri, mid = (x.right[0] + y.top[0]) / 2, big = Math.max(x.a, y.a), small = Math.min(x.a, y.a);
    const steps = [
      st('두 모형의 세 각을 모두 적어요.', `${list([x.a, x.b, 90])} / ${list([y.a, y.b, 90])}`, tri.flatMap(t => [at(t, 0, B), at(t, 1, B), at(t, 2, B), T([t.corner[0] - 2, t.corner[1] + 13], '90°', B, 11), T([t.right[0] + 12, t.right[1] + 13], `${t.b}°`, B, 11)]), ['직각삼각형'], '직각삼각형의 나머지 두 각의 합은 90°'),
      st('각 하나만 써도 만들 수 있어요.', `한 각: ${list(singles)}`, [at(x, 0, G), at(y, 0, G)], [], ''),
      st('두 모형의 각을 하나씩 변끼리 맞대면 더한 각이 생겨요. 180°까지만 써요.', `합: ${list(sums)}`, [at(x, 1, R), at(y, 1, R), T([mid, 54], `${x.b}°+${y.b}°`, R, 11)], ['180°'], ''),
      st('한 꼭짓점에서 포개면 큰 각에서 작은 각을 뺀 만큼이 남아요.', `차: ${list(diffs)}`, [at(x, 0, A_), at(y, 0, A_), T([mid, 74], `${big}°−${small}°`, A_, 11)], ['포개'], ''),
      st('변을 곧게 늘이면 그 옆에는 180°에서 뺀 각이 생겨요. 새로 나오는 각을 적어요.', extra.length ? extra.map(v => `180° − ${from[v]}° = ${v}°`).join(', ') : '새로 나오는 각은 없어요',
        [DL(y.right, [y.right[0] + 26, y.right[1]], V_, 1.6), V(y.right, 0, dir(y.right, y.top), 12, V_, { fill: .25 })], [], '직선(평각)은 180°'),
      st('겹치는 것은 한 번만 쓰고 작은 것부터 모아요.', list(all), [], ['서로 다른 각도'], '')
    ];
    return board([`${x.a}°, ${x.b}°, 90°`, `${y.a}°, ${y.b}°, 90°`], '만들 수 있는 각도', steps, ['서로 다른 각도']);
  };

  /* ---------- t2-2 정삼각형 색종이 3장 겹치기 (원본 20쪽 예제 2-1) ---------- */
  ORIG['4-1-u2-t2-2'] = ({ svg, ans, prompt }) => {
    const d = +(textOf(prompt).match(/(\d+)°씩 겹치게/u) || [])[1], tris = q(svg, 'polygon[data-triangle-index]').map(ptsOf);
    if (!d || tris.length !== 3 || 180 - 2 * d !== ans) return null;
    const c = tris[0][0];
    if (tris.some(t => !near(gap(dir(c, t[1]), dir(c, t[2])), 60, .8)) || !near(gap(dir(c, tris[0][1]), dir(c, tris[2][2])), ans, .8)) return null;
    /* 60° 글자는 겹친 각의 글자를 피해 바깥 변 가까이에 쓴다(가운데 장은 한가운데) */
    const sheet = (i, r, col, outer) => {
      const from = dir(c, tris[i][outer || 1]), turn = mod(dir(c, tris[i][outer === 2 ? 1 : 2]) - from);
      return V(c, dir(c, tris[i][1]), dir(c, tris[i][2]), r, col, { fill: .1, lab: '60°', lr: r + 11, la: from + (turn > 180 ? turn - 360 : turn) * (outer ? .2 : .5), size: 11 });
    };
    const twice = i => V(c, dir(c, tris[i + 1][1]), dir(c, tris[i][2]), 40, R, { fill: .4 });
    return board(['정삼각형 3장', `${d}°씩 겹침`], '각 ㄱㄴㄷ의 각도', [
      st('색종이 한 장의 각은 60°이고, 3장을 따로 더하면 180°예요.', '60° × 3 = 180°', [sheet(0, 58, B, 1), sheet(1, 72, G), sheet(2, 58, A_, 2)], ['60°', '3장'], '정삼각형의 한 각은 60°'),
      st('겹친 곳은 두 번 세었어요. 겹친 곳은 2군데예요.', `${d}° × 2 = ${2 * d}°`, [twice(0), twice(1)], [`${d}°씩 겹치게`], ''),
      st('두 번 센 만큼을 빼면 각 ㄱㄴㄷ이에요.', `각 ㄱㄴㄷ = 180° − ${2 * d}° = ${ans}°`, [L(c, tris[0][1], R, 2.8), L(c, tris[2][2], R, 2.8), V(c, dir(c, tris[0][1]), dir(c, tris[2][2]), 92, R, { fill: .04, lab: `${ans}°`, lr: 115, size: 12 })], ['각 ㄱㄴㄷ'], '')
    ], ['각 ㄱㄴㄷ']);
  };

  /* ---------- 각 그림(angle-web) 읽기 ---------- */
  const webOf = svg => {
    const c = centerOf(svg); if (!c) return null;
    const arcs = q(svg, 'g.source41-angle-arc').map(g => {
      const t = g.querySelector('text'), s = t.textContent.trim(), d = g.querySelector('path').getAttribute('d');
      return { s, v: /^\d+°$/.test(s) ? parseInt(s, 10) : null, from: n_(g, 'data-arc-from'), span: n_(g, 'data-arc-span'), r: +(d.match(/A\s*([\d.]+)/) || [])[1], d: dist([n_(t, 'x'), n_(t, 'y')], c) };
    });
    arcs.forEach(a => {
      const close = q(svg, 'text').map(t => [n_(t, 'x'), n_(t, 'y')]).filter(p => Math.abs(dist(p, c) - a.r) < 14 && mod(dir(c, p) - a.from + 8) <= a.span + 16);
      const inside = close.some(p => dist(p, c) < a.r), outside = close.some(p => dist(p, c) >= a.r);
      a.off = inside === outside ? 0 : inside ? 1.8 : -1.8;
    });
    return {
      c, arcs,
      by: s => arcs.find(a => a.s === s),
      num: () => arcs.filter(a => a.v != null),
      at: from => arcs.find(a => gap(a.from, from) < .8 && a.v != null)
    };
  };
  /* 한 각(from에서 span만큼)을 칠하고 필요하면 값을 쓴다 */
  const S_ = (c, from, span, r, col, lab, lr, la, size) => W(c, from, from + span, r, col, lab ? { lab, lr: lr || r + 14, la: la == null ? from + span / 2 : la, size: size || 12 } : {});
  /* 원래 호 위에 덧칠하고, 값은 이름표 바깥에 쓴다 */
  const on = (c, a, col, lab, lr, la) => S_(c, a.from, a.span, a.r + a.off, col, lab, lr || (lab ? a.d + 19 : 0), la);

  /* ---------- t2-3 ㉠ ㉡ ㉢ ---------- */
  ORIG['4-1-u2-t2-3'] = ({ svg, question }) => {
    const w = webOf(svg); if (!w) return null;
    const left = w.num().find(a => near(a.from + a.span, 180)), rt = w.num().find(a => near(a.from + a.span, 90));
    const k1 = w.by('㉠'), k2 = w.by('㉡'), k3 = w.by('㉢'); if (!left || !rt || !k1 || !k2 || !k3) return null;
    const l = left.v, r = rt.v, v = 90 - l, x = v + r, y = 180 - l, z = 360 - (l + x);
    if (nums(plainAnswer(question)).join() !== [x, y, z].join() || !near(k1.span, x) || !near(k2.span, y) || !near(k3.span, z)) return null;
    const c = w.c;
    return board([`${l}°`, `${r}°`, '수직'], '㉠, ㉡, ㉢의 크기', [
      st('가로선과 세로선이 수직이에요. 왼쪽 빗선과 세로선 사이를 먼저 구해요.', `90° − ${l}° = ${v}°`, [on(c, left, B), S_(c, 90, 90 - l, 26, G, `${v}°`, 43, 90 + (90 - l) * .6, 11)], ['수직', `${l}°`], '직각은 90°'),
      st(`㉠은 방금 구한 ${v}°와 ${r}°를 더한 각이에요.`, `㉠ = ${v}° + ${r}° = ${x}°`, [on(c, rt, B), on(c, k1, R, `${x}°`, k1.d + 15, k1.from + k1.span * .66)], ['㉠'], ''),
      st(`㉡은 직선 180°에서 ${l}°를 뺀 각이에요.`, `㉡ = 180° − ${l}° = ${y}°`, [on(c, k2, G, `${y}°`, k2.d + 20, k2.from + k2.span * .3)], ['㉡'], '직선(평각)은 180°'),
      st(`㉢은 한 바퀴 360°에서 ${l}°와 ㉠을 합한 각을 빼요.`, `㉢ = 360° − (${l}° + ${x}°) = ${z}°`, [on(c, k3, A_, `${z}°`, k3.d - 24)], ['㉢', '아래쪽'], '한 바퀴는 360°')
    ], ['㉠', '㉡', '㉢']);
  };

  /* ---------- t2-4 직각 안의 배수 관계 (원본 예제 2-3: 점 가~바) ---------- */
  ORIG['4-1-u2-t2-4'] = ({ svg, ans, prompt }) => {
    const c = q(svg, 'circle[data-vertex]').map(e => [n_(e, 'cx'), n_(e, 'cy')])[0];
    const text = textOf(prompt), m1 = +(text.match(/라나마의 크기의 (\d+)배/u) || [])[1], m2 = +(text.match(/마나바의 크기의 (\d+)배/u) || [])[1];
    const dot = name => q(svg, `circle[data-point="${name}"]`).map(e => [n_(e, 'cx'), n_(e, 'cy')])[0];
    const ma = dot('마'), ba = dot('바'), ra = dot('라'); if (!c || !m1 || !m2 || !ma || !ba || !ra) return null;
    /* 라 쪽(수직)을 기준으로 마·바 방향을 읽는다. 그림이 뒤집혀도 같은 방식 */
    const up = dir(c, ra), turn = p => { const d = mod(dir(c, p) - up); return d > 180 ? d - 360 : d; };
    const a = 90 / (m1 - 1), x = 90 - a, b = x / m2;
    if (a + b !== ans || !near(Math.abs(turn(ma)), a) || !near(Math.abs(turn(ba)), a + b)) return null;
    const side = Math.sign(turn(ma)), at = k => up + side * k;
    const fan = (from, to, r, col, o) => (side > 0 ? W(c, at(from), at(to), r, col, o) : W(c, at(to), at(from), r, col, o));
    const mid = (from, to, r, s, col, size) => T(P(c, r, at((from + to) / 2)), s, col, size || 12);
    return board([`${m1}배`, `${m2}배`, '직각'], '각 라나바의 크기', [
      st('각 가나마는 직각에 각 라나마를 더한 각이에요.', '각 가나마 = 90° + 각 라나마', [fan(-90, 0, 34, B), fan(0, a, 34, G), mid(-90, 0, 52, '90°', B)], [`${m1}배`], '직각은 90°'),
      st(`이 각이 각 라나마의 ${m1}배이니, 90°는 각 라나마의 ${m1 - 1}배예요.`, `각 라나마 = 90° ÷ ${m1 - 1} = ${a}°`, [fan(0, a, 56, G, { fill: .25 }), T(P(c, 70, at(-24)), `${a}°`, G, 12), L(P(c, 68, at(-17)), P(c, 56, at(a / 2)), G, 1)], [`${m1}배`], ''),
      st('각 마나다는 직각에서 각 라나마를 빼요.', `각 마나다 = 90° − ${a}° = ${x}°`, [fan(a, 90, 28, B), mid(a, 90, 44, `${x}°`, B)], ['마나다'], ''),
      st(`각 마나다가 각 마나바의 ${m2}배예요.`, `각 마나바 = ${x}° ÷ ${m2} = ${b}°`, [fan(a, a + b, 66, A_, { fill: .25 }), T(P(c, 68, at(a + b + 11)), `${b}°`, A_, 12)], [`${m2}배`], ''),
      st('각 라나바는 두 각을 더한 각이에요.', `${a}° + ${b}° = ${ans}°`, [L(c, P(c, 96, up), R, 2.6), L(c, ba, R, 2.6), fan(0, a + b, 44, R, { fill: .16 }), T(P(c, 96, at(-26)), `${ans}°`, R, 13)], ['라나바'], '')
    ], ['라나바']);
  };

  /* ---------- t2-5 두 직선과 두 반직선: ㉠ ㉡의 차 ---------- */
  ORIG['4-1-u2-t2-5'] = ({ svg, ans }) => {
    const w = webOf(svg); if (!w) return null;
    const k1 = w.by('㉠'), k2 = w.by('㉡'), f = w.at(0), s = w.at(180); if (!k1 || !k2 || !f || !s) return null;
    const t = w.num().find(a => a !== f && a !== s); if (!t) return null;
    const line = s.v + t.v, y = 180 - line, x = 180 - f.v - y, c = w.c;
    if (Math.abs(x - y) !== ans || !near(k1.span, x) || !near(k2.span, y) || !near(k1.from, f.v)) return null;
    const hi = Math.max(x, y), lo = Math.min(x, y);
    return board([`${f.v}°`, `${s.v}°`, `${t.v}°`], '㉠과 ㉡의 차', [
      st('가로선 아래쪽은 180°예요. 두 각을 빼면 ㉡이에요.', `㉡ = 180° − ${s.v}° − ${t.v}° = ${y}°`, [L(P(c, 82, 180), P(c, 82, 0), B, 2.6), on(c, s, B), on(c, t, G), on(c, k2, R, `${y}°`)], [], '직선(평각)은 180°'),
      st('두 직선이 만나서 생긴 마주 보는 각은 ㉡과 크기가 같아요.', `마주 보는 각 = ${y}°`, [on(c, k2, R), S_(c, line, y, 36, R, `${y}°`, 52)], [], '마주 보는 각은 크기가 같아요'),
      st(`가로선 위쪽에서 ${f.v}°와 ${y}°를 빼면 ㉠이에요.`, `㉠ = 180° − ${f.v}° − ${y}° = ${x}°`, [on(c, f, B), S_(c, line, y, 36, R), on(c, k1, G, `${x}°`)], [], '직선(평각)은 180°'),
      st('큰 각에서 작은 각을 빼요.', `${hi}° − ${lo}° = ${ans}°`, [], ['크기의 차'], '')
    ], ['㉠', '㉡']);
  };

  /* ---------- t2-6 세로 직선과 빗 직선: ㉠ ---------- */
  ORIG['4-1-u2-t2-6'] = ({ svg, ans }) => {
    const w = webOf(svg); if (!w) return null;
    const k = w.by('㉠'), f = w.at(90); if (!k || !f) return null;
    const s = w.at(90 + f.v), t = w.num().find(a => a !== f && a !== s); if (!s || !t) return null;
    const o = 180 - f.v - s.v, x = 180 - o - t.v, c = w.c, diag = f.v + s.v - 90;
    if (x !== ans || !near(k.span, x) || !near(t.from + t.span, diag)) return null;
    return board([`${f.v}°`, `${s.v}°`, `${t.v}°`], '㉠의 크기', [
      st('세로선 왼쪽은 180°예요. 두 각을 빼면 빗선과 세로선 사이의 각이 남아요.', `180° − ${f.v}° − ${s.v}° = ${o}°`, [L(P(c, 82, 90), P(c, 82, 270), B, 2.6), on(c, f, B), on(c, s, G), S_(c, 270 - o, o, 36, R, `${o}°`, 52)], [], '직선(평각)은 180°'),
      st('두 직선이 만나서 생긴 마주 보는 각도 크기가 같아요.', `마주 보는 각 = ${o}°`, [S_(c, 270 - o, o, 36, R), S_(c, diag, o, 36, R, `${o}°`, 56)], [], '마주 보는 각은 크기가 같아요'),
      st(`세로선 오른쪽 180°에서 ${o}°와 ${t.v}°를 빼요.`, `㉠ = 180° − ${o}° − ${t.v}° = ${x}°`, [S_(c, diag, o, 36, R), on(c, t, B), on(c, k, G, `${x}°`)], ['㉠'], '직선(평각)은 180°')
    ], ['㉠']);
  };

  /* ---------- t2-7 두 각을 똑같이 나눈 것의 합 ---------- */
  ORIG['4-1-u2-t2-7'] = ({ svg, ans, prompt }) => {
    const w = webOf(svg); if (!w) return null;
    const d = +(textOf(prompt).match(/1\/(\d+)/u) || [])[1];
    const k1 = w.by('㉠'), k2 = w.by('㉡'), ga = w.by('각 가'), na = w.by('각 나'); if (!d || !k1 || !k2 || !ga || !na) return null;
    if (180 / d !== ans || !near(ga.span + na.span, 180) || !near(k1.span, ga.span / d) || !near(k2.span, na.span / d)) return null;
    const c = w.c;
    const cuts = (a, col) => Array.from({ length: d - 1 }, (_, i) => DL(c, P(c, a.r, a.from + a.span * (i + 1) / d), col, 1.2));
    return board([`각 가의 1/${d}`, `각 나의 1/${d}`], '㉠과 ㉡의 합', [
      st('각 가와 각 나는 한 직선 위에 맞붙어 있으니 합이 180°예요.', '각 가 + 각 나 = 180°', [S_(c, ga.from, ga.span, ga.r, B), S_(c, na.from, na.span, na.r, G), L(P(c, 82, 0), P(c, 82, 180), R, 2.6)], ['한 직선'], '직선(평각)은 180°'),
      st(`두 각을 각각 똑같이 ${d}칸으로 나눈 것 중 한 칸이 ㉠과 ㉡이에요.`, `㉠ = 각 가 ÷ ${d}, ㉡ = 각 나 ÷ ${d}`, [...cuts(ga, B), ...cuts(na, G), on(c, k1, R), on(c, k2, R)], ['㉠', '㉡'], ''),
      st(`한 칸씩 더한 값은 180°를 ${d}${[0, 3, 6].includes(d % 10) ? '으로' : '로'} 나눈 것과 같아요.`, `㉠ + ㉡ = 180° ÷ ${d} = ${ans}°`, [on(c, k1, R), on(c, k2, R)], ['크기의 합'], '')
    ], ['㉠', '㉡']);
  };

  /* ---------- t2-8 세 직선: 각 가 ---------- */
  ORIG['4-1-u2-t2-8'] = ({ svg, ans }) => {
    const w = webOf(svg); if (!w) return null;
    const ga = w.by('가'), up = w.at(0), lf = w.num().find(a => a !== up && near(a.from + a.span, 180)); if (!ga || !up || !lf) return null;
    const split = w.num().find(a => a !== up && a !== lf); if (!split) return null;
    const low = 180 - lf.v, between = up.v - low, x = between - split.v, c = w.c;
    if (x !== ans || !near(ga.span, x) || !near(lf.from, low) || !near(split.from, low + 180)) return null;
    return board([`${lf.v}°`, `${up.v}°`, `${split.v}°`], '각 가의 크기', [
      st(`직선 180°에서 ${lf.v}°를 빼면 가로선과 빗선 사이의 작은 각이에요.`, `180° − ${lf.v}° = ${low}°`, [on(c, lf, B), S_(c, 0, low, 28, G, `${low}°`, 43)], [], '직선(평각)은 180°'),
      st(`${up.v}°에서 그 각을 빼면 두 빗선 사이의 각이에요.`, `${up.v}° − ${low}° = ${between}°`, [on(c, up, B), S_(c, low, between, 36, R, `${between}°`, 50)], [], ''),
      st('마주 보는 쪽에 있는 두 빗선 사이의 각도 크기가 같아요.', `마주 보는 각 = ${between}°`, [S_(c, low, between, 36, R), S_(c, low + 180, between, 30, R, `${between}°`, 78, low + 180 + between * .25)], [], '마주 보는 각은 크기가 같아요'),
      st(`그 각에서 ${split.v}°를 빼면 각 가예요.`, `각 가 = ${between}° − ${split.v}° = ${x}°`, [on(c, split, B), on(c, ga, G, `${x}°`, ga.d + 18)], ['각 가'], '')
    ], ['각 가']);
  };

  /* ---------- t2-9 한 점 둘레 ---------- */
  ORIG['4-1-u2-t2-9'] = ({ svg, ans }) => {
    const w = webOf(svg); if (!w) return null;
    const k1 = w.by('㉠'), k2 = w.by('㉡'), [a, b] = w.num(); if (!k1 || !k2 || !a || !b) return null;
    if (360 - a.v - b.v !== ans || !near(k1.span + k2.span, ans)) return null;
    const c = w.c;
    /* 합을 나타내는 호는 그림의 글자(㉠·㉡)를 지나지 않는 반지름으로 */
    const letters = q(svg, 'text').map(t => [n_(t, 'x'), n_(t, 'y')]).filter(p => mod(dir(c, p) - k1.from) <= ans);
    const rs = [52, 62, 72, 80, 42].find(r => letters.every(p => Math.abs(dist(c, p) - r) > 10)) || 52;
    return board([`${a.v}°`, `${b.v}°`], '㉠과 ㉡의 합', [
      st('네 각을 모두 모으면 한 바퀴, 360°예요.', `${a.v}° + ${b.v}° + ㉠ + ㉡ = 360°`, [on(c, a, B), on(c, b, G), on(c, k1, R), on(c, k2, R)], ['한 점 둘레'], '한 바퀴는 360°'),
      st('크기를 아는 두 각을 먼저 더해요.', `${a.v}° + ${b.v}° = ${a.v + b.v}°`, [on(c, a, B), on(c, b, G)], [`${a.v}°`, `${b.v}°`], ''),
      st('360°에서 빼면 ㉠과 ㉡의 합이에요.', `㉠ + ㉡ = 360° − ${a.v + b.v}° = ${ans}°`, [S_(c, k1.from, ans, rs, R, `${ans}°`, rs + 20, k1.from + ans * .75)], ['크기의 합'], '')
    ], ['㉠', '㉡']);
  };

  /* ---------- t2-10 두 직선과 반직선: 차 ---------- */
  ORIG['4-1-u2-t2-10'] = ({ svg, ans }) => {
    const w = webOf(svg); if (!w) return null;
    const k1 = w.by('㉠'), k2 = w.by('㉡'); if (!k1 || !k2) return null;
    const small = w.num().find(a => near(a.from + a.span, 360)), big = w.num().find(a => a !== small); if (!small || !big) return null;
    const y = 180 - small.v, x = big.v - small.v, c = w.c;
    if (Math.abs(y - x) !== ans || !near(k1.span, x) || !near(k2.span, y)) return null;
    return board([`${big.v}°`, `${small.v}°`], '㉠과 ㉡의 차', [
      st(`㉡과 ${small.v}°를 합하면 직선 180°예요.`, `㉡ = 180° − ${small.v}° = ${y}°`, [L(P(c, 82, 180), P(c, 82, 0), B, 2.6), on(c, small, B), on(c, k2, R, `${y}°`)], ['㉡'], '직선(평각)은 180°'),
      st(`${small.v}°와 마주 보는 각도 ${small.v}°예요.`, `마주 보는 각 = ${small.v}°`, [on(c, small, B), S_(c, 180 - small.v, small.v, 36, B, `${small.v}°`, 52, 180 - small.v * .45)], [`${small.v}°`], '마주 보는 각은 크기가 같아요'),
      st(`${big.v}° 안에서 방금 찾은 각을 빼면 ㉠이에요.`, `㉠ = ${big.v}° − ${small.v}° = ${x}°`, [on(c, big, B), S_(c, 180 - small.v, small.v, 36, B), on(c, k1, G, `${x}°`)], [`${big.v}°`], ''),
      st('큰 각에서 작은 각을 빼요.', `${Math.max(x, y)}° − ${Math.min(x, y)}° = ${ans}°`, [], ['크기의 차'], '')
    ], ['㉠', '㉡']);
  };

  /* ---------- t2-11 겹치는 각을 빼서 차 구하기 ---------- */
  ORIG['4-1-u2-t2-11'] = ({ svg, ans }) => {
    const w = webOf(svg); if (!w) return null;
    const k1 = w.by('㉠'), k2 = w.by('㉡'), [big] = w.num(); if (!k1 || !k2 || !big) return null;
    const share = big.v - k1.span, c = w.c, line = k1.from;
    if (180 - big.v !== ans || gap(big.from + share, line) > 1 || !near(k2.span + share, 180)) return null;
    const common = lab => S_(c, big.from, share, 37, A_, lab, 47, big.from + share * .5, 14);
    return board([`${big.v}°`], '㉠과 ㉡의 차', [
      st(`${big.v}°는 ㉠과 두 직선 사이의 각(★)을 합한 거예요.`, `㉠ + ★ = ${big.v}°`, [on(c, k1, R), common('★')], [`${big.v}°`], ''),
      st('한 직선 위의 180°는 ㉡과 똑같은 ★을 합한 거예요.', '㉡ + ★ = 180°', [L(P(c, 48, line), P(c, 48, line + 180), B, 2.8), on(c, k2, G), common()], ['각각 직선'], '직선(평각)은 180°'),
      st('두 식에 ★이 똑같이 들어 있으니 빼면 사라져요.', `㉡ − ㉠ = 180° − ${big.v}° = ${ans}°`, [on(c, k1, R), on(c, k2, G)], ['크기의 차'], '')
    ], ['㉠', '㉡']);
  };

  /* ---------- t3 선분으로 이어진 네 도형 (원본 22쪽 개념탐구 3) ---------- */
  ORIG['4-1-u2-t3'] = ({ svg, ans }) => {
    const groups = q(svg, 'g[data-polygon-index]').map(g => ({ pts: g.getAttribute('data-points').trim().split(/\s+/).map(s => s.split(',').map(Number)), n: n_(g, 'data-side-count') }));
    if (groups.length !== 4 || groups.some(g => g.pts.length !== g.n)) return null;
    const sums = groups.map(g => (g.n - 2) * 180), total = sum(sums);
    if (total - 360 !== ans) return null;
    const cols = [B, G, A_, V_], quad = groups.map(g => g.pts[0]);
    const steps = groups.map((g, i) => st(g.n === 3 ? '삼각형의 세 각의 합이에요. 만나는 점의 각도 함께 세요.' : `만나는 점까지 꼭짓점으로 보면 ${g.n}각형이고, 삼각형 ${g.n - 2}개로 나뉘어요.`, `180° × ${g.n - 2} = ${sums[i]}°`,
      [PG(g.pts, cols[i], .16), ...g.pts.slice(2, -1).map(p => DL(g.pts[0], p, cols[i], 1.4))], ['표시한 각'], '삼각형의 세 각의 합은 180°'));
    steps.push(
      st('만나는 점의 네 각은 표시하지 않았어요. 가운데 사각형의 네 각과 각각 마주 보고 있어요.', '표시하지 않은 네 각의 합 = 360°',
        [PG(quad, R, .08), ...groups.flatMap((g, i) => [V(g.pts[0], dir(g.pts[0], g.pts[1]), dir(g.pts[0], g.pts[g.n - 1]), 14, R, { fill: .35 }), V(g.pts[0], dir(g.pts[0], quad[(i + 1) % 4]), dir(g.pts[0], quad[(i + 3) % 4]), 14, R, { fill: .35 })])], [], '마주 보는 각은 크기가 같아요'),
      st('네 도형의 각의 합을 모두 더한 뒤 360°를 빼요.', `${sums.map(v => `${v}°`).join(' + ')} = ${total}° / ${total}° − 360° = ${ans}°`, [], ['합'], '')
    );
    return board(groups.map(g => `${g.n}각형`), '표시한 각들의 합', steps, ['합']);
  };

  /* ---------- t3-5 안쪽 선으로 닫은 도형의 표시각 (원본 22쪽 예제 3-4) ---------- */
  ORIG['4-1-u2-t3-5'] = ({ svg, ans }) => {
    const poly = q(svg, 'polygon')[0]; if (!poly) return null;
    const pts = ptsOf(poly), n = pts.length - 4;
    if (n < 6 || (n - 2) * 180 !== ans) return null;
    const out = pts.slice(0, n), left = out[0], low = out[n - 1], [a1, r1, l2, a2] = pts.slice(n);
    const p = FM.isect(low, a1, r1, l2), x = FM.isect(a2, left, r1, l2); if (!p || !x) return null;
    const w = (v, a, b, col, r) => V(v, dir(v, a), dir(v, b), r || 15, col, { fill: .35 });
    const four = [w(a1, low, r1, G), w(r1, a1, l2, G), w(l2, r1, a2, G), w(a2, l2, left, G)];
    return board([`바깥 꼭짓점 ${n}개`], '표시한 각의 합', [
      st(`끊어진 두 꼭짓점을 선분으로 이으면 ${n}각형이 돼요. 이 ${n}각형의 안쪽 각의 합부터 구해요.`, `180° × ${n - 2} = ${ans}°`, [L(left, low, R, 2.6), PG(out, B, .07), ...out.slice(2, -1).map(v => DL(left, v, B, 1.2))], ['표시한 각'], '삼각형의 세 각의 합은 180°'),
      st('안쪽 두 삼각형에서 표시한 네 각의 합을 만나는 두 점의 각으로 나타내요.', '표시한 네 각의 합 = 360° − (두 삼각형의 만나는 점의 각의 합)', [PG([a1, p, r1], G, .14), PG([l2, x, a2], G, .14), ...four, w(p, a1, r1, R, 12), w(x, l2, a2, R, 12)], [], '삼각형의 세 각의 합은 180°'),
      st('이은 선분과 만든 사각형에는 같은 크기의 마주 보는 각이 있어요.', '새로 생긴 두 각의 합 = 360° − (두 삼각형의 만나는 점의 각의 합)', [PG([left, low, p, x], A_, .16), w(p, low, x, R, 12), w(x, left, p, R, 12), w(left, low, x, A_, 18), w(low, left, p, A_, 18)], [], '마주 보는 각은 크기가 같아요'),
      st(`네 각 대신 새로 생긴 두 각을 넣어도 합이 같아요. 그러면 ${n}각형의 안쪽 각만 남아요.`, `표시한 각의 합 = ${ans}°`, [PG(out, R, .1), L(left, low, R, 2.4)], ['모두 더하면'], '')
    ], ['모두 더하면']);
  };

  /* ---------- t3-2 각을 반으로 나눈 선과 ㉠ ---------- */
  const bisectors = ({ svg, ans, prompt }) => {
    const poly = q(svg, 'polygon')[0], O = centerOf(svg), m = textOf(prompt).match(/A의 각이 (\d+)°/u); if (!poly || !O || !m) return null;
    const [A, Bp, C] = ptsOf(poly), a = +m[1], s = 180 - a, h = s / 2;
    if (180 - h !== ans || !near(gap(dir(A, Bp), dir(A, C)), a, 1) || !near(gap(dir(O, Bp), dir(O, C)), ans, 1)) return null;
    const whole = (v, p, r, col) => V(v, dir(v, p), dir(v, r), 34, col, { fill: .14 });
    const halves = [V(Bp, dir(Bp, C), dir(Bp, O), 52, A_, { fill: .35 }), V(C, dir(C, Bp), dir(C, O), 52, A_, { fill: .35 })];
    /* 삼각형 OBC 가 낮으면 값은 O 옆(삼각형 밖)에 쓴다 */
    const low = Math.abs((C[0] - Bp[0]) * (O[1] - Bp[1]) - (C[1] - Bp[1]) * (O[0] - Bp[0])) / dist(Bp, C) < 70;
    const value = low ? [V(O, dir(O, Bp), dir(O, C), 13, R), T([O[0] + 36, O[1]], `${ans}°`, R, 14)] : [V(O, dir(O, Bp), dir(O, C), 13, R, { lab: `${ans}°`, lr: 42, size: 14 })];
    return board([`A = ${a}°`, '각을 반으로 나눈 선'], '㉠의 크기', [
      st('삼각형 ABC의 세 각의 합이 180°이니, B의 각과 C의 각의 합을 알 수 있어요.', `B + C = 180° − ${a}° = ${s}°`, [whole(Bp, A, C, B), whole(C, A, Bp, B)], [`${a}°`], '삼각형의 세 각의 합은 180°'),
      st(`각을 반으로 나눴으니, 칠한 두 각의 합은 ${s}°의 절반이에요.`, `${s}° ÷ 2 = ${h}°`, halves, ['반으로 나눈'], ''),
      st('가운데 삼각형 OBC의 세 각의 합에서 두 각의 합을 빼면 ㉠이에요.', `㉠ = 180° − ${h}° = ${ans}°`, [PG([O, Bp, C], R, .08), ...halves, ...value], ['㉠'], '삼각형의 세 각의 합은 180°')
    ], ['㉠']);
  };
  ORIG['4-1-u2-t3-2'] = bisectors;

  /* ---------- t3-6 세 각을 반으로 나눈 선과 각 ㄱㅇㄷ (원본 23쪽 Mission 1) ---------- */
  ORIG['4-1-u2-t3-6'] = ({ svg, ans, prompt }) => {
    const poly = q(svg, 'polygon')[0], O = centerOf(svg), text = textOf(prompt);
    const a = +(text.match(/각 ㄱ의 크기는 (\d+)°/u) || [])[1], d = +(text.match(/(\d+)° 작을/u) || [])[1];
    if (!poly || !O || !a || !d || !/각 ㄱㅇㄷ/u.test(text)) return null;
    const [A, Bp, C] = ptsOf(poly), s = 180 - a, b = (s - d) / 2, c = b + d, x = a / 2, y = c / 2;
    if (180 - x - y !== ans || !near(gap(dir(A, Bp), dir(A, C)), a, 1) || !near(gap(dir(C, A), dir(C, Bp)), c, 1) || !near(gap(dir(O, A), dir(O, C)), ans, 1)) return null;
    /* v 에서 p·r 방향 사이를 part 만큼 간 방향 */
    const turn = (v, p, r, part) => { const from = dir(v, p), d1 = mod(dir(v, r) - from); return from + (d1 <= 180 ? d1 : d1 - 360) * part; };
    const wedge = (v, p, r, rad, col, lab, lr, part, size) => V(v, dir(v, p), dir(v, r), rad, col, lab ? { fill: .18, lab, lr, la: turn(v, p, r, part == null ? .5 : part), size: size || 12 } : { fill: .18 });
    /* 각 ㄴ·ㄷ의 값은 밑변 바깥쪽(ㄱ의 반대편), 그 꼭짓점 가까이에 쓴다 */
    const len = dist(Bp, C), ux = (C[0] - Bp[0]) / len, uy = (C[1] - Bp[1]) / len;
    const side = Math.sign(ux * (A[1] - Bp[1]) - uy * (A[0] - Bp[0]));
    const under = (v, to, s2, col) => T([v[0] + ux * 34 * to + uy * 15 * side, v[1] + uy * 34 * to - ux * 15 * side], s2, col, 12);
    return board([`각 ㄱ = ${a}°`, `각 ㄴ은 각 ㄷ보다 ${d}° 작음`], '각 ㄱㅇㄷ의 크기', [
      st('삼각형 ㄱㄴㄷ의 세 각의 합이 180°이니, 각 ㄴ과 각 ㄷ의 합을 알 수 있어요.', `각 ㄴ + 각 ㄷ = 180° − ${a}° = ${s}°`, [wedge(Bp, A, C, 20, B), wedge(C, A, Bp, 20, B)], [`${a}°`], '삼각형의 세 각의 합은 180°'),
      st(`각 ㄴ이 각 ㄷ보다 ${d}° 작으니, 합에서 ${d}°를 빼고 반으로 나누면 각 ㄴ이에요.`, `각 ㄴ = (${s}° − ${d}°) ÷ 2 = ${b}° / 각 ㄷ = ${b}° + ${d}° = ${c}°`, [wedge(Bp, A, C, 20, B), wedge(C, A, Bp, 20, G), under(Bp, 1, `${b}°`, B), under(C, -1, `${c}°`, G)], [`${d}° 작을`], ''),
      st('같은 기호는 같은 각도이니, 각 ㄱ과 각 ㄷ은 반으로 나뉘어요.', `각 ㅇㄱㄷ = ${a}° ÷ 2 = ${x}° / 각 ㅇㄷㄱ = ${c}° ÷ 2 = ${y}°`, [wedge(A, O, C, 46, A_, `${x}°`, 58, .5, 11), wedge(C, O, A, 46, A_, `${y}°`, 60, .5, 11)], ['같은 기호'], ''),
      st('삼각형 ㄱㅇㄷ의 세 각의 합에서 두 각을 빼요.', `각 ㄱㅇㄷ = 180° − ${x}° − ${y}° = ${ans}°`, [PG([A, O, C], R, .08), wedge(A, O, C, 46, A_), wedge(C, O, A, 46, A_), V(O, dir(O, A), dir(O, C), 13, R), T(P(O, 32, turn(O, A, Bp, .5)), `${ans}°`, R, 14)], ['각 ㄱㅇㄷ'], '삼각형의 세 각의 합은 180°')
    ], ['각 ㄱㅇㄷ']);
  };

  /* ---------- t3-3 수직인 선과 반으로 나눈 선 ---------- */
  ORIG['4-1-u2-t3-3'] = ({ svg, ans, prompt }) => {
    const poly = q(svg, 'polygon')[0], O = centerOf(svg), alt = q(svg, 'line[data-altitude]')[0], text = textOf(prompt);
    const a = +(text.match(/A의 각은 (\d+)°/u) || [])[1], b = +(text.match(/B의 각은 (\d+)°/u) || [])[1];
    if (!poly || !O || !alt || !a || !b) return null;
    const [A, Bp, C] = ptsOf(poly), D = ends(alt)[1], c = 180 - a - b, x = 90 - c, h = b / 2, y = 90 - h;
    if (x + y !== ans || !near(gap(dir(A, D), dir(A, C)), x, 1) || !near(gap(dir(O, Bp), dir(O, D)), y, 1)) return null;
    /* 값은 각 안쪽 방향으로, 원래 글자를 지나 바깥에 쓴다 */
    const turn = (from, to, part) => from + (mod(to - from) < 180 ? mod(to - from) : -mod(from - to)) * part;
    const atA = lab => V(A, dir(A, D), dir(A, C), 54, R, lab ? { lab, lr: 70, size: 13, la: turn(dir(A, D), dir(A, C), .5) } : {});
    const tight = dist(Bp, D) < 100;
    const atB = lab => V(Bp, dir(Bp, C), dir(Bp, O), 56, A_, lab ? { lab, lr: tight ? 66 : 74, size: 12, la: turn(dir(Bp, C), dir(Bp, O), tight ? -.5 : .5) } : {});
    const atO = lab => V(O, dir(O, Bp), dir(O, D), 12, G, lab ? { lab, lr: 36, size: 13, la: turn(dir(O, D), dir(O, Bp), .45) } : {});
    const atC = lab => V(C, dir(C, A), dir(C, Bp), 24, B, lab ? { lab, lr: 40, size: 12 } : {});
    return board([`A = ${a}°`, `B = ${b}°`], '㉠과 ㉡의 합', [
      st('삼각형의 세 각의 합에서 C의 각을 먼저 구해요.', `C = 180° − ${a}° − ${b}° = ${c}°`, [PG([A, Bp, C], B, .06), atC(`${c}°`)], [`${a}°`, `${b}°`], '삼각형의 세 각의 합은 180°'),
      st('수직인 선과 C가 있는 직각삼각형에서 ㉠을 구해요.', `㉠ = 90° − ${c}° = ${x}°`, [PG([A, D, C], R, .1), atC(), atA(`${x}°`)], ['수직인 선', '㉠'], '직각삼각형의 나머지 두 각의 합은 90°'),
      st('B의 각은 반으로 나뉘어요.', `${b}° ÷ 2 = ${h}°`, [atB(`${h}°`)], ['반으로 나눈'], ''),
      st('B와 수직인 선이 있는 직각삼각형에서 ㉡을 구해요.', `㉡ = 90° − ${h}° = ${y}°`, [PG([Bp, D, O], G, .1), atB(), atO(`${y}°`)], ['㉡'], '직각삼각형의 나머지 두 각의 합은 90°'),
      st('㉠과 ㉡을 더해요.', `${x}° + ${y}° = ${ans}°`, [atA(), atO()], ['크기의 합'], '')
    ], ['㉠', '㉡']);
  };

  /* 두 방향 사이의 큰 쪽 각 */
  const BIG = (c, p, r, rad, col, o) => { const a = dir(c, p), b = dir(c, r); return mod(b - a) <= 180 ? W(c, b, b + mod(a - b), rad, col, o) : W(c, a, a + mod(b - a), rad, col, o); };

  /* ---------- t3-4 두 선분이 엇갈리는 도형의 각 ㄱ+각 ㄴ (원본 22쪽 예제 3-3) ---------- */
  ORIG['4-1-u2-t3-4'] = ({ svg, ans }) => {
    const poly = q(svg, 'polygon')[0], given = q(svg, 'text[data-known-index]').map(t => parseInt(t.textContent, 10));
    if (!poly || given.length !== 6) return null;
    const pts = ptsOf(poly), known = sum(given); if (pts.length !== 8 || 720 - known !== ans) return null;
    const [ga, na] = [pts[6], pts[7]], x = FM.isect(pts[5], ga, na, pts[0]); if (!x) return null;
    const seven = pts.slice(0, 6).concat([x]), at = 900 - known, small = 360 - at;
    const six = [0, 1, 2, 3, 4, 5].map(i => V(pts[i], dir(pts[i], pts[(i + 7) % 8]), dir(pts[i], pts[(i + 1) % 8]), 14, B, { fill: .3 }));
    return board(given.map(v => `${v}°`), '각 ㄱ과 각 ㄴ의 합', [
      st('두 선분이 만나는 점까지 꼭짓점으로 보면 칠각형이에요. 삼각형 5개로 나뉘어요.', '180° × 5 = 900°', [PG(seven, B, .08), ...[1, 2, 3, 4].map(i => DL(x, pts[i], G, 1.3))], ['합'], '삼각형의 세 각의 합은 180°'),
      st('크기를 아는 여섯 각을 더해요.', `${given.map(v => `${v}°`).join(' + ')} = ${known}°`, six, given.map(v => `${v}°`), ''),
      st('900°에서 빼면 만나는 점에서 칠각형의 안쪽 각이에요.', `900° − ${known}° = ${at}°`, [BIG(x, pts[0], pts[5], 17, A_, { fill: .2 })], [], ''),
      st('한 바퀴에서 빼면 두 선분 사이의 각이고, 마주 보는 각도 크기가 같아요.', `360° − ${at}° = ${small}°`, [V(x, dir(x, pts[0]), dir(x, pts[5]), 15, R, { fill: .35 }), V(x, dir(x, ga), dir(x, na), 15, R, { fill: .35 })], [], '마주 보는 각은 크기가 같아요'),
      st('작은 삼각형의 세 각의 합에서 빼면 각 ㄱ과 각 ㄴ의 합이에요.', `각 ㄱ + 각 ㄴ = 180° − ${small}° = ${ans}°`, [PG([ga, na, x], R, .12), V(ga, dir(ga, na), dir(ga, x), 18, R, { fill: .35 }), V(na, dir(na, ga), dir(na, x), 18, R, { fill: .35 })], ['각 ㄱ과 각 ㄴ'], '삼각형의 세 각의 합은 180°')
    ], ['각 ㄱ과 각 ㄴ']);
  };

  /* ---------- t3-7 밑각을 세 부분으로 ---------- */
  ORIG['4-1-u2-t3-7'] = ({ svg, question, prompt }) => {
    const lines = q(svg, 'line'), low = +(textOf(prompt).match(/만나는 각이 (\d+)°/u) || [])[1];
    if (lines.length < 8 || !low) return null;
    const [Lp, Rp] = ends(lines[0]), outer = ends(lines[1])[1], upper = ends(lines[3])[1], bottom = ends(lines[5])[1], ext = ends(lines[7])[1];
    const s = 180 - low, x = s * 3, y = 180 - s * 2, apex = 180 - x;
    if (nums(plainAnswer(question)).join() !== [x, y].join() || !near(gap(dir(bottom, Lp), dir(bottom, Rp)), low, 1) || !near(gap(dir(upper, Lp), dir(upper, Rp)), y, 1)) return null;
    const mk = q(svg, 'text').find(t => t.textContent.trim() === '㉠'); if (!mk) return null;
    const mark = [n_(mk, 'x'), n_(mk, 'y')];
    const fit = Math.min(1, dist(Lp, Rp) / 230);
    const base = (p, col, r) => [Lp, Rp].map((v, i) => V(v, dir(v, i ? Lp : Rp), dir(v, p), +(r * fit).toFixed(1), col, { fill: .2 }));
    return board([`${low}°`, '밑각을 세 부분으로 똑같이'], '㉠과 ㉡의 크기', [
      st('가장 아래 삼각형에서 밑각 쪽 한 칸씩의 합을 구해요.', `180° − ${low}° = ${s}°`, [PG([Lp, bottom, Rp], A_, .1), ...base(bottom, A_, 62)], [`${low}°`], '삼각형의 세 각의 합은 180°'),
      st('바깥 큰 삼각형의 두 밑각은 세 칸씩이에요.', `${s}° × 3 = ${x}°`, base(outer, B, 44), ['세 부분'], ''),
      st('큰 삼각형의 꼭대기 각을 구하고, 직선에서 빼면 ㉠이에요.', `㉠ = 180° − (180° − ${x}°) = ${x}°`, [DL(outer, ext, G, 1.8), V(outer, dir(outer, Lp), dir(outer, Rp), 18, B, { lab: `${apex}°`, lr: 34, size: 12 }), V(outer, dir(outer, ext), dir(outer, Rp), 14, R), T(P(mark, 24, dir(outer, mark)), `${x}°`, R, 13)], ['㉠'], '직선(평각)은 180°'),
      st('안쪽 삼각형의 두 밑각은 두 칸씩이에요.', `㉡ = 180° − ${s}° × 2 = ${y}°`, [PG([Lp, upper, Rp], G, .08), ...base(upper, G, 54), V(upper, dir(upper, Lp), dir(upper, Rp), 14, R, { lab: `${y}°`, lr: 40, size: 13 })], ['㉡'], '삼각형의 세 각의 합은 180°')
    ], ['㉠', '㉡']);
  };

  /* ---------- t3-8 두 반직선 사이의 꺾인 도형 (원본 23쪽 Mission 3) ---------- */
  ORIG['4-1-u2-t3-8'] = ({ svg, ans }) => {
    const raw = svg.getAttribute('data-zigzag-points'); if (!raw) return null;
    const pts = raw.trim().split(/\s+/).map(s => s.split(',').map(Number));
    const val = k => parseInt((q(svg, `text[data-given="${k}"]`)[0] || {}).textContent, 10);
    const e = val('exterior'), b = val('second'), c = val('third'), d = val('fourth');
    const inner = 180 - e, reflex = 360 - c, known = inner + b + reflex + d + 90;
    if (pts.length !== 6 || 720 - known !== ans) return null;
    const [o, p1, p2, p3, p4, p5] = pts;
    const w = (v, a, z, col, r) => V(v, dir(v, a), dir(v, z), r || 16, col, { fill: .3 });
    const five = [w(p1, o, p2, G), w(p2, p1, p3, B), BIG(p3, p2, p4, 14, A_, { fill: .25 }), w(p4, p3, p5, B), w(p5, p4, o, B, 12)];
    return board([`${e}°, ${b}°, ${c}°, ${d}°`, '직각'], '각 ㉠의 크기', [
      st('두 반직선과 꺾인 선으로 둘러싸인 도형은 육각형이에요. 삼각형 4개로 나뉘어요.', '180° × 4 = 720°', [PG(pts, B, .08), DL(p3, p5, G, 1.3), DL(p3, o, G, 1.3), DL(p3, p1, G, 1.3)], ['㉠'], '삼각형의 세 각의 합은 180°'),
      st(`${e}°는 도형 밖의 각이에요. 직선에서 빼면 안쪽 각이에요.`, `180° − ${e}° = ${inner}°`, [w(p1, o, p2, G)], [], '직선(평각)은 180°'),
      st(`안으로 꺾인 곳은 ${c}°의 반대쪽이 도형의 안쪽 각이에요.`, `360° − ${c}° = ${reflex}°`, [BIG(p3, p2, p4, 14, A_, { fill: .25 })], [], '한 바퀴는 360°'),
      st('㉠을 뺀 안쪽 각 다섯 개를 더해요.', `${inner}° + ${b}° + ${reflex}° + ${d}° + 90° = ${known}°`, five, [], ''),
      st('720°에서 빼면 ㉠이에요.', `㉠ = 720° − ${known}° = ${ans}°`, [V(o, dir(o, p1), dir(o, p5), 20, R, { fill: .3, lab: `${ans}°`, lr: 66, size: 13 })], ['㉠'], '')
    ], ['㉠']);
  };

  /* ---------- t3-9 세 꼭짓점을 지나는 직선과 다섯 각 (원본 23쪽 Mission 4) ---------- */
  ORIG['4-1-u2-t3-9'] = ({ svg, ans }) => {
    const poly = q(svg, 'polygon')[0]; if (!poly) return null;
    const pts = ptsOf(poly), [apex, left, bottom, right] = String(svg.getAttribute('data-givens') || '').split(',').map(Number);
    const marks = q(svg, 'g[data-corner]').map(g => {
      const t = g.querySelector('text');
      return { s: t.textContent.trim(), at: [n_(t, 'x'), n_(t, 'y')], c: g.getAttribute('data-corner').split(',').map(Number), from: n_(g, 'data-corner-from'), span: n_(g, 'data-corner-span'), r: n_(g, 'data-corner-radius') };
    });
    const by = s => marks.find(m => m.s === s), [k1, k2, k3, k4, k5] = ['㉠', '㉡', '㉢', '㉣', '㉤'].map(by);
    const gA = by(`${apex}°`), top = 180 - apex, b = 180 - left - bottom, low = 180 - right;
    if (pts.length !== 3 || !k1 || !k2 || !k3 || !k4 || !k5 || !gA || top + b + low !== ans || !near(k2.span, b) || !near(k1.span + k5.span, top, 1) || !near(k3.span + k4.span, low, 1)) return null;
    const givens = [by(`${left}°`), by(`${bottom}°`), by(`${right}°`)]; if (givens.some(m => !m)) return null;
    const on = (m, col) => W(m.c, m.from, m.from + m.span, m.r, col, { fill: .3 });
    const line = i => { const [p, r] = ends(q(svg, 'line')[i]); return L(p, r, B, 2.6); };
    const inside = (row, s, col) => { const [A, Bp, C] = pts, o = [(A[0] + Bp[0] + C[0]) / 3, (A[1] + Bp[1] + C[1]) / 3]; return T([o[0], o[1] + row * 15], s, col, 12); };
    return board([`${apex}°, ${left}°, ${bottom}°, ${right}°`], '㉠부터 ㉤까지의 합', [
      st(`꼭대기를 지나는 직선에서 ㉠, ${apex}°, ㉤을 합하면 180°예요.`, `㉠ + ㉤ = 180° − ${apex}° = ${top}°`, [line(0), on(k1, R), on(gA, B), on(k5, R), inside(-1, `㉠+㉤=${top}°`, R)], [], '직선(평각)은 180°'),
      st(`왼쪽 꼭짓점을 지나는 직선에서 ${left}°와 ${bottom}°를 빼면 ㉡이에요.`, `㉡ = 180° − ${left}° − ${bottom}° = ${b}°`, [line(1), on(givens[0], B), on(givens[1], B), on(k2, G), inside(0, `㉡=${b}°`, G)], [], '직선(평각)은 180°'),
      st(`오른쪽 꼭짓점을 지나는 직선에서 ${right}°를 빼면 ㉢과 ㉣의 합이에요.`, `㉢ + ㉣ = 180° − ${right}° = ${low}°`, [line(2), on(givens[2], B), on(k3, A_), on(k4, A_), inside(1, `㉢+㉣=${low}°`, A_)], [], '직선(평각)은 180°'),
      st('세 값을 모두 더해요.', `${top}° + ${b}° + ${low}° = ${ans}°`, [on(k1, R), on(k5, R), on(k2, G), on(k3, A_), on(k4, A_)], ['합은 몇 도'], '')
    ], ['합은 몇 도']);
  };

  /* ---------- t3-10 두 선분이 엇갈리는 도형 ---------- */
  ORIG['4-1-u2-t3-10'] = ({ svg, ans }) => {
    const poly = q(svg, 'polygon')[0]; if (!poly) return null;
    const pts = ptsOf(poly), k = String(svg.getAttribute('data-known-angles') || '').split(',').map(Number);
    if (pts.length !== 8 || k.length !== 7) return null;
    const [Tp, UR, LR, F1, F2, LL, Lf, UL] = pts, X = FM.isect(LR, F1, F2, LL);
    const [top, ul, left, ll, ur, t1, t2] = k, tip = t1 + t2, five = top + ul + left + ll + ur;
    if (720 - five - tip !== ans) return null;
    const ang = (v, a, b) => gap(dir(v, a), dir(v, b));
    const drawn = [ang(Tp, UL, UR), ang(UL, Lf, Tp), ang(Lf, LL, UL), ang(LL, F2, Lf), ang(UR, Tp, LR), ang(F1, LR, F2), ang(F2, F1, LL)];
    if (drawn.some((v, i) => !near(v, k[i], 1.5)) || !near(ang(LR, UR, F1), ans, 1.5)) return null;
    const w = (v, a, b, r, col, o) => V(v, dir(v, a), dir(v, b), r, col, o);
    const cross = [w(X, F1, F2, 13, R, { fill: .3 }), w(X, LL, LR, 13, R, { fill: .3 })];
    const low = [w(LL, X, LR, 26, A_, { fill: .35 }), w(LR, X, LL, 26, A_, { fill: .35 })];
    const hex = [LL, LR, UR, Tp, UL, Lf], words = q(svg, 'text').map(t => [n_(t, 'x'), n_(t, 'y')]);
    const fan = i => [2, 3, 4].map(d => [hex[i], hex[(i + d) % 6]]);
    const crossed = i => fan(i).reduce((total, [a, b]) => total + words.filter(p => Array.from({ length: 81 }, (_, k) => k / 80).some(t => Math.abs(a[0] + (b[0] - a[0]) * t - p[0]) < 11 && Math.abs(a[1] + (b[1] - a[1]) * t - p[1]) < 6)).length, 0);
    const best = hex.map((_, i) => i).sort((x, y) => crossed(x) - crossed(y))[0];
    return board(k.map(v => `${v}°`), '㉠의 크기', [
      st('왼쪽 아래와 오른쪽 아래 꼭짓점을 이어요. 두 선분이 만난 점의 마주 보는 각은 크기가 같아요.', '두 삼각형의 만난 점의 각이 같아요', [DL(LL, LR, G, 1.8), ...cross], [], '마주 보는 각은 크기가 같아요'),
      st('그러면 위아래 두 삼각형의 나머지 두 각의 합도 같아요.', `아래 두 각의 합 = ${t1}° + ${t2}° = ${tip}°`, [PG([X, F1, F2], B, .12), PG([X, LL, LR], A_, .12), ...low], [`${t1}°`, `${t2}°`], '삼각형의 세 각의 합은 180°'),
      st('선을 이으니 바깥이 육각형이에요. 육각형은 삼각형 4개로 나뉘어요.', '180° × 4 = 720°', [PG([LL, LR, UR, Tp, UL, Lf], B, .07), ...fan(best).map(([a, b]) => DL(a, b, B, 1.1))], [], ''),
      st(`육각형의 각은 아는 각 5개, ㉠, 그리고 합이 ${tip}°인 두 각이에요.`, `${top}° + ${ul}° + ${left}° + ${ll}° + ${ur}° = ${five}°`,
        [w(Tp, UL, UR, 16.5, G), w(UL, Lf, Tp, 16.5, G), w(Lf, LL, UL, 16.5, G), w(LL, F2, Lf, 16.5, G), w(UR, Tp, LR, 16.5, G), ...low], [`${top}°`, `${ul}°`, `${left}°`, `${ll}°`, `${ur}°`], ''),
      st('720°에서 나머지를 모두 빼면 ㉠이에요.', `㉠ = 720° − ${five}° − ${tip}° = ${ans}°`, [w(LR, UR, F1, 24, R, { fill: .3, lab: `${ans}°`, lr: 50, size: 13 })], ['㉠'], '')
    ], ['㉠']);
  };

  /* ---------- 각 그림의 값 글자: 원래 선·호·글자와 덜 겹치는 자리로 옮긴다 ---------- */
  const tidy = (spec, svg) => {
    const w = webOf(svg); if (!w) return spec;
    const c = w.c, obs = [], box = svg.viewBox.baseVal;
    const seg = (p, r) => { const n = Math.ceil(dist(p, r) / 1.5) || 1; for (let i = 0; i <= n; i++) obs.push([p[0] + (r[0] - p[0]) * i / n, p[1] + (r[1] - p[1]) * i / n]); };
    const arc = (r, from, to) => { for (let a = from; a <= to; a += 85 / r) obs.push(P(c, r, a)); };
    const rect = (x, y, wd, h) => { for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) obs.push([x - wd / 2 + wd * i / 4, y - h / 2 + h * j / 2]); };
    q(svg, 'line').forEach(line => seg(...ends(line)));
    w.arcs.forEach(a => arc(a.r, a.from, a.from + a.span));
    q(svg, 'text').forEach(t => { const s = t.textContent.trim(); rect(n_(t, 'x'), n_(t, 'y'), s.length > 1 ? s.length * 6 : 11, 11); });
    const ops = spec.steps.flatMap(step => step.ops);
    ops.forEach(o => { if (o.k === 'w') arc(o.r, o.a0, o.a1); else if (o.k === 'l') seg(o.p, o.q); });
    spec.steps.forEach(step => {
      step.ops = step.ops.flatMap(o => {
        if (o.k !== 'w' || !o.lab) return [o];
        const size = o.size || 12, wd = o.lab.length > 1 ? o.lab.length * size * .56 : size, h = size * .86;
        const span = o.a1 - o.a0, mid = o.a0 + span / 2, want = P(c, o.lr || o.r + 14, o.la == null ? mid : o.la);
        const lo = span < 26 ? o.a0 - 22 : o.a0 + 2, hi = span < 26 ? o.a1 + 22 : o.a1 - 2;
        let best = null;
        for (let r = 16; r <= 104; r += 2) for (let a = lo; a <= hi; a += 2) {
          const p = P(c, r, a);
          if (p[0] - wd / 2 < 2 || p[0] + wd / 2 > box.width - 2 || p[1] - h / 2 < 2 || p[1] + h / 2 > box.height - 2) continue;
          let clear = 3;
          for (const q_ of obs) {
            const d = Math.hypot(Math.max(Math.abs(q_[0] - p[0]) - wd / 2, 0), Math.max(Math.abs(q_[1] - p[1]) - h / 2, 0));
            if (d < clear) { clear = d; if (!d) break; }
          }
          const hidden = clear ? 0 : obs.filter(q_ => Math.abs(q_[0] - p[0]) < wd / 2 && Math.abs(q_[1] - p[1]) < h / 2).length;
          const score = clear * 24 - hidden * 14 - dist(p, want) - (a < o.a0 || a > o.a1 ? 14 : 0);
          if (!best || score > best.score) best = { p, score };
        }
        const at = best ? best.p : want;
        rect(at[0], at[1], wd, h);
        return [Object.assign({}, o, { lab: '' }), T(at, o.lab, o.col, size)];
      });
    });
    return spec;
  };
  Object.keys(ORIG).filter(id => /^4-1-u2-t2-(3|[5-9]|1[01])$/.test(id)).forEach(id => { const make = ORIG[id]; ORIG[id] = args => { const spec = make(args); return spec && tidy(spec, args.svg); }; });

  /* ---------- 일품 106쪽 확인학습 1번: 두 각 (1), (2) 재기 ----------
     판서가 없으면 공용 표시가 그림 속 (1)·(2) 글자에 밑줄·화살표를 그어 꼭짓점과 어긋나 보이므로, 꼭짓점·변·빈칸에 직접 표시한다. */
  ORIG['4-1i-u2-p106-practice-1'] = ({ svg, question }) => {
    const angles = q(svg, 'path').map(el => el.getAttribute('d') || '').filter(d => !/[AHVZ]/i.test(d)).map(d => {
      const v = (d.match(/-?\d*\.?\d+/g) || []).map(Number); if (v.length !== 8) return null;
      const pts = [0, 2, 4, 6].map(i => [v[i], v[i + 1]]);
      const o = pts[1], ends = [pts[0], pts[3]]; if (dist(o, pts[2]) > .5) return null;
      const [a, b] = ends.map(e => dir(o, e));
      const flat = i => Math.abs(Math.sin([a, b][i] * Math.PI / 180));
      const base = flat(0) <= flat(1) ? 0 : 1;                     // 더 누운 변에 밑금을 맞춘다
      return { o, base: ends[base], other: ends[1 - base], d1: a, d2: b, size: Math.round(gap(a, b)) };
    }).filter(Boolean);
    const boxes = q(svg, 'rect').map(r => [n_(r, 'x') + n_(r, 'width') / 2, n_(r, 'y') + n_(r, 'height') / 2 + 4.5]);
    const want = (String(question.answer).match(/\d+(?=°)/g) || []).map(Number);
    if (angles.length !== 2 || boxes.length !== 2 || want.length !== 2 || angles.some((g, i) => g.size !== want[i])) return null;
    const steps = [];
    angles.forEach((g, i) => {
      const no = `(${i + 1})`;
      steps.push(
        st(`${no} 각도기의 중심을 각의 꼭짓점에 맞춰요.`, '', [{ k: 'c', c: g.o, r: 4.5, col: R, fill: 1 }], [], '각도기의 중심은 꼭짓점에'),
        st(`${no} 각도기의 밑금을 한 변에 맞춰요.`, '', [L(g.o, g.base, B, 3)], [], '밑금은 각의 한 변에'),
        st(`${no} 밑금에서 시작한 0부터 세어 다른 변이 가리키는 눈금을 읽어요.`, `${no} = ${g.size}°`, [L(g.o, g.other, G, 3), V(g.o, g.d1, g.d2, 34, R, { fill: .16 }), T(boxes[i], `${g.size}°`, R, 13)], [], '')
      );
    });
    return board([], '각의 크기', steps);
  };

  /* ---------- 판서 색 되살리기 ----------
     심화 그림(.geometry-diagram)의 CSS(선 #444·채움 없음·글자 11px)가 판서 층의 색·굵기·글자 크기까지 덮는다.
     이 파일의 판서가 붙은 그림에서만 판서 층의 속성값을 인라인 스타일로 다시 적용한다. 공용 CSS가 고쳐지면 지워도 된다. */
  const restyle = () => document.querySelectorAll('svg[data-sim2-ink] .ad-layer :is(path, circle, ellipse, text)').forEach(el => {
    const a = name => el.getAttribute(name);
    el.style.fill = a('fill') || 'none';
    el.style.stroke = a('stroke') || 'none';
    el.style.strokeWidth = a('stroke-width') || '1';
    if (el.tagName === 'text') { el.style.fontSize = `${a('font-size')}px`; el.style.textAnchor = 'middle'; el.style.dominantBaseline = 'auto'; }
    else el.style.vectorEffect = 'none';
  });
  const host = document.getElementById('questionPrompt');
  if (host && root.MutationObserver) new root.MutationObserver(restyle).observe(host, { childList: true, subtree: true });
  Object.keys(ORIG).filter(id => /^4-1-u2-t[123](-\d+)?$/.test(id)).forEach(id => {
    const make = ORIG[id];
    ORIG[id] = args => { const spec = make(args); if (spec) args.svg.setAttribute('data-sim2-ink', ''); return spec; };
  });
})(window);
