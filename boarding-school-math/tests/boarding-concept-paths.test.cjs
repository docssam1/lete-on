"use strict";
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const graph = require("../learning/boarding-concept-paths.js");
const contestWorkbooks = require("../learning/contest-foundations-workbooks.js");
const grade7EEWorkbooks = require("../learning/grade7-ee-unit-workbooks.js");
const root = path.resolve(__dirname, "..");
const courses = { prealgebra: require("../curriculum/prealgebra-course.js"), algebra1: require("../curriculum/algebra-1-course.js"), algebra2: require("../curriculum/algebra-2-course.js"), geometry: require("../curriculum/geometry-course.js"), precalculus: require("../curriculum/precalculus-course.js") };
const files = { "6.NS.A": "grade6-ns-a", "6.NS.B": "grade6-ns-b", "6.NS.C": "grade6-ns-c", "6.RP.A": "grade6-rp-a", "6.EE.A": "grade6-ee-a", "6.EE.B": "grade6-ee-b", "6.G.A": "grade6-g-a", "6.SP.B": "grade6-sp-b", "7.NS.A": "grade7-ns-a", "7.RP.A": "grade7-rp-a", "7.SP.C": "grade7-sp-c", "7.SP.C.models": "grade7-sp-c-models", "7.G.A": "grade7-g-a", "7.G.B": "grade7-g-b", "7.SP.A": "grade7-sp-a", "7.SP.B": "grade7-sp-b" };
const animation = require("../learning/animated-math-lessons.js");

test("seven paths reference unique public nodes and original trilingual explanation criteria", () => {
  assert.equal(graph.paths.length, 7); assert.equal(graph.nodes.length, 127);
  const ids = new Set(graph.nodes.map(n => n.id)); assert.equal(ids.size, graph.nodes.length);
  assert.deepEqual(new Set(graph.paths.flatMap(p => p.nodes)), ids);
  for (const node of graph.nodes) {
    for (const locale of ["ko", "en", "zh-Hans"]) {
      assert.ok(node.title[locale]); assert.ok(node.evidence[locale]);
      if (locale !== "ko") assert.doesNotMatch(node.title[locale] + node.evidence[locale], /[가-힣]/);
    }
    assert.equal(Object.isFrozen(node), true);
    assert.ok(graph.practiceCounts[node.id], node.id + " practice counts");
    assert.ok(node.href.startsWith("./"));
    const url = new URL(node.href, "https://local.test/");
    assert.ok(fs.existsSync(path.join(root, url.pathname)));
    assert.notEqual(url.searchParams.get("edition"), "teacher"); assert.notEqual(url.searchParams.get("audience"), "teacher");
    if (node.cluster) {
      const source = contestWorkbooks[node.cluster] || grade7EEWorkbooks[node.cluster] || require("../learning/" + files[node.cluster] + "-unit-workbook.js");
      assert.equal(source.pack.clusterId, node.cluster);
      const standards = source.pack.workbookItems.flatMap(i => i.standardIds || []);
      for (const standard of node.standards) assert.ok(standards.some(id => id === standard || id.startsWith(standard) && /^[a-z]$/.test(id.slice(standard.length))), standard);
    } else if (node.standards.length || url.hash.startsWith("#lesson-")) {
      const name = url.pathname.match(/^\/(.*)-workbook.html$/)[1];
      const unit = courses[name].units.find(u => u.id === url.searchParams.get("unit")); assert.ok(unit);
      node.standards.forEach(s => assert.ok(unit.standards.includes(s)));
      if (url.hash) {
        const lesson = Number(url.hash.split("-").at(-1));
        assert.equal(url.hash, "#lesson-" + unit.id + "-" + lesson);
        assert.ok(unit.lessons[lesson - 1]?.practice.length);
      }
    }
    if (node.animation) assert.ok(animation.lessons.some(l => l.id === node.animation));
  }
});

