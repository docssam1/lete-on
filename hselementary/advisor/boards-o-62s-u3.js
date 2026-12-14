/* 원문 전용 판서: 6-2 실력 3단원 pending 그림 유형.
   원문 SVG 구조·저장 정답을 확인하고, 계산 결과가 맞을 때만 등록한다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const compact = value => String(value ?? '').normalize('NFKC').replace(/[\s,]/gu, '');
  const plain = prompt => compact(prompt?.textContent);
  const label = (c, s, col = G, size = 10) => ({ k: 't', c, s, col, size });

  /* 예제 2-1: 첫째부터 다섯째 모양의 개수와 늘어나는 수를 읽는다. */
  ORIG['6-2s-u3-t13'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 820 220"]');
    const groups = [...(svg?.children || [])].filter(node => node.tagName.toLowerCase() === 'g');
    const names = ['첫째', '둘째', '셋째', '넷째', '다섯째'];
    const counts = [1, 3, 6, 10, 15];
    if (!svg || compact(question?.answer) !== '21개' || !plain(prompt).includes(compact('여섯 번째 모양')) ||
        groups.length !== 5 || svg.children.length !== 6 || svg.lastElementChild?.textContent.trim() !== '…') return null;
    const offsets = groups.map((group, index) => {
      const value = (group.getAttribute('transform') || '').match(/translate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+))?\s*\)/u);
      const name = group.querySelector('text')?.textContent.trim();
      return value && name === names[index] && Number(value[2] || 0) === 0 ? Number(value[1]) : NaN;
    });
    if (offsets.some((value, index) => !Number.isFinite(value) || value !== index * 156)) return null;
    const cubeCounts = groups.map(group => group.querySelectorAll('[data-cube="true"]').length);
    if (cubeCounts.join(',') !== counts.join(',')) return null;
    const bounds = groups.map(group => {
      const boxes = [...group.querySelectorAll('[data-cube="true"]')].map(cube => cube.getBBox());
      if (!boxes.length) return null;
      return {
        x: Math.min(...boxes.map(box => box.x)),
        y: Math.min(...boxes.map(box => box.y)),
        right: Math.max(...boxes.map(box => box.x + box.width))
      };
    });
    if (bounds.some(box => !box || ![box.x, box.y, box.right].every(Number.isFinite))) return null;
    const increases = counts.slice(1).map((value, index) => value - counts[index]);
    const nextIncrease = increases.at(-1) + 1;
    const answer = counts.at(-1) + nextIncrease;
    if (increases.join(',') !== '2,3,4,5' || answer !== 21) return null;

    const countMarks = counts.map((value, index) => {
      const box = bounds[index];
      const centerX = offsets[index] + (box.x + box.right) / 2;
      return index === counts.length - 1
        ? label([offsets[index] + box.right + 14, box.y + 10], String(value), B, 9)
        : label([centerX, box.y - 9], String(value), B, 9);
    });
    const arcTops = [55, 28, 10, 22], increaseYs = [58, 31, 9, 9];
    const increaseMarks = increases.flatMap((value, index) => {
      const x1 = offsets[index] + bounds[index].right + 3, x2 = offsets[index + 1] + bounds[index + 1].x - 3;
      const y1 = bounds[index].y - 4, y2 = bounds[index + 1].y - 4, mid = (x1 + x2) / 2;
      return [
        { k: 'p', d: `M${x1} ${y1}Q${mid} ${arcTops[index]} ${x2} ${y2}`, col: G, w: 1.4 },
        label([mid, increaseYs[index]], `+${value}`, B, 8.5)
      ];
    });
    return {
      given: ['첫째부터 다섯째까지의 쌓기나무 모양'],
      ask: '여섯 번째 모양에 필요한 쌓기나무 수',
      steps: [
        st('그림마다 쌓인 쌓기나무 수를 세어요.', '모양별 쌓기나무 수 = 1, 3, 6, 10, 15(개)', countMarks, [], ''),
        st('모양이 바뀔 때마다 늘어나는 수를 구해요.', '늘어나는 수 = 3−1=2, 6−3=3, 10−6=4, 15−10=5', increaseMarks, [], ''),
        st(`다음에는 ${nextIncrease}개 더 늘어나요.`, `여섯째 모양의 쌓기나무 수 = ${counts.at(-1)}+${nextIncrease}=${answer}(개)`, [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 예제 3-3: 위에서 본 높이 그림으로 각 쌓기나무의 노출 면 수를 세어 표를 채운다. */
  ORIG['6-2s-u3-t26'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 900 250"]');
    const savedAnswer = String(question?.answer ?? '').normalize('NFKC').replace(/\s/gu, '').split(',');
    if (!svg || savedAnswer.join(',') !== '0,2,5,7,5,1' ||
        !plain(prompt).includes(compact('모든 겉면에 페인트를 칠했을 때')) ||
        !plain(prompt).includes(compact('표의 각 칸에 알맞은 수'))) return null;

    const rects = [...svg.querySelectorAll('rect')].map(rect => ({
      x: Number(rect.getAttribute('x')), y: Number(rect.getAttribute('y')),
      w: Number(rect.getAttribute('width')), h: Number(rect.getAttribute('height'))
    })).sort((a, b) => a.y - b.y || a.x - b.x);
    const expectedCells = [
      [140, 25], [198, 25],
      [24, 83], [82, 83], [140, 83], [198, 83],
      [24, 141], [82, 141], [140, 141]
    ];
    if (rects.length !== expectedCells.length || rects.some((cell, index) =>
      cell.x !== expectedCells[index][0] || cell.y !== expectedCells[index][1] || cell.w !== 58 || cell.h !== 58)) return null;

    const texts = [...svg.querySelectorAll('text')].map(node => ({
      x: Number(node.getAttribute('x')), y: Number(node.getAttribute('y')), value: node.textContent.trim()
    }));
    const heights = texts.filter(item => item.x < 300).sort((a, b) => a.y - b.y || a.x - b.x);
    const expectedHeights = ['2', '2', '4', '3', '2', '1', '3', '2', '1'];
    if (heights.length !== expectedHeights.length || heights.some((item, index) => item.value !== expectedHeights[index])) return null;
    const headers = texts.filter(item => item.x >= 370 && item.y < 129).sort((a, b) => a.x - b.x);
    if (headers.length !== 6 || headers.some((item, index) => item.value !== String(index))) return null;
    if (texts.some(item => item.x >= 370 && item.y > 129)) return null; // 답을 적는 줄은 원문에서 비어 있어야 한다

    const rows = [
      [0, 0, 2, 2],
      [4, 3, 2, 1],
      [3, 2, 1, 0]
    ];
    const exposedByCube = [];
    rows.forEach((row, r) => row.forEach((height, c) => {
      if (!height) return;
      const adjacent = [
        r ? rows[r - 1][c] : 0,
        r + 1 < rows.length ? rows[r + 1][c] : 0,
        c ? row[c - 1] : 0,
        c + 1 < row.length ? row[c + 1] : 0
      ];
      for (let level = 1; level <= height; level += 1) {
        const sideFaces = adjacent.filter(otherHeight => otherHeight < level).length;
        const topAndBottom = Number(level === 1) + Number(level === height);
        exposedByCube.push(sideFaces + topAndBottom);
      }
    }));
    const frequencies = Array.from({ length: 6 }, (_, faces) => exposedByCube.filter(value => value === faces).length);
    if (exposedByCube.length !== 20 || frequencies.join(',') !== '0,2,5,7,5,1' ||
        frequencies.join(',') !== savedAnswer.join(',')) return null;

    const answerMarks = headers.map((header, index) => label([header.x, 155], String(frequencies[index]), G, 18));
    return {
      given: ['각 칸의 수는 쌓기나무의 높이', '바닥면을 포함한 모든 겉면'],
      ask: '드러난 면 수가 같은 쌓기나무의 개수',
      steps: [
        st('각 칸의 높이만큼 쌓기나무를 쌓아요.', '쌓기나무 수 = 2+2+4+3+2+1+3+2+1 = 20개', [], [], ''),
        st('각 쌓기나무의 위·바닥면과 이웃에 가려지지 않은 옆면을 세어요.', '드러난 면 수에 따라 쌓기나무를 0면부터 5면까지 나누어요.', [], [], ''),
        st('드러난 면 수별 쌓기나무의 개수를 표에 적어요.', '면 수별 개수 = 0면: 0개, 1면: 2개, 2면: 5개, 3면: 7개, 4면: 5개, 5면: 1개', [], [], '')
      ],
      answerStep: { ops: answerMarks, hl: [] }
    };
  };
})(window);
