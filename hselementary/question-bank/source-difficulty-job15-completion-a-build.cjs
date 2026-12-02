"use strict";

// Reuse the established question constructors without editing their normal pools.
// Run from any directory; --check fails if the committed data needs rebuilding.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const prefix = "5-2-u2-practice-";
const output = path.join(__dirname, "source-difficulty-job15-completion-a.js");
const pools = {};

function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }
function fraction(n, d) { const g = gcd(n, d); return [n / g, d / g]; }
function ftext([n, d]) { return d === 1 ? String(n) : `${n}/${d}`; }
function load(file, rows, declaration = "cases") {
  let source = fs.readFileSync(path.join(__dirname, file), "utf8");
  if (rows) {
    const start = source.indexOf(`const ${declaration}=`);
    const end = source.indexOf("\nfunction ", start);
    assert(start >= 0 && end > start, `No reusable ${declaration} in ${file}`);
    source = source.slice(0, start) + `const ${declaration}=Object.freeze(${JSON.stringify(rows)}.map(Object.freeze));` + source.slice(end);
  }
  const context = { module: { exports: {} } };
  context.window = context;
  vm.runInNewContext(source, context, { filename: file });
  return context.module.exports;
}
function item(q, index, solution) {
  assert(q && q.prompt && q.answer !== undefined && q.solution, "Incomplete source constructor result");
  let prompt = q.prompt.replace(/data-pool-index="\d+"/, `data-pool-index="${index}"`)
    .replace(/통과하는 데 ([^<]*?)이 걸렸다/, "통과하는 데 걸린 시간은 $1이다");
  // The production print font paints the cm label past the old 290px viewBox.
  // Give only these new questions enough annotation margin; keep all geometry.
  if (q.sourceItemId === prefix + "35-midpoint-similar")
    prompt = prompt.replace('viewBox="0 0 290 220"', 'viewBox="0 0 310 220"');
  return {
    prompt,
    answer: String(q.answer), solution: solution || q.solution, answerVisual: q.answerVisual || ""
  };
}
function canonical(html) {
  return html.replace(/\sdata-[\w-]+="[^"]*"/g, "").replace(/\s+/g, " ").trim();
}
function add(suffix, file, easy, hard, rewrite, declaration = "cases") {
  const id = prefix + suffix;
  const normalApi = load(file);
  const normals = Array.from({ length: 9 }, (_, i) => normalApi.build(i));
  const seen = new Set(normals.map(q => canonical(q.prompt)));
  pools[id] = {};
  for (const [level, rows] of [["easy", easy], ["hard", hard]]) {
    assert.equal(rows.length, 9);
    const api = load(file, rows, declaration);
    pools[id][level] = rows.map((row, i) => {
      const q = api.build(i), result = item(q, i, rewrite && rewrite(row, q, id));
      const key = canonical(result.prompt);
      assert(!seen.has(key), `${id}/${level}/${i}: duplicate normal or new question`);
      seen.add(key);
      return result;
    });
    assert.equal(new Set(pools[id][level].map(q => q.answer)).size, 9, `${id}/${level}: repeated answer`);
  }
}

// 3: like denominators and whole-number shaded widths -> unlike denominators.
add("3-shaded-similar", "source-5-2-u2-p75-q3-similar.js", [
  [7,2,3,2,2], [9,2,3,2,2], [11,2,5,2,3], [13,2,3,2,2], [15,2,5,2,3],
  [17,2,3,2,3], [9,2,5,2,4], [11,2,3,2,3], [13,2,5,2,4]
], [
  [23,3,9,4,5], [31,4,7,3,4], [38,5,11,6,7], [47,6,9,5,5], [51,7,13,4,6],
  [61,8,8,3,7], [29,4,12,5,8], [25,3,17,6,5], [43,5,15,7,4]
]);

// 6: half hours -> thirds, sixths and twelfths of an hour; distances remain integers.
function distanceRow(speed, hours, minutes) {
  const [num, den] = fraction(hours * 60 + minutes, 60);
  const answer = speed * num / den;
  assert(Number.isInteger(answer));
  return { speed, hours, minutes, num, den, answer };
}
add("6-distance-similar", "source-5-2-u2-p75-q6-distance-practice.js",
  Array.from({length:9}, (_, i) => distanceRow(24 + 6 * i, 1 + i % 2, 30)),
  [20,25,35,40,50,55,20,25,35].map((minutes, i) => distanceRow(60 + 12 * i, 2 + Math.floor(i / 3), minutes)),
  null, "rows");

