"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const reference = require("../competition/amc-score-distribution-reference.js");

test("MAA same-form AMC references are available for the published AMC 8 seasons", function () {
  assert.deepEqual(Object.keys(reference.entries.amc8), ["2010", "2011", "2016", "2018", "2019", "2020", "2022", "2023", "2024", "2025", "2026"]);
  assert.deepEqual(
    [2018, 2019].map(function (year) {
      const row = reference.referenceFor("amc8", year, "");
      return [row.top1, row.top5, row.top25, row.top50, row.top75];
    }),
    [[19, 15, 11, 8, 6], [23, 19, 12, 9, 6]]
  );
  assert.equal(reference.referenceFor("amc8", 2018, "").students, 98448);
  assert.equal(reference.referenceFor("amc8", 2019, "").students, 94675);
  assert.equal(reference.referenceFor("amc8", 2019, "").reportAsOf, "2020-01-01");
  assert.equal(reference.referenceFor("amc8", 2018, "").top2_5, undefined);
  assert.equal(reference.referenceFor("amc8", 2019, "").top10, undefined);
  assert.equal(reference.referenceFor("amc8", 2010, "").average, 9.98);
  assert.equal(reference.referenceFor("amc8", 2010, "").students, 153211);
  assert.equal(reference.referenceFor("amc8", 2010, "").schools, 2342);
  assert.equal(reference.referenceFor("amc8", 2010, "").top1, 22);
  assert.equal(reference.referenceFor("amc8", 2010, "").top5, 17);
  assert.match(reference.referenceFor("amc8", 2010, "").sourceUrl, /web\.archive\.org\/web\/20130707194038/);
  assert.equal(reference.referenceFor("amc8", 2022, "").top1, 22);
  assert.equal(reference.referenceFor("amc8", 2022, "").top5, 19);
  assert.equal(reference.referenceFor("amc8", 2022, "").top25, 13);
  assert.equal(reference.referenceFor("amc8", 2022, "").top50, 9);
  assert.equal(reference.referenceFor("amc8", 2022, "").top75, 6);
  assert.equal(reference.referenceFor("amc8", 2022, "").top2_5, undefined);
  assert.equal(reference.referenceFor("amc8", 2022, "").students, 71143);
  assert.equal(reference.referenceFor("amc8", 2022, "").reportAsOf, "2023-02-25");
  assert.match(reference.referenceFor("amc8", 2022, "").sourceUrl, /sohu\.com/);
  assert.equal(reference.referenceFor("amc8", 2026, "").top10, 19);
  assert.equal(reference.referenceFor("amc8", 2026, "").students, 80983);
  assert.match(reference.referenceFor("amc8", 2026, "").sourceUrl, /schoolyear=2026&amccomp=81060/);
});

