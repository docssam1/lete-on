/* 일품 4-1 단원 2 판서 자료 (시험 5문항: 33·36·49·86·125).
   문제은행의 원문·비슷한 문항이 같은 그림 틀을 쓰므로, 그림의 각 호·글자를 읽어 수치만 바꿔 같은 판서를 만든다.
   단계 = { say: 쓰는 문장, eq: 식, ops: 그림 위 표시, hl: 지문에서 형광펜 칠할 말, note: 쓰는 성질 } */
(function (root) {
  'use strict';
  const FM = root.FigureMarks, S = {};
  const B = 'blue', G = 'green', R = 'rust';
  const st = (say, eq, ops, hl, note) => ({ t: eq ? `${say}\n${eq}` : say, ops: ops || [], hl: hl || [], note: note || '' });

  /* 33번 한 점에서 만나는 세 직선: 마주 보는 각 + 평각 180° */
  S['2:33'] = ({ fig, ans }) => {
    const [A, Bb] = fig.num().sort((x, y) => y.r - x.r); // 큰 호 → 40°, 작은 호 → 120°
    const a = fig.val(A), b = fig.val(Bb), K = fig.unk('㉠');
    return {
      given: [A.label, Bb.label], ask: '㉠의 각도',
      steps: [
        st(`${a}°와 마주 보는 각을 찾아요.`, `마주 보는 각 = ${a}°`, [{ k: 'by', of: A, col: B }, { k: 'opp', of: A, col: G, lab: `${a}°` }], [A.label], '마주 보는 각은 크기가 같아요'),
        st('곧은 직선(평각)은 180°예요. 아래쪽 반을 보세요.', `${a}° + ${b}° + □ = 180°`, [{ k: 'w', c: A.c, a0: 180, a1: 360, r: 56, col: B, fill: .1, lab: '180°', la: 270, lr: 70 }, { k: 'by', of: Bb, col: G }], [Bb.label], '곧은 직선의 각은 180°'),
        st('남은 □를 구해요.', `□ = 180° − ${a}° − ${b}° = ${ans}°`, [{ k: 'opp', of: K, col: R, lab: `${ans}°`, lr: K.r + 18 }], ['㉠'], ''),
        st('㉠과 □는 마주 보는 각이에요.', `㉠ = □ = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 14 }], ['㉠'], '마주 보는 각은 크기가 같아요')
      ],
      answerStep: { ops: [{ k: 'ring', text: '㉠', col: R }], hl: ['㉠'] }
    };
  };

  /* 36번 직각을 나눈 각 */
  S['2:36'] = ({ fig, ans }) => {
    const [A] = fig.num(), a = fig.val(A), K = fig.unk('㉠');
    return {
      given: [A.label, '직각'], ask: '㉠의 각도',
      steps: [
        st('꼭대기에서 밑변에 수직으로 그은 선과 밑변은 직각이에요.', '직각 = 90°', [{ k: 'w', c: A.c, a0: 0, a1: 90, r: 40, col: B, fill: .1, lab: '90°', la: 125, lr: 58 }], [], '직각은 90°'),
        st(`90° 안에 ${a}°와 ㉠이 들어 있어요.`, `${a}° + ㉠ = 90°`, [{ k: 'by', of: A, col: G, dr: 2 }, { k: 'by', of: K, col: R, dr: 2 }], [A.label, '㉠'], ''),
        st('㉠을 구해요.', `㉠ = 90° − ${a}° = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 16, dr: 2 }], ['㉠'], '')
      ],
      answerStep: { ops: [{ k: 'ring', text: '㉠', col: R }], hl: ['㉠'] }
    };
  };

  /* 49번 삼각형 안의 세 각의 합 */
  S['2:49'] = ({ fig, ans }) => {
    const nums = fig.num().sort((x, y) => x.c[0] - y.c[0]), [P, Q] = nums, p = fig.val(P), q = fig.val(Q);
    const K1 = fig.unk('㉠'), K2 = fig.unk('㉡'), K3 = fig.unk('㉢');
    const tri = fig.poly(0), line = fig.poly(2);          // [B, A, C], [E, D]
    const k1 = 180 - p - q, k23 = 180 - p;
    return {
      given: [P.label, Q.label], ask: '㉠, ㉡, ㉢의 각도의 합',
      steps: [
        st('㉠이 있는 작은 삼각형부터 봐요.', `㉠ = 180° − ${p}° − ${q}° = ${k1}°`, [{ k: 'poly', pts: tri, col: B }, { k: 'by', of: P, col: B }, { k: 'by', of: Q, col: B }, { k: 'by', of: K1, col: R, lab: `${k1}°`, lr: K1.r + 16 }], [P.label, Q.label, '㉠'], '삼각형의 세 각의 합은 180°'),
        st(`㉡, ㉢이 있는 삼각형은 한 각이 ${p}°예요.`, `㉡ + ㉢ = 180° − ${p}° = ${k23}°`, [{ k: 'poly', pts: [line[0], tri[0], line[1]], col: G }, { k: 'by', of: K2, col: G }, { k: 'by', of: K3, col: G }, { k: 't', c: [line[0][0] + (line[1][0] - line[0][0]) * .62, line[0][1] + (line[1][1] - line[0][1]) * .62 + 17], s: `㉡+㉢ = ${k23}°`, col: G, size: 21 }], [P.label, '㉡', '㉢'], '삼각형의 세 각의 합은 180°'),
        st('세 각을 모두 더해요.', `㉠ + ㉡ + ㉢ = ${k1}° + ${k23}° = ${ans}°`, [], ['㉠', '㉡', '㉢'], '')
      ],
      answerStep: { ops: [{ k: 'ring', text: '㉠', col: R }, { k: 'ring', text: '㉡', col: R }, { k: 'ring', text: '㉢', col: R }], hl: ['㉠', '㉡', '㉢'] }
    };
  };

  /* 86번 오목육각형 */
  S['2:86'] = ({ fig, ans }) => {
    const hex = fig.poly(0), K = fig.unk('㉠');
    const near = (c, p) => Math.hypot(c[0] - p[0], c[1] - p[1]);
    const nums = fig.num();
    const refl = nums.slice().sort((x, y) => near(x.c, hex[5]) - near(y.c, hex[5]))[0];
    const rest = nums.filter(x => x !== refl);
    const rv = fig.val(refl), inner = 360 - rv, sum = rest.reduce((s, x) => s + fig.val(x), 0) + inner;
    const labs = rest.map(x => `${fig.val(x)}°`);
    return {
      given: nums.map(x => x.label), ask: '각 ㉠의 각도',
      steps: [
        st('육각형은 삼각형 4개로 나눠져요.', '내각의 합 = 180° × 4 = 720°', [{ k: 'poly', pts: hex, col: B, fill: .08 }], [], '육각형 내각의 합 = 180° × 4'),
        st(`${rv}°가 있는 꼭짓점의 안쪽 각은 한 바퀴에서 뺀 값이에요.`, `360° − ${rv}° = ${inner}°`, [{ k: 'by', of: refl, col: B }, { k: 'comp', of: refl, col: G, lab: `${inner}°`, lr: refl.r + 20, la: 20 }], [refl.label], '한 바퀴는 360°'),
        st('㉠을 뺀 나머지 다섯 각을 모두 더해요.', `${labs.join(' + ')} + ${inner}° = ${sum}°`, rest.map(x => ({ k: 'by', of: x, col: G })), rest.map(x => x.label), ''),
        st('전체 720°에서 빼면 ㉠이에요.', `㉠ = 720° − ${sum}° = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 16 }], ['㉠'], '')
      ],
      answerStep: { ops: [{ k: 'ring', text: '㉠', col: R }], hl: ['㉠'] }
    };
  };

  /* 125번 삼각자 한 쌍 */
  S['2:125'] = ({ fig, ans }) => {
    const big = fig.poly(0), small = fig.poly(1);          // big: [A, Q, C], small: [Q, R, S]
    const [A, Q, C] = big, [, Rp, Sx] = small;
    const X = FM.isect(A, C, Q, Sx), Y = FM.isect(A, C, Q, Rp);
    const nums = fig.num();
    const a60 = nums.find(x => x.label === '60°'), a45 = nums.find(x => x.label === '45°'), aq = nums.find(x => x !== a60 && x !== a45);
    const q = fig.val(aq), K = fig.unk('㉠'), sq = q + 30;
    const wY0 = FM.ang(Y, X), wY1 = FM.ang(Y, Q);
    const y = ((wY1 - wY0 + 360) % 360) <= 180 ? [wY0, wY1] : [wY1, wY0];
    return {
      given: ['60°', `${q}°`, '45°'], ask: '㉠의 각도',
      steps: [
        st('큰 삼각자는 직각삼각형이에요. 오른쪽 아래 각을 구해요.', '90° − 60° = 30°', [{ k: 'poly', pts: big, col: B, fill: .06 }, { k: 'by', of: a60, col: B }, { k: 'w', c: C, a0: FM.ang(C, A), a1: 180, r: 44, col: G, lab: '30°', lr: 60 }], ['60°'], '직각삼각형: 나머지 두 각의 합은 90°'),
        st(`삼각형 한 바깥각은 이웃하지 않는 두 각의 합이에요.`, `${q}° + 30° = ${sq}°`, [{ k: 'by', of: aq, col: B }, { k: 'w', c: Y, a0: y[0], a1: y[1], r: 40, col: G, lab: `${sq}°`, lr: 56 }], [`${q}°`], '바깥각 = 이웃하지 않는 두 각의 합'),
        st('작은 삼각자는 45°가 있는 직각삼각형이에요.', '왼쪽 아래 각 = 45°', [{ k: 'by', of: a45, col: B }, { k: 'w', c: Q, a0: FM.ang(Q, Rp), a1: FM.ang(Q, Sx), r: 52, col: G, lab: '45°', lr: 70 }], ['45°'], '같은 삼각자의 각은 같아요'),
        st('㉠이 있는 삼각형의 세 각의 합은 180°예요.', `㉠ = 180° − 45° − ${sq}° = ${ans}°`, [{ k: 'poly', pts: [Q, X, Y], col: R, fill: .1 }, { k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 16 }], ['㉠'], '삼각형의 세 각의 합은 180°')
      ],
      answerStep: { ops: [{ k: 'ring', text: '㉠', col: R }], hl: ['㉠'] }
    };
  };

  root.AdvisorBoards = {
    build(typeId, question, prompt) {
      const m = String(typeId || '').match(/^4-1i-u(\d+)-p\d+-practice-(\d+)$/);
      if (!m) return null;
      const fn = S[`${m[1]}:${m[2]}`]; if (!fn) return null;
      const svg = prompt.querySelector('svg'); if (!svg) return null;
      try {
        const fig = FM.parse(svg), ans = parseInt(String(question.answer).replace(/[^\d]/g, ''), 10);
        return fn({ fig, ans, question });
      } catch (e) { console.warn('advisor board spec:', typeId, e); return null; }
    }
  };
})(window);