test("integer triangle inequality workbook and exact paper routes are registered", () => {
  const pack = contestWorkbooks["contest-triangle-inequality"];
  assert.equal(pack.pack.clusterId, "contest-triangle-inequality");
  assert.deepEqual(pack.pack.workbookItems.map(item => item.answer), [11, 9]);
  assert.deepEqual(pack.pack.recheckItems.map(item => item.answer), [10]);
  const node = graph.nodes.find(item => item.id === "triangle-inequality-perimeter");
  const tags = require("../competition/kangaroo-study-tags.js");
  assert.deepEqual(node.grades, [7, 8, 9, 10, 11, 12]);
  assert.deepEqual(node.tags, ["triangle-inequality-perimeter"]);
  assert.equal(graph.studyForTags([tags.tagFor(2019, "7-8", "cyprus", 4, ["isosceles-triangles"])]).node.id, node.id);
  for (const unrelated of ["triangle-inequality-with-integer-sides", "check-both-isosceles-side-cases-against-the-triangle-inequality", "intersect-triangle-inequality-bounds-for-edges", "isosceles-triangles"]) {
    assert.equal(graph.studyForTags([unrelated]), null, unrelated);
  }
  assert.equal(new URL(node.href, "https://local.test/").searchParams.get("cluster"), "contest-triangle-inequality");
  for (const [year, form, edition, question, sourceTag] of [
    [2019, "7-8", "cyprus", 4, "isosceles-triangles"],
    [2020, "9-10", "mawhiba", 14, "check-both-isosceles-side-cases-against-the-triangle-inequality"],
    [2023, "11-12", "cyprus", 11, "intersect-triangle-inequality-bounds-for-edges"],
    [2026, "11-12", "cyprus", 1, "triangle-inequality-with-integer-sides"]
  ]) assert.equal(tags.tagFor(year, form, edition, question, [sourceTag]), "triangle-inequality-perimeter");
  const reference = require("../competition/amc-original-item-concept-reference.js").referenceFor("amc10", 2025, "A", 3);
  assert.ok(graph.reviewTags(reference).includes("triangle-inequality-perimeter"));
  const studySource = fs.readFileSync(path.join(root, "boarding-study.js"), "utf8");
  assert.ok(studySource.includes('["contest-triangle-inequality", "삼각형의 세 변과 둘레", "kangaroo", null, [7, 8, 9, 10, 11, 12]]'));
});

