// 황소 5-2 직육면체: 기준이 한 문항인 유형의 난이도별 새 문항.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const sum = values => values.reduce((total, value) => total + value, 0);
  const offsets = [[0, 0, 1], [0, 0, -1], [0, -1, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0]];
  const across = [1, 0, 3, 2, 5, 4];
  const faces = ["윗면", "바닥면", "앞면", "뒷면", "오른쪽 면", "왼쪽 면"];
  const turns = {
    R: [5, 4, 2, 3, 0, 1], L: [4, 5, 2, 3, 1, 0],
    F: [3, 2, 0, 1, 4, 5], B: [2, 3, 1, 0, 4, 5]
  };
  const turn = (die, move) => turns[move].map(index => die[index]);
  const at = (cell, vector) => cell.map((value, index) => value + vector[index]);
  const key = cell => cell.join(",");
  const standard = ([u, f, r], pairSum = 7) => [u, pairSum - u, f, pairSum - f, r, pairSum - r];
  const codeOf = ([x, y, z]) => x - y + z;
  const opposite = (die, n) => die[across[die.indexOf(n)]];
  const pairs = die => [0, 2, 4].map(i => `${die[i]}와 ${die[i + 1]}`).join(", ");

  function allOrientations(die) {
    const candidates = [die];
    const found = new Set([key(die)]);
    for (let i = 0; i < candidates.length; i++) {
      for (const move of ["R", "F"]) {
        const next = turn(candidates[i], move);
        if (!found.has(key(next))) {
          found.add(key(next));
          candidates.push(next);
        }
      }
    }
    return candidates;
  }

  function svg(width, height, description, body, attrs = "") {
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${description}" ${attrs} style="display:block;width:min(100%,${width}px);height:auto;margin:4px auto 0;color:#222">${body}</svg>`;
  }

  function label(x, y, text, size = 12) {
    return `<text x="${x}" y="${y}" dominant-baseline="middle" text-anchor="middle" font-size="${size}" fill="#222" stroke="none">${text}</text>`;
  }

  function item(prompt, figure, answer, steps, answerVisual = null, answerVisualStatus = "verified-reconstruction") {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,
      answer: String(answer),
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? { answerVisual, answerVisualRequired: true, answerVisualStatus } : {})
    };
  }

  function add(id, build, easy, hard) {
    pools[`5-2-u5-${id}`] = {easy: [build(...easy)], hard: [build(...hard)]};
  }

  function block(cells, markings = [], heading = "", step = 25) {
    const marked = new Map(markings.map(([point, face, value]) => [`${key(point)}|${face}`, value]));
    const coords = new Set(cells.map(key));
    const corners = {
      0: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
      2: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]],
      4: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]
    };
    const project = ([x, y, z]) => [step * (x + y * .56), -step * (z + y * .42)];
    const polygons = cells.flatMap(cell => [0, 2, 4].filter(i => !coords.has(key(at(cell, offsets[i])))).map(i => ({
      cell, index: i, points: corners[i].map(vertex => project(at(cell, vertex))),
      value: marked.get(`${key(cell)}|${i}`)
    })));
    const allPoints = polygons.flatMap(p => p.points);
    const xmin = Math.min(...allPoints.map(([x]) => x));
    const ymin = Math.min(...allPoints.map(([, y]) => y));
    const width = Math.ceil(Math.max(...allPoints.map(([x]) => x)) - xmin) + 18;
    const height = Math.ceil(Math.max(...allPoints.map(([, y]) => y)) - ymin) + (heading ? 27 : 15);
    const translate = ([x, y]) => [+(x - xmin + 9).toFixed(2), +(y - ymin + (heading ? 20 : 7)).toFixed(2)];
    const figure = polygons.sort((a, b) => codeOf(a.cell) - codeOf(b.cell)).map(({cell, index, points, value}) => {
      const plot = points.map(translate);
      const x = sum(plot.map(p => p[0])) / 4;
      const y = sum(plot.map(p => p[1])) / 4;
      const fill = {0: "#fff", 2: "#f4f4f4", 4: "#e1e1e1"}[index];
      const shape = `<polygon points="${plot.map(p => p.join(",")).join(" ")}" fill="${fill}" stroke="#333" stroke-width="1" stroke-linejoin="round" data-cube="${key(cell)}" data-face="${index}"/>`;
      return shape + (value === undefined ? "" : label(x, y+.5, value, step >= 23 ? 12 : 10));
    }).join("");
    const text = `${heading ? heading + ". " : ""}정육면체 ${cells.length}개. ${markings.map(([p, face, value]) => `${key(p)} ${faces[face]} ${value}`).join(", ")}`;
    return svg(width, height, text, (heading ? label(width / 2, 8, heading, 10) : "") + figure);
  }

  const group = (...figures) => `<div style="display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:4px 9px">${figures.join("")}</div>`;
  const displayDie = (die, heading) => block([[0, 0, 0]], [0, 2, 4].map(i => [[0, 0, 0], i, die[i]]), heading, 27);
  const stack = height => Array.from({length: height}, (_, z) => [0, 0, z]);
  const box = (width, depth, height) => Array.from({length: width}, (_, x) =>
    Array.from({length: depth}, (_, y) => Array.from({length: height}, (_, z) => [x, y, z]))).flat(2);

  function visible(cells, dies) {
    const occupied = new Set(cells.map(key));
    return cells.flatMap((p, i) => [0, 2, 4].filter(face => !occupied.has(key(at(p, offsets[face])))).map(face => [p, face, dies[i][face]]));
  }

  function q51(reference, anchorFront, anchorRight, count, anchorIndex) {
    const die = standard(reference);
    const anchor = allOrientations(die).find(d => d[2] === anchorFront && d[4] === anchorRight);
    const anchorTop = anchor[0];
    const rows = Array.from({length: count - anchorIndex}, (_, index) => index % 2 ? 7 - anchorTop : anchorTop);
    const result = rows.at(-1);
    const cells = stack(count);
    const remarks = [[cells[anchorIndex], 2, anchorFront], [cells[anchorIndex], 4, anchorRight], [cells.at(-1), 0, "㉠"]];
    return item(`왼쪽과 같은 주사위 ${count}개를 쌓았습니다. 닿는 두 면의 눈 수는 항상 같고, 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 맨 위 ㉠의 눈 수는 얼마입니까?`,
      group(displayDie(die, "같은 주사위"), block(cells, remarks, "쌓은 모습", 18)), result, [
        `왼쪽 주사위를 돌려 앞면을 ${anchorFront}, 오른쪽 면을 ${anchorRight}로 맞추면 그림에 수가 적힌 주사위의 윗면은 ${anchorTop}입니다.`,
        `그 위에 닿는 면이 ${anchorTop}이면 그 주사위의 윗면은 7 − ${anchorTop} = ${7 - anchorTop}입니다.`,
        `그림에 수가 적힌 주사위부터 한 층씩 올라가면 각 윗면의 눈 수는 ${rows.join(", ")}입니다.`
      ]);
  }

  add("practice-51-original", q51, [[2, 1, 4], 1, 4, 3, 0], [[3, 1, 2], 6, 2, 6, 1]);

  function contactBlock(w, d, h) {
    const contacts = [(w - 1) * d * h, w * (d - 1) * h, w * d * (h - 1)];
    const die = standard([1, 2, 3]);
    return item(`주사위 ${w * d * h}개를 모두 같은 방향으로 놓고 그림처럼 붙였습니다. 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 서로 맞닿은 면의 눈 수를 모두 더하면 얼마입니까?`,
      block(box(w, d, h), visible(box(w, d, h), box(w, d, h).map(() => die)), "같은 방향"), 7 * sum(contacts), [
        "같은 방향으로 붙였으므로 맞닿은 면의 눈 수의 합은 한 주사위에서 마주 보는 두 면의 합과 같은 7입니다.",
        `좌우로 붙은 곳은 ${w - 1} × ${d} × ${h} = ${contacts[0]}곳, 앞뒤로 붙은 곳은 ${w} × ${d - 1} × ${h} = ${contacts[1]}곳, 위아래로 붙은 곳은 ${w} × ${d} × ${h - 1} = ${contacts[2]}곳입니다.`,
        `(${contacts.join(" + ")}) × 7 = ${7 * sum(contacts)}입니다.`
      ]);
  }

  add("practice-52-original", contactBlock, [2, 2, 1], [3, 2, 2]);

  function concealedStack(die, rotations, pairTotal) {
    const orientations = allOrientations(die);
    const chosen = rotations.map(index => orientations[index]);
    const cells = stack(chosen.length);
    const markings = visible(cells, chosen);
    const contacts = chosen.slice(1).map((upper, i) => [chosen[i][0], upper[1]]);
    return item(`마주 보는 두 면의 수의 합이 ${pairTotal}인 같은 주사위 ${cells.length}개를 그림과 같이 쌓았습니다. 주사위끼리 맞닿은 면에 쓰인 수를 모두 더하면 얼마입니까?`,
      block(cells, markings, "쌓은 주사위", 27), sum(contacts.flat()), [
        `맨 위 주사위에서 보이는 면은 위 ${chosen.at(-1)[0]}, 앞 ${chosen.at(-1)[2]}, 오른쪽 ${chosen.at(-1)[4]}입니다. 각각 맞은편에는 ${pairTotal}에서 이 수를 뺀 값이 있습니다.`,
        `맨 위 주사위를 기준으로 각 주사위의 앞면과 오른쪽 면을 맞춰 돌려 보면 윗면은 아래부터 ${chosen.map(d => d[0]).join(", ")}, 바닥면은 ${chosen.map(d => d[1]).join(", ")}입니다.`,
        `맞닿은 두 면씩 아래부터 더하면 ${contacts.map(p => `(${p.join(" + ")})`).join(" + ")} = ${sum(contacts.flat())}입니다.`
      ]);
  }

  add("practice-57-original", concealedStack,
    [[11, 13, 10, 14, 9, 15], [8, 0], 24],
    [[13, 18, 16, 15, 17, 14], [7, 12, 0], 31]);

  function wall(cells, seeds) {
    const choices = allOrientations(standard([1, 2, 3]));
    const markings = visible(cells, seeds.map(i => choices[i]));
    const shown = sum(markings.map(mark => mark[2]));
    return item(`주사위 ${cells.length}개를 그림과 같이 쌓았습니다. 마주 보는 두 면의 눈 수의 합은 7입니다. 그림에서 보이지 않는 모든 면의 눈 수를 더하면 얼마입니까? 주사위끼리 닿아 보이지 않는 면도 포함합니다.`,
      block(cells, markings, "쌓은 모양"), 21 * cells.length - shown, [
        `한 주사위에서 마주 보는 면이 세 쌍이므로 여섯 면의 눈 수의 합은 7 × 3 = 21입니다. ${cells.length}개 전체는 ${21 * cells.length}입니다.`,
        `그림에서 보이는 면의 눈 수를 더하면 ${markings.map(mark => mark[2]).join(" + ")} = ${shown}입니다.`,
        `전체 눈 수에서 보이는 면의 눈 수를 빼면 ${21 * cells.length} − ${shown} = ${21 * cells.length - shown}입니다.`
      ]);
  }

  add("e4-mission-4", wall,
    [[[0, 0, 0], [1, 0, 0], [1, 0, 1]], [0, 1, 2]],
    [[[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1], [2, 0, 1]], [4, 8, 9, 15, 20]]);

  function net(die) {
    const positions = [[1, 1], [1, 3], [1, 2], [1, 0], [2, 1], [0, 1]];
    const cells = positions.map(([col, row], i) => {
      const x = 6 + col * 21;
      const y = 20 + row * 21;
      return `<rect x="${x}" y="${y}" width="21" height="21" fill="#fff" stroke="#444" stroke-width="1" data-net="${col},${row}"/>${label(x + 10.5, y + 10.5, die[i])}`;
    }).join("");
    return svg(76, 109, `정육면체 전개도. ${positions.map(([x, y], i) => `${x},${y}칸 ${die[i]}`).join("; ")}`, label(38, 9, "전개도", 11) + cells);
  }

  function opposingBlock(die, cells, direction, values, markIndex = null) {
    const hidden = values.map(n => opposite(die, n));
    const known = hidden.filter((_, i) => i !== markIndex);
    const total = sum(hidden);
    const front = direction === 2;
    const diagram = group(net(die), block(cells, cells.map((p, i) => [p, direction, i === markIndex ? "㉠" : values[i]]),
      front ? "앞면의 수" : "윗면의 수", 21));
    const ask = front ?
      `같은 전개도로 만든 정육면체 ${values.length}개를 그림처럼 쌓았습니다. 앞면에 수가 표시된 정육면체 각각에서 그 맞은편 수를 더하면 ${total}입니다. ㉠에 들어갈 수는 얼마입니까?` :
      `같은 전개도로 만든 정육면체 ${values.length}개를 그림처럼 한 층으로 놓았습니다. 각 정육면체에서 바닥에 닿는 면의 수를 모두 더하면 얼마입니까?`;
    const steps = [`전개도를 접으면 서로 마주 보는 면에 쓰인 수는 ${pairs(die)}입니다.`];
    if (front) {
      const missing = total - sum(known);
      steps.push(`㉠을 제외한 수들의 맞은편은 ${known.join(", ")}이므로 합이 ${sum(known)}입니다.`,
        `㉠에 해당하는 맞은편 수는 ${total} − ${sum(known)} = ${missing}입니다. 그 수와 마주 보는 ${values[markIndex]}가 ㉠입니다.`);
    } else {
      steps.push(`그림에 보이는 윗면의 수를 각각 맞은편 수로 바꾸면 ${hidden.join(", ")}입니다.`, `그 수를 모두 더하면 ${total}입니다.`);
    }
    return item(ask, diagram, front ? values[markIndex] : total, steps);
  }

  const pyramid = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [1, 0, 1], [0, 0, 2]];
  add("practice-58-original", (die, cells, values, i) => opposingBlock(die, cells, 2, values, i),
    [[1, 6, 2, 5, 3, 4], pyramid, [2, 1, 3, 1, 4, 5], 1],
    [[1, 4, 5, 2, 6, 3], pyramid, [6, 2, 4, 3, 1, 5], 3]);

  add("practice-59-original", (die, w, d, numbers) => opposingBlock(die, box(w, d, 1), 0, numbers),
    [[2, 7, 3, 6, 4, 5], 3, 2, [2, 2, 5, 3, 3, 5]],
    [[2, 6, 4, 9, 5, 7], 4, 3, [2, 5, 5, 6, 9, 2, 4, 7, 5, 7, 9, 4]]);

  add("practice-60-original", (die, values, i) => opposingBlock(die, box(3, 1, 2), 2, values, i),
    [[2, 7, 3, 6, 4, 5], [2, 4, 7, 6, 3, 3], 4],
    [[2, 8, 3, 5, 6, 9], [8, 2, 2, 6, 3, 9], 3]);

  function linkedTurns(reference, route, frontStart, topsAtCorners, jointTotal) {
    const die = standard(reference);
    const orientations = allOrientations(die);
    const cells = [[0, 0, 0]];
    const markings = [[cells[0], 2, frontStart]];
    const work = [];
    let nextIn = frontStart;
    let lastMove = "Y";
    let corner = 0;
    for (const move of route) {
      const pos = cells.at(-1);
      const entry = lastMove === "Y" ? 2 : 5;
      const exit = move === "Y" ? 3 : 4;
      let nextOut = 7 - nextIn;
      let note = `입구 쪽이 ${nextIn}이면 맞은편은 7 − ${nextIn} = ${nextOut}입니다.`;
      if (move !== lastMove) {
        const top = topsAtCorners[corner++];
        markings.push([pos, 0, top]);
        const state = orientations.find(d => d[0] === top && d[entry] === nextIn);
        nextOut = state[exit];
        note = `꺾이는 주사위는 윗면이 ${top}, ${faces[entry]}이 ${nextIn}입니다. 왼쪽 그림의 주사위를 이 두 면에 맞게 돌리면 ${faces[exit]}은 ${nextOut}입니다.`;
      }
      work.push(`${note} 그 다음 주사위의 맞닿은 면은 ${jointTotal} − ${nextOut} = ${jointTotal - nextOut}입니다.`);
      nextIn = jointTotal - nextOut;
      cells.push(at(pos, offsets[exit]));
      lastMove = move;
    }
    const result = 7 - nextIn;
    markings.push([cells.at(-1), 4, "㉠"]);
    const diagram = group(displayDie(die, "같은 주사위"), block(cells, markings, "이어 붙인 모습", 23));
    return item(`왼쪽과 같은 주사위 ${cells.length}개를 오른쪽 그림처럼 붙였습니다. 같은 주사위에서 마주 보는 두 면의 눈 수의 합은 7, 두 주사위가 맞닿은 면의 눈 수의 합은 ${jointTotal}입니다. ㉠에 알맞은 눈 수는 몇 개입니까?`,
      diagram, `${result}개`, [...work, `맨 끝 주사위의 왼쪽 면이 ${nextIn}이므로 오른쪽 면 ㉠은 7 − ${nextIn} = ${result}입니다.`]);
  }

  add("practice-50-original", linkedTurns,
    [[1, 2, 3], "YXX", 3, [1], 6],
    [[3, 1, 2], "YXXYXX", 2, [2, 3, 2], 6]);

  const moveNames = {R: "오른쪽", L: "왼쪽", F: "앞쪽", B: "뒤쪽"};
  const moveVectors = {R: [1, 0], L: [-1, 0], F: [0, 1], B: [0, -1]};

  function arrow(a, b) {
    const [dx, dy] = b.map((n, i) => n - a[i]);
    const k = Math.hypot(dx, dy);
    const x = dx * 6 / k;
    const y = dy * 6 / k;
    const tip = `${b[0]},${b[1]}`;
    return `<path d="M${a.join(",")}L${tip} M${b[0] - x - y/2},${b[1] - y + x/2}L${tip}L${b[0] - x + y/2},${b[1] - y - x/2}" fill="none" stroke="#222" stroke-width="1.2" stroke-linejoin="round"/>`;
  }

  function rollingPath(runs) {
    const points = [[0, 0]];
    for (const [move] of runs) {
      const [dx, dy] = moveVectors[move];
      const [x, y] = points.at(-1);
      points.push([x + dx * 58, y + dy * 38]);
    }
    const x0 = Math.min(...points.map(p => p[0]));
    const y0 = Math.min(...points.map(p => p[1]));
    const plot = points.map(([x, y]) => [x - x0 + 19, y - y0 + 23]);
    const width = Math.max(...plot.map(p => p[0])) + 23;
    const height = Math.max(...plot.map(p => p[1])) + 18;
    const desc = runs.map(([move, count]) => `${moveNames[move]}으로 ${count}번`).join(", ");
    const drawing = runs.map(([move, count], i) => {
      const [a, b] = plot.slice(i, i + 2);
      const horizontal = a[1] === b[1];
      const lx = (a[0] + b[0]) / 2 + (horizontal ? 0 : 16);
      const ly = (a[1] + b[1]) / 2 - (horizontal ? 9 : 0);
      return `<g data-run="${move},${count}">${arrow(a, b)}${label(lx, ly, `${count}번`, 10)}</g>`;
    }).join("");
    return svg(width, height, desc, `<circle cx="${plot[0][0]}" cy="${plot[0][1]}" r="3" fill="#222"/>${drawing}`);
  }

  function pipCube(die, heading) {
    const nodes = [
      [[7, 24], [34, 24], [49, 13], [22, 13]],
      [[7, 24], [34, 24], [34, 51], [7, 51]],
      [[34, 24], [49, 13], [49, 40], [34, 51]]
    ];
    const positions = [
      [], [[.5, .5]], [[.24, .24], [.76, .76]], [[.24, .24], [.5, .5], [.76, .76]],
      [[.24, .24], [.76, .24], [.24, .76], [.76, .76]],
      [[.24, .24], [.76, .24], [.5, .5], [.24, .76], [.76, .76]],
      [[.24, .24], [.76, .24], [.24, .5], [.76, .5], [.24, .76], [.76, .76]]
    ];
    const drawing = nodes.map((points, i) => {
      const dots = positions[die?.[[0, 2, 4][i]] || 0].map(([u, v]) => {
        const center = points[0].map((x, j) => x + u * (points[1][j] - x) + v * (points[3][j] - x));
        return `<circle cx="${center[0]}" cy="${center[1]}" r="${i === 1 ? 1.7 : 1.32}" fill="#222"/>`;
      }).join("");
      return `<g data-pip-face="${[0, 2, 4][i]}"><polygon points="${points.map(p => p.join(",")).join(" ")}" fill="${["#fff", "#f5f5f5", "#e7e7e7"][i]}" stroke="#222" stroke-width="1"/>${dots}</g>`;
    }).join("");
    const faceText = die ? `. 위 ${die[0]}, 앞 ${die[2]}, 오른쪽 ${die[4]}` : "";
    return svg(55, 64, heading + faceText, label(28, 59, heading, 10) + drawing);
  }

  function periodRoll(initial, runs) {
    const start = standard(initial);
    let state = start;
    const details = runs.map(([move, count]) => {
      const rem = count % 4;
      for (let i = 0; i < rem; i++) state = turn(state, move);
      return `${moveNames[move]}으로 ${count}번은 ${rem}번 굴린 것과 같으므로, 위 ${state[0]}, 앞 ${state[2]}, 오른쪽 ${state[4]}입니다.`;
    });
    return item(`마주 보는 두 면의 눈 수의 합이 7인 주사위를 화살표 방향으로 굴립니다. 각 화살표의 수만큼 같은 방향으로 굴리고, 그림의 아래쪽을 앞쪽으로 봅니다. 마지막 칸에서 보이는 세 면의 눈을 빈 주사위에 그리세요.`,
      group(pipCube(start, "출발"), rollingPath(runs), pipCube(null, "도착")), `위 ${state[0]}, 앞 ${state[2]}, 오른쪽 ${state[4]}`,
      ["같은 방향으로 4번 굴리면 처음 방향과 같아집니다. 각 방향에서 굴린 횟수를 4로 나눈 나머지만큼 면의 위치를 바꿉니다.", ...details],
      pipCube(state, "도착"), "verified-drawing");
  }

  add("e4-mission-5", periodRoll, [[1, 2, 3], [["R", 5], ["B", 7]]],
    [[2, 3, 1], [["R", 11], ["B", 18], ["R", 25]]]);

  function seams(cells) {
    const contacts = [];
    for (const [i, cell] of cells.entries()) {
      for (const face of [0, 3, 4]) {
        const neighbor = key(at(cell, offsets[face]));
        const j = cells.findIndex(p => key(p) === neighbor);
        if (j >= 0) contacts.push([i, face, j, across[face]]);
      }
    }
    return contacts;
  }

  function exteriorExtremes(cells, constraints) {
    const dice = allOrientations(standard([1, 2, 3]));
    const contacts = seams(cells);
    const values = [];
    let best = null;
    let least = null;
    const search = depth => {
      if (depth === cells.length) {
        const joints = contacts.map(([i, face]) => values[i][face]);
        const outer = 21 * cells.length - 2 * sum(joints);
        if (!best || best.score < outer) best = {score: outer, model: [...values], joints};
        if (!least || least.score > outer) least = {score: outer, model: [...values], joints};
        return;
      }
      for (const die of dice) {
        if (constraints.some(([i, face, n]) => i === depth && die[face] !== n)) continue;
        if (contacts.some(([i, face, j, oppositeFace]) =>
          (i === depth && j < depth && die[face] !== values[j][oppositeFace]) ||
          (j === depth && i < depth && die[oppositeFace] !== values[i][face]))) continue;
        values.push(die);
        search(depth + 1);
        values.pop();
      }
    };
    search(0);
    return {best, least};
  }

  function seamMap(cells, joints, heading) {
    const pitch = 33;
    const at2 = ([x, y]) => [20 + pitch * x, 27 + pitch * (Math.max(...cells.map(p => p[1])) - y)];
    const centers = cells.map(at2);
    const width = Math.max(...centers.map(([x]) => x)) + 20;
    const height = Math.max(...centers.map(([, y]) => y)) + 17;
    const tiles = centers.map(([x, y]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="#f5f5f5" stroke="#444"/>`).join("");
    const numbers = seams(cells).map(([i, , j], index) => {
      const [[x1, y1], [x2, y2]] = [centers[i], centers[j]];
      return label((x1 + x2) / 2, (y1 + y2) / 2, joints[index], 11);
    }).join("");
    return svg(width, height, `${heading}. 맞닿은 면에 공통으로 쓰인 눈 수 ${joints.join(", ")}`, label(width / 2, 8, heading, 10) + tiles + numbers);
  }

  const square = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0]];
  const straight = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0]];
  const zigzag = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [2, 1, 0]];

  function m6(hard) {
    const other = hard ? zigzag : straight;
    const topMarks = hard ? [[[0, 0, 1]], [[1, 0, 2]]] : [[], []];
    const a = exteriorExtremes(square, topMarks[0]).best;
    const b = exteriorExtremes(other, topMarks[1]).best;
    const arrangements = [square, other];
    const diagram = group(...arrangements.map((cells, i) => block(cells, topMarks[i].map(([cell, face, n]) => [cells[cell], face, n]),
      i === 0 ? "(가) 정사각형" : hard ? "(나) 꺾인 모양" : "(나) 일렬", 22)));
    const visual = group(seamMap(square, a.joints, "(가) 맞닿은 곳"), seamMap(other, b.joints, "(나) 맞닿은 곳"));
    const squareProof = hard ?
      "정사각형에서 윗면이 1인 주사위의 옆면에는 1이 없습니다. 그 주사위에 닿는 두 곳은 서로 다른 수로 최소 2와 3입니다. 나머지 두 곳은 서로 이웃하므로 최소 1과 2입니다." :
      "정사각형에서는 각 주사위의 맞닿는 두 면이 이웃하므로 그 둘의 합은 적어도 1 + 2 = 3입니다. 접점마다 두 번 세었으므로 공통 눈 수의 합은 적어도 3 × 4 ÷ 2 = 6입니다.";
    const otherProof = hard ?
      "꺾인 모양에서 윗면이 2인 가운데 주사위는 양쪽에 서로 다른 눈으로 닿습니다. 옆면에서 제일 작은 두 수는 1과 3입니다. 나머지 맞닿은 곳의 눈 수는 적어도 1입니다." :
      "일렬에서는 가운데 한 주사위가 양쪽으로 닿는 면의 눈 수를 더하면 7입니다. 나머지 맞닿는 한 곳은 적어도 1이므로 공통 눈 수의 합은 적어도 8입니다.";
    return item(`주사위 4개로 그림과 같은 모양을 각각 만들었습니다. 마주 보는 두 면의 눈 수의 합은 7이고, 맞닿은 두 면의 눈 수는 같습니다. ${hard ? "그림에 적힌 윗면의 눈 수는 고정합니다. " : ""}겉면의 눈 수를 모두 더한 값이 가장 클 때 (가), (나)의 값을 차례로 구하세요.`,
      diagram, `${a.score}, ${b.score}`, [
        "네 주사위의 전체 눈 수는 21 × 4 = 84입니다. 겉면의 합을 가장 크게 하려면 맞닿은 곳의 공통 눈 수를 더한 값이 가장 작아야 합니다.",
        squareProof, otherProof,
        `정답 그림처럼 (가)의 맞닿은 곳을 ${a.joints.join(", ")}, (나)의 맞닿은 곳을 ${b.joints.join(", ")}로 놓을 수 있습니다. 겉면의 합은 (가) 84 − 2 × ${sum(a.joints)} = ${a.score}, (나) 84 − 2 × ${sum(b.joints)} = ${b.score}입니다.`
      ], visual, "verified-contact-witnesses");
  }

  add("e4-mission-6", m6, [false], [true]);

  const letter = "㉮";

  function cornerUnknown(depth, width, contact, right, top) {
    const cells = [
      ...Array.from({length: depth + 1}, (_, y) => [0, y, 0]),
      ...Array.from({length: width}, (_, i) => [i + 1, depth, 0])
    ];
    const elbow = cells[depth];
    const first = cells[0];
    const end = cells.at(-1);
    const cornerRight = right + width * (contact - 7);
    const choices = [1, 2, 3, 4, 5, 6].filter(n => ![top, 7 - top, cornerRight, 7 - cornerRight].includes(n));
    const fronts = choices.map(n => [n, n - depth * (contact - 7)]);
    const [, answer] = fronts.find(([, n]) => n >= 1 && n <= 6);
    const marks = [[elbow, 0, top], [end, 4, right]];
    const figure = block(cells, [...marks, [first, 2, letter]], "꺾이게 붙인 주사위", 23);
    const answerFigure = block(cells, [...marks, [first, 2, answer]], "㉮의 수를 채운 모습", 23);
    return item(`각 주사위의 면에 1부터 6까지의 수를 하나씩 적었습니다. 한 주사위에서 마주 보는 두 면의 합은 7이고, 서로 붙인 두 면의 합은 ${contact}입니다. 그림에서 면 ㉮의 수는 얼마입니까?`,
      figure, answer, [
        `오른쪽 끝에서 왼쪽으로 한 주사위 옮겨 갈 때마다 오른쪽 면의 수는 ${contact} − 7 = ${contact - 7}만큼 커집니다. 꺾이는 주사위의 오른쪽 면은 ${right} + ${width} × ${contact - 7} = ${cornerRight}입니다.`,
        `꺾이는 주사위의 윗면과 바닥면은 ${top}, ${7 - top}이고 오른쪽 면과 왼쪽 면은 ${cornerRight}, ${7 - cornerRight}입니다. 남은 앞면 후보는 ${choices.join(", ")}입니다.`,
        `앞쪽으로 한 주사위씩 오면 앞면의 수는 ${contact - 7}씩 작아집니다. ${fronts.map(([n, result]) => `앞면이 ${n}이면 맨 앞의 수는 ${result}`).join(", ")}입니다. 1부터 6까지의 수만 가능하므로 ㉮는 ${answer}입니다.`
      ], answerFigure);
  }

  add("e4-example-4-1", cornerUnknown, [1, 2, 8, 2, 2], [3, 3, 8, 3, 2]);

  function parityDie(die, [x, y, z]) {
    const flips = [y + z, y + z, x + y, x + y, x + z, x + z];
    return die.map((n, i) => flips[i] % 2 ? die[across[i]] : n);
  }

  function outerCuboid(w, d, h, given) {
    const cells = box(w, d, h);
    const die = standard(given);
    const marks = visible(cells, cells.map(cell => parityDie(die, cell)));
    const sums = [4, 2, 0].map((face, axis) => sum(marks.filter(mark => mark[1] === face).map(mark => {
      const n = mark[2];
      return [w, d, h][axis] % 2 ? 7 : 2 * n;
    })));
    const names = ["좌우", "앞뒤", "위아래"];
    const total = sum(sums);
    const chart = svg(188, 48, `바깥쪽 눈 수의 합. ${names.map((name, i) => `${name} ${sums[i]}`).join(", ")}`,
      names.map((name, i) => {
        const x = 6 + i * 59;
        return `<rect x="${x}" y="4" width="59" height="40" fill="#fff" stroke="#444" stroke-width=".8"/>` +
          label(x + 29.5, 14, name, 11) + label(x + 29.5, 33, sums[i], 12);
      }).join("") + `<path d="M6 23H183" fill="none" stroke="#777" stroke-width=".8"/>`);
    return item(`주사위 ${cells.length}개를 그림처럼 빈틈없이 붙였습니다. 맞닿은 두 면의 눈 수가 같고, 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7입니다. 겉면의 눈 수를 모두 더하면 얼마입니까?`,
      block(cells, marks, "바깥에서 보이는 눈", 22), total, [
        "주사위를 한 줄로 보았을 때 한 주사위의 앞뒤 눈 수는 합이 7이지만, 다음 주사위와 붙는 두 면의 눈 수는 같습니다. 줄의 길이가 홀수면 양끝의 합이 7이고, 짝수면 양끝의 수가 같습니다.",
        ...names.map((name, i) => `${name} 방향으로는 한 줄에 ${[w, d, h][i]}개씩 있습니다. 같은 방법으로 각 줄의 양쪽 끝을 더한 값은 모두 ${sums[i]}입니다.`),
        `겉면 눈 수의 합은 ${sums.join(" + ")} = ${total}입니다.`
      ], chart);
  }

  add("e4-example-4-3", outerCuboid, [2, 2, 1, [2, 1, 4]], [4, 3, 2, [5, 1, 4]]);

  const angle = [[0, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0]];

  function twoExtremes(hard) {
    const first = hard ? straight : square;
    const arrangements = [first, angle];
    const clues = hard ? [[[0, 0, 1]], [[1, 0, 6]]] : [[], []];
    const compositions = arrangements.map((shape, index) => exteriorExtremes(shape, clues[index]));
    const [a, b] = compositions;
    const figures = arrangements.map((shape, i) => block(shape, clues[i].map(([index, face, value]) => [shape[index], face, value]), i ? "(나)" : "(가)", 22));
    const diagrams = ["best", "least"].map(extreme => group(...arrangements.map((shape, i) => {
      const name = i === 0 ? "(가)" : "(나)";
      const caption = extreme === "best" ? "최댓값" : "최솟값";
      return seamMap(shape, compositions[i][extreme].joints, `${name} ${caption}`);
    })));
    const steps = [
      "공통 눈 수란 맞닿은 두 면에 적힌 같은 수입니다. 겉면의 합은 전체 84에서 모든 공통 눈 수의 합을 두 배 하여 빼면 됩니다.",
      hard ?
        "(가)에서 연이어 맞닿은 두 곳의 공통 눈 수는 합이 7입니다. 왼쪽 끝 주사위의 윗면이 1이어서 그 주사위가 옆으로 닿을 때 1과 6은 사용할 수 없습니다. 따라서 세 곳의 공통 눈 수의 합은 7 + 2부터 7 + 5까지입니다." :
        "(가)에서 같은 주사위의 맞닿는 두 면은 서로 이웃하고 눈 수가 다릅니다. 두 눈 수의 합은 1 + 2 이상, 5 + 6 이하입니다. 네 주사위에서 이 합을 더하면 각 접점이 두 번씩 세어져, 공통 눈 수의 합은 6 이상 22 이하입니다.",
      hard ?
        "(나)에서 나란히 붙은 세 주사위의 접점 두 곳은 합이 7입니다. 꺾이는 주사위의 윗면이 6이므로 나머지 접점에 1이나 6을 쓸 수 없어, 공통 눈 수의 합도 7 + 2부터 7 + 5까지입니다." :
        "(나)에서 나란히 붙은 세 주사위의 접점 두 곳은 합이 7입니다. 나머지 접점의 공통 눈 수는 1부터 6까지이므로 공통 눈 수의 합은 8 이상 13 이하입니다.",
      `정답 그림처럼 위의 양끝값을 실제로 만들 수 있습니다. 겉면의 합은 가장 클 때 (가) ${a.best.score}, (나) ${b.best.score}이고 가장 작을 때 (가) ${a.least.score}, (나) ${b.least.score}입니다.`
    ];
    return item(`주사위 4개를 각각 그림처럼 붙였습니다. 한 주사위에서 마주 보는 두 면의 눈 수의 합은 7이고, 서로 맞닿은 두 면의 눈 수는 같습니다. ${hard ? "그림에 표시된 윗면의 눈 수는 고정합니다. " : ""}겉면 눈 수의 합의 최댓값과 최솟값을 각각 (가), (나) 순서로 구하세요.`,
      group(...figures), `최댓값: (가) ${a.best.score}, (나) ${b.best.score}; 최솟값: (가) ${a.least.score}, (나) ${b.least.score}`, steps, diagrams.join(""));
  }

  add("e4-example-4-4", twoExtremes, [false], [true]);

  function rollCells(route, bottoms = null) {
    const cells = [[0, 0]];
    for (const move of route) cells.push(at(cells.at(-1), moveVectors[move]));
    const x0 = Math.min(...cells.map(p => p[0]));
    const y0 = Math.min(...cells.map(p => p[1]));
    const centers = cells.map(([x, y]) => [16 + 22 * (x - x0), 16 + 22 * (y - y0)]);
    const height = Math.max(...centers.map(([, y]) => y)) + 16;
    const width = Math.max(...centers.map(([x]) => x)) + 16;
    const tiles = centers.map(([x, y], i) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" fill="${i ? "#fff" : "#eeeeee"}" stroke="#555" stroke-width=".8" data-roll-cell="${cells[i].join(",")}"/>`).join("");
    const path = centers.slice(1).map((b, index) => {
      const a = centers[index];
      const p = a.map((n, i) => n + (b[i] - n) * .20);
      const q = a.map((n, i) => n + (b[i] - n) * .73);
      return arrow(p, q);
    }).join("");
    const shown = bottoms ? centers.slice(1).map(([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="7" fill="white"/>${label(x, y+.5, bottoms[i], 11)}`).join("") : "";
    const start = centers[0];
    const desc = `검은 점에서 출발. ${[...route].map(move => moveNames[move]).join(", ")}${bottoms ? `. 바닥의 수 ${bottoms.join(", ")}` : ""}`;
    return svg(width, height, desc, tiles + path + `<circle cx="${start[0]}" cy="${start[1]}" r="3" fill="#222"/>` + shown);
  }

  function rolledNet(die, route) {
    let state = die;
    const lands = [...route].map(move => {
      state = turn(state, move);
      return state[1];
    });
    return item(`그림의 전개도를 접어 만든 정육면체를 출발 그림처럼 놓았습니다. 검은 점에서 시작해 화살표마다 한 칸씩 굴립니다. 격자의 아래쪽은 앞쪽입니다. 출발 칸은 빼고, 지나간 ${lands.length}개 칸에 닿은 바닥면의 수를 모두 더하면 얼마입니까?`,
      group(net(die), displayDie(die, "출발 방향"), rollCells(route)), sum(lands), [
        `전개도를 접으면 ${pairs(die)}가 마주 봅니다. 출발할 때 윗면은 ${die[0]}, 앞면은 ${die[2]}, 오른쪽 면은 ${die[4]}입니다.`,
        `한 칸 굴릴 때마다 움직이는 방향의 옆면이 바닥에 닿습니다. 그림의 화살표를 따라가며 각 칸의 바닥면을 기록하면 ${lands.join(", ")}입니다.`,
        `${lands.join(" + ")} = ${sum(lands)}입니다.`
      ], rollCells(route, lands));
  }

  add("e4-exploration-1", rolledNet, [[5, 1, 3, 2, 6, 4], "RRFF"], [[2, 6, 5, 3, 1, 4], "RFFLLBR"]);
})(typeof window !== "undefined" ? window : globalThis);
