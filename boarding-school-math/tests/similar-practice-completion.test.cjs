"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const completion = require("../shared/similar-practice-completion.js");

class MemoryStorage {
  constructor() { this.values = new Map(); }
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.values.set(key, String(value)); }
}

function withStorage(value, run) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: value });
  try { run(); }
  finally {
    if (descriptor) Object.defineProperty(globalThis, "localStorage", descriptor);
    else delete globalThis.localStorage;
  }
}

test("completion markers stay separate by exact competition scope and question", function () {
  const store = new MemoryStorage();
  withStorage(store, function () {
    const us = completion.kangaroo(2020, "5-6", "us");
    const cyprus = completion.kangaroo(2020, "5-6", "cyprus");
    const nextYear = completion.kangaroo(2021, "5-6", "us");
    const sasmo = completion.sasmo("sasmo-2020-g6-local-a", "2020-g6-r1");

    assert.equal(us.has(4), false);
    assert.equal(us.mark(4), true);
    assert.equal(us.mark(4), true);
    assert.equal(us.has(4), true);
    assert.equal(us.has(5), false);
    assert.equal(cyprus.has(4), false);
    assert.equal(nextYear.has(4), false);
    assert.equal(sasmo.has(4), false);

    assert.equal(cyprus.mark(4), true);
    assert.equal(sasmo.mark(25), true);
    assert.deepEqual(Array.from(store.values.entries()).sort(), [
      ["gfield-similar-practice:v1:kangaroo:2020:5-6:cyprus:q4", "1"],
      ["gfield-similar-practice:v1:kangaroo:2020:5-6:us:q4", "1"],
      ["gfield-similar-practice:v1:sasmo:sasmo-2020-g6-local-a:2020-g6-r1:q25", "1"]
    ]);
  });
});

test("Cyprus boards retain the five former US completion-marker scopes only", function () {
  const store = new MemoryStorage();
  withStorage(store, function () {
    const legacyBoards = [
      [2022, "7-8"], [2022, "11-12"],
      [2026, "5-6"], [2026, "7-8"], [2026, "9-10"]
    ];
    for (const [year, form] of legacyBoards) {
      const oldKey = `gfield-similar-practice:v1:kangaroo:${year}:${form}:us:q4`;
      store.setItem(oldKey, "1");
      const cyprus = completion.kangaroo(year, form, "cyprus");
      const us = completion.kangaroo(year, form, "us");
      assert.equal(cyprus.has(4), true, `${year} ${form} Cyprus sees its former marker`);
      assert.equal(us.has(4), true, `${year} ${form} US history marker remains available`);
      assert.equal(cyprus.mark(5), true);
      assert.equal(store.getItem(oldKey), "1");
      assert.equal(store.getItem(`gfield-similar-practice:v1:kangaroo:${year}:${form}:us:q5`), "1");
    }

    store.setItem("gfield-similar-practice:v1:kangaroo:2026:3-4:us:q4", "1");
    const unlistedCyprus = completion.kangaroo(2026, "3-4", "cyprus");
    assert.equal(unlistedCyprus.has(4), false);
    assert.equal(unlistedCyprus.mark(5), true);
    assert.equal(store.getItem("gfield-similar-practice:v1:kangaroo:2026:3-4:cyprus:q5"), "1");
    assert.equal(store.getItem("gfield-similar-practice:v1:kangaroo:2026:3-4:us:q4"), "1");
  });
});

test("unsupported identities and out-of-range questions cannot be marked", function () {
  const store = new MemoryStorage();
  withStorage(store, function () {
    assert.equal(completion.kangaroo(2018, "5-6", "us"), null);
    assert.equal(completion.kangaroo(2027, "5-6", "us"), null);
    assert.equal(completion.kangaroo(2020, "6", "us"), null);
    assert.equal(completion.kangaroo(2020, "5-6", "teacher"), null);
    assert.equal(completion.sasmo("sasmo-2020-g6-local-a", "wrong-version"), null);
    assert.equal(completion.sasmo("sasmo-preview-g6", "2020-g6-r1"), null);

    const shortBand = completion.kangaroo(2019, "3-4", "us");
    const standardBand = completion.kangaroo(2019, "7-8", "us");
    const sasmo = completion.sasmo("sasmo-2019-g6-baseline-a", "2019-g6-r1");
    assert.equal(shortBand.has(25), false);
    assert.equal(shortBand.mark(25), false);
    assert.equal(standardBand.mark(31), false);
    assert.equal(sasmo.mark(26), false);
    assert.equal(store.values.size, 0);
  });
});

test("unavailable storage degrades to unmarked behavior", function () {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() { throw new Error("storage blocked"); }
  });
  try {
    const scope = completion.kangaroo(2024, "11-12", "mawhiba");
    assert.equal(scope.has(1), false);
    assert.equal(scope.mark(1), false);
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "localStorage", descriptor);
    else delete globalThis.localStorage;
  }
});
