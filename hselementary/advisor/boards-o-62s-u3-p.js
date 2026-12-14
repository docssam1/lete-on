/* 원문 전용 판서: 6-2 실력 3단원 확인학습 중 2026-12-14 다시 열린 문항(3·8·29번).
   원문 SVG(data-g/data-r/data-c)에서 좌표를 읽어 그 위에만 표시를 얹는다. 손글씨 줄은 「무엇을 구하는지 = 식 = 값」 형태. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const compact = value => String(value ?? '').normalize('NFKC').replace(/[\s,]/gu, '');
  const hasText = (prompt, ...needles) => needles.every(needle => compact(prompt?.textContent).includes(compact(needle)));
  const num = (node, key) => Number(node.getAttribute(key));
  const hand = (x, y, s, col = B, size = 9) => ({ k: 't', c: [x, y], s: String(s), col, size });
  const path = (d, col = B, w = 2.2, dash = '', fill = 0) => ({ k: 'p', d, col, w, ...(dash ? { dash } : {}), ...(fill ? { fill } : {}) });
  const svgOf = (prompt, id) => prompt.querySelector(`svg[data-sil62u3b="${id}"]`);
  const cellBox = (svg, name, r, c) => {
    const node = svg.querySelector(`rect[data-g="${name}"][data-r="${r}"][data-c="${c}"]`);
    if (!node) return null;
    const x = num(node, 'x'), y = num(node, 'y'), w = num(node, 'width'), h = num(node, 'height');
    return [x, y, w, h].every(Number.isFinite) ? { x, y, w, h, cx: x + w / 2, cy: y + h / 2 } : null;
  };
  const gridCells = (svg, name) => [...svg.querySelectorAll(`rect[data-g="${name}"]`)].map(node => ({
    r: num(node, 'data-r'), c: num(node, 'data-c'), v: node.hasAttribute('data-v') ? num(node, 'data-v') : null, box: cellBox(svg, name, num(node, 'data-r'), num(node, 'data-c'))
  })).filter(cell => cell.box);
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
  const oval = (box, col = G) => path(`M${box.x + 3} ${box.cy}a${box.w / 2 - 3} ${box.h / 2 - 3} 0 1 0 ${box.w - 6} 0a${box.w / 2 - 3} ${box.h / 2 - 3} 0 1 0 ${-(box.w - 6)} 0`, col, 2.3);
  const bottomCells = (heights, rows) => heights.flatMap((h, c) => Array.from({ length: h }, (_, k) => [rows - 1 - k, c]));
  const clean = ops => ops.filter(Boolean);
  const frontView = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  const sideView = h => h.map(row => Math.max(...row)).reverse();

  /* ---------- 확인학습 3번 ---------- */
  ORIG['6-2s-u3-practice-3-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p3');
    const cells = svg && gridCells(svg, 'top');
    if (!svg || cells?.length !== 6 || !hasText(prompt, '앞, 옆에서 본 모양을 그려') || !String(question?.answer).includes('4칸·3칸·1칸')) return null;
    const h = Array.from({ length: 3 }, () => Array(3).fill(0));
    cells.forEach(cell => { h[cell.r][cell.c] = cell.v; });
    const front = frontView(h), side = sideView(h);
    if (front.join() !== '4,3,1' || side.join() !== '1,3,4') return null;
    const at = (r, c) => cells.find(cell => cell.r === r && cell.c === c)?.box;
    const frontMax = front.map((v, c) => { for (let r = 0; r < 3; r += 1) if (h[r][c] === v) return at(r, c); return null; });
    const sideMax = side.map((v, i) => { const r = 2 - i; const c = h[r].indexOf(v); return at(r, c); });
    const frontOps = shadeCells(svg, 'front', bottomCells(front, 4)), sideOps = shadeCells(svg, 'side', bottomCells(side, 4));
    return {
      given: ['위에서 본 모양과 각 칸의 쌓기나무 수', '앞·옆에서 본 모양을 그릴 빈 모눈'],
      ask: '앞에서 본 모양과 옆에서 본 모양',
      steps: [
        st('앞에서 보면 세로줄마다 가장 높은 칸만 보여요.', `앞에서 보이는 높이 = 왼쪽부터 ${front.join(', ')}개`, clean(frontMax.map(box => box && oval(box, G))), [], ''),
        st('빈 앞 모눈에 앞에서 본 모양을 그려요.', `앞에서 본 모양 = 왼쪽부터 ${front.join(', ')}칸 높이`, frontOps, [], ''),
        st('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 칸을 찾아요.', `옆에서 보이는 높이 = 앞쪽부터 ${side.join(', ')}개`, clean(sideMax.map(box => box && oval(box, B))), [], ''),
        st('빈 옆 모눈에 옆에서 본 모양을 그려요.', `옆에서 본 모양 = 왼쪽부터 ${side.join(', ')}칸 높이`, sideOps, [], '')
      ],
      answerStep: { ops: [...frontOps, ...sideOps], hl: [] },
      answerInPrompt: true,
      boardAnswer: '앞과 옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* ---------- 확인학습 8번 ---------- */
  ORIG['6-2s-u3-practice-8-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p8');
    const top = svg && gridCells(svg, 'top');
    if (!svg || top?.length !== 10 || !hasText(prompt, '쌓기나무가 24개', '옆에서 본 모양') || !String(question?.answer).includes('4칸·4칸·4칸·1칸·1칸')) return null;
    const at = (r, c) => top.find(cell => cell.r === r && cell.c === c)?.box;
    const note = (r, c, s, col = B) => { const b = at(r, c); return b && hand(b.cx, b.cy + 5, s, col, 13); };
    const side = [4, 4, 4, 1, 1];
    const sideOps = shadeCells(svg, 'side', bottomCells(side, 5));
    const rowNote = (r, c, s) => { const b = at(r, c); return b && hand(b.x + b.w + 10, b.cy + 4, s, G, 10); };
    return {
      given: ['위에서 본 모양(10칸)', '앞에서 본 높이 4, 1, 4, 2, 2', '쌓기나무 24개'],
      ask: '옆에서 본 모양',
      steps: [
        st('앞에서 본 높이가 1인 둘째 세로줄은 네 칸 모두 1개씩이에요.', '둘째 세로줄 = 1×4 = 4개', clean([[0, 1], [1, 1], [2, 1], [4, 1]].map(([r, c]) => note(r, c, 1))), [], ''),
        st('높이가 4인 첫째 줄과 높이가 2인 넷째·다섯째 줄은 한 칸씩이에요.', '첫째 줄 = 4개 · 넷째·다섯째 줄 = 2+2 = 4개', clean([note(2, 0, 4, R), note(3, 3, 2, R), note(3, 4, 2, R)]), [], ''),
        st('남은 쌓기나무가 셋째 세로줄 세 칸에 있어요. 높이가 4이므로 한 칸에 4개까지예요.', '셋째 세로줄 = 24 − 4 − 4 − 4 = 12개 = 4×3칸', clean([[2, 2], [3, 2], [4, 2]].map(([r, c]) => note(r, c, 4))), [], ''),
        st('옆에서 보면 가로줄마다 가장 높은 수가 보여요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', '앞쪽 줄부터 가장 높은 수 = 4, 4, 4, 1, 1개', clean([rowNote(4, 2, 4), rowNote(3, 4, 4), rowNote(2, 2, 4), rowNote(1, 1, 1), rowNote(0, 1, 1)]), [], ''),
        st('빈 옆 모눈에 옆에서 본 모양을 그려요.', '옆에서 본 모양 = 왼쪽부터 4, 4, 4, 1, 1칸 높이', sideOps, [], '')
      ],
      answerStep: { ops: sideOps, hl: [] },
      answerInPrompt: true,
      boardAnswer: '옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* ---------- 확인학습 29번 ---------- */
  ORIG['6-2s-u3-practice-29-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p29');
    if (!svg || compact(question?.answer) !== '56개' || !hasText(prompt, '12번째에 올 모양')) return null;
    const figs = ['f1', 'f2', 'f3', 'f4'].map(name => gridCells(svg, name));
    if (figs.some(cells => !cells.length)) return null;
    const box = cells => ({ x: Math.min(...cells.map(c => c.box.x)), y: Math.min(...cells.map(c => c.box.y)), w: Math.max(...cells.map(c => c.box.x + c.box.w)) - Math.min(...cells.map(c => c.box.x)), h: Math.max(...cells.map(c => c.box.y + c.box.h)) - Math.min(...cells.map(c => c.box.y)) });
    const frame = (cells, col) => { const b = box(cells); return path(`M${b.x - 3} ${b.y - 3}H${b.x + b.w + 3}V${b.y + b.h + 3}H${b.x - 3}Z`, col, 2.3); };
    const sums = figs.map(cells => cells.reduce((a, cell) => a + cell.v, 0));
    if (sums.join() !== '12,16,20,24') return null;
    const label = (cells, s, col) => { const b = box(cells); return hand(b.x + b.w / 2, b.y + b.h + 36, s, col, 11); };
    return {
      given: ['첫째~넷째 모양을 위에서 본 모양과 쌓기나무 수'],
      ask: '12번째 모양의 쌓기나무 수',
      steps: [
        st('첫째 모양의 쌓기나무 수를 모두 더해요.', '첫째 모양의 쌓기나무 = 1+3+2+3+1+2 = 12개', [frame(figs[0], B), label(figs[0], '12개', B)], [], ''),
        st('둘째 모양의 쌓기나무 수를 모두 더해요.', '둘째 모양의 쌓기나무 = 2+4+4+3+1+2 = 16개', [frame(figs[1], G), label(figs[1], '16개', G)], [], ''),
        st('셋째·넷째 모양도 더하면 4개씩 늘어나요.', '셋째 = 20개 · 넷째 = 24개 → 늘어나는 수 = 4개', [frame(figs[2], R), label(figs[2], '20개', R), frame(figs[3], R), label(figs[3], '24개', R)], [], ''),
        st('12번째는 첫째에서 11번 늘어난 모양이에요.', '12번째 쌓기나무 = 12 + 4×11 = 12 + 44 = 56개', [], ['12번째에 올 모양'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인지'] }
    };
  };
})(window);