test("MAA AMC 10 and AMC 12 references distinguish year and A/B form", function () {
  for (const program of ["amc10", "amc12"]) {
    assert.ok(Object.keys(reference.entries[program]).includes("2022A"));
    assert.notEqual(reference.referenceFor(program, 2025, "A"), reference.referenceFor(program, 2025, "B"));
    assert.equal(reference.referenceFor(program, 2025, "a").top10, reference.referenceFor(program, 2025, "A").top10);
    assert.equal(reference.referenceFor(program, 2027, "A"), null);
  }
  assert.equal(reference.referenceFor("amc12", 2025, "A").top10, 106.5);
  assert.equal(reference.referenceFor("amc12", 2025, "B").top10, 109.5);
  assert.equal(reference.referenceFor("amc10", 2025, "A").average, 57.12);
  const amc10a2019 = reference.referenceFor("amc10", 2019, "A");
  assert.equal(amc10a2019.students, 42101);
  assert.equal(amc10a2019.schools, 1920);
  assert.equal(amc10a2019.average, 51.66);
  assert.equal(amc10a2019.perfectScores, 22);
  assert.equal(amc10a2019.standardDeviation, undefined);
  assert.equal(reference.referenceFor("amc10", 2012, "A").top1, 121.5);
  assert.equal(reference.referenceFor("amc10", 2012, "B").average, 76.59);
  assert.deepEqual([reference.referenceFor("amc10", 2000, "").average, reference.referenceFor("amc10", 2001, "").average], [64.2, 67.8]);
  assert.deepEqual([reference.referenceFor("amc12", 2000, "").average, reference.referenceFor("amc12", 2001, "").average], [64.9, 56.6]);
  assert.deepEqual(
    [reference.referenceFor("amc10", 2011, "A").average, reference.referenceFor("amc10", 2011, "B").average, reference.referenceFor("amc12", 2011, "A").average, reference.referenceFor("amc12", 2011, "B").average],
    [67.7, 72.2, 66.8, 64.9]
  );
  assert.deepEqual(
    [reference.referenceFor("amc10", 2011, "A").students, reference.referenceFor("amc10", 2011, "B").students, reference.referenceFor("amc12", 2011, "A").students, reference.referenceFor("amc12", 2011, "B").students],
    [70919, 33723, 74665, 30846]
  );
  assert.match(reference.referenceFor("amc10", 2011, "A").sourceUrl, /web\.archive\.org\/web\/20130124025158/);
  assert.match(reference.referenceFor("amc10", 2001, "").sourceLabel, /2차 자료/);
  assert.match(reference.referenceFor("amc12", 2000, "").sourceNote, /독립 대조하지 못했다고/);
  assert.equal(reference.referenceFor("amc10", 2001, "").top1, undefined);
  assert.equal(reference.referenceFor("amc12", 2000, "").top5, undefined);
  assert.deepEqual([reference.referenceFor("amc10", 2007, "A").average, reference.referenceFor("amc10", 2007, "B").average], [67.9, 61.5]);
  assert.deepEqual([reference.referenceFor("amc10", 2006, "A").average, reference.referenceFor("amc10", 2006, "B").average], [79, 68.5]);
  assert.deepEqual([reference.referenceFor("amc10", 2005, "A").average, reference.referenceFor("amc10", 2005, "B").average], [74.7, 77.9]);
  assert.equal(reference.referenceFor("amc10", 2002, "B"), null);
  assert.deepEqual([reference.referenceFor("amc12", 2006, "A").average, reference.referenceFor("amc12", 2006, "B").average], [85.7, 85.5]);
  assert.deepEqual([reference.referenceFor("amc12", 2002, "A").average, reference.referenceFor("amc12", 2002, "B").average], [72.7, 80.8]);
  assert.match(reference.referenceFor("amc12", 2006, "A").sourceUrl, /2008-high-school-summary/);
  assert.equal(reference.referenceFor("amc12", 2006, "A").top1, undefined);
  assert.deepEqual([reference.referenceFor("amc12", 2010, "A").average, reference.referenceFor("amc12", 2010, "B").average], [62.5, 59.8]);
  assert.equal(reference.referenceFor("amc12", 2016, "A").top1, 111);
  assert.equal(reference.referenceFor("amc12", 2016, "B").average, undefined);
  assert.match(reference.referenceFor("amc12", 2016, "B").corroboratingSourceUrl, /mathgoldmedalist\.com/);
  assert.equal(reference.referenceFor("amc10", 2017, "A").top1, 127.5);
  assert.equal(reference.referenceFor("amc10", 2020, "B").students, 26553);
  assert.deepEqual(
    [reference.referenceFor("amc12", 2018, "B").top1, reference.referenceFor("amc12", 2018, "B").top5, reference.referenceFor("amc12", 2018, "B").average],
    [126, 99, undefined]
  );
  assert.equal(reference.referenceFor("amc10", 2021, "A").displayLabel, "봄 AMC 10 A");
  assert.equal(reference.referenceFor("amc10", 2021, "C").displayLabel, "가을 AMC 10 A");
  assert.equal(reference.referenceFor("amc10", 2021, "D").top1, 120);
  assert.equal(reference.referenceFor("amc10", 2021, "C").average, 59.48);
  assert.equal(reference.referenceFor("amc12", 2021, "C").top1, 130.5);
  assert.equal(reference.referenceFor("amc12", 2021, "C").average, 63.56);
  assert.equal(reference.referenceFor("amc12", 2021, "D").top1, 130.5);
  assert.equal(reference.referenceFor("amc12", 2021, "D").top5, 103.5);
  assert.equal(reference.referenceFor("amc12", 2021, "D").average, 57.18);
  assert.equal(reference.referenceFor("amc12", 2021, "D").students, 18884);
});

