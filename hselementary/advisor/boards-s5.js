/* 4-1 5단원 막대그래프 판서(원장 2026-12-08 「막대 위에 수를 표시하거나 찢어진 것은 그래프를 표시」).
   보이는 막대에는 값을, 비었거나 찢어진 막대는 완성 그래프·풀이의 값으로 판서 층에 그린다. 값을 확인할 수 없으면 만들지 않는다. */
(function (root) {
  'use strict';
  const { st, B, G, R } = root.AdvisorBoardKit, SPECS = root.AdvisorBoardSpecs;

  /* ---- 그림 읽기 ---- */
  const num = (el, k) => +el.getAttribute(k) || 0;
  const box = el => ({ el, x: num(el, 'x'), y: num(el, 'y'), w: num(el, 'width'), h: num(el, 'height') });
  const textsOf = svg => [...svg.querySelectorAll('text')].filter(el => !el.closest('.ad-layer')).map(el => ({ el, s: el.textContent.trim(), x: num(el, 'x'), y: num(el, 'y') }));
  const paint = (el, name) => (el.style && el.style[name]) || el.getAttribute(name) || '';
  const viewBoxOf = svg => (svg.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number).join(' ');
  const ticksOf = texts => texts.filter(t => /^\d+$/.test(t.s)).map(t => t.s).join();
  const TAGGED = 'rect[data-bar], rect[data-source41-bar-value], rect[data-source41-bar-cells]';

  function tagged(svg) {
    return [...svg.querySelectorAll(TAGGED)].map(el => {
      const b = box(el);
      if (el.hasAttribute('data-bar')) { const p = el.getAttribute('data-bar').split(':'); return p.length < 2 || p[0] === 'legend' ? null : { ...b, key: p[0], s: p.length === 3 ? +p[1] : 0, v: +p[p.length - 1] }; }
      const cells = !el.hasAttribute('data-source41-bar-value');
      return { ...b, key: el.getAttribute('data-source41-bar-index'), s: num(el, 'data-source41-bar-series'), v: num(el, cells ? 'data-source41-bar-cells' : 'data-source41-bar-value'), cells };
    }).filter(b => b && b.v > 0 && b.w > 0 && b.h > 0);
  }

  /* 가로 눈금선의 y(vertical=true) 또는 세로 눈금선의 x. from~to 범위에 걸친 선만(그래프가 둘인 그림) */
  function gridLines(svg, vertical, from, to) {
    const out = [], take = (x1, y1, x2, y2) => {
      if (vertical) { if (Math.abs(y1 - y2) < .01 && Math.max(x1, x2) > from && Math.min(x1, x2) < to) out.push(y1); }
      else if (Math.abs(x1 - x2) < .01 && x1 >= from && x1 <= to) out.push(x1);
    };
    svg.querySelectorAll('line').forEach(l => take(num(l, 'x1'), num(l, 'y1'), num(l, 'x2'), num(l, 'y2')));
    svg.querySelectorAll('path').forEach(p => {
      for (const m of String(p.getAttribute('d') || '').matchAll(/M\s*([\d.]+)[ ,]+([\d.]+)\s*([LHV])\s*([\d.]+)(?:[ ,]+([\d.]+))?/g)) {
        const x = +m[1], y = +m[2]; take(x, y, ...(m[3] === 'L' ? [+m[4], +m[5]] : m[3] === 'H' ? [+m[4], y] : [x, +m[4]]));
      }
    });
    return [...new Set(out.map(v => Math.round(v * 100) / 100))].sort((a, b) => a - b);
  }

  /* 이름표 없는 그림(일품): 눈금 0 에 닿은 칠한 사각형을 막대로, 눈금 글자로 값을 읽는다 */
  function plain(svg) {
    const texts = textsOf(svg), zeros = texts.filter(t => t.s === '0'), out = [];
    const rootStroke = svg.getAttribute('stroke') || '';
    const rects = [...svg.querySelectorAll('rect')].filter(el => !el.closest('defs, .ad-layer')).filter(el => {
      const fill = paint(el, 'fill'); return fill && fill !== 'none' && (paint(el, 'stroke') || rootStroke) !== 'none';
    }).map(box).filter(b => b.w > 0 && b.h > 0);
    /* 눈금 글자가 하나도 없고 단위만 있는 그래프: 막대 밑을 0 으로 본다 */
    if (!zeros.length && rects.length > 1 && texts.some(t => /^\(.+\)$/u.test(t.s))) {
      const bottom = rects.map(r => r.y + r.h).sort((a, b) => b - a)[0];
      zeros.push({ x: Math.min(...rects.map(r => r.x)) - 20, y: bottom + 4 });
    }
    zeros.forEach(z => {
      const nextX = Math.min(...zeros.filter(o => o.x > z.x + 20 && Math.abs(o.y - z.y) < 30).map(o => o.x), Infinity);
      const upright = rects.filter(r => r.x > z.x && r.x < nextX && Math.abs(r.y + r.h - z.y) <= 9);
      const flat = rects.filter(r => Math.abs(r.x - z.x) <= 9 && r.y + r.h < z.y);
      const horizontal = flat.length > upright.length;
      let bars = horizontal ? flat : upright; if (!bars.length) return;
      const sizes = bars.map(b => (horizontal ? b.h : b.w)).sort((a, b) => a - b), thick = sizes[Math.floor(sizes.length / 2)];
      bars = bars.filter(b => Math.abs((horizontal ? b.h : b.w) - thick) < 1).map(b => ({ ...b }));
      const base = horizontal ? bars[0].x : bars[0].y + bars[0].h;
      const lines = horizontal ? gridLines(svg, false, base - 1, Math.min(nextX, Infinity)) : gridLines(svg, true, z.x, Math.min(nextX - 20, Infinity));
      const nearest = v => lines.reduce((best, l) => (Math.abs(l - v) < Math.abs(best - v) ? l : best), lines[0]);
      const ticks = texts.filter(t => /^\d+$/.test(t.s) && t.s !== '0' && (horizontal ? Math.abs(t.y - z.y) < 3 && t.x > z.x && t.x < nextX : Math.abs(t.x - z.x) < 3 && t.y < z.y)).sort((a, b) => +b.s - +a.s);
      /* 가장 자주 나오는 눈금 간격이 한 칸 */
      const gaps = lines.slice(1).map((l, i) => Math.round((l - lines[i]) * 10) / 10).filter(d => d > 2);
      const often = [...new Set(gaps)].sort((a, b) => gaps.filter(d => d === b).length - gaps.filter(d => d === a).length || a - b)[0] || 0;
      const exact = lines.slice(1).map((l, i) => l - lines[i]).filter(d => Math.abs(d - often) < .15), cell = exact.length ? exact.reduce((a, b) => a + b, 0) / exact.length : 0;
      const where = t => (horizontal ? t.x : t.y);
      let scale = 0;
      if (ticks.length > 1) scale = Math.abs(where(ticks[0]) - where(ticks[ticks.length - 1])) / (+ticks[0].s - +ticks[ticks.length - 1].s);
      else if (ticks.length && lines.length) scale = Math.abs(nearest(horizontal ? ticks[0].x : ticks[0].y - 3.5) - base) / +ticks[0].s;
      const cellsOnly = !scale; if (cellsOnly && !cell) return;
      const perCell = !cellsOnly && cell ? +(cell / scale).toPrecision(2) : 0;
      bars.forEach(b => {
        const len = horizontal ? b.w : b.h, cells = cell ? Math.round(len / cell * 2) / 2 : 0, onGrid = cell && Math.abs(cells * cell - len) < 1.2;
        b.v = cellsOnly ? cells : onGrid && perCell ? +(cells * perCell).toPrecision(6) : +(len / scale).toPrecision(3);
        b.s = 0; b.key = null;
      });
      out.push({ horizontal, base, scale: scale || cell, thick, bars: bars.filter(b => b.v > 0), cellsOnly, zero: z, ...(!horizontal && lines.length ? { top: lines[0] - 4 } : {}) });
    });
    return out;
  }

  function graphsOf(scope) {
    const out = [];
    scope.querySelectorAll('svg').forEach(svg => {
      const texts = textsOf(svg);
      const unit = (texts.map(t => t.s.match(/^(?:시간)?\((.+)\)$/u)).find(Boolean) || [])[1] || '';
      const tear = [...svg.querySelectorAll('polygon, path')].filter(el => !el.closest('.ad-layer, defs') && /^(#fff(fff)?|white|rgb\(255, 255, 255\))$/i.test(paint(el, 'fill')));
      let top = 0; try { const ys = [...svg.querySelectorAll('rect, line, path')].filter(el => !el.closest('.ad-layer, defs')).map(el => el.getBBox()).filter(b => b.width || b.height).map(b => b.y); if (ys.length) top = Math.min(...ys); } catch (e) { /* 화면 밖이면 그대로 둔다 */ }
      const shared = { svg, texts, unit, top, width: +viewBoxOf(svg).split(' ')[2] || 0, viewBox: viewBoxOf(svg), ticks: ticksOf(texts) };
      shared.torn = b => tear.some(el => { try { const p = svg.createSVGPoint(); p.x = b.flat ? b.x + b.w - 1 : b.x + b.w / 2; p.y = b.flat ? b.y + b.h / 2 : b.y + 1; return el.isPointInFill(p); } catch (e) { return false; } });
      const bars = tagged(svg);
      if (bars.length) {
        const horizontal = svg.hasAttribute('data-horizontal') || (bars.length > 1 && bars.every(b => b.x === bars[0].x));
        const marks = [...svg.querySelectorAll('.source41-bar-tick')].map(el => el.textContent.trim());
        const scaleTexts = marks.length ? marks : texts.filter(t => t.el.getAttribute('text-anchor') === 'end' && /^\d+$/.test(t.s)).map(t => t.s);
        out.push({ ...shared, tagged: true, horizontal, bars, base: horizontal ? bars[0].x : bars[0].y + bars[0].h, scale: (horizontal ? bars[0].w : bars[0].h) / bars[0].v, thick: horizontal ? bars[0].h : bars[0].w, cellsOnly: bars[0].cells || (!horizontal && scaleTexts.every(t => t === '0')) });
      } else plain(svg).forEach(p => out.push({ ...shared, ...p }));
    });
    out.forEach(g => g.bars.forEach(b => { b.flat = g.horizontal; }));
    return out;
  }

  /* ---- 판서 도형 ---- */
  const barText = (g, v) => (g.cellsOnly ? `${v}칸` : g.tagged ? `${v}${g.unit}` : String(v));
  /* 숫자는 막대 끝 바깥에. 그림 밖으로 나갈 자리면 막대 안쪽에 적는다 */
  const labelOf = (g, b, s, col, lift) => {
    const size = g.tagged ? 12 : 10, half = String(s).length * size * .3;
    let c = g.horizontal ? [b.x + b.w + 6 + half, b.y + b.h / 2] : [b.x + b.w / 2, b.y - size * .7 - (lift || 0)];
    if (g.horizontal && (lift || (g.width && c[0] + half > g.width - 1))) c = [b.x + b.w - half - 4, c[1]];   // 덧쓰는 수는 막대 안쪽
    if (!g.horizontal && lift && c[1] - 6 < g.top) c = [c[0], b.y + 11];
    return { k: 't', c, s, col, size };
  };
  const barOps = (g, b, v) => {
    const d = `M${b.x} ${b.y}L${b.x + b.w} ${b.y}L${b.x + b.w} ${b.y + b.h}L${b.x} ${b.y + b.h}Z`;
    return [
      { k: 'p', d, col: '#d0d0d0', fill: .9, w: 0 },
      { k: 'p', d, col: R, w: 1.8 },
      labelOf(g, b, barText(g, v), R)
    ];
  };
  const sameSlot = (g, a, b) => (g.horizontal ? Math.abs(a.y - b.y) < 2 && Math.abs(a.h - b.h) < 2 : Math.abs(a.x - b.x) < 2 && Math.abs(a.w - b.w) < 2);
  /* 항목 이름과 계열 번호로 빈 막대 자리를 잡는다 */
  function slot(g, key, s, v) {
    const along = t => (g.horizontal ? t.y : t.x), mid = b => (g.horizontal ? b.y + b.h / 2 : b.x + b.w / 2);
    const outside = g.texts.filter(t => (g.horizontal ? t.x < g.base : t.y > g.base));
    let cat = outside.find(t => t.s === key);
    if (!cat && /^\d+$/.test(key)) {
      const rows = new Map(); outside.forEach(t => { const k = g.horizontal ? t.x : t.y; rows.set(k, [...(rows.get(k) || []), t]); });
      cat = ([...rows.values()].sort((a, b) => b.length - a.length)[0] || []).sort((a, b) => along(a) - along(b))[+key];
    }
    if (!cat) return null;
    const names = outside.filter(t => Math.abs(g.horizontal ? t.x - cat.x : t.y - cat.y) < 3);
    const nameOf = b => names.reduce((best, t) => (Math.abs(along(t) - mid(b)) < Math.abs(along(best) - mid(b)) ? t : best), cat);
    /* 계열 자리: 막대가 가장 많은 항목에서 이름과 어긋난 거리를 읽는다 */
    const groups = new Map();
    g.bars.forEach(b => { const n = nameOf(b); groups.set(n, [...(groups.get(n) || []), mid(b) - along(n)]); });
    const offsets = ([...groups.values()].sort((a, b) => b.length - a.length)[0] || [0]).sort((a, b) => a - b);
    const same = g.tagged && g.bars.find(b => b.s === s);
    const off = same ? mid(same) - along(nameOf(same)) : offsets[s] ?? offsets[0];
    const c = along(cat) + off, len = v * g.scale, half = g.thick / 2;
    return g.horizontal ? { x: g.base, y: c - half, w: len, h: g.thick } : { x: c - half, y: g.base - len, w: g.thick, h: len };
  }

  /* ---- 풀이 문장 ---- */
  const sentences = html => {
    const t = document.createElement('template'); t.innerHTML = String(html || '').replace(/<(br|\/li|\/p|\/div|\/h\d|\/figcaption|\/strong)\b[^>]*>/gi, '$&\n');
    t.content.querySelectorAll('.math-fraction').forEach(f => { const part = [...f.children].map(c => c.textContent.trim()).filter(Boolean); f.textContent = part.length >= 2 ? `${part[0]}/${part[part.length - 1]}` : f.textContent; });
    t.content.querySelectorAll('svg,style,script,table,figure,[hidden]').forEach(n => n.remove());
    const list = t.content.textContent.split(/\n|(?<=[다요]\.)\s*/u).map(x => x.replace(/\s+/g, ' ').trim())
      .filter(x => x && !/^(완성한|확인한)\s/u.test(x) && !/^풀이의 완성 그래프/u.test(x));
    while (list.length > 7) { let at = 1; for (let i = 1; i < list.length - 1; i++) if (list[i].length + list[i + 1].length < list[at].length + list[at + 1].length) at = i; list.splice(at, 2, `${list[at]} ${list[at + 1]}`); }
    return list;
  };
  const nums = s => String(s).replace(/(\d),(?=\d{3})/g, '$1');
  const has = (lines, v) => lines.some(x => new RegExp(`(^|[^\\d.])${String(v).replace('.', '\\.')}(?![\\d])`).test(nums(x)));
  const at = (re, text) => { const m = nums(text).match(re); return m ? +m[1] : null; };

  /* ---- 완성 그래프가 없는 문항의 빈·찢어진 막대: [항목, 계열, 값] ---- */
  /* 일품은 고정 원문이라 풀이에서 확인한 값을 그대로 둔다 */
  const FIXED = {
    'p70-example-2-1': [['여름', 0, 36], ['겨울', 0, 28]],
    'p70-example-2-4': [['2010', 0, 12], ['2012', 0, 15]],
    'p71-mission-3': [['수학', 0, 7], ['과학', 0, 6]],
    'p71-mission-5': [['3학년', 0, 18], ['4학년', 0, 26]],
    'p152-practice-12': [['수학', 0, 9]],
    'p155-practice-25': [['마을회관', 0, 250]],
    'p156-practice-30': [['대전', 0, 12], ['대구', 0, 16]],
    'p157-practice-33': [['미국', 0, 8], ['호주', 0, 5]],
    'p158-practice-39': [['3월', 0, 12]],
    'p158-practice-40': [['분홍', 0, 13]],
    'p158-practice-41': [['2점', 0, 8], ['5점', 0, 10]],
    'p159-practice-43': [['민식', 0, 12]],
    'p159-practice-44': [['제기차기', 0, 14], ['윷놀이', 0, 14]]
  };
  /* 실력·심화: 문제의 수가 바뀌므로 문장과 풀이에서 구한다 */
  const snow = ({ lines }) => {
    const out = [];
    lines.join(' ').split(/(?<=니다\.)\s*/u).forEach(x => { const m = x.match(/(\d+월)/u), v = [...x.matchAll(/=\s*(\d+)/g)].pop(); if (m && v) out.push([m[1], /오지 않은 날(수)?은/u.test(x) ? 1 : 0, +v[1]]); });
    return out.length === 2 ? out : null;
  };
  const RULES = {
    's-t8': ({ g, text }) => {
      const m = text.match(/(남자|여자)[^.?]*?(남자|여자)[^.?]*?(\d+)명 더 (많|적)/u); if (!m) return null;
      const keys = g.texts.filter(t => t.x < g.base && /^[가-라]$/u.test(t.s)).map(t => t.s), out = [];
      for (const s of [0, 1]) for (const key of keys) if (!g.bars.some(b => b.key === key && b.s === s)) out.push([key, s]);
      if (out.length !== 1) return null;
      const [key, s] = out[0], sum = k => g.bars.filter(b => b.s === k).reduce((a, b) => a + b.v, 0);
      const diff = (m[4] === '많' ? 1 : -1) * +m[3], bigger = m[1] === '남자' ? 0 : 1;   // bigger 계열의 합 = 다른 계열의 합 + diff
      return [[key, s, (s === bigger ? sum(1 - s) + diff : sum(1 - s) - diff) - sum(s)]];
    },
    's-t12': ({ g, lines }) => { const key = ['0', '1', '2', '3'].find(i => !g.bars.some(b => b.key === i)), v = at(/÷\s*\d+\s*=\s*(\d+)/, lines.join(' ')); return key !== undefined && v ? [[key, 0, v]] : null; },
    's-t14': ({ g, text }) => {
      const keys = ['가', '나', '다', '라'].filter(k => !g.bars.some(b => b.key === k)), total = at(/모두 (\d+)[가-힣]+이/u, text);
      return keys.length === 1 && total ? [[keys[0], 0, total - g.bars.reduce((a, b) => a + b.v, 0)]] : null;
    },
    's-t19': ({ g, text, lines }) => {
      const keys = g.texts.filter(t => t.y > g.base && /(빵|바게트)$/u.test(t.s)).map(t => t.s).filter(k => !g.bars.some(b => b.key === k)), total = at(/모두 (\d+)개/u, text);
      const m = text.match(/([가-힣]+)[은는] ([가-힣]+)보다 (\d+)개 더/u);
      if (keys.length !== 2 || !total || !m || !keys.includes(m[1]) || !keys.includes(m[2])) return null;
      const d = +m[3], small = (total - g.bars.reduce((a, b) => a + b.v, 0) - d) / 2;
      const i = lines.findIndex(x => has([x], small)); if (i < 0) return null;
      if (!has(lines, small + d)) lines.splice(i + 1, 0, `${m[1]}은 ${small} + ${d} = ${small + d}(개)입니다.`);
      return [[m[2], 0, small], [m[1], 0, small + d]];
    },
    's-t22': ({ g, ans }) => {
      const first = g.texts.filter(t => t.y > g.base), row = first.filter(t => g.bars.some(b => b.key === t.s));
      const empty = row.length ? first.filter(t => Math.abs(t.y - row[0].y) < 3 && !g.bars.some(b => b.key === t.s) && !/색깔|학생/u.test(t.s)) : [];
      return empty.length === 1 ? [[empty[0].s, 0, ans]] : null;
    },
    's-t16': snow,
    's-t18': ({ g, ans }) => { const cut = g.bars.filter(g.torn); return cut.length === 1 && cut[0].v === ans ? [[cut[0].key, 0, ans]] : null; },
    'h-t2-2': ({ text, ans }) => { const m = text.match(/(\d+월) 부분이/u); return m ? [[m[1], 0, ans]] : null; },
    'h-t2-3': ({ lines }) => {
      const v = [...nums(lines.join(' ')).matchAll(/=\s*(\d+)\(명\)/g)].map(m => +m[1]);
      return v.length >= 2 ? [['2반', 0, v[0]], ['3반', 1, v[1]]] : null;
    },
    'h-t2-11': ({ lines }) => {
      const sum = nums(lines.join(' ')).match(/(\d+)\s*\+\s*(\d+)\s*\+\s*(\d+)\s*\+\s*(\d+)\s*\+\s*(\d+)\s*=/);
      return sum ? [['한라산', 0, +sum[1]], ['설악산', 0, +sum[2]], ['북한산', 0, +sum[4]]] : null;
    }
  };

  const build = id => ({ question, prompt, ans }) => {
    prompt.querySelectorAll('[data-board-target]').forEach(n => n.removeAttribute('data-board-target'));
    const graphs = graphsOf(prompt);
    const lines = sentences(question.solution); if (!lines.length) return null;
    const text = (() => { const c = prompt.cloneNode(true); c.querySelectorAll('svg,.ad-question-marks').forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); })();

    /* 1. 빈 막대·찢어진 막대 */
    const extra = [], tickAdds = [];
    const add = (svg, g, b, v) => { if (!extra.some(e => e.svg === svg && sameSlot(g, e.box, b))) extra.push({ svg, g, box: b, v }); };
    const solved = document.createElement('template'); solved.innerHTML = String(question.answerVisual || '') + String(question.solution || '');
    graphsOf(solved.content).forEach(a => {
      /* 같은 크기·같은 눈금 글자의 그림에 겹쳐 그린다(빈 그래프 포함) */
      /* 답 그림은 높이가 다르거나 값 글자가 더 있을 수 있다: 너비가 같고 눈금 글자를 모두 담고 같은 막대가 있으면 같은 그래프 */
      const wide = x => x.viewBox.split(' ')[2], marks = a.ticks.split(',');
      let g = a.tagged
        ? graphs.find(x => x.tagged && wide(x) === wide(a) && x.ticks.split(',').every(t => marks.includes(t)) && a.bars.some(b => x.bars.some(c => c.key === b.key && c.s === b.s && c.v === b.v)))
        : graphs.find(x => x.viewBox === a.viewBox && x.ticks === a.ticks && (!x.zero || Math.abs(a.zero.x - x.zero.x) < 2));
      if (!g) {
        const svg = [...prompt.querySelectorAll('svg')].find(s => {
          if (viewBoxOf(s) !== a.viewBox) return false;
          const existing = textsOf(s);
          return ticksOf(existing) === a.ticks || (a.zero && existing.some(t => t.s === '0' && Math.abs(t.x - a.zero.x) < 2 && Math.abs(t.y - a.zero.y) < 2));
        });
        if (svg) g = { svg, bars: [], horizontal: a.horizontal };
      }
      let dx = 0, dy = 0;
      const pair = g && a.tagged && a.bars.map(b => [b, g.bars.find(x => x.key === b.key && x.s === b.s && x.v === b.v)]).find(x => x[1]);
      if (pair) { dx = pair[1].x - pair[0].x; dy = g.horizontal ? pair[1].y - pair[0].y : pair[1].y + pair[1].h - pair[0].y - pair[0].h; }
      if (!g && a.zero) {   // 답 그림이 오른쪽 빈 그래프만 따로 그린 경우: 눈금 0 의 자리를 맞춘다
        const need = a.ticks.split(',');
        for (const svg of prompt.querySelectorAll('svg')) {
          const texts = textsOf(svg); if (!need.every(v => texts.some(t => t.s === v))) continue;
          const empty = texts.filter(t => t.s === '0' && !graphs.some(x => x.svg === svg && x.zero && Math.abs(x.zero.x - t.x) < 2)).pop();
          if (empty) { dx = empty.x - a.zero.x; dy = empty.y - a.zero.y; g = { svg, bars: [], horizontal: a.horizontal }; break; }
        }
      }
      if (!g) return;
      a.texts.filter(t => /^\d+$/u.test(t.s) && !g.texts?.some(x => x.s === t.s && Math.abs(x.x - (t.x + dx)) < 2 && Math.abs(x.y - (t.y + dy)) < 2))
        .forEach(t => tickAdds.push({ svg: g.svg, x: t.x + dx, y: t.y + dy, text: t.s }));
      a.bars.map(b => ({ ...b, x: b.x + dx, y: b.y + dy })).filter(b => !g.bars.some(x => sameSlot(g, x, b) && Math.abs(g.horizontal ? x.w - b.w : x.h - b.h) < 1)).forEach(b => add(g.svg, dx || dy ? { ...a, width: g.width || a.width, top: a.top + dy } : a, b, b.v));
    });
    const sil = id.match(/^4-1s-u5-(t\d+)$/), high = id.match(/^4-1-u5-(t[\d-]+)$/), book = id.match(/^4-1i-u5-(.+)$/);
    const rule = sil ? RULES[`s-${sil[1]}`] : high ? RULES[`h-${high[1]}`] : null;
    const fixed = book ? FIXED[book[1]] : null;
    if (!extra.length && (rule || fixed)) {
      const g = graphs[0]; if (!g) return null;
      const list = fixed || rule({ g, text, lines, ans });
      if (!list) return null;
      for (const [key, s, v] of list) {
        const b = slot(g, key, s, v);
        if (!b || !(v > 0) || !(fixed || has(lines, v) || has([question.answer], v))) return null;
        add(g.svg, g, b, v);
      }
    }

    /* 2. 보이는 막대의 값(채워 그릴 자리·찢겨 가려진 막대는 적지 않는다) */
    const seen = [];
    graphs.forEach(g => g.bars.forEach(b => { if (!g.torn(b) && !extra.some(e => e.svg === g.svg && sameSlot(g, e.box, b))) seen.push({ g, b }); }));
    if (!seen.length && !extra.length) return null;
    const svgs = [...prompt.querySelectorAll('svg')];
    const used = svgs.filter(s => seen.some(x => x.g.svg === s) || extra.some(e => e.svg === s) || tickAdds.some(e => e.svg === s));
    const ops = lines.map(() => []);
    const put = (i, svg, list) => ops[Math.max(0, Math.min(i, lines.length - 1))].push(...list.map(o => ({ ...o, on: used.indexOf(svg) })));

    const quiz = (sil && sil[1] === 't21') || (book && book[1] === 'p71-mission-2');
    if (quiz && seen.length) {   // 막대 하나가 맞힌 수 또는 틀린 수: 칠한 모양으로 구분하고 나머지는 전체에서 뺀다
      const total = at(/(\d+)개의 (?:퀴즈 )?문제/u, text) || 10;
      const look = el => `${el.getAttribute('fill')}|${el.getAttribute('style')}`;
      const key = seen[0].g.svg.querySelector('rect[data-bar="legend"]') || seen[0].b.el;
      seen.forEach(({ g, b }) => {
        const right = look(b.el) === look(key);
        put(0, g.svg, [labelOf(g, b, `${right ? '맞힘' : '틀림'} ${b.v}`, B)]);
        put(1, g.svg, [labelOf(g, b, `${right ? '틀림' : '맞힘'} ${total - b.v}`, G, g.tagged ? 14 : 11)]);
      });
    } else seen.forEach(({ g, b }) => put(0, g.svg, [labelOf(g, b, barText(g, b.v), B)]));

    const counted = seen.filter(x => x.g.cellsOnly);
    if (counted.length) {   // 눈금 한 칸의 크기를 풀이에서 찾은 뒤 실제 수를 위에 덧쓴다
      const i = lines.findIndex(x => /한 칸은[^.]*?\d/u.test(nums(x)));
      const u = i >= 0 ? at(/한 칸은[^.]*?=\s*(\d+)/u, lines[i]) || at(/한 칸은\s*(\d+)/u, lines[i]) : null;
      const word = i >= 0 ? (nums(lines[i]).match(/=\s*\d+\s*\(([^)]+)\)/u) || nums(lines[i]).match(/한 칸은[^.]*?\d+\s*(명|번|개|마리|권)/u) || [])[1] || counted[0].g.unit : '';
      if (u) counted.forEach(({ g, b }) => put(i, g.svg, [labelOf(g, b, `${b.v * u}${word}`, G, g.tagged ? 14 : 11)]));
    }

    extra.forEach(e => { let i = id === '4-1i-u5-p71-mission-6' ? lines.length - 1 : lines.findIndex((x, k) => k > 0 && has([x], e.v)); if (i < 0) i = lines.length - 1; put(i, e.svg, barOps(e.g, e.box, e.v)); });
    tickAdds.forEach(e => { const i = Math.max(0, lines.findIndex(x => /눈금/u.test(x))); put(i, e.svg, [{ k: 't', c: [e.x, e.y - 2], s: e.text, col: R, size: 6.5 }]); });
    used.forEach(s => s.setAttribute('data-board-target', ''));

    const asked = (text.match(/[^.?]*[?]|[^.]*(?:하여라|하세요|구하시오)\.?/gu) || []).pop() || '';
    return { given: ['막대그래프의 눈금과 막대'], ask: asked.trim().slice(0, 40), steps: lines.map((say, i) => st(say, '', ops[i], [], '')), answerStep: { ops: [], hl: [] }, ...(extra.length ? { answerInPrompt: true, boardAnswer: '' } : {}) };
  };

  /* 4-1 5단원(실력 4-1s, 일품 4-1i, 심화 4-1)의 막대그래프 문항 */
  SPECS.fallback = typeId => (/^4-1[is]?-u5-/.test(typeId) ? build(typeId) : null);
})(window);
