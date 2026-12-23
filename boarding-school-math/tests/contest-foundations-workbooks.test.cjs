"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const workbooks = require("../learning/contest-foundations-workbooks.js");

function checkAnswers(name, expected) {
  const source = workbooks[name];
  assert.equal(source.validatePack(), true);
  const items = source.pack.workbookItems.concat(source.pack.recheckItems);
  assert.equal(source.pack.workbookItems.length, 8);
  assert.equal(source.pack.recheckItems.length, 4);
  assert.deepEqual(items.map(source.formatResult), expected.map(String));
  items.forEach((item, index) => {
    assert.equal(source.evaluateResponse(item, String(expected[index])), true);
    assert.equal(source.evaluateResponse(item, String(expected[index] + 1)), false);
    for (const invalid of ["", "1/2", "Infinity", "-1", "1e2"]) assert.equal(source.evaluateResponse(item, invalid), false);
    for (const locale of ["ko", "en", "zh-Hans"]) assert.ok(source.solutionFor(item, locale));
  });
}

test("remainder practice and recheck match direct integer arithmetic", () => {
  const mod = (n, m) => (n % m + m) % m;
  const next = Array.from({ length: 11 }, (_, index) => index + 212).find(n => n % 11 === 3);
  checkAnswers("contest-remainders", [
    197 % 12, mod(-29, 8), (3 * 31 - 5) % 9, next, 7n ** 43n % 10n, 3n ** 74n % 7n,
    (2n ** 39n + 5n ** 39n) % 7n, 4n ** 58n % 9n, mod(-42, 12), (56 * 37) % 9, 9n ** 68n % 10n, 3n ** 41n % 5n
  ].map(Number));
});

function arrangements(values, count) {
  if (!count) return [[]];
  return values.flatMap(first => arrangements(values.filter(value => value !== first), count - 1).map(rest => [first, ...rest]));
}
function selections(size, count) {
  const values = Array.from({ length: size }, (_, index) => index);
  const subsets = values.reduce((current, value) => [...current, ...current.map(set => [...set, value])], [[]]);
  return subsets.filter(set => set.length === count);
}
test("counting practice and recheck match direct enumeration", () => {
  const digits = [0, 1, 2, 3, 4];
  const adjacent = arrangements(["A", "B", "C", "D", "E"], 5).filter(order => Math.abs(order.indexOf("A") - order.indexOf("E")) === 1);
  checkAnswers("contest-counting", [
    3 * 5 * 2, arrangements(digits, 3).filter(d => d[0]).length, adjacent.length,
    arrangements([0, 1, 2, 3, 4, 5], 2).length, selections(7, 3).length,
    selections(5, 2).length * selections(4, 2).length, selections(7, 3).length,
    selections(8, 3).filter(set => !(set.includes(0) && set.includes(1))).length,
    5 * 4 * 2, arrangements(digits.slice(0, 4), 3).filter(d => d[0]).length, selections(6, 3).length,
    selections(4, 2).length * selections(5, 2).length
  ]);
});

test("geometric probability answers agree with areas and accept exact equivalent entries", () => {
  const source = workbooks["contest-geometric-probability"];
  assert.equal(source.validatePack(), true);
  const items = [...source.pack.workbookItems, ...source.pack.recheckItems];
  assert.equal(items.length, 12);
  const areas = [
    [4 * 3, 10 * 6], [8 * 6 / 2, 8 ** 2], [3 ** 2, 6 ** 2], [5 ** 2 - 3 ** 2, 6 ** 2],
    [10 * 8 - 8 * 6, 10 * 8], [4 ** 2 / 2, 6 ** 2], [4 ** 2 - 3 ** 2, 4 ** 2], [20 ** 2 - 12 ** 2, 20 ** 2],
    [5 * 4 / 2, 11 * 8], [8 ** 2 - 6 ** 2, 8 ** 2], [6 ** 2 / 2, 8 ** 2], [14 * 10 - 10 * 6, 14 * 10]
  ];
  items.forEach((item, index) => {
    const [favourable, total] = areas[index];
    assert.equal(item.responseFormat, "decimal-or-fraction");
    assert.equal(source.evaluateResponse(item, favourable + "/" + total), true);
    assert.equal(source.evaluateResponse(item, (favourable + 1) + "/" + total), false);
    assert.equal(source.evaluateResponse(item, "1/0"), false);
  });
  assert.equal(source.evaluateResponse(items[2], ".25"), true);
  assert.equal(source.evaluateResponse(items[2], "１／４"), true);
  assert.equal(source.evaluateResponse(items[3], "0.44444444"), false);
  assert.equal(items.filter(item => source.renderVisual(item, "en")).length, 3);
});

test("extrema practice and recheck agree with endpoints, feasible cases and nearest integers", () => {
  const integers = (first, last) => Array.from({ length: last - first + 1 }, (_, index) => first + index);
  checkAnswers("contest-extrema", [
    Math.max(...[0, 12].map(x => 3 * x + 2 * (12 - x))),
    2 ** 2 + 4,
    Math.max(...integers(1, 100).filter(n => n * (n + 1) <= 100)),
    Math.ceil(41 / 7),
    (16 / 2) ** 2,
    Math.max(...integers(1, 16).map(x => x * (17 - x))),
    Math.min(...[4, 5].map(x => x ** 2 - 9 * x + 26)),
    Math.max(...integers(3, 6).map(x => x * (34 / 2 - x))),
    Math.max(...[0, 10].map(x => 4 * x + 7 * (10 - x))),
    integers(1, 50).find(n => n * (n - 1) >= 50),
    Math.min(...[3, 4].map(x => 2 * x ** 2 - 14 * x + 27)),
    Math.max(...integers(1, 11).map(x => x * (30 - x)))
  ]);
});

test("floor and ceiling exercises match the endpoints and accept negative integer answers", () => {
  const inputs = Array.from({ length: 100 }, (_, index) => index + 1);
  const sum = (limit, divisor) => inputs.slice(0, limit).reduce((total, n) => total + Math.floor(n / divisor), 0);
  checkAnswers("contest-floor-ceiling", [
    Math.floor(-3.2), Math.ceil(-7 / 3), inputs.filter(n => Math.floor(n / 3) === 4).length,
    Math.max(...inputs.filter(n => Math.ceil(n / 4) === 3)), sum(11, 3),
    inputs.slice(0, 30).filter(n => Math.ceil(n / 5) % 2 === 1).length,
    inputs.filter(n => Math.floor(n / 4) + Math.floor(n / 6) === 5).length,
    inputs.slice(0, 20).filter(n => n % 3 !== 0).length,
    Math.floor(-1 / 4) + Math.ceil(-5 / 4), inputs.find(n => Math.ceil(n / 7) === 4), sum(25, 5),
    Math.max(...inputs.filter(n => Math.floor(n / 5) - Math.floor(n / 10) === 2))
  ]);
  const source = workbooks["contest-floor-ceiling"];
  const first = source.pack.workbookItems[0];
  assert.equal(source.evaluateResponse(first, "−４"), true);
  assert.equal(source.evaluateResponse(first, "-4.0"), false);
  assert.match(source.renderVisual(first, "en"), /−3\.2 lies between −4 and −3/);
});