test("new Grade 6 concept tags resolve to their exact workbook lessons", () => {
  const specs = [
    ["truth-count-casework", "rule-truth-cases", "contest-checking-rules", "#unit-concept-1", 6, 3],
    ["compare-matching-patterns", "rule-compare-patterns", "contest-checking-rules", "#unit-concept-2", 6, 3],
    ["calendar-month-rule", "rule-calendar-inputs", "contest-checking-rules", "#unit-concept-3", 6, 3],
    ["digit-occurrence-by-place", "digit-target-count", "contest-digit-occurrences", "#unit-concept-1", 2, 1],
    ["nested-fraction-extrema", "nested-reciprocal-bounds", "contest-nested-fraction-bounds", "#unit-concept-1", 2, 1],
    ["rectangle-area-common-perimeter", "rectangle-common-perimeters", "contest-common-perimeters", "#unit-concept-1", 2, 1],
    ["disjoint-exchange-cycles", "exchange-permutation-cycles", "contest-cycle-paths", "#unit-concept-1", 4, 2],
    ["unduplicated-directed-pairs", "directed-pair-walks", "contest-cycle-paths", "#unit-concept-2", 4, 2],
    ["alternate-row-numbering", "alternating-row-numbering", "contest-alternating-row-numbering", "#unit-concept-1", 2, 1],
    ["nearest-decimal-boundaries", "decimal-rounding-boundaries", "contest-decimal-rounding-boundaries", "#unit-concept-1", 2, 1],
    ["count-exposed-cube-faces-by-layer", "exposed-cube-faces", "contest-exposed-cube-faces", "#unit-concept-1", 2, 1],
    ["distinct-balance-differences", "balance-weight-differences", "contest-balance-weight-differences", "#unit-concept-1", 2, 1]
  ];
  const strandsByCluster = {
    "contest-checking-rules": ["truthCases", "comparePatterns", "calendarInputs"],
    "contest-digit-occurrences": ["digitOccurrence"],
    "contest-nested-fraction-bounds": ["nestedBounds"],
    "contest-common-perimeters": ["rectanglePerimeter"],
    "contest-cycle-paths": ["exchangeCycles", "directedWalks"],
    "contest-alternating-row-numbering": ["alternateRows"],
    "contest-decimal-rounding-boundaries": ["roundingBoundaries"],
    "contest-exposed-cube-faces": ["exposedLayers"],
    "contest-balance-weight-differences": ["balanceDifferences"]
  };
  const titleByCluster = {
    "contest-checking-rules": "조건의 참·거짓과 규칙 확인",
    "contest-digit-occurrences": "특정 숫자가 나타나는 횟수",
    "contest-nested-fraction-bounds": "역수를 포함한 분수의 크기",
    "contest-common-perimeters": "직사각형의 넓이와 공통 둘레",
    "contest-cycle-paths": "교환 규칙과 방향이 있는 경로",
    "contest-alternating-row-numbering": "방향이 번갈아 바뀌는 행의 번호",
    "contest-decimal-rounding-boundaries": "반올림하기 전 수의 범위",
    "contest-exposed-cube-faces": "겉으로 드러난 면과 층별 세기",
    "contest-balance-weight-differences": "양팔저울로 잴 수 있는 무게"
  };
  for (const [tag, conceptId, cluster, anchor, regularCount, recheckCount] of specs) {
    const matches = graph.nodes.filter(node => node.tags.includes(tag));
    assert.equal(matches.length, 1, tag);
    const node = matches[0];
    assert.equal(node.cluster, cluster);
    assert.equal(new URL(node.href, "https://local.test/").hash, anchor);
    assert.equal(graph.studyForTags([tag]).node.id, conceptId);
    const pack = contestWorkbooks[cluster];
    assert.equal(pack.validatePack(), true, cluster);
    assert.equal(pack.pack.title.ko, titleByCluster[cluster]);
    if (cluster.startsWith("contest-alternating-row-numbering") || cluster.startsWith("contest-decimal-rounding-boundaries") ||
        cluster.startsWith("contest-exposed-cube-faces") || cluster.startsWith("contest-balance-weight-differences")) {
      assert.equal(pack.pack.conceptPages.length, 1, cluster);
      assert.equal(pack.pack.contentOrigin, "gfield-original-authored-contest-workbook");
    }
    assert.equal(pack.pack.conceptPages[Number(anchor.slice(-1)) - 1].id, conceptId, cluster);
    assert.equal(pack.pack.workbookItems.length, regularCount, cluster);
    assert.equal(pack.pack.recheckItems.length, recheckCount, cluster);
    for (const strand of strandsByCluster[cluster]) {
      assert.equal(pack.pack.workbookItems.filter(item => item.strand === strand).length, 2, cluster + ":" + strand + " regular");
      assert.equal(pack.pack.recheckItems.filter(item => item.strand === strand).length, 1, cluster + ":" + strand + " recheck");
    }
    for (const locale of ["ko", "en", "zh-Hans"]) {
      for (const concept of pack.pack.conceptPages) for (const field of ["title", "body", "example"]) {
        assert.ok(concept[field][locale], cluster + ":" + field + ":" + locale);
        if (locale !== "ko") assert.doesNotMatch(concept[field][locale], /[가-힣]/);
      }
      for (const field of ["title", "subtitle", "scopeNotice", "teacherObservation", "reflection", "reflectionPrompt"]) {
        assert.ok(pack.pack[field][locale], cluster + ":" + field + ":" + locale);
        if (locale !== "ko") assert.doesNotMatch(pack.pack[field][locale], /[가-힣]/);
      }
      for (const strand of Object.values(pack.pack.strands)) assert.ok(strand[locale]);
      for (const item of [...pack.pack.workbookItems, ...pack.pack.recheckItems]) {
        for (const field of ["prompt", "solution"]) {
          assert.ok(item[field][locale], item.id + ":" + field + ":" + locale);
          if (locale !== "ko") assert.doesNotMatch(item[field][locale], /[가-힣]/);
        }
      }
    }
  }
  for (const [cluster, itemId] of [["contest-checking-rules","fnd-rules-truth-01"],["contest-checking-rules","fnd-rules-calendar-01"],["contest-digit-occurrences","fnd-digit-occurrence-01"],["contest-cycle-paths","fnd-directed-pairs-01"],
    ["contest-alternating-row-numbering","fnd-alternating-row-numbering-01"],["contest-exposed-cube-faces","fnd-exposed-cube-faces-01"],["contest-exposed-cube-faces","fnd-exposed-cube-faces-02"],["contest-exposed-cube-faces","fnd-exposed-cube-faces-r01"],["contest-balance-weight-differences","fnd-balance-weight-differences-01"]]) {
    const pack = contestWorkbooks[cluster], item = [...pack.pack.workbookItems, ...pack.pack.recheckItems].find(candidate => candidate.id === itemId);
    assert.ok(item, cluster + ":" + itemId);
    for (const locale of ["ko", "en", "zh-Hans"]) assert.match(pack.renderVisual(item, locale, "student"), /<table class="contest-data-table"/);
  }
});

