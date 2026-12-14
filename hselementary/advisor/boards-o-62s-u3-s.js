/* 원문 전용 판서: 6-2 실력 3단원(공간과 입체) 본책 문항 중 2026-12-14 다시 열린 14문항.
   원문 SVG(칸마다 data-g/data-r/data-c)에서 좌표를 읽어 그 위에만 표시를 얹고, 저장 정답과 계산이 맞을 때만 판서를 만든다.
   손글씨 줄은 「무엇을 구하는지 = 식 = 값」 형태로 쓴다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const compact = value => String(value ?? '').normalize('NFKC').replace(/[\s,]/gu, '');
  const plain = prompt => compact(prompt?.textContent);
  const hasText = (prompt, ...needles) => needles.every(needle => plain(prompt).includes(compact(needle)));
  const answerIs = (question, expected) => compact(question?.answer) === compact(expected);
  const num = (node, key) => Number(node.getAttribute(key));
  const hand = (x, y, s, col = B, size = 9) => ({ k: 't', c: [x, y], s: String(s), col, size });
  const path = (d, col = B, w = 2.2, dash = '', fill = 0) => ({ k: 'p', d, col, w, ...(dash ? { dash } : {}), ...(fill ? { fill } : {}) });

  /* ---------- 좌표 읽기 ---------- */
  const svgOf = (prompt, id) => prompt.querySelector(`svg[data-sil62u3="${id}"]`);
  const cellBox = (svg, name, r, c) => {
    const node = svg.querySelector(`rect[data-g="${name}"][data-r="${r}"][data-c="${c}"]`);
    if (!node) return null;
    const x = num(node, 'x'), y = num(node, 'y'), w = num(node, 'width'), h = num(node, 'height');
    return [x, y, w, h].every(Number.isFinite) ? { x, y, w, h, cx: x + w / 2, cy: y + h / 2 } : null;
  };
  const gridCells = (svg, name) => [...svg.querySelectorAll(`rect[data-g="${name}"]`)].map(node => ({
    r: num(node, 'data-r'), c: num(node, 'data-c'), v: node.hasAttribute('data-v') ? num(node, 'data-v') : null, box: cellBox(svg, name, num(node, 'data-r'), num(node, 'data-c'))
  }));
  const tableCell = (svg, i) => {
    const node = svg.querySelector(`rect[data-g="table"][data-c="${i}"]`);
    if (!node) return null;
    const x = num(node, 'x'), y = num(node, 'y'), w = num(node, 'width'), h = num(node, 'height');
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  };
  /* 칸을 연필로 칠하듯 회색을 입히고 빗금을 긋는다. */
  const shade = (box, col = R) => {
    const { x, y, w, h } = box, lines = [];
    for (let k = 1; k < 4; k += 1) {
      const t = k / 4;
      lines.push(`M${x + 3} ${(y + h * t).toFixed(1)}L${(x + w * t).toFixed(1)} ${y + 3}`, `M${(x + w - 3).toFixed(1)} ${(y + h * t).toFixed(1)}L${(x + w * t).toFixed(1)} ${y + h - 3}`);
    }
    return [path(`M${x + 1.5} ${y + 1.5}H${x + w - 1.5}V${y + h - 1.5}H${x + 1.5}Z`, col, 2.2, '', .22), path(lines.join(''), col, 1.2)];
  };
  const shadeCells = (svg, name, cells, col = R) => cells.flatMap(([r, c]) => { const box = cellBox(svg, name, r, c); return box ? shade(box, col) : []; });
  const ring = (box, col = G, pad = 3) => path(`M${box.x + pad} ${box.y + pad}H${box.x + box.w - pad}V${box.y + box.h - pad}H${box.x + pad}Z`, col, 2.3);
  const bottomCells = (heights, rows, colOffset = 0, rowOffsetBottom = 0) => heights.flatMap((h, c) => Array.from({ length: h }, (_, k) => [rows - 1 - rowOffsetBottom - k, c + colOffset]));
  const writeIn = (svg, name, r, c, s, col = B, size = 12, dx = 0, dy = 0) => { const box = cellBox(svg, name, r, c); return box ? hand(box.cx + dx, box.cy + dy, s, col, size) : null; };
  const clean = ops => ops.filter(Boolean);

  const frontView = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  const sideView = h => h.map(row => Math.max(...row)).reverse();
  /* 쌓기나무마다 색칠된 면의 수(바닥면 포함)를 칸별로 아래층부터 센다. */
  const faceList = (h, r, c) => {
    const out = [];
    for (let level = 1; level <= h[r][c]; level += 1) {
      let n = Number(level === 1) + Number(level === h[r][c]);
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const rr = r + dr, cc = c + dc;
        const other = rr >= 0 && rr < h.length && cc >= 0 && cc < h[0].length ? h[rr][cc] : 0;
        if (other < level) n += 1;
      }
      out.push(n);
    }
    return out;
  };
  const heightsFromTop = svg => {
    const cells = gridCells(svg, 'top');
    if (!cells.length || cells.some(cell => cell.v == null || !cell.box)) return null;
    const rows = Math.max(...cells.map(cell => cell.r)) + 1, cols = Math.max(...cells.map(cell => cell.c)) + 1;
    const h = Array.from({ length: rows }, () => Array(cols).fill(0));
    cells.forEach(cell => { h[cell.r][cell.c] = cell.v; });
    return h;
  };
  const tableAnswers = (question, expected) => compact(question?.answer) === compact(expected);

  /* ---------- 앞·옆에서 본 모양 그리기(위에서 본 수 그림) ---------- */
  function twoViews(id, expectedFrontText, frontCells, sideCells, topInfo) {
    return ({ question, prompt }) => {
      const svg = svgOf(prompt, id);
      const h = svg && heightsFromTop(svg);
      if (!h || !hasText(prompt, '앞, 옆에서 본 모양을 각각 그려')) return null;
      const front = frontView(h), side = sideView(h);
      if (front.join() !== topInfo.front.join() || side.join() !== topInfo.side.join() || !String(question?.answer).includes(expectedFrontText)) return null;
      const cells = gridCells(svg, 'top'), at = (r, c) => cells.find(cell => cell.r === r && cell.c === c)?.box;
      const frontOps = shadeCells(svg, 'front', frontCells(front));
      const sideOps = shadeCells(svg, 'side', sideCells(side));
      const frontMax = front.map((v, c) => { for (let r = 0; r < h.length; r += 1) if (h[r][c] === v) return at(r, c); return null; });
      const sideMax = side.map((v, i) => { const r = h.length - 1 - i; const c = h[r].indexOf(v); return at(r, c); });
      return {
        given: ['위에서 본 모양과 각 칸의 쌓기나무 수', '앞·옆에서 본 모양을 그릴 빈 모눈'],
        ask: '앞에서 본 모양과 옆에서 본 모양',
        steps: [
          st('앞에서 보면 세로줄마다 가장 높은 칸만 보여요.', `앞에서 보이는 높이 = 왼쪽부터 ${front.join(', ')}개`, clean(frontMax.map(box => box && path(`M${box.x + 3} ${box.cy}a${box.w / 2 - 3} ${box.h / 2 - 3} 0 1 0 ${box.w - 6} 0a${box.w / 2 - 3} ${box.h / 2 - 3} 0 1 0 ${-(box.w - 6)} 0`, G, 2.3))), [], ''),
          st('빈 앞 모눈에 앞에서 본 모양을 그려요.', `앞에서 본 모양 = 왼쪽부터 ${front.join(', ')}칸 높이`, frontOps, [], ''),
          st('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 칸을 찾아요.', `옆에서 보이는 높이 = 앞쪽부터 ${side.join(', ')}개`, clean(sideMax.map(box => box && path(`M${box.x + 3} ${box.cy}a${box.w / 2 - 3} ${box.h / 2 - 3} 0 1 0 ${box.w - 6} 0a${box.w / 2 - 3} ${box.h / 2 - 3} 0 1 0 ${-(box.w - 6)} 0`, B, 2.3))), [], ''),
          st('빈 옆 모눈에 옆에서 본 모양을 그려요.', `옆에서 본 모양 = 왼쪽부터 ${side.join(', ')}칸 높이`, sideOps, [], '')
        ],
        answerStep: { ops: [...frontOps, ...sideOps], hl: [] },
        answerInPrompt: true,
        boardAnswer: '앞과 옆에서 본 모양을 빈 모눈에 직접 그리기'
      };
    };
  }
  ORIG['6-2s-u3-t4'] = twoViews('e1-example-3', '4칸·3칸·1칸', f => bottomCells(f, 4), s => bottomCells(s, 4), { front: [4, 3, 1], side: [3, 4] });
  ORIG['6-2s-u3-t9'] = twoViews('e1-mission-4', '4칸·1칸·3칸', f => bottomCells(f, 5), s => bottomCells(s, 5), { front: [4, 1, 3], side: [3, 4] });

  /* ---------- Mission 1-3: 층별 모양 → 위·앞·옆 ---------- */
  ORIG['6-2s-u3-t8'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e1-mission-3');
    if (!svg || !hasText(prompt, '층별로 나타낸 모양', '위, 앞, 오른쪽 옆에서 본 모양')) return null;
    const layers = ['L1', 'L2', 'L3'].map(name => {
      const cells = [...svg.querySelectorAll(`rect[data-g="${name}"]`)];
      return cells.length === 9 ? cells.map(node => [num(node, 'data-r'), num(node, 'data-c')]) : null;
    });
    if (layers.some(layer => !layer)) return null;
    /* 층의 회색 칸: 칸 rect 뒤에 같은 좌표의 채움 rect 가 있는 것 */
    const filled = name => {
      const grid = [...svg.querySelectorAll(`rect[data-g="${name}"]`)].map(node => ({ r: num(node, 'data-r'), c: num(node, 'data-c'), x: num(node, 'x'), y: num(node, 'y') }));
      return grid.filter(cell => [...svg.querySelectorAll('rect[fill="#d9d9d9"]')].some(rect => num(rect, 'x') === cell.x && num(rect, 'y') === cell.y)).map(cell => [cell.r, cell.c]);
    };
    const h = Array.from({ length: 3 }, () => Array(3).fill(0));
    ['L1', 'L2', 'L3'].forEach(name => filled(name).forEach(([r, c]) => { h[r][c] += 1; }));
    const front = frontView(h), side = sideView(h);
    const topCells = h.flatMap((row, r) => row.map((v, c) => v ? [r, c] : null).filter(Boolean));
    if (front.join() !== '3,2,3' || side.join() !== '1,2,3' || topCells.length !== 7 || !String(question?.answer).includes('3칸·2칸·3칸')) return null;
    const counts = h.flatMap((row, r) => row.map((v, c) => v ? writeIn(svg, 'top', r, c, v, B, 14) : null));
    const topOps = shadeCells(svg, 'top', topCells), frontOps = shadeCells(svg, 'front', bottomCells(front, 3)), sideOps = shadeCells(svg, 'side', bottomCells(side, 3));
    return {
      given: ['1층·2층·3층 모양', '위·앞·오른쪽 옆에서 본 모양을 그릴 빈 모눈'],
      ask: '위, 앞, 오른쪽 옆에서 본 모양',
      steps: [
        st('층별 모양을 겹쳐 자리마다 쌓기나무 수를 세어요.', '자리별 쌓기나무 = 뒤줄 3, 2, 3 · 가운데줄 2, 1, 1 · 앞줄 1(개)', clean(counts), [], ''),
        st('쌓기나무가 있는 칸을 위에서 본 모눈에 그려요.', '위에서 본 모양 = 쌓기나무가 있는 7칸', topOps, [], ''),
        st('앞에서는 세로줄마다 가장 높은 칸이 보여요.', `앞에서 본 높이 = ${front.join(', ')}칸`, frontOps, [], ''),
        st('오른쪽 옆에서는 왼쪽이 앞쪽이에요.', `옆에서 본 높이 = 앞쪽부터 ${side.join(', ')}칸`, sideOps, [], '')
      ],
      answerStep: { ops: [...topOps, ...frontOps, ...sideOps], hl: [] },
      answerInPrompt: true,
      boardAnswer: '위, 앞, 오른쪽 옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* ---------- Mission 1-5: 16개로 쌓은 모양의 앞에서 본 모양 ---------- */
  ORIG['6-2s-u3-t10'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e1-mission-5');
    const top = svg && gridCells(svg, 'top');
    if (!svg || !top?.length || !hasText(prompt, '사용한 쌓기나무가 16개', '앞에서 본 모양') || !String(question?.answer).includes('3칸·3칸·3칸·1칸')) return null;
    const rows = [0, 1, 2, 3].map(r => top.filter(cell => cell.r === r).sort((a, b) => a.c - b.c));
    if (rows.map(row => row.length).join() !== '2,3,1,3') return null;
    const sideCells = gridCells(svg, 'sideRef');
    const sideHeights = [0, 1, 2, 3].map(c => sideCells.filter(cell => cell.c === c).length);
    if (sideHeights.join() !== '1,2,3,1') return null;
    const one = cell => writeIn(svg, 'top', cell.r, cell.c, 1, B, 12);
    const rowNotes = [3, 2, 1, 0].map((r, i) => hand(rows[r].at(-1).box.x + rows[r].at(-1).box.w + 14, rows[r][0].box.cy, sideHeights[i], G, 11));
    const front = [3, 3, 3, 1];
    const frontOps = shadeCells(svg, 'front', bottomCells(front, 5));
    return {
      given: ['위에서 본 모양', '오른쪽 옆에서 본 모양', '쌓기나무 16개'],
      ask: '앞에서 본 모양',
      steps: [
        st('옆에서 본 모양에서 앞쪽 줄부터 높이를 읽어요.', '줄별 가장 높은 높이 = 앞쪽부터 1, 2, 3, 1개', clean(rowNotes), [], ''),
        st('높이가 1인 맨 앞줄 3칸과 맨 뒤줄 2칸은 1개씩이에요.', '맨 앞줄 + 맨 뒤줄 = 1×3 + 1×2 = 5개', clean([...rows[3], ...rows[0]].map(one)), [], ''),
        st('앞에서 둘째 줄의 한 칸은 높이가 2예요.', '앞에서 둘째 줄 = 2개', clean([writeIn(svg, 'top', 2, rows[2][0].c, 2, R, 12)]), [], ''),
        st('남은 쌓기나무를 가운데 줄 세 칸에 나누어요. 이 줄의 가장 높은 높이는 3이에요.', '가운데 줄 = 16 − 5 − 2 = 9개 = 3개 × 3칸', clean(rows[1].map(cell => writeIn(svg, 'top', cell.r, cell.c, 3, R, 12))), [], ''),
        st('앞에서는 세로줄마다 가장 높은 칸이 보여요.', '앞에서 본 높이 = 왼쪽부터 3, 3, 3, 1칸', frontOps, [], '')
      ],
      answerStep: { ops: frontOps, hl: [] },
      answerInPrompt: true,
      boardAnswer: '앞에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* ---------- 예제 2-3: 쌓는 방법의 수 ---------- */
  ORIG['6-2s-u3-t15'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e2-example-3');
    const top = svg && gridCells(svg, 'top');
    if (!svg || top?.length !== 7 || !answerIs(question, '7가지') || !hasText(prompt, '쌓는 방법은 모두 몇 가지')) return null;
    const mark = (r, c, s, col = B) => writeIn(svg, 'top', r, c, s, col, 12);
    return {
      given: ['위·앞·오른쪽 옆에서 본 모양'],
      ask: '쌓기나무를 쌓는 방법의 수',
      steps: [
        st('위에서 본 모양의 칸마다 쌓기나무가 적어도 1개 있어요.', '쌓기나무가 있는 칸 = 7칸', clean(top.map(cell => ring(cell.box, G))), [], ''),
        st('앞에서 본 높이와 옆에서 본 높이가 1인 줄의 칸은 1개로 정해져요.', '1개로 정해진 칸 = 앞쪽 줄 1칸 + 왼쪽 줄 2칸 = 3칸', clean([mark(2, 2, 1), mark(0, 0, 1), mark(1, 0, 1)]), [], ''),
        st('남은 네 칸은 1개 또는 2개예요. 가운데·오른쪽 세로줄과 뒤쪽 두 가로줄에 2개인 칸이 하나씩은 있어야 해요.', '남은 칸 = 4칸 (각각 1개 또는 2개)', clean([[0, 1], [0, 2], [1, 1], [1, 2]].map(([r, c]) => mark(r, c, '?', R))), [], ''),
        st('조건에 맞게 2개와 1개를 나누어 놓는 경우를 세어요.', '쌓는 방법 = 7가지', [], [], '')
      ],
      answerStep: { ops: [], hl: ['몇 가지'] }
    };
  };

  /* ---------- 예제 2-4: 최대와 최소의 차 ---------- */
  ORIG['6-2s-u3-t16'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e2-example-4');
    const cells = svg && gridCells(svg, 'square');
    if (!svg || cells?.length !== 9 || !answerIs(question, '12개') || !hasText(prompt, '최대일 때와 최소일 때')) return null;
    const diagonal = new Set(['0,0', '1,1', '2,2']);
    const corner = (cell, s, col, ix) => hand(cell.box.x + (ix ? cell.box.w - 9 : 9), cell.box.y + (ix ? cell.box.h - 9 : 12), s, col, 8);
    return {
      given: ['위·앞·오른쪽 옆에서 본 모양이 모두 3×3'],
      ask: '쌓기나무 개수의 최대와 최소의 차',
      steps: [
        st('위에서 본 모양이 3×3이므로 아홉 칸 모두 쌓기나무가 있어요.', '쌓기나무가 있는 칸 = 3×3 = 9칸', cells.flatMap(cell => shade(cell.box, G)), [], ''),
        st('앞·옆에서 본 높이가 3이므로 한 칸에 3개까지 쌓을 수 있어요. 모든 칸에 3개를 쌓아요.', '가장 많을 때 = 3×9 = 27개', clean(cells.map(cell => corner(cell, 3, B, false))), [], ''),
        st('줄마다 3개인 칸이 하나씩만 있으면 돼요. 서로 다른 줄에 3군데만 3개로 두고 나머지는 1개로 해요.', '가장 적을 때 = 3×3 + 1×6 = 15개', clean(cells.map(cell => corner(cell, diagonal.has(`${cell.r},${cell.c}`) ? 3 : 1, R, true))), [], ''),
        st('가장 많을 때와 가장 적을 때의 차를 구해요.', '최대와 최소의 차 = 27 − 15 = 12개', [], [], '')
      ],
      answerStep: { ops: [], hl: ['최대일 때와 최소일 때'] }
    };
  };

  /* ---------- Mission 2-1: 쌓는 방법의 수 ---------- */
  ORIG['6-2s-u3-t17'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e2-mission-1');
    const top = svg && gridCells(svg, 'top');
    if (!svg || top?.length !== 6 || !answerIs(question, '2가지') || !hasText(prompt, '쌓는 방법은 모두 몇 가지')) return null;
    const mark = (r, c, s, col = B) => writeIn(svg, 'top', r, c, s, col, 11);
    return {
      given: ['위·앞·오른쪽 옆에서 본 모양'],
      ask: '쌓기나무를 쌓는 방법의 수',
      steps: [
        st('옆에서 본 모양에서 맨 뒤 줄의 높이는 3이에요. 그 줄에는 한 칸뿐이에요.', '맨 뒤 칸 = 3개', clean([mark(1, 2, 3, R)]), [], ''),
        st('앞쪽 줄 두 칸과 왼쪽 세로줄은 높이가 1이라 1개씩이에요.', '1개로 정해진 칸 = 3칸', clean([mark(3, 1, 1), mark(3, 2, 1), mark(2, 1, 1)]), [], ''),
        st('오른쪽 세로줄의 한 칸은 앞에서 본 높이가 2예요.', '오른쪽 칸 = 2개', clean([mark(2, 3, 2, R)]), [], ''),
        st('가운데 칸만 1개 또는 2개가 될 수 있어요.', '가운데 칸 = 1개 또는 2개 → 쌓는 방법 = 2가지', clean([writeIn(svg, 'top', 2, 2, '1 / 2', G, 8)]), [], '')
      ],
      answerStep: { ops: [], hl: ['몇 가지'] }
    };
  };

  /* ---------- Mission 2-6: 규칙을 찾아 5번째 쌓기나무 수 ---------- */
  ORIG['6-2s-u3-t22'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e2-mission-6');
    if (!svg || !answerIs(question, '180개') || !hasText(prompt, '(5번째)', '쌓아올린 쌓기나무') || svg.querySelectorAll('rect').length !== 24) return null;
    const rects = [...svg.querySelectorAll('rect')].map(node => ({ x: num(node, 'x'), y: num(node, 'y'), w: num(node, 'width'), h: num(node, 'height') }));
    const figures = [[30, 20], [330, 20], [30, 190], [330, 190]];
    const cw = 36, ch = 30;
    if (figures.some(([x, y]) => !rects.some(rect => rect.x === x && rect.y === y && rect.w === cw && rect.h === ch))) return null;
    const column = ([x, y]) => path(`M${x + 2} ${y + 2}H${x + cw - 2}V${y + 3 * ch - 2}H${x + 2}Z`, G, 2.2);
    const row = ([x, y]) => path(`M${x + 2} ${y + 2 * ch + 2}H${x + 4 * cw - 2}V${y + 3 * ch - 2}H${x + 2}Z`, B, 2.2);
    const free = 200, fy = 40; // 첫 번째와 두 번째 그림 사이 빈 자리에 5번째 모양을 손으로 옮겨 적는다
    const box = (x, y, s, col) => [path(`M${x} ${y}h30v28h-30z`, col, 1.8), hand(x + 15, y + 14, s, col, 10)];
    const fifthColumn = [['25', 0], ['30', 1], ['5', 2]].flatMap(([s, i]) => box(free, fy + i * 28, s, G));
    const fifthRow = [['10', 1], ['60', 2], ['50', 3]].flatMap(([s, i]) => box(free + i * 30, fy + 56, s, B));
    return {
      given: ['첫 번째~네 번째 모양의 칸별 쌓기나무 수'],
      ask: '(5번째)에 쌓은 쌓기나무의 수',
      steps: [
        st('세로 세 칸의 수에서 규칙을 찾아요. n번째의 칸 수예요.', '세로 세 칸 = n×n, n×(n+1), n', figures.map(column), [], ''),
        st('가로 네 칸의 수에서 규칙을 찾아요.', '가로 네 칸 = n, 2×n, 2×n×(n+1), 2×n×n', figures.map(row), [], ''),
        st('5번째의 세로 세 칸을 구해요.', '5번째 세로 칸 = 5×5, 5×6, 5 = 25, 30, 5', fifthColumn, [], ''),
        st('5번째의 가로 네 칸을 구해요. 맨 왼쪽 칸 5는 세로줄과 같은 칸이에요.', '5번째 가로 칸 = 5, 10, 60, 50', fifthRow, [], ''),
        st('여섯 칸을 모두 더해요.', '5번째 쌓기나무 = 25+30+5+10+60+50 = 180개', [], [], '')
      ],
      answerStep: { ops: [], hl: ['(5번째)'] }
    };
  };

  /* ---------- 표에 쓰는 색칠 문항 ---------- */
  const tableOps = (svg, values, col = R, from = 0, to = 6) => values.slice(from, to).map((v, i) => { const cell = tableCell(svg, from + i); return cell && hand(cell.cx, cell.cy, v, col, 11); });

  // 예제 3-1, Mission 3-2: 한 모서리에 쌓기나무 n개인 정육면체
  const cubeTable = (id, n, expectedAnswer) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id);
    const iso = svg?.querySelector('g[data-iso]');
    if (!svg || !iso || Number(iso.getAttribute('data-cube-count')) !== n ** 3 || !answerIs(question, expectedAnswer) || !hasText(prompt, '바닥면을 포함한 모든 겉면')) return null;
    const m = n - 2, values = [m ** 3, 6 * m * m, 12 * m, 8, 0, 0];
    if (values.join(', ') !== expectedAnswer) return null;
    return {
      given: [`한 모서리에 쌓기나무 ${n}개`, '바닥면을 포함한 모든 겉면에 색칠'],
      ask: '색칠된 면의 수가 같은 쌓기나무의 개수',
      steps: [
        st('한 모서리에 쌓기나무가 몇 개씩인지 세어 전체 수를 구해요.', `전체 쌓기나무 = ${n}×${n}×${n} = ${n ** 3}개`, [], [], ''),
        st('꼭짓점에 있는 쌓기나무는 3면이 색칠돼요.', '3면 색칠 = 꼭짓점 8개', clean(tableOps(svg, values, R, 3, 4)), [], ''),
        st(`모서리마다 꼭짓점을 뺀 ${m}개가 2면이 색칠돼요. 모서리는 12개예요.`, `2면 색칠 = ${m}×12 = ${values[2]}개`, clean(tableOps(svg, values, R, 2, 3)), [], ''),
        st(`면마다 가장자리를 뺀 ${m}×${m}개가 1면만 색칠돼요. 면은 6개예요.`, `1면 색칠 = ${m}×${m}×6 = ${values[1]}개`, clean(tableOps(svg, values, R, 1, 2)), [], ''),
        st(`안쪽의 ${m}×${m}×${m}개는 색칠되지 않아요. 4면, 5면이 색칠되는 쌓기나무는 없어요.`, `0면 색칠 = ${m}×${m}×${m} = ${values[0]}개, 4면·5면 = 0개`, clean([...tableOps(svg, values, R, 0, 1), ...tableOps(svg, values, R, 4, 6)]), [], '')
      ],
      answerStep: { ops: clean(tableOps(svg, values)), hl: ['표의 각 칸'] }
    };
  };
  ORIG['6-2s-u3-t24'] = cubeTable('e3-example-1', 4, '8, 24, 24, 8, 0, 0');
  ORIG['6-2s-u3-t28'] = cubeTable('e3-mission-2', 5, '27, 54, 36, 8, 0, 0');

  // Mission 3-1: 위에서 본 모양(수)
  ORIG['6-2s-u3-t27'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e3-mission-1');
    const h = svg && heightsFromTop(svg);
    if (!h || !answerIs(question, '0, 0, 1, 5, 4, 3') || !hasText(prompt, '위에서 본 모양으로', '표의 각 칸')) return null;
    const freq = Array(6).fill(0);
    const lists = h.map((row, r) => row.map((v, c) => v ? faceList(h, r, c) : null));
    lists.flat().filter(Boolean).flat().forEach(n => { freq[n] += 1; });
    if (freq.join(', ') !== '0, 0, 1, 5, 4, 3') return null;
    const cells = gridCells(svg, 'top');
    const marks = cells.map(cell => hand(cell.box.cx, cell.box.y + cell.box.h - 8, lists[cell.r][cell.c].join('·'), R, 7));
    return {
      given: ['위에서 본 모양과 칸의 수', '바닥면을 포함한 모든 겉면에 페인트'],
      ask: '색칠된 면의 수가 같은 쌓기나무의 개수',
      steps: [
        st('칸의 수만큼 쌓기나무를 쌓아요.', `전체 쌓기나무 = ${h.flat().filter(Boolean).join('+')} = ${h.flat().reduce((a, b) => a + b, 0)}개`, [], [], ''),
        st('쌓기나무마다 아래층부터 색칠된 면의 수를 세어 칸에 적어요. 바닥·맨 위 면과 가려지지 않은 옆면이에요.', '쌓기나무별 색칠된 면 수 = 칸마다 아래층부터 적은 수', marks, [], ''),
        st('같은 수끼리 모아 개수를 세어 표에 써요.', '0면~5면 = 0, 0, 1, 5, 4, 3개', clean(tableOps(svg, freq)), [], '')
      ],
      answerStep: { ops: clean(tableOps(svg, freq)), hl: ['표의 각 칸'] }
    };
  };

  // Mission 3-3: 그림으로 보인 17개
  ORIG['6-2s-u3-t29'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e3-mission-3');
    const iso = svg?.querySelector('g[data-iso]');
    if (!svg || !iso || Number(iso.getAttribute('data-cube-count')) !== 17 || !answerIs(question, '0, 1, 7, 5, 2, 2') || !hasText(prompt, '쌓기나무 17개', '빈 칸에 알맞은 수')) return null;
    const values = [0, 1, 7, 5, 2, 2];
    return {
      given: ['쌓기나무 17개', '바닥면을 포함한 모든 면에 초록색'],
      ask: '색칠된 면의 수가 같은 쌓기나무의 개수',
      steps: [
        st('앞쪽 줄부터 줄마다 쌓기나무 수를 세어요.', '쌓기나무 = 앞줄 1×3 + 가운데 줄 2×3 + 뒤줄 3+2+3 = 17개', [], [], ''),
        st('쌓기나무마다 바닥·맨 위 면과 가려지지 않은 옆면을 세요. 0면과 1면이에요.', '0면 색칠 = 0개, 1면 색칠 = 1개', clean(tableOps(svg, values, R, 0, 2)), [], ''),
        st('2면과 3면이 색칠된 쌓기나무를 세요.', '2면 색칠 = 7개, 3면 색칠 = 5개', clean(tableOps(svg, values, R, 2, 4)), [], ''),
        st('4면과 5면이 색칠된 쌓기나무를 세요.', '4면 색칠 = 2개, 5면 색칠 = 2개', clean(tableOps(svg, values, R, 4, 6)), [], ''),
        st('개수를 모두 더해 17개인지 확인해요.', '색칠된 면 수별 합 = 0+1+7+5+2+2 = 17개', [], [], '')
      ],
      answerStep: { ops: clean(tableOps(svg, values)), hl: ['빈 칸'] }
    };
  };

  /* ---------- Mission 3-4: 겉넓이 ---------- */
  ORIG['6-2s-u3-t30'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e3-mission-4');
    const h = svg && heightsFromTop(svg);
    if (!h || !answerIs(question, '1300cm²') || !hasText(prompt, '5cm', '페인트를 칠한 면의 넓이')) return null;
    const cells = gridCells(svg, 'top');
    const dirs = { front: [1, 0], back: [-1, 0], left: [0, -1], right: [0, 1] };
    const side = key => cells.reduce((sum, cell) => {
      const [dr, dc] = dirs[key], rr = cell.r + dr, cc = cell.c + dc;
      const other = rr >= 0 && rr < h.length && cc >= 0 && cc < h[0].length ? h[rr][cc] : 0;
      return sum + Math.max(0, cell.v - other);
    }, 0);
    const fb = side('front') + side('back'), lr = side('left') + side('right');
    if (cells.length !== 6 || fb !== 24 || lr !== 16 || (cells.length * 2 + fb + lr) * 25 !== 1300) return null;
    const pair = (a, b) => cells.map(cell => {
      const get = key => { const [dr, dc] = dirs[key], rr = cell.r + dr, cc = cell.c + dc; const o = rr >= 0 && rr < h.length && cc >= 0 && cc < h[0].length ? h[rr][cc] : 0; return Math.max(0, cell.v - o); };
      return hand(cell.box.cx, cell.box.y + cell.box.h - 7, `${get(a)}+${get(b)}`, R, 7);
    });
    return {
      given: ['쌓기나무 한 모서리 5cm', '위에서 본 모양과 칸의 수', '바닥에 닿는 면도 칠함'],
      ask: '페인트를 칠한 면의 넓이',
      steps: [
        st('위에서 보이는 면과 아래(바닥)에 닿는 면을 세요. 쌓인 칸은 6칸이에요.', '위·아래 면 = 6 + 6 = 12개', cells.map(cell => ring(cell.box, G)), [], ''),
        st('앞에서 보이는 면과 뒤에서 보이는 면을 칸마다 세어요.', `앞·뒤 면 = 12 + 12 = ${fb}개`, clean(pair('front', 'back')), [], ''),
        st('왼쪽에서 보이는 면과 오른쪽에서 보이는 면을 칸마다 세어요.', `왼쪽·오른쪽 면 = 8 + 8 = ${lr}개`, clean(pair('left', 'right')), [], ''),
        st('칠한 면의 수를 모두 더해요.', `칠한 면 = 12 + ${fb} + ${lr} = 52개`, [], [], ''),
        st('한 면의 넓이는 5×5 = 25cm²예요.', '칠한 면의 넓이 = 52×25 = 1300cm²', [], [], '')
      ],
      answerStep: { ops: [], hl: ['5cm'] }
    };
  };

  /* ---------- Mission 3-5: 글로만 된 문제 ---------- */
  const edgeCube = ({ question, prompt }) => {
    if (!answerIs(question, '1000개') || !hasText(prompt, '두 면이 색칠된 쌓기나무는 120개', '한 면도 색칠되지 않는')) return null;
    return {
      textOnly: true,
      given: ['큰 정육면체의 바깥쪽을 칠함', '두 면이 색칠된 쌓기나무 120개'],
      ask: '한 면도 색칠되지 않은 쌓기나무의 수',
      steps: [
        st('두 면이 색칠된 쌓기나무는 모서리에서 꼭짓점을 뺀 자리에 있어요. 모서리는 12개예요.', '한 모서리의 2면 색칠 = 120÷12 = 10개', [], ['두 면이 색칠된'], ''),
        st('양 끝의 꼭짓점 2개를 더해 한 모서리의 쌓기나무 수를 구해요.', '한 모서리의 쌓기나무 = 10+2 = 12개', [], [], ''),
        st('한 면도 색칠되지 않은 것은 안쪽에 있어요. 한 모서리에서 양 끝 2개를 빼요.', '안쪽 한 모서리 = 12−2 = 10개', [], ['한 면도 색칠되지 않는'], ''),
        st('안쪽도 정육면체 모양이에요.', '색칠되지 않은 쌓기나무 = 10×10×10 = 1000개', [], [], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인가'] }
    };
  };
  edgeCube.textOnly = true;
  ORIG['6-2s-u3-t31'] = edgeCube;
})(window);