test("repeated-trial probabilities agree with enumerated paths and geometric series", () => {
  const source = workbooks["contest-recursive-probability"];
  assert.equal(source.validatePack(), true);
  const items = [...source.pack.workbookItems, ...source.pack.recheckItems];
  const sequences = (choices, length) => Array.from({ length }).reduce(prefixes =>
    prefixes.flatMap(prefix => choices.map(value => [...prefix, value])), [[]]);
  const noAdjacent = values => !values.some((value, index) => value === 1 && values[index - 1] === 1);
  const roomIsB = choices => choices.reduce((isB, choice) => isB ? choice < 3 : choice < 2, false);
  const hitsFour = moves => {
    let position = 0;
    return moves.some(move => (position += move) === 4);
  };
  const probabilities = [
    [1, 2 ** 3], [3 ** 3 - 2 ** 3, 3 ** 3], [3, 3 ** 2 - 2 ** 2], [2, 2 ** 2 - 1],
    [sequences([0, 1, 2], 3).filter(noAdjacent).length, 3 ** 3], [1 + 2 * 2 * 3, 3 ** 3],
    [sequences([0, 1, 2, 3], 3).filter(roomIsB).length, 4 ** 3], [1, 6 - 2],
    [2 ** 3, 3 ** 4], [3, 6 - 2], [sequences([1, 2], 4).filter(hitsFour).length, 2 ** 4],
    [sequences([0, 1], 6).filter(noAdjacent).length, 2 ** 6]
  ];
  assert.equal(items.length, probabilities.length);
  items.forEach((item, index) => {
    const [favourable, total] = probabilities[index];
    assert.equal(item.responseFormat, "decimal-or-fraction");
    assert.equal(source.evaluateResponse(item, favourable + "/" + total), true);
    assert.equal(source.evaluateResponse(item, (favourable + 1) + "/" + total), false);
  });
  assert.equal(source.evaluateResponse(items[6], "0.65625"), true);
  assert.match(source.renderVisual(items[6], "zh-Hans"), /<th scope="row">B<\/th><td>25%<\/td><td>75%/);
});

function compareTrigAnswers(cluster, expected) {
  const source = workbooks[cluster];
  const items = [...source.pack.workbookItems, ...source.pack.recheckItems];
  assert.equal(source.validatePack(), true);
  assert.equal(items.length, expected.length);
  for (const [index, item] of items.entries()) {
    const text = source.formatResult(item);
    const [numerator, denominator = 1] = text.split("/").map(Number);
    assert.ok(Math.abs(numerator / denominator - expected[index]) < 1e-10, item.id);
    assert.equal(source.evaluateResponse(item, text), true, item.id);
    assert.equal(source.evaluateResponse(item, String(expected[index] + 1)), false, item.id);
  }
  return { source, items };
}

test("trigonometric identities agree with direct angle calculations, including negative fractions", () => {
  const { acos, asin, atan, cos, sin, tan, PI } = Math;
  const { source, items } = compareTrigAnswers("contest-trig-identities", [
    cos(asin(3 / 5)), sin(atan(5 / 12)), sin(acos(-8 / 17)), tan(asin(4 / 5)) ** 2,
    cos(2 * asin(12 / 13)), sin(2 * acos(4 / 5)), cos(acos(3 / 5) - asin(5 / 13)), sin(asin(8 / 17) + asin(3 / 5)),
    tan(2 * PI - acos(-7 / 25)), sin(acos(9 / 41)), sin(2 * asin(12 / 13)), cos(acos(15 / 17) + asin(5 / 13))
  ]);
  assert.equal(source.evaluateResponse(items[4], "−２３８／３３８"), true);
  assert.equal(source.evaluateResponse(items[4], "119/169"), false);
});

test("triangle rules agree with coordinate distances and accept exact signed decimals", () => {
  const radians = degrees => degrees * Math.PI / 180;
  const sine = degrees => Math.sin(radians(degrees));
  const oppositeSquare = (b, c, degrees) => Math.hypot(c - b * Math.cos(radians(degrees)), b * sine(degrees)) ** 2;
  const acuteB = Math.asin(12 * sine(30) / 8);
  const { source, items } = compareTrigAnswers("contest-triangle-rules", [
    7 * sine(90) / sine(30), (10 * sine(60) / sine(45)) ** 2, 6 / (2 * sine(30)),
    [acuteB, Math.PI - acuteB].filter(angle => angle + radians(30) < Math.PI).length,
    oppositeSquare(7, 8, 60), oppositeSquare(5, 7, 120), (5 ** 2 + 6 ** 2 - 7 ** 2) / 60,
    (5 ** 2 + 7 ** 2 - 9 ** 2) / 70, (6 * sine(120) / sine(30)) ** 2,
    (5 * sine(45) / sine(30)) ** 2, oppositeSquare(6, 9, 60), (7 ** 2 + 8 ** 2 - 13 ** 2) / 112
  ]);
  assert.equal(source.evaluateResponse(items[7], "−.1"), true);
  assert.equal(source.evaluateResponse(items[7], "1/-10"), false);
  assert.equal(source.evaluateResponse(items[11], "-2/4"), true);
  assert.match(source.renderVisual(items[4], "en"), /viewBox="0 0 195 158".*60 degrees/);
});

test("place value practice agrees with digit enumeration and radix conversions", () => {
  const twoDigits = Array.from({ length: 90 }, (_, index) => index + 10);
  const reversed = n => Number([...String(n)].reverse().join(""));
  const sum = values => values.reduce((total, value) => total + value, 0);
  const sumThreeDigitArrangements = digits => sum(arrangements(digits, 3).filter(([first]) => first !== 0).map(number => Number(number.join(""))));
  checkAnswers("contest-place-value", [
    Math.floor(57402 / 1000) % 10 * 1000,
    twoDigits.find(n => sum([...String(n)].map(Number)) === 11 && reversed(n) - n === 27),
    Array.from({ length: 10 }, (_, n) => n).find(n => Number("46" + n + "2") % 9 === 0),
    sumThreeDigitArrangements([1, 2, 3]), parseInt("231", 5), Number((76).toString(3)),
    [5, 6, 7, 8, 9].find(base => parseInt("34", base) === 25),
    Number((parseInt("203", 4) + parseInt("112", 4)).toString(4)),
    twoDigits.find(n => n + reversed(n) === 121 && n - reversed(n) === 27),
    sumThreeDigitArrangements([0, 2, 5]), parseInt("324", 6),
    [6, 7, 8, 9, 10].find(base => parseInt("52", base) > 44)
  ]);
  const source = workbooks["contest-place-value"];
  assert.match(source.renderVisual(source.pack.workbookItems[4], "ko"), /<th scope="row">자릿값<\/th><td>5²<\/td><td>5<\/td><td>1<\/td>/);
});

test("prime and factorial problems agree with integer enumeration and full factorial products", () => {
  const integers = (first, last) => Array.from({ length: last - first + 1 }, (_, index) => first + index);
  const divisors = n => integers(1, n).filter(x => n % x === 0);
  const factorial = n => integers(1, n).reduce((product, value) => product * BigInt(value), 1n);
  function valuation(n, base) {
    let exponent = 0;
    while (n % base === 0n) { n /= base; exponent++; }
    return exponent;
  }
  checkAnswers("contest-prime-factors", [
    integers(71, 79).filter(n => divisors(n).length === 2).length,
    divisors(169)[1], divisors(360).length,
    divisors(2 ** 5 * 3 ** 4 * 5).filter(n => Number.isInteger(Math.sqrt(n))).length,
    Number(factorial(5)), Number(factorial(9) / factorial(7)), valuation(factorial(25), 3n),
    factorial(48).toString().match(/0+$/)[0].length,
    divisors(221)[1], divisors(840).length, Number(factorial(12) / factorial(9)), valuation(factorial(30), 12n)
  ]);
  const { workbookItems } = workbooks["contest-prime-factors"].pack;
  for (let index = 0; index < workbookItems.length; index += 2) {
    assert.equal(workbookItems[index].section, workbookItems[index + 1].section, "the two printed questions share a section heading");
  }
});

