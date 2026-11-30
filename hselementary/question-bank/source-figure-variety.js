// 2026-12-01 원장님 제안: 비슷한 문항(원문이 아닌 문항)은 그림의 기준을 바꿔(돌리기·뒤집기) 문항을 다양하게 한다.
// - 원문 문항(고정 3문항의 첫 문항, sourceExact)은 그대로 둔다.
// - 그림 전체를 돌리거나 뒤집되, 글자는 언제나 똑바로(글자 자리만 따라 움직이고 글자 모양은 돌리지 않음).
// - 문제·풀이 글에 방향 말이 있으면 그 방향을 바꾸는 변형은 쓰지 않는다:
//   왼쪽·오른쪽 → 좌우가 바뀌는 변형 금지, 위쪽·아래쪽·윗변·아랫변 → 위아래가 바뀌는 변형 금지,
//   가로·세로·수평 → 90° 돌리기 금지, 시계 방향 → 뒤집기 금지.
// - 같은 문항의 답 그림(같은 viewBox의 그림)에도 같은 변형을 해 문제와 풀이가 어긋나지 않게 한다.
// 시범 범위: 4-2 삼각형(2단원)·사각형(4단원), 심화·실력.
(function (root) {
  "use strict";
  const generators = root.HSE_GENERATORS;
  if (!generators || typeof generators.generate !== "function" || typeof root.DOMParser !== "function") return;

  const SCOPE = /^4-2s?-u[24]-/;
  const WORDS = {
    leftRight: /(왼쪽|오른쪽)/,
    upDown: /(위쪽|아래쪽|윗변|아랫변|위로|아래로)/,
    axes: /(가로|세로|수평)/,
    clock: /시계/
  };
  // [이름, 선형 부분(a,b,c,d), 좌우 바뀜, 위아래 바뀜, 90° 돌림, 뒤집힘]
  const TRANSFORMS = [
    { name: "flipH", m: [-1, 0, 0, 1], leftRight: true, upDown: false, quarter: false, mirror: true },
    { name: "flipV", m: [1, 0, 0, -1], leftRight: false, upDown: true, quarter: false, mirror: true },
    { name: "rot180", m: [-1, 0, 0, -1], leftRight: true, upDown: true, quarter: false, mirror: false },
    { name: "rot90", m: [0, 1, -1, 0], leftRight: true, upDown: true, quarter: true, mirror: false },
    { name: "rot270", m: [0, -1, 1, 0], leftRight: true, upDown: true, quarter: true, mirror: false }
  ];

  const plain = html => String(html || "").replace(/<[^>]+>/g, " ");
  const hash = text => { let h = 2166136261; for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  function allowedTransforms(text) {
    return TRANSFORMS.filter(t =>
      !(WORDS.leftRight.test(text) && t.leftRight)
      && !(WORDS.upDown.test(text) && t.upDown)
      && !(WORDS.axes.test(text) && t.quarter)
      && !(WORDS.clock.test(text) && t.mirror));
  }

  function parseViewBox(svg) {
    const parts = String(svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    return parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0 ? parts : null;
  }

  // 원래 viewBox(x0,y0,w,h)를 변형한 그림이 들어갈 새 viewBox와 전체 행렬
  function placement(transform, [x0, y0, w, h]) {
    switch (transform.name) {
      case "flipH": return { box: [x0, y0, w, h], e: 2 * x0 + w, f: 0 };
      case "flipV": return { box: [x0, y0, w, h], e: 0, f: 2 * y0 + h };
      case "rot180": return { box: [x0, y0, w, h], e: 2 * x0 + w, f: 2 * y0 + h };
      case "rot90": return { box: [x0, y0, h, w], e: x0 + y0 + h, f: y0 - x0 };
      case "rot270": return { box: [x0, y0, h, w], e: x0 - y0, f: y0 + x0 + w };
      default: return null;
    }
  }

  const fmt = n => Number(n.toFixed(3)).toString();

  // 글자 자리(x,y)는 그림과 함께 움직이고, 글자 모양은 그 자리를 중심으로 되돌려 똑바로 둔다.
  function uprightText(text, transform) {
    const x = Number(text.getAttribute("x") || 0), y = Number(text.getAttribute("y") || 0);
    const [a, b, c, d] = transform.m;
    const det = a * d - b * c;
    const inv = [d / det, -b / det, -c / det, a / det];
    const before = text.getAttribute("transform") || "";
    text.setAttribute("transform", `translate(${fmt(x)} ${fmt(y)}) matrix(${inv.map(fmt).join(" ")} 0 0) translate(${fmt(-x)} ${fmt(-y)})${before ? " " + before : ""}`);
    // 좌우가 바뀌면 글자를 붙이는 쪽도 바꾼다(꼭짓점 바깥에 놓인 이름표가 도형 안으로 들어가지 않게).
    const anchor = text.getAttribute("text-anchor");
    if (transform.quarter && (anchor === "start" || anchor === "end")) text.setAttribute("text-anchor", "middle");
    else if (transform.leftRight && anchor === "start") text.setAttribute("text-anchor", "end");
    else if (transform.leftRight && anchor === "end") text.setAttribute("text-anchor", "start");
  }

  function transformSvg(svg, transform) {
    if (svg.querySelector("image, foreignObject")) return false;
    const box = parseViewBox(svg);
    if (!box) return false;
    const place = placement(transform, box);
    const [a, b, c, d] = transform.m;
    const doc = svg.ownerDocument;
    const group = doc.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("transform", `matrix(${[a, b, c, d, place.e, place.f].map(fmt).join(" ")})`);
    group.setAttribute("data-figure-variety", transform.name);
    const keep = new Set(["defs", "style", "title", "desc"]);
    for (const child of [...svg.childNodes]) {
      if (child.nodeType === 1 && keep.has(child.localName)) continue;
      group.appendChild(child);
    }
    svg.appendChild(group);
    group.querySelectorAll("text").forEach(text => { if (!text.parentElement.closest("text")) uprightText(text, transform); });
    svg.setAttribute("viewBox", place.box.map(fmt).join(" "));
    if (transform.quarter) {
      // 가로세로가 바뀌므로 그림 고유의 width/height 비율 속성은 맞춰 바꾼다.
      const width = svg.getAttribute("width"), height = svg.getAttribute("height");
      if (width && height) { svg.setAttribute("width", height); svg.setAttribute("height", width); }
      const style = svg.getAttribute("style");
      if (style && /aspect-ratio/.test(style)) svg.setAttribute("style", style.replace(/aspect-ratio\s*:\s*([\d.]+)\s*\/\s*([\d.]+)/, (_, w, h) => `aspect-ratio:${h}/${w}`));
    }
    svg.setAttribute("data-figure-variety", transform.name);
    return true;
  }

  function applyToMarkup(markup, transform, onlyViewBoxes) {
    const html = String(markup || "");
    if (!html.includes("<svg")) return { html, boxes: [] };
    const doc = new root.DOMParser().parseFromString(`<div id="v">${html}</div>`, "text/html");
    const holder = doc.getElementById("v");
    const boxes = [];
    let changed = false;
    holder.querySelectorAll("svg").forEach(svg => {
      if (svg.parentElement && svg.parentElement.closest("svg")) return;
      const viewBox = svg.getAttribute("viewBox");
      if (onlyViewBoxes && !onlyViewBoxes.includes(viewBox)) return;
      if (transformSvg(svg, transform)) { boxes.push(viewBox); changed = true; }
    });
    return { html: changed ? holder.innerHTML : html, boxes };
  }

  // 변형한 그림을 실제 한 단 너비(330px)로 그려 보아 글자가 그림 밖으로 나가거나 서로 겹치면 그 변형은 쓰지 않는다.
  function textProblems(markup) {
    const body = root.document && root.document.body;
    if (!body) return 0;
    const probe = root.document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:absolute;left:-10000px;top:0;width:330px;visibility:hidden;pointer-events:none";
    probe.className = "question-item";
    probe.innerHTML = `<div class="question-prompt">${markup}</div>`;
    body.appendChild(probe);
    let count = 0;
    try {
      for (const svg of probe.querySelectorAll("svg")) {
        if (svg.parentElement && svg.parentElement.closest("svg")) continue;
        const frame = svg.getBoundingClientRect();
        const boxes = [...svg.querySelectorAll("text")].filter(node => node.textContent.trim()).map(node => node.getBoundingClientRect()).filter(box => box.width);
        for (const box of boxes) if (box.left < frame.left - 1 || box.right > frame.right + 1 || box.top < frame.top - 1 || box.bottom > frame.bottom + 1) count += 1;
        for (let i = 0; i < boxes.length; i += 1) for (let j = i + 1; j < boxes.length; j += 1) {
          const a = boxes[i], b = boxes[j];
          if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1.5 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1.5) count += 1;
        }
      }
    } finally {
      probe.remove();
    }
    return count;
  }

  function vary(type, question, seed, difficulty, variant) {
    if (!question || typeof question !== "object") return question;
    if (question.sourceExact === true) return question;
    if (type.generationMode === "fixed-verified-pool" && Number(question.verifiedPoolIndex ?? variant) === 0) return question;
    const words = `${plain(question.prompt)} ${plain(question.solution)} ${plain(question.answer)}`;
    const options = allowedTransforms(words);
    if (!options.length) return question;
    // 문항마다 정해진 순서로 허용된 변형을 차례로 시도해, 원래 그림보다 글자 문제가 늘지 않는 첫 변형을 쓴다.
    const start = hash(`${type.id}|${seed}|${difficulty}|${variant}|${question.verifiedPoolIndex ?? ""}`) % options.length;
    const baseline = textProblems(question.prompt);
    for (let step = 0; step < options.length; step += 1) {
      const transform = options[(start + step) % options.length];
      const prompt = applyToMarkup(question.prompt, transform, null);
      if (!prompt.boxes.length) return question;
      if (textProblems(prompt.html) > baseline) continue;
      const next = { ...question, prompt: prompt.html, figureVariety: transform.name };
      if (question.answerVisual) next.answerVisual = applyToMarkup(question.answerVisual, transform, prompt.boxes).html;
      return next;
    }
    return question;
  }

  const previousGenerate = generators.generate.bind(generators);
  generators.generate = function (type, rank, difficulty, seed, variant) {
    const result = previousGenerate(type, rank, difficulty, seed, variant);
    if (!type || !SCOPE.test(String(type.id || ""))) return result;
    try {
      return Array.isArray(result) ? result.map(item => vary(type, item, seed, difficulty, variant)) : vary(type, result, seed, difficulty, variant);
    } catch (error) {
      return result;
    }
  };
  root.HSE_FIGURE_VARIETY = { scope: SCOPE, transforms: TRANSFORMS.map(t => t.name), allowedTransforms };
})(typeof window !== "undefined" ? window : globalThis);
