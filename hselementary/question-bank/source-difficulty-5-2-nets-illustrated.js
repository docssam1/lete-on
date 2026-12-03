// 황소 초등 심화 5-2 직육면체. 네 문항씩의 고정 난이도 변형.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const times = (length, build) => Array.from({ length }, (_, i) => build(i));
  const circled = ["①", "②", "③", "④"];

  function register(suffix, build) {
    pools[`5-2-u5-${suffix}`] = { easy: times(4, i => build(i, false)), hard: times(4, i => build(i, true)) };
  }

  function item(text, diagram, answer, steps, choices = "", answerDiagram = "") {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${diagram}${choices}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>${answerDiagram}`
    };
  }

  const fmt = number => Number(number.toFixed(3));
  const point = p => p.map(fmt).join(",");
  const coord = p => p.join(",");
  const add = (a, b) => a.map((value, i) => value + b[i]);
  const mul = (a, scale) => a.map(value => value * scale);
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
  const vectors = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]];
  const rotations = vectors.flatMap(x => vectors.filter(y => dot(x, y) === 0).map(y => [x, y, cross(x, y)]));
  const turn = (p, rotation) => p.map((_, i) => rotation.reduce((s, row, j) => s + row[i] * p[j], 0));

  function svg(width, height, label, body) {
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,420px);height:auto;margin:0.4em auto"><g stroke="#222" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.1">${body}</g></svg>`;
  }

  const text = (x, y, value, size = 12) => `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="#222" stroke="none">${value}</text>`;
  const rect = (x, y, w, h, fill = "#fff") => `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${fill}"/>`;
  const poly = (points, fill) => `<polygon points="${points.map(point).join(" ")}" fill="${fill}"/>`;
  const line = (a, b, style = "") => `<path d="M${point(a)}L${point(b)}" fill="none" ${style}/>`;

  function dimensionX(x, y, width, label, low = false) {
    const offset = low ? 1 : -1;
    return line([x, y], [x + width, y], 'stroke-width=".7"')
      + line([x, y - 3], [x, y + 3], 'stroke-width=".7"')
      + line([x + width, y - 3], [x + width, y + 3], 'stroke-width=".7"')
      + text(x + width / 2, y + offset * 8, label, 10);
  }

  function dimensionY(x, y, height, label) {
    return line([x, y], [x, y + height], 'stroke-width=".7"')
      + line([x - 3, y], [x + 3, y], 'stroke-width=".7"')
      + line([x - 3, y + height], [x + 3, y + height], 'stroke-width=".7"')
      + text(x - 16, y + height / 2, label, 10);
  }

  function paperLengths(a, b, h, hard) {
    const depth = hard ? b : a;
    return { width: 2 * (a + b), height: h + 2 * depth, depth };
  }

  function paperDiagram(a, b, h, hard) {
    const { width, height, depth } = paperLengths(a, b, h, hard);
    const scale = Math.min(232 / width, 90 / height);
    const left = 53, base = 30 + depth * scale, stripHeight = h * scale;
    const sizes = [a, b, a, b], starts = [0, a, a + b, 2 * a + b];
    const cap = hard ? [2, 0] : [3, 1];
    let body = starts.map((x, index) => rect(left + x * scale, base, sizes[index] * scale, stripHeight)).join("");
    body += rect(left + starts[cap[0]] * scale, base - depth * scale, sizes[cap[0]] * scale, depth * scale, "#eee");
    body += rect(left + starts[cap[1]] * scale, base + stripHeight, sizes[cap[1]] * scale, depth * scale, "#eee");
    body += dimensionY(left - 7, base, stripHeight, hard ? `${10 * h} mm` : `${h} cm`);
    if (hard) {
      body += dimensionX(left, base - 11, (a + b) * scale, `${10 * (a + b)} mm`);
      body += dimensionX(left + starts[2] * scale, base + stripHeight + 11, a * scale, `${a} cm`, true);
    } else {
      body += dimensionX(left, base - 11, a * scale, `${a} cm`);
      body += dimensionX(left + starts[2] * scale, base + stripHeight + 11, a * scale, `${a} cm`, true);
      body += dimensionX(left + starts[3] * scale, base + stripHeight + 11, b * scale, `${b} cm`, true);
    }
    return svg(303, fmt(30 + height * scale + 20), hard
      ? `직육면체 전개도. 왼쪽 두 옆면 가로 길이 합 ${10 * (a + b)} mm, 셋째 옆면 가로 ${a} cm, 옆면 높이 ${10 * h} mm.`
      : `직육면체 전개도. 나란한 옆면의 가로 길이는 ${a} cm와 ${b} cm가 번갈아 나오고 높이는 ${h} cm입니다.`, body);
  }

  function dimensionSteps(a, b, h, hard) {
    return hard
      ? `붙어 있는 두 옆면의 가로 길이 합은 ${10 * (a + b)} mm, 즉 ${a + b} cm이고 그중 한 길이는 ${a} cm입니다. 나머지는 ${a + b}−${a}=${b}(cm)입니다. 높이 ${10 * h} mm는 ${h} cm입니다.`
      : `서로 마주 보는 직사각형은 크기가 같으므로, 직육면체의 가로·세로·높이는 각각 ${a} cm, ${b} cm, ${h} cm입니다.`;
  }

  function leftover(i, hard) {
    const a = 3 + i + (hard ? 4 : 0), b = 5 + i * 2, h = 4 + i + (hard ? 3 : 0);
    const net = paperLengths(a, b, h, hard);
    const width = net.width + 2 + i, height = net.height + 3 + i;
    const paperArea = width * height;
    const netArea = 2 * (a * b + b * h + a * h);
    const dimensions = hard ? `가로 ${width * 10} mm, 세로 ${height} cm` : `가로 ${width} cm, 세로 ${height} cm`;
    return item(`${dimensions}인 도화지에서 그림의 직육면체 전개도를 오려 냈습니다. 자르는 선의 두께를 무시할 때, 남은 도화지의 넓이는 몇 cm²인가요?`,
      paperDiagram(a, b, h, hard), String(paperArea - netArea), [
        dimensionSteps(a, b, h, hard),
        `전개도에는 ${a}×${b}, ${b}×${h}, ${a}×${h} 크기의 면이 두 장씩 있습니다. 넓이의 합은 2×(${a * b}+${b * h}+${a * h})=${netArea}(cm²)입니다.`,
        `도화지는 ${width} cm와 ${height} cm이므로 넓이는 ${paperArea} cm²이고, 오리고 남은 넓이는 ${paperArea}−${netArea}=${paperArea - netArea}(cm²)입니다.`
      ]);
  }
  register("e2-paper-leftover-practice", leftover);

  function smallestPaper(i, hard) {
    const a = 4 + 2 * i, b = (hard ? 8 : 6) + i, h = 3 + i + (hard ? 2 : 0);
    const { width, height, depth } = paperLengths(a, b, h, hard);
    const answer = 2 * (width + height);
    return item("그림의 직육면체 전개도를 직사각형 도화지에 그립니다. 전개도의 가로와 세로를 도화지의 가로와 세로에 각각 나란하게 놓을 때, 전개도가 들어가는 가장 작은 도화지의 둘레는 몇 cm인가요?",
      paperDiagram(a, b, h, hard), String(answer), [
        dimensionSteps(a, b, h, hard),
        `전개도의 가장 왼쪽부터 오른쪽까지는 ${a}+${b}+${a}+${b}=${width}(cm)입니다. 위아래에 붙은 면을 포함한 높이는 ${depth}+${h}+${depth}=${height}(cm)입니다.`,
        `이 길이보다 짧은 변이 있는 도화지에는 전개도가 들어가지 않습니다. 필요한 도화지의 둘레는 2×(${width}+${height})=${answer}(cm)입니다.`
      ]);
  }
  register("e2-smallest-paper-similar", smallestPaper);

  const shapes = [
    [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],
    [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
    [[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
    [[2,0],[0,1],[1,1],[2,1],[3,1],[3,2]],
    [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],
    [[0,0],[0,1],[1,1],[2,1],[2,2],[3,2]],
    [[2,0],[3,0],[0,1],[1,1],[2,1],[0,2]],
    [[0,1],[1,1],[2,1],[2,0],[3,0],[1,2]]
  ];
  const moves = [
    [1, 0, (u, v, n) => [mul(n, -1), v, u]],
    [-1, 0, (u, v, n) => [n, v, mul(u, -1)]],
    [0, 1, (u, v, n) => [u, mul(n, -1), v]],
    [0, -1, (u, v, n) => [u, n, mul(v, -1)]]
  ];

  function fold(cells) {
    const first = { cell: cells[0], basis: [[1, 0, 0], [0, -1, 0], [0, 0, 1]] };
    const faces = [first];
    for (const { cell, basis } of faces) {
      for (const [dx, dy, rotate] of moves) {
        const adjacent = add(cell, [dx, dy]);
        if (!cells.some(c => coord(c) === coord(adjacent)) || faces.some(f => coord(f.cell) === coord(adjacent))) continue;
        faces.push({ cell: adjacent, basis: rotate(...basis) });
      }
    }
    if (faces.length !== 6 || new Set(faces.map(f => coord(f.basis[2]))).size !== 6) throw Error("Invalid cube net");
    return cells.map(c => faces.find(f => coord(f.cell) === coord(c)).basis);
  }

  function oppositePairs(cells) {
    const basis = fold(cells), pairs = [];
    for (let i = 0; i < 6; i++) {
      const j = basis.findIndex(face => dot(face[2], basis[i][2]) === -1);
      if (i < j) pairs.push([i, j]);
    }
    return pairs;
  }

  function grid(cells, values, options = {}) {
    const { highlight = [], step = 29, origin = [12, 15], drawMarks } = options;
    const [ox, oy] = origin;
    return cells.map(([x, y], i) => {
      const [left, top] = [ox + x * step, oy + y * step];
      return rect(left, top, step, step, highlight.includes(i) ? "#ddd" : "#fff")
        + (values[i] === "" ? "" : text(left + step / 2, top + step / 2, values[i], 13))
        + (drawMarks ? drawMarks(left + step / 2, top + step / 2, i) : "");
    }).join("");
  }

  function netSvg(cells, labels, description, highlight = []) {
    const width = 24 + (1 + Math.max(...cells.map(c => c[0]))) * 29;
    const height = 30 + (1 + Math.max(...cells.map(c => c[1]))) * 29;
    return svg(width, height, description, grid(cells, labels, { highlight }));
  }

  const vertexValues = [
    [2, 4, 7, 8, 5, 9], [6, 4, 8, 3, 7, 2], [4, 9, 7, 2, 6, 5], [6, 2, 9, 7, 3, 5],
    [7, 4, 8, 3, 9, 5], [5, 6, 2, 8, 3, 7], [6, 8, 2, 4, 5, 9], [9, 2, 5, 7, 8, 3]
  ];
  function vertex(i, hard) {
    const row = i + (hard ? 4 : 0);
    const cells = shapes[row], values = vertexValues[row];
    const pairs = oppositePairs(cells);
    const possible = [];
    for (let f = 0; f < 6; f++) for (let j = f + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) {
      const choice = [f, j, k];
      if (!pairs.some(pair => pair.every(side => choice.includes(side)))) possible.push(choice);
    }
    const opposed = pairs[(i + (hard ? 1 : 0)) % 3];
    const impossible = [...opposed, times(6, n => n).find(f => !opposed.includes(f) && f >= i)];
    const options = [possible[i], possible[(i + 2) % possible.length], possible[(i + 5) % possible.length]];
    const result = (i * 3 + (hard ? 1 : 0)) % 4;
    options.splice(result, 0, impossible);
    const choices = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.15em .6em">${options.map((option, index) => `<span style="white-space:nowrap">${circled[index]} ${option.map(f => values[f]).join(", ")}</span>`).join("")}</div>`;
    return item("전개도를 접었을 때 한 꼭짓점에서 함께 만날 수 없는 세 면에 적힌 수를 고르세요.",
      netSvg(cells, values, "수가 적힌 정육면체의 전개도"), circled[result], [
        `접었을 때 마주 보는 면의 수를 짝지으면 ${pairs.map(([a, b]) => `${values[a]}와 ${values[b]}`).join(", ")}입니다.`,
        `한 꼭짓점에서는 서로 마주 보는 두 면이 만나지 않습니다. ${circled[result]}에는 마주 보는 ${values[opposed[0]]}의 면과 ${values[opposed[1]]}의 면이 함께 있으므로 이 보기가 정답입니다.`
      ], choices, netSvg(cells, values, "고른 보기에서 마주 보게 되는 두 면", opposed));
  }
  register("e3-vertex-impossible-similar", vertex);

  function oppositeProduct(i, hard) {
    const row = (i + 1) % 4 + (hard ? 4 : 0);
    const cells = shapes[row];
    const values = vertexValues[row].map(value => hard ? value * 2 + 1 : value + 1);
    const pairs = oppositePairs(cells);
    const unknown = (i + 3) % 6;
    const sum = values.reduce((a, b) => a + b);
    const given = values.map((value, j) => hard && unknown === j ? "□" : value);
    const products = pairs.map(([a, b]) => values[a] * values[b]);
    const answer = Math.max(...products);
    return item(`전개도를 접어 정육면체를 만듭니다.${hard ? ` 여섯 면에 적힌 수의 합은 ${sum}입니다.` : ""} 마주 보는 두 면의 수를 짝마다 곱할 때, 가장 큰 곱은 얼마인가요?`,
      netSvg(cells, given, "수가 적힌 정육면체의 전개도"), String(answer), [
        ...(hard ? [`보이는 수 다섯 개를 더하면 ${sum - values[unknown]}입니다. 따라서 □에는 ${sum}−${sum - values[unknown]}=${values[unknown]}이 들어갑니다.`] : []),
        `이웃한 면을 직각으로 접어 나가면 마주 보는 면의 곱은 ${pairs.map(([a,b], index) => `${values[a]}×${values[b]}=${products[index]}`).join(", ")}입니다.`,
        `이를 비교하면 가장 큰 것은 ${answer}입니다.`
      ], "", netSvg(cells, values, "가장 큰 곱을 이루는 마주 보는 두 면", pairs[products.indexOf(answer)]));
  }
  register("e3-opposite-products-similar", oppositeProduct);

  function pairedNets(first, second, values, entries, target = -1) {
    return svg(278, 130, "같은 정육면체의 서로 다른 전개도 두 개", [
      grid(first, values, { origin: [13, 12], step: 28 }),
      grid(second, entries, { origin: [153, 12], step: 28, highlight: [target] }),
      text(69, 112, "그림 1", 12),
      text(209, 112, "그림 2", 12)
    ].join(""));
  }

  function twoNets(i, hard) {
    const first = shapes[i + (hard ? 4 : 0)], second = shapes[(i + (hard ? 1 : 2)) % 4];
    const firstFaces = fold(first), secondFaces = fold(second);
    const values = vertexValues[i + (hard ? 4 : 0)];
    const rotation = rotations[(i * 5 + 3) % 24];
    const entries = secondFaces.map(face => values[firstFaces.findIndex(firstFace => dot(turn(firstFace[2], rotation), face[2]) === 1)]);
    const anchor = i;
    const other = secondFaces.findIndex((face, index) => index >= i && dot(secondFaces[anchor][2], face[2]) === 0);
    const target = secondFaces.findIndex(face => hard
      ? dot(secondFaces[anchor][2], face[2]) === 0 && dot(secondFaces[other][2], face[2]) === 0
      : dot(secondFaces[anchor][2], face[2]) === -1);
    const shown = entries.map((value, index) => index === target ? "ㄴ" : index === anchor || index === other ? value : "");
    const answer = entries[target];
    return item("두 그림은 같은 정육면체의 전개도입니다. 그림 2의 ㄴ에 알맞은 수를 쓰세요.",
      pairedNets(first, second, values, shown), String(answer), hard ? [
        `그림 2의 ${entries[anchor]} 면과 ${entries[other]} 면은 접으면 한 모서리에서 만납니다. 그림 1에서도 두 수가 적힌 면을 찾아 같은 모서리 쪽으로 접습니다.`,
        `두 면을 각각 맞춘 상태에서 공통 모서리의 양 끝에 붙는 두 면을 구별합니다. 두 입체의 방향을 돌려 맞추면 ㄴ 자리와 겹치는 수는 ${answer}입니다.`
      ] : [
        `그림 2를 접으면 ㄴ은 ${entries[anchor]}이 적힌 면과 서로 마주 봅니다.`,
        `그림 1에서 ${entries[anchor]}과 마주 보는 면은 ${answer}이 적힌 면입니다. 따라서 ㄴ에 들어갈 수는 ${answer}입니다.`
      ], "", pairedNets(first, second, values, entries, target));
  }
  register("practice-41-blank-similar", twoNets);

  const topSide = [0, 0, 1], frontSide = [0, -1, 0], rightSide = [1, 0, 0];
  const cubeCorners = [
    [[0,0,1],[1,0,1],[1,1,1],[0,1,1]],
    [[0,0,1],[1,0,1],[1,0,0],[0,0,0]],
    [[1,0,1],[1,1,1],[1,1,0],[1,0,0]]
  ];
  const cubeCenters = [[.5,.5,1],[.5,0,.5],[1,.5,.5]];
  const cubeFills = ["#fff", "#eee", "#ddd"];

  function cube(x0, y0, scale, decorate, highlight = -1) {
    const project = ([x, y, z]) => [(45 * x + 23 * y) * scale, (-15 * y - 42 * z) * scale];
    const plot = position => add([x0, y0], project(position));
    return cubeCorners.map((corners, index) => poly(corners.map(plot), highlight === index ? "#bbb" : cubeFills[index])).join("")
      + decorate(plot, project);
  }

  const localArrows = [[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[1,0],[0,1],[-1,0]];
  const faceNames = ["가","나","다","라","마","바"];
  const vertexNames = ["ㄱ","ㄴ","ㄷ","ㄹ"];

  function drawArrow(center, delta, length) {
    const step = mul(delta, length / Math.hypot(...delta));
    const start = add(center, mul(step, -.5)), end = add(center, mul(step, .5));
    const hook = add(end, mul(step, -.28));
    const wing = mul([-step[1], step[0]], .18);
    return line(start, end, 'stroke-width="1.35"')
      + `<path d="M${point(add(hook, wing))}L${point(end)}L${point(add(hook, mul(wing, -1)))}" fill="none" stroke-width="1.35"/>`;
  }

  function visibleArrows(axes, arrows, rotation) {
    const faces = axes.map(([u, v, n], index) => {
      const [dx, dy] = arrows[index];
      return { normal: turn(n, rotation), vector: turn(add(mul(u, dx), mul(v, dy)), rotation), index };
    });
    return [topSide, frontSide, rightSide].map(axis => faces.find(face => dot(face.normal, axis) === 1));
  }

  function arrowSetup(cells, i, hard) {
    const axes = fold(cells);
    const [depth, height] = localArrows[hard ? [1, 3, 0, 2][i] : i];
    let state = (hard ? 180 : 45) + i * 31;
    for (let pass = 0; pass < 120; pass++) {
      const arrows = times(6, face => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return localArrows[(state >>> 16) % 4 + (!hard && face === (pass + i) % 6 ? 4 : 0)];
      });
      const views = rotations.map(rotation => visibleArrows(axes, arrows, rotation));
      const signature = view => view.slice(0, 2).map(face => coord(face.vector)).join(";");
      const selected = views.find(view => view[2].vector[1] === depth && view[2].vector[2] === height
        && (hard || view[0].vector.filter(Boolean).length === 1)
        && views.filter(other => signature(other) === signature(view)).length === 1);
      if (selected) return { arrows, view: selected };
    }
    throw Error("No unique cube orientation for arrow case");
  }

  function renderArrowProblem(cells, arrows, view, solution) {
    const first = grid(cells, times(6, () => ""), {
      origin: [11, 15], step: 26, highlight: solution ? [view[2].index] : [],
      drawMarks: (x, y, index) => drawArrow([x + 1, y + 1], arrows[index], 13)
        + text(x - 8, y - 8, faceNames[index], 8)
    });
    const second = cube(155, 96, 1.15, (plot, project) => {
      const arrowsShown = solution ? view : view.slice(0, 2);
      const marks = arrowsShown.map((face, index) => drawArrow(plot(cubeCenters[index]), project(face.vector),
        face.vector[0] === 0 && face.vector[2] === 0 ? 12 : 25)).join("");
      const offsets = [[-4,-8],[8,-6],[8,6],[-2,9]];
      return marks + cubeCorners[2].map((vertex, j) => {
        const [x, y] = add(plot(vertex), offsets[j]);
        return text(x, y, vertexNames[j], 10);
      }).join("");
    }, solution ? 2 : -1);
    return svg(260, 111, solution ? "오른쪽 면의 화살표를 표시한 정육면체" : "왼쪽은 화살표를 그린 전개도, 오른쪽은 윗면과 앞면의 화살표만 그린 정육면체", first + second);
  }

  function foldingArrow(i, hard) {
    const cells = shapes[(i + 1) % 4 + (hard ? 4 : 0)];
    const { arrows, view } = arrowSetup(cells, i, hard);
    const [, y, z] = view[2].vector;
    const destination = cubeCorners[2].findIndex(([, depth, height]) => depth === (y + 1) / 2 && height === (z + 1) / 2);
    const answer = `${vertexNames[(destination + 2) % 4]}→${vertexNames[destination]}`;
    const problem = item("화살표가 바깥쪽에 오도록 왼쪽 전개도를 접었습니다. 오른쪽 그림의 윗면과 앞면의 화살표를 보고, 오른쪽 면의 화살표 방향을 ㄱ, ㄴ, ㄷ, ㄹ로 나타내세요.",
      renderArrowProblem(cells, arrows, view, false), answer, [
        `윗면과 앞면은 모서리 하나를 함께 씁니다. 접었을 때 두 화살표가 그림과 같은 방향이 되려면 윗면은 ${faceNames[view[0].index]}, 앞면은 ${faceNames[view[1].index]} 면입니다.`,
        `두 면을 그 위치에 놓고 나머지를 접으면 ${faceNames[view[2].index]} 면이 오른쪽에 옵니다. 이 면에 그려진 대각선 화살표를 옮기면 ${answer} 방향입니다.`
      ]);
    return { ...problem, answerVisual: renderArrowProblem(cells, arrows, view, true), answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction" };
  }
  register("check113-q43-arrow-synthetic", foldingArrow);


  const easyDice = [[2,4,1,5,6,3],[5,3,6,2,1,4],[4,2,3,1,5,6],[1,6,4,3,2,5]];
  const hardDice = [[6,2,5,4,1,3],[6,3,5,4,2,1],[5,4,3,1,6,2],[5,6,3,1,4,2]];
  const dieMoves = {
    "뒤쪽": ([u,d,f,b,r,l]) => [f,b,d,u,r,l],
    "오른쪽": ([u,d,f,b,r,l]) => [l,r,f,b,u,d]
  };
  const visibleSum = die => die[0] + die[2] + die[4];

  function rolledDice(diagrams, captions) {
    const scale = .72;
    const body = diagrams.map((die, i) => {
      const x = 11 + i * 72;
      return cube(x, 56, scale, plot => cubeCenters.map((center, j) => {
        const [px, py] = plot(center);
        const value = die[j * 2];
        return value ? text(px, py, value, 11) : "";
      }).join("")) + text(x + 23, 72, captions[i], 10);
    }).join("");
    return svg(diagrams.length * 72 + 5, 83, `정육면체를 굴린 순서. ${captions.join(", ")}`, body);
  }

  function viewsSum(i, hard) {
    const first = (hard ? hardDice : easyDice)[i];
    const [top, bottom, front, back, right, left] = first;
    const moves = hard ? ["오른쪽", "뒤쪽", "오른쪽"] : ["뒤쪽", "오른쪽"];
    const states = [first];
    for (const move of moves) states.push(dieMoves[move](states.at(-1)));
    const sums = states.map(visibleSum);
    const playerView = states.map((_, index) => index === 0
      ? ["", "", hard ? "" : front, "", right, ""]
      : ["", "", "", "", "", ""]);
    const picture = rolledDice(playerView, ["처음", ...moves]);
    const answerPicture = rolledDice(states, ["처음", ...moves]);
    if (!hard) return item(
      `면마다 1부터 6까지의 수가 하나씩 적힌 정육면체를 뒤쪽으로 한 번 굴리고, 그 자리에서 오른쪽으로 한 번 굴렸습니다. 윗면·앞면·오른쪽 면의 수의 합은 처음부터 차례로 ${sums.join(", ")}입니다. 처음 바닥면의 수를 구하세요.`,
      picture, String(bottom), [
        `처음 앞면은 ${front}, 오른쪽 면은 ${right}입니다. 한 번 뒤쪽으로 굴리면 처음 앞면은 윗면으로, 처음 바닥면은 앞면으로 가고 오른쪽 면은 그대로입니다.`,
        `이때 보이는 세 면의 합은 ${sums[1]}이므로, 처음 바닥면은 ${sums[1]}−${front}−${right}=${bottom}입니다.`
      ], "", answerPicture);
    const candidates = [1,2,3,4,5,6].filter(num => num !== right && num !== left);
    return item(
      `면마다 1부터 6까지의 수가 하나씩 적힌 정육면체를 오른쪽, 뒤쪽, 오른쪽으로 차례로 한 번씩 굴렸습니다. 윗면·앞면·오른쪽 면의 수의 합은 처음 ${sums[0]}, 첫 번째로 굴린 뒤 ${sums[1]}, 세 번째로 굴린 뒤 ${sums[3]}입니다. 처음 바닥면의 수를 구하세요.`,
      picture, String(bottom), [
        `처음과 첫 번째에 공통으로 보이는 것은 처음 윗면과 앞면입니다. 오른쪽 면 ${right} 대신 왼쪽 면이 보이므로 처음 왼쪽 면은 ${sums[1]}−${sums[0]}+${right}=${left}입니다.`,
        `세 번째로 굴린 뒤에는 처음 바닥면이 윗면으로, 오른쪽 면이 앞면으로, 앞면이 오른쪽 면으로 갑니다. 따라서 처음 앞면을 정하면 처음 윗면은 ${sums[0]}−${right}−(앞면), 바닥면은 ${sums[3]}−${right}−(앞면)입니다.`,
        `처음 앞면에 ${candidates.join(", ")}을 차례로 넣어 보면, 윗면과 바닥면이 1부터 6 사이의 수이고 각 면의 수가 겹치지 않는 경우는 앞면이 ${front}일 때입니다. 이때 윗면은 ${top}, 뒷면은 ${back}, 바닥면은 ${bottom}입니다.`
      ], "", answerPicture);
  }
  register("practice-54-view-sums-similar", viewsSum);
})(typeof window !== "undefined" ? window : globalThis);