test("solid measurements agree with coordinate lengths and independent volume computations", () => {
  const box = (a, b, c) => a * b * c;
  const sphereDividedByPi = radius => 4 * radius ** 3 / 3;
  checkAnswers("contest-solid-measurement", [
    box(6, 6, 6) - box(2, 3, 4), Math.round(Math.hypot(4, 4, 4) ** 2), box(5, 5, 10), box(6, 8, 9) / 6,
    sphereDividedByPi(3), sphereDividedByPi(6) / 2, 3 ** 2 * 8 / 3, Math.sqrt(13 ** 2 - 5 ** 2),
    Math.hypot(2, 3, 6), (8 - 1 - 1) ** 3, sphereDividedByPi(5) - sphereDividedByPi(2), 15 ** 2 - 12 ** 2
  ]);
  const source = workbooks["contest-solid-measurement"];
  const graphic = source.renderVisual(source.pack.workbookItems[7], "en");
  assert.match(graphic, /cx="80" cy="74" r="52"/);
  assert.match(graphic, /M80 54H128L80 74Z/);
});

test("polyhedron problems agree with incidence counts, cube layers and planar partitions", () => {
  const colouredCubes = (n, faces) => {
    const positions = Array.from({ length: n }, (_, i) => i);
    return positions.flatMap(x => positions.flatMap(y => positions.map(z => [x, y, z])))
      .filter(coords => coords.filter(axis => axis === 0 || axis === n - 1).length === faces).length;
  };
  const source = workbooks["contest-polyhedron"];
  const net = source.renderVisual(source.pack.workbookItems[0], "en");
  const faceEntries = [...net.matchAll(/<rect x="(\d+)" y="(\d+)"[^>]*\/><text[^>]*>(\d+)<\/text>/g)];
  const strip = faceEntries.filter(entry => Number(entry[2]) === 38).sort((a, b) => Number(a[1]) - Number(b[1]));
  assert.equal(faceEntries.length, 6);
  assert.deepEqual(strip.map(entry => Number(entry[3])), [1, 3, 4, 5]);
  checkAnswers("contest-polyhedron", [
    Number(strip[2][3]), Math.round(360 * (2 * Math.PI * 3) / (2 * Math.PI * 5)), 6 * 4 / 2, colouredCubes(4, 2),
    8 * 3 / 2, 2 - 10 + 15, 4, 2 * 9 - 4,
    2 * (3 * 4 + 4 * 5 + 3 * 5), colouredCubes(5, 1), 10 - 2, 1 + selections(5, 2).length - 5 + selections(5, 4).length
  ]);
});

test("figure transformations agree with point reflections, rotation matrices and shaded-cell orbits", () => {
  const reflect = (x, axis) => axis - (x - axis);
  const firstReflection = reflect(-3, 2);
  const turn = ([x, y], [cx, cy], angle) => {
    const theta = angle * Math.PI / 180;
    return [Math.round(cx + (x - cx) * Math.cos(theta) - (y - cy) * Math.sin(theta)),
      Math.round(cy + (x - cx) * Math.sin(theta) + (y - cy) * Math.cos(theta))];
  };
  const undo = ([x, y]) => [-y - 4, -x + 2];
  const sum = values => values.reduce((a, b) => a + b, 0);
  function addedCells(rows, columns, given) {
    const positions = given.flatMap(([r, c]) => [[r, c], [rows + 1 - r, c], [r, columns + 1 - c], [rows + 1 - r, columns + 1 - c]]);
    return new Set(positions.map(pair => pair.join(":"))).size - given.length;
  }
  const repeated = Array.from({ length: 49 }).reduce(([x, y]) => turn([x, -y], [0, 0], 90), [2, -7]);
  checkAnswers("contest-figure-transformations", [
    firstReflection, sum(turn([5, 1], [2, -1], 90)), sum(undo([5, -3])), reflect(reflect(7, -2), 3) - 7,
    addedCells(3, 5, [[1, 1], [2, 2]]), 1 + addedCells(4, 4, [[1, 2]]), 360 / 3, repeated[0],
    turn([0, 5], [3, 1], 180)[1], sum(turn([8, -3], [0, 0], 180)), addedCells(5, 7, [[1, 4], [3, 2]]), 360 / 3
  ]);
});

test("triangle angle answers agree with exhaustive angles and the given diagram", () => {
  const degrees = Array.from({ length: 179 }, (_, i) => i + 1);
  const missing = (a, b) => degrees.find(c => a + b + c === 180);
  const base = vertex => degrees.find(deg => 2 * deg + vertex === 180);
  checkAnswers("contest-triangle-angles", [
    missing(48, 73), missing(180 - 134, 51), degrees.find(x => x + 10 + 2 * x + 3 * x - 10 === 360),
    missing(58 / 2, missing(58, 44)), base(40), missing(180 - 128, 180 - 128), base(60) - 38, base(32) - 30,
    missing(49, 63), 180 - missing(55, 67), missing(73, 73), missing(180 - 119, 180 - 119)
  ]);
  const source = workbooks["contest-triangle-angles"];
  const svg = source.renderVisual(source.pack.workbookItems[4], "en");
  const mark = JSON.parse(svg.match(/data-angle='([^']+)'/)[1]);
  assert.deepEqual([mark.vx, mark.vy, mark.to - mark.from], [74, 16, 40]);
});

test("general triangle angle and trigonometric identity hints remain distinct", () => {
  const angles = workbooks["contest-triangle-angles"];
  const identities = workbooks["contest-trig-identities"];
  const angleItem = angles.pack.workbookItems[0];
  const identityItem = identities.pack.workbookItems.find(item => item.strand === "angleSums");
  assert.match(angles.hintFor(angleItem, "en"), /straight line.*around a point/);
  assert.match(identities.hintFor(identityItem, "en"), /sine and cosine.*sum or difference/);
});

test("grouped sums and choice bounds use each term once and have exact answers", () => {
  const sum = numbers => numbers.reduce((result, number) => result + number, 0);
  const upTo = n => Array.from({ length: n }, (_, i) => i + 1);
  const countIndependent = lengths => sum(lengths.map(n => Math.ceil(n / 2)));
  const markedPerPair = upTo(10).filter(i => i * 2 <= 14).length;
  checkAnswers("contest-pairing", [
    sum(upTo(34)), sum(upTo(24).map(n => n % 3 ? n : -n)),
    sum(upTo(10).map(n => (n % 2 ? 1 : -1) * n * (11 - n))),
    sum(upTo(36).map(n => n % 4 ? n : -n)), 24 / 2, countIndependent([3, 2, 2, 2, 2, 2, 2]),
    1 + sum([8, 4, 11].map(n => Math.min(n, 5))), Math.floor((18 + 1) / 2),
    sum(upTo(10).map(n => n * 2 + 1)), sum(upTo(30).map(n => n % 2 ? n : -n)), countIndependent([3, 3, 2, 2, 2]),
    markedPerPair - (14 - 10)
  ]);
  const book = workbooks["contest-pairing"];
  assert.match(book.hintFor(book.pack.workbookItems[0], "en"), /repeating pattern of signs/);
  assert.match(book.hintFor(book.pack.workbookItems[4], "en"), /disjoint group/);
});

