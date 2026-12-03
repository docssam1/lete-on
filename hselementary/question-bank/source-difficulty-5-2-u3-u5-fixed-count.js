// Fixed four-item difficulty pools for triangles and packing.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const list = (count, build) => Array.from({ length: count }, (_, i) => build(i));
  const make = (text, answer, steps) => ({
    prompt: `<div data-four-up-balanced><p>${text}</p></div>`,
    answer,
    solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });
  const add = (id, build, easy, hard) => {
    pools[id] = { easy: easy.map(build), hard: hard.map(build) };
  };

  function triangleLengths({ rods, perimeter, even, loose }) {
    const valid = new Map();
    for (let i = 0; i < rods.length - 2; i++) {
      for (let j = i + 1; j < rods.length - 1; j++) {
        for (let k = j + 1; k < rods.length; k++) {
          const a = rods[i], b = rods[j], c = rods[k], total = a + b + c;
          if (a + b <= c) continue;
          if (perimeter && !(perimeter[0] <= total && total <= perimeter[1])) continue;
          if (even && total % 2) continue;
          valid.set(`${a}, ${b}, ${c}`, c);
        }
      }
    }
    const longest = [...new Set(valid.values())].sort((a, b) => a - b);
    const grouped = longest.map(c => [c, [...valid].filter(([, side]) => side === c).map(([combo]) => combo)]);
    const boundary = perimeter ? ` 둘레가 ${perimeter[0]} cm 이상 ${perimeter[1]} cm 이하인 것만 셉니다.`
      : even ? " 둘레의 길이를 cm로 나타냈을 때 짝수인 것만 셉니다." : "";
    const request = loose ? "서로 다른 삼각형은 모두 몇 개인가요?" : "서로 다른 삼각형은 모두 몇 가지인가요?";
    const pieces = loose ? "선분" : "나무 도막";
    return make(`길이가 ${rods.map(n => `${n} cm`).join(", ")}인 ${pieces}이 있습니다. 이 중 세 개를 골라 삼각형을 만듭니다. 세 변의 길이가 같은 삼각형은 한 가지로 봅니다.${boundary} ${request}`,
      `${valid.size}${loose ? "개" : "가지"}`, [
        "가장 긴 변을 하나씩 고릅니다. 짧은 두 변의 길이의 합이 가장 긴 변보다 커야 삼각형이 됩니다.",
        ...(perimeter ? [`세 변의 합이 ${perimeter[0]} cm 이상 ${perimeter[1]} cm 이하인 조합만 남깁니다.`]
          : even ? ["세 변의 합이 짝수인 조합만 남기고, 세 길이가 같은 조합은 한 번만 셉니다."] : []),
        `가장 긴 변이 ${grouped.map(([c, combos]) => `${c} cm일 때 ${combos.length}가지`).join(", ")}입니다.`,
        `가능한 세 변의 길이는 ${[...valid.keys()].map(combo => `(${combo})`).join(", ")}입니다. 모두 ${valid.size}가지입니다.`
      ]);
  }

  add("5-2-u3-t1-2", triangleLengths,
    [[3, 5, 7, 10, 13], [4, 5, 7, 11, 14], [5, 6, 9, 13, 16], [4, 7, 8, 9, 12]]
      .map(rods => ({ rods, loose: true })),
    [{ rods: [3, 5, 7, 8, 11, 13], perimeter: [17, 24] }, { rods: [4, 6, 7, 9, 11, 15], perimeter: [19, 29] },
      { rods: [3, 6, 8, 10, 12, 17], perimeter: [22, 30] }, { rods: [5, 7, 8, 11, 13, 16], perimeter: [25, 33] }]
      .map(input => ({ ...input, loose: true })));

  add("5-2-u3-t2-2", triangleLengths,
    [[3, 4, 5, 11], [3, 4, 5, 8], [3, 4, 5, 7], [4, 5, 7, 8]].map(rods => ({ rods })),
    [[3, 3, 5, 6, 8, 9], [4, 4, 4, 7, 9, 10], [3, 5, 5, 7, 8, 12], [4, 6, 6, 6, 9, 11]]
      .map(rods => ({ rods, even: true })));

  function triangleAngles({ choices, third }) {
    const pairs = [];
    for (let i = 0; i < choices.length - 1; i++) {
      for (let j = i + 1; j < choices.length; j++) {
        const a = choices[i], b = choices[j], c = 180 - a - b;
        if (c <= 0 || (third && !(third[0] <= c && c <= third[1]))) continue;
        pairs.push([a, b, c]);
      }
    }
    const extras = third ? ` 나머지 한 각의 크기는 ${third[0]}° 이상 ${third[1]}° 이하입니다.` : "";
    return make(`길이가 정해진 한 변의 양 끝 각을 ${choices.map(a => `${a}°`).join(", ")} 중 서로 다른 두 각으로 정해 삼각형을 그리려고 합니다.${extras} 모양과 크기가 서로 다른 삼각형은 모두 몇 가지인가요?`,
      `${pairs.length}가지`, [
        "두 각의 합이 180°보다 작으면 나머지 한 각의 크기는 180°에서 그 합을 뺀 값입니다. 양 끝 각의 순서만 바꾸면 같은 삼각형이 됩니다.",
        ...(third ? [`나머지 각이 ${third[0]}° 이상 ${third[1]}° 이하이려면 양 끝 각의 합이 ${180 - third[1]}° 이상 ${180 - third[0]}° 이하여야 합니다.`] : []),
        `가능한 양 끝 각은 ${pairs.map(([a, b]) => `(${a}°, ${b}°)`).join(", ")}이므로 ${pairs.length}가지입니다.`
      ]);
  }
  add("5-2-u3-t1-3", triangleAngles,
    [[25, 40, 68, 112], [30, 45, 70, 145], [50, 70, 100, 131], [45, 55, 125, 150]].map(choices => ({ choices })),
    [{ choices: [20, 35, 50, 65, 85, 110], third: [35, 80] }, { choices: [24, 36, 48, 72, 96, 120], third: [32, 65] },
      { choices: [30, 42, 57, 72, 81, 108], third: [20, 44] }, { choices: [26, 40, 54, 75, 94, 118], third: [36, 65] }]);

  function thirdSide({ a, b, perimeter }) {
    const difference = Math.abs(a - b), total = a + b;
    const low = Math.max(difference + 1, perimeter ? perimeter[0] - total : 1);
    const high = Math.min(total - 1, perimeter ? perimeter[1] - total : total - 1);
    const count = high - low + 1;
    return make(`삼각형의 두 변의 길이는 ${a} cm와 ${b} cm입니다.${perimeter ? ` 둘레는 ${perimeter[0]} cm 이상 ${perimeter[1]} cm 이하입니다.` : ""} 나머지 한 변의 길이를 자연수 cm로 나타낼 때 가능한 값은 모두 몇 개인가요?`,
      `${count}개`, [
        `나머지 변의 길이는 두 변의 차 ${difference} cm보다 크고, 두 변의 합 ${total} cm보다 작아야 합니다.`,
        ...(perimeter ? [`둘레에서 알려진 두 변의 합 ${total} cm를 빼면 나머지 변은 ${perimeter[0] - total} cm 이상 ${perimeter[1] - total} cm 이하입니다.`] : []),
        `조건을 모두 만족하는 자연수는 ${low}부터 ${high}까지입니다. ${high}−${low}+1=${count}(개)입니다.`
      ]);
  }
  add("5-2-u3-t2", thirdSide,
    [[4, 2], [5, 3], [6, 4], [7, 5]].map(([a, b]) => ({ a, b })),
    [{ a: 14, b: 9, perimeter: [29, 40] }, { a: 18, b: 12, perimeter: [42, 61] },
      { a: 21, b: 13, perimeter: [39, 56] }, { a: 25, b: 14, perimeter: [55, 82] }]);
  const product = dimensions => dimensions.reduce((a, b) => a * b, 1);

  function exactPacking({ object, carton }) {
    const capacity = product(carton) / product(object);
    const [a,b,c] = object;
    const [cols,rows,layers] = carton.map((length, i) => length / object[i]);
    return make(`가로·세로·높이가 각각 ${carton.join(" cm, ")} cm인 큰 상자에, 세 모서리의 길이가 ${a} cm, ${b} cm, ${c} cm인 물건을 넣습니다. 방향을 바꾸어 넣을 수 있을 때 최대 몇 개를 넣을 수 있나요?`,
      `${capacity}개`, [
        `가로 방향으로 ${cols}개, 세로 방향으로 ${rows}개씩 놓고 같은 층을 ${layers}층 쌓으면 빈틈이 없습니다.`,
        `${cols}×${rows}×${layers}=${capacity}(개)입니다. 빈틈 없이 채웠으므로 더 넣을 수 없습니다.`
      ]);
  }

  function mixedPacking({ object, carton }) {
    const [a,b,c]=object;
    const [width,depth,height]=carton;
    const perLayer = (x,y) => [Math.floor(width/x), Math.floor(depth/y)];
    const counts = (x,y) => product(perLayer(x,y));
    const bottom = counts(b,c) >= counts(c,b) ? [b,c] : [c,b];
    const top = counts(a,b) >= counts(b,a) ? [a,b] : [b,a];
    const layers = height - a;
    const capacity=Math.floor(product(carton)/product(object));
    const [cols1,rows1]=perLayer(...bottom);
    const [cols2,rows2]=perLayer(...top);
    if (layers!==c || cols1*rows1+cols2*rows2!==capacity) throw new Error("The mixed layers must reach the volume bound");
    return make(`가로 ${width} cm, 세로 ${depth} cm, 높이 ${height} cm인 직육면체 상자에 ${a} cm×${b} cm×${c} cm인 직육면체 물건을 넣습니다. 각 물건을 돌려 방향을 바꾸어도 될 때, 서로 겹치지 않게 최대 몇 개를 넣을 수 있나요?`,
      `${capacity}개`, [
        `상자의 부피는 ${product(carton)} cm³이고 물건 한 개의 부피는 ${product(object)} cm³입니다. ${capacity+1}개의 부피는 ${(capacity+1)*product(object)} cm³이므로 ${capacity}개가 최대 한도입니다.`,
        `아래 ${a} cm 층에는 가로·세로가 ${bottom[0]} cm와 ${bottom[1]} cm가 되게 놓아 ${cols1}×${rows1}=${cols1*rows1}(개)를 넣습니다.`,
        `남은 ${c} cm 층에는 물건을 돌려 가로·세로가 ${top[0]} cm와 ${top[1]} cm가 되게 놓습니다. ${cols2}×${rows2}=${cols2*rows2}(개)를 넣습니다.`,
        `두 층에 ${cols1*rows1}+${cols2*rows2}=${capacity}(개)를 넣을 수 있습니다. 부피로 구한 한도와 같으므로 최대는 ${capacity}개입니다.`
      ]);
  }
  const simpleA = [[[2,4,5],[12,12,10]], [[3,4,7],[9,16,14]], [[2,5,6],[8,10,24]], [[3,5,7],[15,10,21]]];
  const simpleB = [[[2,3,5],[10,15,10]], [[2,4,7],[8,12,14]], [[3,5,6],[9,25,12]], [[3,6,8],[12,18,24]]];
  const complexA = [[[3,5,7],[15,15,10]], [[3,4,7],[15,16,10]], [[4,5,7],[15,16,11]], [[3,7,8],[14,18,11]]];
  const complexB = [[[3,5,8],[15,18,11]], [[3,4,5],[16,21,8]], [[5,6,7],[15,18,12]], [[3,5,9],[15,20,12]]];
  const packCases = rows => rows.map(([object, carton]) => ({ object, carton }));
  for (const [id, easy, hard] of [
    ["5-2-u5-check108-q8-packing-synthetic", simpleA, complexA],
    ["5-2-u5-t4-3", simpleB, complexB]
  ]) {
    pools[id] = { easy: packCases(easy).map(exactPacking), hard: packCases(hard).map(mixedPacking) };
  }
})(typeof window !== "undefined" ? window : globalThis);
