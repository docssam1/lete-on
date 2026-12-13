(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDPaperScoreRange = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Cutoff intervals are score intervals, never an interpolated personal percentile.
  function intervalsFor(maximum, reference, bands, scoringFormat) {
    if (!Number.isFinite(maximum) || maximum <= 0 || !reference || !Array.isArray(bands)) return [];
    const available = bands.filter(function (band) {
      return Number.isFinite(reference[band.id]) && reference[band.id] >= 0 && reference[band.id] <= maximum;
    });
    // Reject contradictory boundaries rather than silently sorting a broken source.
    if (available.some(function (band, index) { return index && reference[band.id] > reference[available[index - 1].id]; })) return [];
    const groups = [];
    available.forEach(function (band) {
      const previous = groups[groups.length - 1];
      if (previous && previous.lower === reference[band.id]) previous.labels.push(band.label);
      else groups.push({ lower: reference[band.id], labels: [band.label], id: band.id });
    });
    if (!groups.length) return [];
    const result = groups.map(function (group, index) {
      return Object.freeze({ id: group.id, labels: Object.freeze(group.labels), lower: group.lower,
        upper: index ? groups[index - 1].lower : maximum, upperInclusive: index === 0 });
    });
    const lowest = groups[groups.length - 1];
    if (lowest.lower > 0) result.push(Object.freeze({ id: "below", labels: Object.freeze([]), lower: 0, upper: lowest.lower, upperInclusive: false }));
    if (!scoringFormat) return Object.freeze(result);
    const scores = attainableScores(scoringFormat);
    if (!scores || scoringFormat.scoring.max !== maximum) return Object.freeze(result);
    const attainable = result.map(function (range) {
      const included = scores.filter(function (score) {
        return score >= range.lower && (range.upperInclusive ? score <= range.upper : score < range.upper);
      });
      if (!included.length) return null;
      return Object.freeze({ id: range.id, labels: range.labels, lower: included[0], upper: included[included.length - 1], upperInclusive: true });
    }).filter(Boolean);
    return Object.freeze(attainable);
  }
  function intervalFor(score, maximum, reference, bands, scoringFormat) {
    if (!Number.isFinite(score) || score < 0 || score > maximum) return null;
    return intervalsFor(maximum, reference, bands, scoringFormat).find(function (range) {
      return score >= range.lower && (range.upperInclusive ? score <= range.upper : score < range.upper);
    }) || null;
  }
  function attainableScores(format) {
    const scoring = format?.scoring;
    if (!scoring || !Number.isInteger(format.itemCount) || format.itemCount < 1 ||
      ![scoring.correct, scoring.blank, scoring.wrong ?? 0, scoring.base ?? 0, scoring.max].every(Number.isFinite) ||
      scoring.max < 0) return null;

    const fixedPoints = Object.values(format.scoreAdjustment?.pointsByQuestion || {});
    const count = format.itemCount - fixedPoints.length;
    if (count < 0 || !fixedPoints.every(Number.isFinite)) return null;
    const base = (scoring.base || 0) + fixedPoints.reduce((sum, value) => sum + value, 0);
    const scores = new Set();
    for (let correct = 0; correct <= count; correct++) {
      for (let blank = 0; blank <= count - correct; blank++) {
        const wrong = count - correct - blank;
        const score = base + correct * scoring.correct + blank * scoring.blank + wrong * (scoring.wrong || 0);
        if (score >= 0 && score <= scoring.max) scores.add(score);
      }
    }
    return Array.from(scores).sort(function (a, b) { return a - b; });
  }
  function attainableCutoffBands(format, cutoff) {
    const scores = attainableScores(format);
    if (!scores || !Number.isFinite(cutoff) || cutoff < 0 || cutoff > format.scoring.max) return null;
    function endpoints(values) { return values.length ? { lower: values[0], upper: values[values.length - 1] } : null; }
    return { below: endpoints(scores.filter(function (score) { return score < cutoff; })),
      reached: endpoints(scores.filter(function (score) { return score >= cutoff; })) };
  }
  function validDate(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value + "T00:00:00Z")) && new Date(value + "T00:00:00Z").toISOString().slice(0, 10) === value;
  }
  function scoringKey(format) {
    const scoring = format && format.scoring;
    return scoring ? [scoring.base || 0, scoring.correct, scoring.wrong, scoring.blank, scoring.max, format.itemCount].join(":") : null;
  }
  function scorePositionBand(lower, tied, higher, total) {
    function bounds(value) {
      if (Number.isInteger(value) && value >= 0) return [value, value];
      if (!Array.isArray(value) || value.length !== 2 || !value.every(Number.isInteger) || value[0] < 0 || value[1] < value[0]) return null;
      return value;
    }
    const low = bounds(lower), ties = bounds(tied), above = bounds(higher);
    if (!Number.isInteger(total) || total <= 0 || !low || !ties || !above
      || low[0] + ties[0] + above[0] > total || low[1] + ties[1] + above[1] < total) return null;
    return Object.freeze({ total: total,
      lower: Math.floor(low[0] * 1000 / total) / 10,
      upper: Math.ceil((total - above[0]) * 1000 / total) / 10 });
  }
  function identityFromDiagnostic(record, library, kangarooLibrary) {
    if (!record) return null;
    let paper = record.paper;
    if (record.programId === "kangaroo") {
      if (!paper || !Number.isInteger(record.grade) || record.grade < 3 || record.grade > 12
        || !Number.isInteger(paper.year) || paper.year < 2019 || typeof paper.form !== "string") return null;
      const band = record.grade - (record.grade % 2 === 0 ? 1 : 0);
      const edition = paper.edition || "us";
      if (paper.form !== `${band}-${band + 1}` || !["us", "cyprus", "mawhiba"].includes(edition)) return null;
      const archived = kangarooLibrary?.paperFor(record.grade, paper.year);
      if (kangarooLibrary && !archived) return null;
      if (edition !== "us" && (!archived?.officialKey || archived.printPublisher !== edition)) return null;
      return { year: paper.year, form: paper.form, edition: edition };
    }
    if (!library) return null;
    if (!paper) {
      // Legacy labels are free text. Recover only exact, identifiable paper labels.
      const match = /^(\d{4}) (AMC 8|AMC 10|AMC 12|AIME)(?: ([ABCD]|I|II))?$/.exec(record.paperLabel || "");
      const titles = { amc8: "AMC 8", amc10: "AMC 10", amc12: "AMC 12", aime: "AIME" };
      if (!match || match[2] !== titles[record.programId]) return null;
      paper = { year: Number(match[1]), form: match[3] || "" };
    }
    if (!Number.isInteger(paper.year) || typeof paper.form !== "string") return null;
    if (!library.formsFor(record.programId, paper.year).includes(paper.form)) return null;
    return { year: paper.year, form: paper.form };
  }
  function attemptFromDiagnostic(record, library, kangarooLibrary) {
    if (!record || !record.summary || record.summary.unmarked !== 0) return null;
    const identity = identityFromDiagnostic(record, library, kangarooLibrary);
    if (!identity) return null;
    const paper = record.paper || identity;
    if (record.programId === "kangaroo") {
      const size = record.grade <= 4 ? 8 : 10;
      const itemCount = size * 3;
      const correct = record.summary.correct;
      const wrong = record.summary.wrong;
      const blank = record.summary.blank;
      const officialKey = identity.edition === "us" ? null : kangarooLibrary.paperFor(record.grade, identity.year).officialKey;
      const voided = new Set(officialKey?.voidedQuestions || []);
      if (!Number.isInteger(record.summary.itemCount) || record.summary.itemCount !== itemCount
        || !Number.isInteger(correct) || correct < 0 || !Number.isInteger(wrong) || wrong < 0
        || !Number.isInteger(blank) || blank < 0 || (record.summary.voided ?? 0) !== voided.size
        || correct + wrong + blank + voided.size !== itemCount) return null;
      const weights = [];
      for (let question = 1; question <= itemCount; question += 1) {
        if (!voided.has(question)) weights.push(3 + Math.floor((question - 1) / size));
      }
      const max = weights.reduce(function (sum, weight) { return sum + weight; }, 0);
      const points = paper.points;
      if (!Number.isInteger(paper.max) || paper.max !== max || !Number.isInteger(points)) return null;
      const minimum = weights.slice(0, correct).reduce(function (sum, weight) { return sum + weight; }, 0);
      const maximum = weights.slice(weights.length - correct).reduce(function (sum, weight) { return sum + weight; }, 0);
      if (points < minimum || points > maximum) return null;
      const adjusted = voided.size > 0;
      const scoringKey = "3-4-5:" + size + (identity.edition === "us" ? "" : ":" + identity.edition) + (adjusted ? ":adjusted" : "");
      return { programId: record.programId, grade: record.grade, year: identity.year, form: identity.form, points: points, max: max,
        edition: identity.edition, adjusted: adjusted,
        scoringKey: scoringKey, examDate: record.examDate, savedAt: record.savedAt, complete: true };
    }
    const format = library.formatFor(record.programId, paper.year, paper.form);
    if (!format || !format.scoring || format.itemCount !== record.summary.itemCount || !library.formsFor(record.programId, paper.year).includes(paper.form)) return null;
    const scoring = format.scoring;
    const ordinary = (scoring.base || 0) + record.summary.correct * scoring.correct + record.summary.wrong * (scoring.wrong || 0) + record.summary.blank * scoring.blank;
    if (!record.paper && format.scoreAdjustment) return null; // Lost item-level status cannot reconstruct a void-item adjustment.
    const points = record.paper ? paper.points : ordinary;
    const max = record.paper ? paper.max : scoring.max;
    if (max !== scoring.max || !Number.isFinite(points) || points < 0 || points > max) return null;
    let possible = [ordinary];
    if (format.scoreAdjustment) {
      const adjustments = Object.values(format.scoreAdjustment.pointsByQuestion || {});
      if (record.summary.voided === adjustments.length) {
        possible = [ordinary + adjustments.reduce((sum, value) => sum + value, 0)];
      } else {
        if (record.summary.voided || adjustments.length !== 1) return null;
        // Older records counted the voided item as correct, wrong, or blank.
        possible = ["correct", "wrong", "blank"].filter(function (status) { return record.summary[status] > 0; }).map(function (status) {
          return ordinary + adjustments[0] - (scoring[status] || 0);
        });
      }
    }
    if (!possible.includes(points)) return null;
    return { programId: record.programId, grade: record.grade, year: paper.year, form: paper.form, points: points, max: max,
      adjusted: Boolean(format.scoreAdjustment), scoringKey: scoringKey(format), examDate: record.examDate, savedAt: record.savedAt, complete: true };
  }
  function forecast(records, context) {
    const date = context && context.asOf;
    if (!context || !validDate(date) || !Array.isArray(records) || !["amc8", "amc10", "amc12", "aime", "kangaroo"].includes(context.programId)
      || !Number.isInteger(context.grade) || typeof context.scoringKey !== "string" || !context.scoringKey
      || !Number.isFinite(context.max) || context.max <= 0 || context.adjusted === true) return { ready: false, count: 0, entries: [] };
    const end = Date.parse(date + "T00:00:00Z");
    const start = end - 180 * 86400000;
    const firstByPaper = new Map();
    records.filter(function (entry) {
      return entry && entry.adjusted !== true && entry.programId === context.programId && entry.grade === context.grade && entry.scoringKey === context.scoringKey
        && entry.max === context.max && Number.isFinite(entry.points) && entry.points >= 0 && entry.points <= entry.max
        && Number.isInteger(entry.points * (["amc8", "aime", "kangaroo"].includes(entry.programId) ? 1 : 2))
        && Number.isInteger(entry.year) && entry.year >= 1950 && entry.year <= Number(date.slice(0, 4))
        && typeof entry.form === "string" && validDate(entry.examDate) && entry.examDate <= date && entry.complete === true;
    }).sort(function (a, b) { return a.examDate.localeCompare(b.examDate) || (a.savedAt || "").localeCompare(b.savedAt || ""); }).forEach(function (entry) {
      const key = [entry.year, entry.form].join(":");
      // Keep the earliest dated attempt, so repeated practice cannot inflate the range.
      if (!firstByPaper.has(key)) firstByPaper.set(key, entry);
    });
    const entries = Array.from(firstByPaper.values()).filter(function (entry) {
      return Date.parse(entry.examDate + "T00:00:00Z") >= start;
    }).sort(function (a, b) { return b.examDate.localeCompare(a.examDate) || b.year - a.year || a.form.localeCompare(b.form); }).slice(0, 8);
    const result = { ready: entries.length >= 3, count: entries.length, entries: entries, max: context.max, method: "recent-distinct-paper-min-max-v1", windowDays: 180 };
    if (!result.ready) return result;
    const values = entries.map(function (entry) { return entry.points; }).sort(function (a, b) { return a - b; });
    return Object.assign(result, { lower: values[0], upper: values[values.length - 1],
      median: values.length % 2 ? values[(values.length - 1) / 2] : (values[values.length / 2 - 1] + values[values.length / 2]) / 2 });
  }
  return Object.freeze({ intervalsFor: intervalsFor, intervalFor: intervalFor, scorePositionBand: scorePositionBand, attainableCutoffBands: attainableCutoffBands, scoringKey: scoringKey, identityFromDiagnostic: identityFromDiagnostic, attemptFromDiagnostic: attemptFromDiagnostic, forecast: forecast });
});