test("the recurrence workbook accepts exact values and agrees with path enumeration", () => {
  const book = workbooks["contest-recurrence"];
  const items = [...book.pack.workbookItems, ...book.pack.recheckItems];
  assert.ok(book.validatePack());
  const moves = (target, blocked, position = 0) => {
    if (position > target || position === blocked) return 0;
    if (position === target) return 1;
    return moves(target, blocked, position + 1) + moves(target, blocked, position + 2);
  };
  const grid = (x = 0, y = 0) => {
    if (x > 4 || y > 3 || (x === 2 && y === 1)) return 0;
    return x === 4 && y === 3 ? 1 : grid(x + 1, y) + grid(x, y + 1);
  };
  const walk = (position, remaining) => {
    if (position === 0) return 0;
    if (remaining === 0) return Number(position === 3);
    return walk(position + 1, remaining - 1) + walk(position - 1, remaining - 1);
  };
  const expected = [26, "9/2", 3, 3, moves(6), grid(), walk(1, 6), 14, 17, 2, moves(6, 3), 5];
  assert.deepEqual(items.map(book.formatResult), expected.map(String));
  items.forEach((item, index) => {
    assert.ok(book.evaluateResponse(item, String(expected[index])));
    assert.ok(!book.evaluateResponse(item, "999"));
    for (const locale of ["ko", "en", "zh-Hans"]) {
      assert.ok(book.hintFor(item, locale));
      assert.ok(book.solutionFor(item, locale));
    }
  });
  assert.ok(book.evaluateResponse(items[1], "4.5"));
  assert.ok(!book.evaluateResponse(items[1], "4.49"));
  assert.match(book.renderVisual(items[5], "en"), /blocked point \(2, 1\)/);
});

test("repeated arrangements and divider answers agree with directly enumerated outcomes", () => {
  function orders(letters) {
    if (!letters.length) return [""];
    return [...new Set(letters)].flatMap(letter => orders(letters.replace(letter, "")).map(rest => letter + rest));
  }
  function distributions(total, allowed) {
    let count = 0;
    for (let first = 0; first <= total; first += 1) {
      for (let second = 0; second <= total - first; second += 1) {
        if (allowed(first, second, total - first - second)) count += 1;
      }
    }
    return count;
  }
  checkAnswers("contest-multisets", [
    orders("AABBC").length, orders("GGGBBW").filter(s => s.startsWith("W")).length,
    orders("BBBGGX").filter(s => !s.includes("GG")).length, orders("00118").filter(s => !s.startsWith("0")).length,
    distributions(6, () => true), distributions(7, (x, y, z) => Math.min(x, y, z) > 0),
    distributions(10, first => first <= 3),
    orders("RRRRUUUUU").filter(s => s.startsWith("R") && s.match(/R+|U+/g).length === 4).length,
    orders("NNEESS").length, orders("RRRWWW").filter(s => s.startsWith("R") && s.endsWith("R")).length,
    distributions(11, (x, y, z) => x >= 2 && y >= 1 && z >= 3),
    distributions(12, (x, y, z) => x > 0 && x < y && y < z)
  ]);
  const book = workbooks["contest-multisets"];
  const figureItem = book.pack.workbookItems[5];
  assert.match(book.renderVisual(figureItem, "en"), /2, 1 and 4 from left to right/);
  assert.match(book.hintFor(figureItem, "zh-Hans"), /最少数量/);
});

test("inclusion-exclusion and repeated counts agree with explicit sets and degree totals", () => {
  function unionCount(first, second, common) {
    const range = (start, length) => Array.from({ length }, (_, i) => start + i);
    return new Set([...range(0, first), ...range(first - common, second)]).size;
  }
  function divisibleCount(limit, divisors) {
    return Array.from({ length: limit }, (_, i) => i + 1)
      .filter(n => divisors.some(divisor => n % divisor === 0)).length;
  }
  function edges(vertexCount, distances) {
    const keys = new Set();
    for (let start = 0; start < vertexCount; start += 1) {
      for (const distance of distances) {
        const end = (start + distance) % vertexCount;
        keys.add([Math.min(start, end), Math.max(start, end)].join("-"));
      }
    }
    return keys.size;
  }
  checkAnswers("contest-overlapping-counts", [
    unionCount(17, 14, 6), 36 - unionCount(21, 18, 7),
    Array.from({ length: 33 }, (_, i) => i).find(common => unionCount(38, 33, common) === 60),
    divisibleCount(60, [2, 3, 5]), edges(8, [1, 2, 4]), edges(6, [1, 2]),
    78 - 2 * 36, 62 - (12 + 9 * 2 + 9 * 3),
    40 - unionCount(24, 19, 8), divisibleCount(72, [4, 6, 9]), 4 + (6 * 4 - 4) / 2, (2 * 19 - 2 * 14) / 2
  ]);
  const book = workbooks["contest-overlapping-counts"];
  assert.match(book.renderVisual(book.pack.workbookItems[1], "en"), /7 are in their overlap/);
  assert.match(book.hintFor(book.pack.workbookItems[4], "zh-Hans"), /对象/);
});

test("point-power practice checks signed values and equivalent forms of exact coordinates", () => {
  const book = workbooks["contest-circle-power"];
  assert.ok(book.validatePack());
  const power = (x, center, radius) => (x - center) ** 2 - radius ** 2;
  const axis = (center, radiusOne, radiusTwo) => (center ** 2 + radiusOne ** 2 - radiusTwo ** 2) / (2 * center);
  const answers = [3 * 8 / 4, Math.sqrt(4 * 9), power(13, 0, 5), 5 * 20 / 4, axis(6, 5, 5),
    axis(10, 2, 4), power(5, 0, 8) - power(5, 12, 6), 2 * 10 * 3, 5 * 12 / 10, 12 ** 2 / 8, axis(6, 7, 5), 42 / (2 * 7)];
  const items = [...book.pack.workbookItems, ...book.pack.recheckItems];
  assert.equal(items.length, answers.length);
  items.forEach((item, i) => {
    assert.ok(book.evaluateResponse(item, String(answers[i])));
    assert.ok(!book.evaluateResponse(item, String(answers[i] + 1)));
    for (const locale of ["ko", "en", "zh-Hans"]) assert.ok(book.solutionFor(item, locale));
  });
  assert.ok(book.evaluateResponse(items[5], "22/5"));
  assert.ok(book.evaluateResponse(items[6], "−52"));
  assert.match(book.renderVisual(items[4], "en"), /common chord/);
});