test("2026 AMC 10/12 MAA rows preserve all four report values, denominators, and official URLs", function () {
  const expected = [
    ["amc10", "A", 134227, [135, 112.5, 99, 78, 57, 42, 150, 62.39, 25.95, 32786, 2035]],
    ["amc10", "B", 134228, [136.5, 112.5, 97.5, 70.5, 51, 39, 150, 57.34, 26.40, 25691, 1813]],
    ["amc12", "A", 134229, [144, 123, 105, 78, 52.5, 39, 150, 60.97, 29.62, 19491, 1892]],
    ["amc12", "B", 134230, [144, 121.5, 105, 78, 51, 37.5, 150, 60.49, 29.76, 16422, 1786]]
  ];
  for (const [program, form, contestId, values] of expected) {
    const row = reference.referenceFor(program, 2026, form);
    assert.ok(row, program + " " + form);
    assert.deepEqual(
      [row.top1, row.distinguishedHonorRoll, row.top5, row.top10, row.top25, row.top50, row.highScore, row.average, row.standardDeviation, row.students, row.schools],
      values,
      program + " " + form
    );
    assert.equal(row.schoolYear, 2027);
    assert.equal(row.contestId, contestId);
    assert.equal(Object.hasOwn(row, "top2_5"), false);
    assert.equal(Object.hasOwn(row, "top75"), false);
    assert.equal(row.sourceUrl, `https://maa.edvistas.com/eduview/report.aspx?mode=6&r500=&view=1561&schoolyear=2027&amccomp=${contestId}&viewClicked=true`);
  }
  const dhrBand = reference.bands.find((band) => band.id === "distinguishedHonorRoll");
  assert.equal(dhrBand.label, "Distinguished Honor Roll");
  assert.deepEqual(dhrBand.labels, { ko: "특별 우등 명단", en: "Distinguished Honor Roll", "zh-Hans": "杰出荣誉榜" });
  assert.equal(reference.bands.find((band) => band.id === "top1").labels, undefined);
  assert.equal(reference.bands.find((band) => band.id === "top2_5").labels, undefined);
  assert.equal(reference.referenceFor("amc10", 2025, "A").top2_5, 124.5);
});