test("primary concept routes are Grade 3–4 Math Kangaroo workbooks only", () => {
  const specs = [
    ["primary-sum-difference", "primary-sum-difference-bars", "contest-primary-sum-difference", "number", "합과 차로 두 수 구하기"],
    ["primary-unit-squares", "primary-count-unit-squares", "contest-primary-unit-squares", "geometry", "한 칸씩 세어 넓이 구하기"],
    ["primary-grid-paths", "primary-trace-grid-paths", "contest-primary-grid-paths", "geometry", "격자에서 길 따라가기"],
    ["primary-turn-reflect", "primary-turns-and-reflections", "contest-primary-turn-reflect", "geometry", "도형을 돌리고 뒤집기"],
    ["primary-place-value", "primary-place-value-carry", "contest-primary-place-value", "number", "자릿값과 받아올림"],
    ["primary-perimeter", "primary-count-perimeter-length", "contest-primary-perimeter", "geometry", "단위 길이로 둘레 구하기"],
    ["primary-cube-layers", "primary-count-cube-layers", "contest-primary-cube-layers", "geometry", "쌓기나무를 층별로 세기"],
    ["primary-equal-groups", "primary-use-equal-groups", "contest-primary-equal-groups", "number", "같은 크기의 묶음으로 나누기"]
  ];
  const studySource = fs.readFileSync(path.join(root, "boarding-study.js"), "utf8");
  for (const [id, tag, cluster, pathId, title] of specs) {
    const matches = graph.nodes.filter(node => node.id === id);
    assert.equal(matches.length, 1, id);
    const node = matches[0];
    assert.equal(node.cluster, cluster);
    assert.deepEqual(node.grades, [3, 4]);
    assert.equal(Object.isFrozen(node.grades), true);
    assert.equal(node.title.ko, title);
    assert.deepEqual(node.tags, [tag]);
    const paths = graph.paths.filter(candidate => candidate.nodes.includes(id));
    assert.equal(paths.length, 1, id + " must appear on one path");
    assert.equal(paths[0].id, pathId);
    assert.deepEqual(graph.forTags([tag]).map(candidate => candidate.id), [pathId]);
    assert.equal(graph.studyForTags([tag]).node.id, id);
    assert.equal(graph.studyForTags([tag]).node.href, "./unit-workbook.html?cluster=" + cluster + "&audience=student&mode=workbook#unit-concept-1");
    assert.ok(studySource.includes(`["${cluster}", "${title}", "kangaroo", null, [3, 4]]`), cluster + " catalog scope");
  }
  assert.match(studySource, /item\.gradeScope\.includes\(roadmapGrade\)/);
  assert.match(studySource, /"contest-primary-sum-difference"[\s\S]*?"contest-primary-perimeter"/);
});

