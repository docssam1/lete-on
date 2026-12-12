(function (root) {
  "use strict";
  // GFIELD coursework matched to the demonstrated method in a specific edition.
  const byPaper = {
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
