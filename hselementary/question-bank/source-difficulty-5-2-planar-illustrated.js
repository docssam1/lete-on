// 5-2 심화 분수의 곱셈·합동과 대칭·소수의 곱셈 그림 문항.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const repeat = (count, build) => Array.from({ length: count }, (_, index) => build(index));

  function fraction(n, d = 1) {
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    return [n / a, d / a];
  }

  const minus = ([a, b], [c, d]) => fraction(a * d - b * c, b * d);
  const times = ([a, b], [c, d]) => fraction(a * c, b * d);
  const ratio = ([n, d]) => d === 1 ? String(n) : `${n}/${d}`;
  const mixed = ([n, d]) => d === 1 ? String(n) : n < d ? `${n}/${d}` : `${Math.floor(n / d)} ${n % d}/${d}`;
  const point = ([x, y]) => `${Number(x.toFixed(3))},${Number(y.toFixed(3))}`;
  const shape = (points, fill = "none", region = "") =>
    `<polygon data-region="${region}" points="${points.map(point).join(" ")}" fill="${fill}" stroke="#242424" stroke-width="1.55"/>`;
  const line = ([x1, y1], [x2, y2]) =>
    `<line x1="${Number(x1.toFixed(3))}" y1="${Number(y1.toFixed(3))}" x2="${Number(x2.toFixed(3))}" y2="${Number(y2.toFixed(3))}" stroke="#242424" stroke-width="1.45"/>`;
  const label = ([x, y], value, anchor = "middle") =>
    `<text x="${Number(x.toFixed(3))}" y="${Number(y.toFixed(3))}" text-anchor="${anchor}">${value}</text>`;

  function diagram(name, title, view, content) {
    return `<svg xmlns="http://www.w3.org/2000/svg" data-figure="${name}" width="${view[2]}" height="${view[3]}" viewBox="${view.join(" ")}" style="display:block;margin:4px auto 0;max-width:100%;height:auto;color:#242424" role="img" aria-label="${title}"><g fill="#242424" font-size="13" font-family="inherit">${content}</g></svg>`;
  }

  function item(prompt, picture, answer, steps, answerVisual) {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${picture}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? { answerVisual, answerVisualStatus: "verified-reconstruction" } : {})
    };
  }

  function register(id, build, easy, hard) {
    pools[id] = { easy: easy.map(build), hard: hard.map(build) };
  }

  function dimension(a, b, value, labelPoint) {
    const horizontal = a[1] === b[1];
    const tick = ([x, y]) => horizontal ? line([x, y - 3], [x, y + 3]) : line([x - 3, y], [x + 3, y]);
    return line(a, b) + tick(a) + tick(b) + label(labelPoint, value, horizontal ? "middle" : "end");
  }

  function shadedRectangle({ width, white, height }) {
    const shaded = minus(width, white);
    const area = times(shaded, height);
    const value = ([n, d]) => n / d;
    const scale = Math.min(164 / value(width), 68 / value(height));
    const x = 69, y = 55, right = x + scale * value(width), bottom = y + scale * value(height);
    const split = x + scale * value(white);
    const picture = diagram("shaded-rectangle", "왼쪽은 흰색이고 오른쪽은 회색인 직사각형", [0, 0, 246, 139],
      shape([[x, y], [right, y], [right, bottom], [x, bottom]], "none", "whole") +
      shape([[split, y], [right, y], [right, bottom], [split, bottom]], "#c6c6c6", "shaded") +
      dimension([x, 19], [right, 19], `${mixed(width)} cm`, [(x + right) / 2, 14]) +
      dimension([x, 42], [split, 42], `${mixed(white)} cm`, [(x + split) / 2, 35]) +
      dimension([x - 9, y], [x - 9, bottom], `${mixed(height)} cm`, [x - 13, (y + bottom) / 2 + 4]));
    return item(
      `직사각형의 전체 가로는 ${mixed(width)} cm, 세로는 ${mixed(height)} cm입니다. 왼쪽 흰 부분의 가로가 ${mixed(white)} cm일 때 색칠한 부분의 넓이를 구하세요.`,
      picture, `${mixed(area)}cm²`, [
        `색칠한 부분의 가로는 전체 가로에서 흰 부분의 가로를 뺀 ${mixed(width)}−${mixed(white)}=${mixed(shaded)} (cm)입니다.`,
        `색칠한 부분도 직사각형이므로 넓이는 ${mixed(shaded)}×${mixed(height)}=${mixed(area)} (cm²)입니다.`
      ]);
  }

  register("5-2-u2-practice-3-shaded-similar", shadedRectangle,
    repeat(9, i => ({ width: fraction(8 + i), white: fraction(7 + 2 * i, 2), height: fraction(3 + i % 3) })),
    repeat(9, i => ({ width: fraction(19 + 4 * i, 3), white: fraction(9 + 2 * i, 5), height: fraction(9 + 2 * i, 4) })));

  const midpoint = ([x, y], [u, v]) => [(x + u) / 2, (y + v) / 2];
  const midpoints = polygon => polygon.map((p, i) => midpoint(p, polygon[(i + 1) % polygon.length]));

  function shadedSquare({ side, givenPerimeter }) {
    const outside = [[37, 14], [141, 14], [141, 118], [37, 118]];
    const diamond = midpoints(outside), core = midpoints(diamond);
    const perimeter = times(side, fraction(4));
    const wholeArea = times(side, side), answer = times(wholeArea, fraction(1, 4));
    const labels = givenPerimeter
      ? label([150, 70], `둘레 ${mixed(perimeter)} cm`, "start")
      : line([149, 14], [156, 14]) + line([153, 14], [153, 118]) + line([149, 118], [156, 118]) +
        label([158, 70], `${mixed(side)} cm`, "start");
    return item(
      `그림과 같이 정사각형의 네 변의 가운데점을 이어 새 정사각형을 만들고, 한 번 더 같은 방법을 적용했습니다. 바깥 정사각형의 ${givenPerimeter ? "둘레" : "한 변의 길이"}가 ${mixed(givenPerimeter ? perimeter : side)} cm일 때 색칠한 부분의 넓이를 구하세요.`,
      diagram("midpoint-squares", "가운데점을 두 번 이어 만든 정사각형 세 개", [0, 0, 244, 131],
        shape(outside, "none", "whole") + shape(diamond, "none", "first") + shape(core, "#c6c6c6", "shaded") + labels),
      `${mixed(answer)}cm²`, [
        ...(givenPerimeter ? [`정사각형의 네 변의 길이가 같으므로 바깥 정사각형의 한 변은 ${mixed(perimeter)}÷4=${mixed(side)} (cm)입니다.`] : []),
        "변의 가운데점을 이으면 네 모서리에 생기는 직각삼각형의 넓이 합이 바로 바깥 정사각형 넓이의 절반입니다. 따라서 새 정사각형의 넓이는 바깥 넓이의 절반입니다.",
        `같은 방법을 두 번 적용했으므로 색칠한 정사각형은 맨 바깥 정사각형 넓이의 1/4입니다. 따라서 (${mixed(side)}×${mixed(side)})÷4=${mixed(wholeArea)}÷4=${mixed(answer)} (cm²)입니다.`
      ]);
  }

  register("5-2-u2-practice-35-midpoint-similar", shadedSquare,
    repeat(9, i => ({ side: fraction(8 + 2 * i), givenPerimeter: false })),
    repeat(9, i => ({ side: fraction(27 + 5 * i, 6), givenPerimeter: true })));

  const interpolate = ([x, y], [u, v], fraction) => [x + (u - x) * fraction, y + (v - y) * fraction];
  function fifthsTicks(a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    const tx = -2.8 * dy / length, ty = 2.8 * dx / length;
    return repeat(4, i => {
      const [x, y] = interpolate(a, b, (i + 1) / 5);
      return line([x - tx, y - ty], [x + tx, y + ty]);
    }).join("");
  }

  function fifthsTriangle({ left, bottom, right, scale, outsideGiven }) {
    const a = [128, 20], b = [29, 139], c = [227, 139];
    const d = interpolate(a, b, left / 5);
    const e = interpolate(b, c, bottom / 5);
    const f = interpolate(a, c, right / 5);
    const outside = [left * right, (5 - left) * bottom, (5 - right) * (5 - bottom)];
    const outsideSum = outside.reduce((sum, next) => sum + next, 0);
    const numerator = outsideGiven ? outsideSum : 25 - outsideSum;
    const given = times(fraction(numerator), scale);
    const answer = times(fraction(25), scale);
    const picture = diagram("triangle-fifths", "각 변을 5등분하고 세 점을 이어 만든 안쪽 삼각형", [0, 0, 256, 163],
      shape([a, b, c], "none", "whole") + shape([d, e, f], "#c6c6c6", "shaded") +
      fifthsTicks(a, b) + fifthsTicks(b, c) + fifthsTicks(a, c) +
      label([a[0], a[1] - 6], "ㄱ") + label([b[0] - 11, b[1] + 8], "ㄴ") + label([c[0] + 11, c[1] + 8], "ㄷ") +
      label([d[0] - 8, d[1] - 5], "ㄹ") + label([e[0], e[1] + 17], "ㅁ") + label([f[0] + 8, f[1] - 4], "ㅂ"));
    return item(
      `삼각형 ㄱㄴㄷ의 각 변을 5등분한 뒤 ㄹ, ㅁ, ㅂ을 이었습니다. ${outsideGiven ? "색칠하지 않은 세 삼각형의 넓이 합이" : "색칠한 삼각형의 넓이가"} ${mixed(given)} cm²일 때 삼각형 ㄱㄴㄷ의 넓이를 구하세요.`,
      picture, `${mixed(answer)}cm²`, [
        "같은 꼭짓점에서 만나는 두 변의 길이가 각각 전체의 몇 분의 몇인지 읽습니다. 두 분수를 곱하면 바깥 작은 삼각형의 넓이가 전체에서 차지하는 분수가 됩니다.",
        `세 모서리 삼각형은 각각 ${left}/5×${right}/5=${outside[0]}/25, ${5 - left}/5×${bottom}/5=${outside[1]}/25, ${5 - right}/5×${5 - bottom}/5=${outside[2]}/25입니다.`,
        outsideGiven ? `세 모서리의 합은 전체의 ${outsideSum}/25입니다.` : `색칠한 삼각형의 넓이는 전체의 1−${outsideSum}/25=${numerator}/25입니다.`,
        `따라서 삼각형 ㄱㄴㄷ의 넓이는 ${mixed(given)}÷(${numerator}/25)=${mixed(answer)} (cm²)입니다.`
      ]);
  }

  const fifthsCases = (rows, outsideGiven) => rows.map(([left, bottom, right, n, d]) =>
    ({ left, bottom, right, scale: fraction(n, d), outsideGiven }));
  register("5-2-u2-practice-52-fifths-similar", fifthsTriangle,
    fifthsCases([[2,2,2,2], [3,3,3,3], [1,1,1,4], [4,4,4,5], [4,1,1,6], [1,4,4,7], [1,1,2,8], [4,4,3,9], [2,3,4,10]], false),
    fifthsCases([[1,4,2,11,2], [4,1,3,13,2], [1,3,2,15,2], [4,2,3,17,3], [2,4,1,19,3], [3,1,4,20,3], [2,1,1,23,4], [3,4,4,25,4], [2,3,1,27,4]], true));

  function segment({ a, b, c, d, overlap }) {
    const first = fraction(a, b), second = fraction(b, c);
    const total = a + b + c + d;
    const ab = a + b, abc = a + b + c, cd = c + d, bcd = b + c + d;
    const dx = 219 / total;
    const points = [0, a, ab, abc, total].map(n => [24 + dx * n, 23]);
    const picture = diagram("segment-chain", "가, 나, 다, 라, 마가 왼쪽에서 오른쪽으로 차례대로 놓인 선분", [0, 0, 268, 55],
      line(points[0], points[4]) + points.map(([x, y], i) =>
        line([x, y - 5], [x, y + 5]) + label([x, y + 20], ["가", "나", "다", "라", "마"][i])).join(""));
    const common = `가와 나 사이의 거리는 나와 다 사이의 거리의 ${ratio(first)}이고, 나와 다 사이의 거리는 다와 라 사이의 거리의 ${ratio(second)}입니다.`;
    return item(
      `${common} ${overlap ? `가와 다 사이는 ${ab} cm, 나와 마 사이는 ${bcd} cm` : `가와 라 사이는 ${abc} cm, 다와 마 사이는 ${cd} cm`}입니다. 가와 마 사이의 거리를 구하세요.`,
      picture, `${total}cm`, [
        `가나, 나다, 다라의 길이를 다라 길이와 비교하면 각각 ${ratio(times(first, second))}, ${ratio(second)}, 1배입니다.`,
        overlap
          ? `가다의 길이는 다라 길이의 ${mixed(fraction(ab, c))}배이므로 다라의 길이는 ${ab}÷(${mixed(fraction(ab, c))})=${c} (cm)입니다. 나다의 길이는 ${c}×${ratio(second)}=${b} (cm)입니다.`
          : `가라의 길이는 다라 길이의 ${mixed(fraction(abc, c))}배이므로 다라의 길이는 ${abc}÷(${mixed(fraction(abc, c))})=${c} (cm)입니다.`,
        overlap
          ? `가다와 나마를 더하면 나다가 두 번 들어갑니다. 가마는 ${ab}+${bcd}−${b}=${total} (cm)입니다.`
          : `가라와 다마를 더하면 다라가 두 번 들어갑니다. 가마는 ${abc}+${cd}−${c}=${total} (cm)입니다.`
      ]);
  }

  register("5-2-u2-practice-59-segment-similar", segment,
    repeat(9, i => {
      const step = 4 + i;
      return { a: step, b: step * 2, c: step * 2, d: step + 6 + i % 2, overlap: false };
    }),
    repeat(9, i => ({
      a: (3 + i % 3) * (i + 3), b: (5 + i % 3) * (i + 3),
      c: (8 + i % 3) * (i + 3), d: (4 + i % 2) * (i + 3), overlap: true
    })));

  const radians = degrees => degrees * Math.PI / 180;
  const ray = (p, length, degrees) => [p[0] + length * Math.cos(radians(degrees)), p[1] + length * Math.sin(radians(degrees))];

  function sector(vertex, first, second, radius, fill) {
    const direction = p => Math.atan2(p[1] - vertex[1], p[0] - vertex[0]) * 180 / Math.PI;
    const start = direction(first), finish = direction(second);
    const sweep = (finish - start + 360) % 360 < 180 ? 1 : 0;
    return `<path d="M${point(vertex)} L${point(ray(vertex, radius, start))} A${radius} ${radius} 0 0 ${sweep} ${point(ray(vertex, radius, finish))} Z" fill="${fill}"/>`;
  }

  function equilateralAngles({ alpha, beta, exterior }) {
    const n = [39, 159], d = [199, 159], extension = [235, 159];
    const g = ray(n, 160, -60);
    const secondSide = 160 * Math.sin(radians(beta)) / Math.sin(radians(alpha + beta));
    const m = ray(n, secondSide, alpha - 60), r = ray(n, secondSide, alpha);
    const angleSector = sector(m, n, g, 13, "#c6c6c6");
    const geometry = shape([g, n, d], "none", "first") + shape([n, m, r], "none", "second") + line(g, m) + line(d, r);
    const extensionLine = exterior ? line(d, extension) + label([extension[0] + 2, extension[1] + 14], "ㅇ") : "";
    const vertexLabels = label([g[0], g[1] - 6], "ㄱ") + label([n[0] - 11, n[1] + 11], "ㄴ") + label([d[0] + 9, d[1] - 3], "ㄷ") +
      label([m[0] + 9, m[1] - 6], "ㅁ") + label([r[0] + 5, r[1] + 15], "ㄹ");
    const picture = diagram("equilateral-rotation", "공통 꼭짓점 ㄴ인 두 정삼각형과 각 ㄴㅁㄱ", [0, 0, 251, 242],
      angleSector + geometry + extensionLine + vertexLabels);
    const answer = 180 - alpha - beta;
    const answerVisual = diagram("equilateral-rotation-proof", `각 ㄹㄴㄷ은 ${alpha}도, 각 ㄴㄷㄹ은 ${beta}도, 각 ㄴㅁㄱ과 ㄴㄹㄷ은 모두 ${answer}도`, [0, 0, 251, 278],
      angleSector + sector(r, n, d, 13, "#c6c6c6") + sector(n, r, d, 19, "#ececec") + sector(d, n, r, 19, "#ececec") +
      geometry + vertexLabels + label([125.5, 253], `∠ㄹㄴㄷ = ${alpha}°　 ∠ㄴㄷㄹ = ${beta}°`) +
      label([125.5, 272], `∠ㄴㅁㄱ = ∠ㄴㄹㄷ = ${answer}°`));
    return item(
      `삼각형 ㄱㄴㄷ과 삼각형 ㄴㄹㅁ은 모두 정삼각형입니다. ${exterior
        ? `ㄴㄷ을 ㄷ 너머 ㅇ까지 연장했습니다. ∠ㅁㄴㄷ=${60 - alpha}°, ∠ㅇㄷㄹ=${180 - beta}°일 때`
        : `∠ㄹㄴㄷ=${alpha}°, ∠ㄴㄷㄹ=${beta}°일 때`} 색칠한 각 ㄴㅁㄱ의 크기를 구하세요.`,
      picture, `${answer}°`, [
        ...(exterior ? [
          `∠ㅁㄴㄹ은 정삼각형의 한 각이므로 60°입니다. 따라서 ∠ㄹㄴㄷ=60°−${60 - alpha}°=${alpha}°입니다.`,
          `ㄴ, ㄷ, ㅇ은 한 직선 위에 있으므로 ∠ㄴㄷㄹ=180°−${180 - beta}°=${beta}°입니다.`
        ] : []),
        `삼각형 ㄴㄷㄹ에서 세 각의 합은 180°이므로 ∠ㄴㄹㄷ=180°−${alpha}°−${beta}°=${answer}°입니다.`,
        `ㄴ을 중심으로 시계 방향으로 60° 돌리면 ㅁ은 ㄹ로, ㄱ은 ㄷ으로 옮겨집니다. 회전하면 각의 크기는 그대로이므로 ∠ㄴㅁㄱ=∠ㄴㄹㄷ=${answer}°입니다.`
      ], answerVisual);
  }

  const angles = (rows, exterior) => rows.map(([alpha, beta]) => ({ alpha, beta, exterior }));
  register("5-2-u3-e4-example-2", equilateralAngles,
    angles([[20, 18], [25, 25], [32, 23], [39, 17]], false),
    angles([[29, 25], [36, 25], [42, 28], [45, 30]], true));

  register("5-2-u3-e4-example-2-original", equilateralAngles,
    angles([[23, 16]], false),
    angles([[33, 24]], true));

  function trapezoid({ bottom, top, height, inference }) {
    const scale = Math.min(158 / top, 94 / height);
    const g = [51, 123], r = [g[0], g[1] - height * scale];
    const n = [g[0] + bottom * scale, g[1]], d = [g[0] + top * scale, r[1]];
    const m = midpoint(n, d);
    const rightAngle = ([x, y], side) =>
      line([x + 8, y], [x + 8, y + side * 8]) + line([x + 8, y + side * 8], [x, y + side * 8]);
    const lengthMark = (a, b, value) =>
      `<path d="M${point(a)} Q${point([(a[0] + b[0]) / 2, a[1] + (a[1] < 100 ? -13 : 13)])} ${point(b)}" fill="none" stroke="#505050" stroke-width="1" stroke-dasharray="3 2"/>` +
      label([(a[0] + b[0]) / 2, a[1] + (a[1] < 100 ? -10 : 19)], `${value} cm`);
    const outline = shape([g, n, d, r], "none", "whole") + line(g, m) + line(r, m) + rightAngle(g, -1) + rightAngle(r, 1);
    const dimensions = lengthMark(r, d, top) + lengthMark(g, n, bottom);
    const labels =
      label([g[0] - 7, (g[1] + r[1]) / 2 + 4], `${height} cm`, "end") +
      label([g[0] - 9, g[1] + 9], "ㄱ") + label([n[0] + 8, n[1] + 11], "ㄴ") + label([d[0] + 10, d[1] + 4], "ㄷ") +
      label([r[0] - 9, r[1] - 2], "ㄹ") + label([m[0] + 12, m[1] + 4], "ㅁ");
    const picture = diagram("trapezoid-midpoint", "직각 두 개가 있는 사다리꼴에서 변 ㄴㄷ의 가운데점 ㅁ을 ㄱ과 ㄹ에 이은 그림", [0, 0, 247, 177],
      outline + (inference ? "" : dimensions) + labels);
    const wholeArea = fraction((top + bottom) * height, 2);
    const answer = fraction((top + bottom) * height, 4);
    const multiplier = fraction(bottom, height);
    const halfHeightGuide = `<path d="M${point([g[0], m[1]])} H${Number(m[0].toFixed(3))}" fill="none" stroke="#505050" stroke-width="1.1" stroke-dasharray="4 3"/>`;
    const answerVisual = diagram("trapezoid-midpoint-proof", `점 ㅁ이 높이의 가운데에 있는 사다리꼴에서 삼각형 ㄱㄹㅁ의 넓이는 ${mixed(answer)} 제곱센티미터`, [0, 0, 247, 177],
      shape([g, r, m], "#c6c6c6", "target") + outline + halfHeightGuide + dimensions + labels +
      label([123.5, 160], `△ㄱㄹㅁ의 넓이 = ${mixed(answer)} cm²`));
    return item(
      `사다리꼴 ㄱㄴㄷㄹ에서 선분 ㄱㄹ은 윗변 ㄷㄹ과 아랫변 ㄱㄴ에 수직이고, 점 ㅁ은 변 ㄴㄷ의 가운데점입니다. ${inference
        ? `ㄱㄹ은 ${height} cm이고, ㄱㄴ은 ㄱㄹ의 ${mixed(multiplier)}배입니다. ㄷㄹ은 ㄱㄴ보다 ${top - bottom} cm 깁니다.`
        : `ㄱㄴ은 ${bottom} cm, ㄷㄹ은 ${top} cm, ㄱㄹ은 ${height} cm입니다.`} 삼각형 ㄱㄹㅁ의 넓이를 구하세요.`,
      picture, `${mixed(answer)}cm²`, [
        ...(inference ? [`아랫변 ㄱㄴ은 ${height}×${mixed(multiplier)}=${bottom} (cm), 윗변 ㄷㄹ은 ${bottom}+${top - bottom}=${top} (cm)입니다.`] : []),
        `점 ㅁ은 두 밑변 사이의 높이 가운데에 있습니다. 따라서 △ㄱㄴㅁ과 △ㄹㅁㄷ은 각각 ㄱㄴ, ㄷㄹ을 밑변으로 보면 둘 다 높이가 ${height}÷2=${mixed(fraction(height, 2))} (cm)입니다.`,
        `두 삼각형의 넓이 합은 밑변 길이의 합에 높이의 절반을 곱하고 2로 나눈 값이므로 사다리꼴 넓이의 절반입니다. 따라서 남은 △ㄱㄹㅁ의 넓이도 사다리꼴 넓이의 절반입니다.`,
        `사다리꼴의 넓이는 (${bottom}+${top})×${height}÷2=${mixed(wholeArea)} (cm²)이므로 △ㄱㄹㅁ의 넓이는 ${mixed(wholeArea)}÷2=${mixed(answer)} (cm²)입니다.`
      ], answerVisual);
  }

  const trapezoidRows = (rows, inference) => rows.map(([bottom, top, height]) => ({ bottom, top, height, inference }));
  register("5-2-u3-e4-mission-6", trapezoid,
    trapezoidRows([[6, 14, 6], [9, 15, 8], [10, 18, 6], [14, 18, 9]], false),
    trapezoidRows([[12, 17, 8], [14, 21, 10], [15, 24, 12], [18, 25, 15]], true));

  register("5-2-u3-e4-mission-6-original", trapezoid,
    trapezoidRows([[8, 16, 7]], false),
    trapezoidRows([[15, 21, 10]], true));

  function digitPuzzle([multiplierDigit, tail, showAnswer = false]) {
    const fill = String(tail).padStart(2, "0");
    const multiplier = 100 + multiplierDigit;
    const digitC = repeat(10, c => c).filter(c => (multiplierDigit * c) % 10 === tail % 10);
    const digitAWeight = 11000 - multiplier * 100;
    const digitBWeight = multiplier * 10 - 100;
    const bFor = (a, c) => (digitAWeight * a + tail - multiplier * c) / digitBWeight;
    const valid = (a, b, c) => Number.isInteger(b) && b >= 0 && b <= 9 && new Set([a, b, c]).size === 3;
    const candidates = digitC.map(c => repeat(9, i => {
      const a = i + 1;
      return [a, bFor(a, c), c];
    }).filter(values => valid(...values)));
    const [a, b, c] = candidates.flat()[0];
    const digits = (value, y) => [...value].map((digit, i) => label([38 + 19 * i, y], digit)).join("");
    const picture = diagram("decimal-digit-puzzle", `㉠.㉡㉢ 곱하기 10.${multiplierDigit}는 ㉠㉠.㉡${fill}`, [0, 0, 170, 79],
      digits("  ㉠.㉡㉢", 20) + digits(`  10.${multiplierDigit}`, 39) + label([34, 39], "×") +
      line([25, 46], [143, 46]) + digits(`㉠㉠.㉡${fill}`, 67));
    const written = `㉠=${a}, ㉡=${b}, ㉢=${c}`;
    const answerVisual = showAnswer ? diagram("decimal-digit-answer", written, [0, 0, 170, 79],
      digits(`  ${a}.${b}${c}`, 20) + digits(`  10.${multiplierDigit}`, 39) + label([34, 39], "×") +
      line([25, 46], [143, 46]) + digits(`${a}${a}.${b}${fill}`, 67)) : "";
    return item(
      "아래 소수의 곱셈이 성립하도록 ㉠, ㉡, ㉢을 구하세요. 세 기호는 서로 다른 숫자를 나타내며 ㉠은 0이 아닙니다.",
      picture, written, [
        `소수점을 빼고 보면 ㉠㉡㉢×${multiplier}=㉠㉠㉡${fill}입니다. 곱의 일의 자리인 ${tail % 10}은 ${multiplierDigit}×㉢의 일의 자리이므로 ㉢ 후보는 ${digitC.join(", ")}입니다.`,
        `자리값으로 풀어 쓰면 (100×㉠+10×㉡+㉢)×${multiplier}=11000×㉠+100×㉡+${tail}입니다. 양쪽의 같은 부분을 빼면 ${digitBWeight}×㉡=${digitAWeight}×㉠+${tail}−${multiplier}×㉢입니다.`,
        `㉢의 각 후보와 ㉠에 1부터 9까지를 넣고 오른쪽을 ${digitBWeight}로 나눕니다. ㉡이 한 자리 정수이면서 세 숫자가 서로 다른 경우를 ㉢별로 따지면 ${digitC.map((digit, i) =>
          `${digit}일 때 ${candidates[i].length ? candidates[i].map(([x, y]) => `(㉠, ㉡)=(${x}, ${y})`).join(", ") : "가능한 경우 없음"}`).join(", ")}입니다.`,
        `확인하면 ${a}.${b}${c}×10.${multiplierDigit}=${a}${a}.${b}${fill}이므로 ${written}입니다.`
      ], answerVisual);
  }

  register("5-2-u4-t2-4", digitPuzzle,
    [[1, 9], [1, 49], [7, 26], [7, 75]],
    [[5, 5], [5, 25], [5, 30], [5, 60]]);
  register("5-2-u4-practice-53-original", digitPuzzle,
    [[1, 69, true]], [[5, 80, true]]);
})(typeof window !== "undefined" ? window : globalThis);
