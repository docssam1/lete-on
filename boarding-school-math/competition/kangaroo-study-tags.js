(function (root) {
  "use strict";
  // GFIELD coursework matched to the demonstrated method in a specific edition.
  const byPaper = {
    "2019:5-6:cyprus": {
      3: ["evaluate-multiplication-before-addition", "order-of-operations"],
      8: ["recognise-the-parity-of-three-odd-summands", "parity"],
      14: ["compare-checkerboard-shading-to-one-half", "area-decomposition"],
      16: ["work-back-from-equal-animal-counts", "linear-equation"],
      20: ["pair-the-two-open-ends-of-a-cube-net", "net-3d-geometry"],
      21: ["apply-lcm-to-equal-products", "least-common-multiple"],
      22: ["cancel-the-same-weight-on-balanced-scales", "linear-equation"],
      24: ["track-multiples-of-three-through-operations", "modular-arithmetic"],
      26: ["find-a-multiple-in-the-total-appearance-range", "divisibility"],
      29: ["maximize-exposed-area-with-corners-and-edges", "surface-area"],
      30: ["count-exchanges-by-differences-in-token-totals", "linear-equation"]
    },
    "2019:9-10:cyprus": {
      1: ["order-of-operations-multiplication-before-addition", "order-of-operations"],
      3: ["mirror-reflection-of-letter-order-and-shape", "reflection-geometry"],
      6: ["counting-ordered-distinct-entrance-exit-pairs", "multiplication-principle"],
      8: ["reflected-grid-angles", "reflection-geometry"],
      9: ["shaded-area-strip-triangles", "area-decomposition"],
      11: ["square-equilateral-angle", "triangle-interior-exterior-angles"],
      13: ["equal-area-flag-ratio", "area-decomposition"],
      16: ["dilution-concentrate-fraction", "ratio-and-proportion"],
      17: ["recover-number-from-mean", "mean"],
      19: ["divisors-and-distinct-counts", "divisibility"],
      20: ["octahedron-net-edge-length", "net-3d-geometry"],
      21: ["fraction-multiplier-percent-change", "percentage"],
      23: ["digit-stream-triplet-alignment", "modular-arithmetic"],
      25: ["bipartite-walk-parity", "parity"],
      27: ["divisibility-around-a-square", "least-common-multiple"],
      28: ["square-products", "prime-factorization"],
      29: ["triangle-area-scaling", "area-decomposition"],
      30: ["digit-deletion-divisibility", "divisibility"]
    },
    "2019:11-12:cyprus": {
      1: ["congruent-rectangles-and-side-lengths", "ratio-and-proportion"],
      3: ["compare-shaded-triangles-by-base-and-height", "area-decomposition"],
      8: ["recover-face-counts-from-probability", "basic-probability"],
      9: ["rewrite-a-power-under-a-square-root", "laws-of-exponents"],
      10: ["count-multiples-in-inclusive-interval", "exponent-laws"],
      11: ["factorial-and-prime-exponents", "factorial"],
      12: ["integer-counts-after-percent-changes", "percentage"],
      13: ["recover-volume-from-three-face-areas", "volume"],
      15: ["unfold-a-shortest-reflected-path", "right-triangle-length"],
      16: ["largest-proper-divisor", "divisibility"],
      17: ["equally-likely-drawing-positions", "basic-probability"],
      18: ["use-a-shared-vertical-segment-to-find-area", "triangle-area"],
      20: ["order-of-operations-and-divisibility", "system-of-equations"],
      21: ["sum-and-product-of-powers-of-two", "laws-of-exponents"],
      25: ["product-of-quadratic-roots", "quadratic-roots"],
      26: ["prime-values-of-a-factored-expression", "factoring"],
      27: ["integer-roots-and-prime-divisibility", "divisibility"],
      28: ["find-the-period-of-a-sequence", "sequence-and-path-recurrence"],
      29: ["count-arithmetic-progression-triples", "combinations"]
    },
    "2019:7-8:cyprus": {
      12: ["isosceles-triangles-and-exterior-angles", "triangle-interior-exterior-angles"],
      15: ["percent-success-counts", "percentage"],
      19: ["equal-height-candle-ratio", "ratio-and-proportion"],
      20: ["isosceles-triangle-angle-chase", "triangle-interior-exterior-angles"],
      22: ["unit-price-revenue", "ratio-and-proportion"],
      27: ["ratio-change-fixed-amount", "ratio-and-proportion"]
    },
    "2020:7-8:mawhiba": {
      12: ["use-a-target-mean-to-plan-the-remaining-days", "mean"],
      18: ["measure-percent-increase-against-the-starting-value", "percentage"],
      29: ["recover-a-race-length-from-a-fixed-speed-ratio", "distance-rate-and-time"]
    },
    "2021:7-8:mawhiba": {
      1: ["check-reflection-across-a-diagonal-axis", "reflection-geometry"],
      13: ["subtract-corner-squares-and-four-white-triangles", "area-decomposition"]
    },
    "2022:7-8:us": {
      4: ["rotate-paired-characters-through-half-a-turn", "plane-transformations"],
      7: ["replace-one-plus-by-minus", "signed-integer-operations"],
      13: ["recover-an-omitted-age-from-a-pair-average", "mean"],
      23: ["compare-two-rows-of-congruent-rectangles", "ratio-and-proportion"],
      29: ["propagate-base-and-exterior-angles", "triangle-interior-exterior-angles"]
    },
    "2023:7-8:mawhiba": {
      30: ["bound-integer-totals-from-strict-average-conditions", "mean"]
    },
    "2024:7-8:us": {
      4: ["order-within-a-fraction", "order-of-operations"],
      22: ["exactly-one-reflection-axis", "reflection-geometry"]
    },
    "2025:7-8:us": {
      7: ["signed-digit-placement", "signed-integer-operations"],
      16: ["prime-denominator-divisibility", "divisibility"],
      19: ["transfer-raises-both-means", "mean"],
      21: ["digit-equation-lcm", "least-common-multiple"],
      23: ["travel-time-arrival-margin", "distance-rate-and-time"],
      24: ["subtract-corner-triangles", "area-decomposition"]
    },
    "2026:7-8:us": {
      14: ["weighted-percentage-by-volume", "percentage"],
      15: ["mean-includes-the-unknown", "mean"],
      28: ["enumerate-divisible-consecutive-triples", "divisibility"],
      29: ["equal-legs-and-parallel-base-angles", "triangle-interior-exterior-angles"]
    },
  };
  function tagFor(year, form, edition, number, rawTags) {
    const match = byPaper[[year, form, edition].join(":")]?.[number];
    return match && rawTags?.includes(match[0]) ? match[1] : null;
  }
  const api = Object.freeze({ tagFor });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GFIELDKangarooStudyTags = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