test("incircle practice accepts exact fractional radii and follows independently calculated geometry", () => {
  const book = workbooks["contest-triangle-centres"];
  assert.ok(book.validatePack());
  const half = (a, b, c) => (a + b + c) / 2;
  const area = (a, b, c) => {
    const s = half(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
  };
  const expected = [6 * 8 / (6 + 8 + 10), area(13, 14, 15) / half(13, 14, 15),
    half(8, 9, 13) - 13, "8/3", 13 ** 2 - 2 * 13 * 5, 2 ** 2 * 3, Math.sqrt(15 ** 2 - 9 ** 2), area(9, 10, 17),
    area(5, 5, 6) / half(5, 5, 6), half(7, 8, 9) - 9, (10 ** 2 - 20) / 20, 24 / 4];
  const items = [...book.pack.workbookItems, ...book.pack.recheckItems];
  assert.equal(items.length, expected.length);
  items.forEach((item, i) => {
    assert.ok(book.evaluateResponse(item, String(expected[i])));
    assert.ok(!book.evaluateResponse(item, "999"));
    for (const locale of ["ko", "en", "zh-Hans"]) {
      assert.ok(book.hintFor(item, locale));
      assert.ok(book.solutionFor(item, locale));
    }
  });
  assert.ok(book.evaluateResponse(items[3], "16/6"));
  assert.ok(!book.evaluateResponse(items[3], "2.666"));
  assert.ok(book.evaluateResponse(items[8], "3/2"));
  assert.match(book.renderVisual(items[2], "en"), /incircle touches AB at T and AC at U/);
});

test("conditional and expected counts agree with enumeration and accept equivalent answers", () => {
  const book = workbooks["contest-conditional-expectation"];
  assert.equal(book.validatePack(), true);
  const [practice, recheck] = [book.pack.workbookItems, book.pack.recheckItems];
  assert.equal(practice.length, 8);
  assert.equal(recheck.length, 4);
  const die = [1, 2, 3, 4, 5, 6];
  const rollsWithFive = die.flatMap(first => die.map(second => [first, second])).filter(pair => pair.includes(5));
  const ballPairs = arrangements(["R1", "R2", "R3", "R4", "B1", "B2", "B3"], 2)
    .filter(([first]) => first.startsWith("R"));
  const expectedNeighbours = (size, amount, circle) => {
    const groups = selections(size, amount);
    const count = groups.reduce((total, numbers) => total + numbers.filter(value =>
      numbers.includes(circle ? (value + 1) % size : value + 1)
    ).length, 0);
    return [count, groups.length];
  };
  const givenFirstOdd = arrangements([1, 2, 3, 4, 5, 6, 7, 8, 9], 2).filter(([first]) => first % 2);
  const answers = [
    [6, 18], [6, 15], [ballPairs.filter(([, second]) => second.startsWith("R")).length, ballPairs.length],
    [rollsWithFive.filter(([first, second]) => first + second === 8).length, rollsWithFive.length],
    [die.reduce((coins, roll) => coins + (roll === 6 ? 5 : -1), 0), die.length],
    expectedNeighbours(10, 4, false), [8, 3], [12 + 3 * 12 + 4, 12],
    [7, 14], [givenFirstOdd.filter(([, second]) => second % 2 === 0).length, givenFirstOdd.length],
    [2 + 1 - 5, 3], expectedNeighbours(12, 5, true)
  ];
  [...practice, ...recheck].forEach((item, index) => {
    const [numerator, denominator] = answers[index];
    const answer = item.responseFormat === "integer" ? String(numerator / denominator) : numerator + "/" + denominator;
    const incorrect = item.responseFormat === "integer" ? String(numerator / denominator + 1) : (numerator + 1) + "/" + denominator;
    assert.equal(book.evaluateResponse(item, answer), true, item.id);
    assert.equal(book.evaluateResponse(item, incorrect), false, item.id);
    assert.equal(book.evaluateResponse(item, "1/0"), false);
  });
  assert.equal(book.evaluateResponse(practice[1], "0.4"), true);
  assert.equal(book.evaluateResponse(recheck[2], "−２／３"), true);
  for (const locale of ["ko", "en", "zh-Hans"]) {
    assert.match(book.renderVisual(practice[1], locale), /<caption>.+<\/caption>/);
  }
});

test("vector geometry answers match independent components, distances and area", () => {
  const book = workbooks["contest-vector-geometry"];
  assert.equal(book.validatePack(), true);
  assert.equal(book.pack.workbookItems.length, 8);
  assert.equal(book.pack.recheckItems.length, 4);
  const [practice, recheck] = [book.pack.workbookItems, book.pack.recheckItems];
  const add = (...vectors) => vectors.reduce(([x, y], [a, b]) => [x + a, y + b], [0, 0]);
  const dot = ([x, y], [a, b]) => x * a + y * b;
  const squared = v => dot(v, v);
  function heightToBase(a, b, c) {
    const [x, y] = add(a, b, c);
    assert.equal(dot([x - a[0], y - a[1]], [b[0] - c[0], b[1] - c[1]]), 0);
    assert.equal(dot([x - b[0], y - b[1]], [a[0] - c[0], a[1] - c[1]]), 0);
    return Math.abs(y - b[1]);
  }
  const expected = [
    squared(add([2, 3], [5, -2])), squared(add([5, 1], [-3, 3])),
    13 + 18 + 2 * 4, squared(add([3, 0], [2, 2], [0, 6])) - squared(add([3, 0], [2, 2])),
    dot([8, 1], [3, 4]) + "/5", -(6 - 3), heightToBase([0, 5], [-3, 4], [3, 4]), 17 - 3 - 8,
    squared(add([2, 3], [4, 2], [0, 3])), (12 - 10 - 6) / 2, heightToBase([0, 13], [-12, 5], [12, 5]), (22 - 10) / 3
  ];
  const items = [...practice, ...recheck];
  assert.deepEqual(items.map(book.formatResult), expected.map(String));
  for (const [index, item] of items.entries()) {
    assert.ok(book.evaluateResponse(item, String(expected[index])), item.id);
    assert.ok(!book.evaluateResponse(item, "999"), item.id);
  }
  assert.ok(book.evaluateResponse(practice[4], "5.6"));
  assert.ok(book.evaluateResponse(recheck[1], "−２"));
  for (const locale of ["ko", "en", "zh-Hans"]) {
    assert.match(book.renderVisual(practice[0], locale), /role="img" aria-label="[^"]+"/);
    assert.match(book.renderVisual(practice[7], locale), /role="img" aria-label="[^"]+"/);
  }
});

test("perfect powers match integer ranges, spiral positions and checked radical solutions", () => {
  const book = workbooks["contest-perfect-powers"];
  assert.equal(book.validatePack(), true);
  const integers = Array.from({ length: 50 }, (_, index) => index + 1);
  const bases = (power, low, high) => integers.filter(base => base ** power >= low && base ** power <= high).length;
  const spiral = new Map([["0,0", 1]]);
  let x = 0, y = 0, next = 1;
  const moves = [[1, 0], [0, -1], [-1, 0], [0, 1]];
  for (let direction = 0; next < 49; direction++) {
    const [dx, dy] = moves[direction % 4];
    for (let step = 0; step <= Math.floor(direction / 2) && next < 49; step++) {
      x += dx;
      y += dy;
      spiral.set([x, y].join(","), ++next);
    }
  }
  const quadraticCandidates = (linear, constant, shift) => {
    const b = 2 * shift - linear;
    const discriminant = b ** 2 - 4 * (shift ** 2 - constant);
    return [-1, 1].map(sign => (-b + sign * Math.sqrt(discriminant)) / 2).filter(value =>
      value + shift >= 0 && Math.sqrt(linear * value + constant) === value + shift
    );
  };
  const positiveRoot = (left, right) => Math.sqrt(left * Math.sqrt(right));
  const [practice, recheck] = [book.pack.workbookItems, book.pack.recheckItems];
  assert.equal(practice.length, 8);
  assert.equal(recheck.length, 4);
  const expected = [
    bases(3, 29, 729), bases(2, 42, 168), 9 + 11 + 13 + 15 + 17, spiral.get("-3,3"),
    positiveRoot(9, 16), positiveRoot(8, 64) + "/" + positiveRoot(9, 81),
    ...quadraticCandidates(5, 6, 0), (16 - 4 ** 2) / (2 * 4),
    bases(3, 10, 220), 5 + 1 + 3 + 5 + 7 + 9 + 11,
    positiveRoot(4, 81) + "/" + positiveRoot(16, 16), ...quadraticCandidates(1, 21, 1)
  ];
  assert.equal(expected.length, 12);
  for (const [index, item] of [...practice, ...recheck].entries()) {
    assert.equal(book.evaluateResponse(item, String(expected[index])), true, item.id);
    assert.equal(book.evaluateResponse(item, "-999"), false, item.id);
  }
  assert.ok(book.evaluateResponse(recheck[2], "0.75"));
  assert.ok(!book.evaluateResponse(practice[6], "−1"));
  assert.ok(!book.evaluateResponse(recheck[3], "−5"));
  for (const locale of ["ko", "en", "zh-Hans"]) {
    assert.match(book.renderVisual(practice[3], locale), /role="img" aria-label="[^"]+"/);
    assert.equal(book.renderVisual(practice[5], locale).match(/<msqrt>/g).length, 4);
    assert.match(book.renderVisual(recheck[2], locale), /<mfrac>/);
  }
});

test("graph ranges match piecewise durations and cumulative differences", () => {
  function duration(points, minimum, maximum) {
    let total = 0;
    for (const [[start, h], [end, k]] of points.slice(1).map((point, i) => [points[i], point])) {
      if (h === k) {
        if (h >= minimum && h <= maximum) total += end - start;
        continue;
      }
      const a = (minimum - h) / (k - h);
      const b = (maximum - h) / (k - h);
      total += (end - start) * Math.max(0, Math.min(1, Math.max(a, b)) - Math.max(0, Math.min(a, b)));
    }
    return Math.round(total);
  }
  checkAnswers("contest-reading-graph-ranges", [
    duration([[0,1],[2,5],[4,5],[6,1],[8,1],[10,5],[12,1]], 3, Infinity),
    duration([[0,0],[4,8],[6,8],[10,0]], 2, 6),
    duration([[0,2],[4,6],[6,6],[10,2]], 4, Infinity),
    (5 - 2) + (12 - 8), 34 - 17, 20 - 7, 60 - 49, 32 + 21,
    duration([[0,0],[6,12],[8,12],[14,0]], 4, 10),
    duration([[0,8],[6,2],[10,2],[16,8]], -Infinity, 5),
    42 - 16, 36 - 20
  ]);
  const book = workbooks["contest-reading-graph-ranges"];
  for (const locale of ["ko", "en", "zh-Hans"]) {
    const visual = book.renderVisual(book.pack.workbookItems[0], locale);
    assert.match(visual, /role="img" aria-label="[^"]+"/);
    assert.equal(visual.match(/<circle/g).length, 7);
  }
});

test("partial fractions match cover-up calculations and direct sums", () => {
  const book = workbooks["contest-partial-fractions"];
  assert.equal(book.validatePack(), true);
  const [practice, recheck] = [book.pack.workbookItems, book.pack.recheckItems];
  assert.equal(practice.length, 8);
  assert.equal(recheck.length, 4);
  const sum = (first, last, term) => Array.from({ length: last - first + 1 }, (_, index) => term(first + index))
    .reduce((total, value) => total + value, 0);
  const expected = [
    6 / (2 + 1), 10 / (-4 - 1), 1 / ((3 + 1) * (3 - 5)), sum(1, 3, index => 3 * [1, 2, -3][index - 1] ** 2 - 7),
    sum(1, 5, k => 1 / (k * (k + 1))), sum(1, 4, k => 1 / k - 1 / (k + 2)),
    sum(1, 20000, k => 1 / (k * (k + 3) * (k + 6))), sum(1, 3, k => 1 / (k * (k + 2))),
    6 / (-2 - 4), sum(1, 3, n => 3 * n ** 2 - 12 * n + 11), sum(1, 7, k => 1 / ((k + 1) * (k + 2))),
    sum(2, 20000, k => 1 / (k * (k + 2) * (k + 4)))
  ];
  for (const [index, item] of [...practice, ...recheck].entries()) {
    const [numerator, denominator = 1] = book.formatResult(item).split("/").map(Number);
    assert.ok(Math.abs(numerator / denominator - expected[index]) < 1e-8, item.id);
    assert.equal(book.evaluateResponse(item, String(item.answer)), true, item.id);
  }
  assert.ok(book.evaluateResponse(practice[2], "−2/16"));
  assert.ok(book.evaluateResponse(practice[7], "0.525"));
  assert.match(book.renderVisual(practice[2], "en"), /<mtable/);
  assert.match(book.renderVisual(practice[6], "en"), /<mo>∞<\/mo>/);
});

test("symmetry strategy answers match reflections and disjoint grid matchings", () => {
  function minimumChecks(rows, cols, excluded = []) {
    const cells = Array.from({ length: rows * cols }, (_, index) => [Math.floor(index / cols), index % cols])
      .filter(([r, c]) => !excluded.includes(r * cols + c));
    const light = cells.filter(([r, c]) => (r + c) % 2 === 0);
    const dark = cells.filter(([r, c]) => (r + c) % 2 === 1);
    const matches = new Map();
    function match(cell, seen) {
      for (const other of dark) {
        if (seen.has(other) || Math.abs(cell[0] - other[0]) + Math.abs(cell[1] - other[1]) !== 1) continue;
        seen.add(other);
        if (!matches.has(other) || match(matches.get(other), seen)) {
          matches.set(other, cell);
          return true;
        }
      }
      return false;
    }
    const lowerBound = light.filter(cell => match(cell, new Set())).length;
    assert.equal(lowerBound, Math.min(light.length, dark.length));
    return lowerBound;
  }
  const reflect = (left, right, point) => left + right - point;
  const answerOnRow = [8, 7, 6, 5];
  const neighbors = ([x,y,z]) => [[x+1,y,z],[x-1,y,z],[x,y+1,z],[x,y-1,z],[x,y,z+1],[x,y,z-1]];
  const same = (a,b) => a.every((value,index) => value === b[index]);
  function closes(path, length) {
    const next = neighbors(path.at(-1));
    if (path.length === length) return next.some(cell => same(cell, path[0]));
    return next.filter(cell => !path.some(previous => same(previous, cell))).some(cell => closes([...path, cell], length));
  }
  checkAnswers("contest-symmetry-strategy", [
    reflect(0, 22, 4), Math.min(Math.abs(reflect(0, 16, 12) - 8), Math.abs(reflect(0, 16, 12) - 12)),
    2 * (7 - 2), answerOnRow[1], minimumChecks(4,5), minimumChecks(3,5), minimumChecks(3,3,[4]),
    [3,4,5].find(length => closes([[0,0,0]], length)), reflect(3,19,6), 2 * (9 - 3), minimumChecks(5,6), minimumChecks(3,4,[0])
  ]);
});

test("reverse candidates satisfy forward rules and piece counts recover the original length", () => {
  const findInputs = (divisor, addition, output, steps) => {
    const transform = n => n % divisor === 0 ? n / divisor : n + addition;
    return Array.from({ length: output * divisor ** steps }, (_, i) => i + 1).filter(n =>
      Array.from({ length: steps }).reduce(value => transform(value), n) === output);
  };
  const sum = values => values.reduce((total, value) => total + value, 0);
  checkAnswers("contest-reversing-changes", [
    sum(findInputs(2, 5, 14, 1)),
    Math.min(...findInputs(2, 5, 9, 1)),
    sum(findInputs(2, 5, 8, 2)),
    sum(findInputs(3, 4, 13, 2)),
    13 + (6 - 1) * 2,
    31 + (8 - 3) * 4,
    22 + 3 * 4 + (9 - 2 - 3 * 2) * 3,
    26 + (5 - 1) * 2 + (6 - (5 - 1)) * 3,
    sum(findInputs(2, 7, 10, 1)),
    sum(findInputs(2, 7, 12, 2)),
    32 + (7 - 2) * 6,
    17 + (9 - 3) * 2 + (8 - (9 - 3))
  ]);
});

test("four Grade 6 original mini-workbooks validate their answers, explanations and data tables", () => {
  const locales = ["ko", "en", "zh-Hans"];
  const cases = [
    ["contest-alternating-row-numbering", [12, 5, 3], "alternateRows"],
    ["contest-decimal-rounding-boundaries", ["4.75", "2.44", 10], "roundingBoundaries"],
    ["contest-exposed-cube-faces", [3, 12, 24], "exposedLayers"],
    ["contest-balance-weight-differences", [8, 9, 10], "balanceDifferences"]
  ];
  for (const [cluster, expected, strand] of cases) {
    const source = workbooks[cluster];
    assert.equal(source.validatePack(), true, cluster);
    assert.equal(source.pack.conceptPages.length, 1, cluster);
    assert.equal(source.pack.workbookItems.length, 2, cluster);
    assert.equal(source.pack.recheckItems.length, 1, cluster);
    assert.equal(source.pack.workbookItems.concat(source.pack.recheckItems).every(item => item.strand === strand), true, cluster);
    for (const locale of locales) {
      const concept = source.pack.conceptPages[0];
      for (const field of ["title", "body", "example"]) assert.ok(concept[field][locale], cluster + ":" + field + ":" + locale);
      for (const field of ["title", "subtitle", "scopeNotice", "teacherObservation", "reflection", "reflectionPrompt"]) {
        assert.ok(source.pack[field][locale], cluster + ":" + field + ":" + locale);
      }
      for (const item of [...source.pack.workbookItems, ...source.pack.recheckItems]) {
        assert.ok(item.prompt[locale] && item.solution[locale], cluster + ":" + item.id + ":" + locale);
        if (locale !== "ko") assert.doesNotMatch(item.prompt[locale] + item.solution[locale], /[가-힣]/, item.id + ":" + locale);
      }
    }
    const items = [...source.pack.workbookItems, ...source.pack.recheckItems];
    assert.deepEqual(items.map(source.formatResult), expected.map(String), cluster);
    items.forEach((item, index) => {
      assert.equal(source.evaluateResponse(item, String(expected[index])), true, item.id);
      assert.equal(source.evaluateResponse(item, "999"), false, item.id);
      for (const locale of locales) assert.ok(source.solutionFor(item, locale).length > 30, item.id + ":" + locale);
    });
  }
});

test("alternating row numbers count full rows first and reverse even rows", () => {
  const source = workbooks["contest-alternating-row-numbering"];
  const items = [...source.pack.workbookItems, ...source.pack.recheckItems];
  const numberAt = (width, row, column) => (row - 1) * width + (row % 2 ? column : width - column + 1);
  const columnOf = (width, row, number) => row % 2 ? number - (row - 1) * width : row * width + 1 - number;
  const expected = [numberAt(5, 3, 2), columnOf(8, 2, 12), columnOf(6, 4, 22)];
  assert.deepEqual(items.map(source.formatResult), expected.map(String));
  assert.equal(numberAt(5, 2, 2), 9, "the worked example uses row 2, column 2");
  assert.equal(expected[1], 5, "inverse lookup in an even row returns the column from the left");
  for (const [index, item] of items.entries()) {
    for (const locale of ["ko", "en", "zh-Hans"]) {
      const table = source.renderVisual(item, locale);
      assert.match(table, /<table class="contest-data-table"/);
      assert.match(table, /□/);
      assert.equal((table.match(/<td>□<\/td>/g) || []).length, [15, 16, 24][index]);
    }
    assert.equal(source.evaluateResponse(item, String(expected[index])), true, item.id);
  }
});

test("rounding-boundary exercises include the lower midpoint and respect discrete hundredths", () => {
  const source = workbooks["contest-decimal-rounding-boundaries"];
  const [lower, greatest, count] = [...source.pack.workbookItems, ...source.pack.recheckItems];
  const roundTenth = value => Math.floor(value * 10 + 0.5) / 10;
  assert.equal(roundTenth(6.25), 6.3);
  assert.equal(roundTenth(6.35), 6.4);
  assert.equal(source.evaluateResponse(lower, "4.75"), true);
  assert.equal(source.evaluateResponse(lower, "19/4"), true);
  assert.equal(source.evaluateResponse(lower, "6.24"), false);
  assert.equal(roundTenth(2.44), 2.4);
  assert.equal(roundTenth(2.45), 2.5);
  assert.equal(source.evaluateResponse(greatest, "2.44"), true);
  assert.equal(source.evaluateResponse(greatest, "2.45"), false);
  const hundredths = Array.from({ length: 100 }, (_, index) => (index + 815) / 100)
    .filter(value => value >= 8.15 && value < 8.25 && roundTenth(value) === 8.2);
  assert.equal(hundredths.length, 10);
  assert.equal(source.evaluateResponse(count, String(hundredths.length)), true);
  assert.equal(source.evaluateResponse(count, "9"), false);
});

test("painted cube faces match absent neighbours on a three-dimensional integer grid", () => {
  const key = ([x, y, z]) => [x, y, z].join(",");
  const neighbours = ([x, y, z]) => [[x + 1, y, z], [x - 1, y, z], [x, y + 1, z], [x, y - 1, z], [x, y, z + 1], [x, y, z - 1]];
  function countPainted(positions) {
    const occupied = new Set(positions.map(key));
    let atLeastTwo = 0;
    let exactlyTwo = 0;
    positions.forEach(function (cube) {
      const painted = neighbours(cube).filter(neighbour => !occupied.has(key(neighbour))).length;
      if (painted >= 2) atLeastTwo += 1;
      if (painted === 2) exactlyTwo += 1;
    });
    return { atLeastTwo, exactlyTwo };
  }
  const cuboid = (length, rows, columns) => Array.from({ length }, (_, x) =>
    Array.from({ length: rows }, (_, y) => Array.from({ length: columns }, (_, z) => [x, y, z])).flat()).flat();
  const repeatedL = Array.from({ length: 3 }, (_, x) => [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]].map(([y, z]) => [x, y, z])).flat();
  const example = countPainted(cuboid(4, 3, 3));
  const stepped = countPainted(repeatedL);
  const smallCuboid = countPainted(cuboid(3, 3, 3));
  const recheck = countPainted(cuboid(5, 3, 4));
  const source = workbooks["contest-exposed-cube-faces"];
  assert.deepEqual(example, { atLeastTwo: 24, exactlyTwo: 16 });
  assert.equal(stepped.exactlyTwo, 3);
  assert.equal(smallCuboid.exactlyTwo, 12);
  assert.equal(recheck.exactlyTwo, 24);
  assert.deepEqual([...source.pack.workbookItems, ...source.pack.recheckItems].map(source.formatResult), ["3", "12", "24"]);
  for (const item of [...source.pack.workbookItems, ...source.pack.recheckItems]) {
    for (const locale of ["ko", "en", "zh-Hans"]) assert.match(source.renderVisual(item, locale), /<table class="contest-data-table"/);
  }
});