test("nested-fraction exercises match an independent exact permutation enumeration", () => {
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const rat = (n, d = 1n) => { const g = gcd(n < 0n ? -n : n, d); return [n / g, d / g]; };
  const add = (x, y) => rat(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
  const greater = (x, y) => x[0] * y[1] > y[0] * x[1];
  function permutations(values, size = values.length) {
    if (size === 0) return [[]];
    return values.flatMap((value, index) => permutations(values.filter((_, i) => i !== index), size - 1).map(rest => [value, ...rest]));
  }
  const nestedMaximum = digits => permutations(digits).map(([a,b,c,d]) => {
    const inner = add([BigInt(b),1n],rat(BigInt(c),BigInt(d)));
    return add([BigInt(a),1n],rat(inner[1],inner[0]));
  }).reduce((best,value) => greater(value,best) ? value : best);
  const simpleMaximum = digits => permutations(digits,3).map(([a,b,c]) => add([BigInt(a),1n],rat(BigInt(b),BigInt(c))))
    .reduce((best,value) => greater(value,best) ? value : best);
  const value = ([n,d]) => `${n}/${d}`;
  assert.equal(value(nestedMaximum([2,3,5,7])), "96/13");
  assert.equal(value(simpleMaximum([1,2,4,6])), "10/1");
  assert.equal(value(nestedMaximum([1,3,4,8])), "60/7");
  const items = contestWorkbooks["contest-nested-fraction-bounds"].pack;
  assert.deepEqual(items.workbookItems.map(item => item.answer), ["96/13", 10]);
  assert.deepEqual(items.recheckItems.map(item => item.answer), ["60/7"]);
});

test("prerequisites are acyclic, typed, explained and never learner mastery claims", () => {
  const seen = new Set(), active = new Set();
  function visit(id) {
    assert.ok(!active.has(id), "cycle at " + id); if (seen.has(id)) return;
    active.add(id); graph.edges.filter(e => e.from === id).forEach(e => visit(e.to)); active.delete(id); seen.add(id);
  }
  for (const e of graph.edges) {
    assert.ok(graph.nodes.some(n => n.id === e.from)); assert.ok(graph.nodes.some(n => n.id === e.to));
    assert.ok(["required", "recommended"].includes(e.kind));
    assert.equal(e.status, "gfield-instructional-connection");
    for (const locale of ["ko", "en", "zh-Hans"]) assert.ok(e.reason[locale]);
  }
  graph.nodes.forEach(n => visit(n.id));
  assert.equal(graph.edges.some(e => e.from === "fractions" && e.to === "signed-numbers"), false, "parallel prerequisites must not get an invented arrow");
});

test("exact source tags and selected course choose relevant connections without invented matches", () => {
  assert.equal(graph.forItem({ id: "7.RP.A" }).id, "ratio");
  assert.equal(graph.forItem({ id: "7.NS.A" }).id, "number");
  assert.equal(graph.forItem({ id: "geometry" }).id, "geometry");
  assert.equal(graph.forItem({ id: "algebra2" }).id, "advanced-algebra");
  assert.equal(graph.forTags(["logarithm"])[0].id, "advanced-algebra");
  assert.equal(graph.forTags(["similarity"])[0].id, "geometry");
  assert.equal(graph.forTags(["reflection-geometry"])[0].id, "geometry");
  assert.equal(graph.forTags(["rational-equation"])[0].id, "advanced-algebra");
  assert.equal(graph.forTags(["least-common-multiple"])[0].id, "counting");
  assert.deepEqual(graph.forTags(["transformation", "symmetry"]), []);
  assert.equal(graph.forTags(["basic-probability"])[0].id, "data");
  assert.equal(graph.forTags(["complementary-probability"])[0].id, "data");
  assert.equal(graph.forTags(["modular-arithmetic", "permutations", "combinations"])[0].id, "counting");
  assert.equal(graph.forItem({ id: "contest-counting" }).id, "counting");
  assert.deepEqual(graph.forTags(["chinese-remainder-theorem", "binomial-theorem", "multiset-permutations"]), []);
  assert.equal(graph.forTags(["difference-of-squares"])[0].id, "advanced-algebra");
  assert.equal(graph.forTags(["circle-area", "arc-length"])[0].id, "geometry");
  assert.equal(graph.forTags(["cylinder"])[0].id, "geometry");
  assert.deepEqual(graph.forTags(["arc"]), []);
  assert.equal(graph.forTags(["geometric-probability"])[0].id, "data");
  assert.equal(graph.forTags(["optimization", "bounding-to-limit-cases"])[0].id, "advanced-algebra");
  assert.deepEqual(graph.forTags(["binomial-probability", "extremal-argument", "inequality"]), []);
  assert.equal(graph.forTags(["floor-and-ceiling-functions"])[0].id, "advanced-algebra");
  assert.equal(graph.forTags(["recursive-probability"])[0].id, "data");
  assert.deepEqual(graph.forTags(["recursion", "conditional-probability", "lattice-point"]), []);
  assert.equal(graph.forTags(["trigonometric-identity"])[0].id, "geometry");
  assert.equal(graph.forTags(["law-of-sines", "law-of-cosines"])[0].id, "geometry");
  assert.equal(graph.forTags(["special-right-triangle"])[0].id, "geometry");
  assert.deepEqual(graph.forTags(["trigonometry", "right-triangle"]), []);
  assert.equal(graph.forTags(["place-value", "number-base"])[0].id, "number");
  assert.equal(graph.forTags(["prime", "factor-counting"])[0].id, "counting");
  assert.equal(graph.forTags(["factorial", "legendres-formula"])[0].id, "counting");
  assert.deepEqual(graph.forTags(["digits", "perfect-square", "diophantine-equation"]), []);
  assert.equal(graph.forTags(["volume", "sphere"])[0].id, "geometry");
  assert.equal(graph.forTags(["net-3d-geometry", "eulers-polyhedron-formula"])[0].id, "geometry");
  assert.deepEqual(graph.forTags(["3d-geometry", "cube-geometry"]), []);
  assert.equal(graph.forItem({ id: "amc10-counting" }).id, "counting");
  assert.deepEqual(graph.forTags(["unknown-tag"]), []);
  assert.equal(graph.forTags(["ratio-and-proportion"])[0].id, "ratio");
  assert.ok(graph.forTags(["parity"]).some(p => p.id === "counting"));
});

test("practice availability exactly matches existing authored banks; no empty tag routes", () => {
  for (const file of ["amc8-grade7-mock-bank", "amc8-concept-practice-bank", "amc8-concept-practice-extension", "competition/amc10-concept-practice-bank", "competition/amc12-concept-practice-bank", "competition/aime-concept-practice-bank", "competition/aime-concept-practice-extension"]) require("../" + file + ".js");
  const banks = { amc8: [...GFIELDGrade7UnitMock.items, ...GFIELDAMC8ConceptPractice.items, ...GFIELDAMC8ConceptPracticeExtension.items], amc10: GFIELDAMC10ConceptPractice.items, amc12: GFIELDAMC12ConceptPractice.items, aime: [...GFIELDAimeConceptPractice.items, ...GFIELDAimeConceptPracticeExtension.items] };
  for (const node of graph.nodes) {
    for (const [program, items] of Object.entries(banks)) {
      const count = items.filter(item => node.tags.some(t => (item.sourceConcepts || []).includes(t))).length;
      assert.equal(graph.practiceCounts[node.id][program] || 0, count, node.id + ":" + program);
    }
  }
});

test("verified review routes use exact form and question without changing source classifications", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const source = reference.referenceFor("amc10", 2022, "A", 18);
  assert.deepEqual(graph.reviewTags(source), [...source.sourceConcepts, "plane-transformations"]);
  assert.deepEqual(source.sourceConcepts, ["transformation", "pattern-recognition"]);
  const spring = reference.referenceFor("amc12", 2021, "B", 5);
  const fall = reference.referenceFor("amc12", 2021, "D", 5);
  assert.ok(graph.reviewTags(spring).includes("plane-transformations"));
  assert.ok(!graph.reviewTags(fall).includes("plane-transformations"));
  const game = reference.referenceFor("amc10", 2020, "B", 16);
  assert.deepEqual(graph.forTags(game.sourceConcepts), []);
  assert.deepEqual(graph.reviewTags(game), [...game.sourceConcepts, "verified-symmetry-strategy"]);
  assert.deepEqual(graph.forTags(graph.reviewTags(game)).map(path => path.id), ["counting"]);
  const triangle = reference.referenceFor("aime", 2020, "I", 1);
  assert.ok(graph.reviewTags(triangle).includes("triangle-interior-exterior-angles"));
  assert.deepEqual(graph.reviewTags(null), []);
});

