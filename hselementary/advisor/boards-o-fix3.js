/* 원문 전용 판서: 실력 4-1 2단원 확인학습 16·36·46번(2026-12-08 원본대로 고친 문항).
   그림의 선에서 좌표를 읽고, 저장된 답이 다르면 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R, FM } = root.AdvisorBoardKit;
  const W = (c, a0, a1, r, col, o) => Object.assign({ k: 'w', c, a0, a1, r, col, fill: .16, size: 13 }, o || {});
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 13 });
  const L = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.6 });
  const PG = (pts, col, fill) => ({ k: 'poly', pts, col, fill: fill ?? .1 });
  const spec = (given, ask, steps) => ({ given, ask, steps, answerStep: { ops: [], hl: [] } });
  const nums = q => (String(q.answer).replace(/<[^>]*>/g, ' ').match(/\d+/g) || []).map(Number);
  const lines = svg => [...svg.querySelectorAll('line')].filter(n => !n.closest('.ad-layer'))
    .map(n => ({ a: [+n.getAttribute('x1'), +n.getAttribute('y1')], b: [+n.getAttribute('x2'), +n.getAttribute('y2')] }));

  /* 16번 저울: 눈금 읽기(112kg) → 민호 36kg → 아버지 76kg → 차 40kg */
  ORIG['4-1s-u2-practice-16-original'] = ({ svg, question }) => {
    if (nums(question)[0] !== 40) return null;
    const needle = lines(svg).sort((x, y) => Math.hypot(y.b[0] - y.a[0], y.b[1] - y.a[1]) - Math.hypot(x.b[0] - x.a[0], x.b[1] - x.a[1]))[0];
    if (!needle) return null;
    const O = needle.a, now = FM.ang(O, needle.b), total = Math.round((((90 - now) % 360) + 360) % 360 / 3);
    if (total !== 112) return null;
    const after = 90 - 76 * 3, tip = FM.pt(O, 74, ((after % 360) + 360) % 360);
    return spec(['바늘 112kg', '민호가 내려오면 108° 움직임'], '아버지와 민호의 몸무게의 차', [
      st('0kg에서 30kg까지는 직각이에요. 그래서 1kg은 3°예요.', '1kg → 90° ÷ 30 = 3°', [W(O, 0, 90, 40, B, { lab: '90°', lr: 28 })], [], ''),
      st('지금 바늘은 두 사람이 함께 올라간 몸무게를 가리켜요.', '아버지 + 민호 = 112kg', [L(O, needle.b, R, 3), T(FM.pt(O, 101, now), '112kg', R, 14)], ['동시에'], ''),
      st('민호가 내려오면 바늘이 108°만큼 되돌아가요.', '민호 = 108 ÷ 3 = 36(kg)', [W(O, now, now + 108, 44, G, { lab: '108°', lr: 28, la: now + 66, size: 12 })], ['108°'], ''),
      st('바늘이 멈춘 곳이 아버지의 몸무게예요.', '아버지 = 112 − 36 = 76(kg)', [{ k: 'p', d: `M${O[0]} ${O[1]}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`, col: B, w: 3, dash: '6 4' }, T(FM.pt(O, 101, ((after % 360) + 360) % 360), '76kg', B, 14)], [], ''),
      st('두 몸무게의 차를 구해요.', '차 = 76 − 36 = 40(kg)', [], ['차'], '')
    ]);
  };

  /* 36번 교차선: 각 ㄱㅇㄴ = 60° → ㉯ = 각 ㄴㅇㅁ = 60° + ㉮ */
  ORIG['4-1s-u2-practice-36-original'] = ({ svg, question }) => {
    if (nums(question)[0] !== 60) return null;
    const [bd, ce, ga] = lines(svg); if (!ga) return null;
    const O = ga.a, gk = FM.ang(O, ga.b), nieun = FM.ang(O, bd.a), rieul = FM.ang(O, bd.b), digeut = FM.ang(O, ce.a), mieum = FM.ang(O, ce.b);
    if (Math.abs(gk - 90) > 1 || Math.abs(nieun - 150) > 1 || Math.abs(rieul - 330) > 1) return null;
    return spec(['각 ㄱㅇㄹ = 120°', '직선 ㄴㄹ, 직선 ㄷㅁ'], '㉮와 ㉯의 각도의 차', [
      st('각 ㄱㅇㄹ은 120°예요.', '각 ㄱㅇㄹ = 120°', [W(O, rieul, gk + 360, 36, B, { lab: '120°', lr: 54, la: 4 })], ['120°'], ''),
      st('ㄴㄹ은 곧은 직선이라 180°예요. 남은 각 ㄱㅇㄴ을 구해요.', '각 ㄱㅇㄴ = 180° − 120° = 60°', [L(bd.a, bd.b, G), W(O, gk, nieun, 36, G, { lab: '60°', lr: 50, la: 120 })], [], '곧은 직선의 각은 180°'),
      st('㉯와 마주 보는 각은 각 ㄴㅇㅁ이에요. 크기가 같아요.', '㉯ = 각 ㄴㅇㅁ', [W(O, digeut, rieul, 40, R, { fill: .22 }), W(O, mieum, nieun, 58, R, { fill: .12 })], [], '맞꼭지각은 크기가 같아요'),
      st('각 ㄴㅇㅁ은 60°와 ㉮를 이어 붙인 각이에요.', '㉯ = 60° + ㉮', [W(O, mieum, gk, 70, 'amber', { lab: '㉮', lr: 83, fill: .1 }), W(O, gk, nieun, 70, G, { fill: .1 })], [], ''),
      st('㉯가 ㉮보다 60° 더 커요.', '㉯ − ㉮ = 60°', [], ['차'], '')
    ]);
  };

  /* 46번: 28° → ㉠ = 104° → 직각삼각형 62° → ㉡ = 118° */
  ORIG['4-1s-u2-practice-46-original'] = ({ svg, question }) => {
    const ans = nums(question); if (ans[0] !== 104 || ans[1] !== 118) return null;
    const [pr, pq, qr, pt, mt, ft] = lines(svg); if (!ft) return null;
    const P = pr.a, Rr = pr.b, Q = qr.a, Tp = pt.b, M = mt.a, F = ft.a;
    const V = FM.isect(Q, Rr, F, Tp), X = FM.isect(Q, Rr, P, Tp), N = FM.isect(Q, Rr, M, Tp);
    return spec(['48°', '62°', '직각 표시'], '각 ㉠과 각 ㉡의 크기', [
      st('62°가 있는 작은 직각삼각형을 먼저 봐요.', '180° − 90° − 62° = 28°', [PG([F, V, Rr], B, .14), W(Rr, 152, 180, 46, B, { lab: '28°', lr: 66, la: 168 })], ['62°'], '삼각형의 세 각의 합은 180°'),
      st('48°인 선, 밑변, 내려가는 선이 큰 삼각형을 만들어요.', '180° − 48° − 28° = 104°', [PG([P, X, Rr], G), W(X, 228, 332, 22, G, { lab: '104°', lr: 38 })], ['48°'], ''),
      st('㉠은 104°와 마주 보는 각이에요.', '㉠ = 104°', [W(X, 48, 152, 24, R, { lab: '104°', lr: 52, fill: .24 })], ['㉠'], '맞꼭지각은 크기가 같아요'),
      st('㉡ 옆의 선은 내려가는 선과 직각으로 만나요.', '180° − 90° − 28° = 62°', [PG([M, N, Rr], 'amber'), W(M, 0, 62, 24, 'amber', { lab: '62°', lr: 40, la: 30 })], ['직각 표시'], ''),
      st('밑변은 곧은 선이라 ㉡과 62°를 더하면 180°예요.', '㉡ = 180° − 62° = 118°', [W(M, 62, 180, 20, R, { lab: '118°', lr: 42, la: 128, fill: .24 })], ['㉡'], '')
    ]);
  };
})(window);
