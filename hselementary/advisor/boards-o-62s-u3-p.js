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
  /* ---------- 2026-12-15 6차: 사용자가 원본을 직접 보고 정한 읽기·수치로 여는 문항(13~52번 중 17문항) ---------- */
  const fcells = (svg, name) => gridCells(svg, name).filter(cell => svg.querySelector(`rect[data-g="${name}"][data-r="${cell.r}"][data-c="${cell.c}"][data-f]`));
  const gridCols = (svg, name, n) => Array.from({ length: n }, (_, c) => fcells(svg, name).filter(cell => cell.c === c).length);
  const topYOf = (svg, name) => Math.min(...fcells(svg, name).map(cell => cell.box.y));
  const heightsAbove = (svg, name, vals, col, size = 15) => vals.map((v, c) => {
    const cell = fcells(svg, name).find(x => x.c === c);
    return cell && v ? hand(cell.box.cx, topYOf(svg, name) - 6, v, col, size) : null;
  }).filter(Boolean);
  const put = (svg, name, r, c, s, col = R, size = 15, dx = 0, dy = 6) => { const b = cellBox(svg, name, r, c); return b ? hand(b.cx + dx, b.cy + dy, s, col, size) : null; };
  const ovalAt = (svg, name, r, c, col = G) => { const b = cellBox(svg, name, r, c); return b ? oval(b, col) : null; };
  const topHeights = (svg, name, rows, cols) => {
    const h = Array.from({ length: rows }, () => Array(cols).fill(0));
    fcells(svg, name).forEach(cell => { h[cell.r][cell.c] = cell.v == null ? 1 : cell.v; });
    return h;
  };
  const sumText = list => `${list.join('+')} = ${list.reduce((a, b) => a + b, 0)}`;

  // 13번
  ORIG['6-2s-u3-practice-13-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p13');
    if (!svg || !hasText(prompt, '쌓는 방법은 모두') || compact(question?.answer) !== '2가지') return null;
    const front = gridCols(svg, 'front', 3), side = gridCols(svg, 'side', 3);
    if (fcells(svg, 'top').length !== 6 || front.join() !== '2,1,3' || side.join() !== '3,2,1') return null;
    const mk = (r, c, s) => put(svg, 'top', r, c, s, R, 17);
    return {
      given: ['위에서 본 모양(6칸)', '앞에서 본 높이 2, 1, 3개', '옆에서 본 높이 앞쪽 줄부터 3, 2, 1개'],
      ask: '쌓기나무를 쌓는 방법의 수',
      steps: [
        st('앞에서 본 높이는 세로줄마다 가장 높은 칸의 수예요.', '앞에서 본 높이 = 왼쪽부터 2, 1, 3개', heightsAbove(svg, 'front', front, G, 16), [], ''),
        st('옆에서 본 높이는 가로줄마다 가장 높은 칸의 수예요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', '옆에서 본 높이 = 앞쪽 줄부터 3, 2, 1개', heightsAbove(svg, 'side', side, B, 16), [], ''),
        st('오른쪽 세로줄은 한 칸뿐이라 앞에서 본 높이가 그 칸의 수예요. 가운데 세로줄은 높이가 1이라 세 칸 모두 1개씩이에요.', '오른쪽 세로줄 칸 = 3개 · 가운데 세로줄 세 칸 = 1개씩', clean([mk(2, 2, 3), mk(0, 1, 1), mk(1, 1, 1), mk(2, 1, 1)]), [], ''),
        st('가운뎃줄은 옆에서 본 높이가 2예요. 가운데 세로줄 칸이 1이라 왼쪽 칸이 2개예요.', '가운뎃줄 왼쪽 칸 = 옆에서 본 높이 = 2개', clean([mk(1, 0, 2)]), [], ''),
        st('맨 앞줄 왼쪽 칸은 1개여도 2개여도 앞과 옆에서 본 모양이 같아요.', '앞줄 왼쪽 칸 = 1개 또는 2개 → 2가지', clean([ovalAt(svg, 'top', 2, 0, G)]), ['몇 가지'], '')
      ],
      answerStep: { ops: [], hl: ['몇 가지'] }
    };
  };

  // 17번
  ORIG['6-2s-u3-practice-17-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p17');
    if (!svg || !hasText(prompt, '서로 같은 것의 기호') || compact(question?.answer) !== compact('㉯')) return null;
    const info = ['a', 'b', 'c'].map(k => { const h = topHeights(svg, `t${k}`, 3, 3); return { k, h, front: frontView(h), side: sideView(h) }; });
    if (info.some(s => !s.h.flat().some(Boolean))) return null;
    const same = info.map(s => s.front.join() === s.side.join());
    if (same.join() !== 'false,true,false') return null;
    const cols = [B, G, R], marks = ['㉮', '㉯', '㉰'];
    const noteOf = (s, i) => { const b = cellBox(svg, `t${s.k}`, 1, 1); return [hand(b.cx, 262, `앞 ${s.front.filter(Boolean).join(' ')}`, cols[i], 13), hand(b.cx, 281, `옆 ${s.side.filter(Boolean).join(' ')}`, cols[i], 13)]; };
    const lab = svg.querySelector('circle[data-lab="p17-b"]');
    const ringLab = lab ? path(`M${num(lab, 'cx') - 17} ${num(lab, 'cy')}a17 17 0 1 0 34 0a17 17 0 1 0 -34 0`, G, 2.6) : null;
    const steps = info.map((s, i) => st(`${marks[i]}의 앞에서 본 높이는 세로줄마다, 옆에서 본 높이는 가로줄마다 가장 높은 수예요. 오른쪽 옆에서는 앞쪽 줄부터 읽어요.`, `${marks[i]} 앞 = 왼쪽부터 ${s.front.filter(Boolean).join(', ')}개 · ${marks[i]} 옆 = 앞쪽 줄부터 ${s.side.filter(Boolean).join(', ')}개 → ${same[i] ? '같다' : '다르다'}`, noteOf(s, i), [], ''));
    steps.push(st('앞에서 본 모양과 옆에서 본 모양이 같은 것을 찾아요.', '모양이 서로 같은 것 = ㉯', clean([ringLab]), ['서로 같은 것의 기호'], ''));
    return { given: ['위에서 본 모양에 쌓기나무의 수를 쓴 ㉮, ㉯, ㉰'], ask: '앞과 옆에서 본 모양이 서로 같은 것', steps, answerStep: { ops: clean([ringLab]), hl: ['서로 같은 것의 기호'] } };
  };

  // 19번
  ORIG['6-2s-u3-practice-19-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p19'), iso = isoOf(svg, 'p19');
    if (!iso || !hasText(prompt, '쌓기나무 60개로') || compact(question?.answer) !== '5개') return null;
    const h = [[0, 3, 2], [2, 2, 1], [0, 2, 0]];
    if (Number(svg.querySelector('g[data-iso="p19"]').getAttribute('data-cube-count')) !== 12) return null;
    const polys = [...svg.querySelectorAll('polygon[data-g="dia"][data-f]')];
    if (polys.length !== 6) return null;
    const center = poly => { const pts = poly.getAttribute('points').trim().split(/\s+/).map(p => p.split(',').map(Number)); return [pts.reduce((a, p) => a + p[0], 0) / 4, pts.reduce((a, p) => a + p[1], 0) / 4]; };
    const diaNums = polys.map(poly => { const [x, y] = center(poly); return hand(x, y + 6, h[num(poly, 'data-j')][num(poly, 'data-i')], R, 15); });
    const list = h.flat().filter(Boolean);
    return {
      given: ['쌓기나무로 쌓은 모양과 위에서 본 모양(6칸)', '쌓기나무 60개'],
      ask: '같은 모양을 만들 수 있는 개수',
      steps: [
        st('그림을 보고 자리마다 쌓기나무가 몇 개 쌓였는지 맨 위 면에 써요.', `칸별 쌓기나무 = ${list.join(', ')}개`, numAt(iso, h, (r, c, k) => k, B, 14), [], ''),
        st('위에서 본 모양의 6칸에도 같은 수를 써서 모두 더해요.', `한 모양의 쌓기나무 = ${sumText(list)}개`, diaNums, [], ''),
        st('60개를 한 모양에 필요한 수로 나눠요.', '만들 수 있는 모양 = 60÷12 = 5개', [], ['몇 개 만들 수 있는지'], '')
      ],
      answerStep: { ops: diaNums, hl: ['몇 개 만들 수 있는지'] }
    };
  };

  // 23번
  ORIG['6-2s-u3-practice-23-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p23');
    if (!svg || !hasText(prompt, '어느 방향에서도 보이지 않는') || compact(question?.answer) !== '9개') return null;
    const lay = n => { const t = svg.querySelector(`text[data-lay="${n}"]`); return t ? [num(t, 'x'), num(t, 'y')] : null; };
    const L = [10, 9, 8].map(lay);
    if (L.some(x => !x)) return null;
    const cnt = [1, 5, 9].map((v, i) => hand(L[i][0] + 54, L[i][1] + 4, `${v}개`, B, 14));
    const mid = [hand(L[1][0] + 54, L[1][1] + 24, '가운데 1개', R, 12), hand(L[2][0] + 54, L[2][1] + 24, '가운데 1개', R, 12)];
    const top = hand(L[0][0] + 54, L[0][1] + 24, '위에서 보임', G, 12);
    return {
      given: ['십자(+) 모양으로 한 층 올라갈 때마다 팔이 한 칸씩 짧아지게 10층까지 쌓음', '바닥에 닿는 면은 보이지 않는 면'],
      ask: '어느 방향에서도 보이지 않는 쌓기나무의 수',
      steps: [
        st('층마다 쌓기나무가 몇 개인지 세요. 위층일수록 팔이 한 칸씩 짧아져요.', '층별 쌓기나무 = 10층 1개 · 9층 5개 · 8층 9개', cnt, [], ''),
        st('팔에 있는 쌓기나무는 옆이 비어 있어 보여요. 가운데 쌓기나무는 위에 다른 쌓기나무가 있으면 사방이 막혀 보이지 않아요.', '9층·8층 보이지 않는 것 = 가운데 1개씩', [...cnt, ...mid, top], [], ''),
        st('10층의 가운데는 맨 위라 위에서 보여요. 1층부터 9층까지 층마다 가운데 1개씩이에요.', '보이지 않는 쌓기나무 = 1층~9층 가운데 1개씩 = 9개', [], ['몇 개인지'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인지'] }
    };
  };

  // 24번
  ORIG['6-2s-u3-practice-24-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p24');
    if (!svg || !hasText(prompt, '2층 이상에 쌓인', '누가 몇 개 더') || !compact(question?.answer).includes('3개')) return null;
    const jun = topHeights(svg, 'top', 3, 3), l = [1, 2, 3].map(k => fcells(svg, `l${k}`).length);
    if (total(jun) !== 10 || fcells(svg, 'top').length !== 6 || l.join() !== '6,5,2') return null;
    function total(h) { return h.flat().reduce((a, b) => a + b, 0); }
    const junNote = (s, col, k) => hand(112, 252 + 20 * k, s, col, 14);
    const lx = k => cellBox(svg, `l${k}`, 0, 0).x;
    const ones = fcells(svg, 'top').map(cell => ovalAt(svg, 'top', cell.r, cell.c, G));
    return {
      given: ['준서: 위에서 본 모양에 쌓기나무의 수', '민아: 쌓은 모양을 1층, 2층, 3층으로 나타냄'],
      ask: '2층 이상에 쌓인 쌓기나무가 누가 몇 개 더 많은지',
      steps: [
        st('준서의 위에서 본 모양의 수를 모두 더해요.', `준서의 쌓기나무 = ${sumText(fcells(svg, 'top').map(c => c.v))}개`, [junNote('합 10개', B, 1)], [], ''),
        st('1층에는 쌓기나무가 놓인 칸마다 1개씩이에요. 놓인 칸을 세요.', '준서의 1층 = 놓인 칸 6개', [junNote('합 10개', B, 1), junNote('1층 6개', B, 2), ...clean(ones)], [], ''),
        st('전체에서 1층의 수를 빼요.', '준서의 2층 이상 = 10−6 = 4개', [junNote('합 10개', B, 1), junNote('1층 6개', B, 2), junNote('2층 이상 4개', R, 3)], [], ''),
        st('민아의 2층과 3층에서 색칠된 칸을 세요.', '민아의 2층 이상 = 5+2 = 7개', [hand(lx(2) + 92, 40, '5개', G, 14), hand(lx(3) + 92, 40, '2개', G, 14)], [], ''),
        st('두 수의 차를 구해요.', '더 많은 사람 = 민아 · 차 = 7−4 = 3개', [], ['몇 개 더 많은지'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개 더 많은지'] }
    };
  };

  // 25번
  ORIG['6-2s-u3-practice-25-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p25');
    if (!svg || !hasText(prompt, '적어도 몇 개 필요') || compact(question?.answer) !== '14개') return null;
    const front = gridCols(svg, 'front', 3), side = gridCols(svg, 'side', 3);
    if (fcells(svg, 'top').length !== 6 || front.join() !== '4,2,3' || side.join() !== '4,3,1') return null;
    const mk = (r, c, s, col = R) => put(svg, 'top', r, c, s, col, 17);
    return {
      given: ['위에서 본 모양(6칸)', '앞에서 본 높이 4, 2, 3개', '옆에서 본 높이 앞쪽 줄부터 4, 3, 1개'],
      ask: '필요한 쌓기나무의 적어도 몇 개',
      steps: [
        st('앞에서 본 높이는 세로줄마다 가장 높은 칸의 수예요.', '앞에서 본 높이 = 왼쪽부터 4, 2, 3개', heightsAbove(svg, 'front', front, G, 16), [], ''),
        st('옆에서 본 높이는 가로줄마다 가장 높은 칸의 수예요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', '옆에서 본 높이 = 앞쪽 줄부터 4, 3, 1개', heightsAbove(svg, 'side', side, B, 16), [], ''),
        st('줄에 한 칸뿐인 곳은 그 높이가 그 칸의 수예요.', '오른쪽 세로줄 칸 = 3개 · 뒤쪽 줄 칸 = 1개', clean([mk(2, 2, 3), mk(0, 1, 1)]), [], ''),
        st('왼쪽 세로줄에 4가 있어야 하고, 앞줄에서 4가 보이려면 앞줄 왼쪽 칸이 4예요. 가운뎃줄에서 3이 보이려면 가운뎃줄 왼쪽 칸이 3이에요.', '앞줄 왼쪽 칸 = 4개 · 가운뎃줄 왼쪽 칸 = 3개', clean([mk(2, 0, 4), mk(1, 0, 3)]), [], ''),
        st('가운데 세로줄에는 높이 2가 한 번 보이면 돼요. 나머지 칸은 가장 적게 1개만 쌓아요.', '가운데 세로줄 두 칸 = 2개 + 가장 적게 1개', clean([mk(1, 1, 2), mk(2, 1, 1)]), [], ''),
        st('칸마다 쌓은 수를 모두 더해요.', `적어도 필요한 쌓기나무 = ${sumText([3, 1, 4, 3, 2, 1])}개`, [], ['적어도 몇 개'], '')
      ],
      answerStep: { ops: [], hl: ['적어도 몇 개'] }
    };
  };

  // 26번
  ORIG['6-2s-u3-practice-26-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p26'), cube = gridCubeOf(svg, 'g26'), iso = isoOf(svg, 'p26');
    if (!cube || !iso || !hasText(prompt, '빼낸 쌓기나무는 몇 개') || compact(question?.answer) !== '12개') return null;
    const h = [[4, 2, 3], [2, 1, 0]];
    if (cube.a !== 3 || cube.b !== 2 || cube.c !== 4) return null;
    const edge = [faceLabel(cube, [1.5, 0, -0.55], '3개', B, 15), faceLabel(cube, [3.45, 1, 0], '2개', G, 15), faceLabel(cube, [0.5, 0, 2], '4개', R, 15)];
    const list = h.flat().filter(Boolean);
    return {
      given: ['가로 3개 · 세로 2개 · 높이 4개인 직육면체', '쌓기나무를 빼낸 오른쪽 모양'],
      ask: '빼낸 쌓기나무의 수',
      steps: [
        st('처음 직육면체의 가로, 세로, 높이에 쌓기나무가 몇 개씩인지 세요.', '처음 쌓기나무 = 3×2×4 = 24개', edge, [], ''),
        st('남은 모양에서 칸마다 쌓인 쌓기나무의 수를 맨 위 면에 써서 더해요.', `남은 쌓기나무 = ${sumText(list)}개`, numAt(iso, h, (r, c, k) => k, R, 14), [], ''),
        st('처음 개수에서 남은 개수를 빼요.', '빼낸 쌓기나무 = 24−12 = 12개', [], ['몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개인가'] }
    };
  };

  // 27번
  ORIG['6-2s-u3-practice-27-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p27');
    if (!svg || !hasText(prompt, '필요한 쌓기나무의 수') || compact(question?.answer) !== '9개') return null;
    const front = gridCols(svg, 'front', 5), side = gridCols(svg, 'side', 5);
    if (fcells(svg, 'top').length !== 7 || front.join() !== '2,1,1,2,0' || side.join() !== '1,2,1,2,0') return null;
    const under = (name, vals, col) => vals.map((v, c) => { const b = cellBox(svg, name, 4, c); return b && v ? hand(b.cx, b.y + b.h + 17, v, col, 15) : null; }).filter(Boolean);
    const mk = (r, c, s) => put(svg, 'top', r, c, s, R, 17);
    return {
      given: ['위에서 본 모양(7칸)', '앞에서 본 높이 2, 1, 1, 2개', '옆에서 본 높이 앞쪽 줄부터 1, 2, 1, 2개'],
      ask: '필요한 쌓기나무의 수',
      steps: [
        st('앞에서 본 높이는 세로줄마다 가장 높은 칸의 수예요.', '앞에서 본 높이 = 왼쪽부터 2, 1, 1, 2개', clean(under('front', front, G)), [], ''),
        st('옆에서 본 높이는 가로줄마다 가장 높은 칸의 수예요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', '옆에서 본 높이 = 앞쪽 줄부터 1, 2, 1, 2개', clean(under('side', side, B)), [], ''),
        st('줄에 한 칸뿐인 곳은 높이가 그 칸의 수예요.', '맨 앞 칸 = 1개 · 둘째 줄 칸 = 2개 · 맨 뒷줄 오른쪽 칸 = 2개 · 가운데 세로줄 맨 뒤 칸 = 1개', clean([mk(4, 0, 1), mk(3, 0, 2), mk(1, 3, 2), mk(1, 2, 1)]), [], ''),
        st('남은 세 칸은 세로줄 높이가 1이거나 가로줄 높이가 1이라 1개씩이에요.', '남은 세 칸 = 1개씩', clean([mk(2, 0, 1), mk(2, 1, 1), mk(1, 1, 1)]), [], ''),
        st('칸마다 쌓은 수를 모두 더해요.', `필요한 쌓기나무 = ${sumText([1, 2, 1, 1, 1, 1, 2])}개`, [], ['쌓기나무의 수'], '')
      ],
      answerStep: { ops: [], hl: ['쌓기나무의 수'] }
    };
  };

  // 28번, 35번: 가장 많을 때와 가장 적을 때
  const maxMinBoard = (id, needle, cells, front, side, maxAt, minAt, sumsWant, ans, askHl) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id);
    if (!svg || !hasText(prompt, needle) || !compact(question?.answer).includes(ans)) return null;
    if (fcells(svg, 'top').length !== cells || gridCols(svg, 'front', 3).join() !== front.join() || gridCols(svg, 'side', 3).join() !== side.join()) return null;
    const small = (r, c, s, col, qx, qy) => { const b = cellBox(svg, 'top', r, c); return b ? hand(b.x + qx, b.y + qy, s, col, 13) : null; };
    const maxOps = maxAt.map(([r, c, v]) => small(r, c, v, R, 11, 17)), minOps = minAt.map(([r, c, v]) => small(r, c, v, B, 27, 33));
    const mx = maxAt.map(a => a[2]), mn = minAt.map(a => a[2]);
    return {
      given: ['위에서 본 모양', `앞에서 본 높이 ${front.join(', ')}개`, `옆에서 본 높이 앞쪽 줄부터 ${side.join(', ')}개`],
      ask: askHl.ask,
      steps: [
        st('앞에서 본 높이는 세로줄마다 가장 높은 칸의 수예요.', `앞에서 본 높이 = 왼쪽부터 ${front.join(', ')}개`, heightsAbove(svg, 'front', front, G, 16), [], ''),
        st('옆에서 본 높이는 가로줄마다 가장 높은 칸의 수예요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', `옆에서 본 높이 = 앞쪽 줄부터 ${side.join(', ')}개`, heightsAbove(svg, 'side', side, B, 16), [], ''),
        st('가장 많이 쌓으려면 칸마다 세로줄 높이와 가로줄 높이 중 작은 수만큼 쌓아요.', `가장 많을 때 = ${sumText(mx)}개`, clean(maxOps), [], ''),
        st('가장 적게 쌓으려면 높이가 보이는 칸만 그 높이로 쌓고 나머지는 1개씩 쌓아요.', `가장 적을 때 = ${sumText(mn)}개`, clean(minOps), [], ''),
        st(askHl.last, askHl.eq, [], [askHl.hl], '')
      ],
      answerStep: { ops: clean([...maxOps, ...minOps]), hl: [askHl.hl] }
    };
  };
  ORIG['6-2s-u3-practice-28-original'] = maxMinBoard('p28', '가장 많을 때와 가장 적을 때', 8, [3, 2, 3], [3, 3, 3],
    [[0, 0, 3], [0, 1, 2], [0, 2, 3], [1, 1, 2], [1, 2, 3], [2, 0, 3], [2, 1, 2], [2, 2, 3]],
    [[0, 0, 3], [0, 1, 1], [0, 2, 1], [1, 1, 2], [1, 2, 3], [2, 0, 1], [2, 1, 1], [2, 2, 3]], null, '21개', { ask: '가장 많을 때와 가장 적을 때의 쌓기나무의 수', last: '두 경우를 정리해요.', eq: '가장 많을 때 = 21개 · 가장 적을 때 = 15개', hl: '각각 구하여라' });
  ORIG['6-2s-u3-practice-35-original'] = maxMinBoard('p35', '가장 많이 사용할 때와 가장 적게', 6, [3, 2, 1], [2, 2, 3],
    [[0, 0, 3], [0, 1, 2], [1, 0, 2], [1, 1, 2], [1, 2, 1], [2, 0, 2]],
    [[0, 0, 3], [0, 1, 1], [1, 0, 1], [1, 1, 2], [1, 2, 1], [2, 0, 2]], null, '22개', { ask: '가장 많이 쓸 때와 가장 적게 쓸 때의 개수의 합', last: '두 수를 더해요.', eq: '개수의 합 = 12+10 = 22개', hl: '개수의 합' });

  // 32번
  ORIG['6-2s-u3-practice-32-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p32'), ia = isoOf(svg, 'p32-a'), ib = isoOf(svg, 'p32-b'), ic = isoOf(svg, 'p32-c');
    if (!ia || !ib || !ic || !hasText(prompt, '5번째 모양을 쌓는 데') || compact(question?.answer) !== '95개') return null;
    const bottom = ic.v(3, 0, 0)[1], d = ic.size / 2, hh = Math.sqrt(3) * ic.size / 2;
    const lab = (iso, n, s, col, y) => hand(iso.v(n / 2, n / 2, 0)[0], bottom + y, s, col, 15);
    // 넷째 모양: 한 모서리 4개 정육면체에서 앞쪽 모서리 쪽 계단을 뺀 모양(보이는 면만 그림)
    const n4 = 4, H = Array.from({ length: n4 }, (_, r) => Array.from({ length: n4 }, (_, c) => n4 - Math.min(c, r)));
    const ox4 = 440, base4 = ic.v(0, 0, 0)[1] - d;
    const V = (x, y, z) => [ox4 + (x + y) * hh, base4 + (x - y) * d - z * ic.size];
    const hAt = (x, y) => (x >= 0 && x < n4 && y >= 0 && y < n4 ? H[n4 - 1 - y][x] : 0);
    const ptsOf = list => `M${list.map(p => V(...p).map(n => n.toFixed(1)).join(' ')).join('L')}Z`;
    let tops = '', lefts = '', rights = '';
    for (let x = 0; x < n4; x += 1) for (let y = 0; y < n4; y += 1) for (let z = 0; z < hAt(x, y); z += 1) {
      if (z === hAt(x, y) - 1) tops += ptsOf([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]);
      if (hAt(x, y - 1) <= z) lefts += ptsOf([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]]);
      if (hAt(x + 1, y) <= z) rights += ptsOf([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]]);
    }
    const fourth = [path(tops, G, 1.8, '', .08), path(lefts, G, 1.8, '', .18), path(rights, G, 1.8)];
    const cx4 = V(n4 / 2, n4 / 2, 0)[0];
    const total3 = 27 - 5, total2 = 8 - 1, total4 = 64 - 14, total5 = 125 - 30;
    if (total3 !== 22 || total2 !== 7 || total4 !== 50 || total5 !== 95) return null;
    return {
      given: ['첫째~셋째 모양', '규칙: 정육면체에서 모서리 쪽 계단 모양을 뺌'],
      ask: '5번째 모양의 쌓기나무 수',
      steps: [
        st('첫째 모양은 쌓기나무 한 개예요.', '첫째 쌓기나무 = 1개', [lab(ia, 1, '1개', B, 48)], [], ''),
        st('둘째 모양은 한 모서리가 2개인 정육면체에서 모서리 쪽 1개를 뺀 모양이에요.', '둘째 쌓기나무 = 2×2×2−1 = 8−1 = 7개', [lab(ib, 2, '7개', B, 48)], [], ''),
        st('셋째 모양은 한 모서리가 3개인 정육면체에서 계단 모양 1+4 = 5개를 뺀 모양이에요.', '셋째 쌓기나무 = 3×3×3−(1+4) = 27−5 = 22개', [lab(ib, 2, '7개', B, 48), lab(ic, 3, '22개', B, 48)], [], ''),
        st('넷째 모양도 같은 방법으로 그려 봐요. 빼는 계단은 1+4+9 = 14개예요.', '넷째 쌓기나무 = 4×4×4−(1+4+9) = 64−14 = 50개', [lab(ib, 2, '7개', B, 48), lab(ic, 3, '22개', B, 48), ...fourth, hand(cx4, bottom + 26, '넷째', G, 15), hand(cx4, bottom + 48, '50개', G, 15)], [], ''),
        st('빼는 수가 1, 1+4, 1+4+9, …처럼 제곱수를 차례로 더한 수예요.', '빼는 수 규칙 = 1, 1+4, 1+4+9, 1+4+9+16 → 5번째에서 30개', [], [], ''),
        st('다섯째 모양은 한 모서리가 5개인 정육면체에서 30개를 빼요.', '다섯째 쌓기나무 = 5×5×5−30 = 125−30 = 95개', [], ['몇 개인가'], '')
      ],
      answerStep: { ops: fourth, hl: ['몇 개인가'] }
    };
  };

  // 33번
  ORIG['6-2s-u3-practice-33-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p33');
    if (!svg || !hasText(prompt, '사용된 쌓기나무의 개수') || compact(question?.answer) !== '15개') return null;
    const front = gridCols(svg, 'front', 4), side = gridCols(svg, 'side', 4);
    if (fcells(svg, 'top').length !== 8 || front.join() !== '1,2,4,2' || side.join() !== '1,4,3,1') return null;
    const mk = (r, c, s) => put(svg, 'top', r, c, s, R, 15);
    return {
      given: ['위에서 본 모양(8칸)', '앞에서 본 높이 1, 2, 4, 2개', '옆에서 본 높이 앞쪽 줄부터 1, 4, 3, 1개'],
      ask: '사용된 쌓기나무의 개수',
      steps: [
        st('앞에서 본 높이는 세로줄마다 가장 높은 칸의 수예요.', '앞에서 본 높이 = 왼쪽부터 1, 2, 4, 2개', heightsAbove(svg, 'front', front, G, 15), [], ''),
        st('옆에서 본 높이는 가로줄마다 가장 높은 칸의 수예요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', '옆에서 본 높이 = 앞쪽 줄부터 1, 4, 3, 1개', heightsAbove(svg, 'side', side, B, 15), [], ''),
        st('맨 앞줄은 한 칸이고 옆에서 1이에요.', '첫째 줄(맨 앞) = 1개', clean([mk(3, 1, 1)]), [], ''),
        st('둘째 줄은 네 칸이에요. 세로줄 높이를 따라 1, 2, 4, 2개이고 4가 옆에서 본 높이와 같아요.', '둘째 줄 = 1+2+4+2 = 9개', clean([mk(2, 0, 1), mk(2, 1, 2), mk(2, 2, 4), mk(2, 3, 2)]), [], ''),
        st('셋째 줄은 한 칸이고 옆에서 3이에요.', '셋째 줄 = 3개', clean([mk(1, 2, 3)]), [], ''),
        st('넷째 줄은 두 칸이고 옆에서 1이라 1개씩이에요.', '넷째 줄 = 1+1 = 2개', clean([mk(0, 2, 1), mk(0, 3, 1)]), [], ''),
        st('줄마다 센 수를 모두 더해요.', '쌓기나무 = 1+9+3+2 = 15개', [], ['쌓기나무의 개수'], '')
      ],
      answerStep: { ops: [], hl: ['쌓기나무의 개수'] }
    };
  };

  // 34번
  ORIG['6-2s-u3-practice-34-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p34'), iso = isoOf(svg, 'p34');
    if (!iso || !hasText(prompt, '가장 적은 경우와 가장 많은 경우') || !compact(question?.answer).includes('13개')) return null;
    const h = [[0, 3, 1], [0, 2, 0], [1, 2, 0]];
    if (Number(svg.querySelector('g[data-iso="p34"]').getAttribute('data-cube-count')) !== 9) return null;
    const floor = (x, y, s) => { const q = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(p => iso.v(p[0], p[1], 0).map(n => n.toFixed(1)).join(' ')); const [cx, cy] = iso.v(x + .5, y + .5, 0); return [path(`M${q.join('L')}Z`, R, 1.8, '4 3'), hand(cx, cy + 5, s, R, 14)]; };
    const hidden = [floor(0, 1, 1), floor(0, 2, 1), floor(0, 3, 2)].flat();
    return {
      given: ['쌓기나무로 쌓은 모양(보이는 쌓기나무 9개)'],
      ask: '필요한 쌓기나무가 가장 적은 경우와 가장 많은 경우',
      steps: [
        st('보이는 쌓기나무를 자리마다 세어 맨 위 면에 써요.', `보이는 쌓기나무 = ${sumText([3, 1, 2, 1, 2])}개`, numAt(iso, h, (r, c, k) => k, B, 14), [], ''),
        st('가장 적은 경우는 보이는 쌓기나무만 쓰는 경우예요.', '가장 적은 경우 = 보이는 것만 = 9개', numAt(iso, h, (r, c, k) => k, B, 14), [], ''),
        st('가려서 보이지 않는 곳에 더 놓을 수 있는 쌓기나무를 점선 칸에 써요.', '더 놓을 수 있는 쌓기나무 = 1+1+2 = 4개', [...numAt(iso, h, (r, c, k) => k, B, 14), ...hidden], [], ''),
        st('보이는 쌓기나무에 가려진 쌓기나무를 더해요.', '가장 많은 경우 = 9+4 = 13개', [], ['쌓기나무의 수'], '')
      ],
      answerStep: { ops: hidden, hl: ['쌓기나무의 수'] }
    };
  };

  // 38번
  ORIG['6-2s-u3-practice-38-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p38'), iso = isoOf(svg, 'p38');
    if (!iso || !hasText(prompt, '몇 개의 쌓기나무가 남는가') || compact(question?.answer) !== '10개') return null;
    const h = [[0, 1, 1, 2], [1, 2, 2, 4], [1, 2, 3, 3], [2, 4, 5, 4]];
    if (Number(svg.querySelector('g[data-iso="p38"]').getAttribute('data-cube-count')) !== 37) return null;
    const rows = h.slice().reverse().map(row => row.reduce((a, b) => a + b, 0));
    return {
      given: ['바닥이 4×4칸인 입체도형', '칸마다 쌓인 쌓기나무'],
      ask: '가장 큰 정육면체를 만들고 남는 쌓기나무의 수',
      steps: [
        st('자리마다 쌓기나무가 몇 개인지 맨 위 면에 써요.', '칸별 쌓기나무 = 앞쪽 줄부터 (2, 4, 5, 4) (1, 2, 3, 3) (1, 2, 2, 4) (0, 1, 1, 2)개', numAt(iso, h, (r, c, k) => k, B, 12), [], ''),
        st('줄마다 더한 수를 다시 모두 더해요.', `전체 쌓기나무 = ${rows.join('+')} = 37개`, numAt(iso, h, (r, c, k) => k, B, 12), [], ''),
        st('한 모서리가 3개인 정육면체는 27개, 4개인 정육면체는 64개가 필요해요. 37개로 만들 수 있는 가장 큰 정육면체를 찾아요.', '가장 큰 정육면체 = 3×3×3 = 27개', [], [], ''),
        st('전체에서 정육면체에 쓴 수를 빼요.', '남는 쌓기나무 = 37−27 = 10개', [], ['몇 개의 쌓기나무가 남는가'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개의 쌓기나무가 남는가'] }
    };
  };

  // 51번
  ORIG['6-2s-u3-practice-51-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p51'), iso = isoOf(svg, 'p51');
    if (!iso || !hasText(prompt, '페인트가 칠해져 있지 않은 면의 넓이') || compact(question?.answer) !== compact('12cm²')) return null;
    const h = [[0, 0, 2], [1, 1, 2], [3, 2, 0], [3, 2, 0]], gap = 1.7;
    if (svg.querySelectorAll('polygon[data-fl]').length !== 8) return null;
    const floorPoly = (r, c) => { const x = c, y = iso.rows - 1 - r; return poly2([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(p => iso.v(p[0], p[1], -gap)), R, 2.4, .3); };
    const upper = h.flatMap((row, r) => row.map((v, c) => (v >= 2 ? floorPoly(r, c) : null))).filter(Boolean);
    if (upper.length !== 6) return null;
    const x0 = iso.v(iso.cols + 4, 0, 0)[0] + 52;
    const t1 = [hand(x0, 56, '1층 윗면', G, 13), hand(x0, 76, '6cm²', G, 15)], t2 = [hand(x0, 126, '위층 아랫면', B, 13), hand(x0, 146, '6cm²', B, 15)];
    return {
      given: ['쌓기나무를 쌓아 붙인 모양과 굵은 선', '겉면에 모두 페인트를 칠한 뒤 굵은 선을 따라 나눔'],
      ask: '페인트가 칠해져 있지 않은 면의 넓이의 합',
      steps: [
        st('2층 이상에 쌓기나무가 있는 칸을 바닥 칸에서 세어요.', '2층 이상이 놓인 칸 = 6칸', upper, [], ''),
        st('1층의 윗면 중 위층이 놓여 있던 부분에는 페인트가 칠해져 있지 않아요.', '1층에서 칠해져 있지 않은 윗면 = 6칸 = 6cm²', [...upper, ...t1], [], ''),
        st('나눈 위층의 아랫면 중 1층에 붙어 있던 부분에도 페인트가 없어요.', '위층에서 칠해져 있지 않은 아랫면 = 6칸 = 6cm²', [...upper, ...t1, ...t2], [], ''),
        st('두 넓이를 더해요.', '칠해져 있지 않은 면의 합 = 6+6 = 12cm²', [], ['몇 cm²인가'], '')
      ],
      answerStep: { ops: [...upper, ...t1, ...t2], hl: ['몇 cm²인가'] }
    };
  };

  // 42번, 52번: 층별로 칸에 칠해진 면 수를 적는다
  const layerTableBoard = (id, h, needle, freqWant, drawLayer) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id);
    if (!svg || !hasText(prompt, needle) || compact(question?.answer) !== compact(freqWant.join(', '))) return null;
    const list = faceCounts(h), freq = [0, 1, 2, 3, 4, 5].map(n => list.filter(x => x.n === n).length);
    if (freq.join() !== freqWant.join()) return null;
    const cells = [0, 1, 2, 3, 4, 5].map(i => { const node = svg.querySelector(`rect[data-g="table"][data-c="${i}"]`); if (!node) return null; const x = num(node, 'x'), y = num(node, 'y'), w = num(node, 'width'), hh = num(node, 'height'); return { x, y, w, h: hh, cx: x + w / 2, cy: y + hh / 2 }; });
    if (cells.some(cell => !cell)) return null;
    const maxZ = Math.max(...h.flat()), cols = [B, G, R, B];
    const layerOps = Array.from({ length: maxZ }, (_, i) => drawLayer(svg, i + 1, list.filter(x => x.z === i + 1), cols[i % 4], cells[0]));
    if (layerOps.some(ops => !ops)) return null;
    const fill = freq.map((v, i) => hand(cells[i].cx, cells[i].cy + 6, v, R, 18));
    const steps = [st('층마다 쌓기나무가 몇 개인지 세어요. 위에서 본 모양의 수는 그 칸에 쌓은 쌓기나무의 수예요.', `층별 쌓기나무 = ${Array.from({ length: maxZ }, (_, i) => list.filter(x => x.z === i + 1).length).join('+')} = ${list.length}개`, [], [], '')];
    for (let k = 1; k <= maxZ; k += 1) {
      const ls = list.filter(x => x.z === k);
      steps.push(st(`${k}층 쌓기나무마다 바닥면 또는 윗면, 이웃이 없는 옆면을 세어 그 칸에 써요.`, `${k}층 칠해진 면 수 = ${ls.map(x => x.n).join(', ')}개`, layerOps[k - 1], [], ''));
    }
    steps.push(st('칠해진 면 수가 같은 것끼리 모아 표에 써넣어요.', `면 수별 쌓기나무 = ${freq.map((v, i) => (v ? `${i}면 ${v}개` : null)).filter(Boolean).join(' · ')}`, fill, [], ''));
    return { given: ['쌓기나무로 쌓은 모양', '바닥면을 포함한 모든 면에 색칠'], ask: '색칠된 면의 수가 같은 쌓기나무의 개수', steps, answerStep: { ops: fill, hl: [] }, answerInPrompt: true, boardAnswer: '표의 빈 칸에 알맞은 수 써넣기' };
  };
  // 42번: 위에서 본 모양의 칸 모서리에 층별로 적는다.
  const h42 = [[4, 3, 1, 0], [3, 2, 2, 1], [0, 1, 2, 1], [0, 0, 0, 1]];
  ORIG['6-2s-u3-practice-42-original'] = layerTableBoard('p42', h42, '색칠된 면의 수가 같은', [0, 2, 7, 4, 6, 2], (svg, k, ls, col) => {
    const q = [[8, 13], [30, 13], [8, 34], [30, 34]][k - 1];
    const ops = ls.map(x => { const b = cellBox(svg, 'top', x.r, x.c); return b ? hand(b.x + q[0], b.y + q[1], x.n, col, 11) : null; });
    return ops.some(o => !o) ? null : ops;
  });
  // 52번: 층마다 위에서 본 칸 모양을 그려 면 수를 적는다.
  const h52 = [[2, 4, 3], [1, 2, 1], [0, 1, 0]];
  ORIG['6-2s-u3-practice-52-original'] = layerTableBoard('p52', h52, '개수를 조사하여', [0, 2, 1, 4, 5, 2], (svg, k, ls, col, t0) => {
    const X = t0.x + (k - 1) * 78, Y = t0.y - t0.h - 72, cs = 20;
    const ops = [hand(X + 30, Y - 8, `${k}층`, col, 12)];
    ls.forEach(x => { const px = X + x.c * cs, py = Y + x.r * cs; ops.push(path(`M${px} ${py}h${cs}v${cs}h${-cs}Z`, col, 1.8), hand(px + cs / 2, py + cs / 2 + 5, x.n, col, 12)); });
    return ops;
  });