test("balance masses use signed differences, exclude zero and count overlaps once", () => {
  function signedMasses(weights) {
    const ways = new Map();
    for (let code = 0; code < 3 ** weights.length; code += 1) {
      let remainder = code;
      let difference = 0;
      for (const weight of weights) {
        const place = remainder % 3;
        remainder = Math.floor(remainder / 3);
        difference += place === 1 ? weight : place === 2 ? -weight : 0;
      }
      const mass = Math.abs(difference);
      if (mass > 0) ways.set(mass, (ways.get(mass) || 0) + 1);
    }
    return { masses: [...ways.keys()].sort((a, b) => a - b), ways };
  }
  assert.deepEqual(signedMasses([2, 5]).masses, [2, 3, 5, 7]);
  const cases = [
    [[1, 3, 4], 8],
    [[2, 3, 5], 9],
    [[2, 4, 7], 10]
  ];
  const source = workbooks["contest-balance-weight-differences"];
  for (const [index, [weights, expectedCount]] of cases.entries()) {
    const result = signedMasses(weights);
    const item = [...source.pack.workbookItems, ...source.pack.recheckItems][index];
    assert.equal(result.masses.length, expectedCount);
    assert.equal(result.masses.includes(0), false);
    assert.equal(source.evaluateResponse(item, String(result.masses.length)), true, item.id);
    for (const locale of ["ko", "en", "zh-Hans"]) assert.match(source.renderVisual(item, locale), /<table class="contest-data-table"/);
  }
  assert.ok(signedMasses([1, 3, 4]).ways.get(4) > 1, "4g can be formed by one weight or a sum");
  assert.ok(signedMasses([2, 3, 5]).ways.get(5) > 1, "5g can be formed by one weight or a sum");
  assert.ok(signedMasses([2, 4, 7]).ways.get(2) > 1, "2g can be formed by one weight or a difference");
});

