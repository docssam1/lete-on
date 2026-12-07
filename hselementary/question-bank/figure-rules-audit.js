/* 문항 그림 표기 규칙 검사기 (문제은행 화면 안에서 실행)
   기준: GEOMETRY_VALIDATION.md · 스킬 gfield-textbook-design 2·4-3절 · gfield-question-bank-build 6~8절.
   검사 항목
     T  글자 테두리: <text>에 stroke가 걸려 글자가 굵게 번진다(svg 맨 위 stroke 등)
     F  짙은 채움: 가로·세로 12px을 넘는 도형이 검게(또는 짙게) 칠해졌다
     O  글자-선 겹침: 글자 상자 안으로 선·호가 지나간다
     S  빗금 분수: 그림 글자에 3/4 처럼 쓴 분수 (쌓은 분수만 허용)
     H  빗금 분수(본문): 렌더 뒤에도 본문에 3/4 가 남았다
     R  뒤집힌 각호: 호의 중심이 꼭짓점이 아니라 현 너머에 있다(호가 꼭짓점 쪽으로 휜다)
     N  호 끝이 변에서 떨어지거나 변 밖으로 나감(각호는 꼭짓점에서 두 변을 정확히 잇는다)
     C  같은 꼭짓점에 반지름이 거의 같은 호가 겹쳐 그려짐
     A  각 표시: data-angle이 있는 그림에서 숫자가 그 각의 부채꼴 안이 아님
   사용(문제은행 화면 콘솔 또는 javascript_tool):
     await (await fetch('./figure-rules-audit.js')).text() 를 eval 한 뒤
     const result = HSE_FIGURE_RULES_AUDIT.run({ prefix: '4-1i-' })   // 실력 '4-1s-' 등 id 앞부분;
     HSE_FIGURE_RULES_AUDIT.summary(result)
   예외 목록(EXCEPTIONS)에는 원본 교재가 실제로 그런 경우만, 이유와 함께 넣는다. */
