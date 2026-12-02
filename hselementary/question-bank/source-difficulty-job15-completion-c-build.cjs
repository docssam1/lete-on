"use strict";

// Rebuild only the seven job15 exclusions handled by group C. The original
// constructors are evaluated in an isolated VM with replacement case arrays;
// their tracked files, normal pools, catalog entries and student IDs stay intact.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const DIR = __dirname;
const OUTPUT = path.join(DIR, "source-difficulty-job15-completion-c.js");
const PREFIX = "5-2-u2-practice-";

function gcd(a, b) { while (b) [a, b] = [b, a % b]; return Math.abs(a); }
function frac(a, b = 1) { const g = gcd(a, b); return [a / g, b / g]; }
function add(a, b) { return frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function sub(a, b) { return frac(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function mul(a, b) { return frac(a[0] * b[0], a[1] * b[1]); }
function exactNumber(n) { return frac(Math.round(n * 1000000), 1000000); }
function text(value) {
  let [n, d] = Array.isArray(value) ? frac(...value) : exactNumber(value);
  const whole = Math.floor(n / d), remainder = n % d;
  return remainder ? `${whole ? `${whole} ` : ""}${remainder}/${d}` : String(whole);
}
function fractionText(value) {
  const [n, d] = frac(...value);
  return d === 1 ? String(n) : `${n}/${d}`;
}
function normalized(prompt) {
  return prompt.replace(/<svg\b[\s\S]*?<\/svg>/g, "")
    .replace(/<[^>]*>/g, "").replace(/&gt;/g, ">").replace(/&lt;/g, "<")
    .replace(/\s+/g, "");
}
function sourceApi(file, replacementCases, substitutions = []) {
  let source = fs.readFileSync(path.join(DIR, file), "utf8");
  if (replacementCases) {
    const pattern = /^const cases=Object\.freeze\(.*$/m;
    assert(pattern.test(source), `${file}: case declaration changed`);
    source = source.replace(pattern, () => `const cases=Object.freeze(${JSON.stringify(replacementCases)});`);
  }
  for (const [before, after] of substitutions) {
    assert(source.includes(before), `${file}: missing reusable template ${before}`);
    source = source.split(before).join(after);
  }
  const context = { module: { exports: {} } };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(source, context, { filename: file });
  return context.module.exports;
}
function item(question, solution = question.solution, prompt = question.prompt, answer = question.answer) {
  return { prompt, answer: String(answer), solution, answerVisual: question.answerVisual || "" };
}
function solution(id, paragraphs) {
  return `<div data-source-answer="${id}">${paragraphs.map(p => `<p>${p}</p>`).join("")}</div>`;
}
const pools = {};
const reused = new Set();
function register(id, file, casesByLevel, transform, substitutions = []) {
  reused.add(file);
  const normal = sourceApi(file);
  const normalPrompts = new Set(normal.cases.map((_, i) => normalized(normal.build(i).prompt)));
  pools[id] = {};
  for (const [level, rows] of Object.entries(casesByLevel)) {
    assert.equal(rows.length, 9, `${id}/${level}`);
    const api = sourceApi(file, rows, substitutions);
    pools[id][level] = rows.map((row, i) => {
      const built = api.build(i);
      const question = transform ? transform(built, row, i, level, api) : item(built);
      assert(!normalPrompts.has(normalized(question.prompt)), `${id}/${level}/${i}: normal duplicate`);
      return question;
    });
  }
}

// 56: same-denominator shares and small compensation (easy); unlike
// denominators and several compensation steps (hard). Every child keeps a
// nonnegative whole number of marbles.
const marbles = {
  easy: [
    [[1,4],[1,4],[1,4],32,1,2,1], [[1,5],[1,5],[2,5],40,2,3,2],
    [[1,6],[2,6],[2,6],60,1,2,3], [[1,4],[1,4],[1,4],48,2,3,1],
    [[2,5],[1,5],[1,5],35,3,2,1], [[2,6],[1,6],[2,6],42,2,1,2],
    [[3,8],[1,8],[2,8],40,2,2,1], [[2,8],[2,8],[3,8],64,2,3,1],
    [[3,10],[2,10],[3,10],60,2,1,3]
  ],
  hard: [
    [[3,8],[1,6],[1,4],120,7,11,9], [[2,9],[1,4],[2,5],180,8,13,6],
    [[3,10],[2,7],[1,4],140,9,14,8], [[2,7],[1,3],[3,10],210,11,17,13],
    [[3,8],[2,9],[1,3],144,10,19,12], [[2,5],[1,7],[1,3],210,12,16,10],
    [[3,7],[1,4],[1,5],140,8,15,14], [[2,9],[2,7],[1,3],126,9,18,11],
    [[3,11],[1,4],[2,5],220,13,21,16]
  ]
};
const marbleRows = Object.fromEntries(Object.entries(marbles).map(([level, rows]) => [level, rows.map(([a,b,c,total,less1,more,less2]) => {
  const remaining = sub([1,1], add(add(a,b),c));
  const left = total * remaining[0] / remaining[1] + less1 - more + less2;
  for (const count of [total*a[0]/a[1]-less1, total*b[0]/b[1]+more, total*c[0]/c[1]-less2, left]) {
    assert(Number.isInteger(count) && count > 0, "marble counts must be positive integers");
  }
  return [a,b,c,less1,more,less2,left];
})]));
register(PREFIX + "56-marbles-similar", "source-5-2-u2-p81-q56-similar.js", marbleRows, (q, row) => {
  const [a,b,c,less1,more,less2,left] = row;
  const sum = add(add(a,b),c), remain = sub([1,1], sum), known = left-less1+more-less2;
  const total = known * remain[1] / remain[0];
  return item(q, solution(PREFIX + "56-marbles-similar", [
    `세 사람이 전체의 ${fractionText(a)}, ${fractionText(b)}, ${fractionText(c)}만큼씩만 가졌다면, 남은 구슬은 전체의 1−${fractionText(sum)}=${fractionText(remain)}입니다.`,
    `대한이와 만세가 덜 가져간 구슬은 남은 수를 늘리고, 민국이가 더 가져간 구슬은 남은 수를 줄입니다. 따라서 전체의 ${fractionText(remain)}에 해당하는 수는 ${left}−${less1}+${more}−${less2}=${known}개입니다.`,
    `${remain[0]}부분이 ${known}개이므로 전체 ${remain[1]}부분은 ${known}÷${remain[0]}×${remain[1]}=${total}개입니다. 대한이가 가진 구슬은 ${total}×${fractionText(a)}−${less1}=<strong>${q.answer}</strong>입니다.`
  ]));
});

// 57: unit-fraction equal shares (easy), two non-unit fractions (hard).
const equalEasy = [[2,3,4],[3,2,4],[2,5,3],[3,4,3],[4,3,5],[5,2,3],[2,3,5],[3,2,6],[5,3,5]];
const equalHard = [
  [2,3,3,4,2], [2,5,3,4,1], [3,4,4,5,1], [2,3,4,5,2],
  [3,5,2,3,2], [3,7,2,3,1], [2,7,3,5,1], [2,5,3,5,8], [3,7,2,7,5]
];
const equalHardRows = equalHard.map(([p,q,r,s,k]) => {
  const factor = gcd(q*r, s*p);
  return [q*r/factor, s*p/factor, k];
});
register(PREFIX + "57-equal-fractions-similar", "source-5-2-u2-p82-q57-similar.js", { easy: equalEasy, hard: equalHardRows }, (q, row, i, level) => {
  if (level === "easy") return item(q);
  const [p,den1,r,den2,k] = equalHard[i], [boys,girls] = row;
  const total = (boys+girls)*k, factor = gcd(den1*r, den2*p);
  const prompt = q.prompt.replace(/(남학생<\/span> 수의 )1\/\d+/, `$1${p}/${den1}`)
    .replace(/(여학생<\/span> 수의 )1\/\d+/, `$1${r}/${den2}`);
  return item(q, solution(PREFIX + "57-equal-fractions-similar", [
    `남학생 수의 ${p}/${den1}과 여학생 수의 ${r}/${den2}에 해당하는 같은 양을 ${p*r}부분으로 나누어 생각합니다. 그러면 남학생은 ${den1}×${r}=${den1*r}부분, 여학생은 ${den2}×${p}=${den2*p}부분입니다.`,
    factor === 1 ? `전체는 같은 크기의 ${boys}+${girls}=${boys+girls}부분입니다.` : `두 부분 수를 각각 ${factor}로 나누면 남학생은 ${boys}부분, 여학생은 ${girls}부분입니다. 전체는 ${boys+girls}부분입니다.`,
    `한 부분은 ${total}÷${boys+girls}=${k}명입니다. 따라서 남학생은 ${k}×${boys}=<strong>${q.answer}</strong>입니다.`
  ]), prompt);
});

// 58: two days with a whole-number increase (easy), three to five days with
// fractional increases (hard). Keep the existing wording and fraction renderer.
const growth = {
  easy: [[2,8,2],[2,12,2],[2,16,2],[3,18,2],[3,27,2],[3,36,2],[4,32,2],[4,48,2],[4,64,2]],
  hard: [[2,11,4],[3,13,3],[4,17,3],[5,19,3],[3,23,4],[2,29,5],[4,31,4],[5,37,4],[3,41,5]]
};
register(PREFIX + "58-growth-similar", "source-5-2-u2-p82-q58-similar.js", growth, (q, row) => {
  const [d,h,days] = row, ratio = [d+1,d];
  const after = frac((d+1)**days, d**days), gain = sub(after,[1,1]), delta = mul([h,1],gain);
  const oldDelta = text(frac(h*((d+1)**3-d**3), d**3));
  const prompt = q.prompt.replace("관찰을 시작하고", "관찰을 시작한 때부터")
    .replace("3일</span> 후에 첫날보다", `${days}일</span>이 지난 뒤에 처음보다`)
    .replace(`${oldDelta}cm 더`, `${text(delta)}cm 더`).replaceAll("첫날", "처음 잰");
  return item(q, solution(PREFIX + "58-growth-similar", [
    `하루 뒤의 키는 전날의 1+1/${d}=${fractionText(ratio)}배입니다. ${days}일 후의 키는 처음의 ${Array(days).fill(fractionText(ratio)).join("×")}=${fractionText(after)}배입니다.`,
    `늘어난 키는 처음 키의 ${fractionText(after)}−1=${fractionText(gain)}입니다. 처음 키를 ${gain[1]}부분으로 나누면, 늘어난 ${text(delta)}cm는 그중 ${gain[0]}부분입니다.`,
    `따라서 처음 키는 ${text(delta)}×${gain[1]}÷${gain[0]}=<strong>${q.answer}</strong>입니다.`
  ]), prompt);
});

// 59: reuse the live segment SVG constructor, including proportional spacing.
const linkedFile = "source-5-2-u2-linked-practice.js";
reused.add(linkedFile);
const linked = sourceApi(linkedFile, null, [[
  "return Object.freeze({rows,legacyTotalDifferenceCase,match,resolves,build,install});",
  "return Object.freeze({rows,legacyTotalDifferenceCase,segmentRatioCase,match,resolves,build,install});"
]]);
const segmentId = PREFIX + "59-segment-similar";
const segmentCases = {
  easy: [[1,2,3,2,10],[1,2,4,3,18],[2,3,4,2,12],[1,3,5,2,16],[2,3,5,3,21],[1,2,3,5,22],[2,5,6,2,18],[1,3,4,4,24],[2,3,4,4,25]],
  hard: [[3,6,8,2.5,25],[4,6,9,1.5,18],[4,10,15,0.5,11],[6,10,15,1.25,25],[6,9,14,1.5,28],[8,12,15,0.75,19],[9,12,16,1.25,26],[8,14,21,1.5,40],[10,15,18,0.5,14]]
};
pools[segmentId] = {};
const normalSegment = linked.rows.find(q => q.id === segmentId);
const normalSegmentPrompts = new Set(Array.from({length:9}, (_,i) => normalized(linked.build(normalSegment,i).prompt)));
for (const [level, rows] of Object.entries(segmentCases)) {
  pools[segmentId][level] = rows.map(([a,b,c,scale,ce], i) => {
    assert(ce > c*scale, "the last segment must have positive length");
    const q = linked.segmentRatioCase(a,b,c,scale,ce), ad = (a+b+c)*scale, ac = (a+b)*scale;
    const first = fractionText([a,b]), second = fractionText([b,c]);
    let prompt = q.prompt.replace(`거리의 ${a}/${b}이고`, `거리의 ${first}이고`)
      .replace(`거리의 ${b}/${c}입니다`, `거리의 ${second}입니다`)
      .replace(`거리가 ${ad}cm`, `거리가 ${text(ad)}cm`);
    prompt = `<div class="u2p76practice-question" data-source-item-id="${segmentId}" data-pool-index="${i}">${prompt}</div>`;
    assert(!normalSegmentPrompts.has(normalized(prompt)), "segment normal duplicate");
    return item(q, solution(segmentId, [
      `나다를 같은 크기의 ${b}부분으로 보면, 가나는 그 ${first}인 ${a}부분입니다. 나다가 다라의 ${second}이므로 다라는 ${c}부분입니다.`,
      `가라는 ${a}+${b}+${c}=${a+b+c}부분이며 ${text(ad)}cm입니다. 한 부분은 ${text(ad)}÷${a+b+c}=${text(scale)}cm입니다.`,
      `가다는 ${a+b}부분이므로 ${text(scale)}×${a+b}=${text(ac)}cm입니다. 여기에 다마를 더하면 가마는 ${text(ac)}+${ce}=<strong>${text(ac+ce)}cm</strong>입니다.`
    ]), prompt, `${text(ac+ce)}cm`);
  });
}

// 60: integral widths and integer multipliers (easy), mixed-number widths and
// fractional multipliers (hard). Explain reverse scaling with equal parts.
const perimeters = {
  easy: Array.from({length:9}, (_,i) => [[i+1,1],[2+i%4,1],[2+i%2,1]]),
  hard: [
    [[11,4],[7,3],[7,4]], [[13,5],[11,4],[8,5]], [[17,6],[13,5],[11,6]],
    [[19,7],[5,2],[13,7]], [[23,8],[7,3],[15,8]], [[25,9],[11,6],[17,9]],
    [[31,10],[17,6],[19,10]], [[29,12],[9,4],[23,12]], [[37,15],[8,3],[29,15]]
  ]
};
register(PREFIX + "60-perimeter-change-similar", "source-5-2-u2-p82-q60-similar.js", perimeters, (q,row) => {
  const [w,h,m] = row, before=mul(add(w,h),[2,1]), after=mul(add(mul(w,m),h),[2,1]);
  const delta=sub(after,before), growth=mul(delta,[1,2]), factor=sub(m,[1,1]);
  return item(q, solution(PREFIX + "60-perimeter-change-similar", [
    `둘레는 ${text(after)}−${text(before)}=${text(delta)}cm 늘었습니다. 세로는 그대로이고 가로가 두 번 들어가므로 가로가 늘어난 길이는 ${text(delta)}÷2=${text(growth)}cm입니다.`,
    `가로가 ${text(m)}배가 되었으므로 늘어난 길이는 원래 가로의 ${text(m)}−1=${fractionText(factor)}입니다.`,
    `원래 가로를 ${factor[1]}부분으로 나눈 것 중 ${factor[0]}부분이 ${text(growth)}cm입니다. 원래 가로는 ${text(growth)}×${factor[1]}÷${factor[0]}=<strong>${q.answer}</strong>입니다.`
  ]));
});

// 61: smaller numerators (easy), nontrivial common multiples (hard). All input
// fractions are reduced before applying the source constructor's rule.
const unitFractions = {
  easy: [[3,2,2,3],[4,3,2,5],[5,2,3,4],[3,2,1,2],[5,3,2,7],[7,2,2,3],[8,3,4,5],[9,4,3,5],[10,3,4,7]],
  hard: [[14,5,6,25],[15,4,10,21],[18,7,12,35],[20,9,14,25],[21,8,15,22],[22,9,33,40],[24,11,18,35],[25,12,15,28],[28,9,21,50]]
};
register(PREFIX + "61-unit-fraction-similar", "source-5-2-u2-p82-q61-similar.js", unitFractions, (q,row) => {
  const [a,b,c,d] = row;
  assert.equal(gcd(a,b),1); assert.equal(gcd(c,d),1);
  const denominator=a*c/gcd(a,c), firstUnit=b*denominator/a, secondUnit=d*denominator/c;
  return item(q, solution(PREFIX + "61-unit-fraction-similar", [
    `${text([a,b])}=${a}/${b}, ${text([c,d])}=${c}/${d}이고 두 분수는 모두 기약분수입니다. 곱한 뒤 분자가 1이 되려면 곱할 단위분수의 분모는 ${a}와 ${c}의 공배수여야 합니다.`,
    `단위분수는 분모가 작을수록 큽니다. ${a}와 ${c}의 공배수 중 가장 작은 수는 ${denominator}이므로 구하는 분수는 <strong>1/${denominator}</strong>입니다.`,
    `확인하면 ${a}/${b}×1/${denominator}=1/${firstUnit}, ${c}/${d}×1/${denominator}=1/${secondUnit}로 두 곱이 모두 단위분수입니다.`
  ]));
});

// 62: fewer/smaller candidate denominators (easy); more divisors and mixed
// numbers with larger denominators (hard). The strict bounds remain explicit.
const coprime = {
  easy: [[5,4],[7,3],[8,3],[9,4],[10,3],[11,5],[12,5],[13,4],[14,5]],
  hard: [[36,11],[40,9],[45,8],[48,11],[54,13],[56,15],[60,11],[63,16],[72,17]]
};
const coprimeId=PREFIX+"62-coprime-fractions-similar";
const coprimeFile="source-5-2-u2-p82-q62-similar.js";
reused.add(coprimeFile);
pools[coprimeId]={};
for (const [level, rows] of Object.entries(coprime)) {
  const lower=level==="easy"?2:8, upper=level==="easy"?18:28;
  const api=sourceApi(coprimeFile, rows, [
    ["for(let d=11;d<=a;d++)",`for(let d=${lower+1};d<=a;d++)`],
    ["n<40",`n<${upper}`], ["㉠&gt;10",`㉠&gt;${lower}`], ["㉡&lt;40",`㉡&lt;${upper}`],
    ["10보다 큰",`${lower}보다 큰`], ["40보다 작은",`${upper}보다 작은`]
  ]);
  pools[coprimeId][level]=rows.map((row,i)=>{assert.equal(gcd(...row),1);return item(api.build(i));});
}

for (const [id,levels] of Object.entries(pools)) {
  const all=[];
  for (const [level,questions] of Object.entries(levels)) {
    assert.equal(questions.length,9,`${id}/${level}: count`);
    assert.equal(new Set(questions.map(q=>q.answer)).size,9,`${id}/${level}: repeated answer`);
    all.push(...questions);
  }
  assert.equal(new Set(all.map(q=>normalized(q.prompt))).size,18,`${id}: repeated prompt`);
  for(const q of all) {
    const plain=q.solution.replace(/<[^>]*>/g,"");
    assert(!/(?:1\/n|\b[xyz]\b|方程|二つ)/.test(plain),`${id}: non-elementary text`);
    assert(!/÷\d+\/\d+/.test(plain),`${id}: division by a fraction`);
  }
}
const output = `// job15 excluded types: group C, 7 types × (easy 9 + hard 9).\n// Generated by source-difficulty-job15-completion-c-build.cjs; normal source files remain unchanged.\n(function(root) {\n  "use strict";\n  const pools = ${JSON.stringify(pools,null,2)};\n  const target = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};\n  Object.assign(target, pools);\n})(typeof window !== "undefined" ? window : globalThis);\n`;
const checkOnly = process.argv.includes("--check");
if (checkOnly) {
  assert(fs.readFileSync(OUTPUT).equals(Buffer.from(output, "utf8")),
    "Generated group C data differs; rebuild without --check after reviewing the change.");
} else {
  fs.writeFileSync(OUTPUT, output);
}
console.log(JSON.stringify({mode:checkOnly?"check":"write",output:OUTPUT,types:Object.keys(pools).length,questions:126,reusedSources:[...reused]},null,2));
