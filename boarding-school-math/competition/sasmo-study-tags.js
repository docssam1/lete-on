(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDSASMOSTUDYTags = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // GFIELD instructional links from reviewed public worked steps; this is not an organizer taxonomy.
  const tags2020 = Object.freeze({
    1: "distributive-property",
    2: "sequence-and-path-recurrence",
    3: "modular-arithmetic",
    4: "circle-area",
    5: "optimization",
    6: "ratio-and-proportion",
    7: "rate",
    8: "place-value",
    10: "ratio-and-proportion",
    11: "arc-length",
    12: "factorial",
    15: "rate",
    16: "units-digit",
    18: "verified-partial-fractions",
    19: "ratio-and-proportion",
    21: "ratio-and-proportion",
    22: "optimization",
    23: "similar-triangles",
    24: "place-value",
    25: "place-value",
    9: "sasmo-2020-g6-q09-top-view",
    13: "sasmo-2020-g6-q13-perimeter",
    14: "sasmo-2020-g6-q14-clue-table",
    17: "sasmo-2020-g6-q17-triangle-grid",
    20: "sasmo-2020-g6-q20-digit-count"
  });
  const tags2023 = Object.freeze({
    1: "distributive-property",
    2: "percentage",
    3: "mean",
    4: "ratio-and-proportion",
    6: "paired-sums-and-bounds",
    8: "place-value",
    9: "ratio-and-proportion",
    10: "sequence-and-path-recurrence",
    11: "verified-perfect-powers",
    12: "inclusion-exclusion-and-double-counting",
    13: "inclusion-exclusion-and-double-counting",
    15: "modular-arithmetic",
    17: "least-common-multiple",
    20: "ratio-and-proportion",
    21: "area-decomposition",
    23: "area-ratio",
    24: "place-value",
    25: "place-value",
    5: "sasmo-2023-g6-q05-append-blocks",
    7: "sasmo-2023-g6-q07-axis-rotation",
    14: "sasmo-2023-g6-q14-fraction-part",
    16: "sasmo-2023-g6-q16-grid-squares",
    18: "sasmo-2023-g6-q18-q19-digit-divisibility",
    19: "sasmo-2023-g6-q18-q19-digit-divisibility",
    22: "sasmo-2023-g6-q22-clock-relative-motion"
  });
  const mappings = Object.freeze({
    "sasmo-2020-g6-local-a": Object.freeze({ "2020-g6-r1": tags2020 }),
    "sasmo-2023-g6-local-a": Object.freeze({ "2023-g6-r1": tags2023 })
  });

  function tagFor(formId, formVersion, question) {
    if (typeof formId !== "string" || typeof formVersion !== "string" || !Number.isInteger(question)) return null;
    if (!Object.hasOwn(mappings, formId)) return null;
    const versions = mappings[formId];
    if (!Object.hasOwn(versions, formVersion)) return null;
    const questions = versions[formVersion];
    return Object.hasOwn(questions, question) ? questions[question] : null;
  }

  return Object.freeze({ schemaVersion: 1, tagFor });
});
