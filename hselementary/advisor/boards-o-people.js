/* 원문 전용 판서: 일품 4-1 65쪽 Mission 3 앨범(사람 그림).
   책에서 푸는 것처럼 아닌 사람에 ×표를 하고 남은 사람에 ○표를 해 센다(2026-12-08 사용자 지시).
   사람 한 명은 그림에서 머리(검은 원)와 바로 뒤의 몸(path)이다. 머리와 몸의 위치로 머리 방향을 읽는다.
   ○표 수가 저장된 답과 다르면 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, G, R } = root.AdvisorBoardKit;

  const people = svg => [...svg.querySelectorAll('circle')].filter(c => !c.closest('.ad-layer') && c.nextElementSibling?.tagName === 'path').map(c => {
    const head = [+c.getAttribute('cx'), +c.getAttribute('cy')];
    const n = (c.nextElementSibling.getAttribute('d').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    const body = [0, 1].map(k => n.filter((_, i) => i % 2 === k).reduce((a, v) => a + v, 0) / (n.length / 2));
    const dx = body[0] - head[0], dy = body[1] - head[1];
    const facing = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'left' : 'right') : (dy > 0 ? 'up' : 'down');
    return { facing, mid: [head[0] + dx * .75, head[1] + dy * .75] };
  });
  const cross = ({ mid: [x, y] }) => [
    { k: 'l', p: [x - 6.5, y - 6.5], q: [x + 6.5, y + 6.5], col: R, w: 2.2 },
    { k: 'l', p: [x + 6.5, y - 6.5], q: [x - 6.5, y + 6.5], col: R, w: 2.2 }
  ];
  const ring = ({ mid }) => ({ k: 'c', c: mid, r: 11.5, col: G, w: 2.4 });

  ORIG['4-1i-u4-p65-mission-3'] = ({ svg, question }) => {
    const all = people(svg), stay = all.filter(p => p.facing === 'left'), drop = all.filter(p => p.facing !== 'left');
    const answer = Number((String(question.answer).match(/\d+/) || [])[0]);
    if (!drop.length || stay.length !== answer) return null;
    return {
      given: ['오른쪽으로 4번 뒤집기', '시계 방향으로 270°씩 3번 돌리기'], ask: '똑바로 서 있는 사람 수',
      steps: [
        st('같은 쪽으로 4번 뒤집으면 처음 모양 그대로예요.', '4번 뒤집기 = 처음 모양 그대로', [], ['4번'], ''),
        st('270°씩 3번 돌린 것에서 한 바퀴(360°)를 두 번 빼요.', '270° × 3 − 360° × 2 = 90°', [], ['270°', '3번'], '한 바퀴를 돌면 처음 모양이 돼요'),
        st('시계 방향으로 90° 돌려서 바로 서려면, 지금 머리가 왼쪽이어야 해요.', '지금 머리가 왼쪽인 사람만 바로 서요', [], [], ''),
        st('서 있거나, 머리가 오른쪽이거나, 거꾸로인 사람에 ×표 해요.', '아닌 사람은 ×표', drop.flatMap(cross), [], ''),
        st('남은 사람에 ○표 하고 세어요.', `○표를 세면 ${stay.length}명`, stay.map(ring), [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };
})(window);