// 20: preserve the source-faithful direction (fraction times a natural number).
// It is different from t1-3, which asks which listed fractions become integers.
const linked = load("source-5-2-u2-linked-practice.js");
const q20 = linked.rows.find(q => q.id === prefix + "20-source-faithful-similar");
const normal20 = new Set(Array.from({length:9}, (_, i) => canonical(linked.build(q20, i).prompt)));
const easy20 = [[1,2,2,12],[2,3,3,11],[3,4,4,20],[2,5,5,17],[3,5,5,22],[1,3,3,9],[2,7,7,21],[3,7,7,34],[4,5,5,16]];
const hard20 = [[2,3,4,87],[3,4,6,109],[4,5,6,199],[5,6,8,279],[3,7,10,287],[5,8,6,171],[7,9,12,399],[4,9,15,319],[5,12,8,169]];
pools[q20.id] = {};
for (const [level, rows] of [["easy", easy20], ["hard", hard20]]) {
  pools[q20.id][level] = rows.map(([a,b,d,limit], index) => {
    const common = b * d / gcd(b,d), first = a * common / b, tick = common / d;
    const step = (first * tick / gcd(first,tick)) / tick;
    const count = Math.floor(limit / step), last = step * count;
    const listed = Array.from({length:count}, (_, i) => step * (i+1)).join(", ");
    const prompt = `<p>다음 ${limit}개의 수 중에서 분수 ${a}/${b}에 자연수를 곱하여 나타낼 수 있는 것은 모두 몇 개인가요?</p><p>1/${d}, 2/${d}, 3/${d}, …, ${limit}/${d}</p>`;
    const explanation = b === d
      ? `<p>분모가 모두 ${d}로 같습니다. ${a}/${b}에 자연수를 곱하면 분자는 ${a}의 배수가 됩니다.</p>`
      : `<p>분모를 ${common}로 맞추면 ${a}/${b}=${first}/${common}이고, 나열된 수의 분자는 ${tick}, ${tick*2}, ${tick*3}, …입니다. ${a}/${b}에 자연수를 곱한 수의 분자는 ${first}의 배수이므로, 두 목록에 함께 있는 분자는 ${first}의 배수이면서 ${tick}의 배수인 수입니다.</p><p>가장 작은 공배수는 ${step*tick}입니다. 따라서 원래 목록의 분자가 ${step*tick}÷${tick}=${step}의 배수인 수를 셉니다.</p>`;
    const solution = explanation + `<p>1부터 ${limit}까지 ${step}의 배수는 ${listed}입니다. 마지막 배수는 ${last}입니다. 다음 배수는 ${last+step}입니다. ${limit}보다 크므로 가능한 수는 <strong>${count}개</strong>입니다.</p>`;
    const result = item(linked.build({...q20, prompt, solution, answer:`${count}개`}, 0), index);
    const key = canonical(result.prompt); assert(!normal20.has(key)); normal20.add(key);
    return result;
  });
  assert.equal(new Set(pools[q20.id][level].map(q=>q.answer)).size, 9);
}

// 25: small denominators -> larger denominators and a strict equality boundary.
add("25-inequality-similar", "source-5-2-u2-p78-q25-similar.js",
  Array.from({length:9}, (_, i) => [2, 2 * (i + 1) + 1]),
  Array.from({length:9}, (_, i) => [5+i, (5+i) * (11+i)]),
  ([a,b], q, id) => {
    const max=Math.floor((b-1)/a);
    return `<div data-source-answer="${id}"><p>왼쪽을 곱하면 분자가 1이고 분모가 ${a}×□인 분수입니다. 분자가 같을 때 분모가 작을수록 분수가 크므로 ${a}×□는 ${b}보다 작아야 합니다.</p><p>${a}×${max}=${a*max}&lt;${b}이지만, ${a}×${max+1}=${a*(max+1)}≥${b}입니다. 따라서 가능한 자연수는 <strong>${q.answer}</strong>입니다.</p></div>`;
  });

// 35: the two midpoint constructions stay unchanged; no Pythagorean theorem.
add("35-midpoint-similar", "source-5-2-u2-p79-q35-similar.js",
  [[3,2],[5,2],[7,2],[9,2],[11,2],[13,2],[15,2],[5,4],[9,4]],
  [[37,5],[41,6],[43,7],[53,8],[61,9],[29,5],[23,6],[38,7],[47,8]]);

// 44: minute units and integer speeds -> mixed minutes/seconds and half-metre speeds.
add("44-train-similar", "source-5-2-u2-p80-q44-similar.js", [
  [60,300,60,120], [80,400,60,120], [100,500,60,180], [120,600,60,120],
  [140,700,60,180], [160,800,60,120], [180,900,60,180], [200,1000,60,240], [220,1100,60,240]
], [
  [90,450,80,140], [110,770,160,230], [150,975,150,190], [130,910,160,210],
  [170,1105,150,250], [190,1235,150,270], [210,1365,150,290], [230,1495,150,310], [250,1625,150,330]
]);

