(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDSASMOMockCatalog = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /*
   * Public, answer-free catalogue. It declares only the scoring shape and
   * learning map for a private year-paper intake. It never contains a prompt,
   * option, answer, or private delivery path. Publisher links are public.
   */
  const STANDARD_STARTING_POINTS = 15;
  const FORM_SCHEMA_VERSION = "gfield-sasmo-mock-readiness-v1";
  const ITEMS = Object.freeze([
    ["number-operations", "digit-product-sum"], ["data-probability", "two-set-inclusion-exclusion"], ["geometry-spatial", "polyhedron-edge-count"], ["combinatorics-logic", "adjacent-block-arrangements"], ["number-operations", "reverse-percent-total"],
    ["geometry-spatial", "square-equilateral-angle-chase"], ["patterns-algebra", "relational-coin-equations"], ["number-operations", "digit-parity-divisibility"], ["data-probability", "whole-number-frequency-count"], ["number-operations", "net-rate-leakage"],
    ["problem-solving-strategies", "weekday-cycle"], ["geometry-spatial", "clock-hand-overlap"], ["combinatorics-logic", "truth-statement-cases"], ["number-operations", "factorial-prime-coverage"], ["patterns-algebra", "figure-composition-rule"],
    ["geometry-spatial", "composite-triangle-count"], ["number-operations", "geometric-fraction-sum"], ["data-probability", "repeated-percent-change"], ["patterns-algebra", "calendar-sequence-encoding"], ["patterns-algebra", "multi-ratio-total"],
    ["combinatorics-logic", "parity-minimum-selection"], ["number-operations", "rate-cycle-lcm"], ["geometry-spatial", "composite-shaded-area"], ["combinatorics-logic", "cryptarithm-column-constraints"], ["problem-solving-strategies", "calendar-digit-count"]
  ]);

  const g6Baseline2019 = Object.freeze({
    schemaVersion: FORM_SCHEMA_VERSION,
    formId: "sasmo-2019-g6-baseline-a",
    formVersion: "2019-g6-r1",
    programId: "sasmo",
    year: 2019,
    levelId: "G6",
    comparisonKey: "sasmo:g6:15x2-1_10x4:v1",
    scoringFingerprintSha256: "189222535874465b8ac2323a9672d445d978822278db8ad75472e06453caac05",
    sourceFingerprintSha256: "a2e7191c21d29fdfb5b9f8a0d08018df6d7c1b318d0e05207dcc522696074d6b",
    packFingerprintSha256: "0eea425f4fe4cef9270b92fe92dc41a7be76995fc4f44d24cc377f7c7c1272a7",
    sourceState: "private-verified-reference",
    sections: Object.freeze([
      Object.freeze({ id: "A", firstQuestionNumber: 1, itemCount: 15, correctPoints: 2, incorrectPoints: -1, blankPoints: 0 }),
      Object.freeze({ id: "B", firstQuestionNumber: 16, itemCount: 10, correctPoints: 4, incorrectPoints: 0, blankPoints: 0 })
    ]),
    items: Object.freeze(ITEMS.map(function (entry, index) {
      return Object.freeze({ questionNumber: index + 1, axisId: entry[0], skillId: entry[1] });
    }))
  });

  const PRIVATE_REVIEWS = Object.freeze({
    "sasmo-2019-g6-baseline-a": Object.freeze({
      schemaVersion: "gfield-private-sasmo-english-review-v1",
      packId: "sasmo-2019-g6-english-review-v1",
      imageIndexSha256: "aa99ae06b66a294a158248536be508faee1104d1b2d6ef48c165b94353145e07",
      studentSha256: "b5c4cf91a6e76efed5a6836d020caa6a72fb66479ec7a4e8eb09cfc035e6a64a",
      teacherSha256: "89f8538e59e979fe64b50331d7d5fe2871df2606dd7f6730d6106042ffc2963e"
    })
  });

  const gradeSix2023Topics = [
    ["number-operations", "difference-of-products"], ["number-operations", "fraction-and-percentage-of-a-whole"], ["data-probability", "mean-of-four-values"],
    ["number-operations", "decimal-time-conversion"], ["patterns-algebra", "number-pattern-in-a-grid"], ["number-operations", "mean-of-consecutive-integers"],
    ["geometry-spatial", "rotation-corresponding-vertices"], ["number-operations", "digit-sum-divisibility-by-nine"], ["number-operations", "savings-as-a-fraction-of-total"],
    ["patterns-algebra", "differences-of-consecutive-square-increments"], ["number-operations", "missing-digit-in-a-square"], ["patterns-algebra", "square-grid-growth"],
    ["geometry-spatial", "counting-tiles-along-boundary"], ["number-operations", "continued-fraction-decomposition"], ["problem-solving-strategies", "periodic-weekday-from-difference"],
    ["geometry-spatial", "counting-squares-of-many-sizes"], ["number-operations", "counting-common-multiples"], ["number-operations", "largest-multiple-with-even-digits"],
    ["number-operations", "largest-multiple-from-distinct-digits"], ["patterns-algebra", "equal-used-quantities-with-fraction-remainders"], ["geometry-spatial", "square-area-by-decomposition"],
    ["geometry-spatial", "right-angles-of-clock-hands"], ["geometry-spatial", "area-with-angle-bisector-and-midpoint"], ["number-operations", "four-digit-number-and-its-digit-sum"],
    ["combinatorics-logic", "digit-assignments-in-multiplication"]
  ];
  const gradeSix2023 = Object.freeze({
    ...g6Baseline2019,
    formId: "sasmo-2023-g6-local-a",
    formVersion: "2023-g6-r1",
    year: 2023,
    sourceFingerprintSha256: "176ad31f8004b0773ba512888e4ec4fccf7cb2946a9f3274e59ca3f059a21eab",
    packFingerprintSha256: "1ca288e8146afcbe79ce3f9da8b945de44784e66f1aee1972f2a0ac5d7403d78",
    items: Object.freeze(gradeSix2023Topics.map(([axisId, skillId], index) =>
      Object.freeze({ questionNumber: index + 1, axisId, skillId })))
  });
  const gradeSix2020Topics = [
    ["number-operations", "difference-of-products"], ["patterns-algebra", "consecutive-square-differences"], ["combinatorics-logic", "largest-unattainable-pack-total"],
    ["geometry-spatial", "circular-area-decomposition"], ["geometry-spatial", "packing-rectangles-and-area-bound"], ["data-probability", "relative-frequencies-from-bar-chart"],
    ["number-operations", "volume-adjusted-work-rates"], ["number-operations", "divisibility-by-five-and-nine"], ["geometry-spatial", "projecting-a-cube-from-above"],
    ["patterns-algebra", "conserved-total-across-ratio-changes"], ["geometry-spatial", "distance-travelled-by-clock-hand-tips"], ["number-operations", "common-factor-and-trailing-zeros"],
    ["geometry-spatial", "perimeters-after-rectangle-rearrangement"], ["combinatorics-logic", "consistent-class-and-school-assignments"], ["geometry-spatial", "comparing-the-clock-hands-angular-separation"],
    ["number-operations", "cycling-units-digits-of-products"], ["geometry-spatial", "counting-triangles-by-size-and-orientation"], ["number-operations", "telescoping-reciprocal-products"],
    ["patterns-algebra", "combining-ratios-and-percentage-of-total"], ["number-operations", "page-numbering-digit-count"], ["patterns-algebra", "remaining-fractions-at-fixed-burning-rates"],
    ["combinatorics-logic", "worst-case-votes-needed-to-win"], ["geometry-spatial", "area-with-perpendicular-segments"], ["combinatorics-logic", "place-value-constraints-in-reversed-product"],
    ["problem-solving-strategies", "equal-place-value-multiplicity-around-a-circle"]
  ];
  const gradeSix2020 = Object.freeze({
    ...g6Baseline2019,
    formId: "sasmo-2020-g6-local-a",
    formVersion: "2020-g6-r1",
    year: 2020,
    sourceFingerprintSha256: "6c009d600ad95d3672033d5dd3e6dfdcf24e3e932b5e9d225b5aebe5b0033dd5",
    packFingerprintSha256: "306f5e31799803da084fa3cb38a0e3b5bb83483f86285e00ec8e0c19fad39023",
    items: Object.freeze(gradeSix2020Topics.map(([axisId, skillId], index) =>
      Object.freeze({ questionNumber: index + 1, axisId, skillId })))
  });
  const roundDetails = Object.freeze({
    2019: Object.freeze({
      startingPoints: 0,
      questionPages: Object.freeze([3, 3, 4, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14]),
      solutionPages: Object.freeze([36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45]),
      solutionUrl: "https://simcc.org/wp-content/uploads/2025/03/2019-SASMO-G6.pdf"
    }),
    2020: Object.freeze({
      startingPoints: STANDARD_STARTING_POINTS,
      questionPages: Object.freeze([2, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
      solutionPages: Object.freeze([14, 14, 14, 15, 15, 15, 16, 16, 16, 17, 18, 18, 18, 19, 19, 20, 20, 21, 22, 22, 23, 23, 24, 24, 25]),
      solutionUrl: "https://simcc.org/wp-content/uploads/2025/03/2020-SASMO-G6.pdf"
    }),
    2023: Object.freeze({
      startingPoints: STANDARD_STARTING_POINTS,
      questionPages: Object.freeze([2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8, 9, 9, 10, 11, 11, 12, 12, 13, 13, 17, 14, 15, 15]),
      correctionQuestion: 22
    })
  });
  const forms = Object.freeze([g6Baseline2019, gradeSix2020, gradeSix2023]);
  function roundInfo(year) {
    return roundDetails[year] || null;
  }
  function getForm(formId) {
    return forms.find(function (form) { return form.formId === formId; }) || null;
  }
  function availableFor(levelId) {
    return Object.freeze(forms.filter(function (form) { return form.levelId === String(levelId || "").trim().toUpperCase(); }));
  }
  function getPrivateReview(formId) {
    return PRIVATE_REVIEWS[formId] || null;
  }
  return Object.freeze({ FORM_SCHEMA_VERSION, forms, getForm, availableFor, getPrivateReview, roundInfo, STANDARD_STARTING_POINTS });
});
