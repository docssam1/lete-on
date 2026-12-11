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

  // The MAA report PDFs preserve these two histograms as raster images.
  // Each pair is a conservative integer count range compatible with the
  // bar height. The published perfect-score count is fixed at 150.
  const chartRanges = Object.freeze({
    "amc10-2019-b": Object.freeze({ minimum: 0, participants: 23832, countRanges: Object.freeze([
      [0, 6], [0, 6], [0, 6], [0, 6], [22, 26], [3, 8], [3, 8], [3, 8], [75, 80], [18, 23],
      [18, 23], [22, 26], [155, 160], [74, 78], [79, 84], [75, 80], [298, 302], [170, 175], [209, 213], [275, 280],
      [518, 523], [398, 402], [416, 421], [468, 473], [818, 823], [609, 613], [613, 617], [611, 615], [888, 893], [674, 678],
      [672, 676], [614, 619], [805, 810], [677, 682], [631, 636], [561, 565], [709, 713], [520, 525], [496, 500], [500, 504],
      [620, 625], [433, 437], [437, 441], [383, 387], [522, 526], [372, 376], [342, 347], [331, 336], [444, 449], [351, 356],
      [309, 313], [301, 306], [442, 447], [275, 280], [275, 280], [242, 247], [355, 360], [263, 267], [209, 213], [205, 210],
      [281, 286], [181, 186], [185, 189], [181, 186], [263, 267], [157, 162], [122, 126], [116, 121], [185, 189], [96, 100],
      [92, 97], [94, 99], [122, 126], [79, 84], [63, 67], [53, 58], [81, 86], [61, 65], [42, 47], [33, 37],
      [59, 63], [35, 39], [22, 26], [20, 25], [38, 43], [14, 19], [11, 15], [18, 23], [11, 15], [9, 13],
      [9, 13], [5, 10], [13, 17], [3, 8], [5, 10], [0, 0], [13, 17], [0, 6], [0, 0], [0, 0],
      [9, 9],
    ].map(Object.freeze)), sourceUrl: "https://www.mathcontest.org/sites/default/files/AMC10B-2019-Score-Distribution.pdf" }),
    "amc12-2019-b": Object.freeze({ minimum: 0, participants: 19116, countRanges: Object.freeze([
      [0, 6], [0, 6], [0, 6], [0, 6], [13, 17], [0, 6], [0, 6], [0, 6], [37, 41], [9, 13],
      [5, 10], [13, 17], [116, 121], [38, 43], [37, 41], [48, 52], [183, 187], [114, 119], [101, 106], [133, 137],
      [370, 375], [257, 262], [307, 312], [311, 315], [588, 593], [485, 489], [488, 493], [561, 565], [750, 754], [646, 650],
      [674, 678], [655, 660], [863, 867], [650, 654], [625, 630], [618, 623], [779, 784], [574, 578], [588, 593], [542, 547],
      [577, 582], [398, 402], [370, 375], [351, 356], [401, 406], [288, 293], [268, 273], [253, 258], [298, 302], [196, 200],
      [194, 199], [203, 208], [235, 239], [172, 176], [172, 176], [198, 202], [174, 178], [144, 149], [138, 143], [138, 143],
      [153, 158], [113, 117], [107, 112], [94, 99], [129, 134], [68, 73], [68, 73], [81, 86], [83, 87], [63, 67],
      [50, 54], [44, 49], [79, 84], [42, 47], [46, 50], [35, 39], [57, 62], [31, 36], [27, 32], [14, 19],
      [42, 47], [13, 17], [13, 17], [11, 15], [31, 36], [16, 21], [14, 19], [11, 15], [24, 28], [3, 8],
      [7, 12], [3, 8], [18, 23], [3, 8], [0, 6], [0, 0], [5, 10], [0, 6], [0, 0], [0, 0],
      [10, 10],
    ].map(Object.freeze)), sourceUrl: "https://mathcontest.org/sites/default/files/AMC12B-2019-Score-Distribution.pdf" }),
  });

  function paperKey(program, year, form) {
    return `${program}-${Number(year)}-${String(form || "").toLowerCase()}`;
  }
  function referenceFor(program, year, form) {
    return entries[paperKey(program, year, form)] || null;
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

  function chartRangeFor(program, year, form) {
    return chartRanges[paperKey(program, year, form)] || null;
  }

  function chartPositionFor(reference, score) {
    if (!reference || typeof score !== "number") return null;
    const index = (score - reference.minimum) / step;
    const { countRanges, participants } = reference;
    if (!Number.isInteger(index) || index < 0 || index >= countRanges.length) return null;
    const sumRanges = ranges => ranges.reduce(([min, max], [low, high]) => [min + low, max + high], [0, 0]);
    const feasibleRange = ([min, max], [restMin, restMax]) => [
      Math.max(min, participants - restMax),
      Math.min(max, participants - restMin)
    ];
    const before = countRanges.slice(0, index);
    const after = countRanges.slice(index + 1);
    const tied = countRanges[index];
    return {
      below: feasibleRange(sumRanges(before), sumRanges([tied, ...after])),
      tied: feasibleRange(tied, sumRanges([...before, ...after])),
      above: feasibleRange(sumRanges(after), sumRanges([...before, tied]))
    };
  }

  return Object.freeze({ step, referenceFor, positionFor, chartRangeFor, chartPositionFor });
});
