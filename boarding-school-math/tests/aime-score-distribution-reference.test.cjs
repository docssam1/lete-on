const test = require("node:test");
const assert = require("node:assert/strict");
const reference = require("../competition/aime-score-distribution-reference.js");

test("publishes same-exam MAA reference bands for verified 2023–2026 AIME forms", () => {
  assert.equal(Object.keys(reference.entries).length, 8);
  assert.equal(reference.referenceFor(2025, "I").top10, 10);
  assert.equal(reference.referenceFor(2026, "II").top1, 15);
  assert.equal(reference.referenceFor(2026, "III"), null);
  assert.equal(reference.referenceFor(2022, "I"), null);
  assert.match(reference.sourceUrl, /maa\.edvistas\.com/);
  for (const item of Object.values(reference.entries)) {
    assert.equal(item.top1 >= item.top2_5, true);
    assert.equal(item.top2_5 >= item.top5, true);
    assert.equal(item.top5 >= item.top10, true);
    assert.equal(item.students > 0, true);
    assert.equal(item.schools > 0, true);
  }
});

test("AIME II chart counts reconcile with the published population, mean and sample deviation", () => {
  for (let year = 2023; year <= 2026; year++) {
    const item = reference.referenceFor(year, "II");
    assert.equal(item.scoreCounts.length, 16);
    assert.ok(item.scoreCounts.every(count => Number.isInteger(count) && count > 0));
    const population = item.scoreCounts.reduce((sum, count) => sum + count, 0);
    const mean = item.scoreCounts.reduce((sum, count, score) => sum + count * score, 0) / population;
    const variance = item.scoreCounts.reduce((sum, count, score) => sum + count * (score - mean) ** 2, 0) / (population - 1);
    assert.equal(population, item.students);
    assert.equal(Number(mean.toFixed(2)), item.average);
    assert.equal(Number(Math.sqrt(variance).toFixed(2)), item.standardDeviation);
    assert.equal(Number(new URL(item.sourceUrl).searchParams.get("schoolyear")), year);
    assert.equal(reference.referenceFor(year, "I").scoreCounts, undefined);
  }
});

test("older published AIME score counts are separate from official percentile references", function () {
  const fs = require("node:fs");
  const path = require("node:path");
  const csv = fs.readFileSync(path.join(__dirname, "../competition/historical-amc-grade/aime-archival-score-counts.csv"), "utf8");
  const rows = csv.trim().split("\n").slice(1).map(line => line.split(","));
  for (const [year, form, total] of [[2019, "I", 2730], [2020, "I", 4124], [2021, "II", 1551]]) {
    const old = reference.archivedFrequencyFor(year, form);
    assert.equal(reference.referenceFor(year, form), null);
    assert.equal(old.scoreCounts.length, 16);
    const sourceRows = rows.filter(([y, f]) => Number(y) === year && f === form);
    assert.deepEqual(old.scoreCounts, sourceRows.map(row => Number(row[3])));
    assert.equal(old.scoreCounts.reduce((sum, n) => sum + n, 0), total);
    if (old.kind === "us-chart") {
      for (const [,, score,, percent] of sourceRows) {
        const atOrAbove = old.scoreCounts.slice(Number(score)).reduce((sum, n) => sum + n, 0);
        assert.equal(Math.floor(atOrAbove * 10000 / total), Math.round(Number(percent) * 100));
      }
    }
  }
  assert.equal(reference.archivedFrequencyFor(2021, "I"), null);
  assert.equal(reference.archivedFrequencyFor(2020, "II"), null);
  assert.equal(reference.archivedFrequencyFor(2026, "II"), null);
});
