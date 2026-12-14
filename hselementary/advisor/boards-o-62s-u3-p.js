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

  /* ---------- 확인학습 9~12번: 위에서 본 모양(수) -> 앞·옆에서 본 모양 ---------- */
  const viewBoard = (id, no, needle, count, drawViews) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id);
    if (!svg || !hasText(prompt, needle)) return null;
    const steps = [], answerOps = [];
    for (let i = 1; i <= count; i += 1) {
      const top = gridCells(svg, `top${i}`);
      if (!top.length) return null;
      const R = Math.max(...top.map(c => c.r)) + 1, C = Math.max(...top.map(c => c.c)) + 1;
      const h = Array.from({ length: R }, () => Array(C).fill(0));
      top.forEach(cell => { h[cell.r][cell.c] = cell.v; });
      const at = (r, c) => top.find(cell => cell.r === r && cell.c === c)?.box;
      const pre = count > 1 ? `(${i}) ` : '';
      for (const kind of drawViews[i - 1]) {
        if (kind === 'front') {
          const front = frontView(h);
          const marks = front.map((v, c) => { for (let r = 0; r < R; r += 1) if (h[r][c] === v) return at(r, c); return null; });
          const gr = Math.max(...gridCells(svg, `front${i}`).map(c => c.r)) + 1;
          const ops = shadeCells(svg, `front${i}`, bottomCells(front, gr));
          answerOps.push(...ops);
          steps.push(st(`${pre}앞에서 보면 세로줄마다 가장 높은 칸만 보여요. 그 칸을 찾아 앞 모눈에 그려요.`, `${pre}앞에서 보이는 높이 = 왼쪽부터 ${front.join(', ')}개`, [...clean(marks.map(b => b && oval(b, G))), ...ops], [], ''));
        } else {
          const side = sideView(h);
          const marks = side.map((v, k) => { const r = R - 1 - k; const c = h[r].indexOf(v); return at(r, c); });
          const gr = Math.max(...gridCells(svg, `side${i}`).map(c => c.r)) + 1;
          const ops = shadeCells(svg, `side${i}`, bottomCells(side, gr));
          answerOps.push(...ops);
          steps.push(st(`${pre}오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 칸을 찾아 옆 모눈에 그려요.`, `${pre}옆에서 보이는 높이 = 앞쪽 줄부터 ${side.join(', ')}개`, [...clean(marks.map(b => b && oval(b, B))), ...ops], [], ''));
        }
      }
    }
    return {
      given: ['위에서 본 모양과 각 칸의 쌓기나무 수', '그릴 빈 모눈'],
      ask: drawViews.flat().includes('front') && drawViews.flat().includes('side') ? '앞에서 본 모양과 옆에서 본 모양' : (drawViews.flat().includes('front') ? '앞에서 본 모양' : '옆에서 본 모양'),
      steps,
      answerStep: { ops: answerOps, hl: [] },
      answerInPrompt: true,
      boardAnswer: '빈 모눈에 직접 그리기'
    };
  };
  ORIG['6-2s-u3-practice-9-original'] = viewBoard('p9', 9, '□ 안의 숫자는 그 곳에', 2, [['front', 'side'], ['front', 'side']]);
  ORIG['6-2s-u3-practice-10-original'] = viewBoard('p10', 10, '앞에서 본 모양을 그려', 1, [['front']]);
  ORIG['6-2s-u3-practice-11-original'] = viewBoard('p11', 11, '앞과 옆에서 본 모양을 각각', 1, [['front', 'side']]);
  ORIG['6-2s-u3-practice-12-original'] = viewBoard('p12', 12, '옆에서 본 모양을 그려', 2, [['side'], ['side']]);

  /* ---------- 확인학습 16번 ---------- */
  ORIG['6-2s-u3-practice-16-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p16');
    if (!svg || !hasText(prompt, '가장 적게', '각 칸에 쌓여')) return null;
    const top = gridCells(svg, 'top'), side = gridCells(svg, 'side'), front = gridCells(svg, 'front');
    if (top.length !== 4 || !side.length || !front.length) return null;
    const at = (r, c) => top.find(cell => cell.r === r && cell.c === c)?.box;
    const back = at(0, 0), f0 = at(1, 0), f1 = at(1, 1), f2 = at(1, 2);
    const sideBox = (r, c) => side.find(cell => cell.r === r && cell.c === c)?.box;
    const frontBox = (r, c) => front.find(cell => cell.r === r && cell.c === c)?.box;
    if (!back || !f0 || !f1 || !f2) return null;
    const put = (b, s, col) => hand(b.cx, b.cy + 6, s, col, 15);
    return {
      given: ['앞·옆(오른쪽)에서 본 모양', '위에서 본 모양의 빈 칸 4개'],
      ask: '가장 적게 쌓을 때 각 칸의 쌓기나무 수',
      steps: [
        st('옆에서 보면 왼쪽이 앞쪽이에요. 오른쪽 세로줄이 뒤쪽 줄이고 3칸 높이예요. 뒤쪽 줄은 한 칸뿐이에요.', '뒤쪽 칸 = 옆에서 본 뒤쪽 높이 = 3개', clean([sideBox(0, 1) && oval(sideBox(0, 1), B), put(back, 3, B)]), [], ''),
        st('앞에서 보면 가운데 세로줄은 1칸, 오른쪽 세로줄은 2칸 높이예요.', '앞쪽 줄 가운데 칸 = 1개 · 앞쪽 줄 오른쪽 칸 = 2개', clean([frontBox(2, 1) && oval(frontBox(2, 1), G), frontBox(1, 2) && oval(frontBox(1, 2), G), put(f1, 1, G), put(f2, 2, G)]), [], ''),
        st('왼쪽 세로줄 3칸은 뒤쪽 칸이 이미 채웠어요. 앞쪽 줄 왼쪽 칸은 가장 적게 1개만 쌓아요.', '앞쪽 줄 왼쪽 칸 = 가장 적게 1개', clean([frontBox(0, 0) && oval(frontBox(0, 0), R), put(f0, 1, R)]), [], '')
      ],
      answerStep: { ops: [], hl: [] },
      answerInPrompt: true,
      boardAnswer: '위에서 본 모양의 각 칸에 수를 써넣기'
    };
  };

  /* ---------- 확인학습 20번 ---------- */
  ORIG['6-2s-u3-practice-20-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p20');
    if (!svg || compact(question?.answer) !== '10개' || !hasText(prompt, '똑같은 모양으로')) return null;
    const top = gridCells(svg, 'top');
    const at = (r, c) => cellBox(svg, 'top', r, c);
    const need = [[0, 0, 1], [0, 1, 2], [1, 1, 3], [1, 2, 3], [2, 1, 1]];
    if (need.some(([r, c]) => !at(r, c))) return null;
    const note = (r, c, s, col) => { const b = at(r, c); return hand(b.cx, b.cy + 7, s, col, 18); };
    const frontBox = c => cellBox(svg, 'front', 0, c), sideBox = r => cellBox(svg, 'side', 0, r);
    return {
      given: ['위에서 본 모양(5칸)', '앞에서 본 높이 1, 3, 3개', '옆에서 본 높이 앞쪽 줄부터 1, 3, 2개'],
      ask: '똑같은 모양으로 쌓는 데 필요한 쌓기나무의 수',
      steps: [
        st('앞에서 본 높이가 세로줄마다 정해져 있어요. 첫째 줄은 1칸, 둘째·셋째 줄은 3칸 높이예요.', '앞에서 본 높이 = 왼쪽부터 1, 3, 3개', clean([1, 3, 3].map((v, c) => { const b = frontBox(c); return b && hand(b.cx, b.y - 7, v, G, 20); })), [], ''),
        st('앞쪽 줄(맨 아래)은 한 칸이고 옆에서 1칸 높이예요. 가운데 줄은 3칸, 뒤쪽 줄은 2칸 높이예요.', '옆에서 본 높이 = 앞쪽 줄부터 1, 3, 2개', clean([1, 3, 2].map((v, k) => { const b = sideBox(k); return b && hand(b.cx, b.y - 7, v, B, 20); })), [], ''),
        st('앞에서 본 높이와 옆에서 본 높이를 함께 맞춰 칸마다 쌓기나무 수를 정해요.', '뒤쪽 줄 = 1+2 = 3개 · 가운데 줄 = 3+3 = 6개 · 앞쪽 줄 = 1개', clean([note(0, 0, 1, R), note(0, 1, 2, R), note(1, 1, 3, R), note(1, 2, 3, R)]), [], ''),
        st('모두 더해요.', '필요한 쌓기나무 = 3+6+1 = 10개', [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인가'] }
    };
  };

  /* ---------- 확인학습 21번 ---------- */
  ORIG['6-2s-u3-practice-21-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p21');
    if (!svg || compact(question?.answer) !== '6가지' || !hasText(prompt, '만들 수', '방법은 모두')) return null;
    const at = (r, c) => cellBox(svg, 'top', r, c);
    const cells = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
    if (cells.some(([r, c]) => !at(r, c))) return null;
    const note = (r, c, s, col) => { const b = at(r, c); return hand(b.cx, b.cy + 6, s, col, 15); };
    const rowNote = (r, s) => { const b = at(r, 2) || at(r, 0); return hand(b.x + b.w + 14, b.cy + 6, s, G, 17); };
    const colNote = (c, s) => { const b = at(2, c); return hand(b.cx, b.y + b.h + 18, s, B, 17); };
    return {
      given: ['위에서 본 모양(7칸)', '앞에서 본 높이 2, 1, 3개', '옆에서 본 높이 앞쪽 줄부터 2, 3, 2개'],
      ask: '쌓기나무를 쌓는 방법의 수',
      steps: [
        st('앞에서 본 높이는 세로줄마다, 옆에서 본 높이는 가로줄마다 가장 높은 칸의 수예요.', '세로줄의 가장 높은 수 = 2, 1, 3개 · 가로줄의 가장 높은 수 = 뒤쪽부터 2, 3, 2개', clean([colNote(0, 2), colNote(1, 1), colNote(2, 3), rowNote(0, 2), rowNote(1, 3), rowNote(2, 2)]), [], ''),
        st('줄에 한 칸뿐이거나 높이가 1인 칸은 수가 정해져요.', '뒤쪽 칸 = 2개 · 가운데 세로줄 두 칸 = 1개씩 · 가운데 줄 오른쪽 칸 = 3개', clean([note(0, 0, 2, R), note(1, 1, 1, R), note(2, 1, 1, R), note(1, 2, 3, R)]), [], ''),
        st('가운데 줄 왼쪽 칸은 1개 또는 2개예요.', '가운데 줄 왼쪽 칸 = 1개, 2개 → 2가지', clean([at(1, 0) && oval(at(1, 0), G)]), [], ''),
        st('앞쪽 줄의 왼쪽·오른쪽 칸도 1개 또는 2개인데, 둘 다 1개이면 앞쪽 줄에서 2개가 보이지 않아요.', '앞쪽 줄 두 칸 = (1,2), (2,1), (2,2) → 3가지', clean([at(2, 0) && oval(at(2, 0), B), at(2, 2) && oval(at(2, 2), B)]), [], ''),
        st('두 경우를 곱해요.', '쌓는 방법 = 2×3 = 6가지', [], ['몇 가지'], '')
      ],
      answerStep: { ops: [], hl: ['몇 가지'] }
    };
  };

  /* ---------- 확인학습 22번 ---------- */
  ORIG['6-2s-u3-practice-22-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p22');
    if (!svg || compact(question?.answer) !== '4개' || !hasText(prompt, '가의 2층', '나의 3층')) return null;
    const a = gridCells(svg, 'a'), b = gridCells(svg, 'b');
    if (a.length !== 10 || b.length !== 9) return null;
    const A = a.filter(cell => cell.v >= 2), Bc = b.filter(cell => cell.v >= 3);
    if (A.length !== 8 || Bc.length !== 4) return null;
    const box = cells => ({ x: Math.min(...cells.map(c => c.box.x)), y: Math.max(...cells.map(c => c.box.y + c.box.h)) + 22 });
    return {
      given: ['위에서 본 모양 가, 나', '각 칸의 수 = 그 칸에 쌓은 쌓기나무 수'],
      ask: '가의 2층과 나의 3층의 쌓기나무 수의 차',
      steps: [
        st('2층에 쌓기나무가 있는 칸은 수가 2 이상인 칸이에요. 가에서 2 이상인 칸을 ○ 해요.', '가의 2층 = 2 이상인 칸 = 8개', [...clean(A.map(cell => oval(cell.box, G))), hand(box(a).x, box(a).y, '가의 2층 = 8개', G, 17)], [], ''),
        st('3층에 쌓기나무가 있는 칸은 수가 3 이상인 칸이에요. 나에서 3 이상인 칸을 ○ 해요.', '나의 3층 = 3 이상인 칸 = 4개', [...clean(Bc.map(cell => oval(cell.box, B))), hand(box(b).x, box(b).y, '나의 3층 = 4개', B, 17)], [], ''),
        st('두 수의 차를 구해요.', '두 층의 차 = 8−4 = 4개', [], ['차는 몇 개'], '')
      ],
      answerStep: { ops: [], hl: ['차는 몇 개'] }
    };
  };

  /* ---------- 확인학습 48·49·50번: 등분한 입체의 칠해진 면 수 ---------- */
  const gridCubeOf = (svg, tag) => {
    const g = svg?.querySelector(`g[data-gc="${tag}"]`);
    if (!g) return null;
    const a = num(g, 'data-a'), b = num(g, 'data-b'), c = num(g, 'data-c'), size = num(g, 'data-size'), ox = num(g, 'data-ox'), base = num(g, 'data-base');
    if (![a, b, c, size, ox, base].every(Number.isFinite)) return null;
    const hh = Math.sqrt(3) * size / 2, d = size / 2;
    const v = (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size];
    return { a, b, c, v };
  };
  const polyPath = (cube, pts, col, dash = '', fill = 0) => path(`M${pts.map(p => cube.v(...p).map(n => n.toFixed(1)).join(' ')).join('L')}Z`, col, 2.2, dash, fill);
  const seg = (cube, p, q, col, w = 4.5) => path(`M${cube.v(...p).map(n => n.toFixed(1)).join(' ')}L${cube.v(...q).map(n => n.toFixed(1)).join(' ')}`, col, w);
  const faceLabel = (cube, p, s, col, size = 15) => { const [x, y] = cube.v(...p); return hand(x, y + 5, s, col, size); };
  // 안쪽 칸(가장자리를 뺀 부분) 다각형: 위·앞·오른쪽 면
  const innerFaces = (cube, col, dash = '', fill = 0) => {
    const { a, b, c } = cube;
    return {
      top: polyPath(cube, [[1, 1, c], [a - 1, 1, c], [a - 1, b - 1, c], [1, b - 1, c]], col, dash, fill),
      front: polyPath(cube, [[1, 0, 1], [a - 1, 0, 1], [a - 1, 0, c - 1], [1, 0, c - 1]], col, dash, fill),
      right: polyPath(cube, [[a, 1, 1], [a, b - 1, 1], [a, b - 1, c - 1], [a, 1, c - 1]], col, dash, fill)
    };
  };
  ORIG['6-2s-u3-practice-48-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p48'), cube = gridCubeOf(svg, 'g48');
    if (!cube || compact(question?.answer) !== '896개' || !hasText(prompt, '10등분', '1000개')) return null;
    const f = innerFaces(cube, G, '', .22);
    const inside = innerFaces(cube, B, '5 4', 0);
    return {
      given: ['겉면이 모두 파란색인 정육면체', '가로·세로·높이를 모두 10등분 → 작은 정육면체 1000개'],
      ask: '한 면만 색칠된 것과 한 면도 색칠되지 않은 것의 합',
      steps: [
        st('한 면만 색칠된 것은 각 면에서 가장자리를 뺀 안쪽 칸이에요.', '한 면의 한 면만 색칠된 것 = (10−2)×(10−2) = 64개', [f.top, f.front, f.right, hand(52, 50, '8×8', G, 15)], [], ''),
        st('정육면체에는 면이 여섯 개 있어요.', '한 면만 색칠된 것 = 64×6 = 384개', [f.top, f.front, f.right, hand(52, 50, '×6면', G, 15)], [], ''),
        st('어느 면도 색칠되지 않은 것은 겉을 한 겹 벗긴 안쪽 정육면체예요.', '한 면도 색칠되지 않은 것 = 8×8×8 = 512개', [inside.top, inside.front, inside.right, hand(52, 50, '8×8×8', B, 15)], [], ''),
        st('두 가지를 더해요.', '두 가지의 합 = 384+512 = 896개', [], ['모두 몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['모두 몇 개인가'] }
    };
  };
  ORIG['6-2s-u3-practice-49-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p49'), cube = gridCubeOf(svg, 'g49');
    if (!cube || compact(question?.answer) !== '36개' || !hasText(prompt, '2개의 면에 색이')) return null;
    const { a, b, c } = cube;
    const edges = [[[1, 0, c], [a - 1, 0, c]], [[a, 1, c], [a, b - 1, c]], [[0, b, c], [a, b, c]].map(p => p).slice(0, 0), [[1, 0, 0], [a - 1, 0, 0]], [[a, 1, 0], [a, b - 1, 0]], [[a, 0, 1], [a, 0, c - 1]], [[0, 0, 1], [0, 0, c - 1]], [[a, b, 1], [a, b, c - 1]], [[0, 1, c], [0, b - 1, c]]].filter(e => e.length === 2);
    const marks = edges.map(([p, q]) => seg(cube, p, q, R));
    return {
      given: ['쌓기나무 125개로 만든 정육면체(한 면 25개)', '겉면을 모두 파란색으로 칠함'],
      ask: '2개의 면에 색이 칠해진 쌓기나무의 수',
      steps: [
        st('2개의 면에 색이 칠해진 것은 모서리에 있는 쌓기나무예요. 꼭짓점의 쌓기나무는 3개의 면이 칠해져요.', '한 모서리에서 2면만 칠해진 것 = 5−2 = 3개', [...marks, faceLabel(cube, [a / 2, 0, c + 0.2], '5−2=3', R, 14)], [], ''),
        st('정육면체에는 모서리가 12개 있어요.', '2면만 칠해진 것 = 3×12 = 36개', [...marks], ['몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인가'] }
    };
  };
  ORIG['6-2s-u3-practice-50-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p50'), cube = gridCubeOf(svg, 'g50');
    if (!cube || !hasText(prompt, '3등분', '4등분', '5등분') || !String(question?.answer).includes('6개') || !String(question?.answer).includes('22개')) return null;
    const { a, b, c } = cube;
    const f = innerFaces(cube, G, '', .22), inside = innerFaces(cube, B, '5 4', 0);
    return {
      given: ['정육면체의 겉면에 페인트', '가로 3등분 · 세로 4등분 · 높이 5등분'],
      ask: '어느 면에도 칠해지지 않은 것과 한 면에만 칠해진 것의 수',
      steps: [
        st('어느 면에도 칠해지지 않은 것은 겉을 한 겹 벗긴 안쪽 직육면체예요.', '칠해지지 않은 것 = (3−2)×(4−2)×(5−2) = 1×2×3 = 6개', [inside.top, inside.front, inside.right], [], ''),
        st('한 면에만 칠해진 것은 각 면의 가장자리를 뺀 안쪽 칸이에요. 위·아래 면부터 세요.', '위·아래 면 = (3−2)×(4−2)×2면 = 4개', [f.top, faceLabel(cube, [a / 2, b / 2, c], '1×2', G, 13)], [], ''),
        st('앞·뒤 면을 세요.', '앞·뒤 면 = (3−2)×(5−2)×2면 = 6개', [f.front, faceLabel(cube, [a / 2, 0, c / 2], '1×3', G, 13)], [], ''),
        st('옆 두 면을 세요.', '옆 두 면 = (4−2)×(5−2)×2면 = 12개', [f.right, faceLabel(cube, [a, b / 2, c / 2], '2×3', G, 13)], [], ''),
        st('세 가지를 모두 더해요.', '한 면에만 칠해진 것 = 4+6+12 = 22개', [], ['각각 구하여라'], '')
      ],
      answerStep: { ops: [], hl: ['각각 구하여라'] }
    };
  };

  /* ---------- 확인학습 36·37번: 규칙에 따라 쌓은 모양의 쌓기나무 수 ---------- */
  const sumBoard = (id, needle, names, answer, step, askHl, last) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id);
    if (!svg || compact(question?.answer) !== answer || !hasText(prompt, needle)) return null;
    const figs = names.map(name => gridCells(svg, name));
    if (figs.some(cells => !cells.length)) return null;
    const sums = figs.map(cells => cells.reduce((a, cell) => a + cell.v, 0));
    const box = cells => ({ x: Math.min(...cells.map(c => c.box.x)), y: Math.min(...cells.map(c => c.box.y)), w: Math.max(...cells.map(c => c.box.x + c.box.w)) - Math.min(...cells.map(c => c.box.x)), h: Math.max(...cells.map(c => c.box.y + c.box.h)) - Math.min(...cells.map(c => c.box.y)) });
    const frame = (cells, col) => { const b = box(cells); return path(`M${b.x - 3} ${b.y - 3}H${b.x + b.w + 3}V${b.y + b.h + 3}H${b.x - 3}Z`, col, 2.3); };
    const label = (cells, s, col) => { const b = box(cells); return hand(b.x + b.w / 2, b.y + b.h + 20, s, col, 14); };
    const cols = [B, G, R];
    return {
      given: ['규칙에 따라 쌓은 모양을 위에서 본 그림', '□ 안의 수 = 그 자리에 쌓을 쌓기나무의 수'],
      ask: last.ask,
      steps: [
        st('각 모양의 □ 안의 수를 모두 더해 쌓기나무의 수를 구해요.', last.l1(sums), [...figs.flatMap((cells, i) => [frame(cells, cols[i % 3]), label(cells, `${sums[i]}개`, cols[i % 3])])], [], ''),
        st('모양이 하나 늘 때마다 몇 개씩 늘어나는지 찾아요.', last.l2(sums), [], [], ''),
        st(step, last.l3(sums), [], askHl, '')
      ],
      answerStep: { ops: [], hl: askHl }
    };
  };
  ORIG['6-2s-u3-practice-36-original'] = sumBoard('p36', '네 번째에 올 모양', ['f1', 'f2', 'f3'], '39개', '네 번째 모양은 셋째 모양에서 9개 더 필요해요.', ['몇 개 필요한가'], {
    ask: '네 번째 모양에 필요한 쌓기나무의 수',
    l1: s => `쌓기나무 수 = ${s.join(', ')}개`,
    l2: s => `늘어나는 수 = ${s[1]}−${s[0]} = 9개`,
    l3: s => `네 번째 쌓기나무 = ${s[2]}+9 = 39개`
  });
  ORIG['6-2s-u3-practice-37-original'] = sumBoard('p37', '다섯 번째에 올 모양', ['f1', 'f2', 'f3', 'f4'], '35개', '다섯 번째 모양은 넷째 모양에서 6개 더 필요해요.', ['몇 개 필요한가'], {
    ask: '다섯 번째 모양에 필요한 쌓기나무의 수',
    l1: s => `쌓기나무 수 = ${s.join(', ')}개`,
    l2: s => `늘어나는 수 = ${s[1]}−${s[0]} = 6개`,
    l3: s => `다섯 번째 쌓기나무 = ${s[3]}+6 = 35개`
  });

  /* ---------- 2026-12-14 3차: 등각(입체) 쌓기나무 그림이 있는 확인학습 ---------- */
  const isoOf = (svg, tag) => {
    const g = svg?.querySelector(`g[data-iso="${tag}"]`);
    if (!g) return null;
    const rows = num(g, 'data-rows'), cols = num(g, 'data-cols'), size = num(g, 'data-size'), ox = num(g, 'data-ox'), base = num(g, 'data-base');
    if (![rows, cols, size, ox, base].every(Number.isFinite)) return null;
    const hh = Math.sqrt(3) * size / 2, d = size / 2;
    const v = (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size];
    return { rows, cols, size, v, top: (r, c, k) => v(c + .5, rows - 1 - r + .5, k) };
  };
  const numAt = (iso, h, fmt, col = B, size = 13) => h.flatMap((row, r) => row.map((n, c) => {
    if (!n) return null;
    const [x, y] = iso.top(r, c, n), s = fmt(r, c, n);
    return s == null ? null : hand(x, y + 5, s, col, size);
  })).filter(Boolean);
  const rowText = h => h.map(row => row.filter(Boolean).join(', ')).filter(Boolean).join(' / ');
  const isoViewBoard = (id, h, needle, answerNeedle, n, shift) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), iso = isoOf(svg, id);
    if (!iso || !hasText(prompt, needle) || !String(question?.answer).includes(answerNeedle)) return null;
    if (Number(svg.querySelector(`g[data-iso="${id}"]`).getAttribute('data-cube-count')) !== h.flat().reduce((a, b) => a + b, 0)) return null;
    const front = frontView(h), side = sideView(h);
    const topCells = h.flatMap((row, r) => row.map((v, c) => (v ? [r + shift[0], c + shift[1]] : null)).filter(Boolean));
    const topOps = shadeCells(svg, 'top', topCells), frontOps = shadeCells(svg, 'front', bottomCells(front, n)), sideOps = shadeCells(svg, 'side', bottomCells(side, n));
    return {
      given: ['쌓기나무로 쌓은 모양 그림', '그릴 빈 모눈 3개'],
      ask: '위, 앞, 옆에서 본 모양',
      steps: [
        st('그림을 보고 자리마다 쌓기나무가 몇 개 쌓였는지 맨 위 면에 써요.', `쌓기나무 수 = ${h.flat().filter(Boolean).join('+')} = ${h.flat().reduce((a, b) => a + b, 0)}개`, numAt(iso, h, (r, c, k) => k, B), [], ''),
        st('위에서 보면 쌓기나무가 놓인 자리가 모두 보여요. 위 모눈에 그려요.', `위에서 본 모양 = 놓인 자리 ${topCells.length}칸`, topOps, [], ''),
        st('앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보여요.', `앞에서 본 높이 = 왼쪽부터 ${front.join(', ')}칸`, frontOps, [], ''),
        st('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 쌓기나무만 보여요.', `옆에서 본 높이 = 앞쪽 줄부터 ${side.join(', ')}칸`, sideOps, [], '')
      ],
      answerStep: { ops: [...topOps, ...frontOps, ...sideOps], hl: [] },
      answerInPrompt: true,
      boardAnswer: '위·앞·옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };
  ORIG['6-2s-u3-practice-1-original'] = isoViewBoard('p1', [[0, 0, 2], [3, 1, 2], [1, 0, 1]], '쌓기나무 10개로 만든', '3칸·1칸·2칸', 4, [1, 0]);
  ORIG['6-2s-u3-practice-5-original'] = isoViewBoard('p5', [[1, 1, 0], [1, 3, 1], [1, 2, 0]], '바닥에 닿는 면의 개수는 7개', '1칸·3칸·1칸', 5, [1, 1]);

  ORIG['6-2s-u3-practice-15-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p15'), iso = isoOf(svg, 'iso15');
    if (!iso || !hasText(prompt, '1층 모양을 보고 2층과 3층') || !String(question?.answer).includes('2층은')) return null;
    const h = [[3, 2, 1], [0, 1, 0]];
    const l2 = shadeCells(svg, 'l2', [[0, 0], [0, 1]]), l3 = shadeCells(svg, 'l3', [[0, 0]]);
    const l1 = gridCells(svg, 'l1');
    if (l1.length !== 6) return null;
    return {
      given: ['쌓기나무로 쌓은 모양', '1층 모양'],
      ask: '2층 모양과 3층 모양',
      steps: [
        st('그림에서 칸마다 쌓기나무가 몇 개 쌓였는지 맨 위 면에 써요.', '쌓기나무 수 = 3+2+1+1 = 7개', numAt(iso, h, (r, c, k) => k, B), [], ''),
        st('2층에는 쌓기나무가 2개 이상 쌓인 칸이 있어요. 2층 모눈에 그려요.', '2층 = 2개 이상인 칸 = 뒤쪽 줄 왼쪽 2칸', l2, [], ''),
        st('3층에는 쌓기나무가 3개 쌓인 칸만 있어요. 3층 모눈에 그려요.', '3층 = 3개인 칸 = 뒤쪽 줄 왼쪽 1칸', l3, [], '')
      ],
      answerStep: { ops: [...l2, ...l3], hl: [] },
      answerInPrompt: true,
      boardAnswer: '2층과 3층 모양을 빈 모눈에 직접 그리기'
    };
  };
  ORIG['6-2s-u3-practice-18-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p18'), iso = isoOf(svg, 'iso18');
    if (!iso || !hasText(prompt, '위에서 본 모양을 보고 앞, 옆') || !String(question?.answer).includes('3칸·1칸 높이')) return null;
    const h = [[2, 1], [0, 1], [3, 1]];
    const front = frontView(h), side = sideView(h);
    const fo = shadeCells(svg, 'front', bottomCells(front, 3)), so = shadeCells(svg, 'side', bottomCells(side, 3));
    return {
      given: ['쌓기나무로 쌓은 모양', '위에서 본 모양(ㄷ 모양 6칸 아닌 5칸)'.replace('ㄷ 모양 6칸 아닌 5칸', '5칸')],
      ask: '앞에서 본 모양과 옆에서 본 모양',
      steps: [
        st('그림과 위에서 본 모양을 맞춰 칸마다 쌓기나무 수를 맨 위 면에 써요.', '쌓기나무 수 = 2+1+1+3+1 = 8개', numAt(iso, h, (r, c, k) => k, B), [], ''),
        st('앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보여요.', `앞에서 본 높이 = 왼쪽부터 ${front.join(', ')}칸`, fo, [], ''),
        st('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 쌓기나무만 보여요.', `옆에서 본 높이 = 앞쪽 줄부터 ${side.join(', ')}칸`, so, [], '')
      ],
      answerStep: { ops: [...fo, ...so], hl: [] },
      answerInPrompt: true,
      boardAnswer: '앞과 옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  // 직육면체(바닥면 포함 모든 겉면 칠함) 한 면·두 면 개수
  const cuboidBoard = (id, tag, dims, needle, answer) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), cube = gridCubeOf(svg, tag);
    if (!cube || cube.a !== dims[0] || cube.b !== dims[1] || cube.c !== dims[2] || !hasText(prompt, needle) || compact(question?.answer) !== compact(answer)) return null;
    const { a, b, c } = cube, f = innerFaces(cube, G, '', .22);
    const dx = a - 2, dy = b - 2, dz = c - 2;
    const e1 = [[[1, 0, c], [a - 1, 0, c]], [[1, 0, 0], [a - 1, 0, 0]], [[1, b, c], [a - 1, b, c]]].filter(() => dx > 0).map(([p, q]) => seg(cube, p, q, R));
    const e2 = [[[0, 0, 1], [0, 0, c - 1]], [[a, 0, 1], [a, 0, c - 1]], [[a, b, 1], [a, b, c - 1]]].filter(() => dz > 0).map(([p, q]) => seg(cube, p, q, B));
    const e3 = [[[0, 1, c], [0, b - 1, c]], [[a, 1, c], [a, b - 1, c]], [[a, 1, 0], [a, b - 1, 0]]].filter(() => dy > 0).map(([p, q]) => seg(cube, p, q, G));
    const one = 2 * (dx * dz) + 2 * (dx * dy) + 2 * (dy * dz), two = 4 * dx + 4 * dy + 4 * dz;
    return {
      given: ['쌓기나무를 직육면체 모양으로 쌓음', `가로 ${a}개 · 세로 ${b}개 · 높이 ${c}개`, '바닥면을 포함한 모든 면에 색칠'],
      ask: '한 면과 두 면이 색칠된 쌓기나무의 수',
      steps: [
        st('한 면만 색칠된 것은 각 면에서 가장자리를 뺀 안쪽 칸이에요. 앞면부터 세요.', `앞·뒤 면의 안쪽 = (${a}−2)×(${c}−2)×2면 = ${2 * dx * dz}개`, [f.front, hand(52, 50, `${dx}×${dz}`, G, 15)], [], ''),
        st('위·아래 면과 양옆 면의 안쪽 칸도 세요.', one - 2 * dx * dz === 0 ? '위·아래·양옆 면의 안쪽 = 0개' : `위·아래·양옆 면의 안쪽 = ${2 * dx * dy}+${2 * dy * dz} = ${2 * dx * dy + 2 * dy * dz}개`, [f.top, f.right], [], ''),
        st('두 면이 색칠된 것은 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이에요. 가로 모서리부터 세요.', `가로 모서리 4개 = (${a}−2)×4 = ${4 * dx}개`, e1, [], ''),
        st('높이 모서리도 세요.', `높이 모서리 4개 = (${c}−2)×4 = ${4 * dz}개`, e2, [], ''),
        st('세로 모서리도 세요.', `세로 모서리 4개 = (${b}−2)×4 = ${4 * dy}개`, e3, [], ''),
        st('한 면과 두 면이 색칠된 것의 수를 정리해요.', `한 면 = ${one}개 · 두 면 = ${[4 * dx, 4 * dz, 4 * dy].filter(Boolean).join('+')} = ${two}개`, [], ['각각 구하여라', '각각 몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['각각 구하여라', '각각 몇 개인가'] }
    };
  };
  ORIG['6-2s-u3-practice-43-original'] = cuboidBoard('p43', 'g43', [4, 2, 3], '직육면체 모양으로 쌓은 후', '한 면 4개, 두 면 12개');
  ORIG['6-2s-u3-practice-45-original'] = cuboidBoard('p45', 'g45', [5, 3, 3], '쌓기나무 45개', '한 면 14개, 두 면 20개');

  // 쌓기나무 모양의 색칠된 면 수 표(바닥면 포함)
  const faceCounts = (h) => {
    const R2 = h.length, C2 = h[0].length, at = (r, c) => (r >= 0 && r < R2 && c >= 0 && c < C2 ? h[r][c] : 0), out = [];
    for (let r = 0; r < R2; r += 1) for (let c = 0; c < C2; c += 1) for (let z = 1; z <= h[r][c]; z += 1) {
      let n = (z === h[r][c] ? 1 : 0) + (z === 1 ? 1 : 0);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (at(r + dr, c + dc) < z) n += 1; });
      out.push({ r, c, z, n });
    }
    return out;
  };
  const paintTableBoard = (id, h, needle, freqWant, topSize) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), iso = isoOf(svg, id);
    if (!iso || !hasText(prompt, needle) || compact(question?.answer) !== compact(freqWant.join(', '))) return null;
    const list = faceCounts(h), freq = [0, 1, 2, 3, 4, 5].map(n => list.filter(x => x.n === n).length);
    if (freq.join() !== freqWant.join()) return null;
    const cells = [0, 1, 2, 3, 4, 5].map(i => cellBox(svg, 'table', 0, i) || (() => { const node = svg.querySelector(`rect[data-g="table"][data-c="${i}"]`); if (!node) return null; const x = num(node, 'x'), y = num(node, 'y'), w = num(node, 'width'), hh = num(node, 'height'); return { x, y, w, h: hh, cx: x + w / 2, cy: y + hh / 2 }; })());
    if (cells.some(cell => !cell)) return null;
    const maxZ = Math.max(...h.flat()), layerLine = k => { const ls = list.filter(x => x.z === k), f = [1, 2, 3, 4, 5].map(n => [n, ls.filter(x => x.n === n).length]).filter(x => x[1]); return `${k}층 ${ls.length}개 = ${f.map(([n, m]) => `${n}면 ${m}개`).join(' · ')}`; };
    const tops = list.filter(x => x.z === h[x.r][x.c]).map(x => { const [px, py] = iso.top(x.r, x.c, x.z); return hand(px, py + 5, x.n, B, topSize); });
    const fill = freq.map((v, i) => hand(cells[i].cx, cells[i].cy + 6, v, R, 18));
    const layerSum = Array.from({ length: maxZ }, (_, i) => list.filter(x => x.z === i + 1).length).join('+');
    const steps = [st('층마다 쌓기나무가 몇 개인지 세요. 맨 위 면에 보이는 쌓기나무의 칠해진 면 수도 써 봐요.', `층별 쌓기나무 = ${layerSum} = ${list.length}개`, tops, [], '')];
    for (let k = 1; k <= maxZ; k += 1) steps.push(st(`${k}층 쌓기나무마다 바닥 또는 윗면, 가려지지 않은 옆면을 세어요.`, layerLine(k), [], [], ''));
    steps.push(st('칠해진 면 수가 같은 것끼리 모아 표에 써넣어요.', `면 수별 = ${freq.map((v, i) => (v ? `${i}면 ${v}개` : null)).filter(Boolean).join('·')}`, fill, [], ''));
    return { given: ['쌓기나무로 쌓은 모양', '바닥면을 포함한 모든 면에 색칠'], ask: '색칠된 면의 수가 같은 쌓기나무의 개수', steps, answerStep: { ops: fill, hl: [] }, answerInPrompt: true, boardAnswer: '표의 빈 칸에 알맞은 수 써넣기' };
  };
  ORIG['6-2s-u3-practice-46-original'] = paintTableBoard('p46', [[4, 2], [3, 2], [0, 2]], '13개의 쌓기나무', [0, 0, 4, 5, 3, 1], 12);
  ORIG['6-2s-u3-practice-47-original'] = paintTableBoard('p47', [[1, 1, 1, 1, 1], [1, 2, 2, 2, 1], [1, 2, 3, 2, 1], [1, 2, 2, 2, 1], [1, 1, 1, 1, 1]], '초록색을 칠하였다', [1, 9, 4, 16, 4, 1], 9);

  /* ---------- 본책 2차 해제(2026-12-14): 개념탐구 1·4, 예제 4-1·4-3 ---------- */
  const geoOf = svg => { const n = svg?.querySelector('g[data-geo]'); return n ? n.getAttribute('data-geo').split(',').map(Number) : null; };
  const ptOf = (svg, tag) => { const n = svg?.querySelector(`circle[data-pt="${tag}"]`); return n ? [num(n, 'cx'), num(n, 'cy')] : null; };
  const poly2 = (pts, col, w = 2.2, fill = 0) => path(`M${pts.map(q => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`, col, w, '', fill);
  const cutOf = (dims, P3) => {
    const [a, b, c] = P3, sub = (u, v) => u.map((x, i) => x - v[i]), u = sub(b, a), v = sub(c, a);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], f = p => n[0] * (p[0] - a[0]) + n[1] * (p[1] - a[1]) + n[2] * (p[2] - a[2]), cells = [];
    for (let x = 0; x < dims[0]; x += 1) for (let y = 0; y < dims[1]; y += 1) for (let z = 0; z < dims[2]; z += 1) {
      let mn = Infinity, mx = -Infinity;
      for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) { const val = f([x + dx, y + dy, z + dz]); mn = Math.min(mn, val); mx = Math.max(mx, val); }
      if (mn < 0 && mx > 0) cells.push([x, y, z]);
    }
    return cells;
  };

  // 개념탐구 4: 3×2×2 직육면체를 A, B, C 를 지나는 평면으로 자른다.
  ORIG['6-2s-u3-t33'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e4-exploration'), A = ptOf(svg, 'A'), Bp = ptOf(svg, 'B'), Cp = ptOf(svg, 'C');
    if (!svg || !A || !Bp || !Cp || !hasText(prompt, 'A, B, C 세 점을 통과하는 평면') || compact(question?.answer) !== '7개') return null;
    const cells = cutOf([3, 2, 2], [[0, 0, 2], [3, 2, 2], [3, 0, 0]]), top = cells.filter(c => c[2] === 1).length, bot = cells.filter(c => c[2] === 0).length;
    if (top !== 5 || bot !== 2) return null;
    const midY = (Bp[1] + Cp[1]) / 2, band = (y0, y1) => [[Bp[0], y0], [Cp[0], y0], [Cp[0], y1], [Bp[0], y1]];
    const tri = [path(`M${Bp[0]} ${Bp[1]}L${A[0]} ${A[1]}L${Cp[0]} ${Cp[1]}Z`, R, 3.2)];
    const topBand = [poly2(band(Bp[1], midY), G, 2.4, .25), hand(Cp[0] + 34, Bp[1] + 26, `2층 ${top}개`, G, 12)];
    const botBand = [poly2(band(midY, Cp[1]), B, 2.4, .25), hand(Cp[0] + 34, Cp[1] - 14, `1층 ${bot}개`, B, 12)];
    return {
      given: ['쌓기나무 8개 정육면체를 자른 예', '가로 3개·세로 2개·높이 2개 직육면체와 세 점 A, B, C'],
      ask: 'A, B, C를 지나는 평면에 잘린 쌓기나무의 수',
      steps: [
        st('세 점 A, B, C를 이어 평면이 지나가는 삼각형을 그려요.', '자르는 평면 = A, B, C를 지나는 삼각형', tri, [], ''),
        st('위층(2층)에서 평면이 지나는 쌓기나무를 세요.', `2층에서 잘린 쌓기나무 = ${top}개`, [...tri, ...topBand], [], ''),
        st('아래층(1층)에서도 평면이 지나는 쌓기나무를 세요.', `1층에서 잘린 쌓기나무 = ${bot}개`, [...tri, ...botBand], [], ''),
        st('두 층에서 센 것을 더해요.', `잘린 쌓기나무 = ${top}+${bot} = ${top + bot}개`, [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [...tri, ...topBand, ...botBand], hl: ['몇 개인가'] }
    };
  };

  // 예제 4-1: 4×4×4 정육면체를 가·나·다·라 를 지나는 평면으로 자른다.
  ORIG['6-2s-u3-t34'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e4-example-1'), geo = geoOf(svg), ga = ptOf(svg, 'ga'), na = ptOf(svg, 'na'), da = ptOf(svg, 'da'), ra = ptOf(svg, 'ra');
    if (!svg || !geo || !ga || !na || !da || !ra || !hasText(prompt, '가, 나, 다, 라 네 곳을 지나는 평면') || compact(question?.answer) !== '24개') return null;
    const [ox, oy, s] = geo, I = (u, v, w) => [ox + s * (u - v), oy + (s / 2) * (u + v) + w * s * 1.25];
    const cells = cutOf([4, 4, 4], [[0, 1, 0], [4, 1, 0], [0, 4, 4]]), oneLine = cells.filter(c => c[0] === 0);
    if (cells.length !== 24 || oneLine.length !== 6) return null;
    const plane = [poly2([ga, na, ra, da], R, 3, .14)];
    const slice = oneLine.map(([, v, w]) => poly2([I(4, v, w), I(4, v + 1, w), I(4, v + 1, w + 1), I(4, v, w + 1)], G, 2, .3));
    return {
      given: ['한 모서리에 쌓기나무 4개씩 쌓은 정육면체', '꼭짓점 가, 나, 다, 라'],
      ask: '가, 나, 다, 라를 지나는 평면에 잘린 쌓기나무의 수',
      steps: [
        st('네 점 가, 나, 다, 라를 이어 자르는 평면을 그려요.', '자르는 평면 = 가·나·다·라를 지나는 면', plane, [], ''),
        st('오른쪽 옆면의 한 줄에서 선이 지나가는 쌓기나무를 세요.', `한 줄에서 잘린 쌓기나무 = ${oneLine.length}개`, [...plane, ...slice], [], ''),
        st('자른 면은 왼쪽에서 오른쪽까지 모양이 같아요. 줄은 4개예요.', `잘린 쌓기나무 = ${oneLine.length}×4 = ${cells.length}개`, [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [...plane, ...slice], hl: ['몇 개인가'] }
    };
  };

  // 예제 4-3: 5×5×5 에서 색칠한 부분을 반대편까지 뺀다.
  ORIG['6-2s-u3-t36'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e4-example-3');
    if (!svg || !hasText(prompt, '색칠한 부분의 쌓기나무를 반대편 끝까지') || compact(question?.answer) !== '83개') return null;
    const darkOf = face => [...svg.querySelectorAll(`circle[data-ctr^="${face}-"]`)].map(n => { const [, a1, b1] = n.getAttribute('data-ctr').split('-').map((v, i) => (i ? Number(v) : v)); return { a: a1, b: b1, p: [num(n, 'cx'), num(n, 'cy')] }; });
    const fr = darkOf('front'), rt = darkOf('right'), tp = darkOf('top');
    if (fr.length !== 3 || rt.length !== 4 || tp.length !== 4) return null;
    const rem = new Set(), cnt = () => rem.size;
    fr.forEach(({ a: x, b: z }) => { for (let y = 0; y < 5; y += 1) rem.add([x, y, z].join()); });
    const n1 = cnt();
    rt.forEach(({ a: y, b: z }) => { for (let x = 0; x < 5; x += 1) rem.add([x, y, z].join()); });
    const n2 = cnt() - n1;
    tp.forEach(({ a: x, b: y }) => { for (let z = 0; z < 5; z += 1) rem.add([x, y, z].join()); });
    const n3 = cnt() - n1 - n2, all = cnt();
    if (n1 !== 15 || all !== 42 || 125 - all !== 83) return null;
    const mark = (list, col, txt) => list.map(d => hand(d.p[0], d.p[1] + 4, txt, col, 13));
    const o1 = mark(fr, R, '5'), o2 = mark(rt, G, '5'), o3 = mark(tp, B, '5');
    return {
      given: ['한 모서리에 쌓기나무 5개씩 쌓은 정육면체', '앞면·오른쪽 면·윗면의 색칠한 부분'],
      ask: '색칠한 부분을 반대편까지 빼고 남은 쌓기나무의 수',
      steps: [
        st('쌓기나무는 모두 몇 개인지 먼저 세요.', '전체 쌓기나무 = 5×5×5 = 125개', [], [], ''),
        st('앞면의 색칠한 칸은 뒤끝까지 5개씩 빠져요.', `앞면 구멍 = ${fr.length}줄 × 5개 = ${n1}개`, o1, [], ''),
        st('오른쪽 면의 색칠한 칸도 5개씩 빠져요. 이미 센 것은 빼고 세요.', `오른쪽 면 구멍 = ${rt.length}×5 = ${rt.length * 5}개 중 겹친 ${rt.length * 5 - n2}개를 빼면 ${n2}개`, [...o1, ...o2], [], ''),
        st('윗면의 색칠한 칸도 5개씩 빠져요. 겹친 것은 한 번만 세요.', `윗면 구멍 = ${tp.length}×5 = ${tp.length * 5}개 중 겹친 ${tp.length * 5 - n3}개를 빼면 ${n3}개`, [...o1, ...o2, ...o3], [], ''),
        st('빠진 쌓기나무를 모두 더해요.', `빠진 쌓기나무 = ${n1}+${n2}+${n3} = ${all}개`, [], [], ''),
        st('전체에서 빠진 것을 빼면 남은 쌓기나무예요.', `남은 쌓기나무 = 125−${all} = ${125 - all}개`, [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [...o1, ...o2, ...o3], hl: ['몇 개인가'] }
    };
  };

  // 개념탐구 1: 위에서 본 모양(수)에서 네 방향에서 본 모양
  ORIG['6-2s-u3-t1'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'e1-exploration'), cells = svg && gridCells(svg, 'top');
    if (!svg || cells?.length !== 10 || !hasText(prompt, '앞쪽, 뒤쪽, 왼쪽, 오른쪽에서 보았을 때') || !String(question?.answer).includes('앞쪽 1·2·3·4·1칸')) return null;
    const h = Array.from({ length: 6 }, () => Array(6).fill(0));
    cells.forEach(cell => { h[cell.r][cell.c] = cell.v; });
    const trim = a => { let i = 0, j = a.length; while (i < j && a[i] === 0) i += 1; while (j > i && a[j - 1] === 0) j -= 1; return a.slice(i, j); };
    const fv = trim(frontView(h)), bv = [...fv].reverse(), rv = trim(sideView(h)), lv = [...rv].reverse();
    if (fv.join() !== '1,2,3,4,1' || lv.join() !== '1,4,2,1') return null;
    const at = (r, c) => cells.find(cell => cell.r === r && cell.c === c)?.box;
    const colMaxBoxes = frontView(h).map((v, c) => { if (!v) return null; for (let r = 0; r < 6; r += 1) if (h[r][c] === v) return at(r, c); return null; }).filter(Boolean);
    const rowMaxBoxes = h.map((row, r) => { const v = Math.max(...row); if (!v) return null; return at(r, row.indexOf(v)); }).filter(Boolean);
    const sh = (name, v) => shadeCells(svg, name, bottomCells(v, 5));
    return {
      given: ['위에서 본 모양과 각 칸의 쌓기나무 수', '네 방향에서 본 모양을 그릴 빈 모눈'],
      ask: '앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양',
      steps: [
        st('앞쪽에서는 세로줄마다 가장 높은 칸만 보여요. 가장 큰 수를 찾아요.', `앞쪽에서 보이는 높이 = 왼쪽부터 ${fv.join(', ')}개`, clean(colMaxBoxes.map(box => oval(box, G))), [], ''),
        st('빈 앞쪽 모눈에 앞쪽에서 본 모양을 그려요.', `앞쪽에서 본 모양 = ${fv.join('·')}칸 높이`, sh('view-front', fv), [], ''),
        st('뒤쪽에서 보면 앞쪽에서 본 모양의 좌우가 바뀌어요.', `뒤쪽에서 본 모양 = ${bv.join('·')}칸 높이`, sh('view-back', bv), [], ''),
        st('오른쪽에서는 가로줄마다 가장 높은 칸이 보여요. 앞쪽 줄부터 읽어요.', `오른쪽에서 본 모양 = 앞쪽부터 ${rv.join('·')}칸 높이`, [...clean(rowMaxBoxes.map(box => oval(box, B))), ...sh('view-right', rv)], [], ''),
        st('왼쪽에서는 뒤쪽 줄부터 읽어요. 오른쪽에서 본 모양과 좌우가 바뀌어요.', `왼쪽에서 본 모양 = 뒤쪽부터 ${lv.join('·')}칸 높이`, sh('view-left', lv), [], '')
      ],
      answerStep: { ops: [...sh('view-front', fv), ...sh('view-back', bv), ...sh('view-left', lv), ...sh('view-right', rv)], hl: ['모양을 그려라'] }
    };
  };

  /* ---------- 3차(새 판정 규칙): 확인학습 2·4·6·44, 예제 1-2 ---------- */
  const sideBoard = (id, needle, ansNeedle, h, rows, plan) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), top = svg && gridCells(svg, 'top');
    if (!svg || !top?.length || !hasText(prompt, needle) || !String(question?.answer).includes(ansNeedle)) return null;
    const at = (r, c) => top.find(x => x.r === r && x.c === c)?.box;
    const note = (r, c, s, col = B) => { const b = at(r, c); return b && hand(b.cx, b.cy + 5, s, col, 13); };
    const sideH = sideView(h);
    const sideOps = shadeCells(svg, 'side', bottomCells(sideH, rows));
    const steps = plan.map(([msg, line, cells]) => st(msg, line, clean(cells.map(([r, c, s, col]) => note(r, c, s, col))), [], ''));
    const rowBoxes = sideH.map((v, i) => { const r = rows - 1 - i; if (!v) return null; return at(r, h[r].indexOf(v)); });
    steps.push(st('오른쪽 옆에서는 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 수를 찾아요.', `옆에서 보이는 높이 = 앞쪽부터 ${sideH.join(', ')}개`, clean(rowBoxes.map(b => b && oval(b, B))), [], ''));
    steps.push(st('빈 옆 모눈에 옆에서 본 모양을 그려요.', `옆에서 본 모양 = 왼쪽부터 ${sideH.join(', ')}칸 높이`, sideOps, [], ''));
    return { given: ['위에서 본 모양과 앞에서 본 모양', '옆에서 본 모양을 그릴 빈 모눈'], ask: '오른쪽 옆에서 본 모양', steps, answerStep: { ops: sideOps, hl: [] }, answerInPrompt: true, boardAnswer: '옆에서 본 모양을 빈 모눈에 직접 그리기' };
  };
  ORIG['6-2s-u3-practice-2-original'] = sideBoard('p2', '10개로 만든 모양', '1칸·3칸·2칸', [[0, 2, 1], [3, 2, 1], [0, 0, 1]], 3, [
    ['앞에서 본 높이가 1인 셋째 세로줄은 세 칸 모두 1개씩이에요.', '셋째 줄 = 1+1+1 = 3개', [[0, 2, 1], [1, 2, 1], [2, 2, 1]]],
    ['첫째 세로줄은 한 칸이고 높이가 3이에요.', '첫째 줄 = 3개', [[1, 0, 3, R]]],
    ['남은 쌓기나무는 둘째 세로줄 두 칸에 놓이고, 높이가 2이므로 2개씩이에요.', '둘째 줄 = 10−3−3 = 4개 = 2+2', [[0, 1, 2, G], [1, 1, 2, G]]]
  ]);
  ORIG['6-2s-u3-practice-4-original'] = sideBoard('p4', '위, 앞에서 본 모양을 그려 놓은', '1칸·2칸·3칸', [[3, 1, 0], [0, 1, 2], [0, 1, 0]], 3, [
    ['앞에서 본 높이가 1인 둘째 세로줄은 세 칸 모두 1개씩이에요.', '둘째 줄 = 1+1+1 = 3개', [[0, 1, 1], [1, 1, 1], [2, 1, 1]]],
    ['첫째 줄 한 칸은 높이 3, 셋째 줄 한 칸은 높이 2예요.', '첫째 줄 = 3개 · 셋째 줄 = 2개', [[0, 0, 3, R], [1, 2, 2, R]]]
  ]);
  ORIG['6-2s-u3-t3'] = sideBoard('e1-ex2', '쌓기나무 11개로 쌓은 모양', '1칸·3칸·3칸·0칸', [[0, 0, 0, 0], [0, 1, 3, 2], [0, 1, 3, 0], [0, 1, 0, 0]], 4, [
    ['앞에서 본 높이가 1인 첫째 세로줄은 세 칸 모두 1개씩이에요.', '첫째 줄 = 1×3 = 3개', [[1, 1, 1], [2, 1, 1], [3, 1, 1]]],
    ['셋째 세로줄은 한 칸이고 높이가 2예요.', '셋째 줄 = 2개', [[1, 3, 2, R]]],
    ['남은 쌓기나무는 둘째 세로줄 두 칸에 놓여요. 높이가 3이므로 3개씩이에요.', '둘째 줄 = 11−3−2 = 6개 = 3+3', [[1, 2, 3, G], [2, 2, 3, G]]]
  ]);
  ORIG['6-2s-u3-practice-6-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p6'), top = svg && gridCells(svg, 'top');
    if (!svg || top?.length !== 3 || !hasText(prompt, '앞에서 본 모양이 될 수 있는 그림') || compact(question?.answer) !== '19가지') return null;
    const cap = (s, col) => top.map(c => hand(c.box.cx, c.box.cy + 5, s, col, 12));
    return {
      given: ['위에서 본 모양: 가로 한 줄 3칸', '옆에서 본 모양: 높이 3칸'],
      ask: '앞에서 본 모양이 될 수 있는 그림의 수',
      steps: [
        st('앞에서 본 모양은 세로줄이 3개이고, 줄마다 높이는 1, 2, 3 중 하나예요.', '줄마다 높이 3가지 = 3×3×3 = 27가지', cap('1~3', B), [], ''),
        st('옆에서 본 높이가 3이므로 높이 3인 줄이 적어도 하나는 있어야 해요. 높이 3이 하나도 없는 경우를 세요.', '높이 3이 없는 경우 = 2×2×2 = 8가지', cap('1~2', R), [], ''),
        st('전체에서 될 수 없는 경우를 빼요.', '앞에서 본 모양 = 27−8 = 19가지', [], ['몇 가지인가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 가지인가'] }
    };
  };
  ORIG['6-2s-u3-practice-44-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p44'), iso = isoOf(svg, 'p44');
    if (!iso || !hasText(prompt, '바닥에 있는', '두 면에 색이 칠해진') || compact(question?.answer) !== '2개') return null;
    const hs = [5, 4, 3, 2, 1];
    const mark = (pred, s, col) => hs.flatMap((hh, c) => Array.from({ length: hh }, (_, z) => pred(c, z, hh) ? (() => { const [x, y] = iso.v(c + .5, 0, z + .5); return hand(x, y + 5, s, col, 13); })() : null)).filter(Boolean);
    const three = (c, z) => c === 0 && z <= 3, two = (c, z, hh) => c >= 1 && z < hh - 1;
    const tops = hs.map((hh, c) => { const [x, y] = iso.top(0, c, hh); return hand(x, y + 4, hh, B, 12); });
    return {
      given: ['5, 4, 3, 2, 1개로 한 줄 계단 모양', '바닥에 닿은 면은 칠하지 않음'],
      ask: '세 면과 두 면이 색칠된 쌓기나무 수의 차',
      steps: [
        st('줄마다 쌓기나무가 몇 개인지 세요. 앞·뒤 면은 모든 쌓기나무가 칠해져요.', '줄별 쌓기나무 = 5, 4, 3, 2, 1개', tops, [], ''),
        st('첫째 줄에서 맨 위를 뺀 4개는 왼쪽 옆면이 더해져서 세 면이 칠해져요.', '세 면 칠한 것 = 첫째 줄 아래 4개 = 4개', mark(three, 3, R), [], ''),
        st('둘째·셋째·넷째 줄에서 맨 위를 뺀 쌓기나무는 앞·뒤 면만 칠해져요.', '두 면 칠한 것 = 3+2+1 = 6개', mark(two, 2, G), [], ''),
        st('두 면과 세 면이 칠해진 쌓기나무 수의 차를 구해요.', '차 = 6−4 = 2개', [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인가'] }
    };
  };
  ORIG['6-2s-u3-practice-40-original'] = ({ question, prompt }) => {
    if (!hasText(prompt, '한 모서리가 12cm인 정육면체', '가로로 2cm') || compact(question?.answer) !== '20개') return null;
    return {
      given: ['한 모서리 12cm인 정육면체의 겉면을 색칠', '가로 2cm · 세로 3cm · 높이 4cm씩 자름'],
      ask: '색칠되지 않은 것과 한 면만 색칠된 것의 개수의 차',
      steps: [
        st('각 방향으로 몇 개씩 잘리는지 구해요.', '가로 12÷2 = 6개 · 세로 12÷3 = 4개 · 높이 12÷4 = 3개', [], [], ''),
        st('어느 면도 색칠되지 않은 것은 겉에 닿지 않는 안쪽 부분이에요.', '색칠 안 된 것 = (6−2)×(4−2)×(3−2) = 8개', [], [], ''),
        st('한 면만 색칠된 것은 각 면의 가장자리를 뺀 안쪽 칸이에요.', '한 면만 칠한 것 = 4×2+8×2+2×2 = 28개', [], [], ''),
        st('두 개수의 차를 구해요.', '차 = 28−8 = 20개', [], ['차를 구하여라'], '')
      ],
      answerStep: { ops: [], hl: ['차를 구하여라'] }
    };
  };
  ORIG['6-2s-u3-practice-40-original'].textOnly = true;

  /* ---------- 4차(그림 다시 판독): 확인학습 30·39·41·53·54 ---------- */
  const stairH = n => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => Math.max(0, n - r - c)));
  const stairPaint = (h, bottom) => {
    const R2 = h.length, C2 = h[0].length, at = (r, c) => (r >= 0 && r < R2 && c >= 0 && c < C2 ? h[r][c] : 0), out = [];
    for (let r = 0; r < R2; r += 1) for (let c = 0; c < C2; c += 1) for (let z = 1; z <= h[r][c]; z += 1) {
      let n = (z === h[r][c] ? 1 : 0) + (bottom && z === 1 ? 1 : 0);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (at(r + dr, c + dc) < z) n += 1; });
      out.push({ r, c, z, n });
    }
    return out;
  };
  // 계단 그림의 줄(위에서 k번째 줄 = r+c = k-1) 왼쪽에 칸 수를 쓴다.
  const rowCounts = (iso, n, col, size = 13) => Array.from({ length: n }, (_, k) => {
    const [x, y] = iso.top(k, 0, n - k);
    return hand(x - 50, y + 6, k + 1, col, 16);
  });
  ORIG['6-2s-u3-practice-53-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p53'), iso = isoOf(svg, 'p53');
    if (!iso || !hasText(prompt, '5층까지', '한 면도 파란색') || compact(question?.answer) !== '14개') return null;
    const side = [1, 2, 3].map(k => { const [x, y] = iso.v((3 + k) / 2 + .1, 1.5, 3 - k + .5); return hand(x + 12, y + 6, `${k}×${k}`, B, 12); });
    return {
      given: ['판 위에 1×1, 2×2, 3×3, … 모양으로 가운데를 맞추어 5층까지 쌓음', '판에 닿는 부분을 뺀 모든 겉면에 페인트를 칠함'],
      ask: '한 면도 칠해지지 않은 쌓기나무의 수',
      steps: [
        st('위층부터 한 변의 쌓기나무 수가 1개씩 늘어나요. 그림에 한 층씩 써 봐요.', '층별 크기 = 1×1, 2×2, 3×3, 4×4, 5×5', side, [], ''),
        st('가장자리 쌓기나무는 옆면이 드러나 칠해져요. 안쪽 쌓기나무만 한 면도 안 칠해져요.', '안 칠해진 것 = 각 층의 안쪽 (한 변−2)×(한 변−2)', [], [], ''),
        st('1층과 2층에는 안쪽 쌓기나무가 없어요. 3층부터 구해요.', '1·2층 안쪽 = 0개 · 3층 안쪽 = 1×1 = 1개', [], [], ''),
        st('4층과 5층의 안쪽도 구해요.', '4층 안쪽 = 2×2 = 4개 · 5층 안쪽 = 3×3 = 9개', [], [], ''),
        st('층별 개수를 더해요.', '한 면도 안 칠해진 것 = 1+4+9 = 14개', [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인가'] }
    };
  };
  ORIG['6-2s-u3-practice-54-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p54'), iso = isoOf(svg, 'p54');
    if (!iso || !hasText(prompt, '10층까지', '3mL') || compact(question?.answer) !== '0.825L') return null;
    return {
      given: ['쌓기나무를 위에서부터 1, 3, 6, 10, …개씩 10층까지 쌓음', '한 면을 칠하는 데 3mL · 바닥에 닿은 면은 칠하지 않음'],
      ask: '필요한 페인트의 양(L)',
      steps: [
        st('위에서 내려다본 칸을 줄마다 세어요. 그림의 한 줄마다 1칸씩 늘어요.', '위에서 보이는 칸 = 1+2+3+…+10 = 55칸', rowCounts(iso, 4, B), [], ''),
        st('비스듬한 계단 겉면은 위·앞·옆 세 방향의 면이 모두 55개씩이에요.', '계단 겉면 = 55×3 = 165개', [], [], ''),
        st('뒤쪽의 세로 벽 두 개에도 55개씩 있어요.', '뒤쪽 벽 = 55×2 = 110개', [], [], ''),
        st('칠하는 면의 수를 더해요.', '칠하는 면 = 165+110 = 275개', [], [], ''),
        st('한 면에 3mL가 들어요.', '페인트 = 275×3 = 825mL', [], [], ''),
        st('1L는 1000mL예요.', '825mL = 0.825L', [], ['몇 L 필요한가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 L 필요한가'] }
    };
  };
  ORIG['6-2s-u3-practice-41-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p41'), iso = isoOf(svg, 'p41');
    if (!iso || !hasText(prompt, '56개의 쌓기나무', '3개의 면') || compact(question?.answer) !== '7개') return null;
    const h = stairH(6), list = stairPaint(h, true), three = list.filter(x => x.n === 3 && x.z === h[x.r][x.c]);
    const marks = three.map(x => { const [px, py] = iso.top(x.r, x.c, x.z); return hand(px, py + 5, 3, R, 12); });
    if (list.length !== 56 || list.filter(x => x.n === 3).length !== 7 || three.length !== 6) return null;
    return {
      given: ['쌓기나무 56개를 위에서부터 1, 3, 6, 10, 15, 21개로 6층 계단 모양으로 쌓음', '바닥면을 포함한 모든 겉면에 페인트를 칠함'],
      ask: '3개의 면에 페인트가 칠해진 쌓기나무의 수',
      steps: [
        st('계단 겉면의 쌓기나무는 위·앞·옆 세 면이 칠해져요. 뒤쪽 벽이나 바닥에 닿은 것은 면이 더 칠해져요.', '벽·바닥에 닿은 쌓기나무 = 4면 이상', [], [], ''),
        st('뒤쪽 벽에도 바닥에도 닿지 않은 계단 겉면 쌓기나무에 3을 써요.', '계단 겉면 안쪽 = 3면 칠해진 것 6개', marks, [], ''),
        st('맨 아래 뒤쪽 모서리의 쌓기나무는 바닥 면과 뒤쪽 벽 두 면이 칠해져요.', '맨 아래 뒤쪽 모서리 = 3면 칠해진 것 1개', [], [], ''),
        st('두 경우를 더해요.', '3면 칠해진 것 = 6+1 = 7개', [], ['모두 몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['모두 몇 개인가'] }
    };
  };
  ORIG['6-2s-u3-practice-30-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p30'), iso = isoOf(svg, 'p30');
    if (!iso || !hasText(prompt, '8층까지', '어느 방향에서도') || compact(question?.answer) !== '84개') return null;
    return {
      given: ['쌓기나무를 위에서부터 1, 3, 6, 10, …개씩 8층까지 쌓음', '위·앞·옆 세 방향에서 보이지 않는 쌓기나무'],
      ask: '어느 방향에서도 보이지 않는 쌓기나무의 수',
      steps: [
        st('층마다 쌓기나무의 수를 구해 모두 더해요.', '전체 쌓기나무 = 1+3+6+10+15+21+28+36 = 120개', [], [], ''),
        st('위에서 보이는 것은 줄마다 맨 위 쌓기나무예요. 줄마다 한 칸씩 늘어요.', '위에서 보이는 것 = 1+2+3+…+8 = 36개', rowCounts(iso, 4, B), [], ''),
        st('앞에서 보이는 것과 옆에서 보이는 것도 이 비스듬한 계단 겉면의 쌓기나무예요.', '앞·옆에서 보이는 것 = 위에서 보이는 36개와 같음', [], [], ''),
        st('전체에서 보이는 것을 빼요.', '보이지 않는 것 = 120−36 = 84개', [], ['몇 개인지 구해'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인지 구해'] }
    };
  };
  ORIG['6-2s-u3-practice-39-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p39'), cube = gridCubeOf(svg, 'g39');
    if (!cube || cube.a !== 5 || cube.b !== 5 || cube.c !== 5 || !hasText(prompt, '2개의 면에') || compact(question?.answer) !== '36개') return null;
    const { a, b, c } = cube;
    const e1 = [[[1, 0, c], [a - 1, 0, c]], [[1, 0, 0], [a - 1, 0, 0]], [[1, b, c], [a - 1, b, c]]].map(([p, q]) => seg(cube, p, q, R));
    const e2 = [[[0, 0, 1], [0, 0, c - 1]], [[a, 0, 1], [a, 0, c - 1]], [[a, b, 1], [a, b, c - 1]]].map(([p, q]) => seg(cube, p, q, B));
    const e3 = [[[0, 1, c], [0, b - 1, c]], [[a, 1, c], [a, b - 1, c]], [[a, 1, 0], [a, b - 1, 0]]].map(([p, q]) => seg(cube, p, q, G));
    const edge = [seg(cube, [0, 0, c], [a, 0, c], R, 4.5), faceLabel(cube, [a / 2, 0, c + .45], '5개', R, 14)];
    return {
      given: ['한 모서리에 쌓기나무 5개인 정육면체', '모든 겉면을 칠한 뒤 떼어 놓음'],
      ask: '2개의 면에 페인트가 칠해진 쌓기나무의 수',
      steps: [
        st('한 모서리에 쌓기나무가 몇 개인지 세요.', '한 모서리 = 5개', edge, [], ''),
        st('두 면이 칠해진 것은 모서리에서 양 끝 꼭짓점의 쌓기나무를 뺀 가운데 것이에요.', '한 모서리의 가운데 = 5−2 = 3개', [...e1, ...e2, ...e3], [], ''),
        st('정육면체의 모서리는 12개예요.', '두 면 칠해진 것 = 3×12 = 36개', [], ['모두 몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['모두 몇 개인가'] }
    };
  };
})(window);