// 53: recover each whole by dividing by a natural numerator and multiplying by its denominator.
const easy53 = [[4,1,2,1,2,12],[5,1,2,1,2,14],[6,1,2,1,2,16],[4,1,3,1,2,18],[5,1,3,1,2,20],[6,1,3,1,2,22],[4,1,2,1,3,24],[5,1,2,1,3,26],[6,1,2,1,3,28]];
const hard53 = [[6,3,5,2,7,18],[7,4,7,3,8,24],[5,5,8,2,3,30],[8,3,7,4,5,36],[6,5,9,3,4,45],[7,4,9,2,5,32],[5,7,10,3,7,42],[8,5,11,2,9,30],[6,7,12,4,9,56]];
add("53-students-similar", "source-5-2-u2-p81-q53-similar.js", easy53, hard53,
  ([grade,fn,fd,gn,gd,count], q, id) => {
    const females = count / gn * gd, fifth = females / fn * fd, total = fifth * grade;
    assert([count/gn, females, females/fn, fifth, total].every(Number.isInteger));
    assert.equal(q.answer, `${total}명`);
    return `<div data-source-answer="${id}"><p>5학년 여학생을 ${gd}묶음으로 똑같이 나누면 그중 ${gn}묶음이 ${count}명입니다. 따라서 5학년 여학생은 ${count}÷${gn}×${gd}=${females}명입니다.</p><p>5학년 전체를 ${fd}묶음으로 나눈 것 중 ${fn}묶음이 ${females}명이므로 5학년 학생은 ${females}÷${fn}×${fd}=${fifth}명입니다.</p><p>5학년 학생이 전교생의 1/${grade}이므로 전교생은 ${fifth}×${grade}=<strong>${total}명</strong>입니다.</p></div>`;
  });

// 55: integer counts at EVERY transfer, checked when selecting numeric conditions.
const easy55 = [
  [[1,2],[1,2],[1,2],[1,2],2], [[1,3],[1,2],[1,2],[1,2],4],
  [[1,2],[1,3],[1,2],[1,2],6], [[1,2],[1,2],[1,3],[1,2],8],
  [[1,2],[1,2],[1,2],[1,3],10], [[1,3],[1,3],[1,2],[1,2],12],
  [[1,3],[1,2],[1,3],[1,2],16], [[1,2],[1,3],[1,2],[1,3],20],
  [[1,3],[1,3],[1,3],[1,2],24]
];
const hardParts = [
  [[2,5],[3,7],[1,4],[2,3]], [[3,8],[2,5],[1,3],[2,7]],
  [[2,7],[3,5],[1,4],[3,8]], [[3,7],[2,3],[3,8],[1,5]],
  [[2,5],[1,3],[3,7],[1,2]], [[3,8],[2,5],[1,3],[2,5]],
  [[2,7],[3,5],[1,2],[2,3]], [[3,10],[2,7],[1,5],[1,4]],
  [[4,9],[2,5],[1,3],[2,7]]
];
const usedTotals = new Set();
const hard55 = hardParts.map((parts, i) => {
  for (let total=120+i*20; total<=2000; total++) {
    if (usedTotals.has(total)) continue;
    let remaining=total, valid=true;
    for (const [n,d] of parts) {
      const next=remaining*(d-n)/d;
      if (!Number.isInteger(next)) { valid=false; break; }
      remaining=next;
    }
    if (valid && remaining >= 8) { usedTotals.add(total); return [...parts, remaining]; }
  }
  throw new Error("No integer candy case");
});
add("55-candy-similar", "source-5-2-u2-p81-q55-similar.js", easy55, hard55,
  (row, q, id) => {
    const kept = row.slice(0,4).map(([n,d]) => fraction(d-n,d));
    let count=row[4];
    const lines=[];
    for (let step=3; step>=0; step--) {
      const [n,d]=kept[step], before=count/n*d;
      assert(Number.isInteger(count/n) && Number.isInteger(before), "Fractional candy at intermediate step");
      lines.push(`${step+1}번째로 주거나 먹기 전에는 ${count}÷${n}×${d}=${before}개`);
      count=before;
    }
    assert.equal(q.answer, `${count}개`);
    return `<div data-source-answer="${id}"><p>남기는 비율은 차례로 ${kept.map(ftext).join(", ")}입니다. 남은 양을 분자만큼의 같은 묶음으로 나누고 분모만큼 모으면, 주거나 먹기 전의 양을 알 수 있습니다.</p><p>마지막부터 거꾸로 계산합니다. ${lines.join("입니다. ")}입니다.</p><p>따라서 처음 받은 사탕은 <strong>${count}개</strong>입니다.</p></div>`;
  });

assert.equal(Object.keys(pools).length, 8);
const content = `// Generated by source-difficulty-job15-completion-a-build.cjs. Normal source files are reused and unchanged.\n(function (root) {\n  "use strict";\n  Object.assign(root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {}, ${JSON.stringify(pools, null, 2)});\n})(typeof window !== "undefined" ? window : globalThis);\n`;
if (process.argv.includes("--check")) {
  assert.equal(fs.readFileSync(output,"utf8"), content, "Rebuild completion-a.js");
} else fs.writeFileSync(output, content);
console.log(JSON.stringify({group:"a", types:8, questions:144, deterministic:true, output:path.basename(output)}));
