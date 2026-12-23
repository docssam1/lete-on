/* 일품 4-1 단원 2 판서 자료 (확인학습 5문항: 33·36·49·86·125 + 각도 계산 예제 10개).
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
      answerStep: { ops: [], hl: ['㉠'] }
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
      answerStep: { ops: [], hl: ['㉠'] }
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
      answerStep: { ops: [], hl: ['㉠', '㉡', '㉢'] }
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
      answerStep: { ops: [], hl: ['㉠'] }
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
      answerStep: { ops: [], hl: ['㉠'] }
    };
  };


  /* ===== 예제 판서 (일품 4-1 단원 2, 각도 계산 예제 10개) =====
     그림의 꼭짓점은 선분·다각형 좌표에서 읽고, 수치는 그림 글자·정답에서 읽어 유사문항에도 같은 판서가 나온다. */
  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const span = (c, p, q) => { const a = FM.ang(c, p), b = FM.ang(c, q); return ((b - a + 360) % 360) <= 180 ? [a, b] : [b, a]; };
  const W = (c, p, q, r, col, lab, lr, x) => { const [a0, a1] = span(c, p, q); return Object.assign({ k: 'w', c, a0, a1, r, col, fill: .1 }, lab ? { lab, lr: lr || r + 16 } : {}, x || {}); };
  const nums = (d) => (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const arcAt = (fig, p) => fig.arcs.filter(a => near(a.c, p) < 2);
  /* 한 점(O)에서 뻗은 반직선: 끝점 가까이 있는 글자(ㄱ, ㄴ …)로 이름을 붙인다 */
  function rayMap(svg, fig) {
    let O = null; const pts = {};
    svg.querySelectorAll('path').forEach(p => {
      if (p.hasAttribute('data-angle')) return;
      const n = nums(p.getAttribute('d') || ''); if (n.length !== 4) return;
      O = O || [n[0], n[1]];
      const e = [n[2], n[3]];
      fig.texts.forEach(t => { if (/^[ㄱ-ㅎ]$/.test(t.s) && t.s !== 'ㅇ' && near([t.x, t.y - 4], e) < 24 && (!pts[t.s] || near([t.x, t.y], e) < near(pts[t.s].t, e))) pts[t.s] = { p: e, t: [t.x, t.y] }; });
    });
    const out = {}; Object.keys(pts).forEach(k => { out[k] = pts[k].p; });
    return { O, P: out };
  }
  const aVal = (fig, a) => fig.val(a);

  /* 예제 1-4 평각을 같은 크기로 나눈 각 */
  S['2:ex1-4'] = ({ fig, ans, prompt }) => {
    const { O, P } = rayMap(prompt.querySelector('svg'), fig);
    const m = prompt.textContent.match(/각 ([ㄱ-ㅎ])ㅇ([ㄱ-ㅎ])의 크기/u); if (!O || !m) return null;
    const L = Object.keys(P).length - 1;                       // 반직선이 L+1개 → L칸
    const u = 180 / L, k = Math.round(ans / u), A = P[m[1]], Bp = P[m[2]];
    const label = `각 ${m[1]}ㅇ${m[2]}`;
    return {
      given: ['평각 180°', `${L}등분`], ask: `${label}의 크기`,
      steps: [
        st('평각은 180°이고, 이것을 크기가 같은 각으로 나눴어요.', `한 칸 = 180° ÷ ${L} = ${u}°`, [{ k: 'w', c: O, a0: 0, a1: 180, r: 56, col: B, fill: .1, lab: '180°', lr: 66, la: 100 }], [`${L}`], '평각 = 180°'),
        st(`${label}은 몇 칸인지 세어요.`, `${k}칸`, [W(O, A, Bp, 48, G)], [], ''),
        st('칸 수만큼 곱해요.', `${u}° × ${k} = ${ans}°`, [W(O, A, Bp, 48, R, `${ans}°`, 30, { la: 90 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 예제 3-1 직각을 나눈 각 */
  S['2:ex3-1'] = ({ fig, ans }) => {
    const tk = fig.texts.find(t => t.s === '㉠'), tn = fig.texts.find(t => /^\d+°$/.test(t.s));
    if (!tk || !tn || fig.arcs.length < 2) return null;
    const c0 = fig.arcs[0].c, dir = FM.ang(c0, [tk.x, tk.y]);
    const gap = x => { const d = Math.abs(((x.start + x.span / 2) - dir + 540) % 360 - 180); return d; };
    const K = fig.arcs.slice().sort((x, y) => gap(x) - gap(y))[0], A = fig.arcs.find(x => x !== K);
    K.label = '㉠'; A.label = tn.s; const a = parseInt(tn.s, 10);
    return {
      given: [A.label, '직각'], ask: '㉠의 각도',
      steps: [
        st('가로선과 세로선이 직각을 이뤄요.', '직각 = 90°', [{ k: 'w', c: K.c, a0: K.start, a1: A.end, r: 50, col: B, fill: .1, lab: '90°', la: 62, lr: 66 }], [], '직각은 90°'),
        st(`90° 안에 ${a}°와 ㉠이 들어 있어요.`, `${a}° + ㉠ = 90°`, [{ k: 'by', of: A, col: G, dr: 2 }, { k: 'by', of: K, col: R, dr: 2 }], ['㉠'], ''),
        st('㉠을 구해요.', `㉠ = 90° − ${a}° = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 26, dr: 2 }], ['㉠'], '')
      ],
      answerStep: { ops: [], hl: ['㉠'] }
    };
  };

  /* 예제 3-2 직각을 나눈 각의 배수 관계 */
  S['2:ex3-2'] = ({ fig, ans, prompt }) => {
    const { O, P } = rayMap(prompt.querySelector('svg'), fig);
    const mm = [...prompt.textContent.matchAll(/(\d+)배/g)].map(x => +x[1]); if (!O || mm.length < 2) return null;
    const [m1, m2] = mm, a = 90 / (m1 - 1), b = 90 - a, c2 = b / m2;
    return {
      given: [`각 ㄱㅇㄷ = 각 ㄴㅇㄷ의 ${m1}배`, `각 ㄷㅇㅁ = 각 ㄷㅇㄹ의 ${m2}배`, '직각'], ask: '각 ㄴㅇㄹ의 크기',
      steps: [
        st('각 ㄱㅇㄷ은 직각(각 ㄱㅇㄴ)과 각 ㄴㅇㄷ을 합한 각이에요.', '각 ㄱㅇㄷ = 90° + 각 ㄴㅇㄷ', [W(O, P['ㄱ'], P['ㄴ'], 34, B, '90°', 50), W(O, P['ㄴ'], P['ㄷ'], 46, G)], [`${m1}배`], ''),
        st(`각 ㄱㅇㄷ이 각 ㄴㅇㄷ의 ${m1}배이니 각 ㄴㅇㄷ의 ${m1 - 1}배가 90°예요.`, `각 ㄴㅇㄷ = 90° ÷ ${m1 - 1} = ${a}°`, [W(O, P['ㄴ'], P['ㄷ'], 46, G, `${a}°`, 62, { size: 17 })], [`${m1}배`], ''),
        st('직각에서 각 ㄴㅇㄷ을 빼면 각 ㄷㅇㅁ이에요.', `각 ㄷㅇㅁ = 90° − ${a}° = ${b}°`, [W(O, P['ㄷ'], P['ㅁ'], 30, B, `${b}°`, 82)], [], ''),
        st(`각 ㄷㅇㅁ이 각 ㄷㅇㄹ의 ${m2}배예요.`, `각 ㄷㅇㄹ = ${b}° ÷ ${m2} = ${c2}°`, [W(O, P['ㄷ'], P['ㄹ'], 58, G, `${c2}°`, 76, { size: 17 })], [`${m2}배`], ''),
        st('각 ㄴㅇㄷ과 각 ㄷㅇㄹ을 더해요.', `각 ㄴㅇㄹ = ${a}° + ${c2}° = ${ans}°`, [W(O, P['ㄴ'], P['ㄹ'], 40, R, `${ans}°`, 30, { la: 60 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 예제 3-4 네 직선이 한 점에서 만날 때 */
  S['2:ex3-4'] = ({ fig, ans }) => {
    const tk = fig.texts.find(t => t.s === '가'); if (!tk || fig.arcs.length < 4) return null;
    const bySize = fig.arcs.slice().sort((x, y) => y.r - x.r), big = bySize[0];
    const rest = bySize.slice(1), flat = rest.slice().sort((x, y) => y.span - x.span)[0];
    const two = rest.filter(x => x !== flat), dir = FM.ang(big.c, [tk.x, tk.y]);
    const gap = x => Math.abs(((x.start + x.span / 2) - dir + 540) % 360 - 180);
    const K = two.slice().sort((x, y) => gap(x) - gap(y))[0], low = two.find(x => x !== K);
    const c = K.c, f = Math.round(flat.span), b = Math.round(big.span), l = Math.round(low.span), r40 = 180 - f;
    flat.label = `${f}°`; big.label = `${b}°`; low.label = `${l}°`; K.label = '가';
    return {
      given: [flat.label, big.label, low.label], ask: '각 가의 크기',
      steps: [
        st('직선 위의 각은 180°예요. 오른쪽 끝 각을 구해요.', `180° − ${f}° = ${r40}°`, [{ k: 'by', of: flat, col: B, dr: 4 }, { k: 'w', c, a0: 0, a1: r40, r: 50, col: G, fill: .1, lab: `${r40}°`, lr: 64, la: r40 / 2 }], [], '직선(평각)은 180°'),
        st(`${l}°와 마주 보는 각도 ${l}°예요.`, `맞꼭지각 = ${l}°`, [{ k: 'by', of: low, col: B }, { k: 'opp', of: low, col: G, lab: `${l}°`, lr: low.r + 62 }], [], '맞꼭지각은 크기가 같아요'),
        st(`${b}°는 ${r40}°, ${l}°, 가를 합한 각이에요.`, `${r40}° + ${l}° + 가 = ${b}°`, [{ k: 'by', of: big, col: B, dr: 4 }, { k: 'by', of: K, col: R }], ['가'], ''),
        st('가를 구해요.', `가 = ${b}° − ${r40}° − ${l}° = ${ans}°`, [{ k: 'opp', of: K, col: R, lab: `${ans}°`, lr: K.r + 40 }], ['가'], '')
      ],
      answerStep: { ops: [], hl: ['가'] }
    };
  };

  /* 예제 4-1 삼각형 안의 각과 평각 */
  S['2:ex4-1'] = ({ fig, ans, prompt }) => {
    const [G0, Nn, Dd, Mm, Rr] = fig.poly(0);                  // ㄱ ㄴ ㄷ ㅁ ㄹ
    const aM = arcAt(fig, Mm).find(x => /°/.test(x.label)), aD = arcAt(fig, Dd).find(x => /°/.test(x.label)), K = arcAt(fig, Rr)[0];
    if (!aM || !aD || !K) return null;
    const p = fig.val(aM), q = fig.val(aD), s = 180 - p, t = 180 - s - q;
    return {
      given: [aM.label, aD.label], ask: '각 ㄱㄹㅁ의 크기',
      steps: [
        st('각 ㄴㅁㄹ과 각 ㄹㅁㄷ을 합하면 직선(180°)이에요.', `각 ㄹㅁㄷ = 180° − ${p}° = ${s}°`, [{ k: 'by', of: aM, col: B }, W(Mm, Rr, Dd, 34, G, `${s}°`, 52)], [], '직선(평각)은 180°'),
        st('삼각형 ㄹㅁㄷ의 세 각의 합은 180°예요.', `각 ㅁㄹㄷ = 180° − ${s}° − ${q}° = ${t}°`, [{ k: 'poly', pts: [Rr, Mm, Dd], col: G }, { k: 'by', of: aD, col: B }, W(Rr, Mm, Dd, 30, R, `${t}°`, 46)], [], '삼각형의 세 각의 합은 180°'),
        st('점 ㄱ, ㄹ, ㄷ은 한 직선 위에 있어요.', `각 ㄱㄹㅁ = 180° − ${t}° = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 22, dr: 2 }], [], '직선(평각)은 180°')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 예제 4-2 삼각형 안의 여러 각 */
  S['2:ex4-2'] = ({ fig, ans }) => {
    const [G0, Nn, Dd, , Mm, , Rr] = fig.poly(0);              // ㄱ ㄴ ㄷ ㄴ ㅁ ㄱ ㄹ
    const aN = arcAt(fig, Nn)[0], aM = arcAt(fig, Mm)[0], aD = arcAt(fig, Dd)[0];
    const aG = arcAt(fig, G0), aG1 = aG.find(x => /°/.test(x.label)), K = aG.find(x => x !== aG1);
    if (!aN || !aM || !aD || !aG1 || !K) return null;
    const x = fig.val(aN), m = fig.val(aM), d = fig.val(aD), g = fig.val(aG1);
    const y = 180 - m - d, z = x + y, w = 180 - z - d;
    return {
      given: [aN.label, aM.label, aD.label, aG1.label], ask: '각 ㄴㄱㄹ의 크기',
      steps: [
        st('삼각형 ㄴㅁㄷ의 세 각의 합은 180°예요.', `각 ㅁㄴㄷ = 180° − ${m}° − ${d}° = ${y}°`, [{ k: 'poly', pts: [Nn, Mm, Dd], col: B }, { k: 'by', of: aM, col: B }, { k: 'by', of: aD, col: B }, W(Nn, Dd, Mm, 70, G, `${y}°`, 92)], [], '삼각형의 세 각의 합은 180°'),
        st(`각 ㄱㄴㄷ은 ${x}°와 ${y}°를 합한 각이에요.`, `각 ㄱㄴㄷ = ${x}° + ${y}° = ${z}°`, [{ k: 'by', of: aN, col: B }, W(Nn, Dd, G0, 56, R, `${z}°`, 120, { la: 28 })], [], ''),
        st('삼각형 ㄱㄴㄷ의 세 각의 합은 180°예요.', `각 ㄴㄱㄷ = 180° − ${z}° − ${d}° = ${w}°`, [{ k: 'poly', pts: [G0, Nn, Dd], col: G, fill: .06 }, W(G0, Nn, Dd, 56, G, `${w}°`, 64)], [], '삼각형의 세 각의 합은 180°'),
        st(`${g}°를 빼면 각 ㄴㄱㄹ이에요.`, `각 ㄴㄱㄹ = ${w}° − ${g}° = ${ans}°`, [{ k: 'by', of: aG1, col: B }, { k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 18 }], [`${g}°`], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 예제 4-3 큰 삼각형과 안쪽 삼각형의 밑각 */
  S['2:ex4-3'] = ({ fig, ans }) => {
    const [Bl, Ap, Br, , ap] = fig.poly(0);
    const A1 = arcAt(fig, Ap)[0], A2 = arcAt(fig, ap)[0], K1 = fig.unk('㉠'), K2 = fig.unk('㉡');
    if (!A1 || !A2 || !K1 || !K2) return null;
    const numNear = p => { const t = fig.texts.filter(x => /^\d+°$/.test(x.s)).sort((x, y) => near([x.x, x.y], p) - near([y.x, y.y], p))[0]; return t && parseInt(t.s, 10); };
    const a = numNear(Ap), b = numNear(ap), s1 = 180 - a, s2 = 180 - b;
    A1.label = `${a}°`; A2.label = `${b}°`;
    const mid = (Bl[0] + Br[0]) / 2;
    return {
      given: [`${a}°`, `${b}°`], ask: '㉠과 ㉡의 합',
      steps: [
        st(`큰 삼각형의 꼭짓각이 ${a}°이니 두 밑각의 합을 구해요.`, `${a}° + (두 밑각) = 180° → ${s1}°`, [{ k: 'poly', pts: [Bl, Ap, Br], col: B, fill: .05 }, { k: 'by', of: A1, col: B }, { k: 't', c: [mid, Bl[1] - 52], s: `${s1}°`, col: B, size: 22 }], [], '삼각형의 세 각의 합은 180°'),
        st(`안쪽 삼각형의 꼭짓각이 ${b}°이니 두 밑각의 합을 구해요.`, `${b}° + (두 밑각) = 180° → ${s2}°`, [{ k: 'poly', pts: [Bl, ap, Br], col: G, fill: .05 }, { k: 'by', of: A2, col: G }, { k: 't', c: [mid, Bl[1] - 18], s: `${s2}°`, col: G, size: 22 }], [], '삼각형의 세 각의 합은 180°'),
        st('㉠과 ㉡은 큰 삼각형 밑각에서 안쪽 삼각형 밑각을 뺀 각이에요.', `㉠ + ㉡ = ${s1}° − ${s2}° = ${ans}°`, [{ k: 'by', of: K1, col: R, dr: 2 }, { k: 'by', of: K2, col: R, dr: 2 }], ['㉠', '㉡'], '')
      ],
      answerStep: { ops: [], hl: ['㉠', '㉡'] }
    };
  };

  /* 예제 4-4 각의 이등분선이 만든 삼각형의 꼭짓각 */
  S['2:ex4-4'] = ({ fig, ans }) => {
    const [Nn, G0, Dd, , Rr] = fig.poly(0);                    // ㄴ ㄱ ㄷ ㄴ ㄹ ㄷ
    const apex = 2 * (ans - 90), h = (180 - apex) / 2, half = h / 2;   // 각 ㄴㄹㄷ = 90° + 꼭짓각 ÷ 2
    const Rr2 = fig.poly(0)[4], K = arcAt(fig, Rr2)[0]; if (!K) return null;
    return {
      given: [apex === 90 ? '직각' : `${apex}°`, '두 밑각을 이등분'], ask: '각 ㄴㄹㄷ의 크기',
      steps: [
        st(`삼각형 ㄱㄴㄷ의 세 각의 합은 180°예요. 두 밑각의 합을 구해요.`, `밑각의 합 = 180° − ${apex}° = ${2 * h}°`, [{ k: 'poly', pts: [Nn, G0, Dd], col: B, fill: .05 }, W(G0, Nn, Dd, 34, B, apex < 100 ? `${apex}°` : '', 40), W(Nn, Dd, G0, 40, B), W(Dd, Nn, G0, 40, B), { k: 't', c: [Nn[0] + 8, Nn[1] - 56], s: `합 ${2 * h}°`, col: B, size: 19 }], [], '삼각형의 세 각의 합은 180°'),
        st('ㄴ, ㄷ에서 그은 선이 밑각을 이등분해요. 삼각형 ㄴㄹㄷ의 두 밑각은 그 절반이에요.', `${2 * h}° ÷ 2 = ${h}°`, [{ k: 'poly', pts: [Nn, Rr2, Dd], col: G, fill: .08 }, W(Nn, Dd, Rr2, 56, G), W(Dd, Nn, Rr2, 56, G), { k: 't', c: [Dd[0] - 8, Dd[1] - 56], s: `합 ${h}°`, col: G, size: 19 }], [], '이등분하면 크기가 반이에요'),
        st('삼각형 ㄴㄹㄷ의 세 각의 합은 180°예요.', `각 ㄴㄹㄷ = 180° − ${h}° = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 20, dr: 2 }], [], '삼각형의 세 각의 합은 180°')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 예제 8-1 겹친 삼각자의 바깥각 */
  S['2:ex8-1'] = ({ fig, ans, prompt }) => {
    const svg = prompt.querySelector('svg'), pg = [...svg.querySelectorAll('polygon')].map(p => nums(p.getAttribute('points')));
    if (pg.length < 2) return null;
    const A = [pg[0][0], pg[0][1]], Pp = [pg[1][0], pg[1][1]], Q = [pg[1][2], pg[1][3]], Rp = [pg[1][4], pg[1][5]];
    const X = FM.isect(A, Q, Pp, Rp), K = fig.unk('㉠'); if (!K) return null;
    const fort = fig.arcs.filter(a => /°/.test(a.label) && near(a.c, Pp) < 2)[0];
    return {
      given: ['삼각자 한 쌍', '30°', '45°'], ask: '㉠의 크기',
      steps: [
        st('겹쳐서 생긴 작은 삼각형을 봐요. 왼쪽 각은 45°예요.', '왼쪽 각 = 45°', [{ k: 'poly', pts: [Pp, Q, X], col: B, fill: .1 }, ...(fort ? [{ k: 'by', of: fort, col: B, dr: 3 }] : [])], ['45°'], '삼각자의 각은 정해져 있어요'),
        st('아랫꼭짓점에서 큰 삼각자 60° 안에 30°가 들어 있어요.', '두 변 사이의 각 = 60° − 30° = 30°', [W(Q, X, Pp, 30, G)], [], ''),
        st('작은 삼각형의 세 각의 합은 180°예요.', '나머지 안쪽 각 = 180° − 45° − 30° = 105°', [W(X, Q, Pp, 22, R)], [], '삼각형의 세 각의 합은 180°'),
        st('㉠은 105°의 바깥각이에요. 직선은 180°예요.', `㉠ = 180° − 105° = ${ans}°`, [{ k: 'by', of: K, col: R, lab: `${ans}°`, lr: K.r + 24, dr: 2 }], ['㉠'], '직선(평각)은 180°')
      ],
      answerStep: { ops: [], hl: ['㉠'] }
    };
  };

  /* 예제 8-2 삼각자를 돌린 각 */
  S['2:ex8-2'] = ({ fig, ans, prompt }) => {
    const svg = prompt.querySelector('svg'), pg = [...svg.querySelectorAll('polygon')].map(p => nums(p.getAttribute('points')));
    if (pg.length < 2) return null;
    const Gp = [pg[0][0], pg[0][1]], Nn = [pg[0][2], pg[0][3]], D = [pg[0][4], pg[0][5]], Rp = [pg[1][0], pg[1][1]];
    const turn = +(prompt.textContent.match(/(\d+)°\s*돌렸/u) || [])[1]; if (!turn) return null;
    const first = 180 - 90 - 30;
    return {
      given: ['꼭짓점 ㄷ 고정', `${turn}° 돌림`, '30°'], ask: '각 ㄴㄷㄹ의 크기',
      steps: [
        st('처음 삼각자의 세 각의 합은 180°예요.', `각 ㄴㄷㄱ = 180° − 90° − 30° = ${first}°`, [{ k: 'poly', pts: [Gp, Nn, D], col: B, fill: .06 }, W(D, Nn, Gp, 26, B, `${first}°`, 38, { size: 13, la: 160 })], ['30°'], '삼각형의 세 각의 합은 180°'),
        st(`ㄷ을 중심으로 ㄱ이 ㄹ까지 ${turn}° 움직였어요.`, `각 ㄱㄷㄹ = ${turn}°`, [W(D, Gp, Rp, 36, G, `${turn}°`, 48, { size: 13, la: 98 })], [`${turn}°`], ''),
        st('두 각을 더해요.', `각 ㄴㄷㄹ = ${first}° + ${turn}° = ${ans}°`, [W(D, Nn, Rp, 46, R, `${ans}°`, 60, { size: 14, la: 140 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 4-1 평면도형의 이동: ㉠ 무늬 띠(실력 50쪽 예제 3-4, 심화 50쪽 예제 3-3). 2026-12-08 원장 지시: 그림에 직사각형을 표시하며 푼다.
     띠 그림은 모두 viewBox 440×86, 조각 너비 48, 가운데 줄 y 30~56이다. ㉠의 모양은 두 조각의 방향까지 같은 것만 센다. */
  const PATTERN = new Set(['4-1s-u4-t27', '4-1-u4-t3-4']);
  function patternStrip({ prompt, ans }) {
    const svg = prompt.querySelector('svg'); if (!svg || svg.getAttribute('viewBox') !== '0 0 440 86') return null;
    const target = +(prompt.textContent.match(/(\d+)개가 될 때/u) || [])[1]; if (!target || ans !== 4 * target - 2) return null;
    const shape = svg.querySelector('ellipse') ? '둥근 모양' : '직사각형';
    const box = (x, col, w) => ({ k: 'poly', pts: [[x, 30], [x + (w || 48), 30], [x + (w || 48), 56], [x, 56]], col, fill: .16 });
    const lab = (x, s, col, size) => ({ k: 't', c: [x, 69], s, col, size: size || 13 });
    const cuts = Array.from({ length: 8 }, (_, i) => ({ k: 'l', p: [52 + 48 * i, 4], q: [52 + 48 * i, 82], col: B, w: 1.6 }));
    const numbers = Array.from({ length: 9 }, (_, i) => ({ k: 't', c: [28 + 48 * i, 11], s: String(i + 1), col: B, size: 12 }));
    const same = [box(28, G), box(220, G), box(412, G, 24)];
    const cross = x => [{ k: 'l', p: [x + 6, 33], q: [x + 42, 53], col: R, w: 3 }, { k: 'l', p: [x + 42, 33], q: [x + 6, 53], col: R, w: 3 }];
    return {
      given: ['9번 이어 붙인 무늬', `㉠의 모양 ${target}개`], ask: '이어 붙여야 하는 모양의 수',
      steps: [
        st('무늬를 너비가 같은 9칸으로 나눠요. 첫 칸의 모양을 180° 돌리기와 좌우 뒤집기를 번갈아 하며 붙였어요.', '9칸 · 180° 돌리기 ↔ 좌우 뒤집기', [...cuts, ...numbers], [], '모양의 방향은 4개마다 되풀이돼요'),
        st(`㉠의 ${shape}은 1번째와 2번째 모양이 만나 생겨요.`, '첫째 ㉠ → 2번째까지', [box(28, G), lab(52, '2번째', G)], ['㉠'], ''),
        st('방향까지 같은 곳은 4칸 뒤예요. 5번째와 6번째가 만나는 곳, 그다음은 9번째와 10번째가 만나는 곳이에요.', '2번째, 6번째, 10번째, …', [box(220, G), lab(244, '6번째', G), box(412, G, 24), lab(418, '10번째', G, 12)], [], '4개마다 1개씩 생겨요'),
        st(`${target}번째 ㉠의 모양이 생길 때까지 붙여요.`, `4 × ${target - 1} + 2 = ${ans}(개)`, [], [`${target}개`], ''),
        st(`※ 잘못 생각한 예: ✕ 한 곳도 가운데 줄이지만 두 모양의 방향이 ㉠과 달라요. 모두 세어 2 × ${target} = ${2 * target}(개)라고 하면 틀려요.`, '', [...cross(124), ...cross(316)], [], '방향이 다르면 ㉠의 모양이 아니에요')
      ],
      answerStep: { ops: same, hl: [] }
    };
  }

  /* 확인 7: 풀이가 부르는 번호 ①~⑧을 반직선 끝에 적는다(오른쪽 가로에서 시계 반대 방향) */
  function rayNumbers({ prompt, question }) {
    const svg = prompt.querySelector('svg'); if (!svg || svg.getAttribute('viewBox') !== '0 0 250 220') return null;
    const rays = [...svg.querySelectorAll('line')].map(l => [+l.getAttribute('x2') - 125, 105 - l.getAttribute('y2')]);
    const lines = String(question.solution).split(/<br\s*\/?>/u);
    const count = lines.map(x => (x.match(/로 (\d+)개$/u) || [])[1]).filter(Boolean).map(Number);
    if (rays.length !== 8 || lines.length !== 5 || count.length !== 2) return null;
    const ops = rays.map(([x, y], i) => { const d = Math.hypot(x, y); return { k: 't', c: [125 + x / d * 95, 105 - y / d * 95], s: '①②③④⑤⑥⑦⑧'[i], col: B, size: 15 }; });
    const eq = ['① → ⑧ (시계 반대 방향)', '직각 < 둔각 < 180°', `①~④ → ${count[0]}개`, `⑤~⑧ → ${count[1]}개`, `${count[0]} + ${count[1]} = ${count[0] + count[1]}(개)`];
    return { given: ['한 점에서 뻗은 반직선 8개'], ask: '크고 작은 둔각의 수', steps: lines.map((say, i) => st(say, eq[i], i ? [] : ops, [], '')), answerStep: { ops: [], hl: [] } };
  }

  /* 실력 4-1 2단원 각도. 그림의 각 호·점 글자를 읽어 원문·유사문제에 같은 판서를 만든다. 값이 맞지 않으면 만들지 않는다 */
  const SIL = {};
  /* 그림은 각도를 실제 크기로 그렸다. 겹친 호의 이름표는 「가장 가까운 글자」가 아니라 호의 크기로 짝짓는다 */
  const relabel = fig => {
    const used = new Set(), mid = a => { const m = (a.start + a.span / 2) * Math.PI / 180; return [a.c[0] + a.r * Math.cos(m), a.c[1] - a.r * Math.sin(m)]; };
    const dist = (a, t) => { const m = mid(a); return Math.hypot(t.x - m[0], t.y - m[1]); };
    const take = (t, pool) => { const a = pool.filter(x => !used.has(x)).sort((x, y) => dist(x, t) - dist(y, t))[0]; if (a) { used.add(a); a.label = t.s; a.text = t; } };
    fig.arcs.forEach(a => { a.label = ''; a.text = null; });
    fig.texts.filter(t => /^\d+°$/.test(t.s)).forEach(t => take(t, fig.arcs.filter(a => Math.abs(a.span - parseInt(t.s, 10)) <= 1)));
    fig.texts.filter(t => /^(가|[㉠-㉿])$/u.test(t.s)).forEach(t => take(t, fig.arcs));
    return fig;
  };
  const dirOf = (fig, c, s) => { const t = fig.texts.find(x => x.s === s); return t ? (Math.atan2(c[1] - t.y, t.x - c[0]) * 180 / Math.PI + 360) % 360 : null; };
  const between = (c, p, q, col, lab, r, lr) => { const ccw = (q - p + 360) % 360 <= 180, a0 = ccw ? p : q, a1 = ccw ? q : p; return { k: 'w', c, a0, a1, col, lab, r: r || 30, lr, size: 15 }; };
  const close = (x, y) => Math.abs(x - y) <= 2;

  /* 네 직선: 평각 → 맞꼭지각 → 아래쪽 큰 각 나누기 */
  SIL.t16 = ({ fig, ans }) => {
    const nums = fig.num(), R0 = nums.find(a => fig.val(a) > 90 && close((a.start + 2) % 360, 2)), L = nums.find(a => fig.val(a) > 90 && a !== R0 && close((a.start + a.span) % 360, 180));
    const C = nums.find(a => a !== R0 && a !== L), K = fig.unk('가'); if (!R0 || !L || !C || !K) return null;
    const a = fig.val(L), b = fig.val(R0), c = fig.val(C), x = 180 - a; if (b - x - c !== ans) return null;
    return {
      given: [L.label, R0.label, C.label], ask: '각 가의 크기',
      steps: [
        st(`${a}°인 각 옆의 각을 구해요.`, `180° − ${a}° = ${x}°`, [{ k: 'by', of: L, col: B, dr: 0 }, { k: 'w', c: L.c, a0: 0, a1: x, r: 42, col: G, lab: `${x}°`, lr: 29, size: 13 }], [L.label], '곧은 직선의 각은 180°'),
        st(`${x}°와 마주 보는 각은 왼쪽 아래에 있어요.`, `맞꼭지각 = ${x}°`, [{ k: 'w', c: L.c, a0: 180, a1: 180 + x, r: 24, col: G, lab: `${x}°`, lr: 44, size: 14 }], [], '맞꼭지각은 크기가 같아요'),
        st(`${b}°와 마주 보는 각은 아래쪽에 있어요.`, `맞꼭지각 = ${b}°`, [{ k: 'opp', of: R0, col: B, dr: 4, fill: .08, lab: `${b}°`, la: 180 + b * .55, lr: R0.r + 18, size: 15 }], [R0.label], '맞꼭지각은 크기가 같아요'),
        st(`아래의 ${b}°는 ${x}°, ${c}°, 각 가로 나뉘어요.`, `가 = ${b}° − ${x}° − ${c}° = ${ans}°`, [{ k: 'by', of: C, col: G, dr: 0 }, { k: 'by', of: K, col: R, dr: 0, lab: `${ans}°`, lr: K.r + 34, size: 16 }], [C.label, '가'], '')
      ],
      answerStep: { ops: [], hl: ['가'] }
    };
  };

  /* 직선 위의 네 각, 하나가 다른 하나의 n배 */
  SIL.t19 = ({ fig, ans, prompt }) => {
    const [P, Q] = fig.num(), n = +(prompt.textContent.match(/크기의 (\d+)배/u) || [])[1]; if (!P || !Q || !n) return null;
    const c = P.c, g = dirOf(fig, c, 'ㄱ'), d = dirOf(fig, c, 'ㄴ'), e = dirOf(fig, c, 'ㄷ'); if (g === null || d === null || e === null) return null;
    const a = fig.val(P), b = fig.val(Q), rest = 180 - a - b; if (rest / (n + 1) !== ans) return null;
    return {
      given: [P.label, Q.label, `${n}배`], ask: '각 ㄱㄹㄴ의 크기',
      steps: [
        st(`각 ㄱㄹㄴ을 □라 하면 각 ㄴㄹㄷ은 □의 ${n}배예요.`, `각 ㄴㄹㄷ = ${n} × □`, [between(c, g, d, R, '□', 46, 62), between(c, d, e, G, `${n}×□`, 36, 58)], [`${n}배`], ''),
        st('곧은 직선 위의 각을 모두 더하면 180°예요.', `${a}° + □ + ${n} × □ + ${b}° = 180°`, [{ k: 'by', of: P, col: B, dr: 0 }, { k: 'by', of: Q, col: B, dr: 0 }], [P.label, Q.label], '곧은 직선의 각은 180°'),
        st('□가 있는 것만 남겨요.', `${n + 1} × □ = 180° − ${a}° − ${b}° = ${rest}°`, [], [], ''),
        st('□를 구해요.', `□ = ${rest}° ÷ ${n + 1} = ${ans}°`, [between(c, g, d, R, `${ans}°`, 74, 90)], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 두 직선과 반직선: 평각·맞꼭지각으로 ㉮, ㉯ */
  SIL.t21 = ({ fig, ans }) => {
    const [A, Z] = fig.num().sort((x, y) => fig.val(x) - fig.val(y)), K = fig.unk('㉮'), M = fig.unk('㉯'); if (!A || !Z || !K || !M) return null;
    const a = fig.val(A), b = fig.val(Z), m = 180 - a, n = b - a; if (Math.abs(m - n) !== ans || !close(K.span, m) || !close(M.span, n)) return null;
    return {
      given: [A.label, Z.label], ask: '㉮와 ㉯의 차',
      steps: [
        st(`㉮와 ${a}°는 곧은 직선 위에 이웃해 있어요.`, `㉮ = 180° − ${a}° = ${m}°`, [{ k: 'by', of: A, col: B, dr: 0 }, { k: 'by', of: K, col: R, dr: 0, lab: `${m}°`, size: 15 }], [A.label, '㉮'], '곧은 직선의 각은 180°'),
        st(`${a}°와 마주 보는 각을 찾아요.`, `맞꼭지각 = ${a}°`, [{ k: 'opp', of: A, col: G, dr: 6, lab: `${a}°`, lr: A.r + 56, size: 14 }], [A.label], '맞꼭지각은 크기가 같아요'),
        st(`${b}°에서 ${a}°를 빼면 ㉯예요.`, `㉯ = ${b}° − ${a}° = ${n}°`, [{ k: 'by', of: Z, col: B, dr: 4, fill: .08 }, { k: 'by', of: M, col: R, dr: 0, lab: `${n}°`, size: 15 }], [Z.label, '㉯'], ''),
        st('두 각의 차를 구해요.', `${Math.max(m, n)}° − ${Math.min(m, n)}° = ${ans}°`, [], ['㉮', '㉯'], '')
      ],
      answerStep: { ops: [], hl: ['㉮', '㉯'] }
    };
  };

  /* 각 ㄴㅇㄹ이 주어진 두 직선: 두 각의 차 */
  SIL.t22 = ({ fig, ans }) => {
    const [A] = fig.num(); if (!A) return null;
    const c = A.c, [g, n, d, r] = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'].map(s => dirOf(fig, c, s)), T = fig.val(A); if ([g, n, d, r].includes(null) || 180 - T !== ans) return null;
    return {
      given: [A.label], ask: '각 ㄱㅇㄴ과 각 ㄷㅇㄹ의 차',
      steps: [
        st('각 ㄱㅇㄴ을 □라 해요.', '각 ㄱㅇㄴ = □', [between(c, g, n, B, '□', 28, 44)], [], ''),
        st('직선 ㄱㄷ은 180°예요.', '각 ㄴㅇㄷ = 180° − □', [between(c, n, d, G, '180°−□', 40, 70)], [], '곧은 직선의 각은 180°'),
        st(`${T}°에서 각 ㄴㅇㄷ을 빼면 각 ㄷㅇㄹ이에요.`, `각 ㄷㅇㄹ = ${T}° − (180° − □) = □ − ${ans}°`, [between(c, d, r, R, `□−${ans}°`, 52, 82)], [A.label], ''),
        st(`각 ㄷㅇㄹ은 □보다 ${ans}° 작아요.`, `각 ㄱㅇㄴ − 각 ㄷㅇㄹ = ${ans}°`, [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  const SPECS = root.AdvisorBoardSpecs = root.AdvisorBoardSpecs || {};
  root.AdvisorBoardKit = { st, B, G, R, FM, relabel, between, dirOf, close };
  /* 2026-12-08 원장 「원문만 판서야」: 새로 만드는 판서는 여기에 등록한다. 유사문제(practice)에는 붙이지 않는다 */
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const registered = (typeId, question, prompt, opts) => {
    const fn = (!(opts && opts.practice) && ORIG[typeId]) || SPECS[typeId] || (SPECS.fallback && SPECS.fallback(typeId)), svg = fn && prompt.querySelector('svg'); if (!fn || (!svg && !fn.textOnly)) return null;   // textOnly: 그림 없이 글 보기에만 표시
    try { return fn({ fig: svg ? relabel(FM.parse(svg)) : null, svg, ans: parseInt(String(question.answer).replace(/<[^>]*>/g, '').replace(/[^\d]/g, ''), 10), question, prompt }) || null; }
    catch (e) { console.warn('advisor board spec:', typeId, e); return null; }
  };

  root.AdvisorBoards = {
    build(typeId, question, prompt, opts) {
      const id = String(typeId || '');
      const originalSpec = (!(opts && opts.practice) && ORIG[id]) ? registered(id, question, prompt, opts) : null;
      if (originalSpec) return originalSpec;
      if (PATTERN.has(id)) return patternStrip({ prompt, ans: parseInt((String(question.answer).match(/(\d+)\s*개?\s*$/u) || [])[1], 10) });
      if (id === '4-1s-u2-practice-7-original') return rayNumbers({ prompt, question });
      const sil = SIL[(id.match(/^4-1s-u2-(t\d+)$/) || [])[1]];
      if (sil) {
        const svg = prompt.querySelector('svg'); if (!svg) return null;
        try { return sil({ fig: relabel(FM.parse(svg)), ans: parseInt(String(question.answer).replace(/[^\d]/g, ''), 10), question, prompt }); }
        catch (e) { console.warn('advisor board spec:', typeId, e); return null; }
      }
      const m = id.match(/^4-1i-u(\d+)-p\d+-practice-(\d+)$/), e = id.match(/^4-1i-u(\d+)-p\d+-example-(\d+-\d+)$/);
      const fn = m ? S[`${m[1]}:${m[2]}`] : e ? S[`${e[1]}:ex${e[2]}`] : null; if (!fn) return registered(id, question, prompt, opts);
      const svg = prompt.querySelector('svg'); if (!svg) return null;
      try {
        const fig = FM.parse(svg), ans = parseInt(String(question.answer).replace(/[^\d]/g, ''), 10);
        return fn({ fig, ans, question, prompt });
      } catch (e) { console.warn('advisor board spec:', typeId, e); return null; }
    }
  };
})(window);