test("grouped terms and choice bounds connect only the verified contest questions", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  for (const [program, year, form, numbers] of [
    ["amc8", 2026, "", [1]], ["amc8", 2025, "", [15, 16]], ["amc8", 2024, "", [4]],
    ["amc10", 2025, "A", [21]], ["amc10", 2022, "B", [14]], ["amc10", 2020, "A", [8]],
    ["amc10", 2019, "A", [4]], ["amc12", 2025, "A", [15]], ["amc12", 2019, "B", [8]]
  ]) {
    for (const number of numbers) {
      const original = reference.referenceFor(program, year, form, number);
      assert.deepEqual(graph.reviewTags(original), [...original.sourceConcepts, "paired-sums-and-bounds"]);
    }
  }
  assert.equal(graph.forItem({ id: "contest-pairing" }).id, "counting");
  assert.deepEqual(graph.forTags(["pairing-and-grouping", "extremal-argument"]), []);
  const otherForm = reference.referenceFor("amc10", 2022, "A", 14);
  assert.ok(!graph.reviewTags(otherForm).includes("paired-sums-and-bounds"));
  const randomWalk = reference.referenceFor("amc12", 2026, "B", 7);
  assert.ok(graph.reviewTags(randomWalk).includes("recursive-probability"));
  assert.deepEqual(graph.forTags(["conditional-probability", "recursive-counting"]), []);
  const substitution = reference.referenceFor("amc8", 2023, "", 3);
  assert.ok(graph.reviewTags(substitution).includes("numerical-substitution"));
  assert.deepEqual(graph.forTags(["substitution"]), []);
});

test("sequence and path review connects only questions whose solution uses the recurrence", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const tag = "sequence-and-path-recurrence";
  for (const [program, year, form, number] of [
    ["amc8", 2020, "", 21], ["amc10", 2020, "A", 14], ["amc10", 2024, "B", 23], ["amc10", 2025, "A", 19],
    ["amc10", 2026, "B", 24], ["amc12", 2024, "B", 18], ["amc12", 2026, "B", 19], ["amc12", 2021, "D", 18],
    ["aime", 2020, "II", 6], ["aime", 2021, "II", 8], ["aime", 2026, "I", 15]
  ]) {
    const original = reference.referenceFor(program, year, form, number);
    assert.deepEqual(graph.reviewTags(original), [...original.sourceConcepts, tag]);
  }
  for (const question of [["aime", 2024, "I", 6], ["amc12", 2020, "B", 24], ["aime", 2020, "I", 6]]) {
    const original = reference.referenceFor(...question);
    assert.ok(original);
    assert.ok(!graph.reviewTags(original).includes(tag));
  }
  assert.equal(graph.forItem({ id: "contest-recurrence" }).id, "counting");
  assert.deepEqual(graph.forTags(["lattice-paths", "recursion", "recursive-counting"]), []);
});

