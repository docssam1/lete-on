/* 원문 전용 판서: 4-1 심화 3단원 t1~t3(32~37쪽) 교재 원문(question-bank/source-4-1-simhwa-originals-u3a.js).
   그림이 있는 문항은 t2-4(예제 2-3, 묶음 표시가 있는 곱셈식) 하나다. 나머지는 글·계산 문제라 판서가 없다.
   원문 그림에만 있는 data-sim-pts(점 좌표)를 읽는다. 원문 그림이 아니거나 저장 답이 다르면 앞서 등록된 판서에 맡긴다. */
(function (root) {
  "use strict";
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R } = root.AdvisorBoardKit;
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 13 });
  const L = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.4 });

  const ID = '4-1-u3-t2-4';
  const before = ORIG[ID];
  ORIG[ID] = args => {
    const raw = args.svg.getAttribute('data-sim-pts');
    if (!raw) return before ? before(args) : null;
    if (String(args.question.answer) !== '9') return null;
    const { A, B: b, C, D } = JSON.parse(raw);
    const left = (A[0] + b[0]) / 2, right = (C[0] + D[0]) / 2;
    const under = (p, q, col) => L([p[0] - 9, p[1] + 5], [q[0] + 9, q[1] + 5], col);
    return {
      given: ['일의 자리 수'], ask: '곱의 일의 자리 수',
      answerStep: { ops: [], hl: [] },
      steps: [
        st('앞의 묶음은 일의 자리 수만 보면 3을 23번 곱하는 것과 같아요.', '3, 9, 7, 1이 되풀이', [under(A, b, B)], ['일의 자리 수'], '곱의 일의 자리 수는 일의 자리끼리의 곱으로 정해져요'),
        st('23번째는 4개씩 5묶음 뒤의 세 번째예요.', '23 ÷ 4 = 5 … 3 → 7', [under(A, b, B), T([left, b[1] + 22], '일의 자리 7', B)], [], ''),
        st('뒤의 묶음은 7을 37번 곱하는 것과 같아요.', '7, 9, 3, 1이 되풀이', [under(C, D, G)], [], ''),
        st('37번째는 4개씩 9묶음 뒤의 첫 번째예요.', '37 ÷ 4 = 9 … 1 → 7', [under(C, D, G), T([right, D[1] + 22], '일의 자리 7', G)], [], ''),
        st('두 묶음의 일의 자리 수를 곱해요.', '7 × 7 = 49 → 9', [T([(b[0] + C[0]) / 2, b[1] + 22], '9', R, 17)], [], '')
      ]
    };
  };
})(window);
