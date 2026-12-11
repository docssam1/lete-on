(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDAMCHistoricalScoreCounts = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  "use strict";

  // MAA Overall frequency columns reproduced by TestDaily. The 2020 tables
  // cover the full scale. The 2021 fall images preserve only the upper rows.
  // The count-table population is distinct from the separate cutoff report.
  const step = 1.5;
  const rows = {
    "amc10-2020-a": [0, 36010, [7, 0, 0, 0, 5, 3, 1, 0, 21, 3, 2, 10, 52, 16, 24, 13, 135, 62, 63, 68, 308, 174, 175, 213, 589, 490, 449, 540, 958, 775, 828, 882, 1368, 1105, 1063, 1089, 1604, 1222, 1089, 1118, 1427, 1006, 1061, 939, 1167, 878, 836, 718, 997, 701, 599, 669, 735, 533, 547, 483, 558, 460, 395, 324, 479, 317, 256, 254, 334, 220, 220, 191, 238, 209, 160, 149, 182, 129, 113, 143, 117, 77, 89, 60, 68, 68, 53, 26, 61, 34, 22, 27, 39, 11, 21, 9, 19, 17, 9, 0, 17, 2, 0, 0, 13]],
    "amc10-2021-c": [52.5, null, [755, 1200, 702, 685, 699, 1003, 635, 638, 578, 772, 611, 501, 516, 644, 471, 469, 417, 513, 445, 443, 367, 438, 388, 410, 302, 344, 278, 297, 241, 266, 222, 186, 143, 161, 173, 97, 83, 115, 70, 65, 55, 54, 35, 38, 24, 33, 27, 29, 9, 27, 18, 12, 17, 21, 7, 15, 4, 5, 8, 5, 0, 3, 4, 0, 0, 5]],
    "amc10-2021-d": [54, null, [856, 561, 469, 490, 697, 467, 424, 404, 571, 453, 380, 388, 458, 353, 284, 316, 358, 291, 315, 265, 314, 236, 264, 193, 254, 223, 214, 169, 194, 189, 171, 89, 133, 142, 77, 79, 107, 63, 48, 59, 60, 37, 41, 27, 27, 29, 28, 11, 26, 16, 10, 19, 17, 7, 13, 3, 3, 5, 3, 0, 7, 6, 0, 0, 2]],
    "amc12-2020-a": [0, 27418, [5, 0, 1, 0, 3, 0, 3, 0, 14, 5, 1, 2, 41, 21, 13, 24, 113, 58, 53, 66, 262, 149, 169, 234, 475, 385, 364, 441, 765, 704, 688, 787, 1212, 940, 1045, 993, 1345, 1045, 984, 1011, 1154, 874, 886, 761, 835, 644, 612, 477, 641, 439, 374, 414, 441, 296, 330, 300, 310, 254, 222, 168, 262, 163, 167, 189, 194, 124, 148, 123, 108, 110, 101, 53, 112, 109, 33, 52, 61, 35, 39, 38, 45, 33, 31, 12, 39, 25, 8, 19, 36, 4, 23, 19, 13, 5, 11, 0, 7, 3, 0, 0, 11]],
    "amc12-2021-c": [52.5, null, [546, 990, 621, 662, 642, 878, 575, 593, 607, 674, 494, 447, 387, 508, 392, 266, 290, 363, 212, 231, 221, 276, 231, 167, 157, 259, 158, 146, 196, 187, 112, 168, 142, 109, 130, 161, 74, 111, 98, 44, 81, 103, 50, 69, 89, 62, 46, 55, 51, 66, 40, 26, 51, 52, 12, 24, 29, 10, 11, 10, 0, 17, 4, 0, 0, 6]],
    "amc12-2021-d": [52.5, null, [543, 755, 504, 502, 510, 605, 411, 347, 290, 413, 317, 249, 229, 315, 241, 218, 211, 236, 224, 169, 166, 216, 164, 128, 126, 169, 118, 91, 106, 133, 67, 66, 58, 86, 62, 68, 36, 75, 40, 34, 36, 73, 28, 29, 41, 40, 25, 27, 16, 32, 22, 17, 30, 25, 8, 17, 13, 23, 11, 5, 0, 22, 9, 0, 0, 18]],
  };
  const entries = Object.freeze(Object.fromEntries(Object.entries(rows).map(function ([key, [minimum, participants, counts]]) {
    const article = key.includes("-2020-") ? 12172 : 55839;
    return [key, Object.freeze({ minimum, participants, counts: Object.freeze(counts),
      sourceUrl: `https://www.testdaily.cn/${article}/` })];
  })));

  function referenceFor(program, year, form) {
    return entries[`${program}-${Number(year)}-${String(form || "").toLowerCase()}`] || null;
  }

  function positionFor(reference, score) {
    if (!reference || typeof score !== "number") return null;
    const index = (score - reference.minimum) / step;
    if (!Number.isInteger(index) || index < 0 || index >= reference.counts.length) return null;
    const { counts, participants } = reference;
    const above = counts.slice(index + 1).reduce((sum, count) => sum + count, 0);
    const tied = counts[index];
    return { above, tied, below: participants === null ? null : participants - above - tied };
  }

  return Object.freeze({ step, referenceFor, positionFor });
});