test("repeated arrangements and distributions only link confirmed questions", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const tag = "identical-arrangements-and-distributions";
  const intendedQuestions = [
    ["amc8", 2019, "", 25], ["amc10", 2019, "A", 17], ["amc10", 2020, "B", 5], ["amc12", 2020, "B", 24],
    ["aime", 2021, "I", 4], ["aime", 2022, "II", 13], ["aime", 2024, "I", 6]
  ];
  const mappedQuestions = reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question]);
  assert.deepEqual(mappedQuestions.map(String).sort(), intendedQuestions.map(String).sort());
  const misleadingTag = reference.referenceFor("amc8", 2018, "", 23);
  assert.ok(misleadingTag.sourceConcepts.includes("stars-and-bars"));
  assert.ok(!graph.reviewTags(misleadingTag).includes(tag));
  assert.equal(graph.forItem({ id: "contest-multisets" }).id, "counting");
});

test("overlapping counts uses individually verified evidence without broad complement tags", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const tag = "inclusion-exclusion-and-double-counting";
  const expected = ["amc8:2018::23", "amc8:2019::11", "amc8:2020::16", "amc10:2023:A:6", "aime:2024:II:1"];
  const ids = reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":"));
  assert.deepEqual(ids.sort(), expected.sort());
  for (const unrelated of [["amc12", 2022, "B", 12], ["amc10", 2021, "D", 21]]) {
    assert.ok(!graph.reviewTags(reference.referenceFor(...unrelated)).includes(tag));
  }
  assert.equal(graph.forItem({ id: "contest-overlapping-counts" }).id, "counting");
});

test("point power links only confirmed AIME questions that use powers or radical axes", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const tag = "verified-circle-power";
  const matches = reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":"));
  assert.deepEqual(matches.sort(), ["aime:2019:I:15", "aime:2021:I:13", "aime:2023:II:9"]);
  assert.equal(graph.forItem({ id: "contest-circle-power" }).id, "geometry");
});

test("incircle review links only confirmed incircle and tangent geometry questions", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const tag = "verified-incircle-area";
  const matches = reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":"));
  assert.deepEqual(matches.sort(), ["aime:2024:I:8", "aime:2024:II:10", "aime:2026:II:8", "amc12:2024:B:24", "amc12:2026:A:24"]);
  assert.equal(graph.forItem({ id: "contest-triangle-centres" }).id, "geometry");
  for (const [key, expected] of [
    [["amc8", 2025, "", 24], "horizontal-projection"],
    [["amc10", 2026, "A", 23], "floor-and-ceiling-functions"],
    [["amc12", 2022, "B", 6], "floor-and-ceiling-functions"]
  ]) assert.ok(graph.reviewTags(reference.referenceFor(...key)).includes(expected));
});

test("conditional expectation and tangency attach to specific question and form evidence", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const conditionalTag = "verified-conditional-expectation";
  const tangentTag = "verified-circle-parabola-tangency";
  const matching = tag => reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":")).sort();
  assert.deepEqual(matching(conditionalTag), ["amc12:2021:D:23", "amc12:2025:B:18", "amc8:2019::15"]);
  assert.deepEqual(matching(tangentTag), ["aime:2026:II:6"]);
  assert.equal(graph.forItem({ id: "contest-conditional-expectation" }).id, "data");
  for (const [question, tag] of [
    [["amc12", 2022, "B", 12], "complementary-probability"],
    [["amc12", 2023, "B", 16], "modular-arithmetic"],
    [["aime", 2022, "I", 3], "triangle-interior-exterior-angles"]
  ]) {
    const item = reference.referenceFor(...question);
    assert.ok(!item.sourceConcepts.includes(tag));
    assert.ok(graph.reviewTags(item).includes(tag));
  }
});

test("vector and equal-chord workbooks match their reviewed forms and questions", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const matched = tag => reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":")).sort();
  assert.deepEqual(matched("verified-vector-geometry"), [
    "aime:2020:I:15", "aime:2023:I:12", "aime:2026:I:14", "amc12:2021:C:13", "amc12:2024:A:7", "amc12:2024:B:23"
  ]);
  assert.deepEqual(matched("verified-equal-chords"), ["amc12:2021:D:10"]);
  assert.equal(graph.forItem({ id: "contest-vector-geometry" }).id, "geometry");
  assert.ok(graph.reviewTags(reference.referenceFor("amc8", 2024, "", 14)).includes("sequence-and-path-recurrence"));
  for (const item of [["amc8", 2022, "", 20], ["amc12", 2023, "A", 23]]) {
    assert.ok(graph.reviewTags(reference.referenceFor(...item)).includes("optimization"));
  }
});