(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const EXCEPTIONS = {
    /* "유형 id": { O: "이유" } 처럼 적는다 */
    "4-1i-u2-p107-practice-13": { N: "시계 바늘이 도는 방향을 나타내는 원호 화살표(각호가 아님)" },
    "4-1i-u4-p140-practice-20": { N: "글자 표의 둥근 모서리 테두리(각호가 아님)" },
    "4-1i-u2-p106-practice-4": { F: "문제의 「보기」 이름표(검은 바탕 흰 글자)" },
    "4-1i-u4-p64-exploration-6": { F: "문제의 대상인 검은 돌" },
    "4-1i-u5-p71-mission-6": { O: "표 머리칸의 대각선(동전 종류/개수 구분선)" },
    "4-1i-u6-p160-practice-1": { N: "고리 모양으로 칠한 원 무늬의 호(각호가 아님)", C: "바깥 원과 안쪽 원의 호(각호가 아님)" },
    "4-1i-u6-p85-mission-3": { O: "점선 화살표가 지나는 수를 흰 테두리로 끊어 보이게 한 그림(수 사이 간격상 비켜 그릴 수 없음)" },
    "4-1i-u2-p107-practice-12": { O: "관람차 칸 번호는 원 안의 글자이고 살대는 원 가장자리에서 끝남(검사기 오탐)" },
    /* 실력 4-1: 원본에 실제로 있는 검은 칸·검은 돌·짙은 막대(작업 보고 2026-12-07, 원본 대조는 사람 확인 권장) */
    "4-1s-u4-t16": { F: "무늬 그림의 검은 마름모·삼각형(원본 그대로)" },
    "4-1s-u4-t18": { F: "무늬 그림의 검은 마름모·삼각형(원본 그대로)" },
    "4-1s-u4-t29": { F: "창살 무늬의 검은 바탕(원본 그대로)" },
    "4-1s-u4-t39": { F: "바둑판의 검은 돌" },
    "4-1s-u4-practice-80-original": { F: "검은색 바둑돌의 개수를 묻는 문제라 검게 칠한 바둑돌이 원본 내용임(원본 스캔도 같음)" },
    "4-1i-u4-p138-practice-2": { F: "모양 밀기 화살표(검은 블록 화살표, 원본 그대로)" },
    "4-1i-u4-p138-practice-3": { F: "모양 밀기 화살표(원본 그대로)" },
    "4-1i-u4-p138-practice-7": { F: "검은 모양 조각(원본 그대로)" },
    "4-1i-u4-p138-practice-8": { F: "모양 밀기 화살표(원본 그대로)" },
    "4-1i-u4-p139-practice-9": { F: "모양 조각·화살표(원본 그대로)" },
    "4-1i-u4-p139-practice-16": { F: "지도 기호의 검은 그림(원본 그대로)" },
    "4-1i-u4-p140-practice-21": { F: "뒤집기 화살표(원본 그대로)" },
    "4-1i-u4-p140-practice-24": { F: "뒤집기 화살표(원본 그대로)" },
    "4-1i-u4-p141-practice-31": { F: "검은 모양 조각(원본 그대로)" },
    "4-1i-u4-p142-practice-33": { F: "검은 모양 조각(원본 그대로)" },
    "4-1i-u4-p142-practice-38": { F: "검은 모양 조각(원본 그대로)" },
    "4-1i-u4-p142-practice-40": { F: "돌리기 화살표(원본 그대로)" },
    "4-1i-u4-p143-practice-41": { F: "돌리기 화살표(원본 그대로)" },
    "4-1i-u4-p143-practice-45": { F: "방향 화살표(원본 그대로)" },
    "4-1i-u4-p143-practice-46": { F: "규칙 화살표·모양(원본 그대로)" },
    "4-1i-u4-p144-practice-50": { F: "검은 무늬 모양 표(원본 그대로)" },
    "4-1i-u4-p145-practice-63": { F: "검은 ♠ 모양(원본 그대로)" },
    "4-1i-u4-p141-practice-30": { F: "검은 모양 조각(원본 그대로)", O: "「보기」 이름표가 상자 테두리에 걸쳐 있음(원본 그대로)" },
    "4-1i-u4-p146-practice-68": { F: "규칙 화살표(원본 그대로)", O: "「보기」 이름표가 상자 테두리에 걸쳐 있음(원본 그대로)" },
    "4-1i-u4-p148-practice-86": { C: "원이 칸 경계에 걸쳐 반원으로 갈라지는 무늬(원본 그대로)" },
    "4-1s-u5-t8": { F: "막대그래프의 짙은 막대(범례)", O: "그리지 못한 막대 자리의 ? 표시가 막대그래프 눈금선 위에 놓임(원본 표기)" },
    "4-1s-u5-t16": { F: "막대그래프의 짙은 막대", O: "찢어진 7월 칸의 「찢어짐」 글자가 눈금선 위에 놓임(원본 표기)" },
    "4-1s-u5-t9": { O: "표 머리칸의 대각선(동전 종류/개수 구분선)" },
    "4-1s-u6-t15": { F: "규칙 그림의 검은 칸" },
    "4-1s-u6-t22": { F: "규칙 그림의 검은 칸" },
    "4-1s-u6-t47": { F: "바둑돌 배열의 검은 돌" },
    "4-1s-u6-t49": { F: "바둑돌 배열의 검은 돌" },
    "4-1s-u6-t52": { F: "바둑돌 배열의 검은 돌" }
  };

  function luminance(color) {
    const m = String(color).match(/rgba?\(([^)]+)\)/);
    if (!m) return 1;
    const [r, g, b, a = 1] = m[1].split(",").map(Number);
    return a === 0 ? 1 : (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  function shapeBox(element) { const r = element.getBoundingClientRect(); return { w: r.width, h: r.height }; }

  /* svg 안의 곧은 선분과 원호를 좌표로 읽는다(transform 없는 그림 기준) */
  function readGeometry(svg) {
    const segments = [], arcs = [];
    const seg = (a, b) => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01) segments.push({ a, b }); };
    svg.querySelectorAll("line").forEach(el => seg([+el.getAttribute("x1"), +el.getAttribute("y1")], [+el.getAttribute("x2"), +el.getAttribute("y2")]));
    svg.querySelectorAll("polygon,polyline").forEach(el => {
      const n = (el.getAttribute("points") || "").trim().split(/[\s,]+/).map(Number), pts = [];
      for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]);
      pts.forEach((p, i) => { if (i) seg(pts[i - 1], p); });
      if (el.tagName.toLowerCase() === "polygon" && pts.length > 2) seg(pts[pts.length - 1], pts[0]);
    });
    svg.querySelectorAll("rect").forEach(el => {
      const x = +el.getAttribute("x") || 0, y = +el.getAttribute("y") || 0, w = +el.getAttribute("width"), h = +el.getAttribute("height");
      if (w > 0 && h > 0) { seg([x, y], [x + w, y]); seg([x + w, y], [x + w, y + h]); seg([x + w, y + h], [x, y + h]); seg([x, y + h], [x, y]); }
    });
    svg.querySelectorAll("path").forEach(el => {
      if (el.closest("defs,clipPath,mask,pattern")) return;
      const tokens = (el.getAttribute("d") || "").match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
      let i = 0, cur = [0, 0], start = [0, 0], cmd = "";
      const num = () => Number(tokens[i++]);
      while (i < tokens.length) {
        if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
        const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
        if (C === "M") { const p = [num(), num()]; cur = rel ? [cur[0] + p[0], cur[1] + p[1]] : p; start = cur; cmd = rel ? "l" : "L"; }
        else if (C === "L") { const p = [num(), num()], to = rel ? [cur[0] + p[0], cur[1] + p[1]] : p; seg(cur, to); cur = to; }
        else if (C === "H") { const v = num(), to = [rel ? cur[0] + v : v, cur[1]]; seg(cur, to); cur = to; }
        else if (C === "V") { const v = num(), to = [cur[0], rel ? cur[1] + v : v]; seg(cur, to); cur = to; }
        else if (C === "Z") { seg(cur, start); cur = start; }
        else if (C === "A") {
          const rx = num(), ry = num(); num(); const large = num(), sweep = num(), p = [num(), num()], to = rel ? [cur[0] + p[0], cur[1] + p[1]] : p;
          if (Math.abs(rx - ry) < 0.01) arcs.push({ p1: cur, p2: to, r: rx, large, sweep });
          cur = to;
        } else if (C === "Q") { num(); num(); const p = [num(), num()]; cur = rel ? [cur[0] + p[0], cur[1] + p[1]] : p; }
        else if (C === "C") { num(); num(); num(); num(); const p = [num(), num()]; cur = rel ? [cur[0] + p[0], cur[1] + p[1]] : p; }
        else { i += 1; }
      }
    });
    return { segments, arcs };
  }
  function arcCenter(arc, sweep) {
    const [x1, y1] = arc.p1, [x2, y2] = arc.p2, d = Math.hypot(x2 - x1, y2 - y1);
    if (!d) return null;
    const r = Math.max(arc.r, d / 2), h = Math.sqrt(Math.max(0, r * r - d * d / 4));
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ux = -(y2 - y1) / d, uy = (x2 - x1) / d;
    const sign = (arc.large ? 1 : 0) === (sweep ? 1 : 0) ? -1 : 1;
    return [mx + sign * h * ux, my + sign * h * uy];
  }

  function checkSvg(svg) {
    const found = [];
    const style = element => getComputedStyle(element);
    /* T: 글자 테두리 */
    const texts = [...svg.querySelectorAll("text")].filter(t => (t.textContent || "").trim());
    const stroked = texts.filter(t => { const s = style(t); return s.stroke !== "none" && parseFloat(s.strokeWidth) > 0; });
    if (stroked.length) found.push({ code: "T", detail: `글자 ${stroked.length}개에 테두리(${stroked.slice(0, 3).map(t => t.textContent.trim()).join(", ")})` });
    /* F: 짙은 채움 */
    const dark = [...svg.querySelectorAll("path,polygon,rect,circle,ellipse,polyline")].filter(el => {
      if (el.closest("defs,clipPath,mask,pattern")) return false;
      const s = style(el);
      if (s.fill === "none" || parseFloat(s.fillOpacity) < 0.5 || parseFloat(s.opacity) < 0.5) return false;
      if (luminance(s.fill) > 0.35) return false;
      const box = shapeBox(el);
      if (!(box.w > 12 && box.h > 12)) return false;
      /* 선만 있는 path(M…L…)는 fill이 검정이어도 면적이 없어 칠해지지 않는다 → 윤곽을 훑어 넓이로 따진다 */
      if (el.tagName.toLowerCase() === "path" && typeof el.getTotalLength === "function") {
        try {
          const total = el.getTotalLength(), n = 80; let area = 0, prev = null, first = null;
          for (let i = 0; i <= n; i += 1) {
            const p = el.getPointAtLength(total * i / n);
            if (!first) first = p;
            if (prev) area += prev.x * p.y - p.x * prev.y;
            prev = p;
          }
          area += prev.x * first.y - first.x * prev.y;
          const bb = el.getBBox();
          if (Math.abs(area) / 2 < bb.width * bb.height * 0.04) return false;
        } catch { /* 넓이를 못 재면 그대로 둔다 */ }
      }
      return true;
    });
    if (dark.length) found.push({ code: "F", detail: `짙게 칠한 도형 ${dark.length}개` });
    /* S: 그림 글자의 빗금 분수 */
    const slash = texts.filter(t => /\d\s*\/\s*\d/.test(t.textContent));
    if (slash.length) found.push({ code: "S", detail: slash.slice(0, 3).map(t => t.textContent.trim()).join(", ") });
    /* O: 글자-선 겹침 */
    const lines = [...svg.querySelectorAll("line,path,polyline,polygon,rect,circle,ellipse")].filter(el => {
      if (el.closest("defs,clipPath,mask,pattern")) return false;
      const s = style(el);
      return s.stroke !== "none" && parseFloat(s.strokeWidth) > 0 && typeof el.getTotalLength === "function";
    });
    const overlaps = [];
    texts.forEach(text => {
      const r = text.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const box = { l: r.left + r.width * 0.12, r: r.right - r.width * 0.12, t: r.top + r.height * 0.22, b: r.bottom - r.height * 0.22 };
      let hits = 0;
      for (const el of lines) {
        if (hits >= 2) break;
        let length = 0;
        try { length = el.getTotalLength(); } catch { continue; }
        if (!length || !isFinite(length)) continue;
        const matrix = el.getScreenCTM();
        if (!matrix) continue;
        const step = Math.max(0.8, length / 400);
        for (let at = 0; at <= length; at += step) {
          const p = el.getPointAtLength(at);
          const x = matrix.a * p.x + matrix.c * p.y + matrix.e, y = matrix.b * p.x + matrix.d * p.y + matrix.f;
          if (x > box.l && x < box.r && y > box.t && y < box.b) { hits += 1; if (hits >= 2) break; }
        }
      }
      if (hits >= 2) overlaps.push(text.textContent.trim());
    });
    if (overlaps.length) found.push({ code: "O", detail: `글자와 선 겹침: ${[...new Set(overlaps)].slice(0, 4).join(", ")}` });
    /* R: 뒤집힌 각호 — 호의 중심이 꼭짓점이 아니라 반대쪽(현 너머)에 있다 */
    try {
      const { segments, arcs } = readGeometry(svg);
      const near = (p, s) => {
        const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], len2 = dx * dx + dy * dy;
        const t = len2 ? Math.max(0, Math.min(1, ((p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dy) / len2)) : 0;
        return Math.hypot(p[0] - s.a[0] - t * dx, p[1] - s.a[1] - t * dy);
      };
      const isVertex = (c, arc) => {
        const through = segments.filter(s => near(c, s) <= 1.6);
        if (!through.length) return false;
        return [arc.p1, arc.p2].every(p => through.some(s => near(p, s) <= 1.6));
      };
      let reversed = 0;
      arcs.forEach(arc => {
        if (arc.r > 70) return;
        const real = arcCenter(arc, arc.sweep), mirror = arcCenter(arc, arc.sweep ? 0 : 1);
        if (!real || !mirror) return;
        if (Math.hypot(real[0] - mirror[0], real[1] - mirror[1]) < 3) return; /* 반원은 구분할 수 없다 */
        if (!isVertex(real, arc) && isVertex(mirror, arc)) reversed += 1;
      });
      if (reversed) found.push({ code: "R", detail: `뒤집힌 각호 ${reversed}개` });
      /* N: 호 끝이 변에서 떨어졌거나 변 밖으로 나감 — 호는 꼭짓점에서 두 변 사이를 정확히 잇는다 */
      let detached = 0;
      const vertexArcs = [];
      arcs.forEach(arc => {
        if (arc.r > 70) return;
        const c = arcCenter(arc, arc.sweep); if (!c) return;
        const through = segments.filter(s => near(c, s) <= 1.6);
        if (!through.length) return; /* 중심이 선 위가 아니면 각호가 아닌 호(원·이음선 호) */
        const chord = Math.hypot(arc.p1[0] - arc.p2[0], arc.p1[1] - arc.p2[1]);
        if (chord < 0.2 * arc.r) return; /* 12° 안팎의 아주 짧은 호는 「같은 각」 표시 눈금 */
        const ang = p => Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI;
        const a1 = ang(arc.p1), a2 = ang(arc.p2), turn = (x, y) => ((y - x) % 360 + 360) % 360;
        const start = arc.sweep ? a1 : a2, span = arc.sweep ? turn(a1, a2) : turn(a2, a1);
        vertexArcs.push({ c, r: arc.r, start: ((start % 360) + 360) % 360, span, arc });
        if ([arc.p1, arc.p2].some(p => !through.some(s => near(p, s) <= 3))) detached += 1;
      });
      if (detached) found.push({ code: "N", detail: `호 끝이 변에 닿지 않음 ${detached}개` });
      /* C: 같은 꼭짓점에서 반지름이 거의 같은 호가 겹쳐 그려짐 */
      let stacked = 0;
      vertexArcs.forEach((a, i) => vertexArcs.slice(i + 1).forEach(b => {
        if (Math.hypot(a.c[0] - b.c[0], a.c[1] - b.c[1]) >= 1.2 || Math.abs(a.r - b.r) >= 3.2) return;
        const gap = ((b.start - a.start) % 360 + 360) % 360; /* b가 a보다 시계 방향으로 얼마 뒤에서 시작하나 */
        const overlap = (gap < a.span - 2) || (((a.start - b.start) % 360 + 360) % 360 < b.span - 2);
        if (overlap) stacked += 1;
      }));
      if (stacked) found.push({ code: "C", detail: `겹쳐 그린 호 ${stacked}쌍` });
    } catch { /* 경로를 못 읽으면 건너뜀 */ }
    /* A: 각 표시(data-angle) */
    svg.querySelectorAll("[data-angle]").forEach(mark => {
      try {
        const spec = JSON.parse(mark.getAttribute("data-angle"));
        const label = svg.querySelector(`[data-angle-label="${spec.id}"]`);
        if (!label || spec.out) return; /* out: 원본처럼 각 밖에 쓰고 이음선으로 이은 숫자 */
        const lr = label.getBoundingClientRect(), vr = svg.getBoundingClientRect();
        const scale = vr.width / (svg.viewBox.baseVal.width || vr.width);
        const cx = (lr.left + lr.width / 2 - vr.left) / scale - spec.vx, cy = (lr.top + lr.height / 2 - vr.top) / scale - spec.vy;
        const deg = ((Math.atan2(-cy, cx) * 180 / Math.PI) + 360) % 360;
        const from = ((spec.from % 360) + 360) % 360, span = ((spec.to - spec.from) % 360 + 360) % 360;
        const inside = ((deg - from) % 360 + 360) % 360 <= span;
        if (!inside) found.push({ code: "A", detail: `각 숫자 ${label.textContent.trim()}가 각 안쪽이 아님` });
      } catch { /* data-angle 형식이 아니면 건너뜀 */ }
    });
    return found;
  }

  function checkHtml(root) {
    const found = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const slash = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest("svg,script,style,.math-fraction")) continue;
      const m = node.nodeValue.match(/\d\s*\/\s*\d+/);
      if (m) slash.push(m[0]);
    }
    if (slash.length) found.push({ code: "H", detail: `본문 빗금 분수: ${slash.slice(0, 3).join(", ")}` });
    return found;
  }

  function collectTypes(curriculum, { prefix }) {
    const out = [];
    const seen = new Set();
    (function walk(o, depth) {
      if (!o || typeof o !== "object" || seen.has(o) || depth > 8) return;
      seen.add(o);
      if (typeof o.id === "string" && o.id.startsWith(prefix) && ("verifiedVariantCount" in o)) out.push(o);
      for (const key in o) walk(o[key], depth + 1);
    })(curriculum, 0);
    return out;
  }

  function run({ prefix = "4-1i-", unit = null, maxVariants = 12 } = {}) {
    const generators = window.HSE_GENERATORS, curriculum = window.HSE_CURRICULUM, render = window.HSE_MATH_RENDER?.render || (x => x);
    const types = collectTypes(curriculum, { prefix }).filter(t => !unit || new RegExp(`-u${unit}-`).test(t.id));
    const host = document.createElement("div");
    host.style.cssText = "position:absolute;left:0;top:0;width:900px;visibility:hidden;pointer-events:none";
    document.body.appendChild(host);
    const results = [];
    try {
      types.forEach(type => {
        const count = Math.min(Math.max(type.verifiedVariantCount || 1, 1), maxVariants);
        for (let index = 0; index < count; index += 1) {
          let q;
          try { q = generators.generate(type, 1, 0, 1, index); } catch (error) { results.push({ id: type.id, variant: index, found: [{ code: "E", detail: `생성 오류 ${error.message}` }] }); continue; }
          if (!q) continue;
          [["문제", q.prompt], ["정답그림", q.answerVisual]].forEach(([where, markup]) => {
            if (!markup) return;
            host.innerHTML = `<article class="question-item"><div class="question-prompt">${render(markup)}</div></article>`;
            const found = [];
            host.querySelectorAll("svg").forEach(svg => found.push(...checkSvg(svg)));
            if (where === "문제") found.push(...checkHtml(host));
            const allowed = EXCEPTIONS[type.id] || {};
            const kept = found.filter(item => !allowed[item.code]);
            if (kept.length) results.push({ id: type.id, variant: index, where, found: kept });
          });
        }
      });
    } finally { host.remove(); }
    return { total: types.length, results };
  }

  function summary({ total, results }) {
    const byCode = {}, byType = {}, byUnit = {};
    results.forEach(r => r.found.forEach(f => {
      byCode[f.code] = (byCode[f.code] || 0) + 1;
      (byType[r.id] = byType[r.id] || new Set()).add(f.code);
    }));
    Object.entries(byType).forEach(([id, codes]) => { const u = id.match(/-u(\d)-/)?.[1] || "?"; byUnit[u] = (byUnit[u] || 0) + 1; });
    return { 검사유형: total, 위반유형: Object.keys(byType).length, 위반별: byCode, 단원별유형: byUnit, 유형목록: Object.fromEntries(Object.entries(byType).map(([id, codes]) => [id, [...codes].join("")])) };
  }

  window.HSE_FIGURE_RULES_AUDIT = { run, summary, checkSvg, EXCEPTIONS };
})();
