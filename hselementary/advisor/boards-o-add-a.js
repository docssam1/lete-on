/* 원문 전용 판서: 실력 4-1 2단원 확인학습 추가 등록 문항 17·20·24·30번(유사문제에는 붙지 않는다).
   값은 그림의 선에서 읽고, 저장된 답과 다르면 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R, FM } = root.AdvisorBoardKit;
  const AM = 'amber';

  const mod = a => ((a % 360) + 360) % 360;
  const near = (x, y, t) => Math.abs(mod(x - y + 180) - 180) <= (t || 1.5);
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const linesOf = svg => [...svg.querySelectorAll('line')].filter(n => !n.closest('.ad-layer'))
    .map(n => ({ a: [+n.getAttribute('x1'), +n.getAttribute('y1')], b: [+n.getAttribute('x2'), +n.getAttribute('y2')] }));
  const answerOf = q => String(q.answer).replace(/<[^>]*>/g, ' ');
  const numsOf = q => (answerOf(q).match(/\d+/g) || []).join();

  const W = (c, a0, a1, r, col, o) => Object.assign({ k: 'w', c, a0, a1: a1 < a0 ? a1 + 360 : a1, r, col, fill: .14, size: 13 }, o || {});
  const A = (c, a0, a1, r, col, o) => W(c, a0, a1, r, col, Object.assign({ fill: 0 }, o || {}));     // 호만
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 13 });
  const L = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.4 });
  const C = (c, col, r) => ({ k: 'c', c, col, r: r || 7, w: 2 });
  const spec = (given, ask, steps) => ({ given, ask, steps, answerStep: { ops: [], hl: [] } });

  /* 17번: 반직선 7개에 번호를 붙이고, 예각이 될 수 없는 짝을 빼 나간다 */
  ORIG['4-1s-u2-practice-17-original'] = ({ svg, question }) => {
    const lines = linesOf(svg); if (lines.length !== 6 || numsOf(question) !== '13') return null;
    const [base, ...rays] = lines, O = rays[0].a;
    const ends = [base.b, ...rays.map(r => r.b), base.a];
    const a = ends.map(p => { const d = FM.ang(O, p); return d > 357 ? d - 360 : d; });
    if (![0, 30, 57, 90, 120, 150, 180].every((v, i) => near(a[i], v))) return null;
    const tag = i => T(FM.pt(O, dist(O, ends[i]) + 9, a[i]), '①②③④⑤⑥⑦'[i], B, 13);
    const arc = (i, j, r, col) => A(O, a[i], a[j], r, col);
    return spec(['직각 표시'], '예각이 가장 많을 때의 개수', [
      st('반직선에 오른쪽부터 번호를 붙여요. 직각 표시는 ②와 ⑤ 사이예요.', '반직선 2개를 고르는 방법 = 6+5+4+3+2+1 = 21가지', ends.map((p, i) => tag(i)), ['최대'], '반직선 2개가 각 1개를 만들어요'),
      st('직각보다 더 벌어진 ①⑤, ①⑥, ②⑥, ②⑦은 둔각이에요.', '둔각이 정해진 짝 = 4가지', [arc(0, 4, 40, R), arc(0, 5, 52, R), arc(1, 5, 64, R), arc(1, 6, 76, R)], [], '직각을 품고 더 벌어지면 둔각'),
      st('②⑤는 직각, ①⑦은 직선이라 예각이 아니에요.', '예각이 아닌 짝 = 4+2 = 6가지', [arc(1, 4, 28, AM), arc(0, 6, 90, AM)], [], ''),
      st('①③과 ③⑦을 더하면 180°라 둘 다 예각일 수는 없어요.', '①③ + ③⑦ = 180° → 예각이 아닌 각 1개 더', [arc(0, 2, 104, G), arc(2, 6, 104, B)], [], '예각 두 개를 더하면 180°보다 작아요'),
      st('①④와 ④⑦도 더하면 180°예요.', '①④ + ④⑦ = 180° → 예각이 아닌 각 1개 더', [arc(0, 3, 118, R), arc(3, 6, 118, G)], [], ''),
      st('표시가 없는 각은 직각이 아니어도 되니까 나머지는 모두 예각이 될 수 있어요.', '예각의 가장 많은 개수 = 21−6−2 = 13개', [], ['몇 개'], '')
    ]);
  };

  /* 20번: 두 직선이 만나는 점·세 직선이 만나는 점으로 나눠 센다 */
  ORIG['4-1s-u2-practice-20-original'] = ({ svg, question }) => {
    const lines = linesOf(svg); if (lines.length !== 8 || numsOf(question) !== '36,36') return null;
    const pts = [];
    lines.forEach((s, i) => lines.slice(i + 1).forEach((t, k) => {
      const j = i + 1 + k, d = (s.b[0] - s.a[0]) * (t.b[1] - t.a[1]) - (s.b[1] - s.a[1]) * (t.b[0] - t.a[0]); if (Math.abs(d) < 1e-6) return;
      const u = ((t.a[0] - s.a[0]) * (t.b[1] - t.a[1]) - (t.a[1] - s.a[1]) * (t.b[0] - t.a[0])) / d, v = ((t.a[0] - s.a[0]) * (s.b[1] - s.a[1]) - (t.a[1] - s.a[1]) * (s.b[0] - s.a[0])) / d;
      if (u < 0 || u > 1 || v < 0 || v > 1) return;
      const p = [s.a[0] + u * (s.b[0] - s.a[0]), s.a[1] + u * (s.b[1] - s.a[1])], old = pts.find(q => dist(q.p, p) < 2);
      if (old) { old.on.add(i); old.on.add(j); } else pts.push({ p, on: new Set([i, j]) });
    }));
    const two = pts.filter(q => q.on.size === 2), three = pts.filter(q => q.on.size === 3);
    if (two.length !== 14 || three.length !== 2) return null;
    const dirs = q => [...q.on].map(i => FM.ang(lines[i].a, lines[i].b));
    /* 직각 표시가 있는 곳: 가로 직선(0·1번)과 세로 직선(2번)이 만나는 두 점 */
    const right = two.filter(q => q.on.has(2) && (q.on.has(0) || q.on.has(1)));
    if (right.length !== 2) return null;
    /* 보기로 쓸 점: 비스듬한 두 직선(6·7번)이 만나는 점 */
    const demo = two.find(q => q.on.has(6) && q.on.has(7)); if (!demo) return null;
    const ang = dirs(demo).flatMap(d => [mod(d), mod(d + 180)]).sort((x, y) => x - y);
    const four = ang.map((x, i) => { const y = i === 3 ? ang[0] + 360 : ang[i + 1]; return W(demo.p, x, y, y - x < 90 ? 20 : 13, y - x < 90 ? R : G, { fill: .22 }); });
    const cross = q => [L([q.p[0] - 6, q.p[1] - 6], [q.p[0] + 6, q.p[1] + 6], AM), L([q.p[0] - 6, q.p[1] + 6], [q.p[0] + 6, q.p[1] - 6], AM)];
    return spec(['직선 8개', '표시된 직각'], '예각과 둔각의 개수', [
      st('두 직선만 만나는 점(파랑)과 세 직선이 만나는 점(빨강)을 표시해요.', '두 직선이 만나는 점 14곳, 세 직선이 만나는 점 2곳', [...two.map(q => C(q.p, B)), ...three.map(q => C(q.p, R, 9))], ['직선 8개'], ''),
      st('직각 표시가 있는 2곳에는 예각도 둔각도 없어요.', '예각이 생기는 두 직선 점 = 14−2 = 12곳', right.flatMap(cross), ['표시된 각'], '다른 곳은 직각처럼 보여도 직각이 아니에요'),
      st('한 곳을 보면 예각 2개(빨강), 둔각 2개(초록)가 생겨요.', '두 직선 점의 예각 = 12×2 = 24개 (둔각도 24개)', four, [], ''),
      st('세 직선이 만나는 곳은 두 직선씩 3쌍이 만나는 것과 같아요.', '세 직선 점 한 곳의 예각 = 3×2 = 6개 (둔각도 6개)', three.map(q => C(q.p, AM, 14)), [], ''),
      st('두 가지를 더해요.', '예각 = 24+6×2 = 36개, 둔각 = 36개', [], ['몇 개씩'], '')
    ]);
  };

  /* 24번: 맞꼭지각 → ㉠ → ㉡ → 차 */
  ORIG['4-1s-u2-practice-24-original'] = ({ svg, question }) => {
    const lines = linesOf(svg); if (lines.length !== 3 || numsOf(question) !== '40') return null;
    const O = lines[2].a, ga = FM.ang(O, lines[0].a), da = FM.ang(O, lines[0].b), na = FM.ang(O, lines[1].a), ra = FM.ang(O, lines[1].b), ma = FM.ang(O, lines[2].b);
    if (!near(mod(ra - da), 55) || !near(mod(na - ma), 140) || !near(mod(ga - ma), 85) || !near(mod(da - na), 125)) return null;
    return spec(['140°', '55°'], '㉠과 ㉡의 차', [
      st('55°와 마주 보는 각은 ㄱ과 ㄴ 사이의 각이에요.', 'ㄱ과 ㄴ 사이의 각 = 55°', [A(O, da, ra, 76, G), W(O, ga, na, 70, G, { lab: '55°', la: 170, lr: 88 })], ['㉠과 ㉡'], '맞꼭지각은 크기가 같아요'),
      st('140°는 ㅁ에서 ㄴ까지의 각이에요. 여기서 55°를 빼요.', '㉠ = 140°−55° = 85°', [A(O, ma, na, 106, AM), W(O, ma, ga, 57, R, { lab: '85°', lr: 74 })], [], ''),
      st('ㄴㄹ은 곧은 직선이에요.', '㉡ = 180°−55° = 125°', [W(O, na, da, 48, B, { lab: '125°', lr: 66 })], [], '직선이 이루는 각은 180°'),
      st('큰 각에서 작은 각을 빼요.', '㉡−㉠ = 125°−85° = 40°', [], ['차'], '')
    ]);
  };

  /* 30번: ㉡ → ㉠(한 바퀴에서 빼기) → 차 */
  ORIG['4-1s-u2-practice-30-original'] = ({ svg, question }) => {
    const lines = linesOf(svg); if (lines.length !== 3 || numsOf(question) !== '105') return null;
    const O = lines[0].a, [left, up, low] = lines.map(s => FM.ang(O, s.b));
    if (!near(mod(up - left), 145) || !near(mod(up - low), 35)) return null;
    return spec(['145°', '35°'], '㉠과 ㉡의 차', [
      st('㉡은 145°에서 35°를 뺀 각이에요.', '㉡ = 145°−35° = 110°', [W(O, low, up, 58, G), W(O, left, low, 31, B, { lab: '110°', la: 262, lr: 112 })], ['㉠과 ㉡'], ''),
      st('㉠은 한 바퀴에서 145°를 뺀 나머지 각이에요.', '㉠ = 360°−145° = 215°', [A(O, left, up, 94, AM), W(O, up, left, 33, R, { lab: '215°', la: 100, lr: 47 })], [], '한 바퀴는 360°'),
      st('큰 각에서 작은 각을 빼요.', '㉠−㉡ = 215°−110° = 105°', [], ['차'], '')
    ]);
  };
})(window);
