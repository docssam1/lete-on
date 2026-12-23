"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const archive = require("../competition/sasmo-k12-public-archive.json");

test("SASMO public archive exposes only verified source-hosted links", function () {
  assert.equal(archive.schemaVersion, "1.0.0");
  assert.deepEqual(archive.coverage.years, [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]);
  assert.equal(archive.coverage.recordCount, 88);
  assert.equal(archive.coverage.assetCount, 144);
  assert.equal(archive.coverage.officialLmsRecordCount, 33);
  assert.equal(archive.records.length, 88);

  const recordIds = new Set();
  const assetUrls = new Set();
  const allowedTypes = new Set(["p", "s", "ps", "a", "pa"]);
  archive.records.forEach(function (record) {
    assert.equal(recordIds.has(record.id), false, `duplicate record ${record.id}`);
    recordIds.add(record.id);
    assert.ok(Number.isInteger(record.grade) && record.grade >= 1 && record.grade <= 10);
    assert.ok(record.year >= 2014 && record.year <= 2024);
    const source = new URL(record.sourcePageUrl);
    assert.equal(source.protocol, "https:");
    assert.equal(source.hostname, "www.k12mathcontests.com");
    assert.match(source.pathname, new RegExp(`^/download/sasmo/${record.year}/`));
    assert.ok(record.assets.length >= 1);
    record.assets.forEach(function (asset) {
      assert.equal(allowedTypes.has(asset.type), true, `unexpected type ${asset.type}`);
      assert.ok(Number.isInteger(asset.pages) && asset.pages > 0);
      assert.ok(Number.isInteger(asset.bytes) && asset.bytes > 0);
      const file = new URL(asset.url);
      assert.equal(file.protocol, "https:");
      assert.equal(file.hostname, "files.k12mathcontests.com");
      assert.match(file.pathname, /\.pdf$/i);
      assert.equal(assetUrls.has(asset.url), false, `duplicate asset ${asset.url}`);
      assetUrls.add(asset.url);
    });
  });
  assert.equal(recordIds.size, 88);
  assert.equal(assetUrls.size, 144);
  assert.equal(assetUrls.has("https://files.k12mathcontests.com/sasmo_2024_primary6.pdf"), true);

  assert.equal(archive.officialLmsRecords.length, 33);
  for (const year of [2023, 2024, 2025]) {
    assert.deepEqual(archive.officialLmsRecords.filter(record => record.year === year).map(record => record.grade),
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  }
  archive.officialLmsRecords.forEach(function (record) {
    assert.match(record.access, /login or enrollment may be required/i);
    const source = new URL(record.url);
    assert.equal(source.protocol, "https:");
    assert.equal(source.hostname, "sasmo.simcc.org");
    assert.equal(source.pathname, record.year === 2023 && record.grade === 1
      ? "/courses/sasmo-past-papers-year-2023/" : `/courses/sasmo-${record.year}-grade-${record.grade}/`);
  });
});

test("SASMO public archive includes the three external Brazil partner print-paper records", function () {
  assert.deepEqual(archive.partnerPaperRecords.filter(record => !record.partner).map(function (record) {
    return {
      id: record.id,
      year: record.year,
      grade: record.grade,
      pages: record.pages,
      url: record.url
    };
  }), [
    {
      id: "sasmo-brazil-2024-g6",
      year: 2024,
      grade: 6,
      pages: 11,
      url: "https://drive.google.com/file/d/1Fe8dx_ke79VjU-ZfPwhnxeYQaUkfORYR/view"
    },
    {
      id: "sasmo-brazil-2025-g6",
      year: 2025,
      grade: 6,
      pages: 17,
      url: "https://drive.google.com/file/d/1PsRB263qRRgnjdwGfy6_4tPw6qwXlwPi/view"
    },
    {
      id: "sasmo-brazil-2026-g6",
      year: 2026,
      grade: 6,
      pages: 16,
      url: "https://drive.google.com/file/d/1Ohl1kQdugxTS0rDWNkpq8gJ2z4f05SEk/view"
    }
  ]);
  archive.partnerPaperRecords.forEach(function (record) {
    if (record.partner === "ica") return;
    assert.deepEqual(Object.keys(record).sort(), ["grade", "id", "pages", "url", "year"]);
    assert.equal(record.grade, 6);
    assert.ok(Number.isInteger(record.year));
    assert.ok(Number.isInteger(record.pages) && record.pages > 0);
    assert.doesNotMatch(JSON.stringify(record), /\.pdf|answer.?key|solution|questionText|embedded/i);
  });
});

test("2025 ICA English papers cover grades 1–12 with one shared Grade 11–12 PDF", function () {
  const records = archive.partnerPaperRecords.filter(record => record.partner === "ica");
  assert.equal(records.length, 11);
  assert.deepEqual(records.map(record => record.grade), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  assert.deepEqual(records.at(-1).grades, [11, 12]);
  assert.deepEqual(records.map(record => record.pages), [22, 24, 24, 22, 24, 20, 22, 20, 20, 22, 22]);
  records.forEach(function (record) {
    assert.deepEqual(Object.keys(record).sort(), record.grades
      ? ["grade", "grades", "id", "pages", "partner", "url", "year"]
      : ["grade", "id", "pages", "partner", "url", "year"]);
    assert.equal(record.year, 2025);
    assert.match(record.url, /^https:\/\/www\.ica\.net\.pk\/new\/admin_dashboard\/uploads\/contests\/documents\/7\/doc_[a-f0-9]{14}\.[0-9]{8}\.pdf$/);
    const url = new URL(record.url);
    assert.equal(url.port, "");
    assert.equal(url.username, "");
    assert.equal(url.password, "");
    assert.equal(url.search, "");
    assert.equal(url.hash, "");
  });
  const coveredGrades = new Set(records.flatMap(record => record.grades || [record.grade]));
  assert.deepEqual([...coveredGrades], Array.from({ length: 12 }, (_, index) => index + 1));
  assert.equal(records.filter(record => record.grades).length, 1);
  assert.equal(archive.partnerPaperRecords.filter(record => record.id === "sasmo-brazil-2025-g6").length, 1);
});

test("SASMO public archive contains no private inventory or question payload", function () {
  const serialized = JSON.stringify(archive);
  [
    "localRelativePath", "sha256", "retrievedAt", "browserDelivery", "publicRepository",
    "privateOnly", "questionText", "answerKey", "solutionText", "rubricDraft", "private-authoring"
  ].forEach(function (token) {
    assert.equal(serialized.includes(token), false, `public archive leaked ${token}`);
  });
  assert.equal(serialized.includes("E:/Codex"), false);
  assert.equal(serialized.includes("E:\\Codex"), false);
});
