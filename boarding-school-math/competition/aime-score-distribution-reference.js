(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDAimeScoreDistributionReference = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Transcribed from MAA's public K-12 EduView Score Distribution report. These are
  // same-exam cohort thresholds, not grade-specific percentiles or a placement scale.
  const sourceUrl = "https://maa.edvistas.com/eduview/report.aspx?view=1561&mode=6";
  const paperUrl = (year, event) => `${sourceUrl}&r500=&schoolyear=${year}&amccomp=${event}&viewClicked=true`;
  // Counts in score order 0–15. These four charts have a unique whole-person
  // count per bar after accounting for the two-pixel inset and rounding.
  // The 16 counts reconcile with each report's N, mean and sample SD.
  const entries = Object.freeze({
    "2023I": Object.freeze({ sourceUrl: paperUrl(2023, 33542), top1: 13, top2_5: 11, top5: 10, top10: 8, top25: 6, top50: 4, top75: 2, average: 4.28, standardDeviation: 2.81, students: 5853, schools: 1108 }),
    "2023II": Object.freeze({ sourceUrl: paperUrl(2023, 33598), scoreCounts: Object.freeze([8, 53, 77, 125, 153, 108, 72, 28, 23, 19, 10, 8, 4, 2, 4, 2]), top1: 13, top2_5: 11, top5: 9, top10: 8, top25: 5, top50: 4, top75: 3, average: 4.40, standardDeviation: 2.47, students: 696, schools: 191 }),
    "2024I": Object.freeze({ sourceUrl: paperUrl(2024, 41994), top1: 14, top2_5: 13, top5: 12, top10: 10, top25: 8, top50: 5, top75: 4, average: 5.89, standardDeviation: 3.15, students: 5571, schools: 1114 }),
    "2024II": Object.freeze({ sourceUrl: paperUrl(2024, 41995), scoreCounts: Object.freeze([25, 52, 79, 111, 189, 157, 162, 132, 94, 72, 34, 17, 9, 6, 8, 5]), top1: 14, top2_5: 11, top5: 10, top10: 9, top25: 7, top50: 5, top75: 4, average: 5.45, standardDeviation: 2.75, students: 1152, schools: 251 }),
    "2025I": Object.freeze({ sourceUrl: paperUrl(2025, 53962), top1: 13, top2_5: 12, top5: 11, top10: 10, top25: 8, top50: 6, top75: 4, average: 6.16, standardDeviation: 3.10, students: 4690, schools: 929 }),
    "2025II": Object.freeze({ sourceUrl: paperUrl(2025, 53963), scoreCounts: Object.freeze([44, 53, 97, 137, 166, 160, 176, 153, 153, 109, 99, 72, 67, 20, 7, 5]), top1: 13, top2_5: 12, top5: 12, top10: 11, top25: 8, top50: 6, top75: 4, average: 6.24, standardDeviation: 3.23, students: 1518, schools: 433 }),
    "2026I": Object.freeze({ sourceUrl: paperUrl(2026, 81061), top1: 14, top2_5: 14, top5: 13, top10: 11, top25: 9, top50: 6, top75: 4, average: 6.26, standardDeviation: 3.58, students: 4747, schools: 1063 }),
    "2026II": Object.freeze({ sourceUrl: paperUrl(2026, 81062), scoreCounts: Object.freeze([31, 44, 49, 46, 45, 67, 66, 62, 58, 45, 36, 39, 24, 28, 22, 11]), top1: 15, top2_5: 14, top5: 13, top10: 12, top25: 9, top50: 6, top75: 3, average: 6.55, standardDeviation: 3.90, students: 673, schools: 228 })
  });
  // Historical reproductions are available separately from EduView references.
  // The 2021 I U.S. chart may include absentees at zero. Its archive starts at score 1.
  const usChartUrl = "https://img.jingsailian.com/wp-content/uploads/2022/02/1644128800-7-1644128800.png";
  const archived = {
    "2019I": ["us-chart", [38, 85, 159, 273, 321, 408, 400, 350, 248, 154, 135, 81, 34, 14, 17, 13]],
    "2020I": ["overall-table", [92, 109, 234, 471, 586, 608, 614, 496, 400, 268, 164, 84, 65, 27, 11, 10], "https://p2.itc.cn/images01/20210620/0528b7d9f176420da01b2482ad9d4b96.jpeg"],
    "2021I": ["us-chart", [148, 339, 498, 778, 787, 619, 507, 343, 244, 135, 95, 59, 37, 15, 6], usChartUrl, 1],
    "2021II": ["forum-transcription", [19, 69, 117, 169, 258, 251, 204, 133, 106, 96, 53, 32, 20, 13, 7, 4]]
  };
  const archivedEntries = Object.freeze(Object.fromEntries(Object.entries(archived).map(function ([key, [kind, counts, reportUrl, minimum = 0]]) {
    return [key, Object.freeze({ kind, minimum, scoreCounts: Object.freeze(counts),
      sourceUrl: reportUrl || (kind === "us-chart"
        ? usChartUrl
        : "https://artofproblemsolving.com/community/c5h2668158p26966389") })];
  })));
  // These reproduced summaries have no verified headcount or geographic scope.
  const summarySource = "https://www.ivytrack.org/forum.php?mod=viewthread&tid=19383";
  const summaries = Object.freeze({
    "2019II": Object.freeze({ title: "2019 AIME II", average: 6.47, median: 6, sourceUrl: summarySource }),
    "2020II": Object.freeze({ title: "2020 AOIME", average: 6.13, median: 6, sourceUrl: summarySource }),
    // The archived 2022 means differ and do not identify comparable cohorts.
    // Display the documented median while the original reports are unavailable.
    "2022I": Object.freeze({ title: "2022 AIME I", median: 4, sourceUrl: "https://artofproblemsolving.com/wiki/index.php/AMC_historical_results#AIME_I_2" }),
    "2022II": Object.freeze({ title: "2022 AIME II", median: 4, sourceUrl: "https://artofproblemsolving.com/wiki/index.php/AMC_historical_results#AIME_II_2" })
  });
  const bands = Object.freeze([
    Object.freeze({ id: "top1", label: "상위 1% 기준" }),
    Object.freeze({ id: "top2_5", label: "상위 2.5% 기준" }),
    Object.freeze({ id: "top5", label: "상위 5% 기준" }),
    Object.freeze({ id: "top10", label: "상위 10% 기준" }),
    Object.freeze({ id: "top25", label: "상위 25% 기준" }),
    Object.freeze({ id: "top50", label: "상위 50% 기준" }),
    Object.freeze({ id: "top75", label: "상위 75% 기준" })
  ]);
  function referenceFor(year, form) { return entries[`${Number(year)}${String(form || "").toUpperCase()}`] || null; }
  function archivedFrequencyFor(year, form) { return archivedEntries[`${Number(year)}${String(form || "").toUpperCase()}`] || null; }
  function archivedSummaryFor(year, form) { return summaries[`${Number(year)}${String(form || "").toUpperCase()}`] || null; }
  return Object.freeze({ sourceUrl, entries, bands, referenceFor, archivedFrequencyFor, archivedSummaryFor });
});