test("Grade 3–4 workbooks have readable hints and solutions in all three languages", () => {
  const expectedAnswers = {
    "sum-difference": [21, 50, 28],
    "unit-squares": [18, 1, 22],
    "grid-paths": [3, 5, 4],
    "turn-reflect": [3, 4, 2],
    "place-value": [4335, 9630, 7],
    perimeter: [14, 10, 12],
    "cube-layers": [14, 8, 7],
    "equal-groups": [5, 14, 6]
  };
  const language = {
    ko: [/\p{Script=Hangul}/u, /\p{Script=Han}/u],
    en: [/[a-z]/i, /\p{Script=Han}|\p{Script=Hangul}/u],
    "zh-Hans": [/\p{Script=Han}/u, /\p{Script=Hangul}/u]
  };
  for (const [topic, answers] of Object.entries(expectedAnswers)) {
    const source = workbooks["contest-primary-" + topic];
    assert.equal(source.validatePack(), true);
    assert.equal(source.pack.conceptPages.length, 1);
    assert.equal(source.pack.workbookItems.length, 2);
    assert.equal(source.pack.recheckItems.length, 1);
    const items = [...source.pack.workbookItems, ...source.pack.recheckItems];
    assert.deepEqual(items.map(source.formatResult), answers.map(String), topic);
    for (const [locale, [required, forbidden]] of Object.entries(language)) {
      const concept = source.pack.conceptPages[0];
      const copies = [source.pack.title[locale], source.pack.subtitle[locale], source.pack.scopeNotice[locale],
        source.pack.teacherObservation[locale], source.pack.reflectionPrompt[locale],
        concept.title[locale], concept.body[locale], concept.example[locale],
        ...items.flatMap(item => [item.prompt[locale], source.solutionFor(item, locale), source.hintFor(item, locale)])];
      for (const copy of copies) {
        assert.match(copy, required, topic + " " + locale);
        assert.doesNotMatch(copy, forbidden, topic + " " + locale);
      }
    }
    items.forEach((item, index) => {
      assert.equal(source.evaluateResponse(item, answers[index]), true, item.id);
      assert.equal(source.evaluateResponse(item, answers[index] + 1), false, item.id);
      assert.match(source.renderVisual(item, "ko"), /<(?:svg|table)\b/, item.id);
    });
  }
});

