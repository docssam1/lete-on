(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const prefix = "5-2-u5-";
  const edge = "#292929";

  function register(id, easy, hard, build) {
    pools[prefix + id] = {
      easy: easy.map(values => build(values, false)),
      hard: hard.map(values => build(values, true))
    };
  }

  function item(text, figure, answer, steps) {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${figure}</div>`,
      answer,
      solution: steps.map(step => `<p>${step}</p>`).join("")
    };
  }

  function cuboid({ sizes = [135, 58, 65], grid, omitDepth = false, bands = 0, labels = [] } = {}) {
    const [w, d, h] = sizes;
    const [x0, y0] = [((labels.length ? 229 : 270) - w - d) / 2, (155 - h - d * 0.48) / 2 + d * 0.48];
    const project = ([x, y, z]) => [x0 + x + y, y0 - y * 0.48 + z].map(n => n.toFixed(2)).join(",");
    const poly = (points, fill) =>
      `<polygon points="${points.map(project).join(" ")}" fill="${fill}" stroke="${edge}" stroke-width="1.4"/>`;
    const line = (start, end, style) => `<path d="M${project(start)} L${project(end)}" ${style}/>`;
    const top = [[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]];
    const right = [[w, 0, 0], [w, d, 0], [w, d, h], [w, 0, h]];
    const front = [[0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h]];
    const details = [poly(top, "#eeeeee"), poly(right, "#dedede"), poly(front, "#ffffff")];

    if (grid) {
      const [nx, ny, nz] = grid;
      const style = `fill="none" stroke="${edge}" stroke-width="0.85"`;
      for (let i = 1; i < nx; i++) {
        const x = w * i / nx;
        details.push(line([x, d, 0], [x, 0, 0], style), line([x, 0, 0], [x, 0, h], style));
      }
      for (let i = 1; !omitDepth && i < ny; i++) {
        const y = d * i / ny;
        details.push(line([0, y, 0], [w, y, 0], style), line([w, y, 0], [w, y, h], style));
      }
      for (let i = 1; i < nz; i++) {
        const z = h * i / nz;
        details.push(line([0, 0, z], [w, 0, z], style), line([w, 0, z], [w, d, z], style));
      }
    }

    if (bands) {
      const loops = [
        [[0, d / 2, 0], [w, d / 2, 0], [w, d / 2, h], [0, d / 2, h]],
        [[w / 2, 0, 0], [w / 2, d, 0], [w / 2, d, h], [w / 2, 0, h]]
      ];
      if (bands === 3) loops.push([[0, 0, h / 2], [w, 0, h / 2], [w, d, h / 2], [0, d, h / 2]]);
      for (const loop of loops) {
        for (const [i, start] of loop.entries()) {
          const end = loop[(i + 1) % loop.length];
          const visible = [w, 0, 0].some((face, axis) => start[axis] === face && end[axis] === face);
          if (visible) details.push(line(start, end, 'fill="none" stroke="#4a4a4a" stroke-width="3.4"'));
        }
      }
    }

    const annotation = (a, b, label, dx, dy, anchor = "middle") => {
      if (!label) return "";
      const [x, y] = project(a).split(",").map(Number);
      const [endX, endY] = project(b).split(",").map(Number);
      const startX = x + dx;
      const startY = y + dy;
      const finishX = endX + dx;
      const finishY = endY + dy;
      const at = t => `${startX + (finishX - startX) * t},${startY + (finishY - startY) * t}`;
      const space = anchor === "middle" ? 0.24 : 0.32;
      const tx = (startX + finishX) / 2 + (anchor === "start" ? 4 : 0);
      const ty = (startY + finishY) / 2 + (anchor === "start" ? 4 : 5);
      return `<path d="M${at(0)} L${at(0.5 - space)} M${at(0.5 + space)} L${at(1)}" fill="none" stroke="#777777" stroke-width="0.8" stroke-dasharray="2 2"/><text x="${tx}" y="${ty}" text-anchor="${anchor}">${label}</text>`;
    };
    details.push(
      annotation([0, 0, h], [w, 0, h], labels[0], 0, 13),
      annotation([w, 0, h], [w, d, h], labels[1], 13, 12),
      annotation([w, d, 0], [w, d, h], labels[2], 10, 0, "start")
    );

    const title = grid ? "격자가 그려진 직육면체" : bands ? "그림과 같이 둘러 묶은 직육면체" : "직육면체의 각 방향 길이";
    return `<svg role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 155" width="270" height="155" style="display:block;max-width:100%;height:auto;margin:0.25em auto;font-size:13px;fill:#252525">${details.join("")}</svg>`;
  }

  function gridFigure(grid, omitDepth = false) {
    const [w, d, h] = grid;
    const scale = Math.min(142 / w, 65 / d, 69 / h);
    return cuboid({ sizes: [w * scale, d * scale, h * scale], grid, omitDepth });
  }

  register("t1",
    [[3, 3, 3], [6, 3, 2], [3, 4, 3], [6, 4, 2], [4, 3, 5], [4, 4, 2], [7, 2, 3], [4, 5, 4], [7, 3, 3]],
    [[6, 3, 3], [6, 4, 3], [7, 3, 2], [8, 5, 2], [8, 4, 3], [6, 5, 3], [6, 2, 5], [7, 6, 2], [8, 6, 4]],
    ([w, d, h], hard) => {
      const answer = `${w * d * h}개`;
      const condition = hard ? ` 깊이 방향에서 안쪽 절단선은 생략했습니다. 깊이 방향 한 줄의 정육면체 수는 가로 방향보다 ${w - d}개 적습니다.` : " 먼저 한 층에 놓인 정육면체 수를 구해 보세요.";
      return item(`직육면체를 같은 크기의 정육면체로 나눕니다.${condition} 작은 정육면체는 모두 몇 개인가요?`,
        gridFigure([w, d, h], hard), answer,
        [hard ? `그림에서 가로로 ${w}개, 높이로 ${h}개입니다. 깊이 방향은 ${w}−${w - d}=${d}개입니다.` :
          `가로로 ${w}개, 깊이로 ${d}개, 높이로 ${h}개입니다.`,
        `따라서 모두 ${w}×${d}×${h}=<strong>${answer}</strong>입니다.`]);
    }
  );

  function gcd(a, b) {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
  }

  register("t1-2",
    [[20, 30, 10], [36, 24, 12], [45, 30, 15], [32, 48, 16], [36, 54, 18], [28, 35, 7], [50, 30, 10], [18, 48, 6], [32, 24, 8]],
    [[24, 36, 60], [30, 45, 75], [42, 63, 105], [48, 80, 112], [28, 70, 98], [36, 60, 84], [54, 90, 126], [44, 66, 110], [26, 65, 91]],
    ([w, d, h], hard) => {
      const g = gcd(gcd(w, d), h);
      const answer = `${(w / g) * (d / g) * (h / g)}개, ${12 * g}cm`;
      const condition = hard ? ` 높이는 깊이보다 ${h - d}cm 깁니다.` : "";
      return item(`직육면체를 남는 부분 없이 잘라 모두 같은 크기의 정육면체를 만듭니다.${condition} 만들 수 있는 가장 큰 정육면체의 개수와 그 정육면체 하나의 모든 모서리 길이의 합을 구하세요.`,
        cuboid({ labels: [`${w}cm`, `${d}cm`, hard ? "?" : `${h}cm`] }),
        answer, [
          `${hard ? `높이는 ${d}+${h - d}=${h}cm입니다. ` : ""}한 정육면체의 모서리는 세 방향 길이를 모두 나누어떨어지게 해야 합니다. 세 길이의 최대공약수는 ${g}입니다.`,
          `정육면체는 (${w}÷${g})×(${d}÷${g})×(${h}÷${g})개이고 모서리는 ${g}cm씩 12개입니다. 따라서 <strong>${answer}</strong>입니다.`
        ]);
    }
  );

  function intervalCount(n, min = 1) {
    const choices = n - min + 1;
    return choices * (choices + 1) / 2;
  }

  register("e1-mission-1-grid-synthetic",
    [[4, 3, 2], [5, 2, 2], [3, 3, 3], [5, 3, 2], [4, 2, 4], [4, 4, 2], [5, 3, 3], [6, 2, 3], [6, 3, 2]],
    [[4, 3, 4, 2], [5, 3, 4, 3], [5, 2, 5, 2], [6, 3, 4, 3], [4, 4, 4, 3], [3, 4, 5, 4], [5, 4, 3, 2], [6, 2, 5, 3], [7, 3, 4, 2]],
    ([w, d, h, min = 1], hard) => {
      const counts = [intervalCount(w), intervalCount(d), intervalCount(h, min)];
      const answer = `${counts.reduce((a, b) => a * b)}개`;
      return item(`그림에서 격자선을 경계로 ${hard ? `높이가 작은 정육면체 ${min}개 이상인 ` : ""}직육면체는 모두 몇 개인가요? 놓인 위치가 다르면 따로 세며, 서로 겹치는 경우와 전체도 셉니다.`,
        gridFigure([w, d, h]), answer, [
          `그림은 가로 ${w}칸, 깊이 ${d}칸, 높이 ${h}칸입니다. 한 방향에서 연속한 칸을 고르는 방법은 가로로 ${counts[0]}가지, 깊이로 ${counts[1]}가지입니다.`,
          hard ? `높이 ${min}칸부터 ${h}칸까지는 ${Array.from({ length: h - min + 1 }, (_, i) => h - min + 1 - i).join("+")}=${counts[2]}가지입니다.` : `높이 방향에서도 칸 수가 늘어날 때마다 시작 위치가 하나씩 줄어 ${counts[2]}가지입니다.`,
          `세 방향 선택을 곱하면 ${counts.join("×")}=<strong>${answer}</strong>입니다.`
        ]);
    }
  );

  register("practice-5-grid-sizes-similar",
    [[4, 3, 2], [5, 2, 3], [6, 4, 2], [7, 3, 2]],
    [[4, 3, 3], [5, 3, 2], [6, 4, 3], [7, 4, 2]],
    ([w, d, h], hard) => {
      const counts = [];
      for (let z = 1; z <= h; z++) {
        let choices = 0;
        for (let y = 1; y <= d; y++) {
          if (y === z) continue;
          choices += w - Number(y <= w) - Number(z <= w);
        }
        counts.push(choices);
      }
      const answer = String(hard ? counts.reduce((a, b) => a + b) : w * d * h);
      return item(`격자선을 따라 직육면체를 찾으세요. ${hard ? "가로·깊이·높이가 서로 다른 것만 고릅니다. " : ""}세 방향 길이가 각각 같으면 한 가지로 셉니다. 크기는 모두 몇 가지인가요?`,
        gridFigure([w, d, h]), answer, [
          `가로는 1~${w}cm, 깊이는 1~${d}cm, 높이는 1~${h}cm 중에서 고릅니다.`,
          hard ? `높이가 정해지면 깊이는 높이와 다른 것을 고릅니다. 깊이까지 정해지면 가로는 두 길이와 다른 것을 고릅니다. 높이 1cm부터 ${h}cm까지 순서대로 ${counts.join("가지, ")}가지이므로 모두 <strong>${answer}가지</strong>입니다.` :
            `위치를 세지 않으므로 세 방향에서 길이를 한 번씩 고릅니다. ${w}×${d}×${h}=<strong>${answer}가지</strong>입니다.`
        ]);
    }
  );

  register("e1-example-1-4-synthetic",
    [[8, 5, 2], [10, 6, 3], [11, 7, 4], [14, 10, 5]],
    [[4, 2, 3, 6], [5, 3, 4, 10], [6, 2, 5, 12], [7, 4, 6, 14]],
    (values, hard) => {
      const [a, b, c, knot = 0] = values;
      const h = hard ? a : c;
      const w = hard ? h * b : a;
      const d = hard ? w - c : b;
      const total = 4 * (w + d + h) + knot;
      const text = hard ? `매듭으로 ${knot}cm를 사용했고, 가로는 높이의 ${b}배이며 깊이보다 ${c}cm 깁니다.` :
        `가로와 깊이는 높이보다 각각 ${w - h}cm, ${d - h}cm 깁니다. 매듭의 길이는 생각하지 않습니다.`;
      const alt = hard ? `세 길이의 합에 ${c}를 더하면 높이가 ${2 * b + 1}번 들어갑니다. 높이는 (${w + d + h}+${c})÷${2 * b + 1}=${h}cm입니다.` :
        `세 길이의 합에서 높이를 넘어서는 부분을 빼면 높이가 3번 남습니다. 높이는 (${w + d + h}−${w - h}−${d - h})÷3=${h}cm입니다.`;
      return item(`길이가 ${total}cm인 끈으로 상자를 그림처럼 세 방향으로 한 바퀴씩 묶었습니다. ${text} 가로는 몇 cm인가요?`,
        cuboid({ bands: 3 }), `${w}cm`, [
          `${hard ? `매듭을 빼면 ${total}−${knot}=${total - knot}cm입니다. ` : ""}끈에 세 모서리 방향의 길이가 각각 네 번 들어 있으므로 세 길이의 합은 ${(total - knot)}÷4=${w + d + h}cm입니다.`,
          alt,
          `따라서 가로는 <strong>${w}cm</strong>입니다.`
        ]);
    }
  );

  register("t4-2",
    [[11, 13, 8], [16, 12, 10], [17, 15, 11], [19, 17, 10], [23, 14, 12], [24, 16, 13], [25, 19, 14], [27, 21, 16], [31, 22, 14]],
    [[14, 11, 18, 3], [16, 13, 21, 4], [18, 14, 25, 5], [21, 17, 28, 6], [22, 19, 32, 5], [25, 20, 34, 7], [27, 21, 39, 8], [29, 23, 38, 9], [33, 25, 42, 10]],
    ([w, d, h, overlap = 0], hard) => {
      const total = 4 * (w + d + h) + 3 * overlap;
      const condition = hard ? ` 높이는 깊이보다 ${h - d}cm 깁니다. 테이프를 한 바퀴 두를 때마다 양 끝을 ${overlap}cm씩 겹쳐 붙였습니다.` : " 테이프가 끝에서 겹치는 길이는 생각하지 않습니다.";
      return item(`직육면체 상자에 그림처럼 세 방향으로 테이프를 한 바퀴씩 둘렀습니다.${condition} 사용한 테이프의 길이는 모두 몇 cm인가요?`,
        cuboid({ bands: 3, labels: [`${w}cm`, `${d}cm`, hard ? "?" : `${h}cm`] }), `${total}cm`, [
          hard ? `높이는 ${d}+${h - d}=${h}cm입니다. 가로·깊이·높이는 각각 네 번씩 쓰입니다.` : "한 길이는 두 방향의 둘레에 들어가므로 가로·깊이·높이는 각각 네 번씩 쓰입니다.",
          `둘레의 합은 4×(${w}+${d}+${h})=${total - 3 * overlap}cm입니다.`,
          hard ? `겹치는 부분을 세 바퀴에 한 번씩 더하여 ${total - 3 * overlap}+3×${overlap}=<strong>${total}cm</strong>입니다.` : `따라서 테이프는 모두 <strong>${total}cm</strong>입니다.`
        ]);
    }
  );

  register("t4-4",
    [[17, 9, 8, 10], [22, 13, 11, 12], [25, 14, 12, 14], [27, 15, 13, 16], [31, 17, 15, 18], [35, 19, 17, 20], [36, 21, 19, 22], [40, 23, 21, 24], [42, 25, 22, 26]],
    [[15, 10, 9, 12], [18, 12, 11, 15], [21, 14, 13, 16], [24, 16, 15, 18], [27, 18, 17, 21], [33, 22, 19, 24], [36, 24, 21, 25], [39, 26, 23, 27], [45, 30, 25, 30]],
    ([w, d, h, knot], hard) => {
      const total = 2 * (w + d) + 4 * h + knot;
      const condition = hard ? " 깊이는 가로의 3분의 2입니다." : "";
      return item(`직육면체 상자를 그림과 같이 높이를 지나는 두 방향으로 한 바퀴씩 묶었습니다. 사용한 끈은 모두 ${total}cm이고 이 중 매듭에 ${knot}cm를 썼습니다.${condition} ㉠의 길이는 몇 cm인가요?`,
        cuboid({ bands: 2, labels: [`${w}cm`, hard ? "" : `${d}cm`, "㉠"] }), `${h}cm`, [
          `${hard ? `깊이는 ${w}÷3×2=${d}cm입니다. ` : ""}매듭을 뺀 길이는 ${total}−${knot}=${total - knot}cm입니다.`,
          `두 바퀴에 가로와 깊이는 각각 두 번, 높이는 네 번 들어갑니다. 높이 네 번의 길이는 ${total - knot}−2×(${w}+${d})=${4 * h}cm입니다.`,
          `따라서 ㉠은 ${4 * h}÷4=<strong>${h}cm</strong>입니다.`
        ]);
    }
  );

  register("e1-example-4-three-rope-shortest",
    [[7, 11, 9], [12, 17, 8], [15, 10, 13], [15, 18, 11]],
    [[13, 19, 14], [22, 14, 16], [17, 25, 15], [19, 27, 16]],
    ([w, d, h], hard) => {
      const lengths = [2 * (w + d), 2 * (d + h), 2 * (w + h)];
      const total = lengths.reduce((a, b) => a + b);
      const longest = Math.max(...lengths);
      const shortest = total / 4 - longest / 2;
      const given = hard ? `두 끈의 길이는 각각 ${lengths[0]}cm와 ${lengths[1]}cm이고, 세 끈의 길이의 합은 ${total}cm입니다.` :
        `세 끈의 길이는 각각 ${lengths.join("cm, ")}cm입니다.`;
      return item(`그림처럼 직육면체를 서로 다른 세 방향으로 한 바퀴씩 묶었습니다. ${given} 매듭의 길이를 생각하지 않을 때 가장 짧은 모서리는 몇 cm인가요?`,
        cuboid({ bands: 3 }), String(shortest), [
          `${hard ? `나머지 끈은 ${total}−${lengths[0]}−${lengths[1]}=${lengths[2]}cm입니다. ` : ""}세 방향 길이가 각각 네 번씩 들어가므로 세 길이의 합은 ${total}÷4=${total / 4}cm입니다.`,
          `가장 긴 끈은 긴 두 모서리 방향을 지나는 것이므로 두 길이의 합은 ${longest}÷2=${longest / 2}cm입니다.`,
          `따라서 가장 짧은 모서리는 ${total / 4}−${longest / 2}=<strong>${shortest}cm</strong>입니다.`
        ]);
    }
  );
})(typeof window !== "undefined" ? window : globalThis);