test("powers, graph ranges and cubes match the verified forms and not broad source labels", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const matched = tag => reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":")).sort();
  assert.deepEqual(matched("verified-perfect-powers"), [
    "amc10:2021:B:8", "amc10:2025:A:5", "amc12:2020:B:1", "amc12:2021:A:2", "amc8:2018::25", "amc8:2026::9"
  ]);
  assert.deepEqual(matched("verified-reading-graph-ranges"), ["amc8:2023::9", "amc8:2025::7"]);
  assert.deepEqual(matched("verified-cubed-sums-and-differences"), ["amc10:2024:A:1", "amc12:2023:A:12", "amc12:2024:A:1"]);
  assert.equal(graph.forItem({ id: "contest-perfect-powers" }).id, "number");
  assert.equal(graph.forItem({ id: "contest-reading-graph-ranges" }).id, "data");
});

test("partial fractions, symmetry strategies and Algebra 2 use exact reviewed questions", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const matched = tag => reference.entries.filter(entry => graph.reviewTags(entry).includes(tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":")).sort();
  assert.deepEqual(matched("verified-partial-fractions"), ["amc10:2019:A:24", "amc10:2025:B:15"]);
  assert.deepEqual(matched("verified-symmetry-strategy"), [
    "amc10:2020:B:16", "amc10:2023:B:10", "amc12:2020:B:14", "amc12:2023:B:5", "amc8:2026::15"
  ]);
  assert.deepEqual(matched("verified-cubic-root-relations"), ["amc12:2025:A:19"]);
  assert.deepEqual(matched("verified-reciprocal-power-sums"), ["amc10:2021:B:15"]);
  assert.deepEqual(matched("verified-exponential-term-symmetry"), ["amc12:2024:A:13"]);
  assert.equal(graph.forItem({ id: "contest-partial-fractions" }).id, "advanced-algebra");
  assert.equal(graph.forItem({ id: "contest-symmetry-strategy" }).id, "counting");
});

test("reverse reasoning connects the last two AMC 8 questions to authored practice", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const matched = reference.entries.filter(entry => graph.reviewTags(entry).includes("verified-reversing-changes"))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":")).sort();
  assert.deepEqual(matched, ["amc8:2020::22", "amc8:2022::11"]);
  assert.equal(graph.forItem({ id: "contest-reversing-changes" }).id, "counting");
});

test("rotation and linked course lessons match their exact seasons and questions", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const forTag = tag => reference.entries.filter(entry => graph.reviewTags(entry).includes("verified-" + tag))
    .map(({ program, year, form, question }) => [program, year, form, question].join(":")).sort();
  const expected = {
    "rotation-colouring": ["amc10:2021:D:24", "amc12:2021:D:20"],
    "polygon-crossing-chords": ["amc10:2021:D:21", "amc12:2021:D:19"],
    "squared-differences": ["amc10:2021:D:12"],
    "digit-reversal": ["amc10:2023:B:16"],
    "coplanar-edge-lines": ["amc12:2019:B:11"],
    "trigonometric-intersections": ["amc12:2020:A:9"],
    "focus-directrix-distances": ["amc12:2021:A:20"],
    "complex-power-coefficients": ["amc12:2023:A:25"]
  };
  for (const [tag, questions] of Object.entries(expected)) assert.deepEqual(forTag(tag), questions, tag);
  assert.equal(graph.forItem({ id: "contest-rotation-colouring" }).id, "counting");
});

test("all recent competition questions lead to matching public teaching material", () => {
  const reference = require("../competition/amc-original-item-concept-reference.js");
  const catalogue = require("../competition/amc-original-paper-library.js");
  const addedRoutes = {
    "amc10:2021:B:24": "nim-games",
    "amc10:2022:A:17": "recurring-block-differences",
    "amc12:2019:A:25": "orthic-triangle-angles",
    "amc12:2021:B:22": "nim-games",
    "amc12:2021:C:16": "missing-network-edges",
    "amc12:2022:A:16": "integer-descent",
    "amc12:2024:A:24": "equal-face-tetrahedron"
  };
  const teachingTags = new Set(graph.nodes.filter(node => node.href).flatMap(node => node.tags));
  let questions = 0;
  let papers = 0;
  for (const program of Object.keys(catalogue.archives)) {
    for (const year of catalogue.studyYearsFor(program)) {
      for (const form of catalogue.formsFor(program, year)) {
        papers++;
        const count = program === "aime" ? 15 : 25;
        for (let number = 1; number <= count; number++) {
          const name = [program, year, form, number].join(":");
          const ref = reference.referenceFor(program, year, form, number);
          const tags = graph.reviewTags(ref);
          assert.ok(tags.some(tag => teachingTags.has(tag)), name);
          if (addedRoutes[name]) assert.ok(tags.includes("verified-" + addedRoutes[name]), name);
          questions++;
        }
      }
    }
  }
  assert.deepEqual([papers, questions], [60, 1340]);
});
