// 황소 5-2 이동 경로와 주사위 유형의 고정 문항 수를 난이도별로 유지한다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const samePoint = (a, b) => a[0] === b[0] && a[1] === b[1];
  const sum = values => values.reduce((total, value) => total + value, 0);

  function item(text, diagram, answer, steps) {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${diagram}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
    };
  }

  function add(id, build, easy, hard) {
    pools[`5-2-${id}`] = { easy: easy.map(args => build(...args)), hard: hard.map(args => build(...args)) };
  }

  function svg(width, height, label, drawing, attrs = "") {
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" ${attrs} style="display:block;width:min(100%, ${width}px);height:auto;margin:4px auto 0;color:#222">${drawing}</svg>`;
  }

  function line(p, q, extra = "") {
    return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" ${extra}/>`;
  }

  function label(x, y, content, anchor = "middle", size = 13) {
    return `<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${anchor}" font-size="${size}">${content}</text>`;
  }

  // Each entry is the sum of the route counts from the left and from below.
  function paths(a, b, closedRoad = null) {
    const [x0, y0] = a;
    const [x1, y1] = b;
    if (x1 < x0 || y1 < y0) return 0;
    const counts = new Map([[a.join(","), 1]]);
    const from = (p, q) => {
      if (closedRoad && samePoint(closedRoad[0], p) && samePoint(closedRoad[1], q)) return 0;
      return counts.get(p.join(",")) || 0;
    };
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const here = [x, y];
        if (!samePoint(a, here)) counts.set(here.join(","), from([x - 1, y], here) + from([x, y - 1], here));
      }
    }
    return counts.get(b.join(","));
  }

  function grid(w, h, points, closedRoad = null) {
    const scale = Math.min(31, Math.floor(108 / h));
    const width = w * scale + 52;
    const height = h * scale + 40;
    const at = ([x, y]) => [26 + x * scale, height - 20 - y * scale];
    const edges = [];
    const road = (a, b) => {
      if (!closedRoad || !samePoint(a, closedRoad[0]) || !samePoint(b, closedRoad[1])) edges.push(line(at(a), at(b)));
    };
    for (let x = 0; x <= w; x++) {
      for (let y = 0; y <= h; y++) {
        if (x < w) road([x, y], [x + 1, y]);
        if (y < h) road([x, y], [x, y + 1]);
      }
    }

    const dots = points.map(([name, point]) => {
      const [x, y] = at(point);
      const dx = point[0] === 0 ? -9 : point[0] === w ? 9 : 6;
      const dy = point[1] === 0 ? 14 : -6;
      const end = point[0] === 0 ? "end" : "start";
      return `<circle cx="${x}" cy="${y}" r="2.8" fill="#222"/>${label(x + dx, y + dy, name, end)}`;
    }).join("");
    const description = points.map(([name, [x, y]]) => `${name}는 왼쪽 아래에서 오른쪽으로 ${x}칸, 위로 ${y}칸`).join(", ");
    const closure = closedRoad ? `, ${closedRoad[0].join(",")}에서 ${closedRoad[1].join(",")}까지는 길이 끊김` : "";
    const attrs = `data-grid="${w},${h}" data-points="${points.map(([name, pos]) => `${name}:${pos.join(",")}`).join(";")}"` +
      (closedRoad ? ` data-closed="${closedRoad.map(p => p.join(",")).join(";")}"` : "");
    return svg(width, height, `가로 ${w}칸, 세로 ${h}칸 격자. ${description}${closure}`, `<g stroke="#555" stroke-width="1">${edges.join("")}</g>${dots}`, attrs);
  }

  function through(w, h, x, y, names, closedRoad) {
    const a = [0, 0];
    const b = [x, y];
    const c = [w, h];
    const [from, via, to] = names;
    const first = paths(a, b, closedRoad);
    const second = paths(b, c, closedRoad);
    const closure = closedRoad ? "그림에서 끊어진 곳으로는 갈 수 없습니다. " : "";
    const step = (p, q, fromName, toName, count) =>
      `${fromName}에서 ${toName}까지 오른쪽으로 ${q[0] - p[0]}칸, 위로 ${q[1] - p[1]}칸입니다. 각 점에 왼쪽과 아래쪽에서 오는 길의 수를 더하면 ${count}가지입니다.`;
    return item(
      `${from}에서 ${via}를 반드시 지나 ${to}까지 가장 짧게 가는 방법은 몇 가지입니까? ${closure}`.trim(),
      grid(w, h, [[from, a], [via, b], [to, c]], closedRoad),
      `${first * second}가지`,
      [step(a, b, from, via, first), step(b, c, via, to, second), `두 구간을 이어 ${first} × ${second} = ${first * second}가지입니다.`]
    );
  }

  add("u6-e3-example-2", (w, h, x, y, road) => through(w, h, x, y, ["ㄱ", "ㄷ", "ㄴ"], road),
    [[3, 2, 1, 1], [4, 2, 2, 1], [5, 2, 2, 1], [4, 2, 3, 1]],
    [[5, 4, 2, 2, [[1, 0], [1, 1]]], [5, 5, 2, 3, [[3, 3], [4, 3]]],
      [6, 4, 3, 1, [[1, 1], [2, 1]]], [6, 5, 4, 2, [[4, 3], [5, 3]]]]);

  add("u6-e3-mission-4", (w, h, x, y, road) => through(w, h, x, y, ["A", "B", "C"], road),
    [[3, 3, 2, 2], [4, 3, 2, 1], [5, 3, 1, 2], [5, 3, 3, 1]],
    [[5, 4, 3, 2, [[1, 1], [1, 2]]], [5, 5, 3, 2, [[4, 3], [4, 4]]],
      [6, 5, 2, 3, [[2, 4], [3, 4]]], [6, 5, 3, 3, [[1, 1], [2, 1]]]]);

  function either(w, h, bx, by, cx, cy) {
    const a = [0, 0];
    const b = [bx, by];
    const c = [cx, cy];
    const d = [w, h];
    const viaB = paths(a, b) * paths(b, d);
    const viaC = paths(a, c) * paths(c, d);
    const bToC = paths(b, c);
    const cToB = paths(c, b);
    const bothFactors = bToC ? [paths(a, b), bToC, paths(c, d)] : [paths(a, c), cToB, paths(b, d)];
    const viaBoth = bothFactors.reduce((product, factor) => product * factor, 1);
    const count = viaB + viaC - viaBoth;
    const correction = viaBoth ?
      `두 점을 모두 지나려면 ${bToC ? "B 다음에 C" : "C 다음에 B"}를 지납니다. ${bothFactors.join(" × ")} = ${viaBoth}가지를 양쪽에서 셌으므로 한 번 뺍니다.` :
      "오른쪽과 위쪽으로만 가므로 B와 C를 모두 지나는 길은 없습니다.";
    return item("A에서 D까지 가장 짧게 갈 때, B와 C 중 적어도 한 곳을 지나는 방법은 몇 가지입니까?",
      grid(w, h, [["A", a], ["B", b], ["C", c], ["D", d]]), `${count}가지`, [
        `B를 지나는 길은 ${paths(a, b)} × ${paths(b, d)} = ${viaB}가지, C를 지나는 길은 ${paths(a, c)} × ${paths(c, d)} = ${viaC}가지입니다.`,
        correction, `${viaB} + ${viaC}${viaBoth ? ` − ${viaBoth}` : ""} = ${count}가지입니다.`
      ]);
  }

  add("u6-t3", either,
    [[3, 2, 1, 2, 2, 1], [4, 3, 1, 3, 3, 1], [4, 3, 1, 2, 3, 1], [4, 4, 1, 3, 3, 2]],
    [[4, 4, 1, 1, 3, 3], [5, 4, 3, 2, 1, 1], [5, 4, 2, 1, 3, 3], [5, 5, 2, 3, 4, 4]]);

  function arrow(a, b, size = 4) {
    const x = b[0] - a[0];
    const y = b[1] - a[1];
    const length = Math.hypot(x, y);
    const ux = x / length;
    const uy = y / length;
    return `<path d="M${b[0] - ux * size - uy * size / 2},${b[1] - uy * size + ux * size / 2}L${b[0]},${b[1]}L${b[0] - ux * size + uy * size / 2},${b[1] - uy * size - ux * size / 2}" fill="none" stroke="#222" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function roads(a, b, offsets, oneWayIndex = -1) {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const distance = Math.hypot(dx, dy);
    return offsets.map((offset, index) => {
      const mid = [(a[0] + b[0]) / 2 - dy / distance * offset, (a[1] + b[1]) / 2 + dx / distance * offset];
      const shape = `<path d="M${a.join(",")}Q${mid.join(",")} ${b.join(",")}" fill="none" stroke="#444" stroke-width="1.1"/>`;
      if (index !== oneWayIndex) return shape;
      const tip = [0.25 * a[0] + 0.50 * mid[0] + 0.25 * b[0], 0.25 * a[1] + 0.50 * mid[1] + 0.25 * b[1]];
      return shape + arrow([tip[0] + dx / distance * 8, tip[1] + dy / distance * 8], tip, 7);
    }).join("");
  }

  function network(points, links, names, tag) {
    const body = links.map(([a, b, offsets, oneWay]) => roads(points[a], points[b], offsets, oneWay)).join("") +
      points.map(([x, y], index) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#222"/>${label(x, y + names[index][1], names[index][0], "middle", 13)}`).join("");
    const desc = links.map(([a, b, offsets, oneWay]) =>
      `${names[a][0]}에서 ${names[b][0]}까지 길 ${offsets.length}개${Number.isInteger(oneWay) ? ` 중 하나는 ${names[b][0]}에서 ${names[a][0]} 방향으로만 이동` : ""}`).join(", ");
    return svg(222, 130, desc, body, tag);
  }

  function offsets(count, spacing = 14) {
    return Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * spacing);
  }

  function branch(ab, bc, ad, bd, dc) {
    const counts = [ab * bc, ad * dc, ab * bd * dc, ad * bd * bc];
    const count = sum(counts);
    const diagram = network([[27, 66], [103, 24], [194, 66], [103, 106]], [
      [0, 1, offsets(ab)], [1, 2, offsets(bc)], [0, 3, offsets(ad)], [1, 3, offsets(bd)], [3, 2, offsets(dc)]
    ], [["ㄱ", 18], ["ㄴ", -8], ["ㄷ", 18], ["ㄹ", 18]], `data-branches="${[ab, bc, ad, bd, dc].join(",")}"`);
    return item("그림에서 ㄱ에서 ㄷ으로 가는 방법은 모두 몇 가지입니까? 한 번 지난 지점은 다시 지나지 않습니다.",
      diagram, `${count}가지`, [
        `ㄴ 또는 ㄹ만 지나는 길: ㄴ을 지날 때 ${ab} × ${bc} = ${counts[0]}가지, ㄹ을 지날 때 ${ad} × ${dc} = ${counts[1]}가지입니다.`,
        `두 지점을 모두 지나는 길: ㄴ부터 지날 때 ${ab} × ${bd} × ${dc} = ${counts[2]}가지, ㄹ부터 지날 때 ${ad} × ${bd} × ${bc} = ${counts[3]}가지입니다.`,
        `${counts.join(" + ")} = ${count}가지입니다.`
      ]);
  }

  add("u6-e3-example-3", branch,
    [[1, 1, 1, 1, 2], [1, 1, 1, 2, 2], [2, 1, 1, 1, 2], [2, 2, 1, 1, 1]],
    [[3, 2, 2, 2, 3], [4, 2, 2, 2, 3], [3, 3, 2, 2, 4], [3, 2, 3, 3, 4]]);

  function roundTrip(hs, sp, hp, oneWay) {
    const direct = offsets(hp, 22).map(offset => 102 + offset);
    const diagram = network([[26, 53], [110, 53], [197, 53]], [
      [0, 1, offsets(hs, 15)], [1, 2, offsets(sp, 15)], [0, 2, direct, oneWay ? direct.length - 1 : undefined]
    ], [["집", -19], ["가게", -20], ["공원", -19]], `data-round-trip="${[hs, sp, hp, Number(oneWay)].join(",")}"`);
    const via = hs * sp;
    const count = oneWay ? via * (hp + hp - 1) : via * hp;
    const rule = oneWay ?
      "가게는 왕복하는 동안 딱 한 번 지나며, 화살표가 있는 길은 그 방향으로만 갈 수 있습니다." :
      "갈 때는 가게를 지나고, 돌아올 때는 가게에 들르지 않습니다.";
    const steps = [`가게를 지나는 편도의 길은 ${hs} × ${sp} = ${via}가지입니다.`];
    if (oneWay) {
      steps.push(`갈 때 가게를 지나면 돌아오는 직행 길은 ${hp}가지입니다. 돌아올 때 가게를 지나면 가는 직행 길은 ${hp - 1}가지입니다.`,
        `${via} × ${hp} + ${hp - 1} × ${via} = ${count}가지입니다.`);
    } else {
      steps.push(`돌아오는 직행 길은 ${hp}가지이므로 ${via} × ${hp} = ${count}가지입니다.`);
    }
    return item(`집에서 출발하여 공원까지 갔다가 집으로 돌아오는 방법은 모두 몇 가지입니까? ${rule} 편도마다 같은 지점을 다시 지나지 않습니다.`,
      diagram, `${count}가지`, steps);
  }

  add("u6-e3-mission-5-simple-roundtrip-synthetic", roundTrip,
    [[1, 2, 2, false], [1, 2, 3, false], [1, 3, 3, false], [2, 2, 3, false], [1, 4, 4, false],
      [2, 3, 3, false], [2, 3, 4, false], [2, 4, 4, false], [3, 3, 4, false]],
    [[2, 2, 2, true], [2, 3, 2, true], [2, 3, 3, true], [2, 4, 3, true], [3, 3, 3, true],
      [3, 4, 3, true], [3, 3, 4, true], [3, 4, 4, true], [4, 4, 4, true]]);

  // Faces are stored as top, bottom, front, back, right, left.
  const rotations = {
    R: [5, 4, 2, 3, 0, 1], L: [4, 5, 2, 3, 1, 0],
    F: [3, 2, 0, 1, 4, 5], B: [2, 3, 1, 0, 4, 5]
  };
  const directions = { R: [1, 0], L: [-1, 0], F: [0, 1], B: [0, -1] };
  const directionNames = { R: "오른쪽", L: "왼쪽", F: "앞쪽", B: "뒤쪽" };
  const faceNames = ["윗면", "바닥면", "앞면", "뒷면", "오른쪽 면", "왼쪽 면"];
  const routeNames = ["A", "B", "C"];
  const marks = ["①", "②"];

  function roll(initial, route) {
    let orientation = initial;
    return [...route].map(move => {
      orientation = rotations[move].map(i => orientation[i]);
      return orientation;
    });
  }

  function tops(initial, route) {
    return roll(initial, route).map(faces => faces[0]);
  }

  function cube(u, f, r) {
    return `<g stroke="#333" stroke-width="1" stroke-linejoin="round">
      <path d="M6 41L20 29H51L37 41Z" fill="#fff"/>
      <path d="M37 41L51 29V57L37 69Z" fill="#e7e7e7"/>
      <path d="M6 41H37V69H6Z" fill="#f5f5f5"/>
      ${label(28, 38, u, "middle", 11)}${label(22, 59, f, "middle", 12)}${label(44, 53, r, "middle", 11)}
    </g>`;
  }

  function routePoints(route) {
    const points = [[0, 0]];
    for (const move of route) {
      const [x, y] = points.at(-1);
      const [dx, dy] = directions[move];
      points.push([x + dx, y + dy]);
    }
    return points;
  }

  function routePanel(route, left, name, cell, observations) {
    const points = routePoints(route);
    const leftmost = Math.min(...points.map(([x]) => x));
    const topmost = Math.min(...points.map(([, y]) => y));
    const at = ([x, y]) => [left + (x - leftmost) * cell + cell / 2, 22 + (y - topmost) * cell + cell / 2];
    const drawingPoints = points.map(at);
    const cells = drawingPoints.map(([x, y]) =>
      `<rect x="${x - cell / 2}" y="${y - cell / 2}" width="${cell}" height="${cell}" fill="#fafafa" stroke="#888" stroke-width=".7"/>`
    ).join("");
    const path = drawingPoints.slice(1).map((b, i) => {
      const a = drawingPoints[i];
      const tip = [0.38 * a[0] + 0.62 * b[0], 0.38 * a[1] + 0.62 * b[1]];
      return line(a, b, 'stroke="#222" stroke-width="1"') + arrow(a, tip);
    }).join("");
    const marked = observations.map((step, index) => {
      const [x, y] = drawingPoints[step];
      return `<circle cx="${x}" cy="${y}" r="6.5" fill="white"/>${label(x, y + 4, marks[index], "middle", 12)}`;
    }).join("");
    const [sx, sy] = drawingPoints[0];
    const panelWidth = (1 + Math.max(...points.map(([x]) => x)) - leftmost) * cell;
    const panelHeight = 24 + (1 + Math.max(...points.map(([, y]) => y)) - topmost) * cell;
    const group = `<g data-route="${route}" data-observations="${observations.join(",")}">${label(left + panelWidth / 2, 14, name)}
      ${cells}${path}<circle cx="${sx}" cy="${sy}" r="2.5" fill="#222"/>${marked}</g>`;
    return { group, panelWidth, panelHeight };
  }

  function dieFigure(initial, routes, observations = []) {
    const [u, , f, , r] = initial;
    const cell = routes.length === 1 ? 20 : 15;
    let left = 64;
    let height = 77;
    const panels = routes.map((route, index) => {
      const { group, panelWidth, panelHeight } = routePanel(route, left, routes.length > 1 ? routeNames[index] : "경로", cell, observations);
      left += panelWidth + 11;
      height = Math.max(height, panelHeight);
      return group;
    }).join("");
    const pathNames = routes.map((route, index) => {
      const moveNames = [...route].map(move => directionNames[move]).join(", ");
      return `${routes.length > 1 ? routeNames[index] : "경로"}는 ${moveNames}`;
    }).join("; ");
    return svg(left, height, `출발 주사위 윗면 ${u}, 앞면 ${f}, 오른쪽 면 ${r}. ${pathNames}`, cube(u, f, r) + panels,
      `data-visible-faces="${u},${f},${r}"`);
  }

  function missingFaces(initial) {
    return [1, 2, 3, 4, 5, 6].filter(n => ![initial[0], initial[2], initial[4]].includes(n));
  }

  function permutations(values) {
    return values.flatMap(d => values.filter(b => b !== d).map(b => [d, b, values.find(l => l !== d && l !== b)]));
  }

  function sumPuzzle(initial, a, b) {
    const routes = [a, b];
    const [u, d, f, back, r, l] = initial;
    const totals = routes.map(route => sum(tops(initial, route)));
    const remaining = missingFaces(initial);
    const firstFits = permutations(remaining).filter(([p, q, s]) => sum(tops([u, p, f, q, r, s], a)) === totals[0]);
    const expressions = routes.map(route => tops([u, "㉠", f, "㉡", r, "㉢"], route).join(" + "));
    const firstOptions = firstFits.map(numbers => `(${numbers.join(", ")})`).join(", ");
    return item(
      `각 면에 1부터 6까지의 수가 하나씩 적힌 같은 주사위를 검은 점에서 시작해 A, B 경로로 각각 굴립니다. 격자의 아래쪽이 앞쪽입니다. 출발 칸을 빼고 각 이동 직후 윗면의 수를 더하면 A는 ${totals[0]}, B는 ${totals[1]}입니다. 출발할 때 바닥면의 수는 얼마입니까?`,
      dieFigure(initial, routes), String(d), [
        `출발할 때 바닥면을 ㉠, 뒷면을 ㉡, 왼쪽 면을 ㉢이라 하면 이 세 면에는 ${remaining.join(", ")}이 하나씩 들어갑니다.`,
        `이동 뒤 윗면의 합은 A가 ${expressions[0]} = ${totals[0]}, B가 ${expressions[1]} = ${totals[1]}입니다.`,
        `(㉠, ㉡, ㉢)에 들어갈 수의 배열 중 A의 합을 만족하는 것은 ${firstOptions}입니다. B의 합도 만족하는 것은 (${d}, ${back}, ${l})이므로 바닥면은 ${d}입니다.`
      ]
    );
  }

  add("u5-practice-62-two-route-sums-similar", sumPuzzle,
    [[[2, 1, 6, 3, 4, 5], "RR", "FR"], [[4, 1, 6, 2, 3, 5], "RF", "FFF"],
      [[6, 3, 2, 1, 5, 4], "RFFF", "FF"], [[5, 4, 1, 2, 6, 3], "RFF", "RR"]],
    [[[3, 1, 4, 6, 5, 2], "BLLFFFF", "FLBLFLF"], [[5, 2, 4, 1, 6, 3], "BLLLBRB", "FFRBBRR"],
      [[4, 3, 5, 2, 1, 6], "BRFRRF", "FRBBRR"], [[1, 3, 5, 6, 2, 4], "BLBLLFR", "LLBBBR"]]);

  function opposite(initial, route, first, second) {
    const [u, , f, back, r] = initial;
    const values = tops(initial, route);
    const faces = tops(faceNames, route);
    return item(
      `각 면에 1부터 6까지의 수가 하나씩 적힌 주사위를 검은 점에서 시작해 화살표를 따라 굴립니다. 격자의 아래쪽이 앞쪽입니다. ①에서 윗면의 수는 ${values[first - 1]}, ②에서는 ${values[second - 1]}입니다. 출발할 때 앞면과 마주 보는 면의 수는 얼마입니까?`,
      dieFigure(initial, [route], [first, second]), String(back), [
        `주사위를 굴릴 때 이동하는 쪽의 면이 바닥면이 되고, 그 면의 맞은편에 있던 면이 윗면이 됩니다.`,
        `출발할 때의 면 이름으로 윗면을 따라가면 차례로 ${faces.join(" → ")}입니다.`,
        `①은 출발할 때 ${faces[first - 1]}이므로 ${values[first - 1]}, ②는 ${faces[second - 1]}이므로 ${values[second - 1]}입니다. 출발 그림의 ${[u, f, r].join(", ")}와 두 수를 빼면 뒷면의 수는 ${back}입니다.`
      ]
    );
  }

  add("u5-practice-62-opposite-similar", opposite,
    [[[1, 3, 2, 4, 5, 6], "RR", 1, 2], [[6, 1, 2, 4, 3, 5], "FFR", 2, 3],
      [[2, 6, 5, 1, 4, 3], "FRFR", 2, 3], [[3, 1, 6, 2, 4, 5], "RRFR", 1, 2]],
    [[[5, 2, 4, 1, 6, 3], "RFFLFF", 1, 6], [[4, 3, 5, 2, 1, 6], "RFLLFLFR", 1, 6],
      [[2, 1, 6, 3, 4, 5], "RRFFLBL", 5, 7], [[1, 3, 5, 6, 2, 4], "BRFRRF", 2, 5]]);

  function standardDie([u, f, r]) {
    return [u, 7 - u, f, 7 - f, r, 7 - r];
  }

  const standardRule = "각 면에 1부터 6까지가 하나씩 적혀 있고, 마주 보는 두 면의 수의 합은 7입니다.";
  const directionsRule = "격자의 아래쪽이 주사위의 앞쪽입니다.";

  function startInfo([u, d, f, back, r, l]) {
    return `출발할 때 윗면이 ${u}, 앞면이 ${f}, 오른쪽 면이 ${r}이므로 바닥면은 ${d}, 뒷면은 ${back}, 왼쪽 면은 ${l}입니다.`;
  }

  function pathBottoms(visible, a, b, c) {
    const initial = standardDie(visible);
    const routes = [a, b, c];
    const traces = routes.map(route => roll(initial, route).map(faces => faces[1]));
    const last = traces.map(values => values.at(-1));
    return item(
      `같은 주사위 세 개를 그림과 같이 놓고 검은 점에서 각각 A, B, C 경로로 굴립니다. ${standardRule} ${directionsRule} 세 경로의 마지막 칸에서 바닥면에 나온 수의 합은 얼마입니까?`,
      dieFigure(initial, routes), String(sum(last)), [
        startInfo(initial),
        `한 칸씩 굴릴 때 이동하는 쪽의 면이 바닥으로 갑니다. A의 바닥면 수는 ${traces[0].join(" → ")}, B는 ${traces[1].join(" → ")}, C는 ${traces[2].join(" → ")}입니다.`,
        `마지막 칸의 수를 더하면 ${last.join(" + ")} = ${sum(last)}입니다.`
      ]
    );
  }

  add("u5-practice-62-paths-similar", pathBottoms,
    [[[1, 2, 3], "RF", "FR", "RR"], [[6, 3, 2], "RR", "FF", "FRR"],
      [[3, 1, 5], "RF", "RFF", "RFR"], [[4, 6, 5], "FR", "RRF", "FFF"]],
    [[[5, 1, 4], "RFFLFF", "RRFLFR", "BRFRRF"], [[6, 5, 4], "BBRFRF", "RFFLLBR", "LLFRRFR"],
      [[4, 1, 2], "FLLFFR", "RFLLFLFR", "RFRRFFR"], [[2, 3, 1], "FRBBRR", "RRFFLBL", "BLLLBRB"]]);

  function firstTops(visible, route, count) {
    const initial = standardDie(visible);
    const values = tops(initial, route).slice(0, count);
    return item(
      `주사위를 검은 점에서 시작해 그림의 화살표를 따라 굴립니다. ${standardRule} ${directionsRule} 출발 칸은 빼고, 처음 ${count}칸에서 윗면에 나온 수를 모두 더하면 얼마입니까?`,
      dieFigure(initial, [route]), String(sum(values)), [
        startInfo(initial),
        `이동하는 쪽과 마주 보는 면이 윗면이 됩니다. 움직인 뒤 처음 ${count}칸의 윗면은 차례로 ${values.join(", ")}입니다.`,
        `${values.join(" + ")} = ${sum(values)}입니다.`
      ]
    );
  }

  add("u5-practice-62-top-similar", firstTops,
    [[[1, 2, 3], "RFF", 3], [[6, 3, 2], "FRRR", 3], [[4, 6, 5], "RRFR", 4], [[3, 1, 5], "FFRF", 4]],
    [[[5, 1, 4], "RFRRFFR", 6], [[6, 5, 4], "RFLLFLFR", 7],
      [[4, 1, 2], "LLFRRFR", 7], [[2, 3, 1], "RRFFLBL", 6]]);
})(typeof window !== "undefined" ? window : globalThis);