// @@4CHA-BEGIN

  /* ---------- 2026-12-15 4차: 사용자 결정 반영(본책 3단원) ---------- */
  const circ = (x, y, r, col = G, w = 2.3) => path(`M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, col, w);
  const xmark = (x, y, r, col = R) => path(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, col, 2.6);
  const sumOf = list => list.reduce((a, b) => a + b, 0);

  ORIG['6-2s-u3-t2'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't2'), iso = isoOf(svg, 't2');
    if (!iso || !hasText(prompt, '위에서 본 모양에 각 칸에 쌓인') || !String(question?.answer).includes('뒷줄은 3개·2개')) return null;
    const h = [[0, 3, 2], [0, 1, 2], [3, 1, 0]], names = ['뒷줄', '가운뎃줄', '앞줄'];
    const row = (r, col) => clean(h[r].map((v, c) => (v ? put(svg, 'top', r, c, v, col, 22) : null)));
    const cols = [R, G, B];
    return {
      given: ['쌓기나무로 쌓은 모양', '위에서 본 모양(빈 칸)'],
      ask: '위에서 본 모양의 칸마다 쌓인 쌓기나무의 수',
      steps: [
        st('그림에서 자리마다 쌓기나무가 몇 개 쌓였는지 맨 위 면에 써요.', `쌓기나무 수 = ${sumOf(h.flat())}개`, numAt(iso, h, (r, c, k) => k, B), [], ''),
        ...[0, 1, 2].map(r => st(`${names[r]}의 칸마다 쌓인 쌓기나무를 위에서 본 모양에 써요.`, `${names[r]} = ${h[r].filter(Boolean).join('개, ')}개`, row(r, cols[r]), [], ''))
      ],
      answerStep: { ops: [...row(0, R), ...row(1, G), ...row(2, B)], hl: [] },
      answerInPrompt: true,
      boardAnswer: '위에서 본 모양의 칸에 쌓기나무의 수 쓰기'
    };
  };

  ORIG['6-2s-u3-t5'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't5'), iso = isoOf(svg, 't5');
    if (!iso || !hasText(prompt, '색칠한 쌓기나무 3개를 빼내었을 때') || !String(question?.answer).includes('2칸·2칸·2칸')) return null;
    const dark = [[1, 1, 2], [1, 2, 1], [2, 2, 1]], after = [[0, 0, 2], [2, 2, 1], [0, 0, 1]];
    const front = frontView(after), side = sideView(after);
    const topCells = after.flatMap((row, r) => row.map((v, c) => (v ? [r, c] : null)).filter(Boolean));
    const rings = dark.map(([r, c, k]) => { const [x, y] = iso.top(r, c, k + 1); return circ(x, y + 2, 13, R); });
    const topOps = [...shadeCells(svg, 'top', topCells), ...clean(topCells.map(([r, c]) => put(svg, 'top', r, c, after[r][c], B, 16)))];
    const fo = shadeCells(svg, 'front', bottomCells(front, 3)), so = shadeCells(svg, 'side', bottomCells(side, 3));
    return {
      given: ['쌓기나무 11개로 쌓은 모양', '색칠한 쌓기나무 3개'],
      ask: '색칠한 쌓기나무 3개를 빼낸 뒤 위·앞·옆에서 본 모양',
      steps: [
        st('색칠한 쌓기나무 3개에 동그라미를 쳐서 빼내요.', '남은 쌓기나무 = 11−3 = 8개', rings, [], ''),
        st('남은 쌓기나무를 칸마다 세어 위에서 본 모양에 써요.', `위에서 본 모양 = 놓인 자리 ${topCells.length}칸`, topOps, [], ''),
        st('앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보여요.', `앞에서 본 높이 = 왼쪽부터 ${front.join(', ')}칸`, fo, [], ''),
        st('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 쌓기나무만 보여요.', `옆에서 본 높이 = 앞쪽 줄부터 ${side.join(', ')}칸`, so, [], '')
      ],
      answerStep: { ops: [...topOps, ...fo, ...so], hl: [] },
      answerInPrompt: true,
      boardAnswer: '위·앞·옆 모양 그리기'
    };
  };

  ORIG['6-2s-u3-t7'] = isoViewBoard('t7', [[3, 2, 2], [0, 2, 1], [2, 2, 1]], '쌓기나무 15개로 쌓은 모양', '3칸·2칸·2칸', 3, [0, 0]);

  ORIG['6-2s-u3-t6'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't6'), ia = isoOf(svg, 't6a'), ib = isoOf(svg, 't6b');
    if (!ia || !ib || !hasText(prompt, '가에 필요한 쌓기나무의 개수는 나에') || compact(question?.answer) !== '2개') return null;
    const ha = [[0, 3, 0], [2, 3, 3], [1, 2, 0]], hb = [[3, 2, 3], [2, 1, 1]];
    const nums = (name, h, col) => clean(h.flatMap((row, r) => row.map((v, c) => (v ? put(svg, name, r, c, v, col, 18) : null))));
    const na = nums('top-a', ha, R), nb = nums('top-b', hb, B);
    const sa = sumOf(ha.flat().filter(Boolean)), sb = sumOf(hb.flat());
    return {
      given: ['가와 나의 쌓기나무 모양', '위에서 본 모양(빈 칸)'],
      ask: '가에 필요한 쌓기나무는 나보다 몇 개 더 많은가',
      steps: [
        st('가를 칸마다 세어 위에서 본 모양에 써요.', `가 = ${ha.flat().filter(Boolean).join('+')} = ${sa}개`, na, [], ''),
        st('나도 칸마다 세어 위에서 본 모양에 써요.', `나 = ${hb.flat().filter(Boolean).join('+')} = ${sb}개`, [...na, ...nb], [], ''),
        st('가가 나보다 얼마나 더 많은지 빼요.', `가−나 = ${sa}−${sb} = ${sa - sb}개`, [...na, ...nb], ['몇 개 더 많은지'], '')
      ],
      answerStep: { ops: [...na, ...nb], hl: ['몇 개 더 많은지'] }
    };
  };

  ORIG['6-2s-u3-t11'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't11');
    if (!svg || !hasText(prompt, '앞과 옆에서 본 모양이 달라지지 않는 곳') || compact(question?.answer) !== compact('ㄷ, ㅂ, ㅅ')) return null;
    const at = n => { const c = svg.querySelector(`circle[data-lab="t11-${n}"]`); return c ? [num(c, 'cx'), num(c, 'cy')] : null; };
    const bad = ['ㄴ', 'ㄱ', 'ㄹ', 'ㅁ'], good = ['ㄷ', 'ㅂ', 'ㅅ'];
    if ([...bad, ...good].some(n => !at(n))) return null;
    const xs = bad.map(n => xmark(...at(n), 9, R)), os = good.map(n => circ(...at(n), 15, G, 3));
    return {
      given: ['칸마다 쌓은 쌓기나무와 기호', '쌓기나무 1개를 빼냄'],
      ask: '빼내어도 앞과 옆에서 본 모양이 달라지지 않는 곳의 기호',
      steps: [
        st('앞에서 본 높이를 구해요. 세로줄마다 가장 높은 칸이에요.', '앞에서 본 높이 = 왼쪽부터 3, 4, 2칸', [], [], ''),
        st('옆에서 본 높이를 구해요. 오른쪽 옆에서는 왼쪽이 앞쪽이에요.', '옆에서 본 높이 = 앞쪽 줄부터 2, 2, 4칸', [], [], ''),
        st('줄에서 혼자 가장 높은 칸은 빼면 보이는 모양이 달라져요. ×로 지워요.', 'ㄴ·ㄱ·ㄹ·ㅁ = 혼자 가장 높은 칸 → 달라짐', xs, [], ''),
        st('같은 높이가 또 있거나 더 높은 칸이 있는 곳은 빼도 그대로예요. ○로 표시해요.', '그대로인 곳 = ㄷ, ㅂ, ㅅ', [...xs, ...os], ['기호를 모두 써라'], '')
      ],
      answerStep: { ops: [...xs, ...os], hl: ['기호를 모두 써라'] }
    };
  };

  ORIG['6-2s-u3-t14'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't14');
    if (!svg || !hasText(prompt, '2층에 쌓인 쌓기나무의 개수의 합') || compact(question?.answer) !== '10개') return null;
    const ha = [[2, 2, 2], [0, 2, 0], [2, 1, 1]], hb = [[0, 2, 2], [2, 2, 2], [1, 1, 0]];
    const mk = (name, h) => clean(h.flatMap((row, r) => row.map((v, c) => (v ? put(svg, name, r, c, v, v >= 2 ? R : B, 17) : null))));
    const ring = (name, h) => clean(h.flatMap((row, r) => row.map((v, c) => { const b = v >= 2 && cellBox(svg, name, r, c); return b ? oval(b, G) : null; })));
    const ma = mk('top-a', ha), ra = ring('top-a', ha), mb = mk('top-b', hb), rb = ring('top-b', hb);
    return {
      given: ['가와 나의 쌓기나무 모양', '위에서 본 모양(빈 칸)'],
      ask: '가와 나의 2층에 쌓인 쌓기나무 개수의 합',
      steps: [
        st('가를 칸마다 세어 위에서 본 모양에 써요. 2개 이상 쌓인 칸에 동그라미를 쳐요.', '가의 2층 = 2개 이상 쌓인 칸 = 5개', [...ma, ...ra], [], ''),
        st('나도 같은 방법으로 세어요.', '나의 2층 = 2개 이상 쌓인 칸 = 5개', [...ma, ...ra, ...mb, ...rb], [], ''),
        st('가와 나의 2층의 쌓기나무를 더해요.', '2층의 합 = 5+5 = 10개', [...ma, ...ra, ...mb, ...rb], ['2층에 쌓인'], '')
      ],
      answerStep: { ops: [...ma, ...ra, ...mb, ...rb], hl: ['2층에 쌓인'] }
    };
  };

  ORIG['6-2s-u3-t18'] = ({ question, prompt }) => {
    if (!hasText(prompt, '다섯 번째 도형을 만드는 데 필요한') || compact(question?.answer) !== '375개') return null;
    return {
      given: ['첫 번째, 두 번째, 세 번째 도형', '정육면체 3개를 ㄱ자로 붙인 모양'],
      ask: '다섯 번째 도형에 필요한 쌓기나무',
      steps: [
        st('첫 번째는 한 모서리가 1개인 정육면체 3개예요.', '첫 번째 = 3×(1×1×1) = 3개', [], [], ''),
        st('두 번째는 한 모서리가 2개인 정육면체 3개예요.', '두 번째 = 3×(2×2×2) = 24개', [], [], ''),
        st('세 번째는 한 모서리가 3개인 정육면체 3개예요.', '세 번째 = 3×(3×3×3) = 81개', [], [], ''),
        st('규칙은 3개의 정육면체를 붙이고 모서리가 1개씩 늘어나요.', 'n번째 = 3×n×n×n', [], [], ''),
        st('다섯 번째를 구해요.', '다섯 번째 = 3×5×5×5 = 375개', [], ['다섯 번째 도형을 만드는 데 필요한'], '')
      ],
      answerStep: { ops: [], hl: ['다섯 번째 도형을 만드는 데 필요한'] }
    };
  };

  ORIG['6-2s-u3-t19'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't19');
    if (!svg || !hasText(prompt, '3층에 쌓인 쌓기나무의 개수의 차') || compact(question?.answer) !== '2개') return null;
    const rings = name => clean(gridCells(svg, name).filter(c => c.v >= 3).map(c => ring(c.box, G, 3)));
    const ra = rings('top-a'), rb = rings('top-b');
    if (ra.length !== 7 || rb.length !== 5) return null;
    return {
      given: ['가와 나를 위에서 본 모양과 칸마다 쌓인 쌓기나무의 수'],
      ask: '3층에 쌓인 쌓기나무의 개수의 차',
      steps: [
        st('3층에 쌓인 쌓기나무는 3개 이상 쌓인 칸마다 1개씩이에요. 가에서 3 이상인 칸에 네모를 쳐요.', '가의 3층 = 3 이상인 칸 = 7개', ra, [], ''),
        st('나도 3 이상인 칸에 네모를 쳐요.', '나의 3층 = 3 이상인 칸 = 5개', [...ra, ...rb], [], ''),
        st('두 수의 차를 구해요.', '3층의 차 = 7−5 = 2개', [...ra, ...rb], ['3층에 쌓인 쌓기나무의 개수의 차'], '')
      ],
      answerStep: { ops: [...ra, ...rb], hl: ['3층에 쌓인 쌓기나무의 개수의 차'] }
    };
  };

  ORIG['6-2s-u3-t20'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't20'), iso = isoOf(svg, 't20'), gapNode = svg?.querySelector('g[data-fl-gap]');
    if (!iso || !gapNode || !hasText(prompt, '쌓기나무 몇 개를 빼내었더니') || compact(question?.answer) !== '48개') return null;
    const gap = Number(gapNode.getAttribute('data-fl-gap')), h = [[0, 0, 0, 0], [0, 2, 4, 2], [2, 2, 2, 1], [1, 0, 0, 0]];
    const nums = h.flatMap((row, r) => row.map((v, c) => { if (!v) return null; const [x, y] = iso.v(c + .5, iso.rows - 1 - r + .5, -gap); return hand(x, y + 5, v, R, 14); })).filter(Boolean);
    return {
      given: ['4×4×4 정육면체', '쌓기나무를 빼낸 모양과 바닥 모눈'],
      ask: '빼낸 쌓기나무의 수',
      steps: [
        st('처음 정육면체의 쌓기나무를 세요. 한 모서리에 4개씩이에요.', '처음 = 4×4×4 = 64개', [], [], ''),
        st('남은 모양을 칸마다 세어 바닥 모눈에 써요.', `남은 쌓기나무 = ${h.flat().filter(Boolean).join('+')} = 16개`, nums, [], ''),
        st('처음 개수에서 남은 개수를 빼요.', '빼낸 쌓기나무 = 64−16 = 48개', nums, ['빼낸 쌓기나무는 몇 개인가'], '')
      ],
      answerStep: { ops: nums, hl: ['빼낸 쌓기나무는 몇 개인가'] }
    };
  };

  ORIG['6-2s-u3-t21'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't21'), iso = isoOf(svg, 't21');
    if (!iso || !hasText(prompt, '가장 많이 쌓여 있는 경우와 가장 적게') || compact(question?.answer) !== '3개') return null;
    const h = [[0, 1, 2, 1], [1, 1, 2, 2], [2, 2, 2, 2], [1, 2, 2, 2]], hid = [[0, 1], [1, 0], [1, 1]]; // [r, c]: 2층에 가려진 1층 칸
    const second = h.flatMap((row, r) => row.map((v, c) => (v === 2 ? [r, c] : null)).filter(Boolean));
    const ends = [[3, 0], [0, 3]];
    const top = ([r, c], z) => iso.v(c + .5, iso.rows - 1 - r + .5, z);
    const nums = second.map((p, i) => { const [x, y] = top(p, 2); return hand(x, y + 5, i + 1, B, 13); });
    const box = ([r, c]) => cellBox(svg, 'plan', r, c);
    const cells = h.flatMap((row, r) => row.map((_, c) => [r, c]));
    if (cells.some(p => !box(p))) return null;
    const square = (p, col, w = 1.6, dash = '', fill = 0) => { const b = box(p); return path(`M${b.x + 1} ${b.y + 1}h${b.w - 2}v${b.h - 2}h${-(b.w - 2)}Z`, col, w, dash, fill); };
    const word = (p, s2, col, size = 15) => { const b = box(p); return hand(b.cx, b.cy + 6, s2, col, size); };
    const ball = (p, col) => { const b = box(p); return circ(b.cx, b.cy, 7, col, 2); };
    const b0 = box([0, 0]), title = hand(b0.x + 2 * b0.w, b0.y - 12, '위에서 본 1층', B, 13);
    const under = second.flatMap(p => [square(p, B, 1.6), ball(p, B)]);
    const endOps = ends.flatMap(p => { const [x, y] = top(p, 1); return [circ(x, y, 9, G, 2.6), square(p, G, 2), ball(p, G)]; });
    const dash = hid.flatMap(p => [square(p, R, 2.2, '5 4'), word(p, '?', R)]);
    const full = hid.flatMap(p => [square(p, R, 2.2, '', .3), ball(p, R)]);
    const a1 = [...nums], a2 = [...a1, title, ...under, ...endOps], a3 = [...a2, ...dash], a4 = [...a2, ...full];
    return {
      given: ['1층 위에 2층을 쌓은 모양', '뒤쪽의 쌓기나무는 보이지 않을 수 있음'],
      ask: '가장 많을 때와 가장 적을 때의 쌓기나무 수의 차',
      steps: [
        st('먼저 2층에 있는 쌓기나무를 세어요. 윗면에 번호를 써요.', '2층 = 10개', a1, [], ''),
        st('위에서 본 1층을 그려요. 2층 아래 10칸과 양 끝 2칸에는 꼭 있어요.', '꼭 있는 1층 = 10+2 = 12개', a2, [], ''),
        st('꼭 있는 것만 있을 때가 가장 적게 쌓은 경우예요.', '가장 적을 때 = 10+12 = 22개', a2, [], ''),
        st('남은 칸은 2층에 가려져서 있는지 없는지 안 보여요. 맨 뒤 모서리 칸은 있으면 보이니까 비어 있어요.', '안 보이는 칸 = 3칸', a3, [], ''),
        st('안 보이는 3칸에도 모두 쌓여 있으면 가장 많이 쌓은 경우예요.', '가장 많을 때 = 22+3 = 25개', a4, [], ''),
        st('두 수의 차를 구해요.', '차 = 25−22 = 3개', a4, ['개수의 차를 구하여라'], '')
      ],
      answerStep: { ops: a4, hl: ['개수의 차를 구하여라'] }
    };
  };

  ORIG['6-2s-u3-t23'] = paintTableBoard('t23', [[4, 4, 4, 4], [4, 3, 2, 2], [3, 2, 1, 1]], '34개의 쌓기나무를 이용하여', [1, 7, 11, 11, 4, 0], 12);

  ORIG['6-2s-u3-t25'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't25'), node = svg?.querySelector('g[data-oblq]');
    if (!node || !hasText(prompt, '10×㉮+㉯의 값을 구하여라') || compact(question?.answer) !== '34') return null;
    const F = JSON.parse(node.getAttribute('data-oblq')), h = F.h, R2 = h.length, C2 = h[0].length;
    const v = (x, y, z) => [F.ox + x * F.s + y * F.dx, F.base - z * F.s - y * F.dy];
    const at = (r, c) => (r >= 0 && r < R2 && c >= 0 && c < C2 ? h[r][c] : 0), list = [];
    for (let r = 0; r < R2; r += 1) for (let c = 0; c < C2; c += 1) for (let z = 1; z <= h[r][c]; z += 1) {
      let n = z === h[r][c] ? 1 : 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (at(r + dr, c + dc) < z) n += 1; });
      list.push({ key: [r, c, z].join(), n });
    }
    // 쌓기나무마다 그림에서 보이는 면 위의 한 점
    const spot = { '0,2,1': [2.9, 2.5, 1], '1,2,2': [2.5, 1, 1.5], '2,0,2': [.5, 0, 1.5], '1,0,2': [.34, 1.42, 2], '2,3,1': [3.5, 0, .5], '2,4,1': [4.5, 0, .5], '2,5,1': [5.5, 0, .5] };
    const f4 = list.filter(x => x.n === 4), f3 = list.filter(x => x.n === 3);
    if (f4.length !== 3 || f3.length !== 4 || [...f4, ...f3].some(x => !spot[x.key])) return null;
    const mark = (x, col) => { const [px, py] = v(...spot[x.key]); return [circ(px, py, 9, col, 2.4), hand(px, py + 4.5, x.n, col, 12)]; };
    const o4 = f4.flatMap(x => mark(x, R)), o3 = f3.flatMap(x => mark(x, G));
    return {
      given: ['1층 10개, 2층 5개, 3층 1개', '바닥 부분은 색칠하지 않음'],
      ask: '10×㉮+㉯의 값',
      steps: [
        st('바닥은 칠하지 않아요. 맨 위 면과 가려지지 않은 옆면만 칠해져요. 4개 면이 칠해진 쌓기나무에 4를 써요.', '면 4개인 쌓기나무 ㉮ = 3개', o4, [], ''),
        st('3개 면이 칠해진 쌓기나무에는 3을 써요.', '면 3개인 쌓기나무 ㉯ = 4개', [...o4, ...o3], [], ''),
        st('식에 넣어 계산해요.', '10×㉮+㉯ = 10×3+4 = 34', [...o4, ...o3], ['10×㉮+㉯의 값을 구하여라'], '')
      ],
      answerStep: { ops: [...o4, ...o3], hl: ['10×㉮+㉯의 값을 구하여라'] }
    };
  };

  ORIG['6-2s-u3-t32'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't32'), iso = isoOf(svg, 't32');
    if (!iso || !hasText(prompt, '접착제를 바른 면은 모두 몇 개인가') || compact(question?.answer) !== '97개') return null;
    const h = [[4, 4, 4, 3], [4, 4, 3, 3], [4, 3, 3, 2], [2, 2, 2, 0]];
    return {
      given: ['쌓기나무 47개를 접착제로 붙인 모양', '맞닿은 두 면 중 한 면에만 접착제'],
      ask: '접착제를 바른 면의 수',
      steps: [
        st('위아래로 맞닿은 면은 칸마다 (쌓은 수−1)개예요. 칸의 맨 위 면에 써요.', '위아래 = 47−15칸 = 32개', numAt(iso, h, (r, c, k) => k - 1, R, 13), [], ''),
        st('좌우로 맞닿은 면을 층마다 세어요.', '좌우 = 33개', [], [], ''),
        st('앞뒤로 맞닿은 면도 층마다 세어요.', '앞뒤 = 32개', [], [], ''),
        st('맞닿은 면이 모두 접착제를 바른 면이에요.', '접착제를 바른 면 = 32+33+32 = 97개', [], ['접착제를 바른 면은 모두 몇 개인가'], '')
      ],
      answerStep: { ops: [], hl: ['접착제를 바른 면은 모두 몇 개인가'] }
    };
  };

  /* ---------- 4차 2회: 층별 단면 판서(자르기·구멍 뚫기·무늬) ---------- */
  const specOf = svg => { const n = svg?.querySelector('g[data-spec]'); if (!n) return null; try { return JSON.parse(n.getAttribute('data-spec')); } catch (e) { return null; } };
  const prProj = pr => pr[0] === 'iso'
    ? ((size, ox, base) => { const hh = Math.sqrt(3) * size / 2, d = size / 2; return (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size]; })(pr[1], pr[2], pr[3])
    : ((ox, oy, s, dx, dy) => (x, y, z) => [ox + s * x + dx * y, oy - s * z - dy * y])(pr[1], pr[2], pr[3], pr[4], pr[5]);
  const throughSet = (dims, h) => {
    const [X, Y, Z] = dims, s = new Set();
    (h.front || []).forEach(([x, z]) => { for (let y = 0; y < Y; y += 1) s.add([x, y, z].join()); });
    (h.right || []).forEach(([y, z]) => { for (let x = 0; x < X; x += 1) s.add([x, y, z].join()); });
    (h.top || []).forEach(([x, y]) => { for (let z = 0; z < Z; z += 1) s.add([x, y, z].join()); });
    return s;
  };
  const planeTrace = (P3, zc, X, Y) => {
    const [a, b, c] = P3, sub = (u, v) => u.map((x, i) => x - v[i]), u = sub(b, a), v = sub(c, a);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const K = n[0] * a[0] + n[1] * a[1] + n[2] * (a[2] - zc), pts = [], eps = 1e-9;
    [0, X].forEach(x => { if (Math.abs(n[1]) > eps) { const y = (K - n[0] * x) / n[1]; if (y >= -eps && y <= Y + eps) pts.push([x, y]); } });
    [0, Y].forEach(y => { if (Math.abs(n[0]) > eps) { const x = (K - n[1] * y) / n[0]; if (x >= -eps && x <= X + eps) pts.push([x, y]); } });
    const uniq = pts.filter((q, i) => pts.findIndex(r => Math.abs(r[0] - q[0]) < 1e-6 && Math.abs(r[1] - q[1]) < 1e-6) === i);
    return uniq.length >= 2 ? [uniq[0], uniq[1]] : null;
  };
  const solidBoard = (id, needle, ans, o) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), S = specOf(svg);
    if (!svg || !S || !hasText(prompt, needle) || compact(question?.answer) !== compact(ans)) return null;
    const [X, Y, Z] = S.dims, n = S.n, proj = prProj(S.proj);
    let set;
    if (S.mode === 'cut') set = new Set(cutOf(S.dims, S.P3).map(q => q.join()));
    else if (S.mode === 'cutdark') { const dk = throughSet(S.dims, S.holes); set = new Set(cutOf(S.dims, S.P3).map(q => q.join()).filter(k => dk.has(k))); }
    else if (S.mode === 'check') { set = new Set(); for (let x = 0; x < X; x += 1) for (let y = 0; y < Y; y += 1) for (let z = 0; z < Z; z += 1) if ((x + y + z) % 2 === 0) set.add([x, y, z].join()); }
    else if (S.mode === 'adj') { const cs = new Set(S.colored.map(q => q.join())); set = new Set(); S.colored.forEach(([x, y, z]) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([a, b2, c]) => { const q = [x + a, y + b2, z + c]; if (q[0] >= 0 && q[0] < X && q[1] >= 0 && q[1] < Y && q[2] >= 0 && q[2] < Z && !cs.has(q.join())) set.add(q.join()); })); }
    else set = throughSet(S.dims, S.holes);
    const darkSet = S.mode === 'cutdark' ? throughSet(S.dims, S.holes) : (S.mode === 'adj' ? new Set(S.colored.map(q => q.join())) : null);
    const total = set.size, layers = Array.from({ length: n }, (_, k) => { const z0 = n - 1 - k; return { k, z0, cells: [...set].map(s => s.split(',').map(Number)).filter(q => q[2] === z0) }; });
    if (total !== o.total || (S.after && S.after.kind === 'remain' && S.after.total - total !== o.remain)) return null;
    const rc = (k, x, y) => cellBox(svg, `lay${k}`, Y - 1 - y, x);
    const origin = k => { const b = cellBox(svg, `lay${k}`, 0, 0); return b ? { x: b.x, y: b.y, w: b.w } : null; };
    if (layers.some(l => !origin(l.k))) return null;
    const cellPath = (k, list) => { const w = origin(k).w; return list.map(([x, y]) => { const b = rc(k, x, y); return b ? `M${b.x} ${b.y}h${w}v${w}h${-w}Z` : ''; }).join(''); };
    const gridOps = S.visibleGrid ? [] : layers.map(l => { const o2 = origin(l.k), w = o2.w; let d = ''; for (let r = 0; r < Y; r += 1) for (let c = 0; c < X; c += 1) d += `M${o2.x + c * w} ${o2.y + r * w}h${w}v${w}h${-w}Z`; return path(d, B, 1.2); });
    const visible = !!prompt.querySelector('rect[data-g="lay0"][stroke="#333"]');
    const grids = visible ? [] : gridOps;
    const darkOps = darkSet ? layers.map(l => { const list = []; for (let x = 0; x < X; x += 1) for (let y = 0; y < Y; y += 1) if (darkSet.has([x, y, l.z0].join())) list.push([x, y]); return path(cellPath(l.k, list), '#333', 1, '', .55); }) : [];
    const shadeOps = l => [path(cellPath(l.k, l.cells.map(q => [q[0], q[1]])), R, 1.6, '', .4)];
    const traceOps = l => {
      if (S.mode !== 'cut' && S.mode !== 'cutdark') return [];
      const o2 = origin(l.k), w = o2.w;
      return [l.z0, l.z0 + 1].map(zc => planeTrace(S.P3, zc, X, Y)).filter(Boolean).map(([p, q]) => path(`M${(o2.x + p[0] * w).toFixed(1)} ${(o2.y + (Y - p[1]) * w).toFixed(1)}L${(o2.x + q[0] * w).toFixed(1)} ${(o2.y + (Y - q[1]) * w).toFixed(1)}`, G, 2));
    };
    const countText = l => { const o2 = origin(l.k), w = o2.w; return hand(o2.x + X * w / 2, o2.y + Y * w + 22, `${l.z0 + 1}층 ${l.cells.length}개`, B, 13); };
    const planeOps = S.plane ? [path(`M${S.plane.map(p => proj(...p).map(q => q.toFixed(1)).join(' ')).join('L')}Z`, R, 3, '', o.planeFill || .18)] : [];
    const doneOps = [], steps = [];
    const first = S.mode === 'cut' || S.mode === 'cutdark';
    const gsz = n <= 4 ? 1 : 2, groups = []; for (let i = 0; i < n; i += gsz) groups.push(layers.slice(i, i + gsz));
    if (first) steps.push(st(o.planeMsg, o.planeLine, [...planeOps, ...grids, ...darkOps], [], ''));
    groups.forEach((g, gi) => {
      g.forEach(l => { doneOps.push(...shadeOps(l), ...traceOps(l), countText(l)); });
      const line = g.map(l => (g.length === 1 ? `${l.z0 + 1}층 ${S.label} = ${l.cells.length}개` : `${l.z0 + 1}층 ${l.cells.length}개`)).join(', ');
      const base = first ? [...planeOps, ...grids, ...darkOps] : [...grids, ...darkOps];
      steps.push(st(gi === 0 && (!first || o.layerMsg0) ? o.layerMsg0 : o.layerMsg, line, [...base, ...doneOps], [], ''));
    });
    const terms = layers.map(l => l.cells.length), allOps = [...(first ? planeOps : []), ...grids, ...darkOps, ...doneOps];
    steps.push(st('층마다 센 개수를 모두 더해요.', n <= 5 ? `${S.label} = ${terms.join('+')} = ${total}개` : `${S.label} = 층별 합 = ${total}개`, allOps, o.hl ? [o.hl] : [], ''));
    if (S.after) {
      const t = S.after.total;
      steps.push(st(S.after.kind === 'volume' ? '남은 정육면체의 수를 구해요.' : '전체 쌓기나무에서 빼요.', S.after.kind === 'volume' ? `남은 칸 = ${t}−${total} = ${t - total}칸` : `남은 쌓기나무 = ${t}−${total} = ${t - total}개`, allOps, [], ''));
      if (S.after.kind === 'volume') steps.push(st('한 칸의 부피는 1000cm³예요. 남은 칸 수에 곱해요.', `부피 = ${t - total}×1000 = ${(t - total) * 1000}cm³`, allOps, o.hl ? [o.hl] : [], ''));
    }
    return { given: o.given, ask: o.ask, steps, answerStep: { ops: allOps, hl: o.hl ? [o.hl] : [] } };
  };

  ORIG['6-2s-u3-t38'] = solidBoard('t38', '세 점 A, B, C를 지나는 평면으로 잘랐다', '12개', { total: 12, planeMsg: '세 점 A, B, C를 이어 자르는 평면을 그리고, 층마다 위에서 본 모양을 그려요.', planeLine: '자르는 평면 = A, B, C를 지나는 면', layerMsg: '아래층에서도 평면이 지나는 쌓기나무를 세요.', layerMsg0: '', hl: '잘려진 쌓기나무는 모두 몇 개인가', given: ['가로 3개·세로 4개·높이 2개 직육면체', '세 점 A, B, C'], ask: '평면에 잘려진 쌓기나무의 수' });
  ORIG['6-2s-u3-t39'] = solidBoard('t39', '잘린 면이 있는 쌓기나무는 모두 몇 개인가', '26개', { total: 26, planeMsg: '세 점 A, B, C를 이어 자르는 평면을 그리고, 층마다 위에서 본 모양을 그려요.', planeLine: '자르는 평면 = A, B, C를 지나는 면', layerMsg: '다음 층에서 평면이 지나는 쌓기나무를 세어요.', layerMsg0: '', hl: '모두 몇 개인가', given: ['가로 4개·세로 5개·높이 4개 직육면체', '세 점 A, B, C'], ask: '잘린 면이 있는 쌓기나무의 수' });
  ORIG['6-2s-u3-t40'] = solidBoard('t40', '네 점 가, 나, 다, 라를 지나는 평면', '32개', { total: 32, planeMsg: '네 점 가, 나, 다, 라를 이어 자르는 평면을 그리고, 층마다 위에서 본 모양을 그려요.', planeLine: '자르는 평면 = 가·나·다·라를 지나는 면', layerMsg: '다음 층에서도 평면이 지나는 쌓기나무를 세어요.', layerMsg0: '', hl: '모두 몇 개인가', given: ['가로 4개·세로 6개·높이 4개 직육면체', '네 점 가, 나, 다, 라'], ask: '잘려지는 쌓기나무의 수' });
  ORIG['6-2s-u3-t41'] = solidBoard('t41', '색칠된 부분의 쌓기나무를 반대편까지 모두 뺀다면', '56개', { total: 64, remain: 56, layerMsg0: '층마다 위에서 본 모양을 그리고, 색칠한 줄이 지나가는 자리를 표시해 센 뒤 빼낸 쌓기나무를 세요.', layerMsg: '다음 층에서도 빼낸 쌓기나무를 세어요.', hl: '남아 있는 쌓기나무는 모두 몇 개인가', given: ['왼쪽 면 5칸·오른쪽 면 6칸·4층 직육면체', '색칠된 부분은 반대편까지 뺌'], ask: '남아 있는 쌓기나무의 수' });
  ORIG['6-2s-u3-t43'] = solidBoard('t43', '구멍이 뚫리는 작은 정육면체는 모두 몇 개인가', '38개', { total: 38, layerMsg0: '층마다 위에서 본 모양을 그리고, 구멍이 지나가는 자리를 표시해 세어요.', layerMsg: '다음 층에서도 구멍이 지나가는 자리를 세어요.', hl: '모두 몇 개인가', given: ['4×4×4 정육면체', '앞면·윗면·오른쪽 면의 색칠한 칸'], ask: '구멍이 뚫리는 작은 정육면체의 수' });
  ORIG['6-2s-u3-practice-55-original'] = solidBoard('p55', '잘려진 작은 정육면체는 모두 몇 개인가', '64개', { total: 64, planeMsg: '한 꼭짓점에 이웃한 세 꼭짓점을 이어 자르는 면을 그리고, 층마다 위에서 본 모양을 그려요.', planeLine: '자르는 면 = 이웃한 세 꼭짓점을 지나는 면', layerMsg: '다음 층에서 면이 지나는 작은 정육면체를 세어요.', layerMsg0: '', hl: '모두 몇 개인가', given: ['한 모서리 8cm인 정육면체', '[그림 2]의 색칠한 면'], ask: '잘려진 작은 정육면체의 수' });
  ORIG['6-2s-u3-practice-56-original'] = solidBoard('p56', '가, 나, 다 세 점을 지나는 평면으로 잘랐을 때', '8개', { total: 8, planeMsg: '세 점 가, 나, 다를 이어 자르는 평면을 그리고, 층마다 위에서 본 모양을 그려요.', planeLine: '자르는 평면 = 가, 나, 다를 지나는 면', layerMsg: '아랫층에서도 평면이 지나는 쌓기나무를 세요.', layerMsg0: '', hl: '잘린 쌓기나무는 몇 개인가', given: ['앞면 4칸·옆면 2칸·2층 직육면체', '세 점 가, 나, 다'], ask: '잘린 쌓기나무의 수' });
  ORIG['6-2s-u3-practice-57-original'] = solidBoard('p57', '단면의 위에서 본 모양을 각 층별로 나타내고', '16개', { total: 16, planeMsg: '세 꼭짓점 A, B, C를 이어 자르는 평면을 그리고, 층별 모눈에 단면이 지나는 칸을 칠해요.', planeLine: '자르는 평면 = A, B, C를 지나는 면', layerMsg: '다음 층의 모눈에도 단면이 지나는 칸을 칠해요.', layerMsg0: '', hl: '잘린 쌓기나무의 개수를 구하여라', given: ['4×4×4 정육면체', '세 꼭짓점 A, B, C'], ask: '층별 단면과 잘린 쌓기나무의 수' });
  ORIG['6-2s-u3-practice-61-original'] = solidBoard('p61', '어두운 색 쌓기나무 중에서 잘린 면이 있는', '15개', { total: 15, planeFill: .03, planeMsg: '네 점 가, 나, 다, 라를 이어 자르는 평면을 그리고, 층마다 어두운 쌓기나무를 칠해요.', planeLine: '자르는 평면 = 가·나·다·라를 지나는 면', layerMsg: '다음 층에서도 어두운 쌓기나무 중 잘린 것을 세어요.', layerMsg0: '맨 위층에서 어두운 쌓기나무 중 잘린 것을 세어요.', hl: '모두 몇 개인가', given: ['5칸·5줄·4층 직육면체, 어두운 색 쌓기나무', '네 점 가, 나, 다, 라'], ask: '어두운 색 쌓기나무 중 잘린 것의 수' });
  ORIG['6-2s-u3-practice-62-original'] = solidBoard('p62', '남아 있는 입체도형의 부피는 몇 cm³인가', '43000cm³', { total: 82, remain: 43, layerMsg0: '층마다 위에서 본 모양을 그리고, 구멍이 지나가는 자리를 표시해 세어요.', layerMsg: '다음 층에서도 구멍이 지나가는 자리를 세어요.', hl: '부피는 몇 cm³인가', given: ['한 모서리 50cm인 정육면체, 한 칸 10cm', '색칠한 부분을 반대쪽까지 뚫음'], ask: '남아 있는 입체도형의 부피' });
  ORIG['6-2s-u3-practice-63-original'] = solidBoard('p63', '검은색 쌓기나무는 모두 몇 개인가', '57개', { total: 57, layerMsg0: '층마다 위에서 본 모양을 그리고, 검은색 줄이 지나가는 자리를 표시해 세어요.', layerMsg: '다음 층에서도 검은색 쌓기나무를 세어요.', hl: '모두 몇 개인가', given: ['5×5×5 정육면체', '앞·위·오른쪽 면의 검은색 줄은 반대편까지 검은색'], ask: '검은색 쌓기나무의 수' });
  ORIG['6-2s-u3-practice-64-original'] = solidBoard('p64', '색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다', '40개', { total: 20, remain: 40, layerMsg0: '층마다 위에서 본 모양을 그리고, 색칠한 줄이 지나가는 자리를 표시해 세어요.', layerMsg: '다음 층에서도 덜어 낸 쌓기나무를 세어요.', hl: '남아 있는 쌓기나무는 모두 몇 개인가', given: ['가로 5개·세로 3개·높이 4개 직육면체', '색칠된 쌓기나무는 반대쪽까지 덜어 냄'], ask: '남아 있는 쌓기나무의 수' });
  ORIG['6-2s-u3-practice-66-original'] = solidBoard('p66', '구멍이 뚫린 쌓기나무는 모두 몇 개인지', '31개', { total: 31, layerMsg0: '층마다 위에서 본 모양을 그리고, 구멍이 지나가는 자리를 표시해 세어요.', layerMsg: '다음 층에서도 구멍이 지나가는 자리를 세어요.', hl: '몇 개인지 구하여라', given: ['4×4×4 정육면체', '색칠된 10개의 면'], ask: '구멍이 뚫린 쌓기나무의 수' });
  ORIG['6-2s-u3-practice-67-original'] = solidBoard('p67', '어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가', '63개', { total: 63, layerMsg0: '밝은 색 쌓기나무를 층마다 세요. 모서리의 쌓기나무가 밝은 색이고 색이 번갈아 놓여요.', layerMsg: '다음 층에서도 밝은 색 쌓기나무를 세어요.', hl: '모두 몇 개인가', given: ['5×5×5 정육면체', '두 색의 쌓기나무를 번갈아 쌓음'], ask: '어두운 색이 아닌 쌓기나무의 수' });
  ORIG['6-2s-u3-practice-65-original'] = solidBoard('p65', '색칠된 쌓기나무 7개와 면이 맞닿아 있는', '20개', { total: 20, layerMsg0: '층마다 위에서 본 모양을 그리고, 색칠된 쌓기나무(검은 칸)와 면이 맞닿은 칸을 표시해 세어요.', layerMsg: '다음 층에서도 맞닿은 쌓기나무를 세어요.', hl: '모두 몇 개인가', given: ['가로 3개·세로 4개·높이 4개 직육면체', '색칠된 쌓기나무 7개'], ask: '색칠된 쌓기나무와 면이 맞닿은 쌓기나무의 수' });

  /* ---------- 4차 3회: 1개 더 쌓기·유리 상자·최소 개수 판서 ---------- */
  const rot90b = m => m[0].map((_, c) => m.map(r => r[c]).reverse());
  const trimB = m => {
    const rs = m.map((r, i) => (r.some(v => v) ? i : -1)).filter(i => i >= 0), cs = m[0].map((_, j) => (m.some(r => r[j]) ? j : -1)).filter(j => j >= 0);
    return rs.length ? m.slice(rs[0], rs[rs.length - 1] + 1).map(r => r.slice(cs[0], cs[cs.length - 1] + 1)) : [[0]];
  };
  const shapeKeyB = m => { let t = trimB(m), best = null; for (let i = 0; i < 4; i += 1) { const k = JSON.stringify(t); if (best === null || k < best) best = k; t = rot90b(t); } return best; };
  const extBoard = (id, needle, ans, want, hl) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), node = svg?.querySelector('g[data-ext]');
    if (!svg || !node || !hasText(prompt, needle) || compact(question?.answer) !== compact(ans)) return null;
    const h = JSON.parse(node.getAttribute('data-ext')).h, RR = h.length, C = h[0].length;
    const g = Array.from({ length: RR + 2 }, (_, r) => Array.from({ length: C + 2 }, (_, c) => (h[r - 1] && h[r - 1][c - 1]) || 0));
    const cls = new Map(), lat = [], top = [];
    for (let r = 0; r < RR + 2; r += 1) for (let c = 0; c < C + 2; c += 1) {
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => (g[r + a] && g[r + a][c + b] || 0) >= 1);
      if (g[r][c] === 0 && !nb) continue;
      const m = g.map(x => x.slice()); m[r][c] += 1; const key = shapeKeyB(m);
      (g[r][c] === 0 ? lat : top).push({ r, c, key });
    }
    [...lat, ...top].forEach(p => { if (!cls.has(p.key)) cls.set(p.key, cls.size + 1); });
    if (cls.size !== want) return null;
    const box = (r, c) => cellBox(svg, 'plan', r, c);
    if (g.some((row, r) => row.some((_, c) => !box(r, c)))) return null;
    let d = ''; g.forEach((row, r) => row.forEach((_, c) => { const b = box(r, c); d += `M${b.x} ${b.y}h${b.w}v${b.w}h${-b.w}Z`; }));
    const grid = [path(d, B, 1.2)];
    const base = [];
    g.forEach((row, r) => row.forEach((v, c) => { if (v) { const b = box(r, c); base.push(path(`M${b.x} ${b.y}h${b.w}v${b.w}h${-b.w}Z`, B, 1.2, '', .16), hand(b.x + 7, b.y + 11, v, B, 9)); } }));
    const nums = list => list.map(p => { const b = box(p.r, p.c); return hand(b.cx + 2, b.cy + 7, cls.get(p.key), R, 14); });
    const sum = h.flat().reduce((a, b) => a + b, 0);
    const o1 = [...grid, ...base], o2 = [...o1, ...nums(lat)], o3 = [...o2, ...nums(top)];
    return {
      given: ['쌓기나무로 쌓은 모양', '돌려서 같은 모양은 한 가지'],
      ask: '쌓기나무 1개를 더 쌓아 만들 수 있는 서로 다른 모양의 수',
      steps: [
        st('위에서 본 모양을 그리고 칸마다 쌓인 쌓기나무의 수를 작게 써요.', `처음 쌓기나무 = ${sum}개`, o1, [], ''),
        st('새 쌓기나무를 바닥 옆에 붙이는 자리에 번호를 써요. 돌려서 같은 모양이 되는 자리는 같은 번호예요.', `옆에 붙이는 자리 = ${lat.length}곳`, o2, [], ''),
        st('쌓기나무 위에 얹는 자리에도 번호를 써요.', `위에 얹는 자리 = ${top.length}곳`, o3, [], ''),
        st('번호가 서로 다른 모양만 세요.', `서로 다른 모양 = ${cls.size}가지`, o3, hl ? [hl] : [], '')
      ],
      answerStep: { ops: o3, hl: hl ? [hl] : [] }
    };
  };
  ORIG['6-2s-u3-t35'] = extBoard('t35', '쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가', '6가지', 6, '모두 몇 가지인가');
  ORIG['6-2s-u3-t42'] = extBoard('t42', '쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가', '12가지', 12, '모두 몇 가지인가');
  ORIG['6-2s-u3-practice-58-original'] = extBoard('p58', '새로운 모양은 모두 몇 가지인가', '11가지', 11, '모두 몇 가지인가');
  ORIG['6-2s-u3-practice-59-original'] = extBoard('p59', '서로 다른 모양은 모두 몇 가지인가', '13가지', 13, '모두 몇 가지인가');
  ORIG['6-2s-u3-practice-60-original'] = extBoard('p60', '새로운 모양은 모두 몇 가지인가', '13가지', 13, '모두 몇 가지인가');

  // 유리 상자: 위·앞 두 방향에서 본 모양으로 어두운 상자를 정하고 CFGD의 정면 모양을 그린다.
  const glassBoard = (id, needle, ansNeedle, o) => ({ question, prompt }) => {
    const svg = svgOf(prompt, id), S = specOf(svg);
    if (!svg || !S || S.mode !== 'glass' || !hasText(prompt, needle) || !String(question?.answer).includes(ansNeedle)) return null;
    const { X, Y, Z, boxes } = S;
    const topSet = new Set(boxes.map(([x, d]) => `${Y - 1 - d},${x}`)), frontSet = new Set(boxes.map(([x, , r]) => `${r},${x}`)), ansSet = new Set(boxes.map(([, d, r]) => `${r},${d}`));
    const mark = (name, set, col, fmt) => [...set].map(s => { const [r, c] = s.split(',').map(Number), b = cellBox(svg, name, r, c); return b ? fmt(b, r, c) : null; }).filter(Boolean);
    const topOps = mark('top', topSet, R, b => oval(b, R)), frontOps = mark('front', frontSet, G, b => oval(b, G));
    const depthOf = x => [...new Set(boxes.filter(q => q[0] === x).map(q => q[1]))];
    const depthOps = mark('front', frontSet, B, (b, r, c) => { const dd = boxes.find(q => q[0] === c && q[2] === r); return dd ? hand(b.cx, b.cy + 6, dd[1] + 1, B, 15) : null; });
    const ansOps = mark('ans', ansSet, R, b => path(`M${b.x + 1.5} ${b.y + 1.5}h${b.w - 3}v${b.h - 3}h${-(b.w - 3)}Z`, R, 2, '', .5));
    if (!topOps.length || !frontOps.length || !ansOps.length || boxes.some(q => depthOf(q[0]).length !== 1)) return null;
    const row = r => boxes.filter(q => q[2] === r).map(q => q[1] + 1);
    return {
      given: ['위에서 본 모양과 앞에서 본 모양', '어두운 상자는 모두 같은 크기'],
      ask: 'CFGD의 정면에서 보았을 때 보이는 모양',
      steps: [
        st('위에서 본 모양에서 어두운 칸을 표시해요. 세로줄마다 어두운 상자가 놓인 앞뒤 자리를 알 수 있어요.', `위에서 본 어두운 칸 = ${topSet.size}개`, topOps, [], ''),
        st('앞에서 본 모양에서 어두운 칸을 표시해요. 층마다 어두운 상자가 놓인 줄을 알 수 있어요.', `앞에서 본 어두운 칸 = ${frontSet.size}개`, [...topOps, ...frontOps], [], ''),
        st('앞에서 본 어두운 칸에 그 줄의 어두운 상자가 앞에서 몇째 자리인지 써요.', '어두운 상자 = 앞에서 몇째 자리', [...topOps, ...frontOps, ...depthOps], [], ''),
        st('CFGD의 정면에서 보면 왼쪽이 앞쪽이에요. 층마다 쓴 자리의 칸을 칠해요.', `CFGD에서 본 모양 = 어두운 칸 ${ansSet.size}개`, [...topOps, ...frontOps, ...depthOps, ...ansOps], [o.hl], '')
      ],
      answerStep: { ops: [...topOps, ...frontOps, ...depthOps, ...ansOps], hl: [o.hl] }
    };
  };
  ORIG['6-2s-u3-t37'] = glassBoard('t37', '직사각형 CFGD의 정면에서 보았을 때', '어두운 칸 6개', { hl: '모양을 그려 보아라' });
  ORIG['6-2s-u3-practice-68-original'] = glassBoard('p68', '직사각형 CFGD의 정면에서 보았을 때의 모양을 그려라', '검은 칸 3개', { hl: '모양을 그려라' });

  // p31: 필요한 쌓기나무의 최소 개수
  ORIG['6-2s-u3-practice-31-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p31');
    if (!svg || !hasText(prompt, '필요한 쌓기나무는 최소한 몇 개인가') || compact(question?.answer) !== '8개') return null;
    const cells = [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2]], hh = { '0,2': 1, '1,2': 3, '2,0': 2, '2,1': 1, '2,2': 1 };
    const boxOf = ([r, c]) => cellBox(svg, 'top', r, c);
    if (cells.some(q => !boxOf(q))) return null;
    const one = cells.map(q => hand(boxOf(q).cx, boxOf(q).cy + 6, 1, B, 15));
    const up = ['2,0', '1,2'].map(k => { const b = boxOf(k.split(',').map(Number)); return [shade(b, R), hand(b.cx, b.cy + 6, hh[k], R, 17)]; }).flat();
    const all = cells.map(q => hand(boxOf(q).cx, boxOf(q).cy + 6, hh[q.join()], q.join() === '2,0' || q.join() === '1,2' ? R : B, 16));
    const upShade = ['2,0', '1,2'].map(k => shade(boxOf(k.split(',').map(Number)), R)).flat();
    return {
      given: ['위에서 본 모양(5칸)', '앞에서 본 높이 2·1·3', '오른쪽 옆에서 본 높이(앞부터) 2·3·1'],
      ask: '필요한 쌓기나무의 최소 개수',
      steps: [
        st('위에서 본 모양의 칸에는 쌓기나무가 적어도 1개씩 있어요. 칸마다 1을 써요.', '칸마다 최소 = 1개씩 5칸', one, [], ''),
        st('앞에서 본 높이 2, 1, 3을 맞춰요. 왼쪽 줄은 2개, 오른쪽 줄 가운데 칸은 3개로 올려요.', '꼭 올려야 하는 칸 = 2개 칸', [...upShade, ...all], [], ''),
        st('옆에서 본 높이 2, 3, 1도 맞는지 확인해요. 나머지 칸은 1개씩이면 돼요.', '앞에서 2·1·3, 옆에서 2·3·1 = 모두 맞음', [...upShade, ...all], [], ''),
        st('칸마다 쌓은 수를 모두 더해요.', '최소 = 2+1+1+3+1 = 8개', [...upShade, ...all], ['최소한 몇 개인가'], '')
      ],
      answerStep: { ops: [...upShade, ...all], hl: ['최소한 몇 개인가'] }
    };
  };
  // ---- 2026-12-16 5차: 개념탐구 2, 확인학습 7·14번 ----
  const mini = (x0, y0, n, cell, col = B, w = 1.5) => {
    const d = [];
    for (let k = 0; k <= n; k += 1) d.push(`M${x0} ${y0 + k * cell}H${x0 + n * cell}`, `M${x0 + k * cell} ${y0}V${y0 + n * cell}`);
    return path(d.join(''), col, w);
  };
  const numIn = (x0, y0, cell, r, c, s, col = B, size = 13) => hand(x0 + c * cell + cell / 2, y0 + r * cell + cell / 2 + 5, s, col, size);

  ORIG['6-2s-u3-t12'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 't12'), iso = isoOf(svg, 't12');
    if (!iso || !hasText(prompt, '뒤쪽에 쌓은 쌓기나무는 보이지 않을 수 있다') || !compact(question?.answer).includes('1112131415161718')) return null;
    const base = [[0, 0, 0, 0], [0, 0, 2, 2], [0, 2, 3, 0], [0, 2, 0, 0]];
    const cap = [[1, 1, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0]];
    const total = a => a.flat().reduce((x, y) => x + y, 0);
    if (Number(svg.querySelector('g[data-iso="t12"]').getAttribute('data-cube-count')) !== 11 || total(base) !== 11 || total(cap) !== 7) return null;
    const cell = 30, ys = 112, xs = [245, 375, 505];
    const ttl = ['가려진 자리', '가장 적을 때', '가장 많을 때'];
    const tables = xs.flatMap((x0, i) => [mini(x0, ys, 4, cell), hand(x0 + 2 * cell, ys - 8, ttl[i], B, 13)]);
    const vis = xs.map(x0 => base.flatMap((row, r) => row.map((v, c) => (v ? numIn(x0, ys, cell, r, c, v, B, 15) : null))).filter(Boolean));
    const hidden = (x0, withNum) => cap.flatMap((row, r) => row.map((v, c) => {
      if (!v) return [];
      const box = { x: x0 + c * cell, y: ys + r * cell, w: cell, h: cell };
      return withNum ? [numIn(x0, ys, cell, r, c, withNum === 'cap' ? v : base[r][c] + v, R, 15)] : shade(box, R);
    })).flat();
    const maxAll = base.flatMap((row, r) => row.map((v, c) => (v + cap[r][c] ? [r, c, v + cap[r][c]] : null))).filter(Boolean);
    return {
      given: ['쌓기나무 모양 그림(뒤쪽은 보이지 않을 수 있음)'],
      ask: '사용된 쌓기나무의 개수가 될 수 있는 수',
      steps: [
        st('그림에서 보이는 쌓기나무를 세어 맨 위 면에 써요.', '보이는 쌓기나무 = 2+2+3+2+2 = 11개', numAt(iso, base, (r, c, n) => n, B, 13), [], ''),
        st('위에서 본 모양에 그 수를 쓰고, 앞의 높은 쌓기나무에 가려져 보이지 않는 뒤쪽 칸을 칠해요.', '가려진 자리 = 뒤쪽 6칸 (빨간 칸)', [...tables.slice(0, 2), ...vis[0], ...hidden(xs[0], false)], [], ''),
        st('가려진 칸마다 가려지는 만큼 더 쌓을 수 있어요. 가운데 3층 기둥 바로 뒤 칸은 2개까지예요.', '더 쌓을 수 있는 개수 = 1+1+1+1+2+1 = 7개', [...tables.slice(0, 2), ...vis[0], ...hidden(xs[0], 'cap')], [], ''),
        st('가장 적게 쌓으려면 안 보이는 칸을 비워 둬요.', '가장 적을 때 = 2+2+3+2+2 = 11개', [...tables.slice(2, 4), ...vis[1]], [], ''),
        st('가장 많게 쌓으려면 가려지는 칸을 모두 채워요.', '가장 많을 때 = 11+7 = 18개', [...tables.slice(4, 6), ...vis[2], ...hidden(xs[2], 'sum')], [], ''),
        st('가려진 칸에 1개씩 더하면 11개와 18개 사이의 수도 모두 만들 수 있어요.', '될 수 있는 개수 = 11, 12, 13, 14, 15, 16, 17, 18', [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  ORIG['6-2s-u3-practice-7-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p7'), iso = isoOf(svg, 'p7');
    if (!iso || !hasText(prompt, '쌓기나무 6개를 쌓아 만든 모양', '더 쌓았다') || !compact(question?.answer).includes('3층·2층·1층')) return null;
    if (Number(svg.querySelector('g[data-iso="p7"]').getAttribute('data-cube-count')) !== 6 || gridCells(svg, 'front').length !== 25) return null;
    const h = [[3, 0, 0], [1, 0, 0], [2, 0, 0]];
    const tiles = [[1, 1, '+1'], [1, 2, '+2'], [2, 1, '+1']].map(([x, y, s]) => { const [px, py] = iso.v(x + .5, y + .5, 0); return hand(px + 38, py + 5, s, R, 14); });
    const front = [3, 2, 1];
    const under = front.map((v, c) => { const b = cellBox(svg, 'front', 4, c); return b ? hand(b.cx, b.y + b.h + 16, v, B, 15) : null; }).filter(Boolean);
    const answer = shadeCells(svg, 'front', bottomCells(front, 5));
    return {
      given: ['쌓기나무 6개로 만든 모양', '①번 1개, ②번 2개, ③번 1개를 더 쌓음'],
      ask: '쌓은 모양을 앞에서 본 모양',
      steps: [
        st('처음 쌓은 쌓기나무가 몇 개씩인지 맨 위 면에 써요.', '처음 쌓은 개수 = 3+1+2 = 6개', numAt(iso, h, (r, c, n) => n, B, 14), [], ''),
        st('①, ②, ③ 자리에 더 쌓은 개수를 써요.', '더 쌓은 개수 = ① 1개 + ② 2개 + ③ 1개 = 4개', tiles, [], ''),
        st('앞에서 보면 세로줄마다 가장 높게 쌓인 쌓기나무만 보여요. 줄마다 높이를 써요.', '앞에서 본 높이 = 왼쪽부터 3칸, 2칸, 1칸', [...tiles, ...under], [], ''),
        st('높이만큼 칸을 칠해 앞에서 본 모양을 그려요.', '앞에서 본 모양 = 왼쪽부터 3층·2층·1층', [...under, ...answer], [], '')
      ],
      answerStep: { ops: [...under, ...answer], hl: [] },
      answerInPrompt: true,
      boardAnswer: '앞에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  ORIG['6-2s-u3-practice-14-original'] = ({ question, prompt }) => {
    const svg = svgOf(prompt, 'p14');
    if (!svg || !hasText(prompt, '돌려 놓아 같은 것은 한 가지로 본다') || compact(question?.answer) !== '6가지') return null;
    if (gridCells(svg, 'top14').length !== 4 || gridCells(svg, 'front14').length !== 6 || gridCells(svg, 'side14').length !== 6) return null;
    const above = name => [0, 1].map(c => { const b = cellBox(svg, name, 0, c); return b ? hand(b.cx, b.y - 8, 3, B, 15) : null; }).filter(Boolean);
    const qs = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([r, c]) => { const b = cellBox(svg, 'top14', r, c); return b ? hand(b.cx, b.cy + 6, '?', R, 16) : null; }).filter(Boolean);
    const cell = 22, y0 = 214, x0 = i => 16 + i * 72;
    const mats = [[3, 1, 1, 3], [3, 2, 2, 3], [3, 1, 2, 3], [3, 3, 1, 3], [3, 3, 2, 3], [3, 3, 3, 3]];
    const draw = idx => idx.flatMap(i => [mini(x0(i), y0, 2, cell, B), ...mats[i].map((v, k) => numIn(x0(i), y0, cell, k >> 1, k & 1, v, v === 3 ? R : B, 14)), hand(x0(i) + cell, y0 + 2 * cell + 17, String(i + 1), B, 13)]);
    const g1 = draw([0, 1, 2]), g2 = draw([3, 4]), g3 = draw([5]);
    return {
      given: ['위에서 본 모양(2×2칸)', '앞에서 본 모양과 옆에서 본 모양(모두 2칸 3층)', '돌려서 같은 것은 한 가지'],
      ask: '쌓기나무를 쌓은 모양이 다른 것의 수',
      steps: [
        st('앞에서 본 모양은 두 줄 모두 3층이에요. 줄마다 가장 높은 칸이 3개예요.', '앞에서 본 높이 = 왼쪽 줄 3개, 오른쪽 줄 3개', above('front14'), [], ''),
        st('옆에서 본 모양도 두 줄 모두 3층이에요.', '옆에서 본 높이 = 앞쪽 줄 3개, 뒤쪽 줄 3개', [...above('front14'), ...above('side14')], [], ''),
        st('위의 네 칸에는 1, 2, 3개가 쌓일 수 있어요. 가로줄과 세로줄마다 3개인 칸이 꼭 하나는 있어야 해요.', '이런 쌓는 방법 = 17가지 → 돌려서 같은 것끼리 묶어서 세요', qs, [], ''),
        st('3이 대각선으로 두 곳일 때, 나머지 두 칸을 정해요.', '3이 대각선 2곳 = 나머지 1·1, 2·2, 1·2 → 3가지', g1, [], ''),
        st('3이 세 곳일 때, 남은 한 칸을 정해요.', '3이 3곳 = 남은 한 칸 1 또는 2 → 2가지', [...g1, ...g2], [], ''),
        st('3이 네 곳일 때는 모두 3이에요.', '3이 4곳 = 모두 3 → 1가지', [...g1, ...g2, ...g3], [], ''),
        st('경우를 모두 더해요.', '다른 모양 = 3+2+1 = 6가지', [...g1, ...g2, ...g3], ['몇 가지인가'], '')
      ],
      answerStep: { ops: [...g1, ...g2, ...g3], hl: ['몇 가지인가'] }
    };
  };

// @@4CHA-END

})(window);