test("AMC references keep known fields, order reported cutoffs, and identify their sources", function () {
  for (const program of Object.values(reference.entries)) {
    for (const entry of Object.values(program)) {
      const thresholds = reference.bands.map((band) => entry[band.id]).filter(Number.isFinite);
      assert.ok(thresholds.length > 0 || Number.isFinite(entry.average));
      assert.ok(thresholds.every((value, index) => index === 0 || value <= thresholds[index - 1]));
      if (entry.students !== undefined) assert.ok(entry.students > 0);
      if (entry.schools !== undefined) assert.ok(entry.schools > 0);
      if (entry.average !== undefined) assert.ok(entry.average >= 0);
      if (entry.standardDeviation !== undefined) assert.ok(entry.standardDeviation >= 0);
      assert.match(entry.sourceUrl, /^https:\/\//);
      if (entry.corroboratingSourceUrl) assert.match(entry.corroboratingSourceUrl, /^https:\/\//);
      if (entry.sourceNote) assert.ok(entry.sourceLabel);
    }
  }
  assert.equal(reference.referenceFor("aime", 2025, "I"), null);
  assert.equal(reference.referenceFor("amc12", 2025, "C"), null);
});


test("recovered 2021 fall report fields retain paper and source identity without importing mislabeled AIME lines", function () {
 const expected = {
  amc10: {C:[75,57,45,59.48,23.31,29264,1594,5],D:[72,54,40.5,56.34,24.24,25270,1410,2]},
  amc12: {C:[75,60,48,63.56,24.45,20876,1508,6],D:[69,54,43.5,57.18,23.69,18884,1396,18]}
 };
 for (const program of Object.keys(expected)) for (const form of Object.keys(expected[program])) {
  const row = reference.referenceFor(program,2021,form);
  assert.deepEqual([row.top25,row.top50,row.top75,row.average,row.standardDeviation,row.students,row.schools,row.perfectScores],expected[program][form]);
  assert.equal(row.reportAsOf,"2022-02-06");
  assert.match(row.sourceUrl,/testdaily.cn\/55839/);
  assert.match(row.scoreReportImageUrl,/202409292055/);
  assert.match(row.sourceNote,/Apple Vision/);
  assert.match(row.sourceNote,/AIME/);
  assert.equal(row.top2_5,undefined);
  assert.equal(row.top10,undefined);
 }
});

test("historical AMC frequency ranges match the transcribed tables for each year and form", function () {
  const fs = require("node:fs");
  const path = require("node:path");
  const counts = require("../competition/amc-historical-score-count-reference.js");
  const raw = fs.readFileSync(path.join(__dirname, "../competition/historical-amc-grade/amc10-12-historical-score-counts.csv"), "utf8");
  const rows = raw.trim().split("\n").slice(1).map(function (line) {
    const [program, year, form, score, count] = line.split(",");
    return { program, year: Number(year), form, score: Number(score), count: Number(count) };
  });
  for (const [program, year, form, minimum, total, visible] of [
    ["amc10", 2020, "A", 0, 36010, 36010], ["amc12", 2020, "A", 0, 27418, 27418],
    ["amc10", 2020, "B", 100.5, null, 1575], ["amc12", 2020, "B", 85.5, null, 2363],
    ["amc10", 2021, "C", 52.5, null, 17798], ["amc10", 2021, "D", 54, null, 12415],
    ["amc12", 2021, "C", 52.5, null, 14489], ["amc12", 2021, "D", 52.5, null, 9865],
  ]) {
    const source = counts.referenceFor(program, year, form);
    assert.equal(source.minimum, minimum);
    assert.equal(source.participants, total);
    assert.equal(source.counts.reduce((sum, count) => sum + count, 0), visible);
    const matching = rows.filter(r => r.program === program && r.year === year && r.form === form);
    const byScore = new Map(matching.map(r => [r.score, r.count]));
    assert.equal(byScore.size, matching.length);
    assert.deepEqual(source.counts, source.counts.map((_, i) => byScore.get(minimum + i * counts.step) || 0));
    assert.equal(counts.positionFor(source, minimum - counts.step), null);
    assert.equal(counts.positionFor(source, 150).above, 0);
    assert.equal(counts.positionFor(source, 151.5), null);
    assert.equal(counts.positionFor(source, minimum).below, total === null ? null : 0);
  }
  assert.equal(counts.referenceFor("amc10", 2021, "A"), null);
  assert.deepEqual(counts.positionFor(counts.referenceFor("amc10", 2020, "B"), 108), { above: 778, tied: 106, below: null });
  assert.deepEqual(counts.positionFor(counts.referenceFor("amc12", 2020, "B"), 90), { above: 1564, tied: 218, below: null });
  assert.equal(counts.referenceFor("amc10", 2026, "A"), null);
});

test("2020 MAA grade frequencies reconcile to every published overall score and percentile boundary", function () {
  const fs = require("node:fs");
  const path = require("node:path");
  const grades = require("../competition/amc-grade-percentile-reference.js");
  const counts = require("../competition/amc-historical-score-count-reference.js");
  const csv = fs.readFileSync(path.join(__dirname, "../competition/historical-amc-grade/amc10-12-2020-grade-score-counts.csv"), "utf8");
  const rows = csv.trim().split("\n").slice(1).map(line => line.split(","));
  for (const [program, maxGrade] of [["amc10", 10], ["amc12", 12]]) {
    const byScore = new Map(rows.filter(row => row[0] === program).map(row => [Number(row[3]), row.slice(4, 14).map(Number)]));
    assert.equal(byScore.size, 94);
    const overall = counts.referenceFor(program, 2020, "A");
    for (const [score, cells] of byScore) {
      assert.equal(cells.slice(0, 9).reduce((total, n) => total + n, 0), cells[9], program + " " + score);
      assert.equal(cells[9], counts.positionFor(overall, score).tied);
    }
    for (let grade = 7; grade <= maxGrade; grade += 1) {
      const ref = grades.referenceFor(program, 2020, "A", grade);
      let below = 0;
      for (let i = 0; i <= 100; i += 1) {
        const score = i * 1.5;
        const tied = byScore.get(score)?.[grade - 6] || 0;
        assert.deepEqual(grades.scorePositionFor(ref, score), { below, tied, above: ref.participantCount - below - tied });
        below += tied;
      }
      assert.equal(below, ref.participantCount);
      for (const row of ref.rows) {
        const placement = grades.scorePositionFor(ref, row.scoreThreshold);
        assert.ok(placement.below * 100 < row.percentile * ref.participantCount);
        assert.ok((placement.below + placement.tied) * 100 >= row.percentile * ref.participantCount);
        assert.equal(Math.ceil((placement.below + placement.tied) * 10000 / ref.participantCount) / 100, row.reportedCumulativePercent);
      }
    }
  }
  assert.equal(grades.scorePositionFor(grades.referenceFor("amc10", 2021, "A", 8), 90), null);
  assert.equal(grades.scorePositionFor(grades.referenceFor("amc12", 2020, "A", 12), 91), null);
});

test("fall 2021 reports provide same-grade ties and upper counts only in the preserved score range", function () {
  const fs = require("node:fs");
  const path = require("node:path");
  const grades = require("../competition/amc-grade-percentile-reference.js");
  const csv = fs.readFileSync(path.join(__dirname, "../competition/historical-amc-grade/amc10-12-2021-fall-grade-score-counts.csv"), "utf8");
  const rows = csv.trim().split("\n").slice(1).map(line => line.split(","));
  assert.equal(rows.length, 251);
  const printedDifferences = { amc10C: [52.5, 54, 64.5, 66, 69, 72], amc12C: [69, 88.5, 103.5] };
  for (const program of ["amc10", "amc12"]) for (const form of ["C", "D"]) {
    const formRows = rows.filter(row => row[0] === program && row[2] === form);
    const byScore = new Map(formRows.map(row => [Number(row[3]), row.slice(4, 14).map(Number)]));
    const differences = [...byScore].filter(([, cells]) => cells[9] - cells.slice(0, 9).reduce((total, n) => total + n, 0) !== 0);
    assert.deepEqual(differences.map(([score]) => score).sort((a, b) => a - b), printedDifferences[program + form] || []);
    for (let grade = 7; grade <= (program === "amc10" ? 10 : 12); grade += 1) {
      const ref = grades.referenceFor(program, 2021, form, grade);
      assert.equal(grades.scorePositionFor(ref, ref.minimumRecordedScore - 1.5), null);
      let above = 0;
      for (let score = 150; score >= ref.minimumRecordedScore; score -= 1.5) {
        const tied = byScore.get(score)?.[grade - 6] || 0;
        assert.deepEqual(grades.scorePositionFor(ref, score), { below: null, tied, above });
        above += tied;
      }
      assert.equal(above, ref.participantCount);
    }
  }
});

test("archived chart ranges preserve each form’s printed total and perfect-score count", function () {
  const fs = require("node:fs");
  const path = require("node:path");
  const scores = require("../competition/amc-historical-score-count-reference.js");
  const files = ["amc10-12-2019-b-chart-count-ranges.csv", "amc12a-2019-chart-count-ranges.csv", "amc10-12-2021-spring-chart-count-ranges.csv"];
  const rows = files.flatMap(file => fs.readFileSync(path.join(__dirname, "../competition/historical-amc-grade", file), "utf8")
    .trim().split("\n").slice(1).map(row => row.split(",")));
  for (const [program, year, form, participants, perfect, ties90] of [
    ["amc10", 2019, "B", 23832, 9, [281, 286]], ["amc12", 2019, "A", 34476, 23, [84, 153]], ["amc12", 2019, "B", 19116, 10, [153, 158]],
    ["amc10", 2021, "A", 24817, 27, [384, 445]], ["amc10", 2021, "B", 19719, 2, [230, 277]],
    ["amc12", 2021, "A", 16887, 17, [231, 270]], ["amc12", 2021, "B", 13677, 7, [257, 295]]
  ]) {
    const ref = scores.chartRangeFor(program, year, form);
    assert.equal(ref.participants, participants);
    const bins = rows.filter(row => row[0] === program && Number(row[1]) === year && row[2] === form);
    assert.equal(bins.length, 101);
    assert.deepEqual(ref.countRanges, bins.map(row => row.slice(5, 7).map(Number)));
    assert.ok(bins.every(row => Number(row[7]) === ref.participants && row[8] === ref.sourceUrl));
    for (let i = 0; i < ref.countRanges.length; i += 1) {
      const placement = scores.chartPositionFor(ref, i * scores.step);
      const partitions = [placement.below, placement.tied, placement.above];
      assert.ok(partitions.every(([min, max]) => min <= max && min >= 0 && max <= participants));
      assert.ok(partitions.reduce((sum, [min]) => sum + min, 0) <= participants);
      assert.ok(partitions.reduce((sum, [, max]) => sum + max, 0) >= participants);
    }
    assert.deepEqual(scores.chartPositionFor(ref, 90).tied, ties90);
    assert.deepEqual(scores.chartPositionFor(ref, 150),
      { below: [participants - perfect, participants - perfect], tied: [perfect, perfect], above: [0, 0] });
    assert.equal(scores.chartPositionFor(ref, 149), null);
    assert.equal(scores.referenceFor(program, year, form), null);
  }
  assert.equal(scores.chartRangeFor("amc10", 2019, "A"), null);
});

test("2021 spring reports link the right form and distinguish AIME cutoffs from percentile bands", function () {
  const keys = ["students", "schools", "perfectScores", "standardDeviation", "top25", "top50", "top75", "aimeCutoff"];
  for (const [program, form, expected] of [
    ["amc10", "A", [24817, 1519, 27, 27.97, 84, 64.5, 49.5, 103.5]],
    ["amc10", "B", [19719, 1206, 2, 27.67, 79.5, 61.5, 46.5, 102]],
    ["amc12", "A", [16887, 1406, 17, 28.19, 84, 66, 52.5, 93]],
    ["amc12", "B", [13677, 1206, 7, 29.71, 81, 60, 43.5, 91.5]]
  ]) {
    const spring = reference.referenceFor(program, 2021, form);
    const fall = reference.referenceFor(program, 2021, form === "A" ? "C" : "D");
    assert.deepEqual(keys.map(key => spring[key]), expected);
    assert.equal(spring.reportAsOf, form === "A" ? "2021-03-25" : "2021-03-26");
    assert.match(spring.scoreReportImageUrl, /images01\/20210620\//);
    assert.equal(spring.top2_5, undefined);
    assert.ok(spring.top5 > spring.aimeCutoff && spring.students !== fall.students);
  }
});

test("EduView chart estimates use the matching paper and skip unidentifiable bar labels", function () {
  const fs = require("node:fs");
  const path = require("node:path");
  const charts = require("../competition/amc-historical-score-count-reference.js");
  const amc = require("../competition/amc-score-distribution-reference.js");
  const aime = require("../competition/aime-score-distribution-reference.js");
  const file = path.join(__dirname, "../competition/historical-amc-grade/maa-eduview-chart-count-ranges.csv");
  const rows = fs.readFileSync(file, "utf8").trim().split("\n").slice(1).map(row => row.split(","));
  const papers = new Set(rows.map(row => row.slice(0, 3).join("/")));
  assert.equal(papers.size, 24);
  for (const paper of papers) {
    const [program, year, form] = paper.split("/");
    const ref = charts.chartRangeFor(program, year, form);
    const report = program === "aime" ? aime.referenceFor(year, form) : amc.referenceFor(program, year, form);
    assert.equal(ref.participants, report.students);
    assert.equal(ref.sourceUrl, report.sourceUrl);
    const bars = rows.filter(row => row.slice(0, 3).join("/") === paper);
    assert.deepEqual(ref.countRanges, bars.map(row => row.slice(6, 8).map(Number)));
    assert.deepEqual(ref.plottedScores, bars.map(row => row[4] === "" ? null : Number(row[4])));
    assert.ok(ref.countRanges.reduce((sum, [min]) => sum + min, 0) <= ref.participants);
    assert.ok(ref.countRanges.reduce((sum, [, max]) => sum + max, 0) >= ref.participants);
    const known = ref.plottedScores.filter(score => score !== null);
    assert.ok(known.every((score, i) => i === 0 || score > known[i - 1]));
    const max = program === "aime" ? 15 : program === "amc8" ? 25 : 150;
    assert.ok(charts.chartPositionFor(ref, max).tied[0] >= 1);
    for (const score of known) {
      const position = charts.chartPositionFor(ref, score);
      const parts = [position.below, position.tied, position.above];
      assert.ok(parts.every(([min, max]) => 0 <= min && min <= max && max <= ref.participants));
      assert.ok(parts.reduce((sum, [min]) => sum + min, 0) <= ref.participants);
      assert.ok(parts.reduce((sum, [, max]) => sum + max, 0) >= ref.participants);
    }
  }
  for (const [year, below, tied, above] of [
    [2023, [5109, 5129], [217, 224], [503, 523]],
    [2024, [3996, 4004], [418, 421], [1147, 1156]],
    [2025, [3139, 3144], [453, 455], [1093, 1098]],
    [2026, [3146, 3151], [376, 378], [1218, 1224]],
  ]) {
    const ref = charts.chartRangeFor("aime", year, "I");
    assert.deepEqual(charts.chartPositionFor(ref, 8), { below, tied, above });
    assert.deepEqual(charts.chartPositionFor(ref, 0).below, [0, 0]);
    assert.deepEqual(charts.chartPositionFor(ref, 15).above, [0, 0]);
    assert.equal(charts.chartRangeFor("aime", year, "II"), null);
  }
  for (const [year, below, tied, above] of [
    [2023, [72899, 73042], [516, 551], [804, 947]],
    [2024, [78335, 78609], [605, 675], [1475, 1751]],
    [2025, [75578, 75724], [1245, 1280], [2537, 2684]],
    [2026, [74328, 74468], [1904, 1936], [4595, 4735]],
  ]) {
    const ref = charts.chartRangeFor("amc8", year, "");
    assert.deepEqual(charts.chartPositionFor(ref, 20), { below, tied, above });
    assert.deepEqual(charts.chartPositionFor(ref, 0).below, [0, 0]);
    assert.deepEqual(charts.chartPositionFor(ref, 25).above, [0, 0]);
  }
  for (const [program, year, form, below, tied, above] of [
    ["amc10", 2022, "A", [24678, 24792], [253, 259], [2364, 2476]],
    ["amc10", 2025, "B", [22780, 22883], [146, 152], [2173, 2274]],
    ["amc12", 2023, "B", [14079, 14121], [178, 180], [2355, 2397]],
    ["amc12", 2025, "A", [16844, 16947], [210, 216], [3270, 3371]],
  ]) {
    const ref = charts.chartRangeFor(program, year, form);
    assert.deepEqual(charts.chartPositionFor(ref, 90), { below, tied, above });
  }
  assert.equal(charts.chartPositionFor(charts.chartRangeFor("amc10", 2022, "B"), 123), null);
  assert.equal(charts.chartRangeFor("amc12", 2026, "A"), null);
  assert.equal(charts.referenceFor("amc8", 2025), null);
});