test("Grade 3–4 area diagrams keep a common unit square and show the full border", () => {
  const workbook = workbooks["contest-primary-unit-squares"];
  const comparison = workbook.renderVisual(workbook.pack.workbookItems[1], "en");
  const viewBoxes = [...comparison.matchAll(/viewBox="([^"]+)"/g)].map(match => match[1]);
  assert.equal(viewBoxes.length, 2);
  assert.equal(viewBoxes[0], viewBoxes[1]);
  const border = workbook.renderVisual(workbook.pack.recheckItems[0], "ko");
  assert.equal([...border.matchAll(/<rect\b/g)].length, 28);
  assert.equal([...border.matchAll(/<rect[^>]+fill="#d8e8dc"/g)].length, 22);
});

test("the organised casework lesson grades every original example consistently", () => {
  const source = workbooks["contest-organised-casework"];
  assert.equal(source.validatePack(), true);
  const { workbookItems, recheckItems } = source.pack;
  assert.equal(workbookItems.length, 4);
  assert.equal(recheckItems.length, 2);
  const expected = [3, 2, 1, 18, 1, 2];
  [...workbookItems, ...recheckItems].forEach((item, index) => {
    assert.equal(source.evaluateResponse(item, expected[index]), true, item.id);
    assert.equal(source.evaluateResponse(item, expected[index] + 1), false, item.id);
    for (const locale of ["ko", "en", "zh-Hans"]) {
      assert.ok(source.hintFor(item, locale)?.trim(), `${item.id} ${locale} teacher hint`);
      assert.ok(source.solutionFor(item, locale)?.trim(), `${item.id} ${locale} solution`);
    }
  });
});

test("Kangaroo casework review distinguishes the US and Cyprus papers and grade groups", () => {
  const practice = require("../competition/kangaroo-paper-practice.js");
  const tags = require("../competition/kangaroo-study-tags.js");
  const expected = [
    [2025, "5-6", "us", 30, "casework-integer-candidates"],
    [2025, "7-8", "us", 30, "casework-exclude-candidates"],
    [2025, "9-10", "us", 30, "sequence-and-path-recurrence"],
    [2026, "5-6", "cyprus", 23, "casework-integer-candidates"],
    [2026, "7-8", "cyprus", 27, "truth-count-casework"],
    [2026, "9-10", "cyprus", 4, "casework-exclude-candidates"],
    [2026, "9-10", "cyprus", 17, "truth-count-casework"],
    [2026, "11-12", "cyprus", 14, "casework-integer-candidates"]
  ];
  for (const [year, form, edition, question, method] of expected) {
    const item = practice.referenceFor(year, form, question);
    assert.equal(tags.tagFor(year, form, edition, question, item.sourceConcepts), method);
    assert.equal(tags.tagFor(year, form, "another-edition", question, item.sourceConcepts), null);
  }
});

test("Grade 3–4 part–whole review opens the exact lesson for each original edition", () => {
  const board = require("../competition/kangaroo-paper-practice.js");
  const tags = require("../competition/kangaroo-study-tags.js");
  const graph = require("../learning/boarding-concept-paths.js");
  const workbook = workbooks["contest-primary-part-whole"];
  assert.equal(workbook.validatePack(), true);
  const items = [...workbook.pack.workbookItems, ...workbook.pack.recheckItems];
  assert.deepEqual(items.map(workbook.formatResult), [19, 23, 50, 440, 21, 39].map(String));
  const scripts = { ko: /\p{Script=Hangul}/u, en: /[a-z]/i, "zh-Hans": /\p{Script=Han}/u };
  for (const [locale, script] of Object.entries(scripts)) {
    for (const concept of workbook.pack.conceptPages) assert.match(concept.example[locale], script, concept.id);
    for (const item of items) {
      assert.match(workbook.hintFor(item, locale), script, `${item.id} ${locale} teacher hint`);
      assert.match(workbook.solutionFor(item, locale), script, `${item.id} ${locale} solution`);
    }
    for (const index of [0, 2, 3]) {
      const item = workbook.pack.workbookItems[index];
      assert.match(workbook.renderVisual(item, locale), /<table\b/, `${item.id} ${locale} exercise table`);
    }
  }
  const remaining = ["primary-subtract-known-parts", "#unit-concept-1"];
  const overlap = ["primary-compare-overlapping-totals", "#unit-concept-2"];
  const rows = [
    [2019, 15, remaining], [2019, 17, overlap], [2019, 21, remaining], [2020, 20, remaining],
    [2021, 8, overlap], [2021, 13, overlap], [2021, 19, remaining], [2022, 10, remaining],
    [2022, 24, overlap], [2023, 12, remaining], [2024, 18, overlap]
  ];
  for (const [year, question, [tag, hash]] of rows) {
    const form = "3-4";
    const edition = board.editionFor(year, form).publisher;
    const reference = board.referenceFor(year, form, question);
    assert.equal(tags.tagFor(year, form, edition, question, reference.sourceConcepts), tag);
    assert.equal(tags.tagFor(year, form, "us", question, reference.sourceConcepts), null);
    assert.equal(tags.tagFor(year, form, edition, question, []), null);
    const { node, path } = graph.studyForTags([tag]);
    assert.deepEqual(node.grades, [3, 4]);
    assert.equal(path.id, "number");
    assert.equal(node.cluster, "contest-primary-part-whole");
    assert.ok(node.href.endsWith(hash));
  }
});
