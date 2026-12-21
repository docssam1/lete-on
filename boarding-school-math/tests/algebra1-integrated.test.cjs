"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const library = fs.readFileSync(path.join(root, "print-library.html"), "utf8");
const cover = fs.readFileSync(path.join(root, "algebra1-integrated-cover.html"), "utf8");
const assembly = fs.readFileSync(path.join(root, "scripts/assemble-algebra1-integrated-editions.swift"), "utf8");

test("integrated Algebra 1 editions include the course, 320-question workbook, and 32 challenges", function () {
  for (const locale of ["ko", "en", "zh-sg"]) {
    for (const edition of ["student", "teacher"]) {
      const file = path.join(root, "algebra1-print", `algebra1-integrated-${locale}-${edition}.pdf`);
      assert.ok(fs.statSync(file).size > 100_000, `missing integrated PDF ${path.basename(file)}`);
      assert.ok(library.includes(`algebra1-integrated-${locale}-${edition}.pdf`), `print library missing ${path.basename(file)}`);
    }
  }
  assert.match(assembly, /let expected = teacher \? 85 : 252/);
  assert.match(assembly, /studentWorkbook/);
  assert.match(assembly, /challengeUnits/);
  assert.match(cover, /658/);
  assert.match(cover, /수업과 워크북을 한 권에/);
  assert.match(cover, /Course and workbook in one volume/);
  assert.match(cover, /课程教材与练习册合为一册/);
});
